import type { Metadata } from "next";
import { DetailTemplate } from "@/components/nav/PageTemplates";
import { ChecklistSection, RowsSection, TileSection } from "@/components/sections/InfoSections";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import Link from "next/link";
import { GUIDES_HUB } from "@/data/guides";
import type { ArticleCategory } from "@/data/articles";
import { getData } from "@/i18n/data";
import { alternatesFor } from "@/i18n/paths";
import { localHref } from "@/i18n/server";
import { fmt } from "@/i18n/ui";
import "@/styles/articles.css";

/** Article topics in reading order (src/data/articles.ts). */
const ORDER: ArticleCategory[] = ["training", "race", "recovery", "food", "trip"];

const PATH = GUIDES_HUB.href;

export function generateMetadata(): Metadata {
  return { ...getData("guides").GUIDES_HUB.meta, alternates: alternatesFor(PATH) };
}

export default function GuidesPage() {
  const guide = getData("guides").GUIDES_HUB;
  const { ARTICLES, ARTICLES_UI: ui } = getData("articles");

  return (
    <DetailTemplate
      path={PATH}
      hero={<PageHero {...guide.hero} variant="editorial" frame="inset" />}
      glance={{ summary: guide.glance.summary, statement: true }}
      related={false}
      cta={<CtaBand {...guide.cta} />}
    >
      <TileSection id="city-guides" {...guide.citySection} items={guide.guides} />
      {/* 17 guide articles by topic (4 Dec 2026): with the three city guides, 20 guides in all. */}
      <section id="articles" className="section sd-ev sd-ev-dark ar-hub" aria-labelledby="ar-hub-title">
        <div className="shell">
          <div className="sd-tt-head" data-reveal>
            <div><p className="sd-tt-eyebrow">{ui.eyebrow}</p><h2 id="ar-hub-title">{ui.title}</h2></div>
            <p>{ui.intro}</p>
          </div>
          {ORDER.map((cat) => {
            const items = ARTICLES.filter((a) => a.category === cat);
            if (!items.length) return null;
            return (
              <div key={cat} className="ar-group">
                <h3 className="sd-ev-subhead">{ui.categories[cat]}</h3>
                <ul className="ar-cards">
                  {items.map((a) => (
                    <li key={a.slug}>
                      <Link href={localHref(`/visit/guides/${a.slug}`)} className="ar-card">
                        <span className="ar-card-tag">{fmt(ui.readTime, { n: a.minutes })}</span>
                        <strong>{a.title}</strong>
                        <span>{a.summary}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
      <ChecklistSection id="how-to-use" {...guide.approach} />
      <RowsSection id="independence" pendingLabel="" {...guide.independence} />
    </DetailTemplate>
  );
}
