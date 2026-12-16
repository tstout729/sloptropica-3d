// ============================================================
// ENGINE — state, physics, objects, rendering helpers
// ============================================================
const W = 960, H = 540;
const G = 2100, JUMP = 930, SPEED = 290;
const AV = 1.32;                 // people are drawn at this scale
const PH = 108;                  // player height for collisions
const SAVE_KEY = 'driftwind-isles-save-v2';
const SCENES = {};
const ISLANDS = {};
const ITEMS = {};
const RECIPES = {};
const OUTFITS = {};              // shop + reward outfits
const SONGS = {};

let S = null;            // the save file
let scene = null;        // active scene definition
let mode = 'title';      // title | creator | play | map | rally
let T = 0;
let paused = false;
const cam = { x: 0, y: 0, shake: 0, shakeT: 0, lead: 0 };   // lead: how far the view looks ahead of the player
const P = { x: 0, y: 0, vx: 0, vy: 0, onGround: false, plat: null, facing: 1, walk: 0, climb: null, hurtT: 0, target: null, pending: null, drop: 0, squash: 0, stepT: 0, coyote: 0 };
let hazards = [], particles = [], projectiles = [];
let fade = { a: 0, dir: 0, cb: null };
let flashFx = { a: 0, col: '#fff' };
let lastEntry = { x: 100, y: 460 };

// ---------------- save ----------------
function newSave(name, look) { return { v: 2, name, look, updatedAt: null, scene: null, spawn: null, island: null, inv: [], flags: {}, stamps: [], collected: {}, coins: 0, closet: [], owned: [], objs: {}, powers: [], power: null, pets: [], pet: null, badges: [], saga: [] }; }
// Saving is never done in the middle of something. saveGame() only marks the save as due; it is written at the end of
// the frame, and not while a conversation or cut scene is running. So "set a flag, talk, then hand over the item" is
// saved whole or not at all: reloading half way replays that moment instead of leaving the story stuck.
let saveDue = false;
function saveBusy() { return !!dlg || !!STORY.cut; }
function saveGame() { if (S) saveDue = true; }
function saveNow() {
  if (!S) return;
  saveDue = false;
  S.updatedAt = new Date().toISOString();
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { }
  if (typeof accountQueueSave === 'function') accountQueueSave(S);
}
function saveFlush() { if (saveDue && S && !saveBusy()) saveNow(); }
function loadGame() { try { const s = localStorage.getItem(SAVE_KEY); if (!s) return null; const o = JSON.parse(s); return { ...newSave(o.name, o.look), ...o }; } catch (e) { return null; } }
function wipeGame() { try { localStorage.removeItem(SAVE_KEY); } catch (e) { } }
const F = (k) => !!(S && S.flags[k]);
const getF = (k, d = 0) => (S && S.flags[k] != null ? S.flags[k] : d);
const setF = (k, v = true) => { S.flags[k] = v; saveGame(); updateHud(); };
const has = (id) => !!S && S.inv.includes(id);
function give(id, quiet) {
  if (!ITEMS[id]) { console.warn('unknown item', id); return; }
  if (has(id)) return;
  S.inv.push(id); saveGame();
  if (!quiet) { toast(`Added to your bag: ${ITEMS[id].name}`, ITEMS[id]); sfx('get'); itemPop(id); }
}
function take(id) { S.inv = S.inv.filter((x) => x !== id); saveGame(); }
function addCoins(n, x, y) {
  S.coins = (S.coins || 0) + n; saveGame(); updateHud();
  if (x != null) for (let i = 0; i < Math.min(12, n / 5 + 2); i++) particles.push({ x, y, vx: (Math.random() - 0.5) * 200, vy: -300 - Math.random() * 200, g: 900, life: 0.9, t: 0, col: '#ffd25a', r: 5 });
}
function recipe(a, b, result, msg) { RECIPES[[a, b].sort().join('+')] = { result, msg }; }
// big item pop animation in the middle of the screen
let popItem = null;
function itemPop(id) { popItem = { id, t: 0 }; }

// ---------------- scene control ----------------
function goScene(id, spawn, instant) {
  if (!SCENES[id]) { console.error('missing scene', id); return; }
  const doIt = () => {
    if (scene && scene.onExit) scene.onExit();
    if (!scene || scene.id !== id) ARTCACHE.clear();
    if (typeof sceneAge !== 'undefined') sceneAge = 0;
    scene = SCENES[id];
    S.scene = id; S.spawn = { x: spawn.x, y: spawn.y };
    if (scene.island) { S.island = scene.island; (S.last || (S.last = {}))[scene.island] = { scene: id, x: spawn.x, y: spawn.y }; }   // last: where you were on each island, so flying back picks up there
    clearMovement(); P.coyote = P.drop = 0;
    P.x = spawn.x; P.y = spawn.y; P.vx = 0; P.vy = 0; P.climb = null; P.target = null; P.pending = null; P.plat = null; P.hurtT = 0; P.onGround = false;
    if (spawn.facing) P.facing = spawn.facing;
    lastEntry = { x: spawn.x, y: spawn.y };
    hazards = scene.hazards ? scene.hazards() : [];
    projectiles = []; particles = [];
    for (const p of scene.plats || []) { p.bx = p.bx ?? p.x; p.by = p.by ?? p.y; p.dx = 0; p.dy = 0; p.py = p.y; p.ct = 0; p.gone = 0; }
    for (const a of scene.actors || []) { a.hx = a.hx ?? a.x; a.walkT = 0; }
    loadCrates();
    snapCamera();
    if (!S.flags['seen_' + id]) { S.flags['seen_' + id] = true; }
    saveGame();
    updateHud();
    setMusic(scene.music || (scene.island && ISLANDS[scene.island] && ISLANDS[scene.island].music) || scene.island);
    if (scene.onEnter) scene.onEnter();
    if (scene.title && !S.flags['titled_' + id]) { S.flags['titled_' + id] = true; sceneTitle = { text: scene.name, t: 0 }; }
    else sceneTitle = { text: scene.name, t: 0 };
  };
  if (instant) { doIt(); return; }
  startFade(doIt);
}
let sceneTitle = null;
function startFade(cb) { if (fade.dir) return; fade.dir = 1; fade.cb = cb; sfx('whoosh'); }
function respawn() {
  clearMovement(); P.plat = null; P.onGround = false; P.coyote = P.drop = 0;
  sfx('hurt'); shake(6, 0.25);
  startFade(() => { P.x = lastEntry.x; P.y = lastEntry.y; P.vx = 0; P.vy = 0; P.climb = null; P.target = null; snapCamera(); });
}
function snapCamera() {
  cam.lead = 0;
  cam.x = clamp(P.x - W / 2, 0, Math.max(0, scene.w - W));
  cam.y = clamp(P.y - H * 0.64, 0, Math.max(0, (scene.h || H) - H));
}
function shake(a = 8, t = 0.3) { cam.shake = Math.max(cam.shake, a); cam.shakeT = Math.max(cam.shakeT, t); }
function flash(col = '#fff', a = 0.8) { flashFx = { a, col }; }

