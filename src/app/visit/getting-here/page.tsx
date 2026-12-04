import type { Metadata } from "next";
import Link from "next/link";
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

// Getting here and trip cost (benchmark: Tiger Muay Thai expected-expenses budget, Playitas FAQ). Airports and transfer
// options come from src/data/visit.ts (GETTING_THERE options marked `transfer`; owner-pending ones, such as a named
// partner shuttle, stay hidden). Drive times, transfer prices and every trip cost other than training and camps are not
// set yet, so they show "To be confirmed" until the owner sets them. Static: only awaits the cached getSiteContent().
export default async function GettingHerePage() {
  const { GETTING_HERE_AIRPORTS, GETTING_HERE_GLANCE, GETTING_HERE_HERO, GETTING_HERE_TRANSFERS, GETTING_THERE, TRIP_COST, WEEK_IN_PILI: W, VISIT_CTA } = getData("visit");
  const { groups } = (await getSiteContent()).pricing;
  const tbc = t("To be confirmed");
  // Training for the week from BaseCamp's own prices: the open-gym weekly pass (budget), or a day pass with a class
  // every day, five weekdays and a weekend (comfortable).
  const price = (id: string) => groups.flatMap((g) => g.items).find((i) => i.id === id)?.price?.min ?? 0;
  const training: [number, number] = [price("gym-week"), price("day-pass-standard") * 5 + price("day-pass-weekend") * 2];
  const rows = W.rows.map((r) => (r.id === "training" ? { ...r, budget: [training[0], training[0]], comfortable: [training[1], training[1]] } : r));
  const sum = (key: "budget" | "comfortable", i: 0 | 1) => rows.reduce((n, r) => n + r[key][i], 0);
  const peso = (n: number) => `₱${n.toLocaleString("en-PH")}`;
  const range = ([lo, hi]: readonly number[]) => (lo === hi ? peso(lo) : `${peso(lo)}–${peso(hi)}`);

  return (
    <DetailTemplate
      path={PATH}
      hero={<PageHero {...GETTING_HERE_HERO} />}
      glance={{ summary: GETTING_HERE_GLANCE.summary, statement: true }}
      related={["/visit/camps", "/visit/first-visit"]}
      cta={<CtaBand eyebrow={VISIT_CTA.eyebrow} />}
    >
      <TileSection id="airports" eyebrow={GETTING_HERE_AIRPORTS.eyebrow} title={GETTING_HERE_AIRPORTS.title} intro={GETTING_HERE_AIRPORTS.intro}
        items={GETTING_HERE_AIRPORTS.items.map((a) => ({ title: a.title, body: a.body, points: [`${GETTING_HERE_AIRPORTS.driveLabel}: ${a.drive}`, `${GETTING_HERE_AIRPORTS.flightsLabel}: ${a.flights}`] }))} />

      <RowsSection id="transfers" eyebrow={GETTING_HERE_TRANSFERS.eyebrow} title={GETTING_HERE_TRANSFERS.title} intro={GETTING_HERE_TRANSFERS.intro}
        pendingLabel={tbc} rows={GETTING_THERE.options.filter((o) => o.transfer && !o.ownerPending).map((o) => ({ label: o.title, value: o.body, pending: true }))} />

      {/* A week in Pili (4 Dec 2026): sourced ranges for one person, replacing the "to be confirmed" checklist. */}
      <section id="trip-cost" className="section sd-ev sd-ev-band" aria-labelledby="trip-cost-title">
        <div className="shell">
          <div className="sd-tt-head sd-tt-head-light" data-reveal>
            <div><p className="sd-tt-eyebrow">{W.eyebrow}</p><h2 id="trip-cost-title">{W.title}</h2></div>
            <p>{W.intro}</p>
          </div>
          <div className="vt-table-wrap" data-reveal>
            <table className="vt-table vt-cost vt-week">
              <caption className="sr-only">{W.caption}</caption>
              <thead>
                <tr><th scope="col">{W.costLabel}</th><th scope="col">{W.budgetLabel}</th><th scope="col">{W.comfortLabel}</th><th scope="col">{W.basisLabel}</th></tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id}>
                    <th scope="row">{row.title}</th>
                    <td data-label={W.budgetLabel}><strong>{range(row.budget)}</strong></td>
                    <td data-label={W.comfortLabel}><strong>{range(row.comfortable)}</strong></td>
                    <td data-label={W.basisLabel}>{row.basis}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row">{W.totalLabel}</th>
                  <td data-label={W.budgetLabel}><strong>{range([sum("budget", 0), sum("budget", 1)])}</strong></td>
                  <td data-label={W.comfortLabel}><strong>{range([sum("comfortable", 0), sum("comfortable", 1)])}</strong></td>
                  <td data-label={W.basisLabel}>{W.notIncluded}</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <p className="ib-note">{W.campsNote}</p>
          <details className="vt-sources">
            <summary>{W.sourcesLabel}</summary>
            <ul>{W.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul>
          </details>
          <p className="ib-actions">
            <Link className="sd-ev-go" href={localHref("/membership/price-guide#day-passes")}>{TRIP_COST.pricesLink}</Link>
            <Link className="sd-ev-go sd-ev-go-fill" href={localHref("/visit/camps")}>{TRIP_COST.campsLink}</Link>
          </p>
        </div>
      </section>
    </DetailTemplate>
  );
}
