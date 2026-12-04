"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { CONTACT_PAGE, HOME_PAGE, type SiteSection } from "@/content/sitemap";
import { useLocale, useUi } from "@/i18n/client";
import { localizePage } from "@/i18n/sitemap";
import { fmt } from "@/i18n/ui";

type Entry = { href: string; label: string; section: string; summary: string; haystack: string };

/** Lower case without accents, so "cafe" finds "Café" and "presyo" finds "Presyo". */
const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Pages shown before the visitor types (by English path). */
const POPULAR = ["/schedule/timetable", "/membership/price-guide", "/schedule/book", "/visit/camps", "/about/faq"];

/**
 * Every page in the site map (sections, their pages, menu and footer links, home and contact), in the page's
 * language, with the English words added to what is matched, so "timetable" also works on /ja pages.
 */
function buildIndex(sections: SiteSection[], english: SiteSection[], locale: ReturnType<typeof useLocale>): { entries: Entry[]; byPath: Map<string, Entry> } {
  const entries: Entry[] = [];
  const byPath = new Map<string, Entry>();
  const add = (href: string, label: string, section: string, summary = "", extra = "", key = href) => {
    if (!label || entries.some((e) => e.href === href)) return;
    const entry = { href, label, section, summary, haystack: norm(`${label} ${section} ${summary} ${extra}`) };
    entries.push(entry);
    byPath.set(key, entry);
  };
  const home = localizePage(HOME_PAGE, locale);
  add(home.href, home.label, "", home.summary, `${HOME_PAGE.label} ${HOME_PAGE.summary}`, HOME_PAGE.href);
  sections.forEach((section, i) => {
    const en = english[i];
    add(section.overview.href, section.overview.label, section.label, section.overview.summary, `${en.overview.label} ${en.overview.summary}`, en.overview.href);
    section.pages.forEach((page, j) => add(page.href, page.label, section.label, page.summary, `${en.pages[j]?.label ?? ""} ${en.pages[j]?.summary ?? ""}`, en.pages[j]?.href));
    const links = [...section.menu.highlights, ...(section.menu.more ?? [])];
    const enLinks = [...en.menu.highlights, ...(en.menu.more ?? [])];
    links.forEach((link, j) => add(link.href, link.label, section.label, "", `${enLinks[j]?.label ?? ""} ${en.label}`, enLinks[j]?.href));
  });
  const contact = localizePage(CONTACT_PAGE, locale);
  add(contact.href, contact.label, "", contact.summary, `${CONTACT_PAGE.label} ${CONTACT_PAGE.summary}`, CONTACT_PAGE.href);
  return { entries, byPath };
}

/** Matches every word of the query; a label that starts with the query ranks first, then any label match. */
function search(entries: Entry[], query: string): Entry[] {
  const q = norm(query.trim());
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);
  return entries
    .filter((e) => terms.every((t) => e.haystack.includes(t)))
    .map((e) => {
      const label = norm(e.label);
      return { e, rank: label.startsWith(q) ? 0 : label.includes(q) ? 1 : 2 };
    })
    .sort((a, b) => a.rank - b.rank)
    .slice(0, 8)
    .map((x) => x.e);
}

type Props = {
  /** Localized sections (Header) and the same in English (for matching English words). */
  sections: SiteSection[];
  english: SiteSection[];
  /** "header": a search button that opens a panel; "inline": the field and results always shown (phone menu). */
  variant?: "header" | "inline";
  className?: string;
};

/** Site search (4 Dec 2026): a field over every page title and summary, in the page's language. */
export default function SiteSearch({ sections, english, variant = "header", className }: Props) {
  const locale = useLocale();
  const ui = useUi().header;
  const id = useId();
  const [open, setOpen] = useState(variant === "inline");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { entries, byPath } = useMemo(() => buildIndex(sections, english, locale), [sections, english, locale]);
  const results = useMemo(() => search(entries, query), [entries, query]);
  const popular = useMemo(() => POPULAR.map((p) => byPath.get(p)).filter((e): e is Entry => !!e), [byPath]);
  const shown = query.trim() ? results : popular;
  const isHeader = variant === "header";

  useEffect(() => {
    if (!isHeader || !open) return;
    inputRef.current?.focus();
    const onDown = (event: PointerEvent) => { if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [isHeader, open]);

  const close = () => {
    setQuery("");
    setActive(0);
    if (isHeader) { setOpen(false); buttonRef.current?.focus(); }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") { event.preventDefault(); close(); return; }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!shown.length) return;
      setActive((a) => (a + (event.key === "ArrowDown" ? 1 : -1) + shown.length) % shown.length);
      return;
    }
    if (event.key === "Enter" && shown[active]) {
      event.preventDefault();
      document.getElementById(`${id}-r${active}`)?.click();
    }
  };

  const panel = (
    <div className={`ss-panel${isHeader ? " ss-panel--pop" : ""}`} hidden={!open} role="search">
      <label className="ss-field" htmlFor={`${id}-q`}>
        <svg className="ss-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        <span className="ss-sr">{ui.searchOpen}</span>
        <input id={`${id}-q`} ref={inputRef} type="search" value={query} placeholder={ui.searchPlaceholder} autoComplete="off" spellCheck={false}
          role="combobox" aria-expanded={shown.length > 0} aria-controls={`${id}-list`} aria-activedescendant={shown[active] ? `${id}-r${active}` : undefined}
          onChange={(e) => { setQuery(e.target.value); setActive(0); }} onKeyDown={onKeyDown} />
        {isHeader && <button type="button" className="ss-close" onClick={close} aria-label={ui.searchClose}>×</button>}
      </label>
      <p className="ss-status" role="status" aria-live="polite">
        {query.trim() ? (results.length ? fmt(ui.searchCount, { n: results.length }) : fmt(ui.searchNone, { q: query.trim() })) : ui.searchPopular}
      </p>
      {shown.length > 0 && (
        <ul className="ss-results" id={`${id}-list`} role="listbox" aria-label={ui.searchOpen}>
          {shown.map((e, i) => (
            <li key={e.href} role="option" aria-selected={i === active}>
              <Link id={`${id}-r${i}`} href={e.href} className="ss-result" onClick={close} onMouseEnter={() => setActive(i)}>
                <span className="ss-result-label">{e.label}</span>
                {(e.section || e.summary) && <span className="ss-result-meta">{[e.section !== e.label ? e.section : "", e.summary].filter(Boolean).join(" · ")}</span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  if (!isHeader) return <div className={`ss ss--inline${className ? ` ${className}` : ""}`} ref={rootRef}>{panel}</div>;
  return (
    <div className={`ss ss--header${className ? ` ${className}` : ""}`} ref={rootRef} data-open={open ? "" : undefined}>
      <button ref={buttonRef} type="button" className="ss-trigger" aria-expanded={open} aria-label={ui.searchOpen} onClick={() => (open ? close() : setOpen(true))}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        <span className="ss-trigger-text">{ui.search}</span>
      </button>
      {panel}
    </div>
  );
}
