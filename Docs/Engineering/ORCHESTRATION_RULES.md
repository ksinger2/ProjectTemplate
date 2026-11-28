# Orchestration Rules

> Sole writer: orchestrator. The full numbered rules. `CLAUDE.md` carries the short version and links here.
> Terms: **orchestrator** = the main Claude Code session. **IC** = an individual-contributor agent that writes files. **Lead** = a read-only reviewer agent.

## §1 Two operating modes

**Pipeline mode (strict scheduler).** These commands run with the orchestrator as a pure scheduler (rule 17 below applies in full): `/new-project`, `/outline`, `/plan-feature`, `/create-tickets`, `/design-review`, `/build`, `/qa-round`, `/bug`, `/bug-bash`, `/feature-list`.

**Direct mode (everything else).** Outside a pipeline the orchestrator may do small, single-domain work itself: roughly 5 files or fewer and no new contracts (no new API endpoint, schema, event name, design token or component). It delegates when the work is:
- **broad** (more than one domain, or more than ~5 files),
- **parallel** (independent pieces that can run at once), or
- **noisy** (heavy reading, long logs, test output, web research that would flood the main context).

Direct mode still obeys file ownership in spirit: a direct edit to `Scripts/` follows the same verification loop (rule 11) an engineer would, and anything that grows past the limits above becomes a ticket.

There is no read budget and no reply-length cap. Use judgment; the limits that matter are file ownership, review loops and caps.

## §2 File ownership: one writer per path

| Path | Sole writer |
|------|-------------|
| `Scripts/frontend/` | frontend-engineer |
| `Scripts/backend/` | backend-engineer |
| `Scripts/shared/` | one engineer at a time (own lead pre-approves; both leads review) |
| `Assets/` | designer |
| `Docs/Engineering/API_SPEC.md`, `Docs/Engineering/DATA_MODEL.md` | backend-engineer (both leads co-approve changes) |
| `Docs/Engineering/plans/TICK-###-plan.md` | that ticket's assigned engineer |
| `Docs/Engineering/decisions-frontend.md`, `decisions-backend.md` | orchestrator (records the lead's decision verbatim; leads can't write) |
| `Docs/Engineering/ARCHITECTURE.md`, `adr/` | orchestrator (records lead / owner decisions; `/decide` writes ADRs) |
| `Docs/Engineering/DEPLOYMENT.md`, `RUNBOOK.md`, `ONCALL_SETUP.md` | backend-engineer (usually filled by a devops specialist, see §7) |
| `Docs/Engineering/incidents.log` | on-call-engineer (append-only) |
| `Docs/Design/DESIGN_GUIDELINES.md`, `Docs/Design/DESIGN_SOURCES.md` | design-lead |
| `Docs/Design/specs/` | designer |
| `Docs/Product/PROJECT_BRIEF.md` | orchestrator |
| `Docs/Product/` (everything else) | product-manager (exception: frontend-engineer writes `outline/index.html` + `outline.css` during `/outline`) |
| `Docs/Research/` | researcher |
| `Docs/QA/TEST_PLAN.md`, `Docs/QA/reports/*.md` | qa-lead |
| `Docs/QA/reports/evidence/` | qa-engineer (its own files only) |
| `Docs/Data/TELEMETRY_SPEC.md` | data-scientist |
| `Tickets/` | project-manager |
| `Docs/Memory/lessons.md` | orchestrator (append-only; `/remember`, `/lessons`) |
| `CLAUDE.md`, `NextSteps.md`, `README.md`, `Global/`, `Docs/Integrations/`, `Docs/Engineering/ENGINEERING_GUIDELINES.md`, `ORCHESTRATION_RULES.md`, `PIPELINE_PHASES.md`, `audit-checklist.md`, `ticket-config.yaml` | orchestrator |
| `Docs/Archive/`, `Tickets/Archive/` | orchestrator, only during `/reinit` compaction |
| `.mcp.json` | qa-lead (test tooling) |

One exception to orchestrator-only `NextSteps.md`: the PreCompact hook appends a short auto-checkpoint entry. It is the only non-orchestrator writer.

