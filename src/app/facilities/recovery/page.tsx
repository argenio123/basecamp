import type { Metadata } from "next";
import FacilityShowcase, { type ShowcaseSlide } from "@/components/facilities/FacilityShowcase";
import { statFact } from "@/components/facilities/facts";
import { DetailTemplate } from "@/components/nav/PageTemplates";
import { ChecklistSection, RowsSection, TileSection } from "@/components/sections/InfoSections";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import { getSiteContent } from "@/content/get";
import { getData } from "@/i18n/data";
import { alternatesFor } from "@/i18n/paths";
import { t } from "@/i18n/server";

export const metadata: Metadata = {
  title: "Recovery level",
  description: "The BaseCamp CamSur recovery level as designed: sauna and ice bath at launch, with plunge pools, a hyperbaric chamber and therapy rooms planned, plus a recovery lounge, showers and a starter contrast circuit.",
  alternates: alternatesFor("/facilities/recovery"),
};

// Hero stats come from content (home.stats); getSiteContent() is cached, so the page still prerenders.
// Copy comes from getData("facilities") and t() in the page's language (/fil/facilities/recovery reuses this page).
export default async function FacilitiesRecoveryPage() {
  const c = await getSiteContent();
  const stats = c.home.stats.items;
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

      {/* Safety box (benchmark report: Othership, Cedo): general cautions only. Minimum age and session limits are
          owner decisions, shown as "to be confirmed". */}
      <ChecklistSection id="safety" eyebrow={t("Safety first")} title={t("Before heat or cold.")} intro={t("Sauna and cold water are strong stimuli. Read this before your first session.")} items={[
        t("Check with your doctor first if you are pregnant or have a heart condition, high or low blood pressure, or another medical condition."),
        t("Skip the sauna and ice bath after alcohol, or if you feel unwell."),
        t("Drink water before and after, and get out straight away if you feel dizzy, faint or numb."),
        t("Tell a team member at once if you or anyone near you feels unwell."),
      ]}>
        <p className="ib-note">{c.recovery.disclaimer}</p>
      </ChecklistSection>
      {/* Starter contrast circuit (benchmark report): general guidance with typical industry temperature ranges, not
          BaseCamp equipment settings. Those stay "to be confirmed" below, and staff confirm them on the day. */}
      <TileSection id="contrast-circuit" eyebrow={CONTRAST_CIRCUIT.eyebrow} title={CONTRAST_CIRCUIT.title} intro={CONTRAST_CIRCUIT.intro} items={CONTRAST_CIRCUIT.steps} />
      <RowsSection id="recovery-rules" eyebrow={t("Recovery rules")} title={t("Set before opening.")} pendingLabel={t("To be confirmed")} rows={[
        { label: t("Minimum age"), value: t("The youngest age allowed in the sauna and ice bath."), pending: true },
        { label: t("Session limits"), value: t("Time limits and water and air temperatures for each session."), pending: true },
      ]} />
    </DetailTemplate>
  );
}
