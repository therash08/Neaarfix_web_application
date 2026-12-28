"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/motion/capabilities";

export type ServiceIconType =
  | "ac-repair"
  | "plumbing"
  | "electrical"
  | "home-cleaning"
  | "painting"
  | "carpentry"
  | "appliance-repair"
  | "pest-control"
  | "all-services";

export interface AnimatedServiceIconProps {
  type: ServiceIconType;
  /** Incrementing counter or trigger key from parent hover/focus/tap to play once. */
  playKey?: number;
  size?: number;
  className?: string;
}

const ANIMATION_DURATION_MS = 620;

/**
 * Unified, lightweight SVG + CSS-keyframe animated service category icons.
 *
 * Behaviour:
 * - Plays ONCE on hover, keyboard focus, or tap (never continuously loops).
 * - Stops cleanly after completion and resets ready for the next interaction.
 * - Zero navigation delay; respects `prefers-reduced-motion`.
 * - 100% original NearFix vector geometry (no broken external links or license ambiguity).
 */
export function AnimatedServiceIcon({
  type,
  playKey = 0,
  size = 18,
  className,
}: AnimatedServiceIconProps) {
  const [playing, setPlaying] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  const triggerPlay = React.useCallback(() => {
    if (prefersReducedMotion()) return;
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    setPlaying(false);
    // Re-trigger on next animation frame so CSS animation restarts cleanly
    window.requestAnimationFrame(() => {
      setPlaying(true);
      timerRef.current = window.setTimeout(() => {
        setPlaying(false);
      }, ANIMATION_DURATION_MS);
    });
  }, []);

  React.useEffect(() => {
    if (playKey > 0) {
      triggerPlay();
    }
  }, [playKey, triggerPlay]);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <span
      data-icon-type={type}
      data-playing={playing ? "true" : "false"}
      onMouseEnter={triggerPlay}
      onFocus={triggerPlay}
      onPointerDown={triggerPlay}
      style={{ width: size, height: size }}
      className={cn(
        "nf-service-icon inline-flex shrink-0 items-center justify-center",
        playing && `nf-icon-play-${type}`,
        className,
      )}
      aria-hidden="true"
    >
      {type === "ac-repair" && (
        <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2.5" y="4" width="19" height="8" rx="2" />
          <line x1="6" y1="9" x2="18" y2="9" />
          <path className="nf-ac-wave-1" d="M6.5 15c1.1 1.4 1.1 3.1 0 4.5" />
          <path className="nf-ac-wave-2" d="M12 15c1.1 1.4 1.1 3.1 0 4.5" />
          <path className="nf-ac-wave-3" d="M17.5 15c1.1 1.4 1.1 3.1 0 4.5" />
        </svg>
      )}

      {type === "plumbing" && (
        <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 6h9a4 4 0 0 1 4 4v1" />
          <path d="M9 3v3" />
          <path d="M6.5 3h5" />
          <path
            className="nf-plumb-drop"
            d="M18 14.2c0 1.8-2.3 3.3-2.3 4.8a2.3 2.3 0 0 0 4.6 0c0-1.5-2.3-3-2.3-4.8Z"
          />
        </svg>
      )}

      {type === "electrical" && (
        <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path className="nf-bulb-glow" d="M9 18h6" />
          <path d="M10 21h4" />
          <path
            className="nf-bulb-body"
            d="M12 3a6 6 0 0 0-3.7 10.7c.7.6 1.2 1.4 1.4 2.3h4.6c.2-.9.7-1.7 1.4-2.3A6 6 0 0 0 12 3Z"
          />
          <g className="nf-bulb-rays">
            <line x1="12" y1="1" x2="12" y2="1.8" />
            <line x1="4.2" y1="4.8" x2="4.9" y2="5.4" />
            <line x1="19.8" y1="4.8" x2="19.1" y2="5.4" />
          </g>
        </svg>
      )}

      {type === "home-cleaning" && (
        <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path className="nf-clean-spark-1" d="M12 3l1.3 3.7L17 8l-3.7 1.3L12 13l-1.3-3.7L7 8l3.7-1.3L12 3Z" />
          <path className="nf-clean-spark-2" d="M18.5 14l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z" />
          <path className="nf-clean-spark-3" d="M6 15.5l.6 1.4 1.4.6-1.4.6L6 19.5l-.6-1.4L4 17.5l1.4-.6.6-1.4Z" />
        </svg>
      )}

      {type === "painting" && (
        <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <g className="nf-paint-roller">
            <rect x="3" y="4" width="14" height="5" rx="1.5" />
            <path d="M17 6.5h2.5v4.5l-7.5 2v2" />
            <rect x="10.2" y="15" width="3.6" height="6" rx="1" />
          </g>
          <line className="nf-paint-stroke" x1="3.5" y1="11.5" x2="12" y2="11.5" />
        </svg>
      )}

      {type === "carpentry" && (
        <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <g className="nf-hammer-swing">
            <path d="M14.5 5.5l4 4-2 2-4-4-2.5 2.5-2-2 3.5-3.5a2 2 0 0 1 2.8 0l.2 1Z" />
            <path d="M12.5 11.5l-7 7a1.5 1.5 0 0 1-2.1-2.1l7-7" />
          </g>
        </svg>
      )}

      {type === "appliance-repair" && (
        <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <g className="nf-gear-spin">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
          </g>
        </svg>
      )}

      {type === "pest-control" && (
        <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 10h6v10H5z" />
          <path d="M7 10V7h4" />
          <path d="M11 7h2.5" />
          <g className="nf-pest-mist">
            <circle cx="16.5" cy="7" r="0.8" fill="currentColor" />
            <circle cx="19.5" cy="5.2" r="0.8" fill="currentColor" />
            <circle cx="19.5" cy="8.8" r="0.8" fill="currentColor" />
            <circle cx="17.5" cy="11" r="0.7" fill="currentColor" />
          </g>
        </svg>
      )}

      {type === "all-services" && (
        <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect className="nf-grid-tl" x="3.5" y="3.5" width="7" height="7" rx="1.5" />
          <rect className="nf-grid-tr" x="13.5" y="3.5" width="7" height="7" rx="1.5" />
          <rect className="nf-grid-bl" x="3.5" y="13.5" width="7" height="7" rx="1.5" />
          <rect className="nf-grid-br" x="13.5" y="13.5" width="7" height="7" rx="1.5" />
        </svg>
      )}
    </span>
  );
}
