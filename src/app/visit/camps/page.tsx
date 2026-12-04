import type { Metadata } from "next";
import Link from "next/link";
import { DetailTemplate } from "@/components/nav/PageTemplates";
import { priceText } from "@/components/membership/localize";
import StyleSteps from "@/components/programs/StyleSteps";
import { RowsSection, TileSection } from "@/components/sections/InfoSections";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import CampJourney from "@/components/visit/CampJourney";
import CampPlans from "@/components/visit/CampPlans";
import { CampCompare, CampWho } from "@/components/visit/CampPackages";
import { getData } from "@/i18n/data";
import { formatPhp } from "@/content/format";
import { getSiteContent } from "@/content/get";
import { PROPOSED_CAMPS } from "@/data/proposed";
import { alternatesFor } from "@/i18n/paths";
import { localHref, t } from "@/i18n/server";

// Metadata from the static visit copy in the page's language (getData; /fil/visit/camps reuses this page, src/i18n/README.md).
export async function generateMetadata(): Promise<Metadata> {
  return { ...getData("visit").CAMPS_META, alternates: alternatesFor("/visit/camps") };
}

// Sections (benchmark package page): who it is for, the camp packages (from the pricing content: published price
// ranges and provisional inclusions), the same packages side by side, what is still to be confirmed
// (dates, spots, stays and providers), the benefits of camping at BaseCamp and the camp experience.
export default async function CampsPage() {
  const { CAMPS, CAMPS_COMPARE, CAMPS_CTA, CAMPS_GLANCE, CAMPS_HERO, CAMPS_WHO } = getData("visit");
  const c = await getSiteContent();
  const camps = c.pricing.groups.find((g) => g.id === "camps");
  const visible = (camps?.items ?? []).filter((i) => i.visible);
  const packages = visible.map((i) => ({
    title: i.name, tag: [t("Phase 2 · Inquiry only"), i.badge].filter(Boolean).join(" · "),
    body: [t("Phase 2 concept; dates, facilitator, providers and final inclusions are confirmed before booking."), `${priceText(formatPhp(i.price))}${i.unit ? ` ${i.unit}` : ""}`, i.description].filter(Boolean).join(" · "),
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
      <CampWho id="who" eyebrow={CAMPS_WHO.eyebrow} title={CAMPS_WHO.title} intro={CAMPS_WHO.intro} items={CAMPS_WHO.items}
        link={{ href: localHref("/visit/groups"), label: CAMPS_WHO.groupsLabel }} />

      {packages.length > 0 && (
        <TileSection id="packages" eyebrow={t("Camp packages · Published rates")} title={t("Pick your camp.")} intro={camps?.intro || undefined} items={packages}>
          <p className="ib-actions"><Link className="sd-ev-go sd-ev-go-fill" href={request}>{t("Send a camp request")}</Link></p>
        </TileSection>
      )}

      <CampCompare id="compare" eyebrow={CAMPS_COMPARE.eyebrow} title={CAMPS_COMPARE.title} intro={CAMPS_COMPARE.intro}
        items={visible} exchangeRate={c.settings.exchangeRate} labels={CAMPS_COMPARE} />

      <RowsSection id="camp-details" eyebrow={t("Dates and places")} title={t("Proposed first camps.")} intro={t("Dates and places are proposed for the owner's sign-off. Camps are enquiry only: no online deposit.")} pendingLabel={t("Proposed")} rows={[
        { label: t("Weekend camp"), value: t(PROPOSED_CAMPS.weekend), pending: true },
        { label: t("Five-day immersive"), value: t(PROPOSED_CAMPS.immersive), pending: true },
        { label: t("Places per camp"), value: t("{n} athletes per camp.", { n: PROPOSED_CAMPS.places }), pending: true },
        { label: t("Where you stay"), value: t("Villa Del Rey, our partner stay, in the all-inclusive packages, with the partner shuttle to BaseCamp.") },
        { label: t("How to book"), value: t("Send a camp request. The team replies with dates, availability and the final price. Sending a request does not confirm a place.") },
      ]} />

      {/* Day-by-day plan for each camp (proposed, 4 Dec 2026). */}
      <CampPlans />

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
