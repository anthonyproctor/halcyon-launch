// The "In this scene" strip: somebody the story never names ("The diver") is there only when they speak, under a label that isn't just "The".
import {test, expect} from "@playwright/test";
test("an unnamed character shows only where they speak, with a real label", async ({page}) => {
  let met = 0, without = 0;
  await page.goto("/#salvage/full/3");
  await expect(page.locator("#page h1")).toBeVisible();
  const key = await page.evaluate(() => Object.keys(localStorage).find(k => /^halcyon\.c80\d03$/.test(k)) || "halcyon.c80103");
  for (let pos = 0; pos < 9; pos++) {
    const st = {pos, max: 18, picks: {}, m: {trust: 50, conf: 50, health: 50}, score: 0, flags: {}, dom: {People: [0, 0], Process: [0, 0], "Business Environment": [0, 0]}, drills: {}, ex: null, quiz: null};
    await page.evaluate(([k, v]) => localStorage.setItem(k, JSON.stringify(v)), [key, st]);
    await page.goto("/?p=" + pos + "#salvage/full/3");
    await expect(page.locator("#page").locator("h1, h2").first()).toBeVisible();
    const r = await page.evaluate(() => ({speaks: !!document.querySelector('#page [data-who="Diver"]'), chip: document.querySelector('.xray [data-x="diver"] > span:last-child')?.textContent || null,
      labels: [...document.querySelectorAll(".xray .xp > span:last-child")].map(e => e.textContent)}));
    expect(r.labels, `page ${pos}`).not.toContain("The");
    expect(r.chip, `page ${pos}`).toBe(r.speaks ? "Diver" : null);
    r.speaks ? met++ : without++;
  }
  expect(met, "pages where the diver speaks").toBeGreaterThan(0);
  expect(without, "pages where they don't").toBeGreaterThan(0);
});