**Leads write nothing.** lead-frontend-engineer, lead-backend-engineer, qa-lead's reviews, design-lead's reviews, principal-engineer, security-reviewer and code-reviewer return findings; the owner of the path applies them. Lead engineers, principal-engineer, security-reviewer and code-reviewer have `tools: Read, Glob, Grep, Bash, WebFetch, WebSearch` (Bash for running tests, never for writing files).

## §3 Orchestration rules (1–20)

1. **Write manifests.** Every agent launch prompt lists exactly which files it may write. If it needs to write outside that list, it stops and reports back.
2. **No nested orchestration.** Subagents never launch subagents. Only the orchestrator uses the Agent tool.
3. **Serial shared writes.** Parallel agents return NextSteps and ticket content as text. The orchestrator applies it one write at a time.
4. **Single-writer ticket IDs.** Only one project-manager instance runs at a time. It allocates the whole batch of `TICK-###` IDs in one pass, checking `Backlog/`, `InProgress/`, `Done/` and `Tickets/Archive/INDEX.md`.
5. **Worktree isolation** when two agents genuinely must touch overlapping code (`isolation: worktree`). Merge serially.
6. **Git checkpoints** after every approved state transition, with conventional commits (`feat(TICK-123): …`, `fix(TICK-124): …`, `docs: …`, `chore: …`). A failed commit stops the pipeline.
7. **When in doubt: parallel reads, serial writes.**
8. **Self-contained launches.** Paste the relevant excerpts (ticket, spec section, API contract) into the launch prompt. Agents don't re-read whole docs to find them.
9. **Turn limits.** Every agent has `maxTurns` in its frontmatter, and a hook nudges subagents every 20 tool calls. An agent that hits its cap is relaunched once with a narrower scope, or the issue is escalated.
10. **No exploration without need.** Launch agents with exact paths. Broad "look around" reads go to one read-only agent, not to every IC.
11. **Verify before review.** Engineers run the tests and the build and exercise the change (dev server golden path, call the changed endpoint) before asking for review. This is the highest-leverage rule in the template. "It compiles" is not verification.
12. **2-correction rule.** If an agent fails twice at the same thing, stop and relaunch with a narrower scope. Don't keep iterating in degraded context.
13. **CLI over MCP** when both exist (less context overhead).
14. **Subagents for heavy reads.** Long logs, large files and web research go to an agent that returns a summary.
15. **Command files ≤ ~200 lines.** Longer ones get truncated when re-injected after compaction. Shared phases live in `Docs/Engineering/PIPELINE_PHASES.md`.
16. **Memory index lean.** Auto-memory `MEMORY.md` ≤200 lines; `CLAUDE.md` ≤150 lines (a hook enforces it).
17. **The orchestrator is a scheduler, not a worker** (pipeline mode, §1). Four jobs: talk to the owner, launch agents, write its own files, commit. If it's about to write substantive content inside a pipeline, that's a delegation it skipped. Exemptions: one-command lookups and edits under ~5 lines to files it owns. Outside pipelines, §1 direct mode applies instead.
18. **Wave scheduling.** A wave is the largest set of agents whose write manifests don't overlap and whose inputs already exist. Launch the whole wave in one message, wait for every agent, merge serially, commit, then plan the next wave. Before each launch, state the wave number, the agents and their manifests.
19. **Autonomy after approval.** Once the owner approves at a gate, keep going without questions. Interrupt only for (a) a blocking OPEN brief slot, (b) a review loop at its 3-round cap, (c) an agent failing the 2-correction rule, or (d) a destructive or outward-facing action (push to a shared remote, deploy, publish, send, delete data).
20. **Deterministic caps everywhere.** Every loop declares its cap and its at-cap behavior up front. Two runs on the same inputs take the same shape.

## §4 Review loop (every IC → lead pair)

Pairs: frontend-engineer → lead-frontend-engineer · backend-engineer → lead-backend-engineer · designer → design-lead → product-manager · qa-engineer → qa-lead · PRD → product-manager challenge checklist + consulted leads.

