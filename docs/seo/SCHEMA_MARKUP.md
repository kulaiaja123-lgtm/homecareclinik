# Schema Markup Specification — Klinik Care One Medisline Website

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0 (19 Juni 2026)
> **Status:** MVP Scope
> **Related:** SEO.md, SITE_MAP.md, METADATA.md

---

## 1. Schema Strategy Overview

### 1.1 Objective

Implement structured data (JSON-LD) on every page to enable rich search results, improve local SEO visibility, and communicate clinic information directly to search engines.

### 1.2 Schema Types Used

| Schema Type | Pages | Rich Result Potential |
|-------------|-------|----------------------|
| `LocalBusiness` | `/`, `/kontak` | Knowledge panel, map pack |
| `MedicalBusiness` | `/`, `/tentang-kami` | Enhanced local listing |
| `MedicalClinic` | `/` | Medical-specific rich result |
| `Service` | `/layanan/*` | Service rich snippets |
| `Article` | `/blog/[slug]` | Article carousel, rich snippet |
| `BreadcrumbList` | `/layanan/*`, `/blog/*`, `/tentang-kami`, `/kontak` | Breadcrumb in SERP |
| `FAQPage` | `/layanan/*` (if FAQ section) | FAQ rich results (expandable) |
| `Organization` | `/`, `/tentang-kami` | Knowledge panel |

### 1.3 Implementation Rules

| Rule | Specification |
|------|---------------|
| Format | JSON-LD (Google recommended) |
| Placement | `<script type="application/ld+json">` in `<head>` or before `</body>` |
| Validation | Test with Google Rich Results Test before launch |
| Multiple schemas | Allowed per page (e.g., LocalBusiness + BreadcrumbList) |
| Dynamic data | Use Next.js `generateMetadata` or component-level injection |
| Nesting | Use `@id` references for related entities |

---

## 2. Schema Per Route

### 2.1 `/` — Landing Page

**Schemas:** `MedicalClinic` (extends LocalBusiness), `Organization`

```json
{
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": "https://klinikcareone.com/#clinic",
  "name": "Klinik Care One Medisline",
  "alternateName": "Care One Medisline",
  "description": "Klinik home care profesional pertama di Bukittinggi dengan layanan emergency 24 jam. Menyediakan home care, hospital care, emergency caregiver, paket khitan, dan infus vitamin.",
  "url": "https://klinikcareone.com",
  "telephone": "+62811666584",
  "image": [
    "https://klinikcareone.com/images/clinic-exterior.jpg",
    "https://klinikcareone.com/images/clinic-interior.jpg",
    "https://klinikcareone.com/images/team.jpg"
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jalan Moh. Syafei Stasiun, Tarok Dipo",
    "addressLocality": "Bukittinggi",
    "addressRegion": "Sumatera Barat",
    "postalCode": "26136",
    "addressCountry": "ID"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "-0.3056",
    "longitude": "100.3692"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday", "Tuesday", "Wednesday", "Thursday",
        "Friday", "Saturday", "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    }
  ],
  "priceRange": "$$",
  "medicalSpecialty": [
    "HomeCareService",
    "EmergencyService",
    "Nursing"
  ],
  "availableService": [
    {
      "@type": "MedicalService",
      "name": "Home Care",
      "description": "Layanan perawatan kesehatan profesional di rumah pasien",
      "url": "https://klinikcareone.com/layanan/home-care"
    },
    {
      "@type": "MedicalService",
      "name": "Hospital Care",
      "description": "Pendampingan pasien rawat inap di rumah sakit",
      "url": "https://klinikcareone.com/layanan/hospital-care"
    },
    {
      "@type": "MedicalService",
      "name": "Emergency Caregiver",
      "description": "Layanan caregiver darurat 24 jam",
      "url": "https://klinikcareone.com/layanan/emergency-caregiver"
    },
    {
      "@type": "MedicalService",
      "name": "Paket Khitan",
      "description": "Paket khitan anak lengkap dengan harga transparan",
      "url": "https://klinikcareone.com/layanan/paket-khitan"
    },
    {
      "@type": "MedicalService",
      "name": "Infus Vitamin",
      "description": "Layanan infus vitamin oleh perawat profesional",
      "url": "https://klinikcareone.com/layanan/infus-vitamin"
    }
  ],
  "sameAs": [
    "https://www.facebook.com/careonemedisline",
    "https://www.instagram.com/careonemedisline"
  ]
}
```

---

### 2.2 `/layanan/*` — Service Detail Pages

