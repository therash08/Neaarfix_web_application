"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, MapPin } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { HeroHomeTechIllustration } from "@/components/illustrations/nearfix-illustrations";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { LinkButton } from "@/components/ui";
import { getAreaById } from "@/data/mock-areas";

export function HeroSection() {
  const { locale, pick } = useLanguage();
  const { selectedAreaId } = usePublicShell();
  const currentArea = getAreaById(selectedAreaId);

  return (
    <section className="border-b border-border-subtle bg-canvas">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 lg:pt-2">
            {/* Sylhet City Location Indicator */}
            <div className="inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-border-default bg-surface px-3 py-1.5 text-xs font-medium text-fg-secondary">
              <MapPin
                size={14}
                weight="fill"
                className="shrink-0 text-brand"
                aria-hidden={true}
              />
              <span>
                {pick(
                  `Sylhet City · Sample area: ${currentArea.name}`,
                  `সিলেট সিটি · নমুনা এলাকা: ${currentArea.nameBn}`,
                )}
              </span>
            </div>

            {/* Editorial Headline */}
            <h1 className="mt-5 font-display text-4xl font-medium leading-[1.08] text-fg-primary sm:text-5xl lg:text-[3.4rem]">
              {locale === "bn"
                ? "সিলেটের ঘরের যত্ন, এখন Nearfix-এর সাথে।"
                : "Your home deserves better care."}
            </h1>

            {/* Companion Bilingual Line */}
            <p
              lang={locale === "bn" ? "en" : "bn"}
              className="mt-3 text-base font-medium text-fg-secondary sm:text-lg"
            >
              {locale === "bn"
                ? "Your home deserves better care."
                : "সিলেটের ঘরের যত্ন, এখন Nearfix-এর সাথে।"}
            </p>

            {/* Supporting Copy */}
            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-fg-secondary sm:text-[1.0625rem]">
              {pick(
                "Find reliable help for everyday repairs, cleaning, and home maintenance in Sylhet.",
                "সিলেটে দৈনন্দিন মেরামত, ক্লিনিং এবং বাসার রক্ষণাবেক্ষণের জন্য নির্ভরযোগ্য সহায়তা খুঁজুন।",
              )}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <LinkButton
                href="/services"
                size="lg"
                rightIcon={<ArrowRight size={16} aria-hidden={true} />}
              >
                {pick("Explore Services", "সার্ভিস দেখুন")}
              </LinkButton>

              <LinkButton
                href="/#how-it-works"
                variant="outline"
                size="lg"
                rightIcon={<ArrowDown size={15} aria-hidden={true} />}
              >
                {pick("How Nearfix Works", "কীভাবে কাজ করে")}
              </LinkButton>
            </div>

            {/* Custom Architectural Illustration Vignette (Home + Professional Technician) */}
            <div className="mt-9 max-w-[360px]">
              <HeroHomeTechIllustration />
              <p className="mt-2 text-xs leading-relaxed text-fg-muted">
                {pick(
                  "Coordinated visits for Sylhet households — clear scope notes and BDT (৳) sample estimates up front.",
                  "সিলেটের বাসাবাড়ির জন্য সমন্বিত ভিজিট — কাজের বিবরণ ও টাকা (৳)-এ আনুমানিক খরচের স্পষ্ট ধারণা।",
                )}
              </p>
            </div>
          </div>

          {/* Right Documentary Photography Column */}
          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle bg-surface">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-subtle">
                <Image
                  src="/images/home/hero-technician.jpg"
                  alt={pick(
                    "Home service technician inspecting a wall-mounted split air conditioner unit in a sunlit living room",
                    "আলো-বাতাসপূর্ণ বসার ঘরে স্প্লিট এসি পরীক্ষা করছেন একজন হোম সার্ভিস টেকনিশিয়ান",
                  )}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex flex-col justify-between gap-1.5 border-t border-border-subtle px-4 py-3.5 text-xs text-fg-secondary sm:flex-row sm:items-center">
                <span>
                  {pick(
                    "Electrical, plumbing, AC servicing, home cleaning, carpentry, and appliance care for Sylhet homes.",
                    "সিলেটের ঘরের জন্য ইলেকট্রিক্যাল, প্লাম্বিং, এসি সার্ভিসিং, ক্লিনিং, কার্পেন্ট্রি ও অ্যাপ্লায়েন্স সেবা।",
                  )}
                </span>
                <span className="shrink-0 font-mono text-[11px] text-fg-muted">
                  {pick("Sylhet · BDT (৳)", "সিলেট · ৳")}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
