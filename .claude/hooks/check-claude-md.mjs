#!/usr/bin/env node
// PostToolUse (Edit|Write|MultiEdit|Bash): CLAUDE.md is hot memory and must stay <= 150 lines.
// Edit/Write: checks when the edited file is the root CLAUDE.md. Bash: checks when the command mentions CLAUDE.md.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { readPayload, str, toolInput, relPath, projectRoot } from './_lib.mjs';

const MAX = 150;
try {
  const input = readPayload();
  const ti = toolInput(input);
  const touched = str(input.tool_name) === 'Bash'
    ? /CLAUDE\.md/.test(str(ti.command))
    : relPath(input, str(ti.file_path)) === 'CLAUDE.md';
  const file = join(projectRoot(input), 'CLAUDE.md');
  if (touched && existsSync(file)) {
    const lines = readFileSync(file, 'utf8').replace(/\n$/, '').split('\n').length;
    if (lines > MAX) {
      process.stdout.write(JSON.stringify({
        decision: 'block',
        reason: `CLAUDE.md is ${lines} lines (cap ${MAX}). Move detail into Docs/ and link it, then trim CLAUDE.md back under ${MAX}.`,
      }));
    }
  }
} catch { /* fail open */ }
process.exit(0);
