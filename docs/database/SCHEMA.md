# Database Schema — Klinik Care One Medisline

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0, Features v1.0, Business Rules v1.0, Backend Services v1.0
> **Stack:** PostgreSQL 15+ (Supabase), Prisma ORM 5+
> **Status:** MVP + Phase 2 Projection

---

## 1. Database Configuration

### 1.1 Required Extensions

```sql
-- Enable essential PostgreSQL extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";       -- UUID generation (fallback)
CREATE EXTENSION IF NOT EXISTS "pgcrypto";         -- gen_random_uuid(), pgp_sym_encrypt
CREATE EXTENSION IF NOT EXISTS "pg_trgm";          -- Fuzzy text search (GIN trigram)
CREATE EXTENSION IF NOT EXISTS "citext";           -- Case-insensitive text type
```

### 1.2 Custom Enum Types

```sql
CREATE TYPE user_role AS ENUM ('PATIENT', 'STAFF', 'ADMIN');
CREATE TYPE booking_status AS ENUM ('PENDING', 'CONFIRMED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'REVIEWED');
CREATE TYPE payment_status AS ENUM ('PENDING', 'PROCESSING', 'SUCCESS', 'FAILED', 'EXPIRED', 'SETTLED');
CREATE TYPE review_status AS ENUM ('PENDING', 'APPROVED', 'HIDDEN', 'REJECTED');
CREATE TYPE blog_post_status AS ENUM ('DRAFT', 'PUBLISHED', 'ARCHIVED');
CREATE TYPE analytics_event_name AS ENUM (
  'page_view', 'cta_click', 'service_view', 'booking_start',
  'contact_submit', 'wa_redirect', 'blog_view', 'form_abandon'
);
```

---

## 2. MVP Tables (Phase 1)

These tables are required for the initial launch. MVP uses:
- `services`, `pricing_items`, `service_scope_items`, `service_order_steps`, `service_faq_items` — static service catalog
- `bookings` — booking records (denormalized patient fields, no FK to users)
- `contact_submissions` — contact form submissions
- `analytics_events` — page view & CTA tracking
- `blog_posts` — SEO health articles
- `team_members` — doctor & nurse profiles
- `testimonials` — patient testimonials for landing page
- `clinic_photos` — clinic photo gallery

---

### 2.1 services

Stores the 5 clinic services (Home Care, Hospital Care, Emergency Caregiver, Paket Khitan, Infus Vitamin).

```sql
CREATE TABLE services (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug            VARCHAR(50) NOT NULL UNIQUE,
  title           VARCHAR(150) NOT NULL,
  short_desc      TEXT NOT NULL,
  description     TEXT NOT NULL,
  icon            VARCHAR(50) NOT NULL,
  featured_image  VARCHAR(500) NOT NULL,
  meta_title      VARCHAR(60) NOT NULL,
  meta_description VARCHAR(160) NOT NULL,
  is_active       BOOLEAN NOT NULL DEFAULT true,
  sort_order      INTEGER NOT NULL DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT chk_services_slug_format CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
);
```

| Index Name | Column(s) | Type | Purpose |
|-----------|-----------|------|---------|
| `services_pkey` | `id` | PRIMARY KEY | Unique identifier |
| `services_slug_key` | `slug` | UNIQUE | URL-friendly lookup |
| `idx_services_sort_order` | `sort_order` | B-tree | Admin listing order |

```sql
-- RLS Policy (Phase 2: admin-only write)
ALTER TABLE services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "services_public_read"
  ON services FOR SELECT
  USING (is_active = true);

CREATE POLICY "services_admin_write"
  ON services FOR ALL
  USING (auth.role() = 'authenticated' AND auth.jwt()->>'role' = 'ADMIN');
```

---

### 2.2 pricing_items

Pricing tiers per service (e.g., Home Care: 1 visit, 3 visits, 7 visits).

```sql
CREATE TABLE pricing_items (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id  UUID NOT NULL,
  name        VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  price       INTEGER NOT NULL,
  popular     BOOLEAN NOT NULL DEFAULT false,
  sort_order  INTEGER NOT NULL DEFAULT 0,

  CONSTRAINT fk_pricing_services
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE,
  CONSTRAINT chk_pricing_price_positive CHECK (price >= 0)
);
```

| Index Name | Column(s) | Type | Purpose |
|-----------|-----------|------|---------|
| `pricing_items_pkey` | `id` | PRIMARY KEY | Unique identifier |
| `idx_pricing_service_id` | `service_id` | B-tree | Service catalog join |

