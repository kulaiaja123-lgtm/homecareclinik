# UI Guidelines — Klinik Care One Medisline Website

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0, Design System v1.0
> **Stack:** Next.js 14 + Tailwind CSS + shadcn/ui + Framer Motion

---

## 1. Layout Rules

### 1.1 Container

| Property | Value | Tailwind |
|----------|-------|----------|
| Max width | 1280px | `max-w-7xl` |
| Centering | Auto margins | `mx-auto` |
| Horizontal padding (mobile) | 16px | `px-4` |
| Horizontal padding (tablet) | 24px | `sm:px-6` |
| Horizontal padding (desktop) | 32px | `lg:px-8` |

```tsx
// Standard container pattern
<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
  {children}
</div>
```

### 1.2 Grid System

| Context | Mobile | Tablet | Desktop | Tailwind |
|---------|--------|--------|---------|----------|
| Service cards | 1 col | 2 col | 3 col | `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` |
| Team members | 1 col | 2 col | 3-4 col | `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4` |
| Blog articles | 1 col | 2 col | 3 col | `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` |
| Footer columns | 1 col | 2 col | 4 col | `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` |
| USP pillars | 1 col | 2 col | 5 col | `grid-cols-1 sm:grid-cols-2 lg:grid-cols-5` |
| Testimonials | 1 col | 1 col | 3 col | `grid-cols-1 lg:grid-cols-3` |
| Contact (map + form) | 1 col | 1 col | 2 col | `grid-cols-1 lg:grid-cols-2` |
| Statistics | 2 col | 3 col | 3-4 col | `grid-cols-2 md:grid-cols-3 lg:grid-cols-4` |

### 1.3 Section Layout Pattern

```tsx
// Standard section wrapper
<section className="py-10 sm:py-12 lg:py-16">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    {/* Section header */}
    <div className="mx-auto max-w-2xl text-center mb-8 lg:mb-12">
      <h2 className="font-heading text-h2 font-semibold text-foreground">
        Section Title
      </h2>
      <p className="mt-3 text-body text-muted-foreground">
        Section subtitle description
      </p>
    </div>

    {/* Section content */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {children}
    </div>
  </div>
</section>
```

### 1.4 Alternating Section Backgrounds

Alternate between `bg-background` and `bg-background-alt` for visual separation:

```tsx
<section className="bg-background py-16">...</section>
<section className="bg-background-alt py-16">...</section>
<section className="bg-background py-16">...</section>
```

### 1.5 Page Layout Template

```tsx
// Every page follows this structure
<main className="min-h-screen">
  {/* Hero / Page Header */}
  <section className="bg-primary py-16 lg:py-20">...</section>

  {/* Content Sections */}
  <section className="py-10 lg:py-16">...</section>

  {/* CTA Banner */}
  <section className="bg-primary py-12 lg:py-16">...</section>
</main>
```

---

## 2. Button Rules

### 2.1 Button Variants

| Variant | Class Pattern | Usage |
|---------|---------------|-------|
| Primary | `bg-primary text-primary-foreground hover:bg-primary/90` | Main CTAs, form submits |
| Secondary | `border-2 border-primary text-primary bg-transparent hover:bg-primary/5` | Secondary actions |
| Ghost | `text-foreground hover:bg-muted` | Tertiary actions, nav links |
| Destructive | `bg-destructive text-destructive-foreground hover:bg-destructive/90` | Delete, error actions |
| WhatsApp | `bg-whatsapp text-white hover:bg-whatsapp-hover` | WhatsApp-specific CTAs |

### 2.2 Button Sizes

| Size | Padding | Font | Min Height | Usage |
|------|---------|------|------------|-------|
| `sm` | `px-4 py-2` | `text-sm` | 36px | Inline actions, card buttons |
| `default` | `px-6 py-3` | `text-button` | 44px | Most CTAs, form submits |
| `lg` | `px-8 py-4` | `text-lg` | 52px | Hero CTA, major actions |

### 2.3 Button Rules

| Rule | Detail |
|------|--------|
| Min touch target | **44x44px** on mobile (WCAG 2.5.8) |
| Border radius | `rounded-lg` (8px) |
| Font weight | `font-semibold` (600) |
| Focus ring | `focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2` |
| Disabled state | `disabled:opacity-50 disabled:pointer-events-none` |
| Loading state | Show spinner icon + `disabled`, keep button width |
| Icon + text gap | `gap-2` between icon and label |
| Full-width mobile | `w-full` on mobile for primary CTAs in forms |
| Max buttons per section | **2** (one primary, one secondary) |

