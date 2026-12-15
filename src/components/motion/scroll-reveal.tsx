"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Subtle stagger delay in ms (recommended 0–220ms). */
  delayMs?: number;
  /** Vertical settle distance: sm (8px) or md (14px). */
  distance?: "sm" | "md";
  as?: "div" | "section" | "article" | "figure" | "li";
}

/**
 * Lightweight, compositor-only scroll reveal powered by IntersectionObserver.
 * Respects `prefers-reduced-motion` and reveals immediately if already visible.
 */
export function ScrollReveal({
  children,
  className,
  delayMs = 0,
  distance = "md",
  as = "div",
}: ScrollRevealProps) {
  const ref = React.useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = React.useState(false);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setRevealed(true);
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const Comp = as as React.ElementType;

  return (
    <Comp
      ref={ref}
      data-revealed={revealed ? "true" : "false"}
      data-distance={distance}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={cn("nearfix-scroll-reveal", className)}
    >
      {children}
    </Comp>
  );
}
