# Routing — Klinik Care One Medisline Website

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** SITE_MAP v1.0, PRD v1.0
> **Framework:** Next.js 14 (App Router)

---

## 1. Route Table

| Route | File Path | Feature | Render | Auth | Layout |
|-------|-----------|---------|--------|------|--------|
| `/` | `app/page.tsx` | F-001 | SSG | No | Root |
| `/layanan/[slug]` | `app/layanan/[slug]/page.tsx` | F-001 | SSG | No | Root |
| `/tentang-kami` | `app/tentang-kami/page.tsx` | F-003 | SSG | No | Root |
| `/blog` | `app/blog/page.tsx` | F-004 | SSG | No | Root |
| `/blog/[slug]` | `app/blog/[slug]/page.tsx` | F-004 | SSG | No | Root |
| `/kontak` | `app/kontak/page.tsx` | F-005 | SSG | No | Root |
| `/booking` | `app/booking/page.tsx` | F-002 | CSR | No | Root |

> **SSG** = Static Site Generation at build time
> **CSR** = Client-Side Rendering (form interactivity)

---

## 2. App Router File Structure

```
app/
├── layout.tsx                     # Root layout — Navbar, Footer, FloatingWA, Fonts, Metadata
├── page.tsx                       # / — Homepage
├── not-found.tsx                  # 404 page
├── globals.css                    # Global styles, CSS variables
│
├── layanan/
│   └── [slug]/
│       └── page.tsx               # /layanan/home-care, /layanan/hospital-care, etc.
│
├── tentang-kami/
│   └── page.tsx                   # /tentang-kami
│
├── blog/
│   ├── page.tsx                   # /blog — Article listing
│   └── [slug]/
│       └── page.tsx               # /blog/manfaat-home-care-lansia-bukittinggi, etc.
│
├── kontak/
│   └── page.tsx                   # /kontak
│
└── booking/
    └── page.tsx                   # /booking (optional standalone form page)
```

---

## 3. Static Route Parameters

### 3.1 Service Slugs (`/layanan/[slug]`)

| Slug | Service | Feature | Content Source |
|------|---------|---------|----------------|
| `home-care` | Home Care | F-001 | `content/services/home-care.ts` |
| `hospital-care` | Hospital Care | F-001 | `content/services/hospital-care.ts` |
| `emergency-caregiver` | Emergency Caregiver | F-001 | `content/services/emergency-caregiver.ts` |
| `paket-khitan` | Paket Khitan | F-001 | `content/services/paket-khitan.ts` |
| `infus-vitamin` | Infus Vitamin | F-001 | `content/services/infus-vitamin.ts` |

```tsx
// app/layanan/[slug]/page.tsx
import { services } from "@/content/services";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug);
  // render service detail...
}
```

### 3.2 Blog Slugs (`/blog/[slug]`)

| Slug | Article | Feature | Content Source |
|------|---------|---------|----------------|
| `manfaat-home-care-lansia-bukittinggi` | Manfaat Home Care untuk Lansia | F-004 | `content/blog/artikel-1.mdx` |
| `panduan-paket-khitan-anak` | Panduan Lengkap Paket Khitan Anak | F-004 | `content/blog/artikel-2.mdx` |
| `infus-vitamin-jenis-manfaat` | Infus Vitamin: Jenis & Manfaat | F-004 | `content/blog/artikel-3.mdx` |
| `tips-memilih-perawat-homecare` | Tips Memilih Perawat Home Care | F-004 | `content/blog/artikel-4.mdx` |
| `emergency-caregiver-kapan-dibutuhkan` | Emergency Caregiver: Kapan? | F-004 | `content/blog/artikel-5.mdx` |

```tsx
// app/blog/[slug]/page.tsx
export function generateStaticParams() {
  const posts = getAllBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}
```

---

## 4. Metadata Configuration

### 4.1 Default Metadata (Root Layout)

```tsx
// app/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://klinikcareone.com"),
  title: {
    default: "Klinik Care One Medisline — Home Care Bukittinggi",
    template: "%s | Care One Medisline",
  },
  description: "Klinik home care profesional pertama di Bukittinggi dengan layanan emergency 24 jam.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Klinik Care One Medisline",
    images: ["/og-default.jpg"],
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};
```

