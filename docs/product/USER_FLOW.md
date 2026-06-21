# User Flows — Klinik Care One Medisline Website

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0 (19 Juni 2026)

---

## UF-001: Primary Conversion Flow (Visitor → WhatsApp Booking)

| Attribute | Value |
|-----------|-------|
| **ID** | UF-001 |
| **Trigger** | User arrives from Google search, Instagram, or direct URL |
| **Goal** | Convert visitor to WhatsApp chat with clinic admin |
| **Personas** | P-001, P-002, P-003 |
| **Features** | F-001, F-002 |
| **Conversion** | WhatsApp chat initiated |

```
[Entry Point: Google / Instagram / Direct]
           │
           ▼
    [Landing Page /]
           │
    ┌──────┼──────┐
    │      │      │
    ▼      ▼      ▼
 [Service] [About] [Contact]
  Page     Us      Page
    │      │      │
    ▼      ▼      │
 [Service  [Team & │
  Detail]  Legal]  │
    │      │      │
    └──────┼──────┘
           │
           ▼
   [CTA: "Booking Sekarang"]
           │
           ▼
   [Booking Form Modal]
   ├─ Select Service (dropdown)
   ├─ Select Date (date picker)
   ├─ Enter Name (text input)
   └─ Enter Phone (text input)
           │
           ▼
   [Click "Kirim via WhatsApp"]
           │
           ▼
   [Generate wa.me URL with params]
           │
           ▼
   [Redirect to WhatsApp]
   URL: https://wa.me/62811666584?text=...
           │
      ┌────┴────┐
      ▼         ▼
  [WA Opens] [WA Not Installed]
      │         │
      ▼         ▼
  [Chat with  [Show copyable
   Admin]      phone number]
      │
      ▼
  ✅ CONVERSION
```

---

## UF-002: Emergency Booking Flow (Fast Path)

| Attribute | Value |
|-----------|-------|
| **ID** | UF-002 |
| **Trigger** | User needs urgent/emergency caregiver |
| **Goal** | Minimize steps to WhatsApp contact |
| **Personas** | P-001, P-003 (or their family members) |
| **Features** | F-006, F-002 |
| **Conversion** | 1-tap WhatsApp chat |

```
[Entry Point: Any Page]
           │
           ▼
   [Floating WA Button] ← Always visible, bottom-right
           │
           ▼
   [Direct WhatsApp Redirect]
   URL: https://wa.me/62811666584?text=Halo%20Care%20One%20Medisline%2C%20
        saya%20butuh%20emergency%20caregiver.%20Mohon%20info%20segera.
           │
           ▼
   [WhatsApp Opens → Chat Admin]
           │
           ▼
   ✅ CONVERSION (1-tap)
```

---

## UF-003: Research & Trust-Building Flow

| Attribute | Value |
|-----------|-------|
| **ID** | UF-003 |
| **Trigger** | User is evaluating whether Care One is trustworthy |
| **Goal** | Build confidence through transparency, credentials, and social proof |
| **Personas** | P-001 (Rina — evaluating remotely for parents) |
| **Features** | F-001, F-003, F-004 |
| **Conversion** | Trust established → Booking |

```
[Entry Point: Google → /]
           │
           ▼
   [Landing Page — Hero Section]
   Scan tagline + CTA
           │
           ▼
   [Statistics Section]
   Patients served, years, doctors
           │
           ▼
   [About Us /tentang-kami]
   ├─ Clinic profile & history
   ├─ Vision & mission
   ├─ Team photos (doctors & nurses)
   ├─ Clinic gallery
   └─ Legal documents & certifications
           │
           ▼
   [Service Detail Page]
   ├─ Scope of service
   ├─ Transparent pricing
   └─ How to order
           │
           ▼
   [Blog Articles]
   ├─ Educational content
   └─ CTA at end of article
           │
           ▼
   [Decision Made → Booking]
   │
   ├─→ [Form Booking] → [WhatsApp]
   └─→ [Floating WA Button] → [WhatsApp]
           │
           ▼
   ✅ CONVERSION
```

---

## UF-004: Service-Specific Search Flow

| Attribute | Value |
|-----------|-------|
| **ID** | UF-004 |
| **Trigger** | User searches for a specific service (e.g., "paket khitan Bukittinggi") |
| **Goal** | Land directly on service page, find pricing, and book |
| **Personas** | P-002 (Dewi — looking for circumcision package) |
| **Features** | F-001, F-002 |
| **Conversion** | Service page → Booking form → WhatsApp |

