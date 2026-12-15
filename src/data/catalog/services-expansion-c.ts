import type { ServiceItem } from "@/types/domain";
import { buildCatalogService } from "./builder";

const LOCK_SAFETY_EN =
  "Authorized residential property services only. Proof of occupancy or property ownership is required before locksmith visits. NearFix never provides lock bypass instructions.";
const LOCK_SAFETY_BN =
  "কেবল বৈধ ও অনুমোদিত আবাসিক সেবার জন্য প্রযোজ্য। লকস্মিথ ভিজিটের আগে মালিকানা বা বসবাসের প্রমাণ প্রয়োজন। NearFix কখনো তালা ভাঙার নির্দেশনা দেয় না।";

const PRIVACY_SAFETY_EN =
  "Residential cameras, intercoms, smart devices, and home networks are configured strictly for authorized property/device owners while respecting household privacy.";
const PRIVACY_SAFETY_BN =
  "সিসিটিভি, স্মার্ট হোম, কম্পিউটার ও নেটওয়ার্ক সেবা কেবল মালিকের বৈধ অনুমোদন ও পারিবারিক গোপনীয়তা বজায় রেখে প্রদান করা হয়।";

const PEST_SAFETY_EN =
  "Pest management is delivered exclusively by appropriately qualified providers following safe residential application protocols. Do not mix household chemicals yourself.";
const PEST_SAFETY_BN =
  "পোকামাকড় দমন সেবা কেবল দক্ষ কর্মীদের মাধ্যমে নিরাপদ আবাসিক পদ্ধতিতে করা হয়। নিজে ক্ষতিকর রাসায়নিক মিশিয়ে ব্যবহার করবেন না।";

const DOMESTIC_POLICY_EN =
  "Personal household assistance services are subject to clear task scope, scheduling terms, and applicable provider onboarding checks. NearFix does not claim verification unless completed.";
const DOMESTIC_POLICY_BN =
  "গৃহস্থালি সহায়তা সেবা স্পষ্ট কাজের পরিধি, সময়সূচি ও নির্ধারিত যাচাই প্রক্রিয়ার অধীনে পরিচালিত হয়। যাচাই সম্পন্ন না হওয়া পর্যন্ত NearFix ভেরিফিকেশন দাবি করে না।";

/**
 * Categories 21–30 Expansion Services:
 * Lock & Home Security, CCTV & Smart Home, Computer & Networking,
 * Television & Electronics, Pest Control, Home Shifting, Gardening,
 * Laundry & Ironing, Domestic Help, Handyman & General Maintenance.
 */