// ---------------- cached static art ----------------
// cachedArt(c, key, x, y, w, h, draw): draws draw(cc) once into an offscreen canvas covering
// world rect (x, y, w, h) at full screen resolution, then just blits it every frame.
// Use for heavy, non-animated detail. Put any state that changes the drawing into key.
const ARTCACHE = new Map();
const CACHE_TILE_PX = 2048;
function cachedArt(c, key, x, y, w, h, draw) {
  const k = (scene ? scene.id : '') + '|' + key, res = Math.min(2, scaleK || 1);
  let e = ARTCACHE.get(k);
  if (!e || e.res !== res || e.w !== w || e.h !== h) { e = { res, w, h, tiles: new Map() }; ARTCACHE.set(k, e); }
  const tw = Math.floor(CACHE_TILE_PX / res), th = Math.floor(CACHE_TILE_PX / res);
  // only the tiles that are on screen (plus a margin) get built and drawn
  // what part of this rect is actually on the destination canvas (any transform)
  let lx1 = -1e9, ly1 = -1e9, lx2 = 1e9, ly2 = 1e9;
  try {
    const m = c.getTransform(), inv = m.inverse(), cw = c.canvas.width, ch = c.canvas.height;
    if (isFinite(inv.a)) {
      const pts = [[0, 0], [cw, 0], [0, ch], [cw, ch]].map(([px, py]) => [inv.a * px + inv.c * py + inv.e, inv.b * px + inv.d * py + inv.f]);
      lx1 = Math.min(...pts.map((p) => p[0])) - 60; lx2 = Math.max(...pts.map((p) => p[0])) + 60;
      ly1 = Math.min(...pts.map((p) => p[1])) - 60; ly2 = Math.max(...pts.map((p) => p[1])) + 60;
    }
  } catch (err) { }
  const vx1 = Math.max(x, lx1), vx2 = Math.min(x + w, lx2), vy1 = Math.max(y, ly1), vy2 = Math.min(y + h, ly2);
  if (vx2 <= vx1 || vy2 <= vy1) return;
  for (let ty = Math.floor((vy1 - y) / th); y + ty * th < vy2; ty++) for (let tx = Math.floor((vx1 - x) / tw); x + tx * tw < vx2; tx++) {
    const tk = tx + ',' + ty;
    let cv = e.tiles.get(tk);
    const ox = x + tx * tw, oy = y + ty * th, ow = Math.min(tw, x + w - ox), oh = Math.min(th, y + h - oy);
    if (ow <= 0 || oh <= 0) continue;
    if (!cv) {
      cv = document.createElement('canvas'); cv.width = Math.max(1, Math.ceil(ow * res)); cv.height = Math.max(1, Math.ceil(oh * res));
      const cc = cv.getContext('2d'); cc.setTransform(res, 0, 0, res, -ox * res, -oy * res); cc.lineJoin = 'round'; cc.lineCap = 'round';
      cc.beginPath(); cc.rect(ox, oy, ow, oh); cc.clip();
      try { draw(cc); } catch (err) { console.error(err); }
      e.tiles.set(tk, cv);
    }
    c.drawImage(cv, ox, oy, ow, oh);
  }
}

// ---------------- crates (pushable, stand-on-able) ----------------
let crates = [];
function loadCrates() {
  crates = (scene.crates || []).map((c) => {
    const key = scene.id + ':' + c.id;
    const saved = S.objs[key];
    return { ...c, key, x: saved ? saved.x : c.x, y: saved ? saved.y : c.y, w: c.w || 64, h: c.h || 64, vy: 0 };
  });
}
function crateTop(cr) { return { x: cr.x - cr.w / 2, y: cr.y - cr.h, w: cr.w, crate: cr, py: cr.y - cr.h }; }
function updateCrates(dt) {
  for (const cr of crates) {
    cr.vy += G * dt; const oy = cr.y; cr.y += cr.vy * dt;
    for (const p of solidSurfaces(cr)) {
      if (cr.x > p.x && cr.x < p.x + p.w && oy <= p.y + 2 && cr.y >= p.y) { cr.y = p.y; cr.vy = 0; break; }
    }
    if (cr.y > (scene.h || H) + 200) { const def = scene.crates.find((d) => d.id === cr.id); cr.x = def.x; cr.y = def.y - 200; cr.vy = 0; }
    S.objs[cr.key] = { x: Math.round(cr.x), y: Math.round(cr.y) };
  }
}
function solidSurfaces(except) {
  const out = [];
  for (const g of scene.grounds) out.push({ x: g[0], y: g[2], w: g[1] - g[0] });
  for (const p of scene.plats || []) if ((!p.cond || p.cond()) && !p.gone) out.push(p);
  for (const c of crates) if (c !== except) out.push(crateTop(c));
  return out;
}
function pushCrates(px, py) {
  for (const cr of crates) {
    const top = cr.y - cr.h;
    if (P.y <= top + 4 || (py != null && py <= top + 4) || P.y - PH >= cr.y) continue;
    const half = cr.w / 2 + 14;
    if (Math.abs(P.x - cr.x) >= half) continue;
    if (cr.fixed) { P.x = px; P.vx = 0; continue; }
    const dir = Math.sign(P.x - px) || Math.sign(P.vx);
    if (!dir || !P.onGround) { P.x = cr.x - Math.sign(cr.x - px || 1) * half; continue; }
    let nx = P.x + dir * half;
    // crates stop at walls, scene edges, other crates and blocked ledges
    const lim = cr.limit || [cr.w / 2, scene.w - cr.w / 2];
    nx = clamp(nx, lim[0], lim[1]);
    for (const w of scene.walls || []) { if (w.cond && !w.cond()) continue; if (cr.y > w.top + 1 && nx + cr.w / 2 > w.x1 && nx - cr.w / 2 < w.x2) nx = dir > 0 ? w.x1 - cr.w / 2 : w.x2 + cr.w / 2; }
    for (const o of crates) if (o !== cr && Math.abs(o.y - cr.y) < 10 && Math.abs(nx - o.x) < (o.w + cr.w) / 2) nx = o.x - dir * (o.w + cr.w) / 2;
    if (Math.abs(nx - cr.x) > 0.5) { cr.x = nx; if (Math.random() < 0.15) sfx('scrape'); if (scene.onCrate) scene.onCrate(cr); }
    P.x = cr.x - dir * half; P.vx *= 0.5;
  }
}