---

## 3. Form Rules

### 3.1 Form Architecture

| Layer | Tool | Responsibility |
|-------|------|----------------|
| State & Validation | React Hook Form + Zod | Schema validation, form state |
| UI Components | shadcn/ui `Form` | Accessible labels, error display |
| Styling | Tailwind CSS | Consistent spacing, focus states |

### 3.2 Input Field Pattern

```tsx
// Standard form field pattern
<div className="space-y-2">
  <Label htmlFor="name" className="text-sm font-medium text-foreground">
    Nama Lengkap <span className="text-destructive">*</span>
  </Label>
  <Input
    id="name"
    placeholder="Masukkan nama lengkap"
    className="w-full rounded-md border border-input bg-background px-3 py-2.5
               text-body text-foreground placeholder:text-muted-foreground
               focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1
               disabled:opacity-50"
  />
  {/* Error message — shown conditionally */}
  <p className="text-small text-destructive" role="alert">
    {error?.message}
  </p>
</div>
```

### 3.3 Form Layout Rules

| Rule | Value |
|------|-------|
| Field vertical gap | `space-y-4` (16px) between fields |
| Label font | `text-sm font-medium text-foreground` |
| Required indicator | Red asterisk `*` after label text |
| Input height | Min **44px** (touch target) |
| Input padding | `px-3 py-2.5` |
| Input border radius | `rounded-md` (6px) |
| Error message | `text-small text-destructive`, with `role="alert"` |
| Help text | `text-small text-muted-foreground` below input |
| Form max-width | `max-w-md` (448px) for standalone, `max-w-lg` (512px) for complex |
| Submit button | Full-width on mobile, auto-width on desktop |

### 3.4 Booking Form Specifics (F-002)

| Field | Type | Component | Validation (Zod) |
|-------|------|-----------|-------------------|
| Layanan | Select/Dropdown | shadcn `Select` | `z.enum([...])` - required |
| Tanggal | Date picker | shadcn `DatePicker` / native | `z.string()` - required, future date |
| Nama Lengkap | Text input | shadcn `Input` | `z.string().min(2)` - required |
| Nomor HP | Tel input | shadcn `Input` | `z.string().regex(/^08\d{8,12}$/)` - required |

### 3.5 Contact Form Specifics (F-005)

| Field | Type | Component | Validation (Zod) |
|-------|------|-----------|-------------------|
| Nama | Text input | shadcn `Input` | `z.string().min(2)` - required |
| Email | Email input | shadcn `Input` | `z.string().email()` - required |
| Pesan | Textarea | shadcn `Textarea` | `z.string().min(10)` - required |

### 3.6 Form Accessibility

- Every `<input>` has an associated `<label>` with matching `htmlFor`/`id`
- Error messages use `aria-describedby` linking to the input
- Invalid inputs get `aria-invalid="true"`
- Error container uses `role="alert"` for screen reader announcement
- Focus moves to first error on submit failure
- Tab order follows visual layout order

---

## 4. Table Rules

### 4.1 Pricing Table Pattern

```tsx
// Responsive pricing table
<div className="w-full overflow-x-auto">
  <table className="w-full min-w-[500px] border-collapse text-left">
    <thead>
      <tr className="border-b-2 border-primary bg-background-alt">
        <th className="px-4 py-3 text-small font-semibold text-foreground">Paket</th>
        <th className="px-4 py-3 text-small font-semibold text-foreground">Layanan</th>
        <th className="px-4 py-3 text-small font-semibold text-foreground text-right">Harga</th>
      </tr>
    </thead>
    <tbody>
      <tr className="border-b border-border hover:bg-muted/50">
        <td className="px-4 py-3 text-body text-foreground">Basic</td>
        <td className="px-4 py-3 text-body text-muted-foreground">...</td>
        <td className="px-4 py-3 text-body text-foreground text-right font-semibold">
          Rp 500.000
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

### 4.2 Table Rules

| Rule | Detail |
|------|--------|
| Responsive wrapper | Always wrap in `overflow-x-auto` for mobile scroll |
| Min width | Set `min-w-[500px]` on table to prevent crushing |
| Header style | `bg-background-alt`, `font-semibold`, `text-small` |
| Row borders | `border-b border-border` between rows |
| Row hover | `hover:bg-muted/50` on desktop |
| Price column | Right-aligned, `font-semibold` |
| Stripe rows (optional) | Odd rows: `odd:bg-muted/30` |
| Padding | `px-4 py-3` all cells |
| Font | `text-body` for data, `text-small` for headers |

### 4.3 Mobile Card Fallback

For complex tables, render cards on mobile and table on desktop:

```tsx
{/* Mobile: Card layout */}
<div className="block sm:hidden space-y-4">
  {items.map(item => (
    <Card key={item.id} className="p-4 rounded-xl shadow-sm">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-foreground">{item.name}</h3>
          <p className="text-small text-muted-foreground">{item.description}</p>
        </div>
        <span className="font-semibold text-primary">{item.price}</span>
      </div>
    </Card>
  ))}
