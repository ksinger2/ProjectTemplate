# Tickets

> Sole writer: project-manager. One markdown file per ticket. **The folder a ticket is in is its status.**

## Flow

```
Backlog/  →  InProgress/  →  Done/  →  Archive/ (after 30 days, /reinit compaction only)
```

- Only the project-manager moves tickets, and it appends a dated History line on every move.
- A ticket moves to Done only after the project-manager checks the evidence (lead approval recorded, QA passing, exit criteria checked), never on an agent's say-so.
- QA failures become `bug` tickets.

## IDs: single writer

- Format `TICK-###` (zero-padded, three digits minimum). File name `TICK-###.md` exactly; the protect-paths hook denies anything else in `Backlog/`, `InProgress/`, `Done/`.
- Only **one** project-manager instance runs at a time. It allocates the whole batch of IDs in one pass, taking the next number after the highest ID found in `Backlog/`, `InProgress/`, `Done/` and `Archive/INDEX.md`.
- IDs are never reused.

## Template

```markdown
# TICK-###: <Title>

- Type: feature | bug | chore
- Priority: P0 | P1 | P2
- Assignee: <core agent or specialist, ORCHESTRATION_RULES §7>
- Reviewer: <lead>
- Source: prd-<name> R#.#, R#.# | bug report YYYY-MM-DD | spec-<name>
- Depends on: TICK-### (or none)
- External IDs: <tracker IDs written back by /publish-tickets, or none>

## Description
<What and why, with the relevant PRD / spec excerpts pasted in.>

## Exit Criteria
- [ ] <criterion from the PRD>
- [ ] <criterion from the PRD>
- [ ] Plan approved by <lead> (Docs/Engineering/plans/TICK-###-plan.md)
- [ ] Code approved by <lead>: "Approved — no remaining feedback"
- [ ] Tests added and passing (regression test for bugs)
- [ ] Telemetry fires as specified in TELEMETRY_SPEC (or n/a)
- [ ] QA cases passing (TC-###)

## Notes

## History
- YYYY-MM-DD: created in Backlog by project-manager
```

## Sizing

One ticket = one agent, one session. Split it if:
- it has more than 6 exit criteria, or
- it spans frontend and backend (the API/contract ticket goes first, the UI ticket depends on it).

Design-spec tickets come before the build tickets that need them. QA and telemetry tickets are included in every feature breakdown.
