import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { priceText } from "@/components/membership/localize";
import StatusBadge from "@/components/ui/StatusBadge";
import { formatPhp, formatUsd } from "@/content/format";
import type { PriceItem } from "@/content/types";
import type { VisitItem } from "@/data/visit";
import VisitItems from "./VisitItems";

// /visit/camps building blocks around the camp packages (benchmark: who it is for, comparison table). Every name,
// length, price, feature and status comes from pricing group `camps` (admin › Pricing), so a price changed in the
// admin changes this page too. Server Components: callers pass text already in the page's language (getData, t()).

type Head = { id: string; eyebrow: string; title: string; intro?: string };

function SectionHead({ id, eyebrow, title, intro }: Head) {
  return (
    <div className="sd-tt-head sd-tt-head-light" data-reveal>
      <div><p className="sd-tt-eyebrow">{eyebrow}</p><h2 id={`${id}-title`}>{title}</h2></div>
      {intro && <p>{intro}</p>}
    </div>
  );
}

/** Light "Who it's for" section: the audience tiles, plus an optional link (e.g. to the group page). */
export function CampWho({ items, link, ...head }: Head & { items: readonly VisitItem[]; link?: { href: string; label: string } }) {
  return (
    <section id={head.id} className="section sd-ev" aria-labelledby={`${head.id}-title`}>
      <div className="shell">
        <SectionHead {...head} />
        <VisitItems items={items} numbered />
        {link && <p className="ib-actions"><Link className="sd-ev-go" href={link.href}>{link.label} <span aria-hidden="true">→</span></Link></p>}
      </div>
    </section>
  );
}

export type CompareLabels = { caption: string; length: string; price: string; usd: string; included: string; status: string; notListed: string };

/** The camp packages as a comparison table, one column per package. Scrolls sideways inside its frame on phones. */
export function CampCompare({ items, exchangeRate, labels, ...head }: Head & { items: readonly PriceItem[]; exchangeRate: number; labels: CompareLabels }) {
  if (items.length < 2) return null;
  const dash = <><span className="vt-compare-none" aria-hidden="true">—</span><span className="sr-only">{labels.notListed}</span></>;
  const rows: { label: string; cell: (item: PriceItem) => ReactNode }[] = [
    { label: labels.length, cell: (item) => item.badge || dash },
    { label: labels.price, cell: (item) => <><strong>{priceText(formatPhp(item.price))}</strong>{item.unit && <small>{item.unit}</small>}</> },
    { label: labels.usd, cell: (item) => formatUsd(item, exchangeRate) || dash },
    { label: labels.included, cell: (item) => (item.features.length ? <ul>{item.features.map((f) => <li key={f}>{f}</li>)}</ul> : dash) },
    { label: labels.status, cell: (item) => <StatusBadge availability={item.availability} /> },
  ];
  const featured = (item: PriceItem) => (item.featured ? "vt-compare-featured" : undefined);
  return (
    <section id={head.id} className="section sd-ev" aria-labelledby={`${head.id}-title`}>
      <div className="shell">
        <SectionHead {...head} />
        <div className="vt-compare-wrap" role="region" aria-label={labels.caption} tabIndex={0} data-reveal>
          <table className="vt-compare" style={{ "--vt-cols": items.length } as CSSProperties}>
            <caption className="sr-only">{labels.caption}</caption>
            <thead>
              <tr>
                <td />
                {items.map((item) => <th key={item.id} scope="col" className={featured(item)}>{item.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {items.map((item) => <td key={item.id} className={featured(item)}>{row.cell(item)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
