---
description: Scaffold a component, endpoint, model, page or service following project conventions
argument-hint: <component|endpoint|model|page|service> <name>
allowed-tools: Bash, Read, Grep, Glob, Edit, Write, Agent
---

# Scaffold

Argument: `$ARGUMENTS` = `<kind> <name or description>` where kind is one of `component`, `endpoint`, `model`, `page`, `service`. If the kind is missing, ask.

Route to the agent for the kind via the Agent tool; the main instance does not scaffold directly. Read `CLAUDE.md` and existing code first and match project conventions.

| Kind | Agent |
|---|---|
| component | `frontend-engineer` |
| endpoint | `backend-lead-engineer` |
| model | `database-engineer` |
| page | `senior-frontend-engineer` |
| service | `devops-engineer` |


---

## Kind: component

Create a new reusable UI component with all necessary files.

### Arguments
- **Component name**: $ARGUMENTS (or ask if not provided)

### Step 1: Determine Project Conventions

Read `CLAUDE.md` to determine:
- Component directory structure (e.g., `src/components/`)
- Styling approach (CSS modules, Tailwind, styled-components, etc.)
- Testing framework (Jest, Vitest, Playwright, etc.)
- Export patterns (barrel exports, named exports)
- TypeScript or JavaScript

### Step 2: Create Component Files

Based on the project's conventions, create:

1. **Component file** — The main component with proper typing, props interface, and default export
2. **Styles file** — If the project uses CSS modules or separate style files
3. **Test file** — Unit test with at minimum: renders without crashing, renders with props, handles key interactions
4. **Index/barrel file** — If the project uses barrel exports

Use the naming convention from the project (PascalCase, kebab-case, etc.).

### Step 3: Wire Up Exports

If the project has a components index file or barrel exports, add the new component to it.

### Step 4: Verify

- Ensure the component follows existing patterns in the codebase
- Run the linter if configured
- Run the test to verify it passes

### Step 5: Report

Tell the user what was created and where, with file paths.

---

## Kind: endpoint

Create a new API endpoint with validation, error handling, and tests.

### Arguments
- **Endpoint description**: $ARGUMENTS (or ask if not provided — e.g., "GET /api/users/:id" or "create a user endpoint")

### Step 1: Determine API Conventions

Read `CLAUDE.md` and examine the existing codebase to determine:
- API framework (Express, FastAPI, Next.js API routes, Django, etc.)
- Route file structure
- Request validation approach (zod, joi, pydantic, etc.)
- Response format/envelope
- Authentication middleware
- Error handling patterns

### Step 2: Design the Contract

Before writing code, define:
- HTTP method and path
- Request parameters (path, query, body) with types
- Response schema (success and error cases)
- Status codes for each scenario
- Authentication requirements

Present this to the user for approval.

### Step 3: Create Endpoint Files

Based on the project's API conventions, create:

1. **Route/handler file** — The endpoint handler with:
   - Input validation
   - Authentication check (if needed)
   - Business logic (or service call)
   - Proper error handling
   - Correct response format
2. **Validation schema** — Request/response validation (if project uses separate schema files)
3. **Service/controller** — If the project separates business logic from route handlers
4. **Test file** — Integration tests covering:
   - Happy path (valid request → expected response)
   - Validation errors (missing/invalid params → 400/422)
   - Auth errors (no token → 401, wrong permissions → 403)
   - Not found (invalid ID → 404)
   - Any business logic edge cases

### Step 4: Register the Route

Add the endpoint to the router, route index, or API manifest as needed.

### Step 5: Verify

- Run the test suite for the new endpoint
- Run the linter
- Verify the endpoint works with a curl command or test client

### Step 6: Report

Tell the user what was created, the endpoint URL, and provide example request/response.

---

## Kind: model

You are scaffolding a new data model. This creates the full data layer as a coordinated unit.

### 1. Gather Requirements

From the user's request, determine:
- **Model name** (singular, e.g., "Product", "UserProfile")
- **Fields**: name, type, constraints (required, unique, default, etc.)
- **Relationships**: belongs_to, has_many, many_to_many with other models
- **Indexes**: which fields need indexes for query performance

If the user gave a brief description, ask clarifying questions about fields and relationships.

### 2. Detect Project Stack

Check the project for ORM/database tooling:
- **Prisma**: Look for `prisma/schema.prisma`
- **TypeORM**: Look for `*.entity.ts` files
- **Sequelize**: Look for `models/` directory
- **Django ORM**: Look for `models.py` files
- **SQLAlchemy**: Look for `models.py` or `models/` with Base class
- **Drizzle**: Look for `drizzle.config.ts`
- **Knex**: Look for `knexfile.js`

### 3. Generate Files

Create the following:

#### a. ORM Model Definition
- Follow existing model patterns in the project
- Include all fields with proper types and constraints
- Define relationships with proper foreign keys
- Add appropriate indexes
- Add timestamps (created_at, updated_at) if project convention

