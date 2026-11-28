# Design-Source Registry

> Sole writer: orchestrator. Which design-system sources this project may reuse, and how the design-lead sweeps them. Evidence of each sweep goes in `Docs/Design/DESIGN_SOURCES.md`.

## §1 Registered sources

A source is any place a ready-made design system lives: a Figma library, an npm component library, a Storybook, a token package. List them in precedence order. Leave the table empty if you have none (see §5).

| ID | Type | Location (file key / package / URL) | Access method | Scope (tokens / components / both) | Precedence |
|----|------|-------------------------------------|---------------|-----------------------------------|------------|
| _example-figma_ | Figma library | `<file key>` | Figma MCP | both | 1 (external) |
| _example-npm_ | npm component library | `@your-org/ui` | package docs + Storybook URL | components | 2 (org) |

## §2 Precedence

1. Registered **external** design system.
2. **Org** library.
3. **Project** inventory (`DESIGN_GUIDELINES.md` §2.7).
4. **Net-new**, only with a logged miss (`DESIGN_SOURCES.md` §5).

## §3 Sweep procedure

Run before anything is designed (`/new-project` P5, `/outline`, `/plan-feature` for new UI concepts) and re-run for net-new entries at every `/reinit`.

1. For each registered source, check it's reachable. Record the result in `DESIGN_SOURCES.md` §1. Unreachable → degraded mode for that source (§4).
2. For every concept the PRD or screen map needs, query each source using the vocabulary term (§6), plus up to two synonyms.
3. Log **every** query in `DESIGN_SOURCES.md` §4 with the **top 3 result names verbatim**. A query with no results logs `(no results)`.
4. Adopt tokens into §2 and components into §3 (with the code mapping if the source provides one).
5. Anything still uncovered becomes a net-new candidate in §5, citing its search-log rows and why the top results don't fit.
6. The design-lead approves or rejects each net-new entry.

### Tool-specific sequences

**Figma (via Figma MCP).** Calls are listed in dependency order; IDs from one step feed the next:
1. `whoami` — confirm access.
2. `get_libraries` — list the libraries available to the file; match against §1.
3. `search_design_system` with the vocabulary term → component results (record top 3).
4. `get_metadata` on the file or a result → returns the node tree. **Take the `nodeId` from here.**
5. `get_variable_defs` with that `nodeId` → token values for §2.
6. `get_code_connect_map` with that `nodeId` → code mapping for §3 (empty if Code Connect isn't set up; record "no mapping").

`get_variable_defs` and `get_code_connect_map` are not callable without a `nodeId` from step 4.

**npm / Storybook.** Read the package's exports (`node -e "console.log(Object.keys(require('<pkg>')))"` or its type definitions) and the Storybook index (`<storybook-url>/index.json`); search titles for the vocabulary term. Tokens: read the package's token export (CSS variables or JSON).

**Other sources.** Use whatever search the source offers; the logging rule (§3 step 3) is the same.

## §4 Degraded mode

If a source is unreachable (auth, network, tool missing): record `degraded (<reason>)` as the Mode in `DESIGN_SOURCES.md`, log the attempt in §1, and design locally. **Never block the project on a design source.** Re-try at the next `/reinit`.

## §5 No sources registered

Keep the structure and run permanently in `none-registered` mode: the search log then covers the project inventory only, and every new component is net-new with a short reason. The gate still prevents duplicates inside the project. Projects that don't want the gate at all may drop it by deleting the reuse-gate rule from `ORCHESTRATION_RULES.md` §5; record that as an ADR.

## §6 Query vocabulary

Use these exact terms as the "Concept" column so logs are comparable across projects:

button · icon button · text field · select · checkbox · radio · toggle · slider · chip · badge · avatar · card · list row · table · tabs · accordion · modal · sheet · toast · banner · tooltip · popover · menu · nav bar · tab bar · side nav · breadcrumb · pagination · search bar · date picker · stepper · progress · spinner · skeleton · empty state · error state · carousel · media tile · hero · footer · form layout · divider

Plus token concepts: color · typography · spacing · radius · elevation · motion · iconography.

## §7 Status

The gate has not yet been proven on a real project. Run it on the first project made from this template, note what didn't work here, and fix this procedure before relying on it.
