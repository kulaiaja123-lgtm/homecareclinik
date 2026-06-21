# Security Rules — Klinik Care One Medisline

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0, Backend Architecture v1.0, API Spec v1.0, Business Rules v1.0
> **Standard:** OWASP Top 10 (2021), OWASP Secure Coding Practices, CIS Benchmarks
> **Status:** Production-Ready Rules for MVP + Phase 2

---

## 1. Security Rules Overview

### 1.1 Rule Categories

| Category | ID Prefix | OWASP Reference | Phase |
|----------|-----------|-----------------|-------|
| Input Validation | SR-IV | A03:2021 - Injection | MVP |
| XSS Protection | SR-XSS | A03:2021 - Injection (Cross-Site Scripting) | MVP |
| CSRF Protection | SR-CSRF | A01:2021 - Broken Access Control | MVP |
| SQL Injection Prevention | SR-SQL | A03:2021 - Injection | MVP |
| Rate Limiting | SR-RL | A04:2021 - Insecure Design | MVP |
| Transport Security | SR-TS | A02:2021 - Cryptographic Failures | MVP |
| Security Headers | SR-HDR | A05:2021 - Security Misconfiguration | MVP |
| Data Protection | SR-DP | A02:2021 - Cryptographic Failures | MVP |
| Error Handling | SR-EH | A04:2021 - Insecure Design | MVP |
| Dependency Security | SR-DEP | A06:2021 - Vulnerable Components | MVP |
| Authentication Security | SR-AUTH | A07:2021 - Identification and Authentication Failures | Phase 2 |
| Logging & Monitoring | SR-LOG | A09:2021 - Security Logging and Monitoring Failures | MVP |

---

## 2. Input Validation Rules (SR-IV)

### 2.1 Core Principle

**Never trust client input.** All data entering the system MUST be validated at multiple layers.

### 2.2 Validation Layers

| Layer | Mechanism | Purpose |
|-------|-----------|---------|
| **Client-side** | React Hook Form + `zodResolver()` | Immediate UX feedback, reduce server load |
| **Server-side (Controller)** | Zod schema `safeParse()` | Catch bypassed client validation |
| **Service layer** | Business rule validation | Cross-field logic, domain constraints |
| **Database** | CHECK constraints, FK, types | Final defense layer |

### 2.3 Input Validation Rules

| Rule ID | Rule | Enforcement |
|---------|------|-------------|
| SR-IV-01 | ALL API input MUST be validated with Zod schemas before processing | Controller layer |
| SR-IV-02 | Zod schemas MUST be shared between frontend and backend | `lib/validations/*.schema.ts` |
| SR-IV-03 | String inputs MUST have explicit `.min()` and `.max()` length constraints | Zod schema |
| SR-IV-04 | String inputs MUST be `.trim()`med before validation | Zod `.trim()` |
| SR-IV-05 | Email inputs MUST be `.toLowerCase()` normalized | Zod `.toLowerCase()` |
| SR-IV-06 | Enum inputs MUST use Zod `.enum()` with explicit allowed values | Zod `.enum()` |
| SR-IV-07 | Date inputs MUST validate format with regex AND parse with `new Date()` | Zod `.refine()` |
| SR-IV-08 | Phone inputs MUST match Indonesian format regex `^08\d{8,12}$` | Zod `.regex()` |
| SR-IV-09 | JSON body size MUST be limited to 1MB maximum | Next.js body parser config |
| SR-IV-10 | URL parameters MUST be validated before use in queries | Zod + route handler |
| SR-IV-11 | File uploads (Phase 2+) MUST validate type, size, and filename | Multer/Sharp validation |
| SR-IV-12 | Batch operations MUST have maximum item limits (10 events/batch) | Zod `.max()` |

### 2.4 Request Body Size Limits

```typescript
// next.config.mjs — or middleware-based body size check
const config = {
  experimental: {
    // Next.js API routes default body limit: 1MB
  },
};

// For custom body parsing in middleware:
const MAX_BODY_SIZE = 1024 * 1024; // 1MB

export async function withBodyLimit(request: NextRequest) {
  const contentLength = parseInt(
    request.headers.get("content-length") ?? "0",
    10
  );
  if (contentLength > MAX_BODY_SIZE) {
    return apiResponse.error(
      "PAYLOAD_TOO_LARGE",
      "Request body terlalu besar",
      413
    );
  }
}
```

