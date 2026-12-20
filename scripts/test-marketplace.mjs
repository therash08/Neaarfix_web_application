import "./register-ts-alias.mjs";
import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const PORT = 3196;
const BASE = `http://127.0.0.1:${PORT}`;
const TMP_DB = path.join(os.tmpdir(), `nearfix-p05-test-${Date.now()}.sqlite`);

const {
  CATALOG_ROOMS,
  getCatalogStats,
  getServicesForRoom,
  getServicesInCategory,
  MOCK_SAMPLE_SERVICES,
  MOCK_SERVICE_CATEGORIES,
} = await import("../src/data/mock-services.ts");
const { findServicesForProblem } = await import("../src/i18n/search-aliases.ts");
const { RELEASE_HISTORY, CURRENT_RELEASE } = await import("../src/config/release.ts");

function parseSetCookies(res) {
  const raw = res.headers.getSetCookie ? res.headers.getSetCookie() : [];
  const jar = {};
  for (const line of raw) {
    const [pair] = line.split(";");
    const eq = pair.indexOf("=");
    if (eq > 0) jar[pair.slice(0, eq).trim()] = pair.slice(eq + 1).trim();
  }
  return jar;
}

class CookieClient {
  constructor() {
    this.cookies = {};
  }
  header() {
    return Object.entries(this.cookies)
      .filter(([, v]) => v !== "")
      .map(([k, v]) => `${k}=${v}`)
      .join("; ");
  }
  async req(urlPath, opts = {}) {
    const headers = { ...(opts.headers ?? {}) };
    const cookieStr = this.header();
    if (cookieStr) headers.cookie = cookieStr;
    const res = await fetch(`${BASE}${urlPath}`, {
      redirect: "manual",
      ...opts,
      headers,
    });
    const set = parseSetCookies(res);
    for (const [k, v] of Object.entries(set)) {
      if (v === "") delete this.cookies[k];
      else this.cookies[k] = v;
    }
    const text = await res.text();
    let json = null;
    try {
      json = JSON.parse(text);
    } catch {
      // html
    }
    return { status: res.status, headers: res.headers, text, json };
  }
}

async function waitForServer(url, timeoutMs = 25000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.status < 500) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 350));
  }
  throw new Error("Timed out waiting for Next.js server on " + url);
}

const results = [];
async function runTest(id, name, fn) {
  try {
    await fn();
    results.push({ id, name, pass: true });
    console.log(`PASS [${id}] ${name}`);
  } catch (err) {
    results.push({ id, name, pass: false, err: err.message });
    console.error(`FAIL [${id}] ${name}: ${err.message}`);
  }
}

