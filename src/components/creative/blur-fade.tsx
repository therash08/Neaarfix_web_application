"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import { MOTION_EASE } from "@/lib/motion/tokens";

export interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  inView?: boolean;
}

/**
 * Magic UI-inspired calm blur-fade entrance (300–500ms) respecting `prefers-reduced-motion`.
 */
export function BlurFade({
  children,
  className,
  delay = 0,
  duration = 0.38,
  yOffset = 8,
  inView = true,
}: BlurFadeProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={cn(className)}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, filter: "blur(4px)" }}
      animate={
        !inView
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : undefined
      }
      whileInView={
        inView
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : undefined
      }
      viewport={inView ? { once: true, amount: 0.12 } : undefined}
      transition={{
        duration,
        delay,
        ease: MOTION_EASE.out,
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
