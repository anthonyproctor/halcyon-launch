// Network map (2026-12-20): World > Map (#cphims/map) draws the CPHIMS network from progress the app already keeps. A link stays dark until
// its chapter is reached ("Opens in chapter N", no name), lights when the chapter is finished, and takes its exam domain's accuracy as its
// color; a domain under 60 percent shows frayed and lists the chapter quiz questions missed in it. Nothing from a chapter not yet reached
// shows. Made-up progress only, seeded in localStorage the way the app keeps it (base 10000: chapters at c10101 and up, study log c10905).
import { test, expect } from "@playwright/test";
// 2026-12-21: CPHIMS relaunched as No Match, and the Islands network map is off (courses.js has no map:"map.js" for cphims) until
// No Match gets its own map. The engine code stays; these tests come back when a book declares a map again.
test.skip(true, "no book declares a network map since the No Match relaunch (2026-12-21)");

// chapter n of CPHIMS from its own file: decisions picked (best, or not best in the domains listed in weak), quiz answered (wrong in weak)
async function chState(page, n, { done = true, weak = [], quiz = true } = {}) {
  return page.evaluate(async ([n, done, weak, quiz]) => {
    const w = {}; new Function("window", await (await fetch(`/courses/cphims/full/ch${String(n).padStart(2, "0")}.js`)).text())(w);
    const c = w.HALCYON_DATA.cphims.full[0], picks = {};
    c.scenes.forEach((sc, i) => { const b = sc.opts.findIndex(o => o.best); picks[i] = weak.includes(sc.domain) ? sc.opts.findIndex(o => !o.best) : b });
    const v = c.quiz.map(q => weak.includes(q.domain) ? (q.a + 1) % q.opts.length : q.a);
    return { pos: done ? 999 : 1, max: done ? 999 : 1, picks, m: { trust: 50, conf: 50, health: 50 }, score: 0, flags: {},
      dom: { Environments: [0, 0], "Clinical Informatics": [0, 0], "Systems Management": [0, 0], Leadership: [0, 0] }, drills: {}, ex: null,
      quiz: quiz ? { v, right: v.filter((x, i) => x === c.quiz[i].a).length } : null, ...(done ? { doneAt: "2026-12-01T10:00:00.000Z" } : {}) };
  }, [n, done, weak, quiz]);
}
async function seed(page, kv) { await page.evaluate(kv => { for (const [k, v] of Object.entries(kv)) localStorage.setItem("halcyon." + k, JSON.stringify(v)) }, kv) }
// chapters 1 to done finished, chapter at (if any) opened and in progress, lastplace there
async function progress(page, done, { at, weak = [] } = {}) {
  await page.goto("/#library");
  const kv = { course: "cphims", "lastplace.cphims": { t: "full", n: at || done } };
  for (let n = 1; n <= done; n++) kv["c" + (10100 + n)] = await chState(page, n, { weak });
  if (at && at > done) kv["c" + (10100 + at)] = await chState(page, at, { done: false, quiz: false });
  await seed(page, kv);
}
async function openMap(page) {
  await page.goto("about:blank"); await page.goto("/#cphims/map");
  await expect(page.locator("#page svg.mapsvg")).toBeVisible();
}
const link = (page, id) => page.locator(`#page g.mlink[data-link="${id}"]`);
async function noSideScroll(page) { expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0) }

