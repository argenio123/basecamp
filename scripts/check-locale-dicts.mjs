#!/usr/bin/env node
// Checks the dictionary languages (src/i18n/locales/<locale>/{ui,site}.json) against the catalog
// (src/i18n/locales/_catalog.json, written by scripts/collect-locale-strings.mjs):
//   - valid JSON objects of English → translation strings;
//   - every catalog string present and non-empty (missing ones fall back to English, so this is a warning, not an error);
//   - every {placeholder} kept exactly; every number and ₱/US$ amount kept (extra digits allowed, e.g. CJK month numbers);
//   - protected names unchanged where the English has them (brand, tagline, places, partner, exercise brands).
//   node scripts/check-locale-dicts.mjs            all languages
//   node scripts/check-locale-dicts.mjs ko ja      only these
// Exit 1 on errors (broken JSON, placeholders, numbers, protected names).
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "src/i18n/locales");
const catalog = JSON.parse(readFileSync(join(dir, "_catalog.json"), "utf8"));
const PROTECTED = ["BaseCamp CamSur", "BaseCamp", "Train. Transform. Thrive.", "Villa Del Rey", "Camarines Sur", "CamSur", "Pili", "Naga", "Legazpi", "HYROX", "CrossFit", "SkiErg", "WhatsApp", "Messenger", "PayMongo", "PayPal", "Instagram", "Facebook", "TikTok"];
const tokens = (s, re) => (s.match(re) ?? []).sort().join("|");
// Numbers compared by their digits only, so local separators ("1,000" / "1.000" / "1 000") are fine.
const digits = (s) => (s.match(/\d+(?:[.,\s  ]\d{3})*(?:[.,]\d+)?/g) ?? []).map((n) => n.replace(/\D/g, "")).sort().join("|");
const PLACEHOLDER = /\{[a-zA-Z]+\}/g;

const locales = process.argv.slice(2).length ? process.argv.slice(2) : readdirSync(dir).filter((d) => !d.startsWith("_"));
let errors = 0;
for (const l of locales) {
  const problems = [];
  let missing = 0;
  for (const kind of ["ui", "site"]) {
    const file = join(dir, l, `${kind}.json`);
    if (!existsSync(file)) { problems.push(`${kind}.json missing`); continue; }
    let dict;
    try { dict = JSON.parse(readFileSync(file, "utf8")); } catch (e) { problems.push(`${kind}.json is not valid JSON: ${e.message}`); continue; }
    if (typeof dict !== "object" || Array.isArray(dict)) { problems.push(`${kind}.json must be an object`); continue; }
    for (const en of catalog[kind]) {
      const tr = dict[en];
      if (typeof tr !== "string" || !tr.trim()) { missing++; continue; }
      if (tokens(en, PLACEHOLDER) !== tokens(tr, PLACEHOLDER)) problems.push(`placeholders differ: ${JSON.stringify(en)} → ${JSON.stringify(tr)}`);
      // Every English number must survive; extra digits are allowed (month numbers in CJK dates: 2027年3月6日).
      const trNums = digits(tr.replace(PLACEHOLDER, "")).split("|");
      const lost = digits(en.replace(PLACEHOLDER, "")).split("|").filter((n) => n && !trNums.includes(n));
      if (lost.length) problems.push(`number(s) ${lost.join(", ")} missing: ${JSON.stringify(en)} → ${JSON.stringify(tr)}`);
      for (const p of PROTECTED) if (en.includes(p) && !tr.includes(p)) problems.push(`"${p}" must stay as is: ${JSON.stringify(en)} → ${JSON.stringify(tr)}`);
    }
    for (const k of Object.keys(dict)) if (!catalog[kind].includes(k)) problems.push(`${kind}.json has a key not in the catalog: ${JSON.stringify(k).slice(0, 80)}`);
  }
  errors += problems.length;
  console.log(`${l}: ${missing} untranslated, ${problems.length} problem(s)`);
  for (const p of problems.slice(0, 40)) console.log(`  - ${p}`);
  if (problems.length > 40) console.log(`  … ${problems.length - 40} more`);
}
process.exit(errors ? 1 : 0);
