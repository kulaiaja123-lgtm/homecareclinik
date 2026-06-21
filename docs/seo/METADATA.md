# Metadata Strategy — Klinik Care One Medisline Website

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0 (19 Juni 2026)
> **Status:** MVP Scope
> **Related:** SEO.md, SITE_MAP.md, CONTENT_STRATEGY.md

---

## 1. Metadata Rules

### 1.1 Title Tag Rules

| Rule | Specification |
|------|---------------|
| Length | 50–60 characters (max ~580px rendered) |
| Format | `[Primary Keyword] — [Brand Name]` or `[Page Topic] — [Brand]` |
| Keyword position | Primary keyword as close to beginning as possible |
| Uniqueness | Every page must have a unique title |
| Brand | "Care One Medisline" or "Care One" (shortened if space limited) |
| Separator | Em dash `—` |

### 1.2 Meta Description Rules

| Rule | Specification |
|------|---------------|
| Length | 150–160 characters (max ~920px rendered) |
| Content | Compelling summary with primary keyword + CTA trigger |
| Keyword | Must include primary keyword naturally |
| CTA element | Action-oriented ending (e.g., "Booking via WhatsApp sekarang.") |
| Uniqueness | Every page must have a unique description |

### 1.3 Canonical URL Rules

| Rule | Specification |
|------|---------------|
| Format | Full absolute URL: `https://klinikcareone.com/path` |
| Placement | `<link rel="canonical" href="...">` in `<head>` |
| Self-referencing | Every page canonicals to itself |
| Blog articles | Canonical to the article URL (not `/blog` listing) |

---

## 2. Meta Tags Per Route

### 2.1 Landing Page — `/`

```html
<title>Klinik Care One Medisline — Home Care Bukittinggi</title>
<meta name="description" content="Klinik home care profesional pertama di Bukittinggi dengan layanan emergency 24 jam. Home care, hospital care, khitan, infus vitamin. Booking via WhatsApp sekarang.">
<link rel="canonical" href="https://klinikcareone.com/">
```

### 2.2 Service Pages — `/layanan/*`

#### `/layanan/home-care`

```html
<title>Layanan Home Care Bukittinggi — Care One Medisline</title>
<meta name="description" content="Layanan home care profesional di Bukittinggi. Perawat bersertifikat datang ke rumah Anda. Harga transparan, booking mudah via WhatsApp. Hubungi sekarang.">
<link rel="canonical" href="https://klinikcareone.com/layanan/home-care">
```

#### `/layanan/hospital-care`

```html
<title>Hospital Care Bukittinggi — Care One Medisline</title>
<meta name="description" content="Pendampingan pasien rawat inap di rumah sakit Bukittinggi. Perawat profesional dan bersertifikat. Booking mudah via WhatsApp. Hubungi kami sekarang.">
<link rel="canonical" href="https://klinikcareone.com/layanan/hospital-care">
```

#### `/layanan/emergency-caregiver`

```html
<title>Emergency Caregiver 24 Jam Bukittinggi — Care One</title>
<meta name="description" content="Butuh caregiver mendadak di Bukittinggi? Layanan emergency 24 jam dengan respons cepat. Perawat bersertifikat siap membantu. Hubungi via WhatsApp sekarang.">
<link rel="canonical" href="https://klinikcareone.com/layanan/emergency-caregiver">
```

#### `/layanan/paket-khitan`

```html
<title>Paket Khitan Anak Bukittinggi — Care One Medisline</title>
<meta name="description" content="Paket khitan anak lengkap dengan harga transparan di Bukittinggi. Tim medis profesional, bisa di rumah. Lihat paket dan booking via WhatsApp sekarang.">
<link rel="canonical" href="https://klinikcareone.com/layanan/paket-khitan">
```

#### `/layanan/infus-vitamin`

```html
<title>Infus Vitamin Bukittinggi — Care One Medisline</title>
<meta name="description" content="Layanan infus vitamin di Bukittinggi. Vitamin C, B-Complex, dan lainnya oleh perawat profesional. Datang ke rumah, booking mudah via WhatsApp.">
<link rel="canonical" href="https://klinikcareone.com/layanan/infus-vitamin">
```

### 2.3 About Page — `/tentang-kami`

```html
<title>Tentang Kami — Klinik Care One Medisline Bukittinggi</title>
<meta name="description" content="Kenali Klinik Care One Medisline Bukittinggi. Profil klinik, tim dokter & perawat profesional, sertifikasi, dan legalitas kami.">
<link rel="canonical" href="https://klinikcareone.com/tentang-kami">
```

