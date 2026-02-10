# Coordination Plan: Executing the Roadmap (12-Week Sprint)

**Document Purpose:** Establish team workflows, communication cadence, and decision-making processes to execute the roadmap successfully.

**Audience:** Product lead, engineering leads, contributors, designers

**Duration:** 12 weeks (3 cycles of 4 weeks / 2 sprints per cycle)

---

## 1. Team Structure & Roles

### Core Team (Assumed: 4–6 people)

| Role | Name/Owner | Responsibilities | Availability |
|------|-----------|------------------|--------------|
| **Product Lead** | TBD | Roadmap prioritization, scope decisions, stakeholder communication, launch | 100% (Lead) |
| **Engineering Lead** | TBD | Architecture decisions, code review, unblocking team, technical debt | 100% (Lead) |
| **Frontend Dev #1** | TBD | Components, pages, state management | 100% |
| **Frontend Dev #2** | TBD | API layer, hooks, utils, testing | 100% |
| **QA / Testing** | TBD | Test strategy, coverage, automation, A11y audit | 75% (split/shared) |
| **Designer** | TBD | Design system, A11y guidance, UI polish, Storybook | 50% (part-time) |

### Standby / External (As Needed)
- **Backend Liaison:** Coordinate API contracts (M2), can be external team
- **DevOps / Infra:** CI/CD setup (M1), monitoring (M4), deployment (M6)

### Decision Rights (RACI)

| Decision | Responsible | Accountable | Consulted | Informed |
|----------|-----------|-----------|-----------|----------|
| Roadmap scope/dates | Eng Lead | Product Lead | Team | Stakeholders |
| Architectural changes | Eng Lead | Product Lead | Frontend devs | Team |
| API contracts | Backend Lead | Eng Lead | Frontend devs | — |
| Feature prioritization | Product Lead | Eng Lead | — | Team |
| Technical debt trade-offs | Eng Lead | Product Lead | Frontend devs | — |
| Design changes | Designer | Eng Lead | Frontend devs | — |
| Release decisions | Product Lead | Eng Lead | QA | Stakeholders |

---

## 2. Communication Cadence & Ceremonies

### Weekly Rhythms

#### **Monday: Sprint Planning / Kickoff (9:00 AM, 30 min)**
**Participants:** Entire team

**Agenda:**
1. Review prior week's progress (blockers, wins)
2. Confirm current sprint goals
3. Identify risks / blockers for the week
4. Assign work; clarify dependencies
5. Announce any scope changes

**Output:**
- [ ] Sprint goal documented in Slack pinned message
- [ ] GitHub issues created for week's work (or updated)
- [ ] Dependencies flagged in issue tracker
- [ ] Blockers escalated to lead

**Tools:** Slack + GitHub Projects (kanban board)

---

#### **Wednesday: Mid-Week Sync (2:00 PM, 15 min)**
**Participants:** Eng Lead, QA, Frontend Devs (optional attendance for others)

**Agenda:**
1. **Traffic Light Status:** Red (blocked) / Yellow (at risk) / Green (on track)
2. **Blockers:** Anyone stuck? Who can help?
3. **PR Review Bottleneck:** Any PRs waiting >24 hrs for review?
4. **Questions:** Technical decisions needed?

**Output:**
- [ ] Blockers resolved or escalated
- [ ] Help assigned
- [ ] Decision requests escalated to Eng Lead

**Format:** 5-min async Slack thread (if no verbal meeting needed)

---

#### **Friday: Retro & Handoff (4:00 PM, 30 min)**
**Participants:** Entire team

**Agenda:**
1. **What Went Well:** 1–2 wins to celebrate
2. **What Was Hard:** 1–2 challenges; root causes
3. **What's Next:** Preview of next week
4. **Action Items:** Improve process (1–2 per retro)
5. **Blockers for Next Sprint:** Identify dependencies early

**Output:**
- [ ] Retro notes shared in Slack
- [ ] Action items assigned + due date
- [ ] Known risks for next week documented

