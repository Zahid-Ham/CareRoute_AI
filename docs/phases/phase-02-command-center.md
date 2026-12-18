# Phase 02 (Frame 01) — Dispatcher Command Center

**Status:** Complete (Frontend Simulation Verified)  
**Master Specification:** [context.md](../../context.md)

---

## 1. Implemented Components & Architecture

### Centralized Simulation State (`frontend/src/features/simulation/`)
- `mockData.js`: Synthetic Mumbai/MMR dataset containing **8 partner hospitals** (with coordinates, medical capabilities, and simulated readiness scores), **12 ambulances** (with status and coordinates), and **3 active emergency cases** (`ER-1042` Cardiac Emergency, `ER-1043` Road Accident, `ER-1044` Trauma Case) with routes, ETAs, and 5-stage event timelines.
- `SimulationContext.jsx`: `SimulationProvider` and `useSimulation()` hook deriving KPIs (`activeEmergencies`, `ambulancesOnDuty`, `availableAmbulances`, `partnerHospitals`, `avgTimeToCareMinutes`) from shared state, managing `selectedCaseId`, and advancing simulated ambulance movement along active routes (respecting `prefers-reduced-motion`).

### Dispatcher Application Shell & Command Center (`frontend/src/layouts/`, `frontend/src/features/dispatcher/`)
- `DispatcherLayout.jsx`, `Sidebar.jsx`, `Header.jsx`: Persistent desktop sidebar + collapsible mobile drawer with all 9 operational routes, active case badge, `Simulation Mode` indicator, live clock, theme toggle, notification bell, and dispatcher profile.
- `KpiGrid.jsx`: Four summary cards derived from `useSimulation().kpis`.
- `EmergencyMap.jsx`: Interactive MapLibre GL JS Mumbai/MMR map (`Live Map` / `Heatmap` switch, layer visibility toggles for Ambulances/Incidents/Hospitals, Zoom `+`/`-`/Recenter controls, clickable markers with popups, selected case route polyline, and clean disposal on unmount).
- `ActiveEmergenciesPanel.jsx`: `+ Report New Emergency` CTA (`/app/new-emergency`) and interactive incident queue updating map, route, hospital, and timeline on selection.
- `HospitalReadinessPanel.jsx`: Simulated readiness scores (`72%`, `68%`, `63%`, `54%`) with semantic progress bars and `/app/hospitals` link.
- `CaseTimeline.jsx`: Ongoing case 5-stage progress timeline, selected hospital, distance, ETA, and `View Details` link (`/app/active-cases?case=...`).
- `AppSectionPlaceholder.jsx`: Clean placeholder shell for the remaining 8 `/app/*` routes.

---

## 2. Routes & Landing Integration

- Connected `Launch Interactive Demo`, `Launch interactive demo`, and `Run Demo` CTAs on the landing page (and `/demo`) to `/app/command-center`.
- Registered `/app/command-center`, `/app/new-emergency`, `/app/active-cases`, `/app/hospitals`, `/app/ambulances`, `/app/digital-twin`, `/app/analytics`, `/app/how-it-works`, and `/app/settings` inside `AppRoutes.jsx` wrapped by `SimulationProvider`.

---

## 3. Essential Verification Results

- **Prettier & ESLint:** `npm --prefix frontend run lint` passed (`0` errors, `0` warnings).
- **Production Build:** `npm --prefix frontend run build` succeeded (`dist/assets/EmergencyMap-*.js` code-split via `React.lazy`).
- **Browser Verification (Chromium):**
  - Verified landing page `Launch Interactive Demo` navigation to `/app/command-center`.
  - Verified MapLibre map mount, `Heatmap` / `Live Map` toggle, and selecting `Road Accident` updating the ongoing case timeline to `Cooper Hospital`.
  - Verified zero horizontal overflow on desktop (`1440×900`) and mobile (`390×844`) with `0` page errors.

---

## 4. Remaining Integration Requirements

- Replace `mockData.js` / `SimulationContext.jsx` simulation adapters with FastAPI + Firestore/WebSocket APIs in subsequent backend-integrated slices.
- Implement the remaining 8 `/app/*` views (`New Emergency`, `Active Cases`, `Hospitals`, `Ambulances`, `Digital Twin`, `Analytics`, `How It Works`, `Settings`) in their dedicated frames.
