// UX step 2 (2026-11-30): every color the app draws with is a named token in css/tokens.css. Run: node --test tests/tokens.test.mjs
// No raw hex color anywhere in the app shell outside tokens.css, except the short allowlist below (each with its reason).
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), "..");
const FILES = ["index.html", "css/components.css", "engine.js", "lab.js", "qa.js", "profile.js", "figs.js", "qtypes.js", "badges.js", "assets.js", "courses.js", "upcoming.js", "order.js", "config.js"];
const HEX = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/g;
// file -> the hex values allowed there, and why
const ALLOW = {
  "index.html": { why: "theme-color metas need a literal color for the browser chrome (the --bg values)", hex: ["#f8f5ee", "#110e0b"] },
  "engine.js": { why: "the CPHIMS logo's highlight is an SVG stroke attribute (no var() there); the player diagnostics overlay is a debug tool behind a switch", hex: ["#ffffff", "#9f9"] },
  "badges.js": { why: "badge art palettes go into SVG attributes, and a badge keeps its colors in both themes", hex: ["#c2504a", "#28536b", "#c9a33a", "#f3e2a8", "#fbfaf7"] },
};

test("no raw hex color outside css/tokens.css (short allowlist)", () => {
  const bad = [];
  for (const f of FILES) {
    const p = path.join(ROOT, f);
    if (!fs.existsSync(p)) continue;
    const lines = fs.readFileSync(p, "utf8").split("\n");
    lines.forEach((line, i) => {
      for (const m of line.matchAll(HEX)) {
        if (/&#x?[0-9a-f]+;?$/i.test(line.slice(0, m.index + 1)) || line[m.index - 1] === "&") continue; // an HTML entity, not a color
        if (/(?:href|url)\(?=?["']?[^"'\s)]*$/.test(line.slice(0, m.index))) continue; // a #fragment in a link
        if ((ALLOW[f]?.hex || []).includes(m[0].toLowerCase())) continue;
        bad.push(`${f}:${i + 1} ${m[0]}`);
      }
    });
  }
  assert.deepEqual(bad, []);
});

test("css/components.css uses only named type sizes and radii", () => {
  const css = fs.readFileSync(path.join(ROOT, "css/components.css"), "utf8");
  // ID card art sizes itself in cqw (its own width) and SVG figure text in its own units; everything else is a token
  const rules = css.replace(/\/\*[\s\S]*?\*\//g, "").split("}").filter(r => !/\.id|\.fchart text|\.pkthumb|cqw/.test(r));
  const px = rules.flatMap(r => [...r.matchAll(/font-size:\s*([^;]+)/g)].map(m => m[1].trim())).filter(v => !/^(var\(--fs-[a-z]+\)|inherit)$/.test(v));
  assert.deepEqual(px, [], "font-size values that aren't --fs-* tokens");
  const rad = rules.flatMap(r => [...r.matchAll(/border-radius:\s*([^;]+)/g)].map(m => m[1].trim()))
    .filter(v => !v.split(/\s+/).every(x => /^(var\(--r-(sm|md|pill)\)|0|50%)$/.test(x)));
  assert.deepEqual(rad, [], "border-radius values that aren't --r-* tokens");
});

test("tokens.css defines every color and size name components.css uses", () => {
  const tokens = fs.readFileSync(path.join(ROOT, "css/tokens.css"), "utf8");
  const css = fs.readFileSync(path.join(ROOT, "css/components.css"), "utf8");
  const defined = new Set([...tokens.matchAll(/(--[a-z0-9-]+)\s*:/g)].map(m => m[1]));
  // set at run time or in components.css itself
  for (const m of css.matchAll(/(--[a-z0-9-]+)\s*:/g)) defined.add(m[1]);
  ["--avh", "--narbar-h", "--sll", "--tipl", "--tipr", "--tipt"].forEach(n => defined.add(n));
  const used = new Set([...css.matchAll(/var\((--[a-z0-9-]+)/g)].map(m => m[1]));
  assert.deepEqual([...used].filter(n => !defined.has(n)), []);
});
