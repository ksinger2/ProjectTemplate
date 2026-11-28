---
description: Full security audit (OWASP, secrets, auth, infra); use `privacy` for a data-protection and GDPR/CCPA audit
argument-hint: [security|privacy]
allowed-tools: Bash, Read, Grep, Glob, Edit, Agent
---

# Security and Privacy Review

Argument: `$ARGUMENTS`. Default = security audit led by the `security-reviewer` agent. `privacy` = data-protection and compliance audit. Run both if the argument is `all`.


---

## Mode: security

Full security audit of the codebase using the security-reviewer agent and engineering team.

### Phase 1: Automated Scanning

Run available security tools:
1. **Dependency audit**: `npm audit` / `pip audit` / equivalent for the stack
2. **Secret scanning**: Search for hardcoded secrets, API keys, passwords, tokens in the codebase
   - Search patterns: `password`, `secret`, `api_key`, `apikey`, `token`, `private_key`, `AWS_`, `sk-`, `pk_`
   - Check `.env` files are in `.gitignore`
   - Check no `.env` files are committed in git history
3. **Lint security rules**: Run security-focused lint rules if configured (eslint-plugin-security, bandit, etc.)

### Phase 2: Security Agent Review

Launch the **security-reviewer** agent to audit:
1. OWASP Top 10 vulnerabilities across the entire codebase
2. Authentication and authorization implementation
3. Input validation and sanitization
4. Data encryption (at rest and in transit)
5. Session management
6. Error handling (no sensitive data in error messages)
7. API security (rate limiting, CORS, CSP headers)
8. File upload handling (if applicable)
9. SQL injection / NoSQL injection vectors
10. XSS vectors (stored, reflected, DOM-based)

### Phase 3: Backend Security Review

Launch the **backend-lead-engineer** agent to review:
1. Database security (parameterized queries, no raw SQL, proper permissions)
2. API endpoint authentication — every endpoint checked
3. Authorization — proper permission checks, no IDOR vulnerabilities
4. Rate limiting on sensitive endpoints
5. Request validation and sanitization
6. Secure headers (HSTS, X-Frame-Options, X-Content-Type-Options, CSP)
7. CORS configuration
8. Cookie security (httpOnly, secure, sameSite)

### Phase 4: Frontend Security Review

Launch the **frontend-lead-engineer** agent to review:
1. XSS prevention (no dangerouslySetInnerHTML without sanitization, proper escaping)
2. CSRF protection
3. Sensitive data handling (no tokens in localStorage, no PII in console.log)
4. Third-party script security (SRI, CSP)
5. Secure form handling (autocomplete attributes, input types)
6. Content Security Policy headers
7. Clickjacking protection

### Phase 5: Infrastructure Security

Review deployment and infrastructure:
1. Environment variables — all secrets in env vars, not in code
2. HTTPS enforcement
3. Database connection security (SSL, connection pooling)
4. Docker security (if applicable) — no root user, minimal base image
5. CI/CD security — no secrets in workflow files, proper secret management
6. Dependency pinning — lock files committed, no floating versions

### Phase 6: Security Report

```
### Security Audit Report

#### Scan Date: [date]
#### Severity Summary
- 🔴 Critical: X
- 🟠 High: X
- 🟡 Medium: X
- 🔵 Low: X
- ℹ️ Informational: X

#### Dependency Vulnerabilities
| Package | Severity | CVE | Fix Available |
|---------|----------|-----|---------------|

#### Code Vulnerabilities
| # | Severity | Category | File:Line | Description | Remediation |
|---|----------|----------|-----------|-------------|-------------|

#### Security Headers
| Header | Status | Recommendation |
|--------|--------|---------------|

#### Authentication & Authorization
- [ ] All endpoints require auth (or explicitly marked public)
- [ ] Password hashing uses bcrypt/argon2
- [ ] JWT tokens have reasonable expiry
- [ ] Refresh token rotation implemented
- [ ] Rate limiting on auth endpoints

#### Data Protection
- [ ] No secrets in code or git history
- [ ] .env files gitignored
- [ ] Sensitive data encrypted at rest
- [ ] HTTPS enforced
- [ ] No PII in logs

#### Verdict: PASS / FAIL / NEEDS REMEDIATION
[Summary and priority actions]
```

### Phase 7: Remediation

For CRITICAL and HIGH findings:
1. Create fix plan for each
2. Implement fixes with security-reviewer agent oversight
3. Re-scan after fixes to verify
4. Only mark complete when re-scan is clean

---

