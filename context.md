# CareRoute AI — Master Project Context

**Version:** 1.0 | **Status:** Planned prototype | **Event:** Singularity 2.0

## 1. Project identity and mission
CareRoute AI is a predictive emergency care orchestration platform for Mumbai and the Mumbai Metropolitan Region (MMR). Its central proposition is **Not the nearest hospital. The earliest appropriate care.** Connect ambulance crews, dispatchers and receiving hospitals through one shared emergency case record, readiness-aware destination recommendations, capacity commitments, pre-arrival preparation and adaptive routing.

This is a hackathon decision-support prototype, not a clinically validated medical device or emergency dispatch service. Use synthetic patient cases, simulated readiness, simulated GPS movement and explicitly labelled disruption scenarios. Never represent simulated availability as verified live hospital capacity. Never diagnose patients or autonomously direct real emergency care. Clinical requirements are entered by trained personnel in the proposed operational model; human approval is mandatory for destination decisions.

## 2. Problem and proposed solution
Nearest-hospital routing alone can overlook specialist availability, equipment, beds, preparation delays and changing road conditions. Fragmented communication can cause avoidable transfers and delayed appropriate care. CareRoute AI combines clinical eligibility, predicted readiness at arrival, travel estimates, uncertainty and coordinated hospital acceptance to recommend suitable destinations and continuously reassess them.

### Differentiators
- Treatment-first optimization rather than distance alone.
- Predictive readiness at estimated arrival, using transparent rules initially.
- Confidence-aware recommendations with reasons and data freshness.
- Transactional capacity commitments preventing conflicting reservations.
- Multi-ambulance allocation with OR-Tools CP-SAT.
- Parallel hospital preparation through pre-arrival alerts.
- Emergency Digital Twin with reproducible baseline comparisons.
- Adaptive failover with human approval and offline continuity.

## 3. Scope and priorities
Implement in vertical slices. The target is 14 working features; 16 is the full stretch scope. The 18-hour MVP must prioritize the essential journey and Digital Twin. Do not claim all features are achievable within 18 hours; verify event rules before pre-event implementation.

| ID | Feature | Priority | Acceptance outcome |
|---|---|---|---|
| F01 | Role-based authentication | Essential | Verified identity, server-enforced roles, protected routes |
| F02 | Dispatcher command centre | Essential | Actual case, fleet and hospital summaries from APIs |
| F03 | Emergency case intake | Essential | Validated case persisted and visible to authorized roles |
| F04 | Hospital readiness | Essential | Resource updates, freshness and expected release times |
| F05 | CARE Engine | Essential | Explainable eligible hospital rankings and exclusions |
| F06 | Intelligent routing | Essential | Road route, ETA, alternatives and labelled disruption handling |
| F07 | Acceptance and capacity commitment | Essential | Atomic reservation, rejection, expiry and release |
| F08 | Pre-arrival preparation | Essential | Hospital checklist and acknowledgement linked to case |
| F09 | Live tracking | Essential | Synchronized case events and simulated vehicle movement |
| F10 | Adaptive failover | Essential | Reassessment and crew-approved destination changes |
| F11 | Emergency Digital Twin | Competitive | Reproducible scenarios driving actual backend workflows |
| F12 | Multi-ambulance optimization | Competitive | Feasible allocation respecting shared capacity |
| F13 | Analytics and audit trail | Competitive | Measured synthetic comparisons and traceable decisions |
| F14 | Guided product tour | Competitive | First-visit, skippable, replayable, responsive walkthrough |
| F15 | Family tracking | Stretch | Expiring restricted tracking link with minimal information |
| F16 | Offline continuity | Stretch | Cached authorized case data and safe reconnection |

## 4. Non-negotiable development methodology
Use vertical slice development, not frontend-first or backend-first bulk implementation. For every feature: define requirements and acceptance criteria; inspect existing code; use the approved visual reference when supplied; implement UI and responsive behavior; implement APIs, persistence and authorization; integrate; test; visually verify; report. Do not begin the next feature without user approval. Foundation is an exception because shared infrastructure must exist first.

