/* ============================================================
   Sloptropica — util.js
   Global namespace + math, color, RNG and timing helpers.
   Everything attaches to window.SLOP.
   ============================================================ */
(function (global) {
  "use strict";

  const SLOP = global.SLOP || (global.SLOP = {});
  SLOP.VERSION = "1.0.0";

  /* ---------------- math ---------------- */
  const M = {
    clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; },
    lerp(a, b, t) { return a + (b - a) * t; },
    inverseLerp(a, b, v) { return b === a ? 0 : (v - a) / (b - a); },
    map(v, a, b, c, d) { return c + (d - c) * ((v - a) / (b - a)); },
    sign(v) { return v < 0 ? -1 : v > 0 ? 1 : 0; },
    approach(v, target, step) {
      if (v < target) return Math.min(v + step, target);
      if (v > target) return Math.max(v - step, target);
      return v;
    },
    dist(ax, ay, bx, by) { return Math.hypot(bx - ax, by - ay); },
    deg(r) { return r * 180 / Math.PI; },
    rad(d) { return d * Math.PI / 180; },
    smoothstep(t) { t = M.clamp(t, 0, 1); return t * t * (3 - 2 * t); },
    wrap(v, n) { return ((v % n) + n) % n; },
  };
  SLOP.M = M;

  /* ---------------- seeded RNG (mulberry32) ---------------- */
  function makeRNG(seed) {
    let a = (seed >>> 0) || 1;
    const rng = function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    rng.range = (lo, hi) => lo + rng() * (hi - lo);
    rng.int = (lo, hi) => Math.floor(rng.range(lo, hi + 1));
    rng.pick = (arr) => arr[Math.floor(rng() * arr.length)];
    rng.chance = (p) => rng() < p;
    return rng;
  }
  SLOP.makeRNG = makeRNG;
  // a convenient shared, non-deterministic-ish stream for cosmetic stuff
  SLOP.rand = makeRNG((Date.now() & 0xffffff) ^ 0x9e3779);

  /* ---------------- color helpers ---------------- */
  function hexToRgb(hex) {
    hex = hex.replace("#", "");
    if (hex.length === 3) hex = hex.split("").map(c => c + c).join("");
    const n = parseInt(hex, 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }
  function rgbToHex(r, g, b) {
    const h = (x) => M.clamp(Math.round(x), 0, 255).toString(16).padStart(2, "0");
    return "#" + h(r) + h(g) + h(b);
  }
  function shade(hex, amt) {
    // amt in [-1,1]; negative darkens, positive lightens
    const { r, g, b } = hexToRgb(hex);
    if (amt >= 0) return rgbToHex(M.lerp(r, 255, amt), M.lerp(g, 255, amt), M.lerp(b, 255, amt));
    return rgbToHex(M.lerp(r, 0, -amt), M.lerp(g, 0, -amt), M.lerp(b, 0, -amt));
  }
  function mix(hexA, hexB, t) {
    const a = hexToRgb(hexA), b = hexToRgb(hexB);
    return rgbToHex(M.lerp(a.r, b.r, t), M.lerp(a.g, b.g, t), M.lerp(a.b, b.b, t));
  }
  function rgba(hex, a) {
    const { r, g, b } = hexToRgb(hex);
    return `rgba(${r},${g},${b},${a})`;
  }
  SLOP.color = { hexToRgb, rgbToHex, shade, mix, rgba };

  /* ---------------- misc ---------------- */
  SLOP.util = {
    clone(o) { return JSON.parse(JSON.stringify(o)); },
    deepGet(o, path, dflt) {
      const parts = path.split(".");
      let cur = o;
      for (const p of parts) { if (cur == null) return dflt; cur = cur[p]; }
      return cur === undefined ? dflt : cur;
    },
    titleCase(s) { return s.replace(/\b\w/g, c => c.toUpperCase()).replace(/_/g, " "); },
    wrapText(ctx, text, maxWidth) {
      // returns array of lines
      const words = String(text).split(/\s+/);
      const lines = [];
      let line = "";
      for (const w of words) {
        const test = line ? line + " " + w : w;
        if (ctx.measureText(test).width > maxWidth && line) {
          lines.push(line); line = w;
        } else line = test;
      }
      if (line) lines.push(line);
      return lines;
    },
    aabb(a, b) {
      return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
    },
    pointInRect(px, py, r) {
      return px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h;
    },
  };

  /* ---------------- tiny event bus ---------------- */
  function makeBus() {
    const map = {};
    return {
      on(ev, fn) { (map[ev] || (map[ev] = [])).push(fn); return () => this.off(ev, fn); },
      off(ev, fn) { if (map[ev]) map[ev] = map[ev].filter(f => f !== fn); },
      emit(ev, ...args) { (map[ev] || []).slice().forEach(f => { try { f(...args); } catch (e) { console.error(e); } }); },
    };
  }
  SLOP.makeBus = makeBus;
  SLOP.bus = makeBus(); // global game event bus

  /* ---------------- shared palettes ---------------- */
  SLOP.palettes = {
    skin: ["#ffe0bd", "#f8d2a8", "#eab38a", "#c98a5e", "#a86b3f", "#8a5a36", "#6b4226", "#f4c2a1", "#b5e0a0", "#bcd4ff"],
    hair: ["#2b2118", "#4a2f1a", "#7a4a1f", "#a86f2e", "#d9a441", "#e8d27a", "#d94f4f", "#5b6cc7", "#7c5cbf", "#3aa86b", "#ff6fb5", "#dddddd", "#101010"],
    shirt: ["#e84d5b", "#f08a3c", "#ffce4a", "#7ec850", "#42b8a4", "#4a90d9", "#7c5cbf", "#ff7fb0", "#3a3f4a", "#fdf6ec"],
    pants: ["#3a4a6b", "#2b2118", "#5b3a1f", "#3aa86b", "#7a3a8a", "#444b55", "#8a8f99", "#1d2733"],
  };

  console.log("[SLOP] util loaded v" + SLOP.VERSION);
})(window);
