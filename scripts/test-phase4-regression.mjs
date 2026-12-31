import "./register-ts-alias.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const { MOCK_SAMPLE_SERVICES } = await import("../src/data/mock-services.ts");
const { searchServices } = await import("../src/lib/search.ts");
const {
  applyCancelBooking,
  applyCreateBooking,
  applyProviderAcceptJob,
  applyProviderCompleteJob,
  applyProviderStartJob,
  applyRescheduleBooking,
  applyUpsertReview,
  buildInitialDemoMarketplaceState,
  DEMO_CUSTOMER_PRIMARY_ID,
  DEMO_PROVIDER_PRIMARY_ID,
  loadDemoMarketplaceState,
} = await import("../src/lib/demo-marketplace.ts");

const root = process.cwd();
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log(`  PASS  ${name}`);
}

console.log("=== NearFix Phase 4 Regression Tests ===");

test("ServiceCard CSS module enforces normal flow and prevents clipping/stretching", () => {
  const css = read("src/components/services/service-card.module.css");
  assert.match(css, /\.serviceGrid\s*\{[^}]*align-items:\s*start/s);
  assert.match(css, /\.serviceGrid\s*\{[^}]*grid-auto-rows:\s*auto/s);
  assert.match(css, /\.serviceCard\s*\{[^}]*overflow:\s*visible/s);
  assert.match(css, /\.serviceBody\s*\{[^}]*display:\s*block/s);
  assert.doesNotMatch(css, /\.serviceBody\s*\{[^}]*opacity:\s*0/s);
  assert.doesNotMatch(css, /\.serviceCard\s*\{[^}]*overflow:\s*hidden/s);
});

test("ServiceCard TSX has no flex+line-clamp regression and exposes all data-nf-* attributes", () => {
  const tsx = read("src/components/services/service-card.tsx");
  assert.doesNotMatch(tsx, /line-clamp-2/);
  assert.doesNotMatch(tsx, /hidden flex-1/);
  for (const attr of [
    "data-nf-service-card",
    "data-nf-service-image",
    "data-nf-service-body",
    "data-nf-service-title",
    "data-nf-service-description",
    "data-nf-service-price",
    "data-nf-service-action",
  ]) {
    assert.ok(tsx.includes(attr), `Missing ${attr} in service-card.tsx`);
  }
});

test("Opt-in diagnostic panel is strictly gated by debugCards=1 and excludes secrets", () => {
  const discovery = read("src/components/services/service-discovery-view.tsx");
  assert.ok(discovery.includes('searchParams.get("debugCards") === "1"'));
  assert.ok(discovery.includes("data-nf-service-grid={viewMode}"));

  const diag = read("src/components/services/service-cards-diagnostics.tsx");
  assert.ok(diag.includes("getPublicBuildInfo"));
  assert.doesNotMatch(diag, /localStorage\.getItem/);
  assert.doesNotMatch(diag, /document\.cookie/);
  assert.doesNotMatch(diag, /localStorage\.clear/);
});

