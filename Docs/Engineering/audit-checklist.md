# Audit Checklist

> Sole writer: orchestrator. Used by `/checkin` and `/sanitycheck`. Every item gets a verdict (✅ pass / ❌ fail / ➖ n/a) **with `file:line` evidence** or the command that proved it. "Looks fine" is not evidence.

## A. Security (25)

- [ ] A1 SQL / NoSQL injection: all queries parameterized; no string-built queries.
- [ ] A2 Command injection: no shell calls with user input; args passed as arrays.
- [ ] A3 XSS: output encoded; no `dangerouslySetInnerHTML` / `v-html` / `innerHTML` with user data without sanitizing.
- [ ] A4 CSRF: state-changing requests protected (SameSite cookies + token, or bearer auth only).
- [ ] A5 SSRF: server-side fetches of user-supplied URLs use an allowlist; internal ranges blocked.
- [ ] A6 Path traversal: file paths from input are normalized and confined to a base dir.
- [ ] A7 RCE / unsafe eval: no `eval`, `new Function`, `pickle.loads`, `yaml.load` (unsafe) on untrusted input.
- [ ] A8 XXE: XML parsers have external entities disabled.
- [ ] A9 Prototype pollution: no deep-merge of untrusted objects into plain objects.
- [ ] A10 IDOR: every resource access checks ownership, not just authentication.
- [ ] A11 AuthN on every endpoint not explicitly marked public in `API_SPEC.md`.
- [ ] A12 AuthZ: role checks server-side; never trust client-sent roles.
- [ ] A13 JWT: algorithm pinned, `none` rejected, expiry checked, secret/key from env.
- [ ] A14 Cookies: `HttpOnly`, `Secure`, `SameSite` set on session cookies.
- [ ] A15 Passwords hashed with argon2/bcrypt/scrypt; never logged.
- [ ] A16 Secrets: none in code, git history, logs, client bundles or error messages.
- [ ] A17 CORS: explicit origin allowlist; no `*` with credentials.
- [ ] A18 CSP and security headers (HSTS, X-Content-Type-Options, frame-ancestors) set.
- [ ] A19 Rate limiting on auth and expensive endpoints.
- [ ] A20 Mass assignment: writes accept an explicit field allowlist.
- [ ] A21 File uploads: type and size validated; stored outside web root; names regenerated.
- [ ] A22 Open redirects: redirect targets validated against an allowlist.
- [ ] A23 ReDoS: no catastrophic-backtracking regexes on user input.
- [ ] A24 Dependency CVEs: `npm audit` / `pip-audit` / `govulncheck` / `cargo audit` clean or triaged.
- [ ] A25 Slopsquatting: every dependency name verified to exist on the registry and to be the intended package (not a look-alike).

## B. Code quality (19)

- [ ] B1 No placeholders (`TODO` without ticket, `lorem ipsum`, `example.com` in prod paths).
- [ ] B2 No mocks, stubs or fake data in production code paths.
- [ ] B3 No dead code or commented-out code.
- [ ] B4 No swallowed errors (empty `catch`, `except: pass`, ignored `err`).
- [ ] B5 No leaked stack traces or internal messages to users.
- [ ] B6 Null / undefined handled at boundaries.
- [ ] B7 No `any` / `unknown` casts / `# type: ignore` without a reason comment.
- [ ] B8 No race conditions on shared state (check-then-act, concurrent writes).
- [ ] B9 No resource leaks (unclosed files, connections, listeners, intervals).
- [ ] B10 No N+1 queries.
- [ ] B11 Indexes exist for every frequent filter / join / sort column.
- [ ] B12 No unbounded queries or lists; pagination enforced.
- [ ] B13 No over-engineering (abstractions with one caller, unused config options).
- [ ] B14 No stray `console.log` / `print` / debug flags.
- [ ] B15 Naming and structure follow `ENGINEERING_GUIDELINES.md` §1–§2.
- [ ] B16 Files ≲300 lines, nesting ≤3.
- [ ] B17 Telemetry calls match `TELEMETRY_SPEC.md` names exactly.
- [ ] B18 UI uses tokens only (no raw hex / px / ms) and registered components only.
- [ ] B19 Lint, typecheck and build pass (paste the commands).

## C. AI-generated-code issues (12)

- [ ] C1 No tautological checks (`if (x === x)`, asserting a value against itself).
- [ ] C2 No tests that test nothing (assert only that a mock was called; no assertions; `expect(true)`).
- [ ] C3 No tests edited to pass instead of the code being fixed.
- [ ] C4 No defensive code that can't trigger (impossible branches hiding real errors).
- [ ] C5 No hallucinated imports, APIs or config keys (each import resolves; each API exists in the installed version).
- [ ] C6 No mismatched signatures between caller and callee.
- [ ] C7 Migrations complete: model, migration, rollback and seed agree.
- [ ] C8 No orphaned code (functions, routes, components nothing references).
- [ ] C9 No copy-paste artifacts (duplicated blocks with stale names, wrong variable in a copied branch).
- [ ] C10 No silent fallbacks that hide failure (default values returned on error without logging).
- [ ] C11 Comments and docs match the code (no claims about behavior that isn't there).
- [ ] C12 No duplicated utilities that already exist in the codebase.

## D. Structural (14)

- [ ] D1 `.env.example` lists every variable the app reads, with dummy values.
- [ ] D2 Config validated at startup; missing required vars fail fast.
- [ ] D3 Frontend error boundaries around route-level views.
- [ ] D4 Graceful shutdown (drain connections, finish in-flight jobs).
- [ ] D5 Health check endpoint (`/health`) that checks dependencies.
- [ ] D6 Structured logging (JSON, levels, request ID); no PII in logs.
- [ ] D7 Connection pooling for the database and HTTP clients.
- [ ] D8 Multi-step writes wrapped in transactions.
- [ ] D9 Idempotency on retryable POSTs (`Idempotency-Key`).
- [ ] D10 Timeouts and retries (with backoff) on every outbound call.
- [ ] D11 Secrets managed by env / a secrets manager, never committed; `.gitignore` covers `.env*`, keys, `secrets/`.
- [ ] D12 Migrations numbered and reversible.
- [ ] D13 CI runs build + tests + lint on every PR.
- [ ] D14 Every endpoint in code is documented in `API_SPEC.md`, and vice versa.

Total: 70 items.
