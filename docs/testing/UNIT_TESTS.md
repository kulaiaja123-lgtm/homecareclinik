# Unit Test Specification — Klinik Care One Medisline

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** API Spec v1.0, Validation v1.0, Business Rules v1.0, Services v1.0
> **Framework:** Vitest
> **Coverage Target:** ≥ 90% for validation schemas, services, and utilities

---

## 1. Test Setup

### 1.1 Tooling

| Tool | Purpose |
|------|---------|
| **Vitest** | Test runner (native Next.js/TypeScript support) |
| **@testing-library/react** | Component testing (Phase 2) |
| **MSW (Mock Service Worker)** | API mocking for integration tests |

### 1.2 File Structure

```
src/
├── __tests__/
│   ├── validations/
│   │   ├── contact.schema.test.ts
│   │   ├── booking.schema.test.ts
│   │   ├── analytics.schema.test.ts
│   │   └── common.schema.test.ts
│   ├── services/
│   │   ├── contact.service.test.ts
│   │   ├── booking.service.test.ts
│   │   ├── analytics.service.test.ts
│   │   ├── service-catalog.service.test.ts
│   │   └── blog.service.test.ts
│   ├── lib/
│   │   ├── whatsapp.test.ts
│   │   ├── errors.test.ts
│   │   └── response.test.ts
│   └── api/
│       ├── contact.route.test.ts
│       ├── booking.route.test.ts
│       ├── analytics.route.test.ts
│       ├── services.route.test.ts
│       └── blog.route.test.ts
```

### 1.3 Test Naming Convention

```typescript
describe("[ModuleName]", () => {
  describe("[MethodName]", () => {
    it("should [expected behavior] when [condition]", () => {
      // Arrange → Act → Assert
    });
  });
});
```

---

## 2. Validation Schema Tests

### 2.1 Contact Schema — `contact.schema.test.ts`

**File:** `src/lib/validations/contact.schema.ts`
**Business Rules:** BR-CT01

#### Happy Path

| # | Test Case | Input | Expected |
|---|-----------|-------|----------|
| CS-HP-001 | Valid contact submission | `{ nama: "Budi Santoso", email: "budi@example.com", pesan: "Saya ingin bertanya tentang layanan home care" }` | `success: true` |
| CS-HP-002 | Valid with optional source | Add `source: "contact-page"` | `success: true` |
| CS-HP-003 | Name exactly 2 chars | `{ nama: "Bu", ... }` | `success: true` |
| CS-HP-004 | Name exactly 100 chars | 100-char name string | `success: true` |
| CS-HP-005 | Pesan exactly 10 chars | `{ pesan: "1234567890" }` | `success: true` |
| CS-HP-006 | Pesan exactly 5000 chars | 5000-char message string | `success: true` |

#### Error Cases

| # | Test Case | Input | Expected Error |
|---|-----------|-------|----------------|
| CS-ER-001 | Missing nama | `{ email: "...", pesan: "..." }` | "Nama wajib diisi" |
| CS-ER-002 | nama too short (1 char) | `{ nama: "B", ... }` | "Nama minimal 2 karakter" |
| CS-ER-003 | nama too long (101 chars) | 101-char string | "Nama maksimal 100 karakter" |
| CS-ER-004 | nama with numbers | `{ nama: "Budi123", ... }` | "Nama hanya boleh berisi huruf dan spasi" |
| CS-ER-005 | nama with special chars | `{ nama: "B@di!", ... }` | "Nama hanya boleh berisi huruf dan spasi" |
| CS-ER-006 | Missing email | `{ nama: "...", pesan: "..." }` | "Email wajib diisi" |
| CS-ER-007 | Invalid email format | `{ email: "notanemail", ... }` | "Format email tidak valid" |
| CS-ER-008 | Email without @ | `{ email: "budiexample.com", ... }` | "Format email tidak valid" |
| CS-ER-009 | Missing pesan | `{ nama: "...", email: "..." }` | "Pesan wajib diisi" |
| CS-ER-010 | Pesan too short (9 chars) | `{ pesan: "123456789", ... }` | "Pesan minimal 10 karakter" |
| CS-ER-011 | Pesan too long (5001 chars) | 5001-char string | "Pesan maksimal 5000 karakter" |
| CS-ER-012 | Source too long (101 chars) | 101-char source | "Source terlalu panjang" |

