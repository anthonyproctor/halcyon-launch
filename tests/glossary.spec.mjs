// Glossary (2026-12-20): a course that declares guide.js in courses.js loads courses/<id>/guide.js with the rest of its book, and a guide
// of kind:"term" entries only (no svg, photo or scene) is the book's Glossary: text sheets with an "On the exam" heading, a list with no
// thumbnails, and a World tab named Glossary. The guide file is a fixture served for this test (route mock), never the real one.
import { test, expect } from "@playwright/test";

const T = (id, title, aliases, from, extra) => ({ id, kind: "term", title, kicker: "Fixture term", aliases, what: `What ${title} means, fixture text.`, levels: [{ from, text: `On the exam, ${title} fixture level.` }], ...extra });
const BASE = [T("ic", "Incident command", ["Capitol Hill"], 1), T("later", "Later term", ["Commerce City"], 5)]; // aliases: words on chapter 1's first page
const body = ents => `window.HALCYON_GUIDE=window.HALCYON_GUIDE||{};window.HALCYON_GUIDE.cphims=${JSON.stringify(ents)};`;
async function mock(page, ents) { await page.route("**/courses/cphims/guide.js", route => route.fulfill({ status: 200, contentType: "application/javascript", body: body(ents || BASE) })) }
async function open(page, route) { await page.goto("about:blank"); await page.goto(route) }
const ready = page => page.waitForFunction(() => window.HALCYON_GUIDE && window.HALCYON_GUIDE.cphims && document.querySelector("a.fglink"));
// the page's words, split as the narration highlighter does, with and without the links: they must match
const sameWords = page => page.evaluate(() => [...document.querySelectorAll("#page a.fglink")].every(a => {
  const p = a.closest("p"), words = el => { const out = [], tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); while (tw.nextNode()) out.push(...tw.currentNode.nodeValue.split(/\s+/).filter(Boolean)); return out };
  const c = p.cloneNode(true); c.querySelectorAll("a.fglink").forEach(x => x.replaceWith(...x.childNodes)); c.normalize();
  return JSON.stringify(words(p)) === JSON.stringify(words(c)) && p.textContent === c.textContent;
}));

