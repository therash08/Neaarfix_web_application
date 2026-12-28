"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/motion/capabilities";
import { GSAP_EASE, MOTION_DURATION } from "@/lib/motion/tokens";

export interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  /** Vertical entrance distance in px (default 14px). */
  y?: number;
  /** Duration in seconds (default 0.5s, within 400–650ms standard). */
  duration?: number;
  /** Delay in seconds. */
  delay?: number;
  /** Optional semantic tag. */
  as?: "div" | "section" | "article" | "figure" | "li";
  /** Trigger only once (default true). */
  once?: boolean;
}

/**
 * Progressive-enhancement scroll reveal using GSAP ScrollTrigger.
 *
 * - Content is server-rendered at full visibility so it remains readable even if JS fails.
 * - Dynamically loads GSAP + ScrollTrigger client-side and cleans up contexts on unmount/route change.
 * - Preserves native browser scrolling (zero scroll hijacking, zero layout shift).
 * - Automatically skips motion when `prefers-reduced-motion: reduce` is active.
 */
export function RevealOnScroll({
  children,
  className,
  y = 14,
  duration = MOTION_DURATION.reveal,
  delay = 0,
  as = "div",
  once = true,
}: RevealOnScrollProps) {
  const ref = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    // If element is already mostly in view at hydration, avoid jarring re-hide
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) return;

    let cancelled = false;
    let ctx: { revert: () => void } | null = null;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([gsapMod, stMod]) => {
        if (cancelled || !ref.current) return;
        const gsap = gsapMod.gsap ?? gsapMod.default;
        const ScrollTrigger = stMod.ScrollTrigger ?? stMod.default;
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          gsap.fromTo(
            ref.current,
            { opacity: 0, y },
            {
              opacity: 1,
              y: 0,
              duration,
              delay,
              ease: GSAP_EASE.out,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: ref.current,
                start: "top 90%",
                once,
              },
            },
          );
        }, ref);
      })
      .catch(() => {
        // Leave element cleanly visible if GSAP fails to load
      });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [y, duration, delay, once]);

  const Tag = as as React.ElementType;

  return (
    <Tag ref={ref} className={cn(className)}>
      {children}
    </Tag>
  );
}