Antigravity must follow the current phase command, not implement the entire roadmap merely because this file exists. Never silently replace the stack, redesign approved screens, remove existing working functionality, or fabricate test results. Ask before destructive changes, paid services, or major architecture deviations. Reuse components and avoid duplicate sources of truth. Keep changes scoped, maintain a phase log, and report blockers honestly.

## 5. Technology stack
- Frontend: React + Vite, JavaScript (JS/JSX, not TypeScript), Tailwind CSS and custom CSS design tokens; React Router; Motion for React; Lucide React; Recharts; Driver.js.
- Maps: MapLibre GL JS, OpenStreetMap-compatible basemap with attribution, OSRM routing. Configure tile and routing endpoints; respect provider policies and limits. No assumption of live traffic from OSRM.
- Backend: Python, FastAPI, Pydantic, Firebase Admin SDK, OR-Tools CP-SAT. Rules-based forecasting; scikit-learn only when suitable training data exists (future).
- Persistence and identity: Firebase Firestore and Firebase Auth. FastAPI verifies Firebase ID tokens. Use backend-controlled writes for sensitive workflow transitions. Firestore listeners for authorized read projections; WebSockets for ephemeral simulation/tracking events where useful. Avoid duplicate event application.
- Offline: IndexedDB and service workers via Vite PWA, subject to stretch scope.
- Testing: Pytest, Vitest, React Testing Library, Playwright.
- Deployment: Vercel frontend, Render backend, Docker for portable backend. Free-tier availability and quotas must be checked; no paid AI API required. Pin compatible dependencies and commit lockfiles. No secrets in source control.

## 6. Proposed repository architecture
```text
careroute-ai/
  context.md
  README.md
  .gitignore
  .env.example
  docs/ (architecture, API contract, phase logs, demo script)
  frontend/
    src/
      app/ (router, providers)
      layouts/ (public, dispatcher, crew, hospital)
      components/ (ui, forms, maps, feedback)
      features/ (auth, cases, hospitals, fleet, care, routing, tracking, simulation, analytics, tour, family)
      hooks/  services/  styles/  utils/  assets/
    tests/
  backend/
    app/
      main.py
      core/ (config, security, errors, logging)
      api/v1/ (routers and dependencies)
      schemas/
      repositories/ (interfaces, firestore, in-memory test adapter)
      services/ (cases, hospitals, routing, commitments, tracking, simulation)
      care/ (eligibility, readiness, scoring, allocation, explanations)
    tests/
  firebase/ (rules, indexes, emulator configuration)
  scripts/ (seed and reset demo)
  e2e/
```
This is a proposed structure; preserve equivalent existing conventions if already established. Separate domain logic from HTTP and storage. In-memory adapter is for tests/local demonstration only, not a silent production fallback.

## 7. Interfaces and permissions
| Interface | Responsibilities |
|---|---|
| Public landing | Explain proposition, capabilities, login and guided demo entry; no private data |
| Dispatcher | Create/assign cases, view authorized fleet and hospital readiness, request recommendations, monitor alerts, approve operational changes within role permissions |
| Ambulance crew | Mobile-first assigned cases, clinical requirements, vitals, destination review, status and route updates |
| Hospital staff | Own hospital resources, incoming requests, accept/reject, prepare, handover and release commitments |
| Simulation lab | Authorized isolated synthetic scenarios, disruption controls, replay, reset and comparisons |
| Family portal | Stretch: token-scoped minimal status, destination and ETA only |

Enforce role and record ownership server-side; never trust client role selection. Demo access must be isolated from other sessions and cannot elevate privileges. No real patient information in seed data. Use scoped demo identities or an emulator for local testing. Public landing must not imply a live emergency service.

## 8. Data model (proposed Firestore collections)
Use server-generated IDs/timestamps, UTC timestamps and ISO-8601 API representations. Store schema version and demo session scope where applicable. Use explicit enums, validate coordinates and quantities, and document indexes.

