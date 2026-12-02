// Pricing helpers for the Membership section (stage-3 §1). Pure and client-safe (no hooks, no server imports).
// Every content price group is rendered on exactly one page, chosen by its anchor:
//   /membership                   [tiers]
//   /membership/price-guide       [packs] [day-passes] [open-gym] (+ any admin-added group with an unknown anchor)
//   /membership/price-guide       [recovery-pricing] [advanced-recovery] [yoga] [corporate] [camps-pricing]
import { formatPhp } from "@/content/format";
import { activeFoundingTerms } from "@/content/founding";
import type { Availability, FoundingOffer, Price, PriceGroup, PriceItem } from "@/content/types";

export type PricingPage = "overview" | "passes" | "recovery" | "yoga" | "corporate" | "camps";

export const PRICING_PATHS: Readonly<Record<PricingPage, string>> = {
  overview: "/membership",
  passes: "/membership/price-guide",
  recovery: "/membership/price-guide",
  yoga: "/membership/price-guide",
  corporate: "/membership/price-guide",
  camps: "/membership/price-guide",
};

const PAGE_BY_ANCHOR: Readonly<Record<string, PricingPage>> = {
  tiers: "overview",
  packs: "passes",
  "day-passes": "passes",
  "open-gym": "passes",
  "recovery-pricing": "recovery",
  "advanced-recovery": "recovery",
  yoga: "yoga",
  corporate: "corporate",
  "camps-pricing": "camps",
};

/** Item ids whose rows need the recovery disclaimer (spec §0.11: hyperbaric, cryotherapy, NAD+). */
const MEDICAL_ITEM_IDS = ["hyperbaric", "cryo", "nad"];

/** Which page renders a group. Unknown anchors land on Passes, so admin-added groups are never dropped. */
export function pricingPageFor(group: Pick<PriceGroup, "id" | "anchor">): PricingPage {
  if (group.id === "memberships") return "overview";
  if (group.id === "corporate") return "corporate";
  if (group.id === "camps") return "camps";
  return PAGE_BY_ANCHOR[group.anchor] ?? "passes";
}

/** Groups rendered on a page, in content order. */
export const groupsFor = (groups: readonly PriceGroup[], pageId: PricingPage) => groups.filter((g) => pricingPageFor(g) === pageId);

/** Where a group's prices live now (page, plus #anchor unless the anchor is the page itself). */
export function groupHref(group: Pick<PriceGroup, "id" | "anchor">): string {
  const pageId = pricingPageFor(group);
  const path = PRICING_PATHS[pageId];
  if (pageId === "overview" || !group.anchor) return path;
  return `${path}#${group.anchor}`;
}

export type PriceBlockData = { key: string; anchor: string; groups: PriceGroup[] };

/** Visible items only; groups sharing an anchor render together and the id goes on the shared wrapper. */
export function toBlocks(groups: readonly PriceGroup[]): PriceBlockData[] {
  const blocks: PriceBlockData[] = [];
  for (const group of groups) {
    const items = group.items.filter((item) => item.visible);
    if (!items.length) continue;
    const g = { ...group, items };
    const existing = g.anchor ? blocks.find((b) => b.anchor === g.anchor) : undefined;
    if (existing) existing.groups.push(g);
    else blocks.push({ key: g.anchor || g.id, anchor: g.anchor, groups: [g] });
  }
  return blocks;
}

export const blockItems = (block: PriceBlockData) => block.groups.flatMap((g) => g.items);

export const isMedicalBlock = (block: PriceBlockData) =>
  block.anchor === "advanced-recovery" || blockItems(block).some((i) => MEDICAL_ITEM_IDS.includes(i.id));

export type FromPrice = { label: string; unit: string };

/**
 * "From" price for a set of items: the lowest visible price, prefixed "From" when prices vary.
 * Null when nothing is visible; "On request" when no visible item has a price.
 */
export function fromPrice(items: readonly PriceItem[]): FromPrice | null {
  const visible = items.filter((i) => i.visible);
  if (!visible.length) return null;
  const priced = visible.filter((i): i is PriceItem & { price: Price } => i.price != null);
  if (!priced.length) return { label: formatPhp(null), unit: "" };
  const cheapest = priced.reduce((a, b) => (b.price.min < a.price.min ? b : a));
  const varies = priced.length > 1 || cheapest.price.max != null;
  const amount = formatPhp({ min: cheapest.price.min, max: null });
  return { label: varies ? `From ${amount}` : amount, unit: cheapest.unit };
}

