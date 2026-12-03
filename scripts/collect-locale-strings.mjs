#!/usr/bin/env node
// Builds the translation catalog for the dictionary languages (src/i18n/dicts.ts): every English string the key pages
// show. Runs `next build` in collection mode (I18N_COLLECT, see src/i18n/site-dicts.ts), then keeps:
//   ui    every interface string (src/i18n/ui.ts and ui-sections), all of them: the header, menus and forms show on
//         every page, including the English-fallback ones;
//   site  every t() phrase the key pages used, plus every content or src/data string that actually appears in the
//         built HTML of a key page (content and data are walked whole, so unrendered text is dropped here).
// Writes src/i18n/locales/_catalog.json: { ui: [...], site: [...] }, and prints what is still untranslated per language.
//   node scripts/collect-locale-strings.mjs            build + collect
//   node scripts/collect-locale-strings.mjs --reuse    collect from the last collection build (no rebuild)
import { execSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const REC = join(root, ".i18n-collect");
const SAMPLE = "ko"; // any dictionary language: its pages render the English fallback text

if (!process.argv.includes("--reuse")) {
  rmSync(REC, { recursive: true, force: true });
  mkdirSync(REC, { recursive: true });
  execSync("npx next build", { cwd: root, stdio: "inherit", env: { ...process.env, I18N_COLLECT: REC } });
}

const recs = { ui: new Set(), t: new Set(), tree: new Set() };
for (const f of readdirSync(REC)) {
  for (const line of readFileSync(join(REC, f), "utf8").split("\n")) {
    if (!line.trim()) continue;
    const [kind, text] = JSON.parse(line);
    recs[kind]?.add(text);
  }
}

// Haystack: the built HTML of the sample language's key pages (visible text and the RSC payload), unescaped.
const htmlFiles = [];
const walk = (dir) => { for (const e of readdirSync(dir)) { const p = join(dir, e); if (statSync(p).isDirectory()) walk(p); else if (p.endsWith(".html")) htmlFiles.push(p); } };
const appDir = join(root, ".next", "server", "app");
walk(join(appDir, SAMPLE));
if (existsSync(join(appDir, `${SAMPLE}.html`))) htmlFiles.push(join(appDir, `${SAMPLE}.html`));
const norm = (s) => s.replace(/\s+/g, " ").trim();
const unescape = (s) => s
  .replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
  .replace(/\\"/g, '"').replace(/\\n/g, " ")
  .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");
const haystack = norm(htmlFiles.map((f) => unescape(readFileSync(f, "utf8"))).join(" "));

// Same id rule as looksLikeId() in src/i18n/dicts.ts: slugs, tab values and numbers are never translated.
const looksLikeId = (s) => /^[a-z0-9]+(?:[-_][a-z0-9]+)*$/.test(s) || /^[\d\s.,:/–-]+$/.test(s);
const ui = [...recs.ui].filter((s) => !looksLikeId(s)).sort();
const uiSet = new Set(ui);
const site = [...new Set([...recs.t, ...[...recs.tree].filter((s) => haystack.includes(norm(s)))])].filter((s) => !uiSet.has(s) && !looksLikeId(s)).sort();
const words = (list) => list.reduce((n, s) => n + s.split(/\s+/).length, 0);
writeFileSync(join(root, "src/i18n/locales/_catalog.json"), `${JSON.stringify({ ui, site }, null, 1)}\n`);
console.log(`Catalog: ${ui.length} interface strings (${words(ui)} words), ${site.length} page strings (${words(site)} words); ${htmlFiles.length} ${SAMPLE} pages scanned.`);

for (const l of readdirSync(join(root, "src/i18n/locales")).filter((d) => !d.startsWith("_"))) {
  const u = JSON.parse(readFileSync(join(root, "src/i18n/locales", l, "ui.json"), "utf8"));
  const s = JSON.parse(readFileSync(join(root, "src/i18n/locales", l, "site.json"), "utf8"));
  const missU = ui.filter((k) => !u[k]?.trim()).length, missS = site.filter((k) => !s[k]?.trim()).length;
  console.log(`  ${l}: ${missU} interface + ${missS} page strings untranslated`);
}
