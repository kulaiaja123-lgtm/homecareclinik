# Database Relationships — Klinik Care One Medisline

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** SCHEMA.md v1.0, SERVICES.md v1.0, Business Rules v1.0
> **Status:** MVP + Phase 2 Projection

---

## 1. Entity Relationship Diagram

```mermaid
erDiagram
    users ||--o{ bookings : "creates"
    users ||--o{ reviews : "writes"
    users ||--o{ refresh_tokens : "owns"
    users ||--o{ audit_logs : "performs"

    services ||--o{ pricing_items : "has"
    services ||--o{ service_scope_items : "has"
    services ||--o{ service_order_steps : "has"
    services ||--o{ service_faq_items : "has"
    services ||--o{ bookings : "is booked in"

    bookings ||--o{ payments : "has"
    bookings ||--o{ reviews : "receives"

    contact_submissions }o--|| "standalone"
    analytics_events }o--|| "standalone"
    blog_posts }o--|| "standalone"
    team_members }o--|| "standalone"
    testimonials }o--|| "standalone"
    clinic_photos }o--|| "standalone"

    users {
        UUID id PK
        CITEXT email UK
        VARCHAR name
        VARCHAR phone
        user_role role
    }

    services {
        UUID id PK
        VARCHAR slug UK
        VARCHAR title
        BOOLEAN is_active
        INTEGER sort_order
    }

    bookings {
        UUID id PK
        UUID user_id FK
        UUID service_id FK
        VARCHAR service_slug
        booking_status status
        DATE scheduled_date
        VARCHAR patient_name
        VARCHAR patient_phone
    }

    pricing_items {
        UUID id PK
        UUID service_id FK
        VARCHAR name
        INTEGER price
        BOOLEAN popular
    }

    service_scope_items {
        UUID id PK
        UUID service_id FK
        VARCHAR text
    }

    service_order_steps {
        UUID id PK
        UUID service_id FK
        INTEGER step
        VARCHAR text
    }

    service_faq_items {
        UUID id PK
        UUID service_id FK
        VARCHAR question
        TEXT answer
    }

    payments {
        UUID id PK
        UUID booking_id FK
        INTEGER amount
        payment_status status
        VARCHAR gateway_payment_id UK
    }

    reviews {
        UUID id PK
        UUID booking_id FK
        UUID user_id FK
        SMALLINT rating
        review_status status
    }

    refresh_tokens {
        UUID id PK
        UUID user_id FK
        VARCHAR token_hash
        TIMESTAMPTZ expires_at
    }

    contact_submissions {
        UUID id PK
        VARCHAR name
        CITEXT email
        VARCHAR message_hash
    }

    analytics_events {
        UUID id PK
        analytics_event_name event_name
        JSONB properties
        VARCHAR session_id
    }

    blog_posts {
        UUID id PK
        VARCHAR slug UK
        VARCHAR title
        blog_post_status status
        TIMESTAMPTZ publish_date
    }

    team_members {
        UUID id PK
        VARCHAR name
        VARCHAR position
        VARCHAR photo_url
    }

    testimonials {
        UUID id PK
        VARCHAR patient_name
        VARCHAR service_slug
        SMALLINT rating
    }

    clinic_photos {
        UUID id PK
        VARCHAR url
        VARCHAR category
    }

    audit_logs {
        UUID id PK
        UUID user_id FK
        VARCHAR action
        VARCHAR entity_type
        UUID entity_id
    }
```

---

## 2. Foreign Key Reference Table

| # | FK Constraint | From Table | From Column | To Table | To Column | ON DELETE | Rationale |
|---|--------------|-----------|-------------|----------|-----------|-----------|-----------|
| 1 | `fk_pricing_services` | pricing_items | service_id | services | id | CASCADE | Pricing is meaningless without its service |
| 2 | `fk_scope_services` | service_scope_items | service_id | services | id | CASCADE | Scope is meaningless without its service |
| 3 | `fk_order_steps_services` | service_order_steps | service_id | services | id | CASCADE | Steps are meaningless without its service |
| 4 | `fk_faq_services` | service_faq_items | service_id | services | id | CASCADE | FAQs are meaningless without its service |
| 5 | `fk_bookings_services` | bookings | service_id | services | id | RESTRICT | Booking history must be preserved; prevent accidental service deletion |
| 6 | `fk_bookings_users` | bookings | user_id | users | id | SET NULL | Preserve booking even if user account is deleted (Phase 2) |
| 7 | `fk_payments_bookings` | payments | booking_id | bookings | id | RESTRICT | Financial records must be preserved |
| 8 | `fk_reviews_bookings` | reviews | booking_id | bookings | id | RESTRICT | Review history must be preserved |
| 9 | `fk_reviews_users` | reviews | user_id | users | id | CASCADE | Remove reviews when user is deleted (GDPR compliance) |
| 10 | `fk_refresh_tokens_users` | refresh_tokens | user_id | users | id | CASCADE | Tokens are meaningless without user account |
| 11 | `fk_audit_logs_users` | audit_logs | user_id | users | id | SET NULL | Preserve audit trail even if user is deleted |

