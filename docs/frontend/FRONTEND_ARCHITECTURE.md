# Frontend Architecture — Klinik Care One Medisline Website

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0, Design System v1.0, UI Guidelines v1.0, Component Library v1.0, Routing v1.0
> **Status:** MVP Architecture

---

## 1. Tech Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Framework | Next.js (App Router) | 14+ | SSG, SEO, file-based routing |
| Language | TypeScript | 5+ | Type safety |
| Styling | Tailwind CSS | 3+ | Utility-first CSS |
| UI Primitives | shadcn/ui | latest | Accessible, customizable components |
| Icons | Lucide React | latest | Lightweight icon set |
| Animation | Framer Motion | 11+ | Scroll-triggered and layout animations |
| Forms | React Hook Form + Zod | latest | Form state + schema validation |
| Fonts | Google Fonts (Inter, Poppins) | — | Typography (Latin subset) |
| Deployment | Vercel | — | Hosting, CDN, SSL |
| Analytics | Google Analytics 4 | — | Traffic + custom event tracking |

---

## 2. Folder Structure

```
homecareclinik/
├── public/
│   ├── images/
│   │   ├── hero/                  # Hero banner images (WebP)
│   │   ├── team/                  # Team member portraits
│   │   ├── clinic/                # Clinic interior/exterior photos
│   │   ├── services/              # Service action photos
│   │   ├── blog/                  # Blog article featured images
│   │   └── legal/                 # Legal document scans
│   ├── icons/
│   │   └── whatsapp.svg           # WhatsApp logo SVG
│   ├── logo.svg                   # Clinic logo (light)
│   ├── logo-white.svg             # Clinic logo (dark/footer)
│   ├── og-default.jpg             # Default Open Graph image
│   └── favicon.ico
│
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Root layout (fonts, metadata, Navbar, Footer, FloatingWA)
│   │   ├── page.tsx               # / — Homepage
│   │   ├── not-found.tsx          # Custom 404
│   │   ├── globals.css            # CSS variables, design tokens, base styles
│   │   ├── sitemap.ts             # Auto-generated XML sitemap
│   │   ├── robots.ts              # Robots.txt configuration
│   │   │
│   │   ├── layanan/
│   │   │   └── [slug]/
│   │   │       └── page.tsx       # /layanan/home-care, etc.
│   │   │
│   │   ├── tentang-kami/
│   │   │   └── page.tsx           # /tentang-kami
│   │   │
│   │   ├── blog/
│   │   │   ├── page.tsx           # /blog — Article listing
│   │   │   └── [slug]/
│   │   │       └── page.tsx       # /blog/[article-slug]
│   │   │
│   │   ├── kontak/
│   │   │   └── page.tsx           # /kontak
│   │   │
│   │   └── booking/
│   │       └── page.tsx           # /booking (optional standalone)
│   │
│   ├── components/
│   │   ├── ui/                    # shadcn/ui primitives (DO NOT edit manually)
│   │   │   ├── button.tsx         # Extended with `whatsapp` variant
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── form.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── select.tsx
│   │   │   ├── textarea.tsx
│   │   │   ├── sheet.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── separator.tsx
│   │   │   └── skeleton.tsx
│   │   │
│   │   ├── layout/                # Structural layout components
│   │   │   ├── navbar.tsx         # CMP-003 — Sticky nav, scroll blur, mobile hamburger
│   │   │   ├── mobile-menu.tsx    # CMP-004 — Sheet-based slide-in menu
│   │   │   ├── footer.tsx         # CMP-005 — 4-col desktop, 1-col mobile
│   │   │   ├── container.tsx      # CMP-001 — Max-width wrapper
│   │   │   ├── section.tsx        # CMP-002 — Section spacing wrapper
│   │   │   └── breadcrumb.tsx     # CMP-017 — Breadcrumb navigation
│   │   │
│   │   ├── sections/              # Page-level section components
│   │   │   ├── hero.tsx           # CMP-006 — Hero banner with CTA
│   │   │   ├── statistics.tsx     # Statistics section (uses StatCounter)
│   │   │   ├── services-highlight.tsx  # Service cards grid on homepage
│   │   │   ├── usp-section.tsx    # USP pillars section
│   │   │   ├── testimonials.tsx   # Testimonial cards section
│   │   │   ├── cta-banner.tsx     # Full-width CTA banner
│   │   │   ├── about-preview.tsx  # About preview for homepage
│   │   │   ├── team-grid.tsx      # Team member grid
│   │   │   ├── gallery.tsx        # Clinic photo gallery
│   │   │   └── legal-documents.tsx # Legal document display
│   │   │
│   │   ├── features/              # Feature-specific interactive components
│   │   │   ├── booking-form.tsx   # CMP-008 — Dialog + React Hook Form + WA redirect
│   │   │   ├── floating-whatsapp.tsx # CMP-007 — Fixed WA button with pulse
│   │   │   ├── contact-form.tsx   # CMP-014 — Contact form with validation
│   │   │   ├── pricing-table.tsx  # CMP-009 — Responsive table/card pricing
│   │   │   ├── service-card.tsx   # CMP-010 — Service highlight card
│   │   │   ├── testimonial-card.tsx # CMP-011 — Testimonial card
│   │   │   ├── blog-card.tsx      # CMP-012 — Blog article card
│   │   │   ├── team-card.tsx      # CMP-013 — Team member card
│   │   │   └── article-cta.tsx    # CMP-018 — End-of-article CTA block
│   │   │
│   │   └── shared/                # Reusable utility components
│   │       ├── animated-section.tsx # CMP-015 — Framer Motion viewport wrapper
│   │       ├── stat-counter.tsx   # CMP-016 — Animated number counter
│   │       ├── icon-badge.tsx     # Icon in colored badge container
│   │       └── json-ld.tsx        # JSON-LD schema markup renderer
│   │
│   ├── lib/
│   │   ├── utils.ts               # cn() helper (clsx + tailwind-merge)
│   │   ├── constants.ts           # NAV_LINKS, FOOTER_LINKS, clinic info, WA number
│   │   ├── animations.ts          # Framer Motion variant presets
│   │   ├── validations.ts         # Zod schemas (booking, contact forms)
│   │   ├── whatsapp.ts            # WA URL generator + fallback logic
│   │   └── analytics.ts           # GA4 event helpers
│   │
│   ├── content/
│   │   ├── services/              # Service data files
│   │   │   ├── index.ts           # Aggregated services array
│   │   │   ├── home-care.ts
│   │   │   ├── hospital-care.ts
│   │   │   ├── emergency-caregiver.ts
│   │   │   ├── paket-khitan.ts
│   │   │   └── infus-vitamin.ts
│   │   │
│   │   └── blog/                  # Blog article content
│   │       ├── index.ts           # Blog post registry + helpers
│   │       ├── artikel-1.mdx      # Manfaat Home Care untuk Lansia
│   │       ├── artikel-2.mdx      # Panduan Paket Khitan Anak
│   │       ├── artikel-3.mdx      # Infus Vitamin: Jenis & Manfaat
│   │       ├── artikel-4.mdx      # Tips Memilih Perawat Home Care
│   │       └── artikel-5.mdx      # Emergency Caregiver: Kapan?
│   │
│   ├── hooks/
│   │   ├── use-scroll.ts          # Scroll position detection hook
│   │   └── use-whatsapp.ts        # WA open + fallback hook
│   │
│   └── types/
│       ├── service.ts             # Service data type definitions
│       ├── blog.ts                # Blog post type definitions
│       └── common.ts              # Shared types (NavItem, etc.)
│
├── tailwind.config.ts
├── tsconfig.json
├── next.config.mjs
├── components.json                # shadcn/ui configuration
├── postcss.config.mjs
├── package.json
└── .env.local                     # GA_MEASUREMENT_ID, etc.
```

