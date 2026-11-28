# Shared Pipeline Phases

> Sole writer: orchestrator. Referenced by `/bug`, `/bug-bash` and `/feature-list` so those command files stay under 200 lines. Rules and caps come from `ORCHESTRATION_RULES.md`; this file is the step-by-step.
> Every phase below runs in pipeline mode (strict scheduler). Before each wave, state the wave number, agents and write manifests.

## Phase index

| Phase | Name | Used by |
|-------|------|---------|
| S1 | PM analysis + ticket | bug, bug-bash |
| S2 | Design pass (only if design-affected) | bug, bug-bash, feature-list |
| S3 | Lead triage + assignment | bug, bug-bash, feature-list |
| S4 | Plan → build → verify → review loop | bug, bug-bash, feature-list |
| S5 | QA with screenshots | bug, bug-bash, feature-list |
| S6 | PM sign-off | bug, bug-bash, feature-list |
| S7 | Close-out | bug, bug-bash, feature-list |

## S1 PM analysis + ticket

1. Intake: observed / expected / where / repro steps. Ask the owner only for what's missing (one question round).
2. product-manager returns: which requirement the bug violates (if none exists, it writes the requirement into the PRD first), what must change, and a deterministic verdict:
   - `design-affected` if any visible output, copy, layout, state or flow changes;
   - `code-only` otherwise.
3. project-manager creates `Tickets/Backlog/TICK-###.md` (Type: bug; Priority P0 if it breaks a core flow or is a regression). Returns the ID.

## S2 Design pass (only if `design-affected`)

1. designer updates the spec (`Docs/Design/specs/spec-<name>.md`), registered components only (`DESIGN_SOURCES.md` §3 or §5).
2. design-lead review → product-manager review; each loop 3-round cap (`DESIGN_GUIDELINES.md` §4).
3. At cap: ESCALATION entry + AskUserQuestion.

## S3 Lead triage + assignment

1. The domain lead (or both, for cross-domain work) states: root-cause hypothesis, which IC (core engineer or specialist, `ORCHESTRATION_RULES.md` §7), files in scope, and whether the XS fast-path applies (one file, no new contract / component / schema).
2. Cross-domain work is split: the API/contract ticket goes first.
3. project-manager moves the ticket Backlog → InProgress with a dated History line.
4. The orchestrator assigns the heavy-job slot (`ORCHESTRATION_RULES.md` §8).

## S4 Plan → build → verify → review

1. **Plan** in `Docs/Engineering/plans/TICK-###-plan.md`: approach, files, data/state changes, edge cases, test plan. **Bug plans include a regression test that fails today.**
2. Lead reviews the plan (≤3 rounds). No code before `Approved — no remaining feedback`. Commit: `docs(TICK-###): plan`.
   - XS fast-path: plan and code go to the lead in one review pass.
3. **Build** within the write manifest.
4. **Verify** (`ENGINEERING_GUIDELINES.md` §7): tests, build, lint, golden path, changed endpoints. Report what was and wasn't verified.
5. **Code review** loop to `Approved — no remaining feedback` (≤3 rounds). Lead runs tests and build itself.
6. 2-correction rule: two failed attempts at the same fix → stop, relaunch narrower once, then escalate. `/bug` caps at **2 fix cycles** total.
7. Commit: `fix(TICK-###): …` or `feat(TICK-###): …`. A failed commit stops the pipeline.

## S5 QA with screenshots

1. qa-lead writes or updates the case(s): for a bug, a **permanent regression case**; for a feature, cases per `TEST_PLAN.md` §2 coverage rule.
2. qa-engineer drives the app via MCP (Playwright / simulator) and saves evidence:
   - bug: `Docs/QA/reports/evidence/tmp-TICK-###/step<M>.png` (temporary);
   - feature round: `Docs/QA/reports/evidence/qa-round-YYYY-MM-DD-r<N>-TC-###-step<M>.png`.
3. UI scope: design-lead gives a visual verdict per screen; accessibility check; performance budget.
4. Feature rounds: qa-lead writes `Docs/QA/reports/qa-round-YYYY-MM-DD-r<N>.md`. ≤2 QA rounds; failures become bug tickets (product-manager, one pass).
5. Kill browsers, simulators and dev servers when done.

## S6 PM sign-off

1. product-manager (and designer, if design-affected) review the evidence against the requirement and spec.
2. Verdict: `Fix confirmed` / `Feature accepted`, or a numbered list of what's wrong.
3. **2 PM denials → escalate**: ESCALATION entry in `NextSteps.md` + AskUserQuestion.

## S7 Close-out (strict order)

1. Commit any remaining approved changes; push only if the owner has authorized pushing for this pipeline (`ORCHESTRATION_RULES.md` rule 19d).
2. Delete `Docs/QA/reports/evidence/tmp-TICK-###/` (bugs only).
3. project-manager closes the ticket (InProgress → Done) after checking evidence: lead approval recorded, QA passing, exit criteria checked.
4. Orchestrator appends a `NextSteps.md` entry.
5. Report to the owner: what changed, ticket ID, what was verified, anything still open.

## Continuous-mode banners

After each item in `/bug-bash` or `/feature-list`, print:

```
── <BUG|FEATURE> #<n> DONE ── TICK-### · <one-line summary> · QA: <pass/fail> · escalations: <n>
Next: send the next <bug|feature>, or say "done" to exit.
```

On exit, print a session summary: items handled, tickets closed, escalations, anything left InProgress.
