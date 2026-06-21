# Design System — Klinik Care One Medisline Website

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** PRD v1.0 (19 Juni 2026)
> **Stack:** Tailwind CSS + shadcn/ui + Framer Motion
> **Principle:** Mobile-first, Accessibility-first

---

## 1. Color Palette

### 1.1 Brand Colors

| Token | Hex | Tailwind Class | Usage | Contrast on White |
|-------|-----|----------------|-------|-------------------|
| `--primary` | `#1B7A6B` | `text-primary`, `bg-primary` | Header, CTA buttons, accent, links | 4.6:1 AA |
| `--primary-foreground` | `#FFFFFF` | `text-primary-foreground` | Text on primary backgrounds | — |
| `--secondary` | `#FFFFFF` | `bg-secondary` | Main background | — |
| `--accent` | `#D4AF37` | `text-accent`, `bg-accent` | Highlights, premium badges, icons | 2.1:1 (decorative only) |
| `--accent-foreground` | `#1F2937` | `text-accent-foreground` | Text on accent backgrounds | — |

### 1.2 Neutral Colors

| Token | Hex | Tailwind Class | Usage |
|-------|-----|----------------|-------|
| `--foreground` | `#1F2937` | `text-foreground` | Headings, body text |
| `--muted-foreground` | `#6B7280` | `text-muted-foreground` | Subtitles, captions, placeholders |
| `--muted` | `#F3F4F6` | `bg-muted` | Muted backgrounds, table stripes |
| `--border` | `#E5E7EB` | `border-border` | Dividers, card borders |
| `--input` | `#D1D5DB` | `border-input` | Form input borders |
| `--ring` | `#1B7A6B` | `ring-ring` | Focus ring color |

### 1.3 Semantic Colors

| Token | Hex | Tailwind Class | Usage |
|-------|-----|----------------|-------|
| `--success` | `#10B981` | `text-success`, `bg-success` | Success notifications, checkmarks |
| `--error` | `#EF4444` | `text-error`, `bg-error` | Error notifications, validation messages |
| `--warning` | `#F59E0B` | `text-warning`, `bg-warning` | Warning messages |
| `--info` | `#3B82F6` | `text-info`, `bg-info` | Informational badges |

### 1.4 Surface Colors

| Token | Hex | Tailwind Class | Usage |
|-------|-----|----------------|-------|
| `--background` | `#FFFFFF` | `bg-background` | Page background |
| `--background-alt` | `#F0FDFA` | `bg-background-alt` | Alternate section backgrounds |
| `--card` | `#FFFFFF` | `bg-card` | Card backgrounds |
| `--card-foreground` | `#1F2937` | `text-card-foreground` | Text on cards |
| `--popover` | `#FFFFFF` | `bg-popover` | Dropdown/modal backgrounds |

### 1.5 Special Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--whatsapp` | `#25D366` | Floating WA button, WA integrations |
| `--whatsapp-hover` | `#1DA851` | WA button hover state |

### 1.6 Tailwind Config Extension

```ts
// tailwind.config.ts — colors extension
colors: {
  border: "hsl(var(--border))",
  input: "hsl(var(--input))",
  ring: "hsl(var(--ring))",
  background: "hsl(var(--background))",
  foreground: "hsl(var(--foreground))",
  primary: {
    DEFAULT: "hsl(var(--primary))",
    foreground: "hsl(var(--primary-foreground))",
  },
  secondary: {
    DEFAULT: "hsl(var(--secondary))",
    foreground: "hsl(var(--secondary-foreground))",
  },
  destructive: {
    DEFAULT: "hsl(var(--destructive))",
    foreground: "hsl(var(--destructive-foreground))",
  },
  muted: {
    DEFAULT: "hsl(var(--muted))",
    foreground: "hsl(var(--muted-foreground))",
  },
  accent: {
    DEFAULT: "hsl(var(--accent))",
    foreground: "hsl(var(--accent-foreground))",
  },
  popover: {
    DEFAULT: "hsl(var(--popover))",
    foreground: "hsl(var(--popover-foreground))",
  },
  card: {
    DEFAULT: "hsl(var(--card))",
    foreground: "hsl(var(--card-foreground))",
  },
  success: "hsl(var(--success))",
  warning: "hsl(var(--warning))",
  whatsapp: {
    DEFAULT: "#25D366",
    hover: "#1DA851",
  },
  "background-alt": "hsl(var(--background-alt))",
}
```

