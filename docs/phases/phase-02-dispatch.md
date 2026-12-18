# Phase 02 — Frame 04: Intelligent Routing & Final Dispatch Confirmation

**Status:** Completed (Frontend Simulation)  
**Scope:** Step 05 (`Confirm & Assign`) of the Emergency Intake Wizard, simulated multi-route comparison, dispatch validation, atomic state transition, `localStorage` persistence, and functional `/app/active-cases` view.

---

## 1. Implemented Components & Services

### Services (`frontend/src/features/dispatch/`)
- **`routeSimulationService.js`**:
  - `generateRouteAlternatives(incidentCoords, hospitalCoords, timeBreakdown, trafficCondition)` generates three simulated Mumbai/MMR route alternatives:
    1. `route-primary`: Optimized CARE Corridor (shortest simulated distance, balanced reliability)
    2. `route-bypass`: Arterial Express Bypass (slightly longer distance, lower congestion delay, higher reliability)
    3. `route-arterial`: Coastal / Link Road Alternative (contingency route)
  - Dynamically recalculates `totalTimeToCareMin` from ambulance-to-incident travel, pickup/stabilization, incident-to-hospital travel, and hospital preparation/handover delay.
- **`dispatchValidationService.js`**:
  - `validateDispatchPlan({ draftCase, selectedAmbulance, candidate, selectedRoute })` evaluates seven mandatory invariants before dispatch confirmation:
    1. Mandatory case details & severity complete
    2. Selected ambulance available (`status === 'Available'`)
    3. Ambulance equipment satisfies required clinical capabilities
    4. Selected hospital clinically eligible (`candidate.isEligible`)
    5. Required hospital capacity available in simulation
    6. Valid route selected
    7. Valid positive estimated total time to care

### Step 05 UI Components (`frontend/src/features/dispatch/`)
- `DispatchConfirmation.jsx`: Three-column responsive layout orchestrating Step 05, route switching, validation checklist, modify/draft actions, and atomic dispatch confirmation.
- `DispatchSummary.jsx`: Case ID, emergency type, severity, patient info, incident location, selected ambulance/hospital, distance, and estimated time to care.
- `DispatchAssignments.jsx`: Assigned ambulance capabilities and selected hospital readiness/capabilities (`Hospital Acceptance: Pending` prior to hospital workflow).
- `RouteDispatchMap.jsx`: Lazy-loaded MapLibre GL JS map displaying incident, ambulance, and hospital markers alongside solid selected and dashed alternative routes.
- `RouteComparisonPanel.jsx`: Interactive route selector updating distance, ETA, reliability, and timeline on click.
- `EstimatedIncidentTimeline.jsx`: Six-stage emergency journey timeline distinguishing completed/recorded milestones from estimated future milestones.
- `DispatchValidationChecklist.jsx`: Dynamic checklist driven by `validateDispatchPlan`, disabling confirmation with clear remediation links when any check fails.
- `ExpectedOutcomePanel.jsx`: Compares selected plan time-to-care against the nearest eligible hospital baseline (minutes and percentage difference, handling neutral or slower selections transparently).
- `DispatchConfirmationDialog.jsx`: Accessible modal summarizing ambulance, hospital, and route before committing dispatch.

### Active Cases View (`frontend/src/features/dispatcher/`)
- `ActiveCasesList.jsx` & `ActiveCasesPage.jsx`: Functional `/app/active-cases` view displaying active emergency cases, `Hospital Acceptance: Pending` status, assigned ambulance/route, journey timeline, and pending hospital coordination requests.

---

## 2. State Transitions & Persistence (`SimulationContext.jsx`)

- **Atomic Confirmation (`confirmAndDispatchEmergency`)**:
  - Re-validates the plan and guards against duplicate submissions.
  - Converts `draftCase` into an active case using the same `caseId` (`CR-XXXX`).
  - Updates the assigned ambulance status to `Dispatched` via `ambulanceOverrides` without prematurely committing hospital bed capacity.
  - Creates a simulated hospital coordination request with `hospitalAcceptanceStatus: 'Pending'`.
  - Records dispatch timestamp, initial timeline events, selected route, and recommendation score.
  - Clears `draftCase` from draft storage (`localStorage`) so drafts never inflate active emergency counts.
- **State Persistence**:
  - `cases`, `ambulanceOverrides`, and `coordinationRequests` persist in `localStorage` under `careroute-sim-state-v1` so refreshing the page preserves dispatched cases and Command Center metrics.

---

## 3. Simulation Assumptions & Integration Notes

- All routes, traffic conditions, travel times, ambulance positions, and hospital capacities are **synthetic demonstration data** for Mumbai/MMR.
- Route geometry uses deterministic interpolated waypoints rather than live OSRM/Mapbox routing or real-time traffic feeds.
- Hospital capacity is **not** decremented upon dispatch; capacity commitment is deferred to the upcoming Hospital Portal acceptance workflow.
- Future backend integration will replace `routeSimulationService.js`, `dispatchValidationService.js`, and `SimulationContext` actions with FastAPI endpoints (`/api/v1/dispatches`, `/api/v1/hospitals`, `/api/v1/ambulances`) and Firestore real-time listeners.
