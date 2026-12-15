import type {
  ServiceAvailabilityTier,
  ServiceCategory,
  ServiceCategorySlug,
  ServiceItem,
} from "@/types/domain";
import { STANDARD_INSPECTION_FEE_BDT } from "./service-pricing";

const ALL_SYLHET_SAMPLE_AREAS = [
  "zindabazar",
  "ambarkhana",
  "uposhohor",
  "subidbazar",
  "mirabazar",
  "shibganj",
  "tilagor",
  "pathantula",
  "akhalia",
];

const CENTRAL_SYLHET_SAMPLE_AREAS = [
  "zindabazar",
  "ambarkhana",
  "uposhohor",
  "subidbazar",
  "mirabazar",
  "shibganj",
];

export const AVAILABILITY_LABELS: Record<ServiceAvailabilityTier, string> = {
  "same-day": "Same-day slot (sample)",
  "next-day": "Next-day slot (sample)",
  scheduled: "Scheduled visit",
};

export const AVAILABILITY_LABELS_BN: Record<ServiceAvailabilityTier, string> = {
  "same-day": "একই দিনের স্লট (নমুনা)",
  "next-day": "পরের দিনের স্লট (নমুনা)",
  scheduled: "নির্ধারিত পরিদর্শন",
};

/**
 * Typed frontend catalog for Nearfix Sylhet home services.
 * All figures are editable demonstration estimates in BDT (৳), not production prices.
 */
export const MOCK_SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    slug: "electrical",
    name: "Electrical Services",
    nameBn: "বৈদ্যুতিক সেবা",
    shortDescription:
      "Switch and socket repairs, ceiling fan and light fitting, and safe switchboard inspection.",
    shortDescriptionBn:
      "সুইচ ও সকেট মেরামত, সিলিং ফ্যান ও লাইট স্থাপন এবং নিরাপদ সুইচবোর্ড পরিদর্শন।",
    imageSrc: "/images/services/electrical-panel.jpg",
    imageAlt:
      "Technician testing and aligning a wall-mounted electrical switchboard with insulated tools",
  },
  {
    slug: "plumbing",
    name: "Plumbing Services",
    nameBn: "প্লাম্বিং সেবা",
    shortDescription:
      "Water tap repairs, minor pipe leaks, drain clearing, and bathroom fixture servicing.",
    shortDescriptionBn:
      "পানির ট্যাপ মেরামত, পাইপ লিক ঠিক করা, ড্রেন পরিষ্কার এবং বাথরুম ফিটিংস সার্ভিসিং।",
    imageSrc: "/images/services/plumbing-sink.jpg",
    imageAlt:
      "Technician adjusting a brushed-steel kitchen sink mixer faucet with a wrench",
  },
  {
    slug: "ac-repair",
    name: "AC Servicing & Repair",
    nameBn: "এসি সার্ভিসিং ও মেরামত",
    shortDescription:
      "Basic and master AC servicing, cooling diagnosis, and clean split AC installation.",
    shortDescriptionBn:
      "বেসিক ও মাস্টার এসি সার্ভিসিং, কুলিং সমস্যা নির্ণয় এবং নিখুঁত স্প্লিট এসি স্থাপন।",
    imageSrc: "/images/services/ac-servicing.jpg",
    imageAlt:
      "Wall-mounted split air conditioner unit undergoing indoor coil servicing",
  },
  {
    slug: "home-cleaning",
    name: "Home Cleaning",
    nameBn: "বাসাবাড়ি পরিষ্কার",
    shortDescription:
      "Practical bathroom cleaning, kitchen degreasing, and custom full-home cleaning quotes.",
    shortDescriptionBn:
      "বাথরুম পরিষ্কার, রান্নাঘরের তেলচিটে দূর করা এবং সম্পূর্ণ বাসাবাড়ি পরিষ্কারের কোটেশন।",
    imageSrc: "/images/services/home-cleaning.jpg",
    imageAlt:
      "Sunlit apartment kitchen counter detailed with clean microfiber cloths and tidy tools",
  },
  {
    slug: "appliance-repair",
    name: "Appliance Repair",
    nameBn: "অ্যাপ্লায়েন্স মেরামত",
    shortDescription:
      "At-home diagnosis for refrigerators, washing machines, water geysers, and microwaves.",
    shortDescriptionBn:
      "ফ্রিজ, ওয়াশিং মেশিন, গিজার এবং মাইক্রোওয়েভ ওভেনের বাসায় গিয়ে সমস্যা নির্ণয় ও মেরামত।",
    imageSrc: "/images/services/appliance-repair.jpg",
    imageAlt:
      "Technician inspecting a front-loading washing machine in an apartment utility area",
  },
  {
    slug: "painting",
    name: "Painting Services",
    nameBn: "রং করার সেবা",
    shortDescription:
      "Targeted wall paint touch-ups, damp-patch prep, and room repainting quotes.",
    shortDescriptionBn:
      "দেয়ালের রং টাচ-আপ, ড্যাম্প বা স্যাঁতসেঁতে অংশ মেরামত এবং রুম রং করার কোটেশন।",
    imageSrc: "/images/services/painting-wall.jpg",
    imageAlt:
      "Freshly rolled warm-alabaster apartment wall with masked trim and canvas drop cloth",
  },
  {
    slug: "carpentry",
    name: "Carpentry Services",
    nameBn: "কাঠমিস্ত্রির সেবা",
    shortDescription:
      "Minor furniture repairs, door and cabinet hinges, locks, and shelf or curtain mounting.",
    shortDescriptionBn:
      "ছোটখাটো আসবাবপত্র মেরামত, দরজা ও কেবিনেটের কব্জা, তালা এবং শেলফ বা পর্দা স্থাপন।",
    imageSrc: "/images/services/carpentry-wood.jpg",
    imageAlt:
      "Carpenter adjusting a concealed metal hinge on a solid teak wooden cabinet door inside a bright home",
  },
  {
    slug: "pest-control",
    name: "Pest Control",
    nameBn: "পোকামাকড় দমন",
    shortDescription:
      "Low-odor kitchen gel treatments and full-home ant and cockroach prevention quotes.",
    shortDescriptionBn:
      "কম গন্ধযুক্ত কিচেন জেল ট্রিটমেন্ট এবং সম্পূর্ণ বাসাবাড়িতে পিঁপড়া ও তেলাপোকা দমন।",
    imageSrc: "/images/services/pest-control.jpg",
    imageAlt:
      "Technician in protective gloves applying precision gel treatment along a clean kitchen cabinet corner",
  },
];

