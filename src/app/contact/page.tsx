import type { Metadata } from "next";
import Link from "next/link";
import { Suspense, type CSSProperties } from "react";
import InterestForm, { type InquiryTopics, type ProgrammeOption } from "@/components/forms/InterestForm";
import ProgramInterestForm from "@/components/forms/ProgramInterestForm";
import ReplyPromise from "@/components/forms/ReplyPromise";
import EarlyAccessLink from "@/components/members/EarlyAccessLink";
import ScheduleExplore from "@/components/schedule/ScheduleExplore";
import PageHero from "@/components/sections/PageHero";
import AtAGlance from "@/components/ui/AtAGlance";
import { INTEREST_OPTIONS } from "@/content/constants";
import { getSiteContent } from "@/content/get";
import { directionsUrl, messengerUrl, whatsappUrl } from "@/data/brand";
import { WORKOUT_GROUPS } from "@/data/workout-types";
import { getData } from "@/i18n/data";
import { alternatesFor } from "@/i18n/paths";
import { getUi, localHref, t } from "@/i18n/server";

// i18n (src/i18n/README.md): /fil/contact reuses this page; static title/description are translated by phrase lookup.
export const metadata: Metadata = {
  title: "Contact",
  description: "Email, call, or message BaseCamp CamSur, find the address and hours, get quick answers, and follow us on social media.",
  alternates: alternatesFor("/contact"),
};

const pad = (n: number) => String(n + 1).padStart(2, "0");

/** Self-serve answers before writing in, shown in the list + photo layout used on Schedule, Visit, and About. */
const QUICK_ANSWERS = [
  { href: "/about/faq", label: "FAQ", summary: "Class-pack validity, guest passes, freezes, and cancellations.", image: "/images/programs/stations/row.jpg", imageAlt: "Athlete on a rowing machine" },
  { href: "/membership/price-guide", label: "Price guide", summary: "Passes, recovery, camps, and team bookings with starting prices.", image: "/images/programs/stations/farmers-carry.jpg", imageAlt: "Athlete carrying kettlebells" },
  { href: "/schedule/timetable", label: "Weekly timetable", summary: "This week's classes by day, with a request button on every session.", image: "/images/programs/stations/wall-ball-squat.jpg", imageAlt: "Athlete throwing a wall ball" },
  { href: "/visit", label: "Plan your visit", summary: "Camps, trips, extended stays, and how to find BaseCamp in Pili.", image: "/images/facilities/facility-front.jpg", imageAlt: "Front approach of BaseCamp CamSur" },
];

type ContactIconName = "access" | "email" | "phone" | "chat" | "messenger" | "location" | "hours";
type Line = { label: string; value: string; icon: ContactIconName; href?: string; action?: string; external?: boolean; earlyAccess?: boolean };