### 2.5 Content-Type Enforcement

| Rule | Implementation |
|------|---------------|
| All POST/PATCH endpoints | MUST have `Content-Type: application/json` |
| Reject `application/x-www-form-urlencoded` | Return `415 Unsupported Media Type` |
| Reject `multipart/form-data` (MVP) | Until file upload is implemented (Phase 2+) |

---

## 3. XSS Protection Rules (SR-XSS)

### 3.1 Core Principle

**Never render untrusted data as HTML.** All user-generated content MUST be sanitized before rendering.

### 3.2 XSS Protection Rules

| Rule ID | Rule | Enforcement |
|---------|------|-------------|
| SR-XSS-01 | React auto-escapes JSX output by default - NEVER use `dangerouslySetInnerHTML` with user data | Code review |
| SR-XSS-02 | Blog content MUST be stored as markdown and rendered via `react-markdown` with `rehype-sanitize` | Content pipeline |
| SR-XSS-03 | All user inputs in form submissions MUST be HTML-escaped before email rendering | Email template |
| SR-XSS-04 | URL parameters MUST NOT be rendered directly in page content | Route handler validation |
| SR-XSS-05 | WhatsApp redirect URLs MUST use `encodeURIComponent()` for user data | `generateBookingURL()` |
| SR-XSS-06 | Meta tags (title, description) MUST be static or server-validated - never from user input | SSG build-time |
| SR-XSS-07 | JSON-LD schema data MUST be from trusted server sources only | SSG build-time |
| SR-XSS-08 | `Content-Security-Policy` header MUST restrict `script-src` to `'self'` + approved CDNs only | `next.config.mjs` |
| SR-XSS-09 | No inline `<script>` tags in generated HTML - use Next.js `<Script>` component | Next.js convention |
| SR-XSS-10 | Third-party embeds (Google Maps) MUST use `sandbox` attribute on iframes | Component attribute |

### 3.3 CSP Configuration

```typescript
// next.config.mjs
const cspDirectives = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: https: blob:",
  "font-src 'self' https://fonts.gstatic.com",
  "connect-src 'self' https://www.google-analytics.com https://*.supabase.co",
  "frame-src https://www.google.com https://maps.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://wa.me",
];

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: cspDirectives.join("; "),
  },
];
```

### 3.4 Google Maps iframe Sandboxing

```tsx
// components/features/google-maps-embed.tsx
<iframe
  src="https://www.google.com/maps/embed?pb=..."
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  title="Lokasi Klinik Care One Medisline"
/>
```

---

## 4. CSRF Protection Rules (SR-CSRF)

### 4.1 Core Principle

**State-changing requests MUST be protected against Cross-Site Request Forgery.**

### 4.2 CSRF Mitigation Strategy

| Mechanism | Coverage | Implementation |
|-----------|----------|---------------|
| `SameSite=Strict` cookies | Refresh token cookie | Cookie attribute |
| `Origin` / `Referer` header validation | All POST/PATCH/DELETE | Middleware check |
| JSON-only API | All POST endpoints | Content-Type enforcement |
| No sensitive GET endpoints | Read-only GET requests | REST convention |

### 4.3 CSRF Protection Rules

| Rule ID | Rule | Enforcement |
|---------|------|-------------|
| SR-CSRF-01 | Refresh token cookie MUST have `SameSite=Strict` | Cookie configuration |
| SR-CSRF-02 | All state-changing endpoints MUST accept only `application/json` | Content-Type check |
| SR-CSRF-03 | `Origin` header MUST be validated on POST/PATCH/DELETE requests | Middleware |
| SR-CSRF-04 | GET requests MUST be idempotent (no state changes) | REST convention |
| SR-CSRF-05 | `form-action` in CSP MUST restrict form submission targets | CSP header |

### 4.4 Origin Validation Middleware

```typescript
// lib/api/middleware.ts
const ALLOWED_ORIGINS = [
  "https://klinikcareone.com",
  "https://www.klinikcareone.com",
  "https://careonemedisline.id",
  "http://localhost:3000", // development only
];

export async function originGuard(
  request: NextRequest
): Promise<NextResponse | null> {
  if (["POST", "PATCH", "DELETE"].includes(request.method)) {
    const origin = request.headers.get("origin");

    if (origin && !ALLOWED_ORIGINS.includes(origin)) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "FORBIDDEN_ORIGIN",
            message: "Origin tidak diizinkan",
          },
        },
        { status: 403 }
      );
    }
  }
  return null;
}
```

