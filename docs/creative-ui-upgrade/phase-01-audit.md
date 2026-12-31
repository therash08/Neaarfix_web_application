# Phase 01 — NearFix Existing Project Audit, Baseline & Backup

**Date:** 2026-12-31  
**Repository:** `https://github.com/therash08/Neaarfix_web_application.git`  
**Audit Scope:** Read-only repository, UI, color system, customer dashboard, animation, performance, and functional baseline audit prior to Creative UI Upgrade (Phase 02).  
**Primary Visual Reference:** `https://www.urbancompany.com/delhi-ncr` (UX patterns & visual polish only — zero proprietary asset copying).

---

## 1. Git Backup & Branch Status (Task 02)

| Ref / Check | Verified State |
|---|---|
| Active Development Branch | `feature/creative-ui-upgrade` (`50484bcd79f045eb24e0dcb429e77426ead9d0d8`) |
| `main` Branch | Untouched at `50484bcd79f045eb24e0dcb429e77426ead9d0d8` (`Update Nearfix master design system`) |
| Remote `origin/main` | `876cf4d6ba5f25d3fa8aafc8739afbe3e1032ad3` |
| Backup Tag | `pre-creative-ui-upgrade` → `50484bc` (`646659c35d6b71795df393d496631f896b9235e4` annotated tag object) |
| Working Tree Before Docs | Clean (0 uncommitted app edits; no destructive Git commands used; no auto-push) |

---

## 2. Repository Architecture & Stack Overview (Task 01)

### Technology Stack (`package.json`)
- **Framework:** Next.js `15.5.29` (App Router, `next/font/local`, `next/image`, Middleware `34.2 kB`)
- **UI Runtime:** React `19.1.0`, React DOM `19.1.0`, TypeScript `5.8.3`
- **Styling:** Tailwind CSS `4.1.10` (`@tailwindcss/postcss`), CSS semantic variables (`src/app/globals.css`), `clsx`, `tailwind-merge`
- **Primitives & Icons:** Radix UI (`checkbox`, `dialog`, `dropdown-menu`, `select`, `tabs`, `tooltip`), `lucide-react ^1.92.0`, `@phosphor-icons/react ^2.1.7`
- **Animation & 3D Installed:** `motion ^15.0.3`, `gsap ^3.15.1` (includes `ScrollTrigger`), `three ^0.188.0`, `@react-three/fiber ^9.8.2`, `@react-three/drei ^10.7.9`, `lottie-web`
- **Backend / Validation:** PostgreSQL (`pg ^8.23.1`) with local SQLite fallback for isolated dev/tests, `zod ^4.6.7`

### Directory Inventory
| Directory | File Count | Purpose |
|---|---:|---|
| `src/app` | 147 | Next.js App Router routes (`(public)`, `(auth)`, `(dashboard)`, `(technician)`, `(admin)`, `api/`, `fonts/`) |
| `src/components` | 170 | Shared UI primitives, layouts, landing sections, services, booking, dashboards, auth, motion, 3D prep |
| `src/data` | 22 | Typed Sylhet areas, 30 categories / 120 services catalog, pricing, media registry, demo data |
| `src/lib` | 20 | Auth/RBAC/session helpers, search engine, pricing/booking math, demo marketplace state, motion tokens/capabilities |
| `src/i18n` | 16 | Centralized EN/BN translations (435 keys across 10 modules) + 1,230 search aliases |
| `src/types` | 5 | Domain TypeScript contracts |
| `src/config` | 1 | Release history & deployment info (`release.ts`) |
| `src/hooks` | 1 | Custom client hooks |
| `public` | 79 | 66+ verified photographs (`15.41 MB`), brand assets, 2 local Lottie JSON files |
| `scripts` | 12 | i18n, catalog, DB migration, seed, auth & marketplace regression suites |
| `db` | 4 | SQL migrations |

### Component Health & Technical Debt
- **169 component files** across `src/components/`.
- **42 unused / legacy duplicate components** identified (full list in [phase-01-route-inventory.md](./phase-01-route-inventory.md)):
  - `src/components/home/*` (11 legacy pre-redesign homepage sections)
  - `src/components/landing/*` (12 older landing sections not mounted in `src/app/(public)/page.tsx`)
  - `src/components/dashboard/customer-home/*` (3 orphaned dashboard modules referencing missing `/images/dashboard/customer-hero-3d-v2.png`)
  - `src/components/auth/*` (7 legacy prototype forms superseded by `*-real-form.tsx` / `role-login-form.tsx`)
  - `src/components/booking/*` (7 legacy booking step components)
