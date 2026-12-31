"use client";

import * as React from "react";
import { Crosshair, Loader2, MapPin, Minus, Plus } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { POPULAR_SYLHET_AREA_IDS, getAreaById } from "@/data/mock-areas";
import { cn } from "@/lib/cn";
import {
  SYLHET_CENTER,
  getAreaCoordinates,
  type GeoCoordinate,
} from "@/lib/location/sylhet-coverage";
import {
  detectWebGLSupport,
  prefersReducedMotion,
} from "@/lib/motion/capabilities";

export interface SylhetMapViewProps {
  coordinate: GeoCoordinate;
  selectedAreaId: string;
  supported: boolean;
  onCoordinateChange: (coord: GeoCoordinate) => void;
  onQuickAreaSelect: (areaId: string) => void;
  className?: string;
}

const DEFAULT_ATTRIBUTION = "© OpenStreetMap contributors";

/**
 * Interactive MapLibre GL map for Sylhet City with lazy dynamic import,
 * draggable/click-to-place animated Violet pin, zoom/recenter controls,
 * provider attribution, and a functional interactive SVG/neighborhood fallback
 * whenever NEXT_PUBLIC_MAP_STYLE_URL is unconfigured, WebGL is unavailable,
 * or tiles fail to load.
 */
export function SylhetMapView({
  coordinate,
  selectedAreaId,
  supported,
  onCoordinateChange,
  onQuickAreaSelect,
  className,
}: SylhetMapViewProps) {
  const { mode, pick } = useLanguage();
  const mapContainerRef = React.useRef<HTMLDivElement | null>(null);
  const mapRef = React.useRef<{
    flyTo: (opts: Record<string, unknown>) => void;
    zoomIn: () => void;
    zoomOut: () => void;
    remove: () => void;
  } | null>(null);
  const markerRef = React.useRef<{
    setLngLat: (lngLat: [number, number]) => void;
  } | null>(null);
  const onCoordChangeRef = React.useRef(onCoordinateChange);
  onCoordChangeRef.current = onCoordinateChange;

  const styleUrl = process.env.NEXT_PUBLIC_MAP_STYLE_URL?.trim() || "";
  const attribution =
    process.env.NEXT_PUBLIC_MAP_ATTRIBUTION?.trim() || DEFAULT_ATTRIBUTION;

  const [mapState, setMapState] = React.useState<
    "idle" | "loading" | "ready" | "fallback"
  >(() => (styleUrl ? "loading" : "fallback"));
  const [fallbackReason, setFallbackReason] = React.useState<
    "unconfigured" | "webgl-unavailable" | "provider-error"
  >(styleUrl ? "provider-error" : "unconfigured");

  // Mount MapLibre GL client-side only when a valid style URL is configured & WebGL works
  React.useEffect(() => {
    if (!styleUrl) {
      setMapState("fallback");
      setFallbackReason("unconfigured");
      return;
    }

    if (!detectWebGLSupport().supported) {
      setMapState("fallback");
      setFallbackReason("webgl-unavailable");
      return;
    }

    const container = mapContainerRef.current;
    if (!container) return;

    let cancelled = false;
    let loadTimeout: number | null = null;
    setMapState("loading");

    Promise.all([
      import("maplibre-gl"),
      // @ts-expect-error CSS side-effect import bundled by Next.js
      import("maplibre-gl/dist/maplibre-gl.css"),
    ])
      .then(([mlMod]) => {
        if (cancelled || !mapContainerRef.current) return;
        const maplibregl =
          (mlMod as unknown as { default?: typeof mlMod }).default ?? mlMod;

        const map = new maplibregl.Map({
          container: mapContainerRef.current,
          style: styleUrl,
          center: [coordinate.lng, coordinate.lat],
          zoom: 13.4,
          attributionControl: false,
        });

        // Custom Violet Pin Element
        const pinEl = document.createElement("div");
        pinEl.className = "nf-map-pin-wrapper";
        pinEl.setAttribute("aria-label", "Selected location pin");
        pinEl.innerHTML = `
          <div style="position:relative;display:flex;align-items:center;justify-content:center;width:38px;height:38px;cursor:grab;">
            <span style="position:absolute;inset:2px;border-radius:9999px;background:rgba(108,62,214,0.22);"></span>
            <span style="position:relative;display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:9999px;background:#6C3ED6;border:2.5px solid #FCFBFF;box-shadow:0 6px 16px rgba(55,48,125,0.4);">
              <span style="width:7px;height:7px;border-radius:9999px;background:#FCFBFF;"></span>
            </span>
          </div>
        `;

        const marker = new maplibregl.Marker({
          element: pinEl,
          draggable: true,
        })
          .setLngLat([coordinate.lng, coordinate.lat])
          .addTo(map);

        marker.on("dragend", () => {
          const pos = marker.getLngLat();
          onCoordChangeRef.current({ lat: pos.lat, lng: pos.lng });
        });

        map.on("click", (evt: { lngLat: { lat: number; lng: number } }) => {
          marker.setLngLat([evt.lngLat.lng, evt.lngLat.lat]);
          onCoordChangeRef.current({
            lat: evt.lngLat.lat,
            lng: evt.lngLat.lng,
          });
        });

        map.on("load", () => {
          if (cancelled) return;
          if (loadTimeout) window.clearTimeout(loadTimeout);
          setMapState("ready");
        });

        const handleProviderFailure = () => {
          if (cancelled) return;
          if (loadTimeout) window.clearTimeout(loadTimeout);
          try {
            map.remove();
          } catch {
            // ignore cleanup error
          }
          mapRef.current = null;
          markerRef.current = null;
          setFallbackReason("provider-error");
          setMapState("fallback");
        };

        map.on("error", handleProviderFailure);

        loadTimeout = window.setTimeout(() => {
          if (!cancelled) {
            setMapState((prev) => {
              if (prev === "loading") {
                handleProviderFailure();
                return "fallback";
              }
              return prev;
            });
          }
        }, 7000);

        mapRef.current = map;
        markerRef.current = marker;
      })
      .catch(() => {
        if (!cancelled) {
          setFallbackReason("provider-error");
          setMapState("fallback");
        }
      });

    return () => {
      cancelled = true;
      if (loadTimeout) window.clearTimeout(loadTimeout);
      if (mapRef.current) {
        try {
          mapRef.current.remove();
        } catch {
          // ignore cleanup error
        }
        mapRef.current = null;
      }
      markerRef.current = null;
    };
    // Mount once per styleUrl lifecycle; coordinate changes fly camera smoothly below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [styleUrl]);

  // Smooth camera transition whenever selected coordinate updates
  React.useEffect(() => {
    if (mapState !== "ready" || !mapRef.current || !markerRef.current) return;
    markerRef.current.setLngLat([coordinate.lng, coordinate.lat]);
    mapRef.current.flyTo({
      center: [coordinate.lng, coordinate.lat],
      zoom: supported ? 14.2 : 11.5,
      duration: prefersReducedMotion() ? 0 : 650,
      essential: true,
    });
  }, [coordinate.lat, coordinate.lng, mapState, supported]);

  const handleZoomIn = () => mapRef.current?.zoomIn();
  const handleZoomOut = () => mapRef.current?.zoomOut();
  const handleRecenter = () => {
    onCoordinateChange(SYLHET_CENTER);
  };

  // Geographically faithful, collision-free positions for key Sylhet neighborhoods on the stylized fallback canvas
  const popularPins = React.useMemo(() => {
    const layoutByAreaId: Record<string, { x: number; y: number }> = {
      subidbazar: { x: 24, y: 24 },
      ambarkhana: { x: 64, y: 21 },
      shibganj: { x: 76, y: 40 },
      zindabazar: { x: 26, y: 47 },
      mirabazar: { x: 54, y: 55 },
      tilagor: { x: 82, y: 63 },
      uposhohor: { x: 42, y: 74 },
    };

    return POPULAR_SYLHET_AREA_IDS.slice(0, 7).map((id) => {
      const area = getAreaById(id);
      const c = getAreaCoordinates(id);
      const pos = layoutByAreaId[id] ?? { x: 50, y: 50 };
      return { area, coord: c, x: pos.x, y: pos.y };
    });
  }, []);

  return (
    <div
      data-map-state={mapState}
      data-map-fallback-reason={mapState === "fallback" ? fallbackReason : "none"}
      className={cn(
        "relative h-full w-full overflow-hidden bg-soft-purple dark:bg-subtle",
        className,
      )}
    >
      {/* Live MapLibre GL container */}
      {styleUrl ? (
        <div
          ref={mapContainerRef}
          className={cn(
            "h-full w-full transition-opacity duration-300",
            mapState === "ready"
              ? "opacity-100"
              : "pointer-events-none opacity-0",
          )}
        />
      ) : null}

      {/* Loading Overlay */}
      {mapState === "loading" ? (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 bg-soft-purple/90 text-fg-secondary dark:bg-subtle/90">
          <Loader2
            className="h-6 w-6 animate-spin text-brand"
            aria-hidden="true"
          />
          <p className={cn("text-xs font-medium", mode === "bn" && "font-bangla")}>
            {pick("Loading Sylhet map...", "সিলেটের ম্যাপ লোড হচ্ছে...")}
          </p>
        </div>
      ) : null}

      {/* Interactive Sylhet Neighborhood Pin Map Fallback (Zero broken map box) */}
      {mapState === "fallback" ? (
        <div
          className="absolute inset-0 z-10 flex h-full w-full flex-col justify-between overflow-hidden p-4"
          style={{ background: "var(--grad-periwinkle)" }}
        >
          {/* Stylized Sylhet topographic & Surma river vector lines */}
          <svg
            viewBox="0 0 600 420"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
          >
            {/* Architectural grid */}
            <path
              d="M0 84H600M0 168H600M0 252H600M0 336H600M100 0V420M200 0V420M300 0V420M400 0V420M500 0V420"
              stroke="var(--border-default)"
              strokeWidth="1"
            />
            {/* Surma River curve */}
            <path
              d="M-20 310 C 110 290, 210 340, 320 318 C 430 296, 510 335, 620 302"
              stroke="var(--brand-periwinkle)"
              strokeWidth="18"
              strokeLinecap="round"
              opacity="0.48"
            />
            {/* Sylhet City service coverage halo */}
            <circle
              cx="305"
              cy="205"
              r="142"
              fill="var(--brand-primary)"
              fillOpacity="0.06"
              stroke="var(--brand-primary)"
              strokeOpacity="0.28"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
          </svg>

          {/* Interactive Sylhet Neighborhood Pins */}
          <div className="relative z-10 flex-1">
            {popularPins.map(({ area, x, y }) => {
              const isSelected = area.id === selectedAreaId && supported;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => onQuickAreaSelect(area.id)}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  className={cn(
                    "absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                    isSelected ? "z-20 scale-105" : "z-10 hover:scale-105",
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold shadow-[var(--shadow-sm)] whitespace-nowrap sm:px-2.5 sm:py-1 sm:text-[11px]",
                      isSelected
                        ? "border-[#6C3ED6] bg-[#6C3ED6] text-white dark:border-[#9E7DF5] dark:bg-[#6C3ED6] dark:text-white"
                        : "border-brand-border bg-surface/95 text-fg-primary hover:border-brand hover:text-brand",
                      mode === "bn" && "font-bangla",
                    )}
                  >
                    <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{mode === "bn" ? area.nameBn : area.name}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Fallback Status Caption */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-1.5 rounded-[10px] border border-brand-border/70 bg-surface/90 px-2.5 py-1.5 text-[10.5px] text-fg-secondary backdrop-blur-xs sm:px-3 sm:py-2 sm:text-[11px]">
            <span className={cn("font-medium", mode === "bn" && "font-bangla")}>
              {fallbackReason === "provider-error"
                ? pick(
                    "Interactive tile map unavailable — tap a Sylhet pin or search manually.",
                    "লাইভ ম্যাপ টাইল লোড হয়নি — সিলেটের পিন চাপুন বা এলাকা খুঁজুন।",
                  )
                : pick(
                    "Sylhet City service map · Tap any pin",
                    "সিলেট সিটি সার্ভিস ম্যাপ · যেকোনো পিন চাপুন",
                  )}
            </span>
            <span className="font-mono text-[10px] text-fg-muted sm:text-[10.5px]">
              {coordinate.lat.toFixed(4)}°N, {coordinate.lng.toFixed(4)}°E
            </span>
          </div>
        </div>
      ) : null}

      {/* Map Controls (Zoom + / - & Recenter) when Live MapLibre is active */}
      {mapState === "ready" ? (
        <>
          <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={handleZoomIn}
              aria-label={pick("Zoom in", "জুম ইন")}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[10px] border border-border-default bg-surface/95 text-fg-primary shadow-[var(--shadow-sm)] transition-colors hover:bg-soft-purple hover:text-brand"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleZoomOut}
              aria-label={pick("Zoom out", "জুম আউট")}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[10px] border border-border-default bg-surface/95 text-fg-primary shadow-[var(--shadow-sm)] transition-colors hover:bg-soft-purple hover:text-brand"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleRecenter}
              aria-label={pick("Recenter on Sylhet", "সিলেট কেন্দ্রে ফিরুন")}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[10px] border border-border-default bg-surface/95 text-fg-primary shadow-[var(--shadow-sm)] transition-colors hover:bg-soft-purple hover:text-brand"
            >
              <Crosshair className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Coordinate & Provider Attribution Bar */}
          <div className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between gap-2 rounded-[8px] border border-border-subtle bg-surface/90 px-2.5 py-1.5 text-[10.5px] text-fg-secondary backdrop-blur-xs">
            <span className="font-mono">
              {coordinate.lat.toFixed(4)}°N, {coordinate.lng.toFixed(4)}°E
            </span>
            <span className="truncate text-fg-muted">{attribution}</span>
          </div>
        </>
      ) : null}
    </div>
  );
}
