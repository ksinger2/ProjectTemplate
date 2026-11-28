---
description: Build the browser-viewable HTML plan (Docs/Product/outline/index.html) and get the owner's approval; opens the visual outline gate
argument-hint: [change request]
---

# Outline — Visual Plan Gate

Argument: `$ARGUMENTS` (optional change request for an existing outline).

**Pipeline mode:** the orchestrator schedules; product-manager writes the content, frontend-engineer builds the page (`Docs/Engineering/ORCHESTRATION_RULES.md` §1, §2). Gate definition: §5 "Visual outline gate". No implementation starts until the owner approves this outline.

**Input check:** if `Docs/Product/PROJECT_BRIEF.md` is missing or `Status: Not started`, there is nothing to outline. Point the owner to `/new-project` and stop.

## Caps (rule 20)

- Each agent review loop: **3 rounds** (ORCHESTRATION_RULES §4). At cap: ESCALATION entry in `NextSteps.md` + AskUserQuestion.
- Owner revision rounds: **3**. At cap, ask the owner to approve as-is, narrow the scope, or go back to `/new-project`.

## Wave 1 — content

product-manager, with the brief's slot table and raw capture pasted in.
Manifest: `Docs/Product/outline/outline-data.md` (one-liner, segments, feature cards, screens, non-goals, risks).

## Wave 2 — page

frontend-engineer, with `outline-data.md` and the token sections of `Docs/Design/DESIGN_GUIDELINES.md` pasted in.
Manifest: `Docs/Product/outline/index.html`, `Docs/Product/outline/outline.css`.
Requirements (from its agent file): self-contained and offline, the project's real tokens, WCAG AA, verified at 375 and 1440 px with screenshots. It holds the heavy-job slot (browser) and closes it when done.

## Wave 3 — review (read-only, parallel)

- product-manager: page vs `outline-data.md` and the brief.
- design-lead: visual verdict (tokens, accessibility, cohesion).

Findings use the §4 format and verdict. Fixes go back to the owning writer (Wave 1 or 2 file). Loop to `Approved — no remaining feedback` from both.

## Owner gate

1. Give the owner the path `Docs/Product/outline/index.html` and a 5-line summary. Ask: approve, or list changes.
2. Changes → rerun the affected wave(s) with the change list pasted in, then Wave 3, then ask again.
3. On approval, the orchestrator appends a row to the brief's `## Decisions made from this brief`: `| YYYY-MM-DD | Outline approved (Docs/Product/outline/index.html) | <slots> | NextSteps.md |`. `/build` checks for this row.
4. Append a `NextSteps.md` entry; commit `docs: approved outline`.
5. Next: `/plan-feature <feature>`.
