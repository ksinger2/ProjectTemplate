#!/usr/bin/env node
// PreCompact: append a short auto-checkpoint entry to the top of NextSteps.md "## Log" so state
// survives compaction. This is the ONLY writer of NextSteps.md other than the orchestrator.
// Always exits 0; never blocks compaction.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { readPayload, str, projectRoot } from './_lib.mjs';

try {
  const input = readPayload();
  const root = projectRoot(input);
  const git = (...args) => {
    const r = spawnSync('git', args, { cwd: root, encoding: 'utf8', timeout: 5000 });
    return r.status === 0 ? r.stdout.trim() : '';
  };

  // Last user request from the transcript (JSONL), best effort.
  let last = '';
  const tp = str(input.transcript_path);
  if (tp && existsSync(tp)) {
    for (const line of readFileSync(tp, 'utf8').split('\n')) {
      if (!line) continue;
      try {
        const e = JSON.parse(line);
        if (e.type !== 'user' || e.isMeta) continue;
        const c = e.message && e.message.content;
        const text = typeof c === 'string' ? c
          : Array.isArray(c) ? c.filter((b) => b && b.type === 'text').map((b) => b.text).join(' ') : '';
        if (text && !text.startsWith('<')) last = text.replace(/\s+/g, ' ').slice(0, 200);
      } catch { /* skip bad line */ }
    }
  }

  const changed = git('status', '--short').split('\n').filter(Boolean);
  const inProgress = (() => {
    try {
      return spawnSync('ls', [join(root, 'Tickets', 'InProgress')], { encoding: 'utf8' }).stdout
        .split('\n').filter((f) => /^TICK-/.test(f)).map((f) => f.replace(/\.md$/, ''));
    } catch { return []; }
  })();

  const entry = [
    `### auto-checkpoint (${str(input.trigger) || 'compact'}) — ${new Date().toISOString().slice(0, 10)}`,
    '',
    `- Changed: ${changed.length ? `${changed.length} uncommitted file(s): ${changed.slice(0, 8).map((l) => l.slice(3)).join(', ')}${changed.length > 8 ? ', …' : ''}` : 'working tree clean'}; branch ${git('branch', '--show-current') || 'n/a'}, HEAD ${git('log', '-1', '--format=%h %s') || 'none'}`,
    `- New requirements / notable: last request was "${last || 'unknown'}"`,
    `- Open / at risk: in progress ${inProgress.length ? inProgress.join(', ') : 'none'}. Auto-written before compaction; the orchestrator should replace it with a real entry via /update-memory.`,
    '',
  ].join('\n');

  const f = join(root, 'NextSteps.md');
  const doc = existsSync(f) ? readFileSync(f, 'utf8') : '# NextSteps\n\n## Log\n\n';
  const i = doc.indexOf('## Log');
  const out = i === -1
    ? `${doc.trimEnd()}\n\n## Log\n\n${entry}`
    : (() => { const j = doc.indexOf('\n', i) + 1; return `${doc.slice(0, j)}\n${entry}${doc.slice(j).replace(/^\n+/, '\n')}`; })();
  writeFileSync(f, out);
} catch { /* never block compaction */ }
process.exit(0);
