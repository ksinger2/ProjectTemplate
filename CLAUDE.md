# {{PROJECT_NAME}}

{{One sentence: what this is and who it's for. Filled from Docs/Product/PROJECT_BRIEF.md by /new-project.}}

- **Stack:** {{e.g. React + TypeScript frontend, FastAPI backend, Postgres}} (brief Q4/Q5)
- **Run:** `{{dev command}}` · **Test:** `{{test command}}` · **Build:** `{{build command}}`
- **Brief:** `Docs/Product/PROJECT_BRIEF.md` · **Board:** `Tickets/` · **Handoff log:** `NextSteps.md`

These are rules only. Detail lives in `Docs/`; read it on demand, not every session.

## 1. How the team works

The main session is the **orchestrator**. It talks to the owner, launches agents, writes its own files, and commits. Specialist subagents do the work. Full rules: `Docs/Engineering/ORCHESTRATION_RULES.md`.

**Pipeline mode (strict scheduler).** Inside `/new-project`, `/outline`, `/plan-feature`, `/create-tickets`, `/design-review`, `/build`, `/qa-round`, `/bug`, `/bug-bash`, `/feature-list` the orchestrator does no substantive work itself. Exemptions: one-command lookups and edits under ~5 lines to files it owns.

**Outside a pipeline.** Do small, single-domain work directly (about 5 files or fewer, no new contracts such as API shapes, schemas, or design tokens). Delegate when the work is broad, parallel, or noisy (big searches, logs, test runs). Don't spawn an agent for what one command or one Read answers.

**Agent rules (every launch):**
1. **Write manifest.** The launch prompt lists exactly which files the agent may write. Anything else → stop and report back.
2. **Self-contained.** Paste the excerpts it needs and give exact paths. No open-ended exploration.
3. **No nesting.** Subagents never launch subagents.
4. **Waves.** Launch every agent whose manifests don't overlap and whose inputs exist in one message. Merge their returned NextSteps/ticket content serially, commit, then plan the next wave. State wave number, agents, and manifests first.
5. **Parallel reads, serial writes.** Overlapping code → separate git worktrees, merged one at a time.
6. **2-correction rule.** An agent that fails twice at the same thing is restarted with a narrower scope or escalated, not nudged a third time.
7. **Turn caps.** Every agent has `maxTurns`; a hook nudges subagents every 20 tool calls. At the cap: relaunch once, narrower, or escalate.
8. **Autonomy after approval.** Once the owner approves a gate, keep going. Interrupt only for: a blocking OPEN brief slot, a review loop at its cap, a 2-correction failure, or a destructive or outward-facing action.
9. **Deterministic caps.** Every loop states its cap and its at-cap behaviour up front.
10. **Memory safety.** At most one agent runs heavy jobs (test suites, builds, browsers) at a time. Cap workers (`--maxWorkers=4`, `pytest -n 4`). Kill dev servers and browsers when done.
11. **CLI over MCP** when both exist.

## 2. The team

Agent files are in `.claude/agents/`; their descriptions say when to use each one.

**Core 12:** product-manager, project-manager, researcher, design-lead, designer, lead-frontend-engineer, frontend-engineer, lead-backend-engineer, backend-engineer, qa-lead, qa-engineer, data-scientist.

**Specialists** (product/design, platform, language and craft: python-pro, typescript-pro, security-reviewer, database-engineer, and the rest). When a ticket is in a specialist's domain, the orchestrator launches it **as the IC** for that ticket, for example python-pro as the backend engineer on a Python ticket. It inherits that IC's write ownership and review loop. Mapping table: `Docs/Engineering/ORCHESTRATION_RULES.md`.

Leads (lead-frontend-engineer, lead-backend-engineer, design-lead, qa-lead), principal-engineer, security-reviewer and code-reviewer are **read-only**. They review and return feedback; they never edit.

## 3. File ownership (one writer per path)

| Path | Sole writer |
|---|---|
| `Scripts/frontend/` | frontend-engineer |
| `Scripts/backend/` | backend-engineer |
| `Scripts/shared/` | one engineer at a time; own lead pre-approves, both leads review |
| `Assets/` | designer |
| `Docs/Engineering/API_SPEC.md` | backend-engineer (both leads co-approve) |
| `Docs/Engineering/plans/TICK-###-plan.md` | that ticket's engineer |
| `Docs/Engineering/decisions-*.md` | orchestrator (records the lead's decision verbatim) |
| `Docs/Design/DESIGN_GUIDELINES.md`, `DESIGN_SOURCES.md` | design-lead |
| `Docs/Design/specs/` | designer |
| `Docs/Product/PROJECT_BRIEF.md` | orchestrator |
| `Docs/Product/` (rest) | product-manager (frontend-engineer writes `outline/` during `/outline`) |
| `Docs/Research/` | researcher |
| `Docs/QA/TEST_PLAN.md`, `Docs/QA/reports/*.md` | qa-lead |
| `Docs/QA/reports/evidence/` | qa-engineer (own files only) |
| `Docs/Data/TELEMETRY_SPEC.md` | data-scientist |
| `Tickets/` | project-manager (one instance at a time; allocates TICK IDs in batches) |
| `CLAUDE.md`, `NextSteps.md`, `README.md`, `Global/`, `Docs/Integrations/`, `Docs/Memory/`, `Docs/Engineering/adr/`, `ticket-config.yaml` | orchestrator |
| `Docs/Archive/`, `Tickets/Archive/` | orchestrator, only during `/reinit` compaction |

Nothing else goes in the repo root except the stack's config files. Tickets are `Tickets/{Backlog,InProgress,Done}/TICK-###.md`; the folder is the status.

## 4. Review loop (every IC → lead pair)

- The IC **verifies first**: runs tests and the build and exercises the change before asking for review. This is the highest-leverage rule.
- The lead returns a numbered list (severity blocker / should-fix / suggestion, issue, file:line, guideline violated) and exactly one verdict: **"Changes required"** or **"Approved — no remaining feedback"**.
- Leads hunt for holes and re-run the tests themselves. A rubber stamp is a failed review; manufactured findings are too. A small clean change can pass in round 1.
- **Cap: 3 rounds.** Still open → ESCALATION entry in `NextSteps.md` quoting both sides, then ask the owner. Their decision is final and recorded.
- An IC that disagrees argues once, with reasoning, then follows the lead.

## 5. Gates

- **Discovery:** `/plan-feature`, `/create-tickets`, `/build` refuse and redirect to `/new-project` if `PROJECT_BRIEF.md` is missing, `Status: Not started`, or has a blocking OPEN slot.
- **Visual outline:** no implementation until the owner approves the HTML plan from `/outline`.
- **Design reuse:** before designing any token or component, the design-lead searches the existing system and logs every query (`Docs/Design/DESIGN_SOURCES.md`).

## 6. Memory tiers (fixed by path)

- **Hot (every session):** this file (≤150 lines, hook-enforced) and `NextSteps.md`, newest 10 entries, imported below.
- **Warm (on demand):** registries and logs in `Docs/` and `Tickets/`, including `Docs/Memory/lessons.md`. Append-only; supersede, never delete.
- **Cold:** `Docs/Archive/`, `Tickets/Archive/`. Written only by `/reinit` compaction.
- `NextSteps.md` writers: the orchestrator, plus the PreCompact hook's short auto-checkpoint. Nobody else.

## 7. Working standards

- **Verify before claiming done.** Run the proving command, read the output, show the evidence. If you couldn't verify it, say so. Skill: `verification-before-completion`.
- **Plan before building** anything non-trivial: what changes, which files, what could break. Engineer plans go in `Docs/Engineering/plans/`.
- **Reuse first.** Check existing code, components and utilities. No over-engineering, no "while I'm here" refactors.
- **Commits:** conventional, after every approved state transition (`feat(TICK-123): …`, `docs: …`). Never force-push, never `reset --hard`.
- **Replies to the owner:** lead with the answer, bullets over paragraphs, full findings for audits and reviews (no truncation).
- **Secrets:** never read or write `.env*` or `secrets/`; hooks and `permissions.deny` block it.

## 8. Enforcement (hooks in `.claude/hooks/`, Node, wired in `.claude/settings.json`)

`protect-paths` (secrets on Read/Edit/Write and any Bash command that names one; cold storage, ticket and evidence names; Bash best effort) · `guard-bash` (sudo, force-push, `reset --hard`, `clean -f`, `rm -rf /`) · `check-claude-md` (150-line cap) · `auto-format` · `turn-checkpoint` · `context-winddown` · `bug-bash-mode` · `precompact`. Hooks cover common paths, not every possible one: the rules above still apply when a hook can't see the write.

## 9. Where things are

- Commands: run `/list-commands` (generated from frontmatter; don't hand-maintain lists).
- Engineering: `Docs/Engineering/ENGINEERING_GUIDELINES.md`, `ORCHESTRATION_RULES.md`, `PIPELINE_PHASES.md`, `audit-checklist.md`, `adr/`.
- Product/design/QA/data: `Docs/Product/PRODUCT_PRINCIPLES.md`, `Docs/Design/DESIGN_GUIDELINES.md`, `Docs/QA/TEST_PLAN.md`, `Docs/Data/TELEMETRY_SPEC.md`.
- Browser checks: `chrome-cdp` skill or the Playwright MCP (`.mcp.json`).

## Handoff log (hot tier)

@NextSteps.md