### Folder Rules

| Folder | Rule |
|--------|------|
| `src/app/` | Only page-level code. No business logic. Compose from components. |
| `src/components/ui/` | shadcn/ui primitives only. Never import from `features/` or `sections/`. |
| `src/components/layout/` | Structural components. May import `ui/` only. |
| `src/components/sections/` | Page sections. May import `layout/`, `features/`, `shared/`, `ui/`. |
| `src/components/features/` | Feature-specific, interactive. May import `ui/`, `shared/`, `lib/`. |
| `src/components/shared/` | Reusable across any context. May import `ui/`, `lib/` only. |
| `src/lib/` | Pure functions, constants, utilities. Zero React imports. |
| `src/content/` | Static data. TypeScript objects or MDX. No React. |
| `src/hooks/` | Custom React hooks only. |
| `src/types/` | TypeScript type/interface definitions only. |

### Import Dependency Graph

```
app/ (pages)
├── components/sections/
│   ├── components/features/
│   │   ├── components/ui/
│   │   └── components/shared/
│   ├── components/layout/
│   │   └── components/ui/
│   └── components/shared/
├── lib/
└── content/

components/features/ → components/ui/, components/shared/, lib/
components/layout/   → components/ui/, lib/
components/shared/   → components/ui/, lib/
components/ui/       → lib/utils.ts (cn helper only)
```

**Rule:** Never create circular dependencies. Arrows point downward only.

---

## 3. Component Architecture

