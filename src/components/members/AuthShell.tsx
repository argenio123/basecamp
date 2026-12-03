import { type CSSProperties, type ReactNode } from "react";
import { TierCards } from "@/components/membership/PriceTable";
import { getSiteContent } from "@/content/get";
import type { Locale } from "@/i18n/config";
import { AUTH_UI } from "@/i18n/ui-sections/auth";
import AuthEyebrow from "./AuthEyebrow";
import AuthSlides from "./AuthSlides";
import ScrollToTop from "./ScrollToTop";
import { signupHref } from "@/lib/members/types";

/**
 * Shared frame of the member log-in / sign-up pages, used as the (auth) route-group layout so it stays mounted when
 * the visitor switches between Log in and Sign up: the rotating gym photos (AuthSlides), the eyebrow, headline,
 * intro and 2 x 2 benefits on the left, the page's card (children) on the right with a help line under it, and the
 * membership plans below. No entrance animations: the page shows at once on load and on a Log in / Sign up switch.
 * `locale` comes from the layout (layouts render apart from the page, so they cannot read the page's request locale):
 * every string here, the plans and their links follow it (src/i18n/ui-sections/auth.ts).
 */
export default async function AuthShell({ children, locale }: { children: ReactNode; locale: Locale }) {
  const content = await getSiteContent(locale);
  const ui = AUTH_UI[locale].shell;
  const tierGroup = content.pricing.groups.find((g) => g.id === "memberships");
  const tiers = (tierGroup?.items ?? []).filter((i) => i.visible && i.price);
  const { phoneDisplay, phoneE164, email } = content.settings.contact;

  return (
    <>
      <section className="mb-auth mb-auth--club">
        <ScrollToTop />
        <AuthSlides />
        <div className="shell mb-auth-grid">
          <div className="mb-auth-brand">
            <AuthEyebrow />
            <h1><span className="mb-auth-title">{ui.title}</span></h1>
            <p className="mb-auth-lead">{ui.lead}</p>
            <ul className="mb-auth-benefits">
              {ui.benefits.map((b, i) => (
                <li key={b.title} style={{ "--i": i } as CSSProperties}>
                  <span className="mb-auth-tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 12 4 4 8-9" /></svg></span>
                  <strong>{b.title}</strong>
                  <small>{b.body}</small>
                </li>
              ))}
            </ul>
          </div>
          <div className="mb-auth-side">
            {children}
            {(phoneDisplay || email) && (
              <p className="mb-auth-help">
                {ui.help}{" "}
                {phoneDisplay && <>{ui.call} <a href={`tel:${phoneE164 || phoneDisplay}`}>{phoneDisplay}</a></>}
                {phoneDisplay && email && ` ${ui.orEmail} `}
                {!phoneDisplay && email && `${ui.emailOnly} `}
                {email && <a href={`mailto:${email}`}>{email}</a>}.
              </p>
            )}
          </div>
        </div>
      </section>

      {tiers.length > 0 && (
        <section id="plans" className="section mb-auth-plans">
          <div className="shell">
            <div className="mb-auth-plans-head" data-reveal>
              <p className="eyebrow">{ui.plansEyebrow}</p>
              <h2>{ui.plansTitle}</h2>
              <p>{ui.plansBody}</p>
            </div>
            <TierCards items={tiers} exchangeRate={content.settings.exchangeRate} ctaLabel={ui.plansCta} ctaHref={(joinPath) => signupHref(joinPath, locale)} locale={locale} />
            {tierGroup?.intro && <p className="mb-auth-plans-note" data-reveal>{tierGroup.intro}</p>}
          </div>
        </section>
      )}
    </>
  );
}
