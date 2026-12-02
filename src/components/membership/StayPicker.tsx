import { formatPhp } from "@/content/format";
import type { PriceGroup } from "@/content/types";
import { PAYABLE_GROUP_IDS } from "@/lib/payments/catalog";
import { payHref } from "@/lib/payments/types";
import { t } from "@/i18n/server";
import StayTabs, { type StayCard } from "./StayTabs";
import { stayOptions } from "./pricing";

/**
 * "How long are you training with us?" (price guide): one tab per length of stay (a day, a week, a month), each
 * listing the items already priced in the pricing content that cover it, with the price worked out per day. No price
 * is added here: stays with nothing priced drop out (there is no two-week item). Server part: builds plain,
 * translated data (src/i18n/fil/phrases/membership.ts) for the client tabs. Pay links stay English (/pay), as in
 * FromPrices.
 */
export default function StayPicker({ groups, id }: { groups: readonly PriceGroup[]; id?: string }) {
  const stays: StayCard[] = stayOptions(groups).map((stay) => ({
    id: stay.id,
    label: t(stay.label),
    options: stay.options.map((o) => {
      const amount = formatPhp({ min: o.perDay, max: null });
      return {
        id: o.item.id, name: o.item.name, group: o.group.title, badge: o.item.badge, featured: o.item.featured,
        price: formatPhp({ min: o.price, max: null }), unit: o.item.unit,
        perDay: o.exact ? t("{amount} a day", { amount }) : t("about {amount} a day", { amount }),
        href: PAYABLE_GROUP_IDS.includes(o.group.id) ? payHref(o.item.id) : null,
        buyLabel: t("Purchase {name}", { name: o.item.name }),
      };
    }),
  }));
  if (!stays.length) return null;

  return (
    <section id={id} className="section mb-stay-section" aria-labelledby="mb-stay-title">
      <div className="shell">
        <div className="section-heading split-heading light-split" data-reveal>
          <div><p className="eyebrow">{t("Price per day")}</p><h2 id="mb-stay-title">{t("How long are you training with us?")}</h2></div>
          <p>{t("Pick the length of your stay to compare the passes and memberships that cover it, with each price worked out per day.")}</p>
        </div>
        <StayTabs stays={stays} labels={{ tabs: t("Length of stay"), buy: t("Purchase") }} />
        <p className="mb-stay-note" data-reveal>
          {t("Per-day figures divide the listed price by the days it covers (a month counts as 30 days), rounded to the nearest peso. Published rates are shown in PHP and will be reviewed after the first 90 days.")}
        </p>
      </div>
    </section>
  );
}
