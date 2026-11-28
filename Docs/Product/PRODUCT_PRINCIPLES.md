# Product Principles

> Sole writer: product-manager. Read by every agent that writes or reviews a PRD or a design spec.

## §1 Project principles

Filled at setup from the brief (`Docs/Product/PROJECT_BRIEF.md`). Three only; each one must change a real decision.

1. TBD — _e.g. "Fast over complete: a missing feature beats a slow screen."_
2. TBD
3. TBD

## §2 PRD template

PRDs live at `Docs/Product/prd-<name>.md` (kebab-case). **Every heading is mandatory.** If a section is empty, write `None` plus one sentence of justification.

```markdown
# PRD: <Feature name>

Status: Draft | In review | Approved
Owner: product-manager · Date: YYYY-MM-DD · Brief slots: Q1, Q2, …

## User Brief
<The owner's words, verbatim. Never paraphrased, never "cleaned up".>

## Goals
- G1: <outcome, not output>

## Non-Goals
- <what this feature will not do, and why>

## User Segments
- <segment>: <who, context, needs>
- **Primary segment:** <one segment; ties go to this one>

## Golden User Flows
1. <user action> → <result> → <user action> → <result>

## Requirements
### <Topic A>
- R1 <topic-level statement>
  - R1.1 <one testable statement>
  - R1.2 <one testable statement>
### <Topic B>
- R2 …

## Success Metrics
| Metric | Why it proves a goal (G#) | Measurement method (events, formula) |
|--------|---------------------------|--------------------------------------|

## Edge Cases
### <Topic A>
- Empty: … · Overflow: … · Failure: … · Concurrency: … · First-time vs returning: …

## Telemetry
<Events from Docs/Data/TELEMETRY_SPEC.md this feature fires. New events are registered by data-scientist first.>

## Exit Criteria
- [ ] <proves G1>
- [ ] All R#.# sub-items have a passing TC-### case
- [ ] Lead approval recorded on every ticket

## Design
<link to Docs/Design/specs/spec-<name>.md, or "None — no user-facing change" + why>

## Open Questions
| # | Question | Blocking? | Owner | Resolution |
```

### Writing rules

- **The brief is sacred.** The User Brief section is the owner's exact words. Requirements may refine it, never contradict it. A contradiction is an Open Question for the owner.
- **Every requirement appears in some Golden User Flow.** A requirement no flow touches is either missing a flow or not needed.
- **One testable statement per sub-item.** If you can't write a pass/fail test for it, rewrite it.
- **Group by topic.** Never a flat R1…R40 list.
- Numbers, not adjectives: "loads in <1s on 4G", not "fast".
- No PRD is approved while it has a blocking Open Question.

## §3 Challenge checklist

Run on every PRD, including your own, before it goes to review. Answer each in one line in the PRD's review notes.

1. Does it match the brief (Q1 goal, Q2 users, Q3 non-goals)?
2. What is the 80/20 version? Is there a simpler version that gets most of the value?
3. Do the Golden User Flows cover every requirement?
4. Is every sub-item testable?
5. Is the primary segment actually served first?
6. Are the edge cases covered per topic (empty, overflow, failure, concurrency, first-time vs returning)?
7. Can the telemetry actually compute every success metric?
8. Do the exit criteria prove the goals, not just "it shipped"?
9. What is the strongest argument against building this, and is it answered?

## §4 Design review duty

The product-manager reviews every design spec (`Docs/Design/specs/spec-<name>.md`) after the design-lead approves it.

- Check the spec against the PRD: every requirement with a user-facing surface is designed, every flow is walkable, every edge case has a state.
- Feedback uses the review format in `Docs/Engineering/ORCHESTRATION_RULES.md` §4 and ends with exactly "Changes required" or "Approved — no remaining feedback".
- Cap: 3 rounds. PM-driven changes go back through the design-lead, who re-checks only the changed sections.
- The PM judges *what* and *why*, not visual craft; craft is the design-lead's call.
