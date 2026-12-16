// ============================================================
// ART — every sprite and backdrop is drawn in code
// ============================================================
const INK = '#221c35';
const TAU = Math.PI * 2;

function rr(c, x, y, w, h, r) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, TAU); }
function ell(c, x, y, rx, ry, rot = 0) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); }
// ---- path bounds tracking: lets fs() light every shape automatically ----
(function () {
  const PR = CanvasRenderingContext2D.prototype;
  if (PR.__dwTracked) return; PR.__dwTracked = true;
  const add = (c, x, y) => { const b = c._pb; if (!b) return; if (x < b[0]) b[0] = x; if (y < b[1]) b[1] = y; if (x > b[2]) b[2] = x; if (y > b[3]) b[3] = y; };
  const bp = PR.beginPath; PR.beginPath = function () { const b = this._pb || (this._pb = [0, 0, 0, 0]); b[0] = 1e9; b[1] = 1e9; b[2] = -1e9; b[3] = -1e9; return bp.call(this); };
  const mt = PR.moveTo; PR.moveTo = function (x, y) { add(this, x, y); return mt.call(this, x, y); };
  const lt = PR.lineTo; PR.lineTo = function (x, y) { add(this, x, y); return lt.call(this, x, y); };
  const qc = PR.quadraticCurveTo; PR.quadraticCurveTo = function (a, b, x, y) { add(this, a, b); add(this, x, y); return qc.call(this, a, b, x, y); };
  const bc = PR.bezierCurveTo; PR.bezierCurveTo = function (a, b, d, e, x, y) { add(this, a, b); add(this, d, e); add(this, x, y); return bc.call(this, a, b, d, e, x, y); };
  const ar = PR.arc; PR.arc = function (x, y, r, s, e, ccw) { add(this, x - r, y - r); add(this, x + r, y + r); return ar.call(this, x, y, r, s, e, ccw); };
  const at = PR.arcTo; PR.arcTo = function (x1, y1, x2, y2, r) { add(this, x1, y1); add(this, x2, y2); return at.call(this, x1, y1, x2, y2, r); };
  const el = PR.ellipse; PR.ellipse = function (x, y, rx, ry, rot, s, e, ccw) { const m = Math.max(rx, ry); add(this, x - m, y - m); add(this, x + m, y + m); return el.call(this, x, y, rx, ry, rot, s, e, ccw); };
  const re = PR.rect; PR.rect = function (x, y, w, h) { add(this, x, y); add(this, x + w, y + h); return re.call(this, x, y, w, h); };
})();
const COLCACHE = new Map();
function parseCol(s) {
  let v = COLCACHE.get(s); if (v !== undefined) return v;
  v = null;
  if (s[0] === '#') { let h = s.slice(1); if (h.length === 3) h = h.split('').map((x) => x + x).join(''); if (h.length >= 6) { const n = parseInt(h.slice(0, 6), 16); v = [n >> 16, (n >> 8) & 255, n & 255, h.length === 8 ? parseInt(h.slice(6), 16) / 255 : 1]; } }
  else { const m = s.match(/rgba?\(([^)]+)\)/); if (m) { const p = m[1].split(',').map(Number); v = [p[0], p[1], p[2], p[3] == null ? 1 : p[3]]; } }
  if (COLCACHE.size > 4000) COLCACHE.clear();
  COLCACHE.set(s, v); return v;
}
const OUTCACHE = new Map();
function outlineOf(fill, col) {
  let o = OUTCACHE.get(fill); if (o) return o;
  const lum = (col[0] * 0.3 + col[1] * 0.59 + col[2] * 0.11) / 255;
  const k = lum > 0.75 ? 0.38 : lum > 0.45 ? 0.32 : 0.45;
  o = `rgb(${Math.round(col[0] * k * 0.55 + 34 * 0.45)},${Math.round(col[1] * k * 0.55 + 28 * 0.45)},${Math.round(col[2] * k * 0.55 + 53 * 0.45)})`;
  OUTCACHE.set(fill, o); return o;
}
const SHADE = { on: true, light: 0.34, dark: 0.2, tex: null };
// painterly texture: soft multi-octave noise, tiled, multiplied over larger shapes
(function () {
  const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N; const x = cv.getContext('2d');
  const id = x.createImageData(N, N), d = id.data;
  const rnd = (i, j, s) => { const v = Math.sin(((i % s) * 12.9898 + (j % s) * 78.233 + s * 3.1) * 1.0) * 43758.5453; return v - Math.floor(v); };
  const noise = (px, py, s) => { const fx = px / N * s, fy = py / N * s, i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j; const a = rnd(i, j, s), b = rnd(i + 1, j, s), c2 = rnd(i, j + 1, s), e = rnd(i + 1, j + 1, s); const su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v); return a + (b - a) * su + (c2 - a) * sv + (a - b - c2 + e) * su * sv; };
  for (let py = 0; py < N; py++) for (let px = 0; px < N; px++) {
    const n = noise(px, py, 4) * 0.45 + noise(px, py, 16) * 0.35 + noise(px, py, 64) * 0.2;
    const v = 255 - Math.round(Math.max(0, n - 0.35) * 70);
    const k = (py * N + px) * 4; d[k] = v; d[k + 1] = v - 2; d[k + 2] = v + 3 > 255 ? 255 : v + 3; d[k + 3] = 255;
  }
  x.putImageData(id, 0, 0);
  const pats = new WeakMap();
  SHADE.tex = (c) => { let p = pats.get(c); if (!p) { p = c.createPattern(cv, 'repeat'); pats.set(c, p); } return p; };
})();
let SHADE_STOPS = null;
function fs(c, fill, lw = 2.5, stroke = INK) {
  let col = null;
  if (fill) {
    c.fillStyle = fill; c.fill();
    if (SHADE.on && typeof fill === 'string') {
      col = parseCol(fill);
      const b = c._pb;
      if (col && col[3] > 0.9 && b && b[2] - b[0] > 6 && b[3] - b[1] > 6 && b[2] - b[0] < 5000) {
        const w = b[2] - b[0], h = b[3] - b[1];
        const g = c.createLinearGradient(b[0] + w * 0.05, b[1], b[0] + w * 0.38, b[3]);
        g.addColorStop(0, `rgba(255,252,240,${SHADE.light})`); g.addColorStop(0.22, 'rgba(255,252,240,0.06)'); g.addColorStop(0.3, 'rgba(255,252,240,0)');
        if (SHADE.soft) { g.addColorStop(0.55, 'rgba(50,25,90,0)'); g.addColorStop(1, 'rgba(50,25,90,0.13)'); }
        else { g.addColorStop(0.6, 'rgba(50,25,90,0)'); g.addColorStop(0.615, `rgba(50,25,90,${SHADE.dark * 0.7})`); g.addColorStop(1, `rgba(50,25,90,${SHADE.dark})`); }
        c.save(); c.clip(); c.fillStyle = g; c.fillRect(b[0] - 1, b[1] - 1, w + 2, h + 2);
        if (SHADE.tex && !SHADE.soft && w * h > 900) { c.globalCompositeOperation = 'multiply'; c.globalAlpha = 0.5; c.fillStyle = SHADE.tex(c); c.fillRect(b[0] - 1, b[1] - 1, w + 2, h + 2); }
        c.restore();
      }
    }
  }
  if (lw) {
    c.lineWidth = lw;
    c.strokeStyle = (SHADE.on && stroke === INK && col && col[3] > 0.9) ? outlineOf(fill, col) : stroke;
    c.stroke();
  }
}
function shade(hex, a) {
  const pc = parseCol(hex) || [128, 128, 128, 1];
  let r = pc[0], g = pc[1], b = pc[2];
  const f = a < 0 ? 0 : 255, p = Math.abs(a);
  r = Math.round((f - r) * p + r); g = Math.round((f - g) * p + g); b = Math.round((f - b) * p + b);
  return `rgb(${r},${g},${b})`;
}
function hash(n) { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
function lerp(a, b, t) { return a + (b - a) * t; }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function vgrad(c, y0, y1, stops) {
  const g = c.createLinearGradient(0, y0, 0, y1);
  stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s));
  return g;
}

