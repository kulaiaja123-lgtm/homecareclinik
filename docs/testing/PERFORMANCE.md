# Performance Test Specification — Klinik Care One Medisline

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0 (Section 8.3), API Spec v1.0
> **Tools:** Lighthouse CI, Playwright, k6 (optional)
> **Target:** Mobile PageSpeed > 90, Desktop PageSpeed > 95

---

## 1. Core Web Vitals Targets

From PRD Section 8.3:

| Metric | Target | Measurement Tool | Priority |
|--------|--------|------------------|----------|
| **Largest Contentful Paint (LCP)** | < 2.5s | Lighthouse CI | P0 |
| **First Contentful Paint (FCP)** | < 1.8s | Lighthouse CI | P0 |
| **Time to Interactive (TTI)** | < 3.8s | Lighthouse CI | P0 |
| **Cumulative Layout Shift (CLS)** | < 0.1 | Lighthouse CI | P0 |
| **Total Page Size** | < 1 MB | Lighthouse CI / DevTools | P0 |
| **Mobile PageSpeed Score** | > 90 | PageSpeed Insights | P0 |
| **Desktop PageSpeed Score** | > 95 | PageSpeed Insights | P0 |
| **Interaction to Next Paint (INP)** | < 200ms | Lighthouse CI | P1 |

---

## 2. Page Load Performance Tests

### 2.1 Home Page (`/`)

| # | Test ID | Metric | Target | Device | Network | Method |
|---|---------|--------|--------|--------|---------|--------|
| PF-HP-001 | Home LCP | LCP | < 2.5s | Mobile (Moto G Power) | 4G (10 Mbps) | Lighthouse CI |
| PF-HP-002 | Home FCP | FCP | < 1.8s | Mobile | 4G | Lighthouse CI |
| PF-HP-003 | Home TTI | TTI | < 3.8s | Mobile | 4G | Lighthouse CI |
| PF-HP-004 | Home CLS | CLS | < 0.1 | Mobile | 4G | Lighthouse CI |
| PF-HP-005 | Home INP | INP | < 200ms | Mobile | 4G | Lighthouse CI |
| PF-HP-006 | Home Size | Total page weight | < 1 MB | — | — | Lighthouse CI |
| PF-HP-007 | Home Mobile Score | PageSpeed score | > 90 | Mobile | 4G | PSI |
| PF-HP-008 | Home Desktop Score | PageSpeed score | > 95 | Desktop | Broadband | PSI |
| PF-HP-009 | Home JS Size | JavaScript bundle | < 200 KB (gzipped) | — | — | Lighthouse CI |
| PF-HP-010 | Home CSS Size | CSS bundle | < 50 KB (gzipped) | — | — | Lighthouse CI |

### 2.2 Service Detail Page (`/layanan/[slug]`)

| # | Test ID | Metric | Target | Device | Network |
|---|---------|--------|--------|--------|---------|
| PF-SD-001 | Service LCP | LCP | < 2.5s | Mobile | 4G |
| PF-SD-002 | Service FCP | FCP | < 1.8s | Mobile | 4G |
| PF-SD-003 | Service TTI | TTI | < 3.8s | Mobile | 4G |
| PF-SD-004 | Service CLS | CLS | < 0.1 | Mobile | 4G |
| PF-SD-005 | Service Size | Total page weight | < 800 KB | — | — |
| PF-SD-006 | Service Mobile Score | PageSpeed score | > 90 | Mobile | 4G |

### 2.3 About Us Page (`/tentang-kami`)

| # | Test ID | Metric | Target | Device | Network |
|---|---------|--------|--------|--------|---------|
| PF-AU-001 | About LCP | LCP | < 2.5s | Mobile | 4G |
| PF-AU-002 | About CLS | CLS | < 0.1 | Mobile | 4G |
| PF-AU-003 | About Size | Total page weight | < 1 MB (image-heavy) | — | — |
| PF-AU-004 | About image optimization | Images in WebP/AVIF | All images next-gen format | — | — |
| PF-AU-005 | About lazy loading | Below-fold images | `loading="lazy"` present | — | — |

