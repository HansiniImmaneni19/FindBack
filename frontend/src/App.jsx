import { useEffect, useState } from "react";
import "./App.css";

const API = "http://127.0.0.1:5000";

export default function App() {
  const [reportType, setReportType] = useState("lost");
  const [itemType, setItemType] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [timeInfo, setTimeInfo] = useState("");

  const [reports, setReports] = useState([]);
  const [matches, setMatches] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);
  const [verification, setVerification] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchReports();
  }, []);

  // Fetch all saved reports and automatically load a potential match
  async function fetchReports() {
    try {
      const response = await fetch(`${API}/api/reports`);

      if (!response.ok) {
        throw new Error("Failed to load reports");
      }

      const data = await response.json();
      setReports(data);

      // Find the latest lost report to load a demo match
      const latestLostReport = data.find(
        (report) => report.report_type?.toLowerCase() === "lost"
      );

      if (latestLostReport) {
        try {
          const matchResponse = await fetch(
            `${API}/api/matches/${latestLostReport.id}`
          );

          if (matchResponse.ok) {
            const matchData = await matchResponse.json();
            setMatches(matchData.matches || []);
          }
        } catch (matchError) {
          console.error("Could not load matches:", matchError);
        }
      }
    } catch (error) {
      console.error("Error loading reports:", error);
      setMessage("Could not connect to the backend.");
    }
  }

  // Open the Explore Connection popup
  function exploreMatch(report) {
    setSelectedReport(report);
    setVerification("");
    setMessage("");
  }

  // Close the popup
  function closeMatch() {
    setSelectedReport(null);
    setVerification("");
    setMessage("");
  }

  // Submit a new lost/found report
  async function submitReport(e) {
    e.preventDefault();

    setLoading(true);
    setMatches([]);
    setSelectedReport(null);
    setMessage("");

    try {
      const response = await fetch(`${API}/api/reports`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          report_type: reportType,
          item_type: itemType.trim(),
          description: description.trim(),
          location: location.trim(),
          time_info: timeInfo.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not save report");
      }

      setMessage("Your report has been saved successfully!");

      // Clear the form
      setItemType("");
      setDescription("");
      setLocation("");
      setTimeInfo("");

      // Refresh community reports
      await fetchReports();

      // Fetch matches for the newly submitted report
      if (data.report_id) {
        const matchResponse = await fetch(
          `${API}/api/matches/${data.report_id}`
        );

        if (matchResponse.ok) {
          const matchData = await matchResponse.json();
          setMatches(matchData.matches || []);
        }
      }
    } catch (error) {
      console.error("Error submitting report:", error);
      setMessage(error.message || "Could not save your report.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fb">

      {/* NAVIGATION */}
      <nav className="fb-nav">
        <div className="logo">
          Find<span>Back</span>
        </div>

        <div className="navlinks">
          <a href="#report">Report an item</a>
          <a href="#matches">Potential matches</a>
          <a href="#community">Community reports</a>
        </div>
      </nav>

      <main>

        {/* HERO */}
        <section className="hero">
          <div className="hero-badge">
            Community-powered lost & found
          </div>

          <h1>
            Lost something?
            <br />
            <span>Find it back.</span>
          </h1>

          <p>
            FindBack connects lost and found reports through
            meaningful item details, helping belongings
            return to their rightful owners.
          </p>

          <div className="actions">
            <a href="#report" className="primary-btn">
              Report an item
            </a>

            <a href="#community" className="secondary-btn">
              Explore community reports
            </a>
          </div>
        </section>

        {/* REPORT FORM */}
        <section className="report-section container" id="report">
          <h2 className="section-heading">
            Report an item
          </h2>

          <p className="section-subtitle">
            Tell the community what you lost or found.
          </p>

          <div className="report-form">

            <div className="type-toggle">
              <button
                type="button"
                className={reportType === "lost" ? "active" : ""}
                onClick={() => {
                  setReportType("lost");
                  setMessage("");
                }}
              >
                I lost something
              </button>

              <button
                type="button"
                className={reportType === "found" ? "active" : ""}
                onClick={() => {
                  setReportType("found");
                  setMessage("");
                }}
              >
                I found something
              </button>
            </div>

            <form onSubmit={submitReport}>

              <label>Item name</label>

              <input
                type="text"
                placeholder="e.g. Backpack, Wallet, Phone"
                value={itemType}
                onChange={(e) => setItemType(e.target.value)}
                required
              />

              <label>Item description</label>

              <textarea
                placeholder="Describe the item, its colour, distinctive features, accessories, marks..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />

              <label>Location</label>

              <input
                type="text"
                placeholder="Where was it lost or found?"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />

              <label>Time</label>

              <input
                type="text"
                placeholder="e.g. Today around 9 AM"
                value={timeInfo}
                onChange={(e) => setTimeInfo(e.target.value)}
              />

              <button
                type="submit"
                className="submit-btn"
                disabled={loading}
              >
                {loading
                  ? "Submitting..."
                  : reportType === "lost"
                  ? "Submit lost item report"
                  : "Submit found item report"}
              </button>

            </form>

            {message && !selectedReport && (
              <p className="form-message">
                {message}
              </p>
            )}
          </div>
        </section>

        {/* POTENTIAL MATCHES */}
        <section className="matches-section container" id="matches">

          <h2 className="section-heading">
            Potential matches
          </h2>

          <p className="section-subtitle">
            FindBack looks for similarities between
            lost and found reports.
          </p>

          {matches.length > 0 ? (
            <div className="match-grid">

              {matches.map((match, index) => (
                <div className="match-card" key={match.id || index}>

                  <div className="match-top">
                    <span className="match-pill">
                      Potential connection
                    </span>

                    <span className="score">
                      {match.score != null
                        ? `${Math.round(match.score)}%`
                        : "Possible match"}
                    </span>
                  </div>

                  <h3>
                    {match.item_type || "Item"}
                  </h3>

                  <p className="match-description">
                    {match.description}
                  </p>

                  <div className="match-details">
                    <span>
                      📍 {match.location}
                    </span>

                    <span>
                      🕒 {match.time_info || "Time not specified"}
                    </span>
                  </div>

                  <button
                    className="explore-btn"
                    onClick={() => exploreMatch(match)}
                  >
                    Explore connection ↗
                  </button>

                </div>
              ))}

            </div>
          ) : (
            <div className="empty">
              <p>
                No potential matches currently available.
              </p>

              <p>
                New reports may help find a connection.
              </p>
            </div>
          )}

        </section>

        {/* COMMUNITY REPORTS */}
        <section
          className="reports-section container"
          id="community"
        >

          <h2 className="section-heading">
            Community reports
          </h2>

          <p className="section-subtitle">
            Recent lost and found reports from the community.
          </p>

          {reports.length > 0 ? (
            <div className="report-grid">

              {reports.map((report) => (
                <div
                  className="report-card"
                  key={report.id}
                >

                  <span
                    className={`report-status ${
                      report.report_type?.toLowerCase() === "lost"
                        ? "lost"
                        : "found"
                    }`}
                  >
                    {report.report_type} item
                  </span>

                  <h3>
                    {report.item_type}
                  </h3>

                  <p>
                    {report.description}
                  </p>

                  <div className="report-details">
                    <span>
                      📍 {report.location}
                    </span>

                    <span>
                      🕒 {report.time_info || "Time not specified"}
                    </span>
                  </div>

                </div>
              ))}

            </div>
          ) : (
            <div className="empty">
              No reports have been submitted yet.
            </div>
          )}

        </section>

      </main>

      {/* FOOTER */}
      <footer>
        <h2>
          Find<span>Back</span>
        </h2>

        <p>
          Small acts. Big returns.
        </p>

        <p>
          Community-powered recovery.
        </p>
      </footer>

      {/* EXPLORE CONNECTION MODAL */}
      {selectedReport && (
        <div
          className="modal-overlay"
          onClick={closeMatch}
        >

          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="close-btn"
              onClick={closeMatch}
              aria-label="Close popup"
            >
              ×
            </button>

            <p className="modal-label">
              Potential connection
            </p>

            <h2>
              {selectedReport.item_type}
            </h2>

            <p className="modal-description">
              {selectedReport.description}
            </p>

            <div className="modal-details">
              <p>
                📍 {selectedReport.location}
              </p>

              <p>
                🕒 {selectedReport.time_info || "Time not specified"}
              </p>
            </div>

            <h3>
              Safe verification
            </h3>

            <p>
              Do not reveal all identifying details publicly.
              Confirm a distinctive detail known only to the item's owner.
            </p>

            <textarea
              className="verification-box"
              placeholder="Enter your private verification detail..."
              value={verification}
              onChange={(e) => {
                setVerification(e.target.value);
                setMessage("");
              }}
            />

            <button
              className="explore-btn"
              onClick={() => {
                if (!verification.trim()) {
                  setMessage(
                    "Please enter a verification detail first."
                  );
                  return;
                }

                setMessage(
                  "Demo confirmation: Arrange a safe pickup at a public, staffed location. Never share sensitive personal information publicly."
                );
              }}
            >
              Continue to safe pickup
            </button>

            {message && (
              <div className="verification-message">
                {message}
              </div>
            )}

            <button
              className="back-btn"
              onClick={closeMatch}
            >
              Back
            </button>

          </div>
        </div>
      )}

    </div>
  );
}