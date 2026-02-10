# Contributor Coordination & Future Work Planning

> Purpose: provide a concise, practical plan that coordinates contributors, clarifies ownership, and keeps the repository shipping safely and predictably.

---

## 1) Purpose & Scope 🎯
- Align contributors on routine processes, responsibilities, and decision paths for future work.
- Scope: frontend repository workflows, priorities, PR & issue lifecycle, release cadence, and team rituals.
- Non-goal: replacing product decisions — rather, enforce a lightweight process to implement them efficiently.

---

## 2) Roles & Responsibilities 👥
- **Product Owner (PO)**: prioritizes backlog, writes acceptance criteria, approves product-related choices.
- **Maintainer / Release Owner**: reviews release readiness, merges release PRs, performs tagging & notes.
- **Feature Owner**: assigned per feature/epic; accountable for delivery and acceptance tests.
- **Code Owners / Reviewers**: assigned in `CODEOWNERS`, responsible for reviewing PRs touching owned areas.
- **Design Owner**: approves visual/spec changes; provides assets & guidance.
- **QA Owner**: defines test coverage, writes E2E acceptance tests, runs release smoke checks.

> Tip: Map these to GitHub `CODEOWNERS` and team aliases (Slack/Teams channels) for automatic review routing.

---

## 3) Communication & Tools 🔧
- Primary channels: GitHub issues & PRs (source of truth), Slack/Teams for async chat, Zoom for live meetings.
- Tools to use: GitHub Actions (CI), Vitest + React Testing Library (unit), Playwright (E2E), MSW (mock API), Sentry (observability, optional), Lighthouse CI (perf monitoring).
- Documentation: use `README.md`, `CONTRIBUTING.md`, `FRONTEND_MVP_ROADMAP.md`, and this `CONTRIBUTOR_COORDINATION_PLAN.md`.

---

## 4) Cadence & Rituals 📅
- **Daily**: async updates in `#frontend-dev` channel for blockers (optional). Keep status concise.
- **Weekly (30–45m)**: *Work Triage* — review incoming issues, unblock PRs, address hotfixes.
- **Bi-weekly (1–2 hrs)**: *Planning & Prioritization* — finalize sprint scope and acceptance criteria (PO + Design + Eng).
- **Bi-weekly (end of sprint, 60m)**: *Demo & Retro* — short demo of shipped features, 20–30m retro.
- **Monthly**: *Roadmap Sync* — prioritize next quarter’s themes, identify risks & dependencies.
- **Ad-hoc**: *Hotfix Triage* — immediate meeting when P0 incidents occur.

> Calendar: create recurring invites and add a short agenda to each meeting invite.

---

## 5) Issue Triage & Backlog Hygiene 🧭
- **Issue template** fields: Title, Description, Acceptance Criteria, Priority (P0/P1/P2), Estimate (S/M/L), Assignee, Labels, Milestone.
- **Labeling convention**: `priority::P0/P1/P2`, `area::frontend`, `type::bug/feature/chore`, `status::triaged/backlog/ready/in-progress/blocked/done`.
- **Triage cycle**: Assigned triage owner reviews new issues within 48h and either: add details, assign to backlog, or close with reason.
- **Backlog grooming**: Weekly with PO + 1 engineer + design; move 2–3 top items to 'ready' for planning.

---

## 6) Sprint Planning & Capacity 🧾
- Use 2-week sprints by default. For small teams, treat each sprint as a prioritized list of top-priority work and capacity buffer for bugs and support.
- Estimation: S (~0.5–1d), M (~1–3d), L (>3d). Break any L into smaller work items where possible.
- WIP limits: avoid more than 3 large tasks being `in-progress` per squad to keep queues manageable.

---

## 7) PR & Code Review Process ✅
- **Branch naming**: `feat/<short>`, `fix/<short>`, `chore/<short>`, `hotfix/<short>`.
- **PR rules**:
  - PR must pass CI (lint/build/tests).
  - PR description must include motivation, screenshots, and test steps.
  - Link to issue or backlog item; assign reviewers (core owner + one peer).
  - Small PRs are preferred (try <300 LOC). Large PRs must be split or include a short migration plan.
