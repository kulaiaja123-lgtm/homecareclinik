# Component Library — Klinik Care One Medisline Website

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0, Design System v1.0, UI Guidelines v1.0
> **Stack:** Next.js 14 + shadcn/ui + Tailwind CSS + Framer Motion + Lucide React

---

## Architecture Overview

### Folder Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx                # Root layout (nav, footer, WA button)
│   ├── page.tsx                  # Homepage
│   ├── layanan/
│   │   └── [slug]/page.tsx       # Service detail pages
│   ├── tentang-kami/page.tsx     # About us
│   ├── blog/
│   │   ├── page.tsx              # Blog listing
│   │   └── [slug]/page.tsx       # Blog article
│   ├── kontak/page.tsx           # Contact
│   └── booking/page.tsx          # Booking (optional standalone)
│
├── components/
│   ├── ui/                       # shadcn/ui primitives
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── form.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── select.tsx
│   │   ├── textarea.tsx
│   │   ├── sheet.tsx
│   │   ├── badge.tsx
│   │   ├── separator.tsx
│   │   └── skeleton.tsx
│   │
│   ├── layout/                   # Layout components
│   │   ├── navbar.tsx
│   │   ├── mobile-menu.tsx
│   │   ├── footer.tsx
│   │   ├── container.tsx
│   │   ├── section.tsx
│   │   └── breadcrumb.tsx
│   │
│   ├── sections/                 # Homepage / page sections
│   │   ├── hero.tsx
│   │   ├── statistics.tsx
│   │   ├── services-highlight.tsx
│   │   ├── usp-section.tsx
│   │   ├── testimonials.tsx
│   │   ├── cta-banner.tsx
│   │   ├── about-preview.tsx
│   │   ├── team-grid.tsx
│   │   ├── gallery.tsx
│   │   └── legal-documents.tsx
│   │
│   ├── features/                 # Feature-specific components
│   │   ├── booking-form.tsx
│   │   ├── floating-whatsapp.tsx
│   │   ├── contact-form.tsx
│   │   ├── pricing-table.tsx
│   │   ├── service-card.tsx
│   │   ├── testimonial-card.tsx
│   │   ├── blog-card.tsx
│   │   ├── team-card.tsx
│   │   └── article-cta.tsx
│   │
│   └── shared/                   # Shared/reusable components
│       ├── animated-section.tsx
│       ├── stat-counter.tsx
│       ├── icon-badge.tsx
│       └── seo-head.tsx
│
├── lib/
│   ├── utils.ts                  # cn() helper, formatters
│   ├── animations.ts             # Framer Motion variants
│   ├── constants.ts              # WA number, clinic info, etc.
│   ├── validations.ts            # Zod schemas
│   └── whatsapp.ts               # WA URL generator
│
└── content/                      # Static content (blog MDX, services data)
    ├── services/
    └── blog/
```

---

## shadcn/ui Components to Install

```bash
npx shadcn@latest add button card dialog form input label select textarea sheet badge separator skeleton
```

| Component | shadcn Source | Customization |
|-----------|---------------|---------------|
| `Button` | shadcn/ui | Add `whatsapp` variant |
| `Card` | shadcn/ui | Default, extend with hover effects |
| `Dialog` | shadcn/ui | Used for booking modal |
| `Form` | shadcn/ui | Wraps React Hook Form |
| `Input` | shadcn/ui | Default |
| `Label` | shadcn/ui | Default |
| `Select` | shadcn/ui | Service dropdown |
| `Textarea` | shadcn/ui | Contact form |
| `Sheet` | shadcn/ui | Mobile menu |
| `Badge` | shadcn/ui | Tags, status indicators |
| `Separator` | shadcn/ui | Section dividers |
| `Skeleton` | shadcn/ui | Loading states |

---

## Custom Component Specifications

### CMP-001: Container

| Attribute | Value |
|-----------|-------|
| **File** | `components/layout/container.tsx` |
| **Purpose** | Standard page container with max-width and padding |
| **Props** | `children`, `className?`, `narrow?` (max-w-3xl) |

```tsx
interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  narrow?: boolean;
}

