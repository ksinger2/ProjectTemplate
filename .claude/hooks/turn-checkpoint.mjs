#!/usr/bin/env node
// PostToolUse (all tools, subagents only): every 20 tool calls, nudge the agent to stop looping.
// Subagents are detected by agent_id in the payload. Counter lives in the OS temp dir.
import { readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { readPayload, str, addContext } from './_lib.mjs';

const EVERY = Number(process.env.TURN_CHECKPOINT_EVERY) || 20;
try {
  const input = readPayload();
  const agent = str(input.agent_id);
  if (!agent) process.exit(0);
  const key = `${str(input.session_id) || 'nosession'}-${agent}`.replace(/[^\w.-]/g, '_');
  const f = join(tmpdir(), `claude-turns-${key}`);
  let n = 0;
  try { n = Number(readFileSync(f, 'utf8')) || 0; } catch { /* first call */ }
  n += 1;
  writeFileSync(f, String(n));
  if (n % EVERY === 0) {
    addContext('PostToolUse', `Turn checkpoint: ${n} tool calls so far. If you are re-reading files or looping on the same problem, stop and return a (partial) result now, saying what is done, what is not, and what you verified.`);
  }
} catch { /* fail open */ }
process.exit(0);
