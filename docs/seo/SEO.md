# SEO Specification — Klinik Care One Medisline Website

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0 (19 Juni 2026)
> **Status:** MVP Scope
> **Related:** FEATURES.md (F-001–F-006), SITE_MAP.md, USER_PERSONAS.md

---

## 1. SEO Strategy Overview

### 1.1 Objective

Capture organic local search traffic for health care and home care keywords in Bukittinggi, converting visitors into WhatsApp bookings.

### 1.2 SEO KPI Targets

| Metric | 3-Month Target | 6-Month Target |
|--------|----------------|----------------|
| Organic sessions/month | 500 | 1,500 |
| Click-to-WA rate (from organic) | >8% | >12% |
| Bounce rate (organic) | <60% | <50% |
| Keyword rankings (top 10) | 5 keywords | 15 keywords |
| Google Business Profile views/month | 300 | 800 |
| Indexed pages | 10+ | 20+ |

---

## 2. Keyword Strategy

### 2.1 Primary Keywords (High Intent, Local)

| ID | Keyword | Search Intent | Est. Volume | Target Page | Priority |
|----|---------|---------------|-------------|-------------|----------|
| KW-001 | home care Bukittinggi | Transactional | High | `/` | P0 |
| KW-002 | perawat home care Bukittinggi | Transactional | Medium | `/layanan/home-care` | P0 |
| KW-003 | klinik home care Bukittinggi | Transactional | Medium | `/` | P0 |
| KW-004 | emergency caregiver Bukittinggi | Transactional | Medium | `/layanan/emergency-caregiver` | P0 |
| KW-005 | paket khitan Bukittinggi | Transactional | Medium | `/layanan/paket-khitan` | P0 |

### 2.2 Secondary Keywords (Informational + Navigational)

| ID | Keyword | Search Intent | Est. Volume | Target Page | Priority |
|----|---------|---------------|-------------|-------------|----------|
| KW-006 | infus vitamin Bukittinggi | Transactional | Low–Medium | `/layanan/infus-vitamin` | P1 |
| KW-007 | hospital care Bukittinggi | Transactional | Low | `/layanan/hospital-care` | P1 |
| KW-008 | manfaat home care lansia | Informational | Medium | `/blog/manfaat-home-care-lansia-bukittinggi` | P1 |
| KW-009 | panduan khitan anak | Informational | Medium | `/blog/panduan-paket-khitan-anak` | P1 |
| KW-010 | infus vitamin jenis manfaat | Informational | Medium | `/blog/infus-vitamin-jenis-manfaat` | P1 |
| KW-011 | tips memilih perawat homecare | Informational | Low | `/blog/tips-memilih-perawat-homecare` | P1 |
| KW-012 | emergency caregiver kapan dibutuhkan | Informational | Low | `/blog/emergency-caregiver-kapan-dibutuhkan` | P1 |
| KW-013 | klinik Bukittinggi 24 jam | Navigational | Low | `/kontak` | P1 |
| KW-014 | caregiver mendadak Bukittinggi | Transactional | Low | `/layanan/emergency-caregiver` | P1 |
| KW-015 | khitan anak di rumah Bukittinggi | Transactional | Low | `/layanan/paket-khitan` | P1 |

### 2.3 Long-Tail Keywords (Content Cluster Support)

| ID | Keyword | Target Page |
|----|---------|-------------|
| KW-016 | biaya home care perawat di Bukittinggi | `/layanan/home-care` |
| KW-017 | harga paket khitan anak 2026 | `/layanan/paket-khitan` |
| KW-018 | perawat lansia di rumah Bukittinggi | `/layanan/home-care` |
| KW-019 | infus vitamin C ke rumah | `/layanan/infus-vitamin` |
| KW-020 | klinik kesehatan terdekat di Bukittinggi | `/kontak` |
| KW-021 | pendampingan pasien rawat inap | `/layanan/hospital-care` |
| KW-022 | jasa caregiver Sumatra Barat | `/` |

### 2.4 Keyword-to-Page Mapping Matrix

