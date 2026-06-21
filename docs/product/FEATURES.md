# Features Specification — Klinik Care One Medisline Website MVP

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0 (19 Juni 2026)
> **Status:** MVP Scope

---

## MVP Features (Phase 1 — Launch)

### F-001: Landing Page + Service Pages

| Attribute       | Value |
|-----------------|-------|
| **ID**          | F-001 |
| **Priority**    | P0 — Critical |
| **Phase**       | MVP (Phase 1) |
| **Type**        | Frontend / Content |
| **Pages**       | `/`, `/layanan/home-care`, `/layanan/hospital-care`, `/layanan/emergency-caregiver`, `/layanan/paket-khitan`, `/layanan/infus-vitamin` |

**Description:**
The main landing page serves as the digital face of Klinik Care One Medisline. It introduces all 5 clinic services with clear navigation, trust-building elements, and conversion-focused CTAs. Each service has a dedicated detail page.

**Components — Landing Page (`/`):**
- Hero banner with tagline + primary CTA ("Konsultasi Gratis Sekarang")
- Clinic statistics section (patients served, years operating, number of doctors)
- 5 main service highlights with icons + short descriptions
- Patient testimonials (2–3 testimonials)
- Floating WhatsApp CTA button
- Full footer with complete clinic information

**Components — Service Detail Pages (5 pages):**

| Service | Route | Content |
|---------|-------|---------|
| Home Care | `/layanan/home-care` | Schedule, pricing, ordering process, service scope |
| Hospital Care | `/layanan/hospital-care` | Inpatient companionship, scope, pricing |
| Emergency Caregiver | `/layanan/emergency-caregiver` | Fast response, last-minute booking, 24h contact |
| Paket Khitan | `/layanan/paket-khitan` | Package pricing, documentation photos, schedule, preparation |
| Infus Vitamin | `/layanan/infus-vitamin` | Vitamin types, benefits, pricing, duration |

**Dependencies:** None (root feature)

---

### F-002: Booking System via WhatsApp

| Attribute       | Value |
|-----------------|-------|
| **ID**          | F-002 |
| **Priority**    | P0 — Critical |
| **Phase**       | MVP (Phase 1) |
| **Type**        | Frontend / Integration |
| **Integration** | WhatsApp wa.me API |

**Description:**
A booking system that directs users to WhatsApp with an auto-filled message template. Users can optionally fill a form before being redirected.

**User Flow:**
1. User clicks "Booking Sekarang" or floating WA button
2. (Optional) A simple form appears: select service, select date, name, phone number
3. User clicks "Kirim via WhatsApp"
4. Browser redirects to `https://wa.me/62811666584?text=[template_message]`

**WhatsApp Template Message:**
```
Halo Care One Medisline, saya ingin booking [LAYANAN] untuk tanggal [TANGGAL]. Nama: [NAMA]. Terima kasih.
```

**Form Fields:**

| Field | Type | Required | Options |
|-------|------|----------|---------|
| Service | Dropdown | Yes | Home Care, Hospital Care, Emergency Caregiver, Paket Khitan, Infus Vitamin |
| Date | Date picker | Yes | — |
| Full Name | Text input | Yes | — |
| Phone Number | Text input | Yes | — |

**Integration Details:**
- Base URL: `https://wa.me/62811666584`
- Target number: `+62811666584` (0811 666 584 local format)
- Fallback: If WA is not installed, display copyable phone number

**Dependencies:** F-001 (pages to host CTA buttons)

---

### F-003: About Us + Team Page

| Attribute       | Value |
|-----------------|-------|
| **ID**          | F-003 |
| **Priority**    | P0 — Critical |
| **Phase**       | MVP (Phase 1) |
| **Type**        | Frontend / Content |
| **Route**       | `/tentang-kami` |

**Description:**
A trust-building page that showcases the clinic's profile, medical team, facilities, and legal credentials.

**Components:**
- Clinic profile & vision/mission statement
- Brief clinic history
- Doctor & nurse team photos (with name, specialization, certifications)
- Clinic photo gallery (waiting room, treatment rooms)
- Certifications & legal documents (practice license, STR, BNSP certification if available)
- Awards/partnerships (if any)

**Content Requirements:**
- Minimum 3 team photos (doctors & nurses) with name and position
- Minimum 3 clinic photos
- Legal documents displayed (photo/scan)
- Vision & mission clearly written

**Dependencies:** Client-provided assets (photos, documents)

---

### F-004: Health Blog / Articles (SEO Content)

| Attribute       | Value |
|-----------------|-------|
| **ID**          | F-004 |
| **Priority**    | P1 — High |
| **Phase**       | MVP (Phase 1) |
| **Type**        | Frontend / Content / SEO |
| **Routes**      | `/blog`, `/blog/[slug]` |

**Description:**
A blog section with 3–5 initial articles targeting local SEO keywords to capture organic traffic and provide patient education.

**MVP Articles (minimum 3):**
1. "Manfaat Home Care untuk Lansia di Bukittinggi"
2. "Panduan Lengkap Paket Khitan Anak: Persiapan & Perawatan"
3. "Infus Vitamin: Jenis, Manfaat, dan Kapan Dibutuhkan"
4. "Tips Memilih Perawat Home Care yang Terpercaya"
5. "Emergency Caregiver: Kapan Anda Membutuhkannya?"

**Article Specifications:**
- Word count: 800–1,500 words per article
- Local keyword optimization ("Bukittinggi", "home care Bukittinggi")
- SEO meta title & description per article
- CTA to booking at end of each article
- Schema markup `Article` for rich snippets

**Dependencies:** Copywriting content creation

---

### F-005: Contact & Location Page

