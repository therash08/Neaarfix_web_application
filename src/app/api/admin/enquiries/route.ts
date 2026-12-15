import { NextResponse } from "next/server";
import { z } from "zod";
import { isDemoAuthMode } from "@/lib/auth/demo-store";
import { getCurrentSession } from "@/lib/auth/session";
import { UserRole } from "@/lib/auth/types";
import { getDb } from "@/lib/db";
import {
  readDemoMarketplaceState,
  writeDemoMarketplaceState,
} from "@/lib/marketplace/demo-marketplace-store";

const patchEnquirySchema = z.object({
  id: z.string().trim().min(1),
  status: z.enum(["OPEN", "REVIEWED", "QUOTED", "CLOSED"]),
  adminNotes: z.string().trim().max(1000).optional().nullable(),
});

export async function GET() {
  const session = await getCurrentSession();
  const user = session?.user ?? null;
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }
  if (user.role !== UserRole.ADMIN) {
    return NextResponse.json({ error: "Administrator access required." }, { status: 403 });
  }

  if (isDemoAuthMode()) {
    const state = await readDemoMarketplaceState();
    return NextResponse.json({
      enquiries: [...state.enquiries].sort((a, b) =>
        b.createdAt.localeCompare(a.createdAt),
      ),
    });
  }

  const db = await getDb();
  const rows = await db.query<{
    id: string;
    reference_code: string;
    user_id: string;
    full_name: string;
    email: string;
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
    `SELECT e.*, u.full_name, u.email
     FROM custom_service_enquiries e
     JOIN users u ON u.id = e.user_id
     ORDER BY e.created_at DESC`,
  );

  return NextResponse.json({
    enquiries: rows.map((r) => ({
      id: r.id,
      referenceCode: r.reference_code,
      userId: r.user_id,
      userFullName: r.full_name,
      userEmail: r.email,
      categorySlug: r.category_slug,
      serviceSlug: r.service_slug,
      areaId: r.area_id,
      problemDescription: r.problem_description,
      preferredNote: r.preferred_note,
      status: r.status,
      adminNotes: r.admin_notes,
      createdAt: r.created_at,
      updatedAt: r.updated_at,
    })),
  });
}

export async function PATCH(request: Request) {
  const session = await getCurrentSession();
  const user = session?.user ?? null;
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }
  if (user.role !== UserRole.ADMIN) {
    return NextResponse.json({ error: "Administrator access required." }, { status: 403 });
  }

  const rawBody = await request.json().catch(() => null);
  const parsed = patchEnquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid update payload." },
      { status: 400 },
    );
  }

  const { id, status, adminNotes } = parsed.data;

  if (isDemoAuthMode()) {
    const state = await readDemoMarketplaceState();
    const idx = state.enquiries.findIndex((e) => e.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }
    state.enquiries[idx] = {
      ...state.enquiries[idx],
      status,
      adminNotes: adminNotes ?? state.enquiries[idx].adminNotes,
      updatedAt: new Date().toISOString(),
    };
    await writeDemoMarketplaceState(state);
    return NextResponse.json({ enquiry: state.enquiries[idx] });
  }

  const db = await getDb();
  const res = await db.execute(
    `UPDATE custom_service_enquiries
     SET status = $1, admin_notes = $2, updated_at = $3
     WHERE id = $4`,
    [status, adminNotes ?? null, new Date().toISOString(), id],
  );
  if (res.rowCount === 0) {
    return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  }

  return NextResponse.json({ updated: true, id, status });
}
