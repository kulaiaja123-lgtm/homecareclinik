# Services & Domain Model — Klinik Care One Medisline

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0, Backend Architecture v1.0, API Spec v1.0
> **Status:** MVP + Phase 2 Projection

---

## 1. Service Layer Overview

### 1.1 Service Responsibility

Each service encapsulates domain business logic. Services:
- Are instantiated as singletons (one instance per module)
- Have NO knowledge of HTTP (no NextRequest, NextResponse, status codes)
- Throw `AppError` subclasses for business rule violations
- Return domain objects (not HTTP responses)
- Are the ONLY layer that calls repositories

### 1.2 Service Interface Pattern

```typescript
// Every service follows this pattern:
class ModuleService {
  // Public methods — called by controllers
  async create(input: CreateInput): Promise<DomainObject>
  async findById(id: string): Promise<DomainObject | null>
  async findAll(params: QueryParams): Promise<PaginatedResult<DomainObject>>
  async update(id: string, input: UpdateInput): Promise<DomainObject>
  async delete(id: string): Promise<void>

  // Private methods — internal business logic
  private validateBusinessRules(input: CreateInput): void
  private applySideEffects(result: DomainObject): Promise<void>
}

export const moduleService = new ModuleService();
```

---

## 2. MVP Services

---

### 2.1 ContactService

**File:** `services/contact.service.ts`
**Module:** MOD-001
**Phase:** MVP

**Responsibilities:**
- Validate contact submission against business rules
- Persist contact submission (Phase 2) or log it (MVP)
- Send admin email notification
- Detect and reject duplicate submissions

**Dependencies:**
- `ContactRepository` — data persistence
- `emailService` — admin notification
- `logger` — structured logging

**Methods:**

| Method | Input | Output | Business Rules |
|--------|-------|--------|---------------|
| `submit(data)` | `ContactInput` | `{ id, message }` | BR-CT01, BR-CT03, BR-CT04 |
| `findAll(params)` | `PaginationParams` | `PaginatedResult<Contact>` | Phase 2 (admin) |
| `findById(id)` | `string` | `Contact \| null` | Phase 2 (admin) |

**Implementation Sketch:**

```typescript
import { contactRepository } from "@/repositories/contact.repository";
import { emailService } from "@/lib/api/email";
import { AppError, ConflictError } from "@/lib/api/errors";
import { logger } from "@/lib/api/logger";
import { createHash } from "crypto";

interface ContactInput {
  nama: string;
  email: string;
  pesan: string;
  source?: string;
}

class ContactService {
  async submit(data: ContactInput) {
    // BR-CT04: Duplicate detection
    const messageHash = createHash("sha256")
      .update(`${data.email}:${data.pesan}`)
      .digest("hex");

    const isDuplicate = await contactRepository.existsRecentByHash(messageHash, 60);
    if (isDuplicate) {
      throw new ConflictError("Contact", "identical message");
    }

    // Persist
    const record = await contactRepository.create({
      ...data,
      messageHash,
    });

    // BR-CT03: Admin notification (non-blocking)
    try {
      await emailService.sendAdminNotification({
        subject: `Kontak Baru: ${data.nama}`,
        body: this.formatEmailBody(data),
      });
    } catch (error) {
      logger.warn("Failed to send admin email", { error, contactId: record.id });
    }

    logger.info("Contact submitted", {
      contactId: record.id,
      nameHash: createHash("sha256").update(data.nama).digest("hex").slice(0, 8),
      source: data.source,
    });

    return {
      id: record.id,
      message: "Pesan berhasil dikirim. Kami akan segera menghubungi Anda.",
    };
  }

  private formatEmailBody(data: ContactInput): string {
    return [
      `Nama: ${data.nama}`,
      `Email: ${data.email}`,
      `Pesan: ${data.pesan}`,
      `Sumber: ${data.source ?? "website"}`,
      `Waktu: ${new Date().toISOString()}`,
    ].join("\n");
  }
}

export const contactService = new ContactService();
```

---

### 2.2 BookingService

