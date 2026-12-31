"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight, MapPin } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import {
  AnimatedServiceIcon,
  PremiumBackground,
  StaggerContainer,
  StaggerItem,
  type ServiceIconType,
} from "@/components/motion";
import { MEDIA_REGISTRY } from "@/data/media-registry";
import { getCategoryBySlug } from "@/data/mock-services";
import { cn } from "@/lib/cn";
import { isCoarsePointerDevice } from "@/lib/motion/capabilities";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion/tokens";
import type { ServiceCategorySlug } from "@/types/domain";
import { ServiceSearch } from "./ServiceSearch";

interface HeroCategoryTile {
  slug: ServiceCategorySlug;
  iconType: ServiceIconType;
  labelEn: string;
  labelBn: string;
  image: string;
  objectPosition?: string;
}

/**
 * 8 primary home-service categories displayed inside the Hero service panel
 * alongside the 9th "View All Services" tile.
 * Uses dedicated /images/home/service-*.jpg assets so there is zero photo
 * duplication with the 4-photo hero mosaic on the right.
 */
const HERO_CATEGORY_TILES: readonly HeroCategoryTile[] = [
  {
    slug: "ac-repair",
    iconType: "ac-repair",
    labelEn: "AC Repair",
    labelBn: "এসি মেরামত",
    image: "/images/home/service-ac-repair.jpg",
    objectPosition: "50% 35%",
  },
  {
    slug: "plumbing",
    iconType: "plumbing",
    labelEn: "Plumbing",
    labelBn: "প্লাম্বিং",
    image: "/images/home/service-plumbing.jpg",
    objectPosition: "50% 45%",
  },
  {
    slug: "electrical",
    iconType: "electrical",
    labelEn: "Electrical",
    labelBn: "বৈদ্যুতিক",
    image: "/images/home/service-electrical.jpg",
    objectPosition: "50% 35%",
  },
  {
    slug: "home-cleaning",
    iconType: "home-cleaning",
    labelEn: "Home Cleaning",
    labelBn: "বাসা পরিষ্কার",
    image: "/images/home/service-cleaning.jpg",
    objectPosition: "50% 30%",
  },
  {
    slug: "painting",
    iconType: "painting",
    labelEn: "Painting",
    labelBn: "রং করা",
    image: "/images/home/service-painting.jpg",
    objectPosition: "50% 35%",
  },
  {
    slug: "carpentry",
    iconType: "carpentry",
    labelEn: "Carpentry",
    labelBn: "কাঠের কাজ",
    image: "/images/home/service-carpentry.jpg",
    objectPosition: "50% 45%",
  },
  {
    slug: "appliance-repair",
    iconType: "appliance-repair",
    labelEn: "Appliance Repair",
    labelBn: "যন্ত্রপাতি মেরামত",
    image: "/images/home/service-appliance.jpg",
    objectPosition: "50% 45%",
  },
  {
    slug: "pest-control",
    iconType: "pest-control",
    labelEn: "Pest Control",
    labelBn: "পোকামাকড় দমন",
    image: "/images/home/service-pest-control.jpg",
    objectPosition: "50% 45%",
  },
];

const TECHNICIAN_AVATAR_SRC = "/images/nearfix/technician-avatar.webp";

const HERO_SERVICE_PREVIEWS = [
  MEDIA_REGISTRY.serviceAc,
  MEDIA_REGISTRY.heroElectrician,
  MEDIA_REGISTRY.servicePlumbingSink,
] as const;

/**
 * Phase 5.1A Enhanced Urban Company-Inspired Marketplace Hero Section.
 *
 * - Subtle neutral ShaderGradient/CSS ambient background bounded strictly to the hero.
 * - Smooth entrance choreography (heading, supporting text, search, staggered 3x3 grid, 4-photo mosaic).
 * - Desktop-only subtle pointer-following parallax (max 6–9px) on the 4-photo mosaic
 *   with smooth spring return on leave; text remains completely stable.
 * - Play-once animated service category icons triggered on hover, keyboard focus, and tap.
 * - Mobile disables mouse parallax and uses lightweight entrances only.
 */
