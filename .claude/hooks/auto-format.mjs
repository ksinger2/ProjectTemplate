#!/usr/bin/env node
// PostToolUse (Edit|Write|MultiEdit): format the edited source file. Never blocks.
// Skips md/json/yaml/txt/csv/sh. Uses $FORMAT_CMD (file path appended) if set, else the
// project's prettier (only when a prettier config exists), ruff/black, gofmt, or rustfmt.
import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { extname, join } from 'node:path';
import { readPayload, str, toolInput, projectRoot } from './_lib.mjs';

try {
  const input = readPayload();
  const file = str(toolInput(input).file_path);
  if (!file || !existsSync(file) || /(^|[\\/])(node_modules|\.git|dist|build|vendor)[\\/]/.test(file)) process.exit(0);
  const ext = extname(file).toLowerCase();
  if (['.md', '.mdx', '.json', '.yml', '.yaml', '.txt', '.csv', '.sh', ''].includes(ext)) process.exit(0);

  const root = projectRoot(input);
  const run = (cmd, args, shell = false) => spawnSync(cmd, args, { cwd: root, stdio: 'ignore', timeout: 20000, shell }).status === 0;
  const onPath = (cmd) => spawnSync(cmd, ['--version'], { stdio: 'ignore', timeout: 5000 }).status === 0;

  if (str(process.env.FORMAT_CMD)) {
    run(`${process.env.FORMAT_CMD} ${JSON.stringify(file)}`, [], true);
    process.exit(0);
  }

  const prettierConfig = ['.prettierrc', '.prettierrc.json', '.prettierrc.js', '.prettierrc.cjs', '.prettierrc.mjs', '.prettierrc.yaml', '.prettierrc.yml', 'prettier.config.js', 'prettier.config.mjs', 'prettier.config.cjs']
    .some((f) => existsSync(join(root, f)))
    || (() => { try { return 'prettier' in JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')); } catch { return false; } })();
  const webExt = ['.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs', '.css', '.scss', '.html', '.vue', '.svelte'];

  if (webExt.includes(ext)) {
    // Only the project's own prettier (no npx: avoids network installs and surprise reformatting).
    const bin = join(root, 'node_modules', '.bin', process.platform === 'win32' ? 'prettier.cmd' : 'prettier');
    if (prettierConfig && existsSync(bin)) run(bin, ['--write', '--log-level', 'silent', file]);
  } else if (ext === '.py') {
    if (onPath('ruff')) run('ruff', ['format', '-q', file]);
    else if (onPath('black')) run('black', ['-q', file]);
  } else if (ext === '.go') {
    if (onPath('gofmt')) run('gofmt', ['-w', file]);
  } else if (ext === '.rs') {
    if (onPath('rustfmt')) run('rustfmt', ['--edition', '2021', file]);
  }
} catch { /* never fail the tool call */ }
process.exit(0);