**File:** `services/booking.service.ts`
**Module:** MOD-002
**Phase:** MVP (log-only) → Phase 2 (full CRUD)

**Responsibilities:**
- Validate booking input against business rules
- Generate WhatsApp redirect URL with encoded message
- Log booking attempt (MVP) or persist to database (Phase 2)
- Manage booking lifecycle (Phase 2)

**Dependencies:**
- `BookingRepository` — data persistence
- `whatsappHelper` — URL generation
- `logger` — structured logging

**Methods:**

| Method | Input | Output | Business Rules | Phase |
|--------|-------|--------|---------------|-------|
| `submit(data)` | `BookingInput` | `{ id, whatsappUrl }` | BR-BK01–BK06 | MVP |
| `create(data, userId)` | `BookingInput`, `string` | `Booking` | BR-BK07, BR-BK08 | Phase 2 |
| `findById(id)` | `string` | `Booking \| null` | — | Phase 2 |
| `findAll(params)` | `QueryParams` | `PaginatedResult<Booking>` | — | Phase 2 |
| `updateStatus(id, status, reason?)` | `string`, `BookingStatus`, `string?` | `Booking` | BR-BK07 | Phase 2 |
| `getAvailableSlots(serviceSlug, date)` | `string`, `string` | `TimeSlot[]` | — | Phase 2 |

**WhatsApp URL Generator:**

```typescript
// lib/whatsapp.ts
const WA_BASE = "https://wa.me/62811666584";

const SERVICE_DISPLAY_NAMES: Record<string, string> = {
  "home-care": "Home Care",
  "hospital-care": "Hospital Care",
  "emergency-caregiver": "Emergency Caregiver",
  "paket-khitan": "Paket Khitan",
  "infus-vitamin": "Infus Vitamin",
};

function formatDateIndonesian(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  return `${day}/${month}/${year}`;
}

export function generateBookingURL(data: {
  layanan: string;
  tanggal: string;
  nama: string;
}): string {
  const serviceName = SERVICE_DISPLAY_NAMES[data.layanan] ?? data.layanan;
  const dateStr = formatDateIndonesian(data.tanggal);
  const message = `Halo Care One Medisline, saya ingin booking ${serviceName} untuk tanggal ${dateStr}. Nama: ${data.nama}. Terima kasih.`;
  return `${WA_BASE}?text=${encodeURIComponent(message)}`;
}

export function generateEmergencyURL(): string {
  const message = "Halo Care One Medisline, saya butuh emergency caregiver. Mohon info segera.";
  return `${WA_BASE}?text=${encodeURIComponent(message)}`;
}
```

**Implementation Sketch:**

```typescript
import { bookingRepository } from "@/repositories/booking.repository";
import { generateBookingURL } from "@/lib/whatsapp";
import { AppError, ValidationError } from "@/lib/api/errors";
import { logger } from "@/lib/api/logger";

interface BookingInput {
  layanan: string;
  tanggal: string;
  nama: string;
  nomorHp: string;
  source?: string;
}

const VALID_SERVICES = [
  "home-care",
  "hospital-care",
  "emergency-caregiver",
  "paket-khitan",
  "infus-vitamin",
];

class BookingService {
  async submit(data: BookingInput) {
    // BR-BK01: Validate service
    if (!VALID_SERVICES.includes(data.layanan)) {
      throw new ValidationError([
        { field: "layanan", message: "Layanan tidak valid" },
      ]);
    }

    // BR-BK01: Validate date
    this.validateDate(data.tanggal, data.layanan);

    // Generate WA URL
    const whatsappUrl = generateBookingURL({
      layanan: data.layanan,
      tanggal: data.tanggal,
      nama: data.nama,
    });

    // Persist / log
    const record = await bookingRepository.create({
      ...data,
      whatsappUrl,
    });

    logger.info("Booking submitted", {
      bookingId: record.id,
      service: data.layanan,
      date: data.tanggal,
      source: data.source,
    });

    return {
      id: record.id,
      whatsappUrl,
      message: "Data booking tercatat. Silakan lanjutkan via WhatsApp.",
    };
  }

  private validateDate(dateStr: string, service: string): void {
    const date = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (isNaN(date.getTime())) {
      throw new ValidationError([
        { field: "tanggal", message: "Format tanggal tidak valid" },
      ]);
    }

    if (service !== "emergency-caregiver" && date < today) {
      throw new ValidationError([
        { field: "tanggal", message: "Tanggal tidak boleh di masa lalu" },
      ]);
    }

    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 90);
    if (date > maxDate) {
      throw new ValidationError([
        { field: "tanggal", message: "Tanggal maksimal 90 hari dari sekarang" },
      ]);
    }
  }
}

export const bookingService = new BookingService();
```