---

## 3. ON DELETE Strategy Rationale

### CASCADE — Delete children when parent is deleted

Used when the child record has **no independent value** without its parent.

| Parent | Children | Why |
|--------|----------|-----|
| `services` | `pricing_items`, `service_scope_items`, `service_order_steps`, `service_faq_items` | Service catalog sub-items are integral parts of the service; removing the service should remove all its content |
| `users` | `refresh_tokens` | Auth tokens belong to a specific user and are useless after account deletion |
| `users` | `reviews` | GDPR right-to-erasure: deleting a user account removes their reviews |

### SET NULL — Orphan children when parent is deleted

Used when the child has **independent value** and should be preserved with a null reference.

| Parent | Children | Why |
|--------|----------|-----|
| `users` | `bookings` | Booking history is business-critical data. If a user deletes their account, the booking record (with patient_name, patient_phone) is preserved for admin reference |
| `users` | `audit_logs` | Audit trail is immutable and must persist for compliance, even if the acting user is deleted |

### RESTRICT — Prevent parent deletion while children exist

Used when **data integrity is paramount** and accidental deletion must be blocked.

| Parent | Children | Why |
|--------|----------|-----|
| `services` | `bookings` | A service with existing bookings cannot be deleted. Admin must first cancel/reassign all bookings |
| `bookings` | `payments` | Financial records cannot be orphaned. Payment data must remain linked |
| `bookings` | `reviews` | Reviews must stay linked to their booking for verification context |

---

## 4. Denormalized Columns

The `bookings` table contains **intentional denormalization** for MVP performance:

| Denormalized Column | Source Table | Source Column | Reason |
|--------------------|-------------|---------------|--------|
| `service_slug` | `services` | `slug` | WhatsApp template generation requires slug. Avoids JOIN for every booking redirect. |
| `patient_name` | (form input) | — | MVP has no user auth. Name is stored directly. Phase 2: still kept for historical snapshot even after `user_id` is linked. |
| `patient_phone` | (form input) | — | Same as above. Phone is the primary contact channel for home care. |

### Sync Strategy

| Scenario | Action |
|----------|--------|
| Service slug changes | `bookings.service_slug` is **NOT** auto-updated. Historical bookings retain original slug. Admin can bulk-update if needed via migration script. |
| User registers after guest booking | Admin links `bookings.user_id` retroactively. `patient_name` and `patient_phone` remain as snapshot. |
| Patient changes phone in profile | Existing bookings retain original phone. New bookings use updated phone. |

---

## 5. Cross-Module Query Patterns

### 5.1 Admin Dashboard — Recent Activity

```sql
-- Latest bookings with service info
SELECT
  b.id,
  b.patient_name,
  b.patient_phone,
  b.scheduled_date,
  b.status,
  s.title AS service_title,
  b.created_at
FROM bookings b
JOIN services s ON b.service_id = s.id
ORDER BY b.created_at DESC
LIMIT 20;
```

### 5.2 Service Popularity Report

```sql
-- Booking count per service with conversion rate
SELECT
  s.title,
  s.slug,
  COUNT(b.id) AS total_bookings,
  COUNT(b.id) FILTER (WHERE b.status = 'COMPLETED') AS completed,
  COUNT(b.id) FILTER (WHERE b.status = 'CANCELLED') AS cancelled,
  ROUND(
    COUNT(b.id) FILTER (WHERE b.status = 'COMPLETED') * 100.0 /
    NULLIF(COUNT(b.id), 0), 1
  ) AS completion_rate
FROM services s
LEFT JOIN bookings b ON s.id = b.service_id
GROUP BY s.id, s.title, s.slug
ORDER BY total_bookings DESC;
```

### 5.3 Patient History (Phase 2)

```sql
-- Full patient booking history with reviews
SELECT
  b.scheduled_date,
  s.title AS service_title,
  b.status,
  r.rating,
  r.text AS review_text,
  p.amount,
  p.status AS payment_status
FROM bookings b
JOIN services s ON b.service_id = s.id
LEFT JOIN reviews r ON r.booking_id = b.id
LEFT JOIN payments p ON p.booking_id = b.id AND p.status = 'SUCCESS'
WHERE b.user_id = $1
ORDER BY b.scheduled_date DESC;
```

### 5.4 Revenue Analytics

```sql
-- Monthly revenue by service (Phase 2)
SELECT
  DATE_TRUNC('month', p.paid_at) AS month,
  s.title AS service_title,
  COUNT(p.id) AS payment_count,
  SUM(p.amount) AS total_revenue
FROM payments p
JOIN bookings b ON p.booking_id = b.id
JOIN services s ON b.service_id = s.id
WHERE p.status = 'SUCCESS'
  AND p.paid_at >= NOW() - INTERVAL '12 months'
GROUP BY month, s.title
ORDER BY month DESC, total_revenue DESC;
```

