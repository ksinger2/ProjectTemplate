#!/usr/bin/env node
// PostToolUse (all tools, main session only): when the transcript gets large, fire ONCE and tell
// the orchestrator to checkpoint. Marker file .context-winddown-triggered (gitignored) prevents repeats.
// Tune CONTEXT_WINDDOWN_BYTES to your model's context size (default ~3.25 MB of transcript JSONL).
import { existsSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { readPayload, str, projectRoot, addContext } from './_lib.mjs';

const LIMIT = Number(process.env.CONTEXT_WINDDOWN_BYTES) || 3_250_000;
try {
  const input = readPayload();
  if (str(input.agent_id)) process.exit(0);
  const tp = str(input.transcript_path);
  const marker = join(projectRoot(input), '.context-winddown-triggered');
  if (!tp || !existsSync(tp) || existsSync(marker)) process.exit(0);
  if (statSync(tp).size < LIMIT) process.exit(0);
  writeFileSync(marker, new Date().toISOString() + '\n');
  addContext('PostToolUse', 'Context wind-down: this session is near its context limit. Finish the current atomic step only, then: (1) run /update-memory, (2) commit "chore: context wind-down checkpoint", (3) push if a remote is configured and pushing was already approved, (4) tell the owner to run /clear then /reinit, and delete .context-winddown-triggered. Start nothing new.');
} catch { /* fail open */ }
process.exit(0);
