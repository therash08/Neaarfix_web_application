"use client";

import * as React from "react";
import { MotionConfig } from "motion/react";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion/tokens";

/**
 * Global Motion for React provider.
 * Automatically respects OS `prefers-reduced-motion` and applies consistent
 * NearFix easing and duration defaults.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{
        duration: MOTION_DURATION.card,
        ease: MOTION_EASE.out,
      }}
    >
      {children}
    </MotionConfig>
  );
}
