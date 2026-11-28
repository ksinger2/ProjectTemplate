---
description: Run a QA round on built tickets — cases, real-browser execution with screenshots, visual verdict, report, bug tickets, PM sign-off (max 2 rounds)
argument-hint: [TICK-### ... | prd-name]
---

# QA Round

Scope: `$ARGUMENTS`. Default = every InProgress ticket waiting on QA.

**Pipeline mode:** the orchestrator schedules only (`Docs/Engineering/ORCHESTRATION_RULES.md` §1, rule 17). Round process and evidence naming: `Docs/QA/TEST_PLAN.md` §3–§4. Phases: S5–S7 of `Docs/Engineering/PIPELINE_PHASES.md`.

## Caps (rule 20)

- **2 QA rounds per `/qa-round`.** At cap, remaining failures stay as open bug tickets and the report says `releasable: no`.
- Fix loops inside a round: the S4 caps (3 review rounds, 2-correction rule).
- PM sign-off: **2 denials → escalate** (S6).
- Heavy-job slot: one qa-engineer at a time, or each on a distinct device (§8).

## Round N (N = 1, 2)

1. **Cases**: qa-lead confirms tooling (build check green), writes any missing `TC-###` cases before execution and assigns each case to exactly one qa-engineer. Manifest: `Docs/QA/TEST_PLAN.md`.
2. **Execute** (parallel): qa-engineers (design-qa for visual cases) drive the app via MCP and save evidence as `Docs/QA/reports/evidence/qa-round-YYYY-MM-DD-r<N>-TC-###-step<M>.png`. Manifest: their own evidence files only. Non-responding engineer → its cases are Blocked.
3. **Visual polish gate** (UI scope, `Docs/Design/DESIGN_GUIDELINES.md` §4.5): design-lead gives a verdict per screen from the screenshots; accessibility check; performance budget. Read-only return.
4. **Report**: qa-lead writes `Docs/QA/reports/qa-round-YYYY-MM-DD-r<N>.md` (pass rate, failures with TC IDs, blockers, anomalies, releasable yes/no).
5. **Failures**: product-manager triages every Fail in one pass (requirement violated, design-affected or code-only); project-manager files them as `bug` tickets (manifest: new `Tickets/Backlog/TICK-###.md`). A previously passing case that fails is P0.
6. If N = 1 and there are failures: fix them via S3–S4 (as in `/build`), then run round 2 on the failed cases plus the P0 suite. Otherwise stop.

Kill browsers, simulators and dev servers after each round.

## Sign-off and close (S6–S7)

1. product-manager (and designer, if design-affected) review evidence against the PRD and spec: `Feature accepted` or a numbered list.
2. project-manager closes passing tickets (InProgress → Done) after checking evidence.
3. Commit `test: qa round YYYY-MM-DD`; append a `NextSteps.md` entry with the `QA round(s)` line.
4. Report to the owner: pass rate per round, tickets closed, bugs filed, escalations, releasable yes/no.