| Collection | Key fields |
|---|---|
| users | uid, role, displayName, hospitalId/ambulanceId, sessionId |
| hospitals | id, name, coordinates, capabilities, updatedAt, source, sessionId |
| resources | hospitalId, resourceType, total, available, committed, expectedReleaseTimes, updatedAt, version |
| ambulances | id, crewId, coordinates, status, assignedCaseId, locationUpdatedAt |
| cases | id, syntheticPatientRef, severity, crewEnteredRequirements, vitals, location, assignedAmbulanceId, destinationId, status, version, timestamps |
| recommendations | caseId, candidateScores, exclusions, inputSnapshot, algorithmVersion, createdAt |
| commitments | caseId, hospitalId, resourceQuantities, status, expiresAt, idempotencyKey |
| preparations | caseId, hospitalId, checklist, acknowledgements, updatedAt |
| caseEvents | caseId, eventId, actorId, eventType, timestamp, version, safeMetadata |
| disruptions | geometry/affectedRoute, type, severity, startsAt, endsAt, source |
| simulationRuns | sessionId, scenarioId, seed, virtualClock, inputs, outputs, metrics |
| trackingLinks | hashedToken, caseId, expiry, revokedAt (stretch) |

Use transactions for resource commitments and case transitions. Ensure resource counters cannot become negative; define available as uncommitted capacity to avoid double subtraction. Expired commitments must be released idempotently by a cleanup operation and checked at transaction time; TTL deletion alone is not sufficient. Keep an append-only application audit trail, not a claim of tamper-proof storage.

## 9. Case lifecycle and coordination
```text
CREATED -> ASSIGNED -> ASSESSED -> RECOMMENDED -> DESTINATION_REQUESTED
 -> ACCEPTED -> EN_ROUTE -> ARRIVED -> HANDED_OVER -> CLOSED
```
Rejection/timeout returns to reassessment; disruption or resource change can initiate reassessment while en route without silently changing the confirmed destination. Cancellation is a controlled terminal transition. Maintain existing confirmed commitment until a replacement is accepted where feasible; release obsolete commitments atomically or via compensating operations. Show explicit pending/confirmed/rejected states. Validate transition permissions and versions; duplicate requests must be safe. No suitable hospital: show explicit escalation and dispatcher review, never fabricate eligibility.

## 10. CARE Intelligence Engine
CARE = Clinical Eligibility, Arrival-Time Readiness, Route & Resource Optimization, Emergency Execution.

### C — Clinical eligibility
Treat crew-entered clinical requirements as hard constraints. Filter hospitals lacking required capabilities. Distinguish unknown from confirmed unavailable; unknown critical capability must not be treated as eligible. Provide exclusion reasons. Never infer a diagnosis from symptoms.

### A — Arrival-time readiness
For each eligible hospital, estimate resource release relative to ETA using current availability, commitments and expected release timestamps. For multiple required resources, use the latest required readiness time, respecting quantities. Label estimates, stale data and missing information. If no reliable release estimate exists, flag uncertainty or require manual confirmation rather than inventing a wait.

### R — Route and resource optimization
Use road-network travel estimates when available. Compute estimated time to appropriate treatment from decision time:
```text
arrival = now + travel_minutes
remaining_wait = max(0, resource_ready_at - arrival)
estimated_treatment_minutes = travel_minutes + remaining_wait + residual_preparation_minutes
ranking_score = estimated_treatment_minutes + uncertainty_penalty + disruption_penalty
```
Residual preparation is work not completed before arrival; avoid double-counting overlapping resource wait and preparation. If modeled as concurrent, use max(wait, preparation) instead of their sum and document the assumption. Penalties are configurable minute-equivalent ranking terms, not actual treatment-time estimates. Avoid counting disruption twice if already reflected in ETA. Rank only eligible candidates; deterministic tie-breaking by confidence then stable ID. Return travel, wait, preparation, penalties, confidence, reasons, freshness and assumptions. Confidence is a transparent heuristic, not a calibrated probability. Example configurable freshness thresholds: fresh <=5 min, aging <=15 min, stale >15 min; validate and tune in simulation.

