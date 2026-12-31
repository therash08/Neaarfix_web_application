# Phase 01 — Animation & 3D Architecture Audit

**Status:** Read-only audit (no new dependencies installed in Phase 01).  
**Environment:** Next.js `15.5.29` · React `19.1.0` · TypeScript `5.8.3` · Tailwind CSS `4.1.10`.

---

## 1. Current Installed Libraries & Actual Usage

| Library | Installed Version | Actual Active Files | Assessment |
|---|---:|---|---|
| **Motion for React (`motion`)** | `^15.0.3` | **26 files** (`HeroSection`, `PublicHeader`, `MobileBottomNav`, `LanguageSwitcher`, `ThemeSwitcher`, `ServiceSearch`, `LocationSelector`, `PageTransition`, `StaggerContainer`, `MotionProvider`, `ReducedMotionWrapper`, `BrowseByRoom`, `PromoBanner`, `HowItWorks`, `booking-flow-client`, etc.) | Well-integrated for UI micro-interactions, `layoutId` spring indicators, `<AnimatePresence>` popovers, and desktop hero pointer parallax (`4.14px` max verified). |
| **GSAP (`gsap`)** | `^3.15.1` | **1 file** (`src/components/motion/reveal-on-scroll.tsx`) | **Severely underutilized.** `RevealOnScroll` is built and lazy-loads GSAP cleanly, yet **0 homepage sections currently mount `RevealOnScroll`**! Huge opportunity for orchestrated timelines, text splits, bento staggers, and scrubbed subtle depth. |
| **GSAP ScrollTrigger** | Bundled in `gsap ^3.15.1` | **1 file** (`reveal-on-scroll.tsx`) | Registered dynamically with `gsap.context()` cleanup, not yet wired to homepage sections (`FeaturedServices`, `PromoBanner`, `BrowseByRoom`, `HowItWorks`). |
| **Three.js (`three`)** | `^0.188.0` | **1 active visual file** (`src/components/motion/shader-gradient-canvas.tsx`) | Powers the single lightweight GLSL hero background canvas on desktop (`1` active canvas, `59–62 FPS`, `0` WebGL errors, proper disposal & offscreen pause). |
| **React Three Fiber (`@react-three/fiber`)** | `^9.8.2` | **0 mounted scenes** (prepared in `src/components/three/scene-boundary.tsx` & `types.ts`) | React 19 compatible (`v9.x`). Boundary, capability detector (`getInteractive3DCapability`), and 8-object Living Room hotspot map are ready; actual 3D scene awaits dedicated 3D phase. |
| **React Three Drei (`@react-three/drei`)** | `^10.7.9` | **0 mounted scenes** | React 19 compatible (`v10.x`). Ready for `<Html>`, `<Environment>`, `<Float>`, `<ContactShadows>`, and camera focus controls. |
| **Lottie (`lottie-web`)** | Installed (`package.json`) | **1 component** (`src/components/motion/lottie-animation.tsx`) + **2 local JSON assets** (`public/animations/booking-success.json`, `service-pulse.json`) | Foundation complete with lazy `lottie_light` loading & 8-slot registry, but **not yet mounted** on booking confirmation, empty search, or customer dashboard states. |
| **Custom CSS Keyframes (`AnimatedServiceIcon`)** | Native CSS | `src/components/motion/animated-service-icon.tsx` + `src/app/globals.css` | 9 original play-once SVG icons active in Hero 3×3 grid. Verified play-once on hover & keyboard focus (`~540ms`), zero continuous looping. |

---

## 2. Performance & Architecture Opportunities (Existing Stack)

1. **Wire GSAP + ScrollTrigger to Homepage Sections:** Replace generic `motion.div whileInView` fades in `FeaturedServices`, `PromoBanner`, `BrowseByRoom`, and `HowItWorks` with coordinated GSAP ScrollTrigger choreography (preserving SSR visibility and `prefers-reduced-motion`).
2. **Eliminate Customer Dashboard Hydration CLS (`0.5136`):** Stabilize above-the-fold Customer Dashboard skeleton/unified layout before adding entrance motion.
3. **Activate Local Lottie Assets:** Wire `booking-success.json` into `/book/confirmation` and `service-pulse.json` into active technician search/assignment timelines.
4. **Optimize Large Hero/Category JPEGs:** `public/images/home/service-*.jpg` files are `546–618 KB` each (`15.41 MB` total public images); optimizing source assets & sizes will speed up mobile LCP on real cellular networks.

