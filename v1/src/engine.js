// ============================================================
// ENGINE — state, physics, rendering, dialogue, sound
// ============================================================
const W = 960, H = 540;
const G = 2000, JUMP = 760, SPEED = 270;
const SAVE_KEY = 'driftwind-isles-save-v1';
const SCENES = {};
const ISLANDS = {};

let S = null;            // the save file
let scene = null;        // active scene definition
let mode = 'title';      // title | creator | play | map
let T = 0;               // world clock (seconds)
let paused = false;
const cam = { x: 0, y: 0 };
const P = { x: 0, y: 0, vx: 0, vy: 0, onGround: false, plat: null, facing: 1, walk: 0, climb: null, hurtT: 0, target: null, pending: null, drop: 0 };
let hazards = [], particles = [], projectiles = [];
let fade = { a: 0, dir: 0, cb: null };
let lastEntry = { x: 100, y: 460 };

// ---------------- save ----------------
function saveGame() { if (!S) return; try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { } }
function loadGame() { try { const s = localStorage.getItem(SAVE_KEY); return s ? JSON.parse(s) : null; } catch (e) { return null; } }
function wipeGame() { try { localStorage.removeItem(SAVE_KEY); } catch (e) { } }
const F = (k) => !!(S && S.flags[k]);
const setF = (k, v = true) => { S.flags[k] = v; saveGame(); };
const has = (id) => S.inv.includes(id);
function give(id, quiet) {
  if (has(id)) return;
  S.inv.push(id); saveGame();
  if (!quiet) { toast(`Added to your bag: ${ITEMS[id].name}`, ITEMS[id]); sfx('get'); }
  burst(P.x, P.y - 60, ['#ffd25a', '#fff', '#ff8a5b'], 18);
}
function take(id) { S.inv = S.inv.filter((x) => x !== id); saveGame(); }

// ---------------- scene control ----------------
function goScene(id, spawn, instant) {
  const doIt = () => {
    scene = SCENES[id];
    S.scene = id; S.spawn = { x: spawn.x, y: spawn.y };
    if (scene.island) S.island = scene.island;
    P.x = spawn.x; P.y = spawn.y; P.vx = 0; P.vy = 0; P.climb = null; P.target = null; P.pending = null; P.plat = null; P.hurtT = 0;
    if (spawn.facing) P.facing = spawn.facing;
    lastEntry = { x: spawn.x, y: spawn.y };
    hazards = scene.hazards ? scene.hazards() : [];
    projectiles = []; particles = [];
    for (const p of scene.plats || []) { p.bx = p.bx ?? p.x; p.by = p.by ?? p.y; p.dx = 0; p.dy = 0; p.py = p.y; }
    snapCamera();
    saveGame();
    updateHud();
    setMusic(scene.island);
    if (scene.onEnter) scene.onEnter();
  };
  if (instant) { doIt(); return; }
  startFade(doIt);
}
function startFade(cb) { fade.dir = 1; fade.cb = cb; sfx('whoosh'); }
function respawn() {
  sfx('hurt');
  startFade(() => { P.x = lastEntry.x; P.y = lastEntry.y; P.vx = 0; P.vy = 0; P.climb = null; P.target = null; snapCamera(); });
}
function snapCamera() {
  cam.x = clamp(P.x - W / 2, 0, Math.max(0, scene.w - W));
  cam.y = clamp(P.y - H * 0.62, 0, Math.max(0, (scene.h || H) - H));
}