test("Connected 16-step demo workflow enforces status rules and distinct earnings", () => {
  // 1. Search AC servicing
  const acMatches = searchServices(MOCK_SAMPLE_SERVICES, "ac servicing", new Map());
  assert.ok(acMatches.length > 0);
  const acService = acMatches.find((m) => m.service.slug === "ac-basic-servicing")?.service;
  assert.ok(acService);

  // 2. Create booking
  let s = buildInitialDemoMarketplaceState();
  const baseEarnings = s.earnings.length;
  const created = applyCreateBooking(s, {
    customerId: DEMO_CUSTOMER_PRIMARY_ID,
    customerName: "Rahim Ahmed",
    customerPhone: "01700000101",
    serviceId: acService.id,
    serviceSlug: acService.slug,
    serviceTitleEn: acService.title,
    serviceTitleBn: acService.titleBn,
    categorySlug: acService.category,
    visitMode: "standard",
    quantity: 1,
    isQuoteOnly: false,
    estimatedMinBDT: acService.estimatedMinBDT,
    estimatedMaxBDT: acService.estimatedMaxBDT,
    estimatedDurationMinutes: acService.durationMinutes,
    areaId: "zindabazar",
    areaNameEn: "Zindabazar",
    areaNameBn: "জিন্দাবাজার",
    address: "House 12, Demo Lane",
    scheduledDate: "2026-12-30",
    slotId: "slot-14-16",
    slotLabelEn: "2:00 PM – 4:00 PM",
    slotLabelBn: "দুপুর ২:০০ – বিকাল ৪:০০",
  });
  assert.equal(created.ok, true);
  s = created.state;
  const id = created.createdId;

  // Cannot start before accept
  assert.equal(applyProviderStartJob(s, id, DEMO_PROVIDER_PRIMARY_ID).ok, false);

  // Reschedule before completion
  const resched = applyRescheduleBooking(
    s,
    id,
    "2026-12-31",
    "slot-14-16",
    "2:00 PM – 4:00 PM",
    "দুপুর ২:০০ – বিকাল ৪:০০",
    "Rahim Ahmed",
  );
  assert.equal(resched.ok, true);
  s = resched.state;

  // Provider accept -> start -> complete
  const acc = applyProviderAcceptJob(s, id, DEMO_PROVIDER_PRIMARY_ID);
  assert.equal(acc.ok, true);
  s = acc.state;

  const st = applyProviderStartJob(s, id, DEMO_PROVIDER_PRIMARY_ID);
  assert.equal(st.ok, true);
  s = st.state;

  const comp = applyProviderCompleteJob(s, id, DEMO_PROVIDER_PRIMARY_ID);
  assert.equal(comp.ok, true);
  s = comp.state;

  // Earnings recorded exactly once with distinct gross / provider / platform fee
  assert.equal(s.earnings.length, baseEarnings + 1);
  const earn = s.earnings[0];
  assert.equal(earn.grossBDT, 800);
  assert.ok(earn.commissionBDT >= 0 && earn.netBDT + earn.commissionBDT === earn.grossBDT);

  // Review recorded
  const rev = applyUpsertReview(s, {
    bookingId: id,
    customerId: DEMO_CUSTOMER_PRIMARY_ID,
    customerName: "Rahim Ahmed",
    rating: 5,
    comment: "Clean AC wash and prompt arrival.",
  });
  assert.equal(rev.ok, true);
  assert.ok(rev.state.reviews.some((r) => r.bookingId === id && r.rating === 5));

  // Cancel completed booking is blocked
  assert.equal(applyCancelBooking(rev.state, id, "customer", "Rahim Ahmed").ok, false);
});

test("Malformed localStorage safely falls back without crashing", () => {
  const prevWindow = globalThis.window;
  globalThis.window = {
    localStorage: {
      getItem: () => "{not-valid-json",
      setItem: () => {},
      removeItem: () => {},
    },
  };
  try {
    const recovered = loadDemoMarketplaceState();
    assert.equal(recovered.version, 3);
    assert.ok(recovered.customers.length >= 12);
    assert.ok(recovered.bookings.length >= 20);
  } finally {
    globalThis.window = prevWindow;
  }
});

test("SEO, dark mode tokens, button variant, error boundary, and clean customer copy", () => {
  const robots = read("src/app/robots.ts");
  for (const blocked of ["/admin", "/customer", "/provider", "/login", "debugCards"]) {
    assert.ok(robots.includes(blocked), `robots.ts missing disallow for ${blocked}`);
  }
  const layout = read("src/app/layout.tsx");
  assert.ok(layout.includes("metadataBase"));
  assert.ok(layout.includes("#FCFBFF"));
  assert.ok(layout.includes("#111019"));
  assert.ok(fs.existsSync(path.join(root, "src/app/global-error.tsx")));

  const globals = read("src/app/globals.css");
  assert.ok(globals.includes("--bg-canvas: #fcfbff;"));
  assert.ok(globals.includes("--brand-primary: #6c3ed6;"));
  assert.ok(globals.includes("--bg-canvas: #111019;"));
  assert.ok(globals.includes("--bg-surface: #1e1c2e;"));
  assert.ok(globals.includes("--brand-primary: #b89cff;"));

  const btn = read("src/components/ui/button.tsx");
  assert.ok(btn.includes('"success"'));

  const finder = read("src/components/services/service-problem-finder.tsx");
  assert.doesNotMatch(finder, /deterministic matching/i);

  const custPanel = read("src/components/demo/demo-customer-live-panel.tsx");
  assert.doesNotMatch(custPanel, /Phase 3 testing/i);

  const discovery = read("src/components/services/service-discovery-view.tsx");
  assert.ok(discovery.includes("সিলেট সিটি"));
});

console.log(`\nPhase 4 regression tests PASSED (${passed}/${passed}).`);
