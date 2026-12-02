import type { Metadata } from "next";
import Link from "next/link";
import { fromPrice } from "@/components/membership/pricing";
import { priceText } from "@/components/membership/localize";
import { DetailTemplate } from "@/components/nav/PageTemplates";
import { RowsSection, TileSection } from "@/components/sections/InfoSections";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import { getSiteContent } from "@/content/get";
import { getData } from "@/i18n/data";
import { alternatesFor } from "@/i18n/paths";
import { localHref, t } from "@/i18n/server";

const PATH = "/visit/getting-here";

// Metadata from the static visit copy in the page's language (getData; /fil/visit/getting-here reuses this page).
export async function generateMetadata(): Promise<Metadata> {
  return { ...getData("visit").GETTING_HERE_META, alternates: alternatesFor(PATH) };
}

/** Trip-cost rows that read a price from pricing content: the lowest visible price in that pricing group. */
const PRICED_ROWS: Record<string, string> = { training: "day-passes", camps: "camps" };

// Getting here and trip cost (benchmark: Tiger Muay Thai expected-expenses budget, Playitas FAQ). Airports and transfer
// options come from src/data/visit.ts (GETTING_THERE options marked `transfer`; owner-pending ones, such as a named
// partner shuttle, stay hidden). Drive times, transfer prices and every trip cost other than training and camps are not
// set yet, so they show "To be confirmed" until the owner sets them. Static: only awaits the cached getSiteContent().
export default async function GettingHerePage() {
  const { GETTING_HERE_AIRPORTS, GETTING_HERE_GLANCE, GETTING_HERE_HERO, GETTING_HERE_TRANSFERS, GETTING_THERE, TRIP_COST, VISIT_CTA } = getData("visit");
  const { groups } = (await getSiteContent()).pricing;
  const tbc = t("To be confirmed");
  const priceFor = (rowId: string) => {
    const group = PRICED_ROWS[rowId] ? groups.find((g) => g.id === PRICED_ROWS[rowId]) : undefined;
    const from = group && fromPrice(group.items);
    return from ? { label: priceText(from.label), unit: from.unit } : null;
  };

  return (
    <DetailTemplate
      path={PATH}
      hero={<PageHero {...GETTING_HERE_HERO} />}
      glance={{ summary: GETTING_HERE_GLANCE.summary, statement: true }}
      related={["/visit/camps", "/visit/first-visit"]}
      cta={<CtaBand eyebrow={VISIT_CTA.eyebrow} />}
    >
      <TileSection id="airports" eyebrow={GETTING_HERE_AIRPORTS.eyebrow} title={GETTING_HERE_AIRPORTS.title} intro={GETTING_HERE_AIRPORTS.intro}
        items={GETTING_HERE_AIRPORTS.items.map((a) => ({ title: a.title, body: a.body, points: [`${GETTING_HERE_AIRPORTS.driveLabel}: ${tbc}`] }))} />

      <RowsSection id="transfers" eyebrow={GETTING_HERE_TRANSFERS.eyebrow} title={GETTING_HERE_TRANSFERS.title} intro={GETTING_HERE_TRANSFERS.intro}
        pendingLabel={tbc} rows={GETTING_THERE.options.filter((o) => o.transfer && !o.ownerPending).map((o) => ({ label: o.title, value: o.body, pending: true }))} />

      <section id="trip-cost" className="section sd-ev sd-ev-band" aria-labelledby="trip-cost-title">
        <div className="shell">
          <div className="sd-tt-head sd-tt-head-light" data-reveal>
            <div><p className="sd-tt-eyebrow">{TRIP_COST.eyebrow}</p><h2 id="trip-cost-title">{TRIP_COST.title}</h2></div>
            <p>{TRIP_COST.intro}</p>
          </div>
          <div className="vt-table-wrap" data-reveal>
            <table className="vt-table vt-cost">
              <caption className="sr-only">{TRIP_COST.caption}</caption>
              <thead>
                <tr><th scope="col">{TRIP_COST.itemLabel}</th><th scope="col">{TRIP_COST.detailLabel}</th><th scope="col">{TRIP_COST.priceLabel}</th></tr>
              </thead>
              <tbody>
                {TRIP_COST.rows.map((row) => {
                  const price = priceFor(row.id);
                  return (
                    <tr key={row.id}>
                      <th scope="row">{row.title}</th>
                      <td data-label={TRIP_COST.detailLabel}>{row.note}</td>
                      <td data-label={TRIP_COST.priceLabel} data-tba={price ? undefined : ""}>
                        {price ? <><strong>{price.label}</strong>{price.unit && <small>{price.unit}</small>}</> : tbc}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="ib-note">{TRIP_COST.note}</p>
          <p className="ib-actions">
            <Link className="sd-ev-go" href={localHref("/membership/price-guide#day-passes")}>{TRIP_COST.pricesLink}</Link>
            <Link className="sd-ev-go sd-ev-go-fill" href={localHref("/visit/camps")}>{TRIP_COST.campsLink}</Link>
          </p>
        </div>
      </section>
    </DetailTemplate>
  );
}
