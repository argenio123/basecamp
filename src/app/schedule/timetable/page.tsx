import type { Metadata } from "next";
import Link from "next/link";
import { DetailTemplate } from "@/components/nav/PageTemplates";
import Timetable, { type TimetableEntry } from "@/components/schedule/Timetable";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import { getSiteContent } from "@/content/get";
import { PROPOSED_OPENING_DATE } from "@/data/proposed";
import { getData } from "@/i18n/data";
import { alternatesFor } from "@/i18n/paths";
import { getUi, localHref, t } from "@/i18n/server";

const PATH = "/schedule/timetable";

export const metadata: Metadata = {
  title: "Proposed weekly timetable",
  description: "The proposed week at BaseCamp CamSur from the proposed opening day, Saturday 6 March 2027: class times, zones, levels and places, for the owner's sign-off. Coaches TBA.",
  alternates: alternatesFor(PATH),
};

// Static under cacheComponents: reads only the cached getSiteContent(). Moved from the /schedule overview (#timetable).
// /fil/schedule/timetable reuses this page (src/i18n/README.md): content, t() and getData() follow the request locale.
export default async function TimetablePage() {
  const c = await getSiteContent();
  const s = c.schedule;
  const phase = c.settings.launchPhase;
  const notice = s.notice || getUi().labels.phase[phase].scheduleNotice;
  // Weekday names, session categories and the caption for the client timetable, in the page's language.
  const { SLOT_CATEGORY_LABEL, TIMETABLE_CAPTION, WEEKDAY_LABEL } = getData("programs-static");

  // Each session carries its programme's zone and level (no coach is published yet: cards show "Coach TBA").
  const entries: TimetableEntry[] = s.timetable.map((slot) => {
    const programme = c.programmes.programmes.find((p) => p.slug === slot.programmeSlug);
    return { ...slot, zone: programme?.spaces[0]?.label, level: programme?.level.split(":")[0] };
  });

  return (
    <DetailTemplate
      path={PATH}
      hero={<PageHero variant="compact" title={phase === "live" ? t("Find your rhythm.") : t("The proposed week.")} intro={phase === "live" ? t("Browse the week, filter your session, and request a place.") : t("Proposed class times and places from the proposed opening day, Saturday 6 March 2027. Coaches are announced before opening.")} image="/images/schedule/generated/timetable-class-briefing.webp" imageAlt={t("Coach briefing gym members beside a weekly session board and wall clock")} imagePosition="72% center" />}
      glance={{ summary: phase === "live" ? t("Pick your day.\nFilter your session.\nRequest your place.") : t("23 sessions a week.\nProposed times and places.\nCoaches TBA."), statement: true }}
      cta={<CtaBand eyebrow={t("Early members")} label={getUi().labels.phase[phase].ctaLabel} />}
    >
      <section className="section sd-band sd-tt" id="timetable">
        <div className="shell">
          <div className="sd-tt-head" data-reveal>
            <div>
              <p className="sd-tt-eyebrow">{t("Weekly timetable")}</p>
              <h2>{phase === "live" ? t("This week at BaseCamp.") : t("Proposed week: from Saturday 6 March 2027.")}</h2>
            </div>
            <p>{phase === "live" ? t("Pick a day, filter your session, and reserve in two taps.") : t("Pick a day, filter your session, and request a place. Times and places are proposed until the owner confirms them.")}</p>
          </div>
          <Timetable
            slots={entries}
            status={notice}
            statusHref={localHref("/schedule/book")}
            statusLabel={getUi().labels.phase[phase].bookingSubmit}
            labels={{ weekday: WEEKDAY_LABEL, category: SLOT_CATEGORY_LABEL, caption: TIMETABLE_CAPTION }}
            opening={phase === "live" ? undefined : PROPOSED_OPENING_DATE}
          />
          <p className="pr-rules-line">{t("Booking, cancellation and waitlist terms:")} <Link href={localHref("/membership/policies")}>{t("Booking rules")}</Link></p>
        </div>
      </section>
    </DetailTemplate>
  );
}
