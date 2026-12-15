import { MEDIA_REGISTRY, type MediaAssetKey } from "@/data/media-registry";
import type { RoomId, ServiceCategorySlug } from "@/types/domain";

export interface RoomHotspot {
  id: string;
  labelEn: string;
  labelBn: string;
  /** Percentage position on the interactive room diagram (0..100) */
  x: number;
  y: number;
  categorySlug: ServiceCategorySlug;
  searchQuery: string;
}

export interface CatalogRoomDefinition {
  id: RoomId;
  nameEn: string;
  nameBn: string;
  descriptionEn: string;
  descriptionBn: string;
  mediaKey: MediaAssetKey;
  accentHex: string;
  softBgHex: string;
  primaryCategory: ServiceCategorySlug;
  /** Featured on Phase 03 homepage Bento grid (preserves 6-tile Bento layout cleanly) */
  showOnHomepage: boolean;
  bentoSpanClass: string;
  /** Highlight service slugs for quick showcase */
  featuredServiceSlugs: string[];
  hotspots: RoomHotspot[];
}

export const CATALOG_ROOMS: readonly CatalogRoomDefinition[] = [
  {
    id: "kitchen",
    nameEn: "Kitchen",
    nameBn: "রান্নাঘর",
    descriptionEn:
      "Sinks, gas & induction stoves, chimney hoods, refrigerators, water purifiers, cabinets, and deep degreasing.",
    descriptionBn:
      "সিঙ্ক, গ্যাস ও ইন্ডাকশন চুলা, কিচেন হুড, ফ্রিজ, ওয়াটার পিউরিফায়ার, ক্যাবিনেট এবং তেলচিটে পরিষ্কার।",
    mediaKey: "roomKitchen",
    accentHex: "#EA580C",
    softBgHex: "#FFEDD5",
    primaryCategory: "kitchen",
    showOnHomepage: true,
    bentoSpanClass: "lg:col-span-6 lg:row-span-2 min-h-[290px] lg:min-h-[420px]",
    featuredServiceSlugs: [
      "kitchen-bathroom-deep-clean",
      "gas-electric-stove-induction-servicing",
      "ro-water-purifier-install-filter-service",
      "sink-faucet-leak-repair",
    ],
    hotspots: [
      { id: "kit-stove", labelEn: "Gas & Induction Stove", labelBn: "গ্যাস ও ইন্ডাকশন চুলা", x: 26, y: 58, categorySlug: "kitchen", searchQuery: "stove" },
      { id: "kit-hood", labelEn: "Kitchen Hood & Chimney", labelBn: "কিচেন হুড ও চিমনি", x: 26, y: 24, categorySlug: "kitchen", searchQuery: "kitchen hood" },
      { id: "kit-sink", labelEn: "Sink & Purifier", labelBn: "সিঙ্ক ও পিউরিফায়ার", x: 64, y: 54, categorySlug: "water-purifier", searchQuery: "water purifier" },
      { id: "kit-fridge", labelEn: "Refrigerator", labelBn: "ফ্রিজ সার্ভিস", x: 84, y: 42, categorySlug: "refrigerator", searchQuery: "refrigerator" },
    ],
  },
  {
    id: "bathroom",
    nameEn: "Bathroom",
    nameBn: "বাথরুম",
    descriptionEn:
      "Basin & commode unblocking, shower & flush fittings, water geysers, grout sealing, waterproofing, and deep cleaning.",
    descriptionBn:
      "বেসিন ও কমোড পরিষ্কার, শাওয়ার ও ফ্লাশ ফিটিংস, গিজার, গ্রাউট সিলিং, ওয়াটারপ্রুফিং এবং বাথরুম ডিপ ক্লিনিং।",
    mediaKey: "roomBathroom",
    accentHex: "#0D9488",
    softBgHex: "#CCFBF1",
    primaryCategory: "bathroom",
    showOnHomepage: true,
    bentoSpanClass: "lg:col-span-6 min-h-[220px] lg:min-h-[200px]",
    featuredServiceSlugs: [
      "bathroom-cleaning",
      "basin-commode-installation-unblocking",
      "bathroom-fittings-flush-repair",
      "bathroom-grout-silicone-waterproofing",
    ],
    hotspots: [
      { id: "bath-shower", labelEn: "Shower & Geyser", labelBn: "শাওয়ার ও গিজার", x: 25, y: 34, categorySlug: "bathroom", searchQuery: "shower" },
      { id: "bath-basin", labelEn: "Basin & Mirror", labelBn: "বেসিন ও আয়না", x: 54, y: 48, categorySlug: "bathroom", searchQuery: "basin" },
      { id: "bath-commode", labelEn: "Commode & Flush", labelBn: "কমোড ও ফ্লাশ", x: 78, y: 66, categorySlug: "bathroom", searchQuery: "commode" },
      { id: "bath-drain", labelEn: "Drain & Waterproofing", labelBn: "ড্রেন ও ওয়াটারপ্রুফিং", x: 42, y: 80, categorySlug: "bathroom", searchQuery: "waterproofing" },
    ],
  },
  {
    id: "living-room",
    nameEn: "Living Room",
    nameBn: "বসার ঘর",
    descriptionEn:
      "AC servicing, ceiling fans, Smart TV wall mounting, sofa deep cleaning & repair, lighting, curtains, and painting.",
    descriptionBn:
      "এসি সার্ভিসিং, সিলিং ফ্যান, স্মার্ট টিভি ওয়াল মাউন্ট, সোফা ক্লিনিং ও মেরামত, লাইটিং, পর্দা ও দেয়াল রং।",
    mediaKey: "roomLiving",
    accentHex: "#2D6CDF",
    softBgHex: "#D6E4FA",
    primaryCategory: "ac-repair",
    showOnHomepage: true,
    bentoSpanClass: "lg:col-span-6 min-h-[220px] lg:min-h-[200px]",
    featuredServiceSlugs: [
      "ac-basic-servicing",
      "sofa-mattress-deep-cleaning",
      "led-smart-tv-mounting-diagnosis-home-theater",
      "ceiling-fan-inspection-repair",
    ],
    hotspots: [
      { id: "liv-ac", labelEn: "Split AC Unit", labelBn: "স্প্লিট এসি", x: 22, y: 20, categorySlug: "ac-repair", searchQuery: "ac" },
      { id: "liv-tv", labelEn: "Smart TV & Soundbar", labelBn: "স্মার্ট টিভি ও সাউন্ডবার", x: 76, y: 38, categorySlug: "tv-electronics", searchQuery: "tv" },
      { id: "liv-sofa", labelEn: "Sofa & Upholstery", labelBn: "সোফা ও গদি", x: 46, y: 68, categorySlug: "sofa-upholstery", searchQuery: "sofa" },
      { id: "liv-curtain", labelEn: "Curtains & Blinds", labelBn: "পর্দা ও ব্লাইন্ডস", x: 16, y: 52, categorySlug: "interior-decoration", searchQuery: "curtain" },
    ],
  },
  {
    id: "bedroom",
    nameEn: "Bedroom",
    nameBn: "শোবার ঘর",
    descriptionEn:
      "Split AC wash, ceiling fans, bed & wardrobe assembly, lighting & sockets, curtains, mattress cleaning, and Wi-Fi coverage.",
    descriptionBn:
      "এসি ওয়াশ, সিলিং ফ্যান, খাট ও আলমারি মেরামত, লাইট ও সকেট, পর্দা, ম্যাট্রেস ক্লিনিং এবং ওয়াই-ফাই নেটওয়ার্ক।",
    mediaKey: "roomBedroom",
    accentHex: "#7C3AED",
    softBgHex: "#EDE9FE",
    primaryCategory: "fan-services",
    showOnHomepage: true,
    bentoSpanClass: "lg:col-span-4 min-h-[210px]",
    featuredServiceSlugs: [
      "split-ac-master-service",
      "ceiling-fan-inspection-repair",
      "bed-wardrobe-furniture-repair-assembly",
      "switch-socket-repair",
    ],
    hotspots: [
      { id: "bed-fan", labelEn: "Ceiling Fan", labelBn: "সিলিং ফ্যান", x: 50, y: 18, categorySlug: "fan-services", searchQuery: "fan" },
      { id: "bed-mattress", labelEn: "Bed & Mattress", labelBn: "খাট ও ম্যাট্রেস", x: 48, y: 66, categorySlug: "sofa-upholstery", searchQuery: "mattress" },
      { id: "bed-wardrobe", labelEn: "Wardrobe & Hinges", labelBn: "আলমারি ও কব্জা", x: 82, y: 46, categorySlug: "carpentry", searchQuery: "wardrobe" },
      { id: "bed-socket", labelEn: "Switches & Wi-Fi", labelBn: "সুইচ ও ওয়াই-ফাই", x: 18, y: 52, categorySlug: "electrical", searchQuery: "switch" },
    ],
  },
  {
    id: "dining-room",
    nameEn: "Dining Room",
    nameBn: "ডাইনিং রুম",
    descriptionEn:
      "Dining table & chair repairs, chandelier & pendant lighting, refrigerator care, floor polishing, and basin plumbing.",
    descriptionBn:
      "ডাইনিং টেবিল ও চেয়ার মেরামত, ঝাড়বাতি ও লাইট স্থাপন, ফ্রিজ কেয়ার, ফ্লোর পলিশিং ও ডাইনিং বেসিন প্লাম্বিং।",
    mediaKey: "roomDining",
    accentHex: "#D97706",
    softBgHex: "#FEF3C7",
    primaryCategory: "carpentry",
    showOnHomepage: false,
    bentoSpanClass: "lg:col-span-4 min-h-[210px]",
    featuredServiceSlugs: [
      "bed-wardrobe-furniture-repair-assembly",
      "chandelier-outdoor-doorbell-installation",
      "tiles-flooring-grout-marble-polishing",
      "refrigerator-diagnosis",
    ],
    hotspots: [
      { id: "din-light", labelEn: "Pendant & Chandelier", labelBn: "ঝাড়বাতি ও সিলিং লাইট", x: 50, y: 20, categorySlug: "electrical", searchQuery: "chandelier" },
      { id: "din-table", labelEn: "Dining Table & Chairs", labelBn: "ডাইনিং টেবিল ও চেয়ার", x: 52, y: 62, categorySlug: "carpentry", searchQuery: "dining table" },
      { id: "din-floor", labelEn: "Tile & Marble Polish", labelBn: "টাইলস ও মার্বেল পলিশ", x: 78, y: 80, categorySlug: "tiles-flooring", searchQuery: "marble polish" },
    ],
  },
  {
    id: "balcony",
    nameEn: "Balcony",
    nameBn: "বারান্দা",
    descriptionEn:
      "Washing machines, balcony plants & repotting, sliding glass & mosquito nets, outdoor AC units, drains, and balcony cleaning.",
    descriptionBn:
      "ওয়াশিং মেশিন, বারান্দার গাছ ও টব, স্লাইডিং গ্লাস ও মশার নেট, আউটডোর এসি, ড্রেন ও বারান্দা পরিষ্কার।",
    mediaKey: "roomBalcony",
    accentHex: "#65A30D",
    softBgHex: "#ECFCCB",
    primaryCategory: "washing-machine",
    showOnHomepage: true,
    bentoSpanClass: "lg:col-span-4 min-h-[210px]",
    featuredServiceSlugs: [
      "washing-machine-diagnostics",
      "balcony-rooftop-lawn-gardening-maintenance",
      "door-window-aluminum-glass-mosquito-net",
      "room-balcony-rooftop-staircase-cleaning",
    ],
    hotspots: [
      { id: "bal-plants", labelEn: "Balcony Plants", labelBn: "বারান্দার গাছ", x: 30, y: 62, categorySlug: "gardening", searchQuery: "balcony garden" },
      { id: "bal-window", labelEn: "Sliding Glass & Net", labelBn: "গ্লাস ও মশার নেট", x: 70, y: 40, categorySlug: "door-window-glass", searchQuery: "mosquito net" },
      { id: "bal-washer", labelEn: "Washing Machine", labelBn: "ওয়াশিং মেশিন", x: 52, y: 74, categorySlug: "washing-machine", searchQuery: "washing machine" },
    ],
  },
  {
    id: "rooftop",
    nameEn: "Rooftop",
    nameBn: "ছাদ",
    descriptionEn:
      "Overhead water tank cleaning, roof waterproofing & leakage assessment, solar panel maintenance, rooftop gardens, and water pumps.",
    descriptionBn:
      "ছাদের পানির ট্যাংক পরিষ্কার, ছাদ ওয়াটারপ্রুফিং ও লিকেজ পরীক্ষা, সোলার প্যানেল, ছাদবাগান ও পানির পাম্প।",
    mediaKey: "roomRooftop",
    accentHex: "#0369A1",
    softBgHex: "#E0F2FE",
    primaryCategory: "water-pump-tank",
    showOnHomepage: false,
    bentoSpanClass: "lg:col-span-4 min-h-[210px]",
    featuredServiceSlugs: [
      "water-tank-cleaning-installation",
      "masonry-plaster-roof-wall-waterproofing",
      "solar-panel-generator-maintenance",
      "balcony-rooftop-lawn-gardening-maintenance",
    ],
    hotspots: [
      { id: "roof-tank", labelEn: "Overhead Water Tank", labelBn: "ছাদের পানির ট্যাংক", x: 24, y: 36, categorySlug: "water-pump-tank", searchQuery: "overhead tank" },
      { id: "roof-solar", labelEn: "Solar Panels", labelBn: "সোলার প্যানেল", x: 64, y: 32, categorySlug: "ips-ups-solar", searchQuery: "solar" },
      { id: "roof-waterproof", labelEn: "Roof Waterproofing", labelBn: "ছাদ ওয়াটারপ্রুফিং", x: 48, y: 72, categorySlug: "masonry-construction", searchQuery: "roof waterproofing" },
    ],
  },
  {
    id: "garage",
    nameEn: "Garage",
    nameBn: "গ্যারেজ",
    descriptionEn:
      "Water pumps & ground reserve tanks, IPS/generator care, gate locks, CCTV security cameras, outdoor lights, and garage wash.",
    descriptionBn:
      "পানির মোটর ও রিজার্ভ ট্যাংক, আইপিএস ও জেনারেটর, গেটের তালা, সিসিটিভি ক্যামেরা, আউটডোর লাইট ও গ্যারেজ পরিষ্কার।",
    mediaKey: "roomGarage",
    accentHex: "#475569",
    softBgHex: "#E2E8F0",
    primaryCategory: "water-pump-tank",
    showOnHomepage: false,
    bentoSpanClass: "lg:col-span-4 min-h-[210px]",
    featuredServiceSlugs: [
      "water-pump-motor-installation-repair",
      "residential-cctv-intercom-smart-home-setup",
      "authorized-door-lock-smart-lock-security",
      "ips-ups-inverter-battery-servicing",
    ],
    hotspots: [
      { id: "gar-pump", labelEn: "Water Motor & Pump", labelBn: "পানির মোটর", x: 26, y: 66, categorySlug: "water-pump-tank", searchQuery: "water pump" },
      { id: "gar-cctv", labelEn: "Gate CCTV Camera", labelBn: "গেট সিসিটিভি", x: 76, y: 24, categorySlug: "cctv-smart-home", searchQuery: "cctv" },
      { id: "gar-lock", labelEn: "Gate Lock & Security", labelBn: "গেটের তালা", x: 54, y: 54, categorySlug: "lock-home-security", searchQuery: "gate lock" },
    ],
  },
  {
    id: "staircase",
    nameEn: "Staircase",
    nameBn: "সিঁড়ি",
    descriptionEn:
      "Staircase cleaning, railing & grill painting, plaster/step repair, intercom & CCTV wiring, and hallway lighting.",
    descriptionBn:
      "সিঁড়ি পরিষ্কার, রেলিং ও গ্রিল রং, ধাপ ও প্লাস্টার মেরামত, ইন্টারকম ও সিসিটিভি এবং সিঁড়ির লাইট স্থাপন।",
    mediaKey: "roomStaircase",
    accentHex: "#64748B",
    softBgHex: "#F1F5F9",
    primaryCategory: "home-cleaning",
    showOnHomepage: false,
    bentoSpanClass: "lg:col-span-4 min-h-[210px]",
    featuredServiceSlugs: [
      "room-balcony-rooftop-staircase-cleaning",
      "chandelier-outdoor-doorbell-installation",
      "masonry-plaster-roof-wall-waterproofing",
      "residential-cctv-intercom-smart-home-setup",
    ],
    hotspots: [
      { id: "st-light", labelEn: "Hallway Lighting", labelBn: "সিঁড়ির লাইট", x: 35, y: 22, categorySlug: "electrical", searchQuery: "wall light" },
      { id: "st-steps", labelEn: "Steps & Cleaning", labelBn: "সিঁড়ি পরিষ্কার ও মেরামত", x: 56, y: 68, categorySlug: "home-cleaning", searchQuery: "staircase cleaning" },
    ],
  },
  {
    id: "garden",
    nameEn: "Garden",
    nameBn: "বাগান",
    descriptionEn:
      "Lawn maintenance, plant trimming, garden cleaning, outdoor watering lines, mosquito perimeter care, and exterior lights.",
    descriptionBn:
      "লন রক্ষণাবেক্ষণ, গাছ ছাঁটাই, বাগান পরিষ্কার, পানির লাইন, মশা প্রতিরোধ এবং বাগানের আউটডোর লাইটিং।",
    mediaKey: "roomGarden",
    accentHex: "#16A34A",
    softBgHex: "#DCFCE7",
    primaryCategory: "gardening",
    showOnHomepage: false,
    bentoSpanClass: "lg:col-span-4 min-h-[210px]",
    featuredServiceSlugs: [
      "balcony-rooftop-lawn-gardening-maintenance",
      "termite-bedbug-mosquito-rodent-pest-management",
      "chandelier-outdoor-doorbell-installation",
      "water-pump-motor-installation-repair",
    ],
    hotspots: [
      { id: "grd-lawn", labelEn: "Lawn & Trimming", labelBn: "লন ও গাছ ছাঁটাই", x: 46, y: 66, categorySlug: "gardening", searchQuery: "lawn" },
      { id: "grd-pest", labelEn: "Mosquito Care", labelBn: "মশা দমন", x: 74, y: 42, categorySlug: "pest-control", searchQuery: "mosquito" },
    ],
  },
  {
    id: "entire-home",
    nameEn: "Entire Home",
    nameBn: "সম্পূর্ণ বাসা",
    descriptionEn:
      "Full apartment cleaning, home shifting, complete house painting, full-home pest control, IPS backup, security, and handyman visits.",
    descriptionBn:
      "সম্পূর্ণ বাসা ডিপ ক্লিনিং, বাসা পরিবর্তন, সম্পূর্ণ ফ্ল্যাট রং, ফুল-হোম পেস্ট কন্ট্রোল, আইপিএস, নিরাপত্তা ও হ্যান্ডিম্যান সেবা।",
    mediaKey: "roomEntireHome",
    accentHex: "#059669",
    softBgHex: "#D1FAE5",
    primaryCategory: "home-cleaning",
    showOnHomepage: true,
    bentoSpanClass: "lg:col-span-4 min-h-[210px]",
    featuredServiceSlugs: [
      "full-apartment-refresh-clean",
      "home-apartment-shifting-packing-transport",
      "general-handyman-mounting-multi-task-visit",
      "full-home-cockroach-ant-prevention",
    ],
    hotspots: [
      { id: "home-clean", labelEn: "Full Home Cleaning", labelBn: "সম্পূর্ণ বাসা পরিষ্কার", x: 28, y: 62, categorySlug: "home-cleaning", searchQuery: "full home cleaning" },
      { id: "home-shift", labelEn: "Home Shifting", labelBn: "বাসা পরিবর্তন", x: 54, y: 42, categorySlug: "home-shifting", searchQuery: "shifting" },
      { id: "home-handy", labelEn: "General Handyman", labelBn: "সাধারণ মেরামত", x: 78, y: 58, categorySlug: "handyman", searchQuery: "handyman" },
    ],
  },
];

export function getRoomById(id: string): CatalogRoomDefinition | undefined {
  return CATALOG_ROOMS.find((r) => r.id === id);
}

export function getRoomMedia(room: CatalogRoomDefinition) {
  return MEDIA_REGISTRY[room.mediaKey];
}