### 4.5 Why No CSRF Token

| Factor | Reason |
|--------|--------|
| JSON-only API | Browsers cannot submit `application/json` via HTML `<form>` |
| `SameSite=Strict` | Refresh token cookie not sent on cross-site requests |
| No cookie-based session auth | Access token is in `Authorization` header (not cookie) |
| No sensitive GET | GET requests return public data only |

This combination provides equivalent CSRF protection without the complexity of token management.

---

## 5. SQL Injection Prevention Rules (SR-SQL)

### 5.1 Core Principle

**Never construct SQL queries with string concatenation.** All database access MUST go through Prisma ORM.

### 5.2 SQL Injection Prevention Rules

| Rule ID | Rule | Enforcement |
|---------|------|-------------|
| SR-SQL-01 | ALL database queries MUST use Prisma ORM - no raw SQL in application code | Repository layer |
| SR-SQL-02 | Prisma parameterized queries automatically prevent SQL injection | Prisma ORM design |
| SR-SQL-03 | If raw SQL is absolutely necessary, use `Prisma.sql` tagged template literals | Repository layer |
| SR-SQL-04 | NEVER concatenate user input into SQL strings | Code review |
| SR-SQL-05 | NEVER use `Prisma.$queryRawUnsafe()` with user-controlled input | Code review |
| SR-SQL-06 | Dynamic WHERE clauses MUST use Prisma's object-based filter API | Repository layer |
| SR-SQL-07 | LIKE/search queries MUST use Prisma's `contains` operator (not raw `LIKE`) | Repository layer |
| SR-SQL-08 | ORDER BY columns MUST be whitelisted (not from user input) | Repository layer |

### 5.3 Safe Prisma Patterns

```typescript
// SAFE - Prisma parameterized query
async findByEmail(email: string) {
  return prisma.user.findUnique({ where: { email } });
}

// SAFE - Dynamic filters via object API
async findAll(params: { status?: string; search?: string }) {
  const where: Prisma.BookingWhereInput = {};
  if (params.status) where.status = params.status as BookingStatus;
  if (params.search) {
    where.patientName = {
      contains: params.search,
      mode: "insensitive",
    };
  }
  return prisma.booking.findMany({ where });
}

// UNSAFE - Raw SQL with string concatenation (NEVER DO THIS)
// async findByEmail(email: string) {
//   return prisma.$queryRawUnsafe(
//     `SELECT * FROM users WHERE email = '${email}'`
//   );
// }

// SAFE - Raw SQL with tagged template (if absolutely necessary)
async findByEmail(email: string) {
  return prisma.$queryRaw`
    SELECT * FROM users WHERE email = ${email}
  `;
}
```

---

## 6. Rate Limiting Rules (SR-RL)

### 6.1 Core Principle

**Every API endpoint MUST have rate limiting to prevent abuse, brute force, and DoS attacks.**

### 6.2 Rate Limit Policy

| Endpoint | Limit | Window | Key | Business Rule |
|----------|-------|--------|-----|--------------|
| `POST /api/contact` | 5 requests | 15 minutes | IP | BR-CT02 |
| `POST /api/booking` | 10 requests | 15 minutes | IP | BR-BK05 |
| `POST /api/analytics/events` | 60 requests | 1 minute | IP | BR-AN03 |
| `POST /api/auth/login` | 5 requests | 15 minutes | IP + email | BR-AU03 |
| `POST /api/auth/register` | 3 requests | 1 hour | IP | - |
| `POST /api/auth/refresh` | 30 requests | 15 minutes | IP | - |
| `GET /api/*` (read endpoints) | 100 requests | 1 minute | IP | - |
| `POST /api/payments/webhook` | 100 requests | 1 minute | Gateway IP | - |

### 6.3 Rate Limit Response

When rate limit is exceeded:

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 847
Content-Type: application/json

{
  "success": false,
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Terlalu banyak permintaan. Silakan coba lagi nanti.",
    "details": { "retryAfter": 847 }
  }
}
```

### 6.4 Rate Limiter Implementation

```typescript
// lib/api/rate-limit.ts
import { NextRequest, NextResponse } from "next/server";

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

