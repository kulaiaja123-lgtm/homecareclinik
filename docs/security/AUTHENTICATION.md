# Authentication — Klinik Care One Medisline

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0, Backend Architecture v1.0, API Spec v1.0, Business Rules v1.0
> **Status:** MVP (No Auth) → Phase 2 (JWT + Refresh Token)
> **Standard:** OWASP Authentication Cheat Sheet, NIST SP 800-63B

---

## 1. Authentication Overview

### 1.1 Phase Progression

| Phase | Authentication | Mechanism |
|-------|---------------|-----------|
| **MVP** | None | All endpoints are public; no user accounts |
| **Phase 2** | JWT Access Token + HTTP-only Refresh Token Cookie | `jose` library, PostgreSQL token storage |
| **Phase 3** | Phase 2 + API Keys for third-party integrations | API key header + JWT |

### 1.2 Authentication Architecture

```
┌────────────────────────────────────────────────────────────┐
│                        Client (Browser)                     │
│                                                            │
│  ┌─────────────────┐     ┌──────────────────────────────┐  │
│  │ Access Token    │     │ Refresh Token (HTTP-Only     │  │
│  │ (Memory/State)  │     │ Cookie, Secure, SameSite)    │  │
│  └────────┬────────┘     └──────────────┬───────────────┘  │
└───────────┼─────────────────────────────┼──────────────────┘
            │ Authorization: Bearer <jwt> │ Cookie: refreshToken=...
            ▼                             ▼
┌──────────────────────────────────────────────────────────────┐
│                    Next.js API Routes                         │
│                                                              │
│  ┌─────────────┐   ┌────────────────┐   ┌────────────────┐  │
│  │ Auth Guard  │──▶│ Token Verifier │──▶│ Role Extractor │  │
│  │ Middleware  │   │ (jose.verify)  │   │ (JWT payload)  │  │
│  └──────┬──────┘   └────────────────┘   └────────────────┘  │
│         │                                                    │
│         │ On 401: Try refresh flow                           │
│         ▼                                                    │
│  ┌─────────────┐   ┌────────────────┐                       │
│  │ Refresh     │──▶│ DB Lookup      │ (hashed token match)  │
│  │ Handler     │   │ + Rotation     │                       │
│  └─────────────┘   └────────────────┘                       │
└──────────────────────────────────────────────────────────────┘
```

---

## 2. Authentication Flow

### 2.1 Registration Flow (Phase 2)

```
User submits registration form
          │
          ▼
┌──────────────────────┐
│ Zod schema validation│ (registerSchema)
│ name, email, password│
│ phone                │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ Check email          │──── 409 Conflict (email exists)
│ uniqueness           │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ Hash password        │ (bcrypt, cost factor 12)
│ with bcrypt          │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ Create user in DB    │ (role: PATIENT)
│ with role = PATIENT  │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ Generate access      │ (JWT, 15 min expiry)
│ token + refresh      │ (random, 7 day expiry)
│ token                │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ Store refresh token  │ (SHA-256 hash only)
│ hash in DB           │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ Return access token  │ (JSON body)
│ + Set-Cookie for     │ (HttpOnly; Secure;
│ refresh token        │  SameSite=Strict)
└──────────────────────┘
```

### 2.2 Login Flow (Phase 2)

```
User submits email + password
          │
          ▼
┌──────────────────────────┐
│ Rate limit check         │──── 429 Too Many Requests
│ (5/15min IP, 10/1hr     │     (include Retry-After header)
│  email)                  │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│ Zod schema validation    │──── 400 Validation Error
│ (loginSchema)            │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│ Lookup user by email     │──── 401 Authentication Error
│ (CITEXT case-insensitive)│     ("Email atau password salah")
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│ Compare password with    │──── 401 Authentication Error
│ bcrypt.compare()         │     ("Email atau password salah")
│ (constant-time)          │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│ Reset login failure      │
│ counter for IP/email     │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│ Generate access token    │ (JWT, 15 min)
│ + refresh token          │ (random, 7 day)
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│ Store refresh token hash │
│ in DB                    │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│ Return { user,           │
│ accessToken, expiresIn } │
│ + Set-Cookie             │
└──────────────────────────┘
```

### 2.3 Token Refresh Flow (Phase 2)