---

### 2.3 AnalyticsService

**File:** `services/analytics.service.ts`
**Module:** MOD-003
**Phase:** MVP

**Responsibilities:**
- Validate event data against allowed event names
- Persist analytics events (or log in MVP)
- Support batch event submission
- Provide aggregated data for admin dashboard (Phase 2)

**Methods:**

| Method | Input | Output | Business Rules |
|--------|-------|--------|---------------|
| `trackEvent(event)` | `AnalyticsEvent` | `{ received: true }` | BR-AN01, BR-AN02 |
| `trackBatch(events, sessionId)` | `AnalyticsEvent[]`, `string` | `{ received: number }` | BR-AN04 |
| `getSummary(dateRange)` | `DateRange` | `AnalyticsSummary` | Phase 2 |
| `getEventCounts(groupBy)` | `string` | `EventCount[]` | Phase 2 |

**Implementation Sketch:**

```typescript
import { analyticsRepository } from "@/repositories/analytics.repository";
import { ValidationError } from "@/lib/api/errors";
import { logger } from "@/lib/api/logger";

const VALID_EVENTS = [
  "wa_click",
  "booking_start",
  "booking_submit",
  "phone_click",
  "service_view",
  "blog_read",
] as const;

type ValidEventName = (typeof VALID_EVENTS)[number];

interface AnalyticsEvent {
  event: string;
  properties?: Record<string, string>;
  sessionId?: string;
  pageUrl?: string;
}

interface EventMetadata {
  userAgent: string;
  ip: string;
}

class AnalyticsService {
  async trackEvent(event: AnalyticsEvent, metadata: EventMetadata) {
    if (!VALID_EVENTS.includes(event.event as ValidEventName)) {
      throw new ValidationError([
        { field: "event", message: `Invalid event name: ${event.event}` },
      ]);
    }

    const record = await analyticsRepository.create({
      eventName: event.event,
      properties: event.properties ?? {},
      sessionId: event.sessionId,
      pageUrl: event.pageUrl,
      userAgent: metadata.userAgent,
      ip: metadata.ip,
    });

    logger.debug("Analytics event tracked", {
      eventId: record.id,
      event: event.event,
      properties: event.properties,
    });

    return { received: true };
  }

  async trackBatch(events: AnalyticsEvent[], sessionId?: string, metadata?: EventMetadata) {
    const results = await Promise.allSettled(
      events.map((e) =>
        this.trackEvent(
          { ...e, sessionId: e.sessionId ?? sessionId },
          metadata ?? { userAgent: "", ip: "" }
        )
      )
    );

    const received = results.filter((r) => r.status === "fulfilled").length;

    return { received };
  }
}

export const analyticsService = new AnalyticsService();
```

---

### 2.4 ServiceCatalogService

**File:** `services/service-catalog.service.ts`
**Module:** MOD-004
**Phase:** MVP

**Responsibilities:**
- Serve service data from static content files (MVP)
- Serve service data from database (Phase 2, for admin-editable services)
- Validate slug existence

**Methods:**

| Method | Input | Output | Business Rules |
|--------|-------|--------|---------------|
| `getAll()` | — | `Service[]` | BR-SV02 |
| `getBySlug(slug)` | `string` | `Service \| null` | BR-SV01 |
| `getSlugs()` | — | `string[]` | — |