| Page | Primary KW | Secondary KWs | Long-Tail KWs |
|------|-----------|---------------|----------------|
| `/` | KW-001, KW-003 | KW-022 | — |
| `/layanan/home-care` | KW-002 | KW-016, KW-018 | KW-016, KW-018 |
| `/layanan/hospital-care` | KW-007 | KW-021 | KW-021 |
| `/layanan/emergency-caregiver` | KW-004 | KW-014 | KW-014 |
| `/layanan/paket-khitan` | KW-005 | KW-015, KW-017 | KW-015, KW-017 |
| `/layanan/infus-vitamin` | KW-006 | KW-019 | KW-019 |
| `/tentang-kami` | — | KW-003 | — |
| `/blog` | KW-008 | KW-009–KW-012 | — |
| `/kontak` | KW-013 | KW-020 | KW-020 |

---

## 3. URL Structure

### 3.1 URL Rules

| Rule | Specification |
|------|---------------|
| Format | Lowercase, kebab-case |
| Language | Bahasa Indonesia for local relevance |
| Depth | Max 2 levels (`/parent/child`) |
| Trailing slash | No trailing slash (Next.js default) |
| Canonical | Every page has `<link rel="canonical">` |

### 3.2 URL Map

| URL | Type | Feature |
|-----|------|---------|
| `/` | Static | F-001 |
| `/layanan/home-care` | Static | F-001 |
| `/layanan/hospital-care` | Static | F-001 |
| `/layanan/emergency-caregiver` | Static | F-001 |
| `/layanan/paket-khitan` | Static | F-001 |
| `/layanan/infus-vitamin` | Static | F-001 |
| `/tentang-kami` | Static | F-003 |
| `/blog` | Static (listing) | F-004 |
| `/blog/[slug]` | Dynamic (SSG) | F-004 |
| `/kontak` | Static | F-005 |
| `/booking` | Static (CSR) | F-002 |

### 3.3 Blog URL Slug Convention

| Article | Slug |
|---------|------|
| Manfaat Home Care Lansia | `/blog/manfaat-home-care-lansia-bukittinggi` |
| Panduan Paket Khitan | `/blog/panduan-paket-khitan-anak` |
| Infus Vitamin Jenis Manfaat | `/blog/infus-vitamin-jenis-manfaat` |
| Tips Memilih Perawat | `/blog/tips-memilih-perawat-homecare` |
| Emergency Caregiver | `/blog/emergency-caregiver-kapan-dibutuhkan` |

> Slugs include location keyword where natural for local SEO boost.

---

## 4. Technical SEO

### 4.1 Rendering Strategy

| Page | Render | Reason |
|------|--------|--------|
| `/` | SSG | Static content, max SEO crawlability |
| `/layanan/*` | SSG | Static service content |
| `/tentang-kami` | SSG | Static profile content |
| `/blog` | SSG | Static article listing |
| `/blog/[slug]` | SSG (ISR optional) | Static articles, revalidate if CMS added |
| `/kontak` | SSG | Static contact info |
| `/booking` | CSR | Interactive form, no SEO value needed |

### 4.2 Performance Budget

| Metric | Target | Implementation |
|--------|--------|----------------|
| LCP | < 2.5s | Optimize hero image (WebP, preload), font `display: swap` |
| FCP | < 1.8s | Inline critical CSS, defer non-critical JS |
| TTI | < 3.8s | Code splitting, lazy load below-fold components |
| CLS | < 0.1 | Explicit `width`/`height` on images, font size adjust |
| Total Page Size | < 1 MB | WebP images, tree-shaking, bundle analysis |
| Mobile PageSpeed | > 90 | Lighthouse audit per page |
| Desktop PageSpeed | > 95 | Lighthouse audit per page |

### 4.3 Image Optimization

| Rule | Detail |
|------|--------|
| Format | WebP (fallback JPEG) via `next/image` |
| Responsive | `srcset` with multiple sizes via `next/image` |
| Lazy loading | Native `loading="lazy"` (Next.js default for non-LCP images) |
| Alt text | Descriptive, includes keyword where natural |
| Dimensions | Explicit `width` and `height` attributes |
| Hero image | `priority` prop on `next/image` for LCP image |

### 4.4 Crawlability

| Item | Specification |
|------|---------------|
| `robots.txt` | Allow all crawlers; disallow `/booking`, `/api/*` |
| `sitemap.xml` | Auto-generated via `next-sitemap`, includes all SSG routes |
| Canonical URLs | `<link rel="canonical" href="...">` on every page |
| Hreflang | Not required (single language: id) |
| Internal links | Minimum 2 contextual links per page |
| Breadcrumbs | Implement on `/layanan/*` and `/blog/*` pages |
| 404 page | Custom 404 with navigation links back to main pages |

### 4.5 robots.txt

