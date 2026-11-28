---
description: Turn a feature idea into an approved PRD (Docs/Product/prd-<name>.md) with consults, telemetry and the PM challenge checklist
argument-hint: <feature description>
---

# Plan Feature — PRD

Feature: `$ARGUMENTS` (ask once if empty; quote the owner's words verbatim, they become the PRD's User Brief).

**Pipeline mode:** the orchestrator schedules only (`Docs/Engineering/ORCHESTRATION_RULES.md` §1, rule 17). PRD format and challenge checklist: `Docs/Product/PRODUCT_PRINCIPLES.md` §2–§3.

## Discovery gate (ORCHESTRATION_RULES §5)

Read `Docs/Product/PROJECT_BRIEF.md`. Refuse and redirect to `/new-project` if it is missing, says `Status: Not started`, or any slot row is tagged `OPEN (blocking: yes — …)`.

## Caps (rule 20)

- PRD review loop: **3 rounds** (ORCHESTRATION_RULES §4). At cap: ESCALATION entry in `NextSteps.md` + AskUserQuestion.
- Agent failures: 2-correction rule (rule 12).

## Wave 1 — consults (by trigger, not by habit; parallel)

Launch only those whose trigger fires; record skipped ones with the reason:

| Agent | Trigger | Manifest |
|---|---|---|
| researcher | the feature rests on unverified user/market assumptions | `Docs/Research/research-<topic>.md` |
| design-lead | anything user-facing | none (return text) |
| lead-frontend-engineer / lead-backend-engineer | only the touched domain(s) | none (return text) |
| data-scientist | new metrics or events | `Docs/Data/TELEMETRY_SPEC.md` |

## Wave 2 — PRD

product-manager, with the feature text, the relevant brief slots and every Wave 1 return pasted in.
Manifest: `Docs/Product/prd-<name>.md`. It runs the §3 challenge checklist and lists the results.

## Wave 3 — review

The consulted leads review the PRD (read-only, parallel), §4 format and verdict. product-manager applies fixes. Loop to `Approved — no remaining feedback` from every consulted lead; product-manager then sets `Status: Approved`. A PRD with a blocking Open Question is never approved: ask the owner (one AskUserQuestion round), then continue.

## Close

1. Append a `NextSteps.md` entry; commit `docs: prd-<name>`.
2. Show the owner: goals, requirement topics, success metrics, open questions, consults skipped.
3. Next: `/create-tickets prd-<name>`.
