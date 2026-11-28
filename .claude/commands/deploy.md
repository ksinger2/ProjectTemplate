---
description: Production deployment with pre-flight checks and monitoring; `rollback` reverts a deployment (and optionally a migration)
argument-hint: [deploy|rollback] [version]
allowed-tools: Bash, Read, Grep, Glob, Edit, Agent
disable-model-invocation: true
---

# Deploy and Rollback

Argument: `$ARGUMENTS`. Default = deploy. `rollback [version]` = versioned rollback. Never run without the user explicitly invoking this command.


---

## Mode: deploy

Structured deployment with pre-flight checks, build verification, and monitoring.

### Step 1: Pre-Flight Checks

Run these checks before deploying:

1. **Git state**: Ensure working directory is clean, on the correct branch
2. **Tests**: Run the full test suite — all must pass
3. **Build**: Run production build — must succeed
4. **Lint**: Run linter — no errors allowed
5. **Security**: Launch the **security-reviewer** agent on recent changes
6. **Dependencies**: Run dependency audit (`npm audit`, `pip audit`, etc.)

If ANY check fails, stop and report the failure. Do not proceed.

### Step 2: Deployment Checklist

Use the `deployment-checklist` skill to verify:
- [ ] All environment variables set for target
- [ ] Database migrations ready and tested
- [ ] Feature flags configured
- [ ] Rollback plan documented
- [ ] Previous working version identified

### Step 3: Tag Release

1. Determine version number (check existing tags, follow semver)
2. Create a git tag: `git tag -a vX.Y.Z -m "Release vX.Y.Z: [summary]"`
3. Generate changelog from commits since last tag

### Step 4: Deploy

Execute the deployment command configured in `CLAUDE.md`.
If no deploy command is configured, provide instructions for common platforms:
- Vercel: `vercel --prod`
- Netlify: `netlify deploy --prod`
- Docker: `docker build && docker push`
- Custom: Ask the user

### Step 5: Post-Deploy Verification

1. Run smoke tests against production URL
2. Check health endpoint
3. Verify critical user flows
4. Monitor error rates for 15 minutes

### Step 6: Report

```
### Deployment Report

#### Version: vX.Y.Z
#### Environment: [production/staging]
#### Status: [SUCCESS/FAILED/ROLLED BACK]

#### Pre-Flight Results
- Tests: ✅/❌
- Build: ✅/❌
- Lint: ✅/❌
- Security: ✅/❌
- Deps audit: ✅/❌

#### Post-Deploy
- Health check: ✅/❌
- Smoke tests: ✅/❌
- Error rate: [normal/elevated]

#### Rollback
If needed: [rollback command/instructions]
```

---

## Mode: rollback

You are performing a production rollback. Speed matters — follow this protocol precisely.

### 1. Assess

Determine rollback scope:
- **Code only**: Revert to previous deployed version
- **Code + migration**: Revert code AND rollback database migration
- **Config only**: Revert configuration change

Ask the user if unclear. Default to code-only rollback (safest).

### 2. Identify Target Version

```bash
# List recent tags/versions
git tag --sort=-v:refname | head -10

# Show what changed between current and previous
git log --oneline $(git describe --tags --abbrev=0 HEAD~1)..HEAD
```

Present the target rollback version to the user for confirmation.

### 3. Execute Rollback

#### Code Rollback
```bash
# Option A: Revert the breaking commits
git revert HEAD~N..HEAD --no-edit

# Option B: Deploy previous tag directly
# Use the deploy workflow with the target version
```

#### Database Rollback (if needed)
- **Only if the user explicitly confirmed migration rollback**
- Run the DOWN migration for the last applied migration
- Verify schema state after rollback
- **WARNING**: Data migrations may not be fully reversible — flag this risk

#### Config Rollback
- Revert config files to previous state
- Restart services to pick up config changes

### 4. Deploy Rolled-Back Version

Use the project's deploy workflow:
1. Deploy to staging first (if time permits and not P1)
2. Verify staging health
3. Deploy to production
4. Verify production health

For P1 incidents: deploy directly to production, verify immediately.

### 5. Verify

Run health checks from `docs/oncall-setup.md`:
- All health endpoints return 200
- Response times within normal range
- No error spikes in logs
- Critical user flows functional

### 6. Notify

Send notifications through configured channels:
- What was rolled back and why
- Which version is now deployed
- Whether the issue is fully resolved or mitigated
- Next steps (investigation, fix-forward plan)

Create a GitHub issue if one doesn't exist:
```bash
gh issue create --title "Rollback: <description>" --label "incident" --body "<details>"
```

### 7. Post-Rollback

- Log the rollback in `docs/incidents.log`
- Determine fix-forward plan: what needs to change before re-deploying
- Assign investigation to appropriate agent/engineer
- Schedule post-incident review if P1/P2

### Safety

- **NEVER** rollback without verifying the target version is known-good
- **NEVER** rollback database migrations without explicit user approval
- **NEVER** force-push to main — use revert commits
- If unsure about scope, rollback less (code only) and investigate
