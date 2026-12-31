# Design System Master File — NearFix

> **LOGIC:** When building a specific page, first check `design-system/nearfix/pages/[page-name].md`.
> If that file exists, its rules override this Master file.
> If not, follow this Master file and `docs/UI-SPEC.md` strictly.

---

**Project:** NearFix (Local home services & repair booking marketplace — Sylhet, Bangladesh)  
**Visual Revision:** Phase 02 — Creative Violet, Deep Indigo, Periwinkle & Powder Blue Design System  
**Default Theme:** Light Mode (`#FCFBFF` Pearl White) for first-time visitors (user preference persisted in `localStorage["nearfix-theme"]`, zero-flash pre-paint init in `src/lib/theme-script.ts`).

---

## Global Design Principles

- **Editorial Marketplace Richness:** Pearl White (`#FCFBFF`) canvas, crisp white cards (`#FFFFFF`), Soft Purple (`#F4F0FF`), Lavender (`#E4D9FA`), and Powder Blue (`#D9E8FA`) editorial accents, Primary Violet (`#6C3ED6`), Deep Indigo (`#37307D`), Periwinkle (`#A8B5F3`), and high-contrast Charcoal (`#1A1A1A`).
- **Zero Decorative Green / Orange / Yellow / Golden Branding:** Avoid green, emerald, orange, yellow, or golden branding across decorative UI surfaces and cards. Reserve accessible semantic status tokens (`--success-*`, `--warning-*`, `--error-*`, `--rating-*`) strictly for functional status indicators with icons and text labels.
- **No Rainbow Gradients or Cluttered Chrome:** Keep gradients disciplined to Violet / Deep Indigo / Periwinkle / Powder Blue editorial bands, Haikei-inspired subtle SVG waves, and restrained light-beam/spotlight surfaces.

---

## Color Palette (Phase 02 — Semantic CSS Tokens)

All tokens are defined in `src/app/globals.css` (`:root`, `:root[data-theme="dark"]` / `.dark`) and exposed via Tailwind CSS v4 `@theme inline`.

### Light Mode (Default)
| Color Name | HEX | CSS Variable | Intended Usage |
|---|---|---|---|
| Pearl White (Canvas) | `#FCFBFF` | `--bg-canvas`, `--bg-public`, `--surface-pearl` | Primary page canvas |
| Crisp White (Card / Nav) | `#FFFFFF` | `--bg-surface`, `--bg-card`, `--bg-nav` | Cards, navigation, dialogs |
| Soft Purple | `#F4F0FF` | `--brand-soft`, `--brand-subtle`, `--surface-soft-purple` | Active states, editorial card tints |
| Lavender | `#E4D9FA` | `--surface-lavender`, `--pastel-lavender` | Editorial surfaces, SVG waves, category tints |
| Powder Blue | `#D9E8FA` | `--surface-powder-blue`, `--accent-sky-bg` | Secondary editorial bands, provider accents |
| Periwinkle | `#A8B5F3` | `--brand-periwinkle` | Gradient border beams, subtle highlights |
| Primary Violet | `#6C3ED6` | `--brand-primary`, `--focus-ring` | Active indicators, focus rings, brand accents (`--brand-ink: #5A2EC0`) |
| Deep Indigo | `#37307D` | `--brand-indigo`, `--brand-navy`, `--brand-button-hover` | Editorial promo banners, high-contrast badges, CTA hover |
| Charcoal (Text / CTA) | `#1A1A1A` | `--fg-primary`, `--brand-button` | Primary ink & high-contrast CTA buttons (`--fg-on-brand: #FFFFFF`) |
| Secondary / Muted Text | `#565368` / `#6C6880` | `--fg-secondary` / `--fg-muted` | Descriptions, metadata (`>= 4.9:1` AA on `#FCFBFF`) |
| Cool Neutral Borders | `#EAE6F5` / `#DDD6F0` / `#C2B6E3` | `--border-subtle` / `--border-default` / `--border-strong` | Hairlines, inputs, hover borders |

### Dark Mode (Obsidian-Indigo)
| Color Name | HEX | CSS Variable | Intended Usage |
|---|---|---|---|
| Obsidian-Indigo Canvas | `#111019` | `--bg-canvas`, `--bg-public`, `--bg-dashboard` | Primary dark canvas |
| Navigation & Subtle | `#161522` / `#171624` | `--bg-nav` / `--bg-subtle` | Sticky header, bottom nav, secondary surfaces |
| Card Surface | `#1E1C2E` | `--bg-surface`, `--bg-card` | Cards, panels, dialogs |
| Elevated / Input | `#26233A` / `#242138` | `--bg-elevated` / `--bg-input` | Search bars, popovers |
| Lavender / Powder Dark | `#251E42` / `#18233A` | `--surface-lavender` / `--surface-powder-blue` | Editorial dark card tints |
| Primary Text & CTA | `#F7F5FF` / `#FCFBFF` | `--fg-primary` / `--brand-button` | Primary ink & solid CTAs (`--fg-on-brand: #1A1A1A`) |
| Violet / Periwinkle Accent | `#B89CFF` / `#A8B5F3` | `--brand-primary`, `--brand-ink` / `--brand-periwinkle` | Active links, highlights, focus rings |
| Indigo Borders | `#2A2740` / `#343050` / `#4E4775` | `--border-subtle` / `--border-default` / `--border-strong` | Hairlines, controls, hover states |

---

## Typography & Button Scale (Self-Hosted `next/font/local`)

| Role | Font Family | Scale |
|---|---|---|
| **Hero Heading (`.nf-hero`)** | `Plus Jakarta Sans` / `Hind Siliguri` | `30–36px` mobile (`clamp(1.875rem, 1.35rem + 2.35vw, 3.5rem)`) → `48–56px` desktop |
| **Section Heading (`.nf-h2`)** | `Plus Jakarta Sans` / `Hind Siliguri` | `26–32px` (`clamp(1.625rem, 1.42rem + 0.65vw, 2rem)`) |
| **Body & UI** | `DM Sans` / `Hind Siliguri` | `14–16px` (`line-height: 1.62` EN / `1.72` BN) |
| **Primary Buttons** | `Button` / `ShimmerButton` | `sm: 40px`, `md: 48px`, `lg: 52px` (`150–180ms` hover/tap) |
| **Prices & Refs** | `JetBrains Mono` | `tabular-nums` (`.nf-price`) |

---

## Reusable Creative Components (`src/components/creative/`)

- **Backgrounds (`backgrounds.tsx`):** `LavenderMeshBackground`, `PeriwinkleGradientBackground`, `SoftBlueGradientBackground`, `SubtleGridBackdrop`, `AbstractWaveBackdrop` (Haikei-inspired SVG waves).
- **Interactive Surfaces:** `HoverBorderGradient`, `BorderBeam`, `SubtleSpotlightCard` (optional desktop tilt), `BlurFade`, `AnimatedGradientText`, `ShimmerButton` / `ShimmerLinkButton`.
- **Accessibility:** WCAG AA contrast, `44px+` mobile touch targets, `2px solid var(--focus-ring)`, `prefers-reduced-motion: reduce` respected globally.
