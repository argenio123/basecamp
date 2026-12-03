"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { LOCALE_GROUPS, LOCALE_LABELS, LOCALE_NATIVE, LOCALE_SHORT, LOCALE_TAG, type Locale } from "@/i18n/config";
import { useLocale, useUi } from "@/i18n/client";
import { basePath, isLocalizedPath, switchLocaleHref } from "@/i18n/paths";
import { fmt } from "@/i18n/ui";
import "@/styles/i18n.css";

/**
 * Language switcher (3 Dec 2026 redesign: visitors could not tell whether "EN" was the language they were reading or a
 * button). Every language is shown in its own name, the current one is named and ticked, and the control says what it
 * is ("Language").
 *  - variant "menu" (header): a globe button showing the current language. Desktop shows the full name, tablet the
 *    short code, phones the globe only; it opens a list grouped Philippines / International (a bottom sheet on phones).
 *  - variant "list" (phone menu): a labelled grid of every language.
 *  - variant "inline" (footer): a labelled row of every language.
 * Each option links to the same page in that language when it has one (src/i18n/paths.ts), otherwise to that
 * language's home page. The URL is the only state: no cookie, no redirect, so every page stays static and crawlable.
 */
type Variant = "menu" | "list" | "inline";

function Globe() {
  return (
    <svg className="lang-globe" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export default function LanguageSwitcher({ className, tone = "light", variant, compact = false }: { className?: string; tone?: "light" | "dark"; variant?: Variant; /** @deprecated use variant="menu" */ compact?: boolean }) {
  const kind: Variant = variant ?? (compact ? "menu" : "inline");
  const pathname = usePathname() || "/";
  const current = useLocale();
  const ui = useUi();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (root.current && !root.current.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    root.current?.querySelector<HTMLElement>('[aria-current="true"], a')?.focus();
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  // Keep the query and #section when the same page exists in the other language.
  const keepPosition = (target: Locale) => (event: MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const href = switchLocaleHref(pathname, target);
    if (basePath(href) !== basePath(pathname) || (!window.location.search && !window.location.hash)) return;
    event.preventDefault();
    router.push(`${href}${window.location.search}${window.location.hash}`);
  };

  const path = basePath(pathname);
  const option = (l: Locale) => {
    const partial = l !== "en" && !isLocalizedPath(path, l);
    const body = (
      <>
        <span className="lang-name" lang={LOCALE_TAG[l]}>{LOCALE_NATIVE[l]}</span>
        {LOCALE_NATIVE[l] !== LOCALE_LABELS[l] && <span className="lang-en">{LOCALE_LABELS[l]}</span>}
        {l === current && <span className="lang-tick" aria-hidden="true">✓</span>}
      </>
    );
    return (
      <li key={l} className="lang-option">
        {l === current
          ? <span className="lang-link" aria-current="true" tabIndex={-1}>{body}</span>
          : (
            <Link href={switchLocaleHref(pathname, l)} className="lang-link" hrefLang={LOCALE_TAG[l]} aria-label={`${LOCALE_NATIVE[l]}: ${fmt(ui.lang.switchTo, { language: LOCALE_LABELS[l] })}${partial ? `. ${ui.lang.homeOnly}` : ""}`} onClick={keepPosition(l)}>
              {body}
            </Link>
          )}
      </li>
    );
  };
  const groups = LOCALE_GROUPS.map((g) => (
    <div key={g.id} className="lang-group">
      <p className="lang-group-title">{ui.lang.groups[g.id]}</p>
      <ul className="lang-options">{g.locales.map(option)}</ul>
    </div>
  ));

  if (kind === "menu") {
    return (
      <div ref={root} className={`lang-menu lang-menu--${tone}${open ? " is-open" : ""}${className ? ` ${className}` : ""}`}>
        <button ref={button} type="button" className="lang-trigger" aria-expanded={open} aria-controls={listId} aria-label={fmt(ui.lang.current, { language: LOCALE_LABELS[current] })} onClick={() => setOpen((o) => !o)}>
          <Globe />
          <span className="lang-trigger-name" lang={LOCALE_TAG[current]}>{LOCALE_NATIVE[current]}</span>
          <span className="lang-trigger-code">{LOCALE_SHORT[current]}</span>
          <span className="lang-caret" aria-hidden="true">▾</span>
        </button>
        <div id={listId} className="lang-panel" role="dialog" aria-label={ui.lang.label} hidden={!open}>
          <p className="lang-panel-title"><Globe />{ui.lang.label}</p>
          {groups}
          <p className="lang-note">{ui.lang.note}</p>
        </div>
      </div>
    );
  }

  return (
    <nav className={`lang-block lang-block--${kind} lang-block--${tone}${className ? ` ${className}` : ""}`} aria-label={ui.lang.label}>
      <p className="lang-panel-title"><Globe />{ui.lang.label}</p>
      {groups}
    </nav>
  );
}
