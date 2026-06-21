# E2E Test Specification — Klinik Care One Medisline

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0, Features v1.0, User Flows v1.0, API Spec v1.0
> **Framework:** Playwright
> **Target:** All critical user flows automated

---

## 1. Test Setup

### 1.1 Tooling

| Tool | Purpose |
|------|---------|
| **Playwright** | E2E test runner (multi-browser, multi-device) |
| **@playwright/test** | Test configuration and assertions |
| **playwright-msw** | API mocking for deterministic tests |

### 1.2 Configuration

```typescript
// playwright.config.ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    baseURL: process.env.BASE_URL ?? "http://localhost:3000",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile-chrome", use: { ...devices["Pixel 5"] } },
    { name: "mobile-safari", use: { ...devices["iPhone 13"] } },
    { name: "tablet", use: { viewport: { width: 768, height: 1024 } } },
  ],
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
  },
});
```

### 1.3 File Structure

```
e2e/
├── fixtures/
│   └── base.fixture.ts
├── helpers/
│   ├── wa-helpers.ts
│   └── api-helpers.ts
├── landing-page.spec.ts
├── service-pages.spec.ts
├── booking-flow.spec.ts
├── about-us.spec.ts
├── blog.spec.ts
├── contact.spec.ts
├── floating-wa.spec.ts
├── navigation.spec.ts
├── accessibility.spec.ts
├── seo.spec.ts
├── security.spec.ts
├── api/
│   ├── contact-api.spec.ts
│   ├── booking-api.spec.ts
│   ├── analytics-api.spec.ts
│   ├── services-api.spec.ts
│   └── blog-api.spec.ts
└── visual/
    └── visual-regression.spec.ts
```

### 1.4 Test Naming Convention

```typescript
test.describe("[Feature Name]", () => {
  test("[UF-XXX] [scenario description]", async ({ page }) => {
    // test body
  });
});
```

---

## 2. Landing Page Tests — `landing-page.spec.ts`

### 2.1 Hero Section

| # | Test ID | Scenario | Steps | Expected |
|---|---------|----------|-------|----------|
| E2E-LP-001 | UF-001 | Hero renders with tagline and CTA | Navigate to `/` | H1 visible, CTA button visible with text "Konsultasi Gratis Sekarang" |
| E2E-LP-002 | UF-001 | CTA scrolls to booking or opens form | Click CTA button | Booking form visible or scroll to booking section |
| E2E-LP-003 | UF-003 | Statistics section visible | Scroll to stats section | 3+ stat items visible with numbers |

### 2.2 Service Highlights

| # | Test ID | Scenario | Steps | Expected |
|---|---------|----------|-------|----------|
| E2E-LP-004 | UF-001 | 5 service cards rendered | Scroll to services section | 5 cards visible with icons and descriptions |
| E2E-LP-005 | UF-001 | Service card navigates to detail | Click "Home Care" card | Navigates to `/layanan/home-care` |
| E2E-LP-006 | UF-001 | All 5 service cards link correctly | Click each card sequentially | Each navigates to correct `/layanan/[slug]` |

### 2.3 Testimonials

| # | Test ID | Scenario | Steps | Expected |
|---|---------|----------|-------|----------|
| E2E-LP-007 | UF-003 | Testimonials section visible | Scroll to testimonials | 2–3 testimonial cards visible |
| E2E-LP-008 | UF-003 | Testimonials contain text | Inspect testimonial elements | Each has quote text, patient name/initial |

---

## 3. Service Detail Pages — `service-pages.spec.ts`