---

### 2.3 service_scope_items

Checklist items describing what each service covers.

```sql
CREATE TABLE service_scope_items (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id  UUID NOT NULL,
  text        VARCHAR(255) NOT NULL,
  sort_order  INTEGER NOT NULL DEFAULT 0,

  CONSTRAINT fk_scope_services
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
);
```

| Index Name | Column(s) | Type | Purpose |
|-----------|-----------|------|---------|
| `service_scope_items_pkey` | `id` | PRIMARY KEY | Unique identifier |
| `idx_scope_service_id` | `service_id` | B-tree | Service catalog join |

---

### 2.4 service_order_steps

Numbered steps explaining how to order each service.

```sql
CREATE TABLE service_order_steps (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id  UUID NOT NULL,
  step        INTEGER NOT NULL,
  text        VARCHAR(255) NOT NULL,

  CONSTRAINT fk_order_steps_services
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE,
  CONSTRAINT uq_order_steps_service_step UNIQUE (service_id, step),
  CONSTRAINT chk_order_steps_positive CHECK (step > 0)
);
```

| Index Name | Column(s) | Type | Purpose |
|-----------|-----------|------|---------|
| `service_order_steps_pkey` | `id` | PRIMARY KEY | Unique identifier |
| `idx_order_steps_service_id` | `service_id` | B-tree | Service catalog join |

---

### 2.5 service_faq_items

FAQ accordion items per service detail page.

```sql
CREATE TABLE service_faq_items (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id  UUID NOT NULL,
  question    VARCHAR(255) NOT NULL,
  answer      TEXT NOT NULL,
  sort_order  INTEGER NOT NULL DEFAULT 0,

  CONSTRAINT fk_faq_services
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
);
```

| Index Name | Column(s) | Type | Purpose |
|-----------|-----------|------|---------|
| `service_faq_items_pkey` | `id` | PRIMARY KEY | Unique identifier |
| `idx_faq_service_id` | `service_id` | B-tree | Service catalog join |

---

### 2.6 bookings

Core booking table. MVP stores patient info as denormalized fields (no user auth yet).

```sql
CREATE TABLE bookings (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID,  -- NULL in MVP, FK added Phase 2
  service_id          UUID NOT NULL,
  service_slug        VARCHAR(50) NOT NULL,   -- denormalized for fast WA template
  scheduled_date      DATE NOT NULL,
  status              booking_status NOT NULL DEFAULT 'PENDING',
  patient_name        VARCHAR(100) NOT NULL,
  patient_phone       VARCHAR(14) NOT NULL,
  patient_address     TEXT,
  notes               TEXT,
  admin_notes         TEXT,
  cancellation_reason TEXT,
  whatsapp_url        VARCHAR(500),
  source              VARCHAR(50),
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT fk_bookings_services
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE RESTRICT,
  CONSTRAINT chk_bookings_patient_name CHECK (LENGTH(patient_name) BETWEEN 2 AND 100),
  CONSTRAINT chk_bookings_phone_format CHECK (patient_phone ~ '^\+?[0-9]{8,14}$'),
  CONSTRAINT chk_bookings_cancel_reason CHECK (status != 'CANCELLED' OR cancellation_reason IS NOT NULL)
);
```

| Index Name | Column(s) | Type | Purpose |
|-----------|-----------|------|---------|
| `bookings_pkey` | `id` | PRIMARY KEY | Unique identifier |
| `idx_bookings_service_id` | `service_id` | B-tree | Service popularity report |
| `idx_bookings_status` | `status` | B-tree | Admin filter by status |
| `idx_bookings_scheduled_date` | `scheduled_date` | B-tree | Calendar view |
| `idx_bookings_status_date` | `status, scheduled_date` | Composite | Admin dashboard filter |
| `idx_bookings_created_at` | `created_at` | B-tree | Recent bookings listing |
| `idx_bookings_patient_phone_trgm` | `patient_phone` | GIN pg_trgm | Fuzzy patient search |

```sql
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "bookings_own_read"
  ON bookings FOR SELECT
  USING (user_id = auth.uid() OR auth.jwt()->>'role' IN ('ADMIN', 'STAFF'));

CREATE POLICY "bookings_public_insert"
  ON bookings FOR INSERT
  WITH CHECK (true);  -- Public booking allowed in MVP

CREATE POLICY "bookings_admin_write"
  ON bookings FOR ALL
  USING (auth.jwt()->>'role' IN ('ADMIN', 'STAFF'));
```