---

## 3. Evaluation of Future Creative Libraries (Phase 02+ Candidates)

*(None installed in Phase 01 — evaluated strictly for React 19.1 + Next.js 15.5 + Vercel compatibility and mobile performance.)*

| Candidate | Primary Use Case for NearFix | React 19 / Next.js 15 Fit | Performance / Risk Notes | Recommendation |
|---|---|---|---|---|
| **Lenis (`lenis`)** | Silky desktop smooth scrolling synchronized with GSAP `ScrollTrigger.update` (`gsap.ticker`). | Excellent (framework-agnostic ESM). | Must disable on coarse touch/mobile (`smoothTouch: false`) and `prefers-reduced-motion` so native iOS/Android inertia is never hijacked. | **Adopt in Phase 02** (desktop-only, reduced-motion safe). |
| **Aceternity UI** | Copy-paste Tailwind + Motion creative components (Spotlight, Bento Grid, Hover Border Gradient, Aurora, Meteors/Beams). | High (source-owned TSX components; zero heavy peer-dep package lock-in). | Adapt colors strictly to NearFix Violet/Lavender/Blue/Indigo tokens; avoid excessive backdrop-blur layers on mobile. | **Adopt selectively (copy-owned patterns)** for Hero/Bento/Promo cards. |
| **Magic UI** | Copy-paste micro-interaction components (Border Beam, Shimmer Button, Number Ticker, Marquee, Animated List). | High (source-owned TSX + `motion/react` + Tailwind v4). | Keep motion durations disciplined (`180–500ms`) and pause offscreen marquees/beams. | **Adopt selectively** for Promo Banner, KPI counters, and Featured Service highlights. |
| **Haikei** | Custom organic SVG waves, layered blobs, and editorial section dividers (`<svg>` assets). | Perfect (zero JS runtime cost!). | Inline/optimized SVGs tinted with CSS variables (`--brand-soft`, `--bg-subtle`) work identically in Light & Dark modes at `0 KB` JS cost. | **Adopt in Phase 02** for Promo Banner, Auth Sidebar, and Section Transitions. |
| **Swiper.js (`swiper`)** | Touch-native horizontal service carousels (Urban Company-style "Most Booked", "AC & Appliance", "Cleaning" sliders) with snap + pagination + keyboard nav. | Good (`swiper/react` works with React 19; CSS module tree-shakable). | Keep CSS-scroll-snap lightweight alternative for simple rows; use Swiper where multi-card arrows/pagination/touch physics add real value. | **Adopt selectively** for homepage carousels in Phase 02. |
| **Rive (`@rive-app/react-canvas` or `wasm-single`)** | Interactive state-machine illustrations (e.g., interactive technician helper, animated empty states, interactive booking step states). | Moderate — verify React 19 peer compatibility & WASM bundle (~150–250 KB gzipped). | Must lazy-load via `next/dynamic({ ssr: false })` + `IntersectionObserver` + static SVG/Lottie fallback. | **Defer until bespoke `.riv` assets are authored**; use `lottie-web` + SVG motion first. |
| **Spline (`@splinetool/react-spline`)** | Interactive 3D home scene or login/hero 3D diorama. | Moderate — React 19 compatibility should be checked at install time; runtime + scene payload can exceed `1–3 MB`. | Never mount synchronously on `/` LCP path; wrap strictly inside `ThreeSceneBoundary` (viewport-gated, desktop capable WebGL only, static photo fallback). Prefer R3F (`@react-three/fiber` already installed!) for interactive hotspot routing. | **Evaluate vs R3F** in dedicated 3D phase; keep `ThreeSceneBoundary` as unified gate. |
| **MapLibre GL (`maplibre-gl`)** | Interactive Sylhet neighborhood service coverage & live booking tracking map (Zindabazar, Ambarkhana, Uposhohor, etc.). | Excellent (framework-agnostic WebGL map renderer, open-source BSD-3, no paid Mapbox token required with OpenFreeMap/OSM vector tiles). | Heavy (~220 KB gzipped + WebGL); lazy-load strictly on `/customer/tracking` or Location Map modal with graceful list fallback when WebGL/network is unavailable. | **Adopt in dedicated Location/Tracking phase** (lazy-loaded only). |
