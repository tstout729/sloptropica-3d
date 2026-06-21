/* ============================================================
   Sloptropica — headless smoke test
   Runs the whole game in Node with a mock Canvas/DOM, driving
   every scene + island + a minigame for many frames to surface
   runtime errors (undefined refs, bad calls) without a browser.

   Usage:  node tools/smoketest.js
   Exit code 0 = pass, 1 = errors found.
   ============================================================ */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const errors = [];

/* ---------------- mock 2D context ---------------- */
function makeCtx(canvas) {
  const dataProps = {
    canvas, fillStyle: "#000", strokeStyle: "#000", lineWidth: 1, globalAlpha: 1,
    font: "10px sans-serif", textAlign: "left", textBaseline: "alphabetic",
    lineCap: "butt", lineJoin: "miter", shadowColor: "#000", shadowBlur: 0,
    imageSmoothingEnabled: true, miterLimit: 10, globalCompositeOperation: "source-over",
  };
  const real = {
    save() {}, restore() {}, beginPath() {}, closePath() {}, moveTo() {}, lineTo() {},
    arc() {}, arcTo() {}, ellipse() {}, rect() {}, fill() {}, stroke() {}, clip() {},
    fillRect() {}, strokeRect() {}, clearRect() {}, translate() {}, rotate() {}, scale() {},
    setTransform() {}, transform() {}, resetTransform() {}, fillText() {}, strokeText() {},
    quadraticCurveTo() {}, bezierCurveTo() {}, setLineDash() {}, getLineDash() { return []; },
    drawImage() {}, putImageData() {},
    measureText(t) { return { width: (t ? String(t).length : 0) * 7 }; },
    createLinearGradient() { return { addColorStop() {} }; },
    createRadialGradient() { return { addColorStop() {} }; },
    createPattern() { return {}; },
    getImageData() { return { data: new Uint8ClampedArray(4), width: 1, height: 1 }; },
    createImageData() { return { data: new Uint8ClampedArray(4), width: 1, height: 1 }; },
  };
  return new Proxy(real, {
    get(target, prop) {
      if (prop in target) return target[prop];
      if (prop in dataProps) return dataProps[prop];
      return () => {};
    },
    set(target, prop, val) { dataProps[prop] = val; return true; },
  });
}

function makeCanvas(w, h) {
  const canvas = {
    width: w || 960, height: h || 540, style: {},
    getContext() { return this._ctx || (this._ctx = makeCtx(this)); },
    getBoundingClientRect() { return { left: 0, top: 0, width: this.width, height: this.height, right: this.width, bottom: this.height }; },
    addEventListener() {}, removeEventListener() {},
  };
  return canvas;
}

/* ---------------- mock DOM/window ---------------- */
const listeners = {};
const elements = {
  game: makeCanvas(960, 540),
  overlay: { style: {}, querySelector() { return null; }, appendChild() {} },
  loading: { classList: { add() {}, remove() {} }, querySelector() { return { style: {} }; } },
};