// In-memory store for MVP (replace with Upstash Redis for Phase 2)
const store = new Map<string, RateLimitEntry>();

export async function rateLimit(
  request: NextRequest,
  endpoint: string,
  limit: number,
  windowMs: number = 15 * 60 * 1000
): Promise<NextResponse | null> {
  const ip =
    request.headers
      .get("x-forwarded-for")
      ?.split(",")[0]
      ?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  const key = `${endpoint}:${ip}`;
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || now > entry.resetAt) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return null;
  }

  if (entry.count >= limit) {
    const retryAfter = Math.ceil((entry.resetAt - now) / 1000);
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "RATE_LIMIT_EXCEEDED",
          message:
            "Terlalu banyak permintaan. Silakan coba lagi nanti.",
          details: { retryAfter },
        },
      },
      {
        status: 429,
        headers: { "Retry-After": String(retryAfter) },
      }
    );
  }

  entry.count++;
  return null;
}
```

---

## 7. Transport Security Rules (SR-TS)

### 7.1 Transport Rules

| Rule ID | Rule | Enforcement |
|---------|------|-------------|
| SR-TS-01 | ALL traffic MUST use HTTPS - HTTP requests redirect to HTTPS | Vercel auto-SSL + redirect |
| SR-TS-02 | TLS version MUST be >= 1.2 | Vercel infrastructure |
| SR-TS-03 | SSL certificate MUST be auto-renewed before expiry | Vercel Let's Encrypt |
| SR-TS-04 | HSTS header MUST be set with `max-age=31536000; includeSubDomains` | `next.config.mjs` |
| SR-TS-05 | External API calls (WhatsApp, Google Analytics) MUST use HTTPS | Code constant |
| SR-TS-06 | Database connection MUST use TLS (`sslmode=require`) | `DATABASE_URL` parameter |

### 7.2 HSTS Configuration

```typescript
// next.config.mjs
{
  key: "Strict-Transport-Security",
  value: "max-age=31536000; includeSubDomains; preload"
}
```

---

## 8. Security Headers Rules (SR-HDR)

### 8.1 Required Security Headers

| Rule ID | Header | Value | Purpose |
|---------|--------|-------|---------|
| SR-HDR-01 | `X-Content-Type-Options` | `nosniff` | Prevent MIME sniffing |
| SR-HDR-02 | `X-Frame-Options` | `DENY` | Prevent clickjacking |
| SR-HDR-03 | `X-XSS-Protection` | `1; mode=block` | Legacy XSS filter |
| SR-HDR-04 | `Referrer-Policy` | `strict-origin-when-cross-origin` | Control referrer leakage |
| SR-HDR-05 | `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` | Disable unused APIs |
| SR-HDR-06 | `Content-Security-Policy` | (see SR-XSS-08) | Prevent XSS injection |
| SR-HDR-07 | `Strict-Transport-Security` | `max-age=31536000; includeSubDomains` | Force HTTPS |
| SR-HDR-08 | `X-Permitted-Cross-Domain-Policies` | `none` | Block cross-domain data |
| SR-HDR-09 | `Cross-Origin-Opener-Policy` | `same-origin` | Isolate browsing context |
| SR-HDR-10 | `Cross-Origin-Resource-Policy` | `same-origin` | Prevent resource leakage |

### 8.2 Complete Header Configuration

```typescript
// next.config.mjs
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-XSS-Protection", value: "1; mode=block" },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=()",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "img-src 'self' data: https: blob:",
      "font-src 'self' https://fonts.gstatic.com",
      "connect-src 'self' https://www.google-analytics.com https://*.supabase.co",
      "frame-src https://www.google.com https://maps.google.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self' https://wa.me",
    ].join("; "),
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains; preload",
  },
  {
    key: "X-Permitted-Cross-Domain-Policies",
    value: "none",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Cross-Origin-Resource-Policy",
    value: "same-origin",
  },
];

