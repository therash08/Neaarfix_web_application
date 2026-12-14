"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "@phosphor-icons/react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Tabs,
  TabsList,
  TabsTrigger,
  LinkButton,
} from "@/components/ui";
import { usePublicShell } from "@/components/layout/public-shell-context";
import {
  MOCK_SAMPLE_SERVICES,
  MOCK_SERVICE_CATEGORIES,
} from "@/data/mock-services";
import { formatBDTRange, formatDurationMinutes } from "@/lib/format";

export function FeaturedServicesSection() {
  const { openBooking, selectedAreaName } = usePublicShell();
  const [activeCategory, setActiveCategory] = React.useState<string>("all");

  const filteredServices = React.useMemo(() => {
    if (activeCategory === "all") {
      return MOCK_SAMPLE_SERVICES.filter((service) => service.featured);
    }
    return MOCK_SAMPLE_SERVICES.filter(
      (service) => service.category === activeCategory,
    );
  }, [activeCategory]);

  const categoryLabelMap = React.useMemo(() => {
    const map: Record<string, string> = {};
    for (const cat of MOCK_SERVICE_CATEGORIES) {
      map[cat.slug] = cat.name;
    }
    return map;
  }, []);

  return (
    <section
      id="featured-services"
      className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-medium leading-tight text-fg-primary sm:text-4xl">
            Featured services &amp; sample pricing
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-fg-secondary sm:text-base">
            Illustrative Sylhet labor ranges to help you plan ahead. Final cost
            is always confirmed on site after inspection.
          </p>
        </div>

        <p className="text-xs text-fg-muted">
          Showing estimates for{" "}
          <span className="font-medium text-fg-primary">
            {selectedAreaName}, Sylhet
          </span>
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="mt-8">
        <Tabs value={activeCategory} onValueChange={setActiveCategory}>
          <TabsList variant="underline" aria-label="Filter featured services">
            <TabsTrigger value="all" variant="underline">
              All services
            </TabsTrigger>
            {MOCK_SERVICE_CATEGORIES.map((category) => (
              <TabsTrigger
                key={category.slug}
                value={category.slug}
                variant="underline"
              >
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Structured 2-Column Service Ledger */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {filteredServices.map((service) => (
          <Card
            key={service.id}
            variant="interactive"
            className="flex flex-col justify-between"
          >
            <div>
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="neutral">
                    {categoryLabelMap[service.category] ?? service.category}
                  </Badge>
                  <span className="inline-flex items-center gap-1 text-xs text-fg-muted">
                    <Clock size={14} aria-hidden={true} />
                    Typical visit {formatDurationMinutes(service.durationMinutes)}
                  </span>
                </div>
                <CardTitle className="mt-2.5 text-lg">
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors duration-150 hover:text-brand-ink"
                  >
                    {service.title}
                  </Link>
                </CardTitle>
                <p lang="bn" className="text-xs text-fg-muted">
                  {service.titleBn}
                </p>
              </CardHeader>

              <CardContent>
                <CardDescription>{service.summary}</CardDescription>
                <p className="mt-3 text-xs leading-relaxed text-fg-muted">
                  {service.pricingNote}
                </p>
              </CardContent>
            </div>

            <CardFooter className="flex-wrap">
              <div>
                <span className="block text-[11px] font-medium text-fg-muted">
                  Sample estimate (BDT)
                </span>
                <span className="font-mono text-base font-medium tabular-nums text-fg-primary">
                  {formatBDTRange(
                    service.estimatedMinBDT,
                    service.estimatedMaxBDT,
                  )}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <LinkButton href={`/services/${service.slug}`} variant="ghost" size="sm">
                    Details
                  </LinkButton>
                <Button
                  variant="outline"
                  size="sm"
                  rightIcon={<ArrowRight size={14} aria-hidden={true} />}
                  onClick={() => openBooking({ serviceId: service.id })}
                >
                  Request booking
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-ink hover:underline"
        >
          <span>Browse all {MOCK_SAMPLE_SERVICES.length} services</span>
          <ArrowRight size={15} aria-hidden={true} />
        </Link>
      </div>
    </section>
  );
}