#### b. Migration File
- Generate UP migration to create the table
- Generate DOWN migration to drop the table
- Follow `database-migration-patterns` skill for safety
- Use the project's migration naming convention

#### c. Type Definitions
- TypeScript interfaces/types if TS project
- Python dataclasses/Pydantic models if Python project
- Go structs if Go project
- Place in the project's types directory

#### d. Seed Data
- Create seed data file with realistic example data
- Include edge cases (max-length strings, boundary values)
- Respect all constraints and foreign key relationships

#### e. Update Data Model Documentation
- Add the new entity to `docs/data-model.md`
- Document fields, types, constraints, and relationships

### 4. Verify

- Run the migration in development
- Verify seed data loads without errors
- Run the type checker (if TypeScript/typed language)
- Confirm model matches the schema

### 5. Report

Present:
- Files created (model, migration, types, seed)
- Schema summary (table name, columns, indexes, relationships)
- Next steps (create API endpoints with `/new-endpoint`)

---

## Kind: page

Create a new page or route with all necessary files.

### Arguments
- **Page name/path**: $ARGUMENTS (or ask if not provided)

### Step 1: Determine Routing Conventions

Read `CLAUDE.md` and examine the existing codebase to determine:
- Routing framework (Next.js App Router, Pages Router, React Router, Vue Router, etc.)
- Page directory structure
- Layout system (shared layouts, nested layouts)
- Data fetching patterns (SSR, SSG, client-side, loaders)
- Meta/SEO patterns (head tags, metadata exports)

### Step 2: Create Page Files

Based on the project's routing conventions, create:

1. **Page file** — The main page component with proper data fetching pattern
2. **Layout file** — If the page needs a new layout or the framework requires one
3. **Loading state** — Loading UI component (loading.tsx for Next.js, Suspense boundary, etc.)
4. **Error state** — Error boundary or error page for this route
5. **Test file** — Basic page render test

### Step 3: Connect Navigation

If there's a navigation component, sidebar, or route config:
- Add the new page to navigation (if appropriate)
- Add route to any route configuration files
- Update any sitemap or route manifest

### Step 4: Verify

- Check the page renders at its expected URL
- Run the linter if configured
- Run tests if configured

### Step 5: Report

Tell the user what was created, the URL path, and any manual steps needed.

---

## Kind: service

You are scaffolding a new service or module. This creates a complete, runnable service boundary.

### 1. Gather Requirements

From the user's request, determine:
- **Service name** (e.g., "notification-service", "payment-gateway")
- **Purpose**: What this service does
- **Stack**: Language/framework (default: match main project stack)
- **Communication**: REST API, gRPC, message queue, or event-driven
- **Dependencies**: Database, cache, external APIs needed

### 2. Scaffold Structure

Create the service directory with:

```
services/<service-name>/
├── src/
│   ├── index.ts (or main.py, main.go)  # Entry point
│   ├── routes/                          # API routes/handlers
│   │   └── health.ts                    # Health check endpoint
│   ├── config/                          # Configuration
│   │   └── index.ts                     # Env var loading + validation
│   └── lib/                             # Shared utilities
├── tests/                               # Service-specific tests
│   └── health.test.ts                   # Health endpoint test
├── Dockerfile                           # Multi-stage production build
├── .env.example                         # Documented env vars
├── package.json (or equivalent)         # Dependencies
└── README.md                            # Service-specific docs
```

### 3. Required Components

#### Health Endpoint
Every service MUST have `GET /health` returning:
```json
{
  "status": "ok",
  "service": "<service-name>",
  "version": "<version>",
  "uptime": "<seconds>",
  "dependencies": {
    "database": "connected",
    "cache": "connected"
  }
}
```

#### Dockerfile
```dockerfile
# Multi-stage build
FROM node:20-slim AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-slim AS runner
WORKDIR /app
RUN addgroup --system app && adduser --system --ingroup app app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
USER app
EXPOSE 3000
HEALTHCHECK CMD curl -f http://localhost:3000/health || exit 1
CMD ["node", "dist/index.js"]
```
Adapt for the project's actual stack.

#### Configuration
- Load all config from environment variables
- Validate required vars at startup (fail fast if missing)
- Use `.env.example` with full documentation

#### Logging
- Structured JSON logging (not console.log)
- Include: timestamp, level, service name, request ID, message
- Log levels: debug, info, warn, error

#### Error Handling
- Global error handler that catches unhandled errors
- Graceful shutdown on SIGTERM/SIGINT
- Return structured error responses

### 4. Integration

- Add service to `docker-compose.yml` (if exists)
- Add to service registry/discovery (if applicable)
- Wire up to API gateway (if applicable)
- Add health endpoint to `docs/oncall-setup.md` monitoring list
- Document in `docs/architecture.md`

### 5. Verify

- Service starts without errors
- Health endpoint returns 200
- Docker build succeeds
- Tests pass

### 6. Report

Present:
- Files created
- How to run: `docker compose up <service-name>` or direct command
- Health endpoint URL
- Next steps (add routes, connect to database, etc.)
