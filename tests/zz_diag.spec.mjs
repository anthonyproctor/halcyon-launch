import { test } from "@playwright/test";
test("what a tap does here", async ({ page, browserName }) => {
  const out = [];
  page.on("console", m => { if (m.text().startsWith("DIAG")) out.push(m.text()) });
  await page.addInitScript(() => { for (const t of ["pointerdown", "pointerup", "pointercancel", "touchstart", "touchend", "touchcancel", "mousedown", "mouseup", "click", "selectionchange"]) document.addEventListener(t, e => {
    const p = e.touches && e.touches[0] || e.changedTouches && e.changedTouches[0] || e, s = getSelection(), n = e.target && e.target.closest ? e.target.closest(".ntap") : null;
    console.log("DIAG " + t + " xy=" + Math.round(p.clientX) + "," + Math.round(p.clientY) + " detail=" + e.detail + " button=" + e.button + " prevented=" + e.defaultPrevented + " target=" + (e.target && e.target.nodeName) + "#" + (e.target && e.target.id) + "." + (e.target && e.target.className) + " ntap=" + !!n + " sel=" + JSON.stringify(s ? String(s).slice(0, 40) : null) + " collapsed=" + (s && s.isCollapsed) + " y=" + Math.round(scrollY) + " t=" + Math.round(performance.now())) }, true) });
  await page.goto("/#asep/full/1"); await page.waitForFunction(() => window.__nar && window.__nar.page === "intro", null, { timeout: 20000 }); await page.waitForTimeout(800);
  for (const k of [2, 5]) {
    const at = await page.evaluate(k => { const e = document.querySelectorAll("#page .story p.ntap")[k]; e.scrollIntoView({ block: "center" }); const r = e.getClientRects()[0]; return { x: r.left + 40, y: r.top + 12 } }, k); await page.waitForTimeout(600);
    out.push("DIAG --- tap at " + JSON.stringify(at) + " dpr/vp " + JSON.stringify(await page.evaluate(() => [devicePixelRatio, innerWidth, innerHeight, "ontouchstart" in window, navigator.maxTouchPoints, visualViewport && visualViewport.scale])));
    await page.touchscreen.tap(at.x, at.y); await page.waitForTimeout(2500);
    out.push("DIAG after " + JSON.stringify(await page.evaluate(() => { const N = window.__nar, a = N.audio; return { page: N.page, key: N.key, paused: a.paused, t: a.currentTime, src: a.src.slice(-50), err: a.error && [a.error.code, a.error.message], rs: a.readyState, ns: a.networkState, listening: N.listening, words: N.words && N.words.length, wav: a.canPlayType("audio/wav"), mp3: a.canPlayType("audio/mpeg") } })));
  }
  console.log(browserName + "\n" + out.join("\n"));
});
