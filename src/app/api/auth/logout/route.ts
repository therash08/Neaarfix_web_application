import { NextResponse } from "next/server";
import { assertSameOrigin } from "@/lib/auth/guards";
import {
  destroyCurrentSession,
  getClientIp,
  recordAuditLog,
} from "@/lib/auth/session";

export async function POST(request: Request) {
  const csrfErr = assertSameOrigin(request);
  if (csrfErr) return csrfErr;

  const userId = await destroyCurrentSession();
  if (userId) {
    await recordAuditLog({
      actorUserId: userId,
      targetUserId: userId,
      eventType: "LOGOUT",
      ipAddress: getClientIp(request),
    });
  }

  return NextResponse.json(
    { ok: true },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
