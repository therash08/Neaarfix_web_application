# Design System Master File — NearFix

> **LOGIC:** When building a specific page, first check `design-system/nearfix/pages/[page-name].md`.
> If that file exists, its rules override this Master file.
> If not, follow this Master file and `docs/UI-SPEC.md` strictly.

---

**Project:** NearFix (Local home services & repair booking marketplace — Sylhet, Bangladesh)  
**Visual Revision:** Phase 01B.2 — Warm Neutral Paper, Editorial Forest Green & Neutral Charcoal Dark Mode  
**Default Theme:** Light Mode for first-time visitors (user preference persisted in `localStorage["nearfix-theme"]`, zero-flash pre-paint init in `src/lib/theme-script.ts`).

---

## Global Design Principles

- **Distinctive, Natural & Human-Designed:** Warm paper neutral surfaces (`#FAF9F6`), crisp white cards/navigation (`#FFFFFF`), understated secondary bands (`#F4F3EF`), selective editorial forest green (`#176B52`) for primary actions and active states, and warm terracotta orange (`#D98B43`) as a restrained accent.
- **No Navy Blue / Generic AI SaaS Patterns:** Avoid dark navy page backgrounds, blue-tinted cards/borders, gratuitous gradients, glowing shadows, pill-badge overload, stacked nested cards, and excessive glassmorphism.
- **Hierarchy Through Whitespace & Typography:** Let open layouts, crisp `1px` warm borders, authentic Sylhet service photography, and disciplined typography establish structure.
- **Brand Assets:** Preserve the official NearFix brand logo identity (`src/components/brand/brand-logo.tsx`) and authentic photography.

---

## Color Palette (Phase 01B.2 — Semantic CSS Tokens)

All tokens are defined in `src/app/globals.css` (`:root`, `:root[data-theme="dark"]` / `.dark`) and exposed via Tailwind CSS v4 `@theme inline`.

### Light Mode (Default)
| Color Name | HEX | CSS Variable | Intended Usage & WCAG Contrast |
|---|---|---|---|
| Main Background | `#FAF9F6` | `--bg-canvas`, `--bg-public` | Warm off-white primary page canvas |
| Card / Nav Surface | `#FFFFFF` | `--bg-surface`, `--bg-card`, `--bg-elevated`, `--bg-nav`, `--bg-dashboard-surface` | Cards, search inputs, modals, sticky header, dashboard surfaces |
| Secondary Surface | `#F4F3EF` | `--bg-subtle`, `--bg-secondary`, `--bg-dashboard`, `--action-secondary-bg` | Secondary bands, subtle filters, dashboard background |
| Muted Surface | `#EBE9E4` | `--bg-muted` | Skeleton tracks, inset wells, hover neutrals |
| Primary Text | `#202124` | `--fg-primary` | Headings & primary copy (`15.29:1` on `#FAF9F6`) |
| Secondary Text | `#60646C` | `--fg-secondary` | Body paragraphs & descriptions (`5.64:1` on `#FAF9F6`, `5.35:1` on `#F4F3EF`) |
| Muted Text | `#666B70` (`#70757A` in `--fg-muted-soft`) | `--fg-muted` | Captions, metadata, helper copy (`5.11:1` on `#FAF9F6`, `4.85:1` on `#F4F3EF`; `#70757A` = `4.65:1` on `#FFFFFF`) |
| Inverse Text | `#FFFFFF` | `--fg-inverse`, `--fg-on-brand` | Text on primary green buttons & charcoal bands |
| Primary Brand Green | `#176B52` | `--brand-primary`, `--brand-button`, `--focus-ring` | Primary CTAs, active nav underline, selected filters (`6.44:1` with `#FFFFFF`) |
| Primary Hover | `#10533F` | `--brand-hover`, `--brand-button-hover`, `--brand-ink` | Button hover & accessible brand links (`9.01:1` with `#FFFFFF`, `8.02:1` on `#EAF4EF`) |
| Primary Active | `#0D4434` | `--brand-active`, `--brand-button-active` | Button pressed state (`11.09:1` with `#FFFFFF`) |
| Soft Green Surface | `#EAF4EF` | `--brand-soft`, `--brand-subtle`, `--brand-wash`, `--state-selected-bg` | Selected states, subtle green highlights (`--brand-border: #C2DFD1`) |
| Warm Accent Orange | `#D98B43` (text `#9A5518`) | `--accent-warm`, `--accent-warm-fg` | Highlights, ratings, warm accents (`5.18:1` on `#FFF2E5`) |
| Soft Orange Surface | `#FFF2E5` | `--accent-warm-subtle`, `--warning-bg` | Warm promo bands & attention banners (`--accent-warm-border: #F2D4B6`) |
| Subtle / Default / Strong Border | `#E8E6E1` / `#DCDAD5` / `#C2BFB8` | `--border-subtle` / `--border-default` / `--border-strong` | Hairline dividers, inputs, hover outlines |

