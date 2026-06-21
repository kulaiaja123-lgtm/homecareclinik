# Backend Architecture — Klinik Care One Medisline

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0, Frontend Architecture v1.0, Features v1.0
> **Status:** MVP → Phase 2 Scalable Architecture

---

## 1. Architecture Overview

### 1.1 Architectural Style

**Modular Monolith with Layered Architecture** deployed as Next.js API Route Handlers.

The backend starts as a lightweight API layer within the Next.js application (MVP) and scales into a full-featured service layer as Phase 2+ features are added. No separate backend server is needed — all API endpoints live as Next.js Route Handlers (`app/api/**/route.ts`).

### 1.2 Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    Client (Browser)                      │
│  Next.js Frontend (SSG Pages + Client Components)       │
└─────────────┬───────────────────────────┬───────────────┘
              │ HTTP (REST)               │ WhatsApp (wa.me)
              ▼                           ▼
┌──────────────────────────┐   ┌─────────────────────┐
│   Next.js API Routes     │   │  WhatsApp API       │
│   /api/**                │   │  (External)         │
│                          │   └─────────────────────┘
│  ┌────────────────────┐  │
│  │   Controllers      │  │   ← Request parsing, response formatting
│  │   (route.ts)       │  │
│  └────────┬───────────┘  │
│           │              │
│  ┌────────▼───────────┐  │
│  │   Services         │  │   ← Business logic, orchestration
│  │   (business logic) │  │
│  └────────┬───────────┘  │
│           │              │
│  ┌────────▼───────────┐  │
│  │   Repositories     │  │   ← Data access, query building
│  │   (data access)    │  │
│  └────────┬───────────┘  │
│           │              │
└───────────┼──────────────┘
            │
    ┌───────▼────────┐
    │   Database     │
    │   (PostgreSQL) │
    └────────────────┘
```

### 1.3 Phase Progression

| Phase | Backend Scope | Database | Auth |
|-------|--------------|----------|------|
| **MVP** | Contact form API, booking log, analytics events | None (file-based or in-memory log) | None |
| **Phase 2** | User accounts, booking calendar, payments, reviews | PostgreSQL + Prisma | JWT + refresh tokens |
| **Phase 3** | AI chatbot, mobile API, notifications | PostgreSQL + Redis cache | JWT + API keys |

---

## 2. Tech Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Runtime | Next.js API Routes | 14+ | Unified frontend/backend deployment |
| Language | TypeScript | 5+ | Type safety across stack |
| ORM | Prisma | 5+ | Type-safe database queries, migrations |
| Database | PostgreSQL | 15+ | Relational data persistence (Phase 2+) |
| Validation | Zod | 3+ | Runtime request validation (shared with frontend) |
| Authentication | jose (JWT) | 5+ | Token-based auth (Phase 2+) |
| Email | Resend / Nodemailer | latest | Contact form email delivery |
| File Storage | Vercel Blob / Cloudinary | — | Image uploads (Phase 2+) |
| Logging | Pino | 8+ | Structured JSON logging |
| Rate Limiting | upstash/ratelimit | latest | API abuse prevention |
| CORS | Built-in Next.js headers | — | Cross-origin configuration |
| Cache | In-memory / Upstash Redis | — | Response caching (Phase 3) |

---

## 3. Folder Structure

```
src/
├── app/
│   └── api/                          # API Route Handlers (Controllers)
│       ├── contact/
│       │   └── route.ts              # POST /api/contact
│       ├── booking/
│       │   └── route.ts              # POST /api/booking
│       ├── analytics/
│       │   └── events/
│       │       └── route.ts          # POST /api/analytics/events
│       ├── services/
│       │   ├── route.ts              # GET /api/services
│       │   └── [slug]/
│       │       └── route.ts          # GET /api/services/:slug
│       ├── blog/
│       │   ├── route.ts              # GET /api/blog
│       │   └── [slug]/
│       │       └── route.ts          # GET /api/blog/:slug
│       ├── auth/                     # Phase 2
│       │   ├── register/
│       │   │   └── route.ts          # POST /api/auth/register
│       │   ├── login/
│       │   │   └── route.ts          # POST /api/auth/login
│       │   ├── refresh/
│       │   │   └── route.ts          # POST /api/auth/refresh
│       │   └── logout/
│       │       └── route.ts          # POST /api/auth/logout
│       ├── users/                    # Phase 2
│       │   ├── route.ts              # GET /api/users (admin)
│       │   └── [id]/
│       │       └── route.ts          # GET, PATCH, DELETE /api/users/:id
│       ├── bookings/                 # Phase 2
│       │   ├── route.ts              # GET /api/bookings (admin), POST /api/bookings
│       │   └── [id]/
│       │       └── route.ts          # GET, PATCH, DELETE /api/bookings/:id
│       ├── payments/                 # Phase 2
│       │   ├── route.ts              # GET /api/payments (admin)
│       │   ├── [id]/
│       │   │   └── route.ts          # GET /api/payments/:id
│       │   └── webhook/
│       │       └── route.ts          # POST /api/payments/webhook
│       ├── reviews/                  # Phase 2
│       │   ├── route.ts              # GET /api/reviews, POST /api/reviews
│       │   └── [id]/
│       │       └── route.ts          # PATCH, DELETE /api/reviews/:id
│       └── admin/                    # Phase 2
│           ├── dashboard/
│           │   └── route.ts          # GET /api/admin/dashboard
│           └── analytics/
│               └── route.ts          # GET /api/admin/analytics
│
├── lib/
│   ├── api/                          # Backend-specific utilities
│   │   ├── response.ts               # Standardized API response helpers
│   │   ├── errors.ts                 # Custom error classes
│   │   ├── logger.ts                 # Pino logger instance
│   │   ├── rate-limit.ts             # Rate limiting middleware
│   │   ├── auth.ts                   # JWT utilities (Phase 2)
│   │   ├── middleware.ts             # Middleware composition
│   │   └── email.ts                  # Email sender (Resend/Nodemailer)
│   │
│   ├── db/                           # Database layer
│   │   ├── client.ts                 # Prisma client singleton
│   │   └── seed.ts                   # Database seeder
│   │
│   └── validations/                  # Zod schemas (shared frontend/backend)
│       ├── contact.schema.ts
│       ├── booking.schema.ts
│       ├── analytics.schema.ts
│       ├── auth.schema.ts            # Phase 2
│       ├── review.schema.ts          # Phase 2
│       └── common.schema.ts          # Shared schemas (pagination, etc.)
│
├── services/                         # Business logic layer
│   ├── contact.service.ts
│   ├── booking.service.ts
│   ├── analytics.service.ts
│   ├── service-catalog.service.ts
│   ├── blog.service.ts
│   ├── auth.service.ts               # Phase 2
│   ├── user.service.ts               # Phase 2
│   ├── payment.service.ts            # Phase 2
│   ├── review.service.ts             # Phase 2
│   └── notification.service.ts       # Phase 2
│
├── repositories/                     # Data access layer
│   ├── contact.repository.ts
│   ├── booking.repository.ts
│   ├── analytics.repository.ts
│   ├── user.repository.ts            # Phase 2
│   ├── payment.repository.ts         # Phase 2
│   └── review.repository.ts          # Phase 2
│
└── types/
    ├── api.ts                        # API response types
    ├── booking.ts                    # Booking domain types
    ├── user.ts                       # User domain types (Phase 2)
    └── common.ts                     # Shared types
```

### Folder Rules

| Folder | Rule |
|--------|------|
| `app/api/` | Route Handlers only. Parse request, call service, return response. No business logic. |
| `services/` | Business logic. No HTTP concepts (req/res). Pure domain operations. |
| `repositories/` | Data access only. Prisma queries. No business rules. |
| `lib/api/` | Cross-cutting utilities. No domain logic. |
| `lib/validations/` | Zod schemas shared between frontend and backend. |
| `types/` | TypeScript interfaces/types only. No runtime code. |

### Import Dependency Graph

```
app/api/**/route.ts (Controller)
├── services/*.service.ts
│   ├── repositories/*.repository.ts
│   │   └── lib/db/client.ts
│   ├── lib/api/errors.ts
│   └── lib/api/logger.ts
├── lib/api/response.ts
├── lib/api/errors.ts
├── lib/api/rate-limit.ts
├── lib/api/auth.ts (Phase 2)
└── lib/validations/*.schema.ts
```

**Rule:** Arrows point downward only. Never create circular imports.

---

## 4. Module Architecture

### 4.1 Module Definition

Each module is a self-contained domain unit with its own controller, service, repository, and validation.

| Module | ID | Phase | Scope |
|--------|----|-------|-------|
| **Contact** | MOD-001 | MVP | Contact form submission, email notification |
| **Booking** | MOD-002 | MVP (log) → Phase 2 (full) | Booking record, WA redirect log, calendar |
| **Analytics** | MOD-003 | MVP | Event tracking persistence |
| **Service Catalog** | MOD-004 | MVP | Service data API (mirrors static content) |
| **Blog** | MOD-005 | MVP | Blog data API (mirrors static content) |
| **Auth** | MOD-006 | Phase 2 | Registration, login, JWT, sessions |
| **User** | MOD-007 | Phase 2 | User profile, role management |
| **Payment** | MOD-008 | Phase 2 | Payment processing, webhook handling |
| **Review** | MOD-009 | Phase 2 | Patient reviews, moderation |
| **Admin** | MOD-010 | Phase 2 | Dashboard data, admin operations |
| **Notification** | MOD-011 | Phase 2 | Email, WA, push notifications |

### 4.2 Module Interaction Diagram

```
┌──────────┐  ┌──────────┐  ┌──────────┐
│ Contact  │  │ Booking  │  │ Analytics│
│ MOD-001  │  │ MOD-002  │  │ MOD-003  │
└──────────┘  └────┬─────┘  └──────────┘
                   │
┌──────────┐  ┌────▼─────┐  ┌──────────┐
│ Service  │  │  Auth    │  │  User    │
│ Catalog  │  │ MOD-006  │  │ MOD-007  │
│ MOD-004  │  └────┬─────┘  └────┬─────┘
└──────────┘       │              │
              ┌────▼─────┐  ┌────▼─────┐
┌──────────┐  │ Payment  │  │ Review   │
│  Blog    │  │ MOD-008  │  │ MOD-009  │
│ MOD-005  │  └──────────┘  └──────────┘
└──────────┘
              ┌──────────┐  ┌──────────┐
              │  Admin   │  │Notifica- │
              │ MOD-010  │  │tion      │
              └──────────┘  │ MOD-011  │
                            └──────────┘
```

### 4.3 Module Template

Every module follows this structure:

```
Module: [Name]
├── Controller (app/api/[name]/route.ts)
│   ├── Parses request (body, query, params)
│   ├── Validates input (Zod schema)
│   ├── Calls service method
│   └── Returns standardized response
│
├── Service (services/[name].service.ts)
│   ├── Contains business rules
│   ├── Orchestrates repository calls
│   ├── Throws domain errors
│   └── Returns domain objects
│
├── Repository (repositories/[name].repository.ts)
│   ├── Prisma queries only
│   ├── CRUD operations
│   ├── Query builders
│   └── Returns raw data objects
│
└── Validation (lib/validations/[name].schema.ts)
    ├── Request body schemas
    ├── Query parameter schemas
    └── Response schemas (optional)
```

---

## 5. Layered Architecture Detail

### 5.1 Controller Layer (Route Handlers)

**Responsibility:** HTTP concerns only — parse request, validate, delegate to service, format response.

```typescript
// Pattern: app/api/[module]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { contactService } from "@/services/contact.service";
import { contactSchema } from "@/lib/validations/contact.schema";
import { apiResponse } from "@/lib/api/response";
import { rateLimit } from "@/lib/api/rate-limit";
import { logger } from "@/lib/api/logger";

// POST /api/contact
export async function POST(request: NextRequest) {
  try {
    // 1. Rate limiting
    const limited = await rateLimit(request, "contact", 5);
    if (limited) return apiResponse.tooManyRequests();

    // 2. Parse body
    const body = await request.json();

    // 3. Validate
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return apiResponse.validationError(parsed.error.issues);
    }

    // 4. Delegate to service
    const result = await contactService.submit(parsed.data);

    // 5. Return response
    return apiResponse.success(result, 201);
  } catch (error) {
    logger.error("Contact submission failed", { error });
    return apiResponse.serverError(error);
  }
}
```

**Rules:**
- Never import Prisma directly in route handlers
- Never contain business logic
- Always use `apiResponse` helpers for consistent format
- Always catch errors at controller level
- Always log errors with context

### 5.2 Service Layer

**Responsibility:** Business logic, orchestration, validation of business rules.

```typescript
// Pattern: services/[module].service.ts
import { contactRepository } from "@/repositories/contact.repository";
import { emailService } from "@/lib/api/email";
import { AppError } from "@/lib/api/errors";
import { logger } from "@/lib/api/logger";

class ContactService {
  async submit(data: ContactInput) {
    // 1. Business rule validation
    if (data.message.length > 5000) {
      throw new AppError("MESSAGE_TOO_LONG", "Message exceeds maximum length", 400);
    }

    // 2. Create record
    const record = await contactRepository.create(data);

    // 3. Side effects (email notification)
    await emailService.sendAdminNotification({
      subject: `New Contact: ${data.nama}`,
      body: `${data.nama} (${data.email}): ${data.pesan}`,
    });

    logger.info("Contact submitted", { contactId: record.id, name: data.nama });

    return { id: record.id, message: "Contact submitted successfully" };
  }
}

export const contactService = new ContactService();
```

**Rules:**
- No HTTP concepts (NextRequest, NextResponse, status codes)
- Throw `AppError` for business rule violations
- Log significant operations
- Return domain objects (not HTTP responses)

### 5.3 Repository Layer

**Responsibility:** Data access only — Prisma queries, no business rules.

```typescript
// Pattern: repositories/[module].repository.ts
import { prisma } from "@/lib/db/client";

class ContactRepository {
  async create(data: ContactInput) {
    return prisma.contactSubmission.create({
      data: {
        name: data.nama,
        email: data.email,
        message: data.pesan,
        source: data.source ?? "website",
      },
    });
  }

  async findAll(params: PaginationParams) {
    return prisma.contactSubmission.findMany({
      skip: params.offset,
      take: params.limit,
      orderBy: { createdAt: "desc" },
    });
  }

  async findById(id: string) {
    return prisma.contactSubmission.findUnique({ where: { id } });
  }
}

export const contactRepository = new ContactRepository();
```

**Rules:**
- Only Prisma queries
- No business logic or validation
- Return raw data objects
- Accept typed parameters (not HTTP request objects)

---

## 6. Error Handling Strategy

### 6.1 Error Class Hierarchy

```
Error (JavaScript built-in)
└── AppError (base application error)
    ├── ValidationError (400) — Zod validation failure
    ├── NotFoundError (404) — Resource not found
    ├── AuthenticationError (401) — Missing/invalid auth
    ├── ForbiddenError (403) — Insufficient permissions
    ├── ConflictError (409) — Duplicate resource
    ├── TooManyRequestsError (429) — Rate limit exceeded
    └── ExternalServiceError (502) — Third-party failure
```

### 6.2 AppError Base Class

```typescript
// lib/api/errors.ts
export class AppError extends Error {
  constructor(
    public code: string,
    message: string,
    public statusCode: number = 500,
    public details?: Record<string, unknown>
  ) {
    super(message);
    this.name = "AppError";
  }
}

export class ValidationError extends AppError {
  constructor(
    public issues: Array<{ field: string; message: string }>
  ) {
    super("VALIDATION_ERROR", "Validation failed", 400, { issues });
    this.name = "ValidationError";
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string, id?: string) {
    super(
      "NOT_FOUND",
      `${resource}${id ? ` with ID ${id}` : ""} not found`,
      404
    );
    this.name = "NotFoundError";
  }
}

export class AuthenticationError extends AppError {
  constructor(message = "Authentication required") {
    super("AUTHENTICATION_ERROR", message, 401);
    this.name = "AuthenticationError";
  }
}

export class ForbiddenError extends AppError {
  constructor(message = "Insufficient permissions") {
    super("FORBIDDEN", message, 403);
    this.name = "ForbiddenError";
  }
}

export class ConflictError extends AppError {
  constructor(resource: string, field: string) {
    super("CONFLICT", `${resource} with this ${field} already exists`, 409);
    this.name = "ConflictError";
  }
}

export class TooManyRequestsError extends AppError {
  constructor(retryAfter: number) {
    super("RATE_LIMIT_EXCEEDED", "Too many requests", 429, { retryAfter });
    this.name = "TooManyRequestsError";
  }
}
```

### 6.3 Error Response Format

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": {
      "issues": [
        { "field": "email", "message": "Format email tidak valid" },
        { "field": "nama", "message": "Nama wajib diisi" }
      ]
    }
  },
  "meta": {
    "timestamp": "2026-06-19T10:30:00Z",
    "requestId": "req_abc123"
  }
}
```

### 6.4 Error Handling Rules

| Scenario | Error Class | HTTP Status | Behavior |
|----------|-------------|-------------|----------|
| Zod validation fails | `ValidationError` | 400 | Return field-level errors |
| Resource not found | `NotFoundError` | 404 | Return resource type |
| Missing auth token | `AuthenticationError` | 401 | Prompt login |
| Invalid role | `ForbiddenError` | 403 | Deny access |
| Duplicate email | `ConflictError` | 409 | Suggest login |
| Rate limit hit | `TooManyRequestsError` | 429 | Include `Retry-After` header |
| External API fails | `ExternalServiceError` | 502 | Log + fallback |
| Unknown error | `AppError` | 500 | Log full stack, return generic message |

### 6.5 Global Error Handling in Controllers

Every route handler wraps logic in try/catch:

```typescript
try {
  // ... controller logic
} catch (error) {
  if (error instanceof AppError) {
    return apiResponse.error(error.code, error.message, error.statusCode, error.details);
  }
  // Unknown error — never expose internal details
  logger.error("Unhandled error", {
    error,
    stack: error instanceof Error ? error.stack : undefined,
  });
  return apiResponse.error("INTERNAL_ERROR", "An unexpected error occurred", 500);
}
```

---

## 7. Logging Strategy

### 7.1 Logger Configuration

```typescript
// lib/api/logger.ts
import pino from "pino";

export const logger = pino({
  level: process.env.LOG_LEVEL ?? "info",
  transport:
    process.env.NODE_ENV === "development"
      ? { target: "pino-pretty", options: { colorize: true } }
      : undefined,
  base: {
    env: process.env.NODE_ENV,
    service: "careone-api",
  },
  serializers: {
    error: pino.stdSerializers.err,
    req: pino.stdSerializers.req,
    res: pino.stdSerializers.res,
  },
});
```

### 7.2 Log Levels

| Level | Usage | Example |
|-------|-------|---------|
| `fatal` | Application crash, data corruption | Database connection lost |
| `error` | Request failures, business rule violations | Booking creation failed |
| `warn` | Recoverable issues, degraded operations | Rate limit approaching, retry triggered |
| `info` | Significant business events | Contact submitted, booking created |
| `debug` | Development troubleshooting | Query parameters, intermediate state |
| `trace` | Fine-grained diagnostic | Full request/response bodies |

### 7.3 Structured Log Format

```json
{
  "level": "info",
  "time": "2026-06-19T10:30:00.000Z",
  "env": "production",
  "service": "careone-api",
  "module": "booking",
  "action": "create",
  "bookingId": "bk_abc123",
  "serviceType": "Home Care",
  "durationMs": 45,
  "requestId": "req_xyz789"
}
```

### 7.4 Logging Rules

| Event | Level | Context |
|-------|-------|---------|
| API request received | `info` | method, path, requestId |
| Successful response | `info` | statusCode, durationMs |
| Validation error | `warn` | field, issues |
| Business error | `error` | errorCode, module, context |
| External API call | `info` | url, statusCode, durationMs |
| External API failure | `error` | url, error, retryCount |
| Database query (slow > 1s) | `warn` | query, durationMs |
| Authentication failure | `warn` | userId, reason |
| Rate limit triggered | `warn` | ip, endpoint, limit |
| Unhandled exception | `fatal` | stack trace |

### 7.5 Request ID Tracking

Every request receives a unique `requestId` for tracing:

```typescript
// lib/api/middleware.ts
import { nanoid } from "nanoid";

export function withRequestId(request: NextRequest): string {
  return request.headers.get("x-request-id") ?? `req_${nanoid(12)}`;
}
```

---

## 8. Security Strategy

### 8.1 Security Layers

| Layer | Mechanism | Scope |
|-------|-----------|-------|
| Transport | HTTPS (Vercel auto SSL) | All traffic |
| Headers | CSP, X-Frame-Options, X-Content-Type-Options | All responses |
| Input | Zod validation | All API endpoints |
| Rate Limiting | Upstash / in-memory counter | All API endpoints |
| Authentication | JWT (Phase 2) | Protected endpoints |
| Authorization | Role-based access (Phase 2) | Admin endpoints |
| Data | Parameterized queries (Prisma) | Database access |
| Secrets | Environment variables | All services |

### 8.2 Security Headers

```typescript
// next.config.mjs
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-XSS-Protection", value: "1; mode=block" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https:",
      "font-src 'self' https://fonts.gstatic.com",
      "connect-src 'self' https://www.google-analytics.com",
    ].join("; "),
  },
];
```

### 8.3 Rate Limiting Policy

| Endpoint | Limit | Window | Strategy |
|----------|-------|--------|----------|
| `POST /api/contact` | 5 requests | 15 minutes | Per IP |
| `POST /api/booking` | 10 requests | 15 minutes | Per IP |
| `POST /api/analytics/events` | 60 requests | 1 minute | Per IP |
| `POST /api/auth/login` | 5 requests | 15 minutes | Per IP + per email |
| `POST /api/auth/register` | 3 requests | 1 hour | Per IP |
| `GET /api/*` | 100 requests | 1 minute | Per IP |

### 8.4 Environment Variables

```env
# Database (Phase 2)
DATABASE_URL=postgresql://user:pass@host:5432/careone

# JWT (Phase 2)
JWT_SECRET=<random-256-bit>
JWT_REFRESH_SECRET=<random-256-bit>
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# Email
RESEND_API_KEY=re_xxxxx
ADMIN_EMAIL=admin@careonemedisline.id

# Analytics
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# Rate Limiting (Phase 2)
UPSTASH_REDIS_URL=redis://...
UPSTASH_REDIS_TOKEN=xxx

# WhatsApp
WA_PHONE_NUMBER=62811666584
```

---

## 9. Database Strategy

### 9.1 MVP (No Database)

MVP operates without a database. Contact form submissions are:
1. Logged via structured logging (Pino)
2. Sent to admin email via Resend
3. Optionally stored in a JSON file (development only)

### 9.2 Phase 2 (PostgreSQL + Prisma)

```
┌─────────────────────────────────────────────┐
│                  PostgreSQL                  │
├──────────┬──────────┬──────────┬────────────┤
│ users    │ bookings │ payments │ reviews    │
│ services │ blog     │ contacts │ analytics  │
└──────────┴──────────┴──────────┴────────────┘
```

See `SERVICES.md` for full entity relationship and Prisma schema.

### 9.3 Prisma Configuration

```prisma
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// Models defined in SERVICES.md
```

---

## 10. Middleware Pipeline

### 10.1 Middleware Composition

```typescript
// lib/api/middleware.ts
type Middleware = (
  request: NextRequest,
  context?: Record<string, unknown>
) => Promise<NextResponse | null>;

export function compose(...middlewares: Middleware[]): Middleware {
  return async (request, context = {}) => {
    for (const mw of middlewares) {
      const result = await mw(request, context);
      if (result) return result; // Short-circuit on rejection
    }
    return null; // Continue to handler
  };
}
```

### 10.2 Middleware Stack

```
Request → [Rate Limiter] → [Request Logger] → [Auth Guard (Phase 2)] → [Handler]
                                                                    ↓
Response ← [Response Logger] ← [Error Handler] ←──────────────┘
```

| Middleware | Phase | Purpose |
|-----------|-------|---------|
| Rate Limiter | MVP | Prevent abuse |
| Request Logger | MVP | Log method, path, requestId |
| Auth Guard | Phase 2 | Verify JWT, attach user |
| Role Guard | Phase 2 | Check user permissions |
| Response Logger | MVP | Log status, duration |

---

## 11. Deployment Strategy

### 11.1 Deployment Architecture

```
┌──────────────────────────────────────┐
│              Vercel                   │
│                                      │
│  ┌───────────┐  ┌─────────────────┐  │
│  │ Edge CDN  │  │ Serverless      │  │
│  │ (Static)  │  │ Functions       │  │
│  │ SSG Pages │  │ API Routes      │  │
│  └───────────┘  └───────┬─────────┘  │
│                         │            │
└─────────────────────────┼────────────┘
                          │
                 ┌────────▼─────────┐
                 │   PostgreSQL     │
                 │   (Neon/Supabase)│
                 └──────────────────┘
```

### 11.2 Environment Strategy

| Environment | Purpose | Database | Logging |
|-------------|---------|----------|---------|
| `development` | Local development | SQLite (Prisma) | `debug`, pretty-print |
| `preview` | Vercel preview deploys | Shared PostgreSQL (branch DB) | `info` |
| `production` | Live site | Production PostgreSQL | `warn` (errors to `error`) |

---

## 12. AI Agent Quick Start Guide

### For implementing a new API endpoint:

1. Create `app/api/[module]/route.ts`
2. Define Zod schema in `lib/validations/[module].schema.ts`
3. Create service in `services/[module].service.ts`
4. Create repository in `repositories/[module].repository.ts` (if database needed)
5. Use `apiResponse` helpers for consistent response format
6. Wrap handler in try/catch with `AppError` handling
7. Add rate limiting via `rateLimit()` helper
8. Log significant events with `logger`

### For adding a new module:

1. Define the module in this architecture document
2. Create validation schemas (request + query)
3. Create repository with CRUD operations
4. Create service with business logic
5. Create route handler(s) with middleware
6. Add Prisma model to `prisma/schema.prisma`
7. Run `npx prisma migrate dev` to apply
8. Write tests (Phase 2+)

### For adding authentication (Phase 2):

1. Install `jose` for JWT operations
2. Create `lib/api/auth.ts` with sign/verify helpers
3. Create auth middleware in `lib/api/middleware.ts`
4. Apply middleware to protected routes
5. Store refresh tokens in database
6. Implement token rotation on refresh
