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
  description: "Eight planned HYROX-style station-class concepts at BaseCamp CamSur. Final class formats, coaches, tracking details and times are TBC.",
  alternates: alternatesFor("/classes"),
};

const START_HERE = ["foundations", "crossfit-group", "open-gym"];

// Progression path (benchmark "reach 9", Programmes). Times and sizes are the PROPOSED ones in defaults.ts / proposed.ts.
const PATH_STEPS = [
  { title: "Foundations", body: "Proposed: 4 sessions of 45 minutes for up to 8 people. Learn the movements, the stations and how to scale.", href: "/classes#start-here", link: "About Foundations" },
  { title: "Coached group class", body: "CrossFit-style, 60 minutes, up to 16 people. Every session is scaled to your level.", href: "/schedule/timetable", link: "See the proposed times" },
  { title: "HYROX-style station classes", body: "Two race stations plus running in each class, up to 12 people, 45–60 minutes.", href: "/classes#station-guide", link: "The eight stations" },
  { title: "Race prep", body: "The Saturday HYROX-style simulation for up to 20, then the monthly time trial and the proposed Opening Race on 27 March 2027.", href: "/schedule/events", link: "See the events" },
];

export default async function ProgramsPage() {
  const c = await getSiteContent();
  const { WORKOUT_GROUPS, WORKOUT_TYPES } = getData("workout-types");
  // Station classes in the same list-plus-photo layout as Membership categories and Schedule "Events & booking".
  const group = WORKOUT_GROUPS[0];
  const stationTypes = group.slugs
    .map((slug) => WORKOUT_TYPES.find((item) => item.slug === slug))
    .filter((item): item is WorkoutType => item !== undefined);
  const stations = stationTypes.map(({ slug, title, description, image, imageAlt }) => ({ href: localHref(`/classes/styles/${slug}`), label: title, summary: description, image, imageAlt }));
  // "Start here": the beginner on-ramp, planned group class and open gym
  // (programme content, admin-editable and translated in fil/content.ts).
  const start = START_HERE.flatMap((slug) => c.programmes.programmes.filter((p) => p.slug === slug))
    .map((p, i) => ({
      title: p.title, tag: p.level.split(":")[0], body: p.summary, points: [p.format, p.whatToExpect],
      ...(i === 0 ? { href: localHref("/schedule/book?service=class"), link: t("Request a first session") } : {}),
    }));

  return (
    <OverviewTemplate
      path="/classes"
      hero={<ClassesEditorialHero chapter="00" eyebrow={t("Classes")} title={t("Built to perform.")} intro={t("Eight planned stations. Final class formats, coaches and tracking details are TBC.")} image="/images/programs/classes-hero.jpg" imageAlt={t("Athlete doing dumbbell lunges while a coach sets up a barbell in a brick-and-concrete gym")} variant="overview" minimalMeta fullImage />}
      glance={{
        summary: t("Eight HYROX-style concepts.\nClass formats and coaches TBC.\nTimes TBC."),
        statement: true,
      }}
      cards={false}
      quote={false}
      marquee={false}
      cta={<CtaBand eyebrow={t("Early members")} label={getUi().labels.phase[c.settings.launchPhase].ctaLabel} className="pr-cta-expanded" />}
    >
      {start.length > 0 && <TileSection id="start-here" eyebrow={t("Start here")} title={t("New to this? Start with Foundations.")} intro={t("Three ways in: a beginner on-ramp, coached group sessions and open gym. Times are proposed on the timetable; coaches TBA.")} items={start} />}
      <TileSection id="your-path" eyebrow={t("Your path")} title={t("From first session to race day.")} intro={t("Four steps, each with a proposed weekly time on the timetable. Move up when your coach says you are ready.")} items={PATH_STEPS.map((s, i) => ({ title: t(s.title), tag: t("Step {n}", { n: i + 1 }), body: t(s.body), href: localHref(s.href), link: t(s.link) }))} />
      <div id="workout-types">
        <ScheduleExplore eyebrow={t("Classes")} title={group.title} intro={group.description} items={stations} />
      </div>
      <StationGuide stations={stationTypes} />
    </OverviewTemplate>
  );
}