export function HeroSection() {
  const { mode, t } = useLanguage();
  const { selectedAreaId, selectedAreaName, selectedAreaNameBn } =
    usePublicShell();
  const prefersReduced = useReducedMotion();

  const [playCounts, setPlayCounts] = React.useState<Record<string, number>>({});
  const [parallaxEnabled, setParallaxEnabled] = React.useState(false);

  // Normalized pointer coordinates (-1..1) for subtle desktop-only mosaic parallax
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.6 });

  // Calibrated subtle desktop-only parallax for the illustrated technician showcase
  const avatarShiftX = useTransform(smoothX, [-1, 1], [-7, 7]);
  const avatarShiftY = useTransform(smoothY, [-1, 1], [-5, 5]);
  const glowShiftX = useTransform(smoothX, [-1, 1], [10, -10]);
  const glowShiftY = useTransform(smoothY, [-1, 1], [8, -8]);

  React.useEffect(() => {
    if (prefersReduced || isCoarsePointerDevice()) {
      setParallaxEnabled(false);
      return;
    }
    const updateCapability = () => {
      setParallaxEnabled(window.innerWidth >= 1024 && !isCoarsePointerDevice());
    };
    updateCapability();
    window.addEventListener("resize", updateCapability, { passive: true });
    return () => window.removeEventListener("resize", updateCapability);
  }, [prefersReduced]);

  const handleHeroPointerMove = React.useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (!parallaxEnabled || e.pointerType !== "mouse") return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointerX.set(Math.max(-1, Math.min(1, nx)));
      pointerY.set(Math.max(-1, Math.min(1, ny)));
    },
    [parallaxEnabled, pointerX, pointerY],
  );

  const handleHeroPointerLeave = React.useCallback(() => {
    pointerX.set(0);
    pointerY.set(0);
  }, [pointerX, pointerY]);

  const triggerTileIcon = React.useCallback((key: string) => {
    setPlayCounts((prev) => ({ ...prev, [key]: (prev[key] ?? 0) + 1 }));
  }, []);

  const areaQuery = selectedAreaId
    ? `?area=${encodeURIComponent(selectedAreaId)}`
    : "";

  const activeAreaDisplay =
    mode === "bn"
      ? `${selectedAreaNameBn}, সিলেট`
      : `${selectedAreaName}, Sylhet`;

  return (
    <section
      aria-label={t("landing.heroHeadline")}
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      className="relative overflow-hidden border-b border-border-subtle bg-canvas"
    >
      {/* Subtle ShaderGradient / CSS Ambient Background (Hero-only) */}
      <PremiumBackground />

      <div className="nf-container relative z-10 py-5 sm:py-7 lg:py-10">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[48fr_52fr] lg:items-center lg:gap-10">
          {/* LEFT COLUMN: Headline + Mobile Technician Cutout + Search & Staggered 3x3 Service Panel */}
          <div className="min-w-0">
            {/* Desktop-only live Sylhet neighborhood indicator (mobile header already shows location) */}
            <motion.p
              lang={mode}
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: MOTION_EASE.out }}
              className={cn(
                "hidden items-center gap-1.5 text-[13px] font-medium text-fg-secondary lg:inline-flex",
                mode === "bn" && "font-bangla text-[13.5px]",
              )}
            >
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-brand"
                aria-hidden="true"
              />
              <span>{activeAreaDisplay}</span>
            </motion.p>

            {/* Top Hero Row: Headline + Supporting Copy beside Compact Mobile Technician Cutout */}
            <div className="flex items-center justify-between gap-3.5 lg:block">
              <div className="min-w-0 flex-1">
                {/* Smooth Heading Reveal */}
                <motion.h1
                  lang={mode}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: MOTION_DURATION.hero,
                    ease: MOTION_EASE.out,
                  }}
                  className={cn(
                    "nf-hero font-bold text-fg-primary lg:mt-2.5",
                    mode === "bn" && "leading-[1.24] tracking-normal",
                  )}
                >
                  {t("landing.heroHeadline")}
                </motion.h1>

                {/* Subtle Supporting Text Entrance */}
                <motion.p
                  lang={mode}
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: MOTION_DURATION.reveal,
                    delay: prefersReduced ? 0 : 0.08,
                    ease: MOTION_EASE.out,
                  }}
                  className={cn(
                    "mt-2 max-w-[46ch] text-[13.5px] leading-relaxed text-fg-secondary sm:mt-2.5 sm:text-[15.5px]",
                    mode === "bn" && "font-bangla text-[14px] sm:text-[15px]",
                  )}
                >
                  {t("landing.heroDescription")}
                </motion.p>
              </div>

              {/* Mobile & Tablet (< lg) Compact Technician Showcase cropped around face & raised hand */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: MOTION_DURATION.reveal,
                  delay: prefersReduced ? 0 : 0.06,
                  ease: MOTION_EASE.out,
                }}
                className="relative h-[132px] w-[118px] shrink-0 overflow-hidden rounded-[18px] border border-brand-border/80 bg-gradient-to-br from-[#F4F0FF] via-[#EAE2FD] to-[#DCE9FC] shadow-[var(--shadow-sm)] dark:from-[#262140] dark:via-[#1F1C36] dark:to-[#192038] sm:h-[164px] sm:w-[146px] lg:hidden"
                data-testid="hero-technician-card-mobile"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-4 -right-4 h-20 w-20 rounded-full bg-[#A8B5F3]/35 blur-xl"
                />
                <Image
                  src={TECHNICIAN_AVATAR_SRC}
                  alt={
                    mode === "bn"
                      ? "সিলেটের বন্ধুত্বপূর্ণ নিয়ারফিক্স টেকনিশিয়ান"
                      : "Friendly NearFix Sylhet technician waving hello"
                  }
                  width={720}
                  height={900}
                  priority
                  unoptimized
                  data-testid="hero-technician-avatar-mobile"
                  className="relative z-10 h-full w-full object-cover object-[38%_6%] drop-shadow-[0_6px_12px_rgba(55,48,125,0.16)]"
                />
              </motion.div>
            </div>

            {/* 1024px–1279px (lg only) Search Bar with gentle entrance */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: MOTION_DURATION.reveal,
                delay: prefersReduced ? 0 : 0.12,
                ease: MOTION_EASE.out,
              }}
              className="mt-4 hidden lg:block xl:hidden"
            >
              <ServiceSearch variant="hero" />
            </motion.div>

            {/* Single Bordered Service Selection Panel (Staggered 3x3 Grid + Animated Icons) */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: MOTION_DURATION.reveal,
                delay: prefersReduced ? 0 : 0.12,
                ease: MOTION_EASE.out,
              }}
              className="mt-5 rounded-[16px] border border-brand-border/80 bg-surface/96 p-4 shadow-[var(--shadow-sm)] backdrop-blur-xs sm:p-5 lg:mt-6"
            >
              <h2
                lang={mode}
                className={cn(
                  "text-[15.5px] font-semibold tracking-[-0.01em] text-fg-primary sm:text-[17px]",
                  mode === "bn" && "font-bangla tracking-normal",
                )}
              >
                {t("landing.heroCategoryPanelTitle")}
              </h2>

              <StaggerContainer
                trigger="mount"
                staggerDelay={0.035}
                initialDelay={0.06}
                className="mt-3.5 grid grid-cols-3 gap-x-2.5 gap-y-4 sm:gap-x-3.5 sm:gap-y-4"
                data-testid="hero-service-grid"
              >
                {HERO_CATEGORY_TILES.map((tile) => {
                  const category = getCategoryBySlug(tile.slug);
                  const label = mode === "bn" ? tile.labelBn : tile.labelEn;
                  const ariaLabel = category
                    ? mode === "bn"
                      ? category.nameBn
                      : category.name
                    : label;

                  return (
                    <StaggerItem key={tile.slug} y={8}>
                      <Link
                        href={`/services/category/${tile.slug}${areaQuery}`}
                        aria-label={ariaLabel}
                        onMouseEnter={() => triggerTileIcon(tile.slug)}
                        onFocus={() => triggerTileIcon(tile.slug)}
                        onPointerDown={() => triggerTileIcon(tile.slug)}
                        className={cn(
                          "group flex min-w-0 flex-col items-center rounded-[10px] p-1 text-center transition-[background-color,transform] duration-[220ms] ease-[var(--ease-quiet)]",
                          "hover:-translate-y-[2px] hover:bg-subtle/75 active:scale-[0.98] active:translate-y-0 motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
                          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                        )}
                      >
                        <span className="relative block h-[70px] w-full overflow-hidden rounded-[10px] bg-subtle sm:h-[82px] lg:h-[84px]">
                          <Image
                            src={tile.image}
                            alt={ariaLabel}
                            fill
                            sizes="(max-width: 640px) 30vw, (max-width: 1024px) 22vw, 150px"
                            style={{
                              objectPosition: tile.objectPosition ?? "50% 50%",
                            }}
                            className="object-cover transition-transform duration-[280ms] ease-[var(--ease-tactile)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                          />
                          {/* Unified Play-Once Animated Category Icon Badge */}
                          <span className="pointer-events-none absolute bottom-1.5 left-1.5 inline-flex h-6 w-6 items-center justify-center rounded-[7px] border border-border-subtle/80 bg-surface/92 text-fg-primary shadow-[var(--shadow-xs)] transition-colors duration-200 group-hover:border-brand-border group-hover:text-brand sm:h-7 sm:w-7">
                            <AnimatedServiceIcon
                              type={tile.iconType}
                              playKey={playCounts[tile.slug] ?? 0}
                              size={15}
                            />
                          </span>
                        </span>
                        <span
                          lang={mode}
                          className={cn(
                            "mt-2 line-clamp-2 text-[11.5px] font-medium leading-[1.3] text-fg-primary transition-colors duration-150 group-hover:text-brand sm:text-[12.5px]",
                            mode === "bn" &&
                              "font-bangla text-[12px] leading-[1.35] sm:text-[13px]",
                          )}
                        >
                          {label}
                        </span>
                      </Link>
                    </StaggerItem>
                  );
                })}

                {/* 9th Tile: View All Services with Grid Expansion Icon */}
                <StaggerItem y={8}>
                  <Link
                    href={`/services${areaQuery}`}
                    onMouseEnter={() => triggerTileIcon("all-services")}
                    onFocus={() => triggerTileIcon("all-services")}
                    onPointerDown={() => triggerTileIcon("all-services")}
                    className={cn(
                      "group flex min-w-0 flex-col items-center rounded-[10px] p-1 text-center transition-[background-color,transform] duration-[220ms] ease-[var(--ease-quiet)]",
                      "hover:-translate-y-[2px] hover:bg-brand-soft/65 active:scale-[0.98] active:translate-y-0 motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                    )}
                  >
                    <span className="flex h-[70px] w-full items-center justify-center rounded-[10px] bg-subtle text-brand transition-colors duration-200 group-hover:bg-brand-soft sm:h-[82px] lg:h-[84px]">
                      <AnimatedServiceIcon
                        type="all-services"
                        playKey={playCounts["all-services"] ?? 0}
                        size={24}
                      />
                    </span>
                    <span
                      lang={mode}
                      className={cn(
                        "mt-2 line-clamp-2 text-[11.5px] font-semibold leading-[1.3] text-brand-ink sm:text-[12.5px]",
                        mode === "bn" &&
                          "font-bangla text-[12px] leading-[1.35] sm:text-[13px]",
                      )}
                    >
                      {t("landing.heroViewAllShort")}
                    </span>
                  </Link>
                </StaggerItem>
              </StaggerContainer>
            </motion.div>
          </div>

          {/* RIGHT COLUMN (Desktop lg+): Soft Lavender NearFix Illustrated Technician Showcase */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: MOTION_DURATION.hero,
              delay: prefersReduced ? 0 : 0.06,
              ease: MOTION_EASE.out,
            }}
            className="relative hidden min-h-[530px] flex-col justify-between overflow-hidden rounded-[22px] border border-brand-border/80 bg-gradient-to-br from-[#F4F0FF] via-[#EAE2FD] to-[#DCE9FC] shadow-[var(--shadow-sm)] dark:from-[#24203C] dark:via-[#1E1C34] dark:to-[#192038] lg:flex xl:min-h-[566px]"
            data-testid="hero-technician-showcase"
          >
            {/* Subtle Architectural Grid & Ambient Lavender Halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-45"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, rgba(108, 62, 214, 0.14) 1px, transparent 0)",
                backgroundSize: "24px 24px",
              }}
            />
            <motion.div
              aria-hidden="true"
              style={parallaxEnabled ? { x: glowShiftX, y: glowShiftY } : undefined}
              className="pointer-events-none absolute top-10 left-1/2 h-[340px] w-[340px] -translate-x-1/2 rounded-full bg-white/60 blur-3xl dark:bg-[#6C3ED6]/22"
            />

            {/* Top Framing Pill */}
            <div className="relative z-20 flex items-center justify-between px-6 pt-5">
              <span
                lang={mode}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border border-brand-border/80 bg-surface/90 px-3 py-1 text-xs font-semibold text-brand-ink shadow-[var(--shadow-xs)] backdrop-blur-xs",
                  mode === "bn" && "font-bangla",
                )}
              >
                <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                <span>{activeAreaDisplay}</span>
              </span>

              <span
                lang={mode}
                className={cn(
                  "rounded-full border border-brand-border/60 bg-surface/80 px-3 py-1 text-[11.5px] font-medium text-fg-secondary backdrop-blur-xs",
                  mode === "bn" && "font-bangla",
                )}
              >
                {mode === "bn" ? "নিয়ারফিক্স হোম কেয়ার" : "NearFix Home Care"}
              </span>
            </div>

            {/* Centerpiece Transparent Technician Cutout (Full Face, Raised Hand & Toolkit Visible) */}
            <motion.div
              style={parallaxEnabled ? { x: avatarShiftX, y: avatarShiftY } : undefined}
              className="relative z-10 -mt-2 flex flex-1 items-end justify-center px-6 pt-2"
            >
              <Image
                src={TECHNICIAN_AVATAR_SRC}
                alt={
                  mode === "bn"
                    ? "টুলকিট হাতে বন্ধুত্বপূর্ণ নিয়ারফিক্স সিলেট টেকনিশিয়ান"
                    : "Friendly NearFix Sylhet technician waving with a violet toolkit"
                }
                width={720}
                height={900}
                priority
                unoptimized
                data-testid="hero-technician-avatar-desktop"
                className="h-[418px] w-auto object-contain object-bottom drop-shadow-[0_20px_32px_rgba(55,48,125,0.2)] xl:h-[452px]"
              />
            </motion.div>

            {/* Grounded Bottom Service Strip with Real Project Photography */}
            <div className="relative z-20 flex items-center justify-between gap-4 border-t border-brand-border/70 bg-surface/90 px-5 py-3.5 backdrop-blur-sm">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex -space-x-2.5 shrink-0">
                  {HERO_SERVICE_PREVIEWS.map((photo) => (
                    <span
                      key={photo.localPath}
                      className="relative block h-9 w-9 overflow-hidden rounded-full border-2 border-surface bg-subtle shadow-[var(--shadow-xs)]"
                    >
                      <Image
                        src={photo.localPath}
                        alt={mode === "bn" ? photo.altBn : photo.altEn}
                        fill
                        sizes="36px"
                        style={{ objectPosition: photo.objectPosition }}
                        className="object-cover"
                      />
                    </span>
                  ))}
                </div>
                <div className="min-w-0">
                  <p
                    lang={mode}
                    className={cn(
                      "truncate text-[13px] font-semibold text-fg-primary",
                      mode === "bn" && "font-bangla",
                    )}
                  >
                    {mode === "bn"
                      ? "এসি, ইলেকট্রিক্যাল, প্লাম্বিং ও ক্লিনিং"
                      : "AC, Electrical, Plumbing & Cleaning"}
                  </p>
                  <p
                    lang={mode}
                    className={cn(
                      "truncate text-[11.5px] text-fg-secondary",
                      mode === "bn" && "font-bangla",
                    )}
                  >
                    {mode === "bn"
                      ? "স্বচ্ছ প্রাথমিক মূল্য ও সহজ বুকিং"
                      : "Transparent starter estimates in Sylhet"}
                  </p>
                </div>
              </div>

              <Link
                href={`/services${areaQuery}`}
                lang={mode}
                className={cn(
                  "group inline-flex shrink-0 items-center gap-1 rounded-[10px] border border-brand-border bg-soft-purple px-3 py-2 text-xs font-semibold text-brand-ink transition-colors hover:bg-lavender/80",
                  mode === "bn" && "font-bangla",
                )}
              >
                <span>{t("landing.heroViewAllShort")}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
