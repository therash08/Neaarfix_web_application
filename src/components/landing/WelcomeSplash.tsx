"use client";

import * as React from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  LOCATION_CONFIRMED_STORAGE_KEY,
  LOCATION_STORAGE_KEY,
  usePublicShell,
} from "@/components/layout/public-shell-context";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/motion/capabilities";

export const WELCOME_SPLASH_SESSION_KEY = "nearfix-welcome-splash-seen";
export const WELCOME_SPLASH_REVEAL_EVENT = "nearfix:splash-reveal";

/**
 * Phase 03 Cinematic First-Entry Splash Screen (GSAP timeline: ~1100ms).
 *
 * Timeline:
 * - 0–200ms: Deep Indigo -> Primary Violet backdrop & subtle floating shapes
 * - 100–600ms: NearFix logo scale/opacity + SVG outline draw animation
 * - 350–800ms: NearFix brand wordmark reveal
 * - 600–1000ms: "Your Home. Our Expertise." tagline & sleek progress bar
 * - 950–1150ms: Smooth exit -> opens Location Picker for first-time visitors,
 *   or smoothly reveals the homepage for returning customers.
 *
 * Eligibility rules:
 * - Runs ONLY once per browser tab session on the homepage ("/").
 * - Never replays on navigation, refresh, protected dashboards, login, or checkout.
 * - Hard failsafe exit guarantees zero stuck overlay even on animation errors.
 */
