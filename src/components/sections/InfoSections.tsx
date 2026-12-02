import Link from "next/link";
import type { ReactNode } from "react";

// Plain building blocks for the information pages (first visit, groups, policies, camp packages, recovery safety):
// the same heading, tile and row language as Schedule and the FAQ (sd-tt-head, sd-ev tiles), plus a label/value
// row list and a checklist (.ib-* in src/styles/features.css). Server Components: callers pass text already in the
// page's language (t(), getData(), getSiteContent()).

type Head = { id: string; eyebrow: string; title: string; intro?: ReactNode };

function SectionHead({ id, eyebrow, title, intro, light }: Head & { light: boolean }) {
  return (
    <div className={`sd-tt-head${light ? " sd-tt-head-light" : ""}`} data-reveal>
      <div><p className="sd-tt-eyebrow">{eyebrow}</p><h2 id={`${id}-title`}>{title}</h2></div>
      {intro && <p>{intro}</p>}
    </div>
  );
}

const pad = (n: number) => String(n + 1).padStart(2, "0");

export type InfoTile = { title: string; body?: string; points?: readonly string[]; tag?: string; href?: string; link?: string };

/** Ink section with numbered tiles (steps, audiences, packages). */
export function TileSection({ items, children, ...head }: Head & { items: readonly InfoTile[]; children?: ReactNode }) {
  return (
    <section id={head.id} className="section sd-ev sd-ev-dark" aria-labelledby={`${head.id}-title`}>
      <div className="shell">
        <SectionHead {...head} light={false} />
        <div className="sd-ev-board">
          <ol className="sd-ev-tiles ib-tiles" data-reveal="stagger">
            {items.map((item, n) => (
              <li key={item.title}>
                <span className="sd-ev-num">{pad(n)}{item.tag && <> · {item.tag}</>}</span>
                <h3>{item.title}</h3>
                {item.body && <p>{item.body}</p>}
                {item.points && item.points.length > 0 && <ul className="ib-points">{item.points.map((p) => <li key={p}>{p}</li>)}</ul>}
                {item.href && item.link && <Link className="ib-tile-link" href={item.href}>{item.link} <span aria-hidden="true">→</span></Link>}
              </li>
            ))}
          </ol>
          {children}
        </div>
      </div>
    </section>
  );
}

export type InfoRow = { label: string; value?: ReactNode; /** Shown with a "to be confirmed" pill: the owner has not set it yet. */ pending?: boolean };

/** Light section with label / value rows. Rows still waiting on the owner carry the `pendingLabel` pill. */
export function RowsSection({ rows, pendingLabel, children, ...head }: Head & { rows: readonly InfoRow[]; pendingLabel: string; children?: ReactNode }) {
  return (
    <section id={head.id} className="section sd-ev" aria-labelledby={`${head.id}-title`}>
      <div className="shell">
        <SectionHead {...head} light />
        <ul className="ib-rows" data-reveal="stagger">
          {rows.map((r) => (
            <li key={r.label}>
              <strong>{r.label}</strong>
              <span>{r.pending && <em className="ib-tbc">{pendingLabel}</em>}{r.value}</span>
            </li>
          ))}
        </ul>
        {children}
      </div>
    </section>
  );
}

/** Light section with a two-column checklist. */
export function ChecklistSection({ items, children, ...head }: Head & { items: readonly string[]; children?: ReactNode }) {
  return (
    <section id={head.id} className="section sd-ev sd-ev-band" aria-labelledby={`${head.id}-title`}>
      <div className="shell">
        <SectionHead {...head} light />
        <ul className="ib-checks" data-reveal="stagger">{items.map((item) => <li key={item}>{item}</li>)}</ul>
        {children}
      </div>
    </section>
  );
}
