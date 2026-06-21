/* Render Sloptropica in real Chrome and screenshot key scenes for visual QA.
   Usage: node tools/shot.js   (writes PNGs to tools/shots/) */
"use strict";
const path = require("path");
const fs = require("fs");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(__dirname, "shots");
fs.mkdirSync(OUT, { recursive: true });
const url = "file://" + path.join(ROOT, "index.html");

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage({ viewport: { width: 1000, height: 600, deviceScaleFactor: 2 } });
  const logs = [];
  page.on("console", m => logs.push(m.type() + ": " + m.text()));
  page.on("pageerror", e => logs.push("PAGEERROR: " + e.message));

  await page.goto(url);
  await page.waitForFunction(() => window.SLOP && window.SLOP.Game && window.SLOP.Game.scene, null, { timeout: 8000 });
  await page.waitForTimeout(700);

  async function shot(name) {
    await page.waitForTimeout(450);
    await page.locator("#game").screenshot({ path: path.join(OUT, name + ".png") });
    console.log("shot:", name);
  }

  await shot("01-title");

  // character creator
  await page.evaluate(() => window.SLOP.Game.setScene(new window.SLOP.CreatorScene()));
  await shot("02-creator");

  // start a game and visit each island in a real running frame
  await page.evaluate(() => {
    const S = window.SLOP;
    S.State.newGame("Screenshot", S.Avatar.randomize(S.rand));
    // unlock everything so all islands render
    ["sloppy_shores", "mount_goop", "neon_sewer"].forEach(id => S.State.awardMedallion(id));
  });

  const islands = ["home", "sloppy_shores", "mount_goop", "neon_sewer"];
  for (let i = 0; i < islands.length; i++) {
    await page.evaluate((id) => window.SLOP.Game.setScene(new window.SLOP.WorldScene(id, "default")), islands[i]);
    await page.waitForTimeout(600);
    await shot("0" + (3 + i) + "-" + islands[i]);
  }

  // map
  await page.evaluate(() => window.SLOP.Game.setScene(new window.SLOP.MapScene()));
  await shot("07-map");

  // a dialogue on home
  await page.evaluate(() => {
    const G = window.SLOP.Game;
    G.setScene(new window.SLOP.WorldScene("home", "default"));
  });
  await page.waitForTimeout(500);
  await page.evaluate(() => {
    const sc = window.SLOP.Game.scene;
    const npc = sc.npcs.find(n => n.id === "mayor") || sc.npcs[0];
    sc.trigger({ kind: "npc", npc });
  });
  await shot("08-dialogue");

  // a minigame
  await page.evaluate(() => {
    const sc = window.SLOP.Game.scene;
    if (sc.dialogue) sc.dialogue = null;
    sc.startMinigame("catch", { title: "Crab Catch", target: 8, time: 30 });
  });
  await shot("09-minigame");

  // ---- the Slop Gauntlet: capture start, mover crossing, and summit ----
  async function gauntletAt(x, y, name) {
    await page.evaluate((p) => {
      const G = window.SLOP.Game;
      if (!G.scene.island || G.scene.island.id !== "slop_gauntlet") G.setScene(new window.SLOP.WorldScene("slop_gauntlet", "default"));
      const sc = G.scene;
      sc.player.teleport(p.x, p.y);
      sc.camera.follow(sc.player.centerX(), sc.player.feetY() - 20);
      sc.camera.snap();
      sc._intro = 0;
    }, { x, y });
    await shot(name);
  }
  await gauntletAt(160, 558, "12-gauntlet-start");
  await gauntletAt(2480, 460, "13-gauntlet-movers");
  await gauntletAt(3300, 150, "14-gauntlet-climb");
  await gauntletAt(3780, 64, "15-gauntlet-summit");

  // eye-tracking proof: move the real mouse to opposite corners and shoot
  await page.evaluate(() => { const sc = window.SLOP.Game.scene; if (sc.dialogue) sc.dialogue = null; if (sc.minigame) sc.minigame = null; });
  await page.mouse.move(120, 120);
  await page.waitForTimeout(300);
  await shot("10-eyes-look-topleft");
  await page.mouse.move(880, 520);
  await page.waitForTimeout(300);
  await shot("11-eyes-look-botright");

  // ---- 100% champion state: victory finale + title badge + map gold border ----
  await page.evaluate(() => {
    const S = window.SLOP;
    S.State.newGame("Champ", S.Avatar.randomize(S.rand));
    S.Islands.list().forEach(i => S.State.awardMedallion(i.id));
    S.State.setFlag("beat_game", true);
    S.Game.setScene(new S.VictoryScene());
  });
  await page.waitForTimeout(900);
  await shot("16-victory");
  await page.evaluate(() => window.SLOP.Game.setScene(new window.SLOP.TitleScene()));
  await shot("17-title-champion");
  await page.evaluate(() => window.SLOP.Game.setScene(new window.SLOP.MapScene()));
  await shot("18-map-champion");

  console.log("\n--- page console (errors only) ---");
  logs.filter(l => /error|ERROR|PAGEERROR/.test(l)).slice(0, 20).forEach(l => console.log(l));
  console.log("done. shots in tools/shots/");
  await browser.close();
})().catch(e => { console.error("shot failed:", e.message); process.exit(1); });
