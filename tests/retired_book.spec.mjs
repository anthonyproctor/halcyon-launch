// A retired book (courses.js retired:true, replacedBy). The first PMP book, The Halcyon Launch, came off every list on 2026-12-22. Its files, its
// saved progress and direct links stay. A device or account whose place is in it opens on No Cure, No Pay's home. Made-up players only.
import { test, expect } from "@playwright/test"; import fs from "node:fs";
import { relist } from "./fixtures/relist.mjs"; import { seedMe } from "./fixtures/me_seed.mjs";
const W = {}; new Function("window", fs.readFileSync(new URL("../courses.js", import.meta.url), "utf8"))(W);
const old = W.HALCYON_COURSES.find(c => c.id === "pmp"), now = W.HALCYON_COURSES.find(c => c.id === old.replacedBy);
test.skip(!old.retired, "the first PMP book is listed again");
const LOCAL = "http://localhost:4321", HOST = "http://halcyon.test", HOUR = 36e5;
const ls = (page, k) => page.evaluate(k => JSON.parse(localStorage.getItem("halcyon." + k)), k);
const put = async (page, kv) => { await page.goto(LOCAL + "/robots.txt"); await page.evaluate(kv => Object.entries(kv).forEach(([k, v]) => localStorage.setItem("halcyon." + k, JSON.stringify(v))), kv) };
const fresh = async (page, url) => { await page.goto("about:blank"); await page.goto(url) };
const onNew = async page => { await expect(page.locator("#page h1")).toHaveText(now.full_title); await expect(page).toHaveURL(new RegExp(`#${now.id}/home$`)); await expect(page.locator("#page .ctile").first()).toBeVisible() };
const CH = { pos: 3, max: 3, picks: { 0: 0 }, m: { trust: 50, conf: 50, health: 50 }, score: 0, flags: {}, dom: {}, drills: {}, ex: null, quiz: null };
const visit = at => ({ pins: ["pmp"], last: { pmp: { t: "full", n: 2, at } }, at });
async function server(page, cur, progress) {
  await page.route(HOST + "/**", async r => { const req = r.request(), u = new URL(req.url());
    if (u.pathname === "/api/auth") return r.fulfill({ json: { user: { email: "robin@example.test", acct: "acct-u1", name: "Robin Vale", admin: false, tester: false, cur }, progress } });
    if (u.pathname === "/api/progress") return r.fulfill({ json: { ok: true } });
    if (u.pathname.startsWith("/api/") || u.pathname.startsWith("/_vercel/")) return r.fulfill({ status: 404, body: "" });
    try { await r.fulfill({ response: await r.fetch({ url: LOCAL + u.pathname + u.search }) }) } catch (e) {} });
}

test("it's off the Library, Coming next, Profile, the picture choices and My notes; hours still count, and nothing saved is touched", async ({ page }) => {
  const errs = []; page.on("pageerror", e => errs.push(e.message));
  await page.goto("/robots.txt"); const want = await page.evaluate(seedMe, { lead: "pmp" });
  await put(page, { c99990: { pins: ["pmp"], last: { pmp: { t: "full", n: 2, at: Date.now() - HOUR }, cisa: { t: "full", n: 1, at: Date.now() - 9 * HOUR } } }, c907: { v: 1, at: 1, list: [{ id: "b1", tr: "full", n: 1, p: "open", x: "An old page", ct: "Old", c: 1 }] }, me: { name: "Robin Vale", avatar: { kind: "cast", course: "pmp", id: "ruth" } } });
  const saved = () => page.evaluate(() => Object.fromEntries(["c201", "c202", "c203", "c905", "c907", "c908"].map(k => [k, localStorage.getItem("halcyon." + k)])));
  const before = await saved();
  await fresh(page, "/#library");
  if (now.shelfNote) await expect(page.locator(`#page [data-course="${now.id}"] .libnote`)).toHaveText(now.shelfNote); else await expect(page.locator(`#page [data-course="${now.id}"] .libnote`)).toHaveCount(0);
  await expect(page.locator('#page [data-course="pmp"], #page [data-cont="pmp"], #page [data-about="pmp"]')).toHaveCount(0);
  await expect(page.locator("#libnew")).toHaveCount(0);
  await expect(page.locator("#libcont")).toContainText("Exception Noted"); // the CISA book, which they've also started
  await expect(page.locator("#page")).not.toContainText(old.full_title);
  await fresh(page, "/#upcoming");
  await expect(page.locator("#page .upbook").first()).toBeVisible();
  await expect(page.locator("#page")).not.toContainText(/The Halcyon Launch|Sam Okafor/);
  await fresh(page, "/#me");
  await expect(page.locator(".mbook")).toHaveCount(1); await expect(page.locator(".mbook")).toHaveAttribute("data-book", "cisa");
  await expect(page.locator(".mecard .idcard")).toHaveClass(/id-cisa/); await expect(page.locator(".mecard img")).toHaveCount(0); // the old book's picture isn't used
  await expect(page.locator(".mestats div", { hasText: "Hours read" }).locator("dd")).toHaveText((want.read / 3600).toFixed(1));
  await expect(page.locator(".mestats div", { hasText: "Listening streak" }).locator("dd").first()).toHaveText("3 days");
  await page.locator("#mepickbtn").click();
  await expect(page.locator('#mepick [data-av="card:cisa"]')).toHaveCount(1); await expect(page.locator('#mepick [data-av*=":pmp"]')).toHaveCount(0);
  await fresh(page, `/#${now.id}/notes`);
  await expect(page.locator("#page h1")).toBeVisible(); await expect(page.locator("#page")).not.toContainText("An old page");
  expect(await saved()).toEqual(before); expect((await ls(page, "me")).avatar.course).toBe("pmp");
  expect(errs).toEqual([]);
});