```
[Entry Point: Google → /layanan/paket-khitan]
           │
           ▼
   [Service Detail Page]
   ├─ Service description
   ├─ Package pricing table
   ├─ Photo documentation
   ├─ Preparation guidelines
   └─ CTA "Booking Sekarang"
           │
           ▼
   [Click "Booking Sekarang"]
           │
           ▼
   [Booking Form — Pre-filled Service]
   Service: Paket Khitan (auto-selected)
   Date: [User selects]
   Name: [User enters]
   Phone: [User enters]
           │
           ▼
   [WhatsApp Redirect with Pre-filled Message]
           │
           ▼
   ✅ CONVERSION
```

---

## UF-005: Contact & Location Flow

| Attribute | Value |
|-----------|-------|
| **ID** | UF-005 |
| **Trigger** | User wants to visit the clinic or call directly |
| **Goal** | Provide immediate contact options and directions |
| **Personas** | P-003 (Pak Budi — prefers phone/direct contact) |
| **Features** | F-005 |
| **Conversion** | Call / WhatsApp / Visit |

```
[Entry Point: Any Page → /kontak]
           │
           ▼
   [Contact Page]
   ├─ Google Maps embed (with directions link)
   ├─ Full address
   ├─ Phone number (click-to-call: tel:+62811666584)
   ├─ WhatsApp (click-to-chat: wa.me/62811666584)
   ├─ Email (if available)
   ├─ Operating hours
   └─ Contact form (name, email, message)
           │
    ┌──────┼──────┐
    ▼      ▼      ▼
 [Call]  [WA]  [Visit]
  tel:   wa.me  Google Maps
         URL    Directions
    │      │      │
    ▼      ▼      ▼
  ✅      ✅      ✅
```

---

## UF-006: Blog SEO Entry Flow

| Attribute | Value |
|-----------|-------|
| **ID** | UF-006 |
| **Trigger** | User finds blog article via Google organic search |
| **Goal** | Educate user → build trust → convert to booking |
| **Personas** | All personas |
| **Features** | F-004, F-001, F-002 |
| **Conversion** | Blog → Service page → Booking |

```
[Entry Point: Google → /blog/[slug]]
           │
           ▼
   [Blog Article Page]
   ├─ Article content (800–1500 words)
   ├─ Related service links (internal linking)
   ├─ CTA at end of article
   └─ Schema markup (Article rich snippet)
           │
    ┌──────┴──────┐
    ▼             ▼
 [Service Page]  [Direct Booking]
    │             │
    ▼             ▼
 [Research]    [WhatsApp]
    │             │
    ▼             ▼
 [Booking]     ✅ CONVERSION
    │
    ▼
 ✅ CONVERSION
```

---

## Flow-to-Feature Mapping

| User Flow | Primary Features | Conversion Point |
|-----------|-----------------|-----------------|
| UF-001 | F-001, F-002 | WhatsApp redirect from form |
| UF-002 | F-006, F-002 | Floating WA button (1-tap) |
| UF-003 | F-001, F-003, F-004 | Trust → Booking |
| UF-004 | F-001, F-002 | Service page → Booking |
| UF-005 | F-005 | Call / WA / Visit |
| UF-006 | F-004, F-001, F-002 | Blog → Service → Booking |

---

## Flow-to-Task Mapping

| User Flow | Implementation Tasks |
|-----------|---------------------|
| UF-001 | TASK-007, TASK-008, TASK-009 |
| UF-002 | TASK-010, TASK-009 |
| UF-003 | TASK-007, TASK-011, TASK-012 |
| UF-004 | TASK-008, TASK-009 |
| UF-005 | TASK-013 |
| UF-006 | TASK-012, TASK-014 |

---

## Exit Points & Recovery

| Exit Point | Recovery Strategy |
|------------|-------------------|
| User leaves without booking | Retargeting via Google Ads (Phase 2) |
| WA not installed | Show copyable phone number as fallback |
| User bounces from service page | Ensure pricing is above the fold, clear CTA |
| Blog reader doesn't convert | CTA at end of every article, related service links |
| Contact page doesn't convert | Contact form as secondary option |

---

## Analytics Events per Flow

| User Flow | Events Triggered |
|-----------|-----------------|
| UF-001 | `service_view` → `booking_start` → `booking_submit` → `wa_click` |
| UF-002 | `wa_click` |
| UF-003 | `service_view` → `wa_click` or `booking_submit` |
| UF-004 | `service_view` → `booking_start` → `booking_submit` |
| UF-005 | `phone_click` or `wa_click` |
| UF-006 | `blog_read` → `service_view` → `booking_submit` |
