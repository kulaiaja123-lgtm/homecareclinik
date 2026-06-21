# User Personas — Klinik Care One Medisline Website

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0 (19 Juni 2026)

---

## Target Market Segments

| Segment | Demographics | Core Pain Point |
|---------|-------------|-----------------|
| Anak Merantau (Migrant Children) | 25–40 years, working outside city/island | Worried about elderly parents, needs professional medical companionship for them |
| Ibu Rumah Tangga (Housewives) | 30–50 years, managing family | Needs practical at-home services (circumcision, IV drip, homecare) |
| Pasien Pasca-Rawat (Post-Care Patients) | 35–65 years, recently discharged from hospital | Needs continued care without repeated hospital visits |
| Wisatawan/Lokal Emergency (Tourists/Local Emergency) | All ages | Needs urgent caregiver, unfamiliar with local health network |

---

## Persona P-001: "Rina — Anak Merantau"

| Attribute | Detail |
|-----------|--------|
| **ID** | P-001 |
| **Name** | Rina |
| **Age** | 28 |
| **Occupation** | Private employee in Jakarta |
| **Location** | Jakarta (parents in Bukittinggi) |
| **Device** | Smartphone (100% mobile) |
| **Access Time** | 20:00–23:00 WIB (after work hours) |
| **Tech Literacy** | High |

### Scenario
Rina's elderly mother in Bukittinggi frequently falls. Rina searches Google for "home care Bukittinggi" to find a trustworthy home care service for her mother.

### Pain Points
- Lives far away, cannot physically assist parents
- Cannot verify clinic trustworthiness remotely
- Needs transparent pricing to budget from afar
- Needs easy booking without phone calls during work hours

### Needs from Website
- Team photos to establish trust
- Patient testimonials for social proof
- Transparent pricing tables
- WhatsApp booking (async communication, no phone call needed)
- WA update capability for care status reports

### Key Pages
1. `/` (Home) — first impression, trust signals
2. `/layanan/home-care` — service details, pricing
3. `/tentang-kami` — team credentials, clinic legitimacy
4. `/booking` or floating WA — conversion action

### Success Criteria for This Persona
- [ ] Can find home care service info within 30 seconds
- [ ] Can see team photos and credentials
- [ ] Can book via WhatsApp without making a phone call
- [ ] Pricing is clearly visible without needing to ask

---

## Persona P-002: "Dewi — Ibu Praktis"

| Attribute | Detail |
|-----------|--------|
| **ID** | P-002 |
| **Name** | Dewi |
| **Age** | 35 |
| **Occupation** | Housewife |
| **Location** | Bukittinggi |
| **Device** | Smartphone |
| **Access Time** | 10:00–14:00 WIB |
| **Tech Literacy** | Medium |

### Scenario
Dewi's child needs circumcision. She wants a clear package with transparent pricing, flexible scheduling, and the option for the medical team to come to her home.

### Pain Points
- Wants complete pricing upfront (no hidden costs)
- Needs flexible scheduling around family routine
- Prefers at-home service for child's comfort
- Wants to see documentation of previous procedures

### Needs from Website
- Complete circumcision package with itemized pricing
- Photo documentation of previous procedures
- Easy scheduling via WhatsApp
- Clear preparation guidelines

### Key Pages
1. `/layanan/paket-khitan` — package details, pricing, photos
2. `/booking` or floating WA — book appointment
3. `/tentang-kami` — verify clinic credibility

### Success Criteria for This Persona
- [ ] Package pricing is complete and transparent
- [ ] Can see documentation photos of the procedure
- [ ] Can book a specific date via WhatsApp
- [ ] Preparation instructions are clearly stated

---

## Persona P-003: "Pak Budi — Pasien Pasca-Rawat"

| Attribute | Detail |
|-----------|--------|
| **ID** | P-003 |
| **Name** | Pak Budi |
| **Age** | 58 |
| **Occupation** | Retiree |
| **Location** | Bukittinggi |
| **Device** | Smartphone (assisted by children) |
| **Access Time** | Morning / afternoon, often assisted by children |
| **Tech Literacy** | Low |

### Scenario
Pak Budi was recently discharged from the hospital. He needs wound care and vitamin IV drips at home. His children help him find a home care service.

### Pain Points
- Difficulty navigating complex websites
- Needs immediate, clear contact information
- Requires trust signals (certifications, legality)
- Prefers direct phone call or having children book for him

### Needs from Website
- One-click phone number (tel: link)
- One-click WhatsApp (wa.me link)
- Clear certifications and legal documents displayed
- Simple, large-text layout
- Minimal steps to contact

### Key Pages
1. `/kontak` — phone number, WhatsApp, address
2. `/layanan/home-care` or `/layanan/infus-vitamin` — specific services needed
3. `/tentang-kami` — legal documents, certifications

### Success Criteria for This Persona
- [ ] Phone number is clickable and immediately dials
- [ ] WhatsApp button is prominent and easy to tap
- [ ] Certifications and legal docs are visible
- [ ] Text is large enough to read without zooming (min 14px)
- [ ] Contact info is reachable in 1 tap from any page

---

## Persona-Page Mapping Matrix

| Persona | `/` | `/layanan/*` | `/tentang-kami` | `/blog` | `/kontak` | `/booking` |
|---------|-----|--------------|-----------------|---------|-----------|------------|
| P-001 (Rina) | ★★★ | ★★★ Home Care | ★★★ | ★★ | ★ | ★★★ |
| P-002 (Dewi) | ★★ | ★★★ Khitan | ★★ | ★ | ★ | ★★★ |
| P-003 (Pak Budi) | ★★ | ★★ Home Care, Infus | ★★★ | — | ★★★ | ★ |

> ★★★ = Primary page, ★★ = Secondary, ★ = Tertiary, — = Unlikely

---

## Device & Access Pattern

| Persona | Primary Device | Screen Size | Connection | Peak Hours |
|---------|---------------|-------------|------------|------------|
| P-001 (Rina) | Mobile | 360–414px | 4G/WiFi | 20:00–23:00 |
| P-002 (Dewi) | Mobile | 360–414px | WiFi | 10:00–14:00 |
| P-003 (Pak Budi) | Mobile (assisted) | 360–414px | WiFi | 08:00–14:00 |

> **Implication:** Mobile-first design is non-negotiable. 70%+ traffic will be mobile. All CTAs must be thumb-reachable.

---

## Persona-to-Feature Mapping

| Persona | Primary Features | Secondary Features |
|---------|-----------------|-------------------|
| P-001 (Rina) | F-001, F-002, F-003 | F-004, F-006 |
| P-002 (Dewi) | F-001, F-002, F-006 | F-003 |
| P-003 (Pak Budi) | F-005, F-006, F-003 | F-001 |

---

## Persona-to-User Flow Mapping

| Persona | Primary Flow | Secondary Flow |
|---------|-------------|---------------|
| P-001 (Rina) | UF-003 (Research & Trust) → UF-001 (Booking) | UF-006 (Blog SEO) |
| P-002 (Dewi) | UF-004 (Service-Specific Search) | UF-001 (Booking) |
| P-003 (Pak Budi) | UF-005 (Contact & Location) | UF-002 (Emergency) |
