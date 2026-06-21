# Site Map — Klinik Care One Medisline Website

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0 (19 Juni 2026)
> **Domain:** `klinikcareone.com` or `careonemedisline.id` (TBD)

---

## Visual Site Map

```
klinikcareone.com
│
├── / (Home / Landing Page)
│   ├── Hero Banner (tagline + CTA)
│   ├── Statistics Section
│   ├── Main Services (5 service cards)
│   ├── Why Choose Us (USP section)
│   ├── Testimonials
│   ├── CTA Booking Section
│   └── Footer (nav, social media, contact)
│
├── /layanan (Services Overview — optional redirect to home section)
│   ├── /layanan/home-care
│   ├── /layanan/hospital-care
│   ├── /layanan/emergency-caregiver
│   ├── /layanan/paket-khitan
│   └── /layanan/infus-vitamin
│
├── /tentang-kami (About Us)
│   ├── Clinic Profile & History
│   ├── Vision & Mission
│   ├── Team (Doctors & Nurses)
│   ├── Photo Gallery
│   └── Legal Documents & Certifications
│
├── /blog (Health Articles)
│   ├── /blog (Article listing)
│   ├── /blog/manfaat-home-care-lansia-bukittinggi
│   ├── /blog/panduan-paket-khitan-anak
│   ├── /blog/infus-vitamin-jenis-manfaat
│   ├── /blog/tips-memilih-perawat-homecare
│   └── /blog/emergency-caregiver-kapan-dibutuhkan
│
├── /kontak (Contact & Location)
│   ├── Google Maps Embed
│   ├── Contact Information
│   ├── Operating Hours
│   └── Contact Form
│
└── /booking (Booking Form — optional standalone page)
    └── Form → Redirect to WhatsApp
```

---

## Route Table

| Route | Feature ID | Component | Render Type | Auth Required |
|-------|-----------|-----------|-------------|---------------|
| `/` | F-001 | Landing Page | SSG | No |
| `/layanan/home-care` | F-001 | Service Detail | SSG | No |
| `/layanan/hospital-care` | F-001 | Service Detail | SSG | No |
| `/layanan/emergency-caregiver` | F-001 | Service Detail | SSG | No |
| `/layanan/paket-khitan` | F-001 | Service Detail | SSG | No |
| `/layanan/infus-vitamin` | F-001 | Service Detail | SSG | No |
| `/tentang-kami` | F-003 | About + Team | SSG | No |
| `/blog` | F-004 | Blog Listing | SSG | No |
| `/blog/[slug]` | F-004 | Blog Article | SSG | No |
| `/kontak` | F-005 | Contact Page | SSG | No |
| `/booking` | F-002 | Booking Form | CSR | No |

> **SSG** = Static Site Generation (build-time), **CSR** = Client-Side Rendering (runtime)

---

## Navigation Structure

### Desktop (Sticky Top Nav)

```
[Logo]    Home | Layanan ▾ | Tentang Kami | Blog | Kontak    [Booking CTA]
                        │
                        ├── Home Care
                        ├── Hospital Care
                        ├── Emergency Caregiver
                        ├── Paket Khitan
                        └── Infus Vitamin
```

**Behavior:**
- Sticky on scroll with background blur (`backdrop-blur-md`)
- Dropdown for "Layanan" on hover
- CTA button: Primary style (`#1B7A6B`, white text)

### Mobile (Hamburger Menu)

```
[Logo]                                    [☰]
                                 │
                                 ├── Home
                                 ├── Layanan
                                 │   ├── Home Care
                                 │   ├── Hospital Care
                                 │   ├── Emergency Caregiver
                                 │   ├── Paket Khitan
                                 │   └── Infus Vitamin
                                 ├── Tentang Kami
                                 ├── Blog
                                 ├── Kontak
                                 └── [Booking Sekarang]
```

**Behavior:**
- Hamburger icon (3 lines) triggers slide-in menu from right
- Menu overlay with semi-transparent background
- Smooth animation (Framer Motion)
- Close on link click or X button

### Footer Structure

