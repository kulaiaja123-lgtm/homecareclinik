# Threat Model — Klinik Care One Medisline

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0, Backend Architecture v1.0, API Spec v1.0, Security Rules v1.0
> **Methodology:** STRIDE (Spoofing, Tampering, Repudiation, Information Disclosure, DoS, Elevation of Privilege)
> **Standard:** OWASP Top 10 (2021), MITRE ATT&CK Framework
> **Status:** MVP + Phase 2 Threat Analysis

---

## 1. System Overview

### 1.1 System Architecture for Threat Analysis

```
┌─────────────────────────────────────────────────────────────────────┐
│                          Trust Boundary: Internet                    │
└──────────────────────────────┬──────────────────────────────────────┘
                               │ HTTPS
                               ▼
┌─────────────────────────────────────────────────────────────────────┐
│                       Trust Boundary: CDN / Edge                     │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                     Vercel Edge Network                        │  │
│  │  ┌──────────────┐  ┌──────────────────┐  ┌───────────────┐   │  │
│  │  │ Static SSG   │  │ Serverless       │  │ API Route     │   │  │
│  │  │ Pages        │  │ Functions        │  │ Handlers      │   │  │
│  │  │ (Home, Blog, │  │ (SSR, ISR)       │  │ (/api/*)      │   │  │
│  │  │  Services)   │  │                  │  │               │   │  │
│  │  └──────────────┘  └──────────────────┘  └───────┬───────┘   │  │
│  └───────────────────────────────────────────────────┼───────────┘  │
└──────────────────────────────────────────────────────┼──────────────┘
                                                       │ TLS
                                                       ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    Trust Boundary: Database                          │
│  ┌────────────────────┐  ┌──────────────────┐                       │
│  │   PostgreSQL       │  │   Supabase       │                       │
│  │   (Application DB) │  │   Auth (Phase 2) │                       │
│  └────────────────────┘  └──────────────────┘                       │
└─────────────────────────────────────────────────────────────────────┘
                               │
                    External Services (HTTPS)
         ┌──────────────────┼──────────────────┐
         ▼                  ▼                  ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────────┐
│  WhatsApp    │  │  Google      │  │  Email Service   │
│  (wa.me API) │  │  Analytics   │  │  (Resend)        │
└──────────────┘  └──────────────┘  └──────────────────┘
```

### 1.2 Data Assets

| Asset ID | Asset | Sensitivity | Location |
|----------|-------|-------------|----------|
| DA-01 | Patient names, phone numbers | Confidential | Database (bookings) |
| DA-02 | Contact form submissions (name, email, message) | Confidential | Database (contact_submissions) |
| DA-03 | User passwords (hashed) | Secret | Database (users.password_hash) |
| DA-04 | JWT access tokens | Confidential | Client memory |
| DA-05 | Refresh tokens (hashed) | Secret | Database (refresh_tokens) |
| DA-06 | JWT signing secrets | Secret | Environment variables |
| DA-07 | Database connection string | Secret | Environment variables |
| DA-08 | Email service API keys | Secret | Environment variables |
| DA-09 | Analytics event data | Internal | Database (analytics_events) |
| DA-10 | Blog content, service catalog | Public | SSG pages / Database |
| DA-11 | Clinic photos, team photos | Public | CDN / Vercel Blob |
| DA-12 | WhatsApp phone number | Public | Code constant |

### 1.3 Entry Points

| Entry Point | Protocol | Auth Required | Risk Level |
|-------------|----------|--------------|------------|
| Static pages (Home, Services, Blog, About, Contact) | HTTPS | No | Low |
| `POST /api/contact` | HTTPS JSON | No | Medium |
| `POST /api/booking` | HTTPS JSON | No | Medium |
| `POST /api/analytics/events` | HTTPS JSON | No | Low |
| `GET /api/services`, `GET /api/blog` | HTTPS | No | Low |
| `POST /api/auth/login` (Phase 2) | HTTPS JSON | No | High |
| `POST /api/auth/register` (Phase 2) | HTTPS JSON | No | Medium |
| `POST /api/auth/refresh` (Phase 2) | HTTPS Cookie | Cookie | High |
| Authenticated API endpoints (Phase 2) | HTTPS JSON | Bearer JWT | Medium |
| `POST /api/payments/webhook` (Phase 2) | HTTPS JSON | Gateway signature | High |
| Google Maps embed iframe | HTTPS iframe | No | Low |
| WhatsApp redirect (`wa.me`) | HTTPS redirect | No | Low |

