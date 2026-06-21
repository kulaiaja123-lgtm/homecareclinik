# Business Rules — Klinik Care One Medisline

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0, Features v1.0, User Flows v1.0
> **Status:** MVP Rules + Phase 2 Projections

---

## 1. Rule Naming Convention

| Prefix | Domain |
|--------|--------|
| `BR-CT` | Contact module |
| `BR-BK` | Booking module |
| `BR-SV` | Service Catalog module |
| `BR-BL` | Blog module |
| `BR-AN` | Analytics module |
| `BR-AU` | Auth module (Phase 2) |
| `BR-US` | User module (Phase 2) |
| `BR-PY` | Payment module (Phase 2) |
| `BR-RV` | Review module (Phase 2) |
| `BR-GL` | Global / Cross-cutting |

---

## 2. Contact Module Rules (MVP)

### BR-CT01: Contact Submission Validation

| Attribute | Value |
|-----------|-------|
| **ID** | BR-CT01 |
| **Phase** | MVP |
| **Enforcement** | Service layer + Zod validation |

**Rules:**
1. `nama` MUST be 2–100 characters, letters and spaces only
2. `email` MUST be a valid email format (RFC 5322)
3. `pesan` MUST be 10–5000 characters
4. All fields are REQUIRED

**Violation:** Return `400` with field-level error messages.

---

### BR-CT02: Contact Submission Rate Limit

| Attribute | Value |
|-----------|-------|
| **ID** | BR-CT02 |
| **Phase** | MVP |
| **Enforcement** | Rate limiter middleware |

**Rule:** A single IP address MAY submit a maximum of **5 contact forms per 15-minute window**.

**Violation:** Return `429 Too Many Requests` with `Retry-After` header.

---

### BR-CT03: Contact Admin Notification

| Attribute | Value |
|-----------|-------|
| **ID** | BR-CT03 |
| **Phase** | MVP |
| **Enforcement** | Service layer (post-persist) |

**Rule:** Upon successful contact submission, an email notification MUST be sent to `ADMIN_EMAIL` containing:
- Submitter name
- Submitter email
- Message content
- Timestamp
- Source page (if available)

**Failure:** Log error, do NOT block the submission response.

---

### BR-CT04: No Duplicate Submission

| Attribute | Value |
|-----------|-------|
| **ID** | BR-CT04 |
| **Phase** | MVP |
| **Enforcement** | Service layer |

**Rule:** If the same `email` + identical `pesan` hash was submitted within the last **60 seconds**, reject as duplicate.

**Violation:** Return `409 Conflict` with message "Pesan identik baru saja dikirim. Harap tunggu sebelum mengirim ulang."

---

## 3. Booking Module Rules (MVP)

### BR-BK01: Booking Form Validation

| Attribute | Value |
|-----------|-------|
| **ID** | BR-BK01 |
| **Phase** | MVP |
| **Enforcement** | Zod validation + Service layer |

**Rules:**
1. `layanan` MUST be one of: `home-care`, `hospital-care`, `emergency-caregiver`, `paket-khitan`, `infus-vitamin`
2. `tanggal` MUST be a valid date in `YYYY-MM-DD` format
3. `tanggal` MUST NOT be in the past (today or future only)
4. `tanggal` MUST NOT be more than **90 days** from today
5. `nama` MUST be 2–100 characters
6. `nomorHp` MUST match Indonesian mobile format: `08` followed by 8–12 digits

**Violation:** Return `400` with field-level error messages.

---

### BR-BK02: WhatsApp Message Template

| Attribute | Value |
|-----------|-------|
| **ID** | BR-BK02 |
| **Phase** | MVP |
| **Enforcement** | Frontend + backend URL generator |

**Rule:** The WhatsApp redirect URL MUST use this exact template:

```
Halo Care One Medisline, saya ingin booking [LAYANAN] untuk tanggal [TANGGAL]. Nama: [NAMA]. Terima kasih.
```

Where:
- `[LAYANAN]` = service display name (e.g., "Home Care")
- `[TANGGAL]` = date in `DD/MM/YYYY` format (Indonesian)
- `[NAMA]` = user's full name

