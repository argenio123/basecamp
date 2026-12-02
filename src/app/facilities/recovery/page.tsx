import type { Metadata } from "next";
import Link from "next/link";
import FacilityShowcase, { type ShowcaseSlide } from "@/components/facilities/FacilityShowcase";
import { statFact } from "@/components/facilities/facts";
import { DetailTemplate } from "@/components/nav/PageTemplates";
import { ChecklistSection, RowsSection, TileSection } from "@/components/sections/InfoSections";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import { formatPhp } from "@/content/format";
import { getSiteContent } from "@/content/get";
import { PROPOSED_ACCESS_HOURS, PROPOSED_AGES, PROPOSED_RECOVERY, PROPOSED_SAFETY_STAFF } from "@/data/proposed";
import { getData } from "@/i18n/data";
import { alternatesFor } from "@/i18n/paths";
import { localHref, t } from "@/i18n/server";

export const metadata: Metadata = {
  title: "Recovery level",
  description: "BaseCamp CamSur recovery: sauna and ice bath at launch, screened advanced therapies planned, clear access prices, safety guidance and a starter contrast circuit.",
  alternates: alternatesFor("/facilities/recovery"),
};

// Hero stats come from content (home.stats); getSiteContent() is cached, so the page still prerenders.
// Copy comes from getData("facilities") and t() in the page's language (/fil/facilities/recovery reuses this page).
export default async function FacilitiesRecoveryPage() {
  const c = await getSiteContent();
  const stats = c.home.stats.items;
  const priceItems = c.pricing.groups.flatMap((group) => group.items);
  const premium = priceItems.find((item) => item.id === "premium");
  const single = priceItems.find((item) => item.id === "sauna-ice");
  const bundle = priceItems.find((item) => item.id === "recovery-bundle");
  const { CONTRAST_CIRCUIT, FACILITIES_CTA, RECOVERY_HERO, ROOMS } = getData("facilities");
  // Interior only (second-floor renders).
  const slides: ShowcaseSlide[] = [
    { ...ROOMS.plunge, eyebrow: t("Recovery"), anchor: "recovery-level" },
    { ...ROOMS.hyperbaric, eyebrow: t("Recovery") },
    { ...ROOMS.therapy, eyebrow: t("Recovery") },
    { ...ROOMS.recoveryLounge, eyebrow: t("Amenities"), anchor: "amenities" },
    { ...ROOMS.recoveryShowers, eyebrow: t("Amenities") },
  ];
  return (
    <DetailTemplate
      path="/facilities/recovery"
      hero={<PageHero {...RECOVERY_HERO} variant="stat" facts={["floor", "modalities"].map((id) => statFact(stats, id))} />}
      glance={{
        summary: t("Cold. Heat. Contrast.\nA full recovery level.\nBuilt for camp volume."),
        statement: true,
      }}
      cta={<CtaBand {...FACILITIES_CTA} />}
    >
      <FacilityShowcase slides={slides} label={t("Recovery level")} />
      <aside className="fc-recovery-disclaimer" aria-label={t("Medical disclaimer")}>
        <div className="shell"><p>{c.recovery.disclaimer}</p></div>
      </aside>

      <RowsSection
        id="access-pricing"
        eyebrow={t("Access & pricing")}
        title={t("Use recovery your way.")}
        intro={<>{t("Sauna and ice bath open with the launch offer. Advanced modalities stay marked Planned until the equipment, provider and screening process are ready.")} <Link href={localHref("/membership/price-guide#recovery-pricing")} className="fq-inline">{t("See the full price guide")}</Link>.</>}
        pendingLabel={t("To be confirmed")}
        rows={[
          { label: t("Single session"), value: single ? `${formatPhp(single.price)} ${single.unit}` : t("See price guide") },
          { label: t("Five-session bundle"), value: bundle ? `${formatPhp(bundle.price)} ${bundle.unit}` : t("See price guide") },
          { label: t("Premium membership"), value: premium ? t("{price} per month, including four monthly credits for launch sauna or ice-bath sessions. Planned therapies are included only after confirmation.", { price: formatPhp(premium.price) }) : t("Includes four monthly launch sauna or ice-bath credits; planned therapies remain TBC.") },
          { label: t("How to book"), value: t("Choose Appointment on the booking form and request a recovery slot. Live slot booking opens when operating hours are confirmed.") },
        ]}
      />

      {/* Safety box (benchmark report: Othership, Cedo): general cautions only. Minimum age and session limits are
          owner decisions, shown as "to be confirmed". */}
      <ChecklistSection id="safety" eyebrow={t("Safety first")} title={t("Before heat or cold.")} intro={t("Sauna and cold water are strong stimuli. Read this before your first session.")} items={[
        t("Check with your doctor first if you are pregnant or have a heart condition, high or low blood pressure, or another medical condition."),
        t("Skip the sauna and ice bath after alcohol, or if you feel unwell."),
        t("Drink water before and after, and get out straight away if you feel dizzy, faint or numb."),
        t("Tell a team member at once if you or anyone near you feels unwell."),
        t("Stop the session, alert a team member and call emergency services when symptoms are severe or do not settle."),
        `${t(PROPOSED_SAFETY_STAFF)} (${t("Proposed")})`,
      ]}>
        <p className="ib-note">{c.recovery.disclaimer}</p>
      </ChecklistSection>
      {/* Starter contrast circuit (benchmark report): general guidance with typical industry temperature ranges, not
          BaseCamp equipment settings. Those stay "to be confirmed" below, and staff confirm them on the day. */}
      <TileSection id="contrast-circuit" eyebrow={CONTRAST_CIRCUIT.eyebrow} title={CONTRAST_CIRCUIT.title} intro={CONTRAST_CIRCUIT.intro} items={CONTRAST_CIRCUIT.steps} />
      <RowsSection id="recovery-rules" eyebrow={t("Recovery rules")} title={t("BaseCamp's proposed settings.")} intro={t("Proposed for the owner's sign-off. Staff confirm the settings on the day.")} pendingLabel={t("Proposed")} rows={[
        { label: t("Minimum age"), value: t(PROPOSED_AGES.recovery), pending: true },
        { label: t("Recovery hours"), value: t(PROPOSED_ACCESS_HOURS.recovery), pending: true },
        ...PROPOSED_RECOVERY.map((r) => ({ label: t(r.label), value: t(r.value), pending: true })),
        { label: t("Online booking age"), value: t("You must be 18 or older to request and pay online.") },
      ]} />
    </DetailTemplate>
  );
}
