"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle,
  Clock,
  Info,
  ListChecks,
  ShieldWarning,
  XCircle,
} from "@phosphor-icons/react";
import { Check, Layers, Wrench } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import { CATEGORY_ICONS } from "@/components/shared/CategoryCard";
import { Accordion, Breadcrumbs } from "@/components/ui";
import { CATEGORY_ACCENTS } from "@/data/landing-config";
import {
  formatServicePrice,
  PRICING_TRANSPARENCY_RULES,
} from "@/data/service-pricing";
import { cn } from "@/lib/cn";
import { formatDurationMinutes } from "@/lib/format";
import type {
  ServiceCategory,
  ServiceItem,
  ServiceVariant,
} from "@/types/domain";
import { AreaAvailabilityCard } from "./area-availability-card";
import { CustomServiceRequest } from "./custom-service-request";
import { FavouriteButton } from "./favourite-button";
import { MobileStickyBookingBar } from "./mobile-sticky-booking-bar";
import {
  RecentlyViewedServices,
  recordRecentlyViewedService,
} from "./recently-viewed";
import { ServiceCard } from "./service-card";

export interface ServiceDetailViewProps {
  service: ServiceItem;
  category?: ServiceCategory;
  relatedServices: ServiceItem[];
}

/**
 * Phase 05 Service Details Page (65/35 Desktop Layout, Mobile Sticky Bar).
 * Supports real image gallery + fallback, interactive service variants & quantity,
 * favourite persistence, recently viewed tracking, bilingual scope/FAQ, safety notices,
 * contextual related services, and persisted quote enquiry.
 */
