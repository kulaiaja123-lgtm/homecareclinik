# API Specification — Klinik Care One Medisline

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0, Features v1.0, Backend Architecture v1.0
> **Base URL:** `https://klinikcareone.com/api` (or `https://careonemedisline.id/api`)
> **Format:** RESTful JSON API

---

## 1. API Conventions

### 1.1 Request Format

| Convention | Value |
|-----------|-------|
| Protocol | HTTPS only |
| Content-Type | `application/json` |
| Charset | UTF-8 |
| Auth (Phase 2) | `Authorization: Bearer <jwt>` |
| Request ID | `X-Request-ID` (auto-generated if not provided) |

### 1.2 Standard Success Response

```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "timestamp": "2026-06-19T10:30:00Z",
    "requestId": "req_abc123"
  }
}
```

### 1.3 Standard Error Response

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": {
      "issues": [
        { "field": "email", "message": "Format email tidak valid" }
      ]
    }
  },
  "meta": {
    "timestamp": "2026-06-19T10:30:00Z",
    "requestId": "req_abc123"
  }
}
```

### 1.4 HTTP Status Codes

| Code | Meaning | Usage |
|------|---------|-------|
| `200` | OK | Successful GET, PATCH |
| `201` | Created | Successful POST (resource created) |
| `204` | No Content | Successful DELETE |
| `400` | Bad Request | Validation error, bad input |
| `401` | Unauthorized | Missing/invalid auth token (Phase 2) |
| `403` | Forbidden | Insufficient permissions (Phase 2) |
| `404` | Not Found | Resource doesn't exist |
| `409` | Conflict | Duplicate resource |
| `422` | Unprocessable Entity | Valid format but business rule violation |
| `429` | Too Many Requests | Rate limit exceeded |
| `500` | Internal Server Error | Unexpected server failure |
| `502` | Bad Gateway | External service failure |

### 1.5 Pagination (Phase 2)

```json
// Request
GET /api/bookings?page=1&limit=20