function ContactIcon({ name }: { name: ContactIconName }) {
  return (
    <svg className="ct11-card-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === "access" && <path d="M13.5 2 5 13h6l-1 9 9-12h-6l.5-8Z" />}
      {name === "email" && <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>}
      {name === "phone" && <path d="M8.2 3H5.4A2.4 2.4 0 0 0 3 5.4C3 14 10 21 18.6 21a2.4 2.4 0 0 0 2.4-2.4v-2.8l-4.1-1.2-1.2 2.2a14.3 14.3 0 0 1-8.5-8.5l2.2-1.2L8.2 3Z" />}
      {name === "chat" && <><path d="M21 11.5a8.4 8.4 0 0 1-9 8.5 9.7 9.7 0 0 1-4-.9L3 21l1.7-4.4A8.7 8.7 0 0 1 3 11.5 8.5 8.5 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5Z" /><path d="M8 12h.01M12 12h.01M16 12h.01" /></>}
      {name === "messenger" && <><path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.4 6.4V21l3.1-1.7c.8.2 1.6.3 2.5.3 5 0 9-3.7 9-8.3S17 3 12 3Z" /><path d="m7.5 13.6 3.2-3.4 2.4 2.2 3.4-3.6" /></>}
      {name === "location" && <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>}
      {name === "hours" && <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>}
    </svg>
  );
}

/**
 * Contact page (no map): hero → statement → Direct lines action cards → inquiry form (#inquiry) → Quick answers
 * (list + photo) → Follow us (Ink tiles). `#enquire` stays on the direct-lines section so older links land on the
 * contact details. The form reads ?interest=, ?program= and ?enquiry= on the client (ProgramInterestForm), so the page
 * stays prerendered; a link that preselects something (events, class pages, testing, corporate brief) scrolls to it.
 */
export default async function ContactPage() {
  const c = await getSiteContent();
  const { contact, socials } = c.settings;
  const whatsapp = whatsappUrl(contact.phoneE164, t("Hi BaseCamp CamSur, I have a quick question."));
  // Messenger only when a Facebook page is set in settings.socials (m.me/<page>).
  const messenger = messengerUrl(socials);
  // Form options: the featured programmes plus the 8 station classes, so a class link (?program= or ?interest=<slug>)
  // keeps its class. Station classes count as HYROX-style interest.
  const { WORKOUT_TYPES } = getData("workout-types");
  const stationSlugs: readonly string[] = WORKOUT_GROUPS.find((g) => g.id === "stations")?.slugs ?? [];
  const programmes: ProgrammeOption[] = [
    ...c.programmes.featured.map((p) => ({ slug: p.slug, title: p.title, interest: p.interest })),
    ...WORKOUT_TYPES.filter((w) => stationSlugs.includes(w.slug)).map((w) => ({ slug: w.slug, title: w.title, interest: "hyrox" as const })),
  ];
  const topics: InquiryTopics = { heading: t("You asked about"), labels: Object.fromEntries(INTEREST_OPTIONS.map((o) => [o.value, t(o.label)])) };
  const replyPromise = <ReplyPromise className="ct-success-time" whatsappHref={whatsapp} messengerHref={messenger} />;
  const newTab = getUi().common.opensNewTab;
  const address = contact.addressLines.join(", ");
  const follow = socials.filter((s) => s.url);

  const lines = [
    { label: t("Early access"), value: t("Priority updates"), icon: "access", action: t("Join now"), earlyAccess: true },
    contact.email && { label: t("Email"), value: contact.email, icon: "email", href: `mailto:${contact.email}`, action: t("Send email") },
    contact.phoneDisplay && { label: t("Phone"), value: contact.phoneDisplay, icon: "phone", href: `tel:${contact.phoneE164 || contact.phoneDisplay}`, action: t("Call now") },
    whatsapp && { label: t("WhatsApp"), value: contact.phoneDisplay, icon: "chat", href: whatsapp, action: t("Open chat"), external: true },
    messenger && { label: t("Messenger"), value: messenger.replace(/^https:\/\//, ""), icon: "messenger", href: messenger, action: t("Open chat"), external: true },
    address && { label: t("Address"), value: address, icon: "location", href: contact.mapsQuery ? directionsUrl(contact.mapsQuery) : undefined, action: contact.mapsQuery ? t("Directions") : undefined, external: true },
    contact.hours && { label: t("Hours"), value: contact.hours, icon: "hours", href: localHref("/schedule"), action: t("Schedule") },
  ].filter(Boolean) as Line[];
  // 7 cards (with Messenger): the last one takes a full row, so the 3- and 2-column grids stay even.
  const spanLast = lines.length % 6 === 1;
  return <>
    <PageHero variant="compact" title={t("Let's connect.")} intro={t("Email, call, or message us. We reply within one business day.")} image="/images/facilities/facility-landscape.jpg" imageAlt={t("BaseCamp CamSur set within the CamSur landscape")} imagePosition="center 80%" />

    <AtAGlance summary={t("Ask anything.\nWe answer fast.\nThen come train.")} statement />

    {/* 1 · Direct lines: editorial 3×2 quick-connect grid, with early access featured first. */}
    <section id="enquire" className="ct11" aria-labelledby="ct11-title">
      <div className="ct11-panel">
        <div className="ct11-head" data-reveal>
          <p className="sd-tt-eyebrow">{t("Talk to us")}</p>
          <h2 id="ct11-title">{t("Direct lines.")}</h2>
          <p>{t("Choose the quickest way to reach our team, ask a question, or plan your first visit.")}</p>
        </div>
        <ul className="ct11-cards" data-reveal="stagger">
          {lines.map((l, n) => {
            const card = <>
              <span className="ct11-card-icon"><ContactIcon name={l.icon} /></span>
              <span className="ct11-card-body">
                <span className="ct11-card-label">{l.label}</span>
                <span className="ct11-card-value">{l.value}</span>
              </span>
              {l.action && <span className="ct11-card-action"><span className="ct11-card-action-text">{l.action}</span></span>}
            </>;

            return (
              <li className={`ct11-card${l.icon === "email" ? " ct11-card--email" : ""}`} key={l.label} style={{ "--i": n, ...(spanLast && n === lines.length - 1 ? { gridColumn: "1 / -1" } : {}) } as CSSProperties}>
                {l.earlyAccess
                  ? <EarlyAccessLink className="ct11-card-link">{card}</EarlyAccessLink>
                  : l.href?.startsWith("/")
                  ? <Link className="ct11-card-link" href={l.href}>{card}</Link>
                  : l.href
                    ? <a className="ct11-card-link" href={l.href} {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}>{card}</a>
                    : <div className="ct11-card-link">{card}</div>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>

    {/* 2 · Inquiry form: purpose → details → sent. Lands here with the choice made when a link passes ?interest= etc. */}
    <section id="inquiry" className="ct7-enquire" aria-labelledby="ct7-enquire-title">
      <div className="shell ct7-enquire-grid">
        <aside className="ct7-enquire-aside" data-reveal>
          <p className="eyebrow">{t("Send us a message")}</p>
          <h2 id="ct7-enquire-title">{t("Tell us where to begin.")}</h2>
          <p>{t("Membership, classes, camps, and team requests need different details. Pick a path and we'll only ask what matters.")}</p>
          <dl>
            <div><dt>{t("Response")}</dt><dd>{t("Within one business day")}</dd></div>
            <div><dt>{t("Best for")}</dt><dd>{t("Detailed or non-urgent requests")}</dd></div>
            {(whatsapp || messenger) && (
              <div><dt>{t("Quick question")}</dt><dd>
                {whatsapp && <a href={whatsapp} target="_blank" rel="noreferrer">{t("WhatsApp")}<span className="sr-only"> {newTab}</span></a>}
                {whatsapp && messenger && " · "}
                {messenger && <a href={messenger} target="_blank" rel="noreferrer">{t("Messenger")}<span className="sr-only"> {newTab}</span></a>}
              </dd></div>
            )}
          </dl>
        </aside>
        <div className="form-card ct7-form-card" data-reveal data-reveal-delay="short">
          <Suspense fallback={<InterestForm programmes={programmes} topics={topics} replyPromise={replyPromise} />}>
            <ProgramInterestForm programmes={programmes} topics={topics} replyPromise={replyPromise} anchorId="inquiry" />
          </Suspense>
        </div>
      </div>
    </section>

    {/* 3 · Quick answers */}
    <ScheduleExplore eyebrow={t("Before you write")} title={t("Quick answers.")} intro={t("Most questions about prices, passes, class times, and visiting are answered here.")} items={QUICK_ANSWERS.map((q) => ({ ...q, href: localHref(q.href), label: t(q.label), summary: t(q.summary), imageAlt: t(q.imageAlt) }))} />

    {/* 4 · Social */}
    {follow.length > 0 && (
      <section className="section sd-ev sd-ev-dark" id="follow">
        <div className="shell">
          <div className="sd-tt-head" data-reveal>
            <div><p className="sd-tt-eyebrow">{t("Follow us")}</p><h2>{t("Train with us online.")}</h2></div>
            <p>{t("Build updates, training clips, and community news before we open.")}</p>
          </div>
          <div className="sd-ev-board">
            <ol className="sd-ev-tiles ct8-social" data-reveal="stagger">
              {follow.map((s, n) => (
                <li key={s.platform}>
                  <a href={s.url} target="_blank" rel="noreferrer">
                    <span className="sd-ev-num">{pad(n)}</span>
                    <h3>{s.platform}</h3>
                    <p>{s.handle || s.platform}</p>
                    <span className="ct8-social-go">{t("Follow")}<span className="sr-only">{t(" BaseCamp on {platform} (opens in a new tab)", { platform: s.platform })}</span></span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    )}
  </>;
}
