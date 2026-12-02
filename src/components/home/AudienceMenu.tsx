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

export default function AudienceMenu({ titleClassName }: { titleClassName?: string }) {
  return (
    <section id="who-are-you" className="section hm-section hm-audience" aria-labelledby="hm-audience-title" data-home-reveal>
      <div className="shell">
        <div className="hm-audience-head" data-home-reveal>
          <p className="eyebrow hm-eyebrow">{t("Start here")}</p>
          <h2 id="hm-audience-title" className={titleClassName}>{t("Who are you?")}</h2>
        </div>
        <ul className="hm-audience-grid" data-home-reveal data-home-reveal-delay="short">
          {AUDIENCES.map((a, n) => (
            <li key={a.href}>
              <Link href={localHref(a.href)} className="hm-audience-link">
                <span className="hm-mono" aria-hidden="true">{pad(n)}</span>
                <strong>{t(a.label)}</strong>
                <span className="hm-audience-summary">{t(a.summary)}</span>
                <span className="hm-audience-go" aria-hidden="true">&rarr;</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
