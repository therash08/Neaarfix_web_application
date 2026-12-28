"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/motion/capabilities";

export interface AnimatedCounterProps {
  value: number;
  durationMs?: number;
  prefix?: string;
  suffix?: string;
  locale?: "en" | "bn";
  className?: string;
}

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

function formatValue(n: number, locale: "en" | "bn"): string {
  const rounded = Math.round(n).toLocaleString("en-US");
  if (locale !== "bn") return rounded;
  return rounded.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

/**
 * Viewport-triggered numeric counter with tabular numerals.
 * Displays the final value immediately for reduced-motion users and SSR.
 */
export function AnimatedCounter({
  value,
  durationMs = 650,
  prefix = "",
  suffix = "",
  locale = "en",
  className,
}: AnimatedCounterProps) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = React.useState(value);
  const hasAnimated = React.useRef(false);

  React.useEffect(() => {
    const node = ref.current;
    if (!node || hasAnimated.current || prefersReducedMotion()) {
      setDisplay(value);
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      setDisplay(value);
      return;
    }

    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || hasAnimated.current) return;
        hasAnimated.current = true;
        observer.disconnect();

        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / durationMs);
          // Cubic ease-out
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(value * eased);
          if (progress < 1) {
            rafId = window.requestAnimationFrame(tick);
          } else {
            setDisplay(value);
          }
        };
        rafId = window.requestAnimationFrame(tick);
      },
      { threshold: 0.2 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [value, durationMs]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {formatValue(display, locale)}
      {suffix}
    </span>
  );
}
