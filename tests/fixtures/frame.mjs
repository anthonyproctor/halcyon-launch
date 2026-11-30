// UX step 3 (2026-11-30): the chapter header is one row; Where am I, Story so far and Contents live in one sheet (#chsheetbtn).
// These helpers stand in for the old step dots (.sdot), the Contents box and the Where am I / Story so far buttons.
// Contents tab: open the sheet on it. Returns the sheet's section list.
export async function openContents(page) {
  await page.locator("#chsheetbtn").click();
  const tab = page.locator("#wtab-contents");
  if (await tab.count() && (await tab.getAttribute("aria-selected")) !== "true") await tab.click();
  const secs = page.locator("#wpanel .secs");
  await secs.waitFor();
  return secs;
}
// go to a section of the chapter: { p } its index, { label } a regex or text on its name, or { last: true }
export async function goSec(page, { p, label, last } = {}) {
  const secs = await openContents(page);
  const b = p !== undefined ? secs.locator(`[data-sec="${p}"]`) : last ? secs.locator("[data-sec]").last() : secs.locator("[data-sec]", { hasText: label }).first();
  await b.click();
  await page.locator("#wpanel").waitFor({ state: "detached" });
}
// the index of the section on screen now
export async function secNow(page) {
  const secs = await openContents(page);
  const p = await secs.locator(".sec.now").getAttribute("data-sec");
  await page.keyboard.press("Escape");
  return p;
}
// the Story so far tab of the sheet
export async function openStory(page) {
  await page.locator("#chsheetbtn").click();
  await page.locator("#wtab-story").click();
}
// the full player sheet: Listen, pause, then tap the mini player (the way a reader opens it)
export async function openPlayer(page) {
  const bar = page.locator("#narbar");
  if (await bar.evaluate(b => b.classList.contains("open") || b.classList.contains("inline"))) return;
  if (await bar.evaluate(b => b.classList.contains("dormant"))) {
    await page.waitForFunction(() => { const c = document.getElementById("chlisten"); return c && !c.hidden }, null, { timeout: 15_000 });
    await page.waitForTimeout(400); // the chapter's narration settles (the header button can redraw once while it loads)
    await page.locator("#chlisten, #narplay").filter({ visible: true }).first().click();
    await page.waitForFunction(() => window.__nar && !window.__nar.audio.paused, null, { timeout: 15_000 });
    await page.locator("#narplay").click(); // pause: the mini player's own button
  }
  await page.locator("#narexp").click();
  await page.locator("#narfull").waitFor({ state: "visible" });
}
// World and Help: in the rail on a wider screen, in the Settings sheet on a phone (the dock holds five tabs)
export async function navTo(page, which) {
  const id = { world: "worldlink", help: "guidelink" }[which];
  const b = page.locator("#" + id);
  if (await b.isVisible()) return b.click();
  await page.evaluate(() => window.HalcyonSettings.open());
  await page.locator(which === "world" ? "#setworld" : "#sethelp").click();
}
