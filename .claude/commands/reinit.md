---
description: Session start — reload hot-tier context (CLAUDE.md, NextSteps.md), brief status and ticket board, then run memory-tier compaction
argument-hint: [no-compact]
---

# Re-initialize Project Context

Argument: `$ARGUMENTS`. `no-compact` skips P3.

Direct mode (not a pipeline, `Docs/Engineering/ORCHESTRATION_RULES.md` §1): the orchestrator does this itself. No agent launches. Memory tiers and compaction rules: ORCHESTRATION_RULES §6.

## P1 Hot tier

- `CLAUDE.md` (rules) and `NextSteps.md` (handoff log, imported by `CLAUDE.md`) are already loaded. Re-read `NextSteps.md` only if it changed this session. Note any `ESCALATION` entry whose `Owner decision` is still `_pending_`.

## P2 Project state

Brief status, blocking open slots and outline approval:
!`grep -n -e '^Status:' -e 'OPEN (blocking: yes —' -e 'Outline approved' Docs/Product/PROJECT_BRIEF.md`

Ticket board (the folder is the status):
!`ls -1 Tickets/Backlog Tickets/InProgress Tickets/Done`

Recent commits and working tree:
!`git log --oneline -10`
!`git status --short`

Warm tier (`Docs/`, `Tickets/`, `Docs/Memory/lessons.md`, `adr/`) is read on demand only, when the next task needs it.

## P3 Compaction (ORCHESTRATION_RULES §6)

The only time anything is written to cold storage (`Docs/Archive/`, `Tickets/Archive/`); the protect-paths hook will ask before each write. Each step is deterministic:

1. **NextSteps**: if `## Log` has more than 10 entries (`### ` headings, ignoring the format example in the HTML comment), move every entry beyond the newest 10, unchanged, to `Docs/Archive/nextsteps-YYYY-MM.md` (month of the move; append if it exists). Never move an ESCALATION with a pending owner decision.
2. **Done tickets**: a ticket in `Tickets/Done/` whose History line for the move to Done is more than 30 days old moves to `Tickets/Archive/`, and one line is appended to `Tickets/Archive/INDEX.md` in its stated format.
3. **QA screenshots**: keep `Docs/QA/reports/evidence/qa-round-*` files for the newest 3 rounds (by date and `r<N>`); delete older ones. Reports (`qa-round-*.md`) stay.
4. **Orphaned evidence**: delete `Docs/QA/reports/evidence/tmp-TICK-###/` folders whose ticket is not in `Tickets/InProgress/`.

Nothing to compact → say so and skip. Anything moved or deleted → commit `chore: reinit compaction`.

## P4 Summary to the owner

1. Brief status, outline approved yes/no, gates open or closed.
2. Board: counts per folder; InProgress tickets and what each waits on.
3. Pending escalations.
4. What compaction moved or deleted (counts).
5. The recommended next command (e.g. `/new-project`, `/outline`, `/build`, `/qa-round`) and any blocker to resolve first.
