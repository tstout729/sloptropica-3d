/* Shared headless mock environment (Canvas/DOM/Audio/localStorage) for
   Sloptropica's node-based test tools. Returns the loaded SLOP + Game. */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

function makeCtx(canvas) {
  const dataProps = {
    canvas, fillStyle: "#000", strokeStyle: "#000", lineWidth: 1, globalAlpha: 1,
    font: "10px sans-serif", textAlign: "left", textBaseline: "alphabetic",
    lineCap: "butt", lineJoin: "miter", shadowColor: "#000", shadowBlur: 0,
    imageSmoothingEnabled: true, miterLimit: 10, globalCompositeOperation: "source-over",
  };
  let _depth = 0, _maxDepth = 0;
  const real = {
    save() { _depth++; if (_depth > _maxDepth) _maxDepth = _depth; }, restore() { _depth--; },
    beginPath() {}, closePath() {}, moveTo() {}, lineTo() {},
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
    get(t, p) {
      if (p === "__depth") return _depth;
      if (p === "__resetDepth") return () => { _depth = 0; };
      return p in t ? t[p] : (p in dataProps ? dataProps[p] : () => {});
    },
    set(t, p, v) { dataProps[p] = v; return true; },
  });
}
function makeCanvas(w, h) {
  return {
    width: w || 960, height: h || 540, style: {},
    getContext() { return this._ctx || (this._ctx = makeCtx(this)); },
    getBoundingClientRect() { return { left: 0, top: 0, width: this.width, height: this.height, right: this.width, bottom: this.height }; },
    addEventListener() {}, removeEventListener() {},
  };
}

function load() {
  const ROOT = path.resolve(__dirname, "..");
  const errors = [];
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
    removeEventListener: () => {}, hidden: false,
  };
  win.addEventListener = (ev, fn) => { (listeners[ev] || (listeners[ev] = [])).push(fn); };
  win.removeEventListener = (ev, fn) => { if (listeners[ev]) listeners[ev] = listeners[ev].filter(f => f !== fn); };
  win.requestAnimationFrame = () => 0;
  win.cancelAnimationFrame = () => {};
  win.setTimeout = () => 0; win.clearTimeout = () => {};
  win.setInterval = () => 0; win.clearInterval = () => {};
  win.performance = { now: () => 0 };
  win.innerWidth = 1280; win.innerHeight = 720;
  win.localStorage = {
    getItem: (k) => (k in localStore ? localStore[k] : null),
    setItem: (k, v) => { localStore[k] = String(v); },
    removeItem: (k) => { delete localStore[k]; },
  };
  win.AudioContext = function () {
    return {
      currentTime: 0, state: "running", destination: {}, sampleRate: 44100, resume() {},
      createGain() { return { gain: { value: 1, setValueAtTime() {}, exponentialRampToValueAtTime() {}, linearRampToValueAtTime() {} }, connect() {} }; },
      createOscillator() { return { type: "sine", frequency: { value: 1, setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {}, start() {}, stop() {} }; },
      createBuffer() { return { getChannelData() { return new Float32Array(8); } }; },
      createBufferSource() { return { buffer: null, connect() {}, start() {}, stop() {} }; },
      createBiquadFilter() { return { type: "lowpass", frequency: { value: 1 }, Q: { value: 1 }, connect() {} }; },
    };
  };
  win.console = console; win.Math = Math; win.Date = Date; win.JSON = JSON;

  const ctxObj = vm.createContext(win);
  const FILES = [
    "js/util.js", "js/engine/audio.js", "js/engine/input.js", "js/engine/storage.js",
    "js/engine/renderer.js", "js/engine/particles.js", "js/game/avatar.js", "js/engine/sprites.js",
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
  const SLOP = win.SLOP, Game = SLOP.Game;
  const ctx = elements.game.getContext("2d");
  const balanceSeen = new Set();
  function frame(dt) {
    dt = dt == null ? 0.016 : dt;
    try { if (Game.scene && Game.scene.update) Game.scene.update(dt, Game); } catch (e) { errors.push("UPDATE: " + (e.stack || e)); }
    ctx.__resetDepth();
    try { if (Game.scene && Game.scene.draw) Game.scene.draw(ctx, Game); } catch (e) { errors.push("DRAW: " + (e.stack || e)); }
    // assert ctx.save()/restore() balance per draw (state leaks corrupt later rendering)
    const sn = Game.scene && Game.scene.constructor ? Game.scene.constructor.name : "?";
    if (ctx.__depth !== 0 && !balanceSeen.has(sn)) {
      balanceSeen.add(sn);
      errors.push("CTX SAVE/RESTORE IMBALANCE in " + sn + ".draw: net depth " + ctx.__depth);
    }
    try { SLOP.Input.update(); } catch (e) { errors.push("INPUT: " + (e.stack || e)); }
  }
  function frames(n, dt) { for (let i = 0; i < n; i++) frame(dt); }
  function setHeld(map) { SLOP.Input._down = Object.assign({}, map || {}); }
  return { SLOP, Game, ctx, frame, frames, setHeld, errors, win };
}

module.exports = { load, makeCtx, makeCanvas };