| # | Test ID | Scenario | Steps | Expected |
|---|---------|----------|-------|----------|
| E2E-SD-001 | UF-004 | Home Care page loads | Navigate to `/layanan/home-care` | Page title "Home Care", content renders |
| E2E-SD-002 | UF-004 | Hospital Care page loads | Navigate to `/layanan/hospital-care` | Page renders correctly |
| E2E-SD-003 | UF-004 | Emergency Caregiver page loads | Navigate to `/layanan/emergency-caregiver` | Page renders correctly |
| E2E-SD-004 | UF-004 | Paket Khitan page loads | Navigate to `/layanan/paket-khitan` | Page renders correctly |
| E2E-SD-005 | UF-004 | Infus Vitamin page loads | Navigate to `/layanan/infus-vitamin` | Page renders correctly |
| E2E-SD-006 | UF-004 | Pricing table visible on each page | Visit all 5 service pages | Pricing section visible without interaction (BR-SV03) |
| E2E-SD-007 | UF-004 | "Booking Sekarang" CTA present | Visit any service page | CTA button visible and clickable |
| E2E-SD-008 | UF-004 | CTA opens booking form with pre-selected service | Click "Booking Sekarang" on Home Care | Booking form opens, service dropdown shows "Home Care" |
| E2E-SD-009 | UF-004 | Invalid service slug returns 404 | Navigate to `/layanan/nonexistent` | 404 page displayed |
| E2E-SD-010 | UF-004 | Service scope list renders | Scroll to scope section | Non-empty list of scope items |
| E2E-SD-011 | UF-004 | FAQ section renders | Scroll to FAQ | At least 1 FAQ item visible |

---

## 4. Booking Flow — `booking-flow.spec.ts`

### 4.1 UF-001: Primary Conversion Flow

| # | Test ID | Scenario | Steps | Expected |
|---|---------|----------|-------|----------|
| E2E-BK-001 | UF-001 | Happy path — full booking form | 1. Go to `/layanan/home-care` 2. Click "Booking Sekarang" 3. Select "Home Care" 4. Select date (tomorrow) 5. Enter name "Rina Wulandari" 6. Enter phone "081234567890" 7. Click "Kirim via WhatsApp" | New tab opens with `wa.me/62811666584?text=...` URL containing correct message |
| E2E-BK-002 | UF-001 | WA message contains correct data | Inspect opened WA URL | Decoded message: "Halo Care One Medisline, saya ingin booking Home Care untuk tanggal [DD/MM/YYYY]. Nama: Rina Wulandari. Terima kasih." |
| E2E-BK-003 | UF-001 | Empty form shows validation errors | Open form, click submit without filling | Inline errors visible for all required fields |
| E2E-BK-004 | UF-001 | Invalid phone shows error | Enter "12345" in phone field | Error: "Format nomor: 08xxxxxxxxx (10-14 digit)" |
| E2E-BK-005 | UF-001 | Past date not selectable | Open date picker | Past dates are disabled / unselectable |
| E2E-BK-006 | UF-001 | Date > 90 days not selectable | Open date picker, navigate to 91+ days | Dates beyond 90 days are disabled |
| E2E-BK-007 | UF-001 | Form submission with all services | Repeat booking for each of 5 services | All produce valid WA URLs with correct service names |

### 4.2 UF-002: Emergency Booking (Fast Path)

| # | Test ID | Scenario | Steps | Expected |
|---|---------|----------|-------|----------|
| E2E-BK-008 | UF-002 | Floating WA direct booking | Click floating WA button | Opens `wa.me/62811666584?text=Halo%20Care%20One%20Medisline%2C%20saya%20butuh%20emergency%20caregiver.%20Mohon%20info%20segera.` |
| E2E-BK-009 | UF-002 | Emergency message matches BR-BK04 | Decode WA URL text parameter | Exact match: "Halo Care One Medisline, saya butuh emergency caregiver. Mohon info segera." |

### 4.3 UF-004: Service-Specific Search Flow

| # | Test ID | Scenario | Steps | Expected |
|---|---------|----------|-------|----------|
| E2E-BK-010 | UF-004 | Land on Paket Khitan, book directly | 1. Navigate directly to `/layanan/paket-khitan` 2. Click "Booking Sekarang" 3. Fill form 4. Submit | Service pre-selected as "Paket Khitan", WA URL contains "Paket Khitan" |

---

## 5. About Us Page — `about-us.spec.ts`

| # | Test ID | Scenario | Steps | Expected |
|---|---------|----------|-------|----------|
| E2E-AU-001 | UF-003 | About page renders | Navigate to `/tentang-kami` | Page loads with clinic profile section |
| E2E-AU-002 | UF-003 | Team section visible | Scroll to team section | ≥ 3 team member cards with photo, name, position |
| E2E-AU-003 | UF-003 | Vision & mission visible | Scroll to vision/mission | Both sections present with text content |
| E2E-AU-004 | UF-003 | Clinic gallery visible | Scroll to gallery | ≥ 3 clinic photos displayed |
| E2E-AU-005 | UF-003 | Legal documents visible | Scroll to certifications | Legal document images/scans visible |
| E2E-AU-006 | UF-003 | Team photos have alt text | Inspect team photo elements | All `img` elements have non-empty `alt` attribute |

