#!/usr/bin/env node
// UserPromptSubmit: while .bug-bash-active exists (written by /bug-bash), treat every prompt as a bug.
// "done" / "exit" / "stop" / "that's all" ends the mode.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { readPayload, str, projectRoot, addContext } from './_lib.mjs';

try {
  const input = readPayload();
  const marker = join(projectRoot(input), '.bug-bash-active');
  if (!existsSync(marker)) process.exit(0);
  const prompt = str(input.prompt).trim().toLowerCase().replace(/[.!\s]+$/, '');
  if (/^(done|exit|stop|that'?s all|end bug[- ]?bash)$/.test(prompt)) {
    addContext('UserPromptSubmit', 'BUG-BASH EXIT: delete .bug-bash-active, then print the bug-bash session summary (bugs filed, fixed, escalated, still open) as /bug-bash describes. Do not start another bug.');
  }
  addContext('UserPromptSubmit', 'BUG-BASH MODE is active (.bug-bash-active). Treat this message as a NEW bug, even if it reads like a feature request or is a bare screenshot. Run the full 7-phase pipeline (S1–S7) from Docs/Engineering/PIPELINE_PHASES.md, one bug at a time, and print the banner when it is closed out. Say "done" to exit bug-bash mode.');
} catch { /* fail open */ }
process.exit(0);
