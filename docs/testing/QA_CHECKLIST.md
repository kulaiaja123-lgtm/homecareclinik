# QA Checklist — Klinik Care One Medisline

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0, Features v1.0, API Spec v1.0, Design System v1.0
> **Status:** Production-Ready QA Gate

---

## 1. Checklist Legend

| Symbol | Meaning |
|--------|---------|
| `[ ]` | Not tested |
| `[x]` | Passed |
| `[!]` | Failed (bug filed) |
| `[—]` | Not applicable / skipped |

**Severity Levels:**

| Level | Definition |
|-------|-----------|
| **BLOCKER** | Feature unusable, no workaround. Blocks release. |
| **CRITICAL** | Major feature broken, workaround exists. Blocks release. |
| **MAJOR** | Feature partially broken, acceptable workaround. Does not block MVP. |
| **MINOR** | Cosmetic / UX polish issue. Does not block release. |

---

## 2. Landing Page (F-001)

### 2.1 Hero Section

| # | Test Case | Severity | Device | Result |
|---|-----------|----------|--------|--------|
| LP-001 | Hero banner renders with tagline and primary CTA | CRITICAL | All | `[ ]` |
| LP-002 | CTA button text reads "Konsultasi Gratis Sekarang" | MAJOR | All | `[ ]` |
| LP-003 | CTA button links to booking form or scrolls to booking section | CRITICAL | All | `[ ]` |
| LP-004 | Hero image/background loads within 2.5s on mobile 4G | CRITICAL | Mobile | `[ ]` |
| LP-005 | Hero text is readable over background image (contrast ≥ 4.5:1) | MAJOR | All | `[ ]` |
| LP-006 | Hero section renders correctly at 360px, 375px, 414px, 768px, 1024px, 1280px, 1440px | MAJOR | All | `[ ]` |

### 2.2 Statistics Section

| # | Test Case | Severity | Device | Result |
|---|-----------|----------|--------|--------|
| LP-007 | Statistics section displays patient count, years, doctor count | MAJOR | All | `[ ]` |
| LP-008 | Numbers animate or display correctly | MINOR | All | `[ ]` |
| LP-009 | Statistics are accurate and match content file values | MAJOR | All | `[ ]` |

### 2.3 Service Highlights

| # | Test Case | Severity | Device | Result |
|---|-----------|----------|--------|--------|
| LP-010 | All 5 services displayed with correct icons | CRITICAL | All | `[ ]` |
| LP-011 | Each service card links to correct detail page | CRITICAL | All | `[ ]` |
| LP-012 | Service short descriptions match content data (BR-SV02) | MAJOR | All | `[ ]` |
| LP-013 | Card hover effect: shadow-md + translateY(-4px) | MINOR | Desktop | `[ ]` |

### 2.4 Testimonials

| # | Test Case | Severity | Device | Result |
|---|-----------|----------|--------|--------|
| LP-014 | 2–3 testimonials display correctly | MAJOR | All | `[ ]` |
| LP-015 | Testimonial text is legible and properly formatted | MAJOR | All | `[ ]` |
| LP-016 | Patient names follow privacy rules (initials or consented full names) | CRITICAL | All | `[ ]` |

### 2.5 Service Detail Pages (5 pages)

| # | Test Case | Severity | Device | Result |
|---|-----------|----------|--------|--------|
| SD-001 | `/layanan/home-care` renders with correct content | CRITICAL | All | `[ ]` |
| SD-002 | `/layanan/hospital-care` renders with correct content | CRITICAL | All | `[ ]` |
| SD-003 | `/layanan/emergency-caregiver` renders with correct content | CRITICAL | All | `[ ]` |
| SD-004 | `/layanan/paket-khitan` renders with correct content | CRITICAL | All | `[ ]` |
| SD-005 | `/layanan/infus-vitamin` renders with correct content | CRITICAL | All | `[ ]` |
| SD-006 | Each service page has pricing table visible without interaction (BR-SV03) | CRITICAL | All | `[ ]` |
| SD-007 | Each service page has "Booking Sekarang" CTA | CRITICAL | All | `[ ]` |
| SD-008 | Invalid slug `/layanan/invalid` returns 404 (BR-SV01) | MAJOR | All | `[ ]` |
| SD-009 | Service scope list renders correctly | MAJOR | All | `[ ]` |
| SD-010 | "How to Order" steps render correctly | MAJOR | All | `[ ]` |
| SD-011 | FAQ section renders on each service page | MAJOR | All | `[ ]` |
| SD-012 | Meta title and description set correctly per service (SEO) | MAJOR | Desktop | `[ ]` |

