// CPHIMS cast page (2026-10-14; Islands cast 2026-12-19; No Match cast 2026-12-21): every card comes from courses/cphims/cast.js, cards
// unlock by chapter so nothing is spoiled, the Islands cast is gone, and the page fits a phone. Counts are read from the data, so the
// test keeps passing as later chapters add people.
import { test, expect } from "@playwright/test";

const open = async (page, hash) => { await page.goto("/" + hash); await page.reload() };
const castData = page => page.evaluate(() => window.HALCYON_DATA.cphims.cast.map(c => ({ id: c.id, name: c.name, first: c.firstChapter })));
const ISLANDS = ["Maria", "Ochoa", "Marcus", "Cascade", "One Chart", "Rawlins", "Cheyenne", "Greeley", "MedaLink"];

test("cast grid: one card per cast entry, Declan first, no Islands names", async ({ page }) => {
  await open(page, "#cphims/cast");
  await expect(page.locator("#page h1")).toHaveText("World"); // the cast page is World's People tab; CPHIMS's guide is terms only, so its other tab is Glossary
  await expect(page.locator("#page [role=tab]")).toHaveText(["People", "Glossary"]); // the Islands network map is off until No Match gets its own
  const C = await castData(page);
  const cards = page.locator("#page .castcard");
  await expect(cards).toHaveCount(C.length);
  await expect(page.locator('#page .castcard[data-c="declan"]')).toBeEnabled();
  await expect(page.locator('#page .castcard[data-c="declan"]')).toContainText("Declan Briggs");
  for (const c of C.filter(c => c.first > 1)) {
    const card = page.locator(`#page .castcard[data-c="${c.id}"]`);
    await expect(card).toBeDisabled();
    await expect(card).toContainText(`Appears in chapter ${c.first}`);
  }
  const t = await page.locator("#page").innerText();
  for (const w of ISLANDS) expect(t).not.toContain(w);
});

test("a character page: Declan's sections open, no retired story", async ({ page }) => {
  await open(page, "#cphims/cast");
  await page.locator('#page .castcard[data-c="declan"]').click();
  await expect(page.locator("#page h1")).toHaveText("Declan Briggs");
  await expect(page.locator("#page section.lesson h2").first()).toHaveText("Who he is");
  const t = await page.locator("#page").innerText();
  for (const w of ISLANDS) expect(t).not.toContain(w);
  await expect(page.locator("#hear")).toHaveCount(0); // no voice samples recorded for the new cast yet
});

for (const scheme of ["light", "dark"]) for (const w of [390, 1280]) {
  test(`cast page fits at ${w}px, ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme }); await page.setViewportSize({ width: w, height: 900 });
    await open(page, "#cphims/cast");
    const C = await castData(page);
    await expect(page.locator("#page .castcard")).toHaveCount(C.length);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.locator('#page .castcard[data-c="declan"]').click();
    await expect(page.locator("#page h1")).toHaveText("Declan Briggs");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
}
