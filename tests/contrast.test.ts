// Colour contrast (4 Dec 2026). The page scan (scripts/check-a11y.mjs) runs without a real layout, so it cannot
// measure contrast; this checks the design colours instead, against WCAG 2.1 AA (4.5:1 for body text).
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = path.resolve(__dirname, "..");
type RGB = [number, number, number];

const channel = (c: number) => { const v = c / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const luminance = ([r, g, b]: RGB) => 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
const ratio = (a: RGB, b: RGB) => { const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };
const blend = (fg: RGB, alpha: number, bg: RGB): RGB => fg.map((c, i) => alpha * c + (1 - alpha) * bg[i]) as RGB;
const hex = (h: string): RGB => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB;

// The palette, read from globals.css so a token change is checked too.
const globals = readFileSync(path.join(ROOT, "src/app/globals.css"), "utf8");
const token = (name: string) => { const m = globals.match(new RegExp(`--${name}: (#[0-9a-f]{6});`, "i")); if (!m) throw new Error(`--${name} not found`); return hex(m[1]); };
const ink = token("ink"), graphite = token("graphite"), bone = token("bone"), stone = token("stone"), olive = token("olive"), signal = token("signal"), white = token("white");

describe("colour contrast", () => {
  it.each([
    ["ink on bone (body text)", ink, bone],
    ["ink on stone", ink, stone],
    ["olive on bone (captions)", olive, bone],
    ["olive on stone", olive, stone],
    ["olive on white", olive, white],
    ["white on ink (dark sections)", white, ink],
    ["white on graphite", white, graphite],
    ["ink on signal (buttons)", ink, signal],
    ["signal on ink (dark-section accents)", signal, ink],
  ])("%s reaches 4.5:1", (_, fg, bg) => {
    expect(ratio(fg as RGB, bg as RGB)).toBeGreaterThanOrEqual(4.5);
  });

  // Translucent text: white on the dark sections (checked on graphite, the lightest of them) and ink on the light
  // ones (checked on bone). Large display numerals only need 3:1 and are listed by selector.
  const LARGE_TEXT = [".ct10-num"];
  const cssFiles = [path.join(ROOT, "src/app/globals.css"), ...readdirSync(path.join(ROOT, "src/styles")).filter((f) => f.endsWith(".css")).map((f) => path.join(ROOT, "src/styles", f))];
  const faint: string[] = [];
  for (const file of cssFiles) {
    readFileSync(file, "utf8").split("\n").forEach((line, i) => {
      if (/\/\*/.test(line.trim().slice(0, 2)) || LARGE_TEXT.some((s) => line.startsWith(`${s} `))) return;
      for (const m of line.matchAll(/(?:^|[;{ ])color: rgba\((\d+), ?(\d+), ?(\d+), ?(0?\.\d+)\)/g)) {
        const rgb = [Number(m[1]), Number(m[2]), Number(m[3])] as RGB;
        const alpha = Number(m[4]);
        // Near-invisible values are decorative (watermark letters, hidden states), not text people need to read.
        if (alpha < 0.12) continue;
        const isWhite = rgb.every((c) => c === 255);
        const isInk = rgb[0] === ink[0] && rgb[1] === ink[1] && rgb[2] === ink[2];
        if (!isWhite && !isInk) continue;
        const bg = isWhite ? graphite : bone;
        const r = ratio(blend(rgb, alpha, bg), bg);
        if (r < 4.5) faint.push(`${path.relative(ROOT, file)}:${i + 1} ${m[0].trim()} = ${r.toFixed(2)}:1`);
      }
    });
  }
  it("no translucent text falls below 4.5:1", () => {
    expect(faint).toEqual([]);
  });

  // The see-through header is white, so every section a page may open with under it (scripts/check-a11y.mjs
  // DARK_OPENERS) needs a dark background of its own for the moments before its photo or video paints.
  const scan = readFileSync(path.join(ROOT, "scripts/check-a11y.mjs"), "utf8");
  const openers = JSON.parse(scan.match(/const DARK_OPENERS = (\[[^\]]*\])/)?.[1] ?? "[]") as string[];
  const css = cssFiles.map((f) => readFileSync(f, "utf8")).join("\n");
  it.each(openers)("opening section .%s has a dark background under the white header", (cls) => {
    expect(new RegExp(`(^|[\\s,])\\.${cls}\\s*\\{[^}]*background:[^;}]*var\\(--ink\\)`, "m").test(css)).toBe(true);
  });
  it("finds the opening sections list", () => expect(openers.length).toBeGreaterThan(0));
});
