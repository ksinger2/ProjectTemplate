---
description: Root-cause debugging (reproduce, isolate, verify, fix). Use `team` for a multi-agent QA-and-fix pass on a feature
argument-hint: [error message | symptom | team]
allowed-tools: Bash, Read, Grep, Glob, Edit, Write, Agent
---

# Debug - Root Cause First, Then Fix

Problem: `$ARGUMENTS`.

No fixes before evidence. Delegate to `principal-engineer`, `backend-lead-engineer` or `frontend-lead-engineer` with the Agent tool; the main instance summarizes the result. If the argument is `team`, skip to the team workflow.


---

## Mode: single bug

You are running a structured debugging session. Follow this protocol systematically.

### 1. Capture the Problem

Gather from the user:
- **Symptom**: What's happening? (error message, unexpected behavior, crash)
- **Expected**: What should happen instead?
- **Reproducibility**: Always, sometimes, or first occurrence?
- **Context**: When did it start? What changed recently?

If the user provided an error message or stack trace, start from that.

### 2. Reproduce

Before diagnosing, confirm the issue:
1. Run the failing command/test/endpoint
2. Capture the exact error output
3. If it can't be reproduced, check logs for the original occurrence
4. If intermittent, identify the conditions that trigger it

### 3. Isolate

Narrow down the scope systematically:

#### Check Recent Changes
```
git log --oneline -10
git diff HEAD~3 -- <suspected files>
```

#### Trace the Error
- Read the stack trace bottom-to-top (most specific → most general)
- Identify the exact file and line where the error originates
- Read surrounding code for context
- Check inputs to the failing function — are they what you expect?

#### Binary Search (for regressions)
If the issue was introduced recently:
1. Find a known-good commit: `git log --oneline -20`
2. Test at midpoint between good and bad
3. Narrow the range until you find the introducing commit

### 4. Classify

Categorize the bug:
- **Type error / null reference** — Missing type check, unexpected null/undefined
- **Logic error** — Code runs but produces wrong result
- **State bug** — Race condition, stale state, incorrect state transition
- **Integration error** — API contract mismatch, schema drift, wrong assumptions
- **Configuration error** — Missing env var, wrong setting, environment mismatch
- **Dependency error** — Broken update, version conflict, missing package
- **Resource error** — Memory leak, connection exhaustion, disk full

### 5. Root Cause

Form a hypothesis and verify:
1. **Hypothesis**: "The bug is caused by X because Y"
2. **Evidence**: Read the code, check logs, inspect state
3. **Verify**: Can you prove the hypothesis? Add a temporary log/assert to confirm
4. If wrong, go back to step 3 with a new hypothesis
5. Max 3 hypotheses before stepping back and re-examining assumptions

### 6. Fix

Once root cause is confirmed:
1. Write the minimal fix that addresses the root cause
2. Don't fix symptoms — fix the actual problem
3. Run the test suite to ensure no regressions
4. Verify the original bug is resolved
5. Consider: should a test be added to prevent recurrence?

### 7. Verify

- Re-run the exact reproduction steps from step 2
- Run related tests
- Check for edge cases the fix might not cover
- If the fix involves async/timing, verify under load

### Report

Present to the user:
- **Root cause**: What caused the bug (1-2 sentences)
- **Fix**: What was changed and why
- **Verification**: Evidence that the fix works
- **Prevention**: Should a test or guard be added?

---

## Mode: team (QA and fix a feature)

Comprehensive team-based QA workflow for testing and fixing issues using parallel agent review and coordinated testing.

### Phase 1: Parallel Document Review

Launch all review agents in parallel to analyze their domain-specific documentation:

#### Design Team Review
**Agent:** `lead-designer`
**Task:** Review all design-related documentation and specs.
**Focus:** Design system compliance, spacing, colors, typography, component specs, accessibility, dark mode.

#### Engineering Team Review
**Agent:** `principal-engineer`, `frontend-lead-engineer`, `backend-lead-engineer`
**Task:** Review engineering documentation, code patterns, and architecture docs.
**Focus:** Code patterns, architecture decisions, API contracts, performance, security.

#### Product & Project Management Review
**Agent:** `principal-product-manager`, `project-manager`
**Task:** Review PRDs, implementation plans, and feature specs.
**Focus:** Feature completeness, acceptance criteria, user stories, exit criteria.

---

### Phase 2: Team Leads Assembly

Once Phase 1 reviews complete, assemble the 4 Team Leads:
1. **Product Manager** — Feature requirements & acceptance criteria
2. **Principal Engineer** — Technical standards & code quality
3. **Design Lead** — Visual specs & UX patterns
4. **Project Manager** — Task coordination & delivery tracking

#### Ask User for Focus Area
**IMPORTANT:** Before proceeding, ask:
> "The team reviews are complete. Which feature or screen would you like the Team Leads to focus on testing and fixing?"

---

### Phase 3: Build & Test Setup

Once the focus area is specified:
1. Build the project (use build commands from CLAUDE.md)
2. Launch the app/service
3. Verify it's running and accessible
4. Take initial screenshots/state capture

---

### Phase 4: Feature Testing Protocol

Team Leads systematically test the specified feature:

#### For Each State/Interaction:
1. **Navigate** to the feature/screen
2. **Screenshot** the current state
3. **Inspect** accessibility tree and UI elements
4. **Test interactions**: taps, scrolls, swipes, text input, add/edit/delete
5. **Document** each resulting screen/state
6. **Discuss** if anything is wrong:
   - Does it match design specs?
   - Is the UX intuitive?
   - Are there overflow/clipping issues?
   - Do all buttons work?
   - Are loading/error/empty states handled?

#### Create Issue List
For each problem: Screen/Location, Expected, Actual, Severity, Screenshot.

---

### Phase 5: Fix Workflow

For each issue:

#### 5.1 Design Review
Design Lead reviews and updates specs if needed.

#### 5.2 Engineering Planning
Engineer(s) create fix plan: files to modify, approach, edge cases.

#### 5.3 Principal Engineer Approval
Review against: clarity, simplicity, optimization, standards, no over-engineering.

#### 5.4 Implementation
Engineer implements the approved fix.

#### 5.5 Code Review
Principal Engineer verifies: bugs, inconsistencies, hardcoded values, crashes, security, privacy, memory leaks.

---

### Phase 6: Verification

1. Rebuild and launch
2. All Team Leads verify: the specific fix, related functionality, all states, design compliance
3. Sign-off checklist:
   - [ ] Product Manager: Meets acceptance criteria
   - [ ] Design Lead: Matches visual specs
   - [ ] Principal Engineer: Code quality approved
   - [ ] Project Manager: Ready for delivery

---

### Phase 7: Documentation & Commit

1. Update relevant documentation with what changed
2. Update `NextSteps.md` with current state
3. Commit changes with descriptive message
4. Report summary: issues found/fixed, files modified, commit hash
