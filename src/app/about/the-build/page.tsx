import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import BuildCountdown from "@/components/about/BuildCountdown";
import { DetailTemplate } from "@/components/nav/PageTemplates";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import StatusBadge from "@/components/ui/StatusBadge";
import { formatDateLabel } from "@/content/format";
import { getSiteContent } from "@/content/get";
import type { Availability } from "@/content/types";
import { getData } from "@/i18n/data";
import { alternatesFor } from "@/i18n/paths";
import { getUi, localHref, t } from "@/i18n/server";

export const metadata: Metadata = {
  title: "The Build",
  description: "Follow the build of BaseCamp CamSur in Camarines Sur: construction updates, the road to opening, and what comes next for the training destination.",
  alternates: alternatesFor("/about/the-build"),
};

const pad = (i: number) => String(i + 1).padStart(2, "0");
const i = (n: number) => ({ "--i": n }) as CSSProperties;
/** Status log order: what is open first, then what opens at launch, then later phases. */
const STATUS_ORDER: readonly Availability[] = ["available", "at-launch", "phase-2", "planned"];

// Detail template: hero → statement → Build journal (countdown + dated update rows) → Status log (what is open and
// what is not yet) → Road to opening (Ink board: phase tiles + readiness checklist) → What comes next (rows) → CTA.
// The countdown reads the clock on the client only, so the page stays static. Anchors kept for older links: #build,
// #progress, #vision-ahead. The status log (#status, Club La Santa /renovation pattern) is built only from statuses
// already in the data (facilities in src/data/facilities.ts, recovery modalities and classes in content), so it changes
// when those statuses change; the only date it shows is settings.openingDate, once set.
export default async function AboutBuildPage() {
  const c = await getSiteContent();
  const { ABOUT_CTA, ABOUT_GLANCE, BUILD, BUILD_HERO, VISION_AHEAD } = getData("about");
  const b = c.home.build;
  const phase = c.settings.launchPhase;
  const live = phase === "live";
  const updates = c.story.buildUpdates;
  const opening = c.settings.openingDate ? formatDateLabel(c.settings.openingDate) : "";
  const headTitle = live ? b.liveTitle || BUILD.title : b.title || BUILD.title;
  const headIntro = live ? b.liveBody : b.intro;

  const phases = [
    { label: t("Vision & planning"), state: "complete" },
    { label: t("Construction"), state: phase === "pre-launch" ? "current" : "complete" },
    { label: t("Soft opening"), state: phase === "soft-opening" ? "current" : live ? "complete" : "upcoming" },
    { label: t("Open doors"), state: live ? "current" : "upcoming" },
  ] as const;
  const STATE_LABEL = { complete: t("Done"), current: t("Now"), upcoming: t("Next") };
  const bookable = c.schedule.timetable.filter((slot) => slot.status !== "tba").length;
  const readiness = [
    { label: t("Design direction"), note: t("Published"), ready: true },
    { label: t("Facility renders"), note: t("Published"), ready: true },
    { label: t("Opening date"), note: opening || t("To be announced"), ready: Boolean(opening) },
    { label: t("Coach line-up"), note: c.people.coaches.length > 0 ? t("{count} announced", { count: c.people.coaches.length }) : t("In preparation"), ready: c.people.coaches.length > 0 },
    // Ready only once a session has a real status (open, full or invite-only); a timetable of "tba" slots is the sample week.
    { label: t("Bookable timetable"), note: bookable > 0 ? t("{count} sessions listed", { count: bookable }) : c.schedule.timetable.length > 0 ? t("Sample week only") : t("In preparation"), ready: bookable > 0 },
  ];

  // Status log: every facility space, recovery modality and class grouped by its current status.
  const { ARRIVAL, TRAINING, SOCIAL } = getData("facilities");
  const facilities = [...ARRIVAL.items, ...TRAINING.zones, ...TRAINING.planned, ...SOCIAL.items]
    .flatMap((f) => (f.availability ? [{ title: f.title, availability: f.availability }] : []));
  const areas = [
    { label: t("Facilities"), items: facilities },
    { label: t("Recovery"), items: c.recovery.modalities },
    { label: t("Classes"), items: c.programmes.programmes },
  ];
  const STATUS_TITLE: Record<Availability, string> = { available: t("Open now"), "at-launch": t("Opening at launch"), "phase-2": t("After opening: phase 2"), planned: t("Planned, not scheduled") };
  const statusLog = STATUS_ORDER.map((availability) => {
    const groups = areas
      .map((a) => ({ label: a.label, titles: a.items.filter((item) => item.availability === availability).map((item) => item.title) }))
      .filter((g) => g.titles.length > 0);
    const when = availability === "available" ? "" : availability === "at-launch" && opening ? t("Opening {date}", { date: opening }) : t("Date to be announced");
    return { availability, groups, when, count: groups.reduce((n, g) => n + g.titles.length, 0) };
  });

  return (
    <DetailTemplate
      path="/about/the-build"
      hero={<PageHero title={BUILD_HERO.title} intro={BUILD_HERO.intro} image={BUILD_HERO.image} imageAlt={BUILD_HERO.imageAlt} />}
      glance={{ summary: ABOUT_GLANCE.build, statement: true }}
      cta={<CtaBand title={ABOUT_CTA.title} body={ABOUT_CTA.body} label={c.settings.founding.enabled ? c.settings.founding.ctaLabel || undefined : undefined} href={c.settings.founding.enabled ? "/membership/founding" : "/contact"} />}
    >
      <section id="build" className="section sd-ev">
        <div className="shell">
          <div className="sd-tt-head sd-tt-head-light" data-reveal>
            <div><p className="sd-tt-eyebrow">{t("Build journal")}</p><h2>{headTitle}</h2></div>
            <div className="bd-head-side">
              <p>{headIntro ? `${headIntro} ` : ""}{BUILD.line}</p>
              {b.enabled && (live
                ? <Link href={localHref("/schedule/book")} className="vt-who-cta">{getUi().labels.phase.live.ctaLabel}</Link>
                : <div className="bd-countdown"><BuildCountdown openingDate={c.settings.openingDate} /></div>)}
            </div>
          </div>
          {b.enabled && b.launchVideoUrl && <video className="ab-build-video" controls preload="none" poster="/images/hero/hero-training.webp" src={b.launchVideoUrl} data-reveal />}
          {updates.length > 0 && (
            <ol className="sd-ev-rows" data-reveal="stagger">
              {updates.map((u, n) => (
                <li key={u.id} className="sd-ev-row sd-ev-row-static ab3-row" style={i(n)}>
                  <div>
                    <span className="sd-ev-when"><strong>{pad(n)}</strong><small>{u.date ? formatDateLabel(u.date) : u.tag}</small></span>
                    <span className="sd-ev-body">
                      <span className="sd-ev-title">{u.title}</span>
                      <span className="sd-ev-desc">{u.body}</span>
                    </span>
                    {u.tag && <span className="bd-tag">{u.tag}</span>}
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      <section id="status" className="section sd-ev sd-ev-band">
        <div className="shell">
          <div className="sd-tt-head sd-tt-head-light" data-reveal>
            <div><p className="sd-tt-eyebrow">{t("Status log")}</p><h2>{t("What's open. What's not yet.")}</h2></div>
            <p>{t("Every space, recovery service and class, with the status it has today. Nothing is marked open until it is.")}</p>
          </div>
          <ol className="sd-ev-rows" aria-label={t("Status log")} data-reveal="stagger">
            {statusLog.map((s, n) => (
              <li key={s.availability} className="sd-ev-row sd-ev-row-static ab3-row" data-availability={s.availability} style={i(n)}>
                <div>
                  <span className="sd-ev-when"><strong aria-hidden="true">{String(s.count).padStart(2, "0")}</strong>{s.when && <small>{s.when}</small>}</span>
                  <span className="sd-ev-body">
                    <span className="sd-ev-title">{STATUS_TITLE[s.availability]}<span className="sr-only"> ({t("{count} in this group", { count: s.count })})</span></span>
                    {s.groups.length > 0
                      ? s.groups.map((g) => <span key={g.label} className="sd-ev-desc"><b>{g.label}:</b> {g.titles.join(" · ")}</span>)
                      : <span className="sd-ev-desc">{s.availability === "available" ? t("Nothing is open yet.") : t("Nothing in this group right now.")}</span>}
                  </span>
                  <StatusBadge availability={s.availability} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="progress" className="section sd-ev sd-ev-dark">
        <div className="shell">
          <div className="sd-tt-head" data-reveal>
            <div><p className="sd-tt-eyebrow">{t("Road to opening")}</p><h2>{t("What's done. What's next.")}</h2></div>
            <p>{t("Progress is shown as real milestones, not an invented percentage. This board updates as dates, coaches, and sessions are published.")}</p>
          </div>
          <div className="sd-ev-board bd-board">
            <ol className="sd-ev-tiles bd-phases" aria-label={t("Build phases")} data-reveal="stagger">
              {phases.map((p, n) => (
                <li key={p.label} data-state={p.state}>
                  <span className="sd-ev-num">{pad(n)}</span>
                  <h3>{p.label}</h3>
                  <span className="bd-state">{STATE_LABEL[p.state]}</span>
                </li>
              ))}
            </ol>
            <ul className="bd-checks" aria-label={t("Opening readiness")} data-reveal="stagger">
              {readiness.map((r) => (
                <li key={r.label} data-ready={r.ready ? "true" : "false"}>
                  <i aria-hidden="true" />
                  <strong>{r.label}</strong>
                  <span>{r.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="vision-ahead" className="section sd-ev sd-ev-band">
        <div className="shell">
          <div className="sd-tt-head sd-tt-head-light" data-reveal>
            <div><p className="sd-tt-eyebrow">{t("What comes next")}</p><h2>{VISION_AHEAD.title}</h2></div>
            <p>{VISION_AHEAD.closing}</p>
          </div>
          <ol className="sd-ev-rows" data-reveal="stagger">
            {VISION_AHEAD.aspirations.map((a, n) => (
              <li key={a.title} className="sd-ev-row sd-ev-row-static ab3-row" style={i(n)}>
                <div>
                  <span className="sd-ev-when"><strong>{pad(n)}</strong><small>{t("Goal")}</small></span>
                  <span className="sd-ev-body"><span className="sd-ev-title">{a.title}</span><span className="sd-ev-desc">{a.body}.</span></span>
                </div>
              </li>
            ))}
            {VISION_AHEAD.beyond.map((a, n) => (
              <li key={a.title} className="sd-ev-row sd-ev-row-static ab3-row" style={i(n + VISION_AHEAD.aspirations.length)}>
                <div>
                  <span className="sd-ev-when"><strong>{pad(n + VISION_AHEAD.aspirations.length)}</strong><small>{VISION_AHEAD.beyondTitle}</small></span>
                  <span className="sd-ev-body"><span className="sd-ev-title">{a.title}</span><span className="sd-ev-desc">{a.body}</span></span>
                  <StatusBadge availability="planned" />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </DetailTemplate>
  );
}
