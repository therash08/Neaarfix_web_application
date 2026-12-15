import type { Metadata } from "next";
import * as React from "react";
import { RoleSelectionView } from "@/components/auth/role-selection-view";

export const metadata: Metadata = {
  title: "Create Account — Choose Account Type",
  description:
    "Create a NearFix Customer account or apply as a Sylhet Service Provider.",
};

export default async function RegisterRoleSelectionPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const params = await searchParams;
  return <RoleSelectionView mode="register" nextPath={params.next ?? null} />;
}
