// Two Minutes Dead's coasters and World guide in the app (2026-12-29): the shelf, a toast, the profile and the guide on a phone and a laptop, light and dark, and what a new reader can't see yet.
import { test, expect } from "@playwright/test";
const SIZES = [["phone", { width: 390, height: 844 }], ["laptop", { width: 1280, height: 900 }]], M = () => ({ trust: 50, conf: 50, health: 50 });
const state = (o = {}) => ({ pos: 0, max: 0, picks: {}, m: M(), score: 0, flags: {}, dom: { People: [0, 0], Process: [0, 0], "Business Environment": [0, 0] }, drills: {}, ex: null, quiz: null, ...o });
const put = (page, S) => page.evaluate(S => { for (const [k, v] of Object.entries(S)) localStorage.setItem("halcyon.c" + k, JSON.stringify(v)) }, S);
const go = async (page, url) => { await page.goto("about:blank"); await page.goto(url) }; // a real load, so what was put in storage is read
const done = (...L) => Object.fromEntries(L.map(n => [100100 + n, state({ pos: 99, max: 99 })]));
const noSide = page => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
const watch = page => { const e = []; page.on("pageerror", x => e.push(String(x))); page.on("response", r => { if (r.status() >= 400 && /heist\/(art|guide)|badges/.test(r.url())) e.push(r.status() + " " + r.url()) }); return e };

for (const [name, viewport] of SIZES) for (const colorScheme of ["light", "dark"]) test(`the shelf, the guide and the profile fit, ${name}, ${colorScheme}`, async ({ page }) => {
  const e = watch(page); await page.setViewportSize(viewport); await page.emulateMedia({ colorScheme }); await page.goto("/robots.txt"); await put(page, done(1, 2, 3, 4, 5, 6));
  await go(page, "/#heist/progress"); await expect(page.locator("#shelf")).toContainText("Your coasters"); await expect(page.locator("#shelf .bdg.got")).toHaveCount(7); await expect(page.locator("#shelf .chl")).toHaveCount(6); await expect(page.locator("#shelf .bdg.hidden")).toHaveCount(9); await expect(page.locator("#readyh")).toHaveText("Hand strength");
  await expect(page.locator("#shelf")).not.toContainText(/Eleven|The Last Chair|The Wrong Funeral|So I Picked|Say It, Then|undefined/); expect(await noSide(page)).toBeLessThanOrEqual(0);
  await go(page, "/#heist/guide"); await expect(page.locator(".fgcard").first()).toBeVisible(); expect(await noSide(page)).toBeLessThanOrEqual(0);
  await page.locator('.fgcard[data-fg="earl"]').click(); await expect(page.locator("#page .fgscene img")).toHaveAttribute("src", /f5p3\.jpg$/); await expect.poll(() => page.locator("#page .fgscene img").evaluate(i => i.naturalWidth)).toBe(1280); await expect(page.locator("#page")).toContainText("She got on."); await expect(page.locator("#page")).not.toContainText("canoe"); expect(await noSide(page)).toBeLessThanOrEqual(0);
  await go(page, "/#me"); await expect(page.locator(".idcard.id-heist .idlogo")).toBeVisible(); await expect(page.locator(".idcard.id-heist").first()).toContainText("Napkins: 6 of 12"); await expect(page.locator('.mbook[data-book="heist"]')).toContainText("Your coasters"); expect(await noSide(page)).toBeLessThanOrEqual(0); expect(e).toEqual([]);
});

test("the guide opens with chapter 1's entries and says when each of the others comes; the World page has both tabs", async ({ page }) => {
  const e = watch(page); await page.goto("/#heist/guide"); await expect(page.locator("#page .wtab")).toHaveText(["People", "Places and things"]);
  const G = await page.evaluate(() => window.HALCYON_GUIDE.heist.map(x => ({ id: x.id, title: x.title, from: Math.min(...x.levels.map(l => l.from)) }))); await expect(page.locator(".fgcard")).toHaveCount(G.length);
  for (const x of G) if (x.from === 1) await expect(page.locator(`.fgcard[data-fg="${x.id}"]`)).toBeEnabled(); else await expect(page.locator(`[data-fglocked="${x.id}"]`)).toContainText(`Unlocks in chapter ${x.from}`);
  const seen = await page.locator("#page").innerText(); for (const x of G) if (x.from > 1) expect(seen).not.toContain(x.title); await expect(page.locator('.fgcard img[src*="f7p8"], .fgcard img[src*="f10p7"]')).toHaveCount(0); // not even the picture is asked for
  await expect(page.locator('.fgcard[data-fg="solitaire"] .fgthumb img')).toHaveAttribute("src", /full-ch01\.jpg$/); expect(e).toEqual([]);
});

test("a place in the story opens its picture in a sheet, and a word in the lesson opens what it means", async ({ page }) => {
  const e = watch(page); await page.goto("/#heist/full/1"); const a = page.locator('#page a.fglink[data-fg="miasplace"]'); await expect(a).toBeVisible({ timeout: 15_000 }); await a.click();
  await expect(page.locator("#fgsheet .fgscene img")).toHaveAttribute("src", /f1p1\.jpg$/); await expect(page.locator("#fgsheet")).toContainText("I had my suit on."); await expect(page.locator("#fgsheet")).not.toContainText("jars"); expect(await noSide(page)).toBeLessThanOrEqual(0); await page.keyboard.press("Escape"); await expect(page.locator("#fgsheet")).toHaveCount(0);
  await go(page, "/#heist/guide/charter"); await expect(page.locator("#page h1")).toHaveText("Project charter"); await expect(page.locator("#page")).toContainText("On the exam"); await expect(page.locator("#page .fgscene, #page .fgfig")).toHaveCount(0); expect(e).toEqual([]);
});

test("the end of chapter 1 brings up its coaster, once", async ({ page }) => {
  const e = watch(page); await page.goto("/#heist/home"); await expect(page.locator("#page .ctile").first()).toBeVisible(); await expect.poll(() => page.evaluate(() => !!localStorage.getItem("halcyon.c100908"))).toBe(true); // the first look at an empty shelf, so what comes next is news
  await put(page, done(1)); await go(page, "/#heist/progress"); const t = page.locator("#toast .tcard"); await expect(t).toBeVisible({ timeout: 15_000 }); await expect(t).toContainText("New coaster"); await expect(t).toContainText("Two Minutes"); await expect(t).toContainText("You did a very good job of being dead.");
  await go(page, "/#heist/progress"); await expect(page.locator('#shelf .bdg.got[data-badge="heist-ch01"]')).toBeVisible(); await page.waitForTimeout(1200); await expect(t).toHaveCount(0); expect(e).toEqual([]);
});
