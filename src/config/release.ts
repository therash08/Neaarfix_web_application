/**
 * Centralized NearFix Release & Deployment Tracking Configuration.
 * Future phases append new entries to the top of RELEASE_HISTORY while preserving
 * all previous phases.
 */

export interface ReleaseEntry {
  version: string;
  phase: string;
  releaseName: string;
  releaseNameBn: string;
  status: string;
  statusBn: string;
  summary: string;
  summaryBn: string;
  highlights: Array<{ en: string; bn: string }>;
}

import { getCatalogStats } from "@/data/mock-services";

const LIVE_CATALOG_STATS = getCatalogStats();

export const CURRENT_RELEASE = {
  project: "NearFix",
  version: "2.4.0",
  phase: "R04",
  releaseName: "Modern Colourful Animated Marketplace",
  releaseNameBn: "আধুনিক রঙিন ও অ্যানিমেটেড মার্কেটপ্লেস",
  status: "3.5s Brand Splash, Colourful Palette & GSAP Animations Live",
  statusBn: "৩.৫ সেকেন্ড স্প্ল্যাশ, রঙিন প্যালেট ও GSAP অ্যানিমেশন সক্রিয়",
} as const;

export const RELEASE_HISTORY: readonly ReleaseEntry[] = [
  {
    version: CURRENT_RELEASE.version,
    phase: CURRENT_RELEASE.phase,
    releaseName: CURRENT_RELEASE.releaseName,
    releaseNameBn: CURRENT_RELEASE.releaseNameBn,
    status: CURRENT_RELEASE.status,
    statusBn: CURRENT_RELEASE.statusBn,
    summary:
      "Upgraded NearFix into a modern, warm, colourful, and smoothly animated home service marketplace. Introduced a 3.5-second session-scoped brand splash with subtle blue radial glow, splash-coordinated welcome hero entrance ('Your Home. Our Expertise.' / 'আপনার ঘর। আমাদের দক্ষতা।'), stronger Sky/Emerald/Amber/Lavender/Coral semantic accents across categories, service cards, auth portals, and dashboards, compact genuine-photo service cards (120px mobile / 152px desktop), a GSAP ScrollTrigger 3-step How It Works timeline, and vibrant role-based 'Get Started with NearFix' account entry cards.",
    summaryBn:
      "NearFix-কে আধুনিক, উষ্ণ, রঙিন ও মসৃণ অ্যানিমেটেড হোম সার্ভিস মার্কেটপ্লেসে উন্নীত করা হয়েছে। যুক্ত হয়েছে ৩.৫ সেকেন্ডের সেশন-ভিত্তিক ব্র্যান্ড স্প্ল্যাশ ও নীল গ্লো, স্প্ল্যাশ-সমন্বিত হিরো অ্যানিমেশন ('আপনার ঘর। আমাদের দক্ষতা।'), স্কাই/এমেরাল্ড/অ্যাম্বার/ল্যাভেন্ডার/কোরাল রঙিন অ্যাকসেন্ট, ছোট বাস্তব ছবিসহ আধুনিক সার্ভিস কার্ড (মোবাইলে ১২০px / ডেস্কটপে ১৫২px), GSAP ScrollTrigger ভিত্তিক ৩-ধাপের কাজের প্রক্রিয়া এবং রঙিন রোল-ভিত্তিক অ্যাকাউন্ট কার্ড।",
    highlights: [
      {
        en: "3.5-second first-visit session-only animated NearFix brand splash (0–600ms scale/fade in, 600–2800ms breathing blue glow, 2800–3500ms smooth crossfade) with reduced-motion bypass.",
        bn: "প্রথমবার হোমপেজ প্রবেশে ৩.৫ সেকেন্ডের অ্যানিমেটেড NearFix ব্র্যান্ড স্প্ল্যাশ (মৃদু নীল গ্লোসহ) এবং reduced-motion সমর্থন।",
      },
      {
        en: "Splash-coordinated animated two-column welcome hero ('Your Home. Our Expertise.' / 'আপনার ঘর। আমাদের দক্ষতা।'), modern colourful search suggestions, and staggered 4-card feature showcase.",
        bn: "স্প্ল্যাশ-সমন্বিত অ্যানিমেটেড দুই-কলাম হিরো ('আপনার ঘর। আমাদের দক্ষতা।'), রঙিন সার্চ সাজেশন এবং ৪টি বাস্তব ছবির ফিচার কার্ড।",
      },
      {
        en: "Vibrant warm colour system (#F7F3EA canvas, #123B67 navy, #2D6CDF blue, Sky, Emerald, Amber, Lavender, Coral) applied across all 8 Browse Services categories, compact service cards, global UI controls, and dashboards.",
        bn: "ওয়ার্ম আইভরি পটভূমির সাথে নেভি, রয়্যাল ব্লু, স্কাই, এমেরাল্ড, অ্যাম্বার, ল্যাভেন্ডার ও কোরাল রঙের আধুনিক সমন্বয়।",
      },
      {
        en: "GSAP ScrollTrigger 3-step How It Works workflow (horizontal desktop progress rail & vertical mobile timeline) and gradient-tinted Customer, Provider, and Admin entry cards with Magic UI border accents.",
        bn: "GSAP ScrollTrigger ভিত্তিক ৩-ধাপের 'কীভাবে কাজ করে' টাইমলাইন এবং গ্রেডিয়েন্ট-টিন্টেড গ্রাহক, সেবাদাতা ও অ্যাডমিন অ্যাকাউন্ট কার্ড।",
      },
    ],
  },
  {
    version: "2.3.0",
    phase: "R03.1",
    releaseName: "Welcome Experience and Role-Based Entry",
    releaseNameBn: "স্বাগতম অভিজ্ঞতা ও রোল-ভিত্তিক প্রবেশ",
    status: "Animated Brand Splash & 3-Role Welcome Entry Live",
    statusBn: "অ্যানিমেটেড ব্র্যান্ড স্প্ল্যাশ ও ৩-রোল স্বাগতম প্রবেশ সক্রিয়",
    summary:
      "Introduced a 1-second session-scoped warm ivory NearFix brand splash screen, updated the house-and-technician favicon and unified BrandLogo across all public and dashboard portals, added a compact 4-photo service feature showcase, and placed three consistent role-based entry cards (Customer, Service Provider, and Admin) directly on the welcome page with strict server-side portal enforcement and recovery links.",
    summaryBn:
      "NearFix-এ ১-সেকেন্ডের সেশন-ভিত্তিক ওয়ার্ম আইভরি ব্র্যান্ড স্প্ল্যাশ স্ক্রিন, ঘর ও টেকনিশিয়ান প্রতীকসহ নতুন ফেভিকন ও সমন্বিত BrandLogo, ৪টি বাস্তব ফটোগ্রাফির কমপ্যাক্ট সার্ভিস ফিচার শোকেস এবং স্বাগতম পেজে তিনটি রোল-ভিত্তিক প্রবেশ কার্ড (গ্রাহক, সেবাদাতা ও অ্যাডমিন) যুক্ত করা হয়েছে—সার্ভার-ভিত্তিক রোল যাচাইকরণ ও রিকভারি লিংকসহ।",
    highlights: [
      {
        en: "Updated house-and-technician favicon (/icon.svg) and unified BrandLogo with tagline ('SMART HOME REPAIR & MAINTENANCE') across Splash, Navbar, Footer, Auth, Customer, Provider, and Admin dashboards.",
        bn: "ঘর ও টেকনিশিয়ান প্রতীকসহ নতুন ফেভিকন (/icon.svg) এবং সব পাবলিক ও ড্যাশবোর্ড পোর্টালে ট্যাগলাইনসহ সমন্বিত BrandLogo।",
      },
      {
        en: "1-second session-only warm ivory (#F7F3EA) logo splash on first homepage visit—respects prefers-reduced-motion and never blocks direct auth or deep links.",
        bn: "প্রথমবার হোমপেজ প্রবেশে ১-সেকেন্ডের ওয়ার্ম আইভরি (#F7F3EA) লোগো স্প্ল্যাশ—যা reduced-motion সম্মান করে এবং ডিপ লিংক বাধাগ্রস্ত করে না।",
      },
      {
        en: "Compact 4-card welcome feature showcase with genuine licensed photography (AC, Electrical & Fan, Plumbing & Bathroom, Home Cleaning) and verified capability shortcuts.",
        bn: "এসি, বৈদ্যুতিক ও ফ্যান, প্লাম্বিং ও বাথরুম এবং হোম ক্লিনিংয়ের বাস্তব ছবিসহ ৪-কার্ডের কমপ্যাক্ট সার্ভিস শোকেস।",
      },
      {
        en: "Three role-based account cards (Customer, Service Provider, Admin with invitation-only creation) plus server-side portal mismatch rejection and recovery links.",
        bn: "গ্রাহক, সেবাদাতা ও অ্যাডমিন (আমন্ত্রণ-ভিত্তিক) তিনটি অ্যাকাউন্ট কার্ড এবং সার্ভার-ভিত্তিক রোল যাচাইকরণ ও রিকভারি লিংক।",
      },
    ],
  },
  {
    version: "2.2.0",
    phase: "R03",
    releaseName: "Simple and Elegant Landing Page",
    releaseNameBn: "সহজ ও সুন্দর হোমপেজ",
    status: "Warm Minimal 6-Section Homepage Live",
    statusBn: "সহজ ও সুন্দর ৬-সেকশনের হোমপেজ সক্রিয়",
    summary:
      "Redesigned the NearFix public homepage into a calm, warm, 6-section landing page featuring an editorial two-column hero with a single genuine technician photograph, integrated multilingual service search, minimal 8-category Lucide icon navigation, 6 compact featured service cards with smaller photography (120px mobile / 152px desktop), a 3-step How It Works guide, factual Why NearFix highlights, and role-aware Customer & Provider account entry.",
    summaryBn:
      "NearFix পাবলিক হোমপেজটিকে সহজ, শান্ত ও সুন্দর ৬-সেকশনের লেআউটে পুনর্গঠন করা হয়েছে—যাতে রয়েছে বাস্তব টেকনিশিয়ান ফটোগ্রাফিসহ দুই-কলামের এডিটোরিয়াল হিরো, বাংলা/ইংরেজি/বাংলিশ স্মার্ট সার্চ, ৮টি মূল বিভাগের মিনিমাল আইকন নেভিগেশন, ছোট বাস্তব ছবিসহ ৬টি নির্বাচিত সার্ভিস কার্ড (মোবাইলে ১২০px ও ডেস্কটপে ১৫২px), ৩-ধাপের কীভাবে কাজ করে অংশ, বাস্তবভিত্তিক কেন নিয়ারফিক্স এবং রোল-সচেতন গ্রাহক ও সেবাদাতা প্রবেশ কার্ড।",
    highlights: [
      {
        en: "Warm two-column editorial Hero ('Home services, made simple.' / 'ঘরের কাজ এখন আরও সহজ।') paired with one genuine Unsplash technician photograph without collages or floating overlays.",
        bn: "দুই-কলামের এডিটোরিয়াল হিরো ('Home services, made simple.' / 'ঘরের কাজ এখন আরও সহজ।') এবং কোনো ফ্লোটিং ওভারলে ছাড়াই একটি বাস্তব টেকনিশিয়ান ফটোগ্রাফি।",
      },
      {
        en: "Integrated compact Hero ServiceSearch supporting English, Bengali, and Banglish problem queries with 5 single-language suggestions and keyboard navigation.",
        bn: "ইংরেজি, বাংলা ও বাংলিশ সমস্যাভিত্তিক সার্চ ও ৫টি একক-ভাষা সাজেশনসহ কমপ্যাক্ট হিরো সার্চ বার।",
      },
      {
        en: "Minimal 8-category Browse Services row using Lucide line icons and 6 compact Featured Service cards (3 per desktop row, 2 per mobile row) using 8 distinct licensed photographs across the homepage.",
        bn: "Lucide লাইন আইকনে ৮টি মূল বিভাগ এবং ৮টি আলাদা লাইসেন্সকৃত বাস্তব ছবিসহ ৬টি কমপ্যাক্ট নির্বাচিত সার্ভিস কার্ড (ডেস্কটপে ৩ কলাম, মোবাইলে ২ কলাম)।",
      },
      {
        en: "Streamlined 3-step How It Works section (removed GSAP overhead from homepage), factual 4-point Why NearFix section, and role-aware Get Started Customer/Provider cards.",
        bn: "সহজ ৩-ধাপের 'কীভাবে কাজ করে' অংশ, বাস্তবভিত্তিক ৪-পয়েন্ট 'কেন নিয়ারফিক্স' এবং লগইন অবস্থা অনুযায়ী রোল-সচেতন 'শুরু করুন' কার্ড।",
      },
      {
        en: "Subtle reduced-motion-safe entrance transitions and full Light/Dark/System theme and English/Bengali support verified across 10 viewports (320px–1920px).",
        bn: "পরিমিত ও reduced-motion-সমর্থিত অ্যানিমেশন এবং ১০টি ভিউপোর্টে (৩২০px–১৯২০px) লাইট/ডার্ক/সিস্টেম থিম ও ইংরেজি/বাংলা যাচাইকৃত।",
      },
    ],
  },
  {
    version: "2.1.0",
    phase: "R02",
    releaseName: "Minimal Navigation and Language System",
    releaseNameBn: "সহজ নেভিগেশন ও ভাষা নির্বাচন",
    status: "Compact Warm Navigation & Two-Language System Live",
    statusBn: "সহজ ওয়ার্ম নেভিগেশন ও দুই-ভাষা ব্যবস্থা সক্রিয়",
    summary:
      "Simplified the NearFix header, mobile drawer, footer, and language architecture into a calm, warm, single-language experience (English default or Bengali) with automatic legacy preference migration, searchable Sylhet location dropdown, compact theme selector, unified Login dropdown, and a minimal four-column warm footer.",
    summaryBn:
      "NearFix-এর নেভিগেশন বার, মোবাইল মেনু, ফুটার এবং ভাষা ব্যবস্থাকে আরও সহজ, পরিচ্ছন্ন ও একক-ভাষাভিত্তিক (ডিফল্ট ইংরেজি অথবা বাংলা) করা হয়েছে—যাতে রয়েছে পুরোনো ভাষা পছন্দের নিরাপদ মাইগ্রেশন, সার্চযোগ্য সিলেট এলাকা সিলেক্টর, কমপ্যাক্ট থিম কন্ট্রোল, একক লগইন ড্রপডাউন এবং মিনিমাল ওয়ার্ম ফুটার।",
    highlights: [
      {
        en: "Compact 64px warm navigation bar (#F8F4EC) with clean text links (Overview, Services, How It Works, About, Support & Contact) and subtle 2px active underlines.",
        bn: "সহজ ওয়ার্ম নেভিগেশন বার (#F8F4EC)—পরিচ্ছন্ন টেক্সট লিংক (হোম, সেবাসমূহ, কীভাবে কাজ করে, আমাদের সম্পর্কে, সহায়তা ও যোগাযোগ) এবং ২px অ্যাক্টিভ আন্ডারলাইন।",
      },
      {
        en: "Two-language segmented switcher (EN | বাংলা) with English default; removed simultaneous mixed-language display across cards, headings, prices, and navigation.",
        bn: "দুই-ভাষা সুইচার (EN | বাংলা) এবং ইংরেজি ডিফল্ট; সার্ভিস কার্ড, হেডিং, মূল্য ও নেভিগেশন থেকে একসাথে দুই ভাষা দেখানো সরানো হয়েছে।",
      },
      {
        en: "Safe automatic migration of legacy stored 'both' / 'mixed' language cookies and localStorage values to English without flashing or clearing unrelated state.",
        bn: "পুরোনো 'both' বা 'mixed' ভাষা পছন্দকে কোনো ফ্ল্যাশ বা ডেটা হারানো ছাড়াই স্বয়ংক্রিয়ভাবে ইংরেজিতে মাইগ্রেশন।",
      },
      {
        en: "Searchable compact Sylhet location dropdown with persistence across reloads, Lucide Light/Dark/System theme controls with warm dark tokens (#1D1D1B / #272725), unified Login dropdown, and role-aware Account menu.",
        bn: "রিলোডে স্থায়ী সার্চযোগ্য সিলেট লোকেশন ড্রপডাউন, ওয়ার্ম ডার্ক থিমসহ লাইট/ডার্ক/সিস্টেম কন্ট্রোল, একক লগইন ড্রপডাউন ও রোল-ভিত্তিক অ্যাকাউন্ট মেনু।",
      },
      {
        en: "Responsive mobile header & drawer without duplicate language controls, plus a minimal warm four-column footer (#F1EDE4) with discreet version tracking.",
        bn: "ডুপ্লিকেট ভাষা সুইচার ছাড়া রেসপন্সিভ মোবাইল নেভিগেশন এবং পরিচ্ছন্ন ৪-কলামের ওয়ার্ম ফুটার (#F1EDE4)।",
      },
    ],
  },
  {
    version: "2.0.0",
    phase: "R01",
    releaseName: "Warm Minimal UI Foundation",
    releaseNameBn: "ওয়ার্ম মিনিমাল UI ফাউন্ডেশন",
    status: "Warm Ivory Design System & Serif Typography Live",
    statusBn: "ওয়ার্ম আইভরি ডিজাইন সিস্টেম ও সেরিফ টাইপোগ্রাফি সক্রিয়",
    summary:
      "Initiated the NearFix visual simplification cycle with a calm warm-ivory colour system (#F7F3EA canvas, #FFFCF7 surfaces, #DED9CE borders, #244E87 restrained slate-blue primary), editorial serif headings (Lora + Noto Serif Bengali), clean readable body typography (DM Sans + Hind Siliguri), simplified flat buttons and cards, minimal 150–250ms transitions, and centered 1180px container rhythm — preserving 100% of existing backend, auth, catalog, search, and dashboard features.",
    summaryBn:
      "NearFix-এর নতুন ভিজ্যুয়াল সরলীকরণ চক্র শুরু করা হয়েছে—যাতে রয়েছে শান্ত ওয়ার্ম আইভরি রঙের সিস্টেম (#F7F3EA ব্যাকগ্রাউন্ড, #FFFCF7 সারফেস, #DED9CE বর্ডার ও #244E87 সংযত নীল প্রাইমারি), এডিটোরিয়াল সেরিফ হেডিং (Lora ও Noto Serif Bengali), পরিচ্ছন্ন বডি ফন্ট (DM Sans ও Hind Siliguri), সরলীকৃত বাটন ও কার্ড, পরিমিত ১৫০–২৫০ms ট্রানজিশন এবং ১১৮০px কন্টেইনার—পূর্বের সব ফিচার, অথেনটিকেশন, ক্যাটালগ ও ড্যাশবোর্ড সম্পূর্ণ অক্ষুণ্ণ রেখে।",
    highlights: [
      {
        en: "Centralized warm minimal palette (#F7F3EA canvas, #F1EDE4 secondary, #FFFCF7 cards/inputs, #F8F4EC nav, #DED9CE borders, #244E87 primary, #193E70 hover) with independently tuned warm charcoal dark mode.",
        bn: "কেন্দ্রীয় ওয়ার্ম মিনিমাল কালার টোকেন (#F7F3EA ক্যানভাস, #F1EDE4 সেকেন্ডারি, #FFFCF7 কার্ড/ইনপুট, #F8F4EC নেভ, #DED9CE বর্ডার, #244E87 প্রাইমারি) এবং সামঞ্জস্যপূর্ণ ওয়ার্ম ডার্ক থিম।",
      },
      {
        en: "Locally bundled next/font/local typography: Lora & Noto Serif Bengali for regular/medium editorial headings, DM Sans & Hind Siliguri for crisp body readability.",
        bn: "লোকাল ফন্ট লোডিংয়ের মাধ্যমে Lora ও Noto Serif Bengali এডিটোরিয়াল হেডিং এবং DM Sans ও Hind Siliguri স্পষ্ট বডি টাইপোগ্রাফি।",
      },
      {
        en: "Simplified flat primary, secondary, and ghost buttons without gradients or glow shadows; refined ServiceCard, CategoryCard, and form controls with subtle 1px borders and 6–12px radii.",
        bn: "গ্রেডিয়েন্ট ও গ্লো ছাড়াই সরলীকৃত প্রাইমারি, সেকেন্ডারি ও গোস্ট বাটন এবং পরিচ্ছন্ন ১px বর্ডারসহ কার্ড ও ফর্ম কন্ট্রোল।",
      },
      {
        en: "Removed continuous decorative animations and reduced transitions to calm 150–250ms hover/opacity states while preserving prefers-reduced-motion and all Phase 01–05 functionality.",
        bn: "চলমান সাজসজ্জামূলক অ্যানিমেশন সরিয়ে শান্ত ১৫০–২৫০ms ট্রানজিশন যুক্ত করা হয়েছে এবং পূর্বের ধাপ ০১–০৫ এর সব কার্যকর ফিচার অক্ষুণ্ণ রাখা হয়েছে।",
      },
    ],
  },
  {
    version: "1.4.0",
    phase: "05",
    releaseName: "Complete Household Service Marketplace",
    releaseNameBn: "সম্পূর্ণ গৃহস্থালি সেবা মার্কেটপ্লেস",
    status: `${LIVE_CATALOG_STATS.totalCategories} Categories · ${LIVE_CATALOG_STATS.totalCanonicalServices} Services Live`,
    statusBn: `${LIVE_CATALOG_STATS.totalCategories}টি বিভাগ ও ${LIVE_CATALOG_STATS.totalCanonicalServices}টি সেবা সক্রিয়`,
    summary:
      `Expanded NearFix into a comprehensive Sylhet household service marketplace spanning ${LIVE_CATALOG_STATS.totalCategories} major categories, ${LIVE_CATALOG_STATS.totalSubcategories} subcategories, ${LIVE_CATALOG_STATS.totalCanonicalServices} canonical services, ${LIVE_CATALOG_STATS.totalVariants} selectable variants, and ${LIVE_CATALOG_STATS.totalRooms} room spaces — backed by ${LIVE_CATALOG_STATS.totalImageAssets} verified Unsplash photographs, ranked Bengali/Banglish search, Problem-Based Service Finder, persisted Favourites & Custom Enquiries, and 30-category provider onboarding.`,
    summaryBn:
      `NearFix-কে সিলেটের একটি পূর্ণাঙ্গ গৃহস্থালি সেবা মার্কেটপ্লেসে রূপান্তর করা হয়েছে—যাতে রয়েছে ${LIVE_CATALOG_STATS.totalCategories}টি প্রধান বিভাগ, ${LIVE_CATALOG_STATS.totalSubcategories}টি উপ-বিভাগ, ${LIVE_CATALOG_STATS.totalCanonicalServices}টি মূল সেবা, ${LIVE_CATALOG_STATS.totalVariants}টি সেবার ধরন, ${LIVE_CATALOG_STATS.totalRooms}টি রুম-ভিত্তিক ব্রাউজার, ${LIVE_CATALOG_STATS.totalImageAssets}টি যাচাইকৃত বাস্তব ফটোগ্রাফি, বাংলা ও বাংলিশ সমস্যাভিত্তিক সার্চ, পছন্দের তালিকা এবং কাস্টম সেবার অনুরোধ ব্যবস্থা।`,
    highlights: [
      {
        en: `Additive Phase 05 catalog schema (0002_phase05_marketplace.sql) & idempotent seed covering ${LIVE_CATALOG_STATS.totalCategories} categories, ${LIVE_CATALOG_STATS.totalSubcategories} subcategories, ${LIVE_CATALOG_STATS.totalCanonicalServices} canonical services, and ${LIVE_CATALOG_STATS.totalVariants} variants without breaking existing slugs or starter estimates.`,
        bn: `${LIVE_CATALOG_STATS.totalCategories}টি বিভাগ, ${LIVE_CATALOG_STATS.totalSubcategories}টি উপ-বিভাগ, ${LIVE_CATALOG_STATS.totalCanonicalServices}টি মূল সেবা ও ${LIVE_CATALOG_STATS.totalVariants}টি ধরনসহ রিভার্সিবল ডাটাবেস মাইগ্রেশন ও আইডেমপোটেন্ট সিড।`,
      },
      {
        en: `Verified local real photography library expanded to ${LIVE_CATALOG_STATS.totalImageAssets} Unsplash-licensed photographs with bilingual alt texts and branded error fallbacks.`,
        bn: `বাংলা ও ইংরেজি অল্ট টেক্সটসহ ${LIVE_CATALOG_STATS.totalImageAssets}টি যাচাইকৃত ও লাইসেন্সকৃত বাস্তব ফটোগ্রাফি এবং নিরাপদ ফলব্যাক।`,
      },
      {
        en: "Upgraded /services marketplace, 30 dynamic /services/category/[slug] pages, 65/35 /services/[slug] detail pages with variants, and interactive 11-room /services/rooms browser.",
        bn: "আধুনিক /services মার্কেটপ্লেস, ৩০টি ডায়নামিক ক্যাটাগরি পেজ, সেবার ধরনসহ বিস্তারিত পেজ এবং ১১টি রুমের ইন্টারঅ্যাক্টিভ /services/rooms ব্রাউজার।",
      },
      {
        en: "Ranked multilingual English/Bengali/Banglish search, deterministic Problem-Based Service Finder, URL-synced filters/sorting, Grid/List toggle, and Load-More pagination.",
        bn: "র‍্যাংকড ইংরেজি/বাংলা/বাংলিশ সার্চ, সমস্যাভিত্তিক সেবা অনুসন্ধান, URL-সিংক ফিল্টার/সর্টিং এবং পেজিনেশন।",
      },
      {
        en: "Account-scoped Favourites (/api/favourites), persisted Custom Service Enquiries (/api/enquiries & /admin/enquiries), Recently Viewed strip, sitemap.xml, and 30-category Provider Onboarding.",
        bn: "অ্যাকাউন্ট-ভিত্তিক পছন্দের সেবা, রেফারেন্স আইডিসহ কাস্টম সেবার অনুরোধ, সম্প্রতি দেখা তালিকা, সাইটম্যাপ এবং ৩০টি বিভাগে সেবাদাতা আবেদন।",
      },
    ],
  },
  {
    version: "1.3.0",
    phase: "04",
    releaseName: "Professional Authentication and Role Management",
    releaseNameBn: "নিরাপদ লগইন ও অ্যাকাউন্ট ব্যবস্থাপনা",
    status: "Database-Backed Authentication & RBAC Ready",
    statusBn: "ডাটাবেস-ভিত্তিক নিরাপদ লগইন ও রোল ব্যবস্থাপনা যুক্ত",
    summary:
      "Implemented a unified, database-backed authentication, session management, and server-enforced Role-Based Access Control (RBAC) architecture for Customers, Service Providers, and Administrators with 6-step provider onboarding, admin invitation workflow, TOTP MFA enrollment, and bilingual role-selection UI.",
    summaryBn:
      "গ্রাহক, সেবাদাতা এবং প্রশাসকদের জন্য ডাটাবেস-ভিত্তিক নিরাপদ লগইন, HttpOnly সেশন, সার্ভার-ভিত্তিক রোল অনুমতি (RBAC), ৬-ধাপের সেবাদাতা আবেদন, আমন্ত্রণ-ভিত্তিক অ্যাডমিন অ্যাকাউন্ট, TOTP MFA এবং দ্বিভাষিক অ্যাকাউন্ট ব্যবস্থাপনা যুক্ত করা হয়েছে।",
    highlights: [
      {
        en: "Shared PostgreSQL-ready authentication schema with additive/reversible migrations, scrypt password hashing, and HttpOnly session cookies.",
        bn: "PostgreSQL-উপযোগী ডাটাবেস স্কিমা, রিভার্সিবল মাইগ্রেশন, scrypt পাসওয়ার্ড হ্যাশিং ও নিরাপদ HttpOnly সেশন কুকি।",
      },
      {
        en: "Animated 3-role selection pages (/login and /register) with dedicated Customer, Service Provider, and Administrator login flows.",
        bn: "গ্রাহক, সেবাদাতা ও প্রশাসকদের জন্য অ্যানিমেটেড রোল সিলেকশন পেজ (/login ও /register) এবং পৃথক লগইন অভিজ্ঞতা।",
      },
      {
        en: "6-step Provider Onboarding wizard (/register/provider) with server-side draft saving, live /provider/application-status tracking, and Admin approval/rejection/suspension controls (/admin/providers/applications).",
        bn: "৬-ধাপের সেবাদাতা আবেদন প্রক্রিয়া (/register/provider), লাইভ আবেদনের অবস্থা (/provider/application-status) এবং অ্যাডমিন অনুমোদন প্যানেল।",
      },
      {
        en: "Invitation-only Administrator creation (/admin/accept-invitation), owner CLI bootstrap, TOTP multi-factor authentication (/admin/security), email verification, and password recovery.",
        bn: "আমন্ত্রণ-ভিত্তিক অ্যাডমিন অ্যাকাউন্ট, নিরাপদ CLI বুটস্ট্র্যাপ, TOTP MFA, ইমেইল যাচাইকরণ এবং পাসওয়ার্ড পুনরুদ্ধার ব্যবস্থা।",
      },
      {
        en: "Role-aware AccountDropdown in Navbar, authenticated profile & password updates, and server-side route/API authorization guards.",
        bn: "নেভবারে রোল-ভিত্তিক অ্যাকাউন্ট মেনু, প্রোফাইল ও পাসওয়ার্ড আপডেট এবং সার্ভার-ভিত্তিক রুট ও API নিরাপত্তা।",
      },
    ],
  },
  {
    version: "1.2.0",
    phase: "03",
    releaseName: "Premium Animated Landing Page",
    releaseNameBn: "আধুনিক অ্যানিমেটেড ল্যান্ডিং পেজ",
    status: "Premium Animated Landing Page Live",
    statusBn: "আধুনিক অ্যানিমেটেড ল্যান্ডিং পেজ সক্রিয়",
    summary:
      "Transformed the public NearFix homepage into a colourful, interactive, photography-led home service marketplace landing page with verified Unsplash photography, asymmetric editorial hero, multilingual smart search, room-based service discovery, GSAP ScrollTrigger How It Works timeline, Sylhet neighborhood discovery, account entry cards, and animated bilingual FAQ.",
    summaryBn:
      "NearFix হোমপেজটিকে বাস্তব ফটোগ্রাফি, আকর্ষণীয় ক্যাটাগরি রঙ, বহুভাষিক স্মার্ট সার্চ, ঘরভিত্তিক সার্ভিস ডিসকভারি, GSAP ScrollTrigger টাইমলাইন, সিলেট এলাকা নির্বাচন, গ্রাহক ও সেবাদাতা পোর্টাল কার্ড এবং অ্যানিমেটেড দ্বিভাষিক FAQ-সহ আধুনিক ল্যান্ডিং পেজে উন্নীত করা হয়েছে।",
    highlights: [
      {
        en: "Redesigned 52/48 editorial bilingual Hero with real human photography gallery, smart multilingual search, and smooth Motion entrance.",
        bn: "বাস্তব টেকনিশিয়ান ফটোগ্রাফি, বহুভাষিক স্মার্ট সার্চ এবং মসৃণ Motion অ্যানিমেশনসহ ৫২/৪৮ এডিটোরিয়াল হিরো সেকশন।",
      },
      {
        en: "23 verified, locally stored Unsplash-licensed real photographs with centralized attribution registry and responsive next/image optimization.",
        bn: "২৩টি যাচাইকৃত ও লোকালি সংরক্ষিত বাস্তব ফটোগ্রাফি, কেন্দ্রীয় অ্যাট্রিবিউশন রেজিস্ট্রি এবং রেসপন্সিভ next/image অপটিমাইজেশন।",
      },
      {
        en: "Controlled category-specific colour accents across all 8 existing service categories and Featured Services showcase.",
        bn: "বিদ্যমান ৮টি সার্ভিস ক্যাটাগরি ও নির্বাচিত সেবাসমূহে পরিমিত ও আকর্ষণীয় ক্যাটাগরি-ভিত্তিক রঙের ব্যবহার।",
      },
      {
        en: "Bento-style Every Room, Every Solution discovery mapping Kitchen, Bathroom, Living Room, Bedroom, Balcony, and Entire Home to real catalog services.",
        bn: "রান্নাঘর, বাথরুম, বসার ঘর, শোবার ঘর, বারান্দা ও সম্পূর্ণ বাসার জন্য বেন্টো-স্টাইল রুমভিত্তিক সার্ভিস ডিসকভারি।",
      },
      {
        en: "GSAP ScrollTrigger How NearFix Works timeline, Why Choose NearFix with restrained animated border, real Service Gallery, searchable Sylhet coverage, Customer/Provider entry cards, and 8-item accessible FAQ.",
        bn: "GSAP ScrollTrigger 'যেভাবে কাজ করে' টাইমলাইন, রিয়েল সার্ভিস গ্যালারি, সিলেটের এলাকা অনুসন্ধান, গ্রাহক ও সেবাদাতা পোর্টাল কার্ড এবং ৮টি প্রশ্নের অ্যাক্সেসিবল FAQ।",
      },
    ],
  },
  {
    version: "1.1.0",
    phase: "02",
    releaseName: "Advanced Bilingual Language System",
    releaseNameBn: "উন্নত দ্বিভাষিক ভাষা ব্যবস্থা",
    status: "Three-Mode Bilingual System Live",
    statusBn: "তিন-মোড দ্বিভাষিক ভাষা ব্যবস্থা সক্রিয়",
    summary:
      "Implemented a centralized, TypeScript-safe Bengali and English internationalization system across NearFix with three display modes (English + বাংলা default, English only, বাংলা only), persistent cookie/localStorage preferences, canonical service terminology, Bengali & Banglish search, localized BDT/date formatting, and automated i18n quality checks.",
    summaryBn:
      "NearFix-জুড়ে টাইপ-সেফ দ্বিভাষিক (বাংলা ও ইংরেজি) ভাষা ব্যবস্থা চালু করা হয়েছে—তিনটি ডিসপ্লে মোড (English + বাংলা ডিফল্ট, English, বাংলা), পারসিস্টেন্ট কুকি ও লোকালস্টোরেজ, একক সার্ভিস পরিভাষা, বাংলা ও বাংলিশ সার্চ, লোকালাইজড টাকা ও তারিখ ফরম্যাটিং এবং স্বয়ংক্রিয় অনুবাদ যাচাইকরণসহ।",
    highlights: [
      {
        en: "Three language display modes: English + বাংলা (default), English only, and বাংলা only — instant switching without refreshing or losing form input.",
        bn: "তিনটি ডিসপ্লে মোড: English + বাংলা (ডিফল্ট), English এবং বাংলা — পেজ রিলোড বা ফর্মের তথ্য হারানো ছাড়াই তাৎক্ষণিক পরিবর্তন।",
      },
      {
        en: "Persistent language preference stored via validated cookie and localStorage with pre-paint initialization to prevent hydration flash.",
        bn: "ভ্যালিডেটেড কুকি ও লোকালস্টোরেজে ভাষা পছন্দ সংরক্ষণ এবং পেইন্ট-পূর্ব স্ক্রিপ্টের মাধ্যমে ফ্ল্যাশ প্রতিরোধ।",
      },
      {
        en: "Premium accessible LanguageSwitcher dropdown with Lucide Languages icon, active checkmark, and dedicated mobile drawer control.",
        bn: "Lucide আইকন ও অ্যাক্টিভ চেকমার্কসহ নতুন অ্যাক্সেসিবল LanguageSwitcher এবং মোবাইল ড্রয়ারে ডেডিকেটেড ভাষা নির্বাচন কন্ট্রোল।",
      },
      {
        en: "Canonical bilingual service categories and upgraded service cards (e.g. AC Servicing & Repair / এসি সার্ভিসিং ও মেরামত) with shared numeric BDT pricing.",
        bn: "সব সেবার বিভাগে একক মানসম্মত অনুবাদ (যেমন: AC Servicing & Repair / এসি সার্ভিসিং ও মেরামত) ও উন্নত দ্বিভাষিক সার্ভিস কার্ড।",
      },
      {
        en: "Multilingual English, Bengali Unicode, and Banglish search (e.g. ac thanda hoy na, ফ্যান চলে না, pani mistiri, bathroom porishkar).",
        bn: "ইংরেজি, বাংলা ইউনিকোড ও বাংলিশ সার্চ সাপোর্ট (যেমন: ac thanda hoy na, ফ্যান চলে না, pani mistiri, বাথরুম পরিষ্কার)।",
      },
      {
        en: "Localized en-BD / bn-BD currency (৳1,200 / ৳১,২০০), Asia/Dhaka date/time helpers, Bengali digit normalization, translated dashboards, error/404 pages, and npm run i18n:check validator.",
        bn: "en-BD / bn-BD টাকা ও তারিখ ফরম্যাটিং, বাংলা সংখ্যা নরমালাইজেশন, অনুবাদিত ড্যাশবোর্ড, 404/এরর পেজ এবং npm run i18n:check অনুবাদ যাচাই স্ক্রিপ্ট।",
      },
    ],
  },
  {
    version: "1.0.1",
    phase: "01",
    releaseName: "Premium UI Foundation",
    releaseNameBn: "প্রিমিয়াম UI ফাউন্ডেশন ও ব্র্যান্ড আইডেন্টিটি",
    status: "Branding and Navigation Updated",
    statusBn: "ব্র্যান্ডিং ও নেভিগেশন হালনাগাদ করা হয়েছে",
    summary:
      "Established the NearFix Sylhet brand design system, Plus Jakarta Sans & Hind Siliguri bilingual typography, Motion-powered UI controls, redesigned sticky navbar with accessible mobile sheet, deep navy bilingual footer, and visible Vercel release tracking.",
    summaryBn:
      "NearFix সিলেটের নতুন ব্র্যান্ড ডিজাইন সিস্টেম, Plus Jakarta Sans ও Hind Siliguri দ্বিভাষিক টাইপোগ্রাফি, Motion অ্যানিমেটেড বাটন ও ইন্টারঅ্যাকশন, নতুন রেসপন্সিভ নেভিগেশন বার ও মোবাইল মেনু, নেভি-ব্লু ফুটার এবং Vercel ডিপ্লয়মেন্ট ট্র্যাকিং যুক্ত করা হয়েছে।",
    highlights: [
      {
        en: "NearFix official brand colour tokens (#123B67 Navy, #2D6CDF Blue, #5B9BFF, #8DB6FF, #F8FAFC canvas) with full Light & Dark theme support.",
        bn: "NearFix-এর মূল ব্র্যান্ড কালার সিস্টেম (#123B67 নেভি, #2D6CDF ব্লু, #5B9BFF, #8DB6FF ও #F8FAFC ব্যাকগ্রাউন্ড) এবং লাইট ও ডার্ক থিম সাপোর্ট।",
      },
      {
        en: "Locally bundled Plus Jakarta Sans (English) and Hind Siliguri (Bengali) typography with reusable BilingualText component.",
        bn: "লোকালি যুক্ত Plus Jakarta Sans (ইংরেজি) ও Hind Siliguri (বাংলা) ফন্ট এবং পুনর্ব্যবহারযোগ্য BilingualText কম্পোনেন্ট।",
      },
      {
        en: "Redesigned sticky bilingual Navbar (Sylhet location selector, language switcher, Login & Create Account) and keyboard-accessible mobile drawer.",
        bn: "নতুন স্টিকি দ্বিভাষিক নেভবার (সিলেট লোকেশন সিলেক্টর, ভাষা পরিবর্তন, লগইন ও অ্যাকাউন্ট খুলুন) এবং অ্যাক্সেসিবল মোবাইল ড্রয়ার।",
      },
      {
        en: "Motion for React & Lucide React micro-interactions respecting prefers-reduced-motion.",
        bn: "Motion for React এবং Lucide React ভিত্তিক স্মুথ মাইক্রো-অ্যানিমেশন (prefers-reduced-motion সমর্থিত)।",
      },
      {
        en: "Deep navy bilingual footer with quick links, popular Sylhet services, legal dialogs, and clickable /updates release tracker.",
        bn: "ডিপ নেভি দ্বিভাষিক ফুটার, জনপ্রিয় সার্ভিস লিংক, শর্তাবলি এবং ক্লিকেবল /updates রিলিজ ট্র্যাকার।",
      },
    ],
  },
];

