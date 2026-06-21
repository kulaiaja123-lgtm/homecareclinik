# Acceptance Criteria — Klinik Care One Medisline Website MVP

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0 (19 Juni 2026)
> **Format:** Given/When/Then (BDD-style) + Checklist

---

## F-001: Landing Page + Service Pages

### AC-001.1: Hero Banner Responsiveness
- [ ] **Given** a user visits the homepage on mobile (< 640px), **When** the hero banner loads, **Then** the tagline is readable (>= 32px), CTA button is thumb-reachable, and no horizontal scrolling occurs
- [ ] **Given** a user visits the homepage on desktop (> 1024px), **When** the hero banner loads, **Then** the tagline displays at 48px, CTA is center-aligned, and the layout uses full container width (max 1280px)

### AC-001.2: Service Highlight Cards
- [ ] All 5 services (Home Care, Hospital Care, Emergency Caregiver, Paket Khitan, Infus Vitamin) are displayed with unique icons and short descriptions
- [ ] Each service card links to its respective detail page (`/layanan/[service-slug]`)
- [ ] Card hover effect: `shadow-md` + `translateY(-4px)` on desktop

### AC-001.3: Service Detail Pages Exist
- [ ] Each of the 5 services has a separate, accessible route
- [ ] Each service page contains: service description, scope of service, pricing table, and a "Booking Sekarang" CTA
- [ ] Pricing table is transparent (shows actual prices or "Hubungi kami" with explanation)

### AC-001.4: Statistics Section
- [ ] Homepage displays at minimum: number of patients served, year established, number of doctors
- [ ] Statistics section is visible without scrolling on desktop (above the fold or immediately after hero)

### AC-001.5: Testimonials
- [ ] Homepage displays 2-3 patient testimonials
- [ ] Each testimonial includes: patient name (or initials for privacy), quote text
- [ ] Patient photo is optional (displayed if available)

### AC-001.6: Footer
- [ ] Footer displays on all pages with 4 columns on desktop, 1 column on mobile
- [ ] Footer contains: clinic info, quick links, services list, contact details, social media links
- [ ] Copyright notice is present with current year

---

## F-002: Booking System via WhatsApp

### AC-002.1: Floating WA Button Visibility
- [ ] **Given** a user is on any page, **When** the page loads, **Then** the floating WhatsApp button is visible at bottom-right (`bottom: 24px`, `right: 24px`)
- [ ] Button color is `#25D366` with WhatsApp icon
- [ ] Button has a subtle pulse animation every 5 seconds
- [ ] Hover tooltip displays "Chat dengan kami"

### AC-002.2: Booking Form
- [ ] **Given** a user clicks "Booking Sekarang" on any service page or CTA, **When** the booking form modal appears, **Then** it contains: service dropdown (5 options), date picker, name input, phone number input, and "Kirim via WhatsApp" submit button
- [ ] All fields are required (validation prevents empty submission)
- [ ] If triggered from a service page, the service dropdown is pre-selected with that service

### AC-002.3: WhatsApp Redirect
- [ ] **Given** a user fills the form and clicks "Kirim via WhatsApp", **When** the button is clicked, **Then** the browser opens `https://wa.me/62811666584?text=[encoded_template_message]`
- [ ] The template message contains: service name, date, user name (URL-encoded)
- [ ] Message format: `Halo Care One Medisline, saya ingin booking [LAYANAN] untuk tanggal [TANGGAL]. Nama: [NAMA]. Terima kasih.`

### AC-002.4: WhatsApp Fallback
- [ ] **Given** WhatsApp is not installed on the user's device, **When** the redirect is attempted, **Then** the phone number `0811 666 584` is displayed with a "Copy" button as fallback

### AC-002.5: Target Number
- [ ] All WhatsApp links point to `+62811666584` (international format)
- [ ] No other WhatsApp numbers are used across the site

---

## F-003: About Us + Team Page

### AC-003.1: Team Photos
- [ ] **Given** a user visits `/tentang-kami`, **When** the team section loads, **Then** at minimum 3 team member photos are displayed (doctors and nurses)
- [ ] Each photo includes: name, position/title, and specialization (if applicable)

### AC-003.2: Clinic Gallery
- [ ] At minimum 3 clinic photos are displayed (interior, waiting room, treatment room)
- [ ] Photos are displayed in a gallery format (grid or carousel)

### AC-003.3: Legal Documents
- [ ] Legal documents (practice license, STR, certifications) are displayed as images/scans
- [ ] Documents are clearly legible

### AC-003.4: Vision & Mission
- [ ] Clinic vision statement is displayed
- [ ] Clinic mission statement is displayed (list format)