### 3.1 Component Classification

| Category | Folder | Responsibility | State | Example |
|----------|--------|---------------|-------|---------|
| **UI Primitive** | `components/ui/` | Atomic, unstyled building blocks | None | `Button`, `Input`, `Card` |
| **Layout** | `components/layout/` | Page structure, navigation, grid | Scroll state, menu open | `Navbar`, `Footer`, `Container` |
| **Section** | `components/sections/` | Full-width page sections | None (data from props) | `Hero`, `Statistics`, `TeamGrid` |
| **Feature** | `components/features/` | Interactive, domain-specific | Form state, modal open | `BookingForm`, `FloatingWhatsApp` |
| **Shared** | `components/shared/` | Cross-context reusable | Animation state | `AnimatedSection`, `StatCounter` |

### 3.2 Component Composition Tree

```
RootLayout (app/layout.tsx)
├── Navbar (layout)
│   ├── Logo (next/image)
│   ├── NavLinks (desktop, hidden < lg)
│   │   └── LayananDropdown → NavLink[]
│   ├── CTAButton → BookingForm trigger
│   └── MobileMenu (layout, Sheet)
│       ├── NavLinks (stacked, accordion for Layanan)
│       └── CTAButton (full-width)
│
├── {page content}
│
├── Footer (layout)
│   ├── ClinicInfo + Logo
│   ├── QuickLinks
│   ├── ServiceLinks
│   └── ContactInfo (tel:, wa.me, address, hours)
│
└── FloatingWhatsApp (features, fixed position, z-50)
```

### 3.3 Component Data Flow

```
content/ (static data)
    │
    ▼
app/page.tsx (Server Component)
    │ imports data, passes as props
    ▼
components/sections/* (Server Components where possible)
    │ passes props
    ▼
components/features/* (Client Components — "use client")
    │ manages local state
    ▼
components/ui/* (Server or Client as needed by shadcn)
```

### 3.4 Server vs Client Component Rules

| Component Type | Default | Override Condition |
|---------------|---------|-------------------|
| Page (`app/**/page.tsx`) | Server Component | — |
| Section (`components/sections/`) | Server Component | Add `"use client"` only if uses Framer Motion or hooks |
| Feature (`components/features/`) | Client Component (`"use client"`) | Always — these are interactive |
| Layout (`components/layout/`) | Client Component | `Navbar` needs scroll state; `Container`, `Section` can be Server |
| Shared (`components/shared/`) | Depends | `AnimatedSection` = Client; `IconBadge` = Server |
| UI Primitive (`components/ui/`) | Follows shadcn/ui default | — |

**Rule:** Keep the client boundary as small as possible. Prefer Server Components for data display. Only add `"use client"` when the component needs: `useState`, `useEffect`, `useRef`, event handlers, Framer Motion, or browser APIs.

### 3.5 Component Props Convention

```tsx
// Every component accepts `className` for external styling override
interface ComponentProps {
  // Domain-specific props
  title: string;
  description: string;
  // Optional override
  className?: string;
}

// Use cn() to merge internal + external classes
export function Component({ title, description, className }: ComponentProps) {
  return (
    <div className={cn("internal-classes", className)}>
      {title}
    </div>
  );
}
```

---

## 4. State Management Strategy

### 4.1 State Scope

This is a **static-first marketing website** with minimal interactivity. No global state library (Redux, Zustand) is needed.

| State Type | Tool | Scope | Examples |
|-----------|------|-------|---------|
| **Component-local** | `useState` | Single component | Modal open/close, accordion expand |
| **Form state** | React Hook Form | Form component | Booking form fields, contact form |
| **Scroll state** | Custom hook `useScroll` | Navbar only | Navbar background blur on scroll |
| **URL state** | Next.js `useSearchParams` | Page level | Pre-selected service in booking form |
| **Animation state** | Framer Motion | Component | Viewport enter, stagger children |

### 4.2 State Decision Matrix

| Scenario | Solution | Reason |
|----------|---------|--------|
| Booking form open/close | `useState` in parent + `Dialog` | Component-local, no sharing needed |
| Form field values | React Hook Form | Built-in validation, performance |
| Navbar scrolled state | `useScroll` hook in `Navbar` | Only Navbar needs this |
| Pre-fill service from CTA | URL search param or prop | Simple, no global store |
| WhatsApp click count | GA4 event (fire-and-forget) | No UI state needed |

### 4.3 Anti-Patterns (DO NOT)

- ❌ Do NOT install Redux, Zustand, Jotai, or any global state library
- ❌ Do NOT use React Context for theme/state (no theme toggle in MVP)
- ❌ Do NOT lift state higher than the component that owns it
- ❌ Do NOT use `useEffect` for data that can be computed during render

