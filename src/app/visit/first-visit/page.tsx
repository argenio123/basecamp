import type { Metadata } from "next";
import { DetailTemplate } from "@/components/nav/PageTemplates";
import { ChecklistSection, RowsSection, TileSection } from "@/components/sections/InfoSections";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import { PROPOSED_ACCESS_HOURS, PROPOSED_AGES } from "@/data/proposed";
import { getSiteContent } from "@/content/get";
import { alternatesFor } from "@/i18n/paths";
import { localHref, t } from "@/i18n/server";

const PATH = "/visit/first-visit";

export const metadata: Metadata = {
  title: "Your first visit",
  description: "How a first visit to BaseCamp CamSur is planned to work: five steps from booking to recovery, what to bring, and the details confirmed before opening.",
  alternates: alternatesFor(PATH),
};

// First-visit guide (benchmark report: Othership /first-timers, Unit 27 #visit). Only what the site already says:
// requests are confirmed by the team, beginners start with Foundations, sauna and ice bath are the launch recovery.
// Hours, minimum age, parking and any free trial are owner decisions, shown as "to be confirmed" rows.
// Static: reads only the cached getSiteContent(). /fil/visit/first-visit reuses this page.
export default async function FirstVisitPage() {
  const c = await getSiteContent();
  const tbc = t("To be confirmed");

  const steps = [
    { title: t("Send a request"), body: t("Choose a class, a recovery session or a day pass. The team confirms your time by email or phone."), href: localHref("/schedule/book"), link: t("Book a session") },
    { title: t("Check in"), body: t("Arrive a little early and check in at the lobby, so you start on time.") },
    { title: t("Tell your coach"), body: t("Mention any injury, medical condition or pregnancy before you train.") },
    { title: t("Start at your level"), body: t("New to this kind of training? Start with Foundations, where every movement is scaled to you."), href: localHref("/classes#start-here"), link: t("Where beginners start") },
    { title: t("Cool down and recover"), body: t("Finish with the sauna or ice bath, then rest before you head out.") },
  ];

  return (
    <DetailTemplate
      path={PATH}
      hero={<PageHero title={t("Your first visit.")} intro={t("What a first visit is planned to look like, from booking to recovery. Details are confirmed before opening.")} image="/images/schedule/generated/timetable-class-briefing.webp" imageAlt={t("Coach briefing gym members beside a weekly session board and wall clock")} imagePosition="72% center" />}
      glance={{ summary: t("Book ahead.\nTell your coach.\nTrain, then recover."), statement: true }}
      cta={<CtaBand eyebrow={t("First visit")} title={t("Ready when you are.")} label={t("Book a session")} href="/schedule/book" />}
    >
      <TileSection id="steps" eyebrow={t("Five steps")} title={t("How a first visit works.")} intro={t("The plan for opening. The team confirms every booking by email or phone.")} items={steps} />

      <ChecklistSection id="bring" eyebrow={t("What to bring")} title={t("Pack light.")} items={[
        t("Training shoes and clothes you can move in"),
        t("A water bottle"),
        t("A towel"),
        t("A change of clothes if you plan to shower"),
      ]} />

      <RowsSection id="to-confirm" eyebrow={t("Proposed before opening")} title={t("Hours, ages and what is still open.")} intro={t("Hours and ages are proposed for the owner's sign-off. Parking and any free first class are still to be confirmed.")} pendingLabel={t("Proposed")} rows={[
        { label: t("Opening hours"), value: t(PROPOSED_ACCESS_HOURS.openGym), pending: true },
        { label: t("Coach on the floor"), value: t(PROPOSED_ACCESS_HOURS.staffed), pending: true },
        { label: t("Minimum age"), value: `${t(PROPOSED_AGES.training)} ${t(PROPOSED_AGES.recovery)}`, pending: true },
        { label: t("Parking"), value: `${tbc}: ${t("where to park inside the Capitol Complex.")}` },
        { label: t("Free first class or trial"), value: `${tbc}: ${t("whether a first class or trial day is offered, and for whom.")}` },
        { label: t("Health and recovery"), value: c.recovery.disclaimer },
      ]} />
    </DetailTemplate>
  );
}