---

## 6. Blog Tests — `blog.spec.ts`

| # | Test ID | Scenario | Steps | Expected |
|---|---------|----------|-------|----------|
| E2E-BL-001 | UF-006 | Blog listing page renders | Navigate to `/blog` | ≥ 3 article cards visible |
| E2E-BL-002 | UF-006 | Articles in reverse chronological order (BR-BL03) | Inspect article dates | First article has newest `publishDate` |
| E2E-BL-003 | UF-006 | Click article navigates to detail | Click first article card | Navigates to `/blog/[slug]` |
| E2E-BL-004 | UF-006 | Article page has full content | Navigate to article detail | Article content 800–1500 words visible |
| E2E-BL-005 | UF-006 | Article has CTA at end (BR-BL02) | Scroll to bottom of article | CTA button/link to booking visible |
| E2E-BL-006 | UF-006 | Article has related service links | Inspect article sidebar/bottom | Links to relevant service pages |
| E2E-BL-007 | UF-006 | Invalid blog slug returns 404 | Navigate to `/blog/nonexistent-article` | 404 page displayed |
| E2E-BL-008 | UF-006 | Article CTA leads to booking | Click article CTA | Opens booking form or navigates to WA |

---

## 7. Contact Page — `contact.spec.ts`

### 7.1 UF-005: Contact & Location Flow

| # | Test ID | Scenario | Steps | Expected |
|---|---------|----------|-------|----------|
| E2E-CT-001 | UF-005 | Contact page renders | Navigate to `/kontak` | Map, address, phone, WA, hours all visible |
| E2E-CT-002 | UF-005 | Google Maps embed loads | Wait for iframe | Google Maps iframe loaded and interactive |
| E2E-CT-003 | UF-005 | Phone number is clickable (mobile) | Tap phone number | `tel:+62811666584` link triggered |
| E2E-CT-004 | UF-005 | WhatsApp number is clickable | Click WA number | Opens `wa.me/62811666584` |
| E2E-CT-005 | UF-005 | Contact form happy path | Fill name, email, message → Submit | Success message: "Pesan berhasil dikirim" |
| E2E-CT-006 | UF-005 | Contact form validation errors | Submit empty form | Inline errors for all required fields |
| E2E-CT-007 | UF-005 | Contact form invalid email | Enter "notanemail" | Error: "Format email tidak valid" |
| E2E-CT-008 | UF-005 | Duplicate submission rejected (BR-CT04) | Submit form, then submit again within 60s | Error: "Pesan identik baru saja dikirim" |
| E2E-CT-009 | UF-005 | Operating hours displayed | Inspect page | Hours text visible |
| E2E-CT-010 | UF-005 | Address matches PRD | Inspect address text | "Jalan Moh. Syafei Stasiun, Tarok Dipo, Kecamatan Guguk Panjang, Bukittinggi" |

---

## 8. Floating WhatsApp Button — `floating-wa.spec.ts`

| # | Test ID | Scenario | Steps | Expected |
|---|---------|----------|-------|----------|
| E2E-WA-001 | UF-002 | WA button visible on home page | Navigate to `/` | Fixed button visible bottom-right |
| E2E-WA-002 | UF-002 | WA button visible on service page | Navigate to `/layanan/home-care` | Button visible |
| E2E-WA-003 | UF-002 | WA button visible on about page | Navigate to `/tentang-kami` | Button visible |
| E2E-WA-004 | UF-002 | WA button visible on blog page | Navigate to `/blog` | Button visible |
| E2E-WA-005 | UF-002 | WA button visible on contact page | Navigate to `/kontak` | Button visible |
| E2E-WA-006 | UF-002 | WA button color is #25D366 | Inspect button background | Matches WhatsApp green |
| E2E-WA-007 | UF-002 | WA button opens correct URL | Click button | Opens emergency WA message URL |
| E2E-WA-008 | UF-002 | WA button z-index is above content | Scroll page with modals open | Button remains on top (z-50) |
| E2E-WA-009 | UF-002 | WA button tooltip on hover | Hover over button (desktop) | Tooltip "Chat dengan kami" appears |
| E2E-WA-010 | UF-002 | Pulse animation present | Inspect button CSS | Pulse animation class/property present |