### 2.4 Blog Pages (`/blog`, `/blog/[slug]`)

| # | Test ID | Metric | Target | Device | Network |
|---|---------|--------|--------|--------|---------|
| PF-BL-001 | Blog listing LCP | LCP | < 2.0s | Mobile | 4G |
| PF-BL-002 | Blog article LCP | LCP | < 2.5s | Mobile | 4G |
| PF-BL-003 | Blog article CLS | CLS | < 0.1 | Mobile | 4G |
| PF-BL-004 | Blog article Size | Total page weight | < 500 KB | — | — |
| PF-BL-005 | Blog article Mobile Score | PageSpeed score | > 90 | Mobile | 4G |

### 2.5 Contact Page (`/kontak`)

| # | Test ID | Metric | Target | Device | Network |
|---|---------|--------|--------|--------|---------|
| PF-CT-001 | Contact LCP | LCP | < 2.5s | Mobile | 4G |
| PF-CT-002 | Contact CLS | CLS | < 0.1 | Mobile | 4G |
| PF-CT-003 | Google Maps impact | Map iframe load | < 1s additional load time | — | — |
| PF-CT-004 | Contact Size | Total page weight | < 800 KB | — | — |

---

## 3. Asset Optimization Tests

### 3.1 Image Optimization

| # | Test ID | Check | Expected |
|---|---------|-------|----------|
| PF-IMG-001 | Hero image format | WebP or AVIF | Not PNG/JPG (unless fallback) |
| PF-IMG-002 | Hero image size | < 200 KB | Compressed, properly sized |
| PF-IMG-003 | Team photos format | WebP or AVIF | Next-gen format |
| PF-IMG-004 | Team photos sized correctly | `width` and `height` attributes set | Prevents CLS |
| PF-IMG-005 | Below-fold images lazy loaded | `loading="lazy"` | Not loaded eagerly |
| PF-IMG-006 | Images use `srcset` | Responsive images | Multiple sizes available |
| PF-IMG-007 | No images > 1 MB | Check all image files | All under 1 MB |
| PF-IMG-008 | LCP image preloaded | `<link rel="preload" as="image">` or `priority` | Hero image loaded early |
| PF-IMG-009 | Next.js Image component used | Check `<img>` vs `<Image>` | All images use `next/image` |
| PF-IMG-010 | Favicon optimized | ICO/WebP, < 50 KB | Efficient favicon |

### 3.2 Font Optimization

| # | Test ID | Check | Expected |
|---|---------|-------|----------|
| PF-FNT-001 | Google Fonts loaded with `display: swap` | Inspect font loading | No FOIT (Flash of Invisible Text) |
| PF-FNT-002 | Font subsets limited to Latin | Check font URL | `subsets=["latin"]` only |
| PF-FNT-003 | Font files preloaded | Check `<link rel="preload">` | Critical fonts preloaded |
| PF-FNT-004 | No unused font weights loaded | Check loaded weights | Only 400, 500, 600, 700 |
| PF-FNT-005 | Font size < 100 KB total | Measure font download | All font files combined < 100 KB |

### 3.3 JavaScript Optimization

| # | Test ID | Check | Expected |
|---|---------|-------|----------|
| PF-JS-001 | No render-blocking JS | Lighthouse audit | 0 render-blocking resources |
| PF-JS-002 | Code splitting active | Check route chunks | Separate JS per route |
| PF-JS-003 | Tree-shaking effective | Analyze bundle | No dead code in production |
| PF-JS-004 | Framer Motion loaded on demand | Check import | Not in main bundle unless page uses it |
| PF-JS-005 | No duplicate dependencies | `npm ls` / bundle analysis | Each lib appears once |
| PF-JS-006 | Third-party scripts minimized | Check external scripts | GA4 loaded async, no other blocking scripts |