- **Zero-byte placeholder asset:** `public/images/logo` is `0 bytes` (currently bypassed cleanly by inline SVG brand mark in `BrandLogo`).

---

## 3. Complete UI Surface Audit (Task 03)

| Surface | Current Files | Current State & Issues | Upgrade Opportunity |
|---|---|---|---|
| **Splash Screen** | `src/components/landing/WelcomeSplash.tsx` | Non-blocking (`returns null`, immediately emits reveal event). Zero load delay. | Keep non-blocking; optionally offer subtle branded route reveal without delaying LCP. |
| **Location Selection** | `src/components/layout/location-selector.tsx` | Sylhet-first (45+ areas, wards, EN/BN search, recent chips, custom entry). Clean dropdown with Motion `<AnimatePresence>`. | Add Sylhet neighborhood quick-tags / visual location badge accent matching Violet/Indigo theme. |
| **Homepage** | `src/app/(public)/page.tsx` | Renders `HeroSection`, `FeaturedServices`, `PromoBanner`, `BrowseByRoom`, `HowItWorks`. Hero is upgraded; lower bands (`FeaturedServices`, `PromoBanner`, `BrowseByRoom`, `HowItWorks`) still look noticeably plainer/older than the Hero. | Unify entire homepage with editorial bento cards, rich violet/indigo/blue visual rhythm, and scroll choreography. |
| **Navbar** | `src/components/layout/public-header.tsx` | Clean 76px desktop bar (`NearFix`, `Services`, `How It Works`, `Support`, `More`, Location, Header Search, EN/BN, Theme, Sign In) + 2-row mobile app bar. Spring active indicator + scroll shadow. | Elevate brand accent cohesion (violet/indigo CTA & active states) and refine desktop search focus feel. |
| **Hero Section** | `src/components/landing/HeroSection.tsx` | Urban Company-inspired 46/54 split, 3×3 real-photo service grid + 9 play-once animated icons, 4-photo mosaic with desktop parallax, subtle Three.js GLSL ambient background. | Keep strong layout; enhance visual richness with subtle indigo/violet editorial depth and interactive preview cues. |
| **Service Categories** | `HeroSection.tsx`, `ServiceCategories.tsx` (unused) | 8 photo tiles + `View All Services` inside Hero. Clean alignment and zero overflow. | Enhance hover lighting/border glow subtly in violet/blue palette without cluttering. |
| **Service Cards** | `CompactServiceCard.tsx`, `service-card.tsx`, `service-card.module.css` | `service-card.module.css` fixed earlier blank-card collapse (`firstCardHeight: 352px`). Still visually plain/generic white boxes on `#FFFFFF`. | Upgrade card typography rhythm, subtle violet/indigo hover border & interactive price/CTA polish while preserving normal-flow CSS safety. |
| **Service Details** | `src/components/services/service-detail-view.tsx` | Complete scope, inclusions/exclusions, BDT starter pricing, variants, FAQ, booking CTA. Contains hardcoded emerald/amber alert classes. | Replace emerald/amber styling with violet/indigo editorial callouts (keeping semantic status distinct). |
| **Login & Registration** | `auth-layout.tsx`, `role-login-form.tsx`, `role-selection-view.tsx`, `provider-onboarding-wizard.tsx` | 45/55 split layout. Contains duplicated `"Welcome Back"` copy on both left & right panels, plain gray sidebar, hardcoded emerald `#059669`/`#047857` provider styles, and family sofa stock photo (`join-customer.jpg`) on customer login. | Replace plain gray sidebar with rich violet/indigo editorial showcase + photography tailored to home services; remove emerald branding and duplicate heading copy. |
| **Welcome Back Screen** | `auth-layout.tsx`, `login-form.tsx`, `customer/dashboard/page.tsx` | Appears on `/login/customer` (duplicated left + right) and `/customer/dashboard` (pushed below the fold by `DemoCustomerLivePanel`). | Consolidate greeting cleanly at top of Customer Dashboard and deduplicate on Login page. |
| **Customer Dashboard** | `src/app/(dashboard)/customer/dashboard/page.tsx`, `demo-customer-live-panel.tsx`, `dashboard-layout.tsx` | **High visual complexity & `0.5136` CLS** caused by stacking `DemoCustomerLivePanel` directly above the full `CustomerDashboardOverviewPage` (duplicate KPI rows, duplicate booking lists, emerald/amber banners). | Unify into one streamlined, visually rich Violet/Indigo Customer Dashboard preserving 100% of demo/live functionality with zero CLS. |
| **Provider Dashboard** | `src/app/(technician)/provider/*`, `demo-provider-live-panel.tsx` | Full job lifecycle, schedule, earnings, verification. Contains hardcoded `border-emerald-*` and `bg-amber-600` buttons. | Harmonize with Violet/Indigo/Blue system while preserving large mobile field touch targets. |
| **Admin Dashboard** | `src/app/(admin)/admin/*`, `demo-admin-live-panel.tsx` | Comprehensive 17-route ops suite. Uses `bg-emerald-700` button in demo panel and emerald/amber security callouts. | Standardize tokens to Violet/Indigo/Blue design system while preserving dense operational tables. |
| **Booking & Checkout** | `src/components/booking/booking-flow-client.tsx` | Multi-step Sylhet booking flow, date/slot validation, pricing summary, demo confirmation. Contains 6 emerald class hits. | Polish step progress transitions and harmonize with Violet/Indigo theme. |
| **Footer** | `src/components/layout/public-footer.tsx` | Functional neutral footer with Sylhet info, links, legal dialogs. Visually minimal/plain. | Elevate footer visual framing and typography hierarchy in Phase 02+. |
| **Mobile Responsive UI** | `public-header.tsx`, `mobile-bottom-nav.tsx`, `dashboard-layout.tsx` | Verified `0px` horizontal overflow across `390px`, `768px`, `1440px`, `1920px`. Touch targets `>= 44px`. | Maintain strict mobile ergonomics while upgrading visual polish and eliminating dashboard CLS. |

