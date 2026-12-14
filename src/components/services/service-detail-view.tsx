"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle,
  Clock,
  Info,
  ListChecks,
  XCircle,
} from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { Accordion, Breadcrumbs } from "@/components/ui";
import {
  AVAILABILITY_LABELS,
  AVAILABILITY_LABELS_BN,
} from "@/data/mock-services";
import {
  formatServiceItemPrice,
  PRICING_MODEL_LABELS,
  PRICING_TRANSPARENCY_RULES,
} from "@/data/service-pricing";
import { formatDurationMinutes } from "@/lib/format";
import type { ServiceCategory, ServiceItem } from "@/types/domain";
import { AreaAvailabilityCard } from "./area-availability-card";
import { MobileStickyBookingBar } from "./mobile-sticky-booking-bar";
import { ServiceCard } from "./service-card";

export interface ServiceDetailViewProps {
  service: ServiceItem;
  category?: ServiceCategory;
  relatedServices: ServiceItem[];
}

/**
 * Editorial Sylhet-first Service Details page layout.
 * Covers hero photography, clear scope (included & excluded), transparent starter pricing
 * policies (no duplicate inspection fee, materials clarity, approval before extra work),
 * preparation guidance, service FAQ, related services, and sticky booking CTA.
 */
export function ServiceDetailView({
  service,
  category,
  relatedServices,
}: ServiceDetailViewProps) {
  const { locale, pick } = useLanguage();

  const categoryLabel = category
    ? locale === "bn"
      ? category.nameBn
      : category.name
    : undefined;

  const tierLabel =
    locale === "bn"
      ? AVAILABILITY_LABELS_BN[service.availabilityTier]
      : AVAILABILITY_LABELS[service.availabilityTier];

  const pricingTypeLabel = PRICING_MODEL_LABELS[service.pricingModel][locale];

  return (
    <div className="pb-24 lg:pb-16">
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/* Breadcrumb Navigation */}
        <Breadcrumbs
          items={[
            { label: pick("Home", "হোম"), href: "/" },
            { label: pick("Services", "সার্ভিস"), href: "/services" },
            ...(category && categoryLabel
              ? [
                  {
                    label: categoryLabel,
                    href: `/services/category/${category.slug}`,
                  },
                ]
              : []),
            { label: locale === "bn" ? service.titleBn : service.title },
          ]}
        />

        {/* Main 12-Column Editorial Detail Layout */}
        <div className="mt-7 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary Service Content (8 cols) */}
          <div className="space-y-12 lg:col-span-8">
            {/* Title + Hero Photography */}
            <header className="space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-fg-muted">
                  {category && categoryLabel ? (
                    <Link
                      href={`/services/category/${category.slug}`}
                      className="font-semibold uppercase tracking-[0.08em] text-brand-ink hover:underline"
                    >
                      {categoryLabel}
                    </Link>
                  ) : null}
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock size={13} aria-hidden={true} />
                    {formatDurationMinutes(service.durationMinutes)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{tierLabel}</span>
                </div>

                <h1 className="mt-3 font-display text-3xl font-medium leading-[1.1] text-fg-primary sm:text-4xl lg:text-[2.85rem]">
                  {locale === "bn" ? service.titleBn : service.title}
                </h1>
                <p
                  lang={locale === "bn" ? "en" : "bn"}
                  className="mt-1.5 text-base text-fg-muted"
                >
                  {locale === "bn" ? service.title : service.titleBn}
                </p>
                <p className="mt-4 max-w-[66ch] text-base leading-relaxed text-fg-secondary">
                  {service.detailedDescription}
                </p>
              </div>

              <figure>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-lg)] bg-subtle">
                  <Image
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover"
                  />
                </div>
              </figure>
            </header>

            {/* Mobile/Tablet Inline Location & Booking Panel */}
            <div className="lg:hidden">
              <AreaAvailabilityCard service={service} />
            </div>

            {/* Scope of Work: Open Hairline-Divided Columns (No Heavy Double Boxes) */}
            <section
              aria-labelledby="scope-heading"
              className="border-t border-border-subtle pt-10"
            >
              <div className="flex items-center gap-2">
                <ListChecks
                  size={20}
                  className="text-brand-ink"
                  aria-hidden={true}
                />
                <h2
                  id="scope-heading"
                  className="font-display text-2xl font-medium text-fg-primary sm:text-[1.75rem]"
                >
                  {pick("Scope of work", "কাজের পরিধি")}
                </h2>
              </div>
              <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-fg-secondary">
                {pick(
                  "Understand clearly what is included in a standard visit and what requires separate materials or approval.",
                  "একটি সাধারণ ভিজিটে কী কী কাজ অন্তর্ভুক্ত থাকে এবং কোন কাজের জন্য আলাদা উপকরণ বা সম্মতি প্রয়োজন তা আগেই দেখে নিন।",
                )}
              </p>

              <div className="mt-7 grid grid-cols-1 gap-8 md:grid-cols-2">
                <div className="rounded-[var(--radius-lg)] bg-surface p-6">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.07em] text-fg-primary">
                    {pick("What's included", "যা অন্তর্ভুক্ত")}
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-fg-secondary">
                    {service.included.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle
                          size={17}
                          weight="fill"
                          className="mt-0.5 shrink-0 text-success-solid"
                          aria-hidden={true}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[var(--radius-lg)] bg-subtle/80 p-6">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.07em] text-fg-primary">
                    {pick("What's not included", "যা অন্তর্ভুক্ত নয়")}
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-fg-secondary">
                    {service.notIncluded.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <XCircle
                          size={17}
                          className="mt-0.5 shrink-0 text-fg-muted"
                          aria-hidden={true}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Transparent Starter Pricing & Policy Guide */}
            <section
              aria-labelledby="pricing-heading"
              className="border-t border-border-subtle pt-10"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-brand-ink">
                    {pricingTypeLabel}
                  </p>
                  <h2
                    id="pricing-heading"
                    className="mt-1 font-display text-2xl font-medium text-fg-primary sm:text-[1.75rem]"
                  >
                    {pick(
                      "Transparent pricing & estimate guide",
                      "স্বচ্ছ নমুনা মূল্য ও নীতিমালা",
                    )}
                  </h2>
                </div>
                <span className="font-mono text-xl font-semibold tabular-nums text-fg-primary">
                  {formatServiceItemPrice(service, locale)}
                </span>
              </div>

              <dl className="mt-6 divide-y divide-border-subtle border-y border-border-subtle">
                {service.pricingExplanation.map((point) => (
                  <div
                    key={point.label}
                    className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:gap-6"
                  >
                    <dt className="text-sm font-semibold text-fg-primary sm:col-span-4">
                      {point.label}
                    </dt>
                    <dd className="text-sm leading-relaxed text-fg-secondary sm:col-span-8">
                      {point.detail}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Platform-Wide Fair Pricing Rules (Hairline Grid, Zero Fake Discounts) */}
              <div className="mt-6 grid grid-cols-1 gap-5 bg-subtle/70 p-5 sm:grid-cols-2">
                {PRICING_TRANSPARENCY_RULES.map((rule) => (
                  <div key={rule.id}>
                    <h3 className="text-xs font-semibold text-fg-primary">
                      {rule.title[locale]}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-fg-secondary">
                      {rule.detail[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Preparation Guidance */}
            <section
              aria-labelledby="prep-heading"
              className="border-t border-border-subtle pt-10"
            >
              <h2
                id="prep-heading"
                className="font-display text-2xl font-medium text-fg-primary sm:text-[1.75rem]"
              >
                {pick("Preparation guidance", "ভিজিটের আগে প্রস্তুতি")}
              </h2>
              <p className="mt-2 text-sm text-fg-secondary">
                {pick(
                  "A few quick steps beforehand help the visit run safely and smoothly.",
                  "আগে থেকে কয়েকটি ছোট প্রস্তুতি রাখলে কাজটি নিরাপদে ও দ্রুত সম্পন্ন করা সহজ হয়।",
                )}
              </p>

              <ol className="mt-5 divide-y divide-border-subtle border-y border-border-subtle">
                {service.preparationSteps.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-start gap-4 py-4 text-sm leading-relaxed text-fg-secondary"
                  >
                    <span className="pt-0.5 font-mono text-xs font-semibold text-brand-ink">
                      0{index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-5 flex items-start gap-2.5 border-l-2 border-brand bg-surface py-3 pr-4 pl-4 text-xs leading-relaxed text-fg-secondary">
                <Info
                  size={15}
                  className="mt-0.5 shrink-0 text-brand-ink"
                  aria-hidden={true}
                />
                <span>
                  {pick(
                    "Need to share gate notes, floor access, or problem photos? You can attach them in the booking flow.",
                    "বাসার গেট বা তলা সংক্রান্ত নির্দেশনা বা সমস্যার ছবি যুক্ত করতে চাইলে বুকিং ধাপে সহজেই দিতে পারবেন।",
                  )}
                </span>
              </div>
            </section>

            {/* Service-Specific FAQ */}
            {service.faqs.length > 0 ? (
              <section
                aria-labelledby="service-faq-heading"
                className="border-t border-border-subtle pt-10"
              >
                <h2
                  id="service-faq-heading"
                  className="font-display text-2xl font-medium text-fg-primary sm:text-[1.75rem]"
                >
                  {pick("Service-specific questions", "এই সার্ভিস সম্পর্কিত প্রশ্ন")}
                </h2>
                <div className="mt-5">
                  <Accordion
                    items={service.faqs}
                    defaultOpenId={service.faqs[0].id}
                  />
                </div>
              </section>
            ) : null}
          </div>

          {/* Sticky Desktop Location & Booking CTA Sidebar (4 cols) */}
          <aside
            aria-label={pick(
              "Service estimate and booking",
              "আনুমানিক খরচ ও বুকিং",
            )}
            className="hidden lg:col-span-4 lg:block"
          >
            <div className="sticky top-24">
              <AreaAvailabilityCard service={service} />
            </div>
          </aside>
        </div>

        {/* Related Services */}
        {relatedServices.length > 0 ? (
          <section
            aria-labelledby="related-heading"
            className="mt-16 border-t border-border-subtle pt-12"
          >
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h2
                  id="related-heading"
                  className="font-display text-2xl font-medium text-fg-primary sm:text-3xl"
                >
                  {pick("Related home services", "সম্পর্কিত হোম সার্ভিস")}
                </h2>
                <p className="mt-1 text-sm text-fg-secondary">
                  {pick(
                    "Other home maintenance services browsed by Sylhet households.",
                    "সিলেটের বাসাবাড়ির জন্য আরও প্রয়োজনীয় সার্ভিস।",
                  )}
                </p>
              </div>
              <Link
                href="/services"
                className="text-sm font-medium text-brand-ink hover:underline"
              >
                {pick("Browse all services", "সকল সার্ভিস দেখুন")}
              </Link>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((item) => (
                <ServiceCard key={item.id} service={item} />
              ))}
            </div>
          </section>
        ) : null}
      </div>

      {/* Mobile Sticky Bottom Booking CTA */}
      <MobileStickyBookingBar service={service} />
    </div>
  );
}