---

### 2.7 contact_submissions

Contact form entries with deduplication hash.

```sql
CREATE TABLE contact_submissions (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          VARCHAR(100) NOT NULL,
  email         CITEXT NOT NULL,
  message       TEXT NOT NULL,
  message_hash  VARCHAR(64) NOT NULL,  -- SHA-256 of name+email+message for dedup
  source        VARCHAR(50),
  is_read       BOOLEAN NOT NULL DEFAULT false,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT chk_contact_name CHECK (LENGTH(name) BETWEEN 2 AND 100),
  CONSTRAINT chk_contact_message CHECK (LENGTH(message) BETWEEN 10 AND 5000)
);
```

| Index Name | Column(s) | Type | Purpose |
|-----------|-----------|------|---------|
| `contact_submissions_pkey` | `id` | PRIMARY KEY | Unique identifier |
| `idx_contact_message_hash` | `message_hash` | B-tree | Duplicate detection |
| `idx_contact_created_at` | `created_at` | B-tree | Recent submissions |
| `idx_contact_email_trgm` | `email` | GIN pg_trgm | Fuzzy email search |

```sql
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "contact_admin_read"
  ON contact_submissions FOR SELECT
  USING (auth.jwt()->>'role' IN ('ADMIN', 'STAFF'));

CREATE POLICY "contact_public_insert"
  ON contact_submissions FOR INSERT
  WITH CHECK (true);  -- Public contact form
```

---

### 2.8 analytics_events

High-volume page view and CTA tracking. Designed for future monthly partitioning.

```sql
CREATE TABLE analytics_events (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_name  analytics_event_name NOT NULL,
  properties  JSONB NOT NULL DEFAULT '{}',
  session_id  VARCHAR(100),
  page_url    VARCHAR(2000),
  user_agent  TEXT,
  ip          INET,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

| Index Name | Column(s) | Type | Purpose |
|-----------|-----------|------|---------|
| `analytics_events_pkey` | `id` | PRIMARY KEY | Unique identifier |
| `idx_analytics_event_name` | `event_name` | B-tree | Event type filter |
| `idx_analytics_created_at` | `created_at` | B-tree | Time range queries |
| `idx_analytics_session_id` | `session_id` | B-tree | Session funnel analysis |
| `idx_analytics_properties` | `properties` | GIN | JSONB property queries |

```sql
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "analytics_admin_read"
  ON analytics_events FOR SELECT
  USING (auth.jwt()->>'role' IN ('ADMIN', 'STAFF'));

CREATE POLICY "analytics_public_insert"
  ON analytics_events FOR INSERT
  WITH CHECK (true);  -- Public page tracking
```

---

### 2.9 blog_posts

SEO health articles with schema.org Article markup support.

```sql
CREATE TABLE blog_posts (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug             VARCHAR(100) NOT NULL UNIQUE,
  title            VARCHAR(200) NOT NULL,
  excerpt          TEXT NOT NULL,
  content          TEXT NOT NULL,
  author           VARCHAR(100) NOT NULL,
  publish_date     TIMESTAMPTZ NOT NULL,
  updated_date     TIMESTAMPTZ,
  featured_image   VARCHAR(500) NOT NULL,
  tags             TEXT[] NOT NULL DEFAULT '{}',
  meta_title       VARCHAR(60) NOT NULL,
  meta_description VARCHAR(160) NOT NULL,
  related_services TEXT[] NOT NULL DEFAULT '{}',
  status           blog_post_status NOT NULL DEFAULT 'DRAFT',
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT chk_blog_slug_format CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
);
```

| Index Name | Column(s) | Type | Purpose |
|-----------|-----------|------|---------|
| `blog_posts_pkey` | `id` | PRIMARY KEY | Unique identifier |
| `blog_posts_slug_key` | `slug` | UNIQUE | URL-friendly lookup |
| `idx_blog_status` | `status` | B-tree | Published filter |
| `idx_blog_publish_date` | `publish_date` | B-tree | Chronological listing |
| `idx_blog_status_publish` | `status, publish_date` | Composite | Published blog listing |
| `idx_blog_title_trgm` | `title` | GIN pg_trgm | Fuzzy title search |
| `idx_blog_tags` | `tags` | GIN | Tag-based filtering |

```sql
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "blog_public_read"
  ON blog_posts FOR SELECT
  USING (status = 'PUBLISHED');