---

## 2. STRIDE Threat Analysis

### 2.1 Spoofing (Impersonation)

| Threat ID | Threat | Target | Risk | Mitigation | Status |
|-----------|--------|--------|------|------------|--------|
| T-SP-01 | Attacker registers with another person's email | Registration endpoint | Medium | Email verification link before account activation | Phase 2 |
| T-SP-02 | Attacker uses stolen JWT to impersonate user | API endpoints | High | Short JWT expiry (15 min), refresh token rotation, logout invalidates all tokens | Phase 2 |
| T-SP-03 | Attacker forges booking with fake patient info | Booking endpoint | Medium | MVP: acceptable (public form). Phase 2: authenticated booking | MVP/Phase 2 |
| T-SP-04 | Phishing site mimicking clinic login page | User credentials | High | CSP `form-action` restricts form targets, HSTS prevents downgrade, user education | Phase 2 |
| T-SP-05 | Attacker spoofs payment gateway webhook | Payment webhook | High | HMAC signature verification on webhook payload, IP allowlisting | Phase 2 |
| T-SP-06 | Email spoofing (attacker sends email as clinic) | Patient trust | Medium | SPF, DKIM, DMARC records on clinic domain | Phase 2 |

### 2.2 Tampering (Unauthorized Modification)

| Threat ID | Threat | Target | Risk | Mitigation | Status |
|-----------|--------|--------|------|------------|--------|
| T-TM-01 | Attacker modifies booking data in transit | API request | Low | HTTPS/TLS encryption (Vercel auto-SSL) | MVP |
| T-TM-02 | Attacker tampers with JWT payload | Access token | Low | JWT signature verification (HS256 with secret) | Phase 2 |
| T-TM-03 | SQL injection to modify database records | Database | Low | Prisma ORM parameterized queries, Zod input validation, CHECK constraints | MVP |
| T-TM-04 | Attacker modifies another user's booking status | Booking status | High | RBAC (STAFF/ADMIN only), resource ownership checks in service layer | Phase 2 |
| T-TM-05 | Attacker modifies review text after submission | Review records | Low | Reviews stored in DB with no client-side edit capability, admin-only moderation | Phase 2 |
| T-TM-06 | Man-in-the-middle modifies Google Maps embed | iframe content | Low | HTTPS iframe source, CSP `frame-src` restriction | MVP |
| T-TM-07 | Attacker modifies contact form submission in transit | API request | Low | HTTPS/TLS encryption | MVP |

### 2.3 Repudiation (Denial of Actions)

| Threat ID | Threat | Target | Risk | Mitigation | Status |
|-----------|--------|--------|------|------------|--------|
| T-RP-01 | Patient denies making a booking | Booking record | Medium | Booking logged with timestamp, IP, user agent, service, date. Phase 2: authenticated with userId | MVP/Phase 2 |
| T-RP-02 | User denies submitting contact form | Contact submission | Low | Submission logged with timestamp, IP, message hash for dedup | MVP |
| T-RP-03 | Admin denies changing booking status | Audit trail | Medium | `audit_logs` table records old/new data, userId, IP, timestamp. Immutable (no UPDATE/DELETE RLS policy) | Phase 2 |
| T-RP-04 | Attacker denies making payment | Payment record | High | Payment gateway provides signed transaction receipt, `gateway_payment_id` unique constraint | Phase 2 |

### 2.4 Information Disclosure (Data Leakage)