export function Container({ children, className, narrow }: ContainerProps) {
  return (
    <div className={cn(
      "mx-auto w-full px-4 sm:px-6 lg:px-8",
      narrow ? "max-w-3xl" : "max-w-7xl",
      className
    )}>
      {children}
    </div>
  );
}
```

---

### CMP-002: Section

| Attribute | Value |
|-----------|-------|
| **File** | `components/layout/section.tsx` |
| **Purpose** | Standard section wrapper with consistent spacing |
| **Props** | `children`, `className?`, `alt?` (alt background), `id?` |

```tsx
interface SectionProps {
  children: React.ReactNode;
  className?: string;
  alt?: boolean;
  id?: string;
}

export function Section({ children, className, alt, id }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-10 sm:py-12 lg:py-16",
        alt ? "bg-background-alt" : "bg-background",
        className
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}
```

---

### CMP-003: Navbar

| Attribute | Value |
|-----------|-------|
| **File** | `components/layout/navbar.tsx` |
| **Feature** | TASK-006, AC-001.6 |
| **Behavior** | Sticky top, blur on scroll, hamburger on mobile |
| **Dependencies** | `Sheet` (mobile menu), Lucide `Menu`, `X` |

**Desktop Structure:**
```
[Logo]     Home | Layanan ▾ | Tentang Kami | Blog | Kontakt     [Booking CTA]
```

**Mobile Structure:**
```
[Logo]                                          [Menu]
```

**Scroll Behavior:**
- At top: `bg-background/100`, no border
- On scroll (> 10px): `bg-background/80 backdrop-blur-md border-b border-border`
- Transition: `transition-all duration-200`

**Implementation Notes:**
- Use `useEffect` + `scroll` event listener for scroll state
- Nav links: array of `{ label, href, children? }` for dropdown support
- Dropdown for "Layanan" uses CSS `group-hover` + `focus-within`
- Mobile menu uses shadcn `Sheet` component (slide from right)
- Active route highlighted with `text-primary font-semibold`

---

### CMP-004: MobileMenu

| Attribute | Value |
|-----------|-------|
| **File** | `components/layout/mobile-menu.tsx` |
| **Feature** | TASK-006 |
| **Component** | shadcn `Sheet` |
| **Animation** | Framer Motion slide-in from right |

**Structure:**
```
[Sheet Content — full height, max-w-sm]
├── [X Close button]
├── [Nav Links — stacked]
│   ├── Home
│   ├── Layanan (accordion expand)
│   │   ├── Home Care
│   │   ├── Hospital Care
│   │   ├── Emergency Caregiver
│   │   ├── Paket Khitan
│   │   └── Infus Vitamin
│   ├── Tentang Kami
│   ├── Blog
│   └── Kontak
└── [Booking Sekarang — full-width primary button]
```

---

### CMP-005: Footer

| Attribute | Value |
|-----------|-------|
| **File** | `components/layout/footer.tsx` |
| **Feature** | AC-001.6 |
| **Layout** | 4 columns desktop, 1 column mobile |

**Structure:**
```tsx
<footer className="bg-foreground text-background" role="contentinfo">
  <Container>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-10 lg:py-16">
      {/* Column 1: Clinic Info */}
      <div>
        <Image src="/logo-white.svg" alt="Care One Medisline" />
        <p>Tagline...</p>
        <SocialLinks />
      </div>

      {/* Column 2: Quick Links */}
      <div>
        <h3>Quick Links</h3>
        <ul>Home, Tentang Kami, Blog, Kontak, Booking</ul>
      </div>

      {/* Column 3: Services */}
      <div>
        <h3>Layanan</h3>
        <ul>All 5 services with links</ul>
      </div>

      {/* Column 4: Contact */}
      <div>
        <h3>Kontak</h3>
        <address>Address, phone (tel:), WA (wa.me), email, hours</address>
      </div>
    </div>

    {/* Copyright bar */}
    <Separator />
    <p className="py-6 text-center text-small">
      © 2026 Klinik Care One Medisline. All rights reserved.
    </p>
  </Container>
