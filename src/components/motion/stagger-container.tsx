"use client";

import * as React from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { cn } from "@/lib/cn";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion/tokens";

export interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  initialDelay?: number;
  /** Animate on mount immediately (e.g. Hero) vs whileInView (below fold). */
  trigger?: "mount" | "view";
  "data-testid"?: string;
}

export function StaggerContainer({
  children,
  className,
  staggerDelay = MOTION_DURATION.stagger,
  initialDelay = 0.04,
  trigger = "view",
  "data-testid": testId,
}: StaggerContainerProps) {
  const prefersReduced = useReducedMotion();

  const containerVariants: Variants = React.useMemo(
    () => ({
      hidden: {},
      visible: {
        transition: {
          staggerChildren: prefersReduced ? 0 : staggerDelay,
          delayChildren: prefersReduced ? 0 : initialDelay,
        },
      },
    }),
    [prefersReduced, staggerDelay, initialDelay],
  );

  if (prefersReduced) {
    return (
      <div className={cn(className)} data-testid={testId}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate={trigger === "mount" ? "visible" : undefined}
      whileInView={trigger === "view" ? "visible" : undefined}
      viewport={trigger === "view" ? { once: true, amount: 0.1 } : undefined}
      className={cn(className)}
      data-testid={testId}
    >
      {children}
    </motion.div>
  );
}

export interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
}

export function StaggerItem({
  children,
  className,
  y = 10,
}: StaggerItemProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={cn(className)}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: MOTION_DURATION.card,
            ease: MOTION_EASE.out,
          },
        },
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
