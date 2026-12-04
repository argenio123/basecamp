// Docs: 03-api-reference/03-file-conventions/01-metadata/sitemap.md (no lastModified: keeps output deterministic)
// Every public page from the site map (src/content/sitemap.ts), including one page per content programme, plus the
// /fil version of every localized page; localized pages list each other as hreflang alternates (src/i18n/paths.ts).
// getSiteContent() is 'use cache', so this route stays static.
import type { MetadataRoute } from "next";
import { getSiteContent } from "@/content/get";
import { getPublicPaths } from "@/content/sitemap";
import { siteUrl } from "@/data/brand";
import { ARTICLES } from "@/data/articles";
import { PROPOSED_RACES } from "@/data/proposed";
import { WORKOUT_TYPES } from "@/data/workout-types";
import { LOCALES } from "@/i18n/config";
import { isLocalizedPath, languageAlternates, localizedHref } from "@/i18n/paths";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const abs = (route: string) => (route === "/" ? base : `${base}${route}`);
  const { programmes } = await getSiteContent("en");
  // The legal pages and the 8 station class pages (/classes/styles/*, listed in the Classes menu but not as section
  // pages) sit outside the navigation site map, so they're added here explicitly.
  const stations = WORKOUT_TYPES.map((w) => `/classes/styles/${w.slug}`);
  // One page per race (/schedule/events/*), linked from the events list.
  const races = PROPOSED_RACES.map((r) => `/schedule/events/${r.slug}`);
  // The guide articles (/visit/guides/*), linked from the guides hub.
  const articles = ARTICLES.map((a) => `/visit/guides/${a.slug}`);
  return [...getPublicPaths(programmes.featured), ...stations, ...races, ...articles, "/privacy", "/terms"].flatMap((route) => {
    const languages = languageAlternates(route);
    if (!languages || !isLocalizedPath(route)) return [{ url: abs(route) }];
    const alternates = { languages: Object.fromEntries(Object.entries(languages).map(([lang, href]) => [lang, abs(href)])) };
    return LOCALES.filter((l) => l === "en" || isLocalizedPath(route, l)).map((l) => ({ url: abs(localizedHref(route, l)), alternates }));
  });
}