Example synthetic comparison: Hospital A travel 8 min + remaining wait 25 min = 33 min; Hospital B travel 15 min + wait 5 min = 20 min (zero residual preparation). B is 13 min earlier, about 39.4% improvement for this scenario only. Never claim this as a clinical result.

### Multi-ambulance allocation
Use CP-SAT binary assignment variables for case/hospital pairs. Exclude ineligible pairs; enforce at most one destination per case and resource capacity across concurrent assignments. Allow explicit unassigned cases with high priority-weighted penalties rather than forcing infeasible allocation. Minimize total weighted ranking cost with integer-scaled terms; set a bounded solver time limit. Return solver status and distinguish optimal, feasible, infeasible and unknown. Revalidate and commit resources transactionally after human approval; solver output alone is not a reservation.

### E — Emergency execution
Request acceptance, reserve capacity, notify hospital, record checklist, track progress, reassess on material changes. Require approval for changes and provide alternative options and explanations. Maintain recommendation history and versioned input snapshots for reproducibility.

## 11. Routing and real-time behavior
OSRM returns route geometry and travel estimates, not guaranteed live traffic. Use configurable timeouts, bounded retries and caching. Simulated closures and traffic multipliers must be labelled; do not claim a closure-aware route unless affected geometry has been checked and an unaffected route found. If no safe alternative is modeled, report unavailable and escalate. When routing is unavailable, use a clearly labelled synthetic scenario route or unavailable state, not an invented real road route. MapLibre must display attribution, loading/error states and accessible list alternatives. Simulated GPS is driven by scenario time and route progress; pause/resume/reset supported. Real-time events include event ID, case ID, version and timestamp; reconnect by fetching authoritative snapshot, deduplicate and ignore stale events. Provide polling fallback where appropriate.

## 12. API conventions and proposed endpoints
Prefix `/api/v1`. Use JSON, validated schemas, consistent errors (`code`, `message`, `details`, `request_id`), appropriate HTTP statuses, pagination and explicit authorization. Generate OpenAPI docs. Endpoint names are proposed contracts, to be finalized per slice.

- `GET /health`, `GET /ready`, `GET /me`, `GET /dashboard`
- `GET/POST /cases`, `GET /cases/{id}`, `POST /cases/{id}/assign`, `POST /cases/{id}/transition`
- `GET /hospitals`, `GET /hospitals/{id}`, `PATCH /hospitals/{id}/readiness`
- `GET /ambulances`, `PATCH /ambulances/{id}/location`
- `POST /cases/{id}/recommendations`, `GET /cases/{id}/recommendations`
- `POST /routing/estimate`, `POST /routing/alternatives`
- `POST /cases/{id}/destination-requests`, `POST /commitments/{id}/accept`, `/reject`, `/release`
- `GET/PATCH /cases/{id}/preparation`, `GET /cases/{id}/events`
- `POST /cases/{id}/reassess`, `POST /allocation/solve`
- `GET /simulation/scenarios`, `POST /simulation/runs`, `POST /simulation/runs/{id}/actions`, `GET /simulation/runs/{id}/metrics`
- `GET /analytics`, `WS /ws/events` (authorized subscription), family endpoints only if stretch implemented.

## 13. Digital Twin and validation
Use a seeded virtual clock and isolated scenario state. Controls: start, pause, step, reset, inject disruption, change capacity, compare baseline. Every action must execute real domain logic and persistence, not just toggle UI cards. Keep baseline and CARE runs on identical initial inputs and scenario events. Avoid using real hospital names with invented readiness unless explicitly marked as synthetic; fictional hospital names preferred.

Scenarios: cardiac case with missing capability; stroke case with farther but faster appropriate care; Mumbai monsoon disruption; sudden capacity shortage; simultaneous emergencies; connectivity failure (stretch). Show scenario timeline, candidate reasoning, route map, hospital acceptance, preparation and outcome metrics.

