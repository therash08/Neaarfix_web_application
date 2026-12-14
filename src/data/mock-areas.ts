import type { CityOption, ServiceArea } from "@/types/domain";

/**
 * Extensible city architecture for Nearfix Bangladesh.
 * Sylhet City is the default launch city; additional cities can be added
 * without changing location lookup logic.
 */
export const DEFAULT_CITY_ID = "sylhet";
export const DEFAULT_AREA_ID = "zindabazar";

export const MOCK_CITIES: CityOption[] = [
  {
    id: "sylhet",
    name: "Sylhet City",
    nameBn: "সিলেট সিটি",
    district: "Sylhet",
    districtBn: "সিলেট",
    country: "Bangladesh",
    countryBn: "বাংলাদেশ",
    isDefault: true,
    launchStage: "launch-city",
  },
];

/**
 * Editable initial sample neighborhood options in Sylhet City.
 * IMPORTANT: These are sample location options for frontend selection,
 * NOT confirmation of live service or technician availability in an area.
 */
export const MOCK_SERVICE_AREAS: ServiceArea[] = [
  {
    id: "zindabazar",
    name: "Zindabazar",
    nameBn: "জিন্দাবাজার",
    cityId: "sylhet",
    city: "Sylhet",
    cityBn: "সিলেট",
    postalRange: "3100",
    status: "active",
    isSampleOption: true,
  },
  {
    id: "ambarkhana",
    name: "Ambarkhana",
    nameBn: "আম্বরখানা",
    cityId: "sylhet",
    city: "Sylhet",
    cityBn: "সিলেট",
    postalRange: "3100",
    status: "active",
    isSampleOption: true,
  },
  {
    id: "uposhohor",
    name: "Uposhohor",
    nameBn: "উপশহর",
    cityId: "sylhet",
    city: "Sylhet",
    cityBn: "সিলেট",
    postalRange: "3100",
    status: "active",
    isSampleOption: true,
  },
  {
    id: "subidbazar",
    name: "Subidbazar",
    nameBn: "সুবিদবাজার",
    cityId: "sylhet",
    city: "Sylhet",
    cityBn: "সিলেট",
    postalRange: "3100",
    status: "active",
    isSampleOption: true,
  },
  {
    id: "mirabazar",
    name: "Mirabazar",
    nameBn: "মিরাবাজার",
    cityId: "sylhet",
    city: "Sylhet",
    cityBn: "সিলেট",
    postalRange: "3100",
    status: "active",
    isSampleOption: true,
  },
  {
    id: "shibganj",
    name: "Shibganj",
    nameBn: "শিবগঞ্জ",
    cityId: "sylhet",
    city: "Sylhet",
    cityBn: "সিলেট",
    postalRange: "3100",
    status: "active",
    isSampleOption: true,
  },
  {
    id: "tilagor",
    name: "Tilagor",
    nameBn: "টিলাগড়",
    cityId: "sylhet",
    city: "Sylhet",
    cityBn: "সিলেট",
    postalRange: "3100",
    status: "active",
    isSampleOption: true,
  },
  {
    id: "pathantula",
    name: "Pathantula",
    nameBn: "পাঠানটুলা",
    cityId: "sylhet",
    city: "Sylhet",
    cityBn: "সিলেট",
    postalRange: "3100",
    status: "active",
    isSampleOption: true,
  },
  {
    id: "akhalia",
    name: "Akhalia",
    nameBn: "আখালিয়া",
    cityId: "sylhet",
    city: "Sylhet",
    cityBn: "সিলেট",
    postalRange: "3114",
    status: "active",
    isSampleOption: true,
  },
];

export function getCityById(cityId: string): CityOption {
  return MOCK_CITIES.find((c) => c.id === cityId) ?? MOCK_CITIES[0];
}

export function getAreasByCity(cityId: string): ServiceArea[] {
  return MOCK_SERVICE_AREAS.filter((area) => area.cityId === cityId);
}

export function getAreaById(areaId: string): ServiceArea {
  return (
    MOCK_SERVICE_AREAS.find((area) => area.id === areaId) ??
    MOCK_SERVICE_AREAS[0]
  );
}
