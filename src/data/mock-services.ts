import type {
  ServiceAvailabilityTier,
  ServiceCategory,
  ServiceCategorySlug,
  ServiceItem,
} from "@/types/domain";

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
  scheduled: "Scheduled inspection",
};

export const AVAILABILITY_LABELS_BN: Record<ServiceAvailabilityTier, string> = {
  "same-day": "একই দিনের স্লট (নমুনা)",
  "next-day": "পরের দিনের স্লট (নমুনা)",
  scheduled: "নির্ধারিত পরিদর্শন",
};

/**
 * Typed frontend mock catalog for Nearfix Bangladesh home services.
 * All prices are illustrative sample estimates in BDT (৳).
 */
export const MOCK_SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    slug: "electrical",
    name: "Electrical",
    nameBn: "ইলেকট্রিক্যাল সার্ভিস",
    shortDescription:
      "Switchboards, circuit breakers, fan and lighting fixtures, and apartment wiring diagnostics.",
    imageSrc: "/images/home/service-electrical.jpg",
    imageAlt:
      "Technician testing and aligning a wall-mounted electrical switchboard with insulated tools",
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    nameBn: "প্লাম্বিং সার্ভিস",
    shortDescription:
      "Tap and mixer repairs, under-sink leaks, concealed pipe checks, and water line fittings.",
    imageSrc: "/images/home/service-plumbing.jpg",
    imageAlt:
      "Technician adjusting a brushed-steel kitchen sink mixer faucet with a wrench",
  },
  {
    slug: "ac-repair",
    name: "AC Repair",
    nameBn: "এসি সার্ভিসিং ও মেরামত",
    shortDescription:
      "Split and window AC foam wash, cooling troubleshooting, drain flush, and seasonal servicing.",
    imageSrc: "/images/home/service-ac-repair.jpg",
    imageAlt:
      "Wall-mounted split air conditioner unit undergoing indoor coil servicing",
  },
  {
    slug: "home-cleaning",
    name: "Home Cleaning",
    nameBn: "হোম ক্লিনিং",
    shortDescription:
      "Scheduled deep cleaning for kitchens, bathrooms, balconies, and everyday living spaces in Sylhet.",
    imageSrc: "/images/home/service-cleaning.jpg",
    imageAlt:
      "Sunlit apartment kitchen counter detailed with clean microfiber cloths and tidy tools",
  },
  {
    slug: "appliance-repair",
    name: "Appliance Repair",
    nameBn: "অ্যাপ্লায়েন্স মেরামত",
    shortDescription:
      "Washing machines, refrigerators, microwaves, and water heaters inspected at home.",
    imageSrc: "/images/home/service-appliance.jpg",
    imageAlt:
      "Technician inspecting a front-loading washing machine in an apartment utility area",
  },
  {
    slug: "painting",
    name: "Painting",
    nameBn: "ইন্টারিয়র পেইন্টিং",
    shortDescription:
      "Room repainting, damp-wall prep, putty leveling, and clean trim touch-ups.",
    imageSrc: "/images/home/service-painting.jpg",
    imageAlt:
      "Freshly rolled warm-alabaster apartment wall with masked trim and canvas drop cloth",
  },
  {
    slug: "carpentry",
    name: "Carpentry",
    nameBn: "কার্পেন্ট্রি ও ফার্নিচার কাজ",
    shortDescription:
      "Door hinges, cabinet alignment, wardrobe locks, shelving installation, and wood fixture repairs.",
    imageSrc: "/images/home/service-carpentry.jpg",
    imageAlt:
      "Carpenter adjusting a concealed metal hinge on a solid teak wooden cabinet door inside a bright home",
  },
  {
    slug: "pest-control",
    name: "Pest Control",
    nameBn: "পেস্ট কন্ট্রোল",
    shortDescription:
      "Targeted kitchen gel treatment, cockroach and ant control, and low-odor indoor prevention visits.",
    imageSrc: "/images/home/service-pest-control.jpg",
    imageAlt:
      "Technician in protective gloves applying precision gel treatment along a clean kitchen cabinet corner",
  },
];

