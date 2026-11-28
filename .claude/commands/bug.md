---
description: Fix one bug end to end — PM analysis and ticket, design pass if needed, lead triage, plan with regression test, review, QA with screenshots, PM sign-off, close-out
argument-hint: <what's wrong>
---

# Bug

Report: `$ARGUMENTS` (a description, screenshot or voice note; may be empty if the owner is about to describe it).

**Pipeline mode:** the orchestrator schedules only (`Docs/Engineering/ORCHESTRATION_RULES.md` §1, rule 17). Run phases **S1–S7** of `Docs/Engineering/PIPELINE_PHASES.md` in order, exactly as written there. State each wave's number, agents and manifests before launching.

## Caps (rule 20)

- Intake: **1** question round, only for what's missing (S1).
- Design loops (if design-affected): **3 rounds** each (S2).
- Plan and code review: **3 rounds** each (S4). **2 fix cycles** total for this bug (S4.6).
- PM sign-off: **2 denials → escalate** (S6).
- At any cap: ESCALATION entry in `NextSteps.md` + AskUserQuestion.

## Phase summary (details in PIPELINE_PHASES.md)

| Phase | Who | Writes |
|---|---|---|
| S1 analysis + ticket | product-manager, project-manager | PRD requirement if missing; `Tickets/Backlog/TICK-###.md` |
| S2 design (design-affected only) | designer → design-lead → product-manager | `Docs/Design/specs/spec-<name>.md` |
| S3 triage | domain lead(s), project-manager | ticket → InProgress |
| S4 plan → build → verify → review | IC (core or specialist, §7) ↔ lead | plan file with a regression test that fails today; code in the IC's `Scripts/` folder |
| S5 QA | qa-lead, qa-engineer | permanent regression case; `Docs/QA/reports/evidence/tmp-TICK-###/` |
| S6 sign-off | product-manager (+ designer) | verdict only |
| S7 close-out | orchestrator, project-manager | commit, delete `tmp-TICK-###/`, ticket → Done, `NextSteps.md` |

Pushing is outward-facing: only if the owner has authorized it for this pipeline (rule 19d).

## Report

What changed, ticket ID, what was and wasn't verified, anything still open.
