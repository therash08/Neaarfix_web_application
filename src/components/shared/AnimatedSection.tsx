"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

export interface AnimatedSectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Restrained section reveal using Motion for React.
 * Keeps content visible if reduced motion is preferred and avoids layout shifts.
 */
export function AnimatedSection({
  id,
  children,
  className,
  delay = 0,
}: AnimatedSectionProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <section id={id} className={className}>
        {children}
      </section>
    );
  }

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0.94, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.36,
        delay: Math.min(delay, 0.08),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(className)}
    >
      {children}
    </motion.section>
  );
}