### 3.4 CSS Optimization

| # | Test ID | Check | Expected |
|---|---------|-------|----------|
| PF-CSS-001 | Tailwind purged in production | Check CSS size | < 20 KB gzipped |
| PF-CSS-002 | No unused CSS classes | Lighthouse audit | < 5% unused CSS |
| PF-CSS-003 | Critical CSS inlined | Check initial HTML | Above-fold styles inlined |
| PF-CSS-004 | No render-blocking CSS | Lighthouse audit | 0 render-blocking CSS |

---

## 4. API Performance Tests

### 4.1 Response Time Benchmarks

| # | Test ID | Endpoint | Method | Target (p50) | Target (p95) | Target (p99) |
|---|---------|----------|--------|-------------|-------------|-------------|
| PF-API-001 | /api/contact | POST | < 200ms | < 500ms | < 1000ms |
| PF-API-002 | /api/booking | POST | < 200ms | < 500ms | < 1000ms |
| PF-API-003 | /api/analytics/events | POST | < 100ms | < 300ms | < 500ms |
| PF-API-004 | /api/services | GET | < 50ms | < 150ms | < 300ms |
| PF-API-005 | /api/services/:slug | GET | < 50ms | < 150ms | < 300ms |
| PF-API-006 | /api/blog | GET | < 100ms | < 300ms | < 500ms |
| PF-API-007 | /api/blog/:slug | GET | < 100ms | < 300ms | < 500ms |

### 4.2 Load Testing (k6 — Optional)

```javascript
// k6-load-test.js (conceptual)
import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "1m", target: 10 },   // Ramp up to 10 users
    { duration: "3m", target: 50 },   // Ramp up to 50 users
    { duration: "1m", target: 100 },  // Spike to 100 users
    { duration: "2m", target: 50 },   // Ramp down
    { duration: "1m", target: 0 },    // Cool down
  ],
  thresholds: {
    http_req_duration: ["p(95)<1000", "p(99)<2000"],
    http_req_failed: ["rate<0.01"],
  },
};

const BASE_URL = __ENV.BASE_URL || "https://klinikcareone.com";

export default function () {
  // Simulate typical user behavior
  const responses = [
    http.get(`${BASE_URL}/`),
    http.get(`${BASE_URL}/layanan/home-care`),
    http.get(`${BASE_URL}/api/services`),
    http.get(`${BASE_URL}/blog`),
    http.get(`${BASE_URL}/kontak`),
  ];

  responses.forEach((res) => {
    check(res, {
      "status is 200": (r) => r.status === 200,
      "response time < 2s": (r) => r.timings.duration < 2000,
    });
  });

  // Simulate booking submission
  const bookingRes = http.post(`${BASE_URL}/api/booking`, JSON.stringify({
    layanan: "home-care",
    tanggal: "2026-12-15",
    nama: "Load Test User",
    nomorHp: "081234567890",
  }), { headers: { "Content-Type": "application/json" } });

  check(bookingRes, {
    "booking status is 201": (r) => r.status === 201,
    "booking response time < 1s": (r) => r.timings.duration < 1000,
  });

  sleep(1);
}
```

| # | Test ID | Scenario | VUs | Duration | Pass Criteria |
|---|---------|----------|-----|----------|---------------|
| PF-LD-001 | Smoke test | 5 users, basic navigation | 5 | 2 min | 0 errors, p95 < 1s |
| PF-LD-002 | Average load | 50 users, mixed browsing + booking | 50 | 10 min | < 1% errors, p95 < 2s |
| PF-LD-003 | Spike test | 100 users sudden burst | 100 | 5 min | < 5% errors, p99 < 3s |
| PF-LD-004 | Endurance test | 30 users sustained | 30 | 30 min | No memory leaks, stable response times |

---

## 5. Next.js Specific Performance Checks

