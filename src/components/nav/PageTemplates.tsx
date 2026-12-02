import type { ComponentProps, ReactNode } from "react";
import Marquee from "@/components/features/Marquee";
import QuoteBand from "@/components/features/QuoteBand";
import AtAGlance from "@/components/ui/AtAGlance";
import { sectionKeyFor } from "@/data/features";
import { getData } from "@/i18n/data";
import { getUi } from "@/i18n/server";
import Breadcrumbs from "./Breadcrumbs";
import PrevNext from "./PrevNext";
import RelatedLinks from "./RelatedLinks";
import SubpageCards, { type SubpageCardsProps } from "./SubpageCards";

/** Sections whose pages (overview and sub-pages) show no scrolling marquee banner. */
const NO_MARQUEE = new Set(["membership", "schedule", "visit", "about", "facilities"]);
const showsMarquee = (path: string) => !NO_MARQUEE.has(sectionKeyFor(path));
/** Sections whose sub-pages show no breadcrumb bar under the hero. */
const NO_BREADCRUMBS = new Set(["membership", "visit", "about", "schedule", "facilities"]);
/** Guides are nested content, so keep their visible Visit › Guides › City trail even though other Visit pages hide it. */
const SHOW_BREADCRUMBS = ["/visit/guides"];
const showsBreadcrumbs = (path: string) => SHOW_BREADCRUMBS.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
/** Pages outside those sections that keep the Membership page style (FAQ moved from Membership to About). */
const MEMBERSHIP_STYLE_PAGES = new Set(["/about/faq"]);
/** Sections whose sub-pages show no "Related" cards. */
const NO_RELATED = new Set(["membership", "visit", "about", "schedule", "facilities"]);

type GlanceProps = ComponentProps<typeof AtAGlance>;

type OverviewTemplateProps = {
  /** The overview path, e.g. "/facilities". */
  path: string;
  /** Usually <PageHero …/>. */
  hero: ReactNode;
  /** At a glance. Stage 4 keeps this factual; pass explicit on-page links only when they add value. */
  glance: GlanceProps;
  /**
   * Sub-page cards. Default: all sub-pages of the section. Pass props to tune them, or `false` and place
   * <SubpageCards section=… /> yourself inside `children` (e.g. Programmes, where cards come last).
   */
  cards?: Omit<SubpageCardsProps, "section"> | false;
  /** Closing quote band before the CTA. Default on; `false` hides it on this overview. */
  quote?: boolean;
  /** Scrolling statement between the glance band and page content. Default on. */
  marquee?: boolean;
  /** Usually <CtaBand …/>. */
  cta?: ReactNode;
  /** Highlights: the overview's own sections. */
  children?: ReactNode;
  /** Render the page content before the "Explore" sub-page cards instead of after them. */
  cardsAfter?: boolean;
};

/**
 * Overview page order: hero → at a glance → sub-page cards → highlights → CTA (no previous/next on overviews).
 * Legacy #anchors are forwarded by the site-wide <HashForwarder /> in the root layout.
 */
export function OverviewTemplate({ path, hero, glance, cards = {}, quote = true, marquee = true, cta, children, cardsAfter = false }: OverviewTemplateProps) {
  // Reference features on every overview: ghost word behind "At a glance", scrolling marquee, closing quote.
  const feature = getData("features").SECTION_FEATURES[sectionKeyFor(path)];
  return (
    <>
      {hero}
      <AtAGlance ghost={feature.ghost} {...glance} />
      {marquee && showsMarquee(path) && <Marquee text={feature.marquee} />}
      {cardsAfter && children}
      {cards !== false && <SubpageCards section={path} title={getUi().nav.exploreTitle} {...cards} />}
      {!cardsAfter && children}
      {quote && <QuoteBand quote={feature.quote} />}
      {cta}
    </>
  );
}

type DetailTemplateProps = {
  /** The sub-page path, e.g. "/facilities/recovery" or `/programs/${slug}`. */
  path: string;
  hero: ReactNode;
  /** At a glance summary (and optional fact chips). */
  glance: GlanceProps;
  /** Last breadcrumb label override. */
  crumbLabel?: string;
  /** 2–3 related pages (any public path, #hash allowed). Default: next sibling sub-pages. */
  related?: readonly string[] | false;
  relatedTitle?: string;
  /** Set false to hide the scrolling section statement on a detail page. */
  marquee?: boolean;
  /** Optional programme-specific actions placed after related cards and before the CTA. */
  afterRelated?: ReactNode;
  cta?: ReactNode;
  /** The page's content sections. */
  children?: ReactNode;
};

/** Detail page order: hero → breadcrumbs → at a glance → content → related → CTA → previous/next (right above the footer). */
export function DetailTemplate({ path, hero, glance, crumbLabel, related, relatedTitle, marquee = true, afterRelated, cta, children }: DetailTemplateProps) {
  const { SECTION_FEATURES } = getData("features");
  return (
    <>
      {hero}
      {/* Sections without the visible trail still get the BreadcrumbList JSON-LD for search results. */}
      <Breadcrumbs current={path} label={crumbLabel} jsonLdOnly={(NO_BREADCRUMBS.has(sectionKeyFor(path)) && !showsBreadcrumbs(path)) || MEMBERSHIP_STYLE_PAGES.has(path)} />
      <AtAGlance ghost={SECTION_FEATURES[sectionKeyFor(path)].ghost} {...glance} />
      {children}
      {marquee && showsMarquee(path) && <Marquee text={SECTION_FEATURES[sectionKeyFor(path)].marquee} tone="stone" />}
      {related !== false && !NO_RELATED.has(sectionKeyFor(path)) && !MEMBERSHIP_STYLE_PAGES.has(path) && <RelatedLinks current={path} hrefs={related} title={relatedTitle} />}
      {afterRelated}
      {cta}
      <PrevNext current={path} />
    </>
  );
}
