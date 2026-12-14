import * as React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailView } from "@/components/services/service-detail-view";
import {
  getCategoryBySlug,
  getRelatedServices,
  getServiceBySlug,
  MOCK_SAMPLE_SERVICES,
} from "@/data/mock-services";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return MOCK_SAMPLE_SERVICES.map((service) => ({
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
    title: `${service.title} — Sylhet`,
    description: service.summary,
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