### AC-003.5: Clinic History
- [ ] A brief history of the clinic is included (200-400 words)

---

## F-004: Blog / Health Articles

### AC-004.1: Minimum Articles at Launch
- [ ] **Given** the website is launched, **When** a user visits `/blog`, **Then** at minimum 3 published articles are visible
- [ ] Each article is 800-1,500 words

### AC-004.2: Local SEO Keywords
- [ ] Each article contains local keywords: "Bukittinggi", "home care Bukittinggi", or other geo-specific terms
- [ ] Keywords are naturally integrated (not keyword-stuffed)

### AC-004.3: SEO Meta Tags
- [ ] Each article has a unique meta title (50-60 characters)
- [ ] Each article has a unique meta description (150-160 characters)
- [ ] Open Graph tags are set for social sharing

### AC-004.4: Schema Markup
- [ ] Each article page includes `Article` schema markup (JSON-LD)
- [ ] Schema includes: headline, author, datePublished, image, publisher

### AC-004.5: CTA in Articles
- [ ] Every article ends with a CTA directing the reader to book a service or contact via WhatsApp

### AC-004.6: Blog Listing Page
- [ ] `/blog` displays all articles in reverse chronological order
- [ ] Each listing shows: title, excerpt (100-150 chars), publish date, featured image

---

## F-005: Contact & Location Page

### AC-005.1: Google Maps Embed
- [ ] **Given** a user visits `/kontak`, **When** the page loads, **Then** a Google Maps iframe is displayed showing the clinic location (Jalan Moh. Syafei Stasiun, Tarok Dipo, Guguk Panjang, Bukittinggi)
- [ ] Map is interactive (pan, zoom)

### AC-005.2: Click-to-Call
- [ ] **Given** a user views the phone number on the contact page, **When** the user taps the phone number on mobile, **Then** the device's phone app opens with `0811 666 584` pre-dialed
- [ ] Implementation: `<a href="tel:+62811666584">`

### AC-005.3: Click-to-WhatsApp
- [ ] **Given** a user views the WhatsApp number on the contact page, **When** the user taps the WhatsApp link, **Then** WhatsApp opens with a pre-filled message
- [ ] Implementation: `wa.me/62811666584?text=...`

### AC-005.4: Operating Hours
- [ ] Clinic operating hours are displayed clearly
- [ ] Format is human-readable (e.g., "Senin-Sabtu: 08:00-20:00 WIB")

### AC-005.5: Contact Form
- [ ] Contact form contains: name, email, message fields
- [ ] On submit: redirects to email client or sends to admin email
- [ ] Form has client-side and server-side validation

---

## F-006: Floating WhatsApp Button

### AC-006.1: Global Presence
- [ ] **Given** any page on the website, **When** the page loads, **Then** the floating WA button is present and functional
- [ ] Button does not overlap with footer content on mobile

### AC-006.2: Visual Specs
- [ ] Color: `#25D366`
- [ ] Icon: WhatsApp logo
- [ ] Position: `fixed`, `bottom: 24px`, `right: 24px`
- [ ] Z-index: above all other content
- [ ] Pulse animation: subtle, every 5 seconds

### AC-006.3: Interaction
- [ ] Click: Opens WhatsApp with target number `+62811666584`
- [ ] Hover (desktop): Tooltip shows "Chat dengan kami"
- [ ] Tap (mobile): Directly opens WhatsApp

---

## Cross-Cutting Acceptance Criteria

### AC-X01: Performance

| Metric | Target | Test Tool |
|--------|--------|-----------|
| Largest Contentful Paint (LCP) | < 2.5 seconds | Lighthouse |
| First Contentful Paint (FCP) | < 1.8 seconds | Lighthouse |
| Time to Interactive (TTI) | < 3.8 seconds | Lighthouse |
| Cumulative Layout Shift (CLS) | < 0.1 | Lighthouse |
| Total page size | < 1 MB | DevTools Network |
| Mobile PageSpeed Insights | > 90 | PageSpeed Insights |
| Desktop PageSpeed Insights | > 95 | PageSpeed Insights |

- [ ] All metrics pass on mobile (3G throttle)
- [ ] All metrics pass on desktop

### AC-X02: SEO

- [ ] Every page has unique meta title and description
- [ ] Open Graph and Twitter Card tags on every page
- [ ] XML sitemap is auto-generated and accessible at `/sitemap.xml`
- [ ] `robots.txt` allows all crawlers, disallows admin routes
- [ ] Every page has a canonical URL
- [ ] All images have descriptive alt text
- [ ] Schema markup: `LocalBusiness`, `MedicalBusiness` on homepage
- [ ] Internal linking: navigation, breadcrumbs, related articles