**Implementation Sketch (MVP — imports from static content):**

```typescript
import { services } from "@/content/services";
import { NotFoundError } from "@/lib/api/errors";

class ServiceCatalogService {
  getAll() {
    return services.map((s) => ({
      slug: s.slug,
      title: s.title,
      shortDescription: s.shortDescription,
      icon: s.icon,
      pricing: s.pricing,
    }));
  }

  getBySlug(slug: string) {
    const service = services.find((s) => s.slug === slug);
    if (!service) {
      throw new NotFoundError("Service", slug);
    }
    return service;
  }

  getSlugs() {
    return services.map((s) => s.slug);
  }
}

export const serviceCatalogService = new ServiceCatalogService();
```

---

### 2.5 BlogService

**File:** `services/blog.service.ts`
**Module:** MOD-005
**Phase:** MVP

**Responsibilities:**
- Serve blog article data from static content (MVP)
- Support pagination and tag filtering
- Calculate reading time

**Methods:**

| Method | Input | Output | Business Rules |
|--------|-------|--------|---------------|
| `getAll(params)` | `BlogQueryParams` | `PaginatedResult<BlogSummary>` | BR-BL03 |
| `getBySlug(slug)` | `string` | `BlogPost \| null` | BR-BL01 |
| `getSlugs()` | — | `string[]` | — |
| `getTags()` | — | `string[]` | — |

**Implementation Sketch (MVP):**

```typescript
import { blogPosts } from "@/content/blog";
import { NotFoundError } from "@/lib/api/errors";

interface BlogQueryParams {
  page?: number;
  limit?: number;
  tag?: string;
}

class BlogService {
  getAll(params: BlogQueryParams = {}) {
    const { page = 1, limit = 10, tag } = params;

    let filtered = [...blogPosts];

    // BR-BL03: Reverse chronological
    filtered.sort(
      (a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
    );

    if (tag) {
      filtered = filtered.filter((p) => p.tags.includes(tag));
    }

    const total = filtered.length;
    const totalPages = Math.ceil(total / limit);
    const offset = (page - 1) * limit;
    const data = filtered.slice(offset, offset + limit).map((p) => ({
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      author: p.author,
      publishDate: p.publishDate,
      featuredImage: p.featuredImage,
      tags: p.tags,
    }));

    return { data, meta: { page, limit, total, totalPages } };
  }

  getBySlug(slug: string) {
    const post = blogPosts.find((p) => p.slug === slug);
    if (!post) {
      throw new NotFoundError("Blog article", slug);
    }
    return {
      ...post,
      readingTime: this.calculateReadingTime(post.content),
    };
  }

  getSlugs() {
    return blogPosts.map((p) => p.slug);
  }

  getTags() {
    const tags = new Set<string>();
    blogPosts.forEach((p) => p.tags.forEach((t) => tags.add(t)));
    return Array.from(tags).sort();
  }

  private calculateReadingTime(content: string): number {
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
  }
}

export const blogService = new BlogService();
```

---

## 3. Phase 2 Services

---

### 3.1 AuthService

**File:** `services/auth.service.ts`
**Module:** MOD-006
**Phase:** Phase 2

**Responsibilities:**
- User registration with password hashing
- Login with JWT issuance
- Token refresh with rotation
- Logout with token invalidation
- Password hashing and verification

**Methods:**

| Method | Input | Output | Business Rules |
|--------|-------|--------|---------------|
| `register(data)` | `RegisterInput` | `{ user, accessToken }` | BR-AU01 |
| `login(email, password)` | `string`, `string` | `{ user, accessToken }` | BR-AU03 |
| `refresh(refreshToken)` | `string` | `{ accessToken }` | BR-AU02 |
| `logout(userId)` | `string` | `void` | BR-AU02 |
| `verifyToken(token)` | `string` | `TokenPayload` | BR-AU02 |

**Token Payload:**

```typescript
interface TokenPayload {
  sub: string;       // User ID
  email: string;
  role: UserRole;
  iat: number;
  exp: number;
}

type UserRole = "patient" | "staff" | "admin";
```

