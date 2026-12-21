// The two PMP books in a browser (2026-12-21): which is which on the Library and About pages, the text only and not out yet states, and
// progress, badges and readiness that stay with their own book. Runs once No Cure, No Pay's first chapter is out (courses.js status).
import { test, expect } from "@playwright/test"; import fs from "node:fs";
const W = {}; new Function("window", fs.readFileSync(new URL("../courses.js", import.meta.url), "utf8"))(W);
const pmp = W.HALCYON_COURSES.find(c => c.id === "pmp"), sal = W.HALCYON_COURSES.find(c => c.id === "salvage");
test.skip(sal.status !== "live", "No Cure, No Pay isn't out yet");
const out = sal.scripts.filter(s => /^full\/ch\d+\.js$/.test(s)).length;
const errors = page => { const e = []; page.on("pageerror", x => e.push(x.message)); page.on("console", m => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) e.push(m.text()) });
  page.on("response", r => { if (r.status() === 404 && /salvage/.test(r.url())) e.push("404 " + r.url()) }); return e };
const keys = p => p.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(k => /^halcyon\.c\d+$/.test(k)).map(k => [k.slice(9), localStorage.getItem(k)])));

test("the Library and About pages say which PMP book is which", async ({ page }) => {
  const e = errors(page);
  await page.goto("/#library");
  await expect(page.locator('[data-course="pmp"] .libnote')).toHaveText(pmp.shelfNote);
  await expect(page.locator('[data-course="salvage"] .libnote')).toHaveText(`${sal.shelfNote}${out < sal.planned ? ` ${out} of ${sal.planned} chapters ${out === 1 ? "is" : "are"} out.` : ""}`);
  await expect(page.locator(".libnote")).toHaveCount(2);
  await page.locator('[data-about="salvage"]').click();
  await expect(page.locator("#sibnote")).toContainText(sal.siblingNote);
  await expect(page.locator("#page .marks")).toContainText("isn't affiliated with or endorsed by Project Management Institute (PMI)");
  await expect(page.locator("#aboutbook")).toHaveCount(sal.textOnly ? 0 : 1);
  await page.locator("#aboutsib").click();
  await expect(page.locator("#page h1")).toHaveText("The Halcyon Launch");
  await expect(page.locator("#sibnote")).toContainText(pmp.siblingNote);
  await expect(page.locator("#aboutbook")).toHaveCount(1);
  expect(e).toEqual([]);
});

test("chapters that aren't out, missing audio, no practice exam and no portraits all read right", async ({ page }) => {
  const e = errors(page);
  await page.goto("/#salvage/home");
  await expect(page.locator("#page .ctile")).toHaveCount(out);
  if (sal.textOnly) { await expect(page.locator("#textonly")).toBeVisible(); await expect(page.locator("#hfree")).toHaveCount(0) }
  if (!sal.mockForms) await expect(page.locator("#mocksoon")).toBeVisible();
  await expect(page.locator("#page")).not.toContainText(/undefined|NaN/);
  if (sal.textOnly) { await page.goto("/#salvage/listen"); await expect(page.locator("#page")).toContainText("isn't recorded yet"); await expect(page.locator("#page .brow")).toHaveCount(0) }
  await page.goto("/#salvage/cast");
  await expect(page.locator("#page")).toContainText("Tamsin Pascoe");
  expect(await page.locator("#page img").evaluateAll(L => L.filter(i => i.complete && !i.naturalWidth).length)).toBe(0);
  await expect(page.locator("#page")).not.toContainText(/undefined|NaN/);
  if (!sal.mockForms) { await page.goto("/#salvage/mock"); await expect(page.locator("#page")).toContainText("still being written") }
  expect(e).toEqual([]);
});

test("reading one PMP book never writes to the other", async ({ page }) => {
  const choose = async id => {
    await page.goto(`/#${id}/full/1`);
    await expect(page.locator("#page .chhead")).toBeVisible();
    for (let i = 0; i < 6 && !(await page.locator("#page .choice").count()); i++) await page.locator("#fnext").click();
    await page.locator("#page .choice").first().click();
    await expect(page.locator("#page .outcome")).toBeVisible();
  };
  await page.goto("/#pmp/home"); await expect(page.locator("#page h1")).toHaveText("The Halcyon Launch");
  await choose("salvage");
  const a = await keys(page), mine = k => +k >= 80000 && +k < 90000, shared = k => +k >= 99990;
  expect(Object.keys(a).filter(k => mine(k) && +k === 80101)).toHaveLength(1);
  expect(Object.keys(a).filter(k => +k === 201)).toEqual([]); // the first book's chapter 1
  const before = Object.fromEntries(Object.entries(a).filter(([k]) => mine(k) && +k % 10000 < 901));
  await choose("pmp");
  const b = await keys(page);
  expect(b["201"]).toBeTruthy();
  expect(Object.fromEntries(Object.entries(b).filter(([k]) => mine(k) && +k % 10000 < 901))).toEqual(before);
  expect(Object.keys(b).filter(k => !mine(k) && !shared(k) && +k >= 10000)).toEqual([]);
});

test("badges and readiness belong to the book that earned them", async ({ page }) => {
  await page.goto("/robots.txt");
  await page.evaluate(() => { const now = Date.now();
    localStorage.setItem("halcyon.c908", JSON.stringify({ v: 1, since: now, at: now, got: { "pmp-ch01": { at: now, seen: 1 } }, snap: { ready: 61, ch: [1, 15], at: now } })) });
  await page.goto("/#salvage/progress");
  await expect(page.locator("#page")).toContainText("Tide marks");
  await expect(page.locator("#page")).not.toContainText("Twenty Six Months");
  await expect(page.locator("#page")).not.toContainText("Launch poll");
  await page.goto("/#pmp/progress");
  await expect(page.locator("#page")).toContainText("Mission patches");
  await expect(page.locator("#page")).toContainText("Twenty Six Months");
  await expect(page.locator("#page")).not.toContainText("Tide marks");
  const k = await keys(page);
  expect(JSON.parse(k["80908"] || '{"got":{}}').got).toEqual({});
});