- **Merge**: require at least one approving review and CI green before merging. Use fast-forward or squash merges consistently.
- **Code review checklist** (short):
  - Runs & builds ✅
  - Tests present/updated for behavior ✅
  - Accessibility and responsive checks ✅
  - No secrets or credentials committed ✅

---

## 8) Definition of Done (DoD) ✅
A task is done when:
- Code compiles and passes linting, unit tests, and CI checks.
- Acceptance criteria from the issue are met and verified via tests or manual QA.
- Relevant docs/README updated (if behavior changes).
- PR approved and merged; a CHANGELOG note is added for visible features.

---

## 9) Release & Changelog Process 🚀
- **Release cadence**: bi-weekly or on-demand for hotfixes.
- **Release owner** ensures: CI on `main` passes, smoke E2E tests run, CHANGELOG updated, and release notes published on GitHub release.
- **Versioning**: semantic versioning for releases; tag via `vMAJOR.MINOR.PATCH`.

---

## 10) Testing & Quality Gates 🧪
- CI gating: `lint`, `build`, `unit tests` must pass on PRs. Add E2E (Playwright) as a gating job for release branches or scheduled runs.
- Coverage: set an initial threshold (e.g., 50% overall), raise gradually as suite grows.
- Accessibility: run `axe` checks in CI for high-priority pages and fix failings for `high` severity.

---

## 11) Ownership & CODEOWNERS mapping (proposal)
- `/src/components/common` -> `@frontend-ui`
- `/src/components/post` -> `@content-team`
- `/src/pages` -> `@product-team`
- `/src/data` -> `@data-maintainers`
- `/docs` -> `@devops`

> Implement via `CODEOWNERS` with team aliases or GitHub usernames.

---

## 12) Onboarding Checklist for New Contributors 🧭
- Fork & clone repo; run `npm ci` and `npm run dev`.
- Read `README.md`, `FRONTEND_MVP_ROADMAP.md`, `CONTRIBUTOR_COORDINATION_PLAN.md`.
- Complete a small ‘good-first-issue’ task to verify local setup and PR flow.
- Join the team channel and introduce yourself—include your timezone & working hours.

---

## 13) Meeting Templates (short)
- **Triage (30m)**: Review new issues, unblock PRs, assign owners.
- **Sprint Planning (90m)**: Review backlog 'ready' items, estimate, assign, set sprint goal.
- **Demo (30–45m)**: Feature demos (5–10 min / feature) and public verification steps.
- **Retro (30–45m)**: What went well, what to improve, action items (assign owner & due date).

---

## 14) Metrics to Track 📊
- PR lead time (open → merged) — target < 3 days.
- CI pass rate — target 95% of PRs pass first CI run.
- Test coverage (overall & per critical modules) — improve over time.
- Number of critical / P0 bugs per release — target 0.
- Accessibility score & Lighthouse score benchmarks.

---

## 15) Escalation & Risk Management ⚠️
- **P0 incident**: Notify on-call + emergency triage meeting (within 30 min). Create MR and hotfix as required.
- **High-risk PR**: Gate with additional reviewer + QA signoff before merge.
- Maintain a `release-blockers` label and a simple SOP for hotfix flow.

---

## 16) First 90-day coordination plan (concrete)
- **Weeks 0–2**: Add CI (lint/build/tests), ESLint + Prettier + Husky, PR & issue templates.
- **Weeks 2–4**: Add unit tests (Vitest) for core components, enforce DoD in PR template.
- **Weeks 4–8**: Add basic E2E smoke tests (Playwright) and MSW mock server for integration testing.
- **Weeks 8–12**: Accessibility fixes (axe), ErrorBoundary, Lighthouse baseline run; set coverage goals.
- **Month 3**: Implement CODEOWNERS, backlog grooming routine, run retrospective on process changes, iterate.

---

## 17) Quick checklist & Next steps ✅
- [ ] Add `CONTRIBUTING.md`, PR template, and `CODEOWNERS`.
- [ ] Add GitHub Actions for `lint` + `build` + `unit tests`.
- [ ] Add ESLint + Prettier + Husky + lint-staged.
- [ ] Add Vitest + initial unit tests for `PostCard` and `ActionBar`.
- [ ] Schedule weekly triage and bi-weekly planning meetings.