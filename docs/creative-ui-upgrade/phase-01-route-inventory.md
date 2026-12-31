# Phase 01 — Route & Component Inventory

**Branch:** `feature/creative-ui-upgrade` (`50484bc`)  
**Build Verification:** `next build` compiled `101/101` static & SSG routes + dynamic routes cleanly (`First Load JS shared by all: 103 kB`, `Middleware: 34.2 kB`).

---

## 1. Public Routes (`src/app/(public)/`)

| Route | Mode | Size / First Load JS | Purpose |
|---|---|---|---|
| `/` | Static (`○`) | `13.7 kB` / `397 kB` | Public Homepage (`HeroSection`, `FeaturedServices`, `PromoBanner`, `BrowseByRoom`, `HowItWorks`) |
| `/services` | Static (`○`) | `545 B` / `433 kB` | Service Discovery Marketplace (120 services, 30 categories, filters, search) |
| `/services/category/[slug]` | SSG (`●`, 30 paths) | `291 B` / `432 kB` | Category-filtered service listing |
| `/services/[slug]` | SSG (`●`, 25+ paths) | `13.2 kB` / `415 kB` | Individual service detail page (variants, scope, pricing, FAQ, booking CTA) |
| `/services/rooms` | Dynamic (`ƒ`) | `3.64 kB` / `400 kB` | Interactive Room-by-Room Service Browser (11 rooms) |
| `/search` | Static (`○`) | `547 B` / `433 kB` | Dedicated search results route (EN/BN/Banglish/symptom matching) |
| `/book` | Static (`○`) | `2.88 kB` / `395 kB` | Multi-step Sylhet service booking flow |
| `/book/confirmation` | Static (`○`) | `13.4 kB` / `406 kB` | Booking confirmation & demo reference summary |
| `/bookings` | Static (`○`) | `9.13 kB` / `340 kB` | Public/demo booking history lookup |
| `/contact` | Static (`○`) | `7.29 kB` / `205 kB` | Official Sylhet contact & enquiry form |
| `/support` | Static (`○`) | `11.2 kB` / `214 kB` | Customer help center & FAQ |
| `/updates` | Static (`○`) | `6.9 kB` / `370 kB` | Release history & changelog |

---

## 2. Authentication & Onboarding Routes (`src/app/(auth)/`)

| Route | Mode | Size / First Load JS | Purpose |
|---|---|---|---|
| `/login` | Dynamic (`ƒ`) | `151 B` / `321 kB` | 3-Role Portal Selection (Customer / Provider / Admin) |
| `/login/customer` | Static (`○`) | `161 B` / `386 kB` | Customer Login (`AuthLayout` with `join-customer.jpg`) |
| `/login/provider` | Static (`○`) | `162 B` / `386 kB` | Service Provider Login (`AuthLayout` with `electrician-work.jpg`) |
| `/login/admin` | Static (`○`) | `162 B` / `386 kB` | Admin Login (`AuthLayout` dark security panel) |
| `/register` | Dynamic (`ƒ`) | `153 B` / `321 kB` | Registration role selector |
| `/register/customer` | Static (`○`) | `5.53 kB` / `413 kB` | Customer registration |
| `/register/provider` | Static (`○`) | `163 B` / `416 kB` | 6-step Provider onboarding wizard |
| `/technician/apply` | Static (`○`) | `164 B` / `416 kB` | Provider application alias |
| `/provider/application-status` | Static (`○`) | `3.68 kB` / `385 kB` | Pending/approved/rejected provider status screen |
| `/admin/accept-invitation` | Static (`○`) | `5 kB` / `412 kB` | Single-use admin invitation acceptance |
| `/forgot-password` | Static (`○`) | `1.97 kB` / `252 kB` | Password recovery request |
| `/reset-password` | Static (`○`) | `3.7 kB` / `397 kB` | Password reset completion |
| `/verify-email` | Static (`○`) | `3.23 kB` / `384 kB` | Email verification view |
| `/verify-phone` | Static (`○`) | `2.59 kB` / `248 kB` | BD phone verification UI |
| `/verify-otp` | Static (`○`) | `3.67 kB` / `250 kB` | Paste-friendly OTP UI |
| `/forbidden` | Dynamic (`ƒ`) | `1.85 kB` / `188 kB` | RBAC 403 error view |

---

## 3. Customer Dashboard Routes (`src/app/(dashboard)/`)

