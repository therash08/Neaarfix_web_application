import { NextResponse } from "next/server";
import { getAuthCapabilities, getCurrentSession } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getCurrentSession();
  const capabilities = getAuthCapabilities();

  return NextResponse.json(
    {
      user: session?.user ?? null,
      capabilities,
    },
    {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    },
  );
}
