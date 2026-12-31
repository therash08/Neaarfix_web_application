# Phase 01 — Color System Audit

**Status:** Read-only audit (zero color changes made in Phase 01).  
**Target Direction for Phase 02+:** Rich **Violet, Lavender, Blue & Indigo** creative marketplace theme with zero green, emerald, orange, yellow, or golden branding, while keeping compact functional status feedback accessible.

---

## 1. High-Level Scan Results (`src/**/*.ts,tsx,css`)

| Color Category | Matching Files | Total Line Hits | Key Observation |
|---|---:|---:|---|
| Green / Emerald / Teal | **29** | **110** | Mix of decorative Provider/Dashboard branding (`#059669`, `#047857`, `bg-emerald-*`) and functional success states (`--success-*`). |
| Orange / Yellow / Golden / Amber | **19** | **115+** | Mix of decorative Dashboard cards, illustrations (`--accent-warm`), catalog accents (`#D97706`, `#EA580C`) and functional warning/rating states (`--warning-*`, `--rating-*`). |
| Hardcoded Gradients | **11** | **22** | Mostly unused legacy components (`AccountTypeSection`, `customer-hero-banner`) + photo scrim gradients (`BrowseByRoom`, `room-browser-client`) + skeleton shimmer. |
| Excessively Neutral / Plain Surfaces | **11** | **40+** | `#FFFFFF` / `#F7F7F7` / `bg-surface` used uniformly across lower homepage bands (`PromoBanner`, `FeaturedServices`, `HowItWorks`) and login sidebar, causing flat visual monotony. |
| Existing Violet / Purple / Indigo / Blue | **19** | **65+** | Strong starting foundation (`--brand-primary: #6c3ed6`, `--brand-soft: #f4f0ff`, dark `--brand-primary: #b69aff`, hero GLSL `#F2EEFF` / `#211E29`). |

---

## 2. Green / Emerald Separation: Decorative vs Functional

### A. Decorative / Brand Green (MUST REMOVE in Phase 02+)
| File | Hits | Exact Tokens / Hardcoded Colors | Recommended Replacement |
|---|---:|---|---|
| `src/components/auth/provider-onboarding-wizard.tsx` | 5 | `#059669`, `#047857`, `#065F46`, `#ECFDF5`, `bg-emerald-950/70`, `text-emerald-300` | Violet / Indigo brand tokens (`--brand-primary`, `--brand-soft`) |
| `src/components/auth/role-selection-view.tsx` | 3 | `bg-emerald-50`, `text-emerald-700`, `border-emerald-300` (Provider portal card) | Indigo / Blue portal accent tokens |
| `src/components/auth/role-login-form.tsx` | 2 | `border-emerald-400`, `bg-emerald-600`, `text-[#059669]` (Provider demo fill & signup link) | Brand violet/indigo tokens |
| `src/components/auth/account-dropdown.tsx` | 1 | `text-emerald-600` (Provider wrench icon) | `text-brand` / Indigo token |
| `src/app/(dashboard)/customer/dashboard/page.tsx` | 3 | `bg-accent-emerald`, `bg-accent-emerald-bg/55`, `text-accent-emerald-fg` (Completed visits KPI card) | Neutral elevated card with Indigo/Violet metric accent |
| `src/components/demo/demo-customer-live-panel.tsx` | 3 | `text-emerald-700` on assigned technician name + emerald borders | Brand indigo/violet technician pill; keep semantic status minimal |
| `src/components/demo/demo-provider-live-panel.tsx` | 8 | `border-emerald-200`, emerald action accents | Brand violet/indigo action controls |
| `src/components/demo/demo-admin-live-panel.tsx` | 1 | `bg-emerald-700 hover:bg-emerald-800` action button | Primary brand button token |
| `src/components/demo/demo-role-switcher.tsx` | 1 | `text-emerald-600 dark:text-emerald-400` | Brand indigo/violet |
| `src/components/landing/HowItWorks.tsx` | 1 | `bg-success-bg text-success-fg` on Step 03 icon circle | Soft Violet/Lavender/Blue step circle sequence |
| `src/components/landing/AccountTypeSection.tsx` *(unused)* | 2 | `from-[#047857] via-[#10B981] to-[#14B8A6]` | Remove unused file or convert to Violet/Indigo |
| `src/components/illustrations/nearfix-illustrations.tsx` | 9 | `--success-*` used decoratively in SVG artwork | Violet / Lavender / Blue illustration palette |
| `src/data/catalog/categories.ts` & `rooms.ts` | 2 | Hardcoded `#16A34A` category/room accent hex | Harmonized Violet / Blue / Indigo / Slate palette |

