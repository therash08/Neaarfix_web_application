import type { ServiceItem } from "@/types/domain";
import { buildCatalogService } from "./builder";

const ELEC_SAFETY_EN =
  "Electrical wiring, breaker, and earthing work is restricted to qualified electricians. Switch off the affected breaker if you notice sparks or burning smells.";
const ELEC_SAFETY_BN =
  "ওয়্যারিং, ব্রেকার ও আর্থিং-এর কাজ দক্ষ ইলেকট্রিশিয়ানদের জন্য নির্ধারিত। স্পার্ক বা পোড়া গন্ধ পেলে সংশ্লিষ্ট ব্রেকার বন্ধ রাখুন।";

const GAS_SAFETY_EN =
  "Gas stove and hob servicing is restricted to qualified technicians. If you detect a gas leak, close the main valve immediately, avoid flames or switches, and ventilate the room.";
const GAS_SAFETY_BN =
  "গ্যাসের চুলা ও হব সার্ভিসিং কেবল দক্ষ টেকনিশিয়ানদের জন্য। গ্যাস লিকের গন্ধ পেলে অবিলম্বে মেইন ভালভ বন্ধ করুন এবং ঘর বাতাস চলাচলের ব্যবস্থা করুন।";

/**
 * Categories 01–10 Expansion Services:
 * Electrical, Fan Services, AC Repair, Plumbing, Bathroom, Kitchen,
 * Refrigerator, Washing Machine, Home Appliances, Water Purifier.
 * (All 20 legacy services remain preserved in legacy-services.ts with their starter BDT estimates.)
 */
