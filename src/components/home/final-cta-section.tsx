"use client";

import * as React from "react";
import { ArrowRight, Wrench } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { Button, LinkButton } from "@/components/ui";
import { getAreaById } from "@/data/mock-areas";

export function FinalCtaSection() {
  const { locale, pick } = useLanguage();
  const { openBooking, selectedAreaId } = usePublicShell();
  const activeArea = getAreaById(selectedAreaId);

  return (
    <section className="border-t border-border-default bg-subtle">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        {/* Become a Provider Editorial Strip (Open Hairline Layout) */}
        <ScrollReveal className="flex flex-col justify-between gap-6 border-b border-border-default pb-12 lg:flex-row lg:items-center lg:gap-12">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-role-provider-fg">
              <Wrench size={14} aria-hidden={true} />
              {pick(
                "For Skilled Technicians in Sylhet",
                "সিলেটের দক্ষ টেকনিশিয়ানদের জন্য",
              )}
            </p>
            <h2 className="mt-2.5 font-display text-2xl font-medium leading-tight text-fg-primary sm:text-3xl">
              {pick(
                "Interested in working with Nearfix as a Service Provider?",
                "সার্ভিস প্রোভাইডার হিসেবে Nearfix-এর সাথে কাজ করতে চান?",
              )}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
              {pick(
                "Electricians, plumbers, AC mechanics, carpenters, appliance technicians, and cleaning specialists can submit an onboarding application or sign in to the provider portal.",
                "ইলেকট্রিশিয়ান, প্লাম্বার, এসি মেকানিক, কার্পেন্টার, অ্যাপ্লায়েন্স টেকনিশিয়ান ও ক্লিনিং কর্মীরা অনবোর্ডিং আবেদন জমা দিতে বা প্রোভাইডার পোর্টালে লগইন করতে পারেন।",
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
            <LinkButton
              href="/technician/apply"
              variant="outline"
              size="md"
              className="bg-surface"
              rightIcon={<ArrowRight size={15} aria-hidden={true} />}
            >
              {pick("Apply as a Provider", "প্রোভাইডার আবেদন")}
            </LinkButton>
            <LinkButton href="/login/provider" variant="ghost" size="md">
              {pick("Provider Login", "প্রোভাইডার লগইন")}
            </LinkButton>
          </div>
        </ScrollReveal>

        {/* Open Architectural Final Customer Booking CTA (Zero Rectangular Card Wrapper) */}
        <ScrollReveal
          delayMs={80}
          className="mt-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-brand-ink">
              {pick(
                `Sylhet City · Sample area: ${activeArea.name}`,
                `সিলেট সিটি · নমুনা এলাকা: ${activeArea.nameBn}`,
              )}
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium leading-[1.08] text-fg-primary sm:text-5xl">
              {pick(
                "Ready to arrange better care for your home?",
                "আপনার ঘরের নির্ভরযোগ্য যত্ন শুরু করতে প্রস্তুত?",
              )}
            </h2>
            <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-fg-secondary sm:text-base">
              {pick(
                "Explore service details with transparent BDT starter estimates or try the step-by-step booking preview for your Sylhet neighborhood.",
                "টাকা (৳)-এ আনুমানিক খরচসহ সার্ভিসের বিবরণ দেখুন অথবা আপনার সিলেটের বাসার জন্য ধাপে ধাপে বুকিং প্রিভিউ শুরু করুন।",
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
            <Button
              size="lg"
              className="h-12 px-6"
              rightIcon={<ArrowRight size={16} aria-hidden={true} />}
              onClick={() => openBooking()}
            >
              {pick("Book a Service", "সার্ভিস বুক করুন")}
            </Button>
            <LinkButton
              href="/services"
              variant="outline"
              size="lg"
              className="h-12 bg-surface px-5"
            >
              {locale === "bn" ? "সব সার্ভিস দেখুন" : "Explore Services"}
            </LinkButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