---

## 3. Booking System via WhatsApp (F-002)

### 3.1 Booking Form

| # | Test Case | Severity | Device | Result |
|---|-----------|----------|--------|--------|
| BK-001 | Booking form opens when "Booking Sekarang" is clicked | CRITICAL | All | `[ ]` |
| BK-002 | Dropdown shows all 5 services | CRITICAL | All | `[ ]` |
| BK-003 | Date picker opens and restricts past dates (BR-BK01) | CRITICAL | All | `[ ]` |
| BK-004 | Date picker restricts dates beyond 90 days (BR-BK01) | MAJOR | All | `[ ]` |
| BK-005 | Name field validates 2–100 characters | CRITICAL | All | `[ ]` |
| BK-006 | Phone field validates Indonesian format `08xxxxxxxxx` | CRITICAL | All | `[ ]` |
| BK-007 | Form shows inline error messages in Bahasa Indonesia | MAJOR | All | `[ ]` |
| BK-008 | Form cannot be submitted with empty required fields | CRITICAL | All | `[ ]` |
| BK-009 | Submit button shows loading state during API call | MAJOR | All | `[ ]` |

### 3.2 WhatsApp Redirect

| # | Test Case | Severity | Device | Result |
|---|-----------|----------|--------|--------|
| BK-010 | Form submit redirects to `wa.me/62811666584` (BR-BK03) | CRITICAL | All | `[ ]` |
| BK-011 | WA message contains correct service name, date (DD/MM/YYYY), user name (BR-BK02) | CRITICAL | All | `[ ]` |
| BK-012 | WA message is properly URL-encoded | CRITICAL | All | `[ ]` |
| BK-013 | WA opens in new tab with `noopener,noreferrer` | MAJOR | Desktop | `[ ]` |
| BK-014 | Fallback: shows copyable phone number if WA not installed | CRITICAL | Mobile | `[ ]` |

### 3.3 Service Page Pre-fill

| # | Test Case | Severity | Device | Result |
|---|-----------|----------|--------|--------|
| BK-015 | Booking from service page pre-selects that service in dropdown | MAJOR | All | `[ ]` |
| BK-016 | Analytics event `booking_start` fires when form opens | MAJOR | All | `[ ]` |
| BK-017 | Analytics event `booking_submit` fires on successful submit | MAJOR | All | `[ ]` |

---

## 4. About Us + Team Page (F-003)

| # | Test Case | Severity | Device | Result |
|---|-----------|----------|--------|--------|
| AU-001 | `/tentang-kami` page renders correctly | CRITICAL | All | `[ ]` |
| AU-002 | Clinic profile and history text displayed | MAJOR | All | `[ ]` |
| AU-003 | Vision and mission clearly written | MAJOR | All | `[ ]` |
| AU-004 | Minimum 3 team photos with name and position | CRITICAL | All | `[ ]` |
| AU-005 | Minimum 3 clinic photos displayed | MAJOR | All | `[ ]` |
| AU-006 | Legal documents / certifications displayed | CRITICAL | All | `[ ]` |
| AU-007 | Team photos have alt text (accessibility) | MAJOR | All | `[ ]` |
| AU-008 | Gallery images are optimized (WebP, lazy loaded) | MAJOR | All | `[ ]` |

---

## 5. Blog / Articles (F-004)

| # | Test Case | Severity | Device | Result |
|---|-----------|----------|--------|--------|
| BL-001 | `/blog` listing page displays articles in reverse chronological order (BR-BL03) | CRITICAL | All | `[ ]` |
| BL-002 | Minimum 3 articles published at launch | CRITICAL | All | `[ ]` |
| BL-003 | Each article is 800–1500 words (BR-BL02) | MAJOR | All | `[ ]` |
| BL-004 | Each article contains keyword "Bukittinggi" (BR-BL02) | MAJOR | All | `[ ]` |
| BL-005 | Each article has CTA to booking at end (BR-BL02) | CRITICAL | All | `[ ]` |
| BL-006 | Article meta title (50–60 chars) and description (150–160 chars) set (BR-BL02) | MAJOR | All | `[ ]` |
| BL-007 | Article JSON-LD `Article` schema markup present | MAJOR | All | `[ ]` |
| BL-008 | Invalid blog slug returns 404 (BR-BL01) | MAJOR | All | `[ ]` |
| BL-009 | Blog article images have alt text | MAJOR | All | `[ ]` |
| BL-010 | Related service links work correctly | MAJOR | All | `[ ]` |
| BL-011 | Reading time displayed on article page | MINOR | All | `[ ]` |

