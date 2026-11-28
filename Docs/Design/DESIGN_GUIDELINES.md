# Design Guidelines

> Sole writer: design-lead. Read by designer, design specialists, frontend engineers and lead-frontend-engineer.

## §0 Aesthetic brief

_Written at setup (`/new-project` P5) from brief slots Q13, Q13b, Q14. 3–4 sentences: the feel, the references, what it must never look like._

TBD

## §0.5 Reuse gate

Nothing is designed until the design-source sweep has run (`Docs/Integrations/design-sources.md`). Precedence: **registered external design system → org library → project inventory (§2.7) → net-new**. Net-new only with a logged miss in `DESIGN_SOURCES.md` §5. A component with no `DESIGN_SOURCES.md` row is a blocker the design-lead enforces on its own authority.

## §1 Principles

1. **Consistency over novelty.** Reuse a registered pattern before inventing one.
2. **Every state is designed.** Default, hover/press, focus, disabled, loading, empty, error, long text, no data, slow network, plus the segment cases the PRD names.
3. **Motion has a purpose.** Feedback, orientation or continuity. Decoration-only motion is cut.
4. **Accessible by default.** WCAG 2.2 AA minimum (brief Q14): 4.5:1 text contrast, 3:1 for UI and large text, 44×44px targets, visible focus, full keyboard path, `prefers-reduced-motion` respected.
5. **No generic-AI look.** No purple-blue gradients, no glassmorphism, no ten shades of gray, no emoji as icons, no centered-everything hero with three feature cards by default.
6. **Max 2 type families.**
7. **No raw values.** No hex, px or ms literals in specs or code; tokens only.

## §2 Design system

### 2.1 Color tokens

| Token | Value (light) | Value (dark) | Use | Source |
|-------|---------------|--------------|-----|--------|
| `color.bg.default` | TBD | TBD | page background | adopted / derived |
| `color.bg.subtle` | TBD | TBD | cards, wells | |
| `color.text.primary` | TBD | TBD | body text | |
| `color.text.secondary` | TBD | TBD | supporting text | |
| `color.border.default` | TBD | TBD | dividers, inputs | |
| `color.accent.default` | TBD | TBD | primary actions | |
| `color.accent.hover` | TBD | TBD | | |
| `color.status.success` | TBD | TBD | | |
| `color.status.warning` | TBD | TBD | | |
| `color.status.error` | TBD | TBD | | |
| `color.focus.ring` | TBD | TBD | focus outline | |

### 2.2 Palette workflow

1. **Adopt** existing tokens from a registered source (copy, don't choose).
2. Otherwise **derive deliberately** from Q13b brand constraints: one accent, one neutral ramp.
3. **Contrast-check every text/background pair** and record the ratio.
4. **≤4 grays.**

### 2.3 Type scale

Pick one direction and record it: **Editorial** (serif display, generous leading) · **Product** (one sans, tight scale) · **Premium** (high-contrast display + quiet body).

| Token | Size / line-height | Weight | Use |
|-------|--------------------|--------|-----|
| `type.display` | TBD | | |
| `type.h1` | TBD | | |
| `type.h2` | TBD | | |
| `type.body` | TBD | | |
| `type.caption` | TBD | | |

### 2.4 Spacing

`space.1`=4 · `space.2`=8 · `space.3`=12 · `space.4`=16 · `space.6`=24 · `space.8`=32 · `space.12`=48. **Only these values.**

### 2.5 Radius

| Token | Value | Use |
|-------|-------|-----|
| `radius.sm` | TBD | inputs, chips |
| `radius.md` | TBD | cards |
| `radius.full` | 9999 | pills, avatars |

### 2.6 Motion

| Token | Value | Use |
|-------|-------|-----|
| `motion.fast` | 100ms | press feedback |
| `motion.base` | 200ms | hover, toggles, small transitions |
| `motion.slow` | 400ms | sheets, page transitions |
| `ease.out` | cubic-bezier(0.2, 0, 0, 1) | feedback |
| `ease.inOut` | cubic-bezier(0.4, 0, 0.2, 1) | ambient |

Signature micro-interactions (2–3, named here once chosen): TBD.

### 2.7 Component inventory

Every component the product uses. A component not in this table (or approved in `DESIGN_SOURCES.md` §5) does not exist.

| Component | Variants | Source (external / org / project / net-new §5 ref) | Code mapping |
|-----------|----------|------------------------------------------------------|--------------|

## §3 Spec format

Specs live at `Docs/Design/specs/spec-<name>.md` (designer writes).

```markdown
# Spec: <screen or flow>
PRD: Docs/Product/prd-<name>.md · Requirements: R1.1, R1.2, …

## Overview
## Layout          (spacing tokens only; breakpoints 375 / 768 / 1440)
## Components      (registered only: §2.7 or DESIGN_SOURCES §3 / §5)
## States          (default, hover/press, focus, disabled, loading, empty, error,
                    long text, no data, slow network, + PRD segment cases)
## Motion          (trigger · property · token ms · easing token · purpose)
## Copy            (every string, including errors and empty states)
## Accessibility   (focus order, labels, contrast pairs, reduced motion)
## Telemetry       (event names from TELEMETRY_SPEC only)
## Handoff notes
```

## §4 Review flow

1. Designer submits → design-lead reviews (registered components and tokens only, all states, complete motion, accessibility, cohesion). 3-round cap.
2. Then product-manager reviews against the PRD (`PRODUCT_PRINCIPLES.md` §4). 3-round cap.
3. PM-driven changes go back through the design-lead, who re-checks only the changed sections.
4. Verdicts use the format in `Docs/Engineering/ORCHESTRATION_RULES.md` §4.
5. Visual polish gate in `/qa-round`: rendered screenshots → design-lead verdict per screen, accessibility check, performance budget.

## §5 Decisions log

Append-only.

| ID | Date | Decision | Rationale | Status |
|----|------|----------|-----------|--------|
