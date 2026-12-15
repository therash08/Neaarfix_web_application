/**
 * Verified local photography attribution and licensing registry for NearFix.
 * Every photograph below is a genuine, real-life photograph sourced under the
 * free Unsplash License and stored locally inside public/images/.
 *
 * Notice: Stock photography subjects represent authentic household repair and
 * residential environments; they do not represent verified NearFix staff.
 */

export interface MediaAssetRecord {
  id: string;
  localPath: string;
  originalSourceUrl: string;
  creator: string;
  sourcePlatform: "Unsplash";
  license: "Unsplash License (Free for commercial use)";
  attributionRequirement: string;
  intendedUsage: string;
  description: string;
  altEn: string;
  altBn: string;
  width: number;
  height: number;
  objectPosition: string;
}

export const MEDIA_REGISTRY = {
  heroElectrician: {
    id: "_2AlIm-F6pw",
    localPath: "/images/hero/electrician-work.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/electrician-installing-wiring-with-yellow-hardhat-_2AlIm-F6pw",
    creator: "Emmanuel Ikwuegbu",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage: "Homepage hero primary dominant photograph",
    description:
      "Electrician wearing protective gloves and safety helmet installing a wall electrical switch unit",
    altEn:
      "Electrician in safety helmet and insulated gloves carefully inspecting a residential wall switch box",
    altBn:
      "নিরাপত্তা হেলমেট ও গ্লাভস পরা একজন ইলেকট্রিশিয়ান দেয়ালের বৈদ্যুতিক সুইচবক্স পরীক্ষা করছেন",
    width: 1200,
    height: 801,
    objectPosition: "52% 24%",
  },
  heroAcMaintenance: {
    id: "8RbiLgfqoqQ",
    localPath: "/images/hero/ac-technician-main.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/technician-servicing-outdoor-air-conditioning-unit-8RbiLgfqoqQ",
    creator: "Joel Muniz",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage: "Hero gallery & Service gallery — AC maintenance hands",
    description:
      "Technician hands connecting a pressure service hose to an air conditioning unit",
    altEn:
      "Technician connecting a service manifold hose to a residential air conditioning unit",
    altBn:
      "টেকনিশিয়ান একটি আবাসিক এসি ইউনিটে সার্ভিস হোস সংযুক্ত করছেন",
    width: 1200,
    height: 800,
    objectPosition: "45% 50%",
  },
  heroTools: {
    id: "Cx5Lk7Rv-vE",
    localPath: "/images/hero/plumber-work.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/a-man-holding-a-wrench-in-front-of-a-wall-of-tools-Cx5Lk7Rv-vE",
    creator: "Anton Savinov",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage: "How It Works & Service gallery — mechanical tool prep",
    description:
      "Technician cutting and fitting metal pipe tubing with a pipe cutter in front of organized tools",
    altEn:
      "Service technician adjusting a pipe cutter with organized repair wrenches in the background",
    altBn:
      "সার্ভিস টেকনিশিয়ান মেরামতের যন্ত্রপাতিসহ পাইপ কাটার ব্যবহার করছেন",
    width: 1200,
    height: 800,
    objectPosition: "55% 45%",
  },
  serviceAc: {
    id: "L5sEqpQukJI",
    localPath: "/images/services/ac-servicing.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/technician-servicing-outdoor-air-conditioning-unit-L5sEqpQukJI",
    creator: "Joel Muniz",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage: "Hero secondary photo, AC Servicing category & featured cards",
    description:
      "Technician servicing an outdoor air conditioning unit with pressure gauge",
    altEn:
      "AC technician checking refrigerant pressure on a residential outdoor air conditioning unit",
    altBn:
      "এসি টেকনিশিয়ান প্রেশার গজ ব্যবহার করে আবাসিক এসি ইউনিট পরীক্ষা করছেন",
    width: 1200,
    height: 1800,
    objectPosition: "22% 24%",
  },
  serviceElectricalPanel: {
    id: "PkHf7BUWbtk",
    localPath: "/images/services/electrical-panel.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/electrician-testing-electrical-panel-with-multimeter-PkHf7BUWbtk",
    creator: "Toolmash Expo",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage:
      "Electrical Services category, featured cards & Join Provider card",
    description:
      "Electrician in insulated gloves testing circuit breakers with multimeter probes",
    altEn:
      "Electrician wearing insulated gloves testing a circuit breaker panel with multimeter probes",
    altBn:
      "নিরাপদ গ্লাভস পরে মাল্টিমিটার দিয়ে বৈদ্যুতিক সার্কিট ব্রেকার প্যানেল পরীক্ষা করা হচ্ছে",
    width: 1200,
    height: 900,
    objectPosition: "45% 48%",
  },
  serviceElectricalOutlet: {
    id: "Gcy-oxihUPQ",
    localPath: "/images/services/electrical-outlet.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/person-using-screwdriver-on-electrical-outlet-Gcy-oxihUPQ",
    creator: "David Cruz Naira",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage: "Switch & Socket repair card & Service gallery",
    description:
      "Technician in black work gloves adjusting a residential wall socket with a screwdriver",
    altEn:
      "Technician in protective gloves tightening a residential wall electrical socket",
    altBn:
      "সুরক্ষা গ্লাভস পরে দেয়ালের বৈদ্যুতিক সকেট মেরামত করছেন একজন টেকনিশিয়ান",
    width: 1200,
    height: 675,
    objectPosition: "50% 45%",
  },
  servicePlumbingSink: {
    id: "vDQ-e3RtaoE",
    localPath: "/images/services/plumbing-sink.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/a-faucet-running-water-from-a-kitchen-sink-vDQ-e3RtaoE",
    creator: "Imani",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage: "Plumbing Services category, featured cards & Service gallery",
    description: "Clean kitchen sink stainless faucet with running water",
    altEn:
      "Stainless steel kitchen faucet and sink tested for smooth water flow",
    altBn: "রান্নাঘরের স্টেইনলেস স্টিলের ট্যাপ ও সিঙ্কের পানির প্রবাহ পরীক্ষা",
    width: 1200,
    height: 800,
    objectPosition: "50% 50%",
  },
  serviceHomeCleaning: {
    id: "2NcTLdFHpH8",
    localPath: "/images/services/home-cleaning.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/a-woman-mops-a-bright-modern-living-room-floor-2NcTLdFHpH8",
    creator: "Vitaly Gariev",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage:
      "Hero secondary photo, Home Cleaning category & featured cards",
    description:
      "Cleaning specialist wearing gloves mopping a sunlit modern residential floor",
    altEn:
      "Home cleaning specialist wearing gloves mopping a bright residential living room floor",
    altBn:
      "হোম ক্লিনিং কর্মী গ্লাভস পরে আলোঝলমলে বসার ঘরের মেঝে পরিষ্কার করছেন",
    width: 1200,
    height: 675,
    objectPosition: "36% 24%",
  },
  serviceKitchenCleaning: {
    id: "auF6A1jz8Ac",
    localPath: "/images/services/kitchen-cleaning.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/person-cleaning-kitchen-counter-auF6A1jz8Ac",
    creator: "Bayu Syaits",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage: "Kitchen cleaning card & Service gallery",
    description:
      "Person wiping and organizing a bright modern kitchen counter with a wall AC above",
    altEn:
      "Person wiping and sanitizing a bright residential kitchen counter beside the sink",
    altBn:
      "আবাসিক রান্নাঘরের কাউন্টার ও সিঙ্কের পাশ পরিষ্কার করা হচ্ছে",
    width: 1200,
    height: 2130,
    objectPosition: "62% 52%",
  },
  serviceBathroomCleaning: {
    id: "gqP96iagklM",
    localPath: "/images/services/bathroom-cleaning.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/a-bathroom-sink-with-two-cleaning-products-on-it-gqP96iagklM",
    creator: "GoGoNano",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage: "Bathroom deep cleaning card & Service gallery",
    description: "Sparkling clean residential bathroom basin with cleaning bottles",
    altEn:
      "Clean residential bathroom sink and mirror prepared with sanitizing supplies",
    altBn:
      "পরিষ্কার-পরিচ্ছন্ন আবাসিক বাথরুমের বেসিন ও ক্লিনিং উপকরণ",
    width: 1200,
    height: 801,
    objectPosition: "50% 55%",
  },
  serviceAppliance: {
    id: "G6ZB_H9482A",
    localPath: "/images/services/appliance-repair.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/a-white-washing-machine-G6ZB_H9482A",
    creator: "Andrey Matveev",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage: "Appliance Repair category & cards",
    description: "White front-loading household washing machine",
    altEn: "Residential front-loading washing machine prepared for inspection",
    altBn: "পরিদর্শনের জন্য প্রস্তুত আবাসিক ফ্রন্ট-লোডিং ওয়াশিং মেশিন",
    width: 1200,
    height: 900,
    objectPosition: "50% 45%",
  },
  servicePainting: {
    id: "Azz07JvM-EA",
    localPath: "/images/services/painting-wall.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/person-painting-wall-with-roller-Azz07JvM-EA",
    creator: "Barney Goodman",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage: "Painting Services category, cards & Service gallery",
    description: "Person applying fresh coat of paint to a residential interior wall",
    altEn: "Painter rolling a smooth fresh coat of paint onto an interior home wall",
    altBn: "পেইন্টার রোলার দিয়ে ঘরের ভেতরের দেয়ালে নতুন রং করছেন",
    width: 1200,
    height: 805,
    objectPosition: "52% 38%",
  },
  serviceCarpentry: {
    id: "Q3stHYxwJWM",
    localPath: "/images/services/carpentry-wood.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/a-person-that-is-cutting-a-piece-of-wood-Q3stHYxwJWM",
    creator: "Collab Media",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage: "Carpentry Services category, cards & Service gallery",
    description: "Artisan hands restoring and finishing a solid timber tabletop",
    altEn: "Carpenter finishing and restoring a solid wooden furniture panel by hand",
    altBn: "কাঠমিস্ত্রি যত্নসহকারে কাঠের আসবাবপত্র মেরামত ও ফিনিশিং করছেন",
    width: 1200,
    height: 800,
    objectPosition: "55% 45%",
  },
  servicePestControl: {
    id: "Fri42J4n1fk",
    localPath: "/images/services/pest-control.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/water-spraying-in-the-air-with-green-foliage-Fri42J4n1fk",
    creator: "cool guy jon",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage: "Pest Control category & cards",
    description: "Fine mist spray treatment for outdoor perimeter and home protection",
    altEn: "Precision spray treatment mist for residential pest prevention",
    altBn: "বাসাবাড়ির পোকামাকড় দমনে সূক্ষ্ম স্প্রে ট্রিটমেন্ট",
    width: 1200,
    height: 900,
    objectPosition: "50% 50%",
  },
  roomKitchen: {
    id: "UPbYh3A5cdg",
    localPath: "/images/rooms/kitchen.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/white-and-brown-kitchen-counter-UPbYh3A5cdg",
    creator: "Zac Gudakov",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage: "Explore Services by Room — Kitchen",
    description: "Bright residential kitchen island with sink, appliances, and wood cabinets",
    altEn: "Bright modern residential kitchen with sink, built-in oven, and wood cabinetry",
    altBn: "সিঙ্ক, ওভেন ও কাঠের কেবিনেটসহ আলোঝলমলে আধুনিক রান্নাঘর",
    width: 1200,
    height: 800,
    objectPosition: "45% 58%",
  },
  roomBathroom: {
    id: "Aac7IlKnYX8",
    localPath: "/images/rooms/bathroom.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/white-ceramic-bathtub-near-green-potted-plant-Aac7IlKnYX8",
    creator: "Steven Ungermann",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage: "Explore Services by Room — Bathroom",
    description: "Clean modern residential bathroom with basin, faucet, and ceramic tub",
    altEn: "Clean residential bathroom with modern sink faucet, mirror, and bathtub",
    altBn: "আধুনিক বেসিন, কল ও পরিচ্ছন্ন বাথটাবসহ বাথরুম",
    width: 1200,
    height: 801,
    objectPosition: "52% 58%",
  },
  roomBedroom: {
    id: "gooFl1sx3ow",
    localPath: "/images/rooms/bedroom.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/a-modern-bedroom-with-a-neatly-made-bed-gooFl1sx3ow",
    creator: "Aleksandra Dementeva",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage: "Explore Services by Room — Bedroom",
    description: "Quiet, sunlit residential bedroom with tidy bedding and lighting",
    altEn: "Comfortable sunlit residential bedroom with clean bedding and wall fixtures",
    altBn: "পরিচ্ছন্ন ও আরামদায়ক শোবার ঘর",
    width: 1200,
    height: 1800,
    objectPosition: "50% 52%",
  },
  roomLiving: {
    id: "c0JoR_-2x3E",
    localPath: "/images/rooms/living-room.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/a-living-room-filled-with-furniture-and-a-mirror-c0JoR_-2x3E",
    creator: "Spacejoy",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage: "Explore Services by Room — Living Room",
    description: "Warm residential living room with sofa, lighting, and painted walls",
    altEn: "Warm modern living room with sofa, lamp, and freshly painted walls",
    altBn: "সোফা, আলো ও পরিপাটি দেয়ালসহ বসার ঘর",
    width: 1200,
    height: 879,
    objectPosition: "50% 50%",
  },
  roomBalcony: {
    id: "Iokni0j40NM",
    localPath: "/images/rooms/balcony.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/a-balcony-with-a-potted-plant-on-it-Iokni0j40NM",
    creator: "Ruth C",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage: "Explore Services by Room — Balcony & Outdoor",
    description: "Apartment balcony with potted plants and residential exterior wall",
    altEn: "Sunny residential apartment balcony with potted plants",
    altBn: "গাছপালা সাজানো আবাসিক ফ্ল্যাটের বারান্দা",
    width: 1200,
    height: 1800,
    objectPosition: "50% 55%",
  },
  roomEntireHome: {
    id: "0sDzRgrN_pI",
    localPath: "/images/rooms/entire-home.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/gray-and-white-living-room-set-0sDzRgrN_pI",
    creator: "Lotus Design N Print",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage: "Explore Services by Room — Entire Home",
    description: "Spacious modern residential home interior",
    altEn: "Well-maintained modern home interior ready for full-home care",
    altBn: "সুন্দরভাবে রক্ষণাবেক্ষণ করা সম্পূর্ণ বাসাবাড়ির অভ্যন্তর",
    width: 1200,
    height: 800,
    objectPosition: "50% 50%",
  },
  featureWhyNearfix: {
    id: "eP1ZaY1cWJw",
    localPath: "/images/features/why-nearfix-home.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/woman-happily-vacuuming-a-bright-modern-living-room-eP1ZaY1cWJw",
    creator: "Vitaly Gariev",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage: "Why Choose NearFix lifestyle feature photograph",
    description: "Bright residential living space during everyday home care",
    altEn: "Bright sunlit living room being cared for with modern cleaning equipment",
    altBn: "আলোঝলমলে বসার ঘরে আধুনিক উপকরণে ঘরের যত্ন নেওয়া হচ্ছে",
    width: 1200,
    height: 675,
    objectPosition: "36% 24%",
  },
  featureJoinCustomer: {
    id: "2xb1csEK8As",
    localPath: "/images/features/join-customer.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/a-happy-family-of-three-sitting-on-a-couch-2xb1csEK8As",
    creator: "Vitaly Gariev",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage: "Join NearFix — Customer account entry card",
    description: "Smiling family relaxing comfortably together in their living room",
    altEn: "Happy family relaxing comfortably at home on their living room sofa",
    altBn: "নিজের ঘরের সোফায় স্বস্তিতে বসে থাকা একটি সুখী পরিবার",
    width: 1200,
    height: 675,
    objectPosition: "50% 28%",
  },
  featureSylhet: {
    id: "i3W2OJRKsL0",
    localPath: "/images/features/sylhet-city.jpg",
    originalSourceUrl:
      "https://unsplash.com/photos/a-lush-green-tea-field-surrounded-by-trees-i3W2OJRKsL0",
    creator: "Mosharraf Hossain",
    sourcePlatform: "Unsplash",
    license: "Unsplash License (Free for commercial use)",
    attributionRequirement:
      "Not required by Unsplash License; credited in NearFix media registry.",
    intendedUsage: "Sylhet City Coverage section editorial photograph",
    description: "Lush green Sylhet tea garden hills surrounded by shade trees",
    altEn: "Lush green tea garden hills of Sylhet, Bangladesh under soft morning light",
    altBn: "সিলেট, বাংলাদেশের সবুজ চা বাগান ও প্রাকৃতিক দৃশ্য",
    width: 1200,
    height: 598,
    objectPosition: "50% 50%",
  },
} as const satisfies Record<string, MediaAssetRecord>;

export type MediaAssetKey = keyof typeof MEDIA_REGISTRY;
export const ALL_MEDIA_ASSETS: readonly MediaAssetRecord[] =
  Object.values(MEDIA_REGISTRY);
