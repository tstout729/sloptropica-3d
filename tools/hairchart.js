/* Render every hairstyle in a labeled grid for visual identification. */
"use strict";
const path = require("path");
const { chromium } = require("playwright");
const ROOT = path.resolve(__dirname, "..");
const url = "file://" + path.join(ROOT, "index.html");

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage({ viewport: { width: 1000, height: 600, deviceScaleFactor: 2 } });
  await page.goto(url);
  await page.waitForFunction(() => window.SLOP && window.SLOP.Avatar, null, { timeout: 8000 });
  await page.waitForTimeout(300);
  await page.evaluate(() => {
    const S = window.SLOP; S.Game.running = false;
    const ld = document.getElementById("loading"); if (ld) ld.style.display = "none";
    const c = document.getElementById("game"); const x = c.getContext("2d");
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.fillStyle = "#cfe3f0"; x.fillRect(0, 0, c.width, c.height);
    const cols = 5, n = S.Avatar.HAIR_STYLES;
    for (let i = 0; i < n; i++) {
      const cx = 96 + (i % cols) * 176, cy = 150 + Math.floor(i / cols) * 240;
      x.save();
      const m = S.Avatar.defaultModel(); m.hairStyle = i; m.hair = "#5b3a1f"; m.shirt = "#4a90d9"; m.face = 0; m.hat = 0;
      S.Avatar.draw(x, m, cx, cy, { scale: 3.0, facing: 1, t: 0.2 });
      x.restore();
      x.font = "700 18px sans-serif"; x.fillStyle = "#16242f"; x.textAlign = "center";
      x.fillText("#" + i, cx, cy + 40);
    }
  });
  await page.locator("#game").screenshot({ path: path.join(__dirname, "shots", "hairchart.png") });
  console.log("wrote tools/shots/hairchart.png");
  await browser.close();
})().catch(e => { console.error(e.message); process.exit(1); });
