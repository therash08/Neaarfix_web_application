import "./register-ts-alias.mjs";
import assert from "node:assert/strict";

const { MOCK_SAMPLE_SERVICES } = await import("../src/data/mock-services.ts");
const {
  applyAdminReviewProvider,
  applyAdminToggleCustomerStatus,
  applyAdminUpsertServiceOverride,
  applyCancelBooking,
  applyCreateBooking,
  applyCustomerRespondQuote,
  applyProviderAcceptJob,
  applyProviderCompleteJob,
  applyProviderDeclineJob,
  applyProviderStartJob,
  applyProviderSubmitQuote,
  applyUpsertReview,
  buildInitialDemoMarketplaceState,
  DEMO_CUSTOMER_PRIMARY_ID,
  DEMO_PROVIDER_PENDING_ID,
  DEMO_PROVIDER_PRIMARY_ID,
  getEffectiveCatalogServices,
  migratePhase2BookingsIntoState,
} = await import("../src/lib/demo-marketplace.ts");

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log(`  PASS  ${name}`);
}

console.log("=== NearFix Phase 3 Shared Marketplace Tests ===");

test("Seed dataset has 12 customers, 8 providers, >= 20 bookings, 3 pending applications", () => {
  const s = buildInitialDemoMarketplaceState();
  assert.equal(s.customers.length, 12);
  assert.equal(s.providers.length, 8);
  assert.ok(s.bookings.length >= 20, `Expected >= 20 bookings, got ${s.bookings.length}`);
  const pending = s.providers.filter((p) => p.approvalStatus === "pending");
  assert.equal(pending.length, 3);
  assert.ok(s.earnings.length > 0);
  // Every completed booking has at most 1 earning (idempotency check on seed)
  const earnIds = s.earnings.map((e) => e.bookingId);
  assert.equal(new Set(earnIds).size, earnIds.length);
});

test("Phase 2 migration adapter preserves existing bookings without loss", () => {
  const base = buildInitialDemoMarketplaceState();
  const legacy = [
    {
      id: "NF-DEMO-LEG01",
      status: "Requested",
      serviceId: "svc-ac-basic-wash",
      serviceSlug: "ac-basic-servicing",
      serviceTitleEn: "AC Basic Servicing",
      serviceTitleBn: "এসি বেসিক সার্ভিসিং",
      categorySlug: "ac-repair",
      visitMode: "standard",
      quantity: 1,
      isQuoteOnly: false,
      estimatedMinBDT: 800,
      estimatedMaxBDT: 800,
      inspectionFeeIncluded: true,
      estimatedDurationMinutes: 45,
      areaId: "zindabazar",
      areaNameEn: "Zindabazar",
      areaNameBn: "জিন্দাবাজার",
      address: "House 5 (Demo)",
      scheduledDate: "2026-12-28",
      slotId: "slot-09-11",
      slotLabelEn: "9:00 AM – 11:00 AM",
      slotLabelBn: "সকাল ৯:০০ – ১১:০০",
      contactName: "Legacy Guest",
      contactPhone: "01700000999",
      paymentLabelEn: "Pay after service — Demo only",
      paymentLabelBn: "সেবার পর পেমেন্ট — শুধুমাত্র ডেমো",
      createdAt: "2026-12-22T06:00:00.000Z",
      updatedAt: "2026-12-22T06:00:00.000Z",
    },
  ];
  const merged = migratePhase2BookingsIntoState(base, legacy);
  assert.equal(merged.bookings.length, base.bookings.length + 1);
  assert.ok(merged.bookings.some((b) => b.id === "NF-DEMO-LEG01"));
  // Re-running migration does not duplicate
  const mergedAgain = migratePhase2BookingsIntoState(merged, legacy);
  assert.equal(mergedAgain.bookings.length, merged.bookings.length);
});