| Attribute       | Value |
|-----------------|-------|
| **ID**          | F-005 |
| **Priority**    | P0 — Critical |
| **Phase**       | MVP (Phase 1) |
| **Type**        | Frontend / Integration |
| **Route**       | `/kontak` |

**Description:**
A complete contact page with Google Maps embed, direct-click phone/WA links, and a simple contact form.

**Components:**
- Google Maps embed (clinic location)
- Full address: Jalan Moh. Syafei Stasiun, Tarok Dipo, Kecamatan Guguk Panjang, Bukittinggi
- Phone number (click-to-call)
- WhatsApp number (click-to-chat)
- Email (if available)
- Operating hours
- Contact form (name, email, message) → redirect to email/WA

**Dependencies:** Google Maps API (iframe embed, free)

---

### F-006: Floating WhatsApp Button (Global)

| Attribute       | Value |
|-----------------|-------|
| **ID**          | F-006 |
| **Priority**    | P0 — Critical |
| **Phase**       | MVP (Phase 1) |
| **Type**        | Frontend / UI Component |
| **Scope**       | All pages |

**Description:**
A persistent floating WhatsApp button visible on every page for instant contact.

**Specifications:**
- Position: Fixed, bottom-right (`bottom: 24px`, `right: 24px`)
- Color: `#25D366` (WhatsApp green)
- Icon: WhatsApp logo (Lucide `MessageCircle` or custom SVG)
- Animation: Subtle pulse every 5 seconds
- Tooltip: "Chat dengan kami" on hover

**Dependencies:** F-002 (links to WhatsApp integration)

---

## Post-MVP Features (Phase 2+)

### F-007: User Account / Login System

| Attribute       | Value |
|-----------------|-------|
| **ID**          | F-007 |
| **Priority**    | P2 |
| **Phase**       | Phase 2 (3–6 months) |
| **Type**        | Fullstack / Auth |

**Description:** User authentication system for patient accounts.
**Reason for deferral:** Not needed for MVP.

---

### F-008: Online Payment Gateway

| Attribute       | Value |
|-----------------|-------|
| **ID**          | F-008 |
| **Priority**    | P2 |
| **Phase**       | Phase 2 (3–6 months) |
| **Type**        | Integration / Backend |

**Description:** Online payment processing for services.
**Reason for deferral:** Market prefers in-person/transfer payment.

---

### F-009: Real-time Booking Calendar with Database

| Attribute       | Value |
|-----------------|-------|
| **ID**          | F-009 |
| **Priority**    | P2 |
| **Phase**       | Phase 2 (3–6 months) |
| **Type**        | Fullstack |

**Description:** Real-time calendar-based booking with database persistence.
**Reason for deferral:** WhatsApp integration is sufficient for MVP.

---

### F-010: AI Chatbot

| Attribute       | Value |
|-----------------|-------|
| **ID**          | F-010 |
| **Priority**    | P3 |
| **Phase**       | Phase 3 (6–12 months) |
| **Type**        | AI / Integration |

**Description:** AI-powered chatbot for patient inquiries.
**Reason for deferral:** Requires training data and ongoing costs.

---

### F-011: Mobile Application (PWA/Native)

| Attribute       | Value |
|-----------------|-------|
| **ID**          | F-011 |
| **Priority**    | P3 |
| **Phase**       | Phase 3 (6–12 months) |
| **Type**        | Mobile |

**Description:** Dedicated mobile application.
**Reason for deferral:** Responsive website is sufficient for MVP.

---

### F-012: Patient Review & Rating System

| Attribute       | Value |
|-----------------|-------|
| **ID**          | F-012 |
| **Priority**    | P2 |
| **Phase**       | Phase 2 (3–6 months) |
| **Type**        | Fullstack |

**Description:** System for patients to leave reviews and ratings.
**Reason for deferral:** Insufficient online patient volume at launch.

---

### F-013: Newsletter / Email Marketing

| Attribute       | Value |
|-----------------|-------|
| **ID**          | F-013 |
| **Priority**    | P2 |
| **Phase**       | Phase 2 (3–6 months) |
| **Type**        | Integration / Marketing |

**Description:** Email newsletter system for patient engagement.
**Reason for deferral:** Focus on SEO and WhatsApp first.

---

## Feature Dependency Graph

```
F-001 (Landing Page + Service Pages)
├── F-002 (Booking via WhatsApp)
├── F-004 (Blog/Articles)
├── F-006 (Floating WA Button) ── depends on ──> F-002
├── F-003 (About Us + Team)
└── F-005 (Contact & Location)
```

---

## Feature Priority Matrix

| ID | Feature | Priority | Phase | Effort | Impact |
|----|---------|----------|-------|--------|--------|
| F-001 | Landing Page + Service Pages | P0 | MVP | High | High |
| F-002 | Booking via WhatsApp | P0 | MVP | Medium | High |
| F-003 | About Us + Team | P0 | MVP | Medium | Medium |
| F-004 | Blog / SEO Content | P1 | MVP | Medium | High |
| F-005 | Contact & Location | P0 | MVP | Low | Medium |
| F-006 | Floating WA Button | P0 | MVP | Low | High |
| F-007 | User Accounts | P2 | Phase 2 | High | Medium |
| F-008 | Payment Gateway | P2 | Phase 2 | High | Medium |
| F-009 | Booking Calendar + DB | P2 | Phase 2 | High | High |
| F-010 | AI Chatbot | P3 | Phase 3 | High | Medium |
| F-011 | Mobile App | P3 | Phase 3 | Very High | Medium |
| F-012 | Review & Rating | P2 | Phase 2 | Medium | Medium |
| F-013 | Newsletter / Email | P2 | Phase 2 | Medium | Low |
