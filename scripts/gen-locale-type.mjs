#!/usr/bin/env node
// Generates src/styles/i18n-locale-type.css: per-language type fitting for every non-English page (3 Dec 2026; it
// replaces scripts/gen-fil-type.mjs, whose Filipino rules are kept unchanged as the first group).
//
// The site's uppercase labels, buttons, eyebrows, chips and footer headings are widely tracked (.08em-.28em), and its
// display headings are sized for short English words. Other languages need different fitting:
//   Philippine (fil, bcl, ceb)  words 30-60% longer: tracking x0.6, headings unchanged (the Filipino rules as before)
//   Spanish, Portuguese         longer words: tracking x0.75, display headings x0.94
//   Russian                     long words, wide Cyrillic capitals: tracking x0.6, display headings x0.9
//   Korean, Japanese, Chinese   tracking breaks CJK text apart: wide tracking removed, display headings x0.86
// The script copies every letter-spacing rule (scaled when at least MIN_EM), and every font-size rule of each selector
// that has a display size (at least MIN_PX anywhere), scaled when it is that large. Each copy keeps its original
// selector, @media wrapper and source order, so desktop, tablet and phone sizes are each fitted, and every selector gains
// the same specificity (+0,1,1), so the cascade between the original rules is preserved. English is untouched.
//
//   node scripts/gen-locale-type.mjs           regenerate (run after changing letter-spacing or font sizes)
//   node scripts/gen-locale-type.mjs --check   exit 1 if the generated file is out of date
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";

const MIN_EM = 0.04;
const MIN_PX = 40;
const GROUPS = [
  { name: "Philippine languages", tags: ["fil", "bcl", "ceb"], letter: 0.6, size: 1 },
  { name: "Spanish and Portuguese", tags: ["es", "pt"], letter: 0.75, size: 0.94 },
  { name: "Russian", tags: ["ru"], letter: 0.6, size: 0.9 },
  { name: "Korean, Japanese, Chinese", tags: ["ko", "ja", "zh-Hans"], letter: 0, size: 0.86 },
];

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(root, "src", "styles", "i18n-locale-type.css");
const SOURCES = [
  "src/app/globals.css",
  "src/styles/legal.css",
  "src/styles/find-us.css",
  "src/styles/join-flow.css",
  "src/styles/consent.css",
  "src/styles/social.css",
  "src/styles/ai-label.css",
  "src/components/payments/payments.css",
  "src/components/home/HomeOfferModal.css",
  "src/app/membership/membership.css",
  "src/app/membership/founding/founding.css",
];
const GLOBAL_IMPORTS = /@import\s+"\.\.\/styles\/([\w-]+\.css)";/g;
const OWN = new Set(["i18n-locale-type.css", "i18n-fil-type.css", "i18n-locales.css"]);

function prefixer(tags) {
  const host = tags.length === GROUPS.flatMap((g) => g.tags).length ? 'html:not([lang="en"])' : tags.length === 1 ? `html[lang="${tags[0]}"]` : `html:is(${tags.map((t) => `[lang="${t}"]`).join(", ")})`;
  return (selector) => {
    const s = selector.trim();
    if (/^html(?![\w-])/.test(s)) return host + s.slice(4);
    if (/^:root(?![\w-])/.test(s)) return host + s.slice(5);
    return `${host} ${s}`;
  };
}

const fmtNum = (n) => String(Math.round(n * 1000) / 1000).replace(/^0\./, ".").replace(/^-0\./, "-.");

/** Wide em tracking scaled by `factor`; anything else (0, normal, px, negative, var()) is null. */
function scaledLetter(value, factor) {
  const m = /^(\.\d+|\d+(?:\.\d+)?)em$/.exec(value.trim());
  if (!m || parseFloat(m[1]) < MIN_EM) return null;
  return factor === 0 ? "0" : `${fmtNum(parseFloat(m[1]) * factor)}em`;
}

/** Largest size in px a font-size value can reach (px, rem at 16px; vw/vh ignored), or 0. */
function maxPx(value) {
  let max = 0;
  for (const [, n, unit] of value.matchAll(/(-?\d*\.?\d+)(px|rem)\b/g)) max = Math.max(max, parseFloat(n) * (unit === "rem" ? 16 : 1));
  return max;
}
/** Every length in a font-size value scaled by `factor` (px, rem, em, vw, vh, vmin, vmax, svw, dvw, cqi). */
function scaledSize(value, factor) {
  return value.replace(/(-?\d*\.?\d+)(px|rem|em|vw|vh|vmin|vmax|svw|dvw|cqi)\b/g, (_, n, unit) => `${fmtNum(parseFloat(n) * factor)}${unit}`);
}

