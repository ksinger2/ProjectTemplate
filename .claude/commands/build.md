---
description: Build tickets from Tickets/Backlog/ in waves — lead triage, plan, build, verify, review to zero feedback, commit
argument-hint: [TICK-### ... | next]
---

# Build

Tickets: `$ARGUMENTS`. Default `next` = every Backlog ticket whose dependencies are Done.

**Pipeline mode:** the orchestrator schedules only (`Docs/Engineering/ORCHESTRATION_RULES.md` §1, rule 17). Per-ticket steps are phases S3 and S4 of `Docs/Engineering/PIPELINE_PHASES.md`; follow them exactly.

## Gates (refuse if either fails)

1. **Discovery** (ORCHESTRATION_RULES §5): read `Docs/Product/PROJECT_BRIEF.md`. Refuse and redirect to `/new-project` if it is missing, says `Status: Not started`, or any slot row is tagged `OPEN (blocking: yes — …)`.
2. **Visual outline**: the brief's `## Decisions made from this brief` must contain an `Outline approved` row. If not, refuse and redirect to `/outline`.

Also skip (and report) any ticket whose dependencies aren't Done, or that is design-affected without an approved `Docs/Design/specs/` spec (run `/design-review` first).

## Caps (rule 20)

- Plan review and code review: **3 rounds each** (ORCHESTRATION_RULES §4). At cap: ESCALATION entry in `NextSteps.md` + AskUserQuestion; the ticket waits, other tickets continue.
- Agent failures: 2-correction rule (rule 12); `maxTurns` → relaunch once narrower (rule 9).
- Waves: continue until no selected ticket is ready. Each ticket is attempted once per invocation.

## Wave loop

For each wave:
1. **Plan the wave**: tickets with non-overlapping write manifests and existing inputs (rule 18). Overlapping code → `isolation: worktree`, merged serially (rule 5). Assign the heavy-job slot to exactly one agent (§8).
2. **State** the wave number, agents and manifests before launching.
3. **S3 triage**: the domain lead names the IC (core engineer or specialist, §7), files in scope and the XS fast-path decision. project-manager moves the ticket to InProgress.
4. **S4**: IC writes `Docs/Engineering/plans/TICK-###-plan.md` → lead approves → IC builds within its manifest → IC verifies (tests, build, golden path) → lead code review to `Approved — no remaining feedback`. Specialist reviewers (security-reviewer, code-reviewer, performance-engineer) join only when the ticket touches their domain.
5. **Merge serially**, commit `feat(TICK-###): …` per ticket. A failed commit stops the pipeline.
6. project-manager records the approvals in each ticket. Tickets whose exit criteria include QA cases stay InProgress until `/qa-round`; others move to Done once evidence is in.

## Close

1. Kill dev servers and browsers started during the run.
2. Append one `NextSteps.md` entry: tickets built, tickets waiting on QA, escalations, skipped tickets and why.
3. Report to the owner what was built and what was and wasn't verified. Next: `/qa-round`.