// ---------------- physics ----------------
function allPlats() {
  const out = [];
  for (const g of scene.grounds) out.push({ x: g[0], y: g[2], w: g[1] - g[0], ground: true, s: g[3] || scene.ground, ice: (g[3] || scene.ground) === 'ice' });
  for (const p of scene.plats || []) if ((!p.cond || p.cond()) && !p.gone) out.push(p);
  for (const c of crates) out.push(crateTop(c));
  for (const w of scene.walls || []) if ((!w.cond || w.cond()) && w.top > -500 && w.standable !== false) out.push({ x: w.x1, y: w.top, w: w.x2 - w.x1, ground: true, wallTop: true });
  return out;
}
function movePlats(dt) {
  for (const p of scene.plats || []) {
    p.py = p.y;
    if (p.move) {
      const m = p.move, ox = p.x, oy = p.y;
      if (m.cond && !m.cond()) { p.dx = 0; p.dy = 0; continue; }
      p.x = p.bx + Math.sin(T * m.spd + (m.ph || 0)) * (m.ax || 0);
      p.y = p.by + Math.sin(T * m.spd + (m.ph || 0)) * (m.ay || 0);
      p.dx = p.x - ox; p.dy = p.y - oy;
    }
    if (p.crumble) {
      if (p.gone > 0) { p.gone -= dt; if (p.gone <= 0) { p.gone = 0; p.ct = 0; } }
      else if (P.onGround && P.plat === p) { p.ct += dt; if (p.ct > p.crumble) { p.gone = 3; sfx('crack'); burst(p.x + p.w / 2, p.y + 6, ['#b98352', '#8a6040'], 10); P.onGround = false; P.plat = null; } }
      else p.ct = Math.max(0, p.ct - dt);
    }
  }
}
const keys = {};
let jumpQueued = false, jumpBuffer = 0;
function updatePlayer(dt) {
  const L = keys.ArrowLeft || keys.KeyA, R = keys.ArrowRight || keys.KeyD;
  const U = keys.ArrowUp || keys.KeyW, D = keys.ArrowDown || keys.KeyS;
  let dir = (R ? 1 : 0) - (L ? 1 : 0);
  if ((dir || (U && !P.target)) && P.target != null && dir) { P.target = null; P.pending = null; }
  if (P.target != null) {
    const dx = P.target - P.x;
    if (Math.abs(dx) > 8) dir = Math.sign(dx);
    else {
      P.target = null; dir = 0;
      if (P.pending) { const a = P.pending; P.pending = null; if (inReach(a)) interact(a); }
    }
  }
  if (P.hurtT > 0) P.hurtT -= dt;
  P.squash *= Math.pow(0.0001, dt);

  // A press just before landing is still valid on the next grounded step.
  jumpBuffer = jumpQueued ? .11 : Math.max(0, jumpBuffer - dt);
  jumpQueued = false;
  if (P.onGround && P.plat && P.plat.move) { P.x += P.plat.dx; P.y = P.plat.y; }

  // ladders
  const lad = (scene.ladders || []).find((l) => (!l.cond || l.cond()) && Math.abs(P.x - l.x) < 20 && P.y >= l.top - 4 && P.y - 70 <= l.bot);
  if (!P.climb && lad && ((U && P.y > lad.top + 2) || (D && P.y < lad.bot - 2 && P.onGround && P.y <= lad.top + 4))) { P.climb = lad; P.x = lad.x; P.vx = 0; P.target = null; }
  if (P.climb) {
    const l = P.climb;
    P.vy = U ? -250 : D ? 250 : 0;
    P.y += P.vy * dt;
    if (U || D) { P.walk += dt * 10; P.stepT += dt; if (P.stepT > 0.22) { P.stepT = 0; sfx('step'); } }
    if (P.y <= l.top) { P.y = l.top; P.climb = null; P.onGround = true; P.vy = 0; }
    else if (P.y >= l.bot) { P.y = l.bot; P.climb = null; }
    if (jumpBuffer && dir) { P.climb = null; P.plat = null; P.onGround = false; P.coyote = 0; P.vy = -JUMP * 0.65; P.vx = dir * SPEED; }
    jumpBuffer = 0;
    if (P.climb) return;
  }

  const ice = P.onGround && P.plat && (P.plat.ice || P.plat.s === 'ice');
  const reversing = dir * P.vx < 0;
  const accel = ice ? 2.25 : P.onGround ? (!dir || reversing ? 26 : 19) : reversing ? 9 : 7;
  const hurtSlow = P.hurtT > 0.7 ? 0 : 1;
  const M_ = P.mods || {};
  P.vx += (dir * SPEED * (M_.speed || 1) * hurtSlow - P.vx) * (1 - Math.exp(-dt * accel));
  if (dir) P.facing = dir;
  if (P.onGround) P.coyote = 0.09; else P.coyote -= dt;
  if (jumpBuffer && (P.onGround || P.coyote > 0)) {
    jumpBuffer = 0;
    // Carry some lift momentum without making a descending platform shorten a jump.
    const lift = P.onGround && P.plat?.move && dt > 0 ? clamp(-P.plat.dy / dt * .32, 0, 70) : 0;
    P.vy = -(P.jumpPower || JUMP * (M_.jump || 1)) - lift; P.onGround = false; P.plat = null; P.coyote = 0; sfx('jump'); P.squash = -0.6;
  } else if (jumpBuffer && P.airLeft > 0) {
    jumpBuffer = 0;
    P.airLeft--; P.vy = -JUMP * 0.85 * (M_.jump || 1); sfx('boing'); P.squash = -0.6; sparkle(P.x, P.y - 10, '#c9f0ff', 10);
  }
  P.jumpPower = 0;
  if (D && P.onGround && P.plat && !P.plat.ground && !P.plat.crate) { jumpBuffer = P.coyote = 0; P.drop = 0.25; P.onGround = false; P.plat = null; }
  if (P.drop > 0) P.drop -= dt;

  P.vy += G * dt; if (P.vy > 1500) P.vy = 1500;
  if (M_.glide && P.vy > M_.glide && (keys.Space || keys.ArrowUp || keys.KeyW || (typeof pointerHeld !== 'undefined' && pointerHeld))) P.vy = M_.glide;
  const px = P.x, py = P.y;
  P.x += P.vx * dt; P.y += P.vy * dt;

  // walls
  for (const w of (scene.walls || [])) {
    if (w.cond && !w.cond()) continue;
    if (w.ghost && M_.ghost) continue;
    if (P.y > w.top + 1 && P.y - 80 < (w.bot ?? 99999) && P.x + 14 > w.x1 && P.x - 14 < w.x2) {
      if (px <= w.x1) P.x = w.x1 - 14; else if (px >= w.x2) P.x = w.x2 + 14;
      else if (py <= w.top + 1 && P.vy >= 0) { P.y = w.top; }
      P.vx = 0;
      if (w.onBump) w.onBump();
    }
  }
  pushCrates(px, py);

  // landing
  const was = P.onGround; P.onGround = false;
  if (P.vy >= 0) {
    for (const p of allPlats()) {
      if (P.drop > 0 && !p.ground && !p.crate) continue;
      const top = p.y, prevTop = was && P.plat === p ? top : p.py ?? top;
      if (P.x > p.x - 8 && P.x < p.x + p.w + 8 && py <= prevTop + 3 && P.y >= top) {
        P.y = top; P.onGround = true; P.plat = p;
        if (p.bounce) { jumpBuffer = P.coyote = 0; P.vy = -p.bounce; P.onGround = false; P.plat = null; sfx('boing'); P.squash = 0.8; if (p.onBounce) p.onBounce(); break; }
        if (!was) { if (P.vy > 900) { sfx('thud'); shake(2, 0.1); } else sfx('land'); dust(P.x, P.y); P.squash = Math.min(1, P.vy / 1400); if (p.onLand) p.onLand(); }
        P.vy = 0;
        break;
      }
    }
  }
  if (!P.onGround && was && P.vy >= 0 && P.vy < 260) {
    for (const p of allPlats()) {
      if (P.x > p.x - 8 && P.x < p.x + p.w + 8 && P.y >= p.y - 8 && P.y <= p.y + 12 && !(P.drop > 0 && !p.ground)) { P.y = p.y; P.vy = 0; P.onGround = true; P.plat = p; break; }
    }
  }
  if (P.onGround && Math.abs(P.vx) > 20) {
    P.walk += dt * Math.abs(P.vx) / 26;
    // footsteps: on the 3D figure's own footfalls when it is on screen, on a timer otherwise
    const fig = typeof R3 !== 'undefined' && R3.player && R3.player.steps != null && typeof r3Active === 'function' && r3Active() ? R3.player : null;
    if (fig) { if (fig.steps !== P.stepN) { if (P.stepFig === fig) { sfx('step'); if (Math.abs(P.vx) > 200) stepDust(P.x - P.facing * 8, P.y); } P.stepN = fig.steps; P.stepFig = fig; } }
    else { P.stepT += dt * Math.abs(P.vx) / SPEED; if (P.stepT > 0.3) { P.stepT = 0; sfx('step'); } }
  }

  // edges + exits
  const ex = scene.exits || {};
  if (P.x < 6) { if (ex.left && !paused) { travelExit(ex.left); P.x = 6; } else P.x = 16; }
  if (P.x > scene.w - 6) { if (ex.right && !paused) { travelExit(ex.right); P.x = scene.w - 6; } else P.x = scene.w - 16; }
  if (P.x < 16 && !ex.left) P.x = 16;
  if (P.x > scene.w - 16 && !ex.right) P.x = scene.w - 16;
  if (P.y > (scene.h || H) + 100) { if (ex.down && !paused) travelExit(ex.down); else respawn(); }
  if (P.y - PH < -60 && ex.up) travelExit(ex.up);
  for (const k of (scene.kill || [])) if (P.x > k[0] && P.x < k[1] && P.y > k[2]) { splash(P.x, k[2], k[3] || '#7fd6ff'); respawn(); break; }
  // trigger zones
  for (const z of scene.zones || []) {
    const inside = P.x > z.x1 && P.x < z.x2 && (z.y1 == null || (P.y > z.y1 && P.y - 40 < z.y2));
    if (inside && !z._in && (!z.cond || z.cond())) { z._in = true; if (!z.once || !S.flags['zone_' + scene.id + z.once]) { if (z.once) S.flags['zone_' + scene.id + z.once] = true; z.enter(); } }
    else if (!inside) z._in = false;
  }
}
function travelExit(e) {
  if (fade.dir) return;
  if (e.cond && !e.cond()) { if (e.msg) toast(e.msg); return; }
  goScene(e.to, e.spawn);
}
function hurt(fromX, power = 1) {
  if (P.hurtT > 0) return;
  jumpQueued = false; jumpBuffer = P.coyote = 0;
  P.hurtT = 1.2; P.climb = null;
  P.vx = Math.sign(P.x - fromX || 1) * 430 * power; P.vy = -500 * power; P.onGround = false; P.plat = null; P.target = null;
  sfx('hurt'); shake(5, 0.2); burst(P.x, P.y - 50, ['#fff', '#ffb3b3'], 10);
}
function playerBox() { return { x1: P.x - 15, x2: P.x + 15, y1: P.y - PH, y2: P.y }; }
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
function dropper(x, top, bot, spd, draw, ph = 0) {
  return { x, y: top, update(dt) { this.y = top + (Math.sin(T * spd + ph) * 0.5 + 0.5) * (bot - top); if (hitCircle(this.x, this.y, 14)) hurt(this.x); },
    draw(c) { c.strokeStyle = 'rgba(220,220,255,.6)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, top - 400); c.lineTo(x, this.y); c.stroke(); c.save(); c.translate(x, this.y); draw(c, T); c.restore(); } };
}
function icicle(x, top, floorY) {
  return { x, y: top, state: 'hang', t: 0, update(dt) {
      if (this.state === 'hang') { if (Math.abs(P.x - x) < 80 && P.y > top) { this.state = 'shake'; this.t = 0.45; } }
      else if (this.state === 'shake') { this.t -= dt; if (this.t <= 0) { this.state = 'fall'; this.v = 0; } }
      else if (this.state === 'fall') { this.v += 1800 * dt; this.y += this.v * dt; if (hitCircle(this.x, this.y + 30, 14)) hurt(this.x); if (this.y + 40 > floorY) { burst(this.x, floorY, ['#e9fbff', '#bfe6ff'], 10); sfx('crack'); this.state = 'gone'; this.t = 2.2; } }
      else if (this.state === 'gone') { this.t -= dt; if (this.t <= 0) { this.state = 'hang'; this.y = top; } }
    },
    draw(c) { if (this.state === 'gone') return; const sx = this.state === 'shake' ? Math.sin(T * 60) * 2 : 0; c.beginPath(); c.moveTo(this.x - 12 + sx, this.y); c.lineTo(this.x + sx, this.y + 48); c.lineTo(this.x + 12 + sx, this.y); c.closePath(); fs(c, '#dff6ff'); } };
}
// a generic hazard from custom code: hazard({update(dt), draw(c)})
function hazard(h) { return h; }

// ---------------- particles ----------------
function burst(x, y, cols, n = 14, spread = 260) {
  for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = 60 + Math.random() * spread; particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, g: 600, life: 0.8 + Math.random() * 0.5, t: 0, col: cols[i % cols.length], r: 3 + Math.random() * 3 }); }
}
function confetti(n = 80) {
  for (let i = 0; i < n; i++) particles.push({ x: cam.x + Math.random() * W, y: cam.y - 20, vx: (Math.random() - 0.5) * 120, vy: 60 + Math.random() * 160, g: 120, life: 3 + Math.random() * 2, t: 0, col: ['#ff8a5b', '#ffd25a', '#62c6c9', '#9b7bff', '#7dd87a'][i % 5], r: 4, rect: true, spin: Math.random() * TAU });
}
function sparkle(x, y, col = '#fff6c8', n = 8) { for (let i = 0; i < n; i++) particles.push({ x: x + (Math.random() - 0.5) * 30, y: y + (Math.random() - 0.5) * 30, vx: (Math.random() - 0.5) * 40, vy: -40 - Math.random() * 60, g: 0, life: 0.7 + Math.random() * 0.5, t: 0, col, r: 2.5, star: true }); }
// dust: soft puffs that swell and slow as they fade (puff: true draws the soft sprite)
const footfallColors = { dock:'#fad397', floor:'#f0c198', sand:'#ffe5af', grass:'#b2de7b', ice:'#b3f4ff', stone:'#d7cec6', brass:'#ffce63' };
function stepDust(x, y) { for (let i = 0; i < 2; i++) particles.push({ x: x + (Math.random() - 0.5) * 8, y: y - 2, vx: (Math.random() - 0.5) * 50, vy: -16 - Math.random() * 22, g: 0, life: 0.36, t: 0, col: footfallColors[P.plat?.s] || '#fff', r: 3.4, puff: true, a: 0.34 }); }
function dust(x, y) { for (let i = 0; i < 7; i++) particles.push({ x: x + (Math.random() - 0.5) * 24, y: y - 2, vx: (Math.random() - 0.5) * 170, vy: -24 - Math.random() * 46, g: 0, life: 0.5 + Math.random() * 0.15, t: 0, col: footfallColors[P.plat?.s] || '#fff', r: 5, puff: true, a: 0.62 }); }
let _puff = null;
function puffSprite() {
  if (_puff) return _puff;
  const cv = document.createElement('canvas'); cv.width = cv.height = 64; const g = cv.getContext('2d'), rg = g.createRadialGradient(32, 32, 2, 32, 32, 32);
  rg.addColorStop(0, 'rgba(255,255,255,.95)'); rg.addColorStop(0.55, 'rgba(255,255,255,.5)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rg; g.fillRect(0, 0, 64, 64);
  return (_puff = cv);
}
function splash(x, y, col) { for (let i = 0; i < 16; i++) particles.push({ x, y, vx: (Math.random() - 0.5) * 240, vy: -200 - Math.random() * 300, g: 1200, life: 0.8, t: 0, col, r: 4 }); }
function updateParticles(dt) {
  for (const p of particles) { p.t += dt; p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.spin != null) p.spin += dt * 6; if (p.puff) { p.vx *= Math.pow(0.03, dt); p.vy *= Math.pow(0.12, dt); } }
  particles = particles.filter((p) => p.t < p.life);
}
function drawParticles(c) {
  for (const p of particles) {
    c.globalAlpha = Math.max(0, 1 - p.t / p.life); c.fillStyle = p.col;
    if (p.rect) { c.save(); c.translate(p.x, p.y); c.rotate(p.spin); c.fillRect(-4, -2, 8, 4); c.restore(); }
    else if (p.star) { const tw = 0.62 + 0.38 * Math.abs(Math.sin(p.t * 13 + p.x)); star(c, p.x, p.y, p.r * 2 * tw, p.r * 0.7 * tw); c.fill(); }   // sparkles twinkle
    else if (p.puff) { const k = p.t / p.life, r = p.r * (1 + k * 1.7) * 1.5; c.globalAlpha = Math.max(0, 1 - k) * (p.a || 0.6); c.drawImage(puffSprite(), p.x - r, p.y - r, r * 2, r * 2); }
    else { circ(c, p.x, p.y, p.r * (1 - 0.45 * p.t / p.life)); c.fill(); }
  }
  c.globalAlpha = 1;
}

