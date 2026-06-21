# AI_CONTEXT.md — Klinik Care One Medisline

## Project Summary

Website MVP for **Klinik Care One Medisline**, a home care clinic in Bukittinggi, Indonesia. The site serves as the clinic's digital presence — building trust, showcasing 5 core services, capturing local SEO traffic, and converting visitors into patients via WhatsApp booking.

- **Stakeholder:** Klinik Care One Medisline, Bukittinggi
- **Status:** MVP (Phase 1), 20–30 working days timeline
- **Primary conversion:** WhatsApp redirect to `+62811666584`
- **Language:** Bahasa Indonesia (user-facing), English (code/logs)
- **Timezone:** WIB (UTC+7) display, UTC storage
- **Currency:** Indonesian Rupiah (IDR), integer, `Rp` prefix, dot separators

---

## Core Features (MVP)

| ID | Feature | Route | Priority |
|----|---------|-------|----------|
| F-001 | Landing Page + 5 Service Detail Pages | `/`, `/layanan/[slug]` | P0 |
| F-002 | Booking via WhatsApp (form → `wa.me` redirect) | Modal + `/booking` | P0 |
| F-003 | About Us + Team + Legal Credentials | `/tentang-kami` | P0 |
| F-004 | Health Blog (3–5 SEO articles) | `/blog`, `/blog/[slug]` | P1 |
| F-005 | Contact Page (Maps, phone, form) | `/kontak` | P0 |
| F-006 | Floating WhatsApp Button (global) | All pages | P0 |

**Post-MVP (Phase 2+):** Auth, payments, booking calendar, reviews, chatbot, mobile app — all excluded from MVP scope. Do not implement without approval.

---

## Main Business Rules

### Global
- **BR-GL01:** All user-facing text in Bahasa Indonesia
- **BR-GL02:** Timestamps stored UTC, displayed WIB (UTC+7)
- **BR-GL03:** Currency in IDR, integer, displayed as `Rp 150.000`
- **BR-GL04:** Phone storage: `62811666584`, display: `0811 666 584`, input regex: `^08\d{8,12}$`
- **BR-GL05:** No PII in logs (hash names/phones), no PII in URLs, no client-side data storage

### Booking
- **BR-BK01:** Valid services: `home-care`, `hospital-care`, `emergency-caregiver`, `paket-khitan`, `infus-vitamin`
- **BR-BK01:** Date: `YYYY-MM-DD`, not past, ≤90 days from today (emergency allows same-day)
- **BR-BK02:** WA message template: `Halo Care One Medisline, saya ingin booking [LAYANAN] untuk tanggal [TANGGAL]. Nama: [NAMA]. Terima kasih.` — URL-encoded
- **BR-BK03:** Single WA target: `https://wa.me/62811666584` — no other numbers
- **BR-BK04:** Floating WA default message: `Halo Care One Medisline, saya butuh emergency caregiver. Mohon info segera.`
- **BR-BK05:** Rate limit: 10 requests / 15 min / IP

### Contact
- **BR-CT01:** `nama` 2–100 chars letters only, `email` valid RFC 5322, `pesan` 10–5000 chars
- **BR-CT02:** Rate limit: 5 / 15 min / IP
- **BR-CT03:** Admin email notification on submission (non-blocking on failure)
- **BR-CT04:** Reject duplicate `email` + `pesan` hash within 60 seconds → `409`

### Service Catalog
- **BR-SV01:** Only 5 valid slugs; unknown slugs → `404` via `notFound()`
- **BR-SV02:** Every service must have: slug, title, shortDescription, description, metaTitle, metaDescription, pricing[], scope[], howToOrder[]
- **BR-SV03:** Pricing always visible, format `Rp XXX.XXX`, never hidden behind interaction

### Blog
- **BR-BL01:** Lowercase kebab-case slugs matching registered articles; unknown → `404`
- **BR-BL02:** Articles 800–1500 words, must contain "Bukittinggi", CTA at end, Article JSON-LD schema
- **BR-BL03:** Listing in reverse chronological order

### Analytics
- **BR-AN01/02:** Valid events: `wa_click`, `booking_start`, `booking_submit`, `phone_click`, `service_view`, `blog_read` — all others rejected
- **BR-AN03:** Rate limit: 60 events / 1 min / IP
- **BR-AN04:** Batch support: max 10 events per request

---

## Design Principles

- **Mobile-first:** 70%+ traffic mobile. Base styles target ≤639px, scale up with `sm:`, `md:`, `lg:`
- **Accessibility-first:** WCAG 2.1 AA, 4.5:1 contrast, 44px touch targets, ARIA labels, keyboard nav, `prefers-reduced-motion` support
- **Brand colors:** Primary `#1B7A6B` (teal), Accent `#D4AF37` (gold, decorative only), WhatsApp `#25D366`
- **Typography:** Headings = Poppins, Body = Inter. Fluid `clamp()` sizing. One `<h1>` per page
- **Spacing:** 4px grid. Sections: `py-10` mobile → `py-16` desktop. Container: `max-w-7xl` (1280px)
- **Cards:** `rounded-xl`, `shadow-sm` → `shadow-md` + `translateY(-4px)` on hover
- **Animations:** Framer Motion `fadeInUp` on scroll (`whileInView`, `once: true`), max 500ms, `easeOut`
- **Images:** `next/image` only, WebP, explicit dimensions, lazy below fold, `priority` for LCP hero only

---

## Architecture Principles

