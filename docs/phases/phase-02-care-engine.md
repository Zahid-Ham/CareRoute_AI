# Phase 02 (Frame 03) — CARE Intelligence Engine (Intelligent Hospital Recommendation)

**Status:** Complete (Client-Side Simulation Verified)  
**Master Specification:** [context.md](../../context.md)

---

## 1. Scoring Formula, Eligibility Rules & Simulation Assumptions

### Mandatory Clinical & Operational Eligibility Filters (`careEngine.js`)
Hospitals failing any filter are excluded and never recommended regardless of distance or score:
1. `acceptingEmergency === true`
2. `operational === true && reachable === true`
3. `floor(availableBeds * capacityMultiplier) > 0`
4. Every capability in `draftCase.requiredCapabilities` is present in `hospital.capabilities`.
5. If `ICU` is required or `severity === 'Critical'`, `floor(icuBeds * capacityMultiplier) > 0`.

### Illustrative Weighted Scoring Model (`careScoringConfig.js`)
Eligible hospitals are scored from `0–100` using configurable prototype weights (not clinically validated):
- **Medical Capability Suitability:** `35%`
- **Estimated Time to Care:** `30%` (inverse-normalized across eligible candidates)
- **Simulated Hospital Readiness:** `20%` (`clamp(readinessScore + readinessShift, 10, 100)`)
- **Available Capacity:** `10%` (normalized against max eligible available beds)
- **Route Reliability:** `5%` (deterministic distance heuristic `clamp(96 - distanceKm * 1.8, 60, 98)`)

### Estimated Time-to-Care Breakdown
`totalTimeToCareMin = ambulanceToIncidentMin + pickupStabilizationMin + incidentToHospitalMin + prepHandoverDelayMin`
- `ambulanceToIncidentMin`: Haversine distance from selected ambulance to incident × traffic multiplier (`Normal 1.0x`, `Moderate 1.25x`, `Heavy Monsoon 1.6x`).
- `pickupStabilizationMin`: `4 min` (Critical) or `3 min` (High/Moderate).
- `incidentToHospitalMin`: Haversine distance from incident to hospital × traffic multiplier.
- `prepHandoverDelayMin`: `max(2, round((100 - adjustedReadiness) / 10))`.

---

## 2. Implemented Components (`frontend/src/features/care/`)

- `careScoringConfig.js` & `careEngine.js`: Independent service modules for eligibility filtering, time estimation, weighted scoring, and calculated explanation bullets.
- `CARERecommendationEngine.jsx`: Main Step 04 orchestrator wired into `EmergencyIntakeWizard.jsx` & `NewEmergencyPage.jsx`.
- `RecommendationCaseSummary.jsx`, `HospitalRankingList.jsx`, `HospitalRecommendationCard.jsx`, `HospitalScoreBreakdown.jsx`, `ExcludedHospitalsPanel.jsx`.
- `RouteComparisonMap.jsx`: MapLibre GL JS route comparison map with clickable hospital markers, highlighted selected route, dashed alternative routes, and bounds fitting.
- `RecommendationExplanation.jsx` (`Why <Hospital>?` + optional manual override reason), `TimeToCareChart.jsx` (time saved vs nearest eligible baseline), and `RecommendationCriteriaDialog.jsx` (`Re-run with Different Criteria`).

---

## 3. Essential Verification & Integration Notes

- **ESLint & Build:** `npm --prefix frontend run lint` and `npm --prefix frontend run build` passed.
- **Browser Verification (Chromium):** Verified Steps 01–03 → Step 04, `Excluded Hospitals`, manual selection of `Hinduja Hospital` updating `Why Hinduja Hospital?`, `Re-run with Different Criteria` (Monsoon `1.6x`), zero horizontal overflow at `1440×900` and `390×844`, and Step 05 navigation.
- **Backend Integration Target:** Replace `evaluateHospitalRecommendations` with `POST /api/v1/cases/{id}/recommendations` and `POST /api/v1/routing/alternatives` in the backend integration phase.
