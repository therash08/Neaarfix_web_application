"use client";

import * as React from "react";
import { useReducedMotion } from "motion/react";

export interface ReducedMotionWrapperProps {
  children: React.ReactNode;
  /** Optional static replacement rendered when `prefers-reduced-motion: reduce` is active. */
  fallback?: React.ReactNode;
}

/**
 * Conditionally swaps motion-heavy content for a calm static fallback
 * whenever the user has requested reduced motion.
 */
export function ReducedMotionWrapper({
  children,
  fallback,
}: ReducedMotionWrapperProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced && fallback !== undefined) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
