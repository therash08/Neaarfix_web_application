# Phase 01 — Functionality, Responsive & Performance Baseline

**Date:** 2026-12-31  
**Branch:** `feature/creative-ui-upgrade` (`50484bc`)  
**Environment Isolation Verified:** No `.env` or `.env.local` with production credentials exists in the workspace (only `.env.example`). `test:auth` explicitly strips `DATABASE_URL` / `VERCEL` and runs against `.data/test-auth-suite.sqlite`; `test:marketplace` runs against an isolated temporary SQLite DB in `os.tmpdir()`.

---

## 1. Functionality Test Results (Task 10)

| Command | Status | Exit Code | Verified Details |
|---|---|---:|---|
| `npm ci` (`npm.cmd ci --dry-run --offline`) | **BLOCKED (full network reinstall)** / **PASS (lockfile offline parity)** | `0` (`--dry-run --offline`) | Full clean-slate `npm ci` requires outbound npm registry access blocked in the local sandbox (and Phase 01 prohibits modifying dependencies). Offline dry-run confirmed `package-lock.json` is `up to date` with `package.json` and `node_modules`. |
| `npm run lint` | **PASS** | `0` | `eslint` passed with 0 errors, 0 warnings. |
| `npm run typecheck` | **PASS** | `0` | `tsc --noEmit` passed with 0 errors. |
| `npm run i18n:check` | **PASS** | `0` | `435` translation keys across `10` modules verified (`0` missing, `0` duplicates, `0` placeholder mismatches). |
| `npm run catalog:check` | **PASS** | `0` | `30` categories, `102` subcategories, `120` canonical services, `292` variants, `11` rooms, `1,230` aliases, `66` verified images (`0` errors). |
| `npm run build` | **PASS** | `0` | Next.js `15.5.29` compiled in `45s`; `101/101` static/SSG pages generated cleanly (`Shared First Load JS: 103 kB`, `Middleware: 34.2 kB`). |
| `npm run test:auth` | **FAIL** *(stale homepage copy assertion)* | `1` | Core auth/RBAC/session/provider/admin MFA & suspension tests (**TEST 01–14, TEST 19**) all succeeded against isolated SQLite DB; failed at `scripts/test-auth.mjs:471` (`Welcome experience & 3-role entry regression`) because it still checks for pre-Phase-5.1 homepage text (`"Your Home."`, `"Our Expertise."`, `"Get Started with NearFix"`). |
| `npm run test:marketplace` | **FAIL** *(19/20 PASS, 1 stale copy assertion)* | `1` | **19/20 PASSED** (services, category EN/BN, Banglish & Bengali search, room filter, details, favourites, enquiries, provider onboarding, RBAC, catalog seed idempotency, release history). Failed **ONLY `TEST-15`** (`assert.ok(html.includes("Your Home."))`) due to Phase 5.1 homepage headline update (`"Home services at your doorstep"`). |

---

## 2. Responsive & Visual Baseline Matrix (Task 08)

Captured against the verified production build (`next start`) in headless Chromium across Mobile (`390px`), Tablet (`768px`), Laptop (`1440px`), and Desktop (`1920px`) in both Light & Dark modes. Personal demo contact fields were masked in dashboard captures.

| Viewport & Mode | Route | Horizontal Overflow | Console / Page Errors | Baseline Screenshot Artifact |
|---|---|---:|---:|---|
| Mobile `390×844` Light | `/` | `0px` | `0` | `p01-baseline-home-light-390.png` |
| Mobile `390×844` Dark | `/` | `0px` | `0` | `p01-baseline-home-dark-390.png` |
| Tablet `768×1024` Light | `/` | `0px` | `0` | `p01-baseline-home-light-768.png` |
| Tablet `768×1024` Dark | `/` | `0px` | `0` | `p01-baseline-home-dark-768.png` |
| Laptop `1440×900` Light | `/` | `0px` | `0` | `p01-baseline-home-light-1440.png` |
| Laptop `1440×900` Dark | `/` | `0px` | `0` | `p01-baseline-home-dark-1440.png` |
| Desktop `1920×1080` Light | `/` | `0px` | `0` | `p01-baseline-home-light-1920.png` |
| Desktop `1920×1080` Dark | `/` | `0px` | `0` | `p01-baseline-home-dark-1920.png` |
| Laptop `1440×900` Light | `/login/customer` | `0px` | `0` | `p01-baseline-login-light-1440.png` |
| Laptop `1440×900` Light | `/customer/dashboard` | `0px` | `0` | `p01-baseline-customer-light-1440.png` |
| Laptop `1440×900` Dark | `/customer/dashboard` | `0px` | `0` | `p01-baseline-customer-dark-1440.png` |
| Mobile `390×844` Light | `/customer/dashboard` | `0px` | `0` | `p01-baseline-customer-light-390.png` |