// ---------------- physics ----------------
function allPlats() {
  const out = [];
  for (const g of scene.grounds) out.push({ x: g[0], y: g[2], w: g[1] - g[0], ground: true, s: g[3] || scene.ground, ice: (g[3] || scene.ground) === 'ice' });
  for (const p of scene.plats || []) if (!p.cond || p.cond()) out.push(p);
  return out;
}
function movePlats(dt) {
  for (const p of scene.plats || []) {
    if (!p.move) continue;
    const m = p.move, ox = p.x, oy = p.y;
    p.py = p.y;
    p.x = p.bx + Math.sin(T * m.spd + (m.ph || 0)) * (m.ax || 0);
    p.y = p.by + Math.sin(T * m.spd + (m.ph || 0)) * (m.ay || 0);
    p.dx = p.x - ox; p.dy = p.y - oy;
  }
}
const keys = {};
let jumpQueued = false, interactQueued = false;
function updatePlayer(dt) {
  const L = keys.ArrowLeft || keys.KeyA, R = keys.ArrowRight || keys.KeyD;
  const U = keys.ArrowUp || keys.KeyW, D = keys.ArrowDown || keys.KeyS;
  let dir = (R ? 1 : 0) - (L ? 1 : 0);
  if (dir || U || D) { if (P.target != null && (dir || jumpQueued)) { P.target = null; P.pending = null; } }
  if (P.target != null) {
    const dx = P.target - P.x;
    if (Math.abs(dx) > 8) dir = Math.sign(dx);
    else {
      P.target = null; dir = 0;
      if (P.pending) { const a = P.pending; P.pending = null; if (inReach(a)) interact(a); }
    }
  }
  if (P.hurtT > 0) P.hurtT -= dt;

  // ride moving platforms
  if (P.onGround && P.plat && P.plat.move) { P.x += P.plat.dx; P.y = P.plat.y; }

  // ladders
  const lad = (scene.ladders || []).find((l) => Math.abs(P.x - l.x) < 18 && P.y >= l.top - 4 && P.y - 60 <= l.bot);
  if (!P.climb && lad && ((U && P.y > lad.top + 2) || (D && P.y < lad.bot - 2 && P.onGround && P.y <= lad.top + 4))) { P.climb = lad; P.x = lad.x; P.vx = 0; P.target = null; }
  if (P.climb) {
    const l = P.climb;
    P.vy = U ? -230 : D ? 230 : 0;
    P.y += P.vy * dt;
    P.walk += (U || D) ? dt * 10 : 0;
    if (P.y <= l.top) { P.y = l.top; P.climb = null; P.onGround = true; P.vy = 0; }
    else if (P.y >= l.bot) { P.y = l.bot; P.climb = null; }
    if (jumpQueued && dir) { P.climb = null; P.vy = -JUMP * 0.7; P.vx = dir * SPEED; }
    if (dir && !jumpQueued && P.climb && Math.abs(P.vy) < 1) { /* hold */ }
    jumpQueued = false;
    if (P.climb) return;
  }

  const ice = P.onGround && P.plat && (P.plat.ice || P.plat.s === 'ice');
  const accel = ice ? 2.2 : P.onGround ? 16 : 7;
  const hurtSlow = P.hurtT > 0.6 ? 0 : 1;
  P.vx += (dir * SPEED * hurtSlow - P.vx) * Math.min(1, dt * accel);
  if (dir) P.facing = dir;
  if ((jumpQueued || (U && P.onGround && !lad)) && P.onGround) {
    P.vy = -JUMP; P.onGround = false; P.plat = null; sfx('jump');
  }
  jumpQueued = false;
  if (D && P.onGround && P.plat && !P.plat.ground) { P.drop = 0.25; P.onGround = false; P.plat = null; }
  if (P.drop > 0) P.drop -= dt;

  P.vy += G * dt; if (P.vy > 1400) P.vy = 1400;
  const px = P.x, py = P.y;
  P.x += P.vx * dt; P.y += P.vy * dt;

  // walls
  for (const w of (scene.walls || [])) {
    if (w.cond && !w.cond()) continue;
    if (P.y > w.top + 1 && P.y - 64 < (w.bot ?? 99999) && P.x + 12 > w.x1 && P.x - 12 < w.x2) {
      if (px <= w.x1) P.x = w.x1 - 12; else if (px >= w.x2) P.x = w.x2 + 12;
      else if (py <= w.top + 1 && P.vy >= 0) { P.y = w.top; }
      P.vx = 0;
      if (w.onBump) w.onBump();
    }
  }

  // landing
  const was = P.onGround; P.onGround = false;
  if (P.vy >= 0) {
    for (const p of allPlats()) {
      if (P.drop > 0 && !p.ground) continue;
      const top = p.y, prevTop = p.py ?? p.y;
      if (P.x > p.x - 6 && P.x < p.x + p.w + 6 && py <= prevTop + 3 && P.y >= top) {
        P.y = top; P.vy = 0; P.onGround = true; P.plat = p;
        if (!was) { sfx('land'); dust(P.x, P.y); }
        break;
      }
    }
  }
  // snap to the ground when walking down tiny steps
  if (!P.onGround && was && P.vy >= 0 && P.vy < 200) {
    for (const p of allPlats()) {
      if (P.x > p.x - 6 && P.x < p.x + p.w + 6 && P.y >= p.y - 6 && P.y <= p.y + 10 && !(P.drop > 0 && !p.ground)) { P.y = p.y; P.vy = 0; P.onGround = true; P.plat = p; break; }
    }
  }
  if (P.onGround && Math.abs(P.vx) > 20) P.walk += dt * Math.abs(P.vx) / 24;

  // edges + exits
  const ex = scene.exits || {};
  if (P.x < 6) { if (ex.left && !paused) { travelExit(ex.left); P.x = 6; } else P.x = 14; }
  const sw = scene.w;
  if (P.x > sw - 6) { if (ex.right && !paused) { travelExit(ex.right); P.x = sw - 6; } else P.x = sw - 14; }
  if (P.x < 14 && !ex.left) P.x = 14;
  if (P.x > sw - 14 && !ex.right) P.x = sw - 14;

  // death zones
  if (P.y > (scene.h || H) + 80) respawn();
  for (const k of (scene.kill || [])) if (P.x > k[0] && P.x < k[1] && P.y > k[2]) { splash(P.x, k[2], k[3] || '#7fd6ff'); respawn(); break; }
}
function travelExit(e) {
  if (fade.dir) return;
  if (e.cond && !e.cond()) { if (e.msg) toast(e.msg); return; }
  goScene(e.to, e.spawn);
}
function hurt(fromX, power = 1) {
  if (P.hurtT > 0) return;
  P.hurtT = 1.1; P.climb = null;
  P.vx = Math.sign(P.x - fromX || 1) * 420 * power; P.vy = -480 * power; P.onGround = false; P.plat = null; P.target = null;
  sfx('hurt'); burst(P.x, P.y - 40, ['#fff', '#ffb3b3'], 10);
}
function playerBox() { return { x1: P.x - 13, x2: P.x + 13, y1: P.y - 78, y2: P.y }; }
function hitCircle(cx, cy, r) { const b = playerBox(); const nx = clamp(cx, b.x1, b.x2), ny = clamp(cy, b.y1, b.y2); return (cx - nx) ** 2 + (cy - ny) ** 2 < r * r; }

