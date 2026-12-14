# Nearfix — Frontend UI & Design System Specification (`docs/UI-SPEC.md`)

**Status:** Phase 01 Approved Baseline  
**Brand:** Nearfix (Managed local home services & repair booking platform — Bangladesh)  
**Design Direction:** Premium editorial minimalism paired with a warm, approachable local-service brand.  
**Reference:** Generated and adapted from UI/UX Pro Max (`design-system/nearfix/MASTER.md`) and calibrated against Frontend Design anti-cliché principles.

---

## 1. Visual Identity & Design Principles

1. **Editorial Calm, Local Trust:** Warm stone-paper surfaces, crisp ink typography, and deliberate structural borders establish dependability for Dhaka homeowners booking electrical, plumbing, AC, appliance, and cleaning services.
2. **Restrained Architectural Blue:** Cobalt-slate blue (`#1B4F9C` in Light / `#4F8FF7` in Dark) carries primary actions and active states—avoiding generic bright SaaS blue or purple-blue gradients.
3. **Typography Leads the Hierarchy:** Optical serif editorial headings (`Newsreader`) pair with a warm humanist UI sans (`Figtree`) and a crisp native Bangla companion (`Hind Siliguri`). Avoid all-caps eyebrow clutter above every heading and avoid decorative single-word color/italic gimmicks.
4. **Honest Chrome & Restraint:** Every hairline border, badge, and 150–200ms state transition communicates structure or status. Never use decorative blobs, neon glows, unnecessary glassmorphism, emoji icons, or fabricated counts/reviews/guarantees.
5. **Independent Dark Theme:** Dark mode uses deep warm obsidian-slate surfaces (`#0D1117` / `#141A22`) with independently tuned brand, border, and semantic tones—never naive light-color inversion.

---

## 2. Color Tokens (Semantic CSS Variables)

All components consume semantic tokens defined in `src/app/globals.css`. Hardcoded per-component hex colors are prohibited.

| Semantic Token | Light Mode | Dark Mode | Usage |
|---|---|---|---|
| `--bg-canvas` | `#FAF8F5` | `#0D1117` | Page background canvas |
| `--bg-surface` | `#FFFFFF` | `#141A22` | Cards, dialogs, inputs, panels |
| `--bg-subtle` | `#F2EFEA` | `#1B232E` | Secondary sections, sidebars, subtle fills |
| `--bg-muted` | `#E7E2DA` | `#242E3C` | Skeletons, disabled tracks, inset wells |
| `--fg-primary` | `#141A21` | `#F0F3F7` | Primary text & headings (`>14:1` contrast) |
| `--fg-secondary` | `#475261` | `#B4C0CE` | Body copy & descriptions (`>7.5:1`) |
| `--fg-muted` | `#626E7E` | `#8B98A9` | Captions, metadata, placeholders (`≥4.8:1` AA) |
| `--brand-primary` | `#1B4F9C` | `#4F8FF7` | Primary CTA buttons, active rings/tabs |
| `--brand-hover` | `#153E7C` | `#6BA2F9` | Primary CTA hover state |
| `--fg-on-brand` | `#FFFFFF` | `#09111E` | Foreground on `--brand-primary` (`≥6.2:1`) |
| `--brand-subtle` | `#EAF0FA` | `#13233D` | Selected backgrounds, soft brand badges |
| `--brand-border` | `#C3D5F0` | `#264373` | Brand-tinted callout/badge borders |
| `--brand-ink` | `#164080` | `#8AB8FF` | Brand text links & accents (`>8:1`) |
| `--accent-secondary` | `#2B5B6C` | `#5FA8BE` | Secondary editorial highlights & category markers |
| `--border-subtle` | `#E6E0D7` | `#222B38` | Hairline rules & section dividers |
| `--border-default` | `#CFC7BB` | `#313E50` | Card & form control borders |
| `--border-strong` | `#999084` | `#4C5D74` | Hover borders & emphasized outlines |
| `--focus-ring` | `#1B4F9C` | `#7FB2FF` | Keyboard focus indicator (`2px solid`, `2px` offset) |
| `--scrim` | `rgba(20, 26, 33, 0.48)` | `rgba(4, 7, 12, 0.72)` | Modal & drawer backdrop scrim |

