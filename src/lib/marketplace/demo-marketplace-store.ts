import crypto from "node:crypto";
import { cookies } from "next/headers";

const DEMO_MARKETPLACE_COOKIE = "nearfix_demo_mkt";
const PREFIX = "dmkt.";

export interface DemoEnquiryRecord {
  id: string;
  referenceCode: string;
  userId: string;
  userFullName: string;
  userEmail: string;
  categorySlug: string | null;
  serviceSlug: string | null;
  areaId: string;
  problemDescription: string;
  preferredNote: string | null;
  status: "OPEN" | "REVIEWED" | "QUOTED" | "CLOSED";
  adminNotes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface DemoMarketplaceState {
  /** Keyed by userId so strict account ownership is preserved even in Demo Mode */
  favouritesByUser: Record<string, string[]>;
  enquiries: DemoEnquiryRecord[];
}

function getKey(): Buffer {
  const secret =
    process.env.AUTH_SECRET?.trim() || "nearfix-demo-signing-key-v1-sylhet";
  return crypto.createHash("sha256").update(secret).digest();
}

function isSecureCookieEnv(): boolean {
  return (
    process.env.VERCEL === "1" ||
    process.env.VERCEL_ENV === "production" ||
    (process.env.NEXT_PUBLIC_APP_URL ?? "").startsWith("https://")
  );
}

function signState(payload: DemoMarketplaceState): string {
  const b64 = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", getKey()).update(b64).digest("base64url");
  return `${PREFIX}${b64}.${sig}`;
}

function verifyState(raw: string | undefined): DemoMarketplaceState {
  const empty: DemoMarketplaceState = { favouritesByUser: {}, enquiries: [] };
  if (!raw || !raw.startsWith(PREFIX)) return empty;
  const rest = raw.slice(PREFIX.length);
  const dot = rest.indexOf(".");
  if (dot <= 0) return empty;
  const b64 = rest.slice(0, dot);
  const sig = rest.slice(dot + 1);
  const expected = crypto.createHmac("sha256", getKey()).update(b64).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return empty;
  try {
    const parsed = JSON.parse(Buffer.from(b64, "base64url").toString("utf8")) as DemoMarketplaceState;
    return {
      favouritesByUser: parsed.favouritesByUser ?? {},
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
    };
  } catch {
    return empty;
  }
}

export async function readDemoMarketplaceState(): Promise<DemoMarketplaceState> {
  const cookieStore = await cookies();
  return verifyState(cookieStore.get(DEMO_MARKETPLACE_COOKIE)?.value);
}

export async function writeDemoMarketplaceState(
  state: DemoMarketplaceState,
): Promise<void> {
  const compact: DemoMarketplaceState = {
    favouritesByUser: state.favouritesByUser,
    enquiries: state.enquiries.slice(-10),
  };
  const cookieStore = await cookies();
  cookieStore.set(DEMO_MARKETPLACE_COOKIE, signState(compact), {
    httpOnly: true,
    secure: isSecureCookieEnv(),
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
}
