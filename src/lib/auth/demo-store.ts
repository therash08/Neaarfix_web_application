import crypto from "node:crypto";
import { cookies } from "next/headers";
import {
  AccountStatus,
  ProviderApplicationStatus,
  UserRole,
  type ProviderApplicationSummary,
  type SessionUser,
} from "./types";

export const DEMO_SESSION_PREFIX = "demo.";
export const DEMO_VAULT_COOKIE = "nearfix_demo_vault";
export const SESSION_COOKIE_NAME = "nearfix_session";

/**
 * Demo Mode activates automatically ONLY when no real PostgreSQL DATABASE_URL
 * and no isolated test NEARFIX_LOCAL_DB_PATH are configured.
 * The moment DATABASE_URL is added to Vercel/env, real PostgreSQL takes over automatically.
 */
export function isDemoAuthMode(): boolean {
  return (
    !process.env.DATABASE_URL?.trim() &&
    !process.env.NEARFIX_LOCAL_DB_PATH?.trim()
  );
}

function getDemoSigningKey(): Buffer {
  const secret =
    process.env.AUTH_SECRET?.trim() || "nearfix-demo-signing-key-v1-sylhet";
  return crypto.createHash("sha256").update(secret).digest();
}

function signDemoToken(payload: unknown): string {
  const json = JSON.stringify(payload);
  const b64 = Buffer.from(json, "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getDemoSigningKey())
    .update(b64)
    .digest("base64url");
  return `${DEMO_SESSION_PREFIX}${b64}.${sig}`;
}

function verifyDemoToken<T>(token: string | undefined): T | null {
  if (!token || !token.startsWith(DEMO_SESSION_PREFIX)) return null;
  const rest = token.slice(DEMO_SESSION_PREFIX.length);
  const dot = rest.indexOf(".");
  if (dot <= 0) return null;
  const b64 = rest.slice(0, dot);
  const sig = rest.slice(dot + 1);
  const expected = crypto
    .createHmac("sha256", getDemoSigningKey())
    .update(b64)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

  try {
    return JSON.parse(Buffer.from(b64, "base64url").toString("utf8")) as T;
  } catch {
    return null;
  }
}

export function hashDemoPassword(password: string): string {
  return crypto
    .createHash("sha256")
    .update(`nearfix-demo-pw:${password}`)
    .digest("hex");
}

export interface DemoAccountRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  passwordHash: string;
  role: UserRole;
  accountStatus: AccountStatus;
  emailVerified: boolean;
  createdAt: string;
  providerApplication: ProviderApplicationSummary | null;
}

export interface DemoVaultPayload {
  accounts: DemoAccountRecord[];
  /** Tracks admin status overrides for built-in demo providers */
  overrides: Record<
    string,
    {
      status: ProviderApplicationStatus;
      accountStatus: AccountStatus;
      rejectionReason: string | null;
    }
  >;
}

