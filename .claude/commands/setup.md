---
description: Initialize a new project from this template; also `onboard` (explain the project to a new contributor) and `env` (audit environment variables)
argument-hint: [setup|onboard|env]
allowed-tools: Bash, Read, Grep, Glob, Edit, Write
---

# Setup, Onboard and Env

Argument: `$ARGUMENTS`. Default = `setup` (new project initialization). `onboard` explains architecture and how to contribute. `env` validates environment variables.


---

## Mode: setup

Guided setup for initializing a new project from this template.

### Step 1: Gather Project Info

Ask the user for:
1. **Project name** — What's this project called?
2. **Description** — One-line description of what it does
3. **Tech stack** — Framework, language, database, key dependencies (provide common options: React/Next.js/Vue + TypeScript, Python/FastAPI/Django, etc.)
4. **Architecture** — Monolith, microservices, serverless, or jamstack?
5. **Target platforms** — Web, mobile (iOS/Android), desktop, API-only?

### Step 2: Populate CLAUDE.md

Update `CLAUDE.md` with the gathered information:
- Replace `{{PROJECT_NAME}}` with the project name
- Fill in Project Overview, Tech Stack, Architecture sections
- Add appropriate build/run/test commands for the chosen stack
- Add stack-specific conventions

### Step 3: Update Template Files

- Replace `{{PROJECT_NAME}}` in `Features.md` and `NextSteps.md`
- Update `NextSteps.md` with initial setup steps specific to the chosen stack

### Step 4: Configure .claudeignore

Review `.claudeignore` and add/remove patterns specific to the chosen stack:
- Add framework-specific build outputs
- Add framework-specific generated files
- Remove patterns that don't apply

### Step 5: Configure Settings

Review `.claude/settings.json` and adjust:
- Add stack-specific safe commands to permission allowlist
- Adjust hooks for the chosen linter/formatter

### Step 6: Initialize Project

If the user wants, help scaffold the initial project:
- Run the framework's init command (e.g., `npx create-next-app`, `pip install`, etc.)
- Set up the initial directory structure
- Install dependencies
- Initialize git if not already done
- Create initial commit

### Step 7: Configure CI

Update `.github/workflows/ci.yml` with the correct:
- Language/runtime version
- Install command
- Build command
- Test command
- Lint command

### Step 8: Verify

- Run the build command
- Run the test command (if tests exist)
- Confirm all template placeholders are replaced

### Step 9: Report

Summarize what was set up and suggest the first feature to build.

---

## Mode: onboard

Comprehensive project onboarding that goes beyond `/reinit` to explain architecture, decisions, patterns, and how to contribute effectively.

### Step 1: Project Overview

Read and present:
1. `CLAUDE.md` — Project identity, stack, and conventions
2. `HardRules.md` — Non-negotiable rules
3. `Features.md` — What's been built and what's planned
4. `NextSteps.md` — Current state and immediate priorities

### Step 2: Architecture Deep Dive

Analyze the codebase structure:
1. Map the directory structure and explain each top-level directory's purpose
2. Identify entry points and explain the application flow
3. Trace a typical request/response through the system
4. Document key abstractions, services, and their relationships
5. Read `docs/architecture.md` if it exists

### Step 3: Key Patterns & Conventions

Identify and explain the project's patterns:
1. How components/modules are structured
2. State management approach
3. API communication patterns
4. Error handling conventions
5. Testing patterns and where tests live
6. Naming conventions in practice

### Step 4: Development Workflow

Explain how to work in this project:
1. How to run the project locally
2. How to run tests
3. Available slash commands and when to use each
4. Available agents and when to invoke each
5. The session protocol (NextSteps → work → update NextSteps)
6. How to use `/plan` before building, `/review` before committing, `/ship` to deploy

### Step 5: Critical Files Map

Create a map of the most important files:
```
### Critical Files
| File | Purpose | When to Read |
|------|---------|-------------|
```

### Step 6: Known Gotchas

Identify and document:
- Common pitfalls in the codebase
- Non-obvious dependencies between components
- Environment-specific quirks
- Things that look wrong but are intentional (and why)

### Step 7: Summary

Provide a concise "cheat sheet" the developer can reference:
- 5-line project summary
- Key commands to remember
- First thing to do to start contributing
- Who/what to ask when stuck

---

## Mode: env

You are auditing and managing environment variables. Follow these steps.

### 1. Scan Codebase for Env Var Usage

Search the codebase for all environment variable references:
- Node.js: `process.env.VAR_NAME`, `process.env['VAR_NAME']`
- Python: `os.getenv('VAR_NAME')`, `os.environ['VAR_NAME']`, `os.environ.get('VAR_NAME')`
- Go: `os.Getenv("VAR_NAME")`
- General: `.env` file parsing, config libraries

Build a list of all referenced env vars with:
- Variable name
- File(s) where referenced
- Whether it has a default/fallback value
- Whether it appears required (no fallback, used in critical path)

### 2. Compare Against .env.example

Read `.env.example` (create if it doesn't exist) and compare:
- **Missing from .env.example**: Vars used in code but not documented → ADD them
- **Extra in .env.example**: Vars documented but not referenced in code → FLAG for removal
- **Missing descriptions**: Vars without comments explaining their purpose → ADD descriptions

### 3. Validate Current Environment

If `.env` or `.env.local` exists, check:
- All required vars are set (not empty)
- No placeholder values left (e.g., `your-api-key-here`, `changeme`, `xxx`)
- URLs are properly formatted
- Numeric values are valid numbers
- Boolean values are consistent format (true/false, not 1/0 mixed with true/false)

### 4. Cross-Environment Audit

If the user has access to staging/production configs, compare:
- All required vars present in every environment
- No development-only vars leaked to production (DEBUG=true, verbose logging)
- No production secrets present in development configs
- URL values point to correct environment (no staging URLs in production)

### 5. Generate/Update .env.example

Write a comprehensive `.env.example` with:
```bash
# ===========================
# {{PROJECT_NAME}} Environment Variables
# ===========================

# --- Required ---
# DATABASE_URL=postgresql://user:password@localhost:5432/dbname
# Description: PostgreSQL connection string
# Where to get: Create a local PostgreSQL database

# --- Optional ---
# LOG_LEVEL=info
# Description: Application log level (debug, info, warn, error)
# Default: info
```

For each variable include:
- Whether it's required or optional
- Description of what it does
- Example value (not a real secret)
- Where to obtain the value
- What breaks if it's missing

### 6. Security Check

Flag any potential issues:
- Secrets that appear to be committed (actual API keys, passwords in `.env`)
- `.env` files not in `.gitignore`
- Secrets in plain text in config files
- Environment variables with overly broad permissions

### Report

Present:
- Total env vars found in code: N
- Documented in .env.example: N
- Missing documentation: N (list them)
- Unused in .env.example: N (list them)
- Security concerns: N (list them)
- Changes made to .env.example