test("Full Scenario A -> B -> C -> D cross-role lifecycle with idempotent earnings", () => {
  let s = buildInitialDemoMarketplaceState();
  const initialEarningsCount = s.earnings.length;

  // Scenario A: Customer creates AC booking
  const created = applyCreateBooking(s, {
    customerId: DEMO_CUSTOMER_PRIMARY_ID,
    customerName: "Rahim Ahmed",
    customerPhone: "01700000101",
    serviceId: "svc-ac-basic-wash",
    serviceSlug: "ac-basic-servicing",
    serviceTitleEn: "AC Basic Servicing",
    serviceTitleBn: "এসি বেসিক সার্ভিসিং",
    categorySlug: "ac-repair",
    visitMode: "standard",
    quantity: 2,
    isQuoteOnly: false,
    estimatedMinBDT: 1600,
    estimatedMaxBDT: 1600,
    estimatedDurationMinutes: 90,
    areaId: "zindabazar",
    areaNameEn: "Zindabazar",
    areaNameBn: "জিন্দাবাজার",
    address: "House 12 (Demo)",
    scheduledDate: "2026-12-29",
    slotId: "slot-11-13",
    slotLabelEn: "11:00 AM – 1:00 PM",
    slotLabelBn: "সকাল ১১:০০ – দুপুর ১:০০",
  });
  assert.equal(created.ok, true);
  assert.ok(created.createdId);
  const newId = created.createdId;
  s = created.state;

  // Scenario B: Provider accepts -> duplicate accept rejected
  const acc = applyProviderAcceptJob(s, newId, DEMO_PROVIDER_PRIMARY_ID);
  assert.equal(acc.ok, true);
  s = acc.state;
  const dupAcc = applyProviderAcceptJob(s, newId, DEMO_PROVIDER_PRIMARY_ID);
  assert.equal(dupAcc.ok, false);

  // Schedule conflict blocked on same date + slot
  const second = applyCreateBooking(s, {
    customerId: DEMO_CUSTOMER_PRIMARY_ID,
    customerName: "Rahim Ahmed",
    customerPhone: "01700000101",
    serviceId: "svc-elec-switch-socket",
    serviceSlug: "switch-socket-repair",
    serviceTitleEn: "Switch & Socket Repair",
    serviceTitleBn: "সুইচ ও সকেট মেরামত",
    categorySlug: "electrical",
    visitMode: "standard",
    quantity: 1,
    isQuoteOnly: false,
    estimatedMinBDT: 300,
    estimatedMaxBDT: 350,
    estimatedDurationMinutes: 30,
    areaId: "zindabazar",
    areaNameEn: "Zindabazar",
    areaNameBn: "জিন্দাবাজার",
    address: "House 12 (Demo)",
    scheduledDate: "2026-12-29",
    slotId: "slot-11-13",
    slotLabelEn: "11:00 AM – 1:00 PM",
    slotLabelBn: "সকাল ১১:০০ – দুপুর ১:০০",
  });
  s = second.state;
  const conflict = applyProviderAcceptJob(s, second.createdId, DEMO_PROVIDER_PRIMARY_ID);
  assert.equal(conflict.ok, false, "Schedule conflict must be rejected");

  // Decline keeps customer booking open (NOT cancelled)
  const dec = applyProviderDeclineJob(s, second.createdId, DEMO_PROVIDER_PRIMARY_ID);
  assert.equal(dec.ok, true);
  s = dec.state;
  assert.equal(s.bookings.find((b) => b.id === second.createdId).status, "Requested");

  // Start -> Complete -> Earnings recorded EXACTLY ONCE
  const started = applyProviderStartJob(s, newId, DEMO_PROVIDER_PRIMARY_ID);
  assert.equal(started.ok, true);
  s = started.state;

  const done = applyProviderCompleteJob(s, newId, DEMO_PROVIDER_PRIMARY_ID);
  assert.equal(done.ok, true);
  s = done.state;
  assert.equal(s.earnings.length, initialEarningsCount + 1);
  assert.equal(s.earnings[0].grossBDT, 1600);

  // Duplicate complete blocked & no duplicate earnings
  const dupDone = applyProviderCompleteJob(s, newId, DEMO_PROVIDER_PRIMARY_ID);
  assert.equal(dupDone.ok, false);
  assert.equal(s.earnings.length, initialEarningsCount + 1);

  // Cannot cancel a completed booking
  const badCancel = applyCancelBooking(s, newId, "customer", "Rahim Ahmed");
  assert.equal(badCancel.ok, false);

  // Scenario C: Customer submits review, edits review (still 1 per booking)
  const rev1 = applyUpsertReview(s, {
    bookingId: newId,
    customerId: DEMO_CUSTOMER_PRIMARY_ID,
    customerName: "Rahim Ahmed",
    rating: 5,
    comment: "Excellent service!",
  });
  assert.equal(rev1.ok, true);
  s = rev1.state;
  const revCountAfter1 = s.reviews.length;

  const rev2 = applyUpsertReview(s, {
    bookingId: newId,
    customerId: DEMO_CUSTOMER_PRIMARY_ID,
    customerName: "Rahim Ahmed",
    rating: 4,
    comment: "Updated rating",
  });
  assert.equal(rev2.ok, true);
  s = rev2.state;
  assert.equal(s.reviews.length, revCountAfter1, "Must keep strictly 1 review per booking");

  // Scenario D: Admin approves pending provider + toggles customer status
  const appr = applyAdminReviewProvider(s, DEMO_PROVIDER_PENDING_ID, "approved");
  assert.equal(appr.ok, true);
  s = appr.state;
  assert.equal(
    s.providers.find((p) => p.id === DEMO_PROVIDER_PENDING_ID).approvalStatus,
    "approved",
  );
  const susp = applyAdminToggleCustomerStatus(s, "demo-customer-002");
  assert.equal(susp.ok, true);
  s = susp.state;
  assert.equal(s.customers.find((c) => c.id === "demo-customer-002").status, "suspended");
});

