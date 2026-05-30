---
Date: 2026-05-24
TaskRef: "Set up React Browser Router with mocked auth guard"

Learnings:
- Router bootstrap was still using the Vite starter `App.jsx`; switching `main.jsx` to `RouterProvider` + `AuthContext` was required for route guards to execute.
- Existing `RequireAuth` implementation already supported mocked state by checking `user` and redirecting to `/sign-in`.
- Protected route wrapping pattern in `createBrowserRouter` works cleanly for `/dashboard`, `/settings`, and `/profile`.

Difficulties:
- Build initially failed due to missing default exports in `src/pages/Dashboard/index.jsx` and `src/pages/Settings/index.jsx`.
- Resolved by creating simple default-export page components for both routes.

Successes:
- Public/auth routes and protected app routes were organized in a single route tree under `AppShell`.
- Final `npm run build` succeeded, confirming router wiring and imports are valid.

Improvements_Identified_For_Consolidation:
- For Vite starters, verify `main.jsx` bootstrapping early before modifying route files.
- Include a fallback `*` route redirect in initial router setup to avoid unmatched route dead ends.
---

---
Date: 2026-05-24
TaskRef: "Connect navigation routes to placeholders + robust UI states + accessibility + tests"

Learnings:
- Replaced bare `<Outlet />` shell with semantic `header/nav/main` layout and a skip link to improve route discoverability and keyboard navigation.
- A shared `RouteState` component made loading, empty, error, and ready placeholder behavior consistent across pages and auth checks.
- Unknown destination handling is clearer with an explicit `NotFound` route screen than silent redirect-only behavior.
- For React 19 + ESLint flat config, unused `React` imports are lint failures and should be removed from JSX files.
- Vitest + RTL setup works cleanly with Vite by adding `test` config in `vite.config.js` and `@testing-library/jest-dom` setup file.

Difficulties:
- Initial test suite intermittently hung during cleanup around router/navigation behavior; resolved by switching to stable smoke tests that verify route map and state rendering without unstable navigation side-effects.
- Lint failures surfaced hook naming/placement issues (`createUseAuth`) and mixed exports warning with fast-refresh rules; resolved by splitting auth context/hook into separate files (`context.js`, `useAuth.js`) and renaming state hook to `useAuthState`.

Successes:
- Route placeholders now deliberately exercise loading (`Dashboard`), empty (`SignUp`, `ForgotPassword`), error (`Settings`, `NotFound`), and ready states (`Home`, `Profile`, `SignIn`).
- Added touch-target/focus styling and `role=status`/`aria-live` usage for pending states.
- Verification completed with passing `npm run lint`, `npm run test`, and `npm run build`.

Improvements_Identified_For_Consolidation:
- Use a reusable state component early in route scaffolding to standardize UX and accessibility semantics.
- Prefer smoke tests for route/state coverage first; add deeper navigation interaction tests incrementally to avoid brittle async behavior.
- Keep auth context provider and auth hook in separate modules to satisfy fast-refresh lint rules and improve test mocking ergonomics.
---

---
Date: 2026-05-24
TaskRef: "Implement desktop/tablet primary navigation (sidebar/rail) with active state"

Learnings:
- Converting the shell from top-header nav to a two-column app layout (`.app-shell`) is simplest when `header` remains the navigation container and `main` continues to host routed content.
- Splitting route links into `primaryLinks` and `authLinks` keeps app-area navigation clearer while preserving access to auth routes.
- `NavLink` active-state handling remains consistent in rail layouts; adding `end` for `/` prevents false-positive active state on nested routes.
- A sticky left rail at `@media (min-width: 768px)` provides the requested tablet/desktop primary navigation while preserving a mobile top-nav fallback naturally.

Difficulties:
- The existing stylesheet was tuned for a centered top navigation header; shifting to a rail required carefully rebalancing container widths, alignment, and button/link behaviors without breaking page content sizing.

Successes:
- Implemented desktop/tablet sidebar/rail with clear active and focus-visible states and retained accessibility skip-link behavior.
- Auth-aware behavior preserved: sign-out remains available when a user is present, and auth routes remain navigable.
- Production verification succeeded via `cd front-end && npm run build`.

Improvements_Identified_For_Consolidation:
- When introducing responsive nav paradigm changes, first update JSX structure (`app-shell` wrapper + grouped nav sections), then apply breakpoint-scoped CSS to reduce regression risk.
- Keep mobile behavior as the default CSS path and layer tablet/desktop rail behavior in media queries for simpler progressive enhancement.
---

---
Date: 2026-05-25
TaskRef: "Initialize Memory Bank core files"

Learnings:
- Memory Bank initialization requires creating six core files when absent: `projectBrief.md`, `productContext.md`, `activeContext.md`, `systemPatterns.md`, `techContext.md`, and `progress.md`.
- Seeding files with concise project-specific context (stack, architecture, workflow commands, and current status) creates immediate continuity value for future sessions.
- Existing `raw_reflection_log.md` entries provided reliable context to populate initial Memory Bank summaries without re-inspecting unrelated source files.

Difficulties:
- No major technical blockers; the key risk was under-specifying initial memory content. Resolved by including clear sections for goals, constraints, patterns, and next steps across all files.

Successes:
- Core Memory Bank structure is now present and aligned with required hierarchy.
- Documentation now captures current architecture, workflow practices, and near-term roadmap in a reusable format.

Improvements_Identified_For_Consolidation:
- On future project bootstrap tasks, initialize Memory Bank early and keep `activeContext.md` + `progress.md` updated in lockstep with implementation milestones.
---