---

## 9. Navigation Tests — `navigation.spec.ts`

| # | Test ID | Scenario | Steps | Expected |
|---|---------|----------|-------|----------|
| E2E-NV-001 | — | Navbar visible on all pages | Visit `/`, `/layanan/home-care`, `/tentang-kami`, `/blog`, `/kontak` | Navbar present on each |
| E2E-NV-002 | — | Navbar becomes sticky on scroll | Scroll down 100px | Navbar sticks to top |
| E2E-NV-003 | — | All nav links work | Click each link: Home, Layanan, Tentang Kami, Blog, Kontak | Navigates to correct page |
| E2E-NV-004 | — | Layanan dropdown shows 5 services | Hover/click "Layanan" in nav | Dropdown with 5 service links |
| E2E-NV-005 | — | Mobile hamburger menu works | Set viewport to 375px, click hamburger | Menu opens with all nav links |
| E2E-NV-006 | — | Mobile menu closes on link click | Open mobile menu, click a link | Menu closes, navigation occurs |
| E2E-NV-007 | — | Footer renders correctly | Scroll to bottom of any page | Footer with 4 columns (desktop) or stacked (mobile) |
| E2E-NV-008 | — | Footer links work | Click 5 random footer links | All navigate correctly |

---

## 10. Accessibility Tests — `accessibility.spec.ts`

| # | Test ID | Scenario | Steps | Expected |
|---|---------|----------|-------|----------|
| E2E-AX-001 | — | axe-core scan on home page | Run `axe` on `/` | 0 critical/serious violations |
| E2E-AX-002 | — | axe-core scan on service page | Run `axe` on `/layanan/home-care` | 0 critical/serious violations |
| E2E-AX-003 | — | axe-core scan on about page | Run `axe` on `/tentang-kami` | 0 critical/serious violations |
| E2E-AX-004 | — | axe-core scan on blog page | Run `axe` on `/blog` | 0 critical/serious violations |
| E2E-AX-005 | — | axe-core scan on contact page | Run `axe` on `/kontak` | 0 critical/serious violations |
| E2E-AX-006 | — | Keyboard tab through home page | Press Tab repeatedly | Focus moves logically through interactive elements |
| E2E-AX-007 | — | Focus visible on all interactive elements | Tab through page | All focused elements have visible focus ring |
| E2E-AX-008 | — | Skip-to-content link works | Tab to first element | "Skip to content" link appears and works |
| E2E-AX-009 | — | All images have alt text | Scan all `img` elements | Every `img` has non-empty `alt` |
| E2E-AX-010 | — | Form labels associated with inputs | Click label text | Corresponding input focuses |
| E2E-AX-011 | — | Heading hierarchy valid | Extract all headings | One h1, no skipped levels |
| E2E-AX-012 | — | Color contrast passes | Use contrast checker on all text elements | All text ≥ 4.5:1 ratio |

```typescript
// Example: accessibility.spec.ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Accessibility", () => {
  const pages = [
    { name: "Home", path: "/" },
    { name: "Service", path: "/layanan/home-care" },
    { name: "About", path: "/tentang-kami" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/kontak" },
  ];

  for (const { name, path } of pages) {
    test(`${name} page has no critical accessibility violations`, async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa"])
        .analyze();
      expect(results.violations).toEqual([]);
    });
  }
});
```

---

## 11. SEO Tests — `seo.spec.ts`

