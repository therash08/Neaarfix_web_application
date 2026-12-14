"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Heart, Plus } from "@phosphor-icons/react";
import { useCustomerPortal } from "@/components/dashboard/customer-portal-context";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  LinkButton,
  useToast,
} from "@/components/ui";
import {
  getCategoryBySlug,
  MOCK_SAMPLE_SERVICES,
} from "@/data/mock-services";
import { formatBDTRange, formatDurationMinutes } from "@/lib/format";

export default function CustomerFavoritesPage() {
  const { locale, pick } = useLanguage();
  const { favoriteServiceIds, toggleFavoriteService, profile } =
    useCustomerPortal();
  const { toast } = useToast();

  const favoriteServices = React.useMemo(
    () =>
      MOCK_SAMPLE_SERVICES.filter((svc) => favoriteServiceIds.includes(svc.id)),
    [favoriteServiceIds],
  );

  const suggestedServices = React.useMemo(
    () =>
      MOCK_SAMPLE_SERVICES.filter(
        (svc) => !favoriteServiceIds.includes(svc.id),
      ).slice(0, 4),
    [favoriteServiceIds],
  );

  const handleToggle = (serviceId: string, title: string, isSaved: boolean) => {
    toggleFavoriteService(serviceId);
    toast({
      title: isSaved
        ? pick("Removed from favorites", "পছন্দের তালিকা থেকে সরানো হয়েছে")
        : pick("Added to favorites", "পছন্দের তালিকায় যোগ হয়েছে"),
      description: title,
      variant: "info",
    });
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-3xl font-medium text-fg-primary">
              {pick("Saved favorites", "পছন্দের সার্ভিসসমূহ")}
            </h1>
            <Badge variant="neutral">{favoriteServices.length}</Badge>
          </div>
          <p className="mt-1 text-sm text-fg-secondary">
            {pick(
              "Keep frequently needed Sylhet home services ready for quick rebooking.",
              "সিলেটে আপনার বাসার নিয়মিত প্রয়োজনীয় সার্ভিসগুলো দ্রুত বুকিংয়ের জন্য সংরক্ষণ করুন।",
            )}
          </p>
        </div>

        <LinkButton href="/services" variant="outline" size="md">
          {pick("Browse all services", "সকল সার্ভিস দেখুন")}
        </LinkButton>
      </header>

      {favoriteServices.length === 0 ? (
        <EmptyState
          icon={<Heart size={22} aria-hidden={true} />}
          title={pick("No favorite services saved", "কোনো পছন্দের সার্ভিস সংরক্ষিত নেই")}
          description={pick(
            "Save electrical, AC, plumbing, or cleaning services from the suggestions below or the public catalog.",
            "নিচের তালিকা বা সার্ভিস পেজ থেকে আপনার প্রয়োজনীয় সার্ভিস পছন্দের তালিকায় যুক্ত করুন।",
          )}
          action={
            <LinkButton href="/services" size="sm">
              {pick("Explore Sylhet services", "সিলেটের সার্ভিস দেখুন")}
            </LinkButton>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {favoriteServices.map((service) => {
            const category = getCategoryBySlug(service.category);
            const title = locale === "bn" ? service.titleBn : service.title;
            return (
              <Card
                key={service.id}
                className="flex flex-col overflow-hidden"
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border-subtle bg-subtle"
                >
                  <Image
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-brand-ink">
                      {category
                        ? locale === "bn"
                          ? category.nameBn
                          : category.name
                        : service.category}
                    </span>
                    <button
                      type="button"
                      aria-label={pick(
                        `Remove ${service.title} from favorites`,
                        `${service.titleBn} তালিকা থেকে সরান`,
                      )}
                      onClick={() => handleToggle(service.id, title, true)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-[var(--radius-sm)] border border-border-subtle bg-subtle px-2 py-1 text-xs font-medium text-fg-secondary transition-colors hover:border-border-strong hover:text-danger-fg"
                    >
                      <Heart
                        size={13}
                        weight="fill"
                        className="text-danger-solid"
                        aria-hidden={true}
                      />
                      <span>{pick("Saved", "সংরক্ষিত")}</span>
                    </button>
                  </div>

                  <h2 className="mt-2 text-base font-semibold text-fg-primary">
                    <Link
                      href={`/services/${service.slug}`}
                      className="hover:text-brand-ink"
                    >
                      {title}
                    </Link>
                  </h2>

                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-fg-secondary">
                    {service.summary}
                  </p>

                  <div className="mt-3 flex items-center gap-2 text-xs text-fg-muted">
                    <Clock size={13} aria-hidden={true} />
                    <span>{formatDurationMinutes(service.durationMinutes)}</span>
                  </div>

                  <div className="mt-4 flex items-end justify-between gap-2 border-t border-border-subtle pt-4">
                    <div>
                      <span className="block text-[11px] text-fg-muted">
                        {pick("Sample estimate", "নমুনা খরচ")}
                      </span>
                      <span className="font-mono text-sm font-semibold tabular-nums text-fg-primary">
                        {formatBDTRange(
                          service.estimatedMinBDT,
                          service.estimatedMaxBDT,
                        )}
                      </span>
                    </div>

                    <LinkButton
                      href={`/book?service=${service.slug}&area=${profile.defaultAreaId}`}
                      size="sm"
                      rightIcon={<ArrowRight size={14} aria-hidden={true} />}
                    >
                      {pick("Book", "বুক করুন")}
                    </LinkButton>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Quick Add Suggestions */}
      {suggestedServices.length > 0 ? (
        <section
          aria-labelledby="add-fav-heading"
          className="border-t border-border-subtle pt-8"
        >
          <h2
            id="add-fav-heading"
            className="text-sm font-semibold text-fg-primary"
          >
            {pick(
              "Add other Sylhet services to your favorites",
              "আরও সার্ভিস পছন্দের তালিকায় যুক্ত করুন",
            )}
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {suggestedServices.map((svc) => {
              const title = locale === "bn" ? svc.titleBn : svc.title;
              return (
                <Card
                  key={svc.id}
                  className="flex items-center justify-between gap-3 p-4"
                >
                  <div className="min-w-0">
                    <Link
                      href={`/services/${svc.slug}`}
                      className="block truncate text-sm font-semibold text-fg-primary hover:text-brand-ink"
                    >
                      {title}
                    </Link>
                    <p className="mt-0.5 font-mono text-xs text-fg-muted">
                      {formatBDTRange(
                        svc.estimatedMinBDT,
                        svc.estimatedMaxBDT,
                      )}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    leftIcon={<Plus size={14} aria-hidden={true} />}
                    onClick={() => handleToggle(svc.id, title, false)}
                  >
                    {pick("Save", "সংরক্ষণ")}
                  </Button>
                </Card>
              );
            })}
          </div>
        </section>
      ) : null}
    </div>
  );
}
