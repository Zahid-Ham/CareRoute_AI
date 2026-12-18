# Phase 01 (Part 1) — Public Landing Page (Frames 01–06)

**Status:** Complete and Verified  
**Master Specification:** [context.md](../../context.md)

---

## 1. Implemented Frames

- **Frame 01 — Public Landing & Hero Section:** `PublicLayout.jsx`, `Navbar.jsx`, `HeroSection.jsx`, `SimulationPreview.jsx` (MapLibre GL JS Mumbai simulation with Hospital A `33 min` vs Hospital B `20 min` `Recommended`), `CapabilityHighlights.jsx`, `UpcomingSliceNotice.jsx` (`/login`, `/demo`), preserving `/__dev/foundation`.
- **Frame 02 — Problem Statement & Mumbai Challenges:** `ProblemSection.jsx` with optimized local `mumbai-gateway.webp` (`1200×675`, `101.24 kB`, lazy-loaded) and qualitative indicators (`Treatment Delays`, `Avoidable Transfers`, `Resource Pressure`).
- **Frame 03 — Proposed Solution & Platform Capabilities:** `SolutionSection.jsx` (`#platform`), `EcosystemDiagram.jsx`, `PlatformCapabilities.jsx` (lightweight JSX/CSS previews for Dispatcher, Ambulance, and Hospital + intended benefits strip).
- **Frame 04 — How It Works Workflow:** `WorkflowSection.jsx` (`#how-it-works`), `WorkflowStep.jsx` (5-step connected workflow with human-approval framing and benefits strip).
- **Frame 05 — CARE Intelligence Engine:** `CareEngineSection.jsx` (`#care-engine`), `CareEngineDiagram.jsx`, `HospitalComparison.jsx` (interactive deterministic comparison defaulting to `8+25=33 min` vs `15+5=20 min`, clinical eligibility toggles, and no-eligible-hospital escalation notice).
- **Frame 06 — Interactive Demo, Final CTA & Footer:** `DemoSection.jsx`, `DemoPreview.jsx`, `FinalCTA.jsx`, `Footer.jsx` (mounted in `PublicLayout.jsx` as a top-level `contentinfo` landmark).

---

## 2. Consolidated Verification Results

- **Bundle Optimization:** Lazy-loaded `SimulationPreview` via `React.lazy` + `<Suspense>` in `HeroSection.jsx`, splitting `maplibre-gl` into `dist/assets/SimulationPreview-*.js` (`1,099.19 kB` / `303.59 kB` gzipped) and reducing the main entry chunk `index-*.js` from `1,627 kB` to `559.16 kB` (`172.79 kB` gzipped).
- **Prettier & ESLint:** `npm --prefix frontend run format:check` (passed) • `npm --prefix frontend run lint` (`0` errors, `0` warnings).
- **Vitest Unit Tests:** `npm --prefix frontend run test` — **4 test files, 11 tests passed** (covering theme persistence, UI primitives, API normalization, all 6 landing frames, interactive CARE calculation + eligibility constraints, mobile menu, and `/__dev/foundation`).
- **Vite Production Build:** `npm --prefix frontend run build` — succeeded in `1.12s` (`2778` modules transformed, `dist/sw.js` generated).
- **Playwright E2E (`npx playwright test --reporter=line`):** **8 passed (8.7s)** in Chromium with **0 page errors** and **0 console errors**:
  - Verified all 6 frames, Navbar anchor scrolling (`Platform`, `How it works`, `CARE Engine`), interactive `HospitalComparison` eligibility & Reset, Footer `contentinfo` landmark, theme switching, `/demo` CTA routing, `/__dev/foundation` live backend connectivity, and zero horizontal overflow across `360x800`, `390x844`, `768x1024`, `1024x768`, `1440x900`, and `1920x1080`.

---

## 3. Remaining Issues / Next Step

- **Bundle chunk notice:** Vite still emits a >500 kB chunk notice for the lazy `SimulationPreview` chunk (`maplibre-gl` library size) and `index` (`559 kB` uncompressed / `172 kB` gzipped), which is expected for MapLibre GL JS and does not block initial page render.
- **Next Step:** Phase 01 Authentication (F01 — Role-based login & protected routes), awaiting user command.