### 1.7 Color Usage Rules

| Do | Don't |
|----|-------|
| Use `text-primary` for all CTA button backgrounds | Never use `accent` gold for body text (fails contrast) |
| Use `text-foreground` (#1F2937) for all body text | Never place white text on `accent` gold background |
| Use `bg-background-alt` for alternating sections | Never use `bg-primary` as a full-page background |
| Use `whatsapp` color exclusively for WA-related elements | Never use `whatsapp` green for non-WA buttons |
| Verify all text passes WCAG 4.5:1 contrast ratio | Never rely on color alone to convey information |

---

## 2. Typography

### 2.1 Font Families

| Role | Font | Tailwind Class | Weight | Fallback |
|------|------|---------------|--------|----------|
| Display / Headings | Poppins | `font-heading` | 600, 700 | sans-serif |
| Body / UI | Inter | `font-sans` | 400, 500, 600 | sans-serif |

### 2.2 Google Fonts Loading

```tsx
// app/layout.tsx
import { Inter, Poppins } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});
```

### 2.3 Type Scale

| Level | Desktop | Mobile | Line Height | Letter Spacing | Tailwind | Token |
|-------|---------|--------|-------------|----------------|----------|-------|
| Display | 56px | 36px | 1.1 | -0.02em | `text-display` | Hero tagline (rare) |
| H1 | 48px | 32px | 1.15 | -0.02em | `text-h1` | Page titles, hero |
| H2 | 36px | 24px | 1.2 | -0.01em | `text-h2` | Section headings |
| H3 | 24px | 18px | 1.3 | 0 | `text-h3` | Card titles, subsections |
| H4 | 20px | 16px | 1.4 | 0 | `text-h4` | Card subtitles |
| Body | 16px | 14px | 1.6 | 0 | `text-body` | Paragraphs, descriptions |
| Small | 14px | 12px | 1.5 | 0.01em | `text-small` | Captions, metadata |
| XSmall | 12px | 11px | 1.4 | 0.02em | `text-xsmall` | Legal, footnotes |
| Button | 16px | 14px | 1 | 0.01em | `text-button` | Button labels |

### 2.4 Typography Tailwind Config

```ts
// tailwind.config.ts
fontFamily: {
  sans: ["var(--font-inter)", "system-ui", "sans-serif"],
  heading: ["var(--font-poppins)", "system-ui", "sans-serif"],
},
fontSize: {
  display: ["clamp(2.25rem, 5vw, 3.5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
  h1: ["clamp(2rem, 4vw, 3rem)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
  h2: ["clamp(1.5rem, 3vw, 2.25rem)", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
  h3: ["clamp(1.125rem, 2vw, 1.5rem)", { lineHeight: "1.3" }],
  h4: ["clamp(1rem, 1.5vw, 1.25rem)", { lineHeight: "1.4" }],
  body: ["clamp(0.875rem, 1.2vw, 1rem)", { lineHeight: "1.6" }],
  small: ["clamp(0.75rem, 1vw, 0.875rem)", { lineHeight: "1.5" }],
  xsmall: ["clamp(0.6875rem, 0.9vw, 0.75rem)", { lineHeight: "1.4" }],
  button: ["clamp(0.875rem, 1.2vw, 1rem)", { lineHeight: "1" }],
},
```

### 2.5 Heading Hierarchy Rules

- Every page has exactly **one `<h1>`**
- Headings follow strict hierarchy: `h1` -> `h2` -> `h3` (never skip levels)
- All headings use `font-heading` (Poppins)
- Body text uses `font-sans` (Inter)
- Minimum rendered font size: **12px** (accessibility floor)

---

## 3. Spacing System

### 3.1 Base Scale (4px grid)

| Token | Value | Tailwind | Usage |
|-------|-------|----------|-------|
| `space-0.5` | 2px | `p-0.5`, `m-0.5` | Micro adjustments |
| `space-1` | 4px | `p-1`, `m-1` | Icon padding, tight gaps |
| `space-2` | 8px | `p-2`, `m-2` | Input padding, small gaps |
| `space-3` | 12px | `p-3`, `m-3` | Card inner padding (compact) |
| `space-4` | 16px | `p-4`, `m-4` | Card padding, standard gaps |
| `space-5` | 20px | `p-5`, `m-5` | Section inner spacing (mobile) |
| `space-6` | 24px | `p-6`, `m-6` | Card padding (desktop), form gaps |
| `space-8` | 32px | `p-8`, `m-8` | Section gaps |
| `space-10` | 40px | `py-10` | Section padding (mobile) |
| `space-12` | 48px | `py-12` | Section gaps (desktop) |
| `space-16` | 64px | `py-16` | Section padding (desktop) |
| `space-20` | 80px | `py-20` | Hero padding |
| `space-24` | 96px | `py-24` | Major section separators |

### 3.2 Section Spacing Rules

| Context | Mobile (< 640px) | Tablet (640-1024px) | Desktop (> 1024px) |
|---------|-----------------|--------------------|--------------------|
| Section vertical padding | `py-10` (40px) | `py-12` (48px) | `py-16` (64px) |
| Section horizontal padding | `px-4` (16px) | `px-6` (24px) | `px-8` (32px) |
| Gap between sections | `gap-8` (32px) | `gap-10` (40px) | `gap-12` (48px) |
| Container max-width | 100% | 100% | `max-w-7xl` (1280px) |

### 3.3 Component Spacing

| Component | Padding | Gap | Border Radius |
|-----------|---------|-----|---------------|
| Card | `p-4` mobile, `p-6` desktop | `gap-4` between cards | `rounded-xl` (12px) |
| Button (default) | `px-6 py-3` | — | `rounded-lg` (8px) |
| Button (sm) | `px-4 py-2` | — | `rounded-md` (6px) |
| Button (lg) | `px-8 py-4` | — | `rounded-lg` (8px) |
| Input | `px-3 py-2.5` | `gap-2` label to input | `rounded-md` (6px) |
| Modal | `p-4` mobile, `p-6` desktop | `gap-4` sections | `rounded-2xl` (16px) |
| Badge | `px-2.5 py-0.5` | — | `rounded-full` |
| Navbar | `px-4 py-3` mobile, `px-8 py-4` desktop | `gap-6` links | — |
| Footer | `px-4 py-10` mobile, `px-8 py-16` desktop | `gap-8` columns | — |

---

## 4. Border Radius Tokens

| Token | Value | Tailwind | Usage |
|-------|-------|----------|-------|
| `radius-sm` | 4px | `rounded-sm` | Tags, small badges |
| `radius-md` | 6px | `rounded-md` | Inputs, small buttons |
| `radius-lg` | 8px | `rounded-lg` | Buttons, CTA |
| `radius-xl` | 12px | `rounded-xl` | Cards, panels |
| `radius-2xl` | 16px | `rounded-2xl` | Modals, large containers |
| `radius-full` | 9999px | `rounded-full` | Avatars, pills, badges |

---

## 5. Shadow Tokens

| Token | Tailwind | Usage |
|-------|----------|-------|
| `shadow-xs` | `shadow-xs` | Subtle elevation (inputs) |
| `shadow-sm` | `shadow-sm` | Cards (default state) |
| `shadow-md` | `shadow-md` | Cards (hover), dropdowns |
| `shadow-lg` | `shadow-lg` | Modals, popovers |
| `shadow-xl` | `shadow-xl` | Hero overlays |

### Shadow Hover Pattern

Cards use transition: `shadow-sm` -> `shadow-md` + `translateY(-4px)` on hover, with `transition-all duration-300`.

---

## 6. Animation Tokens

| Token | Duration | Easing | Tailwind | Usage |
|-------|----------|--------|----------|-------|
| Fast | 150ms | ease-in-out | `duration-150` | Hover states, focus rings |
| Normal | 300ms | ease-in-out | `duration-300` | Card hovers, menu toggles |
| Slow | 500ms | ease-out | `duration-500` | Section entrance animations |
| Pulse | 2000ms | ease-in-out | `animate-pulse` | Floating WA button pulse |

### Framer Motion Defaults

```ts
// lib/animations.ts
export const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
};
```

---

## 7. Breakpoint System

| Breakpoint | Min Width | Tailwind | Target Devices |
|------------|-----------|----------|----------------|
| `xs` | 0px | (default) | Small phones (320-359px) |
| `sm` | 640px | `sm:` | Large phones, phablets |
| `md` | 768px | `md:` | Tablets portrait |
| `lg` | 1024px | `lg:` | Tablets landscape, small laptops |
| `xl` | 1280px | `xl:` | Desktops |
| `2xl` | 1536px | `2xl:` | Large desktops |

### Breakpoint Rules

- **Mobile-first**: All base styles target mobile. Use `sm:`, `md:`, `lg:` to scale up.
- **Never** use `max-width` media queries (use Tailwind's `min-width` approach).
- Test at: 360px, 375px, 414px, 768px, 1024px, 1280px, 1440px.

---

## 8. Z-Index Scale

| Token | Value | Usage |
|-------|-------|-------|
| `z-base` | 0 | Default content |
| `z-dropdown` | 10 | Dropdown menus |
| `z-sticky` | 20 | Sticky navbar |
| `z-overlay` | 30 | Mobile menu overlay, modal backdrop |
| `z-modal` | 40 | Modal content |
| `z-fab` | 50 | Floating WhatsApp button |
| `z-tooltip` | 60 | Tooltips, popovers |

---

## 9. Design Token Summary (CSS Variables)

```css
/* globals.css — Light theme */
@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 215 25% 17%;
    --card: 0 0% 100%;
    --card-foreground: 215 25% 17%;
    --popover: 0 0% 100%;
    --popover-foreground: 215 25% 17%;
    --primary: 168 63% 29%;
    --primary-foreground: 0 0% 100%;
    --secondary: 0 0% 100%;
    --secondary-foreground: 215 25% 17%;
    --muted: 220 14% 96%;
    --muted-foreground: 220 9% 46%;
    --accent: 45 65% 52%;
    --accent-foreground: 215 25% 17%;
    --destructive: 0 84% 60%;
    --destructive-foreground: 0 0% 100%;
    --success: 160 84% 39%;
    --warning: 38 92% 50%;
    --border: 220 13% 91%;
    --input: 220 13% 82%;
    --ring: 168 63% 29%;
    --radius: 0.75rem;
    --background-alt: 168 84% 97%;
  }

  .dark {
    --background: 222 47% 11%;
    --foreground: 210 40% 98%;
    --card: 222 47% 14%;
    --card-foreground: 210 40% 98%;
    --popover: 222 47% 14%;
    --popover-foreground: 210 40% 98%;
    --primary: 168 63% 39%;
    --primary-foreground: 0 0% 100%;
    --secondary: 222 47% 18%;
    --secondary-foreground: 210 40% 98%;
    --muted: 222 47% 18%;
    --muted-foreground: 215 20% 65%;
    --accent: 45 65% 52%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 62% 50%;
    --destructive-foreground: 0 0% 100%;
    --success: 160 84% 39%;
    --warning: 38 92% 50%;
    --border: 217 33% 22%;
    --input: 217 33% 22%;
    --ring: 168 63% 39%;
    --background-alt: 168 30% 12%;
  }
}
```

---

## 10. Icon System

| Library | Package | Usage |
|---------|---------|-------|
| Lucide React | `lucide-react` | All UI icons |
| Custom SVG | `/public/icons/` | WhatsApp logo, clinic-specific |

### Icon Size Tokens

| Token | Size | Tailwind | Usage |
|-------|------|----------|-------|
| `icon-xs` | 14px | `size-3.5` | Inline text icons |
| `icon-sm` | 16px | `size-4` | Button icons, nav items |
| `icon-md` | 20px | `size-5` | Default UI icons |
| `icon-lg` | 24px | `size-6` | Section icons, card icons |
| `icon-xl` | 32px | `size-8` | Feature highlights, hero icons |
| `icon-2xl` | 48px | `size-12` | Service icons, large decorative |

### Icon Rules

- Always set `aria-hidden="true"` on decorative icons
- Use `aria-label` on icon-only buttons
- Stroke width: `1.5px` default, `2px` for emphasis
- Color: inherit from parent (`currentColor`)
