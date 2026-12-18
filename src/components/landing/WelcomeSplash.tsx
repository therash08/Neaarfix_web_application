"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { cn } from "@/lib/cn";

export const WELCOME_SPLASH_SESSION_KEY = "nearfix-welcome-splash-seen";

/**
 * Full-screen ~1.05s welcome splash shown ONCE on the first homepage entry
 * of a browser tab session.
 *
 * Timeline:
 * - 0ms..250ms: Logo smoothly fades in
 * - 250ms..700ms: Logo holds cleanly with subtle poise
 * - 700ms..1080ms: Splash fades out (pointer-events released at 700ms)
 */
export function WelcomeSplash() {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = React.useState<"active" | "fading" | "done">("done");

  React.useEffect(() => {
    if (prefersReduced) {
      try {
        window.sessionStorage.setItem(WELCOME_SPLASH_SESSION_KEY, "1");
      } catch {
        // Ignore storage error
      }
      setPhase("done");
      return;
    }

    let alreadySeen = false;
    try {
      alreadySeen =
        window.sessionStorage.getItem(WELCOME_SPLASH_SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    if (alreadySeen) {
      setPhase("done");
      return;
    }

    try {
      window.sessionStorage.setItem(WELCOME_SPLASH_SESSION_KEY, "1");
    } catch {
      // Ignore storage error
    }

    setPhase("active");

    const fadeTimer = window.setTimeout(() => {
      setPhase("fading");
    }, 700);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 1080);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [prefersReduced]);

  if (phase === "done") return null;

  return (
    <div
      role="presentation"
      aria-hidden="true"
      data-testid="nearfix-welcome-splash"
      className={cn(
        "nearfix-splash-veil fixed inset-0 z-50 flex items-center justify-center bg-[#F7F3EA] px-6 dark:bg-[#1D1D1B]",
        phase === "fading" && "pointer-events-none",
      )}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={
          phase === "fading"
            ? { opacity: 0, scale: 1.008 }
            : { opacity: 1, scale: 1 }
        }
        transition={
          phase === "fading"
            ? { duration: 0.36, ease: [0.4, 0, 0.2, 1] }
            : { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
        }
        className="flex items-center justify-center"
      >
        <BrandLogo variant="full" placement="splash" showTagline />
      </motion.div>
    </div>
  );
}