| Threat ID | Threat | Target | Risk | Mitigation | Status |
|-----------|--------|--------|------|------------|--------|
| T-ID-01 | Error response exposes stack trace or DB schema | API error response | High | Generic error messages, stack traces logged server-side only, `AppError` hierarchy | MVP |
| T-ID-02 | API response includes password hash or internal IDs | User data response | High | Response mapper excludes sensitive fields, never return `passwordHash` | Phase 2 |
| T-ID-03 | Patient PII exposed in URL parameters | Browser history, logs | Medium | No PII in URL params. WA redirect is user-initiated with explicit consent | MVP |
| T-ID-04 | JWT secret leaked via source code | Environment variable | Critical | `.env` in `.gitignore`, secrets in Vercel environment config, no hardcoded secrets | MVP |
| T-ID-05 | Patient phone numbers in application logs | Log files | Medium | `anonymize()` helper hashes PII before logging | MVP |
| T-ID-06 | Database exposed via public network | PostgreSQL | Critical | Supabase/Neon managed DB with private networking, connection pooling, TLS required | Phase 2 |
| T-ID-07 | Admin dashboard data accessible without auth | Admin API | Critical | RBAC: ADMIN-only endpoints, auth middleware, RLS policies | Phase 2 |
| T-ID-08 | Source code repository leaked | GitHub | High | Private repository, no secrets in code, Dependabot alerts, code review | MVP |
| T-ID-09 | Client-side JavaScript exposes internal API structure | Browser DevTools | Low | API responses contain only necessary data, no internal field names exposed | MVP |
| T-ID-10 | Google Analytics exposes patient behavior patterns | GA4 dashboard | Low | GA4 configured to not collect PII, IP anonymization enabled | MVP |

### 2.5 Denial of Service (DoS)

| Threat ID | Threat | Target | Risk | Mitigation | Status |
|-----------|--------|--------|------|------------|--------|
| T-DS-01 | Volumetric DDoS attack on website | Vercel infrastructure | Medium | Vercel DDoS protection at edge, automatic scaling, CDN caching | MVP |
| T-DS-02 | Application-layer DoS via form spam | Contact/booking API | Medium | Rate limiting: 5/15min contact, 10/15min booking per IP | MVP |
| T-DS-03 | Analytics endpoint flood | Analytics API | Low | Rate limiting: 60/1min per IP, batch support (10 events/request) | MVP |
| T-DS-04 | Brute force login attack | Auth login endpoint | High | Rate limiting: 5/15min per IP, 10/1hr per email, generic error messages | Phase 2 |
| T-DS-05 | Database connection exhaustion | PostgreSQL | Medium | Prisma connection pooling (max 10 connections), query timeout (30s) | Phase 2 |
| T-DS-06 | Slowloris attack (slow HTTP requests) | Vercel serverless | Low | Vercel serverless timeout (10s), automatic request termination | MVP |
| T-DS-07 | Large payload attack (oversized request body) | API routes | Low | Body size limit: 1MB maximum, Content-Length header check | MVP |
| T-DS-08 | Registration spam (fake accounts) | Registration endpoint | Medium | Rate limiting: 3/1hr per IP, CAPTCHA (Phase 2+), email verification | Phase 2 |

### 2.6 Elevation of Privilege

| Threat ID | Threat | Target | Risk | Mitigation | Status |
|-----------|--------|--------|------|------------|--------|
| T-EP-01 | Patient self-promotes to ADMIN role | User role | Critical | No self-assignment endpoint; role changes only by ADMIN; registration always sets PATIENT | Phase 2 |
| T-EP-02 | Attacker exploits IDOR to access admin endpoints | API endpoints | High | Auth middleware checks role on every protected endpoint before handler executes | Phase 2 |
| T-EP-03 | JWT payload tampering to change role claim | Access token | High | JWT signature verification; role extracted from verified token, not from client | Phase 2 |
| T-EP-04 | SQL injection to escalate privileges | Database | Low | Prisma ORM prevents SQL injection; no raw SQL with user input | MVP |
| T-EP-05 | Attacker accesses Supabase dashboard | Database admin | Critical | Supabase 2FA enforced, limited admin accounts, IP allowlisting | Phase 2 |
| T-EP-06 | Server-side request forgery (SSRF) via URL parameter | Internal services | Medium | No user-supplied URLs processed server-side; WhatsApp URL uses hardcoded base | MVP |
| T-EP-07 | Path traversal via file upload (Phase 2+) | File system | Medium | File type whitelist, filename sanitization, Vercel Blob storage (no local filesystem) | Phase 2 |
| T-EP-08 | Attacker accesses Vercel deployment dashboard | Deployment config | Critical | Vercel team access controls, 2FA enforced, limited member roles | MVP |