function star(c, x, y, R, r) {
  c.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? r : R; c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); }
  c.closePath();
}
// ------------------------------------------------------------
// Creatures
// ------------------------------------------------------------
function drawCrab(c, t, s = 1, col = '#ef6a4a', king = false) {
  c.save(); c.scale(s, s);
  const sc = Math.sin(t * 8);
  c.fillStyle = 'rgba(20,10,40,.18)'; ell(c, 0, 0, 22, 4); c.fill();
  for (const k of [-1, 1]) for (let i = 0; i < 3; i++) {
    c.beginPath(); c.moveTo(k * 10, -10 - i * 2); c.lineTo(k * (20 + i * 3), -10 + sc * 2 * (i % 2 ? 1 : -1)); c.lineTo(k * (22 + i * 3), 0);
    c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
  }
  ell(c, 0, -14, 20, 12); fs(c, col);
  for (const k of [-1, 1]) {
    c.beginPath(); c.moveTo(k * 14, -18); c.lineTo(k * 24, -30 + sc * 2); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    c.save(); c.translate(k * 26, -34 + sc * 2); c.rotate(k * 0.3 + sc * 0.15);
    c.beginPath(); c.arc(0, 0, 9, 0.4, TAU - 0.4); c.lineTo(0, 0); c.closePath(); fs(c, col); c.restore();
  }
  for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 5, -24); c.lineTo(k * 6, -32); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke(); circ(c, k * 6, -34, 4); fs(c, '#fff', 2); circ(c, k * 6, -34, 1.8); c.fillStyle = INK; c.fill(); }
  if (king) {
    c.beginPath(); c.moveTo(-10, -26); c.lineTo(-10, -38); c.lineTo(-4, -33); c.lineTo(0, -42); c.lineTo(4, -33); c.lineTo(10, -38); c.lineTo(10, -26); c.closePath(); fs(c, '#ffcf3f', 2);
    c.beginPath(); c.arc(0, -10, 6, 0.2, Math.PI - 0.2); c.lineWidth = 2; c.stroke();
  }
  c.restore();
}
function drawBee(c, t) {
  const w = Math.sin(t * 40) * 0.5 + 0.5;
  c.fillStyle = 'rgba(255,255,255,.75)'; ell(c, -3, -9, 6, 4 + w * 3, -0.4); c.fill(); ell(c, 4, -9, 6, 4 + w * 3, 0.4); c.fill();
  ell(c, 0, 0, 10, 7); fs(c, '#ffc93a', 2);
  c.fillStyle = INK; c.fillRect(-3, -6, 3, 12); c.fillRect(3, -6, 2.5, 12);
  circ(c, 7, -2, 1.4); c.fill();
}
function drawGull(c, t) {
  const w = Math.sin(t * 9) * 10;
  c.lineWidth = 2.5; c.strokeStyle = INK;
  c.beginPath(); c.moveTo(-26, -w); c.quadraticCurveTo(-12, -14, 0, 0); c.quadraticCurveTo(12, -14, 26, -w); c.lineTo(20, -w + 4); c.quadraticCurveTo(10, -6, 0, 6); c.quadraticCurveTo(-10, -6, -20, -w + 4); c.closePath(); fs(c, '#fff');
  ell(c, 0, 3, 9, 6); fs(c, '#fff', 2);
  c.beginPath(); c.moveTo(8, 2); c.lineTo(15, 4); c.lineTo(8, 6); fs(c, '#ffb43a', 1.5);
  circ(c, 5, 1, 1.4); c.fillStyle = INK; c.fill();
}
function drawSpider(c, t) {
  for (const k of [-1, 1]) for (let i = 0; i < 4; i++) {
    const a = -0.6 + i * 0.4;
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(k * 12, -8 + i * 4, k * (16 + Math.sin(t * 7 + i) * 2), 4 + i * 3);
    c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  }
  circ(c, 0, 0, 10); fs(c, '#5b3f8a');
  for (const k of [-1, 1]) { circ(c, k * 4, 2, 2.8); fs(c, '#d3ff7a', 1); }
}
function drawBeetle(c, t) {
  const l = Math.sin(t * 12) * 2;
  for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(i * 7, -6); c.lineTo(i * 9 + l, 0); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke(); }
  c.beginPath(); c.arc(0, -8, 14, Math.PI, 0); c.closePath(); fs(c, '#2fb3a0');
  c.beginPath(); c.moveTo(0, -22); c.lineTo(0, -8); c.lineWidth = 1.5; c.stroke();
  circ(c, 14, -8, 5); fs(c, '#1d5f5a', 2);
  c.fillStyle = 'rgba(190,255,220,.6)'; circ(c, -6, -14, 2.5); c.fill();
}
function drawToad(c, t) { // Elder Bramble
  c.fillStyle = 'rgba(20,10,40,.2)'; ell(c, 0, 0, 30, 5); c.fill();
  const br = Math.sin(t * 1.5) * 1.5;
  ell(c, 0, -26, 30, 26 + br); fs(c, '#6fa25a');
  ell(c, 0, -18, 20, 16); fs(c, '#d9e7a6', 2);
  for (const k of [-1, 1]) { ell(c, k * 22, -4, 12, 6); fs(c, '#6fa25a'); }
  for (const k of [-1, 1]) { circ(c, k * 13, -50, 9); fs(c, '#6fa25a'); circ(c, k * 13, -51, 5.5); fs(c, '#ffe38a', 1.5); c.fillStyle = INK; ell(c, k * 13, -51, 1.5, 4); c.fill(); }
  c.beginPath(); c.arc(0, -36, 12, 0.3, Math.PI - 0.3); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  // moss beard + walking stick
  c.beginPath(); c.moveTo(-8, -28); c.quadraticCurveTo(0, -14, 8, -28); fs(c, '#8fd07a', 2);
  c.beginPath(); c.moveTo(34, 0); c.lineTo(30, -62); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#8a6a44'; c.stroke();
  circ(c, 30, -64, 5); fs(c, '#a5f0ff', 2);
  // leaf cap
  c.beginPath(); c.moveTo(-14, -48); c.quadraticCurveTo(0, -78, 18, -56); c.quadraticCurveTo(4, -58, -14, -48); fs(c, '#3e8a4a', 2);
}
function drawYeti(c, t, sitting) {
  c.fillStyle = 'rgba(20,10,40,.2)'; ell(c, 0, 0, 44, 7); c.fill();
  const sh = sitting ? Math.sin(t * 30) * 1.2 : 0;
  c.save(); c.translate(sh, 0);
  // body: fluffy
  c.beginPath();
  for (let i = 0; i <= 18; i++) { const a = Math.PI + i * Math.PI / 18; const r = 46 + (i % 2) * 6; c.lineTo(Math.cos(a) * r, -50 + Math.sin(a) * r * 1.25); }
  c.lineTo(46, 0); c.lineTo(-46, 0); c.closePath(); fs(c, '#f3f6ff');
  ell(c, 0, -62, 26, 20); fs(c, '#9fb3e6');
  for (const k of [-1, 1]) { circ(c, k * 10, -66, 6); fs(c, '#fff', 2); c.fillStyle = INK; circ(c, k * 10, -65, 2.6); c.fill(); }
  c.beginPath(); c.arc(0, -52, 7, sitting ? Math.PI + 0.4 : 0.3, sitting ? -0.4 : Math.PI - 0.3); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  for (const k of [-1, 1]) { ell(c, k * 44, -30, 12, 22, k * 0.3); fs(c, '#f3f6ff'); }
  // ear muff / scarf
  rr(c, -30, -42, 60, 10, 5); fs(c, '#e8524a');
  c.restore();
}
function drawRobot(c, t, happy) {
  c.fillStyle = 'rgba(20,10,40,.2)'; ell(c, 0, 0, 26, 5); c.fill();
  const hov = Math.sin(t * 3) * 3;
  c.save(); c.translate(0, hov - 6);
  rr(c, -10, -14, 20, 10, 3); fs(c, '#7c8aa8');
  rr(c, -24, -58, 48, 44, 12); fs(c, '#c9d6ea');
  rr(c, -16, -50, 32, 22, 6); fs(c, '#233049');
  const ec = happy ? '#7dffb0' : '#ff7a6a';
  if (happy) { for (const k of [-1, 1]) { c.beginPath(); c.arc(k * 7, -38, 4, Math.PI, 0); c.lineWidth = 2.5; c.strokeStyle = ec; c.stroke(); } }
  else { for (const k of [-1, 1]) { rr(c, k * 7 - 4, -42 + (Math.sin(t * 8) > 0.6 ? 3 : 0), 8, 6, 2); c.fillStyle = ec; c.fill(); } }
  c.beginPath(); c.moveTo(0, -58); c.lineTo(0, -70); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  circ(c, 0, -73, 4.5); fs(c, happy ? '#7dffb0' : (Math.sin(t * 10) > 0 ? '#ff7a6a' : '#ffd84a'), 2);
  for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 24, -36); c.lineTo(k * 34, -24 + Math.sin(t * 4 + k) * 4); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#7c8aa8'; c.stroke(); circ(c, k * 34, -24 + Math.sin(t * 4 + k) * 4, 4.5); fs(c, '#7c8aa8', 2); }
  c.restore();
}
function drawMoth(c, t, s = 1) {
  c.save(); c.scale(s, s);
  const fl = Math.sin(t * 5) * 0.25;
  { const rg = c.createRadialGradient(0, 0, 0, 0, 0, 90); rg.addColorStop(0, 'rgba(217,244,255,.55)'); rg.addColorStop(1, 'rgba(217,244,255,0)'); c.fillStyle = rg; circ(c, 0, 0, 90); c.fill(); }
  for (const k of [-1, 1]) {
    c.save(); c.scale(k, 1); c.rotate(-fl);
    c.beginPath(); c.moveTo(0, -4); c.bezierCurveTo(30, -50, 70, -40, 60, -6); c.bezierCurveTo(56, 6, 20, 6, 0, 2); fs(c, '#cfe8ff');
    circ(c, 38, -22, 9); fs(c, '#8a7bff', 2);
    c.beginPath(); c.moveTo(0, 4); c.bezierCurveTo(26, 10, 44, 34, 26, 40); c.bezierCurveTo(14, 42, 4, 22, 0, 8); fs(c, '#b8d8ff');
    c.restore();
  }
  ell(c, 0, 4, 7, 22); fs(c, '#fff4d6');
  circ(c, 0, -18, 8); fs(c, '#fff4d6');
  for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 3, -24); c.quadraticCurveTo(k * 14, -44, k * 18, -40); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); circ(c, k * 3.5, -19, 2); c.fillStyle = INK; c.fill(); }
  c.restore();
}
function drawImp(c, t, hurt) {
  const b = Math.sin(t * 4) * 4;
  c.save(); c.translate(0, b);
  if (hurt) c.rotate(Math.sin(t * 30) * 0.3);
  // cloud body
  for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + t; circ(c, Math.cos(a) * 18, 12 + Math.sin(a) * 6, 10); fs(c, '#e9f3ff', 2); }
  circ(c, 0, 0, 22); fs(c, '#bfe6ff');
  // ice horns
  for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 8, -18); c.lineTo(k * 16, -40); c.lineTo(k * 18, -16); fs(c, '#e9fbff', 2); }
  for (const k of [-1, 1]) { circ(c, k * 8, -3, 5); fs(c, '#fff', 2); c.fillStyle = INK; circ(c, k * 8 + (hurt ? 0 : 1), -2, 2.5); c.fill(); }
  c.beginPath();
  if (hurt) { circ(c, 0, 9, 4); } else { c.moveTo(-8, 7); c.lineTo(-4, 11); c.lineTo(0, 7); c.lineTo(4, 11); c.lineTo(8, 7); }
  c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
  c.restore();
}
function drawFirefly(c, t, k = 0) {
  const g = 0.6 + Math.sin(t * 6 + k) * 0.4;
  const rg = c.createRadialGradient(0, 0, 0, 0, 0, 22);
  rg.addColorStop(0, `rgba(240,255,140,${0.8 * g})`); rg.addColorStop(1, 'rgba(240,255,140,0)');
  c.fillStyle = rg; circ(c, 0, 0, 22); c.fill();
  c.fillStyle = 'rgba(255,255,255,.7)'; ell(c, -3, -5, 4, 2.5, -0.5); c.fill(); ell(c, 3, -5, 4, 2.5, 0.5); c.fill();
  circ(c, 0, 0, 4.5); fs(c, '#f6ff9a', 1.5);
}

