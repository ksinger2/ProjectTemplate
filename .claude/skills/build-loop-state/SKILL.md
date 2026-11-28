---
name: build-loop-state
description: Use when running or resuming /build, /bug, /bug-bash or /feature-list loops, to keep build-loop state consistent across waves, review rounds and compaction.
user-invocable: false
---

# Build Loop State

Conventions for the state of the build pipelines (`/build`, `/bug`, `/bug-bash`, `/feature-list`). Phase details live in `Docs/Engineering/PIPELINE_PHASES.md`; this skill covers where state lives and the invariants that keep a resumed loop honest.

## Where state lives (no separate state file)

| State | Location | Writer |
|---|---|---|
| Ticket status | the folder: `Tickets/Backlog/` → `InProgress/` → `Done/` | project-manager |
| Plan, progress, review rounds used | `Docs/Engineering/plans/TICK-###-plan.md` (`## Progress` section) | that ticket's engineer |
| QA results | `Docs/QA/reports/qa-round-YYYY-MM-DD-r<N>.md` | qa-lead |
| Session handoff, escalations | `NextSteps.md` | orchestrator (+ PreCompact auto-checkpoint) |
| Bug-bash mode on/off | `.bug-bash-active` marker | `/bug-bash` |

To resume after `/clear` or compaction: read `NextSteps.md` (newest entry), list `Tickets/InProgress/`, and open each in-progress ticket's plan file. Nothing else is authoritative.

## Invariants

1. **Folder = status.** A ticket is in exactly one of Backlog / InProgress / Done. Only the project-manager moves it.
2. **Progress is append-only.** Each wave or review round appends a dated line to the plan's `## Progress`: what changed, what was verified (command + result), the round count (`review round 2/3`).
3. **Round counts never reset** mid-ticket. A relaunch after a 2-correction failure continues the count.
4. **Done means verified.** A ticket moves to Done only after the lead's "Approved — no remaining feedback" AND the QA evidence exists.
5. **One heavy job at a time** (tests, builds, browsers), workers capped at 4.

## Caps and at-cap behaviour

| Loop | Cap | At cap |
|---|---|---|
| IC ↔ lead review | 3 rounds | ESCALATION entry in `NextSteps.md`, ask the owner |
| Same failure by one agent | 2 attempts | restart with narrower scope, or escalate |
| `/bug` fix cycles | 2 | escalate with both attempts summarised |
| PM sign-off denials (bug-bash / feature-list) | 2 | escalate |
| Agent turns | its `maxTurns` | relaunch once narrower, or escalate |

## Progress detection

A wave made progress if a ticket advanced a folder, a review round closed with fewer open items, or failing tests decreased. Two waves in a row with no progress → stop and report to the owner with the blocking items.
