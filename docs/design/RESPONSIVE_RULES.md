# Responsive Rules — Klinik Care One Medisline Website

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0, Design System v1.0
> **Principle:** Mobile-first — 70%+ traffic from mobile devices

---

## 1. Breakpoint Definitions

| Name | Min Width | Tailwind Prefix | Target Devices |
|------|-----------|-----------------|----------------|
| `xs` | 0px | _(default)_ | Small phones (320-359px) |
| `sm` | 640px | `sm:` | Large phones, phablets (640-767px) |
| `md` | 768px | `md:` | Tablets portrait |
| `lg` | 1024px | `lg:` | Tablets landscape, small laptops |
| `xl` | 1280px | `xl:` | Desktops |
| `2xl` | 1536px | `2xl:` | Large desktops |

### Test Devices

| Category | Widths to Test |
|----------|---------------|
| Mobile | 320px, 360px, 375px, 390px, 414px |
| Tablet | 768px, 834px, 1024px |
| Desktop | 1280px, 1440px, 1920px |

---

## 2. Mobile-First Rules

### 2.1 Core Principles

| Rule | Explanation |
|------|-------------|
| **Base styles = mobile** | All un-prefixed classes target mobile (<=639px) |
| **Scale up, never down** | Use `sm:`, `md:`, `lg:` to enhance for larger screens |
| **No `max-*` breakpoints** | Never use `max-sm:`, `max-md:` - use `min-*` approach only |
| **Stack -> Grid** | Content stacks vertically on mobile, becomes grid on larger screens |
| **Full-width -> Contained** | Elements are full-width on mobile, contained with max-width on desktop |
| **Thumb-zone CTAs** | Primary CTAs within thumb reach on mobile (bottom 60% of viewport) |

### 2.2 Writing Order Convention

```tsx
// Correct: mobile-first, scale up
<div className="
  w-full           /* mobile: full width */
  sm:w-1/2         /* tablet: half width */
  lg:w-1/3         /* desktop: third width */
">

// Wrong: desktop-first with max breakpoints
<div className="lg:w-1/3 sm:w-1/2 w-full">
```

### 2.3 Mobile-First CSS Priority

```tsx
// Tailwind class order convention:
// 1. Base (mobile)
// 2. sm:
// 3. md:
// 4. lg:
// 5. xl:
// 6. 2xl:
// 7. Dark mode variants
// 8. State variants (hover, focus, etc.)
```

---

## 3. Container & Spacing Rules

### 3.1 Container

| Breakpoint | Max Width | Horizontal Padding | Tailwind |
|------------|-----------|-------------------|----------|
| `< 640px` | 100% | 16px | `px-4` |
| `>= 640px` | 100% | 24px | `sm:px-6` |
| `>= 1024px` | 100% | 32px | `lg:px-8` |
| `>= 1280px` | 1280px (centered) | 32px | `lg:px-8` + `max-w-7xl mx-auto` |

### 3.2 Section Vertical Spacing

| Breakpoint | Section Padding | Section Gap |
|------------|----------------|-------------|
| `< 640px` | `py-10` (40px) | `gap-8` (32px) |
| `>= 640px` | `sm:py-12` (48px) | `sm:gap-10` (40px) |
| `>= 1024px` | `lg:py-16` (64px) | `lg:gap-12` (48px) |

### 3.3 Grid Gap Rules

| Breakpoint | Card Grid Gap | Content Gap |
|------------|--------------|-------------|
| `< 640px` | `gap-4` (16px) | `gap-6` (24px) |
| `>= 640px` | `sm:gap-6` (24px) | `sm:gap-8` (32px) |
| `>= 1024px` | `lg:gap-8` (32px) | `lg:gap-10` (40px) |

---

## 4. Component Responsive Rules

### 4.1 Navigation

| Breakpoint | Behavior |
|------------|----------|
| `< 1024px` | Hamburger menu (slide-in from right) |
| `>= 1024px` | Full horizontal nav with dropdown |