export const MOCK_SAMPLE_SERVICES: ServiceItem[] = [
  {
    id: "svc-ac-master-wash",
    slug: "split-ac-master-service",
    category: "ac-repair",
    title: "Split AC Master Servicing",
    titleBn: "স্প্লিট এসি মাস্টার সার্ভিসিং",
    summary:
      "Indoor evaporator and outdoor condenser foam wash, drain line flush, airflow measurement, and thermostat check.",
    detailedDescription:
      "Designed for Sylhet's humid summers and seasonal dust build-up. A technician protects the surrounding wall with a wash jacket, cleans both indoor and outdoor coils, flushes blocked condensate drains, and checks stable cooling output before wrapping up.",
    imageSrc: "/images/home/service-ac-repair.jpg",
    imageAlt:
      "Technician performing indoor coil servicing on a wall-mounted split AC unit",
    estimatedMinBDT: 1200,
    estimatedMaxBDT: 1600,
    durationMinutes: 75,
    pricingNote: "Sample estimate per 1–2 ton unit — parts or refrigerant quoted on site.",
    availabilityTier: "same-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    featured: true,
    included: [
      "Indoor filter removal, detergent wash, and drying",
      "Evaporator coil foam wash with waterproof catch jacket",
      "Outdoor condenser fin rinse where safely accessible",
      "Drain pipe flush to prevent indoor water dripping",
      "Outlet air temperature and remote response check",
    ],
    notIncluded: [
      "Refrigerant (gas) top-up or nitrogen leak pressure testing",
      "PCB repair, capacitor replacement, or motor rewinding",
      "External scaffolding or rope access for unreachable outdoor units",
    ],
    preparationSteps: [
      "Ensure access to a nearby water tap and power socket for the wash pump.",
      "Move fragile electronics, beds, or curtains directly underneath the indoor unit.",
      "Inform apartment security if outdoor compressor access requires rooftop or service-shaft entry.",
    ],
    pricingExplanation: [
      {
        label: "Sample labor range",
        detail: "৳1,200–৳1,600 per split AC unit depending on tonnage (1 ton to 2 ton) and outdoor unit access.",
      },
      {
        label: "Inspection confirmation",
        detail: "If the unit shows a cooling fault or gas leak during servicing, the technician pauses and confirms any repair cost before proceeding.",
      },
      {
        label: "Multi-unit visits",
        detail: "Additional units serviced in the same visit are scoped together on site.",
      },
    ],
    faqs: [
      {
        id: "ac-wash-water",
        question: "Will coil washing wet my bedroom walls or furniture?",
        answer:
          "Technicians fit a protective wash jacket around the indoor unit to channel rinse water into a bucket. Clearing small items directly under the unit keeps the workspace clean.",
      },
      {
        id: "ac-wash-gas",
        question: "Does master servicing include gas refill?",
        answer:
          "No. Refrigerant is only needed if there is a leak or low pressure. The technician checks cooling temperature first and quotes gas charging separately only if required.",
      },
    ],
  },
  {
    id: "svc-ac-cooling-check",
    slug: "ac-cooling-fault-diagnosis",
    category: "ac-repair",
    title: "AC Cooling & Leak Diagnostics",
    titleBn: "এসি কুলিং সমস্যা ও গ্যাস চেকআপ",
    summary:
      "Troubleshoot weak cooling, compressor tripping, unusual indoor noise, or recurring ice buildup.",
    detailedDescription:
      "Focused diagnostic visit for split or window ACs that run without cooling properly, shut off unexpectedly, or drip heavily. Includes electrical current check, pressure inspection, and a clear repair estimate before any component is changed.",
    imageSrc: "/images/home/hero-technician.jpg",
    imageAlt:
      "Technician testing airflow and temperature output of a split air conditioner",
    estimatedMinBDT: 600,
    estimatedMaxBDT: 1000,
    durationMinutes: 60,
    pricingNote: "Sample diagnostic range — capacitor, PCB, or gas work billed separately.",
    availabilityTier: "same-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    included: [
      "Compressor amp draw and capacitor health testing",
      "Refrigerant pressure gauge check",
      "Thermostat sensor and swing motor check",
      "Written on-site scope breakdown for any needed parts",
    ],
    notIncluded: [
      "Full coil foam wash (book Split AC Master Servicing)",
      "Replacement capacitors, flare nuts, copper piping, or refrigerant",
      "Full uninstallation and wall re-mounting",
    ],
    preparationSteps: [
      "Keep the AC remote handy and note any error codes displayed on the indoor panel.",
      "Ensure main AC circuit breaker access inside the apartment distribution board.",
    ],
    pricingExplanation: [
      {
        label: "Diagnostic visit estimate",
        detail: "৳600–৳1,000 covers technician inspection and fault identification.",
      },
      {
        label: "On-site repair approval",
        detail: "Any part replacement or gas refill is quoted clearly before you approve the work.",
      },
    ],
    faqs: [
      {
        id: "ac-diag-same-visit",
        question: "Can minor faults like a weak capacitor be fixed in the same visit?",
        answer:
          "Often yes, once you approve the part cost. For specialized inverter PCB repairs, the technician explains the timeline before removing any board.",
      },
    ],
  },
  {
    id: "svc-elec-inspection",
    slug: "electrical-fault-diagnosis",
    category: "electrical",
    title: "Circuit & Switchboard Inspection",
    titleBn: "সার্কিট ও সুইচবোর্ড চেকআপ",
    summary:
      "Trace frequent breaker trips, replace loose sockets or switches, and verify apartment load distribution.",
    detailedDescription:
      "Ideal for flickering lights, warm wall sockets, or MCBs tripping when heavy appliances switch on. Our electrician inspects connections with insulated test instruments, isolates faulty points, and replaces worn modular switches cleanly.",
    imageSrc: "/images/home/service-electrical.jpg",
    imageAlt:
      "Electrician testing a modular wall switchboard with insulated tools",
    estimatedMinBDT: 600,
    estimatedMaxBDT: 1100,
    durationMinutes: 60,
    pricingNote: "Sample labor estimate — switches, sockets, or MCB hardware billed separately.",
    availabilityTier: "same-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    featured: true,
    included: [
      "Voltage and continuity testing across affected circuits",
      "Distribution board (DB) breaker terminal tightening and load check",
      "Replacement labor for up to two standard switches or sockets",
      "Safety test of earthing and residual tripping behavior",
    ],
    notIncluded: [
      "Concealed full-apartment rewiring or concrete wall chasing",
      "Utility meter or DESCO/DPDC main pole line work",
      "Cost of replacement modular switches, MCBs, or cables",
    ],
    preparationSteps: [
      "Keep the apartment main distribution board unlocked and clear of obstructions.",
      "Note which appliance or room triggers the breaker trip if intermittent.",
      "Save unsaved computer work before brief circuit shutoffs during testing.",
    ],
    pricingExplanation: [
      {
        label: "Sample labor range",
        detail: "৳600–৳1,100 covers fault tracing and standard switchboard servicing.",
      },
      {
        label: "Hardware sourcing",
        detail: "You may provide matching brand switches/breakers or ask the electrician to source them after confirming price.",
      },
    ],
    faqs: [
      {
        id: "elec-power-off",
        question: "Will the power to my whole apartment need to be turned off?",
        answer:
          "Usually only the affected room or circuit breaker is switched off during work. Brief main shutoff is only needed if the main isolator is being inspected.",
      },
    ],
  },
  {
    id: "svc-elec-fan-light",
    slug: "ceiling-fan-light-fixture-installation",
    category: "electrical",
    title: "Ceiling Fan & Light Fixture Installation",
    titleBn: "সিলিং ফ্যান ও লাইট ইনস্টলেশন",
    summary:
      "Mount ceiling fans, wall sconces, LED panel lights, or replace noisy fan regulators and capacitors.",
    detailedDescription:
      "Clean, level installation for new apartments or fixture upgrades. Includes anchor check, regulator wiring, balancing check for ceiling fans, and tidy cleanup of packaging dust.",
    imageSrc: "/images/home/why-nearfix-craft.jpg",
    imageAlt:
      "Technician testing electrical connections cleanly inside a contemporary Sylhet apartment",
    estimatedMinBDT: 500,
    estimatedMaxBDT: 1200,
    durationMinutes: 60,
    pricingNote: "Sample estimate for 1–3 fixtures — heavy chandeliers quoted on site.",
    availabilityTier: "next-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    included: [
      "Mounting and wiring of standard ceiling fans or LED lights",
      "Dimmer or step-regulator fitting inside existing switchbox",
      "Operational check for wobble, noise, and switch polarity",
    ],
    notIncluded: [
      "False-ceiling gypsum cutting or structural ceiling hook welding",
      "Heavy multi-tier crystal chandeliers requiring two technicians",
      "Cost of fans, light fixtures, or downrods",
    ],
    preparationSteps: [
      "Confirm all fixture boxes, mounting brackets, and bulbs are on site.",
      "Clear table or seating directly beneath the installation point.",
    ],
    pricingExplanation: [
      {
        label: "Sample installation range",
        detail: "৳500–৳1,200 depending on fixture count and ceiling height.",
      },
      {
        label: "Additional points",
        detail: "Installing more than three fixtures is confirmed up front during inspection.",
      },
    ],
    faqs: [
      {
        id: "elec-fan-ladder",
        question: "Does the electrician bring a ladder?",
        answer:
          "For standard apartment ceilings up to 10 feet, technicians coordinate a compact step ladder when requested in your booking note.",
      },
    ],
  },
  {
    id: "svc-plumb-leak",
    slug: "sink-faucet-leak-repair",
    category: "plumbing",
    title: "Kitchen Sink & Faucet Leak Repair",
    titleBn: "কিচেন সিঙ্ক ও ট্যাপ লিক মেরামত",
    summary:
      "Inspect under-sink traps, reseal leaking joints, and fit replacement cartridges or angle stop valves.",
    detailedDescription:
      "Stops persistent dripping faucets, wet kitchen cabinets, and slow sink drainage. The plumber isolates the local angle valve, checks seals and flexible braided hoses, and tests under full water pressure before finishing.",
    imageSrc: "/images/home/service-plumbing.jpg",
    imageAlt:
      "Plumber adjusting a stainless kitchen mixer faucet with a wrench",
    estimatedMinBDT: 550,
    estimatedMaxBDT: 950,
    durationMinutes: 45,
    pricingNote: "Sample labor estimate — valves, hoses, or cartridges confirmed before fitting.",
    availabilityTier: "same-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    featured: true,
    included: [
      "Under-sink bottle trap and drain joint inspection and resealing",
      "Faucet aerator, washer, or mixer cartridge replacement labor",
      "Angle stop valve and flexible connector leak check",
      "Full pressure test after reassembly",
    ],
    notIncluded: [
      "Breaking kitchen tiles or concealed masonry pipe replacement",
      "Cost of brand-specific ceramic cartridges, mixers, or braided hoses",
      "Main building riser shaft plumbing",
    ],
    preparationSteps: [
      "Empty cleaning bottles or storage bins from the cabinet beneath the sink.",
      "Keep a small bucket and dry floor cloth available near the work area.",
    ],
    pricingExplanation: [
      {
        label: "Sample labor range",
        detail: "৳550–৳950 for standard sink, faucet, or under-counter leak repairs.",
      },
      {
        label: "Fittings & spare parts",
        detail: "Exact valve or cartridge pricing is agreed on site before purchase or installation.",
      },
    ],
    faqs: [
      {
        id: "plumb-shutoff",
        question: "Do I need to turn off the building's main water tank?",
        answer:
          "Usually no—if your apartment has a working kitchen angle valve or bathroom isolation valve, only that line is shut off.",
      },
    ],
  },
  {
    id: "svc-plumb-bathroom",
    slug: "bathroom-fittings-flush-repair",
    category: "plumbing",
    title: "Bathroom Fittings & Commode Flush Repair",
    titleBn: "বাথরুম ফিটিংস ও ফ্লাশ মেরামত",
    summary:
      "Repair running cisterns, replace hand showers or push showers, and seal shower mixer leaks.",
    detailedDescription:
      "Addresses water wastage from continuously running commode flush tanks, low hand-shower pressure, or loose bathroom fixtures. Completed cleanly with non-marring wrenches to protect chrome finishes.",
    imageSrc: "/images/home/service-plumbing.jpg",
    imageAlt:
      "Close-up of plumbing fittings adjustment on clean ceramic tilework",
    estimatedMinBDT: 600,
    estimatedMaxBDT: 1100,
    durationMinutes: 60,
    pricingNote: "Sample labor estimate — cistern mechanisms or shower sets billed separately.",
    availabilityTier: "same-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    included: [
      "Commode cistern float valve and flapper inspection or swap labor",
      "Push shower, hand shower, or bib cock fitting replacement",
      "Silicone edge touch-up around basin drain where needed",
    ],
    notIncluded: [
      "Concealed wall-hung cistern masonry opening",
      "Full commode pan removal and re-tiling",
      "Replacement flush kits or chrome fixtures",
    ],
    preparationSteps: [
      "Keep the bathroom floor dry before arrival and clear toiletries around the basin.",
      "If replacing a fixture with one you already bought, keep the box ready on site.",
    ],
    pricingExplanation: [
      {
        label: "Sample labor range",
        detail: "৳600–৳1,100 covers up to two standard bathroom fitting repairs.",
      },
      {
        label: "Parts confirmation",
        detail: "Dual-flush mechanisms vary by commode brand; the plumber confirms compatibility first.",
      },
    ],
    faqs: [
      {
        id: "plumb-brand-cistern",
        question: "What if my commode uses a specific brand flush kit?",
        answer:
          "The plumber inspects the existing tank internals first and confirms whether a universal dual-flush kit fits or if a brand-specific seal is required.",
      },
    ],
  },
  {
    id: "svc-clean-kitchen-bath",
    slug: "kitchen-bathroom-deep-clean",
    category: "home-cleaning",
    title: "Kitchen & Bathroom Deep Cleaning",
    titleBn: "কিচেন ও বাথরুম ডিপ ক্লিনিং",
    summary:
      "Degreasing exhaust hoods, tile grout scrubbing, fixture descaling, and cabinet exterior detailing.",
    detailedDescription:
      "A methodical deep clean tailored for Sylhet kitchens and bathrooms affected by cooking grease and mineral residue. Focuses on wall tiles, countertops, exhaust fans, mirrors, and chrome fixtures using surface-safe agents.",
    imageSrc: "/images/home/service-cleaning.jpg",
    imageAlt:
      "Bright modern apartment kitchen counter detailed with clean microfiber cloths and tidy tools",
    estimatedMinBDT: 1800,
    estimatedMaxBDT: 2600,
    durationMinutes: 150,
    pricingNote: "Sample estimate — depends on kitchen size and number of bathrooms.",
    availabilityTier: "next-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    featured: true,
    included: [
      "Kitchen hood exterior, stovetop surround, and backsplash degreasing",
      "Cabinet exterior wipe-down and stainless sink descaling",
      "Bathroom wall tile scrubbing, mirror polish, and fixture descaling",
      "Floor scrub and dry microfiber finish",
    ],
    notIncluded: [
      "Inside full pantry cabinets unless emptied beforehand",
      "Permanent rust, acid-burned marble restoration, or exterior high-rise glass",
      "Pest control chemical spraying",
    ],
    preparationSteps: [
      "Clear utensils, spice jars, and personal toiletries from countertops.",
      "Ensure running water and electricity are available during the session.",
    ],
    pricingExplanation: [
      {
        label: "Sample session range",
        detail: "৳1,800–৳2,600 for one standard kitchen and up to two bathrooms.",
      },
      {
        label: "Additional bathrooms",
        detail: "Extra bathrooms or heavy post-renovation dust are confirmed before starting.",
      },
    ],
    faqs: [
      {
        id: "clean-supplies",
        question: "Do cleaners bring their own supplies and cloths?",
        answer:
          "Yes, standard surface-safe degreasers, descalers, brushes, and color-coded microfiber cloths are included in the visit.",
      },
    ],
  },
  {
    id: "svc-clean-apartment",
    slug: "full-apartment-refresh-clean",
    category: "home-cleaning",
    title: "Full Apartment Deep Refresh",
    titleBn: "সম্পূর্ণ ফ্ল্যাট ডিপ ক্লিনিং",
    summary:
      "Room-by-room floor scrubbing, window track vacuuming, fan blade dusting, and balcony wash.",
    detailedDescription:
      "Suitable before family gatherings, seasonal transitions, or move-in preparation. Covers living areas, bedrooms, window channels, doors, switches, and balconies in a structured checklist order.",
    imageSrc: "/images/home/service-cleaning.jpg",
    imageAlt:
      "Spotless contemporary apartment interior with warm daylight across clean tiles",
    estimatedMinBDT: 3200,
    estimatedMaxBDT: 5400,
    durationMinutes: 270,
    pricingNote: "Sample estimate for 1,100–1,800 sq ft apartments — confirmed on site.",
    availabilityTier: "scheduled",
    availableAreaIds: CENTRAL_SYLHET_SAMPLE_AREAS,
    included: [
      "Ceiling fan blades, light fixtures, and upper wall cobweb dusting",
      "Window glass interior and sliding track vacuuming",
      "Door frames, switch plates, and baseboard wipe-down",
      "Full floor mopping and balcony wash",
    ],
    notIncluded: [
      "Sofa/carpet wet shampoo extraction (booked separately)",
      "Moving heavy wardrobes or unpacking personal cartons",
      "Post-construction paint or cement scraping",
    ],
    preparationSteps: [
      "Secure small valuables, documents, and fragile decor before the team arrives.",
      "Confirm apartment building elevator or service entry rules if equipment is brought.",
    ],
    pricingExplanation: [
      {
        label: "Sample range by floor area",
        detail: "৳3,200–৳5,400 based on apartment size (2 to 4 bedrooms) and bathroom count.",
      },
      {
        label: "Team assignment",
        detail: "Nearfix assigns 2 to 3 cleaners depending on apartment square footage.",
      },
    ],
    faqs: [
      {
        id: "clean-move-in",
        question: "Can I book this before moving furniture into a new flat?",
        answer:
          "Yes. Empty-apartment move-in cleans are faster and let the team reach every corner and cabinet interior easily.",
      },
    ],
  },
  {
    id: "svc-appliance-washer",
    slug: "washing-machine-diagnostics",
    category: "appliance-repair",
    title: "Washing Machine & Fridge Diagnostics",
    titleBn: "ওয়াশিং মেশিন ও ফ্রিজ চেকআপ",
    summary:
      "On-site inspection for drainage faults, spin imbalance, cooling drop, or door-seal wear.",
    detailedDescription:
      "Covers front-load and top-load washing machines as well as inverter and non-inverter refrigerators. Our technician checks error codes, inlet filters, drain pumps, thermostats, and compressor operation at home.",
    imageSrc: "/images/home/service-appliance.jpg",
    imageAlt:
      "Technician inspecting a front-loading washing machine in an apartment utility area",
    estimatedMinBDT: 700,
    estimatedMaxBDT: 1300,
    durationMinutes: 60,
    pricingNote: "Sample diagnostic estimate — replacement pumps, belts, or seals quoted separately.",
    availabilityTier: "same-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    featured: true,
    included: [
      "Error-code diagnosis and electrical continuity check",
      "Water inlet mesh and drain pump filter cleaning",
      "Door gasket, leveling feet, or thermostat check",
      "Transparent repair quote before replacing any component",
    ],
    notIncluded: [
      "Replacement drain pumps, drum bearings, inverter boards, or compressor units",
      "Workshop transport if heavy drum disassembly is needed",
    ],
    preparationSteps: [
      "Empty wet laundry from the washing machine or clear items near the fridge back panel.",
      "Note the appliance model number and any blinking panel code.",
    ],
    pricingExplanation: [
      {
        label: "Sample inspection range",
        detail: "৳700–৳1,300 covers on-site troubleshooting and minor filter clearing.",
      },
      {
        label: "Part replacements",
        detail: "If a part must be replaced, exact cost is approved by you before fitting.",
      },
    ],
    faqs: [
      {
        id: "app-warranty",
        question: "Should I check manufacturer warranty first?",
        answer:
          "Yes. If your appliance is still within an active official brand warranty, contacting the brand's authorized center first protects your coverage.",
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
      "Timely servicing for bathroom electric water heaters and kitchen microwaves. Focuses on safe earth-leakage testing, heating element continuity, and pressure-relief checks.",
    imageSrc: "/images/home/service-appliance.jpg",
    imageAlt:
      "Appliance technician checking electrical components with a digital clamp meter",
    estimatedMinBDT: 650,
    estimatedMaxBDT: 1200,
    durationMinutes: 60,
    pricingNote: "Sample inspection & labor range — elements or magnetrons quoted separately.",
    availabilityTier: "next-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    included: [
      "Thermostat, thermal cut-out, and heating element resistance testing",
      "Geyser pressure-release valve and pipe joint check",
      "Microwave door interlock, fuse, and high-voltage safety check",
    ],
    notIncluded: [
      "Internal corroded geyser tank welding",
      "Cost of replacement heating elements, thermostats, or magnetrons",
    ],
    preparationSteps: [
      "Switch off the geyser breaker at least 30 minutes before arrival so tank water cools slightly.",
      "Keep countertop space clear around the microwave.",
    ],
    pricingExplanation: [
      {
        label: "Sample labor range",
        detail: "৳650–৳1,200 depending on unit mounting height and fault complexity.",
      },
      {
        label: "Parts approval",
        detail: "Replacement heating elements or fuses are confirmed before installation.",
      },
    ],
    faqs: [
      {
        id: "geyser-descale",
        question: "Why does my geyser take longer to heat than before?",
        answer:
          "Scale sediment builds up around the heating element over time in household water lines, slowing heat transfer or triggering the thermal cut-out.",
      },
    ],
  },
  {
    id: "svc-paint-accent",
    slug: "single-room-wall-refresh",
    category: "painting",
    title: "Single Room Wall Refresh & Damp Prep",
    titleBn: "রুম পেইন্টিং ও ড্যাম্প রিপেয়ার",
    summary:
      "Surface scraping, putty smoothing, primer coat, and two matte finish coats with floor protection.",
    detailedDescription:
      "Refreshes scuffed living rooms or bedrooms with disciplined prep work. Painters mask wooden trim and switch plates, cover flooring with canvas drop cloths, treat localized plaster flaking, and roll smooth matte coats.",
    imageSrc: "/images/home/service-painting.jpg",
    imageAlt:
      "Freshly rolled warm-alabaster apartment wall with blue masking tape along trim and drop cloth",
    estimatedMinBDT: 4500,
    estimatedMaxBDT: 7500,
    durationMinutes: 360,
    pricingNote: "Sample labor range for one standard bedroom — paint materials & damp-sealers confirmed after wall survey.",
    availabilityTier: "scheduled",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    featured: true,
    included: [
      "Masking of skirting boards, door frames, and switch plates",
      "Floor and nearby furniture covering with clean drop cloths",
      "Localized flaking plaster scraping, putty touch-up, and sanding",
      "One primer coat (where repaired) and two finish roller coats",
    ],
    notIncluded: [
      "Fixing active structural plumbing leaks causing chronic wall seepage",
      "Cost of paint drums, specialized damp-proof membranes, or enamel door polishing",
      "Ceiling scaffolding above standard apartment height",
    ],
    preparationSteps: [
      "Move small wall frames, curtains, and lightweight items away from target walls.",
      "Confirm preferred paint brand and shade code before the scheduled paint day.",
    ],
    pricingExplanation: [
      {
        label: "Sample single-room range",
        detail: "৳4,500–৳7,500 labor estimate for a typical 12×14 ft room depending on wall prep needed.",
      },
      {
        label: "On-site measurement",
        detail: "A brief wall survey confirms exact square footage, putty requirements, and material quantities before painting starts.",
      },
    ],
    faqs: [
      {
        id: "paint-damp",
        question: "Will repainting permanently stop damp walls?",
        answer:
          "Surface putty and damp-proof primer help localized moisture, but if water is leaking from a concealed pipe or exterior crack, the plumbing or masonry source must be repaired first.",
      },
    ],
  },
  {
    id: "svc-paint-touchup",
    slug: "damp-patch-putty-touchup",
    category: "painting",
    title: "Damp Patch & Wall Touch-Up",
    titleBn: "ড্যাম্প প্যাচ ও দেয়াল টাচ-আপ",
    summary:
      "Targeted repair for bubbling paint patches near balconies, AC drain lines, or bathroom outer walls.",
    detailedDescription:
      "A focused half-day visit when a whole-room repaint isn't necessary. Scrapes loose salt-efflorescence plaster, applies fresh putty and sanding, and blends finish coats cleanly across the affected wall section.",
    imageSrc: "/images/home/service-painting.jpg",
    imageAlt:
      "Cleanly masked interior apartment wall prepped with smooth matte finish",
    estimatedMinBDT: 1600,
    estimatedMaxBDT: 2800,
    durationMinutes: 180,
    pricingNote: "Sample estimate for up to 40 sq ft patch area — matching paint shade supplied or confirmed on site.",
    availabilityTier: "scheduled",
    availableAreaIds: CENTRAL_SYLHET_SAMPLE_AREAS,
    included: [
      "Loose paint scraping and wire-brushing of affected wall patch",
      "Putty leveling, drying, and fine sanding",
      "Sealer coat and roller blending over the repaired section",
    ],
    notIncluded: [
      "Full four-wall room repainting",
      "Concealed plumbing leak repair behind tiled walls",
      "Custom tint-matched paint purchase",
    ],
    preparationSteps: [
      "Keep leftover original wall paint or its shade code handy for closest color match.",
      "Move furniture at least 3 feet away from the damp wall.",
    ],
    pricingExplanation: [
      {
        label: "Sample patch range",
        detail: "৳1,600–৳2,800 depending on patch size and whether plaster re-skimming is needed.",
      },
      {
        label: "Color blending note",
        detail: "Older walls fade slightly over time; the painter advises whether corner-to-corner rolling on one wall gives a cleaner finish.",
      },
    ],
    faqs: [
      {
        id: "patch-dry-time",
        question: "Can putty and finish paint be finished in one day?",
        answer:
          "Small thin patches often finish in one half-day visit, while deeper damp plaster may require drying overnight before the final coat.",
      },
    ],
  },
  {
    id: "svc-carpentry-door-cabinet",
    slug: "door-cabinet-hinge-repair",
    category: "carpentry",
    title: "Door, Lock & Cabinet Repair",
    titleBn: "দরজা, লক ও ক্যাবিনেট মেরামত",
    summary:
      "Cabinet hinge alignment, sagging door adjustments, mortise or knob lock replacement, and wall shelf mounting.",
    detailedDescription:
      "Covers common household woodwork adjustments in Sylhet homes—from swollen monsoon-season wooden doors and misaligned kitchen cabinet hinges to replacing worn locks or securely mounting curtain rods and shelves.",
    imageSrc: "/images/home/service-carpentry.jpg",
    imageAlt:
      "Carpenter adjusting a solid wooden cabinet door hinge with a screwdriver and spirit level",
    estimatedMinBDT: 700,
    estimatedMaxBDT: 1400,
    durationMinutes: 60,
    pricingNote: "Sample labor estimate for up to 2–3 fixtures — hardware and locks priced separately.",
    availabilityTier: "next-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    included: [
      "Hinge realignment or replacement on doors and cabinets",
      "Door lock, latch, or handle fitting and adjustment",
      "Basic planing for mildly sticking wooden doors",
      "Clean-up of wood shavings before sign-off",
    ],
    notIncluded: [
      "Custom furniture manufacturing or full wardrobe fabrication",
      "Varnishing, lacquer spraying, or full door frame replacement",
      "Replacement locks, hinges, or wall fasteners",
    ],
    preparationSteps: [
      "Empty the cabinet shelves near the hinges being adjusted.",
      "Keep replacement locks or hinges ready if you prefer specific hardware brands.",
    ],
    pricingExplanation: [
      {
        label: "Sample labor estimate",
        detail: "৳700–৳1,400 depending on number of hinges, locks, or wall drill points.",
      },
      {
        label: "Hardware note",
        detail: "Standard screws are carried on hand; specialized locks or soft-close hinges are quoted before fitting.",
      },
    ],
    faqs: [
      {
        id: "carpentry-hardware",
        question: "Can the carpenter help pick replacement hinges or locks?",
        answer:
          "Yes. The technician inspects the existing cutout size first and can confirm compatible hardware options before installation.",
      },
    ],
  },
  {
    id: "svc-carpentry-shelf-mounting",
    slug: "shelf-curtain-rod-furniture-fitting",
    category: "carpentry",
    title: "Wall Shelf, Curtain Rod & Furniture Fitting",
    titleBn: "ওয়াল শেলফ, পর্দার রড ও ফার্নিচার ফিটিং",
    summary:
      "Level wall drilling and mounting for shelves, curtain rods, mirrors, and flat-pack or home furniture assembly.",
    detailedDescription:
      "Accurate wall mounting and everyday home carpentry for Sylhet apartments and residences—covering spirit-level alignment, masonry wall plugs, curtain brackets, floating shelves, and tightening wobbly beds or study desks.",
    imageSrc: "/images/home/service-carpentry.jpg",
    imageAlt:
      "Carpenter using a screwdriver and spirit level to align wooden interior fixtures cleanly",
    estimatedMinBDT: 650,
    estimatedMaxBDT: 1300,
    durationMinutes: 60,
    pricingNote: "Sample estimate for up to 3 mounting points — anchors, screws, or brackets priced separately if supplied.",
    availabilityTier: "next-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    included: [
      "Wall inspection to avoid visible conduit paths before drilling",
      "Spirit-level measurement and masonry anchor installation",
      "Mounting of up to 3 shelves, curtain rods, or wall frames",
      "Dust wipe-down around drilled points before wrap-up",
    ],
    notIncluded: [
      "Custom woodwork fabrication or wall-to-wall built-in cabinetry",
      "Structural concrete coring or heavy commercial TV truss rigs",
      "Curtain rods, brackets, or shelves themselves",
    ],
    preparationSteps: [
      "Mark or decide the exact height and position for shelves or curtain rods beforehand.",
      "Keep all mounting brackets and accessories unboxed and ready.",
    ],
    pricingExplanation: [
      {
        label: "Sample mounting range",
        detail: "৳650–৳1,300 based on wall material (brick vs. reinforced concrete) and total drill points.",
      },
      {
        label: "Furniture assembly note",
        detail: "Multi-door wardrobes or large beds may require extended labor confirmed on site.",
      },
    ],
    faqs: [
      {
        id: "masonry-drill",
        question: "Does the carpenter bring a hammer drill and spirit level?",
        answer:
          "Yes. Technicians carry standard masonry drilling tools and measuring instruments for typical home installations.",
      },
    ],
  },
  {
    id: "svc-pest-kitchen-gel",
    slug: "kitchen-gel-pest-treatment",
    category: "pest-control",
    title: "Kitchen Gel & Indoor Pest Treatment",
    titleBn: "কিচেন জেল ও পেস্ট কন্ট্রোল সার্ভিস",
    summary:
      "Targeted low-odor gel bait application for kitchen cabinets, under-sink corners, and utility crevices.",
    detailedDescription:
      "Designed for busy family kitchens in Sylhet where harsh chemical sprays are impractical. Focuses on precision gel dots inside hinges, cabinet corners, under-sink joints, and appliance edges without requiring full kitchen evacuation.",
    imageSrc: "/images/home/service-pest-control.jpg",
    imageAlt:
      "Technician wearing nitrile gloves applying precision gel bait along a kitchen cabinet baseboard",
    estimatedMinBDT: 1100,
    estimatedMaxBDT: 2000,
    durationMinutes: 60,
    pricingNote: "Sample estimate for standard kitchen & adjacent utility zone — full-apartment coverage quoted on site.",
    availabilityTier: "next-day",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    included: [
      "Inspection of cabinet hinges, crevices, and moisture zones",
      "Low-odor gel bait placement in targeted kitchen hotspots",
      "Basic perimeter crevice treatment for ants and cockroaches",
      "Post-visit ventilation and hygiene guidance",
    ],
    notIncluded: [
      "Structural termite drilling or wood fumigation",
      "Rodent exclusion masonry or outdoor drain sealing",
      "Deep grease scrubbing prior to gel application",
    ],
    preparationSteps: [
      "Store uncovered food, utensils, and drinking water securely before the visit.",
      "Wipe down heavy countertop grease so gel dots adhere cleanly.",
    ],
    pricingExplanation: [
      {
        label: "Kitchen & utility range",
        detail: "৳1,100–৳2,000 sample estimate based on kitchen size and infestation severity.",
      },
      {
        label: "Follow-up inspection",
        detail: "Recommendations for preventing repeat entry are shared before wrap-up.",
      },
    ],
    faqs: [
      {
        id: "pest-odor",
        question: "Do we need to leave the home during kitchen gel treatment?",
        answer:
          "For standard gel-only kitchen treatments, residents typically do not need to vacate, though keeping children and pets away from treated lower corners is advised.",
      },
    ],
  },
  {
    id: "svc-pest-full-home-prevention",
    slug: "full-home-cockroach-ant-prevention",
    category: "pest-control",
    title: "Full-Home Cockroach & Ant Prevention",
    titleBn: "সম্পূর্ণ বাসার তেলাপোকা ও পিঁপড়া দমন",
    summary:
      "Room-by-room perimeter gel and crevice inspection for kitchens, bathrooms, balconies, and storage cabinets.",
    detailedDescription:
      "A thorough preventive household visit tailored for Sylhet's humid rainy months when ants and cockroaches seek indoor shelter. Covers kitchen cabinetry, bathroom drain edges, utility areas, and floor skirting corners with low-odor targeted products.",
    imageSrc: "/images/home/service-pest-control.jpg",
    imageAlt:
      "Pest control specialist carefully inspecting and treating cabinet baseboards in a clean apartment",
    estimatedMinBDT: 1800,
    estimatedMaxBDT: 3200,
    durationMinutes: 90,
    pricingNote: "Sample estimate for standard 2–3 bedroom home — larger multi-floor residences quoted after inspection.",
    availabilityTier: "scheduled",
    availableAreaIds: CENTRAL_SYLHET_SAMPLE_AREAS,
    included: [
      "Inspection of kitchen, bathrooms, storage rooms, and balcony drains",
      "Targeted gel bait and crevice perimeter application across active zones",
      "Identification of common moisture and entry gaps",
      "Post-treatment ventilation and cleaning timeline guidance",
    ],
    notIncluded: [
      "Structural subterranean termite barrier drilling",
      "Rodent trapping or outdoor garden fogging",
      "Post-visit deep kitchen cabinet scrubbing",
    ],
    preparationSteps: [
      "Cover or store exposed food items, cutlery, and baby feeding utensils.",
      "Ensure under-sink and utility corners are reachable for inspection.",
    ],
    pricingExplanation: [
      {
        label: "Sample apartment range",
        detail: "৳1,800–৳3,200 depending on total rooms, kitchen cabinets, and infestation level.",
      },
      {
        label: "Safety & dry time",
        detail: "The technician confirms exact safe re-entry and wipe-down timing for each treated surface.",
      },
    ],
    faqs: [
      {
        id: "pest-followup",
        question: "How long after treatment can we mop treated corners?",
        answer:
          "Avoid wet mopping directly along treated baseboard edges for 24–48 hours so gel and crevice applications remain effective.",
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
