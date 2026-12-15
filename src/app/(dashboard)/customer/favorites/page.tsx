"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Heart, Loader2, Plus } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  broadcastFavouritesUpdate,
  useSavedFavourites,
} from "@/components/services/favourite-button";
import { LocalizedPrice } from "@/components/shared/localized-price";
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
import { formatDurationMinutes } from "@/lib/format";

interface CustomerEnquiry {
  id: string;
  referenceCode: string;
  problemDescription: string;
  areaId: string;
  status: string;
  createdAt: string;
}

export default function CustomerFavoritesPage() {
  const { mode, locale, pick } = useLanguage();
  const { favouriteIds, loading, user } = useSavedFavourites();
  const { toast } = useToast();
  const [busyId, setBusyId] = React.useState<string | null>(null);
  const [enquiries, setEnquiries] = React.useState<CustomerEnquiry[]>([]);

  React.useEffect(() => {
    if (!user) return;
    fetch("/api/enquiries", { credentials: "include" })
      .then(async (res) => {
        if (!res.ok) return;
        const data = (await res.json()) as { enquiries?: CustomerEnquiry[] };
        setEnquiries(data.enquiries ?? []);
      })
      .catch(() => {});
  }, [user]);

  const favoriteServices = React.useMemo(
    () => MOCK_SAMPLE_SERVICES.filter((svc) => favouriteIds.includes(svc.id)),
    [favouriteIds],
  );

  const suggestedServices = React.useMemo(
    () =>
      MOCK_SAMPLE_SERVICES.filter(
        (svc) => svc.featured && !favouriteIds.includes(svc.id),
      ).slice(0, 6),
    [favouriteIds],
  );

  const handleToggle = async (
    serviceId: string,
    title: string,
    isSaved: boolean,
  ) => {
    if (!user || busyId) return;
    setBusyId(serviceId);
    try {
      const res = await fetch(
        isSaved
          ? `/api/favourites?serviceId=${encodeURIComponent(serviceId)}`
          : "/api/favourites",
        {
          method: isSaved ? "DELETE" : "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: isSaved ? undefined : JSON.stringify({ serviceId }),
        },
      );
      if (res.ok) {
        const data = (await res.json()) as { serviceIds?: string[] };
        if (data.serviceIds) {
          broadcastFavouritesUpdate(data.serviceIds, user.id);
        }
        toast({
          title: isSaved
            ? pick("Removed from favourites", "পছন্দের তালিকা থেকে সরানো হয়েছে")
            : pick("Added to favourites", "পছন্দের তালিকায় যোগ হয়েছে"),
          description: title,
          variant: "info",
        });
      }
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-10">
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <BilingualText
              as="h1"
              en="Saved Favourites"
              bn="পছন্দের সেবাসমূহ"
              bothLayout="inline"
              className="font-display text-3xl font-bold text-fg-primary"
            />
            <Badge variant="neutral">{favoriteServices.length}</Badge>
          </div>
          <p className="mt-1 text-sm text-fg-secondary">
            {pick(
              "Your saved Sylhet home services are persisted to your account for quick access.",
              "সিলেটে আপনার বাসার নিয়মিত প্রয়োজনীয় সেবাগুলো অ্যাকাউন্টে সংরক্ষিত থাকে।",
            )}
          </p>
        </div>

        <LinkButton href="/services" variant="outline" size="md">
          {pick("Browse all services", "সকল সেবা দেখুন")}
        </LinkButton>
      </header>

      {loading ? (
        <div className="flex min-h-40 items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-brand" />
        </div>
      ) : favoriteServices.length === 0 ? (
        <EmptyState
          icon={<Heart className="h-5 w-5" aria-hidden="true" />}
          title={pick("No favourite services saved yet", "কোনো পছন্দের সেবা সংরক্ষিত নেই")}
          description={pick(
            "Save electrical, fan, AC, plumbing, cleaning, or any of the 30 category services below or from the marketplace.",
            "নিচের তালিকা বা মার্কেটপ্লেস থেকে আপনার প্রয়োজনীয় সেবা পছন্দের তালিকায় যুক্ত করুন।",
          )}
          action={
            <LinkButton href="/services" size="sm">
              {pick("Explore Sylhet Marketplace", "সিলেট মার্কেটপ্লেস দেখুন")}
            </LinkButton>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {favoriteServices.map((service) => {
            const category = getCategoryBySlug(service.category);
            const title = locale === "bn" ? service.titleBn : service.title;
            return (
              <Card key={service.id} className="flex flex-col overflow-hidden">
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
                    <span className="text-xs font-semibold text-brand-ink">
                      {category
                        ? locale === "bn"
                          ? category.nameBn
                          : category.name
                        : service.category}
                    </span>
                    <button
                      type="button"
                      disabled={busyId === service.id}
                      onClick={() => handleToggle(service.id, title, true)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-[var(--radius-sm)] border border-border-subtle bg-subtle px-2 py-1 text-xs font-semibold text-rose-600 transition-colors hover:border-rose-300"
                    >
                      <Heart className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>{pick("Saved", "সংরক্ষিত")}</span>
                    </button>
                  </div>

                  <h2 className="mt-2 text-base font-bold text-fg-primary">
                    <Link
                      href={`/services/${service.slug}`}
                      className="hover:text-brand"
                    >
                      <BilingualText
                        en={service.title}
                        bn={service.titleBn}
                        bothLayout="stacked"
                        bnClassName="mt-0.5 text-xs font-medium text-fg-secondary"
                      />
                    </Link>
                  </h2>

                  <div className="mt-2.5 flex items-center gap-1.5 text-xs text-fg-muted">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{formatDurationMinutes(service.durationMinutes, mode)}</span>
                  </div>

                  <div className="mt-4 flex items-end justify-between gap-2 border-t border-border-subtle pt-4">
                    <LocalizedPrice
                      minBDT={service.estimatedMinBDT}
                      maxBDT={service.estimatedMaxBDT}
                      pricingModel={service.pricingModel}
                    />
                    <LinkButton
                      href={`/services/${service.slug}`}
                      size="sm"
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
                    >
                      {pick("View", "দেখুন")}
                    </LinkButton>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Customer's Own Custom Service Enquiries */}
      {enquiries.length > 0 ? (
        <section className="border-t border-border-subtle pt-8">
          <BilingualText
            as="h2"
            en="My Custom Service Enquiries"
            bn="আমার কাস্টম সেবার অনুরোধসমূহ"
            bothLayout="inline"
            className="text-base font-bold text-fg-primary"
          />
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {enquiries.map((enq) => (
              <Card key={enq.id} className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-brand-ink">
                    {enq.referenceCode}
                  </span>
                  <Badge variant="neutral">{enq.status}</Badge>
                </div>
                <p className="mt-2 text-sm text-fg-primary">
                  {enq.problemDescription}
                </p>
                <p className="mt-1 text-[11px] text-fg-muted">
                  Area: {enq.areaId}, Sylhet · {new Date(enq.createdAt).toLocaleDateString()}
                </p>
              </Card>
            ))}
          </div>
        </section>
      ) : null}

      {/* Quick Add Suggestions */}
      {suggestedServices.length > 0 ? (
        <section className="border-t border-border-subtle pt-8">
          <h2 className="text-sm font-bold text-fg-primary">
            {pick(
              "Quick-save popular Sylhet services",
              "জনপ্রিয় সেবাগুলো পছন্দের তালিকায় যুক্ত করুন",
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
                      className="block truncate text-sm font-bold text-fg-primary hover:text-brand"
                    >
                      {title}
                    </Link>
                    <div className="mt-1">
                      <LocalizedPrice
                        minBDT={svc.estimatedMinBDT}
                        maxBDT={svc.estimatedMaxBDT}
                        pricingModel={svc.pricingModel}
                      />
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={busyId === svc.id}
                    leftIcon={<Plus className="h-3.5 w-3.5" aria-hidden="true" />}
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