```tsx
<nav className="sticky top-0 z-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="flex h-16 lg:h-[72px] items-center justify-between">
      {/* Logo */}
      <Link href="/" className="shrink-0">
        <Image src="/logo.svg" alt="Care One" className="h-8 sm:h-10 w-auto" />
      </Link>

      {/* Desktop nav — hidden on mobile */}
      <div className="hidden lg:flex items-center gap-6">
        {navLinks.map(link => <NavLink key={link.href} {...link} />)}
      </div>

      {/* Desktop CTA — hidden on mobile */}
      <Button className="hidden lg:inline-flex">Booking Sekarang</Button>

      {/* Mobile hamburger — hidden on desktop */}
      <button className="lg:hidden" aria-label="Open menu">
        <Menu className="size-6" />
      </button>
    </div>
  </div>
</nav>
```

### 4.2 Hero Section

| Breakpoint | Heading | Padding | CTA Layout |
|------------|---------|---------|------------|
| `< 640px` | `text-h1` (32px) | `py-16` | Stacked (vertical) |
| `>= 640px` | `sm:text-[40px]` | `sm:py-20` | Side by side |
| `>= 1024px` | `lg:text-h1` (48px) | `lg:py-24` | Side by side, centered |

```tsx
<section className="py-16 sm:py-20 lg:py-24 bg-primary">
  <Container className="text-center">
    <h1 className="font-heading text-h1 lg:text-[48px] font-bold text-primary-foreground">
      Tagline
    </h1>
    <p className="mt-4 text-body lg:text-lg text-primary-foreground/80 max-w-2xl mx-auto">
      Subtitle
    </p>
    <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
      <Button size="lg" className="w-full sm:w-auto">CTA Primary</Button>
      <Button size="lg" variant="secondary" className="w-full sm:w-auto">CTA Secondary</Button>
    </div>
  </Container>
</section>
```

### 4.3 Service Cards Grid

| Breakpoint | Columns | Card Padding |
|------------|---------|-------------|
| `< 640px` | 1 | `p-4` |
| `>= 640px` | 2 | `sm:p-5` |
| `>= 1024px` | 3 | `lg:p-6` |

```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
  {services.map(service => (
    <ServiceCard key={service.slug} {...service} />
  ))}
</div>
```

### 4.4 Team Grid

| Breakpoint | Columns |
|------------|---------|
| `< 640px` | 1 |
| `>= 640px` | 2 |
| `>= 1024px` | 3 |
| `>= 1280px` | 4 |

```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
  {team.map(member => <TeamCard key={member.name} {...member} />)}
</div>
```

### 4.5 Footer

| Breakpoint | Columns | Padding |
|------------|---------|---------|
| `< 640px` | 1 (stacked) | `px-4 py-10` |
| `>= 640px` | 2 | `sm:px-6 sm:py-12` |
| `>= 1024px` | 4 | `lg:px-8 lg:py-16` |

### 4.6 Statistics Section

| Breakpoint | Columns | Counter Size |
|------------|---------|-------------|
| `< 640px` | 2 | `text-h2` (24px) |
| `>= 768px` | 3 | `md:text-[40px]` |
| `>= 1024px` | 4 | `lg:text-[48px]` |

### 4.7 Pricing Table

| Breakpoint | Layout |
|------------|--------|
| `< 640px` | Card stack (hide table, show cards) |
| `>= 640px` | Standard table |

See UI_GUIDELINES.md Section 4.3 for the mobile card / desktop table pattern.

### 4.8 Booking Form Modal

| Breakpoint | Max Width | Padding | Button Layout |
|------------|-----------|---------|---------------|
| `< 640px` | 100% (full sheet) | `p-4` | Full-width stacked |
| `>= 640px` | `max-w-md` | `sm:p-6` | Side by side |

### 4.9 Blog Cards

| Breakpoint | Columns | Image |
|------------|---------|-------|
| `< 768px` | 1 | Full width |
| `>= 768px` | 2 | Aspect 16:9 |
| `>= 1024px` | 3 | Aspect 16:9 |