---

### 3.2 UserService

**File:** `services/user.service.ts`
**Module:** MOD-007
**Phase:** Phase 2

**Methods:**

| Method | Input | Output | Business Rules |
|--------|-------|--------|---------------|
| `findById(id)` | `string` | `User \| null` | — |
| `findAll(params)` | `QueryParams` | `PaginatedResult<User>` | BR-AU04 |
| `updateProfile(id, data)` | `string`, `UpdateProfileInput` | `User` | — |
| `updateRole(id, role)` | `string`, `UserRole` | `User` | BR-AU04 |
| `delete(id)` | `string` | `void` | — |

---

### 3.3 PaymentService

**File:** `services/payment.service.ts`
**Module:** MOD-008
**Phase:** Phase 2

**Methods:**

| Method | Input | Output | Business Rules |
|--------|-------|--------|---------------|
| `createPayment(bookingId, amount)` | `string`, `number` | `Payment` | BR-PY01, BR-PY02 |
| `processWebhook(payload, signature)` | `object`, `string` | `void` | BR-PY03 |
| `findById(id)` | `string` | `Payment \| null` | — |
| `findByBooking(bookingId)` | `string` | `Payment[]` | — |
| `expirePending()` | — | `void` | BR-PY01 (cron) |

---

### 3.4 ReviewService

**File:** `services/review.service.ts`
**Module:** MOD-009
**Phase:** Phase 2

**Methods:**

| Method | Input | Output | Business Rules |
|--------|-------|--------|---------------|
| `create(data, userId)` | `CreateReviewInput`, `string` | `Review` | BR-RV01 |
| `findAllPublic(params)` | `QueryParams` | `PaginatedResult<Review>` | BR-RV03 |
| `approve(id)` | `string` | `Review` | BR-RV02 |
| `hide(id)` | `string` | `Review` | BR-RV02 |
| `reject(id)` | `string` | `Review` | BR-RV02 |
| `getAverageRating(serviceSlug?)` | `string?` | `number` | BR-RV03 |

---

### 3.5 NotificationService

**File:** `services/notification.service.ts`
**Module:** MOD-011
**Phase:** Phase 2

**Methods:**

| Method | Input | Output |
|--------|-------|--------|
| `sendEmail(to, subject, body)` | `string`, `string`, `string` | `void` |
| `sendBookingConfirmation(booking)` | `Booking` | `void` |
| `sendBookingStatusUpdate(booking, newStatus)` | `Booking`, `string` | `void` |
| `sendPaymentReceipt(payment)` | `Payment` | `void` |
| `sendReviewApproved(review)` | `Review` | `void` |

---

## 4. Domain Entities (Prisma Schema)

### 4.1 Entity Relationship Diagram

```
┌─────────┐     ┌──────────┐     ┌──────────┐
│  User   │────<│ Booking  │────<│ Payment  │
│         │     │          │     │          │
│ id      │     │ id       │     │ id       │
│ name    │     │ userId   │     │ bookingId│
│ email   │     │ serviceId│     │ amount   │
│ phone   │     │ date     │     │ status   │
│ role    │     │ status   │     │ gatewayId│
└─────────┘     │ notes    │     └──────────┘
     │          └──────────┘
     │                │
     │          ┌─────┴──────┐
     │          │            │
     │     ┌────▼─────┐ ┌───▼──────┐
     │     │ Service  │ │ Review   │
     │     │          │ │          │
     │     │ id       │ │ id       │
     │     │ slug     │ │ bookingId│
     │     │ title    │ │ userId   │
     │     │ pricing  │ │ rating   │
     │     └──────────┘ │ text     │
     │                  │ status   │
┌────▼─────────┐        └──────────┘
│  Contact     │
│  Submission  │  ┌──────────────┐
│              │  │  Analytics   │
│ id           │  │  Event       │
│ name         │  │              │
│ email        │  │ id           │
│ message      │  │ eventName    │
│ messageHash  │  │ properties   │
└──────────────┘  │ sessionId    │
                  └──────────────┘
```

