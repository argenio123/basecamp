// Translation dictionaries for the languages added on 3 Dec 2026 (Bikol, Cebuano, Korean, Japanese, Chinese, Russian,
// Portuguese, Spanish). Client-safe: pure data and pure functions.
//
// Each language has two flat dictionaries, English text → translation, in src/i18n/locales/<locale>/:
//   ui.json    interface strings from ./ui.ts (header, menus, forms, client components). The browser downloads only
//              the page's language, on demand (4 Dec 2026: ./ui-dict-loaders.ts, components/i18n/DictBoot.tsx);
//              server code reads them all through "#ui-dicts" (package.json imports, react-server condition).
//   site.json  everything else: t() page copy, editable content, src/data/* text. Server-only in practice.
// A missing or empty entry falls back to English, so a language can be partial. Unlike Filipino (structured overlays
// by id), these dictionaries are keyed by the English text itself: an English edit simply shows in English until it
// is translated again. Catalog of what to translate: scripts/collect-locale-strings.mjs.
import type { Locale } from "./config";
import { FIXED_KEYS } from "./merge";
import { SERVER_UI_DICTS } from "#ui-dicts";

export type Dict = Readonly<Record<string, string>>;
/** Locales translated through dictionaries (everything except English and Filipino). */
export type DictLocale = Exclude<Locale, "en" | "fil">;
export const DICT_LOCALES: readonly DictLocale[] = ["bcl", "ceb", "ko", "ja", "zh", "ru", "pt", "es"];
export const isDictLocale = (l: Locale): l is DictLocale => (DICT_LOCALES as readonly string[]).includes(l);

/** Dictionaries a Client Component environment has received (DictBoot registers the page's language). */
const REGISTERED: Partial<Record<DictLocale, Dict>> = {};
export function registerUiDict(locale: DictLocale, dict: Dict): void {
  REGISTERED[locale] = dict;
}

/**
 * The interface dictionary for `locale`, or undefined while it has not arrived (browser before DictBoot loads it).
 * Server code has every language through "#ui-dicts". Empty in collection mode (scripts/collect-locale-strings.mjs),
 * so every string is recorded in English; I18N_COLLECT is never set in production and is undefined in the browser.
 */
export function uiDict(locale: DictLocale): Dict | undefined {
  if (process.env.I18N_COLLECT) return {};
  return REGISTERED[locale] ?? SERVER_UI_DICTS[locale];
}

/** Same whitespace rule as merge.ts: "a  b\n" and "a b" are the same key. */
export const norm = (s: string) => s.replace(/\s+/g, " ").trim();

/** Looks up `english` in `dict` (exact, then whitespace-normalised); undefined when untranslated. */
export function lookup(dict: Dict, english: string): string | undefined {
  const hit = dict[english] ?? dict[norm(english)];
  return hit && hit.trim() ? hit : undefined;
}

/** Optional hook to record every English string looked up (scripts/collect-locale-strings.mjs; never set in production). */
export type RecordKind = "t" | "tree" | "ui";
let recorder: ((english: string, kind: RecordKind) => void) | null = null;
export function setRecorder(fn: ((english: string, kind: RecordKind) => void) | null): void {
  recorder = fn;
}
export function record(english: string, kind: RecordKind = "tree"): void {
  if (recorder && english.trim()) recorder(english, kind);
}

/** One interface string in a dictionary language (site-map labels, menu text): the ui.json entry or the English. */
export function uiText(locale: DictLocale, english: string): string {
  record(english, "ui");
  const dict = uiDict(locale);
  return (dict && lookup(dict, english)) ?? english;
}

/** Keys never translated by dictionary: FIXED_KEYS plus enum-like values that code compares or parses (times are
 *  parsed by the timetable, cadences sorted, kinds and statuses switched on). */
const SKIP_KEYS: ReadonlySet<string> = new Set([
  ...FIXED_KEYS, "kind", "status", "day", "cadence", "programmeSlug", "tierId", "audience", "theme", "tone", "type",
  "variant", "handle", "time", "phoneDisplay", "tag",
]);

/** Ids and codes that sit under ordinary keys (slug lists, tab and filter values, numbers): never translated. */
export const looksLikeId = (s: string) => /^[a-z0-9]+(?:[-_][a-z0-9]+)*$/.test(s) || /^[\d\s.,:/–-]+$/.test(s);

function isRecord(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== "object" || Array.isArray(value)) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null || Object.prototype.toString.call(value) === "[object Module]";
}

/**
 * A copy of `value` with every display string translated through `dict`. Ids, links, images, enum values and other
 * FIXED_KEYS (merge.ts) are left alone, as are functions, numbers and class instances. Never mutates its input.
 */
export function translateTree<T>(value: T, dict: Dict, key = ""): T {
  if (typeof value === "string") {
    if (SKIP_KEYS.has(key) || !value.trim() || looksLikeId(value)) return value;
    record(value);
    return (lookup(dict, value) ?? value) as T;
  }
  if (Array.isArray(value)) return value.map((v) => translateTree(v, dict, key)) as T;
  if (isRecord(value)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = translateTree(v, dict, k);
    return out as T;
  }
  return value;
}

/**
 * A per-locale interface record (src/i18n/ui-sections/*) completed with every dictionary language: each one is the
 * English record with its translated strings swapped in. `fix` adjusts values that must not come from a dictionary
 * (Intl locale tags, for example).
 */
export function withDictLocales<T>(base: { en: T; fil: T }, fix?: (ui: T, locale: DictLocale) => T): Record<Locale, T> {
  return lazyDictLocales(base, (dict, l) => {
    const ui = translateTree(base.en, dict);
    return fix ? fix(ui, l) : ui;
  });
}

/**
 * English, Filipino, and a getter per dictionary language that translates on first use and keeps the result. Until a
 * language's dictionary has arrived (browser only), its getter returns the English record (with `build`'s locale
 * fixes) without keeping it, so the translation appears as soon as DictBoot registers the dictionary.
 */
export function lazyDictLocales<T>(base: { en: T; fil: T }, build: (dict: Dict, locale: DictLocale) => T): Record<Locale, T> {
  const out = { ...base } as Record<Locale, T>;
  const done: Partial<Record<DictLocale, T>> = {};
  for (const l of DICT_LOCALES) {
    Object.defineProperty(out, l, {
      enumerable: true,
      get: () => {
        if (done[l]) return done[l];
        const dict = uiDict(l);
        if (!dict) return build({}, l);
        return (done[l] = build(dict, l));
      },
    });
  }
  return out;
}