**Tools:** Slack thread or Notion doc

---

### Monthly Reviews (Every 4 Weeks = End of Milestone)

#### **Milestone Retrospective (4 hrs)**
**Participants:** Entire team + stakeholders (if invited)

**Agenda:**
1. **Demo:** Show shipped features (2–3 live feature walkthroughs)
2. **Metrics Review:** 
   - Code coverage increase? (target +10% per milestone)
   - Bug rate? (target: 0 critical in main)
   - PR review time? (target: <1 day median)
   - Deploy frequency? (target: ≥1 deploy per week)
3. **Retrospective:**
   - Went well? Surprises? What to improve?
   - Team velocity (actual vs. estimate)?
   - Process feedback?
4. **Planning Preview:** Milestone N+1 scope & dates

**Output:**
- [ ] Demo recording shared
- [ ] Metrics dashboard updated
- [ ] Team feedback documented
- [ ] Process improvements prioritized

**Frequency:** Every 4 weeks (sync with milestone close)

---

### Async Communication Channels

| Channel | Purpose | Response SLA |
|---------|---------|---|
| **#general** | Announcements, non-technical | — |
| **#engineering** | Technical discussions, decisions | 4 hours |
| **#blockers** | Escalations needing lead action | 1 hour |
| **#pr-reviews** | Code review requests, feedback | 24 hours |
| **#random** | Off-topic, team building | — |
| **Email** | Formal decisions, records | 24 hours |
| **GitHub Issues** | Tracked work, comments, decisions | 24 hours |

**Async-First Principle:** Document decisions in GitHub / Slack threads. Meetings only for real-time discussion.

---

## 3. Work Management & Tracking

### GitHub Projects Workflow

**Setup:** 2-tier organization

```
PROJECT: "Frontend MVP – Roadmap Execution"

├── Board 1: "Milestone 1: Quality Foundation"
│   ├── Backlog (unstarted, not yet assigned)
│   ├── Ready (scoped, assigned, ready to code)
│   ├── In Progress (actively being worked)
│   ├── In Review (PR open, awaiting review)
│   ├── Done (merged, closed)
│
├── Board 2: "Milestone 2: API & State"
│   └── (same structure)
│
└── Board 3: "Backlog – Phase 2 & Future"
    └── (unscoped; reference only)
```

**Issue Labels:**

| Label | Purpose | Example |
|-------|---------|---------|
| `type:feature` | New capability | "Add Vitest setup" |
| `type:bug` | Defect, regression | "Focus trap missing in modals" |
| `type:chore` | Maintenance, refactor | "Remove console.log" |
| `type:docs` | Documentation, comments | "Write CONTRIBUTING.md" |
| `severity:critical` | Blocks release / breaks core flow | Crash in FeedPage |
| `severity:high` | Major impact but has workaround | Missing error boundary |
| `severity:medium` | Noticed, but not urgent | Missing alt text |
| `severity:low` | Polish, nice-to-have | Animation tweak |
| `milestone:M1` | Part of Milestone 1 | — |
| `milestone:M2` | Part of Milestone 2 | — |
| `area:testing` | Test-related | — |
| `area:api` | API layer | — |
| `area:components` | UI components | — |
| `blocked` | Waiting on another issue/person | PR: waiting for design review |
| `review:design` | Needs design sign-off | — |
| `review:security` | Needs security review | — |

**Issue Template (checklist):**

```markdown
## Description
[Clear 1–2 sentence summary]

## Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3 (includes testing)

## Technical Notes / Dependencies
[If complex, architectural context here]

## Estimated Effort
[ ] XS (< 4 hrs)  [ ] S (4–8 hrs)  [ ] M (1–2 days)  [ ] L (2–4 days)

## Blocks / Blocked By
- Depends on: #123
- Blocks: #456
```

---

### Sprint Planning Process

**Every Monday (Start of Sprint):**

