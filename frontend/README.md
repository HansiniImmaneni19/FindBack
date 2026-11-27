# FindBack — Lost & Found, Connected

FindBack is a community-driven lost-and-found platform designed to help people reconnect with lost belongings through structured reporting and similarity-based matching.

## Problem
Lost belongings are frequently reported through informal channels such as messaging groups, notice boards and word of mouth. This makes searching for items and reconnecting owners with finders difficult.

## Solution
FindBack centralizes lost and found reports and helps users discover potential matches based on item details, descriptions and location information.

## Features
- Lost item reporting
- Found item reporting
- Similarity-based matching
- Community reports
- Explore Connection interface
- Ownership verification demo
- Safe pickup guidance
- SQLite database persistence
- Docker Compose support

## Technology Stack

**Frontend:** React, Vite, JavaScript, CSS

**Backend:** Python, Flask, Flask-CORS

**Database:** SQLite

**Containerization:** Docker, Docker Compose

## Matching Approach
FindBack compares lost and found reports using item type, description similarity and location information.

The current prototype uses text similarity-based matching and is not a semantic AI model.

## Architecture
- React frontend for reporting and viewing items
- Flask backend for API requests and matching logic
- SQLite for persistent report storage
- Docker Compose for running the application

## Run with Docker

### Prerequisites
- Docker Desktop

### Start
```bash
docker compose up --build
```

### Application
- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- Reports API: http://localhost:5000/api/reports

### Stop
```bash
docker compose down
```

## Initial Pilot
FindBack proposes an initial pilot focused on a college commuting community of approximately 100 commuters, including students, conductors and campus security.

QR codes can be placed at buses and security locations to encourage reporting.

Pilot goal: Aim to recover at least 6 of the first 10 reported items within 48 hours.

## Safe Recovery
- Avoid publicly sharing personal contact information.
- Verify ownership using distinctive item details.
- Arrange pickup at safe, public or staffed locations.
- Consider campus security or designated collection points.

The current prototype demonstrates verification and pickup guidance; it does not implement a fully integrated messaging or identity verification system.

## Future Enhancements
- Voice-based reporting
- Telugu and multilingual support
- Improved semantic matching
- Match notifications
- QR-based reporting
- Secure verification
- Campus security integration
- Cloud deployment

## Hackathon
Developed as a prototype for Build for Bharat.

**FindBack — Because lost shouldn't mean gone.**