export function WelcomeSplash() {
  const pathname = usePathname();
  const { mode } = useLanguage();
  const { openLocationModal } = usePublicShell();

  const [visible, setVisible] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const avatarWrapRef = React.useRef<HTMLDivElement | null>(null);
  const logoWrapRef = React.useRef<HTMLDivElement | null>(null);
  const houseOutlineRef = React.useRef<SVGPathElement | null>(null);
  const wordmarkRef = React.useRef<HTMLDivElement | null>(null);
  const taglineRef = React.useRef<HTMLParagraphElement | null>(null);
  const progressBarRef = React.useRef<HTMLDivElement | null>(null);
  const finishedRef = React.useRef(false);

  const hasSavedLocation = React.useCallback((): boolean => {
    try {
      return (
        window.localStorage.getItem(LOCATION_CONFIRMED_STORAGE_KEY) === "1" ||
        Boolean(window.localStorage.getItem(LOCATION_STORAGE_KEY))
      );
    } catch {
      return false;
    }
  }, []);

  const finishSplash = React.useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setVisible(false);
    document.body.style.overflow = "";

    try {
      window.dispatchEvent(new CustomEvent(WELCOME_SPLASH_REVEAL_EVENT));
    } catch {
      // ignore
    }

    // First-time visitor without saved location -> hand off smoothly to Location Experience
    if (!hasSavedLocation()) {
      openLocationModal({ onboarding: true });
    }
  }, [hasSavedLocation, openLocationModal]);

  // Eligibility gate on mount (strictly "/" and once per session)
  React.useEffect(() => {
    if (pathname !== "/") return;

    let alreadySeen = false;
    try {
      alreadySeen =
        window.sessionStorage.getItem(WELCOME_SPLASH_SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    if (alreadySeen) {
      try {
        window.dispatchEvent(new CustomEvent(WELCOME_SPLASH_REVEAL_EVENT));
      } catch {
        // ignore
      }
      return;
    }

    try {
      window.sessionStorage.setItem(WELCOME_SPLASH_SESSION_KEY, "1");
    } catch {
      // Restricted browser storage: continue safely without failing
    }

    // Respect prefers-reduced-motion: skip cinematic overlay and hand off cleanly
    if (prefersReducedMotion()) {
      finishSplash();
      return;
    }

    finishedRef.current = false;
    setVisible(true);
    document.body.style.overflow = "hidden";

    // Hard failsafe exit (1180ms) keeps splash reliably within 0.8–1.2s even if GSAP lags
    const failsafeTimer = window.setTimeout(() => {
      finishSplash();
    }, 1180);

    return () => {
      window.clearTimeout(failsafeTimer);
      document.body.style.overflow = "";
    };
  }, [pathname, finishSplash]);

  // Run GSAP cinematic timeline (~1120ms) once overlay is mounted
  React.useEffect(() => {
    if (!visible || !rootRef.current) return;

    let cancelled = false;
    let ctx: { revert: () => void } | null = null;

    import("gsap")
      .then((gsapMod) => {
        if (cancelled || !rootRef.current) return;
        const gsap = gsapMod.gsap ?? gsapMod.default;

        ctx = gsap.context(() => {
          const outline = houseOutlineRef.current;
          if (outline && typeof outline.getTotalLength === "function") {
            const len = outline.getTotalLength();
            gsap.set(outline, {
              strokeDasharray: len,
              strokeDashoffset: len,
            });
          }

          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
            onComplete: () => {
              if (!cancelled) finishSplash();
            },
          });

          // 0–160ms: Backdrop entrance & technician gentle 8px rise (face & raised hand immediately visible)
          tl.fromTo(
            rootRef.current,
            { opacity: 0.92 },
            { opacity: 1, duration: 0.14 },
            0,
          )
            .fromTo(
              avatarWrapRef.current,
              { opacity: 0.78, y: 8 },
              { opacity: 1, y: 0, duration: 0.42, ease: "power3.out" },
              0,
            )
            // 80–460ms: Brand emblem scale & SVG outline draw
            .fromTo(
              logoWrapRef.current,
              { opacity: 0, scale: 0.88 },
              { opacity: 1, scale: 1, duration: 0.34 },
              0.08,
            )
            .to(
              houseOutlineRef.current,
              { strokeDashoffset: 0, duration: 0.38, ease: "power2.out" },
              0.1,
            )
            // 240–600ms: Brand text reveal
            .fromTo(
              wordmarkRef.current,
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.34 },
              0.24,
            )
            // 420–780ms: Tagline & subtle progress bar (no artificial %)
            .fromTo(
              taglineRef.current,
              { opacity: 0, y: 8 },
              { opacity: 1, y: 0, duration: 0.32 },
              0.42,
            )
            .fromTo(
              progressBarRef.current,
              { scaleX: 0 },
              { scaleX: 1, duration: 0.36, ease: "power2.inOut" },
              0.42,
            )
            // 780–980ms: Smooth scale + fade exit (~0.98s total, within 1.2s)
            .to(
              rootRef.current,
              { opacity: 0, scale: 1.02, duration: 0.2, ease: "power2.in" },
              0.78,
            );
        }, rootRef);
      })
      .catch(() => {
        if (!cancelled) finishSplash();
      });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [visible, finishSplash]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Loading NearFix"
      data-testid="nearfix-welcome-splash"
      className="fixed inset-0 z-[75] flex flex-col items-center justify-center overflow-hidden px-6 text-white select-none"
      style={{
        background:
          "radial-gradient(65% 60% at 75% 22%, #6C3ED6 0%, #37307D 52%, #1B163D 100%)",
      }}
    >
      {/* Subtle floating decorative violet/periwinkle rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#A8B5F3]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#E4D9FA]/14 blur-3xl"
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* NearFix Illustrated Technician Avatar (Face & Raised Hand Immediately Visible) */}
        <div
          ref={avatarWrapRef}
          className="relative flex h-[210px] w-[176px] items-end justify-center overflow-hidden rounded-[28px] border border-white/20 bg-gradient-to-b from-[#E4D9FA]/22 via-[#A8B5F3]/14 to-white/6 px-2 pt-2 shadow-[0_22px_50px_rgba(12,8,36,0.45)] backdrop-blur-xs sm:h-[256px] sm:w-[214px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-5 h-32 rounded-full bg-[#E4D9FA]/28 blur-2xl"
          />
          <Image
            src="/images/nearfix/technician-avatar.webp"
            alt={
              mode === "bn"
                ? "টুলকিট হাতে বন্ধুত্বপূর্ণ নিয়ারফিক্স টেকনিশিয়ান"
                : "Friendly NearFix Sylhet technician waving with a violet toolkit"
            }
            width={720}
            height={900}
            priority
            unoptimized
            loading="eager"
            decoding="sync"
            data-testid="splash-technician-avatar"
            className="relative z-10 h-full w-auto object-contain object-bottom drop-shadow-[0_10px_22px_rgba(14,10,40,0.42)]"
          />
        </div>

        {/* Brand Mark + NearFix Wordmark */}
        <div className="mt-5 flex items-center gap-3">
          <div
            ref={logoWrapRef}
            className="flex h-11 w-11 items-center justify-center rounded-[13px] border border-white/25 bg-white/14 shadow-[0_10px_24px_rgba(12,8,36,0.35)] backdrop-blur-sm sm:h-12 sm:w-12"
          >
            <svg
              viewBox="0 0 48 48"
              fill="none"
              className="h-7 w-7 sm:h-8 sm:w-8"
              aria-hidden="true"
            >
              <path
                ref={houseOutlineRef}
                d="M24 9.5L9.5 21.2C9.18 21.46 9 21.85 9 22.26V36.5C9 37.6 9.9 38.5 11 38.5H37C38.1 38.5 39 37.6 39 36.5V22.26C39 21.85 38.82 21.46 38.5 21.2L24 9.5Z"
                stroke="#FCFBFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M19.2 24.4C19.2 21.85 21.35 19.8 24 19.8C26.65 19.8 28.8 21.85 28.8 24.4H19.2Z"
                fill="#A8B5F3"
              />
              <path
                d="M17.8 24.6H30.2M24 27.6V33.4"
                stroke="#FCFBFF"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div
            ref={wordmarkRef}
            className="font-display text-[30px] font-bold tracking-[-0.03em] text-white sm:text-[36px]"
          >
            Near<span className="text-[#E4D9FA]">Fix</span>
          </div>
        </div>

        {/* Tagline */}
        <p
          ref={taglineRef}
          lang={mode}
          className={cn(
            "mt-1.5 text-sm font-medium tracking-[0.04em] text-[#D9E8FA]/95 sm:text-[15px]",
            mode === "bn" && "font-bangla tracking-normal",
          )}
        >
          {mode === "bn"
            ? "আপনার ঘর। আমাদের দক্ষতা।"
            : "Your Home. Our Expertise."}
        </p>

        {/* Sleek Animated Progress Hairline (Zero artificial percentage) */}
        <div className="mt-6 h-[3px] w-40 overflow-hidden rounded-full bg-white/18">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#D9E8FA] via-[#E4D9FA] to-white"
          />
        </div>
      </div>
    </div>
  );
}
