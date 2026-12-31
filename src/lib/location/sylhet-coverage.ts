import {
  DEFAULT_AREA_ID,
  MOCK_SERVICE_AREAS,
  OTHER_SYLHET_AREA_ID,
  getAreaById,
} from "@/data/mock-areas";
import type { ServiceArea } from "@/types/domain";

export interface GeoCoordinate {
  lat: number;
  lng: number;
}

/**
 * Sylhet City central reference point (Zindabazar / Court Point core).
 */
export const SYLHET_CENTER: GeoCoordinate = {
  lat: 24.8949,
  lng: 91.8687,
};

/**
 * Conservative Sylhet City coverage boundary (~14 km radius around Sylhet core).
 * Coordinates beyond this radius are reported transparently as outside the
 * current Sylhet City launch zone.
 */
export const SYLHET_COVERAGE_RADIUS_KM = 14;

/**
 * Reference coordinates for NearFix's configured Sylhet City neighborhoods.
 * Used strictly for map camera centering, pin placement, and nearest-area
 * suggestion when the customer chooses GPS lookup.
 */
export const SYLHET_AREA_COORDINATES: Record<string, GeoCoordinate> = {
  zindabazar: { lat: 24.8949, lng: 91.8687 },
  ambarkhana: { lat: 24.9068, lng: 91.8698 },
  uposhohor: { lat: 24.8886, lng: 91.8832 },
  subidbazar: { lat: 24.9052, lng: 91.8562 },
  mirabazar: { lat: 24.8975, lng: 91.8803 },
  shibganj: { lat: 24.8998, lng: 91.8902 },
  tilagor: { lat: 24.8971, lng: 91.9032 },
  pathantula: { lat: 24.9089, lng: 91.8492 },
  akhalia: { lat: 24.9147, lng: 91.8355 },
  "bandar-bazar": { lat: 24.8913, lng: 91.8684 },
  chowhatta: { lat: 24.8984, lng: 91.8692 },
  kumarpara: { lat: 24.8952, lng: 91.8758 },
  nayasarak: { lat: 24.8973, lng: 91.8744 },
  lamabazar: { lat: 24.8956, lng: 91.8634 },
  rikabibazar: { lat: 24.8998, lng: 91.8622 },
  "dargah-gate": { lat: 24.9022, lng: 91.8685 },
  "shahi-eidgah": { lat: 24.9041, lng: 91.8781 },
  "housing-estate": { lat: 24.9096, lng: 91.8674 },
  jalalabad: { lat: 24.9125, lng: 91.8641 },
  bagbari: { lat: 24.9028, lng: 91.8511 },
  kajalshah: { lat: 24.8996, lng: 91.8559 },
  kazitula: { lat: 24.9016, lng: 91.8732 },
  taltola: { lat: 24.8924, lng: 91.8646 },
  mirzajangal: { lat: 24.8942, lng: 91.8641 },
  naiorpul: { lat: 24.8937, lng: 91.8748 },
  subhanighat: { lat: 24.8891, lng: 91.8766 },
  sheikhghat: { lat: 24.8911, lng: 91.8594 },
  "kazir-bazar": { lat: 24.8878, lng: 91.8638 },
  mendibag: { lat: 24.8895, lng: 91.8805 },
  majortila: { lat: 24.8981, lng: 91.9154 },
  baluchar: { lat: 24.9074, lng: 91.8945 },
  "madina-market": { lat: 24.9098, lng: 91.8452 },
  tukerbazar: { lat: 24.9182, lng: 91.8254 },
  "airport-road": { lat: 24.9312, lng: 91.8712 },
  "south-surma": { lat: 24.8748, lng: 91.8674 },
  kadamtali: { lat: 24.8768, lng: 91.8744 },
  "humayun-rashid-chattar": { lat: 24.8781, lng: 91.8794 },
  "mirer-maydan": { lat: 24.9018, lng: 91.8624 },
  raynagar: { lat: 24.8965, lng: 91.8842 },
  dariapara: { lat: 24.8961, lng: 91.8664 },
  choukidekhi: { lat: 24.9145, lng: 91.8715 },
  shamimabad: { lat: 24.8952, lng: 91.8482 },
  sonarpara: { lat: 24.8992, lng: 91.8868 },
  shaplabag: { lat: 24.8944, lng: 91.9061 },
  tultikor: { lat: 24.8864, lng: 91.8938 },
  khadimpara: { lat: 24.9022, lng: 91.9301 },
  "other-sylhet": SYLHET_CENTER,
};

export function getAreaCoordinates(areaId: string): GeoCoordinate {
  return SYLHET_AREA_COORDINATES[areaId] ?? SYLHET_CENTER;
}

/**
 * Haversine distance between two WGS84 coordinates in kilometers.
 */
export function distanceKm(a: GeoCoordinate, b: GeoCoordinate): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

export interface CoverageEvaluation {
  supported: boolean;
  distanceFromSylhetKm: number;
  nearestArea: ServiceArea;
  nearestAreaDistanceKm: number;
}

/**
 * Validates whether a coordinate falls within NearFix's configured Sylhet City
 * launch coverage area and identifies the nearest configured neighborhood.
 */
export function evaluateSylhetCoverage(
  coord: GeoCoordinate,
): CoverageEvaluation {
  const distFromCenter = distanceKm(coord, SYLHET_CENTER);
  let nearestArea = getAreaById(DEFAULT_AREA_ID);
  let bestDist = Number.POSITIVE_INFINITY;

  for (const area of MOCK_SERVICE_AREAS) {
    if (area.id === OTHER_SYLHET_AREA_ID) continue;
    const areaCoord = SYLHET_AREA_COORDINATES[area.id];
    if (!areaCoord) continue;
    const d = distanceKm(coord, areaCoord);
    if (d < bestDist) {
      bestDist = d;
      nearestArea = area;
    }
  }

  return {
    supported: distFromCenter <= SYLHET_COVERAGE_RADIUS_KM,
    distanceFromSylhetKm: Number(distFromCenter.toFixed(2)),
    nearestArea,
    nearestAreaDistanceKm: Number(bestDist.toFixed(2)),
  };
}
