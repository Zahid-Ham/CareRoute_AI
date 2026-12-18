# Phase 02 — Frame 05: Hospital Coordination, Acceptance & Capacity Commitment

**Status:** Completed (Frontend Simulation)  
**Scope:** Hospital Coordination & Acceptance portal (`/app/hospitals`), Capacity Commitment Engine, pre-arrival preparation workflow, hospital decline/reassessment flow, and application-wide state synchronization.

---

## 1. Implemented Components & Services

### Capacity Commitment Engine (`frontend/src/features/hospital/capacityCommitmentService.js`)
- Tracks structured simulated resource pools per hospital (`emergencyBeds`, `icuBeds`, `cardiacBeds`, `cathLab`, `operatingTheatre`, `specialists`) with `{ total, occupied, reserved, available }` where `available = Math.max(0, total - occupied - reserved)`.
- **`getRequiredResourcesForCase(emergencyCase)`**: Determines required simulated resources based on emergency type, severity, and required capabilities.
- **`validateHospitalAcceptance(hospital, emergencyCase, reservations)`**: Revalidates hospital operational status, required clinical capabilities, no duplicate reservation for `emergencyCase.id`, and sufficient `available >= required` capacity.
- **`enrichHospitalWithResources(baseHospital, reservations, adjustment)`**: Dynamically updates `availableBeds`, `icuBeds`, and `readinessScore` so Command Center, CARE Intelligence Engine, and Hospital Coordination share one source of truth.
- **`buildPreparationChecklist(emergencyCase, hospitalName)`**: Generates operational pre-arrival preparation tasks tailored to the case.

### Hospital Coordination UI (`frontend/src/features/hospital/`)
- `HospitalCoordinationPage.jsx`: Main `/app/hospitals` workspace with `HospitalSelector`, 4 functional tabs (`Incoming Requests`, `Active Patients`, `Prepared`, `Hospital Readiness`), and responsive 3-column layout for Incoming Requests.
- `HospitalSelector.jsx`: Participating hospital switcher with pending request counts and simulated coordinator role badge.
- `IncomingRequestQueue.jsx`: Severity- and age-sorted pending request queue.
- `EmergencyRequestDetails.jsx`: `Clinical & Dispatch`, `Requirements`, and `Timeline` tabs, `View Route on Map` modal, operational preparation preview, and dispatcher communication thread.
- `HospitalResponsePanel.jsx` & `HospitalCapacityGrid.jsx`: Selected hospital readiness score, 4-card capacity grid, `Accept & Prepare` (with resource reservation confirmation dialog), `Decline Request`, and `Request More Information`.
- `HospitalDeclineDialog.jsx` & `InformationRequestDialog.jsx`: Accessible dialogs for structured decline reasons and dispatcher info requests.
- `ActivePatientsPanel.jsx` & `PreparationChecklist.jsx`: Interactive pre-arrival checklist with progress indicator; completing all tasks automatically transitions the case to `Prepared`.
- `PreparedPatientsPanel.jsx`: Displays cases with completed pre-arrival preparation and committed resources.
- `HospitalReadinessPanel.jsx`: Resource utilization table (`Total`, `Occupied`, `Reserved`, `Available`), active reservations by case ID, and simulated operational controls (`Accepting Emergency Cases`, resource capacity +/- adjustments).

---

## 2. Request Lifecycle & State Transitions

1. **Pending** (created on Step 05 Dispatch Confirmation or initial demo state)
   - Hospital capacity is **not** reserved yet.
2. **Accepted** (`acceptAndPrepareRequest`)
   - Validates capabilities and capacity, reserves required resources under `reservations[caseId]`, generates `prepChecklist`, updates case `hospitalAcceptanceStatus: 'Accepted'`, appends timeline event, and notifies dispatcher.
   - Moves request to **Active Patients** tab.
3. **Prepared** (`togglePreparationTask` reaches 100%)
   - Updates request `status: 'Prepared'` and case `hospitalAcceptanceStatus: 'Prepared'`, appends timeline milestone, and emits readiness notification.
   - Moves request to **Prepared** tab.
4. **Declined** (`declineHospitalRequest`)
   - Requires a decline reason, releases any reservation for `caseId`, marks case `requiresDestinationReassessment: true` and appends `hospitalId` to `excludedHospitalIds`, and notifies dispatcher.
   - `careEngine.js` excludes declined hospitals for that case until explicitly reconsidered.

---

## 3. Simulation Assumptions & Integration Notes

- All hospital capacities, reservations, readiness scores, and coordinator/dispatcher role switches are **synthetic demonstration features** stored in `localStorage` (`careroute-sim-state-v1`).
- Future backend integration will replace `capacityCommitmentService.js` and `SimulationContext` actions with FastAPI transactions and Firestore real-time listeners.
