# {{PROJECT_NAME}} — Architecture

> Sole writer: orchestrator (records lead and owner decisions).

## System Overview
[High-level diagram description: what are the major components and how do they connect?]

## Component Map
| Component | Technology | Purpose |
|-----------|-----------|---------|
| Frontend | [e.g., Next.js] | [User-facing web application] |
| API | [e.g., FastAPI] | [Backend REST/GraphQL API] |
| Database | [e.g., PostgreSQL] | [Primary data store] |
| Cache | [e.g., Redis] | [Session store and response cache] |
| Queue | [e.g., Bull/Celery] | [Background job processing] |

## Data Flow
[Describe how a typical request flows through the system]

1. User action in frontend
2. API request to backend
3. Backend validates and processes
4. Database query/mutation
5. Response back to frontend
6. UI update

## Directory Structure
```
├── Scripts/
│   ├── frontend/     # Frontend code (frontend-engineer)
│   ├── backend/      # Backend code (backend-engineer)
│   └── shared/       # Code both sides use (one engineer at a time)
├── Assets/           # Images, media, fonts, icons (designer)
├── Docs/             # Product, Design, Engineering, QA, Data, Research, Integrations, Memory, Archive
├── Tickets/          # Backlog/ → InProgress/ → Done/ (+ Archive/)
└── Global/           # Files reused across projects made from the template
```
Ownership of every path: `ORCHESTRATION_RULES.md` §2.

## Key Decisions
Stack-level decisions are ADRs in `adr/` (via `/decide`); day-to-day lead decisions are in `decisions-frontend.md` / `decisions-backend.md`.


| Decision | Choice | Rationale |
|----------|--------|-----------|
| [e.g., Auth strategy] | [e.g., JWT + httpOnly cookies] | [e.g., Stateless, secure, works with SSR] |

## External Dependencies
| Service | Purpose | Docs |
|---------|---------|------|
| [e.g., Stripe] | [Payment processing] | [URL] |

## Environment Variables
| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `API_KEY` | Yes | External API key |

## Security Considerations
[Document auth flow, data encryption, API security measures]

## Scaling Notes
[Document known bottlenecks, scaling strategies, and capacity limits]