The message MUST be URL-encoded using `encodeURIComponent()`.

---

### BR-BK03: WhatsApp Target Number

| Attribute | Value |
|-----------|-------|
| **ID** | BR-BK03 |
| **Phase** | MVP |
| **Enforcement** | Constants |

**Rule:** ALL WhatsApp integrations MUST use the single target number: `+62811666584` (international format, no `+` in URL).

Base URL: `https://wa.me/62811666584`

No other numbers may be used anywhere in the application.

---

### BR-BK04: Emergency Booking Message

| Attribute | Value |
|-----------|-------|
| **ID** | BR-BK04 |
| **Phase** | MVP |
| **Enforcement** | Frontend + backend |

**Rule:** The floating WhatsApp button MUST use this pre-filled message:

```
Halo Care One Medisline, saya butuh emergency caregiver. Mohon info segera.
```

This is the default message when no form data is provided.

---

### BR-BK05: Booking Rate Limit

| Attribute | Value |
|-----------|-------|
| **ID** | BR-BK05 |
| **Phase** | MVP |
| **Enforcement** | Rate limiter middleware |

**Rule:** A single IP address MAY submit a maximum of **10 booking requests per 15-minute window**.

---

### BR-BK06: Booking Record Logging (MVP)

| Attribute | Value |
|-----------|-------|
| **ID** | BR-BK06 |
| **Phase** | MVP |
| **Enforcement** | Service layer |

**Rule:** Every booking attempt (successful form submission) MUST be logged with:
- Timestamp
- Service selected
- Requested date
- User name (hashed in logs for privacy)
- Source page
- User agent (device type)

This log is used for analytics and Phase 2 migration.

---

### BR-BK07: Booking Status Lifecycle (Phase 2)

| Attribute | Value |
|-----------|-------|
| **ID** | BR-BK07 |
| **Phase** | Phase 2 |
| **Enforcement** | Service layer |

**Lifecycle:**

```
PENDING → CONFIRMED → IN_PROGRESS → COMPLETED → REVIEWED
   │         │                          │
   └──► CANCELLED ◄─────────────────────┘
```

| Transition | Allowed By | Condition |
|-----------|-----------|-----------|
| `PENDING` → `CONFIRMED` | Admin | Admin approves via dashboard |
| `PENDING` → `CANCELLED` | Admin or Patient | Before confirmation |
| `CONFIRMED` → `IN_PROGRESS` | Admin | Service date has arrived |
| `IN_PROGRESS` → `COMPLETED` | Admin | Service finished |
| `COMPLETED` → `REVIEWED` | Patient | Patient submits review |
| `CONFIRMED` → `CANCELLED` | Admin | With cancellation reason |

**Rules:**
- A booking CANNOT skip states (e.g., `PENDING` → `COMPLETED` is invalid)
- Only `PENDING` and `CONFIRMED` bookings can be cancelled
- A cancelled booking MUST have a `cancellationReason`
- `COMPLETED` bookings are eligible for review

---

### BR-BK08: Booking Date Constraints (Phase 2)

| Attribute | Value |
|-----------|-------|
| **ID** | BR-BK08 |
| **Phase** | Phase 2 |
| **Enforcement** | Service layer |

**Rules:**
1. Booking date MUST be within **7–90 days** from today
2. Emergency Caregiver bookings MAY be same-day (0-day minimum)
3. A patient CANNOT have more than **3 active (PENDING/CONFIRMED) bookings** simultaneously
4. A service slot CANNOT exceed maximum capacity per day (configurable per service)

---

## 4. Service Catalog Rules (MVP)

### BR-SV01: Service Slug Validation

| Attribute | Value |
|-----------|-------|
| **ID** | BR-SV01 |
| **Phase** | MVP |
| **Enforcement** | Route handler + static generation |

**Rule:** Only these slugs are valid for `/layanan/[slug]`:

| Slug | Service |
|------|---------|
| `home-care` | Home Care |
| `hospital-care` | Hospital Care |
| `emergency-caregiver` | Emergency Caregiver |
| `paket-khitan` | Paket Khitan |
| `infus-vitamin` | Infus Vitamin |