test("links light up by chapter: finished chapters heal, the open one is named but not healed, later ones are dark", async ({ page }) => {
  await progress(page, 2, { at: 3 });
  await openMap(page);
  await expect(page.locator("#page h1")).toHaveText("World");
  await expect(page.getByRole("tab", { name: "Map" })).toHaveAttribute("aria-selected", "true");
  await expect(page).toHaveURL(/#cphims\/map$/);
  await expect(link(page, "transfer")).toHaveClass(/\bs-lit\b/); // chapter 1
  await expect(link(page, "call")).toHaveClass(/\bs-lit\b/); // chapter 1 too
  await expect(link(page, "kits")).toHaveClass(/\bs-lit\b/); // chapter 2
  await expect(link(page, "wan")).toHaveClass(/\bs-open\b/); // chapter 3, reached and not finished
  await expect(link(page, "wan")).toHaveAttribute("aria-label", /The results queue.*Heals when you finish chapter 3/);
  await expect(link(page, "fax")).toHaveClass(/\bs-dark\b/);
  await expect(page.locator("#page g.mlink.s-lit")).toHaveCount(3);
  // the next chapter finished: its link lights
  await seed(page, { c10103: await chState(page, 3) });
  await openMap(page);
  await expect(link(page, "wan")).toHaveClass(/\bs-lit\b/);
  await expect(page.locator("#page g.mlink.s-lit")).toHaveCount(4);
  // links are focusable and open their panel from the keyboard
  await link(page, "kits").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#mapdetail h3")).toHaveText("Up 287");
  await expect(link(page, "kits")).toBeFocused();
  // Maria is where chapter 3 puts her, and the route has a marker per chapter played
  await expect(page.locator("#page .mhtext")).toHaveText("Maria · Ch 3");
  await expect(page.locator("#page .mmark")).toHaveCount(3);
  await expect(page.locator("#page .maproute > li")).toHaveCount(3);
});

test("a weak domain renders frayed and lists its missed quiz questions with a way back to that quiz", async ({ page }) => {
  await progress(page, 2, { weak: ["Environments"] });
  await openMap(page);
  const kits = link(page, "kits");
  await expect(kits).toHaveClass(/\bb-weak\b/);
  await expect(kits).toHaveAttribute("aria-label", /frayed/);
  expect(await kits.locator("path.mline").getAttribute("d")).toMatch(/L/); // drawn as a zigzag, not a smooth curve
  await expect(link(page, "wan")).toHaveClass(/\bs-dark\b/); // chapter 3 not reached: no color at all
  const chip = page.locator('#page [data-mdom="Environments"]');
  await expect(chip).toHaveClass(/\bb-weak\b/);
  await expect(chip).toContainText("frayed");
  await chip.click();
  await expect(chip).toHaveAttribute("aria-pressed", "true");
  const panel = page.locator("#mapdetail");
  await expect(panel.locator("h3")).toHaveText("Environments");
  await expect(panel).toContainText("Questions you missed");
  // every chapter 1 and 2 quiz question in Environments was answered wrong in the seed
  const n = await page.evaluate(() => [1, 2].reduce((a, k) => a + window.HALCYON_DATA.cphims.full.find(c => c.num === k).quiz.filter(q => q.domain === "Environments").length, 0));
  expect(n).toBeGreaterThan(0);
  await expect(panel.locator(".mapmiss li")).toHaveCount(n);
  await expect(panel.locator(".mapmiss")).toHaveCount(2);
  await panel.locator('[data-mquiz="2"]').click();
  await expect(page).toHaveURL(/#cphims\/full\/2$/);
  await expect(page.locator("#quizform")).toBeVisible();
  await page.locator("#tomap").click(); // the finished quiz links back to the map
  await expect(page).toHaveURL(/#cphims\/map$/);
  await expect(page.locator("#page svg.mapsvg")).toBeVisible();
});

test("locked items say Opens in chapter N and nothing from a later chapter leaks at chapter 2", async ({ page }) => {
  await progress(page, 2);
  await openMap(page);
  await expect(link(page, "tele")).toHaveAttribute("aria-label", "Greeley to Rawlins. Dark. Opens in chapter 12.");
  await expect(page.locator('#page [data-mlink="tele"]').locator("xpath=..")).toContainText("Opens in chapter 12");
  await expect(page.locator('#page [data-mdom="Clinical Informatics"]')).toContainText("Opens in chapter 4");
  await link(page, "cutover").focus(); await page.keyboard.press("Enter"); // a curve's box center isn't on the curve, so no mouse click here
  await expect(page.locator("#mapdetail")).toContainText("Opens in chapter 9");
  await expect(page.locator("#mapdetail h3")).toHaveText("Not reached yet");
  // every later link's name and note, and every later chapter's title and decision titles, stay off the page (text and labels)
  const later = await page.evaluate(() => {
    const M = window.HALCYON_MAP.cphims, out = [];
    M.links.filter(l => l.ch > 2).forEach(l => out.push(l.name, l.note));
    window.HALCYON_DATA.cphims.full.filter(c => c.num > 2).forEach(c => { out.push(c.title); c.scenes.forEach(s => out.push(s.title)) });
    return out;
  });
  expect(later.length).toBeGreaterThan(20);
  const seen = await page.evaluate(() => { const p = document.querySelector("#page"); return p.innerText + " " + [...p.querySelectorAll("[aria-label]")].map(e => e.getAttribute("aria-label")).join(" ") });
  for (const t of later) if (t.length > 3) expect(seen, t).not.toContain(t);
  await expect(page.locator("#page .mhtext")).toHaveText("Maria · Ch 2");
});

test("390px: no sideways scroll; dark theme draws with its own colors; the course home links to the map", async ({ page }) => {
  await progress(page, 2, { weak: ["Clinical Informatics"] });
  await openMap(page);
  await noSideScroll(page);
  // Clinical Informatics is weak but none of its links are reached at chapter 2: it says when they open, never frayed
  const lead = page.locator('#page [data-mdom="Clinical Informatics"]');
  await expect(lead).toContainText("Opens in chapter 4");
  await expect(lead).toContainText("so far from your calls");
  await expect(lead).not.toContainText("frayed");
  await expect(lead).not.toHaveClass(/\bb-weak\b/);
  await lead.click();
  await expect(page.locator("#mapdetail")).toContainText("Its links open in chapter 4.");
  await expect(page.locator("#mapdetail")).not.toContainText("frayed");
  // the key names every mark on the map, frayed drawn as a zigzag and the route as dots
  await expect(page.locator("#page .mapkey li")).toHaveText(["Healed", "Frayed, under 60%", "Not reached", "Your route and calls", "Maria, you are here"]);
  const light = await link(page, "transfer").locator("path.mline").evaluate(e => getComputedStyle(e).stroke);
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("#page svg.mapsvg")).toBeVisible();
  const dark = await link(page, "transfer").locator("path.mline").evaluate(e => getComputedStyle(e).stroke);
  expect(dark).not.toBe(light);
  const bg = await page.locator("#page svg.mapsvg").evaluate(e => getComputedStyle(e).backgroundColor);
  expect(bg).not.toBe("rgba(0, 0, 0, 0)");
  await noSideScroll(page);
  await page.emulateMedia({ colorScheme: "light" });
  // reached from the course home and from a chapter's finished quiz
  await page.goto("/#cphims/home");
  await page.locator("#qmap").click();
  await expect(page).toHaveURL(/#cphims\/map$/);
});

test("fading: a lit link whose domain hasn't been worked in two weeks dims, and one worked today doesn't", async ({ page }) => {
  await progress(page, 2);
  const day = d => { const t = new Date(Date.now() - d * 864e5); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}` };
  // chapter 1 and 2 quizzes worked 20 days ago; chapter 2's decisions (every domain it has) again today
  await seed(page, { c10905: { v: 1, days: { [day(20)]: { t: {}, a: ["q1", "q2", "s1"] } }, at: Date.now() } });
  await openMap(page);
  await expect(link(page, "transfer")).toHaveClass(/\bfade2\b/);
  await expect(link(page, "transfer")).toHaveAttribute("aria-label", /fading: last worked 20 days ago/);
  await seed(page, { c10905: { v: 1, days: { [day(20)]: { t: {}, a: ["q1", "q2"] }, [day(0)]: { t: {}, a: ["s2"] } }, at: Date.now() } });
  await openMap(page);
  await expect(link(page, "transfer")).not.toHaveClass(/\bfade/);
});

test("a quiz retake from the map is a side visit: Continue stays on the chapter you were on", async ({ page }) => {
  await progress(page, 3, { at: 4, weak: ["Environments"] });
  await openMap(page);
  await page.locator('#page [data-mdom="Environments"]').click();
  await page.locator('#mapdetail [data-mquiz="2"]').click();
  await expect(page).toHaveURL(/#cphims\/full\/2$/);
  await expect(page.locator("#quizform")).toBeVisible();
  const place = () => page.evaluate(() => [JSON.parse(localStorage.getItem("halcyon.lastplace.cphims")), JSON.parse(localStorage.getItem("halcyon.cur"))]);
  expect((await place())[0]).toEqual({ t: "full", n: 4 });
  expect((await place())[1]).not.toBe(10102);
  await page.locator("#tomap").click();
  await expect(page.locator("#mapdetail h3, #mdhead").first()).toContainText(/chapter 4|Environments/);
  expect((await place())[0]).toEqual({ t: "full", n: 4 });
  // opening chapter 2 on purpose later (as the chapter list does) is a real move
  await page.evaluate(() => { location.hash = "#cphims/home" });
  await page.locator('#page [data-open="full:2"]').first().click();
  await expect(page).toHaveURL(/#cphims\/full\/2$/);
  await expect.poll(async () => (await place())[0]).toEqual({ t: "full", n: 2 });
});