| # | Test ID | Scenario | Steps | Expected |
|---|---------|----------|-------|----------|
| E2E-SE-001 | — | Home page has meta title | Inspect `<title>` | Present, 50–60 chars |
| E2E-SE-002 | — | Home page has meta description | Inspect `<meta name="description">` | Present, 150–160 chars |
| E2E-SE-003 | — | Service pages have unique meta titles | Check all 5 service pages | All unique |
| E2E-SE-004 | — | Blog articles have meta title | Check article pages | Present and unique |
| E2E-SE-005 | — | Open Graph tags present | Inspect `<meta property="og:*">` | `og:title`, `og:description`, `og:image`, `og:url` |
| E2E-SE-006 | — | Twitter Card tags present | Inspect `<meta name="twitter:*">` | `twitter:card`, `twitter:title`, `twitter:description` |
| E2E-SE-007 | — | Canonical URL set | Inspect `<link rel="canonical">` | Present on every page |
| E2E-SE-008 | — | Sitemap accessible | Navigate to `/sitemap.xml` | XML sitemap returned |
| E2E-SE-009 | — | Robots.txt accessible | Navigate to `/robots.txt` | Valid robots.txt returned |
| E2E-SE-010 | — | LocalBusiness schema on home | Inspect `<script type="application/ld+json">` | JSON-LD with `@type: "LocalBusiness"` or `"MedicalBusiness"` |
| E2E-SE-011 | — | Article schema on blog | Inspect blog article page | JSON-LD with `@type: "Article"` |
| E2E-SE-012 | — | `lang` attribute set | Inspect `<html>` | `lang="id"` present |

```typescript
// Example: seo.spec.ts
import { test, expect } from "@playwright/test";

test.describe("SEO", () => {
  test("Home page has required meta tags", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/.+/);
    const description = page.locator('meta[name="description"]');
    await expect(description).toHaveAttribute("content", /.+/);
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute("href", /.+/);
    const ogTitle = page.locator('meta[property="og:title"]');
    await expect(ogTitle).toHaveAttribute("content", /.+/);
  });

  test("Sitemap is accessible", async ({ request }) => {
    const response = await request.get("/sitemap.xml");
    expect(response.status()).toBe(200);
    const body = await response.text();
    expect(body).toContain("<urlset");
  });

  test("Robots.txt is accessible", async ({ request }) => {
    const response = await request.get("/robots.txt");
    expect(response.status()).toBe(200);
    const body = await response.text();
    expect(body).toContain("User-agent");
  });

  test("Home page has LocalBusiness schema", async ({ page }) => {
    await page.goto("/");
    const jsonLd = page.locator('script[type="application/ld+json"]');
    const content = await jsonLd.first().textContent();
    const schema = JSON.parse(content!);
    expect(schema["@type"]).toMatch(/LocalBusiness|MedicalBusiness/);
  });
});
```

---

## 12. Security Tests — `security.spec.ts`

| # | Test ID | Scenario | Steps | Expected |
|---|---------|----------|-------|----------|
| E2E-SC-001 | — | HTTPS enforced | Navigate to `http://` version | Redirects to `https://` |
| E2E-SC-002 | — | Security headers present | Inspect response headers | `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` |
| E2E-SC-003 | — | CSP header present | Inspect response headers | `Content-Security-Policy` header present |
| E2E-SC-004 | — | X-Frame-Options DENY | Inspect response headers | `X-Frame-Options: DENY` |
| E2E-SC-005 | — | No sensitive env vars in client bundle | Search client JS | No `DATABASE_URL`, `JWT_SECRET`, `RESEND_API_KEY` |
| E2E-SC-006 | — | API error responses don't leak stack traces | Send invalid request to API | Response has no `stack` property |
| E2E-SC-007 | — | XSS in contact form rejected | Submit `<script>alert(1)</script>` as message | 400 error or sanitized output |
| E2E-SC-008 | — | Contact form rate limited | Submit 6 contact forms rapidly | 6th request returns 429 |
| E2E-SC-009 | — | Booking form rate limited | Submit 11 bookings rapidly | 11th request returns 429 |
| E2E-SC-010 | — | Analytics rate limited | Send 61 events in 1 minute | 61st returns 429 |

```typescript
// Example: security.spec.ts
import { test, expect } from "@playwright/test";

test.describe("Security", () => {
  test("Security headers are present", async ({ page }) => {
    const response = await page.goto("/");
    const headers = response!.headers();
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["content-security-policy"]).toBeDefined();
  });

  test("API errors do not expose stack traces", async ({ request }) => {
    const response = await request.post("/api/contact", {
      data: { nama: "", email: "invalid", pesan: "" },
    });
    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.error).toBeDefined();
    expect(body.error.details).toBeDefined();
    expect(JSON.stringify(body)).not.toContain("stack");
    expect(JSON.stringify(body)).not.toContain("node_modules");
  });

  test("Contact endpoint rate limits after 5 requests", async ({ request }) => {
    const validBody = {
      nama: "Test User",
      email: "test@example.com",
      pesan: "This is a test message for rate limiting purposes.",
    };
    for (let i = 0; i < 5; i++) {
      await request.post("/api/contact", { data: validBody });
    }
    const response = await request.post("/api/contact", { data: validBody });
    expect(response.status()).toBe(429);
  });
});
```