```
Client request with expired access token
          │
          ▼
┌──────────────────────────────┐
│ API returns 401 Unauthorized │
└──────────┬───────────────────┘
           │
           ▼
┌──────────────────────────────┐
│ Client sends POST            │
│ /api/auth/refresh            │
│ (refresh token from cookie)  │
└──────────┬───────────────────┘
           │
           ▼
┌──────────────────────────────┐
│ Extract refresh token from   │──── 401 (missing cookie)
│ cookie                       │
└──────────┬───────────────────┘
           │
           ▼
┌──────────────────────────────┐
│ Hash token (SHA-256) and     │──── 401 (token not found /
│ lookup in refresh_tokens     │     expired / already used)
└──────────┬───────────────────┘
           │
           ▼
┌──────────────────────────────┐
│ Check token expiry           │──── 401 (expired)
└──────────┬───────────────────┘
           │
           ▼
┌──────────────────────────────┐
│ Invalidate old refresh token │ (delete from DB)
│ — TOKEN ROTATION             │
└──────────┬───────────────────┘
           │
           ▼
┌──────────────────────────────┐
│ Generate new access token    │ (15 min)
│ + new refresh token          │ (7 day)
└──────────┬───────────────────┘
           │
           ▼
┌──────────────────────────────┐
│ Store new refresh token hash │
│ Return new access token      │
│ + Set-Cookie (new refresh)   │
└──────────────────────────────┘
```

### 2.4 Logout Flow (Phase 2)

```
Client sends POST /api/auth/logout
(Authorization: Bearer <token>)
          │
          ▼
┌──────────────────────────────┐
│ Verify access token          │──── 401 (invalid token)
└──────────┬───────────────────┘
           │
           ▼
┌──────────────────────────────┐
│ Extract userId from JWT      │
│ payload (sub claim)          │
└──────────┬───────────────────┘
           │
           ▼
┌──────────────────────────────┐
│ Delete ALL refresh tokens    │ (invalidates all sessions)
│ for this userId from DB      │
└──────────┬───────────────────┘
           │
           ▼
┌──────────────────────────────┐
│ Clear refresh token cookie   │ (Set-Cookie: Max-Age=0)
└──────────┬───────────────────┘
           │
           ▼
┌──────────────────────────────┐
│ Return 200 { message:        │
│ "Berhasil logout" }          │
└──────────────────────────────┘

Note: Access token remains valid until natural expiry (stateless JWT).
Client MUST discard the access token from memory.
```

---

## 3. Token Specification

### 3.1 Access Token (JWT)

| Attribute | Value |
|-----------|-------|
| **Library** | `jose` (v5+) |
| **Algorithm** | `HS256` (HMAC-SHA256) for MVP; upgrade to `RS256` for microservices |
| **Secret** | `JWT_SECRET` — minimum 256-bit random string |
| **Expiry** | 15 minutes (`exp` claim) |
| **Transport** | `Authorization: Bearer <token>` header |
| **Storage (client)** | In-memory only (React state or closure). NEVER localStorage/sessionStorage |

**JWT Payload:**

```json
{
  "sub": "usr_abc123",
  "email": "rina@example.com",
  "role": "PATIENT",
  "iat": 1718790600,
  "exp": 1718791500
}
```

| Claim | Type | Description |
|-------|------|-------------|
| `sub` | `string` | User ID (UUID) |
| `email` | `string` | User email address |
| `role` | `string` | User role: `PATIENT`, `STAFF`, `ADMIN` |
| `iat` | `number` | Issued at (Unix timestamp) |
| `exp` | `number` | Expiry (Unix timestamp, iat + 900s) |

**Security Rules:**

- NEVER store sensitive data in JWT payload (it is base64-encoded, not encrypted)
- NEVER send JWT in URL query parameters
- JWT MUST be transmitted over HTTPS only
- Clock tolerance: 30 seconds for `exp` verification

### 3.2 Refresh Token

| Attribute | Value |
|-----------|-------|
| **Format** | Cryptographically random string (`crypto.randomBytes(64).toString('hex')`) |
| **Length** | 128 characters (hex-encoded) |
| **Expiry** | 7 days |
| **Storage (server)** | SHA-256 hash in `refresh_tokens` table |
| **Storage (client)** | HTTP-only cookie |
| **Transport** | Cookie: `refreshToken=<value>` |
| **Rotation** | Single-use; old token invalidated on each refresh |

**Cookie Attributes:**