const localStore = {};
const win = {};
win.window = win;
win.document = {
  readyState: "complete",
  getElementById: (id) => elements[id] || null,
  querySelector: () => null,
  createElement: () => ({ style: {}, getContext: () => makeCtx({}), addEventListener() {} }),
  addEventListener: (ev, fn) => { (listeners[ev] || (listeners[ev] = [])).push(fn); },
  removeEventListener: () => {},
  hidden: false,
};
win.addEventListener = (ev, fn) => { (listeners[ev] || (listeners[ev] = [])).push(fn); };
win.removeEventListener = (ev, fn) => { if (listeners[ev]) listeners[ev] = listeners[ev].filter(f => f !== fn); };
win.requestAnimationFrame = () => 0; // do not auto-loop; we drive frames manually
win.cancelAnimationFrame = () => {};
win.setTimeout = (fn) => 0;          // do not run async callbacks in test
win.clearTimeout = () => {};
win.setInterval = () => 0;
win.clearInterval = () => {};
win.performance = { now: () => 0 };
win.innerWidth = 1280; win.innerHeight = 720;
win.localStorage = {
  getItem: (k) => (k in localStore ? localStore[k] : null),
  setItem: (k, v) => { localStore[k] = String(v); },
  removeItem: (k) => { delete localStore[k]; },
};
win.AudioContext = function () {
  return {
    currentTime: 0, state: "running", destination: {}, sampleRate: 44100,
    resume() {}, createGain() { return { gain: { value: 1, setValueAtTime() {}, exponentialRampToValueAtTime() {}, linearRampToValueAtTime() {} }, connect() {} }; },
    createOscillator() { return { type: "sine", frequency: { value: 1, setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {}, start() {}, stop() {} }; },
    createBuffer() { return { getChannelData() { return new Float32Array(8); } }; },
    createBufferSource() { return { buffer: null, connect() {}, start() {}, stop() {} }; },
    createBiquadFilter() { return { type: "lowpass", frequency: { value: 1 }, Q: { value: 1 }, connect() {} }; },
  };
};
win.console = console;
win.Math = Math; win.Date = Date; win.JSON = JSON;

const ctxObj = vm.createContext(win);

/* ---------------- capture errors ---------------- */
const origErr = console.error;
console.error = (...a) => { errors.push(a.map(x => (x && x.stack) ? x.stack : String(x)).join(" ")); origErr.apply(console, ["[captured]", ...a]); };

/* ---------------- load scripts in index.html order ---------------- */
const FILES = [
  "js/util.js", "js/engine/audio.js", "js/engine/input.js", "js/engine/storage.js",
  "js/engine/renderer.js", "js/engine/particles.js",
  "js/game/avatar.js", "js/engine/sprites.js",
  "js/game/state.js", "js/engine/physics.js", "js/game/dialogue.js", "js/engine/ui.js",
  "js/game/entities.js", "js/engine/minigames.js", "js/game/world.js",
  "js/data/islands/home.js", "js/data/islands/sloppy_shores.js", "js/data/islands/mount_goop.js",
  "js/data/islands/neon_sewer.js", "js/data/islands/slop_gauntlet.js", "js/data/islands/registry.js",
  "js/scenes/title.js", "js/scenes/creator.js", "js/scenes/map.js", "js/scenes/victory.js", "js/main.js",
];

for (const f of FILES) {
  const code = fs.readFileSync(path.join(ROOT, f), "utf8");
  try { vm.runInContext(code, ctxObj, { filename: f }); }
  catch (e) { errors.push("LOAD " + f + ": " + (e.stack || e)); }
}

const SLOP = win.SLOP;
const Game = SLOP.Game;
const ctx = elements.game.getContext("2d");

function frame(dt) {
  dt = dt == null ? 0.016 : dt;
  try { if (Game.scene && Game.scene.update) Game.scene.update(dt, Game); } catch (e) { errors.push("UPDATE(" + sceneName() + "): " + (e.stack || e)); }
  try { if (Game.scene && Game.scene.draw) Game.scene.draw(ctx, Game); } catch (e) { errors.push("DRAW(" + sceneName() + "): " + (e.stack || e)); }
  try { SLOP.Input.update(); } catch (e) { errors.push("INPUT: " + (e.stack || e)); }
}
function sceneName() { return Game.scene ? (Game.scene.constructor && Game.scene.constructor.name) : "none"; }
function frames(n, dt) { for (let i = 0; i < n; i++) frame(dt); }
function setHeld(map) { SLOP.Input._down = Object.assign({}, map); }

console.log("=== Sloptropica smoke test ===");

// Boot already ran (main.js boot()). Game.scene should be TitleScene.
console.log("booted scene:", sceneName());
frames(5);

// ----- title (no save) -----
frames(3);

// ----- creator -----
Game.setScene(new SLOP.CreatorScene());
frames(3);
Game.scene.name = "Tester";
Game.scene.model = SLOP.Avatar.randomize(SLOP.rand);
// exercise cyclers
Game.scene.cycleColor("hair", SLOP.palettes.hair, 1);
Game.scene.cycleNum("hairStyle", SLOP.Avatar.HAIR_STYLES, 1);
Game.scene.cycleNum("hat", SLOP.Avatar.HAT_STYLES, 1);
frames(2);
Game.scene.start(); // -> WorldScene home
console.log("after creator.start -> scene:", sceneName(), "island:", Game.scene.island && Game.scene.island.id);

// ----- world: home -----
frames(10);
// walk right a while
setHeld({ right: true });
frames(60);
setHeld({ right: true, jump: true });
frames(10);
setHeld({});
frames(20);

// open panels
Game.scene.ui = "inventory"; frames(3);
Game.scene.ui = "quest"; frames(3);
Game.scene.ui = "pause"; frames(3);
Game.scene.ui = null; frames(2);

// talk to each npc and run the whole conversation
function exhaustDialogue(scene, max) {
  let i = 0;
  while (scene.dialogue && i < (max || 60)) {
    const node = scene.dialogue.node;
    if (node && node.kind === "choices") scene.dialogue.choose(0);
    else scene.dialogue.skipOrAdvance();
    frame();
    i++;
  }
}
// Talk to every NPC; some conversations (e.g. the wardrobe stylist) navigate to
// another scene — hop back to the island afterward so the loop can continue.
function talkAll(islandId) {
  const roster = (Game.scene.npcs || []).slice();
  for (const npc of roster) {
    if (!Game.scene.island || Game.scene.island.id !== islandId) Game.setScene(new SLOP.WorldScene(islandId, "default"));
    if (npc.isHidden && npc.isHidden()) continue;
    try {
      Game.scene.trigger({ kind: "npc", npc });
      frames(2);
      exhaustDialogue(Game.scene);
      frames(2);
      if (Game.scene.minigame) { Game.scene.minigame.close(true); frames(2); }
    } catch (e) { errors.push("TALK " + islandId + "/" + npc.id + ": " + (e.stack || e)); }
  }
  if (!Game.scene.island || Game.scene.island.id !== islandId) Game.setScene(new SLOP.WorldScene(islandId, "default"));
}
talkAll("home");

// force the home quest forward and award medallion
SLOP.State.setQuestStep("home", 2);
const mayor = Game.scene.npcs.find(n => n.id === "mayor");
if (mayor) { Game.scene.trigger({ kind: "npc", mayor: 1, npc: mayor }); exhaustDialogue(Game.scene); }
Game.scene.awardMedallion();
frames(20); // celebration

// ----- wardrobe (creator edit mode) roundtrip -----
Game.setScene(new SLOP.CreatorScene({ edit: true, returnTo: "home" }));
frames(3);
if (sceneName() === "CreatorScene") {
  Game.scene.cycleColor("shirt", SLOP.palettes.shirt, 1);
  Game.scene.start(); // edit mode -> save look + return to home
  frames(3);
  console.log("wardrobe edit -> scene:", sceneName(), "island:", Game.scene.island && Game.scene.island.id);
} else { errors.push("wardrobe: creator edit scene did not load"); }

// ----- minigames -----
for (const key of ["memory", "catch", "whack"]) {
  try {
    let won = false;
    Game.scene.startMinigame(key, { onWin: () => { won = true; }, length: 3, target: 2, time: 99 });
    frames(8);
    if (Game.scene.minigame) {
      Game.scene.minigame.win();
      frames(2);
      Game.scene.minigame.close(true);
    }
    frames(3);
    console.log("minigame", key, "ran (win cb:", won + ")");
  } catch (e) { errors.push("MINIGAME " + key + ": " + (e.stack || e)); }
}

// ----- map -----
Game.setScene(new SLOP.MapScene());
frames(10);
console.log("map islands:", Game.scene.islands.map(i => i.id).join(","));

// ----- every island world -----
for (const isl of SLOP.Islands.list()) {
  try {
    Game.setScene(new SLOP.WorldScene(isl.id, "fromMap"));
    frames(6);
    setHeld({ right: true }); frames(40); setHeld({});
    frames(6);
    // talk to its npcs (restores scene if any conversation navigates away)
    talkAll(isl.id);
    // award + minigame if quest defined
    frames(4);
    console.log("island OK:", isl.id, "(npcs:", Game.scene.npcs.length, "items:", Game.scene.items.length, ")");
  } catch (e) { errors.push("ISLAND " + isl.id + ": " + (e.stack || e)); }
}

// ----- 100% victory finale -----
{
  SLOP.State.newGame("Champ", SLOP.Avatar.defaultModel());
  const all = SLOP.Islands.list();
  for (let i = 0; i < all.length - 1; i++) SLOP.State.awardMedallion(all[i].id);
  Game.setScene(new SLOP.WorldScene(all[all.length - 1].id, "default"));
  frames(2);
  Game.scene.awardMedallion();                 // completes the set -> finale pending
  let guard = 0;
  while (Game.scene && sceneName() === "WorldScene" && guard++ < 400) frame();
  console.log("final medallion -> scene:", sceneName(), "| beat_game:", SLOP.State.getFlag("beat_game"), "| crown:", SLOP.State.hasItem("champion_crown"));
  frames(30);                                   // run the victory scene update/draw
  if (sceneName() !== "VictoryScene") errors.push("victory finale did not trigger at 100% medallions");
}

// ----- save/load roundtrip -----
SLOP.State.save();
const reloaded = SLOP.State.load();
console.log("save/load roundtrip:", reloaded);

// ----- report -----
console.log("\n=== RESULT ===");
if (errors.length) {
  console.log("FAILED with " + errors.length + " error(s):\n");
  errors.slice(0, 40).forEach((e, i) => console.log("#" + (i + 1) + " " + e + "\n"));
  process.exit(1);
} else {
  console.log("PASS — no runtime errors across all scenes, islands, dialogues and minigames.");
  process.exit(0);
}