export function ServiceDetailView({
  service,
  category,
  relatedServices,
}: ServiceDetailViewProps) {
  const { mode, locale, pick } = useLanguage();
  const [selectedVariantId, setSelectedVariantId] = React.useState<string | null>(
    service.variants?.[0]?.id ?? null,
  );
  const [quantity, setQuantity] = React.useState(1);
  const [activeImageIdx, setActiveImageIdx] = React.useState(0);
  const [imgError, setImgError] = React.useState(false);

  React.useEffect(() => {
    recordRecentlyViewedService(service.id);
  }, [service.id]);

  const gallery = React.useMemo(() => {
    if (service.galleryImages && service.galleryImages.length > 0) {
      return service.galleryImages;
    }
    return [
      {
        src: service.imageSrc,
        altEn: service.imageAlt,
        altBn: service.imageAltBn ?? service.titleBn,
      },
    ];
  }, [service]);

  const activePhoto = gallery[activeImageIdx] ?? gallery[0];
  const selectedVariant: ServiceVariant | null =
    service.variants?.find((v) => v.id === selectedVariantId) ?? null;

  const accent = CATEGORY_ACCENTS[service.category];
  const CategoryIcon = CATEGORY_ICONS[service.category] ?? Wrench;

  const categoryLabel = category
    ? locale === "bn"
      ? category.nameBn
      : category.name
    : undefined;

  const includedList =
    mode === "bn" && service.includedBn?.length
      ? service.includedBn
      : service.included;
  const notIncludedList =
    mode === "bn" && service.notIncludedBn?.length
      ? service.notIncludedBn
      : service.notIncluded;
  const prepList =
    mode === "bn" && service.preparationStepsBn?.length
      ? service.preparationStepsBn
      : service.preparationSteps;

  const isQuote =
    service.pricingModel === "quote" || service.pricingMode === "QUOTE_ONLY";

  return (
    <div className="pb-40 lg:pb-16">
      <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Breadcrumb Navigation */}
        <Breadcrumbs
          items={[
            { label: pick("Home", "হোম"), href: "/" },
            { label: pick("Services", "সেবাসমূহ"), href: "/services" },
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

        {/* Desktop 65% / 35% Split (8 cols / 4 cols) */}
        <div className="mt-7 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Primary Service Content (~65%) */}
          <div className="space-y-10 lg:col-span-8">
            <header className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-fg-muted">
                    {category && categoryLabel ? (
                      <Link
                        href={`/services/category/${category.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold"
                        style={{
                          backgroundColor: accent.softBgHex,
                          color: accent.accentHex,
                        }}
                      >
                        <CategoryIcon className="h-3 w-3" aria-hidden="true" />
                        <span>{categoryLabel}</span>
                      </Link>
                    ) : null}
                    <span className="inline-flex items-center gap-1">
                      <Clock size={13} aria-hidden={true} />
                      {formatDurationMinutes(service.durationMinutes, mode)}
                    </span>
                  </div>

                  <BilingualText
                    as="h1"
                    en={service.title}
                    bn={service.titleBn}
                    bothLayout="stacked"
                    className="nf-h1 mt-3 text-fg-primary"
                    bnClassName="mt-1.5 text-xl font-semibold text-fg-secondary sm:text-2xl"
                  />
                </div>

                <FavouriteButton
                  serviceId={service.id}
                  serviceTitle={mode === "bn" ? service.titleBn : service.title}
                  size="md"
                  showLabel={true}
                />
              </div>

              <p className="max-w-[66ch] text-base leading-relaxed text-fg-secondary">
                {mode === "bn"
                  ? (service.detailedDescriptionBn ??
                    service.summaryBn ??
                    service.detailedDescription)
                  : service.detailedDescription}
              </p>

              {/* Service Image Gallery with Honest Branded Fallback */}
              <figure className="space-y-3">
                <div
                  className="relative aspect-[16/10] max-h-[320px] w-full overflow-hidden rounded-[var(--radius-xl)] border border-border-subtle bg-subtle shadow-[var(--shadow-sm)] sm:max-h-[350px]"
                  style={imgError ? { backgroundColor: accent.softBgHex } : undefined}
                >
                  {!imgError && activePhoto?.src ? (
                    <Image
                      src={activePhoto.src}
                      alt={mode === "bn" ? activePhoto.altBn : activePhoto.altEn}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      onError={() => setImgError(true)}
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2">
                      <CategoryIcon
                        className="h-12 w-12"
                        style={{ color: accent.accentHex }}
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold text-fg-secondary">
                        {mode === "bn" ? service.titleBn : service.title}
                      </span>
                    </div>
                  )}
                </div>

                {gallery.length > 1 ? (
                  <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                    {gallery.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => {
                          setImgError(false);
                          setActiveImageIdx(idx);
                        }}
                        aria-label={`View photo ${idx + 1}`}
                        className={cn(
                          "relative h-16 w-24 shrink-0 cursor-pointer overflow-hidden rounded-[var(--radius-md)] border-2 transition-all",
                          idx === activeImageIdx
                            ? "border-brand ring-2 ring-brand/25"
                            : "border-transparent opacity-75 hover:opacity-100",
                        )}
                      >
                        <Image
                          src={img.src}
                          alt={mode === "bn" ? img.altBn : img.altEn}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                ) : null}
              </figure>
            </header>

            {/* Safety & Professional Qualification Notice (when applicable) */}
            {service.safetyNoticeEn || service.requiresQualification ? (
              <div
                role="note"
                className="flex items-start gap-3 rounded-[var(--radius-lg)] border border-amber-300/80 bg-amber-50/80 p-4 text-xs leading-relaxed text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-200"
              >
                <ShieldWarning
                  size={20}
                  className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400"
                  aria-hidden={true}
                />
                <div>
                  <p className="font-bold">
                    {pick(
                      "Professional qualification & safety notice",
                      "পেশাদার দক্ষতা ও নিরাপত্তা নির্দেশনা",
                    )}
                  </p>
                  <p className="mt-1">
                    {mode === "bn"
                      ? (service.safetyNoticeBn ??
                        "এই কাজটি উপযুক্ত দক্ষ ও যোগ্যতাসম্পন্ন টেকনিশিয়ানের মাধ্যমে করানো নিরাপদ।")
                      : (service.safetyNoticeEn ??
                        "This specialized household task is scoped strictly for appropriately qualified technicians.")}
                  </p>
                </div>
              </div>
            ) : null}

            {/* Interactive Service Variants / Available Options */}
            {service.variants && service.variants.length > 0 ? (
              <section
                aria-labelledby="variants-heading"
                className="border-t border-border-subtle pt-8"
              >
                <div className="flex items-center gap-2">
                  <Layers className="h-5 w-5 text-brand" aria-hidden="true" />
                  <BilingualText
                    as="h2"
                    en="Available Options"
                    bn="সেবার ধরন"
                    bothLayout="inline"
                    className="text-xl font-extrabold text-fg-primary"
                  />
                </div>
                <p className="mt-1.5 text-sm text-fg-secondary">
                  {pick(
                    "Choose the task option that best matches your household requirement.",
                    "আপনার বাসার প্রয়োজন অনুযায়ী উপযুক্ত ধরনটি নির্বাচন করুন।",
                  )}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {service.variants.map((variant) => {
                    const isSelected = variant.id === selectedVariantId;
                    const vPrice =
                      variant.pricingMode === "QUOTE_ONLY" ||
                      variant.priceBDT === null
                        ? pick("Request Quote", "কোটেশন অনুরোধ")
                        : formatServicePrice(
                            variant.priceBDT,
                            variant.maxPriceBDT ?? variant.priceBDT,
                            service.pricingModel,
                            locale,
                          );
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={cn(
                          "flex cursor-pointer flex-col justify-between rounded-[var(--radius-lg)] border p-4 text-left transition-all",
                          isSelected
                            ? "border-brand bg-brand-wash/50 ring-2 ring-brand/25"
                            : "border-border-subtle bg-surface hover:border-brand-border",
                        )}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <BilingualText
                            as="span"
                            en={variant.name}
                            bn={variant.nameBn}
                            bothLayout="stacked"
                            className="text-sm font-bold text-fg-primary"
                            bnClassName="mt-0.5 text-xs font-medium text-fg-secondary"
                          />
                          {isSelected ? (
                            <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-button text-on-brand">
                              <Check className="h-3 w-3" aria-hidden="true" />
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-fg-secondary">
                          {mode === "bn"
                            ? variant.descriptionBn
                            : variant.description}
                        </p>
                        <div className="mt-3 flex items-center justify-between gap-2 border-t border-border-subtle/70 pt-2.5 text-xs">
                          <span className="font-mono font-bold text-fg-primary">
                            {vPrice}
                          </span>
                          {variant.durationMinutes ? (
                            <span className="text-fg-muted">
                              {formatDurationMinutes(variant.durationMinutes, mode)}
                            </span>
                          ) : null}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            ) : null}

            {/* Mobile/Tablet Inline Booking Summary */}
            <div className="lg:hidden">
              <AreaAvailabilityCard
                service={service}
                selectedVariant={selectedVariant}
                quantity={quantity}
                onQuantityChange={setQuantity}
              />
            </div>

            {/* Scope of Work: What's Included / What's Not Included */}
            <section
              aria-labelledby="scope-heading"
              className="border-t border-border-subtle pt-8"
            >
              <div className="flex items-center gap-2">
                <ListChecks
                  size={20}
                  className="text-brand-ink"
                  aria-hidden={true}
                />
                <BilingualText
                  as="h2"
                  en="Service Overview & Scope"
                  bn="সেবার বিবরণ ও কাজের পরিধি"
                  bothLayout="inline"
                  className="text-xl font-extrabold text-fg-primary"
                />
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-5">
                  <BilingualText
                    as="h3"
                    en="What's Included"
                    bn="সেবার অন্তর্ভুক্ত কাজ"
                    bothLayout="inline"
                    className="text-xs font-bold uppercase tracking-[0.07em] text-fg-primary"
                  />
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-fg-secondary">
                    {includedList.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle
                          size={17}
                          weight="fill"
                          className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                          aria-hidden={true}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[var(--radius-lg)] border border-border-subtle bg-subtle/60 p-5">
                  <BilingualText
                    as="h3"
                    en="What's Not Included"
                    bn="সেবার বাইরে যা থাকবে"
                    bothLayout="inline"
                    className="text-xs font-bold uppercase tracking-[0.07em] text-fg-primary"
                  />
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-fg-secondary">
                    {notIncludedList.map((item) => (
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

            {/* Transparent Pricing Guide */}
            <section
              aria-labelledby="pricing-heading"
              className="border-t border-border-subtle pt-8"
            >
              <BilingualText
                as="h2"
                en="Transparent Pricing & Policy"
                bn="স্বচ্ছ মূল্য ও নীতিমালা"
                bothLayout="inline"
                className="text-xl font-extrabold text-fg-primary"
              />
              <dl className="mt-4 divide-y divide-border-subtle border-y border-border-subtle">
                {service.pricingExplanation.map((point) => (
                  <div
                    key={point.label}
                    className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:gap-6"
                  >
                    <dt className="text-sm font-semibold text-fg-primary sm:col-span-4">
                      {mode === "bn" ? (point.labelBn ?? point.label) : point.label}
                    </dt>
                    <dd className="text-sm leading-relaxed text-fg-secondary sm:col-span-8">
                      {mode === "bn" ? (point.detailBn ?? point.detail) : point.detail}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 grid grid-cols-1 gap-4 rounded-[var(--radius-lg)] bg-subtle/70 p-5 sm:grid-cols-2">
                {PRICING_TRANSPARENCY_RULES.map((rule) => (
                  <div key={rule.id}>
                    <h3 className="text-xs font-bold text-fg-primary">
                      {rule.title[locale]}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-fg-secondary">
                      {rule.detail[locale]}
                    </p>
                  </div>
                ))}
              </div>

              {service.priceSource ? (
                <p className="mt-3 text-[11.5px] leading-relaxed text-fg-muted">
                  <strong className="font-semibold text-fg-secondary">
                    {pick("Pricing basis:", "মূল্যের ভিত্তি:")}
                  </strong>{" "}
                  {mode === "bn"
                    ? (service.priceSourceBn ?? service.priceSource)
                    : service.priceSource}
                  {service.priceCheckedAt ? ` (${service.priceCheckedAt})` : ""}
                </p>
              ) : null}
            </section>

            {/* Preparation Guidance */}
            <section
              aria-labelledby="prep-heading"
              className="border-t border-border-subtle pt-8"
            >
              <BilingualText
                as="h2"
                en="Service Requirements & Preparation"
                bn="ভিজিটের আগে প্রস্তুতি"
                bothLayout="inline"
                className="text-xl font-extrabold text-fg-primary"
              />
              <ol className="mt-4 divide-y divide-border-subtle border-y border-border-subtle">
                {prepList.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-start gap-4 py-3.5 text-sm leading-relaxed text-fg-secondary"
                  >
                    <span className="pt-0.5 font-mono text-xs font-bold text-brand-ink">
                      0{index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-4 flex items-start gap-2.5 rounded-[var(--radius-md)] border-l-2 border-brand bg-surface p-3.5 text-xs text-fg-secondary">
                <Info size={15} className="mt-0.5 shrink-0 text-brand-ink" aria-hidden={true} />
                <span>
                  {pick(
                    "Genuine customer reviews will appear here once completed Sylhet service bookings are verified. NearFix never displays fabricated ratings.",
                    "সিলেটে সম্পন্ন ও যাচাইকৃত বুকিংয়ের পর প্রকৃত গ্রাহক রিভিউ এখানে প্রদর্শিত হবে। NearFix কখনো ভুয়া রেটিং দেখায় না।",
                  )}
                </span>
              </div>
            </section>

            {/* Service FAQ */}
            {service.faqs.length > 0 ? (
              <section
                aria-labelledby="service-faq-heading"
                className="border-t border-border-subtle pt-8"
              >
                <BilingualText
                  as="h2"
                  en="Frequently Asked Questions"
                  bn="সচরাচর জিজ্ঞাসা"
                  bothLayout="inline"
                  className="text-xl font-extrabold text-fg-primary"
                />
                <div className="mt-4">
                  <Accordion
                    items={service.faqs.map((f) => ({
                      id: f.id,
                      question:
                        mode === "bn" ? (f.questionBn ?? f.question) : f.question,
                      answer:
                        mode === "bn" ? (f.answerBn ?? f.answer) : f.answer,
                    }))}
                    defaultOpenId={service.faqs[0].id}
                  />
                </div>
              </section>
            ) : null}

            {/* Inline Quote / Service Enquiry Form (for Quote-Only or Custom Requests) */}
            <div id="request-quote" className="scroll-mt-24 pt-4">
              <CustomServiceRequest
                defaultCategorySlug={service.category}
                defaultServiceSlug={service.slug}
                defaultProblem={
                  isQuote
                    ? `${service.title}${selectedVariant ? ` — ${selectedVariant.name}` : ""} (Qty: ${quantity}): `
                    : ""
                }
                compact={true}
              />
            </div>
          </div>

          {/* Sticky Desktop Booking / Quote Summary (~35%) */}
          <aside
            aria-label={pick("Booking & Quote Summary", "বুকিং ও কোটেশন সারাংশ")}
            className="hidden lg:col-span-4 lg:block"
          >
            <div className="sticky top-24">
              <AreaAvailabilityCard
                service={service}
                selectedVariant={selectedVariant}
                quantity={quantity}
                onQuantityChange={setQuantity}
              />
            </div>
          </aside>
        </div>

        {/* Related Services */}
        {relatedServices.length > 0 ? (
          <section
            aria-labelledby="related-heading"
            className="mt-14 border-t border-border-subtle pt-10"
          >
            <div className="flex flex-wrap items-end justify-between gap-3">
              <BilingualText
                as="h2"
                en="Related Services"
                bn="সম্পর্কিত সেবাসমূহ"
                bothLayout="stacked"
                className="text-2xl font-extrabold text-fg-primary"
                bnClassName="mt-0.5 text-sm font-semibold text-fg-secondary"
              />
              <Link
                href="/services"
                className="text-sm font-semibold text-brand hover:underline"
              >
                {pick("Browse all services", "সকল সেবা দেখুন")}
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 items-start auto-rows-auto gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((item) => (
                <ServiceCard key={item.id} service={item} />
              ))}
            </div>
          </section>
        ) : null}

        {/* Recently Viewed */}
        <div className="mt-12">
          <RecentlyViewedServices excludeServiceId={service.id} />
        </div>
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <MobileStickyBookingBar service={service} />
    </div>
  );
}