---

## 6. Contact & Location Page (F-005)

| # | Test Case | Severity | Device | Result |
|---|-----------|----------|--------|--------|
| CT-001 | `/kontak` page renders correctly | CRITICAL | All | `[ ]` |
| CT-002 | Google Maps embed loads and shows correct location | CRITICAL | All | `[ ]` |
| CT-003 | Address matches: Jalan Moh. Syafei Stasiun, Tarok Dipo, Guguk Panjang, Bukittinggi | CRITICAL | All | `[ ]` |
| CT-004 | Phone number click triggers `tel:+62811666584` | CRITICAL | Mobile | `[ ]` |
| CT-005 | WhatsApp number click triggers `wa.me/62811666584` | CRITICAL | All | `[ ]` |
| CT-006 | Operating hours displayed clearly | MAJOR | All | `[ ]` |
| CT-007 | Contact form validates all fields (BR-CT01) | CRITICAL | All | `[ ]` |
| CT-008 | Contact form submits successfully with valid data | CRITICAL | All | `[ ]` |
| CT-009 | Contact form shows success message after submit | MAJOR | All | `[ ]` |
| CT-010 | Duplicate submission within 60s rejected (BR-CT04) | MAJOR | All | `[ ]` |
| CT-011 | Google Maps "Get Directions" link works | MAJOR | All | `[ ]` |

---

## 7. Floating WhatsApp Button (F-006)

| # | Test Case | Severity | Device | Result |
|---|-----------|----------|--------|--------|
| WA-001 | Floating WA button visible on ALL pages | CRITICAL | All | `[ ]` |
| WA-002 | Button positioned bottom-right (24px from edges) | MAJOR | All | `[ ]` |
| WA-003 | Button color is #25D366 | MAJOR | All | `[ ]` |
| WA-004 | Subtle pulse animation every 5 seconds | MINOR | All | `[ ]` |
| WA-005 | Tooltip "Chat dengan kami" appears on hover | MINOR | Desktop | `[ ]` |
| WA-006 | Click opens WhatsApp with emergency message (BR-BK04) | CRITICAL | All | `[ ]` |
| WA-007 | Emergency message: "Halo Care One Medisline, saya butuh emergency caregiver. Mohon info segera." | CRITICAL | All | `[ ]` |
| WA-008 | Button z-index (50) is above all content | MAJOR | All | `[ ]` |
| WA-009 | Button is not obscured by cookie banners or other overlays | MAJOR | Mobile | `[ ]` |
| WA-010 | Analytics event `wa_click` fires with `source: floating` | MAJOR | All | `[ ]` |

---

## 8. Navigation & Footer

### 8.1 Navigation

| # | Test Case | Severity | Device | Result |
|---|-----------|----------|--------|--------|
| NV-001 | Navbar is sticky on scroll | MAJOR | All | `[ ]` |
| NV-002 | Background blur activates on scroll | MINOR | All | `[ ]` |
| NV-003 | All nav links point to correct routes | CRITICAL | All | `[ ]` |
| NV-004 | Mobile hamburger menu opens/closes correctly | CRITICAL | Mobile | `[ ]` |
| NV-005 | Mobile menu closes on link click | MAJOR | Mobile | `[ ]` |
| NV-006 | Active route highlighted in navigation | MAJOR | All | `[ ]` |
| NV-007 | Keyboard navigation works (Tab through nav items) | MAJOR | Desktop | `[ ]` |

### 8.2 Footer

| # | Test Case | Severity | Device | Result |
|---|-----------|----------|--------|--------|
| FT-001 | Footer displays 4 columns on desktop | MAJOR | Desktop | `[ ]` |
| FT-002 | Footer displays 1 column on mobile | MAJOR | Mobile | `[ ]` |
| FT-003 | All footer links work correctly | MAJOR | All | `[ ]` |
| FT-004 | Social media links present and functional | MAJOR | All | `[ ]` |
| FT-005 | Contact information in footer matches contact page | MAJOR | All | `[ ]` |

