"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import MegaMenu from "@/components/nav/MegaMenu";
import MobileNav from "@/components/nav/MobileNav";
import SiteSearch from "@/components/nav/SiteSearch";
import EarlyAccessLink from "@/components/members/EarlyAccessLink";
import MemberNavLink from "@/components/members/MemberNavLink";
import { useMemberHint } from "@/components/members/useMemberHint";
import ScrollTopLink from "@/components/ui/ScrollTopLink";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import type { LaunchPhase } from "@/content/types";
import { LOGIN_PATH, type SiteSection } from "@/content/sitemap";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { useLocale } from "@/i18n/client";
import { basePath, localizedHref } from "@/i18n/paths";
import { localizeSections } from "@/i18n/sitemap";
import { UI } from "@/i18n/ui";

/** `sections` comes from getSections(content programmes) in the root layout (src/content/sitemap.ts), in English;
 *  the header shows them in the URL's locale (src/i18n/sitemap.ts). */
type HeaderProps = { ctaLabel: string; launchPhase?: LaunchPhase; sections: SiteSection[] };

export default function Header({ ctaLabel, launchPhase, sections: englishSections }: HeaderProps) {
  const locale = useLocale();
  const ui = UI[locale];
  const sections = useMemo(() => localizeSections(englishSections, locale), [englishSections, locale]);
  // Every path check below compares the English (unprefixed) path: "/fil/visit" behaves like "/visit".
  const rawPathname = usePathname();
  const pathname = basePath(rawPathname);
  const label = locale !== DEFAULT_LOCALE && launchPhase ? ui.phaseCta[launchPhase] : ctaLabel;
  const isLandingPage = pathname === "/";
  const member = useMemberHint();
  // Pages that open with a full-bleed image hero (every section overview and sub-route, and the member log-in /
  // sign-up pages with their gym photo) get the transparent overlay header
  const hasHeroOverlay = isLandingPage || pathname === "/contact" || pathname === "/account/login" || pathname === "/account/signup" || sections.some((section) => pathname === basePath(section.href) || pathname.startsWith(`${basePath(section.href)}/`));
  const [hasScrolled, setHasScrolled] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [offerPromptReady, setOfferPromptReady] = useState(false);
  const [promptDismissed, setPromptDismissed] = useState(false);
  // The "Ready for BaseCamp?" prompt waits until the visitor has scrolled past the hero: on phones it would otherwise
  // cover the headline that says what BaseCamp is, and the header's Join button already covers the first screen.
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    if (!isLandingPage) return;
    const update = () => setPastHero(window.scrollY > window.innerHeight * 0.6);
    const frame = window.requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, [isLandingPage]);

  useEffect(() => {
    if (!hasHeroOverlay) return;

    const updateHeader = () => setHasScrolled(window.scrollY > 12);
    const frame = window.requestAnimationFrame(updateHeader);

    window.addEventListener("scroll", updateHeader, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateHeader);
    };
  }, [hasHeroOverlay, pathname]);

  useEffect(() => {
    if (!isLandingPage) return;
    let timer: number | undefined;
    const resetFrame = window.requestAnimationFrame(() => {
      setOfferPromptReady(false);
      setPromptDismissed(false);
    });
    const preparePrompt = () => {
      window.clearTimeout(timer);
      setOfferPromptReady(false);
      setPromptDismissed(false);
      // The small "Ready for BaseCamp?" prompt: 3 seconds after the offer modal closes or is skipped (HomeOfferModal).
      timer = window.setTimeout(() => setOfferPromptReady(true), 3000);
    };
    window.addEventListener("basecamp:offer-modal-closed", preparePrompt);
    return () => {
      window.cancelAnimationFrame(resetFrame);
      window.clearTimeout(timer);
      window.removeEventListener("basecamp:offer-modal-closed", preparePrompt);
    };
  }, [isLandingPage, pathname]);

  useEffect(() => {
    if (!isLandingPage) return;
    const footer = document.querySelector<HTMLElement>(".site-footer");
    if (!footer) return;

    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting), { threshold: 0.01 });
    observer.observe(footer);
    return () => observer.disconnect();
  }, [isLandingPage, pathname]);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // An open mega-menu panel always gets the solid bar, even over the hero.
  const isSolid = !hasHeroOverlay || hasScrolled || isMenuOpen;

  // After all hooks: the admin and the sign-in page have their own chrome.
  if (pathname.startsWith("/admin") || pathname === LOGIN_PATH) return null;
  // The header "Join" (main action, every public page) steps aside inside the member account and checkout flows.
  const showJoin = !(pathname === "/account" || pathname.startsWith("/account/") || pathname.startsWith("/pay"));
  const showLogin = !isLandingPage || member;

  return (
    <>
      <header
        className={`site-header${hasHeroOverlay ? " site-header--home" : ""} ${isSolid ? "site-header--solid" : "site-header--transparent"}`}
      >
        <div className="header-shell">
        <ScrollTopLink
          href={localizedHref("/", locale)}
          className="brand header-brand"
          aria-label={ui.header.homeLabel}
          onClick={(event) => {
            if (
              !isLandingPage ||
              event.button !== 0 ||
              event.metaKey ||
              event.ctrlKey ||
              event.shiftKey ||
              event.altKey
            ) {
              return;
            }

            event.preventDefault();
            window.scrollTo({ top: 0, left: 0, behavior: "auto" });
            window.requestAnimationFrame(() => {
              window.dispatchEvent(new Event("basecamp:reset-home-animations"));
            });
          }}
        >
          <Image
            src="/images/brand/basecamp-camsur-logo-white.png"
            alt=""
            width={1118}
            height={982}
            preload
            className="header-brand-logo"
          />
        </ScrollTopLink>
        <MegaMenu key={rawPathname} sections={sections} pathname={rawPathname} onOpenChange={setIsMenuOpen} />
        {/* Book and Prices on every page, with site search (4 Dec 2026). Desktop: the left corner, opposite the
            language and Join; tablet: beside the menu toggle; phone: search only (the bottom bar keeps Book and Prices). */}
        <div className="header-quick" role="group" aria-label={ui.header.quickLinks}>
          <SiteSearch key={rawPathname} sections={sections} english={englishSections} />
          <ScrollTopLink href={localizedHref("/membership/price-guide", locale)} className="header-quick-link" aria-current={pathname === "/membership/price-guide" ? "page" : undefined}>{ui.mobileBar.prices}</ScrollTopLink>
          <ScrollTopLink href={localizedHref("/schedule/book", locale)} className="header-quick-link header-quick-book" aria-current={pathname === "/schedule/book" ? "page" : undefined}>{ui.mobileBar.book}</ScrollTopLink>
        </div>
        {(showLogin || showJoin) && (
          <div className="header-actions">
            {/* Desktop: LOGIN then the lime JOIN in the top-right corner. Below 1221px only JOIN stays in the bar
                (left of the centred logo, nav.css); Login moves into the mobile menu. */}
            <LanguageSwitcher className="header-lang" variant="menu" />
            {showLogin && <MemberNavLink className="button button-small header-login" />}
            {showJoin && <EarlyAccessLink className="button button-small header-join">{ui.common.join}</EarlyAccessLink>}
          </div>
        )}
          <MobileNav sections={sections} english={englishSections} />
        </div>
      </header>
      {isLandingPage && !member && offerPromptReady && pastHero && !promptDismissed && (
        <aside className="home-scroll-prompt" data-visible={footerVisible ? "false" : "true"} aria-hidden={footerVisible} inert={footerVisible} aria-label={ui.header.promptLabel}>
          <button className="home-scroll-prompt-close" type="button" aria-label={ui.header.promptDismiss} onClick={() => setPromptDismissed(true)}>&times;</button>
          <p>{ui.header.promptTitle}</p>
          <strong>{ui.header.promptBody}</strong>
          <div>
            <EarlyAccessLink className="home-scroll-prompt-primary">{label}</EarlyAccessLink>
            <MemberNavLink className="home-scroll-prompt-login" />
          </div>
        </aside>
      )}
    </>
  );
}
