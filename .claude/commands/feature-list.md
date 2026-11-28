---
description: Continuous feature mode — take a list of features and run each through PRD, tickets, design, build, QA and sign-off, one at a time
argument-hint: [feature; feature; ...]
---

# Feature List

Features: `$ARGUMENTS` (separated by `;` or newlines; if empty, ask the owner for the list or take them one message at a time).

**Pipeline mode:** the orchestrator schedules only (`Docs/Engineering/ORCHESTRATION_RULES.md` §1, rule 17). Steps come from the pipeline commands and `Docs/Engineering/PIPELINE_PHASES.md`; this file only sequences them.

## Gates (once, before item 1)

Discovery gate and visual outline gate exactly as in `/build` (`.claude/commands/build.md`). If either fails, refuse and redirect.

## Caps (rule 20)

- Items run **one at a time**, in list order. The loop ends after the last item or when the owner says done.
- Per item: every cap of the steps it runs (PRD review 3 rounds, design loops 3 rounds, plan/code review 3 rounds, 2 QA rounds, 2 PM denials, 2-correction rule).
- An item that hits a cap gets its ESCALATION entry and AskUserQuestion; the owner may answer or park it, and the loop moves on.

## Per item

1. **PRD**: the `/plan-feature` waves (consults → product-manager → lead review).
2. **Tickets**: the `/create-tickets` wave (project-manager + coverage check).
3. **Design** (S2): `/design-review` for each design-spec ticket.
4. **Build** (S3–S4): the `/build` wave loop over this item's tickets.
5. **QA** (S5): one `/qa-round` scoped to this item's tickets.
6. **Sign-off and close-out** (S6–S7): `Feature accepted`, tickets to Done, commit, `NextSteps.md` entry.
7. Print the banner from PIPELINE_PHASES.md "Continuous-mode banners":
   ```
   ── FEATURE #<n> DONE ── TICK-### · <one-line summary> · QA: <pass/fail> · escalations: <n>
   Next: send the next feature, or say "done" to exit.
   ```

Autonomy (rule 19): after the gates pass, don't stop between items except for the interrupts rule 19 allows.

## Exit

Print the session summary: items handled, tickets closed, escalations, anything left InProgress.
