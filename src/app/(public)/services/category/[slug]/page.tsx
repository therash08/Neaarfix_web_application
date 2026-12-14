import * as React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDiscoveryView } from "@/components/services/service-discovery-view";
import { CategoryPageHeader } from "@/components/services/services-page-headers";
import {
  getCategoryBySlug,
  MOCK_SERVICE_CATEGORIES,
} from "@/data/mock-services";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return MOCK_SERVICE_CATEGORIES.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Category Not Found" };

  return {
    title: `${category.name} Services in Sylhet`,
    description: category.shortDescription,
  };
}

export default async function ServiceCategoryPage({
  params,
}: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <CategoryPageHeader category={category} />

      <div className="mt-8">
        <ServiceDiscoveryView lockedCategory={category.slug} />
      </div>
    </div>
  );
}
