# Development Tasks — Klinik Care One Medisline Website MVP

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0 (19 Juni 2026)
> **Total Timeline:** 20-30 working days

---

## Tech Stack Reference

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |
| Icons | Lucide React |
| Animations | Framer Motion |
| Forms | React Hook Form + Zod |
| Deployment | Vercel |
| Analytics | Google Analytics 4 + Google Search Console |

---

## Phase 1: Discovery & Setup (Days 1-5)

### TASK-001: Project Initialization

| Attribute | Value |
|-----------|-------|
| **ID** | TASK-001 |
| **Feature** | — (Infrastructure) |
| **Phase** | Discovery & Setup |
| **Priority** | P0 |
| **Estimate** | 0.5 day |
| **Acceptance** | AC-X05 |

**Description:** Initialize Next.js 14 project with App Router and configure the base stack.

**Subtasks:**
- [ ] Create Next.js 14 project with App Router
- [ ] Install and configure Tailwind CSS
- [ ] Install shadcn/ui and configure base components
- [ ] Install Lucide React, Framer Motion
- [ ] Install React Hook Form + Zod
- [ ] Set up project folder structure (`/app`, `/components`, `/lib`, `/public`, `/content`)
- [ ] Configure ESLint and Prettier
- [ ] Initialize Git repository, push to GitHub
- [ ] Set up Vercel project for preview deployments

**Acceptance:**
- `npm run dev` starts without errors
- Vercel preview deployment is live
- Folder structure matches convention

---

### TASK-002: Design System & Theme Setup

| Attribute | Value |
|-----------|-------|
| **ID** | TASK-002 |
| **Feature** | — (Design System) |
| **Phase** | Discovery & Setup |
| **Priority** | P0 |
| **Estimate** | 1 day |
| **Acceptance** | AC-X05 |

**Description:** Implement the brand design system as Tailwind CSS configuration.

**Subtasks:**
- [ ] Configure Tailwind color palette:
  - Primary: `#1B7A6B` (Hijau Teal)
  - Secondary: `#FFFFFF`
  - Accent: `#D4AF37` (Gold)
  - Text Primary: `#1F2937`
  - Text Secondary: `#6B7280`
  - Background Alt: `#F0FDFA`
  - Success: `#10B981`
  - Error: `#EF4444`
- [ ] Configure Google Fonts: Inter + Poppins (Latin subset)
- [ ] Set up typography scale (H1: 48/32px, H2: 36/24px, H3: 24/18px, Body: 16/14px, Caption: 14/12px)
- [ ] Configure breakpoints (mobile: < 640px, tablet: 640-1024px, desktop: > 1024px)
- [ ] Set up border-radius tokens (rounded-lg: 8px, rounded-xl: 12px)
- [ ] Set up shadow tokens (shadow-sm, shadow-md)

**Acceptance:**
- `tailwind.config.ts` contains all design tokens
- Typography renders correctly in a test page

---

### TASK-003: Asset Collection & Preparation

| Attribute | Value |
|-----------|-------|
| **ID** | TASK-003 |
| **Feature** | F-001, F-003 |
| **Phase** | Discovery & Setup |
| **Priority** | P0 |
| **Estimate** | 3-5 days (parallel, client-dependent) |
| **Acceptance** | AC-001.5, AC-003.1, AC-003.2, AC-003.3 |

**Description:** Collect all required assets from the client.

**Subtasks:**
- [ ] Receive logo (SVG + PNG transparent)
- [ ] Receive team photos (3-5 doctors, 3-5 nurses, min 800x800px)
- [ ] Receive clinic interior photos (5-10, min 1200x800px)
- [ ] Receive service action photos (3-5, min 1200x800px, with patient consent)
- [ ] Receive legal document scans (3-5 files, legible)
- [ ] Receive patient testimonials (3-5, with name/initials)
- [ ] Receive service pricing document
- [ ] Receive service descriptions / copywriting
- [ ] Convert images to WebP format, optimize sizes
- [ ] Prepare stock photo backups (medical-themed) as fallback