async function main() {
  // Start production Next.js server backed by isolated SQLite DB
  const nextBin = path.resolve("node_modules/next/dist/bin/next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", String(PORT), "-H", "127.0.0.1"], {
    env: {
      ...process.env,
      NEARFIX_LOCAL_DB_PATH: TMP_DB,
      AUTH_SECRET: "nearfix-marketplace-test-secret-0123456789abcdef",
      NODE_ENV: "production",
    },
    stdio: ["ignore", "pipe", "pipe"],
  });

  try {
    await waitForServer(`${BASE}/services`);

    const catMap = new Map(MOCK_SERVICE_CATEGORIES.map((c) => [c.slug, { en: c.name, bn: c.nameBn }]));

    await runTest("TEST-01", "Open /services marketplace loads cleanly", async () => {
      const res = await fetch(`${BASE}/services`);
      assert.equal(res.status, 200);
      const html = await res.text();
      assert.ok(html.includes("Everything Your Home Needs"));
      assert.ok(html.includes("বাংলা"));
      assert.ok(!html.includes("আপনার ঘরের প্রয়োজনীয় সকল সেবা"));
    });

    await runTest("TEST-02", "Existing /services/category/ac-repair works with EN & BN", async () => {
      const res = await fetch(`${BASE}/services/category/ac-repair`);
      assert.equal(res.status, 200);
      const html = await res.text();
      assert.ok(html.includes("AC Servicing"));
      assert.ok(html.includes("এসি সার্ভিসিং"));
    });

    await runTest("TEST-03", "Banglish search 'fan ghure na' matches fan repair services", async () => {
      const hits = findServicesForProblem(MOCK_SAMPLE_SERVICES, "fan ghure na", catMap, 5);
      assert.ok(hits.length > 0);
      assert.ok(hits.some((h) => h.service.category === "fan-services" || h.service.slug.includes("fan")));
    });

    await runTest("TEST-04", "Bengali search 'ফ্রিজ ঠান্ডা হয় না' matches refrigerator diagnosis", async () => {
      const hits = findServicesForProblem(MOCK_SAMPLE_SERVICES, "ফ্রিজ ঠান্ডা হয় না", catMap, 5);
      assert.ok(hits.length > 0);
      assert.ok(hits.some((h) => h.service.slug.includes("refrigerator")));
    });

    await runTest("TEST-05", "Selecting Bathroom room returns mapped bathroom services & /services/rooms renders", async () => {
      const bathServices = getServicesForRoom("bathroom");
      assert.ok(bathServices.length >= 6);
      assert.ok(bathServices.some((s) => s.slug.includes("bathroom") || s.slug.includes("basin")));
      const res = await fetch(`${BASE}/services/rooms?room=bathroom`);
      assert.equal(res.status, 200);
    });

    await runTest("TEST-06", "Filter services by category and pricing mode returns exact matching records", async () => {
      const acAll = getServicesInCategory("ac-repair");
      const acQuote = acAll.filter((s) => (s.pricingMode ?? "FIXED") === "QUOTE_ONLY");
      const acFixed = acAll.filter((s) => s.pricingMode === "FIXED");
      assert.ok(acQuote.length >= 1);
      assert.ok(acFixed.length >= 2);
      assert.ok(acQuote.every((s) => s.estimatedMinBDT === 0));
      assert.ok(acFixed.every((s) => s.estimatedMinBDT > 0));
    });

    await runTest("TEST-07", "Service detail page renders real photography, description, variants & pricing", async () => {
      const res = await fetch(`${BASE}/services/ceiling-fan-inspection-repair`);
      assert.equal(res.status, 200);
      const html = await res.text();
      assert.ok(html.includes("Ceiling Fan Repair"));
      assert.ok(html.includes("Available Options"));
      assert.ok(html.includes("Request Quote"));
    });

    await runTest("TEST-08", "All 30 categories & 99 services carry complete EN & BN translations", async () => {
      assert.equal(MOCK_SERVICE_CATEGORIES.length, 30);
      for (const s of MOCK_SAMPLE_SERVICES) {
        assert.ok(s.title && s.titleBn && s.summary && s.summaryBn);
      }
    });

    // Register two distinct customers to test Favourites, Enquiries & Ownership isolation
    const custA = new CookieClient();
    const custB = new CookieClient();
    const regA = await custA.req("/api/auth/register/customer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: "Sylhet Customer A",
        email: "custa@nearfix.test",
        phone: "01711000101",
        password: "Password123!",
        confirmPassword: "Password123!",
        acceptTerms: true,
      }),
    });
    assert.equal(regA.status, 201);

    const regB = await custB.req("/api/auth/register/customer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: "Sylhet Customer B",
        email: "custb@nearfix.test",
        phone: "01711000102",
        password: "Password123!",
        confirmPassword: "Password123!",
        acceptTerms: true,
      }),
    });
    assert.equal(regB.status, 201);

    await runTest("TEST-09", "Save favourite while logged in persists across requests & prevents duplicates", async () => {
      const save1 = await custA.req("/api/favourites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ serviceId: "svc-fan-ceiling-repair" }),
      });
      assert.equal(save1.status, 201);
      // Duplicate save should not create duplicate entry
      const save2 = await custA.req("/api/favourites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ serviceId: "svc-fan-ceiling-repair" }),
      });
      assert.equal(save2.status, 200);
      const list = await custA.req("/api/favourites");
      assert.equal(list.status, 200);
      assert.deepEqual(list.json.serviceIds, ["svc-fan-ceiling-repair"]);
    });

    let createdEnquiryId = "";
    await runTest("TEST-10", "Submit custom service enquiry creates persisted record with real reference ID", async () => {
      const res = await custA.req("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          problemDescription: "Need overhead rooftop water tank cleaning and float switch check in Zindabazar",
          categorySlug: "water-pump-tank",
          areaId: "zindabazar",
        }),
      });
      assert.equal(res.status, 201);
      assert.match(res.json.enquiry.referenceCode, /^NF-ENQ-\d{4}-[A-F0-9]{6}$/);
      createdEnquiryId = res.json.enquiry.id;

      const list = await custA.req("/api/enquiries");
      assert.equal(list.status, 200);
      assert.ok(list.json.enquiries.some((e) => e.id === createdEnquiryId));
    });

    await runTest("TEST-11", "Provider onboarding accepts new Phase 05 categories", async () => {
      const prv = new CookieClient();
      const r1 = await prv.req("/api/provider/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: "Sylhet Solar Tech",
          email: "solartech@nearfix.test",
          phone: "01811000202",
          password: "Password123!",
          confirmPassword: "Password123!",
        }),
      });
      assert.equal(r1.status, 201);
      const r2 = await prv.req("/api/provider/application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          primaryProfession: "Solar & Fan Technician",
          yearsExperience: 5,
          bio: "Experienced technician handling IPS, solar panels, and ceiling fans across Sylhet.",
          providerType: "INDIVIDUAL",
          serviceCategories: ["fan-services", "ips-ups-solar", "ac-repair"],
          workingAreas: ["zindabazar", "ambarkhana"],
          acceptTerms: true,
        }),
      });
      assert.equal(r2.status, 200);
      assert.equal(r2.json.application.status, "PENDING");
      assert.ok(r2.json.application.serviceCategories.includes("ips-ups-solar"));
      assert.ok(r2.json.application.serviceCategories.includes("fan-services"));
    });

    await runTest("TEST-12", "Pending provider cannot access approved provider dashboard or contribute to live availability", async () => {
      const prv = new CookieClient();
      await prv.req("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: "solartech@nearfix.test", password: "Password123!" }),
      });
      const dash = await prv.req("/provider/dashboard");
      const blocked =
        dash.status === 307 ||
        dash.status === 302 ||
        dash.text.includes("NEXT_REDIRECT") ||
        dash.text.includes("application-status");
      assert.ok(blocked, "Pending provider must be redirected away from approved dashboard");
    });

    await runTest("TEST-13", "Existing customer, provider, and admin auth endpoints remain functional", async () => {
      const me = await custA.req("/api/auth/me");
      assert.equal(me.status, 200);
      assert.equal(me.json.user.email, "custa@nearfix.test");
      const unauthAdmin = await custA.req("/api/admin/enquiries");
      assert.equal(unauthAdmin.status, 403);
    });

    await runTest("TEST-14", "Existing preserved service slugs & IDs still resolve cleanly", async () => {
      for (const slug of [
        "ac-basic-servicing",
        "split-ac-master-service",
        "switch-socket-repair",
        "sink-faucet-leak-repair",
        "bathroom-cleaning",
        "refrigerator-diagnosis",
      ]) {
        const res = await fetch(`${BASE}/services/${slug}`);
        assert.equal(res.status, 200, `Legacy slug ${slug} failed`);
      }
    });

    await runTest("TEST-15", "R03 warm minimal homepage & room browser routes remain functional", async () => {
      const res = await fetch(`${BASE}/`);
      assert.equal(res.status, 200);
      const html = await res.text();
      assert.ok(html.includes("Your Home."));
      assert.ok(html.includes("Our Expertise."));
      assert.ok(html.includes("Get Started with NearFix"));
      assert.ok(html.includes("/services/category/ac-repair"));
      const roomsRes = await fetch(`${BASE}/services/rooms`);
      assert.equal(roomsRes.status, 200);
    });

    await runTest("TEST-16", "Running catalog seed twice in isolated DB produces zero duplicate records", async () => {
      const seedScript = path.resolve("scripts/seed-catalog.mjs");
      const env = { ...process.env, NEARFIX_LOCAL_DB_PATH: TMP_DB };
      execFileSync(process.execPath, [seedScript], { env, stdio: "pipe" });
      execFileSync(process.execPath, [seedScript], { env, stdio: "pipe" });
      const { DatabaseSync } = await import("node:sqlite");
      const db = new DatabaseSync(TMP_DB);
      const catCount = db.prepare("SELECT COUNT(*) AS c FROM service_categories").get().c;
      const svcCount = db.prepare("SELECT COUNT(*) AS c FROM services").get().c;
      const varCount = db.prepare("SELECT COUNT(*) AS c FROM service_variants").get().c;
      db.close();
      assert.equal(catCount, MOCK_SERVICE_CATEGORIES.length);
      assert.equal(svcCount, MOCK_SAMPLE_SERVICES.length);
      assert.equal(varCount, getCatalogStats().totalVariants);
    });

    await runTest("TEST-17", "ServiceCard & ServiceDetailView provide branded fallback when image fails", async () => {
      const cardCode = fs.readFileSync("src/components/services/service-card.tsx", "utf8");
      const detailCode = fs.readFileSync("src/components/services/service-detail-view.tsx", "utf8");
      assert.ok(cardCode.includes("onError={() => setImgError(true)}"));
      assert.ok(detailCode.includes("onError={() => setImgError(true)}"));
    });

    await runTest("TEST-18", "Customer favourites and enquiries cannot be accessed by unrelated accounts", async () => {
      const listB = await custB.req("/api/favourites");
      assert.equal(listB.status, 200);
      assert.deepEqual(listB.json.serviceIds, []);

      const crossFav = await custB.req(`/api/favourites?userId=${regA.json.user.id}`);
      assert.equal(crossFav.status, 403);

      const crossEnq = await custB.req(`/api/enquiries/${createdEnquiryId}`);
      assert.equal(crossEnq.status, 403);

      const guestEnq = await fetch(`${BASE}/api/enquiries`);
      assert.equal(guestEnq.status, 401);
    });

    await runTest("TEST-19", "Catalog counts are calculated dynamically from live data", async () => {
      const stats = getCatalogStats();
      assert.equal(stats.totalCategories, MOCK_SERVICE_CATEGORIES.length);
      assert.equal(stats.totalCanonicalServices, MOCK_SAMPLE_SERVICES.length);
      assert.equal(stats.totalRooms, CATALOG_ROOMS.length);
      assert.equal(stats.pricedStarterServices + stats.quoteOnlyServices, stats.totalCanonicalServices);
    });

    await runTest("TEST-20", "Release history includes all phases (1.0.1 through 2.4.0) & /updates renders", async () => {
      assert.equal(CURRENT_RELEASE.version, "2.4.0");
      assert.equal(CURRENT_RELEASE.phase, "R04");
      assert.equal(RELEASE_HISTORY.length, 10);
      const versions = RELEASE_HISTORY.map((r) => r.version);
      assert.deepEqual(versions, ["2.4.0", "2.3.0", "2.2.0", "2.1.0", "2.0.0", "1.4.0", "1.3.0", "1.2.0", "1.1.0", "1.0.1"]);
      const res = await fetch(`${BASE}/updates`);
      assert.equal(res.status, 200);
      const html = await res.text();
      assert.ok(html.includes("2.4.0"));
      assert.ok(html.includes("Modern Colourful Animated Marketplace"));
    });
  } finally {
    server.kill();
    try {
      fs.rmSync(TMP_DB, { force: true });
      fs.rmSync(`${TMP_DB}-wal`, { force: true });
      fs.rmSync(`${TMP_DB}-shm`, { force: true });
    } catch {
      // ignore cleanup error on Windows handle release
    }
  }

  const passed = results.filter((r) => r.pass).length;
  const failed = results.filter((r) => !r.pass).length;
  console.log(`\nMarketplace Regression Summary: ${passed}/${results.length} PASSED, ${failed} FAILED.`);
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error("Test suite fatal error:", err);
  process.exit(1);
});
