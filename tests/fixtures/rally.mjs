// Caution Three isn't in courses.js yet: put its entry (courses/rally/entry.js) on the end of the file as it's served, and open one of its pages.
import { expect } from "@playwright/test"; import fs from "node:fs";
const ENTRY = fs.readFileSync(new URL("../../courses/rally/entry.js", import.meta.url), "utf8") + '\nHALCYON_COURSES.find(c => c.id === "rally").status = "live";';
// audio: the book as it'll be once it's recorded (a spec brings its own timings)
export async function rally(page, audio) { await page.route(/\/courses\.js(\?|$)/, async r => { const res = await r.fetch(); await r.fulfill({ response: res, body: (await res.text()) + "\n" + ENTRY + (audio ? '\nHALCYON_COURSES.find(c => c.id === "rally").textOnly = false;' : "") }) }) }
export async function open(page, route) { await page.goto("about:blank"); await page.goto("/#rally/" + route); await expect(page.locator("#page h1, #page .drun, #page fieldset.qitem, #page h2").first()).toBeVisible({ timeout: 30_000 }) }
export const noSide = page => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
export const SIZES = [["390", { width: 390, height: 844 }], ["1280", { width: 1280, height: 800 }]];
export const LOOKS = SIZES.flatMap(([n, viewport]) => ["light", "dark"].map(colorScheme => [n, viewport, colorScheme]));