### Semantic Status Tokens
- **Success:** Light (`#166534` text / `#ECFDF3` bg / `#BBF7D0` border / `#15803D` solid) | Dark (`#6EE7B7` text / `#0E291C` bg / `#1F5139` border / `#34D399` solid)
- **Warning:** Light (`#92400E` text / `#FEF7E6` bg / `#F2D08A` border / `#B45309` solid) | Dark (`#FCD34D` text / `#2B1F0B` bg / `#594014` border / `#FBBF24` solid)
- **Danger:** Light (`#B91C1C` text / `#FEF2F2` bg / `#FECACA` border / `#DC2626` solid) | Dark (`#FCA5A5` text / `#2D1215` bg / `#66252B` border / `#F87171` solid)
- **Info:** Light (`#164080` text / `#EAF0FA` bg / `#C3D5F0` border / `#1B4F9C` solid) | Dark (`#93C5FD` text / `#10223D` bg / `#264373` border / `#60A5FA` solid)

---

## 3. Typography (English + Bangla)

Loaded via `next/font/google` in `src/app/layout.tsx`:

| Role | Font Family | CSS Variable | Usage & Guidelines |
|---|---|---|---|
| **Display / Editorial** | `Newsreader` (400, 500, 600) | `--font-display` | Hero headlines, editorial section titles; `-0.02em` tracking, line-height `1.1–1.2` |
| **UI & Body (English)** | `Figtree` (400, 500, 600, 700) | `--font-sans` | Navigation, controls, paragraphs (`16px / 1.6`), dashboard tables; measure `≤72ch` |
| **Bangla Companion** | `Hind Siliguri` (400, 500, 600, 700) | `--font-bangla` | Automatically paired in `--font-sans` stack and explicitly activated on `[lang="bn"]` / `.font-bangla` with `line-height: 1.7` to prevent matra/vowel clipping |
| **Technical / Tabular** | `JetBrains Mono` (400, 500) | `--font-mono` | Booking IDs (`NF-2026-0142`), BDT (`৳`) tabular alignment, time slots, dev token codes |

---

## 4. Layout, Breakpoints, Spacing, Borders & Elevation

- **Spacing Rhythm:** 4px/8px base grid (`4, 8, 12, 16, 20, 24, 32, 48, 64, 80, 96px`).
- **Containers:** Public max-width `1280px` (`px-4 sm:px-6 lg:px-8`); Dashboard max-width `1440px`; Reading measure `68ch`.
- **Breakpoints:** Mobile `<768px` (verified at `375px`), Tablet `768px–1023px` (verified at `768px`), Desktop `≥1024px` (verified at `1280px` & `1440px`).
- **Radii:** `--radius-sm: 4px` (badges/checkboxes), `--radius-md: 6px` (buttons/inputs), `--radius-lg: 10px` (cards/menus), `--radius-xl: 14px` (dialogs/drawers).
- **Shadows:** Flat hairline borders for static cards; restrained elevation (`--shadow-sm`, `--shadow-md`, `--shadow-lg`) reserved for popovers, tooltips, dropdowns, dialogs, and drawers.
- **Sticky Focus Clearance:** `html { scroll-padding-top: 5rem; }` prevents sticky headers from obscuring keyboard focus.

---

## 5. Theme System Architecture

- **Modes:** `light`, `dark`, `system`.
- **Persistence:** `localStorage` key `nearfix-theme`.
- **Zero-Flash Boot:** Inline synchronous script in `<head>` resolves stored preference or `prefers-color-scheme` and applies `data-theme` + `.dark` before first paint.
- **Live OS Sync:** `ThemeProvider` listens to `prefers-color-scheme` media query changes while in `system` mode.

---

## 6. Reusable Component Inventory (Phase 01)

