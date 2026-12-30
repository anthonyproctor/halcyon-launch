// "Skip to the page" (index.html #skipmain, .skip) is off the screen until it has focus, notch or not, and still there for a keyboard and
// for VoiceOver. On an iPhone's home screen app the notch's inset used to push the hidden pill back into view (2026-12-21).
// Each test opens its own browser, so this one file covers Chromium and WebKit with the iPhone 15 profile. No engine has insets here, so
// the stylesheet is served with them written in.
import { test, expect, devices } from "@playwright/test";
import fs from "node:fs";

const CSS = fs.readFileSync(new URL("../css/components.css", import.meta.url), "utf8");
for (const engine of ["chromium", "webkit"]) for (const [name, top, bottom] of [["no notch", 0, 0], ["iPhone 15 notch", 59, 34]]) test(`${engine}, ${name}: hidden until it has focus, then it works`, async ({ playwright, baseURL }) => {
  const { defaultBrowserType, ...phone } = devices["iPhone 15"], browser = await playwright[engine].launch(engine === "webkit" ? { args: [] } : {}); // the project mutes Chromium with a switch WebKit on Linux won't start with
  try {
    const page = await (await browser.newContext({ ...phone, baseURL, serviceWorkers: "block" })).newPage();
    await page.route(/css\/components\.css/, r => r.fulfill({ contentType: "text/css", body: CSS.replace(/env\(safe-area-inset-top(,\s*0px)?\)/g, top + "px").replace(/env\(safe-area-inset-bottom(,\s*0px)?\)/g, bottom + "px") }));
    await page.goto("/#asep/full/1"); await expect(page.locator("#fnext")).toBeVisible({ timeout: 20_000 });
    const pill = page.locator("#skipmain"), box = () => pill.evaluate(e => { const r = e.getBoundingClientRect(); return { top: r.top, bottom: r.bottom } });
    expect((await box()).bottom).toBeLessThanOrEqual(0);
    await page.evaluate(() => window.scrollTo(0, 600)); expect((await box()).bottom).toBeLessThanOrEqual(0);
    // a screen reader still finds it by name: moved off the screen, not display:none or visibility:hidden
    await expect(page.getByRole("button", { name: "Skip to the page", exact: true })).toHaveCount(1);
    // the first Tab stop (WebKit on a Mac tabs to buttons with Option)
    await page.evaluate(() => window.scrollTo(0, 0)); await page.keyboard.press(engine === "webkit" ? "Alt+Tab" : "Tab");
    await expect(pill).toBeFocused(); expect((await box()).top).toBeGreaterThanOrEqual(top);
    await page.keyboard.press("Enter"); await expect(pill).not.toBeFocused(); expect(await page.evaluate(() => document.getElementById("page").contains(document.activeElement))).toBe(true);
    expect((await box()).bottom).toBeLessThanOrEqual(0);
  } finally { await browser.close() }
});
