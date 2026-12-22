import "./register-ts-alias.mjs";
import assert from "node:assert/strict";

const { MOCK_SAMPLE_SERVICES, MOCK_SERVICE_CATEGORIES } = await import(
  "../src/data/mock-services.ts"
);
const { MOCK_SERVICE_AREAS, searchSylhetAreas } = await import(
  "../src/data/mock-areas.ts"
);
const {
  calculateDemoBookingPrice,
  getSortableMaxPrice,
  getSortableMinPrice,
  isQuoteOnlyService,
  sanitizeBookingQuantity,
} = await import("../src/lib/pricing.ts");
const { searchServices, highlightSearchText } = await import(
  "../src/lib/search.ts"
);
const {
  generateDemoBookingId,
  generateUpcomingDhakaDates,
  getAvailableDhakaTimeSlots,
} = await import("../src/lib/demo-bookings.ts");

const categoryLookup = new Map(
  MOCK_SERVICE_CATEGORIES.map((c) => [c.slug, { en: c.name, bn: c.nameBn }]),
);

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log(`  PASS  ${name}`);
}

console.log("=== NearFix Phase 2 Automated Tests ===");

// 1. Catalog Integrity
test("Catalog has >= 100 unique canonical services with zero duplicates", () => {
  assert.ok(
    MOCK_SAMPLE_SERVICES.length >= 100,
    `Expected >= 100 services, got ${MOCK_SAMPLE_SERVICES.length}`,
  );
  const ids = new Set(MOCK_SAMPLE_SERVICES.map((s) => s.id));
  const slugs = new Set(MOCK_SAMPLE_SERVICES.map((s) => s.slug));
  assert.equal(ids.size, MOCK_SAMPLE_SERVICES.length, "Duplicate service IDs detected");
  assert.equal(slugs.size, MOCK_SAMPLE_SERVICES.length, "Duplicate service slugs detected");
});

// 2. Multilingual & Problem-Based Search
test("Search matches English query 'ac servicing'", () => {
  const hits = searchServices(MOCK_SAMPLE_SERVICES, "ac servicing", categoryLookup, 5);
  assert.ok(hits.length > 0);
  assert.equal(hits[0].service.category, "ac-repair");
});

test("Search matches Bangla query 'ফ্যান মেরামত'", () => {
  const hits = searchServices(MOCK_SAMPLE_SERVICES, "ফ্যান মেরামত", categoryLookup, 5);
  assert.ok(hits.length > 0);
  assert.equal(hits[0].service.category, "fan-services");
});

test("Search matches Banglish problem queries", () => {
  const queries = [
    ["fan ghure na", "fan-services"],
    ["ac thanda hoy na", "ac-repair"],
    ["basin leak", ["plumbing", "bathroom", "kitchen"]],
    ["bathroom porishkar", ["bathroom", "home-cleaning"]],
    ["telapoka", "pest-control"],
  ];
  for (const [q, expected] of queries) {
    const hits = searchServices(MOCK_SAMPLE_SERVICES, q, categoryLookup, 5);
    assert.ok(hits.length > 0, `Expected hits for '${q}'`);
    const topCat = hits[0].service.category;
    if (Array.isArray(expected)) {
      assert.ok(expected.includes(topCat), `Expected '${q}' top cat in ${expected}, got ${topCat}`);
    } else {
      assert.equal(topCat, expected, `Expected '${q}' top cat ${expected}, got ${topCat}`);
    }
  }
});

test("Search tolerates common misspellings ('electrcian', 'plumbar')", () => {
  const eHits = searchServices(MOCK_SAMPLE_SERVICES, "electrcian", categoryLookup, 5);
  assert.ok(eHits.length > 0, "Expected fuzzy hits for 'electrcian'");
  const pHits = searchServices(MOCK_SAMPLE_SERVICES, "plumbar", categoryLookup, 5);
  assert.ok(pHits.length > 0, "Expected fuzzy hits for 'plumbar'");
});

test("highlightSearchText highlights matching query token", () => {
  const segs = highlightSearchText("AC Basic Servicing", "basic");
  assert.ok(segs.some((s) => s.highlighted && s.text.toLowerCase() === "basic"));
});

// 3. Pricing & Edge Cases
test("sanitizeBookingQuantity clamps negative, zero, NaN, and Infinity safely", () => {
  assert.equal(sanitizeBookingQuantity(0), 1);
  assert.equal(sanitizeBookingQuantity(-5), 1);
  assert.equal(sanitizeBookingQuantity(Number.NaN), 1);
  assert.equal(sanitizeBookingQuantity(Number.POSITIVE_INFINITY), 1);
  assert.equal(sanitizeBookingQuantity(25), 10);
  assert.equal(sanitizeBookingQuantity(3.9), 3);
});

