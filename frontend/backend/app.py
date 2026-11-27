
from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import re
from difflib import SequenceMatcher

app = Flask(__name__)
CORS(app)

DB_NAME = "findback.db"


# ---------------- DATABASE ----------------

def get_db():
    conn = sqlite3.connect(DB_NAME)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_db()
    conn.execute("""
        CREATE TABLE IF NOT EXISTS reports (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            report_type TEXT NOT NULL,
            item_type TEXT NOT NULL,
            description TEXT NOT NULL,
            location TEXT NOT NULL,
            time_info TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)
    conn.commit()
    conn.close()


# ---------------- HOME ----------------

@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "FindBack backend is running!"
    })


# ---------------- CREATE REPORT ----------------

@app.route("/api/reports", methods=["POST"])
def save_report():
    data = request.get_json(silent=True)

    if not data:
        return jsonify({"error": "Invalid JSON"}), 400

    required_fields = [
        "report_type",
        "item_type",
        "description",
        "location"
    ]

    for field in required_fields:
        if not data.get(field):
            return jsonify({
                "error": f"{field} is required"
            }), 400

    report_type = data["report_type"].strip().lower()

    if report_type not in ("lost", "found"):
        return jsonify({
            "error": "report_type must be lost or found"
        }), 400

    conn = get_db()

    cursor = conn.execute("""
        INSERT INTO reports (
            report_type,
            item_type,
            description,
            location,
            time_info
        )
        VALUES (?, ?, ?, ?, ?)
    """, (
        report_type,
        data["item_type"].strip(),
        data["description"].strip(),
        data["location"].strip(),
        (data.get("time_info") or "").strip()
    ))

    report_id = cursor.lastrowid
    conn.commit()
    conn.close()

    return jsonify({
        "message": "Report saved successfully!",
        "report_id": report_id
    }), 201


# ---------------- GET ALL REPORTS ----------------

@app.route("/api/reports", methods=["GET"])
def get_reports():
    conn = get_db()

    rows = conn.execute("""
        SELECT *
        FROM reports
        ORDER BY id DESC
    """).fetchall()

    reports = [dict(row) for row in rows]

    conn.close()

    return jsonify(reports)


# ---------------- MATCHING ENGINE ----------------

def normalize_text(text):
    text = (text or "").lower()
    text = re.sub(r"[^a-z0-9\s]", " ", text)
    return " ".join(text.split())


def similarity_score(original, candidate):
    # Compare item type
    type_a = normalize_text(original["item_type"])
    type_b = normalize_text(candidate["item_type"])

    type_similarity = SequenceMatcher(
        None, type_a, type_b
    ).ratio()

    # Compare descriptions
    desc_a = normalize_text(original["description"])
    desc_b = normalize_text(candidate["description"])

    description_similarity = SequenceMatcher(
        None, desc_a, desc_b
    ).ratio()

    # Compare locations
    loc_a = normalize_text(original["location"])
    loc_b = normalize_text(candidate["location"])

    location_similarity = SequenceMatcher(
        None, loc_a, loc_b
    ).ratio()

    # Weighted score
    score = (
        type_similarity * 40 +
        description_similarity * 50 +
        location_similarity * 10
    )

    return round(score, 2)


def find_matches(report_id):
    conn = get_db()

    original_row = conn.execute("""
        SELECT *
        FROM reports
        WHERE id = ?
    """, (report_id,)).fetchone()

    if original_row is None:
        conn.close()
        return None, []

    original = dict(original_row)

    opposite_type = (
        "found" if original["report_type"] == "lost"
        else "lost"
    )

    candidate_rows = conn.execute("""
        SELECT *
        FROM reports
        WHERE report_type = ?
          AND id != ?
        ORDER BY id DESC
    """, (
        opposite_type,
        report_id
    )).fetchall()

    conn.close()

    results = []
    seen_ids = set()

    for row in candidate_rows:
        candidate = dict(row)

        # Prevent duplicate candidates
        if candidate["id"] in seen_ids:
            continue

        seen_ids.add(candidate["id"])

        score = similarity_score(
            original,
            candidate
        )

        # Keep promising potential matches
        if score >= 20:
            candidate["match_score"] = score
            candidate["match_score"] = score

            results.append(candidate)

    # Highest score first
    results.sort(
        key=lambda item: item["match_score"],
        reverse=True
    )

    return original, results


# ---------------- MATCH API ----------------

@app.route("/api/matches/<int:report_id>", methods=["GET"])
def get_matches(report_id):
    original, results = find_matches(report_id)

    if original is None:
        return jsonify({
            "error": "Report not found"
        }), 404

    return jsonify({
        "original_report": original,
        "matches": results
    })


# ---------------- START SERVER ----------------

if __name__ == "__main__":
    init_db()
    app.run(host="0.0.0.0", port=5000, debug=False)