/** "from Php 1,900" style chip value for At a glance ("" when there is no price, so the chip is dropped). */
export function fromChip(items: readonly PriceItem[]): string {
  const p = fromPrice(items);
  if (!p || !items.some((i) => i.visible && i.price)) return "";
  const label = p.label.replace(/^From /, "from ");
  return !p.unit ? label : p.unit.startsWith("/") ? `${label}${p.unit}` : `${label} ${p.unit}`;
}

/** A visible, priced item's listed (lowest) price in pesos, or null. The one place promo copy reads prices from. */
export function itemPrice(groups: readonly PriceGroup[], id: string): number | null {
  const item = groups.flatMap((g) => g.items).find((i) => i.id === id);
  return item?.visible && item.price ? item.price.min : null;
}

/**
 * Honest saving label for `price` against `standard`: the exact percent when it is whole (Php 3,150 vs Php 4,500 →
 * "30%"), otherwise "about N%" rounded to the nearest point (Php 3,000 vs Php 4,500 is 33.3% → "about 33%"). "" when there
 * is no saving.
 */
export function savingLabel(standard: number, price: number): string {
  if (!(standard > 0) || !(price >= 0) || price >= standard) return "";
  const exact = ((standard - price) / standard) * 100;
  const rounded = Math.round(exact);
  return Math.abs(exact - rounded) < 1e-9 ? `${rounded}%` : `about ${rounded}%`;
}

export type FoundingSaving = { tierId: string; tier: string; founding: number; standard: number; saving: number; percent: string };

/**
 * The founding offer's numbers: the founding price from settings.founding.price, the standard price of the
 * settings.founding.tierId membership from the pricing content (as checkout charges it), and the saving.
 * Null while the offer is off, the tier is hidden or unpriced, or the price fails the sanity rule
 * (src/content/founding.ts): checkout (foundingRate) gives no founding rate then, so no saving may be promised.
 */
export function foundingSaving(offer: Pick<FoundingOffer, "enabled" | "tierId" | "price">, groups: readonly PriceGroup[]): FoundingSaving | null {
  const terms = activeFoundingTerms(offer, groups);
  if (!terms) return null;
  const { founding, standard } = terms;
  return { ...terms, saving: standard - founding, percent: savingLabel(standard, founding) };
}

/** Shared availability of a block's items, or null when they differ. */
export function blockAvailability(block: PriceBlockData): Availability | null {
  const values = [...new Set(blockItems(block).map((i) => i.availability))];
  return values.length === 1 ? values[0] : null;
}

/**
 * "How long are you training with us?" on the price guide. Each stay lists only items that already carry a price in
 * the pricing content (no new prices): a day (day passes), a week (the open-gym weekly pass) and a month (the
 * monthly memberships and the open-gym monthly pass). A month counts as 30 days for the per-day figure. There is no
 * two-week stay: no item is priced for it.
 */
export const STAYS = [
  { id: "day", label: "A day", days: 1, itemIds: ["day-pass-standard", "day-pass-weekend", "gym-day"] },
  { id: "week", label: "A week", days: 7, itemIds: ["gym-week"] },
  { id: "month", label: "A month", days: 30, itemIds: ["local-basic", "gym-month", "athlete", "premium"] },
] as const;

export type StayOption = { item: PriceItem; group: PriceGroup; price: number; perDay: number; exact: boolean };
export type Stay = { id: string; label: string; days: number; options: StayOption[] };

/**
 * The stays with at least one visible, fixed-price, non-planned item, each item with its price per day (rounded to
 * the peso; `exact` when the division is whole). Stays with nothing priced are left out.
 */
export function stayOptions(groups: readonly PriceGroup[]): Stay[] {
  const find = (id: string) => {
    for (const group of groups) {
      const item = group.items.find((i) => i.id === id);
      if (item) return { item, group };
    }
    return null;
  };
  return STAYS.map((stay) => ({
    id: stay.id, label: stay.label, days: stay.days,
    options: stay.itemIds.flatMap((id): StayOption[] => {
      const found = find(id);
      const price = found?.item.price;
      if (!found || !found.item.visible || found.item.availability === "planned" || !price || price.max != null || !(price.min > 0)) return [];
      const raw = price.min / stay.days;
      return [{ ...found, price: price.min, perDay: Math.round(raw), exact: Number.isInteger(raw) }];
    }),
  })).filter((stay) => stay.options.length > 0);
}

export function audienceLabel(block: PriceBlockData): string {
  const set = new Set(block.groups.map((g) => g.audience));
  if (set.has("both") || (set.has("locals") && set.has("travellers"))) return "Locals & travelers";
  return set.has("locals") ? "Locals" : "Travelers";
}