---

## 9. Responsive Design

| # | Test Case | Severity | Device | Result |
|---|-----------|----------|--------|--------|
| RD-001 | All pages render correctly at 360px width | CRITICAL | Mobile | `[ ]` |
| RD-002 | All pages render correctly at 375px width | CRITICAL | Mobile | `[ ]` |
| RD-003 | All pages render correctly at 414px width | CRITICAL | Mobile | `[ ]` |
| RD-004 | All pages render correctly at 768px width | CRITICAL | Tablet | `[ ]` |
| RD-005 | All pages render correctly at 1024px width | CRITICAL | Desktop | `[ ]` |
| RD-006 | All pages render correctly at 1280px width | CRITICAL | Desktop | `[ ]` |
| RD-007 | All pages render correctly at 1440px width | MAJOR | Desktop | `[ ]` |
| RD-008 | No horizontal scroll on any viewport | CRITICAL | All | `[ ]` |
| RD-009 | Container max-width is 1280px centered | MAJOR | Desktop | `[ ]` |
| RD-010 | Touch targets are minimum 44x44px on mobile | MAJOR | Mobile | `[ ]` |
| RD-011 | Font size minimum 14px on mobile (accessibility) | MAJOR | Mobile | `[ ]` |

---

## 10. Accessibility (WCAG 2.1 AA)

| # | Test Case | Severity | Device | Result |
|---|-----------|----------|--------|--------|
| AX-001 | Color contrast ≥ 4.5:1 for all text (use axe-core) | CRITICAL | All | `[ ]` |
| AX-002 | All images have descriptive alt text | CRITICAL | All | `[ ]` |
| AX-003 | All buttons and links have ARIA labels where needed | CRITICAL | All | `[ ]` |
| AX-004 | Keyboard navigation works throughout the site | CRITICAL | Desktop | `[ ]` |
| AX-005 | Focus states are visible on all interactive elements | CRITICAL | Desktop | `[ ]` |
| AX-006 | Skip-to-content link present | MAJOR | Desktop | `[ ]` |
| AX-007 | Form inputs have associated labels | CRITICAL | All | `[ ]` |
| AX-008 | Error messages have `role="alert"` | CRITICAL | All | `[ ]` |
| AX-009 | Heading hierarchy: one h1 per page, no skipped levels | MAJOR | All | `[ ]` |
| AX-010 | Decorative icons have `aria-hidden="true"` | MAJOR | All | `[ ]` |
| AX-011 | Language attribute `lang="id"` set on `<html>` | MAJOR | All | `[ ]` |

---

## 11. SEO

| # | Test Case | Severity | Device | Result |
|---|-----------|----------|--------|--------|
| SE-001 | Every page has unique meta title (50–60 chars) | CRITICAL | All | `[ ]` |
| SE-002 | Every page has unique meta description (150–160 chars) | CRITICAL | All | `[ ]` |
| SE-003 | Open Graph tags present on all pages | MAJOR | All | `[ ]` |
| SE-004 | Twitter Card tags present on all pages | MAJOR | All | `[ ]` |
| SE-005 | Canonical URL set on every page | CRITICAL | All | `[ ]` |
| SE-006 | XML sitemap auto-generated and accessible | CRITICAL | All | `[ ]` |
| SE-007 | robots.txt present and correct | CRITICAL | All | `[ ]` |
| SE-008 | `LocalBusiness` / `MedicalBusiness` schema markup on home page | MAJOR | All | `[ ]` |
| SE-009 | `Article` schema markup on blog articles | MAJOR | All | `[ ]` |
| SE-010 | Breadcrumb navigation present on inner pages | MAJOR | All | `[ ]` |
| SE-011 | Internal linking between services and blog articles | MAJOR | All | `[ ]` |
| SE-012 | NAP (Name, Address, Phone) consistent across all pages | CRITICAL | All | `[ ]` |

---

## 12. Security

