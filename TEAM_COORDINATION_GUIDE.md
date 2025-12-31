# Team Coordination & Future Work Planning — Frontend MVP

Purpose
- Provide clear, repeatable processes for planning, owning, reviewing, and shipping work on the Frontend MVP.
- Reduce context-switching, speed onboarding, and improve delivery predictability for cross-functional contributors.

Who this is for
- Engineers, designers, QA, and project leads contributing to this repository.

Principles (short)
- Small, reversible changes: prefer incremental PRs (<400 LOC).  
- Test-first mindset: add tests for any behavior change.  
- Ownership & clarity: every file/module should have a designated owner.  
- Visible priorities: a single prioritized backlog is the source of truth.

1) Roles & responsibilities
- Product Owner (PO): prioritizes backlog, defines acceptance criteria, approves UX tradeoffs.  
- Tech Lead: architecture decisions, merges larger refactors, assigns owners.  
- Component Owners: responsible for specific folders (e.g., components/common, components/post, styles).  
- Contributors: implement features and tests, follow PR checklist.  
- QA: author/regress tests for critical flows and sign off on releases.  
- Designer: provides assets, verifies UI/UX and accessibility acceptance criteria.

2) Workflow & cadence
- Sprint cadence: 2-week sprint (planning -> 1-week checkpoints -> sprint review).  
- Planning meeting (start of sprint, 60–90 min): PO presents priorities; break stories into tasks and estimate.  
- Weekly sync (30 min): unblock report; surface risks and critical bugs.  
- Sprint review + demo (end of sprint, 30–45 min): demo shipped work and gather feedback.  
- Retrospective (end of sprint, 45–60 min): actionable improvements only.

3) Backlog & prioritization
- Single source of truth: GitHub Issues + project board (Backlog / Sprint / In Review / Done).  
- Priority buckets: P0 (blocking/critical), P1 (high value), P2 (nice-to-have).  
- Triage policy: new bugs go to triage within 48 hours; critical bugs are P0 and must be triaged immediately.
- Definition of Ready: issue has description, acceptance criteria, estimate, and owner.

4) Branching, PRs & merges
- Branch naming: feature/<short>, fix/<issue-id>, chore/<name>.  
- PR size: keep focused — target < 400 LOC and < 1 file per small change when possible.  
- PR process: open PR → automatic CI checks → 2 approvals for feature PRs (1 owner + 1 peer) → merge.  
- Hotfixes: branch from main, run CI, small PR with high-priority tag and immediate review.

PR checklist (must be completed before merge)
- Title references issue number.  
- Linked issue with acceptance criteria.  
- Tests added/updated for changed behavior.  
- Type checks and lint pass.  
- Screenshots or short demo GIF for UI changes.  
- Accessibility checks (aria, keyboard) for UI changes.  
- Changelog entry in PR description.

5) Ownership & code areas (proposal)
- components/common — Frontend-UI team.  
- components/post, pages — Product-Feature owner.  
- data, mock* — Frontend-Data owner.  
- styles, tailwind config — Design/Frontend owner.  
- tests/infra, CI — Tech Lead.

6) Definition of Done (DoD)
- Code: builds, typechecks, linted.  
- Tests: unit/component tests added where applicable; no regressions.  
- UX: responsive and keyboard accessible.  
- Docs: README or CONTRIBUTING updated if behavior or public API changed.  
- CI: green on merge to main.

7) Sprint planning & task sizing
- Story sizes: S (1–2 days), M (3–7 days), L (>1 sprint).  
- Break L stories into smaller, testable sub-tasks.  
- Estimation: use T-shirt sizing for backlog prioritization; convert to story points in planning.

8) Meetings & asynchronous communication
- Use project board comments and issue threads for most coordination; reserve meetings for decision-making.  
- Weekly syncs for cross-team dependencies only.  
- Use short status updates in PRs and issues (what changed, why, impact).

9) Onboarding checklist for new contributors (first-day tasks)
- Pull repo, npm install, npm run dev.  
- Read README, FRONTEND_MVP_ROADMAP.md, TEAM_COORDINATION_GUIDE.md.  
- Run npm run lint and tsc --noEmit.  
- Run the unit tests (after tests are added).  
- Claim a small P0/P1 chore to get familiar and submit a PR with a reviewer from CODEOWNERS.

10) Release & changelog process
- Merge to main when CI is green.  
- Release cadence: minor release per sprint; emergency patches as needed.  
- Changelog: include summary and issue list in CHANGELOG.md for each release.

11) Risk & escalation path
- Critical regression in prod/demo: tag Tech Lead + PO, create hotfix branch, run CI and deploy.  
- Blocker on external dependency: escalate during weekly sync and assign a mitigation owner.

12) Metrics & success signals (what we measure)
- Cycle time (issue → merge).  
- PR review time (avg hours to first review).  
- Test coverage for changed modules.  
- Lighthouse baseline (performance/accessibility) on main.

13) Templates & example messages
- Quick PR description template (title, issue, summary, tests, next steps).  
- Issue template (user story, acceptance criteria, estimate, owner).

14) Tools & integrations (recommended)
- GitHub Issues + Projects (backlog/sprints).  
- GitHub Actions (CI).  
- Vitest + React Testing Library (unit/component tests).  
- Playwright (E2E smoke tests, optional).  
- Slack / Teams for urgent notifications; rely on GitHub for persistent discussion.

15) First 30/60/90 day plan for team coordination
- 0–30 days: add CI, lint, basic tests, CONTRIBUTING.md, CODEOWNERS.  
- 30–60 days: expand tests, add a11y checks, stabilize CreatePost UX and fix runtime guards.  
- 60–90 days: add adapter layer for backend, add E2E smoke tests, solidify release cadence.

Appendix: Quick-check PR reviewer guide (2 items)
- Does this PR change behavior visible to users? If yes, verify screenshots & tests.  
- Are there any non-null assertions or index lookups that need guards?
