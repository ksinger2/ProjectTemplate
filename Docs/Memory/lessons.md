# Lessons

> Warm-tier memory. Sole writer: orchestrator, via `/remember` and `/lessons`. Append-only, newest at the bottom; a lesson that turns out wrong is marked `superseded by L-###`, never deleted. `/recall` searches this file; `/memory-prune` flags duplicates, contradictions and stale paths.
> Promote a lesson to `CLAUDE.md` (hot tier) only when it has bitten twice, and only if CLAUDE.md stays ≤150 lines.

Format:

```markdown
### L-### <short title> — YYYY-MM-DD
- Mistake / fact: <what happened or what to remember>
- Rule: <what to do from now on>
- Source: <TICK-###, review round, owner correction, or session>
- Status: active | superseded by L-### | promoted to CLAUDE.md
```

## Log

<!-- none yet -->
