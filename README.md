# OpsPulse — Cloud & API Incident Tracker

A lightweight full-stack MERN application built for engineering teams to log, filter, track, and resolve cloud service incidents with real-time status counts.

## 1. Description
Small teams often lose track of active outages and service degradations across chat threads. OpsPulse centralizes incident reporting, severity triage, and status updates in one clean dashboard.

## 2. Features & Functionality
- Create, search, filter (by status/severity/keyword), update status, and delete incidents.
- Real-time KPI summary cards (`Total`, `Open`, `Investigating`, `Resolved`, `Active Critical`).
- Client-side and server-side validation, invalid ObjectId checks, and global error handling.

## 3. Technologies Used
- **Frontend:** React.js (Vite), Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **AI Development Tool:** Code0 VS Code Extension (`frigga.code0`)

## 4. Application Architecture
`React UI (client/src/App.jsx)` -> `API Wrapper (client/src/api.js)` -> `Express REST API (server/routes/incidents.js)` -> `Mongoose Model (server/models/Incident.js)` -> `MongoDB`

## 5. Setup & Installation
```bash
git clone <YOUR_PUBLIC_REPO_URL>
cd opspulse

# Backend
cd server && npm install
cp .env.example .env  # Add your MongoDB URI

# Frontend
cd ../client && npm install
```

## 6. Running the Application
```bash
# Terminal 1 (Backend on port 5000)
cd server && npm run dev

# Terminal 2 (Frontend on port 5173)
cd client && npm run dev
```

## 7. Screenshots / Demo
*(Add 2-3 screenshots of your running dashboard here before submitting.)*

## 8. AI Development Experience (Code0)
*(Write 3-4 sentences describing your honest experience using Code0 inside VS Code.)*

## 9. Specific Tasks Using Code0 (3-5 Activities)
1. **Task:** Explaining project structure / API routes - *How Code0 helped:* ... | *What I independently verified:* ... | *Outcome:* ...
2. **Task:** Tracing frontend-to-backend data flow (`api.js` -> `incidents.js`) - *How Code0 helped:* ... | *What I independently verified:* ... | *Outcome:* ...
3. **Task:** Reviewing validation/error handling in `Incident.js` & `incidents.js` - *How Code0 helped:* ... | *What I independently verified:* ... | *Outcome:* ...

## Known Limitations
- No authentication/RBAC yet (single-team workspace).
- No automated unit/integration test suite configured yet.