### 5.1 Static Generation

| # | Test ID | Check | Expected |
|---|---------|-------|----------|
| PF-NX-001 | Home page is SSG | Check build output | `○ Static` (not `λ Server`) |
| PF-NX-002 | Service pages are SSG | Check build output | All 5 service pages static |
| PF-NX-003 | Blog pages are SSG | Check build output | Blog listing + articles static |
| PF-NX-004 | About page is SSG | Check build output | Static |
| PF-NX-005 | Contact page is SSG | Check build output | Static (map is client-side) |
| PF-NX-006 | `generateStaticParams` used | Check dynamic routes | Pre-generates all slugs at build |

### 5.2 Caching & CDN

| # | Test ID | Check | Expected |
|---|---------|-------|----------|
| PF-CDN-001 | Static assets served via CDN | Check response headers | Vercel Edge CDN headers |
| PF-CDN-002 | Immutable cache on hashed assets | Check `Cache-Control` | `max-age=31536000, immutable` |
| PF-CDN-003 | HTML pages have appropriate cache | Check `Cache-Control` | `s-maxage` or `stale-while-revalidate` |
| PF-CDN-004 | Images cached at CDN | Check image response headers | CDN cache headers present |

### 5.3 Bundle Analysis

| # | Test ID | Check | Target | Tool |
|---|---------|-------|--------|------|
| PF-BND-001 | Total JS bundle (gzipped) | < 200 KB | `@next/bundle-analyzer` |
| PF-BND-002 | Largest single chunk | < 100 KB | Bundle analyzer |
| PF-BND-003 | No moment.js or lodash full import | Check imports | Tree-shakeable imports only |
| PF-BND-004 | React + React DOM size | < 45 KB gzipped | Bundle analyzer |
| PF-BND-005 | Framer Motion code-split | Not in initial bundle | Bundle analyzer |

---

## 6. Mobile-Specific Performance Tests

| # | Test ID | Check | Target | Device |
|---|---------|-------|--------|--------|
| PF-MB-001 | First paint on 3G | FCP on slow 3G | < 4s | Moto G Power (simulated 3G) |
| PF-MB-002 | Touch responsiveness | Tap delay | < 100ms | Any mobile |
| PF-MB-003 | Scroll performance | 60fps during scroll | No jank | Any mobile |
| PF-MB-004 | Image loading on mobile | All images load on 4G | < 3s total | Mobile 4G |
| PF-MB-005 | Form interaction smoothness | Booking form renders | < 500ms | Mobile mid-range |
| PF-MB-006 | Date picker performance | Date picker opens | < 300ms | Mobile |
| PF-MB-007 | No layout shift on image load | Images with dimensions | CLS contribution = 0 | Mobile |
| PF-MB-008 | Google Maps iframe impact | Map doesn't block main thread | < 500ms load | Mobile 4G |
| PF-MB-009 | Total mobile data usage | Page weight on mobile | < 500 KB first load | Mobile |
| PF-MB-010 | Service worker / cache (if PWA) | Offline fallback | 200 offline | Mobile |

---

## 7. Monitoring & Alerting

### 7.1 Lighthouse CI Integration

```yaml
# .github/workflows/lighthouse.yml (conceptual)
name: Lighthouse CI
on: [pull_request]
jobs:
  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run Lighthouse CI
        uses: treosh/lighthouse-ci-action@v11
        with:
          urls: |
            /
            /layanan/home-care
            /tentang-kami
            /blog
            /kontak
          configPath: .lighthouserc.json
          uploadArtifacts: true
```

### 7.2 Lighthouse CI Configuration

