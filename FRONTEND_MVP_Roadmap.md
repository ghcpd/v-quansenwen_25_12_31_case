# Frontend MVP Application – Roadmap & Milestone Planning Capability Evaluation

Date: 2025-12-31
Repository: life-sharing-platform (frontend MVP)

Executive summary
- This document is an evidence-driven roadmap and milestone plan for the frontend MVP. It prioritizes stability, incremental quality improvements, and measurable UX wins so multiple contributors can work in parallel with low risk.

## Current State Review

Product scope today
- Visual-first MVP: feed (card grid), post detail (multi-image), create-post flow (multi-image + tags), user profiles, topic discovery, likes/comments/saves. (See src/pages and FEATURES.md)
- Mock-data driven: src/data contains mock users/posts/comments used by pages.

Architecture overview
- React 18 + TypeScript + Vite SPA. Routing via React Router v6 (src/App.tsx). Component-driven UI with Tailwind utilities. Strict TS compiler options enabled (tsconfig.json).
- State: local state + hooks; no central API/adapter formalization (mock data currently authoritative).

Quality snapshot
- Type safety: strong ("strict": true). ✅
- Linting: ESLint present and a lint script in package.json, but not enforced by CI. Partial. ⚠️
- Tests: no test framework or test scripts detected. Missing coverage for critical flows. ❌
- CI/automation: no CI pipeline found in repo. ❌
- Accessibility & perf: a11y/perf best-practices are referenced in docs but lack automated audits and enforcement. Partial.
- Responsiveness: mobile-first patterns and Tailwind are used; responsive layouts appear implemented at component level.

Top 10 issues / risks (concise)
1. Missing automated tests
   - Category: Testing | Severity: High
   - Impact: Regressions, unsafe refactors
   - Direction: Add unit/component + 1 E2E for core flows

2. No CI pipeline
   - Category: DX | Severity: High
   - Impact: PRs unguarded, regressions land on main
   - Direction: Add lightweight GitHub Actions (lint, tsc, build, tests)

3. Critical flows lack automated coverage (create/post/feed)
   - Category: Product/Testing | Severity: High
   - Impact: Breaks are user-facing and hard to catch
   - Direction: Prioritize tests for CreatePost, Feed, PostDetail

4. Missing release/contrib guardrails (PR template, CODEOWNERS)
   - Category: DX | Severity: Medium
   - Impact: PR inconsistency, unclear ownership
   - Direction: Add templates and CODEOWNERS

5. Accessibility claims without audits
   - Category: Accessibility | Severity: Medium
   - Impact: Real A11y gaps may remain
   - Direction: Run axe/Lighthouse, fix top items

6. No perf budgets or bundle checks
   - Category: Performance | Severity: Medium
   - Impact: Silent regressions
   - Direction: Add bundle analysis and basic budgets

7. No observability/exception pipeline
   - Category: Reliability | Severity: Medium
   - Impact: Hard to triage production errors
   - Direction: Stage-only error reporting (configurable)

8. UX inconsistencies across components
   - Category: UX | Severity: Medium
   - Impact: Lowered product polish
   - Direction: Small visual audit + Storybook catalog

9. Implicit/mock API layer
   - Category: Maintainability | Severity: Medium
   - Impact: Hard to swap real API in later stages
   - Direction: Introduce a small adapter layer and document it

10. No onboarding/docs for contributors
   - Category: DX | Severity: Low–Medium
   - Impact: Slower ramp for new contributors
   - Direction: CONTRIBUTING.md, first-PR flow, local dev checklist

## Roadmap Principles & Assumptions

Planning rules
- Definition of Done (DoD): passing CI checks (lint + typecheck + build + tests where applicable), tests for new logic, accessible (basic a11y), design sign-off for visible changes, PR description + changelog note.
- Release philosophy: small, reversible increments; use feature flags for risky changes; prefer multiple small PRs over monolithic refactors.
- Non-goals (short term): backend migration, real-time/notifications, heavy personalization.
- Team assumptions: small cross-functional team (3–6); two-week sprint cadence; continuous preview environments.

## Milestones

Milestone 1 — Quality Foundation (Sprint 1–2, 2 weeks)
- Goal: Prevent regressions by introducing CI and baseline tests.
- Scope: CI, test framework, 5 component tests, PR protections.
- Work items: GitHub Actions (lint/tsc/build/tests); Vitest + RTL; tests for PostCard, FeedPage, CreatePostPage, ActionBar, one util; PR template + branch protection; CODEOWNERS.
- Acceptance: CI runs on PRs and blocks merges; ≥5 tests in CI; lint/typecheck/build succeed on main.
- Risks: flaky tests — mitigate with deterministic mocks.

Milestone 2 — Core UX Polish (Sprint 3, 2 weeks)
- Goal: Raise polish and fix top UX inconsistencies in core flows.
- Scope: Feed, CreatePost, PostDetail visual/interaction fixes.
- Work items: Top-10 UX audit fixes; improve CreatePost (reorder affordance, error states, draft autosave); add component snapshots and one E2E happy-path.
- Acceptance: UX audit items resolved; E2E create→publish passes in CI; design sign-off.
- Dependencies: Milestone 1

Milestone 3 — Performance & Accessibility (Sprint 4, 2 weeks)
- Goal: Measurable perf and a11y improvements for Feed & PostDetail.
- Scope: image loading, Lighthouse/axe fixes, responsive optimizations.
- Work items: responsive srcset + lazy loading improvements; Lighthouse audit + top-5 perf fixes; axe fixes for top accessibility issues; add advisory CI checks.
- Acceptance: Lighthouse perf ≥75 and accessibility ≥90 (desktop baseline); axe top-10 issues fixed.
- Dependencies: Milestone 1–2

