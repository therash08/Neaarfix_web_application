import type { Metadata } from "next";
import * as React from "react";
import { RoleSelectionView } from "@/components/auth/role-selection-view";

export const metadata: Metadata = {
  title: "Login — Choose Account Type",
  description:
    "Sign in to NearFix as a Customer, Service Provider, or authorized Administrator.",
};

export default async function LoginRoleSelectionPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const params = await searchParams;
  return <RoleSelectionView mode="login" nextPath={params.next ?? null} />;
}