---

## 4. Customer Dashboard & Login Asset Audit (Task 05)

### Customer Dashboard Complexity Findings (`p01-baseline-customer-light-1440.png`)
1. **Stacked Duplicate Dashboards (Primary Complexity & CLS Root Cause):**
   - `src/app/(dashboard)/customer/dashboard/page.tsx` renders `<DemoCustomerLivePanel />` at line 149 right above its own full `CustomerDashboardOverviewPage`.
   - Result: Users see **two separate sets of 4 KPI cards** (`7 / 4 / 2 / 2` in Demo panel + `Upcoming / Active / Completed / Saved` below it), **two separate booking trackers**, and **two booking lists**.
   - Because `DemoCustomerLivePanel` hydrates from `localStorage` client-side, it expands downward after initial paint, causing a measured **`CLS = 0.5136`** (poor; target `< 0.10`).
2. **Feature Inventory (All Must Be Preserved):**
   - **Welcome Back Banner:** Present in `customer/dashboard/page.tsx` (lines 151–215), currently pushed below the fold by `DemoCustomerLivePanel`.
   - **Need a Helping Hand / Help Center:** Sidebar link `Customer Support` (`/customer/support`) in `dashboard-layout.tsx` (line 161); no intrusive promotional banner currently active, while `customer/support/page.tsx` handles full help/tickets.
   - **Book Again:** Present as `"Rebook"` button per completed booking in `customer/dashboard/page.tsx` (line 765) and `"Book again"` in `booking-history-client.tsx` (line 411).
   - **My Addresses:** Sidebar nav → `/customer/addresses`.
   - **Favorites:** Sidebar nav `"Saved Services"` + KPI card → `/customer/favorites`.
   - **My Bookings & Tracking:** Sidebar nav → `/customer/bookings`, `/customer/bookings/[ref]`, `/customer/tracking`.
   - **Profile:** Sidebar nav `"Profile & Settings"` + inline `"Edit profile"` link → `/customer/profile`.
   - **Navigation:** Collapsible 3-group sidebar (`Main Menu`, `Account`, `Help`) + top breadcrumb bar + `Book service` CTA + `Demo Mode · Switch Role` pill + notifications + EN/BN + Theme + User dropdown + Mobile bottom tabs.
3. **Orphaned Customer Home Modules:** `src/components/dashboard/customer-home/` (`customer-hero-banner.tsx`, `customer-active-tracker.tsx`, `customer-category-grid.tsx`) are unreferenced anywhere in `src/app/` and point to a non-existent `/images/dashboard/customer-hero-3d-v2.png` asset.
4. **Decorative Color Leaks on Dashboard:** Amber `"Demo Quote Waiting for Your Decision"` box, emerald `Confirmed`/`Completed` badges and provider name text (`text-emerald-700`), and emerald/amber colored KPI strips (`bg-accent-emerald-bg/55`, `bg-accent-amber-bg/55`).

