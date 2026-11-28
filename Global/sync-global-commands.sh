#!/usr/bin/env bash
# Copy this template's slash commands to ~/.claude/commands/ so they work in any directory.
# Existing files are left alone unless you pass --force. Use --dry-run to preview.
set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
src="$here/.claude/commands"
dest="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/commands"
force=0; dry=0
for arg in "$@"; do
  case "$arg" in
    --force) force=1 ;;
    --dry-run) dry=1 ;;
    -h|--help) echo "usage: $0 [--force] [--dry-run]"; exit 0 ;;
    *) echo "unknown option: $arg" >&2; exit 2 ;;
  esac
done

[ -d "$src" ] || { echo "no commands found at $src" >&2; exit 1; }
[ "$dry" -eq 1 ] || mkdir -p "$dest"

copied=0; skipped=0
for f in "$src"/*.md; do
  name="$(basename "$f")"
  if [ -e "$dest/$name" ] && [ "$force" -eq 0 ]; then
    echo "skip   $name (exists; --force to overwrite)"; skipped=$((skipped + 1)); continue
  fi
  echo "copy   $name"
  [ "$dry" -eq 1 ] || cp "$f" "$dest/$name"
  copied=$((copied + 1))
done
echo "done: $copied copied, $skipped skipped → $dest"