// ---------------- hazards ----------------
function patrol(x1, x2, y, spd, draw, r = 18) {
  return { x: x1, y, dir: 1, update(dt) { this.x += this.dir * spd * dt; if (this.x > x2) { this.x = x2; this.dir = -1; } if (this.x < x1) { this.x = x1; this.dir = 1; } if (hitCircle(this.x, this.y - r, r)) hurt(this.x); }, draw(c) { c.save(); c.translate(this.x, this.y); if (this.dir < 0) c.scale(-1, 1); draw(c, T); c.restore(); } };
}
function flyer(cx, cy, rx, ry, spd, draw, r = 16, ph = 0) {
  return { x: cx, y: cy, f: 1, update(dt) { const a = T * spd + ph; const nx = cx + Math.sin(a) * rx; this.f = nx > this.x ? 1 : -1; this.x = nx; this.y = cy + Math.sin(a * 2) * ry; if (hitCircle(this.x, this.y, r)) hurt(this.x); }, draw(c) { c.save(); c.translate(this.x, this.y); c.scale(this.f, 1); draw(c, T); c.restore(); } };
}
function pendulum(ax, ay, len, amp, spd, ph = 0) {
  return { a: 0, update(dt) { this.a = Math.sin(T * spd + ph) * amp; const bx = ax + Math.sin(this.a) * len, by = ay + Math.cos(this.a) * len; if (hitCircle(bx, by, 24)) hurt(bx, 1.1); },
    draw(c) { const bx = ax + Math.sin(this.a) * len, by = ay + Math.cos(this.a) * len; c.lineWidth = 6; c.strokeStyle = INK; c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke(); c.lineWidth = 3; c.strokeStyle = '#c9a24a'; c.stroke(); circ(c, ax, ay, 7); fs(c, '#8a6a3a'); circ(c, bx, by, 24); fs(c, '#e0b04e'); circ(c, bx, by, 12); fs(c, '#f6d47a', 2); } };
}
function dropper(x, top, bot, spd, draw, ph = 0) { // spiders on threads
  return { x, y: top, update(dt) { this.y = top + (Math.sin(T * spd + ph) * 0.5 + 0.5) * (bot - top); if (hitCircle(this.x, this.y, 14)) hurt(this.x); },
    draw(c) { c.strokeStyle = 'rgba(220,220,255,.6)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, top - 400); c.lineTo(x, this.y); c.stroke(); c.save(); c.translate(x, this.y); draw(c, T); c.restore(); } };
}
function icicle(x, top, floorY) {
  return { x, y: top, state: 'hang', t: 0, update(dt) {
      if (this.state === 'hang') { if (Math.abs(P.x - x) < 70 && P.y > top) { this.state = 'shake'; this.t = 0.45; } }
      else if (this.state === 'shake') { this.t -= dt; if (this.t <= 0) { this.state = 'fall'; this.v = 0; } }
      else if (this.state === 'fall') { this.v += 1800 * dt; this.y += this.v * dt; if (hitCircle(this.x, this.y + 30, 14)) { hurt(this.x); } if (this.y + 40 > floorY) { burst(this.x, floorY, ['#e9fbff', '#bfe6ff'], 10); sfx('crack'); this.state = 'gone'; this.t = 2.2; } }
      else if (this.state === 'gone') { this.t -= dt; if (this.t <= 0) { this.state = 'hang'; this.y = top; } }
    },
    draw(c) { if (this.state === 'gone') return; const sx = this.state === 'shake' ? Math.sin(T * 60) * 2 : 0; c.beginPath(); c.moveTo(this.x - 12 + sx, this.y); c.lineTo(this.x + sx, this.y + 48); c.lineTo(this.x + 12 + sx, this.y); c.closePath(); fs(c, '#dff6ff'); } };
}

// ---------------- particles ----------------
function burst(x, y, cols, n = 14, spread = 260) {
  for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = 60 + Math.random() * spread; particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, g: 600, life: 0.8 + Math.random() * 0.5, t: 0, col: cols[i % cols.length], r: 3 + Math.random() * 3 }); }
}
function confetti(n = 80) {
  for (let i = 0; i < n; i++) particles.push({ x: cam.x + Math.random() * W, y: cam.y - 20, vx: (Math.random() - 0.5) * 120, vy: 60 + Math.random() * 160, g: 120, life: 3 + Math.random() * 2, t: 0, col: ['#ff8a5b', '#ffd25a', '#62c6c9', '#9b7bff', '#7dd87a'][i % 5], r: 4, rect: true, spin: Math.random() * TAU });
}
function dust(x, y) { for (let i = 0; i < 5; i++) particles.push({ x: x + (Math.random() - 0.5) * 20, y, vx: (Math.random() - 0.5) * 80, vy: -30 - Math.random() * 40, g: 0, life: 0.4, t: 0, col: 'rgba(255,255,255,.7)', r: 4 }); }
function splash(x, y, col) { for (let i = 0; i < 16; i++) particles.push({ x, y, vx: (Math.random() - 0.5) * 240, vy: -200 - Math.random() * 300, g: 1200, life: 0.8, t: 0, col, r: 4 }); }
function updateParticles(dt) {
  for (const p of particles) { p.t += dt; p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.spin != null) p.spin += dt * 6; }
  particles = particles.filter((p) => p.t < p.life);
}
function drawParticles(c) {
  for (const p of particles) {
    c.globalAlpha = Math.max(0, 1 - p.t / p.life); c.fillStyle = p.col;
    if (p.rect) { c.save(); c.translate(p.x, p.y); c.rotate(p.spin); c.fillRect(-4, -2, 8, 4); c.restore(); }
    else { circ(c, p.x, p.y, p.r); c.fill(); }
  }
  c.globalAlpha = 1;
}

