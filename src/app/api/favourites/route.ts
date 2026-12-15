import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getServiceById } from "@/data/mock-services";
import { isDemoAuthMode } from "@/lib/auth/demo-store";
import { getCurrentSession } from "@/lib/auth/session";
import { getDb } from "@/lib/db";
import {
  readDemoMarketplaceState,
  writeDemoMarketplaceState,
} from "@/lib/marketplace/demo-marketplace-store";

const toggleFavouriteSchema = z.object({
  serviceId: z.string().trim().min(1, "Service ID is required.").max(120),
});

export async function GET(request: Request) {
  const session = await getCurrentSession();
  const user = session?.user ?? null;
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  // Enforce strict ownership if someone tries passing another user's userId query param
  const url = new URL(request.url);
  const requestedUserId = url.searchParams.get("userId");
  if (requestedUserId && requestedUserId !== user.id) {
    return NextResponse.json(
      { error: "Access denied. You can only view your own favourites." },
      { status: 403 },
    );
  }

  if (isDemoAuthMode()) {
    const state = await readDemoMarketplaceState();
    const serviceIds = state.favouritesByUser[user.id] ?? [];
    return NextResponse.json({ serviceIds });
  }

  const db = await getDb();
  const rows = await db.query<{ service_id: string }>(
    `SELECT service_id FROM favourite_services WHERE user_id = $1 ORDER BY created_at DESC`,
    [user.id],
  );

  return NextResponse.json({
    serviceIds: rows.map((r) => r.service_id),
  });
}

export async function POST(request: Request) {
  const session = await getCurrentSession();
  const user = session?.user ?? null;
  if (!user) {
    return NextResponse.json({ error: "Please sign in to save favourite services." }, { status: 401 });
  }

  const rawBody = await request.json().catch(() => null);
  const parsed = toggleFavouriteSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid service ID." },
      { status: 400 },
    );
  }

  const { serviceId } = parsed.data;
  if (!getServiceById(serviceId)) {
    return NextResponse.json({ error: "Service not found in catalog." }, { status: 404 });
  }

  if (isDemoAuthMode()) {
    const state = await readDemoMarketplaceState();
    const current = new Set(state.favouritesByUser[user.id] ?? []);
    current.add(serviceId);
    const nextList = Array.from(current);
    state.favouritesByUser[user.id] = nextList;
    await writeDemoMarketplaceState(state);
    return NextResponse.json({ saved: true, serviceId, serviceIds: nextList }, { status: 201 });
  }

  const db = await getDb();
  const existing = await db.queryOne<{ id: string }>(
    `SELECT id FROM favourite_services WHERE user_id = $1 AND service_id = $2`,
    [user.id, serviceId],
  );
  if (!existing) {
    await db.execute(
      `INSERT INTO favourite_services (id, user_id, service_id) VALUES ($1, $2, $3)`,
      [crypto.randomUUID(), user.id, serviceId],
    );
  }

  const rows = await db.query<{ service_id: string }>(
    `SELECT service_id FROM favourite_services WHERE user_id = $1 ORDER BY created_at DESC`,
    [user.id],
  );

  return NextResponse.json(
    {
      saved: true,
      serviceId,
      serviceIds: rows.map((r) => r.service_id),
    },
    { status: existing ? 200 : 201 },
  );
}

export async function DELETE(request: Request) {
  const session = await getCurrentSession();
  const user = session?.user ?? null;
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const url = new URL(request.url);
  let serviceId = url.searchParams.get("serviceId") ?? "";
  if (!serviceId) {
    const rawBody = await request.json().catch(() => null);
    const parsed = toggleFavouriteSchema.safeParse(rawBody);
    if (parsed.success) serviceId = parsed.data.serviceId;
  }

  if (!serviceId) {
    return NextResponse.json({ error: "serviceId is required." }, { status: 400 });
  }

  if (isDemoAuthMode()) {
    const state = await readDemoMarketplaceState();
    const nextList = (state.favouritesByUser[user.id] ?? []).filter((id) => id !== serviceId);
    state.favouritesByUser[user.id] = nextList;
    await writeDemoMarketplaceState(state);
    return NextResponse.json({ saved: false, serviceId, serviceIds: nextList });
  }

  const db = await getDb();
  await db.execute(
    `DELETE FROM favourite_services WHERE user_id = $1 AND service_id = $2`,
    [user.id, serviceId],
  );

  const rows = await db.query<{ service_id: string }>(
    `SELECT service_id FROM favourite_services WHERE user_id = $1 ORDER BY created_at DESC`,
    [user.id],
  );

  return NextResponse.json({
    saved: false,
    serviceId,
    serviceIds: rows.map((r) => r.service_id),
  });
}
