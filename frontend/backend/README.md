# FindBack — Lost & Found, Connected

FindBack is a community-driven lost-and-found platform that helps people reconnect with their lost belongings through structured item reporting and similarity-based matching.

Instead of relying entirely on scattered messages or notices, FindBack allows users to report lost and found items and discover potentially matching reports based on item details, descriptions and locations.

## Problem

Lost belongings are often reported through informal channels such as WhatsApp groups, notice boards or word of mouth. These methods make it difficult to search for items, identify possible matches and connect the right people.

## Solution

FindBack provides a centralized platform where users can:

- Report lost belongings.
- Report found belongings.
- View community reports.
- Discover potential matches between lost and found reports.
- Explore potential connections.
- Use a guided verification demo and safe-pickup guidance.

## Features

- **Lost & Found Reporting:** Submit item details, descriptions, location and time information.
- **Similarity-Based Matching:** Compare report details to identify potentially matching items.
- **Community Reports:** Browse reports submitted through the platform.
- **Explore Connection:** Explore a potential connection between reports.
- **Verification Demo:** Enter identifying information as part of the demonstration flow.
- **Safe Pickup Guidance:** Encourage safe and public pickup arrangements.
- **Persistent Storage:** Store reports using SQLite.
- **Docker Support:** Run the application using Docker Compose.

## Technology Stack

### Frontend
- React
- Vite
- JavaScript
- CSS

### Backend
- Python
- Flask
- Flask-CORS

### Database
- SQLite

### Containerization
- Docker
- Docker Compose

## System Architecture

The application follows a simple frontend-backend-database architecture.

1. **Frontend:** React application provides the user interface for reporting items and viewing matches.
2. **Backend:** Flask API receives requests, processes reports and handles matching logic.
3. **Database:** SQLite stores submitted reports.
4. **Matching Engine:** Compares report attributes and description similarity to identify potential connections.
5. **Docker:** Runs the frontend and backend services using Docker Compose.

## Matching Approach

FindBack uses a similarity-based matching mechanism to compare lost and found reports.

The matching process considers:

- Item type
- Description similarity
- Location information

The system identifies potential matches between reports of opposite types, such as a lost item and a found item.

**Note:** The current prototype uses text-similarity-based matching and is not a semantic AI matching model.

## Project Structure

```text
FindBack/
│
├── Dockerfile
├── docker-compose.yml
├── requirements.txt
├── findback.db
│
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── App.css
    │   └── ...
    │
    ├── backend/
    │   ├── app.py
    │   └── findback.db
    │
    ├── package.json
    └── ...
```

## Running FindBack with Docker

### Prerequisites

- Docker Desktop
- Git

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

```bash
cd FindBack
```

### 2. Start the application

```bash
docker compose up --build
```

### 3. Access the application

Frontend:

http://localhost:5173

Backend:

http://localhost:5000

Reports API:

http://localhost:5000/api/reports

### 4. Stop the application

```bash
docker compose down
```

## Initial Pilot Plan

FindBack proposes an initial pilot focused on a college commuting community.

- Target users: Students, bus commuters, conductors and campus security.
- Initial pilot audience: Approximately 100 commuters.
- Reporting access: QR codes placed at buses and designated security locations.
- Recovery goal: Aim to facilitate the recovery of at least 6 of the first 10 reported items within 48 hours during the pilot.

## Safe Recovery Approach

FindBack encourages users to:

- Avoid sharing personal contact information publicly.
- Verify ownership using distinctive item details.
- Arrange pickup in safe, public or staffed locations.
- Use campus security or designated collection points when appropriate.

The current prototype demonstrates the verification and safe-pickup flow. It does not provide a fully integrated messaging or identity-verification service.

## Future Enhancements

- Voice-based item reporting.
- Multilingual support, including Telugu and Indian English.
- Improved semantic matching.
- Notification system for potential matches.
- QR-based reporting access.
- Secure identity and ownership verification.
- Integration with campus security and lost-and-found desks.
- Deployment to a cloud hosting platform.

## Hackathon Project

FindBack is developed as a prototype for the Build for Bharat hackathon, with a focus on practical community-based lost-and-found recovery.

---

**FindBack — Because lost shouldn't mean gone.**