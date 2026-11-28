---
name: agent-efficiency
description: Use when delegating work to agents or running multi-agent workflows to ensure efficient model selection, parallel execution, batching, and minimal context waste
user-invocable: false
---

# Agent Efficiency Patterns

## Core Principle
Every agent call costs tokens. Minimize calls, maximize parallelism, choose the cheapest model that works.

## Model Selection

Agents use `model: inherit` by default, so they run on whatever model the session uses. Override only with a reason:

| Task Type | Override? | Why |
|-----------|-----------|-----|
| Architecture, complex debugging, security review | keep inherit (use the strongest available) | Deep reasoning, high stakes |
| Code generation, review, docs, tests | inherit, or a cheaper model for bulk work | Pattern work; quality is usually fine |
| File search, status checks, formatting | a small, fast model, or no agent at all | Simple retrieval; often one command answers it |

## Parallel Execution Rules

1. **Always parallelize independent agents** — If agents don't depend on each other's output, launch them simultaneously
2. **Batch similar operations** — Instead of 5 separate agent calls for 5 files, give one agent all 5 files
3. **Pipeline dependent work** — If agent B needs agent A's output, run A first, then B. Don't run both and hope

## Context Efficiency

1. **Read only what you need** — Don't read entire files when you need one function
2. **Use Grep before Read** — Find the relevant section first, then read just that
3. **Don't re-read** — If you already have the content in context, don't read it again
4. **Respect ignores** — Claude Code honours `.gitignore`; hard exclusions go in `permissions.deny` in `.claude/settings.json`
5. **Keep prompts lean** — Say what you need in fewer words. Remove filler.

## Anti-Patterns to Avoid

| Anti-Pattern | Why It's Wasteful | Better Approach |
|-------------|-------------------|-----------------|
| Strongest model for scaffolding | Many times the cost for templated work | Cheaper model or do it inline |
| Sequential independent agents | 3x slower, same cost | Parallel launch |
| Reading entire codebase | Fills context with irrelevant code | Targeted Grep + Read |
| Retry loops | Multiplies cost in degraded context | 2-correction rule: restart narrower or escalate |
| Agent for simple file read | Overhead of agent setup | Direct tool call |
| Redundant verification | Running same check twice | Cache/remember results |
| Over-delegating | Agent call for a one-line change | Do it directly |

## Batching Strategies

- **Multi-file edits**: Give one agent a list of files to edit with all changes, instead of one agent per file
- **Multi-test generation**: One QA agent writes tests for all changed files, not one per file
- **Bulk review**: One review pass over all changes, not per-file reviews
- **Grouped searches**: One Explore agent for all questions about a module, not one per question

## Inline vs Delegate

- Do inline: single-file reads, a few targeted searches, one-line or small edits, quick answers.
- Delegate: work spanning more than ~5 files, parallelizable subtasks, or noisy output (logs, test runs, large searches) that would flood the main context.
- A subagent has fixed overhead; do not spawn one for something a single Read or Grep answers.

## Cost Mental Model

- Each agent launch has fixed overhead (system prompt, CLAUDE.md, tool definitions) before it does any work
- Parallel agents don't save tokens, they save wall-clock time
- Fan-out that scales with results (one agent per finding) is an open-ended bill: batch instead
