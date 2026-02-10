# Frontend MVP Application – Roadmap & Milestone Planning Capability Evaluation

**Repository source of truth:** review of `package.json`, `tsconfig.json`, `src/` (pages/components), `README.md`, and mock data files.

---

## Current State Review

### Product scope today
- Core user-visible flows implemented (demo/MVP):
  - Feed listing (Home) with card-style grid and topic filtering (`src/pages/FeedPage.tsx`).
  - Post detail view (images, content, comments) (`src/pages/PostDetailPage.tsx`, `src/components/post/ImageGallery.tsx`).
  - Create post UI with multi-image previews (currently demo mode; `CreatePostPage.tsx` shows an alert and does not persist to an API).
  - User profile view and saved-posts tab (`src/pages/UserProfilePage.tsx`).
- Data model and UX are backed by mock data (`src/data/mockUsers.ts`, `mockPosts.ts`, `mockComments.ts`).

### Architecture overview
- Tech: React 18 + TypeScript, Vite, Tailwind CSS, React Router v6.
- Data flow: local state + mock data; no network layer for backend API.
- State mgmt: mostly component-local; hooks present (`useLocalStorage`, `useInfiniteScroll`), no central caching/query library.
- TypeScript is enabled with `strict: true` in `tsconfig.json`.

### Quality snapshot
- Tests: **No automated tests found** (no test scripts / test files).
- Linting: `npm run lint` exists, but **no ESLint config file** detected in the repo (no enforcement in CI).
- CI: **No CI workflows** detected (no `.github/workflows/*`).
- Accessibility: Reasonable manual effort (aria, alt text in images), but **no automated a11y checks**.
- Performance: Some optimization (image `loading="lazy"`, `useMemo` usage); no responsive image srcset or Lighthouse CI.
- Error handling: No global ErrorBoundary found.
- DX: Clear README & product docs (`PRODUCT_OVERVIEW.md`, `FEATURES.md`), but missing contributor process docs (no `CONTRIBUTING.md`, PR templates, or `CODEOWNERS`).

### Top 10 issues / risks
1. Missing automated tests — Category: Testing | Severity: High. Impact: regressions, slows refactor. Direction: Add Vitest + React Testing Library and tests for core components.
2. No CI workflow — Category: DX/Testing | Severity: High. Impact: unverified PRs. Direction: Add GitHub Actions to run lint/build/tests on PRs.
3. Lint/format enforcement missing — Category: DX | Severity: Medium. Impact: style drift. Direction: Add ESLint, Prettier, Husky + lint-staged.
4. No E2E coverage — Category: Testing/Product | Severity: Medium. Impact: UX regressions risk. Direction: Add Playwright/Cypress for smoke E2E flows.
5. Mock-only data access with no API abstraction — Category: Maintainability | Severity: Medium. Impact: slow backend integration. Direction: Introduce `src/services` with a `mock/http` toggle or MSW.
6. Ad-hoc state handling — Category: Maintainability | Severity: Medium. Impact: duplication. Direction: Document state rules; consider React Query for data state.
7. Minimal error/observability strategy — Category: Reliability | Severity: Medium. Impact: hard to diagnose failures. Direction: Add ErrorBoundary and simple logging (console + optional Sentry stub).
8. Accessibility not automated — Category: Accessibility | Severity: Medium. Impact: a11y regressions. Direction: Run axe in CI and fix high-priority issues.
9. No release/changelog practice — Category: DX | Severity: Low-Medium. Impact: change traceability. Direction: Introduce `CHANGELOG.md` and conventional commit guidance.
10. Design system gaps — Category: UX | Severity: Low. Impact: small UI drift. Direction: Define tokens (Tailwind config) and centralize common components.

---

## Roadmap Principles & Assumptions
- Definition of Done (DoD): compiles and builds, lint passes, unit tests added or updated when relevant, PR reviewed and approved, and changes documented where relevant.
- Release philosophy: small, incremental releases (bi-weekly cadence), avoid big-bang refactors. Prefer short-lived feature branches and small PRs.
- Non-goals: implementing a full backend, broad UI redesigns or unbounded rewrites in initial milestones.
- Team assumptions: 2–6 contributors (frontend/devops/design), bi-weekly release cadence.

---

## Milestones

### Milestone 1 — Quality Foundation (Week 1–2)
- Goal: Enforce baseline quality checks and add unit tests.
- Scope: ESLint + Prettier + Husky; add Vitest + React Testing Library; add CI to run lint/build/tests.
- Work items: add ESLint config; Prettier; Husky + lint-staged; Vitest & initial tests for `PostCard`, `ActionBar`, `CommentList`, `CreatePostPage`; GitHub Actions pipeline (lint/build/test).
- Acceptance: CI runs lint/build/tests on PRs and passes; core tests succeed.
- Risks: flaky tests — mitigate with stable unit test patterns and mocks.

### Milestone 2 — Developer Experience & Process (Week 2–3)
- Goal: Improve onboarding and PR quality.
- Scope: Add `CONTRIBUTING.md`, `PULL_REQUEST_TEMPLATE.md`, `CODEOWNERS`, branch protection rules.
- Acceptance: PR template and contributing docs present; branch protection active.
- Dependencies: Milestone 1 (CI).

### Milestone 3 — UX & Product Polish (Week 3–5)
- Goal: Improve critical UX flows: create post, search, mobile header.
- Scope: Improve `CreatePostPage` validation/preview; search suggestions; topic filter URL sync; mobile header refinements.
- Acceptance: Manual QA checklist passes and E2E smoke tests validate primary flows.
- Dependencies: Milestone 1 (tests + CI).

