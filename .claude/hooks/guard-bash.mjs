#!/usr/bin/env node
// PreToolUse (Bash): block destructive commands, confirm risky ones.
// Denied: sudo, force-push to a protected branch, git reset --hard, git clean -f*, rm -rf of / ~ or *.
import { readPayload, str, toolInput, decide } from './_lib.mjs';

const input = readPayload();
const cmd = str(toolInput(input).command);
if (!cmd) process.exit(0);

// Drop quoted strings so commit messages / echo text don't trigger false positives.
const stripped = cmd.replace(/'[^']*'/g, "''").replace(/"(?:[^"\\]|\\.)*"/g, '""');
const segments = stripped.split(/&&|\|\||;|\||\n/).map((s) => s.trim()).filter(Boolean);

const has = (s, re) => re.test(s);
for (const s of segments) {
  if (has(s, /^(\w+=\S*\s+)*(sudo|doas)\b/)) {
    decide('deny', 'Blocked: sudo/doas. Ask the owner to run privileged commands themselves.');
  }
  const git = /(^|\s)git(\s+-[cC]\s+\S+)*\s+/.test(s);
  if (git) {
    const isPush = has(s, /\bpush\b/);
    const force = has(s, /(\s--force(-with-lease)?\b|\s-[a-zA-Z]*f[a-zA-Z]*\b|\s\+\S)/);
    const protectedBranch = has(s, /\b(main|master|production|prod|release)\b/);
    if (isPush && force && protectedBranch) {
      decide('deny', 'Blocked: force push to a protected branch (main/master/production/release).');
    }
    if (isPush && force) decide('ask', 'Force push rewrites remote history. Confirm the target branch.');
    if (isPush && has(s, /\s--delete\b|\s:\S+/)) decide('ask', 'This deletes a remote branch/ref. Confirm.');
    if (has(s, /\breset\b/) && has(s, /\s--hard\b/)) {
      decide('deny', 'Blocked: git reset --hard discards uncommitted work. Use git stash, or git restore on specific files.');
    }
    if (has(s, /\bclean\b/) && has(s, /\s-[a-zA-Z]*f/)) {
      decide('deny', 'Blocked: git clean -f permanently deletes untracked files. Run git clean -n (dry run) and show the owner.');
    }
    if ((has(s, /\bcheckout\b/) && has(s, /\s(--\s+)?\.(\s|$)/)) || (has(s, /\brestore\b/) && has(s, /\s\.(\s|$)/))) {
      decide('ask', 'This discards all working-tree changes. Confirm.');
    }
    if (has(s, /\bbranch\b/) && has(s, /\s-D\b/)) decide('ask', 'Force-deleting a branch. Confirm.');
    if (has(s, /\bstash\b\s+(drop|clear)\b/)) decide('ask', 'Dropping stashed work. Confirm.');
    if (has(s, /--no-verify\b/)) decide('ask', 'Skipping git hooks (--no-verify). Confirm.');
  }
  if (has(s, /(^|\s)rm\s+(-[a-zA-Z]*[rR][a-zA-Z]*|-[a-zA-Z]*f[a-zA-Z]*\s+-[rR])\s+(-\S+\s+)*(\/|~\/?|\$HOME\/?|\*|\/\*|\.\/?\*?)(\s|$)/)) {
    decide('deny', 'Blocked: recursive delete of /, ~, $HOME, . or *.');
  }
}
process.exit(0);
