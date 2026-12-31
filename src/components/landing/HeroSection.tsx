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
import { MapPin } from "lucide-react";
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

const HERO_MOSAIC = {
  topLeft: MEDIA_REGISTRY.heroElectrician,
  topRight: MEDIA_REGISTRY.serviceAc,
  bottomLeft: MEDIA_REGISTRY.serviceHomeCleaning,
  bottomRight: MEDIA_REGISTRY.servicePlumbingSink,
};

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

  // Calibrated 6–9px parallax layers (only applied on desktop fine-pointer devices)
  const col1TopX = useTransform(smoothX, [-1, 1], [-8, 8]);
  const col1TopY = useTransform(smoothY, [-1, 1], [-7, 7]);
  const col1BotX = useTransform(smoothX, [-1, 1], [-6, 6]);
  const col1BotY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const col2TopX = useTransform(smoothX, [-1, 1], [6, -6]);
  const col2TopY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const col2BotX = useTransform(smoothX, [-1, 1], [9, -9]);
  const col2BotY = useTransform(smoothY, [-1, 1], [7, -7]);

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
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[46fr_54fr] lg:items-center lg:gap-10">
          {/* LEFT COLUMN: Stable Headline + Staggered 3x3 Service Selection Panel */}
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
                "mt-2.5 max-w-[46ch] text-[14.5px] leading-relaxed text-fg-secondary sm:text-[15.5px]",
                mode === "bn" && "font-bangla text-[15px]",
              )}
            >
              {t("landing.heroDescription")}
            </motion.p>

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

            {/* Mobile & Tablet (< lg) Compact 2-Photo Visual Strip (No Mouse Parallax) */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: MOTION_DURATION.reveal,
                delay: prefersReduced ? 0 : 0.16,
                ease: MOTION_EASE.out,
              }}
              className="mt-4 grid grid-cols-2 gap-2.5 lg:hidden"
            >
              <div className="relative h-[126px] overflow-hidden rounded-[12px] bg-subtle sm:h-[176px]">
                <Image
                  src={HERO_MOSAIC.topLeft.localPath}
                  alt={
                    mode === "bn"
                      ? HERO_MOSAIC.topLeft.altBn
                      : HERO_MOSAIC.topLeft.altEn
                  }
                  fill
                  priority
                  sizes="50vw"
                  style={{ objectPosition: HERO_MOSAIC.topLeft.objectPosition }}
                  className="object-cover"
                />
              </div>
              <div className="relative h-[126px] overflow-hidden rounded-[12px] bg-subtle sm:h-[176px]">
                <Image
                  src={HERO_MOSAIC.topRight.localPath}
                  alt={
                    mode === "bn"
                      ? HERO_MOSAIC.topRight.altBn
                      : HERO_MOSAIC.topRight.altEn
                  }
                  fill
                  sizes="50vw"
                  style={{ objectPosition: HERO_MOSAIC.topRight.objectPosition }}
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN (Desktop lg+): Asymmetric 4-Photo Editorial Mosaic with Subtle 6–9px Parallax */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: MOTION_DURATION.hero,
              delay: prefersReduced ? 0 : 0.1,
              ease: MOTION_EASE.out,
            }}
            className="hidden lg:grid lg:grid-cols-2 lg:gap-3"
            data-testid="hero-photo-mosaic"
          >
            {/* Mosaic Column 1: Tall Top + Medium Bottom */}
            <div className="flex flex-col gap-3">
              <motion.div
                style={parallaxEnabled ? { x: col1TopX, y: col1TopY } : undefined}
                className="group relative h-[296px] w-full overflow-hidden rounded-[12px] bg-subtle xl:h-[312px]"
              >
                <Image
                  src={HERO_MOSAIC.topLeft.localPath}
                  alt={
                    mode === "bn"
                      ? HERO_MOSAIC.topLeft.altBn
                      : HERO_MOSAIC.topLeft.altEn
                  }
                  fill
                  priority
                  sizes="(min-width: 1280px) 340px, 28vw"
                  style={{ objectPosition: HERO_MOSAIC.topLeft.objectPosition }}
                  className="object-cover transition-transform duration-[320ms] ease-[var(--ease-tactile)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                />
              </motion.div>
              <motion.div
                style={parallaxEnabled ? { x: col1BotX, y: col1BotY } : undefined}
                className="group relative h-[228px] w-full overflow-hidden rounded-[12px] bg-subtle xl:h-[236px]"
              >
                <Image
                  src={HERO_MOSAIC.bottomLeft.localPath}
                  alt={
                    mode === "bn"
                      ? HERO_MOSAIC.bottomLeft.altBn
                      : HERO_MOSAIC.bottomLeft.altEn
                  }
                  fill
                  sizes="(min-width: 1280px) 340px, 28vw"
                  style={{
                    objectPosition: HERO_MOSAIC.bottomLeft.objectPosition,
                  }}
                  className="object-cover transition-transform duration-[320ms] ease-[var(--ease-tactile)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                />
              </motion.div>
            </div>

            {/* Mosaic Column 2: Medium Top + Tall Bottom */}
            <div className="flex flex-col gap-3">
              <motion.div
                style={parallaxEnabled ? { x: col2TopX, y: col2TopY } : undefined}
                className="group relative h-[228px] w-full overflow-hidden rounded-[12px] bg-subtle xl:h-[236px]"
              >
                <Image
                  src={HERO_MOSAIC.topRight.localPath}
                  alt={
                    mode === "bn"
                      ? HERO_MOSAIC.topRight.altBn
                      : HERO_MOSAIC.topRight.altEn
                  }
                  fill
                  priority
                  sizes="(min-width: 1280px) 340px, 28vw"
                  style={{
                    objectPosition: HERO_MOSAIC.topRight.objectPosition,
                  }}
                  className="object-cover transition-transform duration-[320ms] ease-[var(--ease-tactile)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                />
              </motion.div>
              <motion.div
                style={parallaxEnabled ? { x: col2BotX, y: col2BotY } : undefined}
                className="group relative h-[296px] w-full overflow-hidden rounded-[12px] bg-subtle xl:h-[312px]"
              >
                <Image
                  src={HERO_MOSAIC.bottomRight.localPath}
                  alt={
                    mode === "bn"
                      ? HERO_MOSAIC.bottomRight.altBn
                      : HERO_MOSAIC.bottomRight.altEn
                  }
                  fill
                  sizes="(min-width: 1280px) 340px, 28vw"
                  style={{
                    objectPosition: HERO_MOSAIC.bottomRight.objectPosition,
                  }}
                  className="object-cover transition-transform duration-[320ms] ease-[var(--ease-tactile)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