### 4.2 Per-Route Metadata

| Route | Title | Description |
|-------|-------|-------------|
| `/` | Klinik Care One Medisline — Home Care Bukittinggi | Klinik home care profesional pertama di Bukittinggi dengan layanan emergency 24 jam. |
| `/layanan/home-care` | Layanan Home Care Bukittinggi | Layanan home care profesional di Bukittinggi. Perawat bersertifikat, harga transparan. |
| `/layanan/hospital-care` | Hospital Care Bukittinggi | Pendampingan pasien rawat inap di rumah sakit Bukittinggi. |
| `/layanan/emergency-caregiver` | Emergency Caregiver 24 Jam Bukittinggi | Butuh caregiver mendadak? Layanan emergency 24 jam. |
| `/layanan/paket-khitan` | Paket Khitan Anak Bukittinggi | Paket khitan lengkap dengan harga transparan. |
| `/layanan/infus-vitamin` | Infus Vitamin Bukittinggi | Layanan infus vitamin di Bukittinggi. |
| `/tentang-kami` | Tentang Kami — Klinik Care One Medisline | Profil klinik, tim dokter & perawat profesional. |
| `/blog` | Blog Kesehatan — Care One Medisline | Artikel kesehatan tentang home care, khitan, infus vitamin. |
| `/kontak` | Kontak & Lokasi — Care One Medisline | Hubungi kami. Alamat, telepon, WhatsApp, lokasi di Bukittinggi. |

### 4.3 Dynamic Metadata Pattern

```tsx
// app/layanan/[slug]/page.tsx
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const service = services.find((s) => s.slug === params.slug);
  return {
    title: service?.metaTitle,
    description: service?.metaDescription,
    openGraph: {
      title: service?.metaTitle,
      description: service?.metaDescription,
      images: [service?.featuredImage || "/og-default.jpg"],
    },
  };
}
```

---

## 5. Schema Markup (JSON-LD)

### 5.1 Homepage — LocalBusiness + MedicalBusiness

```tsx
// app/page.tsx
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "MedicalBusiness"],
  name: "Klinik Care One Medisline",
  description: "Klinik home care profesional pertama di Bukittinggi",
  url: "https://klinikcareone.com",
  telephone: "+62811666584",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jalan Moh. Syafei Stasiun, Tarok Dipo",
    addressLocality: "Bukittinggi",
    addressRegion: "Sumatera Barat",
    addressCountry: "ID",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "-0.3056",
    longitude: "100.3693",
  },
  openingHours: "Mo-Sa 08:00-20:00",
  image: "https://klinikcareone.com/og-default.jpg",
  priceRange: "$$",
};
```

### 5.2 Blog Article — Article Schema