// Response
{
  "success": true,
  "data": [ ... ],
  "meta": {
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 145,
      "totalPages": 8
    }
  }
}
```

### 1.6 Error Codes Reference

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `VALIDATION_ERROR` | 400 | Zod schema validation failed |
| `NOT_FOUND` | 404 | Requested resource not found |
| `AUTHENTICATION_ERROR` | 401 | Missing or invalid auth token |
| `FORBIDDEN` | 403 | Insufficient role permissions |
| `CONFLICT` | 409 | Resource already exists |
| `RATE_LIMIT_EXCEEDED` | 429 | Too many requests |
| `BUSINESS_RULE_VIOLATION` | 422 | Business rule not satisfied |
| `INTERNAL_ERROR` | 500 | Unexpected server error |
| `EXTERNAL_SERVICE_ERROR` | 502 | Third-party service failure |

---

## 2. MVP Endpoints

---

### 2.1 POST /api/contact

**Module:** Contact (MOD-001)
**Auth:** None
**Rate Limit:** 5 requests / 15 min / IP
**Business Rules:** BR-CT01, BR-CT02, BR-CT03, BR-CT04

**Description:** Submit a contact form message.

**Request Body:**

```json
{
  "nama": "Budi Santoso",
  "email": "budi@example.com",
  "pesan": "Saya ingin mengetahui lebih lanjut tentang layanan home care untuk lansia.",
  "source": "contact-page"
}
```

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| `nama` | `string` | Yes | 2–100 chars, letters + spaces |
| `email` | `string` | Yes | Valid email format |
| `pesan` | `string` | Yes | 10–5000 chars |
| `source` | `string` | No | Page identifier, max 100 chars |

**Success Response (201):**

```json
{
  "success": true,
  "data": {
    "id": "ct_abc123",
    "message": "Pesan berhasil dikirim. Kami akan segera menghubungi Anda."
  },
  "meta": {
    "timestamp": "2026-06-19T10:30:00Z",
    "requestId": "req_xyz789"
  }
}
```

**Error Responses:**

| Status | Code | Condition |
|--------|------|-----------|
| 400 | `VALIDATION_ERROR` | Invalid/missing fields |
| 409 | `CONFLICT` | Duplicate submission within 60s |
| 429 | `RATE_LIMIT_EXCEEDED` | More than 5 requests per 15 min |
| 502 | `EXTERNAL_SERVICE_ERROR` | Email delivery failed (logged, non-blocking) |

---

### 2.2 POST /api/booking

**Module:** Booking (MOD-002)
**Auth:** None
**Rate Limit:** 10 requests / 15 min / IP
**Business Rules:** BR-BK01, BR-BK02, BR-BK05, BR-BK06

**Description:** Log a booking attempt and generate WhatsApp redirect URL.

**Request Body:**

```json
{
  "layanan": "home-care",
  "tanggal": "2026-07-15",
  "nama": "Rina Wulandari",
  "nomorHp": "081234567890",
  "source": "service-page"
}
```

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| `layanan` | `string` | Yes | Enum: `home-care`, `hospital-care`, `emergency-caregiver`, `paket-khitan`, `infus-vitamin` |
| `tanggal` | `string` | Yes | ISO date `YYYY-MM-DD`, today ≤ date ≤ today + 90 days |
| `nama` | `string` | Yes | 2–100 chars |
| `nomorHp` | `string` | Yes | Regex: `^08\d{8,12}$` |
| `source` | `string` | No | Page identifier |

**Success Response (201):**

```json
{
  "success": true,
  "data": {
    "id": "bk_def456",
    "whatsappUrl": "https://wa.me/62811666584?text=Halo%20Care%20One%20Medisline%2C%20saya%20ingin%20booking%20Home%20Care%20untuk%20tanggal%2015%2F07%2F2026.%20Nama%3A%20Rina%20Wulandari.%20Terima%20kasih.",
    "message": "Data booking tercatat. Silakan lanjutkan via WhatsApp."
  },
  "meta": {
    "timestamp": "2026-06-19T10:30:00Z",
    "requestId": "req_mno321"
  }
}
```

**Error Responses:**

| Status | Code | Condition |
|--------|------|-----------|
| 400 | `VALIDATION_ERROR` | Invalid/missing fields, invalid date, past date |
| 429 | `RATE_LIMIT_EXCEEDED` | More than 10 requests per 15 min |

---

### 2.3 POST /api/analytics/events

**Module:** Analytics (MOD-003)
**Auth:** None
**Rate Limit:** 60 requests / 1 min / IP
**Business Rules:** BR-AN01, BR-AN02, BR-AN03, BR-AN04

**Description:** Submit one or more analytics events.

**Request Body (single event):**

```json
{
  "event": "wa_click",
  "properties": {
    "source": "floating"
  },
  "sessionId": "sess_abc123",
  "pageUrl": "/layanan/home-care"
}
```

**Request Body (batch):**

```json
{
  "events": [
    {
      "event": "service_view",
      "properties": { "service": "home-care" },
      "pageUrl": "/layanan/home-care"
    },
    {
      "event": "booking_start",
      "properties": { "service": "home-care" },
      "pageUrl": "/layanan/home-care"
    }
  ],
  "sessionId": "sess_abc123"
}
```

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| `event` | `string` | Yes (single) | Enum: `wa_click`, `booking_start`, `booking_submit`, `phone_click`, `service_view`, `blog_read` |
| `properties` | `object` | No | Key-value pairs, max 10 keys, values are strings |
| `sessionId` | `string` | No | Client-generated session ID |
| `pageUrl` | `string` | No | Current page path |
| `events` | `array` | No (batch) | Max 10 events per batch |

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "received": 2,
    "message": "Events recorded"
  },
  "meta": {
    "timestamp": "2026-06-19T10:30:00Z",
    "requestId": "req_evt789"
  }
}
```

**Error Responses:**

| Status | Code | Condition |
|--------|------|-----------|
| 400 | `VALIDATION_ERROR` | Invalid event name, malformed payload |
| 429 | `RATE_LIMIT_EXCEEDED` | More than 60 events per minute |

---

### 2.4 GET /api/services

**Module:** Service Catalog (MOD-004)
**Auth:** None
**Rate Limit:** 100 requests / 1 min / IP
**Business Rules:** BR-SV01, BR-SV02

**Description:** Retrieve all available services.

**Query Parameters:** None

**Success Response (200):**

```json
{
  "success": true,
  "data": [
    {
      "slug": "home-care",
      "title": "Home Care",
      "shortDescription": "Layanan perawatan kesehatan profesional di rumah Anda.",
      "icon": "HeartPulse",
      "pricing": [
        {
          "name": "Paket Dasar",
          "description": "Kunjungan perawat 1x/hari",
          "price": "Rp 150.000"
        }
      ]
    }
  ],
  "meta": {
    "timestamp": "2026-06-19T10:30:00Z",
    "requestId": "req_svc001"
  }
}
```

