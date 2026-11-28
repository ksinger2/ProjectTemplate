# NextSteps

Session handoff log. Newest entry at the top of `## Log`. Append-only; only the orchestrator writes here (plus the PreCompact hook's short auto-checkpoint). `/reinit` keeps the 10 newest entries and moves older ones to `Docs/Archive/nextsteps-YYYY-MM.md`.

<!--
Entry format:

### <agent-name> — YYYY-MM-DD

- Changed: files, tickets, decisions
- New requirements / notable: what the team must know next session
- Open / at risk: unfinished work, concerns
- Next up: (optional)
- QA round(s): (optional)

Escalation format:

### ESCALATION: <topic> — YYYY-MM-DD

- Loop: <who reviewed whom, which ticket/spec> — rounds used: 3/3
- Open items: numbered, each with both sides' positions quoted
- Owner decision: _pending_ (replaced verbatim; final)
-->

## Log

### orchestrator — 2026-10-22

- Changed: added the 11 pipeline commands the README/CLAUDE.md promised (/new-project, /outline, /plan-feature, /create-tickets, /design-review, /build, /qa-round, /bug, /bug-bash, /feature-list, /list-commands); /reinit now reads the new layout. `protect-paths` now also guards Read and denies any Bash command naming a secret file; `node`, `python3`, `npx` no longer pre-approved.
- Open / at risk: /decide, /remember, /lessons, /recall, /memory-prune are referenced in ORCHESTRATION_RULES.md but don't exist. autobuild.md, plan.md, setup.md still mention removed files (HardRules.md, Features.md).

### orchestrator — template

- Changed: fresh project from the agent-team template. Nothing built yet.
- New requirements / notable: `Docs/Product/PROJECT_BRIEF.md` is `Status: Not started`, so the discovery gate is closed.
- Open / at risk: none.
- Next up: `/new-project <name>`.
