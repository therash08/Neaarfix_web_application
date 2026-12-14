"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, MapPin } from "@phosphor-icons/react";
import { NearfixLogo } from "@/components/brand/nearfix-logo";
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
          {/* Left Asymmetric Editorial Column (5 cols) */}
          <div className="nearfix-reveal lg:col-span-5 lg:pt-2">
            {/* Brand Mark + Quiet Sylhet Location Line (No Boxed Pill) */}
            <div className="flex items-center gap-3">
              <NearfixLogo size="sm" showMarkOnly />
              <div className="h-4 w-px bg-border-default" aria-hidden="true" />
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-fg-secondary">
                <MapPin
                  size={13}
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
              </p>
            </div>

            {/* Editorial Serif Display Headline */}
            <h1 className="mt-6 font-display text-[2.4rem] font-medium leading-[1.07] tracking-[-0.028em] text-fg-primary sm:text-[3.1rem] lg:text-[3.35rem]">
              {locale === "bn"
                ? "ভালো ঘরের জন্য চাই নির্ভরযোগ্য যত্ন।"
                : "Good homes deserve good care."}
            </h1>

            {/* Supporting Copy */}
            <p className="mt-5 max-w-[46ch] text-base leading-[1.7] text-fg-secondary sm:text-[1.0625rem]">
              {pick(
                "Discover a simpler way to book everyday repairs, cleaning, and home maintenance services in Sylhet.",
                "সিলেটে দৈনন্দিন মেরামত, ক্লিনিং এবং বাসার রক্ষণাবেক্ষণ সার্ভিস বুক করার সহজ ও নির্ভরযোগ্য উপায় খুঁজুন।",
              )}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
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

            {/* Quiet Architectural Line Illustration & Editorial Footnote */}
            <div className="mt-10 border-t border-border-subtle pt-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="w-[148px] shrink-0">
                  <HeroHomeTechIllustration />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-fg-primary">
                    {pick(
                      "Sylhet City · Bilingual EN / বাংলা · BDT (৳)",
                      "সিলেট সিটি · বাংলা ও ইংরেজি · টাকা (৳)",
                    )}
                  </p>
                  <p className="text-xs leading-relaxed text-fg-muted">
                    {pick(
                      "Clear service scope notes and illustrative estimates before you request a visit.",
                      "ভিজিট রিকোয়েস্টের আগেই কাজের বিবরণ ও আনুমানিক খরচের স্পষ্ট ধারণা।",
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Documentary Photography Column (7 cols — Asymmetric Dominance) */}
          <div className="nearfix-reveal lg:col-span-7">
            <figure>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] bg-subtle sm:aspect-[16/11]">
                <Image
                  src="/images/home/hero-technician.jpg"
                  alt={pick(
                    "Home service technician inspecting a wall-mounted split air conditioner unit in a sunlit living room",
                    "আলো-বাতাসপূর্ণ বসার ঘরে স্প্লিট এসি পরীক্ষা করছেন একজন হোম সার্ভিস টেকনিশিয়ান",
                  )}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3.5 flex flex-col justify-between gap-1.5 border-t border-border-subtle pt-3 text-xs text-fg-secondary sm:flex-row sm:items-center">
                <span>
                  {pick(
                    "Electrical, plumbing, AC servicing, home cleaning, appliance repair, and painting for Sylhet households.",
                    "সিলেটের বাসাবাড়ির জন্য ইলেকট্রিক্যাল, প্লাম্বিং, এসি সার্ভিসিং, ক্লিনিং, অ্যাপ্লায়েন্স ও পেইন্টিং সেবা।",
                  )}
                </span>
                <span className="shrink-0 font-mono text-[11px] text-fg-muted">
                  {pick("Sylhet · 3100", "সিলেট · ৩১০০")}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
