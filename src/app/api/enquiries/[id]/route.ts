import { NextResponse } from "next/server";
import { isDemoAuthMode } from "@/lib/auth/demo-store";
import { getCurrentSession } from "@/lib/auth/session";
import { UserRole } from "@/lib/auth/types";
import { getDb } from "@/lib/db";
import { readDemoMarketplaceState } from "@/lib/marketplace/demo-marketplace-store";

interface RouteContext {
  params: Promise<{ id: string }>;
}

/**
 * Fetches a single custom service enquiry with strict ownership enforcement.
 * Unrelated accounts receive HTTP 403.
 */
export async function GET(_request: Request, { params }: RouteContext) {
  const session = await getCurrentSession();
  const user = session?.user ?? null;
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const { id } = await params;

  if (isDemoAuthMode()) {
    const state = await readDemoMarketplaceState();
    const record = state.enquiries.find((e) => e.id === id || e.referenceCode === id);
    if (!record) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }
    if (record.userId !== user.id && user.role !== UserRole.ADMIN) {
      return NextResponse.json({ error: "Forbidden." }, { status: 403 });
    }
    return NextResponse.json({ enquiry: record });
  }

  const db = await getDb();
  const row = await db.queryOne<{
    id: string;
    reference_code: string;
    user_id: string;
    category_slug: string | null;
    service_slug: string | null;
    area_id: string;
    problem_description: string;
    preferred_note: string | null;
    status: string;
    admin_notes: string | null;
    created_at: string;
    updated_at: string;
  }>(
    `SELECT * FROM custom_service_enquiries WHERE id = $1 OR reference_code = $1`,
    [id],
  );

  if (!row) {
    return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  }
  if (row.user_id !== user.id && user.role !== UserRole.ADMIN) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  return NextResponse.json({
    enquiry: {
      id: row.id,
      referenceCode: row.reference_code,
      userId: row.user_id,
      categorySlug: row.category_slug,
      serviceSlug: row.service_slug,
      areaId: row.area_id,
      problemDescription: row.problem_description,
      preferredNote: row.preferred_note,
      status: row.status,
      adminNotes: row.admin_notes,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    },
  });
}