1. **Review Backlog Priority** (Product Lead + Eng Lead, 15 min async)
   - Top 3–5 items for current sprint locked
   - Rough sizing (XS/S/M/L)

2. **Team Planning (9 AM, 30 min synchronous)**
   - Go through 5–8 items top-to-bottom
   - Assign to developer (pair if needed)
   - Clarify acceptance criteria
   - Flag dependencies & blockers
   - Add to "Ready" column

3. **Daily Accountability**
   - Each dev updates their issue daily (comment with progress or blockers)
   - Blockers raised to Eng Lead same day

**Effort Targets per Sprint (2 weeks):**
- Frontend Dev: 12–16 story points (S = 1 pt, M = 2 pts, L = 3 pts)
- QA: 8–10 pts
- Total team: 30–40 pts / sprint

---

## 4. Code Review & Quality Gates

### PR Submission Checklist

**Before submitting, author ensures:**
- [ ] Branch name matches pattern (`feature/*`, `fix/*`, `chore/*`)
- [ ] Code passes `npm run lint`
- [ ] Code passes `npm run type-check`
- [ ] New tests added; `npm run test` passes
- [ ] Coverage unchanged or improved (no drops >2%)
- [ ] Commit messages are clear, atomic (3–5 commits max)
- [ ] No `console.log()`, `debugger`, `TODO` (unless approved)
- [ ] Related issue linked: `closes #42` in PR description
- [ ] Screenshots/videos for UI changes
- [ ] Self-review: code makes sense, no silly mistakes

**PR Description Template:**

```markdown
## Summary
[One-liner: what this PR does]

## Changes
- Feature/fix #1
- Feature/fix #2
- Refactor: x → y (why?)

## Testing
- [ ] Added unit tests (X new tests)
- [ ] Added component tests (X new tests)
- [ ] Manual testing: [describe steps]
- [ ] Tested on mobile? Yes / No

## Breaking Changes?
- Yes / No (if yes, describe migration)

## Screenshots (if UI change)
[Before/After or GIF]

## Reviewers
@eng-lead @qa-team (@ people needed)

---
### Checklist
- [ ] Passes CI (lint, type, test)
- [ ] No console.log, debugger, TODOs
- [ ] Tests pass; coverage intact
- [ ] Docs updated (JSDoc, README, etc.)
```

---

### Code Review Workflow

**Submission → Approval → Merge: ~24 hours (target)**

| Stage | Timing | Owner | Criteria |
|-------|--------|-------|----------|
| **Submitted** | — | Author | PR created, CI triggered |
| **Reviewed** | < 4 hrs | Reviewer #1 | Detailed comments; approve/request changes |
| **Addressed** | < 12 hrs | Author | Reply to comments; push fixes |
| **Re-Reviewed** | < 4 hrs | Reviewer #1 (or #2) | Check fixes; approve if satisfactory |
| **Approved** | — | Reviewer #2 | Second approval (for M1+ quality work) |
| **Merged** | < 24 hrs total | Author | Squash & merge; delete branch |

**Review SLAs:**
- P0 critical fixes: 1 hour
- P1 features: 4 hours (first response)
- P2 chores: 24 hours

**Approval Rules:**
- **1 approval required** for small fixes (S, chore)
- **2 approvals required** for features (M+, type changes, API changes)
- **Design review** for UI changes (designer or lead)
- **QA review** for testing infrastructure

**Rejection Criteria (Request Changes):**
- Missing or weak tests
- Type errors / TypeScript violations
- Missing error handling
- Accessibility gap not addressed
- Breaking change without migration path
- Code style inconsistent (ignored by linter: request fix or skip)

---

## 5. Dependency Management & Milestones

### Inter-Milestone Dependencies

