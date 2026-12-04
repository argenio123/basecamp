// Language switch: every page keeps its language through links, the language menu and the log-in pages, and every
// language has its route files and complete dictionaries.
import { execFileSync } from "node:child_process";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { DEFAULT_LOCALE, LOCALE_PREFIX, LOCALES } from "@/i18n/config";
import { isDictLocale, uiText } from "@/i18n/dicts";
import { localizedHref, stripLocale, switchLocaleHref } from "@/i18n/paths";
import { UI } from "@/i18n/ui";
import { AUTH_UI } from "@/i18n/ui-sections/auth";
import { loginHref, signupHref } from "@/lib/members/types";

const ROOT = path.resolve(__dirname, "..");
const OTHERS = LOCALES.filter((l) => l !== DEFAULT_LOCALE);
const PAGES = ["/", "/membership", "/schedule/timetable", "/schedule/events/opening-race", "/visit/guides/race-week-checklist", "/about/faq", "/account/settings", "/account/login"];

describe("links keep the page's language", () => {
  it.each(OTHERS)("%s: localized pages get the prefix and lose it again", (l) => {
    for (const page of PAGES) {
      const href = localizedHref(page, l);
      expect(href.startsWith(LOCALE_PREFIX[l])).toBe(true);
      expect(stripLocale(href)).toEqual({ locale: l, path: page });
    }
  });

  it("pages with no translation stay English (checkout, admin)", () => {
    expect(localizedHref("/pay?item=athlete", "ja")).toBe("/pay?item=athlete");
    expect(localizedHref("/admin", "ko")).toBe("/admin");
  });

  it("keeps the query string and anchor", () => {
    expect(localizedHref("/membership/price-guide#day-passes", "ru")).toBe("/ru/membership/price-guide#day-passes");
    expect(localizedHref("/schedule/book?service=camp", "es")).toBe("/es/schedule/book?service=camp");
  });
});

describe("the language menu", () => {
  it("switches between languages on the same page", () => {
    expect(switchLocaleHref("/ko/schedule/events/night-games", "ja")).toBe("/ja/schedule/events/night-games");
    expect(switchLocaleHref("/ja/visit/guides/race-week-checklist", "en")).toBe("/visit/guides/race-week-checklist");
    expect(switchLocaleHref("/membership", "fil")).toBe("/fil/membership");
  });

  it("falls back to that language's home page when a page has no translation", () => {
    expect(switchLocaleHref("/pay", "pt")).toBe("/pt");
  });

  it("every language has a short code for the globe button", () => {
    for (const l of LOCALES) expect(UI[l].lang).toBeTruthy();
  });
});

describe("log-in and sign-up keep the language", () => {
  it("follows the language of the page the member came from", () => {
    expect(loginHref("/ko/account")).toBe("/ko/account/login?next=%2Fko%2Faccount");
    expect(signupHref("/fil/membership")).toBe("/fil/account/signup?next=%2Ffil%2Fmembership");
    expect(loginHref("/account")).toBe("/account/login?next=%2Faccount");
  });

  it("keeps an explicit language for pages without a translation", () => {
    expect(loginHref("/pay?item=athlete", "ja")).toBe("/ja/account/login?next=%2Fpay%3Fitem%3Dathlete");
  });
});

describe("interface text is translated", () => {
  it.each(OTHERS)("%s: log-in headline and header search differ from English", (l) => {
    expect(AUTH_UI[l].shell.title).not.toBe(AUTH_UI.en.shell.title);
    expect(UI[l].header.search).not.toBe(UI.en.header.search);
  });

  it("menu labels come from the dictionaries", () => {
    for (const l of OTHERS.filter(isDictLocale)) expect(uiText(l, "Weekly timetable")).not.toBe("Weekly timetable");
  });
});

describe("every language is complete", () => {
  it("route files for every language are up to date", () => {
    // Exits non-zero when a language is missing a page that Filipino has.
    expect(() => execFileSync("node", ["scripts/gen-locale-routes.mjs", "--check"], { stdio: "pipe", cwd: ROOT })).not.toThrow();
  });

  it("dictionaries have no missing strings, placeholders, numbers or protected names", () => {
    const out = execFileSync("node", ["scripts/check-locale-dicts.mjs"], { encoding: "utf8", cwd: ROOT });
    expect(out).not.toMatch(/[1-9]\d* untranslated|[1-9]\d* problem/);
  });
});
