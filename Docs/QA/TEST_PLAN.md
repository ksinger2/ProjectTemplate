# Test Plan

> Sole writer: qa-lead. Cases are derived from intent (PRD + design spec + telemetry spec), never from what the code happens to do.

## §1 Tooling

Filled by qa-lead at setup (`/new-project` P6) from brief Q5/Q17. Every command must run headless and be repeatable.

| Layer | Tool | Command | Notes |
|-------|------|---------|-------|
| Build check | TBD | TBD | must pass before any QA round |
| Unit | TBD | TBD | cap workers: `--maxWorkers=4` / `-n 4` |
| Integration / API | TBD | TBD | |
| Web e2e / visual | Playwright MCP (`.mcp.json`) | — | screenshots at 375 and 1440px |
| iOS | simulator MCP (if Q5 needs it) | — | see `Docs/Integrations/mcp-setup.md` |
| Android | emulator MCP (if Q5 needs it) | — | |
| Accessibility | TBD (e.g. axe via Playwright) | — | WCAG 2.2 AA |
| Performance | TBD (e.g. Lighthouse CLI) | — | budget in ENGINEERING_GUIDELINES §9 |

Only one heavy job at a time (browser, simulator, full suite): see `ORCHESTRATION_RULES.md` §8.

## §2 Test case format

```markdown
### TC-### <short name>
- Source: prd-<name> R#.# | spec-<name> state "<state>" | TELEMETRY <event_name> | bug TICK-###
- Type: unit | integration | e2e | visual
- Priority: P0 | P1 | P2
- Preconditions: <state of the app and data>
- Steps:
  1. …
- Expected: <observable result; for visual, the spec section; for telemetry, the event + properties>
- Status: Not run | Pass | Fail | Blocked (reason)
- Assigned to: qa-engineer-<n> (round r<N>)
```

Coverage rule: every PRD sub-item, every edge case, every design state and every telemetry trigger has at least one case.

## §3 Round process

1. qa-lead confirms tooling works (build check green).
2. qa-lead writes any missing cases **before** execution, and selects the round's cases.
3. Each case is assigned to **exactly one** qa-engineer. Assignments are final before anyone runs.
4. qa-engineers run in parallel (only one holds the heavy-job slot at a time, or each gets a distinct device). A non-responding engineer's cases are marked Blocked.
5. Results: Pass / Fail / Blocked, with evidence. A feature that works but doesn't match the spec, or fires the wrong event, is a **Fail**. Ambiguous cases are **Blocked**, not interpreted.
6. qa-lead writes the report: `Docs/QA/reports/qa-round-YYYY-MM-DD-r<N>.md` (pass rate, failures with TC IDs, blockers, off-script anomalies, releasable yes/no).
7. product-manager files bug tickets for every Fail in one pass.

Evidence naming (enforced by the protect-paths hook):
- Round evidence: `Docs/QA/reports/evidence/qa-round-YYYY-MM-DD-r<N>-TC-###-step<M>.png`
- Bug-fix evidence: `Docs/QA/reports/evidence/tmp-TICK-###/…` (temporary; deleted at bug close-out)

## §4 Regression policy

- The **P0 suite** runs before every release.
- Every bug fix adds a permanent regression case.
- A previously passing case that now fails is a **P0** bug.
- Screenshots are kept for the newest 3 rounds; older ones are deleted by `/reinit` compaction.
- `tmp-TICK-###/` folders are deleted at bug close-out (`PIPELINE_PHASES.md` close-out).

## §5 Case registry

| TC | Name | Source | Type | Priority | Last status | Last round |
|----|------|--------|------|----------|-------------|------------|
