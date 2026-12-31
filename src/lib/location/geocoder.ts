import { searchSylhetAreas } from "@/data/mock-areas";
import type { ServiceArea } from "@/types/domain";
import {
  evaluateSylhetCoverage,
  getAreaCoordinates,
  type GeoCoordinate,
} from "./sylhet-coverage";

export interface LocationSearchSuggestion {
  id: string;
  source: "sylhet-catalog" | "geocoder";
  labelEn: string;
  labelBn: string;
  subtitle: string;
  coord: GeoCoordinate;
  areaId: string | null;
  supported: boolean;
}

export interface ReverseGeocodeResult {
  formattedLabel: string | null;
  source: "geocoder" | "nearest-catalog";
}

function getConfiguredGeocoderUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_GEOCODER_URL?.trim();
  if (!raw) return null;
  return raw.replace(/\/$/, "");
}

/**
 * Searches NearFix's 46 configured Sylhet neighborhoods first, and optionally
 * augments with a configured external geocoder endpoint (`NEXT_PUBLIC_GEOCODER_URL`).
 * Never fabricates addresses; safely handles aborted/stale requests and failures.
 */
export async function searchLocations(
  query: string,
  signal?: AbortSignal,
): Promise<LocationSearchSuggestion[]> {
  const trimmed = query.trim();
  const localAreas: ServiceArea[] = searchSylhetAreas(trimmed)
    .filter((a) => !a.isOtherManual)
    .slice(0, 12);

  const localResults: LocationSearchSuggestion[] = localAreas.map((area) => ({
    id: `area-${area.id}`,
    source: "sylhet-catalog",
    labelEn: area.name,
    labelBn: area.nameBn,
    subtitle: area.wardVerified && area.wardNumber
      ? `Ward ${area.wardNumber} · Sylhet ${area.postalRange}`
      : `Sylhet ${area.postalRange}`,
    coord: getAreaCoordinates(area.id),
    areaId: area.id,
    supported: true,
  }));

  const geocoderBase = getConfiguredGeocoderUrl();
  if (!geocoderBase || trimmed.length < 3) {
    return localResults;
  }

  try {
    const url = `${geocoderBase}?q=${encodeURIComponent(trimmed)}&format=json&limit=4`;
    const res = await fetch(url, { signal });
    if (!res.ok) return localResults;

    const payload = (await res.json()) as Array<{
      display_name?: string;
      lat?: string | number;
      lon?: string | number;
    }>;

    if (!Array.isArray(payload)) return localResults;

    const remoteResults: LocationSearchSuggestion[] = [];
    for (let i = 0; i < payload.length; i++) {
      const item = payload[i];
      const lat = Number(item.lat);
      const lng = Number(item.lon);
      if (!Number.isFinite(lat) || !Number.isFinite(lng) || !item.display_name) {
        continue;
      }
      const coverage = evaluateSylhetCoverage({ lat, lng });
      remoteResults.push({
        id: `geo-${i}-${lat.toFixed(4)}-${lng.toFixed(4)}`,
        source: "geocoder",
        labelEn: item.display_name.split(",")[0]?.trim() || item.display_name,
        labelBn: item.display_name.split(",")[0]?.trim() || item.display_name,
        subtitle: item.display_name,
        coord: { lat, lng },
        areaId: coverage.supported ? coverage.nearestArea.id : null,
        supported: coverage.supported,
      });
    }

    return [...localResults, ...remoteResults];
  } catch {
    // Aborted or network error: return verified local catalog matches cleanly
    return localResults;
  }
}

/**
 * Optionally reverse-geocodes a coordinate when `NEXT_PUBLIC_GEOCODER_URL` is configured.
 * Falls back cleanly to nearest configured Sylhet area without fabricating street addresses.
 */
export async function reverseGeocodeCoordinate(
  coord: GeoCoordinate,
  signal?: AbortSignal,
): Promise<ReverseGeocodeResult> {
  const geocoderBase = getConfiguredGeocoderUrl();
  if (!geocoderBase) {
    return { formattedLabel: null, source: "nearest-catalog" };
  }

  try {
    const url = `${geocoderBase}?lat=${encodeURIComponent(String(coord.lat))}&lon=${encodeURIComponent(String(coord.lng))}&format=json`;
    const res = await fetch(url, { signal });
    if (!res.ok) return { formattedLabel: null, source: "nearest-catalog" };
    const data = (await res.json()) as { display_name?: string };
    return {
      formattedLabel: data?.display_name?.trim() || null,
      source: data?.display_name ? "geocoder" : "nearest-catalog",
    };
  } catch {
    return { formattedLabel: null, source: "nearest-catalog" };
  }
}