Any other slug MUST return `404` via `notFound()`.

---

### BR-SV02: Service Data Integrity

| Attribute | Value |
|-----------|-------|
| **ID** | BR-SV02 |
| **Phase** | MVP |
| **Enforcement** | TypeScript type checking at build |

**Rule:** Every service entry MUST contain:
- `slug` (unique, non-empty)
- `title` (non-empty, max 100 chars)
- `shortDescription` (non-empty, max 200 chars)
- `description` (non-empty)
- `metaTitle` (50–60 chars)
- `metaDescription` (150–160 chars)
- `pricing` (non-empty array)
- `scope` (non-empty array)
- `howToOrder` (non-empty array)

Build MUST fail if any service is missing required fields.

---

### BR-SV03: Pricing Display Rules

| Attribute | Value |
|-----------|-------|
| **ID** | BR-SV03 |
| **Phase** | MVP |
| **Enforcement** | Frontend component |

**Rules:**
1. Every service page MUST display pricing information
2. If exact price is available, display as `Rp XXX.XXX`
3. If price varies, display range `Rp XXX.XXX – Rp YYY.YYY`
4. If price is custom, display `"Hubungi kami untuk harga"` with CTA
5. Pricing MUST be visible without requiring user interaction (no "click to reveal")

---

## 5. Blog Module Rules (MVP)

### BR-BL01: Blog Slug Validation

| Attribute | Value |
|-----------|-------|
| **ID** | BR-BL01 |
| **Phase** | MVP |
| **Enforcement** | Route handler + static generation |

**Rule:** Blog slugs MUST:
- Be lowercase kebab-case
- Match a registered article in `content/blog/index.ts`
- Unknown slugs return `404`

Valid MVP slugs:
- `manfaat-home-care-lansia-bukittinggi`
- `panduan-paket-khitan-anak`
- `infus-vitamin-jenis-manfaat`
- `tips-memilih-perawat-homecare`
- `emergency-caregiver-kapan-dibutuhkan`

---

### BR-BL02: Article Content Requirements

| Attribute | Value |
|-----------|-------|
| **ID** | BR-BL02 |
| **Phase** | MVP |
| **Enforcement** | Build-time check + content review |

**Rules:**
1. Every article MUST be 800–1500 words
2. Every article MUST contain the keyword "Bukittinggi" at least once
3. Every article MUST have a CTA at the end linking to booking/WA
4. Every article MUST have `metaTitle` (50–60 chars) and `metaDescription` (150–160 chars)
5. Every article MUST include `Article` JSON-LD schema

---

### BR-BL03: Blog Listing Order

| Attribute | Value |
|-----------|-------|
| **ID** | BR-BL03 |
| **Phase** | MVP |
| **Enforcement** | Frontend component |

**Rule:** Articles on `/blog` MUST be displayed in **reverse chronological order** (newest first) based on `publishDate`.

---

### BR-BL04: Blog Status Lifecycle (Phase 2)

| Attribute | Value |
|-----------|-------|
| **ID** | BR-BL04 |
| **Phase** | Phase 2 |
| **Enforcement** | Service layer |

**Lifecycle:**
```
DRAFT → PUBLISHED → ARCHIVED
```

| Transition | Allowed By | Condition |
|-----------|-----------|-----------|
| `DRAFT` → `PUBLISHED` | Admin | All required fields present |
| `PUBLISHED` → `ARCHIVED` | Admin | — |
| `ARCHIVED` → `DRAFT` | Admin | — |

**Rules:**
- Only `PUBLISHED` articles are visible on `/blog` and `/blog/[slug]`
- `DRAFT` articles are only visible in admin dashboard
- `ARCHIVED` articles remain accessible by direct URL but excluded from listing

---

## 6. Analytics Module Rules (MVP)

### BR-AN01: Event Schema

| Attribute | Value |
|-----------|-------|
| **ID** | BR-AN01 |
| **Phase** | MVP |
| **Enforcement** | Zod validation |

