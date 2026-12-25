// Scene extras (2026-12-08): each book's lesson teacher shows in the "In this scene" strip on lesson pages (it was PMP's Ruth only),
// Danny's Logbook picks its own ambience loops (cockpit, ramp, hangar, airfield, a briefing room for lessons), and a lesson,
// decision or debrief page shows its scene picture when courses/<id>/art/scenes/<key>.svg exists (assets.js lists it).
import { test, expect } from "@playwright/test";
import { goSec } from "./fixtures/frame.mjs";

async function toLesson(page, route) {
  await page.goto(route);
  const next = page.locator("#fnext");
  await expect(next).toBeVisible({ timeout: 15_000 });
  await next.click();
  await expect(page.locator("#page .lesson").first()).toBeVisible();
}

test("Payload ch1 lesson: Abby is in the In this scene strip, first", async ({ page }) => {
  await toLesson(page, "/#pilot/full/1");
  const first = page.locator("#page .xray .xp").first();
  await expect(first).toHaveAttribute("data-x", "abby");
});

test("Commission ch1 lesson: Vern is in the In this scene strip", async ({ page }) => {
  await toLesson(page, "/#afoqt/full/1");
  await expect(page.locator('#page .xray .xp[data-x="vern"]')).toHaveCount(1);
});

test("Payload ambience: lessons in the briefing room, flying in the cockpit, the ramp for a run-up; other books unchanged", async ({ page }) => {
  await page.goto("/#pilot/full/1");
  await expect(page.locator("#fnext")).toBeVisible({ timeout: 15_000 });
  const r = await page.evaluate(() => [window.__amb("", "lesson"), window.__amb("We leveled off at 5,500 feet and I trimmed for cruise.", ""),
    window.__amb("I did the run-up at the end of the taxiway and checked the mags.", ""), window.__amb("Biscuit sat in the hangar.", ""),
    window.__amb("The walkaround took twenty minutes on the ramp.", ""), window.__amb("I read the will in a conference room.", "")]);
  expect(r).toEqual(["briefing", "cockpit", "ramp", "hangar", "airfield", "briefing"]);
  await page.goto("about:blank"); // a hash only change keeps the old page (and its #fnext) up for a moment; load Hearth fresh
  await page.goto("/#asep/full/1");
  await expect(page.locator("#fnext")).toBeVisible({ timeout: 15_000 });
  // Hearth has its own plant sounds (12/13): lessons in the briefing room, the test cell, the clean room, the high bay
  expect(await page.evaluate(() => [window.__amb("", "lesson"), window.__amb("nothing to match here", ""), window.__amb("Tiago ran the pumps up in the test cell.", ""),
    window.__amb("We suited up for the clean room.", ""), window.__amb("The mockup sat in the high bay.", ""), window.__amb("I drove home down I-25.", ""), window.__amb("I floated back to my bunk in quarter four.", "")]))
    .toEqual(["briefing", "office", "testcell", "cleanroom", "highbay", "car", "cabin"]);
  await page.goto("about:blank");
  await page.goto("/#cphims/full/1");
  await expect(page.locator("#fnext")).toBeVisible({ timeout: 15_000 });
  expect(await page.evaluate(() => [window.__amb("", "lesson"), window.__amb("nothing to match here", "")])).toEqual(["boardroom", "office"]);
});

test("a scene picture shows on the lesson page when its file is listed, and nothing shows when it isn't", async ({ page }) => {
  await toLesson(page, "/#pilot/full/1");
  const listed = await page.evaluate(() => (window.HALCYON_ASSETS || []).includes("courses/pilot/art/scenes/f1-lesson.svg"));
  const pic = page.locator("#page .scenepic img");
  expect(listed).toBe(false); await expect(pic).toHaveAttribute("src", /pilot\/art\/scenes\/f1-lesson\.jpg$/); // the old book's drawings stay off Payload; its own paintings are in (2026-12-24)
  await page.goto("about:blank"); await page.goto("/#asep/full/1"); await expect(page.locator("#fnext")).toBeVisible({ timeout: 15_000 });
  const scene = await page.evaluate(() => (window.HALCYON_ASSETS || []).find(f => /^courses\/asep\/art\/scenes\/f1s\d+\.(jpg|svg)$/.test(f))), k = +/f1s(\d+)/.exec(scene)[1];
  await goSec(page, { label: /^Decision 1:/ }); if (k === 1) await expect(page.locator("#page .scenepic img")).toHaveAttribute("src", new RegExp(scene.replace(/\./g, "\\.")));
  await page.goto("about:blank");
  await page.goto("/#cphims/full/1");
  await expect(page.locator("#fnext")).toBeVisible({ timeout: 15_000 });
  await page.locator("#fnext").click();
  await expect(page.locator("#page .scenepic")).toHaveCount(0);
});

test("lesson.after: Hearth's Full edition plays the lesson after the crisis scene, not straight after the opening (2026-12-14)", async ({ page }) => {
  await page.goto("/#asep/full/2");
  await expect(page.locator("#fnext")).toBeVisible({ timeout: 15_000 });
  const r = await page.evaluate(() => {
    const D = window.HALCYON_DATA.asep.full;
    return [1, 2].map(n => { const c = D.find(x => x.num === n); const L = window.__steps(c).map(x => x.k === "scene" ? c.scenes[x.i].id : x.k);
      return { after: c.lesson.after, second: L[1], at: L.indexOf("lesson"), prev: L[L.indexOf("lesson") - 1], count: L.filter(k => k === "lesson").length }; });
  });
  for (const x of r) { expect(x.second).not.toBe("lesson"); expect(x.count).toBe(1); expect(x.prev === x.after || x.prev === "drill" || x.prev === "exercise").toBeTruthy(); }
});

test("No Cure, No Pay ambience: the sea, the hull and the weather, never an office, a hospital or a server room; words match whole", async ({ page }) => {
  await page.goto("/#salvage/full/1"); await expect(page.locator("#fnext")).toBeVisible({ timeout: 15_000 });
  const amb = L => page.evaluate(L => L.map(([t, k]) => window.__amb(t, k || "")), L);
  expect(await amb([["", "lesson"], ["Nothing to match here."], ["The hospital rang the office about the server."], ["It rained all morning."], ["The wind got up."], ["The generator went off next to my head."], ["We went down into the engine room."], ["She put the kettle on in the kitchen."]]))
    .toEqual(["surf", "surf", "surf", "rain", "wind", "testcell", "hangar", "morning"]);
  await page.goto("about:blank"); await page.goto("/#cisa/full/1"); await expect(page.locator("#fnext")).toBeVisible({ timeout: 15_000 });
  expect(await amb([["He walked toward the door and heard it crack."], ["It struck him in the brainstorm."], ["The racks were off."], ["She worked nights on the ward."], ["A truck went by."]])).toEqual(["office", "office", "servers", "hospital", "car"]);
});
