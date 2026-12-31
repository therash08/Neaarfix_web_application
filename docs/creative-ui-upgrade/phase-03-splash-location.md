# Phase 03 — Cinematic Splash Screen & Urban Company-Inspired Location Experience

**Project:** NearFix (`D:\Nearfix_web`)  
**Development Branch:** `feature/creative-ui-upgrade` (baseline tag: `pre-creative-ui-upgrade` @ `50484bc`)  
**Design System:** Phase 02 Violet / Deep Indigo / Periwinkle / Powder Blue / Lavender / Pearl White  
**Scope Status:** Phase 03 Complete (uncommitted on `feature/creative-ui-upgrade`; `main` untouched, not pushed, not deployed)

---

## 1. Previous Splash & Location Behavior (Before Phase 03)

- **Previous Splash (`src/components/landing/WelcomeSplash.tsx`):** A lightweight CSS-transitioned welcome overlay with no GSAP SVG path draw sequence, no first-entry location handoff, and no distinction between first-time vs. returning visitors.
- **Previous Location Selector (`src/components/layout/location-selector.tsx`):** A compact inline dropdown/popover listing Sylhet areas as text options without an interactive map view, GPS detection flow, Sylhet coverage validation, unsupported-area handling, or Urban Company-style responsive split-screen/bottom-sheet experience.

---

## 2. New Cinematic Splash Animation Timeline (`WelcomeSplash.tsx`)