Metrics: estimated time to appropriate treatment, avoidable transfer proxy (define as initially selected destination unable to satisfy required care), allocation conflicts, recommendation latency, unassigned cases. Report sample size, scenario assumptions, failures and baseline definition. PPT targets: 20–30% lower estimated treatment time, 30% fewer avoidable transfers, matching within 5 seconds. These are proposed simulation targets, not verified outcomes. Report actual results even if targets are missed. Baseline nearest-hospital selection must be clearly defined; distinguish clinically ineligible baseline destinations from measurable treatment times.

## 14. Master UI/UX direction
Design like an experienced product team: clarity, hierarchy, usability, accessibility, consistency and restraint. Premium healthcare operational software, not generic AI-generated SaaS. Default light mode, optional dark mode with full token coverage. Do not copy PPT black/gold styling into application. Use real UI content and meaningful maps, not decorative dashboards.

Tokens (initial): primary teal #0F766E; deep slate #0F172A; background #F8FAFC; surface #FFFFFF; critical #DC2626; warning #D97706. Use accessible contrast variants, semantic tokens, Inter or Manrope, consistent 4/8px spacing scale, restrained 8–12px radii, subtle shadows, deliberate alignment. Avoid neon, excessive gradients, glassmorphism, glow, floating blobs, oversized headings, excessive badges, emoji UI icons and decorative clutter. Use Lucide consistently. Never use color alone for severity.

Public landing: concise value proposition, product visual, problem/solution, workflow, capabilities, demo CTA, honest prototype disclosure. Dispatcher: operational map, active cases, hospital readiness and alerts with useful filters. Crew: mobile-first case card, prominent next action, route and destination, quick status updates. Hospital: readiness editor, incoming requests and preparation checklist. Simulation: map, scenario controls, event timeline and baseline comparison. Family: minimal status and ETA.

Micro-interactions: 120–250ms hover/press/focus, smooth page transitions, sidebar collapse, animated active navigation, map marker interpolation, route highlighting, chart updates, skeletons, contextual toasts, confirmation states, responsive bottom sheets and subtle scrollbar. Use reduced-motion preferences, no animation delays for critical actions, optional muted-by-default alert audio. No autoplay disruptive effects. Use semantic HTML, keyboard focus, accessible names, screen-reader status announcements, contrast and large touch targets (aim 44px). All screens need loading, empty, error, retry, offline and permission-denied states where relevant.

## 15. Responsive requirements
Test 1920x1080, 1440x900, 1024x768, 768x1024, 390x844 and 360x800. Crew is mobile-first; dispatcher/hospital desktop-first but fully usable on mobile. Use flexible grid, responsive cards, drawer or bottom navigation, mobile map/list toggle, bottom sheets, safe-area insets and readable typography. Avoid horizontal page overflow, overlapping content, inaccessible controls and tiny squeezed tables. Use intentional table scroll only when needed. Verify touch, keyboard, orientation changes, dialogs and on-screen keyboard behavior. Responsive verification is required per slice, not deferred.

## 16. Guided tour and demo experience
Use Driver.js or equivalent approved library. First-visit prompt, skip at any point, previous/next, progress, close, replay from help/menu. Role-specific steps with stable data-tour selectors, responsive placement, focus management and reduced motion. Wait for route and target readiness; gracefully skip missing targets. Store completion per user/role/version. Demo actions must operate on isolated synthetic data and require confirmation for destructive actions. Provide reset and a clear simulation indicator. Tour must never block ordinary use.

## 17. Security, privacy and offline
Verify Firebase tokens and roles on every protected API; validate ownership and session scope. Deny-by-default Firestore rules, least privilege, backend-controlled sensitive writes, CORS allowlist, rate limits for expensive endpoints, safe errors and sanitized logs. Do not log tokens, vitals or patient identifiers unnecessarily. Keep Firebase service account credentials backend-only; frontend Firebase public configuration is not a service credential. Use environment variables, HTTPS in deployment, no committed secrets. Avoid real patient data. Family links must be random, hashed at rest, expiring and revocable. Offline stretch: cache minimal authorized demo data, show last-sync time and stale status, clear on logout; queue safe idempotent updates only. Never accept/commit capacity offline; reconcile conflicts explicitly on reconnect. Do not claim regulatory compliance or production readiness.

