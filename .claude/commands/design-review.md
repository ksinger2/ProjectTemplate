---
description: Produce or revise a design spec (Docs/Design/specs/spec-<name>.md) through the reuse gate, design-lead review and PM review
argument-hint: <spec-name | TICK-###>
---

# Design Review — Spec Pipeline

Target: `$ARGUMENTS` (a spec name or a design-spec ticket; ask once if empty).

**Pipeline mode:** the orchestrator schedules only (`Docs/Engineering/ORCHESTRATION_RULES.md` §1, rule 17). Spec format and review flow: `Docs/Design/DESIGN_GUIDELINES.md` §3–§4. This is the spec-level pipeline; for a review of rendered screens use `/designreview`.

## Caps (rule 20)

- design-lead review: **3 rounds**. product-manager review: **3 rounds** (DESIGN_GUIDELINES §4).
- At either cap: ESCALATION entry in `NextSteps.md` quoting both sides + AskUserQuestion.
- Agent failures: 2-correction rule (rule 12).

## Inputs

The source PRD (`Docs/Product/prd-<name>.md`) section(s), and the ticket if given. If a ticket is given, project-manager moves it Backlog → InProgress with a dated History line (manifest: that ticket file).

## Wave 1 — reuse gate (ORCHESTRATION_RULES §5)

Only if the spec may need a token or component not yet registered.
design-lead searches the registered design-system sources and logs every query.
Manifest: `Docs/Design/DESIGN_SOURCES.md` (and `Docs/Design/DESIGN_GUIDELINES.md` if it registers something). Procedure: `Docs/Integrations/design-sources.md`.

## Wave 2 — spec

designer (or brand-designer / content-designer / asset-artist when the work is in their domain, §7), with the PRD excerpt and the registered components pasted in.
Manifest: `Docs/Design/specs/spec-<name>.md` (plus `Assets/` paths if named). Registered components only; every state.

## Wave 3 — review loops (serial)

1. design-lead reviews (read-only return, §4 format and verdict). designer applies fixes. Loop to `Approved — no remaining feedback`.
2. product-manager reviews against the PRD (`Docs/Product/PRODUCT_PRINCIPLES.md` §4). designer applies fixes; design-lead re-checks only the changed sections. Loop to `Approved — no remaining feedback`.

## Close

1. Commit `docs: spec-<name>`.
2. If a ticket was given, project-manager moves it to Done once both approvals are recorded in it.
3. Append a `NextSteps.md` entry; report the spec path, approvals and any escalation to the owner.