</div>

{/* Desktop: Table layout */}
<div className="hidden sm:block overflow-x-auto">
  <table>...</table>
</div>
```

---

## 5. Modal Rules

### 5.1 Modal Architecture

| Property | Value |
|----------|-------|
| Component | shadcn/ui `Dialog` |
| Backdrop | `bg-black/50` with `backdrop-blur-sm` |
| Border radius | `rounded-2xl` (16px) |
| Shadow | `shadow-lg` |
| Max width | `max-w-md` (448px) for booking, `max-w-lg` (512px) for complex |
| Padding | `p-4` mobile, `p-6` desktop |
| Animation | `scale-in` (Framer Motion) or shadcn default |
| Close mechanism | X button (top-right), backdrop click, Escape key |

### 5.2 Modal Layout

```tsx
<Dialog>
  <DialogContent className="sm:max-w-md rounded-2xl p-4 sm:p-6">
    {/* Header */}
    <DialogHeader>
      <DialogTitle className="font-heading text-h3 font-semibold">
        Booking Layanan
      </DialogTitle>
      <DialogDescription className="text-body text-muted-foreground">
        Isi form berikut, kami akan hubungi Anda via WhatsApp.
      </DialogDescription>
    </DialogHeader>

    {/* Body — Form */}
    <form className="space-y-4 mt-4">
      {/* Form fields */}
    </form>

    {/* Footer — Actions */}
    <DialogFooter className="flex-col sm:flex-row gap-2 mt-4">
      <Button variant="secondary" onClick={onClose}>Batal</Button>
      <Button variant="whatsapp" className="w-full sm:w-auto">
        <MessageCircle className="size-4" />
        Kirim via WhatsApp
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

### 5.3 Modal Rules

| Rule | Detail |
|------|--------|
| Focus trap | Focus stays inside modal when open |
| Initial focus | First focusable element (usually first input) |
| Body scroll | Disabled when modal is open (`overflow: hidden` on body) |
| Stacking | Max 1 modal at a time for MVP |
| Mobile behavior | Full-screen sheet on mobile (optional) or centered with margin |
| Dismiss | Always provide X button + backdrop dismiss + Escape key |
| ARIA | `role="dialog"`, `aria-modal="true"`, `aria-labelledby` pointing to title |

---

## 6. Navigation Rules

### 6.1 Desktop Navigation (> 1024px)

| Property | Value |
|----------|-------|
| Position | Sticky top (`sticky top-0`) |
| Background | `bg-background/80 backdrop-blur-md` on scroll, `bg-background` at top |
| Height | 64-72px |
| Border | `border-b border-border` when scrolled |
| Z-index | `z-sticky` (20) |
| Layout | `[Logo] --- [Nav Links] --- [CTA Button]` |
| Nav links | `text-body font-medium text-foreground hover:text-primary transition-colors` |
| Active link | `text-primary font-semibold` |
| Dropdown | "Layanan" has dropdown on hover (`group-hover`) |
| CTA button | Primary variant, `sm` size |

### 6.2 Mobile Navigation (< 1024px)

| Property | Value |
|----------|-------|
| Trigger | Hamburger icon (Lucide `Menu`), right-aligned |
| Menu type | Slide-in from right |
| Overlay | `bg-black/50` backdrop |
| Animation | Framer Motion `slideIn` from right, 300ms |
| Width | 80% viewport max, `max-w-sm` |
| Close | X button, overlay tap, or link click |
| Links | Stacked, `text-h4 font-medium`, `py-3` each |
| CTA | Full-width primary button at bottom of menu |
| Submenu | Accordion expand for "Layanan" |