const BUILTIN_DEMO_ACCOUNTS: readonly DemoAccountRecord[] = [
  {
    id: "demo-customer-001",
    fullName: "Rahim Ahmed",
    email: "customer@nearfix.test",
    phone: "+8801700000101",
    passwordHash: hashDemoPassword("Nearfix123!"),
    role: UserRole.CUSTOMER,
    accountStatus: AccountStatus.ACTIVE,
    emailVerified: true,
    createdAt: "2026-01-10T08:00:00.000Z",
    providerApplication: null,
  },
  {
    id: "demo-customer-001",
    fullName: "Rasidul Hoque Chowdhury",
    email: "customer@nearfix.demo",
    phone: "+8801610624584",
    passwordHash: hashDemoPassword("Nearfix123!"),
    role: UserRole.CUSTOMER,
    accountStatus: AccountStatus.ACTIVE,
    emailVerified: true,
    createdAt: "2026-01-10T08:00:00.000Z",
    providerApplication: null,
  },
  {
    id: "demo-provider-approved-001",
    fullName: "Karim Hossain",
    email: "provider@nearfix.test",
    phone: "+8801800000201",
    passwordHash: hashDemoPassword("Nearfix123!"),
    role: UserRole.PROVIDER,
    accountStatus: AccountStatus.ACTIVE,
    emailVerified: true,
    createdAt: "2026-01-12T08:00:00.000Z",
    providerApplication: {
      id: "demo-app-approved-001",
      referenceCode: "NF-PRV-2026-DEMO01",
      status: ProviderApplicationStatus.APPROVED,
      primaryProfession: "AC & Electrical Technician",
      yearsExperience: 6,
      bio: "Residential split AC servicing, cooling diagnosis, and switchboard repairs across Sylhet City.",
      providerType: "INDIVIDUAL",
      businessName: null,
      serviceCategories: ["ac-repair", "electrical", "fan-services"],
      workingAreas: ["zindabazar", "ambarkhana", "uposhohor", "subidbazar", "kumarpara"],
      profilePhotoUrl: null,
      certificationsSummary: "Sylhet Technical Training Center — Electrical & HVAC",
      rejectionReason: null,
      submittedAt: "2026-01-12T08:15:00.000Z",
      reviewedAt: "2026-01-13T10:00:00.000Z",
    },
  },
  {
    id: "demo-provider-approved-001",
    fullName: "Kamal Ahmed",
    email: "provider@nearfix.demo",
    phone: "+8801711223344",
    passwordHash: hashDemoPassword("Nearfix123!"),
    role: UserRole.PROVIDER,
    accountStatus: AccountStatus.ACTIVE,
    emailVerified: true,
    createdAt: "2026-01-12T08:00:00.000Z",
    providerApplication: {
      id: "demo-app-approved-001",
      referenceCode: "NF-PRV-2026-DEMO01",
      status: ProviderApplicationStatus.APPROVED,
      primaryProfession: "AC & Electrical Technician",
      yearsExperience: 6,
      bio: "Residential split AC servicing, cooling diagnosis, and switchboard repairs across Sylhet City.",
      providerType: "INDIVIDUAL",
      businessName: null,
      serviceCategories: ["ac-repair", "electrical", "fan-services"],
      workingAreas: ["zindabazar", "ambarkhana", "uposhohor"],
      profilePhotoUrl: null,
      certificationsSummary: "Sylhet Technical Training Center — Electrical & HVAC",
      rejectionReason: null,
      submittedAt: "2026-01-12T08:15:00.000Z",
      reviewedAt: "2026-01-13T10:00:00.000Z",
    },
  },
  {
    id: "demo-provider-pending-001",
    fullName: "Rafiqul Islam",
    email: "pending@nearfix.demo",
    phone: "+8801811223344",
    passwordHash: hashDemoPassword("Nearfix123!"),
    role: UserRole.PROVIDER,
    accountStatus: AccountStatus.ACTIVE,
    emailVerified: true,
    createdAt: "2026-02-01T09:00:00.000Z",
    providerApplication: {
      id: "demo-app-pending-001",
      referenceCode: "NF-PRV-2026-DEMO02",
      status: ProviderApplicationStatus.PENDING,
      primaryProfession: "Plumbing & Bathroom Specialist",
      yearsExperience: 4,
      bio: "Kitchen tap replacement, pipe leak fixes, and bathroom fittings servicing in Sylhet.",
      providerType: "INDIVIDUAL",
      businessName: null,
      serviceCategories: ["plumbing"],
      workingAreas: ["shibganj", "tilagor", "mirabazar"],
      profilePhotoUrl: null,
      certificationsSummary: null,
      rejectionReason: null,
      submittedAt: "2026-02-01T09:20:00.000Z",
      reviewedAt: null,
    },
  },
  {
    id: "demo-admin-001",
    fullName: "NearFix Administrator",
    email: "admin@nearfix.test",
    phone: "+8801700000000",
    passwordHash: hashDemoPassword("NearfixAdmin123!"),
    role: UserRole.ADMIN,
    accountStatus: AccountStatus.ACTIVE,
    emailVerified: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    providerApplication: null,
  },
  {
    id: "demo-admin-001",
    fullName: "NearFix Demo Admin",
    email: "admin@nearfix.demo",
    phone: "+8801700000000",
    passwordHash: hashDemoPassword("NearfixAdmin123!"),
    role: UserRole.ADMIN,
    accountStatus: AccountStatus.ACTIVE,
    emailVerified: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    providerApplication: null,
  },
];

function isSecureCookieEnv(): boolean {
  return (
    process.env.VERCEL === "1" ||
    process.env.VERCEL_ENV === "production" ||
    (process.env.NEXT_PUBLIC_APP_URL ?? "").startsWith("https://")
  );
}

