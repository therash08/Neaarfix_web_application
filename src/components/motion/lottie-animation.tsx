"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/motion/capabilities";

/**
 * Planned NearFix local Lottie animation slot registry for current and upcoming phases.
 * Ready assets ship locally in public/animations/; planned slots render their static fallback
 * until authored in future booking/payment/search phases.
 */
export type LottieAssetSlot =
  | "booking-success"
  | "payment-success"
  | "empty-cart"
  | "searching-technicians"
  | "technician-assigned"
  | "service-completed"
  | "no-search-results"
  | "network-error";

export interface LottieAssetMeta {
  slot: LottieAssetSlot;
  src: string | null;
  status: "ready" | "planned";
  license: string;
}

export const LOTTIE_ASSET_REGISTRY: Record<LottieAssetSlot, LottieAssetMeta> = {
  "booking-success": {
    slot: "booking-success",
    src: "/animations/booking-success.json",
    status: "ready",
    license: "Original NearFix Vector Asset (MIT / First-party)",
  },
  "payment-success": {
    slot: "payment-success",
    src: null,
    status: "planned",
    license: "Reserved for future payment flow phase",
  },
  "empty-cart": {
    slot: "empty-cart",
    src: null,
    status: "planned",
    license: "Reserved for future booking cart phase",
  },
  "searching-technicians": {
    slot: "searching-technicians",
    src: "/animations/service-pulse.json",
    status: "ready",
    license: "Original NearFix Vector Asset (MIT / First-party)",
  },
  "technician-assigned": {
    slot: "technician-assigned",
    src: null,
    status: "planned",
    license: "Reserved for future live dispatch phase",
  },
  "service-completed": {
    slot: "service-completed",
    src: "/animations/booking-success.json",
    status: "ready",
    license: "Original NearFix Vector Asset (MIT / First-party)",
  },
  "no-search-results": {
    slot: "no-search-results",
    src: null,
    status: "planned",
    license: "Reserved for future search empty-state phase",
  },
  "network-error": {
    slot: "network-error",
    src: null,
    status: "planned",
    license: "Reserved for future offline/error-state phase",
  },
};

export interface LottieAnimationProps {
  /** Local JSON path under /animations/... */
  src?: string;
  /** Optional typed registry slot (resolves local src if available). */
  slot?: LottieAssetSlot;
  /** Optional preloaded Lottie JSON object. */
  animationData?: Record<string, unknown>;
  /** Static fallback rendered while loading, on error, or under prefers-reduced-motion. */
  fallback?: React.ReactNode;
  playOnHover?: boolean;
  playOnFocus?: boolean;
  playWhenVisible?: boolean;
  playOnce?: boolean;
  loop?: boolean;
  speed?: number;
  className?: string;
  "aria-label"?: string;
}

interface LottiePlayerInstance {
  play: () => void;
  stop: () => void;
  goToAndPlay: (value: number, isFrame?: boolean) => void;
  goToAndStop: (value: number, isFrame?: boolean) => void;
  setSpeed: (speed: number) => void;
  destroy: () => void;
  addEventListener: (event: string, cb: () => void) => void;
}

/**
 * Reusable lazy-loaded LottieAnimation component backed by `lottie-web` light player.
 *
 * - Dynamically imports `lottie-web/build/player/lottie_light` ONLY when scrolled into view.
 * - Supports local JSON assets, hover/focus/visible triggers, playOnce, loop, speed control.
 * - Graceful static fallback on error, missing asset, or `prefers-reduced-motion`.
 */
export function LottieAnimation({
  src,
  slot,
  animationData,
  fallback = null,
  playOnHover = false,
  playOnFocus = false,
  playWhenVisible = true,
  playOnce = true,
  loop = false,
  speed = 1,
  className,
  "aria-label": ariaLabel,
}: LottieAnimationProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const playerRef = React.useRef<LottiePlayerInstance | null>(null);
  const hasPlayedOnceRef = React.useRef(false);

  const [inView, setInView] = React.useState(false);
  const [ready, setReady] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  const [reduced, setReduced] = React.useState(false);

  const resolvedSrc = src ?? (slot ? LOTTIE_ASSET_REGISTRY[slot]?.src : null);

  React.useEffect(() => {
    setReduced(prefersReducedMotion());
  }, []);

  // Lazy mount trigger via IntersectionObserver
  React.useEffect(() => {
    const node = containerRef.current;
    if (!node || reduced) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "120px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);

  // Dynamically load lottie_light + JSON asset once visible
  React.useEffect(() => {
    if (!inView || reduced) return;
    if (!animationData && !resolvedSrc) {
      setFailed(true);
      return;
    }

    let cancelled = false;

    async function mountLottie() {
      try {
        let jsonData = animationData;
        if (!jsonData && resolvedSrc) {
          const res = await fetch(resolvedSrc);
          if (!res.ok) throw new Error(`Lottie asset HTTP ${res.status}`);
          jsonData = (await res.json()) as Record<string, unknown>;
        }
        if (cancelled || !containerRef.current || !jsonData) return;

        const lottieMod = await import("lottie-web/build/player/lottie_light");
        if (cancelled || !containerRef.current) return;

        const lottie = lottieMod.default ?? lottieMod;
        const autoplay = playWhenVisible && !playOnHover && !playOnFocus;

        const instance = lottie.loadAnimation({
          container: containerRef.current,
          renderer: "svg",
          loop: playOnce ? false : loop,
          autoplay,
          animationData: jsonData,
        }) as unknown as LottiePlayerInstance;

        instance.setSpeed(speed);
        if (autoplay) {
          hasPlayedOnceRef.current = true;
        }
        playerRef.current = instance;
        setReady(true);
      } catch {
        if (!cancelled) setFailed(true);
      }
    }

    void mountLottie();

    return () => {
      cancelled = true;
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [
    inView,
    reduced,
    resolvedSrc,
    animationData,
    playWhenVisible,
    playOnHover,
    playOnFocus,
    playOnce,
    loop,
    speed,
  ]);

  const handlePlayTrigger = React.useCallback(() => {
    const player = playerRef.current;
    if (!player || reduced) return;
    if (playOnce && hasPlayedOnceRef.current && !playOnHover && !playOnFocus) {
      return;
    }
    hasPlayedOnceRef.current = true;
    player.goToAndPlay(0, true);
  }, [playOnce, playOnHover, playOnFocus, reduced]);

  const showFallback = reduced || failed || (!ready && fallback !== null);

  return (
    <div
      ref={containerRef}
      role={ariaLabel ? "img" : undefined}
      aria-label={ariaLabel}
      aria-hidden={!ariaLabel || undefined}
      onMouseEnter={playOnHover ? handlePlayTrigger : undefined}
      onFocus={playOnFocus ? handlePlayTrigger : undefined}
      className={cn("relative inline-flex items-center justify-center", className)}
    >
      {showFallback ? fallback : null}
    </div>
  );
}
