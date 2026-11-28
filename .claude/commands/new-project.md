---
description: Start a project — capture the owner's brain dump, have agents fill the brief slots, ask only what's blocking, confirm, then fill CLAUDE.md placeholders
argument-hint: <project name>
---

# New Project — Discovery

Project name: `$ARGUMENTS` (ask once if empty).

**Pipeline mode:** the orchestrator is a pure scheduler (`Docs/Engineering/ORCHESTRATION_RULES.md` §1, rule 17). Agents distill the slots; the orchestrator writes only the files it owns (`Docs/Product/PROJECT_BRIEF.md`, `CLAUDE.md`, `NextSteps.md`) by merging what agents return. Brief format, tags and question budget: `Docs/Product/PROJECT_BRIEF.md` (read it first).

If the brief already says `Status: Complete`, stop and ask the owner whether to redo discovery.

## Caps (stated up front, rule 20)

- Question rounds: **max 3**, each **≤4 questions** (AskUserQuestion). Only Q1, Q2, Q5, Q9 and slots an agent flags as blocking for this project may be asked.
- Confirmation pass: **exactly once**.
- Agent failures: 2-correction rule (rule 12).

## P1 Raw capture

1. Ask the owner for a free-form brain dump: what it is, who it's for, anything they already know. Voice-style rambling is fine.
2. Paste it **verbatim** into `## Raw capture`. Never edit it afterwards.
3. Set `Status: Draft`.

## P2 Agents fill slots (one wave)

State the wave, agents and manifests first. Launch in one message, each with the raw capture pasted in and its slot rows (Slot table, `Default` column, tag rules):

| Agent | Slots |
|---|---|
| product-manager | Q1, Q2, Q3, Q4 |
| lead-frontend-engineer | Q5, Q6, Q7 |
| lead-backend-engineer | Q8–Q12 |
| design-lead | Q13, Q13b, Q14 |
| data-scientist | Q15, Q16 |
| qa-lead | Q17 |

Write manifest for every agent: **none** (return text only). Each returns, per slot: tag (`ANSWERED` / `INFERRED` / `DEFAULT` / `OPEN (blocking: yes|no — owner: <agent>)`), value, supporting quote, and any slot it considers blocking for this specific project. The lead engineers also return a recommended stack plus dev / test / build commands.

The orchestrator merges the returns into the slot table serially and lists every `OPEN` slot in `## Open slots`.

## P3 Question rounds (max 3)

While a blocking `OPEN` slot remains and rounds < 3:
1. Ask ≤4 questions, blocking slots first, in plain language.
2. Record answers as `ANSWERED` with the owner's words quoted. If an answer changes another domain's slots, relaunch only that slot's owner agent (no write manifest).

At the cap with blocking slots still open: leave `Status: Draft`, keep them in `## Open slots`, tell the owner the discovery gate stays closed and what would close it. Stop.

## P4 Confirmation pass (once)

Show the owner every `INFERRED` slot in one table (slot, value, supporting quote). Record each correction in `## Confirmation pass` and update the slot row. Non-blocking `OPEN` slots stay listed; they don't hold the gate.

## P5 Complete

1. No blocking `OPEN` slot left → set `Status: Complete`.
2. Fill every `{{…}}` placeholder in `CLAUDE.md`: project name, one-sentence description (from Q1/Q2), stack and run / test / build commands (the leads' recommendation, recorded as a row in the brief's `## Decisions made from this brief`). Keep it ≤150 lines.
3. Launch product-manager to fill `Docs/Product/PRODUCT_PRINCIPLES.md` §1 from the brief (manifest: that file only).
4. Append a `NextSteps.md` entry; commit `docs: project brief for <name>`.
5. Tell the owner the brief is complete and that `/outline` is next.