// ---------------- interactables ----------------
function activeActors() { return (scene.actors || []).filter((a) => !a.cond || a.cond()); }
function actorH(a) { return a.h || (a.look ? 118 : 90); }
function actorW(a) { return a.w || (a.look ? 54 : 60); }
function actorBox(a) { const w = actorW(a), h = actorH(a); return { x1: a.x - w / 2, x2: a.x + w / 2, y1: a.y - h, y2: a.y }; }
function inReach(a) { const w = actorW(a) / 2 + (a.look ? 68 : 50);   // people are spoken to from a little further off
  return Math.abs(P.x - a.x) < w && Math.abs((P.y - 50) - (a.y - actorH(a) / 2)) < actorH(a) / 2 + 80; }
function isInteractive(a) { return !!(a.talk || a.door || a.read || a.puzzle || a.use); }
function nearestActor() {
  let best = null, bd = 1e9;
  for (const a of activeActors()) { if (!isInteractive(a) || a.passive) continue; if (!inReach(a)) continue; const d = Math.abs(P.x - a.x); if (d < bd) { bd = d; best = a; } }
  return best;
}
function interact(a) {
  if (!a || paused) return;
  if (!a.door) P.facing = Math.sign(a.x - P.x) || P.facing;
  if (a.door) {
    if (a.lock) { const msg = a.lock(); if (msg) { say([[a.lockWho || null, msg]]); sfx('locked'); return; } }
    sfx('door'); goScene(a.door, a.spawn); return;
  }
  if (a.read) { openNote(typeof a.read === 'function' ? a.read() : a.read); return; }
  if (a.puzzle) { openPuzzle(typeof a.puzzle === 'function' ? a.puzzle() : a.puzzle); return; }
  if (a.talk) a.talk(a);
  else if (a.use) say([[null, a.useHint || 'Maybe something in your bag would work here.']]);
}
function useItem(id) {
  // try the closest thing that accepts items, then the scene
  const cands = activeActors().filter((a) => a.use && (inReach(a) || Math.abs(P.x - a.x) < actorW(a) / 2 + 120)).sort((a, b) => Math.abs(a.x - P.x) - Math.abs(b.x - P.x));
  for (const a of cands) { P.facing = Math.sign(a.x - P.x) || P.facing; if (a.use(id, a)) return true; }
  if (scene.use && scene.use(id)) return true;
  if (ITEMS[id] && ITEMS[id].useAnywhere && ITEMS[id].useAnywhere()) return true;
  say([['me', rnd(['Hmm. That doesn’t do anything here.', 'I don’t think that goes here.', 'Nope. Not here.'])]]);
  return false;
}
function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
function updateActors(dt) {
  for (const a of activeActors()) {
    if (a.update) a.update(dt, a);
    if (a.follow && a.walkTo == null) {
      const tx = P.x - P.facing * 70, d = tx - a.x;
      if (Math.abs(d) > 30) { a.x += Math.sign(d) * Math.min(Math.abs(d) - 20, (Math.abs(d) > 200 ? 420 : 260) * dt); a.moving = true; a.face = Math.sign(d); a.walkT += dt * 9; } else a.moving = false;
      if (P.onGround) a.y += (P.y - a.y) * Math.min(1, dt * 10);
      continue;
    }
    if (a.walkTo != null) {
      const d = a.walkTo - a.x;
      if (Math.abs(d) < 3) { a.x = a.walkTo; a.walkTo = null; a.moving = false; if (a.onArrive) { const f = a.onArrive; a.onArrive = null; f(); } }
      else { a.x += Math.sign(d) * Math.min(Math.abs(d), (a.walkSpeed || 120) * dt); a.moving = true; a.face = Math.sign(d); a.walkT += dt * 9; }
      continue;
    }
    if (a.wander && !(dlg && dlgActor() === a) && Math.abs(P.x - a.x) > 90) {
      const [x1, x2, sp] = a.wander;
      a.wdir = a.wdir || 1; a.wpause = (a.wpause || 0) - dt;
      if (a.wpause > 0) { a.moving = false; continue; }
      // turn round rather than stroll through somebody who is standing there
      let blocked = false; const nx = a.x + a.wdir * (sp || 40) * dt;
      for (const b of scene.actors) { if (b === a || !b.look || b.moving || Math.abs(b.y - a.y) > 60 || (b.cond && !b.cond())) continue; const d0 = Math.abs(a.x - b.x), d1 = Math.abs(nx - b.x); if (d1 < 64 && d1 < d0) { blocked = true; break; } }
      if (blocked) { a.wdir = -a.wdir; a.wpause = 0.8 + Math.random() * 1.5; a.moving = false; continue; }
      a.x += a.wdir * (sp || 40) * dt; a.moving = true; a.walkT += dt * 7; a.face = a.wdir;
      if (a.x > x2) { a.x = x2; a.wdir = -1; a.wpause = 1 + Math.random() * 2; }
      if (a.x < x1) { a.x = x1; a.wdir = 1; a.wpause = 1 + Math.random() * 2; }
    } else a.moving = false;
  }
}
function updatePickups() {
  for (const p of scene.pickups || []) {
    if (S.collected[p.key] || (p.cond && !p.cond())) continue;
    const yy = p.y + Math.sin(T * 3 + p.x) * 5;
    if (hitCircle(p.x, yy, p.coin ? 14 : 20)) {
      if (p.need && !p.need()) { if (!p._warn || T - p._warn > 3) { p._warn = T; toast(p.needMsg); } continue; }
      S.collected[p.key] = true;
      if (p.coin) { addCoins(p.coin, p.x, yy); sfx('coin'); }
      if (p.item) give(p.item);
      if (p.secret) { const isl = scene.island; const n = Object.keys(S.collected).filter((k) => k.startsWith('secret_' + isl)).length; toast(`Secret found! ${n} of ${ISLANDS[isl].secrets || '?'} on this island`); sfx('secret'); sparkle(p.x, yy, '#ffd25a', 16); }
      if (p.onGet) p.onGet(p);
      saveGame();
    }
  }
}
function drawCoin(c, t, k = 0) {
  const sx = Math.abs(Math.cos(t * 3 + k));
  ell(c, 0, 0, 11 * sx + 1, 11); fs(c, '#ffd25a', 2);
  if (sx > 0.4) { ell(c, 0, 0, 6 * sx, 6); c.lineWidth = 1.5; c.strokeStyle = '#c98a1a'; c.stroke(); }
}
function drawPickups(c) {
  for (const p of scene.pickups || []) {
    if (S.collected[p.key] || (p.cond && !p.cond())) continue;
    if (p.hidden && Math.abs(P.x - p.x) > 140) continue;
    const yy = p.y + Math.sin(T * 3 + p.x) * 5;
    c.save(); c.translate(p.x, yy);
    if (p.draw) p.draw(c, T);
    else if (p.coin) drawCoin(c, T, p.x);
    else {
      const rg = c.createRadialGradient(0, 0, 0, 0, 0, 36); rg.addColorStop(0, 'rgba(255,240,170,.75)'); rg.addColorStop(1, 'rgba(255,240,170,0)'); c.fillStyle = rg; circ(c, 0, 0, 36); c.fill();
      c.save(); c.scale(0.6, 0.6); c.translate(-32, -32); ITEMS[p.item].icon(c, T); c.restore();
      if (Math.sin(T * 4 + p.x) > 0.9) sparkleDraw(c, 14, -14);
    }
    c.restore();
  }
}
function sparkleDraw(c, x, y) { c.fillStyle = '#fff'; star(c, x, y, 6, 1.5); c.fill(); }