**Acceptance:**
- All assets received, organized in `/public/images/`
- Images optimized (WebP, < 200KB per image)

---

## Phase 2: Design (Days 5-12)

### TASK-004: Wireframes

| Attribute | Value |
|-----------|-------|
| **ID** | TASK-004 |
| **Feature** | All |
| **Phase** | Design |
| **Priority** | P0 |
| **Estimate** | 2 days |

**Description:** Create low-fidelity wireframes for all pages.

**Subtasks:**
- [ ] Wireframe: Homepage (`/`)
- [ ] Wireframe: Service detail page (template for all 5)
- [ ] Wireframe: About Us (`/tentang-kami`)
- [ ] Wireframe: Blog listing (`/blog`)
- [ ] Wireframe: Blog article (`/blog/[slug]`)
- [ ] Wireframe: Contact (`/kontak`)
- [ ] Wireframe: Booking form modal
- [ ] Wireframe: Floating WA button states
- [ ] Review and approval with stakeholder

**Acceptance:**
- All wireframes approved by stakeholder

---

### TASK-005: UI Mockups

| Attribute | Value |
|-----------|-------|
| **ID** | TASK-005 |
| **Feature** | All |
| **Phase** | Design |
| **Priority** | P0 |
| **Estimate** | 3-5 days |

**Description:** Create high-fidelity UI mockups (Figma) for all pages, mobile and desktop.

**Subtasks:**
- [ ] UI mockup: Homepage (mobile + desktop)
- [ ] UI mockup: 5 service detail pages (mobile + desktop)
- [ ] UI mockup: About Us page (mobile + desktop)
- [ ] UI mockup: Blog listing + article (mobile + desktop)
- [ ] UI mockup: Contact page (mobile + desktop)
- [ ] UI mockup: Booking form modal
- [ ] UI mockup: Navigation (desktop sticky, mobile hamburger)
- [ ] UI mockup: Footer
- [ ] Create interactive prototype
- [ ] Review and approval with stakeholder

**Acceptance:**
- All mockups approved
- Interactive prototype demonstrates key flows

---

## Phase 3: Development (Days 12-26)

### TASK-006: Global Layout & Navigation

| Attribute | Value |
|-----------|-------|
| **ID** | TASK-006 |
| **Feature** | — (Infrastructure) |
| **Phase** | Development |
| **Priority** | P0 |
| **Estimate** | 1 day |
| **Acceptance** | AC-001.6, AC-X05 |
| **Depends On** | TASK-002, TASK-005 |

**Description:** Build the root layout, navigation bar, and footer used across all pages.

**Subtasks:**
- [ ] Create root layout (`app/layout.tsx`) with metadata defaults
- [ ] Build sticky navigation bar component (desktop: full links, mobile: hamburger menu)
- [ ] Build footer component (4-column desktop, 1-column mobile)
- [ ] Implement mobile menu open/close animation (Framer Motion)
- [ ] Add navigation scroll behavior (background blur on scroll)
- [ ] Configure Google Fonts loading (Inter + Poppins, Latin subset)

**Acceptance:**
- Navigation renders on all routes
- Mobile hamburger opens/closes correctly
- Footer displays all 4 columns on desktop

---

### TASK-007: Homepage (Landing Page)

| Attribute | Value |
|-----------|-------|
| **ID** | TASK-007 |
| **Feature** | F-001 |
| **Phase** | Development |
| **Priority** | P0 |
| **Estimate** | 2 days |
| **Acceptance** | AC-001.1, AC-001.2, AC-001.4, AC-001.5 |
| **Depends On** | TASK-006 |

**Description:** Build the homepage with all sections.

