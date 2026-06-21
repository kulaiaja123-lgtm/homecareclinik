# Database Migrations — Klinik Care One Medisline

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** SCHEMA.md v1.0, RELATIONSHIPS.md v1.0
> **Tool:** Prisma Migrate (`npx prisma migrate dev`)
> **Status:** MVP + Phase 2 + Phase 3

---

## 1. Migration Naming Convention

```
YYYYMMDD_NNNN_description/
  migration.sql
```

**Example:** `20260619_0001_enable_extensions/migration.sql`

All migrations are stored in `prisma/migrations/` and are **idempotent** where possible.

---

## 2. MVP Migrations (Phase 1)

These 6 migrations set up the database for the initial website launch.

---

### Migration 0001: Enable Extensions

**File:** `20260619_0001_enable_extensions/migration.sql`
**Purpose:** Enable required PostgreSQL extensions.

```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
CREATE EXTENSION IF NOT EXISTS "citext";
```

**Verification:**
```sql
SELECT extname, extversion FROM pg_extension
WHERE extname IN ('uuid-ossp', 'pgcrypto', 'pg_trgm', 'citext');
-- Expected: 4 rows
```

---

### Migration 0002: Create Enum Types

**File:** `20260619_0002_create_enum_types/migration.sql`
**Purpose:** Define all custom enum types used across tables.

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

**Verification:**
```sql
SELECT t.typname, e.enumlabel
FROM pg_type t
JOIN pg_enum e ON t.oid = e.enumtypid
WHERE t.typname IN ('user_role', 'booking_status', 'payment_status', 'review_status', 'blog_post_status', 'analytics_event_name')
ORDER BY t.typname, e.enumsortorder;
```

---

### Migration 0003: Create Service Catalog Tables

**File:** `20260619_0003_create_service_catalog/migration.sql`
**Purpose:** Create the services table and its child tables (pricing, scope, order steps, FAQs).

```sql
-- Parent table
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

CREATE INDEX idx_services_sort_order ON services(sort_order);

-- Pricing items
CREATE TABLE pricing_items (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id  UUID NOT NULL,
  name        VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  price       INTEGER NOT NULL,
  popular     BOOLEAN NOT NULL DEFAULT false,
  sort_order  INTEGER NOT NULL DEFAULT 0,
  CONSTRAINT fk_pricing_services FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE,
  CONSTRAINT chk_pricing_price_positive CHECK (price >= 0)
);

CREATE INDEX idx_pricing_service_id ON pricing_items(service_id);

-- Scope items
CREATE TABLE service_scope_items (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id  UUID NOT NULL,
  text        VARCHAR(255) NOT NULL,
  sort_order  INTEGER NOT NULL DEFAULT 0,
  CONSTRAINT fk_scope_services FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
);

CREATE INDEX idx_scope_service_id ON service_scope_items(service_id);

-- Order steps
CREATE TABLE service_order_steps (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id  UUID NOT NULL,
  step        INTEGER NOT NULL,
  text        VARCHAR(255) NOT NULL,
  CONSTRAINT fk_order_steps_services FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE,
  CONSTRAINT uq_order_steps_service_step UNIQUE (service_id, step),
  CONSTRAINT chk_order_steps_positive CHECK (step > 0)
);

CREATE INDEX idx_order_steps_service_id ON service_order_steps(service_id);

-- FAQ items
CREATE TABLE service_faq_items (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id  UUID NOT NULL,
  question    VARCHAR(255) NOT NULL,
  answer      TEXT NOT NULL,
  sort_order  INTEGER NOT NULL DEFAULT 0,
  CONSTRAINT fk_faq_services FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
);

CREATE INDEX idx_faq_service_id ON service_faq_items(service_id);
```

**Verification:**
```sql
SELECT table_name FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_name IN ('services', 'pricing_items', 'service_scope_items', 'service_order_steps', 'service_faq_items')
ORDER BY table_name;
-- Expected: 5 rows
```

---

### Migration 0004: Create Content Tables

**File:** `20260619_0004_create_content_tables/migration.sql`
**Purpose:** Create blog_posts, team_members, testimonials, clinic_photos.

