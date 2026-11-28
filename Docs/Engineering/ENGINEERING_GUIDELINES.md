# Engineering Guidelines

> Sole writer: orchestrator (records lead decisions). Read by every engineer, lead and engineering specialist.

## §1 Naming

| Thing | Convention | Example |
|-------|------------|---------|
| Files and folders | kebab-case | `user-profile-card.tsx`, `rate-limit.py` |
| Variables, functions | camelCase (JS/TS, Swift, Kotlin, Go), snake_case (Python, Rust, SQL) | `fetchUser`, `fetch_user` |
| Types, classes, components | PascalCase | `UserProfile` |
| Constants | SCREAMING_SNAKE_CASE | `MAX_RETRIES` |
| Booleans | `is` / `has` / `should` / `can` prefix | `isLoading`, `hasAccess` |
| Functions | verb first | `createOrder`, `parseDate` |
| Event handlers | `handleX` (definition), `onX` (prop) | `handleSubmit`, `onSubmit` |
| Abbreviations | none, except universal ones (`id`, `url`, `api`) | `request`, not `req` |
| Commits | `type(scope): summary` (feat, fix, docs, chore, refactor, test, perf) | `feat(TICK-012): add search bar` |
| Branches | `feature/TICK-123-short-desc`, `fix/TICK-124-short-desc` | |

## §2 Practices

- Small units. Files ≲300 lines; functions do one thing; nesting depth ≤3 (use early returns).
- No dead code, no commented-out code, no `TODO` without a ticket ID.
- No magic values: name them as constants or config.
- Fail loudly. Never swallow errors; never return fake success. Log with context and re-throw or return a typed error.
- New dependencies need lead approval: check maintenance, license, size, and that the package name is real (slopsquatting).
- Comments explain *why*, not *what*.
- Respect domain boundaries: frontend never reaches into backend internals; both talk through `API_SPEC.md`. Shared code goes in `Scripts/shared/` under the shared rule.
- Secrets come from the environment, never from code or committed files. `.env.example` lists every variable with a dummy value.

## §3 API conventions

- REST, plural nouns, versioned: `/api/v1/orders`, `/api/v1/orders/{id}`.
- JSON bodies use snake_case.
- One error shape everywhere: `{"error": {"code": "VALIDATION_ERROR", "message": "…", "details": {…}}}`. No stack traces in responses.
- Auth on every endpoint unless `API_SPEC.md` marks it public with a reason.
- Validate all input at the boundary (schema validation); reject unknown fields on writes (no mass assignment).
- Every list endpoint is paginated with a max page size. No unbounded queries.
- `Idempotency-Key` header on retryable POSTs.
- Every model documents its data lifecycle: created by, updated by, retention, deletion.
- Migrations are numbered, reversible (with a rollback), and reviewed by lead-backend-engineer.
- Every endpoint is documented in `API_SPEC.md` **before** either side builds against it. Both leads co-approve contract changes.

## §4 Testing

- New logic gets unit tests. Bug fixes get a regression test that fails before the fix.
- Test names describe behavior: `returns 404 when the order belongs to another user`.
- Test the contract, not the implementation. No tests that only assert a mock was called.
- Cap workers (see `ORCHESTRATION_RULES.md` §8): `--maxWorkers=4` / `-n 4`.
- Default coverage target 80% on changed code (override in §9).

## §5 Lead review checklist

Leads run through this on every plan and every code review, and run the tests and build themselves.

**Plan review** (before code): failure modes · simpler alternative · fits the architecture and existing patterns · contract changes documented · where this hurts three features from now · test plan covers the exit criteria.

**Code review:**
1. Does it meet the ticket's exit criteria and the plan that was approved?
2. Tests: present, meaningful, passing (run them). Regression test for bug fixes.
3. Build and lint pass (run them).
4. Errors handled; nothing swallowed; user-facing error states exist.
5. Security: input validated, auth checked, no secrets, no injection paths.
6. Performance: no N+1, no unbounded queries or lists, no work in render loops.
7. Naming and structure per §1–§2.
8. Telemetry fires exactly the events named in `Docs/Data/TELEMETRY_SPEC.md`.
9. Frontend: matches the design spec in every state; uses registered components and tokens only; a hand-built component duplicating an adopted one is a blocker; keyboard and screen-reader usable.
10. Backend: error shape, auth on every endpoint, idempotency, migrations reversible, secrets from env.
11. No dead code, stray logs, placeholders or mocks in production paths.

## §6 Decision log format

`decisions-frontend.md` and `decisions-backend.md` are append-only. The orchestrator records the lead's decision verbatim:

```markdown
### D-<FE|BE>-### <Title> — YYYY-MM-DD
- Decision: <what>
- Rationale: <why, alternatives rejected>
- Scope: <where it applies>
- Status: active | superseded by D-…-###
- Decided by: <lead> (ticket TICK-### / review round N)
```

Decisions big enough to outlive a feature (stack, data store, auth model) become an ADR in `Docs/Engineering/adr/` via `/decide`.

## §7 Verification loop (before asking for review)

1. Run the unit tests for what you changed (then the full suite if you hold the heavy-job slot).
2. Run the build.
3. Run lint and typecheck.
4. Start the dev server and walk the golden path in a browser or simulator; for UI, take a screenshot.
5. Call every changed endpoint (curl or the test client) and check the response and error shape.
6. Kill the dev server and any browser you started.
7. Report exactly what you ran and what you saw. Say plainly what you did **not** verify.

## §8 Context management

- Read the excerpts in your launch prompt first; open files only when you need more.
- Prefer `Grep`/`Glob` over reading whole directories.
- Pipe long command output through `tail`/`head`; don't dump full logs.
- If you've made two failed attempts at the same fix, stop and report (2-correction rule).
- Return results as a short structured report, not a narration.

## §9 Project overrides

Filled at setup (`/new-project` P5) from the leads' stack proposals.

| Setting | Value | Default |
|---------|-------|---------|
| Frontend stack | TBD | — |
| Backend stack | TBD | — |
| Package manager | TBD | — |
| Lint / format commands | TBD | — |
| Test commands | TBD | — |
| Build command | TBD | — |
| Coverage target | | 80% on changed code |
| Performance budget | | Lighthouse ≥90, LCP <2.5s, CLS <0.1 |
| Accessibility | | WCAG 2.2 AA (brief Q14) |