### 4.10 Contact Page

| Breakpoint | Layout | Map Height |
|------------|--------|------------|
| `< 1024px` | Stacked (map -> info -> form) | `h-64` (256px) |
| `>= 1024px` | 2 columns (map+info | form) | `h-96` (384px) |

```tsx
<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
  {/* Left: Map + Contact Info */}
  <div className="space-y-6">
    <div className="aspect-video lg:aspect-auto lg:h-96 rounded-xl overflow-hidden">
      <iframe src="..." className="w-full h-full" />
    </div>
    <ContactInfo />
  </div>

  {/* Right: Contact Form */}
  <div>
    <ContactForm />
  </div>
</div>
```

### 4.11 Floating WhatsApp Button

| Breakpoint | Size | Position |
|------------|------|----------|
| `< 640px` | `size-12` (48px) | `bottom-4 right-4` |
| `>= 640px` | `size-14` (56px) | `bottom-6 right-6` |

```tsx
<a className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50
              flex size-12 sm:size-14 items-center justify-center
              rounded-full bg-whatsapp text-white shadow-lg">
  <MessageCircle className="size-5 sm:size-6" />
</a>
```

---

## 5. Typography Responsive Rules

### 5.1 Fluid Typography with `clamp()`

All heading sizes use CSS `clamp()` for smooth scaling:

```ts
fontSize: {
  h1: ["clamp(2rem, 4vw, 3rem)", { lineHeight: "1.15" }],
  h2: ["clamp(1.5rem, 3vw, 2.25rem)", { lineHeight: "1.2" }],
  h3: ["clamp(1.125rem, 2vw, 1.5rem)", { lineHeight: "1.3" }],
  body: ["clamp(0.875rem, 1.2vw, 1rem)", { lineHeight: "1.6" }],
}
```

### 5.2 Responsive Override Pattern

When `clamp()` isn't enough, use breakpoint overrides:

```tsx
<h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-semibold">
  Section Title
</h2>
```

### 5.3 Text Wrapping & Truncation

| Context | Rule |
|---------|------|
| Headings | `text-balance` (CSS text-wrap: balance) for centered headings |
| Body text | No truncation, natural wrap |
| Card excerpts | `line-clamp-2` or `line-clamp-3` |
| Single-line labels | `truncate` (overflow ellipsis) |

---

## 6. Image Responsive Rules

### 6.1 Image Sizing

| Context | Mobile | Desktop | Implementation |
|---------|--------|---------|----------------|
| Hero | 800x600 | 1280x720 | `next/image` with `sizes` |
| Service card | 400x225 | 600x340 | `sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"` |
| Blog card | 400x225 | 600x340 | Same as service card |
| Team photo | 300x300 | 400x400 | `sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"` |
| Gallery | 400x300 | 800x600 | `sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"` |

### 6.2 Responsive Image Pattern

```tsx
<Image
  src={src}
  alt={alt}
  width={1280}
  height={720}
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
  className="w-full h-auto object-cover"
  priority={isAboveFold}
/>
```

### 6.3 Image Rules

- **Always** use `next/image` (never `<img>`)
- **Always** provide `width` and `height` (prevents CLS)
- **Always** provide descriptive `alt` text
- Use `priority={true}` only for LCP hero image
- Use `loading="lazy"` for all below-fold images
- Serve images in **WebP** format

---

## 7. Touch Target Rules

### 7.1 Minimum Touch Target Sizes

| Element | Min Size | Implementation |
|---------|----------|----------------|
| Buttons | 44x44px | `min-h-[44px] min-w-[44px]` |
| Icon buttons | 44x44px | `size-11` minimum |
| Links (standalone) | 44x44px hit area | `py-2` padding or `min-h-[44px]` |
| Form inputs | 44px height | `min-h-[44px]` |
| Checkbox/Radio | 44x44px | Touch area wrapper |
| Nav links (mobile) | 44px height | `min-h-[44px] py-2` |