export const MOCK_SAMPLE_SERVICES: ServiceItem[] = [
  // =========================================================================
  // AC REPAIR
  // =========================================================================
  {
    id: "svc-ac-basic-wash",
    slug: "ac-basic-servicing",
    category: "ac-repair",
    title: "AC Basic Servicing",
    titleBn: "এসি বেসিক সার্ভিসিং",
    summary:
      "Indoor filter wash, light dry-brush coil dusting, drain tray check, and airflow verification for split or window ACs.",
    detailedDescription:
      "Ideal for routine mid-season upkeep when your air conditioner cools steadily but needs filter cleaning and airflow maintenance. Covers indoor filter washing, front louver wipe-down, drain line check, and cooling outlet verification.",
    imageSrc: "/images/hero/ac-technician-main.jpg",
    imageAlt:
      "Technician checking airflow and cleaning filters on a split air conditioner in a sunlit room",
    estimatedMinBDT: 800,
    estimatedMaxBDT: 800,
    pricingModel: "fixed",
    materialsExcluded: true,
    inspectionFeeIncluded: true,
    durationMinutes: 45,
    pricingNote:
      "Fixed demo estimate per 1–2 ton unit. Materials, spare parts, or refrigerant are excluded and require your approval.",
    availabilityTier: "same-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    featured: true,
    included: [
      "Indoor mesh filter removal, wash, and drying",
      "Indoor louver and blower exterior dusting",
      "Condensate drain check and airflow verification",
      "Basic cooling temperature and remote response check",
    ],
    notIncluded: [
      "High-pressure wet foam wash of coils (book AC Master Servicing)",
      "Refrigerant (gas) top-up, leak pressure testing, or spare parts",
      "PCB or capacitor replacement",
    ],
    preparationSteps: [
      "Keep the AC remote handy and clear small items directly beneath the indoor unit.",
      "Ensure nearby bathroom or basin tap access for rinsing removable filters.",
    ],
    pricingExplanation: [
      {
        label: "Fixed labor estimate",
        detail: "৳800 demo labor estimate per unit. No separate ৳300 inspection fee is added when servicing is carried out.",
      },
      {
        label: "Materials & additional work",
        detail: "Replacement parts, capacitors, or gas refills are excluded and always quoted for your approval before work starts.",
      },
    ],
    faqs: [
      {
        id: "ac-basic-vs-master",
        question: "When should I choose AC Basic vs. AC Master Servicing?",
        answer:
          "Choose AC Basic Servicing (৳800) for regular filter upkeep during the season. Choose AC Master Servicing (৳1,200) if airflow is weak, dust is packed deep inside the coil, or the unit has not been washed for 6+ months.",
      },
    ],
  },
  {
    id: "svc-ac-master-wash",
    slug: "split-ac-master-service",
    category: "ac-repair",
    title: "AC Master Servicing",
    titleBn: "এসি মাস্টার সার্ভিসিং",
    summary:
      "Deep indoor and outdoor coil wash with waterproof catch jacket, condensate drain flush, and cooling performance check.",
    detailedDescription:
      "Built for Sylhet's humid summers and seasonal dust accumulation. A technician fits a protective wash jacket around the indoor unit, washes indoor and accessible outdoor coils, clears blocked condensate pipes, and checks cooling output before wrap-up.",
    imageSrc: "/images/services/ac-servicing.jpg",
    imageAlt:
      "Technician performing indoor coil jet-washing on a wall-mounted split AC unit",
    estimatedMinBDT: 1200,
    estimatedMaxBDT: 1200,
    pricingModel: "fixed",
    materialsExcluded: true,
    inspectionFeeIncluded: true,
    durationMinutes: 75,
    pricingNote:
      "Fixed demo estimate per split unit. Inspection is included; gas or spare parts are excluded unless approved on site.",
    availabilityTier: "same-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    featured: true,
    included: [
      "Indoor filter removal, detergent wash, and drying",
      "Evaporator coil jet/foam wash with waterproof catch jacket",
      "Outdoor condenser fin rinse where safely accessible",
      "Drain pipe flush to clear indoor dripping",
      "Outlet air temperature and electrical current check",
    ],
    notIncluded: [
      "Refrigerant (gas) refill or nitrogen leak pressure testing",
      "Capacitor, sensor, fan motor, or PCB replacement",
      "External scaffolding or rope work for unreachable outdoor brackets",
    ],
    preparationSteps: [
      "Ensure access to a nearby water tap and power socket for the wash pump.",
      "Move fragile electronics, bedding, or curtains directly underneath the indoor unit.",
      "Inform building security if outdoor unit entry requires rooftop or service-shaft access.",
    ],
    pricingExplanation: [
      {
        label: "Fixed labor estimate",
        detail: "৳1,200 demo labor estimate per 1–2 ton split unit. Inspection is already included (no extra ৳300 inspection charge).",
      },
      {
        label: "Parts & gas exclusion",
        detail: "Refrigerant or replacement components are excluded and require your explicit approval before installation.",
      },
    ],
    faqs: [
      {
        id: "ac-wash-water",
        question: "Will coil washing wet my bedroom walls or furniture?",
        answer:
          "Technicians fit a protective wash jacket around the indoor unit to channel rinse water into a bucket. Clearing small items under the unit keeps the room clean.",
      },
      {
        id: "ac-wash-gas",
        question: "Does AC Master Servicing include gas refill?",
        answer:
          "No. Refrigerant is only needed if a leak or low pressure is found. The technician confirms findings and quotes gas work separately for your approval.",
      },
    ],
  },
  {
    id: "svc-ac-cooling-check",
    slug: "ac-cooling-fault-diagnosis",
    category: "ac-repair",
    title: "AC Diagnosis",
    titleBn: "এসি সমস্যা নির্ণয় (ডায়াগনসিস)",
    summary:
      "Technical fault-finding for weak cooling, compressor tripping, water leaks, error codes, or unusual AC noise.",
    detailedDescription:
      "Dedicated diagnostic visit when your AC runs without cooling, shuts off early, flashes error lights, or trips the breaker. Includes amp-draw testing, capacitor and sensor inspection, and a clear repair quote before any work proceeds.",
    imageSrc: "/images/hero/ac-technician-main.jpg",
    imageAlt:
      "Technician testing airflow and electrical load of a split air conditioner",
    estimatedMinBDT: 500,
    estimatedMaxBDT: 500,
    pricingModel: "inspection",
    materialsExcluded: true,
    inspectionFeeIncluded: true,
    durationMinutes: 45,
    pricingNote:
      "Fixed demo diagnosis fee (৳500). Not billed twice if folded into an approved repair quote; parts and gas excluded.",
    availabilityTier: "same-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    included: [
      "Compressor amp draw and capacitor health testing",
      "Refrigerant pressure check where service valves are accessible",
      "Indoor sensor, swing motor, and error-code diagnosis",
      "Written on-site estimate for any required repair or spare parts",
    ],
    notIncluded: [
      "Full coil jet wash (book AC Master Servicing)",
      "Replacement capacitors, flare nuts, copper piping, PCB work, or refrigerant",
      "Uninstallation or wall re-mounting",
    ],
    preparationSteps: [
      "Keep the AC remote handy and note any error codes displayed on the indoor unit.",
      "Ensure access to the apartment AC breaker inside the distribution board.",
    ],
    pricingExplanation: [
      {
        label: "Diagnosis fee",
        detail: "৳500 covers specialist AC troubleshooting and fault identification (no additional ৳300 general inspection fee).",
      },
      {
        label: "Approval before repair",
        detail: "Any part replacement or gas refill is quoted clearly on site and proceeds only after your approval.",
      },
    ],
    faqs: [
      {
        id: "ac-diag-same-visit",
        question: "Will I pay another inspection fee if I approve the repair?",
        answer:
          "No. Inspection is never charged twice when you approve the repair quote from the same visit.",
      },
    ],
  },
  {
    id: "svc-ac-installation",
    slug: "ac-installation",
    category: "ac-repair",
    title: "AC Installation",
    titleBn: "এসি ইনস্টলেশন",
    summary:
      "Indoor wall-plate mounting, outdoor bracket fitting, copper pipe flaring, vacuum/leak check, and power test.",
    detailedDescription:
      "Clean, level split AC installation for Sylhet apartments and residences. Covers indoor bracket mounting, core-hole routing through standard walls, outdoor condenser placement, flare connections, and full test run.",
    imageSrc: "/images/services/ac-servicing.jpg",
    imageAlt:
      "Split air conditioner mounted cleanly on a bright interior wall",
    estimatedMinBDT: 1800,
    estimatedMaxBDT: 2500,
    pricingModel: "range",
    materialsExcluded: true,
    inspectionFeeIncluded: true,
    durationMinutes: 150,
    pricingNote:
      "Demo labor range (৳1,800–৳2,500) depending on tonnage and mounting height. Copper pipe, angle brackets, and cables excluded.",
    availabilityTier: "next-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    included: [
      "Spirit-level indoor plate and unit mounting",
      "Standard outdoor condenser mounting on accessible balcony or ledge",
      "Copper pipe flaring, drain pipe connection, and joint leak check",
      "Test run and cooling output verification",
    ],
    notIncluded: [
      "Extra copper tubing, insulation foam, power cable, or outdoor wall brackets",
      "Heavy masonry core cutting through reinforced concrete beams",
      "High-rise external rope rigging or scaffolding",
    ],
    preparationSteps: [
      "Confirm wall placement and dedicated AC power point availability before installation.",
      "Verify whether standard box-included copper pipe length reaches your outdoor ledge.",
    ],
    pricingExplanation: [
      {
        label: "Demo installation range",
        detail: "৳1,800–৳2,500 based on unit tonnage (1–2 ton) and outdoor bracket accessibility.",
      },
      {
        label: "Materials excluded",
        detail: "Outdoor steel angles, extra copper pipe per foot, drain hose, or circuit breakers are billed separately upon approval.",
      },
    ],
    faqs: [
      {
        id: "ac-install-materials",
        question: "Are outdoor wall brackets and extra copper pipe included?",
        answer:
          "No. Standard labor covers installation using the kit supplied with the AC. Extra pipe, insulation, or brackets are confirmed with you before fitting.",
      },
    ],
  },

  // =========================================================================
  // ELECTRICAL
  // =========================================================================
  {
    id: "svc-elec-switch-socket",
    slug: "switch-socket-repair",
    category: "electrical",
    title: "Switch & Socket Repair",
    titleBn: "সুইচ ও সকেট মেরামত",
    summary:
      "Fix loose or sparking wall switches, power sockets, multi-plug points, and worn modular plates safely.",
    detailedDescription:
      "Quick, tidy repair or replacement labor for faulty light switches, loose 3-pin sockets, warm power outlets, or cracked switchboard plates. Tested for proper polarity and snug terminal connections.",
    imageSrc: "/images/services/electrical-panel.jpg",
    imageAlt:
      "Electrician carefully servicing a modular wall switchboard with insulated screwdrivers",
    estimatedMinBDT: 250,
    estimatedMaxBDT: 350,
    pricingModel: "range",
    materialsExcluded: true,
    inspectionFeeIncluded: true,
    durationMinutes: 35,
    pricingNote:
      "Demo labor estimate for 1–2 switches or sockets. Replacement switches, sockets, or plates are excluded.",
    availabilityTier: "same-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    featured: true,
    included: [
      "Isolation of affected circuit and terminal safety check",
      "Repair or replacement labor for 1–2 standard switches or sockets",
      "Voltage and polarity test after reassembly",
    ],
    notIncluded: [
      "Cost of replacement switches, power sockets, or gang boxes",
      "Full room rewiring or masonry wall cutting",
    ],
    preparationSteps: [
      "Keep replacement switches ready if you want a specific brand match, or ask the technician to confirm local market cost first.",
      "Ensure access to the apartment circuit breaker box.",
    ],
    pricingExplanation: [
      {
        label: "Demo labor range",
        detail: "৳250–৳350 covers repair or swap labor for 1–2 standard points (inspection included—no extra ৳300 charge).",
      },
      {
        label: "Hardware & extra points",
        detail: "Switch hardware and additional points beyond 2 are confirmed with you before work proceeds.",
      },
    ],
    faqs: [
      {
        id: "switch-parts",
        question: "Are new switches or sockets included in ৳250–৳350?",
        answer:
          "No. The estimate covers electrician labor. You can supply matching switches yourself or approve the parts cost on site.",
      },
    ],
  },
  {
    id: "svc-elec-light-install",
    slug: "light-installation",
    category: "electrical",
    title: "Light Installation",
    titleBn: "লাইট ইনস্টলেশন",
    summary:
      "Install LED tube lights, wall sconces, panel lights, holders, or replace faulty ballasts and drivers.",
    detailedDescription:
      "Clean, level fitting for household indoor lighting—covering LED battens, ceiling panel lights, balcony bulkheads, and lamp holders using insulated tools and clean wire joints.",
    imageSrc: "/images/services/electrical-outlet.jpg",
    imageAlt:
      "Electrician verifying residential lighting wiring inside a Sylhet apartment",
    estimatedMinBDT: 250,
    estimatedMaxBDT: 350,
    pricingModel: "range",
    materialsExcluded: true,
    inspectionFeeIncluded: true,
    durationMinutes: 35,
    pricingNote:
      "Demo labor estimate for 1–2 standard light fixtures. Light fittings, bulbs, and wall plugs are excluded.",
    availabilityTier: "same-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    included: [
      "Mounting and wiring of 1–2 standard LED tube, holder, or wall lights",
      "Switch response and insulation check",
      "Tidy wipe-up of minor drilling dust",
    ],
    notIncluded: [
      "Heavy multi-tier chandeliers or false-ceiling gypsum cutting",
      "Cost of light fixtures, drivers, or new conduit wiring",
    ],
    preparationSteps: [
      "Keep new light fixtures and mounting screws unboxed and ready.",
      "Clear furniture directly underneath the installation spot.",
    ],
    pricingExplanation: [
      {
        label: "Demo labor range",
        detail: "৳250–৳350 for 1–2 standard household fixtures (inspection included—no duplicate inspection fee).",
      },
      {
        label: "Additional fixtures",
        detail: "Extra light points or decorative fixtures are confirmed up front before starting.",
      },
    ],
    faqs: [
      {
        id: "light-multiple",
        question: "Can I book multiple lights in the same visit?",
        answer:
          "Yes. Select the quantity in Step 1 of the booking flow or list total fixtures in your issue notes for a clear on-site confirmation.",
      },
    ],
  },
  {
    id: "svc-elec-fan-light",
    slug: "ceiling-fan-light-fixture-installation",
    category: "electrical",
    title: "Ceiling Fan Installation",
    titleBn: "সিলিং ফ্যান ইনস্টলেশন",
    summary:
      "Mount ceiling fans, wire regulators, replace weak fan capacitors, and check for smooth wobble-free operation.",
    detailedDescription:
      "Safe installation and assembly for standard ceiling fans in Sylhet bedrooms and living areas. Includes hook check, downrod assembly, regulator wiring inside the existing switchboard, and balance check.",
    imageSrc: "/images/services/electrical-outlet.jpg",
    imageAlt:
      "Technician testing electrical connections cleanly inside a contemporary Sylhet apartment",
    estimatedMinBDT: 350,
    estimatedMaxBDT: 500,
    pricingModel: "range",
    materialsExcluded: true,
    inspectionFeeIncluded: true,
    durationMinutes: 45,
    pricingNote:
      "Demo labor estimate per ceiling fan (৳350–৳500). Fan unit, regulator, and capacitor parts are excluded.",
    availabilityTier: "same-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    included: [
      "Fan blade assembly, canopy fitting, and ceiling hook mounting",
      "Regulator connection inside existing switchboard",
      "Speed test and wobble check before completion",
    ],
    notIncluded: [
      "Structural ceiling hook welding or false-ceiling cutting",
      "Cost of ceiling fan, regulator, or replacement capacitor",
    ],
    preparationSteps: [
      "Keep the boxed fan, blades, and mounting bolt kit ready on site.",
      "Mention in booking notes if ceiling height exceeds 10 feet so a taller ladder is coordinated.",
    ],
    pricingExplanation: [
      {
        label: "Demo labor range",
        detail: "৳350–৳500 per ceiling fan depending on regulator fitting and ceiling height.",
      },
      {
        label: "Materials excluded",
        detail: "Regulators, capacitors, or extended downrods are billed separately only if needed and approved.",
      },
    ],
    faqs: [
      {
        id: "elec-fan-ladder",
        question: "Does the electrician bring a ladder?",
        answer:
          "For standard apartment ceilings up to 10 feet, technicians coordinate a step ladder when noted during booking.",
      },
    ],
  },
  {
    id: "svc-elec-inspection",
    slug: "electrical-fault-diagnosis",
    category: "electrical",
    title: "Switchboard Inspection",
    titleBn: "সুইচবোর্ড ও সার্কিট চেকআপ",
    summary:
      "Trace frequent breaker trips, test apartment switchboard terminals, check earthing, and isolate circuit faults.",
    detailedDescription:
      "Thorough electrical inspection for flickering circuits, warm switchboards, or MCB breakers tripping under normal load. Uses insulated test meters to pinpoint loose neutrals, overloaded lines, or worn breakers safely.",
    imageSrc: "/images/services/electrical-panel.jpg",
    imageAlt:
      "Electrician testing a modular wall switchboard with insulated tools",
    estimatedMinBDT: 350,
    estimatedMaxBDT: 600,
    pricingModel: "range",
    materialsExcluded: true,
    inspectionFeeIncluded: true,
    durationMinutes: 50,
    pricingNote:
      "Demo labor range (৳350–৳600). Inspection included; replacement MCBs, switches, or cables excluded.",
    availabilityTier: "same-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    featured: true,
    included: [
      "Voltage, continuity, and circuit load testing across affected lines",
      "Distribution board (DB) breaker terminal tightening",
      "Earthing and residual trip safety check",
      "Clear scope and parts quote if hardware replacement is needed",
    ],
    notIncluded: [
      "Concealed full-apartment rewiring or wall chasing",
      "Utility meter or external pole line work",
      "Replacement MCBs, RCCBs, modular switches, or heavy cables",
    ],
    preparationSteps: [
      "Keep the main distribution board unlocked and clear of obstructions.",
      "Note which appliance or room triggers the breaker trip if intermittent.",
    ],
    pricingExplanation: [
      {
        label: "Demo inspection & servicing range",
        detail: "৳350–৳600 covers switchboard diagnostics and terminal tightening (no duplicate ৳300 inspection fee).",
      },
      {
        label: "Hardware sourcing",
        detail: "Replacement breakers or switches are excluded and approved by you before purchase or fitting.",
      },
    ],
    faqs: [
      {
        id: "elec-power-off",
        question: "Will power to my whole home need to be turned off?",
        answer:
          "Usually only the affected room or circuit breaker is switched off during work. Brief main shutoff is only needed when inspecting the main isolator.",
      },
    ],
  },
  {
    id: "svc-tech-inspection",
    slug: "technician-general-inspection",
    category: "electrical",
    title: "Technician Inspection",
    titleBn: "টেকনিশিয়ান পরিদর্শন ভিজিট",
    summary:
      "Book a standalone on-site visit to assess an electrical, plumbing, or household issue and receive a written work quote.",
    detailedDescription:
      "Not sure what repair or spare parts your home issue requires? Request a transparent ৳300 technician inspection visit. The technician diagnoses the fault on site and gives you an itemized labor and parts estimate with no obligation to proceed.",
    imageSrc: "/images/services/electrical-outlet.jpg",
    imageAlt:
      "Home service technician reviewing an on-site inspection checklist with a homeowner",
    estimatedMinBDT: STANDARD_INSPECTION_FEE_BDT,
    estimatedMaxBDT: STANDARD_INSPECTION_FEE_BDT,
    pricingModel: "inspection",
    materialsExcluded: true,
    inspectionFeeIncluded: true,
    durationMinutes: 30,
    pricingNote:
      "Fixed demo inspection fee (৳300). Never charged twice when folded into an approved repair on the same visit.",
    availabilityTier: "same-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    included: [
      "On-site visual and meter/tool assessment of the reported fault",
      "Clear explanation of root cause and repair options",
      "Written labor and estimated materials quote before any work begins",
    ],
    notIncluded: [
      "Repair labor or installation work beyond initial inspection",
      "Spare parts, fittings, or consumables",
    ],
    preparationSteps: [
      "Describe the symptom briefly in your booking notes so the right trade technician is assigned.",
      "Ensure access to the affected room, switchboard, or water shutoff valve.",
    ],
    pricingExplanation: [
      {
        label: "Standard inspection fee",
        detail: `৳${STANDARD_INSPECTION_FEE_BDT} covers the technician's travel and diagnostic assessment in Sylhet.`,
      },
      {
        label: "No double charging",
        detail: "If you approve a service charge that already includes inspection, this ৳300 fee is not billed twice.",
      },
    ],
    faqs: [
      {
        id: "inspect-decline",
        question: "What if I decide not to proceed after the inspection?",
        answer:
          "You only settle the ৳300 inspection visit fee and receive a clear summary of what was found.",
      },
    ],
  },

  // =========================================================================
  // PLUMBING
  // =========================================================================
  {
    id: "svc-plumb-leak",
    slug: "sink-faucet-leak-repair",
    category: "plumbing",
    title: "Water Tap Repair",
    titleBn: "পানির ট্যাপ ও কল মেরামত",
    summary:
      "Stop dripping kitchen or bathroom taps, replace worn washers or cartridges, and tighten loose faucet bodies.",
    detailedDescription:
      "Resolves persistent dripping taps, stiff mixer handles, and leaking tap spindles across kitchens and bathrooms. Tested under full pressure after reassembly to confirm a clean seal.",
    imageSrc: "/images/services/plumbing-sink.jpg",
    imageAlt:
      "Plumber adjusting a stainless kitchen mixer faucet with a wrench",
    estimatedMinBDT: 350,
    estimatedMaxBDT: 500,
    pricingModel: "range",
    materialsExcluded: true,
    inspectionFeeIncluded: true,
    durationMinutes: 40,
    pricingNote:
      "Demo labor estimate (৳350–৳500). Replacement tap cartridges, washers, or faucets are excluded.",
    availabilityTier: "same-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    featured: true,
    included: [
      "Local valve shutoff and faucet disassembly",
      "Washer, aerator, or ceramic cartridge replacement labor",
      "Teflon tape resealing and full water-pressure leak test",
    ],
    notIncluded: [
      "Breaking wall tiles or concealed pipe excavation",
      "Cost of replacement taps, mixers, or brand cartridges",
    ],
    preparationSteps: [
      "Clear utensils or bottles around the sink and keep a dry cloth nearby.",
      "Keep any replacement faucet ready if you have already purchased one.",
    ],
    pricingExplanation: [
      {
        label: "Demo labor range",
        detail: "৳350–৳500 for standard tap repair or replacement (inspection included—no extra ৳300 fee).",
      },
      {
        label: "Spare parts excluded",
        detail: "New spindles, cartridges, or faucets are priced separately and require your approval first.",
      },
    ],
    faqs: [
      {
        id: "plumb-shutoff",
        question: "Do I need to turn off the building's main water tank?",
        answer:
          "Usually no—if your apartment has a working angle valve or bathroom shutoff, only that local line is closed.",
      },
    ],
  },
  {
    id: "svc-plumb-pipe-leak",
    slug: "minor-pipe-leak-repair",
    category: "plumbing",
    title: "Minor Pipe Leak Repair",
    titleBn: "ছোট পাইপ লিকেজ মেরামত",
    summary:
      "Reseal exposed under-sink joints, leaking angle valves, braided hoses, and accessible PVC/uPVC pipe couplings.",
    detailedDescription:
      "Stops damp kitchen cabinets, dripping under-basin joints, and leaking utility water lines. Focuses on accessible exposed plumbing connections with clean sealing and pressure testing.",
    imageSrc: "/images/services/plumbing-sink.jpg",
    imageAlt:
      "Plumber checking under-sink pipe joints and angle stop valves",
    estimatedMinBDT: 500,
    estimatedMaxBDT: 1000,
    pricingModel: "range",
    materialsExcluded: true,
    inspectionFeeIncluded: true,
    durationMinutes: 60,
    pricingNote:
      "Demo labor estimate (৳500–৳1,000) for exposed pipe leaks. Pipe sections, solvent, and valves excluded.",
    availabilityTier: "same-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    included: [
      "Leak source inspection along exposed under-sink or utility lines",
      "Resealing or replacing faulty joints, braided hoses, or angle valves",
      "Full pressure test before completion",
    ],
    notIncluded: [
      "Breaking tiled walls or concealed masonry pipe replacement",
      "Cost of PVC pipes, elbows, angle valves, or flexible hoses",
    ],
    preparationSteps: [
      "Empty storage bins beneath the sink or leaking pipe zone.",
      "Keep a small bucket and floor towel handy.",
    ],
    pricingExplanation: [
      {
        label: "Demo labor range",
        detail: "৳500–৳1,000 depending on joint accessibility and number of leaking points.",
      },
      {
        label: "Concealed leak note",
        detail: "If inspection shows a concealed masonry leak requiring tile work, the plumber pauses and shares a separate quote for approval.",
      },
    ],
    faqs: [
      {
        id: "pipe-concealed",
        question: "Does this cover leaks hidden behind bathroom tiles?",
        answer:
          "No. Concealed wall pipe leaks require masonry assessment and are quoted separately after inspection.",
      },
    ],
  },
  {
    id: "svc-plumb-drain-clean",
    slug: "drain-cleaning",
    category: "plumbing",
    title: "Drain Cleaning",
    titleBn: "ড্রেইন ও সিঙ্ক পরিষ্কার",
    summary:
      "Clear clogged kitchen sinks, slow bathroom floor traps, balcony drains, and grease-blocked waste pipes.",
    detailedDescription:
      "Restores smooth water flow in blocked apartment sinks, washbasins, and bathroom floor drains using manual drain augers, trap disassembly, and safe flushing—leaving the floor clean afterward.",
    imageSrc: "/images/services/plumbing-sink.jpg",
    imageAlt:
      "Technician clearing and testing a residential sink drainage trap",
    estimatedMinBDT: 500,
    estimatedMaxBDT: 1500,
    pricingModel: "range",
    materialsExcluded: true,
    inspectionFeeIncluded: true,
    durationMinutes: 60,
    pricingNote:
      "Demo labor estimate (৳500–৳1,500) based on blockage depth. Replacement trap pipes or main-line jetting excluded.",
    availabilityTier: "same-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    included: [
      "Under-sink bottle trap disassembly, cleaning, and re-sealing",
      "Manual spring-auger clearing of bathroom or kitchen waste lines",
      "Flow test with running water and post-work floor rinse",
    ],
    notIncluded: [
      "Building main sewer shaft excavation or municipal line clearing",
      "Replacement waste pipes, floor gratings, or traps",
    ],
    preparationSteps: [
      "Avoid pouring harsh acid drain openers right before the technician arrives (fumes can be hazardous).",
      "Clear cleaning bottles beneath the blocked sink.",
    ],
    pricingExplanation: [
      {
        label: "Demo labor range",
        detail: "৳500–৳1,500 depending on whether the clog is inside the local trap or deeper in the branch waste pipe.",
      },
      {
        label: "Approval before escalation",
        detail: "Any replacement trap or extended clearing needed is confirmed with you before work continues.",
      },
    ],
    faqs: [
      {
        id: "drain-chemicals",
        question: "Should I use acid drain cleaner before booking?",
        answer:
          "No. Strong acids can damage PVC joints and pose splash risks during trap disassembly. Manual clearing is safer for household pipes.",
      },
    ],
  },
  {
    id: "svc-plumb-bathroom",
    slug: "bathroom-fittings-flush-repair",
    category: "plumbing",
    title: "Bathroom Fittings & Flush Repair",
    titleBn: "বাথরুম ফিটিংস ও ফ্লাশ মেরামত",
    summary:
      "Repair running commode cisterns, replace hand or push showers, and reseal leaking shower mixers.",
    detailedDescription:
      "Stops water waste from running commode flush tanks and fixes loose hand showers, bib cocks, or mixer joints using chrome-safe tools.",
    imageSrc: "/images/services/plumbing-sink.jpg",
    imageAlt:
      "Close-up of plumbing fittings adjustment on clean ceramic tilework",
    estimatedMinBDT: 500,
    estimatedMaxBDT: 900,
    pricingModel: "starting",
    materialsExcluded: true,
    inspectionFeeIncluded: true,
    durationMinutes: 50,
    pricingNote:
      "Starting demo estimate from ৳500 (typical ৳500–৳900). Cistern kits and chrome fixtures excluded.",
    availabilityTier: "same-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    included: [
      "Commode cistern float valve and flush mechanism inspection or swap labor",
      "Push shower, hand shower, or bib cock fitting",
      "Leak and flush cycle test",
    ],
    notIncluded: [
      "Concealed wall-hung cistern masonry opening",
      "Replacement dual-flush kits or brand fixtures",
    ],
    preparationSteps: [
      "Keep the bathroom floor dry and clear toiletries near the basin.",
      "Keep any pre-purchased shower or flush kit box ready on site.",
    ],
    pricingExplanation: [
      {
        label: "Starting labor estimate",
        detail: "Starts from ৳500 (typically ৳500–৳900 for 1–2 bathroom fittings).",
      },
      {
        label: "Parts excluded",
        detail: "Brand-specific flush kits or shower sets are confirmed with you before purchase or installation.",
      },
    ],
    faqs: [
      {
        id: "plumb-brand-cistern",
        question: "What if my commode needs a brand-specific flush kit?",
        answer:
          "The plumber inspects the tank internals first and confirms compatibility and part price before fitting anything.",
      },
    ],
  },

  // =========================================================================
  // APPLIANCE REPAIR
  // =========================================================================
  {
    id: "svc-appliance-fridge",
    slug: "refrigerator-diagnosis",
    category: "appliance-repair",
    title: "Refrigerator Diagnosis",
    titleBn: "ফ্রিজ সমস্যা নির্ণয় (ডায়াগনসিস)",
    summary:
      "At-home inspection for weak cooling, heavy frost buildup, water leakage, door seal wear, or compressor relay faults.",
    detailedDescription:
      "Structured home troubleshooting for single-door, double-door, and inverter refrigerators. Checks thermostat response, defrost heater/timer, compressor start relay, and door gasket sealing before quoting any repair.",
    imageSrc: "/images/services/appliance-repair.jpg",
    imageAlt:
      "Technician inspecting a household appliance with diagnostic test tools",
    estimatedMinBDT: 400,
    estimatedMaxBDT: 500,
    pricingModel: "inspection",
    materialsExcluded: true,
    inspectionFeeIncluded: true,
    durationMinutes: 45,
    pricingNote:
      "Demo diagnosis estimate (৳400–৳500). Not billed twice if folded into approved repair; spare parts or gas excluded.",
    availabilityTier: "same-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    included: [
      "Thermostat, defrost circuit, and relay continuity testing",
      "Compressor current draw and cooling coil inspection",
      "Door seal and drain tray check",
      "Written repair and parts estimate for your approval",
    ],
    notIncluded: [
      "Replacement compressors, relays, thermostats, door gaskets, or refrigerant",
      "Workshop transport if sealed-system overhaul is needed",
    ],
    preparationSteps: [
      "Clear items near the back panel so the technician can pull the refrigerator forward safely.",
      "Note whether the freezer cools while the lower compartment stays warm.",
    ],
    pricingExplanation: [
      {
        label: "Diagnosis range",
        detail: "৳400–৳500 covers specialist refrigerator fault-finding (no separate ৳300 inspection charge).",
      },
      {
        label: "Parts & repair approval",
        detail: "Any replacement part or gas work is quoted clearly for your approval before work starts.",
      },
    ],
    faqs: [
      {
        id: "fridge-warranty",
        question: "Should I check my brand warranty first?",
        answer:
          "Yes. If your refrigerator compressor or unit is still under official brand warranty, contacting the authorized center preserves your warranty.",
      },
    ],
  },
  {
    id: "svc-appliance-washer",
    slug: "washing-machine-diagnostics",
    category: "appliance-repair",
    title: "Washing Machine Diagnosis",
    titleBn: "ওয়াশিং মেশিন ডায়াগনসিস",
    summary:
      "On-site troubleshooting for drainage faults, spin vibration, water inlet errors, door lock issues, or blinking error codes.",
    detailedDescription:
      "Covers front-load and top-load automatic washing machines. Our technician checks error codes, cleans inlet mesh and drain pump traps, tests motor/lid switches, and explains any required replacement parts clearly.",
    imageSrc: "/images/services/appliance-repair.jpg",
    imageAlt:
      "Technician inspecting a front-loading washing machine in an apartment utility area",
    estimatedMinBDT: 400,
    estimatedMaxBDT: 600,
    pricingModel: "inspection",
    materialsExcluded: true,
    inspectionFeeIncluded: true,
    durationMinutes: 50,
    pricingNote:
      "Demo diagnosis estimate (৳400–৳600). Includes filter check; replacement pumps, belts, or boards excluded.",
    availabilityTier: "same-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    featured: true,
    included: [
      "Error-code diagnosis and electrical continuity check",
      "Water inlet filter mesh and drain pump trap cleaning",
      "Door interlock, spin balance, and leveling check",
      "Transparent repair quote before replacing any component",
    ],
    notIncluded: [
      "Replacement drain pumps, drum bearings, inlet valves, or control PCBs",
      "Workshop transport for full drum disassembly",
    ],
    preparationSteps: [
      "Empty laundry from the drum and keep a shallow towel near the drain trap.",
      "Note the machine model and any error code shown on the display.",
    ],
    pricingExplanation: [
      {
        label: "Diagnosis range",
        detail: "৳400–৳600 covers troubleshooting and minor filter clearing (no extra ৳300 inspection fee).",
      },
      {
        label: "Part replacements",
        detail: "Any spare part or repair labor beyond diagnosis requires your explicit approval first.",
      },
    ],
    faqs: [
      {
        id: "app-warranty",
        question: "Can minor drain clogs be cleared during diagnosis?",
        answer:
          "Yes. Clearing coins or lint from the front drain filter trap is included in the diagnostic visit.",
      },
    ],
  },
  {
    id: "svc-appliance-geyser",
    slug: "geyser-microwave-service",
    category: "appliance-repair",
    title: "Water Geyser & Microwave Servicing",
    titleBn: "গিজার ও মাইক্রোওয়েভ মেরামত",
    summary:
      "Heating element check, thermostat reset, safety valve inspection, and microwave heating diagnostics.",
    detailedDescription:
      "Safe at-home servicing for bathroom electric water heaters and kitchen microwaves, covering earth-leakage testing, heating element continuity, and pressure-relief checks.",
    imageSrc: "/images/services/appliance-repair.jpg",
    imageAlt:
      "Appliance technician checking electrical components with a digital clamp meter",
    estimatedMinBDT: 500,
    estimatedMaxBDT: 900,
    pricingModel: "starting",
    materialsExcluded: true,
    inspectionFeeIncluded: true,
    durationMinutes: 55,
    pricingNote:
      "Starting demo estimate from ৳500 (typical ৳500–৳900). Replacement elements, thermostats, or magnetrons excluded.",
    availabilityTier: "next-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    included: [
      "Thermostat, thermal cut-out, and heating element resistance check",
      "Geyser pressure-release valve and pipe joint check",
      "Microwave door interlock, fuse, and safety inspection",
    ],
    notIncluded: [
      "Corroded geyser tank welding",
      "Cost of replacement heating elements, thermostats, or magnetrons",
    ],
    preparationSteps: [
      "Switch off the geyser breaker at least 30 minutes before arrival so tank water cools slightly.",
      "Keep countertop space clear around the microwave.",
    ],
    pricingExplanation: [
      {
        label: "Starting estimate",
        detail: "Starts from ৳500 (typically ৳500–৳900 depending on mounting height and fault complexity).",
      },
      {
        label: "Parts approval",
        detail: "Replacement heating elements or fuses are confirmed with you before installation.",
      },
    ],
    faqs: [
      {
        id: "geyser-descale",
        question: "Why does my geyser take longer to heat than before?",
        answer:
          "Mineral sediment builds up around the heating element over time, slowing heat transfer or tripping the thermal cut-out.",
      },
    ],
  },

  // =========================================================================
  // HOME CLEANING
  // =========================================================================
  {
    id: "svc-clean-bathroom",
    slug: "bathroom-cleaning",
    category: "home-cleaning",
    title: "Bathroom Cleaning",
    titleBn: "বাথরুম ডিপ ক্লিনিং",
    summary:
      "Tile and grout scrubbing, hard-water descaling on taps and glass, basin and commode sanitizing, and dry finish.",
    detailedDescription:
      "Methodical single-bathroom deep clean tailored for Sylhet's water mineral spots and humidity. Covers wall tiles, floor grout, mirrors, exhaust cover, chrome fittings, and commode sanitization using surface-safe agents.",
    imageSrc: "/images/services/bathroom-cleaning.jpg",
    imageAlt:
      "Clean, bright interior fixtures and organized microfiber detailing tools",
    estimatedMinBDT: 500,
    estimatedMaxBDT: 800,
    pricingModel: "range",
    materialsExcluded: false,
    inspectionFeeIncluded: true,
    durationMinutes: 60,
    pricingNote:
      "Demo estimate per bathroom (৳500–৳800). Basic cleaning cloths & surface-safe agents included; specialty restoration excluded.",
    availabilityTier: "same-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    included: [
      "Wall tile and floor grout scrubbing",
      "Tap, shower head, and mirror hard-water descaling",
      "Washbasin, commode, and drain cover sanitizing",
      "Dry microfiber wipe-down of fixtures and glass",
    ],
    notIncluded: [
      "Permanent rust or acid-burned marble restoration",
      "Plumbing leak repairs or silicone re-caulking",
    ],
    preparationSteps: [
      "Move personal toiletries, towels, and laundry baskets out of the bathroom.",
      "Ensure running tap water is available during the visit.",
    ],
    pricingExplanation: [
      {
        label: "Demo range per bathroom",
        detail: "৳500–৳800 depending on bathroom size and mineral buildup.",
      },
      {
        label: "Supplies note",
        detail: "Standard brushes, cloths, and mild descalers are carried by the cleaner; any specialty chemical request is agreed up front.",
      },
    ],
    faqs: [
      {
        id: "bath-clean-multi",
        question: "Can I book cleaning for 2 or 3 bathrooms together?",
        answer:
          "Yes. Choose the number of bathrooms in the booking flow for a combined session estimate.",
      },
    ],
  },
  {
    id: "svc-clean-kitchen-bath",
    slug: "kitchen-bathroom-deep-clean",
    category: "home-cleaning",
    title: "Kitchen Cleaning",
    titleBn: "কিচেন ডিপ ক্লিনিং",
    summary:
      "Degreasing stovetop surround and exhaust hood exterior, backsplash tile scrubbing, cabinet exteriors, and sink descaling.",
    detailedDescription:
      "Focused kitchen deep clean designed for daily cooking oil and spice residue. Cleans backsplash tiles, hood exterior, countertops, stainless sink, cabinet fronts, and kitchen floor thoroughly without harsh fumes.",
    imageSrc: "/images/services/kitchen-cleaning.jpg",
    imageAlt:
      "Bright modern apartment kitchen counter detailed with clean microfiber cloths and tidy tools",
    estimatedMinBDT: 800,
    estimatedMaxBDT: 1500,
    pricingModel: "range",
    materialsExcluded: false,
    inspectionFeeIncluded: true,
    durationMinutes: 120,
    pricingNote:
      "Demo estimate per kitchen (৳800–৳1,500) based on kitchen size & grease level. Inside-cabinet emptying excluded unless cleared.",
    availabilityTier: "next-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    featured: true,
    included: [
      "Stovetop surround, hood exterior, and backsplash tile degreasing",
      "Cabinet exterior wipe-down and stainless sink descaling",
      "Countertop detailing and window mesh/ledge wipe-down",
      "Kitchen floor scrubbing and dry microfiber finish",
    ],
    notIncluded: [
      "Unpacking or reorganizing full pantry shelves",
      "Chimney motor internal disassembly",
      "Pest control gel or spray treatments",
    ],
    preparationSteps: [
      "Clear utensils, spice jars, and small appliances from countertops.",
      "Ensure running water and electricity are available during the session.",
    ],
    pricingExplanation: [
      {
        label: "Demo kitchen range",
        detail: "৳800–৳1,500 depending on kitchen square footage and oil buildup.",
      },
      {
        label: "Scope confirmation",
        detail: "Add-ons like refrigerator exterior or extra balcony wash are confirmed with you before starting.",
      },
    ],
    faqs: [
      {
        id: "clean-supplies",
        question: "Do cleaners bring their own supplies and microfiber cloths?",
        answer:
          "Yes, standard surface-safe degreasers, scrub brushes, and color-coded microfiber cloths are included in the visit.",
      },
    ],
  },
  {
    id: "svc-clean-apartment",
    slug: "full-apartment-refresh-clean",
    category: "home-cleaning",
    title: "Full Home Cleaning",
    titleBn: "সম্পূর্ণ বাসা ডিপ ক্লিনিং",
    summary:
      "Custom quote for room-by-room floor scrubbing, window track vacuuming, fan blade dusting, kitchen, bathrooms, and balconies.",
    detailedDescription:
      "Because apartment sizes, room counts, and post-move or occupied conditions vary widely across Sylhet, Full Home Cleaning is scoped with a clear custom quote before scheduling—never a surprise bill.",
    imageSrc: "/images/services/home-cleaning.jpg",
    imageAlt:
      "Spotless contemporary apartment interior with warm daylight across clean tiles",
    estimatedMinBDT: 0,
    estimatedMaxBDT: 0,
    pricingModel: "quote",
    materialsExcluded: false,
    inspectionFeeIncluded: true,
    durationMinutes: 240,
    pricingNote:
      "Quote-based service — share your apartment size (sq ft / bedrooms) and room condition to receive a clear BDT quote first.",
    availabilityTier: "scheduled",
    availableAreaIds: CENTRAL_SYLHET_SAMPLE_AREAS,
    included: [
      "Room-by-room fan blade, fixture, and upper wall cobweb dusting",
      "Interior window glass and sliding track vacuuming",
      "Door frames, switch plates, floor mopping, and balcony wash",
      "Custom team size matched to your home layout",
    ],
    notIncluded: [
      "Sofa/carpet wet extraction shampoo (quoted separately if requested)",
      "Moving heavy wardrobes or unpacking personal cartons",
      "Post-construction cement scraping unless included in custom quote",
    ],
    preparationSteps: [
      "Share approximate square footage, bedroom/bathroom count, and whether the flat is furnished or empty in your booking notes.",
      "Secure small valuables and fragile decor before the team arrives.",
    ],
    pricingExplanation: [
      {
        label: "Custom quote before booking",
        detail: "No fixed flat rate is forced—Nearfix confirms an itemized BDT quote based on rooms, bathrooms, and floor area before you confirm.",
      },
      {
        label: "Zero obligation",
        detail: "You only proceed once the written quote and team schedule match your expectations.",
      },
    ],
    faqs: [
      {
        id: "clean-move-in",
        question: "How do I get a quote for Full Home Cleaning?",
        answer:
          "Click 'Request a quote', share your bedroom count, bathrooms, and Sylhet area in the booking notes, and our coordination desk confirms an itemized BDT estimate before dispatch.",
      },
    ],
  },

  // =========================================================================
  // CARPENTRY
  // =========================================================================
  {
    id: "svc-carpentry-door-cabinet",
    slug: "door-cabinet-hinge-repair",
    category: "carpentry",
    title: "Minor Furniture Repair",
    titleBn: "ফার্নিচার, দরজা ও ক্যাবিনেট মেরামত",
    summary:
      "Tighten wobbly chairs or beds, align cabinet hinges, adjust sticking wooden doors, and fix drawer channels or locks.",
    detailedDescription:
      "Everyday carpentry care for Sylhet homes—covering monsoon-swollen wooden doors, loose kitchen cabinet hinges, sticking drawer runners, wobbly dining chairs, and door lock adjustments.",
    imageSrc: "/images/services/carpentry-wood.jpg",
    imageAlt:
      "Carpenter adjusting a solid wooden cabinet door hinge with a screwdriver and spirit level",
    estimatedMinBDT: 400,
    estimatedMaxBDT: 800,
    pricingModel: "range",
    materialsExcluded: true,
    inspectionFeeIncluded: true,
    durationMinutes: 60,
    pricingNote:
      "Demo labor range (৳400–৳800) for minor woodwork & hardware adjustment. Hinges, drawer channels, and locks excluded.",
    availabilityTier: "next-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    featured: true,
    included: [
      "Hinge alignment or replacement labor on doors and cabinets",
      "Tightening and joint stabilization for chairs, tables, or bed frames",
      "Mild planing for sticking doors and lock/latch alignment",
      "Clean-up of wood dust before wrap-up",
    ],
    notIncluded: [
      "Custom furniture building or full wardrobe fabrication",
      "Lacquer spraying, full French polishing, or frame replacement",
      "Replacement locks, hydraulic hinges, or drawer slides",
    ],
    preparationSteps: [
      "Empty cabinet shelves or drawers near the hardware being repaired.",
      "Keep replacement locks or hinges ready if you prefer a specific brand.",
    ],
    pricingExplanation: [
      {
        label: "Demo labor range",
        detail: "৳400–৳800 covers 1–3 minor furniture, hinge, or door adjustments (inspection included).",
      },
      {
        label: "Hardware excluded",
        detail: "Specialized locks, soft-close hinges, or wood panels are confirmed with you before purchase or fitting.",
      },
    ],
    faqs: [
      {
        id: "carpentry-hardware",
        question: "Can the carpenter confirm compatible hinges or locks on site?",
        answer:
          "Yes. The technician measures existing cutouts first and confirms hardware cost before fitting.",
      },
    ],
  },
  {
    id: "svc-carpentry-shelf-mounting",
    slug: "shelf-curtain-rod-furniture-fitting",
    category: "carpentry",
    title: "Wall Shelf & Curtain Rod Fitting",
    titleBn: "ওয়াল শেলফ ও পর্দার রড ফিটিং",
    summary:
      "Level wall drilling and secure mounting for curtain rods, wall shelves, mirrors, and home furniture assembly.",
    detailedDescription:
      "Spirit-level wall mounting and flat-pack fitting across Sylhet apartments—checking wall surfaces carefully before drilling, fitting masonry plugs cleanly, and wiping dust around anchor points.",
    imageSrc: "/images/services/carpentry-wood.jpg",
    imageAlt:
      "Carpenter using a screwdriver and spirit level to align wooden interior fixtures cleanly",
    estimatedMinBDT: 400,
    estimatedMaxBDT: 800,
    pricingModel: "range",
    materialsExcluded: true,
    inspectionFeeIncluded: true,
    durationMinutes: 60,
    pricingNote:
      "Demo labor estimate (৳400–৳800) for up to 2–3 mounting points. Curtain rods, brackets, and heavy anchors excluded.",
    availabilityTier: "next-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    included: [
      "Wall check to avoid visible electrical conduit paths before drilling",
      "Spirit-level measurement and masonry wall-plug fitting",
      "Mounting of up to 2–3 curtain rods, shelves, or frames",
      "Dust wipe-down around drilled spots",
    ],
    notIncluded: [
      "Custom cabinetry fabrication or structural concrete coring",
      "Curtain rods, brackets, shelves, or specialty toggle anchors",
    ],
    preparationSteps: [
      "Decide exact wall height and placement beforehand.",
      "Keep all brackets and accessories unboxed and ready.",
    ],
    pricingExplanation: [
      {
        label: "Demo mounting range",
        detail: "৳400–৳800 depending on wall type (brick vs. concrete) and number of mounting points.",
      },
      {
        label: "Additional work",
        detail: "Large wardrobe assembly or extra drill points are confirmed with you before work starts.",
      },
    ],
    faqs: [
      {
        id: "masonry-drill",
        question: "Does the technician bring a hammer drill and spirit level?",
        answer:
          "Yes. Technicians carry standard masonry drilling tools and spirit levels for household mounting.",
      },
    ],
  },

  // =========================================================================
  // PAINTING
  // =========================================================================
  {
    id: "svc-paint-touchup",
    slug: "damp-patch-putty-touchup",
    category: "painting",
    title: "Wall Paint Touch-Up",
    titleBn: "দেয়াল পেইন্ট টাচ-আপ ও ড্যাম্প রিপেয়ার",
    summary:
      "Targeted putty smoothing and paint touch-up for scuffed walls, flaking damp patches, or marks around AC/balcony areas.",
    detailedDescription:
      "Practical half-day refresh when a full room repaint is unnecessary. Scrapes loose flaking plaster, applies smooth putty and fine sanding, and blends finish paint cleanly over the repaired area.",
    imageSrc: "/images/services/painting-wall.jpg",
    imageAlt:
      "Freshly rolled warm-alabaster apartment wall with blue masking tape along trim and drop cloth",
    estimatedMinBDT: 800,
    estimatedMaxBDT: 1500,
    pricingModel: "range",
    materialsExcluded: true,
    inspectionFeeIncluded: true,
    durationMinutes: 150,
    pricingNote:
      "Demo labor estimate (৳800–৳1,500) for localized patch touch-up. Paint, putty, and damp-sealer materials excluded.",
    availabilityTier: "scheduled",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    featured: true,
    included: [
      "Loose paint scraping and surface prep on affected patch",
      "Putty leveling, smoothing, and fine sanding",
      "Floor and skirting protection with clean drop cloth",
      "Sealer/finish roller blending over repaired section",
    ],
    notIncluded: [
      "Full four-wall room repainting (request a custom quote)",
      "Fixing concealed plumbing leaks causing active wall seepage",
      "Cost of matching paint, putty, or damp-proof primer",
    ],
    preparationSteps: [
      "Keep leftover original wall paint or its shade code handy for closest color match.",
      "Move furniture 3 feet away from the wall section.",
    ],
    pricingExplanation: [
      {
        label: "Demo touch-up range",
        detail: "৳800–৳1,500 labor estimate based on patch area and plaster prep required.",
      },
      {
        label: "Materials excluded",
        detail: "Paint tins, putty, and primers are excluded—you may supply them or approve material cost on site.",
      },
    ],
    faqs: [
      {
        id: "patch-dry-time",
        question: "Can wall touch-up finish in one visit?",
        answer:
          "Small surface touch-ups often finish in one visit; deeper damp plaster patches may require drying overnight before the final coat.",
      },
    ],
  },
  {
    id: "svc-paint-accent",
    slug: "single-room-wall-refresh",
    category: "painting",
    title: "Single Room Wall Repainting",
    titleBn: "সম্পূর্ণ রুম পেইন্টিং (কোটেশন)",
    summary:
      "Custom square-foot quote for full-room wall prep, putty leveling, primer, and two clean matte coats.",
    detailedDescription:
      "Because room dimensions, ceiling heights, and wall damp conditions differ widely, full-room repainting is confirmed via a clear on-site measurement and written BDT quote before work begins.",
    imageSrc: "/images/services/painting-wall.jpg",
    imageAlt:
      "Cleanly masked interior apartment wall prepped with smooth matte finish",
    estimatedMinBDT: 0,
    estimatedMaxBDT: 0,
    pricingModel: "quote",
    materialsExcluded: true,
    inspectionFeeIncluded: true,
    durationMinutes: 360,
    pricingNote:
      "Quote-based service — wall area, prep depth, and paint brand are confirmed on site before you approve.",
    availabilityTier: "scheduled",
    availableAreaIds: CENTRAL_SYLHET_SAMPLE_AREAS,
    included: [
      "On-site wall measurement and scope confirmation",
      "Trim, switch-plate, and floor protection",
      "Putty smoothing, primer, and two finish coats as quoted",
    ],
    notIncluded: [
      "Active structural plumbing seepage repair",
      "Paint drums and specialty damp membranes unless listed in your approved quote",
    ],
    preparationSteps: [
      "Note approximate room size and number of walls in your booking request.",
      "Choose your preferred paint brand and shade code ahead of work day.",
    ],
    pricingExplanation: [
      {
        label: "Quote-based pricing",
        detail: "Full-room repainting is quoted transparently per room/sq ft after reviewing wall condition—no guesswork or hidden add-ons.",
      },
    ],
    faqs: [
      {
        id: "paint-damp",
        question: "Will repainting permanently stop damp walls?",
        answer:
          "Putty and damp-proof primer help localized moisture, but if water leaks from a concealed pipe or exterior crack, the water source should be repaired first.",
      },
    ],
  },

  // =========================================================================
  // PEST CONTROL
  // =========================================================================
  {
    id: "svc-pest-kitchen-gel",
    slug: "kitchen-gel-pest-treatment",
    category: "pest-control",
    title: "Kitchen Gel Pest Treatment",
    titleBn: "কিচেন জেল পেস্ট কন্ট্রোল",
    summary:
      "Targeted low-odor gel bait treatment inside kitchen cabinet hinges, under-sink corners, and utility crevices.",
    detailedDescription:
      "Practical kitchen pest control for Sylhet households where heavy sprays are disruptive. Uses precision low-odor gel bait dots in cabinet corners and hinges without requiring kitchen evacuation.",
    imageSrc: "/images/services/pest-control.jpg",
    imageAlt:
      "Technician wearing nitrile gloves applying precision gel bait along a kitchen cabinet baseboard",
    estimatedMinBDT: 800,
    estimatedMaxBDT: 1400,
    pricingModel: "starting",
    materialsExcluded: false,
    inspectionFeeIncluded: true,
    durationMinutes: 50,
    pricingNote:
      "Starting demo estimate from ৳800 (typical ৳800–৳1,400) for standard kitchen. Gel treatment included.",
    availabilityTier: "next-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    included: [
      "Inspection of cabinet hinges, crevices, and moisture hotspots",
      "Precision low-odor gel bait placement across kitchen zones",
      "Perimeter ant and cockroach crevice treatment",
      "Post-visit hygiene and dry-time guidance",
    ],
    notIncluded: [
      "Structural termite drilling or wood fumigation",
      "Rodent masonry sealing or deep grease scrubbing",
    ],
    preparationSteps: [
      "Store uncovered food, utensils, and drinking water securely before arrival.",
      "Wipe heavy grease from cabinet edges so gel dots adhere cleanly.",
    ],
    pricingExplanation: [
      {
        label: "Starting kitchen estimate",
        detail: "Starts from ৳800 (typically ৳800–৳1,400 depending on cabinet layout and infestation level).",
      },
      {
        label: "Treatment materials included",
        detail: "Standard low-odor gel bait for the kitchen area is included; extra rooms require your approval.",
      },
    ],
    faqs: [
      {
        id: "pest-odor",
        question: "Do we need to leave the home during kitchen gel treatment?",
        answer:
          "For gel-only kitchen visits, residents usually do not need to vacate, though keeping children and pets away from treated lower corners is advised.",
      },
    ],
  },
  {
    id: "svc-pest-full-home-prevention",
    slug: "full-home-cockroach-ant-prevention",
    category: "pest-control",
    title: "Full-Home Pest Prevention",
    titleBn: "সম্পূর্ণ বাসার পেস্ট কন্ট্রোল (কোটেশন)",
    summary:
      "Custom apartment quote covering kitchen, bathrooms, storage cabinets, and balcony perimeter pest control.",
    detailedDescription:
      "Preventive multi-room treatment tailored for Sylhet's humid rainy season. Scoped transparently by room count and infestation level before you confirm.",
    imageSrc: "/images/services/pest-control.jpg",
    imageAlt:
      "Pest control specialist carefully inspecting and treating cabinet baseboards in a clean apartment",
    estimatedMinBDT: 0,
    estimatedMaxBDT: 0,
    pricingModel: "quote",
    materialsExcluded: false,
    inspectionFeeIncluded: true,
    durationMinutes: 90,
    pricingNote:
      "Quote-based service — final BDT quote is confirmed based on apartment size and room count before scheduling.",
    availabilityTier: "scheduled",
    availableAreaIds: CENTRAL_SYLHET_SAMPLE_AREAS,
    included: [
      "Inspection of kitchen, bathrooms, storage areas, and drains",
      "Targeted low-odor gel and crevice perimeter application",
      "Identification of moisture and entry gaps",
      "Post-treatment safety and cleaning timeline",
    ],
    notIncluded: [
      "Subterranean termite barrier drilling",
      "Outdoor garden fogging or masonry repair",
    ],
    preparationSteps: [
      "Share bedroom count and target rooms in your quote request.",
      "Store exposed food items and cutlery before treatment.",
    ],
    pricingExplanation: [
      {
        label: "Custom apartment quote",
        detail: "Quoted cleanly by apartment size and infestation severity before dispatch—no hidden fees.",
      },
    ],
    faqs: [
      {
        id: "pest-followup",
        question: "How long after treatment can we mop treated corners?",
        answer:
          "Avoid wet mopping directly along treated baseboard edges for 24–48 hours so gel applications remain effective.",
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): ServiceCategory | undefined {
  return MOCK_SERVICE_CATEGORIES.find((cat) => cat.slug === slug);
}

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return MOCK_SAMPLE_SERVICES.find((svc) => svc.slug === slug);
}

export function getServiceById(id: string): ServiceItem | undefined {
  return MOCK_SAMPLE_SERVICES.find((svc) => svc.id === id);
}

export function getRelatedServices(
  service: ServiceItem,
  limit = 3,
): ServiceItem[] {
  const sameCategory = MOCK_SAMPLE_SERVICES.filter(
    (item) => item.category === service.category && item.id !== service.id,
  );
  const others = MOCK_SAMPLE_SERVICES.filter(
    (item) => item.category !== service.category && item.featured,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getCategoryName(slug: ServiceCategorySlug): string {
  return (
    MOCK_SERVICE_CATEGORIES.find((c) => c.slug === slug)?.name ?? slug
  );
}