---

## 5. Data Fetching Strategy

### 5.1 Content Architecture

All content is **local static data** — no external API, no CMS, no database for MVP.

| Content Type | Source | Format | Import Method |
|-------------|--------|--------|---------------|
| Service data | `src/content/services/*.ts` | TypeScript objects | Direct `import` |
| Blog articles | `src/content/blog/*.mdx` | MDX files | `contentlayer` or manual import |
| Navigation links | `src/lib/constants.ts` | TypeScript `const` arrays | Direct `import` |
| Clinic info (NAP) | `src/lib/constants.ts` | TypeScript `const` object | Direct `import` |
| Testimonials | `src/content/testimonials.ts` | TypeScript array | Direct `import` |
| Team members | `src/content/team.ts` | TypeScript array | Direct `import` |

### 5.2 Service Data Schema

```tsx
// src/types/service.ts
export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: keyof typeof ICONS;  // Lucide icon name
  featuredImage: string;
  metaTitle: string;
  metaDescription: string;
  pricing: PricingItem[];
  scope: string[];
  howToOrder: string[];
  faq?: FAQItem[];
}

export interface PricingItem {
  name: string;
  description: string;
  price: string;
  popular?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}
```

### 5.3 Blog Data Schema

```tsx
// src/types/blog.ts
export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;          // MDX content or HTML
  author: string;
  publishDate: string;      // ISO date
  updatedDate?: string;
  featuredImage: string;
  tags: string[];
  metaTitle: string;
  metaDescription: string;
  relatedServices: string[]; // Service slugs for internal linking
}
```

### 5.4 Rendering Strategy per Route

| Route | Render Mode | Data Source | Caching |
|-------|------------|-------------|---------|
| `/` | SSG (build time) | `content/` imports | Static |
| `/layanan/[slug]` | SSG via `generateStaticParams` | `content/services/` | Static |
| `/tentang-kami` | SSG | `content/team.ts`, `content/testimonials.ts` | Static |
| `/blog` | SSG | `content/blog/` | Static |
| `/blog/[slug]` | SSG via `generateStaticParams` | `content/blog/` | Static |
| `/kontak` | SSG | `lib/constants.ts` | Static |
| `/booking` | CSR (client form) | `lib/constants.ts` | Static shell |

### 5.5 Static Generation Pattern

```tsx
// app/layanan/[slug]/page.tsx
import { services } from "@/content/services";
import type { Metadata } from "next";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const service = services.find((s) => s.slug === params.slug);
  return {
    title: service?.metaTitle,
    description: service?.metaDescription,
    openGraph: { title: service?.metaTitle, description: service?.metaDescription },
  };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
```

---

## 6. Routing Strategy

### 6.1 Route Table

| Route | File | Feature | Render | Auth |
|-------|------|---------|--------|------|
| `/` | `app/page.tsx` | F-001 | SSG | No |
| `/layanan/[slug]` | `app/layanan/[slug]/page.tsx` | F-001 | SSG | No |
| `/tentang-kami` | `app/tentang-kami/page.tsx` | F-003 | SSG | No |
| `/blog` | `app/blog/page.tsx` | F-004 | SSG | No |
| `/blog/[slug]` | `app/blog/[slug]/page.tsx` | F-004 | SSG | No |
| `/kontak` | `app/kontak/page.tsx` | F-005 | SSG | No |
| `/booking` | `app/booking/page.tsx` | F-002 | CSR | No |

### 6.2 Valid Route Parameters

**Service slugs (`/layanan/[slug]`):**

| Slug | Service |
|------|---------|
| `home-care` | Home Care |
| `hospital-care` | Hospital Care |
| `emergency-caregiver` | Emergency Caregiver |
| `paket-khitan` | Paket Khitan |
| `infus-vitamin` | Infus Vitamin |

**Blog slugs (`/blog/[slug]`):**

| Slug | Article |
|------|---------|
| `manfaat-home-care-lansia-bukittinggi` | Manfaat Home Care untuk Lansia |
| `panduan-paket-khitan-anak` | Panduan Paket Khitan Anak |
| `infus-vitamin-jenis-manfaat` | Infus Vitamin: Jenis & Manfaat |
| `tips-memilih-perawat-homecare` | Tips Memilih Perawat Home Care |
| `emergency-caregiver-kapan-dibutuhkan` | Emergency Caregiver: Kapan? |

### 6.3 URL Conventions

| Rule | Value |
|------|-------|
| Case | Lowercase kebab-case |
| Max depth | 3 levels (`/blog/[slug]`) |
| Trailing slash | None (Next.js default) |
| Language | Indonesian for content slugs |