// ------------------------------------------------------------
// The Kitefish: your ride between islands
// ------------------------------------------------------------
function drawKitefish(c, t, s = 1) {
  c.save(); c.scale(s, s);
  const bob = Math.sin(t * 1.6) * 5;
  c.translate(0, bob);
  // ribbon tail
  c.lineWidth = 4;
  for (let i = 0; i < 3; i++) {
    c.beginPath(); c.moveTo(-96, -96 + i * 8);
    for (let x = 0; x < 6; x++) c.lineTo(-100 - x * 16, -96 + i * 8 + Math.sin(t * 4 + x + i) * 6);
    c.strokeStyle = ['#ff8a5b', '#ffd25a', '#62c6c9'][i]; c.stroke();
  }
  // tail fin
  c.beginPath(); c.moveTo(-80, -100); c.lineTo(-118, -138 + Math.sin(t * 3) * 4); c.lineTo(-108, -100); c.lineTo(-118, -62 + Math.sin(t * 3) * 4); c.closePath(); fs(c, '#ff8a5b');
  // balloon body
  ell(c, 0, -100, 92, 46); fs(c, '#ffd25a');
  c.save(); ell(c, 0, -100, 92, 46); c.clip();
  c.fillStyle = '#ff8a5b'; for (let i = -3; i <= 3; i++) { c.beginPath(); c.ellipse(i * 30, -100, 8, 50, 0, 0, TAU); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,.35)'; ell(c, -10, -126, 60, 12); c.fill();
  c.restore(); ell(c, 0, -100, 92, 46); fs(c, null);
  // fins + eye
  c.beginPath(); c.moveTo(-10, -146); c.quadraticCurveTo(10, -176, 40, -142); fs(c, '#62c6c9');
  c.beginPath(); c.moveTo(10, -60); c.quadraticCurveTo(30, -40 + Math.sin(t * 4) * 4, 46, -64); fs(c, '#62c6c9');
  circ(c, 62, -108, 12); fs(c, '#fff'); circ(c, 65, -107, 5.5); c.fillStyle = INK; c.fill();
  c.beginPath(); c.arc(80, -92, 8, 0.2, 1.6); c.lineWidth = 2.5; c.stroke();
  // ropes + gondola
  c.lineWidth = 2; c.strokeStyle = INK;
  for (const x of [-40, -10, 20, 44]) { c.beginPath(); c.moveTo(x, -60); c.lineTo(x * 0.8, -18); c.stroke(); }
  rr(c, -48, -22, 96, 24, 8); fs(c, '#a0623d');
  c.fillStyle = '#7a4527'; for (let x = -40; x < 44; x += 16) c.fillRect(x, -20, 3, 20);
  rr(c, -54, -26, 108, 7, 3); fs(c, '#c98a5a');
  c.restore();
}