### 6.3 Breadcrumbs

```tsx
// Breadcrumb on service detail & blog pages
<nav aria-label="Breadcrumb" className="mb-6">
  <ol className="flex items-center gap-1.5 text-small text-muted-foreground">
    <li><Link href="/" className="hover:text-primary">Home</Link></li>
    <li><ChevronRight className="size-3.5" /></li>
    <li><Link href="/layanan" className="hover:text-primary">Layanan</Link></li>
    <li><ChevronRight className="size-3.5" /></li>
    <li aria-current="page" className="text-foreground font-medium">Home Care</li>
  </ol>
</nav>
```

---

## 7. Card Rules

### 7.1 Service Card

```tsx
<Card className="group rounded-xl shadow-sm border border-border bg-card
                 hover:shadow-md hover:-translate-y-1 transition-all duration-300
                 cursor-pointer overflow-hidden">
  <CardHeader className="p-4 sm:p-6 pb-0">
    <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
      <ServiceIcon className="size-6 text-primary" />
    </div>
    <CardTitle className="font-heading text-h3 font-semibold">{title}</CardTitle>
  </CardHeader>
  <CardContent className="p-4 sm:p-6 pt-2">
    <p className="text-body text-muted-foreground">{description}</p>
  </CardContent>
  <CardFooter className="p-4 sm:p-6 pt-0">
    <Link href={href} className="text-primary font-medium text-body hover:underline
                                  inline-flex items-center gap-1">
      Selengkapnya <ArrowRight className="size-4" />
    </Link>
  </CardFooter>
</Card>
```

### 7.2 Testimonial Card

```tsx
<Card className="rounded-xl shadow-sm border border-border bg-card p-6">
  <blockquote>
    <p className="text-body text-foreground italic">"{testimonial.quote}"</p>
  </blockquote>
  <div className="mt-4 flex items-center gap-3">
    {photo && (
      <Image src={photo} alt={name} width={40} height={40}
             className="rounded-full object-cover" />
    )}
    <div>
      <p className="text-small font-semibold text-foreground">{name}</p>
      <p className="text-xsmall text-muted-foreground">{role}</p>
    </div>
  </div>
</Card>
```

### 7.3 Blog Article Card

```tsx
<Card className="group rounded-xl shadow-sm border border-border bg-card
                 overflow-hidden hover:shadow-md transition-shadow duration-300">
  <div className="aspect-video overflow-hidden">
    <Image src={featuredImage} alt={title} width={600} height={340}
           className="object-cover group-hover:scale-105 transition-transform duration-300" />
  </div>
  <CardContent className="p-4 sm:p-6">
    <time className="text-xsmall text-muted-foreground">{formattedDate}</time>
    <h3 className="mt-1 font-heading text-h4 font-semibold text-foreground
                    group-hover:text-primary transition-colors">
      <Link href={href}>{title}</Link>
    </h3>
    <p className="mt-2 text-body text-muted-foreground line-clamp-2">{excerpt}</p>
  </CardContent>
</Card>
```

---

## 8. Dark Mode Rules

### 8.1 Strategy

| Aspect | Decision |
|--------|----------|
| Default | Light mode |
| Toggle | Optional (Phase 2), not in MVP |
| Implementation | CSS variables via `.dark` class on `<html>` |
| Tailwind | `darkMode: "class"` in config |
| System preference | Respect `prefers-color-scheme` via `next-themes` if implemented |

### 8.2 Dark Mode Color Mapping

| Element | Light | Dark |
|---------|-------|------|
| Page background | `#FFFFFF` | `#0F172A` |
| Card background | `#FFFFFF` | `#1E293B` |
| Primary text | `#1F2937` | `#F8FAFC` |
| Secondary text | `#6B7280` | `#94A3B8` |
| Primary button | `#1B7A6B` | `#2DD4A8` (lighter for dark bg) |
| Border | `#E5E7EB` | `#334155` |
| Background alt | `#F0FDFA` | `#0D2A25` |
| Input border | `#D1D5DB` | `#334155` |

### 8.3 Dark Mode Implementation Checklist

