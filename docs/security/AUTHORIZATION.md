# Authorization — Klinik Care One Medisline

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0, Backend Architecture v1.0, API Spec v1.0, Business Rules v1.0
> **Status:** MVP (Public-Only) → Phase 2 (RBAC)
> **Standard:** OWASP Authorization Cheat Sheet, NIST RBAC Model

---

## 1. Authorization Model Overview

### 1.1 Model: Role-Based Access Control (RBAC)

The application implements a **flat RBAC** model with three roles. No role hierarchy inheritance — permissions are explicitly assigned per role.

| Phase | Authorization Model | Description |
|-------|-------------------|-------------|
| **MVP** | None | All endpoints are public; no user accounts |
| **Phase 2** | Flat RBAC | 3 roles: `PATIENT`, `STAFF`, `ADMIN` |
| **Phase 3** | RBAC + Resource-level | Add resource ownership checks (e.g., patient owns booking) |

### 1.2 Authorization Architecture

```
┌────────────────────────────────────────────────────────┐
│                   Incoming Request                      │
│   Authorization: Bearer <jwt>                          │
└───────────────────────┬────────────────────────────────┘
                        │
                        ▼
┌────────────────────────────────────────────────────────┐
│              Auth Guard Middleware                      │
│                                                        │
│  1. Extract Bearer token                               │
│  2. Verify JWT signature + expiry                      │
│  3. Extract { userId, email, role }                    │
│  4. Check role against endpoint's required roles       │
│                                                        │
│  Pass → Attach AuthContext to request                  │
│  Fail → 401 (no token) or 403 (wrong role)            │
└───────────────────────┬────────────────────────────────┘
                        │
                        ▼
┌────────────────────────────────────────────────────────┐
│              Service Layer                              │
│                                                        │
│  5. Resource ownership checks                          │
│     (e.g., patient can only view own bookings)         │
│  6. Business rule validation                           │
│     (e.g., only COMPLETED bookings can be reviewed)    │
└────────────────────────────────────────────────────────┘
```

---

## 2. Role Definitions

### 2.1 Role Summary

| Role | ID | Description | Default Assignment |
|------|----|-------------|-------------------|
| `PATIENT` | `R-001` | Registered clinic patient | Auto-assigned on registration |
| `STAFF` | `R-002` | Clinic operational staff (nurses, receptionists) | Assigned by ADMIN only |
| `ADMIN` | `R-003` | Clinic administrator with full system access | Seeded manually; never self-assigned |

### 2.2 Role Assignment Rules (BR-AU04)

| Rule | Constraint |
|------|-----------|
| Default role on registration | `PATIENT` |
| Who can change roles | `ADMIN` only |
| Self-assignment of `ADMIN` | FORBIDDEN |
| Self-assignment of `STAFF` | FORBIDDEN |
| Role downgrade by user | FORBIDDEN (only ADMIN) |

---

## 3. Permission Matrix

### 3.1 Endpoint Permissions

| Endpoint | Method | Public | PATIENT | STAFF | ADMIN | Notes |
|----------|--------|--------|---------|-------|-------|-------|
| `/api/contact` | POST | Yes | Yes | Yes | Yes | Public contact form |
| `/api/booking` | POST | Yes | Yes | Yes | Yes | Public booking (MVP) |
| `/api/analytics/events` | POST | Yes | Yes | Yes | Yes | Public tracking |
| `/api/services` | GET | Yes | Yes | Yes | Yes | Public service catalog |
| `/api/services/:slug` | GET | Yes | Yes | Yes | Yes | Public service detail |
| `/api/blog` | GET | Yes | Yes | Yes | Yes | Public blog listing |
| `/api/blog/:slug` | GET | Yes | Yes | Yes | Yes | Public blog article |
| `/api/auth/register` | POST | Yes | - | - | - | Public registration |
| `/api/auth/login` | POST | Yes | - | - | - | Public login |
| `/api/auth/refresh` | POST | - | Yes | Yes | Yes | Any authenticated user (cookie) |
| `/api/auth/logout` | POST | - | Yes | Yes | Yes | Any authenticated user |
| `/api/bookings` | GET | - | - | Yes | Yes | Admin/staff booking list |
| `/api/bookings` | POST | - | Yes | Yes | Yes | Authenticated booking |
| `/api/bookings/:id` | GET | - | Yes* | Yes | Yes | *Own bookings only |
| `/api/bookings/:id` | PATCH | - | - | Yes | Yes | Staff/admin status update |
| `/api/reviews` | GET | Yes | Yes | Yes | Yes | Public (APPROVED only) |
| `/api/reviews` | POST | - | Yes | - | - | Patient with COMPLETED booking |
| `/api/reviews/:id` | PATCH | - | - | - | Yes | Admin moderation |
| `/api/reviews/:id` | DELETE | - | - | - | Yes | Admin removal |
| `/api/payments` | GET | - | - | - | Yes | Admin payment list |
| `/api/payments/:id` | GET | - | - | - | Yes | Admin payment detail |
| `/api/payments/webhook` | POST | Yes** | - | - | - | **Gateway signature verified |
| `/api/users` | GET | - | - | - | Yes | Admin user management |
| `/api/users/:id` | GET | - | Yes* | Yes | Yes | *Own profile only |
| `/api/users/:id` | PATCH | - | Yes* | - | Yes | *Own profile only |
| `/api/users/:id` | DELETE | - | - | - | Yes | Admin user deletion |
| `/api/admin/dashboard` | GET | - | - | - | Yes | Admin dashboard |
| `/api/admin/analytics` | GET | - | - | - | Yes | Admin analytics |

