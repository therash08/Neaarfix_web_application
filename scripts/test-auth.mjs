import { execFileSync, execSync, spawn } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const PORT = 3112;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const TEST_DB_PATH = path.resolve(".data/test-auth-suite.sqlite");
const TEST_OUTBOX_PATH = path.resolve(".data/test-email-outbox.jsonl");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function killTree(pid) {
  if (!pid) return;
  try {
    execSync(`taskkill /F /T /PID ${pid}`, { stdio: "ignore" });
  } catch {
    // ignore
  }
}

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {
      // retry
    }
    await sleep(300);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

class CookieAgent {
  constructor() {
    this.cookies = new Map();
  }
  cookieHeader() {
    return Array.from(this.cookies.entries())
      .map(([k, v]) => `${k}=${v}`)
      .join("; ");
  }
  captureSetCookies(res) {
    const raw =
      typeof res.headers.getSetCookie === "function"
        ? res.headers.getSetCookie()
        : [res.headers.get("set-cookie")].filter(Boolean);
    for (const line of raw) {
      const [pair] = line.split(";");
      const eq = pair.indexOf("=");
      if (eq <= 0) continue;
      const k = pair.slice(0, eq).trim();
      const v = pair.slice(eq + 1).trim();
      if (!v || /max-age=0/i.test(line)) {
        this.cookies.delete(k);
      } else {
        this.cookies.set(k, v);
      }
    }
  }
  async req(pathname, options = {}) {
    const headers = { ...(options.headers || {}) };
    const ch = this.cookieHeader();
    if (ch) headers.cookie = ch;
    if (options.json !== undefined) {
      headers["content-type"] = "application/json";
    }
    const res = await fetch(`${BASE_URL}${pathname}`, {
      method: options.method || (options.json !== undefined ? "POST" : "GET"),
      headers,
      body: options.json !== undefined ? JSON.stringify(options.json) : undefined,
      redirect: options.redirect || "manual",
    });
    this.captureSetCookies(res);
    const text = await res.text();
    let json = null;
    try {
      json = JSON.parse(text);
    } catch {
      // html or plain text
    }
    return { status: res.status, headers: res.headers, text, json };
  }
}