```sql
-- Blog posts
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

CREATE INDEX idx_blog_status ON blog_posts(status);
CREATE INDEX idx_blog_publish_date ON blog_posts(publish_date);
CREATE INDEX idx_blog_status_publish ON blog_posts(status, publish_date);
CREATE INDEX idx_blog_title_trgm ON blog_posts USING gin(title gin_trgm_ops);
CREATE INDEX idx_blog_tags ON blog_posts USING gin(tags);

-- Team members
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

CREATE INDEX idx_team_sort_order ON team_members(sort_order);

-- Testimonials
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

CREATE INDEX idx_testimonials_sort ON testimonials(sort_order);

-- Clinic photos
CREATE TABLE clinic_photos (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  url          VARCHAR(500) NOT NULL,
  alt_text     VARCHAR(200) NOT NULL,
  category     VARCHAR(50) NOT NULL DEFAULT 'general',
  sort_order   INTEGER NOT NULL DEFAULT 0,
  is_active    BOOLEAN NOT NULL DEFAULT true,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_clinic_photos_category ON clinic_photos(category);
```

**Verification:**
```sql
SELECT table_name FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_name IN ('blog_posts', 'team_members', 'testimonials', 'clinic_photos')
ORDER BY table_name;
-- Expected: 4 rows
```

---

### Migration 0005: Create Contact & Analytics Tables

**File:** `20260619_0005_create_contact_analytics/migration.sql`
**Purpose:** Create contact_submissions and analytics_events.

```sql
-- Contact submissions
CREATE TABLE contact_submissions (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          VARCHAR(100) NOT NULL,
  email         CITEXT NOT NULL,
  message       TEXT NOT NULL,
  message_hash  VARCHAR(64) NOT NULL,
  source        VARCHAR(50),
  is_read       BOOLEAN NOT NULL DEFAULT false,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT chk_contact_name CHECK (LENGTH(name) BETWEEN 2 AND 100),
  CONSTRAINT chk_contact_message CHECK (LENGTH(message) BETWEEN 10 AND 5000)
);

CREATE INDEX idx_contact_message_hash ON contact_submissions(message_hash);
CREATE INDEX idx_contact_created_at ON contact_submissions(created_at);
CREATE INDEX idx_contact_email_trgm ON contact_submissions USING gin(email gin_trgm_ops);

-- Analytics events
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

CREATE INDEX idx_analytics_event_name ON analytics_events(event_name);
CREATE INDEX idx_analytics_created_at ON analytics_events(created_at);
CREATE INDEX idx_analytics_session_id ON analytics_events(session_id);
CREATE INDEX idx_analytics_properties ON analytics_events USING gin(properties);
```

**Verification:**
```sql
SELECT table_name FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_name IN ('contact_submissions', 'analytics_events')
ORDER BY table_name;
-- Expected: 2 rows
```

---

### Migration 0006: Create Bookings Table (MVP)

**File:** `20260619_0006_create_bookings/migration.sql`
**Purpose:** Create the bookings table for MVP (no user FK yet).

```sql
CREATE TABLE bookings (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID,  -- NULL in MVP, FK added in Phase 2
  service_id          UUID NOT NULL,
  service_slug        VARCHAR(50) NOT NULL,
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

CREATE INDEX idx_bookings_service_id ON bookings(service_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_scheduled_date ON bookings(scheduled_date);
CREATE INDEX idx_bookings_status_date ON bookings(status, scheduled_date);
CREATE INDEX idx_bookings_created_at ON bookings(created_at);
CREATE INDEX idx_bookings_patient_phone_trgm ON bookings USING gin(patient_phone gin_trgm_ops);
```

**Verification:**
```sql
SELECT table_name, column_name, data_type
FROM information_schema.columns
WHERE table_name = 'bookings'
ORDER BY ordinal_position;
-- Expected: 17 columns
```

---

### Migration 0007: Create Triggers & RLS (MVP)

**File:** `20260619_0007_create_triggers_rls/migration.sql`
**Purpose:** Apply auto-updated_at triggers and RLS policies for MVP tables.