Located in `src/components/ui/`:
1. **Buttons & Icon Buttons** (`button.tsx`): `primary`, `secondary`, `outline`, `ghost`, `destructive`; `sm | md | lg`; loading spinner & disabled states.
2. **Inputs & Search Fields** (`input.tsx`): Label, hint, inline error with `aria-invalid`/`aria-describedby`, prefix/suffix slots, and clearable `SearchField`.
3. **Selects & Checkboxes** (`select.tsx`, `checkbox.tsx`): Radix-backed keyboard-accessible select and checkbox with label, description, error, and disabled states.
4. **Cards & Badges** (`card.tsx`, `badge.tsx`): `default`, `subtle`, `elevated` cards; restrained semantic status badges.
5. **Dialogs & Drawers** (`dialog.tsx`, `drawer.tsx`): Focus-trapped modal dialog and left/right/bottom responsive drawer with backdrop scrim and focus restoration.
6. **Dropdown Menus** (`dropdown-menu.tsx`): Arrow-key navigable action menu with groups, labels, separators, shortcuts, and destructive items.
7. **Tabs & Breadcrumbs** (`tabs.tsx`, `breadcrumbs.tsx`): `underline` and `segmented` Radix tabs; semantic `<nav aria-label="Breadcrumb">`.
8. **Tooltips & Toast Notifications** (`tooltip.tsx`, `toast.tsx`): Hover/focus tooltips; ARIA live-region toast queue (`success`, `info`, `warning`, `error`) with dismiss controls.
9. **Skeleton Loaders** (`skeleton.tsx`): Text, heading, avatar, card, and row skeletons respecting `prefers-reduced-motion`.
10. **Empty & Error States** (`empty-state.tsx`, `error-state.tsx`): Direct, actionable states with clear next actions.

---

## 7. Shared Layouts & Mock Data Conventions

- **PublicLayout** (`src/components/layout/public-layout.tsx`): Skip-to-content link, sticky editorial header with mobile drawer & theme switcher, main landmark, and structured Dhaka-ready footer.
- **DashboardLayout** (`src/components/layout/dashboard-layout.tsx`): Collapsible desktop sidebar + mobile drawer sidebar, sticky topbar with breadcrumbs, theme switcher, and simulated account dropdown.
- **Typed Mock Data** (`src/types/domain.ts`, `src/data/`): Strictly typed frontend-only mock fixtures for Bangladesh service categories, Dhaka service areas, BDT (`৳`) formatting, and navigation—zero fabricated metrics or customer reviews.
- **Dev Component Showcase:** `/dev/ui` (hard-guarded with `notFound()` in production builds).

---

## 8. Phase 02 — Public Homepage Architecture & Photography Inventory

### Section Composition Rhythm (Varied Layouts, Zero Repetitive Card Monotony)
1. **Navigation (`PublicHeader`)**: Brand mark, primary anchors (`Services`, `How it works`, `About`), shared Dhaka Location Selector (`PublicShellProvider`), Light/Dark/System Theme Switcher, simulated `Log in` modal trigger, `Book a service` drawer CTA, and responsive mobile drawer.
2. **Hero (`HeroSection`)**: 12-column asymmetric editorial split—English `Newsreader` headline + Bangla subtitle + unified Search / Location / Book bar on left; `4:3` documentary technician photograph with caption bar on right.
3. **Popular Services (`PopularServicesSection`)**: 6 categories (Electrical, Plumbing, AC Repair, Home Cleaning, Appliance Repair, Painting) presented as borderless-bottom editorial photographic tiles with consistent Phosphor icons and click-to-book prefill.
4. **How Nearfix Works (`HowItWorksSection`)**: Full-width subtle warm band with 4 hairline-topped sequential steps (`01`–`04`).
5. **Featured Services (`FeaturedServicesSection`)**: Interactive underline category filter `Tabs` + 2-column structured service ledger with explicitly labeled BDT (`৳`) sample estimates and prefilled `Request booking` buttons.
6. **Why Choose Nearfix (`WhyChooseSection`)**: Tall `3:4` editorial craft photograph paired with 4 hairline-divided managed-service benefits (zero unsupported guarantees or fabricated metrics).
7. **Customer Experience (`CustomerExperienceSection`)**: Reusable testimonial component accepting `CustomerReview[]`; displays a transparent pre-launch feedback framework when `reviews` is empty rather than fabricating testimonials.
8. **FAQ (`FaqSection`)**: Sticky intro column paired with a WAI-ARIA keyboard-navigable `Accordion` (`src/components/ui/accordion.tsx`).
9. **Final CTA (`FinalCtaSection`)**: Restrained architectural callout panel (no SaaS gradients) wired to the booking drawer and selected neighborhood.
10. **Complete Footer (`PublicFooter`)**: Brand + Bangla tagline, interactive service links, company links, Dhaka support hours/contact, and interactive Legal/Guidelines dialogs.