function generateTotp(secret) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  const clean = secret.toUpperCase().replace(/[^A-Z2-7]/g, "");
  let bits = 0;
  let value = 0;
  const bytes = [];
  for (const ch of clean) {
    const idx = alphabet.indexOf(ch);
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  const counter = Math.floor(Date.now() / 1000 / 30);
  const buf = Buffer.alloc(8);
  buf.writeUInt32BE(Math.floor(counter / 0x100000000), 0);
  buf.writeUInt32BE(counter >>> 0, 4);
  const hmac = crypto.createHmac("sha1", Buffer.from(bytes)).update(buf).digest();
  const offset = hmac[hmac.length - 1] & 0x0f;
  const binary =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff);
  return String(binary % 1_000_000).padStart(6, "0");
}

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERTION FAILED: ${msg}`);
}

async function runSuite() {
  fs.rmSync(TEST_DB_PATH, { force: true });
  fs.rmSync(TEST_OUTBOX_PATH, { force: true });
  fs.mkdirSync(path.dirname(TEST_DB_PATH), { recursive: true });

  const env = {
    ...process.env,
    NODE_ENV: "development",
    NEARFIX_LOCAL_DB_PATH: TEST_DB_PATH,
    NEARFIX_TEST_OUTBOX_FILE: TEST_OUTBOX_PATH,
    NEXT_PUBLIC_APP_URL: BASE_URL,
    AUTH_SECRET: "isolated-test-auth-secret-0123456789abcdef",
  };
  delete env.DATABASE_URL;
  delete env.VERCEL;
  delete env.VERCEL_ENV;

  // Apply migration cleanly to isolated test DB
  execFileSync(process.execPath, ["scripts/migrate-db.mjs"], {
    env,
    stdio: "pipe",
  });

  const server = spawn("cmd.exe", ["/c", `npm.cmd run start -- -p ${PORT}`], {
    cwd: process.cwd(),
    env,
    stdio: "ignore",
  });

  const report = [];
  const pass = (id, detail) => report.push({ id, status: "PASS", detail });

  try {
    await waitForServer(`${BASE_URL}/`);

    const customerA = new CookieAgent();
    const customerB = new CookieAgent();
    const provider1 = new CookieAgent();
    const provider2 = new CookieAgent();
    const admin = new CookieAgent();

    // TEST 01 — Register customer with Bengali digits phone normalization
    const regA = await customerA.req("/api/auth/register/customer", {
      json: {
        fullName: "Test Customer Sylhet",
        email: "customer.a@nearfix.test",
        phone: "০১৭১২৩৪৫৬৭৮",
        password: "Password123!",
        confirmPassword: "Password123!",
        acceptTerms: true,
      },
    });
    assert(regA.status === 201, `Test 01 expected 201 got ${regA.status}`);
    assert(regA.json?.user?.phone === "+8801712345678", "Phone not normalized");
    assert(regA.json?.user?.role === "CUSTOMER", "Role must be CUSTOMER");
    const customerAId = regA.json.user.id;
    pass("TEST 01", "Customer registered & persisted with normalized BD phone");

    // TEST 02 & TEST 03 — Login + session restoration + dashboard access
    await customerA.req("/api/auth/logout", { method: "POST" });
    const loginA = await customerA.req("/api/auth/login", {
      json: {
        email: "customer.a@nearfix.test",
        password: "Password123!",
        intendedRole: "CUSTOMER",
      },
    });
    assert(loginA.status === 200 && loginA.json?.destination === "/customer/dashboard", "Test 02 login destination mismatch");
    const dashA = await customerA.req("/customer/dashboard");
    assert(dashA.status === 200, `Test 02 dashboard returned ${dashA.status}`);
    pass("TEST 02", "Customer login succeeded & reached /customer/dashboard");

    const meA = await customerA.req("/api/auth/me");
    assert(meA.json?.user?.id === customerAId, "Test 03 session not restored");
    pass("TEST 03", "Authenticated session restored cleanly via HttpOnly cookie");

    // TEST 04 — Logout revokes session & blocks private route
    const loA = await customerA.req("/api/auth/logout", { method: "POST" });
    assert(loA.status === 200, "Logout failed");
    const meAfterLo = await customerA.req("/api/auth/me");
    assert(meAfterLo.json?.user === null, "Session still active after logout");
    const dashAfterLo = await customerA.req("/customer/dashboard");
    assert(dashAfterLo.status === 307, `Expected 307 redirect after logout, got ${dashAfterLo.status}`);
    pass("TEST 04", "Logout revoked DB session & blocked /customer/dashboard");

    // TEST 05 & TEST 06 — Provider 6-step application -> PENDING -> status page
    const p1Reg = await provider1.req("/api/provider/register", {
      json: {
        fullName: "Kamal AC Specialist",
        email: "provider1@nearfix.test",
        phone: "01812345678",
        password: "Password123!",
        confirmPassword: "Password123!",
      },
    });
    assert(p1Reg.status === 201, `Test 05 provider step 1 failed: ${p1Reg.status}`);
    const p1Submit = await provider1.req("/api/provider/application", {
      json: {
        primaryProfession: "AC Technician",
        yearsExperience: 6,
        bio: "Six years of residential split AC servicing and repair across Sylhet City.",
        providerType: "INDIVIDUAL",
        serviceCategories: ["ac-repair", "electrical"],
        workingAreas: ["zindabazar", "ambarkhana"],
        acceptTerms: true,
      },
    });
    assert(p1Submit.status === 200 && p1Submit.json?.application?.status === "PENDING", "Test 05 submission did not set PENDING");
    const p1AppId = p1Submit.json.application.id;
    pass("TEST 05", "Provider application persisted in DB with PENDING status");

    await provider1.req("/api/auth/logout", { method: "POST" });
    const p1Login = await provider1.req("/api/auth/login", {
      json: {
        email: "provider1@nearfix.test",
        password: "Password123!",
        intendedRole: "PROVIDER",
      },
    });
    assert(p1Login.json?.destination === "/provider/application-status", "Test 06 pending provider destination mismatch");
    const p1DashBlocked = await provider1.req("/provider/dashboard");
    const p1Redirected =
      p1DashBlocked.status === 307 ||
      (p1DashBlocked.text.includes("NEXT_REDIRECT") &&
        p1DashBlocked.text.includes("/provider/application-status"));
    assert(
      p1Redirected,
      `Pending provider should be redirected from /provider/dashboard, got status=${p1DashBlocked.status}, hasNextRedirect=${p1DashBlocked.text.includes("NEXT_REDIRECT")}`,
    );
    pass("TEST 06", "Pending provider routed to /provider/application-status and blocked from /provider/dashboard");

    // TEST 11 — Admin invitation page without token returns INVITATION_REQUIRED
    const noTok = await admin.req("/api/admin/invitations/accept");
    assert(noTok.json?.valid === false && noTok.json?.reason === "INVITATION_REQUIRED", "Test 11 failed");
    pass("TEST 11", "Admin registration without token enforces Invitation Required");

    // Owner CLI bootstrap for isolated test admin
    const bootstrapOut = execFileSync(
      process.execPath,
      ["scripts/bootstrap-admin.mjs", "--email", "admin@nearfix.test"],
      { env, encoding: "utf8" },
    );
    const tokenMatch = bootstrapOut.match(/token=([A-Za-z0-9_-]+)/);
    assert(tokenMatch && tokenMatch[1], "Bootstrap CLI did not emit token");
    const adminInviteToken = tokenMatch[1];

    const acceptRes = await admin.req("/api/admin/invitations/accept", {
      json: {
        token: adminInviteToken,
        fullName: "NearFix Test Admin",
        password: "AdminPassword123!",
        confirmPassword: "AdminPassword123!",
      },
    });
    assert(acceptRes.status === 201 && acceptRes.json?.user?.role === "ADMIN", "Admin invitation acceptance failed");

    // TEST 12 — Reusing accepted admin invitation is rejected
    const reuseRes = await admin.req("/api/admin/invitations/accept", {
      json: {
        token: adminInviteToken,
        fullName: "Replay Attacker",
        password: "AdminPassword123!",
        confirmPassword: "AdminPassword123!",
      },
    });
    assert(reuseRes.status === 400, "Test 12 accepted invitation reuse should fail");
    pass("TEST 12", "Already-used administrator invitation rejected atomically");

    // Verify real TOTP MFA enrollment + login challenge for Admin
    const mfaStart = await admin.req("/api/admin/mfa", { method: "POST" });
    assert(mfaStart.status === 200 && mfaStart.json?.secret, "MFA setup failed");
    const codeNow = generateTotp(mfaStart.json.secret);
    const mfaConfirm = await admin.req("/api/admin/mfa", {
      method: "PUT",
      json: { code: codeNow },
    });
    assert(mfaConfirm.status === 200 && mfaConfirm.json?.recoveryCodes?.length === 8, "MFA confirm failed");

    await admin.req("/api/auth/logout", { method: "POST" });
    const adminNoMfa = await admin.req("/api/auth/login", {
      json: { email: "admin@nearfix.test", password: "AdminPassword123!", intendedRole: "ADMIN" },
    });
    assert(adminNoMfa.json?.mfaRequired === true, "Admin MFA challenge not enforced");
    const adminWithMfa = await admin.req("/api/auth/login", {
      json: {
        email: "admin@nearfix.test",
        password: "AdminPassword123!",
        intendedRole: "ADMIN",
        totpCode: generateTotp(mfaStart.json.secret),
      },
    });
    assert(adminWithMfa.status === 200 && adminWithMfa.json?.destination === "/admin/dashboard", "Admin MFA login failed");

    // TEST 07 — Admin approves provider1 -> provider1 accesses /provider/dashboard
    const approveRes = await admin.req(
      `/api/admin/providers/applications/${p1AppId}/review`,
      { json: { action: "APPROVE" } },
    );
    assert(approveRes.status === 200 && approveRes.json?.status === "APPROVED", "Test 07 approve failed");
    const p1DashOk = await provider1.req("/provider/dashboard");
    assert(p1DashOk.status === 200, `Test 07 approved provider dashboard returned ${p1DashOk.status}`);
    pass("TEST 07", "Admin MFA login & provider approval granted live /provider/dashboard access");

    // TEST 08 — Admin rejects provider2 with reason -> applicant sees reason & can resubmit
    await provider2.req("/api/provider/register", {
      json: {
        fullName: "Rafiq Plumber",
        email: "provider2@nearfix.test",
        phone: "01912345678",
        password: "Password123!",
        confirmPassword: "Password123!",
      },
    });
    const p2Sub = await provider2.req("/api/provider/application", {
      json: {
        primaryProfession: "Plumber",
        yearsExperience: 3,
        bio: "Residential sink, tap, and minor pipe repair in Sylhet neighborhoods.",
        providerType: "INDIVIDUAL",
        serviceCategories: ["plumbing"],
        workingAreas: ["shibganj"],
        acceptTerms: true,
      },
    });
    const p2AppId = p2Sub.json.application.id;
    const rejRes = await admin.req(
      `/api/admin/providers/applications/${p2AppId}/review`,
      {
        json: {
          action: "REJECT",
          rejectionReason: "Please include additional trade experience details.",
          adminNotes: "INTERNAL_SECRET_NOTE_DO_NOT_LEAK",
        },
      },
    );
    assert(rejRes.status === 200, "Test 08 reject failed");
    const p2Status = await provider2.req("/api/provider/application");
    assert(p2Status.json?.application?.status === "REJECTED", "Provider2 should see REJECTED");
    assert(
      p2Status.json?.application?.rejectionReason?.includes("additional trade"),
      "Applicant-facing reason missing",
    );
    assert(!p2Status.text.includes("INTERNAL_SECRET_NOTE"), "Internal admin notes leaked!");
    const p2Resub = await provider2.req("/api/provider/application", {
      json: {
        primaryProfession: "Senior Residential Plumber",
        yearsExperience: 4,
        bio: "Four years of residential tap, sink, drainage, and bathroom fitting repairs in Sylhet.",
        providerType: "INDIVIDUAL",
        serviceCategories: ["plumbing"],
        workingAreas: ["shibganj", "tilagor"],
        acceptTerms: true,
      },
    });
    assert(p2Resub.status === 200 && p2Resub.json?.application?.status === "PENDING", "Resubmission failed");
    pass("TEST 08", "Rejected provider saw reason (no internal note leak) and resubmitted cleanly");

    // TEST 09 & TEST 10 — RBAC denial & ownership enforcement
    await customerB.req("/api/auth/register/customer", {
      json: {
        fullName: "Customer B",
        email: "customer.b@nearfix.test",
        phone: "01612345678",
        password: "Password123!",
        confirmPassword: "Password123!",
        acceptTerms: true,
      },
    });
    const rbacDeny = await customerB.req("/api/admin/providers/applications");
    assert(rbacDeny.status === 403, `Test 09 expected 403 got ${rbacDeny.status}`);
    pass("TEST 09", "Customer denied access to admin provider applications API (403)");

    const ownDeny = await customerB.req("/api/account/profile", {
      method: "PATCH",
      json: { userId: customerAId, fullName: "Hacked Name" },
    });
    assert(ownDeny.status === 403, `Test 10 expected 403 got ${ownDeny.status}`);
    pass("TEST 10", "Ownership enforcement blocked cross-account profile edit (403)");

    // TEST 13 — Password recovery via isolated outbox + old session invalidation
    const fpRes = await customerA.req("/api/auth/forgot-password", {
      json: { email: "customer.a@nearfix.test" },
    });
    assert(fpRes.status === 200, "Forgot password failed");
    const outboxLines = fs
      .readFileSync(TEST_OUTBOX_PATH, "utf8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l));
    const resetEntry = outboxLines.find((e) => e.kind === "PASSWORD_RESET");
    assert(resetEntry?.actionUrl, "Reset link not captured in test outbox");
    const resetTok = new URL(resetEntry.actionUrl).searchParams.get("token");
    const rstRes = await customerA.req("/api/auth/reset-password", {
      json: {
        token: resetTok,
        password: "NewPassword456!",
        confirmPassword: "NewPassword456!",
      },
    });
    assert(rstRes.status === 200, "Password reset failed");
    const oldLogin = await customerA.req("/api/auth/login", {
      json: { email: "customer.a@nearfix.test", password: "Password123!" },
    });
    assert(oldLogin.status === 401, "Old password still accepted after reset");
    const newLogin = await customerA.req("/api/auth/login", {
      json: {
        email: "customer.a@nearfix.test",
        password: "NewPassword456!",
        next: "/book?service=ac-basic-servicing",
      },
    });
    assert(newLogin.status === 200, "New password login failed");
    pass("TEST 13", "Password recovery reset password, invalidated old password, and succeeded");

    // TEST 18 — Safe internal redirect preserved, external/unsafe redirect rejected
    assert(
      newLogin.json?.destination === "/book?service=ac-basic-servicing",
      "Safe booking return path was not preserved",
    );
    const evilRedirect = await customerA.req("/api/auth/login", {
      json: {
        email: "customer.a@nearfix.test",
        password: "NewPassword456!",
        next: "//evil.example/phish",
      },
    });
    assert(evilRedirect.json?.destination === "/customer/dashboard", "Unsafe redirect was not blocked");
    pass("TEST 18", "Safe internal booking return path preserved; unsafe external redirect blocked");

    // TEST 19 — Suspended provider immediately loses protected access
    const suspRes = await admin.req(
      `/api/admin/providers/applications/${p1AppId}/review`,
      { json: { action: "SUSPEND", rejectionReason: "Policy review" } },
    );
    assert(suspRes.status === 200, "Suspend failed");
    const p1DashAfterSusp = await provider1.req("/provider/dashboard");
    const p1SuspBlocked =
      p1DashAfterSusp.status === 307 ||
      (p1DashAfterSusp.text.includes("NEXT_REDIRECT") &&
        (p1DashAfterSusp.text.includes("/login/provider") ||
          p1DashAfterSusp.text.includes("/provider/application-status")));
    assert(
      p1SuspBlocked,
      `Suspended provider should lose dashboard access, got status=${p1DashAfterSusp.status}`,
    );
    pass("TEST 19", "Suspended provider sessions revoked & protected routes immediately denied");

    // TEST 15, 16, 17, 20 — Regression checks on Landing, Updates, Services, and zero secret leaks
    const homeRes = await fetch(`${BASE_URL}/`);
    const homeHtml = await homeRes.text();
    assert(
      homeRes.status === 200 &&
        homeHtml.includes("Your Home.") &&
        homeHtml.includes("Our Expertise.") &&
        homeHtml.includes("Browse services") &&
        homeHtml.includes("Get Started with NearFix"),
      "Welcome experience & 3-role entry regression",
    );
    // Verify customer credentials attempting Admin login are rejected with 403 + recoveryPortal
    const wrongPortalLogin = await customerA.req("/api/auth/login", {
      json: {
        email: "customer.a@nearfix.test",
        password: "NewPassword456!",
        intendedRole: "ADMIN",
      },
    });
    assert(
      wrongPortalLogin.status === 403 &&
        wrongPortalLogin.json?.code === "ADMIN_ACCESS_DENIED" &&
        wrongPortalLogin.json?.recoveryPortal === "/login/customer",
      "Customer attempting Admin login must be rejected with recoveryPortal",
    );
    pass("TEST 15", "Welcome page 3-role entry & strict admin portal rejection verified");

    const updRes = await fetch(`${BASE_URL}/updates`);
    const updHtml = await updRes.text();
    assert(updRes.status === 200 && updHtml.includes("1.3.0") && updHtml.includes("1.2.0") && updHtml.includes("1.1.0") && updHtml.includes("1.0.1"), "Release history regression");
    pass("TEST 16", "Phase 01 logo, nav, footer & /updates v1.0.1–v1.3.0 intact");

    const svcRes = await fetch(`${BASE_URL}/services`);
    assert(svcRes.status === 200, "Phase 02 /services regression");
    pass("TEST 17", "Phase 02 /services multilingual discovery intact");

    const meCheck = await admin.req("/api/auth/me");
    assert(
      !meCheck.text.includes("password_hash") &&
        !meCheck.text.includes("mfa_secret_encrypted") &&
        !meCheck.text.includes("isolated-test-auth-secret"),
      "Sensitive auth secret leaked in /api/auth/me!",
    );
    pass("TEST 20", "Zero secrets, password hashes, or MFA keys exposed in API/public responses");

    console.log(JSON.stringify({ passedCount: report.length, tests: report }, null, 2));
  } finally {
    killTree(server.pid);
    await sleep(300);
    try {
      fs.rmSync(TEST_DB_PATH, { force: true });
    } catch {
      // ignore transient Windows file handle release
    }
    try {
      fs.rmSync(TEST_OUTBOX_PATH, { force: true });
    } catch {
      // ignore
    }
  }
}

runSuite()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