### B. Functional Semantic Success Green (PRESERVE STRICTLY FOR STATUS FEEDBACK)
- `src/app/globals.css`: `--success-base` / `--success-fg` / `--success-bg` / `--success-border` (for toast confirmations, completed checks, password-strength strong bar).
- `src/components/auth/password-strength.tsx`: `bg-emerald-500` (strong password indicator).
- `src/components/auth/forgot-password-real-form.tsx`, `reset-password-real-form.tsx`, `verify-email-view.tsx`, `account-profile-panel.tsx`, `provider-status-view.tsx`, `admin-security-manager.tsx`, `booking-flow-client.tsx`, `booking-history-client.tsx`, `custom-service-request.tsx`, `service-detail-view.tsx`: Used for verified/approved/saved status indicators (should migrate from hardcoded `emerald-*` utilities to centralized semantic `--success-*` CSS tokens for dark-mode consistency).

---

## 3. Orange / Yellow / Golden / Amber Separation: Decorative vs Functional

### A. Decorative / Brand Orange, Yellow & Amber (MUST REMOVE in Phase 02+)
| File | Hits | Exact Tokens / Hardcoded Colors | Recommended Replacement |
|---|---:|---|---|
| `src/app/(dashboard)/customer/dashboard/page.tsx` | 3 | `bg-accent-amber`, `bg-accent-amber-bg/55`, `text-accent-amber-fg` (Saved Favorites KPI card) | Soft Lavender / Violet card accent |
| `src/components/demo/demo-customer-live-panel.tsx` | 6 | Full-width `border-amber-200 bg-amber-50` `"Demo Quote Waiting for Your Decision"` banner | Indigo / Violet priority action callout banner |
| `src/components/demo/demo-provider-live-panel.tsx` | 1 | `bg-amber-600` button | Brand violet/indigo button |
| `src/components/auth/role-login-form.tsx` | 1 | `border-amber-400`, `bg-amber-600` (Admin demo fill pill) | Indigo / Violet admin accent |
| `src/components/illustrations/nearfix-illustrations.tsx` | 15 | `--accent-warm` used across SVG decorative fills | Lavender / Periwinkle / Royal Blue illustration fills |
| `src/components/dashboard/customer-home/*` *(unused)* | 16 | `#FFFBEB`, `#B45309`, `border-amber-*` | Remove or replace if retired |
| `src/data/catalog/categories.ts` & `rooms.ts` | 5 | Hardcoded `#D97706`, `#EA580C` category/room accent hex | Harmonized Violet / Indigo / Blue / Cool Neutral accents |
| `src/app/globals.css` | ~25 | Legacy alias tokens `--pastel-yellow`, `--pastel-peach`, `--pastel-orange`, `--accent-warm-*`, `--cat-*-accent` (warm amber/coral entries) | Refactor decorative category/warm tokens to Violet / Lavender / Blue / Indigo family |

### B. Functional Semantic Warning & Star Rating (PRESERVE ONLY FOR COMPACT SEMANTIC MEANING)
- `src/app/globals.css`: `--warning-*` (form warnings / pending alerts) & `--rating-*` (5-star icons).
- `src/components/auth/password-strength.tsx`: `bg-amber-500` (medium password strength bar).
- `src/components/auth/provider-status-view.tsx`, `forgot-password-real-form.tsx`, `admin-security-manager.tsx`, `booking-history-client.tsx`, `service-detail-view.tsx`, `service-card.tsx`: Pending/caution status alerts and star ratings (standardize onto semantic tokens rather than raw `amber-*` utilities, and avoid large yellow/amber banner surfaces).

---

## 4. Excessively Neutral / Flat Surfaces & Dark Mode Audit

- **Light Mode (`:root` in `src/app/globals.css`):** Pure `#FFFFFF` canvas + `#F7F7F7` secondary + `#1A1A1A` primary CTA makes the **Hero** look crisp, but below-the-fold sections (`PromoBanner`, `FeaturedServices`, `HowItWorks`) and `/login/customer` left panel read as **flat, monochrome, and overly plain**.
- **Dark Mode (`[data-theme="dark"]`):** `#121212` canvas / `#191919` nav / `#222222` surface / `#B69AFF` purple is clean and high-contrast (`0` white-on-white button issues), ready to be enriched with subtle violet-indigo radial depth (`#1A162B`, `#251F42`) and luminous hairline borders in Phase 02.
- **Target Phase 02+ Brand Palette Anchor:** Deep Violet (`#5B21B6` / `#6C3ED6`), Soft Lavender (`#EDE9FE` / `#F4F0FF`), Royal/Electric Indigo (`#4F46E5` / `#3B82F6`), and Cool Alabaster / Deep Obsidian-Indigo neutral surfaces — expressive, editorial, and unmistakably premium without sacrificing readability or WCAG AA contrast.