```json
{
  "ci": {
    "collect": {
      "numberOfRuns": 3,
      "settings": {
        "preset": "mobile"
      }
    },
    "assert": {
      "assertions": {
        "categories:performance": { "minScore": 0.90 },
        "categories:accessibility": { "minScore": 0.95 },
        "categories:seo": { "minScore": 0.90 },
        "categories:best-practices": { "minScore": 0.90 },
        "largest-contentful-paint": { "maxNumericValue": 2500 },
        "first-contentful-paint": { "maxNumericValue": 1800 },
        "cumulative-layout-shift": { "maxNumericValue": 0.1 },
        "total-byte-weight": { "maxNumericValue": 1048576 },
        "interactive": { "maxNumericValue": 3800 }
      }
    }
  }
}
```

### 7.3 Real User Monitoring (RUM)

| # | Metric | Source | Alert Threshold |
|---|--------|--------|-----------------|
| RUM-001 | LCP (p75) | Chrome UX Report / GA4 | > 2.5s |
| RUM-002 | FID / INP (p75) | Chrome UX Report / GA4 | > 200ms |
| RUM-003 | CLS (p75) | Chrome UX Report / GA4 | > 0.1 |
| RUM-004 | Page load time (p75) | GA4 | > 3s |
| RUM-005 | TTFB (p75) | Vercel Analytics | > 800ms |

---

## 8. Performance Checklist (Pre-Launch Gate)

| # | Category | Check | Pass? |
|---|----------|-------|-------|
| PRC-001 | Core Web Vitals | LCP < 2.5s on all pages (mobile 4G) | `[ ]` |
| PRC-002 | Core Web Vitals | FCP < 1.8s on all pages | `[ ]` |
| PRC-003 | Core Web Vitals | CLS < 0.1 on all pages | `[ ]` |
| PRC-004 | Core Web Vitals | INP < 200ms on all pages | `[ ]` |
| PRC-005 | PageSpeed | Mobile score > 90 on all pages | `[ ]` |
| PRC-006 | PageSpeed | Desktop score > 95 on all pages | `[ ]` |
| PRC-007 | Assets | All images in WebP/AVIF | `[ ]` |
| PRC-008 | Assets | All images have `width` and `height` | `[ ]` |
| PRC-009 | Assets | Below-fold images use `loading="lazy"` | `[ ]` |
| PRC-010 | Assets | Hero image preloaded | `[ ]` |
| PRC-011 | Fonts | `display: swap` on all fonts | `[ ]` |
| PRC-012 | Fonts | Only Latin subset loaded | `[ ]` |
| PRC-013 | JS | No render-blocking scripts | `[ ]` |
| PRC-014 | JS | Framer Motion code-split | `[ ]` |
| PRC-015 | CSS | Tailwind purged (< 20 KB gzipped) | `[ ]` |
| PRC-016 | SSG | All content pages statically generated | `[ ]` |
| PRC-017 | CDN | Assets served via Vercel Edge CDN | `[ ]` |
| PRC-018 | API | All API endpoints respond < 500ms (p95) | `[ ]` |
| PRC-019 | Bundle | Total JS < 200 KB gzipped | `[ ]` |
| PRC-020 | Bundle | Largest chunk < 100 KB | `[ ]` |
| PRC-021 | Mobile | No layout shift on mobile | `[ ]` |
| PRC-022 | Mobile | Touch interactions < 100ms | `[ ]` |
| PRC-023 | Caching | Immutable cache on hashed assets | `[ ]` |
| PRC-024 | Monitoring | Lighthouse CI configured in CI/CD | `[ ]` |
| PRC-025 | Monitoring | GA4 performance events active | `[ ]` |

---

## 9. Performance Regression Policy

| Change Type | Action Required |
|-------------|----------------|
| New page added | Run Lighthouse CI, add to URL list |
| New dependency installed | Check bundle impact with `@next/bundle-analyzer` |
| Image added | Compress to WebP, set dimensions, lazy load if below fold |
| Animation added | Verify no layout shift, check FPS on mobile |
| API endpoint added | Benchmark response time, add to monitoring |
| Lighthouse score drops > 5 points | PR blocked until resolved |
| Bundle size increases > 10 KB | Review import, consider code splitting |