### 2.4 Contact Page — `/kontak`

```html
<title>Kontak & Lokasi — Care One Medisline Bukittinggi</title>
<meta name="description" content="Hubungi Klinik Care One Medisline di Bukittinggi. Alamat lengkap, nomor telepon, WhatsApp 24 jam, dan lokasi di Google Maps.">
<link rel="canonical" href="https://klinikcareone.com/kontak">
```

### 2.5 Blog Listing — `/blog`

```html
<title>Blog Kesehatan — Care One Medisline Bukittinggi</title>
<meta name="description" content="Artikel kesehatan terbaru tentang home care, khitan, infus vitamin, dan tips kesehatan dari tim medis Care One Medisline Bukittinggi.">
<link rel="canonical" href="https://klinikcareone.com/blog">
```

---

## 3. Blog Article Meta Tags

### 3.1 ART-001: Manfaat Home Care Lansia

```html
<title>Manfaat Home Care untuk Lansia di Bukittinggi — Care One</title>
<meta name="description" content="Pelajari manfaat home care untuk lansia di Bukittinggi. Perawat profesional datang ke rumah, menjaga kenyamanan keluarga Anda. Baca selengkapnya.">
<link rel="canonical" href="https://klinikcareone.com/blog/manfaat-home-care-lansia-bukittinggi">
```

### 3.2 ART-002: Panduan Paket Khitan

```html
<title>Panduan Lengkap Paket Khitan Anak — Care One Medisline</title>
<meta name="description" content="Panduan lengkap paket khitan anak: persiapan, prosedur, dan perawatan pasca-khitan. Informasi paket khitan di Bukittinggi dari Care One Medisline.">
<link rel="canonical" href="https://klinikcareone.com/blog/panduan-paket-khitan-anak">
```

### 3.3 ART-003: Infus Vitamin

```html
<title>Infus Vitamin: Jenis, Manfaat & Kapan Dibutuhkan — Care One</title>
<meta name="description" content="Kenali jenis infus vitamin (C, B-Complex), manfaat untuk tubuh, dan kapan Anda membutuhkannya. Informasi dari tim medis Care One Medisline.">
<link rel="canonical" href="https://klinikcareone.com/blog/infus-vitamin-jenis-manfaat">
```

### 3.4 ART-004: Tips Memilih Perawat

```html
<title>Tips Memilih Perawat Home Care Terpercaya — Care One</title>
<meta name="description" content="Tips memilih perawat home care yang terpercaya dan bersertifikat. Panduan lengkap agar keluarga Anda mendapat perawatan terbaik.">
<link rel="canonical" href="https://klinikcareone.com/blog/tips-memilih-perawat-homecare">
```

### 3.5 ART-005: Emergency Caregiver

```html
<title>Emergency Caregiver: Kapan Anda Membutuhkannya? — Care One</title>
<meta name="description" content="Kapan Anda membutuhkan emergency caregiver? Kenali tanda-tanda dan cara memilih layanan caregiver darurat yang tepat di Bukittinggi.">
<link rel="canonical" href="https://klinikcareone.com/blog/emergency-caregiver-kapan-dibutuhkan">
```

---

## 4. Open Graph Strategy

### 4.1 OG Tag Rules

| Tag | Rule |
|-----|------|
| `og:title` | Same as `<title>` or slightly shorter variant |
| `og:description` | Same as meta description or optimized for social sharing |
| `og:type` | `website` for static pages, `article` for blog posts |
| `og:url` | Same as canonical URL |
| `og:image` | Featured image (1200x630px recommended for social) |
| `og:image:alt` | Descriptive alt with keyword |
| `og:site_name` | "Care One Medisline" |
| `og:locale` | `id_ID` |

### 4.2 OG Tags — Landing Page `/`

```html
<meta property="og:title" content="Klinik Care One Medisline — Home Care Bukittinggi">
<meta property="og:description" content="Klinik home care profesional pertama di Bukittinggi. Layanan emergency 24 jam, perawat bersertifikat. Booking via WhatsApp.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://klinikcareone.com/">
<meta property="og:image" content="https://klinikcareone.com/images/og-home.jpg">
<meta property="og:image:alt" content="Klinik Care One Medisline — Home Care Profesional Bukittinggi">
<meta property="og:site_name" content="Care One Medisline">
<meta property="og:locale" content="id_ID">
```

### 4.3 OG Tags — Service Pages Pattern `/layanan/*`

