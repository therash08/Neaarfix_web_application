# Design System Master File — NearFix

> **LOGIC:** When building a specific page, first check `design-system/nearfix/pages/[page-name].md`.
> If that file exists, its rules override this Master file.
> If not, follow this Master file and `docs/UI-SPEC.md` strictly.

---

**Project:** NearFix (Local home services & repair booking marketplace — Sylhet, Bangladesh)  
**Visual Revision:** Phase 5.1 — Urban Company-Inspired Clean Neutral Marketplace System  
**Default Theme:** Light Mode (`#FFFFFF`) for first-time visitors (user preference persisted in `localStorage["nearfix-theme"]`, zero-flash pre-paint init in `src/lib/theme-script.ts`).

---

## Global Design Principles

- **Clean Neutral Marketplace Architecture:** Pure white primary canvas (`#FFFFFF`), soft neutral secondary/input surfaces (`#F7F7F7`), high-contrast monochrome ink and primary CTA buttons (`#1A1A1A` light / `#FFFFFF` dark), and a disciplined single accent purple (`#6C3ED6` light / `#B69AFF` dark) reserved strictly for active states, subtle highlights, and focus rings.
- **No Green/Navy/Brown Clutter or Generic SaaS Styling:** Avoid dark navy surfaces, green brand styling, brown promotional banners, gratuitous gradients, glowing shadows, heavy decorative badges, and nested bordered card stacks.
- **Hierarchy Through Whitespace, Alignment & Real Photography:** Let generous breathing room, crisp `1px` neutral borders (`#E5E5E5` / `#363636`), clean sans-serif typography, and authentic Sylhet home-service photography carry the page.
- **Brand Assets:** Preserve the official NearFix brand logo identity (`src/components/brand/brand-logo.tsx`) and real photography with zero text overlays on hero photos.

---

## Color Palette (Phase 5.1 — Semantic CSS Tokens)

All tokens are defined in `src/app/globals.css` (`:root`, `:root[data-theme="dark"]` / `.dark`) and exposed via Tailwind CSS v4 `@theme inline`.

### Light Mode (Default)
| Color Name | HEX | CSS Variable | Intended Usage & WCAG Contrast |
|---|---|---|---|
| Main Background | `#FFFFFF` | `--bg-canvas`, `--bg-public`, `--bg-surface`, `--bg-card`, `--bg-nav` | Primary page canvas, cards, sticky navbar |
| Secondary / Input Surface | `#F7F7F7` | `--bg-subtle`, `--bg-secondary`, `--bg-input`, `--bg-dashboard`, `--action-secondary-bg` | Inputs, search controls, category icon tiles, secondary bands |
| Muted Surface | `#EFEFEF` | `--bg-muted` | Hover neutrals, skeletons, subtle wells |
| Primary Text & Primary CTA | `#1A1A1A` | `--fg-primary`, `--brand-button` | Headings, primary copy, solid primary CTA buttons (`17.4:1` on `#FFFFFF`) |
| Secondary Text | `#666666` | `--fg-secondary` | Supporting copy, descriptions (`5.74:1` on `#FFFFFF`) |
| Muted Text | `#707070` | `--fg-muted`, `--fg-muted-soft` | Captions, metadata, helper copy (`4.95:1` on `#FFFFFF`, `4.61:1` on `#F7F7F7`) |
| Primary Button Hover | `#333333` | `--brand-button-hover` | Hover state for primary buttons (`--fg-on-brand: #FFFFFF`) |
| Sparing Accent Purple | `#6C3ED6` | `--brand-primary`, `--brand-ink`, `--focus-ring` | Active nav underline, active states, subtle highlights, focus rings (`6.65:1` on `#FFFFFF`) |
| Accent Hover | `#5730B8` | `--brand-hover` | Purple link/accent hover state |
| Soft Purple Highlight | `#F4F0FF` | `--brand-soft`, `--brand-subtle`, `--state-selected-bg` | Selected pills, soft icon fills (`--brand-border: #DDD2FA`) |
| Neutral Border | `#E5E5E5` / `#CCCCCC` | `--border-subtle`, `--border-default` / `--border-strong` | Hairline dividers, search/panel borders, hover outlines |