---

## 3. OWASP Top 10 (2021) Mapping

### 3.1 Threat-to-OWASP Matrix

| OWASP Category | Related Threats | Primary Mitigation | Residual Risk |
|---------------|----------------|-------------------|---------------|
| **A01: Broken Access Control** | T-TM-04, T-ID-07, T-EP-01, T-EP-02 | RBAC middleware, RLS policies, ownership checks | Low |
| **A02: Cryptographic Failures** | T-ID-03, T-ID-04, T-ID-06 | HTTPS-only, bcrypt hashing, env var secrets | Low |
| **A03: Injection** | T-TM-03, T-EP-04, T-EP-06 | Prisma ORM, Zod validation, CSP headers | Low |
| **A04: Insecure Design** | T-DS-02, T-DS-04, T-DS-08 | Rate limiting, input validation, defense-in-depth | Low |
| **A05: Security Misconfiguration** | T-ID-01, T-ID-08 | Security headers, `.gitignore`, Vercel config | Low |
| **A06: Vulnerable Components** | Supply chain attacks | `npm audit`, Dependabot, lock files | Medium |
| **A07: Auth Failures** | T-SP-01, T-SP-02, T-DS-04 | JWT + refresh tokens, rate limiting, bcrypt | Low |
| **A08: Data Integrity Failures** | T-TM-01, T-TM-05, T-TM-06 | HTTPS, signed JWT, DB integrity constraints | Low |
| **A09: Logging Failures** | T-RP-01, T-RP-03, T-RP-04 | Structured logging, audit_logs, PII anonymization | Low |
| **A10: SSRF** | T-EP-06 | No user-supplied URLs, hardcoded WhatsApp base | Low |

---

## 4. Attack Surface Analysis

### 4.1 Attack Surface by Component

```
ATTACK SURFACE MAP

Internet ──────────────────────────────────────────────────────────
  │
  ├── [STATIC PAGES] ── Low Risk
  │   ├── SSG-rendered HTML (no dynamic processing)
  │   ├── Client-side JavaScript (React hydration)
  │   └── Google Fonts, GA4 script tags
  │
  ├── [API: POST /api/contact] ── Medium Risk
  │   ├── Input: nama, email, pesan, source
  │   ├── Mitigation: Zod validation, rate limit (5/15min)
  │   └── Data flow: API → DB → Email notification
  │
  ├── [API: POST /api/booking] ── Medium Risk
  │   ├── Input: layanan, tanggal, nama, nomorHp
  │   ├── Mitigation: Zod validation, rate limit (10/15min)
  │   └── Data flow: API → DB → WhatsApp URL generation
  │
  ├── [API: POST /api/analytics/events] ── Low Risk
  │   ├── Input: event, properties, sessionId
  │   ├── Mitigation: Zod enum validation, rate limit (60/1min)
  │   └── Data flow: API → DB (write-only, no PII)
  │
  ├── [API: GET /api/services, /api/blog] ── Low Risk
  │   ├── Output: static service/blog data
  │   └── Mitigation: read-only, rate limit (100/1min)
  │
  ├── [API: POST /api/auth/*] ── High Risk (Phase 2)
  │   ├── Input: email, password, name, phone
  │   ├── Mitigation: bcrypt, JWT, rate limit, rotation
  │   └── Data flow: API → DB → Token generation
  │
  ├── [API: Authenticated endpoints] ── Medium Risk (Phase 2)
  │   ├── Input: JWT token + request body
  │   ├── Mitigation: Auth middleware, RBAC, ownership checks
  │   └── Data flow: API → Service → Repository → DB
  │
  ├── [EXTERNAL: wa.me] ── Low Risk
  │   ├── User-initiated redirect (browser leaves our domain)
  │   └── Mitigation: hardcoded URL, encodeURIComponent()
  │
  ├── [EXTERNAL: Google Maps iframe] ── Low Risk
  │   ├── Sandboxed iframe, CSP frame-src restriction
  │   └── Mitigation: sandbox attribute, CSP
  │
  └── [EXTERNAL: Google Analytics] ── Low Risk
      ├── Script tag from googletagmanager.com
      └── Mitigation: CSP script-src allowlist, no PII sent
```

