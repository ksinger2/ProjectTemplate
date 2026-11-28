---
description: Quality assurance pass on recent changes: internal agent audit (default) or full manual/automated test matrix
argument-hint: [audit|manual]
allowed-tools: Bash, Read, Grep, Glob, Agent
---

# QA - Quality Assurance

Argument: `$ARGUMENTS`. `audit` (default) = parallel agent code review, no browser needed. `manual` = test matrix, automated tests and click-through testing.

Recent commits:
!`git log --oneline -10`


---

## Mode: audit (internal agent review)

Run a full internal QA pass using agents. No external tools, no Discord, no browser — just Claude Code agents reviewing the codebase directly.

### Phase 1: Scope

Run `git diff HEAD~5` and `git log --oneline -10` to identify what's new or changed.
If the project has a build/test command in `CLAUDE.md`, run them first and capture results.

### Phase 2: Parallel Agent Review

Launch these agents **in parallel** to review their domains against the current codebase:

#### Engineering Review
**Agent:** `principal-engineer`
**Task:** Review all changed files for:
- Architecture violations, anti-patterns, tech debt introduced
- Hardcoded values, magic numbers, secrets in code
- Missing error handling, unhandled edge cases
- Code duplication — are there existing utilities being ignored?
- Naming and patterns: do they match `CLAUDE.md` conventions?

#### Security Review
**Agent:** `backend-lead-engineer`
**Task:** Review all changed files for:
- OWASP top 10: injection, XSS, broken auth, data exposure
- Hardcoded credentials, API keys, tokens
- Missing input validation at system boundaries
- Insecure dependencies or configurations

#### Frontend Review (if applicable)
**Agent:** `frontend-lead-engineer`
**Task:** Review UI-related changes for:
- Component reuse — did we reinvent something that exists?
- State management issues, memory leaks, missing cleanup
- Accessibility: missing labels, keyboard nav, contrast
- Responsive/layout issues

#### Product Review
**Agent:** `principal-product-manager`
**Task:** Review against project goals:
- Read `Features.md` and `NextSteps.md`
- Do the changes align with planned features?
- Are acceptance criteria met?
- Any feature gaps or incomplete implementations?

#### Design Review (if applicable)
**Agent:** `lead-designer`
**Task:** Review any UI changes for:
- Design system compliance (spacing, colors, typography)
- Consistency with existing screens
- Dark mode / theme support if applicable

### Phase 3: HardRules Compliance

Check all recent code and commit messages against `HardRules.md`:
- [ ] Brevity: Are there walls of text, unnecessary comments, or over-documented code?
- [ ] Verification: Were completion claims backed by evidence?
- [ ] Planning: Was non-trivial work planned before implementation?
- [ ] Reuse: Were existing components/utilities used where possible?
- [ ] Agent-first: Was work delegated to agents appropriately?
- [ ] Cost-aware: Were agents used efficiently, not for trivial tasks?

### Phase 4: Test Coverage

If tests exist:
1. Run the full test suite — capture pass/fail counts
2. Check coverage on changed files specifically
3. Identify untested code paths in new/modified files

If no tests exist:
1. Flag which files need tests most urgently
2. Prioritize by risk: data handling > API endpoints > UI > utilities

### Phase 5: Report

Compile all agent findings into a single structured report:

```
### Internal QA Report

#### Summary
- Files reviewed: X
- Issues found: X (Critical: X, High: X, Medium: X, Low: X)
- Tests: X passed, X failed, X% coverage on changed files
- HardRules compliance: X/6 passing

#### Issues by Domain
| # | Domain | File | Issue | Severity | Fix |
|---|--------|------|-------|----------|-----|

#### HardRules Violations
| Rule | Status | Detail |
|------|--------|--------|

#### Test Gaps
| File | Missing Coverage | Priority |
|------|-----------------|----------|

#### Verdict: SHIP / FIX FIRST / BLOCK
[One line explanation]
```

### Phase 6: Auto-Fix (if user approves)

If verdict is FIX FIRST:
1. Group issues by owning agent
2. Launch fix agents in parallel for non-conflicting files
3. Re-run Phase 4 (tests) after fixes
4. Re-verify — only mark done with fresh evidence

---

## Mode: manual (test matrix and click-through)

Run a full QA pass on the most recent changes. This command kicks off the QA agent lead to coordinate testing.

### Phase 1: Context Gathering

Review the recent conversation context and identify:
- What was added or changed
- Which files were modified
- Which features or screens are affected
- What the expected behavior should be

Run `git diff` and `git log --oneline -5` to understand recent changes.

### Phase 2: Test Matrix Creation

The QA lead creates a comprehensive test matrix covering:
- Every screen affected by the changes
- Every button and interactive element on those screens
- Every state: default, loading, error, empty, offline
- Every user flow that touches the changed code
- Edge cases: long text, special characters, rapid taps, interruptions

### Phase 3: Automated Testing

Launch the **qa-engineer** agent to:
1. Run existing automated tests and report results
2. Write new tests for any untested changes
3. Verify test coverage on modified files

### Phase 4: Manual Testing

Launch the **manual-qa-tester** agent to:
1. Physically click through every screen and interaction
2. Use appropriate tools for the platform:
   - **Web**: Playwright or browser automation
   - **iOS**: MCP iOS simulator tools (`mcp__ios-simulator__screenshot`, `mcp__ios-simulator__ui_tap`, etc.)
   - **Android**: MCP Android simulator tools if available
3. Capture screenshots of every screen state
4. Test on multiple platforms/devices if applicable
5. Verify accessibility (screen readers, contrast, touch targets)

### Phase 5: Issue Documentation

For each issue found, document:
- **Location**: Screen, component, or feature
- **Steps to reproduce**: Exact sequence
- **Expected behavior**: What should happen
- **Actual behavior**: What actually happens
- **Severity**: Critical / High / Medium / Low
- **Screenshot**: Visual evidence

### Phase 6: Report

Provide a structured QA report:

```
### QA Report

#### Summary
- Total tests: X
- Passed: X
- Failed: X
- New issues: X

#### Issues Found
| # | Location | Description | Severity | Screenshot |
|---|----------|-------------|----------|------------|

#### Test Coverage
- Automated test coverage: X%
- Manual test coverage: [screens tested / total screens]

#### Recommendation
[Ship / Fix before shipping / Block release]
```

### Phase 7: Fix Coordination

If issues are found:
1. Prioritize by severity (Critical first)
2. Assign fixes to appropriate engineers
3. After fixes, re-test affected areas
4. Only sign off when ALL issues are resolved or documented as known issues