### Dark Mode (Optional — Pure Neutral Charcoal, Zero Navy/Green)
| Color Name | HEX | CSS Variable | Intended Usage & WCAG Contrast |
|---|---|---|---|
| Main Background | `#121212` | `--bg-canvas`, `--bg-public`, `--bg-dashboard` | Primary neutral dark canvas |
| Navigation & Secondary Surface | `#191919` | `--bg-nav`, `--bg-subtle`, `--bg-secondary` | Sticky header, mobile bottom bar, secondary bands |
| Card Surface | `#222222` | `--bg-surface`, `--bg-card`, `--bg-dashboard-surface` | Cards, panels, dialogs |
| Elevated / Input Surface | `#262626` | `--bg-elevated`, `--bg-input`, `--bg-muted` | Search inputs, hover wells, dropdown menus |
| Primary Text & Primary CTA | `#F5F5F5` / `#FFFFFF` | `--fg-primary` / `--brand-button` | Headings & solid primary buttons (`--fg-on-brand: #151515` for `18.3:1` contrast) |
| Secondary Text | `#BDBDBD` | `--fg-secondary` | Supporting copy (`10.2:1` on `#121212`) |
| Muted Text | `#9A9A9A` | `--fg-muted` | Metadata & captions (`6.5:1` on `#121212`) |
| Sparing Accent Purple | `#B69AFF` | `--brand-primary`, `--brand-ink`, `--focus-ring` | Active indicators, subtle highlights, focus rings (`8.6:1` on `#121212`) |
| Soft Purple Dark | `#241D36` (border `#3D2F63`) | `--brand-soft`, `--brand-subtle`, `--state-selected-bg` | Selected states & soft icon fills |
| Dark Border | `#2C2C2C` / `#363636` / `#4A4A4A` | `--border-subtle` / `--border-default` / `--border-strong` | Hairlines, panel frames, hover outlines |

### Semantic Status Accents
- **Success:** Light (`#15803D` fg / `#F0FDF4` bg / `#16A34A` base) | Dark (`#4ADE80` fg / `#14261B` bg)
- **Warning:** Light (`#92400E` fg / `#FFFBEB` bg / `#D97706` base) | Dark (`#FBBF24` fg / `#292114` bg)
- **Error:** Light (`#B91C1C` fg / `#FEF2F2` bg / `#DC2626` base) | Dark (`#F87171` fg / `#2B1717` bg)

---

## Typography System (Self-Hosted `next/font/local` — Clean Sans-Serif Only)

| Role | Font Family | CSS Variable | Responsive Scale (`clamp()`) |
|---|---|---|---|
| **English Headings** | `Plus Jakarta Sans` (`500–700`) | `--font-display` | Hero `.nf-hero`: `28–46px` (`line-height: 1.12`) · Page `.nf-h1`: `26–38px` · Section `.nf-h2`: `22–32px` · Card `.nf-card-title`: `16–19px` |
| **English Body & UI** | `DM Sans` (`400–700`) | `--font-sans` | Body: `14–16px` (`line-height: 1.6`) · Small `.nf-small`: `12–13.5px` |
| **Bengali Headings & Body** | `Hind Siliguri` (`400–700`) | `--font-bangla` | Clean sans-serif Bangla across headings and body (`line-height: 1.24–1.68`, `letter-spacing: 0`, zero matra clipping) |
| **Numbers, Prices & Refs** | `JetBrains Mono` (`400–600`) | `--font-mono` | `font-variant-numeric: tabular-nums` (`.nf-price`, `.tabular-nums`) for BDT (`৳`), booking IDs, and KPI counters |

---

## Motion, Layout & Accessibility Standards

- **Container Width:** `.nf-container` max-width `1264px` (`16px` mobile / `24px` tablet / `32px` desktop padding).
- **Radii:** `--radius-sm: 6px`, `--radius-md: 8px`, `--radius-lg: 12px`, `--radius-xl: 14px`.
- **Shadows:** Ultra-subtle neutral elevation only where needed (modals, dropdowns); zero glowing or colored shadows.
- **Accessibility:** WCAG AA (`>= 4.5:1` normal text, `>= 3:1` large text), `44px` minimum mobile touch targets, `2px solid var(--focus-ring)` focus indicators, `prefers-reduced-motion: reduce` respected globally, strictly one primary search bar per viewport.
ki