#!/usr/bin/env node
// Accessibility scan of the prerendered pages (4 Dec 2026): runs axe-core (WCAG 2.1 A/AA rules) on every built HTML
// page in every language, in jsdom (no browser). Colour contrast needs real layout, so it is checked separately from
// the design colours (tests/contrast.test.ts). Run after `next build`:
//   node scripts/check-a11y.mjs            summary; exit 1 when any violation is found
//   node scripts/check-a11y.mjs --limit 20 first 20 pages (quick look)
//   node scripts/check-a11y.mjs --json out.json   also write every violation
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, relative, sep } from "node:path";
import { JSDOM, VirtualConsole } from "jsdom";

const require = createRequire(import.meta.url);
const AXE = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const ROOT = join(process.cwd(), ".next", "server", "app");
const arg = (name) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : undefined; };
const limit = Number(arg("--limit") ?? Infinity);
const jsonOut = arg("--json");

const walk = (dir) => readdirSync(dir).flatMap((e) => { const p = join(dir, e); return statSync(p).isDirectory() ? walk(p) : [p]; });
// Skipped: the admin and staff sign-in, Next's internal crash page, and pages rendered per request (their build file is
// an empty shell: the account area), which only a browser run can check.
const SKIP = /^\/(admin|login$|_global-error$)/;
const pages = walk(ROOT)
  .filter((p) => p.endsWith(".html"))
  .map((file) => ({ file, url: "/" + relative(ROOT, file).split(sep).join("/").replace(/\.html$/, "").replace(/^index$/, "") }))
  // Page shells (a dynamic route's template, or the per-request account area) have no rendered <main>.
  .filter(({ url, file }) => !SKIP.test(url) && !url.includes("[") && readFileSync(file, "utf8").includes('id="main-content"'))
  .sort((a, b) => a.url.localeCompare(b.url))
  .slice(0, limit);

// Known false alarms, each checked by hand. jsdom applies no CSS, so it sees elements the stylesheet hides:
// - the footer menu exists twice, for desktop and phone, and globals.css shows exactly one at every width
//   (.footer-nav-mobile is display: none above 760px, .footer-nav-desktop below), so it is unique to assistive tech.
const FALSE_ALARMS = [{ id: "landmark-unique", target: /footer-nav-(desktop|mobile)/ }];
const falseAlarm = (id, node) => FALSE_ALARMS.some((f) => f.id === id && f.target.test(`${node.target.join(" ")} ${node.html}`));

const quiet = new VirtualConsole();
const byRule = new Map();
const all = [];
for (const { file, url } of pages) {
  const dom = new JSDOM(readFileSync(file, "utf8"), { url: `http://localhost${url}`, runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: quiet });
  dom.window.eval(AXE);
  const result = await dom.window.axe.run(dom.window.document, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"] },
    rules: { "color-contrast": { enabled: false } },
    resultTypes: ["violations"],
  });
  for (const raw of result.violations) {
    const v = { ...raw, nodes: raw.nodes.filter((n) => !falseAlarm(raw.id, n)) };
    if (!v.nodes.length) continue;
    const entry = byRule.get(v.id) ?? { id: v.id, impact: v.impact, help: v.help, pages: 0, nodes: 0, examples: [] };
    entry.pages += 1;
    entry.nodes += v.nodes.length;
    if (entry.examples.length < 3) entry.examples.push(`${url}: ${v.nodes[0]?.target?.join(" ")} ${v.nodes[0]?.html?.slice(0, 120) ?? ""}`);
    byRule.set(v.id, entry);
    all.push({ url, id: v.id, impact: v.impact, nodes: v.nodes.map((n) => ({ target: n.target, html: n.html.slice(0, 200), summary: n.failureSummary })) });
  }
  dom.window.close();
}
const rules = [...byRule.values()].sort((a, b) => b.pages - a.pages);
console.log(`${pages.length} pages scanned; ${rules.length} rule(s) with violations.`);
for (const r of rules) {
  console.log(`- ${r.id} [${r.impact}] on ${r.pages} page(s), ${r.nodes} element(s): ${r.help}`);
  for (const e of r.examples) console.log(`    ${e}`);
}
if (jsonOut) writeFileSync(jsonOut, JSON.stringify(all, null, 1));
process.exit(rules.length ? 1 : 0);