// ---------------- ground & platform drawing ----------------
const GROUND_STYLES = {
  grass: { top: '#6cc26a', body: '#b4835a', speck: '#9a6c48' },
  sand: { top: '#f4dc9c', body: '#e9c77e', speck: '#d6ad62' },
  cobble: { top: '#c9bfa9', body: '#a99f8e', speck: '#8c826f' },
  dock: { top: '#c98a5a', body: '#a0623d', speck: '#7a4527' },
  floor: { top: '#c98a5a', body: '#9c623d', speck: '#7a4527' },
  carpet: { top: '#b0405a', body: '#7a2a3e', speck: '#9a3550' },
  tile: { top: '#e9e2cf', body: '#b8ae98', speck: '#a39a84' },
  moss: { top: '#3fa88a', body: '#2a3d58', speck: '#5ee6d0' },
  cave: { top: '#6e5aa0', body: '#2e2546', speck: '#9b84d8' },
  stone: { top: '#a7a3c4', body: '#6d6a8c', speck: '#8f8bb0' },
  snow: { top: '#ffffff', body: '#a9bfe0', speck: '#8ea7d2' },
  ice: { top: '#e3f8ff', body: '#8fc3e6', speck: '#bfe6ff' },
  metal: { top: '#b7c3d8', body: '#5c6984', speck: '#8392ae' },
  brass: { top: '#e0b04e', body: '#6a4a3a', speck: '#8a6a3a' },
  rockcliff: { top: '#7dc46a', body: '#9a8f86', speck: '#7f746c' },
  train: { top: '#8a4a3a', body: '#3a2a2a', speck: '#5a3a30' },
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
  c.fillStyle = vgrad(c, y, y + 140, ['rgba(0,0,0,0)', 'rgba(0,0,0,.18)']); c.fillRect(x, y + 8, w, Math.min(h, 140)); c.fillStyle = 'rgba(0,0,0,.18)'; if (h > 140) c.fillRect(x, y + 148, w, h - 140);
  c.fillStyle = st.speck;
  for (let i = 0; i < w / 40; i++) { const sx = x + hash(x + i * 13) * w, sy = y + 24 + hash(i * 7 + x) * Math.min(h - 30, 300); circ(c, sx, sy, 2 + hash(i + x) * 4); c.fill(); }
  if (style === 'floor' || style === 'carpet' || style === 'tile' || style === 'train') {
    c.fillStyle = st.top; c.fillRect(x, y, w, 16);
    c.strokeStyle = shade(st.top, -0.3); c.lineWidth = 2;
    for (let xx = x; xx < x + w; xx += style === 'tile' ? 40 : 64) { c.beginPath(); c.moveTo(xx, y); c.lineTo(xx, y + 16); c.stroke(); }
    c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke();
    return;
  }
  if (style === 'cobble') {
    c.fillStyle = st.top; c.fillRect(x, y, w, 16);
    c.strokeStyle = shade('#c9bfa9', -0.3); c.lineWidth = 2;
    for (let xx = x; xx < x + w; xx += 28) { rr(c, xx + 2, y + 2, 24, 12, 4); c.stroke(); }
    c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke();
    return;
  }
  c.fillStyle = st.top;
  c.beginPath(); c.moveTo(x, y + 14);
  for (let xx = x; xx <= x + w; xx += 20) c.quadraticCurveTo(xx + 10, y + 20 + (hash(xx) * 6), xx + 20, y + 14);
  c.lineTo(x + w, y); c.lineTo(x, y); c.closePath(); c.fill();
  c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke();
  if (style === 'grass' || style === 'rockcliff') for (let xx = x + 10; xx < x + w; xx += 60) grassTuft(c, xx + hash(xx) * 30, y + 2, '#4f9e52');
  if (style === 'snow') { c.fillStyle = '#e8f1ff'; for (let xx = x; xx < x + w; xx += 34) { circ(c, xx + 12, y + 4, 9 + hash(xx) * 5); c.fill(); } c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke(); }
}
function drawPlat(c, p) {
  if (p.gone) return;
  if (p.draw) { p.draw(c, p, T); return; }
  const s = p.s || 'wood', y = p.y, w = p.w;
  let x = p.x;
  if (p.crumble && p.ct > 0) x += Math.sin(T * 60) * 2 * (p.ct / p.crumble);
  if (s === 'wood' || s === 'shelf' || s === 'crumble') {
    rr(c, x, y, w, 14, 3); fs(c, s === 'shelf' ? '#b57a4c' : s === 'crumble' ? '#c9a06a' : '#c98a5a');
    c.strokeStyle = INK; c.lineWidth = 1.5; for (let xx = x + 40; xx < x + w; xx += 40) { c.beginPath(); c.moveTo(xx, y); c.lineTo(xx, y + 14); c.stroke(); }
    if (s === 'crumble') { c.beginPath(); c.moveTo(x + w * 0.3, y); c.lineTo(x + w * 0.36, y + 7); c.lineTo(x + w * 0.3, y + 14); c.moveTo(x + w * 0.7, y); c.lineTo(x + w * 0.64, y + 8); c.stroke(); }
    c.fillStyle = INK; circ(c, x + 6, y + 7, 1.6); c.fill(); circ(c, x + w - 6, y + 7, 1.6); c.fill();
    if (s === 'shelf') { for (const bx of [x + 10, x + w - 18]) { c.beginPath(); c.moveTo(bx, y + 14); c.lineTo(bx + 8, y + 30); c.lineTo(bx + 8, y + 14); fs(c, '#8a5a35', 1.5); } }
  } else if (s === 'awning') {
    rr(c, x, y, w, 16, 4); fs(c, '#fff');
    c.save(); rr(c, x, y, w, 16, 4); c.clip(); c.fillStyle = p.col || '#e8524a'; for (let xx = x; xx < x + w; xx += 36) c.fillRect(xx, y, 18, 16); c.restore();
    rr(c, x, y, w, 16, 4); fs(c, null);
    c.fillStyle = p.col || '#e8524a'; for (let xx = x; xx < x + w - 10; xx += 18) { c.beginPath(); c.arc(xx + 9, y + 16, 9, 0, Math.PI); c.fill(); }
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
  } else if (s === 'cloud') {
    c.fillStyle = '#fff'; for (let xx = x + 14; xx < x + w; xx += 26) { circ(c, xx, y + 8, 16); c.fill(); }
    c.strokeStyle = 'rgba(34,28,53,.25)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y + 20); c.lineTo(x + w, y + 20); c.stroke();
  } else if (s === 'mushroom') {
    c.beginPath(); c.moveTo(x, y + 12); c.quadraticCurveTo(x + w / 2, y - 22, x + w, y + 12); c.closePath(); fs(c, p.col || '#ff8fd0');
    c.fillStyle = 'rgba(255,255,255,.6)'; circ(c, x + w * 0.3, y, 4); c.fill(); circ(c, x + w * 0.65, y - 3, 3); c.fill();
  } else if (s === 'spring') {
    const sq = P.plat === p ? 4 : 0;
    rr(c, x, y + sq, w, 10, 4); fs(c, '#e8524a'); c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); for (let i = 0; i < 4; i++) { c.lineTo(x + w / 2 + (i % 2 ? 10 : -10), y + 12 + i * 4); } c.stroke();
  } else if (s === 'train') {
    rr(c, x, y, w, 14, 3); fs(c, '#6a3a2a'); c.fillStyle = '#ffd25a'; c.fillRect(x + 4, y + 5, w - 8, 3);
  }
}
function drawLadder(c, l, style) {
  if (l.cond && !l.cond()) return;
  style = l.style || style;
  if (style === 'vine' || style === 'rope') {
    c.lineWidth = 4; c.strokeStyle = style === 'rope' ? '#c9a26a' : '#3fa88a';
    for (const k of [-10, 10]) { c.beginPath(); c.moveTo(l.x + k, l.top - 10); for (let y = l.top; y < l.bot; y += 20) c.lineTo(l.x + k + Math.sin(y * 0.1) * 2, y); c.stroke(); }
    for (let y = l.top + 8; y < l.bot; y += 24) { rr(c, l.x - 12, y, 24, 5, 2); fs(c, '#a0623d', 1.5); }
  } else {
    const col = style === 'metal' ? '#b7c3d8' : '#c98a5a';
    for (const k of [-12, 12]) { c.lineWidth = 6; c.strokeStyle = INK; c.beginPath(); c.moveTo(l.x + k, l.top - 8); c.lineTo(l.x + k, l.bot); c.stroke(); c.lineWidth = 3.5; c.strokeStyle = col; c.stroke(); }
    for (let y = l.top + 6; y < l.bot; y += 22) { c.lineWidth = 5; c.strokeStyle = INK; c.beginPath(); c.moveTo(l.x - 12, y); c.lineTo(l.x + 12, y); c.stroke(); c.lineWidth = 3; c.strokeStyle = col; c.stroke(); }
  }
}
function drawCrate(c, cr) {
  if (cr.draw) { cr.draw(c, cr); return; }
  const x = cr.x - cr.w / 2, y = cr.y - cr.h;
  rr(c, x, y, cr.w, cr.h, 4); fs(c, cr.col || '#c68b52');
  c.strokeStyle = INK; c.lineWidth = 2.5; rr(c, x + 6, y + 6, cr.w - 12, cr.h - 12, 2); c.stroke();
  c.beginPath(); c.moveTo(x + 6, y + 6); c.lineTo(x + cr.w - 6, y + cr.h - 6); c.stroke();
  if (cr.label) { c.font = '800 12px Nunito, sans-serif'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText(cr.label, cr.x, y + cr.h / 2 + 4); }
}