export function demoRecordToSessionUser(record: DemoAccountRecord): SessionUser {
  return {
    id: record.id,
    fullName: record.fullName,
    email: record.email,
    phone: record.phone,
    role: record.role,
    accountStatus: record.accountStatus,
    emailVerified: record.emailVerified,
    emailVerifiedAt: record.emailVerified ? record.createdAt : null,
    avatarUrl: null,
    mfaEnabled: false,
    mfaVerifiedInSession: false,
    createdAt: record.createdAt,
    providerApplication: record.providerApplication,
  };
}

export async function readDemoVault(): Promise<DemoVaultPayload> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(DEMO_VAULT_COOKIE)?.value;
  const parsed = verifyDemoToken<DemoVaultPayload>(raw);
  if (!parsed || !Array.isArray(parsed.accounts)) {
    return { accounts: [], overrides: {} };
  }
  return {
    accounts: parsed.accounts,
    overrides: parsed.overrides ?? {},
  };
}

export async function writeDemoVault(vault: DemoVaultPayload): Promise<void> {
  // Keep cookie compact (max 4 custom demo accounts, no large base64 photos in cookie)
  const trimmed: DemoVaultPayload = {
    accounts: vault.accounts.slice(-4).map((acc) => ({
      ...acc,
      providerApplication: acc.providerApplication
        ? { ...acc.providerApplication, profilePhotoUrl: null }
        : null,
    })),
    overrides: vault.overrides,
  };

  const token = signDemoToken(trimmed);
  const cookieStore = await cookies();
  cookieStore.set(DEMO_VAULT_COOKIE, token, {
    httpOnly: true,
    secure: isSecureCookieEnv(),
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
}

export async function getAllDemoAccounts(): Promise<DemoAccountRecord[]> {
  const vault = await readDemoVault();
  const builtins = BUILTIN_DEMO_ACCOUNTS.map((acc) => {
    const appId = acc.providerApplication?.id;
    const ov = appId ? vault.overrides[appId] : undefined;
    if (!ov || !acc.providerApplication) return acc;
    return {
      ...acc,
      accountStatus: ov.accountStatus,
      providerApplication: {
        ...acc.providerApplication,
        status: ov.status,
        rejectionReason: ov.rejectionReason,
      },
    };
  });

  // Custom accounts override built-ins with same email if user updated profile/password
  const byEmail = new Map<string, DemoAccountRecord>();
  for (const b of builtins) byEmail.set(b.email, b);
  for (const c of vault.accounts) byEmail.set(c.email, c);
  return Array.from(byEmail.values());
}

export async function setDemoSessionUser(
  user: SessionUser,
  rememberMe = false,
): Promise<void> {
  // Never store large base64 images inside the session cookie
  const compactUser: SessionUser = {
    ...user,
    avatarUrl:
      user.avatarUrl && user.avatarUrl.length < 250 ? user.avatarUrl : null,
    providerApplication: user.providerApplication
      ? { ...user.providerApplication, profilePhotoUrl: null }
      : null,
  };
  const token = signDemoToken(compactUser);
  const cookieStore = await cookies();
  const maxAge =
    user.role === UserRole.ADMIN
      ? 8 * 3600
      : rememberMe
        ? 30 * 24 * 3600
        : 24 * 3600;

  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: isSecureCookieEnv(),
    sameSite: "lax",
    path: "/",
    maxAge,
  });
}

export async function getDemoSessionUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const parsed = verifyDemoToken<SessionUser>(raw);
  if (!parsed) return null;

  // Sync with latest vault state (so admin approvals/rejections/profile edits reflect immediately)
  const all = await getAllDemoAccounts();
  const latest = all.find((a) => a.id === parsed.id || a.email === parsed.email);
  return latest ? demoRecordToSessionUser(latest) : parsed;
}

export async function clearDemoSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    secure: isSecureCookieEnv(),
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export async function upsertDemoAccount(
  account: DemoAccountRecord,
): Promise<void> {
  const vault = await readDemoVault();
  const nextAccounts = vault.accounts.filter(
    (a) => a.id !== account.id && a.email !== account.email,
  );
  nextAccounts.push(account);
  await writeDemoVault({ ...vault, accounts: nextAccounts });
}