### Local Photography Assets (`public/images/home/`)
- `hero-technician.jpg` (`4:3`) — AC inspection in sunlit Dhaka living room (`priority` LCP image)
- `why-nearfix-craft.jpg` (`3:4`) — Electrical panel inspection with homeowner walk-through
- `service-electrical.jpg` (`4:3`) — Modular wall switchboard alignment & voltage testing
- `service-plumbing.jpg` (`4:3`) — Contemporary kitchen sink & mixer faucet adjustment
- `service-ac-repair.jpg` (`4:3`) — Split AC indoor coil cleaning with service wash jacket
- `service-cleaning.jpg` (`4:3`) — Bright apartment kitchen detailing with microfiber cloths
- `service-appliance.jpg` (`4:3`) — Front-loading washing machine utility inspection
- `service-painting.jpg` (`4:3`) — Warm alabaster wall rolling with masked trim & drop cloth

---

## 9. Phase 03 — Service Discovery & Service Details Architecture

### Discovery & Detail Routes
- **`/services` (All Services):** Category navigation strip, keyword search, Dhaka area selector, dispatch availability checkboxes (`Same-day slots`, `Next-day slots`, `Scheduled survey`), sort controls, responsive mobile filter Drawer, accessible skeleton transitions, and guided empty states.
- **`/services/category/[slug]` (Category Landing):** Editorial category header with local service photography + full `ServiceDiscoveryView` pre-scoped to the selected category (static params for all 6 categories).
- **`/search` (Search Results):** URL-driven search (`?q=...&area=...&category=...`) connected to the Hero search bar, with live filter chips and suggested query recovery when empty.
- **`/services/[slug]` (Service Details):** Breadcrumbs, crisp `16:10` photography, English + Bangla titles, duration, `What is included` / `What is not included` split, sample BDT pricing explanation, homeowner preparation checklist, service-specific WAI-ARIA `Accordion` FAQ, related services, sticky desktop `AreaAvailabilityCard`, and mobile `MobileStickyBookingBar`.

### UX Integrity Rules
- Zero forced registration during discovery or service inspection.
- Every price range explicitly labeled as a Dhaka sample estimate confirmed on site after inspection.
- Full 12-service mock catalog (`src/data/mock-services.ts`) covering 2 detailed services per category across all 6 core Nearfix trades.

---

## 10. Phase 04 — Multi-Step Service Booking Experience

### Routes
- **`/book`** (`src/app/(public)/book/page.tsx`): Full 7-step mobile-first booking journey supporting `?service=<slug>&category=<slug>&area=<id>` URL prefill, preserved draft state across steps (`sessionStorage` key `nearfix-booking-draft`), and live sticky/collapsible `BookingSummaryCard`.
- **`/book/confirmation`** (`src/app/(public)/book/confirmation/page.tsx`): Step 7 confirmation page rendering the clearly labeled demo booking reference (`NF-DEMO-XXXXXX`), managed Nearfix dispatch timeline, full summary, cancellation terms, and print/navigation actions.

### Booking Steps & UX Guarantees
1. **Service & Package:** Trade filter, 12 services, 3 scope tiers (`Standard`, `Extended / multi-point`, `Inspection & quote only`), quantity stepper, and clear managed-dispatch assurance (no manual provider selection).
2. **Problem & Optional Photos:** Accessible description field with quick-note chips and local browser-only photo preview (`URL.createObjectURL`, max 3 images, zero uploads) + one-click sample photo preview.
3. **Contact & Dhaka Address:** Full name, Bangladesh mobile validation, optional email, active Dhaka zone check, house/road, flat/floor, and landmark/gate note with accessible linked error summaries.
4. **Date & Time Slot:** 10-day Dhaka calendar radio grid with deterministic simulated available / limited / full two-hour arrival windows.
5. **Review & Estimate:** Editable step review cards, transparent BDT (`৳`) cost breakdown, and cancellation/rescheduling policy.
6. **Payment Preference (Prototype):** Cash after service, bKash/Nagad on completion, or Card preview (no real payment/gateway), loading state, and optional QA error-state simulation toggle.
7. **Confirmation:** Dedicated confirmation page with clearly labeled demo booking reference.

---

## 11. Phase 05 — Authentication & Account Onboarding UI