**Subtasks:**
- [ ] Hero section: full-width background gradient/image, tagline (H1 48/32px), CTA button
- [ ] Statistics section: animated counters (patients, years, doctors)
- [ ] Services highlight section: 5 cards with icons, titles, descriptions, links
- [ ] USP / "Why Choose Us" section: pillars with icons
- [ ] Testimonials section: 2-3 testimonial cards
- [ ] CTA booking section: full-width banner with booking CTA
- [ ] Add entrance animations (Framer Motion) for sections on scroll

**Acceptance:**
- All sections render correctly on mobile and desktop
- CTAs link to correct targets
- Animations are smooth (60fps)

---

### TASK-008: Service Detail Pages (5 Pages)

| Attribute | Value |
|-----------|-------|
| **ID** | TASK-008 |
| **Feature** | F-001 |
| **Phase** | Development |
| **Priority** | P0 |
| **Estimate** | 2 days |
| **Acceptance** | AC-001.2, AC-001.3 |
| **Depends On** | TASK-006 |

**Description:** Build the service detail page template and create 5 instances.

**Subtasks:**
- [ ] Create reusable service page component/template
- [ ] Build pricing table component (responsive)
- [ ] Create 5 service pages with content:
  - `/layanan/home-care`
  - `/layanan/hospital-care`
  - `/layanan/emergency-caregiver`
  - `/layanan/paket-khitan`
  - `/layanan/infus-vitamin`
- [ ] Add "Booking Sekarang" CTA on each page (links to booking form)
- [ ] Add breadcrumbs navigation
- [ ] Add related services section at bottom

**Acceptance:**
- All 5 pages accessible at correct routes
- Pricing tables render correctly on mobile
- Booking CTA opens booking form with service pre-selected

---

### TASK-009: Booking Form & WhatsApp Integration

| Attribute | Value |
|-----------|-------|
| **ID** | TASK-009 |
| **Feature** | F-002 |
| **Phase** | Development |
| **Priority** | P0 |
| **Estimate** | 1.5 days |
| **Acceptance** | AC-002.2, AC-002.3, AC-002.4, AC-002.5 |
| **Depends On** | TASK-006 |

**Description:** Build the booking form modal and WhatsApp redirect logic.

**Subtasks:**
- [ ] Create booking form component with React Hook Form + Zod validation
- [ ] Implement service dropdown (5 options)
- [ ] Implement date picker component
- [ ] Implement name and phone number inputs
- [ ] Build WhatsApp URL generator (encode template message)
- [ ] Implement `window.open()` for WA redirect
- [ ] Add fallback UI: display copyable phone number if WA doesn't open
- [ ] Support pre-filling service from URL parameter or prop
- [ ] Add form submission analytics event (`booking_submit`)

**Acceptance:**
- Form validates all fields
- Clicking submit opens WhatsApp with correct pre-filled message
- Fallback phone number displays if WA fails
- Service pre-fills when triggered from service page

---

### TASK-010: Floating WhatsApp Button

| Attribute | Value |
|-----------|-------|
| **ID** | TASK-010 |
| **Feature** | F-006 |
| **Phase** | Development |
| **Priority** | P0 |
| **Estimate** | 0.5 day |
| **Acceptance** | AC-002.1, AC-006.1, AC-006.2, AC-006.3 |
| **Depends On** | TASK-006 |

**Description:** Build the global floating WhatsApp button component.

**Subtasks:**
- [ ] Create floating button component (fixed position, bottom-right)
- [ ] Style: `#25D366` background, WhatsApp icon (SVG or Lucide)
- [ ] Add pulse animation (Framer Motion, every 5 seconds)
- [ ] Add hover tooltip: "Chat dengan kami"
- [ ] Link to `https://wa.me/62811666584` with default emergency message
- [ ] Add to root layout (renders on all pages)
- [ ] Add `wa_click` analytics event
- [ ] Ensure no overlap with footer on mobile

**Acceptance:**
- Button visible on all pages
- Pulse animation works
- Click opens WhatsApp with correct number
- Tooltip shows on hover (desktop)

---

### TASK-011: About Us & Team Page

