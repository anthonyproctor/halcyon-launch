// A retired book (courses.js retired:true, replacedBy). The first PMP book, The Halcyon Launch, came off every list on 2026-12-22. Its files, its
// saved progress and direct links stay. No Cure, No Pay, which replaced it, was taken down on 2026-12-26 and replaced by Two Minutes Dead (heist) on
// 2026-12-27: a place in either one opens on the new book's home, and so does a brand new reader. No Cure, No Pay's readers may finish it (courses.js
// keepOpen): the new book's home offers them their place, and a link opens it. One test takes replacedBy off again: then it's the Library. Made-up players only.
import { test, expect } from "@playwright/test"; import fs from "node:fs";
import { relist } from "./fixtures/relist.mjs"; import { seedMe } from "./fixtures/me_seed.mjs";
const W = {}; new Function("window", fs.readFileSync(new URL("../courses.js", import.meta.url), "utf8"))(W);
const old = W.HALCYON_COURSES.find(c => c.id === "pmp"), sal = W.HALCYON_COURSES.find(c => c.id === "salvage");
test.skip(!old.retired || !sal.retired || sal.replacedBy !== "heist", "the PMP books have moved again");
const LOCAL = "http://localhost:4321", HOST = "http://halcyon.test", HOUR = 36e5;
const ls = (page, k) => page.evaluate(k => JSON.parse(localStorage.getItem("halcyon." + k)), k);
const put = async (page, kv) => { await page.goto(LOCAL + "/robots.txt"); await page.evaluate(kv => Object.entries(kv).forEach(([k, v]) => localStorage.setItem("halcyon." + k, JSON.stringify(v))), kv) };
const fresh = async (page, url) => { await page.goto("about:blank"); await page.goto(url) };
const onLib = async page => { await expect(page.locator("#page h1")).toHaveText("Your courses"); await expect(page).toHaveURL(/#library$/); await expect(page.locator("#page .libcard").first()).toBeVisible();
  await expect(page.locator('#page :is([data-course], [data-cont], [data-about]):is([data-course="pmp"], [data-course="salvage"], [data-cont="pmp"], [data-cont="salvage"], [data-about="pmp"], [data-about="salvage"])')).toHaveCount(0); await expect(page.locator("#page")).not.toContainText(/The Halcyon Launch|No Cure, No Pay/) };
const onHome = async (page, id) => { await expect(page.locator("#page h1")).toHaveText(W.HALCYON_COURSES.find(c => c.id === id).full_title); await expect(page).toHaveURL(new RegExp(`#${id}/home$`)); await expect(page.locator("#page .ctile").first()).toBeVisible() };
const CH = { pos: 3, max: 3, picks: { 0: 0 }, m: { trust: 50, conf: 50, health: 50 }, score: 0, flags: {}, dom: {}, drills: {}, ex: null, quiz: null };
const visit = (at, id = "pmp") => ({ pins: [id], last: { [id]: { t: "full", n: 2, at } }, at });
const BOOKS = [["pmp", 202, "the first PMP book"], ["salvage", 80102, "No Cure, No Pay"]];
// courses.js with no replacement named, the way it was for a day
const unreplaced = page => page.route(/\/courses\.js(\?.*)?$/, async r => { const res = await r.fetch({ url: LOCAL + "/courses.js" }), was = await res.text(), b = was.replace('{id:"salvage",retired:true,replacedBy:"heist",', '{id:"salvage",retired:true,'); if (b === was) throw new Error("no flag to change"); await r.fulfill({ response: res, body: b }) });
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
  await expect(page.locator('#page [data-course="pmp"], #page [data-cont="pmp"], #page [data-about="pmp"]')).toHaveCount(0);
  await expect(page.locator("#libnew")).toContainText("Two Minutes Dead"); // the book that took its place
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
  await fresh(page, "/#cisa/notes");
  await expect(page.locator("#page h1")).toBeVisible(); await expect(page.locator("#page")).not.toContainText("An old page");
  expect(await saved()).toEqual(before); expect((await ls(page, "me")).avatar.course).toBe("pmp");
  expect(errs).toEqual([]);
});