### Routes (`src/app/(auth)/`)
- **`/login`**: Mobile (`+880`) or email login with accessible password visibility toggle, OTP login shortcut, forgot-password link, and simulated sign-in confirmation.
- **`/register`**: Customer registration with Bangladesh mobile formatter (`+880 1XXX-XXXXXX`), primary Dhaka zone, live password requirement checklist, Terms/Privacy consent, and redirect to OTP preview.
- **`/verify-phone`**: Standalone Bangladesh phone entry leading to simulated OTP verification.
- **`/verify-otp`**: Paste-friendly 6-digit `OtpInput` (supports full paste, `autocomplete="one-time-code"`, Backspace/Arrow/Home/End navigation), 30s simulated resend timer, and clearly labeled demo code (`123456`).
- **`/forgot-password`**: Recovery channel switcher (`Mobile OTP` or `Email link`) routing smoothly into OTP or password reset previews.
- **`/reset-password`**: New password & confirm fields with visibility toggles, live rules, and simulated confirmation state.
- **`/technician/apply`**: 3-step Dhaka technician application & onboarding flow (Profile & Dhaka dispatch zones → Trade & tool readiness → Managed dispatch standards) generating a clearly labeled demo applicant ID (`NF-TECH-XXXX`).

### Security & Prototype Discipline
- Zero password storage in `localStorage`/`sessionStorage`; passwords are cleared immediately on simulated submit.
- No real SMS/OTP delivery or authentication provider calls.
- All auth pages share `AuthShell` (`src/components/auth/auth-shell.tsx`) with editorial service photography on desktop, focused single-column mobile forms, persistent Light/Dark/System ThemeSwitcher, and Terms/Privacy dialogs.

---

## 12. Phase 06 — Customer Dashboard UI

### Design Approach
Task-first Dhaka homeowner account portal—deliberately avoids vanity SaaS charts in favor of practical visit management, clear technician assignment details, itemized BDT receipts, and straightforward rescheduling/cancellation controls.

### Shared State & Routes (`src/app/(dashboard)/dashboard/`)
Backed by `CustomerPortalProvider` (`src/components/dashboard/customer-portal-context.tsx`) so actions (reschedule, cancel, address edits, reviews, tickets, notifications, profile updates) sync live across every dashboard view:
- **`/dashboard`**: Overview with Next Scheduled Visit spotlight, assigned technician card, pending review prompt, practical quick links, previous visits with Rebook, and latest notifications.
- **`/dashboard/bookings`**: Tabbed booking list (`All`, `Upcoming`, `Completed`, `Cancelled`), search, working Reschedule & Cancel dialogs, Rebook links, plus loading skeleton & error-recovery state preview selector.
- **`/dashboard/bookings/[ref]`**: Complete Booking Details, vertical **Booking Status Timeline** (`BookingTimeline`), **Assigned Technician Details** (`AssignedTechnicianCard`), visit summary, and action dialogs.
- **`/dashboard/addresses`**: Full local CRUD for saved Dhaka apartment addresses with default selection and delete confirmation.
- **`/dashboard/payments`**: Clean tabular ledger (desktop) / stacked cards (mobile), status filtering, and printable itemized demo Receipt dialog.
- **`/dashboard/notifications`**: All/Unread filter, `Mark all as read`, individual read toggles, and direct deep links.
- **`/dashboard/reviews`**: Pending completed-visit review prompts + accessible multi-criteria star rating composer (`Punctuality`, `Workmanship`, `Estimate clarity`) + submitted review history.
- **`/dashboard/support`**: Support & complaint tickets linked to bookings, coordinator replies, Dhaka desk hours, and new ticket dialog.
- **`/dashboard/profile`**: Contact & Dhaka preference editor synced with topbar user menu, communication toggles, and security links to `/verify-phone` & `/reset-password`.

---

## 13. Phase 07 — Technician Dashboard UI (Mobile-First Field Portal)

### Field Ergonomics & Privacy Rules
- **Mobile-first touch targets:** Large `44–48px` primary status controls, high outdoor contrast, collapsible desktop sidebar, mobile slide-out Drawer, and a **5-tab Mobile Bottom Navigation Bar** (`Home`, `Today`, `Requests`, `Schedule`, `Earnings`).
- **Customer Privacy:** Exposes only customer first name + initial (`Nadia R.`), masked phone (`+880 1711-***142`), and Dhaka neighborhood until a request is accepted; routes calls through simulated Nearfix Dispatch.
- **No external services:** Zero GPS tracking, real payments, SMS notifications, or server document uploads.