</footer>
```

**Responsive:**
- Mobile: `grid-cols-1`, all stacked
- Tablet: `grid-cols-2`, side by side
- Desktop: `grid-cols-4`, full layout
- Footer color: `bg-foreground` (dark) with `text-background` (light text) — inverted theme

---

### CMP-006: Hero

| Attribute | Value |
|-----------|-------|
| **File** | `components/sections/hero.tsx` |
| **Feature** | F-001, AC-001.1 |
| **Layout** | Full-width, centered content |

```tsx
<section className="relative bg-gradient-to-br from-primary to-primary/80 py-16 lg:py-24 overflow-hidden">
  {/* Optional: background image with overlay */}
  <div className="absolute inset-0 bg-[url('/hero-bg.jpg')] bg-cover bg-center opacity-20" />

  <Container className="relative z-10 text-center">
    <motion.h1
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
      className="font-heading text-h1 font-bold text-primary-foreground"
    >
      Tagline Here
    </motion.h1>

    <motion.p variants={fadeInUp} className="mt-4 text-body text-primary-foreground/80 max-w-2xl mx-auto">
      Subtitle description
    </motion.p>

    <motion.div variants={fadeInUp} className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
      <Button size="lg" variant="secondary">Konsultasi Gratis Sekarang</Button>
      <Button size="lg" variant="ghost" className="text-primary-foreground border-primary-foreground/30">
        Lihat Layanan
      </Button>
    </motion.div>
  </Container>
