# Content Strategy — Klinik Care One Medisline Website

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0 (19 Juni 2026)
> **Status:** MVP Scope
> **Related:** SEO.md, FEATURES.md (F-004), SITE_MAP.md

---

## 1. Content Strategy Overview

### 1.1 Objective

Create authoritative, locally-relevant health content that captures organic search traffic, builds trust with prospective patients, and funnels readers toward WhatsApp booking conversions.

### 1.2 Content Principles

| Principle | Description |
|-----------|-------------|
| **Local-first** | Every piece of content references Bukittinggi / Sumatra Barat where natural |
| **Patient-centric** | Written for personas (P-001, P-002, P-003), not medical professionals |
| **Conversion-oriented** | Every page has at least 1 CTA toward WhatsApp booking |
| **E-E-A-T compliant** | Experience, Expertise, Authoritativeness, Trustworthiness — medical content reviewed by clinic staff |
| **Bahasa Indonesia** | All content in Bahasa Indonesia, natural tone, not overly formal |

---

## 2. Content Clusters

### 2.1 Cluster Architecture

The site uses a **hub-and-spoke** model with service pages as hubs and blog articles as spokes.

```text
                    ┌──────────────────────┐
                    │   PILLAR: Home Care   │
                    │  /layanan/home-care   │
                    └──────────┬───────────┘
                               │
            ┌──────────────────┼──────────────────┐
            │                  │                  │
    ┌───────▼────────┐ ┌──────▼───────┐ ┌───────▼────────┐
    │ Blog: Manfaat  │ │ Blog: Tips   │ │ Blog: Perawat  │
    │ Home Care      │ │ Memilih     │ │ Home Care      │
    │ Lansia         │ │ Perawat      │ │ Terpercaya     │
    └────────────────┘ └──────────────┘ └────────────────┘

                    ┌──────────────────────┐
                    │  PILLAR: Khitan       │
                    │ /layanan/paket-khitan │
                    └──────────┬───────────┘
                               │
                    ┌──────────▼───────────┐
                    │ Blog: Panduan Paket  │
                    │ Khitan Anak          │
                    └──────────────────────┘

                    ┌──────────────────────┐
                    │  PILLAR: Infus Vitamin│
                    │/layanan/infus-vitamin │
                    └──────────┬───────────┘
                               │
                    ┌──────────▼───────────┐
                    │ Blog: Infus Vitamin  │
                    │ Jenis & Manfaat      │
                    └──────────────────────┘

                    ┌──────────────────────┐
                    │ PILLAR: Emergency     │
                    │/layanan/emergency-... │
                    └──────────┬───────────┘
                               │
                    ┌──────────▼───────────┐
                    │ Blog: Emergency      │
                    │ Caregiver Kapan      │
                    │ Dibutuhkan           │
                    └──────────────────────┘
```

### 2.2 Cluster-to-Keyword Mapping

| Cluster | Pillar Page | Spoke Articles | Primary KW | Supporting KWs |
|---------|-------------|----------------|-----------|----------------|
| Home Care | `/layanan/home-care` | 2 articles | KW-002, KW-001 | KW-008, KW-011, KW-016, KW-018 |
| Khitan | `/layanan/paket-khitan` | 1 article | KW-005 | KW-009, KW-015, KW-017 |
| Infus Vitamin | `/layanan/infus-vitamin` | 1 article | KW-006 | KW-010, KW-019 |
| Emergency | `/layanan/emergency-caregiver` | 1 article | KW-004 | KW-012, KW-014 |
| Hospital Care | `/layanan/hospital-care` | 0 (Phase 2) | KW-007 | KW-021 |

### 2.3 Internal Linking Within Clusters

| From | To | Anchor Text Pattern |
|------|-----|---------------------|
| Pillar → Spoke | Service page → Blog article | "Baca juga: [article title]" |
| Spoke → Pillar | Blog article → Service page | "Layanan [service name] kami" / CTA button |
| Spoke → Spoke | Blog article → Related blog | "Artikel terkait: [title]" |
| Pillar → Pillar | Service page → Related service | "Layanan lainnya: [service name]" |