---

### 2.5 GET /api/services/:slug

**Module:** Service Catalog (MOD-004)
**Auth:** None
**Rate Limit:** 100 requests / 1 min / IP
**Business Rules:** BR-SV01

**Description:** Retrieve a single service by slug.

**Path Parameters:**

| Parameter | Type | Constraints |
|-----------|------|-------------|
| `slug` | `string` | Must be one of: `home-care`, `hospital-care`, `emergency-caregiver`, `paket-khitan`, `infus-vitamin` |

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "slug": "home-care",
    "title": "Home Care",
    "shortDescription": "Layanan perawatan kesehatan profesional di rumah Anda.",
    "description": "Full service description with HTML/markdown...",
    "icon": "HeartPulse",
    "featuredImage": "/images/services/home-care.webp",
    "metaTitle": "Layanan Home Care Bukittinggi — Care One Medisline",
    "metaDescription": "Layanan home care profesional...",
    "pricing": [
      {
        "name": "Paket Dasar",
        "description": "Kunjungan perawat 1x/hari",
        "price": "Rp 150.000",
        "popular": false
      },
      {
        "name": "Paket Lengkap",
        "description": "Kunjungan 2x/hari + monitoring dokter",
        "price": "Rp 350.000",
        "popular": true
      }
    ],
    "scope": [
      "Perawatan luka",
      "Monitoring tanda vital",
      "Pemberian obat"
    ],
    "howToOrder": [
      "Hubungi via WhatsApp",
      "Pilih paket layanan",
      "Tentukan jadwal"
    ],
    "faq": [
      {
        "question": "Apakah perawat tinggal di rumah?",
        "answer": "Tidak, perawat datang sesuai jadwal..."
      }
    ]
  },
  "meta": {
    "timestamp": "2026-06-19T10:30:00Z",
    "requestId": "req_svc002"
  }
}
```

**Error Responses:**

| Status | Code | Condition |
|--------|------|-----------|
| 404 | `NOT_FOUND` | Invalid service slug |

---

### 2.6 GET /api/blog

**Module:** Blog (MOD-005)
**Auth:** None
**Rate Limit:** 100 requests / 1 min / IP
**Business Rules:** BR-BL01, BR-BL03

**Description:** Retrieve all published blog articles (listing data only, no full content).

**Query Parameters:**

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | `number` | 1 | Page number |
| `limit` | `number` | 10 | Items per page (max 50) |
| `tag` | `string` | — | Filter by tag |

**Success Response (200):**

```json
{
  "success": true,
  "data": [
    {
      "slug": "manfaat-home-care-lansia-bukittinggi",
      "title": "Manfaat Home Care untuk Lansia di Bukittinggi",
      "excerpt": "Home care menjadi solusi terbaik untuk lansia yang membutuhkan perawatan...",
      "author": "Tim Care One",
      "publishDate": "2026-06-19",
      "featuredImage": "/images/blog/home-care-lansia.webp",
      "tags": ["home-care", "lansia", "bukittinggi"]
    }
  ],
  "meta": {
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 5,
      "totalPages": 1
    },
    "timestamp": "2026-06-19T10:30:00Z",
    "requestId": "req_blg001"
  }
}
```

---

### 2.7 GET /api/blog/:slug

**Module:** Blog (MOD-005)
**Auth:** None
**Rate Limit:** 100 requests / 1 min / IP
**Business Rules:** BR-BL01

**Description:** Retrieve a single blog article with full content.

**Path Parameters:**

| Parameter | Type | Constraints |
|-----------|------|-------------|
| `slug` | `string` | Must match a registered article slug |

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "slug": "manfaat-home-care-lansia-bukittinggi",
    "title": "Manfaat Home Care untuk Lansia di Bukittinggi",
    "excerpt": "Home care menjadi solusi terbaik...",
    "content": "Full article content in HTML or markdown...",
    "author": "Tim Care One",
    "publishDate": "2026-06-19",
    "updatedDate": null,
    "featuredImage": "/images/blog/home-care-lansia.webp",
    "tags": ["home-care", "lansia", "bukittinggi"],
    "metaTitle": "Manfaat Home Care Lansia di Bukittinggi | Care One",
    "metaDescription": "Pelajari manfaat home care...",
    "relatedServices": ["home-care"],
    "readingTime": 5
  },
  "meta": {
    "timestamp": "2026-06-19T10:30:00Z",
    "requestId": "req_blg002"
  }
}
```