| Attribute | Value |
|-----------|-------|
| **ID** | TASK-011 |
| **Feature** | F-003 |
| **Phase** | Development |
| **Priority** | P0 |
| **Estimate** | 1.5 days |
| **Acceptance** | AC-003.1, AC-003.2, AC-003.3, AC-003.4, AC-003.5 |
| **Depends On** | TASK-006, TASK-003 |

**Description:** Build the About Us page with team, gallery, and legal sections.

**Subtasks:**
- [ ] Clinic profile & history section
- [ ] Vision & mission section
- [ ] Team grid: photo cards with name, title, specialization
- [ ] Photo gallery component (grid or carousel)
- [ ] Legal documents section (image/scan display)
- [ ] Awards/partnerships section (conditional, if data available)
- [ ] Add scroll animations (Framer Motion)

**Acceptance:**
- Team section shows >= 3 members with photos
- Gallery shows >= 3 clinic photos
- Legal documents are displayed and legible
- Responsive on mobile and desktop

---

### TASK-012: Blog Listing & Article Pages

| Attribute | Value |
|-----------|-------|
| **ID** | TASK-012 |
| **Feature** | F-004 |
| **Phase** | Development |
| **Priority** | P1 |
| **Estimate** | 2 days |
| **Acceptance** | AC-004.1, AC-004.5, AC-004.6 |
| **Depends On** | TASK-006 |

**Description:** Build the blog system with listing page and article template.

**Subtasks:**
- [ ] Create blog listing page (`/blog`) - article cards, reverse chronological
- [ ] Create article template page (`/blog/[slug]`)
- [ ] Implement MDX or static content rendering for articles
- [ ] Add article metadata: title, author, date, featured image, tags
- [ ] Add `Article` schema markup (JSON-LD) per article
- [ ] Add CTA component at end of each article (link to booking/WA)
- [ ] Add related articles section
- [ ] Implement breadcrumb navigation
- [ ] Write/publish 3 MVP articles:
  1. "Manfaat Home Care untuk Lansia di Bukittinggi"
  2. "Panduan Lengkap Paket Khitan Anak: Persiapan & Perawatan"
  3. "Infus Vitamin: Jenis, Manfaat, dan Kapan Dibutuhkan"

**Acceptance:**
- Blog listing shows all articles
- Article pages render with correct formatting
- Schema markup validates (test with Google Rich Results Test)
- 3 articles published and accessible

---

### TASK-013: Contact & Location Page

| Attribute | Value |
|-----------|-------|
| **ID** | TASK-013 |
| **Feature** | F-005 |
| **Phase** | Development |
| **Priority** | P0 |
| **Estimate** | 1 day |
| **Acceptance** | AC-005.1, AC-005.2, AC-005.3, AC-005.4, AC-005.5 |
| **Depends On** | TASK-006 |

**Description:** Build the contact page with map, contact info, and form.

**Subtasks:**
- [ ] Embed Google Maps iframe (clinic location coordinates)
- [ ] Display full address
- [ ] Phone number with `tel:+62811666584` (click-to-call)
- [ ] WhatsApp link with `wa.me/62811666584` (click-to-chat)
- [ ] Email display (if available)
- [ ] Operating hours display
- [ ] Contact form: name, email, message (React Hook Form + Zod)
- [ ] Form submission: send to admin email or redirect to mailto
- [ ] Add `phone_click` analytics event

**Acceptance:**
- Google Maps loads and shows correct location
- Phone number dials on tap (mobile)
- WhatsApp link opens chat
- Contact form validates and submits

---

### TASK-014: SEO Implementation

| Attribute | Value |
|-----------|-------|
| **ID** | TASK-014 |
| **Feature** | F-004, — (Cross-cutting) |
| **Phase** | Development |
| **Priority** | P0 |
| **Estimate** | 1.5 days |
| **Acceptance** | AC-X02, AC-004.2, AC-004.3, AC-004.4 |
| **Depends On** | TASK-007, TASK-008, TASK-011, TASK-012, TASK-013 |