const config = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};
```

---

## 9. Data Protection Rules (SR-DP)

### 9.1 Data Classification

| Classification | Examples | Storage Rules |
|---------------|----------|--------------|
| **Public** | Service names, blog content, clinic address | No restrictions |
| **Internal** | Contact submissions, booking records | Database only, admin access |
| **Confidential** | Passwords, phone numbers, emails | Encrypted/hashed, minimal logging |
| **Secret** | JWT secrets, API keys, database credentials | Environment variables only |

### 9.2 Data Protection Rules

| Rule ID | Rule | Enforcement | Reference |
|---------|------|-------------|-----------|
| SR-DP-01 | Passwords MUST be hashed with bcrypt (cost >= 12) before storage | Auth service | BR-AU01 |
| SR-DP-02 | Refresh tokens MUST be stored as SHA-256 hashes (never plaintext) | Auth service | BR-AU02 |
| SR-DP-03 | Patient phone numbers MUST NOT be logged in plaintext | Logger config | BR-GL05 |
| SR-DP-04 | Patient names in analytics MUST be anonymized (SHA-256 hash prefix) | Service layer | BR-GL05 |
| SR-DP-05 | No PII in URL parameters (except user-initiated WA redirect) | Route handler | BR-GL05 |
| SR-DP-06 | Contact form data MUST NOT be stored client-side | Frontend rule | BR-GL05 |
| SR-DP-07 | Secrets MUST be in environment variables, NEVER in source code | CI/CD check | - |
| SR-DP-08 | `.env` files MUST be in `.gitignore` | Git configuration | - |
| SR-DP-09 | Database backups MUST be encrypted at rest | Supabase/Neon config | - |
| SR-DP-10 | API responses MUST NOT include password hashes or internal IDs | Response mapper | - |
| SR-DP-11 | User email addresses MUST NOT be exposed in public API responses | Response mapper | - |
| SR-DP-12 | Reviews MUST display patient initials only (not full name) | Review service | BR-RV03 |

### 9.3 PII Anonymization in Logs

```typescript
// lib/api/logger.ts — PII sanitization helper
import { createHash } from "crypto";

export function anonymize(value: string): string {
  return createHash("sha256").update(value).digest("hex").slice(0, 8);
}