### 3.2 Permission Categories

| Permission ID | Permission Name | Roles | Description |
|--------------|----------------|-------|-------------|
| `P-001` | `booking:create` | PATIENT, STAFF, ADMIN | Create a new booking |
| `P-002` | `booking:read:own` | PATIENT, STAFF, ADMIN | View own bookings |
| `P-003` | `booking:read:all` | STAFF, ADMIN | View all bookings |
| `P-004` | `booking:update:status` | STAFF, ADMIN | Change booking status |
| `P-005` | `booking:cancel:own` | PATIENT | Cancel own PENDING bookings |
| `P-006` | `review:create` | PATIENT | Submit review for COMPLETED booking |
| `P-007` | `review:read:public` | Public | View approved reviews |
| `P-008` | `review:moderate` | ADMIN | Approve/hide/reject reviews |
| `P-009` | `review:delete` | ADMIN | Delete reviews |
| `P-010` | `user:read:own` | PATIENT, STAFF, ADMIN | View own profile |
| `P-011` | `user:read:all` | ADMIN | View all users |
| `P-012` | `user:update:own` | PATIENT, STAFF, ADMIN | Update own profile |
| `P-013` | `user:update:role` | ADMIN | Change user roles |
| `P-014` | `user:delete` | ADMIN | Delete user accounts |
| `P-015` | `payment:read:all` | ADMIN | View all payments |
| `P-016` | `admin:dashboard` | ADMIN | Access admin dashboard |
| `P-017` | `admin:analytics` | ADMIN | Access analytics data |
| `P-018` | `service:manage` | STAFF, ADMIN | Create/update services (Phase 2) |
| `P-019` | `blog:manage` | ADMIN | Create/update blog posts (Phase 2) |
| `P-020` | `contact:read:all` | STAFF, ADMIN | View all contact submissions |

---

## 4. Resource-Level Authorization

### 4.1 Ownership Rules

Beyond role checks, certain resources require ownership verification:

| Resource | Ownership Rule | Enforcement Layer |
|----------|---------------|-------------------|
| Booking | PATIENT can only access own bookings (`userId == auth.userId`) | Service layer |
| Review | PATIENT can only create review for own COMPLETED booking | Service layer |
| User Profile | PATIENT can only update own profile (`userId == auth.userId`) | Service layer |
| Payment | PATIENT cannot directly access payments (linked via booking) | Service layer |

### 4.2 Ownership Check Pattern

```typescript
// Service layer ownership enforcement pattern
async findById(
  id: string,
  auth: AuthContext
): Promise<Booking> {
  const booking = await bookingRepository.findById(id);

  if (!booking) {
    throw new NotFoundError("Booking", id);
  }

  // Ownership check: patients can only view own bookings
  if (auth.role === "PATIENT" && booking.userId !== auth.userId) {
    throw new ForbiddenError(
      "Anda tidak memiliki akses ke booking ini"
    );
  }

  return booking;
}
```

### 4.3 Booking Status Transition Authorization (BR-BK07)

