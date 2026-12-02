import type { Metadata } from "next";
import { OverviewTemplate } from "@/components/nav/PageTemplates";
import ClassesEditorialHero from "@/components/programs/ClassesEditorialHero";
import StationGuide from "@/components/programs/StationGuide";
import ScheduleExplore from "@/components/schedule/ScheduleExplore";
import CtaBand from "@/components/sections/CtaBand";
import { TileSection } from "@/components/sections/InfoSections";
import { getSiteContent } from "@/content/get";
import type { WorkoutType } from "@/data/workout-types";
import { getData } from "@/i18n/data";
import { alternatesFor } from "@/i18n/paths";
import { getUi, localHref, t } from "@/i18n/server";

export const metadata: Metadata = {
  title: "Classes",
  description: "Eight coach-led HYROX-style station classes at BaseCamp CamSur: SkiErg, sled push, sled pull, burpee broad jumps, row, farmers carry, sandbag lunges, and wall balls.",
  alternates: alternatesFor("/classes"),
};

const START_HERE = ["foundations", "crossfit-group", "open-gym"];

export default async function ProgramsPage() {
  const c = await getSiteContent();
  const { WORKOUT_GROUPS, WORKOUT_TYPES } = getData("workout-types");
  // Station classes in the same list-plus-photo layout as Membership categories and Schedule "Events & booking".
  const group = WORKOUT_GROUPS[0];
  const stationTypes = group.slugs
    .map((slug) => WORKOUT_TYPES.find((item) => item.slug === slug))
    .filter((item): item is WorkoutType => item !== undefined);
  const stations = stationTypes.map(({ slug, title, description, image, imageAlt }) => ({ href: localHref(`/classes/styles/${slug}`), label: title, summary: description, image, imageAlt }));
  // "Start here": the beginner on-ramp, then the coached group class and open gym most members will buy
  // (programme content, admin-editable and translated in fil/content.ts).
  const start = START_HERE.flatMap((slug) => c.programmes.programmes.filter((p) => p.slug === slug))
    .map((p, i) => ({
      title: p.title, tag: p.level.split(":")[0], body: p.summary, points: [p.format, p.whatToExpect],
      ...(i === 0 ? { href: localHref("/schedule/book?service=class"), link: t("Request a first session") } : {}),
    }));

  return (
    <OverviewTemplate
      path="/classes"
      hero={<ClassesEditorialHero chapter="00" eyebrow={t("Classes")} title={t("Built to perform.")} intro={t("Eight stations. Every session coach-led. Every result tracked.")} image="/images/programs/classes-hero.jpg" imageAlt={t("Athlete doing dumbbell lunges while a coach sets up a barbell in a brick-and-concrete gym")} variant="overview" minimalMeta fullImage />}
      glance={{
        summary: t("Eight HYROX-style stations.\nCoached classes from opening,\nscaled to your level."),
        statement: true,
      }}
      cards={false}
      quote={false}
      marquee={false}
      cta={<CtaBand eyebrow={t("Early members")} label={getUi().labels.phase[c.settings.launchPhase].ctaLabel} className="pr-cta-expanded" />}
    >
      {start.length > 0 && <TileSection id="start-here" eyebrow={t("Start here")} title={t("New to this? Start with Foundations.")} intro={t("Three ways in: a beginner on-ramp, the coached group class, and open gym once you train on your own.")} items={start} />}
      <div id="workout-types">
        <ScheduleExplore eyebrow={t("Classes")} title={group.title} intro={group.description} items={stations} />
      </div>
      <StationGuide stations={stationTypes} />
    </OverviewTemplate>
  );
}
