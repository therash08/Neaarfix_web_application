import type { ServiceItem } from "@/types/domain";
import { buildCatalogService } from "./builder";

const STRUCTURAL_SAFETY_EN =
  "Structural wall modifications, load-bearing alterations, and roof slab repairs require qualified engineering or masonry review before work begins.";
const STRUCTURAL_SAFETY_BN =
  "স্ট্রাকচারাল দেয়াল পরিবর্তন বা ছাদের বড় মেরামতের আগে দক্ষ রাজমিস্ত্রি বা প্রকৌশলীর পর্যালোচনা প্রয়োজন।";

/**
 * Categories 11–20 Expansion Services:
 * Water Pump & Tank, IPS/UPS/Solar, Home Cleaning, Furniture & Carpentry,
 * Sofa & Upholstery, Painting, Masonry & Construction, Tiles & Flooring,
 * Interior Decoration, Door/Window/Glass.
 */
export const EXPANSION_SERVICES_B: readonly ServiceItem[] = [
  // =========================================================================
  // 11 — WATER PUMP & TANK SERVICES
  // =========================================================================
  buildCatalogService({
    id: "svc-pump-motor-service",
    slug: "water-pump-motor-installation-repair",
    category: "water-pump-tank",
    secondaryCategories: ["plumbing", "electrical"],
    subcategorySlug: "water-pumps",
    rooms: ["garage", "rooftop", "garden"],
    title: "Water Pump & Submersible Motor Servicing",
    titleBn: "পানির মোটর ও সাবমার্সিবল পাম্প সার্ভিসিং",
    summary: "Installation, inspection, noise/pressure diagnosis, motor servicing, and automatic float-switch controller setup for water pumps.",
    summaryBn: "পানির মোটর ও সাবমার্সিবল পাম্প স্থাপন, শব্দ ও প্রেশার সমস্যা নির্ণয়, মোটর সার্ভিসিং এবং অটো ওয়াটার কন্ট্রোলার স্থাপন।",
    mediaKey: "catWaterPumpTank",
    galleryKeys: ["heroTools"],
    durationMinutes: 75,
    pricingUnit: "CUSTOM_ASSESSMENT",
    requiresQualification: true,
    featured: true,
    searchAliases: ["water pump", "motor", "motor chole na", "pani othe na", "submersible pump", "float switch", "auto controller", "পানির মোটর", "মোটর চলে না", "পানি ওঠে না", "অটো কন্ট্রোলার"],
    included: [
      "Motor current, capacitor, priming, and foot-valve check",
      "Discharge pipe union, non-return valve, and pressure inspection",
      "Float switch or automatic controller wiring test",
    ],
    includedBn: [
      "মোটরের কারেন্ট, ক্যাপাসিটর ও ফুট-ভালভ পরীক্ষা",
      "পাইপ সংযোগ, নন-রিটার্ন ভালভ ও পানির চাপ যাচাই",
      "ফ্লোট সুইচ ও অটো কন্ট্রোলারের সংযোগ পরীক্ষা",
    ],
    variants: [
      { slug: "pump-repair-noise", name: "Water Pump Repair & Noise Diagnosis", nameBn: "পানির মোটর মেরামত ও শব্দ নির্ণয়", description: "Troubleshoot motor not lifting water, humming, or overheating.", descriptionBn: "পানি না ওঠা, গরম হওয়া বা অতিরিক্ত শব্দের সমাধান।" },
      { slug: "pump-install-submersible", name: "Water Pump & Submersible Servicing", nameBn: "পানির পাম্প স্থাপন ও সাবমার্সিবল সার্ভিস", description: "Install surface pump or inspect residential submersible units.", descriptionBn: "নতুন পাম্প স্থাপন বা সাবমার্সিবল পাম্প পরীক্ষা।" },
      { slug: "float-auto-controller", name: "Float Switch & Automatic Water Controller Setup", nameBn: "ফ্লোট সুইচ ও অটো ওয়াটার কন্ট্রোলার স্থাপন", description: "Prevent rooftop tank overflow with automatic pump cutoff.", descriptionBn: "ট্যাংক উপচে পানি পড়া বন্ধে অটোমেটিক কন্ট্রোলার স্থাপন।" },
    ],
  }),
  buildCatalogService({
    id: "svc-tank-cleaning-install",
    slug: "water-tank-cleaning-installation",
    category: "water-pump-tank",
    subcategorySlug: "tank-cleaning",
    rooms: ["rooftop", "garage"],
    title: "Overhead & Underground Water Tank Cleaning & Setup",
    titleBn: "ছাদের ও ভূগর্ভস্থ পানির ট্যাংক পরিষ্কার ও স্থাপন",
    summary: "Hygienic silt removal and scrubbing for rooftop overhead and underground water tanks, plus tank installation and leak checks.",
    summaryBn: "ছাদের ও নিচের পানির ট্যাংকের তলানি ও শেওলা পরিষ্কার, নতুন ট্যাংক স্থাপন, পরিবর্তন এবং লিকেজ পরীক্ষা।",
    mediaKey: "roomRooftop",
    galleryKeys: ["catWaterPumpTank"],
    durationMinutes: 120,
    pricingUnit: "PER_UNIT",
    materialsExcluded: false,
    searchAliases: ["water tank", "overhead tank", "underground tank", "tank cleaning", "tank leak", "পানির ট্যাংক", "ট্যাংক পরিষ্কার"],
    included: [
      "Draining, sediment sludge removal, and inner wall scrubbing",
      "Clean freshwater rinsing and outlet line flush",
      "Lid, inlet pipe, and overflow joint leak inspection",
    ],
    includedBn: [
      "ট্যাংকের জমে থাকা কাদা, শেওলা ও তলানি পরিষ্কার",
      "পরিষ্কার পানি দিয়ে ধুয়ে আউটলেট লাইন ফ্লাশ করা",
      "ঢাকনা, ইনলেট ও ওভারফ্লো পাইপের লিক পরীক্ষা",
    ],
    variants: [
      { slug: "overhead-tank-clean", name: "Overhead Water Tank Cleaning", nameBn: "ছাদের পানির ট্যাংক পরিষ্কার", description: "Scrub plastic or concrete rooftop water storage tanks.", descriptionBn: "ছাদের প্লাস্টিক বা কংক্রিট ট্যাংক স্বাস্থ্যসম্মতভাবে পরিষ্কার।" },
      { slug: "underground-tank-clean", name: "Underground Tank Professional Cleaning", nameBn: "ভূগর্ভস্থ রিজার্ভ ট্যাংক পরিষ্কার", description: "Deep dewatering and wall scrubbing for ground reservoirs.", descriptionBn: "নিচের রিজার্ভ ট্যাংকের পানি নিষ্কাশন ও পরিষ্কার।" },
      { slug: "tank-install-leak", name: "Water Tank Installation, Replacement & Leakage Assessment", nameBn: "ট্যাংক স্থাপন, বদল ও লিকেজ পরিদর্শন", description: "Fit new rooftop tank or assess tank body/joint leaks.", descriptionBn: "নতুন ট্যাংক বসানো, বদল বা লিকেজ পরীক্ষা।" },
    ],
  }),

  // =========================================================================
  // 12 — IPS, UPS, INVERTER & SOLAR
  // =========================================================================
  buildCatalogService({
    id: "svc-ips-ups-inverter",
    slug: "ips-ups-inverter-battery-servicing",
    category: "ips-ups-solar",
    secondaryCategories: ["electrical"],
    subcategorySlug: "ips-ups-inverter",
    rooms: ["living-room", "bedroom", "garage", "entire-home"],
    title: "IPS, UPS, Inverter & Battery Servicing",
    titleBn: "আইপিএস, ইউপিএস, ইনভার্টার ও ব্যাটারি সার্ভিসিং",
    summary: "Home IPS, UPS, and inverter installation, charging & backup diagnostics, battery health testing, and safe battery replacement.",
    summaryBn: "বাসার আইপিএস, ইউপিএস ও ইনভার্টার ইনস্টলেশন, চার্জিং ও ব্যাকআপ পরীক্ষা, ব্যাটারির অবস্থা যাচাই এবং ব্যাটারি পরিবর্তন।",
    mediaKey: "catIpsUpsSolar",
    galleryKeys: ["serviceElectricalPanel"],
    durationMinutes: 60,
    pricingUnit: "PER_UNIT",
    requiresQualification: true,
    searchAliases: ["ips", "ups", "inverter", "battery", "ips install", "ips servicing", "আইপিএস", "ইউপিএস", "ইনভার্টার", "ব্যাটারি"],
    included: [
      "Input voltage, charging current, and changeover relay testing",
      "Battery electrolyte/voltage check and terminal cleaning",
      "Safe load line distribution across selected fans and lights",
    ],
    includedBn: [
      "ইনপুট ভোল্টেজ, চার্জিং ও চেঞ্জওভার রিলে পরীক্ষা",
      "ব্যাটারির ভোল্টেজ ও টার্মিনাল পরিষ্কার",
      "নির্বাচিত ফ্যান ও লাইটে নিরাপদ ব্যাকআপ সংযোগ",
    ],
    variants: [
      { slug: "ips-inverter-install", name: "IPS / Inverter Installation & Line Setup", nameBn: "আইপিএস ও ইনভার্টার স্থাপন", description: "Connect new IPS or inverter unit to designated home circuits.", descriptionBn: "নতুন আইপিএস বা ইনভার্টার বাসার লাইনে সংযোগ।" },
      { slug: "ips-ups-servicing", name: "IPS, UPS & Inverter Inspection & Servicing", nameBn: "আইপিএস, ইউপিএস ও ইনভার্টার সার্ভিসিং", description: "Diagnose low backup, fuse blows, or charging failure.", descriptionBn: "কম ব্যাকআপ, ফিউজ বা চার্জিং সমস্যা নির্ণয়।" },
      { slug: "battery-check-replace", name: "Battery Assessment & Replacement Service", nameBn: "ব্যাটারি পরীক্ষা ও পরিবর্তন সেবা", description: "Test battery cells, clean terminals, or fit a replacement battery.", descriptionBn: "ব্যাটারির চার্জ ধারণক্ষমতা পরীক্ষা ও নতুন ব্যাটারি সংযোগ।" },
    ],
  }),
  buildCatalogService({
    id: "svc-solar-generator",
    slug: "solar-panel-generator-maintenance",
    category: "ips-ups-solar",
    subcategorySlug: "solar-generator",
    rooms: ["rooftop", "garage"],
    title: "Solar Panel & Generator Maintenance",
    titleBn: "সোলার প্যানেল ও জেনারেটর রক্ষণাবেক্ষণ",
    summary: "Rooftop solar installation assessment, panel dusting & wash, solar inverter servicing, and residential generator maintenance.",
    summaryBn: "ছাদের সোলার প্যানেল স্থাপন পরিদর্শন, প্যানেল পরিষ্কার, সোলার ইনভার্টার সার্ভিসিং এবং বাসার জেনারেটর রক্ষণাবেক্ষণ।",
    mediaKey: "catIpsUpsSolar",
    galleryKeys: ["roomRooftop"],
    durationMinutes: 90,
    pricingUnit: "CUSTOM_ASSESSMENT",
    requiresQualification: true,
    searchAliases: ["solar", "solar panel", "solar cleaning", "solar inverter", "generator", "সোলার", "সোলার প্যানেল", "জেনারেটর"],
    included: [
      "Non-abrasive rooftop solar panel surface cleaning",
      "DC/AC connector, charge controller, and solar inverter check",
      "Residential generator oil, starter, and changeover inspection",
    ],
    includedBn: [
      "সতর্কতার সাথে সোলার প্যানেলের ধুলা ও ময়লা পরিষ্কার",
      "কানেক্টর, চার্জ কন্ট্রোলার ও সোলার ইনভার্টার পরীক্ষা",
      "জেনারেটরের স্টার্টার ও চেঞ্জওভার পরিদর্শন",
    ],
    variants: [
      { slug: "solar-cleaning-maint", name: "Solar Panel Cleaning & System Maintenance", nameBn: "সোলার প্যানেল পরিষ্কার ও রক্ষণাবেক্ষণ", description: "Restore solar output with gentle panel washing and wiring check.", descriptionBn: "প্যানেল ধোয়া ও সোলার সিস্টেম চেকআপ।" },
      { slug: "solar-install-inverter", name: "Solar Installation Assessment & Inverter Servicing", nameBn: "সোলার স্থাপন পরিদর্শন ও ইনভার্টার সার্ভিস", description: "Assess rooftop sunlight capacity or service solar inverters.", descriptionBn: "ছাদে সোলার স্থাপনের পরিদর্শন ও ইনভার্টার মেরামত।" },
      { slug: "generator-servicing", name: "Residential Generator Servicing", nameBn: "আবাসিক জেনারেটর সার্ভিসিং", description: "Routine maintenance inspection for home backup generators.", descriptionBn: "বাসাবাড়ির জেনারেটরের নিয়মিত সার্ভিসিং।" },
    ],
  }),

  // =========================================================================
  // 13 — HOME CLEANING (Supplements 3 preserved legacy cleaning services)
  // =========================================================================
  buildCatalogService({
    id: "svc-clean-rooms-outdoor",
    slug: "room-balcony-rooftop-staircase-cleaning",
    category: "home-cleaning",
    subcategorySlug: "room-specific-cleaning",
    rooms: ["bedroom", "living-room", "dining-room", "balcony", "rooftop", "staircase", "garage"],
    title: "Room, Balcony, Rooftop, Staircase & Garage Cleaning",
    titleBn: "রুম, বারান্দা, ছাদ, সিঁড়ি ও গ্যারেজ পরিষ্কার",
    summary: "Targeted cleaning sessions for bedrooms, living/dining rooms, dusty balconies, rooftops, apartment staircases, garages, and exteriors.",
    summaryBn: "শোবার ঘর, বসার ও ডাইনিং ঘর, বারান্দা, ছাদ, সিঁড়ি, গ্যারেজ এবং বাসার বাইরের অংশ পরিষ্কার সেবা।",
    mediaKey: "serviceHomeCleaning",
    galleryKeys: ["roomLiving", "roomBalcony", "roomStaircase"],
    durationMinutes: 90,
    pricingUnit: "PER_ROOM",
    materialsExcluded: false,
    searchAliases: ["regular home cleaning", "bedroom cleaning", "living room cleaning", "dining room cleaning", "balcony cleaning", "rooftop cleaning", "staircase cleaning", "garage cleaning", "exterior cleaning", "বারান্দা পরিষ্কার", "ছাদ পরিষ্কার", "সিঁড়ি পরিষ্কার"],
    included: [
      "Dry cobweb removal, dusting of fixtures, and floor scrubbing",
      "Railing, window grill, and sill wipe-down",
      "Tidy waste collection into household disposal bags",
    ],
    includedBn: [
      "ঝুল ও ধুলাবালি পরিষ্কার এবং মেঝে ভালোভাবে মোছা ও ঘষা",
      "রেলিং, জানালার গ্রিল ও ফ্রেম মোছা",
      "ময়লা গুছিয়ে নির্দিষ্ট ব্যাগে সংরক্ষণ",
    ],
    variants: [
      { slug: "regular-room-cleaning", name: "Regular Bedroom, Living & Dining Room Cleaning", nameBn: "বেডরুম, ড্রয়িং ও ডাইনিং রুম পরিষ্কার", description: "Focused dusting, mopping, and surface care per room.", descriptionBn: "রুমভিত্তিক ধুলা মোছা ও মেঝে পরিষ্কার।" },
      { slug: "balcony-rooftop-clean", name: "Balcony, Rooftop & House Exterior Cleaning", nameBn: "বারান্দা, ছাদ ও বাইরের অংশ পরিষ্কার", description: "Clear moss, leaves, and rain dust from outdoor spaces.", descriptionBn: "বারান্দা ও ছাদের শেওলা, পাতা ও ধুলা পরিষ্কার।" },
      { slug: "staircase-garage-clean", name: "Staircase & Garage Cleaning", nameBn: "সিঁড়ি ও গ্যারেজ পরিষ্কার", description: "Scrub building steps, handrails, and parking floor.", descriptionBn: "সিঁড়ির ধাপ, রেলিং ও গ্যারেজের মেঝে পরিষ্কার।" },
    ],
  }),
  buildCatalogService({
    id: "svc-clean-glass-floor-carpet",
    slug: "window-glass-floor-carpet-curtain-cleaning",
    category: "home-cleaning",
    subcategorySlug: "surface-soft-cleaning",
    rooms: ["living-room", "bedroom", "dining-room", "entire-home"],
    title: "Window, Glass, Floor Polishing, Carpet & Curtain Cleaning",
    titleBn: "জানালা, গ্লাস, ফ্লোর পলিশিং, কার্পেট ও পর্দা পরিষ্কার",
    summary: "Streak-free window & sliding glass track detailing, floor polishing, carpet vacuuming/shampooing, and curtain cleaning.",
    summaryBn: "জানালা ও স্লাইডিং গ্লাস পরিষ্কার, মেঝে পলিশিং, কার্পেট ভ্যাকুয়াম ও ওয়াশ এবং পর্দা পরিষ্কার সেবা।",
    mediaKey: "featureWhyNearfix",
    galleryKeys: ["svcCurtainsBlinds"],
    durationMinutes: 90,
    pricingUnit: "CUSTOM_ASSESSMENT",
    materialsExcluded: false,
    searchAliases: ["window cleaning", "glass cleaning", "floor cleaning", "floor polishing", "carpet cleaning", "curtain cleaning", "জানালা পরিষ্কার", "গ্লাস পরিষ্কার", "কার্পেট পরিষ্কার", "পর্দা পরিষ্কার"],
    included: [
      "Window track debris vacuuming and streak-free glass squeegeeing",
      "Surface-appropriate carpet or floor buffing care",
      "Safe handling around woodwork and painted trims",
    ],
    includedBn: [
      "জানালার চ্যানেলের ময়লা ও গ্লাসের দাগ পরিষ্কার",
      "মেঝে ও কার্পেটের ধরন অনুযায়ী নিরাপদ পরিষ্কার",
      "কাঠের ফ্রেম ও রঙের সুরক্ষা বজায় রাখা",
    ],
    variants: [
      { slug: "window-glass-clean", name: "Window & Glass Cleaning", nameBn: "জানালা ও গ্লাস পরিষ্কার", description: "Clean interior glass panes, sliding tracks, and mosquito mesh.", descriptionBn: "কাঁচের জানালা, চ্যানেল ও নেট পরিষ্কার।" },
      { slug: "floor-clean-polish", name: "Floor Deep Cleaning & Polishing", nameBn: "মেঝে গভীর পরিষ্কার ও পলিশিং", description: "Restore shine on tile, stone, or apartment floors.", descriptionBn: "টাইলস বা পাথরের মেঝের উজ্জ্বলতা ফিরিয়ে আনা।" },
      { slug: "carpet-curtain-clean", name: "Carpet & Curtain Cleaning", nameBn: "কার্পেট ও পর্দা পরিষ্কার", description: "Deep dust extraction and stain care for rugs and drapes.", descriptionBn: "কার্পেট ও ভারী পর্দার ধুলা ও দাগ পরিষ্কার।" },
    ],
  }),
  buildCatalogService({
    id: "svc-clean-move-event-post",
    slug: "move-in-move-out-post-construction-cleaning",
    category: "home-cleaning",
    secondaryCategories: ["home-shifting"],
    subcategorySlug: "specialty-cleaning",
    rooms: ["entire-home"],
    title: "Move-In, Move-Out, Post-Construction & Event Cleaning",
    titleBn: "মুভ-ইন, মুভ-আউট, নির্মাণ-পরবর্তী ও অনুষ্ঠান পরিষ্কার",
    summary: "Intensive team cleaning for newly handed-over apartments, post-renovation dust/paint specks, moving days, and family events.",
    summaryBn: "নতুন ফ্ল্যাটে ওঠা বা ছাড়ার আগে, সংস্কার কাজের পর সিমেন্ট/ধুলো পরিষ্কার এবং পারিবারিক অনুষ্ঠানের পরবর্তী ক্লিনিং।",
    mediaKey: "roomEntireHome",
    galleryKeys: ["serviceHomeCleaning"],
    durationMinutes: 240,
    pricingUnit: "CUSTOM_ASSESSMENT",
    materialsExcluded: false,
    searchAliases: ["move in cleaning", "move out cleaning", "post construction", "after event cleaning", "নতুন বাসা পরিষ্কার", "অনুষ্ঠান পরবর্তী পরিষ্কার"],
    included: [
      "Multi-room floor scrubbing and fine construction dust removal",
      "Cabinet interiors, wardrobes, window frames, and bathrooms",
      "Team sizing quoted clearly based on apartment square footage",
    ],
    includedBn: [
      "সব রুমের মেঝে ঘষা ও সূক্ষ্ম নির্মাণ ধুলো পরিষ্কার",
      "ক্যাবিনেট, আলমারি, জানালার ফ্রেম ও বাথরুম পরিষ্কার",
      "বাসার আয়তন অনুযায়ী টিম ও খরচের স্পষ্ট কোটেশন",
    ],
    variants: [
      { slug: "move-in-out-clean", name: "Move-In & Move-Out Apartment Cleaning", nameBn: "মুভ-ইন ও মুভ-আউট বাসা পরিষ্কার", description: "Sanitize empty flats before moving furniture in or handing over keys.", descriptionBn: "ফার্নিচার তোলার আগে বা বাসা ছাড়ার সময় সম্পূর্ণ পরিষ্কার।" },
      { slug: "post-construction-clean", name: "Post-Construction & Renovation Cleaning", nameBn: "সংস্কার ও নির্মাণ-পরবর্তী পরিষ্কার", description: "Remove plaster dust, grout haze, and paint spots carefully.", descriptionBn: "প্লাস্টার ধুলো, রং ও টাইলসের দাগ সতর্কতার সাথে পরিষ্কার।" },
      { slug: "after-event-clean", name: "After-Event Home Cleaning", nameBn: "অনুষ্ঠান পরবর্তী ঘর পরিষ্কার", description: "Quick dining, living, kitchen, and bathroom reset after gatherings.", descriptionBn: "দাওয়াত বা অনুষ্ঠানের পর দ্রুত ঘর গুছিয়ে পরিষ্কার।" },
    ],
  }),

  // =========================================================================
  // 14 — FURNITURE & CARPENTRY (Supplements 2 preserved legacy carpentry services)
  // =========================================================================
  buildCatalogService({
    id: "svc-carp-bed-wardrobe-assembly",
    slug: "bed-wardrobe-furniture-repair-assembly",
    category: "carpentry",
    secondaryCategories: ["home-shifting"],
    subcategorySlug: "furniture-repair",
    rooms: ["bedroom", "living-room", "dining-room"],
    title: "Bed, Wardrobe, Table & Furniture Assembly/Repair",
    titleBn: "খাট, আলমারি, টেবিল মেরামত ও অ্যাসেম্বলি",
    summary: "Carpenter inspection, bed & wardrobe assembly/disassembly, wooden table & chair repair, bookshelves, and furniture restoration.",
    summaryBn: "কাঠমিস্ত্রি পরিদর্শন, খাট ও আলমারি খোলা ও সেটআপ, ডাইনিং টেবিল ও চেয়ার মেরামত, বুকশেলফ এবং কাঠের আসবাব পুনরুদ্ধার।",
    mediaKey: "svcWardrobeWood",
    galleryKeys: ["serviceCarpentry"],
    durationMinutes: 90,
    pricingUnit: "PER_ITEM",
    searchAliases: ["carpenter", "bed repair", "bed assembly", "wardrobe", "bookshelf", "dining table", "chair repair", "furniture assembly", "furniture disassembly", "খাট মেরামত", "আলমারি", "বুকশেলফ", "ফার্নিচার সেটআপ"],
    included: [
      "Joint tightening, screw/dowel reinforcement, and alignment",
      "Damage-free disassembly and reassembly for flat-pack or wood furniture",
      "Clean workspace sweep after woodworking tasks",
    ],
    includedBn: [
      "জয়েন্ট শক্ত করা, স্ক্রু/ডাওয়েল বসানো ও ব্যালেন্স ঠিক করা",
      "ক্ষতি ছাড়া আসবাবপত্র খোলা ও পুনরায় সেটআপ",
      "কাজ শেষে কাঠের গুঁড়া পরিষ্কার করা",
    ],
    variants: [
      { slug: "bed-wardrobe-repair", name: "Bed & Wardrobe Repair / Assembly", nameBn: "খাট ও আলমারি মেরামত ও সেটআপ", description: "Fix squeaking beds, wardrobe sliders, or assemble new units.", descriptionBn: "খাট ও আলমারির নড়বড়ে অংশ ঠিক করা বা নতুন সেটআপ।" },
      { slug: "table-chair-bookshelf", name: "Dining Table, Chair & Bookshelf Services", nameBn: "ডাইনিং টেবিল, চেয়ার ও বুকশেলফ সেবা", description: "Stabilize chairs, dining tables, or mount bookshelves.", descriptionBn: "টেবিল, চেয়ার মেরামত ও বুকশেলফ স্থাপন।" },
      { slug: "furniture-disassembly-moving", name: "Furniture Disassembly & Reassembly", nameBn: "আসবাবপত্র খোলা ও পুনরায় জোড়া", description: "Prepare large wooden beds and almirahs for shifting.", descriptionBn: "বাসা পরিবর্তনের জন্য বড় খাট ও আলমারি খোলা ও লাগানো।" },
    ],
  }),
  buildCatalogService({
    id: "svc-carp-polish-partition-custom",
    slug: "furniture-polishing-partition-custom-carpentry",
    category: "carpentry",
    subcategorySlug: "polishing-custom",
    rooms: ["living-room", "bedroom", "dining-room"],
    title: "Furniture Polishing, Wooden Partitions & Custom Woodwork",
    titleBn: "ফার্নিচার পলিশিং, কাঠের পার্টিশন ও কাস্টম কাঠের কাজ",
    summary: "Wood lacquer & varnish polishing, furniture restoration, decorative wooden room partitions, and custom furniture measurement visits.",
    summaryBn: "কাঠের বার্নিশ ও ল্যাকার পলিশিং, পুরোনো আসবাব নতুনের মতো করা, কাঠের পার্টিশন এবং কাস্টম ফার্নিচার পরিমাপ।",
    mediaKey: "serviceCarpentry",
    galleryKeys: ["svcWardrobeWood"],
    durationMinutes: 120,
    pricingUnit: "CUSTOM_ASSESSMENT",
    searchAliases: ["furniture polishing", "varnish", "wooden partition", "custom furniture", "furniture restoration", "ফার্নিচার পলিশ", "কাঠের পার্টিশন"],
    included: [
      "Wood grain sanding, scratch filling, and stain matching consultation",
      "On-site measurements for custom partitions or cabinetry",
      "Clear material and labor quotation before work starts",
    ],
    includedBn: [
      "কাঠ ঘষা, দাগ মেরামত ও রঙের শেড নির্ধারণ",
      "কাস্টম পার্টিশন বা ফার্নিচারের সঠিক মাপ নেওয়া",
      "কাজ শুরুর আগে কাঠ ও মজুরির স্পষ্ট কোটেশন",
    ],
    variants: [
      { slug: "furniture-polish-restore", name: "Furniture Polishing & Restoration", nameBn: "ফার্নিচার পলিশিং ও পুনরুদ্ধার", description: "Refresh dull teak or wooden furniture finishes.", descriptionBn: "পুরোনো সেগুন বা কাঠের আসবাবের উজ্জ্বলতা ফেরানো।" },
      { slug: "wooden-partition-custom", name: "Wooden Partition & Custom Furniture Assessment", nameBn: "কাঠের পার্টিশন ও কাস্টম ফার্নিচার পরিদর্শন", description: "Design and quote custom room dividers or built-in storage.", descriptionBn: "কাস্টম কাঠের পার্টিশন বা আলমারি তৈরির পরিমাপ ও কোটেশন।" },
    ],
  }),

  // =========================================================================
  // 15 — SOFA & UPHOLSTERY
  // =========================================================================
  buildCatalogService({
    id: "svc-sofa-repair-upholstery",
    slug: "sofa-repair-foam-fabric-upholstery",
    category: "sofa-upholstery",
    subcategorySlug: "sofa-repair-foam",
    rooms: ["living-room", "bedroom", "dining-room"],
    title: "Sofa Repair, Foam, Fabric & Chair Upholstery",
    titleBn: "সোফা মেরামত, ফোম, কাপড় ও চেয়ার আপহোলস্ট্রি",
    summary: "Fix sagging sofa springs and frames, replace worn foam cushions, reupholster sofas and dining chairs, and leather sofa care.",
    summaryBn: "বসে যাওয়া সোফার স্প্রিং ও ফ্রেম মেরামত, নতুন ফোম ও কাপড় লাগানো, ডাইনিং চেয়ার কভার এবং লেদার সোফা কেয়ার।",
    mediaKey: "catSofaUpholstery",
    galleryKeys: ["roomLiving"],
    durationMinutes: 120,
    pricingUnit: "CUSTOM_ASSESSMENT",
    searchAliases: ["sofa repair", "sofa foam", "sofa fabric", "sofa spring", "sofa frame", "leather sofa", "chair upholstery", "cushion repair", "সোফা মেরামত", "সোফার ফোম", "সোফার কাপড়", "গদি"],
    included: [
      "Frame joinery, webbing, and spring support inspection",
      "Cushion density and fabric swatch guidance before cutting",
      "Clean stitching and staple-finished trim",
    ],
    includedBn: [
      "সোফার ফ্রেম, বেল্ট ও স্প্রিং পরীক্ষা",
      "ফোমের মান ও কাপড়ের পছন্দ নির্ধারণ",
      "নিখুঁত সেলাই ও ফিনিশিং",
    ],
    variants: [
      { slug: "sofa-frame-spring-foam", name: "Sofa Frame, Spring & Foam Replacement", nameBn: "সোফার ফ্রেম, স্প্রিং ও ফোম বদল", description: "Restore firm seat comfort on sagging sofas and cushions.", descriptionBn: "বসে যাওয়া সোফার ফোম, স্প্রিং ও কাঠের ফ্রেম মেরামত।" },
      { slug: "sofa-chair-reupholstery", name: "Sofa Fabric, Leather Care & Chair Upholstery", nameBn: "সোফার কাপড়, লেদার কেয়ার ও চেয়ার আপহোলস্ট্রি", description: "Re-cover fabric sofas, dining chairs, or condition leather.", descriptionBn: "সোফা ও ডাইনিং চেয়ারে নতুন কাপড় লাগানো ও লেদার কেয়ার।" },
    ],
  }),
  buildCatalogService({
    id: "svc-sofa-mattress-clean",
    slug: "sofa-mattress-deep-cleaning",
    category: "sofa-upholstery",
    secondaryCategories: ["home-cleaning"],
    subcategorySlug: "sofa-mattress-cleaning",
    rooms: ["living-room", "bedroom"],
    title: "Sofa & Mattress Deep Cleaning",
    titleBn: "সোফা ও ম্যাট্রেস ডিপ ক্লিনিং",
    summary: "Deep dry/wet vacuum extraction to lift dust mites, spills, and odors from fabric sofas, cushions, and bedroom mattresses.",
    summaryBn: "ফ্যাব্রিক সোফা, কুশন ও বেডরুমের ম্যাট্রেসের ধুলা, দাগ ও দুর্গন্ধ দূর করতে গভীর ভ্যাকুয়াম ও শ্যাম্পু ক্লিনিং।",
    mediaKey: "svcSofaClean",
    galleryKeys: ["catSofaUpholstery"],
    durationMinutes: 75,
    pricingUnit: "PER_ITEM",
    materialsExcluded: false,
    featured: true,
    searchAliases: ["sofa clean", "sofa cleaning", "sofa nongra", "mattress cleaning", "mattress", "সোফা পরিষ্কার", "সোফা নোংরা", "ম্যাট্রেস পরিষ্কার"],
    included: [
      "High-suction dry vacuuming across seams and crevices",
      "Fabric-safe foam spotting and moisture extraction",
      "Drying time guidance to protect upholstery fabric",
    ],
    includedBn: [
      "সোফা ও ম্যাট্রেসের ভাঁজের ধুলা ভ্যাকুয়াম দিয়ে টেনে নেওয়া",
      "ফ্যাব্রিক-নিরাপদ ফোম ও দাগ পরিষ্কার",
      "শুকানোর সঠিক নির্দেশনা প্রদান",
    ],
    variants: [
      { slug: "sofa-deep-clean", name: "Sofa Deep Cleaning (3 / 5 / 7 Seater)", nameBn: "সোফা ডিপ ক্লিনিং", description: "Refresh living room sofas and removable cushions.", descriptionBn: "বসার ঘরের সোফা ও কুশন গভীরভাবে পরিষ্কার।" },
      { slug: "mattress-clean-replace", name: "Mattress Deep Cleaning & Replacement Assistance", nameBn: "ম্যাট্রেস ক্লিনিং ও পরিবর্তন সহায়তা", description: "Sanitize single, queen, or king bedroom mattresses.", descriptionBn: "সিঙ্গেল, কুইন বা কিং সাইজ ম্যাট্রেস পরিষ্কার।" },
    ],
  }),

  // =========================================================================
  // 16 — PAINTING SERVICES (Supplements 2 preserved legacy painting services)
  // =========================================================================
  buildCatalogService({
    id: "svc-paint-full-exterior-wood",
    slug: "apartment-exterior-wood-metal-texture-painting",
    category: "painting",
    subcategorySlug: "interior-painting",
    rooms: ["entire-home", "bedroom", "living-room", "balcony"],
    title: "Full Apartment, Exterior, Door, Metal & Texture Painting",
    titleBn: "সম্পূর্ণ ফ্ল্যাট, এক্সটেরিয়র, দরজা, গ্রিল ও টেক্সচার পেইন্টিং",
    summary: "Complete interior/exterior house painting, ceiling & putty prep, damp-wall crack assessment, wood doors, window grills, and texture walls.",
    summaryBn: "সম্পূর্ণ বাসা ও বাইরের দেয়াল রং, সিলিং ও পুটি, ড্যাম্প ও ফাটল পরীক্ষা, কাঠের দরজা, লোহার গ্রিল এবং টেক্সচার পেইন্টিং।",
    mediaKey: "servicePainting",
    galleryKeys: ["roomLiving"],
    durationMinutes: 240,
    pricingUnit: "PER_SQFT",
    searchAliases: ["interior painting", "exterior painting", "full apartment painting", "ceiling painting", "door painting", "window painting", "metal painting", "wall putty", "texture painting", "decorative painting", "বাসা রং", "গ্রিল রং", "পুটি"],
    included: [
      "On-site wall measurement, moisture check, and shade planning",
      "Floor, furniture, and switch-plate masking protection",
      "Surface sanding, putty leveling, primer, and clean roller coats",
    ],
    includedBn: [
      "সরেজমিনে দেয়াল পরিমাপ, আর্দ্রতা পরীক্ষা ও রঙের পরামর্শ",
      "মেঝে, আসবাব ও সুইচবোর্ড ঢেকে সুরক্ষা",
      "স্যান্ডিং, পুটি, প্রাইমার ও নিখুঁত ফিনিশ কোট",
    ],
    variants: [
      { slug: "full-apartment-interior", name: "Full Apartment, Bedroom, Living & Ceiling Painting", nameBn: "সম্পূর্ণ ফ্ল্যাট ও সিলিং পেইন্টিং", description: "Measured per-room or full-flat interior repainting.", descriptionBn: "পুরো ফ্ল্যাট বা একাধিক রুম ও সিলিং রং করা।" },
      { slug: "exterior-damp-crack", name: "Exterior Wall, Putty, Crack & Damp Assessment", nameBn: "বাইরের দেয়াল, পুটি ও ড্যাম্প ট্রিটমেন্ট", description: "Weather-coat exterior walls and assess dampness.", descriptionBn: "ওয়েদারকোট এক্সটেরিয়র রং ও ড্যাম্প দেয়াল পরীক্ষা।" },
      { slug: "door-window-metal-paint", name: "Door, Window, Furniture & Metal Grill Painting", nameBn: "দরজা, জানালা ও লোহার গ্রিল রং", description: "Enamel and anti-rust finishes for grills, doors, and gates.", descriptionBn: "কাঠের দরজা, জানালা ও গ্রিলে এনামেল ও মরিচা-নিরোধী রং।" },
      { slug: "decorative-texture-wall", name: "Decorative & Texture Wall Painting", nameBn: "ডেকোরেটিভ ও টেক্সচার ওয়াল পেইন্ট", description: "Custom accent walls and textured living room finishes.", descriptionBn: "বসার ঘর বা শোবার ঘরে আকর্ষণীয় টেক্সচার ওয়াল।" },
    ],
  }),

  // =========================================================================
  // 17 — MASONRY & CONSTRUCTION
  // =========================================================================
  buildCatalogService({
    id: "svc-masonry-plaster-waterproof",
    slug: "masonry-plaster-roof-wall-waterproofing",
    category: "masonry-construction",
    subcategorySlug: "waterproofing",
    rooms: ["rooftop", "balcony", "staircase", "entire-home"],
    title: "Masonry Repair, Plastering & Roof/Wall Waterproofing",
    titleBn: "রাজমিস্ত্রি, প্লাস্টার মেরামত ও ছাদ/দেয়াল ওয়াটারপ্রুফিং",
    summary: "Brickwork, cracked plaster & concrete repairs, damp wall & roof waterproofing, boundary walls, staircase fixes, and renovation review.",
    summaryBn: "ইটের গাঁথুনি, ফাটা প্লাস্টার ও কংক্রিট মেরামত, ছাদ ও দেয়াল ওয়াটারপ্রুফিং, বাউন্ডারি দেয়াল, সিঁড়ি মেরামত ও ভবন পরিদর্শন।",
    mediaKey: "catMasonryConstruction",
    galleryKeys: ["svcWaterproofing"],
    durationMinutes: 150,
    pricingUnit: "CUSTOM_ASSESSMENT",
    requiresQualification: true,
    safetyNoticeEn: STRUCTURAL_SAFETY_EN,
    safetyNoticeBn: STRUCTURAL_SAFETY_BN,
    searchAliases: ["masonry", "rajmistiri", "plaster", "brickwork", "concrete", "roof leak", "roof waterproofing", "wall waterproofing", "damp wall", "বাসার দেয়ালে পানি আসে", "দেয়ালে পানি", "রাজমিস্ত্রি", "প্লাস্টার", "ছাদ ওয়াটারপ্রুফিং"],
    included: [
      "Moisture source inspection on roofs, parapets, and exterior walls",
      "Loose plaster chipping and cement-mortar patching scope",
      "Qualified review notice before any structural alteration",
    ],
    includedBn: [
      "ছাদ, প্যারাপেট ও দেয়ালের পানি চুয়ানোর উৎস পরীক্ষা",
      "আলগা প্লাস্টার সরিয়ে সিমেন্ট-বালু মেরামতের পরিধি নির্ধারণ",
      "স্ট্রাকচারাল কাজের আগে দক্ষ পর্যালোচনা নিশ্চিতকরণ",
    ],
    variants: [
      { slug: "damp-waterproofing-assess", name: "Damp Wall & Roof Waterproofing Assessment", nameBn: "দেয়াল ও ছাদ ওয়াটারপ্রুফিং পরিদর্শন", description: "Trace rain seepage through walls or roof slabs and quote sealing.", descriptionBn: "বৃষ্টি বা ড্যাম্প থেকে দেয়াল ও ছাদে পানি আসা রোধে পরিদর্শন।" },
      { slug: "plaster-brick-concrete", name: "Wall Plaster, Brickwork & Concrete Repair", nameBn: "প্লাস্টার, ইটের গাঁথুনি ও কংক্রিট মেরামত", description: "Patch spalled plaster, boundary walls, or staircase edges.", descriptionBn: "খসে পড়া প্লাস্টার, সীমানা দেয়াল বা সিঁড়ি মেরামত।" },
      { slug: "partition-building-assess", name: "Partition Wall & Building Maintenance Assessment", nameBn: "পার্টিশন দেয়াল ও ভবন সংস্কার পরিদর্শন", description: "Evaluate non-load-bearing partitions or home renovations.", descriptionBn: "পার্টিশন দেয়াল বা বাথরুম/কিচেন সংস্কারের পরিদর্শন।" },
    ],
  }),

  // =========================================================================
  // 18 — TILES & FLOORING
  // =========================================================================
  buildCatalogService({
    id: "svc-tiles-install-polish",
    slug: "tiles-flooring-grout-marble-polishing",
    category: "tiles-flooring",
    secondaryCategories: ["bathroom", "kitchen"],
    subcategorySlug: "tile-fitting-repair",
    rooms: ["living-room", "bedroom", "bathroom", "kitchen", "dining-room", "staircase"],
    title: "Tile Installation, Replacement, Grout & Floor Polishing",
    titleBn: "টাইলস স্থাপন, বদল, গ্রাউট ও মার্বেল/মোজাইক পলিশিং",
    summary: "Floor & wall tile fitting, cracked tile replacement, grout restoration, marble & mosaic polishing, and vinyl/wooden flooring.",
    summaryBn: "ফ্লোর ও ওয়াল টাইলস স্থাপন, ভাঙা টাইলস পরিবর্তন, গ্রাউট মেরামত, মার্বেল ও মোজাইক পলিশিং এবং ভিনাইল ও কাঠের ফ্লোরিং।",
    mediaKey: "catTilesFlooring",
    galleryKeys: ["roomDining"],
    durationMinutes: 150,
    pricingUnit: "PER_SQFT",
    searchAliases: ["tiles", "floor tile", "wall tile", "broken tile", "tile grout", "marble polish", "mosaic polish", "wooden flooring", "vinyl flooring", "floor leveling", "টাইলস", "ভাঙা টাইলস", "মার্বেল পলিশ", "মোজাইক"],
    included: [
      "Subfloor level check and tile layout measurement",
      "Careful removal of cracked tiles without damaging adjacent edges",
      "Clean grout filling and post-work floor wipe",
    ],
    includedBn: [
      "মেঝের লেভেল পরীক্ষা ও টাইলসের সঠিক মাপ",
      "পাশের টাইলস অক্ষত রেখে ভাঙা টাইলস খোলা",
      "নিখুঁত গ্রাউটিং ও কাজ শেষে মেঝে পরিষ্কার",
    ],
    variants: [
      { slug: "tile-install-replace", name: "Floor, Wall, Bathroom & Kitchen Tile Installation / Replacement", nameBn: "ফ্লোর ও ওয়াল টাইলস স্থাপন ও বদল", description: "Fit new ceramic/porcelain tiles or swap cracked pieces.", descriptionBn: "নতুন টাইলস লাগানো বা ভাঙা টাইলস পরিবর্তন।" },
      { slug: "grout-clean-waterproof", name: "Tile Grout Repair, Deep Cleaning & Floor Waterproofing", nameBn: "টাইলস গ্রাউট মেরামত ও ফ্লোর ওয়াটারপ্রুফিং", description: "Renew darkened grout lines and seal wet-area floors.", descriptionBn: "কালো হয়ে যাওয়া গ্রাউট বদল ও মেঝে ওয়াটারপ্রুফিং।" },
      { slug: "marble-mosaic-wood-vinyl", name: "Marble/Mosaic Polishing, Vinyl & Wood Flooring", nameBn: "মার্বেল/মোজাইক পলিশিং, ভিনাইল ও কাঠের ফ্লোর", description: "Machine buffing for marble/mosaic or vinyl/laminate assessment.", descriptionBn: "মার্বেল ও মোজাইক পলিশিং এবং ভিনাইল বা কাঠের ফ্লোরিং।" },
    ],
  }),

  // =========================================================================
  // 19 — INTERIOR DECORATION
  // =========================================================================
  buildCatalogService({
    id: "svc-interior-design-decor",
    slug: "interior-consultation-ceiling-wallpaper-curtains",
    category: "interior-decoration",
    subcategorySlug: "interior-consultation",
    rooms: ["living-room", "bedroom", "dining-room", "kitchen"],
    title: "Interior Design, False Ceiling, Wallpaper & Curtains",
    titleBn: "ইন্টেরিয়র পরামর্শ, ফলস সিলিং, ওয়ালপেপার ও পর্দা স্থাপন",
    summary: "Home interior consultations, gypsum false ceilings, wallpaper installation/removal, window blinds, wall panels, and decorative mounting.",
    summaryBn: "ইন্টেরিয়র ডিজাইন পরামর্শ, ফলস সিলিং, ওয়ালপেপার লাগানো ও খোলা, উইন্ডো ব্লাইন্ড, ওয়াল প্যানেল ও ঘর সাজানো।",
    mediaKey: "catInteriorDecoration",
    galleryKeys: ["svcCurtainsBlinds"],
    durationMinutes: 90,
    pricingUnit: "CUSTOM_ASSESSMENT",
    searchAliases: ["interior design", "false ceiling", "wallpaper", "curtain", "window blind", "wall panel", "decorative shelf", "mirror mounting", "ইন্টেরিয়র", "ফলস সিলিং", "ওয়ালপেপার", "পর্দা", "ব্লাইন্ড"],
    included: [
      "Room layout, lighting, and material consultation",
      "Precision laser/spirit-level alignment for panels, blinds, and wallpaper",
      "Clean finishing without scuffing painted walls",
    ],
    includedBn: [
      "রুমের লেআউট, লাইটিং ও উপকরণের পরামর্শ",
      "ওয়ালপেপার, প্যানেল ও ব্লাইন্ড নিখুঁত লেভেলে স্থাপন",
      "দেয়ালের রঙের ক্ষতি না করে পরিচ্ছন্ন ফিনিশিং",
    ],
    variants: [
      { slug: "interior-room-consult", name: "Interior Design Consultation (Bedroom / Living / Kitchen)", nameBn: "ইন্টেরিয়র ডিজাইন পরামর্শ", description: "On-site measurement and design planning for Sylhet apartments.", descriptionBn: "বেডরুম, ড্রয়িং বা কিচেন ইন্টেরিয়র প্ল্যানিং।" },
      { slug: "false-ceiling-panels", name: "False Ceiling & Wall Panel Installation", nameBn: "ফলস সিলিং ও ওয়াল প্যানেল স্থাপন", description: "Gypsum ceilings, cove lighting channels, and fluted wall panels.", descriptionBn: "জিপসাম ফলস সিলিং ও আধুনিক ওয়াল প্যানেল।" },
      { slug: "wallpaper-curtains-blinds", name: "Wallpaper, Curtain & Window Blind Installation", nameBn: "ওয়ালপেপার, পর্দা ও উইন্ডো ব্লাইন্ড স্থাপন", description: "Bubble-free wallpaper application/removal and blind fitting.", descriptionBn: "ওয়ালপেপার লাগানো/খোলা এবং পর্দা ও ব্লাইন্ড ফিটিং।" },
    ],
  }),

  // =========================================================================
  // 20 — DOOR, WINDOW & GLASS
  // =========================================================================
  buildCatalogService({
    id: "svc-door-window-glass",
    slug: "door-window-aluminum-glass-mosquito-net",
    category: "door-window-glass",
    secondaryCategories: ["carpentry"],
    subcategorySlug: "windows-aluminum",
    rooms: ["living-room", "bedroom", "balcony", "kitchen"],
    title: "Door, Aluminum Sliding Window, Glass & Mosquito Net",
    titleBn: "দরজা, অ্যালুমিনিয়াম স্লাইডিং জানালা, গ্লাস ও মশার নেট",
    summary: "Door & window alignment, aluminum sliding track & roller repair, broken glass replacement, door closers, and mosquito net fitting.",
    summaryBn: "দরজা ও জানালা অ্যালাইনমেন্ট, অ্যালুমিনিয়াম স্লাইডিং রোলার মেরামত, ভাঙা গ্লাস বদল, ডোর ক্লোজার এবং মশার নেট স্থাপন।",
    mediaKey: "catDoorWindowGlass",
    galleryKeys: ["roomBalcony"],
    durationMinutes: 60,
    pricingUnit: "PER_UNIT",
    searchAliases: ["door installation", "door repair", "door closer", "window repair", "aluminum window", "sliding window", "glass replacement", "glass door", "mosquito net", "balcony glass", "স্লাইডিং জানালা", "গ্লাস বদল", "মশার নেট", "ডোর ক্লোজার"],
    included: [
      "Frame alignment, hinge/roller check, and smooth slide testing",
      "Weather-seal rubber bead and silicone gap inspection",
      "Safe handling and cleanup of glass or metal shavings",
    ],
    includedBn: [
      "ফ্রেম অ্যালাইনমেন্ট, কব্জা ও স্লাইডিং রোলার পরীক্ষা",
      "বাতাস ও বৃষ্টি রোধে রাবার সিলিং যাচাই",
      "কাজ শেষে কাঁচ বা ধাতব টুকরো নিরাপদে পরিষ্কার",
    ],
    variants: [
      { slug: "door-install-align-closer", name: "Door Installation, Alignment, Hinges & Door Closer", nameBn: "দরজা স্থাপন, অ্যালাইনমেন্ট ও ডোর ক্লোজার", description: "Fix rubbing doors, swap hinges, or mount hydraulic door closers.", descriptionBn: "দরজা লাগানো, ঠিক করা ও ডোর ক্লোজার স্থাপন।" },
      { slug: "aluminum-sliding-window", name: "Aluminum & Sliding Window Repair / Sealing", nameBn: "অ্যালুমিনিয়াম ও স্লাইডিং জানালা মেরামত", description: "Replace worn sliding wheels, locks, and rain-sealing strips.", descriptionBn: "স্লাইডিং চাকা, লক ও জানালার সিল মেরামত।" },
      { slug: "glass-mosquito-net", name: "Glass Replacement, Balcony Glass & Mosquito Net", nameBn: "গ্লাস বদল ও মশার নেট স্থাপন", description: "Replace cracked panes, service glass doors, or fit window mesh.", descriptionBn: "ভাঙা কাঁচ বদল, বারান্দার গ্লাস ও মশার নেট লাগানো।" },
    ],
  }),
];