function insideKeyframes(node) {
  for (let p = node.parent; p; p = p.parent) if (p.type === "atrule" && /keyframes$/.test(p.name)) return true;
  return false;
}
function wrappers(node) {
  const out = [];
  for (let p = node.parent; p && p.type !== "root"; p = p.parent) if (p.type === "atrule") out.unshift(`@${p.name} ${p.params}`);
  return out;
}
const wrap = (node, line) => {
  const w = wrappers(node);
  return w.length ? `${w.map((x) => `${x} { `).join("")}${line}${" }".repeat(w.length)}` : line;
};
const lastDecl = (rule, prop) => { let d = null; rule.each((x) => { if (x.type === "decl" && x.prop === prop) d = x; }); return d; };

const files = [];
for (const src of SOURCES) {
  if (!existsSync(join(root, src))) continue;
  if (src.endsWith("globals.css")) {
    for (const [, name] of readFileSync(join(root, src), "utf8").matchAll(GLOBAL_IMPORTS)) if (!OWN.has(name)) files.push(`src/styles/${name}`);
  }
  files.push(src);
}
const trees = files.map((f) => ({ file: f, tree: postcss.parse(readFileSync(join(root, f), "utf8"), { from: f }) }));

// Selectors that have a display-size font-size anywhere: all their font-size rules are copied, to keep their cascade.
const display = new Set();
for (const { tree } of trees) tree.walkRules((rule) => {
  if (insideKeyframes(rule)) return;
  const d = lastDecl(rule, "font-size");
  if (d && maxPx(d.value) >= MIN_PX) rule.selectors.forEach((s) => display.add(s.trim()));
});

// One pass over the rules; for each rule the groups that end up with the same value share one line (one :is() host),
// so identical resets are written once. Per-group source order, and so each group's cascade, is unchanged.
const ALL_TAGS = GROUPS.flatMap((g) => g.tags);
const blocks = [];
let count = 0;
const emit = (rule, prop, perGroup, lines) => {
  const buckets = new Map();
  perGroup.forEach((value, i) => { if (value != null) buckets.set(value, [...(buckets.get(value) ?? []), ...GROUPS[i].tags]); });
  for (const [value, tags] of buckets) {
    const prefix = prefixer(tags.length === ALL_TAGS.length ? ALL_TAGS : tags);
    const sels = prop === "font-size" ? rule.selectors.filter((x) => display.has(x.trim())) : rule.selectors;
    lines.push(wrap(rule, `${sels.map(prefix).join(", ")} { ${prop}: ${value}; }`));
  }
};
for (const { file, tree } of trees) {
  const lines = [];
  tree.walkRules((rule) => {
    if (insideKeyframes(rule)) return;
    const ls = lastDecl(rule, "letter-spacing");
    if (ls) emit(rule, "letter-spacing", GROUPS.map((g) => (scaledLetter(ls.value, g.letter) ?? ls.value) + (ls.important ? " !important" : "")), lines);
    const fs = lastDecl(rule, "font-size");
    if (fs && rule.selectors.some((x) => display.has(x.trim()))) {
      const big = maxPx(fs.value) >= MIN_PX;
      emit(rule, "font-size", GROUPS.map((g) => (g.size === 1 ? null : (big ? scaledSize(fs.value, g.size) : fs.value) + (fs.important ? " !important" : ""))), lines);
    }
  });
  if (lines.length) { blocks.push(`/* ${file} */`, ...lines); count += lines.length; }
}
blocks.unshift(`/* Groups: ${GROUPS.map((g) => `${g.name} (${g.tags.join(", ")}) tracking x${g.letter}, display sizes x${g.size}`).join("; ")}. */`);

const output = `/* GENERATED by scripts/gen-locale-type.mjs: do not edit by hand. Run \`npm run i18n:locale-type\` after changing a
   letter-spacing or a display font-size in the stylesheets listed there. Non-English pages only; English is unchanged. */
${blocks.join("\n")}
`;
if (process.argv.includes("--check")) {
  const current = existsSync(OUT) ? readFileSync(OUT, "utf8") : "";
  if (current.replace(/\r\n/g, "\n") !== output) { console.error(`${relative(root, OUT)} is out of date. Run: npm run i18n:locale-type`); process.exit(1); }
  console.log(`${relative(root, OUT)} is up to date.`);
} else {
  writeFileSync(OUT, output);
  console.log(`Wrote ${relative(root, OUT)} (${count} rules, ${GROUPS.length} language groups, ${files.length} files).`);
}