**Schemas:** `MedicalService`, `BreadcrumbList`

#### Pattern (applies to all 5 service pages):

```json
[
  {
    "@context": "https://schema.org",
    "@type": "MedicalService",
    "@id": "https://klinikcareone.com/layanan/[slug]#service",
    "name": "[Service Name]",
    "description": "[Service description with keyword]",
    "url": "https://klinikcareone.com/layanan/[slug]",
    "provider": {
      "@id": "https://klinikcareone.com/#clinic"
    },
    "areaServed": {
      "@type": "City",
      "name": "Bukittinggi"
    },
    "serviceType": "[service type]",
    "availableChannel": {
      "@type": "ServiceChannel",
      "serviceUrl": "https://klinikcareone.com/layanan/[slug]",
      "servicePhone": "+62811666584",
      "availableLanguage": "Indonesian"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Beranda",
        "item": "https://klinikcareone.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Layanan",
        "item": "https://klinikcareone.com/layanan"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "[Service Name]",
        "item": "https://klinikcareone.com/layanan/[slug]"
      }
    ]
  }
]
```

#### Service-Specific Values:

| Service | `name` | `serviceType` | `description` |
|---------|--------|---------------|---------------|
| Home Care | Layanan Home Care Bukittinggi | HomeHealthCare | Perawatan kesehatan profesional oleh perawat bersertifikat di rumah pasien di Bukittinggi |
| Hospital Care | Hospital Care Bukittinggi | InpatientCare | Pendampingan pasien rawat inap oleh perawat profesional di rumah sakit Bukittinggi |
| Emergency Caregiver | Emergency Caregiver 24 Jam Bukittinggi | EmergencyService | Layanan caregiver darurat dengan respons cepat 24 jam di Bukittinggi |
| Paket Khitan | Paket Khitan Anak Bukittinggi | SurgicalService | Paket khitan anak lengkap dengan tim medis profesional di Bukittinggi |
| Infus Vitamin | Infus Vitamin Bukittinggi | IVTherapy | Layanan infus vitamin (C, B-Complex) oleh perawat profesional di Bukittinggi |