**Description:** Implement site-wide SEO metadata and structured data.

**Subtasks:**
- [ ] Set up default metadata in root layout (site name, description, OG defaults)
- [ ] Add unique meta title & description per page
- [ ] Add Open Graph and Twitter Card tags per page
- [ ] Implement `LocalBusiness` + `MedicalBusiness` schema on homepage (JSON-LD)
- [ ] Implement `Article` schema on blog articles (JSON-LD)
- [ ] Generate `sitemap.xml` (Next.js built-in or `next-sitemap`)
- [ ] Create `robots.txt` (allow all, disallow admin)
- [ ] Add canonical URLs to all pages
- [ ] Ensure all images have descriptive alt text
- [ ] Add breadcrumb schema markup

**Acceptance:**
- Meta tags render correctly (verify in browser DevTools)
- Sitemap accessible at `/sitemap.xml`
- Schema validates in Google Rich Results Test
- No missing alt text on any image

---

### TASK-015: Analytics Integration

| Attribute | Value |
|-----------|-------|
| **ID** | TASK-015 |
| **Feature** | — (Cross-cutting) |
| **Phase** | Development |
| **Priority** | P1 |
| **Estimate** | 0.5 day |
| **Acceptance** | AC-X06 |
| **Depends On** | TASK-009, TASK-010 |

**Description:** Integrate Google Analytics 4 and set up custom event tracking.

**Subtasks:**
- [ ] Install and configure Google Analytics 4 (`gtag.js` or `@next/third-parties`)
- [ ] Set up custom events:
  - `wa_click` — any WhatsApp button clicked
  - `booking_start` — booking form opened
  - `booking_submit` — booking form submitted
  - `phone_click` — phone number clicked
  - `service_view` — service detail page viewed
  - `blog_read` — blog article page viewed
- [ ] Set up Google Search Console verification
- [ ] Submit sitemap to Search Console

**Acceptance:**
- GA4 real-time report shows page views
- Custom events fire correctly (verify in GA4 DebugView)
- Search Console shows site as verified

---

## Phase 4: Testing & QA (Days 26-29)

### TASK-016: Responsive & Cross-Browser Testing

| Attribute | Value |
|-----------|-------|
| **ID** | TASK-016 |
| **Feature** | All |
| **Phase** | Testing |
| **Priority** | P0 |
| **Estimate** | 1 day |
| **Acceptance** | AC-X04, AC-X05 |
| **Depends On** | All development tasks |

**Subtasks:**
- [ ] Test all pages on mobile (360px, 375px, 414px)
- [ ] Test all pages on tablet (768px, 1024px)
- [ ] Test all pages on desktop (1280px, 1440px)
- [ ] Test on Chrome, Safari, Firefox, Edge
- [ ] Test WhatsApp redirect on Android and iOS
- [ ] Test click-to-call on mobile devices
- [ ] Test navigation hamburger menu on mobile
- [ ] Test floating WA button visibility on all pages
- [ ] Fix any layout breaks or overflow issues

**Acceptance:**
- No layout breaks at any breakpoint
- All CTAs work on Android and iOS

---

### TASK-017: Performance Optimization

| Attribute | Value |
|-----------|-------|
| **ID** | TASK-017 |
| **Feature** | — (Cross-cutting) |
| **Phase** | Testing |
| **Priority** | P0 |
| **Estimate** | 1 day |
| **Acceptance** | AC-X01 |
| **Depends On** | TASK-016 |

**Subtasks:**
- [ ] Run Lighthouse audit (mobile + desktop)
- [ ] Optimize images (WebP, proper sizing, lazy loading)
- [ ] Implement `next/image` for all images
- [ ] Minimize JavaScript bundle (code splitting, dynamic imports)
- [ ] Enable font subsetting (Latin only)
- [ ] Implement proper caching headers
- [ ] Fix any CLS issues (explicit image dimensions, font-display: swap)
- [ ] Target: LCP < 2.5s, FCP < 1.8s, CLS < 0.1, total size < 1MB

