# API Spec

> Sole writer: backend-engineer. Both lead-backend-engineer and lead-frontend-engineer co-approve every change. An endpoint is documented here **before** either side builds against it.
> Conventions: `ENGINEERING_GUIDELINES.md` §3.

## Base

| Environment | Base URL |
|-------------|----------|
| Development | `http://localhost:3000/api/v1` |
| Staging | TBD |
| Production | TBD |

**Auth:** TBD (e.g. `Authorization: Bearer <token>`, or session cookie with CSRF token). Every endpoint requires it unless marked **Public** with a reason.

**Success envelope:**

```json
{ "data": { }, "meta": { "page": 1, "per_page": 20, "total": 100, "has_more": true } }
```

`meta` only on list endpoints.

**Error shape (the only one):**

```json
{ "error": { "code": "VALIDATION_ERROR", "message": "Human-readable description", "details": { "field": "reason" } } }
```

| Status | Code | When |
|--------|------|------|
| 400 | `VALIDATION_ERROR` | body or query fails schema validation |
| 401 | `UNAUTHENTICATED` | missing or invalid credentials |
| 403 | `FORBIDDEN` | authenticated but not allowed (including other users' resources) |
| 404 | `NOT_FOUND` | resource doesn't exist (or isn't visible to this user) |
| 409 | `CONFLICT` | state conflict, duplicate idempotency key with a different body |
| 422 | `UNPROCESSABLE` | valid shape, invalid business rule |
| 429 | `RATE_LIMITED` | over the limit; `Retry-After` header set |
| 500 | `INTERNAL` | unexpected; no stack trace in the body |

**Rate limits (default):** 100 requests/min per user; 10/min per IP on auth endpoints. Headers: `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`.

**Pagination:** `?page=1&per_page=20`, `per_page` max 100.

## Worked example (delete once real endpoints exist)

### `POST /api/v1/notes` — create a note

- **Auth:** required. The note belongs to the authenticated user.
- **Headers:** `Idempotency-Key: <uuid>` (required; retries with the same key and body return the original response).
- **Request:**

```json
{ "title": "Groceries", "body": "eggs, milk", "pinned": false }
```

| Field | Type | Rules |
|-------|------|-------|
| `title` | string | required, 1–200 chars, trimmed |
| `body` | string | optional, ≤10,000 chars |
| `pinned` | boolean | optional, default `false` |

Unknown fields → 400.

- **Response `201 Created`:**

```json
{ "data": { "id": "note_01J…", "title": "Groceries", "body": "eggs, milk", "pinned": false, "created_at": "2026-10-22T06:00:00Z", "updated_at": "2026-10-22T06:00:00Z" } }
```

- **Errors:** 400 `VALIDATION_ERROR` (title missing/too long, unknown field) · 401 `UNAUTHENTICATED` · 409 `CONFLICT` (same Idempotency-Key, different body) · 429 `RATE_LIMITED`.
- **Data lifecycle:** created by the owner via this endpoint; updated by `PATCH /notes/{id}` (owner only); soft-deleted by `DELETE /notes/{id}`, hard-deleted after 30 days; deleted with the account. Fields stored: as above plus `user_id`. Contains user free text: never logged, never sent to telemetry.
- **Telemetry:** server emits nothing; client fires `note_created` (if registered in `TELEMETRY_SPEC.md`).
- **Example:**

```bash
curl -s -X POST http://localhost:3000/api/v1/notes \
  -H "Authorization: Bearer $TOKEN" -H "Idempotency-Key: $(uuidgen)" \
  -H "Content-Type: application/json" -d '{"title":"Groceries"}'
```

## Endpoints

_Document each endpoint in the worked-example format: method + path, auth, request, response, errors, data lifecycle, telemetry, example. Record which ticket introduced it and both leads' approval._

| Method | Path | Ticket | Approved (FE lead / BE lead) |
|--------|------|--------|------------------------------|
