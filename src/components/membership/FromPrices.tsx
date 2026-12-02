import type { ReactNode } from "react";
import { formatPhp } from "@/content/format";
import type { PriceGroup, PriceItem } from "@/content/types";
import { PAYABLE_GROUP_IDS } from "@/lib/payments/catalog";
import { payHref } from "@/lib/payments/types";
import { localHref, t } from "@/i18n/server";
import FromPricesGrid, { type FromPriceCard, type FromPriceGroup } from "./FromPricesGrid";
import { priceText } from "./localize";
import { audienceLabel, blockAvailability, blockItems, fromPrice, isMedicalBlock, toBlocks, type PriceBlockData } from "./pricing";

type FromPricesProps = {
  /** Every group except the tiers. */
  groups: readonly PriceGroup[];
  /** recovery.disclaimer, shown under categories with hyperbaric, cryotherapy or NAD+ (spec §0.11). */
  disclaimer?: string;
  id?: string;
  eyebrow?: string;
  title?: string;
  /** ≤2 sentences. */
  intro?: string;
  children?: ReactNode;
};

// The English labels below are translated with t() where they are used (src/i18n/fil/phrases/membership.ts).

/** Which group a price block sits in (by its anchor). Unknown anchors go to Train. */
const GROUP_OF: Readonly<Record<string, string>> = {
  packs: "train", "day-passes": "train", "open-gym": "train", yoga: "train",
  "recovery-pricing": "recover", "advanced-recovery": "recover",
  "camps-pricing": "camps", corporate: "camps",
};
/**
 * Where a category with nothing payable online sends the visitor: the booking request form with the matching service
 * preselected. Categories not listed (e.g. yoga) go to the contact page (inquiry form, email, phone, WhatsApp, Messenger).
 */
const REQUEST_HREF: Readonly<Record<string, string>> = {
  "recovery-pricing": "/schedule/book?service=appointment",
  "advanced-recovery": "/schedule/book?service=appointment",
  "camps-pricing": "/schedule/book?service=camp",
  corporate: "/schedule/book?service=corporate",
};
const GROUPS = [
  { id: "train", label: "Train" },
  { id: "recover", label: "Recover" },
  { id: "camps", label: "Camps & teams" },
] as const;

function audienceKey(block: PriceBlockData): FromPriceCard["audience"] {
  const set = new Set(block.groups.map((g) => g.audience));
  if (set.has("both") || (set.has("locals") && set.has("travellers"))) return "both";
  return set.has("locals") ? "locals" : "travellers";
}

/**
 * Price guide: one board with every category (from price + Explore when it has its own page) and, under each,
 * every item with its full details. Server part: builds plain data for the animated client board.
 */
export default function FromPrices({ groups, disclaimer, id, eyebrow, title, intro, children }: FromPricesProps) {
  const cards = toBlocks(groups).flatMap((block): (FromPriceCard & { group: string })[] => {
    const price = fromPrice(blockItems(block));
    if (!price) return [];
    const payableIds = new Set(block.groups.filter((group) => PAYABLE_GROUP_IDS.includes(group.id)).flatMap((group) => group.items.map((item) => item.id)));
    const canPay = (item: PriceItem) =>
      payableIds.has(item.id) && !!item.price && item.price.min > 0 && item.availability !== "planned";
    // Categories with something payable open a chooser of their items (each with its own checkout link); the rest
    // (e.g. corporate) go to the booking request form, or to the contact page when no request type fits.
    const payable = blockItems(block).some(canPay);
    const request = REQUEST_HREF[block.anchor];
    const href = payable ? null : localHref(request ?? "/contact");
    return [{
      key: block.key, anchor: block.anchor, title: block.groups[0].title,
      href, ctaLabel: payable ? t("Choose") : request ? t("Send a request") : t("Email or WhatsApp us"),
      audience: audienceKey(block), audienceText: t(audienceLabel(block)), availability: blockAvailability(block),
      price: priceText(price.label), unit: price.unit, group: GROUP_OF[block.anchor] ?? "train",
      note: isMedicalBlock(block) && disclaimer ? disclaimer : "",
      items: blockItems(block).map((item) => ({
        id: item.id, name: item.name, badge: item.badge, description: item.description, featured: item.featured,
        availability: item.availability, price: priceText(formatPhp(item.price)), unit: item.unit,
        href: canPay(item) ? payHref(item.id) : null,
      })),
    }];
  });
  if (!cards.length) return null;
  const grouped: FromPriceGroup[] = GROUPS.map((g) => ({ id: g.id, label: t(g.label), cards: cards.filter((c) => c.group === g.id) })).filter((g) => g.cards.length);

  return (
    <section id={id} className="section mb-from-section" aria-label={title}>
      <div className="shell">
        <FromPricesGrid groups={grouped} eyebrow={eyebrow} title={title} intro={intro} pinFirst={["advanced-recovery"]}
          labels={{ choose: t("Choose what to book"), soon: t("Coming soon"), close: t("Close") }} />
      </div>
      {children && <div className="shell">{children}</div>}
    </section>
  );
}
