import type { Metadata } from "next";
import Link from "next/link";
import FindUs from "@/components/features/FindUs";
import { OverviewTemplate } from "@/components/nav/PageTemplates";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import ScheduleExplore from "@/components/schedule/ScheduleExplore";
import HoursTable from "@/components/visit/HoursTable";
import { getSiteContent } from "@/content/get";
import { findPage } from "@/content/sitemap";
import { getData } from "@/i18n/data";
import { alternatesFor } from "@/i18n/paths";
import { getLocale, localHref, t } from "@/i18n/server";
import { localizeLink } from "@/i18n/sitemap";

// Metadata from the static visit copy in the page's language (getData; /fil/visit reuses this page, src/i18n/README.md).
export async function generateMetadata(): Promise<Metadata> {
  return { ...getData("visit").VISIT_META, alternates: alternatesFor("/visit") };
}

/** Summary + image for each Visit menu highlight, so this list mirrors the navbar / footer highlights. */
const HIGHLIGHT_DETAILS: Record<string, { summary: string; image: string; imageAlt: string }> = {
  "/visit/camps": { summary: "Training camps, travel packages, and group trips for traveling athletes.", image: "/images/visit/generated/camps-and-trips-arrival.webp", imageAlt: "Training camp guests arriving with travel bags and meeting their coach" },
  "/visit/first-visit": { summary: "What a first visit looks like, from booking to recovery, and what to bring.", image: "/images/schedule/generated/timetable-class-briefing.webp", imageAlt: "Coach briefing gym members beside a weekly session board and wall clock" },
  "/visit/guides": { summary: "Independent hybrid-race preparation and travel checklists for Manila, Singapore, and Jakarta.", image: "/images/programs/generated/endurance.webp", imageAlt: "Athlete running during a hybrid training session" },
  "/visit/groups": { summary: "School teams, gyms, companies and offices: tell us who is coming in one request.", image: "/images/visit/generated/basecamp-camp-group.webp", imageAlt: "BaseCamp camp guests relaxing with their coach between training blocks" },
  "/visit/why-camsur": { summary: "Why athletes choose Camarines Sur: cooler lakes, forest, and room to train.", image: "/images/visit/generated/why-camsur-basecamp-community.webp", imageAlt: "Athletes and visitors gathering inside the BaseCamp CamSur cafeteria and lounge" },
};

// Overview (stage-3 §1/§7): hero → section tabs → at a glance → sub-page cards (Camps, Why CamSur) → getting there
// (+ link to /visit/getting-here) + map → opening hours by zone → CTA.
// Legacy /visit#camps, #long-stays, #why-camsur, #lago-del-rey are forwarded by the root layout's <HashForwarder />.
// Static rule (spec §0.17): only awaits the cached getSiteContent(), so the page prerenders.
// Docs: node_modules/next/dist/docs/01-app/03-api-reference/01-directives/use-cache.md
export default async function VisitPage() {
  const c = await getSiteContent();
  const { contact } = c.settings;
  const { GETTING_THERE, VISIT_CTA, VISIT_GLANCE, VISIT_HERO } = getData("visit");

  return (
    <OverviewTemplate
      path="/visit"
      hero={<PageHero {...VISIT_HERO} />}
      glance={{ summary: VISIT_GLANCE.summary, statement: true }}
      cards={false}
      quote={false}
      cta={<CtaBand eyebrow={VISIT_CTA.eyebrow} />}
    >
      <ScheduleExplore
        fitImages
        eyebrow={t("Plan your visit")}
        title={t("Train & Travel.")}
        intro={t("Training camps, first-visit help, hybrid-race guides, group trips, and why Camarines Sur is built for training.")}
        items={(findPage("/visit", [])?.section.menu?.highlights ?? []).flatMap((h) => {
          const d = HIGHLIGHT_DETAILS[h.href];
          return d ? [{ ...localizeLink(h, getLocale()), summary: t(d.summary), image: d.image, imageAlt: t(d.imageAlt) }] : [];
        })}
      />
      {/* The ways to get here (src/data/visit.ts). Items still waiting on the owner (a named partner shuttle) stay hidden. */}
      <section id="getting-there" className="section sd-ev sd-ev-dark" aria-labelledby="getting-there-title">
        <div className="shell">
          <div className="sd-tt-head" data-reveal>
            <div><p className="sd-tt-eyebrow">{GETTING_THERE.eyebrow}</p><h2 id="getting-there-title">{t("Ways to get here.")}</h2></div>
            <p>{GETTING_THERE.line} {t("Travel times and transfer prices are confirmed before opening.")}</p>
          </div>
          <div className="sd-ev-board">
            <ol className="sd-ev-tiles" data-reveal="stagger">
              {GETTING_THERE.options.filter((o) => !o.ownerPending).map((o, n) => (
                <li key={o.title}><span className="sd-ev-num">{String(n + 1).padStart(2, "0")}</span><h3>{o.title}</h3>{o.body && <p>{o.body}</p>}</li>
              ))}
            </ol>
            <p className="ib-actions"><Link className="sd-ev-go" href={localHref("/visit/getting-here")}>{GETTING_THERE.hereLabel} <span aria-hidden="true">→</span></Link></p>
          </div>
        </div>
      </section>
      <FindUs contact={contact} title={GETTING_THERE.title} id="find-us" />
      <HoursTable />
    </OverviewTemplate>
  );
}
