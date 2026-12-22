"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { buttonClasses } from "@/components/ui";
import { MEDIA_REGISTRY } from "@/data/media-registry";
import { cn } from "@/lib/cn";

const AC_PHOTO = MEDIA_REGISTRY.serviceAc;

/**
 * Compact warm-peach editorial promotional banner highlighting AC servicing.
 * Zero fake discounts, countdowns, or carousel chrome.
 */
export function PromoBanner() {
  const { mode, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="promo-ac-heading"
      className="border-b border-border-subtle bg-surface py-10 sm:py-12"
    >
      <div className="nf-container">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[18px] border border-[#F2CEB8] bg-[#FFE4D5]/75 p-6 dark:border-[#663B28] dark:bg-[#32221B] sm:p-8 lg:grid-cols-12 lg:gap-8 lg:p-10"
        >
          <div className="lg:col-span-7">
            <h2
              id="promo-ac-heading"
              lang={mode}
              className={cn(
                "font-display text-[26px] font-semibold leading-tight text-fg-primary sm:text-[32px]",
                mode === "bn" && "leading-[1.3]",
              )}
            >
              {t("landing.promoAcTitle")}
            </h2>
            <p
              lang={mode}
              className={cn(
                "mt-2.5 max-w-[50ch] text-[15px] leading-relaxed text-fg-secondary sm:text-[16px]",
                mode === "bn" && "font-bangla",
              )}
            >
              {t("landing.promoAcDesc")}
            </p>
            <div className="mt-5">
              <Link
                href="/services/category/ac-repair"
                lang={mode}
                className={buttonClasses({
                  variant: "primary",
                  size: "md",
                  className: cn("px-5", mode === "bn" && "font-bangla"),
                })}
              >
                <span>{t("landing.promoAcCta")}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-[180ms] group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-[168px] w-full overflow-hidden rounded-[14px] border border-surface bg-subtle shadow-[var(--shadow-xs)] sm:h-[200px]">
              <Image
                src={AC_PHOTO.localPath}
                alt={mode === "bn" ? AC_PHOTO.altBn : AC_PHOTO.altEn}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 42vw"
                style={{ objectPosition: AC_PHOTO.objectPosition }}
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
