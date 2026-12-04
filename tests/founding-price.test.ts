// The founding price: 30% off the Athlete plan for at most six paid months, for the first 100 founding members.
import { describe, expect, it } from "vitest";
import { content, payment } from "./factories";
import { foundingFor, foundingRate, FOUNDING_RATE_MONTHS } from "@/lib/payments/founding";
import { countFoundingMembers, foundingAvailability } from "@/lib/payments/founding-status";
import { addPayment } from "@/lib/payments/store";

describe("the founding rate", () => {
  it("is Php 3,150 a month against the Php 4,500 standard Athlete price", () => {
    const rate = foundingRate(content());
    expect(rate).toMatchObject({ itemId: "athlete", amount: 315000, standard: 450000 });
    expect(rate!.amount / rate!.standard).toBeCloseTo(0.7);
  });

  it("is not offered when the founding offer is switched off", () => {
    expect(foundingRate(content({ enabled: false }))).toBeNull();
  });
});

describe("founding places", () => {
  it("counts each paid, real member once (renewals, test, pending and refunded payments don't count)", () => {
    const f = { offer: "founding" as const };
    expect(countFoundingMembers([
      payment({ ...f, memberId: "m-1" }), payment({ ...f, memberId: "m-1" }),
      payment({ ...f, memberId: "m-2" }),
      payment({ ...f, memberId: "m-3", test: true }),
      payment({ ...f, memberId: "m-4", status: "pending" }),
      payment({ ...f, memberId: "m-5", status: "refunded" }),
      payment({ memberId: "m-6" }),
    ])).toBe(2);
  });

  it("reports the counter's states", () => {
    expect(foundingAvailability({ cap: 100, claimed: 0 }, 0)).toEqual({ cap: 100, taken: 0, left: 100, state: "unstarted" });
    expect(foundingAvailability({ cap: 100, claimed: 0 }, 37).state).toBe("open");
    expect(foundingAvailability({ cap: 100, claimed: 0 }, 85)).toMatchObject({ left: 15, state: "low" });
    expect(foundingAvailability({ cap: 100, claimed: 0 }, 140)).toMatchObject({ taken: 100, left: 0, state: "full" });
    // The admin's "Spots taken" wins when it is higher than the paid count (members who joined offline).
    expect(foundingAvailability({ cap: 100, claimed: 60 }, 10).taken).toBe(60);
  });
});

describe("who can pay the founding rate", () => {
  it("lets a new member start with six months", async () => {
    const r = await foundingFor(content(), "new-member-1", "athlete");
    expect(r).toMatchObject({ ok: true, monthsUsed: 0, monthsLeft: FOUNDING_RATE_MONTHS });
  });

  it("stops after six paid founding months", async () => {
    for (let i = 0; i < 6; i++) await addPayment(payment({ memberId: "six-months", offer: "founding" }));
    const r = await foundingFor(content(), "six-months", "athlete");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.message).toMatch(/6 founding-rate months have been used/);
  });

  it("lets a returning founder finish their months after the offer is switched off", async () => {
    await addPayment(payment({ memberId: "returning", offer: "founding" }));
    const r = await foundingFor(content({ enabled: false }), "returning", "athlete");
    expect(r).toMatchObject({ ok: true, returning: true, monthsLeft: 5 });
  });

  it("refuses new founders when the places are full or the offer has ended", async () => {
    const full = await foundingFor(content({ cap: 100, claimed: 100 }), "late-1", "athlete");
    expect(full).toMatchObject({ ok: false, message: "Founding spots are full." });
    const ended = await foundingFor(content({ expiresOn: "2020-01-01" }), "late-2", "athlete");
    expect(ended).toMatchObject({ ok: false, message: "The founding offer has ended." });
  });

  it("blocks a second checkout while one is awaiting payment", async () => {
    await addPayment(payment({ memberId: "pending-1", offer: "founding", status: "pending" }));
    expect((await foundingFor(content(), "pending-1", "athlete")).ok).toBe(false);
  });

  it("only applies to the Athlete plan", async () => {
    expect((await foundingFor(content(), "other-plan", "premium")).ok).toBe(false);
  });
});