### 4.2 Prisma Schema (Phase 2)

```prisma
// prisma/schema.prisma

enum UserRole {
  PATIENT
  STAFF
  ADMIN
}

enum BookingStatus {
  PENDING
  CONFIRMED
  IN_PROGRESS
  COMPLETED
  CANCELLED
  REVIEWED
}

enum PaymentStatus {
  PENDING
  PROCESSING
  SUCCESS
  FAILED
  EXPIRED
  SETTLED
}

enum ReviewStatus {
  PENDING
  APPROVED
  HIDDEN
  REJECTED
}

enum BlogPostStatus {
  DRAFT
  PUBLISHED
  ARCHIVED
}

model User {
  id            String        @id @default(cuid())
  name          String
  email         String        @unique
  passwordHash  String
  phone         String
  role          UserRole      @default(PATIENT)
  createdAt     DateTime      @default(now())
  updatedAt     DateTime      @updatedAt

  bookings      Booking[]
  reviews       Review[]
  refreshTokens RefreshToken[]

  @@index([email])
  @@index([role])
}

model RefreshToken {
  id        String   @id @default(cuid())
  tokenHash String
  userId    String
  expiresAt DateTime
  createdAt DateTime @default(now())

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@index([tokenHash])
}

model Service {
  id               String   @id @default(cuid())
  slug             String   @unique
  title            String
  shortDescription String
  description      String
  icon             String
  featuredImage    String
  metaTitle        String
  metaDescription  String
  isActive         Boolean  @default(true)
  sortOrder        Int      @default(0)
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt

  pricingItems PricingItem[]
  scopeItems   ServiceScopeItem[]
  howToOrder   ServiceOrderStep[]
  faqItems     ServiceFAQItem[]
  bookings     Booking[]

  @@index([slug])
}

model PricingItem {
  id          String  @id @default(cuid())
  serviceId   String
  name        String
  description String
  price       Int
  popular     Boolean @default(false)
  sortOrder   Int     @default(0)

  service Service @relation(fields: [serviceId], references: [id], onDelete: Cascade)

  @@index([serviceId])
}

model ServiceScopeItem {
  id        String @id @default(cuid())
  serviceId String
  text      String
  sortOrder Int    @default(0)

  service Service @relation(fields: [serviceId], references: [id], onDelete: Cascade)

  @@index([serviceId])
}

model ServiceOrderStep {
  id        String @id @default(cuid())
  serviceId String
  step      Int
  text      String

  service Service @relation(fields: [serviceId], references: [id], onDelete: Cascade)

  @@index([serviceId])
}

model ServiceFAQItem {
  id        String @id @default(cuid())
  serviceId String
  question  String
  answer    String
  sortOrder Int    @default(0)

  service Service @relation(fields: [serviceId], references: [id], onDelete: Cascade)

  @@index([serviceId])
}

model Booking {
  id                 String        @id @default(cuid())
  userId             String?
  serviceId          String
  serviceSlug        String
  scheduledDate      DateTime
  status             BookingStatus @default(PENDING)
  patientName        String
  patientPhone       String
  patientAddress     String?
  notes              String?
  adminNotes         String?
  cancellationReason String?
  whatsappUrl        String?
  source             String?
  createdAt          DateTime      @default(now())
  updatedAt          DateTime      @updatedAt

  user     User?     @relation(fields: [userId], references: [id], onDelete: SetNull)
  service  Service   @relation(fields: [serviceId], references: [id])
  payments Payment[]
  reviews  Review[]

  @@index([userId])
  @@index([serviceId])
  @@index([status])
  @@index([scheduledDate])
  @@index([createdAt])
}

model Payment {
  id               String        @id @default(cuid())
  bookingId        String
  amount           Int
  status           PaymentStatus @default(PENDING)
  gatewayName      String
  gatewayPaymentId String?       @unique
  metadata         Json?
  paidAt           DateTime?
  expiresAt        DateTime
  createdAt        DateTime      @default(now())
  updatedAt        DateTime      @updatedAt

  booking Booking @relation(fields: [bookingId], references: [id])

  @@index([bookingId])
  @@index([status])
  @@index([gatewayPaymentId])
}

model Review {
  id        String       @id @default(cuid())
  bookingId String
  userId    String
  rating    Int
  text      String
  status    ReviewStatus @default(PENDING)
  createdAt DateTime     @default(now())
  updatedAt DateTime     @updatedAt

  booking Booking @relation(fields: [bookingId], references: [id])
  user    User    @relation(fields: [userId], references: [id])

  @@unique([bookingId, userId])
  @@index([status])
  @@index([userId])
}

model ContactSubmission {
  id          String   @id @default(cuid())
  name        String
  email       String
  message     String
  messageHash String
  source      String?
  isRead      Boolean  @default(false)
  createdAt   DateTime @default(now())

  @@index([messageHash])
  @@index([createdAt])
}

model AnalyticsEvent {
  id         String   @id @default(cuid())
  eventName  String
  properties Json     @default("{}")
  sessionId  String?
  pageUrl    String?
  userAgent  String?
  ip         String?
  createdAt  DateTime @default(now())

  @@index([eventName])
  @@index([createdAt])
  @@index([sessionId])
}

model BlogPost {
  id              String         @id @default(cuid())
  slug            String         @unique
  title           String
  excerpt         String
  content         String
  author          String
  publishDate     DateTime
  updatedDate     DateTime?
  featuredImage   String
  tags            String[]
  metaTitle       String
  metaDescription String
  relatedServices String[]
  status          BlogPostStatus @default(DRAFT)
  createdAt       DateTime       @default(now())
  updatedAt       DateTime       @updatedAt

  @@index([slug])
  @@index([status])
  @@index([publishDate])
}
```

