# Team coordination & planning — Frontend MVP

Purpose
- Provide a concrete, copy-pasteable plan that organizers, engineers, designers and QA can use to coordinate work for the next 6–8 weeks.
- Deliverables: cadence, roles, a 6-week sprint plan mapped to milestones, actionable ticket/PR templates, QA & release checklists, ownership map and communication rules.

Context (repo-specific)
- Evidence: React + TypeScript + Vite SPA with core pages (src/pages/*), strict TS enabled, Tailwind; no CI or test runner currently present. This plan prioritizes stabilization (CI + tests), UX polish, and measurable perf/a11y wins.

Quick commitments (what the team agrees to)
- Two-week sprint cadence; trunk-based development with short-lived branches.
- Definition of Done (DoD) applies to every ticket (see section).
- Small, reviewable PRs (target <300 LOC, max 1 logical change).
- Feature flags or branch-gated rollout for risky work.

Roles & responsibilities (suggested)
- Product / PM: prioritize backlog, acceptances, metrics.  
- Frontend lead: architecture decisions, code reviews, CI ownership.  
- Engineers: deliver stories, write tests, fix bugs.  
- Designer: UI/UX sign-off, accessibility review, components spec.  
- QA/Tester: write/run E2E, regression checks, acceptance testing.  
- Release owner: run releases, monitor staging, trigger rollbacks.

Communication & ceremonies
- Daily standup (15m): blockers, yesterday/today. Optional for offboards.  
- Sprint planning (2h) — every 2 weeks: refine + commit sprint scope.  
- Backlog grooming (60m) — weekly: prepare stories for next sprint.  
- Design review (30–60m) — weekly or ad-hoc: review high-impact UI changes.  
- Retro (60m) — end of sprint.  
- Triage (30m) — weekly: address P0/P1 bugs.  
- Asynchronous: PR comments in GitHub, status in #channel; use threads for discussions.

Branching strategy & PR rules
- Branches: feature/<short-desc>, fix/<issue-id>, chore/<short-desc>.  
- Rebase or merge main before merge.  
- PR size: target <300 LOC; require splitting if larger.  
- Required checks on PR: lint, typecheck, build, unit tests (once CI exists).  
- Reviewers: at least one code reviewer + design for UI changes.  

Definition of Done (DoD)
- Code compiles and passes lint & typecheck.  
- Unit / component tests added for new behavior; existing tests not regressed.  
- Accessibility: keyboardable, semantic markup, ARIA where needed.  
- Design: screenshots + design approval for visible UI changes.  
- Story has acceptance criteria and automated test(s) where applicable.  
- PR description references the issue and lists testing steps.

Issue / PR templates (copy-paste)
- Issue (feature/bug) fields: Title, Summary, Motivation, Acceptance criteria (GIVEN/WHEN/THEN), Steps to reproduce (for bugs), Screenshots, Estimate (S/M/L), Suggested labels.  
- PR template fields: Summary, Related issue, How to test (steps), Screenshots, DoD checklist, Size & risk, Reviewer requests.

Labels & board
- Priority: P0, P1, P2  
- Type: bug, feature, chore, docs, infra, perf, a11y, test  
- Status: blocked, needs-review, needs-design, ready, in-progress, in-staging, done  
- Milestones: quality-foundation, ux-polish, perf-a11y, observability, onboarding, product-iteration

Ownership map (starter — add to CODEOWNERS)
- src/components/common — UI primitives (Button/Input/Avatar): UI owner  
- src/components/post — Post UI & interactions: Feed owner  
- src/pages — page owners (FeedPage, PostDetailPage, CreatePostPage)  
- src/hooks, src/utils — core infra owner  
- src/data — mock data steward (migration to API adapter)

Quality gates & CI expectations (minimum)
- On PR: eslint, tsc --noEmit, vite build (fast), vitest (unit).  
- Nightly/Optional: Playwright/Cypress E2E on main or nightly.  
- Advisory checks: Lighthouse/axe reports; fail only on regressions after baseline established.

6-week coordination plan (detailed — assign & run)
Assumptions: team = 4 contributors (2 engineers, 1 designer, 1 QA/PM); sprint length = 2 weeks.

Week 1–2 (Sprint A) — Quality Foundation (owners: Frontend lead + Engineer A)
- Goals: CI + test infra; 5 baseline component tests; PR protections.  
- Tickets (examples):
  - CI: add GitHub Actions (lint + tsc + build + vitest) — S — Frontend lead
  - Add Vitest + RTL + example tests (PostCard, util) — M — Engineer A
  - Add PR template + branch-protection + CODEOWNERS — S — PM/Frontend lead
  - Create CONTRIBUTING.md + local dev quickstart (README improvements) — S — PM
- Acceptance: CI passes on PR; 5 tests in CI; branch protection enabled.

Week 3 (Sprint B) — Core UX Polish (owners: Designer + Engineer B)
- Goals: polish create-post + feed visual consistency; sampling usability fixes.  
- Tickets:
  - CreatePost: improve image reorder affordance + validation messaging — M — Engineer B + Designer
  - UX audit: top-10 visual fixes (buttons, spacing, tag truncation) — M — Designer
  - Add E2E: create→publish→view happy-path — L — QA/Engineer B
- Acceptance: UX audit items closed; E2E passes in CI; design sign-off.

Week 4 (Sprint C) — Performance & Accessibility (owners: Engineer A + QA)
- Goals: measurable perf/a11y gains on Feed & PostDetail.  
- Tickets:
  - Implement responsive srcset and lazy-loading improvements — M — Engineer A
  - Lighthouse + axe audit; fix top-5 perf & top-10 a11y items — M — QA + Engineer A
  - Add Lighthouse/axe advisory checks to CI — S — Frontend lead
- Acceptance: Lighthouse perf ≥75 and accessibility ≥90 (desktop baseline) or measurable improvement from baseline.

Week 5 (Sprint D) — Observability & Onboarding (owners: Frontend lead + PM)
- Goals: errors visible in staging; onboarding docs ready.  
- Tickets:
  - Integrate staged error-reporting client (configurable) — S — Frontend lead
  - Create onboarding checklist + Storybook skeleton (10 stories) — M — Designer + Engineer B
  - Release playbook + rollback steps — S — PM
- Acceptance: Staging errors appear in dashboard; onboarding docs let a new dev run app/tests in <30 min.

Week 6 (Sprint E) — Product iteration & metric tracking (owners: Product + Engineer B)
- Goals: deliver one measurable product improvement (saved-posts or discovery).  
- Tickets:
  - Saved-posts UI: polish + tests — M — Engineer B
  - Add analytics event tracking for save/open/like — S — PM + Engineer B
  - Validate metric change (end-of-week analysis) — S — PM/QA
- Acceptance: Saved-posts feature covered by tests and measurable metric collected.

Sample ticket template (copyable)
- Title: [feature] CreatePost — image reorder affordance
- Description: Short summary + user impact
- Acceptance criteria (GIVEN/WHEN/THEN):
  - GIVEN a user with >1 image, WHEN they reorder images, THEN cover image updates and preview persists
  - GIVEN validation error, WHEN user submits, THEN inline errors shown
- Estimate: M
- Owner: @engineer-b

Sprint tooling & boards
- GitHub Projects or Jira: maintain one board per release with swimlanes: P0 / P1 / P2.  
- Columns: backlog → ready → in progress → code review → in staging → done.

Testing strategy & QA handoff
- Unit/component: Vitest + React Testing Library (fast, run in PR).  
- E2E: Playwright/Cypress for critical flows (run nightly and on release).  
- Visual: Storybook + screenshot regression for critical components.  
- QA sign-off: each story must include acceptance steps and at least one automated test where feasible.

Release & rollback playbook (short)
- Pre-release: run CI, run smoketests in staging, check error dashboard, confirm analytics events.  
- Release: merge to main + tag with semver.  
- Post-release monitoring: 24–48h watch window; P0 bug rollback if error rate > baseline threshold.  
- Rollback: re-deploy previous tag and open hotfix issue.

Metric & health dashboard (minimum)
- CI health: passing rate, average PR build time.  
- Quality: test coverage for core modules, number of regressions per week.  
- Product: create→publish conversion, saves per user, post-detail opens.  
- Reliability: staging error rate, time-to-acknowledge for P0.

Risk register & escalation
- Risk: flaky tests block CI — Mitigation: quarantine flaky tests into a stability backlog and mark as flaky with ticket.  
- Risk: scope creep during UX polish — Mitigation: lock scope to top-10 UX items and require PM approval for additions.  
- Escalation: P0 incidents — immediate Slack @oncall + triage meeting within 1 hour.

Onboarding checklist (for new contributor)
- Fork & clone repo; run `npm install` and `npm run dev`.  
- Read CONTRIBUTING.md and run the test suite (once present).  
- Find a small P0/P1 issue labelled "good first issue" and submit a draft PR.  
- Pair with owner for first PR review.

Decision log (what to iterate)
- Revisit CI gating after 4 sprints (are checks too strict/too loose?).  
- Re-evaluate test coverage targets and Lighthouse thresholds quarterly.

Appendix — quick copy-pasteables
- PR checklist (short): lint ✅, tsc ✅, tests ✅, accessibility quick-check ✅, design ✅.  
- Example labels: P0, P1, P2, bug, feature, chore, infra, a11y, perf, needs-design, needs-review.
- Sample milestones: quality-foundation, ux-polish, perf-a11y, observability, onboarding, product-iteration.