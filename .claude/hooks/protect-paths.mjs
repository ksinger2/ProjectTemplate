#!/usr/bin/env node
// PreToolUse (Read|Edit|Write|MultiEdit|NotebookEdit|Bash): enforce path rules from CLAUDE.md.
// - secrets (.env*, secrets/, keys)            -> deny
// - Docs/Archive/, Tickets/Archive/            -> ask  (cold storage, only /reinit compaction writes)
// - Tickets/{Backlog,InProgress,Done}/<file>   -> deny unless TICK-###.md
// - Docs/QA/reports/evidence/<file>            -> deny unless qa-round-YYYY-MM-DD-r<N>-TC-###… or tmp-TICK-###/…
// For Bash this is BEST EFFORT: writes are checked on redirect (>, >>), tee, cp/mv/touch targets;
// reads are checked by scanning every word of the command (cat .env, node -e "…readFileSync('.env')…",
// source .env) for a secret-looking path. A path built at runtime (e.g. '.e'+'nv') still gets through.
// Bad or missing input -> no-op (normal permission flow).
import { readPayload, str, toolInput, relPath, decide } from './_lib.mjs';

const input = readPayload();
const ti = toolInput(input);
const tool = str(input.tool_name);

function bashTargets(cmd) {
  const out = [];
  const unq = (s) => s.replace(/^['"]|['"]$/g, '');
  for (const m of cmd.matchAll(/(?:^|[^0-9&<>])>{1,2}\|?\s*([^\s;&|<>()]+)/g)) out.push(unq(m[1]));
  for (const seg of cmd.split(/&&|\|\||;|\||\n/)) {
    const words = seg.trim().split(/\s+/).filter(Boolean).map(unq);
    const cmdIdx = words.findIndex((w) => !/^\w+=/.test(w) && w !== 'sudo');
    if (cmdIdx < 0) continue;
    const name = words[cmdIdx].split('/').pop();
    const args = words.slice(cmdIdx + 1).filter((w) => !w.startsWith('-'));
    if (name === 'tee' || name === 'touch') out.push(...args);
    if ((name === 'cp' || name === 'mv' || name === 'install') && args.length >= 2) out.push(args[args.length - 1]);
  }
  return out.filter((t) => t && !t.startsWith('/dev/') && !t.startsWith('$('));
}

function isSecret(raw) {
  const p = raw.replace(/\\/g, '/');
  const base = p.split('/').pop().toLowerCase();
  const isEnv = (base === '.env' || base.startsWith('.env.')) && !/^\.env\.(example|sample|template|dist)$/.test(base);
  const secretDir = /(^|\/)(secrets?|\.ssh|\.aws|\.gnupg)\//i.test(p);
  const secretFile = /\.(pem|key|p12|pfx|keystore|jks)$/i.test(base)
    || /^(id_rsa|id_ed25519|id_ecdsa|\.netrc|\.pgpass|credentials(\..+)?|service-account.*\.json)$/.test(base);
  return isEnv || secretDir || secretFile;
}

// Every path-like word in a shell command, including ones inside quotes or code strings.
function bashWords(cmd) {
  return cmd.split(/[\s'"`()\[\]{}=;,|&<>]+/).filter(Boolean);
}

function check(raw) {
  if (isSecret(raw)) {
    return ['deny', `Blocked: ${raw} looks like a secrets/credentials file. The owner edits these by hand.`];
  }

  const rel = relPath(input, raw);
  if (!rel) return null;
  if (/^(Docs|Tickets)\/Archive\//.test(rel)) {
    return ['ask', `${rel} is cold storage: only /reinit compaction writes here. Confirm this is compaction.`];
  }
  const t = rel.match(/^Tickets\/(Backlog|InProgress|Done)\/(.+)$/);
  if (t && !/^(TICK-\d{3,}\.md|\.gitkeep)$/.test(t[2])) {
    return ['deny', `Ticket files must be Tickets/${t[1]}/TICK-###.md (got ${t[2]}).`];
  }
  const e = rel.match(/^Docs\/QA\/reports\/evidence\/(.+)$/);
  if (e && !/^(qa-round-\d{4}-\d{2}-\d{2}-r\d+-TC-\d{3}[^/]*|tmp-TICK-\d{3,}\/.+|\.gitkeep)$/.test(e[1])) {
    return ['deny', `Evidence must be named qa-round-YYYY-MM-DD-r<N>-TC-###… or live under tmp-TICK-###/ (got ${e[1]}).`];
  }
  return null;
}

const paths = tool === 'Bash'
  ? bashTargets(str(ti.command))
  : [str(ti.file_path) || str(ti.notebook_path) || str(ti.path)].filter(Boolean);

// Reads: only the secrets rule applies (archive and naming rules are about writes).
if (tool === 'Read') {
  if (paths[0] && isSecret(paths[0])) decide('deny', `Blocked: ${paths[0]} looks like a secrets/credentials file. The owner reads and edits these by hand.`);
  process.exit(0);
}

if (tool === 'Bash') {
  const hit = bashWords(str(ti.command)).find(isSecret);
  if (hit) decide('deny', `Blocked: this command touches ${hit}, which looks like a secrets/credentials file. The owner reads and edits these by hand.`);
}

let ask = null;
for (const p of paths) {
  const r = check(p);
  if (r && r[0] === 'deny') decide('deny', r[1]);
  if (r && !ask) ask = r;
}
if (ask) decide(ask[0], ask[1]);
process.exit(0);