| Transition | Allowed Roles | Additional Conditions |
|-----------|--------------|----------------------|
| `PENDING` -> `CONFIRMED` | STAFF, ADMIN | - |
| `PENDING` -> `CANCELLED` | PATIENT (own), STAFF, ADMIN | - |
| `CONFIRMED` -> `IN_PROGRESS` | STAFF, ADMIN | Service date has arrived |
| `IN_PROGRESS` -> `COMPLETED` | STAFF, ADMIN | - |
| `COMPLETED` -> `REVIEWED` | System | Patient submits review |
| `CONFIRMED` -> `CANCELLED` | STAFF, ADMIN | `cancellationReason` required |

---

## 5. Database-Level Authorization (Supabase RLS)

### 5.1 Row Level Security Policies

All tables with user data implement Supabase Row Level Security (RLS) as a defense-in-depth layer:

| Table | SELECT | INSERT | UPDATE | DELETE |
|-------|--------|--------|--------|--------|
| `users` | Own row or ADMIN | Public (registration) | Own row | ADMIN |
| `bookings` | Own rows or STAFF/ADMIN | Public (MVP) or Authenticated | STAFF/ADMIN | ADMIN |
| `contact_submissions` | STAFF/ADMIN | Public | - | ADMIN |
| `analytics_events` | ADMIN | Public | - | - |
| `reviews` | APPROVED (public) | Authenticated (own COMPLETED booking) | ADMIN | ADMIN |
| `services` | Public (active only) | ADMIN | ADMIN | ADMIN |
| `blog_posts` | PUBLISHED (public) | ADMIN | ADMIN | ADMIN |
| `payments` | ADMIN | System | System | - |
| `refresh_tokens` | - (internal only) | System | - | System (cascade on user delete) |
| `audit_logs` | ADMIN | System | - (immutable) | - (immutable) |
| `team_members` | Public (active) | ADMIN | ADMIN | ADMIN |
| `testimonials` | Public (active) | ADMIN | ADMIN | ADMIN |
| `clinic_photos` | Public (active) | ADMIN | ADMIN | ADMIN |

### 5.2 RLS Policy Examples

```sql
-- Bookings: patients see own, staff/admin see all
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "bookings_own_read"
  ON bookings FOR SELECT
  USING (
    user_id = auth.uid()
    OR auth.jwt()->>'role' IN ('ADMIN', 'STAFF')
  );

CREATE POLICY "bookings_public_insert"
  ON bookings FOR INSERT
  WITH CHECK (true);

CREATE POLICY "bookings_staff_write"
  ON bookings FOR UPDATE
  USING (auth.jwt()->>'role' IN ('ADMIN', 'STAFF'));

-- Users: patients see own profile, admin sees all
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "users_own_read"
  ON users FOR SELECT
  USING (
    id = auth.uid()
    OR auth.jwt()->>'role' = 'ADMIN'
  );

CREATE POLICY "users_own_update"
  ON users FOR UPDATE
  USING (id = auth.uid());

-- Audit logs: admin read-only, immutable
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "audit_admin_read"
  ON audit_logs FOR SELECT
  USING (auth.jwt()->>'role' = 'ADMIN');
-- No UPDATE/DELETE policy: audit logs are IMMUTABLE
```

---

## 6. Authorization Middleware Implementation

### 6.1 Role Guard Factory

```typescript
// lib/api/middleware.ts

type Middleware = (
  request: NextRequest,
  context?: Record<string, unknown>
) => Promise<NextResponse | null>;

export function requireRole(...roles: string[]): Middleware {
  return async (
    request: NextRequest,
    context: Record<string, unknown>
  ) => {
    const auth = context.auth as AuthContext | undefined;

    if (!auth) {
      throw new AuthenticationError(
        "Token autentikasi tidak ditemukan"
      );
    }

    if (!roles.includes(auth.role)) {
      throw new ForbiddenError(
        "Anda tidak memiliki akses ke resource ini"
      );
    }

    return null; // Continue to handler
  };
}
```

### 6.2 Route Handler Usage