### 5.5 Blog SEO Report

```sql
-- Published blog posts with engagement metrics
SELECT
  bp.title,
  bp.slug,
  bp.publish_date,
  bp.author,
  COUNT(ae.id) FILTER (WHERE ae.event_name = 'blog_view') AS views,
  COUNT(ae.id) FILTER (WHERE ae.event_name = 'cta_click') AS cta_clicks
FROM blog_posts bp
LEFT JOIN analytics_events ae
  ON ae.properties->>'blog_slug' = bp.slug
WHERE bp.status = 'PUBLISHED'
GROUP BY bp.id, bp.title, bp.slug, bp.publish_date, bp.author
ORDER BY views DESC;
```

---

## 6. Relationship Cardinality

| Relationship | Cardinality | Notes |
|-------------|-------------|-------|
| `users` → `bookings` | 1:N | One user can have many bookings (Phase 2) |
| `users` → `reviews` | 1:N | One user can write many reviews |
| `users` → `refresh_tokens` | 1:N | One user can have multiple active tokens |
| `services` → `pricing_items` | 1:N | One service has multiple pricing tiers |
| `services` → `service_scope_items` | 1:N | One service has multiple scope items |
| `services` → `service_order_steps` | 1:N | One service has ordered steps |
| `services` → `service_faq_items` | 1:N | One service has multiple FAQs |
| `services` → `bookings` | 1:N | One service can be booked many times |
| `bookings` → `payments` | 1:N | One booking can have multiple payment attempts |
| `bookings` → `reviews` | 1:1* | One booking = max one review per user (UNIQUE constraint) |
| `users` → `audit_logs` | 1:N | One user generates many audit entries |

*Unique composite constraint `(booking_id, user_id)` ensures 1:1 per user per booking.

---

## 7. Row Level Security (RLS) Matrix

| Table | SELECT | INSERT | UPDATE | DELETE |
|-------|--------|--------|--------|--------|
| `services` | Public (active only) | Admin | Admin | Admin |
| `pricing_items` | Public (via service) | Admin | Admin | Admin (cascade) |
| `service_scope_items` | Public (via service) | Admin | Admin | Admin (cascade) |
| `service_order_steps` | Public (via service) | Admin | Admin | Admin (cascade) |
| `service_faq_items` | Public (via service) | Admin | Admin | Admin (cascade) |
| `bookings` | Owner + Admin/Staff | Public (MVP) | Admin/Staff | Admin only |
| `contact_submissions` | Admin/Staff | Public | Admin | Admin |
| `analytics_events` | Admin/Staff | Public | — | — |
| `blog_posts` | Public (published only) | Admin | Admin | Admin |
| `team_members` | Public (active only) | Admin | Admin | Admin |
| `testimonials` | Public (active only) | Admin | Admin | Admin |
| `clinic_photos` | Public (active only) | Admin | Admin | Admin |
| `users` | Own record + Admin | Auth system | Own record | Admin |
| `refresh_tokens` | Auth system | Auth system | — | Auth system (cascade) |
| `payments` | Owner + Admin/Staff | Admin/System | Admin/System | — (RESTRICT) |
| `reviews` | Public (approved) + Owner | Owner (completed booking) | Admin | Admin |
| `audit_logs` | Admin only | System (trigger) | — | — (IMMUTABLE) |

---

## 8. Data Flow Diagrams

### 8.1 Booking Creation Flow

```mermaid
graph TB
    A[Visitor fills booking form] --> B[POST /api/booking]
    B --> C{Validate Zod schema}
    C -->|Valid| D[INSERT INTO bookings]
    D --> E[INSERT INTO analytics_events]
    E --> F[Return booking ID + WA URL]
    F --> G[Redirect to WhatsApp]
    C -->|Invalid| H[Return 400 + field errors]
```

### 8.2 Service Catalog Read Flow

```mermaid
graph TB
    A[GET /api/services/:slug] --> B[SELECT FROM services WHERE slug = $1]
    B --> C{Found?}
    C -->|Yes| D[SELECT FROM pricing_items WHERE service_id]
    D --> E[SELECT FROM service_scope_items WHERE service_id]
    E --> F[SELECT FROM service_order_steps WHERE service_id]
    F --> G[SELECT FROM service_faq_items WHERE service_id]
    G --> H[Return full service object]
    C -->|No| I[Return 404]
```

### 8.3 Contact Submission Deduplication

```mermaid
graph TB
    A[POST /api/contact] --> B[Compute SHA-256 hash of name+email+message]
    B --> C{Hash exists in last 24h?}
    C -->|Yes| D[Return 429 Rate Limited]
    C -->|No| E[INSERT INTO contact_submissions]
    E --> F[INSERT INTO analytics_events]
    F --> G[Return 201 Created]
```