```tsx
// app/blog/[slug]/page.tsx
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: post.title,
  description: post.excerpt,
  image: post.featuredImage,
  author: { "@type": "Person", name: post.author },
  datePublished: post.publishDate,
  dateModified: post.updatedDate,
  publisher: {
    "@type": "MedicalBusiness",
    name: "Klinik Care One Medisline",
    logo: { "@type": "ImageObject", url: "https://klinikcareone.com/logo.png" },
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `https://klinikcareone.com/blog/${post.slug}`,
  },
};
```

---

## 6. Navigation Links

### 6.1 Main Navigation

```tsx
// lib/constants.ts
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  {
    label: "Layanan",
    href: "#",
    children: [
      { label: "Home Care", href: "/layanan/home-care" },
      { label: "Hospital Care", href: "/layanan/hospital-care" },
      { label: "Emergency Caregiver", href: "/layanan/emergency-caregiver" },
      { label: "Paket Khitan", href: "/layanan/paket-khitan" },
      { label: "Infus Vitamin", href: "/layanan/infus-vitamin" },
    ],
  },
  { label: "Tentang Kami", href: "/tentang-kami" },
  { label: "Blog", href: "/blog" },
  { label: "Kontak", href: "/kontak" },
] as const;
```

### 6.2 Footer Links

```tsx
export const FOOTER_LINKS = {
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "Tentang Kami", href: "/tentang-kami" },
    { label: "Blog", href: "/blog" },
    { label: "Kontak", href: "/kontak" },
    { label: "Booking", href: "/booking" },
  ],
  services: [
    { label: "Home Care", href: "/layanan/home-care" },
    { label: "Hospital Care", href: "/layanan/hospital-care" },
    { label: "Emergency Caregiver", href: "/layanan/emergency-caregiver" },
    { label: "Paket Khitan", href: "/layanan/paket-khitan" },
    { label: "Infus Vitamin", href: "/layanan/infus-vitamin" },
  ],
};
```

---

## 7. URL Conventions

| Type | Pattern | Example |
|------|---------|---------|
| Static pages | `/[page-name]` | `/tentang-kami`, `/kontak` |
| Service pages | `/layanan/[service-slug]` | `/layanan/home-care` |
| Blog articles | `/blog/[article-slug]` | `/blog/manfaat-home-care-lansia-bukittinggi` |

**Rules:**
- All slugs: **lowercase, kebab-case**
- Language: Bahasa Indonesia or English as contextually appropriate
- No trailing slashes (Next.js default)
- Max URL depth: 3 levels (`/blog/[slug]`)

---

## 8. Sitemap & Robots

### 8.1 Sitemap (`app/sitemap.ts`)

```tsx
import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://klinikcareone.com";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/tentang-kami`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/kontak`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${baseUrl}/layanan/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: `${baseUrl}/blog/${p.slug}`,
    lastModified: new Date(p.updatedDate || p.publishDate),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}
```

### 8.2 Robots (`app/robots.ts`)

```tsx
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/booking"] },
    sitemap: "https://klinikcareone.com/sitemap.xml",
  };
}
```

---

## 9. Redirect & Error Pages

| Route | Behavior |
|-------|----------|
| `/layanan` | Redirect to `/` services section (or render services overview) |
| `/*` (unknown) | Custom 404 page (`app/not-found.tsx`) |
| `/booking` | Standalone booking form page (optional - can also be modal-only) |

### 404 Page Design

```tsx
// app/not-found.tsx
export default function NotFound() {
  return (
    <section className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <h1 className="font-heading text-[120px] font-bold text-primary/20">404</h1>
        <h2 className="font-heading text-h2 font-semibold text-foreground -mt-8">
          Halaman Tidak Ditemukan
        </h2>
        <p className="mt-3 text-body text-muted-foreground">
          Maaf, halaman yang Anda cari tidak tersedia.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Kembali ke Beranda</Link>
        </Button>
      </div>
    </section>
  );
}
```

---

## 10. Analytics Event Mapping per Route

| Route | Events |
|-------|--------|
| `/` | `page_view` |
| `/layanan/*` | `page_view`, `service_view` |
| `/tentang-kami` | `page_view` |
| `/blog` | `page_view` |
| `/blog/[slug]` | `page_view`, `blog_read` |
| `/kontak` | `page_view`, `phone_click`, `wa_click` |
| Any (floating WA) | `wa_click` |
| Any (booking form) | `booking_start`, `booking_submit`, `wa_click` |

---

## 11. Route-Feature-Persona Traceability

| Route | Feature | User Flows | Primary Personas |
|-------|---------|------------|-----------------|
| `/` | F-001 | UF-001, UF-003 | P-001, P-002, P-003 |
| `/layanan/home-care` | F-001 | UF-001, UF-004 | P-001, P-003 |
| `/layanan/hospital-care` | F-001 | UF-004 | P-003 |
| `/layanan/emergency-caregiver` | F-001 | UF-002, UF-004 | P-001, P-003 |
| `/layanan/paket-khitan` | F-001 | UF-004 | P-002 |
| `/layanan/infus-vitamin` | F-001 | UF-004 | P-003 |
| `/tentang-kami` | F-003 | UF-003 | P-001, P-003 |
| `/blog` | F-004 | UF-006 | All |
| `/blog/[slug]` | F-004 | UF-006 | All |
| `/kontak` | F-005 | UF-005 | P-003 |
| `/booking` | F-002 | UF-001, UF-004 | P-001, P-002 |