```sql
-- Auto-updated_at function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply triggers
CREATE TRIGGER trg_services_updated_at BEFORE UPDATE ON services FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_bookings_updated_at BEFORE UPDATE ON bookings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_blog_posts_updated_at BEFORE UPDATE ON blog_posts FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_team_members_updated_at BEFORE UPDATE ON team_members FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_testimonials_updated_at BEFORE UPDATE ON testimonials FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable RLS on MVP tables
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- Services RLS
CREATE POLICY "services_public_read" ON services FOR SELECT USING (is_active = true);

-- Bookings RLS
CREATE POLICY "bookings_public_insert" ON bookings FOR INSERT WITH CHECK (true);

-- Contact RLS
CREATE POLICY "contact_public_insert" ON contact_submissions FOR INSERT WITH CHECK (true);

-- Analytics RLS
CREATE POLICY "analytics_public_insert" ON analytics_events FOR INSERT WITH CHECK (true);

-- Blog RLS
CREATE POLICY "blog_public_read" ON blog_posts FOR SELECT USING (status = 'PUBLISHED');
```

**Verification:**
```sql
SELECT tablename, policyname
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;
```

---

## 3. Phase 2 Migrations

These migrations add user authentication, payments, reviews, and admin capabilities.

---

### Migration 0008: Create Users & Refresh Tokens

**File:** `YYYYMMDD_0008_create_users_auth/migration.sql`
**Purpose:** Add user authentication tables.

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

CREATE INDEX idx_users_role ON users(role);

CREATE TABLE refresh_tokens (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  token_hash  VARCHAR(255) NOT NULL,
  user_id     UUID NOT NULL,
  expires_at  TIMESTAMPTZ NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT fk_refresh_tokens_users FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX idx_refresh_token_hash ON refresh_tokens(token_hash);
CREATE INDEX idx_refresh_user_id ON refresh_tokens(user_id);

-- Add user FK to bookings
ALTER TABLE bookings ADD CONSTRAINT fk_bookings_users
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL;
CREATE INDEX idx_bookings_user_id ON bookings(user_id);

-- Users RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "users_own_read" ON users FOR SELECT USING (id = auth.uid());
CREATE POLICY "users_admin_read" ON users FOR SELECT USING (auth.jwt()->>'role' = 'ADMIN');
CREATE POLICY "users_own_update" ON users FOR UPDATE USING (id = auth.uid());

-- Refresh tokens RLS
ALTER TABLE refresh_tokens ENABLE ROW LEVEL SECURITY;
CREATE POLICY "refresh_tokens_own" ON refresh_tokens FOR ALL USING (user_id = auth.uid());

-- Update bookings RLS for Phase 2
DROP POLICY IF EXISTS "bookings_public_insert" ON bookings;
CREATE POLICY "bookings_own_read" ON bookings FOR SELECT
  USING (user_id = auth.uid() OR auth.jwt()->>'role' IN ('ADMIN', 'STAFF'));
CREATE POLICY "bookings_auth_insert" ON bookings FOR INSERT
  WITH CHECK (user_id = auth.uid() OR user_id IS NULL);
CREATE POLICY "bookings_admin_write" ON bookings FOR ALL
  USING (auth.jwt()->>'role' IN ('ADMIN', 'STAFF'));

-- Update other RLS for admin
CREATE POLICY "services_admin_write" ON services FOR ALL
  USING (auth.jwt()->>'role' = 'ADMIN');
CREATE POLICY "contact_admin_read" ON contact_submissions FOR SELECT
  USING (auth.jwt()->>'role' IN ('ADMIN', 'STAFF'));
CREATE POLICY "analytics_admin_read" ON analytics_events FOR SELECT
  USING (auth.jwt()->>'role' IN ('ADMIN', 'STAFF'));
CREATE POLICY "blog_admin_write" ON blog_posts FOR ALL
  USING (auth.jwt()->>'role' = 'ADMIN');

-- Triggers
CREATE TRIGGER trg_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

---

### Migration 0009: Create Payments Table

**File:** `YYYYMMDD_0009_create_payments/migration.sql`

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
  CONSTRAINT fk_payments_bookings FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE RESTRICT,
  CONSTRAINT chk_payments_amount CHECK (amount > 0)
);