test("No Cure, No Pay is off every list too: Library, Continue, Coming next, Profile, the picture choices, My notes and the Welcome page; hours still count, and nothing saved is touched", async ({ page }) => {
  const errs = []; page.on("pageerror", e => errs.push(e.message));
  const day = (k => { const d = new Date(Date.now() - k * 864e5); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}` })(1);
  await put(page, { c80101: { ...CH, doneAt: "2026-12-24T10:00:00.000Z" }, c80102: CH, c80905: { v: 1, days: { [day]: { t: { d1: [3600, 0] }, a: ["c1"] } } }, c80907: { v: 1, at: 1, list: [{ id: "b1", tr: "full", n: 1, p: "open", x: "A harbor page", ct: "Old", c: 1 }] },
    c99990: { pins: ["salvage"], last: { salvage: { t: "full", n: 2, at: Date.now() - HOUR }, cisa: { t: "full", n: 1, at: Date.now() - 9 * HOUR } } }, c50101: CH, "lastplace.salvage": { t: "full", n: 2 }, me: { name: "Robin Vale", avatar: { kind: "card", course: "salvage" } } });
  const saved = () => page.evaluate(() => Object.fromEntries(["c80101", "c80102", "c80905", "c80907"].map(k => [k, localStorage.getItem("halcyon." + k)]))), before = await saved();
  await fresh(page, "/#library"); await onLib(page); await expect(page.locator("#libcont")).toContainText("Exception Noted"); await expect(page.locator("#page .contcard:not(#libnew)")).toHaveCount(1);
  await fresh(page, "/#upcoming"); await expect(page.locator("#page .upshelf").first()).toBeVisible(); await expect(page.locator("#page")).not.toContainText(/No Cure, No Pay|Tamsin|The Halcyon Launch|Sam Okafor/);
  await fresh(page, "/#me"); await expect(page.locator(".mbook")).toHaveCount(1); await expect(page.locator(".mbook")).toHaveAttribute("data-book", "cisa"); await expect(page.locator(".mecard .idcard")).toHaveClass(/id-cisa/);
  await expect(page.locator(".mestats div", { hasText: "Hours read" }).locator("dd")).toHaveText("1.0");
  await page.locator("#mepickbtn").click(); await expect(page.locator('#mepick [data-av="card:cisa"]')).toHaveCount(1); await expect(page.locator('#mepick [data-av*=":salvage"], #mepick [data-av*=":pmp"]')).toHaveCount(0);
  await fresh(page, "/#cisa/notes"); await expect(page.locator("#page h1")).toBeVisible(); await expect(page.locator("#page")).not.toContainText("A harbor page");
  await page.goto("/welcome"); await expect(page.locator(".book").first()).toBeVisible(); await expect(page.locator('.book:is([data-book="pmp"], [data-book="salvage"]), #book option:is([value="pmp"], [value="salvage"])')).toHaveCount(0);
  await fresh(page, "/#library"); expect(await saved()).toEqual(before); expect((await ls(page, "me")).avatar.course).toBe("salvage");
  expect(errs).toEqual([]);
});

test("a brand new reader starts in Two Minutes Dead, with nothing of either older PMP book loaded", async ({ page }) => {
  const asked = []; page.on("request", r => { if (/\/full\/v2\/|\/courses\/(pmp|salvage)\//.test(r.url())) asked.push(r.url()) });
  await page.goto("/"); await onHome(page, "heist"); await expect(page.locator("#oldbook")).toHaveCount(0);
  await page.reload(); await onHome(page, "heist"); await fresh(page, "/#library"); await onLib(page); await expect(page.locator("#allh")).toHaveText("Pick a book"); await expect(page.locator("#page .libcard").first()).toHaveAttribute("data-course", "heist");
  await fresh(page, "/#me"); await expect(page.locator(".mecard .idcard")).toBeVisible(); await expect(page.locator(".mecard .idcard")).not.toHaveClass(/id-(pmp|salvage)/);
  expect(asked).toEqual([]);
});

for (const [id, key, name] of BOOKS) test(`a place saved in ${name} opens Two Minutes Dead: a restored address, the stored route, and the last chapter`, async ({ page }) => {
  const at = `${id}/full/2`, drop = k => page.evaluate(k => localStorage.removeItem("halcyon." + k), k);
  // an installed app puts its last address back. The visit can even be newer than the update: the first open after it may run the old engine
  for (const t of [Date.now() - 48 * HOUR, Date.now()]) { await put(page, { ["c" + key]: CH, cur: key, route: at, c99990: visit(t, id) }); await fresh(page, "/#" + at); await onHome(page, "heist") }
  await page.reload(); await onHome(page, "heist"); await fresh(page, "/"); await onHome(page, "heist");
  await put(page, { route: id + "/home" }); await drop("c99990"); await fresh(page, `/#${id}/home`); await onHome(page, "heist"); // only ever looked at its home
  await put(page, { route: at }); await fresh(page, "/"); await onHome(page, "heist");
  await put(page, { cur: key }); await drop("route"); await fresh(page, "/"); await onHome(page, "heist");
  await put(page, { cur: id === "pmp" ? 900 : 80900 }); await drop("route"); await fresh(page, "/"); await onHome(page, "heist"); // the practice exam was the last thing open
  expect(await ls(page, "c" + key)).toEqual(CH); // its progress is still there
});

for (const [id, key, name] of BOOKS) test(`a link still opens ${name} for a stranger, and stays put on a reload and a plain open`, async ({ page }) => {
  const at = `${id}/full/3`, there = async () => { await expect(page.locator("#page .chhead")).toBeVisible(); await expect(page).toHaveURL(new RegExp(`#${at}$`)) };
  await page.goto("/#" + at); await there(); await page.reload(); await there(); await fresh(page, "/"); await there();
});

test("someone who was reading No Cure, No Pay is moved to the new book once, is offered their place there, and can go on; a link works from then on too", async ({ page }) => {
  const seed = () => put(page, { c80102: CH, cur: 80102, route: "salvage/full/2", "lastplace.salvage": { t: "full", n: 2 }, c99990: visit(Date.now() - HOUR, "salvage") });
  await seed(); await fresh(page, "/"); await onHome(page, "heist"); await expect(page.locator("#oldbook")).toContainText("You were reading No Cure, No Pay");
  await page.locator("#oldbookgo").click(); await expect(page.locator("#page .chhead")).toBeVisible(); await expect(page).toHaveURL(/#salvage\/full\/2$/);
  await page.reload(); await expect(page).toHaveURL(/#salvage\/full\/2$/); await fresh(page, "/"); await expect(page).toHaveURL(/#salvage\/full\/2$/); expect(await ls(page, "c80102")).toMatchObject({ picks: CH.picks });
  await page.evaluate(() => localStorage.clear()); await seed(); await fresh(page, "/"); await onHome(page, "heist"); await fresh(page, "/#salvage/mock/1"); await expect(page.locator("#page h1")).toHaveText("Practice exam 1");
  await fresh(page, "/#heist/home"); await expect(page.locator("#oldbook")).toHaveCount(1); // still offered
  await page.evaluate(() => localStorage.clear()); await put(page, { c202: CH, cur: 202, route: "pmp/full/2", c99990: visit(Date.now() - HOUR) }); await fresh(page, "/"); await onHome(page, "heist"); await expect(page.locator("#oldbook")).toHaveCount(0); // the first book isn't offered
});

test("No Cure, No Pay's home, lessons, Audiobook, practice exams, final and progress all open from a link, for someone who had read it", async ({ page }) => {
  const errs = []; page.on("pageerror", e => errs.push(e.message)); await put(page, { c80102: CH, c99990: visit(Date.now() - HOUR, "salvage"), route: "library", cur: 80102 });
  for (const [at, sel, text] of [["home", "#page h1", "No Cure, No Pay"], ["mock", "#page [data-formcard]", ""], ["mock/1", "#page h1", "Practice exam 1"], ["mock/2", "#page h1", "Practice exam 2"], ["final", "#fpreview", ""], ["full/12", "#page .chhead", ""], ["listen", "#page .brow", ""], ["review", "#page h1", ""], ["progress", "#page h1", ""]]) {
    await page.evaluate(() => { localStorage.removeItem("halcyon.kept.salvage"); localStorage.setItem("halcyon.route", '"library"') });
    await fresh(page, "/#salvage/" + at); await expect(page.locator(sel).first()).toContainText(text); await expect(page).toHaveURL(new RegExp(`#salvage/${at}$`));
  }
  expect(errs).toEqual([]);
});

for (const [id, key, name] of BOOKS) test(`after sign in, an account whose last chapter is in ${name} opens Two Minutes Dead, and its reader settings carry over`, async ({ page }) => {
  const base = id === "pmp" ? 0 : 80000, prefs = id === "pmp" ? 904 : 80903;
  await server(page, key, { [key]: CH, [prefs]: { prefs: { story: true, amb: false, at: 5 }, at: 5 }, 99990: visit(Date.now() - HOUR, id) });
  await page.goto(HOST + "/"); await onHome(page, "heist"); // a new device: only the account's cur says where they were
  expect(await ls(page, "storymode")).toBe(true); expect(await ls(page, "amb")).toBe(false); expect(base + 0).toBeLessThan(key);
  await put(page, {}); await page.goto(HOST + "/robots.txt"); await page.evaluate(id => localStorage.setItem("halcyon.route", JSON.stringify(id + "/full/2")), id);
  await fresh(page, HOST + `/#${id}/full/2`); await onHome(page, "heist"); await page.reload(); await onHome(page, "heist");
});

test("a reader in another book, and one in Commission, land where they did before", async ({ page }) => {
  await put(page, { c50102: CH, cur: 50102, route: "cisa/full/2", c99990: visit(Date.now() - HOUR, "cisa") });
  await fresh(page, "/"); await expect(page.locator("#page .chhead")).toBeVisible(); await expect(page).toHaveURL(/#cisa\/full\/2$/);
  await page.evaluate(() => localStorage.clear()); await put(page, { c70102: CH, cur: 70102, route: "afoqt/full/2", c99990: visit(Date.now() - HOUR, "afoqt") });
  await fresh(page, "/"); await onHome(page, "rally"); await fresh(page, "/#afoqt/full/2"); await onHome(page, "rally");
});

test("with the replacement's name taken off No Cure, No Pay, both books' readers and new ones land on the Library", async ({ page }) => {
  await unreplaced(page);
  for (const [id, key] of BOOKS) { await put(page, { ["c" + key]: CH, cur: key, route: `${id}/full/2`, c99990: visit(Date.now() - HOUR, id) }); await fresh(page, "/"); await onLib(page); await fresh(page, `/#${id}/full/2`); await expect(page.locator("#page .chhead")).toBeVisible(); await page.evaluate(() => localStorage.clear()) }
  await fresh(page, "/"); await onLib(page);
});

for (const [id, key, name] of BOOKS) test(`taking the one flag off brings ${name} back everywhere`, async ({ page }) => {
  const title = W.HALCYON_COURSES.find(c => c.id === id).full_title;
  await relist(page, id); await put(page, { ["c" + key]: CH, cur: key, route: `${id}/full/2`, c99990: visit(Date.now() - HOUR, id) });
  await fresh(page, `/#${id}/full/2`); await expect(page.locator("#page .chhead")).toBeVisible(); await expect(page).toHaveURL(new RegExp(`#${id}/full/2$`));
  await fresh(page, "/#library"); await expect(page.locator("#libcont")).toContainText(title); await expect(page.locator(`#page .libcard[data-course="${id}"]`)).toHaveCount(1);
  await fresh(page, "/#upcoming"); await expect(page.locator("#page")).toContainText(title);
  await page.goto("/welcome"); await expect(page.locator(`.book[data-book="${id}"] .play`)).toHaveCount(1); await expect(page.locator(`#book option[value="${id}"]`)).toHaveCount(1);
  await page.evaluate(() => localStorage.clear()); await fresh(page, "/"); await onHome(page, id); // and a new reader starts in it again
});