```txt
User-agent: *
Allow: /
Disallow: /booking
Disallow: /api/

Sitemap: https://klinikcareone.com/sitemap.xml
```

### 4.6 Core Web Vitals Implementation

| Vital | Technique |
|-------|-----------|
| LCP | Preload hero image, use `next/image` with `priority`, server-render above-fold content |
| FID / INP | Minimize main thread JS, defer Framer Motion until interaction |
| CLS | Reserve space for images/fonts, avoid dynamic content injection above fold |

### 4.7 Mobile SEO

| Requirement | Implementation |
|-------------|----------------|
| Mobile-first | Tailwind responsive classes, mobile breakpoint first |
| Tap targets | Minimum 44x44px for all interactive elements |
| Font size | Minimum 14px body, 16px button text |
| Viewport | `<meta name="viewport" content="width=device-width, initial-scale=1">` |
| No horizontal scroll | Fluid layouts, `overflow-x: hidden` |

---

## 5. On-Page SEO

### 5.1 Heading Hierarchy Rules

| Level | Usage | Example |
|-------|-------|---------|
| `h1` | One per page, contains primary keyword | `h1: Layanan Home Care Bukittinggi` |
| `h2` | Section headings, include secondary keywords | `h2: Mengapa Memilih Home Care Kami` |
| `h3` | Sub-sections, supporting keywords | `h3: Harga Home Care di Bukittinggi` |
| `h4`–`h6` | Structural only, no keyword requirement | — |

### 5.2 Heading Map per Page

| Page | H1 | H2 (Key Sections) |
|------|----|--------------------|
| `/` | Klinik Care One Medisline — Home Care Profesional di Bukittinggi | Layanan Kami, Mengapa Memilih Kami, Testimoni Pasien |
| `/layanan/home-care` | Layanan Home Care Bukittinggi — Perawat Profesional ke Rumah Anda | Jadwal & Harga, Cara Pemesanan, Scope Layanan |
| `/layanan/hospital-care` | Hospital Care Bukittinggi — Pendampingan Pasien Rawat Inap | Scope Layanan, Harga, Cara Booking |
| `/layanan/emergency-caregiver` | Emergency Caregiver 24 Jam Bukittinggi — Respons Cepat & Mendadak | Layanan Emergency, Cara Booking, Kontak 24 Jam |
| `/layanan/paket-khitan` | Paket Khitan Anak Bukittinggi — Harga Transparan & Profesional | Paket & Harga, Dokumentasi, Persiapan, Jadwal |
| `/layanan/infus-vitamin` | Infus Vitamin Bukittinggi — Vitamin C, B-Complex & Lainnya | Jenis Vitamin, Manfaat, Harga, Durasi |
| `/tentang-kami` | Tentang Klinik Care One Medisline Bukittinggi | Sejarah, Visi & Misi, Tim Kami, Legalitas |
| `/blog/[slug]` | [Article Title with Keyword] | [Structured by article content] |
| `/kontak` | Kontak & Lokasi Klinik Care One Medisline | Alamat, Nomor Telepon, Jam Operasional |

### 5.3 Content SEO Rules

| Rule | Specification |
|------|---------------|
| Keyword density | 1–2% for primary keyword |
| First 100 words | Primary keyword must appear in first paragraph |
| Keyword in H1 | Required |
| Keyword in URL | Required for service & blog pages |
| Keyword in title tag | Required, near beginning |
| Keyword in meta description | Required |
| Keyword in image alt | At least 1 image per page with keyword in alt |
| Internal links | Min 2 contextual links per page |
| External links | Only authoritative medical sources in blog articles |
| Content uniqueness | Each page must have unique, non-duplicated content |

### 5.4 Internal Linking Strategy

```text
                        ┌──────────┐
                        │    /     │ (Home — highest authority)
                        └────┬─────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
        ┌─────▼─────┐ ┌─────▼─────┐ ┌─────▼─────┐
        │ /layanan/* │ │ /tentang  │ │  /kontak  │
        │  (5 pages) │ │   -kami   │ │           │
        └─────┬──────┘ └───────────┘ └───────────┘
              │
              │ (contextual links)
              │
        ┌─────▼─────┐
        │   /blog   │
        │  /blog/*  │
        └────────────┘
```

**Link Rules:**