```
┌─────────────────┬─────────────────┬─────────────────┬─────────────────┐
│ Clinic Info     │ Quick Links     │ Services        │ Contact         │
│                 │                 │                 │                 │
│ Logo            │ Home            │ Home Care       │ Address         │
│ Tagline         │ Tentang Kami    │ Hospital Care   │ Phone (click)   │
│ Social Icons    │ Blog            │ Emergency       │ WA (click)      │
│                 │ Kontak          │ Paket Khitan    │ Email           │
│                 │ Booking         │ Infus Vitamin   │ Hours           │
└─────────────────┴─────────────────┴─────────────────┴─────────────────┘
                    © 2026 Klinik Care One Medisline. All rights reserved.
```

**Responsive:** 4 columns on desktop (> 1024px), 2 columns on tablet, 1 column on mobile (< 640px)

---

## Global Components (All Pages)

| Component | Feature | Position | Description |
|-----------|---------|----------|-------------|
| Navigation Bar | — | Top (sticky) | Logo, nav links, CTA button |
| Floating WA Button | F-006 | Bottom-right (fixed) | Pulse animation, links to WA |
| Footer | — | Bottom | 4-column layout |
| Meta Tags | F-004 | `<head>` | SEO title, description, OG, Twitter |
| Schema Markup | F-004 | `<head>` | LocalBusiness, MedicalBusiness |
| Google Analytics | — | `<head>` | GA4 tracking script |

---

## SEO Schema per Route

| Route | Schema Type | Key Properties |
|-------|-------------|----------------|
| `/` | `LocalBusiness`, `MedicalBusiness` | name, address, phone, geo, openingHours, image |
| `/layanan/*` | `MedicalBusiness > Service` | name, description, provider |
| `/blog/[slug]` | `Article` | headline, author, datePublished, image, publisher |
| `/kontak` | `LocalBusiness` | address, telephone, openingHours |
| `/tentang-kami` | `MedicalBusiness` | name, description, foundingDate |

---

## Meta Tags per Route

| Route | Meta Title (50–60 chars) | Meta Description (150–160 chars) |
|-------|--------------------------|----------------------------------|
| `/` | Klinik Care One Medisline — Home Care Bukittinggi | Klinik home care profesional pertama di Bukittinggi dengan layanan emergency 24 jam. Home care, hospital care, khitan, infus vitamin. |
| `/layanan/home-care` | Layanan Home Care Bukittinggi — Care One Medisline | Layanan home care profesional di Bukittinggi. Perawat bersertifikat datang ke rumah. Harga transparan, booking via WhatsApp. |
| `/layanan/hospital-care` | Hospital Care Bukittinggi — Care One Medisline | Pendampingan pasien rawat inap di rumah sakit Bukittinggi. Perawat profesional 24 jam. Booking mudah via WhatsApp. |
| `/layanan/emergency-caregiver` | Emergency Caregiver 24 Jam Bukittinggi — Care One | Butuh caregiver mendadak di Bukittinggi? Layanan emergency 24 jam dengan respons cepat. Hubungi sekarang via WhatsApp. |
| `/layanan/paket-khitan` | Paket Khitan Anak Bukittinggi — Care One Medisline | Paket khitan lengkap dengan harga transparan di Bukittinggi. Bisa di rumah, tim medis profesional. Booking via WhatsApp. |
| `/layanan/infus-vitamin` | Infus Vitamin Bukittinggi — Care One Medisline | Layanan infus vitamin di Bukittinggi. Vitamin C, B-Complex, dan lainnya. Datang ke rumah, booking mudah via WhatsApp. |
| `/tentang-kami` | Tentang Kami — Klinik Care One Medisline Bukittinggi | Profil klinik, tim dokter & perawat profesional, sertifikasi dan legalitas Klinik Care One Medisline Bukittinggi. |
| `/blog` | Blog Kesehatan — Care One Medisline Bukittinggi | Artikel kesehatan terbaru tentang home care, khitan, infus vitamin, dan tips kesehatan dari Care One Medisline. |
| `/kontak` | Kontak & Lokasi — Care One Medisline Bukittinggi | Hubungi Klinik Care One Medisline. Alamat, nomor telepon, WhatsApp, dan lokasi di Bukittinggi. Buka 24 jam. |

---

## URL Slug Convention

| Type | Pattern | Example |
|------|---------|---------|
| Service pages | `/layanan/[service-slug]` | `/layanan/home-care` |
| Blog articles | `/blog/[article-slug]` | `/blog/manfaat-home-care-lansia-bukittinggi` |
| Static pages | `/[page-name]` | `/tentang-kami`, `/kontak` |

> All slugs use lowercase, kebab-case, and Bahasa Indonesia or English as appropriate.