### Routes (`src/app/(technician)/technician/`)
Backed by `TechnicianPortalProvider` (`src/components/technician/technician-portal-context.tsx`):
- **`/technician`**: Field overview with `On Duty` switch, summary tiles, renewal nudge, priority active job, and pending requests preview.
- **`/technician/requests`**: Pending assigned requests with privacy-safe summary, one-tap `Accept job`, and `Return to dispatch` dialog.
- **`/technician/today`** & **`/technician/upcoming`**: Chronological Dhaka shift job queues.
- **`/technician/jobs/[id]`**: Interactive 6-stage Job Workflow (`Assigned → Accepted → On the way → In progress → Awaiting confirmation → Completed`), large status button, additional parts quotation form, local before/after photo preview UI, interactive completion checklist, and dispatch issue reporting dialog.
- **`/technician/schedule`**: Weekly Sat–Fri shift availability matrix (`Morning`, `Afternoon`, `Evening`).
- **`/technician/completed`**: Searchable completed field job history.
- **`/technician/earnings`**: Clear BDT labor share & parts reimbursement ledger (desktop table + mobile cards).
- **`/technician/feedback`**: Field standards averages & anonymized customer comments.
- **`/technician/documents`**: Verification documents tracker with local-only preview file selection.
- **`/technician/profile`**: Badge info, Dhaka dispatch zones, and field app preferences.

---

## 14. Phase 08 — Admin Operations Dashboard UI

### Architecture & Governance
- **Grouped Collapsible Sidebar (`AdminLayout`):** 5 navigation groups (`Operations`, `People & Verification`, `Catalog & Coverage`, `Finance & Quality`, `Platform & Governance`) covering all 15 modules, mobile Drawer, dynamic breadcrumbs, and portal switcher.
- **Reusable Operational Primitives:** `AdminDataTable` (searchable, sortable via `aria-sort`, paginated, loading/error/empty states) and accessible zero-gradient SVG charts (`WeeklyBookingsChart`, `CategoryDemandChart`) with screen-reader data table fallbacks.
- **Live Session Audit Trail (`AdminPortalProvider`):** Every simulated mutation across all 15 modules automatically logs a timestamped event into `/admin/audit-log`.

### All 15 Admin Routes (`src/app/(admin)/admin/`)
- `/admin` (Overview & Demo Analytics), `/admin/bookings` (Bookings + Detail Drawer + Cancel Dialog), `/admin/dispatch` (Technician Assignment), `/admin/customers` (Customers + Flag/Restore), `/admin/technicians` (Roster + Add/Suspend), `/admin/verification` (KYC & Trade Review), `/admin/categories` (Categories CRUD), `/admin/services` (Services & BDT Pricing CRUD), `/admin/areas` (Dhaka Zones), `/admin/payments` (Payments & Demo Refunds), `/admin/reviews` (Moderation), `/admin/support` (Tickets & Disputes), `/admin/content` (Website CMS), `/admin/settings` (Platform Settings), `/admin/audit-log` (Audit Trail).

---

## 15. Phase 09 — Final Polish & Quality Assurance Baseline

- **Zero Nested Interactive Controls:** Added `LinkButton` (`src/components/ui/button.tsx`) and refactored all 56 `<Link><Button>` / `<a><Button>` controls across 27 files to single semantic `<a>` elements for WCAG 4.1.2 & single Tab-stop keyboard compliance.
- **360px Mobile Polish:** Eliminated narrow-viewport squeeze on `ServiceDiscoveryView` sort controls, added single-line truncation in `Breadcrumbs`, and tuned mobile `AuthShell` padding for spacious 6-box `OtpInput` tap targets.
- **Visual & Token Discipline:** Verified 0 hardcoded hex values outside `globals.css`, 0 `console.log` statements, all 8 local documentary photographs visually audited for realism and zero text/logos, and removed unused Phase 01 dead mock files (`mock-navigation.ts`, `mock-user.ts`).
- **Build Integrity:** `tsc --noEmit`, `eslint`, and `next build` (67/67 static, SSG & dynamic routes) all exit `0`.