**Rule:** Every analytics event MUST contain:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `event` | `string` | Yes | Event name (enum) |
| `timestamp` | `string` (ISO 8601) | Auto | Server-generated |
| `properties` | `Record<string, string>` | Optional | Event-specific data |
| `sessionId` | `string` | Optional | Client-generated session ID |
| `pageUrl` | `string` | Optional | Current page URL |
| `userAgent` | `string` | Auto | Server-extracted from header |

---

### BR-AN02: Valid Event Names

| Attribute | Value |
|-----------|-------|
| **ID** | BR-AN02 |
| **Phase** | MVP |
| **Enforcement** | Zod enum validation |

**Valid events:**

| Event Name | Trigger | Properties |
|-----------|---------|-----------|
| `wa_click` | WhatsApp button clicked | `source`: `floating` \| `cta` \| `contact` |
| `booking_start` | Booking form opened | `service`: service slug |
| `booking_submit` | Booking form submitted | `service`, `date` |
| `phone_click` | Phone number tapped | `page` |
| `service_view` | Service page viewed | `service` |
| `blog_read` | Blog article viewed | `slug` |

Any event name NOT in this list MUST be rejected with `400`.

---

### BR-AN03: Analytics Rate Limit

| Attribute | Value |
|-----------|-------|
| **ID** | BR-AN03 |
| **Phase** | MVP |
| **Enforcement** | Rate limiter middleware |

**Rule:** A single IP address MAY send a maximum of **60 analytics events per 1-minute window**.

---

### BR-AN04: Analytics Batch Support

| Attribute | Value |
|-----------|-------|
| **ID** | BR-AN04 |
| **Phase** | MVP |
| **Enforcement** | API endpoint |

**Rule:** The analytics endpoint MAY accept a batch of events (array of up to **10 events** per request) to reduce HTTP overhead.

---

## 7. Auth Module Rules (Phase 2)

### BR-AU01: Registration Validation

| Attribute | Value |
|-----------|-------|
| **ID** | BR-AU01 |
| **Phase** | Phase 2 |
| **Enforcement** | Zod + Service layer |

**Rules:**
1. `email` MUST be unique across all users
2. `password` MUST be 8–128 characters
3. `password` MUST contain at least 1 uppercase, 1 lowercase, 1 digit
4. `name` MUST be 2–100 characters
5. `phone` MUST match Indonesian mobile format

**Violation:** Return `400` (validation) or `409` (duplicate email).

---

### BR-AU02: Authentication Token Rules

| Attribute | Value |
|-----------|-------|
| **ID** | BR-AU02 |
| **Phase** | Phase 2 |
| **Enforcement** | Auth service + middleware |

**Rules:**
1. Access token (JWT) MUST expire in **15 minutes**
2. Refresh token MUST expire in **7 days**
3. Refresh token MUST be stored in database (hashed)
4. On refresh, old refresh token MUST be invalidated (rotation)
5. On logout, ALL refresh tokens for the user MUST be invalidated
6. Access token MUST be sent via `Authorization: Bearer <token>` header
7. Refresh token MUST be sent via HTTP-only cookie

---

### BR-AU03: Login Rate Limiting

| Attribute | Value |
|-----------|-------|
| **ID** | BR-AU03 |
| **Phase** | Phase 2 |
| **Enforcement** | Rate limiter + Service layer |

**Rules:**
1. Maximum **5 failed login attempts per 15 minutes** per IP
2. Maximum **10 failed login attempts per 1 hour** per email
3. After lockout, return `429` with `Retry-After` header
4. Successful login resets the failure counter

---

### BR-AU04: Role-Based Access

| Attribute | Value |
|-----------|-------|
| **ID** | BR-AU04 |
| **Phase** | Phase 2 |
| **Enforcement** | Auth middleware |

**Roles:**

| Role | Permissions |
|------|------------|
| `patient` | View own bookings, create reviews, manage own profile |
| `staff` | All patient permissions + view all bookings, manage services |
| `admin` | All staff permissions + manage users, view analytics, manage roles |