### Dark Mode (Optional — Pure Neutral Charcoal, Zero Navy)
| Color Name | HEX | CSS Variable | Intended Usage & WCAG Contrast |
|---|---|---|---|
| Main Background | `#191919` | `--bg-canvas`, `--bg-public`, `--bg-dashboard` | Primary neutral charcoal canvas |
| Navigation Surface | `#202020` | `--bg-nav` | Sticky header, sidebar rail, mobile bottom nav |
| Card Surface | `#252525` | `--bg-surface`, `--bg-card`, `--bg-dashboard-surface` | Cards, inputs, dialogs, panels |
| Secondary Surface | `#2D2D2D` | `--bg-subtle`, `--bg-secondary`, `--bg-elevated`, `--bg-muted` | Secondary bands, hover rows, elevated menus |
| Primary Text | `#F5F5F3` | `--fg-primary` | Headings & primary text (`16.11:1` on `#191919`, `14.04:1` on `#252525`) |
| Secondary Text | `#C4C4C0` | `--fg-secondary` | Body text (`8.76:1` on `#252525`) |
| Muted Text | `#A3A3A0` | `--fg-muted` | Metadata & captions (`6.06:1` on `#252525`, `5.45:1` on `#2D2D2D`) |
| Primary Accent | `#65C49A` | `--brand-primary`, `--brand-ink`, `--focus-ring` | Links, active indicators, focus rings (`8.30:1` on `#191919`, `7.24:1` on `#252525`) |
| Primary Button | `#176B52` / `#1F8264` / `#10533F` | `--brand-button` / `-hover` / `-active` | Solid CTAs with `#FFFFFF` text (`6.44:1` AA) |
| Soft Green Dark | `#1C2E27` (border `#2C4A3E`) | `--brand-soft`, `--brand-subtle`, `--brand-wash` | Selected states & subtle highlights (`6.75:1` with `#65C49A`) |
| Subtle / Default / Strong Border | `#2F2F2F` / `#383838` / `#4D4D4D` | `--border-subtle` / `--border-default` / `--border-strong` | Hairlines, controls, emphasized outlines |

### Semantic Status & Category Accents
- **Success:** Light (`#10533F` fg / `#EAF4EF` bg / `#176B52` solid) | Dark (`#7FD3AE` fg / `#1C2E27` bg / `#176B52` solid)
- **Warning / Rating:** Light (`#9A5518` fg / `#FFF2E5` bg / `#D98B43` solid) | Dark (`#F0BC80` fg / `#33271A` bg / `#D98B43` solid)
- **Error / Danger:** Light (`#A62C29` fg / `#FDF1F1` bg / `#B8322F` solid) | Dark (`#F29D9A` fg / `#331E1E` bg / `#B8322F` solid)
- **8 Service Category Accents (`--cat-{ac,electrical,plumbing,cleaning,painting,carpentry,appliance,pest}-{accent,bg,border}`):** Coordinated muted natural tints in both Light and Charcoal Dark modes (all `>= 4.5:1` AA).

---

## Typography System (Self-Hosted `next/font/local`)

| Role | Font Family | CSS Variable | Responsive Scale (`clamp()`) |
|---|---|---|---|
| **English Headings** | `Plus Jakarta Sans` (`400–700`) | `--font-display` | Hero `.nf-hero`: `30–56px` · Page `.nf-h1`: `26–40px` · Section `.nf-h2`: `22–32px` · Card `.nf-card-title`: `16–20px` |
| **English Body & UI** | `DM Sans` (`400–700`) | `--font-sans` | Body: `15–17px` (`line-height: 1.65`) · Small `.nf-small`: `12–14px` |
| **Bengali Headings** | `Noto Serif Bengali` (`400–700`) | `--font-bangla-serif` | Activated on `:lang(bn)` headings (`line-height: 1.38`, `letter-spacing: 0`) |
| **Bengali Body** | `Hind Siliguri` (`400–700`) | `--font-bangla` | Activated on `:lang(bn)` / `.font-bangla` (`line-height: 1.72`, `letter-spacing: 0`, zero matra clipping) |
| **Numbers, Prices & Refs** | `JetBrains Mono` (`400–600`) | `--font-mono` | `font-variant-numeric: tabular-nums` (`.nf-price`, `.tabular-nums`) for BDT (`৳`), booking IDs, and KPI counters |

---

## Motion, Accessibility & Geometry Standards

- **Radii:** `--radius-sm: 6px`, `--radius-md: 8px`, `--radius-lg: 12px`, `--radius-xl: 14px` (avoid overly rounded or heavy floating containers).
- **Shadows:** Whisper-light neutral shadows (`rgba(32, 33, 36, 0.04–0.11)` light / `rgba(0, 0, 0, 0.28–0.50)` dark).
- **Accessibility:** WCAG AA (`>= 4.5:1` normal text, `>= 3:1` large text), `2px solid var(--focus-ring)` keyboard focus ring, `scroll-padding-top: 5.5rem`, `prefers-reduced-motion: reduce` respected globally, never convey status by color alone.

---

## Future Phase Deployment Workflow (Mandatory)

At the end of every completed implementation phase, follow this release workflow:

1. Complete the requested phase strictly within scope.
2. Run validation and production build (`npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd run build`, `npm.cmd run i18n:check`, `npm.cmd run catalog:check`, plus relevant regression tests and responsive browser QA).
3. Review `git status` and `git diff` to ensure only intended changes are included and zero secrets/unrelated files are staged.
4. Commit the tested phase changes with a clear phase commit message.
5. Push the tested commit to `origin/main` (`https://github.com/therash08/Neaarfix_web_application.git`) — never force push.
6. Verify the existing Vercel production deployment (`https://neaarfix-web-application.vercel.app/`) displays the updated commit SHA and rendered UI on live routes.
7. Report the verified production URL, commit hash, and QA results.
