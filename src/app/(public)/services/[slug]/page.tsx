import * as React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailView } from "@/components/services/service-detail-view";
import {
  getCategoryBySlug,
  getRelatedServices,
  getServiceBySlug,
  LEGACY_PRESERVED_SERVICES,
} from "@/data/mock-services";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = true;

/** Pre-renders core preserved services at build time while all 99 catalog slugs work dynamically */
export function generateStaticParams() {
  return LEGACY_PRESERVED_SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} in Sylhet`,
    description: `${service.summary} (${service.titleBn})`,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} in Sylhet | NearFix`,
      description: service.summary,
      images: service.imageSrc
        ? [{ url: service.imageSrc, alt: service.imageAlt }]
        : undefined,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const category = getCategoryBySlug(service.category);
  const relatedServices = getRelatedServices(service, 3);

  return (
    <ServiceDetailView
      service={service}
      category={category}
      relatedServices={relatedServices}
    />
  );
}