test("a brand new reader lands in the new book, with its own cast and nothing of the old one loaded", async ({ page }) => {
  const asked = []; page.on("request", r => { if (/\/full\/v2\//.test(r.url())) asked.push(r.url()) });
  await page.goto("/"); await onNew(page);
  await fresh(page, "/#me"); await expect(page.locator(".mecard .idcard")).toHaveClass(new RegExp("id-" + now.id)); await expect(page.locator(".mecap")).toContainText("Salvage crew pass");
  await fresh(page, "/#library"); await page.locator("#homelink").click(); await onNew(page);
  await page.goto(`/#${now.id}/cast`); await expect(page.locator("#page")).toContainText("Tamsin Pascoe"); await expect(page.locator("#page")).not.toContainText("Sam Okafor");
  expect(asked).toEqual([]);
});

test("a place saved in the old book opens the new book's home: a restored address, the stored route, and the last chapter", async ({ page }) => {
  // an installed app puts its last address back. The visit can even be newer than the update: the first open after it may run the old engine
  for (const at of [Date.now() - 48 * HOUR, Date.now()]) { await put(page, { c202: CH, cur: 202, route: "pmp/full/2", c99990: visit(at) }); await fresh(page, "/#pmp/full/2"); await onNew(page) }
  await page.reload(); await onNew(page);
  await put(page, { route: "pmp/home" }); await page.evaluate(() => localStorage.removeItem("halcyon.c99990")); await fresh(page, "/#pmp/home"); await onNew(page); // only ever looked at its home
  await put(page, { route: "pmp/full/2" }); await fresh(page, "/"); await onNew(page);
  await put(page, { cur: 202 }); await page.evaluate(() => localStorage.removeItem("halcyon.route")); await fresh(page, "/"); await onNew(page);
  expect(await ls(page, "c202")).toEqual(CH); // the old book's progress is still there
});

test("a link still opens it for someone who was never in it, and it stays put on a reload", async ({ page }) => {
  await page.goto("/#pmp/full/3"); await expect(page.locator("#page .chhead")).toBeVisible(); await expect(page).toHaveURL(/#pmp\/full\/3$/);
  await page.reload(); await expect(page.locator("#page .chhead")).toBeVisible(); await expect(page).toHaveURL(/#pmp\/full\/3$/);
  await fresh(page, "/#library"); await expect(page.locator("#page h1")).toHaveText("Your courses");
  await expect(page.locator('#page [data-course="pmp"], #libcont, #libnew')).toHaveCount(0);
});

test("after sign in, the account's last chapter and its Library record count too, and its reader settings carry over", async ({ page }) => {
  await server(page, 202, { 202: CH, 904: { prefs: { story: true, amb: false, at: 5 }, at: 5 }, 99990: visit(Date.now() - HOUR) });
  await page.goto(HOST + "/"); await onNew(page); // a new device: only the account's cur says where they were
  expect(await ls(page, "storymode")).toBe(true);
  await page.evaluate(() => localStorage.clear());
  await fresh(page, HOST + "/#pmp/full/2"); await onNew(page); // the address, and the synced Library record
  await page.reload(); await onNew(page);
});

test("the welcome page doesn't offer it, and taking the one flag off brings the book back everywhere", async ({ page }) => {
  await page.goto("/welcome"); await expect(page.locator(`.book[data-book="${now.id}"]`)).toHaveCount(1);
  await expect(page.locator('.book[data-book="pmp"], #book option[value="pmp"]')).toHaveCount(0);
  await relist(page); await put(page, { c202: CH, cur: 202, route: "pmp/full/2", c99990: visit(Date.now() - HOUR) });
  await fresh(page, "/#pmp/full/2"); await expect(page.locator("#page .chhead")).toBeVisible(); await expect(page).toHaveURL(/#pmp\/full\/2$/);
  await fresh(page, "/#library"); await expect(page.locator("#libcont")).toContainText(old.full_title); await expect(page.locator('#page .libcard[data-course="pmp"]')).toHaveCount(1);
  await fresh(page, "/#upcoming"); await expect(page.locator("#page")).toContainText(old.full_title);
  await page.goto("/welcome"); await expect(page.locator('.book[data-book="pmp"]')).toHaveCount(1);
});