### Milestone 4 — Performance & Accessibility (Week 5–7)
- Goal: Raise baseline performance and accessibility.
- Scope: responsive images/srcset, `ErrorBoundary`, axe checks in CI, Lighthouse baseline.
- Acceptance: Axe high-level issues resolved in CI; measurable Lighthouse improvement.
- Dependencies: Milestones 1 & 3.

### Milestone 5 — Integration Readiness & E2E (Week 7–10)
- Goal: Prepare for backend integration and ensure E2E reliability.
- Scope: `src/services` API abstraction; MSW or mock server; Playwright E2E tests for create/post/comment/profile flows.
- Acceptance: E2E tests pass in CI; API abstraction allows swapping mock/http implementations without UI changes.
- Dependencies: Milestones 1–4.

### Milestone 6 — Design System & Cleanup (Week 11–14)
- Goal: Centralize tokens and core components; reduce UI drift.
- Scope: add design tokens, standardize Button/Input/Avatar/Modal, migrate repeated patterns.
- Acceptance: Design tokens exist; at least 50% of core components reference tokens; several repeated components consolidated.
- Risks: scope creep — mitigate by incremental migration and deprecation plan.

---

## Prioritized Backlog

| Priority | Item | Category | Effort | Owner | Notes |
|---|---|---|---:|---|---|
| P0 | Add CI (GitHub Actions): lint/build/test on PR | DX/Testing | S | Frontend/DevOps | Blocks safe merges; top priority |
| P0 | Add ESLint config + Prettier + Husky | DX | S | Frontend | Enforce style & speed reviews |
| P0 | Add unit/component tests (Vitest + RTL) for core components | Testing | M | Frontend | Start with PostCard, ActionBar, CommentList |
| P0 | Add test coverage gating in CI | Testing | S | Frontend/QA | Set a modest threshold (e.g., 50%) initially |
| P0 | Add CONTRIBUTING.md & PR template | DX | S | Frontend | Onboarding & PR quality |
| P0 | Add minimal ErrorBoundary + global error UI | Reliability | S | Frontend | Improve demo stability |
| P1 | Add E2E smoke tests (Playwright) for main flows | Testing | M | Frontend/QA | Create → Post → Comment → Profile |
| P1 | Extract data layer / API abstraction + mock switch | Maintainability | L | Frontend | Prep for backend integration |
| P1 | Accessibility audit & fix high issues (axe) | Accessibility | M | Frontend/QA | Fix high-priority a11y issues first |
| P1 | Implement MSW/mock server for local dev | DX | M | Frontend | Makes integration/E2E simpler |
| P1 | Add CHANGELOG.md + release process | DX | S | Frontend | Use conventional commits for consistency |
| P2 | Design tokens + small component library | UX | L | Design/Frontend | Reduce UI drift over time |
| P2 | Add CODEOWNERS mapping | DX | S | Frontend | Helps routing of reviews |
| P2 | Add Lighthouse CI / perf checks | Performance | M | Frontend/DevOps | Periodic measurement |
| P2 | Add integration tests for Search/Topic filters | Testing | M | Frontend/QA | Ensure discovery features stable |
| P2 | Add analytics/observability stub (Sentry optional) | Observability | M | Frontend/Backend | Start opt-in and low-volume capture |

(Expand backlog items into issues once priorities are confirmed.)

---

## Contributor Coordination Guide

### Branching & PR guidance
- Branch names: `feat/<short-desc>`, `fix/<short-desc>`, `hotfix/<ticket>`.
- Keep PRs small (<= 300 LOC ideal). For large work, split into multiple PRs and include a migration plan.
- Protect `main`: require passing CI and at least one approving review.

### Code review checklist (PR template)
- [ ] Code builds locally and `npm run lint` passes.
- [ ] Unit tests added/updated and pass.
- [ ] Screenshots/GIFs included for UI changes.
- [ ] Accessibility checked (aria, keyboard focus, labels).
- [ ] Linked issue and acceptance criteria.

### File/module ownership (starter)
- `/src/components/common` — UI/Design owner.
- `/src/components/post` — Post domain owner.
- `/src/pages` — Page/product owner.
- `/src/data` — Mock data/seed owner.
- `/docs` & config — DevOps/tooling owner.

### Conventions
- Naming: `PascalCase` components, `camelCase` functions/props.
- State: local for UI; use services or React Query for shared async resources.
- Tests: each component has at least one unit test for render and basic interactions.
- PR size: small; annotate bigger PRs with migration notes.

### Release workflow
- Use semantic versioning for releases; maintain `CHANGELOG.md` with short entries per release.
- Tag releases on `main` and publish release notes.

---

## Quick Wins vs Long-Term Bets

### Quick wins (1–2 days each)
- Add ESLint + Prettier + Husky pre-commit.
- Add a minimal GitHub Actions workflow to run `lint` and `build`.
- Add `CONTRIBUTING.md`, PR template, and `CODEOWNERS` stub.
- Add a stable unit test for `PostCard` and `ActionBar`.
- Add an `ErrorBoundary` and minimal error UI.
- Run a quick `axe` audit and fix the highest-severity issues.

### Long-term bets (weeks–months)
- Full E2E test suite covering main user journeys (Playwright/Cypress).
- Introduce API abstraction & MSW for local dev and backend integration.
- Adopt React Query or similar for data caching/fetching patterns.
- Build a design system + tokens rollout and Storybook documentation.
- Image optimization pipeline and Lighthouse CI for continuous performance checks.

---

## Optional Recommendations
- Minimal CI jobs: install/build, lint, unit tests, E2E (optional or scheduled).
- Observability: add global error handling + opt-in Sentry capture for production/demo builds.
- Lightweight design system: central tokens (Tailwind), documented core components.
- Testing pyramid: focus on unit tests (most), component/integration tests (fewer), and targeted E2E (small critical set).