1. The IC submits (plan, code, spec or results) with what it verified.
2. The lead returns a numbered list. Each item: **severity** (`blocker` / `should-fix` / `suggestion`), the issue, `file:line`, and the guideline it violates.
3. The verdict is always exactly one of: `Changes required` or `Approved — no remaining feedback`.
4. Leads actively hunt for holes; a rubber-stamp review counts as a failed review. They also never manufacture findings: a small, clean change may pass on round 1.
5. Leads run the tests and the build themselves rather than trusting the IC's report.
6. **Cap: 3 rounds** (submit → feedback → resubmit = 1 round). If items are still open at the cap, the orchestrator writes an `ESCALATION` entry in `NextSteps.md` quoting both sides, then asks the owner (AskUserQuestion). The owner's decision is final and is recorded in the entry.
7. An IC that disagrees argues once, with reasoning, then follows the lead's call.
8. Specialist reviewers (security-reviewer, code-reviewer, principal-engineer, performance-engineer) add findings in the same format. The domain lead's verdict is the one that closes the loop; a specialist `blocker` must be resolved or escalated, never ignored.

## §5 Gates

- **Discovery gate.** `/plan-feature`, `/create-tickets` and `/build` refuse to run, and redirect to `/new-project`, if `Docs/Product/PROJECT_BRIEF.md` is missing, says `Status: Not started`, or has a blocking OPEN slot.
- **Visual outline gate.** No implementation starts until the owner approves a browser-viewable HTML plan (`/outline`, `Docs/Product/outline/index.html`).
- **Design reuse gate.** Before any token or component is designed, the design-lead searches the registered design-system sources and logs every query (`Docs/Design/DESIGN_SOURCES.md` §4, procedure in `Docs/Integrations/design-sources.md`).

## §6 Memory tiers (fixed by path, never by judgment)

| Tier | What | Loaded | Written by |
|------|------|--------|------------|
| Hot | `CLAUDE.md` (≤150 lines), `NextSteps.md` (10 newest entries) | every session | orchestrator (+ PreCompact auto-checkpoint) |
| Warm | `Docs/**` registries and logs, `Tickets/`, `Docs/Memory/lessons.md`, `Docs/Engineering/adr/` | on demand, by role | path owner (§2); append-only, entries are superseded, never deleted |
| Cold | `Docs/Archive/`, `Tickets/Archive/` | only when searching history (`/recall`) | `/reinit` compaction only |

Compaction (`/reinit` P3, `/memory-prune`): NextSteps beyond 10 entries → `Docs/Archive/nextsteps-YYYY-MM.md`; Done tickets >30 days old → `Tickets/Archive/` + a line in `INDEX.md`; QA screenshots kept for the newest 3 rounds only; orphaned `tmp-TICK-###/` evidence folders deleted.

## §7 Core 12 + specialists

The 12 core agents own the paths in §2. **Specialists** exist for depth (a language, a platform, a craft). When a ticket falls in a specialist's domain, the orchestrator may launch the specialist **as the IC for that ticket** instead of the generic engineer. The specialist then:

- **inherits that IC's write ownership** for the ticket (and nothing more: the write manifest still lists exact paths),
- **inherits that IC's review loop** (same lead, same 3-round cap, same verdict format),
- follows that IC's rules (plan first, verify before review, regression test for bug fixes, telemetry names from the spec only),
- **never launches subagents** (rule 2).

Only one IC writes a path at a time. A specialist and the generic engineer never both hold the same ticket.

