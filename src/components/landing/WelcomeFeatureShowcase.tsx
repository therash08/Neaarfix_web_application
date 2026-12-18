"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, CalendarCheck, Droplets, Sparkles, UtensilsCrossed, Wind, Zap } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { MEDIA_REGISTRY, type MediaAssetKey } from "@/data/media-registry";
import type { TranslationKey } from "@/i18n";
import { cn } from "@/lib/cn";

interface WelcomeFeatureCard {
  id: string;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  href: string;
  mediaKey: MediaAssetKey;
}

const FEATURE_CARDS: readonly WelcomeFeatureCard[] = [
  {
    id: "ac",
    titleKey: "landing.welcomeFeature1Title",
    descKey: "landing.welcomeFeature1Desc",
    href: "/services/category/ac-repair",
    mediaKey: "serviceAc",
  },
  {
    id: "electrical-fan",
    titleKey: "landing.welcomeFeature2Title",
    descKey: "landing.welcomeFeature2Desc",
    href: "/services/category/electrical",
    mediaKey: "serviceElectricalOutlet",
  },
  {
    id: "plumbing-bath",
    titleKey: "landing.welcomeFeature3Title",
    descKey: "landing.welcomeFeature3Desc",
    href: "/services/category/plumbing",
    mediaKey: "servicePlumbingSink",
  },
  {
    id: "cleaning",
    titleKey: "landing.welcomeFeature4Title",
    descKey: "landing.welcomeFeature4Desc",
    href: "/services/category/home-cleaning",
    mediaKey: "serviceHomeCleaning",
  },
];

const QUICK_CAPABILITY_LINKS: ReadonlyArray<{
  id: string;
  labelKey: TranslationKey;
  href: string;
  Icon: React.ElementType;
}> = [
  {
    id: "ac",
    labelKey: "landing.welcomeFeature1Title",
    href: "/services/category/ac-repair",
    Icon: Wind,
  },
  {
    id: "elec",
    labelKey: "landing.welcomeFeature2Title",
    href: "/services/category/fan-services",
    Icon: Zap,
  },
  {
    id: "plumbing",
    labelKey: "landing.welcomePillPlumbing",
    href: "/services/category/plumbing",
    Icon: Droplets,
  },
  {
    id: "kitchen-bath",
    labelKey: "landing.welcomePillKitchenBath",
    href: "/services/category/bathroom",
    Icon: UtensilsCrossed,
  },
  {
    id: "clean",
    labelKey: "landing.welcomeFeature4Title",
    href: "/services/category/home-cleaning",
    Icon: Sparkles,
  },
  {
    id: "book",
    labelKey: "landing.welcomePillBooking",
    href: "/book",
    Icon: CalendarCheck,
  },
];

/**
 * Compact welcome feature showcase using 4 genuine licensed photographs
 * (120px mobile / 144px desktop image height) and verified NearFix capabilities.
 */
export function WelcomeFeatureShowcase() {
  const { mode, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="categories"
      aria-labelledby="welcome-features-heading"
      className="border-b border-border-subtle bg-surface py-9 sm:py-12 lg:py-14"
    >
      <div className="nf-container">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2
              id="welcome-features-heading"
              lang={mode}
              className="nf-h2 text-fg-primary"
            >
              {t("landing.categoriesTitle")}
            </h2>
            <p
              lang={mode}
              className={cn(
                "mt-1 text-sm text-fg-secondary",
                mode === "bn" && "font-bangla",
              )}
            >
              {t("landing.categoriesSubtitle")}
            </p>
          </div>

          <Link
            href="/services"
            lang={mode}
            className={cn(
              "inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-colors duration-150 hover:text-brand-hover hover:underline underline-offset-4",
              mode === "bn" && "font-bangla",
            )}
          >
            <span>{t("landing.categoriesViewAll")}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* 4 Compact Real-Photography Feature Cards (120px mobile, 144px desktop) */}
        <div className="mt-6 grid grid-cols-1 gap-3.5 min-[360px]:grid-cols-2 lg:mt-7 lg:grid-cols-4 lg:gap-5">
          {FEATURE_CARDS.map((card, index) => {
            const media = MEDIA_REGISTRY[card.mediaKey];
            return (
              <motion.article
                key={card.id}
                initial={prefersReduced ? false : { opacity: 0.92, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.3,
                  delay: prefersReduced ? 0 : index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-[10px] border border-border-subtle bg-canvas/65 transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-[2px] hover:border-border-strong hover:bg-surface hover:shadow-[var(--shadow-xs)]"
              >
                <Link
                  href={card.href}
                  className="relative block h-[120px] w-full shrink-0 overflow-hidden bg-subtle sm:h-[144px]"
                >
                  <Image
                    src={media.localPath}
                    alt={mode === "bn" ? media.altBn : media.altEn}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                    style={{ objectPosition: media.objectPosition }}
                    className="object-cover transition-transform duration-200 ease-[var(--ease-quiet)] group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
                  <div>
                    <h3 className="font-display text-[15px] font-medium leading-snug text-fg-primary transition-colors group-hover:text-brand sm:text-[17px]">
                      <Link href={card.href} lang={mode}>
                        {t(card.titleKey)}
                      </Link>
                    </h3>
                    <p
                      lang={mode}
                      className={cn(
                        "mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-fg-secondary sm:text-[13.5px]",
                        mode === "bn" && "font-bangla",
                      )}
                    >
                      {t(card.descKey)}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Compact Verified Capability Links */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {QUICK_CAPABILITY_LINKS.map(({ id, labelKey, href, Icon }) => (
            <Link
              key={id}
              href={href}
              lang={mode}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-[6px] border border-border-subtle bg-canvas px-3 py-1.5 text-xs font-medium text-fg-secondary transition-colors duration-150 hover:border-brand-border hover:bg-brand-wash hover:text-brand-ink",
                mode === "bn" && "font-bangla text-[13px]",
              )}
            >
              <Icon className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              <span>{t(labelKey)}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