```
Set-Cookie: refreshToken=<value>;
  HttpOnly;
  Secure;
  SameSite=Strict;
  Path=/api/auth/refresh;
  Max-Age=604800;
  Domain=klinikcareone.com
```

| Attribute | Value | Purpose |
|-----------|-------|---------|
| `HttpOnly` | `true` | Prevents JavaScript access (XSS mitigation) |
| `Secure` | `true` | HTTPS-only transmission |
| `SameSite` | `Strict` | CSRF mitigation — cookie not sent on cross-site requests |
| `Path` | `/api/auth/refresh` | Cookie only sent to refresh endpoint |
| `Max-Age` | `604800` (7 days) | Automatic browser expiration |

---

## 4. Password Security

### 4.1 Password Requirements (BR-AU01)

| Rule | Constraint |
|------|-----------|
| Minimum length | 8 characters |
| Maximum length | 128 characters |
| Uppercase | At least 1 `[A-Z]` |
| Lowercase | At least 1 `[a-z]` |
| Digit | At least 1 `[0-9]` |
| Special characters | NOT required (NIST SP 800-63B recommendation) |

### 4.2 Password Hashing

| Attribute | Value |
|-----------|-------|
| **Algorithm** | bcrypt |
| **Cost factor** | 12 (adjustable as hardware improves) |
| **Library** | `bcrypt` (npm) or `bcryptjs` (pure JS fallback) |
| **Salt** | Auto-generated per password (16 bytes, embedded in hash) |

**Implementation:**

```typescript
import bcrypt from "bcrypt";

const SALT_ROUNDS = 12;

async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, SALT_ROUNDS);
}

async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}
```

### 4.3 Password Rules (OWASP Compliance)

| Rule | Implementation |
|------|---------------|
| No password hints in error messages | Generic: "Email atau password salah" |
| No password in logs | NEVER log `password` field |
| No password in URL | Password only in POST body |
| No password recovery via email | Phase 2+: secure reset link with time-limited token |
| Rate limit login attempts | BR-AU03: 5/15min per IP, 10/1hr per email |
| Account lockout | NOT implemented (NIST recommends against; rate limiting preferred) |

---

## 5. Session Management

### 5.1 Session Strategy

This application uses a **stateless access token + stateful refresh token** hybrid approach:

| Component | Type | Storage | Revocation |
|-----------|------|---------|------------|
| Access Token | Stateless JWT | Client memory | Natural expiry (15 min) |
| Refresh Token | Stateful (DB-backed) | HTTP-only cookie | Immediate (delete from DB) |

### 5.2 Session Lifecycle

```
Registration/Login
       │
       ▼
  ┌──────────┐   15 min    ┌──────────┐
  │ Access   │────────────▶│ Expired  │
  │ Token    │             │          │
  └──────────┘             └────┬─────┘
       ▲                        │
       │ New access token       │ Auto-refresh via
       │                        │ POST /api/auth/refresh
  ┌────┴─────┐             ┌────▼─────┐
  │ Refresh  │────────────▶│ New      │
  │ Token    │  7 days or  │ Access + │
  │ (rotated)│  on refresh │ Refresh  │
  └──────────┘             └──────────┘
       │
       │ Logout
       ▼
  ┌──────────┐
  │ All      │
  │ tokens   │
  │ destroyed│
  └──────────┘
```

### 5.3 Concurrent Sessions

| Policy | Value |
|--------|-------|
| Maximum concurrent sessions | Unlimited (each login creates a new refresh token) |
| Session visibility | User cannot see active sessions (Phase 2); Admin can see all (Phase 2+) |
| Global logout | Logout invalidates ALL refresh tokens for the user |

### 5.4 Token Revocation Strategy

| Scenario | Mechanism | Latency |
|----------|-----------|---------|
| User logout | Delete all refresh tokens from DB | Immediate |
| Token theft detected | Delete all refresh tokens for user | Immediate |
| Password change | Delete all refresh tokens for user | Immediate |
| Role change | Access token reflects old role until expiry (max 15 min) | ≤15 min |
| Account deletion | Delete user (CASCADE deletes refresh tokens) | Immediate |

### 5.5 Idle Session Timeout

| Rule | Implementation |
|------|---------------|
| Refresh token not used for 7 days | Expires naturally via `expires_at` column |
| Access token idle | Expires after 15 minutes regardless of activity |
| No sliding window on access token | New access token issued on every refresh |

---

## 6. Implementation Guide

### 6.1 Auth Utilities (`lib/api/auth.ts`)