```typescript
// app/api/bookings/[id]/route.ts — GET
import { NextRequest } from "next/server";
import { authGuard } from "@/lib/api/middleware";
import { bookingService } from "@/services/booking.service";
import { apiResponse } from "@/lib/api/response";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Authenticate (any valid token)
    const auth = await authGuard(request);

    // Service layer handles ownership check
    const booking = await bookingService.findById(params.id, auth);

    return apiResponse.success(booking);
  } catch (error) {
    // ... standard error handling
  }
}

// app/api/bookings/[id]/route.ts — PATCH
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Require STAFF or ADMIN role
    const auth = await authGuard(request, ["STAFF", "ADMIN"]);

    const body = await request.json();
    const booking = await bookingService.updateStatus(
      params.id,
      body,
      auth
    );

    return apiResponse.success(booking);
  } catch (error) {
    // ... standard error handling
  }
}
```

### 6.3 Admin Dashboard Guard

```typescript
// app/api/admin/dashboard/route.ts
export async function GET(request: NextRequest) {
  try {
    // Only ADMIN can access
    const auth = await authGuard(request, ["ADMIN"]);

    const dashboard = await adminService.getDashboardData();
    return apiResponse.success(dashboard);
  } catch (error) {
    // ... standard error handling
  }
}
```

---

## 7. Admin-Only Operations

### 7.1 Administrative Actions

These operations are restricted to `ADMIN` role only:

| Operation | Endpoint | Description |
|-----------|----------|-------------|
| User role change | `PATCH /api/users/:id` | Promote/demote users |
| User deletion | `DELETE /api/users/:id` | Remove user accounts |
| Review moderation | `PATCH /api/reviews/:id` | Approve/hide/reject reviews |
| Review deletion | `DELETE /api/reviews/:id` | Permanently remove reviews |
| Dashboard access | `GET /api/admin/dashboard` | View system metrics |
| Analytics access | `GET /api/admin/analytics` | View detailed analytics |
| Payment management | `GET /api/payments` | View all payment records |
| Service management | `POST/PATCH /api/services` | Create/update service catalog |
| Blog management | `POST/PATCH /api/blog` | Create/update blog posts |

### 7.2 Privilege Escalation Prevention

| Attack Vector | Mitigation |
|--------------|-----------|
| Self-promotion to ADMIN | Role changes only via ADMIN; no self-assignment endpoint |
| JWT payload tampering | JWT signature verification; role extracted server-side |
| Role injection in registration | Registration always sets `PATIENT`; role field ignored |
| IDOR on admin endpoints | Auth middleware checks role before handler executes |
| Session fixation | Token rotation on every refresh; logout clears all tokens |

---

## 8. Authorization Testing Checklist

### 8.1 Role-Based Tests

- [ ] Unauthenticated request to protected endpoint returns `401`
- [ ] PATIENT cannot access `GET /api/bookings` (admin list) -> `403`
- [ ] PATIENT cannot access `PATCH /api/bookings/:id` -> `403`
- [ ] PATIENT cannot access `GET /api/admin/dashboard` -> `403`
- [ ] PATIENT cannot access `GET /api/users` (admin list) -> `403`
- [ ] STAFF can access `GET /api/bookings` -> `200`
- [ ] STAFF can access `PATCH /api/bookings/:id` -> `200`
- [ ] STAFF cannot access `GET /api/admin/dashboard` -> `403`
- [ ] STAFF cannot access `DELETE /api/users/:id` -> `403`
- [ ] ADMIN can access all endpoints -> `200`
- [ ] PATIENT cannot self-assign `STAFF` role -> `403`
- [ ] PATIENT cannot self-assign `ADMIN` role -> `403`

### 8.2 Ownership Tests

- [ ] PATIENT can view own booking -> `200`
- [ ] PATIENT cannot view another patient's booking -> `403`
- [ ] PATIENT can cancel own PENDING booking -> `200`
- [ ] PATIENT cannot cancel CONFIRMED booking -> `422`
- [ ] PATIENT cannot cancel another patient's booking -> `403`
- [ ] STAFF can view any booking -> `200`
- [ ] STAFF can update any booking status -> `200`
- [ ] PATIENT can only review own COMPLETED booking -> `201`
- [ ] PATIENT cannot review another patient's booking -> `403`

### 8.3 RLS Tests

- [ ] Direct DB query as patient role returns only own bookings
- [ ] Direct DB query as admin role returns all bookings
- [ ] Direct DB query returns only PUBLISHED blog posts
- [ ] Direct DB query returns only APPROVED reviews
- [ ] Audit logs cannot be modified or deleted by any role
- [ ] Contact submissions only visible to STAFF/ADMIN
- [ ] Analytics events can only be inserted by public, read by ADMIN