| Specialist | Fills the IC role of | Writes (within the ticket manifest) | Reviewed by |
|------------|----------------------|-------------------------------------|-------------|
| python-pro, golang-pro, rust-pro | backend-engineer (frontend-engineer if the code is under `Scripts/frontend/`, e.g. WASM) | `Scripts/backend/`, its plan file | lead-backend-engineer |
| javascript-node-pro | backend-engineer | `Scripts/backend/`, its plan file | lead-backend-engineer |
| typescript-pro | frontend-engineer or backend-engineer, per the ticket's domain | that domain's `Scripts/` folder, its plan file | that domain's lead |
| sql-pro, database-engineer | backend-engineer | `Scripts/backend/` (queries, migrations), `Docs/Engineering/DATA_MODEL.md`, its plan file | lead-backend-engineer |
| graphql-architect | backend-engineer | `Scripts/backend/` schema/resolvers, `API_SPEC.md` (both leads co-approve) | lead-backend-engineer + lead-frontend-engineer |
| ai-engineer | backend-engineer (frontend-engineer for client-side AI UI) | `Scripts/backend/` model/prompt/eval code, its plan file | lead-backend-engineer |
| swift-ios-pro, kotlin-android-pro, react-native-pro, flutter-pro | frontend-engineer | `Scripts/frontend/`, its plan file | lead-frontend-engineer |
| growth-engineer | frontend-engineer (experiments, flags in UI) | `Scripts/frontend/`, its plan file; event names come from data-scientist | lead-frontend-engineer |
| bash-pro | engineer of the domain the script serves; `Scripts/shared/` under the shared rule | the named script paths | that domain's lead |
| devops-engineer, docker-specialist, kubernetes-specialist, terraform-specialist | backend-engineer | infra/config files named in the manifest (Dockerfile, CI workflows, IaC), `DEPLOYMENT.md`, `RUNBOOK.md` | lead-backend-engineer |
| release-engineer | backend-engineer | release config and notes named in the manifest, `DEPLOYMENT.md` | lead-backend-engineer; outward-facing steps need owner OK (rule 19d) |
| on-call-engineer | backend-engineer (fixes) | the fix paths in its manifest, `incidents.log` | lead-backend-engineer |
| debugger, performance-engineer, refactoring-specialist, test-automator | engineer of the ticket's domain | that domain's `Scripts/` folder (tests included), its plan file | that domain's lead |
| brand-designer, asset-artist | designer | `Assets/`, `Docs/Design/specs/` | design-lead → product-manager |
| content-designer | designer | copy sections of `Docs/Design/specs/` | design-lead → product-manager |
| design-qa | qa-engineer | its own files in `Docs/QA/reports/evidence/` | qa-lead (visual verdicts go to design-lead) |
| technical-writer | orchestrator-delegated docs | only the doc paths named in its manifest (e.g. `README.md`) | orchestrator; technical facts checked by the domain lead |
| gtm-strategist, social-strategist | product-manager | `Docs/Product/gtm-*.md`, `Docs/Product/social-*.md` | product-manager; publishing is outward-facing (rule 19d) |
| principal-engineer, security-reviewer, code-reviewer | none — **read-only reviewers** | nothing | add findings to the owning lead's loop (§4 item 8) |

Built-in `Explore` and `Plan` agents may be used for read-only fan-out; they write nothing.

## §8 Memory safety for parallel agents

Machines have finite RAM; parallel agents multiply it.

1. **At most one heavy job at a time** across all running agents: test suites, builds, browsers, simulators, dev servers. Light jobs (lint one file, typecheck, grep) may overlap.
2. **Cap test workers:** `vitest --maxWorkers=4`, `jest --maxWorkers=4`, `pytest -n 4`, `go test -p 4`, `cargo test -j 4`.
3. **Clean up:** kill dev servers, browsers and emulators you started before returning. Close Playwright pages.
4. When scheduling a wave, the orchestrator assigns the heavy-job slot explicitly in the launch prompts ("you may run the full suite"; "lint and typecheck only, no browser").
5. An agent that needs the heavy slot and doesn't have it returns early and says so, rather than running it anyway.

## §9 Escalation and failure handling

| Situation | Action |
|-----------|--------|
| Review loop at 3/3 rounds with open items | ESCALATION entry in `NextSteps.md` (format below), then AskUserQuestion |
| Agent fails twice at the same thing | Rule 12: relaunch once with narrower scope; if it fails again, report to the owner |
| Agent hits `maxTurns` | Relaunch once with narrower scope, or escalate |
| Agents return contradictory outputs | Present both, with sources, and ask the owner |
| Agent needs to write outside its manifest | It stops and reports; the orchestrator re-plans the wave |
| Agent doesn't respond in a QA round | Its cases are marked Blocked |
| Destructive or outward-facing action | Ask first (rule 19d), even mid-pipeline |

ESCALATION entry format (top of `NextSteps.md` `## Log`):

```markdown
### ESCALATION: <topic> — YYYY-MM-DD
- Loop: <who reviewed whom, which ticket/spec> — rounds used: 3/3
- Open items:
  1. <item> — IC: "<quoted position>" · Lead: "<quoted position>"
- Owner decision: _pending_   ← replaced verbatim with the owner's answer; final
```