export const EXPANSION_SERVICES_A: readonly ServiceItem[] = [
  // =========================================================================
  // 01 — ELECTRICAL SERVICES (Supplements 5 preserved legacy electrical services)
  // =========================================================================
  buildCatalogService({
    id: "svc-elec-wiring-db",
    slug: "electrical-wiring-db-servicing",
    category: "electrical",
    subcategorySlug: "wiring-db",
    rooms: ["entire-home", "living-room", "kitchen"],
    title: "Electrical Wiring & Distribution Board",
    titleBn: "বৈদ্যুতিক ওয়্যারিং ও ডিস্ট্রিবিউশন বোর্ড",
    summary: "Repair damaged wiring, run new apartment lines, replace MCB/RCCB breakers, and perform load & earthing inspections.",
    summaryBn: "ক্ষতিগ্রস্ত ওয়্যারিং মেরামত, নতুন বৈদ্যুতিক লাইন স্থাপন, সার্কিট ব্রেকার বদল এবং লোড ও আর্থিং পরিদর্শন।",
    mediaKey: "serviceElectricalPanel",
    galleryKeys: ["heroElectrician", "serviceElectricalOutlet"],
    durationMinutes: 90,
    pricingUnit: "CUSTOM_ASSESSMENT",
    requiresQualification: true,
    safetyNoticeEn: ELEC_SAFETY_EN,
    safetyNoticeBn: ELEC_SAFETY_BN,
    searchAliases: ["wiring", "new wiring", "circuit breaker", "mcb", "db board", "earthing", "load assessment", "তারের কাজ", "ব্রেকার বদল", "আর্থিং"],
    included: [
      "Circuit continuity, earthing resistance, and load inspection",
      "Safe breaker replacement or loose DB busbar tightening",
      "Exposed conduit or casing wire repair and labeling",
    ],
    includedBn: [
      "সার্কিট, আর্থিং ও বৈদ্যুতিক লোড পরীক্ষা",
      "নিরাপদে সার্কিট ব্রেকার বদল ও ডিবি বোর্ড টাইট করা",
      "কনডুইট বা কেসিং ওয়্যারিং মেরামত ও লেবেলিং",
    ],
    variants: [
      { slug: "wiring-repair", name: "Electrical Wiring Repair", nameBn: "বৈদ্যুতিক ওয়্যারিং মেরামত", description: "Isolate and repair damaged room or appliance wiring.", descriptionBn: "ক্ষতিগ্রস্ত রুম বা যন্ত্রের তার মেরামত।" },
      { slug: "new-wiring", name: "New Electrical Wiring", nameBn: "নতুন বৈদ্যুতিক ওয়্যারিং", description: "Plan and install new conduit or point wiring.", descriptionBn: "নতুন কনডুইট বা পয়েন্ট ওয়্যারিং স্থাপন।" },
      { slug: "db-breaker-service", name: "Distribution Board & Circuit Breaker Replacement", nameBn: "ডিস্ট্রিবিউশন বোর্ড ও সার্কিট ব্রেকার বদল", description: "Replace tripping MCB/RCCB breakers and balance DB phases.", descriptionBn: "ট্রিপ করা ব্রেকার বদল ও ডিবি বোর্ড সার্ভিসিং।" },
      { slug: "load-earthing-check", name: "Electrical Load & Earthing Inspection", nameBn: "লোড ও আর্থিং পরিদর্শন", description: "Check appliance load capacity and home earthing safety.", descriptionBn: "বাসার লোড ক্ষমতা ও আর্থিং নিরাপত্তা পরীক্ষা।" },
    ],
  }),
  buildCatalogService({
    id: "svc-elec-decorative-outdoor-lights",
    slug: "chandelier-outdoor-doorbell-installation",
    category: "electrical",
    secondaryCategories: ["interior-decoration"],
    subcategorySlug: "lighting-fixtures",
    rooms: ["living-room", "dining-room", "balcony", "staircase", "garden"],
    title: "Chandelier, Outdoor Lighting & Doorbell",
    titleBn: "ঝাড়বাতি, আউটডোর লাইট ও ডোরবেল",
    summary: "Safe mounting and wiring for ceiling chandeliers, decorative wall lights, outdoor lamps, doorbells, and emergency lights.",
    summaryBn: "ঝাড়বাতি, ডেকোরেটিভ ওয়াল লাইট, আউটডোর লাইট, ডোরবেল এবং ইমার্জেন্সি লাইট স্থাপন ও সার্ভিসিং।",
    mediaKey: "svcLightingFixture",
    galleryKeys: ["serviceElectricalOutlet"],
    durationMinutes: 60,
    pricingUnit: "PER_UNIT",
    requiresQualification: true,
    safetyNoticeEn: ELEC_SAFETY_EN,
    safetyNoticeBn: ELEC_SAFETY_BN,
    searchAliases: ["chandelier", "ceiling light", "wall light", "tube light", "led light", "doorbell", "calling bell", "emergency light", "outdoor lighting", "ঝাড়বাতি", "ডোরবেল", "কলিং বেল"],
    included: [
      "Secure bracket mounting for decorative ceiling or wall lights",
      "Weather-aware wiring check for balcony or gate lights",
      "Doorbell chime or emergency light power test",
    ],
    includedBn: [
      "ঝাড়বাতি বা ওয়াল লাইটের মজবুত ব্র্যাকেট স্থাপন",
      "বারান্দা বা গেটের আউটডোর লাইটের নিরাপদ সংযোগ",
      "ডোরবেল ও ইমার্জেন্সি লাইট পরীক্ষা",
    ],
    variants: [
      { slug: "chandelier-install", name: "Chandelier & Ceiling Light Installation", nameBn: "ঝাড়বাতি ও সিলিং লাইট স্থাপন", description: "Reinforced mounting and wiring for chandeliers and ceiling fixtures.", descriptionBn: "ঝাড়বাতি ও সিলিং লাইটের নিরাপদ স্থাপন।" },
      { slug: "wall-outdoor-lighting", name: "Wall & Outdoor Lighting Installation", nameBn: "ওয়াল ও আউটডোর লাইটিং স্থাপন", description: "Fit balcony, gate, garden, and interior accent wall lights.", descriptionBn: "বারান্দা, গেট, বাগান ও ঘরের ওয়াল লাইট লাগানো।" },
      { slug: "doorbell-install", name: "Doorbell Installation", nameBn: "ডোরবেল ও কলিং বেল স্থাপন", description: "Install wired or wireless residential doorbells cleanly.", descriptionBn: "তারযুক্ত বা ওয়্যারলেস ডোরবেল স্থাপন।" },
      { slug: "emergency-light-service", name: "Emergency Light Servicing", nameBn: "ইমার্জেন্সি লাইট সার্ভিসিং", description: "Check battery backup and charging circuit on emergency lights.", descriptionBn: "ইমার্জেন্সি লাইটের ব্যাটারি ও চার্জিং পরীক্ষা।" },
    ],
  }),

  // =========================================================================
  // 02 — FAN SERVICES
  // =========================================================================
  buildCatalogService({
    id: "svc-fan-ceiling-repair",
    slug: "ceiling-fan-inspection-repair",
    category: "fan-services",
    secondaryCategories: ["electrical"],
    subcategorySlug: "ceiling-fan",
    rooms: ["bedroom", "living-room", "dining-room"],
    title: "Ceiling Fan Repair & Diagnosis",
    titleBn: "সিলিং ফ্যান মেরামত ও সমস্যা নির্ণয়",
    summary: "Diagnose and repair slow, noisy, wobbling, or non-spinning ceiling fans including capacitor, regulator, bearing, and blade work.",
    summaryBn: "আস্তে ঘোরা, শব্দ করা, কাঁপা বা বন্ধ হয়ে যাওয়া সিলিং ফ্যানের ক্যাপাসিটর, রেগুলেটর, বেয়ারিং ও ব্লেড মেরামত।",
    mediaKey: "catFanServices",
    galleryKeys: ["serviceElectricalOutlet"],
    durationMinutes: 45,
    pricingUnit: "PER_UNIT",
    featured: true,
    searchAliases: ["fan repair", "slow fan", "noisy fan", "fan ghure na", "fan aste ghure", "fan chole na", "fan noshto", "capacitor", "regulator", "bearing", "fan blade", "ফ্যান নষ্ট", "ফ্যান ঘুরে না", "ফ্যান শব্দ করে", "ফ্যান আস্তে ঘোরে"],
    included: [
      "Speed, capacitor microfarad, and regulator output testing",
      "Bearing noise and downrod balance inspection",
      "Safe re-mounting and full-speed operational check",
    ],
    includedBn: [
      "ফ্যানের স্পিড, ক্যাপাসিটর ও রেগুলেটর পরীক্ষা",
      "বেয়ারিংয়ের শব্দ ও ব্লেড ব্যালেন্স যাচাই",
      "নিরাপদে পুনরায় স্থাপন ও ফুল-স্পিড টেস্ট",
    ],
    variants: [
      { slug: "slow-noisy-fan-diagnosis", name: "Slow or Noisy Fan Diagnosis", nameBn: "আস্তে ঘোরা বা শব্দ করা ফ্যান পরীক্ষা", description: "Pinpoint why a ceiling fan runs slowly, hums, or rattles.", descriptionBn: "ফ্যান আস্তে ঘোরা বা শব্দ করার মূল কারণ নির্ণয়।" },
      { slug: "capacitor-regulator-swap", name: "Capacitor & Regulator Replacement", nameBn: "ক্যাপাসিটর ও রেগুলেটর বদল", description: "Swap weakened fan capacitors or faulty wall speed regulators.", descriptionBn: "দুর্বল ক্যাপাসিটর বা নষ্ট রেগুলেটর পরিবর্তন।" },
      { slug: "bearing-blade-removal", name: "Bearing, Blade Replacement & Removal", nameBn: "বেয়ারিং, ব্লেড বদল ও ফ্যান খোলা", description: "Replace worn bearings, bent blades, or uninstall a ceiling fan.", descriptionBn: "ক্ষয়প্রাপ্ত বেয়ারিং বা ব্লেড বদল এবং ফ্যান খোলা।" },
      { slug: "motor-winding-remote", name: "Fan Motor, Winding & Remote Servicing", nameBn: "ফ্যান মোটর, কয়েল ও রিমোট সার্ভিসিং", description: "Assess burnt motor coils or remote-controlled ceiling fan receivers.", descriptionBn: "ফ্যানের মোটর কয়েল বাঁধাই ও রিমোট ফ্যান সার্ভিসিং।" },
    ],
  }),
  buildCatalogService({
    id: "svc-fan-portable-wall",
    slug: "table-stand-wall-fan-servicing",
    category: "fan-services",
    subcategorySlug: "portable-wall-fans",
    rooms: ["bedroom", "living-room", "kitchen"],
    title: "Table, Stand & Wall Fan Servicing",
    titleBn: "টেবিল, স্ট্যান্ড ও ওয়াল ফ্যান সার্ভিস",
    summary: "Repair oscillation, speed switches, and motors on table and stand fans, or securely mount new wall-mounted fans.",
    summaryBn: "টেবিল ও স্ট্যান্ড ফ্যানের মোটর ও সুইচ মেরামত এবং দেয়ালে ওয়াল ফ্যান নিরাপদে স্থাপন।",
    mediaKey: "catFanServices",
    durationMinutes: 45,
    pricingUnit: "PER_UNIT",
    searchAliases: ["table fan", "stand fan", "wall fan", "pedestal fan", "টেবিল ফ্যান", "স্ট্যান্ড ফ্যান", "ওয়াল ফ্যান"],
    included: [
      "Power cord, thermal fuse, and speed button testing",
      "Oscillation gear and bush lubrication where applicable",
      "Level wall-bracket drilling for wall fan installation",
    ],
    includedBn: [
      "পাওয়ার কর্ড, ফিউজ ও স্পিড সুইচ পরীক্ষা",
      "অসিলেশন গিয়ার ও বুশ পরিষ্কার ও লুব্রিকেশন",
      "ওয়াল ফ্যানের জন্য দেয়ালে মজবুত ব্র্যাকেট স্থাপন",
    ],
    variants: [
      { slug: "table-stand-repair", name: "Table & Stand Fan Repair", nameBn: "টেবিল ও স্ট্যান্ড ফ্যান মেরামত", description: "Troubleshoot motor jam, cord, or switch issues.", descriptionBn: "মোটর জ্যাম, তার বা সুইচের সমস্যা সমাধান।" },
      { slug: "wall-fan-install", name: "Wall Fan Installation", nameBn: "ওয়াল ফ্যান স্থাপন", description: "Drill bracket and mount wall fan cleanly.", descriptionBn: "দেয়ালে ড্রিল করে ওয়াল ফ্যান স্থাপন।" },
      { slug: "fan-cleaning", name: "Household Fan Cleaning", nameBn: "ফ্যান পরিষ্কার সেবা", description: "Clean dust-packed blades, guards, and canopies.", descriptionBn: "ফ্যানের ব্লেড ও জালির ধুলাবালি পরিষ্কার।" },
    ],
  }),
  buildCatalogService({
    id: "svc-fan-exhaust",
    slug: "exhaust-fan-installation-repair",
    category: "fan-services",
    secondaryCategories: ["bathroom", "kitchen"],
    subcategorySlug: "exhaust-fans",
    rooms: ["bathroom", "kitchen"],
    title: "Exhaust Fan Installation & Servicing",
    titleBn: "এক্সহস্ট ফ্যান স্থাপন ও মেরামত",
    summary: "Install, degrease, or repair kitchen and bathroom ventilation exhaust fans for better airflow and odor removal.",
    summaryBn: "রান্নাঘর ও বাথরুমের বাতাস চলাচলের জন্য এক্সহস্ট ফ্যান স্থাপন, পরিষ্কার ও মেরামত।",
    mediaKey: "catBathroom",
    durationMinutes: 45,
    pricingUnit: "PER_UNIT",
    searchAliases: ["exhaust fan", "bathroom exhaust", "kitchen exhaust", "ventilation fan", "এক্সহস্ট ফ্যান"],
    included: [
      "Mounting frame alignment in existing window or wall cutout",
      "Wiring connection to dedicated switch point",
      "Blade degreasing and smooth airflow verification",
    ],
    includedBn: [
      "জানালা বা দেয়ালের ফ্রেমে এক্সহস্ট ফ্যান স্থাপন",
      "সুইচবোর্ডের সাথে নিরাপদ বৈদ্যুতিক সংযোগ",
      "ব্লেডের তেলচিটে পরিষ্কার ও বাতাস প্রবাহ পরীক্ষা",
    ],
    variants: [
      { slug: "exhaust-install", name: "Exhaust Fan Installation", nameBn: "এক্সহস্ট ফ্যান ইনস্টলেশন", description: "Fit new kitchen or bathroom exhaust fan.", descriptionBn: "নতুন রান্নাঘর বা বাথরুম এক্সহস্ট ফ্যান লাগানো।" },
      { slug: "exhaust-repair-clean", name: "Exhaust Fan Repair & Degreasing", nameBn: "এক্সহস্ট ফ্যান মেরামত ও পরিষ্কার", description: "Fix jammed motor or wash heavy cooking grease.", descriptionBn: "জ্যাম মোটর মেরামত বা তেলচিটে পরিষ্কার।" },
    ],
  }),

  // =========================================================================
  // 03 — AC SERVICING & REPAIR (Supplements 4 preserved legacy AC services)
  // =========================================================================
  buildCatalogService({
    id: "svc-ac-shift-remove",
    slug: "ac-removal-shifting-service",
    category: "ac-repair",
    secondaryCategories: ["home-shifting"],
    subcategorySlug: "ac-installation",
    rooms: ["bedroom", "living-room"],
    title: "AC Removal & Shifting",
    titleBn: "এসি খোলা ও শিফটিং সেবা",
    summary: "Safe refrigerant pump-down, indoor/outdoor dismantling, and re-installation when relocating rooms or apartments.",
    summaryBn: "বাসা বা রুম পরিবর্তনের সময় নিরাপদে গ্যাস লক করে এসি খোলা ও নতুন জায়গায় স্থাপন।",
    mediaKey: "heroAcMaintenance",
    galleryKeys: ["serviceAc"],
    durationMinutes: 120,
    pricingUnit: "PER_UNIT",
    requiresQualification: true,
    searchAliases: ["ac removal", "ac uninstall", "ac shifting", "ac relocate", "window ac", "এসি খোলা", "এসি শিফটিং"],
    included: [
      "Refrigerant pump-down to preserve existing gas where system permits",
      "Indoor unit, outdoor unit, and copper line dismantling",
      "Protective capping of flare ports for safe moving",
    ],
    includedBn: [
      "সম্ভব হলে সিস্টেমে থাকা গ্যাস নিরাপদে লক করা",
      "ইনডোর, আউটডোর ও কপার পাইপ সতর্কভাবে খোলা",
      "পরিবহনের জন্য পাইপের মুখ সিল করে দেওয়া",
    ],
    variants: [
      { slug: "ac-removal", name: "Split / Window AC Removal", nameBn: "স্প্লিট বা উইন্ডো এসি খোলা", description: "Uninstall indoor & outdoor units cleanly.", descriptionBn: "ইনডোর ও আউটডোর ইউনিট নিরাপদে খোলা।" },
      { slug: "ac-full-shifting", name: "Complete AC Shifting (Remove + Reinstall)", nameBn: "সম্পূর্ণ এসি শিফটিং (খোলা ও লাগানো)", description: "Dismantle and mount at your new Sylhet room or flat.", descriptionBn: "খোলা এবং নতুন রুমে বা বাসায় পুনরায় স্থাপন।" },
      { slug: "window-ac-service", name: "Window AC Servicing", nameBn: "উইন্ডো এসি সার্ভিসিং", description: "Slide-out cleaning and checkup for window AC units.", descriptionBn: "উইন্ডো এসি খুলে পরিষ্কার ও চেকআপ।" },
    ],
  }),
  buildCatalogService({
    id: "svc-ac-gas-pcb-leak",
    slug: "ac-refrigerant-leak-pcb-repair",
    category: "ac-repair",
    subcategorySlug: "ac-repair-parts",
    rooms: ["bedroom", "living-room"],
    title: "AC Refrigerant, Water Leak & PCB Servicing",
    titleBn: "এসি গ্যাস, পানি লিক ও সার্কিট সার্ভিসিং",
    summary: "Specialist refrigerant leak assessment, drainage water-leak repair, inverter PCB & compressor evaluation, and remote checks.",
    summaryBn: "এসির গ্যাস লিক পরীক্ষা, পানি পড়া বন্ধ করা, ইনভার্টার পিসিবি ও কম্প্রেসার যাচাই এবং রিমোট সমস্যা সমাধান।",
    mediaKey: "serviceAc",
    galleryKeys: ["heroAcMaintenance"],
    durationMinutes: 75,
    pricingUnit: "CUSTOM_ASSESSMENT",
    requiresQualification: true,
    searchAliases: ["ac gas", "ac refrigerant", "ac pani pore", "ac water leak", "ac drainage", "ac compressor", "ac pcb", "inverter ac", "commercial ac", "এসি থেকে পানি পড়ে", "এসি গ্যাস", "ইনভার্টার এসি"],
    included: [
      "Drain tray, condensate line, and insulation leak inspection",
      "Valve pressure check and nitrogen leak detection scope",
      "Inverter PCB, compressor, and remote sensor diagnostics",
    ],
    includedBn: [
      "ড্রেইন ট্রে ও পাইপের পানি পড়া পরীক্ষা",
      "গ্যাস প্রেশার ও লিকেজ শনাক্তকরণ",
      "ইনভার্টার পিসিবি, কম্প্রেসার ও রিমোট সেন্সর যাচাই",
    ],
    variants: [
      { slug: "ac-water-drain-repair", name: "AC Water Leakage & Drainage Repair", nameBn: "এসি পানি পড়া ও ড্রেনেজ মেরামত", description: "Fix indoor dripping, clogged drain pipe, or tilted tray.", descriptionBn: "ইনডোর থেকে পানি পড়া ও বন্ধ ড্রেন পাইপ ঠিক করা।" },
      { slug: "ac-refrigerant-check", name: "AC Refrigerant Leak Assessment & Servicing", nameBn: "এসি গ্যাস লিক পরীক্ষা ও সার্ভিসিং", description: "Locate refrigerant leaks and quote approved gas charging.", descriptionBn: "গ্যাস লিকেজ শনাক্ত ও অনুমোদিত গ্যাস রিফিল কোটেশন।" },
      { slug: "ac-pcb-compressor-inverter", name: "Inverter PCB, Compressor & Remote Diagnosis", nameBn: "ইনভার্টার পিসিবি, কম্প্রেসার ও রিমোট পরীক্ষা", description: "Diagnose inverter error codes, compressor, or PCB faults.", descriptionBn: "ইনভার্টার এরর কোড, কম্প্রেসার বা সার্কিট বোর্ড পরীক্ষা।" },
      { slug: "commercial-ac-assessment", name: "Commercial AC Assessment", nameBn: "কমার্শিয়াল এসি পরিদর্শন", description: "Site assessment for cassette, floor-standing, or office AC units.", descriptionBn: "অফিস বা বাণিজ্যিক ক্যাসেট ও বড় এসির পরিদর্শন।" },
    ],
  }),

  // =========================================================================
  // 04 — PLUMBING SERVICES (Supplements 4 preserved legacy plumbing services)
  // =========================================================================
  buildCatalogService({
    id: "svc-plumb-water-line-valves",
    slug: "water-pipe-line-valve-pressure-service",
    category: "plumbing",
    subcategorySlug: "pipes-lines",
    rooms: ["kitchen", "bathroom", "balcony", "rooftop"],
    title: "Water Line, Valve & Pressure Servicing",
    titleBn: "পানির লাইন, ভালভ ও প্রেশার সার্ভিসিং",
    summary: "New water line installation, pipe replacement, stop-valve swaps, underground leak assessment, and low water pressure diagnosis.",
    summaryBn: "নতুন পানির লাইন স্থাপন, পুরোনো পাইপ বদল, ভালভ পরিবর্তন, আন্ডারগ্রাউন্ড লিক এবং কম পানির চাপের সমস্যা নির্ণয়।",
    mediaKey: "heroTools",
    galleryKeys: ["servicePlumbingSink"],
    durationMinutes: 90,
    pricingUnit: "CUSTOM_ASSESSMENT",
    searchAliases: ["water pipe replacement", "new water line", "valve replacement", "water pressure", "underground leak", "overflow", "pipe joint", "পানির লাইন", "ভালভ বদল", "পানির প্রেশার"],
    included: [
      "Line pressure and flow rate inspection across home outlets",
      "Angle stop, gate valve, or exposed pipe replacement scope",
      "Pressure testing of repaired pipe joints",
    ],
    includedBn: [
      "বাসার বিভিন্ন পয়েন্টে পানির প্রেশার ও প্রবাহ পরীক্ষা",
      "অ্যাঙ্গেল ভালভ, গেট ভালভ বা উন্মুক্ত পাইপ পরিবর্তন",
      "মেরামতকৃত পাইপ জয়েন্টে প্রেশার টেস্ট",
    ],
    variants: [
      { slug: "new-water-line-pipe-replace", name: "Water Pipe Replacement & New Line", nameBn: "পানির পাইপ বদল ও নতুন লাইন", description: "Replace corroded sections or route a new domestic water point.", descriptionBn: "ক্ষতিগ্রস্ত পাইপ বদল বা নতুন পানির লাইন টানা।" },
      { slug: "valve-joint-service", name: "Valve Replacement & Pipe Joint Repair", nameBn: "ভালভ বদল ও পাইপ জয়েন্ট মেরামত", description: "Replace seized gate valves, angle valves, or weeping unions.", descriptionBn: "জ্যাম ভালভ বদল বা পাইপ জয়েন্টের লিক বন্ধ।" },
      { slug: "pressure-underground-leak", name: "Water Pressure, Overflow & Underground Leakage Assessment", nameBn: "পানির চাপ, ওভারফ্লো ও আন্ডারগ্রাউন্ড লিক পরীক্ষা", description: "Diagnose weak tap flow, tank overflow, or hidden pipeline seepage.", descriptionBn: "কম পানির প্রেশার, ওভারফ্লো বা গোপন লিকেজ পরীক্ষা।" },
    ],
  }),

  // =========================================================================
  // 05 — BATHROOM & WASHROOM SERVICES
  // =========================================================================
  buildCatalogService({
    id: "svc-bath-basin-commode",
    slug: "basin-commode-installation-unblocking",
    category: "bathroom",
    secondaryCategories: ["plumbing"],
    subcategorySlug: "basin-commode",
    rooms: ["bathroom"],
    title: "Basin & Commode Installation, Repair & Unblocking",
    titleBn: "বেসিন ও কমোড স্থাপন, মেরামত ও ব্লক পরিষ্কার",
    summary: "Complete washbasin and commode installation, blockage clearing, flush tank replacement, and leak-free sealing.",
    summaryBn: "ওয়াশবেসিন ও কমোড স্থাপন, ব্লক পরিষ্কার, ফ্লাশ ট্যাংক বদল এবং লিকেজ-মুক্ত সিলিং।",
    mediaKey: "catBathroom",
    galleryKeys: ["roomBathroom"],
    durationMinutes: 75,
    pricingUnit: "PER_UNIT",
    featured: true,
    searchAliases: ["basin", "basin block", "basin unblocking", "commode", "commode block", "toilet flush", "flush tank", "বেসিন", "বেসিন বন্ধ", "কমোড", "কমোড বন্ধ", "বাথরুমে পানি জমে"],
    included: [
      "Washbasin or commode alignment, trap check, and silicone sealing",
      "Safe mechanical clearing for clogged basin traps or commodes",
      "Flush tank mechanism check and leak test",
    ],
    includedBn: [
      "বেসিন ও কমোড নিখুঁতভাবে স্থাপন ও সিলিকন সিলিং",
      "জাম হয়ে থাকা বেসিন বা কমোড নিরাপদে পরিষ্কার",
      "ফ্লাশ ট্যাংক পরীক্ষা ও লিক চেক",
    ],
    variants: [
      { slug: "basin-unblocking", name: "Basin Unblocking & Pipe Servicing", nameBn: "বেসিনের ব্লক ও পাইপ পরিষ্কার", description: "Clear slow or standing water in bathroom washbasins.", descriptionBn: "বাথরুমের বেসিনে জমে থাকা পানি ও ব্লক দূর করা।" },
      { slug: "basin-install-repair", name: "Basin Installation & Repair", nameBn: "বেসিন ইনস্টলেশন ও মেরামত", description: "Mount new pedestal/wall basin or fix loose brackets.", descriptionBn: "নতুন বেসিন লাগানো বা ঢিলা বেসিন ঠিক করা।" },
      { slug: "commode-install-block", name: "Commode Installation, Repair & Unblocking", nameBn: "কমোড স্থাপন, মেরামত ও ব্লক পরিষ্কার", description: "Fit new commode, clear blockages, or replace flush tank.", descriptionBn: "কমোড লাগানো, ব্লক পরিষ্কার বা ফ্লাশ ট্যাংক বদল।" },
    ],
  }),
  buildCatalogService({
    id: "svc-bath-shower-accessories",
    slug: "bathroom-shower-mirror-accessories-install",
    category: "bathroom",
    secondaryCategories: ["plumbing", "handyman"],
    subcategorySlug: "shower-fittings",
    rooms: ["bathroom"],
    title: "Shower, Health Faucet, Mirror & Bathroom Accessories",
    titleBn: "শাওয়ার, হেলথ ফসেট, আয়না ও বাথরুম এক্সেসরিজ",
    summary: "Fit overhead & hand showers, push/health faucets, bathroom mirrors, towel rails, soap racks, and cabinet hinges.",
    summaryBn: "ওভারহেড ও হ্যান্ড শাওয়ার, পুশ শাওয়ার, বাথরুম আয়না, তোয়ালে রড, সাবানদানি ও ক্যাবিনেট স্থাপন ও মেরামত।",
    mediaKey: "svcShowerFixture",
    galleryKeys: ["catBathroom"],
    durationMinutes: 50,
    pricingUnit: "PER_ITEM",
    searchAliases: ["shower", "hand shower", "health faucet", "push shower", "bathroom mirror", "towel rail", "bathroom accessories", "bathroom cabinet", "শাওয়ার", "পুশ শাওয়ার", "বাথরুম আয়না"],
    included: [
      "Tile-safe drilling to avoid cracking ceramic walls",
      "Waterproof Teflon sealing on shower and health faucet threads",
      "Level mounting of mirrors, rails, and vanity hardware",
    ],
    includedBn: [
      "টাইলস না ফাটিয়ে নিরাপদ ড্রিলিং",
      "শাওয়ার ও হেলথ ফসেটের থ্রেডে পানিরোধী সিলিং",
      "আয়না, তোয়ালে রড ও ক্যাবিনেট নিখুঁতভাবে স্থাপন",
    ],
    variants: [
      { slug: "shower-health-faucet", name: "Shower & Health Faucet Installation / Repair", nameBn: "শাওয়ার ও হেলথ ফসেট স্থাপন ও মেরামত", description: "Install or fix overhead showers, hand showers, and push showers.", descriptionBn: "ওভারহেড শাওয়ার, হ্যান্ড শাওয়ার ও পুশ শাওয়ার লাগানো বা ঠিক করা।" },
      { slug: "mirror-towel-accessories", name: "Mirror, Towel Rail & Accessories Mounting", nameBn: "আয়না, তোয়ালে রড ও এক্সেসরিজ স্থাপন", description: "Mount bathroom mirrors, shelves, and towel bars safely on tile.", descriptionBn: "বাথরুমের টাইলসে আয়না, তোয়ালে রড ও শেলফ লাগানো।" },
      { slug: "bathroom-cabinet-repair", name: "Bathroom Cabinet Repair", nameBn: "বাথরুম ক্যাবিনেট মেরামত", description: "Adjust moisture-exposed vanity doors and rusted hinges.", descriptionBn: "বাথরুমের ক্যাবিনেট ও কব্জা মেরামত।" },
    ],
  }),
  buildCatalogService({
    id: "svc-bath-waterproofing-grout",
    slug: "bathroom-grout-silicone-waterproofing",
    category: "bathroom",
    secondaryCategories: ["tiles-flooring", "masonry-construction"],
    subcategorySlug: "bathroom-waterproofing-care",
    rooms: ["bathroom"],
    title: "Bathroom Grout, Silicone Sealing & Waterproofing",
    titleBn: "বাথরুম গ্রাউট, সিলিকন সিলিং ও ওয়াটারপ্রুফিং",
    summary: "Stop bathroom floor seepage with epoxy tile regrouting, anti-mold silicone sealing around basins, and renovation assessment.",
    summaryBn: "বাথরুমের মেঝে থেকে পানি চুয়ানো বন্ধে টাইলস গ্রাউট, বেসিনে সিলিকন সিলিং এবং বাথরুম সংস্কার পরিদর্শন।",
    mediaKey: "roomBathroom",
    galleryKeys: ["svcWaterproofing"],
    durationMinutes: 90,
    pricingUnit: "CUSTOM_ASSESSMENT",
    searchAliases: ["bathroom waterproofing", "bathroom leakage", "grout repair", "silicone sealing", "bathroom renovation", "বাথরুম ওয়াটারপ্রুফিং", "গ্রাউট মেরামত", "সিলিকন সিলিং"],
    included: [
      "Moisture inspection along floor joints, drain rims, and corners",
      "Old cracked grout or peeling silicone removal before resealing",
      "Clear written scope for minor sealing vs. full waterproofing",
    ],
    includedBn: [
      "মেঝের জয়েন্ট ও ড্রেনের চারপাশে পানি চুয়ানো পরীক্ষা",
      "পুরোনো ফাটা গ্রাউট বা সিলিকন পরিষ্কার করে নতুন সিলিং",
      "ছোট সিলিং ও বড় ওয়াটারপ্রুফিং কাজের স্পষ্ট কোটেশন",
    ],
    variants: [
      { slug: "grout-silicone-sealing", name: "Tile Grout & Silicone Sealing", nameBn: "টাইলস গ্রাউট ও সিলিকন সিলিং", description: "Reseal gaps around tiles, basins, and commode bases.", descriptionBn: "টাইলস ও বেসিনের ফাঁকা অংশে নতুন গ্রাউট ও সিলিকন।" },
      { slug: "bathroom-waterproofing", name: "Bathroom Leakage & Waterproofing Assessment", nameBn: "বাথরুম লিকেজ ও ওয়াটারপ্রুফিং", description: "Inspect floor seepage affecting lower ceilings and quote treatment.", descriptionBn: "নিচের তলায় পানি চুয়ানো রোধে ওয়াটারপ্রুফিং পরিদর্শন।" },
      { slug: "bathroom-renovation-assess", name: "Bathroom Renovation Assessment", nameBn: "বাথরুম সংস্কার পরিদর্শন", description: "On-site planning for fixture upgrades, tiling, and plumbing layout.", descriptionBn: "বাথরুম আধুনিকায়ন ও সংস্কারের পরিদর্শন।" },
    ],
  }),

  // =========================================================================
  // 06 — KITCHEN SERVICES
  // =========================================================================
  buildCatalogService({
    id: "svc-kitchen-stove-hob",
    slug: "gas-electric-stove-induction-servicing",
    category: "kitchen",
    secondaryCategories: ["appliance-repair"],
    subcategorySlug: "kitchen-stoves-hoods",
    rooms: ["kitchen"],
    title: "Gas Stove, Electric Stove & Induction Servicing",
    titleBn: "গ্যাস চুলা, ইলেকট্রিক চুলা ও ইন্ডাকশন সার্ভিসিং",
    summary: "Qualified technician servicing for household gas burners, built-in kitchen hobs, electric stoves, and induction cookers.",
    summaryBn: "দক্ষ টেকনিশিয়ানের মাধ্যমে গ্যাসের চুলা, বিল্ট-ইন হব, ইলেকট্রিক স্টোভ এবং ইন্ডাকশন কুকার সার্ভিসিং।",
    mediaKey: "svcGasStove",
    galleryKeys: ["catKitchen"],
    durationMinutes: 50,
    pricingUnit: "PER_UNIT",
    requiresQualification: true,
    safetyNoticeEn: GAS_SAFETY_EN,
    safetyNoticeBn: GAS_SAFETY_BN,
    featured: true,
    searchAliases: ["gas stove", "chula", "chula noshto", "চুলা নষ্ট", "গ্যাসের চুলা", "kitchen hob", "electric stove", "induction cooker", "ইন্ডাকশন কুকার"],
    included: [
      "Burner jet cleaning, ignition check, and flame balance inspection",
      "Gas hose connection soap-bubble safety verification",
      "Induction power board or electric coil diagnostic check",
    ],
    includedBn: [
      "বার্নার পরিষ্কার, ইগনিশন ও আগুনের প্রবাহ পরীক্ষা",
      "গ্যাস পাইপ ও জয়েন্টের নিরাপত্তা লিক পরীক্ষা",
      "ইন্ডাকশন কুকার ও ইলেকট্রিক চুলার কয়েল ডায়াগনসিস",
    ],
    variants: [
      { slug: "gas-stove-hob", name: "Gas Stove & Built-In Hob Servicing", nameBn: "গ্যাসের চুলা ও হব সার্ভিসিং", description: "Qualified cleaning & repair for weak flames or auto-ignition.", descriptionBn: "গ্যাসের চুলার কম আগুন বা ইগনিশন সমস্যার পেশাদার সার্ভিসিং।" },
      { slug: "electric-induction", name: "Electric Stove & Induction Cooker Repair", nameBn: "ইলেকট্রিক চুলা ও ইন্ডাকশন কুকার মেরামত", description: "Diagnose error codes, heating faults, or touch panel issues.", descriptionBn: "ইলেকট্রিক ও ইন্ডাকশন চুলার হিটিং ও বোর্ড সমস্যা নির্ণয়।" },
    ],
  }),
  buildCatalogService({
    id: "svc-kitchen-hood-chimney",
    slug: "kitchen-hood-chimney-install-cleaning",
    category: "kitchen",
    secondaryCategories: ["home-cleaning"],
    subcategorySlug: "kitchen-stoves-hoods",
    rooms: ["kitchen"],
    title: "Kitchen Hood & Chimney Installation & Cleaning",
    titleBn: "কিচেন হুড ও চিমনি স্থাপন ও পরিষ্কার",
    summary: "Mount new range hoods, deep degrease oil-clogged baffle filters, and service chimney suction motors cleanly.",
    summaryBn: "নতুন কিচেন হুড স্থাপন, তেল জমে থাকা ফিল্টার গভীরভাবে পরিষ্কার এবং চিমনির মোটর সার্ভিসিং।",
    mediaKey: "catKitchen",
    galleryKeys: ["serviceKitchenCleaning"],
    durationMinutes: 75,
    pricingUnit: "PER_UNIT",
    searchAliases: ["kitchen hood", "chimney", "hood cleaning", "grease removal", "কিচেন হুড", "চিমনি পরিষ্কার"],
    included: [
      "Baffle or mesh filter soaking and grease removal",
      "Oil collector tray and hood canopy interior cleaning",
      "Suction airflow, lighting, and duct check",
    ],
    includedBn: [
      "ফিল্টার থেকে জমে থাকা তেল ও চর্বি পরিষ্কার",
      "অয়েল ট্রে ও হুডের ভেতরের অংশ পরিষ্কার",
      "বাতাস টানার ক্ষমতা ও ডাক্ট পরীক্ষা",
    ],
    variants: [
      { slug: "hood-cleaning-grease", name: "Kitchen Hood Cleaning & Grease Removal", nameBn: "কিচেন হুড ও তেলচিটে পরিষ্কার", description: "Deep degrease filters, blower guard, and oil tray.", descriptionBn: "হুডের ফিল্টার ও তেলের ট্রে গভীরভাবে পরিষ্কার।" },
      { slug: "hood-install-service", name: "Kitchen Hood Installation & Chimney Servicing", nameBn: "কিচেন হুড স্থাপন ও চিমনি সার্ভিসিং", description: "Mount new chimney hood or diagnose weak suction.", descriptionBn: "নতুন হুড লাগানো বা কম সাকশন মেরামত।" },
    ],
  }),
  buildCatalogService({
    id: "svc-kitchen-sink-cabinets",
    slug: "kitchen-sink-cabinet-renovation-service",
    category: "kitchen",
    secondaryCategories: ["plumbing", "carpentry"],
    subcategorySlug: "kitchen-cabinets-surfaces",
    rooms: ["kitchen"],
    title: "Kitchen Sink, Cabinet & Countertop Services",
    titleBn: "রান্নাঘরের সিঙ্ক, ক্যাবিনেট ও কাউন্টারটপ সেবা",
    summary: "Kitchen sink installation & unblocking, cabinet & drawer repairs, backsplash tiles, shelving, and renovation assessment.",
    summaryBn: "রান্নাঘরের সিঙ্ক স্থাপন ও ব্লক খোলা, ক্যাবিনেট ও ড্রয়ার মেরামত, ব্যাকস্প্ল্যাশ টাইলস এবং কিচেন সংস্কার পরামর্শ।",
    mediaKey: "roomKitchen",
    galleryKeys: ["catKitchen", "serviceCarpentry"],
    durationMinutes: 75,
    pricingUnit: "CUSTOM_ASSESSMENT",
    searchAliases: ["kitchen sink", "kitchen cabinet", "kitchen drawer", "countertop", "backsplash", "kitchen renovation", "dishwasher", "রান্নাঘরের সিঙ্ক", "কিচেন ক্যাবিনেট"],
    included: [
      "Sink bowl sealing, waste trap check, and mixer tap inspection",
      "Cabinet hinge/drawer alignment and moisture-safe fitting",
      "Clear written quote for backsplash or kitchen upgrades",
    ],
    includedBn: [
      "সিঙ্ক সিলিং, ড্রেন ট্র্যাপ ও মিক্সার ট্যাপ পরীক্ষা",
      "ক্যাবিনেটের কব্জা ও ড্রয়ার নিখুঁতভাবে ঠিক করা",
      "ব্যাকস্প্ল্যাশ টাইলস বা কিচেন সংস্কারের লিখিত কোটেশন",
    ],
    variants: [
      { slug: "kitchen-sink-service", name: "Kitchen Sink Installation, Repair & Unblocking", nameBn: "রান্নাঘরের সিঙ্ক স্থাপন ও ব্লক পরিষ্কার", description: "Install steel sinks, clear grease blocks, or stop sink leaks.", descriptionBn: "সিঙ্ক লাগানো, তেল-জমা ব্লক খোলা ও লিক বন্ধ।" },
      { slug: "kitchen-cabinet-shelf", name: "Kitchen Cabinet, Hinge, Drawer & Shelving", nameBn: "কিচেন ক্যাবিনেট, কব্জা, ড্রয়ার ও শেলফ", description: "Install or repair overhead/base cabinets and kitchen racks.", descriptionBn: "রান্নাঘরের ক্যাবিনেট, ড্রয়ার ও শেলফ স্থাপন ও মেরামত।" },
      { slug: "kitchen-counter-backsplash", name: "Countertop, Backsplash, Dishwasher & Renovation Assessment", nameBn: "কাউন্টারটপ, টাইলস, ডিশওয়াশার ও সংস্কার পরিদর্শন", description: "Assess kitchen tile repairs, dishwasher hookup, or remodeling.", descriptionBn: "কাউন্টারটপ, ব্যাকস্প্ল্যাশ টাইলস, ডিশওয়াশার ও সংস্কার পরিদর্শন।" },
    ],
  }),

  // =========================================================================
  // 07 — REFRIGERATOR SERVICES (Supplements preserved refrigerator-diagnosis)
  // =========================================================================
  buildCatalogService({
    id: "svc-fridge-repair-parts",
    slug: "refrigerator-servicing-gasket-freezer",
    category: "refrigerator",
    secondaryCategories: ["appliance-repair"],
    subcategorySlug: "fridge-components",
    rooms: ["kitchen", "dining-room"],
    title: "Refrigerator Servicing, Gasket & Deep Freezer Care",
    titleBn: "ফ্রিজ সার্ভিসিং, ডোর গ্যাসকেট ও ডিপ ফ্রিজ মেরামত",
    summary: "Complete refrigerator maintenance, thermostat & door rubber replacement, deep freezer repair, PCB/fan checks, and cleaning.",
    summaryBn: "ফ্রিজের সাধারণ সার্ভিসিং, থার্মোস্ট্যাট ও দরজার রাবার বদল, ডিপ ফ্রিজ মেরামত, পিসিবি ও ফ্যান চেক এবং ক্লিনিং।",
    mediaKey: "catRefrigerator",
    galleryKeys: ["serviceAppliance"],
    durationMinutes: 60,
    pricingUnit: "PER_UNIT",
    searchAliases: ["fridge servicing", "deep freezer", "freezer repair", "thermostat", "door gasket", "fridge light", "fridge water leak", "ice buildup", "fridge cleaning", "ডিপ ফ্রিজ", "ফ্রিজের রাবার", "ফ্রিজ মেরামত"],
    included: [
      "Condenser coil dusting, drain pan clearing, and defrost test",
      "Door seal suction test, thermostat, and internal fan check",
      "Compressor & refrigerant pressure assessment before quoting parts",
    ],
    includedBn: [
      "কনডেন্সার কয়েল ও ড্রেন ট্রে পরিষ্কার এবং ডিফ্রস্ট টেস্ট",
      "দরজার গ্যাসকেট সিল, থার্মোস্ট্যাট ও ফ্যান পরীক্ষা",
      "কম্প্রেসার ও গ্যাস পরীক্ষা করে পার্টসের স্পষ্ট কোটেশন",
    ],
    variants: [
      { slug: "fridge-general-clean-install", name: "Refrigerator General Servicing, Cleaning & Installation", nameBn: "ফ্রিজ সার্ভিসিং, ক্লিনিং ও ইনস্টলেশন", description: "Clean coils, level unit, sanitize interior, or unpack new fridge.", descriptionBn: "নতুন ফ্রিজ সেটআপ, কয়েল ও ভেতর পরিষ্কার এবং চেকআপ।" },
      { slug: "fridge-gasket-thermostat-light", name: "Door Gasket, Thermostat, Fan & Light Replacement", nameBn: "ডোর গ্যাসকেট, থার্মোস্ট্যাট, ফ্যান ও লাইট বদল", description: "Fix warm air leaks, frost buildup, or dead interior lamp.", descriptionBn: "দরজার রাবার, থার্মোস্ট্যাট, ফ্যান বা লাইট পরিবর্তন।" },
      { slug: "fridge-compressor-gas-pcb", name: "Compressor, Refrigerant & Circuit Board Assessment", nameBn: "কম্প্রেসার, গ্যাস ও সার্কিট বোর্ড পরীক্ষা", description: "Technical evaluation for inverter PCB, relay, or cooling gas.", descriptionBn: "কম্প্রেসার, রিলে, গ্যাস বা ইনভার্টার বোর্ড পরীক্ষা।" },
      { slug: "deep-freezer-servicing", name: "Deep Freezer & Chest Freezer Servicing", nameBn: "ডিপ ফ্রিজ ও চেস্ট ফ্রিজার সার্ভিসিং", description: "Cooling, ice-buildup, and seal diagnostics for deep freezers.", descriptionBn: "ডিপ ফ্রিজের কুলিং, বরফ জমা ও সিল সমস্যা সমাধান।" },
    ],
  }),

  // =========================================================================
  // 08 — WASHING MACHINE SERVICES (Supplements preserved washing-machine-diagnostics)
  // =========================================================================
  buildCatalogService({
    id: "svc-washer-install-drum-dryer",
    slug: "washing-machine-installation-servicing-cleaning",
    category: "washing-machine",
    secondaryCategories: ["appliance-repair"],
    subcategorySlug: "washer-install-check",
    rooms: ["bathroom", "balcony", "kitchen"],
    title: "Washing Machine Installation, Deep Cleaning & Repair",
    titleBn: "ওয়াশিং মেশিন ইনস্টলেশন, ডিপ ক্লিনিং ও মেরামত",
    summary: "Level installation, drum descaling wash, drainage/motor/PCB servicing for front-load, top-load, semi-auto washers, and dryers.",
    summaryBn: "ফ্রন্ট-লোড, টপ-লোড ও সেমি-অটো ওয়াশিং মেশিন স্থাপন, ড্রাম ডিপ ক্লিনিং, ড্রেন/মোটর/সার্কিট মেরামত ও ড্রায়ার সার্ভিস।",
    mediaKey: "catWashingMachine",
    galleryKeys: ["serviceAppliance"],
    durationMinutes: 60,
    pricingUnit: "PER_UNIT",
    searchAliases: ["washing machine install", "front load", "top load", "semi automatic", "drum cleaning", "washer vibration", "clothes dryer", "ওয়াশিং মেশিন লাগানো", "ওয়াশিং মেশিন পরিষ্কার"],
    included: [
      "Transit bolt removal, spirit-level feet balancing, and inlet hose fit",
      "Lint filter, detergent drawer, and rubber gasket descaling",
      "Spin, drainage, and water-leak test cycle",
    ],
    includedBn: [
      "ট্রানজিট বোল্ট খোলা, লেভেল ব্যালেন্স ও পানির লাইন সংযোগ",
      "লিন্ট ফিল্টার, ডিটারজেন্ট ট্রে ও রাবার গ্যাসকেট পরিষ্কার",
      "স্পিন, ড্রেনেজ ও লিকেজ টেস্ট",
    ],
    variants: [
      { slug: "washer-install", name: "Washing Machine Installation", nameBn: "ওয়াশিং মেশিন ইনস্টলেশন", description: "Connect inlet, drain hose, and level front or top-load units.", descriptionBn: "নতুন ওয়াশিং মেশিন সংযোগ ও লেভেলিং।" },
      { slug: "washer-deep-clean", name: "Washing Machine Deep Cleaning & Filter Wash", nameBn: "ওয়াশিং মেশিন ডিপ ক্লিনিং ও ফিল্টার ওয়াশ", description: "Remove odor, detergent scale, and trapped lint from drum & filters.", descriptionBn: "ড্রাম ও ফিল্টারের দুর্গন্ধ, ময়লা ও স্কেল পরিষ্কার।" },
      { slug: "washer-motor-drum-pcb", name: "Motor, Drum, Vibration & Circuit Servicing", nameBn: "মোটর, ড্রাম, ভাইব্রেশন ও সার্কিট সার্ভিসিং", description: "Diagnose front-load, top-load, and semi-automatic mechanical faults.", descriptionBn: "ফ্রন্ট, টপ ও সেমি-অটো মেশিনের মোটর, ড্রাম ও বোর্ড মেরামত।" },
      { slug: "clothes-dryer-service", name: "Clothes Dryer Servicing", nameBn: "ক্লথ ড্রায়ার সার্ভিসিং", description: "Inspect heating element, belt, and airflow on home dryers.", descriptionBn: "কাপড় শুকানোর ড্রায়ারের হিটিং ও বেল্ট পরীক্ষা।" },
    ],
  }),

  // =========================================================================
  // 09 — HOME APPLIANCE SERVICES (Supplements preserved appliance services)
  // =========================================================================
  buildCatalogService({
    id: "svc-app-small-kitchen",
    slug: "small-kitchen-appliance-repair",
    category: "appliance-repair",
    secondaryCategories: ["kitchen"],
    subcategorySlug: "small-kitchen-appliances",
    rooms: ["kitchen"],
    title: "Small Kitchen Appliance Servicing",
    titleBn: "ছোট রান্নাঘরের যন্ত্রপাতি মেরামত",
    summary: "Troubleshooting and repair for rice cookers, electric ovens, blenders, mixer grinders, kettles, toasters, air fryers, and pressure cookers.",
    summaryBn: "রাইস কুকার, ইলেকট্রিক ওভেন, ব্লেন্ডার, মিক্সার গ্রাইন্ডার, ইলেকট্রিক কেটলি, টোস্টার, এয়ার ফ্রায়ার ও প্রেশার কুকার সার্ভিসিং।",
    mediaKey: "svcMicrowaveOven",
    galleryKeys: ["serviceAppliance"],
    durationMinutes: 45,
    pricingUnit: "PER_ITEM",
    searchAliases: ["rice cooker", "blender", "mixer grinder", "electric kettle", "toaster", "air fryer", "pressure cooker", "coffee machine", "sandwich maker", "food processor", "juicer", "electric oven", "রাইস কুকার", "ব্লেন্ডার", "ইলেকট্রিক কেটলি", "ওভেন"],
    included: [
      "Power supply, thermal fuse, and safety switch testing",
      "Motor bush, blade coupler, or heating element check",
      "Safe heat and operational verification before handover",
    ],
    includedBn: [
      "পাওয়ার সাপ্লাই, থার্মাল ফিউজ ও সেফটি সুইচ পরীক্ষা",
      "মোটর বুশ, কাপলার বা হিটিং এলিমেন্ট যাচাই",
      "নিরাপদ তাপমাত্রা ও কার্যকারিতা পরীক্ষা",
    ],
    variants: [
      { slug: "rice-pressure-cooker", name: "Rice Cooker & Pressure Cooker Servicing", nameBn: "রাইস কুকার ও প্রেশার কুকার সার্ভিসিং", description: "Check thermostat, gasket safety valve, and heating plate.", descriptionBn: "রাইস কুকারের থার্মোস্ট্যাট ও প্রেশার কুকারের সেফটি ভালভ পরীক্ষা।" },
      { slug: "blender-mixer-juicer", name: "Blender, Mixer Grinder, Juicer & Food Processor", nameBn: "ব্লেন্ডার, মিক্সার গ্রাইন্ডার ও জুসার মেরামত", description: "Fix jammed jar blades, couplers, carbon brushes, or motors.", descriptionBn: "জ্যাম ব্লেড, কাপলার, কার্বন ব্রাশ বা মোটর মেরামত।" },
      { slug: "oven-airfryer-kettle", name: "Electric Oven, Air Fryer, Kettle, Toaster & Coffee Maker", nameBn: "ইলেকট্রিক ওভেন, এয়ার ফ্রায়ার, কেটলি ও টোস্টার", description: "Diagnose heating coils, timers, and power switches.", descriptionBn: "ওভেন, এয়ার ফ্রায়ার, কেটলি, স্যান্ডউইচ ও কফি মেকার পরীক্ষা।" },
    ],
  }),
  buildCatalogService({
    id: "svc-app-home-comfort",
    slug: "iron-vacuum-air-cooler-sewing-servicing",
    category: "appliance-repair",
    subcategorySlug: "home-comfort-appliances",
    rooms: ["living-room", "bedroom", "entire-home"],
    title: "Air Cooler, Air Purifier, Vacuum, Iron & Sewing Machine",
    titleBn: "এয়ার কুলার, পিউরিফায়ার, ভ্যাকুয়াম, ইস্ত্রি ও সেলাই মেশিন",
    summary: "Home servicing for air coolers, air purifiers, room heaters, vacuum cleaners, garment irons, hair dryers, and sewing machines.",
    summaryBn: "এয়ার কুলার, এয়ার পিউরিফায়ার, রুম হিটার, ভ্যাকুয়াম ক্লিনার, ইস্ত্রি, হেয়ার ড্রায়ার এবং সেলাই মেশিন সার্ভিসিং।",
    mediaKey: "serviceAppliance",
    durationMinutes: 50,
    pricingUnit: "PER_ITEM",
    searchAliases: ["iron repair", "vacuum cleaner", "air cooler", "air purifier", "electric heater", "hair dryer", "sewing machine", "ইস্ত্রি মেরামত", "এয়ার কুলার", "ভ্যাকুয়াম ক্লিনার", "সেলাই মেশিন"],
    included: [
      "Electrical safety, cord integrity, and motor/pump testing",
      "Filter, cooling pad, or suction path inspection",
      "Lubrication and timing check for household sewing machines",
    ],
    includedBn: [
      "বৈদ্যুতিক নিরাপত্তা, তার ও মোটর/পাম্প পরীক্ষা",
      "ফিল্টার, কুলিং প্যাড বা সাকশন পথ পরিদর্শন",
      "সেলাই মেশিনের লুব্রিকেশন ও সেলাই অ্যালাইনমেন্ট পরীক্ষা",
    ],
    variants: [
      { slug: "air-cooler-purifier-heater", name: "Air Cooler, Air Purifier & Room Heater Servicing", nameBn: "এয়ার কুলার, পিউরিফায়ার ও রুম হিটার", description: "Check water pump, pads, HEPA filters, or heating elements.", descriptionBn: "পানির পাম্প, প্যাড, ফিল্টার বা হিটিং এলিমেন্ট সার্ভিসিং।" },
      { slug: "vacuum-iron-hairdryer", name: "Vacuum Cleaner, Iron & Hair Dryer Repair", nameBn: "ভ্যাকুয়াম ক্লিনার, ইস্ত্রি ও হেয়ার ড্রায়ার মেরামত", description: "Troubleshoot thermostat, steam plate, or suction motor faults.", descriptionBn: "থার্মোস্ট্যাট, স্টিম প্লেট বা সাকশন মোটর মেরামত।" },
      { slug: "sewing-machine-service", name: "Sewing Machine Servicing", nameBn: "সেলাই মেশিন সার্ভিসিং", description: "Oiling, tension calibration, belt, and pedal inspection.", descriptionBn: "সেলাই মেশিনে তেল দেওয়া, টেনশন ঠিক করা ও মোটর পরীক্ষা।" },
    ],
  }),

  // =========================================================================
  // 10 — WATER PURIFIER SERVICES
  // =========================================================================
  buildCatalogService({
    id: "svc-purifier-ro-service",
    slug: "ro-water-purifier-install-filter-service",
    category: "water-purifier",
    secondaryCategories: ["kitchen", "plumbing"],
    subcategorySlug: "ro-filter-service",
    rooms: ["kitchen", "dining-room"],
    title: "RO Water Purifier Installation & Filter Servicing",
    titleBn: "RO ওয়াটার পিউরিফায়ার স্থাপন ও ফিল্টার সার্ভিসিং",
    summary: "Wall mounting, relocation, sediment/carbon cartridge & RO membrane replacement, booster pump check, and water dispenser cleaning.",
    summaryBn: "ওয়াটার পিউরিফায়ার স্থাপন ও স্থানান্তর, ফিল্টার কার্টিজ ও RO মেমব্রেন বদল, পাম্প সার্ভিসিং এবং ওয়াটার ডিসপেন্সার ক্লিনিং।",
    mediaKey: "catWaterPurifier",
    galleryKeys: ["catKitchen"],
    durationMinutes: 50,
    pricingUnit: "PER_UNIT",
    featured: true,
    searchAliases: ["water purifier", "ro purifier", "ro membrane", "filter cartridge", "water filter", "water dispenser", "ওয়াটার পিউরিফায়ার", "পানির ফিল্টার", "ডিসপেন্সার"],
    included: [
      "Input TDS & flow inspection and housing sanitization",
      "Cartridge, membrane, or connector leak check",
      "Clean flushing cycle before drinking use",
    ],
    includedBn: [
      "পানির প্রবাহ ও ফিল্টার হাউজিং পরিষ্কার",
      "কার্টিজ, মেমব্রেন ও সংযোগস্থলের লিক পরীক্ষা",
      "ব্যবহারের আগে নিরাপদ ফ্লাশিং সাইকেল",
    ],
    variants: [
      { slug: "purifier-install-relocate", name: "Water Purifier Installation & Relocation", nameBn: "ওয়াটার পিউরিফায়ার স্থাপন ও স্থানান্তর", description: "Mount purifier, connect feed valve, and flush lines.", descriptionBn: "পিউরিফায়ার স্থাপন, পানির সংযোগ ও ফ্লাশিং।" },
      { slug: "ro-cartridge-membrane", name: "RO Servicing, Cartridge & Membrane Replacement", nameBn: "RO সার্ভিস, কার্টিজ ও মেমব্রেন বদল", description: "Replace sediment, carbon, and RO filters cleanly.", descriptionBn: "সেডিমেন্ট, কার্বন ও RO মেমব্রেন পরিবর্তন।" },
      { slug: "purifier-pump-leak", name: "Purifier Leakage, Pump & Filtration Assessment", nameBn: "পিউরিফায়ার লিকেজ, পাম্প ও সিস্টেম পরীক্ষা", description: "Fix dripping elbows, weak booster pump, or slow output.", descriptionBn: "পানি পড়া, পাম্পের সমস্যা বা ধীর প্রবাহ সমাধান।" },
      { slug: "water-dispenser-care", name: "Water Dispenser Servicing & Cleaning", nameBn: "ওয়াটার ডিসপেন্সার সার্ভিসিং ও ক্লিনিং", description: "Descaling, hot/cold tank cleaning, and tap check.", descriptionBn: "হট ও কোল্ড ট্যাংক পরিষ্কার এবং ট্যাপ সার্ভিসিং।" },
    ],
  }),
];
