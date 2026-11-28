---
description: List every slash command in .claude/commands/ with its arguments and description, generated from frontmatter
allowed-tools: Bash(grep:*), Bash(ls:*)
---

# List Commands

Generated from the frontmatter of every file in `.claude/commands/`. There is no hand-maintained list; to change an entry, edit that command's `description` / `argument-hint`.

Files:
!`ls -1 .claude/commands/`

Descriptions (`<file>:description: <text>`):
!`grep -H -m1 '^description:' .claude/commands/*.md`

Argument hints (`<file>:argument-hint: <text>`):
!`grep -H -m1 '^argument-hint:' .claude/commands/*.md`

## Output

Print one markdown table, sorted by command name, built only from the output above (don't read the files, don't add commands that aren't listed):

| Command | Arguments | Description |
|---|---|---|
| `/<file name without .md>` | argument-hint, or blank | description, verbatim |

Mark every command named in this line (strict-scheduler mode, `Docs/Engineering/ORCHESTRATION_RULES.md` §1) with **(pipeline)** after its name:
!`grep -m1 '^\*\*Pipeline mode' Docs/Engineering/ORCHESTRATION_RULES.md`

After the table, list any file from "Files" that has no `description:` line, as "missing frontmatter: <file>". Print nothing else.