```
M1 (Quality)
└─→ Required by all downstream work
    ├─ Error boundaries
    ├─ Test framework
    └─ Type checking

M2 (API & State)
└─→ M3, M5 depend on this
    ├─ API service abstraction
    ├─ AppContext (global state)
    └─ Custom hooks layer

M3 (Features)
├─→ M4 (need stable code to optimize)
└─→ M5 (architecture mature)

M4 (Performance)
├─→ M6 (ship with baseline perf)
└─→ Phase 2 (foundation)

M5 (Tooling)
└─→ M6 (process ready)

M6 (Launch)
└─→ Phase 2 (baseline metrics)
```

### Handling Blockers

**When blocked (can't proceed):**

1. **Immediately flag** in Slack #blockers channel
   ```
   @eng-lead BLOCKED: PR#42 (add modal focus trap)
   Waiting on: #41 (ErrorBoundary) → @dev-name ETA?
   Impact: M1 A11y audit depends on this
   ```

2. **Eng Lead assesses** (within 1 hour):
   - Is blocker real / resolvable?
   - Can unblock with help (pair coding)?
   - Should switch to different task?
   - Need to re-scope sprint?

3. **Resolution** (same day):
   - Blocker removed (help provided, or path around it)
   - OR task moved to next sprint
   - OR blocker accepted (known risk, logged)

**Critical Blockers** (halt milestone progress):
- Escalate to Product Lead + Eng Lead
- Daily standup until resolved
- May trigger scope re-planning

---

### Handoff Between Milestones

**Day 1 of new milestone (Monday):**

1. **Milestone Close** (previous Friday):
   - All PRs merged or closed
   - Coverage/metric targets met or noted
   - Retro completed

2. **Kickoff** (Monday 9 AM):
   - Product Lead briefs team on M+1 goals (15 min)
   - Eng Lead explains architecture/approach (15 min)
   - Team plans sprint 1 of M+1 (30 min)
   - Questions answered in real-time

3. **First Sprint** (Mon–Fri):
   - Ramp-up task: everyone reads ADR-001 or related design doc (2 hrs)
   - Pair programming on architecture work (day 1–2)
   - First PR by Wed (shows understanding)

---

## 6. Risk & Issue Escalation

### Risk Register (Maintained by Eng Lead)

**Template:**

| Risk | Probability | Impact | Mitigation | Owner | Status |
|------|-----------|--------|-----------|-------|--------|
| API design takes 2 weeks (vs. 3 days est.) | Medium | High | Start design in M1; frontend mocks API upfront | Backend Lead | Active |
| No designer available M3–M4 | Low | Medium | Design work in M2; QA provides feedback in M3–M4 | Product Lead | Monitor |
| Junior dev underestimates effort | Medium | Medium | Pair programming on complex tasks; daily check-ins | Eng Lead | Monitor |

**Review Cadence:** Weekly (Wed sync); escalate to Product Lead if P1.

---

### Issue Escalation Path

```
Developer → Eng Lead → Product Lead → Stakeholders
   ↓           ↓           ↓             ↓
Can't fix?  Can't          Need scope   Need
Help me.    unblock?       decision?    visibility?
            Request help.  Escalate.    Communicate.

SLA:
Dev reports: same day
Eng Lead response: 4 hours
Product Lead decision: 24 hours
```

**Examples:**

| Scenario | Action |
|----------|--------|
| Test framework takes 1 day extra (vs. 0.5 days) | **Note in Friday retro.** Re-plan next sprint. |
| API design needs 2 weeks (vs. 3 days) | **Eng Lead escalates Tue.** Product Lead decides: delay other work, or defer API to M2.5? |
| Designer unavailable for M3 | **Product Lead informed.** Plan: use M2 for all design, or reduce scope in M3? |
| Security review finds XSS vulnerability | **Eng Lead: BLOCKER.** Fix immediately. Patch release? |

---

## 7. Progress Tracking & Visibility

### Weekly Velocity Chart

**Tracked:** Story points completed per sprint vs. estimate

```
Sprint 1 (M1): 
  Estimate: 32 pts
  Actual: 28 pts
  → Velocity: 28 pts/sprint

Sprint 2 (M1):
  Estimate: 32 pts
  Actual: 35 pts
  → Velocity: 35 pts/sprint
  
Trend: Team getting faster (growing confidence)
```

**Tool:** GitHub Projects card count or Jira burndown

---

### Milestone Health Dashboard

**Every Friday (5 min update):**

| Metric | Target | Current | Status | Notes |
|--------|--------|---------|--------|-------|
| **Coverage** | +10% from baseline | +7% | 🟡 Yellow | Catch up next sprint |
| **Critical Bugs** | 0 in main | 0 | 🟢 Green | — |
| **PR Review SLA** | <1 day median | 18 hrs | 🟢 Green | Good! |
| **Test Execution** | <5 min CI | 6 min | 🟡 Yellow | Optimize test suite |
| **On-Time Delivery** | 90% sprint goals met | 85% | 🟡 Yellow | Re-scope next sprint |
| **Team Satisfaction** | >7/10 | 8/10 | 🟢 Green | — |

**Tool:** Shared Google Sheet or Notion DB; reviewed in Fri retro

---

### Launch Checklist (M6)

**Weeks Before Launch:**

| Item | Owner | Week -4 | Week -2 | Week -1 | Launch |
|------|-------|---------|---------|---------|--------|
| Zero critical bugs in main | QA | — | Audit | Monitor | ✓ |
| Release notes written | Product | Draft | Review | Final | ✓ |
| Performance benchmarked | Dev | Test | Measure | ✓ | ✓ |
| Staging ≈ Prod | DevOps | Setup | Test | ✓ | ✓ |
| Runbook & playbooks ready | Eng Lead | Draft | Review | Final | ✓ |
| Monitoring live | DevOps | Setup | Test | ✓ | ✓ |
| Go/No-Go decision made | Product Lead | — | — | **GO** | — |

---

## 8. Collaboration Patterns

### Pair Programming (When to Use)

**Recommended For:**
- ✅ Complex architecture (M2 API layer, M5 state refactor)
- ✅ Onboarding new team member (pairing for first 2 PRs)
- ✅ Unblocking junior dev (pair for 1–2 hours, then solo)
- ✅ Code review too large (refactor: pair instead of long PR)

**Scheduling:**
- Pair: 2-hour blocks, 2–3x per week during complex work
- Driver + Navigator: switch every 20–30 min
- Use VS Code Live Share or Tuple (remote)
- Document decisions in shared notes

---

### Design Review Checkpoints

**Happens before code (async, GitHub issue):**

1. **Designer creates mocks** (Figma)
2. **Dev + Designer async feedback** (GitHub issue)
3. **Designer shares design system token** (CSS var name + value)
4. **Dev codes component** (matches design + tokens)
5. **Designer re-reviews** (before PR merge; visual parity check)

**SLA:** 2 business days per review round

---

### API Contract Negotiation (M2)

**Timeline:**
- **Week 1 of M2:** Frontend + Backend leads define contracts (OpenAPI spec or YAML)
- **Week 2:** Frontend implements mock API (MSW) + component tests
- **Week 3:** Backend implements endpoints
- **Week 4:** Integration test; verify contracts match

**Async Workflow:**
1. Frontend creates GitHub issue: "POST /api/v1/posts contract" (request/response shapes)
2. Backend lead comments with implementation notes
3. Frontend confirms mock matches contract
4. When backend ready: swap live API, tests pass = ✓

---

## 9. Communication Templates & Tools

### Daily Standup (Async Slack)

**Optional (use #engineering thread):**
```
@dev-name standup 2025-01-06

✅ Yesterday:
- Finished PR#42 (Modal focus trap) → merged
- Reviewed PR#43 (Error boundary)

🚧 Today:
- Start PR#44 (404 page)
- Help @dev-name2 unblock test setup

🚧 Blockers:
- None
```

---

### Weekly Sprint Report (Slack Pinned Message)

```
🚀 SPRINT 1 (M1) – Week of Jan 6–10

📊 STATUS: 🟢 GREEN (On Track)

✅ Completed:
- [ ] Vitest setup (PR#42)
- [ ] Remove console.log (PR#43)

🚧 In Progress (70% done):
- [ ] Error boundary component (PR#45)
- [ ] A11y audit (in progress, report due Fri)

🔴 Blockers: None

📈 Velocity: 12/15 pts (80% sprint goal)

⚠️ Risks: A11y audit may find >5 issues → plan M1 extension?

👉 Next: Design A11y fixes; prioritize for next sprint

Questions? Reply in thread.
```

---

### Bi-Weekly Metrics Email

**Sent Friday EOD to stakeholders:**

```
Subject: [Project] Week 2 Metrics – Milestone 1

📊 Key Metrics:
• Test coverage: 42% (target +10% by M1 end)
• Critical bugs: 0 ✓
• PR review SLA: 16 hrs median (target <24 hrs) ✓
• Deploy frequency: 1x this week
• Team velocity: 28 pts (vs. 32 estimate) – slight slip

🎯 On Track: Quality Foundation (testing, error handling)
⚠️ Watch: A11y audit scope (may need +1 week)

🚀 Shipping Next: PR#42, #43, #44 (testing infrastructure)

Questions? Let me know.
```

---

## 10. Handoff Documentation

### Feature Handoff Template (When work passes between people)

**Use GitHub issue comment:**

```markdown
## 🤝 Handoff: PR#123 → @new-owner

### Context
- Feature: Add modal focus trap
- Status: Code complete, needs design review
- Linked issue: #456 (M1 A11y)

### What's Done
- [x] Component logic (FocusTrap.tsx)
- [x] Unit tests (FocusTrap.test.tsx)
- [x] Applied to Modal component

### What's Needed
- [ ] Design review (compare Figma → current)
- [ ] A11y audit with screen reader
- [ ] Merge + close issue

### Key Files
- src/components/common/FocusTrap.tsx
- src/components/common/Modal.tsx (updated)

### Notes
- Used refs for focus management (more reliable than tabindex hacks)
- Tested on Chrome/Firefox
- Remaining: Safari testing (deferred to M4 if time-boxed)

### Questions?
Drop in thread. I'm available for 1-hr pair session if needed.

cc: @designer @qa-lead
```

---

### Milestone Closeout Report (End of M1, M2, etc.)

**Due: Friday of last week of milestone**

```markdown
# Milestone 1 Closeout Report

## Goal Recap
Establish testing infrastructure, remove debug code, and enable confident refactoring.

## ✅ Completed
- [x] Vitest + RTL setup (PR#42)
- [x] Utility function tests (PR#43) – 100% coverage
- [x] Component snapshot tests (PR#44) – 40 components
- [x] Error boundary (PR#45)
- [x] Remove console.log (PR#46)
- [x] A11y audit (Report attached)

## 🟡 Partial / Deferred
- [ ] Type safety audit – found 0 `any` types ✓
- [ ] CONTRIBUTING.md – deferred to M1.5 (writing in progress)

## 📊 Metrics
| Metric | Target | Actual | Status |
|--------|--------|--------|--------|
| Test coverage | 60% | 62% | ✓ |
| Critical bugs | 0 | 0 | ✓ |
| TypeScript errors | 0 | 0 | ✓ |
| PR review SLA | <1 day | 18 hrs | ✓ |

## 🎓 Learnings
1. ✅ Vitest + RTL combo is faster than expected (CI in <5 min)
2. ⚠️ A11y audit larger than expected: found 8 issues vs. est. 5
   - Mitigated: Prioritized; critical issues fixed in M1, rest in M4
3. ✅ Pair programming on Error Boundary accelerated work (+1 day)

## ⚠️ Risks for M2
- API design complexity unknown; may slip
- New backend API shape TBD (frontend waiting)

## 👉 Recommendations for M2
- Start API contract negotiation NOW (don't wait for M2 kickoff)
- Pair frontend + backend leads on design
- Mock API upfront (MSW) for testing

---
**Signed off by:** Eng Lead, Product Lead
**Date:** 2025-02-07
```

---

## 11. Onboarding a New Contributor (Mid-Roadmap)

**If someone joins during M3 or M4:**

### Week 1: Ramp-Up (40 hrs)

| Day | Activity | Duration | Owner |
|-----|----------|----------|-------|
| **Mon** | Intro call + environment setup | 2 hrs | Lead |
| **Mon PM** | Read ROADMAP.md + CONTRIBUTING.md | 1 hr | Self |
| **Tue** | Pair with Eng Lead on architecture review | 3 hrs | Lead |
| **Tue PM** | Read existing code (FeedPage, PostDetailPage) | 2 hrs | Self |
| **Wed** | Pair on first PR (small, low-risk) | 4 hrs | Peer |
| **Wed PM** | Submit first PR (XS task, e.g., add JSDoc) | — | Self |
| **Thu** | Code review feedback + revisions | 2 hrs | Peer |
| **Thu PM** | Pair on understanding test patterns | 2 hrs | QA |
| **Fri** | Submit 2nd PR (small feature); presentation in retro | 4 hrs | Self |

### Success Criteria (End of Week 1)
- [ ] 2 PRs merged (at least 1 real feature)
- [ ] Can explain architecture to someone else
- [ ] Knows how to run tests, lint, build
- [ ] Asks clarifying questions; gets help quickly

### Ongoing Support (Weeks 2–4)
- Pair 2 hrs/week (decreasing as confidence grows)
- 1:1 with lead Fri (30 min; check-in + unblock)
- Pair on any complex/risky work

---

## 12. Retrospective & Process Improvement

### Retro Format (Every Fri, 30 min)

**Keep it Fast & Actionable:**

```
What Went Well? (5 min, 1–2 items)
• Feature PR merged faster than expected
• Team helped unblock modal focus issue

What Was Hard? (5 min, 1–2 items)
• Type errors slow down review
• Waiting on designer feedback delayed 2 PRs

What Can We Improve? (5 min, 1–2 action items)
🔧 Action Item #1: Automate type checking in pre-commit hook
   Owner: Eng Lead | Due: Next sprint
🔧 Action Item #2: Async design review SLA (target 24 hrs)
   Owner: Designer | Due: Next sprint
```

**Output:** Slack message; track action items in GitHub issue (`type:process`)

---

### Monthly Metrics Review (End of Milestone)

**Analyze trends:**
- Velocity (trending up/down? why?)
- Coverage (moving toward goal? pace OK?)
- PR cycle time (faster/slower? blocker?)
- Team satisfaction (morale check)
- Process friction (what slowed us down?)

**Use for:** Adjust processes, capacity planning, risk mitigation

---

## 13. Escalation Playbook

### Scenario 1: Developer Stuck on PR (>24 hrs)

**Who:** Developer, Eng Lead  
**Trigger:** PR no movement for 24+ hours  
**Action:**
1. Dev posts in #blockers (same day)
2. Eng Lead responds within 4 hrs (pair offer? advice? reassign?)
3. Unblock via: help, alternative approach, or deferral to next sprint

---

### Scenario 2: Milestone Slipping (>20% behind)

**Who:** Eng Lead, Product Lead  
**Trigger:** Velocity <80% of sprint goal 2+ weeks in a row  
**Action:**
1. Eng Lead analyzes: are estimates too high? task complexity? blockers?
2. Options:
   - Extend milestone 1 week (delay next milestone)
   - Cut scope (defer 2–3 lower-priority items to Phase 2)
   - Add resources (unlikely, but possible)
3. Product Lead communicates change to stakeholders

---

### Scenario 3: High-Severity Bug Found in Main

**Who:** QA, Eng Lead, Product Lead  
**Trigger:** Critical bug (crash, data loss, security)  
**Action:**
1. QA flags in #blockers (CRITICAL)
2. Eng Lead assigns immediate fix (stop other work)
3. Dev submits hotfix PR (fast-tracked review: 1 hour SLA)
4. Product Lead informed (may need patch release)
5. Retro: how did it get through CI? Add test/check?

---

### Scenario 4: API Contract Changed (M2)

**Who:** Frontend, Backend, Eng Lead  
**Trigger:** Backend needs to adjust response shape  
**Action:**
1. Backend posts in #engineering (with reason)
2. Frontend lead reviews; impact assessment (how many files?)
3. Decision: accept change, postpone, or negotiate alternative
4. If accepted: update contract, update mocks + tests, schedule retesting
5. Timeline: resolve same day if possible

---

## 14. Remote & Async Optimization

### Asynchronous Rules

1. **Document everything:** Decisions, rationale, code comments (not just Slack)
2. **GitHub is source of truth:** Link Slack messages to issues/PRs
3. **Avoid "quick meetings":** Post in Slack thread; set deadline for input
4. **Pair async first:** Screen sharing, recorded videos, then pair if blocked
5. **Timezone awareness:** Announce decisions 24 hrs before assuming consensus

### Tools Used

| Tool | Purpose |
|------|---------|
| **Slack** | Quick questions, blockers, announcements |
| **GitHub** | Work tracking, design decisions, code review |
| **Google Docs** | Shared notes, design specs, decision records |
| **Figma** | Design system, component specs |
| **VS Code Live Share** | Remote pair programming |
| **Loom / Asciinema** | Recording demos, walkthroughs |

---

## 15. Success Criteria for Coordination Plan

**By end of 12 weeks, we should see:**

- ✅ **Zero communication bottlenecks:** No "I didn't know about X" complaints
- ✅ **Fast feedback loops:** PR reviews <24 hrs median; blocker resolution <4 hrs
- ✅ **High team autonomy:** Devs unblock themselves; escalations rare
- ✅ **Visible progress:** Each week shows merged features; retros highlight wins
- ✅ **Process iteration:** Process improved ≥2x per milestone based on retro feedback
- ✅ **Low rework:** PRs rarely need major revisions (suggestions, not rejections)
- ✅ **Happy team:** Retro sentiment >7/10; no burnout signals

**Measure:** Team feedback survey at M3 & M6 (simple 5-question form)

---

## Quick Reference: Weekly Schedule

```
MONDAY 9:00 AM
├─ Sprint Planning (30 min)
└─ Team learns what's due this week

WEDNESDAY 2:00 PM  
├─ Mid-Week Sync (15 min)
└─ Blockers surfaced & unblocked

FRIDAY 4:00 PM
├─ Retro (30 min)
├─ Metrics review (10 min)
└─ Team celebrates + improves process

FRIDAY EOD
└─ Metrics email sent to stakeholders
```

---

## Appendix: Decision Log Template

**File: `docs/decisions/ADR-001-state-management.md`**

```markdown
# ADR-001: State Management Strategy

**Date:** 2025-01-15  
**Status:** ACCEPTED  
**Deciders:** Eng Lead, Frontend Devs  

## Context
We need to choose a state management solution for global app state (user session, theme, notifications).
Options: React Context + useReducer, Redux, Zustand, Jotai.

## Decision
Use React Context + useReducer for global state; Zustand for future if we scale.

## Rationale
- No external dependency (Redux adds complexity)
- Sufficient for MVP (max 3–4 global stores)
- useReducer = predictable state transitions
- Team familiar with Context (React native)

## Consequences
- Positive: Less boilerplate than Redux; easier debugging
- Risk: May need refactor if >10 global stores (then migrate to Zustand)

## Follow-Up
- Measure re-render count in React DevTools (Q1)
- Retro in M3: is Context working? Any performance issues?
```

---

**End of Coordination Plan**

**Created:** Dec 31, 2025  
**For:** 12-Week Roadmap Execution (Jan 6 – Mar 28, 2025)  
**Review:** Weekly (Fri retro); Adjust as needed