CREATE INDEX idx_payments_booking_id ON payments(booking_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_payments_gateway_id ON payments(gateway_payment_id);

ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "payments_own_read" ON payments FOR SELECT
  USING (
    booking_id IN (SELECT id FROM bookings WHERE user_id = auth.uid())
    OR auth.jwt()->>'role' IN ('ADMIN', 'STAFF')
  );

CREATE TRIGGER trg_payments_updated_at BEFORE UPDATE ON payments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

---

### Migration 0010: Create Reviews Table

**File:** `YYYYMMDD_0010_create_reviews/migration.sql`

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
  CONSTRAINT fk_reviews_bookings FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE RESTRICT,
  CONSTRAINT fk_reviews_users FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT uq_reviews_booking_user UNIQUE (booking_id, user_id),
  CONSTRAINT chk_reviews_rating CHECK (rating BETWEEN 1 AND 5),
  CONSTRAINT chk_reviews_text_length CHECK (LENGTH(text) BETWEEN 10 AND 2000)
);

CREATE INDEX idx_reviews_status ON reviews(status);
CREATE INDEX idx_reviews_user_id ON reviews(user_id);

ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reviews_public_read" ON reviews FOR SELECT USING (status = 'APPROVED');
CREATE POLICY "reviews_own_insert" ON reviews FOR INSERT
  WITH CHECK (
    user_id = auth.uid()
    AND booking_id IN (SELECT id FROM bookings WHERE user_id = auth.uid() AND status = 'COMPLETED')
  );
CREATE POLICY "reviews_admin_write" ON reviews FOR ALL
  USING (auth.jwt()->>'role' = 'ADMIN');

CREATE TRIGGER trg_reviews_updated_at BEFORE UPDATE ON reviews FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

---

### Migration 0011: Create Audit Logs

**File:** `YYYYMMDD_0011_create_audit_logs/migration.sql`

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

CREATE INDEX idx_audit_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX idx_audit_user_id ON audit_logs(user_id);
CREATE INDEX idx_audit_created_at ON audit_logs(created_at);
CREATE INDEX idx_audit_action ON audit_logs(action);

ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "audit_admin_read" ON audit_logs FOR SELECT
  USING (auth.jwt()->>'role' = 'ADMIN');
-- No UPDATE/DELETE — audit logs are IMMUTABLE
```

---

### Migration 0012: Booking Status Audit Trigger

**File:** `YYYYMMDD_0012_booking_audit_trigger/migration.sql`
**Purpose:** Auto-log booking status changes to audit_logs.

```sql
CREATE OR REPLACE FUNCTION log_booking_status_change()
RETURNS TRIGGER AS $$
BEGIN
  IF (OLD.status IS DISTINCT FROM NEW.status) THEN
    INSERT INTO audit_logs (user_id, action, entity_type, entity_id, old_data, new_data)
    VALUES (
      NEW.user_id,
      'booking_status_change',
      'booking',
      NEW.id,
      jsonb_build_object('status', OLD.status),
      jsonb_build_object('status', NEW.status)
    );
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_booking_status_audit
  AFTER UPDATE ON bookings
  FOR EACH ROW
  EXECUTE FUNCTION log_booking_status_change();
```

---

## 4. Phase 3 Migrations

---

### Migration 0013: Analytics Events Monthly Partitioning

**File:** `YYYYMMDD_0013_analytics_partitioning/migration.sql`
**Purpose:** Convert analytics_events to a partitioned table by month for performance at scale.

```sql
-- Rename existing table
ALTER TABLE analytics_events RENAME TO analytics_events_archive;

-- Create partitioned table
CREATE TABLE analytics_events (
  id          UUID NOT NULL DEFAULT gen_random_uuid(),
  event_name  analytics_event_name NOT NULL,
  properties  JSONB NOT NULL DEFAULT '{}',
  session_id  VARCHAR(100),
  page_url    VARCHAR(2000),
  user_agent  TEXT,
  ip          INET,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (id, created_at)
) PARTITION BY RANGE (created_at);