### 4.2 Data Flow Risk Assessment

| Data Flow | Source | Destination | Sensitivity | Encryption | Risk |
|-----------|--------|-------------|-------------|------------|------|
| Contact form submission | Browser | API -> DB -> Email | Confidential | TLS in transit, bcrypt at rest | Low |
| Booking form submission | Browser | API -> DB -> WA URL | Confidential | TLS in transit | Low |
| Analytics event | Browser | API -> DB | Internal | TLS in transit | Low |
| JWT access token | API | Browser (header) | Confidential | TLS in transit, memory-only storage | Medium |
| Refresh token | API | Browser (cookie) | Secret | TLS in transit, HttpOnly cookie | Medium |
| Password | Browser | API -> DB | Secret | TLS in transit, bcrypt hash | Low |
| Patient PII (phone, name) | Browser | API -> DB | Confidential | TLS in transit, anonymized in logs | Medium |
| WhatsApp redirect URL | API | Browser -> wa.me | Public (user-initiated) | HTTPS | Low |

---

## 5. Threat Risk Scoring

### 5.1 Risk Calculation Method

| Factor | Score |
|--------|-------|
| **Likelihood** | 1 (Rare) to 5 (Frequent) |
| **Impact** | 1 (Negligible) to 5 (Critical) |
| **Risk Score** | Likelihood x Impact |

| Risk Score | Rating | Action |
|-----------|--------|--------|
| 1-4 | Low | Accept and monitor |
| 5-9 | Medium | Mitigate within sprint |
| 10-15 | High | Mitigate immediately |
| 16-25 | Critical | Mitigate before launch |

### 5.2 Threat Risk Register

| Threat ID | Threat | Likelihood | Impact | Risk Score | Rating | Mitigation Status |
|-----------|--------|-----------|--------|-----------|--------|------------------|
| T-SP-02 | Stolen JWT impersonation | 2 | 5 | 10 | High | MITIGATED (short expiry, rotation) |
| T-SP-04 | Phishing login page | 3 | 4 | 12 | High | MITIGATED (CSP, HSTS, education) |
| T-SP-05 | Webhook spoofing | 2 | 5 | 10 | High | MITIGATED (HMAC signature) |
| T-TM-04 | Unauthorized status change | 2 | 4 | 8 | Medium | MITIGATED (RBAC, ownership) |
| T-ID-01 | Stack trace in error response | 2 | 3 | 6 | Medium | MITIGATED (generic errors) |
| T-ID-04 | JWT secret in source code | 1 | 5 | 5 | Medium | MITIGATED (.gitignore, CI check) |
| T-ID-06 | Public database exposure | 1 | 5 | 5 | Medium | MITIGATED (managed DB, private net) |
| T-ID-07 | Unauth admin dashboard | 2 | 5 | 10 | High | MITIGATED (RBAC, middleware) |
| T-DS-02 | Form spam DoS | 4 | 2 | 8 | Medium | MITIGATED (rate limiting) |
| T-DS-04 | Brute force login | 4 | 4 | 16 | Critical | MITIGATED (rate limit, lockout) |
| T-DS-08 | Registration spam | 3 | 2 | 6 | Medium | MITIGATED (rate limit, CAPTCHA) |
| T-EP-01 | Self-promotion to ADMIN | 2 | 5 | 10 | High | MITIGATED (no self-assign endpoint) |
| T-EP-02 | IDOR on admin endpoints | 3 | 4 | 12 | High | MITIGATED (auth middleware) |
| T-EP-03 | JWT role tampering | 2 | 5 | 10 | High | MITIGATED (signature verification) |
| T-EP-05 | Supabase dashboard access | 1 | 5 | 5 | Medium | MITIGATED (2FA, IP allowlist) |
| T-EP-08 | Vercel dashboard access | 1 | 5 | 5 | Medium | MITIGATED (2FA, team roles) |

