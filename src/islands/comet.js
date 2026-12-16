// ============================================================
// THE COMET LINE — a whodunit aboard a luxury sky-train.
// Fogmoor Junction → the Twilight Tunnel → (stuck!) → Lanternfall.
// Six suspects, one stolen engine heart, and a deputy: you.
// ============================================================
ISLANDS.comet = {
  name: 'The Comet Line', tag: 'Six passengers deny stealing a star. One of them just paid to mail it.', order: 4,
  get start() { return !F('comet_departed') ? 'comet_platform' : F('comet_restarted') ? 'comet_lanternfall' : F('comet_claw_done') ? 'comet_cab' : F('comet_caught') ? 'comet_claw' : 'comet_lounge'; },
  get spawn() { return !F('comet_departed') ? { x: 330, y: 460 } : F('comet_restarted') ? { x: 1250, y: 460 } : F('comet_claw_done') ? { x: 690, y: 460 } : F('comet_caught') ? { x: 260, y: 460 } : { x: 1250, y: 460 }; },
  map: { x: 700, y: 140, lx: 44 }, stampColor: '#9b7bff', secrets: 9, music: 'comet',
  intro: 'The Comet Line sky-train runs on a single glowing stone called the Comet Heart. Tonight it leaves Fogmoor Junction for Lanternfall, right on time, as always. But a dark cloud-ship has been seen drifting in the fog...',
  goal: () => cometGoal(),
  objective: () => {
    if (!F('comet_departed')) return 'Catch the evening express at Fogmoor.';
    if (F('comet_restarted')) return F('comet_done') ? 'Case closed. Explore Lanternfall.' : 'Report back to Bellweather at Lanternfall.';
    if (F('comet_caught')) return F('comet_claw_done') ? 'Restore power before the viaduct.' : 'Free the engine from the claw.';
    if (F('comet_accused')) return 'Intercept the thief by mail or on the roof.';
    if (!F('comet_saw_cradle')) return 'Investigate the blackout in the engine cab.';
    if (F('comet_board_go') && !F('comet_morse_done')) return F('comet_boarders_done') ? 'Read the pirates’ signal.' : 'Save the dining car.';
    if (cometPostActive()) return cometPostGoal();
    return cometReady() ? 'Make your case in the lounge.' : 'Prove who took the Heart (' + cometProofCount() + '/3 proofs).';
  },
  encore: () => cometDispatchPuzzle(),
  quests: () => cometQuests(),
  bonus: () => cometBonus(),
  rewardCoins: 150, rewardOutfit: 'comet_detective',
  mapArt(c, t) { cometMapArt(c, t); },
  cardArt(c, t, w, h) { cometCardArt(c, t, w, h); },
  stamp(c, t) { cometStampArt(c, t); },
  comicIntro: () => cometComicIntro(),
  comicOutro: () => cometComicOutro(),
};

// A jaunty, swinging, slightly sneaky tune: brushed drums and a walking bass.
SONGS.comet = { bpm: 126, root: 330, wave: 'triangle', swing: 0.3, pad: 'sine',
  mel: [7, null, 10, 7, 5, null, 3, 5, 7, null, null, 3, 0, null, null, null, 12, null, 10, 12, 15, null, 12, 10, 8, null, 7, 5, 7, null, null, null],
  bass: [0, 3, 5, 7, 5, 8, 10, 8, 0, 3, 5, 6, 7, 6, 5, 2],
  chords: [[0, 3, 7, 10], [5, 8, 12, 15], [0, 3, 7, 10], [7, 11, 14, 17]],
  drums: 'k.hhs.hhk.hhs.hk' };
SONGS.comet_chase = { bpm: 160, root: 294, wave: 'square', swing: 0.12, pad: 'triangle',
  mel: [0, 3, 7, 3, 10, 7, 3, 7, 12, null, 10, 7, 8, 7, 5, 3, 0, 3, 7, 3, 10, 7, 12, 15, 14, null, 12, null, 11, null, 7, null],
  bass: [0, 0, 7, 0, 5, 5, 7, 5, 0, 0, 7, 0, 7, 7, 11, 7],
  chords: [[0, 3, 7], [5, 8, 12], [0, 3, 7], [7, 11, 14]],
  drums: 'k.hsk.hsk.hsk.ss' };
SONGS.comet_end = { bpm: 112, root: 392, wave: 'triangle', swing: 0.22, pad: 'triangle',
  mel: [0, null, 4, 7, 9, null, 7, 4, 5, null, 9, null, 7, null, null, null, 4, null, 7, 12, 11, null, 9, 7, 9, null, 7, 4, 0, null, null, null],
  bass: [0, 4, 7, 4, 5, 9, 12, 9, 0, 4, 7, 4, 7, 11, 14, 11],
  chords: [[0, 4, 7], [5, 9, 12], [0, 4, 7], [7, 11, 14]], drums: 'k.h.s.h.k.hks.h.' };

OUTFITS.comet_detective = { name: 'Sky Detective', price: 0, look: { hat: 'cap', hatColor: '#6a4a3a', shirt: '#c9a26a', pattern: 'plaid', extra: 'cape', extraColor: '#6a4a3a', pants: '#3a3350', shoes: '#3b2f4a', scarf: '#9b7bff', glasses: 'monocle' } };

// ---------- the cast ----------
const COMET_LOOK = {
  conductor: { skin: '#f2c9a0', hair: 'bald', hairColor: '#cfd2dc', hat: 'cap', hatColor: '#2f2a6a', shirt: '#2f2a6a', pattern: 'plain', extra: 'vest', extraColor: '#c9a24a', pants: '#221c35', shoes: '#221c35', mustache: '#eeeef4', body: 'round', eyes: 'round' },
  mags: { skin: '#a86e48', hair: 'bun', hairColor: '#2a1a14', hat: 'goggles', hatColor: '#c98a3a', shirt: '#e8524a', pattern: 'plain', extra: 'overalls', extraColor: '#3a5a8a', pants: '#3a5a8a', shoes: '#3b2f4a', freckles: true, body: 'tall', scarf: '#ffd25a' },
  ozzie: { skin: '#f8dcc0', hair: 'tuft', hairColor: '#e8824a', hat: 'cap', hatColor: '#b0405a', shirt: '#b0405a', pattern: 'plain', extra: 'bowtie', extraColor: '#ffd25a', pants: '#3a3350', freckles: true, body: 'small', eyes: 'wide' },
  chef: { skin: '#e7b48e', hair: 'curly', hairColor: '#6a3a22', hat: 'chef', shirt: '#ffffff', pattern: 'plain', extra: 'apron', extraColor: '#62c6c9', pants: '#3a3350', mustache: '#6a3a22', body: 'round', eyes: 'happy' },
  gus: { skin: '#c98d62', hair: 'long', hairColor: '#eeeef4', hat: 'beanie', hatColor: '#5a4a3a', shirt: '#6a7a4a', pattern: 'plaid', pants: '#4a3a2a', beard: '#eeeef4', glasses: 'round', eyes: 'sleepy', body: 'small' },
  pip: { skin: '#7a4e32', hair: 'curly', hairColor: '#2a1a14', hat: 'cap', hatColor: '#9b7bff', shirt: '#ffd25a', pattern: 'star', pants: '#4a7bd8', glasses: 'round', eyes: 'wide', body: 'small', extra: 'backpack', extraColor: '#9b7bff' },
  hester: { skin: '#f2c9a0', hair: 'bun', hairColor: '#cfd2dc', hat: 'none', shirt: '#62c6c9', pattern: 'dots', extra: 'necklace', extraColor: '#9b7bff', glasses: 'round', eyes: 'sleepy', lips: true, pants: '#3a3350' },
  constable: { skin: '#5a3a26', hair: 'tuft', hairColor: '#2a1a14', hat: 'helmet', hatColor: '#2f3f7a', shirt: '#2f3f7a', pattern: 'plain', extra: 'tie', extraColor: '#ffd25a', pants: '#221c35', mustache: '#2a1a14', body: 'tall' },
  // suspects
  duchess: { skin: '#f8dcc0', hair: 'wavy', hairColor: '#d8c8f0', hat: 'crown', hatColor: '#62c6c9', shirt: '#b0405a', pattern: 'dots', extra: 'necklace', extraColor: '#a9dcf2', pants: '#7a2a3e', shoes: '#7a2a3e', lips: true, body: 'round', eyes: 'sleepy' },
  prof: { skin: '#c98d62', hair: 'spiky', hairColor: '#f3f3f8', hat: 'goggles', hatColor: '#c9a24a', shirt: '#62c6c9', extra: 'labcoat', glasses: 'round', pants: '#3a3350', body: 'tall', eyes: 'wide' },
  gloam: { skin: '#e9e2cf', hair: 'long', hairColor: '#1c1626', hat: 'none', shirt: '#3a3350', pattern: 'stripe', extra: 'cape', extraColor: '#1c1626', pants: '#1c1626', shoes: '#1c1626', scarf: '#5a4a7a', eyes: 'sleepy', body: 'tall' },
  rook: { skin: '#e7b48e', hair: 'spiky', hairColor: '#e8824a', hat: 'helmet', hatColor: '#8a5a35', shirt: '#4a7bd8', pattern: 'stripe', extra: 'vest', extraColor: '#7a5238', beard: '#e8824a', scarf: '#fff3d6', pants: '#5a4a3a', body: 'round' },
  vesper: { skin: '#5a3a26', hair: 'ponytail', hairColor: '#9b7bff', hat: 'tophat', hatColor: '#4a3a8a', shirt: '#221c35', pattern: 'star', extra: 'cape', extraColor: '#9b7bff', pants: '#221c35', lips: true, eyes: 'happy' },
  wick: { skin: '#f2c9a0', hair: 'tuft', hairColor: '#c98a3a', hat: 'tophat', hatColor: '#c98a3a', shirt: '#ffd25a', pattern: 'plaid', extra: 'tie', extraColor: '#e8524a', mustache: '#a0623d', pants: '#7a5238', shoes: '#ff8fb8', body: 'round', eyes: 'happy' },
};
const COMET_NAMES = { duchess: 'Duchess Marigold', prof: 'Professor Quibble', gloam: 'Silas Gloam', rook: 'Captain Rook', vesper: 'The Amazing Vesper', wick: 'Mr. Wickery' };

// ---------- train state: speed, sway, emergency lights ----------
const cometTrain = { spd: 0, scroll: 0, override: null, bob: 0, clack: 0, dark: 0, darkTarget: 0, lightsRed: null };
function cometTargetSpeed() {
  if (cometTrain.override != null) return cometTrain.override;
  if (F('comet_trial')) return 1.5;       // the post-game Roof Run
  if (!F('comet_departed')) return 0;
  if (F('comet_restarted')) return F('comet_arrived') ? 0 : 0.55;  // gliding into Lanternfall, then parked there
  if (F('comet_accused')) return 1.7;     // a runaway train!
  return 0;                               // stalled, hanging in the clouds
}
function cometEmergency() { return cometTrain.lightsRed != null ? cometTrain.lightsRed : (F('comet_theft') && !F('comet_restarted')); }
// After the story the train stays parked at Lanternfall and can be walked again, so nothing left on board (a secret,
// the pirate satchel) is ever lost. Everybody has got off: the people in the cars are hidden (see the end of this file).
const cometArrived = () => F('comet_arrived');
// send the player to the scene the story needs, as soon as nothing else is on screen (a save can be loaded into a scene
// that the story has since moved on from)
let cometSending = false;
function cometSend(id, spawn, still) {
  if (cometSending) return; cometSending = true;
  (function go() {
    if (mode !== 'play' || !scene || scene.island !== 'comet' || scene.id === id || (still && !still())) { cometSending = false; return; }
    if (fade.dir || dlg || cutActive() || modalOpen()) { storyLater(0.1, go); return; }
    cometSending = false; goScene(id, spawn);
  })();
}
function cometTick(dt) {
  const tg = cometTargetSpeed();
  cometTrain.spd += (tg - cometTrain.spd) * Math.min(1, dt * 0.9);
  cometTrain.scroll += (cometTrain.spd * 640 + 12) * dt;
  cometTrain.dark += ((cometTrain.darkTarget || 0) - cometTrain.dark) * Math.min(1, dt * 3);
  if (cometTrain.spd > 0.2) {
    cometTrain.clack -= dt * (0.6 + cometTrain.spd);
    if (cometTrain.clack <= 0) { cometTrain.clack = 0.7; if (scene && scene.inside) sfx('chug'); }
  }
}
function cometBob(on) {
  if (on) {
    const s = cometTrain.spd;
    const b = s > 0.08 ? Math.sin(T * 12) * 1.2 * Math.min(1, s) + (cometTrain.clack > 0.62 ? 1.6 : 0) : Math.sin(T * 1.1) * 1.8 + Math.sin(T * 2.7) * 0.6;
    cometTrain.bob = b; cam.y += b;
  } else { cam.y -= cometTrain.bob; cometTrain.bob = 0; }
}
const cmod = (a, m) => ((a % m) + m) % m;

// every Comet Line scene goes through here: sway, ticking, overlays
function cometScene(def) {
  const bg = def.bg, fx = def.fx, up = def.update, upP = def.updatePaused;
  def.island = 'comet';
  def.bg = function (c, sc) { cometBob(true); (bg || cometSkyBg).call(this, c, sc || this); };
  def.fx = function (c) { if (fx) fx.call(this, c); cometOverlay(c, this); cometBob(false); };
  def.update = function (dt) { cometTick(dt); cometV3Update(dt, this, true); if (up) up.call(this, dt); };
  def.updatePaused = function (dt) { cometTick(dt); cometV3Update(dt, this, false); if (upP) upP.call(this, dt); };
  SCENES[def.id] = def;
  return def;
}
function cometOverlay(c, sc) {
  if (sc.inside && cometEmergency()) {
    const fl = 0.11 + (hash(Math.floor(T * 6)) > 0.93 ? 0.05 : 0);
    c.fillStyle = `rgba(80,10,60,${fl})`; c.fillRect(0, 0, W, H);
  }
  if (cometTrain.dark > 0) { c.fillStyle = `rgba(6,4,16,${cometTrain.dark})`; c.fillRect(0, 0, W, H); }
}

// ============================================================
// ART KIT — caches, glow sprites, the sky, clouds and floating islets
// ============================================================
const COMET_C = { sid: null, map: new Map(), spr: new Map(), glow: new Map() };
// Static WORLD-space art, cached in 1024px-wide chunks; only chunks near the camera are built and drawn.
function cometCache(c, key, x, y, w, h, draw) {
  const sid = scene ? scene.id : '';
  if (COMET_C.sid !== sid) { COMET_C.map.clear(); COMET_C.sid = sid; }
  const res = Math.min(2, scaleK || 1), CW = 1024, vx0 = cam.x - 80, vx1 = cam.x + W + 80;
  for (let cx = x; cx < x + w; cx += CW) {
    const cw = Math.min(CW, x + w - cx);
    if (cx + cw < vx0 || cx > vx1) continue;
    const k = key + '@' + cx; let e = COMET_C.map.get(k);
    if (!e || e.res !== res) {
      const cv = document.createElement('canvas'); cv.width = Math.ceil((cw + 1) * res); cv.height = Math.ceil(h * res);
      const cc = cv.getContext('2d'); cc.setTransform(res, 0, 0, res, -cx * res, -y * res); cc.lineJoin = 'round'; cc.lineCap = 'round';
      try { draw(cc); } catch (err) { console.error(err); }
      e = { cv, res }; COMET_C.map.set(k, e);
    }
    c.drawImage(e.cv, cx, y, e.cv.width / e.res, e.cv.height / e.res);
  }
}
// A persistent sprite drawn once in local coords (0..w, 0..h).
function cometSprite(key, w, h, draw, res = 2) {
  let cv = COMET_C.spr.get(key);
  if (!cv) {
    cv = document.createElement('canvas'); cv.width = Math.ceil(w * res); cv.height = Math.ceil(h * res);
    const cc = cv.getContext('2d'); cc.scale(res, res); cc.lineJoin = 'round'; cc.lineCap = 'round';
    try { draw(cc); } catch (err) { console.error(err); }
    COMET_C.spr.set(key, cv);
  }
  return cv;
}
// soft round light: rgb like '255,220,150'
function cometGlow(c, x, y, r, rgb, a = 1, add) {
  let cv = COMET_C.glow.get(rgb);
  if (!cv) {
    cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d');
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, `rgba(${rgb},1)`); gr.addColorStop(0.25, `rgba(${rgb},.55)`); gr.addColorStop(0.6, `rgba(${rgb},.16)`); gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128); COMET_C.glow.set(rgb, cv);
  }
  const ga = c.globalAlpha, op = c.globalCompositeOperation; c.globalAlpha = ga * a; if (add) c.globalCompositeOperation = 'lighter';
  c.drawImage(cv, x - r, y - r, r * 2, r * 2); c.globalAlpha = ga; c.globalCompositeOperation = op;
}
// a cone of light from (x,y) spreading down to width w at y+h
function cometBeam(c, x, y, w0, w, h, rgb, a) {
  const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  c.fillStyle = g; c.beginPath(); c.moveTo(x - w0 / 2, y); c.lineTo(x + w0 / 2, y); c.lineTo(x + w / 2, y + h); c.lineTo(x - w / 2, y + h); c.closePath(); c.fill();
}

// ---------- the sky outside: moonlit night, a comet, islets and a rushing sea of clouds ----------
const COMET_SKIES = {
  dusk: { g: ['#090620', '#17124a', '#2f2472', '#5c4596', '#a774b0', '#f1b2a6'], neb: ['120,90,255', '255,120,190'], haze: '#9d86c4' },
  fog: { g: ['#0a0a22', '#1a1a4a', '#33336e', '#5a5a92', '#9a92bc', '#d8c8dc'], neb: ['110,140,255', '200,150,255'], haze: '#a8a2c8' },
  lantern: { g: ['#0c0722', '#24134c', '#4a2670', '#8a4a8a', '#d9799a', '#ffc08a'], neb: ['255,150,90', '255,110,170'], haze: '#c08aa8' },
};
// The whole sky is drawn into a reduced-resolution buffer (soft, like a distant painted backdrop) and blitted once.
function cometSkyBg(c, sc) {
  sc = sc || scene;
  const r = 0.72, w = Math.round(W * r), h = Math.round(H * r);
  const cv = COMET_C.bgcv || (COMET_C.bgcv = document.createElement('canvas'));
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  const g = cv.getContext('2d');
  // interiors only show the sky through their windows: render and blit just those openings
  let vis = null;
  if (sc.skyRects) {
    vis = [];
    for (const [x, y, rw, rh] of sc.skyRects) { const x0 = Math.max(0, x - cam.x - 8), y0 = Math.max(0, y - cam.y - 8), x1 = Math.min(W, x - cam.x + rw + 8), y1 = Math.min(H, y - cam.y + rh + 8); if (x1 > x0 && y1 > y0) vis.push([x0, y0, x1 - x0, y1 - y0]); }
    c.fillStyle = '#120c24'; c.fillRect(0, 0, W, H);
    if (!vis.length) return;
  }
  // re-render at most ~30 times a second while the camera and the train are still
  const L = COMET_C.skyLast || (COMET_C.skyLast = {}), cy = cam.y - cometTrain.bob;
  const still = L.id === sc.id && Math.abs(L.x - cam.x) < 0.5 && Math.abs(L.y - cy) < 0.5 && (cometTrain.spd < 0.3 || sc.parked) && T - L.t < 1 / 30 && T >= L.t && L.n === (vis ? vis.length : -1) && L.v === (vis ? vis.map((q) => q.join()).join() : '');
  if (!still) {
    Object.assign(L, { id: sc.id, x: cam.x, y: cy, t: T, n: vis ? vis.length : -1, v: vis ? vis.map((q) => q.join()).join() : '' });
    g.setTransform(r, 0, 0, r, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    if (vis) { g.save(); g.beginPath(); for (const [x, y, rw, rh] of vis) g.rect(x, y, rw, rh); g.clip(); cometSkyDraw(g, sc); g.restore(); }
    else cometSkyDraw(g, sc);
  }
  if (vis) for (const [x, y, rw, rh] of vis) c.drawImage(cv, x * r, y * r, rw * r, rh * r, x, y, rw, rh);
  else c.drawImage(cv, 0, 0, W, H);
}
function cometSkyDraw(c, sc) {
  const kind = sc.sky || 'dusk', K = COMET_SKIES[kind];
  const lift = (cam.y - ((sc.h || H) - H)) * 0.25;
  const scr = sc.parked ? 0 : cometTrain.scroll, cx = cam.x;
  c.drawImage(cometSkySprite(kind), 0, 0, W, H);
  // twinkling stars
  for (let i = 0; i < 110; i++) {
    const x = cmod(hash(i * 3.7) * 1600 - cx * 0.02 - scr * 0.004, 1600) - 320, y = hash(i * 9.1) * 250 - lift * 0.1;
    if (x < -10 || x > W + 10) continue;
    const tw = 0.35 + 0.65 * Math.abs(Math.sin(T * (0.8 + hash(i) * 1.6) + i));
    c.fillStyle = `rgba(255,248,226,${tw * 0.9})`;
    if (i % 9 === 0) { const r = 4 + hash(i * 5) * 3; c.fillRect(x - r, y - 0.6, r * 2, 1.2); c.fillRect(x - 0.6, y - r, 1.2, r * 2); circ(c, x, y, 1.7); c.fill(); cometGlow(c, x, y, 9, '255,240,220', tw * 0.5); }
    else { const s = 1 + hash(i * 2) * 1.5; c.fillRect(x - s / 2, y - s / 2, s, s); }
  }
  // the moon
  const mx = (kind === 'lantern' ? 820 : 790) - cx * 0.015, my = 84 - lift * 0.15;
  const ms = sc.moonS || 1; c.drawImage(cometMoonSprite(), mx - 130 * ms, my - 130 * ms + (ms - 1) * 40, 260 * ms, 260 * ms);
  // thin moonlit wisps drifting across the moon
  for (let i = 0; i < 3; i++) { const wx = cmod(T * (5 + i * 2) + i * 330 - cx * 0.03, 1300) - 170, wy = 70 + i * 34 - lift * 0.15; c.drawImage(cometWispSprite(i), wx, wy, 260, 40); }
  // a real comet streaking overhead (the train's namesake)
  const kx = 250 - cx * 0.03, ky = 70 - lift * 0.15;
  c.drawImage(cometTailSprite(), kx - 280, ky - 80, 300, 110);
  cometGlow(c, kx, ky, 26, '210,240,255', 0.9); circ(c, kx, ky, 4.5); c.fillStyle = '#fff'; c.fill();
  const hz = 290 - lift;
  // floating islets with tiny lit windows (far, then a little nearer)
  for (let i = 0; i < 6; i++) {
    const x = cmod(i * 380 - cx * 0.05 - scr * 0.04, 2280) - 300, y = hz - 64 - (i % 3) * 26 + Math.sin(T * 0.5 + i) * 3, s = 0.42 + (i % 2) * 0.16;
    if (x > W + 60 || x < -200) continue;
    c.drawImage(cometIsletSprite(i % 4, kind, 0.55), x - 150 * s, y - 90 * s, 300 * s, 240 * s);
  }
  for (let i = 0; i < 3; i++) {
    const x = cmod(i * 700 + 260 - cx * 0.1 - scr * 0.09, 2100) - 300, y = hz - 30 - (i % 2) * 40 + Math.sin(T * 0.4 + i * 2) * 4, s = 0.7;
    if (x > W + 120 || x < -260) continue;
    c.drawImage(cometIsletSprite((i + 2) % 4, kind, 0.3), x - 150 * s, y - 90 * s, 300 * s, 240 * s);
  }
  // cloud banks: far, mid, near (they rush past when the train runs)
  cometCloudLayer(c, 'far', hz + 6, 0.12, scr, cx, kind);
  if (sc.skyMid) sc.skyMid(c, hz, scr, cx);
  cometMist(c, hz + 30, 0.35);
  cometCloudLayer(c, 'mid', hz + 52, 0.38, scr, cx, kind);
  cometMist(c, hz + 84, 0.25);
  cometCloudLayer(c, 'near', hz + 112, 0.9, scr, cx, kind);
  if (sc.skyFront) sc.skyFront(c);
  // speed streaks when moving fast
  if (cometTrain.spd > 0.3 && !sc.parked) {
    c.strokeStyle = `rgba(255,255,255,${Math.min(0.5, (cometTrain.spd - 0.3) * 0.5)})`; c.lineWidth = 2;
    for (let i = 0; i < 18; i++) { const y = hash(i * 5.3) * H, x = cmod(-scr * (1.4 + hash(i)) + i * 211, W + 300) - 150; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 90 + hash(i) * 120, y); c.stroke(); }
  }
}
function cometSkySprite(kind) {
  const K = COMET_SKIES[kind] || COMET_SKIES.dusk;
  return cometSprite('sky-' + kind, 480, 270, (g) => {
    g.scale(0.5, 0.5);
    g.fillStyle = vgrad(g, 0, 540, K.g); g.fillRect(0, 0, 960, 540);
    // nebula glows
    for (let i = 0; i < 5; i++) { const gr = g.createRadialGradient(120 + i * 190, 60 + hash(i * 4) * 120, 0, 120 + i * 190, 60 + hash(i * 4) * 120, 170); gr.addColorStop(0, `rgba(${K.neb[i % 2]},.13)`); gr.addColorStop(1, `rgba(${K.neb[i % 2]},0)`); g.fillStyle = gr; g.fillRect(0, 0, 960, 540); }
    // the milky way: a soft diagonal band of dust and tiny stars
    g.save(); g.translate(480, 150); g.rotate(-0.22);
    for (const [lw, a] of [[150, 0.05], [90, 0.06], [40, 0.07]]) { g.strokeStyle = `rgba(230,215,255,${a})`; g.lineWidth = lw; g.beginPath(); g.moveTo(-620, 10); g.bezierCurveTo(-200, -30, 200, 40, 620, -10); g.stroke(); }
    g.strokeStyle = 'rgba(12,6,34,.16)'; g.lineWidth = 9; g.beginPath(); g.moveTo(-600, 16); g.bezierCurveTo(-200, -18, 120, 44, 600, 0); g.stroke();
    for (let i = 0; i < 520; i++) { const x = (hash(i * 1.37) - 0.5) * 1240, yy = (hash(i * 2.71) + hash(i * 5.3) + hash(i * 7.9) - 1.5) * 70; g.fillStyle = `rgba(255,248,240,${0.2 + hash(i * 9.1) * 0.5})`; g.fillRect(x, yy + Math.sin(x * 0.004) * 16, 1.2, 1.2); }
    g.restore();
    // a warm glow along the horizon
    const hg = g.createLinearGradient(0, 240, 0, 360); hg.addColorStop(0, 'rgba(255,190,170,0)'); hg.addColorStop(1, 'rgba(255,200,170,.25)'); g.fillStyle = hg; g.fillRect(0, 240, 960, 300);
  });
}
function cometTailSprite() {
  return cometSprite('comet-tail', 300, 110, (g) => {
    const t1 = g.createLinearGradient(280, 80, 20, 10); t1.addColorStop(0, 'rgba(200,236,255,.9)'); t1.addColorStop(1, 'rgba(150,140,255,0)');
    g.fillStyle = t1; g.beginPath(); g.moveTo(280, 74); g.quadraticCurveTo(160, 30, 10, 14); g.quadraticCurveTo(160, 60, 280, 86); g.fill();
    const t2 = g.createLinearGradient(280, 80, 60, 60); t2.addColorStop(0, 'rgba(255,220,240,.55)'); t2.addColorStop(1, 'rgba(255,170,220,0)');
    g.fillStyle = t2; g.beginPath(); g.moveTo(280, 78); g.quadraticCurveTo(170, 70, 40, 104); g.quadraticCurveTo(170, 56, 280, 84); g.fill();
    for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + hash(i) * 0.6})`; const t = hash(i * 3); g.fillRect(280 - t * 250, 80 - t * 60 + (hash(i * 7) - 0.5) * 18 * t, 1.6, 1.6); }
  });
}
function cometMist(c, y, a) {
  const g = c.createLinearGradient(0, y - 26, 0, y + 26); g.addColorStop(0, 'rgba(255,236,246,0)'); g.addColorStop(0.5, `rgba(255,236,246,${a})`); g.addColorStop(1, 'rgba(255,236,246,0)');
  c.fillStyle = g; c.fillRect(0, y - 26, W, 52);
}
function cometMoonSprite() {
  return cometSprite('moon', 260, 260, (g) => {
    const h = g.createRadialGradient(130, 130, 20, 130, 130, 130); h.addColorStop(0, 'rgba(255,240,215,.55)'); h.addColorStop(0.35, 'rgba(255,230,215,.18)'); h.addColorStop(1, 'rgba(255,230,215,0)');
    g.fillStyle = h; g.fillRect(0, 0, 260, 260);
    g.strokeStyle = 'rgba(255,240,220,.05)'; g.lineWidth = 6; circ(g, 130, 130, 64); g.stroke(); g.lineWidth = 10; circ(g, 130, 130, 88); g.stroke();
    const m = g.createRadialGradient(118, 116, 4, 130, 130, 40); m.addColorStop(0, '#fffbea'); m.addColorStop(0.7, '#fbeacc'); m.addColorStop(1, '#e8cfae');
    g.fillStyle = m; circ(g, 130, 130, 38); g.fill();
    for (const [x, y, r] of [[118, 120, 8], [140, 140, 6], [144, 116, 4], [124, 146, 3.5], [108, 136, 3], [150, 128, 2.5]]) { g.fillStyle = 'rgba(190,160,150,.35)'; circ(g, x, y, r); g.fill(); g.fillStyle = 'rgba(255,255,245,.35)'; circ(g, x + r * 0.25, y + r * 0.3, r * 0.7); g.fill(); }
    g.fillStyle = 'rgba(120,90,140,.16)'; g.beginPath(); g.arc(130, 130, 38, Math.PI * 0.55, Math.PI * 1.45); g.quadraticCurveTo(112, 130, 130 + Math.cos(Math.PI * 0.55) * 38, 130 + Math.sin(Math.PI * 0.55) * 38); g.fill();
  });
}
function cometWispSprite(i) {
  return cometSprite('wisp' + i, 260, 40, (g) => {
    for (let k = 0; k < 7; k++) { const x = 40 + k * 30 + hash(i * 7 + k) * 20, r = 22 + hash(k + i) * 16; g.save(); g.translate(x, 22); g.scale(2.2, 0.35); const gr = g.createRadialGradient(0, -4, 0, 0, 0, r); gr.addColorStop(0, 'rgba(255,240,250,.22)'); gr.addColorStop(1, 'rgba(200,170,230,0)'); g.fillStyle = gr; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); }
  }, 1);
}
const COMET_CLOUDS = {
  far: { n: 13, s: 0.75, sh: '#7a66a6', bo: '#9480bc', li: '#ad98cc', rim: 'rgba(255,236,250,.5)', seed: 11 },
  mid: { n: 10, s: 1.0, sh: '#a07cb4', bo: '#bd9aca', li: '#d9b9da', rim: 'rgba(255,244,250,.8)', seed: 23 },
  near: { n: 8, s: 1.45, sh: '#bd8cbe', bo: '#e4bad6', li: '#f8dcea', rim: '#ffffff', seed: 37 },
};
function cometCloudStrip(kind, sky) {
  const P0 = COMET_CLOUDS[kind], tint = sky === 'fog' ? -0.08 : sky === 'lantern' ? 0.04 : 0;
  const P = tint ? { ...P0, sh: shade(P0.sh, tint), bo: shade(P0.bo, tint), li: shade(P0.li, tint) } : P0;
  return cometSprite('cl-' + kind + sky, 1536, 300, (g) => {
    const SW = 1536, base = 130;
    g.fillStyle = P.bo; g.fillRect(0, base + 6, SW, 300 - base);
    for (let i = 0; i < P.n; i++) for (const off of [-SW, 0, SW]) {
      const x = (i + hash(i + P.seed) * 0.6) * SW / P.n + off, s = P.s * (0.7 + hash(i * 3 + P.seed) * 0.6);
      if (x < -320 || x > SW + 320) continue;
      cometPuff(g, x, base + 14, s, P, i * 7 + P.seed);
    }
    // little stray cloudlets above the bank
    for (let i = 0; i < 6; i++) for (const off of [-SW, 0, SW]) { const x = hash(i * 5 + P.seed) * SW + off, y = base - 60 - hash(i * 9 + P.seed) * 50, s = P.s * 0.35; if (x < -100 || x > SW + 100) continue; cometPuff(g, x, y, s, P, i * 13 + P.seed + 3, false); }
    const sg = g.createLinearGradient(0, base + 10, 0, 300); sg.addColorStop(0, 'rgba(60,30,100,0)'); sg.addColorStop(1, 'rgba(60,30,100,.22)'); g.fillStyle = sg; g.fillRect(0, base + 10, SW, 300 - base);
  }, kind === 'near' ? 1.5 : 1.2);
}
function cometPuff(g, x, y, s, P, seed, base = true) {
  const n = 5 + Math.floor(hash(seed) * 3), bl = [];
  for (let k = 0; k < n; k++) { const t = k / (n - 1); bl.push([x + (t - 0.5) * 230 * s, y - Math.sin(t * Math.PI) * 46 * s * (0.7 + hash(seed + k) * 0.6), (24 + Math.sin(t * Math.PI) * 26 + hash(seed * 2 + k) * 12) * s]); }
  g.fillStyle = P.sh; for (const [bx, by, r] of bl) { circ(g, bx - 3 * s, by + 7 * s, r); g.fill(); }
  g.fillStyle = P.bo; for (const [bx, by, r] of bl) { circ(g, bx, by, r); g.fill(); }
  g.fillStyle = P.li; for (const [bx, by, r] of bl) { circ(g, bx + r * 0.16, by - r * 0.2, r * 0.74); g.fill(); }
  g.strokeStyle = P.rim; g.lineWidth = 2.4 * s; for (const [bx, by, r] of bl) { g.beginPath(); g.arc(bx, by, r - 1.2, -Math.PI * 0.82, -Math.PI * 0.12); g.stroke(); }
  if (base) { g.fillStyle = P.bo; g.fillRect(x - 118 * s, y - 4, 236 * s, 12); }
}
function cometCloudLayer(c, kind, y, par, scr, cx, sky) {
  const spr = cometCloudStrip(kind, sky || 'dusk'), off = cmod(scr * par + cx * par * 0.5, 1536);
  for (let x = -off; x < W; x += 1536) c.drawImage(spr, x, y - 130, 1536, 300);
  const P = COMET_CLOUDS[kind]; c.fillStyle = sky === 'fog' ? shade(P.bo, -0.08) : sky === 'lantern' ? shade(P.bo, 0.04) : P.bo; c.fillRect(0, y + 169, W, H);
}
// floating rock islets: a sprite per variant, hazed for distance
function cometIsletSprite(v, sky, hz) {
  const haze = (COMET_SKIES[sky] || COMET_SKIES.dusk).haze;
  return cometSprite(`isl${v}${sky}${hz}`, 300, 240, (g) => {
    g.translate(150, 92);
    const wide = 90 + v * 12, tip = 110 + hash(v) * 40;
    // rocky underside with strata
    g.beginPath(); g.moveTo(-wide, 0);
    for (let i = 0; i <= 10; i++) { const t = i / 10, x = -wide + t * wide * 2; g.lineTo(x, Math.sin(t * Math.PI) * tip * (0.55 + hash(v * 9 + i) * 0.45) + (i % 2) * 8); }
    g.lineTo(wide, 0); g.closePath(); fs(g, '#5d4b84', 3, INK);
    g.save(); g.clip();
    g.strokeStyle = 'rgba(30,18,60,.35)'; g.lineWidth = 2; for (let y = 14; y < tip; y += 16) { g.beginPath(); g.moveTo(-wide, y); for (let x = -wide; x <= wide; x += 20) g.lineTo(x, y + Math.sin(x * 0.07 + y) * 4); g.stroke(); }
    g.fillStyle = 'rgba(255,230,255,.14)'; g.beginPath(); g.moveTo(wide * 0.2, 0); g.lineTo(wide, 0); g.lineTo(wide * 0.3, tip); g.closePath(); g.fill();
    g.restore();
    // hanging roots and a trickle of mist
    g.strokeStyle = '#3e5a4a'; g.lineWidth = 2; for (let i = 0; i < 6; i++) { const x = -wide * 0.8 + i * wide * 0.32; g.beginPath(); g.moveTo(x, 4); g.quadraticCurveTo(x + 6, 24, x - 2, 30 + hash(i + v) * 30); g.stroke(); }
    // grassy cap
    g.beginPath(); g.moveTo(-wide - 6, 2); g.quadraticCurveTo(-wide * 0.5, -16, 0, -14); g.quadraticCurveTo(wide * 0.5, -18, wide + 6, 2); g.quadraticCurveTo(0, 10, -wide - 6, 2); fs(g, '#5f9a76', 2.5, INK);
    g.fillStyle = '#82bf8c'; g.beginPath(); g.moveTo(-wide * 0.7, -6); g.quadraticCurveTo(0, -18, wide * 0.7, -8); g.quadraticCurveTo(0, -10, -wide * 0.7, -6); g.fill();
    // trees
    for (let i = 0; i < 3; i++) { const tx = -wide * 0.6 + i * wide * 0.55 + hash(v + i) * 20, th = 26 + hash(v * 3 + i) * 22; if (Math.abs(tx - (v % 2 ? 20 : -20)) < 34) continue; rr(g, tx - 2, -th * 0.5 - 10, 4, th * 0.5, 1); fs(g, '#5a3a2a', 1.5, INK); for (const [dx, dy, r] of [[0, -th, th * 0.38], [-th * 0.24, -th * 0.72, th * 0.3], [th * 0.24, -th * 0.74, th * 0.3]]) { circ(g, tx + dx, dy - 4, r); fs(g, i % 2 ? '#3f7a5e' : '#4c8a66', 1.5, INK); } }
    // a cottage or two
    const hx = v % 2 ? 20 : -20, lights = [];
    for (let k = 0; k < (v === 3 ? 2 : 1); k++) {
      const x = hx + k * 46, w = 34 - k * 6, h = 30 - k * 6;
      rr(g, x - w / 2, -12 - h, w, h, 2); fs(g, '#c9b4a0', 2, INK);
      g.beginPath(); g.moveTo(x - w / 2 - 6, -10 - h); g.lineTo(x, -24 - h - 6); g.lineTo(x + w / 2 + 6, -10 - h); g.closePath(); fs(g, '#7a4a7a', 2, INK);
      rr(g, x + w / 4, -32 - h, 6, 10, 1); fs(g, '#6a5a6a', 1.5, INK);
      lights.push([x - w / 4, -h + 2, 6, 7], [x + w / 8, -h + 2, 6, 7]);
    }
    // haze for distance
    g.globalCompositeOperation = 'source-atop'; g.fillStyle = hexA(haze, hz); g.fillRect(-150, -92, 300, 240); g.globalCompositeOperation = 'source-over';
    // lit windows stay bright
    for (const [x, y, w, h] of lights) { const gl = g.createRadialGradient(x + w / 2, y + h / 2, 0, x + w / 2, y + h / 2, 14); gl.addColorStop(0, 'rgba(255,210,130,.6)'); gl.addColorStop(1, 'rgba(255,210,130,0)'); g.fillStyle = gl; g.fillRect(x - 12, y - 12, w + 24, h + 24); g.fillStyle = '#ffe2a0'; g.fillRect(x, y, w, h); }
  }, 1.5);
}
function cometIslet(c, x, y, s, col, k) { c.drawImage(cometIsletSprite(k % 4, 'dusk', 0.3), x - 150 * s, y - 92 * s, 300 * s, 240 * s); }

// ---------- interiors ----------
function cometPath(c, x, y, w, h, r) { c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
// wood grain: wavy thin lines across a rect
function cometGrain(c, x, y, w, h, col, gap = 6, seed = 0) {
  c.strokeStyle = col; c.lineWidth = 1;
  for (let yy = y + 3; yy < y + h; yy += gap) {
    c.beginPath(); const ph = hash(yy * 0.37 + seed) * 6;
    for (let xx = x; xx <= x + w; xx += 24) { const k = Math.sin(xx * 0.021 + ph) * 1.6 + Math.sin(xx * 0.05 + ph * 2) * 0.8; if (xx === x) c.moveTo(xx, yy + k); else c.lineTo(xx, yy + k); }
    c.stroke();
  }
}
// art-deco sunburst fan
function cometFan(c, x, y, r, n, col, a0 = Math.PI, a1 = TAU) {
  c.strokeStyle = col; c.lineWidth = 1.5;
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; c.beginPath(); c.moveTo(x + Math.cos(a) * r * 0.25, y + Math.sin(a) * r * 0.25); c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); c.stroke(); }
  c.beginPath(); c.arc(x, y, r * 0.25, a0, a1); c.stroke(); c.beginPath(); c.arc(x, y, r, a0, a1); c.stroke();
}
function cometDamask(c, x, y, s) {
  c.beginPath(); c.moveTo(x, y - 16 * s); c.quadraticCurveTo(x + 10 * s, y - 4 * s, x, y + 14 * s); c.quadraticCurveTo(x - 10 * s, y - 4 * s, x, y - 16 * s); c.fill();
  for (const k of [-1, 1]) { c.beginPath(); c.moveTo(x, y + 4 * s); c.quadraticCurveTo(x + k * 14 * s, y + 10 * s, x + k * 14 * s, y - 2 * s); c.quadraticCurveTo(x + k * 12 * s, y - 10 * s, x + k * 6 * s, y - 6 * s); c.quadraticCurveTo(x + k * 10 * s, y - 2 * s, x + k * 8 * s, y + 3 * s); c.closePath(); c.fill(); }
  c.beginPath(); c.arc(x, y - 20 * s, 2.4 * s, 0, TAU); c.fill(); c.beginPath(); c.arc(x, y + 19 * s, 2 * s, 0, TAU); c.fill();
}
function cometWallpaper(c, x1, x2, top, fl, wall, p) {
  if (p === 'stripe') {
    c.fillStyle = shade(wall, 0.06); for (let x = x1; x < x2; x += 48) c.fillRect(x, top, 20, fl - top);
    c.fillStyle = shade(wall, -0.1); for (let x = x1 + 24; x < x2; x += 48) c.fillRect(x, top, 2, fl - top);
    c.fillStyle = 'rgba(255,226,150,.18)'; for (let x = x1 + 10; x < x2; x += 48) for (let y = top + 30; y < fl; y += 46) { cometDamask(c, x, y + ((x / 48) % 2) * 23, 0.42); }
    c.fillStyle = 'rgba(255,226,150,.12)'; for (let x = x1 + 35; x < x2; x += 48) for (let y = top + 52; y < fl; y += 46) { star(c, x, y, 3, 1.2); c.fill(); }
  } else if (p === 'damask') {
    c.fillStyle = shade(wall, 0.1); for (let x = x1; x < x2; x += 64) for (let y = top + 36 + ((Math.round((x - x1) / 64)) % 2) * 32; y < fl; y += 64) cometDamask(c, x, y, 1);
    c.fillStyle = shade(wall, -0.08); for (let x = x1 + 32; x < x2; x += 64) for (let y = top + 36 + ((Math.round((x - x1) / 64) + 1) % 2) * 32; y < fl; y += 64) { circ(c, x, y, 2.5); c.fill(); }
  } else if (p === 'rivet') {
    for (let x = x1, i = 0; x < x2; x += 120, i++) { c.fillStyle = shade(wall, (hash(i * 3.3) - 0.5) * 0.08); c.fillRect(x, top, 120, fl - top); }
    c.strokeStyle = shade(wall, -0.25); c.lineWidth = 2.5; for (let x = x1; x < x2; x += 120) { c.beginPath(); c.moveTo(x, top); c.lineTo(x, fl); c.stroke(); }
    for (let y = top + 120; y < fl; y += 120) { c.beginPath(); c.moveTo(x1, y); c.lineTo(x2, y); c.stroke(); }
    c.strokeStyle = shade(wall, 0.12); c.lineWidth = 1.5; for (let x = x1 + 2; x < x2; x += 120) { c.beginPath(); c.moveTo(x, top); c.lineTo(x, fl); c.stroke(); }
    for (let x = x1 + 9; x < x2; x += 120) for (let y = top + 44; y < fl; y += 24) for (const dx of [0, 102]) { c.fillStyle = shade(wall, -0.3); circ(c, x + dx, y, 2.6); c.fill(); c.fillStyle = shade(wall, 0.25); circ(c, x + dx - 0.8, y - 0.8, 1); c.fill(); }
    for (let i = 0; i < (x2 - x1) / 90; i++) { const x = x1 + hash(i * 7.7 + x1) * (x2 - x1), y = top + 40 + hash(i * 3.1) * (fl - top - 120), l = 40 + hash(i) * 80; const g = c.createLinearGradient(0, y, 0, y + l); g.addColorStop(0, 'rgba(160,80,40,.28)'); g.addColorStop(1, 'rgba(160,80,40,0)'); c.fillStyle = g; c.fillRect(x, y, 3 + hash(i * 2) * 4, l); }
  } else if (p === 'plank') {
    for (let y = top + 30, i = 0; y < fl; y += 28, i++) { c.fillStyle = shade(wall, (hash(i * 1.9) - 0.5) * 0.12); c.fillRect(x1, y, x2 - x1, 28); }
    cometGrain(c, x1, top + 30, x2 - x1, fl - top - 30, 'rgba(30,15,10,.14)', 5, 3);
    c.strokeStyle = shade(wall, -0.25); c.lineWidth = 2; for (let y = top + 30; y < fl; y += 28) { c.beginPath(); c.moveTo(x1, y); c.lineTo(x2, y); c.stroke(); }
    c.strokeStyle = shade(wall, 0.14); c.lineWidth = 1; for (let y = top + 32; y < fl; y += 28) { c.beginPath(); c.moveTo(x1, y); c.lineTo(x2, y); c.stroke(); }
    for (let i = 0; i < (x2 - x1) / 26; i++) { const x = x1 + hash(i + x1) * (x2 - x1), y = top + 30 + Math.floor(hash(i * 3) * 16) * 28; c.strokeStyle = shade(wall, -0.25); c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 28); c.stroke(); c.fillStyle = '#2a1a14'; circ(c, x + 5, y + 6, 1.4); c.fill(); circ(c, x + 5, y + 22, 1.4); c.fill(); }
    for (let i = 0; i < (x2 - x1) / 140; i++) { const x = x1 + hash(i * 5.5) * (x2 - x1), y = top + 44 + Math.floor(hash(i * 8.1) * 14) * 28; c.fillStyle = shade(wall, -0.2); ell(c, x, y, 6, 3); c.fill(); c.strokeStyle = shade(wall, -0.12); c.lineWidth = 1; ell(c, x, y, 10, 5); c.stroke(); }
  }
}
function cometCeiling(c, x1, x2, top, ceil, trim, kind) {
  c.fillStyle = vgrad(c, -60, top + 40, ['#0a0716', shade(ceil, -0.25), ceil]); c.fillRect(x1, -60, x2 - x1, top + 100);
  if (kind === 'beam') {
    for (let x = x1 + 60; x < x2; x += 120) { c.fillStyle = shade(ceil, -0.3); c.fillRect(x - 10, -60, 20, top + 90); c.fillStyle = shade(ceil, 0.12); c.fillRect(x - 10, -60, 3, top + 90); c.fillStyle = shade(ceil, -0.45); for (let y = -50; y < top + 26; y += 14) { circ(c, x + 4, y, 1.6); c.fill(); } }
    c.lineWidth = 8; c.strokeStyle = INK; c.beginPath(); c.moveTo(x1, top - 10); c.lineTo(x2, top - 10); c.stroke(); c.lineWidth = 5; c.strokeStyle = '#6a6a8a'; c.stroke();
    return;
  }
  for (let x = x1 + 80; x < x2 + 170; x += 170) {
    const px = x + 14, pw = 142;
    if (px < x2) {
      rr(c, px, -30, pw, top - 6, 8); c.fillStyle = shade(ceil, -0.12); c.fill(); c.lineWidth = 2; c.strokeStyle = shade(ceil, 0.14); c.stroke();
      rr(c, px + 8, -20, pw - 16, top - 24, 6); c.fillStyle = shade(ceil, 0.05); c.fill();
      cometFan(c, px + pw / 2, top - 24, 34, 10, hexA6(trim, 0.35), Math.PI, TAU);
      c.fillStyle = hexA6(trim, 0.5); star(c, px + pw / 2, top - 28, 5, 2); c.fill();
    }
    c.fillStyle = shade(ceil, -0.35); c.fillRect(x - 6, -60, 12, top + 90);
    c.fillStyle = shade(trim, -0.15); c.fillRect(x - 3, -60, 6, top + 90); c.fillStyle = hexA6(trim, 0.55); c.fillRect(x - 3, -60, 2, top + 90);
  }
  const g = c.createLinearGradient(0, top + 2, 0, top + 24); g.addColorStop(0, 'rgba(255,200,140,0)'); g.addColorStop(1, 'rgba(255,200,140,.22)'); c.fillStyle = g; c.fillRect(x1, top + 2, x2 - x1, 22);
}
function hexA6(col, a) { const pc = parseCol(col) || [200, 170, 90]; return `rgba(${pc[0]},${pc[1]},${pc[2]},${a})`; }
function cometCornice(c, x1, x2, y, trim) {
  rr(c, x1 - 4, y, x2 - x1 + 8, 14, 3); fs(c, trim, 2.5);
  c.fillStyle = shade(trim, 0.35); c.fillRect(x1, y + 3, x2 - x1, 2);
  c.fillStyle = '#2a1a24'; c.fillRect(x1, y + 14, x2 - x1, 10);
  c.fillStyle = shade(trim, -0.1); for (let x = x1 + 4; x < x2; x += 14) c.fillRect(x, y + 15, 8, 7);
  c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x1, y + 24, x2 - x1, 6);
}
function cometWainscot(c, x1, x2, wy, fl, wain, trim, seed = 0) {
  c.fillStyle = vgrad(c, wy, fl, [shade(wain, 0.1), wain, shade(wain, -0.2)]); c.fillRect(x1, wy, x2 - x1, fl - wy);
  cometGrain(c, x1, wy, x2 - x1, fl - wy, 'rgba(255,220,180,.07)', 7, seed);
  for (let x = x1 + 14; x < x2 - 40; x += 96) {
    const ph = fl - wy - 34;
    rr(c, x, wy + 16, 80, ph, 4); c.fillStyle = shade(wain, -0.08); c.fill(); c.lineWidth = 3; c.strokeStyle = shade(wain, 0.32); c.stroke();
    rr(c, x + 6, wy + 22, 68, ph - 12, 3); c.lineWidth = 1.5; c.strokeStyle = hexA6(trim, 0.6); c.stroke();
    cometGrain(c, x + 8, wy + 24, 64, ph - 16, 'rgba(0,0,0,.12)', 5, x);
    const cy = wy + 16 + ph / 2, d = Math.min(18, ph * 0.3);
    c.beginPath(); c.moveTo(x + 40, cy - d); c.lineTo(x + 52, cy); c.lineTo(x + 40, cy + d); c.lineTo(x + 28, cy); c.closePath(); c.fillStyle = shade(wain, 0.28); c.fill(); c.lineWidth = 1.2; c.strokeStyle = hexA6(trim, 0.8); c.stroke();
    c.beginPath(); c.moveTo(x + 40, cy - d * 0.5); c.lineTo(x + 46, cy); c.lineTo(x + 40, cy + d * 0.5); c.lineTo(x + 34, cy); c.closePath(); c.fillStyle = shade(wain, -0.15); c.fill();
    c.fillStyle = trim; for (const [dx, dy] of [[10, 8], [70, 8], [10, ph - 4], [70, ph - 4]]) { circ(c, x + dx, wy + 16 + dy, 1.8); c.fill(); }
  }
  c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x1, wy, x2 - x1, 6);
  rr(c, x1 - 4, wy - 6, x2 - x1 + 8, 10, 4); fs(c, trim, 2.5); c.fillStyle = 'rgba(255,255,230,.45)'; c.fillRect(x1, wy - 4, x2 - x1, 2);
  c.fillStyle = shade(wain, -0.35); c.fillRect(x1, fl - 14, x2 - x1, 14); c.fillStyle = hexA6(trim, 0.7); c.fillRect(x1, fl - 15, x2 - x1, 2);
}
// o: x1,x2, floor, top, wall, trim, ceil, wain, wins:[[x,w]], winY, winH, round (portholes), lamps:[x], curtain, paper, pil (pilasters between windows)
function cometCar(c, sc, o) {
  const x1 = o.x1 ?? 0, x2 = o.x2 ?? sc.w, fl = o.floor ?? 460, top = o.top ?? 64;
  const wall = o.wall || '#7a3f5a', trim = o.trim || '#d9ae55', ceil = o.ceil || '#4a2f55';
  cometCeiling(c, x1, x2, top, ceil, trim, o.ceilKind);
  const wy = o.winY ?? 132, wh = o.winH ?? 172, wsy = o.wainY ?? 330;
  c.beginPath(); c.rect(x1, top + 30, x2 - x1, fl - top - 30);
  for (const [wx, ww] of o.wins || []) { if (o.round) { c.moveTo(wx + ww, wy + ww / 2); c.arc(wx + ww / 2, wy + ww / 2, ww / 2, 0, TAU); } else cometPath(c, wx, wy, ww, wh, o.winR ?? 18); }
  c.fillStyle = wall; c.fill('evenodd');
  c.save(); c.clip('evenodd');
  cometWallpaper(c, x1, x2, top + 30, wsy, wall, o.paper || 'stripe');
  // soft shading: darker under the cornice and toward the wainscot
  c.fillStyle = vgrad(c, top + 30, wsy, ['rgba(20,8,30,.35)', 'rgba(20,8,30,0)', 'rgba(20,8,30,0)', 'rgba(20,8,30,.18)']); c.fillRect(x1, top + 30, x2 - x1, wsy - top - 30);
  // frieze band
  c.fillStyle = shade(wall, -0.22); c.fillRect(x1, top + 36, x2 - x1, 18);
  c.strokeStyle = hexA6(trim, 0.5); c.lineWidth = 1.5; c.beginPath(); for (let x = x1; x < x2; x += 16) { c.moveTo(x, top + 52); c.lineTo(x + 8, top + 40); c.lineTo(x + 16, top + 52); } c.stroke();
  c.fillStyle = hexA6(trim, 0.6); c.fillRect(x1, top + 54, x2 - x1, 2);
  // light pools from the sconces
  const red = cometEmergency();
  for (const lx of o.lamps || []) { const ly = o.lampY ?? 104; const g = c.createRadialGradient(lx, ly + 10, 4, lx, ly + 40, 150); g.addColorStop(0, red ? 'rgba(255,120,110,.3)' : 'rgba(255,214,150,.34)'); g.addColorStop(1, 'rgba(255,200,150,0)'); c.fillStyle = g; c.fillRect(lx - 160, ly - 60, 320, 260); }
  c.restore();
  cometCornice(c, x1, x2, top + 22, trim);
  // pilasters between windows
  if (o.pil !== false) {
    const ws = (o.wins || []).slice().sort((a, b) => a[0] - b[0]);
    for (let i = 0; i < ws.length - 1; i++) { const a = ws[i][0] + ws[i][1], b = ws[i + 1][0]; if (b - a > 110) { const mx = (a + b) / 2; if (!(o.lamps || []).some((lx) => Math.abs(lx - mx) < 30)) cometPilaster(c, mx, top + 56, wsy - 6, trim, wall); } }
  }
  for (const [wx, ww] of o.wins || []) cometWindow(c, wx, wy, ww, o.round ? ww : wh, o);
  cometWainscot(c, x1, x2, wsy, fl, o.wain || '#5a2f2a', trim, x1);
  for (const lx of o.lamps || []) cometSconceBody(c, lx, o.lampY ?? 104);
}
function cometPilaster(c, x, y1, y2, trim, wall) {
  rr(c, x - 9, y1 + 10, 18, y2 - y1 - 20, 2); fs(c, shade(wall, -0.12), 2);
  c.fillStyle = shade(wall, 0.12); for (const dx of [-4, 0, 4]) c.fillRect(x + dx - 1, y1 + 16, 2, y2 - y1 - 32);
  rr(c, x - 13, y1, 26, 12, 3); fs(c, trim, 2); rr(c, x - 13, y2 - 12, 26, 12, 3); fs(c, trim, 2);
  cometFan(c, x, y1 + 12, 11, 6, hexA6(trim, 0.9), Math.PI, TAU);
}
// the moving lights: sconce glows, flicker, dust motes drifting in the light
function cometCarLights(c, o) {
  const red = cometEmergency(), ly = o.lampY ?? 104;
  for (const lx of o.lamps || []) cometSconceGlow(c, lx, ly, red);
  cometMotes(c, o.x1 ?? 0, o.x2 ?? (scene.w || 2000), (o.top ?? 64) + 60, (o.floor ?? 460) - 30, red ? '255,170,170' : '255,230,180');
}
function cometMotes(c, x1, x2, y1, y2, rgb) {
  const n = 26, vx0 = Math.max(x1, cam.x), vx1 = Math.min(x2, cam.x + W);
  for (let i = 0; i < n; i++) {
    const x = vx0 + cmod(hash(i * 3.3) * 2000 + T * (6 + hash(i) * 8) + Math.sin(T * 0.7 + i) * 20 - cam.x * 0.0, vx1 - vx0 + 1), y = y1 + cmod(hash(i * 7.1) * (y2 - y1) - T * (4 + hash(i * 2) * 6), y2 - y1);
    const a = 0.25 + 0.35 * Math.abs(Math.sin(T * 1.3 + i));
    c.fillStyle = `rgba(${rgb},${a})`; c.fillRect(x, y, 2, 2);
  }
}
function cometWindow(c, x, y, w, h, o) {
  const round = o.round, trim = o.trim || '#d9ae55', wood = o.frame || '#5a2f24';
  const shape = () => { if (round) circ(c, x + w / 2, y + w / 2, w / 2); else rr(c, x, y, w, h, o.winR ?? 18); };
  c.fillStyle = 'rgba(170,200,255,.08)'; shape(); c.fill();
  c.save(); shape(); c.clip();
  c.fillStyle = vgrad(c, y, y + h, ['rgba(255,255,255,.08)', 'rgba(255,255,255,0)', 'rgba(255,200,220,.06)']); c.fillRect(x, y, w, h);
  c.fillStyle = 'rgba(255,255,255,.13)'; c.beginPath(); c.moveTo(x + w * 0.25, y - 4); c.lineTo(x + w * 0.42, y - 4); c.lineTo(x + w * 0.12, y + h + 4); c.lineTo(x - w * 0.05, y + h + 4); c.fill();
  c.fillStyle = 'rgba(255,255,255,.07)'; c.beginPath(); c.moveTo(x + w * 0.55, y - 4); c.lineTo(x + w * 0.62, y - 4); c.lineTo(x + w * 0.38, y + h + 4); c.lineTo(x + w * 0.31, y + h + 4); c.fill();
  if (!round && w > 80) { cometFan(c, x + 6, y + 6, Math.min(40, w * 0.3), 7, 'rgba(255,255,255,.2)', 0, Math.PI / 2); cometFan(c, x + w - 6, y + 6, Math.min(40, w * 0.3), 7, 'rgba(255,255,255,.2)', Math.PI / 2, Math.PI); }
  c.restore();
  shape(); c.lineWidth = 18; c.strokeStyle = INK; c.stroke(); c.lineWidth = 13; c.strokeStyle = wood; c.stroke(); c.lineWidth = 5; c.strokeStyle = trim; c.stroke(); c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,250,220,.6)'; c.stroke();
  if (round) { for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + 0.2, rx = x + w / 2 + Math.cos(a) * (w / 2 + 5), ry = y + w / 2 + Math.sin(a) * (w / 2 + 5); circ(c, rx, ry, 3); fs(c, trim, 1.5); } return; }
  // sill
  rr(c, x - 16, y + h - 2, w + 32, 12, 3); fs(c, wood, 2.5); rr(c, x - 12, y + h + 9, w + 24, 5, 2); fs(c, trim, 1.5);
  for (const k of [x - 4, x + w + 4]) { c.beginPath(); c.moveTo(k - 6, y + h + 14); c.quadraticCurveTo(k, y + h + 30, k + 6, y + h + 14); fs(c, wood, 2); }
  if (o.curtain) cometCurtains(c, x, y, w, h, o.curtain, trim);
}
function cometCurtains(c, x, y, w, h, cc, trim) {
  for (const k of [-1, 1]) {
    c.save(); c.translate(x + w / 2, 0); c.scale(k, 1); const hw = w / 2;
    c.beginPath(); c.moveTo(-hw - 12, y - 10); c.lineTo(-hw + w * 0.26, y - 10); c.quadraticCurveTo(-hw + w * 0.17, y + h * 0.4, -hw + w * 0.07, y + h * 0.55);
    c.quadraticCurveTo(-hw + w * 0.2, y + h * 0.8, -hw + w * 0.18, y + h + 8); c.lineTo(-hw - 14, y + h + 8); c.closePath(); fs(c, cc, 2.5);
    c.save(); c.clip();
    for (let i = 0; i < 5; i++) { const fx = -hw - 10 + i * (w * 0.08 + 4); c.fillStyle = i % 2 ? 'rgba(255,240,240,.13)' : 'rgba(30,0,30,.22)'; c.beginPath(); c.moveTo(fx, y - 10); c.quadraticCurveTo(fx + w * 0.05, y + h * 0.45, -hw + w * 0.07 - 2 + i * 1.5, y + h * 0.55); c.quadraticCurveTo(fx + w * 0.08, y + h * 0.8, fx + 6, y + h + 8); c.lineTo(fx + 9, y + h + 8); c.quadraticCurveTo(fx + w * 0.11, y + h * 0.8, -hw + w * 0.07 + 1 + i * 1.5, y + h * 0.55); c.quadraticCurveTo(fx + w * 0.08, y + h * 0.45, fx + 6, y - 10); c.fill(); }
    c.fillStyle = 'rgba(255,230,160,.5)'; c.fillRect(-hw - 14, y + h + 3, w * 0.4, 4);
    c.restore();
    c.strokeStyle = trim; c.lineWidth = 3; c.beginPath(); c.moveTo(-hw - 6, y + h * 0.53); c.quadraticCurveTo(-hw + w * 0.05, y + h * 0.6, -hw + w * 0.1, y + h * 0.54); c.stroke();
    circ(c, -hw + w * 0.08, y + h * 0.56, 5); fs(c, trim, 2);
    c.beginPath(); c.moveTo(-hw + w * 0.08 - 4, y + h * 0.56 + 4); c.lineTo(-hw + w * 0.08 - 6, y + h * 0.56 + 22); c.lineTo(-hw + w * 0.08 + 6, y + h * 0.56 + 22); c.lineTo(-hw + w * 0.08 + 4, y + h * 0.56 + 4); c.closePath(); fs(c, shade(trim, -0.1), 1.5);
    c.restore();
  }
  rr(c, x - 18, y - 22, w + 36, 10, 3); fs(c, shade(trim, -0.1), 2);
  c.beginPath(); c.moveTo(x - 14, y - 14); c.lineTo(x + w + 14, y - 14); c.lineTo(x + w + 14, y + 6);
  for (let i = 6; i >= 0; i--) { const sx = x - 14 + (w + 28) * i / 6; c.quadraticCurveTo(sx + (w + 28) / 12, y + 20, sx, y + 6); }
  c.closePath(); fs(c, shade(cc, -0.08), 2.5);
  c.strokeStyle = trim; c.lineWidth = 2; c.beginPath(); for (let i = 0; i < 6; i++) { const sx = x - 14 + (w + 28) * i / 6; c.moveTo(sx, y + 6); c.quadraticCurveTo(sx + (w + 28) / 12, y + 20, sx + (w + 28) / 6, y + 6); } c.stroke();
  for (let i = 0; i <= 6; i++) { const sx = x - 14 + (w + 28) * i / 6; c.beginPath(); c.moveTo(sx - 3, y + 7); c.lineTo(sx, y + 18); c.lineTo(sx + 3, y + 7); fs(c, trim, 1.2); }
}
function cometSconceBody(c, x, y) {
  const red = cometEmergency();
  c.beginPath(); c.moveTo(x - 14, y - 22); c.lineTo(x + 14, y - 22); c.lineTo(x + 8, y - 4); c.lineTo(x - 8, y - 4); c.closePath(); fs(c, '#c9a24a', 2);
  cometFan(c, x, y - 4, 13, 6, 'rgba(90,60,20,.6)', Math.PI, TAU);
  rr(c, x - 3, y - 10, 6, 12, 2); fs(c, '#b08a3a', 1.5);
  c.beginPath(); c.moveTo(x - 13, y); c.quadraticCurveTo(x - 10, y + 24, x, y + 28); c.quadraticCurveTo(x + 10, y + 24, x + 13, y); c.closePath(); fs(c, red ? '#ffb0a0' : '#fff0c0', 2);
  c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, x - 5, y + 9, 2.5, 7, 0.2); c.fill();
  rr(c, x - 15, y - 4, 30, 6, 3); fs(c, '#d9ae55', 2);
  circ(c, x, y + 30, 2.5); fs(c, '#d9ae55', 1.2);
}
function cometSconceGlow(c, x, y, red) {
  if (red == null) red = cometEmergency();
  const fl = red ? (0.55 + 0.45 * (hash(Math.floor(T * 7) + x) > 0.15 ? 1 : 0.2)) : 0.92 + Math.sin(T * 9 + x) * 0.04;
  cometGlow(c, x, y + 10, 92, red ? '255,90,90' : '255,215,140', 0.5 * fl);
  cometGlow(c, x, y + 12, 26, red ? '255,170,150' : '255,245,210', 0.8 * fl, true);
}
function cometSconce(c, x, y) { cometSconceBody(c, x, y); cometSconceGlow(c, x, y); }
// a gangway door at the end of a car
function cometEndDoor(c, x, fl, label, side) {
  rr(c, x - 54, fl - 242, 108, 242, 8); fs(c, '#2e1c30', 3);
  rr(c, x - 42, fl - 228, 84, 228, 6); fs(c, '#7a4a32', 2.5);
  cometGrain(c, x - 40, fl - 226, 80, 224, 'rgba(30,10,0,.18)', 6, x);
  rr(c, x - 34, fl - 108, 68, 84, 4); c.lineWidth = 2; c.strokeStyle = 'rgba(255,220,170,.25)'; c.stroke();
  rr(c, x - 26, fl - 206, 52, 80, 22); fs(c, '#221a46', 2.5);
  c.save(); rr(c, x - 26, fl - 206, 52, 80, 22); c.clip(); cometFan(c, x, fl - 126, 40, 8, 'rgba(220,210,255,.25)', Math.PI, TAU); c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(x - 18, fl - 200, 6, 66); c.restore();
  rr(c, x - 26, fl - 206, 52, 80, 22); c.lineWidth = 3; c.strokeStyle = '#c9a24a'; c.stroke();
  rr(c, x - 30, fl - 30, 60, 22, 3); fs(c, '#c9a24a', 2);
  rr(c, x - 28, fl - 118, 56, 6, 2); fs(c, '#c9a24a', 1.5);
  circ(c, x + (side > 0 ? -28 : 28), fl - 100, 5); fs(c, '#ffd25a', 1.5);
  if (label) {
    c.font = '800 13px Nunito, sans-serif'; const tw = c.measureText(label).width + 30;
    rr(c, x - tw / 2, fl - 278, tw, 26, 6); fs(c, '#221c35', 2); c.strokeStyle = '#c9a24a'; c.lineWidth = 1.5; rr(c, x - tw / 2 + 3, fl - 275, tw - 6, 20, 4); c.stroke();
    c.fillStyle = '#ffd25a'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText((side < 0 ? '◀ ' : '') + label + (side > 0 ? ' ▶' : ''), x, fl - 264);
  }
}
// brass luggage rack with netting (art only)
function cometRack(c, x, y, w) {
  c.strokeStyle = 'rgba(217,174,85,.55)'; c.lineWidth = 1.2; c.beginPath(); for (let xx = x + 6; xx < x + w; xx += 10) { c.moveTo(xx, y + 10); c.lineTo(xx + 5, y + 18); c.moveTo(xx + 5, y + 18); c.lineTo(xx + 10, y + 10); } c.stroke();
  rr(c, x, y, w, 10, 3); fs(c, '#d9ae55', 2.5); c.fillStyle = 'rgba(255,255,230,.6)'; c.fillRect(x + 4, y + 2, w - 8, 2);
  rr(c, x, y + 16, w, 6, 3); fs(c, '#c9a24a', 2);
  for (const bx of [x + 6, x + w - 6, x + w / 2]) { c.beginPath(); c.moveTo(bx, y + 20); c.lineTo(bx, y - 44); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2.5; c.strokeStyle = '#d9ae55'; c.stroke(); circ(c, bx, y - 44, 4); fs(c, '#d9ae55', 1.5); }
}
function cometSuitcase(c, x, gy, w, h, col, strap) {
  rr(c, x, gy - h, w, h, 6); fs(c, col);
  c.fillStyle = shade(col, -0.22); c.fillRect(x + 3, gy - h + 6, w - 6, 3); c.fillRect(x + 3, gy - 8, w - 6, 3);
  c.strokeStyle = 'rgba(0,0,0,.15)'; c.lineWidth = 1; c.setLineDash([3, 3]); rr(c, x + 5, gy - h + 12, w - 10, h - 22, 3); c.stroke(); c.setLineDash([]);
  rr(c, x + w / 2 - 11, gy - h - 9, 22, 11, 5); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2; c.strokeStyle = '#7a4a2a'; c.stroke();
  if (strap) { for (const k of [0.22, 0.7]) { c.fillStyle = strap; c.fillRect(x + w * k, gy - h, 7, h); c.fillStyle = '#d9ae55'; c.fillRect(x + w * k - 1, gy - h * 0.55, 9, 6); } }
  for (const [cx, cy] of [[x + 4, gy - h + 4], [x + w - 4, gy - h + 4], [x + 4, gy - 4], [x + w - 4, gy - 4]]) { circ(c, cx, cy, 4); fs(c, '#d9ae55', 1.2); }
  if (w > 50) { const sx = x + w * 0.45 + hash(x) * w * 0.2, sy = gy - h * 0.6; c.save(); c.translate(sx, sy); c.rotate((hash(x * 3) - 0.5) * 0.6); rr(c, -9, -6, 18, 12, 3); fs(c, ['#fff3d6', '#9b7bff', '#62c6c9', '#ff8fb8'][Math.floor(hash(x * 7) * 4)], 1.2); c.fillStyle = 'rgba(34,28,53,.5)'; c.fillRect(-6, -1, 12, 2); c.restore(); }
  circ(c, x + w - 10, gy - h + 16, 3); fs(c, '#ffd25a', 1.5);
}
// candle: static holder (cached) + live flame
function cometCandleBase(c, x, gy) {
  rr(c, x - 10, gy - 6, 20, 6, 3); fs(c, '#d9ae55', 2); c.beginPath(); c.moveTo(x - 3, gy - 6); c.quadraticCurveTo(x - 6, gy - 14, x - 2, gy - 22); c.lineTo(x + 2, gy - 22); c.quadraticCurveTo(x + 6, gy - 14, x + 3, gy - 6); c.closePath(); fs(c, '#d9ae55', 1.5);
  rr(c, x - 7, gy - 25, 14, 4, 2); fs(c, '#e8c070', 1.5);
  rr(c, x - 4, gy - 46, 8, 22, 2); fs(c, '#fff8ea', 2);
  c.fillStyle = '#fffdf5'; c.beginPath(); c.moveTo(x + 2, gy - 46); c.quadraticCurveTo(x + 5, gy - 40, x + 4, gy - 36); c.lineTo(x + 2, gy - 38); c.closePath(); c.fill();
  c.strokeStyle = INK; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, gy - 46); c.lineTo(x, gy - 50); c.stroke();
}
function cometCandleFlame(c, x, gy) {
  const fl = Math.sin(T * 14 + x) * 1.5, sw = Math.sin(T * 9 + x * 0.3) * 1.2;
  cometGlow(c, x, gy - 52, 54, '255,200,120', 0.55 + Math.sin(T * 11 + x) * 0.06);
  c.beginPath(); c.moveTo(x + sw, gy - 64 + fl); c.quadraticCurveTo(x + 6, gy - 52, x, gy - 47); c.quadraticCurveTo(x - 6, gy - 52, x + sw, gy - 64 + fl); c.fillStyle = '#ffb347'; c.fill(); c.lineWidth = 1.2; c.strokeStyle = 'rgba(120,50,10,.6)'; c.stroke();
  c.beginPath(); c.moveTo(x + sw * 0.6, gy - 59 + fl * 0.6); c.quadraticCurveTo(x + 3, gy - 51, x, gy - 48); c.quadraticCurveTo(x - 3, gy - 51, x + sw * 0.6, gy - 59 + fl * 0.6); c.fillStyle = '#fff6c8'; c.fill();
}
function cometCandle(c, x, gy) { cometCandleBase(c, x, gy); cometCandleFlame(c, x, gy); }
function cometFern(c, x, gy, s = 1) {
  c.save(); c.translate(x, gy); c.scale(s, s);
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * 0.32;
    c.save(); c.translate(0, -44); c.rotate(a + Math.PI / 2);
    const L = 62 + (4 - Math.abs(i - 4)) * 8;
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(14, -L * 0.45, 0, -L); c.quadraticCurveTo(-14, -L * 0.45, 0, 0); fs(c, i % 2 ? '#4fb06a' : '#3c8a5a', 2);
    c.strokeStyle = 'rgba(20,60,30,.6)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, -4); c.lineTo(0, -L + 6); for (let k = 10; k < L - 8; k += 8) { c.moveTo(0, -k); c.lineTo(7, -k - 5); c.moveTo(0, -k); c.lineTo(-7, -k - 5); } c.stroke();
    c.fillStyle = 'rgba(220,255,200,.25)'; c.beginPath(); c.moveTo(2, -4); c.quadraticCurveTo(10, -L * 0.45, 1, -L + 4); c.quadraticCurveTo(5, -L * 0.45, 2, -4); c.fill();
    c.restore();
  }
  c.beginPath(); c.moveTo(-24, -46); c.lineTo(24, -46); c.lineTo(17, 0); c.lineTo(-17, 0); c.closePath(); fs(c, '#c9963a');
  c.strokeStyle = 'rgba(90,60,20,.5)'; c.lineWidth = 1.5; for (const dx of [-10, 0, 10]) { c.beginPath(); c.moveTo(dx * 1.2, -44); c.lineTo(dx, -2); c.stroke(); }
  rr(c, -27, -52, 54, 9, 3); fs(c, '#e0b04e', 2);
  c.restore();
}
function cometArmchair(c, x, gy, col, flip) {
  c.save(); c.translate(x, gy); if (flip) c.scale(-1, 1);
  rr(c, -42, -100, 30, 84, 14); fs(c, shade(col, -0.12));
  c.fillStyle = shade(col, -0.3); for (const [bx, by] of [[-27, -82], [-27, -62], [-27, -42]]) { circ(c, bx, by, 2.4); c.fill(); }
  c.strokeStyle = shade(col, -0.25); c.lineWidth = 1.2; c.beginPath(); c.moveTo(-27, -82); c.lineTo(-27, -42); c.stroke();
  rr(c, -40, -48, 86, 36, 10); fs(c, col);
  c.fillStyle = shade(col, -0.25); for (const bx of [-18, 2, 22]) { circ(c, bx, -36, 2.2); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,.22)'; rr(c, -34, -46, 70, 6, 3); c.fill();
  rr(c, -48, -62, 20, 52, 9); fs(c, shade(col, 0.1)); rr(c, 32, -62, 20, 52, 9); fs(c, shade(col, 0.1));
  c.fillStyle = '#d9ae55'; for (const bx of [-44, 36]) for (let by = -56; by < -14; by += 8) { circ(c, bx + 6, by, 1.4); c.fill(); }
  c.fillStyle = 'rgba(40,10,40,.2)'; ell(c, 2, 0, 48, 5); c.fill();
  for (const lx of [-36, 36]) { c.beginPath(); c.moveTo(lx - 4, -12); c.lineTo(lx + 4, -12); c.lineTo(lx + 2, 0); c.lineTo(lx - 2, 0); c.closePath(); fs(c, '#5a3a2a', 2); }
  c.restore();
}
function cometLabel(c, text, x, y, size = 14, col = '#fff3d6', bg = '#221c35') {
  c.font = `800 ${size}px Nunito, sans-serif`; const tw = c.measureText(text).width + 22;
  rr(c, x - tw / 2, y - size, tw, size * 2, 6); fs(c, bg, 2);
  c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, x, y + 1);
}
// a small framed painting: kind 0 islet, 1 seascape, 2 portrait of the engine, 3 the moon, 4 a balloon
function cometPicture(c, x, y, w, h, kind, frame = '#c9a24a') {
  rr(c, x - 6, y - 6, w + 12, h + 12, 3); fs(c, frame, 2.5);
  rr(c, x - 2, y - 2, w + 4, h + 4, 2); fs(c, shade(frame, -0.3), 1.5);
  c.save(); rr(c, x, y, w, h, 1); c.clip();
  const sky = [['#2a2a6a', '#8a6ab0', '#f0b0a0'], ['#3a5a9a', '#8ab0d0', '#ffe0b0'], ['#221c35', '#4a3a8a', '#7a5aa8'], ['#0e0a2a', '#2a2060', '#4a3a7a'], ['#6ab0e0', '#b0d8f0', '#ffe8c0']][kind % 5];
  c.fillStyle = vgrad(c, y, y + h, sky); c.fillRect(x, y, w, h);
  if (kind % 5 === 0) { c.fillStyle = '#5a4a7a'; c.beginPath(); c.moveTo(x + w * 0.2, y + h * 0.6); c.lineTo(x + w * 0.8, y + h * 0.6); c.lineTo(x + w * 0.5, y + h * 0.95); c.fill(); c.fillStyle = '#5f9a76'; c.fillRect(x + w * 0.2, y + h * 0.56, w * 0.6, h * 0.06); c.fillStyle = '#ffd890'; c.fillRect(x + w * 0.45, y + h * 0.48, w * 0.08, h * 0.08); }
  else if (kind % 5 === 1) { c.fillStyle = '#2a4a7a'; c.fillRect(x, y + h * 0.65, w, h); c.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 4; i++) c.fillRect(x + hash(i + x) * w, y + h * 0.7 + i * 5, w * 0.2, 1.5); c.fillStyle = '#ffd890'; circ(c, x + w * 0.7, y + h * 0.5, h * 0.12); c.fill(); }
  else if (kind % 5 === 2) { c.fillStyle = '#5a3a9a'; rr(c, x + w * 0.15, y + h * 0.45, w * 0.7, h * 0.3, 4); c.fill(); c.fillStyle = '#ffd25a'; c.fillRect(x + w * 0.15, y + h * 0.55, w * 0.7, 2); c.fillStyle = '#c9b8ff'; circ(c, x + w * 0.6, y + h * 0.58, h * 0.08); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; circ(c, x + w * 0.9, y + h * 0.3, h * 0.1); c.fill(); }
  else if (kind % 5 === 3) { c.fillStyle = '#fff3d6'; circ(c, x + w / 2, y + h * 0.42, h * 0.2); c.fill(); c.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 6; i++) c.fillRect(x + hash(i * 3 + x) * w, y + hash(i * 5) * h * 0.4, 1.5, 1.5); c.fillStyle = '#c4a8d8'; c.fillRect(x, y + h * 0.8, w, h); }
  else { c.fillStyle = '#e8524a'; circ(c, x + w / 2, y + h * 0.4, h * 0.2); c.fill(); c.fillStyle = '#ffd25a'; c.fillRect(x + w / 2 - h * 0.2, y + h * 0.38, h * 0.4, 3); c.strokeStyle = INK; c.lineWidth = 1; c.beginPath(); c.moveTo(x + w / 2 - 4, y + h * 0.58); c.lineTo(x + w / 2 - 3, y + h * 0.7); c.moveTo(x + w / 2 + 4, y + h * 0.58); c.lineTo(x + w / 2 + 3, y + h * 0.7); c.stroke(); c.fillStyle = '#8a5a35'; c.fillRect(x + w / 2 - 4, y + h * 0.7, 8, 5); }
  c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w * 0.4, y); c.lineTo(x, y + h * 0.6); c.fill();
  c.restore();
  c.fillStyle = 'rgba(20,8,30,.25)'; c.fillRect(x - 4, y + h + 6, w + 14, 4);
}
// an art-deco patterned carpet runner over the floor (drawn in mid(), cached)
function cometCarpet(c, x1, x2, fl, col, border, bottom = fl + 100) {
  c.fillStyle = '#4a2a1e'; c.fillRect(x1, fl, x2 - x1, bottom - fl);
  c.fillStyle = shade(col, -0.05); c.fillRect(x1, fl + 4, x2 - x1, bottom - fl);
  c.fillStyle = border; c.fillRect(x1, fl + 8, x2 - x1, 6); c.fillRect(x1, fl + 64, x2 - x1, 6);
  c.fillStyle = shade(border, -0.25); c.fillRect(x1, fl + 14, x2 - x1, 2); c.fillRect(x1, fl + 62, x2 - x1, 2);
  c.fillStyle = shade(col, 0.12); for (let x = x1; x < x2; x += 56) { c.beginPath(); c.moveTo(x + 28, fl + 22); c.lineTo(x + 44, fl + 39); c.lineTo(x + 28, fl + 56); c.lineTo(x + 12, fl + 39); c.closePath(); c.fill(); }
  c.fillStyle = hexA6(border, 0.8); for (let x = x1; x < x2; x += 56) { c.beginPath(); c.moveTo(x + 28, fl + 30); c.lineTo(x + 36, fl + 39); c.lineTo(x + 28, fl + 48); c.lineTo(x + 20, fl + 39); c.closePath(); c.fill(); circ(c, x, fl + 39, 3); c.fill(); }
  c.fillStyle = 'rgba(255,240,220,.06)'; for (let i = 0; i < (x2 - x1) / 8; i++) c.fillRect(x1 + hash(i * 1.3) * (x2 - x1), fl + 18 + hash(i * 2.7) * 70, 2, 1);
  c.fillStyle = vgrad(c, fl, fl + 24, ['rgba(20,8,20,.35)', 'rgba(20,8,20,0)']); c.fillRect(x1, fl, x2 - x1, 24);
  c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x1, fl); c.lineTo(x2, fl); c.stroke();
}
// screen-space foreground: dark plush shapes passing along the bottom edge
function cometForeIn(c, seed = 0, col = '#1a1020') {
  const par = 1.35;
  for (let i = -1; i < 4; i++) {
    const k = Math.floor((cam.x * par) / 760) + i, x = k * 760 - cam.x * par + hash(k * 3.1 + seed) * 300, kind = Math.floor(hash(k * 7.7 + seed) * 3);
    const y = H + 8 - cometTrain.bob * 0.4;
    if (x < -200 || x > W + 200) continue;
    if (kind === 0) { // seat back
      rr(c, x - 70, y - 52, 140, 90, 26); c.fillStyle = col; c.fill(); c.strokeStyle = 'rgba(255,200,150,.18)'; c.lineWidth = 3; c.beginPath(); c.arc(x - 44, y - 26, 26, Math.PI, Math.PI * 1.5); c.lineTo(x + 44, y - 52); c.stroke();
      c.fillStyle = 'rgba(255,220,170,.12)'; for (const bx of [-30, 0, 30]) { circ(c, x + bx, y - 30, 2.5); c.fill(); }
    } else if (kind === 1) { // brass stanchion with a velvet rope
      c.fillStyle = col; rr(c, x - 6, y - 70, 12, 80, 4); c.fill(); circ(c, x, y - 74, 10); c.fill();
      c.strokeStyle = 'rgba(255,210,140,.28)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 4, y - 66); c.lineTo(x + 4, y); c.stroke();
      c.strokeStyle = 'rgba(70,10,30,.9)'; c.lineWidth = 7; c.beginPath(); c.moveTo(x, y - 60); c.quadraticCurveTo(x + 90, y - 20, x + 180, y - 60); c.stroke();
    } else { // potted palm silhouette
      c.fillStyle = col; c.beginPath(); c.moveTo(x - 26, y - 34); c.lineTo(x + 26, y - 34); c.lineTo(x + 20, y + 10); c.lineTo(x - 20, y + 10); c.fill();
      for (let j = 0; j < 6; j++) { const a = -Math.PI / 2 + (j - 2.5) * 0.45 + Math.sin(T * 0.8 + j) * 0.02; c.save(); c.translate(x, y - 34); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(30, -12, 64, 0); c.quadraticCurveTo(30, 8, 0, 0); c.fill(); c.restore(); }
    }
  }
}
// the glowing Comet Heart itself
function cometHeart(c, x, y, r, t, dim) {
  const k = dim ? 0.35 : 1;
  cometGlow(c, x, y, r * 3.6, '170,160,255', 0.75 * k);
  cometGlow(c, x, y, r * 2, '200,230,255', 0.5 * k, true);
  c.save(); c.translate(x, y); c.rotate(t * 0.6);
  c.fillStyle = `rgba(255,255,255,${0.3 * k})`; for (let i = 0; i < 6; i++) { c.rotate(TAU / 6); c.beginPath(); c.moveTo(0, 0); c.lineTo(-r * 0.22, -r * 2.3); c.lineTo(r * 0.22, -r * 2.3); c.fill(); }
  c.restore();
  c.beginPath(); for (let i = 0; i < 12; i++) { const a = i * TAU / 12 - Math.PI / 2, d = i % 2 ? r * 0.72 : r; c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } c.closePath();
  const cg = c.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r); cg.addColorStop(0, '#ffffff'); cg.addColorStop(0.5, dim ? '#8a7ab8' : '#c9b8ff'); cg.addColorStop(1, dim ? '#4a3a7a' : '#7a5aff');
  c.fillStyle = cg; c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  // inner facets
  c.strokeStyle = `rgba(255,255,255,${0.45 * k})`; c.lineWidth = 1; c.beginPath(); for (let i = 0; i < 12; i += 2) { const a = i * TAU / 12 - Math.PI / 2; c.moveTo(x, y); c.lineTo(x + Math.cos(a) * r * 0.95, y + Math.sin(a) * r * 0.95); } c.stroke();
  c.fillStyle = 'rgba(255,255,255,.85)'; ell(c, x - r * 0.3, y - r * 0.35, r * 0.22, r * 0.14, -0.6); c.fill();
  if (!dim && Math.sin(t * 3 + x) > 0.6) { c.fillStyle = '#fff'; star(c, x + r * 0.6, y - r * 0.7, r * 0.35, r * 0.08); c.fill(); }
}
function cometMothLogo(c, x, y, s, col = '#ffd25a') {
  c.save(); c.translate(x, y); c.scale(s, s);
  for (const k of [-1, 1]) { c.beginPath(); c.moveTo(0, -2); c.bezierCurveTo(k * 10, -16, k * 22, -12, k * 18, 0); c.bezierCurveTo(k * 16, 6, k * 6, 4, 0, 2); fs(c, col, 1.6); c.beginPath(); c.moveTo(0, 2); c.bezierCurveTo(k * 10, 6, k * 14, 14, k * 8, 16); c.bezierCurveTo(k * 4, 16, k * 1, 10, 0, 4); fs(c, shade(col, -0.15), 1.6); }
  ell(c, 0, 2, 2.5, 8); fs(c, '#5a3a2a', 1.4);
  c.restore();
}

// ============================================================
// Items & evidence
// ============================================================
function cometPaper(c, x, y, w, h, col = '#fdf3d8', rot = 0) { c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(rot); rr(c, -w / 2, -h / 2, w, h, 3); fs(c, col); c.restore(); }
function cometLines(c, x, y, w, n, gap = 7, col = 'rgba(34,28,53,.55)') { c.fillStyle = col; for (let i = 0; i < n; i++) c.fillRect(x, y + i * gap, w - (i % 3) * 8, 3); }
Object.assign(ITEMS, {
  comet_ticket: { name: 'Comet Line Ticket', desc: 'One seat, Fogmoor Junction to Lanternfall. Slightly crumpled from its adventure on the signal tower.', icon(c) { c.save(); c.translate(32, 32); c.rotate(-0.12); rr(c, -28, -16, 56, 32, 4); fs(c, '#ffe7a0'); c.setLineDash([3, 3]); c.beginPath(); c.moveTo(12, -16); c.lineTo(12, 16); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); c.setLineDash([]); c.fillStyle = '#9b7bff'; star(c, 22, 0, 7, 3); c.fill(); c.fillStyle = INK; c.font = '800 9px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('COMET', -8, -3); c.fillText('LINE', -8, 8); c.restore(); } },
  comet_timetable: { name: 'Timetable', desc: 'The Comet Line’s evening timetable. Every stop, to the minute.', read: { title: 'Comet Line — Evening Express', style: 'paper', text: '*Fogmoor Junction* ........ 9:00\n*The Twilight Tunnel* ........ 9:40 to 9:43\n*Cloudbank Viaduct* ........ 9:50\n*Lanternfall* ........ 10:30\nDid you know? The Comet Heart dims to a sleepy ember inside tunnels. The engine coasts through on its own momentum. Do not be alarmed!\nThe Comet Line has never once been late. — Conductor B. Bellweather' }, icon(c) { cometPaper(c, 12, 8, 40, 48, '#e8f0ff', 0.05); c.fillStyle = '#2f2a6a'; c.fillRect(16, 12, 32, 7); cometLines(c, 17, 24, 30, 4, 7); c.fillStyle = '#9b7bff'; star(c, 44, 48, 5, 2); c.fill(); } },
  comet_notebook: { name: 'Case Notebook', desc: 'Your deputy’s notebook. It fills itself in as you investigate. Read it when you’re stuck!', read: () => ({ title: 'Case Notebook: The Missing Comet Heart', style: 'book', text: cometNotebook() }), icon(c) { rr(c, 14, 8, 36, 48, 4); fs(c, '#8a5a3a'); c.fillStyle = '#6a3a2a'; c.fillRect(14, 8, 7, 48); c.fillStyle = '#ffd25a'; star(c, 36, 26, 8, 3.5); c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); c.save(); c.translate(48, 40); c.rotate(0.6); rr(c, -3, -18, 6, 30, 1); fs(c, '#ffd25a', 2); c.beginPath(); c.moveTo(-3, 12); c.lineTo(0, 18); c.lineTo(3, 12); fs(c, '#f2c9a0', 1.5); c.restore(); } },
  comet_menu: { name: 'Dinner Menu', desc: 'A thick paper menu card. The back is blank, smooth paper.', read: { title: 'Tonight in the Dining Car', style: 'letter', text: '*Starters:* Fog Soup (clear). Cloud Puffs.\n*Mains:* Comet Pie with Shooting Peas.\n*Dessert:* Chef Lumpkin’s Famous Cloudberry Soufflé (if the train holds still).\n*Drinks:* Cocoa. More cocoa.' }, icon(c) { cometPaper(c, 14, 8, 36, 48, '#fff8ea', -0.05); c.fillStyle = '#b0405a'; c.fillRect(18, 13, 28, 6); cometLines(c, 19, 25, 26, 4, 7); c.lineWidth = 2.5; c.strokeStyle = '#8a8a9a'; c.beginPath(); c.moveTo(24, 50); c.lineTo(24, 44); c.moveTo(40, 50); c.lineTo(40, 42); c.stroke(); } },
  comet_starcoal: { name: 'Lump of Starcoal', desc: 'Glittery engine fuel. It leaves sparkly smudges on everything it touches. Everything.', icon(c) { c.beginPath(); c.moveTo(14, 40); c.lineTo(22, 20); c.lineTo(40, 14); c.lineTo(52, 30); c.lineTo(46, 48); c.lineTo(26, 52); c.closePath(); fs(c, '#3a2f5a'); c.fillStyle = '#c9b8ff'; for (let i = 0; i < 7; i++) { star(c, 22 + hash(i) * 24, 24 + hash(i + 9) * 22, 3, 1); c.fill(); } } },
  comet_kit: { name: 'Rubbing Kit', desc: 'A blank menu card and a sparkly lump of starcoal. Rub the coal over paper laid on a print and the pattern appears.', icon(c) { cometPaper(c, 8, 12, 40, 44, '#fff8ea', -0.1); c.beginPath(); c.moveTo(34, 42); c.lineTo(40, 28); c.lineTo(52, 26); c.lineTo(58, 38); c.lineTo(52, 50); c.lineTo(40, 52); c.closePath(); fs(c, '#3a2f5a'); c.fillStyle = '#c9b8ff'; star(c, 46, 38, 3, 1); c.fill(); c.strokeStyle = 'rgba(58,47,90,.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(14, 24); c.lineTo(30, 20); c.moveTo(14, 32); c.lineTo(28, 30); c.stroke(); } },
  comet_rubbing: { name: 'Bootprint Rubbing', desc: 'A rubbing of the glittery bootprint from the tender. Look closer to study the pattern.', examine() { openNote({ title: 'The bootprint rubbing', style: 'paper', w: 420, h: 180, draw: (c, w, h) => cometDrawSole(c, w / 2, h / 2, 1.3, true), text: 'A big boot. On the heel: a little crescent moon. On the toe: a wobbly star-shaped patch, like a mended hole.\nIf you could compare it with somebody’s shoes...' }); }, icon(c) { cometPaper(c, 10, 6, 44, 52, '#fff8ea', 0.06); c.save(); c.translate(32, 32); c.scale(0.38, 0.38); cometDrawSole(c, 0, 0, 1, true); c.restore(); } },
  comet_glove: { name: 'Scorched Glove Scrap', desc: 'A torn fingertip of thick, heat-proof glove, scorched black. Snagged on a hook in the tender. It smells of lamp oil.', icon(c) { c.beginPath(); c.moveTo(18, 52); c.lineTo(16, 28); c.quadraticCurveTo(16, 12, 30, 12); c.quadraticCurveTo(44, 12, 44, 28); c.lineTo(46, 52); c.lineTo(40, 46); c.lineTo(34, 54); c.lineTo(28, 46); c.lineTo(22, 54); c.closePath(); fs(c, '#4a4a5a'); c.fillStyle = '#1a1420'; ell(c, 30, 20, 10, 7); c.fill(); c.fillStyle = 'rgba(255,140,80,.6)'; circ(c, 34, 22, 3); c.fill(); c.strokeStyle = '#8a8a9a'; c.lineWidth = 1.5; for (let y = 30; y < 46; y += 6) { c.beginPath(); c.moveTo(20, y); c.lineTo(42, y); c.stroke(); } } },
  comet_trumpet: { name: 'Ear Trumpet', desc: 'A dented brass ear trumpet, engraved: “Property of Gus Grimble. SPEAK UP.”', icon(c) { c.beginPath(); c.moveTo(10, 18); c.quadraticCurveTo(30, 28, 46, 30); c.lineTo(46, 36); c.quadraticCurveTo(30, 38, 10, 50); c.closePath(); fs(c, '#e0b04e'); ell(c, 10, 34, 5, 16); fs(c, '#8a6a3a'); rr(c, 44, 29, 12, 8, 3); fs(c, '#e0b04e', 2); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(20, 26, 18, 3); } },
  comet_passkey: { name: 'Porter’s Passkey', desc: 'Ozzie’s brass passkey. It opens every compartment door on the train.', icon(c) { circ(c, 20, 30, 13); fs(c, '#e0b04e'); circ(c, 20, 30, 5); fs(c, '#3a2f5a', 2); rr(c, 31, 26, 26, 8, 2); fs(c, '#e0b04e'); rr(c, 46, 34, 5, 9, 1); fs(c, '#e0b04e', 2); rr(c, 52, 34, 5, 6, 1); fs(c, '#e0b04e', 2); rr(c, 8, 44, 20, 12, 3); fs(c, '#b0405a', 2); c.fillStyle = '#fff'; c.font = '800 9px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('P', 18, 53); } },
  comet_record: { name: 'Snoring Record', desc: 'Evidence! A gramophone record that plays snoring, over and over. Someone’s alibi was a recording.', read: { title: 'The record’s label', style: 'paper', text: '*RESTFUL SNORES for Weary Travelers*\nSide A: “The Gentle Kitten”\nSide B: “The Contented Walrus” — loops forever!\nProperty of: T. W.' }, icon(c) { circ(c, 32, 32, 24); fs(c, '#221c35'); c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 1.5; for (let r = 10; r < 23; r += 3.5) { circ(c, 32, 32, r); c.stroke(); } circ(c, 32, 32, 9); fs(c, '#ff8fb8', 2); circ(c, 32, 32, 2); c.fillStyle = INK; c.fill(); c.fillStyle = '#fff'; c.font = '800 10px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('z', 46, 14); c.fillText('Z', 53, 8); } },
  comet_telegram: { name: 'Coded Telegram', desc: 'A crumpled telegram draft from Gus’s wastebasket. It’s in code! You need a decoder wheel and today’s key.', read: () => ({ title: 'A crumpled telegram draft', style: 'letter', text: '*COMET LINE TELEGRAPH — 9:15*\n' + cometEncode(COMET_MSG) + '\n(Written in code. You need a decoder wheel.)' }), icon(c) { cometPaper(c, 8, 12, 48, 40, '#ffe7a0', -0.08); c.fillStyle = '#b0405a'; c.fillRect(12, 16, 40, 5); c.fillStyle = INK; c.font = '800 8px monospace'; c.fillText('XQM ZP', 14, 32); c.fillText('KLMB RJ', 14, 42); c.strokeStyle = 'rgba(34,28,53,.3)'; c.lineWidth = 1; c.beginPath(); c.moveTo(14, 22); c.lineTo(50, 50); c.moveTo(48, 20); c.lineTo(20, 48); c.stroke(); } },
  comet_decoded: { name: 'Decoded Telegram', desc: 'Evidence! The secret telegram, decoded. Sent at 9:15, before the tunnel. It names a motive... and a hiding place.', read: { title: 'The decoded telegram (9:15)', style: 'letter', text: 'TO MOTHLIGHT WORKS, LANTERNFALL.\nWILL TAKE THE BIG SPARK IN THE TUNNEL.\nWILL HIDE IT IN GRANNYS LANTERN.\nLANTERN SALES WILL SOAR.\n— MOTH\n(Sent at 9:15. The train reached the tunnel at 9:40.)' }, icon(c) { cometPaper(c, 8, 12, 48, 40, '#ffe7a0', -0.08); c.fillStyle = '#b0405a'; c.fillRect(12, 16, 40, 5); cometLines(c, 14, 26, 34, 3, 7); c.beginPath(); c.moveTo(36, 46); c.lineTo(42, 52); c.lineTo(56, 36); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#4fb06a'; c.stroke(); } },
  comet_wheel: { name: 'Decoder Wheel', desc: 'Pip’s “Junior Conductor” decoder wheel: two letter rings, one turns. Use it to read a coded message.', useAnywhere() { if (has('comet_telegram')) { openPuzzle(cometCipherPuzzle()); return true; } if (has('comet_decoded')) { say([['me', 'I already cracked the telegram. Pip will want this back.']]); return true; } say([['me', 'A decoder wheel! Now I just need something to decode.']]); return true; }, icon(c) { circ(c, 32, 32, 26); fs(c, '#ffe7a0'); circ(c, 32, 32, 17); fs(c, '#9b7bff'); circ(c, 32, 32, 5); fs(c, '#ffd25a', 2); c.fillStyle = INK; c.font = '800 7px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; for (let i = 0; i < 12; i++) { const a = i * TAU / 12; c.fillText('ABCDEFGHIJKL'[i], 32 + Math.cos(a) * 22, 32 + Math.sin(a) * 22); } c.fillStyle = '#fff'; for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + 0.2; c.fillText('MNOPQRST'[i], 32 + Math.cos(a) * 11.5, 32 + Math.sin(a) * 11.5); } c.fillStyle = '#ffd25a'; star(c, 32, 9, 4, 1.6); c.fill(); } },
  comet_chalknote: { name: 'Chalky Note', desc: 'A note covered in chalk dust, found beside the empty cradle.', read: { title: 'A chalky scrap of paper', style: 'paper', text: 'Heart: 7.3 inches across.\nGlow: MAGNIFICENT.\nMeasured at 9:05.\n— O.Q.\n(Do NOT tell the engineer.)' }, icon(c) { cometPaper(c, 10, 14, 44, 36, '#f4f0ff', 0.1); c.fillStyle = 'rgba(255,255,255,.9)'; c.font = '800 12px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('O.Q.', 32, 30); c.fillStyle = 'rgba(160,150,200,.6)'; c.fillText('7.3"', 32, 44); c.fillStyle = 'rgba(255,255,255,.7)'; circ(c, 18, 46, 3); c.fill(); circ(c, 46, 20, 2); c.fill(); } },
  comet_pawn: { name: 'Pawn Ticket', desc: 'A pawnshop ticket that fell behind the Duchess’s hatboxes.', read: { title: 'Perrywinkle’s Pawnshop, Fogmoor', style: 'paper', text: 'Ticket No. 42\nItem: one diamond tiara (the REAL one).\nLoan: 500 coins.\nOwner: M. Vantablossom.\nCollect within 30 days or it’s ours!' }, icon(c) { cometPaper(c, 12, 10, 40, 46, '#f7e3c0', -0.06); c.fillStyle = '#b0405a'; c.font = '800 13px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('42', 32, 28); c.beginPath(); c.moveTo(20, 46); c.lineTo(22, 36); c.lineTo(27, 41); c.lineTo(32, 33); c.lineTo(37, 41); c.lineTo(42, 36); c.lineTo(44, 46); c.closePath(); fs(c, '#ffd25a', 1.5); } },
  comet_playbill: { name: 'Magic Show Playbill', desc: 'A playbill for tonight’s lounge show. The magician’s stage name is “The Midnight Moth.”', read: { title: 'Tonight in the Lounge Car!', style: 'poster', text: '*THE AMAZING VESPER*\nalso known as\n*THE MIDNIGHT MOTH*\nCard tricks! Vanishings! A dove!\n(The dove is a pigeon named Doug.)' }, icon(c) { cometPaper(c, 12, 6, 40, 52, '#2a2050', 0.05); cometMothLogo(c, 32, 26, 0.9, '#c9b8ff'); c.fillStyle = '#ffd25a'; star(c, 20, 14, 3, 1.2); c.fill(); star(c, 44, 46, 3, 1.2); c.fill(); c.fillRect(18, 46, 20, 3); } },
  comet_ode: { name: 'Gloomy Poem', desc: 'A poem left on a dining table, signed “S. Gloam.” It was written BEFORE the theft...', read: { title: 'Ode to a Stolen Light', style: 'letter', text: 'O glowing heart, so bright and fair,\none dark tunnel — and you’re not there.\nThe gloom! The doom! The darkened room!\nThe engine stops. Kaboom. (No boom.)\n— S. Gloam, 8:30 pm' }, icon(c) { cometPaper(c, 12, 8, 38, 48, '#efe6d0', 0.08); cometLines(c, 17, 18, 26, 5, 7, 'rgba(34,28,53,.7)'); c.save(); c.translate(46, 30); c.rotate(0.5); c.beginPath(); c.moveTo(0, -24); c.quadraticCurveTo(8, -6, 0, 18); c.quadraticCurveTo(-6, -4, 0, -24); fs(c, '#221c35', 1.5); c.restore(); } },
  comet_starlog: { name: 'Professor’s Star Log', desc: 'Professor Quibble’s notes from the tunnel, timed to the second.', read: { title: 'Prof. O. Quibble — Star Log', style: 'book', text: '9:05 Measured the Heart. (Shh.)\n9:40:00 Tunnel! Total darkness. Stopwatch started.\n9:40:20 Footsteps below the dome, hurrying FORWARD, toward the engine. Somebody whistling a jolly little tune. A whiff of lamp oil?\n9:41 The magician is whimpering under the piano. Poor dear.\n9:42:10 The same footsteps hurry BACK the other way. Same whistle.\n9:43:00 Out of the tunnel. Lights red. Train stopping. Science ruined.' }, icon(c) { rr(c, 12, 8, 40, 48, 4); fs(c, '#2f5f9a'); c.fillStyle = '#ffd25a'; star(c, 24, 22, 5, 2); c.fill(); star(c, 40, 18, 3, 1.2); c.fill(); star(c, 36, 34, 4, 1.6); c.fill(); circ(c, 32, 46, 7); fs(c, '#fff', 2); c.beginPath(); c.moveTo(32, 46); c.lineTo(32, 41); c.moveTo(32, 46); c.lineTo(36, 46); c.lineWidth = 1.5; c.stroke(); } },
  comet_spoon: { name: 'Polished Spoon', desc: 'Chef Lumpkin’s shiniest silver spoon. You can see your face in it. Upside down.', icon(c) { c.save(); c.translate(32, 32); c.rotate(0.7); ell(c, 0, -14, 10, 14); fs(c, '#dfe6f2'); rr(c, -3, -2, 6, 30, 3); fs(c, '#dfe6f2'); c.fillStyle = 'rgba(255,255,255,.9)'; ell(c, -3, -18, 3, 6); c.fill(); c.restore(); c.fillStyle = '#fff'; star(c, 48, 14, 5, 1.5); c.fill(); } },
  comet_ferret: { name: 'Sir Reginald Fluffington', desc: 'The Duchess’s cloud-ferret, asleep in your backpack. He is snoring. (Real snoring.)', icon(c) { c.save(); c.translate(32, 44); c.scale(0.95, 0.95); cometDrawFerretFace(c, 0, 0); c.restore(); } },
  comet_lens: { name: 'Telescope Lens', desc: 'A beautiful brass-rimmed lens. Engraved: “O.Q.” Sir Fluffington had it in his nest.', icon(c) { circ(c, 32, 32, 22); fs(c, '#d9ae55', 3); circ(c, 32, 32, 16); fs(c, '#a9dcf2', 2.5); c.fillStyle = 'rgba(255,255,255,.75)'; ell(c, 26, 25, 6, 3.5, -0.6); c.fill(); c.fillStyle = INK; c.font = '800 9px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('O.Q.', 32, 52); } },
  comet_page: { name: 'Lost Manuscript Page', desc: 'A page from Silas Gloam’s secret manuscript. Read it. You won’t believe it.', read: { title: 'Page 12', style: 'book', text: '...and Bunny Bumblefoot hopped through the sunny meadow, twirling her daisy.\n“What a perfectly lovely day!” she sang, and she shared her carrots with EVERYONE.\nThe sun smiled. The clouds smiled. Even the grumpy badger smiled a tiny bit.\nTHE END.' }, icon(c) { cometPaper(c, 12, 8, 40, 48, '#fffdf2', -0.06); cometLines(c, 17, 16, 30, 3, 7); c.fillStyle = '#fff'; ell(c, 32, 44, 8, 7); fs(c, '#fff', 2); ell(c, 28, 33, 2.5, 7); fs(c, '#fff', 2); ell(c, 36, 33, 2.5, 7); fs(c, '#fff', 2); c.fillStyle = INK; circ(c, 30, 43, 1.2); c.fill(); circ(c, 34, 43, 1.2); c.fill(); c.fillStyle = '#ff8fb8'; circ(c, 32, 46, 1.5); c.fill(); } },
  comet_net: { name: 'Starcatcher Net', desc: 'Professor Quibble’s net for catching falling sparks of stardust. Long handle, very fine mesh.', icon(c) { c.lineWidth = 5; c.strokeStyle = INK; c.beginPath(); c.moveTo(10, 56); c.lineTo(34, 30); c.stroke(); c.lineWidth = 3; c.strokeStyle = '#a0623d'; c.stroke(); ell(c, 42, 20, 14, 12, -0.7); fs(c, 'rgba(220,230,255,.6)', 3); c.strokeStyle = 'rgba(34,28,53,.4)'; c.lineWidth = 1; for (let i = -10; i <= 10; i += 5) { c.beginPath(); c.moveTo(30 + i, 10); c.lineTo(52 + i, 32); c.stroke(); } c.fillStyle = '#ffd25a'; star(c, 52, 8, 4, 1.5); c.fill(); } },
  comet_heart: { name: 'The Comet Heart', desc: 'The glowing heart of the Comet Line. Warm, humming and very, very bright. Put it back in the engine!', icon(c, t) { cometHeart(c, 32, 32, 15, t || 0); } },
});
recipe('comet_menu', 'comet_starcoal', 'comet_kit', 'You lay the blank side of the menu flat and hold the starcoal ready. A perfect rubbing kit! Now use it on a print.');

// the sole pattern of the culprit's boots (rubbing + shoes)
function cometDrawSole(c, x, y, s, rubbing) {
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(-Math.PI / 2);
  const ink = rubbing ? 'rgba(58,47,90,.85)' : INK;
  c.beginPath(); c.moveTo(-14, 50); c.quadraticCurveTo(-24, 0, -18, -36); c.quadraticCurveTo(0, -62, 18, -36); c.quadraticCurveTo(24, 0, 14, 50); c.quadraticCurveTo(0, 62, -14, 50); c.closePath();
  if (rubbing) { c.fillStyle = 'rgba(58,47,90,.25)'; c.fill(); c.lineWidth = 3; c.strokeStyle = ink; c.stroke(); } else fs(c, '#5a4a3a');
  c.strokeStyle = ink; c.lineWidth = 2; for (let yy = -30; yy < 20; yy += 8) { c.beginPath(); c.moveTo(-14, yy); c.lineTo(14, yy); c.stroke(); }
  // crescent moon heel
  c.fillStyle = rubbing ? 'rgba(58,47,90,.9)' : '#ffd25a'; c.beginPath(); c.arc(0, 38, 10, 0, TAU); c.arc(4, 35, 8, 0, TAU, true); c.fill();
  // star patch on the toe
  c.save(); c.translate(0, -40); c.rotate(Math.PI / 2); star(c, 0, 0, 9, 4); c.fillStyle = rubbing ? 'rgba(58,47,90,.9)' : '#9b7bff'; c.fill(); c.restore();
  if (rubbing) { c.fillStyle = 'rgba(201,184,255,.8)'; for (let i = 0; i < 14; i++) { star(c, -16 + hash(i) * 32, -50 + hash(i + 3) * 100, 2.5, 1); c.fill(); } }
  c.restore();
}
function cometDrawFerretFace(c, x, y) {
  c.save(); c.translate(x, y);
  for (const k of [-1, 1]) { circ(c, k * 14, -24, 6); fs(c, '#fff8f0'); circ(c, k * 14, -24, 3); fs(c, '#ffc0d0', 1.5); }
  ell(c, 0, -10, 20, 16); fs(c, '#fff8f0');
  for (const [dx, dy, r] of [[-6, -24, 5], [0, -26, 5.5], [6, -24, 5]]) { circ(c, dx, dy, r); c.fillStyle = '#fffdf8'; c.fill(); }
  for (const k of [-1, 1]) { circ(c, k * 16, -6, 5); c.fillStyle = '#fffdf8'; c.fill(); c.fillStyle = 'rgba(255,140,170,.35)'; ell(c, k * 12, -6, 4, 2.5); c.fill(); }
  for (const k of [-1, 1]) { circ(c, k * 7, -12, 2.6); c.fillStyle = INK; c.fill(); c.fillStyle = '#fff'; circ(c, k * 7 + 0.9, -13, 0.9); c.fill(); }
  circ(c, 0, -5, 3); fs(c, '#ff8fb8', 1.5); c.fillStyle = 'rgba(255,255,255,.7)'; circ(c, -0.8, -5.8, 0.9); c.fill();
  c.strokeStyle = 'rgba(34,28,53,.5)'; c.lineWidth = 1; for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 4, -4); c.lineTo(k * 16, -6); c.moveTo(k * 4, -3); c.lineTo(k * 15, 0); c.stroke(); }
  circ(c, 9, -12, 5); c.fillStyle = 'rgba(200,230,255,.25)'; c.fill(); c.lineWidth = 1.5; c.strokeStyle = '#d9ae55'; c.stroke();
  c.strokeStyle = '#d9ae55'; c.lineWidth = 1; c.beginPath(); c.moveTo(13, -9); c.quadraticCurveTo(18, 0, 12, 6); c.stroke();
  c.restore();
}

// ---------- the coded telegram ----------
const COMET_MSG = 'TO MOTHLIGHT WORKS LANTERNFALL. WILL TAKE THE BIG SPARK IN THE TUNNEL. WILL HIDE IT IN GRANNYS LANTERN. LANTERN SALES WILL SOAR. MOTH';
const COMET_KEY = 7; // star -> H
function cometEncode(s, k = COMET_KEY) { return s.replace(/[A-Z]/g, (ch) => String.fromCharCode(65 + cmod(ch.charCodeAt(0) - 65 - k, 26))); }
function cometDecode(s, r) { return s.replace(/[A-Z]/g, (ch) => String.fromCharCode(65 + cmod(ch.charCodeAt(0) - 65 + r, 26))); }

// ============================================================
// Journal: goal + quests
// ============================================================
const cometProofScene = () => F('comet_print_matched') || F('comet_glove_matched');
function cometProofCount() { return (cometProofScene() ? 1 : 0) + (has('comet_record') ? 1 : 0) + (has('comet_decoded') ? 1 : 0); }
function cometGoal() {
  if (!F('comet_departed')) {
    if (has('comet_ticket')) return 'Show your ticket to the conductor (Backpack → Use).';
    return F('comet_ticket_hunt') ? 'Your ticket blew onto the signal tower! Climb up for it.' : 'Get a ticket from the booth on the platform.';
  }
  if (F('comet_done')) return 'Case closed! Try the bonus quests in your Journal.';
  if (F('comet_restarted')) return 'Talk to Conductor Bellweather on the platform.';
  if (F('comet_claw_done')) return F('comet_heart_placed') ? 'Turn the conduit tiles to reconnect the power coupling.' : 'Climb into the cab and put the Heart in its cradle.';
  if (F('comet_caught')) return 'Beat the claw! When it’s stuck, Comet Dash (Q) into it.';
  if (F('comet_accused')) return scene?.id === 'comet_roof' ? 'Chase Wickery to the engine or return through the dome hatch.' : 'See Bellweather in the lounge to divert the mail, or climb onto the roof.';
  if (!F('comet_saw_cradle')) return 'Inspect the crime scene: the locomotive cab, far right.';
  if (F('comet_board_go') && !F('comet_boarders_done')) return 'Pirates! Stop them at the dining car’s front coupling.';
  const sc = cometProofScene(), al = has('comet_record'), mo = has('comet_decoded');
  if (F('comet_boarders_done') && !F('comet_morse_done')) {
    if (!F('comet_gus_hears')) return 'Gus reads Morse, but can’t hear. Find his ear trumpet.';
    if (!has('comet_morsetape')) return 'Ask Gus in the caboose about the ship’s blinking lamp.';
    return 'Decode Gus’s Morse tape (Backpack → tape → Use).';
  }
  if (cometPostActive()) return cometPostGoal();
  if (cometReady()) return 'Tell Conductor Bellweather in the lounge who did it!';
  if (!sc) {
    if (has('comet_rubbing')) return 'Compare the rubbing with the shoes in the sleeper car.';
    if (has('comet_kit')) return 'Use the rubbing kit on the tender’s bootprints.';
    if (has('comet_glove')) return F('comet_c_unlocked') ? 'Find the glove your scorched scrap was torn from.' : F('comet_saw_prints') ? 'Copy the bootprints (menu + starcoal), or find the torn glove.' : 'Whose glove is the scorched scrap from? Search and ask around.';
    return F('comet_saw_prints') ? 'Combine the menu and starcoal into a rubbing kit.' : 'Search the tender for clues to the thief.';
  }
  if (!al) return !F('comet_q_wick_alibi') ? 'Ask every suspect where they were in the tunnel.' : F('comet_c_unlocked') ? 'Search compartment C in the sleeper car.' : has('comet_passkey') ? 'Unlock compartment C with the porter’s passkey.' : 'Find Ozzie’s passkey in the baggage car.';
  if (!F('comet_gus_hears')) return 'Gus in the caboose can’t hear. Find his ear trumpet.';
  return !has('comet_telegram') ? 'Ask Gus about telegrams, then check his wastebasket.' : !has('comet_wheel') ? 'Get Pip’s decoder wheel from the Lost & Found.' : 'Decode the telegram with Pip’s decoder wheel.';
}
function cometQuests() {
  const hears = F('comet_gus_hears');
  const q = [
    { name: 'Board the Comet Line', done: F('comet_departed'), hint: 'Find a ticket and show it to the conductor.' },
    { name: 'Inspect the empty cradle', done: F('comet_saw_cradle'), hint: 'The locomotive cab is at the very front.' },
    { name: 'Proof: the thief was at the scene', done: cometProofScene(), hint: F('comet_saw_cradle') ? 'Look for what the thief left in the tender. Match a trace to its owner.' : 'What evidence might the thief have left behind?' },
    { name: 'Proof: a broken alibi', done: has('comet_record'), hint: 'Who was “asleep” during the tunnel? Ask everyone, then check their stories.' },
    { name: 'Proof: the motive', done: has('comet_decoded'), hint: has('comet_telegram') ? 'The telegram is in code. You need a decoder wheel and the key of the day.' : hears ? 'Gus sent a telegram for someone before the theft. Ask him about it.' : F('comet_gus_asked') ? 'Gus sent a telegram for someone tonight, but he can’t hear your questions. Find his ear trumpet first.' : 'Did anybody send a message tonight? Old Gus runs the telegraph in the caboose, at the very back.' },
  ];
  // Gus has to hear you before he can help with the telegram or the signal: a main step, shown once it matters
  if (F('comet_gus_asked') || has('comet_trumpet') || hears || F('comet_boarders_done')) q.push({ name: 'Find Gus’s ear trumpet', done: hears, hint: has('comet_trumpet') ? 'You have it! Take it to Gus in the caboose (Backpack → Use).' : F('comet_gus_asked') ? 'Gus dropped it up front, somewhere in the tender. Without it he can’t answer a single question.' : 'Old Gus in the caboose can’t hear a thing without it. Ask him where he lost it.' });
  if (F('comet_board_go')) q.push({ name: 'Stop the boarders', done: F('comet_boarders_done'), hint: 'Free all three grappling hooks at the dining car’s front coupling. Bramble is very polite. Brine is not.' });
  if (F('comet_boarders_done')) q.push({ name: 'Decode the cloud-ship’s signal', done: F('comet_morse_done'), hint: !hears ? 'Gus in the caboose reads Morse, but he can’t hear you ask. Find his ear trumpet first.' : !has('comet_morsetape') ? 'Ask Gus in the caboose about the ship’s blinking lamp.' : 'Gus copied the blinking lamp onto telegraph tape. Each group of dots and dashes is one letter: look it up on his chart.' });
  if (cometPostActive() || F('comet_post_done')) q.push({ name: 'Put Buttonhook back on the map', done: F('comet_post_done'), hint: cometPostGoal() });
  q.push({ name: 'Name the thief', done: F('comet_accused'), hint: F('comet_board_go') ? 'Tell the conductor when you have all three proofs and know what the cloud-ship’s lamp is saying.' : 'Tell the conductor when you have all three proofs.' });
  if (F('comet_accused')) q.push({ name: F('comet_mailed') ? 'Special delivery' : 'Intercept Wickery', done: F('comet_caught'), hint: 'Ask Bellweather to open the mail controls, or take the roof hatch and chase Wickery. Duck under signs and drop into gaps at tunnels.' });
  if (F('comet_caught') && !F('comet_mailed')) q.push({ name: 'Beat the Grabber Claw', done: F('comet_claw_done'), hint: 'Dodge its grab. When it’s stuck, Comet Dash (Q) into the glowing bolt.' });
  q.push({ name: 'Restart the Comet Line', done: F('comet_restarted'), hint: 'Put the Heart back and reconnect the engine’s power coupling.' });
  if (F('comet_restarted')) q.push({ name: 'Return the missing post', done: F('comet_done'), hint: 'Talk to the conductor at Lanternfall. The mailbags are still sealed.' });
  q.push(
    { name: 'Side quest: Sir Fluffington’s escape', done: F('comet_ferret_done'), hint: F('comet_ferret_asked') ? 'A cloud-ferret loves shiny things. Where would he hide?' : 'The Duchess seems upset about something.' },
    { name: 'Side quest: The Professor’s lens', done: F('comet_lens_done'), hint: F('comet_lens_asked') ? 'Her telescope lens went missing. Who likes shiny things?' : 'Visit the observation dome.' },
    { name: 'Side quest: Gloam’s missing page', done: F('comet_page_done'), hint: F('comet_page_asked') ? 'A page of his manuscript blew away somewhere in the lounge.' : 'The gloomy poet in the dining car looks gloomier than usual.' },
    { name: 'Side quest: Pip’s decoder wheel', done: F('comet_wheel_back'), hint: 'Give Pip his wheel back when you’re done with it.' },
  );
  return q;
}
function cometNotebook() {
  const L = ['*The crime:* The Comet Heart vanished from the engine while the train was in the dark Twilight Tunnel (9:40 to 9:43). The thief must have walked to the engine and back in the dark.'];
  const s = (n, claim, asked, chk) => L.push(`*${n}:* ` + (F(asked) ? claim : '(not questioned yet)') + (chk || ''));
  s('Duchess Marigold', 'In her compartment (A), wearing a cucumber face mask.', 'comet_q_duch_alibi', F('comet_al_duchess') ? ' ✓ Ozzie brought her cucumbers at 9:41.' : '');
  s('Professor Quibble', 'In the observation dome, timing the tunnel.', 'comet_q_prof_alibi', F('comet_al_prof') ? ' ✓ Her star log is timed to the second.' : '');
  s('Silas Gloam', 'In the dining car, writing poems and drinking cocoa.', 'comet_q_gloam_alibi', F('comet_al_gloam') ? ' ✓ Chef served him cocoa all through the tunnel.' : '');
  s('Captain Rook', 'Playing cards with Chef in the dark dining car.', 'comet_q_rook_alibi', F('comet_al_rook') ? ' ✓ Chef was holding his hand of cards.' : '');
  s('The Amazing Vesper', 'Doing a magic show in the lounge.', 'comet_q_vesp_alibi', F('comet_al_vesper') ? ' ✓ The Professor heard her under the piano the whole time.' : '');
  s('Mr. Wickery', 'Asleep in compartment C. “Everyone heard me snore!”', 'comet_q_wick_alibi', has('comet_record') ? ' ✗ BROKEN! The snoring was a looping gramophone record!' : F('comet_snore_odd') ? ' ? The Duchess says the snore repeated exactly, over and over...' : '');
  L.push('*Proof — at the scene:* ' + (F('comet_print_matched') ? 'The glittery bootprint matches the boots outside compartment C. ✓' : F('comet_glove_matched') ? 'The glove scrap matches the glove in Wickery’s sample case. ✓' : has('comet_rubbing') ? 'Bootprint rubbing taken. Whose shoes match?' : has('comet_glove') ? 'A scorched glove scrap. Whose glove is it from?' : '—'));
  L.push('*Proof — broken alibi:* ' + (has('comet_record') ? 'The snoring record from compartment C. ✓' : '—'));
  L.push('*Proof — motive:* ' + (has('comet_decoded') ? 'The decoded telegram, sent at 9:15, before the tunnel: “Will take the big spark... Lantern sales will soar.” ✓' : has('comet_telegram') ? 'A coded telegram. Decode it!' : '—'));
  const ship = [];
  if (F('comet_hook')) ship.push('At Fogmoor, a pirate cloud-ship with a winged envelope shone a searchlight on the engine. Someone in the SLEEPER car blinked a lantern back at it.');
  if (F('comet_boarders_done')) ship.push('Two pirates, Bramble & Brine, tried to unhook the dining car. Someone hired them by the hour.');
  if (F('comet_morse_done')) ship.push('The ship’s lamp signal, decoded: “TO MOTH: CARGO AT VIADUCT.” So the pirates have a helper on board called MOTH. Who signs things “MOTH”?');
  if (F('comet_post')) L.push('*Undeliverable mail:* ' + cometPostGoal());
  if (ship.length) L.push('*The cloud-ship:* ' + ship.join(' '));
  return L.join('\n');
}

// A looping question menu. qs: [{ id, q, a: lines | () => lines, when?: () => bool }]
function cometMenu(who, qs, bye) {
  const menu = () => {
    const open = qs.filter((x) => (!x.when || x.when()) && (x.again || !F('comet_q_' + x.id)));
    const ch = open.slice(0, 5).map((x) => [x.q, [() => setF('comet_q_' + x.id), ...(typeof x.a === 'function' ? x.a() : x.a), () => say([menu()])]]);
    ch.push([open.length ? 'That’s all for now.' : 'Nothing new to ask. Thanks!', bye ? [[who, bye]] : []]);
    return { choices: ch };
  };
  return menu();
}
function cometSecretToast() { const n = Object.keys(S.collected).filter((k) => k.startsWith('secret_comet')).length; toast(`Secret found! ${n} of ${ISLANDS.comet.secrets} on this island`); sfx('secret'); }
// a sparkly comet charm, used for secrets
function cometCharm(c, t) {
  const g = c.createRadialGradient(0, 0, 0, 0, 0, 34); g.addColorStop(0, 'rgba(201,184,255,.8)'); g.addColorStop(1, 'rgba(201,184,255,0)'); c.fillStyle = g; circ(c, 0, 0, 34); c.fill();
  c.save(); c.rotate(Math.sin(t * 2) * 0.2);
  c.fillStyle = 'rgba(155,123,255,.7)'; c.beginPath(); c.moveTo(-4, -6); c.quadraticCurveTo(-18, -14, -28, -22); c.quadraticCurveTo(-16, -4, -4, 6); c.fill();
  star(c, 0, 0, 12, 5); fs(c, '#ffd25a', 2.5); circ(c, 0, 0, 3.5); fs(c, '#9b7bff', 1.5);
  c.restore();
  if (Math.sin(t * 5) > 0.7) { c.fillStyle = '#fff'; star(c, 12, -12, 5, 1.4); c.fill(); }
}

// ============================================================
// Helpers for people & time
// ============================================================
function cometActor(sid, name) { return (SCENES[sid].actors || []).find((a) => a.name === name); }
function cometTime() {
  const n = getF('comet_clock', 0) + 1; S.flags.comet_clock = n;
  const mins = 47 + n * 2, h = 9 + Math.floor(mins / 60), m = mins % 60;
  const bits = ['and a smidge', 'and a half', 'and a quarter', 'precisely', 'and a hiccup', 'and three-quarters', 'and a whisker'];
  return { str: `${h}:${String(m).padStart(2, '0')} ${bits[n % bits.length]}`, late: mins - 43 };
}
function cometLateLine() {
  const t = cometTime();
  return rnd([`It is now ${t.str}. We are ${t.late} minutes late. I may faint.`, `The time is ${t.str}. ${t.late} minutes late! The Comet Line has NEVER been late!`, `*checks watch* ${t.str}. *checks it again* Still ${t.str}. Oh, the shame.`]);
}

// ============================================================
// Exterior train art (platform, roof, cards)
// ============================================================
function cometWheel(c, x, y, r, rot = 0) {
  circ(c, x, y, r); fs(c, '#2e2840', 2.5);
  circ(c, x, y, r - 3); c.lineWidth = 2; c.strokeStyle = '#4a4260'; c.stroke();
  c.strokeStyle = '#6a6286'; c.lineWidth = Math.max(1, r * 0.14); c.beginPath(); for (let i = 0; i < 8; i++) { const a = rot + i * TAU / 8; c.moveTo(x + Math.cos(a) * r * 0.25, y + Math.sin(a) * r * 0.25); c.lineTo(x + Math.cos(a) * (r - 4), y + Math.sin(a) * (r - 4)); } c.stroke();
  circ(c, x, y, r * 0.3); fs(c, '#d9ae55', 1.5); c.fillStyle = 'rgba(255,255,255,.5)'; circ(c, x - r * 0.08, y - r * 0.1, r * 0.1); c.fill();
}
function cometBogie(c, bx, bot, r = 12, rot = 0) {
  rr(c, bx - 34, bot - 6, 68, 12, 4); fs(c, '#2a2438', 2);
  for (const k of [-16, 16]) cometWheel(c, bx + k, bot + 4, r, rot);
  c.strokeStyle = '#8a8aa8'; c.lineWidth = 2; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(bx - 10, bot - 4 + i * 3); c.quadraticCurveTo(bx, bot + i * 3, bx + 10, bot - 4 + i * 3); c.stroke(); }
  rr(c, bx - 6, bot - 2, 12, 10, 2); fs(c, '#4a4260', 1.5);
}
function cometCarSide(c, x, w, top, bot, o = {}) {
  const col = o.col || '#4a3a8a', lit = !o.dark;
  // gangway bellows
  for (const gx of [x - 9, x + w + 1]) { rr(c, gx, top + 40, 8, bot - top - 60, 2); fs(c, '#2a2438', 2); c.strokeStyle = '#4a4260'; c.lineWidth = 1.5; for (let y = top + 46; y < bot - 24; y += 7) { c.beginPath(); c.moveTo(gx + 1, y); c.lineTo(gx + 7, y); c.stroke(); } }
  // underframe: truss rods and battery box
  c.fillStyle = '#1e1830'; c.fillRect(x + 10, bot - 16, w - 20, 16);
  c.strokeStyle = '#3a3350'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 70, bot - 4); c.lineTo(x + w * 0.35, bot + 8); c.lineTo(x + w * 0.65, bot + 8); c.lineTo(x + w - 70, bot - 4); c.stroke();
  if (w > 200) { rr(c, x + w / 2 - 24, bot - 4, 48, 14, 2); fs(c, '#2e2840', 2); }
  // body
  c.beginPath(); c.moveTo(x, bot - 14); c.lineTo(x, top + 26); c.quadraticCurveTo(x, top, x + 26, top); c.lineTo(x + w - 26, top); c.quadraticCurveTo(x + w, top, x + w, top + 26); c.lineTo(x + w, bot - 14); c.closePath(); fs(c, col, 3);
  c.save(); c.clip();
  c.fillStyle = vgrad(c, top, bot, ['rgba(255,240,255,.12)', 'rgba(255,240,255,0)', 'rgba(10,0,30,.25)']); c.fillRect(x, top, w, bot - top);
  c.fillStyle = shade(col, -0.22); c.fillRect(x, bot - 46, w, 32);
  c.strokeStyle = shade(col, -0.25); c.lineWidth = 1.5; for (let px = x + 60; px < x + w - 20; px += 92) { c.beginPath(); c.moveTo(px, top + 36); c.lineTo(px, bot - 50); c.stroke(); }
  c.fillStyle = shade(col, -0.3); for (let px = x + 8; px < x + w; px += 12) { circ(c, px, top + 40, 1.2); c.fill(); circ(c, px, bot - 52, 1.2); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(x + 4, top + 4, w - 8, 3);
  c.restore();
  // roof with ventilators
  c.beginPath(); c.moveTo(x - 6, top + 10); c.quadraticCurveTo(x + w / 2, top - 22, x + w + 6, top + 10); c.lineTo(x + w + 6, top + 18); c.lineTo(x - 6, top + 18); c.closePath(); fs(c, '#2f2550', 3);
  c.strokeStyle = 'rgba(200,190,255,.25)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 10, top + 6); c.quadraticCurveTo(x + w / 2, top - 14, x + w - 10, top + 6); c.stroke();
  if (!o.dome) for (let vx = x + 50; vx < x + w - 40; vx += 80) { const vy = top + 8 - Math.sin(((vx - x) / w) * Math.PI) * 16; rr(c, vx - 9, vy - 9, 18, 9, 4); fs(c, '#3a3060', 1.5); }
  // gold pinstripes
  c.fillStyle = '#ffd25a'; c.fillRect(x + 2, top + 30, w - 4, 4); c.fillRect(x + 2, bot - 50, w - 4, 4);
  c.fillStyle = '#c99a3a'; c.fillRect(x + 2, top + 36, w - 4, 1.5); c.fillRect(x + 2, bot - 44, w - 4, 1.5);
  // windows
  const n = o.wins ?? Math.max(2, Math.floor((w - 40) / 62)), ww = 42, gap = (w - n * ww) / (n + 1);
  for (let i = 0; i < n; i++) {
    const wx = x + gap + i * (ww + gap), wy = top + 46;
    rr(c, wx - 3, wy - 3, ww + 6, 62, 12); fs(c, '#c9a24a', 2);
    rr(c, wx, wy, ww, 56, 10); fs(c, lit ? '#ffe2a0' : '#2a2050', 2);
    if (lit) {
      c.save(); rr(c, wx, wy, ww, 56, 10); c.clip();
      const g = c.createLinearGradient(0, wy, 0, wy + 56); g.addColorStop(0, 'rgba(255,250,220,.5)'); g.addColorStop(1, 'rgba(255,130,80,.42)'); c.fillStyle = g; c.fillRect(wx, wy, ww, 56);
      c.fillStyle = 'rgba(255,255,240,.8)'; c.beginPath(); c.moveTo(wx + ww / 2 - 6, wy + 8); c.lineTo(wx + ww / 2 + 6, wy + 8); c.lineTo(wx + ww / 2 + 9, wy + 14); c.lineTo(wx + ww / 2 - 9, wy + 14); c.fill();
      if (o.people && hash(i * 7 + x) > 0.35) { c.fillStyle = 'rgba(70,30,80,.6)'; const hx = wx + ww / 2 + (hash(i + x) - 0.5) * 10; circ(c, hx, wy + 30, 9); c.fill(); rr(c, wx + 6, wy + 39, ww - 12, 22, 7); c.fill(); if (hash(i * 3 + x) > 0.6) { rr(c, hx - 11, wy + 18, 22, 5, 2); c.fill(); rr(c, hx - 6, wy + 10, 12, 9, 2); c.fill(); } }
      c.fillStyle = shade(o.curtain || '#b0405a', 0); c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + 9, wy); c.quadraticCurveTo(wx + 5, wy + 30, wx + 10, wy + 56); c.lineTo(wx, wy + 56); c.fill(); c.beginPath(); c.moveTo(wx + ww, wy); c.lineTo(wx + ww - 9, wy); c.quadraticCurveTo(wx + ww - 5, wy + 30, wx + ww - 10, wy + 56); c.lineTo(wx + ww, wy + 56); c.fill();
      c.restore();
    }
    c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(wx + 6, wy + 8, 3, 28);
  }
  if (o.label) cometLabel(c, o.label, x + w / 2, bot - 30, 11, '#ffd25a', '#221c35');
  else if (w > 120) { c.fillStyle = '#ffd25a'; star(c, x + w / 2, bot - 30, 8, 3.5); c.fill(); c.lineWidth = 1.5; c.strokeStyle = INK; c.stroke(); }
  if (o.door != null) {
    rr(c, o.door - 24, top + 38, 48, bot - top - 52, 6); fs(c, shade(col, 0.15), 2.5);
    rr(c, o.door - 15, top + 50, 30, 42, 8); fs(c, lit ? '#ffe2a0' : '#2a2050', 2);
    for (const k of [-30, 30]) { rr(c, o.door + k - 2, top + 60, 4, bot - top - 90, 2); fs(c, '#d9ae55', 1.5); }
    rr(c, o.door - 22, bot - 12, 44, 8, 2); fs(c, '#8a8aa8', 2);
  }
  if (o.dome) { // glass observation dome
    const dx = x + w * 0.26, dw = w * 0.48;
    c.beginPath(); c.moveTo(dx, top + 6); c.quadraticCurveTo(dx + dw / 2, top - 74, dx + dw, top + 6); c.closePath();
    c.fillStyle = 'rgba(160,190,255,.4)'; c.fill();
    c.save(); c.clip(); const g = c.createLinearGradient(0, top - 50, 0, top + 6); g.addColorStop(0, 'rgba(255,240,200,.1)'); g.addColorStop(1, 'rgba(255,210,150,.45)'); c.fillStyle = g; c.fillRect(dx, top - 60, dw, 70);
    c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.moveTo(dx + dw * 0.2, top + 6); c.lineTo(dx + dw * 0.3, top - 40); c.lineTo(dx + dw * 0.36, top - 40); c.lineTo(dx + dw * 0.28, top + 6); c.fill(); c.restore();
    c.beginPath(); c.moveTo(dx, top + 6); c.quadraticCurveTo(dx + dw / 2, top - 74, dx + dw, top + 6); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    c.strokeStyle = '#d9ae55'; c.lineWidth = 2.5; for (let i = 1; i < 6; i++) { const px = dx + dw * i / 6; c.beginPath(); c.moveTo(px, top + 6); c.lineTo(dx + dw / 2 + (px - dx - dw / 2) * 0.3, top - 32); c.stroke(); }
    c.beginPath(); c.moveTo(dx + 8, top - 10); c.quadraticCurveTo(dx + dw / 2, top - 46, dx + dw - 8, top - 10); c.stroke();
  }
  if (o.cupola) { rr(c, x + w * 0.35, top - 40, w * 0.3, 44, 6); fs(c, col, 3); rr(c, x + w * 0.38, top - 32, w * 0.24, 22, 4); fs(c, lit ? '#ffe2a0' : '#2a2050', 2); rr(c, x + w * 0.33, top - 46, w * 0.34, 8, 3); fs(c, '#2f2550', 2); }
  for (const bx of [x + 40, x + w - 40]) cometBogie(c, bx, bot, 12, o.rot || 0);
}
// the Heart porthole position on a loco drawn with cometLocoSide
function cometLocoHeartPos(x, w, top) { return [x + w * 0.45, top + 66]; }
function cometLocoSide(c, x, w, top, bot, t, o = {}) {
  // a streamlined art-deco engine, nose pointing right
  c.fillStyle = '#1e1830'; c.fillRect(x + 10, bot - 16, w - 40, 16);
  c.beginPath(); c.moveTo(x, bot - 14); c.lineTo(x, top + 20); c.quadraticCurveTo(x, top, x + 24, top); c.lineTo(x + w * 0.55, top);
  c.quadraticCurveTo(x + w * 0.95, top + 6, x + w, bot - 60); c.lineTo(x + w + 18, bot - 14); c.closePath(); fs(c, '#3a2f7a', 3);
  c.save(); c.clip();
  c.fillStyle = vgrad(c, top, bot, ['rgba(255,240,255,.14)', 'rgba(255,240,255,0)', 'rgba(10,0,30,.3)']); c.fillRect(x, top, w + 20, bot - top);
  c.strokeStyle = 'rgba(20,10,50,.35)'; c.lineWidth = 2; for (let px = x + w * 0.3; px < x + w; px += w * 0.12) { c.beginPath(); c.moveTo(px, top); c.lineTo(px + 6, bot); c.stroke(); }
  c.fillStyle = 'rgba(20,10,50,.4)'; for (let px = x + 8; px < x + w; px += 11) { circ(c, px, top + 12, 1.2); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,.2)'; c.beginPath(); c.moveTo(x + 20, top + 6); c.lineTo(x + w * 0.6, top + 6); c.quadraticCurveTo(x + w * 0.85, top + 12, x + w * 0.92, top + 40); c.lineTo(x + w * 0.88, top + 40); c.quadraticCurveTo(x + w * 0.8, top + 16, x + w * 0.58, top + 12); c.lineTo(x + 20, top + 12); c.fill();
  c.restore();
  // cab windows
  rr(c, x + 15, top + 19, 52, 52, 12); fs(c, '#c9a24a', 2);
  rr(c, x + 18, top + 22, 46, 46, 10); fs(c, o.dark ? '#2a2050' : '#ffe2a0', 2.5);
  if (!o.dark) { c.save(); rr(c, x + 18, top + 22, 46, 46, 10); c.clip(); c.fillStyle = 'rgba(255,140,80,.3)'; c.fillRect(x + 18, top + 46, 46, 22); c.fillStyle = 'rgba(70,30,80,.55)'; circ(c, x + 44, top + 50, 8); c.fill(); rr(c, x + 34, top + 56, 20, 14, 5); c.fill(); c.restore(); }
  c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(x + 24, top + 28, 3, 26);
  // the Heart window (porthole)
  const [hx, hy] = cometLocoHeartPos(x, w, top);
  circ(c, hx, hy, 30); fs(c, '#221c35', 3);
  if (o.noHeart || o.static) { circ(c, hx, hy, 24); fs(c, '#1a1430', 2); if (o.static && !o.noHeart) cometGlow(c, hx, hy, 30, '150,130,255', 0.5); }
  else cometHeart(c, hx, hy, 13, t, o.dim);
  circ(c, hx, hy, 30); c.lineWidth = 6; c.strokeStyle = '#d9ae55'; c.stroke();
  c.fillStyle = INK; for (let i = 0; i < 10; i++) { const a = i * TAU / 10; circ(c, hx + Math.cos(a) * 30, hy + Math.sin(a) * 30, 1.6); c.fill(); }
  // gold speed stripes
  c.strokeStyle = INK; c.lineWidth = 7; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x + 4, bot - 54 + i * 12); c.lineTo(x + w * 0.88 + i * 6, bot - 54 + i * 12); c.stroke(); }
  c.strokeStyle = '#ffd25a'; c.lineWidth = 4.5; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x + 4, bot - 54 + i * 12); c.lineTo(x + w * 0.88 + i * 6, bot - 54 + i * 12); c.stroke(); }
  // stack, steam dome, bell, headlamp, star emblem
  rr(c, x + w * 0.66, top - 30, 26, 34, 4); fs(c, '#221c35', 3); rr(c, x + w * 0.66 - 5, top - 36, 36, 9, 3); fs(c, '#d9ae55', 2);
  c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(x + w * 0.66 + 4, top - 26, 3, 26);
  c.beginPath(); c.arc(x + w * 0.42, top + 2, 14, Math.PI, 0); fs(c, '#d9ae55', 2.5);
  c.beginPath(); c.moveTo(x + w * 0.3 - 7, top); c.lineTo(x + w * 0.3 - 5, top - 14); c.quadraticCurveTo(x + w * 0.3, top - 20, x + w * 0.3 + 5, top - 14); c.lineTo(x + w * 0.3 + 7, top); c.closePath(); fs(c, '#e0b04e', 2);
  const lx = x + w + 2, ly = bot - 74;
  if (!o.dark && !o.static) cometGlow(c, lx + 12, ly, 90, '255,240,180', 0.5);
  rr(c, lx - 14, ly - 14, 14, 28, 4); fs(c, '#2a2050', 2);
  circ(c, lx, ly, 12); fs(c, o.dark ? '#8a8a9a' : '#fff6c8', 3); circ(c, lx, ly, 12); c.lineWidth = 3; c.strokeStyle = '#d9ae55'; c.stroke();
  c.fillStyle = '#ffd25a'; star(c, x + w * 0.78, top + 40, 14, 6); c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  // cowcatcher grille
  c.beginPath(); c.moveTo(x + w - 10, bot - 14); c.lineTo(x + w + 36, bot + 6); c.lineTo(x + w - 10, bot + 6); c.closePath(); fs(c, '#d9ae55', 2.5);
  c.strokeStyle = '#8a6a2a'; c.lineWidth = 1.5; for (let i = 1; i < 5; i++) { const gx = x + w - 10 + i * 9; c.beginPath(); c.moveTo(gx, bot - 14 + i * 4.3); c.lineTo(gx - 6, bot + 6); c.stroke(); }
  for (const bx of [x + 50, x + 110, x + 170]) cometWheel(c, bx, bot + 2, 17, o.rot || 0);
  c.lineWidth = 6; c.strokeStyle = INK; c.beginPath(); c.moveTo(x + 50, bot + 2 - 8); c.lineTo(x + 170, bot + 2 - 8); c.stroke(); c.lineWidth = 3.5; c.strokeStyle = '#d9ae55'; c.stroke();
}

// ============================================================
// SCENE 1 — Fogmoor Junction (the station platform)
// ============================================================
function cometFogSprite() {
  return cometSprite('fog', 480, 110, (g) => {
    for (let i = 0; i < 9; i++) { const x = 60 + i * 45 + hash(i) * 20, y = 60 + Math.sin(i * 1.7) * 10, r = 50 + hash(i * 3) * 30; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(240,232,255,.42)'); gr.addColorStop(1, 'rgba(240,232,255,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }
  }, 1);
}
function cometFog(c, a = 1, n = 8) {
  const spr = cometFogSprite();
  for (let i = 0; i < n; i++) {
    const x = cmod(i * 230 - cam.x * 0.7 + T * (10 + i * 3), W + 600) - 300, y = 410 + (i % 3) * 40 + Math.sin(T * 0.4 + i) * 6;
    c.globalAlpha = 0.6 * a; c.drawImage(spr, x - 260, y - 55, 520, 110);
  }
  c.globalAlpha = 1;
}
// soft shaded steam puff
function cometPuffSprite() {
  return cometSprite('puff', 64, 64, (g) => {
    const gr = g.createRadialGradient(26, 24, 2, 32, 32, 31); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(0.6, 'rgba(236,228,250,.75)'); gr.addColorStop(1, 'rgba(200,190,230,0)');
    g.fillStyle = gr; circ(g, 32, 32, 31); g.fill();
  }, 1);
}
function cometSteam(c, x, y, n, rise, drift, size, a = 1, sp = 0.6) {
  const spr = cometPuffSprite();
  for (let i = 0; i < n; i++) { const k = (T * sp + i / n) % 1, s = size * (0.5 + k * 1.6); c.globalAlpha = a * (1 - k) * Math.min(1, k * 6); c.drawImage(spr, x + drift * k + Math.sin(k * 5 + i) * 8 - s, y - rise * k - s, s * 2, s * 2); }
  c.globalAlpha = 1;
}
// ornate gas lamp (static part) + its living flame
function cometGasLamp(c, x, gy, h = 150, col = '#2f2550') {
  rr(c, x - 14, gy - 22, 28, 22, 4); fs(c, col, 2.5); rr(c, x - 10, gy - 32, 20, 12, 3); fs(c, col, 2);
  rr(c, x - 4, gy - h + 20, 8, h - 50, 3); fs(c, col, 2);
  for (let y = gy - h + 40; y < gy - 40; y += 30) { rr(c, x - 6, y, 12, 5, 2); fs(c, shade(col, 0.15), 1.5); }
  c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 4, gy - h + 30); c.quadraticCurveTo(x - 20, gy - h + 34, x - 16, gy - h + 48); c.moveTo(x + 4, gy - h + 30); c.quadraticCurveTo(x + 20, gy - h + 34, x + 16, gy - h + 48); c.stroke();
  c.strokeStyle = shade(col, 0.2); c.lineWidth = 2; c.stroke();
  rr(c, x - 9, gy - h + 16, 18, 8, 2); fs(c, '#c9a24a', 2);
  c.beginPath(); c.moveTo(x - 12, gy - h + 16); c.lineTo(x - 16, gy - h - 16); c.lineTo(x + 16, gy - h - 16); c.lineTo(x + 12, gy - h + 16); c.closePath(); fs(c, '#ffe7a8', 2.5);
  c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, gy - h - 16); c.lineTo(x, gy - h + 16); c.stroke();
  c.beginPath(); c.moveTo(x - 20, gy - h - 16); c.lineTo(x, gy - h - 32); c.lineTo(x + 20, gy - h - 16); c.closePath(); fs(c, col, 2.5);
  circ(c, x, gy - h - 35, 4); fs(c, '#c9a24a', 1.5);
}
function cometGasLampGlow(c, x, gy, h = 150, warm = '255,214,140') {
  const f = 0.9 + Math.sin(T * 7 + x) * 0.05 + (hash(Math.floor(T * 9) + x) > 0.94 ? -0.15 : 0);
  cometGlow(c, x, gy - h, 120, warm, 0.5 * f);
  cometGlow(c, x, gy - h, 30, '255,250,220', 0.9 * f, true);
  for (let i = 0; i < 3; i++) { const a = T * (2 + i * 0.7) + i * 2, mx = x + Math.cos(a) * (24 + i * 8), my = gy - h - 6 + Math.sin(a * 1.3) * 16; c.fillStyle = 'rgba(255,245,220,.9)'; ell(c, mx, my, 3, 1.5 + Math.abs(Math.sin(T * 30 + i)) * 2); c.fill(); }
}
// distant Fogmoor rooftops rising out of the cloud sea
function cometFogTownSprite() {
  return cometSprite('fogtown', 1600, 300, (g) => {
    const lights = [];
    const isle = (x, y, w, h, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x, y - 12, x + w, y); g.lineTo(x + w * 0.4, y + h * 0.5); g.lineTo(x + w * 0.05, y + h); g.lineTo(x - w * 0.35, y + h * 0.45); g.closePath(); g.fill(); };
    for (let i = 0; i < 6; i++) {
      const x = 130 + i * 270 + hash(i * 5) * 60, y = 180 - hash(i) * 40, w = 110 + hash(i * 2) * 50;
      isle(x, y, w, 90 + hash(i * 3) * 50, '#6d6496');
      let bx = x - w * 0.8;
      while (bx < x + w * 0.7) {
        const bw = 22 + hash(bx) * 26, bh = 30 + hash(bx * 1.3) * 60;
        g.fillStyle = '#5f578a'; g.fillRect(bx, y - bh, bw, bh + 4);
        g.beginPath(); g.moveTo(bx - 4, y - bh); g.lineTo(bx + bw / 2, y - bh - 14 - hash(bx * 2) * 12); g.lineTo(bx + bw + 4, y - bh); g.fill();
        if (hash(bx * 4) > 0.6) g.fillRect(bx + bw * 0.6, y - bh - 18, 5, 12);
        for (let wy = y - bh + 8; wy < y - 8; wy += 12) for (let wx = bx + 4; wx < bx + bw - 5; wx += 9) if (hash(wx * 3.1 + wy) > 0.72) lights.push([wx, wy]);
        bx += bw + 2 + hash(bx * 5) * 10;
      }
      if (i === 2) { g.fillStyle = '#5a5286'; g.fillRect(x - 10, y - 150, 20, 150); g.beginPath(); g.moveTo(x - 16, y - 150); g.lineTo(x, y - 190); g.lineTo(x + 16, y - 150); g.fill(); g.fillStyle = '#ffe8b0'; circ(g, x, y - 132, 7); g.fill(); }
    }
    g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(170,160,210,.35)'; g.fillRect(0, 0, 1600, 300); g.globalCompositeOperation = 'source-over';
    for (const [x, y] of lights) { const gr = g.createRadialGradient(x + 2, y + 2, 0, x + 2, y + 2, 8); gr.addColorStop(0, 'rgba(255,214,140,.5)'); gr.addColorStop(1, 'rgba(255,214,140,0)'); g.fillStyle = gr; g.fillRect(x - 6, y - 6, 16, 16); g.fillStyle = '#ffdf9a'; g.fillRect(x, y, 4, 5); }
  }, 1.2);
}
function cometPlatformArt(g, dep) {
  // a low stone balustrade along the islet's far edge, and the rails
  for (let x = -40; x < 3040; x += 34) { rr(g, x + 6, 404, 14, 46, 5); fs(g, '#8a86aa', 2); }
  rr(g, -40, 396, 3080, 12, 4); fs(g, '#9d99bd', 2.5); rr(g, -40, 444, 3080, 10, 2); fs(g, '#7a7698', 2);
  for (let x = 1040; x < 3000; x += 26) { g.fillStyle = '#4a3a30'; g.fillRect(x, 452, 18, 8); }
  rr(g, 1040, 448, 1960, 5, 2); fs(g, '#a7a3c4', 1.5);
  // mooring post for the Kitefish
  g.strokeStyle = '#c9a26a'; g.lineWidth = 3; g.beginPath(); g.moveTo(150, 440); g.quadraticCurveTo(190, 470, 214, 452); g.stroke();
  rr(g, 205, 432, 18, 28, 5); fs(g, '#6a4a32', 2); rr(g, 201, 428, 26, 8, 4); fs(g, '#c9a24a', 2);
  // signal tower: riveted lattice legs and bracing
  for (const [ax, bx] of [[270, 290], [430, 410]]) { g.lineWidth = 9; g.strokeStyle = INK; g.beginPath(); g.moveTo(ax, 460); g.lineTo(bx, 110); g.stroke(); g.lineWidth = 5; g.strokeStyle = '#4c4870'; g.stroke(); g.lineWidth = 1.5; g.strokeStyle = 'rgba(200,190,255,.35)'; g.beginPath(); g.moveTo(ax + 2, 460); g.lineTo(bx + 2, 110); g.stroke(); }
  g.lineWidth = 3; for (let y = 440; y > 130; y -= 40) { const l = 272 + (460 - y) * 0.057, r = 428 - (460 - y) * 0.057; g.strokeStyle = INK; g.beginPath(); g.moveTo(l, y); g.lineTo(r, y - 30); g.moveTo(r, y); g.lineTo(l, y - 30); g.stroke(); g.lineWidth = 2; g.strokeStyle = '#6c6890'; g.stroke(); g.lineWidth = 3; g.fillStyle = '#2a2640'; circ(g, l, y, 2.5); g.fill(); circ(g, r, y, 2.5); g.fill(); }
  // telegraph wires from the tower to the canopy
  g.strokeStyle = 'rgba(30,24,50,.8)'; g.lineWidth = 1.5; for (const dy of [0, 8]) { g.beginPath(); g.moveTo(408, 128 + dy); g.quadraticCurveTo(660, 160 + dy, 910, 98 + dy); g.stroke(); }
  for (const bx of [560, 610]) { g.fillStyle = '#2a2640'; ell(g, bx, 146, 6, 4); g.fill(); circ(g, bx + 5, 141, 3); g.fill(); g.beginPath(); g.moveTo(bx - 5, 146); g.lineTo(bx - 11, 150); g.lineTo(bx - 5, 149); g.fill(); }
  // signal head with hoods
  rr(g, 326, 92, 58, 128, 10); fs(g, '#2a2248', 3); rr(g, 334, 100, 42, 112, 6); fs(g, '#1a1630', 2);
  for (const k of [0, 1]) { const y = 122 + k * 46; g.beginPath(); g.arc(355, y, 21, Math.PI * 1.05, Math.PI * 1.95); g.lineTo(355 + 22, y - 2); g.closePath(); fs(g, '#3a3260', 2); circ(g, 355, y, 15); fs(g, '#121020', 2); }
  rr(g, 350, 60, 10, 34, 2); fs(g, '#3a3260', 2); g.beginPath(); g.moveTo(355, 44); g.lineTo(355, 62); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.moveTo(343, 50); g.lineTo(369, 50); g.lineTo(371, 46); g.stroke(); g.beginPath(); g.moveTo(369, 48); g.lineTo(380, 44); g.lineTo(378, 52); g.closePath(); fs(g, '#c9a24a', 1.5);
  g.save(); g.translate(530, 222); g.rotate(-0.25); rr(g, -4, -8, 74, 14, 3); fs(g, '#e8524a', 2.5); g.fillStyle = '#fff'; for (const sx of [14, 34, 54]) g.fillRect(sx, -5, 10, 8); g.restore();
  circ(g, 528, 222, 7); fs(g, '#3a3260', 2);
  // the A-board
  g.beginPath(); g.moveTo(530, 460); g.lineTo(546, 360); g.lineTo(594, 360); g.lineTo(610, 460); g.closePath(); fs(g, '#5a3a2a', 2.5);
  rr(g, 542, 368, 56, 70, 3); fs(g, '#1e2a3a', 2); g.font = '800 9px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff3d6'; g.fillText('TONIGHT', 570, 380); g.fillStyle = '#ffd25a'; g.fillText('COMET', 570, 395); g.fillText('LINE', 570, 406); g.fillStyle = '#c9e8ff'; g.fillText('9:00 sharp', 570, 422); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(546, 430, 30, 1);
  // the iron-and-glass canopy
  const cx0 = 900, cx1 = 2640, cols = [1040, 1390, 1760, 2140, 2480];
  g.fillStyle = 'rgba(170,190,240,.28)'; g.beginPath(); g.moveTo(cx0, 96); g.lineTo(cx0 + 30, 46); g.lineTo(cx1 - 30, 46); g.lineTo(cx1, 96); g.closePath(); g.fill();
  g.strokeStyle = '#2a2444'; g.lineWidth = 3; for (let x = cx0 + 20; x < cx1; x += 44) { g.beginPath(); g.moveTo(x, 96); g.lineTo(x + (x < (cx0 + cx1) / 2 ? 8 : -8), 48); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,.12)'; for (let x = cx0 + 40; x < cx1; x += 176) { g.beginPath(); g.moveTo(x, 94); g.lineTo(x + 18, 50); g.lineTo(x + 30, 50); g.lineTo(x + 12, 94); g.fill(); }
  rr(g, cx0 - 10, 40, cx1 - cx0 + 20, 9, 3); fs(g, '#3a3260', 2.5);
  rr(g, cx0 - 10, 94, cx1 - cx0 + 20, 14, 3); fs(g, '#2f2a52', 2.5);
  g.fillStyle = '#c9a24a'; g.fillRect(cx0 - 6, 99, cx1 - cx0 + 12, 2.5);
  g.beginPath(); g.moveTo(cx0 - 8, 108); for (let x = cx0 - 8; x < cx1 + 8; x += 20) { g.lineTo(x, 122); g.quadraticCurveTo(x + 10, 132, x + 20, 122); } g.lineTo(cx1 + 8, 108); g.closePath(); fs(g, '#e8ddc8', 2);
  g.fillStyle = '#9b7bff'; for (let x = cx0 + 2; x < cx1; x += 20) { circ(g, x, 118, 2.2); g.fill(); }
  // hanging sign, clock and flower baskets
  g.strokeStyle = INK; g.lineWidth = 2; for (const hx of [1600, 1800]) { g.beginPath(); g.moveTo(hx, 124); g.lineTo(hx, 196); g.stroke(); }
  g.beginPath(); g.moveTo(2300, 124); g.lineTo(2300, 138); g.stroke();
  circ(g, 2300, 162, 24); fs(g, '#c9a24a', 3); circ(g, 2300, 162, 19); fs(g, '#fff8ea', 2);
  g.strokeStyle = INK; g.lineWidth = 1.5; for (let i = 0; i < 12; i++) { const a = i * TAU / 12; g.beginPath(); g.moveTo(2300 + Math.cos(a) * 15, 162 + Math.sin(a) * 15); g.lineTo(2300 + Math.cos(a) * 18, 162 + Math.sin(a) * 18); g.stroke(); }
  g.lineWidth = 2.5; g.beginPath(); g.moveTo(2300, 162); g.lineTo(2300 + Math.sin(TAU * (dep ? 0.02 : 0.97)) * 15, 162 - Math.cos(TAU * (dep ? 0.02 : 0.97)) * 15); g.moveTo(2300, 162); g.lineTo(2300 + Math.sin(TAU * (dep ? 0.75 : 0.72)) * 10, 162 - Math.cos(TAU * (dep ? 0.75 : 0.72)) * 10); g.stroke();
  for (const bx of [1210, 1575, 1950, 2320 + 80]) { g.strokeStyle = INK; g.lineWidth = 1.5; g.beginPath(); g.moveTo(bx - 12, 150); g.lineTo(bx, 124); g.lineTo(bx + 12, 150); g.stroke(); g.beginPath(); g.arc(bx, 148, 16, 0, Math.PI); g.closePath(); fs(g, '#7a5238', 2); cometFlowers(g, bx, 148, 34, 3, bx); for (let k = 0; k < 4; k++) { g.strokeStyle = '#3c8a5a'; g.lineWidth = 2; g.beginPath(); g.moveTo(bx - 12 + k * 8, 152); g.quadraticCurveTo(bx - 16 + k * 8, 170, bx - 10 + k * 8, 182 + hash(k + bx) * 14); g.stroke(); } }
  // the Comet Line, waiting at the platform
  if (!dep) {
    const top = 200, bot = 450;
    cometCarSide(g, 1080, 220, top + 16, bot, { col: '#6a3a5a', wins: 2, cupola: true, label: 'CABOOSE', people: false });
    cometCarSide(g, 1316, 284, top, bot, { col: '#4a3a8a', wins: 0, label: 'BAGGAGE', door: 1458 });
    cometCarSide(g, 1616, 284, top, bot, { col: '#4a3a8a', label: 'SLEEPER', people: true, curtain: '#9b7bff' });
    cometCarSide(g, 1916, 304, top, bot, { col: '#5a3a9a', label: 'LOUNGE', dome: true, door: 2070, people: true });
    cometCarSide(g, 2236, 284, top, bot, { col: '#4a3a8a', label: 'DINING', people: true, curtain: '#e0a040' });
    cometCarSide(g, 2536, 124, top + 40, bot, { col: '#3a2f6a', wins: 0, label: 'TENDER' });
    g.fillStyle = '#2a2050'; g.beginPath(); g.moveTo(2540, 246); for (let x = 2540; x <= 2656; x += 12) g.lineTo(x, 236 - Math.sin((x - 2540) / 116 * Math.PI) * 18 - hash(x) * 6); g.lineTo(2656, 250); g.fill();
    for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(201,184,255,.8)'; star(g, 2550 + hash(i) * 96, 230 + hash(i + 4) * 14, 2.5, 1); g.fill(); }
    cometLocoSide(g, 2676, 260, top + 10, bot, 0, { static: true });
  }
  // iron columns with curly brackets
  for (const x of cols) {
    rr(g, x - 9, 108, 18, 330, 3); fs(g, '#2f2a52', 2.5);
    g.fillStyle = 'rgba(200,190,255,.25)'; g.fillRect(x - 5, 112, 2, 320); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x + 3, 112, 2, 320);
    rr(g, x - 16, 430, 32, 30, 4); fs(g, '#2f2a52', 2.5); rr(g, x - 13, 108, 26, 12, 3); fs(g, '#c9a24a', 2);
    for (const k of [-1, 1]) { g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(x, 170); g.quadraticCurveTo(x + k * 10, 120, x + k * 60, 110); g.moveTo(x + k * 6, 150); g.arc(x + k * 22, 140, 10, k > 0 ? Math.PI : 0, k > 0 ? Math.PI * 2.6 : -Math.PI * 1.6, k < 0); g.stroke(); g.strokeStyle = '#4a4478'; g.lineWidth = 2.5; g.stroke(); }
  }
  // posters on two columns
  for (const [x, t1, t2, col] of [[1390, 'RIDE THE', 'NIGHT SKY', '#9b7bff'], [2140, 'LANTERN', 'FALL', '#ff8a5b']]) { rr(g, x - 26, 270, 52, 70, 3); fs(g, '#fff3d6', 2); g.fillStyle = col; g.fillRect(x - 22, 274, 44, 40); g.fillStyle = '#fff3d6'; star(g, x + 8, 286, 6, 2.5); g.fill(); g.fillStyle = INK; g.font = '800 8px Nunito, sans-serif'; g.textAlign = 'center'; g.fillText(t1, x, 324); g.fillText(t2, x, 334); }
  // ticket booth
  rr(g, 690, 290, 190, 170, 8); fs(g, '#4fb4b8');
  g.save(); rr(g, 690, 290, 190, 170, 8); g.clip(); g.fillStyle = 'rgba(255,255,255,.14)'; for (let x = 694; x < 880; x += 16) g.fillRect(x, 290, 6, 170); g.fillStyle = 'rgba(0,30,40,.25)'; g.fillRect(690, 420, 190, 40); g.restore();
  for (const px of [692, 868]) { rr(g, px, 292, 10, 166, 3); fs(g, '#c9a24a', 2); }
  g.beginPath(); g.moveTo(668, 298); g.lineTo(700, 252); g.quadraticCurveTo(785, 214, 870, 252); g.lineTo(902, 298); g.closePath(); fs(g, '#7a5ac8');
  g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 2; for (let i = 1; i < 8; i++) { g.beginPath(); g.moveTo(668 + i * 29, 298); g.lineTo(700 + i * 21.4, 252 - Math.sin(i / 8 * Math.PI) * 30); g.stroke(); }
  g.beginPath(); g.moveTo(666, 298); for (let x = 666; x < 904; x += 17) g.quadraticCurveTo(x + 8.5, 312, x + 17, 298); g.closePath(); fs(g, '#ffd25a', 2);
  rr(g, 780, 214, 10, 16, 2); fs(g, '#c9a24a', 1.5); circ(g, 785, 210, 6); fs(g, '#ffd25a', 1.5);
  rr(g, 714, 316, 142, 90, 10); fs(g, '#ffe2a0', 2.5);
  g.save(); rr(g, 714, 316, 142, 90, 10); g.clip();
  g.fillStyle = vgrad(g, 316, 406, ['#fff0c8', '#ffcf8a']); g.fillRect(714, 316, 142, 90);
  for (const sx of [720, 826]) for (let r = 0; r < 4; r++) for (let q = 0; q < 2; q++) { rr(g, sx + q * 12, 324 + r * 16, 10, 12, 2); g.fillStyle = 'rgba(122,82,56,.35)'; g.fill(); g.fillStyle = ['#ff8fb8', '#9b7bff', '#62c6c9', '#ffd25a'][(r + q) % 4]; g.fillRect(sx + q * 12 + 2, 328 + r * 16, 6, 6); }
  g.restore();
  cometLabel(g, 'TICKETS', 785, 270, 13, '#221c35', '#ffd25a');
  // departures board with a clock
  rr(g, 984, 250, 14, 210, 3); fs(g, '#2f2a52'); rr(g, 976, 440, 30, 20, 4); fs(g, '#2f2a52', 2);
  rr(g, 896, 226, 192, 120, 10); fs(g, '#2f2a52', 3); rr(g, 900, 230, 184, 112, 8); fs(g, '#16122a', 2.5);
  g.strokeStyle = '#c9a24a'; g.lineWidth = 1.5; rr(g, 905, 235, 174, 102, 6); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 4; i++) g.fillRect(908, 240 + i * 22, 168, 19);
  circ(g, 992, 206, 18); fs(g, '#c9a24a', 2.5); circ(g, 992, 206, 13); fs(g, '#fff8ea', 2);
  g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(992, 206); g.lineTo(992 + (dep ? 1 : -1.5), 196); g.moveTo(992, 206); g.lineTo(dep ? 992 : 984, dep ? 212 : 204); g.stroke();
  g.font = '800 12px monospace'; g.textAlign = 'left'; g.textBaseline = 'middle';
  const rows = [['LANTERNFALL', '9:00'], ['via TWILIGHT TNL', ''], ['', ''], [dep ? 'DEPARTED' : 'ON TIME', '']];
  rows.forEach(([a, b], i) => { g.fillStyle = i === 3 ? '#7dffb0' : '#ffd25a'; g.fillText(a, 912, 250 + i * 22); g.fillText(b, 1040, 250 + i * 22); });
  // gas lamps
  for (const lx of [620, 1450, 1820, 2380, 2900]) cometGasLamp(g, lx, 460, 150);
  // benches
  for (const bx of [1560, 2490]) {
    for (const k of [0, 1]) { const lx = bx + 6 + k * 100; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(lx, 460); g.quadraticCurveTo(lx + 4, 430, lx, 414); g.quadraticCurveTo(lx - 6, 396, lx + 4, 376); g.stroke(); g.strokeStyle = '#3a3460'; g.lineWidth = 3; g.stroke(); }
    for (let i = 0; i < 3; i++) { rr(g, bx, 406 + i * 6, 120, 5, 2); fs(g, '#a0623d', 1.5); }
    for (let i = 0; i < 3; i++) { rr(g, bx + 2, 372 + i * 8, 116, 6, 2); fs(g, '#b5764c', 1.5); }
  }
  // luggage cart
  g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(1180, 398); g.lineTo(1150, 372); g.stroke(); g.strokeStyle = '#c9a24a'; g.lineWidth = 2; g.stroke(); rr(g, 1140, 366, 20, 6, 3); fs(g, '#5a3a2a', 1.5);
  rr(g, 1180, 392, 168, 16, 4); fs(g, '#7a5238'); cometGrain(g, 1182, 394, 164, 12, 'rgba(30,10,0,.25)', 4, 1);
  for (const px of [1184, 1340]) { rr(g, px, 360, 6, 34, 2); fs(g, '#c9a24a', 1.5); }
  rr(g, 1196, 408, 136, 20, 3); fs(g, '#3a3350', 2);
  for (const wx of [1200, 1328]) cometWheel(g, wx, 446, 14);
  if (!dep) { cometSuitcase(g, 1192, 392, 70, 46, '#e8524a', '#7a2a3e'); cometSuitcase(g, 1268, 392, 64, 38, '#62c6c9'); cometSuitcase(g, 1220, 346, 56, 30, '#ffd25a'); }
  // flower boxes
  for (const fx of [1700, 2700]) { rr(g, fx, 426, 80, 34, 4); fs(g, '#7a5238'); cometGrain(g, fx + 2, 428, 76, 30, 'rgba(30,10,0,.25)', 5, fx); rr(g, fx - 3, 422, 86, 7, 3); fs(g, '#5a3a2a', 1.5); cometFlowers(g, fx + 40, 424, 70, 7, fx); }
  // milk churns and crates near the tender
  for (const [x, h] of [[2620, 40], [2648, 34]]) { rr(g, x - 11, 460 - h, 22, h, 6); fs(g, '#b7c3d8', 2); rr(g, x - 7, 460 - h - 6, 14, 8, 3); fs(g, '#8a96b0', 1.5); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x - 6, 460 - h + 6, 3, h - 12); }
  // platform end railing + warning sign
  for (let x = 2950; x < 3000; x += 14) { rr(g, x, 410, 5, 50, 2); fs(g, '#2f2a52', 1.5); } rr(g, 2944, 406, 60, 6, 2); fs(g, '#c9a24a', 1.5);
  rr(g, 2958, 356, 36, 36, 4); fs(g, '#ffd25a', 2); g.fillStyle = INK; g.font = '800 20px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('!', 2976, 375); rr(g, 2974, 392, 4, 16, 1); fs(g, '#2f2a52', 1.5);
  cometLabel(g, 'FOGMOOR JUNCTION · Platform 1', 1700, 210, 15, '#fff3d6', '#2f2550');
}
// stone platform paving: coping, slabs with mossy cracks, little puddles
function cometPaving(g, x1, x2, fl) {
  g.fillStyle = '#7d7aa0'; g.fillRect(x1, fl, x2 - x1, 90);
  for (let r = 0; r < 4; r++) { const y = fl + 14 + r * 19, sw = 70 + r * 14; for (let x = x1 - (r % 2) * sw / 2, i = 0; x < x2; x += sw, i++) { g.fillStyle = shade('#8f8bb2', (hash(i * 3.1 + r * 17) - 0.5) * 0.14 - r * 0.04); g.fillRect(x + 1.5, y + 1.5, sw - 3, 16); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(x + 2, y + 2, sw - 4, 2); if (hash(i * 7 + r) > 0.7) { g.strokeStyle = 'rgba(40,30,70,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x + sw * 0.3, y + 2); g.lineTo(x + sw * 0.4, y + 9); g.lineTo(x + sw * 0.36, y + 16); g.stroke(); } } }
  g.fillStyle = '#5f9a76'; for (let i = 0; i < (x2 - x1) / 30; i++) { const x = x1 + hash(i * 1.7) * (x2 - x1), r = Math.floor(hash(i * 2.9) * 4); g.fillRect(x, fl + 31 + r * 19, 6 + hash(i) * 10, 2); }
  for (let i = 0; i < (x2 - x1) / 260; i++) { const x = x1 + hash(i * 5.3 + 1) * (x2 - x1), y = fl + 40 + hash(i * 3.7) * 30; g.fillStyle = 'rgba(190,200,255,.35)'; ell(g, x, y, 26 + hash(i) * 20, 4); g.fill(); g.fillStyle = 'rgba(255,230,170,.35)'; ell(g, x + 6, y - 1, 8, 1.5); g.fill(); }
  rr(g, x1, fl, x2 - x1, 14, 2); g.fillStyle = '#b3afd0'; g.fill(); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(x1, fl + 1, x2 - x1, 2);
  g.strokeStyle = 'rgba(40,30,70,.35)'; g.lineWidth = 1.5; for (let x = x1; x < x2; x += 96) { g.beginPath(); g.moveTo(x, fl + 2); g.lineTo(x, fl + 14); g.stroke(); }
  g.fillStyle = '#e0c060'; for (let x = x1; x < x2; x += 16) g.fillRect(x, fl + 9, 10, 3);
  g.strokeStyle = INK; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x1, fl); g.lineTo(x2, fl); g.stroke();
}
function cometFlowers(g, x, y, w, n, seed) {
  for (let i = 0; i < n * 2; i++) { const fx = x - w / 2 + hash(seed + i * 1.7) * w; g.strokeStyle = '#3c8a5a'; g.lineWidth = 2; g.beginPath(); g.moveTo(fx, y + 2); g.lineTo(fx + (hash(i + seed) - 0.5) * 6, y - 10 - hash(i * 3 + seed) * 8); g.stroke(); ell(g, fx + 4, y - 6, 5, 2.5, 0.6); g.fillStyle = '#4fb06a'; g.fill(); }
  for (let i = 0; i < n; i++) { const fx = x - w / 2 + 6 + i * (w - 12) / Math.max(1, n - 1), fy = y - 14 - (i % 2) * 6, col = ['#ff8fb8', '#ffd25a', '#9b7bff', '#ff8a5b', '#fff3d6'][(i + Math.floor(seed)) % 5]; for (let p = 0; p < 5; p++) { const a = p * TAU / 5; circ(g, fx + Math.cos(a) * 3.6, fy + Math.sin(a) * 3.6, 3); g.fillStyle = col; g.fill(); } circ(g, fx, fy, 2.2); g.fillStyle = '#c9963a'; g.fill(); }
}
cometScene({
  id: 'comet_platform', name: 'Fogmoor Junction', w: 3000, h: 540, ground: 'stone', sky: 'fog', parked: true,
  grounds: [[0, 3000, 460]],
  ladders: [{ x: 300, top: 330, bot: 460, style: 'metal' }],
  plats: [
    { x: 250, y: 330, w: 110, s: 'metal' },
    { x: 330, y: 230, w: 200, s: 'metal' },
    { x: 590, y: 168, w: 96, s: 'rock', move: { ay: 8, spd: 1.3 } },
    { x: 1186, y: 392, w: 156, s: 'wood', draw: () => { } },
  ],
  exits: { right: { to: 'comet_platform', cond: () => false, msg: 'The platform ends in a sheer drop into the fog. Nope.' } },
  skyMid(c, hz, scr, cx) { const off = cmod(cx * 0.16, 1600); for (let x = -off; x < W; x += 1600) c.drawImage(cometFogTownSprite(), x, hz - 190, 1600, 300); },
  back(c) {
    const dep = F('comet_departed');
    // the Kitefish, moored where you landed
    c.save(); c.translate(110, 452); drawKitefish(c, T, 0.78); c.restore();
    cometCache(c, 'pf' + (dep ? 1 : 0), -40, 20, 3080, 450, (g) => cometPlatformArt(g, dep));
    // signal lights
    const red = !dep;
    for (const [k, on, rgb, col] of [[0, red, '255,90,80', '#ff6a5a'], [1, !red, '110,255,160', '#6aff9a']]) { const y = 122 + k * 46; if (on) { cometGlow(c, 355, y, 70, rgb, 0.55); circ(c, 355, y, 13); c.fillStyle = col; c.fill(); c.fillStyle = 'rgba(255,255,255,.6)'; circ(c, 351, y - 4, 4); c.fill(); } else { circ(c, 355, y, 13); c.fillStyle = k ? '#1f3a2c' : '#4a2030'; c.fill(); } }
    for (const lx of [620, 1450, 1820, 2380, 2900]) cometGasLampGlow(c, lx, 460, 150);
    cometGlow(c, 785, 360, 110, '255,214,150', 0.35);
    if (!dep) {
      const [hx, hy] = cometLocoHeartPos(2676, 260, 210); cometHeart(c, hx, hy, 13, T);
      cometGlow(c, 2950, 376, 100, '255,240,180', 0.5); cometGlow(c, 2070, 380, 120, '255,224,150', 0.4);
      cometSteam(c, 2860, 168, 6, 130, -90, 22, 0.8, 0.45);
      cometSteam(c, 2560, 450, 4, 30, -60, 16, 0.5, 0.3);
    } else cometSteam(c, 3000, 420, 3, 40, 60, 30, 0.25, 0.15);
  },
  mid(c) { cometCache(c, 'pf-floor', -40, 456, 3080, 90, (g) => cometPaving(g, -40, 3040, 460)); },
  front(c) {
    // booth counter (hides Hester's legs)
    cometCache(c, 'pf-counter', 688, 360, 194, 102, (g) => {
      rr(g, 700, 396, 170, 64, 6); fs(g, '#3f9ea2'); g.fillStyle = 'rgba(255,255,255,.12)'; for (let x = 706; x < 866; x += 16) g.fillRect(x, 400, 6, 56);
      rr(g, 694, 390, 182, 12, 4); fs(g, '#d9ae55', 2.5); g.fillStyle = 'rgba(255,255,230,.5)'; g.fillRect(698, 392, 174, 2);
      g.beginPath(); g.arc(820, 388, 10, Math.PI, 0); g.closePath(); fs(g, '#ffd25a', 2); rr(g, 818, 374, 4, 6, 1); fs(g, '#ffd25a', 1.5);
      rr(g, 732, 372, 30, 18, 2); fs(g, '#fff8ea', 1.5); g.fillStyle = 'rgba(34,28,53,.5)'; g.fillRect(736, 378, 22, 2); g.fillRect(736, 383, 16, 2);
      g.font = '700 11px Nunito, sans-serif'; g.fillStyle = '#fff3d6'; g.textAlign = 'center'; g.fillText('Please whisper', 785, 430);
    });
  },
  fore(c) {
    cometFog(c, 1);
    // dark foreground rocks and ferns at the edge of the islet
    for (let i = -1; i < 4; i++) { const k = Math.floor(cam.x * 1.35 / 820) + i, x = k * 820 - cam.x * 1.35 + hash(k * 2.3) * 260; if (x < -200 || x > W + 200) continue; const y0 = H + 4; c.fillStyle = '#1c1630'; c.beginPath(); c.moveTo(x - 70, y0 + 10); c.quadraticCurveTo(x - 56, y0 - 22, x - 16, y0 - 26); c.quadraticCurveTo(x + 24, y0 - 32, x + 54, y0 - 12); c.lineTo(x + 76, y0 + 10); c.fill(); c.strokeStyle = 'rgba(210,200,255,.4)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 50, y0 - 18); c.quadraticCurveTo(x - 16, y0 - 30, x + 26, y0 - 28); c.stroke(); for (let j = 0; j < 5; j++) { c.save(); c.translate(x - 24 + j * 11, y0 - 24); c.rotate(-0.9 + j * 0.42 + Math.sin(T * 1.3 + j) * 0.04); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(6, -16, 0, -32); c.quadraticCurveTo(-6, -16, 0, 0); c.fillStyle = '#1d3030'; c.fill(); c.strokeStyle = 'rgba(160,230,200,.25)'; c.lineWidth = 1; c.stroke(); c.restore(); } }
  },
  actors: [
    { name: 'The Kitefish', x: 110, y: 450, w: 190, h: 170, hint: 'Fly the Kitefish', draw: () => { }, talk() { say([[null, 'Your trusty Kitefish, bobbing in the fog.'], { choices: [['Fly somewhere else', [() => openMap(true)]], ['Stay here', []]] }]); } },
    { name: 'Hester Hush', x: 785, y: 452, behind: true, look: COMET_LOOK.hester, voice: 1.2, portraitY: 0.9, cond: () => true, talk() {
      if (F('comet_departed')) return;
      if (has('comet_ticket')) { say([['Hester Hush', 'Show it to the conductor, dear. And mind the gap. Shhh.']]); return; }
      if (F('comet_ticket_hunt')) { say([['Hester Hush', '*whispering* Your ticket is up on the signal tower, dear. The ladder only goes halfway. You’ll have to hop the rest.']]); return; }
      say([
        ['Hester Hush', '*whispering* Welcome to Fogmoor Junction. Please whisper. The fog is sleeping.'],
        { choices: [
          ['One ticket to Lanternfall, please!', [['Hester Hush', 'Shhh! Not so loud! ...You’re in luck. This is the very last ticket.']]],
          ['*whispering* One ticket, please.', [['Hester Hush', 'Ooh, lovely whispering. You’re in luck: the very last ticket.', { mood: 'happy' }]]],
        ] },
        ['Hester Hush', 'Here you are, dear—'],
        () => { sfx('whoosh'); shake(3, 0.3); setF('comet_ticket_hunt'); },
        { wait: 0.6 },
        [null, 'WHOOSH! A blast of propeller-wind from the vanishing cloud-ship snatches the ticket right out of her fingers. It flutters up, up... and snags on the signal tower.'],
        ['Hester Hush', '...Oh dear. Well. It’s yours if you can reach it. Free of charge. The ladder’s rusted halfway up, so you’ll have to hop.'],
        ['Hester Hush', 'Hurry, now. The Comet Line leaves at nine o’clock exactly. It has never once been late.'],
      ]);
    } },
    { name: 'Departures Board', x: 992, y: 460, w: 190, h: 240, read: { title: 'DEPARTURES · Platform 1', style: 'sign', text: '*COMET LINE EVENING EXPRESS*\nto LANTERNFALL\nDeparts 9:00 · ON TIME\nCalling at: Twilight Tunnel (9:40), Cloudbank Viaduct (9:50)\nThe Comet Line has never been late. Not once. Not ever. — Management' } },
    { name: 'Ozzie', x: 1120, y: 460, look: COMET_LOOK.ozzie, voice: 1.3, cond: () => !F('comet_departed'), talk() {
      say([
        ['Ozzie', 'Hiya! Ozzie Penwhistle, porter! Let me just get this case for you—'],
        () => { sfx('thud'); shake(4, 0.2); },
        [null, 'CRASH. A hatbox tumbles off his pile and bounces down the platform.'],
        ['Ozzie', 'That one was gravity’s fault. Gravity and I have a complicated relationship.'],
        { choices: [
          ['Who’s riding tonight?', [['Ozzie', 'Fancy crowd! A real duchess. A professor with a telescope. A gloomy poet. A famous balloon racer. A magician! And a lantern salesman who won’t stop whistling.'], ['Ozzie', 'Plus a kid named Pip who wants to be a detective. Cute.']]],
          ['Need a hand?', [['Ozzie', 'Nah, I’ve got it. *drops another bag* ...I’ve mostly got it.']]],
        ] },
      ]);
    } },
    { name: 'Conductor Bellweather', x: 1950, y: 460, look: COMET_LOOK.conductor, voice: 0.85, cond: () => !F('comet_departed'), use(id) {
      if (id !== 'comet_ticket') return false;
      say([
        ['Conductor Bellweather', 'A ticket! Splendid. Last call, young traveler! Once we leave Fogmoor Junction, there’s no coming back tonight.', { mood: 'happy' }],
        { choices: [
          ['All aboard!', [() => cutscene([
            { do: () => { take('comet_ticket'); setF('comet_departed'); setF('comet_boarded'); sfx('click'); } },
            { say: [
              ['Conductor Bellweather', 'CLICK goes the punch! And here’s our timetable. Every stop, to the minute. We are NEVER late.'],
              () => give('comet_timetable'),
              ['Conductor Bellweather', 'ALL ABOARD! Lounge car, this way!'],
              () => sfx('whistle'),
            ] },
            { scene: 'comet_lounge', spawn: { x: 1250, y: 460 } },
          ])]],
          ['One more look around the platform.', [['Conductor Bellweather', 'Quickly, then! Show me that ticket again when you’re ready. We leave at nine sharp.']]],
        ] },
      ]);
      return true;
    }, talk() {
      const t = cometTime();
      if (has('comet_ticket')) { say([['Conductor Bellweather', 'Is that a ticket I spy? Show it to me! (Open your Backpack, pick the ticket and press Use.)']]); return; }
      say([
        ['Conductor Bellweather', `Tickets, please! The Comet Line departs at nine o’clock EXACTLY. It is now 8:5${Math.min(9, 1 + (t.late % 8))} ${t.str.split(' ').slice(1).join(' ')}.`],
        { choices: [
          ['I don’t have a ticket yet.', [['Conductor Bellweather', 'Then hurry to the booth! Hester will sort you out. Whisper, though. She’s particular.']]],
          ['Why are you so worried about time?', [['Conductor Bellweather', 'Because the Comet Line has NEVER been late. Forty years! Not one second! If we’re ever late, I may simply faint.']]],
        ] },
      ]);
    } },
    { name: 'Lounge Car Door', x: 2070, y: 460, w: 70, h: 200, door: 'comet_lounge', spawn: { x: 1225, y: 460 }, cond: () => !F('comet_departed'), lock: () => (F('comet_boarded') ? null : 'Conductor Bellweather steps in front of the door. “Ticket first, young traveler!”') },
  ],
  pickups: [
    { key: 'comet_ticket_pick', item: 'comet_ticket', x: 506, y: 196, cond: () => !F('comet_departed'), onGet() { setF('comet_ticket_hunt'); } },
    { key: 'secret_comet_islet', coin: 20, secret: true, x: 638, y: 132, draw: cometCharm, onGet() { cometSecretToast(); } },
    { key: 'comet_pc1', coin: 5, x: 380, y: 200 }, { key: 'comet_pc2', coin: 5, x: 440, y: 200 }, { key: 'comet_pc3', coin: 5, x: 290, y: 300 },
    { key: 'comet_pc4', coin: 5, x: 1230, y: 360 }, { key: 'comet_pc5', coin: 5, x: 1300, y: 360 }, { key: 'comet_pc6', coin: 5, x: 2560, y: 430 },
  ],
});

function cometLoungeArt(g, acc, lens, red) {
  const fl = 460, trim = '#d9ae55', wall = '#5a2f6a';
  // ceiling (with a hole for the glass dome)
  cometCeiling(g, 0, 820, 64, '#4a2f55', trim); cometCeiling(g, 1360, 2000, 64, '#4a2f55', trim);
  g.beginPath(); g.rect(0, 94, 2000, 366); cometPath(g, 820, 94, 540, 128, 2);
  for (const [wx, ww] of [[1420, 150], [1660, 150]]) cometPath(g, wx, 132, ww, 172, 18);
  g.fillStyle = wall; g.fill('evenodd');
  g.save(); g.clip('evenodd');
  cometWallpaper(g, 0, 2000, 94, 330, wall, 'damask');
  g.fillStyle = vgrad(g, 94, 330, ['rgba(20,8,30,.35)', 'rgba(20,8,30,0)', 'rgba(20,8,30,0)', 'rgba(20,8,30,.2)']); g.fillRect(0, 94, 2000, 236);
  g.fillStyle = shade(wall, -0.22); g.fillRect(0, 100, 2000, 18);
  g.strokeStyle = hexA6(trim, 0.5); g.lineWidth = 1.5; g.beginPath(); for (let x = 0; x < 2000; x += 16) { g.moveTo(x, 116); g.lineTo(x + 8, 104); g.lineTo(x + 16, 116); } g.stroke();
  for (const lx of [120, 470, 1590, 1880]) { const gr = g.createRadialGradient(lx, 114, 4, lx, 144, 150); gr.addColorStop(0, red ? 'rgba(255,120,110,.3)' : 'rgba(255,214,150,.34)'); gr.addColorStop(1, 'rgba(255,200,150,0)'); g.fillStyle = gr; g.fillRect(lx - 160, 44, 320, 260); }
  g.restore();
  // the observation dome: leaded glass panes, brass ribs and a star finial
  g.save(); g.beginPath(); g.moveTo(820, 222); g.lineTo(820, 40); g.quadraticCurveTo(1090, -140, 1360, 40); g.lineTo(1360, 222); g.closePath(); g.clip();
  g.fillStyle = 'rgba(150,180,255,.1)'; g.fillRect(820, -140, 540, 362);
  g.strokeStyle = 'rgba(40,30,70,.7)'; g.lineWidth = 2; for (let y = -40; y < 222; y += 46) { g.beginPath(); g.moveTo(820, y + 20); g.quadraticCurveTo(1090, y - 40, 1360, y + 20); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,.07)'; g.beginPath(); g.moveTo(860, 220); g.lineTo(900, 220); g.lineTo(1000, -60); g.lineTo(960, -60); g.fill();
  g.fillStyle = 'rgba(255,255,255,.05)'; g.beginPath(); g.moveTo(1240, 220); g.lineTo(1256, 220); g.lineTo(1300, -20); g.lineTo(1284, -20); g.fill();
  cometFan(g, 1090, 222, 120, 14, 'rgba(255,240,220,.08)', Math.PI, TAU);
  g.restore();
  g.strokeStyle = INK; g.lineWidth = 11; g.beginPath(); g.moveTo(820, 222); g.lineTo(820, 40); g.quadraticCurveTo(1090, -140, 1360, 40); g.lineTo(1360, 222); g.stroke();
  g.strokeStyle = trim; g.lineWidth = 6; g.stroke(); g.strokeStyle = 'rgba(255,255,220,.5)'; g.lineWidth = 1.5; g.stroke();
  for (let i = 1; i < 6; i++) { const x = 820 + i * 90; g.lineWidth = 7; g.strokeStyle = INK; g.beginPath(); g.moveTo(x, 222); g.lineTo(x + (x - 1090) * 0.1, -60); g.stroke(); g.lineWidth = 4; g.strokeStyle = trim; g.stroke(); for (let y = 200; y > -50; y -= 46) { circ(g, x + (x - 1090) * 0.1 * (222 - y) / 282, y, 2.2); g.fillStyle = '#8a6a2a'; g.fill(); } }
  cometCornice(g, 0, 820, 86, trim); cometCornice(g, 1360, 2000, 86, trim);
  for (const [wx, ww] of [[1420, 150], [1660, 150]]) cometWindow(g, wx, 132, ww, 172, { trim, curtain: '#b0405a' });
  cometPicture(g, 560, 168, 70, 50, 3);
  // wainscot
  cometWainscot(g, 0, 2000, 330, fl, '#4a2430', trim, 7);
  for (const lx of [120, 470, 1590, 1880]) cometSconceBody(g, lx, 104);
  // the stage: backdrop of painted night sky, velvet curtains, proscenium
  g.fillStyle = vgrad(g, 150, 420, ['#1a1036', '#2a1a50', '#3a2266']); g.fillRect(150, 150, 250, 270);
  g.fillStyle = 'rgba(255,240,220,.6)'; for (let i = 0; i < 30; i++) g.fillRect(156 + hash(i * 2.2) * 238, 156 + hash(i * 4.4) * 250, 1.5, 1.5);
  g.fillStyle = '#fff3d6'; g.beginPath(); g.arc(330, 210, 22, 0, TAU); g.arc(338, 204, 20, 0, TAU, true); g.fill();
  cometMothLogo(g, 230, 300, 2.2, 'rgba(201,184,255,.35)');
  rr(g, 140, 420, 270, 40, 4); fs(g, '#7a4527'); g.fillStyle = '#5a3018'; for (let x = 150; x < 400; x += 30) g.fillRect(x, 424, 3, 34);
  rr(g, 136, 416, 278, 8, 3); fs(g, trim, 2); for (let x = 160; x < 400; x += 40) { circ(g, x, 440, 4); fs(g, '#ffe7a0', 1.5); }
  for (const k of [0, 1]) {
    g.save(); g.translate(k ? 410 : 140, 0); g.scale(k ? -1 : 1, 1);
    g.beginPath(); g.moveTo(0, 130); g.lineTo(64, 130); g.quadraticCurveTo(42, 280, 28, 300); g.quadraticCurveTo(52, 360, 48, 420); g.lineTo(0, 420); g.closePath(); fs(g, '#b0405a', 2.5);
    g.save(); g.clip(); for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? 'rgba(255,220,230,.14)' : 'rgba(40,0,20,.25)'; g.beginPath(); g.moveTo(4 + i * 11, 130); g.quadraticCurveTo(8 + i * 8, 260, 20 + i * 2, 300); g.quadraticCurveTo(10 + i * 9, 360, 6 + i * 10, 420); g.lineTo(12 + i * 10, 420); g.quadraticCurveTo(16 + i * 9, 360, 26 + i * 2, 300); g.quadraticCurveTo(14 + i * 8, 260, 10 + i * 11, 130); g.fill(); } g.restore();
    g.strokeStyle = trim; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 296); g.quadraticCurveTo(18, 306, 30, 298); g.stroke(); circ(g, 30, 300, 5); fs(g, trim, 1.5);
    g.restore();
  }
  rr(g, 126, 112, 298, 38, 8); fs(g, '#b0405a', 2.5); g.beginPath(); g.moveTo(130, 148); for (let x = 130; x < 420; x += 24) g.quadraticCurveTo(x + 12, 164, x + 24, 148); g.lineTo(420, 140); g.lineTo(130, 140); g.closePath(); fs(g, '#9a3050', 2);
  g.fillStyle = trim; for (let x = 130; x <= 420; x += 24) { g.beginPath(); g.moveTo(x - 2, 149); g.lineTo(x, 160); g.lineTo(x + 2, 149); g.fill(); }
  rr(g, 158, 118, 234, 24, 5); fs(g, '#221c35', 1.5); g.font = '800 15px Sniglet, Nunito, sans-serif'; g.fillStyle = '#ffd25a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('★ THE MIDNIGHT MOTH ★', 275, 131);
  rr(g, 262, 86, 26, 14, 3); fs(g, '#3a3350', 2); g.beginPath(); g.moveTo(266, 100); g.lineTo(284, 100); g.lineTo(288, 108); g.lineTo(262, 108); g.closePath(); fs(g, '#c9a24a', 1.5);
  // playbill on the wall
  rr(g, 414, 242, 66, 88, 4); fs(g, trim, 2); rr(g, 418, 246, 58, 80, 3); fs(g, '#2a2050', 2); cometMothLogo(g, 447, 272, 0.8, '#c9b8ff'); g.fillStyle = '#ffd25a'; g.fillRect(428, 298, 38, 4); g.fillRect(432, 308, 30, 3); g.fillStyle = '#fff3d6'; star(g, 426, 254, 3, 1.2); g.fill(); star(g, 468, 316, 3, 1.2); g.fill();
  // grand piano
  g.beginPath(); g.moveTo(486, 372); g.lineTo(522, 294); g.lineTo(532, 372); fs(g, '#221c35', 2.5); g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(494, 366); g.lineTo(520, 304); g.stroke();
  g.beginPath(); g.moveTo(480, 372); g.lineTo(630, 372); g.quadraticCurveTo(642, 400, 610, 408); g.lineTo(490, 408); g.closePath(); fs(g, '#221c35', 3);
  g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(486, 376, 130, 3);
  rr(g, 488, 388, 118, 16, 2); fs(g, '#1a1428', 1.5); g.fillStyle = '#fff'; g.fillRect(492, 394, 110, 8); g.fillStyle = INK; for (let x = 496; x < 600; x += 9) if ((x / 9) % 7 !== 2) g.fillRect(x, 394, 4, 5);
  rr(g, 540, 360, 30, 12, 2); fs(g, '#fff8ea', 1.5); g.fillStyle = INK; for (let i = 0; i < 4; i++) g.fillRect(544, 363 + i * 2, 22, 0.8);
  for (const lx of [494, 600]) { rr(g, lx, 408, 10, 52, 3); fs(g, '#221c35', 2); rr(g, lx - 2, 452, 14, 8, 2); fs(g, trim, 1.5); }
  rr(g, 530, 430, 50, 8, 3); fs(g, '#221c35', 1.5); rr(g, 540, 438, 30, 22, 2); fs(g, '#5a2450', 1.5);
  // bookshelf
  rr(g, 690, 272, 90, 188, 4); fs(g, '#7a4527', 3); cometGrain(g, 692, 274, 86, 184, 'rgba(30,10,0,.18)', 6, 690);
  rr(g, 686, 268, 98, 8, 3); fs(g, '#5a3018', 2);
  for (let s = 0; s < 4; s++) { const y = 290 + s * 42; rr(g, 696, y + 32, 78, 6, 2); fs(g, '#5a3018', 1.5); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(698, y - 6, 74, 38); for (let b = 0; b < 6; b++) { const bh = 22 + hash(s * 9 + b) * 10, bc = ['#b0405a', '#4a7bd8', '#ffd25a', '#4fb06a', '#9b7bff'][(s + b) % 5]; g.save(); if (b === 5 && s % 2) { g.translate(700 + b * 12, y + 32); g.rotate(-0.25); g.translate(-(700 + b * 12), -(y + 32)); } rr(g, 700 + b * 12, y + 32 - bh, 10, bh, 2); fs(g, bc, 1.5); g.fillStyle = shade(bc, 0.3); g.fillRect(702 + b * 12, y + 36 - bh, 6, 2); g.fillRect(702 + b * 12, y + 26, 6, 2); g.restore(); } }
  // brake release lever (very red, very tempting)
  rr(g, 888, 276, 52, 78, 8); fs(g, '#2a2440', 2.5); rr(g, 892, 280, 44, 70, 6); fs(g, '#3a3350', 2);
  g.fillStyle = '#ffd25a'; for (let i = 0; i < 6; i++) g.fillRect(894 + i * 8, 340, 4, 6);
  g.save(); g.translate(914, 330); g.rotate(acc ? 0.9 : -0.5); rr(g, -4, -46, 8, 46, 3); fs(g, '#c9c9d9', 2); circ(g, 0, -48, 9); fs(g, '#e8524a', 2.5); g.fillStyle = 'rgba(255,255,255,.6)'; circ(g, -3, -51, 3); g.fill(); g.restore();
  g.font = '800 9px Nunito, sans-serif'; g.fillStyle = '#ffd25a'; g.textAlign = 'center'; g.fillText('BRAKE', 914, 364); g.fillText('RELEASE', 914, 374);
  // gallery railing (dome level)
  g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(830, 180); g.lineTo(1350, 180); g.stroke(); g.strokeStyle = trim; g.lineWidth = 3; g.stroke();
  for (let x = 850; x < 1350; x += 20) { rr(g, x - 2, 182, 4, 40, 1); fs(g, x % 40 ? '#b08a3a' : trim, 1.2); if (x % 40 === 10) { circ(g, x, 200, 4); fs(g, trim, 1.2); } }
  g.fillStyle = 'rgba(20,8,30,.35)'; g.fillRect(830, 236, 520, 10);
  // telescope on the gallery
  g.save(); g.translate(1250, 222); g.lineWidth = 3; g.strokeStyle = INK; g.beginPath(); g.moveTo(-16, 0); g.lineTo(0, -40); g.lineTo(16, 0); g.moveTo(0, -40); g.lineTo(0, 0); g.stroke(); g.lineWidth = 1.5; g.strokeStyle = trim; g.stroke();
  g.rotate(-0.55); rr(g, -12, -62, 74, 20, 7); fs(g, trim); rr(g, 6, -64, 8, 24, 2); fs(g, '#8a6a2a', 1.5); rr(g, 52, -66, 14, 28, 4); fs(g, lens ? '#a9dcf2' : '#3a3350'); if (lens) { g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(56, -62, 3, 12); } g.restore();
  // armchairs, a deco side table with a lamp, ferns under the dome
  cometArmchair(g, 1010, 460, '#3aa6a9'); cometArmchair(g, 1250, 460, '#3aa6a9', true);
  rr(g, 1086, 408, 88, 10, 4); fs(g, '#7a4527'); rr(g, 1124, 418, 12, 36, 2); fs(g, '#5a3018', 2); rr(g, 1104, 452, 52, 8, 3); fs(g, trim, 1.5);
  rr(g, 1126, 384, 8, 24, 2); fs(g, trim, 1.5); g.beginPath(); g.moveTo(1112, 386); g.lineTo(1118, 362); g.lineTo(1142, 362); g.lineTo(1148, 386); g.closePath(); fs(g, '#ffd25a', 2); g.strokeStyle = 'rgba(160,100,20,.5)'; g.lineWidth = 1; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(1112 + i * 7.2, 386); g.lineTo(1118 + i * 4.8, 362); g.stroke(); }
  for (const [gx, col] of [[1098, '#ff8fb8'], [1162, '#9b7bff']]) { g.beginPath(); g.moveTo(gx - 6, 394); g.lineTo(gx + 6, 394); g.lineTo(gx, 402); g.closePath(); fs(g, 'rgba(220,240,255,.8)', 1.5); g.fillStyle = col; g.beginPath(); g.moveTo(gx - 4, 396); g.lineTo(gx + 4, 396); g.lineTo(gx, 400); g.fill(); g.strokeStyle = INK; g.lineWidth = 1.2; g.beginPath(); g.moveTo(gx, 402); g.lineTo(gx, 408); g.stroke(); }
  cometFern(g, 800, 460, 0.9); cometFern(g, 1380, 460, 0.9);
  // the bar: mirrored back, glass shelves, bottles, brass foot rail, stools
  rr(g, 1440, 360, 200, 100, 8); fs(g, '#7a4527'); cometGrain(g, 1442, 364, 196, 94, 'rgba(30,10,0,.2)', 6, 1440);
  for (let x = 1456; x < 1630; x += 46) { rr(g, x, 374, 38, 70, 4); g.lineWidth = 2; g.strokeStyle = shade('#7a4527', 0.25); g.stroke(); cometFan(g, x + 19, 444, 16, 6, 'rgba(217,174,85,.6)', Math.PI, TAU); }
  rr(g, 1432, 350, 216, 14, 4); fs(g, trim, 2.5); g.fillStyle = 'rgba(255,255,230,.5)'; g.fillRect(1436, 352, 208, 2);
  for (let i = 0; i < 5; i++) { rr(g, 1452 + i * 36, 318, 14, 32, 4); fs(g, ['#62c6c9', '#ff8fb8', '#ffd25a', '#9b7bff', '#4fb06a'][i], 2); g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(1455 + i * 36, 322, 3, 22); rr(g, 1456 + i * 36, 312, 6, 8, 1); fs(g, '#d9ae55', 1); }
  g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(1440, 446); g.lineTo(1640, 446); g.stroke(); g.strokeStyle = trim; g.lineWidth = 3; g.stroke();
  // chandelier
  g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(1550, 92); g.lineTo(1550, 168); g.stroke(); g.strokeStyle = trim; g.lineWidth = 1.5; g.stroke();
  rr(g, 1540, 92, 20, 8, 3); fs(g, trim, 1.5); circ(g, 1550, 170, 6); fs(g, trim, 1.5);
  for (let i = 0; i < 5; i++) { const x = 1510 + i * 20; g.strokeStyle = 'rgba(220,240,255,.7)'; g.lineWidth = 1; g.beginPath(); g.moveTo(1550, 172); g.quadraticCurveTo(x, 190, x, 205); g.stroke(); }
  g.beginPath(); g.moveTo(1490, 205); g.quadraticCurveTo(1550, 170, 1610, 205); g.lineTo(1600, 215); g.quadraticCurveTo(1550, 196, 1500, 215); g.closePath(); fs(g, trim, 2.5);
  for (const k of [1494, 1606]) { circ(g, k, 206, 6); fs(g, '#fff0c0', 1.5); }
  for (let i = 0; i < 6; i++) { const x = 1500 + i * 20; g.beginPath(); g.moveTo(x, 214); g.lineTo(x + 4, 232 + (i % 2) * 6); g.lineTo(x + 8, 214); fs(g, 'rgba(200,230,255,.85)', 1.5); g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(x + 3, 216, 1.5, 8); }
  // end doors
  cometEndDoor(g, 50, fl, 'SLEEPER', -1); cometEndDoor(g, 1950, fl, 'DINING', 1);
}
// ============================================================
// SCENE 2 — The Lounge Car & Observation Dome
// ============================================================
cometScene({
  id: 'comet_lounge', name: 'Lounge Car', w: 2000, h: 540, ground: 'carpet', inside: true, skyRects: [[820, -140, 540, 362], [1420, 132, 150, 172], [1660, 132, 150, 172]],
  grounds: [[0, 2000, 460]],
  ladders: [{ x: 850, top: 222, bot: 460, style: 'metal' }],
  plats: [
    { x: 150, y: 420, w: 250, s: 'wood', draw: () => { } },
    { x: 480, y: 372, w: 150, s: 'wood', draw: () => { } },
    { x: 690, y: 272, w: 90, s: 'wood', draw: () => { } },
    { x: 830, y: 222, w: 520, s: 'metal' },
    { x: 1495, y: 205, w: 110, s: 'brass', draw: () => { } },
  ],
  exits: {
    left: { to: 'comet_sleeper', spawn: { x: 1900, y: 460 }, cond: () => F('comet_theft') },
    right: { to: 'comet_dining', spawn: { x: 100, y: 460 }, cond: () => F('comet_theft') },
  },
  back(c) {
    const acc = F('comet_accused'), lens = F('comet_lens_done'), red = cometEmergency();
    cometCache(c, 'lg' + (acc ? 1 : 0) + (lens ? 1 : 0) + (red ? 1 : 0), 0, -60, 2000, 524, (g) => cometLoungeArt(g, acc, lens, red));
    // living light
    cometGlow(c, 275, 300, 170, '180,140,255', 0.22);
    for (let i = 0; i < 12; i++) { const sx = 160 + hash(i) * 230, sy = 170 + hash(i + 4) * 220, a = 0.5 + 0.5 * Math.sin(T * 3 + i); c.fillStyle = `rgba(255,230,160,${a})`; star(c, sx, sy, 4, 1.5); c.fill(); if (a > 0.85) cometGlow(c, sx, sy, 12, '255,230,160', 0.6); }
    c.save(); c.globalCompositeOperation = 'lighter'; cometBeam(c, 275, 96, 30, 240, 324, '255,236,190', 0.1 + Math.sin(T * 1.3) * 0.015); c.restore();
    for (const lx of [120, 470, 1590, 1880]) cometSconceGlow(c, lx, 104, red);
    cometGlow(c, 1130, 384, 70, '255,214,140', 0.55);
    cometGlow(c, 1550, 218, 120, red ? '255,140,140' : '255,230,170', 0.4);
    for (let i = 0; i < 6; i++) { const x = 1504 + i * 20, y = 230 + (i % 2) * 6, a = Math.max(0, Math.sin(T * 2.4 + i * 1.7)); if (a > 0.6) { c.fillStyle = `rgba(255,255,255,${a})`; star(c, x, y, 4, 1); c.fill(); } }
    for (let i = 0; i < 5; i++) { const a = Math.max(0, Math.sin(T * 1.7 + i * 2.1)); if (a > 0.7) { c.fillStyle = `rgba(255,255,255,${a})`; star(c, 1459 + i * 36, 322, 4, 1); c.fill(); } }
    cometMotes(c, 120, 1900, 130, 430, red ? '255,170,170' : '255,230,180');
    // stars drifting past the dome glass
    for (let i = 0; i < 6; i++) { const x = 840 + cmod(hash(i * 3) * 500 - cometTrain.scroll * 0.05, 500), y = -20 + hash(i * 7) * 160; c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(x, y, 2, 2); }
  },
  mid(c) { cometCache(c, 'lg-floor', 0, 456, 2000, 90, (g) => { cometCarpet(g, 0, 2000, 460, '#5a2450', '#d9ae55'); g.fillStyle = 'rgba(98,198,201,.35)'; ell(g, 1130, 492, 210, 22); g.fill(); g.strokeStyle = 'rgba(217,174,85,.8)'; g.lineWidth = 3; ell(g, 1130, 492, 200, 18); g.stroke(); g.lineWidth = 1.5; ell(g, 1130, 492, 170, 13); g.stroke(); }); },
  front(c) {
    // Wickery's lantern stand + whistled notes
    const w = cometActor('comet_lounge', 'Mr. Wickery');
    if (w && (!w.cond || w.cond()) && F('comet_wick_in') && !F('comet_wick_fled')) {
      c.fillStyle = INK; c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center';
      for (let i = 0; i < 2; i++) { const k = (T * 0.5 + i * 0.5) % 1; c.globalAlpha = 1 - k; c.fillText(i ? '♫' : '♪', w.x + 20 + k * 30, w.y - 140 - k * 50); } c.globalAlpha = 1;
    }
  },
  update(dt) { },
  onEnter() { if (!F('comet_theft')) cometTheftCutscene(); },
  fore(c) { cometForeIn(c, 1, '#1a0e22'); },
  actors: [
    { name: 'Conductor Bellweather', x: 1300, y: 460, look: COMET_LOOK.conductor, voice: 0.85, talk() { cometConductorTalk(); } },
    { name: 'The Amazing Vesper', x: 275, y: 420, look: COMET_LOOK.vesper, voice: 1.15, cond: () => !F('comet_gather') || F('comet_accused'), talk() { cometVesperTalk(); } },
    { name: 'Professor Quibble', x: 1150, y: 222, look: COMET_LOOK.prof, voice: 1.05, cond: () => !F('comet_gather') || F('comet_accused'), use(id) { return cometProfUse(id); }, talk() { cometProfTalk(); } },
    { name: 'Mr. Wickery', x: 1720, y: 460, look: COMET_LOOK.wick, voice: 0.95, cond: () => F('comet_wick_in') && !F('comet_wick_fled'), update(dt, a) {
      if (a.climbing) { a.y -= 260 * dt; a.moving = true; if (a.y <= 150) { a.climbing = false; setF('comet_wick_fled'); } }
    }, talk() { cometWickTalk(); } },
    { name: 'Mothlight Lantern Stand', x: 1840, y: 460, w: 120, h: 170, cond: () => F('comet_wick_in'), draw(c, t) {
      rr(c, -56, -100, 112, 12, 3); fs(c, '#7a4527'); rr(c, -52, -88, 8, 88, 2); fs(c, '#5a3018', 2); rr(c, 44, -88, 8, 88, 2); fs(c, '#5a3018', 2); rr(c, -56, -44, 112, 8, 3); fs(c, '#7a4527', 2);
      for (let i = 0; i < 2; i++) cometLantern(c, -38 + i * 30, -100, 0.85, false);
      for (let i = 0; i < 3; i++) cometLantern(c, -32 + i * 32, -44, 0.85, false);
      if (!F('comet_wick_fled')) { cometLantern(c, 30, -100, 1.25, true); c.save(); c.translate(48, -150); c.rotate(0.25); c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-14, 2); c.lineTo(0, 0); c.stroke(); rr(c, 0, -9, 64, 18, 3); fs(c, '#fff8ea', 1.5); c.fillStyle = '#e8524a'; c.font = '800 8px Nunito, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('NOT FOR SALE', 4, 0); c.restore(); }
      rr(c, -3, -190, 6, 50, 2); fs(c, '#5a3018', 1.5); cometLabel(c, 'MOTHLIGHT · 99 coins', 0, -196, 10, '#221c35', '#ffd25a'); cometMothLogo(c, -70, -196, 0.5);
    }, talk() {
      setF('comet_saw_granny');
      say([[null, 'Mothlight Lanterns: “The light moths can’t resist!” Every lantern has a little moth stamped on it. 99 coins each.'],
        ...(F('comet_wick_fled') ? [] : [[null, 'One lantern sits apart, its shutters clamped shut. A tag says: NOT FOR SALE (GRANNY’S). It feels warm, like a mug of cocoa.'], ['me', 'Warm? A lantern with its shutters closed... and nothing lit inside?']])]);
    } },
    { name: 'Playbill Poster', x: 447, y: 330, w: 70, h: 100, cond: () => F('comet_theft'), talk() { say([[null, 'A poster for tonight’s show. There’s a stack of spare playbills tucked behind it.'], () => { if (!has('comet_playbill')) give('comet_playbill'); }]); } },
    { name: 'Grand Piano', x: 555, y: 460, w: 150, h: 100, cond: () => F('comet_theft'), talk() { say([[null, 'A gleaming grand piano. Underneath it: a purple sequin, a pigeon feather and a soggy tissue.'], ['me', 'Someone was hiding under here. Someone with sequins... and a pigeon.']]); } },
    { name: 'Telescope', x: 1250, y: 222, w: 70, h: 80, cond: () => F('comet_theft'), use(id) { return cometProfUse(id); }, talk() { if (F('comet_lens_done')) cometTelescopeView(); else say([[null, 'A big brass telescope. The slot for its main lens is empty.']]); } },
    { name: 'Roof Hatch', x: 1060, y: 222, w: 80, h: 90, door: 'comet_roof', spawn: { x: 200, y: 420 }, hint: 'Climb out: Roof Hatch', cond: () => F('comet_accused') && !F('comet_caught') },
    // the gathering (for the accusation)
    { name: 'Duchess Marigold', x: 520, y: 460, look: COMET_LOOK.duchess, voice: 0.9, cond: () => F('comet_gather') && !F('comet_accused'), talk() { say([['Duchess Marigold', 'Well? Get on with it, darling. I haven’t got all night. Well, I do. But still.']]); } },
    { name: 'Captain Rook', x: 680, y: 460, look: COMET_LOOK.rook, voice: 0.75, cond: () => F('comet_gather') && !F('comet_accused'), talk() { say([['Captain Rook', 'Name the rascal, deputy! I’ll... I’ll sit right here. Away from the windows.']]); } },
    { name: 'Silas Gloam', x: 1440, y: 460, look: COMET_LOOK.gloam, voice: 0.7, cond: () => F('comet_gather') && !F('comet_accused'), talk() { say([['Silas Gloam', 'The moment of truth arrives, / to ruin one of our lives.']]); } },
    { name: 'Professor Quibble', x: 1000, y: 460, look: COMET_LOOK.prof, voice: 1.05, cond: () => F('comet_gather') && !F('comet_accused'), talk() { say([['Professor Quibble', 'Present your evidence, deputy! Science demands it!']]); } },
    { name: 'Chef Lumpkin', x: 1580, y: 460, look: COMET_LOOK.chef, voice: 0.9, cond: () => F('comet_gather') && !F('comet_accused'), talk() { say([['Chef Lumpkin', 'I left a soufflé in the oven for this. Make it quick, or make it dramatic!']]); } },
  ],
  pickups: [
    { key: 'comet_lc1', coin: 5, x: 520, y: 340, cond: () => F('comet_theft') }, { key: 'comet_lc2', coin: 5, x: 590, y: 340, cond: () => F('comet_theft') },
    { key: 'comet_lc3', coin: 5, x: 960, y: 192, cond: () => F('comet_theft') }, { key: 'comet_lc4', coin: 5, x: 1300, y: 192, cond: () => F('comet_theft') },
    { key: 'comet_page_pick', item: 'comet_page', x: 735, y: 242, cond: () => F('comet_theft') && !F('comet_page_done') },
    { key: 'secret_comet_chandelier', coin: 20, secret: true, x: 1550, y: 170, cond: () => F('comet_theft'), draw: cometCharm, onGet() { cometSecretToast(); } },
  ],
});
function cometLantern(c, x, gy, s, granny) {
  c.save(); c.translate(x, gy); c.scale(s, s);
  c.beginPath(); c.arc(0, -40, 7, Math.PI, 0); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  rr(c, -13, -36, 26, 6, 2); fs(c, '#d9ae55', 2);
  rr(c, -11, -30, 22, 26, 4); fs(c, granny ? '#5a3a2a' : 'rgba(255,240,190,.85)', 2.5);
  if (!granny) { c.fillStyle = 'rgba(255,210,120,.45)'; rr(c, -9, -18, 18, 13, 3); c.fill(); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(-8, -27, 2, 18); c.strokeStyle = 'rgba(160,110,40,.7)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-4, -30); c.lineTo(-4, -4); c.moveTo(4, -30); c.lineTo(4, -4); c.stroke(); }
  if (granny) { c.fillStyle = '#ffe7a0'; for (let i = 0; i < 3; i++) c.fillRect(-8, -26 + i * 8, 16, 1.5 + Math.sin(T * 4 + i) * 0.6); const g = c.createRadialGradient(0, -17, 0, 0, -17, 26); g.addColorStop(0, 'rgba(201,184,255,.35)'); g.addColorStop(1, 'rgba(201,184,255,0)'); c.fillStyle = g; circ(c, 0, -17, 26); c.fill(); }
  else cometMothLogo(c, 0, -18, 0.32, '#c98a3a');
  rr(c, -14, -6, 28, 6, 2); fs(c, '#d9ae55', 2);
  c.restore();
}

// ---------- the theft (plays once, about a minute after boarding) ----------
function cometTheftCutscene() {
  const con = cometActor('comet_lounge', 'Conductor Bellweather'), wick = cometActor('comet_lounge', 'Mr. Wickery');
  con.x = 1500; con.y = 460;
  cometTrain.override = 0; cometTrain.lightsRed = false;
  const sparks = () => { for (let i = 0; i < 3; i++) burst(1960 + i * 10, 300 + i * 30, ['#c9b8ff', '#ffd25a', '#fff'], 14, 320); sfx('zap'); flash('#c9b8ff', 0.35); };
  cutscene([
    { say: [[null, 'The doors hiss shut. With a toot and a whoosh, the Comet Line lifts away from Fogmoor Junction and sails out over a sea of clouds.']] },
    { do: () => { cometTrain.override = 1; sfx('whistle'); } },
    { wait: 1.2 },
    { say: [
      ['Conductor Bellweather', 'Nine o’clock precisely! Not one second late! Oh, I could cry.', { mood: 'happy' }],
      ['The Amazing Vesper', 'Ladies! Gentlemen! Confused pigeons! Prepare to be amaaazed!', { mood: 'happy' }],
      ['Professor Quibble', 'Shh! Some of us are doing SCIENCE up here!'],
    ] },
    { do: () => { cometV3Ship({ on: true, x: 2600, y: 40, z: -1500, tx: 1150, ty: 60, sp: 0.5, light: 0 }); } },
    { cam: 1090, y: 200, t: 1.6 },
    { say: [
      ['Professor Quibble', 'Hm. That cloud-ship has been keeping pace with us since Fogmoor. No lights. No flag. Just a winged letter on its balloon.'],
      ['Conductor Bellweather', 'Pay it no mind! Next stop: the Twilight Tunnel. The Comet Heart always dims to a sleepy little ember in tunnels. Perfectly normal!'],
    ] },
    { do: () => { cometV3Ship({ tx: -900, sp: 0.35 }); } },
    { cam: null },
    { say: [[null, 'At exactly 9:40, the train plunges into the Twilight Tunnel...']] },
    { do: () => { cometTrain.darkTarget = 0.93; sfx('whoosh'); cometV3Ship({ on: false }); } },
    { wait: 1.1 },
    { say: [[null, 'Total darkness. Footsteps hurry past below the dome. Somebody is whistling a jolly little tune.']] },
    { do: () => { sfx('step'); shake(2, 0.3); } }, { wait: 0.5 },
    { do: sparks }, { wait: 0.35 }, { do: sparks }, { wait: 0.3 },
    { do: () => { sfx('crack'); shake(6, 0.5); } },
    { say: [
      [null, 'CRACK! Violet sparks spit from the front of the train. A clank. A clack, clack, clack, clack.'],
      ['Duchess Marigold', '*from the sleeper car* EEEEEEEEK!', { mood: 'wow' }],
      ['The Amazing Vesper', 'Who screamed?! Was it me? It might have been me!', { mood: 'wow' }],
    ] },
    { do: () => { cometTrain.darkTarget = 0.35; cometTrain.lightsRed = true; cometTrain.override = 0; shake(14, 1.6); sfx('steam'); sfx('scrape'); flash('#ff4a4a', 0.3); } },
    { wait: 1.4 },
    { say: [
      [null, 'The train bursts out of the tunnel. It shudders... groans... and grinds slower, and slower, and stops, hanging in the clouds. The lamps flicker to emergency red.'],
      ['Conductor Bellweather', 'We’re... STOPPING? The Comet Line never stops between stations!', { mood: 'wow' }],
    ] },
    { do: () => { cometTrain.darkTarget = 0; con.walkTo = 2010; con.walkSpeed = 300; } },
    { wait: 1.4 },
    { do: () => { con.walkTo = 1300; con.walkSpeed = 220; } },
    { wait: 2.0 },
    { say: [
      ['Conductor Bellweather', 'Catastrophe! Calamity! CATAPULT! ...No, wait, not catapult.', { mood: 'wow' }],
      ['Conductor Bellweather', 'The COMET HEART is GONE! Somebody took it from the engine while we were in the tunnel!', { mood: 'sad' }],
      ['Professor Quibble', 'The emergency lamps have about an hour of oil. After that: total darkness. Scientifically speaking: yikes.'],
    ] },
    { photo: 'Lights out on the Comet Line!' },
    { do: () => { setF('comet_wick_in'); wick.x = -30; wick.walkTo = 1720; wick.walkSpeed = 200; } },
    { wait: 1.8 },
    { say: [
      ['Mr. Wickery', '*Yaaawn!* What’d I miss? I was sound asleep! Snoring away!', { mood: 'happy' }],
      ['Mr. Wickery', 'Ooh, it’s getting dark, isn’t it? LANTERNS! Get your Mothlight lanterns! Emergency prices! Only 99 coins!'],
      ['Conductor Bellweather', 'Nobody leaves this train! ...Which is easy, because we’re in the sky.'],
      ['Conductor Bellweather', 'You there, {name}! You have the look of a sharp-eyed traveler. Will you help me catch the thief?'],
      { choices: [
        ['I’ll crack this case!', [['Conductor Bellweather', 'That’s the spirit!', { mood: 'happy' }]]],
        ['Me? A detective?', [['Conductor Bellweather', 'Yes, you! By the power vested in me by the Comet Line, I deputize you!', { mood: 'happy' }]]],
      ] },
    ] },
    { do: () => { setF('comet_theft'); cometTrain.lightsRed = null; cometTrain.override = null; give('comet_notebook'); } },
    { say: [
      ['Conductor Bellweather', 'Take this case notebook. It keeps track of everything you learn. Read it in your Backpack whenever you’re stuck.'],
      ['Conductor Bellweather', 'Start at the scene of the crime: the locomotive cab, at the very front. Go right, through the dining car and the tender.'],
      ['Conductor Bellweather', 'Then question everyone. Somebody on this train is lying!'],
    ] },
    { card: ['Chapter 2', 'Six Suspects'] },
  ]);
}

// ---------- conductor (lounge) ----------
function cometReady() { return cometProofScene() && has('comet_record') && has('comet_decoded') && F('comet_boarders_done') && F('comet_morse_done'); }
function cometConductorTalk() {
  if (F('comet_caught')) return say([['Conductor Bellweather', 'The engine cab, deputy! Mags needs the Heart!']]);
  if (F('comet_accused')) return cometMailChoice();
  if (F('comet_gather')) { say([['Conductor Bellweather', 'Everyone is here. Ready to name the thief?'], { choices: [['Yes. Show me the evidence board.', [() => openPuzzle(cometAccusePuzzle())]], ['Give me a moment.', [['Conductor Bellweather', 'Take your time. *checks watch* ...Not too much time.']]]] }]); return; }
  if (cometPostActive()) return cometPostBrief();
  if (cometReady() && typeof atlasGate === 'function' && atlasGate('comet')) return;
  if (cometReady()) {
    say([
      ['me', 'Conductor, I know who stole the Comet Heart. And I can prove it.'],
      ['Conductor Bellweather', 'You DO? Splendid! Smashing! Stupendous! I’ll gather every passenger in the lounge at once!', { mood: 'happy' }],
    ], () => cometGather());
    return;
  }
  const missing = [];
  if (!cometProofScene()) missing.push('something that puts the thief AT THE SCENE');
  if (!has('comet_record')) missing.push('proof that somebody’s ALIBI is a fib');
  if (!has('comet_decoded')) missing.push('a MOTIVE');
  if (F('comet_board_go') && !F('comet_boarders_done')) missing.push('those pirates seen off my dining car');
  if (F('comet_boarders_done') && !F('comet_morse_done')) missing.push('what that pirate ship’s blinking lamp is saying (Gus reads Morse' + (F('comet_gus_hears') ? ')' : ', once he has his ear trumpet)'));
  const three = cometProofCount() >= 3;
  say([
    ...(three && F('comet_boarders_done') ? [['Conductor Bellweather', 'Three proofs! Splendid. But I won’t gather a soul while that pirate ship is winking at somebody on my train.'], ['Conductor Bellweather', 'Find out what its lamp is saying, deputy. Old Gus in the caboose reads Morse.']]
      : three && F('comet_board_go') ? [['Conductor Bellweather', 'Three proofs! Splendid. But there are PIRATES on my dining car, deputy. See them off first!']]
      : [['Conductor Bellweather', 'Deputy! Any news?']]),
    cometMenu('Conductor Bellweather', [
      { id: 'con_need', q: 'What do I need to accuse someone?', again: true, a: () => [['Conductor Bellweather', 'A proper accusation needs three proofs: something that puts the thief at the scene, proof that their alibi is a fib, and a motive.'], F('comet_board_go') ? ['Conductor Bellweather', 'And with pirates about, I want to know what that cloud-ship is signalling before I gather anybody.'] : ['Conductor Bellweather', 'When you have all three, come to me and I’ll gather everyone here in the lounge.']] },
      { id: 'con_heart', q: 'What exactly is the Comet Heart?', a: [['Conductor Bellweather', 'A glowing stone, as big as a grapefruit. It fell from the sky over Fogmoor long ago, and it has powered the Comet Line ever since. Engine, lights, brakes, everything.'], ['Conductor Bellweather', 'It’s warm, it hums, and it’s lighter than it looks. Mags says if it ever got loose, it would float off like a soap bubble.']] },
      { id: 'con_who', q: 'Who’s on board?', a: [['Conductor Bellweather', 'In the lounge: the magician, the Professor up in the dome, and that lantern fellow. In the dining car: Captain Rook, the poet Mr. Gloam and Chef Lumpkin.'], ['Conductor Bellweather', 'The Duchess is in her sleeper compartment. Ozzie the porter is in the sleeper car, young Pip is in the baggage car, and old Gus runs the telegraph in the caboose at the very back.']] },
      { id: 'con_late', q: 'How late are we?', a: () => [['Conductor Bellweather', cometLateLine(), { mood: 'sad' }]] },
      { id: 'con_hint', q: 'I’m stuck. Any advice?', again: true, when: () => F('comet_saw_cradle'), a: () => [['Conductor Bellweather', 'Still missing: ' + (missing.length ? missing.join('; ') : 'nothing!') + '.'], ['Conductor Bellweather', 'Your case notebook has everything you’ve learned so far. And your Journal knows what to do next.']] },
    ], cometLateLine()),
  ]);
}
function cometGather() {
  startFade(() => {
    setF('comet_gather');
    const con = cometActor('comet_lounge', 'Conductor Bellweather'); con.x = 1250;
    const w = cometActor('comet_lounge', 'Mr. Wickery'); w.x = 1720;
    P.x = 1120; P.y = 460; P.vx = 0; P.facing = 1; snapCamera();
    setTimeout(() => say([
      [null, 'Every passenger crowds into the lounge car under the red emergency lamps.'],
      ['Conductor Bellweather', 'Ladies and gentlemen! Our deputy has solved the case! Deputy, the floor is yours.'],
      ['Silas Gloam', 'A hush falls on the crowd, / the guilty heart beats loud.'],
      ['Mr. Wickery', '*whistles nervously*'],
      ['Conductor Bellweather', 'Pick the thief and the three proofs on the evidence board. Take your time. Not too much time.'],
    ], () => openPuzzle(cometAccusePuzzle())), 500);
  });
}
function cometMailChoice() {
  let roof = false;
  say([
    ['Conductor Bellweather', 'Wickery is heading for a mail van on the roof. I can open the points board. Or you can chase him through the dome hatch.'],
    { choices: [['Let me steer his getaway van.', []], ['I’ll go up on the roof!', [() => { roof = true; }, ['Conductor Bellweather', 'Up the ladder! Mind the tunnels. Come back if you need the board.']]]]}
  ], () => {
    if (!roof) openPuzzle(cometDispatchPuzzle());
  });
}

function cometAccused() {
  const w = cometActor('comet_lounge', 'Mr. Wickery');
  cutscene([
    { say: [
      [null, 'The whole lounge gasps. Somebody drops a teacup. It’s Ozzie. Gravity’s fault.'],
      ['Mr. Wickery', 'Curses! Foiled by a kid with a notebook!', { mood: 'angry' }],
      [null, 'Wickery staggers back. Something small and brass-edged flutters out of his coat pocket and lands at your feet.'],
    ] },
    { do: () => { give('comet_stub'); sfx('page'); } },
    { say: [
      [null, 'A ticket stub. MOTHLIGHT EXPRESS · ADMIT ONE. Two tiny holes. Signed by the sender himself.'],
      ['me', 'A private mail ticket! You’re not just a lantern salesman. You’re MOTH, the pirates’ man on the inside!'],
      ['Mr. Wickery', '...Well, well. The kid reads Morse AND ticket stubs.', { mood: 'smug' }],
      ['Mr. Wickery', 'Lantern sales? That was only my little bonus. I’m after a whole town. A town’s worth of postage, anyway.'],
      ['Duchess Marigold', 'You scoundrel! You... you SALESMAN!', { mood: 'angry' }],
      ['Mr. Wickery', 'And the Heart isn’t staying in MY pocket. It’s going for a little ride. Toodle-oo!', { mood: 'happy' }],
    ] },
    { do: () => { w.walkTo = 914; w.walkSpeed = 420; } },
    { wait: 1.4 },
    { do: () => { setF('comet_accused'); sfx('lever'); shake(14, 1.2); sfx('steam'); } },
    { say: [[null, 'Wickery yanks the BRAKE RELEASE lever! The train lurches, tips forward... and starts rolling downhill toward the Cloudbank Viaduct, faster and faster!']] },
    { card: ['Chapter 4', 'The Runaway'] },
    { do: () => { w.walkTo = 850; w.onArrive = () => { w.climbing = true; }; } },
    { wait: 1.6 },
    { say: [
      ['Conductor Bellweather', 'He’s gone up through the dome hatch onto the ROOF! With the Heart! And we’re a RUNAWAY TRAIN!', { mood: 'wow' }],
      ['Professor Quibble', 'Deputy! Take my Starcatcher Net! If that Heart gets loose, it will float off like a soap bubble!'],
    ] },
    { do: () => give('comet_net') },
    { say: [
      ['Captain Rook', 'And LOOK! That pirate ship is right above us... lowering a great big brass CLAW!', { mood: 'wow' }],
      ['me', 'Wait. His ticket has two holes. On the back, in tiny letters… “MOTH. Mail transfer two minutes before the viaduct.”'],
      ['Conductor Bellweather', 'Our mail vans run on their own rails along the roof. He’s going to POST HIMSELF to the pirates!'],
      ...(F('comet_ferret_done') ? [['Duchess Marigold', 'Sir Reginald stole his little van key. See the engraving? 9:48! Who’s a very good thief?']]: []),
    ] },
  ], () => { setF('comet_wick_fled'); badge('comet_b_detective'); cometMailChoice(); });
}

// ============================================================
// Lounge characters
// ============================================================
function cometVesperTalk() {
  if (F('comet_accused')) { say([['The Amazing Vesper', F('comet_caught') ? 'You caught him! I shall make him vanish... into a jail cell. Ta-da!' : 'Go get him, darling! I’d help, but it’s windy up there and my hat is a rental.']]); return; }
  say([
    ['The Amazing Vesper', F('comet_q_vesp_who') ? 'Back for an encore, darling?' : 'Ah! An audience! Pick a card, any card!', { mood: 'happy' }],
    cometMenu('The Amazing Vesper', [
      { id: 'vesp_who', q: 'Who are you?', a: [['The Amazing Vesper', 'The Amazing Vesper! On posters I am THE MIDNIGHT MOTH. Vanishings! Card tricks! A dove!'], ['The Amazing Vesper', '...The dove is a pigeon named Doug. Doves are expensive.'], ['The Amazing Vesper', 'Is THIS your card?'], ['me', 'I didn’t pick a card.'], ['The Amazing Vesper', 'Then it’s MY card. Amazing!', { mood: 'happy' }]] },
      { id: 'vesp_alibi', q: 'Where were you during the tunnel?', a: [['The Amazing Vesper', 'On stage! Mid-trick! I was making a coin vanish... and then EVERYTHING vanished. Including me. Ahem.'], ['me', '(That sounds like a very slippery answer.)']] },
      { id: 'vesp_saw', q: 'Did you notice anything strange?', a: [['The Amazing Vesper', 'Someone hurried past in the dark. Whistling! A jolly, horrible little tune. And they smelled like a lamp shop. Oily.']] },
      { id: 'vesp_playbill', q: 'Your stage name is “The Midnight Moth”?', when: () => has('comet_playbill'), a: [['The Amazing Vesper', 'Moths love lights, darling. I love SPOTLIGHTS. But steal the biggest light in the sky? Never. I’d rather perform under it.']] },
      { id: 'vesp_piano', q: 'The Professor says you were under the piano...', when: () => F('comet_q_prof_saw'), a: [['The Amazing Vesper', '...', { mood: 'sad' }], ['The Amazing Vesper', 'Fine! Yes! I hid under the piano for the whole tunnel. I’m afraid of the dark. A MAGICIAN who’s afraid of the dark!'], ['The Amazing Vesper', 'Please don’t tell Doug. He looks up to me.'], () => { setF('comet_al_vesper'); setF('comet_sec_vesper'); }] },
      { id: 'vesp_glove', q: 'Is this scorched glove yours?', when: () => has('comet_glove'), a: [['The Amazing Vesper', 'Ew, no. My gloves are white silk, darling. Silk would sizzle like bacon on that Heart.']] },
      { id: 'vesp_moth', q: 'The secret telegram is signed “MOTH.”', when: () => has('comet_decoded'), a: [['The Amazing Vesper', 'MOTH? I sign everything “Vesper,” with a little heart over the V.'], ['The Amazing Vesper', '...Hmm. Who ELSE on this train has moths? Oh! Those lanterns over there have a little moth stamped on every one!', { mood: 'wow' }]] },
    ], 'Thank you, thank you! I’m here all week. Well, all night. We’re stuck.'),
  ]);
}
function cometProfTalk() {
  if (F('comet_accused')) { say([['Professor Quibble', F('comet_caught') ? 'You caught it! A real fallen star, back where it belongs. I may write a paper about you.' : 'Use the net, deputy! A free Heart floats. Approach it calmly. Science is calm. Mostly.']]); return; }
  say([
    ['Professor Quibble', F('comet_q_prof_who') ? 'Ah, the deputy. Back for more facts?' : 'Mind the telescope! It’s older than both of us put together.'],
    cometMenu('Professor Quibble', [
      { id: 'prof_who', q: 'Who are you?', a: [['Professor Quibble', 'Professor Ottoline Quibble, astronomer. I believe the Comet Heart is a REAL fallen star. Nobody listens to me.'], ['Professor Quibble', 'I’ve been begging to study it for years. The Comet Line keeps saying no. Rude.']] },
      { id: 'prof_alibi', q: 'Where were you during the tunnel?', a: [['Professor Quibble', 'Right here in the dome, timing the tunnel with my stopwatch. I time everything. I timed this sentence. Four seconds.'], ['Professor Quibble', 'Here, read my star log. Everything I heard, to the second.'], () => { give('comet_starlog'); setF('comet_al_prof'); }] },
      { id: 'prof_saw', q: 'Did you notice anything?', a: [['Professor Quibble', 'Footsteps, right under the dome! Someone hurried FORWARD at the start of the tunnel and BACK two minutes later. Whistling a jolly tune both ways.'], ['Professor Quibble', 'Also: the magician was under the piano, whimpering, the whole time. I could hear her sniffles. Poor dear.'], () => setF('comet_al_vesper')] },
      { id: 'prof_chalk', q: 'Is this chalky note yours?', when: () => has('comet_chalknote'), a: [['Professor Quibble', '...Ah.', { mood: 'sad' }], ['Professor Quibble', 'Yes. I sneaked into the cab at 9:05 and measured the Heart. 7.3 inches! Mags would have said no.'], ['Professor Quibble', 'But I MEASURED it, deputy, I didn’t STEAL it. A scientist puts things back exactly where she found them.'], () => setF('comet_sec_prof')] },
      { id: 'prof_lens', q: 'Is something wrong with your telescope?', when: () => !F('comet_lens_done'), a: [['Professor Quibble', 'My best lens is MISSING! It vanished from my compartment this afternoon. Something small and sneaky took it. I heard a little snuffle.'], ['Professor Quibble', 'Without it, the telescope is just a very expensive tube.'], () => setF('comet_lens_asked')] },
    ], 'Off you go. Observe everything!'),
  ]);
}
function cometProfUse(id) {
  if (id === 'comet_lens') {
    take('comet_lens'); setF('comet_lens_done');
    say([['Professor Quibble', 'My LENS! Where did you... a cloud-ferret’s nest? Of course. Shiny things.', { mood: 'happy' }], () => { addCoins(25, 1150, 120); sfx('magic'); }, ['Professor Quibble', 'Have a look through the telescope, deputy. Go on.']], () => cometTelescopeView());
    return true;
  }
  if (id === 'comet_chalknote') { say([['Professor Quibble', 'Ah. That. Yes. Ask me about it, I suppose.']]); return true; }
  return false;
}
function cometTelescopeView() {
  openNote({ title: 'Through the telescope', style: 'paper', w: 440, h: 220, draw(c, w, h, t) {
    c.fillStyle = '#120c2a'; c.fillRect(0, 0, w, h);
    c.save(); circ(c, w / 2, h / 2, 100); c.clip();
    c.fillStyle = vgrad(c, 0, h, ['#1a1440', '#3d2f7a']); c.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,248,220,${0.4 + 0.6 * Math.abs(Math.sin(t + i))})`; circ(c, hash(i) * w, hash(i + 7) * h, 1 + hash(i * 3) * 1.5); c.fill(); }
    const kx = w / 2 + 30, ky = h / 2 - 10;
    const g = c.createLinearGradient(kx, ky, kx - 160, ky - 40); g.addColorStop(0, 'rgba(210,240,255,.9)'); g.addColorStop(1, 'rgba(160,140,255,0)');
    c.fillStyle = g; c.beginPath(); c.moveTo(kx, ky - 8); c.quadraticCurveTo(kx - 90, ky - 40, kx - 170, ky - 50); c.quadraticCurveTo(kx - 90, ky - 10, kx, ky + 8); c.fill();
    cometHeart(c, kx, ky, 8, t);
    c.restore(); circ(c, w / 2, h / 2, 100); c.lineWidth = 8; c.strokeStyle = '#d9ae55'; c.stroke();
  }, text: 'A comet blazes across the sky, its tail glittering. Its head glows exactly like the Comet Heart: a crown of twelve points.\n“See?” whispers the Professor. “Same shape, same glow. The Heart is a piece of a comet. I KNEW it!”' });
}
function cometWickTalk() {
  if (F('comet_gather')) { say([['Mr. Wickery', '*whistles innocently* Lovely evening for an accusation. Of someone else.']]); return; }
  say([
    ['Mr. Wickery', rnd(['Lanterns! Mothlight lanterns! The light moths can’t resist! Only 99 coins!', 'Dark times call for bright lanterns! 99 coins! Emergency prices!', '*whistles a jolly little tune* Oh! A customer!']), { mood: 'happy' }],
    cometMenu('Mr. Wickery', [
      { id: 'wick_hi', q: 'Who are you?', a: [['Mr. Wickery', 'Thaddeus Wickery, salesman of the year, of Mothlight Lanterns! Finest lanterns in the sky, stamped with our little moth.'], ['Mr. Wickery', 'Business has been slow. Everyone has electric lights. But tonight? Tonight business is BOOMING!', { mood: 'happy' }]] },
      { id: 'wick_alibi', q: 'Where were you during the tunnel?', a: [['Mr. Wickery', 'Asleep! Tucked up in compartment C, snoring like a walrus with a whistle.'], ['Mr. Wickery', 'Ask anyone! The Duchess next door heard every single snore. Rock-solid, that is.'], () => setF('comet_wick_claim')] },
      { id: 'wick_slippers', q: 'Why are you wearing fluffy slippers?', a: [['Mr. Wickery', 'Rushed out of bed when we stopped, didn’t I? My boots are outside my door, waiting for the porter to polish them.'], ['Mr. Wickery', 'He hasn’t yet. Lazy lad.']] },
      { id: 'wick_granny', q: 'Why is that one lantern not for sale?', when: () => F('comet_saw_granny'), a: [['Mr. Wickery', 'That? Granny’s lantern! Sentimental value. It never opens. Er, I mean, it’s never for sale.'], ['Mr. Wickery', '*whistles very loudly*']] },
      { id: 'wick_whistle', q: 'Do you always whistle that tune?', when: () => F('comet_q_vesp_saw') || F('comet_q_prof_saw') || F('comet_q_rook_saw'), a: [['Mr. Wickery', 'Whistle? Me? I never whistle! *whistles* ...That was a sneeze. A musical sneeze.']] },
      { id: 'wick_glove', q: 'Is this scorched glove scrap yours?', when: () => has('comet_glove'), a: [['Mr. Wickery', 'Mine? Lots of people have heat-proof gloves! Chefs! Engineers! Lantern-makers like... er... OTHER lantern-makers!']] },
      { id: 'wick_record', q: 'I found a snoring record in your compartment.', when: () => has('comet_record'), a: [['Mr. Wickery', 'Very popular record, that. Everyone owns one. It’s a... relaxing genre.', { mood: 'wow' }], ['me', '(He’s sweating. A lot.)']] },
      { id: 'wick_tele', q: 'What do you know about “Mothlight Works”?', when: () => has('comet_decoded'), a: [['Mr. Wickery', 'Never heard of it! Who’s Granny? I don’t have a granny! I mean, I have a normal amount of grannies.'], ['Mr. Wickery', '*whistles so hard his hat wobbles*']] },
    ], 'Come back when you’ve got 99 coins! Or 98. I’m flexible.'),
  ]);
}

function cometChair(g, x, gy, k, col = '#2f6a6a') {
  g.save(); g.translate(x, gy); g.scale(k, 1);
  rr(g, -16, -112, 22, 112, 6); fs(g, '#6a3a2a');
  rr(g, -13, -106, 16, 58, 6); fs(g, col, 2); g.fillStyle = shade(col, -0.3); circ(g, -5, -90, 1.8); g.fill(); circ(g, -5, -70, 1.8); g.fill();
  rr(g, -20, -52, 44, 12, 4); fs(g, col, 2); rr(g, -20, -42, 44, 6, 2); fs(g, '#6a3a2a', 1.5);
  for (const lx of [-16, 18]) { rr(g, lx, -38, 5, 38, 2); fs(g, '#5a3018', 1.5); }
  g.restore();
}
function cometDiningArt(g, sc) {
  cometCar(g, sc, { x2: 1660, wall: '#2f5656', paper: 'stripe', wain: '#3a2a2a', curtain: '#e0a040', wins: [[180, 140], [480, 140], [780, 140], [1080, 140], [1380, 140]], winY: 140, winH: 160, lamps: [130, 430, 730, 1030, 1330, 1620], pil: false });
  // small framed pictures between the windows
  [[340, 0], [640, 1], [940, 2], [1240, 4]].forEach(([x, k]) => cometPicture(g, x, 196, 36, 46, k));
  // the galley: tiled walls, shelves, a hood over the stove
  cometCeiling(g, 1660, 2200, 64, '#3a3a4a', '#d9ae55', 'beam');
  g.fillStyle = '#e9e2cf'; g.fillRect(1660, 94, 540, 366);
  for (let x = 1660; x < 2200; x += 30) for (let y = 94; y < 460; y += 30) { const k = ((x - 1660) / 30 + (y - 94) / 30) % 2; g.fillStyle = k ? '#62c6c9' : '#eae4d4'; g.fillRect(x + 1, y + 1, 28, 28); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x + 3, y + 3, 10, 2); }
  g.fillStyle = '#3f9ea2'; g.fillRect(1660, 300, 540, 10); g.fillStyle = vgrad(g, 94, 460, ['rgba(20,10,30,.3)', 'rgba(20,10,30,0)', 'rgba(20,10,30,.25)']); g.fillRect(1660, 94, 540, 366);
  rr(g, 1652, 86, 556, 14, 3); fs(g, '#d9ae55', 2.5);
  g.fillStyle = INK; g.fillRect(1656, 94, 8, 366);
  for (const [y, n] of [[170, 6], [240, 5]]) {
    rr(g, 1720, y, 300, 10, 3); fs(g, '#7a4527', 2); for (const bx of [1730, 2000]) { g.beginPath(); g.moveTo(bx, y + 10); g.lineTo(bx + 10, y + 24); g.lineTo(bx + 10, y + 10); fs(g, '#5a3018', 1.5); }
    for (let i = 0; i < n; i++) { const col = ['#ffd25a', '#e8524a', '#4fb06a', '#ff8fb8', '#9b7bff', '#fff3d6'][i]; rr(g, 1730 + i * 48, y - 34, 30, 34, 6); fs(g, 'rgba(230,240,255,.9)', 2); rr(g, 1733 + i * 48, y - 24, 24, 22, 4); g.fillStyle = col; g.fill(); rr(g, 1732 + i * 48, y - 40, 26, 8, 3); fs(g, '#d9ae55', 1.5); rr(g, 1736 + i * 48, y - 20, 18, 9, 2); fs(g, '#fff8ea', 1); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(1734 + i * 48, y - 30, 3, 24); }
  }
  g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(2050, 110); g.lineTo(2180, 110); g.stroke(); g.strokeStyle = '#c9a24a'; g.lineWidth = 1.5; g.stroke();
  // utensil rail
  rr(g, 1700, 270, 10, 4, 1); for (const [ux, kind] of [[1700, 0], [1716, 1], [1732, 2]]) { g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(ux + 4, 276); g.lineTo(ux + 4, 300); g.stroke(); g.strokeStyle = '#c9c9d9'; g.lineWidth = 1.5; g.stroke(); if (kind === 0) { ell(g, ux + 4, 304, 5, 7); fs(g, '#c9c9d9', 1.5); } else if (kind === 1) { rr(g, ux, 300, 8, 12, 2); fs(g, '#c9c9d9', 1.5); } else { for (const d of [-3, 0, 3]) { g.beginPath(); g.moveTo(ux + 4 + d, 300); g.lineTo(ux + 4 + d, 310); g.stroke(); } } }
  // stove with hood, a pot
  g.beginPath(); g.moveTo(1930, 200); g.lineTo(2080, 200); g.lineTo(2060, 160); g.lineTo(1950, 160); g.closePath(); fs(g, '#8a8aa8', 2.5); rr(g, 1990, 94, 30, 68, 2); fs(g, '#7a7a9a', 2);
  rr(g, 1940, 300, 130, 160, 6); fs(g, '#3a3350', 3); rr(g, 1956, 360, 98, 70, 8); fs(g, '#221c35', 2.5);
  for (let i = 0; i < 4; i++) { circ(g, 1956 + i * 30, 330, 6); fs(g, '#d9ae55', 1.5); }
  rr(g, 1946, 296, 118, 8, 3); fs(g, '#5a5272', 2);
  rr(g, 1960, 262, 60, 38, 6); fs(g, '#c9c9d9', 2.5); rr(g, 1956, 258, 68, 8, 3); fs(g, '#a9a9c0', 2); rr(g, 1984, 248, 12, 10, 3); fs(g, '#a9a9c0', 1.5);
  // end doors
  cometEndDoor(g, 50, 460, 'LOUNGE', -1); cometEndDoor(g, 2150, 460, 'TENDER', 1);
  // five dining tables, one candle each
  for (const tx of [250, 550, 850, 1150, 1450]) {
    cometChair(g, tx - 96, 460, -1); cometChair(g, tx + 96, 460, 1);
    rr(g, tx - 8, 404, 16, 56, 3); fs(g, '#5a3018', 2); rr(g, tx - 30, 452, 60, 8, 3); fs(g, '#5a3018', 2);
    g.beginPath(); g.moveTo(tx - 76, 398); g.lineTo(tx + 76, 398); g.lineTo(tx + 82, 438); g.quadraticCurveTo(tx, 446, tx - 82, 438); g.closePath(); fs(g, '#fff8ea');
    g.strokeStyle = '#e0d4bc'; g.lineWidth = 2; g.beginPath(); g.moveTo(tx - 50, 400); g.quadraticCurveTo(tx - 54, 420, tx - 56, 441); g.moveTo(tx + 50, 400); g.quadraticCurveTo(tx + 54, 420, tx + 56, 441); g.moveTo(tx - 20, 402); g.lineTo(tx - 22, 444); g.moveTo(tx + 20, 402); g.lineTo(tx + 22, 444); g.stroke();
    g.fillStyle = '#e0a040'; g.fillRect(tx - 78, 404, 156, 3);
    for (const k of [-1, 1]) { ell(g, tx + k * 42, 396, 17, 4.5); fs(g, '#fff', 2); ell(g, tx + k * 42, 395, 10, 2.5); g.strokeStyle = '#62c6c9'; g.lineWidth = 1; g.stroke(); g.strokeStyle = '#a9a9c0'; g.lineWidth = 2; g.beginPath(); g.moveTo(tx + k * 64, 389); g.lineTo(tx + k * 64, 397); g.moveTo(tx + k * 20, 389); g.lineTo(tx + k * 20, 397); g.stroke(); g.beginPath(); g.moveTo(tx + k * 30 - 4, 380); g.lineTo(tx + k * 30 + 4, 380); g.lineTo(tx + k * 30 + 2, 390); g.lineTo(tx + k * 30 - 2, 390); g.closePath(); fs(g, 'rgba(220,240,255,.85)', 1.2); g.strokeStyle = INK; g.lineWidth = 1; g.beginPath(); g.moveTo(tx + k * 30, 390); g.lineTo(tx + k * 30, 397); g.stroke(); }
    cometCandleBase(g, tx, 398);
  }
  // Rook's cards
  for (let i = 0; i < 4; i++) { g.save(); g.translate(520 + i * 12, 393); g.rotate(-0.3 + i * 0.2); rr(g, -6, -9, 12, 16, 2); fs(g, i % 2 ? '#fff' : '#e8524a', 1.5); g.fillStyle = i % 2 ? '#e8524a' : '#fff'; star(g, 0, -1, 3, 1.2); g.fill(); g.restore(); }
  // Gloam's ink pot and four empty cocoa cups
  rr(g, 1120, 384, 14, 14, 3); fs(g, '#221c35', 2); g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(1127, 384); g.lineTo(1140, 360); g.stroke(); g.fillStyle = '#efe6d0'; g.beginPath(); g.moveTo(1140, 360); g.quadraticCurveTo(1150, 352, 1146, 344); g.quadraticCurveTo(1138, 354, 1140, 360); g.fill();
  for (let i = 0; i < 4; i++) { rr(g, 1158 + i * 12, 386, 10, 12, 2); fs(g, '#a0623d', 1.5); g.fillStyle = '#4a2a1a'; g.fillRect(1159 + i * 12, 387, 8, 2); }
}
// ============================================================
// SCENE 3 — The Dining Car
// ============================================================
cometScene({
  id: 'comet_dining', name: 'Dining Car', w: 2200, h: 540, ground: 'carpet', inside: true, skyRects: [180, 480, 780, 1080, 1380].map((x) => [x, 140, 140, 160]),
  grounds: [[0, 2200, 460]],
  exits: { left: { to: 'comet_lounge', spawn: { x: 1900, y: 460 } }, right: { to: 'comet_tender', spawn: { x: 90, y: 560 } } },
  back(c) {
    const red = cometEmergency();
    cometCache(c, 'dn' + (red ? 1 : 0), 0, -60, 2200, 524, (g) => cometDiningArt(g, this));
    // hanging pans sway with the train
    c.strokeStyle = INK; c.lineWidth = 3;
    for (let i = 0; i < 3; i++) { const px = 2070 + i * 40, sw = Math.sin(T * 2 + i) * 0.06; c.save(); c.translate(px, 110); c.rotate(sw); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 20); c.stroke(); circ(c, 0, 38, 16 - i * 2); fs(c, '#c07a5a', 2.5); circ(c, 0, 38, 10 - i * 2); c.fillStyle = 'rgba(80,30,10,.25)'; c.fill(); c.fillStyle = 'rgba(255,230,200,.5)'; ell(c, -5, 32, 3, 5, 0.5); c.fill(); rr(c, -3, 54 - i * 2, 6, 22, 2); fs(c, '#5a3018', 2); c.restore(); }
    // stove fire and steam
    const fk = 0.7 + Math.sin(T * 11) * 0.15 + Math.sin(T * 17) * 0.1;
    c.fillStyle = `rgba(255,140,60,${0.55 + fk * 0.2})`; rr(c, 1966, 400, 78, 20, 6); c.fill();
    for (let i = 0; i < 6; i++) { const fx = 1972 + i * 13, fh = 8 + Math.abs(Math.sin(T * 9 + i * 2)) * 8; c.fillStyle = '#ffd25a'; c.beginPath(); c.moveTo(fx - 4, 420); c.quadraticCurveTo(fx, 420 - fh * 2, fx + 4, 420); c.fill(); }
    cometGlow(c, 2005, 410, 70, '255,150,70', 0.5 * fk);
    cometSteam(c, 1990, 258, 5, 90, 20, 12, 0.7, 0.5);
    for (const lx of [130, 430, 730, 1030, 1330, 1620]) cometSconceGlow(c, lx, 104, red);
    // five candles, one per table
    for (const tx of [250, 550, 850, 1150, 1450]) cometCandleFlame(c, tx, 398);
    cometMotes(c, 60, 1640, 130, 420, red ? '255,170,170' : '255,230,180');
  },
  mid(c) { cometCache(c, 'dn-floor', 0, 456, 2200, 90, (g) => { cometCarpet(g, 0, 1660, 460, '#1f4a4a', '#e0a040'); g.fillStyle = '#d8d0bc'; g.fillRect(1660, 460, 540, 90); for (let x = 1660; x < 2200; x += 24) for (let y = 460; y < 550; y += 24) { g.fillStyle = ((x - 1660) / 24 + (y - 460) / 24) % 2 ? '#5a5270' : '#cfc6b0'; g.fillRect(x, y, 24, 24); } g.strokeStyle = INK; g.lineWidth = 2.5; g.beginPath(); g.moveTo(1660, 460); g.lineTo(2200, 460); g.stroke(); rr(g, 1652, 458, 12, 90, 2); fs(g, '#d9ae55', 2); }); },
  front(c) {
    // galley counter: Chef works behind it (and something glints back there)
    const sf = getF('comet_souffle', 0) % 2;
    cometCache(c, 'dn-counter' + sf, 1684, 320, 450, 142, (g) => {
      rr(g, 1700, 414, 420, 46, 6); fs(g, '#7a4527', 3); cometGrain(g, 1702, 418, 416, 40, 'rgba(30,10,0,.2)', 6, 1700);
      g.strokeStyle = '#5a3018'; g.lineWidth = 2.5; for (let x = 1720; x < 2110; x += 80) { rr(g, x, 424, 64, 28, 4); g.stroke(); circ(g, x + 32, 438, 3); fs(g, '#d9ae55', 1.2); }
      rr(g, 1692, 404, 436, 14, 4); fs(g, '#d9ae55', 2.5); g.fillStyle = 'rgba(255,255,230,.5)'; g.fillRect(1696, 406, 428, 2);
      rr(g, 1690, 370, 50, 34, 8); fs(g, '#fff8ea', 2.5); g.strokeStyle = 'rgba(200,180,150,.6)'; g.lineWidth = 1.5; for (let x = 1696; x < 1736; x += 6) { g.beginPath(); g.moveTo(x, 374); g.lineTo(x, 400); g.stroke(); }
      g.beginPath(); g.moveTo(1692, 370); g.quadraticCurveTo(1715, 330 + sf * 26, 1738, 370); fs(g, '#ffd8a8', 2.5); g.fillStyle = 'rgba(255,255,255,.5)'; ell(g, 1708, 364 - (1 - sf) * 12, 6, 3); g.fill();
      rr(g, 2010, 384, 70, 20, 6); fs(g, '#c9c9d9', 2.5); for (let i = 0; i < 3; i++) { circ(g, 2026 + i * 18, 384, 7); fs(g, ['#e8524a', '#4fb06a', '#ffd25a'][i], 1.5); g.fillStyle = 'rgba(255,255,255,.6)'; circ(g, 2024 + i * 18, 381, 2); g.fill(); }
      rr(g, 1800, 392, 80, 12, 3); fs(g, '#a0623d', 2); for (let i = 0; i < 5; i++) { g.fillStyle = ['#fff3d6', '#ff8fb8'][i % 2]; ell(g, 1812 + i * 14, 390, 6, 3); g.fill(); }
      rr(g, 1920, 380, 26, 24, 4); fs(g, '#e9e2cf', 2); g.strokeStyle = '#c9a24a'; g.lineWidth = 2; g.beginPath(); g.moveTo(1934, 380); g.lineTo(1944, 360); g.stroke();
    });
  },
  fore(c) { cometForeIn(c, 2, '#0e1a1e'); },
  actors: [
    { name: 'Chef Lumpkin', x: 1840, y: 460, look: COMET_LOOK.chef, voice: 0.9, cond: () => !F('comet_gather') || F('comet_accused'), talk() { cometChefTalk(); } },
    { name: 'Captain Rook', x: 610, y: 460, look: COMET_LOOK.rook, voice: 0.75, cond: () => !F('comet_gather') || F('comet_accused'), talk() { cometRookTalk(); } },
    { name: 'Silas Gloam', x: 1060, y: 460, look: COMET_LOOK.gloam, voice: 0.7, cond: () => !F('comet_gather') || F('comet_accused'), use(id) { return cometGloamUse(id); }, talk() { cometGloamTalk(); } },
  ],
  pickups: [
    { key: 'comet_menu_pick', item: 'comet_menu', x: 236, y: 372 },
    { key: 'comet_ode_pick', item: 'comet_ode', x: 1458, y: 372 },
    { key: 'comet_dc1', coin: 5, x: 400, y: 320 }, { key: 'comet_dc2', coin: 5, x: 700, y: 320 }, { key: 'comet_dc3', coin: 5, x: 1000, y: 320 }, { key: 'comet_dc4', coin: 5, x: 1300, y: 320 },
    { key: 'secret_comet_galley', coin: 20, secret: true, hidden: true, x: 2070, y: 430, draw: cometCharm, onGet() { cometSecretToast(); } },
  ],
});
function cometSouffle() { S.flags.comet_souffle = getF('comet_souffle', 0) + 1; return [() => { sfx('pop'); }, [null, rnd(['From the oven: a sad little “fwump.” The soufflé has collapsed again.', 'FWUMP. Another soufflé bites the dust.', 'The soufflé sighs and sinks. Chef sighs and sinks too.'])]]; }
function cometChefTalk() {
  if (F('comet_accused')) { say([['Chef Lumpkin', F('comet_restarted') ? 'Smooth rails again! My soufflé is RISING! Look at it! Magnificent!' : 'A runaway train! Every soufflé I own is collapsing at once!', { mood: F('comet_restarted') ? 'happy' : 'wow' }]]); return; }
  say([
    ['Chef Lumpkin', F('comet_q_chef_hi') ? 'Back again! Hungry? Everything’s cold, but it’s cold with love.' : 'Welcome to my galley! Mind the soufflé. It’s nervous.', { mood: 'happy' }],
    ...cometSouffle(),
    cometMenu('Chef Lumpkin', [
      { id: 'chef_hi', q: 'Who are you?', a: [['Chef Lumpkin', 'Ladle Lumpkin, chef of the Comet Line! Inventor of the Cloudberry Soufflé!'], ['Chef Lumpkin', 'Which collapses every time the train so much as hiccups. Which is always. I’ve made forty tonight.', { mood: 'sad' }]] },
      { id: 'chef_tunnel', q: 'What happened here during the tunnel?', a: [['Chef Lumpkin', 'I was playing Go Fish with the Captain. In the pitch dark! I held his cards for him the whole time, because he was gripping the table.'], ['Chef Lumpkin', 'And Mr. Gloam drank four cocoas. I poured them by feel. Mostly into the cups.'], () => { setF('comet_al_rook'); setF('comet_al_gloam'); }] },
      { id: 'chef_saw', q: 'Did anyone walk through the dining car?', a: [['Chef Lumpkin', 'Someone hurried through toward the engine at the start of the tunnel, then back again later. Whistling! Couldn’t see who.'], ['Chef Lumpkin', 'They smelled like a lamp shop. Oily. Not a cooking smell. I know my smells.']] },
      { id: 'chef_glove', q: 'Is this heat-proof glove scrap yours?', when: () => has('comet_glove'), a: [['Chef Lumpkin', 'Not mine! Look: both my oven mitts, perfect. Shaped like fish. Glub glub.'], ['Chef Lumpkin', 'Besides, that smells of lamp oil. Nothing in my kitchen smells of lamp oil. Except the lamp.']] },
      { id: 'chef_paper', q: 'Could I have some paper?', when: () => F('comet_saw_prints') && !has('comet_menu') && !has('comet_kit') && !has('comet_rubbing'), a: [['Chef Lumpkin', 'Take a menu! The back is nice and blank.'], () => { S.collected.comet_menu_pick = true; give('comet_menu'); }] },
      { id: 'chef_spoon', q: 'Could I borrow something really shiny?', when: () => F('comet_ferret_asked') && !F('comet_ferret_done'), a: [['Chef Lumpkin', 'Shiny? Take my best silver spoon! I polish it every night. You can see your face in it. Upside down.'], () => give('comet_spoon')] },
    ], 'Off you go! And walk gently. For the soufflé.'),
  ]);
}
function cometRookTalk() {
  if (F('comet_accused')) { say([['Captain Rook', F('comet_mailed') ? 'Thank goodness nobody had to climb on the roof. I got dizzy just thinking about it.' : F('comet_caught') ? 'I climbed onto a ROOF! A moving roof! In the SKY! I’m never doing that again. I’m so proud of myself.' : 'The ROOF? Up there? In the WIND? ...Go on, deputy. I’ll be right behind you. Eventually.', { mood: 'wow' }]]); return; }
  say([
    ['Captain Rook', F('comet_q_rook_hi') ? 'Deputy! Sit down, sit down. Not near the window.' : 'Ha HA! Captain Rook Halloway, at your service! Three-time winner of the Great Balloon Race!'],
    [null, 'He is gripping the table so hard his knuckles are white.'],
    cometMenu('Captain Rook', [
      { id: 'rook_hi', q: 'Tell me about yourself.', a: [['Captain Rook', 'Forty years racing balloons! Over mountains! Through thunderstorms! I fear NOTHING!'], [null, 'The train creaks. Captain Rook squeaks.'], ['Captain Rook', 'That was a... manly squeak.']] },
      { id: 'rook_alibi', q: 'Where were you during the tunnel?', a: [['Captain Rook', 'Right here, playing Go Fish with Chef. In the dark! Lost every single fish. Ask him!']] },
      { id: 'rook_window', q: 'Why do you sit with your back to the window?', a: [['Captain Rook', 'No reason! I’ve just seen plenty of sky, that’s all.'], ['Captain Rook', '...', { mood: 'sad' }], ['Captain Rook', 'All right. I’m afraid of heights. Ever since my balloon popped over Gristlecrag. I can’t even look out of a window.'], ['Captain Rook', 'A sky-racer who’s scared of the sky. Don’t tell anyone. Please.'], () => setF('comet_sec_rook')] },
      { id: 'rook_soot', q: 'Why is there soot on your sleeves?', a: [['Captain Rook', 'Fixed Chef’s stove before dinner! I’m very handy. With stoves. On the ground floor.']] },
      { id: 'rook_saw', q: 'Did you notice anything odd?', a: [['Captain Rook', 'Somebody hurried past whistling “The Lamplighter’s Jig.” Catchy tune. Very annoying. Toward the engine, then back again.']] },
      { id: 'rook_glove', q: 'Is this glove scrap yours?', when: () => has('comet_glove'), a: [['Captain Rook', 'Not mine. I wear proper leather racing gloves. See? Not a scorch on them.']] },
    ], 'Carry on, deputy! I’ll be right here. Holding this table down.'),
  ]);
}
function cometGloamTalk() {
  if (F('comet_accused')) { say([['Silas Gloam', F('comet_caught') ? 'The thief is caught, the Heart is found; / I’m almost cheerful. Don’t spread it around.' : 'Upon the roof the villain flees, / pursued by you, and a stiff breeze.']]); return; }
  say([
    ['Silas Gloam', F('comet_q_gloam_hi') ? 'You again. How dreadful. Do sit.' : 'Ah. A visitor. How dreadful. Do sit.'],
    cometMenu('Silas Gloam', [
      { id: 'gloam_hi', q: 'Who are you?', a: [['Silas Gloam', 'Silas Gloam, a poet of despair; / I write of darkness, doom and drafty air.'], ['Silas Gloam', 'My latest book is “Puddles: A Tragedy.” It’s about puddles.']] },
      { id: 'gloam_alibi', q: 'Where were you during the tunnel?', a: [['Silas Gloam', 'I sat right here and wrote my verse, / four cocoas long. It could be worse.'], ['Silas Gloam', 'Ask the chef. He poured them. Badly.']] },
      { id: 'gloam_saw', q: 'Did you notice anything?', a: [['Silas Gloam', 'A whistling shape went stomping by, / that smelled of oil. I don’t know why.']] },
      { id: 'gloam_ode', q: 'You wrote about a stolen light BEFORE it was stolen!', when: () => has('comet_ode'), a: [['Silas Gloam', 'I write of every loss that might befall: / my “Ode to a Lost Sock” says it all.'], ['Silas Gloam', 'I’ve odes to stolen spoons and missing hats, / and one about some very rude cats.'], ['Silas Gloam', 'It is a coincidence. A gloomy one.']] },
      { id: 'gloam_page', q: 'You look even gloomier than usual.', when: () => !F('comet_page_done'), a: [['Silas Gloam', 'A page has fled my manuscript, / blown through the lounge. My heart is ripped.'], ['Silas Gloam', 'When the train lurched, it flew up somewhere high. No one must read it. NO ONE.'], () => setF('comet_page_asked')] },
    ], 'Farewell. Or fare-unwell. Whichever is sadder.'),
  ]);
}
function cometGloamUse(id) {
  if (id !== 'comet_page') return false;
  take('comet_page'); setF('comet_page_done');
  say([
    ['Silas Gloam', 'My PAGE! Did you... did you READ it?', { mood: 'wow' }],
    { choices: [
      ['Bunny Bumblefoot shared her carrots with EVERYONE.', [['Silas Gloam', '...You read it.', { mood: 'sad' }]]],
      ['I didn’t read a thing.', [['Silas Gloam', 'Your eyes say “Bunny Bumblefoot.” You read it.', { mood: 'sad' }]]],
    ] },
    ['Silas Gloam', 'Very well. The truth: I secretly write cheerful bunny books under the name “Daisy Sunbeam.” Twelve of them. They sell very well.'],
    ['Silas Gloam', 'The gloom is just for poetry readings. People expect it.'],
    ['Silas Gloam', 'You kept my secret, cheerful friend; / I’ll put you in my next book’s end.', { mood: 'happy' }],
    () => { addCoins(25, 1060, 340); setF('comet_sec_gloam'); },
  ]);
  return true;
}

function cometGauge(g, x, y, r) {
  circ(g, x, y, r + 4); fs(g, '#c9a24a', 2); circ(g, x, y, r); fs(g, '#fff8ea', 2);
  g.strokeStyle = INK; g.lineWidth = 1.2; for (let i = 0; i < 9; i++) { const a = Math.PI * 0.8 + i * Math.PI * 1.4 / 8; g.beginPath(); g.moveTo(x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7); g.lineTo(x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9); g.stroke(); }
  g.strokeStyle = '#e8524a'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, r * 0.8, Math.PI * 1.9, Math.PI * 2.2); g.stroke();
  circ(g, x, y, 2); g.fillStyle = INK; g.fill();
}
function cometValve(g, x, y, r, col = '#e8524a') {
  circ(g, x, y, r); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); g.lineWidth = 3; g.strokeStyle = col; g.stroke();
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); g.lineWidth = 1.5; g.strokeStyle = col; g.stroke(); }
  circ(g, x, y, 3.5); fs(g, '#c9a24a', 1.5);
}
function cometSignPlate(g, x, y, w, h, text, bg = '#ffd25a', fg = INK) {
  rr(g, x - w / 2, y - h / 2, w, h, 3); fs(g, bg, 2);
  g.fillStyle = 'rgba(0,0,0,.12)'; for (let i = 0; i < w; i += 10) { g.beginPath(); g.moveTo(x - w / 2 + i, y + h / 2); g.lineTo(x - w / 2 + i + 6, y - h / 2); g.lineTo(x - w / 2 + i + 9, y - h / 2); g.lineTo(x - w / 2 + i + 3, y + h / 2); g.fill(); }
  rr(g, x - w / 2 + 4, y - h / 2 + 3, w - 8, h - 6, 2); g.fillStyle = bg; g.fill();
  g.fillStyle = fg; g.font = '800 9px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, x, y + 0.5);
  g.fillStyle = '#5a5272'; for (const k of [-1, 1]) { circ(g, x + k * (w / 2 - 3), y, 1.6); g.fill(); }
}
function cometTenderArt(g, sc) {
  cometCar(g, sc, { floor: 560, wall: '#363a5e', ceil: '#2a2a44', paper: 'rivet', wain: '#2a2a40', trim: '#8a8aa8', wins: [[110, 120], [1560, 130]], winY: 170, winH: 150, lamps: [300, 1470], wainY: 470, ceilKind: 'beam', pil: false });
  // big copper pipe with flanges, a second thin pipe, gauges and valves
  g.lineWidth = 18; g.strokeStyle = INK; g.beginPath(); g.moveTo(0, 210); g.lineTo(1800, 210); g.stroke(); g.lineWidth = 13; g.strokeStyle = '#b07a4a'; g.stroke(); g.lineWidth = 3; g.strokeStyle = 'rgba(255,220,180,.45)'; g.beginPath(); g.moveTo(0, 206); g.lineTo(1800, 206); g.stroke();
  for (let x = 100; x < 1800; x += 200) { rr(g, x - 10, 196, 20, 28, 3); fs(g, '#d9ae55', 2); g.fillStyle = INK; circ(g, x, 199, 1.5); g.fill(); circ(g, x, 221, 1.5); g.fill(); }
  g.lineWidth = 9; g.strokeStyle = INK; g.beginPath(); g.moveTo(0, 150); g.lineTo(840, 150); g.moveTo(1020, 150); g.lineTo(1800, 150); g.stroke(); g.lineWidth = 5; g.strokeStyle = '#7a7a9a'; g.stroke();
  for (const vx of [300, 1470]) { g.lineWidth = 9; g.strokeStyle = INK; g.beginPath(); g.moveTo(vx, 210); g.lineTo(vx, 236); g.stroke(); g.lineWidth = 5; g.strokeStyle = '#b07a4a'; g.stroke(); }
  for (const [gx, gy] of [[300, 250], [1470, 250]]) cometGauge(g, gx, gy, 15);
  for (const vx of [520, 1300]) cometValve(g, vx, 150, 12);
  // the starcoal bunker: a glittering mountain of fuel
  g.beginPath(); g.moveTo(430, 560); g.lineTo(460, 480); g.lineTo(600, 470); g.lineTo(620, 400); g.lineTo(740, 392); g.lineTo(760, 320); g.lineTo(1140, 320); g.lineTo(1150, 400); g.lineTo(1280, 404); g.lineTo(1290, 480); g.lineTo(1430, 486); g.lineTo(1450, 560); g.closePath();
  g.fillStyle = vgrad(g, 300, 560, ['#4a3a7a', '#2a2050']); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
  g.save(); g.clip();
  for (let i = 0; i < 220; i++) {
    const x = 440 + hash(i * 1.37) * 1000, y = 320 + hash(i * 2.91) * 240, s = 8 + hash(i * 5.1) * 14, rot = hash(i * 7.3) * TAU;
    g.save(); g.translate(x, y); g.rotate(rot); g.beginPath(); g.moveTo(-s, 0); g.lineTo(-s * 0.3, -s * 0.8); g.lineTo(s * 0.7, -s * 0.5); g.lineTo(s, s * 0.3); g.lineTo(0, s * 0.7); g.closePath();
    g.fillStyle = shade('#3a2f62', (hash(i * 9.9) - 0.5) * 0.3); g.fill(); g.strokeStyle = 'rgba(15,8,35,.6)'; g.lineWidth = 1.2; g.stroke();
    g.fillStyle = 'rgba(200,180,255,.22)'; g.beginPath(); g.moveTo(-s * 0.3, -s * 0.8); g.lineTo(s * 0.7, -s * 0.5); g.lineTo(0, 0); g.closePath(); g.fill();
    g.restore();
  }
  for (const [x, y, s] of [[560, 520, 1], [700, 440, 0.8], [1020, 380, 1.1], [1200, 450, 0.9], [880, 420, 0.7], [1360, 520, 0.9]]) { g.save(); g.translate(x, y); g.scale(s, s); for (let k = 0; k < 4; k++) { g.save(); g.rotate(-0.6 + k * 0.4); g.beginPath(); g.moveTo(-4, 0); g.lineTo(0, -22 - k * 3); g.lineTo(4, 0); g.closePath(); fs(g, '#b9a0ff', 1.5); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(-1, -16, 1.5, 12); g.restore(); } g.restore(); }
  g.fillStyle = vgrad(g, 320, 560, ['rgba(20,10,40,0)', 'rgba(20,10,40,.35)']); g.fillRect(430, 320, 1020, 240);
  g.restore();
  for (const [x, y, w] of [[450, 480, 170], [600, 400, 150], [740, 320, 210], [950, 320, 190], [1130, 400, 150], [1270, 480, 150]]) { rr(g, x, y - 4, w, 10, 5); g.fillStyle = '#6a5aa0'; g.fill(); g.fillStyle = 'rgba(230,220,255,.4)'; g.fillRect(x + 6, y - 3, w - 12, 2); g.strokeStyle = 'rgba(15,8,35,.7)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y + 6); g.lineTo(x + w, y + 6); g.stroke(); }
  // coal hatch up top
  rr(g, 856, 116, 148, 128, 8); fs(g, '#3a3a5a', 3); rr(g, 860, 120, 140, 120, 6); fs(g, '#4a4a6a', 2.5); rr(g, 876, 136, 108, 70, 4); fs(g, '#16122a', 2.5);
  g.fillStyle = 'rgba(160,140,255,.25)'; g.fillRect(880, 140, 100, 10);
  g.fillStyle = '#2a2a40'; for (let x = 866; x < 1000; x += 18) { circ(g, x, 124, 2); g.fill(); }
  cometLabel(g, 'STARCOAL HATCH', 930, 104, 10, '#ffd25a', '#221c35');
  // a hook on the pipe (where the glove snagged)
  g.lineWidth = 6; g.strokeStyle = INK; g.beginPath(); g.moveTo(1060, 222); g.lineTo(1060, 262); g.arc(1052, 262, 8, 0, Math.PI); g.stroke(); g.lineWidth = 3; g.strokeStyle = '#a9a9c0'; g.stroke();
  // shovel rack, buckets, signs
  rr(g, 1500, 360, 120, 10, 3); fs(g, '#5a3a2a', 2);
  for (const [sx, rot] of [[1516, 0.05], [1548, -0.04], [1580, 0.08]]) { g.save(); g.translate(sx, 366); g.rotate(rot); rr(g, -3, 0, 6, 80, 2); fs(g, '#a0623d', 1.5); g.beginPath(); g.moveTo(-12, 80); g.lineTo(12, 80); g.lineTo(9, 112); g.quadraticCurveTo(0, 118, -9, 112); g.closePath(); fs(g, '#8a8aa8', 2); g.restore(); }
  for (const bx of [1640]) { g.beginPath(); g.moveTo(bx - 20, 520); g.lineTo(bx + 20, 520); g.lineTo(bx + 16, 560); g.lineTo(bx - 16, 560); g.closePath(); fs(g, '#7a7a9a', 2); g.fillStyle = '#2a2050'; ell(g, bx, 520, 20, 5); g.fill(); g.fillStyle = '#c9b8ff'; star(g, bx - 4, 518, 3, 1); g.fill(); }
  cometSignPlate(g, 380, 300, 96, 22, 'MIND THE STEAM'); cometSignPlate(g, 1420, 300, 104, 22, 'NO NAKED FLAMES', '#e8524a', '#fff3d6');
  for (let i = 0; i < 12; i++) { g.fillStyle = '#3a2f5a'; circ(g, 1480 + hash(i) * 90, 552 - hash(i + 2) * 8, 6 + hash(i * 3) * 5); g.fill(); }
  // chains hanging from the ceiling
  for (const cx of [640, 1200]) { g.strokeStyle = '#6a6a8a'; g.lineWidth = 2; for (let y = 96; y < 190; y += 8) { ell(g, cx + Math.sin(y) * 0.5, y, 2.5, 4); g.stroke(); } }
  cometEndDoor(g, 50, 560, 'DINING', -1); cometEndDoor(g, 1750, 560, 'ENGINE', 1);
}
// ============================================================
// SCENE 4 — The Tender (starcoal bunker)
// ============================================================
function cometSteamVent(x, top, bot, period, ph) {
  return hazard({
    x, on: false, update(dt) {
      const k = cmod(T + ph, period); this.warn = k > period - 0.5; this.on = k < 1.0;
      if (this.on && P.x > x - 26 && P.x < x + 26 && P.y > top && P.y - PH < bot) hurt(x, 0.8);
    },
    draw(c) {
      rr(c, x - 6, top - 60, 12, 36, 2); fs(c, '#7a7a9a', 2);
      rr(c, x - 16, top - 26, 32, 22, 5); fs(c, '#9a9ab4', 2.5); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(x - 12, top - 22, 3, 14);
      rr(c, x - 10, top - 8, 20, 10, 3); fs(c, '#c9a24a', 2);
      for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? '#ffd25a' : INK; c.fillRect(x - 16 + i * 8, top - 30, 8, 4); }
      if (this.warn) { cometSteam(c, x, top + 6, 3, 20, 0, 7, 0.8, 2.5); }
      if (this.on) {
        const g = c.createLinearGradient(0, top, 0, bot); g.addColorStop(0, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(240,230,255,.1)');
        c.fillStyle = g; c.beginPath(); c.moveTo(x - 10, top); c.lineTo(x + 10, top); c.lineTo(x + 34 + Math.sin(T * 30) * 4, bot); c.lineTo(x - 34 - Math.sin(T * 27) * 4, bot); c.closePath(); c.fill();
        const spr = cometPuffSprite(); for (let i = 0; i < 6; i++) { const k = (T * 2 + i / 6) % 1, s = 10 + k * 22; c.globalAlpha = 0.8 * (1 - k * 0.7); c.drawImage(spr, x + Math.sin(T * 9 + i * 2) * 22 * k - s, top + (bot - top) * k - s, s * 2, s * 2); } c.globalAlpha = 1;
      }
    },
  });
}
cometScene({
  id: 'comet_tender', name: 'The Tender', w: 1800, h: 640, ground: 'train', inside: true, skyRects: [[110, 170, 120, 150], [1560, 170, 130, 150]],
  grounds: [[0, 1800, 560]],
  plats: [
    { x: 450, y: 480, w: 170, s: 'rock', draw: () => { } }, { x: 600, y: 400, w: 150, s: 'rock', draw: () => { } },
    { x: 740, y: 320, w: 210, s: 'rock', draw: () => { } }, { x: 870, y: 240, w: 120, s: 'metal' },
    { x: 950, y: 320, w: 190, s: 'rock', draw: () => { } }, { x: 1130, y: 400, w: 150, s: 'rock', draw: () => { } },
    { x: 1270, y: 480, w: 150, s: 'rock', draw: () => { } },
  ],
  exits: { left: { to: 'comet_dining', spawn: { x: 2100, y: 460 } }, right: { to: 'comet_cab', spawn: { x: 90, y: 460 } } },
  hazards: () => [cometSteamVent(675, 250, 400, 2.8, 0), cometSteamVent(1050, 170, 320, 3.1, 1.2), cometSteamVent(1205, 250, 400, 2.6, 0.5)],
  back(c) {
    const red = cometEmergency();
    cometCache(c, 'td' + (red ? 1 : 0), 0, -60, 1800, 624, (g) => cometTenderArt(g, this));
    for (let i = 0; i < 70; i++) { const x = 470 + hash(i * 1.7) * 960, y = 340 + hash(i * 2.3) * 210; if (y < 330 + Math.abs(x - 950) * 0.25) continue; const tw = Math.abs(Math.sin(T * 2 + i)); if (tw < 0.5) continue; c.fillStyle = `rgba(230,220,255,${tw})`; star(c, x, y, 3 + tw * 1.5, 1); c.fill(); }
    for (const [x, y] of [[560, 520], [700, 440], [1020, 380], [1200, 450], [880, 420], [1360, 520]]) cometGlow(c, x, y, 46, '170,140,255', 0.35 + Math.sin(T * 1.5 + x) * 0.12);
    for (const lx of [300, 1470]) cometSconceGlow(c, lx, 104, red);
    for (const [gx, gy] of [[300, 250], [1470, 250]]) { c.save(); c.translate(gx, gy); c.rotate(-0.8 + Math.sin(T * 0.7 + gx) * 0.25 + (red ? 1.2 : 0)); c.strokeStyle = '#e8524a'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -11); c.stroke(); c.restore(); }
    cometMotes(c, 100, 1700, 140, 520, '210,190,255');
  },
  mid(c) {
    cometCache(c, 'td-floor', 0, 556, 1800, 90, (g) => {
      g.fillStyle = '#3a3448'; g.fillRect(0, 560, 1800, 90);
      for (let x = 0; x < 1800; x += 120) { rr(g, x + 2, 562, 116, 80, 3); g.fillStyle = '#463e58'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#2a2438'; g.stroke(); g.fillStyle = 'rgba(255,255,255,.06)'; for (let k = 0; k < 6; k++) for (let j = 0; j < 3; j++) { g.save(); g.translate(x + 14 + k * 18, 578 + j * 18); g.rotate(0.5 * ((k + j) % 2 ? 1 : -1)); g.fillRect(-5, -1.5, 10, 3); g.restore(); } g.fillStyle = '#1e1a2a'; for (const [dx, dy] of [[8, 8], [110, 8]]) { circ(g, x + dx, 562 + dy, 2.2); g.fill(); } }
      g.fillStyle = 'rgba(30,20,60,.5)'; for (let i = 0; i < 30; i++) { ell(g, 430 + hash(i * 3.3) * 1040, 566 + hash(i) * 20, 8 + hash(i * 2) * 14, 3); g.fill(); }
      g.fillStyle = vgrad(g, 560, 590, ['rgba(10,5,20,.45)', 'rgba(10,5,20,0)']); g.fillRect(0, 560, 1800, 30);
      g.strokeStyle = INK; g.lineWidth = 2.5; g.beginPath(); g.moveTo(0, 560); g.lineTo(1800, 560); g.stroke();
    });
    // glittery bootprints cross the floor, toward the engine and back
    for (let i = 0; i < 22; i++) {
      const x = 130 + i * 72, back = i % 2;
      c.save(); c.translate(x, 566 + (back ? 6 : -2)); c.rotate(Math.PI / 2 * (back ? -1 : 1)); c.scale(0.22, 0.22);
      c.globalAlpha = 0.55 + 0.25 * Math.sin(T * 3 + i);
      c.fillStyle = '#c9b8ff'; c.beginPath(); c.ellipse(0, 0, 18, 50, 0, 0, TAU); c.fill(); c.globalAlpha = 1; c.restore();
      if (Math.sin(T * 3 + i * 1.3) > 0.85) { c.fillStyle = '#fff'; star(c, x + 4, 566 + (back ? 4 : -4), 3, 0.8); c.fill(); }
    }
  },
  actors: [
    { name: 'Glittery Bootprints', x: 360, y: 575, w: 260, h: 70, hint: 'Look at: Glittery Bootprints', use(id) {
      if (id === 'comet_kit') {
        take('comet_kit'); give('comet_rubbing'); setF('comet_saw_prints');
        say([[null, 'You lay the menu over the clearest print and rub the starcoal across it. Scritch, scritch, scritch...'], { wait: 0.5 }, [null, 'A bootprint appears! A crescent moon on the heel and a wobbly star patch on the toe.'], ['me', 'Now I can compare this with people’s shoes. Where do passengers leave their shoes?']]);
        return true;
      }
      if (id === 'comet_menu' || id === 'comet_starcoal') { say([['me', 'I need both paper AND something to rub with. Combine them in my Backpack first.']]); return true; }
      if (id === 'comet_rubbing') { say([['me', 'I already have a rubbing of these prints.']]); return true; }
      return false;
    }, talk() {
      setF('comet_saw_prints');
      say([[null, 'Glittery starcoal bootprints. One set goes toward the engine; the same boots come back the other way, toward the dining car.'], ['me', 'Big boots. A crescent moon on each heel. If I had some paper and something to rub with, I could take a copy...'], ...(has('comet_rubbing') ? [['me', 'I already made a rubbing. Now to find the matching shoes.']] : [])]);
    } },
  ],
  pickups: [
    { key: 'comet_starcoal_pick', item: 'comet_starcoal', x: 1520, y: 520 },
    { key: 'comet_trumpet_pick', item: 'comet_trumpet', x: 530, y: 446, cond: () => !F('comet_gus_hears') },
    { key: 'comet_glove_pick', item: 'comet_glove', x: 1056, y: 280 },
    { key: 'comet_tc1', coin: 5, x: 680, y: 370 }, { key: 'comet_tc2', coin: 5, x: 800, y: 290 }, { key: 'comet_tc3', coin: 5, x: 1100, y: 290 }, { key: 'comet_tc4', coin: 5, x: 1330, y: 450 },
    { key: 'secret_comet_bunker', coin: 20, secret: true, x: 930, y: 205, draw: cometCharm, onGet() { cometSecretToast(); } },
  ],
});

function cometCabArt(g, sc, placed, live) {
  cometCar(g, sc, { x2: 1000, wall: '#2f3060', ceil: '#22224a', paper: 'rivet', wain: '#25254a', trim: '#8a8aa8', wins: [[110, 140]], winY: 140, winH: 150, lamps: [320, 960], ceilKind: 'beam' });
  // the front: big curved windscreen looking down the rails
  cometCeiling(g, 1000, 1300, 64, '#22224a', '#8a8aa8', 'beam');
  g.beginPath(); g.rect(1000, 94, 300, 366); cometPath(g, 1030, 120, 240, 190, 30); g.fillStyle = '#2f3060'; g.fill('evenodd');
  g.save(); g.clip('evenodd'); cometWallpaper(g, 1000, 1300, 94, 460, '#2f3060', 'rivet'); g.restore();
  cometWindow(g, 1030, 120, 240, 190, { trim: '#d9ae55', frame: '#3a3a5a' });
  cometCornice(g, 1000, 1300, 86, '#8a8aa8');
  g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(1150, 120); g.lineTo(1150, 310); g.stroke(); g.strokeStyle = '#d9ae55'; g.lineWidth = 5; g.stroke();
  g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(1150, 126); g.quadraticCurveTo(1100, 180, 1060, 270); g.stroke(); g.strokeStyle = '#8a8aa8'; g.lineWidth = 1.5; g.stroke();
  g.fillStyle = '#25254a'; g.fillRect(1000, 330, 300, 130);
  // control desk with dials, toggles and a log book
  rr(g, 1006, 326, 288, 48, 8); fs(g, '#4a3a5a', 3); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(1012, 330, 276, 3);
  for (let i = 0; i < 6; i++) { rr(g, 1130 + i * 14, 340, 6, 14, 2); fs(g, '#c9c9d9', 1.2); }
  rr(g, 1230, 334, 44, 30, 2); fs(g, '#fff8ea', 1.5); g.fillStyle = 'rgba(34,28,53,.5)'; for (let i = 0; i < 4; i++) g.fillRect(1234, 340 + i * 5, 36 - (i % 2) * 8, 1.5);
  rr(g, 1010, 374, 280, 86, 4); fs(g, '#3a2f4a', 2.5);
  for (let i = 0; i < 3; i++) { const gx = 1060 + i * 90, gy = 400; circ(g, gx, gy, 28); fs(g, '#c9a24a', 2.5); circ(g, gx, gy, 24); fs(g, '#fff8ea', 2.5); g.strokeStyle = INK; g.lineWidth = 1.2; for (let k = 0; k < 9; k++) { const a = Math.PI * 0.75 + k * Math.PI * 1.5 / 8; g.beginPath(); g.moveTo(gx + Math.cos(a) * 17, gy + Math.sin(a) * 17); g.lineTo(gx + Math.cos(a) * 21, gy + Math.sin(a) * 21); g.stroke(); } g.strokeStyle = '#e8524a'; g.lineWidth = 3; g.beginPath(); g.arc(gx, gy, 19, Math.PI * 1.95, Math.PI * 2.25); g.stroke(); g.font = '800 7px Nunito, sans-serif'; g.fillStyle = INK; g.textAlign = 'center'; g.fillText(['STEAM', 'GLOW', 'SPEED'][i], gx, gy + 13); }
  // throttle & brake levers
  for (const [lx, col, lab] of [[1090, '#4fb06a', 'GO'], [1220, '#e8524a', 'BRAKE']]) { rr(g, lx - 12, 334, 24, 10, 3); fs(g, '#5a5272', 1.5); g.save(); g.translate(lx, 340); g.rotate(-0.3); rr(g, -4, -60, 8, 60, 3); fs(g, '#c9c9d9', 2); circ(g, 0, -62, 10); fs(g, col, 2.5); g.fillStyle = 'rgba(255,255,255,.5)'; circ(g, -3, -65, 3); g.fill(); g.restore(); cometLabel(g, lab, lx, 446, 9, '#ffd25a', '#221c35'); }
  // the HEART CHAMBER: a brass drum with a glass cradle
  rr(g, 590, 232, 320, 228, 30); fs(g, '#b8853a', 3);
  g.save(); rr(g, 590, 232, 320, 228, 30); g.clip();
  g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(612, 246, 14, 200); g.fillStyle = 'rgba(255,255,255,.1)'; g.fillRect(634, 246, 6, 200);
  g.fillStyle = 'rgba(80,40,0,.22)'; g.fillRect(860, 232, 50, 228);
  g.restore();
  g.strokeStyle = '#8a6a2a'; g.lineWidth = 3; for (const y of [270, 420]) { g.beginPath(); g.moveTo(594, y); g.lineTo(906, y); g.stroke(); }
  for (let x = 610; x < 900; x += 24) { circ(g, x, 270, 3); g.fillStyle = '#8a6a2a'; g.fill(); circ(g, x, 420, 3); g.fill(); g.fillStyle = 'rgba(255,240,200,.6)'; circ(g, x - 1, 269, 1); g.fill(); circ(g, x - 1, 419, 1); g.fill(); }
  rr(g, 600, 236, 300, 10, 5); fs(g, '#e0b04e', 2);
  cometFan(g, 750, 345, 100, 24, 'rgba(120,80,20,.35)', 0, TAU);
  circ(g, 750, 345, 62); fs(g, '#16122a', 4);
  g.fillStyle = 'rgba(160,140,255,.12)'; circ(g, 750, 345, 56); g.fill(); g.strokeStyle = 'rgba(200,190,255,.3)'; g.lineWidth = 2; circ(g, 750, 345, 40); g.stroke();
  for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + Math.PI / 4, open = placed ? 0 : 0.5; g.save(); g.translate(750 + Math.cos(a) * 62, 345 + Math.sin(a) * 62); g.rotate(a + open); rr(g, -6, -14, 26, 12, 4); fs(g, '#d9ae55', 2.5); circ(g, -2, -8, 2.5); fs(g, '#8a6a2a', 1); g.restore(); }
  circ(g, 750, 345, 62); g.lineWidth = 8; g.strokeStyle = '#d9ae55'; g.stroke(); g.lineWidth = 1.5; g.strokeStyle = 'rgba(255,255,220,.6)'; circ(g, 750, 345, 65); g.stroke();
  for (let i = 0; i < 16; i++) { const a = i * TAU / 16; circ(g, 750 + Math.cos(a) * 74, 345 + Math.sin(a) * 74, 2.5); g.fillStyle = '#8a6a2a'; g.fill(); }
  // the Professor's chalk scribbles
  if (!live) { g.save(); g.translate(820, 418); g.rotate(-0.08); g.font = '700 14px Nunito, sans-serif'; g.fillStyle = 'rgba(255,255,255,.75)'; g.textAlign = 'left'; g.fillText('O.Q. 7.3"', 0, 0); g.restore(); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 2; g.beginPath(); g.moveTo(688, 345); g.lineTo(812, 345); g.moveTo(688, 339); g.lineTo(688, 351); g.moveTo(812, 339); g.lineTo(812, 351); g.stroke(); }
  // cables from chamber to the coupling panel
  g.lineWidth = 10; g.strokeStyle = INK; g.beginPath(); g.moveTo(590, 300); g.quadraticCurveTo(520, 280, 460, 250); g.stroke(); g.lineWidth = 6; g.strokeStyle = live ? '#c9b8ff' : '#5a4a7a'; g.stroke();
  g.lineWidth = 6; g.strokeStyle = INK; g.beginPath(); g.moveTo(590, 330); g.quadraticCurveTo(530, 330, 480, 310); g.stroke(); g.lineWidth = 3; g.strokeStyle = live ? '#9b7bff' : '#4a3a6a'; g.stroke();
  // coupling panel
  rr(g, 356, 186, 128, 158, 10); fs(g, '#2a2440', 3); rr(g, 360, 190, 120, 150, 8); fs(g, '#3a3350', 2.5); rr(g, 372, 204, 96, 120, 4); fs(g, '#16122a', 2);
  for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) { rr(g, 378 + q * 30, 210 + r * 36, 26, 30, 3); fs(g, live ? '#7a5aff' : '#4a4a6a', 1.5); g.strokeStyle = live ? '#e0d4ff' : '#2a2a40'; g.lineWidth = 2; g.beginPath(); g.moveTo(391 + q * 30, 214 + r * 36); g.lineTo(391 + q * 30, 236 + r * 36); g.stroke(); }
  for (const [bx, by] of [[364, 194], [476, 194], [364, 336], [476, 336]]) { circ(g, bx, by, 2.5); fs(g, '#c9a24a', 1); }
  cometLabel(g, 'POWER COUPLING', 420, 172, 9, '#ffd25a', '#221c35');
  // the firebox (starcoal glows in there)
  rr(g, 170, 360, 120, 100, 10); fs(g, '#2a2440', 3); rr(g, 190, 384, 80, 52, 8); fs(g, '#16122a', 2.5);
  g.save(); rr(g, 190, 384, 80, 52, 8); g.clip(); g.fillStyle = live ? 'rgba(201,184,255,.6)' : 'rgba(130,100,220,.45)'; g.fillRect(190, 410, 80, 30); for (let i = 0; i < 6; i++) { g.fillStyle = '#3a2f62'; circ(g, 198 + i * 13, 432, 7); g.fill(); } g.restore();
  g.strokeStyle = '#8a8aa8'; g.lineWidth = 2; for (let x = 198; x < 270; x += 10) { g.beginPath(); g.moveTo(x, 384); g.lineTo(x, 436); g.stroke(); }
  rr(g, 214, 368, 32, 10, 3); fs(g, '#c9a24a', 1.5);
  // Mags's blown-out lantern + toolbox (the step)
  g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(960, 170); g.lineTo(960, 196); g.stroke(); cometLantern(g, 960, 246, 1, false);
  rr(g, 470, 350, 100, 110, 6); fs(g, '#b0405a', 3); rr(g, 500, 338, 40, 14, 5); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#ffd25a'; g.fillRect(474, 392, 92, 6);
  for (const [lx, ly] of [[484, 410], [556, 410]]) { rr(g, lx - 6, ly, 12, 8, 2); fs(g, '#d9ae55', 1.2); }
  g.save(); g.translate(530, 352); g.rotate(-0.2); rr(g, -26, -8, 40, 6, 2); fs(g, '#c9c9d9', 1.5); rr(g, 12, -10, 10, 10, 2); fs(g, '#c9c9d9', 1.5); g.restore();
  // speaking tube + whistle cord
  g.lineWidth = 7; g.strokeStyle = INK; g.beginPath(); g.moveTo(250, 94); g.lineTo(250, 260); g.quadraticCurveTo(250, 280, 270, 280); g.stroke(); g.lineWidth = 4; g.strokeStyle = '#d9ae55'; g.stroke();
  g.beginPath(); g.moveTo(262, 270); g.lineTo(286, 266); g.lineTo(286, 294); g.lineTo(262, 290); g.closePath(); fs(g, '#d9ae55', 2);
  g.strokeStyle = '#c9a26a'; g.lineWidth = 2; g.beginPath(); g.moveTo(860, 94); g.quadraticCurveTo(870, 160, 880, 210); g.stroke(); rr(g, 874, 208, 12, 16, 4); fs(g, '#e8524a', 1.5);
  cometSignPlate(g, 760, 210, 128, 20, 'HEART CHAMBER · HANDS OFF', '#221c35', '#ffd25a');
  cometEndDoor(g, 50, 460, 'TENDER', -1);
}
// ============================================================
// SCENE 5 — The Locomotive Cab (scene of the crime)
// ============================================================
cometScene({
  id: 'comet_cab', name: 'Locomotive Cab', w: 1300, h: 540, ground: 'train', inside: true, skyRects: [[110, 140, 140, 150], [1030, 120, 240, 190]],
  grounds: [[0, 1300, 460]],
  plats: [{ x: 470, y: 350, w: 100, s: 'metal' }, { x: 600, y: 232, w: 300, s: 'brass', draw: () => { } }],
  exits: { left: { to: 'comet_tender', spawn: { x: 1700, y: 560 } } },
  back(c) {
    const placed = F('comet_heart_placed'), live = F('comet_restarted'), red = cometEmergency();
    // the view ahead through the windscreen: rails running off into the clouds
    c.save(); rr(c, 1030, 120, 240, 190, 30); c.clip();
    const vx = 1150, vy = 236;
    c.fillStyle = 'rgba(40,30,80,.55)'; c.beginPath(); c.moveTo(vx - 4, vy); c.lineTo(vx + 4, vy); c.lineTo(1300, 330); c.lineTo(1000, 330); c.closePath(); c.fill();
    for (let i = 0; i < 9; i++) { const k = cmod(i / 9 + cometTrain.scroll * 0.0016, 1), d = k * k, y = vy + d * 90, hw = 6 + d * 150; c.fillStyle = `rgba(122,82,56,${0.3 + d * 0.6})`; c.fillRect(vx - hw, y, hw * 2, 1 + d * 7); }
    c.strokeStyle = '#d9ae55'; c.lineWidth = 3; c.beginPath(); c.moveTo(vx - 2, vy); c.lineTo(1050, 330); c.moveTo(vx + 2, vy); c.lineTo(1250, 330); c.stroke();
    c.save(); c.globalCompositeOperation = 'lighter'; cometBeam(c, vx, 330, 260, 10, -94, live ? '255,240,190' : '255,200,170', live ? 0.18 : 0.06); c.restore();
    c.restore();
    cometCache(c, 'cab' + (placed ? 1 : 0) + (live ? 1 : 0) + (red ? 1 : 0), 0, -60, 1300, 524, (g) => cometCabArt(g, this, placed, live));
    // the heart (or an empty, faintly glowing cradle)
    if (placed) cometHeart(c, 750, 345, 26, T, false);
    else cometGlow(c, 750, 345, 70, '120,90,200', 0.35 + Math.sin(T * 1.2) * 0.08);
    // firebox glow
    cometGlow(c, 230, 420, 80, live ? '190,160,255' : '140,110,220', 0.35 + Math.sin(T * 4) * 0.06);
    // gauges
    const ang = live ? 0.6 + Math.sin(T * 3) * 0.1 : -1.1 + Math.sin(T * 0.9) * 0.03;
    for (let i = 0; i < 3; i++) { const gx = 1060 + i * 90, gy = 400; c.save(); c.translate(gx, gy); c.rotate(ang + i * 0.3); c.beginPath(); c.moveTo(0, 4); c.lineTo(0, -18); c.lineWidth = 3; c.strokeStyle = '#e8524a'; c.stroke(); c.restore(); circ(c, gx, gy, 3); c.fillStyle = INK; c.fill(); }
    for (let i = 0; i < 5; i++) { const on = live ? Math.sin(T * 3 + i) > -0.3 : (i === 2 && Math.sin(T * 6) > 0); circ(c, 1040 + i * 18, 350, 4); c.fillStyle = on ? ['#7dffb0', '#ffd25a', '#e8524a', '#62c6c9', '#9b7bff'][i] : '#2a2440'; c.fill(); if (on) cometGlow(c, 1040 + i * 18, 350, 10, '255,240,200', 0.4); }
    for (const lx of [320, 960]) cometSconceGlow(c, lx, 104, red);
    if (live) for (let i = 0; i < 9; i++) { const k = (T * 0.8 + i / 9) % 1; c.fillStyle = `rgba(201,184,255,${1 - k})`; circ(c, lerp(590, 460, k), lerp(300, 250, k) - Math.sin(k * Math.PI) * 30 + 20 * k, 3); c.fill(); }
    cometMotes(c, 80, 1000, 140, 430, '210,190,255');
  },
  mid(c) { cometCache(c, 'cab-floor', 0, 456, 1300, 90, (g) => { g.fillStyle = '#3a3448'; g.fillRect(0, 460, 1300, 90); for (let x = 0; x < 1300; x += 100) { rr(g, x + 2, 462, 96, 80, 3); g.fillStyle = '#463e58'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#2a2438'; g.stroke(); g.fillStyle = 'rgba(255,255,255,.06)'; for (let k = 0; k < 5; k++) for (let j = 0; j < 3; j++) { g.save(); g.translate(x + 14 + k * 18, 478 + j * 18); g.rotate(0.5 * ((k + j) % 2 ? 1 : -1)); g.fillRect(-5, -1.5, 10, 3); g.restore(); } } g.fillStyle = vgrad(g, 460, 490, ['rgba(10,5,20,.45)', 'rgba(10,5,20,0)']); g.fillRect(0, 460, 1300, 30); g.strokeStyle = INK; g.lineWidth = 2.5; g.beginPath(); g.moveTo(0, 460); g.lineTo(1300, 460); g.stroke(); }); },
  actors: [
    { name: 'Engineer Mags', x: 1110, y: 460, look: COMET_LOOK.mags, voice: 0.95, talk() { cometMagsTalk(); }, use(id) { if (id === 'comet_heart') return cometPlaceHeart(); return false; } },
    { name: 'Heart Cradle', x: 750, y: 460, w: 180, h: 240, hint: 'Look at: the empty cradle', use(id) { if (id === 'comet_heart') return cometPlaceHeart(); return false; }, talk() {
      if (!F('comet_saw_cradle')) { cometMagsTalk(); return; }
      if (F('comet_restarted')) { say([[null, 'The Comet Heart hums happily in its cradle. Back where it belongs.']]); return; }
      if (F('comet_heart_placed')) { openPuzzle(cometCouplingPuzzle()); return; }
      if (has('comet_heart')) { say([['Engineer Mags', 'Don’t just stare at it! USE the Heart on the cradle!', { mood: 'wow' }]]); return; }
      say([[null, 'An empty glass cradle inside a big brass drum. The four clamps have been opened neatly, one by one. It’s still warm.'], ['me', 'Whoever did this knew exactly how the clamps work... and had something to protect their hands.']]);
    } },
    { name: 'Power Coupling', x: 420, y: 350, w: 130, h: 170, talk() {
      if (F('comet_restarted')) { say([[null, 'Every conduit glows a happy purple.']]); return; }
      if (F('comet_heart_placed')) { openPuzzle(cometCouplingPuzzle()); return; }
      say([[null, 'A panel of brass conduit tiles. They’ve all jumped loose and dark. Without the Heart, there’s nothing to connect.']]);
    } },
  ],
  pickups: [
    { key: 'comet_chalk_pick', item: 'comet_chalknote', x: 650, y: 436, cond: () => F('comet_saw_cradle') },
    { key: 'comet_cc1', coin: 5, x: 700, y: 200 }, { key: 'comet_cc2', coin: 5, x: 800, y: 200 },
  ],
});
function cometMagsTalk() {
  if (F('comet_restarted')) { say([['Engineer Mags', 'Listen to her purr! That’s the sweetest sound on any rail in the sky.', { mood: 'happy' }]]); return; }
  if (F('comet_caught') || F('comet_heart_placed')) { say([['Engineer Mags', F('comet_heart_placed') ? 'Now the coupling! Click the conduit tiles to turn them until power flows from the Heart to the drive!' : 'You got it back! Quick, use the Heart on the cradle! We’re picking up speed!', { mood: 'wow' }]], () => { if (F('comet_heart_placed')) openPuzzle(cometCouplingPuzzle()); }); return; }
  if (F('comet_accused')) { say([['Engineer Mags', 'The brakes are dead without the Heart! We’re rolling downhill faster and faster! Get it back, deputy!', { mood: 'wow' }]]); return; }
  if (!F('comet_saw_cradle')) {
    say([
      ['Engineer Mags', 'Who’s that? ...The conductor’s new deputy? Huh. Well, deputy, look at this. LOOK at it.', { mood: 'angry' }],
      [null, 'The great brass drum in the middle of the cab has a round glass cradle in it. It’s empty. Its four clamps hang open.'],
      ['Engineer Mags', 'Thirty years I’ve driven the old girl. Never lost her Heart. Not once.', { mood: 'sad' }],
      ['Engineer Mags', 'When we went into the tunnel, someone sneaked up and blew out my lantern. FOOF. Then I heard the clamps go clack, clack, clack, clack.'],
      ['Engineer Mags', 'By the time I got a match lit, the Heart was gone. And whoever it was, they were WHISTLING. Cheeky!'],
      ['Engineer Mags', 'Two more things. That Heart is as hot as a teapot; nobody could grab it barehanded. They needed heat-proof gloves.'],
      ['Engineer Mags', 'And look at the floor of the tender behind us: glittery starcoal bootprints, going back toward the passenger cars. Follow them!'],
      () => setF('comet_saw_cradle'),
      ['me', 'Bootprints, a whistle, heat-proof gloves. Got it.'],
    ]);
    return;
  }
  say([
    ['Engineer Mags', 'Find my Heart, deputy. The old girl’s getting cold.'],
    cometMenu('Engineer Mags', [
      { id: 'mags_restart', q: 'How do we get the train going again?', a: [['Engineer Mags', 'Put the Heart back in its cradle. Then reconnect the power coupling: the conduit tiles jump loose when the Heart’s pulled.'], ['Engineer Mags', 'Without the Heart, no engine, no lights... and no brakes. Right now we’re only stopped because I jammed the manual brake on.']] },
      { id: 'mags_heart', q: 'Tell me about the Heart.', a: [['Engineer Mags', 'Big as a grapefruit, glows like a little star. And when it’s free, it’s lighter than air.'], ['Engineer Mags', 'If it ever got loose outside, it’d float off like a soap bubble. You’d need a net.']] },
      { id: 'mags_chalk', q: 'Someone left a chalky note here.', when: () => has('comet_chalknote'), a: [['Engineer Mags', 'Chalk? That PROFESSOR! She asked to measure the Heart before we left and I said no.'], ['Engineer Mags', 'Sneaky. But measuring isn’t stealing. Ask her about it.']] },
      { id: 'mags_glove', q: 'Is this glove scrap from your gloves?', when: () => has('comet_glove'), a: [['Engineer Mags', 'Nope, mine are right here, both whole. And that scrap smells of lamp oil, not engine grease. Lamp oil!']] },
      { id: 'mags_whistle', q: 'What did the whistling sound like?', a: [['Engineer Mags', 'Jolly. Bouncy. Doo-dee-doo-dee-DOO. The kind of tune you hear once and can’t get out of your head. Ugh, it’s back.']] },
    ], 'Go on. And mind the steam vents in the tender.'),
  ]);
}
function cometPlaceHeart() {
  if (!has('comet_heart')) return false;
  take('comet_heart'); setF('comet_heart_placed');
  say([[null, 'You lower the Comet Heart into the glass cradle. Clack, clack, clack, clack: the clamps snap shut.'], () => { sfx('magic'); flash('#c9b8ff', 0.6); }, ['Engineer Mags', 'She’s home! Now the coupling, quick! Turn the conduit tiles so the power flows from the Heart to the drive wheels!', { mood: 'wow' }]], () => openPuzzle(cometCouplingPuzzle()));
  return true;
}

// ============================================================
// SCENE 6 — The Sleeper Car (corridor with compartments A, B, C)
// ============================================================
function cometCompDoor(c, x, letter, who, open) {
  rr(c, x - 56, 232, 112, 228, 8); fs(c, '#2e1c30', 3);
  rr(c, x - 52, 236, 104, 224, 6); fs(c, '#3a2440', 2);
  rr(c, x - 42, 248, 84, 212, 4); fs(c, open ? '#1a1430' : '#8e5236', 2.5);
  if (!open) {
    cometGrain(c, x - 40, 250, 80, 208, 'rgba(40,10,0,.2)', 6, x);
    for (const [py, ph] of [[300, 60], [372, 70]]) { rr(c, x - 32, py, 64, ph, 4); c.fillStyle = 'rgba(60,20,10,.22)'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = '#6a3a22'; c.stroke(); rr(c, x - 27, py + 5, 54, ph - 10, 3); c.lineWidth = 1.2; c.strokeStyle = 'rgba(217,174,85,.7)'; c.stroke(); }
    c.beginPath(); c.moveTo(x, 316); c.lineTo(x + 10, 330); c.lineTo(x, 344); c.lineTo(x - 10, 330); c.closePath(); c.fillStyle = '#c98a5a'; c.fill(); c.lineWidth = 1.2; c.strokeStyle = '#d9ae55'; c.stroke();
    rr(c, x + 24, 360, 12, 26, 3); fs(c, '#c9a24a', 1.5); circ(c, x + 30, 372, 5); fs(c, '#ffd25a', 2); c.fillStyle = INK; c.fillRect(x + 29, 378, 2, 5);
    rr(c, x - 38, 440, 76, 14, 2); fs(c, '#c9a24a', 1.5);
  }
  cometFan(c, x, 258, 24, 8, 'rgba(217,174,85,.7)', Math.PI, TAU);
  circ(c, x, 270, 16); fs(c, '#ffd25a', 2.5); circ(c, x, 270, 12); c.lineWidth = 1; c.strokeStyle = 'rgba(120,80,20,.6)'; c.stroke();
  c.fillStyle = INK; c.font = '800 18px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(letter, x, 271);
  rr(c, x - 50, 208, 100, 22, 4); fs(c, '#c9a24a', 2); c.font = '700 10px Nunito, sans-serif'; rr(c, x - 46, 211, 92, 16, 3); fs(c, '#fff8ea', 1); c.fillStyle = INK; c.fillText(who, x, 219.5);
}
function cometShoes(c, x0, kind) {
  c.fillStyle = 'rgba(20,8,30,.3)'; ell(c, x0 + 40, 462, 54, 5); c.fill();
  c.save(); c.translate(x0, 460); c.scale(1.7, 1.7); c.translate(-x0, -460); cometShoes0(c, x0, kind); c.restore();
}
function cometShoes0(c, x, kind) {
  if (kind === 'heels') { for (const k of [0, 18]) { c.beginPath(); c.moveTo(x + k, 460); c.lineTo(x + k, 446); c.quadraticCurveTo(x + k + 8, 440, x + k + 16, 452); c.lineTo(x + k + 16, 460); c.closePath(); fs(c, '#9b7bff', 2); rr(c, x + k, 450, 3, 10, 1); fs(c, '#7a5ac8', 1.5); c.fillStyle = '#ff8fb8'; circ(c, x + k + 12, 448, 3); c.fill(); c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(x + k + 4, 447, 5, 1); } return; }
  const col = kind === 'hob' ? '#8a5a35' : '#2a2238';
  for (const k of [0, 30]) { rr(c, x + k, 428, 16, 26, 5); fs(c, col, 2.5); rr(c, x + k, 446, 28, 14, 6); fs(c, col, 2.5); rr(c, x + k - 1, 456, 30, 5, 2); fs(c, kind === 'hob' ? '#5a3a20' : '#3a2f5a', 1.5); c.strokeStyle = kind === 'hob' ? '#d9ae55' : '#5a4a7a'; c.lineWidth = 1; c.beginPath(); for (let i = 0; i < 3; i++) { c.moveTo(x + k + 3, 432 + i * 5); c.lineTo(x + k + 13, 434 + i * 5); } c.stroke(); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x + k + 3, 449, 10, 1.5); }
  if (kind === 'hob') { c.fillStyle = '#c9c9d9'; for (let i = 0; i < 6; i++) { circ(c, x + 4 + i * 9, 458, 1.6); c.fill(); } c.fillStyle = 'rgba(255,255,255,.6)'; circ(c, x + 8, 440, 3); c.fill(); }
  else for (let i = 0; i < 8; i++) { c.fillStyle = `rgba(201,184,255,${0.5 + 0.5 * Math.sin(T * 4 + i)})`; star(c, x + 2 + i * 7, 458, 2.6, 1); c.fill(); }
}
function cometSleeperArt(g, sc) {
  cometCar(g, sc, { wall: '#3f3a7a', ceil: '#2a2550', paper: 'stripe', wain: '#2f2550', curtain: '#9b7bff', wins: [[150, 130], [570, 140], [1010, 140], [1450, 140]], winY: 120, winH: 140, wainY: 340, lamps: [400, 850, 1300], pil: false });
  // moonlight falling across the corridor from each window
  g.save(); g.globalCompositeOperation = 'lighter'; for (const [wx, ww] of [[150, 130], [570, 140], [1010, 140], [1450, 140]]) { g.fillStyle = 'rgba(150,160,255,.08)'; g.beginPath(); g.moveTo(wx, 262); g.lineTo(wx + ww, 262); g.lineTo(wx + ww + 90, 460); g.lineTo(wx + 60, 460); g.closePath(); g.fill(); } g.restore();
  cometPicture(g, 486, 168, 52, 40, 0); cometPicture(g, 938, 168, 46, 40, 1); cometPicture(g, 1384, 168, 46, 40, 4);
  cometSignPlate(g, 508, 300, 70, 18, 'QUIET PLEASE', '#221c35', '#ffd25a');
  cometCompDoor(g, 400, 'A', 'Duchess M.V.', false);
  cometCompDoor(g, 850, 'B', 'Prof. O. Quibble', false);
  cometCompDoor(g, 1300, 'C', 'Mr. T. Wickery', false);
  // a brass umbrella stand and a fern between the doors
  rr(g, 600, 400, 30, 60, 4); fs(g, '#c9a24a', 2); for (const [ux, col] of [[606, '#e8524a'], [616, '#4a7bd8'], [624, '#221c35']]) { g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(ux, 402); g.lineTo(ux - 2, 356); g.quadraticCurveTo(ux + 6, 348, ux + 8, 356); g.stroke(); g.beginPath(); g.moveTo(ux - 5, 402); g.lineTo(ux, 372); g.lineTo(ux + 5, 402); g.closePath(); fs(g, col, 1.5); }
  cometFern(g, 1080, 460, 0.75);
  // luggage rack + Ozzie's wobbly tower of cases
  cometRack(g, 1500, 238, 400);
  cometSuitcase(g, 1540, 238, 70, 40, '#e8524a', '#7a2a3e'); cometSuitcase(g, 1720, 238, 80, 46, '#4fb06a');
  for (const [x, w, h, col] of [[1620, 50, 28, '#ff8fb8']]) { rr(g, x, 238 - h, w, h, 8); fs(g, col, 2); rr(g, x - 3, 238 - h - 4, w + 6, 8, 4); fs(g, shade(col, -0.15), 1.5); }
  cometSuitcase(g, 1770, 460, 120, 50, '#62c6c9', '#2f7a7a'); cometSuitcase(g, 1784, 410, 96, 38, '#ffd25a');
  rr(g, 1660, 420, 70, 40, 6); fs(g, '#8a5a35', 2); rr(g, 1666, 426, 58, 6, 2); fs(g, '#d9ae55', 1);
  g.save(); g.translate(1700, 410); g.rotate(-0.4); rr(g, -26, -6, 52, 10, 5); fs(g, '#221c35', 1.5); g.restore();
  cometEndDoor(g, 50, 460, 'BAGGAGE', -1); cometEndDoor(g, 1950, 460, 'LOUNGE', 1);
}
function cometCabin(c, sc, wall, paper, curtain) {
  cometCar(c, sc, { wall, paper, wain: shade(wall, -0.35), curtain, wins: [[380, 180]], winY: 130, winH: 150, lamps: [250, 720], wainY: 350 });
  // the door you came in by
  rr(c, 10, 232, 112, 228, 8); fs(c, '#2e1c30', 3); rr(c, 24, 248, 84, 212, 4); fs(c, '#8e5236', 2.5); cometGrain(c, 26, 250, 80, 208, 'rgba(40,10,0,.2)', 6, 24);
  for (const [py, ph] of [[300, 60], [372, 70]]) { rr(c, 34, py, 64, ph, 4); c.lineWidth = 2.5; c.strokeStyle = '#6a3a22'; c.stroke(); }
  rr(c, 90, 360, 12, 26, 3); fs(c, '#c9a24a', 1.5); circ(c, 96, 372, 5); fs(c, '#ffd25a', 2);
}
function cometCabinLights(c) { const red = cometEmergency(); for (const lx of [250, 720]) cometSconceGlow(c, lx, 104, red); cometMotes(c, 120, 900, 130, 430, red ? '255,170,170' : '255,230,180'); }
function cometBunk(c, x, w, col) {
  rr(c, x, 360, w, 100, 6); fs(c, '#7a4527', 3); cometGrain(c, x + 2, 364, w - 4, 94, 'rgba(30,10,0,.2)', 6, x);
  for (let px = x + 16; px < x + w - 30; px += 70) { rr(c, px, 380, 56, 64, 4); c.lineWidth = 2; c.strokeStyle = 'rgba(255,220,170,.25)'; c.stroke(); }
  rr(c, x + 6, 336, w - 12, 34, 10); fs(c, col, 2.5);
  c.strokeStyle = shade(col, -0.2); c.lineWidth = 1.5; for (let px = x + 30; px < x + w - 10; px += 30) { c.beginPath(); c.moveTo(px, 340); c.quadraticCurveTo(px + 6, 352, px + 2, 366); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(x + 14, 339, w - 28, 4);
  rr(c, x + 10, 326, 70, 26, 12); fs(c, '#fff8ea', 2.5); c.strokeStyle = 'rgba(160,140,170,.5)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x + 45, 330); c.lineTo(x + 45, 348); c.stroke();
  rr(c, x, 190, w, 16, 4); fs(c, '#7a4527', 2.5); rr(c, x + 6, 172, w - 12, 20, 8); fs(c, shade(col, 0.2), 2);
  c.strokeStyle = '#d9ae55'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 8, 206); c.lineTo(x + w - 8, 206); c.stroke();
  for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(30,10,30,.25)'; c.fillRect(x + 20 + i * ((w - 40) / 5), 214, 3, 8); }
  rr(c, x - 6, 160, 12, 300, 3); fs(c, '#5a3018', 2); rr(c, x + w - 6, 160, 12, 300, 3); fs(c, '#5a3018', 2);
  for (const px of [x, x + w]) { circ(c, px, 158, 7); fs(c, '#d9ae55', 1.5); }
  // a little ladder to the top bunk
  for (const lx of [x + w - 34, x + w - 18]) { rr(c, lx - 2, 206, 4, 130, 1); fs(c, '#d9ae55', 1); } for (let y = 226; y < 336; y += 22) { rr(c, x + w - 36, y, 20, 3, 1); fs(c, '#d9ae55', 1); }
}
cometScene({
  id: 'comet_sleeper', name: 'Sleeper Car', w: 2000, h: 540, ground: 'carpet', inside: true, skyRects: [[150, 120, 130, 140], [570, 120, 140, 140], [1010, 120, 140, 140], [1450, 120, 140, 140]],
  grounds: [[0, 2000, 460]],
  plats: [{ x: 1776, y: 372, w: 110, s: 'wood', draw: () => { } }, { x: 1500, y: 238, w: 400, s: 'brass', draw: () => { } }],
  exits: { left: { to: 'comet_baggage', spawn: { x: 1900, y: 620 } }, right: { to: 'comet_lounge', spawn: { x: 100, y: 460 } } },
  back(c) {
    const red = cometEmergency();
    cometCache(c, 'sl' + (red ? 1 : 0), 0, -60, 2000, 524, (g) => cometSleeperArt(g, this));
    cometShoes(c, 446, 'heels'); cometShoes(c, 884, 'hob'); cometShoes(c, 1334, 'boots');
    for (const lx of [400, 850, 1300]) cometSconceGlow(c, lx, 104, red);
    cometMotes(c, 100, 1900, 130, 430, red ? '255,170,170' : '255,230,180');
  },
  mid(c) { cometCache(c, 'sl-floor', 0, 456, 2000, 90, (g) => cometCarpet(g, 0, 2000, 460, '#2f2a62', '#c9a24a')); },
  front(c) {
    if (!has('comet_record') && F('comet_theft')) {
      c.font = '800 30px Sniglet, Nunito, sans-serif'; c.textAlign = 'center';
      for (let i = 0; i < 3; i++) { const k = (T * 0.4 + i / 3) % 1; c.globalAlpha = Math.sin(k * Math.PI); c.fillStyle = '#fff3d6'; c.strokeStyle = INK; c.lineWidth = 4; const t = i === 1 ? 'Z' : 'z'; c.strokeText(t, 1330 + k * 40 + Math.sin(k * 8) * 6, 250 - k * 70); c.fillText(t, 1330 + k * 40 + Math.sin(k * 8) * 6, 250 - k * 70); }
      c.globalAlpha = 1;
    }
  },
  update(dt) { if (!has('comet_record')) { this.snoreT = (this.snoreT || 0) - dt; if (this.snoreT <= 0 && Math.abs(P.x - 1300) < 500) { this.snoreT = 2.4; cometSnore(0.5); } } },
  fore(c) { cometForeIn(c, 3, '#120e26'); },
  actors: [
    { name: 'Compartment A', x: 400, y: 460, w: 90, h: 220, door: 'comet_cabinA', spawn: { x: 170, y: 460 }, hint: 'Knock: Compartment A' },
    { name: 'Compartment B', x: 850, y: 460, w: 90, h: 220, door: 'comet_cabinB', spawn: { x: 170, y: 460 }, hint: 'Go in: Compartment B' },
    { name: 'Compartment C', x: 1300, y: 460, w: 90, h: 220, door: 'comet_cabinC', spawn: { x: 170, y: 460 }, get hint() { return F('comet_c_unlocked') ? 'Go in: Compartment C' : 'Try: Compartment C'; }, lock: () => (F('comet_c_unlocked') ? null : 'Locked. From inside comes snoring. Loud, steady snoring: snore... whistle... snort. Snore... whistle... snort.'), use(id) {
      if (id !== 'comet_passkey') return false;
      if (F('comet_c_unlocked')) { say([['me', 'It’s already unlocked.']]); return true; }
      setF('comet_c_unlocked'); sfx('click');
      say([[null, 'The passkey turns with a heavy CLUNK. The snoring carries on, exactly the same: snore... whistle... snort.'], ['me', 'Mr. Wickery is in the lounge selling lanterns. So who’s snoring in his bed?']]);
      return true;
    } },
    { name: 'Shoes by Door A', x: 474, y: 462, w: 80, h: 60, hint: 'Look at: shoes by door A', use(id) { if (id !== 'comet_rubbing') return false; say([['me', 'Dainty pointy heels. The print was a big flat boot. Not a match.']]); return true; }, talk() { say([[null, 'Dainty purple heels with little pink bows, waiting to be polished. Tiny feet. Very fancy.']]); } },
    { name: 'Boots by Door B', x: 932, y: 462, w: 100, h: 70, hint: 'Look at: boots by door B', use(id) { if (id !== 'comet_rubbing') return false; say([['me', 'Hobnail studs all over the sole, and no crescent moon. Not a match.']]); return true; }, talk() { say([[null, 'Sturdy brown hiking boots with hobnail studs, dusted with white chalk.']]); } },
    { name: 'Boots by Door C', x: 1382, y: 462, w: 100, h: 70, hint: 'Look at: boots by door C', use(id) {
      if (id !== 'comet_rubbing') return false;
      if (F('comet_print_matched')) { say([['me', 'A perfect match. I already know.']]); return true; }
      setF('comet_print_matched'); sfx('solve');
      say([[null, 'You turn one boot over and hold the rubbing beside the sole...'], { wait: 0.5 }, [null, 'A crescent moon on the heel. A wobbly star patch on the toe. Glittering starcoal dust in every groove.'], ['me', 'It’s a perfect match! These boots walked through the tender to the engine and back. And they belong to... compartment C. Mr. Wickery!', { mood: 'wow' }], ['me', 'Proof that the thief was at the scene. But he says he was asleep. I need to break that alibi.']]);
      return true;
    }, talk() { say([[null, 'Big black boots, nicely polished on top. But the soles glitter purple, like they’ve been walking through starcoal.'], ...(has('comet_rubbing') ? [['me', 'I should compare these with my bootprint rubbing. (Use it on them.)']] : [['me', 'Glittery soles... like the bootprints in the tender.']])]); } },
    { name: 'Ozzie', x: 1690, y: 460, look: COMET_LOOK.ozzie, voice: 1.3, use(id) {
      if (id === 'comet_passkey') { say([['Ozzie', 'My passkey! You found it under the trunk? Keep it, deputy. You need it more than me. And gravity can’t steal it from you.']]); return true; }
      return false;
    }, talk() { cometOzzieTalk(); } },
  ],
  pickups: [{ key: 'comet_sc1', coin: 5, x: 1600, y: 205 }, { key: 'comet_sc2', coin: 5, x: 1840, y: 205 }],
});
function cometSnore(v = 1) {
  if (!AC || !soundOn) return;
  noise(0.9, 0.05 * v, 240, 0, null, 'lowpass'); tone(85, 0.8, 'sawtooth', 0.025 * v, 0.8);
  tone(1100, 0.35, 'sine', 0.03 * v, 1.3, 0.95); noise(0.16, 0.08 * v, 500, 1.45);
}
function cometOzzieTalk() {
  const drops = ['A hatbox slides off his tower and bonks him on the head.', 'An umbrella pops open by itself. He closes it. It falls over.', 'He drops a suitcase. Then the suitcase drops him.', 'A trumpet case tumbles down: HONK.'];
  if (F('comet_accused')) { say([['Ozzie', F('comet_restarted') ? 'We’re on time-ish again! I’m so happy I could drop something. *drops something*' : 'Everything’s sliding toward the front! This is the most gravity I’ve ever seen!', { mood: 'wow' }]]); return; }
  say([
    ['Ozzie', rnd(['Hiya, deputy!', 'Oh! Deputy! Hi!', 'Deputy! Need anything carried? Dropped? Both?'])],
    () => { sfx('thud'); shake(3, 0.2); }, [null, rnd(drops)], ['Ozzie', 'That one was gravity’s fault.'],
    cometMenu('Ozzie', [
      { id: 'oz_where', q: 'Where were you during the tunnel?', a: [['Ozzie', 'Delivering cucumber slices to the Duchess! Compartment A, at 9:41 on the dot. She had her green face mask on. Looked like a very elegant frog.'], ['Ozzie', 'Then I went to the baggage car. That’s where I was when we lurched to a stop.'], () => setF('comet_al_duchess')] },
      { id: 'oz_shoes', q: 'Whose shoes are by the doors?', a: [['Ozzie', 'Everyone leaves their shoes out at night for polishing! A is the Duchess, B is the Professor, C is Mr. Wickery.'], ['Ozzie', 'I haven’t polished any yet. Gravity keeps happening.']] },
      { id: 'oz_c', q: 'Can you open compartment C?', when: () => !F('comet_c_unlocked') && !has('comet_passkey'), a: [['Ozzie', 'I would! But I lost my passkey. When we lurched to a stop, it flew right out of my pocket in the baggage car.'], ['Ozzie', 'I heard it skitter under the big blue wardrobe trunk. That trunk is heavier than gravity. You’d have to push it out of the way.']] },
      { id: 'oz_lf', q: 'What’s the Lost & Found locker code?', when: () => F('comet_q_pip_wheel') && !F('comet_lf_open'), a: [['Ozzie', 'I set that code myself! Then I forgot it. So I wrote clues on a luggage tag and tied it up on the high baggage rack, where gravity can’t get it.'], ['Ozzie', 'Clever, right? The only problem is, I can’t reach it either.']] },
      { id: 'oz_reset', q: 'Could you tidy up the baggage car luggage?', when: () => Object.keys(S.objs).some((k) => k.startsWith('comet_baggage:')), a: [['Ozzie', 'Tidy? That’s my favourite! Back where it started, every trunk.'], () => { for (const k of Object.keys(S.objs)) if (k.startsWith('comet_baggage:')) delete S.objs[k]; saveGame(); sfx('thud'); }, [null, 'Distant crashing from the baggage car.'], ['Ozzie', 'Done! Mostly done. Gravity helped.']] },
      { id: 'oz_wick', q: 'What do you think of Mr. Wickery?', a: [['Ozzie', 'Nice fellow! Whistles all the time. He tipped me a whole lantern for carrying his sample case. Then he asked me to carry the lantern too.']] },
    ], 'Holler if you need me! I’ll be right here. Picking things up.'),
  ]);
}

// ============================================================
// Compartment interiors
// ============================================================
// ---------- Compartment A: the Duchess ----------
cometScene({
  id: 'comet_cabinA', name: 'Compartment A', w: 960, h: 540, ground: 'carpet', inside: true, skyRects: [[380, 130, 180, 150]],
  grounds: [[0, 960, 460]],
  back(c) {
    const red = cometEmergency(), fd = F('comet_ferret_done');
    cometCache(c, 'cA' + (red ? 1 : 0) + (fd ? 1 : 0), 0, -60, 960, 524, (g) => {
      cometCabin(g, this, '#7a2a4a', 'damask', '#ff8fb8');
      cometPicture(g, 800, 160, 56, 66, 4, '#d9ae55');
      cometBunk(g, 120, 230, '#b0405a');
      for (let i = 0; i < 3; i++) { rr(g, 140 + i * 66, 152, 56, 22, 10); fs(g, ['#ff8fb8', '#fff0f6', '#ffd25a'][i], 2); }
      // vanity with mirror and the cucumber mask jar
      rr(g, 620, 360, 150, 100, 6); fs(g, '#fff0f6', 3); for (const dy of [376, 412]) { rr(g, 632, dy, 126, 28, 3); g.lineWidth = 1.5; g.strokeStyle = '#e0b8c8'; g.stroke(); circ(g, 695, dy + 14, 3); fs(g, '#d9ae55', 1); }
      rr(g, 612, 352, 166, 14, 5); fs(g, '#d9ae55', 2.5);
      ell(g, 695, 270, 52, 68); fs(g, '#d9ae55', 3); for (let i = 0; i < 14; i++) { const a = i * TAU / 14; circ(g, 695 + Math.cos(a) * 50, 270 + Math.sin(a) * 66, 3); fs(g, '#e8c070', 1); }
      ell(g, 695, 270, 40, 56); fs(g, '#cfe8ff', 2.5); g.save(); ell(g, 695, 270, 40, 56); g.clip(); g.fillStyle = 'rgba(120,60,100,.25)'; g.fillRect(655, 290, 80, 40); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(670, 226, 6, 60); g.fillRect(680, 236, 3, 40); g.restore();
      rr(g, 640, 326, 26, 26, 6); fs(g, '#7dd87a', 2); g.fillStyle = '#4fb06a'; circ(g, 653, 320, 8); g.fill(); rr(g, 676, 334, 16, 18, 3); fs(g, '#ff8fb8', 2); rr(g, 710, 330, 12, 22, 3); fs(g, '#9b7bff', 2); circ(g, 716, 326, 5); fs(g, '#9b7bff', 1.5);
      for (let i = 0; i < 4; i++) { g.fillStyle = '#9ddf8a'; ell(g, 742 + (i % 2) * 14, 344 - Math.floor(i / 2) * 6, 7, 3); g.fill(); g.strokeStyle = '#4fb06a'; g.lineWidth = 1; g.stroke(); }
      g.strokeStyle = '#fff8ea'; g.lineWidth = 2; g.beginPath(); g.moveTo(626, 352); g.quadraticCurveTo(640, 340, 650, 352); g.stroke();
      // a feather boa on a hook
      circ(g, 592, 150, 4); fs(g, '#d9ae55', 1.5); for (let i = 0; i < 14; i++) { const t = i / 13; circ(g, 592 + Math.sin(t * 6) * 6, 154 + t * 120, 7); g.fillStyle = i % 2 ? '#ff8fb8' : '#ffb0d0'; g.fill(); }
      // hatbox tower
      for (const [y, w, col] of [[460, 90, '#ff8fb8'], [404, 76, '#62c6c9'], [356, 64, '#ffd25a']]) { rr(g, 870 - w / 2, y - 52, w, 52, 8); fs(g, col, 2.5); g.fillStyle = 'rgba(255,255,255,.35)'; for (let k = 0; k < w - 12; k += 12) { circ(g, 870 - w / 2 + 10 + k, y - 28, 2.5); g.fill(); } rr(g, 870 - w / 2 - 4, y - 56, w + 8, 10, 4); fs(g, shade(col, -0.15), 2); g.strokeStyle = shade(col, -0.3); g.lineWidth = 2; g.beginPath(); g.moveTo(870, y - 46); g.quadraticCurveTo(880, y - 70, 860, y - 62); g.stroke(); }
      // Sir Fluffington's empty basket
      if (!fd) { ell(g, 560, 450, 40, 12); fs(g, '#c98a5a', 2.5); g.strokeStyle = '#8a5a35'; g.lineWidth = 1; for (let k = -30; k <= 30; k += 8) { g.beginPath(); g.moveTo(560 + k, 442); g.lineTo(560 + k + 4, 460); g.stroke(); } ell(g, 560, 444, 32, 7); fs(g, '#fff0f6', 2); }
    });
    cometCabinLights(c);
  },
  mid(c) { cometCache(c, 'cA-floor', 0, 456, 960, 90, (g) => { cometCarpet(g, 0, 960, 460, '#6a2448', '#ffb0d0'); g.fillStyle = 'rgba(255,200,220,.45)'; ell(g, 560, 494, 150, 16); g.fill(); g.strokeStyle = '#ffd0e0'; g.lineWidth = 2; ell(g, 560, 494, 140, 12); g.stroke(); }); },
  front(c) {
    // bed skirt: something sparkles down there...
    cometCache(c, 'cA-skirt', 118, 388, 236, 86, (g) => {
      g.beginPath(); g.moveTo(126, 396); g.lineTo(344, 396); g.lineTo(344, 460); for (let x = 344; x > 126; x -= 18) g.quadraticCurveTo(x - 9, 470, x - 18, 460); g.closePath(); fs(g, '#ff8fb8', 2.5);
      g.save(); g.clip(); for (let x = 126; x < 344; x += 18) { g.fillStyle = 'rgba(120,20,60,.18)'; g.fillRect(x + 12, 396, 6, 70); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x + 2, 396, 4, 70); } g.restore();
      rr(g, 122, 392, 226, 8, 4); fs(g, '#ffb0d0', 2); g.fillStyle = '#fff0f6'; for (let x = 130; x < 344; x += 12) { circ(g, x, 400, 2); g.fill(); }
    });
  },
  actors: [
    { name: 'Exit', door: 'comet_sleeper', spawn: { x: 400, y: 460 }, x: 66, y: 460, w: 90, h: 220 },
    { name: 'Duchess Marigold', x: 500, y: 460, look: COMET_LOOK.duchess, voice: 0.9, cond: () => !F('comet_gather') || F('comet_accused'), use(id) { return cometDuchessUse(id); }, talk() { cometDuchessTalk(); } },
    { name: 'Sir Fluffington', x: 560, y: 450, w: 60, h: 40, hint: 'Look at: Sir Fluffington', cond: () => F('comet_ferret_done'), draw(c, t) { cometDrawFerret(c, t, true); }, talk() { say([[null, 'Sir Reginald Fluffington is curled up in his basket, snoring softly. Real snoring. Very cute.']]); } },
  ],
  pickups: [
    { key: 'comet_pawn_pick', item: 'comet_pawn', x: 812, y: 440 },
    { key: 'secret_comet_bed', coin: 20, secret: true, hidden: true, x: 240, y: 438, draw: cometCharm, onGet() { cometSecretToast(); } },
  ],
});
function cometDuchessTalk() {
  if (F('comet_accused')) { say([['Duchess Marigold', F('comet_caught') ? 'The scoundrel is caught! Splendid, darling. You may kiss my ring. Or high-five it. Gently.' : 'Why is the floor tilting?! Deputy, do something heroic, at once!', { mood: 'wow' }]]); return; }
  say([
    ['Duchess Marigold', F('comet_q_duch_who') ? 'You again, darling. How marvelous. Mostly.' : 'Knock knock? Oh, it’s a child with a notebook. Come in, darling. Mind the hatboxes.'],
    cometMenu('Duchess Marigold', [
      { id: 'duch_who', q: 'Who are you?', a: [['Duchess Marigold', 'Duchess Marigold Vantablossom of the Upper Clouds. You may curtsy. Or bow. Or wave. I’m not fussy.'], ['Duchess Marigold', 'I’m VERY fussy.']] },
      { id: 'duch_alibi', q: 'Where were you during the tunnel?', a: [['Duchess Marigold', 'Right here, darling, with my cucumber face mask on. Beauty never sleeps. Well, it naps.'], ['Duchess Marigold', 'That clumsy porter brought me fresh cucumber slices in the middle of it. In the DARK. He put one in my ear.']] },
      { id: 'duch_heard', q: 'Did you hear anything?', a: [['Duchess Marigold', 'Only that dreadful salesman in compartment C, snoring through the walls. Snore... whistle... snort.'], ['Duchess Marigold', 'And it was the SAME snore, darling. Over and over, exactly the same, like a broken music box. It never missed a beat. Not once.'], ['Duchess Marigold', 'Nobody snores THAT neatly. And he’s still at it now. Listen.'], () => setF('comet_snore_odd')] },
      { id: 'duch_upset', q: 'You seem upset.', when: () => !F('comet_ferret_done'), a: [['Duchess Marigold', 'My Sir Reginald Fluffington is MISSING! My cloud-ferret! He bolted when the train lurched.', { mood: 'sad' }], ['Duchess Marigold', 'He adores shiny things. He steals them, the little rascal, and hides them in a cozy nest somewhere HIGH UP.'], ['Duchess Marigold', 'He won’t come to just anyone. But show him something shiny and he’ll follow it anywhere.'], () => setF('comet_ferret_asked')] },
      { id: 'duch_pawn', q: 'I found this pawn ticket behind your hatboxes.', when: () => has('comet_pawn'), a: [['Duchess Marigold', 'Where did you get that?!', { mood: 'wow' }], ['Duchess Marigold', '...', { mood: 'sad' }], ['Duchess Marigold', 'Fine. My jewels are glass, darling. Every one. I pawned the real tiara. I’m quite broke.'], ['Duchess Marigold', 'I’m going to Lanternfall to sell the family silver. That isn’t a crime. It’s a TRAGEDY. With excellent posture.'], () => setF('comet_sec_duchess')] },
      { id: 'duch_glove', q: 'Is this scorched glove scrap yours?', when: () => has('comet_glove'), a: [['Duchess Marigold', 'Charcoal black and scorched? Revolting. My gloves are lavender silk, darling. I would NEVER.']] },
    ], 'Ta-ta, darling. Close the door. Gently. GENTLY.'),
  ]);
}
function cometDuchessUse(id) {
  if (id === 'comet_ferret') {
    take('comet_ferret'); setF('comet_ferret_done');
    say([
      ['Duchess Marigold', 'SIR REGINALD! My darling! My fluffkin! My little cloud-crumpet!', { mood: 'happy' }],
      [null, 'Sir Fluffington wakes up, sneezes, and climbs onto the Duchess’s head like a hat.'],
      ['Duchess Marigold', 'Deputy, you have my eternal gratitude. And some coins. Real ones! I kept a FEW.'],
      () => { addCoins(30, 500, 340); sfx('magic'); },
    ]);
    return true;
  }
  if (id === 'comet_spoon') { say([['Duchess Marigold', 'A spoon? I’m not hungry, darling. Though Sir Reginald would adore it.']]); return true; }
  return false;
}
// the cloud-ferret, full body
function cometDrawFerret(c, t, sleeping) {
  const b = Math.sin(t * (sleeping ? 2 : 6)) * (sleeping ? 1.5 : 2);
  c.save();
  c.fillStyle = 'rgba(20,10,40,.18)'; ell(c, 0, 0, 30, 5); c.fill();
  for (let i = 0; i < 5; i++) { circ(c, -30 - i * 7, -10 - Math.sin(t * 3 + i) * 3, 9 - i); fs(c, '#fff8f0', 2); }
  ell(c, -4, -12 + b * 0.3, 28, 12); fs(c, '#fff8f0');
  c.fillStyle = '#fffdf8'; for (let i = 0; i < 5; i++) { circ(c, -22 + i * 9, -20 + b * 0.3 - (i % 2) * 2, 6); c.fill(); }
  c.fillStyle = 'rgba(180,170,220,.3)'; ell(c, -4, -5 + b * 0.3, 24, 4); c.fill();
  for (const k of [-14, 6]) { rr(c, k - 3, -6, 7, 8, 3); fs(c, '#ffe0e8', 1.5); }
  c.translate(22, -16 + b * 0.4); cometDrawFerretFace(c, 0, 8);
  if (sleeping) { c.fillStyle = '#fff8f0'; for (const k of [-1, 1]) { c.fillRect(k * 7 - 4, -6, 8, 3); } c.strokeStyle = INK; c.lineWidth = 1.5; for (const k of [-1, 1]) { c.beginPath(); c.arc(k * 7, -4, 3, 0.2, Math.PI - 0.2); c.stroke(); } c.font = '800 12px Nunito, sans-serif'; c.fillStyle = INK; c.fillText('z', 16, -24 - (t * 8 % 8)); }
  c.restore();
}
// ---------- Compartment B: the Professor ----------
cometScene({
  id: 'comet_cabinB', name: 'Compartment B', w: 960, h: 540, ground: 'carpet', inside: true, skyRects: [[380, 130, 180, 150]],
  grounds: [[0, 960, 460]],
  plats: [{ x: 390, y: 336, w: 220, s: 'wood', draw: () => { } }, { x: 650, y: 226, w: 190, s: 'shelf' }],
  back(c) {
    const red = cometEmergency();
    cometCache(c, 'cB' + (red ? 1 : 0), 0, -60, 960, 524, (g) => {
      cometCabin(g, this, '#2f4a7a', 'stripe', '#62c6c9');
      // star charts
      for (const [x, y, r] of [[160, 120, -0.05], [250, 160, 0.06]]) { g.save(); g.translate(x, y); g.rotate(r); rr(g, -42, -32, 84, 68, 3); fs(g, '#e8d8b0', 2); rr(g, -40, -30, 80, 64, 3); fs(g, '#1a2050', 2); g.strokeStyle = 'rgba(255,240,180,.25)'; g.lineWidth = 1; circ(g, 0, 2, 24); g.stroke(); g.strokeStyle = 'rgba(255,240,180,.6)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-28, 10); g.lineTo(-8, -12); g.lineTo(12, 4); g.lineTo(28, -16); g.stroke(); g.fillStyle = '#ffe7a0'; for (const [sx, sy] of [[-28, 10], [-8, -12], [12, 4], [28, -16]]) { star(g, sx, sy, 3.5, 1.3); g.fill(); } g.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 12; i++) g.fillRect(-36 + hash(i * 3 + x) * 72, -26 + hash(i * 5 + y) * 56, 1.2, 1.2); circ(g, 0, -34, 3); fs(g, '#e8524a', 1); g.restore(); }
      // bunk (no upper bunk; a desk-bed)
      rr(g, 390, 346, 220, 114, 6); fs(g, '#7a4527', 3); cometGrain(g, 392, 350, 216, 108, 'rgba(30,10,0,.2)', 6, 390);
      for (let px = 404; px < 590; px += 64) { rr(g, px, 370, 52, 74, 4); g.lineWidth = 2; g.strokeStyle = 'rgba(255,220,170,.25)'; g.stroke(); }
      rr(g, 396, 324, 208, 22, 8); fs(g, '#4a7bd8', 2.5); g.strokeStyle = '#ffd25a'; g.lineWidth = 1.5; for (let x = 410; x < 600; x += 24) { g.beginPath(); g.moveTo(x, 328); g.lineTo(x + 6, 342); g.stroke(); }
      // telescope case with an empty lens slot, and tiny paw prints
      rr(g, 430, 300, 130, 26, 6); fs(g, '#8a5a35', 2.5); rr(g, 440, 306, 110, 14, 4); fs(g, '#7a1a3a', 1.5); circ(g, 530, 313, 6); fs(g, '#221c35', 1.5); rr(g, 452, 309, 60, 8, 3); fs(g, '#d9ae55', 1);
      for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(255,255,255,.8)'; ell(g, 560 + i * 16, 330 - i * 2, 3.5, 2.5); g.fill(); circ(g, 557 + i * 16, 326 - i * 2, 1.2); g.fill(); circ(g, 563 + i * 16, 326 - i * 2, 1.2); g.fill(); }
      // chalkboard
      rr(g, 650, 260, 190, 110, 6); fs(g, '#7a4527', 3); rr(g, 660, 270, 170, 90, 3); fs(g, '#2a4a3a', 2);
      g.fillStyle = 'rgba(255,255,255,.08)'; for (let i = 0; i < 6; i++) { ell(g, 680 + hash(i) * 130, 290 + hash(i + 3) * 60, 20, 5, 0.2); g.fill(); }
      g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 2; g.beginPath(); for (let i = 0; i < 12; i++) { const a = i * TAU / 12 - Math.PI / 2, d = i % 2 ? 14 : 20; g.lineTo(705 + Math.cos(a) * d, 310 + Math.sin(a) * d); } g.closePath(); g.stroke();
      g.font = '700 13px Nunito, sans-serif'; g.fillStyle = 'rgba(255,255,255,.85)'; g.textAlign = 'left'; g.fillText('7.3 in.!!', 735, 300); g.fillText('comet??', 735, 322); g.fillText('★ = ★', 735, 344);
      rr(g, 656, 362, 178, 8, 2); fs(g, '#5a3018', 1.5); rr(g, 690, 358, 14, 5, 2); fs(g, '#fff', 1);
      // the high shelf with books and an orrery
      for (let b = 0; b < 5; b++) { rr(g, 660 + b * 14, 196, 11, 30, 2); fs(g, ['#b0405a', '#4a7bd8', '#ffd25a', '#4fb06a', '#9b7bff'][b], 1.5); g.fillStyle = 'rgba(255,240,200,.6)'; g.fillRect(662 + b * 14, 202, 7, 2); }
      circ(g, 790, 200, 14); fs(g, '#ffd25a', 2); g.strokeStyle = '#d9ae55'; g.lineWidth = 2; ell(g, 790, 200, 26, 8, 0.3); g.stroke(); circ(g, 812, 206, 4); fs(g, '#62c6c9', 1.5); rr(g, 788, 214, 4, 10, 1); fs(g, '#8a6a2a', 1);
      // a globe and stacks of books on the floor
      rr(g, 140, 452, 40, 8, 3); fs(g, '#8a5a35', 1.5); g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.arc(160, 420, 26, -0.5, Math.PI + 0.5); g.stroke(); circ(g, 160, 420, 22); fs(g, '#4a8ac8', 2); g.fillStyle = '#7dc46a'; g.beginPath(); g.moveTo(148, 408); g.quadraticCurveTo(162, 400, 168, 414); g.quadraticCurveTo(158, 430, 146, 420); g.fill(); rr(g, 158, 440, 4, 12, 1); fs(g, '#8a5a35', 1);
      for (let i = 0; i < 5; i++) { rr(g, 318 - (i % 2) * 4, 448 - i * 10, 54, 10, 2); fs(g, ['#b0405a', '#2f5f9a', '#d9ae55', '#4fb06a', '#7a4527'][i], 1.5); }
      // brass instrument stand
      g.save(); g.translate(250, 460); rr(g, -30, -60, 60, 60, 6); fs(g, '#8a5a35', 2.5); cometGrain(g, -28, -58, 56, 56, 'rgba(30,10,0,.2)', 6, 3); circ(g, 0, -76, 20); fs(g, '#d9ae55', 2.5); circ(g, 0, -76, 15); fs(g, '#fff8ea', 1.5); g.restore();
    });
    c.save(); c.translate(250, 384); c.beginPath(); c.moveTo(0, 0); c.lineTo(12 * Math.cos(T), 12 * Math.sin(T)); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); c.restore();
    cometCabinLights(c);
  },
  mid(c) { cometCache(c, 'cB-floor', 0, 456, 960, 90, (g) => cometCarpet(g, 0, 960, 460, '#22305a', '#62c6c9')); },
  actors: [
    { name: 'Exit', door: 'comet_sleeper', spawn: { x: 850, y: 460 }, x: 66, y: 460, w: 90, h: 220 },
    { name: 'Chalkboard', x: 745, y: 370, w: 190, h: 120, read: { title: 'The Professor’s chalkboard', style: 'sign', text: 'HEART: 7.3 inches across!! (measured 9:05, don’t tell Mags)\nTwelve points, like a comet’s crown.\nTheory: it’s a piece of a COMET. ★ = ★\nTo do: get telescope lens back. Who took it??' } },
    { name: 'Telescope Case', x: 495, y: 336, w: 140, h: 60, talk() { say([[null, 'A velvet-lined telescope case. The slot for the main lens is empty.'], [null, 'Tiny, fluffy paw prints lead away from it, across the blanket.'], ['me', 'Paw prints? Something small and fluffy took the lens.'], () => setF('comet_lens_asked')]); } },
  ],
  pickups: [{ key: 'secret_comet_shelfB', coin: 20, secret: true, x: 745, y: 192, draw: cometCharm, onGet() { cometSecretToast(); } }],
});
// ---------- Compartment C: Mr. Wickery ----------
cometScene({
  id: 'comet_cabinC', name: 'Compartment C', w: 960, h: 540, ground: 'carpet', inside: true, skyRects: [[380, 130, 180, 150]],
  grounds: [[0, 960, 460]],
  back(c) {
    const red = cometEmergency();
    cometCache(c, 'cC' + (red ? 1 : 0), 0, -60, 960, 524, (g) => {
      cometCabin(g, this, '#7a5a2a', 'stripe', '#ffd25a');
      cometBunk(g, 150, 240, '#a0623d');
      // a big coat and a long muffler on the hook
      g.save(); g.translate(212, 0);
      circ(g, 560, 150, 4); fs(g, '#d9ae55', 1.5);
      g.beginPath(); g.moveTo(560, 152); g.quadraticCurveTo(520, 170, 524, 300); g.lineTo(598, 300); g.quadraticCurveTo(602, 170, 560, 152); g.closePath(); fs(g, '#6a5a4a', 2.5);
      g.strokeStyle = 'rgba(30,20,10,.4)'; g.lineWidth = 2; g.beginPath(); g.moveTo(560, 160); g.lineTo(556, 296); g.stroke(); for (const by of [190, 220, 250]) { circ(g, 566, by, 3); fs(g, '#d9ae55', 1); }
      g.beginPath(); g.moveTo(548, 156); g.quadraticCurveTo(540, 220, 546, 290); g.lineTo(558, 290); g.quadraticCurveTo(554, 220, 560, 158); g.closePath(); fs(g, '#e8524a', 2); g.fillStyle = '#ffd25a'; for (let y = 176; y < 286; y += 16) g.fillRect(546, y, 11, 5);
      g.restore();
      // a can of lamp oil
      rr(g, 866, 410, 30, 50, 4); fs(g, '#4a7a5a', 2); rr(g, 876, 398, 10, 14, 2); fs(g, '#8a8aa8', 1.5); g.fillStyle = '#ffd25a'; g.fillRect(870, 428, 22, 12); g.fillStyle = INK; g.font = '800 6px Nunito, sans-serif'; g.textAlign = 'center'; g.fillText('OIL', 881, 437);
      // lantern crates
      for (const [x, y] of [[700, 460], [790, 460], [745, 400]]) { rr(g, x - 44, y - 60, 88, 60, 4); fs(g, '#c68b52', 2.5); cometGrain(g, x - 42, y - 58, 84, 56, 'rgba(60,30,0,.2)', 5, x); g.fillStyle = 'rgba(90,48,24,.5)'; g.fillRect(x - 44, y - 34, 88, 3); cometMothLogo(g, x, y - 34, 0.7, '#5a3018'); g.font = '800 8px Nunito, sans-serif'; g.fillStyle = '#5a3018'; g.textAlign = 'center'; g.fillText('MOTHLIGHT', x, y - 10); for (const [dx, dy] of [[-38, -54], [38, -54], [-38, -6], [38, -6]]) { circ(g, x + dx, y + dy, 1.8); g.fillStyle = '#3a2010'; g.fill(); } }
      // poster
      rr(g, 596, 116, 128, 158, 4); fs(g, '#d9ae55', 2); rr(g, 600, 120, 120, 150, 4); fs(g, '#221c35', 2.5); cometFan(g, 660, 230, 70, 12, 'rgba(255,210,90,.25)', Math.PI, TAU); cometLantern(g, 660, 230, 1.4, false); cometMothLogo(g, 660, 150, 0.9);
      g.font = '800 11px Nunito, sans-serif'; g.fillStyle = '#ffd25a'; g.textAlign = 'center'; g.fillText('MOTHLIGHT', 660, 248); g.fillText('LANTERNS', 660, 262);
    });
    // the "sleeper": three pillows wearing a nightcap
    const lifted = F('comet_lump_seen');
    if (!lifted) { const br = has('comet_record') ? 0 : Math.sin(T * 2.6) * 3; ell(c, 260, 330 - br, 90, 24 + br); fs(c, '#a0623d', 2.5); c.strokeStyle = 'rgba(60,20,10,.35)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(200, 322 - br); c.quadraticCurveTo(260, 310 - br, 330, 324 - br); c.stroke(); circ(c, 186, 322, 18); fs(c, '#fff8ea', 2.5); c.beginPath(); c.moveTo(172, 314); c.quadraticCurveTo(178, 286, 210, 296); c.lineTo(200, 316); fs(c, '#e8524a', 2); circ(c, 212, 294, 6); fs(c, '#fff', 2); }
    else { for (let i = 0; i < 3; i++) { rr(c, 190 + i * 62, 314 - (i % 2) * 6, 56, 30, 12); fs(c, '#fff8ea', 2.5); } c.beginPath(); c.moveTo(194, 308); c.quadraticCurveTo(200, 280, 232, 290); c.lineTo(222, 310); fs(c, '#e8524a', 2); }
    cometCabinLights(c);
  },
  mid(c) { cometCache(c, 'cC-floor', 0, 456, 960, 90, (g) => cometCarpet(g, 0, 960, 460, '#5a3a1a', '#ffd25a')); },
  update(dt) { if (!has('comet_record')) { this.snoreT = (this.snoreT || 0) - dt; if (this.snoreT <= 0) { this.snoreT = 2.4; cometSnore(1); } } },
  actors: [
    { name: 'Exit', door: 'comet_sleeper', spawn: { x: 1300, y: 460 }, x: 66, y: 460, w: 90, h: 220 },
    { name: 'Lump in the Bed', x: 260, y: 360, w: 200, h: 80, hint: 'Look at: the sleeper', talk() {
      if (F('comet_lump_seen')) { say([[null, 'Three pillows and a nightcap. Not a very good Mr. Wickery.']]); return; }
      setF('comet_lump_seen');
      say([['me', '*whispering* Hello? Mr. Wickery?'], [null, 'You lift the blanket...'], { wait: 0.4 }, [null, 'It’s three pillows wearing a nightcap! Nobody is in this bed at all.'], ['me', 'Then where is the snoring coming from?']]);
    } },
    { name: 'Gramophone', x: 470, y: 460, w: 90, h: 150, draw(c, t) {
      rr(c, -36, -70, 72, 70, 6); fs(c, '#7a4527'); cometGrain(c, -34, -68, 68, 66, 'rgba(30,10,0,.22)', 5, 4); rr(c, -30, -64, 60, 58, 4); c.lineWidth = 2; c.strokeStyle = '#5a3018'; c.stroke();
      cometFan(c, 0, -10, 22, 8, 'rgba(217,174,85,.7)', Math.PI, TAU); circ(c, 22, -40, 4); fs(c, '#d9ae55', 1.2);
      rr(c, -42, -80, 84, 12, 4); fs(c, '#a0623d'); c.fillStyle = 'rgba(255,230,190,.35)'; c.fillRect(-38, -78, 76, 2);
      if (!has('comet_record')) { ell(c, 0, -82, 30, 7); fs(c, '#221c35', 2); c.strokeStyle = 'rgba(255,255,255,.15)'; c.lineWidth = 1; for (const r of [12, 18, 24]) { ell(c, 0, -82, r, r * 0.23); c.stroke(); } c.fillStyle = '#ff8fb8'; ell(c, 0, -82, 8, 2.5); c.fill(); c.save(); c.translate(0, -82); c.rotate(t * 3); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(10, -1, 12, 2); c.restore(); }
      c.lineWidth = 3; c.strokeStyle = INK; c.beginPath(); c.moveTo(30, -78); c.lineTo(30, -90); c.lineTo(8, -86); c.stroke(); c.lineWidth = 1.5; c.strokeStyle = '#c9c9d9'; c.stroke();
      c.lineWidth = 6; c.strokeStyle = INK; c.beginPath(); c.moveTo(24, -84); c.lineTo(20, -110); c.stroke(); c.lineWidth = 3.5; c.strokeStyle = '#d9ae55'; c.stroke();
      c.beginPath(); c.moveTo(18, -108); c.lineTo(-30, -150); c.quadraticCurveTo(-16, -168, 4, -160); c.closePath(); fs(c, '#d9ae55', 2.5);
      c.strokeStyle = 'rgba(120,80,20,.5)'; c.lineWidth = 1.2; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(16, -108); c.lineTo(-28 + k * 10, -152 - k * 2); c.stroke(); }
      ell(c, -14, -156, 20, 10, -0.8); fs(c, '#8a6a2a', 2); ell(c, -14, -156, 14, 6, -0.8); c.fillStyle = '#4a3018'; c.fill();
      c.fillStyle = 'rgba(255,255,230,.55)'; c.beginPath(); c.moveTo(14, -112); c.lineTo(-20, -146); c.lineTo(-16, -148); c.lineTo(16, -114); c.fill();
      if (!has('comet_record')) { c.font = '800 16px Sniglet, Nunito, sans-serif'; c.fillStyle = '#fff3d6'; c.strokeStyle = INK; c.lineWidth = 4; const k = (t * 0.5) % 1; c.globalAlpha = Math.sin(k * Math.PI); c.strokeText('snore~', -40 - k * 30, -170 - k * 30); c.fillText('snore~', -40 - k * 30, -170 - k * 30); c.globalAlpha = 1; }
    }, talk() {
      if (has('comet_record')) { say([[null, 'A silent gramophone. Much better.']]); return; }
      say([[null, 'A wind-up gramophone. It’s playing... SNORING. Snore... whistle... snort. Then it clicks back to the start and plays it again.'], ['me', 'So THAT’S what the Duchess heard through the wall. Wickery’s “alibi” is a record!'], { choices: [
        ['Take the record as evidence', [() => { give('comet_record'); sfx('click'); }, [null, 'The needle lifts with a scratch. The compartment goes blissfully quiet.'], ['me', 'A broken alibi! Mr. Wickery wasn’t asleep in here at all.', { mood: 'wow' }]]],
        ['Leave it playing', [['me', 'Snore... whistle... snort. Honestly, it’s a bit catchy.']]],
      ] }]);
    } },
    { name: 'Sample Case', x: 600, y: 460, w: 110, h: 70, draw(c, t) {
      rr(c, -50, -36, 100, 36, 6); fs(c, '#5a3a2a'); cometGrain(c, -48, -34, 96, 32, 'rgba(0,0,0,.2)', 5, 9); c.beginPath(); c.moveTo(-50, -36); c.lineTo(-40, -70); c.lineTo(50, -70); c.lineTo(50, -36); c.closePath(); fs(c, '#6a4a3a');
      c.save(); c.beginPath(); c.moveTo(-44, -40); c.lineTo(-36, -66); c.lineTo(46, -66); c.lineTo(46, -40); c.closePath(); c.fillStyle = '#9a2a4a'; c.fill(); c.restore();
      for (const k of [-46, 46]) { rr(c, k - 4, -40, 8, 8, 2); fs(c, '#d9ae55', 1.2); }
      rr(c, -42, -32, 84, 26, 4); fs(c, '#b0405a', 2); c.fillStyle = 'rgba(255,255,255,.12)'; for (let x = -40; x < 40; x += 6) c.fillRect(x, -30, 2, 22);
      cometLantern(c, -22, -8, 0.55, false); cometLantern(c, 0, -8, 0.55, false);
      c.beginPath(); c.moveTo(14, -8); c.lineTo(14, -22); c.quadraticCurveTo(14, -30, 22, -30); c.quadraticCurveTo(30, -30, 30, -22); c.lineTo(32, -8); c.closePath(); fs(c, '#4a4a5a', 2); c.strokeStyle = '#8a8a9a'; c.lineWidth = 1; for (let y = -24; y < -10; y += 4) { c.beginPath(); c.moveTo(16, y); c.lineTo(30, y); c.stroke(); }
      rr(c, 34, -20, 10, 12, 2); fs(c, '#fff8ea', 1); rr(c, -6, -3, 12, 4, 1); fs(c, '#d9ae55', 1);
      if (!F('comet_glove_matched')) { c.fillStyle = 'rgba(255,240,200,.9)'; c.font = '800 7px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('1 glove?', 22, -36); }
    }, use(id) {
      if (id !== 'comet_glove') return false;
      if (F('comet_glove_matched')) { say([['me', 'Already matched. It’s from this glove’s missing partner.']]); return true; }
      setF('comet_glove_matched'); sfx('solve');
      say([[null, 'You hold the scorched scrap beside the glove in the case. Same thick heat-proof cloth. Same stitching. Same lamp-oil smell.'], ['me', 'The scrap came from THIS pair of gloves. The other glove is missing... because it got torn on a hook in the tender!', { mood: 'wow' }]]);
      return true;
    }, talk() { say([[null, 'Mr. Wickery’s sample case: lantern samples, polishing rags and ONE heavy heat-proof glove for handling hot lamp glass.'], [null, 'Its partner is missing.'], ...(has('comet_glove') ? [['me', 'I wonder if my scorched glove scrap matches... (Use it on the case.)']] : [])]); } },
  ],
  pickups: [{ key: 'comet_cc_coin', coin: 5, x: 745, y: 320 }],
});

// ============================================================
// SCENE 10 — The Baggage Car (pushable trunks, Lost & Found)
// ============================================================
function cometTrunkDraw(c, cr) {
  const x = cr.x - cr.w / 2, y = cr.y - cr.h;
  c.fillStyle = 'rgba(20,8,20,.3)'; ell(c, cr.x, cr.y, cr.w * 0.55, 6); c.fill();
  if (cr.id === 'wardrobe') {
    rr(c, x, y, cr.w, cr.h, 8); fs(c, '#3a6ab0', 3);
    c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(x + 6, y + 8, 5, cr.h - 16); c.fillStyle = 'rgba(0,0,30,.18)'; c.fillRect(x + cr.w - 12, y + 8, 6, cr.h - 16);
    c.strokeStyle = '#2a4a80'; c.lineWidth = 3; c.beginPath(); c.moveTo(cr.x, y + 8); c.lineTo(cr.x, y + cr.h - 8); c.stroke();
    for (const yy of [y + 20, y + cr.h - 30]) { c.fillStyle = '#d9ae55'; c.fillRect(x + 2, yy, cr.w - 4, 8); c.lineWidth = 2; c.strokeStyle = INK; c.strokeRect(x + 2, yy, cr.w - 4, 8); c.fillStyle = '#8a6a2a'; for (let k = x + 8; k < x + cr.w - 4; k += 12) { c.fillRect(k, yy + 3, 2, 2); } }
    for (const [cx, cy] of [[x, y], [x + cr.w, y], [x, y + cr.h], [x + cr.w, y + cr.h]]) { c.beginPath(); c.moveTo(cx, cy + (cy === y ? 14 : -14)); c.lineTo(cx, cy); c.lineTo(cx + (cx === x ? 14 : -14), cy); c.lineWidth = 5; c.strokeStyle = '#d9ae55'; c.stroke(); }
    circ(c, cr.x - 8, y + cr.h / 2, 4); fs(c, '#ffd25a', 1.5); circ(c, cr.x + 8, y + cr.h / 2, 4); fs(c, '#ffd25a', 1.5);
    rr(c, cr.x - 6, y + cr.h / 2 + 10, 12, 14, 2); fs(c, '#d9ae55', 1.5);
    rr(c, x + 12, y + 60, 40, 26, 3); fs(c, '#fff8ea', 2); c.fillStyle = INK; c.font = '800 8px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('WARDROBE', x + 32, y + 72); c.fillText('HEAVY!', x + 32, y + 82);
    c.save(); c.translate(x + cr.w - 24, y + 120); c.rotate(0.15); rr(c, -12, -8, 24, 16, 3); fs(c, '#ff8fb8', 1.5); c.fillStyle = 'rgba(34,28,53,.5)'; c.fillRect(-8, -2, 16, 2); c.restore();
    for (const k of [-1, 1]) { rr(c, cr.x + k * 30 - 6, cr.y - 10, 12, 8, 2); fs(c, '#3a3350', 1.5); circ(c, cr.x + k * 30, cr.y - 3, 4); fs(c, '#5a5272', 1.5); }
  } else {
    rr(c, x, y, cr.w, cr.h, 10); fs(c, '#a0623d', 3); cometGrain(c, x + 3, y + 3, cr.w - 6, cr.h - 6, 'rgba(40,15,0,.22)', 5, cr.w);
    c.fillStyle = '#7a4527'; c.fillRect(x + 4, y + 30, cr.w - 8, 6); c.fillStyle = 'rgba(255,220,170,.3)'; c.fillRect(x + 4, y + 29, cr.w - 8, 1.5);
    for (const k of [0.25, 0.75]) { c.fillStyle = '#5a3018'; c.fillRect(x + cr.w * k - 5, y, 10, cr.h); c.fillStyle = '#d9ae55'; for (let yy = y + 8; yy < y + cr.h; yy += 22) { circ(c, x + cr.w * k, yy, 1.8); c.fill(); } }
    rr(c, cr.x - 12, y + 24, 24, 18, 3); fs(c, '#d9ae55', 2); c.fillStyle = INK; c.fillRect(cr.x - 1, y + 30, 2, 6);
    for (const [sx, sy, col] of [[x + 14, y + 52, '#ff8fb8'], [x + 60, y + 70, '#62c6c9']]) { c.save(); c.translate(sx, sy); c.rotate(-0.2); rr(c, 0, 0, 28, 18, 3); fs(c, col, 1.5); c.fillStyle = 'rgba(255,255,255,.7)'; star(c, 8, 9, 4, 1.6); c.fill(); c.fillStyle = 'rgba(34,28,53,.5)'; c.fillRect(14, 7, 10, 2); c.restore(); }
    for (const [cx, cy] of [[x + 6, y + 6], [x + cr.w - 6, y + 6], [x + 6, y + cr.h - 6], [x + cr.w - 6, y + cr.h - 6]]) { circ(c, cx, cy, 5); fs(c, '#d9ae55', 1.2); }
  }
}
function cometBaggageArt(g, sc, lfOpen) {
  cometCar(g, sc, { floor: 620, top: 64, wall: '#5a4434', ceil: '#3a2a2a', paper: 'plank', wain: '#3a2a22', trim: '#b08a4a', wins: [[260, 90], [660, 90], [1060, 90], [1460, 90]], round: true, winY: 300, wainY: 520, lamps: [460, 860, 1260, 1660], lampY: 120, ceilKind: 'beam', frame: '#4a3020' });
  // cargo netting and hooks on the walls
  for (const [nx, nw] of [[560, 70], [1160, 60]]) { g.strokeStyle = 'rgba(201,162,106,.8)'; g.lineWidth = 1.5; for (let k = 0; k <= nw; k += 10) { g.beginPath(); g.moveTo(nx + k, 180); g.lineTo(nx + k + 18, 290); g.moveTo(nx + k + 18, 180); g.lineTo(nx + k, 290); g.stroke(); } g.lineWidth = 3; g.strokeStyle = '#8a6a3a'; g.beginPath(); g.moveTo(nx - 4, 180); g.lineTo(nx + nw + 22, 180); g.stroke(); for (const hx of [nx, nx + nw + 18]) { rr(g, hx - 3, 174, 6, 10, 2); fs(g, '#8a8aa8', 1.2); } }
  // hanging rope loops and a cargo hook on a chain
  for (const rx of [140, 1010]) { g.strokeStyle = '#c9a26a'; g.lineWidth = 3; g.beginPath(); g.moveTo(rx, 170); g.quadraticCurveTo(rx - 18, 230, rx, 250); g.quadraticCurveTo(rx + 18, 230, rx, 170); g.moveTo(rx + 4, 170); g.quadraticCurveTo(rx - 12, 222, rx + 2, 240); g.stroke(); rr(g, rx - 6, 164, 12, 8, 2); fs(g, '#8a8aa8', 1.2); }
  for (const cx of [960, 1820]) { g.strokeStyle = '#6a6a8a'; g.lineWidth = 2; for (let y = 96; y < 200; y += 9) { ell(g, cx, y, 2.5, 4.5); g.stroke(); } g.lineWidth = 4; g.strokeStyle = INK; g.beginPath(); g.moveTo(cx, 200); g.lineTo(cx, 214); g.arc(cx - 8, 214, 8, 0, Math.PI * 0.9); g.stroke(); g.lineWidth = 2; g.strokeStyle = '#a9a9c0'; g.stroke(); }
  // stenciled sign
  cometSignPlate(g, 600, 470, 120, 22, 'STOW ALL LUGGAGE', '#ffd25a');
  cometSignPlate(g, 1350, 470, 104, 22, 'NO STOWAWAYS', '#e8524a', '#fff3d6');
  // static luggage mountain (scenery)
  cometSuitcase(g, 120, 620, 120, 70, '#7a2a3e', '#d9ae55'); cometSuitcase(g, 140, 550, 90, 50, '#4fb06a'); cometSuitcase(g, 150, 500, 70, 40, '#ffd25a');
  for (const [px, py, pw, ph, col] of [[248, 620, 50, 36, '#c9a26a'], [254, 584, 38, 26, '#e0c890']]) { rr(g, px, py - ph, pw, ph, 3); fs(g, col, 2); g.strokeStyle = '#7a4a2a'; g.lineWidth = 2; g.beginPath(); g.moveTo(px + pw / 2, py - ph); g.lineTo(px + pw / 2, py); g.moveTo(px, py - ph / 2); g.lineTo(px + pw, py - ph / 2); g.stroke(); }
  for (let i = 0; i < 3; i++) { const mx = 1000 + i * 52; g.beginPath(); g.moveTo(mx - 28, 620); g.quadraticCurveTo(mx - 34, 586, mx - 16, 570); g.lineTo(mx - 6, 560); g.lineTo(mx + 6, 560); g.lineTo(mx + 16, 570); g.quadraticCurveTo(mx + 34, 586, mx + 28, 620); g.closePath(); fs(g, '#c9b48a', 2.5); g.strokeStyle = '#8a6a3a'; g.lineWidth = 2; g.beginPath(); g.moveTo(mx - 8, 566); g.lineTo(mx + 8, 566); g.stroke(); g.fillStyle = '#8a6a3a'; g.font = '800 9px Nunito, sans-serif'; g.textAlign = 'center'; g.fillText('MAIL', mx, 600); g.strokeStyle = 'rgba(120,90,50,.4)'; g.lineWidth = 1; g.beginPath(); g.moveTo(mx - 18, 576); g.quadraticCurveTo(mx - 10, 596, mx - 16, 614); g.stroke(); }
  // a crate of live clouds
  rr(g, 1120, 500, 100, 80, 6); fs(g, '#c68b52', 2.5); cometGrain(g, 1122, 502, 96, 76, 'rgba(60,30,0,.2)', 5, 1120); g.fillStyle = '#5a3018'; g.font = '800 10px Nunito, sans-serif'; g.textAlign = 'center'; g.fillText('LIVE CLOUDS', 1170, 530); g.fillText('DO NOT OPEN', 1170, 546);
  for (let k = 0; k < 5; k++) { g.fillStyle = 'rgba(40,20,10,.6)'; g.fillRect(1130 + k * 18, 504, 8, 4); }
  rr(g, 1124, 580, 92, 40, 4); fs(g, '#a0623d', 2);
  // birdcage with a sleepy pigeon (Doug's cousin)
  g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(1880, 450); g.lineTo(1880, 480); g.stroke();
  rr(g, 1840, 560, 80, 60, 4); fs(g, '#7a4527', 2.5); cometGrain(g, 1842, 562, 76, 56, 'rgba(30,10,0,.2)', 5, 1840);
  g.fillStyle = '#e0d4bc'; g.fillRect(1850, 556, 60, 5);
  // mothlight crates (scenery)
  for (const [x, y] of [[1700, 620], [1700, 560]]) { rr(g, x - 50, y - 60, 100, 60, 4); fs(g, '#c68b52', 2.5); cometGrain(g, x - 48, y - 58, 96, 56, 'rgba(60,30,0,.2)', 5, x + y); g.fillStyle = 'rgba(90,48,24,.5)'; g.fillRect(x - 50, y - 32, 100, 3); cometMothLogo(g, x, y - 34, 0.7, '#5a3018'); g.font = '800 7px Nunito, sans-serif'; g.fillStyle = '#5a3018'; g.textAlign = 'center'; g.fillText('THIS SIDE UP ↑', x, y - 8); }
  // a rocking horse being shipped to Lanternfall
  g.save(); g.translate(1300, 620); g.beginPath(); g.moveTo(-50, -4); g.quadraticCurveTo(0, 10, 50, -4); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.lineWidth = 3.5; g.strokeStyle = '#a0623d'; g.stroke();
  for (const k of [-24, 24]) { g.lineWidth = 5; g.strokeStyle = INK; g.beginPath(); g.moveTo(k, 2); g.lineTo(k * 0.6, -34); g.stroke(); g.lineWidth = 3; g.strokeStyle = '#fff3d6'; g.stroke(); }
  ell(g, 0, -42, 30, 14); fs(g, '#fff3d6', 2); g.beginPath(); g.moveTo(22, -48); g.lineTo(34, -78); g.quadraticCurveTo(48, -80, 46, -66); g.lineTo(32, -42); g.closePath(); fs(g, '#fff3d6', 2); g.fillStyle = '#e8524a'; for (let i = 0; i < 4; i++) { ell(g, 28 + i * 2, -74 + i * 8, 5, 3, 0.5); g.fill(); } circ(g, 40, -70, 2); g.fillStyle = INK; g.fill(); rr(g, -12, -58, 22, 10, 3); fs(g, '#e8524a', 1.5);
  rr(g, -40, -30, 32, 18, 3); fs(g, '#fff8ea', 1.5); g.fillStyle = INK; g.font = '800 6px Nunito, sans-serif'; g.textAlign = 'center'; g.fillText('FRAGILE', -24, -19); g.restore();
  // the Lost & Found locker
  rr(g, 326, 376, 148, 248, 8); fs(g, '#3f7a5a', 3); rr(g, 330, 380, 140, 240, 6); fs(g, '#4f8a6a', 2.5);
  g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(338, 386, 6, 228); g.fillStyle = 'rgba(0,30,10,.2)'; g.fillRect(456, 386, 8, 228);
  for (let y = 400; y < 460; y += 10) { g.fillStyle = '#2f5a4a'; g.fillRect(350, y, 100, 4); g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(350, y + 4, 100, 1); }
  for (const [bx, by] of [[338, 388], [462, 388], [338, 612], [462, 612]]) { circ(g, bx, by, 2.5); fs(g, '#c9c9d9', 1); }
  rr(g, 352, 470, 96, 22, 4); fs(g, '#fff8ea', 2); g.fillStyle = INK; g.font = '800 11px Nunito, sans-serif'; g.textAlign = 'center'; g.fillText('LOST & FOUND', 400, 485);
  rr(g, 376, 506, 48, 58, 6); fs(g, '#b08a3a', 2); rr(g, 380, 510, 40, 50, 5); fs(g, '#d9ae55', 2.5); for (let i = 0; i < 3; i++) { rr(g, 384 + i * 12, 520, 9, 18, 2); fs(g, lfOpen ? '#7dffb0' : '#fff8ea', 1.5); g.fillStyle = INK; g.fillRect(386 + i * 12, 528, 5, 1.5); }
  rr(g, 392, 544, 16, 10, 2); fs(g, '#8a6a2a', 1.2);
  if (lfOpen) { g.beginPath(); g.moveTo(470, 384); g.lineTo(520, 400); g.lineTo(520, 600); g.lineTo(470, 616); g.closePath(); fs(g, '#4f8a6a', 3); for (let y = 420; y < 470; y += 10) { g.fillStyle = '#2f5a4a'; g.beginPath(); g.moveTo(478, y); g.lineTo(512, y + 4); g.lineTo(512, y + 8); g.lineTo(478, y + 4); g.fill(); } }
  cometRack(g, 1250, 240, 620);
  // stuff on the high rack
  cometSuitcase(g, 1380, 240, 70, 36, '#9b7bff'); cometSuitcase(g, 1520, 240, 90, 44, '#e8524a', '#7a2a3e');
  for (const [hx, hw, hh, col] of [[1300 - 40, 34, 22, '#62c6c9'], [1660, 40, 26, '#ffd25a']]) { rr(g, hx, 240 - hh, hw, hh, 4); fs(g, col, 1.8); g.strokeStyle = '#7a4a2a'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(hx + hw / 2, 240 - hh); g.lineTo(hx + hw / 2, 240); g.stroke(); }
  cometEndDoor(g, 50, 620, 'CABOOSE', -1); cometEndDoor(g, 1950, 620, 'SLEEPER', 1);
}
cometScene({
  id: 'comet_baggage', name: 'Baggage Car', w: 2000, h: 700, ground: 'train', inside: true, skyRects: [260, 660, 1060, 1460].map((x) => [x, 300, 90, 90]),
  grounds: [[0, 2000, 620]],
  plats: [{ x: 1250, y: 240, w: 620, s: 'metal' }],
  crates: [
    { id: 'wardrobe', x: 800, y: 620, w: 90, h: 230, limit: [180, 1820], draw: cometTrunkDraw },
    { id: 'steamer', x: 1540, y: 620, w: 110, h: 110, limit: [180, 1820], draw: cometTrunkDraw },
  ],
  exits: { left: { to: 'comet_caboose', spawn: { x: 1300, y: 460 } }, right: { to: 'comet_sleeper', spawn: { x: 100, y: 460 } } },
  back(c) {
    const red = cometEmergency(), lf = F('comet_lf_open');
    cometCache(c, 'bg' + (red ? 1 : 0) + (lf ? 1 : 0), 0, -60, 2000, 684, (g) => cometBaggageArt(g, this, lf));
    for (let i = 0; i < 3; i++) { const k = (T * 0.4 + i / 3) % 1; c.globalAlpha = 0.9 * (1 - k); c.drawImage(cometPuffSprite(), 1150 + i * 20 + Math.sin(k * 6) * 6 - (8 + k * 8), 498 - k * 60 - (8 + k * 8), (8 + k * 8) * 2, (8 + k * 8) * 2); } c.globalAlpha = 1;
    // birdcage + pigeon (breathing)
    const pb = Math.sin(T * 2) * 1.2;
    ell(c, 1880, 548 - pb * 0.3, 12, 10 + pb * 0.3); fs(c, '#9a9ab0', 2); circ(c, 1889, 537 - pb * 0.2, 6); fs(c, '#9a9ab0', 2); c.fillStyle = '#62c6c9'; ell(c, 1884, 543, 4, 3); c.fill(); c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.arc(1891, 536, 2, 0.2, Math.PI - 0.2); c.stroke(); c.fillStyle = '#ffd25a'; c.beginPath(); c.moveTo(1894, 538); c.lineTo(1900, 540); c.lineTo(1894, 541); c.fill();
    c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(1850, 560); c.lineTo(1850, 510); c.quadraticCurveTo(1880, 470, 1910, 510); c.lineTo(1910, 560); c.stroke(); for (let x = 1856; x < 1910; x += 9) { c.beginPath(); c.moveTo(x, 560); c.lineTo(x, 500 + Math.abs(x - 1880) * 0.4); c.stroke(); }
    c.strokeStyle = '#d9ae55'; c.lineWidth = 1; c.beginPath(); c.moveTo(1850, 530); c.lineTo(1910, 530); c.stroke();
    for (const lx of [460, 860, 1260, 1660]) cometSconceGlow(c, lx, 120, red);
    cometMotes(c, 100, 1900, 160, 590, red ? '255,170,170' : '255,230,180');
  },
  mid(c) { cometCache(c, 'bg-floor', 0, 616, 2000, 90, (g) => { g.fillStyle = '#4a2e22'; g.fillRect(0, 620, 2000, 90); for (let r = 0; r < 4; r++) for (let x = -(r % 2) * 60, i = 0; x < 2000; x += 120, i++) { g.fillStyle = shade('#6a4030', (hash(i * 3.3 + r * 7) - 0.5) * 0.16 - r * 0.05); g.fillRect(x + 1, 622 + r * 20, 118, 18); g.fillStyle = 'rgba(255,220,180,.08)'; g.fillRect(x + 2, 623 + r * 20, 116, 2); g.fillStyle = '#2a1810'; circ(g, x + 6, 631 + r * 20, 1.3); g.fill(); circ(g, x + 114, 631 + r * 20, 1.3); g.fill(); } cometGrain(g, 0, 622, 2000, 80, 'rgba(30,10,0,.15)', 5, 2); g.fillStyle = vgrad(g, 620, 650, ['rgba(10,5,10,.45)', 'rgba(10,5,10,0)']); g.fillRect(0, 620, 2000, 30); g.strokeStyle = INK; g.lineWidth = 2.5; g.beginPath(); g.moveTo(0, 620); g.lineTo(2000, 620); g.stroke(); }); },
  actors: [
    { name: 'Pip', x: 560, y: 620, look: COMET_LOOK.pip, voice: 1.4, use(id) { return cometPipUse(id); }, talk() { cometPipTalk(); } },
    { name: 'Lost & Found Locker', x: 400, y: 620, w: 150, h: 240, puzzle: () => cometLockPuzzle() },
    { name: 'Luggage Tag', x: 1300, y: 240, w: 60, h: 70, hint: 'Read: Luggage Tag', draw(c, t) {
      c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -30); c.lineTo(0, -46); c.stroke();
      c.save(); c.translate(0, -28); c.rotate(Math.sin(t * 2) * 0.12); rr(c, -16, 0, 32, 22, 4); fs(c, '#ffe7a0', 2); circ(c, 0, 5, 2.5); c.fillStyle = INK; c.fill(); c.fillStyle = 'rgba(34,28,53,.6)'; c.fillRect(-10, 11, 20, 2); c.fillRect(-10, 15, 14, 2); c.restore();
    }, read: { title: 'A luggage tag, tied to the rack', style: 'letter', text: 'LOST & FOUND CODE (because I WILL forget it):\n*1st number:* how many candles are lit in the dining car.\n*2nd number:* how many compartment doors are in the sleeper car.\n*3rd number:* how many round windows are in this baggage car.\nHa! Gravity can’t reach this. — Ozzie' } },
  ],
  pickups: [
    { key: 'comet_passkey_pick', item: 'comet_passkey', x: 800, y: 594, cond: () => { const cr = crates.find((k) => k.id === 'wardrobe'); return scene.id === 'comet_baggage' && cr && Math.abs(cr.x - 800) > 80; }, onGet() { say([['me', 'Ozzie’s passkey! It was under the wardrobe trunk all along.']]); } },
    { key: 'comet_bc1', coin: 5, x: 1440, y: 208 }, { key: 'comet_bc2', coin: 5, x: 1640, y: 208 }, { key: 'comet_bc3', coin: 5, x: 1730, y: 208 }, { key: 'comet_bc4', coin: 5, x: 1940, y: 590 },
    { key: 'secret_comet_rack', coin: 20, secret: true, x: 1836, y: 206, draw: cometCharm, onGet() { cometSecretToast(); } },
    { key: 'secret_comet_lostfound', coin: 20, secret: true, x: 400, y: 560, cond: () => F('comet_lf_open'), draw: cometCharm, onGet() { cometSecretToast(); } },
  ],
});
function cometPipTalk() {
  if (F('comet_wheel_back')) { say([['Pip', rnd(['When I grow up, I’m going to be a deputy just like you!', 'Junior Sleuth Rule #12: always give things back. You followed it!', 'I wrote down everything you did in my scrapbook. Even the falling-down parts.'])]]); return; }
  say([
    ['Pip', F('comet_q_pip_hi') ? 'Deputy! Any breakthroughs?' : 'Whoa! Are you the DEPUTY? I’m Pip Quandary, Junior Sleuth! It says so on my hat. Well, it will once I sew it on.', { mood: 'happy' }],
    cometMenu('Pip', [
      { id: 'pip_hi', q: 'What are you doing back here?', a: [['Pip', 'Guarding the Lost & Found! My Junior Conductor Decoder Wheel is in there. Ozzie found it and locked it up for safekeeping.'], ['Pip', 'Then he forgot the code! It’s a three-number lock.'], ['Pip', 'If you open it, you can borrow my wheel. Every good detective needs a decoder!'], () => { setF('comet_q_pip_wheel'); }] },
      { id: 'pip_trunk', q: 'Have you seen Ozzie’s passkey?', when: () => F('comet_q_oz_c') && !has('comet_passkey'), a: [['Pip', 'It went under the big blue wardrobe trunk! I tried pushing it but I’m only this tall.'], ['Pip', 'Junior Sleuth Rule #7: if you can’t lift it, push it. If you can’t push it, get a grown-up. You count!']] },
      { id: 'pip_rack', q: 'How do I reach that high luggage rack?', when: () => F('comet_q_oz_lf') || F('comet_q_pip_wheel'), a: [['Pip', 'Make stairs! Push the little steamer trunk next to the big wardrobe, and push the wardrobe under the rack.'], ['Pip', 'Little trunk, big trunk, rack! Hop hop hop!']] },
      { id: 'pip_tip', q: 'Any detective tips?', a: () => [['Pip', rnd(['Junior Sleuth Rule #4: footprints don’t lie. Unless they’re wearing someone else’s shoes.', 'Junior Sleuth Rule #9: if someone has an alibi, CHECK it.', 'Junior Sleuth Rule #2: the person who says “it wasn’t me” the loudest is usually... loud.'])], ['Pip', 'Also, my notebook says: ' + cometGoal()]] },
    ], 'Good luck, deputy! Justice never sleeps! I do, though. At eight.'),
  ]);
}
function cometPipUse(id) {
  if (id !== 'comet_wheel') return false;
  if (has('comet_telegram')) { say([['Pip', 'You haven’t decoded that telegram yet! Use the wheel first, deputy!']]); return true; }
  if (!has('comet_decoded')) { say([['Pip', 'Keep it for now! You might need to decode something. Detectives always do.']]); return true; }
  take('comet_wheel'); setF('comet_wheel_back');
  say([['Pip', 'My decoder wheel! And you cracked a REAL code with it? This is the best day of my whole life!', { mood: 'happy' }], () => { addCoins(20, 560, 500); sfx('magic'); }, ['Pip', 'Here, my whole allowance. Junior Sleuths pay their debts!']]);
  return true;
}

// ============================================================
// SCENE 11 — The Caboose (telegraph, Gus, and a cupola)
// ============================================================
function cometCabooseArt(g, nest) {
  const trim = '#d9ae55', wall = '#8a3a2a';
  cometCeiling(g, 0, 620, 64, '#4a2a2a', trim, 'beam'); cometCeiling(g, 1040, 1400, 64, '#4a2a2a', trim, 'beam');
  g.beginPath(); g.rect(0, 94, 1400, 366);
  for (const [wx, ww] of [[200, 130], [1160, 140]]) cometPath(g, wx, 140, ww, 150, 16);
  for (let i = 0; i < 3; i++) cometPath(g, 646 + i * 128, 116, 100, 86, 10);
  g.fillStyle = wall; g.fill('evenodd');
  g.save(); g.clip('evenodd'); cometWallpaper(g, 0, 1400, 64, 340, wall, 'plank');
  g.fillStyle = vgrad(g, 94, 340, ['rgba(20,8,10,.35)', 'rgba(20,8,10,0)', 'rgba(20,8,10,.15)']); g.fillRect(0, 94, 1400, 246);
  for (const lx of [560, 1100]) { const gr = g.createRadialGradient(lx, 130, 4, lx, 160, 150); gr.addColorStop(0, 'rgba(255,200,140,.3)'); gr.addColorStop(1, 'rgba(255,200,140,0)'); g.fillStyle = gr; g.fillRect(lx - 160, 60, 320, 260); }
  const sg = g.createRadialGradient(905, 400, 10, 905, 380, 260); sg.addColorStop(0, 'rgba(255,150,70,.3)'); sg.addColorStop(1, 'rgba(255,150,70,0)'); g.fillStyle = sg; g.fillRect(640, 120, 540, 340);
  g.restore();
  // cupola box with windows
  g.beginPath(); g.rect(620, -60, 420, 296); for (let i = 0; i < 3; i++) cometPath(g, 646 + i * 128, 116, 100, 86, 10); g.fillStyle = '#6e2e24'; g.fill('evenodd');
  g.save(); g.clip('evenodd'); cometWallpaper(g, 620, 1040, -60, 240, '#6e2e24', 'plank'); g.restore();
  for (let i = 0; i < 3; i++) cometWindow(g, 646 + i * 128, 116, 100, 86, { trim, winR: 10, frame: '#4a2018' });
  g.lineWidth = 8; g.strokeStyle = INK; g.beginPath(); g.moveTo(620, 94); g.lineTo(620, 240); g.moveTo(1040, 94); g.lineTo(1040, 240); g.stroke(); g.lineWidth = 4; g.strokeStyle = '#5a2418'; g.stroke();
  cometLabel(g, 'CUPOLA', 830, 70, 11, '#ffd25a', '#221c35');
  for (const [wx, ww] of [[200, 130], [1160, 140]]) cometWindow(g, wx, 140, ww, 150, { trim, curtain: '#e8c46a', frame: '#4a2018' });
  cometCornice(g, 0, 620, 86, trim); cometCornice(g, 1040, 1400, 86, trim);
  cometWainscot(g, 0, 1400, 340, 460, '#5a2a20', trim, 11);
  cometSconceBody(g, 560, 120); cometSconceBody(g, 1100, 120);
  // a route map of the Comet Line
  rr(g, 470, 150, 120, 78, 3); fs(g, '#efe2c0', 2); g.strokeStyle = 'rgba(120,80,40,.35)'; g.lineWidth = 1; for (let y = 160; y < 226; y += 10) { g.beginPath(); g.moveTo(474, y); g.lineTo(586, y); g.stroke(); }
  g.strokeStyle = '#b0405a'; g.lineWidth = 3; g.setLineDash([6, 4]); g.beginPath(); g.moveTo(484, 210); g.quadraticCurveTo(520, 160, 552, 190); g.quadraticCurveTo(566, 200, 578, 170); g.stroke(); g.setLineDash([]);
  for (const [mx, my, col] of [[484, 210, '#4a7bd8'], [530, 176, '#221c35'], [578, 170, '#ffd25a']]) { circ(g, mx, my, 4); fs(g, col, 1.5); }
  g.font = '800 7px Nunito, sans-serif'; g.fillStyle = INK; g.textAlign = 'center'; g.fillText('FOGMOOR', 492, 222); g.fillText('LANTERNFALL', 566, 160); circ(g, 474 + 8, 154, 3); fs(g, '#e8524a', 1); circ(g, 584, 154, 3); fs(g, '#e8524a', 1);
  // pegs with coats, a lantern and a trumpet-polish shelf
  rr(g, 140, 300, 50, 6, 2); fs(g, '#5a3018', 1.5);
  for (const px of [150, 178]) { rr(g, px - 2, 300, 4, 10, 1); fs(g, trim, 1); }
  g.beginPath(); g.moveTo(150, 306); g.quadraticCurveTo(130, 330, 134, 400); g.lineTo(166, 400); g.quadraticCurveTo(168, 330, 150, 306); g.closePath(); fs(g, '#3a5a8a', 2); for (const by of [330, 352, 374]) { circ(g, 152, by, 2); fs(g, trim, 1); }
  g.beginPath(); g.moveTo(170, 312); g.quadraticCurveTo(188, 300, 196, 316); g.lineTo(172, 318); g.closePath(); fs(g, '#5a4a3a', 2); rr(g, 168, 314, 32, 5, 2); fs(g, '#5a4a3a', 1.5);
  rr(g, 1300, 300, 76, 8, 2); fs(g, '#5a3018', 1.5); for (let i = 0; i < 4; i++) { rr(g, 1306 + i * 17, 284, 13, 16, 3); fs(g, ['#d9ae55', '#c9c9d9', '#d9ae55', '#e8524a'][i], 1.2); g.fillStyle = INK; g.fillRect(1308 + i * 17, 290, 9, 2); }
  // framed photo of a very big fish, and Gus's fish doodles
  rr(g, 980, 260, 56, 40, 3); fs(g, trim, 2); rr(g, 984, 264, 48, 32, 2); fs(g, '#a9dcf2', 1.5); g.beginPath(); g.moveTo(992, 280); g.quadraticCurveTo(1008, 268, 1022, 280); g.quadraticCurveTo(1008, 292, 992, 280); g.moveTo(1022, 280); g.lineTo(1030, 272); g.lineTo(1030, 288); g.closePath(); fs(g, '#ff8a5b', 1.2);
  // rear door with a window onto the receding rails
  rr(g, 16, 220, 112, 240, 8); fs(g, '#2e1c30', 3); rr(g, 30, 236, 84, 224, 4); fs(g, '#6a3a2a', 2.5); cometGrain(g, 32, 238, 80, 220, 'rgba(30,10,0,.2)', 6, 30);
  rr(g, 46, 256, 52, 70, 10); g.fillStyle = 'rgba(40,30,80,.5)'; g.fill();
  g.save(); rr(g, 46, 256, 52, 70, 10); g.clip(); g.strokeStyle = '#d9ae55'; g.lineWidth = 2; g.beginPath(); g.moveTo(56, 326); g.lineTo(72, 290); g.moveTo(88, 326); g.lineTo(72, 290); g.stroke(); g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(52, 260, 5, 60); g.restore();
  rr(g, 46, 256, 52, 70, 10); g.lineWidth = 3; g.strokeStyle = '#c9a24a'; g.stroke();
  rr(g, 40, 380, 64, 60, 3); g.lineWidth = 2; g.strokeStyle = 'rgba(255,220,170,.2)'; g.stroke(); circ(g, 104, 372, 5); fs(g, '#ffd25a', 1.5);
  cometLabel(g, 'REAR PLATFORM', 72, 202, 10, '#ffd25a', '#221c35');
  // red tail lamp hanging by the door
  g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(150, 230); g.lineTo(150, 248); g.stroke(); rr(g, 140, 248, 20, 26, 4); fs(g, '#3a3350', 2); rr(g, 144, 252, 12, 16, 3); fs(g, '#ff6a5a', 1.5);
  // telegraph desk
  rr(g, 320, 360, 230, 100, 6); fs(g, '#7a4527', 3); cometGrain(g, 322, 364, 226, 94, 'rgba(30,10,0,.2)', 6, 320);
  for (const dx of [334, 446]) { rr(g, dx, 376, 92, 30, 3); g.lineWidth = 2; g.strokeStyle = 'rgba(255,220,170,.25)'; g.stroke(); circ(g, dx + 46, 391, 3); fs(g, trim, 1); }
  rr(g, 312, 350, 246, 14, 4); fs(g, '#a0623d', 2.5); g.fillStyle = 'rgba(255,230,190,.35)'; g.fillRect(316, 352, 238, 2);
  rr(g, 350, 330, 60, 22, 4); fs(g, '#3a3350', 2.5);
  rr(g, 430, 316, 60, 36, 4); fs(g, '#d9ae55', 2.5); circ(g, 460, 334, 10); fs(g, '#3a3350', 2); circ(g, 460, 334, 5); fs(g, '#c9c9d9', 1);
  g.fillStyle = '#fff8ea'; g.fillRect(500, 336, 40, 14); g.strokeStyle = INK; g.lineWidth = 1.5; g.strokeRect(500, 336, 40, 14);
  g.fillStyle = 'rgba(34,28,53,.6)'; for (let i = 0; i < 8; i++) g.fillRect(503 + i * 4.5, 341 + (i % 3 ? 0 : 2), i % 2 ? 1.5 : 3, 1.5);
  g.strokeStyle = '#fff8ea'; g.lineWidth = 3; g.beginPath(); g.moveTo(540, 343); g.quadraticCurveTo(556, 350, 552, 372); g.quadraticCurveTo(548, 392, 560, 404); g.stroke(); g.lineWidth = 1; g.strokeStyle = 'rgba(0,0,0,.3)'; g.stroke();
  rr(g, 356, 336, 16, 12, 2); fs(g, '#e8c070', 1.2); g.fillStyle = INK; g.font = '800 5px Nunito, sans-serif'; g.textAlign = 'center'; g.fillText('POLISH', 364, 344);
  // pinned note above the desk
  g.save(); g.translate(440, 250); g.rotate(0.05); g.fillStyle = 'rgba(20,8,10,.3)'; g.fillRect(-34, -22, 74, 54); rr(g, -36, -26, 72, 52, 3); fs(g, '#fff8ea', 2); g.fillStyle = '#e8524a'; circ(g, 0, -22, 4); g.fill(); g.fillStyle = 'rgba(255,255,255,.7)'; circ(g, -1, -23, 1.5); g.fill(); g.fillStyle = INK; g.font = '800 10px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('KEY OF', 0, -6); g.fillText('THE DAY', 0, 6); g.fillStyle = '#9b7bff'; star(g, -12, 17, 5, 2); g.fill(); g.fillStyle = INK; g.fillText('→ H', 8, 20); g.restore();
  // wastebasket
  g.beginPath(); g.moveTo(568, 410); g.lineTo(616, 410); g.lineTo(610, 460); g.lineTo(574, 460); g.closePath(); fs(g, '#8a8a9a', 2.5); g.strokeStyle = 'rgba(40,30,60,.35)'; g.lineWidth = 1; for (let x = 576; x < 612; x += 6) { g.beginPath(); g.moveTo(x, 412); g.lineTo(x + 1, 458); g.stroke(); }
  for (let i = 0; i < 3; i++) { circ(g, 582 + i * 10, 410, 8); fs(g, '#fff8ea', 1.5); g.strokeStyle = 'rgba(120,100,80,.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(578 + i * 10, 406); g.lineTo(586 + i * 10, 414); g.stroke(); }
  // pot-bellied stove + kettle, coal scuttle, a rag rug
  rr(g, 890, 150, 30, 196, 3); fs(g, '#3a3350', 2.5); for (let y = 180; y < 340; y += 40) { rr(g, 886, y, 38, 6, 2); fs(g, '#5a5272', 1.2); }
  rr(g, 856, 336, 98, 124, 32); fs(g, '#3a3350', 3); rr(g, 870, 376, 70, 40, 10); fs(g, '#221c35', 2.5); g.strokeStyle = '#5a5272'; g.lineWidth = 2; for (let x = 878; x < 936; x += 8) { g.beginPath(); g.moveTo(x, 380); g.lineTo(x, 412); g.stroke(); }
  rr(g, 850, 446, 110, 14, 3); fs(g, '#2a2440', 2); rr(g, 852, 330, 106, 10, 4); fs(g, '#5a5272', 2);
  rr(g, 880, 320, 50, 22, 8); fs(g, '#62c6c9', 2.5); g.beginPath(); g.moveTo(926, 326); g.lineTo(944, 314); g.lineTo(946, 318); g.lineTo(930, 332); g.closePath(); fs(g, '#62c6c9', 1.5); g.strokeStyle = INK; g.lineWidth = 2.5; g.beginPath(); g.arc(905, 320, 14, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
  g.beginPath(); g.moveTo(972, 460); g.lineTo(976, 428); g.lineTo(1010, 424); g.lineTo(1020, 460); g.closePath(); fs(g, '#5a5272', 2); g.fillStyle = '#2a2050'; ell(g, 994, 428, 16, 4); g.fill(); g.fillStyle = '#c9b8ff'; star(g, 990, 426, 2.5, 1); g.fill();
  // bunk with a patchwork quilt
  rr(g, 1080, 360, 200, 100, 6); fs(g, '#7a4527', 3); cometGrain(g, 1082, 364, 196, 94, 'rgba(30,10,0,.2)', 6, 1080);
  rr(g, 1086, 338, 188, 26, 8); fs(g, '#4a7bd8', 2.5); g.save(); rr(g, 1086, 338, 188, 26, 8); g.clip(); for (let i = 0; i < 12; i++) { g.fillStyle = ['#e8524a', '#ffd25a', '#62c6c9', '#9b7bff'][i % 4]; g.globalAlpha = 0.55; g.fillRect(1086 + i * 16, 338 + (i % 2) * 13, 16, 13); } g.globalAlpha = 1; g.restore();
  rr(g, 1090, 330, 60, 22, 10); fs(g, '#fff8ea', 2);
  // the cupola nest of shiny things
  ell(g, 960, 238, 50, 10); fs(g, '#c9a26a', 2.5); g.strokeStyle = '#8a6a3a'; g.lineWidth = 1; for (let k = -44; k < 44; k += 7) { g.beginPath(); g.moveTo(960 + k, 232); g.lineTo(964 + k, 246); g.stroke(); }
  if (nest) { for (let i = 0; i < 6; i++) { g.fillStyle = ['#ffd25a', '#dfe6f2', '#a9dcf2', '#ff8fb8', '#ffd25a', '#dfe6f2'][i]; circ(g, 924 + i * 14, 230 - (i % 2) * 3, 4 + (i % 3)); g.fill(); g.lineWidth = 1; g.strokeStyle = 'rgba(34,28,53,.5)'; g.stroke(); g.fillStyle = 'rgba(255,255,255,.8)'; circ(g, 923 + i * 14, 228 - (i % 2) * 3, 1.3); g.fill(); } }
}
cometScene({
  id: 'comet_caboose', name: 'The Caboose', w: 1400, h: 540, ground: 'train', inside: true, skyRects: [[200, 140, 130, 150], [1160, 140, 140, 150], [646, 116, 100, 86], [774, 116, 100, 86], [902, 116, 100, 86]],
  grounds: [[0, 1400, 460]],
  ladders: [{ x: 700, top: 240, bot: 460, style: 'wood' }],
  plats: [{ x: 640, y: 240, w: 380, s: 'wood' }],
  exits: { right: { to: 'comet_baggage', spawn: { x: 90, y: 620 } }, left: { to: 'comet_caboose', cond: () => false, msg: 'The back door leads onto the rear platform. Nothing out there but clouds and rails.' } },
  back(c) {
    const red = cometEmergency(), nest = !F('comet_ferret_got');
    cometCache(c, 'cb' + (nest ? 1 : 0), 0, -60, 1400, 524, (g) => cometCabooseArt(g, nest));
    // telegraph key tapping
    c.save(); c.translate(380, 330); c.rotate(Math.sin(T * 14) > 0.7 ? -0.15 : 0); rr(c, -24, -6, 48, 6, 2); fs(c, '#d9ae55', 2); circ(c, 18, -8, 5); fs(c, '#221c35', 2); c.restore();
    // stove fire, kettle steam, lamps
    const fk = 0.75 + Math.sin(T * 9) * 0.12 + Math.sin(T * 15) * 0.08;
    c.fillStyle = `rgba(255,140,60,${0.55 + fk * 0.3})`; rr(c, 872, 384, 66, 30, 8); c.fill();
    for (let i = 0; i < 5; i++) { const fx = 880 + i * 12, fh = 8 + Math.abs(Math.sin(T * 8 + i * 2)) * 10; c.fillStyle = '#ffd25a'; c.beginPath(); c.moveTo(fx - 4, 414); c.quadraticCurveTo(fx, 414 - fh * 2, fx + 4, 414); c.fill(); }
    c.strokeStyle = '#5a5272'; c.lineWidth = 2; for (let x = 878; x < 936; x += 8) { c.beginPath(); c.moveTo(x, 380); c.lineTo(x, 412); c.stroke(); }
    cometGlow(c, 905, 398, 110, '255,150,70', 0.45 * fk);
    cometSteam(c, 944, 312, 4, 60, 24, 8, 0.7, 0.6);
    cometGlow(c, 150, 260, 40, '255,90,80', 0.55 + Math.sin(T * 2) * 0.1);
    for (const lx of [560, 1100]) cometSconceGlow(c, lx, 120, red);
    cometMotes(c, 100, 1350, 130, 430, '255,220,170');
  },
  mid(c) { cometCache(c, 'cb-floor', 0, 456, 1400, 90, (g) => { g.fillStyle = '#4a2e22'; g.fillRect(0, 460, 1400, 90); for (let r = 0; r < 4; r++) for (let x = -(r % 2) * 50, i = 0; x < 1400; x += 100, i++) { g.fillStyle = shade('#6a4030', (hash(i * 3.3 + r * 7) - 0.5) * 0.16 - r * 0.05); g.fillRect(x + 1, 462 + r * 20, 98, 18); g.fillStyle = 'rgba(255,220,180,.08)'; g.fillRect(x + 2, 463 + r * 20, 96, 2); } g.fillStyle = 'rgba(176,64,90,.55)'; ell(g, 905, 496, 120, 16); g.fill(); g.strokeStyle = 'rgba(255,210,90,.6)'; g.lineWidth = 2; for (const r of [100, 76, 52]) { ell(g, 905, 496, r, r * 0.13); g.stroke(); } g.fillStyle = vgrad(g, 460, 490, ['rgba(10,5,10,.45)', 'rgba(10,5,10,0)']); g.fillRect(0, 460, 1400, 30); g.strokeStyle = INK; g.lineWidth = 2.5; g.beginPath(); g.moveTo(0, 460); g.lineTo(1400, 460); g.stroke(); }); },
  fore(c) { cometForeIn(c, 4, '#1e0e0e'); },
  actors: [
    { name: 'Gus', x: 440, y: 460, look: COMET_LOOK.gus, voice: 0.75, use(id) { return cometGusUse(id); }, talk() { cometGusTalk(); } },
    { name: 'Pinned Note', x: 440, y: 280, w: 80, h: 60, read: { title: 'A note pinned above the telegraph', style: 'paper', text: '*KEY OF THE DAY:* ★ → H\nFor coded messages, set the star on the decoder wheel to the key letter, then read across.\nKeep this secret! — G.G.\n(P.S. Remember to buy more ear trumpet polish.)' } },
    { name: 'Wastebasket', x: 592, y: 460, w: 60, h: 60, cond: () => !has('comet_telegram') && !has('comet_decoded'), talk() {
      if (!F('comet_gus_told')) { say([[null, 'A wastebasket full of crumpled paper.'], ['Gus', F('comet_gus_hears') ? 'Help yourself, but ask me first, eh?' : 'OI! NO RUMMAGING! That’s official telegraph rubbish, that is!', { mood: 'angry' }]]); return; }
      say([[null, 'You dig through the crumpled paper: fish doodles, a shopping list (“trumpet polish”)... and a telegram draft covered in jumbled letters!'], () => give('comet_telegram'), ['me', 'It’s in code. I’ll need a decoder wheel to read it.']]);
    } },
    { name: 'Rear Door', x: 72, y: 460, w: 100, h: 230, read: { title: 'The rear door', style: 'paper', text: 'Through the little window: the back platform, a brass railing, and the rails curling away into the clouds toward Fogmoor Junction.\nNo way off this train. Whoever took the Heart is still aboard.' } },
    { name: 'Sir Fluffington', x: 930, y: 240, w: 80, h: 50, cond: () => !F('comet_ferret_got'), hint: 'Look at: a fluffy something', draw(c, t) { cometDrawFerret(c, t, false); }, use(id) {
      if (id !== 'comet_spoon') return false;
      take('comet_spoon'); setF('comet_ferret_got');
      say([[null, 'You hold out the polished spoon. It flashes in the lamplight.'], { wait: 0.4 }, [null, 'Two little eyes go wide. The fluffy thing creeps closer... closer... SNATCH! It grabs the spoon, hugs it, and curls up in your arms.'], () => { give('comet_ferret'); sfx('get'); }, [null, 'It’s Sir Reginald Fluffington, the Duchess’s cloud-ferret! He falls asleep at once, cuddling his spoon.'], [null, 'In his nest of shiny things you find a beautiful brass telescope lens, engraved “O.Q.”'], () => give('comet_lens')]);
      return true;
    }, talk() { say([[null, 'A fluffy white creature with a cloud-puff tail, curled in a nest of shiny things. It wears a tiny monocle.'], [null, 'When you reach for it, it hisses and scoots to the far corner of the nest.'], ['me', F('comet_ferret_asked') ? 'Sir Fluffington! He loves shiny things. Maybe I can tempt him with something sparkly.' : 'Somebody’s runaway pet? It sure likes shiny things.']]); } },
  ],
  pickups: [{ key: 'comet_kc1', coin: 5, x: 720, y: 208 }, { key: 'comet_kc2', coin: 5, x: 820, y: 208 }, { key: 'comet_kc3', coin: 5, x: 1180, y: 330 }],
});
function cometGusTalk() {
  if (!F('comet_gus_hears')) {
    say([
      ['Gus', 'EH? Someone there? SPEAK UP!'],
      { choices: [
        ['Did you see anything suspicious?', [['Gus', 'A SUSPICIOUS FISH? No fish on this train! Chef tried once. Didn’t work.']]],
        ['Did anyone send a telegram tonight?', [['Gus', 'A TELL-A-GRAM? I don’t know any grams named Tell! My gran was called Doris.']]],
        ['CAN. YOU. HEAR. ME?', [['Gus', 'A DEER? On the TRAIN? Where?!', { mood: 'wow' }]]],
      ] },
      ['Gus', 'Sorry, sonny. Or lassie. Or whatever you are. I can’t hear a blessed thing without my ear trumpet.'],
      ['Gus', 'I carried the evening weather report up to the engine at half past nine and dropped the blasted trumpet somewhere in the TENDER.'],
      () => setF('comet_gus_asked'),
    ]);
    return;
  }
  say([
    ['Gus', 'Ah, the deputy! I can hear you now. I can hear EVERYTHING. The kettle. The clouds. Somebody’s tummy rumbling. Yours?'],
    cometMenu('Gus', [
      { id: 'gus_tele', q: 'Did anyone send a telegram tonight?', a: [['Gus', 'One fella did, at a quarter past nine. Big coat, muffler wrapped right up to his nose. Couldn’t see his face.'], ['Gus', 'Whistled the WHOLE time. Doo-dee-doo-dee-DOO. Drove me barmy, and I couldn’t even hear it properly!'], ['Gus', 'He wrote his message in code, made me tap it out letter by letter. Then he scrunched up his draft and threw it in my wastebasket.'], ['Gus', 'Help yourself to it, deputy. Official rubbish or not.'], () => setF('comet_gus_told')] },
      { id: 'gus_key', q: 'How would someone decode a telegram?', a: [['Gus', 'Every Comet Line code uses the key of the day. Today’s key is star-to-H. It’s pinned right above my desk.'], ['Gus', 'Set the star on a decoder wheel to the letter H and read it straight across. Easy as pie. Easier! Pie is hard.'], () => setF('comet_key_known')] },
      { id: 'gus_who', q: 'What else do you remember about him?', when: () => F('comet_gus_told'), a: [['Gus', 'He smelled of lamp oil. Strong! Like he’d been bathing in it. And his boots were big. Clomp clomp.']] },
      { id: 'gus_job', q: 'What do you do back here?', a: [['Gus', 'Telegraph operator and brakeman, forty-one years! I send messages, I take messages, and I sit in the cupola and watch the clouds go by.'], ['Gus', 'Well, they’re not going by right now, are they? We’re stuck.']] },
    ], 'Off you go! And don’t SHOUT. I can hear you fine now. TOO fine.'),
  ]);
}
function cometGusUse(id) {
  if (id !== 'comet_trumpet') return false;
  take('comet_trumpet'); setF('comet_gus_hears');
  say([['Gus', 'My TRUMPET! Where did you... *jams it in his ear*', { mood: 'wow' }], ['Gus', 'OH! I can HEAR! The kettle! The wind! A mouse! Is that a mouse?', { mood: 'happy' }], () => { addCoins(10, 440, 340); sfx('magic'); }, ['Gus', 'Thank you, deputy. Now, what were you shouting at me before? Something about a tell-a-gram?']]);
  return true;
}

// ============================================================
// SCENE 12 — The Roof (runaway-train chase)
// ============================================================
const COMET_SEGS = [[0, 1150, 420], [1290, 2400, 420], [2540, 3500, 440], [3640, 4880, 420]];
const COMET_GAPS = [1220, 2470, 3570];
const COMET_CPS = [920, 1850, 3000, 4100, 4800];
const cometRoof = { wIdx: 0, throwT: 2, tunnel: null, tunnelsDone: 0, gustT: 0, final: false, heartFree: false, wickHang: false, rook: false, taunt: 0 };
function cometRoofSurf(x) { for (const [a, b, y] of COMET_SEGS) if (x >= a && x <= b) return y; return null; }
function cometRoofY(x) {
  const s = cometRoofSurf(x); if (s != null) return s;
  for (let i = 0; i < COMET_SEGS.length - 1; i++) { const a = COMET_SEGS[i][1], b = COMET_SEGS[i + 1][0]; if (x > a && x < b) { const t = (x - a) / (b - a); return lerp(COMET_SEGS[i][2], COMET_SEGS[i + 1][2], t) - Math.sin(t * Math.PI) * 90; } }
  return 420;
}
function cometGeyser(x, gy, hgt, period, ph) {
  return hazard({ update(dt) { const k = cmod(T + ph, period); this.warn = k > period - 0.6; this.on = k < 1.1; if (this.on && Math.abs(P.x - x) < 26 && P.y > gy - hgt && P.y - PH < gy) hurt(x, 0.9); },
    draw(c) {
      rr(c, x - 16, gy - 12, 32, 14, 5); fs(c, '#9a9ab4', 2.5); rr(c, x - 9, gy - 18, 18, 8, 3); fs(c, '#c9a24a', 2);
      for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? '#ffd25a' : INK; c.fillRect(x - 16 + i * 8, gy - 4, 8, 3); }
      if (this.warn) cometSteam(c, x, gy - 20, 3, 24, -10, 8, 0.85, 2.5);
      if (this.on) { const g = c.createLinearGradient(0, gy, 0, gy - hgt); g.addColorStop(0, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(240,230,255,.05)'); c.fillStyle = g; c.beginPath(); c.moveTo(x - 9, gy - 16); c.lineTo(x + 9, gy - 16); c.lineTo(x + 30 + Math.sin(T * 30) * 5, gy - hgt); c.lineTo(x - 30 - Math.sin(T * 27) * 5, gy - hgt); c.closePath(); c.fill();
        const spr = cometPuffSprite(); for (let i = 0; i < 6; i++) { const k = (T * 2.2 + i / 6) % 1, sz = 10 + k * 24; c.globalAlpha = 0.85 * (1 - k * 0.8); c.drawImage(spr, x + Math.sin(T * 9 + i * 2) * 18 * k - 30 * k - sz, gy - 16 - hgt * k - sz, sz * 2, sz * 2); } c.globalAlpha = 1; }
    } });
}
function cometThrowLantern(wx, wy) {
  sfx('whoosh');
  projectiles.push({ x: wx - 24, y: wy - 50, vx: -270, vy: -260, rot: 0, update(dt, p) {
    p.vy += 1500 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot -= dt * 9;
    const gy = cometRoofSurf(p.x);
    if (gy != null && p.y >= gy - 12 && p.vy > 0 && p.y < gy + 30) { p.y = gy - 12; p.vy = -240; sfx('click'); }
    for (const w of scene.walls || []) if (p.x > w.x1 - 10 && p.x < w.x2 + 10 && p.y > w.top) { p.dead = true; burst(p.x, p.y, ['#ffe7a0', '#d9ae55'], 8); }
    if (hitCircle(p.x, p.y, 15)) { hurt(p.x, 0.8); p.dead = true; burst(p.x, p.y, ['#ffe7a0', '#d9ae55'], 10); sfx('crack'); }
    if (p.y > 820 || p.x < -60) p.dead = true;
  }, draw(c, p) { c.save(); c.translate(p.x, p.y + 14); c.rotate(p.rot); cometLantern(c, 0, 18, 0.75, false); c.restore(); } });
}
function cometTunnelSprite() {
  return cometSprite('tunnelbrick', 160, 136, (g) => {
    g.fillStyle = '#3a3050'; g.fillRect(0, 0, 160, 136);
    for (let r = 0; r < 4; r++) for (let k = -1; k < 3; k++) { const x = k * 80 + (r % 2) * 40, y = r * 34; g.fillStyle = shade('#4a3e62', (hash(r * 7 + k * 3) - 0.5) * 0.14); rr(g, x + 2, y + 2, 76, 30, 4); g.fill(); g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(x + 4, y + 3, 70, 2); g.fillStyle = 'rgba(80,140,90,.25)'; if (hash(r * 3 + k) > 0.6) { ell(g, x + 20, y + 30, 14, 3); g.fill(); } }
  }, 1);
}
function cometDrawTunnel(c, tn) {
  const x = tn.x, len = tn.len, spr = cometTunnelSprite();
  c.fillStyle = 'rgba(8,4,18,.75)'; c.fillRect(x, 360, len, 420);
  const vx0 = Math.max(x, cam.x - 20), vx1 = Math.min(x + len, cam.x + W + 20);
  c.save(); c.beginPath(); c.rect(x, -120, len, 480); c.clip();
  for (let bx = x + Math.floor((vx0 - x) / 160) * 160; bx < vx1; bx += 160) for (let by = -120; by < 360; by += 136) c.drawImage(spr, bx, by, 160, 136);
  for (let k = x + 120; k < x + len; k += 300) { if (k < vx0 - 80 || k > vx1 + 80) continue; rr(c, k - 8, 300, 16, 20, 4); fs(c, '#2a2440', 2); cometGlow(c, k, 330, 80, '255,200,120', 0.6); rr(c, k - 5, 312, 10, 12, 3); c.fillStyle = '#ffe2a0'; c.fill(); }
  c.fillStyle = vgrad(c, 200, 360, ['rgba(10,5,20,0)', 'rgba(10,5,20,.5)']); c.fillRect(x, 200, len, 160);
  c.restore();
  for (const px of [x - 40, x + len - 10]) {
    c.fillStyle = '#5a4a6a'; c.fillRect(px, -120, 50, 480);
    for (let y = -120; y < 360; y += 40) { rr(c, px + 2, y + 2, 46, 36, 4); c.fillStyle = shade('#6a5a7a', (hash(y + px) - 0.5) * 0.2); c.fill(); c.fillStyle = 'rgba(255,240,255,.15)'; c.fillRect(px + 4, y + 3, 42, 3); }
    c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(px, -120, 50, 480);
    c.fillStyle = '#4f9a6a'; for (let i = 0; i < 5; i++) { ell(c, px + 25 + Math.sin(i * 2) * 14, -40 + i * 80, 12, 6); c.fill(); }
  }
  rr(c, x - 50, 340, 70, 24, 4); fs(c, '#6a5a7a', 3); rr(c, x + len - 20, 340, 70, 24, 4); fs(c, '#6a5a7a', 3);
}
function cometViaductSprite() {
  return cometSprite('viaduct', 360, 220, (g) => {
    const sky = g.createLinearGradient(0, 40, 0, 220); sky.addColorStop(0, '#3a2c6a'); sky.addColorStop(0.6, '#8a6aa8'); sky.addColorStop(1, '#e4bad6');
    g.fillStyle = '#5a4a7a'; g.fillRect(0, 0, 360, 220);
    g.beginPath(); g.moveTo(40, 220); g.lineTo(40, 110); g.quadraticCurveTo(40, 46, 180, 46); g.quadraticCurveTo(320, 46, 320, 110); g.lineTo(320, 220); g.closePath(); g.fillStyle = sky; g.fill();
    for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(255,236,246,.55)'; circ(g, 60 + i * 50, 214 - (i % 2) * 10, 30); g.fill(); }
    g.save(); g.beginPath(); g.rect(0, 0, 360, 220); g.moveTo(40, 220); g.lineTo(40, 110); g.quadraticCurveTo(40, 46, 180, 46); g.quadraticCurveTo(320, 46, 320, 110); g.lineTo(320, 220); g.closePath(); g.clip('evenodd');
    for (let r = 0; r < 12; r++) for (let k = -1; k < 8; k++) { const x = k * 52 + (r % 2) * 26, y = r * 20; g.fillStyle = shade('#665690', (hash(r * 11 + k * 5) - 0.5) * 0.16); g.fillRect(x + 1.5, y + 1.5, 49, 17); g.fillStyle = 'rgba(255,240,255,.08)'; g.fillRect(x + 2, y + 2, 47, 2); }
    g.fillStyle = 'rgba(20,10,40,.35)'; g.fillRect(300, 0, 60, 220); g.fillStyle = 'rgba(20,10,40,.2)'; g.fillRect(0, 0, 20, 220);
    g.restore();
    g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(40, 220); g.lineTo(40, 110); g.quadraticCurveTo(40, 46, 180, 46); g.quadraticCurveTo(320, 46, 320, 110); g.lineTo(320, 220); g.stroke();
    for (let i = 0; i < 9; i++) { const t = i / 8, a = Math.PI + t * Math.PI; const ax = 180 + Math.cos(a) * 140, ay = 110 + Math.sin(a) * 64; g.strokeStyle = 'rgba(30,15,50,.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(ax, ay); g.lineTo(180 + Math.cos(a) * 160, 110 + Math.sin(a) * 82); g.stroke(); }
    g.fillStyle = '#8a7aaa'; g.fillRect(0, 0, 360, 14); g.fillStyle = 'rgba(255,240,255,.35)'; g.fillRect(0, 0, 360, 3);
    g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 14); g.lineTo(360, 14); g.stroke();
    for (let x = 0; x < 360; x += 30) { g.strokeStyle = 'rgba(30,15,50,.4)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 14); g.stroke(); }
    g.fillStyle = '#4f9a6a'; for (let i = 0; i < 5; i++) { ell(g, 30 + hash(i) * 300, 16 + hash(i + 2) * 6, 10, 4); g.fill(); }
    g.strokeStyle = '#3e6a4a'; g.lineWidth = 2; for (let i = 0; i < 4; i++) { const vx = 50 + i * 80; g.beginPath(); g.moveTo(vx, 14); g.quadraticCurveTo(vx + 6, 40, vx - 2, 60 + hash(i) * 30); g.stroke(); }
  }, 1.4);
}
function cometRoofTrain(g, red, live) {
  const body = (a, b, y, col, name) => {
    g.fillStyle = col; g.fillRect(a, y, b - a, 540 - y);
    g.fillStyle = vgrad(g, y, 540, ['rgba(255,240,255,.14)', 'rgba(255,240,255,0)', 'rgba(10,0,30,.3)']); g.fillRect(a, y, b - a, 540 - y);
    g.fillStyle = shade(col, -0.22); g.fillRect(a, y + 96, b - a, 26);
    g.strokeStyle = shade(col, -0.25); g.lineWidth = 1.5; for (let x = a + 45; x < b; x += 90) { g.beginPath(); g.moveTo(x, y + 26); g.lineTo(x, 518); g.stroke(); }
    g.fillStyle = shade(col, -0.32); for (let x = a + 8; x < b; x += 12) { circ(g, x, y + 30, 1.3); g.fill(); circ(g, x, 516, 1.3); g.fill(); }
    g.lineWidth = 3; g.strokeStyle = INK; g.strokeRect(a, y, b - a, 540 - y);
    // roof walkway with planks and a moonlit rim
    rr(g, a - 6, y - 6, b - a + 12, 16, 8); g.fillStyle = '#2f2550'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
    g.fillStyle = '#4a3e6a'; g.fillRect(a, y - 4, b - a, 7); g.strokeStyle = 'rgba(20,10,40,.6)'; g.lineWidth = 1; for (let x = a + 10; x < b; x += 26) { g.beginPath(); g.moveTo(x, y - 4); g.lineTo(x, y + 3); g.stroke(); }
    g.fillStyle = 'rgba(220,210,255,.65)'; g.fillRect(a - 4, y - 6, b - a + 8, 2);
    g.fillStyle = '#ffd25a'; g.fillRect(a, y + 20, b - a, 5); g.fillRect(a, 522, b - a, 5); g.fillStyle = '#c99a3a'; g.fillRect(a, y + 27, b - a, 1.5);
    if (name === 'COMET LINE') {
      rr(g, a + 37, y + 31, 76, 62, 12); fs(g, '#c9a24a', 2); rr(g, a + 40, y + 34, 70, 56, 10); fs(g, red ? '#5a2a40' : '#2a2050', 2.5);
      g.strokeStyle = INK; g.lineWidth = 8; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(a + 140, y + 40 + i * 14); g.lineTo(b - 20 - i * 30, y + 40 + i * 14); g.stroke(); }
      g.strokeStyle = '#ffd25a'; g.lineWidth = 5; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(a + 140, y + 40 + i * 14); g.lineTo(b - 20 - i * 30, y + 40 + i * 14); g.stroke(); }
      circ(g, a + 330, y + 62, 30); fs(g, '#221c35', 3); circ(g, a + 330, y + 62, 30); g.lineWidth = 6; g.strokeStyle = '#d9ae55'; g.stroke(); circ(g, a + 330, y + 62, 18); fs(g, live ? '#c9b8ff' : '#3a2f5a', 2);
    } else if (name === 'TENDER') {
      for (let x = a + 20; x < b - 20; x += 120) { rr(g, x, y + 34, 104, 56, 4); g.fillStyle = shade(col, 0.06); g.fill(); g.lineWidth = 2; g.strokeStyle = shade(col, -0.3); g.stroke(); g.fillStyle = shade(col, -0.35); for (const [dx, dy] of [[6, 6], [98, 6], [6, 50], [98, 50]]) { circ(g, x + dx, y + 34 + dy, 2); g.fill(); } }
      g.font = '800 16px Sniglet, Nunito, sans-serif'; g.fillStyle = 'rgba(255,210,90,.5)'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (const k of [0.25, 0.75]) g.fillText('★ STARCOAL ★', a + (b - a) * k, y + 62);
    } else for (let x = a + 40; x < b - 60; x += 90) {
      rr(g, x - 3, y + 33, 56, 58, 12); fs(g, '#c9a24a', 2);
      rr(g, x, y + 36, 50, 52, 10); fs(g, red ? '#d08080' : '#ffe2a0', 2.5);
      g.save(); rr(g, x, y + 36, 50, 52, 10); g.clip(); g.fillStyle = red ? 'rgba(120,20,60,.35)' : 'rgba(255,130,80,.35)'; g.fillRect(x, y + 64, 50, 24); g.fillStyle = shade(name === 'DINING' ? '#e0a040' : '#b0405a', 0); g.beginPath(); g.moveTo(x, y + 36); g.lineTo(x + 10, y + 36); g.quadraticCurveTo(x + 5, y + 60, x + 11, y + 88); g.lineTo(x, y + 88); g.fill(); g.beginPath(); g.moveTo(x + 50, y + 36); g.lineTo(x + 40, y + 36); g.quadraticCurveTo(x + 45, y + 60, x + 39, y + 88); g.lineTo(x + 50, y + 88); g.fill(); g.restore();
      g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(x + 6, y + 42, 3, 28);
    }
    cometLabel(g, name, (a + b) / 2, 506, 10, '#ffd25a', '#221c35');
    g.fillStyle = '#1e1830'; g.fillRect(a + 10, 540, b - a - 20, 16);
    g.strokeStyle = '#3a3350'; g.lineWidth = 3; g.beginPath(); g.moveTo(a + 100, 552); g.lineTo((a + b) / 2 - 60, 560); g.lineTo((a + b) / 2 + 60, 560); g.lineTo(b - 100, 552); g.stroke();
    for (const bx of [a + 60, b - 60]) { rr(g, bx - 34, 546, 68, 12, 4); fs(g, '#2a2438', 2); }
  };
  body(0, 1150, 420, '#5a3a9a', 'LOUNGE'); body(1290, 2400, 420, '#4a3a8a', 'DINING'); body(2540, 3500, 440, '#3a2f6a', 'TENDER'); body(3640, 4880, 420, '#2f2a6a', 'COMET LINE');
  // dome on the lounge roof
  g.beginPath(); g.moveTo(470, 420); g.lineTo(470, 380); g.quadraticCurveTo(590, 320, 710, 380); g.lineTo(710, 420); g.closePath(); g.fillStyle = 'rgba(170,200,255,.55)'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
  g.save(); g.clip(); g.fillStyle = 'rgba(255,220,160,.35)'; g.fillRect(470, 390, 240, 30); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(500, 420); g.lineTo(530, 360); g.lineTo(544, 360); g.lineTo(514, 420); g.fill(); g.restore();
  g.strokeStyle = '#d9ae55'; g.lineWidth = 3; for (let i = 1; i < 5; i++) { const x = 470 + i * 48; g.beginPath(); g.moveTo(x, 420); g.lineTo(x, 360); g.stroke(); }
  rr(g, 466, 348, 248, 10, 4); fs(g, '#d9ae55', 2.5); g.fillStyle = 'rgba(255,255,230,.6)'; g.fillRect(470, 349, 240, 2);
  // the open hatch you climbed out of
  rr(g, 170, 410, 70, 12, 3); fs(g, '#16122a', 2.5); g.fillStyle = 'rgba(255,214,150,.4)'; g.fillRect(176, 412, 58, 4);
  g.save(); g.translate(240, 410); g.rotate(-1.1); rr(g, -4, -70, 10, 70, 3); fs(g, '#7a4527', 2.5); g.restore();
  // dining roof vents and lamps
  for (const vx of [1500, 1750, 2050, 2250]) { rr(g, vx - 20, 400, 40, 20, 4); fs(g, '#7a7a9a', 2.5); g.fillStyle = INK; for (let i = 0; i < 3; i++) g.fillRect(vx - 14, 404 + i * 5, 28, 2); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(vx - 18, 401, 36, 2); }
  for (const vx of [880, 1620, 1900, 3900, 4400]) { rr(g, vx - 9, 404, 18, 16, 6); fs(g, '#3a3060', 2); }
  // tender: open top full of glittering starcoal
  g.fillStyle = '#2a2050'; g.beginPath(); g.moveTo(2540, 440); for (let x = 2540; x <= 3500; x += 40) g.lineTo(x, 436 - Math.sin(x * 0.02) * 10 - (x > 2700 && x < 2850 ? 30 : 0) - (x > 3120 && x < 3260 ? 40 : 0)); g.lineTo(3500, 460); g.lineTo(2540, 460); g.closePath(); g.fill();
  for (let i = 0; i < 90; i++) { const x = 2550 + hash(i * 1.3) * 940, sy = 436 - Math.sin(x * 0.02) * 10 - (x > 2700 && x < 2850 ? 30 : 0) - (x > 3120 && x < 3260 ? 40 : 0), y = sy + 6 + hash(i * 2.1) * (452 - sy - 6), s = 5 + hash(i * 3.7) * 6; g.save(); g.translate(x, y); g.rotate(hash(i) * 6); g.beginPath(); g.moveTo(-s, 0); g.lineTo(0, -s * 0.8); g.lineTo(s, 0); g.lineTo(0, s * 0.6); g.closePath(); g.fillStyle = shade('#3a2f62', (hash(i * 9) - 0.5) * 0.3); g.fill(); g.fillStyle = 'rgba(200,180,255,.25)'; g.beginPath(); g.moveTo(-s, 0); g.lineTo(0, -s * 0.8); g.lineTo(0, 0); g.fill(); g.restore(); }
  for (const [x, y, w] of [[2700, 404, 150], [3120, 396, 140]]) { rr(g, x, y - 3, w, 9, 4); g.fillStyle = '#6a5aa0'; g.fill(); g.fillStyle = 'rgba(230,220,255,.5)'; g.fillRect(x + 6, y - 2, w - 12, 2); }
  rr(g, 2534, 432, 972, 14, 4); fs(g, '#3a2f6a', 2.5); g.fillStyle = 'rgba(220,210,255,.5)'; g.fillRect(2538, 433, 964, 2);
  // locomotive: cab roof, steam dome, smokestack, bell, headlamp
  rr(g, 4100, 406, 60, 14, 3); fs(g, '#221c35', 2.5);
  g.fillStyle = '#ffd25a'; star(g, 4600, 476, 22, 9); g.fill(); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke();
  rr(g, 4296, 330, 68, 90, 4); fs(g, '#221c35', 3); g.fillStyle = 'rgba(200,190,255,.3)'; g.fillRect(4300, 336, 4, 80); for (let y = 350; y < 420; y += 22) { rr(g, 4292, y, 76, 5, 2); fs(g, '#3a3060', 1.2); }
  rr(g, 4288, 322, 84, 14, 4); fs(g, '#d9ae55', 2.5);
  g.beginPath(); g.arc(4180, 404, 16, Math.PI, 0); fs(g, '#d9ae55', 2.5); rr(g, 4176, 384, 8, 6, 2); fs(g, '#d9ae55', 1.5);
  g.beginPath(); g.moveTo(4500, 420); g.lineTo(4504, 398); g.quadraticCurveTo(4520, 388, 4536, 398); g.lineTo(4540, 420); g.closePath(); fs(g, '#e0b04e', 2);
  g.beginPath(); g.moveTo(4880, 420); g.quadraticCurveTo(4920, 460, 4904, 530); g.lineTo(4880, 540); fs(g, '#3a2f7a', 3);
  // couplings between cars
  for (const gx of COMET_GAPS) { g.fillStyle = '#2a2a40'; g.beginPath(); g.moveTo(gx - 70, 528); for (let i = 0; i <= 7; i++) g.lineTo(gx - 70 + i * 20, 528 + (i % 2 ? 22 : 8)); g.lineTo(gx + 70, 552); g.lineTo(gx - 70, 552); g.fill(); g.strokeStyle = '#4a4260'; g.lineWidth = 2; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(gx - 60 + i * 20, 534); g.lineTo(gx - 60 + i * 20, 550); g.stroke(); } rr(g, gx - 22, 536, 44, 10, 4); fs(g, '#5a5272', 2); }
}
cometScene({
  id: 'comet_roof', name: 'The Roof!', w: 4900, h: 700, ground: 'train', music: 'comet_chase', moonS: 1.6,
  grounds: COMET_SEGS.map(([a, b, y]) => [a, b, y]),
  plats: [
    { x: 1130, y: 520, w: 180, s: 'metal' }, { x: 2380, y: 520, w: 180, s: 'metal' }, { x: 3480, y: 520, w: 180, s: 'metal' },
    { x: 470, y: 352, w: 240, s: 'metal', draw: () => { } },
    { x: 4296, y: 330, w: 68, s: 'metal', draw: () => { } },
    { x: 2700, y: 404, w: 150, s: 'rock', draw: () => { } }, { x: 3120, y: 396, w: 140, s: 'rock', draw: () => { } },
  ],
  walls: [{ x1: 470, x2: 710, top: 352 }, { x1: 4300, x2: 4360, top: 330 }],
  ladders: [{ x: 1140, top: 420, bot: 520, style: 'metal' }, { x: 1300, top: 420, bot: 520, style: 'metal' }, { x: 2390, top: 420, bot: 520, style: 'metal' }, { x: 2550, top: 440, bot: 520, style: 'metal' }, { x: 3490, top: 440, bot: 520, style: 'metal' }, { x: 3650, top: 420, bot: 520, style: 'metal' }],
  hazards: () => [cometGeyser(2900, 440, 170, 2.8, 0), cometGeyser(3330, 440, 170, 2.5, 1.1), flyer(1800, 250, 260, 40, 0.9, (c, t) => { c.scale(1.3, 1.3); drawGull(c, t); }, 18), flyer(4000, 260, 200, 30, 1.1, (c, t) => { c.scale(1.3, 1.3); drawGull(c, t); }, 18, 2)],
  back(c) {
    // pennants (show the wind)
    for (const px of [260, 1500, 2200, 3800]) { const y0 = cometRoofSurf(px) || 420; rr(c, px - 2, y0 - 90, 4, 90, 2); fs(c, '#c9c9d9', 2); circ(c, px, y0 - 92, 4); fs(c, '#d9ae55', 1.5); const fl = cometRoof.gust ? 1.6 : 0.6; c.beginPath(); c.moveTo(px, y0 - 88); for (let k = 1; k <= 5; k++) c.lineTo(px - k * 12 * fl, y0 - 84 + Math.sin(T * 14 + k) * 4 * fl); c.lineTo(px, y0 - 68); c.closePath(); fs(c, '#e8524a', 2); c.fillStyle = '#ffd25a'; star(c, px - 14 * fl, y0 - 80 + Math.sin(T * 14 + 1) * 3 * fl, 3, 1.2); c.fill(); }
  },
  mid(c) {
    const t = T, off = cometTrain.scroll, x0 = cam.x - 60, x1 = cam.x + W + 60;
    // the viaduct far below, rushing past
    const vt = cometViaductSprite();
    for (let x = x0 - cmod(x0 + off, 360); x < x1; x += 360) c.drawImage(vt, x, 566, 360, 220);
    const ps = cometPuffSprite(); c.globalAlpha = 0.9;
    for (let x = x0 - cmod(x0 + off * 1.6, 130); x < x1; x += 130) { const k = Math.floor((x + off * 1.6) / 130); c.drawImage(ps, x - 70, 650 + hash(k) * 30, 160, 120); }
    c.globalAlpha = 1;
    // rails and sleepers
    for (let x = x0 - cmod(x0 + off, 40); x < x1; x += 40) { c.fillStyle = '#5a3018'; c.fillRect(x, 572, 24, 7); }
    c.fillStyle = '#d9ae55'; c.fillRect(x0, 565, x1 - x0, 6); c.fillStyle = 'rgba(255,255,230,.6)'; c.fillRect(x0, 565, x1 - x0, 1.5);
    c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(x0, 571); c.lineTo(x1, 571); c.stroke();
    // car bodies (cached), then the living bits
    const red = cometEmergency(), live = F('comet_restarted');
    cometCache(c, 'rf' + (red ? 1 : 0) + (live ? 1 : 0), -20, 300, 4960, 262, (g) => cometRoofTrain(g, red, live));
    for (const [a, b] of [[0, 1150], [1290, 2400], [2540, 3500], [3640, 4880]]) for (const bx of [a + 60, b - 60]) for (const k of [-18, 18]) { const wx = bx + k; if (wx < x0 || wx > x1) continue; cometWheel(c, wx, 556, 11, off * 0.05); if (cometTrain.spd > 0.6 && hash(Math.floor(T * 20) + wx) > 0.7) { c.strokeStyle = '#ffd25a'; c.lineWidth = 2; const sx = wx - 8, sy = 566; c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx - 14 - hash(T + wx) * 20, sy - 6 - hash(wx) * 8); c.stroke(); cometGlow(c, sx, sy, 10, '255,210,120', 0.6); } }
    for (let i = 0; i < 40; i++) { const x = 2560 + hash(i) * 920; if (x < x0 || x > x1) continue; const a = Math.abs(Math.sin(t * 2 + i)); if (a < 0.4) continue; c.fillStyle = `rgba(230,220,255,${a})`; star(c, x, 410 + hash(i + 5) * 40, 3, 1); c.fill(); }
    // heart porthole glow and the smokestack's steam trail streaming back
    cometGlow(c, 3970, 482, 50, live ? '200,180,255' : '120,100,200', live ? 0.6 : 0.25);
    if (4330 > x0 - 600 && 4330 < x1 + 900) { const ps2 = cometPuffSprite(); for (let i = 0; i < 9; i++) { const k = (T * 1.4 + i / 9) % 1, sz = 18 + k * 60; c.globalAlpha = 0.75 * (1 - k); c.drawImage(ps2, 4330 - k * 620 - sz, 312 - k * 120 - Math.sin(k * 4 + i) * 10 - sz, sz * 2, sz * 1.6); } c.globalAlpha = 1; }
    if (cometRoof.final) cometGlow(c, 4910, 470, 140, '255,240,180', 0.6);
  },
  front(c) {
    const R = cometRoof;
    if (R.tunnel && R.tunnel.phase === 'pass') cometDrawTunnel(c, R.tunnel);
    // Wickery dangling from the headlamp
    if (R.wickHang) { c.save(); c.translate(4900, 560 + Math.sin(T * 3) * 4); c.rotate(Math.sin(T * 2) * 0.1); c.scale(AV, AV); drawAvatar(c, COMET_LOOK.wick, { facing: -1, air: true, t: T, mood: 'wow', talking: Math.sin(T * 6) > 0 }); c.restore(); }
    // taunts
    const w = cometActor('comet_roof', 'Mr. Wickery');
    if (w && !R.final && !R.wickHang && Math.abs(P.x - w.x) < 900) {
      const lines = ['Catch me if you can!', 'Toodle-oo!', 'Mind the gap!', 'Lanterns! Half price for pursuers!', 'You’ll never catch me!', 'Doo-dee-doo-dee-DOO!'];
      const s = R.tunnel && R.tunnel.phase === 'warn' ? 'TUNNEL! Get down between the cars! Ha!' : lines[Math.floor(T / 3) % lines.length];
      c.font = '800 14px Nunito, sans-serif'; const tw = c.measureText(s).width + 20; const bx = clamp(w.x - tw / 2, cam.x + 10, cam.x + W - tw - 10), by = Math.max(cam.y + 130, w.y - 176);
      rr(c, bx, by, tw, 28, 12); fs(c, '#fff', 2.5); c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, bx + tw / 2, by + 14);
    }
  },
  fore(c) {
    const spr = cometFogSprite(), sp = 600 + cometTrain.spd * 900;
    for (let i = 0; i < 4; i++) { const x = cmod(-T * sp * (0.8 + i * 0.15) - cam.x * 1.3 + i * 420, W + 900) - 450, y = (i % 2 ? H - 30 : 40) + Math.sin(i * 3) * 20; c.globalAlpha = 0.55; c.drawImage(spr, x, y - 50, 640, 100); }
    c.globalAlpha = 1;
  },
  fx(c) {
    const R = cometRoof;
    // wind streaks
    const n = R.gust ? 26 : R.gustWarn ? 10 : 6;
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2;
    for (let i = 0; i < n; i++) { const y = hash(i * 3.3) * H, x = cmod(-T * (900 + hash(i) * 600) + i * 137, W + 200) - 100; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 40, y - 6, x + 90 + (R.gust ? 60 : 0), y); c.stroke(); }
    if (R.gust || R.gustWarn) { c.save(); c.font = '800 26px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.lineWidth = 6; c.strokeStyle = INK; c.fillStyle = '#cfe8ff'; const s = R.gust ? '« GUST! «' : 'wind rising...'; c.globalAlpha = R.gust ? 1 : 0.7; c.strokeText(s, W / 2, 120); c.fillText(s, W / 2, 120); c.restore(); }
    if (R.tunnel && R.tunnel.phase === 'warn') {
      const k = Math.ceil(R.tunnel.t);
      c.save(); c.globalAlpha = 0.85 + Math.sin(T * 12) * 0.15;
      rr(c, W / 2 - 300, 96, 600, 70, 14); fs(c, '#ffd25a', 4);
      c.font = '800 24px Sniglet, Nunito, sans-serif'; c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(`TUNNEL AHEAD! ${k}...`, W / 2, 118); c.font = '800 15px Nunito, sans-serif'; c.fillText('Drop down into a gap between the cars, below the roof!', W / 2, 146);
      c.restore();
      // the tunnel mouth looming at the right edge
      c.fillStyle = 'rgba(40,30,60,.85)'; const gx = W - (3.6 - R.tunnel.t) * 40; c.beginPath(); c.moveTo(gx, H); c.lineTo(gx, 160); c.quadraticCurveTo(gx + 60, 60, W + 20, 40); c.lineTo(W + 20, H); c.fill();
    }
    if (R.tunnel && R.tunnel.phase === 'pass') { const k = clamp(1 - Math.abs((R.tunnel.x + R.tunnel.len / 2) - (cam.x + W / 2)) / 1200, 0, 1); c.fillStyle = `rgba(0,0,0,${0.35 * k})`; c.fillRect(0, 0, W, H); }
  },
  onEnter() { cometRoofEnter(); },
  update(dt) { cometRoofUpdate(dt); },
  actors: [
    { name: 'Dome Hatch', x: 205, y: 420, w: 80, h: 70, door: 'comet_lounge', spawn: { x: 1060, y: 222 }, hint: 'Climb down: Dome Hatch' },
    { name: 'Mr. Wickery', x: 920, y: 420, look: COMET_LOOK.wick, voice: 0.95, passive: true, noCopy: true, hideWhen: () => cometRoof.wickHang || F('comet_caught') && !cometRoof.rook, talk() { } },
    { name: 'Captain Rook', x: 3700, y: 420, look: COMET_LOOK.rook, voice: 0.75, cond: () => cometRoof.rook, talk() { say([['Captain Rook', 'I’ve got this scoundrel, deputy! Get that Heart into the engine! The hatch, by the bell!']]); } },
    { name: 'The Comet Heart', x: 4450, y: 330, w: 80, h: 80, cond: () => cometRoof.heartFree && !F('comet_caught'), hint: 'Catch: the Comet Heart', update(dt, a) { a.x = 4440 + Math.sin(T * 0.7) * 150; a.y = 318 + Math.sin(T * 1.6) * 18; }, draw(c, t) { cometHeart(c, 0, -40, 16, t); }, use(id) {
      if (id !== 'comet_net') { say([['me', 'That won’t reach it. It floats like a soap bubble! I need something to scoop it with.']]); return true; }
      setF('comet_caught'); give('comet_heart');
      say([
        [null, 'SWOOSH! You sweep the Starcatcher Net through the air... and the Comet Heart drops gently into the mesh, humming happily.'],
        () => { sfx('magic'); burst(P.x, P.y - 120, ['#c9b8ff', '#fff', '#ffd25a'], 24); },
        ['Mr. Wickery', 'Er... a little help here? I’m slipping! I’ll give you a lantern! TWO lanterns!', { mood: 'wow' }],
        () => { cometRoof.rook = true; const r = cometActor('comet_roof', 'Captain Rook'); r.x = 3700; r.walkTo = 4820; r.walkSpeed = 260; },
        { wait: 2.2 },
        ['Captain Rook', 'I... am... NOT... scared... of... HEIGHTS!', { mood: 'wow' }],
        () => { cometRoof.wickHang = false; const w = cometActor('comet_roof', 'Mr. Wickery'); w.x = 4860; w.y = 420; sfx('thud'); },
        ['Captain Rook', 'Gotcha, you rascal! Up you come!'],
        ['Captain Rook', 'Ha HA! I’m on a ROOF! A MOVING roof! In the SKY! I think I’m going to be sick. But PROUDLY!', { mood: 'happy' }],
        ['Captain Rook', 'Deputy! We’re still racing downhill! Get the Heart into the engine! The cab hatch is right there, by the bell!'],
      ]);
      return true;
    }, talk() { say([['me', 'It’s floating just out of reach, like a soap bubble. I need to scoop it out of the air. The Professor’s net!']]); } },
    { name: 'Cab Hatch', x: 4130, y: 420, w: 90, h: 80, door: 'comet_cab', spawn: { x: 690, y: 460 }, hint: 'Climb in: Cab Hatch', cond: () => F('comet_caught') },
  ],
  pickups: [
    { key: 'comet_rc1', coin: 5, x: 590, y: 316 }, { key: 'comet_rc2', coin: 5, x: 1220, y: 492 },
    { key: 'comet_rc3', coin: 5, x: 2775, y: 372 }, { key: 'comet_rc4', coin: 5, x: 4330, y: 296 },
  ],
});
function cometShowdown() {
  const R = cometRoof; R.final = true; stopChase();
  const w = cometActor('comet_roof', 'Mr. Wickery'); w.walkTo = null; w.x = 4800; w.y = 420; w.duck = false;
  cutscene([
    { do: () => { cometV3Ship({ on: true, x: 5600, y: 80, z: -1100, tx: 4700, ty: 60, sp: 0.9 }); Object.assign(cometV3.rclaw, { mode: 'script', tx: 4790, ty: 210 }); } },
    { cam: 4600, y: 330, t: 0.8 },
    { say: [
      ['Mr. Wickery', 'Stay back! I have a LANTERN and I’m not afraid to SELL it!', { mood: 'angry' }],
      ['me', 'It’s over, Mr. Wickery! Give back the Heart!'],
      ['Mr. Wickery', 'Over? Ha! My ride is HERE! Oi! You two! Down here! Pull me UP!', { mood: 'smug' }],
    ] },
    { do: () => { cometV3.rclaw.ty = 330; } },
    { wait: 0.9 },
    { do: () => { sfx('crack'); sfx('steam'); shake(12, 0.8); flash('#fff', 0.5); R.heartFree = true; R.wickHang = true; w.x = 4880; cometV3.rclaw.ty = 150; cometV3.rclaw.open = 1; } },
    { say: [
      [null, 'CLANG! The giant claw swings down... and grabs Wickery’s LANTERN instead of Wickery! The lantern bursts open, and out floats the Comet Heart, glowing like a tiny sun!'],
      [null, 'Wickery wobbles, slips off the front of the engine and grabs the headlamp, dangling over the clouds!'],
      ['Mr. Wickery', 'WRONG GRAB! WRONG GRAB, YOU NINCOMPOOPS!', { mood: 'wow' }],
      ['Brine', '*through a loudhailer* WHO ARE YOU CALLING A NINCOMPOOP?!'],
      ['Bramble', '*through the loudhailer* Sorry, Mr. Wickery! The levers are ever so small.'],
      [null, 'The Heart drifts over the roof like a glowing soap bubble. Catch it! (Backpack → the Starcatcher Net → Use.)'],
    ] },
    { cam: null },
  ]);
}

// ============================================================
// SCENE 13 — Lanternfall (the happy ending)
// ============================================================
function cometLanternSprite(k) {
  return cometSprite('skylan' + k, 64, 80, (g) => {
    const col = ['#ffb86a', '#ff9a6a', '#ffd27a'][k % 3];
    const gr = g.createRadialGradient(32, 40, 0, 32, 40, 32); gr.addColorStop(0, 'rgba(255,200,120,.65)'); gr.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 80);
    g.beginPath(); g.moveTo(22, 28); g.quadraticCurveTo(20, 50, 26, 56); g.lineTo(38, 56); g.quadraticCurveTo(44, 50, 42, 28); g.quadraticCurveTo(32, 22, 22, 28); g.fillStyle = col; g.fill(); g.lineWidth = 1.5; g.strokeStyle = 'rgba(120,50,20,.6)'; g.stroke();
    g.fillStyle = 'rgba(255,250,220,.7)'; ell(g, 32, 48, 5, 6); g.fill(); g.strokeStyle = 'rgba(160,80,30,.4)'; g.lineWidth = 1; g.beginPath(); g.moveTo(27, 28); g.lineTo(28, 55); g.moveTo(37, 28); g.lineTo(36, 55); g.stroke();
  }, 1.5);
}
function cometSkyLanterns(c, sc) {
  for (let i = 0; i < 40; i++) {
    const x = cmod(hash(i * 2.1) * 1400 - cam.x * (0.1 + hash(i) * 0.3), 1400) - 200, y = cmod(hash(i * 4.7) * 700 - T * (8 + hash(i + 1) * 14), 700) - 100;
    if (x < -40 || x > W + 40) continue;
    const s = 0.4 + hash(i * 3) * 0.6, sw = Math.sin(T * 1.3 + i) * 3;
    c.drawImage(cometLanternSprite(i), x - 32 * s + sw, y - 40 * s, 64 * s, 80 * s);
  }
}
// the city of a thousand lights, on islets beyond the station
function cometLanternCitySprite() {
  return cometSprite('lfcity', 1600, 320, (g) => {
    const lights = [];
    for (let i = 0; i < 5; i++) {
      const x = 160 + i * 330 + hash(i * 7) * 60, y = 210 - hash(i * 3) * 50, w = 130 + hash(i * 5) * 50;
      g.fillStyle = '#5a3a6a'; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x, y - 14, x + w, y); g.lineTo(x + w * 0.4, y + 60); g.lineTo(x + w * 0.05, y + 110); g.lineTo(x - w * 0.35, y + 56); g.closePath(); g.fill();
      let bx = x - w * 0.85;
      while (bx < x + w * 0.75) {
        const bw = 20 + hash(bx) * 26, bh = 34 + hash(bx * 1.7) * 80;
        g.fillStyle = '#4e3264'; g.fillRect(bx, y - bh, bw, bh + 4);
        if (hash(bx * 2.3) > 0.5) { g.beginPath(); g.moveTo(bx - 3, y - bh); g.lineTo(bx + bw / 2, y - bh - 16 - hash(bx) * 14); g.lineTo(bx + bw + 3, y - bh); g.fill(); } else { g.beginPath(); g.arc(bx + bw / 2, y - bh, bw / 2, Math.PI, 0); g.fill(); }
        for (let wy = y - bh + 8; wy < y - 6; wy += 11) for (let wx = bx + 4; wx < bx + bw - 4; wx += 8) if (hash(wx * 1.3 + wy * 2.7) > 0.55) lights.push([wx, wy]);
        bx += bw + 3 + hash(bx * 5) * 8;
      }
      // strings of lanterns between towers
      g.strokeStyle = 'rgba(40,20,40,.6)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x - w * 0.6, y - 60); g.quadraticCurveTo(x, y - 30, x + w * 0.6, y - 70); g.stroke();
      for (let k = 0; k < 9; k++) { const t = k / 8; lights.push([x - w * 0.6 + t * w * 1.2, y - 60 + Math.sin(t * Math.PI) * 26 - t * 10, 1]); }
    }
    g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(200,120,150,.25)'; g.fillRect(0, 0, 1600, 320); g.globalCompositeOperation = 'source-over';
    for (const [x, y, str] of lights) { const gr = g.createRadialGradient(x + 2, y + 2, 0, x + 2, y + 2, str ? 10 : 7); gr.addColorStop(0, 'rgba(255,200,110,.6)'); gr.addColorStop(1, 'rgba(255,200,110,0)'); g.fillStyle = gr; g.fillRect(x - 8, y - 8, 20, 20); g.fillStyle = str ? '#ffb86a' : '#ffe0a0'; if (str) { circ(g, x + 2, y + 2, 3); g.fill(); } else g.fillRect(x, y, 4, 5); }
  }, 1.2);
}
function cometPaperLantern(g, x, y, col) { g.strokeStyle = INK; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y - 6); g.lineTo(x, y + 3); g.stroke(); ell(g, x, y + 16, 10, 13); fs(g, col, 2); g.strokeStyle = 'rgba(120,40,20,.35)'; g.lineWidth = 1; ell(g, x, y + 16, 5, 13); g.stroke(); rr(g, x - 5, y + 2, 10, 3, 1); fs(g, '#5a3a2a', 1); rr(g, x - 5, y + 28, 10, 3, 1); fs(g, '#5a3a2a', 1); g.fillStyle = 'rgba(255,255,230,.55)'; ell(g, x - 3, y + 12, 3, 5); g.fill(); }
function cometLanternfallArt(g) {
  // station house
  const sx = 70, sw = 440, gy = 460, wallTop = 230;
  rr(g, sx, wallTop, sw, gy - wallTop, 4); fs(g, '#efd9b8', 3);
  g.save(); rr(g, sx, wallTop, sw, gy - wallTop, 4); g.clip();
  for (let y = wallTop + 10; y < gy; y += 18) for (let x = sx + ((y / 18) % 2) * 20 - 20; x < sx + sw; x += 40) { g.fillStyle = shade('#efd9b8', (hash(x * 0.3 + y) - 0.5) * 0.08); g.fillRect(x + 1, y + 1, 38, 16); }
  g.fillStyle = 'rgba(120,60,60,.18)'; g.fillRect(sx, gy - 50, sw, 50);
  g.restore();
  rr(g, sx - 6, gy - 52, sw + 12, 10, 3); fs(g, '#b0405a', 2);
  // arched windows with warm light
  for (const wx of [sx + 50, sx + 140, sx + 300, sx + 390]) cometGlow(g, wx, 350, 60, '255,200,120', 0.35);
  cometGlow(g, 2248, 352, 70, '255,180,110', 0.45);
  for (const wx of [sx + 50, sx + 140, sx + 300, sx + 390]) {
    g.beginPath(); g.moveTo(wx - 24, 400); g.lineTo(wx - 24, 320); g.arc(wx, 320, 24, Math.PI, 0); g.lineTo(wx + 24, 400); g.closePath(); fs(g, '#7a4527', 3);
    g.beginPath(); g.moveTo(wx - 18, 396); g.lineTo(wx - 18, 322); g.arc(wx, 322, 18, Math.PI, 0); g.lineTo(wx + 18, 396); g.closePath(); g.fillStyle = vgrad(g, 300, 396, ['#fff2c0', '#ffc070']); g.fill();
    g.strokeStyle = '#7a4527'; g.lineWidth = 3; g.beginPath(); g.moveTo(wx, 304); g.lineTo(wx, 396); g.moveTo(wx - 18, 350); g.lineTo(wx + 18, 350); g.stroke();
    g.fillStyle = 'rgba(90,40,50,.45)'; circ(g, wx - 6, 378, 7); g.fill(); rr(g, wx - 14, 384, 16, 14, 4); g.fill();
    rr(g, wx - 28, 400, 56, 8, 2); fs(g, '#7a4527', 2); rr(g, wx - 24, 408, 48, 14, 3); fs(g, '#8a5a35', 2); cometFlowers(g, wx, 408, 44, 4, wx);
  }
  // roof, gables, chimneys, clock tower
  g.beginPath(); g.moveTo(sx - 30, wallTop + 4); g.lineTo(sx + 60, wallTop - 70); g.lineTo(sx + sw - 60, wallTop - 70); g.lineTo(sx + sw + 30, wallTop + 4); g.closePath(); fs(g, '#b0405a', 3);
  g.save(); g.clip(); for (let r = 0; r < 8; r++) for (let x = sx - 40 + (r % 2) * 14; x < sx + sw + 40; x += 28) { g.fillStyle = shade('#b0405a', (hash(x + r * 13) - 0.5) * 0.18); g.beginPath(); g.arc(x + 14, wallTop - 70 + r * 10 + 10, 14, 0, Math.PI); g.fill(); g.strokeStyle = 'rgba(60,10,30,.4)'; g.lineWidth = 1; g.stroke(); } g.restore();
  g.beginPath(); g.moveTo(sx - 30, wallTop + 4); g.lineTo(sx + 60, wallTop - 70); g.lineTo(sx + sw - 60, wallTop - 70); g.lineTo(sx + sw + 30, wallTop + 4); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
  for (const cx of [sx + 90, sx + sw - 90]) { rr(g, cx - 12, wallTop - 110, 24, 50, 2); fs(g, '#8a5a4a', 2.5); rr(g, cx - 16, wallTop - 116, 32, 10, 2); fs(g, '#6a3a2a', 2); }
  const tx = sx + sw / 2;
  rr(g, tx - 44, wallTop - 170, 88, 120, 4); fs(g, '#e6cca8', 3);
  g.beginPath(); g.moveTo(tx - 54, wallTop - 168); g.lineTo(tx, wallTop - 230); g.lineTo(tx + 54, wallTop - 168); g.closePath(); fs(g, '#7a5ac8', 3);
  rr(g, tx - 2, wallTop - 262, 4, 34, 1); fs(g, '#d9ae55', 1.5); g.fillStyle = '#ffd25a'; star(g, tx, wallTop - 266, 9, 4); g.fill(); g.lineWidth = 1.5; g.strokeStyle = INK; g.stroke();
  circ(g, tx, wallTop - 116, 30); fs(g, '#d9ae55', 3); circ(g, tx, wallTop - 116, 24); fs(g, '#fff8ea', 2);
  g.strokeStyle = INK; g.lineWidth = 1.5; for (let i = 0; i < 12; i++) { const a = i * TAU / 12; g.beginPath(); g.moveTo(tx + Math.cos(a) * 18, wallTop - 116 + Math.sin(a) * 18); g.lineTo(tx + Math.cos(a) * 22, wallTop - 116 + Math.sin(a) * 22); g.stroke(); }
  g.lineWidth = 3; g.beginPath(); g.moveTo(tx, wallTop - 116); g.lineTo(tx + 12, wallTop - 108); g.moveTo(tx, wallTop - 116); g.lineTo(tx - 2, wallTop - 134); g.stroke();
  // sign board + door
  rr(g, tx - 110, wallTop + 14, 220, 34, 6); fs(g, '#fff3d6', 2.5); g.font = '800 20px Sniglet, Nunito, sans-serif'; g.fillStyle = '#7a2a4e'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('LANTERNFALL', tx, wallTop + 32);
  g.beginPath(); g.moveTo(230, gy); g.lineTo(230, 384); g.arc(260, 384, 30, Math.PI, 0); g.lineTo(290, gy); g.closePath(); fs(g, '#7a4527', 3); cometGrain(g, 232, 360, 56, 98, 'rgba(30,10,0,.25)', 6, 230);
  g.strokeStyle = '#5a3018'; g.lineWidth = 2; g.beginPath(); g.moveTo(260, 356); g.lineTo(260, gy); g.stroke(); circ(g, 252, 420, 3.5); fs(g, '#ffd25a', 1.5); circ(g, 268, 420, 3.5); fs(g, '#ffd25a', 1.5);
  cometFan(g, 260, 384, 26, 8, 'rgba(255,220,150,.5)', Math.PI, TAU);
  for (const lx of [214, 306]) { g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(lx, 350); g.lineTo(lx + (lx < 260 ? -10 : 10), 350); g.stroke(); rr(g, lx + (lx < 260 ? -18 : 2), 350, 16, 22, 4); fs(g, '#ffe7a0', 2); }
  // the Comet Line, resting at the platform
  cometCarSide(g, 760, 300, 200, 450, { col: '#4a3a8a', label: 'SLEEPER', people: true, curtain: '#9b7bff' });
  cometCarSide(g, 1076, 320, 200, 450, { col: '#5a3a9a', label: 'LOUNGE', dome: true, people: true });
  cometCarSide(g, 1412, 300, 200, 450, { col: '#4a3a8a', label: 'DINING', people: true, curtain: '#e0a040' });
  cometCarSide(g, 1728, 130, 240, 450, { col: '#3a2f6a', wins: 0, label: 'TENDER' });
  g.fillStyle = '#2a2050'; g.beginPath(); g.moveTo(1732, 248); for (let x = 1732; x <= 1854; x += 12) g.lineTo(x, 238 - Math.sin((x - 1732) / 122 * Math.PI) * 16 - hash(x) * 5); g.lineTo(1854, 250); g.fill();
  cometLocoSide(g, 1874, 300, 210, 450, 0, { static: true });
  // iron platform canopy (behind garlands) over the train
  for (const x of [700, 1060, 1400, 1720, 2250]) { rr(g, x - 7, 108, 14, 352, 3); fs(g, '#3a2a52', 2.5); rr(g, x - 12, 440, 24, 20, 3); fs(g, '#3a2a52', 2); for (const k of [-1, 1]) { g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(x, 160); g.quadraticCurveTo(x + k * 8, 118, x + k * 50, 110); g.stroke(); g.strokeStyle = '#5a4a7a'; g.lineWidth = 2; g.stroke(); } }
  rr(g, 640, 94, 1660, 14, 3); fs(g, '#3a2a52', 2.5); g.fillStyle = '#d9ae55'; g.fillRect(644, 99, 1652, 2);
  g.beginPath(); g.moveTo(640, 108); for (let x = 640; x < 2300; x += 20) { g.lineTo(x, 116); g.quadraticCurveTo(x + 10, 125, x + 20, 116); } g.lineTo(2300, 108); g.closePath(); fs(g, '#ffd8a8', 2);
  // garlands of paper lanterns
  for (const [x1, x2] of [[0, 760], [760, 2300]]) { g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(x1, 120); g.quadraticCurveTo((x1 + x2) / 2, 200, x2, 120); g.stroke(); for (let x = x1 + 40; x < x2; x += 70) { const t = (x - x1) / (x2 - x1), y = 120 + 4 * t * (1 - t) * 80 * 0.98; cometGlow(g, x, y + 16, 34, '255,200,120', 0.6); cometPaperLantern(g, x, y, ['#ff8a5b', '#ffd25a', '#ff8fb8', '#9b7bff'][Math.floor(x / 70) % 4]); } }
  // benches, flower cart, lantern stall
  for (const bx of [560, 1560]) { for (const k of [0, 1]) { const lx = bx + 6 + k * 88; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(lx, 460); g.quadraticCurveTo(lx + 4, 430, lx, 414); g.quadraticCurveTo(lx - 6, 396, lx + 4, 376); g.stroke(); g.strokeStyle = '#3a3460'; g.lineWidth = 3; g.stroke(); } for (let i = 0; i < 3; i++) { rr(g, bx, 406 + i * 6, 104, 5, 2); fs(g, '#a0623d', 1.5); rr(g, bx + 2, 372 + i * 8, 100, 6, 2); fs(g, '#b5764c', 1.5); } }
  rr(g, 2200, 330, 96, 130, 4); fs(g, '#7a4527', 2.5); g.beginPath(); g.moveTo(2190, 330); for (let x = 2190; x < 2306; x += 16) g.quadraticCurveTo(x + 8, 346, x + 16, 330); g.lineTo(2306, 300); g.lineTo(2190, 300); g.closePath(); fs(g, '#ff8a5b', 2);
  g.fillStyle = 'rgba(255,255,255,.35)'; for (let x = 2190; x < 2306; x += 32) g.fillRect(x, 300, 16, 30);
  for (let i = 0; i < 4; i++) cometPaperLantern(g, 2212 + i * 24, 336, ['#ffd25a', '#ff8fb8', '#9b7bff', '#ff8a5b'][i]);
  rr(g, 2196, 390, 104, 10, 3); fs(g, '#5a3018', 1.5);
  cometGasLamp(g, 600, 460, 150); cometGasLamp(g, 1300, 460, 150); cometGasLamp(g, 2000, 460, 150);
  sign(g, 640, 460, 'City of a Thousand Lights', '#ffd8a8');
}
cometScene({
  id: 'comet_lanternfall', name: 'Lanternfall Station', w: 2300, h: 540, ground: 'stone', music: 'comet_end', sky: 'lantern', parked: true,
  grounds: [[0, 2300, 460]],
  skyMid(c, hz, scr, cx) { const off = cmod(cx * 0.16, 1600); for (let x = -off; x < W; x += 1600) c.drawImage(cometLanternCitySprite(), x, hz - 230, 1600, 320); },
  skyFront(c) { cometSkyLanterns(c, this); },
  back(c) {
    cometCache(c, 'lf', -40, -60, 2380, 524, (g) => cometLanternfallArt(g));
    // the train's heart, headlamp and steam
    const [hx, hy] = cometLocoHeartPos(1874, 300, 210); cometHeart(c, hx, hy, 13, T);
    cometGlow(c, 2188, 376, 100, '255,240,180', 0.5);
    cometSteam(c, 2082, 168, 6, 110, -70, 22, 0.7, 0.45);
    for (const lx of [600, 1300, 2000]) cometGasLampGlow(c, lx, 460, 150);
        // fireflies drifting about
    for (let i = 0; i < 9; i++) { const x = cmod(hash(i * 3.1) * 2300 + Math.sin(T * 0.5 + i) * 60, 2300), y = 200 + hash(i * 5.3) * 240 + Math.sin(T * 0.8 + i * 2) * 30; if (x < cam.x || x > cam.x + W) continue; const a = 0.5 + 0.5 * Math.sin(T * 3 + i); cometGlow(c, x, y, 10, '255,230,140', a * 0.8); c.fillStyle = `rgba(255,250,200,${a})`; c.fillRect(x - 1, y - 1, 2.5, 2.5); }
  },
  mid(c) { cometCache(c, 'lf-floor', -40, 456, 2380, 90, (g) => cometPaving(g, -40, 2340, 460)); },
  fore(c) { cometFog(c, 0.5, 4); },
  actors: [
    { name: 'The Kitefish', x: 120, y: 452, w: 190, h: 170, hint: 'Fly the Kitefish', draw(c, t) { drawKitefish(c, t, 0.7); }, talk() { say([[null, 'Captain Wren must have sent the Kitefish to meet you. It bobs happily.'], { choices: [['Fly somewhere else', [() => openMap(true)]], ['Stay a while', []]] }]); } },
    { name: 'Conductor Bellweather', x: 1180, y: 460, look: COMET_LOOK.conductor, voice: 0.85, talk() {
      if (F('comet_done')) { say([['Conductor Bellweather', rnd(['The next Comet Line leaves at nine sharp tomorrow. Probably. Maybe. Whenever we’re ready!', 'Honorary Sky Detective {name}! It has a ring to it.', 'I’ve stopped checking my watch. I check it a normal amount now. Twice a minute.'])]]); return; }
      say([
        ['Conductor Bellweather', 'Deputy {name}! You did it! The Heart is home, the thief is caught, and the Comet Line has arrived at Lanternfall!', { mood: 'happy' }],
        ['Conductor Bellweather', 'Only forty-seven minutes late. *sniff* And do you know what? I don’t mind one bit.'],
        ['Conductor Bellweather', 'Some things matter more than being on time. Like friends. And brave deputies. And not falling off viaducts.'],
        ['Conductor Bellweather', '...I can’t believe I just said that. Quick, somebody check my temperature.'],
        ['Conductor Bellweather', 'By the power vested in me by the Comet Line, I name you an Honorary Sky Detective! This is for you.'],
        () => { setF('comet_done'); awardStamp('comet'); },
      ]);
    } },
    { name: 'Duchess Marigold', x: 640, y: 460, look: COMET_LOOK.duchess, voice: 0.9, talk() { say([['Duchess Marigold', 'Sir Reginald and I are going to open a little hat shop here. Paste jewels only. Honest prices. Ghastly, isn’t it? I love it.', { mood: 'happy' }]]); } },
    { name: 'Captain Rook', x: 780, y: 460, look: COMET_LOOK.rook, voice: 0.75, talk() { say([['Captain Rook', 'I stood on a ROOF, deputy. A moving roof! I think I’ll enter the balloon race again next year. Low altitude division.', { mood: 'happy' }]]); } },
    { name: 'Silas Gloam', x: 920, y: 460, look: COMET_LOOK.gloam, voice: 0.7, talk() { say([['Silas Gloam', F('comet_page_done') ? 'I’m reading Bunny Bumblefoot to Pip. Don’t tell anyone. / ...It’s actually quite fun.' : 'A happy end? How strange, how bright. / I may write something cheerful tonight.']]); } },
    { name: 'Pip', x: 1000, y: 460, look: COMET_LOOK.pip, voice: 1.4, talk() { say([['Pip', 'Best. Train ride. EVER! I’m writing it all down. Chapter one: the deputy pushes a very heavy trunk.', { mood: 'happy' }]]); } },
    { name: 'The Amazing Vesper', x: 1340, y: 460, look: COMET_LOOK.vesper, voice: 1.15, talk() { say([['The Amazing Vesper', 'For my next trick, I shall make my fear of the dark DISAPPEAR. ...Mostly. I’ve bought a nightlight.', { mood: 'happy' }]]); } },
    { name: 'Professor Quibble', x: 1480, y: 460, look: COMET_LOOK.prof, voice: 1.05, talk() { say([['Professor Quibble', 'The Comet Line has agreed to let me study the Heart! With PERMISSION this time. And Mags watching. Very closely.', { mood: 'happy' }]]); } },
    { name: 'Chef Lumpkin', x: 1600, y: 460, look: COMET_LOOK.chef, voice: 0.9, talk() { say([['Chef Lumpkin', 'The train stopped so gently that my soufflé didn’t collapse! Forty-one tries! Have a bite. Careful, it’s mostly air.', { mood: 'happy' }]]); } },
    { name: 'Engineer Mags', x: 1720, y: 460, look: COMET_LOOK.mags, voice: 0.95, talk() { say([['Engineer Mags', 'Old girl’s purring like a kitten. Thanks, deputy. You’ve got a home in my cab any time you like.', { mood: 'happy' }]]); } },
    { name: 'Ozzie', x: 1830, y: 460, look: COMET_LOOK.ozzie, voice: 1.3, talk() { say([['Ozzie', 'I carried everyone’s luggage off the train and only dropped... *counts* ...all of it. Gravity and I are working on it.', { mood: 'happy' }]]); } },
    { name: 'Gus', x: 1930, y: 460, look: COMET_LOOK.gus, voice: 0.75, talk() { say([['Gus', 'I just sent a telegram to Fogmoor: “ALL SAFE. DEPUTY IS A HERO.” In code! The key was H. H for Hero!', { mood: 'happy' }]]); } },
    { name: 'Constable Brindle', x: 2080, y: 460, look: COMET_LOOK.constable, voice: 0.8, talk() { say([['Constable Brindle', 'Lanternfall Sky Constabulary. We’ll take it from here. Mr. Wickery has a lot of explaining to do.'], ['Mr. Wickery', 'Lanterns? Half price? ...Quarter price? Anyone?', { mood: 'sad' }]]); } },
    { name: 'Mr. Wickery', x: 2160, y: 460, look: COMET_LOOK.wick, voice: 0.95, mood: 'sad', talk() { say([['Mr. Wickery', 'You know, kid, you’d make a terrific salesman. You never give up! ...Please don’t take that as a compliment.', { mood: 'sad' }]]); } },
  ],
  pickups: [{ key: 'comet_lf1', coin: 5, x: 1300, y: 400 }, { key: 'comet_lf2', coin: 5, x: 1560, y: 400 }],
});

// ============================================================
// PUZZLE 1 — The Lost & Found locker (3-dial lock)
// ============================================================
function cometLockPuzzle() {
  return {
    title: 'The Lost & Found locker', w: 560, h: 360, solvedFlag: 'comet_lf_open', already: 'The locker is open. All that’s left inside: one roller skate, eleven odd socks and a jar of pickled clouds.',
    hint: 'Click the arrows to turn each dial. Ozzie wrote the clues on a luggage tag up on the high rack.',
    init: () => ({ d: [0, 0, 0], k: [0, 0, 0] }),
    draw(c, st, t) {
      c.fillStyle = vgrad(c, 0, 360, ['#5a8a6a', '#3a6a5a']); c.fillRect(0, 0, 560, 360);
      c.fillStyle = 'rgba(0,0,0,.18)'; for (let y = 24; y < 110; y += 14) rr(c, 40, y, 160, 7, 3), c.fill();
      for (let y = 24; y < 110; y += 14) { rr(c, 360, y, 160, 7, 3); c.fill(); }
      for (const [x, y] of [[20, 20], [540, 20], [20, 340], [540, 340]]) { circ(c, x, y, 6); fs(c, '#8ab89a', 2); }
      rr(c, 196, 20, 168, 40, 6); fs(c, '#fff8ea', 3); c.fillStyle = INK; c.font = '800 20px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('LOST & FOUND', 280, 41);
      // brass lock plate
      rr(c, 110, 110, 340, 210, 22); fs(c, '#e0b04e', 4); rr(c, 126, 126, 308, 178, 14); fs(c, '#c99a3a', 2);
      for (let i = 0; i < 3; i++) {
        const x = 156 + i * 94;
        st.k[i] += (0 - st.k[i]) * 0.25;
        c.save(); rr(c, x, 156, 64, 118, 10); c.clip();
        c.fillStyle = vgrad(c, 156, 274, ['#cfc7b2', '#fff8ea', '#cfc7b2']); c.fillRect(x, 156, 64, 118);
        c.font = '800 46px Sniglet, Nunito, sans-serif'; c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle';
        for (const o of [-1, 0, 1]) { c.globalAlpha = o ? 0.25 : 1; c.fillText(String(cmod(st.d[i] + o, 10)), x + 32, 215 + o * 50 + st.k[i] * 50); }
        c.globalAlpha = 1; c.restore();
        rr(c, x, 156, 64, 118, 10); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
        c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x + 2, 158, 60, 6);
        c.beginPath(); c.moveTo(x + 32, 128); c.lineTo(x + 50, 150); c.lineTo(x + 14, 150); c.closePath(); fs(c, '#fff6e0', 3);
        c.beginPath(); c.moveTo(x + 32, 302); c.lineTo(x + 50, 280); c.lineTo(x + 14, 280); c.closePath(); fs(c, '#fff6e0', 3);
      }
      c.fillStyle = 'rgba(255,255,255,.7)'; c.font = '700 13px Nunito, sans-serif'; c.textAlign = 'left'; c.fillText('Candles · Doors · Round windows', 24, 342);
    },
    click(x, y, st) {
      for (let i = 0; i < 3; i++) { const bx = 156 + i * 94; if (x > bx - 6 && x < bx + 70) { if (y > 118 && y < 156) { st.d[i] = cmod(st.d[i] + 1, 10); st.k[i] = 1; sfx('click'); } if (y > 274 && y < 312) { st.d[i] = cmod(st.d[i] - 1, 10); st.k[i] = -1; sfx('click'); } } }
    },
    key(code, st) { void code; void st; },
    check: (st) => st.d.join('') === '534',
    onSolve() {
      say([[null, 'CLICK! The locker door swings open. Inside: one roller skate, eleven odd socks, a jar labelled PICKLED CLOUDS...'], [null, '...and a cardboard decoder wheel with “PIP Q.” written on it in big crayon letters.'], () => give('comet_wheel'), ['Pip', 'My Junior Conductor Decoder Wheel! You did it! Borrow it as long as you need, deputy!', { mood: 'happy' }], ['Pip', 'Every coded message has a key. The wheel won’t work without the right key!']]);
    },
  };
}

// ============================================================
// PUZZLE 2 — The decoder wheel (cipher)
// ============================================================
function cometWrap(s, n) { const out = []; let cur = ''; for (const w of s.split(' ')) { if ((cur + ' ' + w).trim().length > n) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); } if (cur) out.push(cur); return out; }
function cometCipherPuzzle() {
  const AL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const coded = cometEncode(COMET_MSG);
  return {
    title: 'Pip’s decoder wheel', w: 700, h: 430, solveDelay: 2200,
    hint: F('comet_key_known') ? 'Turn the inner wheel until the ★ points at today’s key letter: H. Click the arrows or the wheel.' : 'Turn the inner wheel until the ★ points at today’s key letter. (Gus in the caboose knows the key of the day.)',
    init: () => ({ r: 0, a: 0 }),
    draw(c, st, t) {
      c.fillStyle = vgrad(c, 0, 430, ['#2a2050', '#1a1438']); c.fillRect(0, 0, 700, 430);
      const cx = 200, cy = 205;
      st.a += (st.r - st.a) * 0.25;
      // outer ring (fixed)
      circ(c, cx, cy, 160); fs(c, '#ffe7a0', 4); circ(c, cx, cy, 118); fs(c, null, 2.5);
      c.font = '800 19px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (let j = 0; j < 26; j++) { const an = j * TAU / 26 - Math.PI / 2; c.fillStyle = j === st.r % 26 && st.r % 26 === COMET_KEY ? '#b0405a' : INK; c.fillText(AL[j], cx + Math.cos(an) * 139, cy + Math.sin(an) * 139); }
      // inner ring (rotates)
      circ(c, cx, cy, 116); fs(c, '#9b7bff', 3); circ(c, cx, cy, 74); fs(c, '#7a5ac8', 2.5);
      c.font = '800 16px Nunito, sans-serif'; c.fillStyle = '#fff';
      for (let i = 0; i < 26; i++) { const an = (i + st.a) * TAU / 26 - Math.PI / 2; c.save(); c.translate(cx + Math.cos(an) * 96, cy + Math.sin(an) * 96); c.rotate(an + Math.PI / 2); c.fillText(AL[i], 0, 0); c.restore(); }
      // the star marker on the inner ring (above inner A)
      { const an = st.a * TAU / 26 - Math.PI / 2; c.save(); c.translate(cx + Math.cos(an) * 60, cy + Math.sin(an) * 60); c.rotate(an + Math.PI / 2); star(c, 0, 0, 13, 5.5); fs(c, '#ffd25a', 2.5); c.restore(); }
      circ(c, cx, cy, 42); fs(c, '#d9ae55', 3); circ(c, cx, cy, 8); fs(c, '#8a6a2a', 2);
      c.fillStyle = INK; c.font = '800 10px Nunito, sans-serif'; c.fillText('JUNIOR', cx, cy - 18); c.fillText('CONDUCTOR', cx, cy + 20);
      // arrows
      pzButton(c, 40, 376, 140, 40, '◀ Turn', false); pzButton(c, 220, 376, 140, 40, 'Turn ▶', false);
      c.fillStyle = '#fff3d6'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('★ points to: ' + AL[cmod(st.r, 26)], 200, 26);
      // telegram
      c.save(); c.translate(392, 30); c.rotate(0.01);
      rr(c, 0, 0, 290, 230, 6); fs(c, '#ffe7a0', 3); c.fillStyle = '#b0405a'; c.fillRect(10, 10, 270, 22);
      c.fillStyle = '#fff'; c.font = '800 12px Nunito, sans-serif'; c.textAlign = 'left'; c.fillText('COMET LINE TELEGRAPH · 9:15', 18, 22);
      c.fillStyle = INK; c.font = '700 13px monospace';
      cometWrap(coded, 28).forEach((l, i) => c.fillText(l, 16, 52 + i * 19));
      c.restore();
      // live decoding
      const dec = cometDecode(coded, cmod(st.r, 26)), good = cmod(st.r, 26) === COMET_KEY;
      rr(c, 392, 270, 290, 146, 8); fs(c, good ? '#dfffe8' : '#fff8ea', 3);
      c.fillStyle = good ? '#2f7a4a' : '#7a6a8a'; c.font = '800 11px Nunito, sans-serif'; c.textAlign = 'left'; c.fillText(good ? 'DECODED!' : 'READING ACROSS THE WHEEL...', 404, 288);
      c.fillStyle = INK; c.font = '700 13px monospace';
      cometWrap(dec, 28).forEach((l, i) => c.fillText(l, 404, 308 + i * 18));
    },
    click(x, y, st) {
      if (inRect(x, y, 40, 376, 140, 40)) { st.r = st.r - 1; sfx('click'); }
      else if (inRect(x, y, 220, 376, 140, 40)) { st.r = st.r + 1; sfx('click'); }
      else if (Math.hypot(x - 200, y - 205) < 160) { st.r += x < 200 ? -1 : 1; sfx('click'); }
    },
    key(code, st) { if (code === 'ArrowLeft') { st.r--; sfx('click'); } if (code === 'ArrowRight') { st.r++; sfx('click'); } },
    check: (st) => cmod(st.r, 26) === COMET_KEY,
    onSolve() {
      take('comet_telegram'); give('comet_decoded');
      say([
        [null, 'The letters snap into place:'],
        [null, '“TO MOTHLIGHT WORKS, LANTERNFALL. WILL TAKE THE BIG SPARK IN THE TUNNEL. WILL HIDE IT IN GRANNYS LANTERN. LANTERN SALES WILL SOAR. — MOTH”'],
        ['me', 'Mothlight... that’s the name stamped on Mr. Wickery’s lanterns!', { mood: 'wow' }],
        ['me', '“WILL take.” This was sent at 9:15, and the tunnel wasn’t until 9:40. Somebody planned the whole thing!'],
        ['me', 'And “Granny’s lantern”... the one on his stand that’s NOT FOR SALE. The warm one! That’s the motive: no Heart, no lights, and everyone buys his lanterns.'],
        ['me', 'I should give Pip his wheel back when I’m done.'],
      ]);
    },
  };
}

// ============================================================
// PUZZLE 3 — Reconnect the engine's power coupling
// ============================================================
const COMET_BASE = { I: 5, L: 3, T: 7 };
function cometRot(m, r) { for (let i = 0; i < cmod(r, 4); i++) m = ((m << 1) | (m >> 3)) & 15; return m; }
function cometPowered(g) {
  const lit = new Set(); let done = false;
  const mask = (r, q) => cometRot(COMET_BASE[g[r][q].t], g[r][q].r);
  if (!(mask(1, 0) & 8)) return { lit, done };
  const qu = [[1, 0]]; lit.add('1,0');
  const D = [[1, -1, 0], [2, 0, 1], [4, 1, 0], [8, 0, -1]];
  while (qu.length) {
    const [r, q] = qu.shift(), m = mask(r, q);
    for (const [d, dr, dq] of D) {
      if (!(m & d)) continue;
      const nr = r + dr, nq = q + dq;
      if (nq > 4 && r === 0 && d === 2) { done = true; continue; }
      if (nr < 0 || nr > 2 || nq < 0 || nq > 4) continue;
      if (lit.has(nr + ',' + nq)) continue;
      if (mask(nr, nq) & cometRot(d, 2)) { lit.add(nr + ',' + nq); qu.push([nr, nq]); }
    }
  }
  return { lit, done };
}
function cometCouplingPuzzle() {
  return {
    title: 'The engine’s power coupling', w: 660, h: 420, solvedFlag: 'comet_restarted', already: 'Every conduit glows purple. The Comet Line is running!', solveDelay: 1400,
    hint: 'Click a tile to turn it. Make one glowing path from the Comet Heart (left) to the DRIVE gear (top right).',
    init: () => {
      const L = [['L', 2], ['I', 0], ['L', 0], ['T', 0], ['L', 3]], M = [['L', 0], ['L', 2], ['I', 1], ['I', 0], ['I', 1]], B = [['T', 1], ['I', 0], ['L', 2], ['I', 0], ['L', 1]];
      return { g: [L, M, B].map((row) => row.map(([t, r]) => ({ t, r, a: r }))) };
    },
    draw(c, st, t) {
      c.fillStyle = vgrad(c, 0, 420, ['#2a2a4a', '#1a1a30']); c.fillRect(0, 0, 660, 420);
      const ox = 130, oy = 70, S = 92;
      const { lit, done } = cometPowered(st.g);
      // the Heart (source) and the drive gear (target)
      cometHeart(c, 58, oy + S * 1.5, 26, t);
      c.lineWidth = 16; c.strokeStyle = INK; c.beginPath(); c.moveTo(84, oy + S * 1.5); c.lineTo(ox, oy + S * 1.5); c.stroke(); c.lineWidth = 10; c.strokeStyle = '#c9b8ff'; c.stroke();
      gearShape(c, 612, oy + S * 0.5, 30, 10, done ? t * 4 : 0, done ? '#ffd25a' : '#8a7a5a');
      c.lineWidth = 16; c.strokeStyle = INK; c.beginPath(); c.moveTo(ox + S * 5, oy + S * 0.5); c.lineTo(580, oy + S * 0.5); c.stroke(); c.lineWidth = 10; c.strokeStyle = done ? '#c9b8ff' : '#4a4a6a'; c.stroke();
      c.fillStyle = '#ffd25a'; c.font = '800 13px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('HEART', 58, oy + S * 1.5 + 58); c.fillText('DRIVE', 612, oy + S * 0.5 + 54);
      for (let r = 0; r < 3; r++) for (let q = 0; q < 5; q++) {
        const tl = st.g[r][q], x = ox + q * S, y = oy + r * S, on = lit.has(r + ',' + q);
        tl.a += (tl.r - tl.a) * 0.3;
        rr(c, x + 3, y + 3, S - 6, S - 6, 10); fs(c, '#c9963a', 3);
        for (const [px, py] of [[10, 10], [S - 10, 10], [10, S - 10], [S - 10, S - 10]]) { circ(c, x + px, y + py, 3); c.fillStyle = '#8a6a2a'; c.fill(); }
        c.save(); c.translate(x + S / 2, y + S / 2); c.rotate(tl.a * Math.PI / 2);
        const m = COMET_BASE[tl.t];
        for (const [d, dx, dy] of [[1, 0, -1], [2, 1, 0], [4, 0, 1], [8, -1, 0]]) if (m & d) {
          c.lineCap = 'butt'; c.lineWidth = 22; c.strokeStyle = INK; c.beginPath(); c.moveTo(0, 0); c.lineTo(dx * S / 2, dy * S / 2); c.stroke();
          c.lineWidth = 14; c.strokeStyle = on ? '#c9b8ff' : '#4a4a6a'; c.stroke();
          if (on) { const k = (t * 1.5) % 1; c.fillStyle = '#fff'; circ(c, dx * S / 2 * k, dy * S / 2 * k, 3); c.fill(); }
        }
        c.lineCap = 'round'; circ(c, 0, 0, 14); fs(c, on ? '#ffffff' : '#6a6a8a', 3);
        c.restore();
      }
      if (done) { c.fillStyle = 'rgba(201,184,255,.18)'; c.fillRect(0, 0, 660, 420); }
    },
    click(x, y, st) {
      const ox = 130, oy = 70, S = 92;
      const q = Math.floor((x - ox) / S), r = Math.floor((y - oy) / S);
      if (q >= 0 && q < 5 && r >= 0 && r < 3) { st.g[r][q].r++; sfx('click'); }
    },
    check: (st) => cometPowered(st.g).done,
    onSolve() { cometRestart(); },
  };
}
function cometRestart() {
  cutscene([
    { say: [[null, 'The last conduit clicks into place. Purple light races from the Heart through every pipe!']] },
    { do: () => { sfx('magic'); flash('#c9b8ff', 0.8); shake(8, 1); } },
    { say: [['Engineer Mags', 'POWER! Now... BRAKES!', { mood: 'wow' }]] },
    { do: () => { sfx('steam'); sfx('lever'); shake(16, 1.6); cometTrain.override = 0.3; } },
    { say: [[null, 'SCREEEEEECH! Sparks spray from the wheels as the train thunders onto the Cloudbank Viaduct...']] },
    { do: () => { flash('#e6d8ff', 1); sfx('zap'); sfx('magic'); shake(10, 1.2); } },
    { wait: 0.8 },
    { say: [
      [null, 'FWOOOOM! The Comet Heart hums a low C. Somewhere below, a station bell answers. For one blinding second, the whole viaduct glows violet.'],
      ['Engineer Mags', 'A bell! There’s somebody down there!', { mood: 'wow' }],
      ['Engineer Mags', '...Huh. And the gauges just dipped. Like something took a great big gulp.'],
      [null, 'The runaway train shudders, slows... and settles into a smooth, happy hum.'],
      ['Engineer Mags', 'Ha HA! She’s running again! Listen to her purr! Next stop: LANTERNFALL!', { mood: 'happy' }],
    ] },
    { do: () => { sfx('whistle'); cometTrain.override = null; } },
    { scene: 'comet_lanternfall', spawn: { x: 1000, y: 460 } },
  ]);
}

// ============================================================
// PUZZLE 4 — The accusation board
// ============================================================
const COMET_SUSP = ['duchess', 'prof', 'gloam', 'rook', 'vesper', 'wick'];
const COMET_EVID = ['comet_record', 'comet_rubbing', 'comet_glove', 'comet_decoded', 'comet_telegram', 'comet_starlog', 'comet_timetable', 'comet_chalknote', 'comet_pawn', 'comet_playbill', 'comet_ode'];
const COMET_SHORT = { comet_record: 'Snoring record', comet_rubbing: 'Bootprint rubbing', comet_glove: 'Glove scrap', comet_decoded: 'Decoded telegram', comet_telegram: 'Coded telegram', comet_starlog: 'Star log', comet_timetable: 'Timetable', comet_chalknote: 'Chalky note', comet_pawn: 'Pawn ticket', comet_playbill: 'Playbill', comet_ode: 'Gloomy poem' };
const COMET_PICK = { duchess: 'Me?! How DARE you, darling!', prof: 'Me? Impossible! Probably! Let me check my notes.', gloam: 'Accused? How deliciously gloomy.', rook: 'ME? Now see here, deputy!', vesper: 'Moi? Darling, I only steal the show!', wick: '*whistles innocently* Me? Ha ha. Ha. Ha?' };
const COMET_REBUT = {
  duchess: 'I spent the whole tunnel in a cucumber face mask! Ozzie put a cucumber in my ear. In the DARK. Ask him!',
  prof: 'I was in the dome timing the tunnel to the second! It’s all in my star log, deputy. Science doesn’t lie!',
  gloam: 'I sat and drank four cocoas, / as Chef can testify. / Your aim, alas, is crooked; / go give the next one a try.',
  rook: 'I was playing Go Fish with Chef, in the dark, gripping the table! He held my cards for me! Ask him!',
  vesper: 'I was hiding under the piano the WHOLE tunnel! The Professor heard me sniffling. Please don’t make me say it again.',
};
function cometRebutWick(slot, id) {
  const herring = { comet_timetable: 'A TIMETABLE? That proves the train has times! Arrest the clock!', comet_chalknote: 'Those are the Professor’s chalk scribbles, not mine! I can’t even spell “diameter.”', comet_pawn: 'A pawn ticket for a tiara? I don’t own a tiara. I’ve always wanted one, but no.', comet_playbill: 'A magic show playbill? I’m not the magician here, kid!', comet_ode: 'A gloomy poem? Very moving. Proves nothing!', comet_starlog: 'Somebody whistled in the dark? Half this train whistles! *whistles* See?' };
  if (herring[id]) return herring[id];
  if (slot === 0) return id === 'comet_decoded' || id === 'comet_telegram' ? 'A telegram? That says nothing about my lovely nap! I was SNORING, everyone heard me!' : 'That doesn’t break my alibi! I was asleep in compartment C, snoring. The Duchess heard every snore!';
  if (slot === 1) {
    if (id === 'comet_rubbing') return F('comet_print_matched') ? null : 'Bootprints? Whose boots? You can’t prove they’re MINE!';
    if (id === 'comet_glove') return F('comet_glove_matched') ? null : 'A glove scrap? From whose glove, eh? Could be anybody’s!';
    return 'That doesn’t put me anywhere near the engine! I was tucked up in bed!';
  }
  if (id === 'comet_telegram') return 'That’s gibberish! Utter gibberish! Can’t prove a thing with gibberish! *nervous whistle*';
  return 'And why would I want the Heart? I sell LANTERNS! I’ve got all the light I need!';
}
// The intercepted ticket is a timetable clue. The points steer one of four express vans.
// Tracing the rails and choosing the right van are independent. A wrong test only runs a model.
function cometDispatchPuzzle() {
  const vans = [[47, 2], [48, 1], [48, 2], [49, 1]];
  const sidings = ['Pirate ship', 'Coal chute', 'Our cab', 'Laundry'];
  const tracks = [
    [[202, 225], [265, 225], [363, 154], [438, 154]],
    [[202, 225], [265, 225], [363, 296], [438, 296]],
    ...sidings.map((_, i) => [[438, i < 2 ? 154 : 296], [546, 119 + 71 * i], [576, 119 + 71 * i]]),
  ];
  return {
    title: 'Return to sender', w: 720, h: 456, solveDelay: 1550,
    hint: 'Pick a mail van, then tap the brass points on the track. Send Wickery to our cab. Test runs are free.',
    init: () => ({ van: -1, fork: 0, spur: [0, 1], msg: 'Find Wickery’s van. His ticket has two holes.', ok: false, now: 0 }),
    draw(c, st, t) {
      st.now = t;
      const write = (s, x, y, size = 17, col = '#ffefcb', w = 676) => {
        c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.font = '800 ' + size + 'px Nunito, sans-serif'; c.fillText(s, x, y, w);
      };
      const stop = st.fork * 2 + st.spur[st.fork];
      c.fillStyle = vgrad(c, 0, 456, ['#15294a', '#433566', '#181c37']); c.fillRect(0, 0, 720, 456);
      for (let i = 0; i < 42; i++) { circ(c, hash(i) * 720, 84 + hash(i + 8) * 272, 1 + hash(i + 4)); c.fillStyle = '#fff2c866'; c.fill(); }
      // Torn receipt. The holes are drawn as well as described for smaller screens.
      rr(c, 12, 10, 696, 64, 9); fs(c, '#ffe8b8', 3);
      write('VIADUCT      9:50', 117, 32, 20, INK);
      write('Evening timetable', 117, 55, 15, '#7f4135');
      write('MOTH   /   Two minutes BEFORE the viaduct', 432, 32, 18, INK, 405);
      write('Ticket punches must match the van.', 432, 55, 16, '#7f4135');
      for (const x of [661, 685]) { circ(c, x, 42, 8); fs(c, '#293360', 2); }
      vans.forEach(([minute, holes], i) => {
        const y = 90 + i * 70;
        rr(c, 13, y, 160, 59, 9); fs(c, i === st.van ? '#ffe07a' : '#fcf4de', 3);
        rr(c, 23, y + 9, 47, 35, 5); fs(c, '#ad3945', 2);
        c.fillStyle = '#fff3cf'; c.fillRect(29, y + 17, 35, 20); c.beginPath(); c.moveTo(29, y + 17); c.lineTo(46, y + 29); c.lineTo(64, y + 17); c.strokeStyle = '#ad3945'; c.lineWidth = 2; c.stroke();
        for (const x of [33, 60]) { circ(c, x, y + 45, 6); fs(c, '#5b5d87', 2); }
        write('9:' + minute, 117, y + 21, 21, INK);
        for (let k = 0; k < holes; k++) { circ(c, 117 + (k - (holes - 1) / 2) * 22, y + 44, 6.5); fs(c, '#293360', 1.5); }
      });
      const rail = (points, on) => {
        c.beginPath(); points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
        c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = 15; c.stroke();
        c.strokeStyle = on ? '#ffe07a' : '#81759b'; c.lineWidth = 9; c.stroke();
        c.setLineDash([4, 8]); c.lineDashOffset = on ? -t * 25 : 0; c.strokeStyle = on ? '#ad5c35' : '#555178'; c.lineWidth = 6; c.stroke(); c.setLineDash([]);
      };
      if (st.van >= 0) rail([[174, 119 + st.van * 70], [202, 119 + st.van * 70], [202, 225], [235, 225]], true);
      tracks.forEach(p => rail(p, false)); rail(tracks[st.fork], true); rail(tracks[2 + stop], true);
      for (const [x, y, down] of [[265, 225, st.fork], [438, 154, st.spur[0]], [438, 296, st.spur[1]]]) {
        circ(c, x, y, 32); fs(c, '#bb7540', 3); circ(c, x, y, 26); fs(c, '#ffce66', 2);
        write(down ? '↘' : '↗', x, y, 31, INK);
      }
      sidings.forEach((s, i) => { const y = 119 + 71 * i; rr(c, 576, y - 26, 131, 52, 7); fs(c, stop === i ? '#ffe07a' : '#34294b', 3); write(s, 641, y, 18, stop === i ? INK : '#ffefcb', 120); });
      if (st.ok) {
        const path = [...tracks[1], ...tracks[4].slice(1)], p = Math.min(4.999, (t - st.start) * 4.6), i = Math.floor(p);
        const [x, y] = path[i].map((v, j) => v + (path[i + 1][j] - v) * (p - i));
        rr(c, x - 23, y - 18, 46, 34, 6); fs(c, '#ad3945', 2);
        star(c, x, y - 1, 12, 6); fs(c, '#ffe07a', 2);
      }
      rr(c, 12, 382, 696, 62, 10); fs(c, '#191c37', 2);
      write(st.msg, 272, 413, 17, '#fff3cf', 490);
      pzButton(c, 532, 387, 170, 52, st.ok ? 'INCOMING!' : 'Test route', true);
    },
    click(x, y, st) {
      const stop = st.fork * 2 + st.spur[st.fork];
      if (inRect(x, y, 532, 387, 170, 52)) {
        const van = vans[st.van];
        if (!van) st.msg = 'Pick a van on the left first.';
        else if (van[1] !== 2) st.msg = 'Only one hole. This van belongs to a different ticket.';
        else if (van[0] !== 50 - 2) st.msg = 'Check the time. How long before the viaduct is that?';
        else if (stop !== 2) st.msg = ['Straight to the pirates. Try the lower line.', 'Soot in the post! Follow the other branch.', '', 'Freshly ironed mail. Check that last set of points.'][stop];
        else { st.ok = true; st.start = st.now; st.msg = 'Special delivery for Engineer Mags!'; }
        if (!st.ok) { st.missed = true; sfx('wrong'); }
        return;
      }
      const i = vans.findIndex((_, k) => inRect(x, y, 13, 90 + k * 70, 160, 59));
      if (i >= 0) st.van = i;
      else if (Math.hypot(x - 265, y - 225) < 40) st.fork ^= 1;
      else if (Math.hypot(x - 438, y - 154) < 40) st.spur[0] ^= 1;
      else if (Math.hypot(x - 438, y - 296) < 40) st.spur[1] ^= 1;
      else return;
      sfx('lever'); st.msg = 'Follow the gold rail to its destination.';
    },
    check: st => st.ok,
    onSolve(st) {
      setF('comet_mailed'); setF('comet_caught'); setF('comet_claw_done'); give('comet_heart'); badge('comet_b_claw'); if (!st.missed) badge('comet_b_flawless');
      cometV3Ship({ on: false });
      cutscene([
        { say: [['Conductor Bellweather', 'Points set! Hold on to your hats. Especially you, Vesper.'], [null, 'The mail van slides into the cab bay. A hand in a single glove sticks a flag out of the window. It reads FRAGILE.']] },
        { scene: 'comet_cab', spawn: { x: 690, y: 460 } },
        { sfx: 'bong', shake: [9, 0.5] },
        { say: [['Engineer Mags', 'One lantern. One floating star. And one very cross man who owes me seventeen coins in postage.'], ['Mr. Wickery', '*from inside the van* I DEMAND TO BE RETURNED TO SENDER.'], ['Engineer Mags', 'You ARE the sender. Here, deputy. Put the Heart in the cradle before we hit the viaduct.']] },
      ]);
    },
  };
}

function cometAccusePuzzle() {
  return {
    title: 'The evidence board: who stole the Comet Heart?', w: 760, h: 470, solvedFlag: 'comet_accused_board', solveDelay: 2400,
    hint: 'Click a suspect. Then click each slot and pick the evidence that proves it. Then press ACCUSE! A wrong guess makes the whole lounge groan, so check your notebook first.',
    init: () => ({ culprit: null, slots: [null, null, null], active: 0, msg: null, ok: false, bump: 0, lock: 0 }),
    draw(c, st, t) {
      c.fillStyle = vgrad(c, 0, 470, ['#8a5a3a', '#6a4430']); c.fillRect(0, 0, 760, 470);
      c.fillStyle = 'rgba(0,0,0,.08)'; for (let i = 0; i < 40; i++) { circ(c, hash(i) * 760, hash(i + 3) * 470, 2); c.fill(); }
      c.font = '800 13px Nunito, sans-serif'; c.fillStyle = '#fff3d6'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('1. WHO DID IT?', 20, 16);
      // suspects
      COMET_SUSP.forEach((k, i) => {
        const x = 20 + i * 122, y = 26, sel = st.culprit === k;
        c.save(); c.translate(x + 55, y + 60); c.rotate((hash(i) - 0.5) * 0.06); c.translate(-55, -60);
        rr(c, 0, 0, 110, 124, 6); fs(c, sel ? '#ffe7a0' : '#fff8ea', sel ? 4 : 2.5);
        c.save(); rr(c, 6, 6, 98, 94, 4); c.clip(); c.fillStyle = sel ? '#ffd8a8' : '#cfe0f0'; c.fillRect(6, 6, 98, 94);
        c.translate(55, 160); c.scale(1.55, 1.55); drawAvatar(c, fullLook(COMET_LOOK[k]), { facing: 1, t, noShadow: true, mood: sel ? 'wow' : null }); c.restore();
        rr(c, 6, 6, 98, 94, 4); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
        c.fillStyle = INK; c.font = '800 11px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText(COMET_NAMES[k], 55, 112);
        c.fillStyle = '#e8524a'; circ(c, 55, 2, 5); c.fill();
        if (sel) { c.save(); c.translate(80, 26); c.rotate(-0.3); c.font = '800 13px Sniglet, Nunito, sans-serif'; c.lineWidth = 4; c.strokeStyle = '#fff'; c.strokeText('ACCUSED', 0, 0); c.fillStyle = '#b0405a'; c.fillText('ACCUSED', 0, 0); c.restore(); }
        c.restore();
      });
      // proof slots
      c.font = '800 13px Nunito, sans-serif'; c.fillStyle = '#fff3d6'; c.textAlign = 'left'; c.fillText('2. THE THREE PROOFS (click a slot, then a card)', 20, 170);
      ['BROKEN ALIBI', 'AT THE SCENE', 'MOTIVE'].forEach((lab, i) => {
        const x = 20 + i * 246, y = 182, act = st.active === i;
        rr(c, x, y, 230, 64, 8); fs(c, act ? '#fff3b8' : '#efe2c8', act ? 4 : 2.5);
        if (act) { c.setLineDash([6, 5]); rr(c, x - 5, y - 5, 240, 74, 10); c.lineWidth = 2.5; c.strokeStyle = '#ffd25a'; c.stroke(); c.setLineDash([]); }
        c.fillStyle = '#b0405a'; c.font = '800 11px Nunito, sans-serif'; c.textAlign = 'left'; c.fillText(lab, x + 10, y + 12);
        const id = st.slots[i];
        if (id) { c.save(); c.translate(x + 10, y + 20); c.scale(40 / 64, 40 / 64); ITEMS[id].icon(c, t); c.restore(); c.fillStyle = INK; c.font = '800 15px Nunito, sans-serif'; c.fillText(COMET_SHORT[id], x + 58, y + 40); }
        else { c.fillStyle = 'rgba(34,28,53,.45)'; c.font = 'italic 700 13px Nunito, sans-serif'; c.fillText('(empty)', x + 12, y + 40); }
      });
      // evidence cards
      const ev = COMET_EVID.filter((id) => has(id));
      c.font = '800 13px Nunito, sans-serif'; c.fillStyle = '#fff3d6'; c.textAlign = 'left'; c.fillText('YOUR EVIDENCE', 20, 262);
      ev.forEach((id, i) => {
        const x = 20 + (i % 6) * 122, y = 272 + Math.floor(i / 6) * 50, used = st.slots.includes(id);
        rr(c, x, y, 116, 44, 6); fs(c, used ? '#c9bda4' : '#fff8ea', 2.5);
        c.save(); c.translate(x + 4, y + 4); c.scale(36 / 64, 36 / 64); ITEMS[id].icon(c, t); c.restore();
        c.fillStyle = used ? 'rgba(34,28,53,.5)' : INK; c.font = '800 11px Nunito, sans-serif'; c.textAlign = 'left';
        const words = COMET_SHORT[id].split(' '); c.fillText(words[0], x + 44, y + 16); if (words[1]) c.fillText(words.slice(1).join(' '), x + 44, y + 30);
      });
      // message + accuse button
      const bump = st.bump > 0 ? Math.sin(t * 50) * st.bump * 6 : 0; st.bump = Math.max(0, st.bump - 0.03);
      rr(c, 20 + bump, 378, 560, 82, 10); fs(c, st.ok ? '#dfffe8' : '#fff', 3);
      if (st.msg) {
        c.fillStyle = '#b2402f'; c.font = '800 12px Nunito, sans-serif'; c.textAlign = 'left'; c.fillText(st.msg[0].toUpperCase(), 34 + bump, 392);
        c.fillStyle = INK; c.font = '700 14px Nunito, sans-serif'; wrapText(c, st.msg[1], 530).slice(0, 3).forEach((l, i) => c.fillText(l, 34 + bump, 412 + i * 17));
      } else { c.fillStyle = 'rgba(34,28,53,.55)'; c.font = 'italic 700 14px Nunito, sans-serif'; c.textAlign = 'left'; c.fillText('Everyone holds their breath...', 34, 418); }
      const locked = st.lock > performance.now();
      pzButton(c, 596, 386, 146, 66, locked ? 'Hmm...' : 'ACCUSE!', st.ok, locked ? '#c9bda4' : '#ffb3a8');
      if (locked) { c.fillStyle = '#fff3d6'; c.font = 'italic 700 12px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('The whole lounge groans.', 669, 464); }
    },
    click(x, y, st) {
      if (st.ok) return;
      for (let i = 0; i < 6; i++) if (inRect(x, y, 20 + i * 122, 26, 110, 124)) { st.culprit = COMET_SUSP[i]; st.msg = [COMET_NAMES[COMET_SUSP[i]], COMET_PICK[COMET_SUSP[i]]]; sfx('tick'); return; }
      for (let i = 0; i < 3; i++) if (inRect(x, y, 20 + i * 246, 182, 230, 64)) { if (st.slots[i] && st.active === i) st.slots[i] = null; st.active = i; sfx('tick'); return; }
      const ev = COMET_EVID.filter((id) => has(id));
      for (let i = 0; i < ev.length; i++) if (inRect(x, y, 20 + (i % 6) * 122, 272 + Math.floor(i / 6) * 50, 116, 44)) {
        const id = ev[i], prev = st.slots.indexOf(id); if (prev >= 0) st.slots[prev] = null;
        st.slots[st.active] = id; sfx('click');
        const nx = [0, 1, 2].find((k) => !st.slots[k]); if (nx != null) st.active = nx;
        return;
      }
      if (inRect(x, y, 596, 386, 146, 66)) { if (st.lock > performance.now()) { sfx('locked'); return; } cometJudge(st); }
    },
    check: (st) => st.ok,
    onSolve() { cometAccused(); },
  };
}
function cometJudge(st) {
  const fail = (who, text) => { st.msg = [who, text]; st.bump = 1; sfx('wrong'); };
  if (!st.culprit) return fail('Conductor Bellweather', 'First, click on the suspect you’re accusing, deputy!');
  if (st.slots.some((s) => !s)) return fail('Conductor Bellweather', 'A proper accusation needs all three proofs! Fill every slot: a broken alibi, something that puts them at the scene, and a motive.');
  const wrong = (who, text) => { fail(who, text); st.lock = performance.now() + 2500; };   // a real wrong accusation: everyone groans, and you wait a moment
  if (st.culprit !== 'wick') return wrong(COMET_NAMES[st.culprit], COMET_REBUT[st.culprit]);
  const okSlot = [(id) => id === 'comet_record', (id) => (id === 'comet_rubbing' && F('comet_print_matched')) || (id === 'comet_glove' && F('comet_glove_matched')), (id) => id === 'comet_decoded'];
  for (let i = 0; i < 3; i++) if (!okSlot[i](st.slots[i])) return wrong('Mr. Wickery', cometRebutWick(i, st.slots[i]) || 'Nice try, kid!');
  st.ok = true; sfx('solve');
  st.msg = ['Mr. Wickery', 'The snoring record... ' + (st.slots[1] === 'comet_glove' ? 'my torn glove' : 'my glittery boots') + '... my TELEGRAM?! ...Oh, lanterns.'];
}

// ============================================================
// Map art, landing card, stamp
// ============================================================
function cometMiniTrain(c, x, y, s, t, opts = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  cometCarSide(c, -330, 150, -110, 0, { col: '#4a3a8a', wins: 2 });
  cometCarSide(c, -170, 150, -110, 0, { col: '#5a3a9a', wins: 2, dome: true });
  cometLocoSide(c, -10, 200, -100, 0, t, opts);
  c.restore();
}
function cometRockIsle(c, x, y, w, h, top, seed = 0) {
  c.beginPath(); c.moveTo(x - w, y); for (let i = 0; i <= 8; i++) { const k = i / 8; c.lineTo(x - w + k * w * 2, y + Math.sin(k * Math.PI) * h * (0.6 + hash(seed + i) * 0.4) + (i % 2) * 3); } c.closePath(); fs(c, '#6a5a8e', 2.5);
  c.save(); c.clip(); c.strokeStyle = 'rgba(30,18,60,.35)'; c.lineWidth = 1.5; for (let yy = y + 6; yy < y + h; yy += 7) { c.beginPath(); c.moveTo(x - w, yy); c.lineTo(x + w, yy + 2); c.stroke(); } c.fillStyle = 'rgba(255,230,255,.18)'; c.beginPath(); c.moveTo(x + w * 0.2, y); c.lineTo(x + w, y); c.lineTo(x + w * 0.2, y + h); c.fill(); c.restore();
  c.strokeStyle = '#3e5a4a'; c.lineWidth = 1.5; for (let i = 0; i < 4; i++) { const rx = x - w * 0.6 + i * w * 0.4; c.beginPath(); c.moveTo(rx, y + 2); c.quadraticCurveTo(rx + 3, y + 10, rx - 1, y + 12 + hash(i + seed) * 10); c.stroke(); }
  c.beginPath(); c.moveTo(x - w - 3, y + 1); c.quadraticCurveTo(x, y - 9, x + w + 3, y + 1); c.quadraticCurveTo(x, y + 5, x - w - 3, y + 1); fs(c, top || '#7fbf8a', 2);
}
function cometMapArt(c, t) {
  c.fillStyle = 'rgba(240,230,255,.45)'; ell(c, 0, 4, 122, 24); c.fill();
  // a comet streaking over the islands
  const g = c.createLinearGradient(70, -70, -60, -96); g.addColorStop(0, 'rgba(220,240,255,.9)'); g.addColorStop(1, 'rgba(160,140,255,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(70, -72); c.quadraticCurveTo(0, -94, -70, -100); c.quadraticCurveTo(0, -84, 70, -66); c.fill(); circ(c, 70, -69, 3); c.fillStyle = '#fff'; c.fill();
  // floating rocks
  cometRockIsle(c, -58, -2, 52, 30, '#8fcf7a', 1); cometRockIsle(c, 60, 2, 44, 26, '#a7a3c4', 2); cometRockIsle(c, -2, 14, 20, 14, '#a7a3c4', 3);
  c.save(); c.translate(-106, -36 + Math.sin(t * 1.3) * 3); cometRockIsle(c, 0, 0, 12, 10, '#8fcf7a', 4); c.restore();
  c.save(); c.translate(104, -48 + Math.sin(t * 1.1 + 1) * 3); cometRockIsle(c, 0, 0, 10, 8, '#8fcf7a', 5); c.fillStyle = '#ffe0a0'; c.fillRect(-2, -8, 4, 4); c.restore();
  // station house with a lit window and a canopy
  rr(c, -88, -30, 38, 26, 2); fs(c, '#ffe7c0', 2); c.beginPath(); c.moveTo(-94, -28); c.lineTo(-69, -48); c.lineTo(-44, -28); c.closePath(); fs(c, '#9b7bff', 2);
  rr(c, -77, -22, 9, 18, 2); fs(c, '#ffd25a', 1.5); c.fillStyle = 'rgba(255,220,150,.35)'; circ(c, -72, -14, 10); c.fill();
  rr(c, -44, -18, 34, 4, 1); fs(c, '#3a2a52', 1.2); for (const px of [-42, -14]) { rr(c, px - 1, -14, 2, 12, 1); fs(c, '#3a2a52', 1); }
  // signal post with a red light
  rr(c, -40, -52, 4, 46, 1); fs(c, '#3a3350', 1.5); c.fillStyle = 'rgba(255,100,90,.4)'; circ(c, -38, -54, 8); c.fill(); circ(c, -38, -54, 4); fs(c, '#ff6a5a', 1.5);
  // viaduct + rails bridging the rocks
  c.fillStyle = '#5a4a7a'; c.beginPath(); c.moveTo(-10, -18); c.quadraticCurveTo(10, -21, 30, -19); c.lineTo(30, 6); c.quadraticCurveTo(20, -8, 10, 6); c.quadraticCurveTo(0, -8, -10, 6); c.closePath(); c.fill();
  c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(-110, -8); c.quadraticCurveTo(0, -30, 110, -10); c.stroke();
  c.strokeStyle = '#d9ae55'; c.lineWidth = 1.5; c.stroke();
  // the little train
  c.save(); c.translate(26, -24); c.rotate(-0.04); cometMiniTrain(c, 0, 0, 0.22, t); c.restore();
  cometSteam(c, 54, -50, 4, 34, -24, 5, 0.85, 0.5);
  // lanterns drifting up from Lanternfall
  for (let i = 0; i < 4; i++) { const k = (t * 0.15 + i / 4) % 1; c.globalAlpha = Math.sin(k * Math.PI); c.drawImage(cometLanternSprite(i), 72 + i * 9 - 6, -10 - k * 60 - 8, 12, 15); } c.globalAlpha = 1;
  // fog wisps
  c.fillStyle = 'rgba(255,250,255,.6)'; for (let i = 0; i < 3; i++) { ell(c, -70 + i * 70 + Math.sin(t * 0.5 + i) * 10, 18, 34, 7); c.fill(); }
}
function cometCardArt(c, t, w, h) {
  c.fillStyle = vgrad(c, 0, h, ['#0c0824', '#251a5a', '#5a3f8e', '#c47aa8', '#ffc0a0']); c.fillRect(0, 0, w, h);
  c.save(); c.translate(250, 40); c.rotate(-0.15); for (const [lw, a] of [[60, 0.06], [30, 0.07]]) { c.strokeStyle = `rgba(230,215,255,${a})`; c.lineWidth = lw; c.beginPath(); c.moveTo(-300, 10); c.bezierCurveTo(-100, -20, 100, 20, 300, -6); c.stroke(); } c.restore();
  for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,248,220,${0.35 + 0.65 * Math.abs(Math.sin(t * (0.8 + hash(i)) + i))})`; const sz = 0.8 + hash(i * 2) * 1.4; c.fillRect(hash(i) * w, hash(i + 5) * 100, sz, sz); }
  c.drawImage(cometMoonSprite(), 360, -40, 150, 150);
  c.drawImage(cometTailSprite(), 150 - 280 * 0.6, 34 - 80 * 0.6, 180, 66); cometGlow(c, 150, 34, 14, '210,240,255', 0.9); circ(c, 150, 34, 3); c.fillStyle = '#fff'; c.fill();
  for (let i = 0; i < 3; i++) { const x = 40 + i * 170 + Math.sin(t * 0.3 + i) * 6, y = 72 - (i % 2) * 12 + Math.sin(t * 0.6 + i) * 3; c.drawImage(cometIsletSprite(i, 'dusk', 0.45), x - 60, y - 36, 120, 96); }
  const off = cmod(t * 40, 1536);
  for (const [k, y, sc] of [['far', 142, 0.4], ['mid', 154, 0.48], ['near', 168, 0.56]]) { for (let x = -off * sc; x < w; x += 1536 * sc) c.drawImage(cometCloudStrip(k, 'dusk'), x, y - 130 * sc, 1536 * sc, 300 * sc); }
  // viaduct
  c.fillStyle = '#5a4a7a'; c.fillRect(0, 118, w, 8); for (let i = -1; i < 8; i++) { const ax = i * 80 - cmod(t * 60, 80); c.beginPath(); c.moveTo(ax, 180); c.lineTo(ax, 126); c.lineTo(ax + 80, 126); c.lineTo(ax + 80, 180); c.lineTo(ax + 74, 180); c.lineTo(ax + 74, 146); c.quadraticCurveTo(ax + 40, 122, ax + 6, 146); c.lineTo(ax + 6, 180); c.closePath(); c.fill(); c.strokeStyle = 'rgba(255,240,255,.15)'; c.lineWidth = 1; c.stroke(); }
  c.fillStyle = '#d9ae55'; c.fillRect(0, 115, w, 3); c.lineWidth = 2; c.strokeStyle = INK; c.beginPath(); c.moveTo(0, 118); c.lineTo(w, 118); c.stroke();
  cometMiniTrain(c, 330, 116, 0.42, t);
  cometSteam(c, 410, 66, 6, 60, -120, 10, 0.85, 0.6);
  c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1.5; for (let i = 0; i < 8; i++) { const y = 20 + hash(i * 3) * 100, x = cmod(-t * 300 + i * 97, w + 160) - 80; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 40 + hash(i) * 40, y); c.stroke(); }
  c.fillStyle = 'rgba(240,230,255,.35)'; for (let i = 0; i < 4; i++) { ell(c, cmod(i * 160 - t * 15, 640) - 70, 164, 90, 14); c.fill(); }
}
function cometStampArt(c, t) {
  c.save();
  // art-deco sunburst behind a round badge
  c.fillStyle = '#2a2050'; circ(c, 0, 0, 92); c.fill();
  for (let i = 0; i < 24; i++) { const a = i * TAU / 24 + t * 0.05; c.fillStyle = i % 2 ? 'rgba(255,210,90,.25)' : 'rgba(155,123,255,.25)'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 90, a, a + TAU / 24); c.closePath(); c.fill(); }
  circ(c, 0, 0, 92); c.lineWidth = 6; c.strokeStyle = '#d9ae55'; c.stroke(); circ(c, 0, 0, 84); c.lineWidth = 2; c.strokeStyle = '#ffd25a'; c.stroke();
  for (let i = 0; i < 32; i++) { const a = i * TAU / 32; circ(c, Math.cos(a) * 88, Math.sin(a) * 88, 1.6); c.fillStyle = '#fff3d6'; c.fill(); }
  const g = c.createLinearGradient(-70, -70, 30, 10); g.addColorStop(0, 'rgba(155,123,255,0)'); g.addColorStop(1, 'rgba(200,180,255,.9)');
  c.fillStyle = g; c.beginPath(); c.moveTo(-80, -64); c.quadraticCurveTo(-20, -40, 30, -10); c.quadraticCurveTo(-30, -20, -86, -46); c.fill();
  // front view of the locomotive
  rr(c, -46, -40, 92, 96, 30); fs(c, '#4a3a8a', 4);
  c.strokeStyle = '#ffd25a'; c.lineWidth = 4; for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 40, 20); c.lineTo(k * 24, 50); c.stroke(); }
  rr(c, -30, -66, 18, 30, 4); fs(c, '#221c35', 3); rr(c, -34, -70, 26, 8, 3); fs(c, '#d9ae55', 2);
  circ(c, 0, 0, 30); fs(c, '#221c35', 4); cometHeart(c, 0, 0, 16, t || 0);
  circ(c, 0, 0, 30); c.lineWidth = 7; c.strokeStyle = '#d9ae55'; c.stroke();
  cometGlow(c, 0, -50, 30, '255,240,180', 0.6); circ(c, 0, -50, 9); fs(c, '#fff6c8', 3);
  c.beginPath(); c.moveTo(-46, 50); c.lineTo(0, 76); c.lineTo(46, 50); c.closePath(); fs(c, '#d9ae55', 3); c.strokeStyle = '#8a6a2a'; c.lineWidth = 1.5; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 12, 52 + Math.abs(i) * 0); c.lineTo(i * 4, 72); c.stroke(); }
  for (const k of [-1, 1]) { circ(c, k * 34, 40, 6); fs(c, '#ffd25a', 2); }
  c.fillStyle = '#ffd25a'; star(c, 52, -58, 10, 4); c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
  // ribbon banner
  c.beginPath(); c.moveTo(-74, 72); c.lineTo(74, 72); c.lineTo(66, 86); c.lineTo(74, 100); c.lineTo(-74, 100); c.lineTo(-66, 86); c.closePath(); fs(c, '#9b7bff', 3);
  c.fillStyle = '#fff3d6'; c.font = '800 15px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('COMET LINE', 0, 87);
  c.restore();
}

// ============================================================
// Comics
// ============================================================
function cometPanelSky(c, w, h, kind = 'dusk', t = 0, moon = true) {
  c.drawImage(cometSkySprite(kind), 0, 0, w, h * 1.25);
  for (let i = 0; i < 26; i++) { c.fillStyle = `rgba(255,248,220,${0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))})`; const sz = 1 + hash(i * 2) * 1.2; c.fillRect(hash(i) * w, hash(i + 3) * h * 0.45, sz, sz); }
  if (moon) c.drawImage(cometMoonSprite(), w - 120, -50, 140, 140);
}
function cometPanelClouds(c, w, y, t, sp = 30) { const off = cmod(t * sp, 1536); for (const [k, dy, sc] of [['far', 0, 0.45], ['mid', 16, 0.55], ['near', 34, 0.65]]) for (let x = -off * sc; x < w; x += 1536 * sc) c.drawImage(cometCloudStrip(k, 'dusk'), x, y + dy - 130 * sc, 1536 * sc, 300 * sc); }
function cometComicIntro() {
  return [
    [
      { caption: 'Fog so thick you could spread it on toast. Somewhere below: Fogmoor Junction, a station on floating rocks.', draw(c, t, w, h) {
        cometPanelSky(c, w, h, 'fog', t);
        c.drawImage(cometFogTownSprite(), -200, 30, 800, 150);
        c.drawImage(cometIsletSprite(2, 'fog', 0.35), 160, 110, 160, 128); c.drawImage(cometIsletSprite(0, 'fog', 0.55), 10, 150, 110, 88);
        // the junction on its rock: canopy, lamps, a tiny waiting train
        cometRockIsle(c, 225, 178, 70, 50, '#7fbf8a', 7);
        rr(c, 184, 140, 40, 34, 3); fs(c, '#ffe7c0', 2); c.beginPath(); c.moveTo(178, 142); c.lineTo(204, 122); c.lineTo(230, 142); c.closePath(); fs(c, '#9b7bff', 2); c.fillStyle = '#ffd25a'; c.fillRect(198, 152, 9, 10);
        rr(c, 232, 152, 56, 18, 4); fs(c, '#4a3a8a', 1.5); rr(c, 228, 148, 64, 5, 2); fs(c, '#2f2550', 1.2); c.fillStyle = '#ffe2a0'; for (let i = 0; i < 4; i++) c.fillRect(236 + i * 13, 156, 8, 7);
        for (const lx of [176, 296]) { rr(c, lx - 1, 140, 2, 36, 1); fs(c, '#2f2550', 1); cometGlow(c, lx, 138, 16, '255,214,140', 0.8); }
        c.save(); c.translate(120, 120 + Math.sin(t * 1.5) * 6); drawKitefish(c, t, 0.42); c.restore();
        panelPlayer(c, 118, 112 + Math.sin(t * 1.5) * 6, 0.4, { facing: 1, mood: 'wow' });
        c.fillStyle = 'rgba(245,235,255,.75)'; for (let i = 0; i < 5; i++) { ell(c, cmod(i * 90 + t * 12, 400) - 50, 200 + (i % 2) * 18, 80, 16); c.fill(); }
        c.globalAlpha = 0.7; c.drawImage(cometFogSprite(), -60, 170, 420, 80); c.globalAlpha = 1;
      } },
      { caption: 'The Comet Line: the finest sky-train in the islands. Its engine runs on one glowing stone, the Comet Heart.', draw(c, t, w, h) {
        cometPanelSky(c, w, h, 'dusk', t);
        c.drawImage(cometTailSprite(), 20, 10, 150, 55);
        cometPanelClouds(c, w, 190, t, 50);
        c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 176); c.lineTo(w, 176); c.stroke(); c.fillStyle = '#d9ae55'; c.fillRect(0, 173, w, 3);
        cometMiniTrain(c, 150, 172, 0.5, t);
        cometSteam(c, 196, 114, 5, 50, -80, 9, 0.85, 0.6);
        c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 1.5; for (let i = 0; i < 6; i++) { const y = 120 + hash(i) * 60, x = cmod(-t * 200 + i * 70, w + 100) - 50; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 30, y); c.stroke(); }
        cometHeart(c, 250, 70, 18, t);
        c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(232, 82); c.quadraticCurveTo(200, 110, 168, 134); c.stroke(); c.setLineDash([]);
        panelSfx(c, 'HMMMM', 256, 30, 22, '#c9b8ff', 0.1);
      } },
      { caption: 'And it has never, EVER been late.', draw(c, t, w, h) {
        // inside the lounge: damask, wainscot, a window full of night
        c.fillStyle = '#5a2f6a'; c.fillRect(0, 0, w, h); c.fillStyle = '#663878'; for (let x = 0; x < w; x += 40) for (let y = 14 + ((x / 40) % 2) * 20; y < h; y += 40) cometDamask(c, x, y, 0.6);
        c.save(); rr(c, 170, 30, 110, 120, 14); c.clip(); cometPanelSky(c, w, h, 'dusk', t, false); c.drawImage(cometMoonSprite(), 200, 20, 90, 90); cometPanelClouds(c, w, 130, t, 15); c.restore();
        cometWindow(c, 170, 30, 110, 120, { trim: '#d9ae55', curtain: '#b0405a', winR: 14 });
        c.fillStyle = vgrad(c, 170, h, ['#5a2a30', '#3a1a20']); c.fillRect(0, 175, w, h); rr(c, -4, 170, w + 8, 8, 3); fs(c, '#d9ae55', 2);
        cometSconce(c, 40, 30);
        panelPerson(c, COMET_LOOK.conductor, 110, 250, 2.3, { facing: 1, mood: 'smug' });
        c.save(); c.translate(220, 150); c.rotate(Math.sin(t * 3) * 0.08); c.strokeStyle = '#d9ae55'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -34); c.quadraticCurveTo(-30, -60, -70, -40); c.stroke(); circ(c, 0, 0, 32); fs(c, '#d9ae55', 3); circ(c, 0, 0, 25); fs(c, '#fff8ea', 2.5);
        c.strokeStyle = INK; c.lineWidth = 1.2; for (let i = 0; i < 12; i++) { const a = i * TAU / 12; c.beginPath(); c.moveTo(Math.cos(a) * 19, Math.sin(a) * 19); c.lineTo(Math.cos(a) * 23, Math.sin(a) * 23); c.stroke(); }
        c.lineWidth = 2.5; c.strokeStyle = INK; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -18); c.moveTo(0, 0); const a = t * 2; c.lineTo(Math.sin(a) * 20, -Math.cos(a) * 20); c.stroke(); c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, -10, -10, 6, 3, -0.6); c.fill(); c.restore();
        panelBubble(c, 190, 74, 'Departure in nine minutes and thirty seconds!', 150, 96);
        panelSfx(c, 'TICK', 260, 214, 20, '#fff3d6', 0.2);
      } },
    ],
    [
      { wide: true, caption: 'Six passengers are aboard tonight. Every one of them has a secret.', draw(c, t, w, h) {
        cometPanelSky(c, w, h, 'dusk', t);
        cometPanelClouds(c, w, 216, t, 40);
        rr(c, 10, 40, w - 20, 170, 20); fs(c, '#5a3a9a', 3);
        c.save(); rr(c, 10, 40, w - 20, 170, 20); c.clip(); c.fillStyle = vgrad(c, 40, 210, ['rgba(255,240,255,.14)', 'rgba(255,240,255,0)', 'rgba(10,0,30,.3)']); c.fillRect(10, 40, w - 20, 170); c.fillStyle = 'rgba(30,10,60,.3)'; for (let x = 20; x < w; x += 12) { circ(c, x, 64, 1.2); c.fill(); circ(c, x, 186, 1.2); c.fill(); } c.restore();
        c.beginPath(); c.moveTo(4, 50); c.quadraticCurveTo(w / 2, 14, w - 4, 50); c.lineTo(w - 4, 58); c.lineTo(4, 58); c.closePath(); fs(c, '#2f2550', 3);
        c.fillStyle = '#ffd25a'; c.fillRect(12, 56, w - 24, 5); c.fillRect(12, 190, w - 24, 5);
        COMET_SUSP.forEach((k, i) => {
          const x = 24 + i * 100, y = 70;
          rr(c, x - 4, y - 4, 94, 120, 14); fs(c, '#c9a24a', 2);
          c.save(); rr(c, x, y, 86, 112, 12); c.fillStyle = '#ffe7a0'; c.fill(); c.clip();
          const g = c.createLinearGradient(0, y, 0, y + 112); g.addColorStop(0, 'rgba(255,250,220,.4)'); g.addColorStop(1, 'rgba(255,140,90,.45)'); c.fillStyle = g; c.fillRect(x, y, 86, 112);
          c.fillStyle = 'rgba(160,80,80,.18)'; for (let yy = y; yy < y + 112; yy += 14) c.fillRect(x, yy, 86, 7);
          panelPerson(c, COMET_LOOK[k], x + 43, y + 150, 1.35, { facing: i % 2 ? -1 : 1, mood: ['smug', 'wow', 'sad', 'wow', 'happy', 'happy'][i] });
          c.fillStyle = ['#b0405a', '#62c6c9', '#3a3350', '#4a7bd8', '#9b7bff', '#ffd25a'][i]; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 12, y); c.quadraticCurveTo(x + 6, y + 50, x + 13, y + 112); c.lineTo(x, y + 112); c.fill(); c.beginPath(); c.moveTo(x + 86, y); c.lineTo(x + 74, y); c.quadraticCurveTo(x + 80, y + 50, x + 73, y + 112); c.lineTo(x + 86, y + 112); c.fill();
          c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x + 16, y + 6, 3, 40);
          c.restore(); rr(c, x, y, 86, 112, 12); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
          c.font = '800 24px Sniglet, Nunito, sans-serif'; c.lineWidth = 4; c.strokeStyle = INK; c.fillStyle = '#fff3d6'; c.textAlign = 'center'; const bob = Math.sin(t * 3 + i) * 3; c.strokeText('?', x + 72, y + 22 + bob); c.fillText('?', x + 72, y + 22 + bob);
        });
        for (const bx of [70, w - 70]) cometBogie(c, bx, 212, 10, t * 4);
      } },
      { caption: 'And somewhere aboard, someone is whistling a jolly little tune...', draw(c, t, w, h) {
        c.fillStyle = '#0c0818'; c.fillRect(0, 0, w, h);
        // the brass heart chamber in the dark
        c.fillStyle = '#3a2a1a'; rr(c, -40, 20, 230, 200, 30); c.fill(); c.strokeStyle = 'rgba(217,174,85,.35)'; c.lineWidth = 3; c.stroke();
        cometFan(c, 80, 120, 90, 20, 'rgba(217,174,85,.18)', 0, TAU);
        circ(c, 80, 120, 52); c.fillStyle = '#16122a'; c.fill(); c.lineWidth = 7; c.strokeStyle = '#8a6a2a'; c.stroke();
        cometGlow(c, 80, 120, 140, '170,150,255', 0.5);
        cometHeart(c, 80, 120, 24, t);
        for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + Math.PI / 4 + 0.5; c.save(); c.translate(80 + Math.cos(a) * 52, 120 + Math.sin(a) * 52); c.rotate(a); rr(c, -6, -12, 22, 10, 4); fs(c, '#b08a3a', 2); c.restore(); }
        // a heat-proof gloved hand reaching in
        c.save(); c.translate(250 - Math.sin(t * 1.2) * 14, 140); c.rotate(-0.15);
        rr(c, 20, -22, 120, 44, 12); fs(c, '#3a3350', 3); c.strokeStyle = 'rgba(200,190,255,.3)'; c.lineWidth = 2; c.beginPath(); c.moveTo(26, -18); c.lineTo(130, -18); c.stroke();
        rr(c, -30, -26, 60, 52, 16); fs(c, '#4a4a5a', 3); c.strokeStyle = '#6a6a7a'; c.lineWidth = 1.5; for (let y = -16; y < 20; y += 8) { c.beginPath(); c.moveTo(-24, y); c.lineTo(24, y); c.stroke(); }
        for (let i = 0; i < 4; i++) { rr(c, -62, -24 + i * 13, 40, 12, 6); fs(c, '#4a4a5a', 2.5); }
        c.fillStyle = 'rgba(200,180,255,.35)'; ell(c, -40, -10, 18, 20); c.fill();
        c.restore();
        cometMothLogo(c, 220, 50, 1.4, 'rgba(201,184,255,.45)');
        c.fillStyle = '#fff3d6'; c.font = '800 22px Nunito, sans-serif'; for (let i = 0; i < 3; i++) { const k = (t * 0.4 + i / 3) % 1; c.globalAlpha = 1 - k; c.fillText(i % 2 ? '♫' : '♪', 200 + k * 60 + i * 10, 200 - k * 120); } c.globalAlpha = 1;
      } },
    ],
  ];
}
function cometComicOutro() {
  return [[
    { caption: 'The Comet Line glides into Lanternfall, forty-seven minutes late. For once, nobody minds.', draw(c, t, w, h) {
      cometPanelSky(c, w, h, 'lantern', t);
      c.drawImage(cometLanternCitySprite(), -260, 10, 900, 180);
      for (let i = 0; i < 16; i++) { const x = hash(i) * w, y = cmod(hash(i + 2) * h - t * 14 * (0.5 + hash(i)), h), sc = 0.35 + hash(i * 3) * 0.4; c.drawImage(cometLanternSprite(i), x - 32 * sc, y - 40 * sc, 64 * sc, 80 * sc); }
      c.fillStyle = '#a7a3c4'; c.fillRect(0, 196, w, 34); for (let x = 0; x < w; x += 34) { c.fillStyle = shade('#a7a3c4', (hash(x) - 0.5) * 0.15); c.fillRect(x + 1, 200, 32, 14); } c.fillStyle = '#e0c060'; for (let x = 0; x < w; x += 14) c.fillRect(x, 202, 8, 2);
      c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 196); c.lineTo(w, 196); c.stroke();
      for (const lx of [40, 270]) { cometGasLamp(c, lx, 196, 90); cometGasLampGlow(c, lx, 196, 90); }
      cometMiniTrain(c, 170, 190, 0.48, t);
      cometSteam(c, 222, 130, 4, 40, -40, 9, 0.8, 0.4);
    } },
    { caption: F('comet_night') ? 'The first night train to Buttonhook carries a constable and a reluctant postman.' : 'Buttonhook is back on the map. Mr. Wickery has 470 invitations to address.', draw(c, t, w, h) {
      c.fillStyle = '#efd9b8'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) for (let x = ((y / 16) % 2) * 18 - 18; x < w; x += 36) { c.fillStyle = shade('#efd9b8', (hash(x * 0.3 + y) - 0.5) * 0.1); c.fillRect(x + 1, y + 1, 34, 14); }
      c.fillStyle = vgrad(c, 0, h, ['rgba(255,190,120,.1)', 'rgba(120,60,60,.25)']); c.fillRect(0, 0, w, h);
      c.beginPath(); c.moveTo(150, 190); c.lineTo(150, 100); c.arc(190, 100, 40, Math.PI, 0); c.lineTo(230, 190); c.closePath(); fs(c, '#7a4527', 3); c.beginPath(); c.moveTo(158, 190); c.lineTo(158, 102); c.arc(190, 102, 32, Math.PI, 0); c.lineTo(222, 190); c.closePath(); c.fillStyle = vgrad(c, 70, 190, ['#fff2c0', '#ffc070']); c.fill(); cometGlow(c, 190, 130, 70, '255,200,120', 0.4);
      c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 26); c.quadraticCurveTo(w / 2, 52, w, 26); c.stroke();
      for (let i = 0; i < 5; i++) { const x = 30 + i * 62, y = 26 + 4 * (x / w) * (1 - x / w) * 26; cometGlow(c, x, y + 14, 26, '255,200,120', 0.6); cometPaperLantern(c, x, y, ['#ff8a5b', '#ffd25a', '#ff8fb8', '#9b7bff', '#ff8a5b'][i]); }
      c.fillStyle = '#8a7a9a'; c.fillRect(0, 200, w, 30); c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(0, 200); c.lineTo(w, 200); c.stroke();
      panelPerson(c, COMET_LOOK.constable, 90, 226, 1.9, { facing: 1 });
      panelPerson(c, COMET_LOOK.wick, 200, 226, 1.9, { facing: -1, mood: 'sad' });
      cometLantern(c, 248, 190, 1.2, false);
      panelBubble(c, 210, 52, 'Lanterns? Half price? ...Quarter price?', 200, 80);
    } },
    { caption: 'And everyone gives three cheers for Honorary Sky Detective {name}!', draw(c, t, w, h) {
      c.fillStyle = vgrad(c, 0, h, ['#4a2a7a', '#9b6aba', '#ffcfa6']); c.fillRect(0, 0, w, h);
      c.save(); c.translate(w / 2, h + 20); for (let i = 0; i < 16; i++) { c.rotate(TAU / 32); c.fillStyle = i % 2 ? 'rgba(255,230,160,.18)' : 'rgba(255,255,255,.08)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-30, -320); c.lineTo(30, -320); c.fill(); } c.restore();
      for (let i = 0; i < 10; i++) { const x = hash(i * 3) * w, y = cmod(hash(i + 7) * 120 - t * 10 * (0.5 + hash(i)), 140); c.drawImage(cometLanternSprite(i), x - 12, y - 15, 24, 30); }
      for (let i = 0; i < 30; i++) { c.save(); c.translate(hash(i) * w, cmod(hash(i + 1) * h + t * 60, h)); c.rotate(t * 3 + i); c.fillStyle = ['#ff8a5b', '#ffd25a', '#62c6c9', '#9b7bff', '#7dd87a'][i % 5]; c.fillRect(-4, -2, 8, 4); c.restore(); }
      c.fillStyle = '#7a6a9a'; c.fillRect(0, 214, w, 16);
      panelPerson(c, COMET_LOOK.duchess, 50, 228, 1.3, { facing: 1, mood: 'happy' });
      c.save(); c.translate(50, 104); c.scale(0.6, 0.6); cometDrawFerret(c, t, false); c.restore();
      panelPerson(c, COMET_LOOK.rook, 250, 228, 1.3, { facing: -1, mood: 'happy' });
      panelPerson(c, COMET_LOOK.pip, 205, 228, 1.2, { facing: -1, mood: 'happy' });
      panelPlayer(c, 140, 226 - Math.abs(Math.sin(t * 4)) * 12, 1.6, { facing: 1, mood: 'happy' });
      panelSfx(c, 'HOORAY!', 150, 36, 32);
    } },
  ]];
}

// ============================================================
// 3D SETS — every Comet Line scene is a lit three.js diorama (see src/ART3D.md).
// The 2D painters above stay as the fallback for machines without WebGL.
// Coordinates: game px, y down, z depth (z = 0 is the play plane).
// ============================================================
ISLANDS.comet.env3d = {
  sky: ['#090620', '#17124a', '#2f2472', '#5c4596', '#a774b0', '#f1b2a6'], ground: '#3a2a50',
  fog: ['#6a4a8a', 2600, 16000], sun: ['#ffd2b0', 1.1, [-0.35, 0.8, 0.55]], hemi: ['#b49cff', '#4a2a36', 0.8],
  env: 0.32, exposure: 1.0, bloom: [0.62, 0.55, 0.82],
  grade: { sat: 1.12, con: 1.06, vig: 0.42, warm: [1.06, 0.99, 0.94], cool: [0.92, 0.94, 1.08] },
};
const COMETC3 = { brass: '#d9ae55', brassDk: '#9a7434', gold: '#ffd25a', ink: '#221c35', wood: '#7a4527', woodDk: '#4a2414', woodLt: '#a0623d', cream: '#fff3d6', linen: '#fff8ea', iron: '#2f2a52' };
const C3S = { cur: null };
const C3_SKY = {
  dusk: ['#090620', '#17124a', '#2f2472', '#5c4596', '#a774b0', '#f1b2a6'],
  fog: ['#0a0a22', '#1a1a4a', '#33336e', '#5a5a92', '#9a92bc', '#d8c8dc'],
  lantern: ['#0c0722', '#24134c', '#4a2670', '#8a4a8a', '#d9799a', '#ffc08a'],
};
function c3Begin(sc) {
  const fl = sc.grounds[0][2], camY = clamp(fl - H * 0.64, 0, Math.max(0, (sc.h || H) - H));
  if (R3.player && R3.player.root && R3.player.root.parent) R3.player.root.parent.remove(R3.player.root); // workaround: r3Build leaks the previous player avatar
  C3S.cur = { sc, lights: [], glass: [], glows: [], layers: [], cel: null, cy0: camY + H / 2, ticks: [], red: null };
  return C3S.cur;
}
function c3Brass(o) { return { col: COMETC3.brass, metal: 0.9, rough: 0.28, ...o }; }
// a repeating canvas texture
function c3Tex(key, w, h, draw) { const t = M3.canvasTex('c3|' + key, w, h, draw); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
function c3Mat(col, tex, o = {}) { return M3.std(col, { map: tex, rough: o.rough ?? 0.82, metal: o.metal ?? 0, glow: o.glow, emissive: o.emissive }); }
// rounded rect path in game coords (y down) onto a THREE.Path (y up)
function c3RR(p, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2); const X0 = x, X1 = x + w, Y0 = -y, Y1 = -(y + h);
  p.moveTo(X0 + r, Y0); p.lineTo(X1 - r, Y0); p.quadraticCurveTo(X1, Y0, X1, Y0 - r); p.lineTo(X1, Y1 + r); p.quadraticCurveTo(X1, Y1, X1 - r, Y1);
  p.lineTo(X0 + r, Y1); p.quadraticCurveTo(X0, Y1, X0, Y1 + r); p.lineTo(X0, Y0 - r); p.quadraticCurveTo(X0, Y0, X0 + r, Y0);
}
function c3HolePath(T3, hl) { const p = new T3.Path(); if (hl.circle) p.absarc(hl.cx, -hl.cy, hl.r, 0, Math.PI * 2, true); else c3RR(p, hl.x, hl.y, hl.w, hl.h, hl.r ?? 16); return p; }
// a flat slab (x1..x2, y1..y2) with window holes, extruded d deep at depth z
function c3Slab(K, o) {
  const T3 = K.T, s = new T3.Shape();
  if (o.outline) c3RR(s, o.x1, o.y1, o.x2 - o.x1, o.y2 - o.y1, o.outline); else { s.moveTo(o.x1, -o.y1); s.lineTo(o.x2, -o.y1); s.lineTo(o.x2, -o.y2); s.lineTo(o.x1, -o.y2); s.closePath(); }
  for (const hl of o.holes || []) s.holes.push(c3HolePath(T3, hl));
  const d = o.d || 16, g = new T3.ExtrudeGeometry(s, { depth: d, bevelEnabled: !!o.bevel, bevelSize: o.bevel || 0, bevelThickness: o.bevel || 0, bevelSegments: 2, curveSegments: o.seg || 10 });
  g.translate(0, 0, -d / 2);
  const tile = o.tile || 256, uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / tile, uv.getY(i) / tile);
  const m = new T3.Mesh(g, o.mat || M3.std(o.col || '#888', { rough: o.rough, metal: o.metal, glow: o.glow })); m.position.z = o.z || 0;
  m.castShadow = o.cast ?? false; m.receiveShadow = true; K.add(m, o); return m;
}
// a ring frame around a hole (rounded rect or circle)
function c3Frame(K, hl, o) {
  const T3 = K.T, s = new T3.Shape(), b = o.b || 10;
  if (hl.circle) { s.absarc(hl.cx, -hl.cy, hl.r + b, 0, Math.PI * 2, false); } else c3RR(s, hl.x - b, hl.y - b, hl.w + b * 2, hl.h + b * 2, (hl.r ?? 16) + b * 0.6);
  s.holes.push(c3HolePath(T3, hl));
  const d = o.d || 10, g = new T3.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: 2, bevelThickness: 2, bevelSegments: 2, curveSegments: 12 }); g.translate(0, 0, -d / 2);
  const m = new T3.Mesh(g, o.mat || M3.std(o.col || COMETC3.brass, { metal: o.metal ?? 0.85, rough: o.rough ?? 0.3 })); m.position.z = o.z || 0; m.castShadow = false; m.receiveShadow = true; K.add(m, o); return m;
}
// shape in the (z, gameY) plane extruded along x (for roofs, vaults, cross-sections)
function c3Prism(K, pts, x1, x2, o = {}) {
  const T3 = K.T, s = new T3.Shape(); pts.forEach(([z, y], i) => (i ? s.lineTo(-z, -y) : s.moveTo(-z, -y)));
  const len = x2 - x1, g = new T3.ExtrudeGeometry(s, { depth: len, bevelEnabled: false, curveSegments: 8 });
  g.translate(0, 0, -len / 2); g.rotateY(Math.PI / 2);
  if (o.tile) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / o.tile, uv.getY(i) / o.tile); }
  const m = new T3.Mesh(g, o.mat || M3.std(o.col || '#888', { rough: o.rough, metal: o.metal, glow: o.glow, tex: o.tex })); m.position.x = (x1 + x2) / 2; m.castShadow = o.cast ?? true; m.receiveShadow = true; K.add(m, o); return m;
}
// a plane lying on the floor / facing down from the ceiling with a repeating texture
function c3Plane(K, o) {
  const T3 = K.T, g = new T3.PlaneGeometry(o.w, o.d);
  const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (o.ru || 1), uv.getY(i) * (o.rv || 1));
  if (o.down) g.rotateX(Math.PI / 2); else if (o.up !== false && !o.face) g.rotateX(-Math.PI / 2);
  const m = new T3.Mesh(g, o.mat); m.position.set(o.x, -o.y, o.z || 0); m.receiveShadow = true; m.castShadow = false; K.add(m, o); return m;
}
// brass-edged plate with text (labels, signs). x, y = centre
function c3Plate(K, o) {
  const g = K.group({ x: o.x, y: o.y, z: o.z || 0, ry: o.ry, parent: o.parent });
  if (o.frame !== false) K.box({ parent: g, x: 0, y: o.h / 2 + 3, w: o.w + 6, h: o.h + 6, d: 4, col: o.frame || COMETC3.brass, metal: 0.85, rough: 0.3, r: 2, cast: false });
  K.picture({ parent: g, x: 0, y: 0, z: 2.6, w: o.w, h: o.h, res: o.res || 3, glow: o.glow, key: 'c3p|' + o.text + '|' + o.w + '|' + o.h + (o.bg || '') + (o.fg || '') + (o.size || ''), draw(c, w, h) {
    c.fillStyle = o.bg || COMETC3.ink; c.fillRect(0, 0, w, h);
    c.font = `800 ${o.size || h * 0.6}px ${o.font || 'Nunito, sans-serif'}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = o.fg || COMETC3.gold;
    const lines = String(o.text).split('\n'), lh = (o.size || h * 0.6) * 1.15; lines.forEach((ln, i) => c.fillText(ln, w / 2, h / 2 + 1 + (i - (lines.length - 1) / 2) * lh));
  } });
  return g;
}
// a picture plane from a 2D draw function in WORLD coords (reuses the old 2D art for detailed labels)
function c3Art(K, o) {
  return K.picture({ x: o.x + o.w / 2, y: o.y + o.h / 2, z: o.z || 0, w: o.w, h: o.h, res: o.res || 2, alpha: o.alpha !== false, glow: o.glow, key: 'c3a|' + o.key, parent: o.parent, rx: o.rx, ry: o.ry, rz: o.rz, draw(c) { c.translate(-o.x, -o.y); c.lineJoin = 'round'; c.lineCap = 'round'; o.draw(c); } });
}
function c3When(K, obj, cond) { K.when(obj, cond); return obj; }
// merged (static inside, but moved as a whole) group
function c3Merged(K, o, fn) { const g = K.group(o); K.into(g, fn); M3.bake(g); g.userData.dynamic = true; return g; }
function c3Light(K, o) {
  const L = K.light({ x: o.x, y: o.y, z: o.z ?? 40, col: o.col || '#ffcf8a', int: o.int ?? 1.5, dist: o.dist || 420, flicker: o.flicker });
  const st = C3S.cur; if (st && o.emerg !== false) st.lights.push({ L, col: o.col || '#ffcf8a', red: o.red || '#ff5a50' });
  return L;
}
function c3Glow(K, o) {
  const s = K.glow({ x: o.x, y: o.y, z: o.z || 0, r: o.r || 40, col: o.col || '#ffd9a0', opacity: o.opacity ?? 0.6, pulse: o.pulse, parent: o.parent });
  s.userData.base = o.col || '#ffd9a0'; if (C3S.cur && o.emerg !== false) C3S.cur.glows.push(s);
  return s;
}
// warm glass that turns red in an emergency (own material so it can change)
function c3GlassMat(col = '#ffe7b0', emi = '#ffc870', int = 2.2) {
  const st = C3S.cur, key = col + emi + int; if (st) { st.gm = st.gm || {}; if (st.gm[key]) return st.gm[key]; }
  const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(col), emissive: new THREE.Color(emi), emissiveIntensity: int, roughness: 0.25 });
  m.userData.base = emi; if (st) { st.glass.push(m); st.gm[key] = m; } return m;
}

// ---------- textures ----------
function c3WallTex(kind, wall) {
  return c3Tex('wall' + kind + wall, 256, 256, (c, s) => {
    c.fillStyle = wall; c.fillRect(0, 0, s, s);
    if (kind === 'damask') {
      c.fillStyle = shade(wall, 0.1); for (const [x, y] of [[0, 40], [128, 40], [64, 104], [192, 104], [0, 168], [128, 168], [64, 232], [192, 232], [256, 40], [256, 168]]) cometDamask(c, x, y, 1);
      c.fillStyle = shade(wall, -0.08); for (const [x, y] of [[64, 40], [192, 40], [0, 104], [128, 104], [64, 168], [192, 168], [0, 232], [128, 232]]) { circ(c, x, y, 3); c.fill(); }
    } else if (kind === 'stripe') {
      for (let x = 0; x < s; x += 64) { c.fillStyle = shade(wall, 0.07); c.fillRect(x, 0, 26, s); c.fillStyle = shade(wall, -0.12); c.fillRect(x + 30, 0, 2, s); c.fillStyle = 'rgba(255,226,150,.2)'; for (let y = 32; y < s; y += 64) cometDamask(c, x + 13, y + ((x / 64) % 2) * 32, 0.45); }
    } else if (kind === 'rivet') {
      c.strokeStyle = shade(wall, -0.3); c.lineWidth = 3; c.strokeRect(1.5, 1.5, s - 3, s / 2 - 3); c.strokeRect(1.5, s / 2 + 1.5, s - 3, s / 2 - 3);
      for (let i = 0; i < 2; i++) { const g = c.createLinearGradient(0, i * 128, 0, i * 128 + 128); g.addColorStop(0, 'rgba(255,255,255,.08)'); g.addColorStop(1, 'rgba(0,0,0,.12)'); c.fillStyle = g; c.fillRect(3, i * 128 + 3, s - 6, 122); }
      for (let x = 10; x < s; x += 22) for (const y of [8, 120, 136, 248]) { c.fillStyle = shade(wall, -0.35); circ(c, x, y, 3); c.fill(); c.fillStyle = shade(wall, 0.3); circ(c, x - 1, y - 1, 1.2); c.fill(); }
      for (let i = 0; i < 5; i++) { const x = M3.hsh(i * 3.3) * s, g = c.createLinearGradient(0, 20, 0, 120); g.addColorStop(0, 'rgba(160,80,40,.3)'); g.addColorStop(1, 'rgba(160,80,40,0)'); c.fillStyle = g; c.fillRect(x, 10 + (i % 2) * 128, 4, 90); }
    } else if (kind === 'plank') {
      for (let y = 0, i = 0; y < s; y += 32, i++) { c.fillStyle = shade(wall, (M3.hsh(i * 1.9) - 0.5) * 0.14); c.fillRect(0, y, s, 32); c.fillStyle = shade(wall, -0.3); c.fillRect(0, y, s, 2); c.fillStyle = shade(wall, 0.14); c.fillRect(0, y + 2, s, 1); const sx = M3.hsh(i * 4.4) * s; c.fillStyle = shade(wall, -0.3); c.fillRect(sx, y, 2, 32); c.fillStyle = '#2a1a14'; circ(c, (sx + 6) % s, y + 8, 1.5); c.fill(); circ(c, (sx + 6) % s, y + 24, 1.5); c.fill(); }
      cometGrain(c, 0, 0, s, s, 'rgba(30,15,10,.12)', 5, 3);
    } else if (kind === 'tile') {
      for (let x = 0; x < s; x += 32) for (let y = 0; y < s; y += 32) { c.fillStyle = ((x + y) / 32) % 2 ? '#62c6c9' : '#eae4d4'; c.fillRect(x + 1, y + 1, 30, 30); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(x + 3, y + 3, 12, 2); }
    }
  });
}
function c3RugTex(col, border) {
  return c3Tex('rug' + col + border, 256, 256, (c, s) => {
    c.fillStyle = shade(col, -0.05); c.fillRect(0, 0, s, s);
    c.fillStyle = border; c.fillRect(0, 14, s, 10); c.fillRect(0, s - 24, s, 10);
    c.fillStyle = shade(border, -0.3); c.fillRect(0, 26, s, 3); c.fillRect(0, s - 29, s, 3);
    c.fillStyle = shade(col, 0.14); for (let x = 0; x < s; x += 64) { c.beginPath(); c.moveTo(x + 32, 60); c.lineTo(x + 60, s / 2); c.lineTo(x + 32, s - 60); c.lineTo(x + 4, s / 2); c.closePath(); c.fill(); }
    c.fillStyle = hexA6(border, 0.85); for (let x = 0; x < s; x += 64) { c.beginPath(); c.moveTo(x + 32, 92); c.lineTo(x + 44, s / 2); c.lineTo(x + 32, s - 92); c.lineTo(x + 20, s / 2); c.closePath(); c.fill(); circ(c, x, s / 2, 5); c.fill(); }
    c.fillStyle = shade(col, -0.2); for (let x = 0; x < s; x += 16) { c.fillRect(x + 4, 40, 6, 6); c.fillRect(x + 4, s - 46, 6, 6); }
    c.fillStyle = 'rgba(255,240,220,.05)'; for (let i = 0; i < 400; i++) c.fillRect(M3.hsh(i * 1.3) * s, M3.hsh(i * 2.7) * s, 2, 1);
  });
}
function c3FloorTex(kind) {
  return c3Tex('floor' + kind, 256, 256, (c, s) => {
    if (kind === 'parquet') {
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = j * 64, y = i * 64, hz = (i + j) % 2; for (let k = 0; k < 4; k++) { c.fillStyle = shade('#6a3a22', (M3.hsh(i * 7 + j * 3 + k) - 0.5) * 0.22); if (hz) c.fillRect(x, y + k * 16, 64, 15); else c.fillRect(x + k * 16, y, 15, 64); } }
      c.fillStyle = 'rgba(255,220,180,.06)'; for (let i = 0; i < 300; i++) c.fillRect(M3.hsh(i) * s, M3.hsh(i * 3) * s, 6, 1);
    } else if (kind === 'plate') {
      c.fillStyle = '#3a3448'; c.fillRect(0, 0, s, s);
      for (let x = 0; x < s; x += 128) for (let y = 0; y < s; y += 128) { c.fillStyle = '#4a4260'; c.fillRect(x + 3, y + 3, 122, 122); c.fillStyle = 'rgba(255,255,255,.07)'; for (let k = 0; k < 7; k++) for (let m = 0; m < 7; m++) { c.save(); c.translate(x + 12 + k * 17, y + 12 + m * 17); c.rotate((k + m) % 2 ? 0.7 : -0.7); c.fillRect(-6, -1.5, 12, 3); c.restore(); } c.fillStyle = '#2a2438'; for (const [a, b] of [[8, 8], [118, 8], [8, 118], [118, 118]]) { circ(c, x + a, y + b, 3); c.fill(); } }
    } else if (kind === 'plank') {
      for (let y = 0, i = 0; y < s; y += 32, i++) { c.fillStyle = shade('#6a4030', (M3.hsh(i * 3.3) - 0.5) * 0.2); c.fillRect(0, y, s, 31); c.fillStyle = '#3a2018'; c.fillRect(0, y + 31, s, 1); const sx = M3.hsh(i * 5.1) * s; c.fillRect(sx, y, 2, 31); }
      cometGrain(c, 0, 0, s, s, 'rgba(30,10,0,.18)', 6, 9);
    } else if (kind === 'checker') {
      for (let x = 0; x < s; x += 32) for (let y = 0; y < s; y += 32) { c.fillStyle = ((x + y) / 32) % 2 ? '#5a5270' : '#d8d0bc'; c.fillRect(x, y, 32, 32); }
    }
  });
}
function c3FanTex(ceil, trim) {
  return c3Tex('fan' + ceil + trim, 256, 256, (c, s) => {
    c.fillStyle = shade(ceil, -0.08); c.fillRect(0, 0, s, s);
    rr(c, 10, 10, s - 20, s - 20, 14); c.fillStyle = shade(ceil, 0.06); c.fill(); c.lineWidth = 3; c.strokeStyle = hexA6(trim, 0.55); c.stroke();
    rr(c, 26, 26, s - 52, s - 52, 10); c.lineWidth = 1.5; c.strokeStyle = hexA6(trim, 0.35); c.stroke();
    cometFan(c, s / 2, s / 2, 90, 16, hexA6(trim, 0.4), 0, TAU); c.fillStyle = hexA6(trim, 0.6); star(c, s / 2, s / 2, 12, 5); c.fill();
  });
}

// ---------- the world outside: stars, moon, comet, floating islets, a sea of clouds rushing past ----------
const C3_CLOUD = {
  far: ['#7a66a6', '#9480bc', '#ad98cc'], mid: ['#a07cb4', '#bd9aca', '#d9b9da'], near: ['#bd8cbe', '#e4bad6', '#f8dcea'],
};
function c3Scale(z) { return R3.D / (R3.D - z); }
function c3HalfW(z) { return 480 * (R3.D - z) / R3.D; }
// a horizontally wrapping layer at depth z; build(off) is called for two copies (off = 0 and L)
function c3Layer(K, z, f, build, o = {}) {
  const st = C3S.cur, L = o.L || Math.ceil(c3HalfW(z) * 2 + 300);
  const g = c3Merged(K, { x: 0, y: 0, z: 0 }, () => { build(0, L); build(L, L); });
  st.layers.push({ g, z, L, f, drift: o.drift || 0 });
  return g;
}
function c3MoonTex() {
  return M3.canvasTex('c3moon', 256, 256, (g) => {
    const h = g.createRadialGradient(128, 128, 20, 128, 128, 128); h.addColorStop(0, 'rgba(255,240,215,.5)'); h.addColorStop(0.32, 'rgba(255,230,215,.16)'); h.addColorStop(1, 'rgba(255,230,215,0)'); g.fillStyle = h; g.fillRect(0, 0, 256, 256);
    const m = g.createRadialGradient(112, 108, 6, 128, 128, 62); m.addColorStop(0, '#fffdf0'); m.addColorStop(0.7, '#fbeacc'); m.addColorStop(1, '#e2c6a6'); g.fillStyle = m; circ(g, 128, 128, 60); g.fill();
    for (const [x, y, r] of [[110, 116, 12], [146, 146, 9], [152, 108, 6], [118, 152, 5], [96, 138, 4], [160, 128, 4], [134, 96, 3]]) { g.fillStyle = 'rgba(190,160,150,.38)'; circ(g, x, y, r); g.fill(); g.fillStyle = 'rgba(255,255,245,.35)'; circ(g, x + r * 0.25, y + r * 0.3, r * 0.68); g.fill(); }
    g.fillStyle = 'rgba(120,90,140,.14)'; g.beginPath(); g.arc(128, 128, 60, Math.PI * 0.55, Math.PI * 1.45); g.quadraticCurveTo(106, 128, 128 + Math.cos(Math.PI * 0.55) * 60, 128 + Math.sin(Math.PI * 0.55) * 60); g.fill();
  });
}
function c3TailTex() {
  return M3.canvasTex('c3tail', 512, 160, (g) => {
    const t1 = g.createLinearGradient(500, 120, 10, 20); t1.addColorStop(0, 'rgba(210,240,255,1)'); t1.addColorStop(0.5, 'rgba(170,170,255,.45)'); t1.addColorStop(1, 'rgba(150,140,255,0)');
    g.fillStyle = t1; g.beginPath(); g.moveTo(500, 112); g.quadraticCurveTo(280, 50, 6, 18); g.quadraticCurveTo(280, 90, 500, 128); g.fill();
    const t2 = g.createLinearGradient(500, 120, 80, 150); t2.addColorStop(0, 'rgba(255,220,240,.8)'); t2.addColorStop(1, 'rgba(255,170,220,0)');
    g.fillStyle = t2; g.beginPath(); g.moveTo(500, 116); g.quadraticCurveTo(300, 110, 60, 156); g.quadraticCurveTo(300, 86, 500, 126); g.fill();
    for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + M3.hsh(i) * 0.7})`; const t = M3.hsh(i * 3); g.fillRect(500 - t * 460, 120 - t * 90 + (M3.hsh(i * 7) - 0.5) * 30 * t, 2.5, 2.5); }
  });
}
function c3AddMesh(K, geo, mat, x, y, z, o = {}) { const m = new THREE.Mesh(geo, mat); m.position.set(x, -y, z); if (o.s) m.scale.setScalar(o.s); if (o.rz) m.rotation.z = o.rz; m.renderOrder = o.order || 0; K.add(m, o); return m; }
// stars + moon + comet + nebula: a group that rides with the camera (they're very far away)
function c3Heavens(K, o) {
  const st = C3S.cur, g = K.group({ x: 0, y: 0, z: 0, dynamic: true }); st.cel = g;
  K.into(g, () => {
    const zS = -8200, sS = c3Scale(zS);
    K.motes({ x1: -5200, x2: 5200, y1: -2800, y2: ((o.hz ?? 300) - 270) / sS, z1: zS, z2: zS + 200, n: 420, size: 34, col: '#fff6e6', kind: 'float', opacity: 1 });
    K.motes({ x1: -5200, x2: 5200, y1: -2800, y2: ((o.hz ?? 300) - 300) / sS, z1: zS, z2: zS + 200, n: 50, size: 70, col: '#cfe0ff', kind: 'float', opacity: 1 });
    // nebula haze
    for (let i = 0; i < 5; i++) { const sx = 100 + i * 190, sy = 70 + M3.hsh(i * 4) * 120, z = -7600; K.glow({ x: (sx - 480) / c3Scale(z), y: (sy - 270) / c3Scale(z), z, r: 900 / c3Scale(z) * 0.3, col: i % 2 ? '#ff78be' : '#785aff', opacity: 0.16 }); }
    if (o.moon !== false) {
      const [mx, my, mr] = o.moon || [790, 96, 1], zM = -7000, sM = c3Scale(zM), R = 128 * mr / sM;
      const m = c3AddMesh(K, new THREE.PlaneGeometry(R * 2, R * 2), new THREE.MeshBasicMaterial({ map: c3MoonTex(), transparent: true, fog: false, depthWrite: false }), (mx - 480) / sM, (my - 270) / sM, zM);
      m.material.toneMapped = false; m.material.color.setScalar(0.92);
      K.glow({ x: (mx - 480) / sM, y: (my - 270) / sM, z: zM + 20, r: R * 1.6, col: '#ffe6c8', opacity: 0.35 });
      if (o.wisps !== false) for (let i = 0; i < 3; i++) { const w = c3AddMesh(K, M3.geo('c3wisp', () => new THREE.PlaneGeometry(1, 1)), M3.basic('#ffeef8', { opacity: 0.16, map: glowTex() }), (mx - 480 - 120 + i * 80) / sM, (my - 270 - 20 + i * 30) / sM, zM + 60); w.scale.set(320 / sM, 14 / sM, 1); w.material.depthWrite = false; st.ticks.push((t) => { w.position.x = ((mx - 480 - 200 + ((t * (6 + i * 3) + i * 300) % 600))) / sM; }); }
    }
    if (o.comet !== false) {
      const [kx, ky] = o.comet || [250, 76], zK = -6800, sK = c3Scale(zK), sc = (o.cometS || 1) / sK;
      const tail = c3AddMesh(K, new THREE.PlaneGeometry(512 * 0.62 * sc, 160 * 0.62 * sc), new THREE.MeshBasicMaterial({ map: c3TailTex(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }), (kx - 480 - 150 * (o.cometS || 1)) / sK, (ky - 270 - 30 * (o.cometS || 1)) / sK, zK);
      tail.material.toneMapped = false;
      const head = c3AddMesh(K, M3.geo('sph16', () => new THREE.SphereGeometry(1, 16, 12)), M3.basic('#ffffff', { fog: false }), (kx - 480) / sK, (ky - 270) / sK, zK + 10, { s: 5 / sK });
      head.material.toneMapped = false;
      const h1 = K.glow({ x: (kx - 480) / sK, y: (ky - 270) / sK, z: zK + 20, r: 34 * sc, col: '#d2f0ff', opacity: 0.95 });
      K.glow({ x: (kx - 480) / sK, y: (ky - 270) / sK, z: zK + 30, r: 90 * sc, col: '#a090ff', opacity: 0.35 });
      st.ticks.push((t) => { tail.material.opacity = 0.85 + Math.sin(t * 2.3) * 0.1; h1.material.opacity = 0.8 + Math.sin(t * 5) * 0.15; });
    }
  });
  return g;
}
// one bank of puffs into an instance list: screen-unit shape scaled to depth
function c3Bank(list, x, y, z, s, k, cols, seed) {
  const n = 5 + Math.floor(M3.hsh(seed) * 3);
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), r = (24 + Math.sin(t * Math.PI) * 26 + M3.hsh(seed * 2 + i) * 12) * s * k;
    list.push([x + (t - 0.5) * 230 * s * k, y - Math.sin(t * Math.PI) * 40 * s * k * (0.7 + M3.hsh(seed + i) * 0.6), z + (M3.hsh(seed * 3 + i) - 0.5) * 60 * k, r, cols[1 + (i % 2)]]);
    list.push([x + (t - 0.5) * 230 * s * k - 4 * k, y + r * 0.35, z + 30 * k, r * 0.92, cols[0]]);
  }
}
function c3Instanced(K, list, mat, o = {}) {
  const T3 = THREE, geo = M3.geo('c3puff', () => new T3.IcosahedronGeometry(1, 2)), mesh = new T3.InstancedMesh(geo, mat, list.length);
  const m4 = new T3.Matrix4(), q = new T3.Quaternion(), col = new T3.Color();
  list.forEach(([x, y, z, r, c, sy], i) => { m4.compose(new T3.Vector3(x, -y, z), q, new T3.Vector3(r * (o.sx || 1.25), r * (sy || o.sy || 0.78), r * (o.sz || 0.9))); mesh.setMatrixAt(i, m4); mesh.setColorAt(i, col.set(c)); });
  mesh.castShadow = false; mesh.receiveShadow = false; mesh.frustumCulled = false; K.add(mesh); return mesh;
}
function c3CloudMat(kind) { return M3.std('#ffffff', { rough: 1, glow: 0.38, emissive: kind === 'fog' ? '#4a4a7a' : '#5a3a6a' }); }
// a floating islet with a cottage, in screen units (multiplied by k)
function c3Islet(K, x, y, z, k, v, o = {}) {
  const g = K.group({ x, y, z, s: k });
  K.into(g, () => {
    const wide = 90 + v * 12, tip = 110 + M3.hsh(v) * 40;
    K.cyl({ x: 0, y: tip, rt: wide, rb: 6, h: tip, seg: 7, col: '#5d4b84', flat: true, rough: 1, cast: false, ry: v });
    for (let i = 0; i < 4; i++) K.sphere({ x: (M3.hsh(v * 3 + i) - 0.5) * wide * 1.2, y: 18 + M3.hsh(i + v) * 30, z: (M3.hsh(i * 7 + v) - 0.5) * wide, r: 26 + M3.hsh(i * 2 + v) * 18, ico: 0, flat: true, col: '#6a5890', rough: 1, cast: false });
    K.sphere({ x: 0, y: 0, r: wide + 6, sy: 0.16, sz: 0.95, col: o.grass || '#5f9a76', ico: 2, rough: 1, cast: false });
    for (let i = 0; i < 3; i++) { const tx = -wide * 0.6 + i * wide * 0.55 + M3.hsh(v + i) * 20, th = 28 + M3.hsh(v * 3 + i) * 24; if (Math.abs(tx - (v % 2 ? 20 : -20)) < 36) continue; K.cyl({ x: tx, y: -4, r: 3, h: th * 0.5, col: '#5a3a2a', cast: false }); K.sphere({ x: tx, y: -th * 0.5 - th * 0.35, z: 0, r: th * 0.42, col: '#4f8a6a', ico: 1, flat: true, cast: false }); }
    const hx = v % 2 ? 20 : -20;
    for (let kk = 0; kk < (v === 3 ? 2 : 1); kk++) {
      const cx = hx + kk * 46, w = 34 - kk * 6, h = 30 - kk * 6;
      K.box({ x: cx, y: -6, w, h, d: w, col: '#c9b4a0', cast: false });
      K.roof({ x: cx, y: -6 - h, w, h: 18, d: w, col: o.roofCol || '#7a4a7a', over: 5, tex: 'plain', cast: false });
      K.box({ x: cx - w / 4, y: -10, w: 7, h: 8, d: 2, z: w / 2 + 0.5, col: '#ffe2a0', glow: 3, cast: false });
      K.box({ x: cx + w / 6, y: -10, w: 7, h: 8, d: 2, z: w / 2 + 0.5, col: '#ffd890', glow: 3, cast: false });
    }
  });
  return g;
}
// o: kind, hz (screen y of the horizon at the base camera), islets, beacons, streaks, near (bool), city
function c3World(K, o = {}) {
  const st = C3S.cur, kind = o.kind || 'dusk', cy0 = o.cy0 ?? st.cy0, hz = o.hz ?? 300;
  K.sky(C3_SKY[kind]);
  c3Heavens(K, { hz, moon: o.moon, comet: o.comet, cometS: o.cometS, wisps: o.wisps });
  const Y = (sy, z) => cy0 + (sy - 270) / c3Scale(z);
  const tint = kind === 'fog' ? -0.1 : kind === 'lantern' ? 0.05 : 0;
  const pal = (k) => C3_CLOUD[k].map((c) => (tint ? shade(c, tint) : c));
  const mat = c3CloudMat(kind);
  // far islets
  if (o.islets !== false) {
    const z1 = -4600, s1 = c3Scale(z1);
    c3Layer(K, z1, (o.isletF ?? 0.25), (off, L) => { for (let i = 0; i < 5; i++) c3Islet(K, off + (i + 0.3 + M3.hsh(i) * 0.4) * L / 5, Y(hz - 56 - (i % 3) * 26, z1), z1, (0.42 + (i % 2) * 0.16) / s1, i % 4, { roofCol: o.roofCol }); });
    const z2 = -2300, s2 = c3Scale(z2);
    c3Layer(K, z2, (o.isletF ?? 0.25) * 1.4, (off, L) => { for (let i = 0; i < 2; i++) c3Islet(K, off + (i + 0.5) * L / 2, Y(hz - 26 - (i % 2) * 40, z2), z2, 0.7 / s2, (i + 2) % 4, { roofCol: o.roofCol }); });
  }
  // three banks of clouds
  for (const [k, z, sy, sc, f, n] of [['far', -5400, hz + 8, 0.75, 0.55, 11], ['mid', -3000, hz + 52, 1.0, 1.0, 9], ['near', -1500, hz + 108, 1.4, 1.5, 7]]) {
    if (k === 'near' && o.near === false) continue;
    const s = c3Scale(z), P = pal(k);
    c3Layer(K, z, f * (o.cloudF ?? 1), (off, L) => {
      const list = [];
      for (let i = 0; i < n; i++) c3Bank(list, off + (i + M3.hsh(i + z) * 0.6) * L / n, Y(sy, z), z, sc, 1 / s, P, i * 7 + (z | 0));
      // little stray cloudlets above the bank
      for (let i = 0; i < 4; i++) list.push([off + M3.hsh(i * 5 + z) * L, Y(sy - 70 - M3.hsh(i * 9) * 50, z), z, 22 * sc / s, P[2], 0.5]);
      c3Instanced(K, list, mat);
      K.box({ x: off + L / 2, y: Y(sy + 260, z), w: L + 20, h: (260 + 14) / s, d: 300 / s * 0.3, z, col: P[1], rough: 1, cast: false, recv: false });
    }, { drift: (o.drift || 0) * f });
  }
  // sky buoys: brass lantern beacons on floating rocks that whoosh past the windows
  if (o.beacons !== false) {
    const zb = o.beaconZ ?? -760, sb = c3Scale(zb);
    c3Layer(K, zb, 1, (off, L) => { for (let i = 0; i < 2; i++) { const x = off + (i + 0.35) * L / 2, y = Y(hz + 40 + i * 30, zb); K.sphere({ x, y: y + 40, z: zb, r: 46, sy: 0.55, ico: 0, flat: true, col: '#5d4b84', cast: false }); K.cyl({ x, y: y + 20, z: zb, r: 4, h: 170, col: '#3a3350', metal: 0.5, cast: false }); K.box({ x, y: y - 150, w: 22, h: 30, d: 22, z: zb, col: '#ffe39a', glow: 3, cast: false }); K.cone({ x, y: y - 180, r: 18, h: 16, seg: 4, z: zb, col: '#3a3350', cast: false }); K.box({ x: x + 22, y: y - 110, w: 40, h: 22, d: 2, z: zb, col: i ? '#e8524a' : '#9b7bff', cast: false }); } });
  }
  // speed streaks (only while running)
  if (o.streaks !== false) {
    const n = 26, geo = new THREE.BoxGeometry(1, 1, 1), mat2 = M3.basic('#ffffff', { add: true, opacity: 0.55 }), mesh = new THREE.InstancedMesh(geo, mat2, n);
    mesh.frustumCulled = false; mesh.userData.dynamic = true; K.add(mesh);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3();
    st.ticks.push((t) => {
      const sp = cometTrain.spd, on = sp > 0.3 && !st.sc.parked; mesh.visible = on; if (!on) return;
      const cx = cam.x + 480, cy = cam.y + 270;
      for (let i = 0; i < n; i++) { const z = -420 - M3.hsh(i * 3.1) * 900, hw = c3HalfW(z) + 300, x = cx + hw - cmod(cometTrain.scroll * (1.6 + M3.hsh(i)) + i * 911, hw * 2), y = cy + (M3.hsh(i * 5.3) - 0.5) * 2 * 270 / c3Scale(z); m4.compose(v.set(x, -y, z), q, sc.set(160 + M3.hsh(i) * 220, 2.2, 2.2)); mesh.setMatrixAt(i, m4); }
      mesh.instanceMatrix.needsUpdate = true; mat2.opacity = Math.min(0.6, (sp - 0.3) * 0.6);
    });
  }
}
// per-frame logic shared by every Comet scene
function c3Tick(sc, t, dt) {
  const st = C3S.cur; if (!st || st.sc !== sc) return;
  const cx = cam.x + W / 2, cy = cam.y + H / 2;
  if (st.cel) st.cel.position.set(cx * 0.985, -cy, 0);
  if (R3.player && R3.player.root && !R3.player.root.parent) R3.scene.add(R3.player.root);
  const scr = sc.parked ? 0 : cometTrain.scroll;
  for (const L of st.layers) { const left = cx - c3HalfW(L.z) - 100; L.g.position.x = left - cmod(left + scr * L.f + t * L.drift, L.L); }
  for (const f of st.ticks) f(t, dt);
  // emergency lighting
  const red = sc.inside ? cometEmergency() : false;
  if (st.red !== red) {
    st.red = red;
    for (const l of st.lights) l.L.color.set(red ? l.red : l.col);
    for (const m of st.glass) m.emissive.set(red ? '#ff5a48' : m.userData.base);
    for (const s of st.glows) s.material.color.set(red ? '#ff6a5a' : s.userData.base);
  }
  // the gentle sway and clack of the carriage
  if (sc.inside) {
    const s = cometTrain.spd, b = s > 0.08 ? Math.sin(t * 12) * 1.2 * Math.min(1, s) + (cometTrain.clack > 0.62 ? 1.6 : 0) : Math.sin(t * 1.1) * 1.8 + Math.sin(t * 2.7) * 0.6;
    R3.camera.position.y -= b;
  }
}

// ---------- interior shell: a luxury carriage ----------
// a rod along x (y = centre)
function c3RodX(K, x1, x2, y, z, r, o = {}) { const m = K.cyl({ ...o, x: 0, y: 0, r, h: x2 - x1, seg: o.seg || 10 }); m.rotation.z = Math.PI / 2; m.position.set((x1 + x2) / 2, -y, z); return m; }
function c3RodZ(K, x, y, z1, z2, r, o = {}) { const m = K.cyl({ ...o, x: 0, y: 0, r, h: z2 - z1, seg: o.seg || 10 }); m.rotation.x = Math.PI / 2; m.position.set(x, -y, (z1 + z2) / 2); return m; }
function c3Sconce(K, x, y, z, light, o = {}) {
  K.box(c3Brass({ x, y: y + 26, w: 18, h: 40, d: 4, z, r: 2 }));
  K.sphere(c3Brass({ x, y: y + 6, z: z + 3, r: 5 }));
  c3RodZ(K, x, y + 10, z, z + 24, 2.4, c3Brass({}));
  K.lathe({ x, y: y + 12, z: z + 26, pts: [[0, 0], [5, 0], [11, -6], [14, -16], [12, -24], [0, -22]], mat: c3GlassMat(), seg: 16, cast: false });
  c3Glow(K, { x, y: y - 2, z: z + 30, r: 46, col: '#ffd9a0', opacity: 0.55 });
  if (light) c3Light(K, { x, y: y + 30, z: z + 90, int: o.int ?? 1.5, dist: o.dist || 480, col: o.col || '#ffcf8a', flicker: o.flicker });
}
function c3Drapes(K, hl, z, col, trim) {
  const top = hl.y - 16, bot = hl.y + hl.h + 18, tie = hl.y + hl.h * 0.62, W = Math.min(48, hl.w * 0.32);
  for (const side of [-1, 1]) {
    const ox = side < 0 ? hl.x - 16 : hl.x + hl.w + 16, inw = -side, pts = [[ox, top]];
    for (let i = 0; i <= 8; i++) { const t = i / 8, y = lerp(top, tie, t); pts.push([ox + inw * lerp(W, W * 0.32, t * t * (3 - 2 * t)), y]); }
    for (let i = 1; i <= 8; i++) { const t = i / 8, y = lerp(tie, bot, t); pts.push([ox + inw * lerp(W * 0.32, W * 0.95, Math.sin(t * Math.PI / 2)), y]); }
    pts.push([ox, bot]);
    K.extrude({ pts, d: 12, z, col, rough: 0.95, bevel: 4 });
    K.torus(c3Brass({ x: ox + inw * W * 0.34, y: tie, z: z + 8, r: 9, t: 2.6, rx: 0.4 }));
    K.sphere(c3Brass({ x: ox + inw * W * 0.34 - inw * 12, y: tie + 4, z: z + 10, r: 4 }));
  }
  K.box({ x: hl.x + hl.w / 2, y: top + 8, w: hl.w + W * 2 + 40, h: 24, d: 22, z: z + 4, col, r: 7, rough: 0.95 });
  K.box(c3Brass({ x: hl.x + hl.w / 2, y: top + 11, w: hl.w + W * 2 + 42, h: 3, d: 24, z: z + 5 }));
  for (let x = hl.x - W - 10; x <= hl.x + hl.w + W + 10; x += 22) K.cone(c3Brass({ x, y: top + 22, r: 3.4, h: 10, z: z + 14, rx: Math.PI, metal: 0.6, rough: 0.5, cast: false }));
}
// o: x1,x2, fl, top, zb, zf, wall, paper, wainY, wain, trim, ceil, ceilKind ('coffer'|'beam'|'none'), gaps, wins [[x,w]], winY, winH, winR, round,
//    lamps [x], lampY, lit (indexes of lamps that cast light), curtain, rug [col, border], rugZ, floor, ends {l, r}, pil, frameCol, sill
function c3Car(K, o) {
  const x1 = o.x1 ?? 0, x2 = o.x2, fl = o.fl ?? 460, top = o.top ?? 64, zb = o.zb ?? -230, zf = o.zf ?? 330;
  const trim = o.trim || COMETC3.brass, ceil = o.ceil || '#4a2f55', wain = o.wain || '#4a2430';
  const wy = o.winY ?? 132, wh = o.winH ?? 172, wainY = o.wainY === false ? fl : (o.wainY ?? 330);
  const holes = (o.wins || []).map(([x, w, y, h]) => (o.round ? { circle: true, cx: x + w / 2, cy: (y ?? wy) + w / 2, r: w / 2 } : { x, y: y ?? wy, w, h: h ?? wh, r: o.winR ?? 18 }));
  if (o.wall) {
    // wallpapered back wall with the window openings cut through it
    c3Slab(K, { x1, x2, y1: top - 40, y2: wainY + 6, z: zb, d: 22, holes, mat: c3Mat('#ffffff', c3WallTex(o.paper || 'stripe', o.wall), { rough: 0.85 }) });
    // wainscot with raised panels, diamond inlays and a brass chair rail
    if (o.wainY !== false) {
      K.box({ x: (x1 + x2) / 2, y: fl, w: x2 - x1, h: fl - wainY, d: 30, z: zb + 4, col: wain, tex: 'planks', tile: 150, rough: 0.5 });
      const ph = fl - wainY - 44;
      if (ph > 30) for (let x = x1 + 24; x < x2 - 70; x += 96) {
        K.box({ x: x + 40, y: fl - 24, w: 80, h: ph, d: 6, z: zb + 21, col: shade(wain, 0.1), r: 3, rough: 0.45 });
        const dm = K.box({ x: x + 40, y: fl - 24 - ph / 2 + 9, w: 18, h: 18, d: 4, z: zb + 25, col: shade(wain, 0.3), rough: 0.4 }); dm.rotation.z = Math.PI / 4;
      }
      c3RodX(K, x1, x2, wainY + 2, zb + 22, 4.5, c3Brass({}));
      K.box({ x: (x1 + x2) / 2, y: fl, w: x2 - x1, h: 16, d: 40, z: zb + 8, col: shade(wain, -0.35), rough: 0.6 });
      c3RodX(K, x1, x2, fl - 17, zb + 28, 1.6, c3Brass({}));
    }
    // cornice
    K.box({ x: (x1 + x2) / 2, y: top + 40, w: x2 - x1, h: 18, d: 36, z: zb + 12, col: shade(o.wall, -0.3), rough: 0.6 });
    K.box(c3Brass({ x: (x1 + x2) / 2, y: top + 24, w: x2 - x1, h: 8, d: 44, z: zb + 14, r: 2 }));
    K.box({ x: (x1 + x2) / 2, y: top + 16, w: x2 - x1, h: 18, d: 54, z: zb + 18, col: shade(o.wall, -0.45), rough: 0.6 });
    // windows: frames, transom bar, sill, glass, velvet drapes
    for (const hl of holes) {
      c3Frame(K, hl, { z: zb + 12, b: 10, d: 8, col: o.frameCol || trim, metal: o.frameCol ? 0.1 : 0.85, rough: o.frameCol ? 0.5 : 0.3 });
      if (hl.circle) { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; K.sphere(c3Brass({ x: hl.cx + Math.cos(a) * (hl.r + 5), y: hl.cy + Math.sin(a) * (hl.r + 5), z: zb + 18, r: 2.6 })); } }
      else {
        K.box({ x: hl.x + hl.w / 2, y: hl.y + hl.h + 14, w: hl.w + 30, h: 9, d: 34, z: zb + 18, col: o.sill || COMETC3.wood, rough: 0.35, r: 2 });
        K.box(c3Brass({ x: hl.x + hl.w / 2, y: hl.y + hl.h * 0.3, w: hl.w, h: 4, d: 5, z: zb - 4, cast: false }));
      }
      const gw = hl.circle ? hl.r * 2 : hl.w, gh = hl.circle ? hl.r * 2 : hl.h;
      K.box({ x: hl.circle ? hl.cx : hl.x + gw / 2, y: (hl.circle ? hl.cy - hl.r : hl.y) + gh, w: gw, h: gh, d: 1, z: zb - 6, col: '#c8d8ff', opacity: 0.07, metal: 0.9, rough: 0.05, cast: false });
      if (o.curtain && !hl.circle) c3Drapes(K, hl, zb + 24, o.curtain, trim);
    }
    // pilasters between windows
    if (o.pil) for (const px of o.pil) { K.box({ x: px, y: wainY - 2, w: 22, h: wainY - top - 44, d: 12, z: zb + 14, col: shade(o.wall, -0.25), rough: 0.5 }); K.box(c3Brass({ x: px, y: top + 62, w: 30, h: 10, d: 18, z: zb + 16, r: 2 })); K.box(c3Brass({ x: px, y: wainY - 2, w: 28, h: 8, d: 16, z: zb + 16, r: 2 })); }
  }
  // ceiling
  if (o.ceilKind !== 'none') {
    const cz1 = zb - 30, cz2 = zf + 40, segs = []; let a = x1;
    for (const [g1, g2] of (o.gaps || []).slice().sort((p, q) => p[0] - q[0])) { if (g1 > a) segs.push([a, g1]); a = g2; } if (a < x2) segs.push([a, x2]);
    for (const [s1, s2] of segs) {
      K.box({ x: (s1 + s2) / 2, y: top - 30, w: s2 - s1, h: 60, d: cz2 - cz1, z: (cz1 + cz2) / 2, col: shade(ceil, -0.2), rough: 0.8, cast: false });
      if (o.ceilKind === 'beam') {
        c3Plane(K, { x: (s1 + s2) / 2, y: top - 29, z: (cz1 + cz2) / 2, w: s2 - s1, d: cz2 - cz1, ru: (s2 - s1) / 256, rv: (cz2 - cz1) / 256, down: true, mat: c3Mat('#ffffff', c3WallTex('rivet', ceil), { rough: 0.6, metal: 0.3 }) });
        for (let x = s1 + 60; x < s2; x += 120) K.box({ x, y: top - 6, w: 18, h: 24, d: cz2 - cz1, z: (cz1 + cz2) / 2, col: '#3a3a52', metal: 0.6, rough: 0.4, cast: false });
        c3RodX(K, s1, s2, top - 8, zb + 70, 9, { col: '#b07a4a', metal: 0.7, rough: 0.35 });
      } else {
        c3Plane(K, { x: (s1 + s2) / 2, y: top - 29, z: (cz1 + cz2) / 2, w: s2 - s1, d: cz2 - cz1, ru: (s2 - s1) / 170, rv: (cz2 - cz1) / 170, down: true, mat: c3Mat('#ffffff', c3FanTex(ceil, trim), { rough: 0.7 }) });
        for (let x = s1 + 80; x < s2; x += 170) { K.box({ x, y: top - 10, w: 14, h: 20, d: cz2 - cz1, z: (cz1 + cz2) / 2, col: shade(ceil, -0.35), rough: 0.6, cast: false }); K.box(c3Brass({ x, y: top - 8, w: 6, h: 3, d: cz2 - cz1, z: (cz1 + cz2) / 2, cast: false })); }
        for (const zz of [zb + 60, 140]) K.box({ x: (s1 + s2) / 2, y: top - 8, w: s2 - s1, h: 18, d: 16, z: zz, col: shade(ceil, -0.35), rough: 0.6, cast: false });
      }
    }
  }
  // floor: polished boards (or plate) with a deco runner rug
  c3Plane(K, { x: (x1 + x2) / 2, y: fl - 0.6, z: (zb + zf) / 2, w: x2 - x1, d: zf - zb, ru: (x2 - x1) / 256, rv: (zf - zb) / 256, mat: c3Mat('#ffffff', c3FloorTex(o.floor || 'parquet'), { rough: o.floor === 'plate' ? 0.75 : 0.66, metal: o.floor === 'plate' ? 0.1 : 0 }) });
  if (o.rug) { const [rz1, rz2] = o.rugZ || [-170, 80]; c3Plane(K, { x: (x1 + x2) / 2, y: fl - 1.4, z: (rz1 + rz2) / 2, w: x2 - x1, d: rz2 - rz1, ru: (x2 - x1) / 256, rv: 1, mat: c3Mat('#ffffff', c3RugTex(o.rug[0], o.rug[1]), { rough: 0.95 }) }); }
  // sconces (only a few cast real light)
  (o.lamps || []).forEach((lx, i) => c3Sconce(K, lx, o.lampY ?? 104, zb + 12, !o.lit || o.lit.includes(i)));
  // end bulkheads with gangway doors
  for (const [side, label] of [[-1, o.ends && o.ends.l], [1, o.ends && o.ends.r]]) if (label !== undefined) c3EndWall(K, side < 0 ? x1 : x2, side, { fl, top, zb, zf, label, wall: o.endCol || shade(o.wall || '#4a3a5a', -0.15), wain });
  // dust drifting in the lamplight
  K.motes({ x1: x1 + 40, x2: x2 - 40, y1: top + 70, y2: fl - 20, z1: zb + 40, z2: 220, n: Math.round((x2 - x1) / 22), size: 5, col: o.motes || '#ffe2b0', kind: 'float', opacity: 0.55 });
  return { holes, zb, zf, fl, top };
}
function c3EndWall(K, x, side, o) {
  const inw = -side, d = o.zf - o.zb + 80, zc = (o.zb + o.zf) / 2 + 40;
  K.box({ x: x - inw * 15, y: o.fl, w: 30, h: o.fl - o.top + 60, d, z: zc, col: o.wall, rough: 0.7 });
  K.box({ x: x + inw * 2, y: o.fl, w: 6, h: 120, d, z: zc, col: o.wain, tex: 'planks', tile: 150, rough: 0.5 });
  if (!o.label) return;
  // the gangway door, seen edge-on in perspective
  const dz = -120, dw = 120, dh = 226;
  K.box({ x: x + inw * 4, y: o.fl, w: 6, h: dh + 14, d: dw + 16, z: dz, col: COMETC3.woodDk, rough: 0.5 });
  K.box({ x: x + inw * 7, y: o.fl, w: 6, h: dh, d: dw, z: dz, col: '#8e5236', tex: 'planks', tile: 80, rough: 0.45 });
  K.box({ x: x + inw * 10, y: o.fl - 128, w: 3, h: 70, d: 70, z: dz, col: '#ffd9a0', glow: 1.2, rough: 0.2, cast: false });
  K.box(c3Brass({ x: x + inw * 10, y: o.fl - 12, w: 3, h: 22, d: dw - 10, z: dz }));
  K.sphere(c3Brass({ x: x + inw * 13, y: o.fl - 104, z: dz + dw * 0.32, r: 5 }));
  c3Plate(K, { x: x + inw * 8, y: o.fl - dh - 26, z: dz, w: 92, h: 20, text: o.label, ry: inw * Math.PI / 2, size: 13 });
}
// dark plush shapes along the very bottom edge of the view (never tall enough to hide anyone)
function c3Fore(K, x1, x2, fl, seed, col) {
  for (let x = x1 + 200 + M3.hsh(seed) * 300, i = 0; x < x2 - 60; x += 640 + M3.hsh(i + seed) * 360, i++) {
    const kind = Math.floor(M3.hsh(i * 7.7 + seed) * 3), z = 310;
    if (kind === 0) { K.box({ x, y: fl + 40, w: 150, h: 72, d: 34, z, col: col || '#3a1830', r: 14, rough: 0.95 }); for (const bx of [-40, 0, 40]) K.sphere(c3Brass({ x: x + bx, y: fl - 14, z: z + 17, r: 3 })); }
    else if (kind === 1) { for (const k of [-1, 1]) { K.cyl(c3Brass({ x: x + k * 90, y: fl + 40, z, r: 5, h: 92 })); K.sphere(c3Brass({ x: x + k * 90, y: fl - 56, z, r: 10 })); } K.rope({ pts: [[x - 90, fl - 44, z], [x, fl - 12, z], [x + 90, fl - 44, z]], r: 5, col: '#6a1030' }); }
    else { K.lathe({ x, y: fl + 40, z, pts: [[0, 0], [22, 0], [26, -44], [30, -50], [0, -50]], col: '#5a2a1a', rough: 0.5 }); c3Fern(K, x, fl + 6, z, 0.75); }
  }
}

// ---------- props ----------
function c3Suitcase(K, x, y, w, h, col, z = 0, d = 40, strap) {
  K.box({ x: x + w / 2, y, w, h, d, z, col, r: 6, rough: 0.55 });
  K.box({ x: x + w / 2, y: y - h + 3, w: w + 3, h: 5, d: d + 3, z, col: shade(col, -0.2), r: 2, rough: 0.5 });
  for (const k of [0.22, 0.78]) K.box({ x: x + w * k, y: y + 0.5, w: 7, h: h + 1, d: d + 2, z, col: strap || shade(col, -0.35), rough: 0.7 });
  K.box(c3Brass({ x: x + w / 2, y: y - h - 1, w: 18, h: 6, d: 6, z, r: 2 }));
  for (const k of [-1, 1]) K.box(c3Brass({ x: x + w / 2 + k * w * 0.32, y: y - h + 8, w: 6, h: 6, d: 3, z: z + d / 2 + 1 }));
}
function c3Fern(K, x, y, z, s = 1) {
  const g = K.group({ x, y, z, s });
  K.lathe({ parent: g, pts: [[0, 0], [16, 0], [20, -26], [24, -34], [0, -34]], col: COMETC3.brass, metal: 0.8, rough: 0.35 });
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, m = K.sphere({ parent: g, x: Math.cos(a) * 26, y: -44 - (i % 3) * 8, z: Math.sin(a) * 26, r: 26, sx: 1.3, sy: 0.16, sz: 0.42, col: i % 2 ? '#3f8a5a' : '#4fa06a', rough: 0.8 }); m.rotation.y = -a; m.rotation.z = -0.5; }
  return g;
}
function c3Candle(K, x, y, z, light) {
  K.lathe({ x, y, z, pts: [[0, 0], [9, 0], [9, -3], [4, -6], [3, -14], [7, -16], [7, -18], [0, -18]], ...c3Brass({}) });
  K.cyl({ x, y: y - 17, z, r: 3.4, h: 22, col: '#fff3e0', rough: 0.6 });
  const f = K.sphere({ x, y: y - 44, z, r: 4, sy: 1.9, col: '#ffe9a8', glow: 4, emissive: '#ffb84a', cast: false });
  const gl = c3Glow(K, { x, y: y - 44, z: z + 2, r: 26, col: '#ffcf70', opacity: 0.85, emerg: false });
  K.anim((t) => { const k = 0.85 + Math.sin(t * 13 + x) * 0.08 + Math.sin(t * 7.3 + x) * 0.07; f.scale.set(4 * k, 7.6 / k, 4 * k); gl.material.opacity = 0.75 * k; });
  K.when(f, () => true);
  if (light) c3Light(K, { x, y: y - 50, z: z + 30, int: 0.8, dist: 260, col: '#ffb86a', flicker: true, emerg: false });
  return f;
}
function c3Chair(K, x, y, z, flip, col = '#2f6a6a') {
  const g = K.group({ x, y, z, ry: flip ? Math.PI : 0 });
  K.box({ parent: g, x: 0, y: -40, w: 46, h: 12, d: 46, col, r: 4, rough: 0.9 });
  K.box({ parent: g, x: -20, y: -40, w: 10, h: 72, d: 44, col: COMETC3.wood, r: 3, rough: 0.4 });
  K.box({ parent: g, x: -16, y: -54, w: 6, h: 56, d: 36, col, r: 5, rough: 0.9 });
  for (const [lx, lz] of [[-18, -18], [18, -18], [-18, 18], [18, 18]]) K.box({ parent: g, x: lx, y: 0, w: 5, h: 40, d: 5, z: lz, col: COMETC3.woodDk, rough: 0.4 });
  return g;
}
function c3Armchair(K, x, y, z, col, ry = 0) {
  const g = K.group({ x, y, z, ry });
  K.box({ parent: g, x: 0, y: -10, w: 86, h: 30, d: 70, col, r: 10, rough: 0.92 });
  K.box({ parent: g, x: 0, y: -40, w: 74, h: 16, d: 58, col: shade(col, 0.1), r: 8, rough: 0.92 });
  K.box({ parent: g, x: 0, y: -36, w: 86, h: 64, d: 20, z: -28, col, r: 10, rough: 0.92 });
  for (const k of [-1, 1]) K.box({ parent: g, x: k * 40, y: -36, w: 16, h: 34, d: 66, col: shade(col, -0.08), r: 7, rough: 0.92 });
  for (const k of [-1, 1]) for (const zz of [-28, 28]) K.cyl({ parent: g, x: k * 34, y: 0, z: zz, r: 4, rt: 3, h: 12, col: COMETC3.woodDk });
  for (let i = 0; i < 4; i++) K.sphere(c3Brass({ parent: g, x: -24 + i * 16, y: -76, z: -17, r: 2 }));
  return g;
}
function c3Bottle(K, x, y, z, col, h = 34) {
  K.lathe({ x, y, z, pts: [[0, 0], [7, 0], [7.5, -h * 0.55], [3, -h * 0.75], [2.6, -h], [0, -h]], col, rough: 0.08, metal: 0.25, seg: 12, cast: false });
  K.cyl({ x, y: y - h + 2, z, r: 3, h: 5, ...c3Brass({}) });
}
// a framed painting reusing the 2D painter (kind 0 islet, 1 sea, 2 engine, 3 moon, 4 balloon)
function c3Painting(K, x, y, w, h, kind, z, frame = COMETC3.brass) {
  K.box({ x, y: y + h / 2 + 8, w: w + 16, h: h + 16, d: 6, z, ...c3Brass({ col: frame }), r: 2 });
  K.picture({ x, y, z: z + 3.2, w, h, res: 3, key: 'c3paint' + kind + w + 'x' + h, draw(c, ww, hh) { cometPicture(c, 0, 0, ww, hh, kind, frame); } });
}
// Mothlight lantern (s = scale). granny = shutters closed, warm and humming
function c3Lantern(K, x, y, z, s = 1, granny = false, parent) {
  const g = K.group({ x, y, z, s, parent });
  K.torus(c3Brass({ parent: g, x: 0, y: -44, r: 7, t: 1.6, arc: Math.PI }));
  K.cyl(c3Brass({ parent: g, x: 0, y: -30, r: 12, rt: 6, h: 8 }));
  if (granny) { K.box({ parent: g, x: 0, y: -4, w: 22, h: 26, d: 22, col: '#5a3a2a', r: 3, rough: 0.6 }); for (let i = 0; i < 3; i++) K.box({ parent: g, x: 0, y: -10 - i * 7, w: 23, h: 1.6, d: 23, col: '#ffe7a0', glow: 2.5, cast: false }); }
  else { K.box({ parent: g, x: 0, y: -4, w: 20, h: 26, d: 20, col: '#ffe6a8', glow: 1.6, rough: 0.2, cast: false }); for (const k of [-1, 1]) K.box(c3Brass({ parent: g, x: k * 10.5, y: -4, w: 2, h: 26, d: 21 })); }
  K.box(c3Brass({ parent: g, x: 0, y: 0, w: 26, h: 5, d: 26, r: 1.5 }));
  return g;
}
// the Comet Heart: a twelve-pointed crystal
function c3HeartGeo() {
  return M3.geo('c3heart', () => { const s = new THREE.Shape(); for (let i = 0; i < 12; i++) { const a = i * TAU / 12 - Math.PI / 2, d = i % 2 ? 0.72 : 1; (i ? s.lineTo : s.moveTo).call(s, Math.cos(a) * d, -Math.sin(a) * d); } s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: true, bevelSize: 0.18, bevelThickness: 0.3, bevelSegments: 1 }); g.translate(0, 0, -0.15); return g; });
}
function c3Heart(K, x, y, z, r, o = {}) {
  const g = K.group({ x, y, z, dynamic: true, parent: o.parent });
  const m = new THREE.Mesh(c3HeartGeo(), M3.std('#c9b8ff', { glow: o.dim ? 0.6 : 2.2, emissive: '#9a7aff', rough: 0.15, metal: 0.2 })); m.scale.setScalar(r); g.add(m);
  K.glow({ parent: g, x: 0, y: 0, z: r, r: r * 3.4, col: '#aa9cff', opacity: o.dim ? 0.25 : 0.7, pulse: 2 });
  K.glow({ parent: g, x: 0, y: 0, z: r + 2, r: r * 1.8, col: '#d8f0ff', opacity: o.dim ? 0.2 : 0.6 });
  K.anim((t) => { m.rotation.z = t * 0.6; m.rotation.y = Math.sin(t * 0.8) * 0.35; });
  return g;
}
// floating sparkle charm (secret pickups)
function c3Charm(K) {
  const g = K.group({ x: 0, y: 0, z: 0 });
  const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU - Math.PI / 2, r = i % 2 ? 5 : 12; (i ? s.lineTo : s.moveTo).call(s, Math.cos(a) * r, -Math.sin(a) * r); } s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 4, bevelEnabled: true, bevelSize: 1.5, bevelThickness: 1.5, bevelSegments: 1 }); geo.translate(0, 0, -2);
  const m = new THREE.Mesh(geo, M3.std('#ffd25a', { metal: 0.8, rough: 0.25, glow: 0.6, emissive: '#ffb020' })); g.add(m);
  K.sphere({ parent: g, x: 0, y: 0, z: 5, r: 3.5, col: '#9b7bff', glow: 1.5 });
  K.glow({ parent: g, x: 0, y: 0, z: 2, r: 34, col: '#c8a0ff', opacity: 0.8, pulse: 3 });
  K.anim((t) => { m.rotation.y = Math.sin(t * 2) * 0.6; });
  return g;
}
// cast-iron gas lamp with a lantern head
function c3GasLamp(K, x, y, z, light, o = {}) {
  const h = o.h || 150, col = o.col || '#2f2550';
  K.lathe({ x, y, z, pts: [[0, 0], [14, 0], [14, -6], [9, -10], [7, -30], [5, -34], [0, -34]], col, metal: 0.6, rough: 0.4 });
  K.cyl({ x, y: y - 30, z, r: 3.6, h: h - 46, col, metal: 0.6, rough: 0.4 });
  for (const k of [-1, 1]) K.torus({ x: x + k * 9, y: y - h + 34, z, r: 8, t: 1.6, col, metal: 0.6, rough: 0.4, arc: Math.PI });
  K.cyl(c3Brass({ x, y: y - h + 18, z, r: 8, rt: 10, h: 6 }));
  K.box({ x, y: y - h + 14, w: 20, h: 26, d: 20, z, mat: c3GlassMat('#fff0c0', '#ffc86a', 2.6), cast: false });
  for (const [dx, dz] of [[-10, -10], [10, -10], [-10, 10], [10, 10]]) K.box({ x: x + dx, y: y - h + 14, w: 2.4, h: 26, d: 2.4, z: z + dz, col, metal: 0.6 });
  K.cone({ x, y: y - h - 12, z, r: 17, h: 18, seg: 4, ry: Math.PI / 4, col, metal: 0.6, rough: 0.4 });
  K.sphere(c3Brass({ x, y: y - h - 32, z, r: 4 }));
  c3Glow(K, { x, y: y - h + 2, z: z + 12, r: 80, col: '#ffd99a', opacity: 0.55, pulse: 1.2 });
  if (light) c3Light(K, { x, y: y - h + 8, z: z + 50, int: o.int ?? 1.6, dist: o.dist || 520, col: '#ffcf8a', emerg: false });
}
// Captain Wren's Kitefish airship (model3d for the Kitefish actor)
function c3Kitefish(K, s = 0.78) {
  const root = K.group({ x: 0, y: 0, z: -40, s }), g = K.group({ parent: root, x: 0, y: 0, dynamic: true });
  const stripes = M3.canvasTex('c3kitestripes', 64, 256, (c, w, h) => { c.fillStyle = '#ffd25a'; c.fillRect(0, 0, w, h); c.fillStyle = '#ff8a5b'; for (let i = 0; i < 7; i++) c.fillRect(0, 18 + i * 34, w, 14); });
  const body = new THREE.Mesh(M3.geo('sph32', () => new THREE.SphereGeometry(1, 32, 20)), new THREE.MeshStandardMaterial({ map: stripes, roughness: 0.55 }));
  body.scale.set(46, 94, 46); body.rotation.z = Math.PI / 2; body.position.set(0, 100, 0); body.castShadow = true; g.add(body);
  K.sphere({ parent: g, x: 62, y: -108, z: 30, r: 13, col: '#ffffff', rough: 0.3 }); K.sphere({ parent: g, x: 67, y: -108, z: 41, r: 6, col: COMETC3.ink, rough: 0.2 });
  K.sphere({ parent: g, x: 62, y: -108, z: -30, r: 13, col: '#ffffff', rough: 0.3 }); K.sphere({ parent: g, x: 67, y: -108, z: -41, r: 6, col: COMETC3.ink, rough: 0.2 });
  K.extrude({ parent: g, pts: [[-80, -100], [-122, -142], [-108, -100], [-122, -58]], d: 8, col: '#ff8a5b', bevel: 3 });
  K.extrude({ parent: g, pts: [[-14, -140], [12, -178], [44, -136]], d: 8, col: '#62c6c9', bevel: 3 });
  K.extrude({ parent: g, pts: [[8, -62], [30, -36], [46, -64]], d: 8, col: '#62c6c9', bevel: 3 });
  // gondola basket on ropes
  K.box({ parent: g, x: 0, y: -12, w: 70, h: 26, d: 46, col: '#a0623d', tex: 'planks', tile: 40, r: 5 });
  K.box(c3Brass({ parent: g, x: 0, y: -36, w: 74, h: 4, d: 50 }));
  for (const [dx, dz] of [[-30, -20], [30, -20], [-30, 20], [30, 20]]) K.rope({ parent: g, pts: [[dx, -38, dz], [dx * 0.8, -70, dz * 0.8]], r: 1.2, col: '#c9a46a' });
  const ribbons = [];
  for (let i = 0; i < 3; i++) { const r = K.box({ parent: g, x: -150, y: -94 + i * 9, w: 70, h: 3, d: 3, col: ['#ff8a5b', '#ffd25a', '#62c6c9'][i], cast: false, dynamic: true }); ribbons.push(r); }
  M3.bake(g); M3.bake(root);
  K.rope({ parent: root, pts: [[100, 2, 40], [160, 20, 50], [212, 6, 60]], r: 2.2, col: '#c9a26a' });
  return (t) => { g.position.y = -Math.sin(t * 1.6) * 5; g.rotation.z = Math.sin(t * 1.1) * 0.03; ribbons.forEach((r, i) => { r.rotation.z = Math.sin(t * 4 + i) * 0.12; }); };
}
// sleek exterior of a carriage, for the station scenes. x = left, top/bot = body, z = centre
function c3CarOut(K, o) {
  const { x, w, top, bot } = o, z = o.z || -330, d = o.d || 150, col = o.col || '#4a3a8a', fz = z + d / 2;
  K.box({ x: x + w / 2, y: bot - 10, w, h: bot - top - 18, d, z, col, r: 12, rough: 0.35, metal: 0.25 });
  K.box({ x: x + w / 2, y: bot - 10, w: w + 4, h: 34, d: d + 6, z, col: shade(col, -0.25), r: 6, rough: 0.4, metal: 0.2 });
  for (const yy of [top + 34, bot - 46]) K.box(c3Brass({ x: x + w / 2, y: yy, w: w - 6, h: 4, d: d + 3, z }));
  // arched roof
  const rp = []; for (let i = 0; i <= 12; i++) { const a = i / 12; rp.push([z - d / 2 - 6 + a * (d + 12), top + 16 - Math.sin(a * Math.PI) * 24]); }
  rp.push([z + d / 2 + 6, top + 24], [z - d / 2 - 6, top + 24]);
  c3Prism(K, rp, x - 6, x + w + 6, { col: '#2f2550', rough: 0.5, metal: 0.3 });
  if (!o.dome) for (let vx = x + 50; vx < x + w - 40; vx += 80) K.box({ x: vx, y: top - 4, w: 20, h: 10, d: 26, z, col: '#3a3060', r: 4, metal: 0.4 });
  // windows: warm panes with curtains and passengers
  const n = o.wins ?? Math.max(2, Math.floor((w - 40) / 62)), ww = 42, gap = (w - n * ww) / (n + 1);
  for (let i = 0; i < n; i++) {
    const wx = x + gap + i * (ww + gap) + ww / 2, wy = top + 46;
    K.box(c3Brass({ x: wx, y: wy + 60, w: ww + 8, h: 64, d: 4, z: fz + 1, r: 6 }));
    K.box({ x: wx, y: wy + 56, w: ww, h: 56, d: 4, z: fz + 2, col: '#ffe2a0', glow: 0.9, emissive: '#ffb870', rough: 0.2, r: 4, cast: false });
    K.box({ x: wx - ww / 2 + 5, y: wy + 56, w: 9, h: 56, d: 2, z: fz + 4.5, col: o.curtain || '#b0405a', rough: 0.9, cast: false });
    if (o.people && M3.hsh(i * 7 + x) > 0.35) { const hx = wx + (M3.hsh(i + x) - 0.5) * 10; K.sphere({ x: hx, y: wy + 30, z: fz + 4.5, r: 9, sz: 0.2, col: '#46224f', cast: false }); K.box({ x: hx, y: wy + 56, w: 26, h: 17, d: 1, z: fz + 4.5, col: '#46224f', r: 4, cast: false }); }
  }
  if (o.label) c3Plate(K, { x: o.labelX ?? x + w / 2, y: o.labelY ?? bot - 72, z: fz + 2, w: o.labelW || o.label.length * 9 + 22, h: o.labelW ? 18 : 20, text: o.label, size: o.labelW ? 11 : 12 });
  else if (w > 120) K.box({ x: x + w / 2, y: bot - 22, w: 16, h: 16, d: 4, z: fz + 2, col: COMETC3.gold, glow: 0.4, metal: 0.7 }).rotation.z = Math.PI / 4;
  if (o.door != null) { K.box({ x: o.door, y: bot - 14, w: 48, h: bot - top - 54, d: 4, z: fz + 2, col: shade(col, 0.15), r: 5, rough: 0.35 }); K.box({ x: o.door, y: top + 92, w: 30, h: 40, d: 2, z: fz + 4.5, col: '#ffe2a0', glow: 1.6, r: 6, cast: false }); for (const k of [-30, 30]) K.cyl(c3Brass({ x: o.door + k, y: bot - 30, z: fz + 5, r: 2, h: bot - top - 90 })); }
  if (o.dome) {
    const dx = x + w / 2, dw = w * 0.48;
    K.sphere({ x: dx, y: top + 6, z, r: dw / 2, sy: 0.32 * 2 * 58 / dw * 1.4, sz: d / dw, col: '#a8c0ff', opacity: 0.55, metal: 0.6, rough: 0.08, cast: false });
    K.sphere({ x: dx, y: top + 6, z, r: dw / 2 - 6, sy: 0.32 * 2 * 52 / dw * 1.4, sz: (d - 12) / dw, col: '#ffcf8a', glow: 1.2, cast: false });
    for (let i = 0; i < 5; i++) K.torus(c3Brass({ x: dx - dw / 2 + dw * (i + 1) / 6, y: top + 6, z, r: Math.sqrt(Math.max(1, (dw / 2) ** 2 - (dw * (i + 1) / 6 - dw / 2) ** 2)) * 0.98, t: 2, arc: Math.PI, ry: Math.PI / 2 })).scale.y = 0.62;
  }
  if (o.cupola) { K.box({ x: x + w / 2, y: top + 4, w: w * 0.3, h: 44, d: d * 0.7, z, col, r: 6 }); K.box({ x: x + w / 2, y: top - 10, w: w * 0.24, h: 22, d: 2, z: z + d * 0.35 + 1, col: '#ffe2a0', glow: 1.6, cast: false }); K.box({ x: x + w / 2, y: top - 40, w: w * 0.36, h: 8, d: d * 0.8, z, col: '#2f2550', r: 3 }); }
  // bogies, wheels and gangway bellows
  for (const bx of [x + 40, x + w - 40]) {
    K.box({ x: bx, y: bot + 14, w: 70, h: 16, d: d - 20, z, col: '#1e1830', metal: 0.5, rough: 0.5 });
    for (const k of [-18, 18]) { const wm = K.cyl({ x: 0, y: 0, r: 13, h: 8, col: '#2a2440', metal: 0.6, rough: 0.4 }); wm.rotation.x = Math.PI / 2; wm.position.set(bx + k, -(bot + 12), fz - 8); const hb = K.cyl(c3Brass({ x: 0, y: 0, r: 4, h: 10 })); hb.rotation.x = Math.PI / 2; hb.position.set(bx + k, -(bot + 12), fz - 6); }
  }
  for (const gx of [x - 8, x + w + 8]) K.box({ x: gx, y: bot - 20, w: 14, h: bot - top - 60, d: d - 30, z, col: '#2a2438', tex: 'fabric', tile: 20, rough: 0.9 });
}
// the locomotive, for the station scenes
function c3LocoOut(K, o) {
  const { x, w, top, bot } = o, z = o.z || -330, d = o.d || 150, fz = z + d / 2, col = o.col || '#2f2a6a';
  // cab
  const cw = w * 0.32;
  K.box({ x: x + cw / 2, y: bot - 10, w: cw, h: bot - top - 10, d, z, col, r: 10, rough: 0.35, metal: 0.3 });
  K.box({ x: x + cw / 2, y: top + 8, w: cw + 16, h: 14, d: d + 14, z, col: '#221c35', r: 5, metal: 0.4 });
  K.box({ x: x + cw / 2, y: top + 74, w: cw * 0.6, h: 46, d: 4, z: fz + 1, col: '#ffe2a0', glow: 0.9, r: 6, cast: false });
  // boiler
  const by = top + 150, br = (bot - top) * 0.2, bl = w - cw - 20;
  const b = K.cyl({ x: 0, y: 0, r: br, h: bl, col, metal: 0.45, rough: 0.3, seg: 28 }); b.rotation.z = Math.PI / 2; b.position.set(x + cw + bl / 2, -by, z);
  for (let i = 0; i < 4; i++) { const t = K.torus(c3Brass({ x: x + cw + 20 + i * (bl - 30) / 3, y: by, z, r: br + 1.5, t: 2.4, ry: Math.PI / 2 })); t.rotation.y = Math.PI / 2; }
  const front = K.cyl({ x: 0, y: 0, r: br * 0.96, h: 10, col: '#221c35', metal: 0.5 }); front.rotation.z = Math.PI / 2; front.position.set(x + w - 15, -by, z);
  // smokestack, steam dome, bell
  K.lathe({ x: x + w - 60, y: by - br + 6, z, pts: [[0, 0], [16, 0], [12, -40], [20, -62], [22, -70], [0, -70]], col: '#221c35', metal: 0.5, rough: 0.4 });
  K.cyl(c3Brass({ x: x + w - 60, y: by - br - 62, z, r: 23, h: 6 }));
  K.sphere(c3Brass({ x: x + cw + 70, y: by - br - 2, z, r: 20, sy: 0.9 }));
  K.lathe({ x: x + cw + 130, y: by - br - 2, z, pts: [[0, 0], [12, 0], [10, -8], [7, -18], [0, -20]], ...c3Brass({}) });
  // the Heart porthole on the boiler side
  const [hx, hy] = cometLocoHeartPos(x, w, top);
  K.torus(c3Brass({ x: hx, y: hy, z: fz - 4, r: 18, t: 4 }));
  if (o.heart !== false) c3Heart(K, hx, hy, fz + 2, 12); else K.sphere({ x: hx, y: hy, z: fz - 6, r: 15, sz: 0.3, col: '#2a2050' });
  // headlamp with a real light
  K.box({ x: x + w - 6, y: by - br + 4, w: 28, h: 30, d: 30, z, col: '#221c35', r: 4, metal: 0.5 });
  K.box({ x: x + w + 9, y: by - br, w: 4, h: 22, d: 22, z, col: '#fff6d0', glow: 4, cast: false });
  c3Glow(K, { x: x + w + 16, y: by - br - 11, z: z + 20, r: 120, col: '#fff0c0', opacity: 0.6, emerg: false });
  if (o.light !== false) c3Light(K, { x: x + w + 60, y: by - br - 10, z: z + 60, int: 1.8, dist: 520, col: '#fff0c8', emerg: false });
  // gold star on the nose, cowcatcher, wheels with side rods
  const st = K.extrude({ pts: Array.from({ length: 10 }, (_, i) => { const a = i / 10 * TAU - Math.PI / 2, r = i % 2 ? 9 : 22; return [Math.cos(a) * r, Math.sin(a) * r]; }), d: 6, col: COMETC3.gold, metal: 0.7, rough: 0.3, bevel: 2 }); st.position.set(x + w * 0.62, -(bot - 26), fz + 2);
  K.extrude({ pts: [[x + w - 20, bot - 30], [x + w + 30, bot + 18], [x + w - 20, bot + 18]], d: d - 30, z, col: '#3a2f7a', metal: 0.4, rough: 0.4 });
  K.box({ x: x + w / 2 + 20, y: bot - 10, w: w - cw - 10, h: 30, d: d - 10, z, col: '#1e1830', metal: 0.4 });
  const wheels = [];
  for (const [wx, r] of [[x + cw + 30, 26], [x + cw + 94, 26], [x + cw + 158, 26], [x + 40, 16]]) {
    const wg = K.group({ x: wx, y: bot + 18 - r, z: fz - 6 }); wheels.push(wg);
    K.into(wg, () => { const t = K.torus({ x: 0, y: 0, r: r - 3, t: 3.5, col: '#c0405a', metal: 0.4, rough: 0.4 }); for (let i = 0; i < 6; i++) { const sp = K.box({ x: 0, y: r - 4, w: 3, h: (r - 4) * 2, d: 3, col: '#c0405a' }); sp.position.y = 0; sp.rotation.z = i * Math.PI / 6; } K.sphere(c3Brass({ x: 0, y: 0, z: 3, r: 5 })); });
  }
  K.box(c3Brass({ x: x + cw + 94, y: bot + 2, w: 140, h: 5, d: 4, z: fz + 2 }));
}

// ---------- scene sets ----------
function c3Patch(id, o) { Object.assign(SCENES[id], o); }
function c3Actor(id, name) { return (SCENES[id].actors || []).find((a) => a.name === name); }
function c3DropWalls(sc) {
  for (const wl of sc.walls || []) for (const m of R3.root.children.slice()) { const g = m.geometry; if (m.isMesh && g && g.type === 'BoxGeometry' && Math.abs(g.parameters.width - (wl.x2 - wl.x1)) < 0.01 && Math.abs(m.position.x - (wl.x1 + wl.x2) / 2) < 0.5 && Math.abs(g.parameters.depth - 180) < 0.01) R3.root.remove(m); }
}
function c3Common(sc) { return { tick3d(t, dt, K) { c3Tick(this, t, dt); if (this.tick3dX) this.tick3dX(t, dt, K); } }; }
// gameplay platforms whose look is built by the scene set (their 2D draw was empty)
for (const id of Object.keys(SCENES)) if (SCENES[id].island === 'comet') for (const p of SCENES[id].plats || []) if (p.draw && /^\(\)\s*=>\s*\{\s*\}$/.test(p.draw.toString())) p.model3d = () => { };
for (const id of Object.keys(SCENES)) if (SCENES[id].island === 'comet') for (const p of SCENES[id].pickups || []) if (p.draw === cometCharm) p.model3d = (K) => { c3Charm(K); };

// ===== The Lounge Car & observation dome =====
c3Patch('comet_lounge', {
  ...c3Common(), floorZ: [-240, 340],
  set3d(K) {
    c3Begin(this); this.plats[3].model3d = () => { };
    c3World(K, { kind: 'dusk', hz: 286, moon: [930, 70, 1.25], comet: [1010, 150], cometS: 1.2 });
    const zb = -230, trim = COMETC3.brass, wall = '#5a2f6a';
    c3Car(K, { x2: 2000, wall: null, ceil: '#4a2f55', gaps: [[820, 1360]], lamps: [120, 470, 1590, 1880], lit: [0, 1, 3], rug: ['#5a2450', trim], ends: { l: 'SLEEPER', r: 'DINING' }, endCol: '#4a2450', wain: '#4a2430' });
    // back wall: two papered spans plus a low wall under the dome, with the bar windows
    const holes = [{ x: 1420, y: 132, w: 150, h: 172, r: 18 }, { x: 1660, y: 132, w: 150, h: 172, r: 18 }];
    const pm = c3Mat('#ffffff', c3WallTex('damask', wall), { rough: 0.85 });
    c3Slab(K, { x1: 0, x2: 820, y1: 24, y2: 336, z: zb, d: 22, mat: pm });
    c3Slab(K, { x1: 1360, x2: 2000, y1: 24, y2: 336, z: zb, d: 22, holes, mat: pm });
    c3Slab(K, { x1: 820, x2: 1360, y1: 222, y2: 336, z: zb, d: 22, mat: pm });
    K.box({ x: 1000, y: 460, w: 2000, h: 130, d: 30, z: zb + 4, col: '#4a2430', tex: 'planks', tile: 150, rough: 0.5 });
    for (let x = 24; x < 1930; x += 96) { K.box({ x: x + 40, y: 436, w: 80, h: 84, d: 6, z: zb + 21, col: shade('#4a2430', 0.1), r: 3, rough: 0.45 }); K.box({ x: x + 40, y: 403, w: 18, h: 18, d: 4, z: zb + 25, col: shade('#4a2430', 0.3) }).rotation.z = Math.PI / 4; }
    c3RodX(K, 0, 2000, 332, zb + 22, 4.5, c3Brass({}));
    for (const [a, b] of [[0, 820], [1360, 2000]]) { K.box({ x: (a + b) / 2, y: 104, w: b - a, h: 18, d: 36, z: zb + 12, col: shade(wall, -0.3) }); K.box(c3Brass({ x: (a + b) / 2, y: 88, w: b - a, h: 8, d: 44, z: zb + 14, r: 2 })); K.box({ x: (a + b) / 2, y: 80, w: b - a, h: 18, d: 54, z: zb + 18, col: shade(wall, -0.45) }); }
    for (const hl of holes) { c3Frame(K, hl, { z: zb + 12, b: 10, d: 8, col: trim }); K.box({ x: hl.x + hl.w / 2, y: hl.y + hl.h + 14, w: hl.w + 30, h: 9, d: 34, z: zb + 18, col: COMETC3.wood, rough: 0.35, r: 2 }); c3Drapes(K, hl, zb + 24, '#b0405a', trim); K.box({ x: hl.x + hl.w / 2, y: hl.y + hl.h, w: hl.w, h: hl.h, d: 1, z: zb - 6, col: '#c8d8ff', opacity: 0.07, metal: 0.9, rough: 0.05, cast: false }); }
    // the observation dome: a glass barrel vault with brass ribs
    const vz1 = zb - 10, vz2 = 230, vc = (vz1 + vz2) / 2, vr = (vz2 - vz1) / 2, vy = 64;
    const arc = []; for (let i = 0; i <= 24; i++) { const a = Math.PI * i / 24; arc.push([vc - Math.cos(a) * vr, vy - Math.sin(a) * vr * 0.8]); }
    const inner = arc.map(([z, y]) => [vc + (z - vc) * 0.97, vy + (y - vy) * 0.97]).reverse();
    c3Prism(K, [...arc, ...inner], 820, 1360, { mat: M3.std('#b8ccff', { opacity: 0.12, metal: 0.9, rough: 0.04 }), cast: false });
    for (let i = 0; i <= 6; i++) { const x = 820 + i * 90, t = K.torus(c3Brass({ x, y: vy, z: vc, r: vr, t: i % 6 ? 3.5 : 6, arc: Math.PI, seg: 40 })); t.rotation.y = Math.PI / 2; t.scale.y = 0.8; }
    for (const k of [0.35, 0.7]) { const a = Math.PI * k; c3RodX(K, 820, 1360, vy - Math.sin(a) * vr * 0.8, vc - Math.cos(a) * vr, 2.4, c3Brass({})); }
    K.box(c3Brass({ x: 1090, y: 72, w: 560, h: 14, d: 20, z: vz1 + 6, r: 3 })); K.box(c3Brass({ x: 1090, y: 72, w: 560, h: 14, d: 20, z: vz2 - 6, r: 3 }));
    // gallery deck (the metal platform), columns and brass railing behind the walkway
    K.box({ x: 1090, y: 236, w: 530, h: 14, d: 140, z: -40, col: '#3a2a3a', tex: 'planks', tile: 90, rough: 0.5 });
    K.box(c3Brass({ x: 1090, y: 222, w: 534, h: 4, d: 144, z: -40 }));
    for (const x of [840, 1340]) K.cyl(c3Brass({ x, y: 460, z: 20, r: 6, h: 226 }));
    c3RodX(K, 830, 1350, 180, -96, 3.5, c3Brass({}));
    for (let x = 850; x < 1350; x += 20) K.cyl(c3Brass({ x, y: 222, z: -96, r: 1.6, h: 40, metal: 0.8 }));
    // brake release lever under the gallery
    K.box({ x: 914, y: 354, w: 52, h: 78, d: 14, z: zb + 26, col: '#2a2440', r: 6, metal: 0.4 });
    for (let i = 0; i < 6; i++) K.box({ x: 896 + i * 8, y: 346, w: 4, h: 6, d: 2, z: zb + 34, col: COMETC3.gold, cast: false });
    for (const acc of [false, true]) c3When(K, c3Merged(K, { x: 914, y: 330, z: zb + 36 }, () => { const g = K.group({ x: 0, y: 0, rz: acc ? -0.9 : 0.5 }); K.box({ parent: g, x: 0, y: 0, w: 8, h: 46, d: 8, col: '#c9c9d9', metal: 0.8, rough: 0.3 }); K.sphere({ parent: g, x: 0, y: -48, r: 10, col: '#e8524a', rough: 0.25 }); }), () => !!F('comet_accused') === acc);
    c3Plate(K, { x: 914, y: 262, z: zb + 34, w: 50, h: 22, text: 'BRAKE\nRELEASE', size: 8.5, frame: false });   // above the lever (below it, the armchair hid the last letter)
    // telescope on the gallery (lens appears once returned)
    const tg = K.group({ x: 1250, y: 222, z: -60 });
    for (const a of [-0.35, 0.35, 0]) { const l = K.cyl(c3Brass({ parent: tg, x: 0, y: 0, r: 2, h: 44, metal: 0.7 })); l.position.set(Math.sin(a) * 14, 22, a === 0 ? -12 : 6); l.rotation.z = -a; }
    const tube = K.group({ parent: tg, x: 0, y: -44, rz: 0.55 });
    K.cyl(c3Brass({ parent: tube, x: 0, y: 0, r: 10, rt: 13, h: 74 })).rotation.z = 0; tube.children[0].rotation.z = -Math.PI / 2; tube.children[0].position.set(26, 0, 0);
    c3When(K, K.sphere({ parent: tube, x: 64, y: 0, r: 12, sx: 0.4, col: '#a9dcf2', glow: 1.4, rough: 0.05 }), () => F('comet_lens_done'));
    c3When(K, K.sphere({ parent: tube, x: 64, y: 0, r: 11, sx: 0.4, col: '#2a2440' }), () => !F('comet_lens_done'));
    // the stage: velvet curtains, proscenium, painted night backdrop, footlights
    K.box({ x: 275, y: 460, w: 270, h: 40, d: 210, z: -70, col: '#7a4527', tex: 'planks', tile: 60, rough: 0.45 });
    K.box(c3Brass({ x: 275, y: 424, w: 278, h: 6, d: 214, z: -70 }));
    for (let x = 160; x < 400; x += 40) { K.sphere({ x, y: 440, z: 36, r: 4.5, col: '#ffe7a0', glow: 3, cast: false }); }
    K.picture({ x: 275, y: 270, z: -170, w: 250, h: 300, res: 2, key: 'c3stage', draw(c, w, h) { c.fillStyle = vgrad(c, 0, h, ['#1a1036', '#2a1a50', '#3a2266']); c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,240,220,.7)'; for (let i = 0; i < 40; i++) c.fillRect(M3.hsh(i * 2.2) * w, M3.hsh(i * 4.4) * h * 0.8, 1.6, 1.6); c.fillStyle = '#fff3d6'; c.beginPath(); c.arc(190, 70, 24, 0, TAU); c.arc(199, 63, 22, 0, TAU, true); c.fill(); cometMothLogo(c, 90, 170, 2.4, 'rgba(201,184,255,.4)'); } });
    for (const k of [-1, 1]) {
      const ox = k < 0 ? 140 : 410, inw = -k, pts = [[ox, 130]];
      for (let i = 0; i <= 10; i++) { const t = i / 10, y = lerp(130, 300, t); pts.push([ox + inw * lerp(64, 26, t * t), y]); }
      for (let i = 1; i <= 8; i++) { const t = i / 8; pts.push([ox + inw * lerp(26, 50, Math.sin(t * Math.PI / 2)), lerp(300, 420, t)]); }
      pts.push([ox, 420]); K.extrude({ pts, d: 30, z: -40, col: '#b0405a', rough: 0.95, bevel: 6 });
      for (let i = 0; i < 4; i++) K.cyl({ x: ox + inw * (8 + i * 9), y: 420, z: -22, r: 6, h: 290, col: i % 2 ? '#9a3050' : '#c04868', rough: 0.95 });
      K.torus(c3Brass({ x: ox + inw * 30, y: 300, z: -18, r: 10, t: 3 }));
      K.box(c3Brass({ x: ox - k * 4, y: 460, w: 18, h: 350, d: 34, z: -10, r: 3 }));
    }
    K.box({ x: 275, y: 150, w: 300, h: 40, d: 40, z: -30, col: '#b0405a', r: 8, rough: 0.95 });
    for (let x = 136; x <= 414; x += 24) K.sphere({ x, y: 156, z: -10, r: 12, sy: 0.7, col: '#9a3050', rough: 0.95 });
    c3Plate(K, { x: 275, y: 131, z: -8, w: 234, h: 24, text: '★ THE MIDNIGHT MOTH ★', size: 15, fg: COMETC3.gold, font: 'Sniglet, Nunito, sans-serif' });
    K.motes({ x1: 160, x2: 390, y1: 170, y2: 400, z1: -150, z2: -100, n: 22, size: 10, col: '#ffe6a0', kind: 'float' });
    c3Light(K, { x: 275, y: 140, z: 160, int: 1.6, dist: 460, col: '#d8b8ff' });
    const beam = c3AddMesh(K, new THREE.CylinderGeometry(20, 120, 320, 24, 1, true), M3.basic('#fff0d0', { add: true, opacity: 0.07 }), 275, 260, -40); beam.material.depthWrite = false;
    // playbill on the wall
    c3Art(K, { x: 412, y: 240, w: 70, h: 92, z: zb + 26, key: 'playbill', alpha: false, draw(g) { rr(g, 414, 242, 66, 88, 4); fs(g, COMETC3.brass, 2); rr(g, 418, 246, 58, 80, 3); fs(g, '#2a2050', 2); cometMothLogo(g, 447, 272, 0.8, '#c9b8ff'); g.fillStyle = '#ffd25a'; g.fillRect(428, 298, 38, 4); g.fillRect(432, 308, 30, 3); g.fillStyle = '#fff3d6'; star(g, 426, 254, 3, 1.2); g.fill(); star(g, 468, 316, 3, 1.2); g.fill(); } });
    c3Painting(K, 595, 193, 70, 50, 3, zb + 24);
    // grand piano (its lid is the platform at y 372)
    const lac = { col: '#1c1626', rough: 0.38, metal: 0.3 };
    K.box({ ...lac, x: 555, y: 408, w: 150, h: 36, d: 110, z: -40, r: 8 });
    K.box({ ...lac, x: 545, y: 372, w: 140, h: 4, d: 100, z: -96, rx: -0.85 }).position.set(545, -340, -118);
    K.cyl(c3Brass({ x: 560, y: 372, z: -60, r: 1.6, h: 46 })).rotation.x = -0.4;
    K.box({ x: 548, y: 396, w: 118, h: 14, d: 30, z: 24, col: '#1a1428', rough: 0.3 });
    K.box({ x: 548, y: 390, w: 110, h: 6, d: 22, z: 30, col: '#f6f2ea', rough: 0.3 });
    for (let x = 496; x < 600; x += 9) if ((x / 9 | 0) % 7 !== 2) K.box({ x, y: 389, w: 4, h: 4, d: 12, z: 26, col: '#16121e' });
    for (const lx of [494, 600, 560]) { K.cyl({ ...lac, x: lx, y: 458, z: lx === 560 ? -80 : -10, r: 6, rt: 7, h: 52 }); K.sphere(c3Brass({ x: lx, y: 456, z: lx === 560 ? -80 : -10, r: 5 })); }
    K.box({ x: 555, y: 460, w: 56, h: 30, d: 34, z: 70, col: '#5a2450', r: 6, rough: 0.9 }); K.box({ ...lac, x: 555, y: 432, w: 60, h: 6, d: 38, z: 70 });
    K.box({ x: 555, y: 372, w: 34, h: 22, d: 3, z: -10, col: '#fff8ea', rx: -0.25, cast: false });
    // bookshelf (top is a platform at y 272)
    K.box({ x: 735, y: 460, w: 92, h: 188, d: 70, z: -50, col: COMETC3.wood, tex: 'planks', tile: 80, rough: 0.5 });
    K.box({ x: 735, y: 272, w: 100, h: 8, d: 78, z: -50, col: COMETC3.woodDk, rough: 0.4, r: 2 });
    for (let s = 0; s < 4; s++) { const y = 322 + s * 42; K.box({ x: 735, y, w: 80, h: 5, d: 56, z: -40, col: COMETC3.woodDk }); for (let b = 0; b < 6; b++) { const bh = 22 + M3.hsh(s * 9 + b) * 10, bc = ['#b0405a', '#4a7bd8', '#ffd25a', '#4fb06a', '#9b7bff'][(s + b) % 5]; const bk = K.box({ x: 703 + b * 12, y: y - 5, w: 10, h: bh, d: 38, z: -32, col: bc, rough: 0.7 }); if (b === 5 && s % 2) bk.rotation.z = 0.25; } }
    // the seating corner under the dome
    c3Armchair(K, 1010, 460, -40, '#3aa6a9', 0.25); c3Armchair(K, 1250, 460, -40, '#3aa6a9', -0.25);
    K.cyl({ x: 1130, y: 460, z: -10, r: 210, h: 1.6, col: '#3a8a8c', rough: 0.95, seg: 40, cast: false }).scale.z = 0.5;
    K.torus(c3Brass({ x: 1130, y: 458.5, z: -10, r: 196, t: 2, rx: Math.PI / 2, seg: 48 })).scale.y = 0.5;
    K.cyl({ x: 1130, y: 408, z: -40, r: 46, h: 8, col: COMETC3.wood, rough: 0.3 }); K.cyl({ x: 1130, y: 456, z: -40, r: 6, h: 48, col: COMETC3.woodDk }); K.cyl(c3Brass({ x: 1130, y: 460, z: -40, r: 26, h: 4 }));
    K.cyl(c3Brass({ x: 1130, y: 400, z: -40, r: 3, h: 22 }));
    K.cyl({ x: 1130, y: 380, z: -40, r: 18, rt: 11, h: 22, mat: c3GlassMat('#ffd25a', '#ffb040', 1.6), open: true, cast: false });
    c3Glow(K, { x: 1130, y: 372, z: -20, r: 60, col: '#ffd690', opacity: 0.6 });
    c3Light(K, { x: 1130, y: 360, z: 40, int: 1.2, dist: 380 });
    for (const [gx, col] of [[1106, '#ff8fb8'], [1154, '#9b7bff']]) { K.cone({ x: gx, y: 394, z: -30, r: 6, h: 8, col, opacity: 0.9, rx: Math.PI, cast: false }); K.cyl({ x: gx, y: 400, z: -30, r: 1, h: 8, col: '#e0f0ff' }); }
    c3Fern(K, 800, 460, -120, 1); c3Fern(K, 1380, 460, -120, 1);
    // the bar: counter, bottles, brass foot rail, stools
    K.box({ x: 1540, y: 460, w: 200, h: 98, d: 70, z: -40, col: COMETC3.wood, tex: 'planks', tile: 70, rough: 0.35 });
    for (let x = 1456; x < 1630; x += 46) { K.box({ x: x + 19, y: 446, w: 38, h: 66, d: 4, z: -4, col: shade(COMETC3.wood, 0.15), r: 3, rough: 0.3 }); }
    K.box(c3Brass({ x: 1540, y: 362, w: 214, h: 10, d: 80, z: -40, r: 3, rough: 0.6, metal: 0.6 }));
    c3RodX(K, 1440, 1640, 452, -1, 2.4, c3Brass({}));
    ['#62c6c9', '#ff8fb8', '#ffd25a', '#9b7bff', '#4fb06a'].forEach((col, i) => c3Bottle(K, 1459 + i * 36, 352, -50, col));
    for (const sx of [1416, 1664]) { K.cyl(c3Brass({ x: sx, y: 460, z: -40, r: 3, h: 46 })); K.cyl({ x: sx, y: 414, z: -40, r: 16, h: 9, col: '#b0405a', rough: 0.9 }); }   // at the bar's ends, out of the walking lane
    // chandelier (its ring is the brass platform at y 205)
    K.cyl(c3Brass({ x: 1550, y: 168, z: 0, r: 2.2, h: 74 })); K.cyl(c3Brass({ x: 1550, y: 100, z: 0, r: 12, h: 8 }));
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; K.rope({ pts: [[1550, 170, 0], [1550 + Math.cos(a) * 52, 200, Math.sin(a) * 40]], r: 1, col: '#e0f0ff' }); }
    K.torus(c3Brass({ x: 1550, y: 209, z: 0, r: 52, t: 6, rx: Math.PI / 2, seg: 36 }));
    K.torus(c3Brass({ x: 1550, y: 216, z: 0, r: 40, t: 3, rx: Math.PI / 2, seg: 30 }));
    K.sphere(c3Brass({ x: 1550, y: 172, z: 0, r: 7 }));
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; K.cone({ x: 1550 + Math.cos(a) * 50, y: 238 + (i % 2) * 8, z: Math.sin(a) * 50, r: 4, h: 18, rx: Math.PI, col: '#e6f2ff', glow: 1.2, emissive: '#bfdcff', rough: 0.05, cast: false }); }
    for (let i = 0; i < 6; i++) { const a = (i + 0.5) / 6 * TAU; K.sphere({ x: 1550 + Math.cos(a) * 56, y: 222, z: Math.sin(a) * 56, r: 5, col: '#fff0c0', glow: 3, cast: false }); }
    c3Glow(K, { x: 1550, y: 222, z: 20, r: 120, col: '#ffe6b0', opacity: 0.45 });
    c3Light(K, { x: 1550, y: 236, z: 60, int: 1.4, dist: 460, col: '#ffe0b0' });
    // the platform-side door ("Platform Door", x 1250). The platform lies on the camera's side of the train, so the door is
    // in the cut-away near wall: a doormat, a brass sill with two short posts, and a sign hanging from the gallery above the spot.
    K.box({ x: 1250, y: 460, w: 86, h: 2.2, d: 46, z: 120, col: '#b0405a', tex: 'fabric', tile: 16, rough: 0.95, cast: false });
    K.box({ x: 1250, y: 460, w: 68, h: 2.8, d: 30, z: 120, col: '#d06a82', tex: 'fabric', tile: 16, rough: 0.95, cast: false });
    K.box(c3Brass({ x: 1250, y: 460, w: 112, h: 4, d: 8, z: 150, rough: 0.5 }));
    for (const k of [-1, 1]) { K.cyl(c3Brass({ x: 1250 + k * 60, y: 460, z: 150, r: 2.6, h: 22 })); K.sphere(c3Brass({ x: 1250 + k * 60, y: 436, z: 150, r: 4.2 })); }
    for (const k of [-1, 1]) K.cyl({ x: 1250 + k * 34, y: 270, z: 34, r: 0.9, h: 20, col: COMETC3.ink, cast: false });
    c3When(K, c3Merged(K, { x: 0, y: 0, z: 0 }, () => c3Plate(K, { x: 1250, y: 280, z: 34, w: 88, h: 18, text: 'PLATFORM ↓', bg: '#1f3a2c', fg: '#8dffc0', size: 10.5, glow: 0.7 })), () => !!F('comet_restarted'));
    c3When(K, c3Merged(K, { x: 0, y: 0, z: 0 }, () => c3Plate(K, { x: 1250, y: 280, z: 34, w: 88, h: 18, text: 'PLATFORM DOOR', size: 9.5 })), () => !F('comet_restarted'));
    c3Fore(K, 0, 2000, 460, 1, '#2a1028');
  },
  over2d(c) {
    const w = cometActor('comet_lounge', 'Mr. Wickery');
    if (w && (!w.cond || w.cond()) && F('comet_wick_in') && !F('comet_wick_fled')) {
      c.fillStyle = INK; c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center';
      for (let i = 0; i < 2; i++) { const k = (T * 0.5 + i * 0.5) % 1; c.globalAlpha = 1 - k; c.fillText(i ? '♫' : '♪', w.x + 20 + k * 30, w.y - 140 - k * 50); } c.globalAlpha = 1;
    }
  },
});
// Wickery's lantern stall
c3Actor('comet_lounge', 'Mothlight Lantern Stand').model3d = function (K) {
  K.box({ x: 0, y: -100, w: 116, h: 10, d: 56, z: -30, col: COMETC3.wood, r: 3, rough: 0.4 });
  K.box({ x: 0, y: -44, w: 116, h: 8, d: 56, z: -30, col: COMETC3.wood, r: 3, rough: 0.4 });
  for (const k of [-1, 1]) for (const zz of [-54, -6]) K.box({ x: k * 52, y: 0, w: 8, h: 110, d: 8, z: zz, col: COMETC3.woodDk });
  for (let i = 0; i < 2; i++) c3Lantern(K, -38 + i * 30, -110, -30, 0.85);
  for (let i = 0; i < 3; i++) c3Lantern(K, -32 + i * 32, -52, -30, 0.85);
  const gr = K.group({ x: 0, y: 0, z: 0, dynamic: true }); c3Lantern(K, 30, -110, -30, 1.25, true, gr);
  K.picture({ parent: gr, x: 76, y: -150, z: -2, w: 64, h: 18, res: 3, key: 'c3nfs', rz: -0.25, draw(c, w, h) { rr(c, 0, 0, w, h, 3); fs(c, '#fff8ea', 1.5); c.fillStyle = '#e8524a'; c.font = '800 8px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('NOT FOR SALE', w / 2, h / 2 + 0.5); } });
  K.rope({ parent: gr, pts: [[40, -140, -16], [44, -146, -6]], r: 0.8, col: COMETC3.ink });
  const glow = K.glow({ parent: gr, x: 30, y: -128, z: 0, r: 30, col: '#c9b8ff', opacity: 0.5, pulse: 3 });
  K.box({ x: 0, y: -140, w: 6, h: 50, d: 6, z: -30, col: COMETC3.woodDk });
  c3Plate(K, { x: 0, y: -196, z: -30, w: 128, h: 20, text: 'MOTHLIGHT · 99 coins', bg: COMETC3.gold, fg: COMETC3.ink, size: 11 });
  return () => { gr.visible = !F('comet_wick_fled'); };
};

// ===== The Dining Car (five tables, five candles) and the galley =====
c3Patch('comet_dining', {
  ...c3Common(), floorZ: [-240, 340],
  set3d(K) {
    c3Begin(this);
    c3World(K, { kind: 'dusk', hz: 280, moon: [700, 150, 0.9], comet: [300, 170] });
    const zb = -230;
    c3Car(K, { x2: 1660, wall: '#2f5656', paper: 'stripe', wain: '#3a2a2a', curtain: '#e0a040', wins: [180, 480, 780, 1080, 1380].map((x) => [x, 140]), winY: 140, winH: 160, lamps: [130, 430, 730, 1030, 1330, 1620], lit: [0, 2, 4, 5], rug: ['#1f4a4a', '#e0a040'], ends: { l: 'LOUNGE' }, ceil: '#2f3a4a', pil: [400, 700, 1000, 1300] });
    c3Car(K, { x1: 1660, x2: 2200, wall: '#e9e2cf', paper: 'tile', wainY: false, ceilKind: 'beam', ceil: '#3a3a4a', floor: 'checker', ends: { r: 'TENDER' }, endCol: '#cfc6b0', wain: '#3f9ea2', motes: '#fff0e0' });
    K.box({ x: 1658, y: 460, w: 26, h: 420, d: 200, z: zb + 90, col: COMETC3.woodDk, rough: 0.4 }); K.box(c3Brass({ x: 1658, y: 460, w: 30, h: 10, d: 204, z: zb + 90 })); K.box(c3Brass({ x: 1658, y: 52, w: 30, h: 10, d: 204, z: zb + 90 }));
    [[340, 0], [640, 1], [940, 2], [1240, 4]].forEach(([x, k]) => c3Painting(K, x + 18, 219, 36, 46, k, zb + 22));
    // five tables, each with exactly one lit candle
    [250, 550, 850, 1150, 1450].forEach((tx) => {
      const z = -70;
      c3Chair(K, tx - 100, 460, z, false); c3Chair(K, tx + 100, 460, z, true);
      K.cyl({ x: tx, y: 452, z, r: 7, h: 52, col: COMETC3.woodDk }); K.cyl({ x: tx, y: 460, z, r: 30, rt: 22, h: 8, col: COMETC3.woodDk });
      K.box({ x: tx, y: 438, w: 164, h: 40, d: 96, z, col: COMETC3.linen, r: 5, rough: 0.85 });
      K.box({ x: tx, y: 400, w: 158, h: 3, d: 90, z, col: '#e0a040', rough: 0.8 });
      K.box({ x: tx, y: 402, w: 150, h: 4, d: 98, z, col: '#fffdf6', r: 1.5, rough: 0.8 });
      for (const k of [-1, 1]) { K.cyl({ x: tx + k * 44, y: 398, z: z + 22, r: 15, h: 2.5, col: '#ffffff', rough: 0.2 }); K.torus({ x: tx + k * 44, y: 396.5, z: z + 22, r: 10, t: 1, rx: Math.PI / 2, col: '#62c6c9' }); K.box({ x: tx + k * 66, y: 398, w: 3, h: 1.5, d: 22, z: z + 22, col: '#c9c9d9', metal: 0.9, rough: 0.2 }); c3Bottle(K, tx + k * 24, 398, z - 18, '#dff0ff', 16); }
      c3Candle(K, tx, 398, z);
    });
    // Rook's cards (table 2), Gloam's ink pot, quill and four cocoa cups (table 4)
    for (let i = 0; i < 4; i++) K.box({ x: 520 + i * 12, y: 396, w: 12, h: 1.2, d: 16, z: -55, col: i % 2 ? '#ffffff' : '#e8524a', ry: -0.3 + i * 0.2 });
    K.box({ x: 1127, y: 398, w: 14, h: 14, d: 14, z: -80, col: COMETC3.ink, r: 3, rough: 0.2 });
    const q = K.box({ x: 1134, y: 386, w: 2, h: 30, d: 2, z: -80, col: '#efe6d0' }); q.rotation.z = -0.5;
    for (let i = 0; i < 4; i++) { K.lathe({ x: 1163 + i * 12, y: 398, z: -48, pts: [[0, 0], [4, 0], [5, -10], [0, -10]], col: '#a0623d', rough: 0.4 }); K.cyl({ x: 1163 + i * 12, y: 396, z: -48, r: 4.2, h: 1, col: '#4a2a1a' }); }
    // the galley: shelves of jars, utensils, hood, stove, hanging pans
    for (const [y, n] of [[170, 6], [240, 5]]) {
      K.box({ x: 1870, y, w: 300, h: 10, d: 44, z: zb + 30, col: COMETC3.wood, r: 2 });
      for (let i = 0; i < n; i++) { const col = ['#ffd25a', '#e8524a', '#4fb06a', '#ff8fb8', '#9b7bff', '#fff3d6'][i]; K.lathe({ x: 1745 + i * 48, y: y - 10, z: zb + 30, pts: [[0, 0], [14, 0], [15, -28], [10, -32], [0, -32]], col, rough: 0.12, metal: 0.2, cast: false }); K.cyl(c3Brass({ x: 1745 + i * 48, y: y - 42, z: zb + 30, r: 11, h: 6 })); }
    }
    c3RodX(K, 1700, 1760, 272, zb + 34, 2, c3Brass({}));
    for (let i = 0; i < 3; i++) { K.cyl({ x: 1708 + i * 16, y: 304, z: zb + 36, r: 1.4, h: 30, col: '#c9c9d9', metal: 0.9, rough: 0.2 }); K.sphere({ x: 1708 + i * 16, y: 308, z: zb + 36, r: 5, sy: 1.3, col: '#c9c9d9', metal: 0.9, rough: 0.2 }); }
    K.extrude({ pts: [[1930, 200], [2080, 200], [2060, 160], [1950, 160]], d: 90, z: zb + 60, col: '#8a8aa8', metal: 0.7, rough: 0.35 });
    K.box({ x: 2005, y: 160, w: 30, h: 100, d: 30, z: zb + 50, col: '#7a7a9a', metal: 0.7, rough: 0.35 });
    K.box({ x: 2005, y: 460, w: 130, h: 160, d: 90, z: zb + 60, col: '#3a3350', r: 6, metal: 0.4, rough: 0.4 });
    K.box({ x: 2005, y: 430, w: 98, h: 70, d: 4, z: zb + 106, col: '#221c35', r: 8 });
    K.box({ x: 2005, y: 420, w: 78, h: 22, d: 2, z: zb + 109, col: '#ff8c3c', glow: 3, cast: false });
    const fire = c3Glow(K, { x: 2005, y: 410, z: zb + 120, r: 90, col: '#ff9a4a', opacity: 0.6, emerg: false });
    c3Light(K, { x: 2005, y: 380, z: zb + 200, int: 1.4, dist: 380, col: '#ff9a50', emerg: false, flicker: true });
    for (let i = 0; i < 4; i++) K.cyl(c3Brass({ x: 1960 + i * 30, y: 300, z: zb + 60, r: 8, h: 3 }));
    K.box({ x: 2005, y: 300, w: 136, h: 8, d: 96, z: zb + 60, col: '#5a5272', metal: 0.5, r: 3 });
    K.lathe({ x: 1990, y: 296, z: zb + 60, pts: [[0, 0], [30, 0], [32, -36], [34, -38], [0, -38]], col: '#c9c9d9', metal: 0.85, rough: 0.25 });
    K.motes({ x1: 1980, x2: 2000, y1: 120, y2: 250, z1: zb + 60, z2: zb + 70, n: 14, size: 26, col: '#ffffff', kind: 'rise', add: false, opacity: 0.35 });
    const pans = K.group({ x: 0, y: 0, z: zb + 110, dynamic: true }), pl = [];
    K.into(pans, () => { c3RodX(K, 2050, 2180, 110, 0, 2.5, c3Brass({})); for (let i = 0; i < 3; i++) { const p = K.group({ x: 2070 + i * 40, y: 110 }); K.cyl({ parent: p, x: 0, y: 26, r: 1.5, h: 26, col: COMETC3.ink }); const d = K.cyl({ parent: p, x: 0, y: 40, r: 16 - i * 2, h: 4, col: '#c07a5a', metal: 0.8, rough: 0.3 }); d.rotation.x = Math.PI / 2; d.position.y = -40; pl.push(p); } });
    K.anim((t) => pl.forEach((p, i) => { p.rotation.z = Math.sin(t * 2 + i) * 0.06; }));
    // the galley worktop: behind the walking lane, so Chef and anyone walking through to the tender stay in full view.
    // (It used to stand in front of the lane at z 40..100 and hid the player up to the chin for 400px.)
    const gz = -74;
    K.box({ x: 1890, y: 460, w: 380, h: 44, d: 56, z: gz, col: COMETC3.wood, tex: 'planks', tile: 70, rough: 0.45 });
    for (let x = 1712; x < 2060; x += 76) K.box({ x: x + 32, y: 452, w: 60, h: 26, d: 3, z: gz + 29, col: shade(COMETC3.wood, 0.15), r: 3 });
    K.box({ x: 1890, y: 416, w: 392, h: 7, d: 62, z: gz, col: '#e9dcc0', rough: 0.7, r: 2 }); K.box(c3Brass({ x: 1890, y: 418, w: 394, h: 3, d: 2, z: gz + 31, rough: 0.5 }));
    for (const sf of [0, 1]) c3When(K, c3Merged(K, { x: 1730, y: 409, z: gz }, () => { K.cyl({ x: 0, y: 0, r: 24, rt: 22, h: 30, col: '#fff8ea', rough: 0.6 }); K.sphere({ x: 0, y: -30, r: 22, sy: sf ? 0.25 : 0.75, col: '#ffd8a8', rough: 0.7 }); }), () => getF('comet_souffle', 0) % 2 === sf);
    K.box({ x: 2030, y: 409, w: 70, h: 18, d: 40, z: gz, col: '#c9c9d9', metal: 0.6, rough: 0.5, r: 6 }); for (let i = 0; i < 3; i++) K.sphere({ x: 2011 + i * 18, y: 389, z: gz, r: 8, col: ['#e8524a', '#4fb06a', '#ffd25a'][i] });
    K.box({ x: 1930, y: 409, w: 80, h: 6, d: 40, z: gz, col: '#a0623d' }); for (let i = 0; i < 5; i++) K.sphere({ x: 1902 + i * 14, y: 399, z: gz, r: 6, sy: 0.6, col: ['#fff3d6', '#ff8fb8'][i % 2] });
    c3Fore(K, 0, 1640, 460, 2, '#14262a');
  },
});
// ===== The Sleeper Car: three compartment doors =====
function c3CompDoor(K, x, letter, who, zb) {
  const z = zb + 26;
  K.box({ x, y: 460, w: 116, h: 232, d: 30, z, col: '#2e1c30', r: 4, rough: 0.5 });
  K.box({ x, y: 460, w: 86, h: 214, d: 10, z: z + 14, col: '#8e5236', tex: 'planks', tile: 80, rough: 0.35, r: 2 });
  for (const [py, ph] of [[300, 60], [372, 70]]) { K.box({ x, y: py + ph, w: 64, h: ph, d: 4, z: z + 20, col: '#7a4428', r: 3, rough: 0.3 }); K.box(c3Brass({ x, y: py + ph - 4, w: 54, h: 2, d: 5, z: z + 21 })); }
  K.box({ x, y: 344, w: 18, h: 18, d: 3, z: z + 22, col: '#c98a5a', rough: 0.3 }).rotation.z = Math.PI / 4;
  K.box(c3Brass({ x: x + 30, y: 386, w: 12, h: 26, d: 4, z: z + 21, r: 2 })); K.sphere(c3Brass({ x: x + 30, y: 372, z: z + 25, r: 5 }));
  K.box(c3Brass({ x, y: 454, w: 76, h: 14, d: 3, z: z + 20 }));
  K.cyl(c3Brass({ x, y: 270, z: z + 18, r: 17, h: 4, seg: 24 })).rotation.x = Math.PI / 2;
  K.picture({ x, y: 270, z: z + 21, w: 26, h: 26, res: 4, alpha: true, key: 'c3door' + letter, draw(c, w, h) { c.fillStyle = '#ffd25a'; circ(c, w / 2, h / 2, 12.5); c.fill(); c.fillStyle = COMETC3.ink; c.font = '800 18px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(letter, w / 2, h / 2 + 1); } });
  c3Plate(K, { x, y: 219, z: z + 4, w: 96, h: 18, text: who, bg: '#fff8ea', fg: COMETC3.ink, size: 10 });
}
function c3Boots(K, x0, kind, z) {
  const s = 1.7, g = K.group({ x: x0, y: 460, z, s });
  if (kind === 'heels') { for (const k of [0, 18]) { K.box({ parent: g, x: k + 9, y: 0, w: 18, h: 9, d: 9, col: '#9b7bff', r: 3, rough: 0.3 }); K.box({ parent: g, x: k + 2, y: 0, w: 3, h: 12, d: 3, col: '#7a5ac8' }); K.box({ parent: g, x: k + 12, y: -6, w: 10, h: 8, d: 8, col: '#9b7bff', r: 3, rough: 0.3, rz: 0.4 }); } return g; }
  const col = kind === 'hob' ? '#8a5a35' : '#2a2238';
  for (const k of [0, 30]) {
    K.box({ parent: g, x: k + 8, y: -6, w: 16, h: 26, d: 14, col, r: 5, rough: kind === 'hob' ? 0.6 : 0.2, metal: kind === 'hob' ? 0 : 0.3 });
    K.box({ parent: g, x: k + 14, y: -1, w: 28, h: 13, d: 14, col, r: 5, rough: kind === 'hob' ? 0.6 : 0.2 });
    K.box({ parent: g, x: k + 14, y: 0, w: 30, h: 3, d: 15, col: kind === 'hob' ? '#5a3a20' : '#7a5ac8', glow: kind === 'hob' ? 0 : 1.4, emissive: '#b090ff' });
    if (kind === 'hob') for (let i = 0; i < 3; i++) K.sphere({ parent: g, x: k + 5 + i * 9, y: -1, z: 7.5, r: 1.6, col: '#c9c9d9', metal: 0.9 });
  }
  if (kind !== 'hob') K.motes({ x1: x0, x2: x0 + 90, y1: 450, y2: 460, z1: z - 10, z2: z + 14, n: 10, size: 7, col: '#d9c8ff', kind: 'float' });
  return g;
}
c3Patch('comet_sleeper', {
  ...c3Common(), floorZ: [-240, 340],
  set3d(K) {
    c3Begin(this);
    c3World(K, { kind: 'dusk', hz: 270, moon: [560, 170, 0.9], comet: [200, 160] });
    const zb = -230;
    c3Car(K, { x2: 2000, wall: '#3f3a7a', paper: 'stripe', ceil: '#2a2550', wain: '#2f2550', curtain: '#9b7bff', wins: [[150, 130], [570, 140], [1010, 140], [1450, 140]], winY: 120, winH: 140, wainY: 340, lamps: [400, 850, 1300], rug: ['#2f2a62', '#c9a24a'], ends: { l: 'BAGGAGE', r: 'LOUNGE' } });
    c3CompDoor(K, 400, 'A', 'Duchess M.V.', zb); c3CompDoor(K, 850, 'B', 'Prof. O. Quibble', zb); c3CompDoor(K, 1300, 'C', 'Mr. T. Wickery', zb);
    c3Painting(K, 512, 188, 52, 40, 0, zb + 22); c3Painting(K, 961, 188, 46, 40, 1, zb + 22); c3Painting(K, 1407, 188, 46, 40, 4, zb + 22);
    c3Plate(K, { x: 508, y: 300, z: zb + 26, w: 70, h: 18, text: 'QUIET PLEASE', size: 10 });
    c3Boots(K, 446, 'heels', -110); c3Boots(K, 884, 'hob', -110); c3Boots(K, 1334, 'boots', -110);
    // umbrella stand, fern
    K.cyl(c3Brass({ x: 615, y: 460, z: zb + 60, r: 16, h: 60, metal: 0.8 }));
    [['#e8524a', -6], ['#4a7bd8', 2], [COMETC3.ink, 9]].forEach(([col, dx]) => { const u = K.cyl({ x: 615 + dx, y: 456, z: zb + 60, r: 5, rt: 2, h: 96, col }); u.rotation.z = dx * 0.02; K.torus({ x: 619 + dx, y: 360, z: zb + 60, r: 5, t: 1.6, arc: Math.PI, col: COMETC3.woodDk }); });
    c3Fern(K, 1080, 460, zb + 70, 0.85);
    // brass luggage rack (a platform at y 238) with Ozzie's cases
    for (const zz of [-36, 36]) c3RodX(K, 1500, 1900, 236, zz, 4, c3Brass({}));
    for (let x = 1510; x < 1900; x += 26) c3RodZ(K, x, 238, -40, 40, 1.8, c3Brass({}));
    for (const bx of [1520, 1700, 1880]) { c3RodZ(K, bx, 240, zb + 20, -36, 3, c3Brass({})); for (const zz of [-36, 36]) K.cyl(c3Brass({ x: bx, y: 236, z: zz, r: 2, h: 172 })); }
    c3Suitcase(K, 1540, 236, 70, 40, '#e8524a', -14, 44, '#7a2a3e'); c3Suitcase(K, 1720, 236, 80, 46, '#4fb06a', -14, 44);
    K.cyl({ x: 1645, y: 236, z: -14, r: 25, h: 28, col: '#ff8fb8', rough: 0.5 }); K.cyl({ x: 1645, y: 208, z: -14, r: 27, h: 5, col: shade('#ff8fb8', -0.15) });
    // the wobbly stack of cases (a platform at y 372)
    c3Suitcase(K, 1770, 460, 120, 50, '#62c6c9', -60, 70, '#2f7a7a'); c3Suitcase(K, 1784, 410, 96, 38, '#ffd25a', -60, 62);   // behind the walking lane (they stood across it, hiding the player at the lounge door)
    c3Suitcase(K, 1640, 460, 70, 40, '#8a5a35', -84, 44);
    c3Fore(K, 0, 2000, 460, 3, '#1a1636');
  },
  over2d(c) {
    if (!has('comet_record') && F('comet_theft')) {
      c.font = '800 30px Sniglet, Nunito, sans-serif'; c.textAlign = 'center';
      for (let i = 0; i < 3; i++) { const k = (T * 0.4 + i / 3) % 1; c.globalAlpha = Math.sin(k * Math.PI); c.fillStyle = '#fff3d6'; c.strokeStyle = INK; c.lineWidth = 4; const t = i === 1 ? 'Z' : 'z'; const x = 1330 + k * 40 + Math.sin(k * 8) * 6, y = 250 - k * 70; c.strokeText(t, x, y); c.fillText(t, x, y); }
      c.globalAlpha = 1;
    }
  },
});
// ===== Compartments A, B and C =====
function c3Cabin(K, sc, wall, paper, curtain, rug) {
  c3Begin(sc);
  c3World(K, { kind: 'dusk', hz: 262, moon: [560, 160, 0.95], comet: [430, 150] });
  const zb = -200;
  c3Car(K, { x2: 960, zb, wall, paper, wain: shade(wall, -0.35), curtain, wins: [[380, 180]], winY: 130, winH: 150, lamps: [250, 720], wainY: 350, rug, rugZ: [-150, 60], ends: { l: null, r: null } });
  // the door you came in by
  K.box({ x: 66, y: 460, w: 116, h: 232, d: 30, z: zb + 26, col: '#2e1c30', r: 4 });
  K.box({ x: 66, y: 460, w: 86, h: 214, d: 10, z: zb + 40, col: '#8e5236', tex: 'planks', tile: 80, rough: 0.35 });
  for (const [py, ph] of [[300, 60], [372, 70]]) K.box({ x: 66, y: py + ph, w: 64, h: ph, d: 4, z: zb + 46, col: '#7a4428', r: 3 });
  K.sphere(c3Brass({ x: 96, y: 372, z: zb + 50, r: 5 }));
  return zb;
}
function c3Bunk(K, x, w, col, z, o = {}) {
  K.box({ x: x + w / 2, y: 460, w, h: 100, d: 100, z, col: COMETC3.wood, tex: 'planks', tile: 80, rough: 0.4 });
  for (let px = x + 16; px < x + w - 30; px += 70) K.box({ x: px + 28, y: 444, w: 56, h: 64, d: 3, z: z + 50, col: shade(COMETC3.wood, 0.12), r: 3 });
  K.box({ x: x + w / 2, y: 368, w: w - 12, h: 32, d: 92, z, col: o.mattress || '#fff8ea', r: 10, rough: 0.9 });
  if (o.blanket !== false) K.box({ x: x + w / 2 + 30, y: 364, w: w - 70, h: 26, d: 96, z, col, r: 10, rough: 0.95 });
  K.box({ x: x + 46, y: 340, w: 70, h: 24, d: 60, z: z - 10, col: '#fff8ea', r: 11, rough: 0.9 });
  // the upper bunk, posts, rail and ladder
  K.box({ x: x + w / 2, y: 206, w, h: 16, d: 100, z, col: COMETC3.wood, r: 3 }); K.box({ x: x + w / 2, y: 190, w: w - 12, h: 20, d: 90, z, col: shade(col, 0.2), r: 8, rough: 0.9 });
  c3RodX(K, x + 8, x + w - 8, 204, z + 52, 2, c3Brass({}));
  for (const px of [x, x + w]) { K.box({ x: px, y: 460, w: 12, h: 300, d: 12, z: z + 44, col: COMETC3.woodDk }); K.sphere(c3Brass({ x: px, y: 156, z: z + 44, r: 7 })); }
  for (const lx of [x + w - 34, x + w - 18]) K.cyl(c3Brass({ x: lx, y: 336, z: z + 56, r: 2, h: 130 }));
  for (let y = 226; y < 336; y += 22) c3RodX(K, x + w - 36, x + w - 16, y, z + 56, 1.6, c3Brass({}));
}
c3Patch('comet_cabinA', {
  ...c3Common(), floorZ: [-210, 340],
  set3d(K) {
    const zb = c3Cabin(K, this, '#7a2a4a', 'damask', '#ff8fb8', ['#6a2448', '#ffb0d0']);
    c3Painting(K, 828, 193, 56, 66, 4, zb + 22);
    c3Bunk(K, 120, 230, '#b0405a', -110);
    for (let i = 0; i < 3; i++) K.box({ x: 168 + i * 66, y: 174, w: 56, h: 22, d: 50, z: -110, col: ['#ff8fb8', '#fff0f6', '#ffd25a'][i], r: 10, rough: 0.9 });
    // bed skirt: something sparkles under there
    K.box({ x: 235, y: 460, w: 226, h: 64, d: 6, z: -56, col: '#ff8fb8', rough: 0.95 });
    for (let x = 130; x < 344; x += 18) K.cyl({ x, y: 460, z: -53, r: 4, h: 64, col: '#f07aa8', rough: 0.95 });
    K.box({ x: 235, y: 400, w: 230, h: 8, d: 10, z: -53, col: '#ffb0d0', r: 3 });
    // vanity, oval mirror, jars and cucumber slices
    K.box({ x: 695, y: 460, w: 150, h: 100, d: 70, z: zb + 50, col: '#fff0f6', r: 5, rough: 0.5 });
    for (const dy of [376, 412]) { K.box({ x: 695, y: dy + 28, w: 126, h: 28, d: 3, z: zb + 86, col: '#ffe4ee', r: 3 }); K.sphere(c3Brass({ x: 695, y: dy + 14, z: zb + 88, r: 3 })); }
    K.box(c3Brass({ x: 695, y: 360, w: 166, h: 12, d: 80, z: zb + 50, r: 4 }));
    const mf = K.torus(c3Brass({ x: 695, y: 270, z: zb + 26, r: 46, t: 6, seg: 40 })); mf.scale.y = 1.3;
    const mr = K.cyl({ x: 0, y: 0, r: 42, h: 2, col: '#dfefff', metal: 1, rough: 0.05, seg: 32 }); mr.rotation.x = Math.PI / 2; mr.scale.z = 1.3; mr.position.set(695, -270, zb + 24);
    K.box({ x: 653, y: 352, w: 26, h: 26, d: 22, z: zb + 50, col: '#7dd87a', r: 6 }); K.box({ x: 684, y: 352, w: 16, h: 18, d: 16, z: zb + 50, col: '#ff8fb8', r: 3 }); c3Bottle(K, 716, 352, zb + 50, '#9b7bff', 26);
    for (let i = 0; i < 4; i++) K.cyl({ x: 742 + (i % 2) * 14, y: 352 - (i >> 1) * 3, z: zb + 60 + (i >> 1) * 8, r: 7, h: 3, col: '#9ddf8a' });
    // feather boa on a hook, hatbox tower
    K.sphere(c3Brass({ x: 592, y: 150, z: zb + 20, r: 4 }));
    for (let i = 0; i < 14; i++) { const t = i / 13; K.sphere({ x: 592 + Math.sin(t * 6) * 6, y: 154 + t * 120, z: zb + 28, r: 8, col: i % 2 ? '#ff8fb8' : '#ffb0d0', rough: 1, ico: 1 }); }
    for (const [y, w, col] of [[460, 90, '#ff8fb8'], [404, 76, '#62c6c9'], [356, 64, '#ffd25a']]) { K.cyl({ x: 870, y, z: zb + 70, r: w / 2, h: 52, col, rough: 0.6 }); K.cyl({ x: 870, y: y - 46, z: zb + 70, r: w / 2 + 3, h: 8, col: shade(col, -0.15) }); }
    // Sir Fluffington's basket (empty until he's back)
    c3When(K, c3Merged(K, { x: 560, y: 452, z: -50 }, () => { K.lathe({ x: 0, y: 0, pts: [[0, 0], [30, 0], [40, -16], [38, -18], [0, -10]], col: '#c98a5a', rough: 0.9 }); K.cyl({ x: 0, y: -10, r: 32, h: 4, col: '#ff8fb8', rough: 1 }); }), () => true);
    c3Fore(K, 0, 960, 460, 5, '#2a1022');
  },
});
c3Actor('comet_cabinA', 'Sir Fluffington').model3d = (K) => c3Ferret(K, true);
function c3Ferret(K, sleeping) {
  const g = K.group({ x: 0, y: 0, z: 10, dynamic: true });
  K.sphere({ parent: g, x: -4, y: -13, r: 28, sy: 0.45, sz: 0.55, col: '#fff8f0', rough: 1 });
  for (let i = 0; i < 4; i++) K.sphere({ parent: g, x: -32 - i * 8, y: -10 - i * 2, r: 10 - i, col: '#fffdf8', rough: 1 });
  const hd = K.group({ parent: g, x: 24, y: -16 });
  K.sphere({ parent: hd, x: 0, y: 0, r: 13, col: '#fff8f0', rough: 1 });
  for (const k of [-1, 1]) { K.sphere({ parent: hd, x: -2, y: -11, z: k * 7, r: 4, col: '#ffd0dc' }); K.sphere({ parent: hd, x: 9, y: -2, z: k * 5, r: sleeping ? 1.2 : 2.6, sy: sleeping ? 0.4 : 1, col: COMETC3.ink }); }
  K.sphere({ parent: hd, x: 13, y: 3, z: 0, r: 2.4, col: '#ff8fb8' });
  if (!sleeping) { K.torus(c3Brass({ parent: hd, x: 10, y: -2, z: 6, r: 4, t: 0.8, ry: Math.PI / 2 })); }
  return (t) => { const b = Math.sin(t * (sleeping ? 2 : 6)); g.scale.set(1, 1 + b * 0.03, 1); hd.rotation.z = sleeping ? 0.1 : Math.sin(t * 3) * 0.15; };
}
c3Patch('comet_cabinB', {
  ...c3Common(), floorZ: [-210, 340],
  set3d(K) {
    const zb = c3Cabin(K, this, '#2f4a7a', 'stripe', '#62c6c9', ['#22305a', '#62c6c9']);
    for (const [x, y, r] of [[160, 136, -0.05], [250, 168, 0.06]]) K.picture({ x, y, z: zb + 26, w: 84, h: 68, res: 3, rz: -r, key: 'c3chart' + x, draw(g, w, h) { rr(g, 0, 0, w, h, 3); fs(g, '#e8d8b0', 2); rr(g, 3, 3, w - 6, h - 6, 3); fs(g, '#1a2050'); g.strokeStyle = 'rgba(255,240,180,.35)'; g.lineWidth = 1; for (let i = 1; i < 4; i++) { g.beginPath(); g.arc(w / 2, h / 2, i * 9, 0, TAU); g.stroke(); } g.fillStyle = '#fff3d6'; for (let i = 0; i < 9; i++) { star(g, 10 + M3.hsh(i + x) * (w - 20), 10 + M3.hsh(i * 3 + x) * (h - 20), 2.6, 1); g.fill(); } g.strokeStyle = 'rgba(255,230,160,.7)'; g.beginPath(); for (let i = 0; i < 5; i++) g.lineTo(14 + i * 14, 20 + M3.hsh(i * 7 + x) * 30); g.stroke(); } });
    // the desk-bed (its top is a platform at y 336)
    K.box({ x: 500, y: 460, w: 220, h: 114, d: 100, z: -60, col: COMETC3.wood, tex: 'planks', tile: 80, rough: 0.4 });
    K.box({ x: 500, y: 346, w: 212, h: 10, d: 96, z: -60, col: '#4a7bd8', r: 4, rough: 0.95 });
    K.box({ x: 500, y: 336, w: 214, h: 6, d: 98, z: -60, col: '#4a7bd8', r: 3, rough: 0.95 });
    for (let x = 410; x < 600; x += 24) K.box({ x, y: 333, w: 3, h: 1, d: 60, z: -60, col: COMETC3.gold, ry: 0.4 });
    // telescope case with an empty lens slot, and tiny paw prints across the blanket
    K.box({ x: 495, y: 333, w: 130, h: 26, d: 40, z: -88, col: '#8a5a35', r: 6 });
    K.box({ x: 495, y: 309, w: 112, h: 4, d: 30, z: -88, col: '#7a1a3a', rough: 1 }); K.cyl({ x: 535, y: 309, z: -82, r: 7, h: 2, col: COMETC3.ink });
    for (let i = 0; i < 4; i++) { K.sphere({ x: 562 + i * 16, y: 333, z: -50 + i * 8, r: 4, sy: 0.15, col: '#ffffff' }); for (const k of [-1, 1]) K.sphere({ x: 559 + i * 16 + k * 3, y: 333, z: -55 + i * 8, r: 1.6, sy: 0.2, col: '#ffffff' }); }
    // chalkboard
    K.box({ x: 745, y: 370, w: 190, h: 110, d: 8, z: zb + 26, col: COMETC3.wood, r: 4 });
    K.picture({ x: 745, y: 315, z: zb + 31, w: 170, h: 90, res: 3, key: 'c3chalkB', draw(g, w, h) { g.fillStyle = '#2a4a3a'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.07)'; for (let i = 0; i < 6; i++) { ell(g, 20 + M3.hsh(i) * 130, 20 + M3.hsh(i + 3) * 60, 20, 5, 0.2); g.fill(); } g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 2; g.beginPath(); for (let i = 0; i < 12; i++) { const a = i * TAU / 12 - Math.PI / 2, d = i % 2 ? 14 : 20; g.lineTo(45 + Math.cos(a) * d, 40 + Math.sin(a) * d); } g.closePath(); g.stroke(); g.font = '700 13px Nunito, sans-serif'; g.fillStyle = 'rgba(255,255,255,.9)'; g.textAlign = 'left'; g.fillText('7.3 in.!!', 85, 30); g.fillText('comet??', 85, 52); g.fillText('★ = ★', 85, 74); } });
    K.box({ x: 745, y: 370, w: 178, h: 6, d: 14, z: zb + 34, col: COMETC3.woodDk }); K.box({ x: 697, y: 364, w: 14, h: 4, d: 4, z: zb + 38, col: '#ffffff' });
    // the high shelf: books and a little orrery
    for (let b = 0; b < 5; b++) K.box({ x: 666 + b * 14, y: 226, w: 11, h: 30, d: 34, z: -40, col: ['#b0405a', '#4a7bd8', '#ffd25a', '#4fb06a', '#9b7bff'][b], rough: 0.7 });
    const orr = K.group({ x: 800, y: 200, z: -40, dynamic: true }); K.sphere(c3Brass({ parent: orr, x: 0, y: 0, r: 12, col: '#ffd25a', glow: 0.6, emissive: '#ffb030' })); K.torus(c3Brass({ parent: orr, x: 0, y: 0, r: 26, t: 1.2, rx: Math.PI / 2 }));
    const pl = K.sphere({ parent: orr, x: 26, y: 0, r: 4, col: '#62c6c9' }); K.cyl(c3Brass({ x: 800, y: 226, z: -40, r: 2, h: 14 }));
    K.anim((t) => { pl.position.set(Math.cos(t) * 26, 0, Math.sin(t) * 26); });
    // globe, book stack, brass instrument
    K.cyl({ x: 160, y: 460, z: -100, r: 20, h: 8, col: '#8a5a35' }); K.torus(c3Brass({ x: 160, y: 420, z: -100, r: 26, t: 2, arc: Math.PI * 1.3, rz: -0.6 }));
    const gl = K.sphere({ x: 160, y: 420, z: -100, r: 22, col: '#4a8ac8', rough: 0.4 }); K.when(gl, () => true); K.anim((t) => { gl.rotation.y = t * 0.4; });
    for (let i = 0; i < 5; i++) K.box({ x: 345 - (i % 2) * 4, y: 458 - i * 10, w: 54, h: 10, d: 40, z: -120, col: ['#b0405a', '#2f5f9a', '#d9ae55', '#4fb06a', '#7a4527'][i], r: 2 });
    K.box({ x: 250, y: 460, w: 60, h: 60, d: 50, z: zb + 60, col: '#8a5a35', r: 4 }); K.cyl(c3Brass({ x: 250, y: 384, z: zb + 60, r: 20, h: 6 })).rotation.x = Math.PI / 2;
    c3Fore(K, 0, 960, 460, 6, '#121a30');
  },
});
// the high shelf in compartment B: a proper wall shelf with brackets
SCENES.comet_cabinB.plats[1].model3d = (K, p) => { K.box({ x: p.w / 2, y: 14, w: p.w, h: 14, d: 84, z: -20, col: COMETC3.wood, tex: 'planks', tile: 80, r: 3, rough: 0.4 }); for (const x of [16, p.w - 16]) { const b = K.extrude({ pts: [[x - 4, 14], [x + 4, 14], [x + 4, 64], [x - 4, 30]], d: 50, z: -40, col: COMETC3.woodDk }); b.rotation.y = 0; } };
c3Patch('comet_cabinC', {
  ...c3Common(), floorZ: [-210, 340],
  set3d(K) {
    const zb = c3Cabin(K, this, '#7a5a2a', 'stripe', '#ffd25a', ['#5a3a1a', '#ffd25a']);
    c3Bunk(K, 150, 240, '#a0623d', -110, { blanket: false });
    // the "sleeper": a breathing lump... or three pillows and a nightcap
    const lump = K.group({ x: 270, y: 352, z: -100, dynamic: true });
    K.sphere({ parent: lump, x: 0, y: 0, r: 90, sy: 0.3, sz: 0.5, col: '#a0623d', rough: 0.95 });
    K.cone({ parent: lump, x: -70, y: -10, r: 14, h: 34, col: '#e8524a', rz: 0.9 });
    c3When(K, lump, () => !F('comet_lump_seen'));
    K.anim((t) => { if (!has('comet_record')) lump.scale.y = 1 + Math.sin(t * 2.6) * 0.12; else lump.scale.y = 1; });
    c3When(K, c3Merged(K, { x: 0, y: 0, z: -100 }, () => { for (let i = 0; i < 3; i++) K.box({ x: 218 + i * 62, y: 352 - (i % 2) * 6, w: 56, h: 30, d: 50, col: '#fff8ea', r: 12, rough: 0.9 }); K.cone({ x: 206, y: 336, r: 13, h: 30, col: '#e8524a', rz: 0.7 }); K.box({ x: 290, y: 362, w: 200, h: 10, d: 90, col: '#a0623d', r: 4 }); }), () => F('comet_lump_seen'));
    // coat and long muffler on the hook
    K.sphere(c3Brass({ x: 772, y: 150, z: zb + 22, r: 4 }));
    K.extrude({ pts: [[772, 152], [732, 175], [736, 300], [810, 300], [814, 175]], d: 26, z: zb + 36, col: '#6a5a4a', bevel: 4 });
    for (const by of [190, 220, 250]) K.sphere(c3Brass({ x: 778, y: by, z: zb + 54, r: 3 }));
    for (let y = 160; y < 290; y += 16) K.box({ x: 759, y: y + 16, w: 12, h: 16, d: 8, z: zb + 54, col: (y / 16) % 2 ? '#e8524a' : '#ffd25a' });
    // lamp-oil can, lantern crates, the poster
    K.box({ x: 881, y: 460, w: 30, h: 50, d: 24, z: zb + 60, col: '#4a7a5a', r: 4, metal: 0.3 }); K.cyl({ x: 881, y: 410, z: zb + 60, r: 4, h: 12, col: '#8a8aa8', metal: 0.7 });
    c3Plate(K, { x: 881, y: 434, z: zb + 73, w: 22, h: 12, text: 'OIL', bg: COMETC3.gold, fg: COMETC3.ink, size: 8, frame: false });
    for (const [x, y] of [[700, 460], [790, 460], [745, 400]]) { K.box({ x, y, w: 88, h: 60, d: 60, z: zb + 64, col: '#c68b52', tex: 'planks', tile: 50, r: 3 }); K.picture({ x, y: y - 30, z: zb + 95, w: 30, h: 22, alpha: true, res: 3, key: 'c3moth', draw(c, w, h) { cometMothLogo(c, w / 2, h / 2, 0.75, '#5a3018'); } }); }
    c3Art(K, { x: 594, y: 114, w: 132, h: 162, z: zb + 24, key: 'mothposter', alpha: false, draw(g) { rr(g, 596, 116, 128, 158, 4); fs(g, '#d9ae55', 2); rr(g, 600, 120, 120, 150, 4); fs(g, '#221c35', 2.5); cometFan(g, 660, 230, 70, 12, 'rgba(255,210,90,.25)', Math.PI, TAU); cometLantern(g, 660, 230, 1.4, false); cometMothLogo(g, 660, 150, 0.9); g.font = '800 11px Nunito, sans-serif'; g.fillStyle = '#ffd25a'; g.textAlign = 'center'; g.fillText('MOTHLIGHT', 660, 248); g.fillText('LANTERNS', 660, 262); } });
    c3Fore(K, 0, 960, 460, 7, '#2a1a0a');
  },
  over2d(c) {
    if (has('comet_record')) return;
    const a = c3Actor('comet_cabinC', 'Gramophone'), k = (T * 0.5) % 1;
    c.font = '800 16px Sniglet, Nunito, sans-serif'; c.fillStyle = '#fff3d6'; c.strokeStyle = INK; c.lineWidth = 4; c.textAlign = 'center'; c.globalAlpha = Math.sin(k * Math.PI);
    c.strokeText('snore~', a.x - 40 - k * 30, a.y - 170 - k * 30); c.fillText('snore~', a.x - 40 - k * 30, a.y - 170 - k * 30); c.globalAlpha = 1;
  },
});
c3Actor('comet_cabinC', 'Gramophone').model3d = function (K) {
  K.box({ x: 0, y: 0, w: 72, h: 70, d: 64, z: -30, col: COMETC3.wood, tex: 'planks', tile: 60, r: 4, rough: 0.35 });
  K.box({ x: 0, y: -8, w: 60, h: 56, d: 3, z: 3, col: '#5a3018', r: 3 });
  K.box({ x: 0, y: -70, w: 84, h: 12, d: 72, z: -30, col: COMETC3.woodLt, r: 4, rough: 0.3 });
  const rec = K.group({ x: 0, y: -84, z: -30, dynamic: true });
  K.cyl({ parent: rec, x: 0, y: 0, r: 30, h: 2, col: '#1c1626', rough: 0.2, metal: 0.3, seg: 32 }); K.cyl({ parent: rec, x: 0, y: -0.5, r: 9, h: 2.4, col: '#ff8fb8' });
  K.cyl(c3Brass({ x: 26, y: -82, z: -14, r: 2, h: 10 }));
  const arm = K.box(c3Brass({ x: 16, y: -91, w: 26, h: 3, d: 3, z: -14 })); arm.rotation.y = 0.5;
  // the horn
  const horn = K.group({ x: 22, y: -100, z: -30 });
  K.cyl(c3Brass({ parent: horn, x: 0, y: 12, r: 3, h: 24 }));
  const hm = K.lathe(c3Brass({ parent: horn, x: 0, y: 0, pts: [[3, 0], [6, -24], [14, -52], [30, -70], [44, -76]], seg: 24, side: THREE.DoubleSide, rough: 0.25 })); hm.rotation.z = 0.85; hm.position.set(0, 0, 0);
  return (t) => { rec.visible = !has('comet_record'); rec.rotation.y = t * 3.4; };
};
c3Actor('comet_cabinC', 'Sample Case').model3d = function (K) {
  K.box({ x: 0, y: 0, w: 100, h: 36, d: 50, z: -10, col: '#5a3a2a', r: 5, rough: 0.5 });
  K.box({ x: 0, y: -32, w: 92, h: 4, d: 42, z: -10, col: '#b0405a', rough: 1 });
  const lid = K.box({ x: 0, y: -36, w: 100, h: 6, d: 50, z: -10, col: '#6a4a3a', r: 3 }); lid.position.set(0, 50, -38); lid.rotation.x = -1.2;
  c3Lantern(K, -22, -32, -6, 0.55); c3Lantern(K, 0, -32, -6, 0.55);
  K.box({ x: 23, y: -32, w: 16, h: 22, d: 8, z: -2, col: '#4a4a5a', r: 4, rough: 0.9 }); K.box({ x: 23, y: -50, w: 12, h: 8, d: 7, z: -2, col: '#4a4a5a', r: 3, rough: 0.9 });
  const tag = K.picture({ x: 22, y: -58, z: 14, w: 34, h: 12, res: 4, dynamic: true, key: 'c3oneglove', draw(c, w, h) { rr(c, 0, 0, w, h, 2); fs(c, '#fff8ea'); c.fillStyle = '#7a2a3e'; c.font = '800 8px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('1 glove?', w / 2, h / 2 + 0.5); } });
  return () => { tag.visible = !F('comet_glove_matched'); };
};

// ===== The Tender: a glittering mountain of starcoal =====
function c3Gauge(K, x, y, z, r, o = {}) {
  { const b = K.cyl(c3Brass({ x: 0, y: 0, r: r + 4, h: 6, seg: 24 })); b.rotation.x = Math.PI / 2; b.position.set(x, -y, z); }
  const face = K.picture({ x, y, z: z + 3.2, w: r * 2, h: r * 2, res: 4, alpha: true, key: 'c3gauge' + r, draw(c, w, h) { c.fillStyle = '#fff8ea'; circ(c, w / 2, h / 2, w / 2 - 0.5); c.fill(); c.strokeStyle = INK; c.lineWidth = 1.2; for (let i = 0; i < 9; i++) { const a = Math.PI * 0.8 + i * Math.PI * 1.4 / 8; c.beginPath(); c.moveTo(w / 2 + Math.cos(a) * w * 0.33, h / 2 + Math.sin(a) * h * 0.33); c.lineTo(w / 2 + Math.cos(a) * w * 0.44, h / 2 + Math.sin(a) * h * 0.44); c.stroke(); } c.strokeStyle = '#e8524a'; c.lineWidth = 3; c.beginPath(); c.arc(w / 2, h / 2, w * 0.38, Math.PI * 1.9, Math.PI * 2.2); c.stroke(); } });
  const nd = K.group({ x, y, z: z + 4.5, dynamic: true }); K.box({ parent: nd, x: 0, y: 2, w: 2.4, h: r * 0.85, d: 1.2, col: '#e8524a', cast: false }); K.sphere({ parent: nd, x: 0, y: 0, r: 2.5, col: COMETC3.ink });
  K.anim((t) => { nd.rotation.z = -(o.ang ? o.ang(t) : -0.8 + Math.sin(t * 0.7 + x) * 0.25); });
  return face;
}
function c3Valve(K, x, y, z, r, col = '#e8524a') {
  const g = K.group({ x, y, z }); const t = K.torus({ parent: g, x: 0, y: 0, r, t: 2.6, col, metal: 0.4, rough: 0.4 });
  for (let i = 0; i < 4; i++) { const s = K.box({ parent: g, x: 0, y: r, w: 2.5, h: r * 2, d: 2.5, col }); s.position.y = 0; s.rotation.z = i * Math.PI / 4 + 0.3; }
  K.sphere(c3Brass({ parent: g, x: 0, y: 0, z: 2, r: 3.5 })); return g;
}
const C3_TENDER = [[430, 560], [450, 480], [610, 480], [610, 400], [745, 400], [745, 320], [1140, 320], [1140, 400], [1275, 400], [1275, 480], [1420, 480], [1450, 560]];
function c3LedgeTop(x) { for (let i = 0; i < C3_TENDER.length - 1; i++) { const [a, ay] = C3_TENDER[i], [b, by] = C3_TENDER[i + 1]; if (x >= a && x <= b) return a === b ? Math.min(ay, by) : lerp(ay, by, (x - a) / (b - a)); } return 560; }
c3Patch('comet_tender', {
  ...c3Common(), floorZ: [-240, 340],
  set3d(K) {
    c3Begin(this);
    c3World(K, { kind: 'dusk', hz: 270, moon: [200, 180, 0.8], comet: [820, 170] });
    const zb = -230;
    c3Car(K, { x2: 1800, fl: 560, wall: '#363a5e', paper: 'rivet', ceil: '#2a2a44', wain: '#2a2a40', trim: '#8a8aa8', frameCol: '#5a5a7a', wins: [[110, 120], [1560, 130]], winY: 170, winH: 150, lamps: [300, 1470], wainY: 470, ceilKind: 'beam', floor: 'plate', ends: { l: 'DINING', r: 'ENGINE' }, endCol: '#2a2a44', motes: '#d2c8ff' });
    // copper steam pipes, flanges, gauges and valves
    const cu = { col: '#b07a4a', metal: 0.8, rough: 0.3 };
    c3RodX(K, 0, 1800, 210, zb + 34, 9, cu);
    for (let x = 100; x < 1800; x += 200) c3RodX(K, x - 9, x + 9, 210, zb + 34, 13, c3Brass({}));
    c3RodX(K, 0, 840, 150, zb + 30, 5, { col: '#7a7a9a', metal: 0.7, rough: 0.35 }); c3RodX(K, 1020, 1800, 150, zb + 30, 5, { col: '#7a7a9a', metal: 0.7, rough: 0.35 });
    for (const vx of [300, 1470]) { K.cyl({ x: vx, y: 236, z: zb + 34, r: 5, h: 26, ...cu }); c3Gauge(K, vx, 250, zb + 36, 15, { ang: (t) => (cometEmergency() ? 0.6 : -0.8) + Math.sin(t * 0.7 + vx) * 0.25 }); }
    for (const vx of [520, 1300]) c3Valve(K, vx, 150, zb + 40, 12);
    c3Plate(K, { x: 380, y: 300, z: zb + 26, w: 96, h: 22, text: 'MIND THE STEAM', bg: COMETC3.gold, fg: COMETC3.ink, size: 10 });
    c3Plate(K, { x: 1420, y: 300, z: zb + 26, w: 104, h: 22, text: 'NO NAKED FLAMES', bg: '#e8524a', fg: COMETC3.cream, size: 10 });
    // the coal hatch, the hook that tore the glove, chains
    K.box({ x: 930, y: 244, w: 148, h: 128, d: 14, z: zb + 20, col: '#3a3a5a', r: 6, metal: 0.5 });
    K.box({ x: 930, y: 206, w: 108, h: 70, d: 6, z: zb + 26, col: '#16122a' });
    K.box({ x: 930, y: 150, w: 100, h: 8, d: 4, z: zb + 30, col: '#a08cff', glow: 1.2, cast: false });
    c3Plate(K, { x: 930, y: 104, z: zb + 28, w: 110, h: 18, text: 'STARCOAL HATCH', size: 10 });
    K.cyl({ x: 1060, y: 262, z: zb + 40, r: 2.5, h: 44, col: '#a9a9c0', metal: 0.8 }); K.torus({ x: 1052, y: 262, z: zb + 40, r: 8, t: 2.5, arc: Math.PI, rz: Math.PI, col: '#a9a9c0', metal: 0.8 });
    for (const cx of [640, 1200]) for (let y = 100; y < 190; y += 9) K.torus({ x: cx, y, z: zb + 60, r: 3, t: 1, ry: (y / 9) % 2 ? Math.PI / 2 : 0, col: '#6a6a8a', metal: 0.7 });
    // the starcoal bunker: a stepped heap (its ledges are the platforms) covered in faceted lumps
    K.extrude({ pts: C3_TENDER, d: 200, z: -150, col: '#2a2050', rough: 0.7, metal: 0.2 });
    const rocks = [];
    for (let i = 0; i < 260; i++) { const x = 440 + M3.hsh(i * 1.37) * 1000, top = c3LedgeTop(x), r = 7 + M3.hsh(i * 5.1) * 12, y = top + r * 0.9 + M3.hsh(i * 2.91) * (560 - top - r); if (y > 566) continue; rocks.push([x, y, -58 + M3.hsh(i * 7) * 16, r]); }
    for (let i = 0; i < 90; i++) { const x = 445 + M3.hsh(i * 3.7) * 1000, top = c3LedgeTop(x), r = 6 + M3.hsh(i) * 7; rocks.push([x, top + r * 0.45, -230 + M3.hsh(i * 9) * 160, r]); }
    for (let i = 0; i < 40; i++) rocks.push([400 + M3.hsh(i * 2.2) * 1100, 560 - 4, 40 + M3.hsh(i * 4.4) * 140, 5 + M3.hsh(i) * 6]);
    { const T3 = THREE, geo = M3.geo('c3rock', () => new T3.IcosahedronGeometry(1, 0)), mesh = new T3.InstancedMesh(geo, M3.std('#ffffff', { flat: true, rough: 0.35, metal: 0.3 }), rocks.length), m4 = new T3.Matrix4(), q = new T3.Quaternion(), e = new T3.Euler(), c = new T3.Color();
      rocks.forEach(([x, y, z, r], i) => { e.set(M3.hsh(i) * 6, M3.hsh(i * 2) * 6, M3.hsh(i * 3) * 6); q.setFromEuler(e); m4.compose(new T3.Vector3(x, -y, z), q, new T3.Vector3(r * 1.2, r * 0.9, r)); mesh.setMatrixAt(i, m4); mesh.setColorAt(i, c.set(shade('#3a2f62', (M3.hsh(i * 9.9) - 0.5) * 0.35))); });
      mesh.castShadow = true; mesh.receiveShadow = true; K.add(mesh); }
    for (const [x, y, w] of [[450, 480, 170], [600, 400, 150], [740, 320, 210], [950, 320, 190], [1130, 400, 150], [1270, 480, 150]]) { K.box({ x: x + w / 2, y: y + 4, w: w - 4, h: 6, d: 64, z: -34, col: '#4a3e7a', rough: 0.5, r: 2 }); K.box({ x: x + w / 2, y: y + 1, w: w - 10, h: 1.5, d: 66, z: -34, col: '#d8ccff', glow: 0.5, cast: false }); }
    for (const [x, y] of [[560, 520], [700, 440], [1020, 380], [1200, 450], [880, 420], [1360, 520]]) { for (let k = 0; k < 4; k++) K.cone({ x: x + (k - 1.5) * 7, y: y + 4, z: -44, r: 4, h: 20 + k * 3, seg: 5, col: '#c9b8ff', glow: 1.6, emissive: '#9a7aff', rz: -0.6 + k * 0.4, cast: false }); c3Glow(K, { x, y: y - 8, z: -30, r: 50, col: '#aa90ff', opacity: 0.45, pulse: 1.5, emerg: false }); }
    K.motes({ x1: 470, x2: 1430, y1: 330, y2: 560, z1: -60, z2: -30, n: 70, size: 8, col: '#e6dcff', kind: 'float' });
    // shovel rack, bucket of starcoal, rubble
    K.box({ x: 1560, y: 370, w: 120, h: 10, d: 20, z: zb + 40, col: '#5a3a2a' });
    for (const [sx, rot] of [[1516, 0.05], [1548, -0.04], [1580, 0.08]]) { const g = K.group({ x: sx, y: 366, z: zb + 54, rz: -rot }); K.box({ parent: g, x: 0, y: 80, w: 6, h: 80, d: 6, col: '#a0623d' }); K.box({ parent: g, x: 0, y: 112, w: 24, h: 32, d: 4, col: '#8a8aa8', metal: 0.8, rough: 0.35, r: 2 }); }
    K.cyl({ x: 1640, y: 560, z: -60, r: 18, rt: 21, h: 40, col: '#7a7a9a', metal: 0.7 }); K.sphere({ x: 1640, y: 522, z: -60, r: 18, sy: 0.4, col: '#2a2050' });
    // glittery bootprints: a crescent moon on each heel, a wobbly star on each toe
    for (let i = 0; i < 22; i++) {
      const x = 130 + i * 72, back = i % 2;
      const p = K.picture({ x, y: 559.2, z: back ? 40 : -10, w: 44, h: 20, res: 4, alpha: true, glow: 1.8, key: 'c3boot', draw(c, w, h) { c.fillStyle = 'rgba(201,184,255,.9)'; ell(c, w * 0.56, h / 2, w * 0.42, h * 0.42); c.fill(); ell(c, w * 0.16, h / 2, w * 0.14, h * 0.4); c.fill(); c.fillStyle = 'rgba(60,40,110,.9)'; c.beginPath(); c.arc(w * 0.16, h / 2, h * 0.28, -1.3, 1.3); c.arc(w * 0.22, h / 2, h * 0.22, 1.3, -1.3, true); c.fill(); star(c, w * 0.7, h / 2, h * 0.3, h * 0.13); c.fill(); } });
      p.rotation.x = -Math.PI / 2; if (back) p.rotation.z = Math.PI;
    }
    K.motes({ x1: 120, x2: 1700, y1: 552, y2: 560, z1: -30, z2: 40, n: 40, size: 6, col: '#ffffff', kind: 'float' });
    c3Fore(K, 0, 1800, 560, 8, '#141026');
  },
});
// steam vents (hazards) in 3D
const _c3Vent = cometSteamVent;
cometSteamVent = function (x, top, bot, period, ph) {
  return Object.assign(_c3Vent(x, top, bot, period, ph), { model3d(K) {
    K.cyl({ x: 0, y: top - 24, z: -10, r: 6, h: 200, col: '#7a7a9a', metal: 0.7, rough: 0.35 });
    K.box({ x: 0, y: top - 4, w: 32, h: 22, d: 30, z: -10, col: '#9a9ab4', metal: 0.6, rough: 0.35, r: 5 });
    for (let i = 0; i < 4; i++) K.box({ x: -12 + i * 8, y: top - 26, w: 8, h: 4, d: 31, z: -10, col: i % 2 ? '#ffd25a' : COMETC3.ink });
    K.cyl(c3Brass({ x: 0, y: top + 2, z: -10, r: 9, h: 8 }));
    const jet = c3AddMesh(K, new THREE.CylinderGeometry(9, 36, bot - top, 16, 1, true), M3.basic('#f4eeff', { add: true, opacity: 0.45 }), 0, (top + bot) / 2, -10); jet.material.depthWrite = false;
    const puffs = []; for (let i = 0; i < 6; i++) puffs.push(K.sphere({ x: 0, y: top, z: -10, r: 1, col: '#ffffff', rough: 1, opacity: 0.6, cast: false }));
    const warn = K.motes({ x1: -6, x2: 6, y1: top, y2: top + 40, z1: -14, z2: -6, n: 10, size: 14, col: '#ffffff', kind: 'fall', add: false, opacity: 0.6 });
    return (t, dt, h) => { jet.visible = !!h.on; warn.visible = !!h.warn; puffs.forEach((p, i) => { const k = (t * 2 + i / 6) % 1, s = 10 + k * 24; p.visible = !!h.on; p.position.set(Math.sin(t * 9 + i * 2) * 22 * k, -(top + (bot - top) * k), -10); p.scale.setScalar(s); }); jet.scale.x = jet.scale.z = 1 + Math.sin(t * 30) * 0.08; };
  } });
};
SCENES.comet_tender.hazards = () => [cometSteamVent(675, 250, 400, 2.8, 0), cometSteamVent(1050, 170, 320, 3.1, 1.2), cometSteamVent(1205, 250, 400, 2.6, 0.5)];

// ===== The Locomotive Cab =====
c3Patch('comet_cab', {
  ...c3Common(), floorZ: [-240, 340],
  set3d(K) {
    const st = c3Begin(this);
    c3World(K, { kind: 'dusk', hz: 264, moon: [880, 120, 1], comet: [700, 110], beacons: true });
    const zb = -230;
    c3Car(K, { x2: 1300, wall: null, ceil: '#22224a', wain: '#25254a', trim: '#8a8aa8', lamps: [], ceilKind: 'beam', floor: 'plate', ends: { l: 'TENDER', r: null }, endCol: '#22224a', motes: '#d2c8ff' });
    const pm = c3Mat('#ffffff', c3WallTex('rivet', '#2f3060'), { rough: 0.6, metal: 0.25 });
    c3Slab(K, { x1: 0, x2: 1300, y1: 24, y2: 470, z: zb, d: 22, holes: [{ x: 110, y: 140, w: 140, h: 150, r: 18 }, { x: 1030, y: 120, w: 240, h: 190, r: 30 }], mat: pm });
    c3Frame(K, { x: 110, y: 140, w: 140, h: 150, r: 18 }, { z: zb + 12, b: 10, col: '#5a5a7a', metal: 0.6, rough: 0.35 });
    c3Frame(K, { x: 1030, y: 120, w: 240, h: 190, r: 30 }, { z: zb + 12, b: 12, col: COMETC3.brass });
    K.box(c3Brass({ x: 1150, y: 310, w: 10, h: 190, d: 10, z: zb + 6 }));
    const wiper = K.group({ x: 1150, y: 126, z: zb + 2, dynamic: true }); K.box({ parent: wiper, x: 0, y: 0, w: 3, h: 150, d: 3, col: '#8a8aa8', metal: 0.7 }); wiper.children[0].position.y = -75;
    K.anim((t) => { wiper.rotation.z = -0.55 + Math.sin(t * 1.4) * 0.25; });
    for (const lx of [320, 960]) c3Sconce(K, lx, 104, zb + 12, true);
    // the view ahead: rails running off toward the horizon, sleepers rushing at you
    const vxk = 0.36, rl = (z) => 1150 + (-(z + 300)) * vxk, ry = 300;
    for (const k of [-1, 1]) { const len = 5600, m = c3AddMesh(K, new THREE.BoxGeometry(5, 4, len), M3.std(COMETC3.brass, { metal: 0.9, rough: 0.25 }), 0, 0, 0); m.rotation.y = Math.atan(vxk); m.position.set(rl(-300 - len / 2) + k * 34, -ry, -300 - len / 2); }
    { const n = 90, sp = 64, geo = new THREE.BoxGeometry(100, 6, 14), mesh = new THREE.InstancedMesh(geo, M3.std('#5a3018', { rough: 0.8 }), n); mesh.frustumCulled = false; mesh.userData.dynamic = true; K.add(mesh); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan(vxk)), v = new THREE.Vector3(), s1 = new THREE.Vector3(1, 1, 1);
      st.ticks.push(() => { const off = cmod(cometTrain.scroll * 0.9, sp); for (let i = 0; i < n; i++) { const z = -300 - i * sp + off; m4.compose(v.set(rl(z), -(ry + 5), z), q, s1); mesh.setMatrixAt(i, m4); } mesh.instanceMatrix.needsUpdate = true; }); }
    const beamMat = M3.basic('#fff0c0', { add: true, opacity: 0.08 }), beam = c3AddMesh(K, new THREE.CylinderGeometry(10, 260, 2600, 24, 1, true), beamMat, rl(-1600), ry - 40, -1600); beam.rotation.x = Math.PI / 2; beam.rotation.y = Math.atan(vxk); beam.material.depthWrite = false;
    K.anim(() => { beam.material.opacity = F('comet_restarted') ? 0.16 : 0.05; });
    // control desk: gauges, levers, indicator lamps, log book
    K.box({ x: 1150, y: 460, w: 288, h: 86, d: 80, z: -150, col: '#3a2f4a', r: 4, metal: 0.3 });
    K.box({ x: 1150, y: 374, w: 292, h: 48, d: 90, z: -150, col: '#4a3a5a', r: 8, metal: 0.3, rx: -0.2 });
    for (let i = 0; i < 3; i++) c3Gauge(K, 1060 + i * 90, 404, -108, 24, { ang: (t) => (F('comet_restarted') ? 0.6 + Math.sin(t * 3) * 0.1 : -1.1 + Math.sin(t * 0.9) * 0.03) + i * 0.3 });
    for (const [lx, col] of [[1090, '#4fb06a'], [1220, '#e8524a']]) { const g = K.group({ x: lx, y: 340, z: -130, rz: 0.3 }); K.box({ parent: g, x: 0, y: 0, w: 8, h: 60, d: 8, col: '#c9c9d9', metal: 0.8, rough: 0.3 }); K.sphere({ parent: g, x: 0, y: -62, r: 10, col, rough: 0.25 }); }
    c3Plate(K, { x: 1090, y: 350, z: -100, w: 30, h: 12, text: 'GO', size: 9, frame: false }); c3Plate(K, { x: 1220, y: 350, z: -100, w: 44, h: 12, text: 'BRAKE', size: 9, frame: false });
    for (let i = 0; i < 5; i++) { const col = ['#7dffb0', '#ffd25a', '#e8524a', '#62c6c9', '#9b7bff'][i]; K.sphere({ x: 1040 + i * 18, y: 350, z: -110, r: 4.5, col: '#2a2440' }); const on = K.sphere({ x: 1040 + i * 18, y: 350, z: -109, r: 4.8, col, glow: 2.5, cast: false }); c3When(K, on, () => (F('comet_restarted') ? Math.sin(T * 3 + i) > -0.3 : i === 2 && Math.sin(T * 6) > 0)); }
    K.box({ x: 1252, y: 348, w: 44, h: 4, d: 30, z: -150, col: '#fff8ea', ry: 0.1 });
    // the Heart chamber: a brass drum with a glass cradle (its top is a platform at y 232)
    K.box(c3Brass({ x: 750, y: 460, w: 320, h: 228, d: 180, z: -70, r: 26, metal: 0.85, rough: 0.32 }));
    for (const y of [270, 420]) K.box(c3Brass({ x: 750, y: y + 3, w: 326, h: 6, d: 186, z: -70, col: '#b8853a' }));
    for (let x = 610; x < 900; x += 24) for (const y of [270, 420]) K.sphere({ x, y, z: 22, r: 3, col: '#8a6a2a', metal: 0.8 });
    { const m = K.cyl({ x: 0, y: 0, r: 74, h: 6, col: '#8a6a2a', metal: 0.8, rough: 0.35 }); m.rotation.x = Math.PI / 2; m.position.set(750, -345, 20); }
    { const m = K.cyl({ x: 0, y: 0, r: 62, h: 8, col: '#16122a', rough: 0.3 }); m.rotation.x = Math.PI / 2; m.position.set(750, -345, 24); }
    K.torus(c3Brass({ x: 750, y: 345, z: 28, r: 63, t: 5, seg: 40 }));
    for (let i = 0; i < 16; i++) { const a = i * TAU / 16; K.sphere({ x: 750 + Math.cos(a) * 74, y: 345 + Math.sin(a) * 74, z: 26, r: 2.6, col: '#8a6a2a', metal: 0.8 }); }
    K.sphere({ x: 750, y: 345, z: 30, r: 56, sz: 0.3, col: '#c8d8ff', opacity: 0.18, metal: 0.9, rough: 0.05, cast: false });
    for (const placed of [false, true]) c3When(K, c3Merged(K, { x: 750, y: 345, z: 30 }, () => { for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + Math.PI / 4, g = K.group({ x: Math.cos(a) * 62, y: Math.sin(a) * 62, rz: -(a + (placed ? 0 : 0.5)) }); K.box(c3Brass({ parent: g, x: 7, y: 6, w: 26, h: 12, d: 10, r: 3 })); } }), () => !!F('comet_heart_placed') === placed);
    c3When(K, c3Heart(K, 750, 345, 36, 26), () => F('comet_heart_placed'));
    c3When(K, c3Glow(K, { x: 750, y: 345, z: 40, r: 70, col: '#7a5ac8', opacity: 0.35, pulse: 1.2, emerg: false }), () => !F('comet_heart_placed'));
    c3Light(K, { x: 750, y: 345, z: 140, int: 1.2, dist: 420, col: '#b8a0ff', emerg: false });
    c3Plate(K, { x: 760, y: 210, z: zb + 26, w: 176, h: 20, text: 'HEART CHAMBER · HANDS OFF', size: 10 });
    c3When(K, K.picture({ x: 850, y: 412, z: 21, w: 70, h: 24, res: 3, alpha: true, key: 'c3chalkcab', draw(c, w, h) { c.save(); c.translate(4, 18); c.rotate(-0.08); c.font = '700 14px Nunito, sans-serif'; c.fillStyle = 'rgba(255,255,255,.85)'; c.fillText('O.Q. 7.3"', 0, 0); c.restore(); } }), () => !F('comet_restarted'));
    // coupling panel and cables
    K.box({ x: 420, y: 344, w: 128, h: 158, d: 18, z: zb + 30, col: '#2a2440', r: 8, metal: 0.4 });
    K.box({ x: 420, y: 324, w: 96, h: 120, d: 4, z: zb + 40, col: '#16122a' });
    for (const live of [false, true]) c3When(K, c3Merged(K, { x: 0, y: 0, z: zb + 44 }, () => { for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) { const tx = 391 + q * 30, ty = 225 + r * 36; K.box({ x: tx, y: ty + 15, w: 26, h: 30, d: 4, col: live ? '#7a5aff' : '#4a4a6a', glow: live ? 1.6 : 0, r: 3 }); K.box({ x: tx, y: ty + 6, w: 3, h: 22, d: 5, col: live ? '#e0d4ff' : '#2a2a40', glow: live ? 2 : 0 }); } }), () => !!F('comet_restarted') === live);
    c3Plate(K, { x: 420, y: 172, z: zb + 30, w: 96, h: 16, text: 'POWER COUPLING', size: 9 });
    for (const live of [false, true]) c3When(K, c3Merged(K, { x: 0, y: 0, z: 0 }, () => { K.rope({ pts: [[590, 300, -40], [520, 282, -100], [480, 262, zb + 40]], r: 5, col: live ? '#c9b8ff' : '#5a4a7a' }); K.rope({ pts: [[590, 330, -40], [530, 330, -100], [484, 312, zb + 40]], r: 3, col: live ? '#9b7bff' : '#4a3a6a' }); }), () => !!F('comet_restarted') === live);
    c3When(K, K.motes({ x1: 470, x2: 590, y1: 240, y2: 330, z1: -120, z2: -40, n: 24, size: 10, col: '#c9b8ff', kind: 'float' }), () => F('comet_restarted'));
    // the firebox (starcoal glows in there)
    K.box({ x: 230, y: 460, w: 120, h: 100, d: 90, z: zb + 60, col: '#2a2440', r: 10, metal: 0.4 });
    K.box({ x: 230, y: 436, w: 80, h: 52, d: 4, z: zb + 106, col: '#16122a', r: 8 });
    K.box({ x: 230, y: 434, w: 76, h: 24, d: 2, z: zb + 108, col: '#a080ff', glow: 2.4, cast: false });
    for (let x = 198; x < 270; x += 10) K.box({ x, y: 436, w: 2, h: 52, d: 3, z: zb + 110, col: '#8a8aa8', metal: 0.7 });
    c3Glow(K, { x: 230, y: 420, z: zb + 130, r: 80, col: '#a68cff', opacity: 0.45, pulse: 4, emerg: false });
    c3Light(K, { x: 230, y: 400, z: zb + 200, int: 1.1, dist: 340, col: '#b49cff', emerg: false, flicker: true });
    // speaking tube, whistle cord, Mags's lantern
    K.rope({ pts: [[250, 60, zb + 40], [250, 200, zb + 40], [252, 262, zb + 44], [272, 280, zb + 50]], r: 4, col: COMETC3.brass });
    K.cone(c3Brass({ x: 282, y: 280, z: zb + 50, r: 12, h: 18, rz: Math.PI / 2 }));
    K.rope({ pts: [[860, 60, -60], [870, 160, -60], [880, 208, -60]], r: 1.2, col: '#c9a26a' }); K.cyl({ x: 880, y: 224, z: -60, r: 5, h: 16, col: '#e8524a' });
    K.rope({ pts: [[960, 64, zb + 60], [960, 196, zb + 60]], r: 1, col: COMETC3.ink }); c3Lantern(K, 960, 246, zb + 60, 1);
    c3Fore(K, 0, 1300, 460, 9, '#141026');
  },
});
// the toolbox (a platform at y 350)
SCENES.comet_cab.plats[0].model3d = (K, p) => { K.box({ x: 50, y: 110, w: 100, h: 110, d: 60, z: -20, col: '#b0405a', r: 6, rough: 0.4 }); K.box({ x: 50, y: 52, w: 100, h: 6, d: 61, z: -20, col: COMETC3.gold }); K.torus({ x: 50, y: -2, z: -20, r: 16, t: 3, arc: Math.PI, col: COMETC3.ink }); for (const lx of [16, 84]) K.box(c3Brass({ x: lx, y: 68, w: 12, h: 8, d: 4, z: 11 })); const w = K.box({ x: 50, y: -2, w: 40, h: 6, d: 6, z: 8, col: '#c9c9d9', metal: 0.8 }); w.rotation.z = -0.2; };

// ===== The Baggage Car: four round windows, the Lost & Found locker, the high rack =====
c3Patch('comet_baggage', {
  ...c3Common(), floorZ: [-240, 340],
  set3d(K) {
    c3Begin(this);
    c3World(K, { kind: 'dusk', hz: 300, moon: [640, 70, 0.9], comet: [300, 90] });
    const zb = -230;
    c3Car(K, { x2: 2000, fl: 620, wall: '#5a4434', paper: 'plank', ceil: '#3a2a2a', wain: '#3a2a22', trim: '#b08a4a', wins: [[260, 90], [660, 90], [1060, 90], [1460, 90]], round: true, winY: 300, wainY: 520, lamps: [460, 860, 1260, 1660], lampY: 120, ceilKind: 'beam', floor: 'plank', ends: { l: 'CABOOSE', r: 'SLEEPER' }, endCol: '#3a2a22', motes: '#ffe2b0' });
    // cargo netting, rope loops, chains with hooks
    for (const [nx, nw] of [[560, 70], [1160, 60]]) K.picture({ x: nx + nw / 2 + 9, y: 236, z: zb + 26, w: nw + 30, h: 116, res: 3, alpha: true, key: 'c3net' + nw, draw(c, w, h) { c.strokeStyle = 'rgba(201,162,106,.95)'; c.lineWidth = 2; for (let k = 0; k <= nw; k += 10) { c.beginPath(); c.moveTo(k, 2); c.lineTo(k + 18, h - 4); c.moveTo(k + 18, 2); c.lineTo(k, h - 4); c.stroke(); } c.fillStyle = '#c9a26a'; c.fillRect(0, 0, w, 4); } });
    for (const rx of [140, 1010]) { K.torus({ x: rx, y: 210, z: zb + 30, r: 14, t: 2.4, col: '#c9a26a', rough: 1 }).scale.y = 2.4; K.torus({ x: rx + 4, y: 214, z: zb + 34, r: 12, t: 2.4, col: '#b8925a', rough: 1 }).scale.y = 2.2; }
    for (const cx of [960, 1820]) { for (let y = 96; y < 200; y += 9) K.torus({ x: cx, y, z: zb + 70, r: 3, t: 1, ry: (y / 9) % 2 ? Math.PI / 2 : 0, col: '#6a6a8a', metal: 0.7 }); K.torus({ x: cx - 8, y: 214, z: zb + 70, r: 8, t: 3, arc: Math.PI, rz: Math.PI, col: '#8a8aa8', metal: 0.8 }); }
    c3Plate(K, { x: 600, y: 470, z: zb + 34, w: 120, h: 22, text: 'STOW ALL LUGGAGE', bg: COMETC3.gold, fg: COMETC3.ink, size: 10 });
    c3Plate(K, { x: 1350, y: 470, z: zb + 34, w: 104, h: 22, text: 'NO STOWAWAYS', bg: '#e8524a', fg: COMETC3.cream, size: 10 });
    // luggage mountain, mail sacks, a crate of live clouds, a birdcage, Mothlight crates, a rocking horse
    c3Suitcase(K, 120, 620, 120, 70, '#7a2a3e', -150, 70, COMETC3.brass); c3Suitcase(K, 140, 550, 90, 50, '#4fb06a', -150, 60); c3Suitcase(K, 150, 500, 70, 40, '#ffd25a', -150, 50);
    K.box({ x: 273, y: 620, w: 50, h: 36, d: 44, z: -150, col: '#c9a26a', r: 3 }); K.box({ x: 273, y: 584, w: 38, h: 26, d: 34, z: -150, col: '#e0c890', r: 3 });
    for (let i = 0; i < 3; i++) K.sphere({ x: 1000 + i * 52, y: 590, z: -170 + i * 12, r: 30, sy: 1.05, sx: 0.9, col: '#c9b48a', rough: 1, ico: 2 });
    K.box({ x: 1170, y: 580, w: 100, h: 80, d: 70, z: -150, col: '#c68b52', tex: 'planks', tile: 50, r: 3 }); K.box({ x: 1170, y: 620, w: 92, h: 40, d: 62, z: -150, col: '#a0623d', r: 3 });
    c3Plate(K, { x: 1170, y: 530, z: -114, w: 84, h: 26, text: 'LIVE CLOUDS\nDO NOT OPEN', bg: '#e0b47a', fg: '#5a3018', size: 9, frame: false });
    const clouds = []; for (let i = 0; i < 4; i++) clouds.push(K.sphere({ x: 1150 + i * 14, y: 490, z: -150, r: 1, col: '#ffffff', rough: 1, ico: 2, cast: false }));
    K.when(clouds[0], () => true); clouds.forEach((c, i) => K.when(c, () => true));
    K.anim((t) => clouds.forEach((c, i) => { const k = (t * 0.4 + i / 4) % 1, s = 8 + k * 10; c.position.set(1150 + i * 14 + Math.sin(k * 6) * 6, -(498 - k * 70), -150); c.scale.set(s * 1.3, s, s); }));
    K.box({ x: 1880, y: 620, w: 80, h: 60, d: 60, z: -150, col: COMETC3.wood, tex: 'planks', tile: 50, r: 3 });
    K.cyl({ x: 1880, y: 560, z: -150, r: 30, h: 4, ...c3Brass({}) });
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, m = K.cyl(c3Brass({ x: 1880 + Math.cos(a) * 28, y: 558, z: -150 + Math.sin(a) * 28, r: 1, h: 48, metal: 0.8 })); }
    K.sphere(c3Brass({ x: 1880, y: 506, z: -150, r: 30, sy: 0.5 }));
    const pg = K.group({ x: 1880, y: 548, z: -150, dynamic: true }); K.sphere({ parent: pg, x: 0, y: -10, r: 12, sy: 0.85, col: '#9a9ab0' }); K.sphere({ parent: pg, x: 9, y: -22, r: 6, col: '#9a9ab0' }); K.cone({ parent: pg, x: 15, y: -22, r: 2, h: 5, rz: -Math.PI / 2, col: '#ffb060' }); K.sphere({ parent: pg, x: 4, y: -14, z: 6, r: 4, col: '#62c6c9' });
    K.anim((t) => { pg.scale.y = 1 + Math.sin(t * 2) * 0.04; });
    for (const [x, y] of [[1700, 620], [1700, 560]]) { K.box({ x, y, w: 100, h: 60, d: 70, z: -150, col: '#c68b52', tex: 'planks', tile: 50, r: 3 }); K.picture({ x, y: y - 30, z: -114, w: 34, h: 24, alpha: true, res: 3, key: 'c3moth', draw(c, w, h) { cometMothLogo(c, w / 2, h / 2, 0.75, '#5a3018'); } }); }
    { const g = K.group({ x: 1300, y: 620, z: -150 }); for (const k of [-1, 1]) { const r = K.torus({ parent: g, x: 0, y: 40, z: k * 18, r: 56, t: 3, arc: Math.PI * 0.5, rz: Math.PI * 1.25, col: '#a0623d' }); r.position.y = -( -52); } for (const k of [-24, 24]) K.box({ parent: g, x: k, y: -4, w: 6, h: 34, d: 30, col: '#fff3d6', rz: k * 0.01 }); K.sphere({ parent: g, x: 0, y: -42, r: 30, sy: 0.45, sz: 0.5, col: '#fff3d6' }); K.box({ parent: g, x: 30, y: -50, w: 16, h: 36, d: 14, col: '#fff3d6', rz: -0.5, r: 4 }); K.sphere({ parent: g, x: 42, y: -78, r: 11, sx: 1.4, col: '#fff3d6' }); for (let i = 0; i < 4; i++) K.sphere({ parent: g, x: 28 + i * 3, y: -72 + i * 8, z: -6, r: 5, col: '#e8524a' }); c3Plate(K, { parent: g, x: -24, y: -22, z: 16, w: 32, h: 16, text: 'FRAGILE', bg: '#fff8ea', fg: COMETC3.ink, size: 7, frame: false }); }
    // the Lost & Found locker
    const lf = () => F('comet_lf_open');
    K.box({ x: 400, y: 624, w: 148, h: 248, d: 80, z: -150, col: '#3f7a5a', r: 6, metal: 0.4, rough: 0.45 });
    for (let y = 400; y < 460; y += 10) K.box({ x: 400, y: y + 4, w: 100, h: 4, d: 2, z: -109, col: '#2f5a4a' });
    c3Plate(K, { x: 400, y: 481, z: -110, w: 96, h: 22, text: 'LOST & FOUND', bg: '#fff8ea', fg: COMETC3.ink, size: 11 });
    K.box(c3Brass({ x: 400, y: 564, w: 48, h: 58, d: 6, z: -108, r: 6 }));
    for (let i = 0; i < 3; i++) for (const open of [false, true]) c3When(K, K.box({ x: 388 + i * 12, y: 538, w: 9, h: 18, d: 4, z: -104, col: open ? '#7dffb0' : '#fff8ea', glow: open ? 1.5 : 0, r: 2 }), () => !!lf() === open);
    c3When(K, c3Merged(K, { x: 0, y: 0, z: 0 }, () => { const d = K.box({ x: 0, y: 0, w: 140, h: 240, d: 8, col: '#4f8a6a', metal: 0.4, r: 4 }); d.position.set(474 + 30, -500, -105 + 66); d.rotation.y = -1.2; K.box({ x: 400, y: 616, w: 136, h: 236, d: 4, z: -112, col: '#1a2a22' }); K.box({ x: 380, y: 610, w: 40, h: 16, d: 30, z: -140, col: '#e8524a', r: 6 }); for (let i = 0; i < 4; i++) K.sphere({ x: 360 + i * 16, y: 598, z: -140, r: 6, col: ['#ffd25a', '#62c6c9', '#ff8fb8', '#9b7bff'][i] }); K.cyl({ x: 430, y: 610, z: -140, r: 9, h: 22, col: '#cfe8ff', opacity: 0.6 }); }), lf);
    // the high rack (a platform at y 240)
    for (const zz of [-40, 40]) c3RodX(K, 1250, 1870, 238, zz, 4.5, c3Brass({ col: '#b08a4a' }));
    for (let x = 1260; x < 1870; x += 26) c3RodZ(K, x, 240, -44, 44, 2, c3Brass({ col: '#b08a4a' }));
    for (const bx of [1270, 1560, 1850]) { c3RodZ(K, bx, 244, zb + 20, -40, 3.5, c3Brass({ col: '#b08a4a' })); for (const zz of [-40, 40]) K.cyl(c3Brass({ x: bx, y: 236, z: zz, r: 2.2, h: 176, col: '#b08a4a' })); }
    c3Suitcase(K, 1380, 236, 70, 36, '#9b7bff', -20, 40); c3Suitcase(K, 1520, 236, 90, 44, '#e8524a', -20, 44, '#7a2a3e');
    K.box({ x: 1277, y: 236, w: 34, h: 22, d: 30, z: -24, col: '#62c6c9', r: 4 }); K.box({ x: 1680, y: 236, w: 40, h: 26, d: 30, z: -24, col: '#ffd25a', r: 4 });
    c3Fore(K, 0, 2000, 620, 10, '#1e100a');
  },
});
SCENES.comet_baggage.plats[0].model3d = () => { };
// Ozzie's luggage tag, tied above the high rack
c3Actor('comet_baggage', 'Luggage Tag').model3d = function (K) {
  K.cyl({ x: 0, y: -30, z: -10, r: 0.8, h: 30, col: COMETC3.ink });
  const sw = K.group({ x: 0, y: -30, z: -10, dynamic: true });
  K.box({ parent: sw, x: 0, y: 24, w: 34, h: 24, d: 2, col: '#ffe7a0', r: 3, rough: 0.7 });
  K.picture({ parent: sw, x: 0, y: 12, z: 1.4, w: 32, h: 22, res: 5, key: 'c3tag', draw(c, w, h) { rr(c, 0, 0, w, h, 3); c.fillStyle = '#ffe7a0'; c.fill(); c.fillStyle = COMETC3.ink; circ(c, w / 2, 4, 2.2); c.fill(); c.font = '800 5px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('L & F CODE', w / 2, 12); c.fillStyle = 'rgba(34,28,53,.6)'; c.fillRect(5, 14.5, 22, 1.4); c.fillRect(5, 17.5, 16, 1.4); } });
  c3Glow(K, { parent: sw, x: 0, y: 12, z: 6, r: 26, col: '#fff0b0', opacity: 0.35, pulse: 2, emerg: false });
  return (t) => { sw.rotation.z = Math.sin(t * 2) * 0.12; };
};
// the pushable trunks
for (const cr of SCENES.comet_baggage.crates) cr.model3d = cr.id === 'wardrobe' ? function (K, c) {
  K.box({ x: 0, y: -6, w: c.w, h: c.h - 6, d: 80, col: '#3a6ab0', r: 8, rough: 0.4, metal: 0.15 });
  K.box({ x: 0, y: -8, w: 3, h: c.h - 20, d: 82, col: '#2a4a80' });
  for (const yy of [-c.h + 28, -36]) K.box(c3Brass({ x: 0, y: yy, w: c.w + 2, h: 8, d: 82 }));
  for (const sx of [-1, 1]) for (const sy of [-c.h + 4, -8]) K.box(c3Brass({ x: sx * (c.w / 2 - 5), y: sy + (sy < -20 ? 14 : 0), w: 12, h: 14, d: 84, r: 2 }));
  for (const k of [-8, 8]) K.sphere({ x: k, y: -c.h / 2, z: 41, r: 4, col: COMETC3.gold, metal: 0.7 });
  c3Plate(K, { x: -c.w / 2 + 36, y: -c.h + 73, z: 41, w: 54, h: 26, text: 'WARDROBE\nHEAVY!', bg: '#fff8ea', fg: COMETC3.ink, size: 7.5, frame: false });
  K.box({ x: c.w / 2 - 24, y: -c.h + 128, w: 24, h: 16, d: 2, z: 41, col: '#ff8fb8', rz: 0.15 });
  for (const k of [-1, 1]) { K.box({ x: k * 30, y: -4, w: 12, h: 8, d: 30, col: '#3a3350' }); K.sphere({ x: k * 30, y: -4, z: 0, r: 4.5, col: '#5a5272' }); }
} : function (K, c) {
  K.box({ x: 0, y: 0, w: c.w, h: c.h, d: 80, col: '#a0623d', tex: 'planks', tile: 60, r: 10, rough: 0.5 });
  K.box({ x: 0, y: -c.h + 36, w: c.w + 2, h: 6, d: 82, col: COMETC3.wood });
  for (const k of [0.25, 0.75]) K.box({ x: -c.w / 2 + c.w * k, y: 1, w: 10, h: c.h + 2, d: 82, col: '#5a3018' });
  K.box(c3Brass({ x: 0, y: -c.h + 42, w: 24, h: 18, d: 84, r: 2 }));
  for (const [sx, sy, col] of [[-30, -58, '#ff8fb8'], [18, -40, '#62c6c9']]) K.box({ x: sx, y: sy, w: 28, h: 18, d: 2, z: 41, col, rz: -0.2 });
};

// ===== The Caboose: Gus's telegraph desk, the cupola, the pinned key =====
c3Patch('comet_caboose', {
  ...c3Common(), floorZ: [-240, 340],
  set3d(K) {
    c3Begin(this);
    c3World(K, { kind: 'dusk', hz: 262, moon: [820, 110, 1.1], comet: [380, 120] });
    const zb = -230, trim = COMETC3.brass;
    const car = c3Car(K, { x2: 1400, wall: '#8a3a2a', paper: 'plank', ceil: '#4a2a2a', wain: '#5a2a20', wins: [[200, 130], [1160, 140], [646, 100, 116, 86], [774, 100, 116, 86], [902, 100, 116, 86]], winY: 140, winH: 150, winR: 14, lamps: [560, 1100], lampY: 120, ceilKind: 'beam', gaps: [[620, 1040]], wainY: 340, floor: 'plank', rug: ['#7a3a2a', '#e8c46a'], ends: { l: null, r: 'BAGGAGE' }, endCol: '#5a2418' });
    for (const hl of car.holes.slice(0, 2)) c3Drapes(K, hl, zb + 24, '#e8c46a', trim);
    // the cupola: a raised roof box above the gallery
    K.box({ x: 830, y: -40, w: 440, h: 60, d: 420, z: zb + 170, col: '#3a1a14', rough: 0.8, cast: false });
    c3Slab(K, { x1: 620, x2: 1040, y1: -60, y2: 30, z: zb, d: 22, mat: c3Mat('#ffffff', c3WallTex('plank', '#6e2e24'), { rough: 0.85 }) });
    for (const x of [620, 1040]) K.box({ x, y: 240, w: 18, h: 290, d: 30, z: zb + 20, col: '#5a2418', rough: 0.5 });
    c3Plate(K, { x: 830, y: 76, z: zb + 26, w: 70, h: 18, text: 'CUPOLA', size: 11 });
    // cupola gallery floor with a railing behind
    K.box({ x: 830, y: 254, w: 384, h: 14, d: 150, z: -50, col: COMETC3.wood, tex: 'planks', tile: 70, rough: 0.45 });
    c3RodX(K, 640, 1020, 206, -112, 2.5, c3Brass({})); for (let x = 650; x < 1020; x += 30) K.cyl(c3Brass({ x, y: 240, z: -112, r: 1.4, h: 34 }));
    // the nest of shiny things
    K.torus({ x: 960, y: 236, z: -60, r: 40, t: 9, rx: Math.PI / 2, col: '#c9a26a', rough: 1 }).scale.y = 0.6;
    c3When(K, c3Merged(K, { x: 0, y: 0, z: 0 }, () => { for (let i = 0; i < 6; i++) K.sphere({ x: 928 + i * 13, y: 230 - (i % 2) * 3, z: -60 + (i % 3 - 1) * 10, r: 4 + (i % 3), col: ['#ffd25a', '#dfe6f2', '#a9dcf2', '#ff8fb8', '#ffd25a', '#dfe6f2'][i], metal: 0.9, rough: 0.15 }); }), () => !F('comet_ferret_got'));
    // route map, fish photo, coat pegs, polish shelf
    c3Art(K, { x: 466, y: 146, w: 128, h: 86, z: zb + 26, key: 'route2', alpha: false, draw(g) { g.fillStyle = '#5a2418'; g.fillRect(466, 146, 128, 86); rr(g, 470, 150, 120, 78, 3); fs(g, '#efe2c0', 2); g.strokeStyle = 'rgba(120,80,40,.35)'; g.lineWidth = 1; for (let y = 160; y < 226; y += 10) { g.beginPath(); g.moveTo(474, y); g.lineTo(586, y); g.stroke(); } g.strokeStyle = '#b0405a'; g.lineWidth = 3; g.setLineDash([6, 4]); g.beginPath(); g.moveTo(484, 210); g.quadraticCurveTo(520, 160, 552, 190); g.quadraticCurveTo(566, 200, 578, 170); g.stroke(); g.setLineDash([]); for (const [mx, my, col] of [[484, 210, '#4a7bd8'], [530, 176, '#221c35'], [578, 170, '#ffd25a']]) { circ(g, mx, my, 4); fs(g, col, 1.5); } g.font = '800 7px Nunito, sans-serif'; g.fillStyle = INK; g.textAlign = 'left'; g.fillText('FOGMOOR', 476, 224); g.textAlign = 'right'; g.fillText('LANTERNFALL', 585, 161); g.textAlign = 'center'; } });
    c3Art(K, { x: 978, y: 258, w: 60, h: 44, z: zb + 26, key: 'fishphoto', alpha: false, draw(g) { rr(g, 978, 258, 60, 44, 3); fs(g, COMETC3.brass, 2); rr(g, 984, 264, 48, 32, 2); fs(g, '#a9dcf2', 1.5); g.beginPath(); g.moveTo(992, 280); g.quadraticCurveTo(1008, 268, 1022, 280); g.quadraticCurveTo(1008, 292, 992, 280); g.fillStyle = '#4a7bd8'; g.fill(); g.beginPath(); g.moveTo(1022, 280); g.lineTo(1030, 272); g.lineTo(1030, 288); g.fill(); } });
    K.box({ x: 165, y: 306, w: 50, h: 6, d: 14, z: zb + 26, col: '#5a3018' });
    K.extrude({ pts: [[150, 306], [130, 330], [134, 400], [166, 400], [168, 330]], d: 20, z: zb + 38, col: '#3a5a8a', bevel: 3 });
    K.cyl({ x: 182, y: 318, z: zb + 40, r: 14, rt: 10, h: 12, col: '#5a4a3a' }); K.cyl({ x: 182, y: 318, z: zb + 40, r: 18, h: 3, col: '#5a4a3a' });
    K.box({ x: 1338, y: 308, w: 76, h: 8, d: 30, z: zb + 30, col: '#5a3018' });
    for (let i = 0; i < 4; i++) K.cyl({ x: 1312 + i * 17, y: 300, z: zb + 30, r: 6.5, h: 16, col: ['#d9ae55', '#c9c9d9', '#d9ae55', '#e8524a'][i], metal: 0.7, rough: 0.3 });
    // the rear door, with a window onto the rails, and the red tail lamp
    K.box({ x: 72, y: 460, w: 116, h: 244, d: 30, z: zb + 26, col: '#2e1c30', r: 4 });
    K.box({ x: 72, y: 460, w: 86, h: 224, d: 10, z: zb + 40, col: '#6a3a2a', tex: 'planks', tile: 80, rough: 0.4 });
    c3Frame(K, { x: 46, y: 256, w: 52, h: 70, r: 10 }, { z: zb + 46, b: 5, d: 4 });
    K.picture({ x: 72, y: 291, z: zb + 45, w: 52, h: 70, res: 3, glow: 0.6, key: 'c3rear', draw(c, w, h) { c.fillStyle = vgrad(c, 0, h, ['#2a2060', '#7a5aa8', '#e4bad6']); c.fillRect(0, 0, w, h); c.strokeStyle = '#d9ae55'; c.lineWidth = 2; c.beginPath(); c.moveTo(10, h); c.lineTo(26, h * 0.5); c.moveTo(42, h); c.lineTo(26, h * 0.5); c.stroke(); c.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 6; i++) c.fillRect(M3.hsh(i) * w, M3.hsh(i * 3) * h * 0.4, 1.5, 1.5); } });
    K.sphere(c3Brass({ x: 104, y: 372, z: zb + 48, r: 5 }));
    c3Plate(K, { x: 72, y: 202, z: zb + 34, w: 100, h: 18, text: 'REAR PLATFORM', size: 10 });
    K.cyl({ x: 150, y: 248, z: zb + 40, r: 1, h: 18, col: COMETC3.ink }); K.box({ x: 150, y: 274, w: 20, h: 26, d: 20, z: zb + 40, col: '#3a3350', r: 4 }); K.box({ x: 150, y: 270, w: 13, h: 17, d: 21, z: zb + 40, col: '#ff6a5a', glow: 2.6, cast: false });
    c3Glow(K, { x: 150, y: 261, z: zb + 60, r: 44, col: '#ff6a5a', opacity: 0.6, pulse: 2, emerg: false });
    // the telegraph desk, its tapping key, and the pinned note with the key of the day
    K.box({ x: 435, y: 460, w: 230, h: 100, d: 80, z: -120, col: COMETC3.wood, tex: 'planks', tile: 70, rough: 0.4 });
    for (const dx of [334, 446]) { K.box({ x: dx + 46, y: 406, w: 92, h: 30, d: 3, z: -79, col: shade(COMETC3.wood, 0.12), r: 3 }); K.sphere(c3Brass({ x: dx + 46, y: 391, z: -76, r: 3 })); }
    K.box({ x: 435, y: 364, w: 246, h: 14, d: 92, z: -120, col: COMETC3.woodLt, r: 4, rough: 0.35 });
    K.box({ x: 380, y: 350, w: 60, h: 20, d: 40, z: -120, col: '#3a3350', r: 4 });
    const key = K.group({ x: 380, y: 330, z: -110, dynamic: true }); K.box(c3Brass({ parent: key, x: 0, y: 0, w: 48, h: 6, d: 10 })); K.sphere({ parent: key, x: 18, y: -8, r: 5, col: COMETC3.ink });
    K.anim((t) => { key.rotation.z = Math.sin(t * 14) > 0.7 ? 0.15 : 0; });
    K.box(c3Brass({ x: 460, y: 350, w: 60, h: 36, d: 30, z: -130, r: 4 })); { const s = K.cyl({ x: 0, y: 0, r: 10, h: 4, col: '#3a3350' }); s.rotation.x = Math.PI / 2; s.position.set(460, -334, -114); }
    K.box({ x: 520, y: 350, w: 40, h: 14, d: 3, z: -100, col: '#fff8ea' });
    K.rope({ pts: [[540, 343, -100], [556, 350, -96], [552, 372, -92], [560, 404, -88]], r: 2, col: '#fff8ea' });
    K.box({ x: 364, y: 350, w: 16, h: 12, d: 12, z: -95, col: '#e8c070', r: 2 });
    const note = K.group({ x: 440, y: 250, z: zb + 26, rz: 0.05 });
    K.picture({ parent: note, x: 0, y: 0, z: 0, w: 72, h: 52, res: 5, key: 'c3keyday', draw(g, w, h) { g.translate(w / 2, h / 2); rr(g, -36, -26, 72, 52, 3); fs(g, '#fff8ea', 2); g.fillStyle = INK; g.font = '800 10px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('KEY OF', 0, -6); g.fillText('THE DAY', 0, 6); g.fillStyle = '#9b7bff'; star(g, -12, 17, 5, 2); g.fill(); g.fillStyle = INK; g.fillText('→ H', 8, 18); } });
    K.sphere({ parent: note, x: 0, y: -22, z: 3, r: 4, col: '#e8524a' });
    // wastebasket of crumpled paper
    K.lathe({ x: 592, y: 460, z: -70, pts: [[0, 0], [18, 0], [24, -50], [0, -50]], col: '#8a8a9a', metal: 0.6, rough: 0.4 });
    for (let i = 0; i < 3; i++) K.sphere({ x: 582 + i * 10, y: 410, z: -70, r: 8, col: '#fff8ea', ico: 0, flat: true });
    // the pot-bellied stove, its kettle and coal scuttle
    K.lathe({ x: 905, y: 460, z: -110, pts: [[0, 0], [52, 0], [52, -10], [44, -14], [52, -60], [44, -108], [30, -118], [0, -118]], col: '#3a3350', metal: 0.5, rough: 0.4 });
    K.cyl({ x: 905, y: 342, z: -110, r: 15, h: 300, col: '#3a3350', metal: 0.5 }); for (let y = 180; y < 340; y += 40) K.cyl({ x: 905, y, z: -110, r: 19, h: 5, col: '#5a5272', metal: 0.5 });
    K.box({ x: 905, y: 416, w: 70, h: 40, d: 4, z: -58, col: '#221c35', r: 8 }); K.box({ x: 905, y: 412, w: 64, h: 28, d: 2, z: -55, col: '#ff8c3c', glow: 3, cast: false });
    for (let x = 878; x < 936; x += 8) K.box({ x, y: 416, w: 2, h: 36, d: 3, z: -53, col: '#5a5272', metal: 0.6 });
    c3Glow(K, { x: 905, y: 398, z: -40, r: 110, col: '#ff964a', opacity: 0.5, pulse: 5, emerg: false });
    c3Light(K, { x: 905, y: 380, z: 60, int: 1.4, dist: 420, col: '#ff9a50', emerg: false, flicker: true });
    K.lathe({ x: 905, y: 342, z: -110, pts: [[0, 0], [24, 0], [26, -16], [16, -22], [0, -22]], col: '#62c6c9', rough: 0.3, metal: 0.4 }); K.cone({ x: 932, y: 336, z: -110, r: 4, h: 18, rz: -1.1, col: '#62c6c9' });
    K.motes({ x1: 936, x2: 950, y1: 200, y2: 320, z1: -114, z2: -106, n: 12, size: 22, col: '#ffffff', kind: 'rise', add: false, opacity: 0.35 });
    K.lathe({ x: 996, y: 460, z: -80, pts: [[0, 0], [22, 0], [24, -34], [0, -34]], col: '#5a5272', metal: 0.5 }); K.sphere({ x: 996, y: 428, z: -80, r: 18, sy: 0.35, col: '#2a2050' });
    // bunk with a patchwork quilt
    K.box({ x: 1180, y: 460, w: 200, h: 100, d: 90, z: -120, col: COMETC3.wood, tex: 'planks', tile: 70, rough: 0.4 });
    K.picture({ x: 1180, y: 352, z: -74, w: 188, h: 28, res: 3, key: 'c3quilt', draw(c, w, h) { for (let i = 0; i < 12; i++) for (let j = 0; j < 2; j++) { c.fillStyle = ['#e8524a', '#ffd25a', '#62c6c9', '#9b7bff', '#4a7bd8'][(i + j * 2) % 5]; c.fillRect(i * w / 12, j * h / 2, w / 12, h / 2); } c.strokeStyle = 'rgba(255,255,255,.5)'; c.setLineDash([2, 2]); for (let i = 1; i < 12; i++) { c.beginPath(); c.moveTo(i * w / 12, 0); c.lineTo(i * w / 12, h); c.stroke(); } } });
    K.box({ x: 1180, y: 366, w: 188, h: 28, d: 84, z: -118, col: '#4a7bd8', r: 8, rough: 0.95 }); K.box({ x: 1120, y: 340, w: 60, h: 22, d: 50, z: -120, col: '#fff8ea', r: 10, rough: 0.9 });
    c3Fore(K, 0, 1400, 460, 11, '#1e0e0e');
  },
});
// the cupola gallery floor is built by the set; the ferret gets a model
SCENES.comet_caboose.plats[0].model3d = () => { };
c3Actor('comet_caboose', 'Sir Fluffington').model3d = (K) => c3Ferret(K, false);

// ===== Fogmoor Junction: the station on a foggy islet =====
function c3Track(K, x1, x2, ty, z1, z2) {
  K.box({ x: (x1 + x2) / 2, y: ty + 300, w: x2 - x1, h: 300, d: z2 - z1, z: (z1 + z2) / 2, col: '#4a4460', tex: 'stone', tile: 90, rough: 0.95, cast: false });
  K.box({ x: (x1 + x2) / 2, y: ty, w: x2 - x1, h: 6, d: z2 - z1 - 20, z: (z1 + z2) / 2, col: '#5a5270', tex: 'cobble', tile: 60, rough: 1 });
  const zc = (z1 + z2) / 2;
  for (let x = x1; x < x2; x += 40) K.box({ x, y: ty - 4, w: 22, h: 7, d: 140, z: zc, col: '#4a2a18', rough: 0.8 });
  for (const k of [-46, 46]) K.box({ x: (x1 + x2) / 2, y: ty - 10, w: x2 - x1, h: 7, d: 6, z: zc + k, col: '#b8b0d0', metal: 0.85, rough: 0.3 });
}
function c3FogBanks(K, x1, x2, y, n, col = '#d8d0ec') {
  const st = C3S.cur, list = [];
  for (let i = 0; i < n; i++) { const z = -320 - M3.hsh(i * 3.1) * 1400, m = c3AddMesh(K, M3.geo('c3plane1', () => new THREE.PlaneGeometry(1, 1)), M3.basic(col, { opacity: 0.22, map: glowTex() }), 0, 0, z); m.material.depthWrite = false; m.scale.set(700 + M3.hsh(i) * 600, 90 + M3.hsh(i * 2) * 70, 1); m.userData.dynamic = true; list.push([m, x1 + M3.hsh(i * 7) * (x2 - x1), y + (M3.hsh(i * 5) - 0.5) * 120, 6 + M3.hsh(i * 9) * 10]); }
  st.ticks.push((t) => { for (const [m, x0, y0, sp] of list) m.position.set(x1 + cmod(x0 - x1 + t * sp, x2 - x1), -y0, m.position.z); });
}
c3Patch('comet_platform', {
  ...c3Common(), floorZ: [-230, 340],
  env3d: { sky: C3_SKY.fog, fog: ['#8a84b0', 1400, 9000], sun: ['#d8d0ff', 1.2, [0.35, 0.8, 0.5]], hemi: ['#a8a2d8', '#3a3450', 1.0], bloom: [0.7, 0.55, 0.78], exposure: 1.05 },
  set3d(K) {
    const st = c3Begin(this), dep = () => F('comet_departed');
    c3World(K, { kind: 'fog', hz: 300, moon: [790, 90, 1.2], comet: [250, 80], beacons: false, near: true, drift: 14, roofCol: '#5a5286' });
    c3FogBanks(K, -600, 3600, 420, 9);
    K.motes({ x1: -200, x2: 3200, y1: 330, y2: 470, z1: -800, z2: 240, n: 60, size: 140, col: '#e8e0ff', kind: 'float', add: false, opacity: 0.12 });
    // platform coping and safety line, the track bed, the far balustrade
    K.box({ x: 1500, y: 462, w: 3080, h: 10, d: 26, z: -220, col: '#b3afd0', tex: 'stone', tile: 60, rough: 0.8 });
    K.box({ x: 1500, y: 459.4, w: 3080, h: 0.6, d: 10, z: -196, col: '#e0c060', rough: 0.6 });
    c3Track(K, -500, 3500, 520, -500, -232);
    for (let x = -40; x < 3040; x += 34) K.box({ x: x + 13, y: 520, w: 14, h: 50, d: 14, z: -510, col: '#8a86aa', r: 5, rough: 0.9 });
    K.box({ x: 1500, y: 470, w: 3100, h: 12, d: 24, z: -510, col: '#9d99bd', r: 4 });
    // the Comet Line waiting at the platform
    const train = c3Merged(K, { x: 0, y: 0, z: 0 }, () => {
      const top = 200, bot = 490, z = -360;
      // name plates sit in the band under the windows (above people's heads and the benches), at spots no canopy
      // column, poster or lamp can slide in front of from any camera position
      c3CarOut(K, { x: 1080, w: 220, top: top + 16, bot, z, col: '#6a3a5a', wins: 2, cupola: true, label: 'CABOOSE', labelX: 1134, labelY: 348 });
      c3CarOut(K, { x: 1316, w: 284, top, bot, z, col: '#4a3a8a', wins: 0, label: 'BAGGAGE', door: 1420, labelX: 1530, labelY: 332 });
      c3CarOut(K, { x: 1616, w: 284, top, bot, z, col: '#4a3a8a', label: 'SLEEPER', people: true, curtain: '#9b7bff', labelX: 1666, labelY: 332 });
      c3CarOut(K, { x: 1916, w: 304, top, bot, z, col: '#5a3a9a', label: 'LOUNGE', dome: true, door: 2070, people: true, labelX: 2000, labelY: 332 });
      c3CarOut(K, { x: 2236, w: 284, top, bot, z, col: '#4a3a8a', label: 'DINING', people: true, curtain: '#e0a040', labelX: 2370, labelY: 332 });
      c3CarOut(K, { x: 2536, w: 124, top: top + 40, bot, z, col: '#3a2f6a', wins: 0, label: 'TENDER', labelY: 332 });
      for (let i = 0; i < 18; i++) K.sphere({ x: 2546 + M3.hsh(i) * 104, y: 242 - M3.hsh(i + 4) * 10, z: z + (M3.hsh(i * 3) - 0.5) * 110, r: 10 + M3.hsh(i * 2) * 8, ico: 0, flat: true, col: '#3a2f62', rough: 0.4, metal: 0.3 });
    });
    c3When(K, train, () => !dep());
    c3When(K, c3Merged(K, { x: 0, y: 0, z: 0 }, () => c3LocoOut(K, { x: 2676, w: 260, top: 210, bot: 490, z: -360, light: false })), () => !dep());
    c3When(K, K.motes({ x1: 2850, x2: 2880, y1: 40, y2: 200, z1: -370, z2: -350, n: 18, size: 70, col: '#ffffff', kind: 'rise', add: false, opacity: 0.35 }), () => !dep());
    // signal tower: lattice legs, bracing, a signal head with red/green lamps
    const iron = { col: '#3c3866', metal: 0.6, rough: 0.4 };
    for (const zz of [-50, 50]) for (const [ax, bx] of [[270, 290], [430, 410]]) { const l = K.box({ ...iron, x: 0, y: 0, w: 8, h: 356, d: 8 }); l.position.set((ax + bx) / 2, -285, zz - 40); l.rotation.z = (ax - bx) / 350 * -1; }
    for (let y = 440; y > 130; y -= 40) for (const s of [-1, 1]) { const lx = 272 + (460 - y) * 0.057, rx = 428 - (460 - y) * 0.057, b = K.box({ ...iron, x: 0, y: 0, w: Math.hypot(rx - lx, 30), h: 3, d: 3 }); b.position.set((lx + rx) / 2, -(y - 15), 10 - 40); b.rotation.z = s * Math.atan2(30, rx - lx); }
    K.box({ ...iron, x: 355, y: 220, w: 58, h: 128, d: 34, z: -40, r: 8 });
    for (const k of [0, 1]) { const y = 122 + k * 46; const hd = K.cyl({ ...iron, x: 0, y: 0, r: 21, h: 22, open: true, seg: 16 }); hd.rotation.x = Math.PI / 2; hd.position.set(355, -y, -14); }
    for (const [k, col, on] of [[0, '#ff5a4a', () => !dep()], [1, '#6aff9a', dep]]) { const y = 122 + k * 46; K.sphere({ x: 355, y, z: -22, r: 13, sz: 0.4, col: k ? '#1f3a2c' : '#4a2030' }); c3When(K, K.sphere({ x: 355, y, z: -20, r: 13.5, sz: 0.4, col, glow: 3.5, cast: false }), on); c3When(K, K.glow({ x: 355, y, z: -10, r: 70, col, opacity: 0.6 }), on); }
    const sigL = c3Light(K, { x: 355, y: 150, z: 60, int: 1.2, dist: 380, col: '#ff6a5a', emerg: false }); st.ticks.push(() => { sigL.color.set(dep() ? '#6aff9a' : '#ff6a5a'); });
    K.cyl({ ...iron, x: 355, y: 94, z: -40, r: 4, h: 40 }); K.box(c3Brass({ x: 362, y: 50, w: 30, h: 3, d: 3, z: -40 }));
    const arm = K.box({ x: 560, y: 228, w: 74, h: 14, d: 6, z: -40, col: '#e8524a', rz: -0.25 }); for (const sx of [14, 34, 54]) K.box({ x: 530 + sx, y: 228 - sx * 0.25 + 2, w: 10, h: 8, d: 7, z: -40, col: '#ffffff', rz: -0.25 });
    // telegraph wires to the canopy, with two sleepy birds
    for (const dy of [0, 8]) K.rope({ pts: [[408, 128 + dy, -40], [660, 165 + dy, -40], [910, 98 + dy, -300]], r: 0.9, col: '#1e1832' });
    for (const bx of [560, 610]) { K.sphere({ x: bx, y: 146, z: -40, r: 6, sx: 1.2, col: '#2a2640' }); K.sphere({ x: bx + 5, y: 140, z: -40, r: 3.5, col: '#2a2640' }); }
    // A-board
    { const g = K.group({ x: 570, y: 460, z: -60 }); for (const k of [-1, 1]) { const b = K.box({ parent: g, x: 0, y: 0, w: 68, h: 104, d: 4, col: '#5a3a2a' }); b.position.set(0, 52, k * 14); b.rotation.x = k * 0.16; }
      K.picture({ parent: g, x: 0, y: -55, z: 22, w: 56, h: 70, res: 4, key: 'c3aboard', rx: -0.16, draw(c, w, h) { c.fillStyle = '#1e2a3a'; c.fillRect(0, 0, w, h); c.font = '800 9px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff3d6'; c.fillText('TONIGHT', w / 2, 12); c.fillStyle = '#ffd25a'; c.fillText('COMET', w / 2, 27); c.fillText('LINE', w / 2, 38); c.fillStyle = '#c9e8ff'; c.fillText('9:00 sharp', w / 2, 54); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(4, 62, 30, 1); } }); }
    // the iron-and-glass canopy, its columns, posters, hanging sign, clock and flower baskets
    const cx0 = 900, cx1 = 2640;
    K.box({ x: (cx0 + cx1) / 2, y: 58, w: cx1 - cx0, h: 6, d: 430, z: -400, col: '#aab8f0', opacity: 0.3, metal: 0.5, rough: 0.1, cast: false });
    for (let x = cx0 + 20; x < cx1; x += 88) K.box({ x, y: 56, w: 5, h: 12, d: 430, z: -400, col: '#2a2444', metal: 0.5 });
    K.box({ ...iron, x: (cx0 + cx1) / 2, y: 108, w: cx1 - cx0 + 20, h: 18, d: 30, z: -190 }); K.box(c3Brass({ x: (cx0 + cx1) / 2, y: 100, w: cx1 - cx0 + 12, h: 3, d: 32, z: -190 }));
    K.box({ ...iron, x: (cx0 + cx1) / 2, y: 50, w: cx1 - cx0 + 20, h: 10, d: 440, z: -400 });
    for (let x = cx0; x < cx1; x += 20) K.sphere({ x: x + 10, y: 116, z: -174, r: 10, sy: 0.8, sz: 0.4, col: '#e8ddc8', rough: 0.8 });
    for (let x = cx0 + 2; x < cx1; x += 40) K.sphere({ x, y: 120, z: -168, r: 2.6, col: '#9b7bff', glow: 0.6 });
    for (const x of [1040, 1390, 1760, 2140, 2480]) {
      K.cyl({ ...iron, x, y: 440, z: -190, r: 9, h: 330 }); K.box({ ...iron, x, y: 460, w: 32, h: 30, d: 32, z: -190, r: 4 }); K.box(c3Brass({ x, y: 120, w: 26, h: 12, d: 26, z: -190, r: 3 }));
      for (const k of [-1, 1]) K.rope({ pts: [[x, 170, -190], [x + k * 14, 128, -190], [x + k * 60, 110, -190]], r: 2.4, col: '#3c3866' });
    }
    for (const [x, t1, t2, col] of [[1390, 'RIDE THE', 'NIGHT SKY', '#9b7bff'], [2140, 'LANTERN', 'FALL', '#ff8a5b']]) K.picture({ x, y: 305, z: -179, w: 52, h: 70, res: 4, key: 'c3poster' + t1, draw(c, w, h) { rr(c, 0, 0, w, h, 3); fs(c, '#fff3d6', 2); c.fillStyle = col; c.fillRect(4, 4, 44, 40); c.fillStyle = '#fff3d6'; star(c, 34, 16, 6, 2.5); c.fill(); c.fillStyle = INK; c.font = '800 8px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText(t1, w / 2, 54); c.fillText(t2, w / 2, 64); } });
    for (const hx of [1600, 1800]) K.cyl({ ...iron, x: hx, y: 196, z: -186, r: 1.2, h: 72 });
    c3Plate(K, { x: 1700, y: 210, z: -186, w: 260, h: 26, text: 'FOGMOOR JUNCTION · Platform 1', bg: '#2f2550', fg: COMETC3.cream, size: 15 });
    K.cyl({ ...iron, x: 2300, y: 138, z: -186, r: 1.5, h: 14 });
    { const m = K.cyl(c3Brass({ x: 0, y: 0, r: 24, h: 8, seg: 28 })); m.rotation.x = Math.PI / 2; m.position.set(2300, -162, -186); }
    for (const d of [false, true]) c3When(K, K.picture({ x: 2300, y: 162, z: -181, w: 38, h: 38, res: 4, alpha: true, key: 'c3clock' + d, draw(c, w, h) { c.fillStyle = '#fff8ea'; circ(c, 19, 19, 18.5); c.fill(); c.strokeStyle = INK; c.lineWidth = 1.5; for (let i = 0; i < 12; i++) { const a = i * TAU / 12; c.beginPath(); c.moveTo(19 + Math.cos(a) * 14, 19 + Math.sin(a) * 14); c.lineTo(19 + Math.cos(a) * 17, 19 + Math.sin(a) * 17); c.stroke(); } c.lineWidth = 2.5; const m = d ? 0.02 : 0.97, hh = d ? 0.75 : 0.72; c.beginPath(); c.moveTo(19, 19); c.lineTo(19 + Math.sin(TAU * m) * 15, 19 - Math.cos(TAU * m) * 15); c.moveTo(19, 19); c.lineTo(19 + Math.sin(TAU * hh) * 10, 19 - Math.cos(TAU * hh) * 10); c.stroke(); } }), () => !!dep() === d);
    for (const bx of [1210, 1575, 1950, 2400]) { K.rope({ pts: [[bx - 12, 150, -186], [bx, 124, -186], [bx + 12, 150, -186]], r: 0.8, col: COMETC3.ink }); K.lathe({ x: bx, y: 148, z: -186, pts: [[0, 0], [16, 0], [12, 14], [0, 14]], col: '#7a5238' }); for (let k = 0; k < 6; k++) K.sphere({ x: bx - 12 + k * 5, y: 145 - (k % 2) * 4, z: -180, r: 4, col: ['#ff8fb8', '#ffd25a', '#9b7bff', '#ff8a5b', '#fff3d6'][(k + bx) % 5] }); for (let k = 0; k < 4; k++) K.rope({ pts: [[bx - 12 + k * 8, 154, -186], [bx - 16 + k * 8, 170, -184], [bx - 10 + k * 8, 182 + M3.hsh(k + bx) * 14, -182]], r: 1.4, col: '#3c8a5a' }); }
    // the ticket booth (Hester whispers behind its counter)
    K.box({ x: 785, y: 460, w: 190, h: 170, d: 120, z: -120, col: '#4fb4b8', tex: 'fabric', tile: 16, rough: 0.6 });
    for (const px of [697, 873]) K.box(c3Brass({ x: px, y: 458, w: 10, h: 166, d: 124, z: -120 }));
    K.box({ x: 785, y: 406, w: 142, h: 90, d: 4, z: -59, col: '#ffe2a0', glow: 0.28, emissive: '#ffcf8a', r: 8, cast: false });
    for (const sx of [730, 836]) for (let r = 0; r < 4; r++) for (let q = 0; q < 2; q++) K.box({ x: sx + q * 12, y: 336 + r * 16, w: 8, h: 10, d: 3, z: -56, col: ['#ff8fb8', '#9b7bff', '#62c6c9', '#ffd25a'][(r + q) % 4] });
    { const pts = []; for (let i = 0; i <= 16; i++) { const a = i / 16; pts.push([668 + a * 234, 298 - Math.sin(a * Math.PI) * 70]); } K.extrude({ pts, d: 140, z: -120, col: '#7a5ac8', rough: 0.5, bevel: 3 }); }
    for (let x = 670; x < 902; x += 17) K.sphere({ x: x + 8, y: 302, z: -48, r: 9, sy: 0.7, sz: 0.4, col: COMETC3.gold });
    K.sphere(c3Brass({ x: 785, y: 222, z: -120, r: 7 })); K.cyl(c3Brass({ x: 785, y: 232, z: -120, r: 3, h: 10 }));
    c3Plate(K, { x: 785, y: 270, z: -48, w: 90, h: 24, text: 'TICKETS', bg: COMETC3.gold, fg: COMETC3.ink, size: 14 });
    // The counter used to stand in front of the walking lane (z 20..60): it hid Hester up to her glasses and swallowed
    // anyone walking past. It is now a low shelf on the booth front, behind the lane; Hester (behind: true) stands at the hatch.
    K.box({ x: 785, y: 460, w: 172, h: 44, d: 18, z: -14, col: '#3f9ea2', tex: 'fabric', tile: 16, r: 4 });
    K.box({ x: 785, y: 416, w: 184, h: 6, d: 26, z: -15, col: COMETC3.brass, metal: 0.6, rough: 0.55, r: 2 });
    for (const px of [704, 866]) K.box({ x: px, y: 460, w: 10, h: 44, d: 44, z: -38, col: '#3f9ea2', tex: 'fabric', tile: 16, r: 3 });
    K.picture({ x: 785, y: 436, z: -4.4, w: 110, h: 16, res: 3, alpha: true, key: 'c3whisper', draw(c, w, h) { c.font = '700 11px Nunito, sans-serif'; c.fillStyle = '#fff3d6'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Please whisper', w / 2, h / 2); } });
    K.sphere(c3Brass({ x: 846, y: 410, z: -15, r: 8, sy: 0.6 })); K.box({ x: 728, y: 410, w: 28, h: 2, d: 16, z: -15, col: '#fff8ea' });
    c3Light(K, { x: 700, y: 300, z: 60, int: 0.8, dist: 360, col: '#ffd690', emerg: false });   // off to one side and above: the old lamp sat right in front of her face
    // departures board with a clock
    K.box({ ...iron, x: 992, y: 460, w: 14, h: 220, d: 14, z: -60 }); K.box({ ...iron, x: 992, y: 460, w: 30, h: 20, d: 30, z: -60, r: 4 });
    K.box({ ...iron, x: 992, y: 346, w: 192, h: 120, d: 16, z: -60, r: 8 });
    for (const d of [false, true]) c3When(K, K.picture({ x: 992, y: 286, z: -51, w: 176, h: 104, res: 3, glow: 0.9, key: 'c3depart' + d, draw(c, w, h) { c.fillStyle = '#16122a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c9a24a'; c.lineWidth = 1.5; rr(c, 3, 3, w - 6, h - 6, 6); c.stroke(); c.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 4; i++) c.fillRect(6, 8 + i * 22, w - 12, 19); c.font = '800 12px monospace'; c.textBaseline = 'middle'; const rows = [['LANTERNFALL', '9:00'], ['via TWILIGHT TNL', ''], ['', ''], [d ? 'DEPARTED' : 'ON TIME', '']]; rows.forEach(([a, b], i) => { c.fillStyle = i === 3 ? '#7dffb0' : '#ffd25a'; c.fillText(a, 12, 18 + i * 22); c.fillText(b, 136, 18 + i * 22); }); } }), () => !!dep() === d);
    { const m = K.cyl(c3Brass({ x: 0, y: 0, r: 18, h: 6, seg: 24 })); m.rotation.x = Math.PI / 2; m.position.set(992, -206, -60); }
    K.picture({ x: 992, y: 206, z: -56, w: 26, h: 26, res: 4, alpha: true, key: 'c3bclock', draw(c, w, h) { c.fillStyle = '#fff8ea'; circ(c, 13, 13, 12.5); c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(13, 13); c.lineTo(12, 3); c.moveTo(13, 13); c.lineTo(6, 11); c.stroke(); } });
    // gas lamps, benches, luggage cart, flower boxes, milk churns, end railing
    [620, 1300, 1820, 2228, 2900].forEach((lx, i) => c3GasLamp(K, lx, 460, -120, i !== 2, { int: 1.4 }));   // two lamps moved to the gaps between cars, away from the name plates
    for (const bx of [1560, 2490]) { for (const k of [0, 1]) { K.box({ ...iron, x: bx + 6 + k * 100, y: 460, w: 6, h: 84, d: 50, z: -110 }); } for (let i = 0; i < 3; i++) K.box({ x: bx + 60, y: 412 + i * 6, w: 120, h: 5, d: 46 - i * 8, z: -110 + i * 8, col: '#a0623d', r: 2 }); for (let i = 0; i < 3; i++) K.box({ x: bx + 60, y: 380 + i * 8, w: 116, h: 6, d: 5, z: -134, col: '#b5764c', r: 2 }); }
    for (const [fx, z] of [[1700, -140], [2700, -140]]) { K.box({ x: fx + 40, y: 460, w: 80, h: 34, d: 40, z, col: '#7a5238', tex: 'planks', tile: 40, r: 3 }); for (let i = 0; i < 7; i++) K.sphere({ x: fx + 8 + i * 11, y: 420 - (i % 2) * 6, z: z + (i % 3 - 1) * 8, r: 5, col: ['#ff8fb8', '#ffd25a', '#9b7bff', '#ff8a5b', '#fff3d6'][i % 5] }); for (let i = 0; i < 8; i++) K.sphere({ x: fx + 6 + i * 10, y: 428, z, r: 7, col: '#3c8a5a', ico: 1 }); }
    for (const [x, h] of [[2620, 40], [2648, 34]]) K.lathe({ x, y: 460, z: -100, pts: [[0, 0], [11, 0], [11, -h + 8], [7, -h + 2], [7, -h - 6], [0, -h - 6]], col: '#b7c3d8', metal: 0.7, rough: 0.3 });
    for (let x = 2950; x < 3000; x += 14) K.cyl({ ...iron, x, y: 460, z: -40, r: 2.5, h: 50 }); c3RodX(K, 2944, 3004, 410, -40, 3, c3Brass({}));
    K.box({ x: 2976, y: 392, w: 36, h: 36, d: 4, z: -40, col: COMETC3.gold, r: 4 }); K.picture({ x: 2976, y: 374, z: -37.5, w: 30, h: 30, alpha: true, res: 4, key: 'c3bang', draw(c, w, h) { c.fillStyle = INK; c.font = '800 22px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('!', w / 2, h / 2 + 1); } }); K.box({ ...iron, x: 2976, y: 410, w: 4, h: 18, d: 4, z: -40 });
    // mooring post for the Kitefish
    K.cyl({ x: 214, y: 460, z: -10, r: 9, h: 28, col: '#6a4a32' }); K.cyl(c3Brass({ x: 214, y: 432, z: -10, r: 13, h: 6 }));
    // dark foreground rocks and ferns at the islet's edge
    for (let x = 120, i = 0; x < 3000; x += 560 + M3.hsh(i) * 300, i++) { K.sphere({ x, y: 548, z: 300, r: 60, sx: 1.6, sy: 0.6, ico: 1, flat: true, col: '#1c1630', rough: 1 }); c3Fern(K, x + 30, 520, 300, 1.4); }
  },
});
c3Actor('comet_platform', 'The Kitefish').model3d = (K) => c3Kitefish(K, 0.78);
SCENES.comet_platform.plats[3].model3d = (K, p) => {
  K.box({ x: 78, y: 16, w: 168, h: 16, d: 84, z: -10, col: '#7a5238', tex: 'planks', tile: 40, r: 3 });
  for (const px of [4, 160]) K.box(c3Brass({ x: px, y: 0, w: 6, h: 34, d: 6, z: 28 }));
  K.box({ x: 78, y: 36, w: 136, h: 20, d: 70, z: -10, col: '#3a3350', r: 3 });
  for (const wx of [14, 142]) { const w = K.cyl({ x: 0, y: 0, r: 14, h: 8, col: '#2a2440', metal: 0.5 }); w.rotation.x = Math.PI / 2; w.position.set(wx, -54, 28); }
  K.rope({ pts: [[-6, 6, -10], [-24, -14, -10], [-40, -30, -10]], r: 2.5, col: '#c9a24a' });
  c3When(K, c3Merged(K, { x: 0, y: 0, z: 0 }, () => { c3Suitcase(K, 6, 0, 70, 46, '#e8524a', -36, 40, '#7a2a3e'); c3Suitcase(K, 82, 0, 64, 38, '#62c6c9', -36, 40); c3Suitcase(K, 176, 68, 56, 30, '#ffd25a', -44, 36); }), () => !F('comet_departed'));   // (the yellow case stood on top and hid the caboose's name plate)
};

// ===== The Roof: a runaway train racing along a sky-high viaduct =====
const C3_ROOFCARS = [[0, 1150, 420, '#5a3a9a', 'LOUNGE'], [1290, 2400, 420, '#4a3a8a', 'DINING'], [2540, 3500, 440, '#3a2f6a', 'TENDER'], [3640, 4880, 420, '#2f2a6a', 'COMET LINE']];
c3Patch('comet_roof', {
  ...c3Common(), floorZ: [-92, 92],
  env3d: { sun: ['#d6dcff', 1.9, [0.45, 0.8, 0.4]], hemi: ['#9a8ae8', '#3a2440', 0.9], fog: ['#7a5a9a', 2400, 14000], bloom: [0.6, 0.6, 0.8] },
  set3d(K) {
    const st = c3Begin(this), R = cometRoof; c3DropWalls(this);
    c3World(K, { kind: 'dusk', hz: 312, moon: [800, 96, 1.6], comet: [250, 80], cometS: 1.3, beacons: true, beaconZ: -900, cloudF: 1.2 });
    // car bodies (their roofs are the ground) with lit windows facing you
    for (const [a, b, y, col, name] of C3_ROOFCARS) {
      const zf = 96;
      // on the windowed cars the name plate takes the place of the window nearest the middle (it used to lie across two windows)
      let plateX = null; if (name === 'LOUNGE' || name === 'DINING') for (let x = a + 40; x < b - 60; x += 90) if (plateX == null || Math.abs(x + 25 - (a + b) / 2) < Math.abs(plateX - (a + b) / 2)) plateX = x + 25;
      K.box({ x: (a + b) / 2, y: 540, w: b - a + 8, h: 540 - y + 1, d: 192, col, rough: 0.35, metal: 0.25 });
      K.box({ x: (a + b) / 2, y: y - 0.5, w: b - a + 4, h: 3, d: 72, col: '#4a3e6a', tex: 'planks', tile: 60, rough: 0.6 });
      K.box({ x: (a + b) / 2, y: y + 6, w: b - a + 14, h: 8, d: 200, col: '#2f2550', r: 3, metal: 0.3 });
      K.box(c3Brass({ x: (a + b) / 2, y: y + 24, w: b - a, h: 5, d: 194 })); K.box(c3Brass({ x: (a + b) / 2, y: 526, w: b - a, h: 5, d: 194 }));
      K.box({ x: (a + b) / 2, y: y + 122, w: b - a + 2, h: 24, d: 196, col: shade(col, -0.22) });
      if (name === 'TENDER') { c3Plate(K, { x: a + (b - a) * 0.25, y: y + 62, z: zf + 2, w: 150, h: 26, text: '★ STARCOAL ★', bg: shade(col, 0.05), fg: '#ffd25a', size: 15, frame: false }); c3Plate(K, { x: a + (b - a) * 0.75, y: y + 62, z: zf + 2, w: 150, h: 26, text: '★ STARCOAL ★', bg: shade(col, 0.05), fg: '#ffd25a', size: 15, frame: false }); }
      else if (name === 'COMET LINE') {
        for (let i = 0; i < 3; i++) K.box(c3Brass({ x: (a + 140 + b - 20 - i * 30) / 2, y: y + 44 + i * 14, w: b - 20 - i * 30 - a - 140, h: 5, d: 2, z: zf + 1 }));
        K.box(c3Brass({ x: a + 75, y: y + 93, w: 76, h: 62, d: 4, z: zf + 1, r: 10 })); K.box({ x: a + 75, y: y + 90, w: 66, h: 52, d: 2, z: zf + 3.5, col: '#ffe2a0', glow: 1.6, r: 8, cast: false });
      } else for (let x = a + 40; x < b - 60; x += 90) { if (x + 25 === plateX) continue; K.box(c3Brass({ x: x + 25, y: y + 91, w: 56, h: 58, d: 4, z: zf + 1, r: 10 })); K.box({ x: x + 25, y: y + 88, w: 50, h: 52, d: 2, z: zf + 3.5, mat: c3GlassMat('#ffe2a0', '#ffb870', 0.95), r: 8, cast: false }); K.box({ x: x + 7, y: y + 88, w: 10, h: 52, d: 1, z: zf + 5, col: name === 'DINING' ? '#e0a040' : '#b0405a', cast: false }); }
      c3Plate(K, { x: plateX ?? (a + b) / 2, y: plateX != null ? y + 62 : 506, z: zf + 2, w: name.length * 9 + 22, h: 20, text: name, size: 12 });
      // bogies with spinning wheels
      for (const bx of [a + 60, b - 60]) { K.box({ x: bx, y: 556, w: 76, h: 14, d: 150, col: '#2a2438', metal: 0.5 }); for (const k of [-18, 18]) { const wg = K.group({ x: bx + k, y: 556, z: zf - 10, dynamic: true }); const t = K.torus({ parent: wg, x: 0, y: 0, r: 9, t: 2.5, col: '#5a5272', metal: 0.7 }); for (let i = 0; i < 3; i++) K.box({ parent: wg, x: 0, y: 9, w: 2, h: 18, d: 2, col: '#5a5272', rz: i * Math.PI / 3 }).position.y = 0; M3.bake(wg); st.ticks.push(() => { wg.rotation.z = -cometTrain.scroll * 0.05; }); } }
    }
    // couplings and bellows between the cars
    for (const gx of COMET_GAPS) { K.box({ x: gx, y: 552, w: 140, h: 24, d: 120, col: '#2a2a40', tex: 'fabric', tile: 14, rough: 0.9 }); K.box({ x: gx, y: 546, w: 60, h: 10, d: 16, z: 40, col: '#4a4260', metal: 0.7 }); }
    for (const [x, w] of [[1130, 180], [2380, 180], [3480, 180]]) K.box({ x: x + w / 2, y: 536, w, h: 16, d: 96, col: '#5a6683', tex: 'metal', tile: 64, metal: 0.55, rough: 0.45 });
    // the lounge's glass dome (its brass frame is a platform at y 352), the open hatch
    K.sphere({ x: 590, y: 420, z: 0, r: 122, sy: 0.56, sz: 0.62, col: '#a8c0ff', opacity: 0.5, metal: 0.6, rough: 0.06, cast: false });
    K.sphere({ x: 590, y: 422, z: 0, r: 112, sy: 0.5, sz: 0.55, col: '#ffcf8a', glow: 1.4, cast: false });
    for (let i = 1; i < 5; i++) K.box(c3Brass({ x: 470 + i * 48, y: 420, w: 4, h: 66, d: 120 }));
    K.box(c3Brass({ x: 590, y: 360, w: 248, h: 8, d: 120, r: 3 }));
    K.box({ x: 205, y: 419, w: 70, h: 6, d: 60, col: '#16122a' }); K.box({ x: 205, y: 418, w: 58, h: 2, d: 50, col: '#ffd690', glow: 1.6, cast: false });
    { const h = K.box({ x: 0, y: 0, w: 10, h: 70, d: 60, col: COMETC3.wood }); h.position.set(252, -440, 0); h.rotation.z = -1.1; }
    // roof vents, pennants that show the wind
    for (const vx of [1500, 1750, 2050, 2250]) K.box({ x: vx, y: 420, w: 40, h: 20, d: 40, z: -50, col: '#7a7a9a', metal: 0.6, r: 4 });
    for (const vx of [880, 1620, 1900, 3900, 4400]) K.box({ x: vx, y: 420, w: 18, h: 16, d: 18, z: -50, col: '#3a3060', r: 5 });
    for (const px of [260, 1500, 2200, 3800]) { const y0 = cometRoofSurf(px) || 420; K.cyl({ x: px, y: y0, z: -60, r: 2, h: 90, col: '#c9c9d9', metal: 0.8 }); const pen = K.group({ x: px, y: y0 - 86, z: -60, dynamic: true }); K.extrude({ parent: pen, pts: [[0, 0], [-60, 10], [0, 20]], d: 1, col: '#e8524a', side: THREE.DoubleSide }); st.ticks.push((t) => { const g = R.gust; pen.rotation.y = Math.sin(t * (g ? 14 : 6) + px) * (g ? 0.15 : 0.35); pen.scale.x = g ? 1.5 : 1; }); }
    // the tender's open top: a hill of glittering starcoal (two humps are platforms)
    const rocks = [];
    for (let i = 0; i < 160; i++) { const x = 2550 + M3.hsh(i * 1.3) * 940, sy = 436 - Math.sin(x * 0.02) * 10 - (x > 2700 && x < 2850 ? 30 : 0) - (x > 3120 && x < 3260 ? 40 : 0); rocks.push([x, sy + 8 + M3.hsh(i * 2.1) * 10, (M3.hsh(i * 5) - 0.5) * 170, 7 + M3.hsh(i * 3.7) * 7]); }
    { const T3 = THREE, mesh = new T3.InstancedMesh(M3.geo('c3rock', () => new T3.IcosahedronGeometry(1, 0)), M3.std('#3a2f62', { flat: true, rough: 0.35, metal: 0.3 }), rocks.length), m4 = new T3.Matrix4(), q = new T3.Quaternion(), e = new T3.Euler(); rocks.forEach(([x, y, z, r], i) => { e.set(i, i * 2, i * 3); q.setFromEuler(e); m4.compose(new T3.Vector3(x, -y, z), q, new T3.Vector3(r * 1.3, r, r)); mesh.setMatrixAt(i, m4); }); mesh.castShadow = true; mesh.receiveShadow = true; K.add(mesh); }
    for (const [x, y, w] of [[2700, 404, 150], [3120, 396, 140]]) { K.sphere({ x: x + w / 2, y: y + 38, z: 0, r: w / 2 + 6, sy: 0.55, sz: 0.9, ico: 1, flat: true, col: '#2a2050', rough: 0.5 }); K.box({ x: x + w / 2, y: y + 3, w: w - 8, h: 6, d: 70, col: '#6a5aa0', r: 3 }); }
    K.motes({ x1: 2560, x2: 3480, y1: 400, y2: 450, z1: -80, z2: 80, n: 50, size: 9, col: '#e6dcff', kind: 'float' });
    // locomotive: cab roof, steam dome, smokestack (a wall), bell, headlamp, the heart porthole
    K.box({ x: 4130, y: 420, w: 64, h: 14, d: 80, col: '#221c35', r: 3 });
    K.sphere(c3Brass({ x: 4180, y: 420, z: -60, r: 18, sy: 0.9 }));
    K.lathe({ x: 4330, y: 420, z: 0, pts: [[0, 0], [30, 0], [30, -60], [36, -84], [0, -84]], col: '#221c35', metal: 0.5, rough: 0.4 });
    K.cyl(c3Brass({ x: 4330, y: 330, z: 0, r: 40, h: 8 }));
    K.lathe({ x: 4520, y: 420, z: -60, pts: [[0, 0], [16, 0], [14, -10], [10, -20], [0, -24]], ...c3Brass({}) });
    { const st2 = K.extrude({ pts: Array.from({ length: 10 }, (_, i) => { const a = i / 10 * TAU - Math.PI / 2, r = i % 2 ? 9 : 22; return [Math.cos(a) * r, Math.sin(a) * r]; }), d: 6, col: COMETC3.gold, metal: 0.7, rough: 0.3, bevel: 2 }); st2.position.set(4600, -476, 99); }
    K.extrude({ pts: [[4880, 420], [4900, 440], [4912, 500], [4900, 540], [4880, 540]], d: 190, col: '#3a2f7a', metal: 0.3 });
    K.box({ x: 4900, y: 478, w: 22, h: 30, d: 34, col: '#221c35', r: 4 }); K.box({ x: 4913, y: 474, w: 4, h: 22, d: 24, col: '#fff6d0', glow: 4, cast: false });
    const head = c3Glow(K, { x: 4930, y: 464, z: 40, r: 140, col: '#fff0c0', opacity: 0.6, emerg: false });
    c3Light(K, { x: 4960, y: 470, z: 120, int: 1.4, dist: 560, col: '#fff0c8', emerg: false });
    K.torus(c3Brass({ x: 3970, y: 482, z: 97, r: 22, t: 4 }));
    K.sphere({ x: 3970, y: 482, z: 95, r: 19, sz: 0.3, col: '#2a2050' });
    const hl = c3Heart(K, 3970, 482, 100, 13, {}); st.ticks.push(() => { const live = F('comet_restarted') || F('comet_caught'); hl.scale.setScalar(live ? 1 : 0.7); head.material.opacity = R.final ? 0.85 : 0.6; });
    // steam trail streaming back from the smokestack
    const puffs = []; for (let i = 0; i < 10; i++) puffs.push(K.sphere({ x: 4330, y: 320, z: 0, r: 1, col: '#f4eeff', rough: 1, opacity: 0.55, cast: false, ico: 2 }));
    puffs.forEach((p) => K.when(p, () => true));
    st.ticks.push((t) => puffs.forEach((p, i) => { const k = (t * 1.4 + i / 10) % 1, sz = 18 + k * 60; p.position.set(4330 - k * 620, -(312 - k * 120 - Math.sin(k * 4 + i) * 10), -20 - k * 60); p.scale.setScalar(sz); p.material.opacity = 0.55 * (1 - k); }));
    // the viaduct far below, rushing past: deck, sleepers, rails, arches
    K.box({ x: 2450, y: 586, w: 7000, h: 16, d: 230, col: '#4a4460', tex: 'stone', tile: 80 });
    for (const k of [-46, 46]) K.box({ x: 2450, y: 566, w: 7000, h: 6, d: 7, z: k, col: '#c9a24a', metal: 0.85, rough: 0.3 });
    const VL = 1440;
    c3Layer(K, 0, 1, (off) => {
      for (let x = 0; x < VL; x += 40) K.box({ x: off + x, y: 571, w: 24, h: 6, d: 150, col: '#5a3018' });
      for (let x = 0; x < VL; x += 360) { K.box({ x: off + x + 30, y: 1300, w: 70, h: 720, d: 200, col: '#6a6282', tex: 'stone', tile: 80, cast: false, glow: 0.25, emissive: '#3a2a5a' }); const pts = []; for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12; pts.push([off + x + 65 + 145 + Math.cos(a) * 145, 760 - Math.sin(a) * 150]); } pts.push([off + x + 65, 594], [off + x + 355, 594]); K.extrude({ pts: [[off + x + 65, 594], [off + x + 355, 594], ...pts.slice(0, 13)], d: 190, col: '#7a7292', tex: 'stone', tile: 80, cast: false, glow: 0.25, emissive: '#3a2a5a' }); for (const k of [-110, 110]) K.box({ x: off + x + 180, y: 560, w: 360, h: 14, d: 8, z: k, col: '#3c3660', metal: 0.4 }); }
    }, { L: VL });
    c3Layer(K, -260, 1.4, (off, L) => { const list = []; for (let i = 0; i < 9; i++) c3Bank(list, off + (i + M3.hsh(i) * 0.5) * L / 9, 760, -260, 1.1, 1.5, C3_CLOUD.near, i * 13); c3Instanced(K, list, c3CloudMat('dusk')); }, { L: 2600 });
    // the tunnel (built once, slid into place while it passes)
    const tun = K.group({ x: 0, y: 0, z: 0, dynamic: true }); st.tun = tun;
    K.into(tun, () => {
      const len = 1500;
      K.box({ x: len / 2, y: 360, w: len, h: 600, d: 600, z: 0, col: '#3a3050', tex: 'brick', tile: 70, rough: 0.95 });
      K.box({ x: len / 2, y: 1100, w: len, h: 740, d: 40, z: -280, col: '#2a2240', tex: 'brick', tile: 70 });
      for (let k = 120; k < len; k += 300) { K.box({ x: k, y: 324, w: 16, h: 20, d: 16, z: -250, col: '#ffe2a0', glow: 3, cast: false }); K.glow({ x: k, y: 320, z: -230, r: 80, col: '#ffc878', opacity: 0.6 }); }
      for (const px of [-40, len - 10]) { K.box({ x: px + 25, y: 360, w: 50, h: 480, d: 640, col: '#5a4a6a', tex: 'stone', tile: 60 }); for (let i = 0; i < 5; i++) K.sphere({ x: px + 25, y: -40 + i * 80, z: 300, r: 12, sy: 0.5, col: '#4f9a6a' }); }
      K.box({ x: len / 2, y: 800, w: len + 100, h: 30, d: 30, z: 330, col: '#1a1428' });
    });
    tun.visible = false;
    // Mr. Wickery dangling from the headlamp
    if (typeof buildAvatar3D === 'function') { const inst = buildAvatar3D(COMET_LOOK.wick); K.add(inst.root, { dynamic: true }); st.wick = inst; }
    // rushing fog wisps near the lens
    const wisps = []; for (let i = 0; i < 5; i++) { const m = c3AddMesh(K, M3.geo('c3plane1', () => new THREE.PlaneGeometry(1, 1)), M3.basic('#f0e8ff', { opacity: 0.3, map: glowTex() }), 0, 0, 260); m.material.depthWrite = false; m.scale.set(520, 70, 1); m.userData.dynamic = true; wisps.push(m); }
    st.ticks.push((t) => { const sp = 600 + cometTrain.spd * 900; wisps.forEach((m, i) => { const sx = cmod(-t * sp * (0.8 + i * 0.15) + i * 420, W + 900) - 450, sy = (i % 2 ? H - 20 : 30) + Math.sin(i * 3) * 20, s = c3Scale(260); m.position.set(cam.x + 480 + (sx - 480) / s, -(cam.y + 270 + (sy - 270) / s), 260); }); });
  },
  tick3dX(t) {
    const st = C3S.cur, R = cometRoof;
    if (st.tun) { const tn = R.tunnel; st.tun.visible = !!(tn && tn.phase === 'pass'); if (st.tun.visible) st.tun.position.x = tn.x; }
    if (st.wick) { st.wick.root.visible = !!R.wickHang; if (R.wickHang) { st.wick.root.position.set(4900, -(560 + Math.sin(t * 3) * 4), 30); st.wick.root.rotation.z = Math.sin(t * 2) * 0.1; st.wick.update({ facing: -1, air: true, t, dt: 1 / 60, seed: 3, mood: 'wow', talking: Math.sin(t * 6) > 0 }); } }
  },
  over2d(c) {
    const R = cometRoof;
    if (R.wickHang && !C3S.cur.wick) { c.save(); c.translate(4900, 560 + Math.sin(T * 3) * 4); c.rotate(Math.sin(T * 2) * 0.1); c.scale(AV, AV); drawAvatar(c, COMET_LOOK.wick, { facing: -1, air: true, t: T, mood: 'wow', talking: Math.sin(T * 6) > 0 }); c.restore(); }
    const w = cometActor('comet_roof', 'Mr. Wickery');
    if (w && !R.final && !R.wickHang && Math.abs(P.x - w.x) < 900) {
      const lines = ['Catch me if you can!', 'Toodle-oo!', 'Mind the gap!', 'Lanterns! Half price for pursuers!', 'You’ll never catch me!', 'Doo-dee-doo-dee-DOO!'];
      const s = R.tunnel && R.tunnel.phase === 'warn' ? 'TUNNEL! Get down between the cars! Ha!' : lines[Math.floor(T / 3) % lines.length];
      c.font = '800 14px Nunito, sans-serif'; const tw = c.measureText(s).width + 20; const bx = clamp(w.x - tw / 2, cam.x + 10, cam.x + W - tw - 10), by = Math.max(cam.y + 130, w.y - 176);
      rr(c, bx, by, tw, 28, 12); fs(c, '#fff', 2.5); c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, bx + tw / 2, by + 14);
    }
  },
});
SCENES.comet_roof.plats.forEach((p) => { if (p.s === 'metal' && p.y === 520) p.model3d = () => { }; });
c3Actor('comet_roof', 'The Comet Heart').model3d = (K) => { c3Heart(K, 0, -40, 0, 26); };
// geysers and gulls on the roof get 3D bodies
const _c3Geyser = cometGeyser;
cometGeyser = function (x, gy, hgt, period, ph) {
  return Object.assign(_c3Geyser(x, gy, hgt, period, ph), { x, model3d(K) {
    K.box({ x: 0, y: gy + 2, w: 32, h: 14, d: 40, col: '#9a9ab4', metal: 0.6, r: 5 }); K.cyl(c3Brass({ x: 0, y: gy - 10, r: 9, h: 8 }));
    for (let i = 0; i < 4; i++) K.box({ x: -12 + i * 8, y: gy - 2, w: 8, h: 3, d: 41, col: i % 2 ? '#ffd25a' : COMETC3.ink });
    const jet = c3AddMesh(K, new THREE.CylinderGeometry(30, 9, hgt, 16, 1, true), M3.basic('#f4eeff', { add: true, opacity: 0.5 }), 0, gy - 16 - hgt / 2, 0); jet.material.depthWrite = false;
    const warn = K.motes({ x1: -6, x2: 6, y1: gy - 50, y2: gy - 18, z1: -6, z2: 6, n: 10, size: 16, col: '#ffffff', kind: 'rise', add: false, opacity: 0.6 });
    return (t, dt, h) => { jet.visible = !!h.on; warn.visible = !!h.warn; jet.scale.x = jet.scale.z = 1 + Math.sin(t * 30) * 0.1; };
  } });
};
{ const mk = SCENES.comet_roof.hazards; SCENES.comet_roof.hazards = () => mk().map((h) => (h.f !== undefined && !h.model3d ? Object.assign(h, { model3d(K) { const g = K.group({ x: 0, y: 0, z: -10, s: 1.3 }); K.sphere({ parent: g, x: 0, y: 0, r: 12, sx: 1.4, sy: 0.8, col: '#f4f4fa' }); K.sphere({ parent: g, x: 14, y: -6, r: 7, col: '#f4f4fa' }); K.cone({ parent: g, x: 22, y: -6, r: 2.5, h: 8, rz: -Math.PI / 2, col: '#ffb030' }); K.sphere({ parent: g, x: 16, y: -9, z: 5, r: 1.6, col: COMETC3.ink }); const wl = K.group({ parent: g, x: 0, y: -4, z: 0 }), wr = K.group({ parent: g, x: 0, y: -4, z: 0 }); K.box({ parent: wl, x: 0, y: 0, w: 16, h: 2, d: 26, z: 13, col: '#dfe0ec' }); K.box({ parent: wr, x: 0, y: 0, w: 16, h: 2, d: 26, z: -13, col: '#dfe0ec' }); return (t, dt, hz) => { const a = Math.sin(t * 12) * 0.7; wl.rotation.x = a; wr.rotation.x = -a; g.scale.x = 1.3 * (hz.f || 1); }; } }) : h)); }

// ===== Lanternfall Station: the city of a thousand lights =====
c3Patch('comet_lanternfall', {
  ...c3Common(), floorZ: [-230, 340],
  env3d: { sky: C3_SKY.lantern, fog: ['#b06a8a', 2000, 12000], sun: ['#ffd0a0', 1.3, [-0.4, 0.75, 0.55]], hemi: ['#ffb0c8', '#4a2440', 0.95], bloom: [0.7, 0.55, 0.78], grade: { warm: [1.08, 1.0, 0.92] } },
  set3d(K) {
    const st = c3Begin(this);
    c3World(K, { kind: 'lantern', hz: 300, moon: [820, 90, 1.1], comet: [300, 70], beacons: false, drift: 10, roofCol: '#b0405a' });
    // the city on islets beyond the station
    for (let i = 0; i < 6; i++) {
      const z = -1700 - (i % 3) * 700, s = c3Scale(z), x = -400 + i * 620 + M3.hsh(i) * 200, y = st.cy0 + (296 - (i % 2) * 20 - 270) / s;
      K.into(K.group({ x, y, z, s: 1 / s * 0.9 }), () => {
        const wide = 140 + M3.hsh(i * 5) * 60;
        K.cyl({ x: 0, y: 120, rt: wide, rb: 8, h: 120, seg: 8, col: '#5a3a6a', flat: true, rough: 1 });
        for (let b = 0, bx = -wide * 0.8; bx < wide * 0.75; b++) { const bw = 20 + M3.hsh(bx + i) * 22, bh = 34 + M3.hsh(bx * 1.7 + i) * 80; K.box({ x: bx + bw / 2, y: 0, w: bw, h: bh, d: bw, col: '#4e3264', rough: 0.8 }); if (M3.hsh(bx * 2.3) > 0.5) K.cone({ x: bx + bw / 2, y: -bh, r: bw * 0.72, h: 18, seg: 4, ry: Math.PI / 4, col: '#6a3a6a' }); else K.sphere({ x: bx + bw / 2, y: -bh, r: bw / 2, sy: 0.8, col: '#6a3a6a' }); for (let wy = -bh + 8; wy < -6; wy += 12) for (let wx = 5; wx < bw - 4; wx += 8) if (M3.hsh(wx * 1.3 + wy * 2.7 + bx) > 0.62) K.box({ x: bx + wx, y: wy, w: 4, h: 5, d: 1, z: bw / 2 + 0.6, col: '#ffcf7a', glow: 1.8, cast: false }); bx += bw + 4; }
        for (let k = 0; k < 9; k++) K.sphere({ x: -wide * 0.6 + k / 8 * wide * 1.2, y: -60 + Math.sin(k / 8 * Math.PI) * 26, z: 30, r: 4, col: '#ffb86a', glow: 3, cast: false });
      });
    }
    // sky lanterns drifting upward
    K.motes({ x1: -1200, x2: 3600, y1: -900, y2: 500, z1: -3000, z2: -500, n: 140, size: 26, col: '#ffb46a', kind: 'rise', opacity: 0.9 });
    const sky = [];
    for (let i = 0; i < 9; i++) { const g = K.group({ x: 0, y: 0, z: -260 - M3.hsh(i * 3) * 700, dynamic: true }); K.lathe({ parent: g, x: 0, y: 0, pts: [[4, 0], [9, -4], [11, -16], [9, -26], [0, -28]], col: ['#ffb86a', '#ff9a6a', '#ffd27a'][i % 3], glow: 1.8, emissive: '#ff9a40', rough: 0.8, cast: false }); K.glow({ parent: g, x: 0, y: -12, z: 0, r: 30, col: '#ffc070', opacity: 0.7 }); sky.push([g, M3.hsh(i * 2.1) * 2600 - 150, M3.hsh(i * 4.7) * 700, 8 + M3.hsh(i + 1) * 14]); }
    st.ticks.push((t) => sky.forEach(([g, x0, y0, sp], i) => { g.position.x = x0 + Math.sin(t * 1.3 + i) * 3; g.position.y = -(cmod(y0 - t * sp, 760) - 140); }));
    // track bed and the Comet Line resting at the platform
    K.box({ x: 1150, y: 462, w: 2380, h: 10, d: 26, z: -220, col: '#b3afd0', tex: 'stone', tile: 60, rough: 0.8 });
    c3Track(K, -400, 2800, 520, -500, -232);
    const top = 200, bot = 490, z = -360;
    c3CarOut(K, { x: 760, w: 300, top, bot, z, col: '#4a3a8a', label: 'SLEEPER', people: true, curtain: '#9b7bff', labelX: 890, labelY: 332 });
    c3CarOut(K, { x: 1076, w: 320, top, bot, z, col: '#5a3a9a', label: 'LOUNGE', dome: true, people: true, door: 1106, labelX: 1236, labelY: 332 });
    c3CarOut(K, { x: 1412, w: 300, top, bot, z, col: '#4a3a8a', label: 'DINING', people: true, curtain: '#e0a040', labelX: 1560, labelY: 332 });
    c3CarOut(K, { x: 1728, w: 130, top: top + 40, bot, z, col: '#3a2f6a', wins: 0, label: 'TENDER', labelX: 1808, labelY: 292, labelW: 62 });
    // the lounge car's door for the "Lounge Car Door" spot (x 1094): warm light, a brass step, a doormat and a small sign
    K.box(c3Brass({ x: 1106, y: 474, w: 60, h: 6, d: 30, z: z + 90, r: 2 })); K.box({ x: 1106, y: 462, w: 54, h: 3, d: 20, z: -206, col: '#b0405a', tex: 'fabric', tile: 16, cast: false });
    c3Glow(K, { x: 1106, y: 380, z: z + 86, r: 70, col: '#ffd690', opacity: 0.45, emerg: false });
    c3Plate(K, { x: 1106, y: 252, z: z + 80, w: 62, h: 14, text: 'ALL ABOARD', bg: COMETC3.ink, fg: COMETC3.gold, size: 8.5 });
    c3LocoOut(K, { x: 1874, w: 300, top: 210, bot, z });
    K.motes({ x1: 2070, x2: 2100, y1: 20, y2: 190, z1: -370, z2: -350, n: 18, size: 70, col: '#ffffff', kind: 'rise', add: false, opacity: 0.3 });
    // the station house: brick walls, arched lit windows, a clock tower with a star
    const sx = 70, sw = 440, gy = 460, wt = 230, hz = -170;
    K.box({ x: sx + sw / 2, y: gy, w: sw, h: gy - wt, d: 150, z: hz, col: '#efd9b8', tex: 'brick', tile: 80, rough: 0.8 });
    K.box({ x: sx + sw / 2, y: gy - 42, w: sw + 12, h: 10, d: 158, z: hz, col: '#b0405a' });
    { const pts = [[sx - 30, wt + 4], [sx + 60, wt - 70], [sx + sw - 60, wt - 70], [sx + sw + 30, wt + 4]]; K.extrude({ pts, d: 170, z: hz, col: '#b0405a', tex: 'shingle', tile: 50 }); }
    for (const cx of [sx + 90, sx + sw - 90]) { K.box({ x: cx, y: wt - 60, w: 24, h: 50, d: 24, z: hz - 20, col: '#8a5a4a', tex: 'brick', tile: 40 }); K.box({ x: cx, y: wt - 106, w: 32, h: 10, d: 32, z: hz - 20, col: '#6a3a2a' }); }
    const tx = sx + sw / 2;
    K.box({ x: tx, y: wt - 50, w: 88, h: 120, d: 88, z: hz - 10, col: '#e6cca8', tex: 'brick', tile: 60 });
    K.cone({ x: tx, y: wt - 170, z: hz - 10, r: 70, h: 64, seg: 4, ry: Math.PI / 4, col: '#7a5ac8', rough: 0.5 });
    K.cyl(c3Brass({ x: tx, y: wt - 232, z: hz - 10, r: 2, h: 34 }));
    { const s = K.extrude({ pts: Array.from({ length: 10 }, (_, i) => { const a = i / 10 * TAU - Math.PI / 2, r = i % 2 ? 4 : 10; return [Math.cos(a) * r, Math.sin(a) * r]; }), d: 4, col: COMETC3.gold, glow: 1.2, metal: 0.6, bevel: 1.5 }); s.position.set(tx, -(wt - 270), hz - 10); }
    { const m = K.cyl(c3Brass({ x: 0, y: 0, r: 30, h: 6, seg: 28 })); m.rotation.x = Math.PI / 2; m.position.set(tx, -(wt - 116), hz + 35); }
    K.picture({ x: tx, y: wt - 116, z: hz + 38.5, w: 48, h: 48, res: 4, alpha: true, key: 'c3lfclock', draw(c, w, h) { c.fillStyle = '#fff8ea'; circ(c, 24, 24, 23.5); c.fill(); c.strokeStyle = INK; c.lineWidth = 1.5; for (let i = 0; i < 12; i++) { const a = i * TAU / 12; c.beginPath(); c.moveTo(24 + Math.cos(a) * 18, 24 + Math.sin(a) * 18); c.lineTo(24 + Math.cos(a) * 22, 24 + Math.sin(a) * 22); c.stroke(); } c.lineWidth = 3; c.beginPath(); c.moveTo(24, 24); c.lineTo(36, 32); c.moveTo(24, 24); c.lineTo(22, 6); c.stroke(); } });
    c3Plate(K, { x: tx, y: wt + 31, z: hz + 77, w: 220, h: 34, text: 'LANTERNFALL', bg: '#fff3d6', fg: '#7a2a4e', size: 20, font: 'Sniglet, Nunito, sans-serif' });
    for (const wx of [sx + 50, sx + 140, sx + 300, sx + 390]) {
      const pts = [[wx - 24, 400], [wx - 24, 320]]; for (let i = 1; i < 12; i++) { const a = Math.PI + i / 12 * Math.PI; pts.push([wx + Math.cos(a) * 24, 320 + Math.sin(a) * 24]); } pts.push([wx + 24, 320], [wx + 24, 400]);
      K.extrude({ pts, d: 8, z: hz + 74, col: '#7a4527' });
      K.extrude({ pts: pts.map(([x, y]) => [wx + (x - wx) * 0.76, 400 + (y - 400) * 0.94]), d: 4, z: hz + 79, col: '#ffd890', glow: 1.15, emissive: '#ffb860' });
      K.box({ x: wx, y: 400, w: 3, h: 90, d: 3, z: hz + 82, col: '#7a4527' }); K.box({ x: wx, y: 352, w: 36, h: 3, d: 3, z: hz + 82, col: '#7a4527' });
      K.box({ x: wx, y: 418, w: 48, h: 14, d: 20, z: hz + 82, col: '#8a5a35' }); for (let k = 0; k < 4; k++) K.sphere({ x: wx - 16 + k * 11, y: 400, z: hz + 84, r: 5, col: ['#ff8fb8', '#ffd25a', '#9b7bff', '#ff8a5b'][k] });
    }
    { const pts = [[230, 460], [230, 384]]; for (let i = 1; i < 12; i++) { const a = Math.PI + i / 12 * Math.PI; pts.push([260 + Math.cos(a) * 30, 384 + Math.sin(a) * 30]); } pts.push([290, 384], [290, 460]); K.extrude({ pts, d: 8, z: hz + 76, col: '#7a4527', tex: 'planks', tile: 40 }); }
    for (const lx of [210, 310]) K.box({ x: lx, y: 338, w: 14, h: 20, d: 14, z: hz + 84, col: '#ffe7a0', glow: 1.4, cast: false });   // above head height: at face height their glow bled over whoever stood at the door
    c3Light(K, { x: 330, y: 300, z: 90, int: 1.0, dist: 420, col: '#ffc070', emerg: false });
    // canopy and garlands of paper lanterns
    for (const x of [700, 1060, 1400, 1720, 2250]) { K.cyl({ x, y: 440, z: -190, r: 7, h: 330, col: '#3a2a52', metal: 0.5 }); K.box({ x, y: 460, w: 24, h: 20, d: 24, z: -190, col: '#3a2a52', r: 3 }); }
    K.box({ x: 1470, y: 108, w: 1660, h: 14, d: 30, z: -190, col: '#3a2a52', metal: 0.5 }); K.box(c3Brass({ x: 1470, y: 100, w: 1652, h: 2, d: 32, z: -190 }));
    K.box({ x: 1470, y: 98, w: 1660, h: 8, d: 400, z: -390, col: '#3a2a52', metal: 0.5 });
    for (let x = 640; x < 2300; x += 20) K.sphere({ x: x + 10, y: 114, z: -174, r: 10, sy: 0.7, sz: 0.4, col: '#ffd8a8' });
    for (const [x1, x2] of [[0, 760], [760, 2300]]) { K.rope({ pts: [[x1, 120, -150], [(x1 + x2) / 2, 200, -150], [x2, 120, -150]], r: 1, col: COMETC3.ink, seg: 30 }); for (let x = x1 + 40; x < x2; x += 70) { const t = (x - x1) / (x2 - x1), y = 120 + Math.sin(t * Math.PI) * 80 * (1 - Math.abs(0.5 - t) * 0.6); K.lathe({ x, y: y + 30, z: -150, pts: [[3, 0], [9, -4], [11, -14], [9, -24], [3, -28]], col: ['#ffd25a', '#ff8fb8', '#9b7bff', '#ff8a5b'][Math.floor(x / 70) % 4], glow: 1.4, rough: 0.8, cast: false }); } }
    // benches, the lantern stall, gas lamps, a welcome sign
    for (const bx of [560, 1560]) { for (const k of [0, 1]) K.box({ x: bx + 6 + k * 88, y: 460, w: 6, h: 84, d: 50, z: -110, col: '#3a3460' }); for (let i = 0; i < 3; i++) K.box({ x: bx + 50, y: 412 + i * 6, w: 110, h: 5, d: 46 - i * 8, z: -110 + i * 8, col: '#a0623d', r: 2 }); for (let i = 0; i < 3; i++) K.box({ x: bx + 50, y: 380 + i * 8, w: 106, h: 6, d: 5, z: -134, col: '#b5764c', r: 2 }); }
    K.box({ x: 2248, y: 460, w: 96, h: 130, d: 70, z: -90, col: '#7a4527', tex: 'planks', tile: 50 });
    K.box({ x: 2248, y: 330, w: 116, h: 30, d: 84, z: -80, col: '#ff8fb8', tex: 'fabric', tile: 16 }); for (let i = 0; i < 4; i++) { K.lathe({ x: 2212 + i * 24, y: 380, z: -40, pts: [[3, 0], [9, -4], [11, -14], [9, -24], [3, -28]], col: ['#ffd25a', '#ff8fb8', '#9b7bff', '#ff8a5b'][i], glow: 1.6, cast: false }); }
    c3Light(K, { x: 2248, y: 360, z: 40, int: 1.1, dist: 360, col: '#ffb070', emerg: false });
    [600, 1400, 2000].forEach((lx) => c3GasLamp(K, lx, 460, -120, true, { int: 1.3 }));   // the middle lamp stands at the gap between cars, clear of the name plates
    c3Plate(K, { x: 640, y: 436, z: -60, w: 150, h: 26, text: 'City of a Thousand Lights', bg: '#ffd8a8', fg: '#7a2a4e', size: 11 }); for (const k of [-1, 1]) K.box({ x: 640 + k * 50, y: 460, w: 6, h: 12, d: 6, z: -62, col: '#7a4527' });
    // fireflies
    K.motes({ x1: 0, x2: 2300, y1: 200, y2: 440, z1: -200, z2: 120, n: 40, size: 9, col: '#ffe7a0', kind: 'float' });
    for (let x = 300, i = 0; x < 2300; x += 600 + M3.hsh(i) * 200, i++) c3Fern(K, x, 540, 300, 1.4);
  },
});
c3Actor('comet_lanternfall', 'The Kitefish').model3d = (K) => c3Kitefish(K, 0.7);

// ---------- finishing pass for every Comet set: only sizeable things cast sun shadows (saves draw calls) ----------
function c3Finish() {
  const root = R3.root; if (!root) return; root.updateMatrixWorld(true);
  const v = new THREE.Vector3();
  root.traverse((o) => {
    if (!o.isMesh || !o.castShadow || o.isInstancedMesh) return;
    const g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere();
    o.getWorldScale(v); const r = g.boundingSphere.radius * Math.max(v.x, v.y, v.z);
    if (r < 36) o.castShadow = false;
  });
}
for (const id of Object.keys(SCENES)) { const sc = SCENES[id]; if (sc.island !== 'comet' || !sc.set3d || sc.set3d.c3wrapped) continue; const f = sc.set3d; sc.set3d = function (K) { f.call(this, K); c3Finish(); }; sc.set3d.c3wrapped = true; }
function c3BakeModel(f) { return function (K, a) { const g = K.group({}); let r; K.into(g, () => { r = f.call(this, K, a); }); M3.bake(g); return r; }; }
for (const [id, name] of [['comet_lounge', 'Mothlight Lantern Stand'], ['comet_cabinC', 'Gramophone'], ['comet_cabinC', 'Sample Case']]) { const a = c3Actor(id, name); a.model3d = c3BakeModel(a.model3d); }
for (const cr of SCENES.comet_baggage.crates) cr.model3d = c3BakeModel(cr.model3d);

// ============================================================
// ============================================================
// The cloud-ship, the mail robbery and the rooftop escape.
// ============================================================
// ============================================================
const COMET_GRUNT = { shirt: '#5a6274', pattern: 'stripe', extra: 'vest', extraColor: '#3a4256', hat: 'beanie', hatColor: '#3a4256', pants: '#2a2838', shoes: '#4a3424' };
COMET_LOOK.bramble = { ...COMET_GRUNT, skin: '#c98d62', hair: 'bald', body: 'round', beard: '#6a3a22', eyes: 'happy' };
COMET_LOOK.brine = { ...COMET_GRUNT, skin: '#f2c9a0', hair: 'spiky', hairColor: '#e8524a', body: 'small', mustache: '#e8524a', eyes: 'wide' };

// shared story state (not saved; flags hold the real progress)
const cometV3 = {
  ship: { on: false, x: 0, y: 0, z: -1100, tx: null, ty: null, tz: null, sp: 1, s: 1, light: 0, lx: 0, ly: 0, blink: false, face: 1 },
  rclaw: { mode: 'off', x: 0, y: 200, tx: 0, ty: 200, open: 0 },   // the claw on the roof scene
  dashT: 0, winBlink: 0, asked: false, trigT: 0,
};
function cometV3Ship(o) { const s = cometV3.ship; if (o.on && !s.on && o.x == null) { s.x = s.tx ?? 0; } Object.assign(s, o); if (o.x != null && o.tx == null) s.tx = o.x; if (o.y != null && o.ty == null) s.ty = o.y; }

// The private courier’s mark, also on the stowaways’ luggage.
function cometPostMark(c, x, y, r, col = '#efbd59', ink = '#221c35') {
  c.save(); c.translate(x, y); c.scale(r / 20, r / 20);
  for (let i = 0; i < 3; i++) for (const k of [-1, 1]) {
    rr(c, k * (15 - i) - 5, -9 + i * 5, 10, 4, 2); fs(c, col, 1, ink);
  }
  rr(c, -13, -8, 26, 18, 2); fs(c, col, 2, ink);
  c.beginPath(); c.moveTo(-12, -7); c.lineTo(0, 2); c.lineTo(12, -7); c.stroke();
  c.restore();
}

// ---------- items ----------
Object.assign(ITEMS, {
  comet_stub: { name: 'Mothlight Ticket Stub', desc: 'It fell out of Mr. Wickery’s pocket. Two punch marks. A winged envelope.', read: { title: 'A brass-edged ticket stub', style: 'letter', text: '*MOTHLIGHT EXPRESS ★ ADMIT ONE*\nFrom: Fogmoor\nTo: Private freight\nPunched by: T. Wickery (two punch marks)\nScribbled on the back: “MOTH. Mail transfer two minutes before the viaduct. No third-class letters!”' }, icon(c) { c.save(); c.translate(32, 32); c.rotate(-0.15); rr(c, -26, -15, 52, 30, 4); fs(c, '#fff3d6', 2.5); c.fillStyle = '#5a6274'; c.fillRect(-26, -15, 12, 30); cometPostMark(c, 6, 0, 10); c.fillStyle = '#fff3d6'; for (const y of [-6, 6]) { circ(c, -20, y, 4); c.fill(); } c.restore(); } },
  comet_morsetape: { name: 'Telegraph Tape', desc: 'Gus copied the cloud-ship’s blinking lamp onto telegraph tape: dots and dashes. Use it to decode the message.', useAnywhere() { openPuzzle(cometMorsePuzzle()); return true; }, read: () => ({ title: 'Gus’s telegraph tape', style: 'paper', text: 'TO MOTH:   ' + COMET_MORSE_WORD.split('').map((ch) => COMET_MORSE[ch]).join('   ') + '   AT VIADUCT\n(Gus decoded the start and the end. The middle word is yours! Use the tape from your Backpack to work on it.)' }), icon(c) { c.save(); c.translate(32, 32); c.rotate(-0.2); rr(c, -28, -8, 56, 16, 3); fs(c, '#fff8ea', 2); c.fillStyle = INK; for (let i = 0; i < 8; i++) { const x = -22 + i * 6; if (i % 3 === 1) c.fillRect(x - 1, -1.5, 5, 3); else { circ(c, x, 0, 1.6); c.fill(); } } c.restore(); circ(c, 50, 46, 8); fs(c, '#d9ae55', 2); } },
  comet_morse: { name: 'Decoded Signal', desc: 'The cloud-ship’s lamp signal, decoded. Who is MOTH? What are the pirates collecting?', read: { title: 'The cloud-ship’s signal', style: 'letter', text: '*TO MOTH: CARGO AT VIADUCT.*\nThe pirates were signalling someone ON the train, someone called MOTH.\nThey plan to collect something at the Cloudbank Viaduct.' }, icon(c) { cometPaper(c, 8, 12, 48, 40, '#fff8ea', 0.06); c.fillStyle = INK; for (let i = 0; i < 5; i++) { circ(c, 16 + i * 8, 24, 2); c.fill(); } c.fillRect(14, 32, 10, 3); c.fillRect(28, 32, 10, 3); circ(c, 44, 33, 2); c.fill(); cometPostMark(c, 44, 44, 7); } },
});

// ---------- power: Comet Dash ----------
POWERS.comet_dash = {
  name: 'Comet Dash', island: 'comet', color: '#b9a2ff', cooldown: 2.2,
  desc: 'Engineer Mags’s spare booster boots. Press Q for a streaking burst of speed and one extra jump in mid-air. Slide under low things, leap long gaps, ram stuck machinery.',
  icon(c) {
    const g = c.createRadialGradient(32, 32, 2, 32, 32, 30); g.addColorStop(0, 'rgba(201,184,255,.9)'); g.addColorStop(1, 'rgba(201,184,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 64, 64);
    c.strokeStyle = '#ffd25a'; c.lineWidth = 3; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(4, 26 + i * 8); c.lineTo(22 - i * 3, 26 + i * 8); c.stroke(); }
    rr(c, 20, 18, 22, 26, 6); fs(c, '#7a4527', 2.5); rr(c, 18, 40, 34, 10, 4); fs(c, '#d9ae55', 2.5);
    c.fillStyle = '#9b7bff'; circ(c, 48, 46, 5); c.fill(); c.fillStyle = '#fff'; star(c, 30, 28, 6, 2.4); c.fill();
  },
  use(handled) {
    powerBoost({ speed: 1.9, airJumps: 1 }, 1.2);
    cometV3.dashT = 1.2;
    P.mods = playerMods(); P.airLeft = Math.max(P.airLeft || 0, 1);
    if (Math.abs(P.vx) > 60 || keys.ArrowLeft || keys.ArrowRight || keys.KeyA || keys.KeyD || P.target != null) P.vx = P.facing * SPEED * 1.9;
    sfx('zap'); sfx('whoosh'); sparkle(P.x, P.y - 40, '#c9b8ff', 16); burst(P.x - P.facing * 20, P.y - 20, ['#c9b8ff', '#ffd25a', '#fff'], 10, 180);
    void handled;
  },
};

// ---------- badges ----------
Object.assign(BADGES, {
  comet_b_detective: { name: 'Sky Detective', desc: 'Named the Comet Line thief with all three proofs.' },
  comet_b_coupling: { name: 'Coupling Keeper', desc: 'Stopped Bramble & Brine from stealing the dining car.' },
  comet_b_morse: { name: 'Dot-Dash Detective', desc: 'Decoded the cloud-ship’s Morse signal.' },
  comet_b_claw: { name: 'Special Delivery', desc: 'Kept the Heart away from the Grabber Claw by rooftop or express mail.' },
  comet_b_flawless: { name: 'Not a Scratch', desc: 'Dodge every hit on the roof or route Wickery correctly on your first test.', secret: true },
  comet_b_roofrun: { name: 'Roof Runner', desc: 'Ran the Comet Line roof in under 50 seconds.' },
});

// Timetable archive
Object.assign(SAGA, {
  comet_file1: { n: 8, island: 'comet', style: 'letter', title: 'A bag of undeliverable letters',
    text: 'Our postal contract has a curious clause. Miss the night mail three times and the route goes to the lowest private bidder.\nFirst night: a false landslide. Second night: a missing signal arm. Tonight would have been the third.\nBids received: one. Mothlight Express. Fee per letter: ninety-nine coins.\nAt the bottom, in the conductor’s red pencil: DENIED.' },
  comet_file2: { n: 9, island: 'comet', style: 'paper', title: 'A Ticket, Thirty Years Old',
    text: 'A faded Comet Line ticket: ONE CHILD, FOGMOOR TO BUTTONHOOK. Passenger: Nell Bellweather, age twelve.\nA small hand has drawn a tower on the back, with a crooked staircase winding down its side. “When I grow up I will live in the clock and run the post office by moonlight.”\nA wet paw print sits below the signature.' },
});

// ---------- pet: the Sparkmoth (post-game secret) ----------
PETS.comet_moth = {
  name: 'Sparkmoth', desc: 'A tiny moth that glows like a comet. It escaped from a Mothlight lantern and decided you were brighter.', fly: true, price: 0, where: 'Lanternfall (hidden)',
  lines: ['*flutter flutter*', '*glows proudly*', '*bumps into your nose*', '*does a loop-the-loop*'],
  model3d(K) {
    const body = K.sphere({ x: 0, y: 0, r: 5, sx: 0.8, sy: 1.6, col: '#ffe7a0', glow: 2.2, emissive: '#c9b8ff', cast: false });
    const wings = [];
    for (const k of [-1, 1]) { const w = K.group({ x: 0, y: -2, z: 0, dynamic: true }); K.sphere({ parent: w, x: k * 9, y: 0, r: 8, sx: 1.1, sy: 0.8, sz: 0.15, col: '#c9b8ff', glow: 0.9, emissive: '#9b7bff', opacity: 0.85, cast: false }); wings.push([w, k]); }
    K.glow({ x: 0, y: 0, z: 0, r: 40, col: '#c9b8ff', opacity: 0.6 });
    void body;
    return (t) => { for (const [w, k] of wings) w.rotation.y = k * Math.sin(t * 28) * 0.9; };
  },
  draw(c, t) { const f = Math.sin(t * 28) * 0.8; c.fillStyle = 'rgba(201,184,255,.8)'; for (const k of [-1, 1]) { ell(c, k * 9 * Math.abs(Math.cos(f)), 0, 9 * Math.abs(Math.cos(f)) + 2, 7); c.fill(); } c.fillStyle = '#ffe7a0'; ell(c, 0, 0, 4, 7); c.fill(); },
};

// The pirate mail ship
function cometShip3d(K) {
  const root = K.group({ dynamic: true });
  const out = { root, props: [], beam: null, lamp: null };
  K.into(root, () => {
    c3Merged(K, {}, () => {
      // envelope (the gas balloon) with brass bands and a stitched belly
      K.sphere({ x: 0, y: -190, z: 0, r: 130, sx: 2.6, sy: 0.92, sz: 1.0, col: '#59617a', rough: 0.8, seg: 28 });
      for (const k of [-0.75, -0.4, 0, 0.4, 0.75]) { const rr2 = Math.sqrt(1 - k * k) * 130; const t = K.torus({ x: k * 338, y: -190, z: 0, r: rr2, t: 3.2, col: COMETC3.brassDk, metal: 0.7, rough: 0.35 }); t.rotation.y = Math.PI / 2; t.scale.set(1, 0.93, 1.01); }
      K.box({ x: 0, y: -66, w: 520, h: 10, d: 60, col: '#3a4256', r: 4 });
      // tail fins
      K.extrude({ pts: [[290, -200], [400, -300], [430, -290], [380, -190]], d: 10, col: '#3a4256' });
      K.extrude({ pts: [[290, -180], [400, -90], [430, -100], [380, -190]], d: 10, col: '#3a4256' });
      { const f = K.extrude({ pts: [[290, 0], [410, -110], [440, -100], [390, 0]], d: 10, col: '#3a4256' }); f.rotation.x = Math.PI / 2; f.position.y = 190; }
      // rigging down to the gondola
      for (const x of [-150, -50, 50, 150]) for (const z of [-34, 34]) K.rope({ pts: [[x * 0.9, -72, z * 0.8], [x, -20, z]], r: 1.4, col: '#2a2838', seg: 4 });
      // gondola hull: a dark wooden boat with brass trim and glowing portholes
      K.extrude({ pts: [[-190, -26], [170, -26], [205, -10], [150, 26], [-160, 26], [-210, -6]], d: 84, col: '#3a2a2a', tex: 'planks', tile: 50 });
      K.box(c3Brass({ x: -2, y: -22, w: 392, h: 6, d: 90 }));
      for (let i = 0; i < 6; i++) { K.torus(c3Brass({ x: -140 + i * 54, y: -4, z: 43, r: 8, t: 2 })); K.sphere({ x: -140 + i * 54, y: -4, z: 42, r: 7, sz: 0.3, col: '#ffd9a0', glow: 2.2, emissive: '#ffb860', cast: false }); }
      // engine pods
      for (const z of [-80, 80]) { K.cyl({ x: 0, y: 0, r: 16, h: 70, col: '#3a4256', metal: 0.4 }).rotation.z = Math.PI / 2; }
      // the winch under the gondola (where the claw chain comes from)
      { const w = K.cyl(c3Brass({ x: 0, y: 0, r: 16, h: 50 })); w.rotation.x = Math.PI / 2; w.position.set(20, -34, 0); }
      // the emblem on the balloon
      K.picture({ x: -60, y: -200, z: 131, w: 120, h: 120, res: 3, alpha: true, key: 'c3mailship', glow: 0.35, draw(c, w, h) { cometPostMark(c, w / 2, h / 2, w * 0.42); } });
    });
    for (const z of [-80, 80]) { const p = K.group({ x: 226, y: -8, z, dynamic: true }); for (let i = 0; i < 3; i++) K.box({ parent: p, x: 0, y: 30, w: 4, h: 60, d: 10, col: '#2a2838', rz: i * TAU / 3 }); out.props.push(p); }
    // searchlight and Morse lamp
    const bg = K.group({ x: -190, y: 6, z: 30, dynamic: true });
    K.box({ parent: bg, x: 0, y: 8, w: 26, h: 22, d: 26, col: '#2a2838', metal: 0.5 });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(110, 900, 24, 1, true), M3.basic('#fff6d0', { add: true, opacity: 0.16 }));
    cone.material.depthWrite = false; cone.position.set(0, -450, 0); cone.userData.dynamic = true; bg.add(cone);
    out.beam = bg; out.cone = cone;
    out.lamp = K.glow({ x: -215, y: -14, z: 40, r: 70, col: '#ffe9a0', opacity: 0.9 }); out.lamp.userData.dynamic = true;
  });
  return out;
}
// add the ship to the current Comet set; it follows cometV3.ship
function cometShipAttach(K) {
  const st = C3S.cur; if (!st) return;
  const sh = cometShip3d(K);
  st.ticks.push((t) => {
    const s = cometV3.ship; sh.root.visible = !!s.on; if (!s.on) return;
    sh.root.position.set(s.x, -(s.y + Math.sin(t * 0.9) * 6), s.z);
    sh.root.scale.set(s.s * (s.face || 1), s.s, s.s);
    sh.root.rotation.z = Math.sin(t * 0.7) * 0.025;
    for (const p of sh.props) p.rotation.x = t * 14;
    sh.beam.visible = s.light > 0.02; sh.cone.material.opacity = 0.17 * s.light;
    if (sh.beam.visible) sh.beam.rotation.z = Math.atan2((s.lx - s.x) * (s.face || 1), Math.max(1, s.ly - s.y));
    sh.lamp.visible = !!s.blink;
  });
  return sh;
}
function cometShip2D(c) {
  const s = cometV3.ship; if (!s.on) return;
  const k = 0.5, x = s.x, y = s.y + Math.sin(T * 0.9) * 6;
  c.save(); c.translate(x, y); c.scale(k * (s.face || 1), k);
  c.fillStyle = '#59617a'; ell(c, 0, -190, 338, 120); c.fill(); c.lineWidth = 6; c.strokeStyle = INK; c.stroke();
  cometPostMark(c, -60, -200, 50);
  rr(c, -200, -26, 400, 52, 14); fs(c, '#3a2a2a', 5);
  for (let i = 0; i < 6; i++) { circ(c, -140 + i * 54, -2, 8); fs(c, '#ffd9a0', 3); }
  if (s.blink) { cometGlow(c, -215, -14, 60, '255,233,160', 0.9); }
  c.restore();
}

// ---------- the Grabber Claw (roof chase + boss) ----------
function cometClaw3d(K) {
  const g = K.group({ dynamic: true }); const fingers = [];
  let bolt;
  K.into(g, () => {
    c3Merged(K, {}, () => {
      K.cyl(c3Brass({ x: 0, y: -70, r: 34, h: 40, seg: 20 }));
      K.cyl({ x: 0, y: -108, r: 20, h: 40, col: '#3a4256', metal: 0.6, rough: 0.4 });
      K.torus(c3Brass({ x: 0, y: -90, z: 0, r: 34, t: 4 })).rotation.x = Math.PI / 2;
      for (let i = 0; i < 6; i++) { const a = i * TAU / 6; K.sphere({ x: Math.cos(a) * 30, y: -52, z: Math.sin(a) * 30, r: 4, col: '#3a4256', metal: 0.7 }); }
    });
    for (let i = 0; i < 3; i++) {
      const a = i * TAU / 3 + Math.PI / 6, f = K.group({ x: Math.cos(a) * 26, y: -52, z: Math.sin(a) * 26, dynamic: true }); f.rotation.y = -a;
      K.box(c3Brass({ parent: f, x: 12, y: 0, w: 16, h: 44, d: 16, r: 4 }));
      const tip = K.box({ parent: f, x: 30, y: 30, w: 14, h: 40, d: 14, col: COMETC3.brassDk, metal: 0.85, rough: 0.3, r: 4 }); tip.rotation.z = 0.7;
      fingers.push(f);
    }
    bolt = K.sphere({ x: 0, y: -70, z: 36, r: 11, col: '#ff8a5b', glow: 2.6, emissive: '#ff6a3a', cast: false, dynamic: true });
  });
  return { g, fingers, bolt, set(open, hot, t) { fingers.forEach((f) => { f.rotation.z = -0.25 - open * 0.75; }); bolt.material = M3.std(hot ? '#ff8a5b' : '#8a5a3a', { glow: hot ? 2.4 + Math.sin(t * 12) * 0.8 : 0.2, emissive: hot ? '#ff6a3a' : '#000000' }); bolt.scale.setScalar(hot ? 11 + Math.sin(t * 12) * 2 : 9); } };
}
function cometClaw2D(c, open, hot, t) {
  c.save();
  rr(c, -34, -110, 68, 40, 10); fs(c, '#d9ae55', 3);
  for (const k of [-1, 0, 1]) { c.save(); c.translate(k * 22, -70); c.rotate(k * (0.3 + open * 0.6)); rr(c, -7, 0, 14, 46, 5); fs(c, '#b8903f', 2.5); c.translate(0, 44); c.rotate(-k * 0.9 - 0.1); rr(c, -6, 0, 12, 30, 5); fs(c, '#9a7434', 2.5); c.restore(); }
  circ(c, 0, -90, 10); fs(c, hot ? `rgb(255,${120 + Math.sin(t * 12) * 60},80)` : '#8a5a3a', 2.5);
  if (hot) cometGlow(c, 0, -90, 40, '255,140,80', 0.7);
  c.restore();
}
// chain from the ship's winch down to the claw (a stretched cylinder)
function cometChain3d(K) {
  const m = new THREE.Mesh(M3.geo('c3chain', () => new THREE.CylinderGeometry(1, 1, 1, 8)), M3.std('#3a3a4a', { metal: 0.8, rough: 0.35 }));
  m.userData.dynamic = true; K.add(m, { dynamic: true });
  return { m, set(x1, y1, z1, x2, y2, z2) { const a = new THREE.Vector3(x1, -y1, z1), b = new THREE.Vector3(x2, -y2, z2), d = b.clone().sub(a), L = d.length(); m.position.copy(a).add(b).multiplyScalar(0.5); m.scale.set(5, L, 5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); } };
}

// ---------- per-frame story hook (called from every Comet scene) ----------
function cometV3Update(dt, sc, live) {
  // the ship eases toward its target
  const s = cometV3.ship;
  if (s.on) {
    const k = Math.min(1, dt * (s.sp || 1));
    if (s.tx != null) { const nx = s.x + (s.tx - s.x) * k; if (Math.abs(nx - s.x) > 0.5) s.face = nx < s.x ? 1 : -1; s.x = nx; }
    if (s.ty != null) s.y += (s.ty - s.y) * k;
    s.blink = s.morse ? cometMorseOn(COMET_SHIP_SEQ, T, 0.2) : false;
  }
  if (cometV3.dashT > 0) cometV3.dashT -= dt;
  if (cometV3.winBlink > 0) cometV3.winBlink -= dt;
  if (!live) return;
  // save compatibility: offer the new story to players who finished (or started) the old one
  if (!F('comet_v3') && !cometV3.asked && !cutActive() && !dlg && !modalOpen() && !fade.dir) cometV3Offer();
  // midpoint: two proofs found → the pirates board
  if (F('comet_theft') && !F('comet_board_go') && sc.inside && cometProofCount() >= 2 && !cutActive() && !dlg && !modalOpen() && !fade.dir && !F('comet_accused')) {
    cometV3.trigT += dt; if (cometV3.trigT > 1.2) { cometV3.trigT = 0; cometBoardersAlarm(); }
  }
}
function cometV3Offer() {
  cometV3.asked = true;
  const old = F('comet_departed') || (S.stamps || []).includes('comet');
  if (!old) { S.flags.comet_v3 = true; saveGame(); return; }
  say([
    [null, 'The Comet Line has a brand-new story: sky pirates, a runaway roof chase, a giant claw and a new power, Comet Dash!'],
    { choices: [
      ['Ride the new story from the start!', [() => cometV3Reset()]],
      ['Keep my old progress for now', [[null, 'No problem! You can start the new story any time from Conductor Bellweather at Lanternfall.'], () => { S.flags.comet_v3 = true; setF('comet_v3_later'); }]],
    ] },
  ]);
}
function cometV3Reset() {
  for (const k of Object.keys(S.flags)) if (k.startsWith('comet_') || /^(seen|titled|zone)_comet/.test(k)) delete S.flags[k];
  S.inv = S.inv.filter((id) => !id.startsWith('comet_'));
  for (const id of Object.keys(SCENES)) if (SCENES[id].island === 'comet') for (const p of SCENES[id].pickups || []) if (p.item || p.key === 'comet_ticket_pick') delete S.collected[p.key];
  S.flags.comet_v3 = true; saveGame();
  Object.assign(cometV3.ship, { on: false, light: 0, blink: false }); cometV3.rclaw.mode = 'off';
  cometTrain.override = null; cometTrain.lightsRed = null; cometTrain.darkTarget = 0;
  cometGW.reset(); cometCL.reset(); stopChase(); bossBar(null);
  setTimeout(() => goScene('comet_platform', { x: 330, y: 460 }), 50);
}

// ---------- the midpoint alarm: boarders on the dining car ----------
function cometBoardersAlarm() {
  cutscene([
    { do: () => { sfx('thud'); shake(14, 0.8); } },
    { wait: 0.45 },
    { do: () => { sfx('crack'); shake(10, 0.6); flash('#fff', 0.35); } },
    { wait: 0.3 },
    { do: () => { sfx('thud'); shake(12, 0.5); } },
    { say: [
      [null, 'THUNK! THUNK! THUNK! The whole carriage jolts sideways. Something heavy has hooked onto the train!'],
      ['Conductor Bellweather', '*over the speaking tube* DEPUTY! PIRATES! That cloud-ship has hooked the DINING CAR with grappling lines!', { mood: 'wow' }],
      ['Conductor Bellweather', 'Two of them are at the dining car’s front coupling, trying to unhook it! Chef and Mr. Gloam are still inside!'],
    ] },
    { card: ['Chapter 3', 'Boarders!'] },
    { say: [['me', 'Not on my watch! To the dining car, then out through its front door!']] },
  ], () => setF('comet_board_go'));
}


// ============================================================
// MORSE CODE — Gus reads the cloud-ship's blinking lamp
// ============================================================
const COMET_MORSE = { A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..' };
const COMET_MORSE_WORD = 'CARGO';
const COMET_ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
// on/off timing for a message (1 unit = a dot)
function cometMorseSeq(msg) {
  const out = [];
  msg.split(' ').forEach((w, wi) => { if (wi) out.push([0, 7]); w.split('').forEach((ch, ci) => { if (ci) out.push([0, 3]); (COMET_MORSE[ch] || '').split('').forEach((m, mi) => { if (mi) out.push([0, 1]); out.push([1, m === '.' ? 1 : 3]); }); }); });
  out.push([0, 10]); return out;
}
function cometMorseOn(seq, t, unit = 0.2) { const tot = seq.reduce((a, s) => a + s[1], 0); let k = cmod(t / unit, tot); for (const [on, d] of seq) { if (k < d) return !!on; k -= d; } return false; }
const COMET_SHIP_SEQ = cometMorseSeq('TO MOTH CARGO AT VIADUCT');
function cometDrawMorse(c, code, x, y, s = 1, col = INK) {
  let cx = x; c.fillStyle = col;
  for (const m of code) { if (m === '.') { circ(c, cx + 5 * s, y, 5 * s); c.fill(); cx += 16 * s; } else { rr(c, cx, y - 4 * s, 22 * s, 8 * s, 4 * s); c.fill(); cx += 30 * s; } }
  return cx - x;
}
function cometMorseW(code, s = 1) { let w = 0; for (const m of code) w += (m === '.' ? 16 : 30) * s; return w - 6 * s; }
function cometMorsePuzzle() {
  const n = COMET_MORSE_WORD.length;
  return {
    title: 'Gus’s telegraph tape: decode the signal', w: 760, h: 480, solvedFlag: 'comet_morse_done', already: 'You already decoded it: “TO MOTH: CARGO AT VIADUCT.”',
    hint: 'Each group of dots and dashes is ONE letter. Find the group on Gus’s chart below, then set that letter with ▲ ▼ (or just type it). Arrow keys work too.',
    init: () => ({ L: Array(n).fill(null), a: 0, bump: 0 }),
    draw(c, st, t) {
      c.fillStyle = vgrad(c, 0, 480, ['#3a2e22', '#2a2018']); c.fillRect(0, 0, 760, 480);
      // the tape
      rr(c, 14, 14, 732, 268, 10); fs(c, '#fff8ea', 3);
      c.fillStyle = 'rgba(34,28,53,.12)'; for (let x = 30; x < 740; x += 26) { circ(c, x, 24, 3); c.fill(); circ(c, x, 272, 3); c.fill(); }
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '800 13px Nunito, sans-serif'; c.fillStyle = '#7a5a3a'; c.fillText('Gus wrote down the start and the end. Decode the middle word!', 380, 44);
      c.font = '800 26px Sniglet, Nunito, sans-serif'; c.fillStyle = '#4a7bd8'; c.fillText('TO MOTH:', 92, 160); c.fillText('AT', 650, 140); c.fillText('VIADUCT', 650, 176);
      for (let i = 0; i < n; i++) {
        const x = 168 + i * 86, y = 66, act = st.a === i, code = COMET_MORSE[COMET_MORSE_WORD[i]];
        rr(c, x, y, 76, 200, 8); fs(c, act ? '#fff3b8' : '#efe2c8', act ? 3.5 : 2);
        const sc = Math.min(1, 66 / cometMorseW(code)); cometDrawMorse(c, code, x + 38 - cometMorseW(code, sc) / 2, y + 26, sc);
        pzButton(c, x + 14, y + 46, 48, 34, '▲', false);
        const L = st.L[i]; c.font = '800 40px Sniglet, Nunito, sans-serif'; c.fillStyle = L == null ? 'rgba(34,28,53,.3)' : INK; c.fillText(L == null ? '?' : COMET_ABC[L], x + 38, y + 112);
        pzButton(c, x + 14, y + 140, 48, 34, '▼', false);
        if (act) { c.fillStyle = '#ffd25a'; c.beginPath(); c.moveTo(x + 30, y + 196); c.lineTo(x + 46, y + 196); c.lineTo(x + 38, y + 188); c.fill(); }
      }
      // the lamp blinks the selected letter, over and over
      const seq = cometMorseSeq(COMET_MORSE_WORD[st.a]), on = cometMorseOn(seq, t, 0.22);
      circ(c, 92, 210, 18); fs(c, on ? '#fff3a0' : '#4a4038', 3); if (on) cometGlow(c, 92, 210, 48, '255,240,160', 0.8);
      c.font = '700 11px Nunito, sans-serif'; c.fillStyle = '#7a5a3a'; c.fillText('the ship’s lamp', 92, 246);
      // Gus's chart
      c.font = '800 13px Nunito, sans-serif'; c.fillStyle = '#ffe7a0'; c.textAlign = 'left'; c.fillText('GUS’S MORSE CHART   (• = short blink, ▬ = long blink)', 18, 300);
      for (let i = 0; i < 26; i++) {
        const ch = COMET_ABC[i], x = 14 + (i % 13) * 56.4, y = 314 + Math.floor(i / 13) * 80;
        rr(c, x, y, 52, 74, 6); fs(c, '#fff3d6', 2);
        c.textAlign = 'center'; c.fillStyle = INK; c.font = '800 20px Sniglet, Nunito, sans-serif'; c.fillText(ch, x + 26, y + 20);
        const code = COMET_MORSE[ch], sc = Math.min(0.62, 44 / cometMorseW(code)); cometDrawMorse(c, code, x + 26 - cometMorseW(code, sc) / 2, y + 50, sc, '#7a2a4e');
      }
      if (st.bump > 0) { st.bump -= 0.03; c.fillStyle = `rgba(232,82,74,${st.bump * 0.4})`; c.fillRect(0, 0, 760, 480); }
    },
    click(x, y, st) {
      for (let i = 0; i < n; i++) {
        const bx = 168 + i * 86;
        if (inRect(x, y, bx + 14, 112, 48, 34)) { st.a = i; st.L[i] = st.L[i] == null ? 0 : (st.L[i] + 1) % 26; sfx('tick'); return; }
        if (inRect(x, y, bx + 14, 206, 48, 34)) { st.a = i; st.L[i] = st.L[i] == null ? 25 : (st.L[i] + 25) % 26; sfx('tick'); return; }
        if (inRect(x, y, bx, 66, 76, 200)) { st.a = i; sfx('click'); return; }
      }
      for (let i = 0; i < 26; i++) { const cx = 14 + (i % 13) * 56.4, cy = 314 + Math.floor(i / 13) * 80; if (inRect(x, y, cx, cy, 52, 74)) { st.L[st.a] = i; sfx('click'); if (st.a < n - 1) st.a++; return; } }
    },
    key(code, st) {
      if (code === 'ArrowLeft') st.a = Math.max(0, st.a - 1);
      else if (code === 'ArrowRight') st.a = Math.min(n - 1, st.a + 1);
      else if (code === 'ArrowUp') st.L[st.a] = st.L[st.a] == null ? 0 : (st.L[st.a] + 1) % 26;
      else if (code === 'ArrowDown') st.L[st.a] = st.L[st.a] == null ? 25 : (st.L[st.a] + 25) % 26;
      else if (/^Key[A-Z]$/.test(code)) { st.L[st.a] = code.charCodeAt(3) - 65; if (st.a < n - 1) st.a++; }
      else return;
      sfx('tick');
    },
    check: (st) => st.L.map((i) => (i == null ? '?' : COMET_ABC[i])).join('') === COMET_MORSE_WORD,
    onSolve() {
      take('comet_morsetape'); give('comet_morse'); badge('comet_b_morse');
      say([
        ['me', '“TO MOTH: CARGO AT VIADUCT.”'],
        ['me', 'MOTH! The secret telegram was signed MOTH too. The pirates have a helper ON this train!'],
        ['me', 'CARGO. The pirates could have taken the jewels in the sleeper. What’s in the baggage car?'],
        ['me', 'Time to finish my proofs and name the thief.'],
      ]);
    },
  };
}
// Gus gets a new topic once the pirates have been driven off
{
  const gus = cometActor('comet_caboose', 'Gus'), talk0 = gus.talk, use0 = gus.use;
  gus.talk = function (a) {
    if (F('comet_gus_hears') && F('comet_boarders_done') && !F('comet_morse_done')) {
      if (!has('comet_morsetape')) {
        say([
          ['me', 'Gus! That pirate ship is blinking a lamp at the train!'],
          ['Gus', 'Blinking? Let’s have a look through the cupola... Ooh. Long, short, short. That’s MORSE CODE, that is!', { mood: 'wow' }],
          ['Gus', 'Every letter is a little pattern of short blinks and long blinks. Dots and dashes. A fella called Samuel Morse cooked it up nearly two hundred years ago, so messages could zip down a telegraph wire.'],
          ['Gus', 'Sailors still use it with lamps. Three short, three long, three short means S-O-S: help!'],
          () => { sfx('click'); sfx('tick'); },
          ['Gus', 'There. I’ve tapped it onto telegraph tape for you. I got the start and the end: “TO MOTH” and “AT VIADUCT”. My eyes gave out on the middle word.'],
          () => give('comet_morsetape'),
          ['Gus', 'Use my chart to crack it. Open your Backpack and use the tape.'],
        ]);
        return;
      }
      say([['Gus', 'Each group of dots and dashes is one letter. Use the tape from your Backpack, and check my chart!']], () => openPuzzle(cometMorsePuzzle()));
      return;
    }
    if (F('comet_morse_done') && !F('comet_accused')) { say([['Gus', 'MOTH, eh? Like the fella who sent that telegram. Cargo at the viaduct. Ask Bellweather what’s in the hold once you’ve got all three proofs.']]); return; }
    return talk0.call(this, a);
  };
  gus.use = function (id, a) { if (id === 'comet_morsetape') { openPuzzle(cometMorsePuzzle()); return true; } return use0.call(this, id, a); };
}

// ============================================================
// SCENE — The Dining Car Coupling (Bramble & Brine board the train)
// ============================================================
const cometGW = {
  hooks: [false, false, false], pin: 0, throwT: 2.5, moved: false, intro: false, win: false, lift: 0,
  reset() { Object.assign(this, { hooks: [false, false, false], pin: 0, throwT: 2.5, moved: false, intro: false, win: false, lift: 0 }); },
};
const COMET_GW_HOOKS = [[300, 300], [960, 480], [1480, 360]];
function cometSpanner(c) { c.fillStyle = '#c9c9d9'; rr(c, -3, -14, 6, 28, 2); c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.arc(0, -16, 7, 0.6, Math.PI * 2 - 0.6 + Math.PI); c.lineWidth = 4; c.strokeStyle = '#c9c9d9'; c.stroke(); circ(c, 0, 16, 6); fs(c, '#c9c9d9', 2); }
function cometThrowSpanner(fx, fy, tx, ty, tFly = 0.95) {
  const g = 1300, vx = (tx - fx) / tFly, vy = (ty - fy) / tFly - 0.5 * g * tFly;
  sfx('whoosh');
  projectiles.push({ x: fx, y: fy, vx, vy, rot: 0, update(dt, p) {
    p.vy += g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += dt * 14;
    if (hitCircle(p.x, p.y, 15)) { hurt(p.x, 0.8); p.dead = true; burst(p.x, p.y, ['#c9c9d9', '#fff'], 8); sfx('crack'); if (cometCL.on) cometCL.hitMe = true; }
    if (p.y > (scene.h || H) + 60) p.dead = true;
  }, draw(c, p) { c.save(); c.translate(p.x, p.y); c.rotate(p.rot); cometSpanner(c); c.restore(); } });
}
function cometGWUnhook(i) {
  const G = cometGW; if (G.hooks[i]) return;
  G.hooks[i] = true; G.pin = Math.max(0, G.pin - 0.18);
  const [hx, hy] = COMET_GW_HOOKS[i];
  sfx('scrape'); sfx('whoosh'); shake(6, 0.4); burst(hx, hy - 20, ['#d9ae55', '#fff', '#c9c9d9'], 14);
  const left = G.hooks.filter((h) => !h).length;
  const lines = [
    [[null, 'You heave the grappling hook loose. TWANG! The line whips up into the clouds.'], ['Brine', left ? 'NOOO! That was my FAVOURITE hook!' : 'NOOOOOOO!', { mood: 'angry' }]],
    [[null, 'You wiggle the hook free of the coupling. TWANG! Up it goes.'], ['Bramble', 'Ooh, nicely done! ...Sorry, Brine.'], ['Brine', 'DON’T COMPLIMENT THE ENEMY!', { mood: 'angry' }]],
    [[null, 'You yank the last hook off the tender’s rim. TWANG!'], ['Brine', 'That’s ANOTHER hook! Do you know how much hooks COST?!', { mood: 'angry' }]],
  ][i];
  say(lines, () => { if (G.hooks.every(Boolean)) cometGWWin(); else toast(`${left} hook${left > 1 ? 's' : ''} left!`); });
}
function cometGWWin() {
  const G = cometGW; G.win = true;
  const bra = cometActor('comet_gangway', 'Bramble'), bri = cometActor('comet_gangway', 'Brine');
  cutscene([
    { say: [
      ['Brine', 'NO NO NO! All three hooks?! Bramble, the ship’s drifting off without us! GRAB SOMETHING!', { mood: 'angry' }],
      ['Bramble', 'Grabbing!', { mood: 'happy' }],
    ] },
    { do: () => { bra.walkTo = 1150; bra.walkSpeed = 260; bri.walkTo = 1270; bri.walkSpeed = 300; } },
    { wait: 1.2 },
    { do: () => { G.rope = true; sfx('whoosh'); } },
    { say: [[null, 'The cloud-ship drops one last rope with a loop on the end. Bramble grabs it with one hand... and Brine with the other.']] },
    { do: () => { G.lift = 1; sfx('steam'); shake(6, 0.6); } },
    { wait: 0.9 },
    { photo: 'Bramble & Brine, just hanging around' },
    { say: [
      ['Brine', 'THIS IS NOT HOW BOARDING WORKS!', { mood: 'angry' }],
      ['Bramble', 'Bye! Sorry about your coupling! Lovely train!', { mood: 'happy' }],
      ['Brine', 'WE’LL BE BACK! With a bigger... a bigger... BRAMBLE, WHAT’S BIGGER THAN A HOOK?!'],
      ['Bramble', 'A claw?'],
      ['Brine', 'WITH A CLAW!!!', { mood: 'angry' }],
    ] },
    { do: () => { cometV3Ship({ tx: 2400, ty: -60, sp: 0.4, morse: true }); } },
    { wait: 1.0 },
    { say: [[null, 'The cloud-ship pulls back into the clouds, still shadowing the train. A lamp on its nose starts blinking. Long, short, short... short...']] },
    { do: () => { setF('comet_boarders_done'); const m = cometActor('comet_gangway', 'Engineer Mags'); m.x = 1250; m.walkTo = 1110; m.walkSpeed = 220; } },
    { wait: 0.9 },
    { say: [
      ['Engineer Mags', 'WHO’S BEEN YANKING ON MY COUPLING?!', { mood: 'angry' }],
      ['me', 'Pirates. Two of them. They’re gone now. Mostly.'],
      ['Engineer Mags', 'Hmph. Pin’s half out. Stand back.'],
    ] },
    { do: () => { sfx('thud'); shake(4, 0.2); } }, { wait: 0.3 },
    { do: () => { sfx('thud'); shake(4, 0.2); } }, { wait: 0.3 },
    { do: () => { sfx('thud'); shake(6, 0.3); G.pin = 0; } },
    { say: [
      ['Engineer Mags', 'Snug as a bug. You saved half the train, deputy. Chef would never have forgiven me.', { mood: 'happy' }],
      ['Engineer Mags', 'Here. My spare booster boots: comet-spark soles. Stamp your heel and WHOOSH. Thirty years I’ve kept them for an emergency. This counts.'],
    ] },
    { do: () => grantPower('comet_dash') },
    { wait: 0.6 },
    { say: [
      ['Engineer Mags', 'Press Q (or the Power button) for a burst of speed and an extra jump in mid-air. Try it: jump from the dining car roof right across to the tender roof!'],
      ['Engineer Mags', 'And see that lamp blinking on the ship? That’s Morse code. Old Gus in the caboose reads it like you read comics.'],
      ['me', 'Then the caboose is my next stop.'],
    ] },
  ], () => { badge('comet_b_coupling'); });
}
function cometGWFail() {
  const G = cometGW;
  say([
    [null, 'CLONK! The coupling pin pops halfway out and the whole dining car lurches sideways!'],
    ['Chef Lumpkin', '*from inside* MY SOUFFLÉ!', { mood: 'wow' }],
    ['Bramble', 'Ooh, nearly! Sorry! I’ll go a bit slower.'],
  ], () => { G.pin = 0.4; respawn(); });
  shake(14, 0.8); sfx('crack');
}
function cometGWActive() { return F('comet_board_go') && !F('comet_boarders_done') && !cometGW.win; }
cometScene({
  id: 'comet_gangway', name: 'The Dining Car Coupling', w: 1900, h: 600, ground: 'train', music: 'comet_chase', moonS: 1.3,
  grounds: [[0, 800, 300], [1225, 1900, 360]],
  walls: [{ x1: -60, x2: 780, top: 300 }, { x1: 1240, x2: 1960, top: 360 }],
  ladders: [{ x: 800, top: 300, bot: 480, style: 'metal' }, { x: 1226, top: 360, bot: 480, style: 'metal' }],
  plats: [
    { x: 770, y: 480, w: 480, s: 'metal', draw: () => { } },
    { x: 1690, y: 90, w: 150, s: 'brass', draw: () => { } },
  ],
  back(c) {
    cometShip2D(c);
    const G = cometGW;
    COMET_GW_HOOKS.forEach(([hx, hy], i) => { if (G.hooks[i] || !cometV3.ship.on) return; c.strokeStyle = '#2a2838'; c.lineWidth = 3; c.beginPath(); c.moveTo(cometV3.ship.x - 40 + i * 40, cometV3.ship.y + 10); c.lineTo(hx, hy - 20); c.stroke(); });
    c.fillStyle = '#4a3a8a'; c.fillRect(-40, 300, 820, 300); c.fillStyle = '#3a2f6a'; c.fillRect(1240, 360, 700, 300);
    for (let x = 40; x < 740; x += 90) { rr(c, x, 350, 50, 56, 8); fs(c, '#ffe2a0', 2.5); }
    rr(c, 780, 476, 470, 12, 3); fs(c, '#8a96aa', 2.5);
    rr(c, 1690, 84, 150, 12, 3); fs(c, '#d9ae55', 2.5); c.fillStyle = '#5a5272'; c.fillRect(1750, 96, 10, 264);
  },
  over2d(c) {
    const G = cometGW;
    if (G.rope && !r3Active()) return;
    if (cometGWActive()) for (const [hx, hy] of COMET_GW_HOOKS.filter((_, i) => !G.hooks[i])) { const a = 0.5 + 0.5 * Math.sin(T * 5); c.strokeStyle = `rgba(255,210,90,${a})`; c.lineWidth = 3; c.beginPath(); c.arc(hx, hy - 24, 30 + a * 4, 0, TAU); c.stroke(); }
  },
  fx(c) {
    if (!cometGWActive()) return;
    const G = cometGW, w = 300, x = W / 2 - w / 2, y = 64;
    c.save(); c.font = '800 13px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    rr(c, x - 10, y - 26, w + 20, 52, 12); fs(c, 'rgba(20,12,36,.78)', 2.5);
    c.fillStyle = '#ffe7a0'; c.fillText(`COUPLING PIN · hooks left: ${G.hooks.filter((h) => !h).length}`, W / 2, y - 12);
    rr(c, x, y, w, 14, 7); c.fillStyle = '#3a2f4a'; c.fill();
    const k = clamp(G.pin, 0, 1); if (k > 0) { rr(c, x, y, w * k, 14, 7); c.fillStyle = k > 0.75 ? `rgb(232,${82 + Math.sin(T * 12) * 40},74)` : '#ffb84a'; c.fill(); }
    c.restore();
  },
  onEnter() {
    const G = cometGW;
    if (cometGWActive()) {
      cometV3Ship({ on: true, x: 1050, y: 10, z: -760, tx: 1050, ty: 10, sp: 0.6, light: 0, morse: false });
      G.pin = Math.max(0, G.pin - 0.15); G.throwT = 2.5;
      if (!G.intro) {
        G.intro = true;
        say([
          [null, 'Wind howls between the cars. Above you, the pirate cloud-ship hangs in the sky, its three grappling lines hooked onto the train.'],
          ['Brine', 'OI! It’s the deputy! Bramble, keep unscrewing!', { mood: 'angry' }],
          ['Bramble', 'Hello! Lovely evening! Sorry about all this!', { mood: 'happy' }],
          [null, 'Free all three grappling hooks (the glowing rings) before Bramble unscrews the coupling pin. Watch out for Brine’s flying spanners!'],
        ]);
      }
    } else if (F('comet_boarders_done') && !F('comet_restarted')) cometV3Ship({ on: true, x: 2400, y: -60, z: -900, tx: 2400, ty: -60, morse: true });
    else cometV3Ship({ on: false });
  },
  onExit() { if (!F('comet_restarted')) cometV3Ship({ on: false }); },
  update(dt) {
    const G = cometGW;
    if (G.lift) { const bra = cometActor('comet_gangway', 'Bramble'), bri = cometActor('comet_gangway', 'Brine'); G.lift += dt; for (const a of [bra, bri]) { a.y -= dt * (120 + G.lift * 140); a.walkTo = null; } }
    if (!cometGWActive()) return;
    if (P.onGround) { if (P.y <= 300 && P.x < 790) lastEntry = { x: 700, y: 300 }; else if (P.y <= 360 && P.x > 1240) lastEntry = { x: 1300, y: 360 }; else if (P.y >= 470) lastEntry = { x: 880, y: 480 }; }
    G.pin += dt / 55;
    if (G.pin >= 1) { G.pin = 0.99; cometGWFail(); return; }
    G.throwT -= dt;
    if (G.throwT <= 0 && P.x > 980 && !P.climb) { G.throwT = 2.4; cometThrowSpanner(1790, 290, P.x - 30 + P.vx * 0.5, P.y - 50); }
  },
  actors: [
    { name: 'Dining Car Door', x: 768, y: 480, w: 60, h: 180, door: 'comet_dining', spawn: { x: 2120, y: 460 }, hint: 'Go in: Dining Car' },
    { name: 'Tender Door', x: 1256, y: 480, w: 60, h: 160, door: 'comet_tender', spawn: { x: 90, y: 560 }, hint: 'Go in: the Tender' },
    { name: 'Grappling Hook', x: 300, y: 300, w: 70, h: 70, cond: () => cometGWActive() && !cometGW.hooks[0], hint: 'Unhook: grappling hook', talk() { cometGWUnhook(0); }, draw(c) { cometHook2D(c); }, model3d(K) { return cometHook3d(K); } },
    { name: 'Coupling Hook', x: 960, y: 480, w: 70, h: 70, cond: () => cometGWActive() && !cometGW.hooks[1], hint: 'Unhook: grappling hook', talk() {
      if (cometGW.moved) { cometGWUnhook(1); return; }
      say([
        [null, 'The hook is wedged under Bramble’s enormous boot.'],
        { choices: [
          ['“Excuse me, could you move your foot, please?”', [['Bramble', 'Oh! Sorry! Course!', { mood: 'happy' }], () => { cometGW.moved = true; const b = cometActor('comet_gangway', 'Bramble'); b.walkTo = 1110; b.walkSpeed = 120; }, ['Brine', 'BRAMBLE! DON’T BE POLITE TO THE ENEMY!', { mood: 'angry' }], ['Bramble', 'They said PLEASE, Brine.']]],
          ['“Get off that hook, you big lump!”', [['Bramble', 'Oh... I don’t think I should. Brine says I’m the anchor.', { mood: 'sad' }], ['Bramble', 'And that wasn’t very nice.']]],
        ] },
      ]);
    }, draw(c) { cometHook2D(c); }, model3d(K) { return cometHook3d(K); } },
    { name: 'Tender Hook', x: 1480, y: 360, w: 70, h: 70, cond: () => cometGWActive() && !cometGW.hooks[2], hint: 'Unhook: grappling hook', talk() { cometGWUnhook(2); }, draw(c) { cometHook2D(c); }, model3d(K) { return cometHook3d(K); } },
    { name: 'Bramble', x: 1050, y: 480, look: COMET_LOOK.bramble, scale: 1.3, voice: 0.6, cond: () => F('comet_board_go') && cometGW.lift < 4 && (!F('comet_boarders_done') || cometGW.lift > 0), talk() {
      if (!cometGWActive()) return;
      say([
        ['Bramble', rnd(['Hello again! Mind the gap. It’s a long one.', 'I’m Bramble. That’s Brine. We’re pirates. Sorry.', 'Brine says if I unscrew this pin, we get the dining car AND the soufflé.']), { mood: 'happy' }],
        cometMenu('Bramble', [
          { id: 'bra_why', q: 'Why are you stealing a dining car?', a: [['Bramble', 'Dunno, really. A very fragrant envelope said, “Make a fuss on the Comet Line. A BIG fuss.”'], ['Bramble', 'Brine said the dining car was the biggest fuss we could carry.']] },
          { id: 'bra_boss', q: 'Who do you work for?', a: [['Bramble', 'Freelance! Look, the client sent matching little invoices. Thirty coins per hour plus any puddings.'], ['Brine', 'BRAMBLE! STOP TELLING THE DEPUTY THINGS!', { mood: 'angry' }]] },
          { id: 'bra_moth', q: 'Is someone on this train helping you?', a: [['Bramble', 'Oh, yes! Our friend the M—'], ['Brine', 'BRAMBLE!!!', { mood: 'angry' }], ['Bramble', '...Our friend the... nobody. We have no friends. Sorry.', { mood: 'sad' }]] },
        ], 'Toodle-oo! That’s what our friend says. Oops.'),
      ]);
    } },
    { name: 'Brine', x: 1800, y: 360, look: COMET_LOOK.brine, scale: 0.78, voice: 1.6, cond: () => F('comet_board_go') && cometGW.lift < 4 && (!F('comet_boarders_done') || cometGW.lift > 0), talk() {
      if (!cometGWActive()) return;
      say([['Brine', rnd(['GET OFF MY TENDER! It’s not my tender. GET OFF IT ANYWAY!', 'I am the most fearsome pirate in the sky! I am also the smallest. THESE FACTS ARE UNRELATED.', 'Have a SPANNER! Have TWO!']), { mood: 'angry' }]]);
    } },
    { name: 'Engineer Mags', x: 1110, y: 480, look: COMET_LOOK.mags, voice: 0.95, cond: () => F('comet_boarders_done') && !F('comet_accused'), talk() {
      say([['Engineer Mags', F('comet_morse_done') ? 'Coupling’s holding fine. Go and catch that thief, deputy!' : rnd(['Press Q for Comet Dash: a burst of speed and an extra jump in mid-air.', 'Gus in the caboose reads Morse code. Ask him about that blinking lamp.', 'Try the dash: dining car roof to tender roof, in one leap!'])]]);
    } },
  ],
  pickups: [
    { key: 'comet_gw1', coin: 5, x: 200, y: 260 }, { key: 'comet_gw2', coin: 5, x: 560, y: 260 },
    { key: 'comet_gw3', coin: 5, x: 1010, y: 230, cond: () => F('comet_boarders_done') }, { key: 'comet_gw4', coin: 5, x: 1600, y: 320 },
    { key: 'secret_comet_satchel', secret: true, x: 1765, y: 58, cond: () => F('comet_boarders_done'), draw(c) { cometSatchel2D(c); }, onGet() { sagaFile('comet_file2'); } },
  ],
});
function cometHook2D(c) { c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -60); c.lineTo(0, -28); c.stroke(); for (const k of [-1, 0, 1]) { c.beginPath(); c.moveTo(0, -28); c.quadraticCurveTo(k * 22, -20, k * 16, -4); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3.5; c.strokeStyle = '#d9ae55'; c.stroke(); } }
function cometHook3d(K) {
  const g = K.group({ dynamic: true });
  K.into(g, () => {
    K.cyl(c3Brass({ x: 0, y: -28, r: 5, h: 34 }));
    for (let i = 0; i < 3; i++) { const a = i * TAU / 3, f = K.group({ x: 0, y: -26, z: 0 }); f.rotation.y = a; K.torus(c3Brass({ parent: f, x: 14, y: -10, z: 0, r: 14, t: 3.2, arc: Math.PI * 0.9 })).rotation.z = Math.PI * 0.55; }
    K.glow({ x: 0, y: -30, z: 10, r: 70, col: '#ffd25a', opacity: 0.45 });
  });
  return (t) => { g.rotation.y = Math.sin(t * 2) * 0.2; };
}
function cometSatchel2D(c) { rr(c, -16, -12, 32, 24, 5); fs(c, '#5a6274', 2.5); rr(c, -16, -12, 32, 9, 4); fs(c, '#3a4256', 2); cometPostMark(c, 0, 4, 6); }
// the dining car and tender route through the coupling once the pirates have boarded
{
  const dx = SCENES.comet_dining.exits.right, tx = SCENES.comet_tender.exits.left;
  const via = () => F('comet_board_go');
  Object.defineProperty(dx, 'to', { get: () => (via() ? 'comet_gangway' : 'comet_tender'), configurable: true });
  Object.defineProperty(dx, 'spawn', { get: () => (via() ? { x: 880, y: 480, facing: 1 } : { x: 90, y: 560 }), configurable: true });
  Object.defineProperty(tx, 'to', { get: () => (via() ? 'comet_gangway' : 'comet_dining'), configurable: true });
  Object.defineProperty(tx, 'spawn', { get: () => (via() ? { x: 1180, y: 480, facing: -1 } : { x: 2100, y: 460 }), configurable: true });
}


// ============================================================
// THE ROOF — a chase with the pirates’ claw behind you
// ============================================================
const COMET_SIGN_AT = [900, 2050, 3350, 3980];
function cometDucking() { return !!((keys.ArrowDown || keys.KeyS) && P.onGround && !P.climb); }
function cometRoofEnter() {
  const R = cometRoof;
  Object.assign(R, { wIdx: 0, throwT: 2.5, tunnel: null, tunnelsDone: 0, gustT: 0, gust: false, gustWarn: false, final: false, heartFree: false, wickHang: false, rook: false, trial: F('comet_trial'), trialT: 0, trialOn: false, sign: null, signsDone: 0 });
  const w = cometActor('comet_roof', 'Mr. Wickery'); w.x = COMET_CPS[0]; w.y = 420; w.walkTo = null; w.duck = false;
  const r = cometActor('comet_roof', 'Captain Rook'); r.x = 3700; r.y = 420; r.walkTo = null;
  lastEntry = { x: 200, y: 420 };
  Object.assign(cometV3.rclaw, { mode: 'off', open: 1 });
  if (hasPower('comet_dash') && S.power !== 'comet_dash') { S.power = 'comet_dash'; saveGame(); updatePowerBtn(); toast('Comet Dash equipped! Press Q (or the Power button) to dash.'); }
  if (R.trial) {
    cometV3Ship({ on: false });
    say([[null, 'PRACTICE ROOF RUN! Reach the front of the engine as fast as you can. The clock starts when you move.'], [null, 'Hold ↓ (or Comet Dash) to get under low signs. When a tunnel comes, drop into a gap between the cars!']]);
    return;
  }
  if (F('comet_caught')) { cometV3Ship({ on: false }); if (!F('comet_claw_done')) cometSend('comet_claw', { x: 260, y: 460 }, () => F('comet_caught') && !F('comet_claw_done')); return; }
  Object.assign(cometV3.rclaw, { mode: 'chase', x: -400, y: 120, ty: 260 });
  cometV3Ship({ on: true, x: -300, y: -150, z: -1100, tx: -300, ty: -150, sp: 2.5, light: 0, morse: false });
  const lines = [];
  if (!F('comet_roof_intro')) {
    setF('comet_roof_intro');
    lines.push(
      [null, 'WHOOSH! You pop out of the hatch into a howling wind. The runaway train is racing downhill toward the Cloudbank Viaduct!'],
      ['Mr. Wickery', 'Ha! You followed me? Brave kid! Silly, but brave!', { mood: 'smug' }],
      [null, 'Behind you, the pirate ship swoops low and lowers a giant brass GRABBER CLAW on a chain. It’s coming for YOU!'],
    );
  }
  lines.push([null, 'RUN for the engine! Comet Dash (Q) to outrun the claw. Hold ↓ or dash to get under low signs. When you hear “TUNNEL!”, drop into a gap between the cars.']);
  say(lines);
  startChase({ speed: 200, accel: 5, max: 315, gap: 640, reach: 46, name: 'claw', onCaught: cometRoofCaught });
}
function cometRoofCaught() {
  const C = STORY.chase; sfx('crack');
  toast('The claw snatched you up and dropped you back a car! Keep running, and dash!');
  respawn(); if (C) { C.x = lastEntry.x - 640; C.t = 0; }
  return true;
}
function cometRoofSigns(dt, R) {
  // low signal gantries: duck (hold ↓) or dash under them
  if (!R.sign && !R.tunnel && R.signsDone < COMET_SIGN_AT.length && P.x > COMET_SIGN_AT[R.signsDone]) { R.sign = { phase: 'warn', t: 1.4 }; sfx('bong'); }
  const sg = R.sign; if (!sg) return;
  if (sg.phase === 'warn') { sg.t -= dt; if (sg.t <= 0) { sg.phase = 'pass'; sg.x = cam.x + W + 140; } return; }
  sg.x -= 1050 * dt;
  const duck = cometDucking() || cometV3.dashT > 0;
  const surf = cometRoofSurf(P.x);
  if (Math.abs(sg.x - P.x) < 28 && surf != null && P.y < surf + 30 && P.y > surf - 170 && !duck && P.hurtT <= 0) {
    hurt(P.x + 80, 0.9); sfx('thud'); toast('BONK! Hold ↓ to duck, or Comet Dash (Q) under the sign.');
  }
  if (sg.x < cam.x - 300) { R.sign = null; R.signsDone++; }
}
function cometRoofTunnels(dt, R, w) {
  if (!R.tunnel && ((R.tunnelsDone === 0 && P.x > 1450) || (R.tunnelsDone === 1 && P.x > 2900))) {
    R.tunnel = { phase: 'warn', t: 3.6, len: 1500 }; sfx('whistle');
    if (w) { const gx = COMET_GAPS.find((g) => g > w.x - 60) || COMET_GAPS[COMET_GAPS.length - 1]; w.walkTo = gx; w.walkSpeed = 320; w.duck = true; }
  }
  if (!R.tunnel) return;
  const tn = R.tunnel;
  if (tn.phase === 'warn') { tn.t -= dt; if (Math.floor(tn.t * 2) !== Math.floor((tn.t + dt) * 2)) sfx('tick'); if (tn.t <= 0) { tn.phase = 'pass'; tn.x = cam.x + W + 80; sfx('steam'); } }
  else {
    tn.x -= 1050 * dt;
    if (P.x > tn.x - 12 && P.x < tn.x + tn.len + 12 && P.y < 470 && P.hurtT <= 0) {
      sfx('thud'); flash('#000', 0.6); shake(10, 0.4);
      const gx = COMET_GAPS.reduce((b, g) => (Math.abs(g - P.x) < Math.abs(b - P.x) ? g : b), COMET_GAPS[0]);
      P.x = gx; P.y = 520; P.vx = 0; P.vy = 0; P.climb = null; P.hurtT = 1.2;
      toast('BONK! Next time, drop into a gap between the cars before the tunnel arrives.');
    }
    if (tn.x + tn.len < cam.x - 300) { R.tunnel = null; R.tunnelsDone++; if (w) { w.duck = false; w.walkTo = COMET_CPS[R.wIdx] > w.x ? COMET_CPS[R.wIdx] : w.x + 90; } }
  }
}
function cometRoofGusts(dt, R) {
  R.gustT += dt; const gk = cmod(R.gustT, 7);
  R.gustWarn = !R.tunnel && gk > 3.8 && gk < 5.0; R.gust = !R.tunnel && gk >= 5.0 && gk < 6.7;
  if (R.gust && P.onGround && P.y < 470 && !P.climb) P.x -= 100 * dt;
  if (R.gust && Math.random() < dt * 4) sfx('whoosh');
}
function cometRoofUpdate(dt) {
  const R = cometRoof, rc = cometV3.rclaw;
  if (cometDucking() && cometRoofSurf(P.x) != null) P.squash = Math.max(P.squash, 1.6);
  if (cometV3.dashT > 0 && Math.random() < dt * 30) particles.push({ x: P.x - P.facing * 20, y: P.y - 20 - Math.random() * 60, vx: -P.facing * 200, vy: 0, g: 0, life: 0.35, t: 0, col: rnd(['#c9b8ff', '#ffd25a', '#fff']), r: 3 });
  // the claw (and the ship it hangs from)
  if (rc.mode === 'chase') { if (STORY.chase) { rc.x = STORY.chase.x; rc.ty = 250 + STORY.danger * 70 + Math.sin(T * 2.3) * 14; } else rc.ty = 80; rc.y += (rc.ty - rc.y) * Math.min(1, dt * 4); rc.open = 0.6 + Math.sin(T * 3) * 0.3; }
  else if (rc.mode === 'script') { rc.x += (rc.tx - rc.x) * Math.min(1, dt * 3); rc.y += (rc.ty - rc.y) * Math.min(1, dt * 4); }
  if (rc.mode !== 'off' && cometV3.ship.on) { cometV3.ship.tx = rc.x + 40; cometV3.ship.ty = -150; }
  if (R.trial) {
    if (!R.trialOn && P.x > 260) R.trialOn = true;
    if (R.trialOn && !R.final) R.trialT += dt;
    for (const [x, sx, sy] of [[1300, 1350, 420], [2550, 2600, 440], [3650, 3700, 420]]) if (P.x > x && lastEntry.x < sx) lastEntry = { x: sx, y: sy };
    cometRoofTunnels(dt, R, null); cometRoofGusts(dt, R); cometRoofSigns(dt, R);
    if (!R.final && P.x > 4420) cometTrialFinish();
    return;
  }
  if (F('comet_caught')) { R.gust = false; R.gustWarn = false; return; }
  // checkpoints
  for (const [x, sx, sy] of [[1300, 1350, 420], [2550, 2600, 440], [3650, 3700, 420]]) if (P.x > x && lastEntry.x < sx) lastEntry = { x: sx, y: sy };
  // Wickery runs ahead
  const w = cometActor('comet_roof', 'Mr. Wickery');
  if (!R.final) {
    if (w.duck) { if (w.walkTo == null) w.y = Math.min(520, w.y + 500 * dt); }
    else { if (w.y > 430 && cometRoofSurf(w.x) != null) w.y = Math.max(cometRoofY(w.x), w.y - 600 * dt); else w.y = cometRoofY(w.x); }
    if (!w.duck && w.walkTo == null && R.wIdx < COMET_CPS.length - 1 && P.x > w.x - 380) { R.wIdx++; w.walkTo = COMET_CPS[R.wIdx]; w.walkSpeed = 255; }
    R.throwT -= dt;
    if (!w.duck && w.walkTo == null && !R.tunnel && R.throwT <= 0 && P.x > w.x - 900 && P.x < w.x - 160) { R.throwT = 2.6; cometThrowLantern(w.x, w.y); }
  }
  cometRoofTunnels(dt, R, w);
  // the claw can't follow you through a tunnel: it has to lift over the top
  if (STORY.chase && R.tunnel) { STORY.chase.x = Math.min(STORY.chase.x, P.x - 620); STORY.chase.t = Math.min(STORY.chase.t, 8); }
  cometRoofGusts(dt, R);
  cometRoofSigns(dt, R);
  if (!R.final && P.x > 4420) cometShowdown();
}
function cometTrialFinish() {
  const R = cometRoof; R.final = true;
  const t = Math.round(R.trialT * 10) / 10, best = getF('comet_trial_best', 0);
  if (!best || t < best) S.flags.comet_trial_best = t;
  if (t < 50) { setF('comet_bonus_run'); badge('comet_b_roofrun'); }
  sfx('fanfare'); confetti(40);
  say([
    ['Engineer Mags', `*over the speaking tube* ${t} seconds! ${t < 50 ? 'That’s a Comet Line record, deputy!' : 'Not bad! Under 50 seconds wins a badge. Dash more!'}`, { mood: 'happy' }],
    [null, `Best time: ${getF('comet_trial_best', t)} seconds.`],
  ], () => { delete S.flags.comet_trial; saveGame(); goScene('comet_lanternfall', { x: 1650, y: 460 }); });
}
function cometNetCatch(id) {
  if (id !== 'comet_net') { say([['me', 'That won’t reach it. It floats like a soap bubble! I need something to scoop it with.']]); return true; }
  setF('comet_caught'); give('comet_heart');
  const w = cometActor('comet_roof', 'Mr. Wickery');
  cutscene([
    { say: [[null, 'SWOOSH! You sweep the Starcatcher Net through the air... and the Comet Heart drops gently into the mesh, humming happily.']] },
    { do: () => { sfx('magic'); burst(P.x, P.y - 120, ['#c9b8ff', '#fff', '#ffd25a'], 24); } },
    { photo: 'Gotcha, Comet Heart!' },
    { say: [['Mr. Wickery', 'Er... a little help here? I’m slipping! I’ll give you a lantern! TWO lanterns!', { mood: 'wow' }]] },
    { do: () => { cometRoof.rook = true; const r = cometActor('comet_roof', 'Captain Rook'); r.x = 3700; r.walkTo = 4820; r.walkSpeed = 320; } },
    { wait: 2.0 },
    { say: [['Captain Rook', 'I... am... NOT... scared... of... HEIGHTS!', { mood: 'wow' }]] },
    { do: () => { cometRoof.wickHang = false; w.x = 4860; w.y = 420; sfx('thud'); } },
    { say: [
      ['Captain Rook', 'Gotcha, you rascal! Up you come!'],
      ['Captain Rook', 'Ha HA! I’m on a ROOF! A MOVING roof! In the SKY! I think I’m going to be sick. But PROUDLY!', { mood: 'happy' }],
    ] },
    { do: () => { Object.assign(cometV3.rclaw, { mode: 'script', tx: 4140, ty: 140, open: 1 }); } },
    { cam: 4250, t: 0.8 },
    { do: () => { cometV3.rclaw.ty = 430; } },
    { wait: 0.5 },
    { do: () => { sfx('crack'); sfx('thud'); shake(16, 1); flash('#fff', 0.4); cometV3.rclaw.open = 0.1; } },
    { say: [
      [null, 'CRASH! The giant claw slams down onto the locomotive and clamps tight around the cab roof, right over the hatch!'],
      ['Brine', '*through the loudhailer* OI! DEPUTY! Hand over the shiny, or we take the WHOLE ENGINE!', { mood: 'angry' }],
      ['Bramble', '*through the loudhailer* Please! He means please.'],
      ['Captain Rook', 'I’ll hold this rascal! You deal with that... that great big brass HAND!'],
      ['me', 'Come and get it!'],
    ] },
  ], () => goScene('comet_claw', { x: 260, y: 460 }));
  return true;
}
// roof patches: the Heart, the hatches, the claw, the signs
{
  const sc = SCENES.comet_roof;
  c3Actor('comet_roof', 'The Comet Heart').use = cometNetCatch;
  c3Actor('comet_roof', 'Cab Hatch').cond = () => F('comet_claw_done') && !cometRoof.trial;
  const dome = c3Actor('comet_roof', 'Dome Hatch');
  Object.defineProperty(dome, 'door', { get: () => (cometRoof.trial ? 'comet_lanternfall' : 'comet_lounge'), configurable: true });
  Object.defineProperty(dome, 'spawn', { get: () => (cometRoof.trial ? { x: 1650, y: 460 } : { x: 1060, y: 222 }), configurable: true });
  const wk = c3Actor('comet_roof', 'Mr. Wickery'); wk.hideWhen = () => cometRoof.trial || cometRoof.wickHang || (F('comet_caught') && !cometRoof.rook);
  const o2 = sc.over2d; sc.over2d = function (c) { if (!cometRoof.trial) o2.call(this, c); };
  const fr = sc.front; sc.front = function (c) { if (!cometRoof.trial) fr.call(this, c); cometRoof2D(c); };
  const fx0 = sc.fx; sc.fx = function (c) { fx0.call(this, c); cometRoofFx(c); };
  const s3 = sc.set3d; sc.set3d = function (K) { s3.call(this, K); cometRoof3dExtra(K); };
  sc.onExit = function () { stopChase(); if (cometRoof.trial) { delete S.flags.comet_trial; saveGame(); } };
}
function cometRoof2D(c) {
  const R = cometRoof, rc = cometV3.rclaw;
  if (r3Active()) return;
  cometShip2D(c);
  if (rc.mode !== 'off') { c.strokeStyle = '#3a3a4a'; c.lineWidth = 4; c.beginPath(); c.moveTo(rc.x, rc.y - 110); c.lineTo(cometV3.ship.x, cometV3.ship.y); c.stroke(); c.save(); c.translate(rc.x, rc.y); cometClaw2D(c, rc.open, false, T); c.restore(); }
  if (R.sign && R.sign.phase === 'pass') { const y = 420; c.fillStyle = '#3a3050'; c.fillRect(R.sign.x - 6, y - 220, 12, 220); rr(c, R.sign.x - 60, y - 112, 120, 40, 6); fs(c, '#ffd25a', 3); c.fillStyle = INK; c.font = '800 14px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('LOW SIGNAL', R.sign.x, y - 88); }
}
function cometRoofFx(c) {
  const R = cometRoof;
  c.save(); c.textAlign = 'center'; c.textBaseline = 'middle';
  if (R.sign && R.sign.phase === 'warn') {
    c.globalAlpha = 0.85 + Math.sin(T * 14) * 0.15;
    rr(c, W / 2 - 250, 176, 500, 56, 14); fs(c, '#ffd25a', 4);
    c.font = '800 22px Sniglet, Nunito, sans-serif'; c.fillStyle = INK; c.fillText('LOW SIGN AHEAD!', W / 2, 196);
    c.font = '800 14px Nunito, sans-serif'; c.fillText('Hold ↓ to duck, or Comet Dash (Q) under it!', W / 2, 220);
    c.globalAlpha = 1;
  }
  if (R.trial) {
    rr(c, W - 190, 70, 170, 46, 12); fs(c, 'rgba(20,12,36,.8)', 2.5);
    c.font = '800 22px Sniglet, Nunito, sans-serif'; c.fillStyle = R.trialT < 50 ? '#ffe7a0' : '#ffb3a8'; c.fillText(`⏱ ${R.trialT.toFixed(1)}s`, W - 105, 94);
  }
  c.restore();
}
function cometRoof3dExtra(K) {
  const st = C3S.cur;
  cometShipAttach(K);
  // the claw on its chain
  const claw = cometClaw3d(K), chain = cometChain3d(K);
  // the low signal gantry (built once, slid into place while it passes)
  const gan = K.group({ dynamic: true });
  K.into(gan, () => {
    for (const z of [-118, 118]) K.cyl({ x: 0, y: 620, z, r: 6, h: 400, col: '#3a3050', metal: 0.5 });
    K.box({ x: 0, y: 236, w: 16, h: 14, d: 250, col: '#3a3050', metal: 0.5 });
    K.box({ x: 0, y: 350, w: 10, h: 48, d: 200, col: '#2a2440', metal: 0.4 });
    K.picture({ x: 0, y: 324, z: 101, w: 120, h: 40, res: 3, key: 'c3lowsign', draw(c, w, h) { c.fillStyle = '#ffd25a'; c.fillRect(0, 0, w, h); c.fillStyle = INK; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(i * 18 - 6, 0); c.lineTo(i * 18 + 4, 0); c.lineTo(i * 18 - 6, 8); c.fill(); } c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('LOW SIGNAL', w / 2, h / 2 + 4); } });
    K.box({ x: 0, y: 300, w: 12, h: 10, d: 12, z: 101, col: '#ff5a48', glow: 3, cast: false });
  });
  gan.visible = false;
  st.ticks.push((t) => {
    const rc = cometV3.rclaw, s = cometV3.ship, R = cometRoof;
    claw.g.visible = rc.mode !== 'off'; chain.m.visible = claw.g.visible && s.on;
    if (claw.g.visible) {
      claw.g.position.set(rc.x, -rc.y, 0); claw.g.rotation.z = Math.sin(t * 1.7) * 0.06; claw.set(rc.open, false, t);
      if (s.on) chain.set(rc.x, rc.y - 128, 0, s.x + 20 * (s.face || 1) * s.s, s.y + 34 * s.s, s.z);
    }
    gan.visible = !!(R.sign && R.sign.phase === 'pass');
    if (gan.visible) gan.position.x = R.sign.x;
  });
}

// ============================================================
// BOSS — The Grabber Claw, on the engine roof
// ============================================================
const cometCL = {
  on: false, hp: 6, mode: 'idle', t: 0, x: 750, y: 120, tx: 750, ty: 120, k: 3, open: 1, hot: false, dir: 1, throwT: 3, hitMe: false, flawless: true, fall: false, n: 0, steam: 0,
  reset() { Object.assign(this, { on: false, hp: 6, mode: 'idle', t: 0, x: 750, y: 120, tx: 750, ty: 120, k: 3, open: 1, hot: false, dir: 1, throwT: 3, hitMe: false, flawless: true, fall: false, n: 0, steam: 0 }); },
};
const COMET_CL_DOME = 700, COMET_CL_STACK = 1330, COMET_CL_WHISTLE = 1025;
function cometCLPhase() { const h = cometCL.hp; return h > 4 ? 1 : h > 2 ? 2 : 3; }
function cometCLHurtMe() { hurt(cometCL.x, 1.15); cometCL.flawless = false; }
function cometCLNext() {
  const C = cometCL, ph = cometCLPhase(); C.n++;
  if (ph === 3) { C.mode = 'clampGo'; C.tx = C.n % 2 ? COMET_CL_DOME : COMET_CL_STACK; C.ty = 150; C.k = 3; C.t = 1.2; return; }
  if (ph === 2 && C.n % 2 === 0) { C.mode = 'sweepPrep'; C.dir = P.x < 750 ? -1 : 1; C.tx = C.dir > 0 ? 1640 : -140; C.ty = 300; C.k = 3; C.t = 1.4; return; }
  C.mode = 'track'; C.t = ph === 1 ? 1.5 : 1.1; C.ty = 170; C.k = 3;
}
function cometCLHit(dash) {
  const C = cometCL; C.hot = false;
  const hp = bossHit(1); C.hp = hp;
  burst(C.x, C.y - 70, ['#ffd25a', '#fff', '#ff8a5b'], 26, 360); sfx('crack'); sfx('thud');
  if (dash) { P.vx = -P.facing * 360; P.vy = -380; P.onGround = false; }
  C.mode = 'rise'; C.ty = 140; C.k = 4; C.t = 1.0;
  if (hp === 4) say([['Brine', '*loudhailer* OW! PLAN B, BRAMBLE! SWEEP THE ROOF!', { mood: 'angry' }], [null, 'The claw will swing low across the roof. JUMP over it! Spanners will start falling, too.']]);
  else if (hp === 2) say([['Brine', '*loudhailer* PLAN C! GRAB THE WHOLE ENGINE!', { mood: 'angry' }], ['Bramble', 'Which bit is the engine?'], ['Brine', 'ALL OF IT!!!'], [null, 'When the claw grabs the engine, get up to the whistle (Comet Dash gives you an extra jump) and PULL THE CORD!']]);
  else if (hp <= 0) cometCLWin();
}
function cometCLWin() {
  const C = cometCL; C.mode = 'dead'; C.on = false; stopChase();
  cutscene([
    { do: () => { sfx('crack'); shake(18, 1.2); flash('#fff', 0.8); bossBar(null); C.ty = 100; C.k = 6; } },
    { say: [[null, 'KRANG! The chain snaps! The Grabber Claw spins away and tumbles down, down, down into the clouds.']] },
    { do: () => { C.fall = true; } },
    { wait: 1.0 },
    { photo: 'Claw-some victory!' },
    { say: [
      ['Brine', '*loudhailer* THAT WAS THE EXPENSIVE CLAW!', { mood: 'angry' }],
      ['Bramble', '*loudhailer* Can we go home now? I’m cold.'],
      ['Brine', 'Who’s going to pay us now? Our only client’s in handcuffs!'],
      ['Bramble', 'The invoice did say “No refunds.”'],
      ['Brine', 'That’s OUR invoice, Bramble!'],
    ] },
    { do: () => cometV3Ship({ tx: P.x + 2600, ty: -400, sp: 0.4 }) },
    { wait: 1.2 },
    { say: [[null, 'The cloud-ship swings away and melts into the clouds.'], ['me', 'The train’s still running away! Into the cab hatch, quick!']] },
  ], () => { setF('comet_claw_done'); badge('comet_b_claw'); if (C.flawless) badge('comet_b_flawless'); });
}
function cometCLPower(id) {
  if (id !== 'comet_dash') return false;
  const C = cometCL;
  if (C.mode !== 'stuck') { toast('Wait until the claw gets stuck, then dash into it!'); return true; }
  if (Math.abs(C.x - P.x) > 240) return false;
  if ((C.x - P.x) * P.facing < -50) { toast('Face the claw and dash INTO it!'); return true; }
  cometCLHit(true); return true;
}
function cometCLWhistle() {
  const C = cometCL;
  sfx('whistle'); sfx('steam'); C.steam = 1;
  if (C.on && C.mode === 'clamped') { say([[null, 'TOOOOOOOT! A huge jet of steam blasts out of the whistle, straight into the claw’s joints!']], () => cometCLHit(false)); return; }
  say([[null, 'TOOT! The steam whistle shrieks. (Save it for when the claw grabs the engine!)']]);
}
cometScene({
  id: 'comet_claw', name: 'The Engine Roof', w: 1500, h: 600, ground: 'train', music: 'comet_chase', moonS: 1.4,
  grounds: [[0, 1500, 460]],
  plats: [{ x: 960, y: 196, w: 130, s: 'brass', draw: () => { } }],
  back(c) {
    cometShip2D(c);
    c.fillStyle = '#2f2a6a'; c.fillRect(0, 460, 1500, 200); rr(c, 300, 450, 1180, 40, 20); fs(c, '#3a3478', 3);
    circ(c, COMET_CL_DOME, 446, 34); fs(c, '#d9ae55', 3); rr(c, COMET_CL_STACK - 30, 300, 60, 160, 8); fs(c, '#221c35', 3);
    rr(c, 1018, 200, 14, 260, 4); fs(c, '#d9ae55', 2); rr(c, 960, 190, 130, 12, 4); fs(c, '#d9ae55', 2.5);
    rr(c, 90, 440, 100, 20, 4); fs(c, F('comet_claw_done') ? '#ffd690' : '#16122a', 2);
  },
  front(c) {
    const C = cometCL; if (C.mode === 'idle') return;
    c.strokeStyle = '#3a3a4a'; c.lineWidth = 5; c.beginPath(); c.moveTo(C.x, C.y - 110); c.lineTo(cometV3.ship.x, cometV3.ship.y); c.stroke();
  },
  fx(c) {
    const C = cometCL; if (!C.on) return;
    c.save(); c.textAlign = 'center'; c.textBaseline = 'middle';
    if (C.mode === 'warn' || C.mode === 'sweepPrep') { c.globalAlpha = 0.8 + Math.sin(T * 16) * 0.2; c.font = '800 24px Sniglet, Nunito, sans-serif'; c.lineWidth = 6; c.strokeStyle = INK; c.fillStyle = '#ffb3a8'; const s = C.mode === 'warn' ? 'CLAW INCOMING!' : (C.dir > 0 ? '« LOW SWEEP: JUMP! «' : '» LOW SWEEP: JUMP! »'); c.strokeText(s, W / 2, 120); c.fillText(s, W / 2, 120); }
    if (C.mode === 'stuck') { c.globalAlpha = 0.85; c.font = '800 20px Sniglet, Nunito, sans-serif'; c.lineWidth = 6; c.strokeStyle = INK; c.fillStyle = '#ffe7a0'; c.strokeText('It’s stuck! COMET DASH (Q) into it!', W / 2, 120); c.fillText('It’s stuck! COMET DASH (Q) into it!', W / 2, 120); }
    if (C.mode === 'clamped') { const k = Math.ceil(C.t); c.globalAlpha = 0.9; rr(c, W / 2 - 230, 96, 460, 62, 14); fs(c, '#ffd25a', 4); c.font = '800 22px Sniglet, Nunito, sans-serif'; c.fillStyle = INK; c.fillText(`ENGINE LIFTING! ${k}...`, W / 2, 116); c.font = '800 14px Nunito, sans-serif'; c.fillText('Get up to the steam whistle and PULL THE CORD!', W / 2, 140); }
    c.restore();
  },
  onEnter() {
    const C = cometCL;
    if (hasPower('comet_dash') && S.power !== 'comet_dash') { S.power = 'comet_dash'; saveGame(); updatePowerBtn(); }
    if (F('comet_claw_done')) { C.reset(); C.mode = 'idle'; cometV3Ship({ on: false }); bossBar(null); return; }
    C.reset(); C.mode = 'intro'; C.x = 160; C.y = 380; C.tx = 160; C.ty = 380; C.open = 0.1;
    cometV3Ship({ on: true, x: 300, y: -150, z: -1100, tx: 300, ty: -150, sp: 1.5, light: 0, morse: false });
    lastEntry = { x: 260, y: 460 };
    cutscene([
      { say: [
        [null, 'The claw rips free of the cab roof with a screech of metal and swings up above you, fingers flexing.'],
        ['Brine', '*loudhailer* LAST CHANCE, DEPUTY! THE SHINY OR THE ENGINE!', { mood: 'angry' }],
        [null, 'Dodge the claw when it slams down. When it gets stuck, Comet Dash (press Q) right into its glowing bolt!'],
      ] },
    ], () => { C.on = true; C.mode = 'track'; C.t = 1.6; bossBar({ name: 'The Grabber Claw', max: 6, col: '#d9ae55' }); });
  },
  onExit() { bossBar(null); cometCL.on = false; },
  update(dt) {
    const C = cometCL, ph = cometCLPhase();
    if (C.steam > 0) { C.steam -= dt; if (Math.random() < 0.7) particles.push({ x: COMET_CL_WHISTLE - 20, y: 170, vx: (C.x - COMET_CL_WHISTLE) * 1.4 + (Math.random() - 0.5) * 120, vy: (C.y - 120 - 170) * 1.2 + (Math.random() - 0.5) * 100, g: -80, life: 0.7, t: 0, col: 'rgba(250,246,255,.9)', r: 8 + Math.random() * 8 }); }
    if (C.fall) { C.y += dt * 900; C.x += dt * 120; return; }
    if (C.mode === 'dead' || C.mode === 'idle') { if (C.mode === 'dead') { C.y += (C.ty - C.y) * Math.min(1, dt * C.k); } return; }
    // the claw eases toward its target, the ship follows above it
    if (C.mode !== 'sweep') { C.x += (C.tx - C.x) * Math.min(1, dt * C.k); C.y += (C.ty - C.y) * Math.min(1, dt * C.k); }
    cometV3.ship.tx = C.x - 60; cometV3.ship.ty = -150;
    if (!C.on) return;
    if (C.hitMe) { C.hitMe = false; C.flawless = false; }
    C.t -= dt;
    switch (C.mode) {
      case 'track': C.tx = P.x; C.ty = 170; C.open = 1; if (C.t <= 0) { C.mode = 'warn'; C.t = ph === 1 ? 0.95 : 0.75; sfx('tick'); } break;
      case 'warn': C.open = 1; C.ty = 150; if (C.t <= 0) { C.mode = 'slam'; C.ty = 462; C.k = 16; C.t = 0.6; } break;
      case 'slam':
        if (C.y > 440 || C.t <= 0) {
          C.y = 462; sfx('thud'); sfx('crack'); shake(12, 0.4); burst(C.x, 456, ['#8a96aa', '#d9ae55'], 12);
          if (Math.abs(P.x - C.x) < 80 && P.y > 380 && P.hurtT <= 0) cometCLHurtMe();
          C.mode = 'stuck'; C.t = ph === 1 ? 2.8 : 2.3; C.hot = true; C.open = 0.25; C.k = 6; C.ty = 462;
        }
        break;
      case 'stuck': C.tx = C.x + Math.sin(T * 40) * 1.5; if (C.t <= 0) { C.hot = false; C.mode = 'rise'; C.ty = 150; C.k = 3; C.t = 0.7; } break;
      case 'rise': if (C.t <= 0) cometCLNext(); break;
      case 'sweepPrep': C.open = 0.4; if (C.t <= 0) { C.mode = 'sweep'; C.y = 400; } break;
      case 'sweep': {
        C.x -= C.dir * 600 * dt; C.y = 410; C.open = 0.4;
        if (Math.abs(P.x - C.x) < 52 && P.y > 352 && P.hurtT <= 0) cometCLHurtMe();
        const end = C.dir > 0 ? 170 : COMET_CL_STACK;
        if ((C.dir > 0 && C.x <= end) || (C.dir < 0 && C.x >= end)) { C.x = end; C.tx = end; C.ty = 455; C.mode = 'stuck'; C.t = 2.3; C.hot = true; C.open = 0.25; sfx('thud'); shake(10, 0.4); }
        break;
      }
      case 'clampGo': C.open = 1; if (C.t <= 0.5) C.ty = 430; if (C.t <= 0) { C.mode = 'clamped'; C.t = 12; C.open = 0.05; sfx('thud'); shake(14, 0.6); } break;
      case 'clamped':
        if (Math.random() < dt * 2) { shake(5, 0.3); sfx('scrape'); }
        if (C.t <= 0) { say([[null, 'The claw heaves! The engine’s front wheels lift right off the rails... and you go tumbling!'], ['Brine', 'HA! Nearly had it!']], () => { respawn(); C.t = 12; }); shake(16, 1); }
        break;
    }
    // spanners from above in phases 2 and 3
    if (ph >= 2 && C.mode !== 'clamped' || ph === 3) { C.throwT -= dt; if (C.throwT <= 0) { C.throwT = ph === 2 ? 2.6 : 2.2; const fx = clamp(P.x + (Math.random() - 0.5) * 500, 40, 1460); cometThrowSpanner(fx, cam.y - 30, P.x + P.vx * 0.6, P.y - 50, 1.0); } }
  },
  actors: [
    { name: 'Cab Hatch', x: 140, y: 460, w: 100, h: 80, door: 'comet_cab', spawn: { x: 690, y: 460 }, hint: 'Climb in: Cab Hatch', cond: () => F('comet_claw_done') },
    { name: 'The Grabber Claw', x: 750, y: 120, w: 150, h: 150, powerRange: 240, cond: () => !F('comet_claw_done') || cometCL.fall, hint: 'The Grabber Claw', update(dt, a) { a.x = cometCL.x; a.y = cometCL.y; }, onPower(id) { return cometCLPower(id); },
      talk() { const C = cometCL; if (C.mode === 'stuck') say([[null, 'You kick the claw. CLONK. Ow. It needs a much bigger hit: COMET DASH into it (press Q)!']]); else if (C.mode === 'clamped') say([['me', 'It’s clamped on tight! The steam whistle, up high: that might shake it loose!']]); else say([['me', 'It’s too high to reach. Wait for it to get stuck!']]); },
      draw(c, t) { cometClaw2D(c, cometCL.open, cometCL.hot, t); },
      model3d(K) { const m = cometClaw3d(K); return (t) => { m.g.rotation.z = Math.sin(t * 1.7) * 0.05 + (cometCL.mode === 'stuck' ? Math.sin(t * 40) * 0.03 : 0); m.set(cometCL.open, cometCL.hot, t); }; } },
    { name: 'Whistle Cord', x: COMET_CL_WHISTLE, y: 196, w: 70, h: 100, cond: () => !F('comet_claw_done'), hint: 'Pull: the whistle cord', talk() { cometCLWhistle(); } },
  ],
  pickups: [{ key: 'comet_cl1', coin: 5, x: 420, y: 400 }, { key: 'comet_cl2', coin: 5, x: 1180, y: 400 }, { key: 'comet_cl3', coin: 10, x: 1025, y: 150 }],
});


// ============================================================
// FOGMOOR JUNCTION — the hook: a pirate ship over the train
// ============================================================
function cometHookCutscene() {
  cutscene([
    { card: ['Chapter 1', 'The Last Ticket'] },
    { do: () => cometV3Ship({ on: true, x: 3700, y: 110, z: -700, tx: 2860, ty: 120, sp: 1.1, light: 0, lx: 2793, ly: 300, morse: false }) },
    { cam: 2700, t: 1.4 },
    { say: [[null, 'A low hum rolls through the fog. Something enormous glides out of the clouds, right above the Comet Line...']] },
    { do: () => { cometV3.ship.light = 1; sfx('zap'); shake(3, 0.4); } },
    { wait: 1.2 },
    { say: [
      ['Ozzie', 'Is that... a cloud-ship? Shining a searchlight right on our ENGINE?', { mood: 'wow' }],
      ['Hester Hush', '*whispering* No lights. No flag. Only that winged letter on its balloon. I don’t like it, dear.'],
    ] },
    { do: () => { cometV3.winBlink = 3.2; sfx('tick'); } },
    { cam: 1830, t: 0.6 },
    { wait: 1.2 },
    { say: [['me', 'Look! Somebody in the SLEEPER car is blinking a lantern back at it!'], [null, 'Blink. Blink-blink. Then the lantern goes dark.']] },
    { do: () => { cometV3.ship.light = 0; cometV3Ship({ tx: -1600, sp: 0.3 }); sfx('whoosh'); shake(6, 0.8); } },
    { cam: null },
    { wait: 1.2 },
    { photo: 'Pirates over Fogmoor Junction!' },
    { say: [['Hester Hush', '...Gone. Shhh. Let’s pretend we never saw it. Now then. Did you want a ticket, dear?']] },
  ], () => { setF('comet_hook'); });
}
{
  const pf = SCENES.comet_platform, e0 = pf.onEnter;
  pf.onEnter = function () {
    if (F('comet_departed')) { cometV3Ship({ on: false }); cometSend(ISLANDS.comet.start, ISLANDS.comet.spawn, () => F('comet_departed')); return; }
    if (e0) e0.call(this); if (!F('comet_hook') && !F('comet_departed')) cometHookCutscene(); else cometV3Ship({ on: false });
  };
  const s3 = pf.set3d;
  pf.set3d = function (K) {
    s3.call(this, K);
    cometShipAttach(K);
    const g = K.box({ x: 1840, y: 302, w: 40, h: 54, d: 3, z: -281, col: '#fff3a0', glow: 4, cast: false, dynamic: true });
    const h = K.glow({ x: 1840, y: 274, z: -270, r: 160, col: '#fff0a0', opacity: 0.9 }); h.userData.dynamic = true;
    C3S.cur.ticks.push((t) => { const on = cometV3.winBlink > 0 && Math.sin(t * 9) > 0; g.visible = on; h.visible = on; });
  };
  const b0 = pf.back; pf.back = function (c) { b0.call(this, c); cometShip2D(c); if (cometV3.winBlink > 0 && Math.sin(T * 9) > 0) cometGlow(c, 1840, 274, 60, '255,240,160', 0.9); };
}
// the lounge can see the ship through its dome during the theft
{
  const lg = SCENES.comet_lounge, e0 = lg.onEnter;
  lg.onEnter = function () { if (F('comet_theft')) cometV3Ship({ on: false }); e0.call(this); };
  const s3 = lg.set3d; lg.set3d = function (K) { s3.call(this, K); cometShipAttach(K); };
}

// ============================================================
// LANTERNFALL — the mail gets through
// ============================================================
function cometFinaleTalk() {
  if (F('comet_done')) {
    const ch = [['Lovely. Bye for now!', []]];
    if (F('comet_v3_later')) ch.unshift(['Ride the new story from the start', [() => cometV3Reset()]]);
    say([['Conductor Bellweather', rnd(['The next Comet Line leaves at nine sharp tomorrow. Probably. Maybe. Whenever we’re ready!', 'Honorary Sky Detective {name}! It has a ring to it.', 'I’ve stopped checking my watch. I check it a normal amount now. Twice a minute.'])], { choices: ch }]);
    return;
  }
  const night = F('comet_night');
  cutscene([
    { say: [['Conductor Bellweather', 'Forty-seven minutes late. My personal worst. And every last bag of mail accounted for.'],
      ['Mr. Wickery', 'The last mail hasn’t run for two nights. Miss a third and the contract goes to the lowest bidder. Guess who bid?'],
      ['me', 'You stole the Heart to stop the train. And hired pirates to carry away the evidence.'],
      ['Mr. Wickery', 'You can’t deliver a letter to a place that isn’t on the map.'],
      ['Conductor Bellweather', 'You can when the postmistress is your sister. Nell!']] },
    { cam: 870, t: 0.65 }, { walk: 'Nell Bellweather', to: 515, speed: 175 },
    { say: [['Nell Bellweather', night ? 'The night train made it! I caught the return trip. Forty-seven bags delivered. Except for one little letter.' : 'Your gliders made it! The cricket team caught every sack. But I’m still missing one letter.'],
      ['Nell Bellweather', 'I asked the baker here to marry me three evenings ago. I told her I’d take silence for a no.'],
      [null, 'The conductor turns his mailbag inside out. A floury envelope falls from a torn seam. Nell reads it twice.'],
      ['Nell Bellweather', '“Yes. But only if we can live over the post office.” Oh. Oh!'],
      ['Mr. Wickery', 'Does that mean I’ve lost the contract?'],
      ...(S.voyages?.comet?.ending === 0 ? [['Nell Bellweather', 'Could Fen and her gran do the wedding? I want to make a whole cake disappear.']]
        : S.voyages?.comet?.ending === 1 ? [['Nell Bellweather', 'In the library under the train there’s a book with a little door. Will you take it to my bride? I tucked the ring inside.']] : []),
      ['Constable Brindle', 'Afraid so. But you’ll be addressing every wedding invitation. By hand.']] },
    { photo: 'A very late yes' },
  ], () => {
    if (!S.saga.includes('comet_file1')) sagaFile('comet_file1');
    say([['Conductor Bellweather', 'By the power vested in me by the Comet Line, I name you Honorary Sky Detective. And best person at the wedding.']], () => { setF('comet_done'); awardStamp('comet'); });
  });
}
{
  const lf = SCENES.comet_lanternfall, le0 = lf.onEnter;
  lf.onEnter = function () {
    if (F('comet_trial')) { delete S.flags.comet_trial; saveGame(); }
    if (F('comet_restarted') && !F('comet_arrived')) setF('comet_arrived');
    if (F('comet_done') && !S.saga.includes('comet_file1')) sagaFile('comet_file1');   // a finished save from before the file was handed over in the same moment
    cometV3Ship({ on: false }); if (le0) le0.call(this);
  };
  // the train is parked here: step aboard again to look for anything left behind
  lf.actors.push({ name: 'Lounge Car Door', x: 1094, y: 460, w: 64, h: 200, door: 'comet_lounge', spawn: { x: 1225, y: 460 }, hint: 'Step aboard: the parked Comet Line', cond: () => F('comet_restarted') });
  SCENES.comet_lounge.actors.push({ name: 'Platform Door', x: 1250, y: 460, w: 80, h: 200, door: 'comet_lanternfall', spawn: { x: 1094, y: 460 }, hint: 'Step off: Lanternfall Station', cond: () => F('comet_restarted') });
  c3Actor('comet_lanternfall', 'Conductor Bellweather').talk = function () { cometFinaleTalk(); };
  const mags = c3Actor('comet_lanternfall', 'Engineer Mags'), m0 = mags.talk;
  mags.talk = function (a) {
    if (!F('comet_done')) return m0.call(this, a);
    say([
      ['Engineer Mags', 'Fancy a practice Roof Run, deputy? The old girl’s doing a lap of the viaduct. Run from the dome hatch to the engine, fast as you can!', { mood: 'happy' }],
      { choices: [['Let’s go!', [() => { setF('comet_trial'); goScene('comet_roof', { x: 200, y: 420 }); }]], ['Maybe later', [['Engineer Mags', 'Any time. Under 50 seconds and I’ll make you an honorary engineer too.']]]] },
    ]);
  };
  const wk = c3Actor('comet_lanternfall', 'Mr. Wickery'), w0 = wk.talk;
  wk.talk = function (a) { if (F('comet_done')) return say([['Mr. Wickery', 'How many cousins does a baker HAVE? I’m only on envelope forty-six!']]); return w0.call(this, a); };
  lf.actors.push({ name: 'Nell Bellweather', x: 338, y: 460, look: { ...COMET_LOOK.conductor, hair: 'bun', hairColor: '#bb552f', mustache: null, glasses: 'round', shirt: '#315759' },
    cond: () => F('comet_restarted'), talk: () => say([['Nell Bellweather', F('comet_done') ? F('comet_night') ? 'Night train to Buttonhook, every evening. I’m putting a little honeymoon carriage on the back.' : 'I’m getting married under a mail glider. And my bouquet? Forty-seven folded envelopes.' : 'The conductor and I have a family matter to discuss. Please join us.']]) });
  // people far off-screen skip rendering (keeps the crowded finale inside the draw-call budget)
  for (const a of lf.actors) if (a.look && !a.hideWhen) a.hideWhen = () => Math.abs(a.x - (cam.x + W / 2)) > 660;
  lf.pickups.push({ key: 'comet_moth_pick', x: 1120, y: 96, cond: () => F('comet_done') && !(S.pets || []).includes('comet_moth'), draw(c, t) { cometLantern(c, 0, 26, 1, false); const a = 0.6 + Math.sin((t || 0) * 6) * 0.4; cometGlow(c, 0, 8, 22, '201,184,255', a); }, onGet() { givePet('comet_moth'); say([[null, 'You pop open the little lantern. A tiny glowing moth zips out, does three loops around your head... and decides to stay.'], [null, 'New pet: the Sparkmoth! Switch pets in your Journal.']]); } });
}

// ============================================================
// bonus quests (after the stamp)
// ============================================================
function cometBonus() {
  const n = Object.keys(S.collected).filter((k) => k.startsWith('secret_comet')).length, N = ISLANDS.comet.secrets, best = getF('comet_trial_best', 0);
  return [
    { name: 'Roof Run: reach the engine in under 50 seconds', done: F('comet_bonus_run'), hint: best ? `Best so far: ${best}s. Ask Engineer Mags at Lanternfall for another run, and dash a lot!` : 'Ask Engineer Mags at Lanternfall for a practice run on the roof.' },
    { name: 'Find the Sparkmoth', done: (S.pets || []).includes('comet_moth'), hint: 'Something tiny is glowing inside a lantern high above Lanternfall’s platform. Too high to jump... unless you dash first.' },
    { name: `Find all ${N} Comet Line secrets`, done: n >= N, hint: `${n} of ${N} found. The train is parked at Lanternfall: step aboard by the lounge car door, look high, look behind things, and try Comet Dash where you couldn’t reach before.` },
  ];
}


// ============================================================
// 3D SETS for the new scenes
// ============================================================
// a carriage body seen from outside, its roof at y (the walkable top), for the coupling scene
function c3GWCar(K, a, b, y, col, name, o = {}) {
  const zf = 96, bot = 650;
  K.box({ x: (a + b) / 2, y: bot, w: b - a, h: bot - y + 1, d: 192, col, rough: 0.45, metal: 0.15, glow: 0.2, emissive: col });   // a little self-colour: the paint read as black on the real GPU
  K.box({ x: (a + b) / 2, y: y + 6, w: b - a + 12, h: 8, d: 200, col: '#2f2550', r: 3, metal: 0.3 });
  K.box(c3Brass({ x: (a + b) / 2, y: y + 24, w: b - a, h: 5, d: 194 })); K.box(c3Brass({ x: (a + b) / 2, y: bot - 30, w: b - a, h: 5, d: 194 }));
  K.box({ x: (a + b) / 2, y: bot, w: b - a + 2, h: 26, d: 196, col: shade(col, -0.25) });
  if (o.wins) for (let x = a + 60; x < b - 70; x += 110) {
    K.box(c3Brass({ x: x + 25, y: y + 130, w: 60, h: 70, d: 4, z: zf + 1, r: 10 }));
    K.box({ x: x + 25, y: y + 126, w: 52, h: 62, d: 2, z: zf + 3.5, mat: c3GlassMat('#ffe2a0', '#ffb870', 1.0), r: 8, cast: false });
    K.box({ x: x + 6, y: y + 126, w: 10, h: 62, d: 1, z: zf + 5, col: o.curtain || '#e0a040', cast: false });
    if (M3.hsh(x) > 0.4) { K.sphere({ x: x + 34, y: y + 92, z: zf + 4.5, r: 10, sz: 0.2, col: '#46224f', cast: false }); K.box({ x: x + 34, y: y + 122, w: 28, h: 20, d: 1, z: zf + 4.5, col: '#46224f', r: 4, cast: false }); }
  }
  if (name) c3Plate(K, { x: (a + b) / 2, y: y + 196, z: zf + 2, w: name.length * 10 + 26, h: 22, text: name, size: 13 });
  // bogies under the car
  for (const bx of [a + 90, b - 90]) { K.box({ x: bx, y: bot + 16, w: 90, h: 16, d: 150, col: '#1e1830', metal: 0.5 }); for (const k of [-24, 24]) { const wm = K.cyl({ x: 0, y: 0, r: 15, h: 8, col: '#2a2440', metal: 0.6, rough: 0.4 }); wm.rotation.x = Math.PI / 2; wm.position.set(bx + k, -(bot + 14), zf - 14); } }
}
c3Patch('comet_gangway', {
  ...c3Common(), floorZ: [-96, 96],
  env3d: { sun: ['#d6dcff', 1.8, [0.45, 0.8, 0.4]], hemi: ['#9a8ae8', '#3a2440', 0.95], fog: ['#7a5a9a', 2200, 13000], bloom: [0.65, 0.6, 0.78] },
  set3d(K) {
    const st = c3Begin(this), G = cometGW;
    c3World(K, { kind: 'dusk', hz: 330, moon: [780, 92, 1.5], comet: [230, 76], cometS: 1.2, beacons: true, beaconZ: -1000, cloudF: 1.1, drift: 18 });
    cometShipAttach(K);
    c3GWCar(K, -60, 780, 300, '#4a3a8a', 'DINING CAR', { wins: true, curtain: '#e0a040' });
    c3GWCar(K, 1240, 1960, 360, '#3a2f6a', null, {});
    c3Plate(K, { x: 1460, y: 430, z: 98, w: 170, h: 28, text: '★ STARCOAL ★', bg: '#3e3372', fg: '#ffd25a', size: 16, frame: false });
    c3Plate(K, { x: 1760, y: 430, z: 98, w: 120, h: 28, text: 'TENDER', bg: '#3e3372', fg: '#ffd25a', size: 14, frame: false });
    // starcoal heaped on the tender, kept low and behind the walking line
    { const T3 = THREE, n = 90, mesh = new T3.InstancedMesh(M3.geo('c3rock', () => new T3.IcosahedronGeometry(1, 0)), M3.std('#3a2f62', { flat: true, rough: 0.35, metal: 0.3 }), n), m4 = new T3.Matrix4(), q = new T3.Quaternion(), e = new T3.Euler();
      for (let i = 0; i < n; i++) { const x = 1300 + M3.hsh(i * 1.7) * 620, z = -90 + M3.hsh(i * 2.9) * 60, r = 8 + M3.hsh(i * 3.3) * 9; e.set(i, i * 2, i * 3); q.setFromEuler(e); m4.compose(new T3.Vector3(x, -(356 - r * 0.3), z), q, new T3.Vector3(r * 1.3, r, r)); mesh.setMatrixAt(i, m4); }
      mesh.castShadow = true; K.add(mesh); }
    K.motes({ x1: 1300, x2: 1920, y1: 330, y2: 356, z1: -90, z2: -30, n: 30, size: 8, col: '#e6dcff', kind: 'float' });
    // the coupling between the cars: buffers, coupler bar, bellows and the pin Bramble is unscrewing
    for (const [x, s] of [[780, 1], [1240, -1]]) { for (const z of [-60, 60]) { const b = K.cyl(c3Brass({ x: 0, y: 0, r: 16, h: 30 })); b.rotation.z = Math.PI / 2; b.position.set(x + s * 15, -560, z); } }
    K.box({ x: 1010, y: 576, w: 470, h: 20, d: 26, col: '#2a2a40', metal: 0.7, rough: 0.35 });
    K.box({ x: 1010, y: 560, w: 80, h: 34, d: 44, col: '#3a3a52', metal: 0.7, r: 6 });
    const pin = K.group({ x: 1010, y: 0, z: 0, dynamic: true });
    K.cyl(c3Brass({ parent: pin, x: 0, y: 590, r: 8, h: 70 })); K.cyl(c3Brass({ parent: pin, x: 0, y: 522, r: 14, h: 6 }));
    st.ticks.push(() => { pin.position.y = cometGW.pin * 40; });
    for (const x of [790, 1230]) K.box({ x, y: 600, w: 22, h: 100, d: 120, z: -20, col: '#2a2438', tex: 'fabric', tile: 18, rough: 0.95 });
    for (const z of [-40, 40]) K.box({ x: 1010, y: 600, w: 440, h: 8, d: 8, z, col: '#3a3a52', metal: 0.7 });
    // balcony railing on the dining car end, lamp
    for (let i = 0; i <= 4; i++) K.cyl(c3Brass({ x: 790 + i * 8, y: 480, z: 96 - i * 3, r: 2, h: 70, seg: 6 }));
    K.box(c3Brass({ x: 800, y: 412, w: 30, h: 4, d: 30, z: 84 }));
    K.box({ x: 788, y: 380, w: 16, h: 22, d: 16, z: 70, col: '#ffe7a0', glow: 2.4, cast: false });
    c3Light(K, { x: 820, y: 400, z: 90, int: 1.4, dist: 460, col: '#ffcf8a', emerg: false });
    c3Light(K, { x: 1260, y: 330, z: 120, int: 1.0, dist: 420, col: '#c9b8ff', emerg: false });
    // the water crane over the tender (its arm is a platform at y 90)
    K.cyl({ x: 1765, y: 360, z: -40, r: 9, h: 270, col: '#3a3478', metal: 0.5 });
    K.box({ x: 1765, y: 98, w: 20, h: 18, d: 20, z: -40, col: '#3a3478', metal: 0.5 });
    K.rope({ pts: [[1830, 92, 0], [1850, 160, 0], [1840, 240, 10]], r: 5, col: '#2a2838', seg: 10 });
    // grappling lines up to the ship (while hooked)
    COMET_GW_HOOKS.forEach(([hx, hy], i) => {
      const line = K.rope({ pts: [[hx, hy - 56, 0], [hx + (1050 - hx) * 0.4, hy - 260, -300], [1050 + (i - 1) * 110, 30, -760]], r: 2.2, col: '#2a2838', seg: 18 });
      c3When(K, line, () => cometGWActive() && !G.hooks[i]);
    });
    st.rescue = cometChain3d(K);
  },
  tick3dX() {
    const st = C3S.cur, G = cometGW, s = cometV3.ship; if (!st.rescue) return;
    const bra = cometActor('comet_gangway', 'Bramble');
    st.rescue.m.visible = !!(G.rope && s.on && bra && G.lift < 4);
    if (st.rescue.m.visible) st.rescue.set(bra.x, bra.y - 160, 0, s.x + 20 * (s.face || 1) * s.s, s.y + 34 * s.s, s.z);
  },
});
SCENES.comet_gangway.plats[0].model3d = (K, p) => {
  K.box({ x: p.w / 2, y: 12, w: p.w, h: 12, d: 110, col: '#6a7290', tex: 'metal', tile: 48, metal: 0.6, rough: 0.4 });
  for (let x = 20; x < p.w; x += 40) K.box({ x, y: 1, w: 3, h: 2, d: 110, col: '#4a5270', metal: 0.6 });
  for (const z of [-56, 56]) K.box(c3Brass({ x: p.w / 2, y: -40, w: p.w, h: 4, d: 4, z }));
  for (let x = 10; x < p.w; x += 60) for (const z of [-56, 56]) K.cyl(c3Brass({ x, y: 0, z, r: 2, h: 42, seg: 6 }));
};
SCENES.comet_gangway.plats[1].model3d = (K, p) => {
  K.box(c3Brass({ x: p.w / 2, y: 10, w: p.w, h: 10, d: 60, r: 3 }));
  for (const z of [-28, 28]) K.box(c3Brass({ x: p.w / 2, y: -26, w: p.w, h: 3, d: 3, z }));
  K.cyl({ x: p.w - 14, y: 10, r: 12, h: 30, col: '#3a3478', metal: 0.5 });
};

c3Patch('comet_claw', {
  ...c3Common(), floorZ: [-30, 30],
  env3d: { sun: ['#d6dcff', 1.9, [0.45, 0.8, 0.4]], hemi: ['#9a8ae8', '#3a2440', 0.9], fog: ['#7a5a9a', 2400, 14000], bloom: [0.65, 0.6, 0.78] },
  set3d(K) {
    const st = c3Begin(this);
    c3World(K, { kind: 'dusk', hz: 330, moon: [800, 96, 1.6], comet: [250, 80], cometS: 1.3, beacons: true, beaconZ: -900, cloudF: 1.3 });
    cometShipAttach(K);
    const col = '#2f2a6a';
    // the cab (left) — its roof is part of the walkway
    K.box({ x: 160, y: 660, w: 330, h: 200, d: 210, col, r: 10, rough: 0.35, metal: 0.3 });
    K.box({ x: 160, y: 470, w: 344, h: 12, d: 224, col: '#221c35', r: 4, metal: 0.4 });
    for (const wx of [70, 250]) { K.box(c3Brass({ x: wx, y: 560, w: 70, h: 60, d: 4, z: 106, r: 8 })); K.box({ x: wx, y: 556, w: 60, h: 52, d: 2, z: 108.5, col: '#ffe2a0', glow: 1.4, emissive: '#ffb870', r: 6, cast: false }); }
    c3Plate(K, { x: 160, y: 620, z: 107, w: 150, h: 24, text: 'COMET LINE', size: 14 });
    K.box({ x: 140, y: 461, w: 74, h: 4, d: 54, col: '#16122a' });
    c3When(K, K.box({ x: 140, y: 459, w: 62, h: 2, d: 46, col: '#ffd690', glow: 1.8, cast: false }), () => F('comet_claw_done'));
    // the boiler, running forward to the smokestack
    const bl = 1150, bx = 330 + bl / 2;
    { const b = K.cyl({ x: 0, y: 0, r: 112, h: bl, col, metal: 0.45, rough: 0.3, seg: 32 }); b.rotation.z = Math.PI / 2; b.position.set(bx, -574, 0); }
    for (let i = 0; i < 6; i++) { const t = K.torus(c3Brass({ x: 360 + i * 210, y: 574, z: 0, r: 113.5, t: 3 })); t.rotation.y = Math.PI / 2; }
    { const f = K.cyl({ x: 0, y: 0, r: 108, h: 12, col: '#221c35', metal: 0.5 }); f.rotation.z = Math.PI / 2; f.position.set(1484, -574, 0); }
    // the Heart porthole on the boiler side (empty: the Heart is in your net!)
    K.torus(c3Brass({ x: 470, y: 560, z: 104, r: 22, t: 4 })); K.sphere({ x: 470, y: 560, z: 100, r: 19, sz: 0.3, col: '#2a2050' });
    // steam dome, whistle tower, smokestack, bell
    K.sphere(c3Brass({ x: COMET_CL_DOME, y: 452, z: -66, r: 40, sy: 0.85 }));
    K.cyl(c3Brass({ x: COMET_CL_WHISTLE, y: 462, z: -36, r: 7, h: 262, seg: 10 }));
    K.lathe({ x: COMET_CL_WHISTLE, y: 196, z: -36, pts: [[0, 0], [10, 0], [9, -14], [15, -40], [12, -46], [0, -46]], ...c3Brass({}) });
    K.rope({ pts: [[COMET_CL_WHISTLE + 6, 160, -20], [COMET_CL_WHISTLE + 8, 200, 6], [COMET_CL_WHISTLE + 2, 260, 10]], r: 1.6, col: '#c9a46a', seg: 8 });
    K.box({ x: COMET_CL_WHISTLE + 2, y: 268, w: 10, h: 10, d: 10, z: 10, col: '#e8524a', r: 3 });
    K.lathe({ x: COMET_CL_STACK, y: 470, z: -50, pts: [[0, 0], [30, 0], [30, -100], [42, -150], [46, -168], [0, -168]], col: '#221c35', metal: 0.5, rough: 0.4 });
    K.cyl(c3Brass({ x: COMET_CL_STACK, y: 296, z: -50, r: 48, h: 8 }));
    K.lathe({ x: 880, y: 462, z: -70, pts: [[0, 0], [16, 0], [14, -10], [10, -22], [0, -26]], ...c3Brass({}) });
    const puffs = []; for (let i = 0; i < 9; i++) puffs.push(K.sphere({ x: COMET_CL_STACK, y: 290, z: -50, r: 1, col: '#f4eeff', rough: 1, opacity: 0.5, cast: false, ico: 2, dynamic: true }));
    st.ticks.push((t) => puffs.forEach((p, i) => { const k = (t * 1.3 + i / 9) % 1, sz = 20 + k * 70; p.position.set(COMET_CL_STACK - k * 760, -(280 - k * 130), -60 - k * 80); p.scale.setScalar(sz); p.material.opacity = 0.5 * (1 - k); }));
    // the headlamp and nose
    K.box({ x: 1490, y: 478, w: 26, h: 30, d: 34, col: '#221c35', r: 4 }); K.box({ x: 1504, y: 474, w: 4, h: 22, d: 24, col: '#fff6d0', glow: 4, cast: false });
    c3Glow(K, { x: 1520, y: 464, z: 40, r: 150, col: '#fff0c0', opacity: 0.6, emerg: false });
    c3Light(K, { x: 1440, y: 420, z: 140, int: 1.3, dist: 560, col: '#fff0c8', emerg: false });
    c3Light(K, { x: 240, y: 380, z: 140, int: 1.1, dist: 500, col: '#ffc98a', emerg: false });
    // chassis, wheels and side rods (spinning: the train is racing downhill)
    K.box({ x: 820, y: 690, w: 1300, h: 40, d: 170, col: '#1e1830', metal: 0.4 });
    const wheels = [];
    for (const wx of [420, 600, 780, 960, 1140, 1320]) { const wg = K.group({ x: wx, y: 690, z: 92, dynamic: true }); wheels.push(wg); K.into(wg, () => { K.torus({ x: 0, y: 0, r: 34, t: 5, col: '#c0405a', metal: 0.4, rough: 0.4 }); for (let i = 0; i < 6; i++) K.box({ x: 0, y: 34, w: 4, h: 68, d: 4, col: '#c0405a', rz: i * Math.PI / 6 }); K.sphere(c3Brass({ x: 0, y: 0, r: 7 })); }); }
    const rod = K.box(c3Brass({ x: 0, y: 0, w: 920, h: 7, d: 5, dynamic: true }));
    st.ticks.push((t) => { const a = cometTrain.scroll * 0.03; wheels.forEach((w) => { w.rotation.z = -a; }); rod.position.set(870 + Math.cos(a) * 16, -(690 + Math.sin(a) * 16), 100); });
    // wind and rushing cloud tops below
    c3Layer(K, -260, 1.4, (off, L) => { const list = []; for (let i = 0; i < 9; i++) c3Bank(list, off + (i + M3.hsh(i) * 0.5) * L / 9, 780, -260, 1.1, 1.5, C3_CLOUD.near, i * 13); c3Instanced(K, list, c3CloudMat('dusk')); }, { L: 2600 });
    st.chain = cometChain3d(K);
  },
  tick3dX() {
    const st = C3S.cur, C = cometCL, s = cometV3.ship; if (!st.chain) return;
    st.chain.m.visible = s.on && !C.fall && C.mode !== 'idle' && C.mode !== 'dead';
    if (st.chain.m.visible) st.chain.set(C.x, C.y - 128, 0, s.x + 20 * (s.face || 1) * s.s, s.y + 34 * s.s, s.z);
  },
});
SCENES.comet_claw.plats[0].model3d = (K, p) => {
  K.box(c3Brass({ x: p.w / 2, y: 10, w: p.w, h: 10, d: 70, r: 3 }));
  for (const z of [-32, 32]) { K.box(c3Brass({ x: p.w / 2, y: -30, w: p.w, h: 3, d: 3, z })); for (let x = 8; x < p.w; x += 40) K.cyl(c3Brass({ x, y: 0, z, r: 1.6, h: 32, seg: 6 })); }
};
// both new sets get the shared finishing pass
for (const id of ['comet_gangway', 'comet_claw']) { const sc = SCENES[id]; const f = sc.set3d; sc.set3d = function (K) { f.call(this, K); c3Finish(); }; sc.set3d.c3wrapped = true; }

// ---------- after arrival: the parked train is empty (everybody is out on the Lanternfall platform) ----------
for (const id of Object.keys(SCENES)) {
  const sc = SCENES[id]; if (sc.island !== 'comet' || id === 'comet_platform' || id === 'comet_lanternfall') continue;
  const empty = id === 'comet_roof' ? () => cometArrived() && !F('comet_trial') : cometArrived;   // (the practice Roof Run keeps its runners)
  for (const a of sc.actors || []) { if (!a.look) continue; const c0 = a.cond; a.cond = () => !empty() && (!c0 || c0()); }
}

// THE MISSING STOP. The train is still stranded, so the deputy can cross
// between cars freely. Old saves already at the assembly keep their accusation.
const cometPostActive = () => cometReady() && !F('comet_gather') && !F('comet_accused') && !F('comet_post_done');
function cometPostGoal() {
  if (F('comet_post_done')) return 'Report the missing stop to Bellweather in the lounge.';
  if (!F('comet_post')) return 'Ask Bellweather about the mystery cargo.';
  if (!F('comet_clock')) return 'Check the red post clock in the dining car.';
  if (!F('comet_sort')) return 'Unpack the red mail sorter in the sleeper car.';
  if (!F('comet_route')) return 'Trace the lost route by the caboose telegraph.';
  return 'Choose a delivery with Bellweather in the lounge.';
}
ITEMS.comet_town = { name: 'The blank timetable', desc: 'Shine it against the window. A stop has been scraped off the paper.',
  icon(c) { cometPaper(c, 6, 11, 52, 42, '#ffefd4', -0.12); cometPostMark(c, 32, 32, 22, '#c04836'); },
  read: () => ({ title: 'The missing stop', style: 'letter', text: [
    'A place with its own mail sacks, but no name on our timetable. Someone crossed it out in lamp oil.',
    F('comet_clock') ? 'The clock recorded a collection every night after the viaduct. The scratch is fresh.' : 'The dining clock has an impression of every departure.',
    F('comet_sort') ? 'The oldest tag reads BUTTONHOOK. Return address: Nell Bellweather, Post Office, by the clock.' : '',
    F('comet_route') ? 'There are two ways in: a night train on the branch line or a glider from the ridge.' : '',
    F('comet_post_done') ? F('comet_night') ? 'Nell has reopened the night platform.' : 'Mail gliders are flying again.' : cometPostGoal(),
  ].filter(Boolean).join('\n') }) };
function cometPostBrief() {
  if (!F('comet_post')) {
    say([['Conductor Bellweather', 'Before I call the suspects, look at that word Gus decoded. CARGO. The only cargo we’ve got is mail.'],
      ['me', 'Why are there forty-seven bags for a blank space on the timetable?'],
      ['Conductor Bellweather', 'Blank? Yesterday my sister’s address was there. This paper reeks of lamp oil.'],
      () => { give('comet_town'); setF('comet_post'); },
      ['Conductor Bellweather', 'Go right to the dining car. The red post clock keeps a carbon copy. Get its hands back in time and it will print the last collection.']]);
    return;
  }
  if (!F('comet_route')) return say([['Conductor Bellweather', cometPostGoal()]]);
  say([['Conductor Bellweather', 'Nell’s office has missed two deliveries. A third and the railway loses the route. We can send the little night train if you lend it our spare crew.'],
    ['me', 'Or launch mail gliders. They’re quicker, but the town will have to catch the sacks.'],
    ['Conductor Bellweather', 'Nell keeps a cricket team on the payroll. Your call, deputy.'],
    { choices: [
      ['Reopen the night platform.', [() => { setF('comet_night'); setF('comet_post_done'); }, ['Conductor Bellweather', 'I’ll send the crew. The people out there can catch the train home, too.']]],
      ['Send gliders to the square.', [() => { setF('comet_post_done'); }, ['Conductor Bellweather', 'We’ll keep the crew here. The town’s about to get its first airmail.']]],
    ] },
    ['Conductor Bellweather', 'The letters are on their way. Speak to me when you’re ready to name the thief.']]);
}

// The hands point at printed platform numbers. Driving one gear can wind a
// second in either direction. Search only the 12^3 distinct hand positions.
function cometClockBoards() {
  const names = ['Lounge', 'Kitchen', 'Post'];
  return [
    [[3, 7, 8], [[1,0,0],[1,1,0],[0,-1,1]], [6,8,10], 'Soup at 6. Kitchen two later. Post two after that.'],
    [[9, 5, 1], [[1,0,-1],[0,1,0],[0,-1,1]], [1,11,3], 'Kitchen at 11. Lounge two later. Post two after the lounge.'],
    [[7, 9, 3], [[1,1,0],[-1,0,1],[0,1,0]], [10,7,2], 'Post at 2. Lounge four earlier. Kitchen three before the lounge.'],
  ].map(([start, gears, target, clue], index) => {
    const advance = (a, k) => a.map((n, i) => ((n + gears[k % 3][i] * (k < 3 ? 1 : -1) + 11) % 12) + 1);
    const won = a => a.every((n,i) => n === target[i]);
    return {
      name: ['The dinner bell', 'Last sitting', 'The night shift'][index], bg: ['#752d45', '#251c3b'],
      start: () => [...start], won, note: () => 'Each wheel also turns the hands named below its clock.',
      tips: ['Read the timetable from the fixed time. Count around the dial past twelve.', 'Aim for ' + target.join(' • ') + ' from left to right.'],
      result: ['A soup stain on the carbon paper.', 'A faint letter B under the grease.', 'A fresh collection stamp under the lamp oil.'][index],
      guide(a) {
        const k = caseFirstMove(a, [0,1,2,3,4,5], advance, won, v => v.join());
        return 'Turn ' + names[k % 3] + ' one click ' + (k < 3 ? 'forward.' : 'back.');
      },
      move(a, k) { a.splice(0, 3, ...advance(a, k)); },
      keys: key => ({ Digit1: 0, Digit2: 1, Digit3: 2, KeyQ: 3, KeyW: 4, KeyE: 5 })[key],
      pick(x,y) {
        for (let i = 0; i < 3; i++) for (let d = 0; d < 2; d++) {
          if (inRect(x,y,26 + i * 232 + d * 106,322,98,58)) return i + (d ? 0 : 3);
        }
      },
      paint(c, a) {
        caseLabel(c, clue, 360, 59, 18);
        for (let i = 0; i < 3; i++) {
          const x = 128 + i * 232;
          caseLabel(c, names[i], x, 94, 19, '#ffda85');
          circ(c,x,194,86); fs(c,'#e1ac55',4);
          circ(c,x,194,78); fs(c,'#fff0c8',3);
          for (let j = 1; j <= 12; j++) {
            const phi = j * Math.PI / 6;
            caseLabel(c,j,x + 62 * Math.sin(phi),194 - 62 * Math.cos(phi),17,INK);
          }
          c.save(); c.translate(x,194); c.rotate(a[i] * Math.PI / 6);
          rr(c,-4,-49,8,60,4); fs(c,'#b0323b',2); circ(c,0,0,8); fs(c,'#fec84a',2); c.restore();
          caseLabel(c,gears[i].map((n,j) => n ? (n > 0 ? '+' : '−') + names[j] : '').filter(Boolean).join('  '),x,301,16,'#fff',214);
          pzButton(c,x-102,322,98,58,'−',false); pzButton(c,x+4,322,98,58,'+',true);
        }
      },
    };
  });
}

// Sacks leave the right end of a shelf. The goal is the dispatch order,
// not a canned move sequence. Other shelves can be used as passing tracks.
function cometSortBoards() {
  const moves = [1,2,3,5,6,7];
  return [
    [['CAB','',''], 'ABC', 3],
    [['AE','DB','C'], 'ABCDE', 4],
    [['BD','FA','CE'], 'ABCDEF', 4],
  ].map(([shelves, goal, cap], n) => {
    const step = (a, k) => {
      const i = Math.floor(k / 3), j = k % 3;
      if (!a[i] || i === j || a[j].length >= (j === 2 ? goal.length : cap)) return null;
      const b = [...a]; b[j] += b[i].at(-1); b[i] = b[i].slice(0, -1); return b;
    };
    const won = b => b[2] === goal;
    return {
      name: ['The express shelf','Letters that came back','A town in six pieces'][n], bg: ['#694231','#28203d'],
      start: () => ({ a: [...shelves], from: -1 }), won: b => won(b.a),
      note: b => b.from < 0 ? 'Tap a shelf to lift its rightmost sack.' : 'Choose another shelf. Tap the same one to put it back.',
      tips: ['Build the bottom shelf from left to right. You can move any loose sack.', 'Keep the first empty space for rescuing a buried letter.'],
      guide(b) {
        const k = caseFirstMove(b.a, moves, step, won, a => a.join('|'));
        if (k == null) return 'Try resetting just this shelf.';
        return (b.from >= 0 && b.from !== Math.floor(k / 3) ? 'Set that sack down first. ' : '') + 'Move a sack from shelf ' + (1 + Math.floor(k / 3)) + ' to ' + (1 + k % 3) + '.';
      },
      result: ['One bag marked RETURN TO SENDER.', 'Five bags with the same slashed address.', 'The buried label reads BUTTONHOOK.'][n],
      pick: (x,y) => x > 25 && x < 695 && y >= 82 && y < 382 ? Math.floor((y - 82) / 100) : null,
      keys: code => ({ Digit1:0, Digit2:1, Digit3:2 })[code],
      move(b,k) {
        if (b.from < 0) { if (!b.a[k]) return 'That shelf is empty.'; b.from = k; return; }
        if (k !== b.from) {
          const next = step(b.a, 3 * b.from + k);
          if (!next) return 'No space. Move a sack off that shelf first.';
          b.a = next;
        }
        b.from = -1;
      },
      paint(c,b,t) {
        caseLabel(c, 'Load shelf 3 in this order     ' + goal.split('').join('  '),360,60,20);
        b.a.forEach((s,i) => {
          const y = 86+i*100;
          casePanel(c,26,y,668,91,b.from === i ? '#977349' : '#443349',b.from === i ? '#ffdc64' : '#211b32');
          caseLabel(c, i+1,63,y+45,27);
          for(let k=0;k<(i===2?goal.length:cap);k++) {
            const x=103+k*97, lift=b.from===i && k===s.length-1 ? 8+Math.sin(t*4)*3 : 0;
            casePanel(c,x,y+12,84,68,'#302737');
            if (!s[k]) continue;
            casePanel(c,x+3,y+12-lift,78,66,['#edab59','#9cd4bc','#ff837c','#82bade','#cba7f3','#f9efb9'][s.charCodeAt(k)-65]);
            casePanel(c,x+24,y+20-lift,36,45,'#fff3d2');
            caseLabel(c,s[k],x+42,y+44-lift,24,INK);
          }
        });
      },
    };
  });
}

// A post glider cannot land twice. Dots are delivery addresses, numbered
// brass rings force an order. The final square is the destination, not a stop.
function cometMapBoards() {
  return [
    ['S#.1', '....', '2...', '...N'],
    ['S....', '...1.', '##2..', '.....', '.3..N'],
    ['S...2', '..1..', '.....', '....3', '4...N'],
  ].map((grid,index) => {
    const w = grid.length, flat = grid.join(''), all = [...flat].filter(ch => ch !== '#').length;
    const choices = i => [i-w, i+w, i-1, i+1].filter(j => j>=0 && j<flat.length && flat[j]!=='#' && (Math.abs(i-j)===w || Math.floor(i/w)===Math.floor(j/w)));
    function allowed(path, k) {
      if (!choices(path.at(-1)).includes(k) || path.includes(k)) return false;
      if (flat[k] === 'N') return path.length === all-1;
      return flat[k] === '.' || +flat[k] === 1 + path.filter(i => +flat[i]).length;
    }
    function next(path) {
      if (path.length === all) return true;
      for (const k of choices(path.at(-1))) if (allowed(path,k) && next([...path,k]) !== null) return k;
      return null;
    }
    const point = i => [360 + (i % w - (w-1)/2)*94,208 + (Math.floor(i/w)-(w-1)/2)*63];
    return {
      name: ['First collection','Last post','The line they erased'][index], bg: ['#243958','#482741'],
      start: () => [0], won: a => a.length===all,
      note: a => a.length + ' of ' + all + ' addresses. Visit brass numbers in order. End at N.',
      tips: ['Visit every dot once. Leave the grey mountains alone.', 'A single unused dot with no way out must be your last stop.'],
      guide(a) {
        const k = next(a);
        if (k == null) return 'This route has a dead end. Undo a move and ask again.';
        return 'From the glider, go ' + ({ [w]:'down', [-w]:'up', 1:'right', '-1':'left' })[k-a.at(-1)] + '.';
      },
      result: ['The first line reaches a mill.', 'The mill path leads to an unmarked ridge.', 'Two routes to the lost post office!'][index],
      keys(code,a) {
        const d = { ArrowUp:-w, ArrowDown:w, ArrowLeft:-1, ArrowRight:1 }[code];
        if (d) return a.at(-1) + d;
      },
      pick(x,y) { const k = [...flat].findIndex((_,i) => { const [u,v] = point(i); return Math.hypot(x-u,y-v)<31; }); return k<0 ? null : k; },
      move(a,k) {
        if (k === a.at(-2)) { a.pop(); return; }
        if (!allowed(a,k)) return 'One new dot at a time. Follow the numbers, then finish at N.';
        a.push(k);
      },
      paint(c,a,t) {
        c.lineWidth=6; c.strokeStyle='#8f7b89';
        [...flat].forEach((ch,i) => { if (ch === '#') return; for (const j of choices(i)) if(j>i){c.beginPath();c.moveTo(...point(i));c.lineTo(...point(j));c.stroke();} });
        c.strokeStyle='#7ae6cd';c.lineWidth=9;c.beginPath();a.forEach((i,j)=>j?c.lineTo(...point(i)):c.moveTo(...point(i)));c.stroke();
        [...flat].forEach((ch,i)=>{
          const [x,y]=point(i);
          if(ch==='#') {caseLabel(c,'▲',x,y,38,'#887b94');return;}
          circ(c,x,y,i===a.at(-1)?26+Math.sin(t*4)*2:22);fs(c,a.includes(i)?'#7ae6cd':ch==='.'?'#d2c9cb':'#ffcd61',3);
          caseLabel(c,i===a.at(-1)?'➤':ch==='.'?'•':ch,x,y,22,INK);
        });
        caseLabel(c,'N = Nell’s Post Office',360,372,17);
      },
    };
  });
}
const COMET_POST_TASKS = [
  ['comet_dining', 1410, 'Post clock', 'comet_clock', cometClockBoards, 'Match all three clock hands to the note. Each plus turns the listed hands. Minus reverses them.',
    [['Chef Lumpkin', 'Why yes, I remember those bags. They were in my pantry. They smelled like biscuits.'], ['me', 'The collection is real. Where are the address tags?'], ['Chef Lumpkin', 'Ozzie put them in the red mail sorter. Sleeper car, left of the lounge.']]],
  ['comet_sleeper', 1090, 'Mail sorter', 'comet_sort', cometSortBoards, 'Stack the sacks on the bottom shelf in alphabetical order. Tap the source shelf, then the destination.',
    [['Ozzie', 'Buttonhook! I was born there. That’s my first bicycle in that sack.'], ['me', 'There’s a road map sewn into the lining.'], ['Ozzie', 'Gus has a red route tracer in the caboose. It’s past the baggage car, all the way left.']]],
  ['comet_caboose', 1120, 'Route tracer', 'comet_route', cometMapBoards, 'Tap a connected dot or use the arrows. Cover every dot once and pass the numbered stops in order.',
    [['Gus', 'Buttonhook calling. Two short, one long! Nell’s sending the cricket score.'], ['me', 'Then she can hear us. Tell her the post is coming.'], ['Gus', 'Tell Bellweather in the lounge how you want to get it there.']]],
];
COMET_POST_TASKS.forEach(([room,x,name,flag,boards,hint,ending], i) => {
  SCENES[room].actors.push({ name, x, y:460, w:92, h:145, hint:'Inspect the ' + name.toLowerCase(),
    cond: () => F(i ? COMET_POST_TASKS[i-1][3] : 'comet_post') && !F(flag),
    draw: (c,t) => caseProp2D(c,t,'mail'), model3d: K => caseProp(K,'mail'),
    talk: () => openPuzzle(caseBench(flag, name, hint, boards(), () => { setF(flag); say(ending); })),
  });
});
