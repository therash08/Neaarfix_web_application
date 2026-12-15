"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from "@phosphor-icons/react";
import { NearfixLogo } from "@/components/brand/nearfix-logo";
import { useLanguage } from "@/components/i18n/language-provider";
import { HeroHomeTechIllustration } from "@/components/illustrations/nearfix-illustrations";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { LinkButton } from "@/components/ui";
import { getAreaById } from "@/data/mock-areas";

const HERO_QUICK_TRADES = [
  { slug: "ac-repair", en: "AC Servicing & Repair", bn: "এসি সার্ভিসিং ও মেরামত" },
  { slug: "electrical", en: "Electrical Services", bn: "বৈদ্যুতিক সেবা" },
  { slug: "plumbing", en: "Plumbing Services", bn: "প্লাম্বিং সেবা" },
  { slug: "home-cleaning", en: "Home Cleaning", bn: "বাসাবাড়ি পরিষ্কার" },
  { slug: "appliance-repair", en: "Appliance Repair", bn: "অ্যাপ্লায়েন্স মেরামত" },
  { slug: "painting", en: "Painting Services", bn: "রং করার সেবা" },
] as const;

export function HeroSection() {
  const { mode, locale, pick } = useLanguage();
  const { selectedAreaId } = usePublicShell();
  const currentArea = getAreaById(selectedAreaId);

  return (
    <section className="relative overflow-hidden border-b border-border-default bg-canvas">
      <div className="mx-auto max-w-[1280px] px-4 pt-6 pb-14 sm:px-6 sm:pt-8 sm:pb-20 lg:px-8 lg:pt-10 lg:pb-24">
        {/* Top Editorial Masthead Rule */}
        <div className="nearfix-hero-1 flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4 text-xs">
          <div className="flex items-center gap-3">
            <NearfixLogo size="sm" showMarkOnly />
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand-ink">
              {pick(
                "Sylhet, Bangladesh · Managed Home Care",
                "সিলেট, বাংলাদেশ · সমন্বিত হোম-কেয়ার",
              )}
            </span>
          </div>

          <p className="inline-flex items-center gap-1.5 text-xs text-fg-secondary">
            <MapPin
              size={13}
              weight="fill"
              className="shrink-0 text-brand"
              aria-hidden={true}
            />
            <span>
              {pick(
                `Sample neighborhood: ${currentArea.name}, Sylhet · BDT (৳)`,
                `নমুনা এলাকা: ${currentArea.nameBn}, সিলেট · টাকা (৳)`,
              )}
            </span>
          </p>
        </div>

        {/* Main Asymmetric Editorial Spread */}
        <div className="mt-10 grid grid-cols-1 items-start gap-12 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Typography & Action Column (6 cols) */}
          <div className="lg:col-span-6 lg:pr-4">
            <h1 className="nearfix-hero-1 font-display text-[2.6rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-fg-primary sm:text-[3.4rem] lg:text-[3.85rem]">
              {locale === "bn" ? (
                <span lang="bn" className="font-bangla">
                  ভালো ঘরের জন্য চাই{" "}
                  <span className="text-brand">নির্ভরযোগ্য যত্ন।</span>
                </span>
              ) : (
                <>
                  <span lang="en" className="block">
                    Good homes deserve{" "}
                    <span className="text-brand">good care.</span>
                  </span>
                  {mode === "both" ? (
                    <span
                      lang="bn"
                      className="mt-2.5 block font-bangla text-xl font-semibold leading-snug text-fg-secondary sm:text-2xl"
                    >
                      সিলেটের বাসাবাড়ির জন্য নির্ভরযোগ্য হোম সার্ভিস।
                    </span>
                  ) : null}
                </>
              )}
            </h1>

            <p className="nearfix-hero-2 mt-6 max-w-[48ch] text-base leading-[1.72] text-fg-secondary sm:text-lg">
              {pick(
                "Discover a calmer, clearer way to book everyday repairs, AC servicing, plumbing, electrical work, and home cleaning in Sylhet—with transparent starter BDT estimates upfront.",
                "সিলেটে দৈনন্দিন মেরামত, এসি সার্ভিসিং, প্লাম্বিং, ইলেকট্রিক্যাল ও হোম ক্লিনিং বুক করার সহজ ও স্বচ্ছ মাধ্যম—বুকিংয়ের আগেই স্পষ্ট আনুমানিক খরচসহ।",
              )}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="nearfix-hero-3 mt-8 flex flex-wrap items-center gap-3.5">
              <LinkButton
                href="/services"
                size="lg"
                className="h-12 px-6 text-sm"
                rightIcon={<ArrowRight size={16} aria-hidden={true} />}
              >
                {pick("Explore Services", "সার্ভিস দেখুন")}
              </LinkButton>

              <LinkButton
                href="/#how-it-works"
                variant="outline"
                size="lg"
                className="h-12 px-5 text-sm"
                rightIcon={<ArrowDown size={15} aria-hidden={true} />}
              >
                {pick("How Nearfix Works", "কীভাবে কাজ করে")}
              </LinkButton>
            </div>

            {/* Direct Editorial Trade Index (Open Links, Zero Pill Clutter) */}
            <div className="nearfix-hero-4 mt-10 border-t border-border-subtle pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-muted">
                {pick("Browse directly by trade", "সরাসরি ক্যাটাগরি বেছে নিন")}
              </p>
              <nav
                aria-label={pick("Quick trade shortcuts", "দ্রুত সার্ভিস ক্যাটাগরি")}
                className="mt-3 flex flex-wrap gap-x-5 gap-y-2.5"
              >
                {HERO_QUICK_TRADES.map((trade) => (
                  <Link
                    key={trade.slug}
                    href={`/services/category/${trade.slug}`}
                    className="group inline-flex items-center gap-1 text-sm font-medium text-fg-primary transition-colors duration-150 hover:text-brand-ink"
                  >
                    <span className="underline decoration-border-strong underline-offset-4 transition-colors duration-150 group-hover:decoration-brand">
                      {pick(trade.en, trade.bn)}
                    </span>
                    <ArrowUpRight
                      size={13}
                      className="text-fg-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-ink"
                      aria-hidden={true}
                    />
                  </Link>
                ))}
              </nav>
            </div>

            {/* Quiet Architectural Vector Vignette */}
            <div className="nearfix-hero-4 mt-8 flex flex-col gap-4 border-t border-border-subtle pt-6 sm:flex-row sm:items-center">
              <div className="w-[152px] shrink-0">
                <HeroHomeTechIllustration />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-fg-primary">
                  {pick(
                    "Bilingual EN / বাংলা · Starter BDT Estimates",
                    "বাংলা ও ইংরেজি · টাকায় (৳) প্রাথমিক ধারণা",
                  )}
                </p>
                <p className="max-w-sm text-xs leading-relaxed text-fg-secondary">
                  {pick(
                    "Read what is included, what is excluded, and how inspection visits work before requesting a technician.",
                    "টেকনিশিয়ান বুক করার আগেই কাজের অন্তর্ভুক্তি, ব্যতিক্রম ও পরিদর্শন নিয়ম জেনে নিন।",
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Right Art-Directed Layered Photography Collage (6 cols) */}
          <div className="nearfix-hero-photo lg:col-span-6">
            <div className="relative">
              {/* Primary Documentary Home-Service Photograph */}
              <figure className="relative">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] bg-subtle sm:aspect-[5/4]">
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
              </figure>

              {/* Editorial Inset Secondary Craft Detail (Desktop / Tablet Only — Warm Matted Framing) */}
              <div className="hidden sm:block sm:mt-4 lg:mt-0 lg:absolute lg:-bottom-10 lg:-left-10 lg:w-[44%]">
                <div className="overflow-hidden rounded-[var(--radius-lg)] border-[5px] border-canvas bg-subtle shadow-[var(--shadow-md)]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src="/images/home/why-nearfix-craft.jpg"
                      alt={pick(
                        "Technician reviewing an electrical safety checklist with a homeowner",
                        "বাড়ির মালিকের সাথে ইলেকট্রিক্যাল নিরাপত্তা তালিকা পর্যালোচনা করছেন টেকনিশিয়ান",
                      )}
                      fill
                      sizes="(max-width: 1024px) 44vw, 22vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Editorial Photo Caption Aligned Below Collage */}
            <div className="mt-4 flex flex-col justify-between gap-2 border-t border-border-subtle pt-3.5 text-xs text-fg-secondary sm:flex-row sm:items-center lg:mt-14 lg:pl-[38%]">
              <p className="leading-relaxed">
                {pick(
                  "Calm on-site inspection and organized repair care for Sylhet homes.",
                  "সিলেটের বাসাবাড়ির জন্য পরিচ্ছন্ন পরিদর্শন ও সুশৃঙ্খল মেরামত সেবা।",
                )}
              </p>
              <span className="shrink-0 font-mono text-[11px] text-fg-muted">
                {pick("Sylhet · 3100", "সিলেট · ৩১০০")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