-- Create initial partitions (current + next month)
CREATE TABLE analytics_events_y2026m06
  PARTITION OF analytics_events
  FOR VALUES FROM ('2026-06-01') TO ('2026-07-01');

CREATE TABLE analytics_events_y2026m07
  PARTITION OF analytics_events
  FOR VALUES FROM ('2026-07-01') TO ('2026-08-01');

-- Re-create indexes on partitioned table
CREATE INDEX idx_analytics_event_name ON analytics_events(event_name);
CREATE INDEX idx_analytics_session_id ON analytics_events(session_id);
CREATE INDEX idx_analytics_properties ON analytics_events USING gin(properties);

-- Re-enable RLS
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "analytics_admin_read" ON analytics_events FOR SELECT
  USING (auth.jwt()->>'role' IN ('ADMIN', 'STAFF'));
CREATE POLICY "analytics_public_insert" ON analytics_events FOR INSERT
  WITH CHECK (true);

-- Migrate data from archive
INSERT INTO analytics_events (id, event_name, properties, session_id, page_url, user_agent, ip, created_at)
SELECT id, event_name, properties, session_id, page_url, user_agent, ip, created_at
FROM analytics_events_archive;

-- Auto-create future partitions (run monthly via cron)
-- CREATE TABLE analytics_events_y2026m08 PARTITION OF analytics_events FOR VALUES FROM ('2026-08-01') TO ('2026-09-01');
```

> **Note:** Partition creation should be automated via `pg_cron` or a monthly CI job.

---

## 5. Rollback Procedures

Each migration should have a documented rollback. Prisma handles rollbacks automatically for `migrate dev`, but manual rollback SQL is documented for production:

| Migration | Rollback SQL |
|-----------|-------------|
| 0001 | `DROP EXTENSION IF EXISTS "citext"; DROP EXTENSION IF EXISTS "pg_trgm";` (pgcrypto/uuid-ossp may be needed by Supabase) |
| 0002 | `DROP TYPE IF EXISTS analytics_event_name, blog_post_status, review_status, payment_status, booking_status, user_role CASCADE;` |
| 0003 | `DROP TABLE IF EXISTS service_faq_items, service_order_steps, service_scope_items, pricing_items, services CASCADE;` |
| 0004 | `DROP TABLE IF EXISTS clinic_photos, testimonials, team_members, blog_posts CASCADE;` |
| 0005 | `DROP TABLE IF EXISTS analytics_events, contact_submissions CASCADE;` |
| 0006 | `DROP TABLE IF EXISTS bookings CASCADE;` |
| 0007 | `DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE; DROP POLICY IF EXISTS ... ON ...;` |
| 0008 | `DROP TABLE IF EXISTS refresh_tokens, users CASCADE; ALTER TABLE bookings DROP CONSTRAINT fk_bookings_users;` |
| 0009 | `DROP TABLE IF EXISTS payments CASCADE;` |
| 0010 | `DROP TABLE IF EXISTS reviews CASCADE;` |
| 0011 | `DROP TABLE IF EXISTS audit_logs CASCADE;` |
| 0012 | `DROP TRIGGER IF EXISTS trg_booking_status_audit ON bookings; DROP FUNCTION IF EXISTS log_booking_status_change();` |
| 0013 | `DROP TABLE analytics_events; ALTER TABLE analytics_events_archive RENAME TO analytics_events;` |

---

## 6. Migration Checklist

### Before Deploying

- [ ] All migrations run successfully on local PostgreSQL
- [ ] `npx prisma migrate dev` completes without errors
- [ ] Seed data inserts correctly after migrations
- [ ] RLS policies verified with `pg_policies` query
- [ ] Triggers verified with `pg_trigger` query
- [ ] Index existence verified with `pg_indexes` query
- [ ] Foreign key constraints verified by inserting/deleting test data

### Production Deployment

- [ ] Run `npx prisma migrate deploy` (not `dev`) on production
- [ ] Backup database before migration
- [ ] Verify RLS policies with `SET ROLE` test queries
- [ ] Run verification queries after each migration
- [ ] Monitor error logs during migration
- [ ] Update Supabase dashboard RLS policies if needed