## 18. Development phases
| Phase | Scope | Exit criteria |
|---|---|---|
| 00 | Foundation | Repo, dependencies, config, design tokens, health API, test harness |
| 01 | Landing + auth | Responsive landing, verified role login, protected routes |
| 02 | Shell + command centre | Role navigation, real dashboard API, initial map |
| 03 | Hospital readiness | Persisted resources, freshness, role restrictions |
| 04 | Fleet + case intake | Validated cases, assignments, lifecycle, mobile crew UI |
| 05 | CARE Engine | Eligibility, forecast, ranking, explanations and unit tests |
| 06 | Routing | OSRM adapter, map routes, ETA, disruption handling |
| 07 | Acceptance + preparation | Atomic commitments, rejection, expiry, checklist |
| 08 | Tracking + failover | Synchronized events, reconnect, approval-based reassessment |
| 09 | Digital Twin | Reproducible scenarios, baseline comparisons, reset |
| 10 | Allocation + analytics | CP-SAT, conflict tests, metrics and audit history |
| 11 | Tour + stretch | Guided walkthrough; family/offline if time permits |
| 12 | Release | E2E, responsive QA, deployment, screenshots and demo |

If time is constrained, implement the smallest complete journey through phases 01–09 before advanced analytics, allocation or stretch features. Avoid polishing secondary pages before the core demo works. Keep a runnable main branch.

## 19. Testing and definition of done
Backend tests: clinical exclusions, unknown/stale data, readiness boundaries, scoring/ties, no eligible hospital, routing failure, invalid transitions, role denial, concurrent commitments, idempotency, expiry/release, solver feasibility and simulation determinism. Frontend tests: forms, API states, permissions, recommendation explanations, acceptance/rejection, responsive navigation and tour controls. E2E: create case -> recommend -> request -> accept -> prepare -> track -> inject disruption -> approve alternative -> handover -> compare results. Verify two independent sessions/roles see consistent updates. Test mobile and desktop screenshots, keyboard, reduced motion, no overflow, no console errors. Use emulator/test adapter and synthetic fixtures; do not run destructive tests against production.

A feature is done only when frontend, backend, database, integration, permissions, responsive layouts, micro-interactions, failure states, relevant tests and end-to-end behavior are verified. Run lint, tests and production build; report actual commands, pass/fail counts and unresolved issues. Do not mark skipped tests as passed. If browser verification unavailable, state it.

## 20. Deployment and final deliverables
Provide documented local setup, environment examples, seed/reset scripts, Firebase rules/indexes, emulator instructions, frontend/backend build and run commands, API docs, deployment configuration, health checks and demo accounts without exposing secrets. Configure allowed origins and endpoint URLs per environment. Account for free-tier cold starts, quotas and external routing availability; prepare deterministic local demo fallback. Deliver GitHub repo, deployed demo if feasible, genuine screenshots of dispatcher/crew/hospital for PPT slide 5, short demo video and reproducible metrics. Keep simulated labels visible in screenshots.

## 21. Judge demo script
1. Open landing and guided demo.
2. Create synthetic emergency from crew interface.
3. Show CARE candidate comparison and explain nearest versus earliest appropriate care.
4. Request destination; switch to hospital and accept, commit resources, prepare.
5. Show dispatcher/crew synchronized state.
6. Inject monsoon disruption; show reassessment and approved alternative.
7. Compare baseline and CARE metrics, disclose assumptions and limitations.

## 22. Antigravity phase report format
At the end of each requested phase provide: scope completed; created/modified files; architecture decisions; API and database changes; UI and responsive verification (viewports); tests and exact results; run commands; known limitations/blockers; acceptance criteria status; recommended next phase. Stop and await approval. Update docs/phase logs without silently rewriting this master context. Any change to scope, stack, safety or core algorithm requires explicit approval.
