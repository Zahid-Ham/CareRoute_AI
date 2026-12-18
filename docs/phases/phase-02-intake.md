# Phase 02 (Frame 02) — Emergency Case Intake

**Status:** Complete (Steps 01–03 Implemented & Verified; Steps 04–05 Prepared)  
**Master Specification:** [context.md](../../context.md)

---

## 1. Implemented Architecture & Components

### Centralized Draft & Simulation State (`frontend/src/features/simulation/`)
- `mockData.js`: Added `MUMBAI_LOCATIONS` (10 predefined searchable Mumbai/MMR locations) and `equipment` tags (`ALS`, `BLS`, `Cardiac Monitor`, `Trauma Kit`, `Ventilator`, `Stroke Kit`) to `INITIAL_AMBULANCES`.
- `SimulationContext.jsx`: Extended with `draftCase` state persisted in `localStorage` (`careroute-intake-draft-v1`), plus `updateDraft`, `setDraftStep`, `discardDraft`, and `loadSampleScenario`. Drafts do not increment `activeEmergencies` or reserve ambulances until final confirmation.

### Modular Intake Components (`frontend/src/features/intake/`)
- `NewEmergencyPage.jsx` & `EmergencyIntakeWizard.jsx`: 5-step intake wizard (`Case Details`, `Patient Assessment`, `Location & Dispatch`, `Hospital Recommendation`, `Confirm & Assign`) with step validation, backward navigation, unsaved-draft discard confirmation modal, and Steps 04–05 prepared for CARE Engine integration.
- `IntakeStepper.jsx`: Accessible horizontal 5-step progress indicator.
- `EmergencyTypeSelector.jsx`, `PatientInformationForm.jsx`, `SeveritySelector.jsx`: Step 01 controls with manual dispatcher severity selection, character counter (`0 / 200`), and field-level validation.
- `IncidentLocationMap.jsx`: Searchable Mumbai/MMR location dropdown + lazy-loaded MapLibre GL JS map supporting click-to-select coordinates, draggable incident marker, zoom/recenter controls, and ambulance route preview in Step 03.
- `IncidentSummary.jsx`: Real-time summary card reflecting type, patient, location, severity, capabilities, and staged ambulance.
- `PatientAssessmentForm.jsx`: Step 02 optional simulated vitals, medical history, required medical capabilities chips, dispatcher notes, `Load Sample Scenario`, and dynamic assessment summary.
- `AmbulanceSelector.jsx`: Step 03 available ambulance comparison (Haversine distance, simulated pickup ETA, equipment, transparent `Recommended` rule, and manual selection).
- `WizardNavigation.jsx`: `Cancel`, `Previous`, `Save as Draft`, and `Next` actions.

---

## 2. Essential Verification Results

- **Prettier & ESLint:** `npm --prefix frontend run lint` passed.
- **Production Build:** `npm --prefix frontend run build` succeeded (`dist/assets/IncidentLocationMap-*.js` code-split).
- **Browser Verification (Chromium):**
  - Verified `/app/command-center` → `Report New Emergency` → `/app/new-emergency`.
  - Verified Step 01 validation (`Enter a valid age (0–120).`), dynamic `IncidentSummary` update (`62 years`), Step 02 `Load Sample Scenario`, Step 03 `AMB-04` selection, and `Save as Draft` + page reload persistence.
  - Verified zero horizontal overflow on desktop (`1440×900`) and mobile (`390×844`) with `0` page errors.
