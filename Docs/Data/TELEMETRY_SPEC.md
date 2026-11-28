# Telemetry Spec

> Sole writer: data-scientist. Engineers implement events **exactly** as named here and never invent names. A new event is registered here before anyone implements it.

Status: _dormant_ <!-- dormant (no telemetry for this project, with reason) | active -->

## §1 Naming

- `domain_object_action`, snake_case, **past tense**, describing what happened, not which button was clicked.
  - Good: `checkout_order_placed`, `search_results_viewed`.
  - Bad: `click_buy_button`, `orderPlaced`, `search`.
- Properties are snake_case. No nested objects deeper than one level.
- **Event names are permanent once shipped.** To change one, deprecate it (status `deprecated`, keep firing until removal date) and register a new one. Never rename.

## §2 Base properties (on every event)

| Property | Type | Rule |
|----------|------|------|
| `user_id` | string | stable across sessions for signed-in users; `null` if anonymous |
| `anonymous_id` | string | random ID stored on the device; stable until storage is cleared; linked to `user_id` at sign-in |
| `session_id` | string | new each session; a session ends after 30 minutes of inactivity |
| `timestamp` | string | ISO 8601, UTC, client time at the moment of the action |
| `platform` | string | `web` \| `ios` \| `android` \| … |
| `app_version` | string | semver of the running build |

## §3 Event registry

| Event | Exact trigger | Properties (beyond base) | PRD / metric | Owner | Status |
|-------|---------------|--------------------------|--------------|-------|--------|

Status values: `proposed` → `registered` (approved, may be implemented) → `live` (verified by a QA case) → `deprecated (remove after YYYY-MM-DD)`.

## §4 Metrics

No vanity metrics. Every metric proves a PRD goal or brief Q15.

| Metric | Exact formula | Source events | PRD goal (G#) / brief Q15 | Target |
|--------|---------------|---------------|---------------------------|--------|

## §5 Rules

1. **Real-time, per user.** Events are sent as they happen (batched ≤ a few seconds is fine), attributable to a `user_id` or `anonymous_id`.
2. **One shared telemetry module** per platform. No direct calls to the analytics SDK elsewhere.
3. **Every event has a QA case** in `TEST_PLAN.md` that checks it fires with the right properties.
4. **No PII** in event names or properties: no emails, names, phone numbers, free text, precise location. Hash or drop.
5. Consent and retention follow brief Q16. If Q9 says the data is sensitive, telemetry is off until Q16 is ANSWERED.
6. For small experiments the data-scientist may recommend minimal telemetry or none; record that as `Status: dormant` with the reason.
