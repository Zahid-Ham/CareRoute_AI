# CareRoute AI

**Not the nearest hospital. The earliest appropriate care.**

CareRoute AI is a predictive emergency care orchestration platform designed for Mumbai and the Mumbai Metropolitan Region (MMR). It connects ambulance crews, dispatchers, and receiving hospitals through a shared emergency case record, readiness-aware destination recommendations, atomic capacity commitments, parallel pre-arrival preparation, and adaptive routing.

> **Prototype Safety Disclaimer:** CareRoute AI is a hackathon decision-support prototype built for Singularity 2.0, not a clinically validated medical device or live emergency dispatch service. All patient cases, hospital readiness states, GPS movements, and disruption scenarios are synthetic or simulated. Never represent simulated availability as verified live hospital capacity, never diagnose patients from symptoms, and always require human approval for destination decisions.

---

## Core Value Proposition

Nearest-hospital routing alone overlooks specialist availability, equipment, bed capacity, preparation delays, and changing road conditions. CareRoute AI optimizes for **earliest appropriate treatment** by combining:

- **Clinical Eligibility:** Hard-constraint filtering against crew-entered clinical requirements.
- **Arrival-Time Readiness:** Rules-based forecasting of resource availability at estimated arrival time, with explicit data freshness and uncertainty flags.
- **Route & Resource Optimization:** Road-network travel estimates combined with remaining wait, residual preparation time, and multi-ambulance allocation (OR-Tools CP-SAT).
- **Coordinated Execution:** Transactional capacity commitments, hospital pre-arrival checklists, synchronized live tracking, crew-approved adaptive failover, and an Emergency Digital Twin for reproducible baseline comparisons.

---

## Technology Stack

- **Frontend:** React + Vite (JavaScript / JSX), Tailwind CSS with custom CSS design tokens, React Router, Motion for React, Lucide React, Recharts, Driver.js
- **Maps & Routing:** MapLibre GL JS (OpenStreetMap-compatible basemap with attribution), OSRM routing
- **Backend:** Python, FastAPI, Pydantic, Firebase Admin SDK, OR-Tools CP-SAT
- **Persistence & Identity:** Firebase Firestore and Firebase Auth
- **Testing:** Pytest, Vitest, React Testing Library, Playwright
- **Deployment Target:** Vercel (frontend), Render / Docker (backend)

---

## Repository Structure

```text
CareRoute_AI/
├── context.md                 # Master project specification and source of truth
├── README.md                  # Project overview and current status
├── .gitignore                 # Root Git ignore rules
├── frontend/                  # React + Vite (JS/JSX) web application
│   ├── public/
│   ├── src/
│   │   ├── app/               # Entry points, providers, router
│   │   ├── assets/            # Images, illustrations, fonts
│   │   ├── components/        # Reusable UI, common, feedback, and map components
│   │   ├── layouts/           # Public, dispatcher, hospital, and ambulance layouts
│   │   ├── features/          # Feature-scoped vertical slice modules
│   │   ├── hooks/             # Shared custom hooks
│   │   ├── services/          # Shared API clients and external integrations
│   │   ├── styles/            # Design tokens, themes, global & responsive styles
│   │   └── utils/             # Shared utilities
│   └── tests/                 # Frontend unit/component tests
├── backend/                   # Python + FastAPI backend service
│   ├── app/
│   │   ├── core/              # Configuration, security, logging, error handling
│   │   ├── api/v1/            # Versioned HTTP and WebSocket endpoints
│   │   ├── schemas/           # Pydantic validation and API contracts
│   │   ├── repositories/      # Persistence interfaces, Firestore & in-memory adapters
│   │   ├── services/          # Application services and workflow orchestration
│   │   └── care/              # CARE Intelligence Engine algorithms & CP-SAT allocation
│   └── tests/                 # Backend unit and integration tests
├── firebase/                  # Firebase rules, Firestore indexes, emulator config
├── scripts/                   # Development, seed, reset, and verification scripts
├── e2e/                       # Cross-application Playwright end-to-end tests
└── docs/
    └── phases/                # Phase-wise implementation logs and reports
```

---

## Development Methodology

CareRoute AI follows **Vertical Slice Development**. After the shared Phase 00 Foundation, each feature (F01–F16) is implemented end-to-end across UI, responsive layouts, API contracts, persistence, authorization, integration, testing, and visual verification before advancing to the next feature.

All architectural, functional, UI/UX, and safety rules are governed by [context.md](./context.md) as the master specification.

---

## Development Setup & Verified Commands

### Prerequisites
- Node.js `v24.19.0`+ and npm `11.x`
- Python `3.11`+ (`3.14.7` verified in `backend/.venv/`)
- Java `25`+ (required for local Firebase Emulators)

### Environment Templates
- Copy `frontend/.env.example` to `frontend/.env.local` for local overrides.
- Copy `backend/.env.example` to `backend/.env` for local overrides (defaults to `DATA_BACKEND=memory` and `demo-careroute`).

### Root Commands
- `npm run dev` — Start FastAPI backend (`127.0.0.1:8000`) and Vite frontend (`localhost:5173`) together
- `npm run dev:frontend` / `npm run dev:backend` — Start frontend or backend individually
- `npm run lint` — Run ESLint (frontend) and Ruff (backend)
- `npm run test` — Run Vitest (frontend) and Pytest (backend)
- `npm run test:e2e` — Run Playwright Chromium end-to-end smoke tests
- `npm run build` — Build frontend production bundle + PWA shell
- `npm run emulators` — Start local Firebase Auth (`9099`), Firestore (`8080`), and UI (`4000`) emulators for `demo-careroute`

---

## Current Development Status

- **Current Phase:** `Phase 00 — Project Foundation` (Complete — Steps 01–04 Verified)
- **Status:** Shared frontend design system, theme provider, accessible UI primitives, Axios API client, FastAPI health/readiness API, Pydantic settings, Firebase deny-by-default rules/emulator config, conservative PWA manifest, and Vitest/Pytest/Playwright test harnesses are verified. Product features (F01–F16) have not been implemented yet.
