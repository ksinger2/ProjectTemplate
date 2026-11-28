// Shared helpers for hook scripts. Never throws: hooks must fail open on bad input.
import { readFileSync } from 'node:fs';
import { isAbsolute, relative, resolve } from 'node:path';

export function readPayload() {
  try {
    const raw = readFileSync(0, 'utf8');
    const data = raw && raw.trim() ? JSON.parse(raw) : {};
    return data && typeof data === 'object' ? data : {};
  } catch {
    return {};
  }
}

export function str(v) {
  return typeof v === 'string' ? v : '';
}

export function toolInput(input) {
  return input.tool_input && typeof input.tool_input === 'object' ? input.tool_input : {};
}

export function projectRoot(input) {
  return str(process.env.CLAUDE_PROJECT_DIR) || str(input.cwd) || process.cwd();
}

// Path relative to the project root with forward slashes ('' if outside the project).
export function relPath(input, p) {
  if (!p) return '';
  const root = projectRoot(input);
  const abs = isAbsolute(p) ? p : resolve(str(input.cwd) || root, p);
  const rel = relative(root, abs).replace(/\\/g, '/');
  return rel.startsWith('..') ? '' : rel;
}

// Emit a PreToolUse permission decision ("allow" | "deny" | "ask") and exit 0.
export function decide(decision, reason) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: decision,
      permissionDecisionReason: reason,
    },
  }));
  process.exit(0);
}

// Inject text into the model's context (PostToolUse, UserPromptSubmit, SessionStart) and exit 0.
export function addContext(hookEventName, text) {
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName, additionalContext: text } }));
  process.exit(0);
}
