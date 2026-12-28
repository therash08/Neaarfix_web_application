"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion/tokens";

export interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Lightweight, non-blocking route transition.
 * Subtle 200ms fade + 4px upward settle on pathname change; never delays
 * interactivity or obscures SSR content.
 */
export function PageTransition({ children, className }: PageTransitionProps) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0.92, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: MOTION_DURATION.ui,
        ease: MOTION_EASE.out,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
