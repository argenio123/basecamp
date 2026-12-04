import Link from "next/link";
import { localHref, t } from "@/i18n/server";

/**
 * Home: "Who are you?" menu. Four ways in, one per kind of visitor, each to the page written for them. English text
 * here, translated with t() (src/i18n/fil/phrases.ts, home group); links stay in the page's language via localHref().
 * Styles: home.css "Who are you?" block (prefix hm-audience).
 */
const AUDIENCES = [
  { href: "/visit/first-visit", label: "First time", summary: "How a first visit works, step by step, and what to bring." },
  { href: "/membership", label: "Local member", summary: "Monthly memberships, passes and early-member rates." },
  { href: "/visit/camps", label: "Traveling athlete", summary: "Training camps and trips to CamSur." },
  { href: "/visit/groups", label: "Group or team", summary: "Schools, gyms, clubs and companies: send a group request." },
];

const pad = (n: number) => String(n + 1).padStart(2, "0");

/** Lead under the title (4 Dec 2026, founding-offer layout). */
const LEAD = "Pick the one that fits you, and we'll show you where to start.";

/**
 * Same layout as the founding offer below it (4 Dec 2026): eyebrow, display title and a short lead on the left; the four
 * ways in as a stacked list on the right, each row number · title and summary · arrow, divided by hairlines. Stacks on
 * tablet and phone. Styles: features.css "Who are you?" block (hm-audience, hm-aud-*).
 */
export default function AudienceMenu({ titleClassName }: { titleClassName?: string }) {
  return (
    <section id="who-are-you" className="section hm-section hm-audience" aria-labelledby="hm-audience-title" data-home-reveal>
      <div className="shell hm-aud-grid">
        <div className="hm-aud-copy" data-home-reveal>
          <p className="eyebrow hm-eyebrow">{t("Start here")}</p>
          <h2 id="hm-audience-title" className={titleClassName}>{t("Who are you?")}</h2>
          <p className="hm-aud-lead">{t(LEAD)}</p>
        </div>
        <ul className="hm-aud-list" data-home-reveal data-home-reveal-delay="short">
          {AUDIENCES.map((a, n) => (
            <li key={a.href}>
              <Link href={localHref(a.href)} className="hm-aud-row">
                <span className="hm-mono" aria-hidden="true">{pad(n)}</span>
                <span className="hm-aud-text">
                  <strong>{t(a.label)}</strong>
                  <span>{t(a.summary)}</span>
                </span>
                <span className="hm-aud-go" aria-hidden="true">&rarr;</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