// ---------------- ground & platform drawing ----------------
const GROUND_STYLES = {
  grass: { top: '#6cc26a', body: '#b4835a', speck: '#9a6c48' },
  sand: { top: '#f4dc9c', body: '#e9c77e', speck: '#d6ad62' },
  cobble: { top: '#c9bfa9', body: '#a99f8e', speck: '#8c826f' },
  dock: { top: '#c98a5a', body: '#a0623d', speck: '#7a4527' },
  floor: { top: '#c98a5a', body: '#9c623d', speck: '#7a4527' },
  moss: { top: '#3fa88a', body: '#2a3d58', speck: '#5ee6d0' },
  cave: { top: '#6e5aa0', body: '#2e2546', speck: '#9b84d8' },
  stone: { top: '#a7a3c4', body: '#6d6a8c', speck: '#8f8bb0' },
  snow: { top: '#ffffff', body: '#a9bfe0', speck: '#8ea7d2' },
  ice: { top: '#e3f8ff', body: '#8fc3e6', speck: '#bfe6ff' },
  metal: { top: '#b7c3d8', body: '#5c6984', speck: '#8392ae' },
  brass: { top: '#e0b04e', body: '#6a4a3a', speck: '#8a6a3a' },
  rockcliff: { top: '#7dc46a', body: '#9a8f86', speck: '#7f746c' },
};
function drawGround(c, x, y, w, style, bottom) {
  const st = GROUND_STYLES[style] || GROUND_STYLES.grass;
  const h = bottom - y;
  if (style === 'dock') {
    c.fillStyle = st.top; c.fillRect(x, y, w, 16);
    c.strokeStyle = INK; c.lineWidth = 2;
    for (let xx = x; xx < x + w; xx += 48) { c.beginPath(); c.moveTo(xx, y); c.lineTo(xx, y + 16); c.stroke(); }
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.moveTo(x, y + 16); c.lineTo(x + w, y + 16); c.stroke();
    return;
  }
  c.fillStyle = st.body; c.fillRect(x, y + 8, w, h);
  c.fillStyle = st.speck;
  for (let i = 0; i < w / 40; i++) { const sx = x + hash(x + i * 13) * w, sy = y + 24 + hash(i * 7 + x) * Math.min(h - 30, 300); circ(c, sx, sy, 2 + hash(i + x) * 4); c.fill(); }
  if (style === 'dock' || style === 'floor') {
    c.fillStyle = st.top; c.fillRect(x, y, w, 14);
    c.strokeStyle = INK; c.lineWidth = 2;
    for (let xx = x; xx < x + w; xx += 48) { c.beginPath(); c.moveTo(xx, y); c.lineTo(xx, y + 14); c.stroke(); }
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.moveTo(x, y + 14); c.lineTo(x + w, y + 14); c.stroke();
    return;
  }
  if (style === 'cobble') {
    c.fillStyle = st.top; c.fillRect(x, y, w, 16);
    c.strokeStyle = shade('#c9bfa9', -0.3); c.lineWidth = 2;
    for (let xx = x; xx < x + w; xx += 28) { rr(c, xx + 2, y + 2, 24, 12, 4); c.stroke(); }
    c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke();
    return;
  }
  // bumpy top band
  c.fillStyle = st.top;
  c.beginPath(); c.moveTo(x, y + 14);
  for (let xx = x; xx <= x + w; xx += 20) c.quadraticCurveTo(xx + 10, y + 20 + (hash(xx) * 6), xx + 20, y + 14);
  c.lineTo(x + w, y); c.lineTo(x, y); c.closePath(); c.fill();
  c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke();
  if (style === 'grass' || style === 'rockcliff') for (let xx = x + 10; xx < x + w; xx += 60) grassTuft(c, xx + hash(xx) * 30, y + 2, '#4f9e52');
  if (style === 'snow') { c.fillStyle = '#e8f1ff'; for (let xx = x; xx < x + w; xx += 34) { circ(c, xx + 12, y + 4, 9 + hash(xx) * 5); c.fill(); } c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke(); }
}
function drawPlat(c, p) {
  const s = p.s || 'wood', x = p.x, y = p.y, w = p.w;
  if (s === 'wood' || s === 'shelf') {
    rr(c, x, y, w, 14, 3); fs(c, s === 'shelf' ? '#b57a4c' : '#c98a5a');
    c.strokeStyle = INK; c.lineWidth = 1.5; for (let xx = x + 40; xx < x + w; xx += 40) { c.beginPath(); c.moveTo(xx, y); c.lineTo(xx, y + 14); c.stroke(); }
    c.fillStyle = INK; circ(c, x + 6, y + 7, 1.6); c.fill(); circ(c, x + w - 6, y + 7, 1.6); c.fill();
    if (s === 'shelf') { for (const bx of [x + 10, x + w - 18]) { c.beginPath(); c.moveTo(bx, y + 14); c.lineTo(bx + 8, y + 30); c.lineTo(bx + 8, y + 14); fs(c, '#8a5a35', 1.5); } }
  } else if (s === 'awning') {
    rr(c, x, y, w, 16, 4); fs(c, '#fff');
    c.save(); rr(c, x, y, w, 16, 4); c.clip(); c.fillStyle = '#e8524a'; for (let xx = x; xx < x + w; xx += 36) c.fillRect(xx, y, 18, 16); c.restore();
    rr(c, x, y, w, 16, 4); fs(c, null);
    c.fillStyle = '#e8524a'; for (let xx = x; xx < x + w - 10; xx += 18) { c.beginPath(); c.arc(xx + 9, y + 16, 9, 0, Math.PI); c.fill(); }
  } else if (s === 'rock' || s === 'stone') {
    const col = s === 'rock' ? '#9a8f86' : '#a7a3c4';
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.quadraticCurveTo(x + w + 4, y + 18, x + w - 14, y + 30); c.quadraticCurveTo(x + w / 2, y + 44, x + 14, y + 30); c.quadraticCurveTo(x - 4, y + 18, x, y); fs(c, col);
    if (s === 'rock') { c.fillStyle = '#7dc46a'; rr(c, x - 2, y - 2, w + 4, 8, 4); c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); }
  } else if (s === 'branch') {
    rr(c, x, y, w, 16, 8); fs(c, '#7a5238');
    c.fillStyle = '#3fa88a'; for (let xx = x + 10; xx < x + w; xx += 34) { ell(c, xx, y - 2, 14, 6); c.fill(); }
  } else if (s === 'ice') {
    rr(c, x, y, w, 18, 6); fs(c, '#dff6ff');
    c.fillStyle = 'rgba(255,255,255,.9)'; c.fillRect(x + 8, y + 4, w * 0.4, 3);
    for (let xx = x + 12; xx < x + w - 6; xx += 26) { c.beginPath(); c.moveTo(xx - 5, y + 18); c.lineTo(xx, y + 30 + hash(xx) * 10); c.lineTo(xx + 5, y + 18); fs(c, '#bfe6ff', 1.5); }
  } else if (s === 'metal') {
    rr(c, x, y, w, 14, 2); fs(c, '#b7c3d8');
    c.fillStyle = INK; for (let xx = x + 8; xx < x + w; xx += 24) { circ(c, xx, y + 7, 1.8); c.fill(); }
  } else if (s === 'brass') {
    rr(c, x, y, w, 14, 7); fs(c, '#e0b04e');
    c.fillStyle = '#8a6a3a'; for (let xx = x + 10; xx < x + w; xx += 20) { c.fillRect(xx, y + 4, 8, 6); }
    if (p.move) { gearShape(c, x + w / 2, y + 22, 12, 8, T * 3, '#c9a24a'); }
  } else if (s === 'bridge') {
    c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y - 40); c.quadraticCurveTo(x + w / 2, y - 10, x + w, y - 40); c.stroke();
    c.strokeStyle = '#c9a26a'; c.lineWidth = 2; c.stroke();
    for (let xx = x; xx < x + w; xx += 22) { rr(c, xx, y, 18, 10, 2); fs(c, '#a0623d', 2); c.strokeStyle = '#c9a26a'; c.lineWidth = 1.5; const ty = y - 40 + 30 * Math.sin(((xx - x) / w) * Math.PI); c.beginPath(); c.moveTo(xx + 9, y); c.lineTo(xx + 9, ty); c.stroke(); }
  } else if (s === 'leaf') {
    ell(c, x + w / 2, y + 6, w / 2 + 6, 12); fs(c, '#4fc48a');
    c.strokeStyle = '#2a8a5a'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y + 6); c.lineTo(x + w, y + 6); c.stroke();
  }
}
function drawLadder(c, l, style) {
  if (style === 'vine') {
    c.lineWidth = 4; c.strokeStyle = '#3fa88a';
    for (const k of [-10, 10]) { c.beginPath(); c.moveTo(l.x + k, l.top - 10); for (let y = l.top; y < l.bot; y += 20) c.lineTo(l.x + k + Math.sin(y * 0.1) * 2, y); c.stroke(); }
    for (let y = l.top + 8; y < l.bot; y += 24) { rr(c, l.x - 12, y, 24, 5, 2); fs(c, '#a0623d', 1.5); }
  } else {
    c.lineWidth = 5; c.strokeStyle = INK;
    for (const k of [-11, 11]) { c.beginPath(); c.moveTo(l.x + k, l.top - 8); c.lineTo(l.x + k, l.bot); c.stroke(); }
    c.lineWidth = 3; c.strokeStyle = style === 'metal' ? '#b7c3d8' : '#c98a5a';
    for (const k of [-11, 11]) { c.beginPath(); c.moveTo(l.x + k, l.top - 8); c.lineTo(l.x + k, l.bot); c.stroke(); }
    for (let y = l.top + 6; y < l.bot; y += 22) { c.lineWidth = 5; c.strokeStyle = INK; c.beginPath(); c.moveTo(l.x - 11, y); c.lineTo(l.x + 11, y); c.stroke(); c.lineWidth = 3; c.strokeStyle = style === 'metal' ? '#b7c3d8' : '#c98a5a'; c.stroke(); }
  }
}

