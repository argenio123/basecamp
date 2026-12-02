import type { Metadata } from "next";
import { DetailTemplate } from "@/components/nav/PageTemplates";
import { ChecklistSection, RowsSection, TileSection } from "@/components/sections/InfoSections";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import { GUIDES_HUB } from "@/data/guides";
import { getData } from "@/i18n/data";
import { alternatesFor } from "@/i18n/paths";

const PATH = GUIDES_HUB.href;

export function generateMetadata(): Metadata {
  return { ...getData("guides").GUIDES_HUB.meta, alternates: alternatesFor(PATH) };
}

export default function GuidesPage() {
  const guide = getData("guides").GUIDES_HUB;

  return (
    <DetailTemplate
      path={PATH}
      hero={<PageHero {...guide.hero} variant="editorial" frame="inset" />}
      glance={{ summary: guide.glance.summary, statement: true }}
      related={false}
      cta={<CtaBand {...guide.cta} />}
    >
      <TileSection id="city-guides" {...guide.citySection} items={guide.guides} />
      <ChecklistSection id="how-to-use" {...guide.approach} />
      <RowsSection id="independence" pendingLabel="" {...guide.independence} />
    </DetailTemplate>
  );
}