```html
<meta property="og:title" content="[Same as page title]">
<meta property="og:description" content="[Same as meta description]">
<meta property="og:type" content="website">
<meta property="og:url" content="https://klinikcareone.com/layanan/[slug]">
<meta property="og:image" content="https://klinikcareone.com/images/og-[service].jpg">
<meta property="og:image:alt" content="[Service Name] — Care One Medisline Bukittinggi">
<meta property="og:site_name" content="Care One Medisline">
<meta property="og:locale" content="id_ID">
```

### 4.4 OG Tags — Blog Articles Pattern `/blog/[slug]`

```html
<meta property="og:title" content="[Article Title]">
<meta property="og:description" content="[Article meta description]">
<meta property="og:type" content="article">
<meta property="og:url" content="https://klinikcareone.com/blog/[slug]">
<meta property="og:image" content="https://klinikcareone.com/images/blog/[slug]-og.jpg">
<meta property="og:image:alt" content="[Article Title] — Care One Medisline">
<meta property="og:site_name" content="Care One Medisline">
<meta property="og:locale" content="id_ID">
<meta property="article:published_time" content="[ISO 8601 date]">
<meta property="article:author" content="Care One Medisline">
<meta property="article:section" content="Kesehatan">
<meta property="article:tag" content="[primary keyword]">
```

### 4.5 OG Image Specifications

| Context | Dimensions | Format | Notes |
|---------|-----------|--------|-------|
| Home page | 1200 × 630px | JPG/WebP | Clinic photo + logo + tagline overlay |
| Service pages | 1200 × 630px | JPG/WebP | Service-specific photo + logo + service name |
| Blog articles | 1200 × 630px | JPG/WebP | Featured image + article title overlay |
| About page | 1200 × 630px | JPG/WebP | Team photo + logo |
| Contact page | 1200 × 630px | JPG/WebP | Clinic exterior + address |

### 4.6 OG Image File Naming

| Page | File |
|------|------|
| `/` | `/images/og-home.jpg` |
| `/layanan/home-care` | `/images/og-home-care.jpg` |
| `/layanan/hospital-care` | `/images/og-hospital-care.jpg` |
| `/layanan/emergency-caregiver` | `/images/og-emergency-caregiver.jpg` |
| `/layanan/paket-khitan` | `/images/og-paket-khitan.jpg` |
| `/layanan/infus-vitamin` | `/images/og-infus-vitamin.jpg` |
| `/tentang-kami` | `/images/og-tentang-kami.jpg` |
| `/kontak` | `/images/og-kontak.jpg` |
| `/blog/[slug]` | `/images/blog/[slug]-og.jpg` |

---

## 5. Twitter Card Strategy

### 5.1 Twitter Card Rules

| Tag | Rule |
|-----|------|
| `twitter:card` | `summary_large_image` for all pages |
| `twitter:title` | Same as OG title |
| `twitter:description` | Same as OG description |
| `twitter:image` | Same as OG image |
| `twitter:image:alt` | Same as OG image alt |

### 5.2 Twitter Tags Pattern (All Pages)

```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="[Same as og:title]">
<meta name="twitter:description" content="[Same as og:description]">
<meta name="twitter:image" content="[Same as og:image]">
<meta name="twitter:image:alt" content="[Same as og:image:alt]">
```

---

## 6. Additional Global Meta Tags

### 6.1 Required on Every Page

```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="index, follow">
<meta name="author" content="Klinik Care One Medisline">
<meta name="language" content="Indonesian">
<link rel="canonical" href="[page canonical URL]">
```

### 6.2 Favicon & App Icons

```html
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
```

### 6.3 Theme Color

```html
<meta name="theme-color" content="#1B7A6B">
```

---

## 7. Next.js Implementation Guide

### 7.1 Static Page — `generateMetadata` (App Router)

```typescript
// app/layanan/home-care/page.tsx
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Layanan Home Care Bukittinggi — Care One Medisline',
  description:
    'Layanan home care profesional di Bukittinggi. Perawat bersertifikat datang ke rumah Anda. Harga transparan, booking mudah via WhatsApp.',
  alternates: {
    canonical: 'https://klinikcareone.com/layanan/home-care',
  },
  openGraph: {
    title: 'Layanan Home Care Bukittinggi — Care One Medisline',
    description:
      'Layanan home care profesional di Bukittinggi. Perawat bersertifikat datang ke rumah Anda.',
    url: 'https://klinikcareone.com/layanan/home-care',
    siteName: 'Care One Medisline',
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: 'https://klinikcareone.com/images/og-home-care.jpg',
        width: 1200,
        height: 630,
        alt: 'Home Care Bukittinggi — Care One Medisline',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Layanan Home Care Bukittinggi — Care One Medisline',
    description: 'Layanan home care profesional di Bukittinggi.',
    images: ['https://klinikcareone.com/images/og-home-care.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}
```