**Error Responses:**

| Status | Code | Condition |
|--------|------|-----------|
| 404 | `NOT_FOUND` | Invalid blog slug |

---

## 3. Phase 2 Endpoints

---

### 3.1 POST /api/auth/register

**Module:** Auth (MOD-006)
**Auth:** None
**Rate Limit:** 3 requests / 1 hour / IP
**Business Rules:** BR-AU01

**Request Body:**

```json
{
  "name": "Rina Wulandari",
  "email": "rina@example.com",
  "password": "SecureP@ss1",
  "phone": "081234567890"
}
```

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| `name` | `string` | Yes | 2–100 chars |
| `email` | `string` | Yes | Valid email, unique |
| `password` | `string` | Yes | 8–128 chars, 1 upper, 1 lower, 1 digit |
| `phone` | `string` | Yes | `^08\d{8,12}$` |

**Success Response (201):**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "usr_abc123",
      "name": "Rina Wulandari",
      "email": "rina@example.com",
      "role": "patient"
    },
    "accessToken": "eyJhbGciOi...",
    "expiresIn": 900
  }
}
```

**Error Responses:**

| Status | Code | Condition |
|--------|------|-----------|
| 400 | `VALIDATION_ERROR` | Invalid fields |
| 409 | `CONFLICT` | Email already registered |
| 429 | `RATE_LIMIT_EXCEEDED` | Registration rate limit |

---

### 3.2 POST /api/auth/login

**Module:** Auth (MOD-006)
**Auth:** None
**Rate Limit:** 5 requests / 15 min / IP, 10 / 1 hour / email
**Business Rules:** BR-AU03

**Request Body:**

```json
{
  "email": "rina@example.com",
  "password": "SecureP@ss1"
}
```

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "usr_abc123",
      "name": "Rina Wulandari",
      "email": "rina@example.com",
      "role": "patient"
    },
    "accessToken": "eyJhbGciOi...",
    "expiresIn": 900
  }
}
```

**Set-Cookie Header:**
```
Set-Cookie: refreshToken=<token>; HttpOnly; Secure; SameSite=Strict; Path=/api/auth/refresh; Max-Age=604800
```

**Error Responses:**

| Status | Code | Condition |
|--------|------|-----------|
| 400 | `VALIDATION_ERROR` | Invalid fields |
| 401 | `AUTHENTICATION_ERROR` | Wrong email or password |
| 429 | `RATE_LIMIT_EXCEEDED` | Login rate limit exceeded |

---

### 3.3 POST /api/auth/refresh

**Module:** Auth (MOD-006)
**Auth:** Refresh token via HTTP-only cookie
**Business Rules:** BR-AU02

**Request:** No body required (token from cookie).

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOi...(new token)",
    "expiresIn": 900
  }
}
```

**Error Responses:**

| Status | Code | Condition |
|--------|------|-----------|
| 401 | `AUTHENTICATION_ERROR` | Missing/expired/invalid refresh token |

---

### 3.4 POST /api/auth/logout

**Module:** Auth (MOD-006)
**Auth:** Bearer token required
**Business Rules:** BR-AU02

**Request:** No body required.

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "message": "Berhasil logout"
  }
}
```

**Behavior:**
- Invalidates ALL refresh tokens for the user
- Clears refresh token cookie
- Access token remains valid until natural expiry (stateless JWT)

---

### 3.5 GET /api/bookings (Admin)

**Module:** Booking (MOD-002, Phase 2)
**Auth:** Bearer token, role: `staff` or `admin`
**Business Rules:** BR-BK07

**Query Parameters:**

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | `number` | 1 | Page number |
| `limit` | `number` | 20 | Items per page (max 100) |
| `status` | `string` | — | Filter: `PENDING`, `CONFIRMED`, `IN_PROGRESS`, `COMPLETED`, `CANCELLED` |
| `service` | `string` | — | Filter by service slug |
| `dateFrom` | `string` | — | ISO date filter start |
| `dateTo` | `string` | — | ISO date filter end |
| `search` | `string` | — | Search patient name |

**Success Response (200):** Paginated array of booking objects.

---

### 3.6 POST /api/bookings

