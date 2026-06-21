# Validation Rules — Klinik Care One Medisline

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0, Business Rules v1.0, API Spec v1.0
> **Strategy:** Zod schemas shared between frontend (React Hook Form) and backend (API Route Handlers)

---

## 1. Validation Architecture

### 1.1 Shared Schema Pattern

All Zod schemas live in `src/lib/validations/` and are imported by both:
- **Frontend:** `react-hook-form` + `zodResolver()` for client-side validation
- **Backend:** API Route Handlers for server-side validation

```
src/lib/validations/
├── contact.schema.ts    # Contact form schemas
├── booking.schema.ts    # Booking form schemas
├── analytics.schema.ts  # Analytics event schemas
├── common.schema.ts     # Shared utilities (pagination, etc.)
├── auth.schema.ts       # Auth schemas (Phase 2)
├── review.schema.ts     # Review schemas (Phase 2)
└── index.ts             # Re-exports
```

### 1.2 Validation Layers

```
┌──────────────────────────────────────────────┐
│ Client-Side (React Hook Form + zodResolver)  │
│ • Immediate feedback                         │
│ • Prevents invalid submission                │
│ • UX: inline errors, field highlighting      │
└──────────────────────┬───────────────────────┘
                       │ HTTP Request
                       ▼
┌──────────────────────────────────────────────┐
│ Server-Side (API Route Handler)              │
│ • Re-validates with same Zod schema          │
│ • Catches bypassed client validation         │
│ • Returns field-level error details          │
└──────────────────────┬───────────────────────┘
                       │ Validated data
                       ▼
┌──────────────────────────────────────────────┐
│ Service Layer (Business Rules)               │
│ • Cross-field validation                     │
│ • Domain-specific constraints                │
│ • Duplicate detection, capacity checks       │
└──────────────────────────────────────────────┘
```

### 1.3 Validation Response Format

On validation failure, the API returns:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": {
      "issues": [
        { "field": "email", "message": "Format email tidak valid" },
        { "field": "nama", "message": "Nama wajib diisi (minimal 2 karakter)" }
      ]
    }
  }
}
```

### 1.4 Zod-to-Error Mapper

```typescript
// lib/api/response.ts
import { ZodIssue } from "zod";

export function mapZodIssues(issues: ZodIssue[]): Array<{ field: string; message: string }> {
  return issues.map((issue) => ({
    field: issue.path.join("."),
    message: issue.message,
  }));
}
```

---

## 2. MVP Validation Schemas

---

### 2.1 Contact Form Schema

**File:** `src/lib/validations/contact.schema.ts`
**Business Rules:** BR-CT01
**Endpoints:** POST /api/contact

```typescript
import { z } from "zod";