</section>
```

---

### CMP-007: FloatingWhatsApp (F-006)

| Attribute | Value |
|-----------|-------|
| **ID** | CMP-007 |
| **File** | `components/features/floating-whatsapp.tsx` |
| **Feature** | F-006, AC-002.1, AC-006.1-AC-006.3, TASK-010 |
| **Position** | `fixed bottom-6 right-6 z-fab` |

```tsx
"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat dengan kami via WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center
                 rounded-full bg-whatsapp text-white shadow-lg
                 hover:bg-whatsapp-hover hover:scale-110
                 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
                 transition-colors duration-200"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: "spring" }}
      whileTap={{ scale: 0.95 }}
    >
      <MessageCircle className="size-6" aria-hidden="true" />

      {/* Pulse ring animation — every 5 seconds */}
      <span className="absolute inset-0 rounded-full bg-whatsapp animate-[ping_2s_ease-in-out_infinite]"
            style={{ animationDelay: "5s", animationDuration: "2s" }} />

      {/* Tooltip — desktop only */}
      <span className="absolute right-full mr-3 whitespace-nowrap rounded-md bg-foreground
                       px-2.5 py-1.5 text-small text-background opacity-0
                       group-hover:opacity-100 transition-opacity hidden lg:block pointer-events-none">
        Chat dengan kami
      </span>
    </motion.a>
  );
}
```

---

### CMP-008: BookingForm (F-002)

| Attribute | Value |
|-----------|-------|
| **ID** | CMP-008 |
| **File** | `components/features/booking-form.tsx` |
| **Feature** | F-002, AC-002.2-AC-002.5, TASK-009 |
| **Wrapper** | shadcn `Dialog` |

**Props:**
```tsx
interface BookingFormProps {
  defaultService?: string;
  trigger?: React.ReactNode;
}
```

**Form Fields:**
| Field | Component | Zod Schema |
|-------|-----------|------------|
| Layanan | `Select` | `z.string().min(1, "Pilih layanan")` |
| Tanggal | `Input type="date"` | `z.string().min(1, "Pilih tanggal")` |
| Nama | `Input type="text"` | `z.string().min(2, "Nama minimal 2 karakter")` |
| Nomor HP | `Input type="tel"` | `z.string().regex(/^08\d{8,12}$/, "Format: 08xxx")` |

**Submit Logic:**
```tsx
function onSubmit(data: BookingFormData) {
  const message = `Halo Care One Medisline, saya ingin booking ${data.layanan} untuk tanggal ${data.tanggal}. Nama: ${data.nama}. Terima kasih.`;
  const url = `https://wa.me/62811666584?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}
```

---

### CMP-009: PricingTable

| Attribute | Value |
|-----------|-------|
| **ID** | CMP-009 |
| **File** | `components/features/pricing-table.tsx` |
| **Feature** | F-001, AC-001.3 |

**Props:**
```tsx
interface PricingTableProps {
  items: {
    name: string;
    description: string;
    price: string;
    popular?: boolean;
  }[];
}
```

**Behavior:** Table on desktop (`sm:`+), card stack on mobile. See UI_GUIDELINES.md Section 4.3.

---

### CMP-010: ServiceCard

| Attribute | Value |
|-----------|-------|
| **ID** | CMP-010 |
| **File** | `components/features/service-card.tsx` |
| **Feature** | F-001, AC-001.2 |

See UI_GUIDELINES.md Section 7.1 for implementation.

**Props:**
```tsx
interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
}
```

---

### CMP-011: TestimonialCard

| Attribute | Value |
|-----------|-------|
| **ID** | CMP-011 |
| **File** | `components/features/testimonial-card.tsx` |
| **Feature** | F-001, AC-001.5 |

See UI_GUIDELINES.md Section 7.2 for implementation.

**Props:**
```tsx
interface TestimonialCardProps {
  quote: string;
  name: string;
  role?: string;
  photo?: string;
}
```

---

### CMP-012: BlogCard

| Attribute | Value |
|-----------|-------|
| **ID** | CMP-012 |
| **File** | `components/features/blog-card.tsx` |
| **Feature** | F-004, AC-004.6 |

See UI_GUIDELINES.md Section 7.3 for implementation.

**Props:**
```tsx
interface BlogCardProps {
  title: string;
  excerpt: string;
  date: string;
  featuredImage: string;
  slug: string;
}
```

---

### CMP-013: TeamCard

| Attribute | Value |
|-----------|-------|
| **ID** | CMP-013 |
| **File** | `components/features/team-card.tsx` |
| **Feature** | F-003, AC-003.1 |

```tsx
<Card className="rounded-xl shadow-sm border border-border bg-card overflow-hidden text-center
                 hover:shadow-md transition-shadow duration-300">
  <div className="aspect-square overflow-hidden">
    <Image src={photo} alt={name} width={400} height={400}
           className="object-cover w-full h-full" />
  </div>
  <CardContent className="p-4">
    <h3 className="font-heading text-h4 font-semibold text-foreground">{name}</h3>
    <p className="text-small text-primary font-medium">{title}</p>
    {specialization && (
      <p className="text-small text-muted-foreground mt-1">{specialization}</p>
    )}
  </CardContent>
</Card>
```

---

### CMP-014: ContactForm

| Attribute | Value |
|-----------|-------|
| **ID** | CMP-014 |
| **File** | `components/features/contact-form.tsx` |
| **Feature** | F-005, AC-005.5 |

See UI_GUIDELINES.md Section 3.5 for field specs.

---

### CMP-015: AnimatedSection

| Attribute | Value |
|-----------|-------|
| **ID** | CMP-015 |
| **File** | `components/shared/animated-section.tsx` |
| **Purpose** | Scroll-triggered entrance animation wrapper |

```tsx
"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function AnimatedSection({ children, className, delay = 0 }: AnimatedSectionProps) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

---

### CMP-016: StatCounter

| Attribute | Value |
|-----------|-------|
| **ID** | CMP-016 |
| **File** | `components/shared/stat-counter.tsx` |
| **Feature** | F-001, AC-001.4 |

```tsx
interface StatCounterProps {
  value: number;
  suffix?: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}
```

**Behavior:** Animates from 0 to `value` on viewport enter (Framer Motion + `useInView`).

---

### CMP-017: Breadcrumb

| Attribute | Value |
|-----------|-------|
| **ID** | CMP-017 |
| **File** | `components/layout/breadcrumb.tsx` |

See UI_GUIDELINES.md Section 6.3 for implementation.

---

### CMP-018: ArticleCTA

| Attribute | Value |
|-----------|-------|
| **ID** | CMP-018 |
| **File** | `components/features/article-cta.tsx` |
| **Feature** | F-004, AC-004.5 |

```tsx
// CTA block at end of every blog article
<div className="mt-10 rounded-xl bg-primary/10 border border-primary/20 p-6 text-center">
  <h3 className="font-heading text-h3 font-semibold text-foreground">
    Butuh Layanan Kami?
  </h3>
  <p className="mt-2 text-body text-muted-foreground">
    Hubungi kami sekarang untuk konsultasi gratis.
  </p>
  <div className="mt-4 flex flex-col sm:flex-row gap-3 justify-center">
    <BookingForm trigger={
      <Button variant="whatsapp">
        <MessageCircle /> Booking via WhatsApp
      </Button>
    } />
    <Button variant="secondary" asChild>
      <a href="tel:+62811666584"><Phone /> Hubungi Langsung</a>
    </Button>
  </div>
</div>
```

---

## Component Dependency Map

```
Root Layout (app/layout.tsx)
├── Navbar (CMP-003)
│   └── MobileMenu (CMP-004)
├── {page content}
├── Footer (CMP-005)
└── FloatingWhatsApp (CMP-007)

Homepage (app/page.tsx)
├── Hero (CMP-006)
├── Statistics -> StatCounter (CMP-016)
├── ServicesHighlight -> ServiceCard (CMP-010)
├── USPSection -> IconBadge
├── Testimonials -> TestimonialCard (CMP-011)
├── CTABanner -> BookingForm (CMP-008)
└── AnimatedSection (CMP-015) wraps each

Service Detail (app/layanan/[slug]/page.tsx)
├── Breadcrumb (CMP-017)
├── PricingTable (CMP-009)
├── BookingForm (CMP-008)
└── ServiceCard (CMP-010) — related services

About Us (app/tentang-kami/page.tsx)
├── TeamGrid -> TeamCard (CMP-013)
├── Gallery
└── LegalDocuments

Blog Listing (app/blog/page.tsx)
└── BlogCard (CMP-012) x N

Blog Article (app/blog/[slug]/page.tsx)
├── Breadcrumb (CMP-017)
└── ArticleCTA (CMP-018) -> BookingForm (CMP-008)

Contact (app/kontak/page.tsx)
└── ContactForm (CMP-014)
```

---

## shadcn/ui Button Variant Extension

```tsx
// components/ui/button.tsx — add whatsapp variant
const buttonVariants = cva({
  variants: {
    variant: {
      // ... existing variants
      whatsapp:
        "bg-whatsapp text-white hover:bg-whatsapp-hover shadow-sm",
    },
  },
});
```

---

## Component-to-Task Traceability

| Component ID | Component | Task | Feature | Acceptance |
|-------------|-----------|------|---------|------------|
| CMP-001 | Container | TASK-006 | - | AC-X05 |
| CMP-002 | Section | TASK-006 | - | AC-X05 |
| CMP-003 | Navbar | TASK-006 | - | AC-001.6 |
| CMP-004 | MobileMenu | TASK-006 | - | AC-001.6, AC-X05 |
| CMP-005 | Footer | TASK-006 | - | AC-001.6 |
| CMP-006 | Hero | TASK-007 | F-001 | AC-001.1 |
| CMP-007 | FloatingWhatsApp | TASK-010 | F-006 | AC-002.1, AC-006.1-003 |
| CMP-008 | BookingForm | TASK-009 | F-002 | AC-002.2-005 |
| CMP-009 | PricingTable | TASK-008 | F-001 | AC-001.3 |
| CMP-010 | ServiceCard | TASK-007 | F-001 | AC-001.2 |
| CMP-011 | TestimonialCard | TASK-007 | F-001 | AC-001.5 |
| CMP-012 | BlogCard | TASK-012 | F-004 | AC-004.6 |
| CMP-013 | TeamCard | TASK-011 | F-003 | AC-003.1 |
| CMP-014 | ContactForm | TASK-013 | F-005 | AC-005.5 |
| CMP-015 | AnimatedSection | TASK-007 | - | - |
| CMP-016 | StatCounter | TASK-007 | F-001 | AC-001.4 |
| CMP-017 | Breadcrumb | TASK-008 | - | AC-X02 |
| CMP-018 | ArticleCTA | TASK-012 | F-004 | AC-004.5 |