**Module:** Booking (MOD-002, Phase 2)
**Auth:** Bearer token, role: `patient`, `staff`, or `admin`
**Business Rules:** BR-BK07, BR-BK08

**Request Body:**

```json
{
  "serviceSlug": "home-care",
  "scheduledDate": "2026-07-15",
  "notes": "Ibu saya butuh perawatan luka pasca operasi.",
  "patientName": "Siti Aminah",
  "patientPhone": "081234567890",
  "patientAddress": "Jl. Sudirman No. 10, Bukittinggi"
}
```

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| `serviceSlug` | `string` | Yes | Valid service slug |
| `scheduledDate` | `string` | Yes | ISO date, 7–90 days from today (0 for emergency) |
| `notes` | `string` | No | Max 1000 chars |
| `patientName` | `string` | Yes | 2–100 chars |
| `patientPhone` | `string` | Yes | `^08\d{8,12}$` |
| `patientAddress` | `string` | No | Max 300 chars |

**Success Response (201):**

```json
{
  "success": true,
  "data": {
    "id": "bk_ghi789",
    "status": "PENDING",
    "service": { "slug": "home-care", "title": "Home Care" },
    "scheduledDate": "2026-07-15",
    "createdAt": "2026-06-19T10:30:00Z",
    "whatsappUrl": "https://wa.me/62811666584?text=..."
  }
}
```

**Error Responses:**

| Status | Code | Condition |
|--------|------|-----------|
| 400 | `VALIDATION_ERROR` | Invalid fields |
| 401 | `AUTHENTICATION_ERROR` | Missing/invalid token |
| 422 | `BUSINESS_RULE_VIOLATION` | Max active bookings exceeded |

---

### 3.7 PATCH /api/bookings/:id

**Module:** Booking (MOD-002, Phase 2)
**Auth:** Bearer token, role: `staff` or `admin` (patient can only cancel own PENDING bookings)
**Business Rules:** BR-BK07

**Request Body (partial):**

```json
{
  "status": "CONFIRMED",
  "adminNotes": "Perawat Ahmad ditugaskan."
}
```

| Field | Type | Constraints |
|-------|------|-------------|
| `status` | `string` | Must be a valid transition from current status |
| `adminNotes` | `string` | Max 1000 chars, optional |
| `cancellationReason` | `string` | Required if status = `CANCELLED` |

**Error Responses:**

| Status | Code | Condition |
|--------|------|-----------|
| 404 | `NOT_FOUND` | Booking not found |
| 422 | `BUSINESS_RULE_VIOLATION` | Invalid status transition |

---

### 3.8 GET /api/bookings/:id

**Module:** Booking (MOD-002, Phase 2)
**Auth:** Bearer token (patient sees own, staff/admin sees all)

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "id": "bk_ghi789",
    "status": "CONFIRMED",
    "service": { "slug": "home-care", "title": "Home Care" },
    "scheduledDate": "2026-07-15",
    "notes": "Ibu saya butuh perawatan luka pasca operasi.",
    "patientName": "Siti Aminah",
    "patientPhone": "081234567890",
    "patientAddress": "Jl. Sudirman No. 10, Bukittinggi",
    "adminNotes": "Perawat Ahmad ditugaskan.",
    "createdAt": "2026-06-19T10:30:00Z",
    "updatedAt": "2026-06-19T14:00:00Z",
    "createdBy": { "id": "usr_abc123", "name": "Rina Wulandari" }
  }
}
```

**Error Responses:**

| Status | Code | Condition |
|--------|------|-----------|
| 404 | `NOT_FOUND` | Booking not found |
| 403 | `FORBIDDEN` | Patient accessing another patient's booking |

---

### 3.9 GET /api/reviews

**Module:** Review (MOD-009, Phase 2)
**Auth:** None (public endpoint returns APPROVED only)
**Business Rules:** BR-RV03

**Query Parameters:**

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | `number` | 1 | Page number |
| `limit` | `number` | 10 | Items per page (max 50) |
| `service` | `string` | — | Filter by service slug |
| `rating` | `number` | — | Filter by rating (1–5) |

**Success Response (200):** Paginated array of approved reviews.

---

### 3.10 POST /api/reviews

**Module:** Review (MOD-009, Phase 2)
**Auth:** Bearer token, role: `patient`
**Business Rules:** BR-RV01

**Request Body:**

```json
{
  "bookingId": "bk_ghi789",
  "rating": 5,
  "text": "Pelayanan sangat baik, perawat ramah dan profesional."
}
```

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| `bookingId` | `string` | Yes | Must be user's COMPLETED booking |
| `rating` | `number` | Yes | Integer 1–5 |
| `text` | `string` | Yes | 20–1000 chars, no PII |

**Success Response (201):**

```json
{
  "success": true,
  "data": {
    "id": "rv_xyz001",
    "status": "PENDING",
    "message": "Terima kasih! Review Anda akan ditampilkan setelah verifikasi."
  }
}
```

**Error Responses:**

| Status | Code | Condition |
|--------|------|-----------|
| 403 | `FORBIDDEN` | Booking doesn't belong to user |
| 409 | `CONFLICT` | Review already exists for this booking |
| 422 | `BUSINESS_RULE_VIOLATION` | Booking not COMPLETED, or >30 days past |

---

### 3.11 POST /api/payments/webhook

**Module:** Payment (MOD-008, Phase 2)
**Auth:** Gateway signature verification
**Business Rules:** BR-PY01, BR-PY02, BR-PY03

**Request Body (gateway-specific):**

```json
{
  "paymentId": "pay_abc123",
  "bookingId": "bk_ghi789",
  "status": "SUCCESS",
  "amount": 350000,
  "signature": "sha256=..."
}
```

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "received": true
  }
}
```