test("Quote lifecycle enforces customer acceptance before starting work", () => {
  let s = buildInitialDemoMarketplaceState();
  const qRes = applyCreateBooking(s, {
    customerId: DEMO_CUSTOMER_PRIMARY_ID,
    customerName: "Rahim Ahmed",
    customerPhone: "01700000101",
    serviceId: "svc-clean-full-refresh",
    serviceSlug: "full-apartment-refresh-clean",
    serviceTitleEn: "Full Apartment Refresh Clean",
    serviceTitleBn: "সম্পূর্ণ ফ্ল্যাট ক্লিনিং",
    categorySlug: "home-cleaning",
    visitMode: "standard",
    quantity: 1,
    isQuoteOnly: true,
    estimatedMinBDT: null,
    estimatedMaxBDT: null,
    estimatedDurationMinutes: 240,
    areaId: "zindabazar",
    areaNameEn: "Zindabazar",
    areaNameBn: "জিন্দাবাজার",
    address: "House 12 (Demo)",
    scheduledDate: "2026-12-30",
    slotId: "slot-09-11",
    slotLabelEn: "9:00 AM – 11:00 AM",
    slotLabelBn: "সকাল ৯:০০ – ১১:০০",
  });
  s = qRes.state;
  const qId = qRes.createdId;

  // Cannot accept quote-only booking before quote is accepted
  assert.equal(applyProviderAcceptJob(s, qId, "demo-provider-003").ok, false);

  const submitted = applyProviderSubmitQuote(s, qId, "demo-provider-003", 3800, "Demo team quote");
  assert.equal(submitted.ok, true);
  s = submitted.state;

  const accepted = applyCustomerRespondQuote(s, qId, true, "Rahim Ahmed");
  assert.equal(accepted.ok, true);
  s = accepted.state;
  assert.equal(s.bookings.find((b) => b.id === qId).agreedPriceBDT, 3800);
  assert.equal(s.bookings.find((b) => b.id === qId).status, "Confirmed");
});

test("Admin service override overlays catalog cleanly without mutating source", () => {
  const s = buildInitialDemoMarketplaceState();
  const baseAc = MOCK_SAMPLE_SERVICES.find((x) => x.slug === "ac-basic-servicing");
  const ovRes = applyAdminUpsertServiceOverride(s, {
    serviceId: baseAc.id,
    estimatedMinBDT: 950,
    estimatedMaxBDT: 950,
    enabled: true,
  });
  assert.equal(ovRes.ok, true);
  const effective = getEffectiveCatalogServices(MOCK_SAMPLE_SERVICES, ovRes.state.serviceOverrides);
  const updatedAc = effective.find((x) => x.id === baseAc.id);
  assert.equal(updatedAc.estimatedMinBDT, 950);
  assert.equal(baseAc.estimatedMinBDT, 800, "Original catalog array must stay unmutated");
});

console.log(`\nPhase 3 tests PASSED (${passed}/${passed}).`);
