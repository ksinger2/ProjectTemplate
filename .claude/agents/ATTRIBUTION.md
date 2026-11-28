# Attribution for language and craft specialist agents

The 20 language and craft specialists in this folder were rewritten in the template's house style. Their facts, checklists and process rules were adapted from the MIT-licensed projects below. No file is a verbatim copy. The MIT license asks that the copyright notice and permission text travel with substantial portions of the software, so they are reproduced here.

This file is not an agent. Claude Code only loads `.md` files with agent frontmatter as agents, and this file has none.

## Sources

| Source | Copyright | License | Used for |
|---|---|---|---|
| [wshobson/agents](https://github.com/wshobson/agents) | Copyright (c) 2024 Seth Hobson | MIT | Main content source: python-pro, typescript-pro, javascript-node-pro (from `javascript-pro`), sql-pro, bash-pro, golang-pro, rust-pro, swift-ios-pro (from `ios-developer`), flutter-pro (from `flutter-expert`), react-native-pro (from `mobile-developer`), kubernetes-specialist (from `kubernetes-architect`), terraform-specialist, graphql-architect, code-reviewer, debugger, performance-engineer, refactoring-specialist (from `legacy-modernizer`), test-automator |
| [VoltAgent/awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents) | Copyright (c) 2025 VoltAgent | MIT | Frontmatter conventions (tool allowlists) and checklists: kotlin-android-pro (from `kotlin-specialist`), react-native-pro (from `expo-react-native-expert`), docker-specialist (from `docker-expert`), and cross-checks for the other agents |
| [obra/superpowers](https://github.com/obra/superpowers) | Copyright (c) 2025 Jesse Vincent | MIT | Process rules: `systematic-debugging` (debugger), `test-driven-development` (test-automator, debugger), `requesting-code-review` and `receiving-code-review` (code-reviewer), `verification-before-completion` (every Definition of done) |

Source files were read at their `main` branches on 2026-10-22. Upstream paths are listed in `/workspace/research_notes/template-upgrade/01-language-agents.md` §2 for the template maintainer; repos may move files over time.

What was changed from the sources: content was rewritten and shortened to 80–150 lines; model pinning was removed (`model: inherit`); `maxTurns` and tool allowlists were added; the fake "context manager" handshakes were removed; each agent now states which IC role it fills under `Docs/Engineering/ORCHESTRATION_RULES.md` and that it never launches subagents; tooling was updated to late-2026 practice.

## MIT License text

The following text applies to each source above, with its own copyright line from the table.

```
MIT License

Copyright (c) <year> <copyright holder>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
