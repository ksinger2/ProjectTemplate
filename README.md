# Agent-Team Project Template for Claude Code

A Claude Code project template that runs a small simulated product team through a gated, file-based workflow:

**idea → brief → visual outline → PRD → tickets → design → build → QA → ship**

The main session is an orchestrator. Twelve core subagents (product, project, research, design, frontend, backend, QA, data) do the work, with specialists (language experts, security, database, devops, and more) slotting in as the engineer or designer for tickets in their domain. Every path has exactly one writer, every IC's work is reviewed by a lead until "Approved — no remaining feedback", and every loop has a hard cap.

## Quick start

1. Copy or clone this template into a new folder, then `git init` if needed.
2. Open it in Claude Code (`claude`).
3. Run `/new-project <name>`. It fills `Docs/Product/PROJECT_BRIEF.md`, replaces the `{{…}}` placeholders in `CLAUDE.md`, and records the stack.
4. Then `/outline` → `/plan-feature` → `/create-tickets` → `/design-review` (for design-spec tickets) → `/build` → `/qa-round`. Use `/bug` for single bugs, `/bug-bash` or `/feature-list` for continuous runs, and `/reinit` at the start of each session.
5. Run `/list-commands` for the full, always-current list.

Optional: `Global/sync-global-commands.sh [--dry-run|--force]` copies the commands to `~/.claude/commands/` so they work everywhere.

## Requirements

- Claude Code (current release) and **Node.js 20+** (hooks are Node `.mjs`, no `jq` needed; `chrome-cdp` needs Node 22+).
- Optional: formatters on PATH (prettier in the project, ruff/black, gofmt, rustfmt) for the auto-format hook.
- `npx` for the Playwright MCP server in `.mcp.json`.

## Layout

| Path | What |
|---|---|
| `CLAUDE.md` | Rules only (≤150 lines, enforced). Imports `NextSteps.md`. |
| `NextSteps.md` | Session handoff log, newest 10 entries |
| `Docs/` | Product, Design, Engineering, QA, Data, Research, Integrations, Memory, Archive |
| `Tickets/` | `Backlog/` → `InProgress/` → `Done/`, plus `Archive/`. One `TICK-###.md` per ticket |
| `Scripts/` | `frontend/`, `backend/`, `shared/` code |
| `Assets/` | Images, fonts, icons |
| `Global/` | Files reused across every project made from the template |
| `.claude/agents/` | Core team + specialists |
| `.claude/commands/` | Slash commands |
| `.claude/skills/` | On-demand skills (`<name>/SKILL.md`) |
| `.claude/hooks/` | Enforcement hooks, wired in `.claude/settings.json` |

## What the hooks enforce

| Hook | Event | Does |
|---|---|---|
| `protect-paths` | PreToolUse (Read/Edit/Write/Bash) | Denies secrets (including Bash commands that name them) and badly named tickets/evidence; asks before writes to cold storage. Bash coverage is best effort (redirects, `tee`, `cp`/`mv` targets). |
| `guard-bash` | PreToolUse (Bash) | Denies `sudo`, force-push to protected branches, `git reset --hard`, `git clean -f`, `rm -rf /`; asks on other risky git commands |
| `check-claude-md` | PostToolUse | Blocks when `CLAUDE.md` exceeds 150 lines |
| `auto-format` | PostToolUse | Formats edited source files (`$FORMAT_CMD` overrides) |
| `turn-checkpoint` | PostToolUse (subagents) | Nudges every 20 tool calls |
| `context-winddown` | PostToolUse (main) | Once, near the context limit: checkpoint and hand off. Tune `CONTEXT_WINDDOWN_BYTES` |
| `bug-bash-mode` | UserPromptSubmit | While `.bug-bash-active` exists, treats every message as a bug |
| `precompact` | PreCompact | Appends a short auto-checkpoint to `NextSteps.md` |

Secrets: `protect-paths` denies Read/Edit/Write on `.env*` (not `.env.example`), `secrets/` and key files, and denies any Bash command that names one (`cat .env`, `node -e "…readFileSync('.env')…"`, `source .env`). `permissions.deny` backs this up for Read/Edit. `node`, `python3` and `npx` are not pre-approved, so arbitrary scripts still ask first. A path assembled at runtime can slip past the hook, so keep real secrets out of the repo. Test a hook with `echo '{"tool_name":"Bash","tool_input":{"command":"sudo ls"}}' | node .claude/hooks/guard-bash.mjs`.

## Third-party design skills (added 2026-10-22)

Copied as-is into `.claude/skills/` from their official repos. To update one, copy the folder again from its source.

| Skill folder | Source | License |
|---|---|---|
| `taste-skill` (anti-slop art direction) | github.com/Leonxlnx/taste-skill | MIT |
| `impeccable` (slop patterns, design commands) | github.com/pbakaus/impeccable | Apache-2.0. Its `scripts/impeccable` downloads a checksum-verified engine binary from the repo's GitHub releases on first use |
| `gsap-*` (8 skills) | github.com/greensock/gsap-skills | MIT |
| `playwright-cli` | github.com/microsoft/playwright-cli | Apache-2.0. Needs `npm i -g @playwright/cli` |
| `designlang` (copy a site's design system) | github.com/Manavarya09/design-extract | MIT. Runs `npx designlang <url>` |
| `transitions-*` (3 skills) | github.com/Jakubantalik/transitions.dev | Transitions.dev License: free to use, don't republish as a motion pack |

## CI

`.github/workflows/ci.yml` **fails until configured**. Fill in the stack jobs, then set the repository variable `CI_CONFIGURED=true`. It runs with `permissions: contents: read`.

## Contributing

See `.github/CONTRIBUTING.md`.

## Template history

- **2026-10 rebuild:** core-12 team plus specialists, `Docs/` and `Tickets/` layout, pipeline commands, Node hooks (replacing a `CLAUDE_FILE_PATH` hook that never fired), skills moved to `<name>/SKILL.md` so they load, scoped orchestrator rules (no read caps), `HardRules.md` folded into `CLAUDE.md`, `.claudeignore` replaced by `permissions.deny`.
- **2026-03:** first version: 21 agents, on-call/release/social automation, engineering skills library, GitHub templates.
