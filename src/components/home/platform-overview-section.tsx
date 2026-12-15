"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { PlatformOverviewIllustration } from "@/components/illustrations/nearfix-illustrations";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { LinkButton } from "@/components/ui";

const OVERVIEW_PILLARS = [
  {
    number: "01",
    title: {
      en: "What customers can discover",
      bn: "যেসব হোম সার্ভিস পাবেন",
    },
    body: {
      en: "Electrical repairs, plumbing fixes, AC servicing, home cleaning, appliance repair, painting, carpentry, and pest control—each with clear scope notes and starter BDT ranges.",
      bn: "ইলেকট্রিক্যাল, প্লাম্বিং, এসি সার্ভিসিং, হোম ক্লিনিং, অ্যাপ্লায়েন্স মেরামত, পেইন্টিং, কার্পেন্ট্রি ও পেস্ট কন্ট্রোল—প্রতিটির কাজের পরিধি ও আনুমানিক খরচসহ।",
    },
  },
  {
    number: "02",
    title: {
      en: "How customers request a service",
      bn: "কাস্টমার যেভাবে সার্ভিস বুক করেন",
    },
    body: {
      en: "Pick the trade you need, share short notes or photos of the problem, choose a Sylhet area and preferred window, and see an upfront estimate before confirming.",
      bn: "প্রয়োজনীয় সার্ভিস বেছে নিন, সমস্যার বিবরণ দিন, সিলেটের এলাকা ও পছন্দের সময় নির্বাচন করুন এবং আনুমানিক খরচ দেখে রিকোয়েস্ট জমা দিন।",
    },
  },
  {
    number: "03",
    title: {
      en: "How providers manage their work",
      bn: "প্রোভাইডার যেভাবে কাজ পরিচালনা করেন",
    },
    body: {
      en: "Technicians use a mobile-first workspace to review assigned jobs, confirm arrival timing, share any spare-part quotation transparently, and complete visits cleanly.",
      bn: "টেকনিশিয়ানরা মোবাইল-বান্ধব পোর্টাল থেকে নির্ধারিত কাজ দেখা, সময় নিশ্চিত করা, প্রয়োজনীয় অতিরিক্ত খরচ জানানো এবং কাজ সম্পন্ন করার ধাপ পরিচালনা করেন।",
    },
  },
  {
    number: "04",
    title: {
      en: "Local Sylhet coordination",
      bn: "সিলেট-কেন্দ্রিক স্থানীয় সমন্বয়",
    },
    body: {
      en: "Instead of hunting across unverified phone numbers, Nearfix keeps discovery, visit scheduling, and support inside one clear local flow.",
      bn: "একাধিক অচেনা নম্বরে খোঁজাখুঁজির বদলে Nearfix একটি সুশৃঙ্খল স্থানীয় ব্যবস্থায় সার্ভিস খোঁজা, বুকিং আপডেট ও সাপোর্ট একসাথে যুক্ত করে।",
    },
  },
] as const;