---

## 13. API E2E Tests

### 13.1 Contact API — `api/contact-api.spec.ts`

| # | Test ID | Method | Endpoint | Body | Expected Status | Expected Response |
|---|---------|--------|----------|------|-----------------|-------------------|
| E2E-API-CT-001 | POST | /api/contact | Valid body | 201 | `{ success: true, data: { id, message } }` |
| E2E-API-CT-002 | POST | /api/contact | Missing `nama` | 400 | `{ error: { code: "VALIDATION_ERROR" } }` |
| E2E-API-CT-003 | POST | /api/contact | Invalid email | 400 | Field error on `email` |
| E2E-API-CT-004 | POST | /api/contact | Pesan 9 chars | 400 | Field error on `pesan` |
| E2E-API-CT-005 | POST | /api/contact | Empty body `{}` | 400 | Multiple field errors |
| E2E-API-CT-006 | POST | /api/contact | Duplicate within 60s | 409 | `{ error: { code: "CONFLICT" } }` |
| E2E-API-CT-007 | POST | /api/contact | 6th request (rate limit) | 429 | `{ error: { code: "RATE_LIMIT_EXCEEDED" } }` |

### 13.2 Booking API — `api/booking-api.spec.ts`

| # | Test ID | Method | Endpoint | Body | Expected Status | Expected Response |
|---|---------|--------|----------|------|-----------------|-------------------|
| E2E-API-BK-001 | POST | /api/booking | Valid body | 201 | `{ success: true, data: { id, whatsappUrl } }` |
| E2E-API-BK-002 | POST | /api/booking | Invalid service slug | 400 | Field error on `layanan` |
| E2E-API-BK-003 | POST | /api/booking | Past date | 400 | Field error on `tanggal` |
| E2E-API-BK-004 | POST | /api/booking | Date > 90 days | 400 | Field error on `tanggal` |
| E2E-API-BK-005 | POST | /api/booking | Invalid phone format | 400 | Field error on `nomorHp` |
| E2E-API-BK-006 | POST | /api/booking | Empty body `{}` | 400 | Multiple field errors |
| E2E-API-BK-007 | POST | /api/booking | Valid body | 201 | `whatsappUrl` contains `wa.me/62811666584` |
| E2E-API-BK-008 | POST | /api/booking | Valid body | 201 | Decoded WA message matches BR-BK02 template |
| E2E-API-BK-009 | POST | /api/booking | 11th request (rate limit) | 429 | Rate limit error |
| E2E-API-BK-010 | POST | /api/booking | Invalid date format `DD-MM-YYYY` | 400 | Field error on `tanggal` |

### 13.3 Analytics API — `api/analytics-api.spec.ts`

| # | Test ID | Method | Endpoint | Body | Expected Status |
|---|---------|--------|----------|------|-----------------|
| E2E-API-AN-001 | POST | /api/analytics/events | Single valid event | 200 |
| E2E-API-AN-002 | POST | /api/analytics/events | Batch 5 events | 200 |
| E2E-API-AN-003 | POST | /api/analytics/events | Invalid event name | 400 |
| E2E-API-AN-004 | POST | /api/analytics/events | Empty body | 400 |
| E2E-API-AN-005 | POST | /api/analytics/events | Batch > 10 events | 400 |
| E2E-API-AN-006 | POST | /api/analytics/events | 61st request (rate limit) | 429 |

### 13.4 Services API — `api/services-api.spec.ts`