---

## 5. Repository Implementations

### 5.1 ContactRepository

```typescript
// repositories/contact.repository.ts
import { prisma } from "@/lib/db/client";

class ContactRepository {
  async create(data: {
    name: string;
    email: string;
    message: string;
    messageHash: string;
    source?: string;
  }) {
    return prisma.contactSubmission.create({
      data: {
        name: data.name,
        email: data.email,
        message: data.message,
        messageHash: data.messageHash,
        source: data.source,
      },
    });
  }

  async existsRecentByHash(hash: string, secondsAgo: number): Promise<boolean> {
    const since = new Date(Date.now() - secondsAgo * 1000);
    const count = await prisma.contactSubmission.count({
      where: {
        messageHash: hash,
        createdAt: { gte: since },
      },
    });
    return count > 0;
  }

  async findAll(params: { offset: number; limit: number }) {
    const [data, total] = await Promise.all([
      prisma.contactSubmission.findMany({
        skip: params.offset,
        take: params.limit,
        orderBy: { createdAt: "desc" },
      }),
      prisma.contactSubmission.count(),
    ]);
    return { data, total };
  }

  async markAsRead(id: string) {
    return prisma.contactSubmission.update({
      where: { id },
      data: { isRead: true },
    });
  }
}

export const contactRepository = new ContactRepository();
```

### 5.2 BookingRepository

