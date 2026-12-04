import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import { ARTICLES } from "@/data/articles";
import { getData } from "@/i18n/data";
import { alternatesFor } from "@/i18n/paths";
import { localHref } from "@/i18n/server";
import { fmt } from "@/i18n/ui";
import "@/styles/articles.css";

type Params = { slug: string };

export const ensureStatic = "navigation";
export const instant = false;

export function generateStaticParams(): Params[] {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const { ARTICLES: list, ARTICLES_UI } = getData("articles");
  const article = list.find((a) => a.slug === slug);
  if (!article) return { title: ARTICLES_UI.eyebrow };
  return { title: article.title, description: article.summary, alternates: alternatesFor(`/visit/guides/${slug}`) };
}

/**
 * One guide article (4 Dec 2026, src/data/articles.ts): hero, a short summary, its sections (paragraph plus
 * optional points), a general-guidance note, then three more guides from the same category first. Static per slug;
 * the other languages reuse this page (src/app/<locale>/visit/guides/[slug]).
 */
export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const { ARTICLES: list, ARTICLES_UI: ui } = getData("articles");
  const article = list.find((a) => a.slug === slug);
  if (!article) notFound();
  const more = [...list.filter((a) => a.slug !== slug && a.category === article.category), ...list.filter((a) => a.category !== article.category)].slice(0, 3);

  return (
    <>
      <PageHero variant="compact" eyebrow={`${ui.categories[article.category]} · ${fmt(ui.readTime, { n: article.minutes })}`} title={article.title} intro={article.summary}
        image={article.image} imageAlt={article.imageAlt} />

      <article className="section ar-body" aria-labelledby="ar-title">
        <div className="shell ar-shell">
          <h2 id="ar-title" className="ar-sr">{article.title}</h2>
          {article.sections.map((section) => (
            <section key={section.title} className="ar-section" data-reveal>
              <h3>{section.title}</h3>
              <p>{section.body}</p>
              {section.points && section.points.length > 0 && <ul>{section.points.map((p) => <li key={p}>{p}</li>)}</ul>}
            </section>
          ))}
          <p className="ar-note">{ui.disclaimer}</p>
          <p className="ar-back"><Link href={localHref("/visit/guides")}>{ui.allGuides}</Link></p>
        </div>
      </article>

      <section className="section sd-ev sd-ev-dark ar-more" aria-labelledby="ar-more-title">
        <div className="shell">
          <div className="sd-tt-head" data-reveal><div><p className="sd-tt-eyebrow">{ui.eyebrow}</p><h2 id="ar-more-title">{ui.more}</h2></div></div>
          <ul className="ar-cards">
            {more.map((a) => (
              <li key={a.slug}>
                <Link href={localHref(`/visit/guides/${a.slug}`)} className="ar-card">
                  <span className="ar-card-tag">{ui.categories[a.category]} · {fmt(ui.readTime, { n: a.minutes })}</span>
                  <strong>{a.title}</strong>
                  <span>{a.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand eyebrow={ui.eyebrow} />
    </>
  );
}
