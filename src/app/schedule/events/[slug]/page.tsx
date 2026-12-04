import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import RaceSignupForm from "@/components/schedule/RaceSignupForm";
import PageHero from "@/components/sections/PageHero";
import { getSiteContent } from "@/content/get";
import { PROPOSED_RACES, raceDates, type ProposedRace } from "@/data/proposed";
import { DATE_LOCALE } from "@/i18n/config";
import { alternatesFor } from "@/i18n/paths";
import { getLocale, localHref } from "@/i18n/server";
import { fmt } from "@/i18n/ui";
import { RACE_UI } from "@/i18n/ui-sections/races";
import { pesoLabel } from "@/lib/bookings/types";
import "@/styles/race-pages.css";

type Params = { slug: string };

export const ensureStatic = "navigation";
export const instant = false;

export function generateStaticParams(): Params[] {
  return PROPOSED_RACES.map((r) => ({ slug: r.slug }));
}

/** The race and its title / description (site content, already in the request locale). */
async function load(slug: string, locale = getLocale()) {
  const race = PROPOSED_RACES.find((r) => r.slug === slug);
  if (!race) return null;
  const [content, contentEn] = await Promise.all([getSiteContent(locale), getSiteContent("en")]);
  const event = content.schedule.events.find((e) => e.id === race.eventId);
  const eventEn = contentEn.schedule.events.find((e) => e.id === race.eventId);
  return event && eventEn ? { race, event, titleEn: eventEn.title } : null;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const found = await load(slug);
  if (!found) return { title: RACE_UI[getLocale()].page.eyebrow };
  return { title: found.event.title, description: found.event.description, alternates: alternatesFor(`/schedule/events/${slug}`) };
}

const at = (iso: string, hhmm: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  const [h, min] = hhmm.split(":").map(Number);
  return new Date(y, m - 1, d, h, min);
};

function placesLine(race: ProposedRace, ui: (typeof RACE_UI)["en"]["page"]) {
  if (race.team) return fmt(ui.placesTeams, { teams: race.team.teams, min: race.team.min, max: race.team.max, n: race.places });
  if (race.heats) return fmt(ui.placesHeats, { n: race.places, heats: race.heats.count, size: race.heats.size });
  return fmt(ui.placesSolo, { n: race.places });
}

/**
 * One page per race (4 Dec 2026): date, time, entry price, format, level, places, what's included and a sign-up
 * form. Every fact is proposed (src/data/proposed.ts PROPOSED_RACES) and labelled so on the page. Statically
 * prerendered per slug; the other languages reuse this page (src/app/<locale>/schedule/events/[slug]).
 */
export default async function RacePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const locale = getLocale();
  const found = await load(slug, locale);
  if (!found) notFound();
  const { race, event, titleEn } = found;
  const ui = RACE_UI[locale];
  const p = ui.page;
  const copy = ui.races[race.slug];
  const dl = DATE_LOCALE[locale];
  const dates = raceDates(race);
  const longDate = (iso: string) => at(iso, "00:00").toLocaleDateString(dl, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const clock = (hhmm: string) => at(race.first, hhmm).toLocaleTimeString(dl, { hour: "numeric", minute: "2-digit" });
  const others = PROPOSED_RACES.filter((r) => r.slug !== race.slug);
  const content = await getSiteContent(locale);
  const otherTitle = (r: ProposedRace) => content.schedule.events.find((e) => e.id === r.eventId)?.title ?? r.slug;

  const facts = [
    { label: p.dateLabel, value: longDate(dates[0]), note: p.repeat[race.repeat] },
    { label: p.timeLabel, value: `${clock(race.start)} – ${clock(race.end)}` },
    { label: p.entry, value: `${p.members}: ${race.memberPrice ? pesoLabel(race.memberPrice * 100) : p.free}`, note: `${p.nonMembers}: ${fmt(p.dayPass, { price: pesoLabel(race.nonMemberPrice * 100) })}` },
    { label: p.format, value: copy?.format ?? "" },
    { label: p.level, value: copy?.level ?? "" },
    { label: p.places, value: placesLine(race, p) },
  ];

  return (
    <>
      <PageHero variant="compact" eyebrow={p.eyebrow} title={event.title} intro={event.description}
        image="/images/schedule/generated/gym-competition-night.webp" imageAlt={event.title} />

      <section className="section rc-facts" aria-labelledby="rc-facts-title">
        <div className="shell">
          <div className="rc-head" data-reveal>
            <p className="rc-eyebrow"><span className="rc-proposed">{p.proposed}</span>{p.proposedNote}</p>
            <h2 id="rc-facts-title">{p.factsTitle}</h2>
          </div>
          <dl className="rc-grid" data-reveal="stagger">
            {facts.map((f) => (
              <div key={f.label} className="rc-fact">
                <dt>{f.label}</dt>
                <dd>{f.value}{f.note && <small>{f.note}</small>}</dd>
              </div>
            ))}
          </dl>
          <div className="rc-columns">
            {copy && (
              <div className="rc-box" data-reveal>
                <h3>{p.includedTitle}</h3>
                <ul className="rc-list">{copy.includes.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            )}
            {dates.length > 1 && (
              <div className="rc-box" data-reveal data-reveal-delay="short">
                <h3>{p.nextDates}</h3>
                <ul className="rc-list rc-dates">{dates.map((d) => <li key={d}><time dateTime={`${d}T${race.start}`}>{longDate(d)}</time></li>)}</ul>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section rc-signup" id="sign-up" aria-labelledby="rc-signup-title">
        <div className="shell rc-signup-grid">
          <div className="rc-signup-copy" data-reveal>
            <p className="rc-eyebrow">{p.signupEyebrow}</p>
            <h2 id="rc-signup-title">{p.signupTitle}</h2>
            <p>{p.signupLead}</p>
            <p className="rc-links">
              <Link href={localHref("/schedule/events")}>{p.allEvents}</Link>
            </p>
            {others.length > 0 && (
              <div className="rc-others">
                <p className="rc-eyebrow">{p.otherRaces}</p>
                <ul>{others.map((r) => <li key={r.slug}><Link href={localHref(`/schedule/events/${r.slug}`)}>{otherTitle(r)}</Link></li>)}</ul>
              </div>
            )}
          </div>
          <RaceSignupForm slug={race.slug} titleEn={titleEn} dates={dates} start={race.start} team={race.team ? { min: race.team.min, max: race.team.max } : undefined} />
        </div>
      </section>
    </>
  );
}