// ---------------- interactables ----------------
function activeActors() { return (scene.actors || []).filter((a) => !a.cond || a.cond()); }
function actorBox(a) { const w = a.w || 60, h = a.h || 90; return { x1: a.x - w / 2, x2: a.x + w / 2, y1: a.y - h, y2: a.y }; }
function inReach(a) { const w = (a.w || 60) / 2 + 46; return Math.abs(P.x - a.x) < w && Math.abs((P.y - 30) - (a.y - (a.h || 90) / 2)) < (a.h || 90) / 2 + 70; }
function nearestActor() {
  let best = null, bd = 1e9;
  for (const a of activeActors()) { if (!a.talk && !a.door) continue; if (!inReach(a)) continue; const d = Math.abs(P.x - a.x); if (d < bd) { bd = d; best = a; } }
  return best;
}
function interact(a) {
  if (!a || paused) return;
  if (a.x !== P.x && !a.door) P.facing = Math.sign(a.x - P.x) || P.facing;
  if (a.door) {
    if (a.lock) { const msg = a.lock(); if (msg) { say([[a.lockWho || null, msg]]); return; } }
    sfx('door'); goScene(a.door, a.spawn); return;
  }
  a.talk(a);
}
function updatePickups() {
  for (const p of scene.pickups || []) {
    if (S.collected[p.key] || (p.cond && !p.cond())) continue;
    const yy = p.y + Math.sin(T * 3 + p.x) * 5;
    if (hitCircle(p.x, yy, 18)) {
      if (p.need && !p.need()) { if (!p._warn || T - p._warn > 3) { p._warn = T; toast(p.needMsg); } continue; }
      S.collected[p.key] = true;
      if (p.item) give(p.item);
      if (p.onGet) p.onGet();
      saveGame();
    }
  }
}
function drawPickups(c) {
  for (const p of scene.pickups || []) {
    if (S.collected[p.key] || (p.cond && !p.cond())) continue;
    const yy = p.y + Math.sin(T * 3 + p.x) * 5;
    c.save(); c.translate(p.x, yy);
    if (p.draw) p.draw(c, T);
    else {
      const rg = c.createRadialGradient(0, 0, 0, 0, 0, 34); rg.addColorStop(0, 'rgba(255,240,170,.75)'); rg.addColorStop(1, 'rgba(255,240,170,0)'); c.fillStyle = rg; circ(c, 0, 0, 34); c.fill();
      c.save(); c.scale(0.55, 0.55); c.translate(-32, -32); ITEMS[p.item].icon(c); c.restore();
    }
    c.restore();
  }
}