| # | Test Case | Severity | Device | Result |
|---|-----------|----------|--------|--------|
| SC-001 | HTTPS enforced (HTTP redirects to HTTPS) | CRITICAL | All | `[ ]` |
| SC-002 | Content Security Policy headers present | CRITICAL | All | `[ ]` |
| SC-003 | X-Content-Type-Options: nosniff header present | MAJOR | All | `[ ]` |
| SC-004 | X-Frame-Options: DENY header present | MAJOR | All | `[ ]` |
| SC-005 | No sensitive data exposed in client-side code | CRITICAL | All | `[ ]` |
| SC-006 | API endpoints return proper error responses (no stack traces) | CRITICAL | All | `[ ]` |
| SC-007 | Rate limiting active on all POST endpoints (BR-CT02, BR-BK05, BR-AN03) | CRITICAL | All | `[ ]` |
| SC-008 | XSS payloads rejected by form validation | CRITICAL | All | `[ ]` |
| SC-009 | SQL injection payloads rejected (Prisma parameterized queries) | CRITICAL | All | `[ ]` |
| SC-010 | Referrer-Policy header present | MAJOR | All | `[ ]` |
| SC-011 | Permissions-Policy header present | MINOR | All | `[ ]` |

---

## 13. API Endpoints

| # | Test Case | Severity | Result |
|---|-----------|----------|--------|
| API-001 | POST /api/contact — 201 with valid body | CRITICAL | `[ ]` |
| API-002 | POST /api/contact — 400 with invalid body | CRITICAL | `[ ]` |
| API-003 | POST /api/contact — 409 duplicate submission | MAJOR | `[ ]` |
| API-004 | POST /api/contact — 429 rate limit exceeded | MAJOR | `[ ]` |
| API-005 | POST /api/booking — 201 with valid body + correct WA URL | CRITICAL | `[ ]` |
| API-006 | POST /api/booking — 400 with invalid service | CRITICAL | `[ ]` |
| API-007 | POST /api/booking — 400 with past date | CRITICAL | `[ ]` |
| API-008 | POST /api/booking — 400 with date > 90 days | MAJOR | `[ ]` |
| API-009 | POST /api/booking — 429 rate limit exceeded | MAJOR | `[ ]` |
| API-010 | POST /api/analytics/events — 200 single event | CRITICAL | `[ ]` |
| API-011 | POST /api/analytics/events — 200 batch events | CRITICAL | `[ ]` |
| API-012 | POST /api/analytics/events — 400 invalid event name | MAJOR | `[ ]` |
| API-013 | POST /api/analytics/events — 429 rate limit exceeded | MAJOR | `[ ]` |
| API-014 | GET /api/services — 200 returns all 5 services | CRITICAL | `[ ]` |
| API-015 | GET /api/services/:slug — 200 valid slug | CRITICAL | `[ ]` |
| API-016 | GET /api/services/:slug — 404 invalid slug | MAJOR | `[ ]` |
| API-017 | GET /api/blog — 200 returns article listing | CRITICAL | `[ ]` |
| API-018 | GET /api/blog/:slug — 200 valid slug | CRITICAL | `[ ]` |
| API-019 | GET /api/blog/:slug — 404 invalid slug | MAJOR | `[ ]` |
| API-020 | All API responses follow standard format (`success`, `data`, `meta`) | MAJOR | `[ ]` |

---

## 14. Cross-Browser Compatibility

| # | Browser | Device | Test Case | Result |
|---|---------|--------|-----------|--------|
| CB-001 | Chrome (latest) | Desktop | Full site walkthrough | `[ ]` |
| CB-002 | Firefox (latest) | Desktop | Full site walkthrough | `[ ]` |
| CB-003 | Safari (latest) | Desktop | Full site walkthrough | `[ ]` |
| CB-004 | Edge (latest) | Desktop | Full site walkthrough | `[ ]` |
| CB-005 | Chrome (Android) | Mobile | Full site walkthrough | `[ ]` |
| CB-006 | Safari (iOS) | Mobile | Full site walkthrough | `[ ]` |
| CB-007 | Samsung Internet | Mobile | Full site walkthrough | `[ ]` |

---

## 15. Sign-Off

| Role | Name | Date | Status |
|------|------|------|--------|
| QA Lead | | | `[ ]` Approved / `[!]` Conditional |
| Product Owner | | | `[ ]` Approved / `[!]` Conditional |
| Developer Lead | | | `[ ]` Approved / `[!]` Conditional |
| Client | | | `[ ]` Approved / `[!]` Conditional |