### Login Page Family / Couple Image Documentation
- **Route:** `/login/customer` (also `/register/customer`)
- **Component:** `src/components/auth/auth-layout.tsx` (lines 36 & 142: `defaultMedia: "featureJoinCustomer"`, rendered via `<ServiceImage assetKey={resolvedMedia} />`)
- **Media Registry Entry:** `MEDIA_REGISTRY.featureJoinCustomer` in `src/data/media-registry.ts` (lines 422–436)
- **Asset File:** `public/images/features/join-customer.jpg` (`1200×675`, rendered `517×322px` on 1440px desktop)
- **Visual Observation (`p01-baseline-login-light-1440.png`):** Stock photo of a Western family of three (couple + child) smiling on a living room sofa — feels disconnected from a Sylhet home-service marketplace brand and sits inside an overly stark gray column beneath duplicated `"Welcome Back"` copy.

---

## 5. Urban Company Comparison & Adaptation Plan (Task 07)

| Dimension | Urban Company Strength | Current NearFix Gap | Safe NearFix Adaptation (Original Identity) |
|---|---|---|---|
| **Service Discovery** | Immediate above-the-fold category picker + single clean search + fast horizontal carousels for popular services. | Hero 3×3 picker is strong, but below-the-fold sections feel static and disconnected. | Keep Hero 3×3 picker; upgrade lower sections into crisp bento/carousel discovery rows with smooth scroll reveals. |
| **Location Experience** | Unobtrusive top-bar city/area selector that quietly scopes availability. | Works well for Sylhet (45+ areas) with EN/BN search. | Polish popover styling in Violet/Indigo theme and keep area context visible on booking cards. |
| **Category Presentation** | Clean rounded tiles with high-clarity imagery and consistent visual weight. | Hero tiles are clean; `/services` sidebar and cards feel slightly utilitarian. | Apply unified violet/indigo active states, crisp hover elevation, and subtle icon motion across discovery. |
| **Promotional Banners** | High-craft editorial banners with rich photography and clear single CTA (no generic flat gray boxes). | `PromoBanner.tsx` is a plain neutral `#F7F7F7` box with muted visual energy. | Upgrade into rich Violet/Indigo/Blue editorial bento spotlight banner featuring high-impact service photography. |
| **Professional Photography** | Consistent lighting, crisp aspect ratios, zero stretched/unrelated stock photos. | Hero/service photos are strong, but login uses unrelated Western family photo (`join-customer.jpg`) and `public/images/home/*.jpg` files are 546–618 KB uncompressed JPEGs. | Replace login artwork with authentic home-service editorial visual / 3D hero accent; compress large JPEGs/WebP in Phase 02+. |
| **Booking Usability** | Frictionless step flow with transparent pricing and minimal clutter. | Booking flow works well functionally, but Customer Dashboard splits state across two stacked panels. | Merge Customer Dashboard panels into one calm, high-craft Violet/Indigo portal with zero CLS. |

---

## 6. Risks & Future Design Constraints (Task 12)

### Identified Risks for Phase 02+
1. **Stale Regression Assertions:** `scripts/test-auth.mjs` (line 471) and `scripts/test-marketplace.mjs` (`TEST-15`) currently fail because they assert pre-Phase-5.1 homepage strings (`"Your Home."`, `"Our Expertise."`, `"Get Started with NearFix"`). Must be reconciled carefully without weakening real auth/marketplace coverage.
2. **Customer Dashboard CLS (`0.5136`):** Must reserve skeleton/unified container height or unify `DemoCustomerLivePanel` with `CustomerDashboardOverviewPage` so hydration causes `CLS < 0.05`.
3. **Heavy Animation Bundle Risk:** Adding Lenis, Spline, Rive, or Swiper simultaneously could inflate First Load JS (`397 kB` currently on `/`). Every heavy runtime must be dynamically imported, viewport-gated, and reduced-motion-safe.
4. **Strict Brand Palette Discipline:** Zero green, emerald, orange, yellow, or golden **brand/decorative** styling; preserve semantic success/warning/error strictly for compact status/feedback cues where accessibility requires clear state differentiation.
5. **Preservation Mandate:** Preserve current NearFix layout structure, auth/RBAC, DB/API routes, Sylhet localization, EN/BN switching, and booking flows throughout all upgrade phases.