// ---------------- dialogue ----------------
let dlg = null;
function say(lines, onDone) {
  dlg = { lines: lines.slice(), i: -1, onDone, text: '', shown: 0 };
  paused = true; P.target = null; P.pending = null;
  nextLine();
}
function nextLine() {
  if (!dlg) return;
  dlg.i++;
  while (dlg.i < dlg.lines.length && typeof dlg.lines[dlg.i] === 'function') { dlg.lines[dlg.i](); dlg.i++; if (!dlg) return; }
  if (dlg.i >= dlg.lines.length) {
    const cb = dlg.onDone; dlg = null; paused = false; UI.dialog.hidden = true;
    if (cb) cb();
    return;
  }
  const [who, text] = dlg.lines[dlg.i];
  dlg.who = who; dlg.text = text.replace(/\{name\}/g, S.name); dlg.shown = 0;
  UI.dialog.hidden = false;
  UI.dname.textContent = who === 'me' ? S.name : (who || '');
  UI.dname.hidden = !who;
  drawPortrait(who);
}
function advanceDialog() {
  if (!dlg) return;
  if (dlg.shown < dlg.text.length) { dlg.shown = dlg.text.length; return; }
  sfx('tick'); nextLine();
}
function updateDialog(dt) {
  if (!dlg) return;
  const before = Math.floor(dlg.shown);
  dlg.shown = Math.min(dlg.text.length, dlg.shown + dt * 55);
  if (Math.floor(dlg.shown) !== before && Math.floor(dlg.shown) % 3 === 0) sfx('blip', dlg.who === 'me' ? 1.25 : 1);
  UI.dtext.textContent = dlg.text.slice(0, Math.floor(dlg.shown));
  UI.dmore.hidden = dlg.shown < dlg.text.length;
}
function drawPortrait(who) {
  const pc = UI.dport, c = pc.getContext('2d');
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, pc.width, pc.height);
  const actor = who === 'me' ? null : activeActors().find((a) => a.name === who) || (scene.actors || []).find((a) => a.name === who);
  UI.dport.hidden = !(who === 'me' || (actor && actor.draw));
  if (UI.dport.hidden) return;
  c.save(); c.scale(pc.width / 120, pc.height / 120);
  c.fillStyle = '#ffe9b8'; circ(c, 60, 60, 58); c.fill();
  c.save(); circ(c, 60, 60, 58); c.clip();
  const sc = actor && actor.portraitScale || 1.25;
  c.translate(60, 60 + 70 * sc * (actor && actor.portraitY != null ? actor.portraitY : 1)); c.scale(sc, sc);
  if (who === 'me') drawAvatar(c, S.look, { facing: 1, t: T, noShadow: true });
  else actor.draw(c, T, actor);
  c.restore(); c.restore();
}