**Rules:**
- Default role on registration: `patient`
- Role changes can only be performed by `admin`
- Admin role CANNOT be self-assigned

---

## 8. Payment Module Rules (Phase 2)

### BR-PY01: Payment Status Lifecycle

| Attribute | Value |
|-----------|-------|
| **ID** | BR-PY01 |
| **Phase** | Phase 2 |
| **Enforcement** | Service layer |

**Lifecycle:**
```
PENDING → PROCESSING → SUCCESS → SETTLED
                │
                ├── FAILED
                └── EXPIRED
```

**Rules:**
1. Payment MUST be created in `PENDING` status
2. Payment gateway webhook transitions to `PROCESSING` → `SUCCESS` or `FAILED`
3. `SUCCESS` payments auto-transition to `SETTLED` after 24 hours
4. `PENDING` payments auto-expire after **24 hours** → `EXPIRED`
5. Only `SUCCESS` or `SETTLED` payments activate the booking

---

### BR-PY02: Payment-Booking Link

| Attribute | Value |
|-----------|-------|
| **ID** | BR-PY02 |
| **Phase** | Phase 2 |
| **Enforcement** | Service layer |

**Rules:**
1. Every payment MUST be linked to exactly one booking
2. A booking MAY have multiple payment attempts (only one SUCCESS)
3. Booking status transitions to `CONFIRMED` only after payment `SUCCESS`
4. If payment `FAILED` or `EXPIRED`, booking remains `PENDING`

---

### BR-PY03: Webhook Security

| Attribute | Value |
|-----------|-------|
| **ID** | BR-PY03 |
| **Phase** | Phase 2 |
| **Enforcement** | Controller layer |

**Rules:**
1. Payment webhook endpoint MUST verify the gateway signature
2. Webhook payload MUST be validated against expected schema
3. Duplicate webhook events MUST be idempotent (check `paymentId`)
4. Webhook endpoint MUST return `200` within 5 seconds (acknowledge then process async)

---

## 9. Review Module Rules (Phase 2)

### BR-RV01: Review Eligibility

| Attribute | Value |
|-----------|-------|
| **ID** | BR-RV01 |
| **Phase** | Phase 2 |
| **Enforcement** | Service layer |

**Rules:**
1. Only patients with `COMPLETED` bookings MAY submit reviews
2. Each patient MAY submit only **1 review per booking**
3. Reviews MUST be submitted within **30 days** of booking completion
4. Reviews MUST contain a rating (1–5 stars) and text (20–1000 characters)

---

### BR-RV02: Review Moderation

| Attribute | Value |
|-----------|-------|
| **ID** | BR-RV02 |
| **Phase** | Phase 2 |
| **Enforcement** | Service layer + Admin |

**Lifecycle:**
```
PENDING → APPROVED → HIDDEN
   │
   └── REJECTED
```

**Rules:**
1. New reviews start as `PENDING`
2. Admin MUST approve reviews before they are publicly visible
3. Admin MAY hide approved reviews (e.g., if content violates guidelines)
4. Only `APPROVED` reviews appear on the public website
5. Review text MUST NOT contain PII (phone numbers, addresses) — auto-filter

---

### BR-RV03: Review Display Rules

| Attribute | Value |
|-----------|-------|
| **ID** | BR-RV03 |
| **Phase** | Phase 2 |
| **Enforcement** | Frontend + API |

**Rules:**
1. Reviews display patient initials only (not full name)
2. Reviews display service name and date
3. Average rating is calculated from `APPROVED` reviews only
4. Reviews are displayed in reverse chronological order
5. Minimum **3 approved reviews** required to show average rating publicly

---

## 10. Global Business Rules

### BR-GL01: Language

| Attribute | Value |
|-----------|-------|
| **ID** | BR-GL01 |
| **Phase** | MVP |

**Rule:** All user-facing content, error messages, and notifications MUST be in **Bahasa Indonesia**. Internal logs and API field names use English.

---

### BR-GL02: Timezone

| Attribute | Value |
|-----------|-------|
| **ID** | BR-GL02 |
| **Phase** | MVP |

