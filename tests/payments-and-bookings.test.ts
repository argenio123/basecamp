// Bookings and test payments: capacity and holds, the cancellation cut-off, and test (sandbox) payments never
// confirming a booking, entitling a member to classes or counting as a founding member.
import { afterEach, describe, expect, it } from "vitest";
import { booking, content, payment } from "./factories";
import { classEntitlement } from "@/lib/bookings/service";
import { createHold, getBooking } from "@/lib/bookings/store";
import { canMemberCancel, effectiveStatus } from "@/lib/bookings/types";
import { markPaid, membershipStatus } from "@/lib/payments/service";
import { paymentsLive } from "@/lib/payments/status";
import { addPayment } from "@/lib/payments/store";

afterEach(() => { delete process.env.BOOKING_TEST_PAYMENTS; });

describe("bookings", () => {
  it("fills a session up to its capacity, then refuses", async () => {
    const slot = { slotId: "cap-slot", date: "2027-04-05" };
    expect((await createHold(booking({ ...slot, memberId: "m-a" }), 2)).ok).toBe(true);
    expect((await createHold(booking({ ...slot, memberId: "m-b" }), 2)).ok).toBe(true);
    expect(await createHold(booking({ ...slot, memberId: "m-c" }), 2)).toEqual({ ok: false, reason: "full" });
  });

  it("refuses a second booking of the same session by the same member", async () => {
    const slot = { slotId: "dup-slot", date: "2027-04-06", memberId: "m-dup" };
    await createHold(booking(slot), 10);
    expect((await createHold(booking(slot), 10)).ok).toBe(false);
  });

  it("frees the place when an unpaid hold runs out", async () => {
    const slot = { slotId: "hold-slot", date: "2027-04-07" };
    const now = Date.now();
    await createHold(booking({ ...slot, memberId: "m-x", holdExpiresAt: new Date(now + 60_000).toISOString() }), 1, now);
    expect(await createHold(booking({ ...slot, memberId: "m-y" }), 1, now)).toEqual({ ok: false, reason: "full" });
    const later = now + 16 * 60_000;
    expect((await createHold(booking({ ...slot, memberId: "m-y" }), 1, later)).ok).toBe(true);
    expect(effectiveStatus({ status: "held", holdExpiresAt: new Date(now + 60_000).toISOString() }, later)).toBe("expired");
  });

  it("lets members cancel until 12 hours before the start", () => {
    const now = Date.now();
    const b = booking({ status: "confirmed", startAt: new Date(now + 13 * 3_600_000).toISOString() });
    expect(canMemberCancel(b, now)).toBe(true);
    expect(canMemberCancel({ ...b, startAt: new Date(now + 11 * 3_600_000).toISOString() }, now)).toBe(false);
  });
});

describe("test payments", () => {
  it("live payments are off without real provider keys", () => {
    expect(paymentsLive()).toBe(false);
  });

  it("a paid test payment does not confirm its booking", async () => {
    const p = payment({ kind: "pass", itemId: "drop-in-standard", status: "pending", test: true, amount: 45000 });
    await addPayment(p);
    const b = booking({ slotId: "test-pay", date: "2027-04-08", memberId: p.memberId, paymentId: p.id });
    await createHold(b, 10);
    const paid = await markPaid(p, { method: "card" });
    expect(paid?.status).toBe("paid");
    const after = await getBooking(b.id);
    expect(after?.status).toBe("held");
    expect(after?.note).toMatch(/Test \/ sandbox payment/);
  });

  it("a real paid payment confirms its booking", async () => {
    const p = payment({ kind: "pass", itemId: "drop-in-standard", status: "pending", test: false, amount: 45000, memberId: "real-1" });
    await addPayment(p);
    const b = booking({ slotId: "real-pay", date: "2027-04-09", memberId: "real-1", paymentId: p.id });
    await createHold(b, 10);
    await markPaid(p, { method: "gcash" });
    expect((await getBooking(b.id))?.status).toBe("confirmed");
  });

  it("a test membership does not include classes, unless BOOKING_TEST_PAYMENTS=1", async () => {
    const start = new Date(Date.now() + 2 * 86_400_000);
    const month = { periodStart: new Date().toISOString(), periodEnd: new Date(Date.now() + 30 * 86_400_000).toISOString() };
    await addPayment(payment({ memberId: "tester", test: true, ...month }));
    expect(await classEntitlement(content(), "tester", start)).toBeNull();
    process.env.BOOKING_TEST_PAYMENTS = "1";
    expect(await classEntitlement(content(), "tester", start)).toEqual({ itemName: "Athlete" });
  });

  it("a real Athlete membership includes classes", async () => {
    const start = new Date(Date.now() + 2 * 86_400_000);
    await addPayment(payment({ memberId: "real-member", periodStart: new Date().toISOString(), periodEnd: new Date(Date.now() + 30 * 86_400_000).toISOString() }));
    expect(await classEntitlement(content(), "real-member", start)).toEqual({ itemName: "Athlete" });
  });

  it("the account page can leave test payments out of the membership status", async () => {
    await addPayment(payment({ memberId: "status-1", test: true, periodStart: new Date().toISOString(), periodEnd: new Date(Date.now() + 30 * 86_400_000).toISOString() }));
    expect(await membershipStatus("status-1", new Date(), { includeTest: false })).toBeNull();
    expect((await membershipStatus("status-1", new Date()))?.active).toBe(true);
  });
});
