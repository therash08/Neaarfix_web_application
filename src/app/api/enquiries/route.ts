import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { MOCK_SERVICE_AREAS } from "@/data/mock-areas";
import { getCategoryBySlug, getServiceBySlug } from "@/data/mock-services";
import { isDemoAuthMode } from "@/lib/auth/demo-store";
import { getCurrentSession } from "@/lib/auth/session";
import { getDb } from "@/lib/db";
import {
  readDemoMarketplaceState,
  writeDemoMarketplaceState,
  type DemoEnquiryRecord,
} from "@/lib/marketplace/demo-marketplace-store";

const VALID_AREAS = new Set<string>(MOCK_SERVICE_AREAS.map((a) => a.id));

const createEnquirySchema = z.object({
  problemDescription: z
    .string()
    .trim()
    .min(12, "Please describe the service or household problem (at least 12 characters).")
    .max(1500),
  categorySlug: z.string().trim().max(80).optional().nullable(),
  serviceSlug: z.string().trim().max(120).optional().nullable(),
  areaId: z
    .string()
    .trim()
    .refine((id) => VALID_AREAS.has(id), "Please choose a supported Sylhet area."),
  preferredNote: z.string().trim().max(400).optional().nullable(),
});

function generateEnquiryReference(): string {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `NF-ENQ-${year}-${suffix}`;
}

export async function GET(request: Request) {
  const session = await getCurrentSession();
  const user = session?.user ?? null;
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const url = new URL(request.url);
  const requestedUserId = url.searchParams.get("userId");
  if (requestedUserId && requestedUserId !== user.id) {
    return NextResponse.json(
      { error: "Access denied. You can only view your own service enquiries." },
      { status: 403 },
    );
  }

  if (isDemoAuthMode()) {
    const state = await readDemoMarketplaceState();
    const mine = state.enquiries
      .filter((e) => e.userId === user.id)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return NextResponse.json({ enquiries: mine });
  }

  const db = await getDb();
  const rows = await db.query<{
    id: string;
    reference_code: string;
    user_id: string;
    category_slug: string | null;
    service_slug: string | null;
    area_id: string;
    problem_description: string;
    preferred_note: string | null;
    status: "OPEN" | "REVIEWED" | "QUOTED" | "CLOSED";
    admin_notes: string | null;
    created_at: string;
    updated_at: string;
  }>(
    `SELECT * FROM custom_service_enquiries WHERE user_id = $1 ORDER BY created_at DESC`,
    [user.id],
  );

  return NextResponse.json({
    enquiries: rows.map((r) => ({
      id: r.id,
      referenceCode: r.reference_code,
      userId: r.user_id,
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

export async function POST(request: Request) {
  const session = await getCurrentSession();
  const user = session?.user ?? null;
  if (!user) {
    return NextResponse.json(
      { error: "Please sign in before submitting a custom service enquiry." },
      { status: 401 },
    );
  }

  const rawBody = await request.json().catch(() => null);
  const parsed = createEnquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid enquiry details." },
      { status: 400 },
    );
  }

  const { problemDescription, categorySlug, serviceSlug, areaId, preferredNote } =
    parsed.data;

  const cleanCategory =
    categorySlug && getCategoryBySlug(categorySlug) ? categorySlug : null;
  const cleanService =
    serviceSlug && getServiceBySlug(serviceSlug) ? serviceSlug : null;

  const id = crypto.randomUUID();
  const referenceCode = generateEnquiryReference();
  const now = new Date().toISOString();

  if (isDemoAuthMode()) {
    const state = await readDemoMarketplaceState();
    const record: DemoEnquiryRecord = {
      id,
      referenceCode,
      userId: user.id,
      userFullName: user.fullName,
      userEmail: user.email,
      categorySlug: cleanCategory,
      serviceSlug: cleanService,
      areaId,
      problemDescription,
      preferredNote: preferredNote || null,
      status: "OPEN",
      adminNotes: null,
      createdAt: now,
      updatedAt: now,
    };
    state.enquiries.push(record);
    await writeDemoMarketplaceState(state);
    return NextResponse.json({ enquiry: record }, { status: 201 });
  }

  const db = await getDb();
  await db.execute(
    `INSERT INTO custom_service_enquiries
      (id, reference_code, user_id, category_slug, service_slug, area_id, problem_description, preferred_note, status)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'OPEN')`,
    [
      id,
      referenceCode,
      user.id,
      cleanCategory,
      cleanService,
      areaId,
      problemDescription,
      preferredNote || null,
    ],
  );

  return NextResponse.json(
    {
      enquiry: {
        id,
        referenceCode,
        userId: user.id,
        categorySlug: cleanCategory,
        serviceSlug: cleanService,
        areaId,
        problemDescription,
        preferredNote: preferredNote || null,
        status: "OPEN",
        adminNotes: null,
        createdAt: now,
        updatedAt: now,
      },
    },
    { status: 201 },
  );
}
