// Translation dictionaries for the languages added on 3 Dec 2026 (Bikol, Cebuano, Korean, Japanese, Chinese, Russian,
// Portuguese, Spanish). Client-safe: pure data and pure functions.
//
// Each language has two flat dictionaries, English text → translation, in src/i18n/locales/<locale>/:
//   ui.json    interface strings from ./ui.ts (header, menus, forms, client components). Shipped to the browser.
//   site.json  everything else: t() page copy, editable content, src/data/* text. Server-only in practice.
// A missing or empty entry falls back to English, so a language can be partial. Unlike Filipino (structured overlays
// by id), these dictionaries are keyed by the English text itself: an English edit simply shows in English until it
// is translated again. Catalog of what to translate: scripts/collect-locale-strings.mjs.
import type { Locale } from "./config";
import { FIXED_KEYS } from "./merge";
import bclUi from "./locales/bcl/ui.json";
import cebUi from "./locales/ceb/ui.json";
import esUi from "./locales/es/ui.json";
import jaUi from "./locales/ja/ui.json";
import koUi from "./locales/ko/ui.json";
import ptUi from "./locales/pt/ui.json";
import ruUi from "./locales/ru/ui.json";
import zhUi from "./locales/zh/ui.json";

export type Dict = Readonly<Record<string, string>>;
/** Locales translated through dictionaries (everything except English and Filipino). */
export type DictLocale = Exclude<Locale, "en" | "fil">;
export const DICT_LOCALES: readonly DictLocale[] = ["bcl", "ceb", "ko", "ja", "zh", "ru", "pt", "es"];
export const isDictLocale = (l: Locale): l is DictLocale => (DICT_LOCALES as readonly string[]).includes(l);

const LOADED: Record<DictLocale, Dict> = { bcl: bclUi, ceb: cebUi, ko: koUi, ja: jaUi, zh: zhUi, ru: ruUi, pt: ptUi, es: esUi };
/** Interface dictionaries. Empty in collection mode (scripts/collect-locale-strings.mjs), so every string is recorded in
 *  English; I18N_COLLECT is never set in production and is undefined in the browser. */
export const UI_DICTS: Record<DictLocale, Dict> = process.env.I18N_COLLECT
  ? { bcl: {}, ceb: {}, ko: {}, ja: {}, zh: {}, ru: {}, pt: {}, es: {} }
  : LOADED;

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
  return lookup(UI_DICTS[locale], english) ?? english;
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
  const out = { ...base } as Record<Locale, T>;
  for (const l of DICT_LOCALES) {
    const ui = translateTree(base.en, UI_DICTS[l]);
    out[l] = fix ? fix(ui, l) : ui;
  }
  return out;
}