CREATE POLICY "blog_admin_write"
  ON blog_posts FOR ALL
  USING (auth.jwt()->>'role' = 'ADMIN');
```

---

### 2.10 team_members

Doctor and nurse profiles for the About Us page.

```sql
CREATE TABLE team_members (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name           VARCHAR(100) NOT NULL,
  position       VARCHAR(100) NOT NULL,
  specialization VARCHAR(150),
  photo_url      VARCHAR(500) NOT NULL,
  bio            TEXT,
  sort_order     INTEGER NOT NULL DEFAULT 0,
  is_active      BOOLEAN NOT NULL DEFAULT true,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

| Index Name | Column(s) | Type | Purpose |
|-----------|-----------|------|---------|
| `team_members_pkey` | `id` | PRIMARY KEY | Unique identifier |
| `idx_team_sort_order` | `sort_order` | B-tree | Display ordering |

---

### 2.11 testimonials

Patient testimonials displayed on the landing page.

```sql
CREATE TABLE testimonials (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name   VARCHAR(100) NOT NULL,
  service_slug   VARCHAR(50) NOT NULL,
  text           TEXT NOT NULL,
  rating         SMALLINT NOT NULL DEFAULT 5,
  photo_url      VARCHAR(500),
  is_active      BOOLEAN NOT NULL DEFAULT true,
  sort_order     INTEGER NOT NULL DEFAULT 0,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT chk_testimonials_rating CHECK (rating BETWEEN 1 AND 5)
);
```

| Index Name | Column(s) | Type | Purpose |
|-----------|-----------|------|---------|
| `testimonials_pkey` | `id` | PRIMARY KEY | Unique identifier |
| `idx_testimonials_sort` | `sort_order` | B-tree | Display ordering |

---

### 2.12 clinic_photos

Clinic photo gallery for the About Us page.

```sql
CREATE TABLE clinic_photos (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  url          VARCHAR(500) NOT NULL,
  alt_text     VARCHAR(200) NOT NULL,
  category     VARCHAR(50) NOT NULL DEFAULT 'general',
  sort_order   INTEGER NOT NULL DEFAULT 0,
  is_active    BOOLEAN NOT NULL DEFAULT true,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

| Index Name | Column(s) | Type | Purpose |
|-----------|-----------|------|---------|
| `clinic_photos_pkey` | `id` | PRIMARY KEY | Unique identifier |
| `idx_clinic_photos_category` | `category` | B-tree | Gallery filtering |

---

## 3. Phase 2 Tables

These tables are added when user authentication, payments, and reviews are introduced.

---

### 3.1 users

Patient, staff, and admin accounts.

```sql
CREATE TABLE users (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name           VARCHAR(100) NOT NULL,
  email          CITEXT NOT NULL UNIQUE,
  password_hash  VARCHAR(255) NOT NULL,
  phone          VARCHAR(14) NOT NULL,
  role           user_role NOT NULL DEFAULT 'PATIENT',
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT chk_users_name CHECK (LENGTH(name) BETWEEN 2 AND 100),
  CONSTRAINT chk_users_phone CHECK (phone ~ '^\+?[0-9]{8,14}$')
);
```

| Index Name | Column(s) | Type | Purpose |
|-----------|-----------|------|---------|
| `users_pkey` | `id` | PRIMARY KEY | Unique identifier |
| `users_email_key` | `email` | UNIQUE | Login lookup |
| `idx_users_role` | `role` | B-tree | Admin user management |

```sql
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "users_own_read"
  ON users FOR SELECT
  USING (id = auth.uid());

CREATE POLICY "users_admin_read"
  ON users FOR SELECT
  USING (auth.jwt()->>'role' = 'ADMIN');

CREATE POLICY "users_own_update"
  ON users FOR UPDATE
  USING (id = auth.uid());
```

---

### 3.2 refresh_tokens

JWT refresh token storage (hashed).

```sql
CREATE TABLE refresh_tokens (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  token_hash  VARCHAR(255) NOT NULL,
  user_id     UUID NOT NULL,
  expires_at  TIMESTAMPTZ NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT fk_refresh_tokens_users
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

| Index Name | Column(s) | Type | Purpose |
|-----------|-----------|------|---------|
| `refresh_tokens_pkey` | `id` | PRIMARY KEY | Unique identifier |
| `idx_refresh_token_hash` | `token_hash` | B-tree | Token lookup |
| `idx_refresh_user_id` | `user_id` | B-tree | User token management |

---

### 3.3 payments

Payment records linked to bookings (Phase 2: payment gateway integration).

```sql
CREATE TABLE payments (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id         UUID NOT NULL,
  amount             INTEGER NOT NULL,
  status             payment_status NOT NULL DEFAULT 'PENDING',
  gateway_name       VARCHAR(50) NOT NULL,
  gateway_payment_id VARCHAR(255) UNIQUE,
  metadata           JSONB,
  paid_at            TIMESTAMPTZ,
  expires_at         TIMESTAMPTZ NOT NULL,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT fk_payments_bookings
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE RESTRICT,
  CONSTRAINT chk_payments_amount CHECK (amount > 0)
);
```

| Index Name | Column(s) | Type | Purpose |
|-----------|-----------|------|---------|
| `payments_pkey` | `id` | PRIMARY KEY | Unique identifier |
| `idx_payments_booking_id` | `booking_id` | B-tree | Booking payment lookup |
| `idx_payments_status` | `status` | B-tree | Payment status filter |
| `idx_payments_gateway_id` | `gateway_payment_id` | B-tree | Gateway webhook lookup |

---

### 3.4 reviews

Patient reviews linked to completed bookings. One review per booking per user.

```sql
CREATE TABLE reviews (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id  UUID NOT NULL,
  user_id     UUID NOT NULL,
  rating      SMALLINT NOT NULL,
  text        TEXT NOT NULL,
  status      review_status NOT NULL DEFAULT 'PENDING',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT fk_reviews_bookings
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE RESTRICT,
  CONSTRAINT fk_reviews_users
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT uq_reviews_booking_user UNIQUE (booking_id, user_id),
  CONSTRAINT chk_reviews_rating CHECK (rating BETWEEN 1 AND 5),
  CONSTRAINT chk_reviews_text_length CHECK (LENGTH(text) BETWEEN 10 AND 2000)
);
```

| Index Name | Column(s) | Type | Purpose |
|-----------|-----------|------|---------|
| `reviews_pkey` | `id` | PRIMARY KEY | Unique identifier |
| `uq_reviews_booking_user` | `booking_id, user_id` | UNIQUE | One review per booking |
| `idx_reviews_status` | `status` | B-tree | Admin moderation |
| `idx_reviews_user_id` | `user_id` | B-tree | User review history |

---

### 3.5 audit_logs

Immutable audit trail for critical operations.

```sql
CREATE TABLE audit_logs (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID,
  action      VARCHAR(50) NOT NULL,
  entity_type VARCHAR(50) NOT NULL,
  entity_id   UUID NOT NULL,
  old_data    JSONB,
  new_data    JSONB,
  ip_address  INET,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

| Index Name | Column(s) | Type | Purpose |
|-----------|-----------|------|---------|
| `audit_logs_pkey` | `id` | PRIMARY KEY | Unique identifier |
| `idx_audit_entity` | `entity_type, entity_id` | Composite | Entity audit trail |
| `idx_audit_user_id` | `user_id` | B-tree | User activity |
| `idx_audit_created_at` | `created_at` | B-tree | Time-range queries |
| `idx_audit_action` | `action` | B-tree | Action type filter |

```sql
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "audit_admin_read"
  ON audit_logs FOR SELECT
  USING (auth.jwt()->>'role' = 'ADMIN');

-- No UPDATE/DELETE policy — audit logs are IMMUTABLE
```

---

## 4. Auto-Updated At Trigger

Applied to all tables with `updated_at` columns.

```sql
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to all tables with updated_at:
CREATE TRIGGER trg_services_updated_at BEFORE UPDATE ON services FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_bookings_updated_at BEFORE UPDATE ON bookings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_blog_posts_updated_at BEFORE UPDATE ON blog_posts FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_payments_updated_at BEFORE UPDATE ON payments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_reviews_updated_at BEFORE UPDATE ON reviews FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_team_members_updated_at BEFORE UPDATE ON team_members FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_testimonials_updated_at BEFORE UPDATE ON testimonials FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

---

## 5. Summary Statistics

| Category | Count |
|----------|-------|
| Total tables | 17 |
| MVP tables | 12 |
| Phase 2 tables | 5 |
| Custom enum types | 6 |
| Extensions | 4 |
| Total indexes | 45+ |
| RLS-protected tables | 12 |
| Triggers | 8 |
| Foreign keys | 11 |
