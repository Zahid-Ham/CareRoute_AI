# Phase 00 — Project Foundation

**Status:** Complete (Steps 01–04 Verified)  
**Master Specification:** [context.md](../../context.md)

---

## 1. Phase Objective

Establish the foundational monorepo structure, dependency management, environment configuration, design tokens, theme & accessibility foundation, backend health API, Firebase emulator scaffolding, PWA foundation, and unit/E2E test harnesses required to support Vertical Slice Development for CareRoute AI.

---

## 2. Implemented Architecture & Design System

### Frontend (`frontend/src/`)
- **Entry & Providers:** `main.jsx`, `app/App.jsx`, `app/AppProviders.jsx` (`MotionConfig reducedMotion="user"`, `ThemeProvider`, `ErrorBoundary`, `BrowserRouter`, Sonner `Toaster`), `app/AppRoutes.jsx`, and `app/FoundationPage.jsx` (temporary dev verification page).
- **Design System (`styles/`):**
  - `tokens.css`: 4px spacing scale, Inter + system sans-serif typography, responsive `clamp()` scale, restrained 6/8/12px radii, `44px` minimum touch target, z-index scale.
  - `themes.css`: Light theme (default, `#0F766E` primary, `#F8FAFC` bg) and Dark theme (`#2DD4BF` primary, `#0B1120` bg) with accessible contrast status tokens and scrollbar colors.
  - `animations.css` & `utils/motion.js`: Shimmer skeleton, `prefers-reduced-motion` global rules, and Motion for React variants (`fadeVariants`, `pageVariants`, `expandVariants`, `modalVariants`, `bottomSheetVariants`, `sidebarVariants`).
  - `globals.css`: Tailwind CSS v4 import, box-sizing reset, `:focus-visible` ring, subtle theme-aware scrollbars (Chromium + Firefox), `.cr-container`, `.cr-safe-bottom`, `.cr-table-wrap`, `.cr-touch-target`.
- **Theme Management:** `hooks/useTheme.jsx` (`light` | `dark` | `system`, `localStorage` persistence) paired with pre-render inline script in `frontend/index.html` to prevent theme flashing.
- **Shared UI & Feedback (`components/`):** `Button`, `IconButton`, `Input`, `Select`, `StatusIndicator`, `Spinner`, `Skeleton`, `Modal` (Escape + focus restoration), `Tooltip`, `ConnectionStatus`, `EmptyState`, `ErrorState`, `ErrorBoundary`.
- **Services & Config:** `config/env.js` (validated `VITE_*` config), `services/api.js` (Axios client, timeout, cancellation, normalized errors, auth token extension point), `services/firebase.js` (lazy emulator-safe client init), `services/health.js`, and `hooks/useBackendHealth.js` (`checking` | `connected` | `degraded` | `disconnected`).
- **PWA (`vite.config.js`):** Conservative `vite-plugin-pwa` manifest (`CareRoute AI`, `devOptions.enabled: false`), `navigateFallbackDenylist: [/^\/api\//, /^\/__/]`, and `runtimeCaching: []` so API/auth/emergency data is never cached.

### Backend (`backend/`)
- **Core (`app/core/`):** `config.py` (Pydantic `Settings` with production safety validators), `logging.py` (correlation ID `ContextVar` filter), `errors.py` (standardized `code`, `message`, `details`, `request_id` handlers), `security.py` (Firebase Admin init for `firestore` backend; skipped in `memory` mode).
- **API & Schemas:** `app/main.py` (`create_app` factory, lifespan, correlation ID middleware, explicit CORS, dev-only OpenAPI docs), `app/api/v1/health.py` (`GET /api/v1/health`, `GET /api/v1/ready`), `app/schemas/common.py`, `app/repositories/base.py`, `app/repositories/factory.py`.

### Firebase, E2E & Environment Templates
- `firebase.json`, `.firebaserc` (`demo-careroute`), `firebase/firestore.rules` (deny-by-default), `firebase/firestore.indexes.json`.
- `frontend/.env.example` and `backend/.env.example`.
- `playwright.config.js` and `e2e/foundation.smoke.spec.js`.

---

## 3. Verified Commands & Test Results

- **Frontend Lint & Format:** `npm --prefix frontend run lint` (0 errors, 0 warnings) • `npm --prefix frontend run format:check` (passed).
- **Frontend Unit Tests:** `npm --prefix frontend run test` — **4 files, 8 tests passed** (`theme.test.jsx`, `components.test.jsx`, `apiAndHealth.test.jsx`, `app.test.jsx`).
- **Frontend Build:** `npm --prefix frontend run build` — `vite v8.4.3` built 2755 modules in `3.26s`, generating `dist/sw.js` and `dist/manifest.webmanifest`.
- **Backend Lint & Format:** `ruff check app tests` (All checks passed) • `ruff format --check app tests` (23 files formatted).
- **Backend Unit Tests:** `pytest --cov=app --cov-report=term-missing` — **14 passed** (89% coverage across `app/`).
- **Root Unified Scripts:** `npm run lint` and `npm run test:backend` passed (`exit 0`).
- **Playwright E2E:** `npm run test:e2e` — **7 passed** in Chromium (live backend connectivity, theme switching, accessible modal Escape dismissal, zero page/console errors, zero horizontal overflow across `360x800`, `390x844`, `768x1024`, `1024x768`, `1440x900`, `1920x1080`). *(Note: On Windows, Playwright's `webServer` teardown can leave the process open after reporting `7 passed`.)*
- **Firebase Emulators:** `npx firebase emulators:exec --project demo-careroute --only auth,firestore "node -e console.log('EMULATORS_READY')"` — Auth (`9099`) and Firestore (`8080`) emulators started, printed `EMULATORS_READY`, and exited `0` (run outside sandbox due to Java sandbox hang).
- **Git Ignore Verification:** Confirmed `frontend/.env.local`, `backend/.env`, and `firebase/emulator-data/` are ignored while `.env.example` and `firebase/*` config files remain trackable.

---

## 4. Security & Advisory Status

- **Frontend:** `0` runtime vulnerabilities; `4 moderate` dev-only transitive advisories (`glob`, `minimatch` via `vite-plugin-pwa`/`workbox-build`).
- **Root CLI Tooling:** `15` dev/CLI-only transitive advisories (`14 moderate`, `1 high` via `firebase-tools`).
- **Mitigation:** None ship in frontend/backend runtime bundles. No forced downgrades were applied.

---

## 5. Completed Steps & Readiness

- [x] **Step 01:** Analyzed `context.md`.
- [x] **Step 02:** Scaffolded monorepo, `.gitignore`, `README.md`, and `docs/phases/phase-00-foundation.md`.
- [x] **Step 03:** Verified environment and installed all frontend, backend, and root dependencies with lockfiles.
- [x] **Step 04:** Implemented and verified full frontend/backend/Firebase/PWA/Playwright foundation.
- **Ready for Phase 01 (Landing + Auth)** upon user approval.