### AC-X03: Security

- [ ] SSL/HTTPS is active (Let's Encrypt)
- [ ] HTTP redirects to HTTPS
- [ ] Content Security Policy (CSP) headers are set
- [ ] Form validation on both client and server side
- [ ] No sensitive data exposed in client-side code
- [ ] Dependencies are up to date (no known vulnerabilities)

### AC-X04: Accessibility

- [ ] Color contrast ratio >= 4.5:1 for all text
- [ ] All images have alt text
- [ ] ARIA labels on all buttons and interactive links
- [ ] Keyboard navigation works on all pages
- [ ] Focus states are clearly visible
- [ ] Minimum font size: 14px

### AC-X05: Responsive Design

- [ ] Mobile-first design approach
- [ ] Breakpoints: mobile (< 640px), tablet (640-1024px), desktop (> 1024px)
- [ ] Max container width: 1280px (centered)
- [ ] Section padding: 64px desktop, 40px mobile
- [ ] 12-column grid system (Tailwind CSS)
- [ ] No horizontal scrolling on any device

### AC-X06: Analytics

- [ ] Google Analytics 4 is installed and tracking
- [ ] Custom events tracked: `wa_click`, `booking_start`, `booking_submit`, `phone_click`, `service_view`, `blog_read`
- [ ] Google Search Console is verified
- [ ] Sitemap submitted to Search Console

---

## Acceptance Criteria Traceability Matrix

| AC ID | Feature | Task | User Flow | Persona |
|-------|---------|------|-----------|---------|
| AC-001.1 | F-001 | TASK-007 | UF-001, UF-003 | P-001, P-002, P-003 |
| AC-001.2 | F-001 | TASK-007, TASK-008 | UF-001, UF-004 | P-001, P-002 |
| AC-001.3 | F-001 | TASK-008 | UF-004 | P-002, P-003 |
| AC-001.4 | F-001 | TASK-007 | UF-003 | P-001 |
| AC-001.5 | F-001 | TASK-007 | UF-003 | P-001, P-003 |
| AC-001.6 | F-001 | TASK-006 | All flows | All personas |
| AC-002.1 | F-002, F-006 | TASK-010 | UF-002 | All personas |
| AC-002.2 | F-002 | TASK-009 | UF-001, UF-004 | P-001, P-002 |
| AC-002.3 | F-002 | TASK-009 | UF-001, UF-004 | P-001, P-002 |
| AC-002.4 | F-002 | TASK-009 | UF-001 | P-003 |
| AC-002.5 | F-002 | TASK-009, TASK-010 | All flows | All personas |
| AC-003.1 | F-003 | TASK-011 | UF-003 | P-001, P-003 |
| AC-003.2 | F-003 | TASK-011 | UF-003 | P-001, P-003 |
| AC-003.3 | F-003 | TASK-011 | UF-003 | P-003 |
| AC-003.4 | F-003 | TASK-011 | UF-003 | P-001 |
| AC-003.5 | F-003 | TASK-011 | UF-003 | P-001 |
| AC-004.1 | F-004 | TASK-012 | UF-006 | All personas |
| AC-004.2 | F-004 | TASK-012, TASK-014 | UF-006 | P-001 |
| AC-004.3 | F-004 | TASK-014 | UF-006 | — |
| AC-004.4 | F-004 | TASK-014 | UF-006 | — |
| AC-004.5 | F-004 | TASK-012 | UF-006 | All personas |
| AC-004.6 | F-004 | TASK-012 | UF-006 | All personas |
| AC-005.1 | F-005 | TASK-013 | UF-005 | P-003 |
| AC-005.2 | F-005 | TASK-013 | UF-005 | P-003 |
| AC-005.3 | F-005 | TASK-013 | UF-005 | P-003 |
| AC-005.4 | F-005 | TASK-013 | UF-005 | P-003 |
| AC-005.5 | F-005 | TASK-013 | UF-005 | P-001, P-002 |
| AC-006.1 | F-006 | TASK-010 | UF-002 | All personas |
| AC-006.2 | F-006 | TASK-010 | UF-002 | All personas |
| AC-006.3 | F-006 | TASK-010 | UF-002 | All personas |
| AC-X01 | Cross-cutting | TASK-017 | All flows | All personas |
| AC-X02 | Cross-cutting | TASK-014, TASK-018 | All flows | — |
| AC-X03 | Cross-cutting | TASK-019 | All flows | — |
| AC-X04 | Cross-cutting | TASK-016 | All flows | P-003 |
| AC-X05 | Cross-cutting | TASK-016 | All flows | All personas |
| AC-X06 | Cross-cutting | TASK-015 | All flows | — |