---

## 6. Supply Chain Threats

### 6.1 Third-Party Dependencies

| Dependency | Risk | Mitigation |
|-----------|------|------------|
| `next` (Next.js) | Vulnerability in SSR/SSG pipeline | Pin version, `npm audit`, Dependabot |
| `jose` (JWT library) | Token bypass vulnerability | Pin version, monitor security advisories |
| `bcrypt` | Hashing weakness | Pin version, use cost factor >= 12 |
| `zod` | Validation bypass | Pin version, comprehensive test coverage |
| `prisma` | SQL injection or ORM bypass | Pin version, avoid raw SQL, monitor advisories |
| `react-hook-form` | Client-side validation bypass | Server-side re-validation with Zod |
| Google Tag Manager | Script injection via GTM compromise | CSP restricts `script-src`, GTM account security |
| Google Fonts | Font loading tracking/fingerprinting | Self-host fonts (Phase 2) or use `preconnect` |
| Resend (email) | Email delivery compromise | API key rotation, DMARC/SPF/DKIM |

### 6.2 Infrastructure Dependencies

| Service | Risk | Mitigation |
|---------|------|------------|
| Vercel (hosting) | Platform outage or compromise | Multi-region deployment, Vercel SOC 2 compliance |
| Supabase/Neon (database) | Data breach or outage | Managed backups, encryption at rest, private networking |
| WhatsApp (wa.me) | API change or blocking | Fallback: display phone number for manual dial |
| Google Maps | Embed API change | Fallback: static map image with address text |

---

## 7. Incident Response Plan

### 7.1 Incident Severity Levels

| Level | Definition | Response Time | Example |
|-------|-----------|--------------|---------|
| **P1 - Critical** | Active data breach, credential compromise | Immediate (< 1 hour) | JWT secret leaked, database exposed |
| **P2 - High** | Service degradation, unauthorized access detected | < 4 hours | Brute force detected, admin endpoint accessed |
| **P3 - Medium** | Suspicious activity, vulnerability discovered | < 24 hours | New CVE in dependency, unusual traffic pattern |
| **P4 - Low** | Minor security event, informational | < 72 hours | Failed login spike, rate limit triggers |

### 7.2 Response Procedures

#### P1: Active Data Breach

```
1. DETECT    - Identify scope: which data, how many users, time window
2. CONTAIN   - Rotate ALL secrets (JWT_SECRET, DB password, API keys)
             - Invalidate all refresh tokens (DELETE FROM refresh_tokens)
             - Disable affected endpoints if necessary
3. ERADICATE - Patch the vulnerability
             - Audit logs for unauthorized access
             - Verify no persistent backdoors
4. RECOVER   - Restore from known-good backup if needed
             - Re-enable services with patches
             - Monitor for re-exploitation
5. NOTIFY    - Notify affected users within 72 hours (GDPR/Indonesian PDP Law)
             - Document incident for regulatory compliance
6. REVIEW    - Post-mortem within 48 hours
             - Update threat model with new findings
             - Implement additional mitigations
```

#### P2: Unauthorized Access Detected

```
1. IDENTIFY  - Determine which accounts/endpoints were accessed
2. LOCK      - Force-logout affected accounts (delete refresh tokens)
             - Temporarily increase rate limit strictness
3. INVESTIGATE - Review audit_logs for scope
               - Check for lateral movement
4. FIX       - Patch the access vector
5. MONITOR   - Increased monitoring on affected areas for 30 days
```