#### Edge Cases

| # | Test Case | Input | Expected |
|---|-----------|-------|----------|
| CS-EC-001 | Empty string for nama | `{ nama: "", ... }` | Error: required |
| CS-EC-002 | Whitespace-only nama | `{ nama: "   ", ... }` | Error after trim |
| CS-EC-003 | Nama with apostrophe | `{ nama: "O'Brien", ... }` | `success: true` (allowed by regex) |
| CS-EC-004 | Nama with dot | `{ nama: "Dr. Budi", ... }` | `success: true` |
| CS-EC-005 | SQL injection in pesan | `{ pesan: "'; DROP TABLE users; --" }` | `success: true` (Zod doesn't sanitize; Prisma handles) |
| CS-EC-006 | XSS in pesan | `{ pesan: "<script>alert('xss')</script>" }` | `success: true` (Prisma escapes) |
| CS-EC-007 | Unicode emoji in nama | `{ nama: "Budi 🎉", ... }` | Error (not in regex) |
| CS-EC-008 | Email trimmed and lowercased | `{ email: "  Budi@Example.COM  ", ... }` | Transformed to `"budi@example.com"` |

---

### 2.2 Booking Schema — `booking.schema.test.ts`

**File:** `src/lib/validations/booking.schema.ts`
**Business Rules:** BR-BK01

#### Happy Path

| # | Test Case | Input | Expected |
|---|-----------|-------|----------|
| BS-HP-001 | Valid booking — Home Care | `{ layanan: "home-care", tanggal: "<today+7>", nama: "Rina Wulandari", nomorHp: "081234567890" }` | `success: true` |
| BS-HP-002 | Valid booking — Hospital Care | `layanan: "hospital-care"` | `success: true` |
| BS-HP-003 | Valid booking — Emergency Caregiver | `layanan: "emergency-caregiver"` | `success: true` |
| BS-HP-004 | Valid booking — Paket Khitan | `layanan: "paket-khitan"` | `success: true` |
| BS-HP-005 | Valid booking — Infus Vitamin | `layanan: "infus-vitamin"` | `success: true` |
| BS-HP-006 | Same-day booking (today) | `tanggal: "<today>"` | `success: true` |
| BS-HP-007 | Max date booking (today + 90 days) | `tanggal: "<today+90>"` | `success: true` |
| BS-HP-008 | Phone 10 digits | `nomorHp: "0812345678"` | `success: true` |
| BS-HP-009 | Phone 14 digits | `nomorHp: "08123456789012"` | `success: true` |

#### Error Cases

| # | Test Case | Input | Expected Error |
|---|-----------|-------|----------------|
| BS-ER-001 | Missing layanan | `{ tanggal: "...", nama: "...", nomorHp: "..." }` | "Pilih layanan" |
| BS-ER-002 | Invalid layanan value | `layanan: "invalid-service"` | "Layanan tidak valid" |
| BS-ER-003 | Missing tanggal | `{ layanan: "...", nama: "...", nomorHp: "..." }` | "Pilih tanggal" |
| BS-ER-004 | Invalid date format | `tanggal: "15-07-2026"` | "Format tanggal harus YYYY-MM-DD" |
| BS-ER-005 | Past date | `tanggal: "2020-01-01"` | "Tanggal tidak boleh di masa lalu" |
| BS-ER-006 | Date > 90 days | `tanggal: "<today+91>"` | "Tanggal maksimal 90 hari dari sekarang" |
| BS-ER-007 | Missing nama | `{ layanan: "...", tanggal: "...", nomorHp: "..." }` | "Nama wajib diisi" |
| BS-ER-008 | Nama 1 char | `nama: "R"` | "Nama minimal 2 karakter" |
| BS-ER-009 | Missing nomorHp | `{ layanan: "...", tanggal: "...", nama: "..." }` | "Nomor HP wajib diisi" |
| BS-ER-010 | Phone without 08 prefix | `nomorHp: "09123456789"` | "Format nomor: 08xxxxxxxxx" |
| BS-ER-011 | Phone too short (9 digits) | `nomorHp: "081234567"` | "Nomor HP harus 10-14 digit" |
| BS-ER-012 | Phone too long (15 digits) | `nomorHp: "081234567890123"` | "Nomor HP harus 10-14 digit" |

#### Edge Cases

| # | Test Case | Input | Expected |
|---|-----------|-------|----------|
| BS-EC-001 | Invalid date `2026-13-01` | Month 13 | Error (invalid date) |
| BS-EC-002 | Invalid date `2026-02-30` | Feb 30 | Error (invalid date) |
| BS-EC-003 | Leap year `2028-02-29` | Valid leap | `success: true` |
| BS-EC-004 | Phone with spaces | `nomorHp: "0812 3456 7890"` | Error (spaces not allowed) |
| BS-EC-005 | Phone with +62 prefix | `nomorHp: "+628123456789"` | Error (must be local format) |
| BS-EC-006 | Empty layanan string | `layanan: ""` | "Layanan tidak valid" |
| BS-EC-007 | Date exactly at boundary (today + 90 days) | Exact 90th day | `success: true` |
| BS-EC-008 | Date exactly at boundary (today + 91 days) | Exact 91st day | Error |

---

### 2.3 Analytics Schema — `analytics.schema.test.ts`

**File:** `src/lib/validations/analytics.schema.ts`
**Business Rules:** BR-AN01, BR-AN02, BR-AN04

#### Happy Path

| # | Test Case | Input | Expected |
|---|-----------|-------|----------|
| AS-HP-001 | Valid single event — wa_click | `{ event: "wa_click", properties: { source: "floating" } }` | `success: true` |
| AS-HP-002 | Valid single event — booking_start | `{ event: "booking_start", properties: { service: "home-care" } }` | `success: true` |
| AS-HP-003 | Valid single event — booking_submit | `{ event: "booking_submit" }` | `success: true` |
| AS-HP-004 | Valid single event — phone_click | `{ event: "phone_click" }` | `success: true` |
| AS-HP-005 | Valid single event — service_view | `{ event: "service_view" }` | `success: true` |
| AS-HP-006 | Valid single event — blog_read | `{ event: "blog_read" }` | `success: true` |
| AS-HP-007 | Valid batch — 3 events | `{ events: [{event: "wa_click"}, {event: "booking_start"}, {event: "booking_submit"}] }` | `success: true` |
| AS-HP-008 | Valid batch — 10 events (max) | 10-event array | `success: true` |
| AS-HP-009 | Event with sessionId and pageUrl | Add optional fields | `success: true` |
| AS-HP-010 | Event with 10 properties (max) | 10-key properties object | `success: true` |

#### Error Cases

| # | Test Case | Input | Expected Error |
|---|-----------|-------|----------------|
| AS-ER-001 | Invalid event name | `{ event: "page_view" }` | "Invalid event name" |
| AS-ER-002 | Missing event name | `{}` | "Event name is required" |
| AS-ER-003 | Properties > 10 keys | 11-key properties object | "Maximum 10 properties per event" |
| AS-ER-004 | Property value > 200 chars | 201-char string value | Error |
| AS-ER-005 | Batch with 0 events | `{ events: [] }` | "At least one event required" |
| AS-ER-006 | Batch with 11 events | 11-event array | "Maximum 10 events per batch" |
| AS-ER-007 | SessionId > 100 chars | 101-char sessionId | Error |
| AS-ER-008 | PageUrl > 500 chars | 501-char URL | Error |

---

### 2.4 Common Schemas — `common.schema.test.ts`

**File:** `src/lib/validations/common.schema.ts`

| # | Test Case | Input | Expected |
|---|-----------|-------|----------|
| CM-001 | Pagination defaults | `{}` | `{ page: 1, limit: 10 }` |
| CM-002 | Pagination with values | `{ page: "2", limit: "20" }` | `{ page: 2, limit: 20 }` |
| CM-003 | Pagination page < 1 | `{ page: "0" }` | Error |
| CM-004 | Pagination limit > 100 | `{ limit: "101" }` | Error |
| CM-005 | Phone valid | `"081234567890"` | `success: true` |
| CM-006 | Phone invalid prefix | `"091234567890"` | Error |
| CM-007 | Service slug valid | `"home-care"` | `success: true` |
| CM-008 | Service slug invalid | `"dental-care"` | Error |
| CM-009 | Email normalization | `"  Test@Example.COM  "` | `"test@example.com"` |
| CM-010 | Name trim | `"  Budi  "` | `"Budi"` |

---

## 3. Service Layer Tests

### 3.1 ContactService — `contact.service.test.ts`

**File:** `services/contact.service.ts`
**Business Rules:** BR-CT01–CT04

| # | Test Case | Mock Setup | Expected |
|---|-----------|-----------|----------|
| CT-SV-001 | Successful submission | `contactRepository.create` resolves, `existsRecentByHash` returns false | Returns `{ id, message }`, email sent |
| CT-SV-002 | Duplicate detection (BR-CT04) | `existsRecentByHash` returns true | Throws `ConflictError` |
| CT-SV-003 | Email failure is non-blocking (BR-CT03) | `emailService.sendAdminNotification` rejects | Returns success, logs warning |
| CT-SV-004 | Message hash generated correctly | Spy on `createHash` | SHA-256 of `email:pesan` |
| CT-SV-005 | Logger called with correct context | Spy on `logger.info` | Logs `contactId`, `nameHash`, `source` |

### 3.2 BookingService — `booking.service.test.ts`

**File:** `services/booking.service.ts`
**Business Rules:** BR-BK01–BK06

| # | Test Case | Mock Setup | Expected |
|---|-----------|-----------|----------|
| BK-SV-001 | Successful booking submission | `bookingRepository.create` resolves | Returns `{ id, whatsappUrl, message }` |
| BK-SV-002 | WA URL contains correct base | — | URL starts with `https://wa.me/62811666584` |
| BK-SV-003 | WA URL message correctly encoded (BR-BK02) | — | Message matches template exactly |
| BK-SV-004 | Date formatted as DD/MM/YYYY in message | `tanggal: "2026-07-15"` | Message contains `15/07/2026` |
| BK-SV-005 | Service display name used | `layanan: "home-care"` | Message contains `"Home Care"` |
| BK-SV-006 | Invalid service rejected (BR-BK01) | — | Throws `ValidationError` |
| BK-SV-007 | Past date rejected (BR-BK01) | — | Throws `ValidationError` |
| BK-SV-008 | Date > 90 days rejected (BR-BK01) | — | Throws `ValidationError` |
| BK-SV-009 | Logger called with booking context | Spy on `logger.info` | Logs `bookingId`, `service`, `date`, `source` |
| BK-SV-010 | Name hash in logs (BR-GL05) | Spy on `logger.info` | Name is hashed, not plain text |

### 3.3 AnalyticsService — `analytics.service.test.ts`

**File:** `services/analytics.service.ts`
**Business Rules:** BR-AN01–AN04

| # | Test Case | Mock Setup | Expected |
|---|-----------|-----------|----------|
| AN-SV-001 | Track single event | `analyticsRepository.create` resolves | Returns `{ received: true }` |
| AN-SV-002 | Track batch events (BR-AN04) | Multiple creates | Returns `{ received: 3 }` for 3 events |
| AN-SV-003 | Invalid event name rejected (BR-AN02) | — | Throws `ValidationError` |
| AN-SV-004 | Partial batch failure handled | One create rejects | Returns `{ received: 2 }` for 2 of 3 success |
| AN-SV-005 | Metadata attached to event | Pass `userAgent`, `ip` | Repository called with metadata |

### 3.4 ServiceCatalogService — `service-catalog.service.test.ts`

**File:** `services/service-catalog.service.ts`
**Business Rules:** BR-SV01, BR-SV02

| # | Test Case | Expected |
|---|-----------|----------|
| SC-SV-001 | `getAll()` returns 5 services | Array of 5 items |
| SC-SV-002 | `getAll()` returns listing data only (no full description) | Each item has `slug`, `title`, `shortDescription`, `icon`, `pricing` |
| SC-SV-003 | `getBySlug("home-care")` returns full data | Complete service object |
| SC-SV-004 | `getBySlug("hospital-care")` returns full data | Complete service object |
| SC-SV-005 | `getBySlug("emergency-caregiver")` returns full data | Complete service object |
| SC-SV-006 | `getBySlug("paket-khitan")` returns full data | Complete service object |
| SC-SV-007 | `getBySlug("infus-vitamin")` returns full data | Complete service object |
| SC-SV-008 | `getBySlug("invalid")` throws NotFoundError | Throws `NotFoundError("Service", "invalid")` |
| SC-SV-009 | `getSlugs()` returns 5 slugs | Array of 5 slug strings |
| SC-SV-010 | Every service has required fields (BR-SV02) | All items have `pricing` (non-empty), `scope`, `howToOrder` |

### 3.5 BlogService — `blog.service.test.ts`

**File:** `services/blog.service.ts`
**Business Rules:** BR-BL01–BL03

| # | Test Case | Expected |
|---|-----------|----------|
| BL-SV-001 | `getAll()` returns articles in reverse chronological order (BR-BL03) | Sorted by `publishDate` desc |
| BL-SV-002 | `getAll()` returns listing data (no content) | Items have `slug`, `title`, `excerpt`, etc. |
| BL-SV-003 | `getAll()` pagination works | `page: 1, limit: 2` returns first 2 |
| BL-SV-004 | `getAll()` tag filter works | `tag: "home-care"` returns matching articles |
| BL-SV-005 | `getBySlug(valid)` returns full article with `readingTime` | Complete article object + `readingTime` |
| BL-SV-006 | `getBySlug(invalid)` throws NotFoundError | Throws error |
| BL-SV-007 | `getSlugs()` returns all article slugs | Array of slug strings |
| BL-SV-008 | `getTags()` returns unique sorted tags | Sorted unique tag array |
| BL-SV-009 | `calculateReadingTime` — 200 words = 1 min | Returns `1` |
| BL-SV-010 | `calculateReadingTime` — 1000 words = 5 min | Returns `5` |
| BL-SV-011 | `calculateReadingTime` — 0 words = 1 min (minimum) | Returns `1` |

---

## 4. Utility Tests

### 4.1 WhatsApp URL Generator — `whatsapp.test.ts`

**File:** `src/lib/whatsapp.ts`
**Business Rules:** BR-BK02, BR-BK03, BR-BK04

| # | Test Case | Input | Expected |
|---|-----------|-------|----------|
| WA-UT-001 | Generate booking URL | `{ layanan: "home-care", tanggal: "2026-07-15", nama: "Rina" }` | URL starts with `https://wa.me/62811666584?text=` |
| WA-UT-002 | URL contains service display name | `layanan: "home-care"` | Decoded text contains "Home Care" |
| WA-UT-003 | URL contains Indonesian date format | `tanggal: "2026-07-15"` | Decoded text contains "15/07/2026" |
| WA-UT-004 | URL contains user name | `nama: "Rina Wulandari"` | Decoded text contains "Rina Wulandari" |
| WA-UT-005 | Message is URL-encoded | Special chars in name | `encodeURIComponent` applied |
| WA-UT-006 | Emergency URL uses correct message | `generateEmergencyURL()` | Contains "saya butuh emergency caregiver" |
| WA-UT-007 | Emergency URL targets correct number | `generateEmergencyURL()` | Starts with `https://wa.me/62811666584` |
| WA-UT-008 | Full message matches BR-BK02 template | All services | Exact template match decoded |
| WA-UT-009 | All 5 service slugs produce valid URLs | Loop all slugs | All URLs valid |
| WA-UT-010 | Unknown service slug fallback | `layanan: "unknown"` | Uses raw slug as display name |

### 4.2 Error Classes — `errors.test.ts`

**File:** `src/lib/api/errors.ts`

| # | Test Case | Expected |
|---|-----------|----------|
| ER-UT-001 | `AppError` sets code, message, statusCode, details | All properties set correctly |
| ER-UT-002 | `ValidationError` sets issues array | `issues` property accessible |
| ER-UT-003 | `ValidationError` statusCode is 400 | `statusCode === 400` |
| ER-UT-004 | `NotFoundError` message includes resource type | "Service with ID x not found" |
| ER-UT-005 | `NotFoundError` statusCode is 404 | `statusCode === 404` |
| ER-UT-006 | `AuthenticationError` statusCode is 401 | `statusCode === 401` |
| ER-UT-007 | `ForbiddenError` statusCode is 403 | `statusCode === 403` |
| ER-UT-008 | `ConflictError` message includes resource and field | Correct message |
| ER-UT-009 | `ConflictError` statusCode is 409 | `statusCode === 409` |
| ER-UT-010 | `TooManyRequestsError` includes retryAfter | `details.retryAfter` set |
| ER-UT-011 | `TooManyRequestsError` statusCode is 429 | `statusCode === 429` |
| ER-UT-012 | All errors extend `AppError` | `instanceof AppError` is true |
| ER-UT-013 | All errors extend `Error` | `instanceof Error` is true |

### 4.3 API Response Helper — `response.test.ts`

**File:** `src/lib/api/response.ts`

| # | Test Case | Expected |
|---|-----------|----------|
| RS-UT-001 | `success(data, 200)` returns correct structure | `{ success: true, data, meta }` |
| RS-UT-002 | `success(data, 201)` returns 201 status | Status 201 |
| RS-UT-003 | `validationError(issues)` returns 400 with field errors | `{ success: false, error: { code: "VALIDATION_ERROR", details: { issues } } }` |
| RS-UT-004 | `serverError(error)` returns 500 | Generic message, no stack trace |
| RS-UT-005 | `serverError(AppError)` returns correct status | Uses error's statusCode |
| RS-UT-006 | `tooManyRequests()` returns 429 with Retry-After | `{ error: { code: "RATE_LIMIT_EXCEEDED" } }` |
| RS-UT-007 | Meta includes timestamp and requestId | `meta.timestamp`, `meta.requestId` present |

---

## 5. Test Coverage Requirements

| Module | File Pattern | Min Coverage | Priority |
|--------|-------------|-------------|----------|
| Validation Schemas | `src/lib/validations/*.schema.ts` | 95% | P0 |
| WhatsApp Utility | `src/lib/whatsapp.ts` | 100% | P0 |
| Error Classes | `src/lib/api/errors.ts` | 100% | P0 |
| Response Helper | `src/lib/api/response.ts` | 95% | P0 |
| Services | `services/*.service.ts` | 90% | P0 |
| Repositories | `repositories/*.repository.ts` | 80% | P1 |
| Route Handlers | `app/api/**/route.ts` | 85% | P1 |

---

## 6. CI Integration

```yaml
# .github/workflows/test.yml (conceptual)
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npx vitest run --coverage
      - name: Check coverage thresholds
        run: |
          # Fail if coverage below thresholds
          npx vitest run --coverage --coverage.thresholds.lines=90
```