| From | To | Link Type | Anchor Text |
|------|-----|-----------|-------------|
| `/` | Each `/layanan/*` | Navigation + contextual | Service name |
| `/layanan/*` | `/` | Breadcrumb | "Beranda" |
| `/layanan/*` | Other `/layanan/*` | Related services | Service name + keyword |
| `/layanan/*` | `/booking` or WA | CTA | "Booking Sekarang" |
| `/blog/*` | Related `/layanan/*` | Contextual CTA | Keyword-rich anchor |
| `/blog/*` | Other `/blog/*` | Related articles | Article title |
| `/blog` | Each `/blog/[slug]` | Listing | Article title |
| `/tentang-kami` | `/layanan/*` | Contextual | Service name |
| All pages | `/kontak` | Footer | "Kontak" |
| All pages | `/` | Footer + logo | "Care One Medisline" |

### 5.5 Breadcrumb Implementation

**Pages with breadcrumbs:** `/layanan/*`, `/blog/*`, `/tentang-kami`, `/kontak`

| Page | Breadcrumb |
|------|-----------|
| `/layanan/home-care` | Beranda > Layanan > Home Care |
| `/blog/manfaat-home-care-lansia-bukittinggi` | Beranda > Blog > Manfaat Home Care Lansia |
| `/tentang-kami` | Beranda > Tentang Kami |
| `/kontak` | Beranda > Kontak |

**Implementation:** JSON-LD BreadcrumbList schema + visible breadcrumb UI component.

---

## 6. Local SEO

### 6.1 NAP Consistency (Name, Address, Phone)

Must be identical across all digital touchpoints:

| Field | Value |
|-------|-------|
| Name | Klinik Care One Medisline |
| Address | Jalan Moh. Syafei Stasiun, Tarok Dipo, Kecamatan Guguk Panjang, Bukittinggi, Sumatera Barat |
| Phone | +62811666584 |
| Website | https://klinikcareone.com |

### 6.2 Google Business Profile

| Action | Status |
|--------|--------|
| Claim/create GBP listing | Required before launch |
| Verify via postcard/phone | Required |
| Complete all fields (hours, services, description) | Required |
| Upload 10+ photos (clinic, team, services) | Required |
| Enable messaging | Recommended |
| Post weekly updates | Post-launch ongoing |

### 6.3 Local Citations

| Platform | Priority |
|----------|----------|
| Google Business Profile | P0 |
| Google Maps | P0 |
| Halodoc | P1 |
| Alodokter | P1 |
| Facebook Business Page | P1 |
| Instagram Business | P1 |

---

## 7. Monitoring & Tools

| Tool | Purpose |
|------|---------|
| Google Search Console | Indexing status, search performance, keyword rankings |
| Google Analytics 4 | Traffic, behavior, conversion events |
| Google PageSpeed Insights | Core Web Vitals audit |
| Screaming Frog (optional) | Technical SEO crawl audit |

### 7.1 GA4 Custom Events for SEO

| Event Name | Trigger | Purpose |
|------------|---------|---------|
| `organic_landing` | Session from organic search | Track SEO traffic |
| `wa_click` | WhatsApp button clicked | Primary conversion |
| `booking_start` | Form opened | Funnel tracking |
| `booking_submit` | Form submitted | Conversion tracking |
| `phone_click` | Phone number clicked | Conversion tracking |
| `service_view` | Service page viewed | Content engagement |
| `blog_read` | Blog article scrolled >75% | Content engagement |

---

## 8. SEO Checklist (Pre-Launch)

- [ ] All pages have unique `<title>` (50–60 chars)
- [ ] All pages have unique `<meta name="description">` (150–160 chars)
- [ ] All pages have `<link rel="canonical">`
- [ ] Open Graph tags on all pages
- [ ] Twitter Card tags on all pages
- [ ] Schema markup (JSON-LD) on all pages
- [ ] `sitemap.xml` auto-generated and submitted
- [ ] `robots.txt` configured
- [ ] All images have `alt` text
- [ ] All images use `next/image` with WebP
- [ ] Heading hierarchy (h1 → h2 → h3) correct on all pages
- [ ] Internal links present on all pages (min 2 per page)
- [ ] Breadcrumbs on service & blog pages
- [ ] Mobile-friendly test passed on all pages
- [ ] PageSpeed > 90 (mobile) on all pages
- [ ] Google Search Console verified
- [ ] Google Analytics 4 installed
- [ ] Google Business Profile claimed & optimized
- [ ] `hreflang` not needed (single language)
- [ ] No broken links (404 audit)