## Mode: privacy

Comprehensive privacy audit to ensure the application properly handles user data, meets compliance requirements, and follows data protection best practices.

### Phase 1: Data Inventory

Map all user data in the system:

1. **Data collection points**: Identify every place the app collects user data
   - Registration forms
   - Profile pages
   - Payment flows
   - Analytics/tracking
   - Third-party integrations
   - Cookies and local storage

2. **Data types collected**: Categorize all data
   - PII (name, email, phone, address)
   - Financial (payment info, billing)
   - Behavioral (analytics, usage patterns)
   - Technical (IP, device info, browser fingerprint)
   - Sensitive (health, biometric, location)

3. **Data storage locations**: Where is each data type stored?
   - Database tables/collections
   - Cache layers
   - Local storage / cookies
   - Third-party services
   - Logs and monitoring

### Phase 2: Data Flow Analysis

Launch the **backend-lead-engineer** and **security-reviewer** agents to trace:

1. **Collection → Storage**: How does data get from the user to storage?
2. **Storage → Processing**: How is stored data used?
3. **Storage → Display**: Where is user data shown back to users?
4. **Storage → Third parties**: What data is shared externally?
5. **Storage → Deletion**: How is data removed when requested?

For each flow, verify:
- Is the data encrypted in transit (HTTPS)?
- Is the data encrypted at rest?
- Is access properly authenticated/authorized?
- Is the minimum necessary data being collected?
- Are there audit logs for data access?

### Phase 3: Compliance Checklist

#### GDPR (if serving EU users)
- [ ] Privacy policy exists and is accessible
- [ ] Cookie consent banner implemented
- [ ] User can view all their data (data portability)
- [ ] User can delete their account and all data (right to erasure)
- [ ] User can export their data (right to access)
- [ ] Consent is collected before non-essential data processing
- [ ] Data processing has a legal basis documented
- [ ] Data retention periods defined
- [ ] Third-party data processors documented
- [ ] Data breach notification process defined

#### CCPA (if serving California users)
- [ ] "Do Not Sell My Personal Information" option
- [ ] Privacy policy discloses data collection categories
- [ ] User can request data deletion
- [ ] User can opt out of data sale
- [ ] No discrimination for exercising privacy rights

#### General Best Practices
- [ ] Data minimization — only collect what's needed
- [ ] Purpose limitation — only use data for stated purpose
- [ ] Storage limitation — delete data when no longer needed
- [ ] Accuracy — users can update their data
- [ ] Integrity — data is protected from unauthorized changes
- [ ] Accountability — data handling is documented

### Phase 4: Code Audit

Search the codebase for privacy concerns:

1. **Logging audit**: Search for `console.log`, `logger`, `print` — ensure no PII is logged
2. **Analytics audit**: Check analytics events for PII leakage
3. **Error reporting**: Ensure error reports don't include user data
4. **Comments/TODOs**: Check for user data in code comments
5. **Test fixtures**: Ensure test data doesn't contain real user data
6. **Local storage**: Audit what's stored in localStorage/sessionStorage/cookies
7. **API responses**: Check for over-fetching (returning more user data than needed)
8. **Search/filtering**: Ensure user data isn't exposed in URL parameters

### Phase 5: Third-Party Audit

Review all external services:

| Service | Data Shared | Purpose | DPA Signed | Privacy Policy |
|---------|------------|---------|------------|---------------|

Check:
- [ ] Data Processing Agreements (DPAs) in place
- [ ] Third parties comply with same privacy standards
- [ ] Data sharing is documented in privacy policy
- [ ] Minimum necessary data shared with each service

### Phase 6: Privacy Report

```
### Privacy Audit Report

#### Data Inventory
| Data Type | Collection Point | Storage | Retention | Encrypted |
|-----------|-----------------|---------|-----------|-----------|

#### Compliance Status
| Requirement | Status | Gap | Remediation |
|-------------|--------|-----|-------------|

#### Code Findings
| # | Severity | File:Line | Issue | Fix |
|---|----------|-----------|-------|-----|

#### Third-Party Assessment
| Service | Risk Level | Issues | Action |
|---------|-----------|--------|--------|

#### Privacy Risk Score: LOW / MEDIUM / HIGH / CRITICAL

#### Priority Actions
1. [Highest priority action]
2. ...

#### Recommendations
[Strategic privacy improvements]
```

### Phase 7: Remediation

For each finding:
1. Implement the fix
2. Verify PII is removed/protected
3. Update privacy policy if needed
4. Document the change
