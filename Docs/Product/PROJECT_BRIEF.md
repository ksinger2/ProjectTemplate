# Project Brief

Status: Not started

> Sole writer: orchestrator. `/plan-feature`, `/create-tickets` and `/build` refuse to run while this file is missing, `Not started`, or has a blocking OPEN slot (discovery gate, `Docs/Engineering/ORCHESTRATION_RULES.md` §5).
> `/new-project` fills it. Status moves `Not started` → `Draft` (after Raw capture) → `Complete` (no blocking OPEN slots, confirmation pass done). Keep exactly one value on the Status line.

## How slots are filled

Slots are **filled, not asked**. Agents distill them from the raw capture. Each slot carries exactly one tag:

| Tag | Meaning |
|-----|---------|
| `ANSWERED` | The owner's own words. Quote them. |
| `INFERRED` | An agent derived it. Cite the supporting quote. Shown to the owner once in the confirmation pass. |
| `DEFAULT` | The documented default below was applied. |
| `OPEN (blocking: yes\|no — owner: <agent>)` | Unknown. Blocking slots stop the discovery gate. |

Only Q1, Q2, Q5 and Q9 may be asked directly, plus any slot an agent flags as blocking for this specific project. Question budget for `/new-project`: 3 rounds of ≤4 questions.

## Raw capture

_Paste the owner's brain dump here verbatim. Never edit it afterwards; corrections go in the confirmation pass table._

```
(empty)
```

## Slots

| Slot | Owner agent | Question | Default | Tag | Value | Supporting quote |
|------|-------------|----------|---------|-----|-------|------------------|
| Q1 Goal | product-manager | Problem + one-sentence definition of success | blocking | OPEN (blocking: yes — owner: product-manager) | | |
| Q2 Users | product-manager | Segments, ages, expertise, accessibility needs | blocking | OPEN (blocking: yes — owner: product-manager) | | |
| Q3 Non-goals | product-manager | What it must not be | PM proposes in the PRD | | | |
| Q4 Alternatives | product-manager | What users do today | OPEN, researcher answers | | | |
| Q5 Devices | lead-frontend-engineer | Platforms at launch | blocking | OPEN (blocking: yes — owner: lead-frontend-engineer) | | |
| Q6 Connectivity | lead-frontend-engineer | Must it work offline? | online-only | | | |
| Q7 Form factors | lead-frontend-engineer | Smallest / largest screens | web 375–1440px | | | |
| Q8 Accounts | lead-backend-engineer | Accounts? Sign-in method? | none / anonymous | | | |
| Q9 Data sensitivity | lead-backend-engineer | Sensitive or regulated data (health, money, kids, PII)? | blocking | OPEN (blocking: yes — owner: lead-backend-engineer) | | |
| Q10 Scale | lead-backend-engineer | Users at launch / in 1 year | prototype, <100 users | | | |
| Q11 Integrations | lead-backend-engineer | Third-party systems | none beyond those named | | | |
| Q12 Hosting | lead-backend-engineer | Where it runs, budget | local-only | | | |
| Q13 Visual personality | design-lead | Feel + references | inherit the registered design system | | | |
| Q13b Brand constraints | design-lead | Colors, fonts, tone of voice | adopted tokens | | | |
| Q14 Accessibility | design-lead | Target level | WCAG 2.2 AA, 4.5:1 text contrast, 44px targets, full keyboard | | | |
| Q15 Success metrics | data-scientist | Numbers that prove Q1 | data-scientist proposes 2–3 | | | |
| Q16 Privacy | data-scientist | Consent, retention | no telemetry, no PII (blocking if Q9 is sensitive) | | | |
| Q17 Quality bar | qa-lead | Cost of a bug, test environments | build check + golden-path test | | | |

## Confirmation pass

Every `INFERRED` slot is shown to the owner once. Corrections are recorded here; the slot row above is then updated.

| Slot | Was | Corrected to | Date |
|------|-----|--------------|------|

## Open slots

| Slot | Blocking | Owner agent | What would close it | Raised |
|------|----------|-------------|---------------------|--------|

## Decisions made from this brief

| Date | Decision | Slots it rests on | Recorded in |
|------|----------|-------------------|-------------|