### 6.4 Special Route Behaviors

| Route | Behavior |
|-------|----------|
| `/layanan` (no slug) | Redirect to `/` services section |
| `/*` (unknown) | Custom 404 (`app/not-found.tsx`) |
| `/booking` | Standalone form page (optional — modal preferred) |

### 6.5 SEO per Route

- **Every route** exports `metadata` (title, description, Open Graph, Twitter Card)
- **Dynamic routes** use `generateMetadata()` for per-page SEO
- **Homepage** includes `LocalBusiness` + `MedicalBusiness` JSON-LD schema
- **Blog articles** include `Article` JSON-LD schema
- **Sitemap** auto-generated at `app/sitemap.ts`
- **Robots** configured at `app/robots.ts`

---

## 7. Error Handling Strategy

### 7.1 Error Boundaries

| Scope | Implementation | Behavior |
|-------|---------------|----------|
| **404 — Page not found** | `app/not-found.tsx` | Custom 404 with heading, message, "Back to Home" CTA |
| **404 — Invalid slug** | `notFound()` in page component | Triggers `not-found.tsx` for unknown service/blog slugs |
| **Global error** | `app/error.tsx` | Catches rendering errors, shows retry button |
| **Loading states** | `app/loading.tsx` | Skeleton UI during route transitions (optional for SSG) |

### 7.2 404 Page Specification

```tsx
// app/not-found.tsx
// Centered layout with:
// - Large "404" text (text-primary/20)
// - "Halaman Tidak Ditemukan" heading
// - Description text
// - "Kembali ke Beranda" button → Link to "/"
// - Min height: 60vh
```

### 7.3 Error Handling Rules

| Scenario | Handling |
|----------|---------|
| Unknown service slug | `notFound()` → 404 page |
| Unknown blog slug | `notFound()` → 404 page |
| Form validation failure | Inline error messages via React Hook Form + Zod |
| WhatsApp not installed | Show copyable phone number fallback |
| Image load failure | `next/image` fallback + explicit `alt` text |
| JS runtime error | `error.tsx` catches, shows "Try Again" button |

### 7.4 Form Error Display Pattern

```tsx
// Every form field follows this pattern:
<div className="space-y-2">
  <Label htmlFor="field">Label <span className="text-destructive">*</span></Label>
  <Input id="field" aria-describedby="field-error" aria-invalid={!!error} />
  {error && (
    <p id="field-error" className="text-small text-destructive" role="alert">
      {error.message}
    </p>
  )}
</div>
```

---

## 8. Form Handling Strategy

### 8.1 Form Architecture

```
React Hook Form (state + submission)
    │
    ├── Zod schema (validation rules)
    │
    ├── shadcn/ui Form (accessible labels, error wiring)
    │
    └── onSubmit → WhatsApp URL generator → window.open()
```

### 8.2 Form Inventory

| Form | File | Fields | Submit Action |
|------|------|--------|---------------|
| **Booking Form** | `components/features/booking-form.tsx` | Service (select), Date (date), Name (text), Phone (tel) | Generate `wa.me` URL → `window.open()` |
| **Contact Form** | `components/features/contact-form.tsx` | Name (text), Email (email), Message (textarea) | `mailto:` redirect or API route |

### 8.3 Zod Validation Schemas

```tsx
// src/lib/validations.ts
import { z } from "zod";

export const bookingSchema = z.object({
  layanan: z.string().min(1, "Pilih layanan"),
  tanggal: z.string().min(1, "Pilih tanggal"),
  nama: z.string().min(2, "Nama minimal 2 karakter"),
  nomorHp: z.string().regex(/^08\d{8,12}$/, "Format nomor: 08xxxxxxxxx"),
});

export const contactSchema = z.object({
  nama: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Format email tidak valid"),
  pesan: z.string().min(10, "Pesan minimal 10 karakter"),
});

export type BookingFormData = z.infer<typeof bookingSchema>;
export type ContactFormData = z.infer<typeof contactSchema>;
```

### 8.4 WhatsApp URL Generator

```tsx
// src/lib/whatsapp.ts
const WA_BASE = "https://wa.me/62811666584";

export function generateBookingURL(data: BookingFormData): string {
  const message = `Halo Care One Medisline, saya ingin booking ${data.layanan} untuk tanggal ${data.tanggal}. Nama: ${data.nama}. Terima kasih.`;
  return `${WA_BASE}?text=${encodeURIComponent(message)}`;
}

export function generateEmergencyURL(): string {
  return `${WA_BASE}?text=${encodeURIComponent("Halo Care One Medisline, saya butuh emergency caregiver. Mohon info segera.")}`;
}

export function openWhatsApp(url: string): void {
  window.open(url, "_blank", "noopener,noreferrer");
}
```