Implemented using **GSAP (`gsap.timeline` + `gsap.context`)** inside [WelcomeSplash.tsx](file:///d:/Nearfix_web/src/components/landing/WelcomeSplash.tsx) with a **~980 ms** timeline and a **1,180 ms hard failsafe** exit timer (observed real-browser splash duration: `1,175 ms`, cleanly inside the `0.8–1.2 s` target):

| Window | Visual Stage | Implementation |
| --- | --- | --- |
| `0–160 ms` | Backdrop entrance | Radial Deep Indigo → Primary Violet backdrop (`#6C3ED6` → `#37307D` → `#1B163D`) with subtle Periwinkle/Lavender ambient rings fades in (`opacity: 0 → 1`) |
| `80–460 ms` | Brand emblem + SVG draw | Glassmorphic NearFix emblem scales in (`0.88 → 1`) while the house outline SVG path animates via `stroke-dashoffset` draw |
| `280–640 ms` | Brand wordmark reveal | `NearFix` wordmark glides upward (`y: 10 → 0`, `opacity: 0 → 1`) |
| `460–820 ms` | Tagline & progress bar | `"Your Home. Our Expertise."` / `"আপনার ঘর। আমাদের দক্ষতা।"` reveals alongside a sleek `scaleX: 0 → 1` hairline bar (zero artificial `%` counters) |
| `780–980 ms` | Smooth reveal exit | Overlay scales gently (`1 → 1.025`) and fades out, restoring `document.body.style.overflow` and dispatching `nearfix:splash-reveal` |

### Splash Eligibility & Safety Rules
- **Homepage-only, once per tab session:** Gated strictly to `pathname === "/"` via `sessionStorage["nearfix-welcome-splash-seen"] = "1"`.
- **Never replays** on browser refresh, internal navigation, `/login/*`, protected dashboards (`/customer/*`, `/provider/*`, `/admin/*`), or `/book`.
- **Reduced motion:** Honors `prefers-reduced-motion: reduce` by skipping the overlay immediately and handing off cleanly.
- **Visitor handoff:**
  - **First-time visitor** (no `nearfix-location-confirmed` or `nearfix-location-area` in `localStorage`) → opens `LocationPickerModal` in onboarding mode (`{ onboarding: true }`).
  - **Returning visitor** (saved location present) → exits straight into the revealed homepage with zero modal interruption.

---

## 3. Urban Company-Inspired Location Onboarding Architecture

Built inside the existing `PublicShellProvider` (zero duplicate context providers) and shared cleanly between first-visit onboarding and the persistent navbar/mobile `LocationSelector`:

- **Coverage & Distance Engine ([sylhet-coverage.ts](file:///d:/Nearfix_web/src/lib/location/sylhet-coverage.ts)):**
  - Real WGS84 coordinates for Sylhet City center (`24.8949, 91.8687`) and all **46 configured `MOCK_SERVICE_AREAS`**.
  - Haversine distance evaluation (`SYLHET_COVERAGE_RADIUS_KM = 14`) returning `{ supported, distanceFromSylhetKm, nearestArea, nearestAreaDistanceKm }`.
- **Debounced Search & Optional Geocoder ([geocoder.ts](file:///d:/Nearfix_web/src/lib/location/geocoder.ts)):**
  - Searches all 46 configured Sylhet areas first across English names, Bengali names, aliases, and ward numbers with `240 ms` debouncing and `AbortController` cancellation.
  - Optionally queries `NEXT_PUBLIC_GEOCODER_URL` when configured and performs optional reverse geocoding without ever fabricating street addresses.
- **Lazy Client-Only Interactive Map ([sylhet-map-view.tsx](file:///d:/Nearfix_web/src/components/location/sylhet-map-view.tsx)):**
  - Dynamically imported via `next/dynamic({ ssr: false })` inside `LocationPickerModal` so `maplibre-gl` adds **0 kB** to the initial homepage bundle.
  - Mounts live MapLibre GL vector/raster tiles with draggable Violet `#6C3ED6` pin, click-to-place pin, zoom `+/-`, recenter, smooth `flyTo` (disabled under reduced motion), attribution, and full `map.remove()` cleanup when `NEXT_PUBLIC_MAP_STYLE_URL` is configured.
  - Automatically renders an interactive, collision-free **Sylhet City SVG neighborhood pin map fallback** (`data-map-state="fallback"`) whenever the tile provider is unconfigured, WebGL is unavailable, or tiles fail/timeout.
- **Responsive Modal & Bottom Sheet ([location-picker-modal.tsx](file:///d:/Nearfix_web/src/components/location/location-picker-modal.tsx)):**
  - **Desktop (`lg+`):** Centered split-screen modal (`max-w-[940px]`, interactive map left + search, GPS CTA, recent & popular chips, editable label preview, and Confirm CTA right).
  - **Mobile (`< lg`):** Full-screen native layout with interactive map top, floating `44×44 px` Close & `Use GPS` controls, animated bottom sheet, `44 px+` touch targets, and sticky `50 px` `Confirm Location` button with safe-area padding.
  - **Keyboard & Focus Accessibility:** Traps `Tab`/`Shift+Tab` inside the modal dialog, closes via `Escape`, and restores focus to the previously focused trigger on close.
  - **GPS & Out-of-Coverage Handling:** Strictly user-initiated on button click (never prompts on page load). Handles granted, permission denied (`code: 1`), timeout (`code: 3`), unavailable, low-accuracy warning (`> 2,500 m`), and unsupported coordinates or non-Sylhet city searches (disables Confirm / blocks saving as serviceable, displays distance/coverage notice + `"Choose Sylhet City"` & `"Browse Sylhet anyway"` recovery actions).

---

## 4. Modified & Added Files

### Added Files
| File | Purpose |
| --- | --- |
| [src/lib/location/sylhet-coverage.ts](file:///d:/Nearfix_web/src/lib/location/sylhet-coverage.ts) | WGS84 coordinates for all 46 Sylhet areas, Haversine distance, 14 km coverage validator |
| [src/lib/location/geocoder.ts](file:///d:/Nearfix_web/src/lib/location/geocoder.ts) | Local EN/BN/ward Sylhet area search + optional `NEXT_PUBLIC_GEOCODER_URL` forward/reverse geocoder |
| [src/components/location/sylhet-map-view.tsx](file:///d:/Nearfix_web/src/components/location/sylhet-map-view.tsx) | Lazy MapLibre GL interactive map + interactive Sylhet SVG neighborhood pin fallback |
| [src/components/location/location-picker-modal.tsx](file:///d:/Nearfix_web/src/components/location/location-picker-modal.tsx) | Urban Company-style responsive split-screen modal (desktop) & bottom sheet (mobile) |
| [docs/creative-ui-upgrade/phase-03-splash-location.md](file:///d:/Nearfix_web/docs/creative-ui-upgrade/phase-03-splash-location.md) | Phase 03 architecture, config, privacy, and QA verification documentation |

### Modified Files
| File | Summary of Change |
| --- | --- |
| [src/components/landing/WelcomeSplash.tsx](file:///d:/Nearfix_web/src/components/landing/WelcomeSplash.tsx) | Upgraded to GSAP cinematic timeline (`~1160 ms`), SVG outline draw, reduced-motion skip, failsafe exit, and first-time Location Modal handoff |
| [src/components/layout/public-shell-context.tsx](file:///d:/Nearfix_web/src/components/layout/public-shell-context.tsx) | Extended existing `PublicShellProvider` with `locationConfirmed`, `locationModalOpen`, `locationOnboardingMode`, `openLocationModal`, `confirmLocation`, `clearSavedLocation`, and single global `<LocationPickerModal />` mount |
| [src/components/layout/location-selector.tsx](file:///d:/Nearfix_web/src/components/layout/location-selector.tsx) | Connected navbar/mobile location button directly to `openLocationModal({ onboarding: false })` while preserving visual layout and `aria-haspopup="dialog"` |
| [.env.example](file:///d:/Nearfix_web/.env.example) | Documented optional public map/geocoder environment variables (zero secrets) |
| [package.json](file:///d:/Nearfix_web/package.json) & [package-lock.json](file:///d:/Nearfix_web/package-lock.json) | Added `maplibre-gl` (`^5.23.0`) |

---

## 5. Added Dependency & Map Provider Configuration

- **Added Package:** `maplibre-gl` (installed cleanly via `npm.cmd install maplibre-gl` with 0 peer conflicts; lazy-loaded only when the modal opens).
- **Environment Variables (`.env.example`):**
  - `NEXT_PUBLIC_MAP_STYLE_URL` — Optional licensed MapLibre style JSON URL (e.g., MapTiler, Protomaps, Stadia Maps). Intentionally blank by default so production never depends on unapproved demo tile servers; falls back cleanly to the interactive Sylhet SVG pin map when unset.
  - `NEXT_PUBLIC_MAP_ATTRIBUTION` — Optional attribution string displayed in the bottom-right corner when live map tiles are active.
  - `NEXT_PUBLIC_GEOCODER_URL` — Optional self-hosted or licensed forward/reverse geocoder endpoint (local 46-area Sylhet search always works offline with zero external API keys).

---

## 6. Privacy Considerations

- **User-Initiated Geolocation Only:** `navigator.geolocation.getCurrentPosition` is invoked exclusively when the user explicitly clicks `"Use my current location"` / `"Use GPS"`.
- **Zero Raw GPS Storage:** Only the resolved Sylhet neighborhood ID (`nearfix-location-area`), optional user-edited display label (`nearfix-custom-area-text`), recent area IDs (`nearfix-recent-areas`), and confirmation flag (`nearfix-location-confirmed`) are persisted in `localStorage`. Verified via automated QA (`S07`) that raw latitude/longitude coordinates are **never** written to `localStorage`.
- **Clear Saved Location:** Returning visitors can reset their saved neighborhood at any time via `"Clear saved location"` inside the modal.

---

## 7. Before & After Visual Verification Screenshots

- **Before Phase 03 (Phase 02 Homepage Baseline):**
  - [p02-after-home-light-1440.png](file:///C:/Users/Acer/.gemini/antigravity/brain/c5da7f1b-57c0-499f-908f-197bf3bf08f4/p02-after-home-light-1440.png)
  - [p02-after-home-dark-1440.png](file:///C:/Users/Acer/.gemini/antigravity/brain/c5da7f1b-57c0-499f-908f-197bf3bf08f4/p02-after-home-dark-1440.png)
- **After Phase 03 (Verified Production Captures):**
  - Cinematic Splash Mid-Animation (1440px): [p03-splash-light-1440.png](file:///C:/Users/Acer/.gemini/antigravity/brain/c5da7f1b-57c0-499f-908f-197bf3bf08f4/p03-splash-light-1440.png)
  - Desktop Location Modal — Light Mode (1440px): [p03-location-desktop-light-1440.png](file:///C:/Users/Acer/.gemini/antigravity/brain/c5da7f1b-57c0-499f-908f-197bf3bf08f4/p03-location-desktop-light-1440.png)
  - Desktop Location Modal — Dark Mode (1440px): [p03-location-desktop-dark-1440.png](file:///C:/Users/Acer/.gemini/antigravity/brain/c5da7f1b-57c0-499f-908f-197bf3bf08f4/p03-location-desktop-dark-1440.png)
  - Mobile Location Bottom Sheet — Light Mode (390px): [p03-location-mobile-light-390.png](file:///C:/Users/Acer/.gemini/antigravity/brain/c5da7f1b-57c0-499f-908f-197bf3bf08f4/p03-location-mobile-light-390.png)
  - Unsupported Area Notice (Dhaka GPS, 1440px): [p03-location-unsupported-1440.png](file:///C:/Users/Acer/.gemini/antigravity/brain/c5da7f1b-57c0-499f-908f-197bf3bf08f4/p03-location-unsupported-1440.png)
  - Homepage After Confirming Ambarkhana (1440px): [p03-home-after-location-1440.png](file:///C:/Users/Acer/.gemini/antigravity/brain/c5da7f1b-57c0-499f-908f-197bf3bf08f4/p03-home-after-location-1440.png)

### Visual Polish Fixes Caught During Screenshot Inspection
1. **Fallback Map Pin Spacing:** Initial linear coordinate projection caused central Sylhet pins (`Subidbazar`/`Ambarkhana` and `Zindabazar`/`Mirabazar`/`Shibganj`) to overlap on 390px mobile. Replaced with geographically faithful, collision-free pin positions across all 7 featured Sylhet neighborhoods.
2. **Dark Mode Active Chip Contrast:** Active pins and chips previously used `bg-brand text-white`, which rendered light lavender `#B79CF8` under white text in dark mode. Updated to Primary Violet `#6C3ED6` with crisp `#FFFFFF` text for WCAG AA+ contrast in both themes.

---

## 8. Test & Verification Results

### A. Build, Static & Regression Checks

| Check | Status | Details |
| --- | --- | --- |
| `npm.cmd run lint` | **PASS** | 0 ESLint errors or warnings |
| `npm.cmd run typecheck` | **PASS** | `tsc --noEmit` exited with code 0 |
| `npm.cmd run i18n:check` | **PASS** | 435 translation keys verified (0 missing/duplicate/mismatch) |
| `npm.cmd run catalog:check` | **PASS** | 30 categories, 120 canonical services, 0 errors |
| `node scripts/test-phase2.mjs` | **PASS** | 13/13 passed |
| `node scripts/test-phase3.mjs` | **PASS** | 5/5 passed |
| `node scripts/test-phase4-regression.mjs` | **PASS** | 6/6 passed |
| `npm.cmd run build` | **PASS** | Compiled cleanly in 19.3s, 101/101 static pages generated, `/` First Load JS `409 kB` |
| `npm.cmd run test:auth` | **PRE-EXISTING FAIL** | Same Phase 01 baseline failure at `scripts/test-auth.mjs:471` (stale pre-Phase-5.1 `"Your Home."` homepage SSR string assertion; zero new regressions) |
| `npm.cmd run test:marketplace` | **PRE-EXISTING FAIL** | 19/20 passed; same Phase 01 baseline failure on `TEST-15` asserting old `"Your Home."` homepage copy (zero new regressions) |

### B. Phase 03 15-Scenario Headless Chrome QA (`verify-p03.cjs` against `next start`)

**Summary:** **15/15 PASSED** | **0 console errors** | **0 uncaught page errors**

| ID | Scenario | Status | Verified Result |
| --- | --- | --- | --- |
| S01 | First-time visitor (fresh storage on `/`) | **PASS** | Splash rendered (`splashSeen=true`), exited cleanly (`1778ms` total nav+splash), auto-opened `LocationPickerModal` |
| S02 | Returning visitor (saved location, fresh tab session) | **PASS** | Splash played once & exited straight to homepage; NO onboarding modal; navbar retained `Shahjalal Uposhohor` |
| S03 | Browser refresh (same session) | **PASS** | Splash suppressed (`false`), onboarding modal suppressed (`false`) |
| S04 | GPS permission granted (Ambarkhana `24.9068, 91.8698`) | **PASS** | Resolved `Ambarkhana`, confirmed, modal closed, navbar updated to `Ambarkhana, Sylhet` |
| S05 | GPS permission denied (`code: 1`) | **PASS** | Friendly permission-denied message shown; manual selection remained fully interactive |
| S06 | Manual debounced search & selection (`"Uposhohor"`) | **PASS** | Matching suggestion selected, confirmed, navbar updated to `Shahjalal Uposhohor` |
| S07 | Saved location restoration & privacy check | **PASS** | Reload preserved `Shahjalal Uposhohor`; zero raw lat/lng values stored in `localStorage` |
| S08 | Unsupported location (Dhaka `23.8103, 90.4125`) | **PASS** | Displayed `~190.54 km` notice, disabled Confirm button, `"Choose Sylhet City"` recovered & re-enabled Confirm |
| S09 | Map provider unconfigured fallback | **PASS** | `data-map-state="fallback"`, `reason="unconfigured"`, 7 interactive Sylhet pins rendered, tapping `Mirabazar` updated label |
| S10 | Slow 3G network throttling (`400ms`, `50 KB/s`) | **PASS** | Splash exited cleanly without hanging (`488ms` post-load), homepage responsive |
| S11 | Responsive layouts (`390, 768, 1440, 1920px`) | **PASS** | `0px` horizontal overflow across all 4 viewports; Confirm button `50px` & GPS button `44px` |
| S12 | Reduced-motion preference (`reduce`) | **PASS** | Splash skipped immediately without blocking overlay |
| S13 | Light & Dark theme compatibility | **PASS** | Dark modal surface `rgb(30, 28, 46)`, WCAG AA+ active chip/pin contrast, zero green/amber/orange leaks |
| S14 | Login & protected dashboard routes | **PASS** | Zero splash on `/login/customer` or `/customer/dashboard`; `/login/customer` preserved `join-customer.jpg` |
| S15 | Existing booking & checkout flow | **PASS** | `/book?service=ac-basic-servicing&area=ambarkhana` rendered cleanly with zero splash & intact prefill |

---

## 9. Unresolved Issues & Configuration Notes

- **Live Map Tiles (Optional Production Config):** Live MapLibre GL vector/raster tiles activate automatically as soon as `NEXT_PUBLIC_MAP_STYLE_URL` (and optionally `NEXT_PUBLIC_MAP_ATTRIBUTION` / `NEXT_PUBLIC_GEOCODER_URL`) is provided in `.env.local` or Vercel Environment Variables. Until configured, the interactive Sylhet SVG pin fallback handles 100% of neighborhood selection with zero errors.
- **Pre-Existing Baseline Items (Unchanged, Outside Phase 03 Scope):**
  - `scripts/test-auth.mjs:471` and `scripts/test-marketplace.mjs` `TEST-15` still check for pre-Phase-5.1 `"Your Home."` homepage SSR text.
  - `/customer/dashboard` retains its pre-existing Phase 01 baseline `CLS = 0.5136` (scheduled for the Customer Dashboard phase).

---

## 10. Phase 04 Readiness

- All Phase 03 deliverables are implemented, built, and verified (`15/15` browser scenarios passed, `0` console/page errors, `0` lint/typecheck errors).
- Working branch `feature/creative-ui-upgrade` is clean of build issues; `main` remains untouched at baseline `50484bc`.
- Ready to proceed to **Phase 04** upon user approval.
