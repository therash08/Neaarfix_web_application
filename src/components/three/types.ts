import type { ServiceCategorySlug } from "@/types/domain";

/**
 * Architecture contract for the future Phase 5.x Interactive 3D Home Service Living Room.
 * Each object maps directly to an existing NearFix service category or service slug.
 */
export type InteractiveRoomObjectId =
  | "living-room"
  | "air-conditioner"
  | "ceiling-fan"
  | "sofa"
  | "television"
  | "light"
  | "electrical-sockets"
  | "home-appliances";

export interface InteractiveRoomHotspot {
  id: InteractiveRoomObjectId;
  labelEn: string;
  labelBn: string;
  categorySlug: ServiceCategorySlug;
  targetHref: string;
  /** 3D scene anchor coordinates [x, y, z] reserved for future R3F / Spline camera focus. */
  worldPosition: readonly [number, number, number];
}

export const FUTURE_3D_LIVING_ROOM_HOTSPOTS: readonly InteractiveRoomHotspot[] =
  [
    {
      id: "living-room",
      labelEn: "Living Room Cleaning",
      labelBn: "বসার ঘর পরিষ্কার",
      categorySlug: "home-cleaning",
      targetHref: "/services/category/home-cleaning",
      worldPosition: [0, 0.2, 0],
    },
    {
      id: "air-conditioner",
      labelEn: "Air Conditioner",
      labelBn: "এয়ার কন্ডিশনার",
      categorySlug: "ac-repair",
      targetHref: "/services/category/ac-repair",
      worldPosition: [-1.8, 2.3, -2.2],
    },
    {
      id: "ceiling-fan",
      labelEn: "Ceiling Fan",
      labelBn: "সিলিং ফ্যান",
      categorySlug: "fan-services",
      targetHref: "/services/category/fan-services",
      worldPosition: [0, 2.75, 0],
    },
    {
      id: "sofa",
      labelEn: "Sofa & Upholstery",
      labelBn: "সোফা পরিষ্কার",
      categorySlug: "sofa-upholstery",
      targetHref: "/services/category/sofa-upholstery",
      worldPosition: [0, 0.55, -0.8],
    },
    {
      id: "television",
      labelEn: "Television & Mount",
      labelBn: "টিভি ও ইলেকট্রনিক্স",
      categorySlug: "tv-electronics",
      targetHref: "/services/category/tv-electronics",
      worldPosition: [2.1, 1.35, -1.6],
    },
    {
      id: "light",
      labelEn: "Lighting & Fixtures",
      labelBn: "লাইট ও ফিটিংস",
      categorySlug: "electrical",
      targetHref: "/services/category/electrical",
      worldPosition: [-1.2, 2.55, 0.9],
    },
    {
      id: "electrical-sockets",
      labelEn: "Electrical Sockets",
      labelBn: "বৈদ্যুতিক সকেট",
      categorySlug: "electrical",
      targetHref: "/services/category/electrical",
      worldPosition: [1.5, 0.65, -2.15],
    },
    {
      id: "home-appliances",
      labelEn: "Home Appliances",
      labelBn: "ঘরোয়া যন্ত্রপাতি",
      categorySlug: "appliance-repair",
      targetHref: "/services/category/appliance-repair",
      worldPosition: [2.25, 0.75, 0.8],
    },
  ];
