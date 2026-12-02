import type { Metadata } from "next";
import Link from "next/link";
import { DetailTemplate } from "@/components/nav/PageTemplates";
import { priceText } from "@/components/membership/localize";
import StyleSteps from "@/components/programs/StyleSteps";
import { RowsSection, TileSection } from "@/components/sections/InfoSections";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import CampJourney from "@/components/visit/CampJourney";
import { getData } from "@/i18n/data";
import { formatPhp } from "@/content/format";
import { getSiteContent } from "@/content/get";
import { alternatesFor } from "@/i18n/paths";
import { localHref, t } from "@/i18n/server";

// Metadata from the static visit copy in the page's language (getData; /fil/visit/camps reuses this page, src/i18n/README.md).
export async function generateMetadata(): Promise<Metadata> {
  return { ...getData("visit").CAMPS_META, alternates: alternatesFor("/visit/camps") };
}

// Sections: the camp packages (from the pricing content: proposed price ranges, inclusions), what is still to be
// confirmed (dates, spots, stays: owner decisions), the benefits of camping at BaseCamp and the camp experience.
export default async function CampsPage() {
  const { CAMPS, CAMPS_CTA, CAMPS_GLANCE, CAMPS_HERO } = getData("visit");
  const camps = (await getSiteContent()).pricing.groups.find((g) => g.id === "camps");
  const packages = (camps?.items ?? []).filter((i) => i.visible).map((i) => ({
    title: i.name, tag: i.badge || undefined,
    body: [`${priceText(formatPhp(i.price))}${i.unit ? ` ${i.unit}` : ""}`, i.description].filter(Boolean).join(" · "),
    points: i.features,
  }));
  const request = localHref("/schedule/book?service=camp");
  return (
    <DetailTemplate
      path="/visit/camps"
      hero={<PageHero {...CAMPS_HERO} />}
      glance={{ summary: CAMPS_GLANCE.summary, statement: true }}
      related={["/visit/why-camsur", "/membership/price-guide"]}
      cta={<CtaBand eyebrow={CAMPS_CTA.eyebrow} />}
    >
      {packages.length > 0 && (
        <TileSection id="packages" eyebrow={t("Camp packages · Proposed rates")} title={t("Pick your camp.")} intro={camps?.intro || undefined} items={packages}>
          <p className="ib-actions"><Link className="sd-ev-go sd-ev-go-fill" href={request}>{t("Send a camp request")}</Link></p>
        </TileSection>
      )}

      <RowsSection id="camp-details" eyebrow={t("Dates and places")} title={t("Confirmed before booking.")} pendingLabel={t("To be confirmed")} rows={[
        { label: t("Camp dates"), value: t("The first camp dates are announced before opening."), pending: true },
        { label: t("Places per camp"), value: t("How many athletes each camp takes."), pending: true },
        { label: t("Where you stay"), value: t("Which stays are included in the all-inclusive packages."), pending: true },
        { label: t("How to book"), value: t("Send a camp request. The team replies with dates, availability and the final price. Sending a request does not confirm a place.") },
      ]} />

      {/* Same layout as "How a session runs" on class pages: sticky photo left, benefits scroll right. */}
      <section className="section pr-dev-steps" id="camps" aria-labelledby="vc-camps-title">
        <div className="shell">
          <p className="pr-dev-label pr-dev-label-light" data-reveal>{CAMPS.eyebrow}</p>
          <h2 id="vc-camps-title" data-reveal data-reveal-delay="short">{CAMPS.title}</h2>
        </div>
        <StyleSteps className={t("Camps & trips")} caption={CAMPS.caption} steps={CAMPS.benefits} />
      </section>

      <CampJourney eyebrow={CAMPS.flowEyebrow} title={CAMPS.flowTitle} note={CAMPS.flowNote} stages={CAMPS.flow} />
    </DetailTemplate>
  );
}