// ------------------------------------------------------------
// Scenery pieces
// ------------------------------------------------------------
function cloud(c, x, y, s, col = '#fff') {
  c.fillStyle = col;
  circ(c, x, y, 26 * s); c.fill(); circ(c, x + 30 * s, y - 10 * s, 32 * s); c.fill(); circ(c, x + 62 * s, y, 24 * s); c.fill();
  rr(c, x - 10 * s, y - 4 * s, 86 * s, 28 * s, 14 * s); c.fill();
}
function sign(c, x, gy, text, col = '#d9a56a') {
  c.fillStyle = '#8a6040'; rr(c, x - 4, gy - 60, 8, 60, 2); fs(c, '#8a6040');
  c.font = '700 15px Sniglet, Nunito, sans-serif';
  const w = Math.max(70, c.measureText(text).width + 22);
  rr(c, x - w / 2, gy - 84, w, 32, 6); fs(c, col);
  c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, x, gy - 67);
}
function house(c, x, gy, w, h, wall, roof, o = {}) {
  // wall
  rr(c, x, gy - h, w, h, 4); fs(c, wall);
  c.save(); rr(c, x, gy - h, w, h, 4); c.clip();
  c.strokeStyle = shade(wall, -0.12); c.lineWidth = 2;
  for (let yy = gy - h + 16; yy < gy; yy += 16) { c.beginPath(); c.moveTo(x, yy); c.lineTo(x + w, yy); c.stroke(); }
  c.restore(); rr(c, x, gy - h, w, h, 4); fs(c, null);
  // roof
  const rh = o.roofH || 70;
  c.beginPath(); c.moveTo(x - 20, gy - h + 6); c.lineTo(x + w / 2, gy - h - rh); c.lineTo(x + w + 20, gy - h + 6); c.closePath(); fs(c, roof);
  c.save(); c.beginPath(); c.moveTo(x - 20, gy - h + 6); c.lineTo(x + w / 2, gy - h - rh); c.lineTo(x + w + 20, gy - h + 6); c.closePath(); c.clip();
  c.strokeStyle = shade(roof, -0.2); c.lineWidth = 2;
  for (let yy = gy - h - rh + 14; yy < gy - h + 6; yy += 13) { c.beginPath(); c.moveTo(x - 20, yy); c.lineTo(x + w + 20, yy); c.stroke(); }
  c.restore();
  if (o.chimney) { rr(c, x + w * 0.72, gy - h - rh * 0.75, 20, rh * 0.5, 2); fs(c, '#b0594a'); }
  // windows
  const wins = o.windows ?? 2;
  for (let i = 0; i < wins; i++) {
    const wx = x + (w / (wins + 1)) * (i + 1) - 18;
    if (o.door && Math.abs(wx + 18 - (x + w / 2)) < 40) continue;
    window_(c, wx, gy - h + 26, 36, 34, o.lit);
  }
  if (o.door) door(c, x + w / 2 - 26, gy, 52, 82, o.doorColor || '#7a4a35');
  if (o.label) {
    c.font = '700 18px Sniglet, Nunito, sans-serif';
    const tw = c.measureText(o.label).width + 26;
    rr(c, x + w / 2 - tw / 2, gy - h - 16, tw, 30, 8); fs(c, o.labelColor || '#fff3d6');
    c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.label, x + w / 2, gy - h - 1);
  }
}
function window_(c, x, y, w, h, lit) {
  rr(c, x, y, w, h, 4); fs(c, lit ? '#ffe7a0' : '#a9dcf2');
  c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y + h); c.moveTo(x, y + h / 2); c.lineTo(x + w, y + h / 2); c.stroke();
  rr(c, x - 4, y + h - 2, w + 8, 6, 2); fs(c, '#fff3d6', 2);
}
function door(c, x, gy, w, h, col) {
  c.beginPath(); c.moveTo(x, gy); c.lineTo(x, gy - h + w / 2); c.arc(x + w / 2, gy - h + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w, gy); c.closePath(); fs(c, col);
  c.strokeStyle = shade(col, -0.25); c.lineWidth = 2; c.beginPath(); c.moveTo(x + w / 2, gy - h + 6); c.lineTo(x + w / 2, gy); c.stroke();
  circ(c, x + w - 10, gy - h * 0.42, 3.5); fs(c, '#ffd25a', 1.5);
}
function palm(c, x, gy, h, t) {
  c.lineWidth = 14; c.strokeStyle = INK; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, gy); c.quadraticCurveTo(x + 30, gy - h / 2, x + 14, gy - h); c.stroke();
  c.lineWidth = 9; c.strokeStyle = '#b98352'; c.stroke();
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i - 2.5) * 0.62 + Math.sin(t + i) * 0.05;
    c.save(); c.translate(x + 14, gy - h); c.rotate(a);
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(40, -18, 78, 14); c.quadraticCurveTo(40, 4, 0, 0); fs(c, '#4fb06a', 2.5);
    c.restore();
  }
  circ(c, x + 10, gy - h + 8, 7); fs(c, '#8a5a35', 2); circ(c, x + 22, gy - h + 10, 7); fs(c, '#8a5a35', 2);
}
function pine(c, x, gy, h, snow, col = '#3c8a6a') {
  rr(c, x - 7, gy - 24, 14, 24, 2); fs(c, '#7a5238');
  for (let i = 0; i < 3; i++) {
    const w = h * (0.55 - i * 0.12), ty = gy - 16 - i * h * 0.26;
    c.beginPath(); c.moveTo(x - w, ty); c.lineTo(x, ty - h * 0.42); c.lineTo(x + w, ty); c.closePath(); fs(c, col);
    if (snow) { c.beginPath(); c.moveTo(x - w * 0.45, ty - h * 0.23); c.lineTo(x, ty - h * 0.42); c.lineTo(x + w * 0.45, ty - h * 0.23); c.quadraticCurveTo(x, ty - h * 0.3, x - w * 0.45, ty - h * 0.23); fs(c, '#fff', 2); }
  }
}
function mushroom(c, x, gy, s, glow, hue = '#5ee6d0') {
  c.save(); c.translate(x, gy); c.scale(s, s);
  if (glow > 0) {
    const rg = c.createRadialGradient(0, -30, 0, 0, -30, 70);
    rg.addColorStop(0, hexA(hue, 0.55 * glow)); rg.addColorStop(1, hexA(hue, 0));
    c.fillStyle = rg; circ(c, 0, -30, 70); c.fill();
  }
  rr(c, -7, -34, 14, 34, 6); fs(c, '#e9e2cf');
  c.beginPath(); c.moveTo(-30, -30); c.quadraticCurveTo(-28, -64, 0, -64); c.quadraticCurveTo(28, -64, 30, -30); c.quadraticCurveTo(0, -38, -30, -30); fs(c, glow > 0.5 ? hue : shade(hue, -0.55));
  c.fillStyle = glow > 0.5 ? 'rgba(255,255,255,.7)' : 'rgba(255,255,255,.2)';
  circ(c, -12, -48, 4); c.fill(); circ(c, 6, -54, 3); c.fill(); circ(c, 16, -42, 3.5); c.fill();
  c.restore();
}
function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}
function rock(c, x, gy, w, h, col = '#8d8aa8') {
  c.beginPath(); c.moveTo(x, gy); c.quadraticCurveTo(x - 4, gy - h * 0.8, x + w * 0.3, gy - h); c.quadraticCurveTo(x + w * 0.7, gy - h * 1.1, x + w, gy - h * 0.4); c.lineTo(x + w + 4, gy); c.closePath(); fs(c, col);
  c.fillStyle = 'rgba(255,255,255,.18)'; ell(c, x + w * 0.35, gy - h * 0.75, w * 0.18, h * 0.12); c.fill();
}
function crate(c, x, gy, s = 40) {
  rr(c, x, gy - s, s, s, 3); fs(c, '#c68b52');
  c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 4, gy - s + 4); c.lineTo(x + s - 4, gy - 4); c.moveTo(x + s - 4, gy - s + 4); c.lineTo(x + 4, gy - 4); c.stroke();
}
function barrel(c, x, gy) {
  rr(c, x, gy - 44, 34, 44, 10); fs(c, '#a86b3c');
  c.fillStyle = '#5c5a6e'; c.fillRect(x + 1, gy - 36, 32, 4); c.fillRect(x + 1, gy - 12, 32, 4);
}
function lampPost(c, x, gy, lit, col = '#3a3350') {
  rr(c, x - 3, gy - 110, 6, 110, 2); fs(c, col);
  if (lit) { const rg = c.createRadialGradient(x, gy - 118, 0, x, gy - 118, 60); rg.addColorStop(0, 'rgba(255,230,140,.55)'); rg.addColorStop(1, 'rgba(255,230,140,0)'); c.fillStyle = rg; circ(c, x, gy - 118, 60); c.fill(); }
  rr(c, x - 10, gy - 132, 20, 24, 5); fs(c, lit ? '#ffe7a0' : '#cfd8e6');
  c.beginPath(); c.moveTo(x - 14, gy - 132); c.lineTo(x, gy - 144); c.lineTo(x + 14, gy - 132); c.closePath(); fs(c, col);
}
function fence(c, x1, x2, gy, col = '#f3e3c3') {
  for (let x = x1; x <= x2; x += 22) { rr(c, x - 4, gy - 40, 8, 40, 2); fs(c, col, 2); }
  rr(c, x1 - 6, gy - 32, x2 - x1 + 12, 6, 2); fs(c, col, 2); rr(c, x1 - 6, gy - 16, x2 - x1 + 12, 6, 2); fs(c, col, 2);
}
function boat(c, x, y, col, tilt = 0) {
  c.save(); c.translate(x, y); c.rotate(tilt);
  c.beginPath(); c.moveTo(-60, -20); c.lineTo(60, -20); c.lineTo(42, 8); c.lineTo(-44, 8); c.closePath(); fs(c, col);
  c.fillStyle = '#fff'; c.fillRect(-56, -16, 112, 5);
  rr(c, -3, -110, 6, 92, 2); fs(c, '#8a6040');
  c.beginPath(); c.moveTo(4, -104); c.quadraticCurveTo(44, -60, 6, -26); c.closePath(); fs(c, '#fff8ea');
  c.restore();
}
function gearShape(c, x, y, r, teeth, rot, col) {
  c.save(); c.translate(x, y); c.rotate(rot);
  c.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const a0 = i * Math.PI / teeth, a1 = (i + 1) * Math.PI / teeth;
    const rad = i % 2 ? r : r * 1.22;
    c.arc(0, 0, rad, a0, a1);
  }
  c.closePath(); fs(c, col);
  circ(c, 0, 0, r * 0.35); fs(c, shade(col, -0.35));
  c.restore();
}
function grassTuft(c, x, gy, col) {
  c.fillStyle = col; c.beginPath(); c.moveTo(x - 8, gy); c.lineTo(x - 4, gy - 12); c.lineTo(x, gy - 4); c.lineTo(x + 4, gy - 14); c.lineTo(x + 8, gy); c.closePath(); c.fill();
}
function stalactite(c, x, y, len, col) {
  c.beginPath(); c.moveTo(x - len * 0.25, y); c.lineTo(x, y + len); c.lineTo(x + len * 0.25, y); c.closePath(); fs(c, col, 2);
}

function drawLifeRing(c, x, y, r = 15) {
  for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(x, y, r, i * TAU / 4, (i + 1) * TAU / 4); c.arc(x, y, r * 0.55, (i + 1) * TAU / 4, i * TAU / 4, true); c.closePath(); c.fillStyle = i % 2 ? '#fff8ea' : '#e8524a'; c.fill(); }
  circ(c, x, y, r); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); circ(c, x, y, r * 0.55); c.stroke();
  c.strokeStyle = '#c9a26a'; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, r * 0.78, 0.3, 1.2); c.stroke(); c.beginPath(); c.arc(x, y, r * 0.78, 3.4, 4.3); c.stroke();
}