export type DeploymentEnvironment = "production" | "preview" | "development";

export interface PublicDeploymentInfo {
  environment: DeploymentEnvironment;
  shortCommitSha: string | null;
  branch: string | null;
}

/**
 * Safely reads only non-sensitive Vercel system environment variables on the server.
 * Never fabricates a fake Git commit SHA or exposes private secrets.
 */
export function getServerDeploymentInfo(): PublicDeploymentInfo {
  const rawEnv = process.env.VERCEL_ENV;
  const environment: DeploymentEnvironment =
    rawEnv === "production" || rawEnv === "preview" || rawEnv === "development"
      ? rawEnv
      : "development";

  const rawSha = process.env.VERCEL_GIT_COMMIT_SHA?.trim();
  const shortCommitSha =
    rawSha && /^[a-f0-9]{7,40}$/i.test(rawSha) ? rawSha.slice(0, 7) : null;

  const rawBranch = process.env.VERCEL_GIT_COMMIT_REF?.trim();
  const branch = rawBranch && rawBranch.length <= 64 ? rawBranch : null;

  return {
    environment,
    shortCommitSha,
    branch,
  };
}

export interface PublicBuildInfo {
  version: string;
  phase: string;
  shortCommitSha: string;
}

/**
 * Safe client-readable public build metadata injected via next.config.ts env.
 * Exposes only version, phase, and a validated 7-char public commit SHA (or "local-dev").
 */
export function getPublicBuildInfo(): PublicBuildInfo {
  const raw = process.env.NEXT_PUBLIC_BUILD_SHA?.trim();
  const shortCommitSha =
    raw && /^[a-f0-9]{7,40}$/i.test(raw) ? raw.slice(0, 7) : "local-dev";

  return {
    version: CURRENT_RELEASE.version,
    phase: CURRENT_RELEASE.phase,
    shortCommitSha,
  };
}