#### P3: Vulnerability Discovered

```
1. ASSESS    - Determine if vulnerability is exploitable in our context
2. PRIORITIZE - Score using CVSS if applicable
3. PATCH     - Update dependency or apply workaround
4. TEST      - Verify patch doesn't break functionality
5. DEPLOY    - Deploy patch to production
6. VERIFY    - Confirm vulnerability is mitigated
```

---

## 8. Security Review Cadence

### 8.1 Review Schedule

| Review Type | Frequency | Scope | Owner |
|------------|-----------|-------|-------|
| Dependency audit (`npm audit`) | Every deployment | All npm packages | Developer |
| Code security review | Every PR | Changed files | Senior Developer |
| Threat model update | Quarterly | Full system | Security Architect |
| Penetration test | Annually | Full application | External Security Firm |
| Infrastructure review | Quarterly | Vercel, Supabase, DNS | DevOps |
| Access review | Monthly | Team member access to Vercel/Supabase | Project Manager |

### 8.2 Continuous Security Monitoring

| Metric | Tool | Alert Threshold |
|--------|------|----------------|
| Error rate (5xx) | Vercel Analytics | > 5% over 5 minutes |
| Failed login rate | Custom log analysis | > 50 failures per hour |
| Rate limit triggers | Pino log analysis | > 100 triggers per hour |
| Unusual API patterns | GA4 custom reports | Anomaly detection |
| Certificate expiry | Vercel auto-monitoring | < 14 days remaining |
| Dependency vulnerabilities | Dependabot / Snyk | Any Critical/High |

---

## 9. Threat Model Maintenance

### 9.1 Update Triggers

The threat model MUST be updated when:

- New API endpoints are added
- New external services are integrated
- Authentication/authorization model changes
- Infrastructure changes (new hosting, new database)
- A security incident occurs
- New OWASP Top 10 is published
- Major framework version upgrade (e.g., Next.js 14 -> 15)

### 9.2 Version History

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0 | 2026-06-19 | Initial threat model (MVP + Phase 2) | Senior Application Security Architect |

---

## 10. Appendix: Mitigation Implementation Priority

### 10.1 MVP Launch Blockers (Must Have)

| Priority | Mitigation | Related Threats |
|----------|-----------|----------------|
| 1 | HTTPS-only with HSTS header | T-TM-01, T-TM-06, T-TM-07 |
| 2 | Security headers (CSP, X-Frame-Options, etc.) | T-SP-04, T-ID-09 |
| 3 | Zod validation on all API inputs | T-TM-03, T-DS-07 |
| 4 | Rate limiting on all POST endpoints | T-DS-02, T-DS-03 |
| 5 | Generic error messages (no stack traces) | T-ID-01 |
| 6 | PII anonymization in logs | T-ID-05 |
| 7 | `.env` in `.gitignore` | T-ID-04 |
| 8 | Prisma ORM (no raw SQL) | T-TM-03, T-EP-04 |
| 9 | Origin validation middleware | T-SP-04 |
| 10 | WhatsApp URL hardcoded base | T-EP-06 |

### 10.2 Phase 2 Must Have

| Priority | Mitigation | Related Threats |
|----------|-----------|----------------|
| 1 | JWT + refresh token auth with rotation | T-SP-02, T-EP-03 |
| 2 | RBAC middleware on all protected endpoints | T-EP-01, T-EP-02, T-ID-07 |
| 3 | Resource ownership checks in service layer | T-TM-04 |
| 4 | Bcrypt password hashing (cost >= 12) | T-ID-02 |
| 5 | Login rate limiting (IP + email) | T-DS-04 |
| 6 | Audit log table (immutable) | T-RP-01, T-RP-03 |
| 7 | Webhook signature verification | T-SP-05 |
| 8 | Supabase RLS policies | T-ID-06, T-EP-01 |
| 9 | Email verification on registration | T-SP-01 |
| 10 | SPF/DKIM/DMARC on clinic domain | T-SP-06 |