- **Primary Routes:** `/customer/dashboard` (`19 kB` / `365 kB`), `/customer/bookings`, `/customer/bookings/[ref]`, `/customer/tracking`, `/customer/addresses`, `/customer/favorites`, `/customer/payments`, `/customer/reviews`, `/customer/notifications`, `/customer/support`, `/customer/profile`.
- **Legacy Alias Routes (Redirects / Wrappers):** `/dashboard`, `/dashboard/bookings`, `/dashboard/bookings/[ref]`, `/dashboard/addresses`, `/dashboard/customer/favourites`, `/dashboard/notifications`, `/dashboard/payments`, `/dashboard/profile`, `/dashboard/reviews`, `/dashboard/support`.

---

## 4. Provider / Technician Routes (`src/app/(technician)/`)

- **Provider Routes (`/provider/*`):** `dashboard` (`16.5 kB` / `361 kB`), `requests`, `assigned`, `active`, `completed`, `jobs/[id]`, `schedule`, `availability`, `areas`, `services`, `pricing`, `earnings`, `reviews`, `verification`, `notifications`, `settings`.
- **Technician Legacy Routes (`/technician/*`):** `""`, `requests`, `today`, `upcoming`, `completed`, `jobs/[id]`, `schedule`, `earnings`, `feedback`, `documents`, `profile`.

---

## 5. Admin Operations Routes (`src/app/(admin)/`)

- **Admin Routes (`/admin/*`):** `""`, `dashboard` (`14.5 kB` / `354 kB`), `bookings`, `dispatch`, `customers`, `technicians`, `providers/applications`, `verification`, `categories`, `services`, `areas`, `payments`, `commissions`, `reviews`, `complaints`, `support`, `enquiries`, `content`, `notifications`, `settings`, `security`, `audit-log`.

---

## 6. Backend API & Utility Routes

- **Auth APIs (`/api/auth/*`):** `login`, `logout`, `me`, `register/customer`, `forgot-password`, `reset-password`, `verify-email`, `google`, `google/callback`.
- **Account & Marketplace APIs:** `/api/account/profile`, `/api/account/password`, `/api/favourites`, `/api/enquiries`, `/api/enquiries/[id]`, `/api/provider/register`, `/api/provider/application`.
- **Admin APIs (`/api/admin/*`):** `enquiries`, `invitations`, `invitations/accept`, `mfa`, `providers/applications`, `providers/applications/[id]/review`.
- **System / SEO / Dev:** `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/icon.svg`, `/dev/ui`, `error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx`.

---

## 7. Unused / Duplicate Component Audit (42 Files Detected)

These files currently have **0 active references** across `src/` (kept untouched during Phase 01; candidates for consolidation or removal in a future cleanup phase):

- **Legacy Homepage (`src/components/home/` — 11 files):** `benefits-section.tsx`, `customer-experience-section.tsx`, `faq-section.tsx`, `featured-services-section.tsx`, `final-cta-section.tsx`, `how-it-works-section.tsx`, `platform-overview-section.tsx`, `popular-services-section.tsx`, `role-selection-section.tsx`, `sylhet-section.tsx`, `why-nearfix-section.tsx`.
- **Unmounted Landing Sections (`src/components/landing/` — 12 files):** `AccountTypeSection.tsx`, `FAQSection.tsx`, `FinalCTA.tsx`, `HeroImageGallery.tsx`, `JoinNearFix.tsx`, `ServiceCategories.tsx`, `ServiceGallery.tsx`, `ServiceGuideSection.tsx`, `ServicesByRoom.tsx`, `SylhetCoverage.tsx`, `WelcomeFeatureShowcase.tsx`, `WhyNearFix.tsx`.
- **Orphaned Customer Home (`src/components/dashboard/customer-home/` — 3 files):** `customer-active-tracker.tsx`, `customer-category-grid.tsx`, `customer-hero-banner.tsx` *(references non-existent `/images/dashboard/customer-hero-3d-v2.png`)*.
- **Superseded Auth Forms (`src/components/auth/` — 7 files):** `admin-login-form.tsx`, `forgot-password-form.tsx`, `login-form.tsx`, `provider-login-form.tsx`, `register-form.tsx`, `reset-password-form.tsx`, `technician-onboarding-form.tsx`.
- **Superseded Booking Steps (`src/components/booking/` — 7 files):** `booking-summary-card.tsx`, `step-contact-address.tsx`, `step-payment-preference.tsx`, `step-problem-photos.tsx`, `step-schedule.tsx`, `step-service-package.tsx`, `step-summary.tsx`.
- **Utilities / Prepared Modules (2 files):** `src/components/shared/localized-status.tsx`, `src/components/three/scene-boundary.tsx` *(intentionally prepared in Phase 5.1A for upcoming 3D Living Room phase)*.