// ---------------- sound ----------------
let AC = null, master = null, musicGain = null, soundOn = true;
function audioInit() {
  if (AC) { if (AC.state === 'suspended') AC.resume(); return; }
  try {
    AC = new (window.AudioContext || window.webkitAudioContext)();
    master = AC.createGain(); master.gain.value = soundOn ? 0.5 : 0; master.connect(AC.destination);
    musicGain = AC.createGain(); musicGain.gain.value = 0.22; musicGain.connect(master);
  } catch (e) { AC = null; }
}
function tone(freq, dur, type = 'square', vol = 0.15, slide = 0, when = 0, dest) {
  if (!AC || !soundOn) return;
  const t0 = AC.currentTime + when;
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t0);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq * slide), t0 + dur);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(dest || master); o.start(t0); o.stop(t0 + dur + 0.02);
}
function noise(dur, vol = 0.12, freq = 1200) {
  if (!AC || !soundOn) return;
  const b = AC.createBuffer(1, AC.sampleRate * dur, AC.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
  f.type = 'bandpass'; f.frequency.value = freq; g.gain.value = vol;
  s.buffer = b; s.connect(f); f.connect(g); g.connect(master); s.start();
}
function sfx(name, p = 1) {
  if (!AC || !soundOn) return;
  switch (name) {
    case 'jump': tone(330, 0.16, 'square', 0.07, 2); break;
    case 'land': noise(0.06, 0.05, 500); break;
    case 'blip': tone(520 * p + Math.random() * 40, 0.04, 'triangle', 0.05); break;
    case 'tick': tone(880, 0.05, 'triangle', 0.06); break;
    case 'get': [660, 880, 1320].forEach((f, i) => tone(f, 0.14, 'triangle', 0.12, 0, i * 0.07)); break;
    case 'hurt': tone(300, 0.25, 'sawtooth', 0.08, 0.4); break;
    case 'door': noise(0.18, 0.08, 300); tone(180, 0.12, 'triangle', 0.08, 0.7); break;
    case 'whoosh': noise(0.3, 0.05, 900); break;
    case 'crack': noise(0.2, 0.12, 2400); break;
    case 'steam': noise(0.9, 0.12, 3000); break;
    case 'bong': [196, 247, 294].forEach((f, i) => tone(f, 1.6, 'sine', 0.25, 0, i * 0.6)); break;
    case 'magic': [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.5, 'sine', 0.12, 0, i * 0.09)); break;
    case 'fanfare': [523, 523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, i === 7 ? 0.8 : 0.16, 'square', 0.08, 0, [0, .12, .24, .36, .6, .78, .9, 1.05][i])); break;
    case 'snow': tone(900, 0.12, 'triangle', 0.05, 0.5); break;
  }
}
// tiny music box: each island gets its own 16-step tune
const SONGS = {
  cove: { bpm: 112, wave: 'triangle', notes: [0, 4, 7, 9, 7, 4, 2, 4, 0, 4, 7, 12, 9, 7, 4, 2], root: 392, bass: [0, 0, 5, 5, 7, 7, 5, 5] },
  moss: { bpm: 84, wave: 'sine', notes: [0, 3, 7, 10, 12, 10, 7, 3, 0, 5, 8, 12, 10, 8, 5, 3], root: 330, bass: [0, 0, 8, 8, 5, 5, 3, 3] },
  frost: { bpm: 100, wave: 'triangle', notes: [12, 7, 4, 7, 11, 7, 4, 2, 12, 9, 5, 9, 11, 7, 2, 7], root: 440, bass: [0, 0, 9, 9, 5, 5, 7, 7] },
  map: { bpm: 96, wave: 'triangle', notes: [0, 2, 4, 7, 9, 7, 4, 2, 0, 4, 7, 9, 12, 9, 7, 4], root: 349, bass: [0, 0, 7, 7, 9, 9, 5, 5] },
};
let curSong = null, songStep = 0, nextNoteAt = 0;
function setMusic(key) { if (curSong !== key) { curSong = key; songStep = 0; if (AC) nextNoteAt = AC.currentTime + 0.1; } }
function musicTick() {
  if (!AC || !soundOn || !curSong) return;
  const s = SONGS[curSong]; if (!s) return;
  const step = 60 / s.bpm / 2;
  while (nextNoteAt < AC.currentTime + 0.15) {
    if (nextNoteAt < AC.currentTime - 0.5) nextNoteAt = AC.currentTime;
    const n = s.notes[songStep % 16];
    if (!(songStep % 16 === 15 && (songStep / 16 | 0) % 2)) tone(s.root * Math.pow(2, n / 12), step * 1.6, s.wave, 0.09, 0, nextNoteAt - AC.currentTime, musicGain);
    if (songStep % 2 === 0) tone(s.root / 4 * Math.pow(2, s.bass[(songStep / 2 | 0) % 8] / 12), step * 1.9, 'sine', 0.16, 0, nextNoteAt - AC.currentTime, musicGain);
    songStep++; nextNoteAt += step;
  }
}
function setSound(on) { soundOn = on; if (master) master.gain.value = on ? 0.5 : 0; try { localStorage.setItem('driftwind-sound', on ? '1' : '0'); } catch (e) { } }