**Behavior:**
1. Verify gateway signature
2. Check for duplicate (idempotent by `paymentId`)
3. Update payment status
4. If `SUCCESS`: update linked booking to `CONFIRMED`
5. Return 200 within 5 seconds

---

### 3.12 GET /api/admin/dashboard

**Module:** Admin (MOD-010, Phase 2)
**Auth:** Bearer token, role: `admin`

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "totalBookings": 145,
    "pendingBookings": 12,
    "confirmedBookings": 8,
    "totalRevenue": 45750000,
    "monthlyRevenue": 12500000,
    "totalContacts": 89,
    "pendingReviews": 5,
    "averageRating": 4.7,
    "topServices": [
      { "slug": "home-care", "bookings": 65 },
      { "slug": "paket-khitan", "bookings": 40 }
    ],
    "recentBookings": [],
    "revenueByMonth": [
      { "month": "2026-06", "revenue": 12500000 }
    ]
  }
}
```

---

## 4. API Endpoint Summary

### MVP Endpoints

| Method | Endpoint | Auth | Rate Limit | Module |
|--------|----------|------|-----------|--------|
| POST | `/api/contact` | None | 5/15min | Contact |
| POST | `/api/booking` | None | 10/15min | Booking |
| POST | `/api/analytics/events` | None | 60/1min | Analytics |
| GET | `/api/services` | None | 100/1min | Service Catalog |
| GET | `/api/services/:slug` | None | 100/1min | Service Catalog |
| GET | `/api/blog` | None | 100/1min | Blog |
| GET | `/api/blog/:slug` | None | 100/1min | Blog |

### Phase 2 Endpoints

| Method | Endpoint | Auth | Module |
|--------|----------|------|--------|
| POST | `/api/auth/register` | None | Auth |
| POST | `/api/auth/login` | None | Auth |
| POST | `/api/auth/refresh` | Cookie | Auth |
| POST | `/api/auth/logout` | Bearer | Auth |
| GET | `/api/bookings` | Bearer (staff+) | Booking |
| POST | `/api/bookings` | Bearer | Booking |
| GET | `/api/bookings/:id` | Bearer | Booking |
| PATCH | `/api/bookings/:id` | Bearer (staff+) | Booking |
| GET | `/api/reviews` | None | Review |
| POST | `/api/reviews` | Bearer (patient) | Review |
| PATCH | `/api/reviews/:id` | Bearer (admin) | Review |
| DELETE | `/api/reviews/:id` | Bearer (admin) | Review |
| GET | `/api/payments` | Bearer (admin) | Payment |
| GET | `/api/payments/:id` | Bearer (admin) | Payment |
| POST | `/api/payments/webhook` | Signature | Payment |
| GET | `/api/users` | Bearer (admin) | User |
| GET | `/api/users/:id` | Bearer | User |
| PATCH | `/api/users/:id` | Bearer | User |
| DELETE | `/api/users/:id` | Bearer (admin) | User |
| GET | `/api/admin/dashboard` | Bearer (admin) | Admin |
| GET | `/api/admin/analytics` | Bearer (admin) | Admin |