Milestone 4 — Reliability & Observability (Sprint 5, 1–2 weeks)
- Goal: Basic production safety net and monitoring for staging.
- Scope: error reporting (staging), runtime guards, triage playbook.
- Work items: integrate error reporting behind config; runtime fail-safes for critical flows; triage/runbook.
- Acceptance: Errors from staging captured; triage playbook validated.

Milestone 5 — Developer Experience & Onboarding (Sprint 6, 1 week)
- Goal: Reduce onboarding time and PR friction.
- Scope: docs, Storybook skeleton, workspace settings.
- Work items: CONTRIBUTING.md, PR templates, Storybook for 10 core components, VS Code recommended extensions.
- Acceptance: New developer can run app + tests in <30 minutes; Storybook shows key components.

Milestone 6 — Product Iteration (Sprint 7–8, 2–4 weeks)
- Goal: Improve a measurable engagement metric (e.g., saves or post-detail opens).
- Scope: saved-posts polish, topic discovery improvements, analytics for key events.
- Work items: Saved-posts UI refinement and tests; TopicFilter keyboard/nav improvements; add event tracking for save/like/open.
- Acceptance: Saved-posts flow functional and covered by tests; at least one tracked improvement in a metric.

## Prioritized Backlog

Format: Priority — Title (Category) — Effort — Owner — Notes

P0 — CI: add GitHub Actions (DX) — S — Frontend/Infra — lint + tsc + build on PRs
P0 — Add unit/component tests for core UI (Testing) — M — Frontend — PostCard, FeedPage, CreatePostPage, ActionBar
P0 — E2E happy-path (create → publish → view) (Testing) — L — Frontend/QA — Playwright or Cypress
P0 — Enforce PR checks & branch protection (DX) — S — Frontend/Infra — block merge on failing checks
P0 — Add Vitest + RTL + example tests (Testing) — S — Frontend — coverage baseline
P1 — Image optimization: srcset + lazy + size limits (Performance) — M — Frontend — reduce LCP risk
P1 — Accessibility audit + fix top 10 issues (Accessibility) — M — Frontend/Design — axe/Lighthouse fixes
P1 — CONTRIBUTING.md + PR template + CODEOWNERS (DX) — S — Frontend/PM — onboarding
P1 — API adapter + documentation to replace mocks (Maintainability) — M — Frontend — isolate network layer
P1 — Storybook skeleton + 10 stories (UX) — M — Frontend/Design — component catalog
P2 — Bundle analysis & size budgets (Performance) — M — Frontend — CI advisory
P2 — Integrate Sentry in staging (Reliability) — S — Frontend/Infra — opt-in config
P2 — CreatePost UX: reorder affordance + validation (Product) — M — Frontend/Design — reduces friction
P2 — Keyboard/ARIA polish for TopicFilter & ImageGallery (Accessibility) — S — Frontend/QA — improve a11y
P2 — Add automated Lighthouse checks (Performance) — M — Frontend/Infra — advisory then blocking
P2 — CHANGELOG + semantic-release prep (DX) — S — Frontend/PM — release clarity
P2 — Onboarding checklist + first-PR template (DX) — S — Frontend — reduce ramp time

(Estimates: S = 1–2 days, M = 3–7 days, L = 2+ weeks)

## Contributor Coordination Guide

Branching & PR size
- Trunk-based workflow. Short-lived branches named feature/xxx or fix/xxx. Keep PRs small (<300 LOC) and single-purpose.

PR checklist (short)
- Does the PR have a clear description and linked issue?  
- Does CI pass (lint + tsc + build + tests)?  
- Are tests included for new/changed logic?  
- Accessibility: keyboard & aria basics validated?  
- Design: screenshots or designer approval included for visual changes?  

Ownership (suggested)
- src/components/common → UI primitives (Button, Input, Avatar)  
- src/components/post → Post UI & interactions  
- src/pages → per-page owners (Feed, PostDetail, CreatePost, Profile)  
- src/hooks & src/utils → core infra

Conventions
- Commits: Conventional Commits.  
- Types: maintain strict mode; avoid any.  
- State: local state first; Context for cross-cutting concerns only.  
- Styling: Tailwind; extract repeated patterns to components/tokens.

Release workflow
- Semantic versioning. PRs → preview environment → merge to main → staging deployment → production on release tag.  
- CHANGELOG generated from conventional commits.

## Quick Wins vs Long-Term Bets

Quick wins (1–2 days each)
- Add lint/typecheck to CI (S)
- Add Vitest + one test for PostCard (S)
- Small CreatePost UX polish (draft autosave, validation) (S)
- Add CONTRIBUTING.md + PR template (S)
- Add CODEOWNERS (S)

Long-term bets (weeks)
- Full E2E coverage for core journeys (L)
- Storybook + visual regression in CI (L)
- Replace mock-data with an adapter + contract tests (L)
- Robust observability + release monitoring (L)
- Accessibility program to reach WCAG AA (L)

Optional recommended scaffolds
- Minimal CI: eslint → tsc --noEmit → vite build → vitest; Playwright nightly.  
- Observability: Sentry (staging) with scrubbing rules.  
- Design system: tokens + 6 foundational components in Storybook.
- Testing pyramid target: majority unit/component tests + focused E2E scenarios.