---

## 3. Real Measured Performance Baseline (Task 09)

- **Lighthouse CLI:** Not installed in local environment (`where.exe lighthouse` returned not found). No Lighthouse scores are fabricated; all Web Vitals below were directly measured via Chrome DevTools Protocol + browser `PerformanceObserver` against `next start` (`127.0.0.1`).

### Web Vitals & Animation Frame Rate (Measured)
| Route / Viewport / Theme | DCL (ms) | Load (ms) | FCP (ms) | LCP (ms / Element) | CLS | Long Tasks | Animation FPS | Focus/Frame Latency |
|---|---:|---:|---:|---|---:|---:|---:|---:|
| `/` · `390px` Light | 27 | 75 | 56 | `56 ms` (`IMG`) | `0.0000` | 0 | `60 fps` | `32.1 ms` |
| `/` · `768px` Light | 23 | 34 | 60 | `60 ms` (`IMG`) | `0.0000` | 0 | `60 fps` | `33.6 ms` |
| `/` · `1440px` Light | 70 | 73 | 128 | `128 ms` (`IMG`) | `0.0000` | 0 | `61 fps` | `32.9 ms` |
| `/` · `1920px` Light | 28 | 37 | 88 | `88 ms` (`IMG`) | `0.0000` | 1 | `61 fps` | `31.6 ms` |
| `/` · `390px` Dark | 58 | 77 | 92 | `92 ms` (`IMG`) | `0.0000` | 0 | `61 fps` | `32.9 ms` |
| `/` · `768px` Dark | 53 | 57 | 96 | `96 ms` (`IMG`) | `0.0000` | 0 | `61 fps` | `33.8 ms` |
| `/` · `1440px` Dark | 23 | 33 | 68 | `68 ms` (`IMG`) | `0.0000` | 0 | `62 fps` | `33.2 ms` |
| `/` · `1920px` Dark | 62 | 66 | 124 | `124 ms` (`IMG`) | `0.0000` | 0 | `61 fps` | `33.8 ms` |
| `/customer/dashboard` · `1440px` Light | 100 | 102 | 96 | `96 ms` (`H1`) | **`0.5136`** | 0 | `62 fps` | `33.7 ms` |

> **Critical Baseline Finding:** `/customer/dashboard` suffers a **`0.5136` CLS** layout shift when `DemoCustomerLivePanel` expands post-hydration above `CustomerDashboardOverviewPage`. Homepage `/` holds a clean `0.0000` CLS across every viewport.

### JavaScript Bundle Sizes (Measured from `next build`)
- **Shared First Load JS:** `103 kB` (`chunks/1255` `46.3 kB`, `chunks/4bd1b696` `54.2 kB`)
- **Homepage `/`:** `13.7 kB` route chunk / `397 kB` First Load JS
- **Services `/services`:** `545 B` route chunk / `433 kB` First Load JS
- **Service Details `/services/[slug]`:** `13.2 kB` route chunk / `415 kB` First Load JS
- **Login `/login/customer`:** `161 B` route chunk / `386 kB` First Load JS
- **Customer Dashboard `/customer/dashboard`:** `19 kB` route chunk / `365 kB` First Load JS
- **Provider Dashboard `/provider/dashboard`:** `16.5 kB` route chunk / `361 kB` First Load JS
- **Admin Dashboard `/admin/dashboard`:** `14.5 kB` route chunk / `354 kB` First Load JS

### Public Image Asset Audit (Measured on Disk)
- **Total Image Footprint:** `15.41 MB` across `public/images/`
- **Empty / Broken File:** `public/images/logo` (`0 bytes`)
- **Largest Uncompressed Source JPEGs (Priority Optimization Candidates):**
  1. `public/images/home/service-appliance.jpg` — `617.9 KB`
  2. `public/images/home/service-ac-repair.jpg` — `608.1 KB`
  3. `public/images/home/hero-technician.jpg` — `600.9 KB`
  4. `public/images/home/service-carpentry.jpg` — `586.8 KB`
  5. `public/images/home/service-painting.jpg` — `585.3 KB`
  6. `public/images/home/service-pest-control.jpg` — `570.1 KB`
  7. `public/images/home/why-nearfix-craft.jpg` — `570.0 KB`
  8. `public/images/home/service-cleaning.jpg` — `566.7 KB`
  9. `public/images/home/service-electrical.jpg` — `562.1 KB`
  10. `public/images/home/service-plumbing.jpg` — `546.6 KB`
  *(Next.js `/_next/image` optimizes delivery dynamically, but shrinking these source JPEGs/WebPs reduces repo size and cold-cache image transcoding time on Vercel.)*