### 8.5 Form UX Rules

| Rule | Implementation |
|------|---------------|
| Validation timing | On blur + on submit (not on every keystroke) |
| Error display | Inline below field, red text, `role="alert"` |
| Required indicator | Red asterisk `*` after label |
| Submit button | Disabled while submitting, loading spinner |
| Success state | Form closes + WhatsApp opens (booking) |
| Fallback | If WA doesn't open within 2s, show phone number |
| Pre-fill service | Accept `defaultService` prop from service page CTA |
| Touch targets | All inputs min 44px height |
| iOS zoom prevention | Font size ≥ 16px on all inputs |

---

## 9. Responsive Strategy

### 9.1 Mobile-First Approach

All base (un-prefixed) Tailwind classes target **mobile** (≤639px). Use `sm:`, `md:`, `lg:`, `xl:` to enhance for larger screens.

**Never** use `max-*` breakpoints. Always scale up.

### 9.2 Breakpoint Table

| Breakpoint | Min Width | Tailwind | Target |
|-----------|-----------|----------|--------|
| `xs` | 0px | _(default)_ | Small phones (320-359px) |
| `sm` | 640px | `sm:` | Large phones, phablets |
| `md` | 768px | `md:` | Tablets portrait |
| `lg` | 1024px | `lg:` | Tablets landscape, laptops |
| `xl` | 1280px | `xl:` | Desktops |
| `2xl` | 1536px | `2xl:` | Large desktops |

### 9.3 Layout Response Table

| Component | Mobile (< 640px) | Tablet (640-1024px) | Desktop (> 1024px) |
|-----------|-----------------|--------------------|--------------------|
| Navigation | Hamburger menu | Hamburger menu | Full horizontal nav |
| Service cards | 1 column | 2 columns | 3 columns |
| Team grid | 1 column | 2 columns | 3-4 columns |
| Blog cards | 1 column | 2 columns | 3 columns |
| Footer | 1 column (stacked) | 2 columns | 4 columns |
| Statistics | 2 columns | 3 columns | 4 columns |
| Pricing | Card stack | Table | Table |
| Contact page | Stacked | Stacked | 2 columns |
| Hero CTA | Stacked (vertical) | Side by side | Side by side |
| Floating WA | 48px, `bottom-4 right-4` | 56px, `bottom-6 right-6` | 56px, `bottom-6 right-6` |

### 9.4 Responsive Patterns

```tsx
// Container
"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"

// Section spacing
"py-10 sm:py-12 lg:py-16"

// Grid
"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"

// Show/hide
"hidden lg:flex"     /* Desktop only */
"lg:hidden"          /* Mobile/tablet only */

// Flex direction
"flex flex-col sm:flex-row gap-3 sm:gap-4"

// Button sizing
"w-full sm:w-auto"

// Typography (fluid with clamp)
"text-h1"  /* clamp(2rem, 4vw, 3rem) */
```

### 9.5 Touch Target Rules

| Element | Min Size |
|---------|----------|
| Buttons | 44×44px |
| Icon buttons | 44×44px |
| Form inputs | 44px height |
| Nav links (mobile) | 44px height |
| Standalone links | 44×44px hit area |

### 9.6 Image Responsive Rules

```tsx
<Image
  src={src}
  alt={alt}
  width={1280}
  height={720}
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
  className="w-full h-auto object-cover"
  priority={isAboveFold}
/>
```

- Always use `next/image` (never `<img>`)
- Always set explicit `width` and `height` (prevents CLS)
- `priority={true}` for LCP hero image only
- `loading="lazy"` for below-fold images
- Serve in **WebP** format, < 200KB per image

---

## 10. Accessibility Strategy (WCAG 2.1 AA)

### 10.1 Color Contrast

| Element | Min Ratio | Standard |
|---------|-----------|----------|
| Body text (14-16px) | 4.5:1 | WCAG 1.4.3 |
| Large text (≥18px bold, ≥24px) | 3:1 | WCAG 1.4.3 |
| UI components | 3:1 | WCAG 1.4.11 |
| Decorative | No requirement | — |