### Frontend
- **Framework:** Next.js 14 App Router, TypeScript strict mode
- **Rendering:** SSG for all pages (`generateStaticParams`), no database in MVP
- **Styling:** Tailwind CSS utility-first, design tokens as CSS variables in `globals.css`
- **UI:** shadcn/ui primitives, extended with `whatsapp` button variant
- **Forms:** React Hook Form + Zod resolver, shared schemas in `lib/validations/`
- **State:** No global state library. Component-local `useState`, React Hook Form for forms
- **Content:** Static TypeScript objects in `src/content/`, MDX for blog articles
- **Deployment:** Vercel (Edge CDN + Serverless Functions)

### Backend (API Routes within Next.js)
- **Pattern:** Modular monolith — Controller → Service → Repository
- **MVP scope:** Contact form API, booking log, analytics events — no database
- **Phase 2:** PostgreSQL + Prisma ORM, JWT auth, payment integration
- **Validation:** Zod schemas shared between frontend and backend
- **Error handling:** `AppError` class hierarchy, standardized JSON responses, never expose internals
- **Logging:** Pino structured JSON, anonymized PII, request ID tracking
- **Rate limiting:** Per-IP counters (in-memory MVP, Upstash Redis Phase 2)

---

## Coding Standards

- **Path alias:** `@/*` → `./src/*`
- **Components:** Accept `className` prop, merge with `cn()` (clsx + tailwind-merge)
- **Server vs Client:** Default Server Components. `"use client"` only when hooks/events/Framer Motion needed
- **Naming:** kebab-case files, PascalCase components, camelCase variables
- **No circular imports:** Dependencies flow downward only (app → sections → features → ui → lib)
- **`components/ui/`:** shadcn/ui primitives only — never edit manually, never import from features
- **`lib/`:** Pure functions only, zero React imports
- **`content/`:** Static data only, TypeScript objects or MDX, no React
- **All external links:** `rel="noopener noreferrer"` on `target="_blank"`
- **Font loading:** `next/font/google` with `display: "swap"`, Latin subset only

---

## Folder Structure

```
homecareclinik/
├── public/                    # Static assets (images, icons, logo, favicon)
│   ├── images/{hero,team,clinic,services,blog,legal}/
│   └── icons/, logo.svg, og-default.jpg
├── src/
│   ├── app/                   # Next.js pages (Server Components by default)
│   │   ├── layout.tsx         # Root: fonts, metadata, Navbar, Footer, FloatingWA
│   │   ├── page.tsx           # Homepage
│   │   ├── not-found.tsx      # 404
│   │   ├── globals.css        # CSS variables, design tokens
│   │   ├── sitemap.ts, robots.ts
│   │   ├── layanan/[slug]/page.tsx
│   │   ├── tentang-kami/page.tsx
│   │   ├── blog/page.tsx, blog/[slug]/page.tsx
│   │   ├── kontak/page.tsx
│   │   ├── booking/page.tsx
│   │   └── api/               # API Route Handlers
│   │       ├── contact/route.ts
│   │       ├── booking/route.ts
│   │       └── analytics/events/route.ts
│   ├── components/
│   │   ├── ui/                # shadcn/ui primitives (button, card, dialog, form, input...)
│   │   ├── layout/           # navbar, footer, container, section, breadcrumb
│   │   ├── sections/         # hero, statistics, services-highlight, testimonials
│   │   ├── features/         # booking-form, floating-whatsapp, contact-form, pricing-table
│   │   └── shared/           # animated-section, stat-counter, json-ld
│   ├── lib/
│   │   ├── utils.ts           # cn() helper
│   │   ├── constants.ts       # WA number, nav links, clinic info
│   │   ├── animations.ts     # Framer Motion variants
│   │   ├── validations.ts    # Zod schemas (shared)
│   │   ├── whatsapp.ts       # WA URL generator
│   │   └── analytics.ts      # GA4 helpers
│   ├── content/
│   │   ├── services/          # Service data (home-care.ts, etc.)
│   │   └── blog/              # MDX articles
│   ├── hooks/                 # useScroll, useWhatsApp
│   └── types/                 # TypeScript interfaces
├── tailwind.config.ts
├── next.config.mjs            # Security headers, image domains, redirects
├── components.json            # shadcn/ui config
└── .env.local                 # NEXT_PUBLIC_GA_MEASUREMENT_ID
```

---

## Security Rules

1. **HTTPS only** — Vercel auto-SSL, HSTS header, HTTP→HTTPS redirect
2. **Security headers on all responses:** CSP, X-Frame-Options DENY, X-Content-Type-Options nosniff, Referrer-Policy, Permissions-Policy, COOP, CORP
3. **Never trust input** — Zod validation on client + server, all strings trimmed, emails lowercased, enums explicit
4. **Never use `dangerouslySetInnerHTML`** with user data. Blog via `react-markdown` + `rehype-sanitize`
5. **No raw SQL** — Prisma ORM only. Never `$queryRawUnsafe()` with user input
6. **Rate limit every endpoint** — Contact 5/15min, Booking 10/15min, Analytics 60/1min, GET 100/1min
7. **No secrets in client code** — env vars in `.env.local`, never committed
8. **PII anonymized in logs** — SHA-256 hash prefix for names/phones
9. **Error responses** — never expose stack traces, table names, or internal details. Log server-side only
10. **Dependencies** — `npm audit` before deploy, no `*` versions, lock files committed
11. **CSP allows:** `script-src 'self'` + Google Tag Manager/Analytics only. `frame-src` Google Maps only. `form-action 'self' https://wa.me`
12. **CSRF via:** SameSite=Strict cookies, JSON-only API, Origin validation middleware
13. **Google Maps iframe:** `sandbox="allow-scripts allow-same-origin"`, `loading="lazy"`
14. **Body size limit:** 1MB max for API request bodies

---

*Do not implement features outside this document without explicit approval. Reference full docs in `/docs/` for implementation details.*
