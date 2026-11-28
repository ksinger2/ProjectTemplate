# Design Sources (reuse evidence)

> Sole writer: design-lead. The evidence that the design reuse gate ran. Procedure and query vocabulary: `Docs/Integrations/design-sources.md`.
> Rule: **never silently invent.** Inventing is allowed only with a logged miss (§5).

Mode: _not yet run_ <!-- one of: live | degraded (reason) | none-registered -->

## §1 Sources consulted

| Date | Source (registry ID) | Type | Reachable? | Notes |
|------|----------------------|------|-----------|-------|

## §2 Tokens adopted

Copied from a source, not chosen. These feed `DESIGN_GUIDELINES.md` §2.

| Token | Value | Source | Source path / variable ID |
|-------|-------|--------|---------------------------|

## §3 Components adopted

| Component | Source | Source ID / node / package export | Code mapping (e.g. Code Connect, import path) | Date |
|-----------|--------|-----------------------------------|----------------------------------------------|------|

## §4 Search log

Append-only. **Every query is logged**, including ones that found something. A "hit" means a result the design-lead adopted into §2 or §3. Record the **top 3 result names verbatim** for every query, so a reviewer can check a claimed miss.

| Date | Concept (vocabulary term) | Query string | Source | Top 3 results (verbatim) | Hit? → §2/§3 row | By |
|------|---------------------------|--------------|--------|--------------------------|------------------|----|

## §5 Net-new

Only with a logged miss. Re-checked at every `/reinit` (re-run the queries; if a source now has it, migrate and mark superseded). Designers may use components from §3 **or** §5.

| Component | Search-log rows (dates + queries) | Why the top results don't fit | Approved by design-lead (date) | Last re-check |
|-----------|-----------------------------------|-------------------------------|--------------------------------|---------------|

## §6 Deviations

An adopted token or component used differently from its source.

| Item | Source behavior | Our deviation | Reason | Date |
|------|-----------------|---------------|--------|------|