**Rule:** All timestamps MUST be stored in **UTC** and displayed in **WIB (UTC+7)** for the user.

---

### BR-GL03: Currency

| Attribute | Value |
|-----------|-------|
| **ID** | BR-GL03 |
| **Phase** | MVP |

**Rule:** All monetary values MUST be in **Indonesian Rupiah (IDR)**, stored as integers (no decimals), displayed with `Rp` prefix and dot thousand separators (e.g., `Rp 150.000`).

---

### BR-GL04: Phone Number Format

| Attribute | Value |
|-----------|-------|
| **ID** | BR-GL04 |
| **Phase** | MVP |

**Rules:**
1. Storage format: international, no `+` prefix (e.g., `62811666584`)
2. Display format: local with spaces (e.g., `0811 666 584`)
3. Validation regex: `^08\d{8,12}$` (user input, local format)
4. WhatsApp URL format: international, no `+` (e.g., `wa.me/62811666584`)
5. Telephone URL format: international with `+` (e.g., `tel:+62811666584`)

---

### BR-GL05: Data Privacy

| Attribute | Value |
|-----------|-------|
| **ID** | BR-GL05 |
| **Phase** | MVP |

**Rules:**
1. Patient phone numbers MUST NOT be logged in plain text (hash in logs)
2. Patient names in analytics logs MUST be anonymized
3. Contact form submissions MUST NOT be stored in client-side code
4. No PII in URL parameters (except booking form redirect to WA, which is user-initiated)
5. Admin-only data MUST NOT be accessible via public API endpoints

---

## 11. Rule Traceability Matrix

| Rule ID | Feature | User Flow | API Endpoint |
|---------|---------|-----------|--------------|
| BR-CT01 | F-005 | UF-005 | POST /api/contact |
| BR-CT02 | F-005 | UF-005 | POST /api/contact |
| BR-CT03 | F-005 | UF-005 | POST /api/contact |
| BR-CT04 | F-005 | UF-005 | POST /api/contact |
| BR-BK01 | F-002 | UF-001, UF-004 | POST /api/booking |
| BR-BK02 | F-002 | UF-001, UF-002, UF-004 | Frontend + backend |
| BR-BK03 | F-002, F-006 | All flows | Global constant |
| BR-BK04 | F-006 | UF-002 | Frontend + backend |
| BR-BK05 | F-002 | UF-001, UF-004 | POST /api/booking |
| BR-BK06 | F-002 | UF-001, UF-004 | POST /api/booking |
| BR-BK07 | F-002 | UF-001 | Phase 2 |
| BR-BK08 | F-002 | UF-001 | Phase 2 |
| BR-SV01 | F-001 | UF-001, UF-003, UF-004 | GET /api/services/:slug |
| BR-SV02 | F-001 | — | Build-time |
| BR-SV03 | F-001 | UF-004 | Frontend component |
| BR-BL01 | F-004 | UF-006 | GET /api/blog/:slug |
| BR-BL02 | F-004 | UF-006 | Build-time |
| BR-BL03 | F-004 | UF-006 | Frontend component |
| BR-BL04 | F-004 | — | Phase 2 |
| BR-AN01 | — | All flows | POST /api/analytics/events |
| BR-AN02 | — | All flows | POST /api/analytics/events |
| BR-AN03 | — | All flows | POST /api/analytics/events |
| BR-AN04 | — | All flows | POST /api/analytics/events |
| BR-AU01 | F-007 | — | Phase 2 |
| BR-AU02 | F-007 | — | Phase 2 |
| BR-AU03 | F-007 | — | Phase 2 |
| BR-AU04 | F-007 | — | Phase 2 |
| BR-PY01 | F-008 | — | Phase 2 |
| BR-PY02 | F-008 | — | Phase 2 |
| BR-PY03 | F-008 | — | Phase 2 |
| BR-RV01 | F-012 | — | Phase 2 |
| BR-RV02 | F-012 | — | Phase 2 |
| BR-RV03 | F-012 | — | Phase 2 |
| BR-GL01–05 | All | All flows | Global |