| # | Test ID | Method | Endpoint | Expected Status | Expected Response |
|---|---------|--------|----------|-----------------|-------------------|
| E2E-API-SV-001 | GET | /api/services | 200 | Array of 5 services |
| E2E-API-SV-002 | GET | /api/services | 200 | Each has `slug`, `title`, `shortDescription`, `icon`, `pricing` |
| E2E-API-SV-003 | GET | /api/services/home-care | 200 | Full service data for Home Care |
| E2E-API-SV-004 | GET | /api/services/hospital-care | 200 | Full service data |
| E2E-API-SV-005 | GET | /api/services/emergency-caregiver | 200 | Full service data |
| E2E-API-SV-006 | GET | /api/services/paket-khitan | 200 | Full service data |
| E2E-API-SV-007 | GET | /api/services/infus-vitamin | 200 | Full service data |
| E2E-API-SV-008 | GET | /api/services/nonexistent | 404 | `{ error: { code: "NOT_FOUND" } }` |
| E2E-API-SV-009 | GET | /api/services/home-care | 200 | `pricing` array non-empty |
| E2E-API-SV-010 | GET | /api/services/home-care | 200 | `scope`, `howToOrder` arrays non-empty |

### 13.5 Blog API — `api/blog-api.spec.ts`

| # | Test ID | Method | Endpoint | Expected Status | Expected Response |
|---|---------|--------|----------|-----------------|-------------------|
| E2E-API-BL-001 | GET | /api/blog | 200 | Paginated article listing |
| E2E-API-BL-002 | GET | /api/blog | 200 | Articles sorted by `publishDate` desc |
| E2E-API-BL-003 | GET | /api/blog?tag=home-care | 200 | Filtered articles |
| E2E-API-BL-004 | GET | /api/blog/:valid-slug | 200 | Full article with `content`, `readingTime` |
| E2E-API-BL-005 | GET | /api/blog/nonexistent | 404 | `{ error: { code: "NOT_FOUND" } }` |
| E2E-API-BL-006 | GET | /api/blog | 200 | Pagination meta present |
| E2E-API-BL-007 | GET | /api/blog?limit=2 | 200 | Max 2 articles returned |

---

## 14. Visual Regression Tests — `visual/visual-regression.spec.ts`

| # | Test ID | Page | Viewport | Screenshot Region |
|---|---------|------|----------|-------------------|
| E2E-VR-001 | Home | Desktop (1280x720) | Full page |
| E2E-VR-002 | Home | Mobile (375x812) | Full page |
| E2E-VR-003 | Service (Home Care) | Desktop | Full page |
| E2E-VR-004 | Service (Home Care) | Mobile | Full page |
| E2E-VR-005 | About Us | Desktop | Full page |
| E2E-VR-006 | Blog Listing | Desktop | Full page |
| E2E-VR-007 | Blog Article | Desktop | Full page |
| E2E-VR-008 | Contact | Desktop | Full page |
| E2E-VR-009 | Floating WA Button | Mobile | Viewport |
| E2E-VR-010 | Navbar (scrolled) | Desktop | Header region |

```typescript
// Example: visual-regression.spec.ts
import { test, expect } from "@playwright/test";

const pages = [
  { name: "home", path: "/" },
  { name: "service-home-care", path: "/layanan/home-care" },
  { name: "about", path: "/tentang-kami" },
  { name: "blog", path: "/blog" },
  { name: "contact", path: "/kontak" },
];

for (const { name, path } of pages) {
  test(`${name} visual regression`, async ({ page }) => {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveScreenshot(`${name}-fullpage.png`, {
      fullPage: true,
      maxDiffPixelRatio: 0.01,
    });
  });
}
```

---

## 15. Test Execution Strategy

| Environment | Trigger | Scope | Timeout |
|-------------|---------|-------|---------|
| Local development | Manual (`npx playwright test`) | Changed files only | — |
| PR / CI | On push/PR | Full suite | 30 min |
| Pre-deploy | Before production deploy | Full suite + visual regression | 45 min |
| Nightly | Cron (2 AM WIB) | Full suite + accessibility | 60 min |

### Parallelization

```
┌─ Chromium Desktop ──────────────────────────────┐
│ landing-page, service-pages, booking-flow       │
├─ Mobile Chrome ─────────────────────────────────┤
│ landing-page, booking-flow, floating-wa         │
├─ Mobile Safari ─────────────────────────────────┤
│ landing-page, booking-flow, floating-wa         │
├─ Tablet ────────────────────────────────────────┤
│ landing-page, service-pages, navigation         │
├─ API Tests (no browser) ────────────────────────┤
│ contact-api, booking-api, analytics-api, etc.   │
└─────────────────────────────────────────────────┘
```
