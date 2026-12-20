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

## 7. Screenshots

### OpsPulse Application
- **Dashboard & Live KPI Tracking**
  ![OpsPulse Dashboard](screenshots/dashboard.png)
- **Incident Status Dropdown**
  ![OpsPulse Status Dropdown](screenshots/status-dropdown.png)

### CodeZero (`frigga.code0`) Exploration
- **Architecture Diagram & Overview (Chat)**
  ![CodeZero Chat Architecture](screenshots/codezero-chat-arch.png)
- **Data Flow & Error Contract Analysis (Chat)**
  ![CodeZero Chat Data Flow](screenshots/codezero-chat-flow.png)
- **Module Dependency Graph**
  ![CodeZero Graph](screenshots/codezero-graph.png)
- **Functions & Feature Mapping**
  ![CodeZero Functions](screenshots/codezero-functions.png)
- **Git Tree History**
  ![CodeZero Git Tree](screenshots/codezero-gittree.png)

---

## 8. CodeZero (`frigga.code0`) Evaluation & Tasks

- **Extension Tested:** `frigga.code0` (CodeZero AI IDE v2.3.5) inside VS Code on Windows
- **Repository Indexed:** `https://github.com/RoshaniBKamble/opspulse` (`main`, commit `c5a7829`)

### Tasks Run
1. **Architecture & API Mapping (Chat):** Asked CodeZero to explain the architecture of `opspulse` and how `client/src/App.jsx` communicates with `server/routes/incidents.js`.
   - *Result:* Produced a clear MERN architecture diagram, traced `deleteIncident(id)` → `DELETE /api/incidents/:id` → `router.delete('/:id')`, mapped the `useEffect([filters])` + `Promise.all` reactive fetching pattern, and documented the shared `{ error: "message" }` contract.
2. **Codebase Visualization (`Graph` & `Functions`):** Explored the `server` → `routes` → `models` module dependency graph and confirmed CodeZero detected 2 features (`client` with 6 files and `server` with 3 files / 6 routes).
3. **Repository History (`Git Tree`):** Verified local `main` and remote `origin/main` tracking commit `c5a7829` directly inside VS Code.

---

## 9. Honest Feedback & Observations

### What Worked Well
- **Accurate cross-file reasoning:** CodeZero caught a real performance tradeoff in `/api/incidents/stats` (loading the full collection to count in JavaScript instead of using a MongoDB `$group` aggregation pipeline).
- **Unified VS Code workspace:** Having `Git Tree`, `Chat`, `Functions`, `Tasks`, and `Graph` in one panel kept everything accessible without switching windows.

### Friction Points / Suggestions for Improvement
- **Local-only repos aren't supported for indexing:** Adding a newly initialized local folder gave *"This repository has no remote, so it cannot join your team's..."* before pushing to GitHub.
- **Extra onboarding step for Chat:** After signing in with Frigga, Chat failed with *"OpenRouter is not connected"* until running `CodeZero: Connect OpenRouter` from the Command Palette and authorizing it in the browser. A guided first-run wizard would make onboarding much smoother.


## Known Limitations
- No authentication/RBAC yet (single-team workspace).
- No automated unit/integration test suite configured yet.
