# MCP Server Setup

> Sole writer: orchestrator. The qa-lead owns `.mcp.json` (test tooling) and adds servers when brief Q5 needs them.
> Rule: **CLI over MCP** when both exist; MCP tool definitions cost context every session.

## Where servers are configured

Project-scoped MCP servers go in **`.mcp.json`** at the repo root (committed, shared with the team), not in `.claude/settings.json`. `settings.json` only says which of them are enabled:

```json
// .claude/settings.json
{ "enabledMcpjsonServers": ["playwright"] }
```

Personal servers go in your user config (`claude mcp add --scope user …`), never in the repo. Secrets (API keys) come from environment variables referenced as `${VAR}` in `.mcp.json`, never inline.

Check what's connected with `/mcp` inside Claude Code, or `claude mcp list` from a shell.

## Playwright (web e2e, screenshots, `/outline` verification)

```json
{ "mcpServers": { "playwright": { "type": "stdio", "command": "npx", "args": ["-y", "@playwright/mcp@latest"] } } }
```

- Prerequisite: Node 18+. First run may need `npx playwright install chromium`.
- Useful flags: `--headless`, `--viewport-size=375,812` (or set the size per test with the resize tool), `--output-dir=.playwright-mcp` (gitignored; it fills with page and console logs).
- Tools are named `mcp__playwright__browser_*` (navigate, click, type, fill_form, take_screenshot, snapshot, resize, console_messages, …). Run `/mcp` to see the current list rather than trusting a hard-coded one.
- Verify: ask Claude to open `http://localhost:<port>` and take a screenshot.
- Close the browser when done (memory safety, `ORCHESTRATION_RULES.md` §8).

## iOS simulator / Android emulator (only if brief Q5 needs them)

Package names in this space change often. Before adding one, check the package exists on npm, is maintained, and is the one you meant (slopsquatting, `audit-checklist.md` A25). Candidates as of late 2026:

| Need | Candidate | Notes |
|------|-----------|-------|
| iOS + Android, one server | `@mobilenext/mobile-mcp` | drives simulators/emulators and real devices |
| iOS simulator only | `ios-simulator-mcp` | macOS only; needs Xcode and `idb` (`brew install idb-companion`) |

Example entry (verify the package first):

```json
{ "mcpServers": { "mobile": { "type": "stdio", "command": "npx", "args": ["-y", "@mobilenext/mobile-mcp@latest"] } } }
```

Then add the server name to `enabledMcpjsonServers`.

Prerequisites:
- **iOS:** macOS, Xcode with a simulator runtime. Boot one: `xcrun simctl list devices` → `xcrun simctl boot "iPhone 16"`.
- **Android:** Android SDK, `adb` on PATH, an AVD. Start one: `emulator -list-avds` → `emulator -avd <name>`; check with `adb devices`.

Only one simulator/emulator runs at a time unless the machine clearly has room.

## Design sources

Figma, component libraries and Storybook are registered in `Docs/Integrations/design-sources.md`. The Figma MCP call order (and the `nodeId` dependency) is documented there.

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Server not listed in `/mcp` | Check `.mcp.json` is valid JSON and the name is in `enabledMcpjsonServers`; restart Claude Code; approve the project server when prompted |
| Playwright can't launch a browser | `npx playwright install chromium` |
| iOS simulator not found | Boot it first (`xcrun simctl boot …`) |
| Android emulator not detected | Make sure it's running and `adb devices` lists it |
| Tool call denied | Check `permissions` in `.claude/settings.json` |
