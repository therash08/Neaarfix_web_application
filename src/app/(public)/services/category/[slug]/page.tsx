import * as React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDiscoveryView } from "@/components/services/service-discovery-view";
import { CategoryPageHeader } from "@/components/services/services-page-headers";
import { SkeletonCard } from "@/components/ui";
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
    title: `${category.name} in Sylhet`,
    description: `${category.shortDescription} Explore ${category.name} (${category.nameBn}) services in Sylhet City on NearFix.`,
    alternates: { canonical: `/services/category/${category.slug}` },
    openGraph: {
      title: `${category.name} in Sylhet | NearFix`,
      description: category.shortDescription,
      images: category.imageSrc ? [{ url: category.imageSrc, alt: category.imageAlt }] : undefined,
    },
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
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <CategoryPageHeader category={category} />

      <div className="mt-8">
        <React.Suspense
          fallback={
            <div aria-busy="true" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </div>
          }
        >
          <ServiceDiscoveryView lockedCategory={category.slug} />
        </React.Suspense>
      </div>
    </div>
  );
}