**Acceptance:**
- Mobile PageSpeed score > 90
- Desktop PageSpeed score > 95
- All Core Web Vitals in green

---

### TASK-018: SEO Audit

| Attribute | Value |
|-----------|-------|
| **ID** | TASK-018 |
| **Feature** | F-004 |
| **Phase** | Testing |
| **Priority** | P0 |
| **Estimate** | 0.5 day |
| **Acceptance** | AC-X02 |
| **Depends On** | TASK-014 |

**Subtasks:**
- [ ] Verify meta tags on all pages
- [ ] Verify schema markup (Rich Results Test)
- [ ] Verify sitemap.xml
- [ ] Verify robots.txt
- [ ] Check for broken links (internal + external)
- [ ] Verify canonical URLs
- [ ] Check heading hierarchy (H1 > H2 > H3)
- [ ] Verify alt text on all images
- [ ] Verify local SEO: NAP consistency across all pages

**Acceptance:**
- No broken links
- All schema validates
- NAP is consistent everywhere

---

### TASK-019: Security Review

| Attribute | Value |
|-----------|-------|
| **ID** | TASK-019 |
| **Feature** | — (Cross-cutting) |
| **Phase** | Testing |
| **Priority** | P1 |
| **Estimate** | 0.5 day |
| **Acceptance** | AC-X03 |
| **Depends On** | All development tasks |

**Subtasks:**
- [ ] Verify SSL/HTTPS is active
- [ ] Verify HTTP to HTTPS redirect
- [ ] Set Content Security Policy (CSP) headers
- [ ] Verify form validation (client + server side)
- [ ] Check for exposed sensitive data in client-side code
- [ ] Run `npm audit` and fix vulnerabilities
- [ ] Verify all external links use `rel="noopener noreferrer"`

**Acceptance:**
- HTTPS only (no HTTP access)
- CSP headers present
- `npm audit` shows 0 critical vulnerabilities

---

## Phase 5: Launch (Day 29-30)

### TASK-020: Deployment & Go-Live

| Attribute | Value |
|-----------|-------|
| **ID** | TASK-020 |
| **Feature** | — (Infrastructure) |
| **Phase** | Launch |
| **Priority** | P0 |
| **Estimate** | 1 day |
| **Depends On** | TASK-016, TASK-017, TASK-018, TASK-019 |

