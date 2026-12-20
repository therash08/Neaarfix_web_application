"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { cn } from "@/lib/cn";

export const WELCOME_SPLASH_SESSION_KEY = "nearfix-welcome-splash-seen";
export const WELCOME_SPLASH_REVEAL_EVENT = "nearfix:splash-reveal";

/**
 * Full-screen ~3.5s animated welcome splash shown ONCE on the first homepage
 * entry of a browser tab session.
 *
 * Timeline:
 * - 0ms..600ms: Logo fades in and scales smoothly from 0.9 to 1 with soft blue glow
 * - 600ms..2800ms: Logo holds clearly visible with gentle controlled glow breathing
 * - 2800ms..3500ms: Splash crossfades smoothly into the ready welcome page
 */
export function WelcomeSplash() {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = React.useState<"active" | "fading" | "done">("done");

  React.useEffect(() => {
    const emitReveal = () => {
      try {
        window.dispatchEvent(new CustomEvent(WELCOME_SPLASH_REVEAL_EVENT));
      } catch {
        // Ignore if CustomEvent unavailable
      }
    };

    if (prefersReduced) {
      try {
        window.sessionStorage.setItem(WELCOME_SPLASH_SESSION_KEY, "1");
      } catch {
        // Ignore storage error
      }
      setPhase("done");
      emitReveal();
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
      emitReveal();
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
      emitReveal();
    }, 2800);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 3500);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [prefersReduced]);

  if (phase === "done") return null;

  return (
    <motion.div
      role="presentation"
      aria-hidden="true"
      data-testid="nearfix-welcome-splash"
      initial={{ opacity: 1 }}
      animate={phase === "fading" ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "nearfix-splash-veil fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#F7F3EA] px-6 dark:bg-[#181A1F]",
        phase === "fading" && "pointer-events-none",
      )}
    >
      {/* Subtle controlled brand-blue radial glow behind centered logo */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.88 }}
        animate={
          phase === "fading"
            ? { opacity: 0, scale: 1.08 }
            : { opacity: 1, scale: 1 }
        }
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="nearfix-splash-glow pointer-events-none absolute h-[280px] w-[280px] rounded-full sm:h-[440px] sm:w-[440px]"
        style={{
          background:
            "radial-gradient(circle, rgba(45,108,223,0.18) 0%, rgba(56,189,248,0.11) 42%, rgba(247,243,234,0) 72%)",
        }}
      />

      {/* Centered official NearFix logo + embedded tagline only */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={
          phase === "fading"
            ? { opacity: 0, scale: 1.02 }
            : { opacity: 1, scale: 1 }
        }
        transition={
          phase === "fading"
            ? { duration: 0.65, ease: [0.4, 0, 0.2, 1] }
            : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
        }
        className="relative z-10 flex items-center justify-center"
      >
        <BrandLogo variant="full" placement="splash" showTagline />
      </motion.div>
    </motion.div>
  );
}