---

## 3. Blog Strategy (MVP — 5 Articles)

### 3.1 Article Specifications

| Spec | Requirement |
|------|-------------|
| Word count | 800–1,500 words |
| Language | Bahasa Indonesia |
| Tone | Informative, empathetic, trustworthy |
| Structure | H1 title → Intro (with keyword) → H2 sections → CTA |
| Images | Minimum 1 featured image + 1 inline image per article |
| CTA | End-of-article CTA linking to relevant service page + WhatsApp |
| Schema | Article JSON-LD markup |
| Meta | Unique title (50–60 chars) + description (150–160 chars) |

### 3.2 MVP Article Plan

| ID | Title | Slug | Target KW | Cluster | Persona |
|----|-------|------|-----------|---------|---------|
| ART-001 | Manfaat Home Care untuk Lansia di Bukittinggi | `/blog/manfaat-home-care-lansia-bukittinggi` | KW-008 | Home Care | P-001 |
| ART-002 | Panduan Lengkap Paket Khitan Anak: Persiapan & Perawatan | `/blog/panduan-paket-khitan-anak` | KW-009 | Khitan | P-002 |
| ART-003 | Infus Vitamin: Jenis, Manfaat, dan Kapan Dibutuhkan | `/blog/infus-vitamin-jenis-manfaat` | KW-010 | Infus Vitamin | P-001, P-003 |
| ART-004 | Tips Memilih Perawat Home Care yang Terpercaya | `/blog/tips-memilih-perawat-homecare` | KW-011 | Home Care | P-001 |
| ART-005 | Emergency Caregiver: Kapan Anda Membutuhkannya? | `/blog/emergency-caregiver-kapan-dibutuhkan` | KW-012 | Emergency | P-001, P-003 |

### 3.3 Article Template Structure

```text
# [H1: Title with Primary Keyword]

[Intro paragraph — 100-150 words, includes primary keyword naturally,
addresses the reader's pain point, previews what they'll learn.]

## [H2: Section 1 — What/Why]
[300-400 words explaining the topic with local context]

## [H2: Section 2 — Details/Types/Benefits]
[300-400 words with sub-sections if needed]
### [H3: Sub-detail if necessary]

## [H2: Section 3 — Practical Guide/How-To]
[200-300 words actionable advice]

## [H2: Section 4 — Mengapa Memilih Care One Medisline]
[100-200 words connecting topic to clinic services,
mentioning credentials and local advantage]

---

[CTA Block]
Butuh layanan [service name] di Bukittinggi?
Tim perawat profesional Care One Medisline siap membantu Anda.
[Button: "Booking via WhatsApp"] [Link: "Lihat Layanan →"]

[Related Articles — 2 links]
```

### 3.4 Article-to-Service Linking Map

| Article | Primary CTA Link | Secondary Links |
|---------|-----------------|-----------------|
| ART-001 | `/layanan/home-care` | `/tentang-kami`, `/kontak` |
| ART-002 | `/layanan/paket-khitan` | `/layanan/home-care`, `/kontak` |
| ART-003 | `/layanan/infus-vitamin` | `/layanan/home-care`, `/kontak` |
| ART-004 | `/layanan/home-care` | `/tentang-kami`, `/kontak` |
| ART-005 | `/layanan/emergency-caregiver` | `/kontak`, `/layanan/home-care` |

### 3.5 Persona-to-Article Mapping

| Persona | Primary Articles | Reason |
|---------|-----------------|--------|
| P-001 (Rina — Anak Merantau) | ART-001, ART-003, ART-004, ART-005 | Caring for elderly parents remotely |
| P-002 (Dewi — Ibu Praktis) | ART-002 | Child circumcision package research |
| P-003 (Pak Budi — Pasca-Rawat) | ART-003, ART-005 | Post-hospital care and vitamin needs |