export const EXPANSION_SERVICES_C: readonly ServiceItem[] = [
  // =========================================================================
  // 21 — LOCK & HOME SECURITY
  // =========================================================================
  buildCatalogService({
    id: "svc-lock-security-door",
    slug: "authorized-door-lock-smart-lock-security",
    category: "lock-home-security",
    secondaryCategories: ["door-window-glass"],
    subcategorySlug: "door-locks-authorized",
    rooms: ["entire-home", "bedroom", "garage"],
    title: "Authorized Door Lock, Smart Lock & Home Security Hardware",
    titleBn: "অনুমোদিত দরজার তালা, স্মার্ট লক ও নিরাপত্তা ফিটিংস",
    summary: "Authorized residential lock installation, replacement & maintenance, digital smart locks, handles, safety chains, viewers, and grill checks.",
    summaryBn: "বৈধ অনুমোদিত দরজার তালা স্থাপন ও বদল, ডিজিটাল স্মার্ট লক, হ্যান্ডেল, সেফটি চেইন, ডোর ভিউয়ার এবং গেট/গ্রিল নিরাপত্তা পরিদর্শন।",
    mediaKey: "catLockHomeSecurity",
    galleryKeys: ["svcSmartLock"],
    durationMinutes: 55,
    pricingUnit: "PER_UNIT",
    requiresQualification: true,
    safetyNoticeEn: LOCK_SAFETY_EN,
    safetyNoticeBn: LOCK_SAFETY_BN,
    searchAliases: ["door lock", "locksmith", "smart lock", "cabinet lock", "gate lock", "door handle", "door chain", "security grill", "door viewer", "তালা", "দরজার লক", "স্মার্ট লক", "লকস্মিথ"],
    included: [
      "Property authorization verification prior to restricted lock servicing",
      "Clean mortise, cylindrical, cabinet, or smart-lock alignment",
      "Smooth key, bolt, and latch cycle testing",
    ],
    includedBn: [
      "তালা সেবার আগে বসবাস বা মালিকানার বৈধ অনুমোদন যাচাই",
      "দরজা, ক্যাবিনেট বা স্মার্ট লকের নিখুঁত স্থাপন ও অ্যালাইনমেন্ট",
      "চাবি, বোল্ট ও ল্যাচ সঠিকভাবে কাজ করছে কি না পরীক্ষা",
    ],
    variants: [
      { slug: "door-lock-install-replace", name: "Door Lock Installation, Replacement & Maintenance", nameBn: "দরজার তালা স্থাপন, বদল ও রক্ষণাবেক্ষণ", description: "Fit or maintain main door, bedroom, and mortise locks.", descriptionBn: "মূল দরজা ও রুমের তালা লাগানো ও বদল।" },
      { slug: "authorized-locksmith-visit", name: "Authorized Residential Locksmith Visit", nameBn: "অনুমোদিত আবাসিক লকস্মিথ ভিজিট", description: "Scheduled assistance for stuck residential locks (ownership proof required).", descriptionBn: "আটকে যাওয়া তালা সমাধানে অনুমোদিত লকস্মিথ সহায়তা।" },
      { slug: "smart-lock-install", name: "Smart Lock Installation", nameBn: "ডিজিটাল স্মার্ট লক স্থাপন", description: "Install keypad, card, or biometric residential smart locks.", descriptionBn: "পিন, কার্ড বা ফিঙ্গারপ্রিন্ট স্মার্ট লক স্থাপন।" },
      { slug: "handle-chain-viewer-grill", name: "Cabinet/Gate Lock, Handle, Chain, Viewer & Grill Assessment", nameBn: "ক্যাবিনেট/গেট লক, হ্যান্ডেল, চেইন, ভিউয়ার ও গ্রিল পরীক্ষা", description: "Fit safety chains, peepholes, handles, or inspect security grills.", descriptionBn: "সেফটি চেইন, ডোর ভিউয়ার, হ্যান্ডেল ও সিকিউরিটি গ্রিল পরীক্ষা।" },
    ],
  }),

  // =========================================================================
  // 22 — CCTV & SMART HOME
  // =========================================================================
  buildCatalogService({
    id: "svc-cctv-smart-home",
    slug: "residential-cctv-intercom-smart-home-setup",
    category: "cctv-smart-home",
    secondaryCategories: ["electrical", "computer-networking"],
    subcategorySlug: "cctv-intercom",
    rooms: ["living-room", "staircase", "garage", "entire-home"],
    title: "Residential CCTV, Video Doorbell, Intercom & Smart Home",
    titleBn: "আবাসিক সিসিটিভি, ভিডিও ডোরবেল, ইন্টারকম ও স্মার্ট হোম",
    summary: "Authorized home CCTV installation & maintenance, video doorbells, intercoms, smart switches, smart lights, plugs, and motion sensors.",
    summaryBn: "বৈধ অনুমোদিত বাসার সিসিটিভি স্থাপন ও সার্ভিসিং, ভিডিও ডোরবেল, ইন্টারকম, স্মার্ট সুইচ, লাইট, প্লাগ ও মোশন সেন্সর সেটআপ।",
    mediaKey: "catCctvSmartHome",
    galleryKeys: ["svcCctvCamera"],
    durationMinutes: 90,
    pricingUnit: "CUSTOM_ASSESSMENT",
    requiresQualification: true,
    safetyNoticeEn: PRIVACY_SAFETY_EN,
    safetyNoticeBn: PRIVACY_SAFETY_BN,
    searchAliases: ["cctv", "security camera", "video doorbell", "smart light", "smart switch", "smart plug", "smart home", "home automation", "intercom", "motion sensor", "সিসিটিভি", "ক্যামেরা", "ইন্টারকম", "স্মার্ট হোম"],
    included: [
      "Owner-authorized camera placement avoiding neighbor privacy intrusion",
      "Clean cable routing, DVR/NVR or app setup, and playback check",
      "Smart switch, intercom, or motion sensor pairing verification",
    ],
    includedBn: [
      "মালিকের অনুমোদনে গোপনীয়তা রক্ষা করে ক্যামেরা স্থাপন",
      "পরিচ্ছন্ন ক্যাবল রাউটিং ও ডিভিআর/অ্যাপ কনফিগারেশন",
      "স্মার্ট সুইচ, ইন্টারকম ও মোশন সেন্সর পরীক্ষা",
    ],
    variants: [
      { slug: "cctv-install-maint", name: "Residential CCTV Installation & Maintenance", nameBn: "সিসিটিভি ক্যামেরা স্থাপন ও রক্ষণাবেক্ষণ", description: "Mount home cameras, inspect cables, and configure owner app view.", descriptionBn: "বাসার সিসিটিভি স্থাপন, ক্যাবল ও রেকর্ডিং সার্ভিসিং।" },
      { slug: "video-doorbell-intercom", name: "Video Doorbell & Residential Intercom Setup", nameBn: "ভিডিও ডোরবেল ও ইন্টারকম স্থাপন", description: "Install entry video chimes and apartment intercom handsets.", descriptionBn: "ভিডিও ডোরবেল ও ফ্ল্যাটের ইন্টারকম সেটআপ।" },
      { slug: "smart-switch-automation", name: "Smart Lights, Switches, Plugs, Motion Sensors & Automation", nameBn: "স্মার্ট লাইট, সুইচ, প্লাগ ও হোম অটোমেশন", description: "Upgrade rooms with Wi-Fi switches, sensors, and smart home consultation.", descriptionBn: "স্মার্ট সুইচ, লাইট, মোশন সেন্সর ও অটোমেশন পরামর্শ।" },
    ],
  }),

  // =========================================================================
  // 23 — COMPUTER & NETWORKING
  // =========================================================================
  buildCatalogService({
    id: "svc-pc-wifi-network",
    slug: "computer-laptop-wifi-networking-home-office",
    category: "computer-networking",
    subcategorySlug: "wifi-lan-mesh",
    rooms: ["bedroom", "living-room", "entire-home"],
    title: "Computer, Laptop, Wi-Fi Router, Mesh & Home Office Setup",
    titleBn: "কম্পিউটার, ল্যাপটপ, ওয়াই-ফাই রাউটার ও হোম অফিস সেটআপ",
    summary: "Owner-authorized desktop/laptop servicing & cleaning, OS setup, Wi-Fi routers, mesh & LAN cabling, printers, monitors, and backups.",
    summaryBn: "ডেস্কটপ ও ল্যাপটপ সার্ভিসিং ও ক্লিনিং, ওএস সেটআপ, ওয়াই-ফাই রাউটার, মেশ ও ল্যান ক্যাবল, প্রিন্টার, মনিটর ও ব্যাকআপ সহায়তা।",
    mediaKey: "catComputerNetworking",
    galleryKeys: ["svcWifiRouter"],
    durationMinutes: 60,
    pricingUnit: "PER_VISIT",
    safetyNoticeEn: PRIVACY_SAFETY_EN,
    safetyNoticeBn: PRIVACY_SAFETY_BN,
    featured: true,
    searchAliases: ["computer", "desktop", "laptop", "os setup", "windows", "printer", "wifi", "router", "mesh wifi", "wifi extender", "lan cable", "home office", "monitor", "data backup", "কম্পিউটার", "ল্যাপটপ", "ওয়াই-ফাই", "রাউটার", "প্রিন্টার"],
    included: [
      "Owner-present hardware diagnostics, dust cleaning, or software setup",
      "Wi-Fi signal placement check, router security, and LAN continuity test",
      "Printer, monitor, or local drive backup verification",
    ],
    includedBn: [
      "মালিকের উপস্থিতিতে কম্পিউটার হার্ডওয়্যার ও ধুলা পরিষ্কার",
      "ওয়াই-ফাই সিগন্যাল পরীক্ষা, রাউটার সিকিউরিটি ও ল্যান ক্যাবল টেস্ট",
      "প্রিন্টার, মনিটর ও নিরাপদ ডাটা ব্যাকআপ সেটআপ",
    ],
    variants: [
      { slug: "wifi-router-mesh-lan", name: "Wi-Fi Router, Extender, Mesh & LAN Cable Setup", nameBn: "ওয়াই-ফাই রাউটার, মেশ ও ল্যান ক্যাবল সেটআপ", description: "Fix weak room coverage with router placement, extenders, or LAN lines.", descriptionBn: "দুর্বল ওয়াই-ফাই সিগন্যাল সমাধানে রাউটার, মেশ ও ল্যান ক্যাবল।" },
      { slug: "desktop-laptop-os", name: "Desktop/Laptop Servicing, Cleaning & OS Setup", nameBn: "ডেস্কটপ/ল্যাপটপ সার্ভিসিং, ক্লিনিং ও ওএস সেটআপ", description: "Thermal dust cleaning, hardware check, and authorized OS installation.", descriptionBn: "ল্যাপটপ ও পিসির ফ্যান পরিষ্কার, সার্ভিসিং ও ওএস সেটআপ।" },
      { slug: "printer-office-backup", name: "Printer, Monitor, Home Office & Authorized Data Backup", nameBn: "প্রিন্টার, মনিটর, হোম অফিস ও ডাটা ব্যাকআপ", description: "Configure home printers, dual-monitor desks, and personal backups.", descriptionBn: "প্রিন্টার সংযোগ, মনিটর সেটআপ ও ব্যক্তিগত ডাটা ব্যাকআপ সহায়তা।" },
    ],
  }),

  // =========================================================================
  // 24 — TELEVISION & ELECTRONICS
  // =========================================================================
  buildCatalogService({
    id: "svc-tv-mount-electronics",
    slug: "led-smart-tv-mounting-diagnosis-home-theater",
    category: "tv-electronics",
    secondaryCategories: ["handyman"],
    subcategorySlug: "tv-mount-install",
    rooms: ["living-room", "bedroom"],
    title: "LED & Smart TV Wall Mounting, Servicing & Home Theater",
    titleBn: "এলইডি ও স্মার্ট টিভি ওয়াল মাউন্ট, সার্ভিসিং ও হোম থিয়েটার",
    summary: "Spirit-level TV wall mounting & removal, LED/Smart TV display & sound diagnosis, soundbars, speakers, projectors, and set-top boxes.",
    summaryBn: "এলইডি ও স্মার্ট টিভি দেয়ালে স্থাপন ও খোলা, ডিসপ্লে ও সাউন্ড ডায়াগনসিস, সাউন্ডবার, স্পিকার, প্রজেক্টর ও সেট-টপ বক্স সেটআপ।",
    mediaKey: "catTvElectronics",
    galleryKeys: ["svcHomeTheater"],
    durationMinutes: 60,
    pricingUnit: "PER_UNIT",
    searchAliases: ["tv", "led tv", "smart tv", "tv wall mount", "tv install", "tv removal", "tv display", "tv sound", "home theater", "soundbar", "speaker", "projector", "set-top box", "টিভি", "স্মার্ট টিভি", "ওয়াল মাউন্ট", "প্রজেক্টর"],
    included: [
      "Wall-type anchor verification and spirit-level TV bracket mounting",
      "HDMI, optical, Wi-Fi, and set-top box connection testing",
      "Display backlight, sound, or remote fault assessment",
    ],
    includedBn: [
      "দেয়ালের ধরন অনুযায়ী মজবুত অ্যাঙ্কর ও লেভেল টিভি মাউন্টিং",
      "HDMI, সাউন্ডবার, ওয়াই-ফাই ও সেট-টপ বক্স সংযোগ পরীক্ষা",
      "টিভি ডিসপ্লে, ব্যাকলাইট, সাউন্ড ও রিমোট সমস্যা নির্ণয়",
    ],
    variants: [
      { slug: "tv-wall-mount-remove", name: "TV Installation, Wall Mounting & Removal", nameBn: "টিভি ইনস্টলেশন, ওয়াল মাউন্ট ও খোলা", description: "Safely mount or unmount 32–75 inch LED/Smart TVs.", descriptionBn: "৩২ থেকে ৭৫ ইঞ্চি এলইডি/স্মার্ট টিভি নিরাপদে দেয়ালে স্থাপন বা খোলা।" },
      { slug: "tv-display-sound-diag", name: "LED / Smart TV Inspection, Display, Sound & Remote Diagnosis", nameBn: "টিভি পরিদর্শন, ডিসপ্লে, সাউন্ড ও রিমোট ডায়াগনসিস", description: "Diagnose no-picture, dim screen, speaker, or remote faults.", descriptionBn: "টিভির ছবি না আসা, সাউন্ড বা রিমোট সমস্যার ডায়াগনসিস।" },
      { slug: "home-theater-projector", name: "Home Theater, Soundbar, Speaker, Projector & Set-Top Box", nameBn: "হোম থিয়েটার, সাউন্ডবার, স্পিকার ও প্রজেক্টর সেটআপ", description: "Wire living room surround speakers, projectors, and cable boxes cleanly.", descriptionBn: "বসার ঘরে হোম থিয়েটার, সাউন্ডবার, প্রজেক্টর ও সেট-টপ বক্স সেটআপ।" },
    ],
  }),

  // =========================================================================
  // 25 — PEST CONTROL (Supplements 2 preserved legacy pest control services)
  // =========================================================================
  buildCatalogService({
    id: "svc-pest-termite-bedbug-rodent",
    slug: "termite-bedbug-mosquito-rodent-pest-management",
    category: "pest-control",
    subcategorySlug: "termite-bedbug",
    rooms: ["bedroom", "bathroom", "kitchen", "balcony", "garden", "entire-home"],
    title: "Termite, Bed Bug, Mosquito, Flea & Rodent Control",
    titleBn: "উইপোকা, ছারপোকা, মশা, ফ্লি ও ইঁদুর দমন সেবা",
    summary: "Qualified residential assessment and targeted management for termites, bed bugs, mosquitoes, rodents, fleas, and bathroom pests.",
    summaryBn: "দক্ষ কর্মীর মাধ্যমে উইপোকা, ছারপোকা, মশা, ইঁদুর, ফ্লি এবং বাথরুম ও বাসার পোকামাকড় দমন পরিদর্শন ও সেবা।",
    mediaKey: "servicePestControl",
    durationMinutes: 75,
    pricingUnit: "CUSTOM_ASSESSMENT",
    materialsExcluded: false,
    requiresQualification: true,
    safetyNoticeEn: PEST_SAFETY_EN,
    safetyNoticeBn: PEST_SAFETY_BN,
    searchAliases: ["termite", "uipoka", "উইপোকা", "bed bug", "charpoka", "ছারপোকা", "mosquito", "mosha", "মশা", "rodent", "idur", "ইঁদুর", "flea", "pest assessment", "bathroom pest"],
    included: [
      "Thorough household pest inspection and entry-point identification",
      "Targeted professional treatment plan scoped by affected rooms",
      "Post-visit ventilation and family/pet safety guidance",
    ],
    includedBn: [
      "বাসার আক্রান্ত স্থান ও পোকামাকড়ের উৎস চিহ্নিতকরণ",
      "আক্রান্ত রুম অনুযায়ী পেশাদার ও নিরাপদ ট্রিটমেন্ট পরিকল্পনা",
      "সেবা-পরবর্তী বাতাস চলাচল ও পরিবারের নিরাপত্তা নির্দেশনা",
    ],
    variants: [
      { slug: "termite-wood-control", name: "Termite Control & Wood Protection Assessment", nameBn: "উইপোকা দমন ও কাঠ সুরক্ষা পরিদর্শন", description: "Inspect door frames, cabinets, and walls for termite activity.", descriptionBn: "দরজার ফ্রেম, ক্যাবিনেট ও দেয়ালে উইপোকার আক্রমণ দমন।" },
      { slug: "bedbug-flea-control", name: "Bed Bug & Flea Management", nameBn: "ছারপোকা ও ফ্লি দমন", description: "Targeted bedroom furniture and mattress seam assessment.", descriptionBn: "বেডরুমের খাট ও ম্যাট্রেসের ছারপোকা ও ফ্লি দমন।" },
      { slug: "mosquito-rodent-general", name: "Mosquito, Rodent & Bathroom Pest Management", nameBn: "মশা, ইঁদুর ও বাথরুম পোকামাকড় দমন", description: "Perimeter mosquito control, rodent proofing, and bathroom pest care.", descriptionBn: "মশা, ইঁদুর ও বাথরুমের পোকামাকড় প্রতিরোধ ও পরিদর্শন।" },
    ],
  }),

  // =========================================================================
  // 26 — HOME SHIFTING
  // =========================================================================
  buildCatalogService({
    id: "svc-shifting-home-packing",
    slug: "home-apartment-shifting-packing-transport",
    category: "home-shifting",
    subcategorySlug: "full-apartment-shifting",
    rooms: ["entire-home", "living-room", "bedroom", "garage"],
    title: "Home & Apartment Shifting, Packing & Appliance Transport",
    titleBn: "বাসা ও ফ্ল্যাট পরিবর্তন, প্যাকিং ও অ্যাপ্লায়েন্স স্থানান্তর",
    summary: "Full home, apartment, or single-room shifting across Sylhet with fragile packing, loading/unloading, vehicle coordination, and safe appliance moving.",
    summaryBn: "সিলেটে সম্পূর্ণ বাসা, ফ্ল্যাট বা সিঙ্গেল রুম পরিবর্তন, ভঙ্গুর মালামাল প্যাকিং, লোডিং/আনলোডিং, গাড়ি ব্যবস্থা এবং ফ্রিজ ও আসবাব স্থানান্তর।",
    mediaKey: "catHomeShifting",
    galleryKeys: ["svcMovingPacking"],
    durationMinutes: 240,
    pricingUnit: "CUSTOM_ASSESSMENT",
    featured: true,
    searchAliases: ["home shifting", "apartment shifting", "room shifting", "furniture moving", "packing", "unpacking", "loading", "unloading", "fridge transport", "moving vehicle", "বাসা পরিবর্তন", "বাসা বদল", "ফার্নিচার শিফটিং"],
    included: [
      "Pre-move room inventory, floor/lift review, and vehicle sizing",
      "Protective wrapping for fragile kitchenware, glass, and electronics",
      "Coordinated loading, transport, unloading, and room placement",
    ],
    includedBn: [
      "মালামালের তালিকা, তলা/লিফট যাচাই ও উপযুক্ত গাড়ি নির্ধারণ",
      "ভঙ্গুর জিনিস, গ্লাস ও ইলেকট্রনিক্সের নিরাপদ প্যাকিং",
      "সমন্বিত লোডিং, পরিবহন, আনলোডিং ও নতুন রুমে স্থাপন",
    ],
    variants: [
      { slug: "full-apartment-shift", name: "Full Home, Apartment & Single-Room Shifting", nameBn: "সম্পূর্ণ বাসা, ফ্ল্যাট ও সিঙ্গেল রুম পরিবর্তন", description: "End-to-end relocation with moving vehicle arrangement.", descriptionBn: "গাড়ি ও কর্মীসহ সম্পূর্ণ ফ্ল্যাট বা রুম পরিবর্তন।" },
      { slug: "packing-unpacking-loading", name: "Packing, Fragile Wrapping, Loading & Unpacking", nameBn: "প্যাকিং, ভঙ্গুর মালামাল সুরক্ষা ও লোডিং/আনপ্যাকিং", description: "Careful boxing, cushioning, loading, and unloading labor.", descriptionBn: "সুরক্ষিত প্যাকিং, লোডিং, আনলোডিং ও আনপ্যাকিং সহায়তা।" },
      { slug: "appliance-furniture-transport", name: "Furniture, Refrigerator & Washing Machine Transport", nameBn: "আসবাবপত্র, ফ্রিজ ও ওয়াশিং মেশিন স্থানান্তর", description: "Upright padded transport for heavy home appliances and wardrobes.", descriptionBn: "ফ্রিজ, ওয়াশিং মেশিন ও ভারী আসবাবের নিরাপদ পরিবহন।" },
    ],
  }),

  // =========================================================================
  // 27 — GARDENING
  // =========================================================================
  buildCatalogService({
    id: "svc-garden-balcony-rooftop",
    slug: "balcony-rooftop-lawn-gardening-maintenance",
    category: "gardening",
    subcategorySlug: "balcony-rooftop-gardens",
    rooms: ["balcony", "rooftop", "garden"],
    title: "Balcony, Rooftop & Home Garden Maintenance",
    titleBn: "বারান্দা, ছাদবাগান ও বাসার বাগান পরিচর্যা",
    summary: "Plant care, repotting, trimming, lawn mowing, garden cleanup, indoor plants, drip irrigation setup, and rooftop garden design.",
    summaryBn: "বারান্দা, ছাদ ও ইনডোর গাছের পরিচর্যা, টব বদল, ডাল ছাঁটাই, লন মেরামত, বাগান পরিষ্কার, সেচ ব্যবস্থা ও বাগান ডিজাইন।",
    mediaKey: "catGardening",
    galleryKeys: ["svcBalconyGarden", "roomGarden"],
    durationMinutes: 90,
    pricingUnit: "CUSTOM_ASSESSMENT",
    searchAliases: ["gardening", "balcony garden", "rooftop garden", "plant care", "repotting", "lawn", "trimming", "irrigation", "indoor plant", "flower pot", "বাগান", "ছাদবাগান", "গাছের পরিচর্যা", "টব"],
    included: [
      "Soil loosening, dead-leaf pruning, and pot drainage inspection",
      "Tidy sweeping and bagging of green garden trimmings",
      "Watering and sunlight placement tips for Sylhet's climate",
    ],
    includedBn: [
      "মাটি আলগা করা, শুকনো পাতা ছাঁটাই ও টবের ড্রেনেজ পরীক্ষা",
      "ছাঁটা ডালপালা ও পাতা পরিষ্কার করে গুছিয়ে রাখা",
      "সিলেটের আবহাওয়া অনুযায়ী গাছের যত্নের পরামর্শ",
    ],
    variants: [
      { slug: "balcony-rooftop-indoor", name: "Balcony, Rooftop & Indoor Plant Care / Repotting", nameBn: "বারান্দা, ছাদ ও ইনডোর গাছ পরিচর্যা ও টব বদল", description: "Repot growing plants, refresh soil mix, and arrange flower pots.", descriptionBn: "গাছের টব পরিবর্তন, মাটি তৈরি ও সুন্দরভাবে সাজানো।" },
      { slug: "lawn-trim-cleanup", name: "Lawn Maintenance, Plant Trimming & Garden Cleaning", nameBn: "লন রক্ষণাবেক্ষণ, ছাঁটাই ও বাগান পরিষ্কার", description: "Trim hedges, mow home lawns, and clear seasonal debris.", descriptionBn: "লনের ঘাস কাটা, গাছ ছাঁটাই ও বাগান পরিষ্কার।" },
      { slug: "garden-irrigation-design", name: "Garden Irrigation Setup & Design Consultation", nameBn: "বাগান সেচ ব্যবস্থা ও ডিজাইন পরামর্শ", description: "Plan rooftop greenery layouts or install simple drip watering.", descriptionBn: "ছাদবাগান ডিজাইন ও সহজ সেচ ব্যবস্থা স্থাপন।" },
    ],
  }),

  // =========================================================================
  // 28 — LAUNDRY & IRONING
  // =========================================================================
  buildCatalogService({
    id: "svc-laundry-dryclean-iron",
    slug: "laundry-ironing-dry-cleaning-heavy-textiles",
    category: "laundry-ironing",
    subcategorySlug: "daily-laundry-ironing",
    rooms: ["bedroom", "living-room", "entire-home"],
    title: "Laundry, Ironing, Dry Cleaning & Heavy Home Textiles",
    titleBn: "লন্ড্রি, ইস্ত্রি, ড্রাই ক্লিনিং এবং কম্বল/পর্দা ধোয়া",
    summary: "Regular & express laundry, shirt & clothes ironing, delicate saree & suit dry cleaning, blanket, bedsheet, curtain, and carpet wash.",
    summaryBn: "নিয়মিত ও এক্সপ্রেস লন্ড্রি, শার্ট ও কাপড় ইস্ত্রি, শাড়ি ও স্যুট ড্রাই ক্লিনিং এবং কম্বল, চাদর, পর্দা ও কার্পেট ধোয়া।",
    mediaKey: "catLaundryIroning",
    galleryKeys: ["svcDryCleaning"],
    durationMinutes: 60,
    pricingUnit: "PER_ITEM",
    materialsExcluded: false,
    searchAliases: ["laundry", "express laundry", "ironing", "shirt ironing", "saree care", "suit cleaning", "blanket cleaning", "bedsheet", "curtain washing", "carpet washing", "dry cleaning", "লন্ড্রি", "ইস্ত্রি", "ড্রাই ক্লিনিং", "কম্বল ধোয়া"],
    included: [
      "Fabric-tag sorting and color-safe wash or steam press care",
      "Neat folding or hanger packaging ready for wardrobe storage",
      "Clear pickup and delivery confirmation where supported in Sylhet",
    ],
    includedBn: [
      "কাপড়ের ধরন ও রঙ অনুযায়ী আলাদা করে নিরাপদ ধোয়া ও ইস্ত্রি",
      "পরিপাটি ভাঁজ বা হ্যাঙ্গার প্যাকেজিং",
      "সমর্থিত এলাকায় পিকআপ ও ডেলিভারি সমন্বয়",
    ],
    variants: [
      { slug: "regular-express-iron", name: "Regular/Express Laundry & Clothes/Shirt Ironing", nameBn: "নিয়মিত/এক্সপ্রেস লন্ড্রি ও কাপড় ইস্ত্রি", description: "Everyday wash-and-fold or crisp steam ironing.", descriptionBn: "দৈনন্দিন কাপড় ধোয়া ও নিখুঁত স্টিম ইস্ত্রি।" },
      { slug: "saree-suit-dry-clean", name: "Dry Cleaning, Saree Care & Suit Cleaning", nameBn: "ড্রাই ক্লিনিং, শাড়ি ও স্যুট কেয়ার", description: "Gentle care for silk sarees, jamdani, blazers, and formal wear.", descriptionBn: "সিল্ক ও জামদানি শাড়ি, স্যুট এবং ফরমাল পোশাকের বিশেষ যত্ন।" },
      { slug: "blanket-curtain-carpet-wash", name: "Blanket, Bedsheet, Curtain & Carpet Washing", nameBn: "কম্বল, চাদর, পর্দা ও কার্পেট ধোয়া", description: "Deep washing for heavy quilts, comforters, drapes, and rugs.", descriptionBn: "ভারী কম্বল, লেপ, বিছানার চাদর, পর্দা ও কার্পেট ধোয়া।" },
    ],
  }),

  // =========================================================================
  // 29 — DOMESTIC HELP
  // =========================================================================
  buildCatalogService({
    id: "svc-domestic-household-assist",
    slug: "part-time-domestic-cooking-event-assistance",
    category: "domestic-help",
    subcategorySlug: "daily-domestic-support",
    rooms: ["kitchen", "dining-room", "living-room", "entire-home"],
    title: "Part-Time Domestic, Cooking, Kitchen & Event Assistance",
    titleBn: "খণ্ডকালীন গৃহস্থালি, রান্না, রান্নাঘর ও অনুষ্ঠান সহায়তা",
    summary: "Structured part-time home cleaning, cooking, dishwashing, laundry folding, household organization, and family event support.",
    summaryBn: "সুনির্দিষ্ট কাজের পরিধিতে খণ্ডকালীন ঘর পরিষ্কার, রান্না, বাসন ধোয়া, কাপড় গোছানো, বাসা ব্যবস্থাপনা ও অনুষ্ঠানের সহায়তা।",
    mediaKey: "catDomesticHelp",
    galleryKeys: ["roomKitchen"],
    durationMinutes: 180,
    pricingUnit: "CUSTOM_ASSESSMENT",
    materialsExcluded: false,
    requiresQualification: true,
    safetyNoticeEn: DOMESTIC_POLICY_EN,
    safetyNoticeBn: DOMESTIC_POLICY_BN,
    searchAliases: ["domestic help", "house help", "part time maid", "cooking assistance", "dishwashing", "laundry assistance", "household organization", "event preparation", "grocery assistance", "গৃহস্থালি সহায়তা", "রান্নার সহায়তা", "বাসন ধোয়া"],
    included: [
      "Clearly agreed task checklist and shift duration before scheduling",
      "Support for kitchen prep, dishwashing, tidy folding, or event reset",
      "Transparent coordination through NearFix Sylhet desk",
    ],
    includedBn: [
      "কাজ শুরুর আগে স্পষ্ট কাজের তালিকা ও সময়সীমা নির্ধারণ",
      "রান্নাঘর, বাসন ধোয়া, ঘর গোছানো বা অনুষ্ঠানের আগে/পরে সহায়তা",
      "NearFix সিলেট ডেস্কের মাধ্যমে স্বচ্ছ সমন্বয়",
    ],
    variants: [
      { slug: "part-time-cleaning-org", name: "Part-Time Cleaning, Dishwashing & Household Organization", nameBn: "খণ্ডকালীন ঘর পরিষ্কার, বাসন ধোয়া ও বাসা গোছানো", description: "Scheduled home upkeep, decluttering, and laundry folding help.", descriptionBn: "নির্ধারিত সময়ের জন্য ঘর পরিষ্কার, বাসন ধোয়া ও গোছানো।" },
      { slug: "cooking-kitchen-assist", name: "Cooking & Kitchen Preparation Assistance", nameBn: "রান্না ও রান্নাঘরের সহায়তা", description: "Home meal prep, chopping, cooking, and post-meal counter tidy.", descriptionBn: "দৈনন্দিন রান্না, কাটাকুটি ও রান্নাঘর গুছিয়ে রাখা।" },
      { slug: "event-grocery-assist", name: "Event Prep, Post-Event & Grocery Assistance", nameBn: "অনুষ্ঠান প্রস্তুতি, পরবর্তী সহায়তা ও বাজার সহায়তা", description: "Extra helping hands for family dinners, gatherings, or local errands.", descriptionBn: "পারিবারিক দাওয়াতের আগে ও পরের সহায়তা এবং বাজার সহায়তা।" },
    ],
  }),

  // =========================================================================
  // 30 — HANDYMAN & GENERAL MAINTENANCE
  // =========================================================================
  buildCatalogService({
    id: "svc-handyman-general-visit",
    slug: "general-handyman-mounting-multi-task-visit",
    category: "handyman",
    secondaryCategories: ["carpentry", "interior-decoration"],
    subcategorySlug: "wall-mounting-hanging",
    rooms: ["living-room", "bedroom", "dining-room", "bathroom", "kitchen", "entire-home"],
    title: "General Handyman Visit, Wall Mounting & Multi-Task Repairs",
    titleBn: "জেনারেল হ্যান্ডিম্যান ভিজিট, ওয়াল মাউন্টিং ও একাধিক ছোট মেরামত",
    summary: "One practical visit for picture frames, wall clocks, mirrors, shelves, curtain rods, minor assembly, silicone sealing, mailboxes, and small fixes.",
    summaryBn: "একই ভিজিটে ছবির ফ্রেম, দেয়াল ঘড়ি, আয়না, শেলফ ও পর্দার রড লাগানো, ছোটখাটো অ্যাসেম্বলি, সিলিকন সিলিং ও একাধিক ছোট মেরামত।",
    mediaKey: "catHandyman",
    galleryKeys: ["svcShelfMounting"],
    durationMinutes: 60,
    pricingUnit: "PER_VISIT",
    featured: true,
    searchAliases: ["handyman", "picture frame", "wall clock", "mirror mounting", "shelf mounting", "silicone sealing", "mailbox", "small repair", "multiple tasks", "general maintenance", "হ্যান্ডিম্যান", "ফ্রেম লাগানো", "দেয়াল ঘড়ি", "ছোট মেরামত"],
    included: [
      "Spirit-level measurement and masonry/wood wall drilling",
      "Bundled handling of multiple small household fixes in one trip",
      "Clean dust wipe-up around every drilled anchor point",
    ],
    includedBn: [
      "সঠিক লেভেল মেপে ইট বা কাঠের দেয়ালে নিরাপদ ড্রিলিং",
      "একই ভিজিটে একাধিক ছোটখাটো গৃহস্থালি মেরামত সম্পন্ন করা",
      "ড্রিল করা স্থানের ধুলাবালি পরিষ্কার করা",
    ],
    variants: [
      { slug: "frame-clock-mirror-shelf", name: "Picture Frame, Wall Clock, Mirror & Shelf Mounting", nameBn: "ফ্রেম, দেয়াল ঘড়ি, আয়না ও শেলফ স্থাপন", description: "Hang wall art, clocks, mirrors, and floating shelves cleanly.", descriptionBn: "ছবির ফ্রেম, ঘড়ি, আয়না ও শেলফ নিখুঁতভাবে দেয়ালে লাগানো।" },
      { slug: "fixture-assembly-sealing", name: "Household Fixture Repair, Minor Assembly & Silicone Sealing", nameBn: "ফিক্সচার মেরামত, অ্যাসেম্বলি ও সিলিকন সিলিং", description: "Tighten loose fittings, assemble flat-pack items, or seal gaps.", descriptionBn: "ঢিলা ফিটিংস ঠিক করা, ছোট আসবাব সেটআপ ও সিলিকন সিলিং।" },
      { slug: "multi-task-handyman", name: "Multiple Small Repairs, Mailbox & Household Inspection", nameBn: "একাধিক ছোট কাজ, মেইলবক্স ও সাধারণ পরিদর্শন", description: "Combine a checklist of minor home repairs into one coordinated visit.", descriptionBn: "বাসার ছোটখাটো কাজের তালিকা এক ভিজিটে সম্পন্ন করা।" },
    ],
  }),
];