### 7.2 Dynamic Blog Page — `generateMetadata`

```typescript
// app/blog/[slug]/page.tsx
import type { Metadata } from 'next'

interface Article {
  title: string
  description: string
  publishedAt: string
  updatedAt: string
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const article: Article = await getArticle(params.slug)
  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: `https://klinikcareone.com/blog/${params.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      url: `https://klinikcareone.com/blog/${params.slug}`,
      siteName: 'Care One Medisline',
      locale: 'id_ID',
      type: 'article',
      images: [
        {
          url: `https://klinikcareone.com/images/blog/${params.slug}-og.jpg`,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
    },
  }
}
```

### 7.3 Metadata Title Template Helper

```typescript
// lib/metadata.ts
const BRAND = 'Care One Medisline'

export function createMetadata({
  title,
  description,
  path,
  image,
  type = 'website',
}: {
  title: string
  description: string
  path: string
  image?: string
  type?: 'website' | 'article'
}): Metadata {
  const url = `https://klinikcareone.com${path}`
  const ogImage = image ?? `https://klinikcareone.com/images/og-default.jpg`

  return {
    title: `${title} — ${BRAND}`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} — ${BRAND}`,
      description,
      url,
      siteName: BRAND,
      locale: 'id_ID',
      type,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image' },
    robots: { index: true, follow: true },
  }
}
```

---

## 8. Meta Tags Summary Table

| Route | Title (50–60 chars) | Description (150–160 chars) | OG Type |
|-------|---------------------|------------------------------|---------|
| `/` | Klinik Care One Medisline — Home Care Bukittinggi | Klinik home care profesional pertama di Bukittinggi dengan layanan emergency 24 jam... | website |
| `/layanan/home-care` | Layanan Home Care Bukittinggi — Care One Medisline | Layanan home care profesional di Bukittinggi. Perawat bersertifikat datang ke rumah... | website |
| `/layanan/hospital-care` | Hospital Care Bukittinggi — Care One Medisline | Pendampingan pasien rawat inap di rumah sakit Bukittinggi. Perawat profesional... | website |
| `/layanan/emergency-caregiver` | Emergency Caregiver 24 Jam Bukittinggi — Care One | Butuh caregiver mendadak di Bukittinggi? Layanan emergency 24 jam respons cepat... | website |
| `/layanan/paket-khitan` | Paket Khitan Anak Bukittinggi — Care One Medisline | Paket khitan anak lengkap dengan harga transparan di Bukittinggi... | website |
| `/layanan/infus-vitamin` | Infus Vitamin Bukittinggi — Care One Medisline | Layanan infus vitamin di Bukittinggi. Vitamin C, B-Complex, dan lainnya... | website |
| `/tentang-kami` | Tentang Kami — Klinik Care One Medisline Bukittinggi | Kenali Klinik Care One Medisline Bukittinggi. Profil klinik, tim dokter & perawat... | website |
| `/kontak` | Kontak & Lokasi — Care One Medisline Bukittinggi | Hubungi Klinik Care One Medisline di Bukittinggi. Alamat, telepon, WA 24 jam... | website |
| `/blog` | Blog Kesehatan — Care One Medisline Bukittinggi | Artikel kesehatan terbaru tentang home care, khitan, infus vitamin... | website |
| `/blog/[slug]` | [Article Title] — Care One | [Article description with keyword] | article |

---

## 9. Metadata QA Checklist

- [ ] Every page has unique `<title>` (50–60 chars)
- [ ] Every page has unique `<meta description>` (150–160 chars)
- [ ] Every page has `<link rel="canonical">`
- [ ] OG tags present on all pages (title, description, type, url, image)
- [ ] Twitter Card tags present on all pages
- [ ] OG images exist at specified paths (1200×630px)
- [ ] Blog articles have `og:type` = `article`
- [ ] `og:locale` = `id_ID` on all pages
- [ ] `viewport` meta tag on all pages
- [ ] `robots` meta tag set to `index, follow` on public pages
- [ ] `/booking` page set to `noindex` (if exists as standalone page)
- [ ] Favicon and apple-touch-icon configured
- [ ] Theme color matches brand (#1B7A6B)
- [ ] Test with Facebook Sharing Debugger
- [ ] Test with Twitter Card Validator