### 7.2 Spacing Between Touch Targets

| Context | Min Gap |
|---------|---------|
| Between buttons | `gap-3` (12px) |
| Between nav links | `gap-1` (4px) with padding |
| Between form fields | `space-y-4` (16px) |
| Between card grid | `gap-4` (16px) |

---

## 8. Overflow & Scroll Rules

### 8.1 Preventing Horizontal Overflow

| Rule | Implementation |
|------|----------------|
| Container | `overflow-x-hidden` on body if needed |
| Tables | Wrap in `overflow-x-auto` |
| Code blocks | Wrap in `overflow-x-auto` |
| Images | `max-w-full h-auto` |
| Text | `break-words` for user-generated content |

### 8.2 Scroll Behavior

```css
/* globals.css */
html {
  scroll-behavior: smooth;
  scroll-padding-top: 80px; /* Account for sticky navbar */
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}
```

---

## 9. Motion & Animation Rules

### 9.1 Reduced Motion

```css
/* globals.css — respect user preference */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### 9.2 Framer Motion Viewport Triggers

```tsx
// Animate sections on scroll into view — once only
<motion.div
  variants={fadeInUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: "-50px" }}
>
  {children}
</motion.div>
```

| Rule | Detail |
|------|--------|
| Trigger | `whileInView` with `viewport={{ once: true }}` |
| Margin | `-50px` (trigger 50px before element enters viewport) |
| Stagger | `staggerChildren: 0.1` for lists/grids |
| Duration | Max 500ms per element |
| Easing | `easeOut` |
| Disable | When `prefers-reduced-motion: reduce` is active |

---

## 10. Responsive Testing Checklist

### Per Component
- [ ] Renders correctly at 360px, 375px, 414px (mobile)
- [ ] Renders correctly at 768px, 1024px (tablet)
- [ ] Renders correctly at 1280px, 1440px (desktop)
- [ ] No horizontal scroll at any breakpoint
- [ ] Touch targets >= 44px on mobile
- [ ] Images scale proportionally (no stretching/crushing)
- [ ] Text is readable without zooming on mobile
- [ ] CTA buttons are thumb-reachable on mobile

### Per Page
- [ ] Navigation works (hamburger on mobile, full nav on desktop)
- [ ] All forms are usable on mobile (inputs don't zoom in on iOS)
- [ ] WhatsApp redirect works on Android and iOS
- [ ] Click-to-call works on mobile
- [ ] Floating WA button doesn't overlap content
- [ ] Footer displays correctly (stacked mobile, columns desktop)
- [ ] Page passes Lighthouse mobile audit (score > 90)
- [ ] Page passes Lighthouse desktop audit (score > 95)

### iOS-Specific
- [ ] Font size >= 16px on inputs (prevents auto-zoom on iOS)
- [ ] `tel:` links open phone app
- [ ] `wa.me` links open WhatsApp app
- [ ] Safe area insets respected (notch/home indicator)

---

## 11. Responsive Class Reference

### Quick Patterns

```tsx
// Stack to grid
"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"

// Show/hide
"hidden lg:block"          /* Desktop only */
"lg:hidden"                /* Mobile + tablet only */
"hidden sm:inline"         /* Tablet + desktop */

// Responsive text
"text-sm sm:text-base lg:text-lg"
"text-2xl sm:text-3xl lg:text-4xl"

// Responsive padding
"p-4 sm:p-6 lg:p-8"
"py-10 sm:py-12 lg:py-16"
"px-4 sm:px-6 lg:px-8"

// Responsive flex direction
"flex flex-col sm:flex-row"
"flex flex-col-reverse sm:flex-row"

// Responsive sizing
"w-full sm:w-auto"
"h-64 sm:h-80 lg:h-96"

// Responsive gap
"gap-4 sm:gap-6 lg:gap-8"
"space-y-4 sm:space-y-6"

// Responsive text alignment
"text-center sm:text-left"
```