test("Priced service calculation scales by quantity without double-charging inspection", () => {
  const ac = MOCK_SAMPLE_SERVICES.find((s) => s.slug === "ac-basic-servicing");
  assert.ok(ac);
  const res = calculateDemoBookingPrice({ service: ac, quantity: 2 });
  assert.equal(res.isQuoteOnly, false);
  assert.equal(res.minTotalBDT, 1600);
  assert.equal(res.maxTotalBDT, 1600);
  assert.equal(res.separateInspectionFeeBDT, 0);
  assert.equal(res.inspectionFeeIncluded, true);
});

test("Inspection-only visit charges single fee once", () => {
  const ac = MOCK_SAMPLE_SERVICES.find((s) => s.slug === "ac-basic-servicing");
  const res = calculateDemoBookingPrice({ service: ac, quantity: 3, visitMode: "inspection" });
  assert.equal(res.quantity, 1);
  assert.equal(res.separateInspectionFeeBDT, 0);
  assert.ok(res.minTotalBDT && res.minTotalBDT >= 300);
});

test("Quote-only services never return ৳0 and never sort as free in price-asc", () => {
  const quoteSvc = MOCK_SAMPLE_SERVICES.find((s) => isQuoteOnlyService(s));
  assert.ok(quoteSvc, "Expected at least one quote-only service");
  const res = calculateDemoBookingPrice({ service: quoteSvc, quantity: 2 });
  assert.equal(res.isQuoteOnly, true);
  assert.equal(res.minTotalBDT, null);
  assert.equal(res.maxTotalBDT, null);

  const sortedAsc = [...MOCK_SAMPLE_SERVICES].sort(
    (a, b) => getSortableMinPrice(a) - getSortableMinPrice(b),
  );
  assert.equal(isQuoteOnlyService(sortedAsc[0]), false, "First item in price-asc must NOT be quote-only");
  assert.equal(isQuoteOnlyService(sortedAsc[sortedAsc.length - 1]), true, "Last item in price-asc must be quote-only");

  const sortedDesc = [...MOCK_SAMPLE_SERVICES].sort(
    (a, b) => getSortableMaxPrice(b) - getSortableMaxPrice(a),
  );
  assert.equal(isQuoteOnlyService(sortedDesc[0]), false, "First item in price-desc must NOT be quote-only");
});

// 4. Sylhet Locations
test("Sylhet location dataset has >= 45 areas and supports EN, BN, alt spelling & ward search", () => {
  assert.ok(MOCK_SERVICE_AREAS.length >= 45, `Expected >= 45 areas, got ${MOCK_SERVICE_AREAS.length}`);
  assert.ok(searchSylhetAreas("jindabazar").some((a) => a.id === "zindabazar"));
  assert.ok(searchSylhetAreas("জিন্দাবাজার").some((a) => a.id === "zindabazar"));
  assert.ok(searchSylhetAreas("ward 14").some((a) => a.id === "zindabazar"));
  assert.ok(searchSylhetAreas("ওয়ার্ড ১৪").some((a) => a.id === "zindabazar"));
  assert.ok(searchSylhetAreas("modina market").some((a) => a.id === "madina-market"));
});

// 5. Asia/Dhaka Date & Time Slot Filtering
test("Asia/Dhaka dates exclude past dates and disable expired slots today", () => {
  // 2026-12-22 15:30 Asia/Dhaka (= 09:30 UTC)
  const fixedNow = new Date("2026-12-22T09:30:00Z");
  const dates = generateUpcomingDhakaDates(7, fixedNow);
  assert.equal(dates.length, 7);
  assert.equal(dates[0].dateStr, "2026-12-22");
  assert.equal(dates[1].dateStr, "2026-12-23");

  const pastSlots = getAvailableDhakaTimeSlots("2026-12-21", fixedNow);
  assert.ok(pastSlots.every((s) => !s.available), "All past date slots must be unavailable");

  const todaySlots = getAvailableDhakaTimeSlots("2026-12-22", fixedNow);
  assert.equal(todaySlots.find((s) => s.id === "slot-09-11").available, false);
  assert.equal(todaySlots.find((s) => s.id === "slot-14-16").available, false);
  assert.equal(todaySlots.find((s) => s.id === "slot-18-20").available, true);

  const tomorrowSlots = getAvailableDhakaTimeSlots("2026-12-23", fixedNow);
  assert.ok(tomorrowSlots.every((s) => s.available), "All tomorrow slots must be available");
});

// 6. Demo Booking ID Format
test("generateDemoBookingId matches NF-DEMO-XXXXX and avoids collisions", () => {
  const seen = new Set();
  for (let i = 0; i < 50; i++) {
    const id = generateDemoBookingId([...seen]);
    assert.match(id, /^NF-DEMO-[A-Z0-9]{5}$/);
    assert.equal(seen.has(id), false);
    seen.add(id);
  }
});

console.log(`\nPhase 2 tests PASSED (${passed}/${passed}).`);
