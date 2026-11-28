---
description: Break an approved PRD into TICK-### tickets in Tickets/Backlog/ with an R# coverage table and proposed waves
argument-hint: <prd-name>
---

# Create Tickets

PRD: `Docs/Product/$ARGUMENTS.md` (accept with or without the `prd-` prefix; ask once if empty).

**Pipeline mode:** the orchestrator schedules only (`Docs/Engineering/ORCHESTRATION_RULES.md` §1, rule 17). Ticket template, ID rules and sizing: `Tickets/README.md`.

## Discovery gate (ORCHESTRATION_RULES §5)

Read `Docs/Product/PROJECT_BRIEF.md`. Refuse and redirect to `/new-project` if it is missing, says `Status: Not started`, or any slot row is tagged `OPEN (blocking: yes — …)`.

Also refuse if the PRD is missing or not `Status: Approved`; redirect to `/plan-feature`.

## Caps (rule 20)

- One project-manager instance at a time (rule 4).
- Coverage fix attempts: **2** (rule 12). Still gaps after the second → report to the owner.

## Wave 1 — tickets

project-manager, with the full PRD, any `Docs/Design/specs/` names, the relevant `Docs/Data/TELEMETRY_SPEC.md` events and the specialist table (ORCHESTRATION_RULES §7) pasted in.
Manifest: new files `Tickets/Backlog/TICK-###.md` only.

It must, per `Tickets/README.md` and its agent file:
- allocate the whole batch of IDs in one pass (Backlog, InProgress, Done, `Tickets/Archive/INDEX.md`);
- give each ticket one assignee (core agent or specialist), one lead reviewer, R#s covered, dependencies, exit criteria;
- order API/contract tickets before UI, design-spec tickets before builds, include QA and telemetry tickets;
- return an **R# → TICK-### coverage table** and a proposed wave plan with each agent's write manifest.

## Check

The orchestrator compares the coverage table with the PRD's R#.# list (one-command lookup). Any uncovered R#, duplicate ID or two-assignee ticket → relaunch project-manager with the defects listed (cap above).

## Close

1. Append a `NextSteps.md` entry (tickets created, wave plan); commit `docs: tickets for prd-<name>`.
2. Show the owner the coverage table and wave plan.
3. Next: `/design-review` for design-spec tickets, then `/build`.