**Primary (#1B7A6B) on white = 4.6:1 — passes AA for body text.**
**Accent gold (#D4AF37) — decorative only, never for body text.**

### 10.2 Keyboard Navigation

| Element | Keys | Action |
|---------|------|--------|
| Links/Buttons | Enter, Space | Activate |
| Dropdown | Arrow keys | Navigate |
| Modal | Escape | Close |
| Focus order | Tab / Shift+Tab | Follows visual order |

**Global focus style:**
```css
*:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}
```

### 10.3 ARIA Requirements

| Component | ARIA |
|-----------|------|
| `<nav>` | `aria-label="Main navigation"` |
| Breadcrumb | `aria-label="Breadcrumb"`, `aria-current="page"` |
| Modal | `role="dialog"`, `aria-modal="true"`, `aria-labelledby` |
| Form errors | `role="alert"`, `aria-describedby` |
| Form fields | `aria-required="true"`, `aria-invalid` |
| Decorative icons | `aria-hidden="true"` |
| Icon-only buttons | `aria-label` describing the action |
| Floating WA | `aria-label="Chat dengan kami via WhatsApp"` |

### 10.4 Image Alt Text Rules

| Image Type | Alt Text | Example |
|-----------|----------|---------|
| Informative | Descriptive | `alt="Dr. Ahmad — Dokter Umum"` |
| Decorative | Empty | `alt=""` |
| Functional (link) | Action | `alt="Booking Home Care via WhatsApp"` |

### 10.5 Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Framer Motion respects this via `useReducedMotion()` hook — disable animations when active.

### 10.6 Accessibility Checklist

- [ ] All text passes 4.5:1 contrast ratio
- [ ] Every `<img>` has `alt` text
- [ ] Every interactive element has `aria-label` or visible text
- [ ] Full keyboard navigation (Tab, Enter, Escape, Arrows)
- [ ] Focus ring visible on all focusable elements
- [ ] Min font size 14px
- [ ] Min touch target 44×44px on mobile
- [ ] No information conveyed by color alone
- [ ] `prefers-reduced-motion` respected
- [ ] Heading hierarchy: one `<h1>` per page, no skipped levels
- [ ] Form labels linked via `htmlFor`/`id`
- [ ] Error messages use `role="alert"`

---

## 11. Animation Strategy

### 11.1 Framer Motion Presets

```tsx
// src/lib/animations.ts
export const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
};
```

### 11.2 Animation Usage

| Animation | Where | Trigger | Duration |
|-----------|-------|---------|----------|
| `fadeInUp` | Sections on scroll | `whileInView`, `once: true` | 500ms |
| `staggerContainer` | Card grids, lists | `whileInView`, `once: true` | 100ms stagger |
| `scaleIn` | Modal entrance | On mount | 300ms |
| Pulse ring | Floating WA button | CSS `animate-ping`, 5s delay | 2000ms |
| Counter | StatCounter numbers | `whileInView` | 1000ms |

### 11.3 Animation Rules

| Rule | Detail |
|------|--------|
| Trigger | `whileInView` with `viewport={{ once: true, margin: "-50px" }}` |
| Max duration | 500ms per element |
| Easing | `easeOut` |
| Reduced motion | Disable all animations when `prefers-reduced-motion: reduce` |
| Performance | Avoid animating `width`, `height`, `top`, `left` — use `opacity`, `transform` only |

---

## 12. Performance Strategy

### 12.1 Core Web Vitals Targets

| Metric | Target |
|--------|--------|
| LCP | < 2.5s |
| FCP | < 1.8s |
| TTI | < 3.8s |
| CLS | < 0.1 |
| Total page size | < 1MB |
| Mobile PageSpeed | > 90 |
| Desktop PageSpeed | > 95 |

### 12.2 Optimization Techniques

| Technique | Implementation |
|-----------|---------------|
| SSG | All pages statically generated at build time |
| Image optimization | `next/image`, WebP, explicit dimensions, lazy loading |
| Font optimization | Google Fonts with `display: "swap"`, Latin subset only |
| JS minimization | Code splitting via Next.js, dynamic imports for Framer Motion |
| CSS | Tailwind purges unused classes automatically |
| Bundle analysis | Use `@next/bundle-analyzer` to monitor |
| CDN | Vercel Edge Network (automatic) |
| Caching | Vercel immutable caching for static assets |

### 12.3 Font Loading Pattern

```tsx
// app/layout.tsx
import { Inter, Poppins } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});
```

---

## 13. Analytics Strategy

### 13.1 Event Tracking

| Event | Trigger | Properties |
|-------|---------|-----------|
| `wa_click` | Any WhatsApp button click | `source` (floating, cta, contact) |
| `booking_start` | Booking form opened | `service` (pre-selected service) |
| `booking_submit` | Booking form submitted | `service`, `date` |
| `phone_click` | Phone number tapped | `page` |
| `service_view` | Service detail page loaded | `service` |
| `blog_read` | Blog article page loaded | `slug` |

### 13.2 Analytics Helper

```tsx
// src/lib/analytics.ts
export function trackEvent(event: string, params?: Record<string, string>) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", event, params);
  }
}
```

---

## 14. Security Strategy

| Measure | Implementation |
|---------|---------------|
| HTTPS | Vercel auto SSL (Let's Encrypt) |
| CSP headers | `next.config.mjs` `headers()` function |
| HTTP → HTTPS | Vercel automatic redirect |
| Form validation | Client (Zod) + Server (API route if applicable) |
| External links | `rel="noopener noreferrer"` on all `target="_blank"` |
| Dependencies | `npm audit` — zero critical vulnerabilities |
| No secrets | Environment variables in `.env.local`, never in client code |

---

## 15. Configuration Files Reference

| File | Purpose |
|------|---------|
| `tailwind.config.ts` | Design tokens, colors, fonts, breakpoints, animations |
| `tsconfig.json` | TypeScript strict mode, path aliases (`@/*`) |
| `next.config.mjs` | Image domains, security headers, redirects |
| `components.json` | shadcn/ui component configuration |
| `postcss.config.mjs` | PostCSS + Tailwind plugin |
| `.env.local` | `NEXT_PUBLIC_GA_MEASUREMENT_ID` |

### Path Alias

```json
// tsconfig.json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### shadcn/ui Install Command

```bash
npx shadcn@latest add button card dialog form input label select textarea sheet badge separator skeleton
```

---

## 16. Cross-Reference Matrix

### Feature → Components → Routes

| Feature | Components | Routes | Tasks |
|---------|-----------|--------|-------|
| F-001 (Landing + Services) | `Hero`, `Statistics`, `ServicesHighlight`, `ServiceCard`, `PricingTable` | `/`, `/layanan/[slug]` | TASK-007, TASK-008 |
| F-002 (Booking WA) | `BookingForm` | All (modal) | TASK-009 |
| F-003 (About + Team) | `TeamGrid`, `TeamCard`, `Gallery`, `LegalDocuments` | `/tentang-kami` | TASK-011 |
| F-004 (Blog) | `BlogCard`, `ArticleCTA` | `/blog`, `/blog/[slug]` | TASK-012 |
| F-005 (Contact) | `ContactForm` | `/kontak` | TASK-013 |
| F-006 (Floating WA) | `FloatingWhatsApp` | All (global) | TASK-010 |

### User Flow → Components → Events

| User Flow | Key Components | Analytics Events |
|-----------|---------------|-----------------|
| UF-001 (Primary conversion) | `ServiceCard` → `BookingForm` → WA | `service_view` → `booking_start` → `booking_submit` → `wa_click` |
| UF-002 (Emergency) | `FloatingWhatsApp` → WA | `wa_click` |
| UF-003 (Trust building) | `TeamCard`, `Gallery`, `LegalDocuments` → `BookingForm` | `service_view` → `wa_click` |
| UF-004 (Service search) | `PricingTable` → `BookingForm` → WA | `service_view` → `booking_start` → `booking_submit` |
| UF-005 (Contact) | `ContactForm`, Google Maps, `tel:` | `phone_click`, `wa_click` |
| UF-006 (Blog SEO) | `BlogCard` → `ArticleCTA` → WA | `blog_read` → `service_view` → `booking_submit` |

---

## 17. AI Agent Quick Start Guide

### For implementing a new page:

1. Create `app/[route]/page.tsx` (Server Component)
2. Export `metadata` for SEO
3. Import data from `src/content/`
4. Compose from `components/sections/` and `components/features/`
5. Wrap sections in `<Section>` and `<AnimatedSection>` for consistent spacing + animation
6. Use `<Container>` for max-width content

### For implementing a new component:

1. Determine category: `ui/`, `layout/`, `sections/`, `features/`, or `shared/`
2. Accept `className` prop, use `cn()` for class merging
3. Follow design tokens from DESIGN_SYSTEM.md (colors, typography, spacing)
4. Add `"use client"` only if interactive (hooks, Framer Motion, event handlers)
5. Add ARIA attributes for accessibility
6. Test at 360px, 768px, 1280px

### For implementing a new form:

1. Define Zod schema in `src/lib/validations.ts`
2. Use React Hook Form with `zodResolver(schema)`
3. Use shadcn/ui `Form`, `Input`, `Label`, `Select` components
4. Show inline errors with `role="alert"`
5. All inputs min 44px height, ≥16px font (iOS zoom prevention)

### For adding SEO to a route:

1. Export `metadata` or `generateMetadata()` from page
2. Include: `title`, `description`, `openGraph`, `twitter`
3. Add JSON-LD schema via `<script type="application/ld+json">` or `JsonLd` component
4. Add breadcrumb navigation with `<nav aria-label="Breadcrumb">`
5. Ensure all images have descriptive `alt` text