export const contactSchema = z.object({
  nama: z
    .string({ required_error: "Nama wajib diisi" })
    .min(2, "Nama minimal 2 karakter")
    .max(100, "Nama maksimal 100 karakter")
    .regex(/^[a-zA-Z\s.'-]+$/, "Nama hanya boleh berisi huruf dan spasi")
    .trim(),

  email: z
    .string({ required_error: "Email wajib diisi" })
    .email("Format email tidak valid")
    .max(255, "Email terlalu panjang")
    .trim()
    .toLowerCase(),

  pesan: z
    .string({ required_error: "Pesan wajib diisi" })
    .min(10, "Pesan minimal 10 karakter")
    .max(5000, "Pesan maksimal 5000 karakter"),

  source: z
    .string()
    .max(100, "Source terlalu panjang")
    .optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
```

**Validation Rules Summary:**

| Field | Required | Min | Max | Pattern | Error Message (ID) |
|-------|----------|-----|-----|---------|-------------------|
| `nama` | Yes | 2 | 100 | `/^[a-zA-Z\s.'-]+$/` | "Nama hanya boleh berisi huruf dan spasi" |
| `email` | Yes | — | 255 | Valid email | "Format email tidak valid" |
| `pesan` | Yes | 10 | 5000 | — | "Pesan minimal 10 karakter" |
| `source` | No | — | 100 | — | — |

---

### 2.2 Booking Form Schema

**File:** `src/lib/validations/booking.schema.ts`
**Business Rules:** BR-BK01
**Endpoints:** POST /api/booking

```typescript
import { z } from "zod";

export const VALID_SERVICES = [
  "home-care",
  "hospital-care",
  "emergency-caregiver",
  "paket-khitan",
  "infus-vitamin",
] as const;

export type ServiceSlug = (typeof VALID_SERVICES)[number];

// Helper to validate date is not in the past
function isValidFutureDate(dateStr: string): boolean {
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date >= today;
}

function isWithinMaxDays(dateStr: string, maxDays: number): boolean {
  const date = new Date(dateStr);
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + maxDays);
  return date <= maxDate;
}

export const bookingSchema = z.object({
  layanan: z
    .string({ required_error: "Pilih layanan" })
    .refine(
      (val) => VALID_SERVICES.includes(val as ServiceSlug),
      { message: "Layanan tidak valid" }
    ),

  tanggal: z
    .string({ required_error: "Pilih tanggal" })
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal harus YYYY-MM-DD")
    .refine(isValidFutureDate, { message: "Tanggal tidak boleh di masa lalu" })
    .refine((d) => isWithinMaxDays(d, 90), {
      message: "Tanggal maksimal 90 hari dari sekarang",
    }),

  nama: z
    .string({ required_error: "Nama wajib diisi" })
    .min(2, "Nama minimal 2 karakter")
    .max(100, "Nama maksimal 100 karakter")
    .trim(),

  nomorHp: z
    .string({ required_error: "Nomor HP wajib diisi" })
    .regex(/^08\d{8,12}$/, "Format nomor: 08xxxxxxxxx (10-14 digit)")
    .refine((val) => val.length >= 10 && val.length <= 14, {
      message: "Nomor HP harus 10-14 digit",
    }),

  source: z
    .string()
    .max(100)
    .optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;
```

**Validation Rules Summary:**

| Field | Required | Constraints | Error Message (ID) |
|-------|----------|-------------|-------------------|
| `layanan` | Yes | Enum: 5 valid slugs | "Layanan tidak valid" |
| `tanggal` | Yes | YYYY-MM-DD, not past, ≤90 days | "Tanggal tidak boleh di masa lalu" |
| `nama` | Yes | 2–100 chars | "Nama minimal 2 karakter" |
| `nomorHp` | Yes | `^08\d{8,12}$` | "Format nomor: 08xxxxxxxxx (10-14 digit)" |
| `source` | No | Max 100 chars | — |

---

### 2.3 Analytics Event Schema

**File:** `src/lib/validations/analytics.schema.ts`
**Business Rules:** BR-AN01, BR-AN02, BR-AN04
**Endpoints:** POST /api/analytics/events

```typescript
import { z } from "zod";

export const VALID_EVENT_NAMES = [
  "wa_click",
  "booking_start",
  "booking_submit",
  "phone_click",
  "service_view",
  "blog_read",
] as const;

export type AnalyticsEventName = (typeof VALID_EVENT_NAMES)[number];

export const analyticsEventSchema = z.object({
  event: z
    .string({ required_error: "Event name is required" })
    .refine(
      (val) => VALID_EVENT_NAMES.includes(val as AnalyticsEventName),
      { message: `Invalid event name. Must be one of: ${VALID_EVENT_NAMES.join(", ")}` }
    ),

  properties: z
    .record(z.string().max(200))
    .max(10, "Maximum 10 properties per event")
    .optional(),

  sessionId: z
    .string()
    .max(100)
    .optional(),

  pageUrl: z
    .string()
    .max(500)
    .optional(),
});

export const analyticsBatchSchema = z.object({
  events: z
    .array(analyticsEventSchema)
    .min(1, "At least one event required")
    .max(10, "Maximum 10 events per batch"),

  sessionId: z
    .string()
    .max(100)
    .optional(),
});

// Union schema: single event OR batch
export const analyticsPayloadSchema = z.union([
  analyticsEventSchema,
  analyticsBatchSchema,
]);

export type AnalyticsEvent = z.infer<typeof analyticsEventSchema>;
export type AnalyticsBatch = z.infer<typeof analyticsBatchSchema>;
export type AnalyticsPayload = z.infer<typeof analyticsPayloadSchema>;
```

**Validation Rules Summary:**

| Field | Required | Constraints | Error Message |
|-------|----------|-------------|---------------|
| `event` | Yes (single) | Enum: 6 valid names | "Invalid event name" |
| `properties` | No | Max 10 keys, values ≤200 chars | "Maximum 10 properties per event" |
| `sessionId` | No | Max 100 chars | — |
| `pageUrl` | No | Max 500 chars | — |
| `events` | Yes (batch) | Array 1–10 events | "Maximum 10 events per batch" |

**Valid Event Properties:**

| Event Name | Valid Properties |
|-----------|-----------------|
| `wa_click` | `source` (`floating`, `cta`, `contact`) |
| `booking_start` | `service` (service slug) |
| `booking_submit` | `service`, `date` |
| `phone_click` | `page` |
| `service_view` | `service` |
| `blog_read` | `slug` |

---

### 2.4 Common Schemas

**File:** `src/lib/validations/common.schema.ts`
**Usage:** Shared across multiple modules

```typescript
import { z } from "zod";

// Pagination parameters
export const paginationSchema = z.object({
  page: z
    .string()
    .optional()
    .default("1")
    .transform((val) => parseInt(val, 10))
    .pipe(z.number().int().min(1, "Page must be >= 1")),

  limit: z
    .string()
    .optional()
    .default("10")
    .transform((val) => parseInt(val, 10))
    .pipe(z.number().int().min(1, "Limit must be >= 1").max(100, "Limit must be <= 100")),
});

export type PaginationParams = z.infer<typeof paginationSchema>;

// Date range filter
export const dateRangeSchema = z.object({
  dateFrom: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)")
    .optional(),

  dateTo: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)")
    .optional(),
});

export type DateRangeParams = z.infer<typeof dateRangeSchema>;

// Phone number validation (reusable)
export const phoneSchema = z
  .string({ required_error: "Nomor HP wajib diisi" })
  .regex(/^08\d{8,12}$/, "Format nomor: 08xxxxxxxxx (10-14 digit)");

// Indonesian name validation (reusable)
export const nameSchema = z
  .string({ required_error: "Nama wajib diisi" })
  .min(2, "Nama minimal 2 karakter")
  .max(100, "Nama maksimal 100 karakter")
  .regex(/^[a-zA-Z\s.'-]+$/, "Nama hanya boleh berisi huruf dan spasi")
  .trim();

// Email validation (reusable)
export const emailSchema = z
  .string({ required_error: "Email wajib diisi" })
  .email("Format email tidak valid")
  .max(255, "Email terlalu panjang")
  .trim()
  .toLowerCase();

// Service slug validation (reusable)
export const serviceSlugSchema = z
  .string()
  .refine(
    (val) => [
      "home-care",
      "hospital-care",
      "emergency-caregiver",
      "paket-khitan",
      "infus-vitamin",
    ].includes(val),
    { message: "Invalid service slug" }
  );
```

---

## 3. Phase 2 Validation Schemas

---

### 3.1 Auth Schemas

**File:** `src/lib/validations/auth.schema.ts`
**Business Rules:** BR-AU01, BR-AU02, BR-AU03
**Endpoints:** POST /api/auth/register, POST /api/auth/login

```typescript
import { z } from "zod";
import { emailSchema, nameSchema, phoneSchema } from "./common.schema";

export const registerSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: z
    .string({ required_error: "Password wajib diisi" })
    .min(8, "Password minimal 8 karakter")
    .max(128, "Password maksimal 128 karakter")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      "Password harus mengandung huruf besar, huruf kecil, dan angka"
    ),
  phone: phoneSchema,
});

export type RegisterInput = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: emailSchema,
  password: z
    .string({ required_error: "Password wajib diisi" })
    .min(1, "Password wajib diisi"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const refreshTokenSchema = z.object({
  refreshToken: z
    .string({ required_error: "Refresh token required" })
    .min(1, "Refresh token required"),
});

export type RefreshTokenInput = z.infer<typeof refreshTokenSchema>;
```

**Password Validation Rules:**

| Rule | Constraint | Error Message (ID) |
|------|-----------|-------------------|
| Min length | 8 characters | "Password minimal 8 karakter" |
| Max length | 128 characters | "Password maksimal 128 karakter" |
| Uppercase | At least 1 `[A-Z]` | "Password harus mengandung huruf besar, huruf kecil, dan angka" |
| Lowercase | At least 1 `[a-z]` | (same as above) |
| Digit | At least 1 `[0-9]` | (same as above) |

---

### 3.2 Review Schemas

**File:** `src/lib/validations/review.schema.ts`
**Business Rules:** BR-RV01
**Endpoints:** POST /api/reviews

```typescript
import { z } from "zod";

export const createReviewSchema = z.object({
  bookingId: z
    .string({ required_error: "Booking ID wajib diisi" })
    .min(1, "Booking ID wajib diisi"),

  rating: z
    .number({ required_error: "Rating wajib diisi", invalid_type_error: "Rating harus berupa angka" })
    .int("Rating harus berupa bilangan bulat")
    .min(1, "Rating minimal 1 bintang")
    .max(5, "Rating maksimal 5 bintang"),

  text: z
    .string({ required_error: "Review wajib diisi" })
    .min(20, "Review minimal 20 karakter")
    .max(1000, "Review maksimal 1000 karakter")
    .refine(
      (val) => !/\b\d{10,}\b/.test(val),
      { message: "Review tidak boleh mengandung nomor telepon" }
    ),
});

export type CreateReviewInput = z.infer<typeof createReviewSchema>;

export const reviewFilterSchema = z.object({
  page: z.string().optional().default("1").transform((v) => parseInt(v, 10)),
  limit: z.string().optional().default("10").transform((v) => parseInt(v, 10)),
  service: z.string().optional(),
  rating: z
    .string()
    .optional()
    .transform((v) => (v ? parseInt(v, 10) : undefined))
    .pipe(z.number().int().min(1).max(5).optional()),
});

export type ReviewFilterParams = z.infer<typeof reviewFilterSchema>;
```

---

### 3.3 Booking Update Schema (Phase 2)

**File:** `src/lib/validations/booking.schema.ts` (extension)
**Business Rules:** BR-BK07
**Endpoints:** PATCH /api/bookings/:id

```typescript
import { z } from "zod";

export const BOOKING_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "IN_PROGRESS",
  "COMPLETED",
  "CANCELLED",
  "REVIEWED",
] as const;

export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const updateBookingSchema = z.object({
  status: z
    .enum(BOOKING_STATUSES, {
      errorMap: () => ({ message: "Status tidak valid" }),
    })
    .optional(),

  adminNotes: z
    .string()
    .max(1000, "Catatan admin maksimal 1000 karakter")
    .optional(),

  cancellationReason: z
    .string()
    .min(5, "Alasan pembatalan minimal 5 karakter")
    .optional(),
}).refine(
  (data) => {
    // If status is CANCELLED, cancellationReason is required
    if (data.status === "CANCELLED" && !data.cancellationReason) {
      return false;
    }
    return true;
  },
  {
    message: "Alasan pembatalan wajib diisi saat membatalkan booking",
    path: ["cancellationReason"],
  }
);

export type UpdateBookingInput = z.infer<typeof updateBookingSchema>;
```

---

## 4. Frontend Integration

### 4.1 React Hook Form + Zod Resolver

```typescript
// components/features/booking-form.tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingSchema, BookingInput } from "@/lib/validations/booking.schema";

export function BookingForm() {
  const form = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
    mode: "onBlur", // Validate on blur, not on every keystroke
  });

  const onSubmit = async (data: BookingInput) => {
    const response = await fetch("/api/booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      // Handle server-side validation errors
      if (error.error?.code === "VALIDATION_ERROR") {
        error.error.details.issues.forEach((issue: any) => {
          form.setError(issue.field as keyof BookingInput, {
            message: issue.message,
          });
        });
      }
      return;
    }

    const result = await response.json();
    // Open WhatsApp with generated URL
    window.open(result.data.whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      {/* Form fields with shadcn/ui Form components */}
    </form>
  );
}
```

### 4.2 Error Display Pattern

```typescript
// Every form field follows this pattern:
<div className="space-y-2">
  <Label htmlFor="field">
    Label <span className="text-destructive">*</span>
  </Label>
  <Input
    id="field"
    aria-describedby={error ? "field-error" : undefined}
    aria-invalid={!!error}
    {...form.register("field")}
  />
  {error && (
    <p id="field-error" className="text-small text-destructive" role="alert">
      {error.message}
    </p>
  )}
</div>
```

---

## 5. Validation Rules Matrix

### 5.1 MVP Fields

| Form | Field | Type | Required | Min | Max | Pattern | Custom |
|------|-------|------|----------|-----|-----|---------|--------|
| Contact | `nama` | string | Yes | 2 | 100 | `[a-zA-Z\s.'-]+` | — |
| Contact | `email` | string | Yes | — | 255 | Valid email | — |
| Contact | `pesan` | string | Yes | 10 | 5000 | — | — |
| Contact | `source` | string | No | — | 100 | — | — |
| Booking | `layanan` | string | Yes | — | — | Enum (5 values) | — |
| Booking | `tanggal` | string | Yes | — | — | `YYYY-MM-DD` | Not past, ≤90 days |
| Booking | `nama` | string | Yes | 2 | 100 | — | — |
| Booking | `nomorHp` | string | Yes | 10 | 14 | `^08\d{8,12}$` | — |
| Analytics | `event` | string | Yes | — | — | Enum (6 values) | — |
| Analytics | `properties` | object | No | — | 10 keys | — | Values ≤200 chars |
| Analytics | `events` | array | Batch | 1 | 10 | — | — |

### 5.2 Phase 2 Fields

| Form | Field | Type | Required | Min | Max | Pattern | Custom |
|------|-------|------|----------|-----|-----|---------|--------|
| Register | `name` | string | Yes | 2 | 100 | `[a-zA-Z\s.'-]+` | — |
| Register | `email` | string | Yes | — | 255 | Valid email | Unique |
| Register | `password` | string | Yes | 8 | 128 | Upper+lower+digit | — |
| Register | `phone` | string | Yes | 10 | 14 | `^08\d{8,12}$` | — |
| Login | `email` | string | Yes | — | 255 | Valid email | — |
| Login | `password` | string | Yes | 1 | — | — | — |
| Review | `bookingId` | string | Yes | 1 | — | — | User's COMPLETED booking |
| Review | `rating` | number | Yes | 1 | 5 | Integer | — |
| Review | `text` | string | Yes | 20 | 1000 | No phone numbers | — |
| Booking Update | `status` | string | No | — | — | Enum (6 values) | Valid transition |
| Booking Update | `cancellationReason` | string | Conditional | 5 | — | — | Required if CANCELLED |

---

## 6. Validation Testing Checklist

### 6.1 Unit Tests

- [ ] Contact schema rejects empty `nama`
- [ ] Contact schema rejects invalid email
- [ ] Contact schema rejects `pesan` < 10 chars
- [ ] Contact schema rejects `pesan` > 5000 chars
- [ ] Contact schema trims whitespace
- [ ] Booking schema rejects invalid service slug
- [ ] Booking schema rejects past dates
- [ ] Booking schema rejects dates > 90 days
- [ ] Booking schema rejects invalid phone format
- [ ] Booking schema accepts valid emergency same-day booking
- [ ] Analytics schema rejects invalid event name
- [ ] Analytics schema rejects batch > 10 events
- [ ] Analytics schema accepts single event
- [ ] Analytics schema accepts batch event

### 6.2 Integration Tests

- [ ] POST /api/contact returns 400 for invalid body
- [ ] POST /api/contact returns 400 for missing required fields
- [ ] POST /api/contact returns 201 for valid body
- [ ] POST /api/booking returns 400 for past date
- [ ] POST /api/booking returns 400 for invalid service
- [ ] POST /api/booking returns 201 with valid WA URL
- [ ] POST /api/analytics/events returns 400 for invalid event
- [ ] POST /api/analytics/events returns 200 for valid batch

### 6.3 Edge Cases

- [ ] Unicode characters in names (should be rejected by regex)
- [ ] SQL injection attempts in message fields (Prisma prevents, but validation should catch)
- [ ] XSS attempts in message fields (sanitized by Prisma, but validation catches early)
- [ ] Very long strings (>5000 chars) are rejected before hitting service layer
- [ ] Date format edge cases: `2026-13-01`, `2026-02-30` (invalid dates)
- [ ] Phone number edge cases: `081234567` (too short), `081234567890123` (too long)