```typescript
// repositories/booking.repository.ts
import { prisma } from "@/lib/db/client";

class BookingRepository {
  async create(data: {
    serviceSlug: string;
    scheduledDate: string;
    patientName: string;
    patientPhone: string;
    notes?: string;
    whatsappUrl?: string;
    source?: string;
  }) {
    const service = await prisma.service.findUnique({
      where: { slug: data.serviceSlug },
    });
    return prisma.booking.create({
      data: {
        serviceId: service!.id,
        serviceSlug: data.serviceSlug,
        scheduledDate: new Date(data.scheduledDate),
        patientName: data.patientName,
        patientPhone: data.patientPhone,
        notes: data.notes,
        whatsappUrl: data.whatsappUrl,
        source: data.source,
      },
    });
  }

  async findById(id: string) {
    return prisma.booking.findUnique({
      where: { id },
      include: { service: true, user: true, payments: true },
    });
  }

  async findAll(params: {
    offset: number;
    limit: number;
    status?: string;
    serviceSlug?: string;
    dateFrom?: string;
    dateTo?: string;
    search?: string;
  }) {
    const where: Record<string, unknown> = {};
    if (params.status) where.status = params.status;
    if (params.serviceSlug) where.serviceSlug = params.serviceSlug;
    if (params.dateFrom || params.dateTo) {
      where.scheduledDate = {};
      if (params.dateFrom) (where.scheduledDate as any).gte = new Date(params.dateFrom);
      if (params.dateTo) (where.scheduledDate as any).lte = new Date(params.dateTo);
    }
    if (params.search) {
      where.patientName = { contains: params.search, mode: "insensitive" };
    }

    const [data, total] = await Promise.all([
      prisma.booking.findMany({
        where,
        skip: params.offset,
        take: params.limit,
        orderBy: { createdAt: "desc" },
        include: { service: true },
      }),
      prisma.booking.count({ where }),
    ]);

    return { data, total };
  }

  async updateStatus(id: string, status: string, reason?: string) {
    return prisma.booking.update({
      where: { id },
      data: {
        status: status as any,
        cancellationReason: status === "CANCELLED" ? reason : undefined,
      },
    });
  }

  async countActiveByUser(userId: string): Promise<number> {
    return prisma.booking.count({
      where: {
        userId,
        status: { in: ["PENDING", "CONFIRMED"] },
      },
    });
  }
}

export const bookingRepository = new BookingRepository();
```

### 5.3 AnalyticsRepository

```typescript
// repositories/analytics.repository.ts
import { prisma } from "@/lib/db/client";

class AnalyticsRepository {
  async create(data: {
    eventName: string;
    properties: Record<string, string>;
    sessionId?: string;
    pageUrl?: string;
    userAgent?: string;
    ip?: string;
  }) {
    return prisma.analyticsEvent.create({
      data: {
        eventName: data.eventName,
        properties: data.properties,
        sessionId: data.sessionId,
        pageUrl: data.pageUrl,
        userAgent: data.userAgent,
        ip: data.ip,
      },
    });
  }

  async getEventCounts(groupBy: "day" | "week" | "month", eventName?: string) {
    const where: Record<string, unknown> = {};
    if (eventName) where.eventName = eventName;

    return prisma.analyticsEvent.groupBy({
      by: ["eventName"],
      where,
      _count: true,
    });
  }

  async getSummary(dateFrom: Date, dateTo: Date) {
    const where = {
      createdAt: { gte: dateFrom, lte: dateTo },
    };

    const [total, byEvent] = await Promise.all([
      prisma.analyticsEvent.count({ where }),
      prisma.analyticsEvent.groupBy({
        by: ["eventName"],
        where,
        _count: true,
      }),
    ]);

    return { total, byEvent };
  }
}

export const analyticsRepository = new AnalyticsRepository();
```

---

## 6. Service-to-Feature Traceability

| Service | Feature | User Flows | API Endpoints | Phase |
|---------|---------|------------|---------------|-------|
| ContactService | F-005 | UF-005 | POST /api/contact | MVP |
| BookingService | F-002 | UF-001, UF-002, UF-004 | POST /api/booking | MVP |
| AnalyticsService | — | All | POST /api/analytics/events | MVP |
| ServiceCatalogService | F-001 | UF-001, UF-003, UF-004 | GET /api/services, GET /api/services/:slug | MVP |
| BlogService | F-004 | UF-006 | GET /api/blog, GET /api/blog/:slug | MVP |
| AuthService | F-007 | — | POST /api/auth/* | Phase 2 |
| UserService | F-007 | — | GET/PATCH /api/users/* | Phase 2 |
| PaymentService | F-008 | — | POST /api/payments/* | Phase 2 |
| ReviewService | F-012 | — | GET/POST /api/reviews | Phase 2 |
| NotificationService | F-002, F-008 | — | Internal only | Phase 2 |
