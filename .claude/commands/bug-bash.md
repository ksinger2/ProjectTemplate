---
description: Continuous bug mode — every message is a new bug run through the full /bug pipeline, one at a time, until you say "done"
argument-hint: [first bug]
---

# Bug Bash

First bug: `$ARGUMENTS` (optional).

**Pipeline mode:** the orchestrator schedules only (`Docs/Engineering/ORCHESTRATION_RULES.md` §1, rule 17). Each bug runs phases **S1–S7** of `Docs/Engineering/PIPELINE_PHASES.md` with the caps listed in `/bug` (`.claude/commands/bug.md`).

## Start

1. Create the marker: `touch .bug-bash-active` (gitignored). While it exists, the `bug-bash-mode` hook (`.claude/hooks/bug-bash-mode.mjs`) tells you to treat every owner message as a new bug, including bare screenshots and things that read like feature requests.
2. Tell the owner: "Bug-bash on. Send bugs one at a time; say done to exit."
3. If `$ARGUMENTS` is non-empty, it is bug #1.

## Loop (cap: ends when the owner says done / exit / stop / that's all)

For each bug, **one at a time**:
1. Run S1–S7 for it. Bugs arriving mid-run are queued in arrival order, not started in parallel.
2. Print the banner from PIPELINE_PHASES.md "Continuous-mode banners":
   ```
   ── BUG #<n> DONE ── TICK-### · <one-line summary> · QA: <pass/fail> · escalations: <n>
   Next: send the next bug, or say "done" to exit.
   ```
3. An escalated bug stays InProgress with its ESCALATION entry; move on to the next bug.

If the context wind-down hook fires, finish the current bug's close-out, then exit as below.

## Exit

1. Delete the marker: `rm .bug-bash-active`.
2. Print the session summary: bugs filed, fixed, escalated, still open (ticket IDs).
3. Append one `NextSteps.md` entry for the session; commit `docs: bug-bash YYYY-MM-DD`.