- [ ] All backgrounds use `bg-background` / `bg-card` (never hardcoded white)
- [ ] All text uses `text-foreground` / `text-muted-foreground` (never hardcoded black)
- [ ] Borders use `border-border` (never hardcoded gray)
- [ ] Images: Add subtle `bg-muted` behind transparent images
- [ ] Shadows: Reduce shadow opacity in dark mode, use border instead
- [ ] WhatsApp button: Keep green, slightly brighter for dark bg

### 8.4 MVP Decision

Dark mode CSS variables are **pre-configured** in the design system (see DESIGN_SYSTEM.md Section 9) but the toggle UI is deferred to Phase 2. All components should be built dark-mode-compatible using semantic tokens.

---

## 9. Accessibility Rules (WCAG 2.1 AA)

### 9.1 Color Contrast

| Element | Min Ratio | Standard |
|---------|-----------|----------|
| Body text (14-16px) | 4.5:1 | WCAG 1.4.3 |
| Large text (>=18px bold, >=24px) | 3:1 | WCAG 1.4.3 |
| UI components (buttons, inputs) | 3:1 | WCAG 1.4.11 |
| Decorative elements | No requirement | - |

### 9.2 Keyboard Navigation

| Element | Key | Action |
|---------|-----|--------|
| Link / Button | Enter, Space | Activate |
| Dropdown | Arrow keys | Navigate options |
| Modal | Escape | Close |
| Tab order | Tab / Shift+Tab | Follow visual order |
| Focus indicator | - | 2px ring, `ring-ring` |

### 9.3 Focus States

```css
/* Global focus-visible style */
*:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
  border-radius: 2px;
}
```

### 9.4 Images & Alt Text

| Image Type | Alt Text | Example |
|------------|----------|---------|
| Informative | Descriptive text | `alt="Dr. Ahmad - Dokter Umum"` |
| Decorative | Empty string | `alt=""` |
| Functional (link) | Action description | `alt="Booking Home Care via WhatsApp"` |
| Complex (chart) | Long description in surrounding text | - |

### 9.5 ARIA Requirements

| Component | ARIA Attributes |
|-----------|-----------------|
| Navigation | `<nav aria-label="Main navigation">` |
| Breadcrumbs | `<nav aria-label="Breadcrumb">`, `aria-current="page"` |
| Modal | `role="dialog"`, `aria-modal="true"`, `aria-labelledby` |
| Alert (errors) | `role="alert"` |
| Tabs | `role="tablist"`, `role="tab"`, `aria-selected` |
| Accordion | `aria-expanded`, `aria-controls` |
| Form fields | `aria-required="true"`, `aria-invalid`, `aria-describedby` |

### 9.6 Accessibility Checklist (per AC-X04)

- [ ] Contrast ratio >= 4.5:1 for all text
- [ ] All images have appropriate alt text
- [ ] ARIA labels on all interactive elements
- [ ] Full keyboard navigation support
- [ ] Focus states clearly visible (2px ring)
- [ ] Minimum font size 14px
- [ ] Touch targets >= 44x44px on mobile
- [ ] No content conveyed by color alone
- [ ] Motion: respect `prefers-reduced-motion`

---

## 10. Image Rules

### 10.1 Image Optimization

| Rule | Implementation |
|------|---------------|
| Component | Always use `next/image` |
| Format | WebP preferred, fallback to JPEG/PNG |
| Sizing | Explicit `width` and `height` (prevent CLS) |
| Lazy loading | `loading="lazy"` for below-fold images |
| Priority | `priority={true}` for hero/LCP images |
| Max file size | < 200KB per image (optimized) |

### 10.2 Image Aspect Ratios

| Context | Ratio | Tailwind | Size |
|---------|-------|----------|------|
| Hero banner | 16:9 desktop, 4:3 mobile | `aspect-video` | 1280x720 / 800x600 |
| Service card | 16:9 | `aspect-video` | 600x340 |
| Blog card | 16:9 | `aspect-video` | 600x340 |
| Team member | 1:1 | `aspect-square` | 400x400 |
| Clinic gallery | 4:3 | `aspect-[4/3]` | 800x600 |
| Testimonial avatar | 1:1 | `aspect-square` | 80x80 |
| Logo | Auto | `h-8 sm:h-10 w-auto` | SVG preferred |