---

## 4. Service Page Content Strategy

### 4.1 Service Page Template Structure

```text
[Breadcrumb: Beranda > Layanan > Service Name]

# [H1: Service Name + Location Keyword]

[Hero image of service / clinic]

[Intro — 100-200 words, what the service is, who it's for, why choose Care One]

## [H2: Scope Layanan / Apa yang Kami Berikan]
[Detailed list of what's included in the service]

## [H2: Harga & Paket]
[Pricing table — transparent, itemized]
| Paket | Harga | Termasuk |
|-------|-------|----------|
| ...   | ...   | ...      |

## [H2: Cara Pemesanan]
[Step-by-step: 1. Hubungi WA → 2. Pilih jadwal → 3. Konfirmasi → 4. Layanan]

## [H2: Mengapa Memilih Care One Medisline]
[3-4 trust points with icons]

## [H2: FAQ] (Optional, add FAQPage schema)
[3-5 common questions about this service]

---

[CTA Block]
Siap booking layanan [service name]?
[Button: "Booking Sekarang via WhatsApp"]

[Related Services — 2-3 links to other /layanan/* pages]
[Related Articles — links to cluster blog articles]
```

### 4.2 Service Page Content Requirements

| Service | Min Words | Must Include |
|---------|-----------|--------------|
| Home Care | 400 | Schedule, pricing table, ordering steps, scope, nurse qualifications |
| Hospital Care | 300 | Scope, pricing, when needed, booking process |
| Emergency Caregiver | 300 | Response time, 24h availability, booking process, pricing |
| Paket Khitan | 400 | Package breakdown, pricing, photos, preparation guide, aftercare |
| Infus Vitamin | 300 | Vitamin types, benefits per type, pricing, duration, contraindications |

### 4.3 Service Page Persona Targeting

| Service | Primary Persona | Tone & Angle |
|---------|----------------|--------------|
| Home Care | P-001 (Rina) | "Percayakan perawatan orang tua Anda pada tim profesional kami" |
| Hospital Care | P-001, P-003 | "Pendampingan 24 jam selama rawat inap" |
| Emergency Caregiver | P-001, P-003 | "Respons cepat saat Anda membutuhkan caregiver mendadak" |
| Paket Khitan | P-002 (Dewi) | "Paket lengkap, harga transparan, anak nyaman" |
| Infus Vitamin | P-002, P-003 | "Vitamin berkualitas, perawat bersertifikat, datang ke rumah" |

---

## 5. Landing Page Content Strategy

### 5.1 Section Content Map

| Section | Content | Word Count | SEO Purpose |
|---------|---------|-----------|-------------|
| Hero | Tagline with primary keyword + CTA | 30-50 | H1 keyword targeting |
| Statistics | 3-4 numbers (patients, years, doctors) | 20-30 | Trust signals |
| Services | 5 service cards with icons + descriptions | 150-200 | Internal links to service pages |
| Why Us | 4-5 USP points with icons | 100-150 | Keyword reinforcement |
| Testimonials | 2-3 patient quotes | 100-150 | Social proof, E-E-A-T |
| CTA Section | Booking prompt + WhatsApp button | 30-50 | Conversion |
| Footer | NAP, links, social | 50-80 | Local SEO, crawlability |

### 5.2 Hero Tagline Options (for A/B testing)

| Option | Tagline |
|--------|---------|
| A | Klinik Home Care Profesional Pertama di Bukittinggi — Layanan 24 Jam |
| B | Home Care Terpercaya di Bukittinggi — Perawat Profesional ke Rumah Anda |
| C | Care One Medisline — Home Care, Hospital Care & Emergency Caregiver Bukittinggi |

> **Recommendation:** Option A — includes "pertama" (USP), location keyword, and "24 jam" (differentiator).

### 5.3 Trust Signals Content