**Subtasks:**
- [ ] Connect domain to Vercel (DNS configuration)
- [ ] Verify SSL certificate is active (Let's Encrypt)
- [ ] Deploy production build
- [ ] Verify all pages load correctly on production URL
- [ ] Test WhatsApp integration on production
- [ ] Test booking form on production
- [ ] Submit sitemap to Google Search Console
- [ ] Request indexing for key pages
- [ ] Verify Google Analytics is tracking on production
- [ ] Set up Google Business Profile (or optimize existing)

**Acceptance:**
- Site live at production domain
- SSL active
- All features working on production
- Google Analytics receiving data

---

### TASK-021: Client Training & Handoff

| Attribute | Value |
|-----------|-------|
| **ID** | TASK-021 |
| **Feature** | — (Handoff) |
| **Phase** | Launch |
| **Priority** | P1 |
| **Estimate** | 0.5 day |
| **Depends On** | TASK-020 |

**Subtasks:**
- [ ] Train client admin on updating blog content
- [ ] Train client admin on updating service pricing
- [ ] Provide documentation for content updates
- [ ] Share Google Analytics access
- [ ] Share Google Search Console access
- [ ] Document WhatsApp number change process (if number changes)
- [ ] Provide emergency contact for post-launch support

**Acceptance:**
- Client can update blog content independently
- Client has access to all analytics tools
- Documentation delivered

---

## Phase 6: Post-Launch (Days 30-44)

### TASK-022: Monitoring & Bug Fixes

| Attribute | Value |
|-----------|-------|
| **ID** | TASK-022 |
| **Feature** | All |
| **Phase** | Post-Launch |
| **Priority** | P1 |
| **Estimate** | 14 days (ongoing) |
| **Depends On** | TASK-020 |

**Subtasks:**
- [ ] Monitor Google Analytics for issues
- [ ] Monitor Google Search Console for indexing errors
- [ ] Fix any reported bugs
- [ ] Weekly performance report to stakeholder
- [ ] Optimize based on real user data
- [ ] Monitor WhatsApp click-through rates
- [ ] A/B test CTA placements (if needed)

**Acceptance:**
- Weekly reports delivered
- Critical bugs fixed within 24 hours
- Performance metrics trending positively

---

## Task Summary & Timeline

| Phase | Tasks | Duration | Dependencies |
|-------|-------|----------|-------------|
| Discovery & Setup | TASK-001 to TASK-003 | Days 1-5 | None |
| Design | TASK-004 to TASK-005 | Days 5-12 | TASK-002, TASK-003 |
| Development | TASK-006 to TASK-015 | Days 12-26 | TASK-005 (design approved) |
| Testing & QA | TASK-016 to TASK-019 | Days 26-29 | All dev tasks complete |
| Launch | TASK-020 to TASK-021 | Days 29-30 | All QA passed |
| Post-Launch | TASK-022 | Days 30-44 | TASK-020 complete |

### Critical Path

```
TASK-001 → TASK-002 → TASK-004 → TASK-005 → TASK-006 → TASK-007 → TASK-008
→ TASK-009 → TASK-014 → TASK-016 → TASK-017 → TASK-020
```

### Parallelizable Tasks

| Group | Tasks | Notes |
|-------|-------|-------|
| Asset collection | TASK-003 | Runs parallel with TASK-001, TASK-002 |
| Dev (independent pages) | TASK-007, TASK-011, TASK-013 | Can be developed in parallel after TASK-006 |
| Dev (blog + SEO) | TASK-012, TASK-014 | Can run parallel with page development |
| Testing | TASK-016, TASK-018, TASK-019 | Can overlap |

---

## Task-to-Feature Traceability

| Task | Features | User Flows | Acceptance Criteria |
|------|----------|------------|-------------------|
| TASK-001 | — | — | AC-X05 |
| TASK-002 | — | — | AC-X05 |
| TASK-003 | F-001, F-003 | — | AC-001.5, AC-003.1-003.3 |
| TASK-004 | All | All | — |
| TASK-005 | All | All | — |
| TASK-006 | — | All | AC-001.6, AC-X05 |
| TASK-007 | F-001 | UF-001, UF-003 | AC-001.1, AC-001.2, AC-001.4, AC-001.5 |
| TASK-008 | F-001 | UF-001, UF-004 | AC-001.2, AC-001.3 |
| TASK-009 | F-002 | UF-001, UF-004 | AC-002.2-AC-002.5 |
| TASK-010 | F-006 | UF-002 | AC-002.1, AC-006.1-AC-006.3 |
| TASK-011 | F-003 | UF-003 | AC-003.1-AC-003.5 |
| TASK-012 | F-004 | UF-006 | AC-004.1, AC-004.5, AC-004.6 |
| TASK-013 | F-005 | UF-005 | AC-005.1-AC-005.5 |
| TASK-014 | F-004 | UF-006 | AC-X02, AC-004.2-AC-004.4 |
| TASK-015 | — | All | AC-X06 |
| TASK-016 | All | All | AC-X04, AC-X05 |
| TASK-017 | — | All | AC-X01 |
| TASK-018 | F-004 | UF-006 | AC-X02 |
| TASK-019 | — | All | AC-X03 |
| TASK-020 | — | All | — |
| TASK-021 | — | — | — |
| TASK-022 | All | All | — |
