import type { Metadata } from "next";
import { DetailTemplate } from "@/components/nav/PageTemplates";
import { ChecklistSection, RowsSection, TileSection } from "@/components/sections/InfoSections";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import { HYBRID_RACE_GUIDES, type HybridRaceGuide } from "@/data/guides";
import { getData } from "@/i18n/data";
import { alternatesFor } from "@/i18n/paths";

export type HybridRaceGuideSlug = HybridRaceGuide["slug"];

/** Metadata stays bilingual through getData(); the canonical path always uses the English site-map route. */
export function hybridRaceGuideMetadata(slug: HybridRaceGuideSlug): Metadata {
  const guide = getData("guides").HYBRID_RACE_GUIDES[slug];
  return { ...guide.meta, alternates: alternatesFor(HYBRID_RACE_GUIDES[slug].href) };
}

/** Shared, statically rendered layout for the three city guides. */
export default function HybridRaceGuidePage({ slug }: { slug: HybridRaceGuideSlug }) {
  const guide = getData("guides").HYBRID_RACE_GUIDES[slug];
  const path = HYBRID_RACE_GUIDES[slug].href;

  return (
    <DetailTemplate
      path={path}
      hero={<PageHero {...guide.hero} variant="editorial" frame="inset" />}
      glance={{ summary: guide.glance.summary, statement: true }}
      related={false}
      cta={<CtaBand {...guide.cta} />}
    >
      <RowsSection id="before-you-book" pendingLabel="" {...guide.notice} />
      <TileSection id="priorities" {...guide.priorities} />
      <ChecklistSection id="race-week" {...guide.checklist} />
      <RowsSection id="official-check" pendingLabel="" {...guide.verify} />
      <ChecklistSection id="training" {...guide.training} />
    </DetailTemplate>
  );
}