| Signal | Content | Placement |
|--------|---------|-----------|
| Patient count | "500+ Pasien Terlayani" | Statistics section |
| Years operating | "X+ Tahun Pengalaman" | Statistics section |
| Team size | "X Dokter & Perawat Profesional" | Statistics section |
| Testimonials | Real quotes with name (initials for privacy) | Testimonials section |
| Certifications | Logos of BNSP, STR, clinic license | Why Us / About section |
| Emergency badge | "Layanan 24 Jam" badge | Hero + Emergency service card |

---

## 6. Content Calendar (Post-MVP)

### 6.1 Phase 2 Content Plan (Month 2-3)

| Month | Articles | Topics |
|-------|----------|--------|
| Month 2 | 4 articles | Hospital care guide, Post-surgery home care, Lansia nutrition, Khitan aftercare |
| Month 3 | 4 articles | IV drip myths, Caregiver vs perawat, Home care biaya guide, Emergency preparedness |

### 6.2 Content Expansion Clusters (Phase 2)

| New Cluster | Pillar | Potential Articles |
|-------------|--------|-------------------|
| Perawatan Luka | `/layanan/home-care` | Perawatan luka diabetes, Luka pasca operasi, Luka bakar |
| Kesehatan Lansia | `/layanan/home-care` | Nutrisi lansia, Olahraga lansia, Demensia care |
| Kesehatan Anak | `/layanan/paket-khitan` | Imunisasi anak, Tumbuh kembang, Demam anak |

### 6.3 Content Velocity Goals

| Phase | Articles/Month | Total Articles | Target Indexed Pages |
|-------|---------------|----------------|---------------------|
| MVP Launch | 5 (initial) | 5 | 15 |
| Month 2 | 4 | 9 | 19 |
| Month 3 | 4 | 13 | 23 |
| Month 4+ | 2-4 | Ongoing | Ongoing |

---

## 7. E-E-A-T Compliance

### 7.1 Experience

| Signal | Implementation |
|--------|----------------|
| Author bios | Each blog article has author name with credential (e.g., "dr. [Name]") |
| Clinic photos | Real photos of team, clinic, and services |
| Testimonials | Real patient testimonials (with consent) |

### 7.2 Expertise

| Signal | Implementation |
|--------|----------------|
| Medical review | All health articles reviewed by clinic doctor (name in byline) |
| Credentials displayed | Team page shows STR, BNSP, certifications |
| Accurate medical info | Facts checked against Indonesian medical guidelines |

### 7.3 Authoritativeness

| Signal | Implementation |
|--------|----------------|
| About page | Detailed clinic history, team credentials, legal docs |
| Schema markup | MedicalBusiness, MedicalOrganization schema |
| Backlinks (ongoing) | Guest posts, local directories, health platforms |

### 7.4 Trustworthiness

| Signal | Implementation |
|--------|----------------|
| HTTPS | SSL certificate active |
| Transparent pricing | All prices visible, no hidden costs |
| Contact info | Full address, phone, WA on every page |
| Legal documents | Scanned certifications displayed |
| Privacy policy | Required page (Phase 2) |

---

## 8. Content QA Checklist

- [ ] Every article passes grammar check (Bahasa Indonesia)
- [ ] Primary keyword appears in: H1, first paragraph, URL, meta title, meta description
- [ ] Keyword density 1–2% (no stuffing)
- [ ] Minimum 1 image with keyword-rich alt text per article
- [ ] CTA present at end of every article
- [ ] Internal links: min 2 per article (to pillar + related)
- [ ] External links: only authoritative medical sources
- [ ] Author byline with medical credential
- [ ] Article length 800–1,500 words
- [ ] No duplicate content across pages
- [ ] Mobile readability: short paragraphs, bullet points, subheadings
- [ ] All images have descriptive alt text
- [ ] FAQ sections (if any) have FAQPage schema
- [ ] Service pages include pricing table above the fold
- [ ] All content reviewed and approved by clinic medical staff
