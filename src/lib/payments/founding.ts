// Founding-member rate at checkout (server-only). The offer comes from the editable settings: settings.founding.tierId
// (the membership it discounts) and settings.founding.price (whole pesos a month), checked by the same rule the admin
// save enforces (src/content/founding.ts: at least half the standard price and below it). No price is read from text.
// The standard price is the tier's price in the pricing content.
import { cacheLife, cacheTag } from "next/cache";
import { foundingTerms } from "@/content/founding";
import type { FoundingOffer, SiteContent } from "@/content/types";
import { findPayable } from "./catalog";
import { FOUNDING_COUNT_TAG } from "./founding-cache";
import { countFoundingMembers, countFoundingReservations, foundingAvailability, type FoundingAvailability } from "./founding-status";
import { listMemberPayments, listPayments } from "./store";

export type FoundingRate = { itemId: string; itemName: string; amount: number; standard: number };
/** The approved founding discount covers six paid membership months, never a lifetime renewal. */
export const FOUNDING_RATE_MONTHS = 6;

/**
 * The founding rate (amounts in centavos) while the offer is on and its price passes the sanity rule against the
 * tier's listed price; otherwise null, so checkout charges the standard price.
 */
function configuredFoundingRate(content: SiteContent): FoundingRate | null {
  const result = foundingTerms(content.settings.founding, content.pricing.groups);
  if (!result.ok) return null;
  const terms = result;
  const payable = findPayable(content, terms.tierId);
  if (!payable || payable.kind !== "membership") return null;
  const amount = Math.round(terms.founding * 100);
  if (amount <= 0 || amount >= payable.amount) return null;
  return { itemId: payable.item.id, itemName: payable.item.name, amount, standard: payable.amount };
}

export function foundingRate(content: SiteContent): FoundingRate | null {
  return content.settings.founding.enabled ? configuredFoundingRate(content) : null;
}

const expired = (expiresOn: string, now: Date) => /^\d{4}-\d{2}-\d{2}$/.test(expiresOn) && now > new Date(`${expiresOn}T23:59:59+08:00`);

/**
 * Paid founding members (countFoundingMembers), cached for the public counter on static pages. The payment store
 * refreshes the tag when a founding payment is marked paid or refunded (founding-cache.ts); "hours" is a safety net.
 * Checkout never uses this cached number: it reads the payments fresh (foundingSpots).
 * Docs: 01-app/03-api-reference/01-directives/use-cache.md, 04-functions/cacheTag.md, cacheLife.md.
 */
export async function getFoundingCount(): Promise<number> {
  "use cache";
  cacheTag(FOUNDING_COUNT_TAG);
  try {
    const count = countFoundingMembers(await listPayments());
    cacheLife("hours");
    return count;
  } catch {
    cacheLife("minutes"); // storage outage: retry soon
    return 0;
  }
}

/** The public counter's numbers (cached count; for display only). */
export const getFoundingAvailability = async (offer: FoundingOffer): Promise<FoundingAvailability> => foundingAvailability(offer, await getFoundingCount());

/** Founding spots for checkout, from a fresh read of the payments (not the cached counter). */
export async function foundingSpots(content: SiteContent, now = new Date()): Promise<FoundingAvailability> {
  return foundingAvailability(content.settings.founding, countFoundingReservations(await listPayments(), now.getTime()));
}

export type FoundingCheck = {
  ok: true;
  rate: FoundingRate;
  returning: boolean;
  /** Paid founding-rate membership months before the checkout being considered. */
  monthsUsed: number;
  /** Discounted months still available, including the checkout being considered. */
  monthsLeft: number;
} | { ok: false; message: string };

/**
 * Whether this member can pay this item at the founding rate. A member may use it for at most six paid membership
 * months. Returning founders may finish those six months after the public offer expires or fills; new founders need
 * the offer on, not expired, and a spot left.
 */
export async function foundingFor(content: SiteContent, memberId: string, itemId: string, now = new Date()): Promise<FoundingCheck> {
  const foundingPayments = (await listMemberPayments(memberId)).filter((p) => p.offer === "founding" && p.kind === "membership" && p.itemId === itemId);
  const pendingFounding = foundingPayments.find((p) => p.status === "pending");
  if (pendingFounding) return { ok: false, message: "You already have a founding-rate checkout awaiting payment. Finish or cancel it before starting another." };
  const foundingMonths = foundingPayments.filter((p) => p.status === "paid").length;
  const returning = foundingMonths > 0;
  // Switching off the public offer stops new founders, but does not erase an existing member's unused months.
  const rate = returning ? configuredFoundingRate(content) : foundingRate(content);
  if (!rate || rate.itemId !== itemId) return { ok: false, message: "The founding rate isn't available for this plan." };
  if (foundingMonths >= FOUNDING_RATE_MONTHS) return { ok: false, message: `Your ${FOUNDING_RATE_MONTHS} founding-rate months have been used. Standard pricing now applies.` };
  const eligible = { ok: true as const, rate, returning, monthsUsed: foundingMonths, monthsLeft: FOUNDING_RATE_MONTHS - foundingMonths };
  if (returning) return eligible;
  if (expired(content.settings.founding.expiresOn, now)) return { ok: false, message: "The founding offer has ended." };
  // Cap reached (paid founding members, or the admin's "Spots taken" number): no new founding members.
  if ((await foundingSpots(content, now)).state === "full") return { ok: false, message: "Founding spots are full." };
  return eligible;
}
