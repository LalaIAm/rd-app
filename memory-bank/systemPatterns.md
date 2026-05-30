# System Patterns

## High-Level Architecture
- **Frontend app**: `front-end/` (React + Vite SPA).
- **Design references**: `designs/` (static HTML/JPG mocks used as implementation guidance).
- **Knowledge persistence**: `memory-bank/` (project context and execution continuity docs).

## Routing & Access Pattern
- Central route tree configured with React Router.
- Public/auth routes (e.g., home/sign-in/sign-up/forgot password).
- Protected routes wrapped with `RequireAuth` for authenticated access.
- Shared app shell layout for navigation and route outlet rendering.

## UI Composition Pattern
- Page-level components under `src/pages/*`.
- Shared shell and structural components under `src/components/*`.
- Auth state managed via React context in `src/auth/*`.
- Reusable route state handling pattern for loading/empty/error/ready UX.

## Styling/Responsiveness Pattern
- Mobile-first defaults with breakpoint enhancements.
- Sidebar/rail primary navigation for tablet/desktop.
- Focus-visible and semantic structure included for accessibility.