test("a CPHIMS chapter links the first mention of an unlocked term, and its sheet is text with On the exam", async ({ page }) => {
  await mock(page);
  await open(page, "/#cphims/full/1");
  await ready(page);
  const link = page.locator('#page a.fglink[data-fg="ic"]');
  await expect(link).toHaveCount(1); // first mention only
  await expect(link).toHaveText("Capitol Hill"); // No Match ch1 (2026-12-21): "on Capitol Hill at 11:44" // whole words: the link grows to the spaces around the match
  await expect(page.locator('#page a.fglink[data-fg="later"]')).toHaveCount(0); // locked until chapter 5
  expect(await sameWords(page)).toBe(true);
  await link.click();
  const sheet = page.locator("#fgsheet");
  await expect(sheet).toBeVisible();
  await expect(sheet.locator("#fgtitle")).toHaveText("Incident command");
  await expect(sheet).toContainText("Fixture term");
  await expect(sheet).toContainText("What Incident command means, fixture text.");
  await expect(sheet.locator("h3", { hasText: "On the exam" })).toHaveCount(1);
  await expect(sheet).toContainText("On the exam, Incident command fixture level.");
  await expect(sheet).not.toContainText("So far in the story");
  await expect(sheet.locator("figure, svg, img")).toHaveCount(0); // no empty picture box
  await page.keyboard.press("Escape");
  await expect(sheet).toHaveCount(0);
  await expect(link).toBeFocused();
  await expect(page).toHaveURL(/#cphims\/full\/1$/);
  await link.click();
  await page.locator("#fgfull").click();
  await expect(page).toHaveURL(/#cphims\/guide\/ic$/);
  await expect(page.locator("#page h1")).toHaveText("Incident command");
  await expect(page.locator("#page h2", { hasText: "On the exam" })).toHaveCount(1);
  await expect(page.locator("#page .fgfig, #page figure")).toHaveCount(0);
  await expect(page.locator("#fgback")).toHaveText("Glossary");
});

test("the Glossary list: a Glossary tab, no thumbnails, and a locked term says Unlocks in chapter N", async ({ page }) => {
  await mock(page);
  await open(page, "/#cphims/guide");
  await expect(page.locator("#fggrid")).toBeVisible();
  await expect(page.locator("#page h1")).toHaveText("World");
  await expect(page.getByRole("tab", { name: "Glossary" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tab", { name: "Places and things" })).toHaveCount(0);
  await expect(page.locator("#page")).not.toContainText("Pictures of the places");
  const cards = page.locator("#fggrid .fgcard");
  await expect(cards).toHaveCount(2);
  await expect(page.locator("#fggrid .fgthumb, #fggrid svg")).toHaveCount(0);
  await expect(cards.nth(0).locator(".fgtext b")).toHaveText("Incident command");
  const locked = page.locator('#fggrid [data-fglocked="later"]');
  await expect(locked).toBeDisabled();
  await expect(locked).toContainText("Unlocks in chapter 5");
  await expect(locked).not.toContainText("Later term");
  await open(page, "/#cphims/guide/later");
  await expect(page.locator("#page")).toContainText("Unlocks in chapter 5.");
  await expect(page.locator("#page")).not.toContainText("fixture level");
  await expect(page.locator("#fgback")).toHaveText("Glossary");
  // the People tab names the other tab Glossary too
  await page.locator("#fgback").click();
  await page.getByRole("tab", { name: "People" }).click();
  await expect(page).toHaveURL(/#cphims\/cast$/);
  await expect(page.getByRole("tab", { name: "Glossary" })).toHaveAttribute("aria-selected", "false");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
});

test("links never cross a speaker tag, sit whole inside one, wrap already wrapped words, and run twice without a second link", async ({ page }) => {
  await mock(page, [...BASE, T("pair", "Pair", ["zzone zztwo"], 1), T("insaid", "In said", ["zzthree"], 1), T("wrapped", "Wrapped", ["zzfour zzfive"], 1)]);
  await open(page, "/#cphims/full/1");
  await ready(page);
  const r = await page.evaluate(() => {
    const d = document.createElement("div"); d.className = "story";
    d.innerHTML = '<p id="zz1"><span class="said" data-who="Maria">"I called zzone</span> zztwo first."</p><p id="zz2">Then zzone zztwo again, and <span class="said" data-who="Ochoa">"zzthree is here,"</span> she said.</p><p id="zz3">Later zzfour zzfive came up.</p>';
    document.getElementById("page").appendChild(d);
    const said = [...d.querySelectorAll(".said")].map(s => s.textContent);
    const n0 = __fg.wrap("#zz3"); // the narration wrapped these words before the guide arrived
    __fg.link(); __fg.link(); // the whole book arriving runs it again: no second link
    const a = id => [...document.querySelectorAll(`#page a.fglink[data-fg="${id}"]`)];
    const w = a("wrapped")[0];
    return {
      pair: a("pair").map(x => x.closest("p").id), crossSaid: !!document.querySelector("#zz1 a.fglink"),
      insaid: a("insaid").map(x => !!x.closest('.said[data-who="Ochoa"]')), said: [...d.querySelectorAll(".said")].map(s => s.textContent), saidBefore: said,
      wrapped: a("wrapped").length, wrapKids: w ? [...w.children].map(c => c.className + ":" + c.textContent) : [], nested: document.querySelectorAll("#page .w .w").length,
      n0, n1: __fg.wrap("#zz3"), nested2: document.querySelectorAll("#page .w .w").length, ic: a("ic").length,
      text: [...d.querySelectorAll("p")].map(p => p.textContent)
    };
  });
  expect(r.crossSaid).toBe(false); // a match that runs out of a speaker tag is skipped...
  expect(r.pair).toEqual(["zz2"]); // ...and the next mention gets the link
  expect(r.insaid).toEqual([true]); // a match wholly inside one is linked inside it, the tag kept
  expect(r.said).toEqual(r.saidBefore);
  expect(r.wrapped).toBe(1);
  expect(r.wrapKids).toEqual(["w:zzfour", "w:zzfive"]); // the link holds the word spans, it doesn't split them
  expect(r.nested).toBe(0);
  expect(r.n1).toBe(r.n0); // wrapping again finds the same words, no nested spans
  expect(r.nested2).toBe(0);
  expect(r.ic).toBe(1);
  expect(r.text).toEqual(['"I called zzone zztwo first."', 'Then zzone zztwo again, and "zzthree is here," she said.', "Later zzfour zzfive came up."]);
  expect(await sameWords(page)).toBe(true);
});

test("a course without guide.js never asks for one, and PMP keeps Places and things", async ({ page }) => {
  const asked = [];
  page.on("request", q => { if (/\/guide\.js(\?|$)/.test(q.url())) asked.push(q.url()) });
  await open(page, "/#cisa/guide");
  await expect(page.locator("#page h1")).toHaveText("World");
  await expect(page.locator("#page [role=tab]")).toHaveCount(0);
  expect(asked).toEqual([]);
  await open(page, "/#pmp/guide");
  await expect(page.getByRole("tab", { name: "Places and things" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tab", { name: "Glossary" })).toHaveCount(0);
  await expect(page.locator("#fggrid .fgthumb").first()).toBeVisible();
});
