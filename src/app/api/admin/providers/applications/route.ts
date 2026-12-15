import { NextResponse } from "next/server";
import { requireApiAuth } from "@/lib/auth/guards";
import { UserRole } from "@/lib/auth/types";
import { getDb, type DbRow } from "@/lib/db";

export const dynamic = "force-dynamic";

interface AdminProviderAppRow extends DbRow {
  id: string;
  reference_code: string;
  user_id: string;
  full_name: string;
  email: string;
  phone: string | null;
  account_status: string;
  status: string;
  primary_profession: string;
  years_experience: number;
  bio: string;
  provider_type: string;
  business_name: string | null;
  service_categories: string;
  working_areas: string;
  profile_photo_url: string | null;
  certifications_summary: string | null;
  rejection_reason: string | null;
  admin_notes: string | null;
  submitted_at: string | Date | null;
  reviewed_at: string | Date | null;
  created_at: string | Date;
}

function parseJsonArray(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

export async function GET(request: Request) {
  const auth = await requireApiAuth({ allowedRoles: [UserRole.ADMIN] });
  if (!auth.ok) return auth.response;

  const url = new URL(request.url);
  const statusFilter = url.searchParams.get("status")?.trim();

  const db = await getDb();
  const rows = statusFilter
    ? await db.query<AdminProviderAppRow>(
        `SELECT pa.*, u.full_name, u.email, u.phone, u.account_status
         FROM provider_applications pa
         INNER JOIN users u ON u.id = pa.user_id
         WHERE pa.status = $1
         ORDER BY COALESCE(pa.submitted_at, pa.created_at) DESC`,
        [statusFilter],
      )
    : await db.query<AdminProviderAppRow>(
        `SELECT pa.*, u.full_name, u.email, u.phone, u.account_status
         FROM provider_applications pa
         INNER JOIN users u ON u.id = pa.user_id
         ORDER BY COALESCE(pa.submitted_at, pa.created_at) DESC`,
      );

  const applications = rows.map((row) => ({
    id: row.id,
    referenceCode: row.reference_code,
    userId: row.user_id,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    accountStatus: row.account_status,
    status: row.status,
    primaryProfession: row.primary_profession,
    yearsExperience: Number(row.years_experience ?? 0),
    bio: row.bio,
    providerType: row.provider_type,
    businessName: row.business_name,
    serviceCategories: parseJsonArray(row.service_categories),
    workingAreas: parseJsonArray(row.working_areas),
    profilePhotoUrl: row.profile_photo_url,
    certificationsSummary: row.certifications_summary,
    rejectionReason: row.rejection_reason,
    adminNotes: row.admin_notes,
    submittedAt: row.submitted_at ? String(row.submitted_at) : null,
    reviewedAt: row.reviewed_at ? String(row.reviewed_at) : null,
    createdAt: String(row.created_at),
  }));

  return NextResponse.json(
    { applications },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
