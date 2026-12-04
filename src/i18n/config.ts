// Locales (design: src/i18n/README.md). Client-safe: pure data and pure functions, no server-only imports.
// English stays at "/…" (unchanged URLs); every other language lives under its own prefix ("/fil", "/ko", …).
// Every language covers the same public pages and the member account area (./paths.ts pathsFor); the privacy and terms
// pages stay English (and Filipino). Filipino uses structured overlays, the others dictionaries (./dicts.ts).

export const LOCALES = ["en", "fil", "bcl", "ceb", "ko", "ja", "zh", "ru", "pt", "es"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

/** Each language's name in its own language: what the switcher lists, so a reader always finds their own. */
export const LOCALE_NATIVE: Record<Locale, string> = {
  en: "English", fil: "Filipino", bcl: "Bikol", ceb: "Cebuano", ko: "한국어", ja: "日本語", zh: "简体中文",
  ru: "Русский", pt: "Português", es: "Español",
};
/** English names (accessible labels, admin, reports). */
export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English", fil: "Filipino", bcl: "Bikol (Central Bikol)", ceb: "Cebuano", ko: "Korean", ja: "Japanese",
  zh: "Chinese (Simplified)", ru: "Russian", pt: "Portuguese", es: "Spanish",
};
/** Short codes (compact places only; the header shows the native name, not the code). */
/** Short code on the header globe button (4 Dec 2026): the codes visitors recognise (JP, KR, CN), not ISO 639. */
export const LOCALE_SHORT: Record<Locale, string> = {
  en: "EN", fil: "FIL", bcl: "BCL", ceb: "CEB", ko: "KR", ja: "JP", zh: "CN", ru: "RU", pt: "PT", es: "ES",
};
/** BCP 47 tags for <html lang> and hreflang. */
export const LOCALE_TAG: Record<Locale, string> = {
  en: "en", fil: "fil", bcl: "bcl", ceb: "ceb", ko: "ko", ja: "ja", zh: "zh-Hans", ru: "ru", pt: "pt", es: "es",
};
/** Locale for Intl date formatting (Bikol and Cebuano use the Philippine Filipino calendar names). */
export const DATE_LOCALE: Record<Locale, string> = {
  en: "en-PH", fil: "fil-PH", bcl: "fil-PH", ceb: "fil-PH", ko: "ko-KR", ja: "ja-JP", zh: "zh-CN", ru: "ru-RU", pt: "pt-BR", es: "es-ES",
};
/** Open Graph locale. */
export const OG_LOCALE: Record<Locale, string> = {
  en: "en_PH", fil: "fil_PH", bcl: "bcl_PH", ceb: "ceb_PH", ko: "ko_KR", ja: "ja_JP", zh: "zh_CN", ru: "ru_RU", pt: "pt_BR", es: "es_ES",
};
/** URL prefix per locale ("" = no prefix). */
export const LOCALE_PREFIX: Record<Locale, string> = {
  en: "", fil: "/fil", bcl: "/bcl", ceb: "/ceb", ko: "/ko", ja: "/ja", zh: "/zh", ru: "/ru", pt: "/pt", es: "/es",
};
/** Switcher grouping: Philippine languages, then international ones (English first). */
export const LOCALE_GROUPS: { id: "local" | "international"; locales: Locale[] }[] = [
  { id: "local", locales: ["fil", "bcl", "ceb"] },
  { id: "international", locales: ["en", "ko", "ja", "zh", "es", "pt", "ru"] },
];

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}