#### Optional: FAQ Schema (if FAQ section exists on service page)

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "[Question text]",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "[Answer text]"
      }
    }
  ]
}
```

---

### 2.3 `/tentang-kami` — About Us

**Schemas:** `MedicalOrganization`, `BreadcrumbList`

```json
[
  {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    "@id": "https://klinikcareone.com/#organization",
    "name": "Klinik Care One Medisline",
    "url": "https://klinikcareone.com",
    "logo": "https://klinikcareone.com/images/logo.svg",
    "foundingDate": "[YYYY]",
    "description": "Klinik home care profesional pertama di Bukittinggi dengan layanan emergency 24 jam dan tim dokter serta perawat lokal bersertifikat.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jalan Moh. Syafei Stasiun, Tarok Dipo",
      "addressLocality": "Bukittinggi",
      "addressRegion": "Sumatera Barat",
      "postalCode": "26136",
      "addressCountry": "ID"
    },
    "telephone": "+62811666584",
    "sameAs": [
      "https://www.facebook.com/careonemedisline",
      "https://www.instagram.com/careonemedisline"
    ],
    "member": [
      {
        "@type": "Person",
        "name": "[Doctor Name 1]",
        "jobTitle": "[Title, e.g., Dokter Umum]",
        "medicalSpecialty": "[Specialty if applicable]"
      },
      {
        "@type": "Person",
        "name": "[Doctor Name 2]",
        "jobTitle": "[Title]",
        "medicalSpecialty": "[Specialty if applicable]"
      },
      {
        "@type": "Person",
        "name": "[Nurse Name 1]",
        "jobTitle": "Perawat"
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Beranda",
        "item": "https://klinikcareone.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Tentang Kami",
        "item": "https://klinikcareone.com/tentang-kami"
      }
    ]
  }
]
```

> **Note:** Replace `[Doctor Name]`, `[Nurse Name]`, `[Title]`, and `[YYYY]` with actual clinic data.

---

### 2.4 `/blog/[slug]` — Blog Articles

**Schemas:** `Article`, `BreadcrumbList`

#### Pattern:

```json
[
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "[Article Title]",
    "description": "[Article meta description]",
    "image": "https://klinikcareone.com/images/blog/[slug]-og.jpg",
    "datePublished": "[ISO 8601 date]",
    "dateModified": "[ISO 8601 date]",
    "author": {
      "@type": "Person",
      "name": "[Author Name]",
      "jobTitle": "[e.g., Dokter Umum]"
    },
    "publisher": {
      "@type": "MedicalOrganization",
      "name": "Klinik Care One Medisline",
      "logo": {
        "@type": "ImageObject",
        "url": "https://klinikcareone.com/images/logo.svg"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://klinikcareone.com/blog/[slug]"
    },
    "url": "https://klinikcareone.com/blog/[slug]",
    "wordCount": "[word count]",
    "articleSection": "Kesehatan",
    "inLanguage": "id"
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Beranda",
        "item": "https://klinikcareone.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": "https://klinikcareone.com/blog"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "[Article Title]",
        "item": "https://klinikcareone.com/blog/[slug]"
      }
    ]
  }
]
```

#### Article-Specific Values:

| Article ID | `headline` | `author` | `datePublished` |
|-----------|-----------|----------|-----------------|
| ART-001 | Manfaat Home Care untuk Lansia di Bukittinggi | [TBD — clinic doctor] | [Launch date] |
| ART-002 | Panduan Lengkap Paket Khitan Anak: Persiapan & Perawatan | [TBD — clinic doctor] | [Launch date] |
| ART-003 | Infus Vitamin: Jenis, Manfaat, dan Kapan Dibutuhkan | [TBD — clinic doctor] | [Launch date] |
| ART-004 | Tips Memilih Perawat Home Care yang Terpercaya | [TBD — clinic doctor] | [Launch date] |
| ART-005 | Emergency Caregiver: Kapan Anda Membutuhkannya? | [TBD — clinic doctor] | [Launch date] |

> **Note:** Replace `[TBD — clinic doctor]` with actual doctor name from clinic for E-E-A-T compliance.

---

### 2.5 `/kontak` — Contact Page

**Schemas:** `LocalBusiness`, `BreadcrumbList`

```json
[
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://klinikcareone.com/kontak#location",
    "name": "Klinik Care One Medisline",
    "image": "https://klinikcareone.com/images/clinic-exterior.jpg",
    "url": "https://klinikcareone.com/kontak",
    "telephone": "+62811666584",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jalan Moh. Syafei Stasiun, Tarok Dipo, Kecamatan Guguk Panjang",
      "addressLocality": "Bukittinggi",
      "addressRegion": "Sumatera Barat",
      "postalCode": "26136",
      "addressCountry": "ID"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "-0.3056",
      "longitude": "100.3692"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday", "Tuesday", "Wednesday", "Thursday",
          "Friday", "Saturday", "Sunday"
        ],
        "opens": "00:00",
        "closes": "23:59"
      }
    ],
    "priceRange": "$$"
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Beranda",
        "item": "https://klinikcareone.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Kontak",
        "item": "https://klinikcareone.com/kontak"
      }
    ]
  }
]
```

---

## 3. Schema Entity Graph

The schemas are linked via `@id` references to build a knowledge graph:

```text
MedicalClinic (#clinic)
├── availableService → MedicalService (/layanan/home-care#service)
├── availableService → MedicalService (/layanan/hospital-care#service)
├── availableService → MedicalService (/layanan/emergency-caregiver#service)
├── availableService → MedicalService (/layanan/paket-khitan#service)
├── availableService → MedicalService (/layanan/infus-vitamin#service)
├── member → Person (doctor/nurse)
├── sameAs → Facebook, Instagram
└── address → PostalAddress

MedicalService (#service)
├── provider → @id: #clinic
├── areaServed → City: Bukittinggi
└── availableService → ServiceChannel

Article (/blog/[slug])
├── author → Person
├── publisher → MedicalOrganization
└── mainEntityOfPage → WebPage

BreadcrumbList
└── itemListElement → ListItem[] → links to parent pages
```

---

## 4. Next.js Implementation

### 4.1 Reusable Schema Component

```tsx
// components/SchemaMarkup.tsx
interface SchemaMarkupProps {
  data: Record<string, unknown> | Record<string, unknown>[]
}

export function SchemaMarkup({ data }: SchemaMarkupProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
```

### 4.2 Usage in Page

```tsx
// app/page.tsx
import { SchemaMarkup } from '@/components/SchemaMarkup'

export default function HomePage() {
  const clinicSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": "https://klinikcareone.com/#clinic",
    "name": "Klinik Care One Medisline",
    "alternateName": "Care One Medisline",
    "url": "https://klinikcareone.com",
    "telephone": "+62811666584",
    // ... full schema object
  }

  return (
    <>
      <SchemaMarkup data={clinicSchema} />
      {/* page content */}
    </>
  )
}
```

### 4.3 Dynamic Blog Schema Helper

```tsx
// lib/schema.ts
export function generateArticleSchema(article: {
  title: string
  description: string
  slug: string
  publishedAt: string
  updatedAt: string
  authorName: string
  authorTitle: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.description,
    "image": `https://klinikcareone.com/images/blog/${article.slug}-og.jpg`,
    "datePublished": article.publishedAt,
    "dateModified": article.updatedAt,
    "author": {
      "@type": "Person",
      "name": article.authorName,
      "jobTitle": article.authorTitle,
    },
    "publisher": {
      "@type": "MedicalOrganization",
      "name": "Klinik Care One Medisline",
      "logo": {
        "@type": "ImageObject",
        "url": "https://klinikcareone.com/images/logo.svg",
      },
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://klinikcareone.com/blog/${article.slug}`,
    },
    "url": `https://klinikcareone.com/blog/${article.slug}`,
    "articleSection": "Kesehatan",
    "inLanguage": "id",
  }
}

export function generateBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url,
    })),
  }
}

export function generateServiceSchema(
  slug: string,
  name: string,
  serviceType: string,
  description: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalService",
    "@id": `https://klinikcareone.com/layanan/${slug}#service`,
    "name": name,
    "description": description,
    "url": `https://klinikcareone.com/layanan/${slug}`,
    "provider": {
      "@id": "https://klinikcareone.com/#clinic",
    },
    "areaServed": {
      "@type": "City",
      "name": "Bukittinggi",
    },
    "serviceType": serviceType,
    "availableChannel": {
      "@type": "ServiceChannel",
      "serviceUrl": `https://klinikcareone.com/layanan/${slug}`,
      "servicePhone": "+62811666584",
      "availableLanguage": "Indonesian",
    },
  }
}
```

---

## 5. Schema Route Summary

| Route | Schema Types | Key Properties |
|-------|-------------|----------------|
| `/` | `MedicalClinic` | name, address, phone, geo, openingHours, image, availableService[] |
| `/layanan/home-care` | `MedicalService`, `BreadcrumbList` | name, description, provider, areaServed, serviceType |
| `/layanan/hospital-care` | `MedicalService`, `BreadcrumbList` | name, description, provider, areaServed, serviceType |
| `/layanan/emergency-caregiver` | `MedicalService`, `BreadcrumbList` | name, description, provider, areaServed, serviceType |
| `/layanan/paket-khitan` | `MedicalService`, `BreadcrumbList` | name, description, provider, areaServed, serviceType |
| `/layanan/infus-vitamin` | `MedicalService`, `BreadcrumbList` | name, description, provider, areaServed, serviceType |
| `/tentang-kami` | `MedicalOrganization`, `BreadcrumbList` | name, logo, member[], address, telephone |
| `/blog` | `CollectionPage` (optional) | name, description |
| `/blog/[slug]` | `Article`, `BreadcrumbList` | headline, author, datePublished, publisher, image |
| `/kontak` | `LocalBusiness`, `BreadcrumbList` | address, telephone, geo, openingHours |

---

## 6. Schema Validation Checklist

- [ ] All JSON-LD is valid (test with [Google Rich Results Test](https://search.google.com/test/rich-results))
- [ ] All JSON-LD is valid (test with [Schema.org Validator](https://validator.schema.org/))
- [ ] `@id` references are consistent across pages
- [ ] `MedicalClinic` schema on `/` includes all 5 services
- [ ] `geo` coordinates are accurate for Bukittinggi location (-0.3056, 100.3692)
- [ ] `telephone` uses international format: `+62811666584`
- [ ] All `BreadcrumbList` schemas match visible breadcrumb UI
- [ ] Blog `Article` schemas have real `datePublished` (not placeholder)
- [ ] Blog `Article` schemas have real author name (not placeholder)
- [ ] `image` URLs are accessible and return HTTP 200
- [ ] `openingHoursSpecification` matches actual clinic hours
- [ ] `sameAs` links are real social media URLs
- [ ] No duplicate `@id` values across different entity types
- [ ] `postalCode` is correct (verify with client — estimated: 26136)
- [ ] Service page schemas reference `provider: @id: #clinic`
- [ ] FAQ schema only on pages with visible FAQ content (Google policy)
- [ ] Test all pages in Google Search Console after deployment