// Usage in services:
logger.info("Booking submitted", {
  bookingId: record.id,
  nameHash: anonymize(data.nama),
  phoneHash: anonymize(data.nomorHp),
  service: data.layanan,
});
```

---

## 10. Error Handling Security Rules (SR-EH)

### 10.1 Core Principle

**Never expose internal system details in error responses.**

### 10.2 Error Handling Rules

| Rule ID | Rule | Enforcement |
|---------|------|-------------|
| SR-EH-01 | Unknown errors MUST return generic message: "An unexpected error occurred" | Controller catch |
| SR-EH-02 | Stack traces MUST NEVER be included in API responses | Controller catch |
| SR-EH-03 | Stack traces MUST be logged server-side (Pino logger, `error` level) | Controller catch |
| SR-EH-04 | Authentication failures MUST use generic message: "Email atau password salah" | Auth service |
| SR-EH-05 | Validation errors MAY return field-level details (helps UX) | Zod error mapper |
| SR-EH-06 | Database errors MUST NOT expose table names, column names, or query details | Error handler |
| SR-EH-07 | External service errors MUST NOT expose third-party URLs or API keys | Error handler |
| SR-EH-08 | Error responses MUST include `requestId` for debugging correlation | Response helper |

### 10.3 Safe Error Response Pattern

```typescript
// Controller error handling
try {
  // ... business logic
} catch (error) {
  if (error instanceof AppError) {
    // Known application error - safe to return details
    return apiResponse.error(
      error.code,
      error.message,
      error.statusCode,
      error.details
    );
  }

  // Unknown error - NEVER expose internals
  logger.error("Unhandled error in [endpoint]", {
    error:
      error instanceof Error ? error.message : "Unknown",
    stack:
      error instanceof Error ? error.stack : undefined,
    requestId: context.requestId,
  });

  return apiResponse.error(
    "INTERNAL_ERROR",
    "Terjadi kesalahan pada server. Silakan coba lagi.",
    500
  );
}
```

---

## 11. Dependency Security Rules (SR-DEP)

### 11.1 Dependency Rules

| Rule ID | Rule | Enforcement |
|---------|------|-------------|
| SR-DEP-01 | Run `npm audit` before every deployment | CI/CD pipeline |
| SR-DEP-02 | Critical/high vulnerabilities MUST be resolved within 7 days | CI/CD gate |
| SR-DEP-03 | Lock files (`package-lock.json`) MUST be committed to version control | Git |
| SR-DEP-04 | No `*` or `latest` version ranges in `package.json` | `package.json` lint |
| SR-DEP-05 | Dependencies MUST be reviewed for maintenance status before adding | Code review |
| SR-DEP-06 | Prefer dependencies with >1000 weekly downloads and active maintenance | Evaluation criteria |
| SR-DEP-07 | Run Dependabot or Renovate for automated dependency updates | GitHub config |

---

## 12. Authentication Security Rules (SR-AUTH) - Phase 2

| Rule ID | Rule | Reference |
|---------|------|-----------|
| SR-AUTH-01 | Access tokens MUST be stored in memory only (never localStorage) | AUTHENTICATION.md |
| SR-AUTH-02 | Refresh tokens MUST use HttpOnly, Secure, SameSite=Strict cookies | AUTHENTICATION.md |
| SR-AUTH-03 | Refresh token rotation MUST be enforced (single-use) | AUTHENTICATION.md |
| SR-AUTH-04 | Login rate limiting: 5/15min per IP, 10/1hr per email | BR-AU03 |
| SR-AUTH-05 | Registration rate limiting: 3/1hr per IP | API Spec |
| SR-AUTH-06 | JWT secrets MUST be >= 256-bit and unique per environment | AUTHENTICATION.md |
| SR-AUTH-07 | Logout MUST invalidate ALL refresh tokens for the user | AUTHENTICATION.md |
| SR-AUTH-08 | Password comparison MUST use constant-time function (bcrypt.compare) | AUTHENTICATION.md |
| SR-AUTH-09 | Auth failures MUST use generic messages (no user enumeration) | AUTHENTICATION.md |
| SR-AUTH-10 | Role changes can only be performed by ADMIN role | AUTHORIZATION.md |

---

## 13. Logging & Monitoring Rules (SR-LOG)

### 13.1 Logging Rules

| Rule ID | Rule | Enforcement |
|---------|------|-------------|
| SR-LOG-01 | All API requests MUST be logged with method, path, requestId | Request logger middleware |
| SR-LOG-02 | All authentication events MUST be logged (success and failure) | Auth service |
| SR-LOG-03 | All rate limit triggers MUST be logged with IP and endpoint | Rate limiter |
| SR-LOG-04 | All unhandled errors MUST be logged with full stack trace | Controller catch |
| SR-LOG-05 | PII (names, phones, emails) MUST be anonymized in logs | `anonymize()` helper |
| SR-LOG-06 | Log level MUST be `warn` in production, `debug` in development | Pino config |
| SR-LOG-07 | Log timestamps MUST be UTC | Pino default |
| SR-LOG-08 | Slow database queries (>1s) MUST be logged as warnings | Prisma middleware |

### 13.2 Monitoring Rules

| Rule ID | Rule | Implementation |
|---------|------|---------------|
| SR-MON-01 | Vercel deployment health checks MUST be enabled | Vercel config |
| SR-MON-02 | Google Analytics 4 MUST track security-relevant events | GA4 events |
| SR-MON-03 | Error rate alerting SHOULD be configured (>5% error rate) | Vercel Analytics / Sentry |
| SR-MON-04 | Uptime monitoring SHOULD be configured (UptimeRobot or similar) | External service |

---

## 14. Security Testing Checklist

### 14.1 Automated Tests

- [ ] All Zod schemas reject SQL injection payloads
- [ ] All Zod schemas reject XSS payloads (`<script>alert(1)</script>`)
- [ ] All Zod schemas reject excessively long strings (>5000 chars)
- [ ] Rate limiter blocks requests exceeding defined limits
- [ ] Rate limiter returns `429` with `Retry-After` header
- [ ] Origin guard rejects requests from unauthorized origins
- [ ] Auth middleware rejects expired/invalid JWT tokens

### 14.2 Manual Security Testing

- [ ] Verify HTTPS redirect from HTTP
- [ ] Verify security headers present in all responses (use securityheaders.com)
- [ ] Verify no sensitive data in client-side JavaScript bundles
- [ ] Verify no API keys or secrets in frontend code
- [ ] Test CORS preflight requests
- [ ] Test file upload bypass (Phase 2+)
- [ ] Test parameter tampering on booking/contact forms
- [ ] Run OWASP ZAP or Burp Suite automated scan
- [ ] Run `npm audit` - zero critical/high vulnerabilities
- [ ] Test information disclosure in error responses
