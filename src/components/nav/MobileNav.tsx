"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import ScrollTopLink from "@/components/ui/ScrollTopLink";
import MemberNavLink from "@/components/members/MemberNavLink";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import SiteSearch from "@/components/nav/SiteSearch";
import { FOUNDING_HREF, type SiteSection } from "@/content/sitemap";
import { useLocale } from "@/i18n/client";
import { localizedHref } from "@/i18n/paths";
import { fmt, UI } from "@/i18n/ui";

// Hash links use plain Link so the browser lands on the anchor (ScrollTopLink forces top).
function NavLink({ href, children }: { href: string; children: ReactNode }) {
  return href.includes("#") ? <Link href={href}>{children}</Link> : <ScrollTopLink href={href}>{children}</ScrollTopLink>;
}

/**
 * Mobile menu (stage-3 §4, shown wherever the desktop nav is hidden): one expandable row (+/−) per section
 * with its overview and highlights, no images; account actions stay at the bottom.
 * Keeps the existing <details class="mobile-menu"> shell; closes itself when a link is followed.
 */
/** `sections` arrive localized (Header). */
export default function MobileNav({ sections, english }: { sections: SiteSection[]; english: SiteSection[] }) {
  const locale = useLocale();
  const ui = UI[locale];
  const menuRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setOpen(false);
      summaryRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const closeOnLink = (event: MouseEvent<HTMLElement>) => {
    if ((event.target as Element).closest("a")) setOpen(false);
  };

  return (
    <details className="mobile-menu" ref={menuRef} open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary ref={summaryRef} aria-label={open ? ui.header.closeNav : ui.header.openNav} aria-expanded={open}><span /><span /></summary>
      <div className="mobile-panel nv-mobile-panel" onClick={closeOnLink}>
        {/* Search, then Book and Prices first in the phone menu (4 Dec 2026). */}
        <SiteSearch sections={sections} english={english} variant="inline" className="nv-mobile-search" />
        <div className="nv-mobile-quick">
          <ScrollTopLink href={localizedHref("/schedule/book", locale)}>{ui.mobileBar.book}</ScrollTopLink>
          <ScrollTopLink href={localizedHref("/membership/price-guide", locale)}>{ui.mobileBar.prices}</ScrollTopLink>
        </div>
        {sections.map((section) => (
          <details className="nv-mobile-row" key={section.id}>
            <summary>
              <span>{section.label}</span>
              <span className="nv-mobile-sign" aria-hidden="true" />
            </summary>
            <ul className="nv-mobile-links">
              <li><NavLink href={section.href}>{fmt(ui.header.sectionOverview, { label: section.label })}</NavLink></li>
              {section.menu.highlights.map((h) => <li key={h.label}><NavLink href={h.href}>{h.label}</NavLink></li>)}
            </ul>
          </details>
        ))}
        <div className="nv-mobile-extras">
          <MemberNavLink className="nv-mobile-login" />
          <Link href={localizedHref(FOUNDING_HREF, locale)}>{ui.header.becomeEarlyMember}</Link>
          <LanguageSwitcher className="nv-mobile-lang" tone="dark" variant="list" />
        </div>
      </div>
    </details>
  );
}