```typescript
import { SignJWT, jwtVerify } from "jose";
import { randomBytes, createHash } from "crypto";
import bcrypt from "bcrypt";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET!);
const JWT_REFRESH_SECRET = new TextEncoder().encode(
  process.env.JWT_REFRESH_SECRET!
);

interface TokenPayload {
  sub: string;
  email: string;
  role: string;
}

// --- Access Token ---

export async function signAccessToken(
  payload: TokenPayload
): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("15m")
    .sign(JWT_SECRET);
}

export async function verifyAccessToken(
  token: string
): Promise<TokenPayload> {
  const { payload } = await jwtVerify(token, JWT_SECRET, {
    algorithms: ["HS256"],
    clockTolerance: 30,
  });
  return payload as unknown as TokenPayload;
}

// --- Refresh Token ---

export function generateRefreshToken(): string {
  return randomBytes(64).toString("hex");
}

export function hashRefreshToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

// --- Password ---

const SALT_ROUNDS = 12;

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, SALT_ROUNDS);
}

export async function verifyPassword(
  plain: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}
```

### 6.2 Auth Middleware (`lib/api/middleware.ts` extension)

```typescript
import { NextRequest } from "next/server";
import { verifyAccessToken } from "./auth";
import { AuthenticationError, ForbiddenError } from "./errors";

export interface AuthContext {
  userId: string;
  email: string;
  role: string;
}

export async function authGuard(
  request: NextRequest,
  requiredRoles?: string[]
): Promise<AuthContext> {
  const authHeader = request.headers.get("authorization");

  if (!authHeader?.startsWith("Bearer ")) {
    throw new AuthenticationError("Token autentikasi tidak ditemukan");
  }

  const token = authHeader.slice(7);

  let payload: Awaited<ReturnType<typeof verifyAccessToken>>;
  try {
    payload = await verifyAccessToken(token);
  } catch {
    throw new AuthenticationError(
      "Token tidak valid atau sudah kedaluwarsa"
    );
  }

  if (requiredRoles && !requiredRoles.includes(payload.role)) {
    throw new ForbiddenError(
      "Anda tidak memiliki akses ke resource ini"
    );
  }

  return {
    userId: payload.sub,
    email: payload.email,
    role: payload.role,
  };
}
```

### 6.3 Refresh Token Cookie Helper

```typescript
// lib/api/cookies.ts
import { cookies } from "next/headers";

const REFRESH_COOKIE_NAME = "refreshToken";
const REFRESH_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export function setRefreshCookie(token: string): void {
  cookies().set(REFRESH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/api/auth/refresh",
    maxAge: REFRESH_MAX_AGE,
  });
}

export function getRefreshCookie(): string | undefined {
  return cookies().get(REFRESH_COOKIE_NAME)?.value;
}

export function clearRefreshCookie(): void {
  cookies().delete(REFRESH_COOKIE_NAME);
}
```

---

## 7. Environment Variables

```env
# JWT Configuration
JWT_SECRET=<minimum-256-bit-random-string>
JWT_REFRESH_SECRET=<minimum-256-bit-random-string-different-from-JWT_SECRET>
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# Cookie Configuration
COOKIE_DOMAIN=klinikcareone.com
```

**Rules:**

- `JWT_SECRET` and `JWT_REFRESH_SECRET` MUST be different
- Secrets MUST be at least 32 bytes (256 bits) of entropy
- Secrets MUST NOT be committed to version control
- Secrets MUST be rotated after any suspected compromise

---

## 8. Security Checklist

- [ ] Access tokens stored in memory only (never localStorage/sessionStorage)
- [ ] Refresh tokens in HttpOnly, Secure, SameSite=Strict cookies
- [ ] Refresh token rotation enforced (single-use tokens)
- [ ] Password hashed with bcrypt (cost factor ≥ 12)
- [ ] Generic error messages on authentication failure (no user enumeration)
- [ ] Rate limiting on login (5/15min IP, 10/1hr email)
- [ ] Rate limiting on registration (3/1hr IP)
- [ ] All auth endpoints over HTTPS only
- [ ] JWT secrets ≥ 256-bit and not in source control
- [ ] Logout invalidates ALL refresh tokens
- [ ] Password never logged or included in API responses
- [ ] Clock tolerance configured for JWT verification (30s)
- [ ] Token refresh endpoint scoped by cookie `Path` attribute
