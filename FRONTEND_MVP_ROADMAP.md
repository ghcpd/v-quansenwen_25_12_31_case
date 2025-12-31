# Frontend MVP Application – Roadmap & Milestone Planning Capability Evaluation

## Current State Review

Summary (evidence-first)
- The app is a client-only, mock-data MVP that supports feed, post detail, create-post UI and user profiles using in-repo mock data (see src/pages/*.tsx and src/data/mockPosts.ts, mockUsers.ts, mockComments.ts).  
- Routing is React Router (src/App.tsx). TypeScript strict mode is enabled (tsconfig.json). No automated tests or CI are present.

Product scope today (user-visible)
- Home feed with tag filter & search, post cards, infinite-scroll-ish paging (FeedPage.tsx + useInfiniteScroll.ts).  
- Post detail page with image gallery, comments, related posts (PostDetailPage.tsx).  
- Create post UI with client-side validation only (CreatePostPage.tsx).  
- User profile pages and mock authentication (mock current user via getCurrentUser()).

Architecture overview (high level)
- SPA frontend (React + TypeScript) built with Vite.  
- Routing: react-router-dom (App.tsx).  
- Data: in-memory mock data in src/data/*.ts; no backend or persistence.  
- State: local component state + small hooks (useInfiniteScroll, useLocalStorage).  
- Styling: Tailwind utility classes + globals.css.

Quality snapshot
- Type safety: strong — TypeScript with "strict": true (tsconfig.json).  
- Tests: none (no test files, no test scripts).  
- Linting: lint script exists but no ESLint config file found.  
- CI/CD: none (no .github/workflows).  
- Accessibility: some good practices (aria-labels in ImageGallery, focus-visible styles), but no a11y tests.  
- Performance: lazy-loaded images in UI; no build-time image optimization.  
- Responsiveness: Tailwind responsive classes used across components.  
- Error handling: code often assumes data exists (non-null assertions) which is brittle.

Top 10 issues / risks
1. Missing automated tests
   - Category: Testing | Severity: High
   - Impact: No safety net for regressions; slows contributions.
   - Suggested direction: Add unit/component tests for critical pages and components.

2. No CI / release pipeline
   - Category: DX | Severity: High
   - Impact: PRs not validated automatically; integration risk.
   - Suggested direction: Add a lightweight GitHub Actions pipeline (lint/typecheck/tests/build).

3. Linting config absent / inconsistent tooling
   - Category: DX / Maintainability | Severity: Medium
   - Impact: Contributor friction and inconsistent style.
   - Suggested direction: Add ESLint + Prettier and enforce in CI.

4. README/docs vs reality mismatch (mentions context/auth)
   - Category: Product / DX | Severity: Medium
   - Impact: Onboarding confusion.
   - Suggested direction: Update docs to reflect mock-data-only MVP and missing features.

5. Mock-only data (no backend integration)
   - Category: Product | Severity: High
   - Impact: Limits testing of real flows and integration planning.
   - Suggested direction: Define API adapter + contract for future backend swap.

6. Unsafe null assumptions
   - Category: Maintainability | Severity: Medium
   - Impact: Runtime crashes if mock data changes.
   - Suggested direction: Add guards and graceful fallbacks around lookups.

7. No accessibility automation
   - Category: Accessibility | Severity: Medium
   - Impact: Regressions unnoticed.
   - Suggested direction: Integrate axe checks and keyboard-focused tests.

8. No image optimization strategy
   - Category: Performance | Severity: Medium
   - Impact: Higher bandwidth and suboptimal Lighthouse scores.
   - Suggested direction: Add responsive srcset/placeholders and plan CDN usage.

9. Missing observability / error logging
   - Category: DX / Security | Severity: Low–Medium
   - Impact: Hard to debug production/demo issues.
   - Suggested direction: Add optional error-logging wrapper (console + opt-in service).

10. Sparse ownership & PR guidance
   - Category: DX | Severity: Medium
   - Impact: Slower reviews and inconsistent changes.
   - Suggested direction: Add CODEOWNERS, PR templates and a short review checklist.

Evidence: src/pages/*.tsx, src/components/*, src/data/*.ts, tsconfig.json, package.json, globals.css, README.md.

---

## Roadmap Principles & Assumptions

Definition of Done (DoD)
- Code: type-checked, linted, unit/component tests for changed areas; CI green.
- UX: keyboard accessible and responsive across breakpoints.
- Release: merged changes include changelog entry and pass CI.

Release philosophy
- Small, incremental releases; avoid large refactors without tests or feature flags.

Non-goals (this phase)
- Implementing backend auth or full production persistence.
- Rewriting a complete design system (start small, extract tokens).

Assumptions about team & cadence
- Team: 3–6 engineers + 1 designer + 1 QA.
- Cadence: 2-week sprints, aim for 1 minor release per sprint.

Planning rules for contributors
- PRs must be small, include tests for behavior changes, and follow the PR checklist.

---

## Milestones

Sprint 0 — Preparation (0.5 week)
- Goal: Project hygiene for contributors.
- Timebox: 0.5 week
- Scope: README updates, CONTRIBUTING.md, backlog.
- Work items: Update README, add CONTRIBUTING.md, add PR/issue templates.
- Acceptance: Documents merged.
- Risks: Low.

Milestone 1 — Quality Foundation (Sprint 1–2)
- Timebox: 2 weeks
- Goal: Baseline DX — CI, linting, tests.
- Scope: ESLint, Vitest + RTL, GitHub Actions (lint → tsc → tests → build).
- Work items: Add ESLint + Prettier, add Vitest, add example tests for PostCard/Feed/CreatePost, CI pipeline.
- Acceptance: CI passes; tests added (baseline coverage >= 40%).
- Risks: Config issues — mitigate with small starter tests.

Milestone 2 — Stabilize UX & Product Polish (Sprint 3)
- Timebox: 2 weeks
- Goal: Improve core user flows and visible UX.
- Scope: CreatePost form validation, keyboard/accessibility fixes, copy updates.
- Work items: Add validation messaging + ARIA, keyboard flow tests, polish EmptyState and headers.
- Acceptance: UX tests + accessibility smoke checks pass.
- Dependencies: Milestone 1.

Milestone 3 — Performance & Accessibility (Sprint 4)
- Timebox: 2 weeks
- Goal: Measurable perf & a11y improvements.
- Scope: Responsive images, Lighthouse checklist, axe in CI.
- Work items: Add responsive srcset, a11y checks in CI, skip-to-content link.
- Acceptance: Axe has no critical violations; Lighthouse baseline documented.
- Risks: External image variance — use fixtures in CI.

Milestone 4 — Developer Experience & Ownership (Sprint 5)
- Timebox: 1–2 weeks
- Goal: Clear ownership and contributor experience.
- Scope: CODEOWNERS, conventions, PR checklist.
- Work items: Add CODEOWNERS, style/conventions doc, assign owners to key modules.
- Acceptance: CODEOWNERS present; PRs auto-assign reviewers.

Milestone 5 — Product Improvements & API Readiness (Sprint 6+)
- Timebox: 2–4 weeks (ongoing)
- Goal: Prepare for backend integration and selected UX features.
- Scope: Data adapter layer, feature flag for mock vs API, save/like persistence stub.
- Work items: Introduce adapter, swap a module to use adapter, document API contract, add save-draft.
- Acceptance: At least one module wired to adapter; API contract documented.
- Dependencies: Milestones 1–3.

---

## Prioritized Backlog

(15+ items — Priority / Category / Effort / Owner / Notes)

1. P0 — Add CI: lint/typecheck/tests/build / DX / M / Frontend — Safety gate for PRs.
2. P0 — Add unit & component tests (Vitest+RTL) for core pages / Testing / M / Frontend+QA — Prevent regressions.
3. P0 — Add ESLint + Prettier config & enforce in CI / DX / S / Frontend — Consistent style.
4. P0 — Fix README + add CONTRIBUTING.md / DX / S / Frontend-Docs — Accurate onboarding.
5. P0 — Harden data access (remove non-null assertions) / Maintainability / M / Frontend — Avoid runtime crashes.
6. P1 — Add automated a11y checks (axe) in CI + fix violations / Accessibility / M / Frontend+QA.
7. P1 — Implement responsive image srcset/placeholders / Performance / M / Frontend — Reduce bandwidth.
8. P1 — Create CODEOWNERS and ownership map / DX / S / Frontend Lead.
9. P1 — Add keyboard navigation tests for ImageGallery and forms / Testing / S / QA.
10. P1 — Improve CreatePost validation + user messages / Product/UX / S / Frontend+Design.
11. P2 — Add lightweight error-logging wrapper (console + opt-in) / Observability / M / Frontend.
12. P2 — Add design tokens and consolidate colors / Design System / M / Design+Frontend.
13. P2 — Add E2E smoke tests for core flows (Playwright) / Testing / L / QA+Frontend.
14. P2 — Add "saved posts" persistence stub (localStorage) / Product / S / Frontend.
15. P2 — Introduce adapter layer for mock → API swap / Architecture / M / Frontend.
16. P2 — Lighthouse baseline & performance budget / Performance / S / Frontend+QA.
17. P2 — Mobile touch improvements for ImageGallery / UX / S / Frontend.

---

## Contributor Coordination Guide

Branching strategy & PR size guidance
- Branch naming: feature/<desc>, fix/<issue-id>, chore/<tooling>.
- PR size: keep < 400 LOC; prefer multiple small PRs for large work.
- PR requirements: linked issue, CI green, tests for changed behavior, changelog entry.

Code review checklist (short)
- Type checks and lint pass locally.
- Tests added/updated for changed behavior.
- No brittle non-null assertions for external lookups.
- Accessibility: labeled form fields, aria-labels, keyboard navigation.
- Responsive verification at 320/768/1280 breakpoints.

File/module ownership suggestions
- components/common — UI primitives — Owner: Frontend-UI
- components/post, pages — Product UX — Owner: Product-Feature
- data — Mock data — Owner: Frontend-Data
- styles — Tokens & globals — Owner: Design/Frontend

Conventions & state rules
- Prefer local state/hooks; use Context for app-wide shared state only.
- Extract repeated UI into components/common.
- Tests required for bug fixes and feature changes.
- Explicit types for public props and service interfaces.

Release workflow
- Use Conventional Commits; add changelog entry on PR.
- Merge to main only after CI green; tag releases semantically.

---

## Quick Wins vs Long-Term Bets

Quick wins (1–2 days each)
- Add CONTRIBUTING.md and update README to match repo reality.
- Add ESLint + Prettier and run once across repo.
- Add a simple smoke test for PostCard and run in CI.
- Replace a few non-null assertions with safe guards.
- Add skip-to-content link and verify focus styles.

Long-term bets (larger / multi-sprint)
- Extract a design system (tokens + component library).
- Replace mock-data with real backend + auth and API contracts.
- Comprehensive E2E test suite covering critical flows.
- Image CDN + progressive optimization pipeline.

Optional (recommended) technical additions
- Minimal CI pipeline (GitHub Actions: eslint, tsc, vitest, vite build).
- Basic observability: error boundary + error logging wrapper.
- Lightweight design system approach: start with tokens + update Button/Input.
- Testing pyramid: heavy unit/component tests, small integration, minimal E2E.