export function PlatformOverviewSection() {
  const { locale, pick } = useLanguage();

  return (
    <section
      id="overview"
      aria-labelledby="overview-heading"
      className="scroll-mt-20 border-b border-border-default bg-canvas"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        {/* Asymmetric Open Editorial Spread (Zero Boxed Cards) */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <ScrollReveal className="lg:col-span-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-ink">
              {pick("02 — Platform Overview", "০২ — প্ল্যাটফর্ম পরিচিতি")}
            </p>
            <h2
              id="overview-heading"
              className="mt-3 font-display text-3xl font-medium leading-[1.1] text-fg-primary sm:text-[2.65rem]"
            >
              {pick(
                "One organized home-care platform built around Sylhet households.",
                "সিলেটের বাসাবাড়ির জন্য তৈরি একটি সুশৃঙ্খল হোম-কেয়ার প্ল্যাটফর্ম।",
              )}
            </h2>

            <p className="mt-5 max-w-[54ch] text-base leading-[1.75] text-fg-secondary">
              {pick(
                "Nearfix is a managed home services platform designed for families, tenants, and property caretakers in Sylhet—as well as skilled local technicians who want clearer schedules and fewer missed calls.",
                "Nearfix হলো সিলেটের পরিবার, ভাড়াটিয়া ও বাড়ির তত্ত্বাবধায়কদের জন্য নির্মিত একটি সমন্বিত হোম সার্ভিস প্ল্যাটফর্ম—যা একইসাথে দক্ষ স্থানীয় টেকনিশিয়ানদের কাজ ও সময়সূচি গুছিয়ে রাখতে সাহায্য করে।",
              )}
            </p>

            {/* Open Audience Split */}
            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-border-subtle pt-7 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-lg font-medium text-fg-primary">
                  {pick("For Sylhet households", "বাসাবাড়ির গ্রাহকদের জন্য")}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
                  {pick(
                    "Compare trades in English or Bangla, check clear scope notes ahead of time, and follow every visit without guesswork.",
                    "বাংলা বা ইংরেজিতে সার্ভিস দেখুন, বুক করার আগে কাজের পরিধি বুঝুন এবং সহজেই ভিজিটের আপডেট জানুন।",
                  )}
                </p>
              </div>
              <div>
                <h3 className="font-display text-lg font-medium text-fg-primary">
                  {pick("For skilled providers", "দক্ষ সার্ভিস প্রোভাইডারদের জন্য")}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
                  {pick(
                    "Receive clear job summaries, neighborhood details, and structured appointment windows on a mobile-first workspace.",
                    "মোবাইল থেকেই পরিষ্কার কাজের বিবরণ, এলাকা ও নির্ধারিত সময় দেখে সুশৃঙ্খলভাবে কাজ পরিচালনা করুন।",
                  )}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <LinkButton
                href="/book"
                size="md"
                rightIcon={<ArrowRight size={15} aria-hidden={true} />}
              >
                {pick("Preview Booking Flow", "বুকিং ফ্লো দেখুন")}
              </LinkButton>
              <Link
                href="/support"
                className="text-sm font-medium text-brand-ink underline decoration-brand/40 underline-offset-4 transition-colors duration-150 hover:text-fg-primary hover:decoration-fg-primary"
              >
                {pick("Visit Help & Support", "সহায়তা ও যোগাযোগ")}
              </Link>
            </div>
          </ScrollReveal>

          {/* Right Open Visual Storytelling: Coordination Diagram + Unboxed Editorial Photo */}
          <ScrollReveal delayMs={110} className="space-y-8 lg:col-span-6">
            <div>
              <div className="mb-3 flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-fg-primary">
                  {pick(
                    "How Nearfix coordinates a visit",
                    "Nearfix যেভাবে একটি ভিজিট সমন্বয় করে",
                  )}
                </span>
                <span className="font-mono text-[11px] text-fg-muted">
                  {pick("Home · Desk · Provider", "বাসা · ডেস্ক · প্রোভাইডার")}
                </span>
              </div>
              <PlatformOverviewIllustration />
            </div>

            <figure className="grid grid-cols-1 items-center gap-5 border-t border-border-subtle pt-7 sm:grid-cols-12">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-lg)] bg-subtle sm:col-span-6 sm:aspect-[4/3]">
                <Image
                  src="/images/home/service-cleaning.jpg"
                  alt={pick(
                    "Bright contemporary kitchen counter prepared for routine home care and detailing",
                    "নিয়মিত হোম ক্লিনিং ও যত্নের জন্য প্রস্তুত পরিচ্ছন্ন রান্নাঘরের কাউন্টার",
                  )}
                  fill
                  sizes="(max-width: 1024px) 100vw, 24vw"
                  className="object-cover transition-transform duration-300 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="sm:col-span-6">
                <p className="font-display text-xl font-medium leading-snug text-fg-primary">
                  {pick(
                    "From urgent fixes to seasonal home upkeep.",
                    "জরুরি মেরামত থেকে মৌসুমি যত্ন—সবই এক ছাতার নিচে।",
                  )}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-fg-secondary sm:text-sm">
                  {pick(
                    "Each service explains what is included, what is outside scope, and how to prepare ahead of the technician’s visit.",
                    "প্রতিটি সার্ভিস পেজে কাজের অন্তর্ভুক্তি, ব্যতিক্রম এবং টেকনিশিয়ান আসার আগে বাসার প্রস্তুতি স্পষ্টভাবে দেওয়া আছে।",
                  )}
                </p>
              </figcaption>
            </figure>
          </ScrollReveal>
        </div>

        {/* Lower 4-Column Hairline-Divided Editorial Ledger */}
        <ol className="mt-16 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-border-default pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {OVERVIEW_PILLARS.map((pillar, idx) => (
            <ScrollReveal
              key={pillar.number}
              as="li"
              delayMs={idx * 65}
              distance="sm"
              className="flex flex-col"
            >
              <span className="font-mono text-xs font-semibold text-brand-ink">
                {pillar.number}
              </span>
              <h3 className="mt-2.5 font-display text-xl font-medium leading-snug text-fg-primary">
                {pillar.title[locale]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                {pillar.body[locale]}
              </p>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
