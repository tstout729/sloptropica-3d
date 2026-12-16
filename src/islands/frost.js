// ============================================================
// FROSTGEAR PEAK — the weather engine, the yeti and the snow imp
// A mountain village, a shivering yeti, a sliding-ice cave, a
// cable-car ride, a steam-powered weather station and a rooftop
// showdown with a very lonely snow imp.
// ============================================================
ISLANDS.frost = {
  name: 'Frostgear Peak', tag: 'A snowy mountain with a weather machine on top.', order: 3,
  start: 'frost_camp', spawn: { x: 360, y: 460 }, map: { x: 750, y: 400 },
  stampColor: '#4a7bd8', secrets: 9, music: 'frost',
  intro: 'On top of Frostgear Peak lives Nimbus, a friendly weather engine that keeps the islands’ skies sensible. A snow imp called Flurry pried out its tuning crystal, and now Nimbus can’t stop sneezing blizzards. Climb the mountain, warm a yeti, ride the cable car and set the weather right.',
  goal: () => frostGoal(),
  quests: () => frostQuests(),
  rewardCoins: 150, rewardOutfit: 'frost_explorer',
  mapArt(c, t) { frostMapArt(c, t); },
  cardArt(c, t, w, h) { frostCardArt(c, t, w, h); },
  stamp(c, t) { frostStampArt(c, t); },
  comicIntro: () => frostComicIntro(),
  comicOutro: () => frostComicOutro(),
};
SONGS.frost = { bpm: 100, root: 349, wave: 'triangle', swing: 0.1,
  mel: [12, null, 7, 9, 12, null, 14, 12, 9, null, 7, null, 4, 7, null, null, 9, null, 12, 14, 16, null, 14, 12, 9, 12, 7, null, 9, null, null, null],
  bass: [0, null, 7, null, -3, null, 4, null, 5, null, 0, null, 7, null, 2, null],
  chords: [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [7, 11, 14]], drums: 'k...h.s.k.h.s..h', pad: 'sine' };
SONGS.frostboss = { bpm: 138, root: 294, wave: 'square', swing: 0.05,
  mel: [0, 3, 7, null, 10, null, 7, 3, 5, null, 8, null, 7, 5, 3, null, 0, 3, 7, null, 12, null, 10, 7, 8, null, 7, 5, 3, null, 2, null],
  bass: [0, 0, null, 0, -4, null, -4, null, -2, -2, null, -2, -5, null, -5, null],
  chords: [[0, 3, 7], [-4, 0, 3], [-2, 2, 5], [-5, -2, 2]], drums: 'k.hsk.hsk.hsk.ss', pad: 'triangle' };
SONGS.frostinside = { bpm: 92, root: 330, wave: 'sine', swing: 0.15,
  mel: [7, null, 9, 7, 4, null, 2, null, 4, null, 7, null, 9, null, null, null, 12, null, 11, 9, 7, null, 4, null, 2, 4, 7, null, 4, null, null, null],
  bass: [0, null, null, null, 5, null, null, null, 7, null, null, null, 0, null, 7, null],
  chords: [[0, 4, 7, 11], [5, 9, 12], [7, 11, 14], [0, 4, 7]], drums: 'k.....h.k..h..h.', pad: 'triangle' };
SONGS.frostclear = { bpm: 112, root: 392, wave: 'triangle', swing: 0.12,
  mel: [0, 4, 7, 12, null, 11, 12, null, 9, null, 7, 9, 7, null, 4, null, 5, 9, 12, 14, null, 12, 11, 9, 7, null, 9, 11, 12, null, null, null],
  bass: [0, null, 7, null, 5, null, 9, null, 2, null, 7, null, 7, null, 11, null],
  chords: [[0, 4, 7], [5, 9, 12], [2, 5, 9], [7, 11, 14]], drums: 'k..hs.hhk.khs..h', pad: 'sine' };
const frostMusic = () => (F('frost_clear') ? 'frostclear' : 'frost');

OUTFITS.frost_explorer = { name: 'Frostgear Explorer', price: 0, look: { hat: 'beanie', hatColor: '#62c6c9', shirt: '#4a7bd8', pattern: 'star', scarf: '#ffd25a', extra: 'vest', extraColor: '#e8524a', pants: '#3a3350', shoes: '#8a5a35', glasses: false } };

// ---------- people ----------
const FROST_LOOK = {
  prof: { skin: '#f2c9a0', hair: 'spiky', hairColor: '#f4f4fa', hat: 'goggles', hatColor: '#c9a24a', shirt: '#7a5ac8', pattern: 'plain', extra: 'labcoat', extraColor: '#fff', pants: '#3a3350', shoes: '#5a3a2a', scarf: '#ff6fae', mustache: '#f4f4fa', glasses: 'round', body: 'tall', eyes: 'wide' },
  hettie: { skin: '#c98d62', hair: 'bun', hairColor: '#9a9aab', hat: 'none', shirt: '#e8524a', pattern: 'dots', extra: 'apron', extraColor: '#fff3d6', pants: '#5a4a3a', body: 'round', lips: true, eyes: 'happy', glasses: 'round' },
  bodil: { skin: '#f8dcc0', hair: 'ponytail', hairColor: '#e8a23a', hat: 'beanie', hatColor: '#4fb06a', shirt: '#3a3350', pattern: 'plaid', extra: 'vest', extraColor: '#e8524a', pants: '#2f5f9a', shoes: '#7a4527', body: 'tall', freckles: true },
  tilly: { skin: '#7a4e32', hair: 'curly', hairColor: '#2a1a14', hat: 'beanie', hatColor: '#ff8fb8', shirt: '#ffd25a', pattern: 'star', scarf: '#62c6c9', pants: '#7a5ac8', body: 'small', eyes: 'wide' },
  ziggy: { skin: '#e7b48e', hair: 'mohawk', hairColor: '#62c6c9', hat: 'headphones', hatColor: '#ffd25a', shirt: '#ff8a5b', pattern: 'stripe', extra: 'overalls', extraColor: '#2f5f9a', pants: '#2f5f9a', body: 'kid', eyes: 'wide', freckles: true },
  wendell: { skin: '#a86e48', hair: 'bald', hairColor: '#e8e8f0', hat: 'beanie', hatColor: '#b0405a', shirt: '#4a7bd8', pattern: 'plaid', pants: '#5a4a3a', beard: '#e8e8f0', eyes: 'sleepy', body: 'round', glasses: 'round' },
  marnie: { skin: '#5a3a26', hair: 'ponytail', hairColor: '#2a1a14', hat: 'headphones', hatColor: '#ff8fb8', shirt: '#62c6c9', pattern: 'stripe', pants: '#3a3350', scarf: '#ff8fb8', body: 'tall', eyes: 'happy' },
};

// ---------- helpers ----------
const frostClear = () => F('frost_clear');
const frostMod = (a, m) => ((a % m) + m) % m;
function frostSecret(key, coins, x, y) {
  if (S.collected[key]) return;
  S.collected[key] = true; saveGame();
  if (coins) addCoins(coins, x, y);
  const n = Object.keys(S.collected).filter((k) => k.startsWith('secret_frost')).length;
  toast(`Secret found! ${n} of ${ISLANDS.frost.secrets} on this island`); sfx('secret'); if (x != null) sparkle(x, y, '#ffd25a', 16);
}
function frostText(c, text, x, y, size = 16, col = INK, align = 'center', font = 'Sniglet, Nunito, sans-serif', weight = 800) {
  c.font = `${weight} ${size}px ${font}`; c.fillStyle = col; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(text, x, y);
}
function frostPlaque(c, x, y, text, col = '#fff3d6', size = 16) {
  c.font = `800 ${size}px Sniglet, Nunito, sans-serif`; const tw = c.measureText(text).width + 26;
  rr(c, x - tw / 2, y - size, tw, size * 2, 8); fs(c, col, 3);
  frostText(c, text, x, y + 1, size);
}

// ---------- art infrastructure ----------
// offscreen tiles (screen-space parallax layers, sprites): drawn once, blitted every frame
const FROST_TILES = new Map();
function frostTile(key, tw, th, draw) {
  const res = Math.min(2, scaleK || 1);
  let e = FROST_TILES.get(key);
  if (!e || e.res !== res) {
    const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.ceil(tw * res)); cv.height = Math.max(1, Math.ceil(th * res));
    const cc = cv.getContext('2d'); cc.scale(res, res); cc.lineJoin = 'round'; cc.lineCap = 'round';
    try { draw(cc, tw, th); } catch (err) { console.error(err); }
    e = { cv, res }; FROST_TILES.set(key, e);
  }
  return e.cv;
}
// world-space cache keyed on the weather state
function frostCache(c, key, x, y, w, h, draw) { cachedArt(c, key + (frostClear() ? ':c' : ':b'), x, y, w, h, draw); }
function frostGlow(c, x, y, r, rgb, a) {
  const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(0.35, `rgba(${rgb},${a * 0.5})`); g.addColorStop(1, `rgba(${rgb},0)`);
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
}
function frostTwinkle(c, x, y, s, a = 1, col = '255,255,255') {
  c.fillStyle = `rgba(${col},${a})`; c.beginPath(); c.moveTo(x, y - s); c.quadraticCurveTo(x, y, x + s, y); c.quadraticCurveTo(x, y, x, y + s); c.quadraticCurveTo(x, y, x - s, y); c.quadraticCurveTo(x, y, x, y - s); c.fill();
}
const frostFlick = (k) => 0.82 + Math.sin(T * 9.3 + k) * 0.08 + Math.sin(T * 23.7 + k * 2) * 0.06;
function frostState() { return frostClear() ? 'c' : 'b'; }

// ---------- palettes ----------
const FROST_PAL = {
  b: { sky: ['#3e486b', '#66729a', '#a2abc6', '#d3d9e6'], sun: 'rgba(255,250,235,', far: { base: '#a5aec8', lit: '#bec6da', sh: '#8b95b3', snow: '#eaeff7', snowSh: '#c0c8dc', haze: '#c8cfdf' }, mid: { base: '#76829f', lit: '#909bb8', sh: '#5f6a89', snow: '#e4e9f2', snowSh: '#b3bdd2', haze: '#bcc4d7' }, hill: { snow: '#dce2ed', sh: '#b4bed2', pine: '#5a6d86', dk: '#4b5c74', lit: '#6c7f98', haze: '#c9d0df', psnow: '#e8edf5', psh: '#bdc6d8' }, near: { pine: '#3c5368', dk: '#2d3f52', lit: '#4f677c', snow: '#eef2f8', sh: '#b6c2d6', ground: '#e2e8f1' } },
  d: { sky: ['#272b55', '#4b4f86', '#8a8cba', '#cfc8dd'], sun: 'rgba(255,230,220,', far: { base: '#8a8db3', lit: '#a2a5c6', sh: '#71749b', snow: '#dedff0', snowSh: '#adafcb', haze: '#b6b5d1' }, mid: { base: '#61669a', lit: '#797eab', sh: '#4d5280', snow: '#d4d5e8', snowSh: '#9c9fc1', haze: '#a6a6c6' }, hill: { snow: '#c6c8de', sh: '#9c9fbf', pine: '#454a74', dk: '#393d63', lit: '#575c86', haze: '#b0b0cc', psnow: '#d2d3e6', psh: '#a3a5c2' }, near: { pine: '#323a60', dk: '#262c4d', lit: '#424b74', snow: '#e2e2f0', sh: '#a7a9c8', ground: '#d4d6e8' } },
  c: { sky: ['#1c63c4', '#3f93e6', '#92ccf6', '#e6f5ff'], sun: 'rgba(255,248,210,', far: { base: '#8bb0e0', lit: '#a8c8ef', sh: '#6f92c6', snow: '#ffffff', snowSh: '#cde0f6', haze: '#cfe6fa' }, mid: { base: '#5b85be', lit: '#79a2d5', sh: '#466ea6', snow: '#f8fcff', snowSh: '#bad2ef', haze: '#bfdcf5' }, hill: { snow: '#eef6ff', sh: '#bcd4ee', pine: '#2c6170', dk: '#22505e', lit: '#3d7a83', haze: '#d5eafb', psnow: '#ffffff', psh: '#c6dcf2' }, near: { pine: '#1d5755', dk: '#154446', lit: '#2c706a', snow: '#ffffff', sh: '#c0d6ef', ground: '#eef6ff' } },
};

// ---------- pines (used for tiles and in caches) ----------
function frostPineShape(c, x, gy, h, p, o = {}) {
  const tiers = o.tiers || 5, w0 = h * (o.wide || 0.34);
  if (o.trunk !== false) { c.fillStyle = o.trunkCol || '#4a3838'; c.fillRect(x - h * 0.028, gy - h * 0.16, h * 0.056, h * 0.17); }
  for (let i = 0; i < tiers; i++) {
    const k = i / tiers, w = w0 * (1 - k * 0.74), by = gy - h * 0.1 - k * h * 0.76, th = h * (0.3 - k * 0.04), ty = by - th;
    const sd = (o.seed || 0) + i * 7.3;
    c.beginPath(); c.moveTo(x, ty);
    c.quadraticCurveTo(x - w * 0.38, by - th * 0.42, x - w, by + 1);
    const n = 6;
    for (let j = 1; j <= n; j++) { const xx = x - w + (2 * w * j) / n; c.lineTo(xx - w / n, by - th * (0.1 + hash(sd + j) * 0.08)); c.lineTo(xx, by + 1 + (hash(sd + j * 3) - 0.5) * 4); }
    c.quadraticCurveTo(x + w * 0.38, by - th * 0.42, x, ty); c.closePath();
    c.fillStyle = p.pine; c.fill();
    if (o.outline) { c.lineWidth = o.outline; c.strokeStyle = o.ol || 'rgba(30,26,52,.55)'; c.stroke(); }
    c.save(); c.clip();
    c.fillStyle = p.dk; c.beginPath(); c.moveTo(x + w * 0.02, ty); c.lineTo(x + w * 1.1, by + 4); c.lineTo(x + w * 0.1, by + 4); c.closePath(); c.fill();
    c.fillStyle = p.lit; c.beginPath(); c.moveTo(x - 1, ty + 2); c.quadraticCurveTo(x - w * 0.36, by - th * 0.42, x - w * 0.9, by - 1); c.lineTo(x - w * 0.55, by - th * 0.22); c.quadraticCurveTo(x - w * 0.25, by - th * 0.45, x - 1, ty + th * 0.35); c.closePath(); c.fill();
    c.restore();
    if (o.snow !== false) {
      // snow load on each tier: lit left, shaded right
      for (const side of [-1, 1]) {
        c.beginPath(); c.moveTo(x, ty - 1.5);
        const pts = 5, sth = th * (o.snowK || 0.26);
        for (let j = 1; j <= pts; j++) { const s = j / pts * 0.9; c.lineTo(x + side * w * s, ty + th * Math.pow(s, 0.85) - 1); }
        for (let j = pts; j >= 0; j--) { const s = j / pts * 0.9; c.lineTo(x + side * w * s * 0.96, ty + th * Math.pow(s, 0.85) + sth * (1 - s * 0.35) * (0.55 + 0.45 * hash(sd + j * 5 + side))); }
        c.closePath(); c.fillStyle = side < 0 ? p.snow : p.sh; c.fill();
      }
    }
  }
}
const frostPinePal = () => (frostClear() ? { pine: '#24635d', dk: '#184a48', lit: '#357d72', snow: '#ffffff', sh: '#c4daf0' } : { pine: '#3a6262', dk: '#2a4a4f', lit: '#4a7672', snow: '#f4f7fc', sh: '#bcc8dc' });
function frostPineArt(c, x, gy, h, seed = 0) {
  c.fillStyle = 'rgba(70,90,140,.18)'; ell(c, x + h * 0.08, gy + 2, h * 0.36, 7); c.fill();
  frostPineShape(c, x, gy, h, frostPinePal(), { outline: 2.5, seed, trunkCol: '#5a3a2e', tiers: h > 140 ? 6 : 5 });
  // trunk outline + snow at the foot
  c.fillStyle = '#f4f8ff'; ell(c, x, gy - 2, h * 0.14, 5); c.fill();
}

// ---------- sky, mountains, weather ----------
function frostPeakArt(c, px, py, hw, by, p, seed, o = {}) {
  const L = [], R = [], S = [];
  const steps = 6, ht = by - py;
  for (let i = 0; i <= steps; i++) { const s = i / steps, j = i === 0 || i === steps ? 0 : (hash(seed + i * 3.1) - 0.5) * ht * 0.09; L.push([px - hw * s + j * 0.6, py + ht * Math.pow(s, 1.15) + j]); }
  for (let i = 0; i <= steps; i++) { const s = i / steps, j = i === 0 || i === steps ? 0 : (hash(seed + i * 5.7 + 2) - 0.5) * ht * 0.09; R.push([px + hw * s * (0.9 + hash(seed) * 0.25) + j * 0.6, py + ht * Math.pow(s, 1.05) + j]); }
  for (let i = 0; i <= steps; i++) { const s = i / steps; S.push([px + hw * 0.12 * s + Math.sin(s * 9 + seed) * hw * 0.05 * s, py + ht * s]); }
  const full = () => { c.beginPath(); c.moveTo(L[steps][0], by + 2); for (let i = steps; i >= 0; i--) c.lineTo(L[i][0], L[i][1]); for (let i = 1; i <= steps; i++) c.lineTo(R[i][0], R[i][1]); c.lineTo(R[steps][0], by + 2); c.closePath(); };
  full(); c.fillStyle = p.base; c.fill();
  if (o.outline) { c.lineWidth = o.outline; c.strokeStyle = o.ol; c.stroke(); }
  c.save(); full(); c.clip();
  // lit face (left of spine) and shadow face (right of spine)
  c.fillStyle = p.lit; c.beginPath(); c.moveTo(L[steps][0], by + 2); for (let i = steps; i >= 0; i--) c.lineTo(L[i][0], L[i][1]); for (let i = 1; i <= steps; i++) c.lineTo(S[i][0], S[i][1]); c.closePath(); c.fill();
  c.fillStyle = p.sh; c.beginPath(); for (let i = 0; i <= steps; i++) c.lineTo(S[i][0], S[i][1]); c.lineTo(R[steps][0] + 4, by + 4); for (let i = steps; i >= 0; i--) c.lineTo(R[i][0] + 2, R[i][1]); c.closePath(); c.fill();
  // rock strata
  c.strokeStyle = hexA(p.sh.length === 7 ? p.sh : '#8890aa', 0.55); c.lineWidth = 1.4;
  for (let i = 0; i < 7; i++) { const yy = py + ht * (0.35 + i * 0.09), xx = px - hw * 0.5 + hash(seed + i * 9) * hw * 0.6; c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + hw * 0.25, yy + ht * 0.03); c.lineTo(xx + hw * 0.4, yy + ht * 0.015); c.stroke(); }
  // snow cap with jagged lower edge + gullies running down
  const sl = py + ht * (o.snowline || 0.42);
  c.beginPath(); c.moveTo(px - hw * 1.3, py - 10); c.lineTo(px + hw * 1.3, py - 10);
  for (let i = 0; i <= 14; i++) { const s = 1 - i / 14, xx = px - hw * 1.3 + 2.6 * hw * s; c.lineTo(xx, sl + (i % 2 ? -1 : 1) * ht * (0.02 + hash(seed + i) * 0.04) - Math.abs(xx - px) / hw * ht * 0.1); }
  c.closePath(); c.fillStyle = p.snow; c.fill();
  c.fillStyle = p.snowSh; c.beginPath(); for (let i = 0; i <= steps; i++) c.lineTo(S[i][0] + 1, S[i][1]); c.lineTo(R[steps][0] + 4, by); c.lineTo(px + hw * 1.4, py - 10); c.closePath();
  c.save(); c.clip(); c.beginPath(); c.moveTo(px - hw * 1.3, py - 10); c.lineTo(px + hw * 1.3, py - 10); for (let i = 0; i <= 14; i++) { const s = 1 - i / 14, xx = px - hw * 1.3 + 2.6 * hw * s; c.lineTo(xx, sl + (i % 2 ? -1 : 1) * ht * (0.02 + hash(seed + i) * 0.04) - Math.abs(xx - px) / hw * ht * 0.1); } c.closePath(); c.fill();
  c.restore();
  // sunlit rim along the left ridge
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.6; c.beginPath(); for (let i = 0; i <= 3; i++) c.lineTo(L[i][0] + 1, L[i][1] + 1); c.stroke();
  c.restore();
}
// composite backdrop tiles: [mountains far+mid] and [forested hills + near pines]
function frostRangeDraw(cc, st, layer, tw, th, oy) {
  const P_ = FROST_PAL[st][layer], far = layer === 'far', n = far ? 7 : 6, pk = [];
  for (let i = 0; i < n; i++) pk.push([(i + 0.2 + hash(i * 7 + (far ? 3 : 11)) * 0.6) * tw / n, oy + th - (far ? 230 : 170) * (0.5 + 0.5 * hash(i * 13 + (far ? 5 : 9))), (tw / n) * (0.8 + hash(i + (far ? 4 : 8)) * 0.6), i]);
  pk.sort((a, b) => a[1] - b[1]);
  for (const dx of [-tw, 0, tw]) for (const [px, py, hw, i] of pk) frostPeakArt(cc, px + dx, py, hw, oy + th, P_, i * 17 + (far ? 1 : 50), { snowline: far ? 0.5 : 0.38, outline: far ? 0 : 1.5, ol: 'rgba(40,40,80,.25)' });
  cc.fillStyle = vgrad(cc, oy + th * 0.45, oy + th, [hexA(P_.haze, 0), hexA(P_.haze, 0.55), hexA(P_.haze, 0.95)]); cc.fillRect(0, oy + th * 0.45, tw, th * 0.55 + 1);
}
const FROST_TW = 1600;
function frostMountTile(st, station) {
  return frostTile('mount-' + st + (station ? 's' : ''), FROST_TW, 350, (cc, tw) => {
    frostRangeDraw(cc, st, 'far', tw, 300, 0);
    if (station) { const p = FROST_PAL[st].far; frostPeakArt(cc, 640, 10, 260, 310, { ...p, base: shade(p.base, -0.06), lit: shade(p.lit, -0.04) }, 77, { snowline: 0.55 }); cc.fillStyle = vgrad(cc, 170, 310, [hexA(p.haze, 0), hexA(p.haze, 0.95)]); cc.fillRect(380, 170, 520, 140); }
    frostRangeDraw(cc, st, 'mid', tw, 260, 90);
    // low cloud banks caught between the ranges
    for (let i = 0; i < 9; i++) { const x = hash(i * 3.7) * tw, y = 250 + hash(i * 2.1) * 70; cc.fillStyle = st === 'c' ? 'rgba(255,255,255,.35)' : 'rgba(230,234,246,.45)'; for (const dx of [-tw, 0, tw]) { ell(cc, x + dx, y, 200, 16); cc.fill(); ell(cc, x + dx + 90, y + 10, 130, 11); cc.fill(); } }
  });
}
function frostForestTile(st) {
  const H_ = FROST_PAL[st].hill, N_ = FROST_PAL[st].near;
  return frostTile('forest-' + st, FROST_TW, 270, (cc, tw) => {
    const yAt = (x) => 92 + Math.sin(x / tw * TAU * 2 + 1) * 26 + Math.sin(x / tw * TAU * 5 + 2) * 12 + Math.sin(x / tw * TAU * 9) * 5;
    cc.beginPath(); cc.moveTo(0, 270); for (let x = 0; x <= tw; x += 10) cc.lineTo(x, yAt(x)); cc.lineTo(tw, 270); cc.closePath(); cc.fillStyle = H_.snow; cc.fill();
    cc.save(); cc.clip(); cc.fillStyle = H_.sh; for (let x = 0; x <= tw; x += 150) { cc.beginPath(); cc.ellipse(x + 60, yAt(x + 60) + 40, 90, 26, -0.15, 0, TAU); cc.fill(); } cc.restore();
    const trees = [];
    for (let i = 0; i < 96; i++) { const x = hash(i * 3.3 + 1) * tw, k = hash(i * 5.1); trees.push([x, yAt(x) + 8 + k * 60, 34 + hash(i * 1.7) * 46]); }
    trees.sort((a, b) => a[1] - b[1]);
    for (const dx of [-tw, 0, tw]) for (const [x, y, h] of trees) frostPineShape(cc, x + dx, y, h, { pine: H_.pine, dk: H_.dk, lit: H_.lit, snow: H_.psnow, sh: H_.psh }, { trunk: false, tiers: 4, seed: x });
    cc.fillStyle = vgrad(cc, 110, 230, [hexA(H_.haze, 0), hexA(H_.haze, 0.6), hexA(H_.haze, 0.92)]); cc.fillRect(0, 110, tw, 160);
    // near pine band
    const nyAt = (x) => 185 + Math.sin(x / tw * TAU * 3) * 10 + Math.sin(x / tw * TAU * 7 + 1) * 5;
    const nt = [];
    for (let i = 0; i < 56; i++) { const x = (i + hash(i * 2.9) * 0.8) * tw / 56; nt.push([x, nyAt(x) + 6 + hash(i * 4.4) * 18, 70 + hash(i * 6.1) * 70]); }
    nt.sort((a, b) => a[1] - b[1]);
    for (const dx of [-tw, 0, tw]) for (const [x, y, h] of nt) frostPineShape(cc, x + dx, y, h, N_, { outline: 1.4, ol: 'rgba(25,25,50,.45)', tiers: 5, seed: x, trunkCol: shade(N_.dk, -0.2) });
    cc.beginPath(); cc.moveTo(0, 271); for (let x = 0; x <= tw; x += 10) cc.lineTo(x, nyAt(x) + 14); cc.lineTo(tw, 271); cc.closePath(); cc.fillStyle = N_.ground; cc.fill();
    cc.fillStyle = hexA(N_.sh, 0.6); for (let x = 0; x < tw; x += 90) { cc.beginPath(); cc.ellipse(x + 40, nyAt(x + 40) + 26, 60, 8, 0, 0, TAU); cc.fill(); }
    // mist hanging in the trees
    for (let i = 0; i < 8; i++) { const x = hash(i * 9.1) * tw, y = 120 + hash(i * 4.2) * 50; cc.fillStyle = st === 'c' ? 'rgba(255,255,255,.22)' : 'rgba(232,236,248,.4)'; for (const dx of [-tw, 0, tw]) { ell(cc, x + dx, y, 230, 18); cc.fill(); } }
  });
}
function frostCloudSprite(st, i) {
  const dark = st !== 'c', tw = 340, th = 150;
  return frostTile('cloud-' + st + i, tw, th, (cc) => {
    const base = st === 'c' ? '#ffffff' : st === 'd' ? '#4d5184' : '#7a84a6', sh = st === 'c' ? '#d6e6f7' : st === 'd' ? '#3a3d6b' : '#626c8e', hi = st === 'c' ? '#ffffff' : st === 'd' ? '#8a8cc0' : '#a8b1cb';
    const blobs = []; for (let k = 0; k < 9; k++) blobs.push([60 + k * 26 + hash(i * 9 + k) * 20, 92 - Math.sin(k / 8 * Math.PI) * (34 + hash(i + k) * 22), 26 + Math.sin(k / 8 * Math.PI) * 22 + hash(i * 3 + k) * 10]);
    cc.fillStyle = sh; for (const [x, y, r] of blobs) { circ(cc, x, y + 8, r); cc.fill(); } rr(cc, 40, 92, 260, 34, 17); cc.fill();
    cc.fillStyle = base; for (const [x, y, r] of blobs) { circ(cc, x - 2, y, r * 0.92); cc.fill(); }
    cc.fillStyle = hi; for (const [x, y, r] of blobs) { circ(cc, x - r * 0.25, y - r * 0.3, r * 0.55); cc.fill(); }
    if (!dark) { cc.fillStyle = 'rgba(190,215,245,.55)'; rr(cc, 50, 104, 240, 16, 8); cc.fill(); }
  });
}
function frostAuroraTile() {
  return frostTile('aurora', 1600, 200, (cc) => {
    const g = cc.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, 'rgba(190,120,255,0)'); g.addColorStop(0.35, 'rgba(150,140,255,.35)'); g.addColorStop(0.75, 'rgba(110,255,200,.8)'); g.addColorStop(0.9, 'rgba(200,255,230,1)'); g.addColorStop(1, 'rgba(110,255,200,0)');
    const strip = document.createElement('canvas'); strip.width = 4; strip.height = 128; const sc = strip.getContext('2d'); sc.fillStyle = g; sc.fillRect(0, 0, 4, 128);
    for (let k = 0; k < 3; k++) { cc.globalAlpha = 0.34 + k * 0.08; for (let x = 0; x <= 1600; x += 5) { const y = 40 + k * 34 + Math.sin(x / 1600 * TAU * 2 + k * 2) * 30 + Math.sin(x / 1600 * TAU * 7 + k) * 10, len = 70 + 50 * (0.5 + 0.5 * Math.sin(x / 1600 * TAU * 11 + k * 3)); for (const dx of [-1600, 0]) cc.drawImage(strip, x + dx + (x > 1595 ? 0 : 0), y - len * 0.8, 6, len); } }
    cc.globalAlpha = 1;
  });
}
function frostAurora(c, lift, strength) {
  const t_ = frostAuroraTile();
  c.save(); c.globalCompositeOperation = 'lighter';
  c.globalAlpha = 0.45 * strength * (0.8 + 0.2 * Math.sin(T * 0.7)); let x = -frostMod(cam.x * 0.03 + T * 6, 1600); for (; x < W; x += 1600) c.drawImage(t_, x, -lift * 0.08 - 10, 1600, 200);
  c.globalAlpha = 0.3 * strength * (0.8 + 0.2 * Math.sin(T * 0.53 + 2)); x = -frostMod(cam.x * 0.05 - T * 9 + 700, 1600); for (; x < W; x += 1600) c.drawImage(t_, x, -lift * 0.08 + 6, 1600, 180);
  c.restore();
}
function frostStationPeak(c, x, top, clear) {
  // the weather station perched on the far peak (the peak is part of the mountain tile)
  c.save(); c.translate(x, top + 2);
  rr(c, -16, -18, 32, 18, 3); c.fillStyle = '#7d7090'; c.fill();
  c.beginPath(); c.arc(0, -18, 12, Math.PI, 0); c.fillStyle = '#d2a94c'; c.fill();
  c.fillStyle = '#ffd77a'; c.fillRect(-10, -12, 5, 5); c.fillRect(5, -12, 5, 5);
  c.fillStyle = '#6a5a7a'; c.fillRect(8, -36, 4, 12);
  if (!clear) {
    for (let i = 0; i < 7; i++) { const k = frostMod(T * 0.5 + i / 7, 1); c.fillStyle = `rgba(255,255,255,${0.7 * (1 - k)})`; circ(c, 10 + k * 120 + Math.sin(i) * 10, -40 - k * 30 + Math.sin(T * 3 + i) * 6, 6 + k * 22); c.fill(); }
  } else {
    c.fillStyle = 'rgba(255,240,170,.9)'; star(c, 0, -46, 7 + Math.sin(T * 3), 3); c.fill();
    for (let i = 0; i < 3; i++) { const k = frostMod(T * 0.25 + i / 3, 1); c.fillStyle = `rgba(255,255,255,${0.8 * (1 - k)})`; circ(c, 10 + k * 30, -44 - k * 40, 4 + k * 8); c.fill(); }
  }
  c.restore();
}
function frostSunSprite(st) {
  const clear = st === 'c', S_ = clear ? 560 : 300;
  return frostTile('sun-' + st, S_, S_, (cc) => {
    const m = S_ / 2;
    frostGlow(cc, m, m, m, clear ? '255,246,205' : st === 'd' ? '255,225,220' : '255,250,235', clear ? 0.75 : 0.32);
    if (clear) { cc.translate(m, m); for (let i = 0; i < 14; i++) { cc.rotate(TAU / 14); const g = cc.createLinearGradient(0, 0, m, 0); g.addColorStop(0, `rgba(255,246,210,${0.12 + (i % 2) * 0.06})`); g.addColorStop(1, 'rgba(255,246,210,0)'); cc.fillStyle = g; cc.beginPath(); cc.moveTo(0, 0); cc.lineTo(m, -16 - (i % 3) * 7); cc.lineTo(m, 16 + (i % 3) * 7); cc.closePath(); cc.fill(); } cc.translate(-m, -m); }
    cc.fillStyle = clear ? '#fffbe6' : 'rgba(255,252,240,.5)'; circ(cc, m, m, clear ? 42 : 34); cc.fill();
    if (clear) { cc.fillStyle = 'rgba(255,255,255,.9)'; circ(cc, m - 8, m - 8, 26); cc.fill(); }
  });
}
function frostSky(c, sc, o = {}) {
  const clear = frostClear(), st = clear ? 'c' : (o.dusk ? 'd' : 'b'), PL = FROST_PAL[st];
  const hh = sc.h || H;
  const lift = (cam.y - (hh - H)) * 0.22;
  c.fillStyle = vgrad(c, 0, H, PL.sky); c.fillRect(0, 0, W, H);
  // stars behind the storm at dusk
  if (st === 'd') { c.fillStyle = '#fff'; for (let i = 0; i < 50; i++) { c.globalAlpha = 0.25 + 0.4 * (0.5 + 0.5 * Math.sin(T * 2 + i * 3)); c.fillRect(frostMod(hash(i) * 1200 - cam.x * 0.01, 1000) - 20, hash(i + 4) * 260 - lift * 0.1, 1.5 + hash(i + 2) * 1.5, 1.5 + hash(i + 2) * 1.5); } c.globalAlpha = 1; }
  // sun
  const sx = W * 0.76 - cam.x * 0.02, sy = 96 - lift * 0.3, sun = frostSunSprite(st), ss = clear ? 560 : 300;
  c.drawImage(sun, sx - ss / 2, sy - ss / 2, ss, ss);
  if (o.aurora) frostAurora(c, lift, clear ? 0.3 : st === 'd' ? 1.2 : 0.8);
  // high clouds
  const ncl = 4;
  for (let i = 0; i < ncl; i++) {
    const s = clear ? 0.55 + (i % 3) * 0.22 : 0.9 + (i % 3) * 0.35, sp = clear ? 6 : 24;
    const x = frostMod(i * 400 - cam.x * (0.04 + (i % 3) * 0.015) + T * sp * (0.6 + (i % 2) * 0.5), 1800) - 400;
    c.drawImage(frostCloudSprite(st, i % 3), x, (clear ? 40 : 0) + (i % 3) * (clear ? 52 : 34) - lift * 0.2 - 30 * s, 340 * s, 150 * s);
  }
  // distant station peak, then the mountain ranges and the forest
  const mo = cam.x * 0.06, my = 60 - lift * 0.7;
  frostBlitLayer(c, frostMountTile(st, o.station), mo, my, 350);
  if (o.station) frostStationPeak(c, 640 - frostMod(mo, FROST_TW), my + 10, clear);
  frostBlitLayer(c, frostForestTile(st), cam.x * 0.22, 285 - lift * 0.95, 270);
}
function frostBlitLayer(c, cv, off, y, th) {
  let x = -frostMod(off, FROST_TW); for (; x < W; x += FROST_TW) c.drawImage(cv, x, y, FROST_TW, th);
}
let FROST_FLAKE = null;
function frostSnow(c, o = {}) {
  const clear = frostClear();
  if (!FROST_FLAKE) { FROST_FLAKE = document.createElement('canvas'); FROST_FLAKE.width = FROST_FLAKE.height = 32; const a = FROST_FLAKE.getContext('2d'); const g = a.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.45, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)'); a.fillStyle = g; a.fillRect(0, 0, 32, 32); }
  const n = clear ? (o.light || 30) : Math.round((o.n || 150) * 0.8);
  const wind = clear ? 12 : (o.wind ?? 170);
  // blizzard: rolling fog sheets
  if (!clear) {
    for (let i = 0; i < 3; i++) {
      const x = frostMod(i * 520 + T * wind * (0.8 + (i % 3) * 0.3) - cam.x * 0.5, 1700) - 400, y = 120 + (i * 97) % 380 + Math.sin(T * 0.4 + i) * 30 - cam.y * 0.1 % 200;
      c.globalAlpha = 0.13 + (i % 2) * 0.05; c.drawImage(FROST_FLAKE, x, y, 520, 120);
    }
    c.globalAlpha = 1;
  }
  for (let i = 0; i < n; i++) {
    const depth = hash(i + 11), sp = 40 + depth * 110, r = 1 + depth * depth * 4.5;
    const x = frostMod(hash(i + 7) * 1400 + T * wind * (0.5 + depth) + Math.sin(T * 1.3 + i) * 18 - cam.x * (0.3 + depth * 0.7), 1100) - 70;
    const y = frostMod(hash(i + 3) * 800 + T * sp * (clear ? 0.45 : 1.5) - cam.y * (0.3 + depth * 0.5), 620) - 40;
    if (clear && i % 4 === 0) { const tw = 0.5 + 0.5 * Math.sin(T * 5 + i * 1.7); frostTwinkle(c, x, y, 2 + r * 1.2 * tw, 0.5 + tw * 0.5); continue; }
    if (r > 3.2) { c.globalAlpha = clear ? 0.55 : 0.75; c.drawImage(FROST_FLAKE, x - r * 2, y - r * 2, r * 4, r * 4); c.globalAlpha = 1; }
    else { c.fillStyle = `rgba(255,255,255,${0.5 + depth * 0.45})`; circ(c, x, y, r); c.fill(); }
  }
  if (!clear && wind > 60) {
    c.lineCap = 'round';
    for (let i = 0; i < 14; i++) {
      const x = frostMod(hash(i + 40) * 1300 + T * (420 + hash(i) * 300) - cam.x * 0.6, 1300) - 160, y = frostMod(hash(i + 50) * 600 + T * 60 - cam.y * 0.6, 600);
      c.strokeStyle = `rgba(255,255,255,${0.14 + hash(i + 3) * 0.2})`; c.lineWidth = 1 + hash(i + 9) * 2;
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 50, y + 4 + Math.sin(T * 3 + i) * 8, x + 100 + hash(i) * 60, y + 16); c.stroke();
    }
  }
  if (clear) {
    // diamond dust glinting in the sun
    for (let i = 0; i < 14; i++) { const k = frostMod(T * 0.35 + hash(i + 70), 1), x = frostMod(hash(i + 60) * 1200 - cam.x * 0.5 + T * 8, 1000) - 20, y = frostMod(hash(i + 80) * 500 - cam.y * 0.4, 540); const a = Math.sin(k * Math.PI); frostTwinkle(c, x, y, 3 + a * 5, a * 0.9, '255,250,220'); }
  }
}
function frostForeSprites(st) {
  return frostTile('fore-' + st, 900, 140, (cc) => {
    const P_ = FROST_PAL[st].near;
    // big soft drift with a couple of boulders and a pine bough
    cc.beginPath(); cc.moveTo(570, 141); cc.quadraticCurveTo(580, 84, 640, 80); cc.quadraticCurveTo(700, 78, 712, 141); cc.closePath(); cc.fillStyle = st === 'c' ? '#7f93b8' : '#77809c'; cc.fill(); cc.lineWidth = 3; cc.strokeStyle = 'rgba(20,16,40,.6)'; cc.stroke(); cc.fillStyle = 'rgba(40,40,80,.3)'; ell(cc, 672, 120, 34, 22); cc.fill(); cc.fillStyle = P_.snow; ell(cc, 632, 84, 46, 10); cc.fill();
    frostPineShape(cc, 720, 160, 200, { pine: shade(P_.pine, -0.35), dk: shade(P_.dk, -0.35), lit: shade(P_.lit, -0.3), snow: P_.snow, sh: P_.sh }, { outline: 3, ol: 'rgba(20,16,40,.8)', tiers: 4, seed: 3, trunk: false });
    for (const [x, w, h] of [[90, 140, 52], [250, 90, 38], [460, 160, 46]]) {
      cc.beginPath(); cc.moveTo(x - w, 141); cc.quadraticCurveTo(x - w * 0.6, 141 - h, x, 141 - h); cc.quadraticCurveTo(x + w * 0.7, 141 - h * 1.05, x + w, 141); cc.closePath();
      cc.fillStyle = P_.snow; cc.fill(); cc.lineWidth = 3; cc.strokeStyle = 'rgba(40,40,80,.45)'; cc.stroke();
      cc.save(); cc.clip(); cc.fillStyle = P_.sh; ell(cc, x + w * 0.35, 141, w * 0.7, h * 0.55); cc.fill(); cc.fillStyle = 'rgba(255,255,255,.9)'; ell(cc, x - w * 0.35, 141 - h * 0.75, w * 0.3, 5); cc.fill(); cc.restore();
    }
    rr(cc, 330, 70, 14, 80, 4); cc.fillStyle = '#5a3a2e'; cc.fill(); cc.lineWidth = 2.5; cc.strokeStyle = 'rgba(20,16,40,.8)'; cc.stroke();
    cc.fillStyle = P_.snow; ell(cc, 337, 70, 12, 6); cc.fill();
  });
}
function frostForeDrifts(c, par = 1.25, gy = 540) {
  // screen-space drifts, a fence post and a dark pine bough sliding past in front
  const st = frostState(), spr = frostForeSprites(st);
  const off = cam.x * par, x0 = -frostMod(off, 1800);
  for (let x = x0; x < W; x += 1800) c.drawImage(spr, x, gy - 132, 900, 140);
  if (frostClear()) for (let i = 0; i < 8; i++) { const x = frostMod(i * 230 - off, 1800) - 100, a = 0.5 + 0.5 * Math.sin(T * 4 + i * 2); frostTwinkle(c, x, gy - 18 - (i % 3) * 8, 2 + a * 3, a); }
}
// lumpy snow layer along a roof / ledge
function frostSnowCap(c, x1, x2, y, th = 14, seed = 0) {
  c.beginPath(); c.moveTo(x1 - 6, y + th * 0.4);
  const n = Math.max(2, Math.round((x2 - x1) / 30));
  for (let i = 0; i < n; i++) { const a = lerp(x1 - 6, x2 + 6, i / n), b = lerp(x1 - 6, x2 + 6, (i + 1) / n); c.quadraticCurveTo((a + b) / 2, y - th * (0.6 + hash(i + seed) * 0.5), b, y - th * 0.15); }
  c.lineTo(x2 + 6, y + th * 0.4);
  for (let i = n; i > 0; i--) { const a = lerp(x1 - 6, x2 + 6, i / n), b = lerp(x1 - 6, x2 + 6, (i - 1) / n); c.quadraticCurveTo((a + b) / 2, y + th * (0.5 + hash(i * 3 + seed) * 0.6), b, y + th * 0.4); }
  c.closePath(); fs(c, '#fbfdff', 2.5);
  c.fillStyle = 'rgba(150,180,225,.4)'; c.fillRect(x1, y + th * 0.25, x2 - x1, Math.max(2, th * 0.22));
  c.fillStyle = 'rgba(255,255,255,.95)'; for (let i = 0; i < n; i++) { const a = lerp(x1, x2, (i + 0.3) / n); ell(c, a, y - th * 0.35, Math.min(12, (x2 - x1) / n * 0.3), th * 0.12); c.fill(); }
}
function frostIcicles(c, x1, x2, y, seed = 0, len = 18) {
  for (let x = x1 + 6; x < x2 - 4; x += 11 + hash(x * 0.7 + seed) * 6) {
    const l = len * (0.35 + hash(x * 0.37 + seed) * 1.0), w = 3 + hash(x + seed) * 2.5;
    c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x - w * 0.4, y + l * 0.6, x, y + l); c.quadraticCurveTo(x + w * 0.3, y + l * 0.5, x + w, y); c.closePath(); fs(c, '#dff4ff', 1.5);
    c.fillStyle = 'rgba(255,255,255,.95)'; c.fillRect(x - w * 0.45, y + 2, 1.5, l * 0.45);
    c.fillStyle = 'rgba(120,180,230,.45)'; c.fillRect(x + w * 0.2, y + 3, 1.2, l * 0.3);
  }
}
function frostDrip(c, x, y) { // a single icicle with a glint
  c.beginPath(); c.moveTo(x - 7, y); c.lineTo(x, y + 30); c.lineTo(x + 7, y); c.closePath(); fs(c, '#dff6ff', 2);
  c.fillStyle = 'rgba(255,255,255,.9)'; c.fillRect(x - 3, y + 3, 2, 10);
}
function frostPine(c, x, gy, h, sway = 0) { frostPineArt(c, x, gy, h, x); }
function frostLantern(c, x, y, lit = true, k = 0) {
  c.beginPath(); c.moveTo(x, y - 20); c.lineTo(x, y - 8); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
  if (lit) frostGlow(c, x, y + 4, 60, '255,200,110', 0.5 * frostFlick(x + k));
  rr(c, x - 9, y - 8, 18, 26, 4); fs(c, lit ? '#ffe08a' : '#cfd8e6', 2);
  if (lit) { c.fillStyle = `rgba(255,150,60,${0.6 + Math.sin(T * 11 + x) * 0.2})`; ell(c, x, y + 8, 3.5, 6); c.fill(); c.fillStyle = '#fff6d0'; ell(c, x, y + 9, 1.8, 3); c.fill(); }
  c.strokeStyle = 'rgba(34,28,53,.7)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x - 4, y - 8); c.lineTo(x - 4, y + 18); c.moveTo(x + 4, y - 8); c.lineTo(x + 4, y + 18); c.stroke();
  c.beginPath(); c.moveTo(x - 11, y - 8); c.lineTo(x, y - 17); c.lineTo(x + 11, y - 8); c.closePath(); fs(c, '#3a3350', 2);
  rr(c, x - 10, y + 16, 20, 5, 2); fs(c, '#3a3350', 1.5);
  c.fillStyle = '#f4f8ff'; ell(c, x, y - 14, 7, 3); c.fill();
}
function frostSmoke(c, x, y, n = 6, col = '200,205,220') {
  const clear = frostClear();
  for (let i = 0; i < n; i++) { const k = frostMod(T * 0.35 + i / n, 1); const a = 0.5 * (1 - k) * Math.min(1, k * 6); c.fillStyle = `rgba(${col},${a})`; circ(c, x + Math.sin(T * 0.9 + i * 2) * 6 * k + k * k * (clear ? 30 : 110), y - k * (clear ? 140 : 90), 7 + k * 22); c.fill(); c.fillStyle = `rgba(255,255,255,${a * 0.6})`; circ(c, x - 3 + k * k * (clear ? 30 : 110), y - 4 - k * (clear ? 140 : 90), 4 + k * 12); c.fill(); }
}
function frostSteamPuff(c, x, y, k, s = 1) { c.fillStyle = `rgba(255,255,255,${0.7 * (1 - k)})`; circ(c, x + Math.sin(k * 9 + x) * 8 * s, y - k * 70 * s, (6 + k * 20) * s); c.fill(); c.fillStyle = `rgba(230,240,255,${0.35 * (1 - k)})`; circ(c, x + 4 * s + Math.sin(k * 9 + x) * 8 * s, y - k * 70 * s + 4 * s, (4 + k * 14) * s); c.fill(); }
function frostRivets(c, x1, x2, y, step = 22) { for (let x = x1; x <= x2; x += step) { c.fillStyle = 'rgba(34,28,53,.55)'; circ(c, x + 0.6, y + 0.8, 2.4); c.fill(); c.fillStyle = 'rgba(255,255,255,.45)'; circ(c, x - 0.6, y - 0.6, 1.1); c.fill(); } }
function frostGauge(c, x, y, r, v, col = '#fff6e0') {
  circ(c, x, y, r + 2); c.fillStyle = 'rgba(20,15,40,.3)'; c.fill();
  circ(c, x, y, r); fs(c, '#c9a24a', 2.5); circ(c, x, y, r * 0.8); fs(c, col, 1.5);
  c.strokeStyle = 'rgba(34,28,53,.6)'; c.lineWidth = 1; for (let i = 0; i <= 8; i++) { const a = Math.PI * 0.8 + i / 8 * Math.PI * 1.4; c.beginPath(); c.moveTo(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62); c.lineTo(x + Math.cos(a) * r * 0.74, y + Math.sin(a) * r * 0.74); c.stroke(); }
  c.strokeStyle = '#e8524a'; c.lineWidth = 2.5; c.beginPath(); c.arc(x, y, r * 0.62, Math.PI * 1.85, Math.PI * 2.2); c.stroke();
  const a = Math.PI * 0.8 + v * Math.PI * 1.4; c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * r * 0.66, y + Math.sin(a) * r * 0.66); c.stroke();
  circ(c, x, y, 2.6); c.fillStyle = '#c9a24a'; c.fill();
  c.fillStyle = 'rgba(255,255,255,.4)'; ell(c, x - r * 0.3, y - r * 0.4, r * 0.35, r * 0.15, -0.5); c.fill();
}
function frostPipeH(c, x1, x2, y, th = 16, col = '#c98a3a') {
  rr(c, x1, y - th / 2, x2 - x1, th, th / 2); fs(c, col, 2.5);
  c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(x1 + 6, y - th / 2 + 3, x2 - x1 - 12, Math.max(2, th * 0.16));
  c.fillStyle = 'rgba(40,20,40,.2)'; c.fillRect(x1 + 4, y + th * 0.18, x2 - x1 - 8, th * 0.22);
  for (let x = x1 + 40; x < x2 - 20; x += 120) { rr(c, x, y - th / 2 - 3, 10, th + 6, 3); fs(c, shade(col, -0.25), 2); c.fillStyle = 'rgba(34,28,53,.6)'; circ(c, x + 5, y - th / 2, 1.4); c.fill(); circ(c, x + 5, y + th / 2, 1.4); c.fill(); }
}
function frostPipeV(c, x, y1, y2, th = 16, col = '#c98a3a') {
  rr(c, x - th / 2, y1, th, y2 - y1, th / 2); fs(c, col, 2.5);
  c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(x - th / 2 + 3, y1 + 6, Math.max(2, th * 0.16), y2 - y1 - 12);
  c.fillStyle = 'rgba(40,20,40,.2)'; c.fillRect(x + th * 0.18, y1 + 4, th * 0.22, y2 - y1 - 8);
  for (let y = y1 + 40; y < y2 - 20; y += 120) { rr(c, x - th / 2 - 3, y, th + 6, 10, 3); fs(c, shade(col, -0.25), 2); }
}
// ---------- materials ----------
function frostLogWall(c, x1, x2, y1, y2, col = '#a8683e') {
  c.fillStyle = '#d8c7a6'; c.fillRect(x1, y1, x2 - x1, y2 - y1); // chinking
  for (let y = y1; y < y2; y += 26) {
    const row = Math.floor(y / 26), lc = shade(col, (hash(row * 3.7) - 0.5) * 0.14);
    rr(c, x1 - 4, y + 1.5, x2 - x1 + 8, 23, 11); fs(c, lc, 2);
    c.save(); rr(c, x1 - 4, y + 1.5, x2 - x1 + 8, 23, 11); c.clip();
    c.fillStyle = 'rgba(255,240,210,.18)'; c.fillRect(x1, y + 4, x2 - x1, 4);
    c.fillStyle = 'rgba(60,25,20,.22)'; c.fillRect(x1, y + 18, x2 - x1, 6);
    c.strokeStyle = shade(lc, -0.22); c.lineWidth = 1.1;
    for (let k = 0; k < 3; k++) { const gy = y + 7 + k * 5; c.beginPath(); let started = false; for (let x = x1; x <= x2; x += 40) { const yy = gy + Math.sin(x * 0.02 + row + k) * 1.5; if (!started) { c.moveTo(x, yy); started = true; } else c.lineTo(x, yy); } c.globalAlpha = 0.45; c.stroke(); c.globalAlpha = 1; }
    for (let x = x1 + 30 + hash(row) * 120; x < x2 - 20; x += 120 + hash(x + row) * 140) { c.fillStyle = shade(lc, -0.3); ell(c, x, y + 13, 5, 3.5); c.fill(); c.strokeStyle = shade(lc, -0.15); c.lineWidth = 1; ell(c, x, y + 13, 8, 5.5); c.stroke(); }
    for (let x = x1 + 80 + hash(row + 5) * 200; x < x2 - 30; x += 220 + hash(x) * 200) { c.strokeStyle = 'rgba(50,20,20,.4)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y + 10); c.lineTo(x + 18, y + 11); c.lineTo(x + 30, y + 9); c.stroke(); }
    c.restore();
  }
}
function frostLogEnds(c, x, y1, y2, col = '#d9a56a') {
  for (let yy = y1 + 13; yy < y2 - 4; yy += 26) { circ(c, x, yy, 12); fs(c, col, 2); c.strokeStyle = shade(col, -0.28); c.lineWidth = 1.2; for (const r of [3, 6, 9]) { c.beginPath(); c.arc(x + 0.5, yy + 0.5, r, 0, TAU); c.stroke(); } c.beginPath(); c.moveTo(x, yy); c.lineTo(x + 7, yy - 6); c.stroke(); }
}
function frostPlankWall(c, x1, x2, y1, y2, col = '#e0bf86', pw = 28) {
  c.fillStyle = col; c.fillRect(x1, y1, x2 - x1, y2 - y1);
  for (let x = x1, i = 0; x < x2; x += pw, i++) {
    c.fillStyle = shade(col, (hash(i * 3.3) - 0.5) * 0.12); c.fillRect(x, y1, pw, y2 - y1);
    c.strokeStyle = 'rgba(110,60,30,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y1); c.lineTo(x, y2); c.stroke();
    c.strokeStyle = 'rgba(140,80,40,.18)'; c.lineWidth = 1; for (let k = 0; k < 2; k++) { const gx = x + 8 + k * 9 + hash(i + k) * 3; c.beginPath(); c.moveTo(gx, y1); for (let y = y1; y < y2; y += 60) c.lineTo(gx + Math.sin(y * 0.03 + i + k) * 2, y); c.stroke(); }
    if (hash(i * 5.1) > 0.55) { const ky = y1 + hash(i * 7.7) * (y2 - y1); c.fillStyle = 'rgba(110,60,30,.35)'; ell(c, x + pw / 2, ky, 3, 5); c.fill(); }
    c.fillStyle = 'rgba(60,40,40,.5)'; for (let y = y1 + 30; y < y2; y += 150) { circ(c, x + 5, y, 1.5); c.fill(); }
  }
}
function frostStones(c, x, y, w, h, col = '#9a8f9e', bh = 18) {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.fillStyle = shade(col, -0.35); c.fillRect(x, y, w, h);
  for (let yy = y, r = 0; yy < y + h; yy += bh, r++) {
    let xx = x - hash(r * 3) * 20;
    while (xx < x + w) { const bw = 22 + hash(xx * 0.3 + r) * 26, bc = shade(col, (hash(xx + r * 9) - 0.5) * 0.22); rr(c, xx + 1.5, yy + 1.5, bw - 3, bh - 3, 4); c.fillStyle = bc; c.fill(); c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(xx + 3, yy + 2.5, bw - 8, 2.5); c.fillStyle = 'rgba(30,20,40,.18)'; c.fillRect(xx + 3, yy + bh - 5, bw - 6, 2.5); xx += bw; }
  }
  c.restore();
}
function frostShingles(c, path, x1, y1, x2, y2, col, sw = 22, sh = 14) {
  c.save(); path(); c.clip();
  c.fillStyle = shade(col, -0.25); c.fillRect(x1, y1, x2 - x1, y2 - y1);
  for (let y = y1, r = 0; y < y2; y += sh, r++) for (let x = x1 - (r % 2) * sw / 2; x < x2; x += sw) {
    c.fillStyle = shade(col, (hash(x * 0.13 + r * 7.1) - 0.5) * 0.2);
    c.beginPath(); c.moveTo(x + 1, y); c.lineTo(x + sw - 1, y); c.lineTo(x + sw - 1, y + sh); c.quadraticCurveTo(x + sw / 2, y + sh + 5, x + 1, y + sh); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(40,15,25,.35)'; c.lineWidth = 1.2; c.stroke();
  }
  c.restore();
}
function frostWindowSnow(c, x, y, w, h, frame = '#7a4527') {
  frostGlow(c, x + w / 2, y + h / 2, w * 0.9, frostClear() ? '220,240,255' : '200,215,240', 0.25);
  rr(c, x - 8, y - 8, w + 16, h + 16, 8); fs(c, shade(frame, 0.1), 2.5);
  rr(c, x, y, w, h, 6); c.save(); c.clip();
  c.fillStyle = vgrad(c, y, y + h, frostClear() ? ['#3d8fe0', '#9fd2fa', '#e6f5ff'] : ['#6c78a0', '#a9b3cc', '#d2d9e8']); c.fillRect(x, y, w, h);
  c.fillStyle = frostClear() ? '#b5d3f2' : '#b9c1d6'; c.beginPath(); c.moveTo(x, y + h * 0.7); c.lineTo(x + w * 0.25, y + h * 0.42); c.lineTo(x + w * 0.45, y + h * 0.6); c.lineTo(x + w * 0.7, y + h * 0.36); c.lineTo(x + w, y + h * 0.62); c.lineTo(x + w, y + h); c.lineTo(x, y + h); c.fill();
  c.fillStyle = frostClear() ? '#f4faff' : '#e3e8f1'; c.beginPath(); c.moveTo(x, y + h); c.lineTo(x + w * 0.3, y + h * 0.66); c.lineTo(x + w * 0.6, y + h * 0.84); c.lineTo(x + w * 0.85, y + h * 0.6); c.lineTo(x + w, y + h * 0.74); c.lineTo(x + w, y + h); c.fill();
  c.fillStyle = frostClear() ? '#2c6c66' : '#55707a'; for (const [px, ph] of [[0.15, 0.3], [0.8, 0.26], [0.9, 0.2]]) { c.beginPath(); c.moveTo(x + w * px - 6, y + h * 0.86); c.lineTo(x + w * px, y + h * (0.86 - ph)); c.lineTo(x + w * px + 6, y + h * 0.86); c.fill(); }
  if (!frostClear()) { c.fillStyle = '#fff'; for (let i = 0; i < 16; i++) { circ(c, x + frostMod(hash(i) * w + T * 70, w), y + frostMod(hash(i + 3) * h + T * 90, h), 1.2 + hash(i + 5) * 1.4); c.fill(); } }
  else { frostGlow(c, x + w * 0.75, y + h * 0.25, 26, '255,250,210', 0.8); c.fillStyle = '#fff7cf'; circ(c, x + w * 0.75, y + h * 0.25, 7); c.fill(); }
  // frost creeping in from the corners
  c.fillStyle = 'rgba(235,248,255,.75)'; for (const [cx, cy] of [[x, y], [x + w, y], [x, y + h], [x + w, y + h]]) { ell(c, cx, cy, w * 0.22, h * 0.2); c.fill(); }
  c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1; for (let i = 0; i < 6; i++) { const cx = i % 2 ? x + 4 : x + w - 4, cy = i < 3 ? y + 4 : y + h - 4, a = hash(i + x) * TAU; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * 14, cy + Math.sin(a) * 14); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.moveTo(x + w * 0.1, y); c.lineTo(x + w * 0.3, y); c.lineTo(x + w * 0.05, y + h); c.lineTo(x, y + h); c.lineTo(x, y + h * 0.4); c.fill();
  c.restore();
  rr(c, x, y, w, h, 6); fs(c, null, 5, frame); rr(c, x, y, w, h, 6); fs(c, null, 2);
  c.strokeStyle = frame; c.lineWidth = 4; c.beginPath(); c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y + h); c.moveTo(x, y + h / 2); c.lineTo(x + w, y + h / 2); c.stroke();
  rr(c, x - 12, y + h + 2, w + 24, 10, 3); fs(c, shade(frame, 0.15), 2);
  frostSnowCap(c, x + 4, x + w - 4, y + h - 2, 6, x);
}

// ============================================================
// Frostgear creatures and machines
// ============================================================
function frostPenguin(c, t, o = {}) {
  const s = o.s || 1, f = o.face || 1;
  c.save(); c.scale(s * f, s);
  c.fillStyle = 'rgba(20,10,40,.2)'; ell(c, 0, 0, 22, 4.5); c.fill();
  const step = o.moving ? Math.sin(t * 12) : 0;
  for (const k of [-1, 1]) { ell(c, k * 8 + 4, -3 - Math.max(0, step * k) * 3, 9, 4); fs(c, '#ffa63a', 2); }
  c.save(); c.rotate(o.moving ? step * 0.1 : Math.sin(t * 2 + (o.seed || 0)) * 0.03);
  if (o.bag) { c.beginPath(); c.moveTo(-12, -54); c.lineTo(14, -18); c.lineWidth = 3; c.strokeStyle = '#7a4527'; c.stroke(); rr(c, -24, -30, 18, 16, 4); fs(c, '#c98a5a', 2); c.fillStyle = '#fff3d6'; c.fillRect(-21, -27, 10, 5); }
  ell(c, 0, -30, 20, 28); fs(c, '#2c3250');
  c.fillStyle = 'rgba(120,140,200,.35)'; ell(c, -7, -40, 6, 12, 0.3); c.fill();
  ell(c, 4, -26, 13, 21); fs(c, '#fbfbff', 2);
  c.fillStyle = 'rgba(150,170,215,.4)'; ell(c, 8, -16, 8, 10); c.fill(); c.fillStyle = 'rgba(255,230,170,.35)'; ell(c, 2, -38, 6, 5); c.fill();
  const flap = o.flap ? Math.sin(t * 16) * 0.6 : Math.sin(t * 2.2 + (o.seed || 0)) * 0.12;
  c.save(); c.translate(-16, -38); c.rotate(0.35 + flap); ell(c, 0, 12, 5.5, 14); fs(c, '#2c3250'); c.restore();
  c.save(); c.translate(17, -38); c.rotate(-0.25 - flap); ell(c, 0, 12, 5.5, 14); fs(c, '#2c3250'); c.restore();
  circ(c, 3, -60, 15); fs(c, '#2c3250');
  if (!o.cap) { c.strokeStyle = '#2c3250'; c.lineWidth = 2; for (const k of [-1, 0, 1]) { c.beginPath(); c.moveTo(1 + k * 3, -74); c.quadraticCurveTo(k * 5, -80, -2 + k * 6, -82); c.stroke(); } }
  ell(c, 8, -58, 8, 8); c.fillStyle = '#fbfbff'; c.fill();
  circ(c, 9, -61, 3.4); fs(c, '#fff', 1.5); c.fillStyle = INK; circ(c, 10, -61, 1.8); c.fill(); c.fillStyle = '#fff'; circ(c, 10.6, -61.8, 0.7); c.fill();
  c.fillStyle = 'rgba(255,140,170,.35)'; ell(c, 6, -52, 3, 1.8); c.fill();
  const talk = o.talking ? Math.abs(Math.sin(t * 18)) * 3 : 0;
  c.beginPath(); c.moveTo(15, -59); c.lineTo(27, -56 + talk * 0.3); c.lineTo(15, -53); c.closePath(); fs(c, '#ffa63a', 2);
  if (talk > 1) { c.beginPath(); c.moveTo(15, -54); c.lineTo(24, -51 + talk); c.lineTo(15, -52); fs(c, '#e88a2a', 1.5); }
  if (o.blush) { c.fillStyle = 'rgba(255,120,150,.5)'; ell(c, 4, -52, 4, 2.5); c.fill(); }
  if (o.monocle) { circ(c, 9, -61, 6); c.lineWidth = 2; c.strokeStyle = '#e0b04e'; c.stroke(); c.beginPath(); c.moveTo(13, -57); c.quadraticCurveTo(18, -44, 12, -40); c.lineWidth = 1; c.stroke(); }
  if (o.cap) { rr(c, -10, -80, 26, 10, 4); fs(c, o.cap, 2); rr(c, 10, -73, 14, 4, 2); fs(c, shade(o.cap, -0.3), 1.5); c.fillStyle = '#ffd25a'; circ(c, 3, -76, 2.4); c.fill(); }
  if (o.bow) { c.beginPath(); c.moveTo(6, -47); c.lineTo(-1, -51); c.lineTo(-1, -43); c.closePath(); c.moveTo(6, -47); c.lineTo(13, -51); c.lineTo(13, -43); c.closePath(); fs(c, o.bow, 1.5); }
  if (o.scarf) { rr(c, -12, -50, 28, 7, 3); fs(c, o.scarf, 2); }
  c.restore(); c.restore();
}
function frostYak(c, t, o = {}) {
  const f = o.face || 1, happy = !!o.happy;
  c.save(); c.scale(f, 1);
  c.fillStyle = 'rgba(20,10,40,.22)'; ell(c, -5, 0, 80, 7); c.fill();
  const fur = happy ? '#9a6440' : '#7e5236', dk = shade(fur, -0.3);
  // legs
  for (const lx of [-46, -24, 26, 48]) { rr(c, lx - 7, -30, 14, 30, 5); fs(c, dk, 2); rr(c, lx - 8, -8, 16, 8, 3); fs(c, '#3a2a2a', 2); }
  // tail
  c.save(); c.translate(70, -64); c.rotate(Math.sin(t * 2.5) * 0.25); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(18, 10, 12, 34); c.quadraticCurveTo(2, 20, -4, 4); fs(c, dk, 2); c.restore();
  // shaggy body
  ell(c, 4, -66, 72, 42); fs(c, fur, 2.5);
  c.strokeStyle = dk; c.lineWidth = 3;
  for (let x = -62; x <= 70; x += 9) { const sw = Math.sin(t * 1.5 + x) * 2; c.beginPath(); c.moveTo(x, -50); c.quadraticCurveTo(x + 3 + sw, -36, x + sw, -22 - hash(x) * 6); c.stroke(); }
  c.fillStyle = fur; for (let x = -62; x <= 70; x += 9) { const sw = Math.sin(t * 1.5 + x) * 2; ell(c, x + sw, -30, 5, 9); c.fill(); }
  c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 2; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(-30 + i * 16, -84, 10, 0.3, 2.6); c.stroke(); }
  if (!happy) { c.fillStyle = '#f4f8ff'; for (const [x, y, r] of [[-20, -98, 9], [12, -104, 7], [40, -92, 8], [-46, -76, 6], [56, -70, 6]]) { circ(c, x, y, r); fs(c, '#f4f8ff', 1.5); } }
  // hump
  ell(c, -30, -96, 26, 18); fs(c, fur, 2.5);
  // head
  c.save(); c.translate(-70, -68 + (happy ? Math.sin(t * 2) * 2 : 0));
  ell(c, 0, 0, 26, 24); fs(c, shade(fur, -0.12));
  ell(c, -14, 12, 16, 12); fs(c, '#c9a27a', 2);
  c.fillStyle = INK; ell(c, -20, 12, 2.2, 3); c.fill(); ell(c, -10, 13, 2.2, 3); c.fill();
  // horns
  for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 8 + 4, -18); c.quadraticCurveTo(k * 34 + 4, -26, k * 30 + 4, -48); c.quadraticCurveTo(k * 24 + 4, -30, k * 2 + 4, -14); c.closePath(); fs(c, '#f3e6c4', 2); }
  rr(c, 20, -40, 12, 8, 3); fs(c, '#ff8fb8', 2); c.beginPath(); c.moveTo(26, -32); c.lineTo(22, -22); c.lineTo(30, -24); c.closePath(); fs(c, '#ff8fb8', 1.5);
  if (happy) {
    for (const k of [-1, 1]) { c.beginPath(); c.arc(-4 + k * 9, -4, 4, Math.PI + 0.2, -0.2); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke(); }
    c.fillStyle = 'rgba(255,140,170,.45)'; ell(c, 8, 4, 5, 3); c.fill();
    c.beginPath(); c.moveTo(-16, -14); c.quadraticCurveTo(-4, -24, 12, -14); c.quadraticCurveTo(0, -16, -16, -14); fs(c, shade(fur, -0.2), 2);
  } else {
    c.beginPath(); c.moveTo(-24, -6); for (let i = 0; i <= 6; i++) c.lineTo(-24 + i * 8, -4 + (i % 2) * 8); c.lineTo(24, -18); c.lineTo(-20, -18); c.closePath(); fs(c, shade(fur, -0.25), 2);
    c.beginPath(); c.moveTo(-6, 6); c.lineTo(2, 4); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
  }
  c.restore();
  if (happy && Math.sin(t * 3) > 0.6) { c.fillStyle = '#ff8fb8'; c.save(); c.translate(-80, -120 - (t * 20 % 20)); c.beginPath(); c.moveTo(0, 6); c.bezierCurveTo(-8, 0, -6, -8, 0, -4); c.bezierCurveTo(6, -8, 8, 0, 0, 6); c.fill(); c.restore(); }
  c.restore();
}
// scalloped fluffy blob: outline pass, then fill pass
function frostFluff(c, pts, col) {
  c.lineWidth = 5; c.strokeStyle = '#3a3a62';
  for (const [x, y, r] of pts) { circ(c, x, y, r); c.stroke(); }
  c.fillStyle = col; for (const [x, y, r] of pts) { circ(c, x, y, r); c.fill(); }
  // soft shading: cool shadow lower right, bright fur highlight upper left
  c.fillStyle = 'rgba(140,160,215,.28)'; for (const [x, y, r] of pts) { circ(c, x + r * 0.28, y + r * 0.3, r * 0.62); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,.75)'; for (const [x, y, r] of pts) { circ(c, x - r * 0.3, y - r * 0.34, r * 0.32); c.fill(); }
}
function frostYetiPts(cx, cy, rx, ry, n, r) { const out = [[cx, cy, Math.min(rx, ry)]]; for (let i = 0; i < n; i++) { const a = i / n * TAU; out.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, r]); } return out; }
function frostRumbleton(c, t, o = {}) {
  const warm = !!o.warm, s = o.s || 1;
  c.save(); c.scale(s, s);
  c.fillStyle = 'rgba(20,10,40,.22)'; ell(c, 0, 0, 80, 9); c.fill();
  const shiver = warm ? 0 : Math.sin(t * 40) * 1.6;
  c.translate(shiver, 0);
  const fur = '#eef3ff', sh = '#c9d7f2';
  if (!warm) {
    // sitting, hugging knees, knitting a very long scarf
    frostFluff(c, [...frostYetiPts(0, -70, 62, 52, 16, 20), [-46, -20, 22], [46, -20, 22]], fur);
    c.fillStyle = sh; ell(c, 0, -46, 44, 18); c.fill();
    for (const k of [-1, 1]) { ell(c, k * 40, -8, 26, 12); fs(c, '#9db0d8', 2.5); }
    // scarf trailing
    c.save(); c.beginPath(); c.moveTo(-30, -50); for (let i = 0; i < 6; i++) c.lineTo(-40 - i * 18, -40 + i * 7 + Math.sin(t * 3 + i) * 2); c.lineWidth = 14; c.strokeStyle = INK; c.stroke(); c.lineWidth = 10; c.strokeStyle = '#e8524a'; c.stroke(); c.setLineDash([6, 8]); c.strokeStyle = '#fff3d6'; c.stroke(); c.restore();
    // needles
    for (const k of [-1, 1]) { c.beginPath(); c.moveTo(-18 + k * 8, -58); c.lineTo(-30 + k * 26, -84); c.lineWidth = 3.5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2; c.strokeStyle = '#ffd25a'; c.stroke(); }
    frostFluff(c, [[-26, -56, 14], [24, -56, 14]], fur);
    // head
    frostFluff(c, frostYetiPts(0, -128, 40, 34, 12, 13), fur);
    ell(c, 0, -124, 28, 22); fs(c, '#a9c2ee', 2.5);
    // frosty brows + chattering mouth
    for (const k of [-1, 1]) { circ(c, k * 11, -130, 5.5); fs(c, '#fff', 2); c.fillStyle = INK; circ(c, k * 11, -129, 2.6); c.fill(); rr(c, k * 11 - 8, -142, 16, 5, 2); fs(c, '#ffffff', 1.5); }
    c.beginPath(); c.moveTo(-10, -114); for (let i = 0; i <= 5; i++) c.lineTo(-10 + i * 4, -114 + (i % 2 ? 4 : 0) + Math.sin(t * 40) * 1); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
    c.fillStyle = 'rgba(150,180,240,.6)'; ell(c, 0, -122, 4, 3); c.fill();
    frostSnowCap(c, -30, 30, -160, 12, 3);
    c.fillStyle = '#dff6ff'; for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 16 - 3, -120); c.lineTo(k * 16, -108); c.lineTo(k * 16 + 3, -120); c.fill(); }
  } else {
    // standing tall, cosy and pleased
    for (const k of [-1, 1]) { rr(c, k * 30 - 18, -40, 36, 40, 14); fs(c, fur); ell(c, k * 30, -4, 26, 9); fs(c, '#9db0d8', 2.5); }
    frostFluff(c, frostYetiPts(0, -110, 60, 70, 18, 20), fur);
    c.fillStyle = sh; ell(c, 0, -80, 40, 30); c.fill();
    // arms
    const wave = o.wave ? Math.sin(t * 8) * 0.4 : 0;
    c.save(); c.translate(-58, -140); c.rotate(0.3); frostFluff(c, [[0, 0, 16], [-4, 26, 16], [-6, 50, 15]], fur); c.restore();
    c.save(); c.translate(58, -140); c.rotate(-0.6 - wave); frostFluff(c, [[0, 0, 16], [6, 26, 16], [10, 50, 15]], fur);
    if (o.mug) { rr(c, 0, 50, 22, 28, 5); fs(c, '#7a5ac8', 2.5); c.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 3; i++) { const k = frostMod(t * 0.7 + i / 3, 1); circ(c, 10 + Math.sin(k * 8) * 4, 46 - k * 30, 3 + k * 4); c.fill(); } }
    c.restore();
    // scarf
    rr(c, -40, -176, 80, 18, 9); fs(c, '#e8524a', 2.5); c.fillStyle = '#fff3d6'; for (let x = -32; x < 36; x += 14) c.fillRect(x, -174, 5, 14);
    c.beginPath(); c.moveTo(20, -164); c.lineTo(34, -120 + Math.sin(t * 3) * 3); c.lineTo(48, -124 + Math.sin(t * 3) * 3); c.lineTo(34, -166); c.closePath(); fs(c, '#e8524a', 2.5);
    // head
    frostFluff(c, frostYetiPts(0, -206, 42, 36, 12, 14), fur);
    ell(c, 0, -200, 30, 24); fs(c, '#a9c2ee', 2.5);
    for (const k of [-1, 1]) { c.beginPath(); c.arc(k * 11, -204, 5, Math.PI + 0.3, -0.3); c.lineWidth = 2.8; c.strokeStyle = INK; c.stroke(); }
    c.fillStyle = 'rgba(255,130,160,.55)'; ell(c, -19, -194, 6, 3.5); c.fill(); ell(c, 19, -194, 6, 3.5); c.fill();
    const talk = o.talking ? Math.abs(Math.sin(t * 14)) * 5 : 0;
    c.beginPath(); c.moveTo(-12, -190); c.quadraticCurveTo(0, -178 + talk, 12, -190); c.closePath(); fs(c, '#6a3a5a', 2.5);
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-8, -189); c.lineTo(-5, -184); c.lineTo(-2, -189); c.fill(); c.beginPath(); c.moveTo(2, -189); c.lineTo(5, -184); c.lineTo(8, -189); c.fill();
  }
  c.restore();
}
function frostFlurry(c, t, o = {}) {
  const s = o.s || 1, mood = o.mood || 'smug';
  c.save(); c.scale(s, s);
  if (o.face === -1) c.scale(-1, 1);
  const bob = mood === 'hurt' ? 0 : Math.sin(t * 4) * 4;
  c.translate(0, bob);
  if (mood === 'hurt') c.rotate(Math.sin(t * 30) * 0.25);
  frostGlow(c, 0, 4, 60, '200,240,255', 0.35);
  // sparkly snow trail
  for (let i = 0; i < 6; i++) { const k = frostMod(t * 1.5 + i / 6, 1); c.fillStyle = `rgba(230,248,255,${0.8 * (1 - k)})`; star(c, -20 - k * 40, 18 + Math.sin(t * 5 + i) * 8, 4 * (1 - k) + 1, 1.4); c.fill(); }
  // cloud skirt
  for (let i = 0; i < 7; i++) { const a = i * TAU / 7 + t * 1.5; circ(c, Math.cos(a) * 20, 18 + Math.sin(a) * 5, 10); fs(c, '#eef8ff', 2); }
  // arms
  for (const k of [-1, 1]) { const a = (mood === 'smug' ? Math.sin(t * 6 + k) * 0.4 : 0.6) * k; c.save(); c.translate(k * 20, 2); c.rotate(a + k * 0.6); ell(c, k * 8, 0, 9, 6); fs(c, '#dff3ff', 2); c.restore(); }
  // body
  circ(c, 0, 0, 24); fs(c, '#c8ecff', 2.5);
  c.fillStyle = 'rgba(255,255,255,.7)'; ell(c, -8, -10, 8, 5, -0.5); c.fill();
  // horns
  for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 8, -20); c.lineTo(k * 18, -46); c.lineTo(k * 12, -36); c.lineTo(k * 20, -34); c.lineTo(k * 19, -18); c.closePath(); fs(c, '#e9fbff', 2); }
  // face
  if (mood === 'hurt') { for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 9 - 4, -6); c.lineTo(k * 9 + 4, 0); c.moveTo(k * 9 + 4, -6); c.lineTo(k * 9 - 4, 0); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke(); } circ(c, 0, 10, 4); fs(c, '#4a3a6a', 2); }
  else {
    for (const k of [-1, 1]) {
      ell(c, k * 9, -3, 6.5, mood === 'sad' ? 6 : 7.5); fs(c, '#fff', 2);
      c.fillStyle = mood === 'sad' ? '#3a6ab0' : INK; circ(c, k * 9 + 1.5, -2 + (mood === 'sad' ? 1 : 0), 3.4); c.fill(); c.fillStyle = '#fff'; circ(c, k * 9 + 2.5, -3.5, 1.2); c.fill();
      c.beginPath(); if (mood === 'smug') { c.moveTo(k * 4, -11); c.lineTo(k * 15, -14 + 2); } else if (mood === 'sad') { c.moveTo(k * 4, -12); c.lineTo(k * 14, -9); } else { c.moveTo(k * 4, -13); c.quadraticCurveTo(k * 10, -16, k * 15, -13); } c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
    }
    c.beginPath();
    if (mood === 'smug') { c.moveTo(-9, 8); c.quadraticCurveTo(2, 17, 11, 6); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.moveTo(4, 11); c.lineTo(6, 15); c.lineTo(8, 10); fs(c, '#fff', 1.5); }
    else if (mood === 'sad') { c.moveTo(-7, 13); c.quadraticCurveTo(0, 7, 7, 13); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke(); c.fillStyle = '#7fd0ff'; const tk = frostMod(t, 1); ell(c, -12, 4 + tk * 14, 2.5, 3.5); c.fill(); ell(c, 12, 4 + frostMod(t + 0.5, 1) * 14, 2.5, 3.5); c.fill(); }
    else { c.moveTo(-9, 7); c.quadraticCurveTo(0, 19, 9, 7); c.closePath(); fs(c, '#4a3a6a', 2); }
    c.fillStyle = 'rgba(255,140,190,.5)'; ell(c, -15, 6, 4, 2.5); c.fill(); ell(c, 15, 6, 4, 2.5); c.fill();
  }
  if (o.scarf) { rr(c, -18, 14, 36, 8, 4); fs(c, o.scarf, 2); }
  if (o.crystal) frostCrystalGem(c, 0, -62, t, 0.8);
  c.restore();
}
function frostCrystalGem(c, x, y, t, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const g = c.createRadialGradient(0, 0, 0, 0, 0, 40); g.addColorStop(0, `rgba(120,240,255,${0.6 + Math.sin(t * 4) * 0.2})`); g.addColorStop(1, 'rgba(120,240,255,0)'); c.fillStyle = g; circ(c, 0, 0, 40); c.fill();
  c.beginPath(); c.moveTo(0, -20); c.lineTo(11, -6); c.lineTo(7, 16); c.lineTo(-7, 16); c.lineTo(-11, -6); c.closePath(); fs(c, '#8ff0ff', 2.5);
  c.beginPath(); c.moveTo(0, -20); c.lineTo(0, 16); c.moveTo(-11, -6); c.lineTo(11, -6); c.lineWidth = 1.5; c.strokeStyle = 'rgba(34,28,53,.5)'; c.stroke();
  c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.moveTo(-6, -8); c.lineTo(-2, -15); c.lineTo(-2, -4); c.fill();
  c.restore();
}
function frostNimbus(c, t, o = {}) {
  // ~420 wide, ~360 tall, feet at 0
  const happy = !!o.happy, sneeze = o.sneeze || 0;
  c.save(); c.translate(Math.sin(t * 50) * sneeze * 4, 0);
  // base and gears
  rr(c, -190, -60, 380, 60, 14); fs(c, '#8a6a4a');
  for (let i = 0; i < 5; i++) gearShape(c, -150 + i * 75, -30, 18, 8, t * (i % 2 ? 1 : -1) * (happy ? 1.2 : 0.4), '#c9a24a');
  // body dome
  rr(c, -170, -300, 340, 250, 70); fs(c, '#cfe3f2', 3);
  c.save(); rr(c, -170, -300, 340, 250, 70); c.clip();
  c.fillStyle = '#b4cde3'; c.fillRect(-170, -120, 340, 80);
  c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, -90, -260, 60, 20, -0.3); c.fill();
  c.restore();
  rr(c, -170, -130, 340, 16, 8); fs(c, '#c9a24a', 2.5); frostRivets(c, -150, 150, -122, 30);
  for (const k of [-1, 1]) { circ(c, k * 140, -160, 9); fs(c, '#c9a24a', 2); c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.moveTo(k * 140, -160); c.lineTo(k * 140 + Math.cos(t * (happy ? 1 : 4) * k) * 6, -160 + Math.sin(t * (happy ? 1 : 4) * k) * 6); c.stroke(); }
  if (!happy) { frostSnowCap(c, -120, 120, -300, 14, 7); frostIcicles(c, -150, -60, -128, 2, 16); frostIcicles(c, 60, 150, -128, 5, 16); }
  // pipes / chimneys
  for (const k of [-1, 1]) {
    rr(c, k * 110 - 16, -360, 32, 70, 6); fs(c, '#c98a3a', 2.5); rr(c, k * 110 - 22, -368, 44, 14, 5); fs(c, '#a86a2a', 2.5);
    for (let i = 0; i < 5; i++) { const kk = frostMod(t * (happy ? 0.35 : 0.8) + i / 5, 1); if (happy) { c.fillStyle = `rgba(255,255,255,${0.85 * (1 - kk)})`; circ(c, k * 110 + Math.sin(i * 3 + t) * 10, -380 - kk * 80, 10 + kk * 16); c.fill(); } else { c.fillStyle = `rgba(240,248,255,${0.9 * (1 - kk)})`; for (let j = 0; j < 3; j++) { star(c, k * 110 + Math.sin(i * 3 + j + t * 2) * (16 + kk * 40), -380 - kk * 110 + j * 9, 5, 2); c.fill(); } } }
  }
  // fish weathervane antenna
  c.beginPath(); c.moveTo(0, -300); c.lineTo(0, -350); c.lineWidth = 4; c.strokeStyle = INK; c.stroke();
  c.save(); c.translate(0, -356); c.scale(Math.cos(t * 0.7) * 0.3 + 0.9, 1); c.beginPath(); c.moveTo(-22, 0); c.quadraticCurveTo(0, -14, 18, 0); c.quadraticCurveTo(0, 14, -22, 0); c.moveTo(18, 0); c.lineTo(30, -10); c.lineTo(30, 10); c.closePath(); fs(c, '#ffd25a', 2.5); c.restore();
  // face screen
  rr(c, -128, -278, 256, 136, 34); fs(c, '#c9a24a', 3); frostRivets(c, -104, 104, -272, 26); frostRivets(c, -104, 104, -147, 26);
  rr(c, -120, -270, 240, 120, 30); fs(c, '#1d2a44', 3);
  c.save(); rr(c, -120, -270, 240, 120, 30); c.clip(); c.fillStyle = happy ? 'rgba(125,255,208,.08)' : 'rgba(255,154,138,.08)'; c.fillRect(-120, -270, 240, 120); c.fillStyle = 'rgba(255,255,255,.06)'; for (let y = -268; y < -150; y += 6) c.fillRect(-120, y, 240, 2); c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.moveTo(-110, -270); c.lineTo(-60, -270); c.lineTo(-120, -190); c.lineTo(-120, -250); c.fill(); c.restore();
  const ec = happy ? '#7dffd0' : '#ff9a8a';
  c.save(); c.shadowColor = ec; c.shadowBlur = 12;
  if (happy) { for (const k of [-1, 1]) { c.beginPath(); c.arc(k * 48, -212, 16, Math.PI + 0.2, -0.2); c.lineWidth = 7; c.strokeStyle = ec; c.stroke(); } c.beginPath(); c.arc(0, -196, 30, 0.3, Math.PI - 0.3); c.lineWidth = 6; c.stroke(); }
  else if (sneeze > 0.3) { for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 48 - 14, -222); c.lineTo(k * 48 + 14, -210); c.lineTo(k * 48 - 14, -200); c.lineWidth = 6; c.strokeStyle = ec; c.stroke(); } c.beginPath(); c.ellipse(0, -176, 16, 10, 0, 0, TAU); c.lineWidth = 6; c.stroke(); }
  else {
    for (const k of [-1, 1]) { c.beginPath(); for (let a = 0; a < 12; a += 0.4) { const r = a * 1.6; c.lineTo(k * 48 + Math.cos(a + t * 3 * k) * r, -212 + Math.sin(a + t * 3 * k) * r); } c.lineWidth = 4; c.strokeStyle = ec; c.stroke(); }
    c.beginPath(); c.moveTo(-26, -176); for (let i = 0; i <= 8; i++) c.lineTo(-26 + i * 6.5, -176 + (i % 2 ? -6 : 4)); c.lineWidth = 5; c.strokeStyle = ec; c.stroke();
  }
  c.restore();
  // cheek lamps
  for (const k of [-1, 1]) { circ(c, k * 140, -210, 14); fs(c, happy ? '#ffd25a' : (Math.sin(t * 6 + k) > 0 ? '#ff7a6a' : '#7a3a4a'), 2.5); }
  // arms (bellows)
  for (const k of [-1, 1]) {
    c.save(); c.translate(k * 172, -170); c.rotate(k * (0.2 + Math.sin(t * (happy ? 3 : 1.4)) * 0.12));
    rr(c, k > 0 ? 0 : -70, -16, 70, 32, 12); fs(c, '#c9a24a', 2.5);
    for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(k * (12 + i * 14), -16); c.lineTo(k * (12 + i * 14), 16); c.lineWidth = 2; c.strokeStyle = 'rgba(34,28,53,.5)'; c.stroke(); }
    circ(c, k * 78, 0, 18); fs(c, '#cfe3f2', 2.5);
    c.restore();
  }
  // crystal socket
  circ(c, 0, -82, 26); fs(c, '#3a4a6a', 3); circ(c, 0, -82, 18); fs(c, '#1d2440', 2);
  if (o.crystal) frostCrystalGem(c, 0, -82, t, 0.9);
  else if (Math.sin(t * 9) > 0.5) { c.strokeStyle = '#8ff0ff'; c.lineWidth = 2; c.beginPath(); c.moveTo(-8, -88); c.lineTo(0, -80); c.lineTo(-4, -76); c.lineTo(6, -70); c.stroke(); }
  // nameplate
  rr(c, -54, -46, 108, 24, 6); fs(c, '#e0b04e', 2.5); frostText(c, 'NIMBUS', 0, -33, 15);
  c.restore();
}
function frostDinkle(c, t, o = {}) {
  const awake = !!o.awake;
  c.save();
  c.fillStyle = 'rgba(20,10,40,.2)'; ell(c, 0, 0, 22, 4); c.fill();
  const hop = awake ? Math.abs(Math.sin(t * 5)) * 4 : 0;
  c.translate(0, -hop);
  for (const k of [-1, 1]) { rr(c, k * 10 - 3, -14, 6, 12, 2); fs(c, '#7c8aa8', 2); ell(c, k * 10, -2, 7, 3.5); fs(c, '#3a3350', 2); }
  ell(c, 0, -34, 26, 22); fs(c, awake ? '#62c6c9' : '#9fb3c8', 2.5);
  c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, -10, -44, 8, 5, -0.4); c.fill(); c.fillStyle = 'rgba(255,255,255,.8)'; circ(c, -14, -46, 2); c.fill();
  rr(c, -24, -20, 48, 5, 2); fs(c, '#c9a24a', 1.5); frostRivets(c, -18, 18, -17.5, 12);
  c.beginPath(); c.moveTo(22, -36); c.quadraticCurveTo(38, -40, 40, -54); c.lineTo(34, -54); c.quadraticCurveTo(32, -44, 22, -28); fs(c, awake ? '#62c6c9' : '#9fb3c8', 2.5);
  c.beginPath(); c.arc(-24, -34, 9, Math.PI * 0.5, Math.PI * 1.5); c.lineWidth = 4; c.strokeStyle = INK; c.stroke();
  ell(c, 0, -56, 16, 5); fs(c, '#3a3350', 2); circ(c, 0, -62, 4); fs(c, '#ffd25a', 2);
  if (awake) { for (const k of [-1, 1]) { circ(c, k * 8, -36, 4.5); fs(c, '#fff', 1.5); c.fillStyle = INK; circ(c, k * 8 + 1, -36, 2.2); c.fill(); } c.beginPath(); c.arc(0, -28, 5, 0.2, Math.PI - 0.2); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
    for (let i = 0; i < 3; i++) frostSteamPuff(c, 42, -56, frostMod(t * 0.9 + i / 3, 1), 0.4); }
  else { for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 8 - 4, -36); c.lineTo(k * 8 + 4, -36); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); } frostSnowCap(c, -14, 14, -60, 6, 2); c.fillStyle = 'rgba(220,240,255,.6)'; ell(c, 6, -24, 10, 6); c.fill(); }
  c.restore();
}
function frostSnowman(c, t, o = {}) {
  c.fillStyle = 'rgba(20,10,40,.18)'; ell(c, 0, 0, 40, 6); c.fill();
  for (const [y, r] of [[-32, 34], [-86, 26], [-126, 19]]) { circ(c, 0, y, r); fs(c, '#fbfdff'); c.fillStyle = 'rgba(150,175,225,.35)'; c.beginPath(); c.arc(0, y, r - 2, -0.2, 2.2); c.quadraticCurveTo(r * 0.1, y + r * 0.2, r * 0.95, y - r * 0.2); c.fill(); c.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 3; i++) { circ(c, -r * 0.4 + i * 4, y - r * 0.5 + i * 3, 1.2); c.fill(); } }
  for (const y of [-96, -84, -72]) { circ(c, 0, y, 3.2); fs(c, '#2a2440', 1); c.fillStyle = 'rgba(255,255,255,.6)'; circ(c, -1, y - 1, 1); c.fill(); }
  for (const k of [-1, 1]) { circ(c, k * 7, -130, 3); fs(c, '#2a2440', 1); c.fillStyle = '#fff'; circ(c, k * 7 - 1, -131, 1); c.fill(); }
  c.fillStyle = 'rgba(255,140,170,.4)'; ell(c, -12, -120, 4, 2.5); c.fill(); ell(c, 12, -120, 4, 2.5); c.fill();
  c.beginPath(); c.moveTo(2, -124); c.lineTo(20, -120); c.lineTo(2, -118); c.closePath(); fs(c, '#a0623d', 1.5);
  c.beginPath(); c.arc(0, -118, 8, 0.4, Math.PI - 0.4); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
  for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 22, -92); c.lineTo(k * 52, -112 + Math.sin(t * 2 + k) * 3); c.moveTo(k * 42, -106); c.lineTo(k * 48, -120); c.lineWidth = 4; c.strokeStyle = '#7a5238'; c.stroke(); }
  if (o.scarf) { rr(c, -22, -110, 44, 9, 4); fs(c, o.scarf, 2); c.save(); c.translate(12, -104); c.rotate(0.2 + Math.sin(t * 2) * 0.08); rr(c, -4, 0, 9, 26, 3); fs(c, o.scarf, 2); c.strokeStyle = shade(o.scarf, -0.3); c.lineWidth = 1.5; for (let i = -3; i <= 3; i += 3) { c.beginPath(); c.moveTo(i, 26); c.lineTo(i, 32); c.stroke(); } c.restore(); }
  if (o.hat) { rr(c, -24, -148, 48, 7, 3); fs(c, '#2a2440', 2); rr(c, -15, -182, 30, 36, 3); fs(c, '#2a2440', 2); c.fillStyle = '#e8524a'; c.fillRect(-15, -158, 30, 6); }
}
function frostCat(c, t) {
  const br = Math.sin(t * 2) * 1.5;
  c.fillStyle = 'rgba(20,10,40,.18)'; ell(c, 0, 0, 30, 5); c.fill();
  ell(c, 0, -14, 28, 14 + br * 0.5); fs(c, '#f0a25a');
  c.fillStyle = '#d07a3a'; for (let i = 0; i < 4; i++) { c.fillRect(-14 + i * 9, -26, 4, 10); }
  c.beginPath(); c.moveTo(26, -8); c.quadraticCurveTo(40, -2, 30, 2); c.quadraticCurveTo(10, 4, -20, 2); fs(c, '#f0a25a', 2);
  circ(c, -22, -16, 12); fs(c, '#f0a25a');
  for (const k of [-1, 1]) { c.beginPath(); c.moveTo(-22 + k * 4, -26); c.lineTo(-22 + k * 11, -34); c.lineTo(-22 + k * 11, -22); fs(c, '#f0a25a', 2); }
  for (const k of [-1, 1]) { c.beginPath(); c.arc(-22 + k * 5, -16, 3, 0.2, Math.PI - 0.2); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); }
  c.fillStyle = INK; c.font = '800 14px Sniglet, Nunito, sans-serif'; c.textAlign = 'center';
  const k = frostMod(t * 0.5, 1); c.globalAlpha = 1 - k; c.fillText('z', -10 + k * 10, -40 - k * 30); c.globalAlpha = 1;
}
function frostHare(c, t, o = {}) {
  const hop = o.moving ? Math.abs(Math.sin(t * 9)) * 10 : 0;
  c.fillStyle = 'rgba(20,10,40,.18)'; ell(c, 0, 0, 18, 3.5); c.fill();
  c.save(); c.translate(0, -hop); if (o.face === -1) c.scale(-1, 1);
  ell(c, -2, -14, 16, 12); fs(c, '#fbfdff'); circ(c, -16, -14, 5); fs(c, '#fbfdff', 2);
  circ(c, 12, -24, 10); fs(c, '#fbfdff');
  for (const k of [0, 1]) { ell(c, 8 + k * 6, -44, 4, 13, -0.2 + k * 0.3); fs(c, '#fbfdff', 2); c.fillStyle = '#ffc0d0'; ell(c, 8 + k * 6, -44, 1.8, 8, -0.2 + k * 0.3); c.fill(); }
  circ(c, 16, -26, 2.2); c.fillStyle = INK; c.fill(); circ(c, 21, -22, 2); c.fillStyle = '#ff8fb8'; c.fill();
  c.restore();
}
function frostGondola(c, x, y, t, o = {}) {
  // y = cabin floor (where feet stand). Cable grip ~205 above.
  c.save(); c.translate(x, y);
  const sw = o.swing || 0; c.rotate(sw);
  c.lineWidth = 7; c.strokeStyle = INK; c.beginPath(); c.moveTo(0, -150); c.lineTo(0, -200); c.stroke(); c.lineWidth = 4; c.strokeStyle = '#7c8aa8'; c.stroke();
  c.lineWidth = 6; c.strokeStyle = INK; c.beginPath(); c.moveTo(-50, -150); c.quadraticCurveTo(0, -176, 50, -150); c.stroke(); c.lineWidth = 3; c.strokeStyle = '#7c8aa8'; c.stroke();
  // grip
  rr(c, -20, -216, 40, 22, 8); fs(c, '#5c6984', 2.5); circ(c, -10, -210, 6); fs(c, '#b7c3d8', 2); circ(c, 10, -210, 6); fs(c, '#b7c3d8', 2);
  if (o.frozen) { c.beginPath(); c.moveTo(-34, -194); c.lineTo(-26, -234); c.lineTo(-4, -244); c.lineTo(22, -238); c.lineTo(36, -206); c.lineTo(26, -188); c.lineTo(-20, -186); c.closePath(); c.fillStyle = 'rgba(200,240,255,.85)'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke(); c.fillStyle = '#fff'; c.fillRect(-18, -230, 3, 20); c.fillRect(12, -224, 3, 12); frostIcicles(c, -26, 28, -188, 3, 16); }
  if (!o.front) {
    rr(c, -70, -150, 140, 160, 18); fs(c, o.col || '#e8524a', 3);
    rr(c, -62, -132, 124, 70, 10); fs(c, '#2a3550', 2.5);
    c.fillStyle = 'rgba(255,214,140,.25)'; rr(c, -58, -128, 116, 62, 8); c.fill();
    rr(c, -40, -140, 80, 6, 3); c.fillStyle = 'rgba(255,240,200,.9)'; c.fill();
  } else {
    // front frame only: window bars, door stripe and roof (drawn over the player)
    c.lineWidth = 3; c.strokeStyle = INK;
    rr(c, -70, -150, 140, 160, 18); c.stroke();
    c.fillStyle = o.col || '#e8524a';
    c.fillRect(-70, -60, 140, 70); c.strokeRect(-70, -60, 140, 70);
    c.fillStyle = 'rgba(190,230,255,.18)'; c.fillRect(-62, -132, 124, 70);
    c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.moveTo(-52, -128); c.lineTo(-36, -128); c.lineTo(-56, -70); c.lineTo(-60, -70); c.closePath(); c.fill();
    c.fillStyle = shade(o.col || '#e8524a', -0.25); c.fillRect(-70, -40, 140, 8);
    c.fillStyle = '#fff3d6'; c.fillRect(-70, -52, 140, 4);
    frostRivets(c, -62, 62, -56, 14); frostRivets(c, -62, 62, 2, 14);
    rr(c, -76, -160, 152, 20, 9); fs(c, shade(o.col || '#e8524a', 0.15), 3);
    frostSnowCap(c, -64, 64, -162, 8, 7);
    frostText(c, o.label || 'NO. 7', 0, -16, 13, '#fff3d6');
  }
  c.restore();
}
function frostFishVane(c, x, y, t, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -60); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2.5; c.strokeStyle = '#7c8aa8'; c.stroke();
  c.beginPath(); c.moveTo(-14, -34); c.lineTo(14, -34); c.moveTo(0, -48); c.lineTo(0, -20); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
  frostText(c, 'N', 0, -14, 9, INK);
  c.save(); c.translate(0, -66); c.scale(Math.cos(t * 0.8 + x * 0.01) * 0.25 + 0.95, 1);
  c.beginPath(); c.moveTo(-26, 0); c.quadraticCurveTo(-2, -16, 18, 0); c.quadraticCurveTo(-2, 16, -26, 0); c.closePath(); fs(c, '#ffd25a', 2.5);
  c.beginPath(); c.moveTo(18, 0); c.lineTo(32, -12); c.lineTo(32, 12); c.closePath(); fs(c, '#ffd25a', 2.5);
  circ(c, -14, -2, 2.4); c.fillStyle = INK; c.fill();
  c.restore(); c.restore();
}

// ============================================================
// Items
// ============================================================
Object.assign(ITEMS, {
  frost_brush: { name: 'Yak Brush', desc: 'A stiff wooden brush with a label: “PROPERTY OF BUTTERHORN. DO NOT USE ON PENGUINS.”', icon(c) { rr(c, 8, 26, 34, 18, 6); fs(c, '#c98a5a'); c.fillStyle = INK; for (let x = 12; x < 40; x += 5) c.fillRect(x, 44, 2, 10); rr(c, 40, 30, 18, 10, 4); fs(c, '#a0623d'); } },
  frost_pail: { name: 'Empty Milk Pail', desc: 'Hettie’s dented milk pail. Butterhorn the yak gives the creamiest milk on the mountain, when she’s in the mood.', icon(c) { c.beginPath(); c.moveTo(14, 22); c.lineTo(50, 22); c.lineTo(44, 56); c.lineTo(20, 56); c.closePath(); fs(c, '#b7c3d8'); c.beginPath(); c.arc(32, 22, 18, Math.PI, 0); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); ell(c, 32, 22, 18, 5); fs(c, '#5c6984', 2); } },
  frost_milk: { name: 'Pail of Yak Milk', desc: 'Warm, creamy and smells faintly of hay. Step one of Avalanche Cocoa.', icon(c) { c.beginPath(); c.moveTo(14, 22); c.lineTo(50, 22); c.lineTo(44, 56); c.lineTo(20, 56); c.closePath(); fs(c, '#b7c3d8'); c.beginPath(); c.arc(32, 22, 18, Math.PI, 0); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); ell(c, 32, 22, 18, 5); fs(c, '#fffaf0', 2); } },
  frost_slip: { name: 'Parcel Slip', desc: 'A pink slip from the Penguin Post: “A parcel awaits H. Hearth. Present this slip.”', read: { title: 'Penguin Post — Parcel Slip', style: 'letter', text: '*A PARCEL AWAITS:* H. Hearth, The Toasty Mitten.\n*CONTENTS:* Marshmallows (jumbo, 1 sack).\n*STORED:* Top shelf. Unfortunately.\nPresent this slip to the Postmaster. No slip, no parcel. We are very serious birds.' }, icon(c) { rr(c, 10, 14, 44, 36, 3); fs(c, '#ffc9dc'); c.fillStyle = 'rgba(34,28,53,.5)'; for (let i = 0; i < 4; i++) c.fillRect(16, 22 + i * 7, 26 - (i % 2) * 8, 3); circ(c, 46, 40, 6); fs(c, '#4a7bd8', 1.5); } },
  frost_parcel: { name: 'Marshmallow Parcel', desc: 'A squishy sack of jumbo marshmallows addressed to H. Hearth. It squeaks when you squeeze it.', icon(c) { rr(c, 10, 18, 44, 36, 6); fs(c, '#d9b48a'); c.fillStyle = '#7a4527'; c.fillRect(30, 18, 4, 36); c.fillRect(10, 34, 44, 4); for (const [x, y] of [[20, 12], [32, 9], [44, 13]]) { rr(c, x - 6, y - 5, 12, 10, 4); fs(c, '#fff', 1.5); } } },
  frost_mint: { name: 'Snowmint Sprig', desc: 'A frosty-blue herb that only grows by warm vents. Smells like a cold breeze that tells good jokes.', icon(c) { c.beginPath(); c.moveTo(32, 58); c.quadraticCurveTo(30, 34, 34, 10); c.lineWidth = 3; c.strokeStyle = '#3e8a6a'; c.stroke(); for (const [x, y, a] of [[24, 40, -0.6], [42, 32, 0.6], [26, 22, -0.5], [40, 16, 0.5]]) { ell(c, x, y, 10, 5, a); fs(c, '#7fe0d0', 2); } } },
  frost_recipe: { name: 'Hettie’s Recipe Card', desc: 'The famous Avalanche Cocoa recipe. Hettie says to follow it to the letter.', read: () => frostRecipeNote(), icon(c) { rr(c, 8, 12, 48, 40, 3); fs(c, '#fff8ea'); c.fillStyle = '#e8524a'; c.fillRect(8, 12, 48, 7); c.fillStyle = 'rgba(34,28,53,.45)'; for (let i = 0; i < 4; i++) c.fillRect(14, 26 + i * 6, 34 - (i % 2) * 10, 2.5); c.fillStyle = 'rgba(120,70,40,.4)'; circ(c, 44, 44, 5); c.fill(); } },
  frost_cocoa: { name: 'Mug of Avalanche Cocoa', desc: 'Steaming, chocolatey, topped with a mountain of marshmallows. It will freeze solid on the way up the mountain unless you keep it hot.', icon(c, t) { rr(c, 12, 22, 34, 34, 6); fs(c, '#7a5ac8'); c.beginPath(); c.arc(46, 38, 9, -1.2, 1.2); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(); ell(c, 29, 22, 17, 5); fs(c, '#6a3a22', 2); for (const x of [22, 30, 37]) { rr(c, x - 5, 13, 10, 9, 3); fs(c, '#fff', 1.5); } c.fillStyle = 'rgba(255,255,255,.7)'; circ(c, 26, 7, 3); c.fill(); circ(c, 33, 3, 2); c.fill(); } },
  frost_thermos: { name: 'Self-Warming Thermos', desc: 'The Crag Mark II. “Keeps anything hot for a week. A fortnight if you sing to it.” It’s empty.', icon(c) { rr(c, 20, 10, 24, 46, 8); fs(c, '#4fb06a'); rr(c, 18, 6, 28, 10, 4); fs(c, '#3a3350', 2); c.fillStyle = '#fff3d6'; c.fillRect(20, 28, 24, 6); } },
  frost_hotcocoa: { name: 'Thermos of Hot Cocoa', desc: 'Avalanche Cocoa, sealed in a self-warming thermos. Still piping hot. Exactly what a freezing yeti needs.', icon(c, t) { rr(c, 20, 10, 24, 46, 8); fs(c, '#4fb06a'); rr(c, 18, 6, 28, 10, 4); fs(c, '#3a3350', 2); c.fillStyle = '#6a3a22'; c.fillRect(20, 28, 24, 6); c.fillStyle = 'rgba(255,255,255,.75)'; circ(c, 32 + Math.sin(t * 3) * 3, 2, 3); c.fill(); } },
  frost_pick: { name: 'Rumbleton’s Ice Pick', desc: 'A small, sharp ice pick. Rumbleton uses it to pick ice out of his fur. And, he admits, his teeth.', icon(c) { c.beginPath(); c.moveTo(14, 52); c.lineTo(42, 20); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); c.lineWidth = 4.5; c.strokeStyle = '#a0623d'; c.stroke(); c.beginPath(); c.moveTo(30, 10); c.quadraticCurveTo(46, 12, 56, 30); c.lineTo(48, 26); c.quadraticCurveTo(44, 20, 36, 18); c.closePath(); fs(c, '#b7c3d8', 2.5); } },
  frost_key: { name: 'Gondola Key', desc: 'A heavy brass key on a red tag: “CABLE CAR. DO NOT LOSE. — Ziggy.” He lost it.', icon(c) { circ(c, 20, 30, 12); fs(c, '#e0b04e'); circ(c, 20, 30, 5); fs(c, '#3a3350', 2); rr(c, 30, 26, 26, 8, 2); fs(c, '#e0b04e'); rr(c, 46, 34, 4, 8, 1); fs(c, '#e0b04e', 2); rr(c, 52, 34, 4, 6, 1); fs(c, '#e0b04e', 2); rr(c, 6, 40, 14, 14, 2); fs(c, '#e8524a', 2); } },
  frost_wheel: { name: 'Valve Wheel', desc: 'A brass valve wheel, slightly nibbled. It fits a steam valve.', icon(c) { circ(c, 32, 32, 20); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); c.lineWidth = 5; c.strokeStyle = '#e0b04e'; c.stroke(); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4; c.beginPath(); c.moveTo(32, 32); c.lineTo(32 + Math.cos(a) * 18, 32 + Math.sin(a) * 18); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#e0b04e'; c.stroke(); } circ(c, 32, 32, 6); fs(c, '#c98a3a', 2); } },
  frost_page: { name: 'Perfect Day Page', desc: 'A page torn from the Professor’s notebook: his settings for a perfect day.', read: () => frostPageNote(), icon(c) { rr(c, 12, 8, 40, 50, 3); fs(c, '#fdf3d8'); c.fillStyle = 'rgba(34,28,53,.45)'; for (let i = 0; i < 5; i++) c.fillRect(18, 18 + i * 7, 28 - (i % 2) * 8, 2.5); c.fillStyle = '#ffd25a'; circ(c, 42, 48, 6); c.fill(); } },
  frost_crystal: { name: 'Tuning Crystal', desc: 'Nimbus’s tuning crystal. It hums a little note when you hold it.', icon(c, t) { c.save(); c.translate(32, 34); frostCrystalGem(c, 0, 0, t, 1.2); c.restore(); } },
  frost_hat: { name: 'Sir Frostington’s Top Hat', desc: 'A dapper black top hat with a red band. The blizzard blew it a long way from its snowman.', icon(c) { rr(c, 8, 42, 48, 8, 3); fs(c, '#2a2440'); rr(c, 16, 12, 32, 32, 3); fs(c, '#2a2440'); c.fillStyle = '#e8524a'; c.fillRect(16, 34, 32, 6); } },
  frost_letter_bodil: { name: 'Letter for Bodil Crag', desc: 'A windblown letter. Return address: “Climbing Club of the Lowlands.” Deliver it to Bodil at the gear shop.', icon(c) { frostEnvelope(c, '#e8524a'); } },
  frost_letter_ziggy: { name: 'Letter for Ziggy', desc: 'A windblown letter with music notes doodled all over it. For Ziggy at the cable car station.', icon(c) { frostEnvelope(c, '#62c6c9'); } },
  frost_letter_rumble: { name: 'Letter for Rumbleton', desc: 'A big envelope addressed in very big, careful letters: “TO MY RUMBLE-BEAR.” For Rumbleton the yeti.', icon(c) { frostEnvelope(c, '#ff8fb8'); } },
  frost_goldmallow: { name: 'Golden Marshmallow', desc: 'Hettie’s legendary lucky marshmallow, hidden in the rafters years ago. Too pretty to eat. (A secret!)', icon(c) { rr(c, 16, 18, 32, 28, 10); fs(c, '#ffd25a'); c.fillStyle = 'rgba(255,255,255,.6)'; ell(c, 26, 26, 6, 3); c.fill(); c.fillStyle = '#fff'; star(c, 48, 16, 6, 2); c.fill(); } },
  frost_globe: { name: 'Tiny Snow Globe', desc: 'A snow globe with a tiny Frostgear Peak inside. Shake it and it snows. Obviously. (A secret!)', icon(c, t) { rr(c, 16, 46, 32, 12, 4); fs(c, '#a0623d'); circ(c, 32, 32, 18); fs(c, 'rgba(200,235,255,.8)'); c.beginPath(); c.moveTo(20, 42); c.lineTo(32, 24); c.lineTo(44, 42); c.closePath(); fs(c, '#fff', 1.5); c.fillStyle = '#fff'; for (let i = 0; i < 6; i++) { circ(c, 22 + hash(i) * 20, 20 + frostMod(hash(i + 2) * 24 + t * 8, 24), 1.5); c.fill(); } } },
});
function frostEnvelope(c, stampCol) {
  c.save(); c.translate(32, 32); c.rotate(-0.12);
  rr(c, -24, -16, 48, 32, 3); fs(c, '#fff8ea');
  c.beginPath(); c.moveTo(-24, -16); c.lineTo(0, 2); c.lineTo(24, -16); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  rr(c, 10, -12, 10, 10, 1); fs(c, stampCol, 1.5);
  c.restore();
}
recipe('frost_cocoa', 'frost_thermos', 'frost_hotcocoa', 'You pour the Avalanche Cocoa into the Self-Warming Thermos and screw the lid on tight. It hums happily. It will stay hot all the way up the mountain.');
function frostRecipeNote() {
  return { title: 'Hettie’s Avalanche Cocoa', style: 'letter', text: '*1.* Pour in one pail of fresh yak milk.\n*2.* Warm it gently. The flame should match the number of chimney pots on my roof. (Any hotter and you’ll scorch it. Any cooler and it’s just sad milk.)\n*3.* Stir three times. Not two. Not four. Three.\n*4.* Add the cocoa, *then* the snowmint. Never the other way round. My mother would faint.\n*5.* Marshmallows go on top, last of all.\n— H. Hearth' };
}
function frostPageNote() {
  return { title: 'A Perfect Day (settings)', style: 'paper', text: 'My notes for tuning Nimbus to a perfect day. Write it down this time, Ambrose!\n*BREEZE:* one notch for every fish-vane spinning on my station roof.\n*WARMTH:* the same as Hettie’s cocoa flame. (She never tells anyone. I peeked.)\n*SKY:* the colour of my very favourite scarf, obviously.\n— Prof. A. Thistlecog' };
}

// ============================================================
// Goal + quests
// ============================================================
function frostCocoaMissing() {
  const m = [];
  if (!has('frost_milk') && !F('frost_cocoa_made')) m.push('yak milk (Butterhorn)');
  if (!has('frost_parcel') && !F('frost_cocoa_made')) m.push('the marshmallow parcel (Penguin Post)');
  if (!has('frost_mint') && !F('frost_cocoa_made')) m.push('snowmint (by the warm vent on the trail)');
  return m;
}
function frostGoal() {
  if (!F('frost_met_prof')) return 'Say hello to Professor Thistlecog at Base Camp.';
  if (!F('frost_saw_yeti')) return 'Climb the Switchback Trail (right of Base Camp) up to the pass.';
  if (!F('frost_yeti_warm')) {
    if (has('frost_hotcocoa')) return 'Use the thermos of hot cocoa on Rumbleton the yeti in the pass.';
    if (has('frost_cocoa')) return 'Cocoa freezes fast up here! Get a thermos from Crag’s gear shop and combine it with the cocoa.';
    if (!F('frost_cocoa_asked')) return 'Rumbleton is freezing. Ask Hettie at the Toasty Mitten lodge about hot cocoa.';
    const m = frostCocoaMissing();
    if (m.length) return 'Gather the cocoa ingredients: ' + m.join(', ') + '.';
    return 'Make Avalanche Cocoa at Hettie’s stove. Follow her recipe card exactly.';
  }
  if (!F('frost_cable_on')) {
    if (!F('frost_met_ziggy')) return 'Head past Rumbleton to the cable car station.';
    if (!has('frost_key') && !F('frost_panel_open')) return 'Ziggy dropped the Gondola Key in the ice cave (entrance in the pass). Slide the ice blocks to reach it.';
    if (!F('frost_panel_open')) return 'Use the Gondola Key on the cable car control panel.';
    return 'Start the cable car. The startup rhyme is on the station wall.';
  }
  if (!F('frost_ride_done')) return F('frost_grip_frozen') ? 'Flurry froze the cable grip! Use Rumbleton’s ice pick on it.' : 'Board the gondola and ride up to the weather station.';
  if (!F('frost_door_thawed')) {
    if (!F('frost_boiler_on')) return 'Find the missing valve wheel and use it on the boiler in the Boiler Hall.';
    return 'Rotate the pipes at the steam junction to send steam to the frozen door. No leaks!';
  }
  if (!F('frost_met_nimbus')) return 'Climb the gear shaft up to Nimbus’s control room.';
  if (!F('frost_boss')) return 'Stop Flurry on the station roof. Open a steam valve when Flurry swoops low over it.';
  if (!F('frost_crystal_in')) return 'Put the tuning crystal back into Nimbus’s chest.';
  if (!F('frost_clear')) return 'Tune Nimbus to a perfect day at the console. The Professor’s notebook page has the settings.';
  return 'Frostgear Peak has blue skies again! Explore, finish side quests and hunt for secrets.';
}
function frostQuests() {
  const lettersFound = ['frost_letter_bodil', 'frost_letter_ziggy', 'frost_letter_rumble'].filter((k) => F(k + '_done')).length;
  return [
    { name: 'Meet the Professor', done: F('frost_met_prof'), hint: 'He’s at Base Camp, near the Kitefish.' },
    { name: 'Warm up Rumbleton the yeti', done: F('frost_yeti_warm'), hint: 'He’s blocking the pass. He mentioned cocoa.' },
    { name: 'Make Avalanche Cocoa', done: F('frost_cocoa_made'), hint: F('frost_cocoa_asked') ? 'Milk, marshmallows, snowmint. Then Hettie’s stove.' : 'Hettie at the lodge makes the best cocoa.' },
    { name: 'Get the cable car running', done: F('frost_cable_on'), hint: 'Ziggy at the cable car station needs his key.' },
    { name: 'Reach the weather station', done: F('frost_ride_done'), hint: 'Ride the gondola.' },
    { name: 'Thaw the station door', done: F('frost_door_thawed'), hint: 'Boiler first, then the pipes.' },
    { name: 'Stop Flurry', done: F('frost_boss'), hint: 'Steam valves on the roof.' },
    { name: 'Tune Nimbus to a perfect day', done: F('frost_clear'), hint: 'Crystal in, then the console.' },
    { name: 'Side quest: Lost letters', done: F('frost_letters_done'), hint: F('frost_letters_asked') ? `The blizzard scattered 3 letters. Delivered ${lettersFound} of 3.` : 'Postmaster Waddleworth looks flustered.' },
    { name: 'Side quest: Sir Frostington’s hat', done: F('frost_snowman_done'), hint: F('frost_tilly_asked') ? 'The wind blew his top hat up the trail.' : 'Minna is building a snowman at Base Camp.' },
    { name: 'Side quest: Butterhorn’s bad hair day', done: F('frost_yak_brushed'), hint: 'A grumpy, matted yak needs a good brush.' },
  ];
}

// ============================================================
// BASE CAMP
// ============================================================
function frostRoofY(x0, top, w, px) { const half = w / 2 + 40; const d = Math.abs(px - (x0 + w / 2)); return top - 120 + (d / half) * 130; }
function frostLodgeExt(c, x, gy) {
  const w = 400, h = 210, top = gy - h;
  // chimneys first (behind roof): exactly three, each with one clay chimney pot
  for (const px of [x + 80, x + 210, x + 330]) {
    const ry = frostRoofY(x, top, w, px);
    rr(c, px - 18, ry - 62, 36, 72, 3); fs(c, '#9a8f9e');
    frostStones(c, px - 17, ry - 61, 34, 70, '#a49aa6', 12);
    c.fillStyle = 'rgba(40,30,60,.25)'; c.fillRect(px + 6, ry - 61, 11, 70);
    rr(c, px - 18, ry - 62, 36, 72, 3); fs(c, null);
    rr(c, px - 23, ry - 72, 46, 12, 3); fs(c, '#7d7388');
    c.beginPath(); c.moveTo(px - 11, ry - 72); c.lineTo(px - 9, ry - 90); c.lineTo(px + 9, ry - 90); c.lineTo(px + 11, ry - 72); c.closePath(); fs(c, '#c8694a');
    rr(c, px - 12, ry - 95, 24, 7, 3); fs(c, '#a9553c', 2);
    c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(px - 7, ry - 88, 3, 14);
    frostSnowCap(c, px - 21, px + 21, ry - 73, 7, px);
  }
  // wall: logs, corner log-ends, stone foundation
  frostLogWall(c, x, x + w, top, gy - 26, '#a8683e');
  rr(c, x, top, w, h - 26, 2); fs(c, null);
  frostLogEnds(c, x - 2, top, gy - 28); frostLogEnds(c, x + w + 2, top, gy - 28);
  rr(c, x - 8, gy - 30, w + 16, 30, 4); fs(c, '#a7a3c4'); frostStones(c, x - 7, gy - 29, w + 14, 29, '#a29db8', 14); rr(c, x - 8, gy - 30, w + 16, 30, 4); fs(c, null);
  // shadow under the eaves
  c.fillStyle = vgrad(c, top, top + 50, ['rgba(40,20,40,.45)', 'rgba(40,20,40,0)']); c.fillRect(x, top, w, 50);
  // windows with shutters + flower boxes full of snow
  for (const wx of [x + 34, x + w - 114]) {
    for (const k of [-1, 1]) { const sx = k < 0 ? wx - 22 : wx + 84; rr(c, sx, top + 52, 18, 72, 3); fs(c, '#3f8a62', 2); c.strokeStyle = 'rgba(20,50,30,.5)'; c.lineWidth = 1.5; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(sx + 3, top + 62 + i * 16); c.lineTo(sx + 15, top + 58 + i * 16); c.stroke(); } }
    frostWarmWindow(c, wx, top + 56, 80, 64);
    rr(c, wx - 4, top + 128, 88, 16, 3); fs(c, '#8a4a2e', 2); frostSnowCap(c, wx - 2, wx + 82, top + 128, 8, wx + 3);
    for (let i = 0; i < 5; i++) { c.fillStyle = '#e8524a'; circ(c, wx + 8 + i * 17, top + 125, 3); c.fill(); }
  }
  // porch posts holding the awning
  for (const px of [x + 122, x + 274]) { rr(c, px - 5, top + 66, 10, h - 92, 3); fs(c, '#7a4527', 2); frostSnowCap(c, px - 4, px + 4, gy - 30, 4, px); }
  // door: planks, iron straps, a wreath
  rr(c, x + w / 2 - 40, gy - 140, 80, 114, 8); fs(c, '#6a3a22', 2.5);
  door(c, x + w / 2 - 32, gy - 26, 64, 104, '#3f9f6a');
  c.save(); c.beginPath(); c.moveTo(x + w / 2 - 32, gy - 26); c.lineTo(x + w / 2 - 32, gy - 98); c.arc(x + w / 2, gy - 98, 32, Math.PI, 0); c.lineTo(x + w / 2 + 32, gy - 26); c.closePath(); c.clip();
  c.strokeStyle = 'rgba(20,60,35,.45)'; c.lineWidth = 2; for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(x + w / 2 - 32 + i * 13, gy - 140); c.lineTo(x + w / 2 - 32 + i * 13, gy - 26); c.stroke(); }
  c.fillStyle = '#3a3350'; for (const yy of [gy - 90, gy - 46]) { c.fillRect(x + w / 2 - 32, yy, 30, 5); circ(c, x + w / 2 - 6, yy + 2.5, 3); c.fill(); }
  c.restore();
  c.beginPath(); c.arc(x + w / 2, gy - 100, 15, 0, TAU); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); c.lineWidth = 7; c.strokeStyle = '#2f7a4a'; c.stroke();
  for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; c.fillStyle = i % 3 ? '#4faa6a' : '#e8524a'; circ(c, x + w / 2 + Math.cos(a) * 15, gy - 100 + Math.sin(a) * 15, i % 3 ? 2.6 : 2.2); c.fill(); }
  c.beginPath(); c.moveTo(x + w / 2, gy - 86); c.lineTo(x + w / 2 - 8, gy - 74); c.lineTo(x + w / 2 - 2, gy - 82); c.lineTo(x + w / 2 + 2, gy - 82); c.lineTo(x + w / 2 + 8, gy - 74); c.closePath(); fs(c, '#e8524a', 1.5);
  rr(c, x + w / 2 - 46, gy - 26, 92, 8, 3); fs(c, '#b3afc8', 2);
  // roof: shingles under a thick blanket of snow
  const roof = () => { c.beginPath(); c.moveTo(x - 40, top + 10); c.lineTo(x + w / 2, top - 120); c.lineTo(x + w + 40, top + 10); c.closePath(); };
  roof(); fs(c, '#8a3a3a', 3);
  frostShingles(c, roof, x - 40, top - 120, x + w + 40, top + 10, '#94403e', 24, 13);
  roof(); fs(c, null, 3);
  // snow blanket: thick along both slopes, scalloped where it thins out
  c.beginPath(); c.moveTo(x - 48, top + 4); c.lineTo(x + w / 2, top - 130); c.lineTo(x + w + 48, top + 4); c.lineTo(x + w + 30, top + 16);
  { const ax = x + w / 2, ay = top - 84, n = 9;
    for (let i = 1; i <= n; i++) { const k = 1 - i / n, px = lerp(ax, x + w + 30, k), py = lerp(ay, top + 16, k), qx = lerp(ax, x + w + 30, k + 0.5 / n), qy = lerp(ay, top + 16, k + 0.5 / n); c.quadraticCurveTo(qx - 6, qy + 10 + hash(i) * 8, px, py); }
    for (let i = 1; i <= n; i++) { const k = i / n, px = lerp(ax, x - 30, k), py = lerp(ay, top + 16, k), qx = lerp(ax, x - 30, k - 0.5 / n), qy = lerp(ay, top + 16, k - 0.5 / n); c.quadraticCurveTo(qx + 6, qy + 10 + hash(i + 9) * 8, px, py); } }
  c.closePath(); fs(c, '#fbfdff', 2.5);
  c.fillStyle = 'rgba(150,180,225,.4)'; c.beginPath(); c.moveTo(x + w / 2, top - 84); c.lineTo(x + w + 30, top + 16); c.lineTo(x + w + 18, top + 16); c.lineTo(x + w / 2, top - 70); c.lineTo(x - 18, top + 16); c.lineTo(x - 30, top + 16); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.95)'; c.beginPath(); c.moveTo(x - 40, top + 2); c.lineTo(x + w / 2, top - 126); c.lineTo(x + w / 2 - 6, top - 112); c.lineTo(x - 26, top + 6); c.fill();
  frostIcicles(c, x - 30, x + 80, top + 12, 1, 26); frostIcicles(c, x + w - 80, x + w + 30, top + 12, 2, 26);
  // gable sign on chains
  c.strokeStyle = '#3a3350'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + w / 2 - 90, top - 64); c.lineTo(x + w / 2 - 86, top - 40); c.moveTo(x + w / 2 + 90, top - 64); c.lineTo(x + w / 2 + 86, top - 40); c.stroke();
  rr(c, x + w / 2 - 110, top - 40, 220, 36, 10); fs(c, '#ffe7a0', 3);
  rr(c, x + w / 2 - 104, top - 35, 208, 26, 7); c.lineWidth = 1.5; c.strokeStyle = 'rgba(160,100,40,.5)'; c.stroke();
  frostText(c, 'The Toasty Mitten', x + w / 2 + 12, top - 21, 18);
  c.save(); c.translate(x + w / 2 - 92, top - 22); rr(c, -9, -9, 16, 18, 6); fs(c, '#e8524a', 2); rr(c, 4, -6, 7, 10, 3); fs(c, '#e8524a', 2); c.fillStyle = '#fff3d6'; c.fillRect(-9, 4, 16, 4); c.restore();
  frostSnowCap(c, x + w / 2 - 106, x + w / 2 + 106, top - 41, 7, 5);
  // woodpile under a little lean-to, a snowy bench and skis
  const wx0 = x + w + 14;
  c.beginPath(); c.moveTo(wx0 - 4, gy - 70); c.lineTo(wx0 + 58, gy - 58); c.lineTo(wx0 + 58, gy - 52); c.lineTo(wx0 - 4, gy - 62); c.closePath(); fs(c, '#6a3a22', 2);
  frostSnowCap(c, wx0 - 4, wx0 + 58, gy - 66, 6, 8);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - (r === 2 ? 1 : 0); i++) { const lx = wx0 + 8 + i * 13 + (r % 2) * 6, ly = gy - 9 - r * 13; circ(c, lx, ly, 7); fs(c, '#d9a56a', 1.8); c.strokeStyle = 'rgba(122,69,39,.6)'; c.lineWidth = 1; c.beginPath(); c.arc(lx, ly, 3.5, 0, TAU); c.stroke(); }
  frostSnowCap(c, wx0 + 6, wx0 + 52, gy - 40, 5, 4);
  for (const [sx, col, a] of [[x + 118, '#4a7bd8', -0.08], [x + 128, '#ffd25a', -0.03]]) { c.save(); c.translate(sx, gy - 28); c.rotate(a); rr(c, -4, -96, 8, 98, 4); fs(c, col, 2); c.restore(); }
  rr(c, x + 18, gy - 52, 70, 8, 3); fs(c, '#8a5a35', 2); for (const lx of [x + 24, x + 78]) { rr(c, lx, gy - 46, 6, 18, 2); fs(c, '#6a3a22', 1.5); } frostSnowCap(c, x + 18, x + 88, gy - 53, 6, 3);
}
function frostLodgeLive(c, x, gy) {
  const w = 400, top = gy - 210;
  for (const px of [x + 80, x + 210, x + 330]) frostSmoke(c, px, frostRoofY(x, top, w, px) - 100, 6);
  for (const wx of [x + 34, x + w - 114]) frostGlow(c, wx + 40, top + 88, 90, '255,200,110', 0.18 * frostFlick(wx));
  frostLantern(c, x + w / 2 - 50, gy - 120, true, 1); frostLantern(c, x + w / 2 + 50, gy - 120, true, 2);
}
function frostWarmWindow(c, x, y, w, h) {
  const g = c.createRadialGradient(x + w / 2, y + h / 2, 0, x + w / 2, y + h / 2, w); g.addColorStop(0, 'rgba(255,214,120,.35)'); g.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = g; circ(c, x + w / 2, y + h / 2, w); c.fill();
  rr(c, x - 5, y - 5, w + 10, h + 10, 8); fs(c, '#7a4527', 2);
  rr(c, x, y, w, h, 6); c.save(); c.clip();
  c.fillStyle = vgrad(c, y, y + h, ['#ffe3a0', '#ffc76a', '#f0a050']); c.fillRect(x, y, w, h);
  frostGlow(c, x + w * 0.65, y + h * 0.35, w * 0.5, '255,250,220', 0.7);
  // inside: a shelf with mugs, a hanging lamp, a little plant
  c.fillStyle = 'rgba(150,80,40,.5)'; c.fillRect(x, y + h * 0.62, w, 4);
  for (let i = 0; i < 3; i++) { rr(c, x + 8 + i * 12, y + h * 0.62 - 10, 8, 10, 2); c.fill(); }
  c.beginPath(); c.moveTo(x + w * 0.7, y); c.lineTo(x + w * 0.7, y + h * 0.18); c.lineWidth = 1.5; c.strokeStyle = 'rgba(120,60,30,.6)'; c.stroke(); c.fillStyle = 'rgba(255,255,230,.95)'; circ(c, x + w * 0.7, y + h * 0.24, 5); c.fill();
  c.fillStyle = 'rgba(70,110,60,.55)'; ell(c, x + w * 0.82, y + h * 0.82, 8, 6); c.fill(); rr(c, x + w * 0.78, y + h * 0.84, 9, 9, 2); c.fillStyle = 'rgba(150,70,40,.6)'; c.fill();
  // curtains
  c.fillStyle = '#c0504a'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w * 0.2, y); c.quadraticCurveTo(x + w * 0.1, y + h * 0.5, x + w * 0.16, y + h); c.lineTo(x, y + h); c.fill();
  c.beginPath(); c.moveTo(x + w, y); c.lineTo(x + w * 0.8, y); c.quadraticCurveTo(x + w * 0.9, y + h * 0.5, x + w * 0.84, y + h); c.lineTo(x + w, y + h); c.fill();
  c.fillStyle = 'rgba(255,255,255,.35)'; for (const cx of [x + 5, x + w - 9]) { c.fillRect(cx, y + 4, 3, h - 8); }
  c.fillStyle = 'rgba(255,255,255,.75)'; for (const [cx, cy] of [[x, y], [x + w, y]]) { ell(c, cx, cy, w * 0.18, h * 0.16); c.fill(); }
  c.restore();
  rr(c, x, y, w, h, 6); fs(c, null, 5, '#7a4527'); rr(c, x, y, w, h, 6); fs(c, null, 2);
  c.strokeStyle = '#7a4527'; c.lineWidth = 4; c.beginPath(); c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y + h); c.moveTo(x, y + h / 2); c.lineTo(x + w, y + h / 2); c.stroke();
  frostSnowCap(c, x - 4, x + w + 4, y - 4, 7, x + 9);
}
function frostGearExt(c, x, gy) {
  const w = 340;
  // A-frame: shingled roof sides, planked gable, heavy snow
  const roofP = () => { c.beginPath(); c.moveTo(x - 20, gy - 30); c.lineTo(x + w / 2, gy - 310); c.lineTo(x + w + 20, gy - 30); c.closePath(); };
  roofP(); fs(c, '#4a6a8a', 3); frostShingles(c, roofP, x - 20, gy - 310, x + w + 20, gy - 30, '#4f6f90', 22, 14); roofP(); fs(c, null, 3);
  const gab = () => { c.beginPath(); c.moveTo(x + 24, gy); c.lineTo(x + w / 2, gy - 268); c.lineTo(x + w - 24, gy); c.closePath(); };
  gab(); fs(c, '#e9c98a', 3);
  c.save(); gab(); c.clip(); frostPlankWall(c, x + 20, x + w - 20, gy - 280, gy, '#e3c184', 22);
  c.fillStyle = vgrad(c, gy - 280, gy - 160, ['rgba(60,30,40,.35)', 'rgba(60,30,40,0)']); c.fillRect(x, gy - 280, w, 120); c.restore();
  gab(); fs(c, null, 3);
  // roof edge snow + icicles
  c.beginPath(); c.moveTo(x - 28, gy - 22); c.lineTo(x + w / 2, gy - 322); c.lineTo(x + w + 28, gy - 22); c.lineTo(x + w + 14, gy - 16); c.lineTo(x + w / 2, gy - 296); c.lineTo(x - 14, gy - 16); c.closePath(); fs(c, '#fbfdff', 2.5);
  c.fillStyle = 'rgba(150,180,225,.45)'; c.beginPath(); c.moveTo(x - 14, gy - 16); c.lineTo(x + w / 2, gy - 296); c.lineTo(x + w + 14, gy - 16); c.lineTo(x + w + 6, gy - 14); c.lineTo(x + w / 2, gy - 288); c.lineTo(x - 6, gy - 14); c.closePath(); c.fill();
  c.fillStyle = '#fbfdff'; for (let i = 0; i < 6; i++) { const k = 0.15 + i * 0.13; for (const s of [-1, 1]) { ell(c, x + w / 2 + s * (w / 2 + 20) * k * 1.0 - s * 4, gy - 310 + 280 * k + 6, 16, 7, s * 0.9); c.fill(); } }
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const k = 0.62 + i * 0.065, ix = x + w / 2 + s * (w / 2 + 14) * k, iy = gy - 300 + 284 * k; frostIcicles(c, ix - 6, ix + 6, iy, i * 3 + s, 18); }
  // display window: lit, with gear inside
  rr(c, x + 38, gy - 146, 102, 92, 8); fs(c, '#7a4527', 2.5);
  rr(c, x + 44, gy - 140, 90, 80, 6); c.save(); c.clip(); c.fillStyle = vgrad(c, gy - 140, gy - 60, ['#ffe7b0', '#f5c27a']); c.fillRect(x + 44, gy - 140, 90, 80);
  frostGlow(c, x + 90, gy - 110, 60, '255,250,220', 0.6);
  c.fillStyle = 'rgba(160,90,40,.35)'; c.fillRect(x + 44, gy - 72, 90, 4);
  rr(c, x + 56, gy - 102, 22, 30, 5); fs(c, '#a0623d', 2); rr(c, x + 54, gy - 80, 28, 8, 3); fs(c, '#3a3350', 2);
  c.beginPath(); c.arc(x + 108, gy - 104, 16, 0, TAU); c.lineWidth = 6; c.strokeStyle = '#e8524a'; c.stroke(); c.lineWidth = 1.5; c.strokeStyle = INK; c.stroke();
  rr(c, x + 96, gy - 84, 26, 12, 3); fs(c, '#4fb06a', 1.5);
  rr(c, x + 70, gy - 136, 40, 14, 3); fs(c, '#fff3d6', 1.5); frostText(c, 'SALE!', x + 90, gy - 129, 9, '#b0405a');
  c.restore();
  rr(c, x + 44, gy - 140, 90, 80, 6); fs(c, null, 2.5); c.strokeStyle = '#7a4527'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 89, gy - 140); c.lineTo(x + 89, gy - 60); c.stroke();
  rr(c, x + 34, gy - 58, 110, 10, 3); fs(c, '#8a5a35', 2); frostSnowCap(c, x + 36, x + 142, gy - 58, 7, 4);
  // door with a lantern bracket
  rr(c, x + w / 2 - 6, gy - 104, 72, 104, 6); fs(c, '#7a4527', 2.5);
  door(c, x + w / 2, gy, 60, 96, '#e8524a');
  c.strokeStyle = 'rgba(120,20,30,.45)'; c.lineWidth = 2; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(x + w / 2 + i * 15, gy - 70); c.lineTo(x + w / 2 + i * 15, gy - 4); c.stroke(); }
  rr(c, x + w / 2 + 8, gy - 64, 44, 18, 3); fs(c, '#fff3d6', 1.5); frostText(c, 'OPEN', x + w / 2 + 30, gy - 55, 10, '#3f9f6a');
  c.beginPath(); c.moveTo(x + w / 2 + 76, gy - 118); c.lineTo(x + w / 2 + 92, gy - 118); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
  // crossed ice axes
  c.save(); c.translate(x + w / 2, gy - 196);
  circ(c, 0, 0, 30); fs(c, '#5a3a2e', 2.5); circ(c, 0, 0, 24); fs(c, '#d9a56a', 2);
  for (const k of [-1, 1]) { c.save(); c.rotate(k * 0.6); c.beginPath(); c.moveTo(0, 36); c.lineTo(0, -34); c.lineWidth = 7; c.strokeStyle = INK; c.stroke(); c.lineWidth = 4; c.strokeStyle = '#a0623d'; c.stroke(); c.beginPath(); c.moveTo(-14, -34); c.quadraticCurveTo(0, -42, 18, -30); c.lineTo(4, -32); c.closePath(); fs(c, '#b7c3d8', 2); c.restore(); }
  c.restore();
  // rope coil + snowshoes on the wall, skis and a sled leaning outside
  c.beginPath(); c.arc(x + 112, gy - 190, 14, 0, TAU); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.lineWidth = 4; c.strokeStyle = '#ffd25a'; c.stroke(); c.lineWidth = 1; c.strokeStyle = '#c98a3a'; c.beginPath(); c.arc(x + 112, gy - 190, 9, 0, TAU); c.stroke();
  for (const [sx, a] of [[x + 226, -0.15], [x + 244, 0.12]]) { c.save(); c.translate(sx, gy - 186); c.rotate(a); ell(c, 0, 0, 9, 20); fs(c, '#7a4527', 2); c.strokeStyle = 'rgba(255,240,210,.7)'; c.lineWidth = 1; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(-8, i * 6); c.lineTo(8, i * 6); c.stroke(); } c.restore(); }
  for (const [sx, col] of [[x + w - 34, '#e8524a'], [x + w - 18, '#ffd25a']]) { c.save(); c.translate(sx, gy); c.rotate(0.12); rr(c, -5, -130, 10, 130, 5); fs(c, col, 2.5); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-2, -122, 2, 100); c.restore(); }
  c.save(); c.translate(x + 12, gy); c.rotate(-0.25); rr(c, -6, -70, 26, 70, 6); fs(c, '#c0504a', 2); c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-8, -72); c.quadraticCurveTo(-14, -80, -4, -82); c.stroke(); for (let i = 0; i < 3; i++) { c.fillStyle = 'rgba(255,240,210,.5)'; c.fillRect(-2, -60 + i * 20, 18, 3); } c.restore();
  rr(c, x + w / 2 - 78, gy - 262, 156, 50, 8); fs(c, '#fff3d6', 3);
  rr(c, x + w / 2 - 72, gy - 256, 144, 38, 6); c.lineWidth = 1.5; c.strokeStyle = 'rgba(176,64,90,.4)'; c.stroke();
  frostText(c, 'CRAG’S CLIMBING', x + w / 2, gy - 246, 13); frostText(c, 'SUPPLY', x + w / 2, gy - 226, 13, '#b0405a');
  frostSnowCap(c, x + w / 2 - 74, x + w / 2 + 74, gy - 263, 6, 2);
}
function frostIglooBlocks(c, cx, gy, R) {
  for (let r = 0; r < 6; r++) {
    const y0 = gy - r * 28, y1 = y0 - 28, rad0 = Math.sqrt(Math.max(0, R * R - (r * 28) ** 2)), rad1 = Math.sqrt(Math.max(0, R * R - ((r + 1) * 28) ** 2));
    const n = Math.max(2, Math.round(rad0 / 30));
    for (let k = 0; k < n * 2; k++) {
      const a0 = (k + (r % 2) * 0.5) / (n * 2), a1 = (k + 1 + (r % 2) * 0.5) / (n * 2);
      if (a1 > 1.001) continue;
      const xa0 = cx - rad0 + a0 * rad0 * 2, xa1 = cx - rad0 + a1 * rad0 * 2, xb0 = cx - rad1 + a0 * rad1 * 2, xb1 = cx - rad1 + a1 * rad1 * 2;
      c.beginPath(); c.moveTo(xa0 + 1.5, y0 - 1.5); c.lineTo(xa1 - 1.5, y0 - 1.5); c.lineTo(xb1 - 1.5, y1 + 1.5); c.lineTo(xb0 + 1.5, y1 + 1.5); c.closePath();
      const lit = 1 - Math.abs((xa0 + xa1) / 2 - (cx - R * 0.3)) / (R * 1.6);
      c.fillStyle = `rgba(${Math.round(205 + lit * 45)},${Math.round(228 + lit * 25)},255,1)`; c.fill();
      c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(Math.min(xb0, xa0) + 4, y1 + 3, Math.abs(xb1 - xb0) * 0.6, 2);
      c.fillStyle = 'rgba(90,140,200,.18)'; c.fillRect(Math.min(xa0, xb0) + 3, y0 - 8, Math.abs(xa1 - xa0) - 6, 5);
    }
  }
}
function frostPostExt(c, x, gy) {
  const cx = x + 160, R = 160;
  c.beginPath(); c.arc(cx, gy, R, Math.PI, 0); c.closePath(); c.fillStyle = '#7fa6cc'; c.fill();
  c.save(); c.beginPath(); c.arc(cx, gy, R, Math.PI, 0); c.closePath(); c.clip();
  frostIglooBlocks(c, cx, gy, R);
  c.fillStyle = 'rgba(70,110,170,.22)'; c.beginPath(); c.arc(cx + 40, gy + 20, R, -1.2, 0.4); c.lineTo(cx + R, gy); c.closePath(); c.fill();
  c.restore();
  c.beginPath(); c.arc(cx, gy, R, Math.PI, 0); c.closePath(); c.lineWidth = 3; c.strokeStyle = '#4a5a80'; c.stroke();
  // entry tunnel with its own blocks and a warm glow from inside
  c.beginPath(); c.moveTo(cx - 64, gy); c.lineTo(cx - 64, gy - 76); c.arc(cx, gy - 76, 64, Math.PI, 0); c.lineTo(cx + 64, gy); c.closePath(); c.fillStyle = '#e6f3fc'; c.fill();
  c.save(); c.clip(); c.strokeStyle = 'rgba(90,140,190,.5)'; c.lineWidth = 2; for (let yy = gy; yy > gy - 150; yy -= 24) { c.beginPath(); c.moveTo(cx - 70, yy); c.lineTo(cx + 70, yy); c.stroke(); for (let k = -3; k < 4; k++) { const bx = cx + k * 30 + ((gy - yy) / 24 % 2) * 15; c.beginPath(); c.moveTo(bx, yy); c.lineTo(bx, yy - 24); c.stroke(); } } c.restore();
  c.beginPath(); c.moveTo(cx - 64, gy); c.lineTo(cx - 64, gy - 76); c.arc(cx, gy - 76, 64, Math.PI, 0); c.lineTo(cx + 64, gy); c.closePath(); c.lineWidth = 3; c.strokeStyle = '#4a5a80'; c.stroke();
  frostGlow(c, cx, gy - 50, 90, '255,210,130', 0.35);
  rr(c, cx - 40, gy - 112, 80, 112, 36); fs(c, '#2f5a9a', 2.5);
  door(c, cx - 34, gy, 68, 104, '#4a7bd8');
  rr(c, cx - 14, gy - 64, 28, 6, 2); fs(c, '#c9a24a', 1.5);
  // sign
  rr(c, cx - 96, gy - 156, 192, 40, 10); fs(c, '#4a7bd8', 3);
  rr(c, cx - 90, gy - 151, 180, 30, 7); c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,243,214,.5)'; c.stroke();
  frostText(c, 'PENGUIN POST', cx + 10, gy - 136, 18, '#fff3d6');
  c.save(); c.translate(cx - 76, gy - 136); rr(c, -11, -8, 22, 16, 2); fs(c, '#fff8ea', 2); c.beginPath(); c.moveTo(-11, -8); c.lineTo(0, 1); c.lineTo(11, -8); c.lineWidth = 1.5; c.stroke(); c.restore();
  frostSnowCap(c, cx - 92, cx + 92, gy - 157, 6, 6);
  // vane pole (the penguin on top is animated)
  c.beginPath(); c.moveTo(cx, gy - R); c.lineTo(cx, gy - R - 40); c.lineWidth = 4; c.strokeStyle = INK; c.stroke();
  // snow cap on the dome with a blue shadow
  c.beginPath(); c.arc(cx, gy, R + 4, Math.PI * 1.3, Math.PI * 1.7); c.lineTo(cx + 60, gy - R + 34); c.quadraticCurveTo(cx, gy - R + 22, cx - 60, gy - R + 34); c.closePath(); fs(c, '#fbfdff', 2.5);
  // parcels stacked by the door
  for (const [px, py, pw, ph, col] of [[cx + 70, gy, 36, 26, '#d9b48a'], [cx + 74, gy - 26, 28, 20, '#c9a07a'], [cx + 106, gy, 26, 18, '#e0c09a']]) { rr(c, px, py - ph, pw, ph, 3); fs(c, col, 2); c.fillStyle = '#7a4527'; c.fillRect(px + pw / 2 - 2, py - ph, 4, ph); c.fillRect(px, py - ph / 2 - 2, pw, 3); }
  frostSnowCap(c, cx + 72, cx + 104, gy - 46, 5, 2);
  // mailbox
  rr(c, x + 2 * R + 30, gy - 36, 8, 36, 2); fs(c, '#3a3350', 2);
  rr(c, x + 2 * R + 14, gy - 86, 40, 50, 12); fs(c, '#4a7bd8', 3); rr(c, x + 2 * R + 22, gy - 72, 24, 5, 2); c.fillStyle = INK; c.fill();
  rr(c, x + 2 * R + 52, gy - 84, 4, 22, 1); fs(c, '#e8524a', 1.5); rr(c, x + 2 * R + 52, gy - 84, 12, 8, 1); fs(c, '#e8524a', 1.5);
  frostText(c, 'MAIL', x + 2 * R + 34, gy - 54, 9, '#fff3d6');
  frostSnowCap(c, x + 2 * R + 14, x + 2 * R + 54, gy - 88, 7, 1);
  rr(c, x + 42, gy - 168, 8, 168, 2); fs(c, '#7a4527', 2);
  rr(c, x - 6, gy - 200, 104, 34, 6); fs(c, '#fff8ea', 2.5); frostText(c, 'We deliver', x + 46, gy - 189, 11, INK, 'center', 'Nunito, sans-serif'); frostText(c, '(eventually)', x + 46, gy - 175, 11, INK, 'center', 'Nunito, sans-serif');
  frostSnowCap(c, x - 4, x + 96, gy - 201, 5, 7);
}
function frostBarnExt(c, x, gy) {
  const w = 360, wallTop = gy - 210;
  // gambrel roof with shingles
  const roofP = () => { c.beginPath(); c.moveTo(x - 24, wallTop + 6); c.lineTo(x + 30, wallTop - 80); c.lineTo(x + w / 2, wallTop - 130); c.lineTo(x + w - 30, wallTop - 80); c.lineTo(x + w + 24, wallTop + 6); c.closePath(); };
  roofP(); fs(c, '#5a3a3a', 3); frostShingles(c, roofP, x - 24, wallTop - 130, x + w + 24, wallTop + 6, '#5e3d40', 20, 13); roofP(); fs(c, null, 3);
  // red board-and-batten walls with white trim
  rr(c, x, wallTop, w, 210, 2); fs(c, '#c0504a', 3);
  c.save(); rr(c, x, wallTop, w, 210, 2); c.clip();
  for (let xx = x, i = 0; xx < x + w; xx += 24, i++) { c.fillStyle = shade('#c0504a', (hash(i * 2.3) - 0.5) * 0.1); c.fillRect(xx, wallTop, 24, 210); c.fillStyle = 'rgba(80,20,20,.35)'; c.fillRect(xx + 20, wallTop, 4, 210); c.fillStyle = 'rgba(255,220,200,.15)'; c.fillRect(xx + 2, wallTop, 2, 210); }
  c.fillStyle = vgrad(c, wallTop, wallTop + 40, ['rgba(40,10,20,.4)', 'rgba(40,10,20,0)']); c.fillRect(x, wallTop, w, 40);
  c.restore();
  for (const [tx, ty, tw, th] of [[x, wallTop, 8, 210], [x + w - 8, wallTop, 8, 210], [x, wallTop, w, 8]]) { rr(c, tx, ty, tw, th, 2); fs(c, '#f4ece0', 2); }
  // open front: cutaway interior, warm and hay-filled
  rr(c, x + 40, wallTop + 20, w - 80, 190, 6); fs(c, '#4a2e22', 3);
  c.save(); rr(c, x + 40, wallTop + 20, w - 80, 190, 6); c.clip();
  frostPlankWall(c, x + 40, x + w - 40, wallTop + 20, gy, '#5a3a2a', 26);
  c.fillStyle = 'rgba(20,10,10,.35)'; c.fillRect(x + 40, wallTop + 20, w - 80, 190);
  frostGlow(c, x + w / 2, wallTop + 110, 170, '255,190,100', 0.4);
  // hanging tools
  for (const [tx, kind] of [[x + 78, 'fork'], [x + 106, 'rake'], [x + w - 86, 'saw']]) {
    c.strokeStyle = '#3a3350'; c.lineWidth = 2; c.beginPath(); c.moveTo(tx, wallTop + 70); c.lineTo(tx, wallTop + 76); c.stroke();
    if (kind === 'saw') { c.beginPath(); c.moveTo(tx - 22, wallTop + 82); c.lineTo(tx + 22, wallTop + 82); c.lineTo(tx + 18, wallTop + 96); c.lineTo(tx - 18, wallTop + 96); c.closePath(); fs(c, '#b7c3d8', 1.5); rr(c, tx + 18, wallTop + 78, 12, 20, 4); fs(c, '#a0623d', 1.5); }
    else { rr(c, tx - 2, wallTop + 76, 4, 80, 2); fs(c, '#a0623d', 1.5); c.strokeStyle = '#8a8f9e'; c.lineWidth = 2; for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(tx + i * 5, wallTop + 156); c.lineTo(tx + i * (kind === 'fork' ? 6 : 8), wallTop + 172); c.stroke(); } }
  }
  c.restore();
  c.fillStyle = '#e9c460'; for (let i = 0; i < 5; i++) { ell(c, x + 80 + i * 50, gy - 6, 34, 16); c.fill(); }
  c.fillStyle = '#d4ab42'; for (let i = 0; i < 5; i++) { ell(c, x + 88 + i * 50, gy - 2, 26, 9); c.fill(); }
  c.strokeStyle = 'rgba(160,120,40,.7)'; c.lineWidth = 1.5; for (let i = 0; i < 30; i++) { const hx = x + 60 + hash(i) * (w - 120); c.beginPath(); c.moveTo(hx, gy - 4); c.lineTo(hx + 8 - hash(i + 3) * 16, gy - 16 - hash(i + 5) * 8); c.stroke(); }
  // loft hay up there
  c.fillStyle = '#e9c460'; for (let i = 0; i < 4; i++) { ell(c, x + 90 + i * 50, wallTop + 40, 30, 14); c.fill(); }
  c.strokeStyle = 'rgba(160,120,40,.7)'; c.lineWidth = 1.2; for (let i = 0; i < 16; i++) { const hx = x + 70 + hash(i + 9) * 200; c.beginPath(); c.moveTo(hx, wallTop + 36); c.lineTo(hx + 6, wallTop + 24); c.stroke(); }
  // X braces on the doors
  for (const dx of [x + 4, x + w - 40]) {
    rr(c, dx, wallTop + 70, 36, 140, 2); fs(c, '#f1e8da', 2.5);
    c.strokeStyle = 'rgba(120,100,80,.35)'; c.lineWidth = 1; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(dx + i * 9, wallTop + 72); c.lineTo(dx + i * 9, gy); c.stroke(); }
    c.beginPath(); c.moveTo(dx, wallTop + 70); c.lineTo(dx + 36, gy); c.moveTo(dx + 36, wallTop + 70); c.lineTo(dx, gy); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#c0504a'; c.stroke();
  }
  // round loft window on the gable
  circ(c, x + w / 2, wallTop - 62, 15); fs(c, '#f4ece0', 2.5); circ(c, x + w / 2, wallTop - 62, 10); fs(c, '#ffd77a', 2);
  c.strokeStyle = '#7a4527'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + w / 2 - 10, wallTop - 62); c.lineTo(x + w / 2 + 10, wallTop - 62); c.moveTo(x + w / 2, wallTop - 72); c.lineTo(x + w / 2, wallTop - 52); c.stroke();
  // roof snow
  c.beginPath(); c.moveTo(x - 30, wallTop); c.lineTo(x + 30, wallTop - 88); c.lineTo(x + w / 2, wallTop - 140); c.lineTo(x + w - 30, wallTop - 88); c.lineTo(x + w + 30, wallTop); c.lineTo(x + w + 14, wallTop + 8); c.lineTo(x + w - 34, wallTop - 68); c.lineTo(x + w / 2, wallTop - 112); c.lineTo(x + 34, wallTop - 68); c.lineTo(x - 14, wallTop + 8); c.closePath(); fs(c, '#fbfdff', 2.5);
  c.fillStyle = 'rgba(150,180,225,.45)'; c.beginPath(); c.moveTo(x - 14, wallTop + 8); c.lineTo(x + 34, wallTop - 68); c.lineTo(x + w / 2, wallTop - 112); c.lineTo(x + w - 34, wallTop - 68); c.lineTo(x + w + 14, wallTop + 8); c.lineTo(x + w + 6, wallTop + 6); c.lineTo(x + w - 38, wallTop - 62); c.lineTo(x + w / 2, wallTop - 104); c.lineTo(x + 38, wallTop - 62); c.lineTo(x - 6, wallTop + 6); c.closePath(); c.fill();
  frostIcicles(c, x - 20, x + 40, wallTop + 6, 5, 20); frostIcicles(c, x + w - 40, x + w + 20, wallTop + 6, 6, 20);
  // hoist beam + pulley
  rr(c, x + w / 2 - 8, wallTop - 104, 16, 30, 3); fs(c, '#7a4527', 2);
  circ(c, x + w / 2, wallTop - 70, 6); fs(c, '#8a8f9e', 1.5);
}
function frostBarnLive(c, x, gy) {
  const w = 360, wallTop = gy - 210;
  frostLantern(c, x + w / 2, wallTop + 80, true, 4);
  // hoist rope sways a little
  const sw = Math.sin(T * 1.3) * 4;
  c.strokeStyle = '#c9a26a'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + w / 2, wallTop - 66); c.quadraticCurveTo(x + w / 2 + sw, wallTop - 40, x + w / 2 + sw * 1.5, wallTop - 20); c.stroke();
  c.beginPath(); c.moveTo(x + w / 2 + sw * 1.5 - 5, wallTop - 20); c.quadraticCurveTo(x + w / 2 + sw * 1.5, wallTop - 8, x + w / 2 + sw * 1.5 + 5, wallTop - 16); c.lineWidth = 2.5; c.strokeStyle = '#8a8f9e'; c.stroke();
}
function frostDistantCabin(c, x, gy, s) {
  c.save(); c.translate(x, gy); c.scale(s, s);
  rr(c, -50, -60, 100, 60, 3); c.fillStyle = '#9a7a6a'; c.fill();
  c.fillStyle = 'rgba(70,40,40,.3)'; for (let y = -56; y < 0; y += 9) c.fillRect(-50, y, 100, 2);
  c.fillStyle = '#ffd98a'; rr(c, -30, -42, 18, 16, 2); c.fill(); rr(c, 12, -42, 18, 16, 2); c.fill();
  c.fillStyle = '#e8eef8'; c.beginPath(); c.moveTo(-64, -54); c.lineTo(0, -100); c.lineTo(64, -54); c.lineTo(56, -48); c.lineTo(0, -86); c.lineTo(-56, -48); c.closePath(); c.fill();
  c.fillStyle = '#c9d2e4'; c.beginPath(); c.moveTo(-56, -48); c.lineTo(0, -86); c.lineTo(56, -48); c.lineTo(50, -50); c.lineTo(0, -80); c.lineTo(-50, -50); c.closePath(); c.fill();
  c.fillStyle = '#eef3fa'; ell(c, 0, 0, 80, 10); c.fill();
  c.restore();
}
function frostLampPost(c, x, gy) {
  rr(c, x - 4, gy - 128, 8, 128, 3); fs(c, '#3a3350', 2);
  rr(c, x - 9, gy - 18, 18, 18, 3); fs(c, '#3a3350', 2);
  c.beginPath(); c.moveTo(x, gy - 124); c.quadraticCurveTo(x + 24, gy - 140, x + 30, gy - 118); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2; c.strokeStyle = '#5c5a78'; c.stroke();
  frostSnowCap(c, x - 6, x + 6, gy - 130, 5, x);
}
function frostCampStatic(c) {
  // drifts and a fence line far behind everything
  for (let i = 0; i < 16; i++) { const x = i * 190 + hash(i) * 60; c.fillStyle = frostClear() ? '#e3effb' : '#d8dfeb'; ell(c, x, 452, 140 + hash(i + 2) * 60, 26 + hash(i + 4) * 14); c.fill(); c.fillStyle = frostClear() ? 'rgba(160,195,235,.45)' : 'rgba(150,165,200,.4)'; ell(c, x + 50, 458, 90, 10); c.fill(); }
  for (const [x, s] of [[520, 0.5], [1240, 0.45], [1690, 0.38]]) { c.save(); c.globalAlpha = 0.6; frostDistantCabin(c, x, 410, s * 1.4); c.restore(); }
  for (const [x, h] of [[1140, 100], [1734, 110], [2585, 120], [600, 96]]) frostPineArt(c, x, 452, h, x + 1);
  frostPine(c, 30, 460, 190); frostPine(c, 640, 460, 150); frostPine(c, 1180, 460, 170); frostPine(c, 1760, 460, 140); frostPine(c, 2770, 460, 200);
  // landing pad: planked deck, posts, hazard stripes, luggage
  rr(c, 36, 446, 338, 22, 5); fs(c, '#a0623d');
  c.strokeStyle = 'rgba(70,30,20,.45)'; c.lineWidth = 1.5; for (let x = 60; x < 370; x += 26) { c.beginPath(); c.moveTo(x, 448); c.lineTo(x, 466); c.stroke(); }
  c.fillStyle = '#ffd25a'; for (let x = 60; x < 360; x += 50) c.fillRect(x, 452, 24, 5);
  for (const px of [44, 366]) { rr(c, px - 5, 420, 10, 44, 3); fs(c, '#7a4527', 2); frostSnowCap(c, px - 5, px + 5, 420, 5, px); }
  c.strokeStyle = '#c9a26a'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(44, 428); c.quadraticCurveTo(205, 446, 366, 428); c.stroke();
  frostSnowCap(c, 40, 370, 447, 5, 11);
  rr(c, 380, 428, 44, 32, 5); fs(c, '#7a5ac8', 2.5); c.fillStyle = '#c9a24a'; c.fillRect(380, 440, 44, 4); rr(c, 394, 422, 16, 6, 2); fs(c, '#3a3350', 1.5);
  rr(c, 386, 404, 32, 24, 4); fs(c, '#c98a3a', 2); c.fillStyle = '#fff3d6'; c.fillRect(392, 410, 10, 6);
  frostSnowCap(c, 386, 418, 404, 5, 1);
  // welcome sign
  rr(c, 440, 340, 12, 120, 3); fs(c, '#7a4527'); rr(c, 540, 340, 12, 120, 3); fs(c, '#7a4527');
  rr(c, 420, 318, 150, 70, 8); fs(c, '#d9a56a', 3);
  c.strokeStyle = 'rgba(122,69,39,.35)'; c.lineWidth = 1.2; for (let y = 330; y < 386; y += 12) { c.beginPath(); c.moveTo(424, y); c.lineTo(566, y + 1); c.stroke(); }
  rr(c, 426, 324, 138, 58, 6); c.lineWidth = 2; c.strokeStyle = 'rgba(122,69,39,.6)'; c.stroke();
  frostText(c, 'FROSTGEAR PEAK', 495, 340, 14); frostText(c, 'Base Camp', 495, 362, 12, INK, 'center', 'Nunito, sans-serif');
  c.save(); c.translate(495, 376); c.scale(0.5, 0.5); c.beginPath(); c.moveTo(-30, 6); c.lineTo(-10, -14); c.lineTo(0, -4); c.lineTo(14, -20); c.lineTo(34, 6); c.closePath(); fs(c, '#8e9bbb', 2); c.restore();
  frostSnowCap(c, 420, 570, 318, 9, 3);
  frostIcicles(c, 424, 566, 388, 4, 10);
  // the professor's toppled tea tray, teapot and spilled tea
  c.fillStyle = 'rgba(160,100,60,.35)'; ell(c, 690, 462, 40, 5); c.fill();
  c.save(); c.translate(700, 456); c.rotate(-0.12); rr(c, -40, -8, 80, 10, 4); fs(c, '#c0c6d6'); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-34, -5); c.lineTo(30, -5); c.stroke(); c.restore();
  c.save(); c.translate(668, 448); rr(c, -10, -12, 20, 16, 6); fs(c, '#fff8ea', 2); c.beginPath(); c.moveTo(10, -6); c.lineTo(20, -12); c.lineWidth = 3; c.stroke(); c.fillStyle = '#ff6fae'; c.fillRect(-10, -6, 20, 3); c.restore();
  c.save(); c.translate(732, 456); c.rotate(1.2); ell(c, 0, 0, 8, 6); fs(c, '#fff8ea', 1.5); c.restore();
  frostLodgeExt(c, 720, 460);
  frostLampPost(c, 1345, 460);
  frostGearExt(c, 1380, 460);
  frostPostExt(c, 1800, 460);
  // mail sacks pile
  for (const [x, y] of [[2150, 440], [2190, 440], [2170, 408]]) {
    ell(c, x, y, 24, 22); fs(c, '#d9b48a');
    c.strokeStyle = 'rgba(120,80,40,.4)'; c.lineWidth = 1; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(x + i * 7, y - 18); c.quadraticCurveTo(x + i * 9, y, x + i * 7, y + 18); c.stroke(); }
    rr(c, x + 4, y + 2, 12, 9, 2); c.fillStyle = '#c9a07a'; c.fill(); c.strokeStyle = 'rgba(80,50,30,.5)'; c.setLineDash([2, 2]); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#7a4527'; c.fillRect(x - 4, y - 24, 8, 6); c.beginPath(); c.moveTo(x - 6, y - 24); c.lineTo(x - 2, y - 32); c.lineTo(x + 2, y - 32); c.lineTo(x + 6, y - 24); c.fillStyle = '#d9b48a'; c.fill();
    frostText(c, 'MAIL', x - 6, y - 4, 8, '#4a7bd8');
  }
  c.save(); c.translate(2196, 426); c.rotate(-0.4); rr(c, -10, -7, 20, 14, 2); fs(c, '#fff8ea', 1.5); c.beginPath(); c.moveTo(-10, -7); c.lineTo(0, 1); c.lineTo(10, -7); c.lineWidth = 1; c.stroke(); c.restore();
  frostSnowCap(c, 2152, 2188, 388, 5, 9);
  frostBarnExt(c, 2220, 460);
  // yak pen: rail fence, frozen trough, hay
  rr(c, 2626, 250, 8, 210, 2); fs(c, '#7a4527', 2);
  for (let x = 2600; x <= 2790; x += 38) { rr(c, x - 5, 400, 10, 60, 3); fs(c, '#a37a54', 2); frostSnowCap(c, x - 5, x + 5, 400, 5, x); }
  for (const y of [414, 438]) { rr(c, 2594, y, 202, 8, 3); fs(c, '#c9a27a', 2); }
  frostSnowCap(c, 2596, 2794, 414, 4, 7);
  rr(c, 2740, 440, 56, 20, 4); fs(c, '#8a5a35', 2); rr(c, 2744, 440, 48, 6, 2); c.fillStyle = '#cfeeff'; c.fill(); c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(2750, 441, 20, 2);
  c.fillStyle = '#e9c460'; ell(c, 2610, 456, 22, 10); c.fill(); c.strokeStyle = 'rgba(160,120,40,.7)'; c.lineWidth = 1.2; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(2596 + i * 4, 456); c.lineTo(2598 + i * 4 + (i % 2 ? 4 : -4), 444); c.stroke(); }
  rr(c, 2580, 232, 110, 46, 6); fs(c, '#d9a56a', 3);
  rr(c, 2585, 237, 100, 36, 4); c.lineWidth = 1.5; c.strokeStyle = 'rgba(122,69,39,.5)'; c.stroke();
  frostText(c, 'BUTTERHORN', 2635, 250, 12); frostText(c, '(please read)', 2635, 267, 10, INK, 'center', 'Nunito, sans-serif');
  frostSnowCap(c, 2582, 2688, 232, 6, 5);
  sign(c, 2770, 460, 'Trail →', '#cfe0ff'); frostSnowCap(c, 2730, 2810, 376, 5, 3);
}
function frostCampLive(c) {
  // distant cabin windows, lodge chimneys and lanterns, lamp post, barn lantern, penguin weathervane
  for (const [x, s] of [[520, 0.7], [1240, 0.63], [1690, 0.53]]) frostGlow(c, x, 410 - 34 * s, 50 * s, '255,210,120', 0.3 * frostFlick(x));
  frostLodgeLive(c, 720, 460);
  frostLantern(c, 1375, 362, true, 5);
  frostGlow(c, 1960, 410, 80, '255,200,120', 0.12 + 0.05 * Math.sin(T * 2));
  c.save(); c.translate(1960, 260); c.scale(0.45, 0.45); frostPenguin(c, T, { face: Math.cos(T * 0.6) > 0 ? 1 : -1 }); c.restore();
  frostLantern(c, 1638, 362, true, 6);
  frostBarnLive(c, 2220, 460);
  // windsock by the landing pad
  c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(16, 460); c.lineTo(16, 330); c.stroke(); c.lineWidth = 2; c.strokeStyle = '#8392ae'; c.stroke();
  const wv = frostClear() ? 0.25 : 1;
  c.save(); c.translate(16, 336);
  for (let i = 0; i < 5; i++) { const x0 = i * 12, x1 = x0 + 12, wob = (k) => Math.sin(T * (6 * wv + 2) + k * 0.6) * (2 + k * 0.8) * wv + (1 - wv) * k * 3.2; c.beginPath(); c.moveTo(x0, -10 + i * 1.2 + wob(i)); c.lineTo(x1, -9 + (i + 1) * 1.2 + wob(i + 1)); c.lineTo(x1, 9 - (i + 1) * 1.2 + wob(i + 1)); c.lineTo(x0, 10 - i * 1.2 + wob(i)); c.closePath(); fs(c, i % 2 ? '#fff' : '#ff8a3a', 1.8); }
  c.restore();
  // snow buntings hopping on the lodge roof ridge and the welcome sign
  for (const [bx, by, k] of [[905, 140, 0], [935, 158, 1.7], [520, 309, 3.1]]) { const hop = Math.max(0, Math.sin(T * 3 + k * 4)) * 5; c.save(); c.translate(bx + Math.sin(T * 0.5 + k) * 6, by - hop); c.scale(Math.sin(T * 0.7 + k) > 0 ? 1 : -1, 1); ell(c, 0, -5, 7, 5); fs(c, '#f4f2ee', 1.5); ell(c, 2, -7, 4, 3); c.fillStyle = '#8a6a4a'; c.fill(); circ(c, 5, -9, 3.6); fs(c, '#f4f2ee', 1.5); c.fillStyle = INK; circ(c, 6, -10, 0.9); c.fill(); c.fillStyle = '#ffa63a'; c.beginPath(); c.moveTo(8, -9); c.lineTo(11, -8.5); c.lineTo(8, -8); c.fill(); c.restore(); }
  if (frostClear()) for (let i = 0; i < 18; i++) { const x = 60 + i * 150 + hash(i) * 80, y = 470 + hash(i + 3) * 40, a = Math.max(0, Math.sin(T * 2.4 + i * 1.9)); if (a > 0.1 && x > cam.x - 20 && x < cam.x + W + 20) frostTwinkle(c, x, y, 2 + a * 4, a); }
}
function frostSnowGround(c, x1, x2, gy, seed = 0, o = {}) {
  // sparkly crust, blue hollows, footprints, sled tracks, tufts and pebbles on a snowy floor
  c.fillStyle = frostClear() ? 'rgba(160,195,240,.35)' : 'rgba(150,165,205,.32)';
  for (let x = x1; x < x2; x += 160) { ell(c, x + 60 + hash(x + seed) * 60, gy + 34 + hash(x * 2 + seed) * 30, 70 + hash(x + 7) * 50, 7); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,.9)'; for (let x = x1; x < x2; x += 90) { ell(c, x + hash(x + seed) * 60, gy + 14 + hash(x + 3) * 50, 14 + hash(x) * 14, 2.5); c.fill(); }
  c.fillStyle = 'rgba(120,140,190,.35)';
  if (o.prints) for (const [px1, px2, py] of o.prints) for (let x = px1, i = 0; x < px2; x += 34, i++) { ell(c, x, py + (i % 2) * 7, 5, 2.6, 0.1); c.fill(); }
  if (o.sled) for (const [sx1, sx2, sy] of o.sled) { c.strokeStyle = 'rgba(120,140,190,.4)'; c.lineWidth = 2; c.beginPath(); c.moveTo(sx1, sy); c.quadraticCurveTo((sx1 + sx2) / 2, sy + 10, sx2, sy + 2); c.moveTo(sx1, sy + 9); c.quadraticCurveTo((sx1 + sx2) / 2, sy + 19, sx2, sy + 11); c.stroke(); }
  for (let x = x1 + 40; x < x2; x += 120 + hash(x + seed) * 120) {
    const k = hash(x * 1.3 + seed);
    if (k < 0.45) { c.strokeStyle = '#9a8a5a'; c.lineWidth = 1.5; for (let j = -2; j <= 2; j++) { c.beginPath(); c.moveTo(x + j * 3, gy + 4); c.quadraticCurveTo(x + j * 4, gy - 6, x + j * 6 + 2, gy - 12 - hash(x + j) * 6); c.stroke(); } }
    else if (k < 0.75) { rock(c, x - 10, gy + 6, 20, 10, '#8d8aa8'); c.fillStyle = '#fbfdff'; ell(c, x, gy - 3, 9, 3); c.fill(); }
    else { c.fillStyle = '#fbfdff'; ell(c, x, gy + 2, 26, 7); c.fill(); c.fillStyle = 'rgba(150,180,225,.4)'; ell(c, x + 6, gy + 5, 18, 3); c.fill(); }
  }
}

SCENES.frost_camp = {
  id: 'frost_camp', island: 'frost', name: 'Base Camp', w: 2800, h: 540, ground: 'snow',
  grounds: [[0, 2800, 460]],
  exits: { right: { to: 'frost_trail', spawn: { x: 70, y: 1620 } } },
  get music() { return frostMusic(); },
  bg: (c, sc) => frostSky(c, sc, { station: true }),
  fx: (c) => frostSnow(c),
  fore(c) { frostForeDrifts(c, 1.25, 552); },
  plats: [
    { x: 840, y: 318, w: 160, s: 'awning', col: '#e8524a' },
    { x: 2270, y: 250, w: 230, s: 'wood' },
    { x: 2350, y: 130, w: 100, s: 'wood', draw: () => { } },
    { x: 2130, y: 380, w: 80, s: 'wood', draw: () => { } },
    { x: 2010, y: 322, w: 70, s: 'ice', draw: () => { } },
  ],
  crates: [{ id: 'hay', x: 2180, y: 460, w: 64, h: 64, limit: [2150, 2540], draw: frostHayBale }],
  back(c) { frostCache(c, 'camp', 0, 0, 2800, 540, frostCampStatic); frostCampLive(c); },
  mid(c) { frostCache(c, 'campg', 0, 440, 2800, 100, (cc) => frostSnowGround(cc, 0, 2800, 460, 1, { prints: [[380, 1300, 478], [1500, 2700, 494]], sled: [[2280, 2800, 504]] })); frostSnowCap(c, 2270, 2500, 252, 5, 4); },
  actors: [
    { name: 'The Kitefish', x: 200, y: 432, w: 210, h: 200, hint: 'Fly the Kitefish', draw: (c, t) => drawKitefish(c, t, 0.9), talk() { openMap(true); } },
    { name: 'Welcome Sign', x: 495, y: 460, w: 150, h: 150, read: { title: 'Welcome to Frostgear Peak', style: 'sign', text: '*FROSTGEAR PEAK* — Base Camp. Elevation: chilly.\n*Up the trail:* Yeti’s Pass, the Ice Cave, the Cable Car.\n*At the summit:* the Nimbus Weather Station. Today’s weather: yes.\n*Please do not feed the yeti* (unless it is cocoa).' } },
    { name: 'Professor Thistlecog', x: 620, y: 460, look: FROST_LOOK.prof, voice: 0.9, cond: () => !F('frost_yeti_warm'), talk() { frostProfTalk(); } },
    { name: 'The Toasty Mitten', door: 'frost_lodge', spawn: { x: 160, y: 460 }, x: 920, y: 460, w: 74, h: 110 },
    { name: 'Sir Frostington', x: 1220, y: 460, w: 90, h: 180, draw: (c, t) => frostSnowman(c, t, { hat: F('frost_snowman_done'), scarf: '#62c6c9' }), use(id) { return frostHatUse(id); }, talk() { say([[null, F('frost_snowman_done') ? 'Sir Frostington looks very dashing in his top hat. He seems to be standing up straighter.' : 'A splendid snowman with a pinecone nose and a stern expression. His head looks a bit… bare.']]); } },
    { name: 'Minna', x: 1300, y: 460, look: FROST_LOOK.tilly, voice: 1.4, use(id) { return frostHatUse(id); }, talk() { frostTillyTalk(); } },
    { name: 'Crag’s Climbing Supply', door: 'frost_gear', spawn: { x: 160, y: 460 }, x: 1580, y: 460, w: 70, h: 110 },
    { name: 'Penguin Post', door: 'frost_post', spawn: { x: 160, y: 460 }, x: 1960, y: 460, w: 80, h: 110 },
    { name: 'Courier Pebble', x: 1900, y: 460, w: 50, h: 80, front: true, wander: [1780, 2090, 45],   // one step forward: on the middle line he waddled through the igloo's entry tunnel; range ends before the mail sacks and hay bale
      voice: 1.5, draw: (c, t, a) => frostPenguin(c, t, { face: a.moving ? a.wdir : a.facing, moving: a.moving, bag: true, cap: '#4a7bd8', talking: isTalking(a.name), seed: 3 }), talk() {
      say([['Courier Pebble', rnd(F('frost_clear') ? ['Sunshine! I can see where I’m waddling! This changes everything!', 'Deliveries are 300% faster now. Well, 3% faster. Penguins.'] : ['The wind blew three letters right out of my bag! Whoosh! Up the mountain!', 'I deliver mail in all weather. Mostly in this weather. It’s always this weather.', 'Don’t tell the Postmaster I lost those letters. He’ll do the Disappointed Monocle.'])]]);
    } },
    { name: 'Marnie', x: 1100, y: 460, look: FROST_LOOK.marnie, voice: 1.1, wander: [900, 1232, 95],   // her jog stays between Sleet's instruments (836) and Minna (1300): she used to run through the Professor, Sleet and Minna
      talk() {
      say([['Marnie', rnd(F('frost_clear') ? ['Sunshine jog! My favourite kind of jog!', 'I can feel my face again. It’s a good face.'] : ['Daily jog! In a blizzard! Character building!', 'Three weeks of snow. My eyebrows have their own icicles now.', 'Fun fact: if you jog fast enough, the snow can’t catch you. Unfun fact: it can.'])], ['Marnie', 'Gotta go, my legs are getting cold standing still!']]);
    } },
    { name: 'Butterhorn', x: 2700, y: 460, w: 180, h: 130, voice: 0.55, draw: (c, t) => frostYak(c, t, { happy: F('frost_yak_brushed') }), use(id) { return frostYakUse(id); }, talk() { frostYakTalk(); } },
    { name: 'Pen Sign', x: 2635, y: 290, w: 110, h: 70, hint: 'Read: Butterhorn’s sign', read: { title: 'BUTTERHORN', style: 'sign', text: '*Breed:* Mountain yak. *Mood:* Varies.\n*Likes:* being brushed, being admired, the word “luxurious”.\n*Dislikes:* wind, penguins, Tuesdays, having tangles.\nWill only give milk when she feels *fabulous*. Brush is kept in the hay loft.' } },
    { name: 'Flurry', x: 1370, y: 360, w: 70, h: 80, cond: () => F('frost_clear'), voice: 1.6, draw: (c, t) => frostFlurry(c, t, { mood: 'happy', scarf: '#62c6c9' }), talk() {
      say([['Flurry', rnd(['Minna and I are building a whole snow family! Sir Frostington needs a wife. And a cat.', 'I’m the official Snow Day Engineer now! It says so on my badge. I made the badge.', 'Every Friday! Snow! On purpose! And everyone comes outside to play!'])]]);
    } },
  ],
  pickups: [
    { key: 'frost_c_porch1', coin: 5, x: 870, y: 284 }, { key: 'frost_c_porch2', coin: 5, x: 920, y: 284 }, { key: 'frost_c_porch3', coin: 5, x: 970, y: 284 },
    { key: 'frost_brush', item: 'frost_brush', x: 2450, y: 214 },
    { key: 'frost_c_loft', coin: 5, x: 2310, y: 216 },
    { key: 'frost_c_dome', coin: 5, x: 2046, y: 288 },
    { key: 'secret_frost_barnroof', coin: 20, secret: true, x: 2400, y: 96 },
  ],
  zones: [{ x1: 480, x2: 560, once: 'prof', enter: () => { if (!F('frost_met_prof')) interact(SCENES.frost_camp.actors.find((a) => a.name === 'Professor Thistlecog')); } }],
};
function frostHayBale(c, cr) {
  const x = cr.x - cr.w / 2, y = cr.y - cr.h;
  rr(c, x, y, cr.w, cr.h, 10); fs(c, '#e9c460', 3);
  c.strokeStyle = 'rgba(160,110,30,.6)'; c.lineWidth = 1.5; for (let i = 0; i < 10; i++) { c.beginPath(); c.moveTo(x + 6 + i * 6, y + 6); c.lineTo(x + 2 + i * 6, y + cr.h - 6); c.stroke(); }
  c.fillStyle = '#a0623d'; c.fillRect(x + 14, y, 4, cr.h); c.fillRect(x + cr.w - 18, y, 4, cr.h);
  frostSnowCap(c, x + 4, x + cr.w - 4, y + 2, 6, 3);
}
function frostProfTalk() {
  if (!F('frost_met_prof')) {
    say([
      ['Professor Thistlecog', 'A visitor! In THIS weather? Splendid! Mind the snowdrift, it bites. Not literally. Well. Occasionally.', { mood: 'happy' }],
      ['Professor Thistlecog', 'Professor Ambrose Thistlecog. Inventor, weatherologist, and since Tuesday, part-time snowman.'],
      ['Professor Thistlecog', 'See that peak? Up top is my masterpiece: NIMBUS, the weather engine. Sun for picnics, rain for turnips, a polite breeze for kites. Every island’s sky, kept sensible.'],
      ['Professor Thistlecog', 'Then a snow imp called Flurry pried out Nimbus’s tuning crystal. Now the poor machine sneezes blizzards. Three weeks of blizzards!', { mood: 'sad' }],
      ['Professor Thistlecog', 'Luckily a visiting scientist turned up the day before it all went wrong. Professor Sleet. Lovely fellow. VERY clipboardy.'],
      { choices: [
        ['Why didn’t you stop it?', [['Professor Thistlecog', 'I tried! I chased Flurry across the roof, slipped on my own spilled tea, and rode the tea tray all the way down the mountain.'], ['Professor Thistlecog', 'Eleven minutes. Personal best. Can’t get back up, though. My knees are made of jelly and regret.']]],
        ['What’s a snow imp?', [['Professor Thistlecog', 'A little cloud with big opinions. Flurry’s not wicked, just… bored. And very, very good at being annoying.']]],
      ] },
      ['Professor Thistlecog', 'To reach the station: take the Switchback Trail past the barn, cross Yeti’s Pass, then ride the cable car to the summit.'],
      ['Professor Thistlecog', 'There’s a yeti who sits in the pass. Lovely chap. Enormous. Rather in the way.'],
      ['Professor Thistlecog', 'Here, supplies money. Science is expensive, but I am generous. Off you go, and do mind the icicles!'],
      () => { setF('frost_met_prof'); addCoins(10, 620, 340); toast('The Professor gave you 10 coins'); },
    ]);
    return;
  }
  const lines = [];
  if (!F('frost_saw_yeti')) lines.push('The trail is to the right, past Butterhorn’s pen. Up, up, up! Jump from ledge to ledge. Mind the slippery ice ones.');
  else if (!F('frost_cocoa_asked')) lines.push('Rumbleton is freezing? Hettie’s Avalanche Cocoa could thaw a glacier. The lodge is right behind me.');
  else if (!has('frost_hotcocoa')) lines.push('Cocoa, eh? Hettie’s recipe is a closely guarded secret. Follow it EXACTLY. She will know if you don’t. She always knows.');
  else lines.push('Is that cocoa I smell? Get it up to Rumbleton before it… well, it’s in a thermos. Take your time. But hurry!');
  say([['Professor Thistlecog', lines[0]], { choices: [
    ['Tell me about Nimbus.', [['Professor Thistlecog', 'Nimbus is a cloud-making, sun-polishing, breeze-whistling marvel. It even has a weathervane on its head. Shaped like a fish. Fish are very aerodynamic.']]],
    ['Nice scarf.', [['Professor Thistlecog', 'Isn’t it? Pink! My very favourite colour. Knitted it myself in the year of the Great Drizzle.', { mood: 'happy' }]]],
    ['What do you think of Professor Sleet?', [['Professor Thistlecog', 'Sleet? Charming chap! Very keen. Asks a LOT of questions about Nimbus. Where the crystal goes, which way round, that sort of thing.'], ['Professor Thistlecog', 'Funny thing, though. I’ve never once seen him actually write anything down.']]],
    ...frostAccuseChoices(),
    ['Bye!', []],
  ] }]);
}
function frostTillyTalk() {
  if (F('frost_snowman_done')) { say([['Minna', rnd(['Sir Frostington says thank you. He says it with his eyes.', 'He’s the best-dressed knight on the whole mountain!', 'Next I’m making him a horse. A snow horse. Called Slushy.'])]]); return; }
  if (has('frost_hat')) { say([['Minna', 'Is that… SIR FROSTINGTON’S HAT?! Put it on him! Use it on him, quick!', { mood: 'wow' }]]); return; }
  say([
    ['Minna', 'This is Sir Frostington. He’s a knight. Of snow.'],
    ['Minna', 'But the wind stole his top hat! A knight with no hat is just a… a lumpy man.', { mood: 'sad' }],
    { choices: [
      ['Where did it blow?', [['Minna', 'Up the trail! I saw it go whooshing up and up. I’m not allowed past the barn.'], ['Minna', 'If you find it, I’ll tell you a secret. A REAL one.']]],
      ['He looks great without it.', [['Minna', 'Don’t say that in front of him. He’s sensitive.']]],
    ] },
    () => setF('frost_tilly_asked'),
  ]);
}
function frostHatUse(id) {
  if (id !== 'frost_hat') return false;
  take('frost_hat'); setF('frost_snowman_done');
  say([[null, 'You place the top hat on Sir Frostington’s head. It fits perfectly.'], ['Minna', 'He’s a KNIGHT again! Thank you thank you thank you!', { mood: 'happy' }],
    ['Minna', 'Okay, the secret. Promise not to tell? I buried my pocket money in his bottom snowball for safekeeping. You can have it!'],
    () => { sfx('magic'); burst(1220, 380, ['#fff', '#ffd25a'], 18); frostSecret('secret_frost_snowman', 25, 1220, 380); }]);
  return true;
}
function frostYakTalk() {
  if (F('frost_yak_brushed')) { say([[null, rnd(['Butterhorn tosses her glossy fur like a shampoo advert.', 'Butterhorn hums a low, contented MRRRMM.', 'Butterhorn looks at you like you’re her favourite person. You are.'])]]); return; }
  say([
    ['Butterhorn', 'HRRRMPH.'],
    [null, 'Butterhorn’s fur is a tangled, frosty mess. She glares at you through her bangs.'],
    { choices: [
      ['Pat her nose', [[null, 'She huffs a hot cloud of steam right into your face. Rude, but fair.']]],
      ['May I have some milk?', [[null, 'Butterhorn turns her back on you. Pointedly.'], ['me', 'Maybe the sign on her pen says something useful.']]],
      ['Tell her she looks nice', [['Butterhorn', 'Hrrm?'], [null, 'Her ears twitch. She looks down at her matted fur and sighs a long, sad, yak sigh.']]],
    ] },
  ]);
}
function frostYakUse(id) {
  if (id === 'frost_brush') {
    if (F('frost_yak_brushed')) { say([[null, 'She’s already gorgeous. Any more brushing and she’ll float away.']]); return true; }
    setF('frost_yak_brushed');
    say([[null, 'You brush out every tangle and knot. Snow clumps fall away. Butterhorn closes her eyes in bliss.'], { wait: 0.6 }, () => { sfx('magic'); sparkle(2700, 360, '#fff6c8', 20); }, ['Butterhorn', 'MRRRRRMMMM.'], [null, 'She looks absolutely luxurious. She knows it, too.']]);
    return true;
  }
  if (id === 'frost_pail') {
    if (!F('frost_yak_brushed')) { say([[null, 'Butterhorn kicks the pail. CLANG! It rolls back to your feet.'], ['me', 'She’s not in the mood. Maybe she needs to feel fabulous first.']]); sfx('bong'); return true; }
    take('frost_pail'); give('frost_milk');
    say([[null, 'Butterhorn stands proudly while you fill the pail with warm, creamy yak milk.'], ['me', 'Thanks, Butterhorn! You look luxurious.'], ['Butterhorn', 'MRRM.', { mood: 'happy' }]]);
    return true;
  }
  return false;
}

// ============================================================
// THE TOASTY MITTEN (lodge interior)
// ============================================================
function frostFireplace(c, x, gy) {
  // stone hearth, chimney breast up to the ceiling, mantel with mugs + clock
  c.fillStyle = 'rgba(30,10,10,.35)'; c.fillRect(x + 70, 0, 120, gy - 200);
  rr(c, x + 76, -10, 108, gy - 190, 4); fs(c, '#9a8f9e', 3); frostStones(c, x + 77, -9, 106, gy - 192, '#a59aa8', 20); rr(c, x + 76, -10, 108, gy - 190, 4); fs(c, null, 3);
  rr(c, x, gy - 190, 180, 190, 8); fs(c, '#9a8f9e', 3);
  frostStones(c, x + 1, gy - 189, 178, 188, '#a59aa8', 20);
  rr(c, x, gy - 190, 180, 190, 8); fs(c, null, 3);
  rr(c, x - 12, gy - 204, 204, 20, 4); fs(c, '#7a4527', 3);
  c.fillStyle = 'rgba(255,230,190,.2)'; c.fillRect(x - 8, gy - 201, 196, 4);
  c.beginPath(); c.moveTo(x + 30, gy); c.lineTo(x + 30, gy - 80); c.arc(x + 90, gy - 80, 60, Math.PI, 0); c.lineTo(x + 150, gy); c.closePath(); fs(c, '#2a1a24', 3);
  c.save(); c.clip(); c.fillStyle = 'rgba(80,30,20,.6)'; for (let i = 0; i < 5; i++) c.fillRect(x + 34 + i * 24, gy - 140, 3, 140); c.restore();
  for (let i = -3; i <= 3; i++) { const a = Math.PI + (i + 3) / 6 * Math.PI; c.save(); c.translate(x + 90 + Math.cos(a) * 66, gy - 80 + Math.sin(a) * 66); c.rotate(a + Math.PI / 2); rr(c, -9, -8, 18, 16, 3); fs(c, i === 0 ? '#c8b8a8' : '#b0a2b0', 2); c.restore(); }
  rr(c, x + 20, gy - 10, 140, 10, 3); fs(c, '#5a4a5a', 2);
  // iron grate + logs
  rr(c, x + 44, gy - 16, 92, 12, 5); fs(c, '#7a4527', 2); rr(c, x + 58, gy - 26, 64, 11, 5); fs(c, '#8a5a35', 2);
  c.strokeStyle = '#3a3350'; c.lineWidth = 3; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(x + 50 + i * 20, gy - 2); c.lineTo(x + 50 + i * 20, gy - 20); c.stroke(); }
  // mantel things
  for (let i = 0; i < 3; i++) { rr(c, x + 14 + i * 26, gy - 224, 16, 20, 4); fs(c, ['#e8524a', '#4a7bd8', '#ffd25a'][i], 2); c.beginPath(); c.arc(x + 30 + i * 26, gy - 214, 4, -1.2, 1.2); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); }
  circ(c, x + 150, gy - 222, 15); fs(c, '#c9a24a', 2.5); circ(c, x + 150, gy - 222, 11); fs(c, '#fff8ea', 1.5);
  c.beginPath(); c.moveTo(x + 150, gy - 222); c.lineTo(x + 150, gy - 230); c.moveTo(x + 150, gy - 222); c.lineTo(x + 156, gy - 220); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
  for (const cx of [x + 96, x + 118]) { rr(c, cx - 3, gy - 232, 6, 28, 2); fs(c, '#fff3d6', 1.5); }
  // pine garland with red berries along the mantel
  c.strokeStyle = '#2f6a4a'; c.lineWidth = 7; c.beginPath(); c.moveTo(x - 10, gy - 186); for (let i = 1; i <= 4; i++) c.quadraticCurveTo(x - 10 + (i - 0.5) * 51, gy - 168, x - 10 + i * 51, gy - 186); c.stroke();
  c.strokeStyle = '#4f9a6a'; c.lineWidth = 3; c.stroke();
  c.fillStyle = '#e8524a'; for (let i = 0; i < 8; i++) { circ(c, x - 2 + i * 26, gy - 176 + (i % 2) * 5, 3); c.fill(); }
  // hanging stockings
  for (const [sx, col] of [[x + 20, '#e8524a'], [x + 160, '#62c6c9']]) { c.beginPath(); c.moveTo(sx - 7, gy - 186); c.lineTo(sx + 7, gy - 186); c.lineTo(sx + 7, gy - 160); c.quadraticCurveTo(sx + 18, gy - 160, sx + 16, gy - 150); c.lineTo(sx - 4, gy - 148); c.quadraticCurveTo(sx - 7, gy - 152, sx - 7, gy - 160); c.closePath(); fs(c, col, 2); rr(c, sx - 9, gy - 190, 18, 7, 2); fs(c, '#fff8ea', 1.5); }
  // poker set + log basket
  rr(c, x + 190, gy - 70, 4, 70, 2); fs(c, '#3a3350', 1.5); c.beginPath(); c.moveTo(x + 192, gy - 70); c.lineTo(x + 200, gy - 78); c.lineWidth = 2; c.stroke();
  rr(c, x - 54, gy - 34, 46, 34, 6); fs(c, '#a0623d', 2.5); c.strokeStyle = 'rgba(70,30,20,.5)'; c.lineWidth = 1.5; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(x - 50, gy - 30 + i * 8); c.lineTo(x - 12, gy - 30 + i * 8); c.stroke(); }
  for (let i = 0; i < 3; i++) { circ(c, x - 44 + i * 13, gy - 38, 6); fs(c, '#d9a56a', 1.5); }
}
function frostFireLive(c, x, gy) {
  const f = frostFlick(1);
  frostGlow(c, x + 90, gy - 40, 170, '255,150,60', 0.42 * f);
  c.save(); c.beginPath(); c.moveTo(x + 30, gy); c.lineTo(x + 30, gy - 80); c.arc(x + 90, gy - 80, 60, Math.PI, 0); c.lineTo(x + 150, gy); c.closePath(); c.clip();
  frostGlow(c, x + 90, gy - 30, 70, '255,200,90', 0.6 * f);
  for (let layer = 0; layer < 3; layer++) for (let i = 0; i < 5; i++) {
    const fx = x + 52 + i * 19, fh = (44 + Math.sin(T * 9 + i * 2 + layer) * 10 + (i === 2 ? 22 : 0)) * (1 - layer * 0.3);
    c.fillStyle = ['#ff6a2a', '#ffa83a', '#ffe58a'][layer];
    c.beginPath(); c.moveTo(fx - 12 + layer * 3, gy - 14); c.quadraticCurveTo(fx - 8 + Math.sin(T * 7 + i) * 4, gy - 14 - fh * 0.6, fx + Math.sin(T * 5 + i + layer) * 4, gy - 14 - fh); c.quadraticCurveTo(fx + 10, gy - 14 - fh * 0.5, fx + 12 - layer * 3, gy - 14); c.closePath(); c.fill();
  }
  c.restore();
  rr(c, x + 58, gy - 26, 64, 11, 5); fs(c, '#8a5a35', 2);
  c.fillStyle = `rgba(255,120,40,${0.6 + Math.sin(T * 6) * 0.2})`; for (let i = 0; i < 6; i++) { circ(c, x + 60 + i * 12, gy - 18 + Math.sin(i) * 2, 2.5); c.fill(); }
  // sparks drifting up
  for (let i = 0; i < 6; i++) { const k = frostMod(T * 0.6 + i / 6, 1); c.fillStyle = `rgba(255,210,120,${1 - k})`; circ(c, x + 90 + Math.sin(T * 3 + i * 2) * 20 * k, gy - 30 - k * 100, 1.6); c.fill(); }
}
function frostLodgeInStatic(c) {
  frostLogWall(c, 0, 1200, 0, 460, '#b9774a');
  // ceiling boards + cross beam
  frostPlankWall(c, 0, 1200, 0, 26, '#6a3a22', 60);
  c.fillStyle = vgrad(c, 26, 80, ['rgba(40,15,10,.45)', 'rgba(40,15,10,0)']); c.fillRect(0, 26, 1200, 54);
  // wainscot
  frostPlankWall(c, 0, 1200, 380, 460, '#8a5232', 30);
  rr(c, -4, 372, 1208, 12, 3); fs(c, '#6a3a22', 2.5); c.fillStyle = 'rgba(255,220,180,.2)'; c.fillRect(0, 374, 1200, 3);
  rr(c, -4, 448, 1208, 12, 2); fs(c, '#5a2e1c', 2);
  // posts with braces + the long beam
  for (const x of [60, 420, 780]) {
    rr(c, x, 0, 26, 460, 4); fs(c, '#7a4527', 2.5);
    c.strokeStyle = 'rgba(40,15,10,.35)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x + 8, 0); c.lineTo(x + 9, 460); c.moveTo(x + 17, 0); c.lineTo(x + 16, 460); c.stroke();
    c.fillStyle = 'rgba(255,230,190,.15)'; c.fillRect(x + 3, 0, 4, 460);
    for (const k of [-1, 1]) { c.beginPath(); c.moveTo(x + 13 + k * 13, 150); c.lineTo(x + 13 + k * 60, 150); c.lineTo(x + 13 + k * 13, 200); c.closePath(); fs(c, '#6a3a22', 2); }
  }
  rr(c, 0, 138, 1200, 14, 2); fs(c, '#6a3a22', 2); c.fillStyle = 'rgba(255,220,180,.18)'; c.fillRect(0, 140, 1200, 3);
  // window light shaft across the room
  c.fillStyle = frostClear() ? 'rgba(255,250,215,.16)' : 'rgba(220,230,255,.1)'; c.beginPath(); c.moveTo(210, 110); c.lineTo(320, 110); c.lineTo(560, 460); c.lineTo(330, 460); c.closePath(); c.fill();
  // door with frame, coat hooks, boots and a mat
  rr(c, 70, 346, 84, 118, 8); fs(c, '#6a3a22', 2.5);
  door(c, 80, 460, 64, 104, '#3f9f6a');
  c.strokeStyle = 'rgba(20,60,35,.45)'; c.lineWidth = 2; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(80 + i * 16, 376); c.lineTo(80 + i * 16, 458); c.stroke(); }
  rr(c, 154, 300, 46, 8, 2); fs(c, '#6a3a22', 2);
  for (const [hx, col, kind] of [[162, '#e8524a', 'scarf'], [180, '#4a7bd8', 'hat'], [196, '#ffd25a', 'scarf']]) { circ(c, hx, 312, 3); fs(c, '#3a3350', 1.5); if (kind === 'scarf') { rr(c, hx - 4, 312, 8, 46, 3); fs(c, col, 2); c.fillStyle = 'rgba(255,255,255,.6)'; for (let y = 320; y < 356; y += 10) c.fillRect(hx - 4, y, 8, 3); } else { c.beginPath(); c.arc(hx, 326, 10, Math.PI, 0); c.closePath(); fs(c, col, 2); circ(c, hx, 314, 4); fs(c, '#fff', 1.5); } }
  for (const bx of [166, 188]) { rr(c, bx - 6, 432, 14, 22, 3); fs(c, '#5a3a2a', 2); rr(c, bx - 6, 448, 22, 8, 3); fs(c, '#3a2a2a', 1.5); c.fillStyle = '#fff'; ell(c, bx + 1, 434, 7, 3); c.fill(); }
  frostWindowSnow(c, 210, 110, 110, 90);
  // curtains on a rod
  rr(c, 194, 92, 142, 6, 3); fs(c, '#3a3350', 1.5);
  for (const [cx, k] of [[200, 1], [330, -1]]) { c.beginPath(); c.moveTo(cx - 8 * k, 96); c.lineTo(cx + 22 * k, 96); c.quadraticCurveTo(cx + 6 * k, 150, cx + 14 * k, 214); c.lineTo(cx - 8 * k, 214); c.closePath(); fs(c, '#b0405a', 2); c.strokeStyle = 'rgba(80,20,40,.4)'; c.lineWidth = 1.5; for (let i = 1; i < 3; i++) { c.beginPath(); c.moveTo(cx + (i * 7 - 4) * k, 98); c.quadraticCurveTo(cx + i * 4 * k, 150, cx + i * 6 * k, 212); c.stroke(); } }
  frostFireplace(c, 260, 460);
  // framed pictures: a yeti, Hettie's mother, the mountain
  for (const [x, y, kind] of [[520, 200, 'yeti'], [660, 196, 'mum'], [735, 196, 'peak']]) {
    rr(c, x - 34, y - 28, 68, 56, 4); fs(c, '#c9a24a', 2.5); rr(c, x - 27, y - 21, 54, 42, 2); fs(c, kind === 'peak' ? '#9fd2f8' : kind === 'mum' ? '#f4e0c0' : '#cfe8ff', 2);
    c.save(); rr(c, x - 27, y - 21, 54, 42, 2); c.clip();
    if (kind === 'peak') { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x - 27, y + 21); c.lineTo(x - 4, y - 10); c.lineTo(x + 8, y + 2); c.lineTo(x + 16, y - 4); c.lineTo(x + 27, y + 21); c.fill(); }
    else if (kind === 'yeti') { c.fillStyle = '#f3f6ff'; circ(c, x, y + 12, 18); c.fill(); circ(c, x, y - 6, 12); c.fill(); c.fillStyle = '#a9c2ee'; ell(c, x, y - 5, 8, 6); c.fill(); c.fillStyle = '#7a5ac8'; rr(c, x + 10, y + 4, 8, 10, 2); c.fill(); c.fillStyle = INK; circ(c, x - 3, y - 6, 1.2); c.fill(); circ(c, x + 3, y - 6, 1.2); c.fill(); }
    else { c.fillStyle = '#c98d62'; circ(c, x, y - 2, 10); c.fill(); c.fillStyle = '#d8d8e4'; circ(c, x, y - 12, 7); c.fill(); c.fillStyle = '#7a5ac8'; c.beginPath(); c.moveTo(x - 16, y + 21); c.quadraticCurveTo(x, y + 4, x + 16, y + 21); c.fill(); }
    c.restore();
  }
  frostPlaque(c, 520, 236, 'Sunday regular', '#fff3d6', 8);
  // pantry shelves under the beam
  for (const sy of [208, 262]) { rr(c, 876, sy, 90, 8, 2); fs(c, '#7a4527', 2); }
  for (let i = 0; i < 4; i++) { rr(c, 882 + i * 21, 186, 16, 22, 4); fs(c, ['#ffe1a0', '#ffc9dc', '#d9f0c0', '#cfe8ff'][i], 1.5); rr(c, 883 + i * 21, 182, 14, 6, 2); fs(c, '#a0623d', 1); }
  for (let i = 0; i < 3; i++) { rr(c, 884 + i * 28, 238, 22, 24, 3); fs(c, ['#e8524a', '#7a5ac8', '#4fb06a'][i], 1.5); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(888 + i * 28, 246, 14, 5); }
  // armchair with buttons and a knitted throw
  rr(c, 470, 350, 100, 110, 18); fs(c, '#4a7bd8', 3);
  c.fillStyle = 'rgba(20,40,90,.45)'; for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) { circ(c, 492 + k * 28, 372 + r * 22, 2.5); c.fill(); }
  c.beginPath(); c.moveTo(472, 360); c.quadraticCurveTo(500, 352, 520, 370); c.lineTo(530, 420); c.lineTo(476, 430); c.closePath(); fs(c, '#e8a23a', 2); c.strokeStyle = 'rgba(160,80,20,.5)'; c.lineWidth = 1.5; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(476, 372 + i * 14); c.lineTo(524, 380 + i * 12); c.stroke(); }
  rr(c, 460, 390, 24, 70, 10); fs(c, '#3a63b8', 2.5); rr(c, 556, 390, 24, 70, 10); fs(c, '#3a63b8', 2.5);
  // side table (its top is the platform at y=390)
  rr(c, 590, 390, 100, 14, 4); fs(c, '#a0623d', 2.5); rr(c, 600, 404, 10, 56, 2); fs(c, '#7a4527', 2); rr(c, 670, 404, 10, 56, 2); fs(c, '#7a4527', 2);
  rr(c, 604, 430, 72, 6, 2); fs(c, '#7a4527', 1.5); for (let i = 0; i < 2; i++) { rr(c, 612 + i * 24, 416, 18, 14, 2); fs(c, ['#e8524a', '#4a7bd8'][i], 1.5); }
  rr(c, 620, 372, 16, 18, 4); fs(c, '#ffd25a', 2); rr(c, 646, 374, 16, 16, 4); fs(c, '#e8524a', 2);
  ell(c, 674, 388, 12, 3); fs(c, '#fff8ea', 1.5); for (let i = 0; i < 3; i++) { circ(c, 668 + i * 6, 384, 3); fs(c, '#c98a5a', 1); }
  // shelf jars
  for (let i = 0; i < 4; i++) { rr(c, 712 + i * 32, 240, 22, 30, 5); fs(c, ['#cfe8ff', '#ffe1a0', '#ffc9dc', '#d9f0c0'][i], 2); rr(c, 714 + i * 32, 234, 18, 8, 2); fs(c, '#a0623d', 1.5); c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(716 + i * 32, 246, 3, 16); c.fillStyle = '#fff8ea'; c.fillRect(714 + i * 32, 254, 18, 8); }
  // counter: panels, cocoa tins, a cake under a glass dome, a bell
  rr(c, 760, 380, 190, 80, 6); fs(c, '#a0623d', 3);
  for (let i = 0; i < 4; i++) { rr(c, 770 + i * 45, 392, 38, 56, 4); fs(c, '#8a5232', 1.8); c.fillStyle = 'rgba(255,220,180,.15)'; c.fillRect(772 + i * 45, 394, 34, 3); }
  rr(c, 750, 370, 210, 16, 4); fs(c, '#d9a56a', 3);
  for (let i = 0; i < 3; i++) { rr(c, 762 + i * 22, 344, 18, 26, 3); fs(c, ['#e8524a', '#6a3a22', '#e8524a'][i], 2); c.fillStyle = '#c9a24a'; c.fillRect(762 + i * 22, 344, 18, 5); }
  ell(c, 930, 368, 22, 4); fs(c, '#c9a24a', 2); rr(c, 916, 348, 28, 18, 6); fs(c, '#f4c8d8', 2); c.fillStyle = '#e8524a'; circ(c, 930, 346, 3); c.fill();
  c.beginPath(); c.arc(930, 366, 21, Math.PI, 0); c.fillStyle = 'rgba(220,240,255,.35)'; c.fill(); c.lineWidth = 2; c.strokeStyle = 'rgba(34,28,53,.6)'; c.stroke(); c.fillStyle = 'rgba(255,255,255,.7)'; ell(c, 920, 352, 4, 8, -0.4); c.fill();
  c.beginPath(); c.arc(896, 368, 8, Math.PI, 0); fs(c, '#e0b04e', 2); circ(c, 896, 358, 2.5); fs(c, '#e0b04e', 1.5);
  // cast-iron stove, pipe to the ceiling
  rr(c, 1032, 26, 16, 270, 3); fs(c, '#3a3350', 2.5); for (let y = 60; y < 290; y += 50) { rr(c, 1029, y, 22, 6, 2); fs(c, '#2a2440', 1.5); }
  rr(c, 1028, 26, 24, 10, 2); fs(c, '#2a2440', 2);
  rr(c, 980, 340, 120, 110, 10); fs(c, '#3a3350', 3);
  c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(986, 346, 8, 96);
  rr(c, 994, 400, 92, 44, 6); fs(c, '#221c35', 2);
  for (const lx of [988, 1088]) { rr(c, lx - 4, 446, 10, 14, 3); fs(c, '#2a2440', 1.5); }
  rr(c, 972, 330, 136, 12, 4); fs(c, '#4a4462', 2.5);
  ell(c, 1040, 334, 46, 8); fs(c, '#5c6984', 2.5); rr(c, 1006, 290, 68, 44, 8); fs(c, '#b7c3d8', 3);
  c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(1012, 296, 6, 30);
  rr(c, 1072, 296, 30, 6, 3); fs(c, '#7a4527', 2);
  frostText(c, 'HEARTH & CO.', 1040, 362, 9, '#c9a24a');
  // recipe card pinned on the wall
  c.save(); c.translate(1150, 250); c.rotate(0.06); c.fillStyle = 'rgba(30,10,10,.25)'; rr(c, -33, -22, 72, 52, 3); c.fill(); rr(c, -36, -26, 72, 52, 3); fs(c, '#fff8ea', 2.5); c.fillStyle = '#e8524a'; c.fillRect(-36, -26, 72, 9); c.fillStyle = 'rgba(34,28,53,.45)'; for (let i = 0; i < 4; i++) c.fillRect(-28, -10 + i * 8, 50 - (i % 2) * 14, 2.5); circ(c, 0, -24, 3); fs(c, '#4a7bd8', 1.5); c.restore();
}
function frostLodgeInLive(c) {
  frostFireLive(c, 260, 460);
  // candles on the mantel
  for (const cx of [356, 378]) { const fl = Math.sin(T * 12 + cx) * 1.2; frostGlow(c, cx, 220, 26, '255,210,120', 0.5); c.fillStyle = '#ffd25a'; ell(c, cx + fl * 0.4, 222, 2.6, 5 + fl); c.fill(); c.fillStyle = '#fff6d0'; ell(c, cx, 223, 1.2, 2.5); c.fill(); }
  // hanging oil lamps on chains
  for (const [lx, k] of [[600, 0], [900, 2]]) { const sw = Math.sin(T * 1.1 + k) * 2; c.strokeStyle = '#3a3350'; c.lineWidth = 2; c.setLineDash([3, 2]); c.beginPath(); c.moveTo(lx, 26); c.lineTo(lx + sw, 76); c.stroke(); c.setLineDash([]); frostLantern(c, lx + sw, 96, true, k); }
  // steam from mugs and the cocoa pot
  for (let i = 0; i < 2; i++) frostSteamPuff(c, 628 + i * 26, 368, frostMod(T * 0.5 + i / 2, 1), 0.35);
  for (let i = 0; i < 3; i++) frostSteamPuff(c, 1030 + i * 10, 284, frostMod(T * 0.6 + i / 3, 1), 0.8);
  // stove firebox glow
  frostGlow(c, 1040, 422, 70, '255,140,60', 0.35 * frostFlick(3));
  for (let i = 0; i < 3; i++) { c.fillStyle = ['#ff8a3a', '#ffd25a', '#ff5a3a'][i]; ell(c, 1018 + i * 22, 432 - Math.abs(Math.sin(T * 8 + i)) * 4, 7, 10); c.fill(); }
  // hanging mittens on a line
  c.beginPath(); c.moveTo(440, 60); c.quadraticCurveTo(560, 90, 680, 60); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
  for (let i = 0; i < 4; i++) { c.save(); c.translate(470 + i * 60, 74 + Math.sin(i) * 4); c.rotate(Math.sin(T + i) * 0.08); c.fillStyle = '#c9a26a'; c.fillRect(-2, -6, 4, 8); rr(c, -10, 0, 20, 26, 8); fs(c, ['#e8524a', '#62c6c9', '#ffd25a', '#7a5ac8'][i], 2); rr(c, 6, 4, 8, 12, 4); fs(c, ['#e8524a', '#62c6c9', '#ffd25a', '#7a5ac8'][i], 2); c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(-10, 18, 20, 3); c.restore(); }
  // dust motes in the window light
  for (let i = 0; i < 10; i++) { const k = frostMod(T * 0.05 + hash(i), 1), x = 230 + hash(i + 3) * 200 + k * 120, y = 140 + k * 300 + Math.sin(T + i) * 8; c.fillStyle = `rgba(255,250,220,${0.5 * Math.sin(k * Math.PI)})`; circ(c, x, y, 1.5); c.fill(); }
}
SCENES.frost_lodge = {
  id: 'frost_lodge', island: 'frost', name: 'The Toasty Mitten', w: 1200, h: 540, ground: 'floor', music: 'frostinside',
  grounds: [[0, 1200, 460]],
  plats: [
    { x: 590, y: 390, w: 100, s: 'wood', draw: () => { } },
    { x: 700, y: 270, w: 140, s: 'shelf' },
    { x: 880, y: 150, w: 280, s: 'wood', draw: (c, p) => { rr(c, p.x - 20, p.y, p.w + 60, 22, 6); fs(c, '#7a4527', 2.5); c.strokeStyle = 'rgba(40,15,10,.35)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(p.x - 16, p.y + 8); c.lineTo(p.x + p.w + 36, p.y + 9); c.moveTo(p.x - 16, p.y + 15); c.lineTo(p.x + p.w + 36, p.y + 14); c.stroke(); c.fillStyle = 'rgba(255,230,190,.25)'; c.fillRect(p.x - 16, p.y + 2, p.w + 52, 3); for (const bx of [p.x + 10, p.x + p.w - 10]) { rr(c, bx - 6, p.y + 4, 12, 14, 2); fs(c, '#3a3350', 1.5); } } },
  ],
  bg(c) { c.fillStyle = '#3a2420'; c.fillRect(0, 0, W, H); },
  back(c) { frostCache(c, 'lodge', 0, 0, 1200, 460, frostLodgeInStatic); frostLodgeInLive(c); },
  mid(c) {
    frostCache(c, 'lodgeg', 0, 458, 1200, 82, (cc) => {
      ell(cc, 360, 478, 160, 14); fs(cc, '#b0405a', 2.5); ell(cc, 360, 478, 124, 10); fs(cc, '#e8a23a', 2); ell(cc, 360, 478, 86, 7); fs(cc, '#62a07a', 1.5); ell(cc, 360, 478, 46, 4); fs(cc, '#fff3d6', 1.2);
      ell(cc, 870, 480, 110, 9); fs(cc, '#4a7bd8', 2); cc.strokeStyle = 'rgba(255,255,255,.5)'; cc.lineWidth = 1.5; cc.setLineDash([4, 4]); ell(cc, 870, 480, 96, 6); cc.stroke(); cc.setLineDash([]);
      ell(cc, 112, 476, 46, 6); fs(cc, '#8a6a4a', 1.5);
    });
  },
  front(c) { frostGlow(c, 350, 380, 340, '255,150,70', 0.1 * frostFlick(7)); },
  actors: [
    { name: 'Exit', door: 'frost_camp', spawn: { x: 920, y: 460 }, x: 112, y: 460, w: 70, h: 110 },
    { name: 'Pudding', x: 360, y: 460, w: 70, h: 44, voice: 1.6, draw: (c, t) => frostCat(c, t), talk() { say([[null, rnd(['Pudding is asleep. Pudding is always asleep. Pudding is a professional.', 'Pudding’s tail twitches. She is dreaming of fish. Big ones.', 'You pat Pudding. A tiny purr, like a kettle very far away.'])]]); } },
    { name: 'Grandpa Wendell', x: 520, y: 448, look: FROST_LOOK.wendell, voice: 0.7, talk() {
      say([['Grandpa Wendell', 'Eh? A young adventurer! Sit, sit. Have I told you about the Winter of ’52?', { mood: 'happy' }],
        { choices: [
          ['Tell me a story!', [['Grandpa Wendell', rnd(['Snow so deep we tunnelled to the post office. Penguins charged us extra for the tunnel.', 'I once arm-wrestled a yeti. Lost. Lovely fellow, though. Gave me a biscuit.', 'Back in my day we didn’t have weather machines. We had a man called Doug who licked his finger and held it up.'])]]],
          ['Any secrets in this lodge?', [['Grandpa Wendell', 'Hah! When I was a lad I hid a golden marshmallow up on the high rafter beam. Lucky charm.'], ['Grandpa Wendell', 'Climb the table, then the shelf, then hop to the beam. Knees won’t let me now. Yours might!']]],
          ['Maybe later.', [['Grandpa Wendell', 'Later! Ha. At my age, later is a bold plan.']]],
        ] }]);
    } },
    { name: 'Hettie', x: 850, y: 460, look: FROST_LOOK.hettie, voice: 1.05, use(id) { return frostHettieUse(id); }, talk() { frostHettieTalk(); } },
    { name: 'Cocoa Stove', x: 1040, y: 460, w: 120, h: 170, hint: 'Use: Hettie’s Stove', talk() { frostStoveOpen(); } },
    { name: 'Recipe Card', x: 1150, y: 300, w: 80, h: 70, read: () => frostRecipeNote() },
  ],
  pickups: [
    { key: 'frost_c_lodge1', coin: 5, x: 740, y: 236 }, { key: 'frost_c_lodge2', coin: 5, x: 800, y: 236 },
    { key: 'secret_frost_rafters', item: 'frost_goldmallow', secret: true, x: 1100, y: 112 },
  ],
};
function frostHettieTalk() {
  const H_ = 'Hettie';
  if (F('frost_clear')) { say([[H_, rnd(['Blue skies! I’ve sold forty cocoas to sledders already. My arm’s tired. Happy tired.', 'Rumbleton came by for a refill. He drank the whole pot. Then he did the washing up. Lovely boy.'])]]); return; }
  if (F('frost_yeti_warm')) { say([[H_, 'Rumbleton warm again! You clever thing. Now go fix that dratted machine so I can see my own garden.']]); return; }
  if (has('frost_hotcocoa')) { say([[H_, 'Up the mountain with you! That thermos will keep it hot. Go, go!']]); return; }
  if (has('frost_cocoa')) { say([[H_, 'Lovely cocoa! But it’ll freeze into a cocoa-sicle before you reach the pass.'], [H_, 'Bodil sells a self-warming thermos at the gear shop next door. Pour it in there.']]); return; }
  if (!F('frost_saw_yeti')) {
    say([[H_, 'Welcome to the Toasty Mitten, dear! Warmest lodge on the mountain. Also the only lodge.', { mood: 'happy' }],
      { choices: [
        ['What’s good here?', [[H_, 'My Avalanche Cocoa. Famous across six islands! Well. It would be, if this blizzard hadn’t cleaned out my pantry.']]],
        ['Who’s the old man by the fire?', [[H_, 'That’s Wendell. He’s been telling the same eleven stories since before I was born. They get better every year.']]],
        ['Just warming up!', [[H_, 'Take all the time you need. Mind Pudding, she’s… well, she won’t move. She never moves.']]],
      ] }]);
    return;
  }
  if (!F('frost_cocoa_asked')) {
    say([[H_, 'Rumbleton’s freezing up in the pass? Oh, the poor dear! He used to come in every Sunday for a mug.', { mood: 'sad' }],
      [H_, 'Nothing warms a yeti like my Avalanche Cocoa. But the blizzard has cleaned me out. I need three things.'],
      [H_, 'First, fresh milk from Butterhorn the yak, over by the barn. Here’s my pail. She can be… particular.'],
      () => give('frost_pail'),
      [H_, 'Second, my marshmallow delivery. It’s been stuck at the Penguin Post for a week. Here’s the parcel slip.'],
      () => give('frost_slip'),
      [H_, 'Third, a sprig of snowmint. It only grows by the warm vent, halfway up the Switchback Trail.'],
      [H_, 'And here’s the recipe card. Follow it to the LETTER. Use my stove when you’ve got everything.'],
      () => { give('frost_recipe'); setF('frost_cocoa_asked'); },
      { choices: [
        ['I thought your recipe was secret?', [[H_, 'It is! Which is why I’m trusting you with it. Don’t show the Professor. He peeks.']]],
        ['On it!', [[H_, 'That’s the spirit!', { mood: 'happy' }]]],
      ] }]);
    return;
  }
  const m = frostCocoaMissing();
  if (m.length) { say([[H_, 'Still missing: ' + m.join(', ') + '.'], [H_, rnd(['Butterhorn only gives milk when she feels pretty. Don’t we all.', 'The Penguins keep parcels on very high shelves. Nobody knows why. Least of all the penguins.', 'Snowmint smells like a cold breeze that tells good jokes.'])]]); return; }
  say([[H_, 'You’ve got everything! The stove’s all yours. Read the card, follow it exactly, and pour it into a mug at the end.', { mood: 'happy' }]]);
}
function frostHettieUse(id) {
  if (['frost_milk', 'frost_parcel', 'frost_mint'].includes(id)) { say([['Hettie', 'Lovely! Keep hold of it, dear. When you have all three, use my stove.']]); return true; }
  if (id === 'frost_goldmallow') { say([['Hettie', 'My GOLDEN MARSHMALLOW! Wendell hid that fifty years ago! Oh, you keep it. It suits you.', { mood: 'wow' }]]); return true; }
  if (id === 'frost_cocoa' || id === 'frost_hotcocoa') { say([['Hettie', 'That’s for Rumbleton, dear, not me! Though I could use a sip…']]); return true; }
  return false;
}
function frostStoveOpen() {
  if (F('frost_cocoa_made')) { say([['Hettie', 'One batch is all the milk I had, dear. Rumbleton’s cocoa is in your hands now.']]); return; }
  if (!F('frost_cocoa_asked')) { say([['Hettie', 'Ah-ah! Hands off my stove, dear. Nobody cooks on that but me. Unless I say so.']]); return; }
  const m = frostCocoaMissing();
  if (m.length) { say([['Hettie', 'You can’t make Avalanche Cocoa without ' + m.join(', ') + ', dear.']]); return; }
  openPuzzle(frostCocoaPuzzle());
}

// ============================================================
// CRAG'S CLIMBING SUPPLY (gear shop)
// ============================================================
function frostPendant(c, x, y, k = 0) {
  c.strokeStyle = '#3a3350'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, y - 14); c.stroke();
  frostGlow(c, x, y + 10, 110, '255,214,130', 0.32 * frostFlick(x + k));
  c.beginPath(); c.moveTo(x - 22, y + 4); c.quadraticCurveTo(x - 18, y - 14, x, y - 16); c.quadraticCurveTo(x + 18, y - 14, x + 22, y + 4); c.closePath(); fs(c, '#3f8a62', 2);
  c.fillStyle = '#fff6d0'; ell(c, x, y + 5, 10, 5); c.fill();
}
function frostGearStatic(c) {
  frostPlankWall(c, 0, 1000, 0, 460, '#e3c184', 28);
  frostPlankWall(c, 0, 1000, 0, 24, '#7a4527', 70);
  c.fillStyle = vgrad(c, 24, 90, ['rgba(80,40,20,.35)', 'rgba(80,40,20,0)']); c.fillRect(0, 24, 1000, 66);
  frostPlankWall(c, 0, 740, 380, 460, '#a8683e', 22);
  rr(c, -4, 372, 748, 12, 3); fs(c, '#7a4527', 2.5); c.fillStyle = 'rgba(255,230,190,.25)'; c.fillRect(0, 374, 740, 3);
  // door, window with a little plant on the sill
  rr(c, 70, 346, 84, 118, 8); fs(c, '#7a4527', 2.5); door(c, 80, 460, 64, 104, '#e8524a');
  frostWindowSnow(c, 190, 120, 100, 90, '#a0623d');
  rr(c, 214, 196, 18, 14, 3); fs(c, '#c8694a', 1.5); for (const [lx, ly, a] of [[218, 192, -0.6], [228, 190, 0.6], [223, 186, 0]]) { ell(c, lx, ly, 6, 3, a); fs(c, '#4fb06a', 1.2); }
  // trail-map poster
  c.save(); c.translate(250, 282); c.rotate(-0.03);
  rr(c, -46, -46, 92, 92, 3); fs(c, '#fff8ea', 2.5); rr(c, -40, -36, 80, 74, 2); fs(c, '#cfe8ff', 1.5);
  c.fillStyle = '#eef6ff'; c.beginPath(); c.moveTo(-40, 38); c.lineTo(-8, -26); c.lineTo(6, -10); c.lineTo(18, -30); c.lineTo(40, 38); c.closePath(); c.fill(); c.lineWidth = 1.5; c.strokeStyle = '#8e9bbb'; c.stroke();
  c.setLineDash([3, 3]); c.strokeStyle = '#e8524a'; c.lineWidth = 2; c.beginPath(); c.moveTo(-30, 34); c.lineTo(-14, 16); c.lineTo(4, 20); c.lineTo(-2, 0); c.lineTo(12, -6); c.lineTo(18, -26); c.stroke(); c.setLineDash([]);
  c.fillStyle = '#c9a24a'; rr(c, 14, -34, 10, 6, 2); c.fill(); frostText(c, 'ROUTES', 0, -41, 8);
  c.restore();
  // pegboard: rope coils, carabiners, helmets, ice axes
  rr(c, 300, 80, 200, 120, 6); fs(c, '#d9b48a', 3);
  c.fillStyle = 'rgba(100,60,30,.35)'; for (let y = 92; y < 196; y += 12) for (let x = 312; x < 496; x += 12) { circ(c, x, y, 1.3); c.fill(); }
  for (let i = 0; i < 3; i++) { const cx = 340 + i * 60; circ(c, cx, 110, 3); fs(c, '#5c5a6e', 1.2); for (let r = 0; r < 3; r++) { c.beginPath(); c.ellipse(cx, 132 + r * 2, 20 - r * 3, 18 - r * 2, 0, 0, TAU); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.lineWidth = 4; c.strokeStyle = ['#e8524a', '#62c6c9', '#ffd25a'][i]; c.stroke(); } c.setLineDash([2, 4]); c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(cx, 132, 20, 18, 0, 0, TAU); c.stroke(); c.setLineDash([]); }
  for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(318 + i * 30, 178, 5, 8, 0.2, 0, TAU); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2; c.strokeStyle = ['#ffd25a', '#b7c3d8', '#e8524a'][i % 3]; c.stroke(); }
  rr(c, 270, 92, 26, 8, 2); fs(c, '#7a4527', 1.5); c.beginPath(); c.arc(283, 116, 14, Math.PI, 0); c.closePath(); fs(c, '#ff8a3a', 2); rr(c, 269, 114, 28, 5, 2); fs(c, '#3a3350', 1);
  for (const [ax, a] of [[512, -0.25], [530, 0.25]]) { c.save(); c.translate(ax, 140); c.rotate(a); rr(c, -3, -40, 6, 78, 2); fs(c, '#a0623d', 1.5); c.beginPath(); c.moveTo(-12, -40); c.quadraticCurveTo(0, -48, 16, -36); c.lineTo(3, -36); c.closePath(); fs(c, '#b7c3d8', 1.5); c.restore(); }
  // ski rack with skis + poles
  for (let i = 0; i < 6; i++) { c.save(); c.translate(330 + i * 22, 440); c.rotate(-0.05); rr(c, -6, -200, 12, 200, 6); fs(c, ['#e8524a', '#4a7bd8', '#ffd25a', '#4fb06a', '#7a5ac8', '#ff8a5b'][i], 2.5); c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(-3, -190, 2, 170); rr(c, -7, -96, 14, 16, 3); fs(c, '#3a3350', 1.5); c.restore(); }
  rr(c, 316, 300, 150, 10, 3); fs(c, '#7a4527', 2); rr(c, 316, 430, 150, 10, 3); fs(c, '#7a4527', 2);
  // counter: panels, a brass register, a bell, a candy jar
  rr(c, 460, 360, 240, 100, 6); fs(c, '#a0623d', 3);
  for (let i = 0; i < 4; i++) { rr(c, 470 + i * 57, 374, 50, 74, 4); fs(c, '#8a5232', 1.8); c.fillStyle = 'rgba(255,220,180,.15)'; c.fillRect(472 + i * 57, 376, 46, 3); }
  rr(c, 450, 350, 260, 16, 4); fs(c, '#d9a56a', 3);
  // boots display
  for (let i = 0; i < 3; i++) { rr(c, 486 + i * 70, 318, 28, 32, 6); fs(c, ['#7a4527', '#3a63b8', '#b0405a'][i], 2.5); rr(c, 484 + i * 70, 340, 40, 10, 4); fs(c, '#3a3350', 2); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1.2; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(492 + i * 70, 324 + k * 6); c.lineTo(508 + i * 70, 324 + k * 6); c.stroke(); } rr(c, 490 + i * 70, 300, 22, 12, 2); fs(c, '#fff3d6', 1.2); frostText(c, ['5¢', '7¢', '9¢'][i], 501 + i * 70, 306, 8); }
  rr(c, 666, 320, 30, 30, 4); fs(c, '#c9a24a', 2); rr(c, 670, 312, 22, 10, 2); fs(c, '#1d2a44', 1.5); c.fillStyle = '#7dffb0'; c.fillRect(674, 315, 14, 4);
  c.beginPath(); c.arc(456, 350, 8, Math.PI, 0); fs(c, '#e0b04e', 2);
  // thermos shelf
  rr(c, 480, 190, 200, 10, 3); fs(c, '#7a4527', 2);
  for (const bx of [490, 670]) { c.beginPath(); c.moveTo(bx, 200); c.lineTo(bx + 8, 216); c.lineTo(bx + 8, 200); fs(c, '#8a5a35', 1.5); }
  for (let i = 0; i < 5; i++) { rr(c, 494 + i * 38, 140, 22, 50, 7); fs(c, '#4fb06a', 2.5); rr(c, 492 + i * 38, 136, 26, 10, 4); fs(c, '#3a3350', 2); c.fillStyle = '#fff3d6'; c.fillRect(494 + i * 38, 160, 22, 6); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(498 + i * 38, 146, 3, 38); }
  frostPlaque(c, 580, 222, 'Crag Mk II Thermos · 15¢', '#fff3d6', 11);
  // backpacks on hooks
  for (const [bx, col] of [[620, '#e8524a'], [660, '#4a7bd8']]) { circ(c, bx, 252, 3); fs(c, '#3a3350', 1); rr(c, bx - 15, 258, 30, 40, 8); fs(c, col, 2); rr(c, bx - 11, 280, 22, 14, 4); fs(c, shade(col, -0.2), 1.5); c.fillStyle = '#ffd25a'; c.fillRect(bx - 2, 262, 4, 10); }
  // climbing wall: textured panels, t-nut grid, holds, chalk, a rope, a crash mat
  rr(c, 740, 60, 240, 400, 8); fs(c, '#8d8aa8', 3);
  c.save(); rr(c, 740, 60, 240, 400, 8); c.clip();
  for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) { c.fillStyle = shade('#8d8aa8', (hash(i * 5 + j) - 0.5) * 0.14); c.fillRect(740 + i * 60, 60 + j * 80, 60, 80); c.strokeStyle = 'rgba(30,25,50,.35)'; c.lineWidth = 1.5; c.strokeRect(740 + i * 60, 60 + j * 80, 60, 80); }
  c.fillStyle = 'rgba(30,25,50,.35)'; for (let y = 72; y < 460; y += 20) for (let x = 750; x < 980; x += 20) { circ(c, x, y, 1.2); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 10; i++) { ell(c, 750 + hash(i * 7) * 220, 80 + hash(i * 3) * 360, 8, 5, hash(i) * 3); c.fill(); }
  for (let i = 0; i < 26; i++) { const hx = 750 + hash(i * 3) * 220, hy = 70 + hash(i * 5) * 380, s = 4 + hash(i * 9) * 5; c.beginPath(); c.moveTo(hx - s, hy + s * 0.6); c.quadraticCurveTo(hx - s, hy - s, hx, hy - s * 0.8); c.quadraticCurveTo(hx + s * 1.2, hy - s * 0.5, hx + s, hy + s * 0.6); c.closePath(); fs(c, ['#e8524a', '#ffd25a', '#62c6c9', '#4fb06a', '#7a5ac8', '#ff8a5b'][i % 6], 2); }
  c.restore();
  c.strokeStyle = '#3a3350'; c.lineWidth = 3; c.beginPath(); c.arc(960, 70, 6, 0, TAU); c.stroke();
  c.strokeStyle = '#e8524a'; c.lineWidth = 4; c.beginPath(); c.moveTo(960, 76); c.quadraticCurveTo(968, 260, 952, 440); c.stroke(); c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,255,255,.6)'; c.setLineDash([4, 6]); c.stroke(); c.setLineDash([]);
  rr(c, 736, 440, 248, 20, 6); fs(c, '#4a7bd8', 2.5); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(744, 444, 230, 3);
  c.beginPath(); c.moveTo(930, 40); c.lineTo(930, 62); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.moveTo(930, 40); c.lineTo(950, 46); c.lineTo(930, 52); c.closePath(); fs(c, '#ffd25a', 1.5);
  frostPlaque(c, 860, 430, 'PRACTICE WALL · PRIZE AT TOP!', '#ffd25a', 11);
  // rating poster
  rr(c, 40, 230, 160, 110, 4); fs(c, '#fff8ea', 2.5); circ(c, 120, 234, 3); fs(c, '#e8524a', 1.5); frostText(c, 'BODIL’S RATINGS', 120, 248, 12);
  c.font = '700 11px Nunito, sans-serif'; c.fillStyle = INK; c.textAlign = 'left';
  ['Yeti hugs: ❄❄❄❄❄', 'Penguins: ❄❄❄', 'Blizzards: ❄', 'Socks: ❄❄❄❄'].forEach((s_, i) => c.fillText(s_, 52, 272 + i * 18));
  // bench + boots by the door
  rr(c, 160, 420, 70, 8, 3); fs(c, '#8a5a35', 2); for (const lx of [166, 220]) { rr(c, lx, 428, 6, 32, 2); fs(c, '#6a3a22', 1.5); }
  rr(c, 176, 398, 16, 22, 4); fs(c, '#7a4527', 1.8); rr(c, 196, 400, 16, 20, 4); fs(c, '#7a4527', 1.8);
}
function frostGearLive(c) {
  frostPendant(c, 250, 76, 0); frostPendant(c, 610, 76, 1);
  // a fan of steam from the boot-dryer vent and a swaying price tag
  for (let i = 0; i < 2; i++) frostSteamPuff(c, 700 + i * 10, 452, frostMod(T * 0.4 + i / 2, 1), 0.4);
  c.save(); c.translate(536, 140); c.rotate(Math.sin(T * 1.6) * 0.15); c.strokeStyle = '#3a3350'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 12); c.stroke(); rr(c, -9, 12, 18, 10, 2); fs(c, '#fff3d6', 1.2); c.restore();
}
function frostIceBrickWall(c, x1, x2, y1, y2, bh = 36, base = [205, 228, 248]) {
  c.fillStyle = `rgb(${base[0] - 40},${base[1] - 40},${base[2] - 30})`; c.fillRect(x1, y1, x2 - x1, y2 - y1);
  for (let y = y1, r = 0; y < y2; y += bh, r++) for (let x = x1 - (r % 2) * 40; x < x2; x += 80) {
    const v = (hash(x * 0.11 + r * 3.3) - 0.5) * 24, d = (y - y1) / (y2 - y1) * 14;
    rr(c, x + 2, y + 2, 76, bh - 4, 6); c.fillStyle = `rgb(${base[0] + v - d | 0},${base[1] + v - d | 0},${base[2] + v * 0.4 | 0})`; c.fill();
    c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(x + 7, y + 5, 50, 3);
    c.fillStyle = 'rgba(80,130,190,.16)'; c.fillRect(x + 6, y + bh - 10, 66, 4);
    if (hash(x + r * 13) > 0.8) { c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x + 20, y + 8); c.lineTo(x + 30, y + 18); c.lineTo(x + 26, y + 26); c.stroke(); }
    if (hash(x * 3 + r) > 0.85) { c.fillStyle = 'rgba(255,255,255,.5)'; circ(c, x + 50, y + 16, 2); c.fill(); circ(c, x + 56, y + 22, 1.3); c.fill(); }
  }
}
function frostPostStatic(c) {
  frostIceBrickWall(c, 0, 1100, 0, 460);
  c.fillStyle = vgrad(c, 0, 120, ['rgba(40,70,120,.45)', 'rgba(40,70,120,0)']); c.fillRect(0, 0, 1100, 120);
  // envelope bunting
  for (const [x1, x2, sag] of [[20, 380, 40], [380, 760, 34]]) {
    c.strokeStyle = '#7a4527'; c.lineWidth = 2; c.beginPath(); c.moveTo(x1, 30); c.quadraticCurveTo((x1 + x2) / 2, 30 + sag * 2, x2, 30); c.stroke();
    for (let i = 1; i < 9; i++) { const k = i / 9, ex = lerp(x1, x2, k), ey = 30 + sag * 2 * 2 * k * (1 - k); c.save(); c.translate(ex, ey + 8); c.rotate(Math.sin(i) * 0.15); rr(c, -9, -6, 18, 12, 1.5); fs(c, ['#fff8ea', '#ffc9dc', '#cfe8ff'][i % 3], 1.5); c.beginPath(); c.moveTo(-9, -6); c.lineTo(0, 1); c.lineTo(9, -6); c.lineWidth = 1; c.stroke(); c.restore(); }
  }
  // pneumatic tube along the ceiling
  c.lineWidth = 16; c.strokeStyle = INK; c.beginPath(); c.moveTo(0, 96); c.lineTo(600, 96); c.quadraticCurveTo(640, 96, 640, 60); c.lineTo(640, 0); c.stroke(); c.lineWidth = 11; c.strokeStyle = 'rgba(200,230,250,.85)'; c.stroke(); c.lineWidth = 3; c.strokeStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.moveTo(0, 93); c.lineTo(596, 93); c.stroke();
  for (let x = 60; x < 600; x += 140) { rr(c, x, 86, 10, 20, 2); fs(c, '#c9a24a', 1.5); }
  // door
  rr(c, 70, 346, 84, 118, 8); fs(c, '#2f5a9a', 2.5); door(c, 80, 460, 64, 104, '#4a7bd8');
  // back sorting table with pigeonholes, where clerks sort letters
  rr(c, 130, 300, 270, 92, 4); fs(c, '#8a5232', 2.5);
  for (let r = 0; r < 3; r++) for (let k = 0; k < 9; k++) { rr(c, 136 + k * 29, 306 + r * 28, 25, 24, 2); fs(c, '#5a3020', 1.2); if (hash(r * 11 + k) > 0.4) { rr(c, 140 + k * 29, 318 + r * 28, 17, 10, 1); c.fillStyle = ['#fff8ea', '#ffc9dc', '#cfe8ff', '#ffe1a0'][(r + k) % 4]; c.fill(); } }
  rr(c, 120, 400, 290, 12, 3); fs(c, '#d9a56a', 2.5);
  rr(c, 130, 412, 12, 48, 2); fs(c, '#7a4527', 2); rr(c, 388, 412, 12, 48, 2); fs(c, '#7a4527', 2);
  // cubby wall (the shelves you climb are drawn by the engine)
  rr(c, 780, 20, 300, 440, 6); fs(c, '#a0623d', 3);
  for (let r = 0; r < 9; r++) for (let k = 0; k < 6; k++) {
    const x = 790 + k * 48, y = 30 + r * 47; rr(c, x, y, 42, 40, 3); fs(c, '#6a3a22', 1.5);
    c.fillStyle = 'rgba(20,10,10,.35)'; c.fillRect(x + 2, y + 2, 38, 6);
    const h_ = hash(r * 7 + k);
    if (h_ > 0.62) { rr(c, x + 5, y + 12, 32, 26, 3); fs(c, ['#d9b48a', '#c9a07a', '#e0c09a'][(r + k) % 3], 1.5); c.fillStyle = '#7a4527'; c.fillRect(x + 19, y + 12, 3, 26); }
    else if (h_ > 0.3) { for (let j = 0; j < 3; j++) { rr(c, x + 6 + j * 3, y + 16 - j * 2, 28, 20, 2); fs(c, ['#fff8ea', '#ffc9dc', '#cfe8ff'][(r + k + j) % 3], 1.2); } }
    rr(c, x + 12, y + 33, 18, 5, 1); c.fillStyle = '#e0b04e'; c.fill();
  }
  // counter: tiled ice front, scales, stamps and an inkpad
  rr(c, 400, 392, 200, 68, 6); fs(c, '#4a7bd8', 3);
  c.save(); rr(c, 400, 392, 200, 68, 6); c.clip(); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 2; for (let x = 420; x < 600; x += 40) { c.beginPath(); c.moveTo(x, 392); c.lineTo(x, 460); c.stroke(); } c.restore();
  rr(c, 392, 384, 216, 14, 4); fs(c, '#cfe8ff', 2.5);
  frostPlaque(c, 500, 430, 'NO SLIP · NO PARCEL', '#fff3d6', 11);
  rr(c, 406, 368, 30, 16, 3); fs(c, '#c9a24a', 2); ell(c, 421, 366, 16, 3); fs(c, '#e0b04e', 1.5); rr(c, 412, 354, 18, 10, 2); fs(c, '#d9b48a', 1.2);
  rr(c, 560, 376, 30, 8, 2); fs(c, '#3a3350', 1.5); rr(c, 562, 377, 26, 5, 1); c.fillStyle = '#e8524a'; c.fill();
  rr(c, 540, 362, 10, 22, 2); fs(c, '#7a4527', 1.5); c.beginPath(); c.moveTo(546, 362); c.lineTo(552, 344); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.moveTo(552, 344); c.quadraticCurveTo(562, 336, 556, 352); fs(c, '#fff8ea', 1);
  // sorting chute
  c.beginPath(); c.moveTo(220, 0); c.lineTo(220, 240); c.quadraticCurveTo(220, 300, 280, 310); c.lineTo(340, 320); c.lineWidth = 46; c.strokeStyle = INK; c.stroke(); c.lineWidth = 40; c.strokeStyle = '#b7c3d8'; c.stroke(); c.lineWidth = 6; c.strokeStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.moveTo(208, 0); c.lineTo(208, 236); c.stroke();
  for (let y = 40; y < 240; y += 60) { rr(c, 194, y, 52, 8, 2); fs(c, '#8392ae', 1.5); }
  rr(c, 300, 330, 90, 40, 6); fs(c, '#d9b48a', 2.5); c.strokeStyle = 'rgba(120,80,40,.5)'; c.lineWidth = 1.2; for (let x = 310; x < 390; x += 12) { c.beginPath(); c.moveTo(x, 332); c.lineTo(x, 368); c.stroke(); }
  // posters: employee of the month (always the Postmaster) and a wanted sign
  rr(c, 600, 120, 140, 160, 4); fs(c, '#fff8ea', 2.5); rr(c, 608, 166, 124, 100, 3); fs(c, '#cfe8ff', 1.5);
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; c.fillStyle = 'rgba(255,210,90,.5)'; c.beginPath(); c.moveTo(670, 230); c.lineTo(670 + Math.cos(a) * 80, 230 + Math.sin(a) * 80); c.lineTo(670 + Math.cos(a + 0.2) * 80, 230 + Math.sin(a + 0.2) * 80); c.closePath(); c.save(); rr(c, 608, 166, 124, 100, 3); c.clip(); c.fill(); c.restore(); }
  frostText(c, 'EMPLOYEE', 670, 140, 12); frostText(c, 'OF THE MONTH', 670, 156, 12);
  c.save(); c.translate(670, 260); frostPenguin(c, 0, { monocle: true, cap: '#e8524a', s: 1.1 }); c.restore();
  frostText(c, '(every month)', 670, 270, 10, INK, 'center', 'Nunito, sans-serif', 700);
  c.save(); c.translate(470, 236); c.rotate(0.05); rr(c, -52, -40, 104, 80, 3); fs(c, '#ffe7a0', 2.5); frostText(c, 'WANTED:', 0, -24, 12, '#b0405a'); frostText(c, 'TALLER', 0, -6, 13); frostText(c, 'SHELVES', 0, 10, 13); frostText(c, '(or shorter parcels)', 0, 28, 8, INK, 'center', 'Nunito, sans-serif', 700); c.restore();
  // clock
  circ(c, 420, 150, 22); fs(c, '#c9a24a', 2.5); circ(c, 420, 150, 17); fs(c, '#fff8ea', 1.5);
  // mail sacks and a sleepy clerk's nest by the cubbies
  for (const [x, y] of [[700, 446], [736, 448]]) { ell(c, x, y, 20, 16); fs(c, '#d9b48a', 2); c.fillStyle = '#7a4527'; c.fillRect(x - 3, y - 18, 6, 5); }
}
function frostPostLive(c) {
  // clock hands
  c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(420, 150); c.lineTo(420 + Math.cos(T * 0.2) * 8, 150 + Math.sin(T * 0.2) * 8); c.moveTo(420, 150); c.lineTo(420 + Math.cos(T * 2) * 13, 150 + Math.sin(T * 2) * 13); c.stroke();
  // capsules whooshing through the tube
  for (let i = 0; i < 2; i++) { const k = frostMod(T * 0.4 + i * 0.5, 1), x = k * 640; rr(c, x - 12, 90, 24, 12, 5); fs(c, '#c9a24a', 1.5); }
  // letters tumbling down the chute
  for (let i = 0; i < 3; i++) { const k = frostMod(T * 0.35 + i / 3, 1); const y = k * 260; c.save(); c.translate(220, y); c.rotate(k * 3); rr(c, -12, -8, 24, 16, 2); fs(c, '#fff8ea', 1.5); c.restore(); }
  // two clerks at the sorting table: one stamping, one filing letters
  c.save(); c.translate(200, 400); c.scale(0.78, 0.78); frostPenguin(c, T, { cap: '#ff8a5b', seed: 5, face: 1 }); c.restore();
  const st = Math.max(0, Math.sin(T * 5)); rr(c, 222, 378 - st * 12, 10, 16, 2); fs(c, '#a0623d', 1.5); rr(c, 219, 392 - st * 12, 16, 5, 1); fs(c, '#e8524a', 1);
  if (st < 0.1) { c.fillStyle = 'rgba(232,82,74,.6)'; circ(c, 227, 399, 3); c.fill(); }
  const fx = 330 + Math.sin(T * 0.8) * 30;
  c.save(); c.translate(fx, 400); c.scale(0.74, 0.74); frostPenguin(c, T, { cap: '#7a5ac8', seed: 7, face: Math.cos(T * 0.8) > 0 ? 1 : -1, flap: Math.sin(T * 2) > 0.5 }); c.restore();
  const lk = frostMod(T * 0.9, 1); c.save(); c.translate(fx + 10 + lk * 20, 350 - Math.sin(lk * Math.PI) * 20); c.rotate(lk * 4); rr(c, -6, -4, 12, 8, 1); fs(c, '#ffc9dc', 1); c.restore();
  // a clerk asleep on the mail sacks
  c.save(); c.translate(718, 438); c.rotate(-0.25); c.scale(0.62, 0.62); frostPenguin(c, 0, { cap: '#62c6c9', face: -1 }); c.restore();
  const zk = frostMod(T * 0.5, 1); c.globalAlpha = 1 - zk; frostText(c, 'z', 700 - zk * 6, 396 - zk * 26, 12 + zk * 6); c.globalAlpha = 1;
  // hanging lamps
  frostPendant(c, 300, 140, 0); frostPendant(c, 560, 140, 1);
}
SCENES.frost_gear = {
  id: 'frost_gear', island: 'frost', name: 'Crag’s Climbing Supply', w: 1000, h: 540, ground: 'floor', music: 'frostinside',
  grounds: [[0, 1000, 460]],
  plats: [
    { x: 760, y: 370, w: 80, s: 'rock', draw: frostHold }, { x: 870, y: 280, w: 90, s: 'rock', draw: frostHold }, { x: 760, y: 190, w: 80, s: 'rock', draw: frostHold }, { x: 860, y: 100, w: 110, s: 'rock', draw: frostHold },
  ],
  bg(c) { c.fillStyle = '#2a2a3a'; c.fillRect(0, 0, W, H); },
  back(c) { frostCache(c, 'gear', 0, 0, 1000, 460, frostGearStatic); frostGearLive(c); },
  mid(c) { frostCache(c, 'gearg', 0, 458, 1000, 82, (cc) => { ell(cc, 200, 478, 70, 8); fs(cc, '#4fb06a', 2); ell(cc, 200, 478, 50, 5); fs(cc, '#ffd25a', 1.5); ell(cc, 580, 480, 140, 9); fs(cc, '#b0405a', 2); }); },
  actors: [
    { name: 'Exit', door: 'frost_camp', spawn: { x: 1580, y: 460 }, x: 112, y: 460, w: 70, h: 110 },
    { name: 'Bodil', x: 580, y: 460, look: FROST_LOOK.bodil, voice: 0.95, use(id) {
      if (id === 'frost_letter_bodil') { take(id); setF('frost_letter_bodil_done'); say([['Bodil', 'A letter from the Lowlands Climbing Club! They want me to lead their spring expedition!', { mood: 'wow' }], ['Bodil', 'Five icicles out of five. Here, a delivery tip.'], () => addCoins(5, 580, 220)]); return true; }
      if (id === 'frost_cocoa') { say([['Bodil', 'Cocoa! In a MUG? On THIS mountain? It’ll freeze before you’re past the barn. You need a thermos.']]); return true; }
      return false;
    }, talk() { frostBodilTalk(); } },
  ],
  pickups: [
    { key: 'frost_c_gear1', coin: 5, x: 800, y: 336 }, { key: 'frost_c_gear2', coin: 5, x: 915, y: 246 },
    { key: 'secret_frost_gearwall', coin: 20, secret: true, x: 920, y: 64 },
  ],
};
function frostBodilTalk() {
  const B = 'Bodil';
  const opts = [];
  if (!has('frost_thermos') && !has('frost_hotcocoa') && !F('frost_yeti_warm')) opts.push(['I need a thermos.', [[B, 'The Crag Mark II Self-Warming Flask! Keeps things hot for a week. A fortnight if you sing to it.'], [B, 'I rate it four icicles out of five. Fifteen coins.'],
    { choices: [
      ['Buy it (15 coins)', [() => { if ((S.coins || 0) >= 15) { S.coins -= 15; updateHud(); sfx('coin'); give('frost_thermos'); say([[B, 'Sold! Sing to it, remember. It likes sea shanties.', { mood: 'happy' }]]); } else { say([[B, 'Short on coins? Hmm.'], [B, 'Tell you what. Take it. Pay me when the sun comes out. If the sun ever comes out.'], () => give('frost_thermos')]); } }]],
      ['Maybe later.', [[B, 'The flask will wait. Flasks are patient.']]],
    ] }]]);
  opts.push(['What’s the climbing wall?', [[B, 'Free practice wall! There’s a prize on the top hold. Nobody’s ever reached it. Well. I have. I put it there.']]]);
  opts.push(['Rate this mountain.', [[B, F('frost_clear') ? 'Today? Five icicles. Sunshine on fresh powder. Perfection.' : 'Normally five icicles. Right now? One icicle. And that icicle is in my sock.']]]);
  opts.push(['Bye!', [[B, 'Climb safe! Three points of contact!']]]);
  say([[B, F('frost_clear') ? 'Sunshine! Business is booming. Everyone wants sledges.' : 'Welcome to Crag’s Climbing Supply! Ropes, boots, crampons, courage. Courage is extra.', { mood: 'happy' }], { choices: opts }]);
}

// ============================================================
// PENGUIN POST (post office interior)
// ============================================================
SCENES.frost_post = {
  id: 'frost_post', island: 'frost', name: 'Penguin Post', w: 1100, h: 540, ground: 'floor', music: 'frostinside',
  grounds: [[0, 1100, 460]],
  plats: [
    { x: 800, y: 370, w: 100, s: 'shelf' }, { x: 900, y: 280, w: 100, s: 'shelf' }, { x: 800, y: 190, w: 100, s: 'shelf' }, { x: 900, y: 100, w: 170, s: 'shelf' },
  ],
  bg(c) { c.fillStyle = '#1d2a44'; c.fillRect(0, 0, W, H); },
  back(c) { frostCache(c, 'post', 0, 0, 1100, 460, frostPostStatic); frostPostLive(c); },
  mid(c) { frostCache(c, 'postg', 0, 458, 1100, 82, (cc) => { ell(cc, 500, 478, 160, 10); fs(cc, '#e8524a', 2); cc.strokeStyle = 'rgba(255,255,255,.6)'; cc.lineWidth = 2; cc.setLineDash([6, 6]); ell(cc, 500, 478, 144, 7); cc.stroke(); cc.setLineDash([]); ell(cc, 112, 476, 46, 6); fs(cc, '#6a7a9a', 1.5); }); },
  actors: [
    { name: 'Exit', door: 'frost_camp', spawn: { x: 1960, y: 460 }, x: 112, y: 460, w: 70, h: 110 },
    { name: 'Postmaster Waddleworth', x: 500, y: 384, w: 60, h: 96, voice: 1.2, draw: (c, t, a) => frostPenguin(c, t, { face: -1 * (P.x < a.x ? 1 : -1), s: 1.2, monocle: true, cap: '#e8524a', bow: '#ffd25a', talking: isTalking(a.name) }), use(id) { return frostPostUse(id); }, talk() { frostPostTalk(); } },
    { name: 'Clerk Dabble', x: 680, y: 460, w: 50, h: 80, wander: [620, 760, 40], voice: 1.45, draw: (c, t, a) => frostPenguin(c, t, { face: a.moving ? a.wdir : a.facing, moving: a.moving, cap: '#4a7bd8', seed: 1, talking: isTalking(a.name) }), talk() { say([['Clerk Dabble', rnd(['I sort the letters by smell. This one smells like Tuesday.', 'Our top shelf is very hard to reach. Management says it builds character.', 'I’ve stamped 400 envelopes today. Some of them were envelopes.'])]]); } },
    { name: 'Clerk Nib', x: 300, y: 460, w: 50, h: 80, voice: 1.6, draw: (c, t, a) => frostPenguin(c, t, { face: 1, flap: Math.sin(t * 0.8) > 0.6, cap: '#4fb06a', seed: 2, talking: isTalking(a.name) }), talk() { say([['Clerk Nib', rnd(['Parcel! Parcel! Not a parcel. Parcel!', 'The chute jams every time Pebble sends a fish through it. Pebble, stop sending fish.', 'We are a flightless organization. We take the stairs. Except we don’t have stairs.'])]]); } },
  ],
  pickups: [
    { key: 'frost_c_post1', coin: 5, x: 850, y: 336 }, { key: 'frost_c_post2', coin: 5, x: 950, y: 246 },
    { key: 'frost_parcel', item: 'frost_parcel', x: 1010, y: 66, need: () => F('frost_slip_given'), needMsg: 'Postmaster Waddleworth: “Ah-ah! No slip, no parcel!”', draw(c, t) { c.save(); c.translate(-28, -22); rr(c, 0, 4, 56, 40, 6); fs(c, '#d9b48a'); c.fillStyle = '#7a4527'; c.fillRect(26, 4, 5, 40); frostText(c, 'H.H.', 14, 24, 10); c.restore(); } },
  ],
};
function frostPostTalk() {
  const Wd = 'Postmaster Waddleworth';
  if (has('frost_slip') && !F('frost_slip_given')) { say([[Wd, 'Is that a parcel slip I spy? Present it, please! Use it on me. Properly. We are a very serious post office.']]); return; }
  const lettersHeld = ['frost_letter_bodil', 'frost_letter_ziggy', 'frost_letter_rumble'].filter((k) => has(k));
  const delivered = ['frost_letter_bodil', 'frost_letter_ziggy', 'frost_letter_rumble'].filter((k) => F(k + '_done')).length;
  if (!F('frost_letters_done') && delivered === 3) {
    setF('frost_letters_asked');
    say([[Wd, 'All three letters delivered! Not a single one eaten by a yak! Remarkable!', { mood: 'happy' }], [Wd, 'On behalf of the Penguin Post, please accept this generous reward. And this salute.'], () => { setF('frost_letters_done'); addCoins(30, 500, 280); sfx('fanfare'); }, [null, 'Waddleworth salutes with one flipper. His monocle falls out. He pretends it didn’t.']]);
    return;
  }
  if (!F('frost_letters_asked')) {
    say([[Wd, 'Welcome to the Penguin Post! Est. a very long time ago. We deliver! Eventually!'],
      [Wd, 'Hmph. Ahem. A small embarrassment. The blizzard blew three letters out of Courier Pebble’s bag. All the way up the mountain.', { mood: 'sad' }],
      { choices: [
        ['I’ll find them!', [[Wd, 'Splendid! One for Bodil at the gear shop, one for Ziggy at the cable car, and one for Rumbleton the yeti.'], [Wd, 'Hand each letter to its owner yourself. Use it on them. That is how post works.']]],
        ['Why can’t you find them?', [[Wd, 'We are a flightless organization. The mountain is very… up.']]],
      ] },
      () => setF('frost_letters_asked')]);
    return;
  }
  if (lettersHeld.length) { say([[Wd, 'You have a letter! Don’t give it to ME. Deliver it! Use it on the person it’s addressed to.']]); return; }
  say([[Wd, F('frost_letters_done') ? 'Business as usual. Which is to say: slowly, but with tremendous dignity.' : `Letters delivered so far: ${delivered} of 3. The wind took the rest up the trail, the pass and, I fear, the cave.`],
    [Wd, F('frost_slip_given') && !has('frost_parcel') && !F('frost_cocoa_made') ? 'Your parcel is on the top shelf. Climb the cubbies. We cannot. We have tried.' : 'Stamps! Get your stamps! Only slightly damp!']]);
}
function frostPostUse(id) {
  const Wd = 'Postmaster Waddleworth';
  if (id === 'frost_slip') {
    take('frost_slip'); setF('frost_slip_given');
    say([[Wd, 'A parcel for H. Hearth! Marshmallows, one sack. Excellent. Your parcel is… ah.'], [Wd, 'On the top shelf.', { mood: 'sad' }], ['me', 'Can you get it down?'],
      [Wd, 'My dear child. We are penguins. The Penguin Post is a flightless organization.'], [Wd, 'Climb up the cubby shelves on the right and fetch it yourself, there’s a good human.']]);
    return true;
  }
  if (id.startsWith('frost_letter_')) { say([[Wd, 'No, no! Deliver it to the person it’s addressed to! Post is a sacred trust!']]); return true; }
  if (id === 'frost_parcel') { say([[Wd, 'That parcel is yours now, signed and sealed. Take it to Hettie’s stove.']]); return true; }
  return false;
}
function frostHold(c, p) {
  const cols = ['#e8524a', '#ffd25a', '#62c6c9', '#4fb06a'], col = cols[Math.floor(p.x / 10) % 4];
  c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x + p.w, p.y); c.quadraticCurveTo(p.x + p.w, p.y + 22, p.x + p.w * 0.6, p.y + 26); c.quadraticCurveTo(p.x + 6, p.y + 26, p.x, p.y); fs(c, col, 2.5);
  c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(p.x + 6, p.y + 3, p.w * 0.5, 3);
  c.fillStyle = INK; circ(c, p.x + p.w * 0.5, p.y + 12, 3); c.fill();
}

// ============================================================
// Ledge drawing for mountain scenes
// ============================================================
const frostRockPal = () => (frostClear() ? { base: '#6f83a6', lit: '#93a7c8', dk: '#4e5f82', crack: 'rgba(30,40,70,.45)' } : { base: '#6a7692', lit: '#8893ad', dk: '#4b5571', crack: 'rgba(30,36,60,.45)' });
function frostRockLedgeArt(c, p) {
  const x = p.x, y = p.y, w = p.w, R = frostRockPal();
  c.beginPath(); c.moveTo(x - 4, y + 4); c.lineTo(x + w + 4, y + 4); c.quadraticCurveTo(x + w + 8, y + 24, x + w - 16, y + 40); c.lineTo(x + w * 0.62, y + 52 + hash(x) * 10); c.lineTo(x + w * 0.32, y + 46); c.quadraticCurveTo(x + 2, y + 36, x - 4, y + 4); fs(c, R.base, 2.5);
  c.save(); c.clip();
  c.fillStyle = R.dk; c.beginPath(); c.moveTo(x + w * 0.5, y + 4); c.lineTo(x + w + 10, y + 4); c.lineTo(x + w + 10, y + 70); c.lineTo(x + w * 0.42, y + 70); c.lineTo(x + w * 0.55, y + 26); c.closePath(); c.fill();
  c.fillStyle = R.lit; c.beginPath(); c.moveTo(x - 6, y + 4); c.lineTo(x + w * 0.5, y + 4); c.lineTo(x + w * 0.34, y + 22); c.lineTo(x + 6, y + 28); c.closePath(); c.fill();
  c.strokeStyle = R.crack; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x + w * 0.3, y + 10); c.lineTo(x + w * 0.36, y + 30); c.lineTo(x + w * 0.3, y + 42); c.moveTo(x + w * 0.72, y + 8); c.lineTo(x + w * 0.66, y + 24); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.2)'; for (let i = 0; i < 4; i++) { circ(c, x + 10 + hash(x + i) * (w - 20), y + 14 + hash(x * 2 + i) * 22, 1.5); c.fill(); }
  c.restore();
  frostSnowCap(c, x, x + w, y + 2, 10, x);
  frostIcicles(c, x + w * 0.45, x + w * 0.9, y + 34, x, 14);
}
function frostRockLedge(c, p) { frostCache(c, 'rl' + p.x + '_' + p.y, p.x - 14, p.y - 16, p.w + 28, 96, (cc) => frostRockLedgeArt(cc, p)); }
function frostIceLedgeArt(c, p) {
  const x = p.x, y = p.y, w = p.w;
  c.fillStyle = 'rgba(160,220,255,.25)'; rr(c, x + 4, y + 6, w, 22, 6); c.fill();
  rr(c, x, y, w, 20, 6); c.fillStyle = vgrad(c, y, y + 20, ['#effcff', '#bfe8fb', '#8fcdee']); c.fill(); c.lineWidth = 2.5; c.strokeStyle = '#3d4f78'; c.stroke();
  c.save(); rr(c, x, y, w, 20, 6); c.clip();
  c.fillStyle = 'rgba(255,255,255,.95)'; c.fillRect(x + 8, y + 3, w * 0.55, 3);
  c.fillStyle = 'rgba(90,160,215,.45)'; c.fillRect(x + w * 0.55, y + 11, w * 0.35, 3);
  c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1; for (let i = 0; i < 3; i++) { const cx = x + 16 + hash(x + i) * (w - 32); c.beginPath(); c.moveTo(cx, y + 4); c.lineTo(cx + 6, y + 12); c.lineTo(cx + 2, y + 18); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 4; i++) { circ(c, x + 10 + hash(x * 3 + i) * (w - 20), y + 10 + hash(i + x) * 6, 1.3); c.fill(); }
  c.restore();
  frostIcicles(c, x + 4, x + w - 4, y + 18, x, 18);
}
function frostIceLedge(c, p) { frostCache(c, 'il' + p.x + '_' + p.y, p.x - 6, p.y - 6, p.w + 12, 60, (cc) => frostIceLedgeArt(cc, p)); }
function frostCrumbleLedge(c, p) {
  if (p.gone) return;
  const sx = p.ct > 0 ? Math.sin(T * 60) * 2 * (p.ct / p.crumble) : 0;
  c.save(); c.translate(sx, 0);
  for (let i = 0; i < Math.ceil(p.w / 30); i++) { rr(c, p.x + i * 30, p.y, 28, 18, 5); fs(c, '#d6ecfa', 2); c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(p.x + i * 30 + 4, p.y + 3, 14, 2); c.fillStyle = 'rgba(120,170,215,.4)'; c.fillRect(p.x + i * 30 + 4, p.y + 12, 18, 3); }
  c.strokeStyle = 'rgba(34,28,53,.55)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(p.x + 20, p.y + 2); c.lineTo(p.x + 30, p.y + 10); c.lineTo(p.x + 26, p.y + 17); c.moveTo(p.x + p.w - 30, p.y + 3); c.lineTo(p.x + p.w - 38, p.y + 12); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 3; i++) { ell(c, p.x + 15 + i * 40, p.y - 1, 10, 3); c.fill(); }
  c.restore();
}
// big faceted rock mass clipped to a path (cliffs, pillars, arches)
function frostRockMass(c, path, x1, y1, x2, y2, seed = 0, o = {}) {
  const R = frostRockPal();
  c.save(); path(c); c.clip();
  c.fillStyle = vgrad(c, y1, y2, [shade(R.base, 0.06), R.base, shade(R.base, -0.12)]); c.fillRect(x1, y1, x2 - x1, y2 - y1);
  const n = o.n || Math.round((x2 - x1) * (y2 - y1) / 9000), slabs = [];
  for (let i = 0; i < n; i++) slabs.push([x1 + hash(i * 3.1 + seed) * (x2 - x1), y1 + hash(i * 7.3 + seed) * (y2 - y1), (o.size || 60) * (0.6 + hash(i * 1.7 + seed) * 0.9), i]);
  slabs.sort((a, b) => a[1] - b[1]);
  for (const [sx, sy, sz, i] of slabs) {
    const pts = []; const k = 6;
    for (let j = 0; j < k; j++) { const a = j / k * TAU - Math.PI / 2 + 0.3, r = sz * (0.7 + hash(i * 11 + j + seed) * 0.4); pts.push([sx + Math.cos(a) * r * (o.sx || 1.2), sy + Math.sin(a) * r * (o.sy || 0.8)]); }
    const v = (hash(i * 5 + seed) - 0.5) * 0.12;
    c.beginPath(); pts.forEach((q, j) => (j ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = shade(R.base, v); c.fill();
    c.lineWidth = 1.5; c.strokeStyle = 'rgba(30,34,60,.32)'; c.stroke();
    c.fillStyle = shade(R.lit, v); c.beginPath(); c.moveTo(pts[5][0], pts[5][1]); c.lineTo(pts[0][0], pts[0][1]); c.lineTo(pts[1][0], pts[1][1]); c.lineTo(sx, sy); c.closePath(); c.fill();
    c.fillStyle = shade(R.dk, v); c.beginPath(); c.moveTo(pts[2][0], pts[2][1]); c.lineTo(pts[3][0], pts[3][1]); c.lineTo(pts[4][0], pts[4][1]); c.lineTo(sx + sz * 0.1, sy + sz * 0.1); c.closePath(); c.fill();
    if (hash(i * 13 + seed) > (o.snow ?? 0.45)) { c.fillStyle = '#f2f6fc'; c.beginPath(); c.moveTo(pts[5][0], pts[5][1]); c.quadraticCurveTo((pts[5][0] + pts[0][0]) / 2, pts[0][1] - 6, pts[0][0], pts[0][1]); c.quadraticCurveTo((pts[0][0] + pts[1][0]) / 2, pts[0][1] - 4, pts[1][0], pts[1][1]); c.quadraticCurveTo(sx, pts[0][1] + (o.capT || 10), pts[5][0], pts[5][1]); c.fill(); }
  }
  c.strokeStyle = R.crack; c.lineWidth = 2;
  for (let i = 0; i < n * 0.4; i++) { const cx = x1 + hash(i * 9.1 + seed) * (x2 - x1), cy = y1 + hash(i * 4.7 + seed) * (y2 - y1); c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + 14 - hash(i) * 28, cy + 30); c.lineTo(cx + 4, cy + 60); c.stroke(); }
  if (o.wash) { c.fillStyle = o.wash; c.fillRect(x1, y1, x2 - x1, y2 - y1); }
  c.restore();
}
const frostRock = (x, y, w, extra = {}) => ({ x, y, w, s: 'rock', draw: frostRockLedge, ...extra });
const frostIce = (x, y, w, extra = {}) => ({ x, y, w, s: 'ice', draw: frostIceLedge, ...extra });
function frostSnowMite(c, t) {
  const sq = Math.abs(Math.sin(t * 10)) * 3;
  c.fillStyle = 'rgba(20,10,40,.2)'; ell(c, 0, 0, 18, 4); c.fill();
  ell(c, 0, -16 + sq * 0.3, 18 + sq * 0.5, 16 - sq * 0.5); fs(c, '#f4f8ff');
  for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 3, -24); c.lineTo(k * 12, -21); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke(); circ(c, k * 7, -18, 2.5); c.fillStyle = INK; c.fill(); }
  c.beginPath(); c.moveTo(-6, -9); c.lineTo(-3, -12); c.lineTo(0, -9); c.lineTo(3, -12); c.lineTo(6, -9); c.lineWidth = 2; c.stroke();
  for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 8, -30); c.lineTo(k * 12, -40); c.lineTo(k * 14, -28); fs(c, '#bfefff', 1.5); }
}
function frostSnowDrop(x, top, bot, period, ph) {
  return hazard({ x, y: top, v: 0, st: 'wait', k: 0, update(dt) {
    const k = frostMod(T / period + ph, 1);
    if (this.st === 'wait') { this.y = top; if (k < this.k) { this.st = 'fall'; this.v = 0; } }
    else if (this.st === 'fall') { this.v += 1700 * dt; this.y += this.v * dt; if (hitCircle(x, this.y, 15)) { hurt(x, 0.8); this.st = 'wait'; burst(x, this.y, ['#fff', '#dfe8f6'], 10); } if (this.y >= bot - 14) { burst(x, bot - 10, ['#fff', '#dfe8f6'], 10); sfx('snow'); this.st = 'wait'; } }
    this.k = k; },
    draw(c) { const k = frostMod(T / period + ph, 1); if (this.st === 'wait') { if (k > 0.7) { c.save(); c.translate(x + Math.sin(T * 50) * 2, top + (k - 0.7) * 20); frostSnowClump(c, T); c.restore(); } return; } c.save(); c.translate(x, this.y); frostSnowClump(c, T); c.restore(); } });
}
function frostSnowClump(c, t) { circ(c, 0, 0, 16); fs(c, '#f4f8ff'); c.fillStyle = 'rgba(160,190,230,.5)'; circ(c, 4, 5, 7); c.fill(); for (let i = 0; i < 3; i++) { c.fillStyle = '#fff'; circ(c, -10 + i * 10, -16 - Math.abs(Math.sin(t * 6 + i)) * 4, 3); c.fill(); } }

// ============================================================
// SWITCHBACK TRAIL — the big vertical climb
// ============================================================
const frostCliffPath = (c) => { c.beginPath(); c.moveTo(0, 1700); c.lineTo(0, 700); c.quadraticCurveTo(120, 640, 200, 520); c.lineTo(380, 420); c.quadraticCurveTo(520, 260, 640, 160); c.lineTo(820, 100); c.lineTo(1000, 60); c.lineTo(1400, 30); c.lineTo(1400, 1700); c.closePath(); };
function frostTrailStatic(c) {
  // the cliff face: faceted slabs, strata, snow ledges
  frostRockMass(c, frostCliffPath, 0, 20, 1400, 1700, 3, { size: 80, sx: 1.6, sy: 0.55, snow: 0.78, capT: 5, wash: frostClear() ? 'rgba(70,100,160,.22)' : 'rgba(60,66,104,.3)' });
  c.save(); frostCliffPath(c); c.clip();
  c.fillStyle = 'rgba(255,255,255,.07)'; for (let y = 200; y < 1600; y += 90) { c.beginPath(); c.moveTo(0, y); c.lineTo(1400, y - 40); c.lineTo(1400, y - 26); c.lineTo(0, y + 14); c.fill(); }
  // atmospheric depth: haze near the top of the cliff
  c.fillStyle = vgrad(c, 0, 700, [frostClear() ? 'rgba(200,225,250,.35)' : 'rgba(210,218,236,.45)', 'rgba(210,218,236,0)']); c.fillRect(0, 0, 1400, 700);
  c.restore();
  // snowy rim along the skyline
  c.beginPath(); c.moveTo(0, 706); c.quadraticCurveTo(120, 646, 200, 526); c.lineTo(380, 426); c.quadraticCurveTo(520, 266, 640, 166); c.lineTo(820, 106); c.lineTo(1000, 66); c.lineTo(1400, 36); c.lineTo(1400, 22); c.lineTo(1000, 52); c.lineTo(820, 92); c.lineTo(636, 152); c.quadraticCurveTo(516, 252, 376, 412); c.lineTo(196, 512); c.quadraticCurveTo(116, 632, 0, 692); c.closePath(); fs(c, '#fbfdff', 2.5);
  // frozen waterfall
  const wf = () => { c.beginPath(); c.moveTo(140, 700); c.quadraticCurveTo(170, 1100, 150, 1620); c.lineTo(260, 1620); c.quadraticCurveTo(240, 1100, 230, 700); c.closePath(); };
  frostGlowPath(c, 190, 1160, 260, '170,230,255', 0.25);
  wf(); c.fillStyle = vgrad(c, 700, 1620, ['rgba(200,240,255,.95)', 'rgba(150,210,245,.95)', 'rgba(120,190,235,.95)']); c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  c.save(); wf(); c.clip();
  for (let i = 0; i < 9; i++) { c.strokeStyle = i % 2 ? 'rgba(255,255,255,.75)' : 'rgba(90,160,215,.35)'; c.lineWidth = i % 2 ? 3 : 5; c.beginPath(); c.moveTo(150 + i * 10, 700); c.bezierCurveTo(170 + i * 11, 900, 150 + i * 12, 1200, 162 + i * 11, 1620); c.stroke(); }
  for (let i = 0; i < 12; i++) { c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, 170 + hash(i) * 70, 760 + hash(i + 3) * 820, 10, 26, 0.1); c.fill(); }
  c.restore();
  for (let i = 0; i < 6; i++) { const bx = 150 + i * 18 + hash(i) * 8, by = 1600 + hash(i * 2) * 10; c.beginPath(); c.moveTo(bx - 14, 1622); c.quadraticCurveTo(bx - 8, by - 30 - hash(i + 5) * 30, bx, by - 40 - hash(i + 9) * 30); c.quadraticCurveTo(bx + 8, by - 30, bx + 14, 1622); c.closePath(); fs(c, '#d4f1ff', 2); }
  frostIcicles(c, 132, 240, 702, 6, 40);
  // little pines growing on the cliff
  for (const [x, y, h] of [[360, 1490, 70], [1150, 1000, 80], [560, 790, 60], [1020, 340, 70], [1370, 1620, 130], [1260, 1620, 100], [410, 1490, 46], [640, 790, 40], [80, 600, 52], [1090, 1250, 54]]) frostPineArt(c, x, y, h, x + y);
  // warm vent with a snowmint patch (steam is animated)
  rock(c, 1170, 1000, 30, 18, '#5a5a6e'); rock(c, 1214, 1000, 26, 14, '#5a5a6e');
  rr(c, 1186, 980, 40, 22, 8); fs(c, '#4a4a5a', 2.5); c.fillStyle = '#2a2430'; ell(c, 1206, 984, 12, 4); c.fill();
  c.fillStyle = '#6a8a5a'; ell(c, 1206, 998, 40, 9); c.fill();
  for (let i = 0; i < 9; i++) { ell(c, 1172 + i * 8, 994 - (i % 2) * 4, 5, 3, -0.4 + i * 0.2); fs(c, '#7fe0d0', 1.5); }
  // trail marker poles
  for (const [x, y] of [[440, 1490], [700, 1370], [1230, 1000], [340, 680], [870, 450], [1380, 240]]) { rr(c, x - 3, y - 54, 6, 54, 2); fs(c, '#7a4527', 2); c.fillStyle = '#fbfdff'; ell(c, x, y - 55, 5, 2.5); c.fill(); for (let k = 0; k < 3; k++) { c.fillStyle = k % 2 ? '#fff' : '#ff8a3a'; c.fillRect(x - 3, y - 30 + k * 6, 6, 3); } }
  // overhang that drops icicles
  c.beginPath(); c.moveTo(1230, 60); c.lineTo(1400, 50); c.lineTo(1400, 120); c.lineTo(1330, 128); c.lineTo(1260, 110); c.closePath(); fs(c, '#3e4860', 2.5);
  frostIcicles(c, 1264, 1398, 116, 4, 26); frostSnowCap(c, 1232, 1400, 56, 10, 9);
  // signposts
  sign(c, 120, 1620, '↑ Yeti’s Pass', '#cfe0ff'); frostSnowCap(c, 64, 176, 1536, 5, 3); sign(c, 1300, 240, 'Pass →', '#cfe0ff'); frostSnowCap(c, 1256, 1344, 156, 5, 4);
  rr(c, 330, 1530, 140, 40, 6); fs(c, '#fff8ea', 2.5); frostText(c, 'Ice ledges are slippery!', 400, 1550, 11, INK, 'center', 'Nunito, sans-serif'); frostSnowCap(c, 332, 468, 1530, 5, 6);
  // the tow-rope winch house
  rr(c, 226, 1516, 50, 104, 4); fs(c, '#7a4527', 2.5); frostLogWall(c, 228, 274, 1518, 1618, '#8a5232'); rr(c, 226, 1516, 50, 104, 4); fs(c, null, 2.5);
  c.beginPath(); c.moveTo(218, 1520); c.lineTo(251, 1494); c.lineTo(284, 1520); c.closePath(); fs(c, '#5a3a3a', 2.5); frostSnowCap(c, 218, 284, 1510, 8, 2);
}
function frostGlowPath(c, x, y, r, rgb, a) { frostGlow(c, x, y, r, rgb, a); }
function frostTrailLive(c) {
  for (let i = 0; i < 5; i++) frostSteamPuff(c, 1206, 978, frostMod(T * 0.5 + i / 5, 1), 1);
  gearShape(c, 250, 1530, 14, 8, F('frost_trail_top') ? T * 2 : 0, '#c9a24a');
  if (F('frost_trail_top')) { c.strokeStyle = '#c9a26a'; c.lineWidth = 3; c.beginPath(); c.moveTo(250, 1530); c.lineTo(250, 1400); c.stroke(); c.setLineDash([4, 8]); c.lineDashOffset = -T * 30; c.strokeStyle = '#7a4527'; c.stroke(); c.setLineDash([]); frostPlaque(c, 250, 1396, 'TOW ROPE', '#ffd25a', 10); }
  // pennants on the trail markers flutter in the wind
  const wv = frostClear() ? 0.4 : 1;
  for (const [x, y] of [[440, 1490], [700, 1370], [1230, 1000], [340, 680], [870, 450], [1380, 240]]) { const f = Math.sin(T * 8 * wv + x) * 4 * wv; c.beginPath(); c.moveTo(x + 3, y - 54); c.quadraticCurveTo(x + 14, y - 52 + f, x + 28, y - 46 + f * 1.3); c.quadraticCurveTo(x + 14, y - 40 + f, x + 3, y - 38); c.closePath(); fs(c, '#ff8a3a', 2); }
  // spindrift blowing off the cliff edge
  if (!frostClear()) for (let i = 0; i < 8; i++) { const k = frostMod(T * 0.6 + i / 8, 1), bx = 380 + i * 120, by = 420 - i * 50; c.fillStyle = `rgba(255,255,255,${0.5 * (1 - k)})`; ell(c, bx + k * 160, by - k * 30, 20 + k * 40, 6 + k * 8); c.fill(); }
  // glints in the waterfall ice
  for (let i = 0; i < 5; i++) { const a = Math.max(0, Math.sin(T * 1.8 + i * 2.3)); if (a > 0.2) frostTwinkle(c, 170 + hash(i) * 60, 800 + hash(i + 7) * 700, 3 + a * 5, a); }
}
function frostPassStatic(c) {
  // a low ridge of snowy boulders far behind
  for (let i = 0; i < 12; i++) { const x = i * 180 + hash(i) * 60, w = 90 + hash(i + 3) * 80, h = 40 + hash(i + 5) * 40; rock(c, x, 460, w, h, frostClear() ? '#8aa0c4' : '#8590ac'); c.fillStyle = '#f4f8ff'; ell(c, x + w * 0.4, 460 - h * 0.92, w * 0.32, 7); c.fill(); }
  for (const [x, h] of [[60, 170], [700, 140], [1960, 190], [160, 110], [760, 96], [1660, 120]]) frostPine(c, x, 460, h);
  // lookout hut (its snowy roof is a platform at y=330)
  rr(c, 280, 340, 180, 120, 4); fs(c, '#a8683e', 3); frostLogWall(c, 282, 458, 342, 458, '#a8683e'); rr(c, 280, 340, 180, 120, 4); fs(c, null);
  frostLogEnds(c, 280, 342, 458); frostLogEnds(c, 460, 342, 458);
  c.beginPath(); c.moveTo(262, 344); c.lineTo(370, 300); c.lineTo(478, 344); c.closePath(); fs(c, '#5a3a3a', 3);
  frostShingles(c, () => { c.beginPath(); c.moveTo(262, 344); c.lineTo(370, 300); c.lineTo(478, 344); c.closePath(); }, 262, 300, 478, 344, '#6a4040', 18, 11);
  frostSnowCap(c, 262, 478, 336, 14, 2); frostIcicles(c, 262, 478, 346, 4, 22);
  rr(c, 334, 376, 62, 86, 6); fs(c, '#6a3a22', 2); door(c, 340, 460, 50, 80, '#7a4527'); frostWarmWindow(c, 404, 372, 40, 36);
  frostPlaque(c, 370, 324, 'LOOKOUT', '#fff3d6', 11);
  // firewood stack + a snowy bench by the hut
  for (let r = 0; r < 3; r++) for (let i = 0; i < 3; i++) { circ(c, 474 + i * 12 + (r % 2) * 5, 452 - r * 11, 6); fs(c, '#d9a56a', 1.5); }
  frostSnowCap(c, 468, 510, 428, 5, 1);
  // telescope on a tripod
  c.beginPath(); c.moveTo(540, 460); c.lineTo(560, 400); c.lineTo(580, 460); c.moveTo(560, 400); c.lineTo(560, 460); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#7a4527'; c.stroke();
  rr(c, 552, 384, 16, 18, 3); fs(c, '#5c6984', 2);
  c.save(); c.translate(560, 376); c.rotate(-0.4); rr(c, -26, -9, 60, 18, 6); fs(c, '#c9a24a', 2.5); c.fillStyle = '#8a6a3a'; c.fillRect(-6, -9, 4, 18); c.fillRect(14, -9, 4, 18); rr(c, 30, -11, 10, 22, 3); fs(c, '#8a6a3a', 2); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-20, -6, 44, 3); c.restore();
  // the narrow gap and its two great pillars
  const gap = () => { c.beginPath(); c.moveTo(980, 460); c.lineTo(980, 230); c.lineTo(1010, 200); c.lineTo(1040, 214); c.lineTo(1080, 176); c.lineTo(1120, 196); c.lineTo(1160, 170); c.lineTo(1210, 190); c.lineTo(1210, 460); c.closePath(); };
  gap(); c.fillStyle = '#4a5472'; c.fill(); frostRockMass(c, gap, 980, 170, 1210, 460, 61, { size: 34, wash: 'rgba(25,30,60,.45)' });
  c.save(); gap(); c.clip(); c.fillStyle = vgrad(c, 170, 460, ['rgba(20,26,50,0)', 'rgba(20,26,50,.5)']); c.fillRect(980, 170, 230, 290); c.restore();
  frostSnowCap(c, 990, 1200, 196, 8, 11);
  frostPillar(c, 850, 140, 150, 460); frostPillar(c, 1200, 150, 130, 460);
  // cave mouth: a rocky arch, glowing blue ice inside, icicle fangs
  const arch = () => { c.beginPath(); c.moveTo(1370, 460); c.quadraticCurveTo(1366, 270, 1490, 262); c.quadraticCurveTo(1612, 270, 1610, 460); c.closePath(); };
  arch(); fs(c, '#6d7a96', 3); frostRockMass(c, arch, 1366, 262, 1612, 460, 41, { size: 26, n: 26 }); arch(); fs(c, null, 3);
  c.beginPath(); c.moveTo(1410, 460); c.quadraticCurveTo(1410, 320, 1490, 312); c.quadraticCurveTo(1570, 320, 1570, 460); c.closePath(); c.fillStyle = vgrad(c, 312, 460, ['#14203c', '#21406e', '#3a78b0']); c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  c.save(); c.clip(); frostGlow(c, 1490, 430, 120, '120,220,255', 0.45);
  for (let i = 0; i < 6; i++) { const cx = 1424 + i * 26, h = 20 + hash(i * 3) * 30; c.beginPath(); c.moveTo(cx - 8, 462); c.lineTo(cx, 462 - h); c.lineTo(cx + 8, 462); c.closePath(); c.fillStyle = 'rgba(160,235,255,.7)'; c.fill(); }
  c.restore();
  frostIcicles(c, 1410, 1570, 316, 9, 26); frostSnowCap(c, 1374, 1606, 270, 12, 5);
  sign(c, 1340, 460, 'Ice Cave', '#cfe0ff'); frostSnowCap(c, 1298, 1382, 376, 5, 6);
  // rocky ledges backdrop
  const ledges = () => { c.beginPath(); c.moveTo(1560, 460); c.lineTo(1580, 340); c.lineTo(1740, 330); c.lineTo(1760, 230); c.lineTo(1900, 220); c.lineTo(1920, 460); c.closePath(); };
  ledges(); fs(c, '#56637f', 2.5); frostRockMass(c, ledges, 1560, 220, 1920, 460, 17, { size: 34 }); ledges(); fs(c, null, 2.5);
  sign(c, 1960, 460, 'Cable Car →', '#cfe0ff'); frostSnowCap(c, 1906, 2014, 376, 5, 8);
  // a snowy cairn
  for (const [x, y, r] of [[640, 452, 14], [652, 432, 11], [644, 414, 9], [648, 400, 6]]) { ell(c, x, y, r * 1.3, r); fs(c, '#8d8aa8', 2); }
  c.fillStyle = '#fbfdff'; ell(c, 648, 395, 7, 3); c.fill();
}
function frostPillar(c, x, w, top, gy) {
  const pp = () => { c.beginPath(); c.moveTo(x, gy); c.lineTo(x + 6, top + 30); c.quadraticCurveTo(x + w / 2, top - 10, x + w - 4, top + 24); c.lineTo(x + w, gy); c.closePath(); };
  pp(); fs(c, '#6d7a96', 3); frostRockMass(c, pp, x, top - 10, x + w, gy, x, { size: 40 }); pp(); fs(c, null, 3);
  frostSnowCap(c, x, x + w, top + 14, 12, x);
  frostIcicles(c, x + 6, x + w - 6, top + 26, x, 22);
}
function frostPassLive(c) {
  // snow streaming off the pillar tops and the cave's blue shimmer
  if (!frostClear()) for (const [px, py] of [[920, 160], [1275, 140]]) for (let i = 0; i < 5; i++) { const k = frostMod(T * 0.8 + i / 5, 1); c.fillStyle = `rgba(255,255,255,${0.55 * (1 - k)})`; ell(c, px + k * 150, py - k * 20 + Math.sin(T * 3 + i) * 4, 14 + k * 30, 4 + k * 6); c.fill(); }
  for (let i = 0; i < 5; i++) { const g = 0.5 + Math.sin(T * 2 + i) * 0.3; c.fillStyle = `rgba(150,240,255,${g * 0.7})`; star(c, 1440 + i * 25, 380 + Math.sin(i * 2) * 30, 4, 1.5); c.fill(); }
  frostGlow(c, 1490, 400, 90, '120,220,255', 0.12 + Math.sin(T * 1.5) * 0.05);
  frostGlow(c, 424, 390, 50, '255,200,110', 0.25 * frostFlick(2));
}
function frostCaveBgTile() {
  return frostTile('cavebg', 1600, 540, (cc) => {
    for (const dx of [-1600, 0, 1600]) for (let i = 0; i < 14; i++) {
      const x = hash(i * 3.3) * 1600 + dx, w = 40 + hash(i * 2.1) * 70, top = hash(i * 5.7) * 120, bot = 540;
      cc.fillStyle = `rgba(${80 + i * 3},${130 + i * 4},${200},${0.18 + hash(i) * 0.12})`;
      cc.beginPath(); cc.moveTo(x - w, bot); cc.lineTo(x - w * 0.3, top + 140); cc.lineTo(x, top); cc.lineTo(x + w * 0.4, top + 160); cc.lineTo(x + w, bot); cc.closePath(); cc.fill();
      cc.fillStyle = 'rgba(200,240,255,.08)'; cc.beginPath(); cc.moveTo(x - w * 0.3, top + 140); cc.lineTo(x, top); cc.lineTo(x - 4, bot); cc.closePath(); cc.fill();
    }
  });
}
function frostCaveStatic(c) {
  // ceiling: dark rock with a glassy ice lining and a forest of icicles
  c.fillStyle = '#1e2c52'; c.beginPath(); c.moveTo(0, 0); for (let x = 0; x <= 2600; x += 40) c.lineTo(x, 40 + hash(x) * 40); c.lineTo(2600, 0); c.closePath(); c.fill();
  c.fillStyle = '#2c3f6c'; c.beginPath(); c.moveTo(0, 0); for (let x = 0; x <= 2600; x += 40) c.lineTo(x, 26 + hash(x) * 40); c.lineTo(2600, 0); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(150,220,255,.5)'; c.lineWidth = 3; c.beginPath(); for (let x = 0; x <= 2600; x += 40) { const y = 40 + hash(x) * 40; if (x) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke();
  for (let x = 14; x < 2600; x += 26 + hash(x) * 20) { const l = 18 + hash(x * 3) * 70, w = 5 + hash(x * 7) * 6, y = 38 + hash(Math.floor(x / 40) * 40) * 40; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x - w * 0.3, y + l * 0.6, x, y + l); c.quadraticCurveTo(x + w * 0.3, y + l * 0.6, x + w, y); c.closePath(); fs(c, 'rgba(200,238,255,.88)', 1.8); c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(x - w * 0.4, y + 3, 1.6, l * 0.5); }
  // back wall: translucent ice layers, bubbles and seams
  for (let i = 0; i < 18; i++) { const x = hash(i * 2.7) * 2600, y = 120 + hash(i * 6.1) * 260, w = 160 + hash(i) * 220, h = 60 + hash(i + 4) * 80; c.fillStyle = `rgba(${120 + i * 4},${190 + (i % 3) * 15},255,.08)`; ell(c, x, y, w, h, hash(i) - 0.5); c.fill(); }
  c.strokeStyle = 'rgba(160,220,255,.2)'; c.lineWidth = 3; for (let i = 0; i < 34; i++) { const x = hash(i) * 2600, y = 100 + hash(i + 3) * 300; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 60, y - 10, x + 120, y + 6); c.stroke(); }
  c.fillStyle = 'rgba(220,245,255,.35)'; for (let i = 0; i < 60; i++) { circ(c, hash(i * 4.1) * 2600, 110 + hash(i * 2.3) * 320, 1.5 + hash(i) * 3); c.fill(); }
  // crystal clusters (they glow; the glow is animated)
  for (const [x, y] of [[150, 130], [640, 110], [1150, 140], [1900, 130], [2450, 90]]) for (let k = -2; k <= 2; k++) { c.save(); c.translate(x + k * 13, y + Math.abs(k) * 4); c.rotate(k * 0.35); c.beginPath(); c.moveTo(0, -34 + Math.abs(k) * 9); c.lineTo(8, -4); c.lineTo(5, 10); c.lineTo(-5, 10); c.lineTo(-8, -4); c.closePath(); fs(c, k % 2 ? '#8ff0ff' : '#b9f6ff', 2); c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.moveTo(-3, -4); c.lineTo(0, -26 + Math.abs(k) * 9); c.lineTo(1, -4); c.fill(); c.restore(); }
  // ice stalagmites far back along the floor
  for (let i = 0; i < 20; i++) { const x = 60 + hash(i * 8.3) * 2500, h = 30 + hash(i * 3.9) * 70; if (x > 860 && x < 1000) continue; c.fillStyle = 'rgba(150,210,245,.5)'; c.beginPath(); c.moveTo(x - 14, 460); c.quadraticCurveTo(x - 4, 460 - h * 0.6, x, 460 - h); c.quadraticCurveTo(x + 4, 460 - h * 0.6, x + 14, 460); c.closePath(); c.fill(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x - 3, 456); c.lineTo(x - 1, 460 - h * 0.8); c.stroke(); }
  // the room-1 ice wall
  rr(c, 880, 230, 60, 230, 4); c.fillStyle = vgrad(c, 230, 460, ['#a9dcf6', '#6fa6d6']); c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
  c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(890, 240, 6, 200); c.fillStyle = 'rgba(60,110,170,.3)'; c.fillRect(922, 240, 10, 210);
  for (let y = 270; y < 460; y += 46) { c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(882, y); c.lineTo(938, y + 8); c.stroke(); }
  frostSnowCap(c, 880, 940, 232, 8, 3); frostIcicles(c, 880, 940, 236, 2, 16);
  // the ice cliff at the far end
  c.fillStyle = vgrad(c, 180, 460, ['#9fd4f0', '#5a8ec0', '#3f6fa4']); c.fillRect(2300, 180, 300, 280); c.lineWidth = 3; c.strokeStyle = INK; c.strokeRect(2300, 180, 300, 280);
  c.save(); c.beginPath(); c.rect(2300, 180, 300, 280); c.clip();
  for (let i = 0; i < 8; i++) { c.fillStyle = `rgba(255,255,255,${0.08 + (i % 3) * 0.05})`; c.beginPath(); c.moveTo(2300 + i * 40, 180); c.lineTo(2340 + i * 40, 180); c.lineTo(2300 + i * 40 - 30, 460); c.lineTo(2300 + i * 40 - 60, 460); c.closePath(); c.fill(); }
  c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; for (let y = 210; y < 460; y += 40) { c.beginPath(); c.moveTo(2300, y); c.lineTo(2600, y + 10); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 16; i++) { circ(c, 2310 + hash(i * 5) * 280, 200 + hash(i * 7) * 250, 1.5 + hash(i) * 2.5); c.fill(); }
  c.restore();
  frostSnowCap(c, 2300, 2600, 182, 10, 7); frostIcicles(c, 2304, 2420, 186, 7, 18);
  // signs
  rr(c, 520, 280, 200, 70, 6); fs(c, 'rgba(255,248,234,.94)', 2.5);
  frostText(c, 'ICE BLOCKS SLIDE', 620, 302, 13); frostText(c, 'until they hit something!', 620, 324, 11, INK, 'center', 'Nunito, sans-serif', 700);
  frostSnowCap(c, 522, 718, 280, 6, 1); for (const px of [540, 700]) { rr(c, px - 3, 350, 6, 110, 2); fs(c, '#7a4527', 2); }
  rr(c, 1330, 300, 210, 70, 6); fs(c, 'rgba(255,248,234,.94)', 2.5);
  frostText(c, 'Stuck? Ring the bell', 1435, 322, 12); frostText(c, 'and the blocks refreeze.', 1435, 344, 11, INK, 'center', 'Nunito, sans-serif', 700);
  frostSnowCap(c, 1332, 1538, 300, 6, 3); for (const px of [1350, 1520]) { rr(c, px - 3, 370, 6, 90, 2); fs(c, '#7a4527', 2); }
  // frozen fish in the walls (fun)
  for (const [x, y, col] of [[560, 200, '#ffb36a'], [1700, 170, '#ff8fb8'], [2100, 230, '#ffd25a'], [1290, 220, '#9fe3ff']]) { c.save(); c.translate(x, y); c.fillStyle = 'rgba(200,240,255,.25)'; rr(c, -30, -16, 64, 32, 6); c.fill(); c.globalAlpha = 0.7; c.beginPath(); c.moveTo(-20, 0); c.quadraticCurveTo(0, -12, 16, 0); c.quadraticCurveTo(0, 12, -20, 0); c.moveTo(16, 0); c.lineTo(26, -8); c.lineTo(26, 8); c.closePath(); fs(c, col, 2); c.fillStyle = INK; circ(c, -12, -2, 1.6); c.fill(); c.restore(); }
}
function frostCaveLive(c) {
  for (const [x, y] of [[150, 130], [640, 110], [1150, 140], [1900, 130], [2450, 90]]) { const g = 0.6 + Math.sin(T * 2 + x) * 0.25; frostGlow(c, x, y - 6, 90, '130,235,255', 0.32 * g); }
  // light shafts from cracks in the ceiling
  c.save(); c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 6; i++) { const x = 260 + i * 420 + hash(i) * 100, a = 0.05 + Math.sin(T * 0.7 + i * 2) * 0.025; const g = c.createLinearGradient(0, 60, 0, 460); g.addColorStop(0, `rgba(170,230,255,${a * 2})`); g.addColorStop(1, 'rgba(170,230,255,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x, 60); c.lineTo(x + 50, 60); c.lineTo(x + 130, 460); c.lineTo(x + 20, 460); c.closePath(); c.fill(); }
  c.restore();
  // sparkles and falling drips
  for (let i = 0; i < 14; i++) { const a = Math.max(0, Math.sin(T * 1.7 + i * 2.1)); if (a > 0.3) frostTwinkle(c, hash(i * 3.7) * 2600, 100 + hash(i * 1.3) * 300, 2 + a * 4, a, '200,245,255'); }
  for (let i = 0; i < 5; i++) { const k = frostMod(T * 0.5 + i / 5, 1), x = 300 + i * 470; c.fillStyle = `rgba(200,240,255,${0.9 - k * 0.5})`; ell(c, x, 90 + k * 370, 2, 4); c.fill(); }
}
SCENES.frost_trail = {
  id: 'frost_trail', island: 'frost', name: 'Switchback Trail', w: 1400, h: 1700, ground: 'snow',
  grounds: [[0, 1400, 1620]],
  get music() { return frostMusic(); },
  exits: { left: { to: 'frost_camp', spawn: { x: 2740, y: 460 } }, right: { to: 'frost_pass', spawn: { x: 70, y: 460 } } },
  walls: [{ x1: -40, x2: 30, top: -2000, bot: 1500 }, { x1: 1372, x2: 1440, top: 300 }],
  ladders: [{ x: 1060, top: 1000, bot: 1250, style: 'rope' }],
  plats: [
    frostRock(300, 1490, 160), frostIce(560, 1370, 140), frostRock(800, 1250, 300), frostRock(960, 1000, 280),
    { x: 760, y: 890, w: 120, s: 'crumble', crumble: 1.0, draw: frostCrumbleLedge },
    frostRock(520, 790, 160), frostIce(300, 680, 140), frostRock(70, 600, 130), frostRock(480, 560, 160), frostIce(720, 450, 180),
    frostRock(980, 340, 160), frostRock(1180, 240, 220), frostRock(700, 220, 120), frostRock(480, 120, 100),
  ],
  hazards: () => [
    patrol(480, 1100, 1620, 70, frostSnowMite, 16),
    icicle(600, 600, 790), icicle(1020, 1040, 1250), icicle(1290, 126, 240),
    frostSnowDrop(810, 262, 450, 2.2, 0),
  ],
  bg: (c, sc) => frostSky(c, sc, { aurora: true }),
  fx: (c) => frostSnow(c, { n: 130 }),
  back(c) { frostCache(c, 'trail', 0, 0, 1400, 1700, frostTrailStatic); frostTrailLive(c); },
  mid(c) { frostCache(c, 'trailg', 0, 1600, 1400, 100, (cc) => frostSnowGround(cc, 0, 1400, 1620, 5, { prints: [[300, 1300, 1640]] })); },
  front(c) {
    // snowdrift hiding the little alcove (secret)
    const near = Math.abs(P.x - 135) < 110 && P.y < 660;
    c.save(); c.globalAlpha = near ? 0.35 : 1;
    c.beginPath(); c.moveTo(40, 610); c.quadraticCurveTo(70, 520, 140, 530); c.quadraticCurveTo(200, 520, 230, 610); c.closePath(); fs(c, '#f7faff', 2.5);
    c.fillStyle = 'rgba(160,190,230,.4)'; ell(c, 150, 590, 66, 12); c.fill(); c.fillStyle = 'rgba(255,255,255,.95)'; ell(c, 110, 540, 30, 6); c.fill();
    frostPineShape(c, 210, 612, 90, frostPinePal(), { outline: 2, seed: 4 }); frostPineShape(c, 62, 614, 70, frostPinePal(), { outline: 2, seed: 9 });
    c.restore();
  },
  actors: [
    { name: 'Tow Rope', x: 250, y: 1620, w: 70, h: 110, hint: 'Ride the tow rope up', cond: () => F('frost_trail_top'), talk() { sfx('whoosh'); goScene('frost_pass', { x: 80, y: 460 }); } },
    { name: 'Thimble', x: 640, y: 1620, w: 40, h: 50, voice: 1.8, behind: true, wander: [520, 1000, 120],   // one step back: the hare shared a line with the patrolling snow mite
      draw: (c, t, a) => frostHare(c, t, { moving: a.moving, face: a.moving ? a.wdir : a.facing }), talk() { say([['Thimble', rnd(['*sniff sniff* You smell like cocoa. Or you will. Hares know things.', 'Hop on the ledges, not in the gaps. That’s my advice. I’m a hare. I know hopping.', 'The warm vent halfway up has the tastiest snowmint. Don’t eat it all.'])]]); } },
  ],
  pickups: [
    { key: 'frost_c_t1', coin: 5, x: 380, y: 1456 }, { key: 'frost_c_t2', coin: 5, x: 630, y: 1336 }, { key: 'frost_c_t3', coin: 5, x: 1010, y: 966 },
    { key: 'frost_c_t4', coin: 5, x: 600, y: 756 }, { key: 'frost_c_t5', coin: 5, x: 860, y: 416 }, { key: 'frost_c_t6', coin: 5, x: 1060, y: 306 },
    { key: 'frost_mint', item: 'frost_mint', x: 1200, y: 960 },
    { key: 'frost_hat', item: 'frost_hat', x: 760, y: 184 },
    { key: 'frost_letter_bodil', item: 'frost_letter_bodil', x: 520, y: 84 }, { key: 'frost_c_t7', coin: 5, x: 560, y: 84 },
    { key: 'secret_frost_trailnook', coin: 25, secret: true, hidden: true, x: 120, y: 566 },
  ],
  zones: [{ x1: 1180, x2: 1400, y1: 100, y2: 250, enter() { if (!F('frost_trail_top')) { setF('frost_trail_top'); toast('The tow rope at the bottom of the trail now runs. Quick trip up!'); } } }],
};

// ============================================================
// YETI'S PASS
// ============================================================
const frostRumbleX = () => (F('frost_yeti_warm') ? 1290 : 1095);
SCENES.frost_pass = {
  id: 'frost_pass', island: 'frost', name: 'Yeti’s Pass', w: 2000, h: 540, ground: 'snow',
  grounds: [[0, 2000, 460]],
  get music() { return frostMusic(); },
  exits: { left: { to: 'frost_trail', spawn: { x: 1300, y: 240 } }, right: { to: 'frost_cablebase', spawn: { x: 70, y: 460 } } },
  walls: [{ x1: 1050, x2: 1140, top: -400, cond: () => !F('frost_yeti_warm'), onBump() { if (!dlg && F('frost_saw_yeti') && !(T - (frostPassBump || 0) < 4)) { frostPassBump = T; toast('Rumbleton is sitting right in the way.'); } } }],
  plats: [{ x: 270, y: 330, w: 200, s: 'wood', draw: () => { } }, frostRock(1590, 330, 140), frostRock(1760, 220, 130)],
  bg: (c, sc) => frostSky(c, sc, { aurora: true, station: true }),
  fx: (c) => frostSnow(c, { wind: 220 }),
  fore(c) { frostForeDrifts(c, 1.3, 550); },
  back(c) {
    frostCache(c, 'pass', 0, 0, 2000, 540, frostPassStatic); frostPassLive(c);
    if (F('frost_yeti_warm')) { c.save(); c.translate(180, 456); rr(c, -50, -18, 100, 14, 6); fs(c, '#e8524a', 2.5); c.fillStyle = '#fff3d6'; for (let i = 0; i < 3; i++) c.fillRect(-36 + i * 30, -16, 12, 10); c.beginPath(); c.moveTo(-56, 0); c.lineTo(50, 0); c.quadraticCurveTo(68, 0, 64, -18); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(); for (const x of [-30, 20]) { c.beginPath(); c.moveTo(x, -4); c.lineTo(x, -16); c.lineWidth = 3; c.stroke(); } c.strokeStyle = '#c9a26a'; c.lineWidth = 2; c.beginPath(); c.moveTo(64, -18); c.quadraticCurveTo(80, -10, 76, 2); c.stroke(); c.restore(); }
  },
  mid(c) { frostCache(c, 'passg', 0, 440, 2000, 100, (cc) => frostSnowGround(cc, 0, 2000, 460, 9, { prints: [[80, 1080, 486]] })); },
  actors: [
    { name: 'Telescope', x: 560, y: 460, w: 60, h: 100, hint: 'Look through the telescope', talk() { frostTelescope(); } },
    { name: 'Rumbleton', x: 1095, y: 460, w: 150, h: 170, voice: 0.5, bubbleY: 250,
      draw: (c, t, a) => { frostRumbleton(c, t, { warm: F('frost_yeti_warm'), talking: isTalking('Rumbleton'), wave: a.wave }); },
      use(id) { return frostYetiUse(id); }, talk() { frostYetiTalk(); } },
    { name: 'Ice Cave', door: 'frost_cave', spawn: { x: 170, y: 460 }, x: 1490, y: 460, w: 130, h: 150, hint: 'Go in: Ice Cave', lock: () => (F('frost_yeti_warm') ? null : 'Rumbleton is blocking the way.') },
    { name: 'Rumbleton’s Sled', x: 180, y: 460, w: 130, h: 60, hint: 'Sled down to Base Camp', cond: () => F('frost_yeti_warm'), talk() {
      say([[null, 'You hop on Rumbleton’s sled and push off…'], () => { sfx('whoosh'); goScene('frost_camp', { x: 2680, y: 460 }); setTimeout(() => toast('WHEEEE! Back at Base Camp in record time.'), 700); }]);
    } },
  ],
  pickups: [
    { key: 'frost_c_p1', coin: 5, x: 320, y: 296 }, { key: 'frost_c_p2', coin: 5, x: 420, y: 296 }, { key: 'frost_c_p3', coin: 5, x: 1660, y: 296 },
    { key: 'frost_letter_rumble', item: 'frost_letter_rumble', x: 1830, y: 186 },
  ],
  zones: [{ x1: 820, x2: 960, once: 'yeti', enter() { if (!F('frost_saw_yeti')) interact(SCENES.frost_pass.actors.find((a) => a.name === 'Rumbleton')); } }],
  onEnter() { const a = this.actors.find((a) => a.name === 'Rumbleton'); a.x = frostRumbleX(); a.h = F('frost_yeti_warm') ? 230 : 170; a.bubbleY = F('frost_yeti_warm') ? 210 : 280; },
};
let frostPassBump = 0;
function frostTelescope() {
  openNote({ title: 'Through the telescope', style: 'paper', w: 440, h: 220, text: F('frost_clear') ? 'Blue sky over the summit. Nimbus is puffing little white clouds shaped like hearts. Four golden fish-vanes spin on the station roof.' : 'Through the swirling snow you can just make out the weather station on the summit, with four golden fish-vanes spinning on its roof. Something small and cloudy is dancing on top. Is it… laughing?',
    draw(c, w, h, t) {
      c.save(); c.beginPath(); c.arc(w / 2, h / 2, 104, 0, TAU); c.clip();
      c.fillStyle = vgrad(c, 0, h, frostClear() ? ['#3d8fe0', '#bfe6ff'] : ['#6f7d9c', '#cfd6e6']); c.fillRect(0, 0, w, h);
      c.fillStyle = '#f4f8ff'; c.beginPath(); c.moveTo(80, h); c.lineTo(w / 2, 120); c.lineTo(w - 80, h); c.closePath(); c.fill();
      rr(c, w / 2 - 70, 66, 140, 60, 6); fs(c, '#8a7a9a', 2.5); c.beginPath(); c.arc(w / 2, 66, 40, Math.PI, 0); fs(c, '#c9a24a', 2.5);
      for (let i = 0; i < 4; i++) frostFishVane(c, w / 2 - 60 + i * 40, 66 - (i === 1 || i === 2 ? 30 : 0), t + i, 0.45);
      if (!frostClear()) { c.save(); c.translate(w / 2 + 20 + Math.sin(t * 2) * 30, 40); frostFlurry(c, t, { s: 0.45 }); c.restore(); for (let i = 0; i < 30; i++) { c.fillStyle = '#fff'; circ(c, frostMod(hash(i) * w + t * 120, w), frostMod(hash(i + 4) * h + t * 70, h), 2); c.fill(); } }
      c.restore();
      c.beginPath(); c.arc(w / 2, h / 2, 104, 0, TAU); c.lineWidth = 10; c.strokeStyle = INK; c.stroke();
    } });
}
function frostYetiTalk() {
  const R = 'Rumbleton';
  if (F('frost_yeti_warm')) {
    if (has('frost_letter_rumble')) { say([[R, 'Is that a letter? For ME? Hand it over! Use it on me, small friend!', { mood: 'happy' }]]); return; }
    say([[R, F('frost_clear') ? rnd(['SUNSHINE! I can see my toes! Hello, toes!', 'Flurry and I are having a snowball-catch rematch on Friday. Snow Day! On purpose!']) : rnd(['Warm as toast! Thank you again, small friend.', 'The ice cave is just past me. Ziggy dropped something shiny in there. I heard it go CLINK-CLINK-SPLOOSH.', 'Use my sled by the hut if you want a quick ride down to Base Camp. WHEEE!', 'Be gentle with Flurry. Bored is not the same as bad.'])]]);
    return;
  }
  say([
    [R, 'B-b-b-brrrr. H-hello. S-sorry. I’m s-s-sitting in the way. I kn-know.'],
    [R, 'I c-can’t move. My b-b-bottom is frozen to the r-rock.', { mood: 'sad' }],
    { choices: [
      ['Who are you?', [[R, 'R-Rumbleton. I kn-knit. I was kn-knitting a scarf for the whole m-mountain. It’s… not g-going well.']]],
      ['How can I help?', [[R, 'If I c-could just w-warm up… Hettie’s c-cocoa. Every Sunday. I d-dream about it. Avalanche C-Cocoa…'], ['me', 'Cocoa it is. Hang in there!']]],
      ['Have you seen Flurry?', [[R, 'Fl-Flurry? Little c-cloud? We used to p-play snowball catch. Then F-Flurry got so b-b-bored…'], [R, 'Hettie’s c-cocoa would help me th-think. And m-move.']]],
    ] },
    () => setF('frost_saw_yeti'),
  ]);
}
function frostYetiUse(id) {
  const R = 'Rumbleton';
  if (id === 'frost_letter_rumble') {
    if (!F('frost_yeti_warm')) { say([[R, 'A l-l-letter? My p-paws are too cold to open it. W-warm me up first, p-please?']]); return true; }
    take(id); setF('frost_letter_rumble_done');
    say([[R, 'From Mum! “Dear Rumble-bear, wear your scarf, eat your greens, stop growing.”', { mood: 'happy' }], [R, 'I am wearing my scarf, Mum! *sniff* Here, a delivery tip.'], () => addCoins(5, frostRumbleX(), 280)]);
    return true;
  }
  if (F('frost_yeti_warm')) return false;
  if (id === 'frost_cocoa') { say([[null, 'You hold out the mug. In the bitter wind, the cocoa has frozen into a solid brown ice cube.'], [R, 'C-c-cocoa-sicle… so c-close…', { mood: 'sad' }], ['me', 'I need to keep it hot. A thermos!']]); return true; }
  if (id === 'frost_thermos') { say([[R, 'An empty th-thermos? That’s just a c-cold tube.']]); return true; }
  if (id !== 'frost_hotcocoa') return false;
  take('frost_hotcocoa');
  const a = SCENES.frost_pass.actors.find((a) => a.name === 'Rumbleton');
  say([
    [null, 'You unscrew the thermos. A cloud of chocolatey steam rolls out. Rumbleton’s nose twitches.'],
    [R, 'Is that… AVALANCHE COCOA?!', { mood: 'wow' }],
    [null, 'He drinks the whole thing in one long, loud SLUUUURP.'],
    { wait: 0.5 },
    () => { sfx('steam'); for (let i = 0; i < 4; i++) setTimeout(() => burst(a.x + (i % 2 ? 30 : -30), 300, ['#fff', '#ffe1a0'], 10), i * 150); },
    [null, 'Steam puffs out of his ears. The ice on his fur melts with a happy drip-drip-drip.'],
    () => { setF('frost_yeti_warm'); a.h = 230; a.bubbleY = 210; sfx('thud'); shake(6, 0.4); snapPhoto('Hot cocoa, warm yeti', 'frost_p_yeti'); },
    [R, 'I’m WARM! I can feel my bottom again! HELLO, BOTTOM!', { mood: 'happy' }],
    () => { a.walkTo = 1290; a.walkSpeed = 90; },
    { wait: 1.6 },
    [R, 'Thank you, small friend. Take this. My ice pick. I use it to pick ice out of my fur. And… my teeth.'],
    () => give('frost_pick'),
    [R, 'You are going up to fix Nimbus? Then I will tell you a secret about Flurry.'],
    { choices: [
      ['Is Flurry dangerous?', [[R, 'Flurry? No, no. Flurry is LONELY. Nimbus makes the weather so sensible that nobody plays in the snow any more.'], [R, 'So Flurry made it snow forever. Hoping someone would come out and play.']]],
      ['What secret?', [[R, 'Flurry is lonely. Nimbus keeps the weather so sensible that nobody plays in the snow. So Flurry made it snow. Forever. To get friends.']]],
    ] },
    [R, 'Be kind, if you can. And the cable car is past the ice cave. Ziggy runs it. Very jumpy boy.'],
    [R, 'Oh! And my sled is by the lookout hut. Ride it down to Base Camp whenever you like!'],
  ]);
  return true;
}

// ============================================================
// THE ICE CAVE — slide ice blocks to reach the gondola key
// ============================================================
const FROST_SLIDE = 900;
const frostCaveRooms = { r1: ['iA'], r2: ['iB1', 'iB2'] };
function frostIceBlock(c, cr) {
  const x = cr.x - cr.w / 2, y = cr.y - cr.h;
  if (cr.slide) { c.fillStyle = 'rgba(200,240,255,.35)'; for (let i = 1; i < 4; i++) { rr(c, x - cr.slide * i * 14, y + 4, cr.w, cr.h - 8, 8); c.fill(); } }
  rr(c, x, y, cr.w, cr.h, 8); c.fillStyle = vgrad(c, y, y + cr.h, ['#e6fbff', '#9fd8f4']); c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
  c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.moveTo(x + 8, y + 8); c.lineTo(x + 26, y + 8); c.lineTo(x + 8, y + 30); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(80,150,200,.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + cr.w - 14, y + 14); c.lineTo(x + cr.w - 26, y + 34); c.lineTo(x + cr.w - 16, y + 50); c.stroke();
  frostSnowCap(c, x + 6, x + cr.w - 6, y + 2, 5, cr.x);
}
function frostSlideUpdate(dt) {
  for (const cr of crates) {
    if (!cr.slide) continue;
    const hw = cr.w / 2, d = cr.slide;
    let nx = cr.x + d * FROST_SLIDE * dt, hit = false;
    for (const w of scene.walls || []) {
      if (w.cond && !w.cond()) continue;
      if (cr.y > w.top + 1 && cr.y - cr.h < (w.bot ?? 1e9) && nx + hw > w.x1 && nx - hw < w.x2) { nx = d > 0 ? w.x1 - hw : w.x2 + hw; hit = true; }
    }
    for (const o of crates) {
      if (o === cr || Math.abs(o.y - cr.y) >= cr.h - 4) continue;
      if (Math.abs(nx - o.x) < (o.w + cr.w) / 2) { nx = o.x - d * (o.w + cr.w) / 2; hit = true; }
    }
    if (nx < hw || nx > scene.w - hw) { nx = clamp(nx, hw, scene.w - hw); hit = true; }
    cr.x = nx;
    if (hit) { cr.slide = 0; sfx('thud'); shake(3, 0.15); burst(cr.x + d * hw, cr.y - 30, ['#e6fbff', '#bfe6ff'], 8); }
    else if (Math.random() < 0.3) particles.push({ x: cr.x - d * hw, y: cr.y - 4, vx: -d * 60, vy: -40, g: 300, life: 0.4, t: 0, col: 'rgba(230,248,255,.9)', r: 3 });
  }
}
function frostResetBlocks(room) {
  for (const id of frostCaveRooms[room]) delete S.objs['frost_cave:' + id];
  const keep = crates.filter((c) => !frostCaveRooms[room].includes(c.id));
  loadCrates();
  for (const cr of crates) { const k = keep.find((o) => o.id === cr.id); if (k) { cr.x = k.x; cr.y = k.y; } }
  saveGame();
  sfx('bong'); flash('#dff6ff', 0.6);
  for (const cr of crates) if (frostCaveRooms[room].includes(cr.id)) burst(cr.x, cr.y - 32, ['#ffffff', '#bfe6ff'], 12);
}
function frostBellDraw(c, t, a) {
  const ring = a.ring > 0 ? Math.sin(T * 30) * 0.4 * a.ring : Math.sin(t * 1.5) * 0.05;
  rr(c, -36, -150, 72, 10, 4); fs(c, '#7a4527', 2.5); rr(c, -34, -150, 8, 150, 3); fs(c, '#7a4527', 2.5); rr(c, 26, -150, 8, 150, 3); fs(c, '#7a4527', 2.5);
  c.save(); c.translate(0, -140); c.rotate(ring);
  c.beginPath(); c.moveTo(-22, 50); c.quadraticCurveTo(-20, 10, 0, 6); c.quadraticCurveTo(20, 10, 22, 50); c.closePath(); fs(c, '#bfefff', 2.5);
  circ(c, 0, 54, 6); fs(c, '#62c6c9', 2);
  c.restore();
  frostText(c, 'RESET', 0, -168, 11, '#fff3d6');
}
SCENES.frost_cave = {
  id: 'frost_cave', island: 'frost', name: 'The Ice Cave', w: 2600, h: 540, ground: 'ice', music: 'frostinside',
  grounds: [[0, 300, 460, 'snow'], [300, 2600, 460, 'ice']],
  walls: [{ x1: -40, x2: 40, top: -400 }, { x1: 880, x2: 940, top: 230 }, { x1: 2300, x2: 2640, top: 180 }],
  ladders: [{ x: 962, top: 230, bot: 460, style: 'rope' }],
  plats: [
    frostIce(40, 240, 150), { x: 880, y: 230, w: 96, s: 'ice', draw: () => { } },
    frostIce(1590, 380, 90), frostIce(1720, 300, 320), { x: 2300, y: 180, w: 300, s: 'ice', draw: () => { } },
  ],
  crates: [
    { id: 'iA', x: 420, y: 460, w: 64, h: 64, draw: frostIceBlock },
    { id: 'iB1', x: 1240, y: 460, w: 64, h: 64, draw: frostIceBlock },
    { id: 'iB2', x: 1800, y: 300, w: 64, h: 64, draw: frostIceBlock },
  ],
  hazards: () => [icicle(1460, 40, 460), icicle(1560, 40, 460), icicle(2210, 40, 460)],
  dark: true, darkColor: 'rgba(8,16,44,.62)', playerLight: 320,
  lights: () => [[150, 130, 220], [640, 110, 240], [1150, 140, 240], [1900, 130, 260], [2450, 90, 280], [2450, 300, 200], [960, 360, 180]],
  onCrate(cr) { if (!cr.slide) { cr.slide = Math.sign(cr.x - P.x) || P.facing; sfx('scrape'); } },
  update(dt) { frostSlideUpdate(dt); },
  onEnter() { for (const cr of crates) cr.slide = 0; },
  bg(c) {
    c.fillStyle = vgrad(c, 0, H, ['#0b1430', '#18305e', '#2a4a7a']); c.fillRect(0, 0, W, H);
    const t = frostCaveBgTile(); let x = -frostMod(cam.x * 0.3, 1600); for (; x < W; x += 1600) c.drawImage(t, x, 0, 1600, 540);
  },
  back(c) { frostCache(c, 'cave', 0, 0, 2600, 460, frostCaveStatic); frostCaveLive(c); },
  actors: [
    { name: 'Cave Mouth', door: 'frost_pass', spawn: { x: 1490, y: 460 }, x: 100, y: 460, w: 90, h: 130, hint: 'Exit: back to Yeti’s Pass' },
    { name: 'West Thaw Bell', x: 240, y: 460, w: 80, h: 160, hint: 'Ring: reset the first ice block', ring: 0, draw: frostBellDraw, update(dt, a) { a.ring = Math.max(0, a.ring - dt); }, talk(a) { a.ring = 1; frostResetBlocks('r1'); toast('The first ice block melts and refreezes where it started.'); } },
    { name: 'East Thaw Bell', x: 1080, y: 460, w: 80, h: 160, hint: 'Ring: reset the two big ice blocks', ring: 0, draw: frostBellDraw, update(dt, a) { a.ring = Math.max(0, a.ring - dt); }, talk(a) { a.ring = 1; frostResetBlocks('r2'); toast('The two ice blocks melt and refreeze where they started.'); } },
  ],
  pickups: [
    { key: 'frost_key', item: 'frost_key', x: 2440, y: 144 },
    { key: 'frost_letter_ziggy', item: 'frost_letter_ziggy', x: 2540, y: 144 },
    { key: 'frost_c_cave1', coin: 5, x: 2370, y: 144 }, { key: 'frost_c_cave2', coin: 5, x: 1960, y: 266 }, { key: 'frost_c_cave3', coin: 5, x: 640, y: 420 },
    { key: 'secret_frost_alcove', item: 'frost_globe', secret: true, x: 110, y: 204 },
  ],
  zones: [{ x1: 140, x2: 330, once: 'cavehint', enter() { say([['me', 'Brrr. A wall of ice up ahead, too tall to jump. And these blocks look slippery…'], [null, 'Walk into an ice block to push it. It slides until it hits something.']]); } }],
};

// ============================================================
// CABLE CAR STATION (bottom)
// ============================================================
function frostBullWheel(c, x, y, r, spin) {
  circ(c, x, y, r + 3); c.fillStyle = 'rgba(20,20,40,.35)'; c.fill();
  circ(c, x, y, r); fs(c, '#5c6984', 3); circ(c, x, y, r - 6); fs(c, '#3a4560', 1.5); circ(c, x, y, r - 10); fs(c, '#8392ae', 2);
  for (let i = 0; i < 6; i++) { const a = spin + i * TAU / 6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * (r - 10), y + Math.sin(a) * (r - 10)); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2.5; c.strokeStyle = '#b7c3d8'; c.stroke(); }
  for (let i = 0; i < 12; i++) { const a = spin + i * TAU / 12; c.fillStyle = 'rgba(34,28,53,.6)'; circ(c, x + Math.cos(a) * (r - 3), y + Math.sin(a) * (r - 3), 1.6); c.fill(); }
  circ(c, x, y, 12); fs(c, '#e0b04e', 2.5); circ(c, x, y, 4); fs(c, '#8a6a3a', 1.5);
}
function frostLattice(c, x1, x2, y1, y2, col = '#7c8aa8') {
  rr(c, x1, y1, 8, y2 - y1, 2); fs(c, col, 2); rr(c, x2 - 8, y1, 8, y2 - y1, 2); fs(c, col, 2);
  c.strokeStyle = INK; c.lineWidth = 4;
  for (let y = y1 + 10; y < y2 - 10; y += 40) { c.beginPath(); c.moveTo(x1 + 4, y); c.lineTo(x2 - 4, y + 36); c.moveTo(x2 - 4, y); c.lineTo(x1 + 4, y + 36); c.stroke(); }
  c.strokeStyle = col; c.lineWidth = 2;
  for (let y = y1 + 10; y < y2 - 10; y += 40) { c.beginPath(); c.moveTo(x1 + 4, y); c.lineTo(x2 - 4, y + 36); c.moveTo(x2 - 4, y); c.lineTo(x1 + 4, y + 36); c.stroke(); }
}
function frostCableBaseStatic(c) {
  for (const [x, h] of [[80, 160], [330, 120], [1460, 180], [190, 96], [1400, 110], [30, 120]]) frostPine(c, x, 460, h);
  // cable heading up into the storm
  for (const [ax, ay, bx, by] of [[1160, 166, 1500, -40], [1160, 254, 1500, 60]]) { c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke(); c.strokeStyle = '#8392ae'; c.lineWidth = 3; c.stroke(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1; c.setLineDash([3, 5]); c.stroke(); c.setLineDash([]); }
  // oil drums (step up to the roof)
  for (const [x, y] of [[524, 460], [558, 460], [540, 414]]) {
    rr(c, x - 2, y - 44, 36, 44, 8); fs(c, '#4a7bd8', 2.5); c.fillStyle = '#2f5f9a'; c.fillRect(x, y - 34, 32, 4); c.fillRect(x, y - 12, 32, 4);
    c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x + 4, y - 40, 4, 36); c.fillStyle = 'rgba(160,90,40,.35)'; c.fillRect(x + 20, y - 30, 3, 16);
    frostText(c, 'OIL', x + 16, y - 22, 8, '#fff3d6');
  }
  frostSnowCap(c, 538, 576, 370, 6, 3);
  // terminal shed: log walls, deep doorway, snowy roof
  rr(c, 620, 240, 480, 220, 4); fs(c, '#a8683e', 3); frostLogWall(c, 622, 1098, 242, 458, '#a8683e'); rr(c, 620, 240, 480, 220, 4); fs(c, null);
  frostLogEnds(c, 620, 244, 458);
  rr(c, 812, 282, 276, 182, 8); fs(c, '#6a3a22', 2.5);
  rr(c, 820, 290, 260, 170, 6); fs(c, '#2a2026', 3);
  c.save(); rr(c, 820, 290, 260, 170, 6); c.clip();
  frostPlankWall(c, 820, 1080, 290, 460, '#3a2a2a', 26); c.fillStyle = 'rgba(10,5,15,.4)'; c.fillRect(820, 290, 260, 170);
  frostGlow(c, 1000, 330, 160, '255,200,120', 0.25);
  c.fillStyle = '#e8c860'; for (let x = 824; x < 1080; x += 28) c.fillRect(x, 448, 14, 6);
  c.restore();
  c.fillStyle = vgrad(c, 246, 300, ['rgba(40,20,30,.45)', 'rgba(40,20,30,0)']); c.fillRect(620, 246, 480, 54);
  rr(c, 606, 226, 508, 20, 6); fs(c, '#5a3a3a', 3); frostSnowCap(c, 606, 1114, 226, 12, 3); frostIcicles(c, 606, 1114, 246, 8, 22);
  frostPlaque(c, 720, 274, 'CABLE CAR', '#ffd25a', 14);
  // startup card on the wall
  c.save(); c.translate(672, 350); c.rotate(-0.04);
  c.fillStyle = 'rgba(30,10,10,.3)'; rr(c, -37, -30, 80, 68, 4); c.fill();
  rr(c, -40, -34, 80, 68, 4); fs(c, '#fff8ea', 2.5); c.fillStyle = '#e8524a'; c.fillRect(-40, -34, 80, 12); frostText(c, 'START-UP', 0, -28, 8, '#fff3d6');
  c.fillStyle = 'rgba(34,28,53,.5)'; for (let i = 0; i < 4; i++) c.fillRect(-32, -14 + i * 11, 60 - (i % 2) * 16, 3);
  circ(c, 0, -34, 3); fs(c, '#4a7bd8', 1.5);
  c.restore();
  // control panel housing (lights are animated)
  rr(c, 800, 352, 90, 108, 8); fs(c, '#5c6984', 3); frostRivets(c, 808, 884, 358, 12);
  // bull-wheel tower: riveted housing on lattice legs
  rr(c, 1100, 130, 120, 330, 6); fs(c, '#7c8aa8', 3);
  c.save(); rr(c, 1100, 130, 120, 330, 6); c.clip();
  for (let y = 130; y < 460; y += 66) { c.fillStyle = shade('#7c8aa8', (hash(y) - 0.5) * 0.12); c.fillRect(1100, y, 120, 66); c.strokeStyle = 'rgba(30,30,60,.4)'; c.lineWidth = 2; c.strokeRect(1100, y, 120, 66); frostRivets(c, 1108, 1212, y + 6, 13); }
  c.fillStyle = 'rgba(160,90,40,.3)'; for (let i = 0; i < 5; i++) c.fillRect(1110 + i * 22, 200 + hash(i) * 150, 3, 30 + hash(i + 2) * 40);
  c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(1104, 134, 6, 322);
  c.restore();
  rr(c, 1124, 300, 72, 120, 4); fs(c, '#4a5672', 2); frostLattice(c, 1128, 1192, 304, 416, '#9aa8c4');
  c.fillStyle = '#ffd25a'; for (let x = 1100; x < 1220; x += 20) { c.beginPath(); c.moveTo(x, 440); c.lineTo(x + 10, 440); c.lineTo(x + 20, 460); c.lineTo(x + 10, 460); c.closePath(); c.fill(); }
  frostSnowCap(c, 1100, 1220, 130, 10, 6); frostIcicles(c, 1102, 1218, 136, 9, 16);
  // timetable board, a bench, a crate pile
  rr(c, 400, 330, 90, 70, 4); fs(c, '#2f3a36', 2.5); frostText(c, 'NEXT CAR', 445, 344, 10, '#fff3d6');
  c.fillStyle = 'rgba(255,255,255,.7)'; c.font = '700 9px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('Whenever Ziggy', 445, 362); c.fillText('stops shaking', 445, 374);
  for (const px of [408, 482]) { rr(c, px - 3, 400, 6, 60, 2); fs(c, '#7a4527', 1.5); } frostSnowCap(c, 402, 488, 330, 5, 7);
  rr(c, 222, 428, 70, 8, 3); fs(c, '#8a5a35', 2); for (const lx of [228, 280]) { rr(c, lx, 436, 6, 24, 2); fs(c, '#6a3a22', 1.5); } frostSnowCap(c, 222, 292, 427, 6, 2);
  for (const [x, y, s_] of [[1270, 460, 46], [1316, 460, 40], [1290, 414, 36]]) { rr(c, x, y - s_, s_, s_, 3); fs(c, '#c68b52', 2); c.strokeStyle = 'rgba(80,40,20,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 4, y - s_ + 4); c.lineTo(x + s_ - 4, y - 4); c.moveTo(x + s_ - 4, y - s_ + 4); c.lineTo(x + 4, y - 4); c.stroke(); frostSnowCap(c, x + 2, x + s_ - 2, y - s_, 5, x); }
  sign(c, 300, 460, '← Yeti’s Pass', '#cfe0ff'); frostSnowCap(c, 244, 356, 376, 5, 6);
}
function frostCableBaseLive(c) {
  const on = F('frost_cable_on'), spin = on ? T * 1.5 : 0;
  rr(c, 810, 362, 70, 40, 5); fs(c, on ? '#7dffb0' : (F('frost_panel_open') ? '#ffd25a' : '#2a3550'), 2);
  if (on || F('frost_panel_open')) { c.strokeStyle = 'rgba(20,40,30,.6)'; c.lineWidth = 1.5; c.beginPath(); for (let x = 0; x < 60; x += 4) c.lineTo(815 + x, 382 + Math.sin(x * 0.3 + T * 6) * (on ? 8 : 3)); c.stroke(); }
  for (let i = 0; i < 4; i++) { rr(c, 812 + i * 17, 414, 10, 30, 3); fs(c, '#b7c3d8', 2); circ(c, 817 + i * 17, on ? 412 : 440, 6); fs(c, ['#e8524a', '#ffd25a', '#4fb06a', '#4a7bd8'][i], 2); }
  circ(c, 845, 450, 5); fs(c, F('frost_panel_open') ? '#ffd25a' : '#1d2440', 2);
  frostBullWheel(c, 1160, 210, 46, spin);
  if (!on || F('frost_ride_done')) { frostGondola(c, 1010, 460, T, { label: 'NO. 7' }); frostGondola(c, 1010, 460, T, { front: true, label: 'NO. 7' }); }
  frostGauge(c, 1000, 200, 20, on ? 0.7 + Math.sin(T * 3) * 0.05 : 0.05);
  frostLantern(c, 640, 300, true, 3);
  if (on) for (let i = 0; i < 3; i++) frostSteamPuff(c, 1214, 140, frostMod(T * 0.7 + i / 3, 1), 0.5);
  // blinking beacon on the tower
  const bl = Math.sin(T * 4) > 0; circ(c, 1210, 120, 5); fs(c, bl ? '#ff6a5a' : '#7a3a4a', 1.5); if (bl) frostGlow(c, 1210, 120, 30, '255,100,80', 0.4);
}
function frostRideStatic(c, x0) {
  // the chasm far below: layered spires sinking into mist
  for (let layer = 0; layer < 3; layer++) {
    const col = frostClear() ? ['#7c97c4', '#5e7cad', '#465f8e'][layer] : ['#6e7aa0', '#55618a', '#414b72'][layer];
    for (let i = -1; i < 14; i++) {
      const x = i * 290 + layer * 110 + hash(i + layer * 20) * 80, top = 760 + layer * 70 + hash(i * 3 + layer) * 120, w = 90 + hash(i + layer) * 80;
      if (x + w < x0 - 20 || x - w > x0 + 920) continue;
      c.fillStyle = col; c.beginPath(); c.moveTo(x - w, 1100); c.lineTo(x - w * 0.3, top + 40); c.lineTo(x, top); c.lineTo(x + w * 0.35, top + 50); c.lineTo(x + w, 1100); c.closePath(); c.fill();
      c.fillStyle = shade(col, 0.12); c.beginPath(); c.moveTo(x - w * 0.3, top + 40); c.lineTo(x, top); c.lineTo(x - 6, 1100); c.lineTo(x - w * 0.8, 1100); c.closePath(); c.fill();
      c.fillStyle = '#eef3ff'; c.beginPath(); c.moveTo(x - w * 0.22, top + 34); c.lineTo(x, top); c.lineTo(x + w * 0.26, top + 38); c.lineTo(x + 4, top + 24); c.closePath(); c.fill();
      frostPineShape(c, x - w * 0.5, top + 160, 40, { pine: shade(col, -0.2), dk: shade(col, -0.3), lit: shade(col, -0.1), snow: '#eef3ff', sh: shade(col, 0.4) }, { trunk: false, tiers: 3 });
    }
    c.fillStyle = vgrad(c, 760 + layer * 70, 1100, ['rgba(220,228,245,0)', frostClear() ? 'rgba(220,235,250,.55)' : 'rgba(200,206,230,.55)']); c.fillRect(x0, 760 + layer * 70, 900, 340);
  }
  // base terminal
  if (x0 < 450) {
    rr(c, 0, 830, 430, 270, 4); fs(c, '#a8683e', 3); frostLogWall(c, 2, 428, 832, 1100, '#a8683e'); rr(c, 0, 830, 430, 270, 4); fs(c, null, 3);
    frostSnowCap(c, 0, 430, 830, 12, 2); frostIcicles(c, 4, 426, 838, 3, 22);
    frostPlaque(c, 150, 880, 'BASE STATION', '#ffd25a', 12);
  }
  // the pylon
  const pu = 0.5, px = frostRideX(pu), py = frostRideY(pu) - 205;
  if (px > x0 - 120 && px < x0 + 1020) {
    c.fillStyle = '#5c6984'; c.beginPath(); c.moveTo(px - 70, 1100); c.lineTo(px - 14, py + 20); c.lineTo(px + 14, py + 20); c.lineTo(px + 70, 1100); c.closePath(); c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    c.save(); c.clip(); c.fillStyle = 'rgba(30,30,60,.5)'; c.fillRect(px - 70, py, 140, 1100 - py); c.restore();
    for (const k of [-1, 1]) { c.beginPath(); c.moveTo(px + k * 70, 1100); c.lineTo(px + k * 14, py + 20); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); c.lineWidth = 5; c.strokeStyle = '#8392ae'; c.stroke(); }
    for (let y = py + 60; y < 1100; y += 70) { const k = (y - py) / (1100 - py), k2 = (y + 70 - py) / (1100 - py); c.beginPath(); c.moveTo(px - 14 - 56 * k, y); c.lineTo(px + 14 + 56 * k2, y + 70); c.moveTo(px + 14 + 56 * k, y); c.lineTo(px - 14 - 56 * k2, y + 70); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2.5; c.strokeStyle = '#9aa8c4'; c.stroke(); c.beginPath(); c.moveTo(px - 14 - 56 * k, y); c.lineTo(px + 14 + 56 * k, y); c.lineWidth = 3; c.strokeStyle = '#7c8aa8'; c.stroke(); }
    rr(c, px - 60, py + 6, 120, 16, 5); fs(c, '#7c8aa8', 2.5); frostRivets(c, px - 52, px + 52, py + 14, 13); frostSnowCap(c, px - 58, px + 58, py + 6, 7, px);
    for (const k of [-1, 1]) { circ(c, px + k * 44, py + 2, 9); fs(c, '#b7c3d8', 2); }
    frostIcicles(c, px - 56, px + 56, py + 22, 2, 18);
  }
  // the cable
  c.lineWidth = 6; c.strokeStyle = INK; c.beginPath(); for (let k = -0.05; k <= 1.06; k += 0.02) { const x = frostRideX(k), y = frostRideY(k) - 207; if (k < -0.04) c.moveTo(x, y); else c.lineTo(x, y); } c.stroke();
  c.lineWidth = 3; c.strokeStyle = '#8392ae'; c.stroke(); c.lineWidth = 1; c.strokeStyle = 'rgba(255,255,255,.5)'; c.setLineDash([3, 5]); c.stroke(); c.setLineDash([]);
  // summit cliff and station
  if (x0 + 900 > 3100) {
    const cl = () => { c.beginPath(); c.moveTo(3150, 1100); c.lineTo(3180, 420); c.lineTo(3600, 420); c.lineTo(3600, 1100); c.closePath(); };
    cl(); fs(c, '#6d7a96', 3); frostRockMass(c, cl, 3150, 420, 3600, 1100, 23, { size: 50 }); cl(); fs(c, null, 3);
    frostIcicles(c, 3184, 3300, 432, 5, 30);
    rr(c, 3200, 196, 60, 224, 4); fs(c, '#7c8aa8', 2.5); frostRivets(c, 3208, 3252, 206, 11); frostRivets(c, 3208, 3252, 408, 11); frostSnowCap(c, 3200, 3260, 196, 8, 5);
    c.save(); c.translate(3360, 420); c.scale(0.8, 0.8); frostStationFront(c, 0, 0); c.restore();
  }
}
function frostRideLive(c) {
  const R = frostRide, u = R.u, spin = R.state === 'go' ? T * 1.5 : 0;
  if (cam.x < 450) frostBullWheel(c, 300, 800, 40, spin);
  if (cam.x + W > 3100) {
    frostBullWheel(c, 3230, 212, 34, spin);
    c.save(); c.translate(3360, 420); c.scale(0.8, 0.8); frostStationVanes(c, 0, 0); frostStationLights(c, 0, 0); c.restore();
  }
  // mist drifting through the chasm
  for (let i = 0; i < 5; i++) { const x = frostMod(i * 800 + T * 30, 4200) - 300, y = 860 + (i % 3) * 60; if (x < cam.x - 400 || x > cam.x + W + 400) continue; c.fillStyle = frostClear() ? 'rgba(255,255,255,.3)' : 'rgba(225,230,245,.35)'; ell(c, x, y, 300, 26); c.fill(); ell(c, x + 140, y + 16, 200, 18); c.fill(); }
  if (R.state !== 'arrived') frostGondola(c, frostRideX(u), frostRideY(u), T, { swing: R.sway, frozen: F('frost_grip_frozen') });
  else frostGondola(c, 3240, 420, T, {});
}
SCENES.frost_cablebase = {
  id: 'frost_cablebase', island: 'frost', name: 'Cable Car Station', w: 1500, h: 540, ground: 'snow',
  grounds: [[0, 1500, 460]],
  get music() { return frostMusic(); },
  exits: { left: { to: 'frost_pass', spawn: { x: 1930, y: 460 } } },
  plats: [{ x: 520, y: 370, w: 72, s: 'wood', draw: () => { } }, { x: 620, y: 240, w: 480, s: 'wood', draw: () => { } }, { x: 1120, y: 110, w: 90, s: 'metal' }],
  bg: (c, sc) => frostSky(c, sc, { aurora: true }),
  fx: (c) => frostSnow(c),
  back(c) { frostCache(c, 'cbase', 0, 0, 1500, 540, frostCableBaseStatic); frostCableBaseLive(c); },
  mid(c) { frostCache(c, 'cbaseg', 0, 440, 1500, 100, (cc) => frostSnowGround(cc, 0, 1500, 460, 13, { prints: [[60, 760, 484]] })); },
  actors: [
    { name: 'Ziggy', x: 740, y: 460, look: FROST_LOOK.ziggy, voice: 1.25, use(id) {
      if (id === 'frost_letter_ziggy') { take(id); setF('frost_letter_ziggy_done'); say([['Ziggy', 'A letter? For me? From… the Summit Choir! They want me to audition! Eek!', { mood: 'wow' }], ['Ziggy', 'Here, take some coins. And never tell anyone I sing to the gondola.'], () => addCoins(5, 760, 330)]); return true; }
      if (id === 'frost_key') { say([['Ziggy', 'My key! You found it! Put it in the control panel, it’s right there. I’m… I’m too nervous.']]); return true; }
      return false;
    }, talk() { frostZiggyTalk(); } },
    { name: 'Professor Thistlecog', x: 460, y: 460, look: FROST_LOOK.prof, voice: 0.9, cond: () => F('frost_yeti_warm') && !F('frost_ride_done'), talk() {
      say([['Professor Thistlecog', F('frost_cable_on') ? 'The gondola’s ready! After you. No, after me. No, after you! Oh, just get in.' : 'Rumbleton gave me a piggyback up the pass! Splendid fellow. A bit damp.'],
        ['Professor Thistlecog', F('frost_cable_on') ? 'I’ll ride up with you. It’s my machine, after all. I should be there when we fix it.' : 'Ziggy needs his key, the poor boy. I’d help, but caves and I have an understanding. I don’t go in them.']]);
    } },
    { name: 'Startup Card', x: 672, y: 400, w: 90, h: 80, read: { title: 'Cable Car Startup Card', style: 'sign', text: 'To start the cable car, pull the levers in the right order. Remember the rhyme!\n*Warm the belly,*\n*free the feet,*\n*grab the rope,*\n*then off we go, sweet!*\n(If you get it wrong, the alarm will reset the levers. Ziggy, please stop crying when the alarm goes off.)' } },
    { name: 'Control Panel', x: 845, y: 460, w: 100, h: 120, use(id) {
      if (id !== 'frost_key') return false;
      take('frost_key'); setF('frost_panel_open');
      say([[null, 'You slide the brass key into the panel and turn it. CLUNK. The little screen flickers to life.'], ['Ziggy', 'You did it! Now the levers. In the right order! The startup card is on the wall.', { mood: 'happy' }]]);
      return true;
    }, talk() {
      if (F('frost_cable_on')) { say([[null, 'All four levers are up and the panel is humming a happy hum.']]); return; }
      if (!F('frost_panel_open')) { say([[null, 'A big control panel with four levers. There’s a keyhole marked GONDOLA. Without the key, it won’t budge.']]); return; }
      openPuzzle(frostPanelPuzzle());
    } },
    { name: 'Gondola No. 7', x: 1010, y: 460, w: 130, h: 170, hint: 'Board the gondola', talk() {
      if (!F('frost_cable_on')) { say([['Ziggy', 'She’s not running! Not without the key and the startup sequence.']]); return; }
      if (F('frost_ride_done')) { say([[null, 'You ride Gondola No. 7 back up to the summit.'], () => { sfx('whoosh'); goScene('frost_ride', { x: 3330, y: 420 }); }]); return; }
      sfx('door'); goScene('frost_ride', { x: 400, y: 1000 });
    } },
  ],
  pickups: [
    { key: 'frost_c_cb1', coin: 5, x: 700, y: 206 }, { key: 'frost_c_cb2', coin: 5, x: 960, y: 206 },
    { key: 'secret_frost_pylon', coin: 25, secret: true, x: 1165, y: 74 },
  ],
  zones: [{ x1: 520, x2: 640, once: 'ziggy', enter() { if (!F('frost_met_ziggy')) interact(SCENES.frost_cablebase.actors[0]); } }],
};
function frostZiggyTalk() {
  const Z = 'Ziggy';
  if (F('frost_cable_on')) { say([[Z, F('frost_clear') ? 'Sunshine! People actually want to ride now! I’m going to need a second gondola. And a second Ziggy.' : 'She’s running! Hop in Gondola No. 7. Hold on to your hat. And your lunch.', { mood: 'happy' }]]); return; }
  if (!F('frost_met_ziggy')) {
    say([[Z, 'AAH! Oh. Oh, it’s a person. Sorry. I thought you were the snow imp. It came by and went BOO.'],
      [Z, 'I’m Ziggy. I run the cable car. Well. I did. When Flurry jumped out at me I dropped my gondola key.', { mood: 'sad' }],
      [Z, 'It skidded down into the ice cave in the pass. Clink clink clink, SPLOOSH. I’m not going in there. There are icicles. They look at you.'],
      { choices: [
        ['I’ll get your key.', [[Z, 'You will? You’re the bravest person I’ve ever met. And I once met a penguin who could whistle.', { mood: 'happy' }]]],
        ['How do I start the cable car?', [[Z, 'Key in the panel, then four levers in the right order. There’s a startup card on the wall with a little rhyme. I wrote it! I’m a poet. A nervous poet.']]],
      ] },
      () => setF('frost_met_ziggy')]);
    return;
  }
  if (has('frost_key')) { say([[Z, 'You found it! Use the key on the control panel!', { mood: 'wow' }]]); return; }
  if (F('frost_panel_open')) { say([[Z, 'Warm the belly, free the feet, grab the rope… I wrote it so I’d remember. I never remember.']]); return; }
  say([[Z, rnd(['The ice cave is in the pass, behind where Rumbleton used to sit. Ice blocks everywhere. Slippy slidey.', 'Push the ice blocks and they slide till they bonk into something. Bonk! That’s the technical term.', 'If you mess up in the cave, ring the bell. It refreezes everything. That’s what the sign says, anyway.'])]]);
}

// ============================================================
// THE CABLE CAR RIDE (set piece)
// ============================================================
const frostRide = { state: 'idle', u: 0, t: 0, flT: 0, fx: 0, fy: 0, sway: 0, throwT: 1 };
const frostRideX = (u) => lerp(380, 3260, u);
const frostRideY = (u) => lerp(1000, 420, u) + Math.sin(u * Math.PI) * 70;
function frostRidePin() {
  const gx = frostRideX(frostRide.u), gy = frostRideY(frostRide.u);
  P.x = gx + 32; P.y = gy; P.vx = 0; P.vy = 0; P.onGround = true; P.plat = null; P.target = null; P.climb = null; P.coyote = 0.1;
  lastEntry = { x: 3330, y: 420 };
}
SCENES.frost_ride = {
  id: 'frost_ride', island: 'frost', name: 'Gondola No. 7', w: 3600, h: 1100, ground: 'metal',
  grounds: [[0, 430, 1000], [3200, 3600, 420]],
  get music() { return frostMusic(); },
  walls: [{ x1: 3180, x2: 3200, top: -500, cond: () => frostRide.state === 'arrived' }],
  bg: (c, sc) => frostSky(c, sc, { aurora: true, dusk: !frostClear() }),
  fx: (c) => frostSnow(c, { n: 110, wind: 240 }),
  onEnter() {
    frostRide.t = 0; frostRide.sway = 0; frostRide.profHere = false;
    if (F('frost_ride_done') || P.x > 3000) { frostRide.state = 'arrived'; frostRide.u = 1; return; }
    frostRide.state = 'board'; frostRide.u = 0; frostRidePin();
  },
  update(dt) {
    const R = frostRide; R.t += dt;
    if (R.state === 'arrived') return;
    if (R.state === 'board') { frostRidePin(); if (R.t > 0.6) { R.state = 'talk'; say([['Professor Thistlecog', 'All aboard Gondola No. 7! Next stop: the summit, the weather station, and my poor sneezy Nimbus!', { mood: 'happy' }], ['Professor Thistlecog', 'Do keep your arms inside the cabin. And your legs. And your opinions, ideally.']], () => { R.state = 'go'; }); } return; }
    if (R.state === 'talk') { frostRidePin(); return; }
    if (R.state === 'go') {
      R.u = Math.min(1, R.u + dt / 20); R.sway = Math.sin(R.t * 1.4) * 0.03;
      if (R.u >= 0.42 && !F('frost_grip_fixed')) {
        if (F('frost_grip_frozen')) { R.state = 'stuck'; }
        else { R.state = 'flurry'; R.flT = 0; R.fx = P.x + 500; R.fy = P.y - 300; }
      }
      if (R.u >= 1) {
        R.state = 'arrived'; R.profHere = true; setF('frost_ride_done'); setF('frost_grip_frozen', false);
        P.x = 3300; P.y = 420; P.vx = 0; P.vy = 0; P.onGround = false;
        say([['Professor Thistlecog', 'The summit! Ha HA! Home sweet weather station!', { mood: 'happy' }], ['Professor Thistlecog', 'I’ll pop inside and get the kettle on. Well. The boiler. Meet me in the Boiler Hall!']]);
        return;
      }
      frostRidePin(); return;
    }
    if (R.state === 'flurry') {
      frostRidePin(); R.flT += dt;
      const tx = frostRideX(R.u) + 90, ty = frostRideY(R.u) - 250;
      R.fx += (tx - R.fx) * Math.min(1, dt * 3); R.fy += (ty - R.fy) * Math.min(1, dt * 3);
      if (R.flT > 1.2 && R.flT < 50) {
        R.flT = 100;
        say([['Flurry', 'Hee hee! Going UP, are we? Going to spoil my FOREVER SNOW DAY?', { mood: 'smug' }],
          ['Professor Thistlecog', 'Flurry! You give Nimbus back its crystal this instant!'],
          ['Flurry', 'Nope! Snow forever! Snowball fights forever! Nobody’s even PLAYING, but they WILL!'],
          ['Flurry', 'Let’s see you go anywhere with a FROZEN GRIP! Fwoooosh!'],
          () => { setF('frost_grip_frozen'); sfx('crack'); shake(10, 0.6); flash('#dff6ff', 0.8); for (let i = 0; i < 20; i++) burst(frostRideX(R.u), frostRideY(R.u) - 205, ['#fff', '#bfe6ff'], 3); },
          [null, 'CRACK! A thick shell of ice locks the gondola’s grip onto the cable. The cabin jolts to a stop, swinging over the chasm.'],
          ['Flurry', 'Ha! Toodle-oo! See you NEVER!'],
          () => { R.state = 'stuck'; R.flT = 0; },
          ['Professor Thistlecog', 'We’re stuck! Do something! I’m a scientist, not a chipper!', { mood: 'wow' }],
          ['me', 'The grip is right above us. If only I had something sharp for ice…'],
        ]);
      }
      return;
    }
    if (R.state === 'stuck') {
      frostRidePin(); R.sway = Math.sin(R.t * 2.2) * 0.06;
      R.flT += dt; R.fx += ((frostRideX(R.u) + 260 + Math.sin(R.t) * 80) - R.fx) * Math.min(1, dt * 2); R.fy += ((frostRideY(R.u) - 380 - Math.sin(R.t * 1.3) * 40) - R.fy) * Math.min(1, dt * 2);
      R.throwT -= dt;
      if (R.throwT <= 0 && R.fx > cam.x - 100 && R.fx < cam.x + W + 100) {
        R.throwT = 2.2;
        const tx = frostRideX(R.u) + 60 + Math.random() * 30, ty = frostRideY(R.u) - 100;
        projectiles.push({ x: R.fx, y: R.fy, vx: (tx - R.fx) / 0.9, vy: (ty - R.fy - 0.5 * 600 * 0.81) / 0.9, g: 600, life: 0.9, update(dt, p) { p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; if (p.life <= 0) { p.dead = true; burst(p.x, p.y, ['#fff', '#cfe0ff'], 10); sfx('snow'); shake(2, 0.1); } }, draw(c, p) { circ(c, p.x, p.y, 10); fs(c, '#fff', 2); } });
      }
    }
  },
  back(c) {
    for (let x0 = 0; x0 < 3600; x0 += 900) if (x0 + 900 > cam.x && x0 < cam.x + W) frostCache(c, 'ride' + x0, x0, 0, 900, 1100, (cc) => frostRideStatic(cc, x0));
    frostRideLive(c);
  },
  front(c) {
    const R = frostRide;
    if (R.state !== 'arrived') frostGondola(c, frostRideX(R.u), frostRideY(R.u), T, { swing: R.sway, frozen: F('frost_grip_frozen'), front: true });
    else frostGondola(c, 3240, 420, T, { front: true });
    if ((R.state === 'flurry' || R.state === 'stuck') && !F('frost_grip_fixed')) { c.save(); c.translate(R.fx, R.fy); frostFlurry(c, T, { mood: 'smug', crystal: true, face: R.fx > P.x ? -1 : 1 }); c.restore(); }
    // snow on the summit railing
    rr(c, 3180, 380, 14, 40, 3); fs(c, '#7c8aa8', 2);
  },
  actors: [
    { name: 'Professor Thistlecog', x: 400, y: 940, look: FROST_LOOK.prof, voice: 0.9, noCopy: false,
      cond: () => frostRide.state !== 'arrived' || frostRide.profHere,
      update(dt, a) { if (frostRide.state !== 'arrived') { a.x = frostRideX(frostRide.u) - 36; a.y = frostRideY(frostRide.u); } else { a.x = 3540; a.y = 420; } },
      talk() { say([['Professor Thistlecog', frostRide.state === 'stuck' ? 'The grip! Chip the ice off the grip! Use something sharp!' : frostRide.state === 'arrived' ? 'The Boiler Hall is just inside. Come along!' : rnd(['Look at that view! Well. Look at that snow.', 'Did you know this cable is exactly 1,407 metres long? I measured it with a very long ruler.'])]]); } },
    { name: 'Frozen Grip', x: 0, y: 0, w: 100, h: 130, hint: 'Look at: Frozen Grip', cond: () => frostRide.state === 'stuck',
      update(dt, a) { a.x = frostRideX(frostRide.u); a.y = frostRideY(frostRide.u) - 110; },
      use(id) {
        if (id !== 'frost_pick') return false;
        say([[null, 'You reach up through the roof hatch with Rumbleton’s ice pick. Chip… chip… CHIP!'], { wait: 0.4 },
          () => { sfx('crack'); shake(5, 0.3); burst(frostRideX(frostRide.u), frostRideY(frostRide.u) - 205, ['#fff', '#bfe6ff', '#dff6ff'], 24); setF('frost_grip_frozen', false); setF('frost_grip_fixed'); },
          [null, 'The ice shell cracks and tumbles into the chasm. The grip catches the cable with a satisfying CLUNK.'],
          ['Professor Thistlecog', 'Bravo! Onwards and upwards! Mostly upwards!', { mood: 'happy' }],
          () => { frostRide.state = 'go'; }]);
        return true;
      }, talk() { say([[null, 'The gondola’s grip is locked in a thick shell of ice. Something sharp might chip it free.']]); } },
    { name: 'Weather Station', door: 'frost_station1', spawn: { x: 170, y: 460 }, x: 3455, y: 420, w: 90, h: 120, cond: () => frostRide.state === 'arrived' },
    { name: 'Gondola No. 7', x: 3240, y: 420, w: 130, h: 160, hint: 'Ride the gondola down', cond: () => frostRide.state === 'arrived', talk() { say([[null, 'You ride Gondola No. 7 back down to the cable car station.'], () => { sfx('whoosh'); goScene('frost_cablebase', { x: 900, y: 460 }); }]); } },
  ],
};
function frostStationFront(c, x, gy) {
  // big brass-and-stone weather station facade (its 4 fish-vanes are drawn by frostStationVanes)
  rr(c, x - 10, gy - 230, 260, 230, 6); fs(c, '#8a7a9a', 3);
  frostStones(c, x - 9, gy - 229, 258, 228, '#8f80a0', 26);
  rr(c, x - 10, gy - 230, 260, 230, 6); fs(c, null, 3);
  c.beginPath(); c.arc(x + 120, gy - 230, 120, Math.PI, 0); c.closePath(); fs(c, '#c9a24a', 3);
  c.save(); c.beginPath(); c.arc(x + 120, gy - 230, 120, Math.PI, 0); c.closePath(); c.clip();
  for (let a = 0.2; a < Math.PI; a += 0.35) { c.strokeStyle = 'rgba(90,60,20,.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 120, gy - 230); c.lineTo(x + 120 + Math.cos(Math.PI + a) * 120, gy - 230 + Math.sin(Math.PI + a) * 120); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(x + 80, gy - 300, 50, 18, -0.5, 0, TAU); c.fill();
  c.fillStyle = 'rgba(60,40,10,.25)'; c.beginPath(); c.arc(x + 160, gy - 200, 110, -1.2, 0.3); c.lineTo(x + 240, gy - 230); c.closePath(); c.fill();
  c.restore();
  rr(c, x - 14, gy - 238, 268, 14, 4); fs(c, '#a8833a', 2.5); frostRivets(c, x - 6, x + 246, gy - 231, 16);
  frostSnowCap(c, x + 20, x + 220, gy - 330, 14, 4);
  rr(c, x + 70, gy - 130, 96, 130, 10); fs(c, '#5c6984', 2.5);
  door(c, x + 80, gy, 76, 120, '#4a7bd8'); rr(c, x + 108, gy - 70, 20, 6, 2); fs(c, '#c9a24a', 1.5);
  for (const wx of [x + 10, x + 180]) { circ(c, wx + 25, gy - 150, 24); fs(c, '#c9a24a', 3); circ(c, wx + 25, gy - 150, 17); fs(c, frostClear() ? '#bfe6ff' : '#ffd77a', 2); c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, wx + 19, gy - 156, 6, 3, -0.6); c.fill(); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; c.fillStyle = INK; circ(c, wx + 25 + Math.cos(a) * 21, gy - 150 + Math.sin(a) * 21, 1.5); c.fill(); } }
  frostPlaque(c, x + 120, gy - 196, 'NIMBUS WEATHER STATION', '#fff3d6', 12);
  frostIcicles(c, x - 10, x + 250, gy - 228, 3, 24);
}
function frostStationVanes(c, x, gy) { for (const [vx, vy] of [[x + 10, gy - 230], [x + 80, gy - 318], [x + 160, gy - 318], [x + 230, gy - 230]]) frostFishVane(c, vx, vy, T, 0.8); }
function frostStationLights(c, x, gy) { if (!frostClear()) for (const wx of [x + 35, x + 205]) frostGlow(c, wx, gy - 150, 50, '255,210,120', 0.3 * frostFlick(wx)); frostLantern(c, x + 118, gy - 146, true, 8); }

// ============================================================
// STATION — BOILER HALL
// ============================================================
function frostMetalWall(c, x1, x2, y1, y2) {
  c.fillStyle = vgrad(c, y1, y2, ['#4a5a7a', '#3a4762']); c.fillRect(x1, y1, x2 - x1, y2 - y1);
  for (let x = x1, i = 0; x < x2; x += 120, i++) for (let y = y1, j = 0; y < y2; y += 120, j++) {
    const v = (hash(i * 7.1 + j * 3.3) - 0.5) * 0.1;
    c.fillStyle = shade('#46557a', v); c.fillRect(x + 2, y + 2, 116, 116);
    c.fillStyle = 'rgba(255,255,255,.07)'; c.fillRect(x + 4, y + 4, 112, 4);
    c.fillStyle = 'rgba(10,14,30,.18)'; c.fillRect(x + 4, y + 108, 112, 8);
    if (hash(i * 3 + j * 11) > 0.7) { c.fillStyle = 'rgba(170,90,50,.22)'; c.fillRect(x + 20 + hash(i + j) * 70, y + 14, 4, 50 + hash(j) * 40); c.fillRect(x + 22 + hash(i + j) * 70, y + 60, 2, 40); }
    frostRivets(c, x + 10, x + 110, y + 10, 25); frostRivets(c, x + 10, x + 110, y + 110, 25);
  }
  c.strokeStyle = 'rgba(15,18,32,.5)'; c.lineWidth = 2; for (let x = x1; x < x2; x += 120) { c.beginPath(); c.moveTo(x, y1); c.lineTo(x, y2); c.stroke(); }
  for (let y = y1; y < y2; y += 120) { c.beginPath(); c.moveTo(x1, y); c.lineTo(x2, y); c.stroke(); }
}
function frostPortholeFrame(c, x, y, r) {
  circ(c, x, y, r + 10); c.fillStyle = 'rgba(15,15,30,.3)'; c.fill();
  circ(c, x, y, r + 8); fs(c, '#c9a24a', 3);
  for (let i = 0; i < 8; i++) { const a = i * TAU / 8; c.fillStyle = INK; circ(c, x + Math.cos(a) * (r + 4), y + Math.sin(a) * (r + 4), 2); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; circ(c, x + Math.cos(a) * (r + 4) - 0.6, y + Math.sin(a) * (r + 4) - 0.6, 0.8); c.fill(); }
}
function frostPorthole(c, x, y, r) {
  c.save(); circ(c, x, y, r); c.clip();
  c.fillStyle = vgrad(c, y - r, y + r, frostClear() ? ['#3d8fe0', '#bfe6ff'] : ['#6f7d9c', '#cfd6e6']); c.fillRect(x - r, y - r, r * 2, r * 2);
  c.fillStyle = frostClear() ? '#eef6ff' : '#dfe5ef'; c.beginPath(); c.moveTo(x - r, y + r); c.lineTo(x - r * 0.4, y + r * 0.2); c.lineTo(x, y + r * 0.5); c.lineTo(x + r * 0.5, y + r * 0.1); c.lineTo(x + r, y + r * 0.6); c.lineTo(x + r, y + r); c.fill();
  if (!frostClear()) { c.fillStyle = '#fff'; for (let i = 0; i < 10; i++) { circ(c, x - r + frostMod(hash(i) * 2 * r + T * 90, 2 * r), y - r + frostMod(hash(i + 2) * 2 * r + T * 60, 2 * r), 2); c.fill(); } }
  else { c.fillStyle = '#fff7cf'; circ(c, x + r * 0.3, y - r * 0.3, r * 0.25); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.moveTo(x - r, y - r * 0.2); c.lineTo(x - r * 0.2, y - r); c.lineTo(x + r * 0.1, y - r); c.lineTo(x - r, y + r * 0.1); c.fill();
  c.restore(); circ(c, x, y, r); fs(c, null, 2.5);
}
function frostCagedLamp(c, x, y, k = 0) {
  frostGlow(c, x, y, 80, '255,210,120', 0.38 * frostFlick(x + k));
  rr(c, x - 12, y - 16, 24, 6, 2); fs(c, '#5c6984', 1.5);
  rr(c, x - 9, y - 10, 18, 22, 7); fs(c, '#ffe08a', 1.8);
  c.strokeStyle = '#3a3350'; c.lineWidth = 1.5; c.beginPath(); for (const dx of [-5, 0, 5]) { c.moveTo(x + dx, y - 10); c.lineTo(x + dx, y + 12); } c.moveTo(x - 9, y + 1); c.lineTo(x + 9, y + 1); c.stroke();
}
function frostStripes(c, x, y, w, h) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = '#ffd25a'; c.fillRect(x, y, w, h); c.fillStyle = '#2a2440'; for (let xx = x - h; xx < x + w; xx += 20) { c.beginPath(); c.moveTo(xx, y + h); c.lineTo(xx + 10, y + h); c.lineTo(xx + 10 + h, y); c.lineTo(xx + h, y); c.closePath(); c.fill(); } c.restore(); c.lineWidth = 2; c.strokeStyle = INK; c.strokeRect(x, y, w, h); }
function frostBoilerHallStatic(c) {
  frostMetalWall(c, 0, 1500, 0, 460);
  c.fillStyle = vgrad(c, 0, 90, ['rgba(10,12,25,.5)', 'rgba(10,12,25,0)']); c.fillRect(0, 0, 1500, 90);
  // brass dado rail and lower panelling
  rr(c, 0, 360, 1500, 100, 0); c.fillStyle = '#34405a'; c.fill();
  for (let x = 0; x < 1500; x += 60) { rr(c, x + 4, 370, 52, 82, 4); fs(c, '#3e4a66', 1.5); }
  rr(c, -4, 352, 1508, 12, 3); fs(c, '#c9a24a', 2.5); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(0, 354, 1500, 3);
  frostPipeH(c, 0, 1500, 40, 22); frostPipeH(c, 140, 700, 120, 14, '#b7c3d8');
  frostPipeV(c, 920, 40, 460, 18); frostPipeV(c, 1300, 40, 300, 16, '#b7c3d8');
  frostPipeH(c, 1000, 1300, 300, 14, '#b7c3d8');
  for (const [vx, vy] of [[300, 120], [920, 220]]) { circ(c, vx, vy, 12); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#e8524a'; c.stroke(); for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(vx, vy); c.lineTo(vx + Math.cos(k * Math.PI / 2 + 0.4) * 11, vy + Math.sin(k * Math.PI / 2 + 0.4) * 11); c.lineWidth = 2.5; c.stroke(); } }
  frostPortholeFrame(c, 200, 160, 50); frostPortholeFrame(c, 1420, 150, 40);
  // the professor's desk with papers, an inkwell, a desk lamp and a blueprint
  c.save(); c.translate(250, 250); c.rotate(-0.04); rr(c, -60, -44, 120, 88, 3); fs(c, '#4a7bd8', 2); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.2; c.strokeRect(-52, -36, 104, 72); c.beginPath(); c.arc(0, 4, 22, Math.PI, 0); c.rect(-22, 4, 44, 20); c.moveTo(-40, -20); c.lineTo(-10, -20); c.stroke(); frostText(c, 'NIMBUS mk1', 22, -26, 8, '#fff'); c.restore();
  rr(c, 330, 380, 160, 14, 4); fs(c, '#a0623d', 2.5); rr(c, 340, 394, 12, 66, 2); fs(c, '#7a4527', 2); rr(c, 468, 394, 12, 66, 2); fs(c, '#7a4527', 2);
  rr(c, 352, 404, 40, 50, 3); fs(c, '#8a5232', 1.8); circ(c, 372, 428, 2.5); fs(c, '#c9a24a', 1);
  rr(c, 350, 344, 40, 36, 4); fs(c, '#fff8ea', 2); c.fillStyle = 'rgba(34,28,53,.4)'; for (let i = 0; i < 4; i++) c.fillRect(356, 352 + i * 6, 26 - (i % 2) * 8, 2);
  rr(c, 400, 360, 20, 20, 5); fs(c, '#e8524a', 2);
  rr(c, 430, 368, 12, 12, 3); fs(c, '#1d2440', 1.5); c.beginPath(); c.moveTo(436, 368); c.lineTo(446, 348); c.lineWidth = 1.5; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.moveTo(446, 348); c.quadraticCurveTo(456, 340, 450, 356); fs(c, '#fff8ea', 1);
  c.beginPath(); c.moveTo(466, 380); c.lineTo(470, 350); c.lineTo(486, 340); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); c.lineWidth = 1.5; c.strokeStyle = '#c9a24a'; c.stroke();
  c.beginPath(); c.moveTo(478, 334); c.lineTo(496, 334); c.lineTo(490, 346); c.lineTo(482, 346); c.closePath(); fs(c, '#3f8a62', 1.5);
  // portrait of the professor (pink scarf!)
  rr(c, 360, 180, 110, 130, 6); fs(c, '#c9a24a', 3); rr(c, 370, 190, 90, 110, 4); fs(c, '#cfe8ff', 2);
  c.save(); rr(c, 370, 190, 90, 110, 4); c.clip(); c.fillStyle = vgrad(c, 190, 300, ['#bfe0ff', '#eaf6ff']); c.fillRect(370, 190, 90, 110); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(370, 300); c.lineTo(400, 250); c.lineTo(420, 270); c.lineTo(440, 240); c.lineTo(460, 300); c.fill(); c.restore();
  c.save(); c.translate(415, 300); c.scale(0.9, 0.9); drawAvatar(c, fullLook(FROST_LOOK.prof), { t: 0, facing: 1, noShadow: true }); c.restore();
  frostPlaque(c, 415, 326, 'Our Founder', '#fff3d6', 10);
  // tool board, coal bin and shovel
  rr(c, 620, 200, 120, 90, 4); fs(c, '#6a5a4a', 2.5); c.fillStyle = 'rgba(30,20,20,.3)'; for (let y = 210; y < 286; y += 10) for (let x = 628; x < 736; x += 10) { circ(c, x, y, 1); c.fill(); }
  c.save(); c.translate(650, 245); c.rotate(0.4); rr(c, -4, -30, 8, 60, 2); fs(c, '#a0623d', 1.5); rr(c, -10, -36, 20, 10, 2); fs(c, '#8a8f9e', 1.5); c.restore();
  c.save(); c.translate(690, 245); c.rotate(-0.3); rr(c, -3, -32, 6, 64, 2); fs(c, '#b7c3d8', 1.5); c.beginPath(); c.arc(0, -32, 9, Math.PI * 0.2, Math.PI * 1.8); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2.5; c.strokeStyle = '#b7c3d8'; c.stroke(); c.restore();
  c.beginPath(); c.arc(720, 245, 12, 0, TAU); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#ffd25a'; c.stroke();
  rr(c, 640, 410, 90, 50, 5); fs(c, '#5c5a6e', 2.5); c.fillStyle = '#2a2430'; for (let i = 0; i < 9; i++) { circ(c, 650 + i * 9, 410 - hash(i) * 8, 7); c.fill(); }
  c.save(); c.translate(735, 440); c.rotate(-0.5); rr(c, -3, -60, 6, 54, 2); fs(c, '#a0623d', 1.5); c.beginPath(); c.moveTo(-10, -6); c.lineTo(10, -6); c.lineTo(8, 14); c.lineTo(-8, 14); c.closePath(); fs(c, '#8a8f9e', 1.5); c.restore();
  // steam junction panel
  rr(c, 1010, 380, 110, 80, 8); fs(c, '#5c6984', 3); frostRivets(c, 1016, 1114, 386, 14); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { rr(c, 1020 + i * 32, 392 + j * 30, 26, 26, 4); fs(c, '#c98a3a', 1.5); }
  frostText(c, 'JUNCTION', 1065, 372, 11, '#fff3d6');
  frostStripes(c, 1310, 452, 140, 8);
  // exit door + sign
  rr(c, 38, 344, 84, 120, 8); fs(c, '#5c6984', 2.5); frostRivets(c, 44, 116, 352, 12);
  door(c, 48, 460, 64, 110, '#4a7bd8'); sign(c, 160, 460, '← Summit', '#cfe0ff');
}
function frostBoilerHallLive(c) {
  const boil = F('frost_boiler_on'), hot = F('frost_door_thawed');
  for (let i = 0; i < 6; i++) gearShape(c, 640 + (i % 3) * 40, 80 + Math.floor(i / 3) * 40, 14, 8, T * (i % 2 ? 1 : -1) * (boil ? 1 : 0.1), '#8a7a5a');
  frostPorthole(c, 200, 160, 50); frostPorthole(c, 1420, 150, 40);
  frostPipeH(c, 880, 1010, 420, 16, boil ? '#e8a23a' : '#8a8f9e'); frostPipeH(c, 1120, 1310, 420, 16, hot ? '#e8a23a' : '#8a8f9e');
  if (boil) { for (let i = 0; i < 2; i++) frostSteamPuff(c, 960 + i * 20, 410, frostMod(T * 0.8 + i / 2, 1), 0.5); for (const [sx, sy] of [[460, 36], [1300, 120]]) { const k = frostMod(T * 1.3 + sx, 1); frostSteamPuff(c, sx, sy, k, 0.5); } frostGlow(c, 945, 420, 40, '255,170,80', 0.25); }
  if (hot) frostGlow(c, 1215, 420, 60, '255,170,80', 0.25);
  for (const [lx, k] of [[560, 0], [860, 1], [1180, 2]]) { c.strokeStyle = '#3a3350'; c.lineWidth = 2; c.beginPath(); c.moveTo(lx, 52); c.lineTo(lx, 76); c.stroke(); frostCagedLamp(c, lx, 92, k); }
  frostGlow(c, 486, 352, 50, '255,220,140', 0.35);
  for (const [gx, gy, r] of [[1240, 230, 16], [1280, 230, 12]]) frostGauge(c, gx, gy, r, boil ? 0.6 + Math.sin(T * 3 + gx) * 0.08 : 0.05);
}
function frostShaftStatic(c) {
  frostMetalWall(c, 0, 1200, 0, 1720);
  frostPipeV(c, 40, 0, 1720, 20); frostPipeV(c, 1170, 0, 1720, 20, '#b7c3d8'); frostPipeV(c, 660, 0, 1720, 12, '#6a7088');
  frostPipeV(c, 500, 0, 300, 10, '#c98a3a'); frostPipeH(c, 60, 640, 1440, 12, '#b7c3d8');
  c.fillStyle = 'rgba(255,210,90,.12)'; for (let y = 0; y < 1720; y += 40) { c.beginPath(); c.moveTo(0, y); c.lineTo(20, y + 20); c.lineTo(0, y + 40); c.fill(); }
  for (const [x, y, r] of [[600, 1580, 44], [300, 1150, 36], [700, 640, 40]]) frostPortholeFrame(c, x, y, r);
  // catwalk struts under the fixed platforms
  for (const [x, y, w] of [[250, 1590, 150], [700, 1350, 300], [820, 1100, 280], [600, 990, 120], [120, 760, 180], [100, 520, 320], [500, 400, 140], [720, 290, 160], [940, 190, 260], [300, 300, 110]]) {
    for (const bx of [x + 14, x + w - 14]) { c.beginPath(); c.moveTo(bx, y + 14); c.lineTo(bx + (bx < x + w / 2 ? -18 : 18), y + 56); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#7c8aa8'; c.stroke(); }
    c.fillStyle = 'rgba(10,12,30,.25)'; c.fillRect(x + 4, y + 14, w - 8, 10);
  }
  rr(c, 940, 60, 260, 130, 6); fs(c, '#2a3352', 3); frostRivets(c, 950, 1190, 70, 20);
  c.fillStyle = vgrad(c, 70, 190, ['rgba(255,214,120,.15)', 'rgba(255,214,120,0)']); c.fillRect(944, 64, 252, 122);
  frostPlaque(c, 1070, 100, 'CONTROL ROOM', '#ffd25a', 13);
  sign(c, 220, 1720, 'Up ↑', '#cfe0ff');
  for (const [x, y] of [[860, 1100], [760, 290]]) { rr(c, x - 26, y - 64, 52, 22, 4); fs(c, '#ffd25a', 2); frostText(c, 'STEAM!', x, y - 53, 10); }
  frostStripes(c, 0, 1712, 1200, 8);
  // depth markers painted on the wall
  for (let y = 1500, n = 1; y > 100; y -= 300, n++) { rr(c, 70, y - 14, 40, 28, 4); fs(c, '#2a3352', 2); frostText(c, 'L' + n, 90, y, 12, '#ffd25a'); }
}
function frostShaftLive(c) {
  for (let i = 0; i < 7; i++) { const y = 300 + i * 200; if (y < cam.y - 120 || y > cam.y + H + 120) continue; gearShape(c, 1100 - (i % 2) * 60, y, 40, 10, T * (i % 2 ? 0.8 : -0.8), '#8a7a5a'); }
  for (const [x, y, r] of [[600, 1580, 44], [300, 1150, 36], [700, 640, 40]]) if (y > cam.y - 80 && y < cam.y + H + 80) frostPorthole(c, x, y, r);
  for (let y = 120; y < 1700; y += 260) { if (y < cam.y - 120 || y > cam.y + H + 120) continue; const lx = 60 + frostMod(y * 7, 1080); frostCagedLamp(c, lx, y, y); }
  for (let y = 250; y < 1700; y += 330) { if (y < cam.y - 60 || y > cam.y + H + 60) continue; frostGauge(c, 1130, y, 18, 0.4 + Math.sin(T * 2 + y) * 0.2); }
  c.setLineDash([10, 6]); c.lineDashOffset = -T * 40; c.strokeStyle = INK; c.lineWidth = 9; c.beginPath(); c.moveTo(1080, 120); c.lineTo(1080, 1700); c.stroke(); c.strokeStyle = '#c9a24a'; c.lineWidth = 6; c.stroke(); c.setLineDash([]);
  frostGlow(c, 1070, 125, 120, '255,214,120', 0.2 * frostFlick(3));
}
function frostBoilerDraw(c, t, a) {
  const on = F('frost_boiler_on');
  rr(c, -100, -250, 200, 250, 30); fs(c, '#c98a3a', 3);
  c.fillStyle = 'rgba(255,255,255,.25)'; rr(c, -84, -234, 30, 200, 14); c.fill();
  for (const y of [-200, -120, -50]) { rr(c, -104, y, 208, 14, 6); fs(c, '#8a5a2a', 2.5); frostRivets(c, -90, 90, y + 7, 20); }
  rr(c, -50, -100, 100, 60, 10); fs(c, '#3a2a2a', 3);
  const fl = on ? 1 : 0.35; for (let i = 0; i < 4; i++) { c.fillStyle = ['#ff8a3a', '#ffd25a', '#ff5a3a', '#ffd25a'][i]; ell(c, -30 + i * 20, -60 - Math.abs(Math.sin(T * 8 + i)) * 6 * fl, 8, 14 * fl + 4); c.fill(); }
  frostGauge(c, 60, -170, 26, on ? 0.75 + Math.sin(T * 4) * 0.05 : 0.05);
  // the valve stem
  rr(c, -70, -186, 40, 20, 4); fs(c, '#8a8f9e', 2.5);
  if (on) { circ(c, -50, -176, 22); c.lineWidth = 7; c.strokeStyle = INK; c.stroke(); c.lineWidth = 4; c.strokeStyle = '#e0b04e'; c.stroke(); for (let i = 0; i < 4; i++) { const an = T * 0.5 + i * Math.PI / 2; c.beginPath(); c.moveTo(-50, -176); c.lineTo(-50 + Math.cos(an) * 20, -176 + Math.sin(an) * 20); c.lineWidth = 4; c.strokeStyle = '#e0b04e'; c.stroke(); } }
  else { circ(c, -50, -176, 6); fs(c, '#5c6984', 2); frostText(c, '?', -50, -206, 18, '#fff3d6'); }
  frostText(c, on ? 'PRESSURE: GOOD' : 'NO VALVE!', 0, -16, 12, on ? '#7dffb0' : '#ff9a8a');
  if (on) for (let i = 0; i < 3; i++) frostSteamPuff(c, 70 + i * 6, -250, frostMod(T * 0.7 + i / 3, 1), 0.8);
}
function frostFrozenDoorDraw(c, t) {
  const thawed = F('frost_door_thawed'), melt = clamp((T - (frostDoorMeltT || -99)) / 2, 0, 1);
  rr(c, -60, -170, 120, 170, 10); fs(c, '#5c6984', 3);
  door(c, -42, 0, 84, 150, '#4a7bd8');

  if (!thawed || melt < 1) {
    c.globalAlpha = thawed ? 1 - melt : 1;
    c.beginPath(); c.moveTo(-74, 0); c.lineTo(-80, -120); c.lineTo(-50, -184); c.lineTo(10, -196); c.lineTo(70, -176); c.lineTo(84, -100); c.lineTo(76, 0); c.closePath();
    c.fillStyle = 'rgba(200,240,255,.82)'; c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    c.fillStyle = 'rgba(255,255,255,.9)'; c.fillRect(-50, -160, 5, 80); c.fillRect(30, -150, 4, 50);
    frostIcicles(c, -70, 80, -10, 2, 0);
    c.globalAlpha = 1;
  }
  rr(c, -50, -232, 100, 24, 6); fs(c, '#ffd25a', 2.5); frostText(c, 'GEAR SHAFT', 0, -219, 12);
  if (thawed && melt < 1) for (let i = 0; i < 3; i++) frostSteamPuff(c, -40 + i * 40, -100, frostMod(T + i / 3, 1), 1.2);
}
let frostDoorMeltT = -99;
SCENES.frost_station1 = {
  id: 'frost_station1', island: 'frost', name: 'Boiler Hall', w: 1500, h: 540, ground: 'metal', music: 'frostinside',
  grounds: [[0, 1500, 460]],
  plats: [{ x: 1000, y: 360, w: 120, s: 'metal' }, { x: 1160, y: 260, w: 110, s: 'metal' }, { x: 960, y: 160, w: 140, s: 'metal' }],
  bg(c) { c.fillStyle = '#20263a'; c.fillRect(0, 0, W, H); },
  back(c) { frostCache(c, 'hall', 0, 0, 1500, 460, frostBoilerHallStatic); frostBoilerHallLive(c); },
  actors: [
    { name: 'Summit Door', door: 'frost_ride', spawn: { x: 3420, y: 420 }, x: 80, y: 460, w: 70, h: 120, hint: 'Exit: Summit' },
    { name: 'Professor Thistlecog', x: 280, y: 460, look: FROST_LOOK.prof, voice: 0.9, cond: () => !F('frost_door_thawed'), talk() { frostProfStationTalk(); } },
    { name: 'Dinkle', x: 560, y: 460, w: 70, h: 80, voice: 1.7, draw: (c, t) => frostDinkle(c, t, { awake: F('frost_boiler_on') }), talk() {
      if (!F('frost_boiler_on')) { say([[null, 'A little kettle-shaped robot, frozen stiff. A label on its lid says DINKLE. A tiny icicle hangs from its spout.'], ['me', 'Poor thing. Maybe it needs some heat.']]); return; }
      say([['Dinkle', 'TOOT TOOT! Dinkle is WARM! Dinkle is ONLINE! Hello, rescuer!', { mood: 'happy' }],
        { choices: [
          ['What do you do here?', [['Dinkle', 'Dinkle makes the tea! And polishes the gauges! And tells Professor when his shoelace is untied! Which is always!']]],
          ['How do I thaw that door?', [['Dinkle', 'Steam must flow from the boiler to the door! The junction pipes are all twisty. Click them to turn them!'], ['Dinkle', 'No open pipe ends! Leaks make the pressure sad! Dinkle hates sad pressure!']]],
          ['Seen Flurry?', [['Dinkle', 'Flurry froze Dinkle! Then Flurry said sorry! Then froze Dinkle again! Flurry is confusing!']]],
        ] }]);
    } },
    { name: 'Boiler', x: 780, y: 460, w: 200, h: 250, draw: frostBoilerDraw, use(id) {
      if (id !== 'frost_wheel') return false;
      take('frost_wheel'); setF('frost_boiler_on');
      say([[null, 'You fit the valve wheel onto the boiler and give it a good hard spin. Clank… clank… FWOOOSH!'], () => { sfx('steam'); shake(5, 0.5); burst(780, 220, ['#fff', '#ffe1a0'], 20); }, [null, 'The boiler roars to life. Pipes clank and hiss all over the hall. Somewhere, a kettle whistles.'],
        ['Dinkle', 'TOOT TOOT! Dinkle is ALIVE!', { mood: 'happy' }]]);
      return true;
    }, talk() { say([[null, F('frost_boiler_on') ? 'The boiler is roaring away. Its pressure gauge points right at GOOD.' : 'A big brass boiler with a warm pilot light. Its valve wheel is missing! Something has nibbled the stem.'], ...(F('frost_boiler_on') ? [] : [['me', 'Flurry must have thrown the wheel somewhere. Somewhere high, knowing Flurry.']])]); } },
    { name: 'Steam Junction', x: 1065, y: 460, w: 120, h: 100, talk() {
      if (F('frost_door_thawed')) { say([[null, 'Steam is flowing happily from the boiler to the door. Not a single leak.']]); return; }
      if (!F('frost_boiler_on')) { say([[null, 'A junction box full of rotating pipe pieces. But there’s no steam pressure at all. The boiler is cold.']]); return; }
      openPuzzle(frostPipePuzzle());
    } },
    { name: 'Frozen Door', x: 1380, y: 460, w: 140, h: 190, draw: frostFrozenDoorDraw, hint: 'Go in: Gear Shaft', talk() {
      if (!F('frost_door_thawed')) { say([[null, 'The door to the gear shaft is frozen solid inside a thick block of ice.'], ['me', 'If I could get hot steam to it…']]); sfx('locked'); return; }
      sfx('door'); goScene('frost_shaft', { x: 140, y: 1720 });
    } },
  ],
  pickups: [
    { key: 'frost_wheel', item: 'frost_wheel', x: 1030, y: 124 },
    { key: 'frost_page', item: 'frost_page', x: 370, y: 330 },
    { key: 'frost_c_s1', coin: 5, x: 1060, y: 326 }, { key: 'frost_c_s2', coin: 5, x: 1215, y: 226 },
  ],
};
function frostProfStationTalk() {
  const P_ = 'Professor Thistlecog';
  { const ac = frostAccuseChoices(); if (ac.length) { say([[P_, 'Hmm? You look like you’ve got something to say.'], { choices: [...ac, ['Never mind.', []]] }]); return; } }
  if (!F('frost_boiler_on')) { say([[P_, 'Brr! The boiler’s cold. Flurry stole the valve wheel! The little scamp loves throwing things onto high pipes.'], [P_, 'Find it, fit it on the boiler, and we’ll have steam in no time. Also, there’s a notebook page on my desk. Grab it. It’ll matter later.']]); return; }
  say([[P_, 'Steam! Lovely steam! Now reroute it through the junction to the frozen door. Every pipe has to connect. No open ends, or the pressure leaks away.'], [P_, 'I’d do it myself, but I designed that junction and I still don’t understand it.']]);
}

// ============================================================
// THE GEAR SHAFT — second vertical climb
// ============================================================
function frostVent(x, y, period, ph, h = 150) {
  return hazard({ x, y, t: 0, on: false, update(dt) { const k = frostMod(T / period + ph, 1); this.on = k > 0.62; this.warn = k > 0.48 && k <= 0.62; if (this.on) { for (const yy of [y - 30, y - 70, y - 110]) if (hitCircle(x, yy, 26)) { hurt(x, 0.9); break; } } },
    draw(c) { rr(c, x - 18, y - 10, 36, 12, 4); fs(c, '#5c6984', 2.5); if (this.warn) { c.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 3; i++) { circ(c, x - 8 + i * 8, y - 14 - Math.random() * 6, 3); c.fill(); } }
      if (this.on) { for (let i = 0; i < 7; i++) { const k = frostMod(T * 2.4 + i / 7, 1); c.fillStyle = `rgba(255,255,255,${0.85 * (1 - k)})`; circ(c, x + Math.sin(i * 3 + T * 8) * 8, y - 10 - k * h, 12 + k * 14); c.fill(); } } } });
}
SCENES.frost_shaft = {
  id: 'frost_shaft', island: 'frost', name: 'The Gear Shaft', w: 1200, h: 1800, ground: 'metal', music: 'frostinside',
  grounds: [[0, 1200, 1720]],
  ladders: [{ x: 960, top: 1100, bot: 1350, style: 'metal' }, { x: 200, top: 520, bot: 760, style: 'metal' }],
  plats: [
    { x: 250, y: 1590, w: 150, s: 'brass' }, { x: 470, y: 1470, w: 120, s: 'brass', move: { ax: 70, spd: 1.2 } }, { x: 700, y: 1350, w: 300, s: 'metal' },
    { x: 820, y: 1100, w: 280, s: 'metal' }, { x: 600, y: 990, w: 120, s: 'brass' }, { x: 380, y: 880, w: 120, s: 'brass', move: { ay: 30, spd: 1.5 } },
    { x: 120, y: 760, w: 180, s: 'metal' }, { x: 100, y: 520, w: 320, s: 'metal' }, { x: 500, y: 400, w: 140, s: 'brass' }, { x: 720, y: 290, w: 160, s: 'metal' },
    { x: 940, y: 190, w: 260, s: 'metal' }, { x: 300, y: 300, w: 110, s: 'metal' },
  ],
  hazards: () => [frostVent(900, 1100, 2.6, 0), frostVent(800, 290, 2.2, 0.5), pendulum(470, 300, 150, 0.9, 1.8)],
  bg(c) {
    c.fillStyle = '#1a2034'; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 9; i++) { const x = frostMod(i * 170 - cam.x * 0.3, 1300) - 100, y = frostMod(i * 260 - cam.y * 0.3, 1100) - 200; gearShape(c, x, y, 60 + hash(i) * 40, 12, T * (i % 2 ? 0.3 : -0.3), '#2a3250'); }
  },
  back(c) { frostCache(c, 'shaft', 0, 0, 1200, 1720, frostShaftStatic); frostShaftLive(c); },
  actors: [
    { name: 'Boiler Hall', door: 'frost_station1', spawn: { x: 1340, y: 460 }, x: 100, y: 1720, w: 80, h: 120, hint: 'Exit: Boiler Hall' },
    { name: 'Control Room', door: 'frost_control', spawn: { x: 170, y: 460 }, x: 1120, y: 190, w: 80, h: 120, hint: 'Go in: Control Room' },
  ],
  pickups: [
    { key: 'frost_c_sh1', coin: 5, x: 325, y: 1556 }, { key: 'frost_c_sh2', coin: 5, x: 1040, y: 1066 },
    { key: 'secret_frost_shaft', coin: 25, secret: true, x: 350, y: 264 },
  ],
};

// ============================================================
// CONTROL ROOM — Nimbus itself
// ============================================================
function frostViewTile(st) {
  return frostTile('ctrlview-' + st, 900, 200, (cc) => {
    const P_ = FROST_PAL[st];
    cc.fillStyle = vgrad(cc, 0, 200, P_.sky.slice(1)); cc.fillRect(0, 0, 900, 200);
    for (const [px, py, hw, i, layer] of [[120, 60, 200, 1, 'far'], [420, 40, 240, 2, 'far'], [760, 70, 220, 3, 'far'], [260, 110, 200, 4, 'mid'], [620, 100, 230, 5, 'mid']]) frostPeakArt(cc, px, py, hw, 200, P_[layer], i * 13, { snowline: 0.45 });
    cc.fillStyle = vgrad(cc, 120, 200, [hexA(P_.mid.haze, 0), hexA(P_.mid.haze, 0.9)]); cc.fillRect(0, 120, 900, 80);
    for (let i = 0; i < 30; i++) frostPineShape(cc, hash(i * 3.1) * 900, 196 + hash(i) * 6, 30 + hash(i * 2) * 26, { pine: P_.hill.pine, dk: P_.hill.dk, lit: P_.hill.lit, snow: P_.hill.psnow, sh: P_.hill.psh }, { trunk: false, tiers: 3 });
  });
}
function frostControlStatic(c) {
  frostMetalWall(c, 0, 1300, 0, 460);
  rr(c, 0, 360, 1300, 100, 0); c.fillStyle = '#34405a'; c.fill();
  for (let x = 0; x < 1300; x += 60) { rr(c, x + 4, 370, 52, 82, 4); fs(c, '#3e4a66', 1.5); }
  rr(c, -4, 352, 1308, 12, 3); fs(c, '#c9a24a', 2.5);
  // window frame (the view is animated)
  rr(c, 186, 16, 928, 228, 26); fs(c, '#a8833a', 3); frostRivets(c, 200, 1100, 24, 30); frostRivets(c, 200, 1100, 236, 30);
  rr(c, 170, 236, 960, 16, 4); fs(c, '#c9a24a', 2.5);
  // potted fern, teapot and a little brass telescope on the sill
  rr(c, 222, 214, 30, 24, 4); fs(c, '#c8694a', 2); for (let i = 0; i < 7; i++) { c.save(); c.translate(237, 214); c.rotate(-1.2 + i * 0.4); ell(c, 0, -16, 4, 16); fs(c, '#4fb06a', 1.5); c.restore(); }
  ell(c, 1060, 228, 18, 12); fs(c, '#7a5ac8', 2); c.beginPath(); c.moveTo(1076, 224); c.lineTo(1090, 214); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); circ(c, 1060, 214, 4); fs(c, '#c9a24a', 1.5);
  c.save(); c.translate(1000, 226); c.rotate(-0.3); rr(c, -22, -6, 44, 12, 4); fs(c, '#c9a24a', 2); c.restore();
  // map of the islands, a barograph and an indicator bank
  rr(c, 30, 60, 140, 110, 4); fs(c, '#c9a24a', 2.5); rr(c, 38, 68, 124, 94, 2); fs(c, '#bfe0f4', 1.5);
  c.setLineDash([3, 4]); c.strokeStyle = 'rgba(90,60,40,.6)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(60, 140); c.lineTo(90, 100); c.lineTo(126, 120); c.lineTo(140, 86); c.stroke(); c.setLineDash([]);
  for (const [ix, iy, col] of [[60, 140, '#7dc46a'], [90, 100, '#e9c98a'], [126, 120, '#9fd2f8'], [140, 86, '#d9a6e8'], [70, 96, '#ffd25a']]) { ell(c, ix, iy, 12, 7); fs(c, col, 1.5); }
  frostText(c, 'SKY ROUTES', 100, 76, 9);
  rr(c, 30, 200, 140, 110, 6); fs(c, '#5c6984', 2.5); rr(c, 42, 214, 116, 60, 4); fs(c, '#fff8ea', 1.5); frostText(c, 'BAROGRAPH', 100, 292, 9, '#fff3d6');
  rr(c, 1140, 60, 30, 260, 4); fs(c, '#2a3352', 2);
  // console body
  rr(c, 940, 330, 150, 130, 10); fs(c, '#5c6984', 3); frostRivets(c, 950, 1080, 452, 13);
  c.beginPath(); c.moveTo(930, 334); c.lineTo(1100, 334); c.lineTo(1090, 318); c.lineTo(940, 318); c.closePath(); fs(c, '#7c8aa8', 2);
  // roof hatch ladder
  for (const k of [-14, 14]) { c.lineWidth = 6; c.strokeStyle = INK; c.beginPath(); c.moveTo(1200 + k, 0); c.lineTo(1200 + k, 460); c.stroke(); c.lineWidth = 3; c.strokeStyle = '#b7c3d8'; c.stroke(); }
  for (let y = 20; y < 460; y += 26) { c.lineWidth = 5; c.strokeStyle = INK; c.beginPath(); c.moveTo(1186, y); c.lineTo(1214, y); c.stroke(); c.lineWidth = 3; c.strokeStyle = '#b7c3d8'; c.stroke(); }
  rr(c, 1170, 0, 60, 14, 3); fs(c, '#5c6984', 2);
  frostPlaque(c, 1200, 250, 'ROOF', '#ffd25a', 12);
  // cable bundles to Nimbus
  for (const [col, dy] of [['#e8524a', 0], ['#4a7bd8', 8], ['#ffd25a', 16]]) { c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(940, 420 + dy * 0.3); c.quadraticCurveTo(880, 470 + dy, 820, 430 + dy * 0.5); c.stroke(); c.strokeStyle = col; c.lineWidth = 3; c.stroke(); }
  frostStripes(c, 0, 452, 160, 8); frostStripes(c, 1150, 452, 150, 8);
  sign(c, 120, 460, '↓ Shaft', '#cfe0ff');
}
function frostControlLive(c) {
  const clear = frostClear();
  // the great window view
  c.save(); rr(c, 200, 30, 900, 200, 20); c.clip();
  c.drawImage(frostViewTile(clear ? 'c' : 'b'), 200, 30, 900, 200);
  if (clear) { frostGlow(c, 960, 90, 90, '255,246,200', 0.7); c.fillStyle = '#fff7cf'; circ(c, 960, 90, 30); c.fill(); for (let i = 0; i < 4; i++) c.drawImage(frostCloudSprite('c', i % 3), frostMod(220 + i * 230 + T * 10, 900) + 120, 40 + (i % 2) * 40, 170, 75); }
  else { for (let i = 0; i < 2; i++) c.drawImage(frostCloudSprite('b', i), frostMod(i * 450 + T * 40, 1100) + 50, 10 + i * 20, 340, 150); c.fillStyle = '#fff'; for (let i = 0; i < 60; i++) { circ(c, 200 + frostMod(hash(i) * 900 + T * 200, 900), 30 + frostMod(hash(i + 1) * 200 + T * 80, 200), 1.5 + hash(i + 2) * 2); c.fill(); } }
  c.fillStyle = 'rgba(255,255,255,.14)'; c.beginPath(); c.moveTo(260, 30); c.lineTo(340, 30); c.lineTo(240, 230); c.lineTo(200, 230); c.lineTo(200, 120); c.fill();
  c.restore();
  rr(c, 200, 30, 900, 200, 20); fs(c, null, 6, '#c9a24a'); rr(c, 200, 30, 900, 200, 20); fs(c, null, 2.5);
  for (const x of [425, 650, 875]) { rr(c, x - 5, 30, 10, 200, 2); fs(c, '#c9a24a', 2); }
  // console screen + knobs
  rr(c, 952, 342, 126, 54, 6); fs(c, clear ? '#1d4a3a' : '#1d2a44', 2);
  c.strokeStyle = clear ? 'rgba(125,255,176,.5)' : 'rgba(255,154,138,.4)'; c.lineWidth = 1.5; c.beginPath(); for (let x = 0; x < 116; x += 4) c.lineTo(957 + x, 384 + Math.sin(x * 0.15 + T * 3) * (clear ? 3 : 8)); c.stroke();
  for (let i = 0; i < 3; i++) { circ(c, 975 + i * 40, 424, 13); fs(c, ['#e8524a', '#ffd25a', '#ff6fae'][i], 2.5); c.beginPath(); c.moveTo(975 + i * 40, 424); c.lineTo(975 + i * 40 + Math.cos(T + i) * 9, 424 + Math.sin(T + i) * 9); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); }
  c.fillStyle = clear ? '#7dffb0' : '#ff9a8a'; c.font = '800 12px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(clear ? 'PERFECT DAY' : (F('frost_crystal_in') ? 'TUNE ME' : 'NO CRYSTAL'), 1015, 360);
  // barograph pen, indicator bank, lamps
  c.save(); rr(c, 42, 214, 116, 60, 4); c.clip(); c.strokeStyle = '#4a7bd8'; c.lineWidth = 1.5; c.beginPath(); for (let x = 0; x < 116; x += 3) c.lineTo(42 + x, 244 + Math.sin((x + T * 20) * 0.08) * (clear ? 4 : 14)); c.stroke(); c.restore();
  for (let i = 0; i < 10; i++) { const on = Math.sin(T * (2 + i * 0.7) + i) > (clear ? -0.5 : 0.2); circ(c, 1155, 76 + i * 24, 5); c.fillStyle = on ? ['#7dffb0', '#ffd25a', '#ff7a6a'][i % 3] : '#1d2440'; c.fill(); }
  for (const [lx, k] of [[330, 0], [760, 1]]) { c.strokeStyle = '#3a3350'; c.lineWidth = 2; c.beginPath(); c.moveTo(lx, 0); c.lineTo(lx, 12); c.stroke(); frostCagedLamp(c, lx, 22, k); }
  if (clear) frostGlow(c, 650, 130, 420, '255,246,210', 0.12);
}
function frostRoofStatic(c) {
  // parapet wall + rail
  c.fillStyle = '#4e5a78'; c.fillRect(0, 380, 1500, 80);
  for (let x = 0; x < 1500; x += 100) { rr(c, x + 2, 384, 96, 72, 3); fs(c, shade('#5c6984', (hash(x) - 0.5) * 0.1), 1.5); frostRivets(c, x + 10, x + 90, 392, 20); }
  for (let x = 10; x < 1500; x += 60) { rr(c, x, 400, 8, 60, 2); fs(c, '#8392ae', 2); }
  rr(c, 0, 396, 1500, 8, 3); fs(c, '#8392ae', 2); frostSnowCap(c, 0, 1500, 396, 7, 3); frostIcicles(c, 0, 1500, 404, 5, 16);
  frostPipeH(c, 0, 1500, 372, 12, '#c98a3a');
  // chimneys with the 4 fish-vanes (vanes are animated)
  for (const x of [250, 590, 930, 1300]) {
    rr(c, x - 30, 300, 60, 160, 4); fs(c, '#8a7a9a', 3); frostStones(c, x - 29, 301, 58, 158, '#8f80a0', 18); c.fillStyle = 'rgba(30,20,50,.25)'; c.fillRect(x + 8, 301, 21, 158); rr(c, x - 30, 300, 60, 160, 4); fs(c, null, 3);
    rr(c, x - 36, 292, 72, 14, 4); fs(c, '#6a5a7a', 2.5); frostSnowCap(c, x - 34, x + 34, 292, 8, x); frostIcicles(c, x - 34, x + 34, 306, x, 14);
  }
  // the dome
  c.beginPath(); c.arc(760, 460, 120, Math.PI, 0); c.closePath(); fs(c, '#c9a24a', 3);
  c.save(); c.beginPath(); c.arc(760, 460, 120, Math.PI, 0); c.closePath(); c.clip();
  for (let a = 0.25; a < Math.PI; a += 0.4) { c.strokeStyle = 'rgba(90,60,20,.45)'; c.lineWidth = 3; c.beginPath(); c.moveTo(760, 460); c.lineTo(760 + Math.cos(Math.PI + a) * 120, 460 + Math.sin(Math.PI + a) * 120); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,.35)'; ell(c, 712, 380, 40, 14, -0.5); c.fill();
  c.fillStyle = 'rgba(60,40,10,.25)'; c.beginPath(); c.arc(800, 470, 110, -1.3, 0.2); c.lineTo(880, 460); c.closePath(); c.fill();
  c.restore();
  circ(c, 760, 400, 16); fs(c, '#c9a24a', 2.5); circ(c, 760, 400, 11); fs(c, frostClear() ? '#bfe6ff' : '#ffd77a', 2);
  frostSnowCap(c, 690, 830, 344, 10, 4); frostIcicles(c, 650, 700, 400, 3, 18); frostIcicles(c, 820, 870, 400, 4, 18);
  // vent box (step up to the east chimney)
  rr(c, 1180, 380, 60, 80, 4); fs(c, '#7c8aa8', 2.5); for (let i = 0; i < 3; i++) { rr(c, 1188, 394 + i * 16, 44, 7, 2); fs(c, '#4a5672', 1.2); } frostSnowCap(c, 1180, 1240, 380, 6, 2);
  // the hatch
  rr(c, 70, 430, 80, 30, 4); fs(c, '#5c6984', 2.5); rr(c, 80, 410, 60, 24, 4); fs(c, '#8392ae', 2.5); frostRivets(c, 86, 134, 420, 12);
  // lamp posts
  for (const x of [540, 990]) frostLampPost(c, x, 460);
}
function frostRoofLive(c) {
  for (const x of [250, 590, 930, 1300]) frostFishVane(c, x, 292, T, 1);
  for (const x of [540, 990]) frostLantern(c, x + 30, 362, true, x);
  if (SCENES.frost_roof.grounds[0][3] === 'ice') { c.fillStyle = 'rgba(210,245,255,.85)'; for (let x = 60; x < 1500; x += 200) { ell(c, x + 60, 462, 80, 6); c.fill(); } for (let i = 0; i < 6; i++) { const a = Math.max(0, Math.sin(T * 3 + i * 2)); frostTwinkle(c, 100 + i * 240, 458, 2 + a * 4, a); } }
  // steam curling from the chimney tops (Nimbus is breathing below)
  for (const x of [250, 590, 930, 1300]) { const k = frostMod(T * 0.35 + x * 0.001, 1); c.fillStyle = `rgba(255,255,255,${0.35 * (1 - k)})`; circ(c, x + 18 + k * (frostClear() ? 10 : 50), 284 - k * 60, 6 + k * 12); c.fill(); }
}
SCENES.frost_control = {
  id: 'frost_control', island: 'frost', name: 'Nimbus Control Room', w: 1300, h: 540, ground: 'metal',
  get music() { return F('frost_clear') ? 'frostclear' : 'frostinside'; },
  grounds: [[0, 1300, 460]],
  bg(c) { c.fillStyle = '#1a2034'; c.fillRect(0, 0, W, H); },
  back(c) { frostCache(c, 'ctrl', 0, 0, 1300, 460, frostControlStatic); frostControlLive(c); },
  actors: [
    { name: 'Gear Shaft', door: 'frost_shaft', spawn: { x: 1040, y: 190 }, x: 70, y: 460, w: 70, h: 120, hint: 'Exit: Gear Shaft' },
    { name: 'Nimbus', x: 600, y: 460, w: 380, h: 380, voice: 0.6, bubbleY: 70, draw: (c, t, a) => frostNimbus(c, t, { happy: F('frost_clear'), crystal: F('frost_crystal_in'), sneeze: a.sneeze || 0 }),
      update(dt, a) { if (!F('frost_clear')) { a.st = (a.st || 0) + dt; if (a.st > 6) { a.st = 0; a.sneezeT = 1.2; } if (a.sneezeT > 0) { a.sneezeT -= dt; a.sneeze = a.sneezeT > 0.4 ? 0.6 : 0; if (a.sneezeT <= 0.4 && a.sneezeT + dt > 0.4) { sfx('steam'); for (let i = 0; i < 16; i++) particles.push({ x: 600 + (Math.random() - 0.5) * 260, y: 90, vx: (Math.random() - 0.5) * 300, vy: -100 - Math.random() * 200, g: 300, life: 1.6, t: 0, col: '#ffffff', r: 4, star: true }); } } else a.sneeze = 0; } else a.sneeze = 0; },
      use(id) { return frostNimbusUse(id); }, talk() { frostNimbusTalk(); } },
    { name: 'Tuning Console', x: 1015, y: 460, w: 150, h: 140, talk() {
      if (F('frost_clear')) { say([[null, 'The console glows green: PERFECT DAY. Breeze 4, Warmth 3, Sky pink. Lovely.']]); return; }
      if (!F('frost_crystal_in')) { say([[null, 'The screen blinks: NO CRYSTAL. NO CRYSTAL. NO CRYSTAL.'], ['me', 'Nimbus needs its tuning crystal back before I can tune anything.']]); return; }
      if (typeof atlasGate === 'function' && atlasGate('frost')) return;
      openPuzzle(frostDialPuzzle());
    } },
    { name: 'Roof Hatch', door: 'frost_roof', spawn: { x: 160, y: 460 }, x: 1200, y: 460, w: 70, h: 200, hint: 'Climb to the roof', lock: () => (F('frost_met_nimbus') ? null : 'Maybe talk to the big machine first.') },
    { name: 'Professor Thistlecog', x: 340, y: 460, look: FROST_LOOK.prof, voice: 0.9, cond: () => F('frost_door_thawed'), talk() {
      if (F('frost_clear')) { say([['Professor Thistlecog', 'A perfect day! Look at that sky. I could weep. I AM weeping. It’s fine.', { mood: 'happy' }]]); return; }
      if (F('frost_crystal_in')) { say([['Professor Thistlecog', 'Now tune it! My notebook page has the settings. Breeze, Warmth, Sky. Read it again if you need to.']]); return; }
      if (F('frost_boss')) { say([['Professor Thistlecog', 'You got the crystal! Pop it back into Nimbus’s chest, there’s a good egg.']]); return; }
      say([['Professor Thistlecog', 'I took the service lift! It fits exactly one professor. Snugly.'], ['Professor Thistlecog', 'Flurry is up on the roof with the crystal. The roof has three steam vents for de-icing. Use them when Flurry swoops low!']]);
    } },
    { name: 'Flurry', x: 830, y: 340, w: 70, h: 80, voice: 1.6, cond: () => F('frost_boss'), draw: (c, t) => frostFlurry(c, t, { mood: F('frost_clear') ? 'happy' : 'sad', scarf: F('frost_clear') ? '#62c6c9' : null }), talk() {
      say([['Flurry', F('frost_clear') ? 'I can’t believe I get to make snow on PURPOSE. Every Friday! I’m going to make the fluffiest snow ever made.' : 'Is Nimbus going to be okay? I didn’t mean for it to get sick. I just wanted one more snow day. And then one more. And…']]);
    } },
  ],
};
function frostNimbusTalk() {
  const N = 'Nimbus';
  if (F('frost_clear')) { say([[N, rnd(['FORECAST: DELIGHTFUL. WITH A CHANCE OF PICNICS.', 'THANK YOU, SMALL HUMAN. MY SINUSES HAVE NEVER BEEN CLEARER.', 'ON FRIDAYS I WILL MAKE SNOW. FLURRY WILL HELP. IT IS IN MY CALENDAR.']), { mood: 'happy' }]]); return; }
  if (F('frost_crystal_in')) { say([[N, 'CRYSTAL… ONLINE. BUT MY SETTINGS ARE… SCRAMBLED. PLEASE TUNE ME… AT THE CONSOLE.']]); return; }
  if (F('frost_boss')) { say([[N, 'IS THAT… MY CRYSTAL? PLEASE… INSERT… GENTLY. I AM TICKLISH.']]); return; }
  say([[N, 'HELLO… VISITOR. I AM NIMBUS. I MAKE THE WEATHER. AH… AH… AAAH-CHOOOOO!'], () => { sfx('steam'); shake(6, 0.4); },
    [N, 'EXCUSE ME. MY TUNING CRYSTAL IS MISSING. WITHOUT IT… I CAN ONLY SNEEZE… BLIZZARDS.', { mood: 'sad' }],
    { choices: [
      ['Where is the crystal?', [[N, 'THE SNOW IMP TOOK IT TO THE ROOF. THE ROOF HAS THREE STEAM VALVES FOR DE-ICING. FLURRY… DOES NOT LIKE STEAM.']]],
      ['Are you okay?', [[N, 'MY NOSE IS FULL OF SNOW AND MY HEAD IS FULL OF FOG. ALSO A PIGEON LIVES IN MY LEFT CHIMNEY. HIS NAME IS GERALD.']]],
    ] },
    [N, 'WHEN FLURRY SWOOPS LOW OVER A VALVE… OPEN IT. WHOOSH. THE ROOF HATCH IS BY THE CONSOLE.'],
    () => setF('frost_met_nimbus')]);
}
function frostNimbusUse(id) {
  if (id !== 'frost_crystal') return false;
  take('frost_crystal'); setF('frost_crystal_in');
  say([[null, 'You press the tuning crystal into the socket in Nimbus’s chest. It clicks into place and glows a soft blue.'], () => { sfx('magic'); flash('#bfefff', 0.6); sparkle(600, 378, '#bfefff', 20); },
    ['Nimbus', 'OHHH. THAT IS BETTER. I CAN THINK AGAIN.'], ['Nimbus', 'BUT MY SETTINGS ARE SCRAMBLED. BREEZE, WARMTH AND SKY. PLEASE TUNE ME AT THE CONSOLE.'],
    ['Professor Thistlecog', 'The settings for a perfect day are on my notebook page! You did pick it up from my desk, didn’t you?']]);
  return true;
}

// ============================================================
// THE ROOF — showdown with Flurry
// ============================================================
const frostBoss = { hp: 3, state: 'idle', x: 760, y: 150, t: 0, tx: 760, ty: 150, throwT: 1.5, roamT: 3, hoverT: 0, hurtT: 0, vi: 1, lastVi: -1 };
const frostValves = [{ x: 420, cool: 0, fire: 0 }, { x: 760, cool: 0, fire: 0 }, { x: 1100, cool: 0, fire: 0 }];
function frostBossReset() { Object.assign(frostBoss, { hp: 3, state: 'idle', x: 760, y: 150, tx: 760, ty: 150, throwT: 1.5, roamT: 3, hoverT: 0, hurtT: 0, lastVi: -1 }); for (const v of frostValves) { v.cool = 0; v.fire = 0; } if (SCENES.frost_roof) SCENES.frost_roof.grounds[0][3] = undefined; }
function frostFireValve(i) {
  const v = frostValves[i];
  if (v.cool > 0) { toast('The valve is still building up pressure…'); sfx('locked'); return; }
  v.cool = 2.2; v.fire = 0.9; sfx('steam'); shake(3, 0.2);
}
function frostBossThrow(spread) {
  const B = frostBoss;
  for (const off of spread) {
    const ft = 0.95, tx = P.x + off, ty = P.y - 50;
    projectiles.push({ x: B.x, y: B.y + 10, vx: (tx - B.x) / ft, vy: (ty - B.y - 10 - 0.5 * 800 * ft * ft) / ft, g: 800, r: 13, floor: 470,
      draw(c, p) { circ(c, p.x, p.y, 13); fs(c, '#fff', 2.5); c.fillStyle = 'rgba(160,200,255,.6)'; circ(c, p.x - 3, p.y - 4, 4); c.fill(); } });
  }
  sfx('whoosh');
}
function frostBossUpdate(dt) {
  const B = frostBoss; B.t += dt;
  for (let i = 0; i < 3; i++) { const v = frostValves[i]; v.cool = Math.max(0, v.cool - dt); v.fire = Math.max(0, v.fire - dt);
    if (v.fire > 0.1 && (B.state === 'hover' || B.state === 'dive') && Math.abs(B.x - v.x) < 75 && B.y > 200) frostBossHit(); }
  if (B.state === 'idle' || B.state === 'beaten' || B.state === 'talk') return;
  const phase = 3 - B.hp;
  const mv = (sp) => { const dx = B.tx - B.x, dy = B.ty - B.y, d = Math.hypot(dx, dy); if (d > 2) { const s = Math.min(d, sp * dt); B.x += dx / d * s; B.y += dy / d * s; } return d; };
  if (B.state === 'roam') {
    if (mv(240 + phase * 40) < 10) { B.tx = 260 + Math.random() * 1000; B.ty = 110 + Math.random() * 70; }
    B.throwT -= dt; if (B.throwT <= 0) { B.throwT = [1.7, 1.35, 1.05][phase]; frostBossThrow(phase === 0 ? [0] : phase === 1 ? [-90, 0, 90] : [-140, -50, 40, 130]); }
    B.roamT -= dt;
    if (B.roamT <= 0) { let vi; do { vi = Math.floor(Math.random() * 3); } while (vi === B.lastVi); B.vi = vi; B.lastVi = vi; B.state = 'dive'; B.tx = frostValves[vi].x; B.ty = 300; sfx('whistle'); }
  } else if (B.state === 'dive') {
    if (mv(330) < 6) { B.state = 'hover'; B.hoverT = Math.max([2.4, 2.0, 1.7][phase], Math.abs(P.x - frostValves[B.vi].x) / 290 + 1.1); }
  } else if (B.state === 'hover') {
    B.y = 300 + Math.sin(B.t * 5) * 8; B.hoverT -= dt;
    if (B.hoverT <= 0) { B.state = 'roam'; B.roamT = [3.2, 2.7, 2.3][phase]; B.tx = 260 + Math.random() * 1000; B.ty = 130; }
  } else if (B.state === 'hurt') {
    B.hurtT -= dt; B.ty = 120; mv(260);
    if (B.hurtT <= 0) {
      if (B.hp <= 0) { frostBossBeaten(); return; }
      B.state = 'roam'; B.roamT = 2.5; B.throwT = 0.8;
      if (B.hp === 1) { scene.grounds[0][3] = 'ice'; toast('Flurry froze the roof! It’s slippery now!'); sfx('crack'); }
    }
  }
}
function frostBossHit() {
  const B = frostBoss; if (B.state === 'hurt') return;
  B.hp--; B.state = 'hurt'; B.hurtT = 1.5; projectiles = [];
  sfx('zap'); flash('#ffffff', 0.7); shake(8, 0.4); burst(B.x, B.y, ['#fff', '#bfe6ff', '#ffe1a0'], 22);
  const lines = [['Flurry', 'OWWW! HOT HOT HOT! That’s STEAM! Steam is just… angry rain!', { mood: 'hurt' }], ['Flurry', 'Hey! Quit it! I’m MELTING a little bit! Rude!', { mood: 'hurt' }], ['Flurry', 'Nooo! My fluff! My beautiful fluff!', { mood: 'hurt' }]];
  if (B.hp > 0) say([lines[2 - B.hp]]);
}
function frostBossBeaten() {
  if (typeof frostBossBeatenV3 === 'function') { frostBossBeatenV3(); return; }
  const B = frostBoss; B.state = 'beaten'; B.tx = P.x + (P.x < 750 ? 120 : -120); B.ty = 420;
  scene.grounds[0][3] = undefined; projectiles = [];
  const R = SCENES.frost_roof;
  R.fallT = 0;
  setTimeout(() => {
    say([
      [null, 'Flurry tumbles out of the sky and lands on the roof with a soft, sad PUFF.'],
      ['Flurry', 'Fine! FINE! You win! Take your stupid sensible weather!', { mood: 'sad' }],
      ['Flurry', '*sniff* …Nobody ever plays with me.', { mood: 'sad' }],
      { choices: [
        ['Why did you take the crystal?', [['Flurry', 'Because Nimbus only makes snow on Tuesdays at three in the morning! When everyone’s ASLEEP!', { mood: 'sad' }], ['Flurry', 'Nobody builds snowmen anymore. Nobody has snowball fights. I just wanted ONE snow day where everybody came outside to play.']]],
        ['Are you okay?', [['Flurry', 'No! I’m a snow imp! Snow imps are made of snow days! And there aren’t ANY! Not real ones, where everyone comes out to play!', { mood: 'sad' }], ['Flurry', 'So I made it snow forever. But everyone just stayed inside. It was even lonelier.']]],
      ] },
      ['me', 'What if you didn’t have to steal anything? What if snow days were… scheduled?'],
      ['Flurry', '…Scheduled?', { mood: 'wow' }],
      ['me', 'Every week. On purpose. And everyone knows to come outside and play. With you.'],
      ['Flurry', 'You’d… do that? For me? After I was so annoying?'],
      { choices: [
        ['Of course. Everyone deserves friends.', [['Flurry', '*sniff* That’s the nicest thing anyone’s ever said to me. And I once heard a penguin compliment a fish.', { mood: 'happy' }]]],
        ['You WERE very annoying.', [['Flurry', 'I know. I’m sorry. I’m working on it. I’m a work in progress. A snow in progress.', { mood: 'sad' }]]],
      ] },
      ['Flurry', 'Here. Nimbus’s crystal. I kept it polished. I’m not a monster.'],
      () => { give('frost_crystal'); setF('frost_boss'); setMusic(frostMusic()); },
      ['Flurry', 'Come on, let’s fix Nimbus. I’ll follow you down. I owe that big sneezy machine an apology.'],
    ]);
  }, 1100);
}
function frostValveDraw(i) {
  return (c, t, a) => {
    const v = frostValves[i], B = frostBoss, target = (B.state === 'hover' || B.state === 'dive') && B.vi === i && (!F('frost_boss') || frostRematch);
    rr(c, -26, -40, 52, 40, 6); fs(c, '#8a8f9e', 2.5);
    frostPipeV(c, 0, -110, -36, 26, '#c98a3a'); rr(c, -22, -124, 44, 18, 6); fs(c, '#8a5a2a', 2.5);
    c.save(); c.translate(-36, -24); c.rotate(v.fire > 0 ? T * 12 : 0); circ(c, 0, 0, 16); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3.5; c.strokeStyle = target ? '#ffd25a' : '#e8524a'; c.stroke(); for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(k * Math.PI / 2) * 15, Math.sin(k * Math.PI / 2) * 15); c.lineWidth = 3; c.stroke(); } c.restore();
    const pr = 1 - v.cool / 2.2; rr(c, 22, -36, 10, 32, 3); fs(c, '#1d2440', 2); c.fillStyle = pr >= 1 ? '#7dffb0' : '#ffd25a'; c.fillRect(24, -6 - 28 * pr, 6, 28 * pr);
    if (target) { c.fillStyle = `rgba(255,210,90,${0.4 + Math.sin(T * 12) * 0.3})`; ell(c, 0, -2, 60, 10); c.fill(); }
    if (v.fire > 0) { for (let k = 0; k < 14; k++) { const kk = frostMod(T * 3 + k / 14, 1); c.fillStyle = `rgba(255,255,255,${0.9 * (1 - kk * 0.7)})`; circ(c, Math.sin(k * 2.3 + T * 9) * 14, -126 - kk * 220, 14 + kk * 20); c.fill(); } }
  };
}
SCENES.frost_roof = {
  id: 'frost_roof', island: 'frost', name: 'Station Roof', w: 1500, h: 540, ground: 'metal',
  get music() { return F('frost_boss') ? frostMusic() : 'frostboss'; },
  grounds: [[0, 1500, 460]],
  plats: [{ x: 1180, y: 380, w: 60, s: 'metal' }, { x: 1260, y: 300, w: 80, s: 'metal', draw: () => { } }],
  bg: (c, sc) => frostSky(c, sc, { aurora: true, dusk: !frostClear() }),
  fx: (c) => frostSnow(c, { n: F('frost_boss') ? 70 : 170, wind: 260 }),
  back(c) { frostCache(c, 'roof', 0, 280, 1500, 180, frostRoofStatic); frostRoofLive(c); },
  front(c) {
    const B = frostBoss;
    if ((F('frost_boss') && !frostRematch) || B.state === 'idle') return;
    // shadow under Flurry
    c.fillStyle = `rgba(20,30,60,${B.state === 'hover' ? 0.35 : 0.18})`; ell(c, B.x, 458, 30, 6); c.fill();
    c.save(); c.translate(B.x, B.y); frostFlurry(c, T, { mood: B.state === 'hurt' ? 'hurt' : B.state === 'beaten' ? 'sad' : 'smug', crystal: B.state !== 'beaten', face: P.x < B.x ? -1 : 1 }); c.restore();
    // health snowflakes
    c.save(); c.translate(cam.x + W / 2 - 60, cam.y + 92); frostText(c, 'FLURRY', 60, -14, 14, '#fff3d6');
    for (let i = 0; i < 3; i++) { c.fillStyle = i < B.hp ? '#bfefff' : 'rgba(255,255,255,.2)'; star(c, 20 + i * 40, 10, 14, 6); c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); }
    c.restore();
  },
  update(dt) {
    if (!F('frost_boss')) frostBossUpdate(dt);
    const B = frostBoss;
    if (B.state === 'beaten') { B.x += (B.tx - B.x) * Math.min(1, dt * 3); B.y += (B.ty - B.y) * Math.min(1, dt * 3); }
  },
  onEnter() {
    if (F('frost_boss')) { frostBoss.state = 'idle'; return; }
    frostBossReset();
    setTimeout(() => {
      if (scene !== SCENES.frost_roof || F('frost_boss')) return;
      frostBoss.state = 'talk';
      const first = !F('frost_roof_seen'); setF('frost_roof_seen');
      say(first ? [
        ['Flurry', 'YOU again! The cable-car crasher! The door-thawer! The SPOILER OF FUN!', { mood: 'smug' }],
        { choices: [
          ['Give back the crystal, Flurry.', [['Flurry', 'Make me! Ha! You can’t even fly!']]],
          ['Why are you doing this?', [['Flurry', 'Why? WHY? Because snow is the BEST and everyone should have it FOREVER! Obviously!']]],
        ] },
        ['Flurry', 'Snowball fight! Last one standing gets the weather!'],
        [null, 'Dodge Flurry’s snowballs. When Flurry swoops low over a steam valve, run to that valve and open it!'],
      ] : [['Flurry', 'Back for more? Snowball fight, round two!', { mood: 'smug' }]], () => { frostBoss.state = 'roam'; frostBoss.roamT = 2.5; });
    }, 500);
  },
  onExit() { projectiles = []; },
  actors: [
    { name: 'Hatch', door: 'frost_control', spawn: { x: 1150, y: 460 }, x: 110, y: 460, w: 90, h: 80, hint: 'Climb down: Control Room', lock: () => ((F('frost_boss') && !frostRematch) || frostBoss.state === 'idle' ? null : 'No running away mid-snowball-fight!') },
    { name: 'West Valve', x: 420, y: 460, w: 90, h: 130, hint: 'Open: West Steam Valve', draw: frostValveDraw(0), talk() { if (F('frost_boss') && !frostRematch) { say([[null, 'The valve hisses happily. No imps to blast.']]); return; } frostFireValve(0); } },
    { name: 'Middle Valve', x: 760, y: 460, w: 90, h: 130, hint: 'Open: Middle Steam Valve', draw: frostValveDraw(1), talk() { if (F('frost_boss') && !frostRematch) { say([[null, 'The valve hisses happily. No imps to blast.']]); return; } frostFireValve(1); } },
    { name: 'East Valve', x: 1100, y: 460, w: 90, h: 130, hint: 'Open: East Steam Valve', draw: frostValveDraw(2), talk() { if (F('frost_boss') && !frostRematch) { say([[null, 'The valve hisses happily. No imps to blast.']]); return; } frostFireValve(2); } },
    { name: 'Flurry', x: 760, y: 420, w: 70, h: 80, voice: 1.6, passive: true, hideWhen: () => true, cond: () => !F('frost_boss') && frostBoss.state !== 'idle', update(dt, a) { a.x = frostBoss.x; a.y = frostBoss.y + 40; }, draw: () => { } },
  ],
  pickups: [{ key: 'secret_frost_vane', coin: 25, secret: true, x: 1300, y: 200, cond: () => F('frost_boss') }],
};

// ============================================================
// PUZZLE 1 — Hettie's stove: follow the recipe
// ============================================================
const FROST_INGR = [
  { k: 'milk', name: 'Yak milk', col: '#fffaf0' }, { k: 'cocoa', name: 'Cocoa', col: '#6a3a22' }, { k: 'mint', name: 'Snowmint', col: '#7fe0d0' },
  { k: 'marsh', name: 'Marshmallows', col: '#ffffff' }, { k: 'pepper', name: 'Pepper', col: '#3a3350' }, { k: 'herring', name: 'Herring', col: '#b7c3d8' },
];
function frostIngrIcon(c, k, x, y, t) {
  c.save(); c.translate(x, y);
  if (k === 'milk') { c.beginPath(); c.moveTo(-16, -14); c.lineTo(16, -14); c.lineTo(12, 16); c.lineTo(-12, 16); c.closePath(); fs(c, '#b7c3d8', 2.5); ell(c, 0, -14, 16, 4); fs(c, '#fffaf0', 2); }
  if (k === 'cocoa') { rr(c, -14, -16, 28, 32, 4); fs(c, '#e8524a', 2.5); c.fillStyle = '#6a3a22'; c.fillRect(-14, -4, 28, 10); rr(c, -16, -20, 32, 7, 3); fs(c, '#c9a24a', 2); }
  if (k === 'mint') { for (const [lx, ly, a] of [[-8, 4, -0.6], [8, -2, 0.6], [-6, -10, -0.5], [6, -16, 0.5]]) { ell(c, lx, ly, 9, 4.5, a); fs(c, '#7fe0d0', 2); } c.beginPath(); c.moveTo(0, 18); c.lineTo(0, -18); c.lineWidth = 2.5; c.strokeStyle = '#3e8a6a'; c.stroke(); }
  if (k === 'marsh') { for (const [mx, my] of [[-9, 6], [9, 6], [0, -8]]) { rr(c, mx - 9, my - 7, 18, 14, 5); fs(c, '#fff', 2); } }
  if (k === 'pepper') { rr(c, -10, -12, 20, 28, 6); fs(c, '#8a8f9e', 2.5); rr(c, -10, -20, 20, 10, 4); fs(c, '#3a3350', 2); c.fillStyle = INK; for (let i = 0; i < 4; i++) { circ(c, -5 + (i % 2) * 10, -2 + Math.floor(i / 2) * 8, 1.5); c.fill(); } }
  if (k === 'herring') { rr(c, -14, -16, 28, 32, 8); fs(c, 'rgba(200,230,240,.8)', 2.5); c.save(); c.rotate(-0.5); c.beginPath(); c.moveTo(-12, 0); c.quadraticCurveTo(0, -7, 8, 0); c.quadraticCurveTo(0, 7, -12, 0); c.moveTo(8, 0); c.lineTo(14, -5); c.lineTo(14, 5); c.closePath(); fs(c, '#b7c3d8', 1.5); c.restore(); }
  c.restore();
}
function frostCocoaPuzzle() {
  return {
    title: 'Hettie’s Stove — Avalanche Cocoa', w: 720, h: 440, solvedFlag: 'frost_cocoa_made', already: 'You’ve already made the cocoa.',
    hint: 'Add ingredients, set the flame and stir, following the recipe card. Then pour it into the mug.',
    init: () => ({ steps: [], flame: 0, msg: 'Follow the card, dear. To the LETTER.', mood: 0, stir: 0, done: false }),
    draw(c, st, t) {
      c.fillStyle = vgrad(c, 0, 440, ['#ffe7c7', '#f0c99a']); c.fillRect(0, 0, 720, 440);
      c.fillStyle = 'rgba(160,90,40,.12)'; for (let x = 0; x < 720; x += 40) c.fillRect(x, 0, 20, 440);
      // recipe card
      c.save(); c.translate(116, 156); c.rotate(-0.03);
      rr(c, -100, -136, 200, 272, 6); fs(c, '#fff8ea', 3); c.fillStyle = '#e8524a'; c.fillRect(-100, -136, 200, 26);
      frostText(c, 'AVALANCHE COCOA', 0, -122, 14, '#fff3d6');
      c.font = '700 13px Nunito, sans-serif'; c.fillStyle = INK; c.textAlign = 'left'; c.textBaseline = 'top';
      ['1. Pour in the yak milk.', '2. Flame: as many as the', '    chimney pots on my roof.', '3. Stir 3 times.', '    (Not 2. Not 4.)', '4. Cocoa, THEN snowmint.', '5. Marshmallows go on', '    top, last of all.'].forEach((s, i) => c.fillText(s, -88, -98 + i * 22));
      frostText(c, '— H. Hearth', 40, 106, 12, '#b0405a', 'center', 'Nunito, sans-serif');
      c.restore();
      // stove + pot
      rr(c, 250, 230, 220, 170, 10); fs(c, '#3a3350', 3);
      rr(c, 270, 330, 180, 54, 8); fs(c, '#221c35', 2);
      for (let i = 0; i < st.flame; i++) { const fx = 290 + i * 34, fh = 20 + Math.sin(t * 10 + i) * 5 + st.flame * 3; c.fillStyle = i >= 3 ? '#ff5a3a' : '#ffb03a'; c.beginPath(); c.moveTo(fx - 10, 380); c.quadraticCurveTo(fx - 4, 380 - fh, fx, 376 - fh); c.quadraticCurveTo(fx + 6, 380 - fh * 0.6, fx + 10, 380); c.fill(); }
      // pot
      const has = (k) => st.steps.some((s) => s.k === k);
      c.beginPath(); c.moveTo(270, 150); c.lineTo(450, 150); c.lineTo(436, 230); c.lineTo(284, 230); c.closePath(); fs(c, '#8392ae', 3);
      rr(c, 252, 156, 22, 10, 4); fs(c, '#5c6984', 2); rr(c, 446, 156, 22, 10, 4); fs(c, '#5c6984', 2);
      ell(c, 360, 150, 90, 16); fs(c, has('milk') ? (has('cocoa') ? '#6a3a22' : '#fffaf0') : '#2a3550', 3);
      if (has('mint')) { c.fillStyle = '#7fe0d0'; for (let i = 0; i < 8; i++) { ell(c, 300 + hash(i) * 120, 146 + hash(i + 4) * 8, 4, 2); c.fill(); } }
      if (has('pepper')) { c.fillStyle = INK; for (let i = 0; i < 14; i++) { circ(c, 290 + hash(i + 9) * 140, 145 + hash(i + 2) * 10, 1.4); c.fill(); } }
      if (has('herring')) { c.save(); c.translate(380, 144); c.rotate(0.3); c.beginPath(); c.moveTo(-16, 0); c.quadraticCurveTo(0, -8, 12, 0); c.quadraticCurveTo(0, 8, -16, 0); fs(c, '#b7c3d8', 2); c.restore(); }
      if (has('marsh')) for (const x of [326, 356, 386]) { rr(c, x - 10, 128, 20, 16, 5); fs(c, '#fff', 2); }
      if (has('milk') && st.flame > 0) for (let i = 0; i < 3; i++) frostSteamPuff(c, 320 + i * 40, 130, frostMod(t * (0.4 + st.flame * 0.15) + i / 3, 1), 0.6 + st.flame * 0.1);
      // spoon
      const sa = st.stir > 0 ? Math.sin(st.stir * 20) * 0.6 : 0.3;
      c.save(); c.translate(360, 150); c.rotate(sa); rr(c, -4, -110, 8, 100, 4); fs(c, '#c98a5a', 2.5); ell(c, 0, -6, 12, 7); fs(c, '#c98a5a', 2.5); c.restore();
      // flame knob
      frostText(c, 'FLAME', 360, 246, 13, '#fff3d6');
      pzButton(c, 272, 262, 46, 46, '−', false); pzButton(c, 402, 262, 46, 46, '+', false);
      circ(c, 360, 285, 24); fs(c, '#e0b04e', 3); frostText(c, String(st.flame), 360, 286, 22);
      pzButton(c, 486, 250, 110, 46, 'Stir', false, '#ffe1a0');
      // ingredient shelf
      rr(c, 486, 40, 220, 196, 8); fs(c, '#a0623d', 3);
      FROST_INGR.forEach((g, i) => { const x = 496 + (i % 3) * 70, y = 52 + Math.floor(i / 3) * 92; rr(c, x, y, 62, 80, 8); fs(c, '#fff3d6', 2.5); frostIngrIcon(c, g.k, x + 31, y + 32, t); c.font = '800 10px Nunito, sans-serif'; c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(g.name, x + 31, y + 68, 58); });
      // buttons
      pzButton(c, 486, 306, 220, 46, 'Pour into mug ☕', false, '#9fe3ff');
      pzButton(c, 486, 360, 220, 36, 'Empty the pot', false);
      // log + Hettie
      rr(c, 250, 404, 456, 30, 8); fs(c, '#fff8ea', 2);
      const log = st.steps.map((s) => (s.k === 'stir' ? 'stir' : FROST_INGR.find((g) => g.k === s.k).name.toLowerCase())).join(' → ');
      c.font = '700 12px Nunito, sans-serif'; c.fillStyle = INK; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(log ? 'Pot: ' + log : 'Pot: empty', 260, 419, 436);
      rr(c, 16, 300, 220, 134, 10); fs(c, st.mood < 0 ? '#ffd6d6' : st.mood > 0 ? '#d6ffe0' : '#fff', 2.5);
      c.save(); c.translate(58, 430); c.scale(0.95, 0.95); drawAvatar(c, fullLook(FROST_LOOK.hettie), { t, facing: 1, mood: st.mood < 0 ? 'wow' : st.mood > 0 ? 'happy' : null, noShadow: true }); c.restore();
      c.font = '700 12px Nunito, sans-serif'; c.fillStyle = INK; c.textAlign = 'left'; c.textBaseline = 'top';
      wrapText(c, st.msg, 120).slice(0, 8).forEach((l, i) => c.fillText(l, 100, 310 + i * 15));
    },
    click(x, y, st) {
      if (inRect(x, y, 272, 262, 46, 46)) { st.flame = Math.max(0, st.flame - 1); sfx('click'); return; }
      if (inRect(x, y, 402, 262, 46, 46)) { st.flame = Math.min(5, st.flame + 1); sfx('click'); if (st.flame >= 5) { st.msg = 'Five flames?! That’s for welding, dear, not cocoa!'; st.mood = -1; } return; }
      if (inRect(x, y, 486, 250, 110, 46)) { st.steps.push({ k: 'stir', f: st.flame }); st.stir = 1; sfx('splash'); setTimeout(() => { st.stir = 0; }, 400); return; }
      for (let i = 0; i < 6; i++) { const bx = 496 + (i % 3) * 70, by = 52 + Math.floor(i / 3) * 92; if (inRect(x, y, bx, by, 62, 80)) { st.steps.push({ k: FROST_INGR[i].k, f: st.flame }); sfx('pop'); if (FROST_INGR[i].k === 'herring') { st.msg = 'Why do I even keep that on the shelf…'; st.mood = -1; } return; } }
      if (inRect(x, y, 486, 360, 220, 36)) { st.steps = []; st.msg = 'Fresh start. Read the card, dear.'; st.mood = 0; sfx('splash'); return; }
      if (inRect(x, y, 486, 306, 220, 46)) frostCocoaPour(st);
    },
    check: (st) => st.done,
    onSolve() {
      take('frost_milk'); take('frost_parcel'); take('frost_mint'); give('frost_cocoa');
      say([['Hettie', 'Oh, that’s PERFECT. Smell that! That is genuine Avalanche Cocoa. Mother would be proud.', { mood: 'happy' }],
        ['Hettie', 'Now, it’ll freeze solid before you reach the pass. Get a thermos from Bodil at the gear shop and pour it in.']]);
    },
  };
}
function frostCocoaPour(st) {
  const ks = st.steps.map((s) => s.k), stirs = st.steps.filter((s) => s.k === 'stir');
  const fail = (m) => { st.msg = m; st.mood = -1; st.steps = []; sfx('wrong'); };
  if (!ks.length) { st.msg = 'Pour WHAT, dear? The pot’s empty.'; st.mood = -1; sfx('wrong'); return; }
  if (ks.includes('herring')) return fail('PICKLED HERRING? In COCOA?! I’m pouring that out and pretending it never happened. Start again.');
  if (ks.includes('pepper')) return fail('Pepper! Achoo! Cocoa is supposed to be sweet, dear. Start again.');
  if (ks[0] !== 'milk') return fail('The milk goes in FIRST, dear. Step one! Start again.');
  if (ks.filter((k) => k === 'milk').length > 1) return fail('Just ONE pail of milk. It’s overflowing! Start again.');
  if (stirs.length !== 3) return fail(stirs.length < 3 ? `Only ${stirs.length} stir${stirs.length === 1 ? '' : 's'}? Three stirs, dear. Not two. Start again.` : `${stirs.length} stirs? You’ve whipped it into a froth! Three, dear. Start again.`);
  if (stirs.some((s) => s.f === 0)) return fail('You stirred it with the stove off! That’s just cold milk with ambition. Start again.');
  if (stirs.some((s) => s.f > 3)) return fail('Scorched! Too many flames. Count the chimney pots on my roof, dear. Start again.');
  if (stirs.some((s) => s.f < 3)) return fail('Lukewarm. Sad milk. The flame should match my chimney pots. Start again.');
  const ci = ks.indexOf('cocoa'), mi = ks.indexOf('mint'), lastStir = ks.lastIndexOf('stir');
  if (ci < 0 || mi < 0 || !ks.includes('marsh')) return fail('Something’s missing! Milk, cocoa, snowmint AND marshmallows. Start again.');
  if (lastStir > ci) return fail('Stir the warm milk BEFORE the cocoa goes in. Start again, dear.');
  if (mi < ci) return fail('Snowmint before cocoa?! My mother just fainted. In spirit. Start again.');
  if (ks[ks.length - 1] !== 'marsh' || ks.filter((k) => k === 'marsh').length > 1) return fail('Marshmallows go on top, LAST of all, dear. Start again.');
  if (ks.join(',') !== 'milk,stir,stir,stir,cocoa,mint,marsh') return fail('That’s… nearly it, but not quite the card. Read it again, dear.');
  st.msg = 'PERFECT! That’s my Avalanche Cocoa!'; st.mood = 1; st.done = true;
}

// ============================================================
// PUZZLE 2 — Steam junction: rotate pipes, no leaks
// ============================================================
const FROST_PIPE_BASE = { I: 10, L: 3, T: 11, X: 15, O: 0 };
const frostRot = (m, r) => { for (let i = 0; i < r; i++) m = ((m << 1) | (m >> 3)) & 15; return m; };
const FROST_PIPE_LAYOUT = [
  // [type, startRot, fixed]
  [['L', 1], ['T', 0], ['I', 1], ['L', 2], ['T', 1], ['L', 3]],
  [['I', 0, true], ['L', 0], ['T', 2], ['L', 3], ['L', 1], ['I', 1]],
  [['L', 0], ['L', 2], ['I', 1], ['L', 1], ['L', 3], ['I', 0, true]],
  [['I', 0], ['T', 3], ['L', 1], ['X', 0], ['I', 1], ['L', 2]],
];
function frostPipeFlow(g) {
  const R = g.length, C = g[0].length, mask = (r, c) => frostRot(FROST_PIPE_BASE[g[r][c].t], g[r][c].r);
  const seen = new Set(), leaks = [], q = [];
  const DIRS = [[1, -1, 0, 4], [2, 0, 1, 8], [4, 1, 0, 1], [8, 0, -1, 2]];
  let reached = false;
  if (mask(1, 0) & 8) { q.push([1, 0]); seen.add('1,0'); }
  while (q.length) {
    const [r, c] = q.shift(), m = mask(r, c);
    for (const [bit, dr, dc, opp] of DIRS) {
      if (!(m & bit)) continue;
      const nr = r + dr, nc = c + dc;
      if (r === 1 && c === 0 && bit === 8) continue;
      if (r === 2 && c === C - 1 && bit === 2) { reached = true; continue; }
      if (nr < 0 || nr >= R || nc < 0 || nc >= C || !(mask(nr, nc) & opp)) { leaks.push([r, c, bit]); continue; }
      const k = nr + ',' + nc; if (!seen.has(k)) { seen.add(k); q.push([nr, nc]); }
    }
  }
  return { seen, leaks, reached };
}
function frostPipePuzzle() {
  const OX = 110, OY = 70, TS = 70;
  return {
    title: 'Steam Junction', w: 640, h: 440, solvedFlag: 'frost_door_thawed', already: 'Steam is already flowing to the door.',
    hint: 'Click a pipe to turn it. Connect the boiler (left) to the frozen door (right) with no open pipe ends. Gold-bolted pipes are fixed.',
    init: () => ({ g: FROST_PIPE_LAYOUT.map((row) => row.map(([t, r, f]) => ({ t, r, f: !!f, a: 0 }))), hov: null }),
    draw(c, st, t) {
      c.fillStyle = vgrad(c, 0, 440, ['#3a4762', '#232a40']); c.fillRect(0, 0, 640, 440);
      frostRivets(c, 20, 620, 16, 30); frostRivets(c, 20, 620, 424, 30);
      const flow = frostPipeFlow(st.g);
      // boiler + door ends
      rr(c, 18, OY + TS + 4, 78, TS - 8, 12); fs(c, '#c98a3a', 3); frostText(c, 'BOILER', 57, OY + TS + 35, 12);
      frostPipeH(c, 90, OX + 4, OY + TS + TS / 2, 22, '#e8a23a');
      rr(c, OX + TS * 6 + 30, OY + TS * 2 - 20, 80, TS + 40, 10); fs(c, flow.reached && !flow.leaks.length ? '#e8a23a' : '#bfefff', 3);
      frostText(c, 'DOOR', OX + TS * 6 + 70, OY + TS * 2 + 35, 13);
      frostPipeH(c, OX + TS * 6 - 4, OX + TS * 6 + 32, OY + TS * 2 + TS / 2, 22, flow.reached ? '#e8a23a' : '#8a8f9e');
      for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) {
        const cell = st.g[r][k], x = OX + k * TS, y = OY + r * TS, on = flow.seen.has(r + ',' + k);
        cell.a += (cell.r * Math.PI / 2 - cell.a) * 0.35;
        rr(c, x + 3, y + 3, TS - 6, TS - 6, 8); fs(c, st.hov && st.hov[0] === r && st.hov[1] === k && !cell.f ? '#4a5a7e' : '#2a3352', 2);
        if (cell.f) for (const [bx, by] of [[x + 10, y + 10], [x + TS - 10, y + 10], [x + 10, y + TS - 10], [x + TS - 10, y + TS - 10]]) { circ(c, bx, by, 4); fs(c, '#ffd25a', 1.5); }
        c.save(); c.translate(x + TS / 2, y + TS / 2); c.rotate(cell.a);
        const base = FROST_PIPE_BASE[cell.t];
        for (const [bit, ang] of [[1, -Math.PI / 2], [2, 0], [4, Math.PI / 2], [8, Math.PI]]) {
          if (!(base & bit)) continue;
          c.save(); c.rotate(ang);
          c.lineCap = 'butt'; c.lineWidth = 22; c.strokeStyle = INK; c.beginPath(); c.moveTo(0, 0); c.lineTo(TS / 2, 0); c.stroke();
          c.lineWidth = 16; c.strokeStyle = on ? '#e8a23a' : '#8a8f9e'; c.stroke();
          if (on) { c.setLineDash([6, 10]); c.lineDashOffset = -t * 40; c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,.8)'; c.stroke(); c.setLineDash([]); }
          c.lineCap = 'round'; c.restore();
        }
        circ(c, 0, 0, 12); fs(c, on ? '#e8a23a' : '#8a8f9e', 3);
        c.restore();
      }
      // leaks
      for (const [r, k, bit] of flow.leaks) {
        const cx = OX + k * TS + TS / 2 + (bit === 2 ? TS / 2 : bit === 8 ? -TS / 2 : 0), cy = OY + r * TS + TS / 2 + (bit === 4 ? TS / 2 : bit === 1 ? -TS / 2 : 0);
        for (let i = 0; i < 4; i++) { const kk = frostMod(t * 1.6 + i / 4, 1); c.fillStyle = `rgba(255,255,255,${0.8 * (1 - kk)})`; circ(c, cx + Math.sin(i * 2 + t * 6) * 6, cy - kk * 30, 5 + kk * 10); c.fill(); }
      }
      rr(c, 110, 368, 420, 40, 10); fs(c, '#1d2440', 2.5);
      const msg = !flow.seen.size ? 'NO STEAM ENTERING THE JUNCTION' : flow.leaks.length ? `LEAKS: ${flow.leaks.length} — PRESSURE TOO LOW` : flow.reached ? 'PRESSURE PERFECT — DOOR THAWING!' : 'STEAM FLOWING… NOT AT THE DOOR YET';
      frostText(c, msg, 320, 389, 14, flow.leaks.length ? '#ff9a8a' : flow.reached ? '#7dffb0' : '#ffd25a');
      frostGauge(c, 590, 70, 28, flow.leaks.length ? 0.2 : flow.reached ? 0.9 : 0.5);
    },
    hover(x, y, st) { const k = Math.floor((x - OX) / TS), r = Math.floor((y - OY) / TS); st.hov = r >= 0 && r < 4 && k >= 0 && k < 6 ? [r, k] : null; },
    click(x, y, st) {
      const k = Math.floor((x - OX) / TS), r = Math.floor((y - OY) / TS);
      if (r < 0 || r >= 4 || k < 0 || k >= 6) return;
      const cell = st.g[r][k]; if (cell.f) { sfx('locked'); return; }
      cell.r = (cell.r + 1) % 4; sfx('click');
    },
    check: (st) => { const f = frostPipeFlow(st.g); return f.reached && !f.leaks.length; },
    onSolve() {
      frostDoorMeltT = T; sfx('steam');
      say([[null, 'FWOOOSH! Hot steam roars through the pipes and blasts the frozen door. The ice cracks, drips… and slides away in a great wet slab.'],
        ['Professor Thistlecog', 'Marvellous! The gear shaft goes up to Nimbus’s control room. I’ll take the service lift and meet you there!', { mood: 'happy' }],
        ['Dinkle', 'TOOT! Good luck, rescuer! Mind the steam vents in the shaft! They go PFFFT!']]);
    },
  };
}

// ============================================================
// PUZZLE 3 — Gondola control panel: the startup rhyme
// ============================================================
const FROST_LEVERS = [
  { k: 'grip', name: 'CABLE GRIP', col: '#4fb06a' }, { k: 'go', name: 'GO', col: '#4a7bd8' },
  { k: 'heat', name: 'MOTOR HEAT', col: '#e8524a' }, { k: 'brake', name: 'WHEEL BRAKE', col: '#ffd25a' },
];
const FROST_LEVER_ORDER = ['heat', 'brake', 'grip', 'go'];
function frostPanelPuzzle() {
  return {
    title: 'Gondola Control Panel', w: 620, h: 380, solvedFlag: 'frost_cable_on', already: 'The cable car is already running.',
    hint: 'Pull the four levers in the right order. The startup card on the wall has a rhyme. Wrong order sets off the alarm.',
    init: () => ({ pulled: [], alarm: 0, msg: 'KEY ACCEPTED. AWAITING STARTUP SEQUENCE.' }),
    draw(c, st, t) {
      c.fillStyle = vgrad(c, 0, 380, ['#5c6984', '#3a4762']); c.fillRect(0, 0, 620, 380);
      if (st.alarm > 0) { c.fillStyle = `rgba(255,60,60,${0.25 + Math.sin(t * 20) * 0.15})`; c.fillRect(0, 0, 620, 380); }
      frostRivets(c, 20, 600, 16, 30); frostRivets(c, 20, 600, 364, 30);
      rr(c, 40, 30, 540, 60, 10); fs(c, '#1d2440', 3);
      frostText(c, st.msg, 310, 60, 14, st.alarm > 0 ? '#ff9a8a' : st.pulled.length === 4 ? '#7dffb0' : '#ffd25a', 'center', 'Nunito, sans-serif');
      const on = (k) => st.pulled.includes(k);
      // gauges
      frostGauge(c, 120, 140, 30, on('heat') ? 0.6 + Math.sin(t * 3) * 0.05 : 0.05); frostText(c, 'MOTOR', 120, 186, 11, '#fff3d6');
      frostGauge(c, 310, 140, 30, on('brake') ? 0.8 : 0.1); frostText(c, 'WHEELS', 310, 186, 11, '#fff3d6');
      frostGauge(c, 500, 140, 30, on('grip') ? 0.75 : 0.05); frostText(c, 'GRIP', 500, 186, 11, '#fff3d6');
      FROST_LEVERS.forEach((L, i) => {
        const x = 90 + i * 140, p = on(L.k);
        rr(c, x - 40, 210, 80, 140, 10); fs(c, '#2a3352', 2.5);
        rr(c, x - 8, 230, 16, 100, 6); fs(c, '#1d2440', 2);
        const ky = p ? 240 : 316;
        c.beginPath(); c.moveTo(x, 280); c.lineTo(x, ky); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); c.lineWidth = 5; c.strokeStyle = '#b7c3d8'; c.stroke();
        circ(c, x, ky, 16); fs(c, L.col, 3);
        circ(c, x + 28, 222, 6); fs(c, p ? '#7dffb0' : '#3a2a3a', 2);
        frostText(c, L.name, x, 362, 11, '#fff3d6');
      });
    },
    click(x, y, st) {
      if (st.alarm > 0) return;
      FROST_LEVERS.forEach((L, i) => {
        const lx = 90 + i * 140;
        if (!inRect(x, y, lx - 40, 210, 80, 150) || st.pulled.includes(L.k)) return;
        sfx('lever');
        const want = FROST_LEVER_ORDER[st.pulled.length];
        st.pulled.push(L.k);
        if (L.k !== want) {
          st.alarm = 1; st.msg = 'BZZZT! WRONG ORDER! ALARM! LEVERS RESETTING…'; sfx('wrong');
          setTimeout(() => { st.pulled = []; st.alarm = 0; st.msg = 'SEQUENCE RESET. TRY AGAIN. (CHECK THE RHYME!)'; }, 1300);
          return;
        }
        st.msg = ['MOTOR WARMING… GOOD.', 'BRAKE RELEASED. WHEELS FREE.', 'GRIP ENGAGED ON CABLE.', 'ALL SYSTEMS GO!'][st.pulled.length - 1];
      });
    },
    check: (st) => st.pulled.length === 4 && st.alarm === 0,
    onSolve() {
      sfx('chug'); shake(4, 0.5);
      say([[null, 'The bull wheel creaks, groans… and begins to turn. The cable hums. Gondola No. 7 rocks gently on its hanger.'],
        ['Ziggy', 'SHE’S RUNNING! Good old Seven. Only cabin on the mountain.', { mood: 'happy' }],
        ['me', 'Then what’s Cabin Zero?'],
        ['Ziggy', 'Someone ordered a private line once. The Sun Hotel. There’s only my cable on the books. Let’s get my outpost crew across with the signal lamp.'],
        ['Professor Thistlecog', 'All aboard! I’m coming too. It’s my weather engine, and I want to be there when we fix it.']]);
    },
  };
}

// ============================================================
// PUZZLE 4 — Nimbus tuning console
// ============================================================
const FROST_SKIES = [
  { name: 'GREY', col: '#8a93a8' }, { name: 'BLUE', col: '#5aa8f0' }, { name: 'GREEN', col: '#6fd08a' },
  { name: 'PINK', col: '#ff8fc8' }, { name: 'GOLD', col: '#ffd25a' }, { name: 'PURPLE', col: '#9b7bff' },
];
function frostDialPuzzle() {
  return {
    title: 'Nimbus Tuning Console', w: 680, h: 420, solvedFlag: 'frost_tuned', already: 'Nimbus is perfectly tuned.',
    hint: 'Set Breeze, Warmth and Sky with the arrows, then press ENGAGE. The Professor’s notebook page has the perfect-day settings.',
    init: () => ({ b: 9, w: 0, s: 0, ok: false, msg: 'CRYSTAL ONLINE. PLEASE SET A FORECAST.' }),
    draw(c, st, t) {
      c.fillStyle = vgrad(c, 0, 420, ['#3a4762', '#1d2440']); c.fillRect(0, 0, 680, 420);
      frostRivets(c, 20, 660, 14, 30);
      // preview window
      rr(c, 40, 30, 600, 170, 14); c.save(); c.clip();
      const sky = FROST_SKIES[st.s].col; c.fillStyle = vgrad(c, 30, 200, [sky, shade(sky, 0.55)]); c.fillRect(40, 30, 600, 170);
      const sun = st.w; if (sun > 0) { const r = 10 + sun * 6; const g = c.createRadialGradient(560, 80, 0, 560, 80, r * 2.2); g.addColorStop(0, `rgba(255,240,160,${0.3 + sun * 0.06})`); g.addColorStop(1, 'rgba(255,240,160,0)'); c.fillStyle = g; circ(c, 560, 80, r * 2.2); c.fill(); c.fillStyle = sun >= 7 ? '#ff9a3a' : '#fff1a0'; circ(c, 560, 80, r); c.fill(); }
      if (sun <= 1) { c.fillStyle = '#fff'; for (let i = 0; i < 40; i++) { circ(c, 40 + frostMod(hash(i) * 600 + t * (60 + st.b * 30), 600), 30 + frostMod(hash(i + 3) * 170 + t * 80, 170), 2); c.fill(); } }
      c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3;
      for (let i = 0; i < st.b * 2; i++) { const x = 40 + frostMod(hash(i + 7) * 600 + t * (50 + st.b * 60), 640) - 20, y = 50 + hash(i + 2) * 130; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 20, y - 6, x + 40 + st.b * 3, y); c.stroke(); }
      c.fillStyle = sun >= 7 ? '#e9d2a8' : '#f4f8ff'; c.beginPath(); c.moveTo(40, 200); c.lineTo(180, 120); c.lineTo(300, 180); c.lineTo(420, 110); c.lineTo(640, 190); c.lineTo(640, 200); c.fill();
      c.save(); c.translate(250, 196); c.scale(0.4, 0.4); frostSnowman(c, t, { hat: true }); c.restore();
      if (sun >= 7) { c.fillStyle = 'rgba(150,200,255,.7)'; ell(c, 250, 198, 30, 5); c.fill(); }
      c.restore(); rr(c, 40, 30, 600, 170, 14); fs(c, null, 5, '#c9a24a'); rr(c, 40, 30, 600, 170, 14); fs(c, null, 2.5);
      // dials
      const dial = (x, label, val, disp, col) => {
        rr(c, x - 80, 214, 160, 150, 12); fs(c, '#2a3352', 2.5);
        frostText(c, label, x, 232, 14, '#fff3d6');
        circ(c, x, 296, 36); fs(c, col, 3); frostText(c, disp, x, 297, disp.length > 2 ? 14 : 28, INK);
        c.beginPath(); c.moveTo(x - 62, 296); c.lineTo(x - 46, 280); c.lineTo(x - 46, 312); c.closePath(); fs(c, '#fff6e0', 2.5);
        c.beginPath(); c.moveTo(x + 62, 296); c.lineTo(x + 46, 280); c.lineTo(x + 46, 312); c.closePath(); fs(c, '#fff6e0', 2.5);
        for (let i = 0; i < 10 && val != null; i++) { const a = Math.PI * 0.75 + i / 9 * Math.PI * 1.5; c.fillStyle = i <= val ? '#ffd25a' : 'rgba(255,255,255,.2)'; circ(c, x + Math.cos(a) * 50, 296 + Math.sin(a) * 50, 3); c.fill(); }
      };
      dial(130, 'BREEZE', st.b, String(st.b), '#bfefff'); dial(310, 'WARMTH', st.w, String(st.w), '#ffd27a'); dial(490, 'SKY', null, FROST_SKIES[st.s].name, FROST_SKIES[st.s].col);
      pzButton(c, 580, 250, 84, 60, 'ENGAGE', st.ok, '#7dffb0');
      rr(c, 40, 374, 600, 34, 8); fs(c, '#1d2440', 2);
      frostText(c, st.msg, 340, 391, 12, st.ok ? '#7dffb0' : '#ffd25a', 'center', 'Nunito, sans-serif');
    },
    click(x, y, st) {
      const arrow = (cx) => (inRect(x, y, cx - 70, 270, 30, 52) ? -1 : inRect(x, y, cx + 40, 270, 30, 52) ? 1 : 0);
      let d;
      if ((d = arrow(130))) { st.b = (st.b + d + 10) % 10; sfx('click'); }
      else if ((d = arrow(310))) { st.w = (st.w + d + 10) % 10; sfx('click'); }
      else if ((d = arrow(490))) { st.s = (st.s + d + 6) % 6; sfx('click'); }
      else if (inRect(x, y, 580, 250, 84, 60)) {
        sfx('lever');
        const sky = FROST_SKIES[st.s].name;
        if (st.b === 4 && st.w === 3 && sky === 'PINK') { st.ok = true; st.msg = 'FORECAST: A PERFECT DAY. ENGAGING!'; return; }
        sfx('wrong');
        if (st.b >= 7) st.msg = 'FORECAST: HIGH WIND. HATS WILL BE LOST. SO MANY HATS. (TOO BREEZY)';
        else if (st.w >= 6) st.msg = 'FORECAST: SCORCHER. SNOWMEN WILL MELT INTO PUDDLES OF REGRET.';
        else if (st.w <= 1) st.msg = 'FORECAST: BLIZZARD. AGAIN. PLEASE, NO.';
        else if (st.b !== 4) st.msg = st.b < 4 ? 'FORECAST: STUFFY. KITES WILL SULK. (MORE BREEZE?)' : 'FORECAST: BLUSTERY. TOO MANY FLAPPING TROUSERS.';
        else if (st.w !== 3) st.msg = st.w < 3 ? 'FORECAST: CHILLY. NOSES WILL GO PINK.' : 'FORECAST: TOASTY. TOO TOASTY FOR SNOWMEN.';
        else st.msg = `FORECAST: A ${sky} SKY. NICE… BUT NOT THE PROFESSOR’S FAVOURITE.`;
      }
    },
    check: (st) => st.ok,
    onSolve() { frostFinale3(); },
  };
}
function frostFinale() {
  say([
    [null, 'Nimbus’s gears whirr faster and faster. Its chimneys cough once… twice…'],
    ['Nimbus', 'AH… AH… AAAAH…', { mood: 'wow' }],
    { wait: 0.6 },
    () => { setF('frost_clear'); flash('#fff7cf', 1); sfx('fanfare'); shake(6, 0.6); confetti(90); setMusic('frostclear'); },
    ['Nimbus', '…AHHHH. SUNSHINE. FORECAST: A PERFECT DAY.', { mood: 'happy' }],
    [null, 'Through the great window, the storm clouds roll back like a curtain. Blue sky spills across the whole mountain.'],
    ['Professor Thistlecog', 'BLUE SKY! Oh, Nimbus, you beautiful brass bucket!', { mood: 'happy' }],
    ['Flurry', '…It’s pretty. I forgot how pretty it is.'],
    ['Professor Thistlecog', 'Flurry, I owe you an apology too. I made Nimbus so sensible that I forgot weather is meant to be FUN.'],
    ['Professor Thistlecog', 'How would you like a job? Official Snow Day Engineer. Fresh, fluffy snow every Friday. On purpose.'],
    ['Flurry', 'Every… Friday? And everyone will come outside? And PLAY?', { mood: 'wow' }],
    ['Nimbus', 'I WILL PUT IT IN MY CALENDAR. FRIDAYS: SNOW. CHANCE OF SNOWBALLS: ONE HUNDRED PERCENT.'],
    ['Flurry', 'YES! YES YES YES! I accept! I’ll make the fluffiest snow ever made!', { mood: 'happy' }],
    { choices: [
      ['Can I come on Fridays too?', [['Flurry', 'You’re INVITED. You’re my first friend. Officially. I’m making you a badge.', { mood: 'happy' }]]],
      ['No more stealing crystals, okay?', [['Flurry', 'Promise. Cross my fluff.', { mood: 'happy' }]]],
    ] },
    ['Professor Thistlecog', '{name}, you’ve saved Frostgear Peak. And quite possibly the turnips of six islands. Thank you!'],
    () => awardStamp('frost'),
  ]);
}

// ============================================================
// COMICS
// ============================================================
// panel scenery: the same painted mountains and forests as the game, scaled into a comic frame
function frostPanelScene(c, t, w, h, st, o = {}) {
  const P_ = FROST_PAL[st];
  c.fillStyle = vgrad(c, 0, h, P_.sky); c.fillRect(0, 0, w, h);
  if (o.stars) { c.fillStyle = '#fff'; for (let i = 0; i < 40; i++) { c.globalAlpha = 0.4 + 0.5 * (0.5 + 0.5 * Math.sin(t * 3 + i)); c.fillRect(hash(i) * w, hash(i + 3) * h * 0.6, 1.5 + hash(i + 1), 1.5 + hash(i + 1)); } c.globalAlpha = 1; }
  if (o.aurora) { c.save(); c.globalCompositeOperation = 'lighter'; for (let k = 0; k < 2; k++) { c.beginPath(); for (let x = 0; x <= w; x += 10) { const y = 30 + k * 18 + Math.sin(x * 0.02 + t * 0.6 + k) * 10; if (!x) c.moveTo(x, y); else c.lineTo(x, y); } c.lineWidth = 16; c.strokeStyle = k ? 'rgba(150,140,255,.18)' : 'rgba(110,255,200,.2)'; c.stroke(); } c.restore(); }
  if (o.sun) { const s = o.sun[2] || 1; c.drawImage(frostSunSprite(st), o.sun[0] - 140 * s, o.sun[1] - 140 * s, 280 * s, 280 * s); }
  const k = o.k || 0.42, off = (o.off || 0) + t * (o.pan || 0);
  const m = frostMountTile(st); c.drawImage(m, -frostMod(off, 1600 * k) - 0, (o.my ?? 40), 1600 * k, 350 * k); c.drawImage(m, -frostMod(off, 1600 * k) + 1600 * k, (o.my ?? 40), 1600 * k, 350 * k);
  if (!o.noForest) { const f = frostForestTile(st); const y = o.fy ?? 120; c.drawImage(f, -frostMod(off * 1.6, 1600 * k), y, 1600 * k, 270 * k); c.drawImage(f, -frostMod(off * 1.6, 1600 * k) + 1600 * k, y, 1600 * k, 270 * k); }
}
function frostPanelGround(c, w, h, y, st) {
  c.fillStyle = st === 'c' ? '#f2f8ff' : '#e6ebf4'; c.beginPath(); c.moveTo(0, h); c.lineTo(0, y); for (let x = 0; x <= w; x += 20) c.quadraticCurveTo(x + 10, y - 5 - hash(x) * 4, x + 20, y); c.lineTo(w, h); c.closePath(); c.fill(); c.lineWidth = 2.5; c.strokeStyle = 'rgba(40,40,80,.5)'; c.stroke();
  c.fillStyle = st === 'c' ? 'rgba(160,195,240,.4)' : 'rgba(150,165,205,.4)'; for (let x = 20; x < w; x += 70) { ell(c, x + hash(x) * 30, y + 14 + hash(x + 1) * 8, 26, 4); c.fill(); }
}
function frostPanelSnow(c, t, w, h, n = 40, wind = 80) { c.fillStyle = '#fff'; for (let i = 0; i < n; i++) { const r = 1 + hash(i) * 2.2; circ(c, frostMod(hash(i) * w + t * wind * (0.5 + hash(i + 4)), w), frostMod(hash(i + 2) * h + t * (50 + hash(i + 5) * 40), h), r); c.fill(); } }
function frostPanelPeak(c, w, h, clear) {
  c.fillStyle = clear ? '#e6f3ff' : '#dfe5ef'; c.beginPath(); c.moveTo(-10, h); c.lineTo(w * 0.5, h * 0.42); c.lineTo(w + 10, h); c.closePath(); c.fill();
  c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
}
function frostSummitPerch(c, w, h, x, y, st) {
  // a snowy summit with a stone platform the machine sits on
  const p = FROST_PAL[st].mid;
  frostPeakArt(c, x, y - 30, 150, h + 10, { ...p, base: shade(p.base, 0.05) }, 5, { snowline: 0.3, outline: 2.5, ol: 'rgba(30,26,52,.7)' });
  rr(c, x - 80, y - 8, 160, 16, 5); fs(c, '#8a7a9a', 2.5); frostSnowCap(c, x - 78, x + 78, y - 8, 7, 3);
}
function frostComicIntro() {
  return [[
    { caption: 'High on Frostgear Peak lives Nimbus, a friendly weather engine that keeps the islands’ skies sensible.', draw(c, t, w, h) {
      frostPanelScene(c, t, w, h, 'c', { sun: [250, 60, 0.7], k: 0.3, my: 70, fy: 150, pan: 4 });
      for (let i = 0; i < 2; i++) c.drawImage(frostCloudSprite('c', i), frostMod(i * 170 + t * 10, 420) - 110, 20 + i * 36, 120, 53);
      frostSummitPerch(c, w, h, 130, 236, 'c');
      c.save(); c.translate(130, 230); c.scale(0.36, 0.36); frostNimbus(c, t, { happy: true, crystal: true }); c.restore();
      for (let i = 0; i < 3; i++) { const k = frostMod(t * 0.3 + i / 3, 1); c.fillStyle = `rgba(255,255,255,${0.9 * (1 - k)})`; circ(c, 90 + k * 40, 96 - k * 50, 6 + k * 8); c.fill(); }
      panelBubble(c, 245, 168, 'Forecast: lovely!', 205, 178);
    } },
    { caption: 'Until one night, a bored snow imp called Flurry crept onto the roof. Someone tall in the shadows whispered: “Go on. It’ll be FUN.”', draw(c, t, w, h) {
      frostPanelScene(c, t, w, h, 'd', { stars: true, aurora: true, k: 0.3, my: 80, noForest: true });
      c.fillStyle = 'rgba(20,20,50,.35)'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#fff8dc'; circ(c, 60, 50, 16); c.fill(); c.fillStyle = '#2a2f5a'; circ(c, 67, 45, 14); c.fill();
      frostSummitPerch(c, w, h, 140, 270, 'd');
      c.save(); c.translate(140, 262); c.scale(0.5, 0.5); frostNimbus(c, 0, { crystal: false }); c.restore();
      c.fillStyle = 'rgba(10,10,30,.25)'; c.fillRect(0, 0, w, h);
      c.save(); c.translate(214, 168 + Math.sin(t * 4) * 4); frostFlurry(c, t, { mood: 'smug', s: 0.8, face: -1, crystal: true }); c.restore();
      panelSfx(c, 'POP!', 60, 130, 32);
      c.save(); c.translate(282, 236); c.fillStyle = 'rgba(14,16,34,.92)'; c.beginPath(); c.moveTo(-16, 0); c.lineTo(-12, -92); c.quadraticCurveTo(0, -104, 12, -92); c.lineTo(16, 0); c.closePath(); c.fill(); circ(c, 0, -104, 11); c.fill(); c.fillStyle = '#c9a24a'; circ(c, 4, -105, 3); c.fill(); c.restore();
    } },
    { caption: 'Without its tuning crystal, Nimbus sneezed a blizzard. And another. And another.', draw(c, t, w, h) {
      frostPanelScene(c, t, w, h, 'b', { k: 0.3, my: 70, fy: 160 });
      c.drawImage(frostCloudSprite('b', 0), -40, -20, 260, 115); c.drawImage(frostCloudSprite('b', 2), 140, -30, 260, 115);
      frostSummitPerch(c, w, h, 150, 270, 'b');
      c.save(); c.translate(150 + Math.sin(t * 40) * 2, 262); c.scale(0.5, 0.5); frostNimbus(c, t, { sneeze: 1 }); c.restore();
      c.fillStyle = '#fff'; for (let i = 0; i < 40; i++) { const k = frostMod(t * 0.6 + hash(i), 1); star(c, 150 + Math.cos(i) * k * 200, 120 + Math.sin(i * 1.7) * k * 90, 3 + k * 3, 1.4); c.fill(); }
      frostPanelSnow(c, t, w, h, 30, 160);
      panelSfx(c, 'AH-CHOOO!', 150, 118, 32, '#bfefff');
    } },
  ]];
}
function frostComicOutro() {
  return [[
    { caption: 'When the snow clears, the inspector and both her children are home.', draw(c, t, w, h) {
      frostPanelScene(c, t, w, h, 'c', { sun: [250, 120, 0.9], k: 0.3, my: 70, fy: 160 });
      c.drawImage(frostCloudSprite('b', 0), -60 - t * 8, -30, 200, 88); c.drawImage(frostCloudSprite('b', 1), 230 + t * 8, -30, 200, 88);
      frostSummitPerch(c, w, h, 120, 244, 'c');
      c.save(); c.translate(120, 236); c.scale(0.36, 0.36); frostNimbus(c, t, { happy: true, crystal: true }); c.restore();
      c.save(); c.translate(236, 176 + Math.sin(t * 3) * 5); frostFlurry(c, t, { mood: 'happy', s: 0.62, scarf: '#62c6c9' }); c.restore();
      for (let i = 0; i < 8; i++) { const a = Math.max(0, Math.sin(t * 3 + i * 2)); frostTwinkle(c, hash(i) * w, 30 + hash(i + 2) * 150, 2 + a * 5, a); }
    } },
    { caption: 'Ziggy hangs a rescue lamp on every tower. The whole valley comes out to watch.', draw(c, t, w, h) {
      frostPanelScene(c, t, w, h, 'c', { sun: [40, 40, 0.5], k: 0.26, my: 40, fy: 110 });
      frostPanelGround(c, w, h, 214, 'c');
      c.save(); c.translate(62, 220); c.scale(0.5, 0.5); frostRumbleton(c, t, { warm: true, mug: true, wave: true }); c.restore();
      c.save(); c.translate(172, 220); c.scale(0.5, 0.5); frostYak(c, t, { happy: true }); c.restore();
      c.save(); c.translate(262, 220); c.scale(0.55, 0.55); frostSnowman(c, t, { hat: true, scarf: '#62c6c9' }); c.restore();
      for (let i = 0; i < 6; i++) { const a = Math.max(0, Math.sin(t * 2.5 + i * 1.7)); frostTwinkle(c, 20 + i * 50, 222 + (i % 2) * 6, 1 + a * 4, a); }
    } },
    { caption: 'And every Friday, Flurry makes the fluffiest snow on the islands, and everyone comes outside to play.', draw(c, t, w, h) {
      frostPanelScene(c, t, w, h, 'c', { k: 0.26, my: 30, fy: 100 });
      frostPanelGround(c, w, h, 212, 'c');
      frostPineArt(c, 286, 214, 70, 3); frostPineArt(c, 14, 214, 56, 8);
      panelPlayer(c, 62, 222, 1.1, { facing: 1, mood: 'happy' });
      panelPerson(c, fullLook(FROST_LOOK.tilly), 240, 222, 1.1, { facing: -1, mood: 'happy' });
      c.save(); c.translate(150, 140 + Math.sin(t * 4) * 6); frostFlurry(c, t, { mood: 'happy', s: 0.62, scarf: '#62c6c9' }); c.restore();
      const k = frostMod(t * 0.8, 1); circ(c, lerp(90, 214, k), 170 - Math.sin(k * Math.PI) * 40, 8); fs(c, '#fff', 2);
      c.fillStyle = '#fff'; for (let i = 0; i < 20; i++) { star(c, frostMod(hash(i) * w + t * 10, w), 90 + frostMod(hash(i + 2) * 140 + t * 30, 140), 3, 1.2); c.fill(); }
      panelSfx(c, 'SPLAT!', 196, 196, 20, '#bfefff');
    } },
  ]];
}

// ============================================================
// MAP ART, CARD ART, STAMP
// ============================================================
function frostMapArt(c, t) {
  const clear = S && F('frost_clear'), st = clear ? 'c' : 'b', P_ = FROST_PAL[st];
  // island base: icy cliffs over the sea
  c.fillStyle = 'rgba(20,40,90,.25)'; ell(c, 4, 10, 118, 26); c.fill();
  c.beginPath(); c.moveTo(-112, 0); c.quadraticCurveTo(-100, 24, -40, 26); c.quadraticCurveTo(20, 32, 80, 24); c.quadraticCurveTo(112, 16, 112, 0); c.closePath(); fs(c, '#7fa6cc', 2.5);
  c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.5; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(-90 + i * 28, 4); c.lineTo(-86 + i * 28, 20); c.stroke(); }
  ell(c, 0, 0, 112, 26); fs(c, '#eef5fc');
  // the mountain
  c.save(); frostPeakArt(c, -30, -100, 70, -2, P_.far, 31, { snowline: 0.45, outline: 2, ol: 'rgba(30,30,60,.6)' }); frostPeakArt(c, 36, -80, 70, -2, P_.far, 47, { snowline: 0.45, outline: 2, ol: 'rgba(30,30,60,.6)' }); frostPeakArt(c, 0, -134, 92, -2, P_.mid, 11, { snowline: 0.42, outline: 2.5, ol: 'rgba(30,30,60,.7)' }); c.restore();
  // cable line from the camp to the summit
  c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-60, -10); c.lineTo(-4, -140); c.stroke();
  const k = frostMod(t * 0.15, 1); rr(c, lerp(-60, -4, k) - 4, lerp(-10, -140, k) - 2, 8, 7, 2); fs(c, '#e8524a', 1.2);
  // the station
  rr(c, -12, -150, 24, 18, 3); fs(c, '#8a7a9a', 2); c.beginPath(); c.arc(0, -150, 10, Math.PI, 0); fs(c, '#c9a24a', 2);
  if (!clear) { c.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 6; i++) { const k2 = frostMod(t * 0.5 + i / 6, 1); circ(c, 14 + k2 * 60, -160 - k2 * 20, 4 + k2 * 8); c.fill(); } for (let i = 0; i < 14; i++) { c.fillStyle = 'rgba(255,255,255,.8)'; circ(c, frostMod(hash(i) * 220 + t * 30, 220) - 110, frostMod(hash(i + 3) * 170 + t * 20, 170) - 160, 1.3); c.fill(); } }
  else { frostGlow(c, 30, -166, 22, '255,240,170', 0.8); c.fillStyle = '#fff1a0'; circ(c, 30, -166, 8); c.fill(); }
  for (const [x, h_] of [[-86, 30], [-70, 36], [-100, 24], [70, 34], [86, 28], [96, 22]]) frostPineShape(c, x, -2, h_, frostPinePal(), { outline: 1.5, tiers: 3 });
  for (const [x, col] of [[-40, '#a8683e'], [-16, '#4a7bd8'], [14, '#c0504a']]) { rr(c, x - 9, -14, 18, 12, 2); fs(c, col, 1.5); c.beginPath(); c.moveTo(x - 11, -14); c.lineTo(x, -22); c.lineTo(x + 11, -14); c.closePath(); fs(c, '#fbfdff', 1.5); c.fillStyle = '#ffd77a'; c.fillRect(x - 3, -10, 6, 4); }
}
function frostCardArt(c, t, w, h) {
  const P_ = FROST_PAL.d;
  c.fillStyle = vgrad(c, 0, h, P_.sky); c.fillRect(0, 0, w, h);
  frostAuroraCard(c, t, w);
  c.fillStyle = '#fff'; for (let i = 0; i < 30; i++) { c.globalAlpha = 0.3 + 0.4 * (0.5 + 0.5 * Math.sin(t * 2 + i)); c.fillRect(hash(i) * w, hash(i + 3) * 90, 1.5, 1.5); } c.globalAlpha = 1;
  const m = frostMountTile('d'); c.drawImage(m, -frostMod(t * 4, 560), 20, 560, 122); c.drawImage(m, -frostMod(t * 4, 560) + 560, 20, 560, 122);
  c.save(); c.translate(250, 64); frostPeakArt(c, 0, -30, 110, 120, P_.far, 77, { snowline: 0.5 }); c.restore();
  c.save(); c.translate(250, 34); c.scale(0.1, 0.1); frostNimbus(c, t, { sneeze: 0.5 }); c.restore();
  const f = frostForestTile('d'); c.drawImage(f, -frostMod(t * 8, 600), 70, 600, 101); c.drawImage(f, -frostMod(t * 8, 600) + 600, 70, 600, 101);
  c.fillStyle = '#d4d6e8'; c.fillRect(0, 160, w, 20);
  c.save(); c.translate(70, 172); c.scale(0.42, 0.42); frostRumbleton(c, t, {}); c.restore();
  c.save(); c.translate(160, 170); c.scale(0.5, 0.5); frostPenguin(c, t, { cap: '#4a7bd8', bag: true }); c.restore();
  c.save(); c.translate(410, 70 + Math.sin(t * 3) * 6); frostFlurry(c, t, { mood: 'smug', s: 0.8, crystal: true, face: -1 }); c.restore();
  c.fillStyle = '#fff'; for (let i = 0; i < 70; i++) { circ(c, frostMod(hash(i) * w + t * 70, w), frostMod(hash(i + 2) * h + t * 50, h), 1.2 + hash(i + 5) * 2); c.fill(); }
}
function frostAuroraCard(c, t, w) {
  c.save(); c.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 3; k++) { c.beginPath(); for (let x = 0; x <= w; x += 20) { const y = 26 + k * 18 + Math.sin(x * 0.012 + t * 0.5 + k) * 14; if (!x) c.moveTo(x, y); else c.lineTo(x, y); } c.lineWidth = 22 - k * 4; c.strokeStyle = ['rgba(110,255,200,.16)', 'rgba(150,140,255,.14)', 'rgba(90,210,255,.12)'][k]; c.stroke(); }
  c.restore();
}
function frostStampArt(c, t) {
  // gear-toothed rim, a little winter scene, then the snowflake + crystal emblem
  gearShape(c, 0, 0, 74, 24, t * 0.1, '#e0b04e');
  circ(c, 0, 0, 72); fs(c, '#4a7bd8', 2.5);
  c.save(); circ(c, 0, 0, 66); c.clip();
  c.fillStyle = vgrad(c, -66, 66, ['#2f5fa8', '#7fb6ee', '#dff0ff']); c.fillRect(-70, -70, 140, 140);
  frostPeakArt(c, -24, 4, 50, 70, FROST_PAL.c.far, 3, { snowline: 0.4 }); frostPeakArt(c, 28, 14, 46, 70, FROST_PAL.c.mid, 9, { snowline: 0.4 });
  c.fillStyle = '#f4faff'; c.fillRect(-70, 44, 140, 30);
  for (const x of [-46, -32, 36, 50]) frostPineShape(c, x, 50, 22, frostPinePal(), { tiers: 3, trunk: false });
  c.fillStyle = 'rgba(20,40,90,.25)'; c.fillRect(-70, -70, 140, 140);
  c.restore();
  circ(c, 0, 0, 66); c.lineWidth = 3; c.strokeStyle = '#fff3d6'; c.stroke();
  c.save();
  for (let i = 0; i < 6; i++) {
    c.save(); c.rotate(i * Math.PI / 3);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -56); c.lineWidth = 10; c.strokeStyle = INK; c.stroke(); c.lineWidth = 6; c.strokeStyle = '#fff'; c.stroke();
    for (const d of [-24, -40]) { c.beginPath(); c.moveTo(-11, d - 11); c.lineTo(0, d); c.lineTo(11, d - 11); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); c.lineWidth = 4.5; c.strokeStyle = '#fff'; c.stroke(); }
    circ(c, 0, -58, 4); fs(c, '#bfefff', 2);
    c.restore();
  }
  c.restore();
  gearShape(c, 0, 0, 20, 10, 0.2, '#e0b04e');
  frostCrystalGem(c, 0, 0, t, 0.55);
}

// ============================================================
// FROSTGEAR PEAK IN 3D — three.js dioramas for every scene.
// The 2D painters above stay as the fallback (no WebGL / R3.off).
// Gameplay data is untouched: this block only adds set3d / env3d /
// tick3d / over2d to scenes and model3d to actors, hazards, crates
// and platforms.
// ============================================================
const FC = {
  snow: '#f2f6ff', snowSh: '#d4e0f4', snowBlue: '#b9cbe8', ice: '#c4ecff', iceDk: '#7cbfe8',
  pine: '#2e5d5a', pineDk: '#21474a', pineLt: '#3d7369', trunk: '#5e3f2c',
  log: '#9c5c35', logDk: '#6c3d22', logEnd: '#d9a56a', plank: '#b98352', plankDk: '#7a4a2a',
  stone: '#9a93a8', stoneDk: '#6c6780', roof: '#9a3f36', roofBlue: '#4b6a8e', barn: '#b8463e',
  brass: '#d6a548', copper: '#c27c3a', iron: '#454c66', steel: '#8b97b2', steelDk: '#5a6683',
  warm: '#ffc870', red: '#e0503f', ink: '#2a2440', cream: '#f4ead8', teal: '#62c6c9', pink: '#ff7fb6',
  rock: '#7d88a6', rockDk: '#5b6684', gold: '#f0c04a',
};
const frost3Clear = () => F('frost_clear');
const frost3On = () => typeof r3Active === 'function' && r3Active();

// ---------- environments ----------
const FROST_ENV_DUSK = {
  sky: ['#16224a', '#2b437c', '#5d79b4', '#b9a9cc'], ground: '#c8d4ee',
  fog: ['#6f84b8', 1700, 8200], sun: ['#ffd2a8', 1.45, [-0.55, 0.62, 0.6]], hemi: ['#93aaea', '#4d5a86', 1.15],
  env: 0.5, exposure: 1.0, bloom: [0.62, 0.62, 0.82],
  grade: { sat: 1.1, con: 1.06, vig: 0.38, warm: [1.07, 1.0, 0.94], cool: [0.9, 0.96, 1.12] },
};
const FROST_ENV_CLEAR = {
  sky: ['#2a78d6', '#6cb4f0', '#cfe8ff', '#fff1dc'], ground: '#eef4ff',
  fog: ['#bcd6f4', 2600, 11000], sun: ['#fff0d8', 2.3, [-0.5, 0.78, 0.55]], hemi: ['#cfe4ff', '#8ea2c6', 0.95],
  env: 0.45, exposure: 0.88, bloom: [0.22, 0.45, 0.96],
  grade: { sat: 1.12, con: 1.05, vig: 0.28, warm: [1.04, 1.0, 0.97], cool: [0.94, 0.98, 1.06] },
};
Object.defineProperty(ISLANDS.frost, 'env3d', { configurable: true, enumerable: true, get() { return frost3Clear() ? FROST_ENV_CLEAR : FROST_ENV_DUSK; } });

// ---------- shared materials ----------
let _frost3IceMat = null, _frost3IceGlow = null;
function frost3IceMat() {
  if (_frost3IceMat) return _frost3IceMat;
  const T3 = THREE;
  _frost3IceMat = new T3.MeshStandardMaterial({ color: new T3.Color('#cdefff'), roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.78, emissive: new T3.Color('#5aaee6'), emissiveIntensity: 0.28, envMapIntensity: 1.6 });
  return _frost3IceMat;
}
function frost3IceGlowMat() {
  if (_frost3IceGlow) return _frost3IceGlow;
  const T3 = THREE;
  _frost3IceGlow = new T3.MeshStandardMaterial({ color: new T3.Color('#bdf0ff'), roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.86, emissive: new T3.Color('#7fd8ff'), emissiveIntensity: 1.25 });
  return _frost3IceGlow;
}
// merge a list of geometries (game-px, world axes) into one mesh
function frost3Merged(K, geos, mat, o = {}) {
  const T3 = K.T;
  const list = geos.map((g) => { const n = g.index ? g.toNonIndexed() : g; for (const a of Object.keys(n.attributes)) if (!['position', 'normal', 'uv'].includes(a)) n.deleteAttribute(a); if (!n.attributes.uv) n.setAttribute('uv', new T3.Float32BufferAttribute(new Float32Array(n.attributes.position.count * 2), 2)); return n; });
  const g = T3.BufferGeometryUtils.mergeGeometries(list, false);
  const m = new T3.Mesh(g, mat); m.castShadow = o.cast ?? false; m.receiveShadow = o.recv ?? true;
  if (o.dynamic) m.userData.dynamic = true;
  K.add(m, o); return m;
}
// a row of translucent icicles hanging from game y between x1..x2 at depth z
function frost3Icicles(K, x1, x2, y, z, o = {}) {
  const T3 = K.T, gs = [], step = o.step || 13, len = o.len || 22, seed = o.seed || 0;
  for (let x = x1; x <= x2; x += step * (0.7 + M3.hsh(x * 0.37 + seed) * 0.6)) {
    const L = len * (0.35 + M3.hsh(x * 1.7 + seed) * 0.95), r = (o.r || 3.6) * (0.75 + M3.hsh(x + seed) * 0.5);
    const g = new T3.ConeGeometry(r, L, 5); g.rotateX(Math.PI); g.translate(x, -(y + L / 2), z + (M3.hsh(x * 3 + seed) - 0.5) * (o.dz || 0));
    gs.push(g);
  }
  if (!gs.length) return null;
  return frost3Merged(K, gs, o.glow ? frost3IceGlowMat() : frost3IceMat(), o);
}
// soft snow mounds (squashed icospheres) — a drift along x1..x2 at depth z
function frost3Drift(K, x1, x2, y, z, o = {}) {
  const n = Math.max(1, Math.round((x2 - x1) / (o.gap || 70))), seed = o.seed || x1;
  for (let i = 0; i < n; i++) {
    const x = x1 + (i + 0.5) * (x2 - x1) / n + (M3.hsh(i + seed) - 0.5) * 30, r = (o.r || 40) * (0.7 + M3.hsh(i * 3 + seed) * 0.6);
    K.sphere({ x, y: y + r * (o.sink ?? 0.55), z: z + (M3.hsh(i * 7 + seed) - 0.5) * (o.dz || 40), r, sx: 1.6, sy: o.sy || 0.62, sz: 1.1, col: i % 3 ? FC.snow : FC.snowSh, ico: 2, rough: 0.9, cast: o.cast ?? false });
  }
}
// a snowy pine. x,y = foot (game coords), h = height
function frost3Pine(K, x, y, z, h = 200, o = {}) {
  const g = K.group({ x, y, z, s: h / 200, ry: M3.hsh(x + z) * 3 });
  K.into(g, () => {
    K.cyl({ x: 0, y: 0, r: 8, rt: 5, h: 40, col: FC.trunk, seg: 6, cast: o.cast });
    const tiers = 4;
    for (let i = 0; i < tiers; i++) {
      const by = -26 - i * 38, rb = 62 - i * 12, th = 66 - i * 6;
      K.cyl({ x: 0, y: by, rt: 0, rb, h: th, seg: 8, col: i % 2 ? FC.pine : FC.pineDk, flat: true, cast: o.cast });
      K.cyl({ x: 0, y: by - th * 0.42, rt: 0, rb: rb * 0.66, h: th * 0.6, seg: 8, col: FC.snow, flat: true, cast: false });
    }
  });
  return g;
}
// a rocky peak range at depth z (low-poly cones with snow caps)
function frost3Range(K, o) {
  const g = K.group({ x: 0, y: o.y ?? 470, z: o.z });
  const n = o.n || 8, seed = o.seed || 1, col = o.col || '#6d80b0', snowCol = o.snowCol || '#e8eefc';
  K.into(g, () => {
    for (let i = 0; i < n; i++) {
      const x = o.x1 + (o.x2 - o.x1) * (i + 0.2 + M3.hsh(i + seed) * 0.6) / n, h = o.hMin + M3.hsh(i * 7 + seed) * (o.hMax - o.hMin), r = h * (o.wide || 0.7), ry = M3.hsh(i * 3 + seed) * 3;
      K.cyl({ x, y: 0, rt: 0, rb: r, h, seg: 6, col, flat: true, rough: 1, cast: false, recv: false, ry });
      K.cyl({ x: x + r * 0.45, y: 0, rt: 0, rb: r * 0.7, h: h * 0.62, seg: 5, col, flat: true, rough: 1, cast: false, recv: false, ry: ry + 1 });
      const sh = h * 0.36; K.cyl({ x, y: -h + sh - 1, rt: 0, rb: r * 0.37, h: sh + 1, seg: 6, col: snowCol, flat: true, rough: 0.9, cast: false, recv: false, ry });
      const sh2 = h * 0.62 * 0.3; K.cyl({ x: x + r * 0.45, y: -h * 0.62 + sh2 - 1, rt: 0, rb: r * 0.7 * 0.31, h: sh2 + 1, seg: 5, col: snowCol, flat: true, rough: 0.9, cast: false, recv: false, ry: ry + 1 });
    }
  });
  return g;
}
// the summit with the weather station on top (far backdrop)
function frost3Summit(K, x, z, h = 2400) {
  const g = K.group({ x, y: 470, z });
  K.into(g, () => {
    const r = h * 0.55;
    K.cyl({ x: 0, y: 0, rt: 0, rb: r, h, seg: 7, col: '#6a7caa', flat: true, rough: 1, cast: false, recv: false, ry: 0.4 });
    K.cyl({ x: 0, y: -h * 0.58, rt: 0, rb: r * 0.42, h: h * 0.42 + 2, seg: 7, col: '#eef3ff', flat: true, cast: false, recv: false, ry: 0.4 });
    // the station: a tiny brass box with warm windows
    K.box({ x: 0, y: -h + 30, w: 130, h: 70, d: 90, col: FC.stone, cast: false, recv: false });
    K.box({ x: 0, y: -h - 38, w: 150, h: 18, d: 100, col: FC.brass, metal: 0.6, rough: 0.35, cast: false, recv: false });
    for (const k of [-1, 0, 1]) K.box({ x: k * 40, y: -h - 6, w: 20, h: 26, d: 92, col: '#ffcf7a', glow: 3, cast: false, recv: false });
    K.glow({ x: 0, y: -h - 30, z: 60, r: 160, col: '#ffd28a', opacity: 0.5, pulse: 1.3 });
  });
  return g;
}
// aurora ribbons far behind everything (only in the blizzard dusk)
function frost3Aurora(K, cx, w = 12000) {
  const m = K.picture({ x: cx, y: -500, z: -7600, w, h: 2600, res: 0.1, basic: true, fog: false, key: 'frostAurora', draw(c, ww, hh) {
    for (let b = 0; b < 3; b++) {
      const base = hh * (0.42 + b * 0.12), cols = [['rgba(90,255,200,', 'rgba(60,180,255,'], ['rgba(140,120,255,', 'rgba(80,220,255,'], ['rgba(120,255,190,', 'rgba(200,120,255,']][b];
      for (let x = 0; x < ww; x += 2) {
        const u = x / ww, y = base + Math.sin(u * 18 + b * 2) * hh * 0.06 + Math.sin(u * 47 + b) * hh * 0.025, a = 0.5 + 0.5 * Math.sin(u * 31 + b * 5);
        const gr = c.createLinearGradient(0, y - hh * 0.32, 0, y);
        gr.addColorStop(0, cols[0] + '0)'); gr.addColorStop(0.7, cols[1] + (0.18 * a).toFixed(3) + ')'); gr.addColorStop(1, cols[0] + (0.42 * a).toFixed(3) + ')');
        c.fillStyle = gr; c.fillRect(x, y - hh * 0.32, 2.5, hh * 0.32 + 2);
      }
    }
  } });
  m.material.blending = THREE.AdditiveBlending; m.material.depthWrite = false; m.renderOrder = -5;
  K.when(m, () => !frost3Clear());
  const ph = M3.hsh(cx); K.anim((t) => { m.material.opacity = 0.75 + Math.sin(t * 0.4 + ph) * 0.2; });
  return m;
}
// whole outdoor backdrop: sky, moon or sun, aurora, ranges, summit, clouds
function frost3Backdrop(K, sc, o = {}) {
  const w = sc.w, cx = w / 2, cy = (sc.h || 540) - 540;
  K.sun({ x: o.sunX ?? 560, y: (o.sunY ?? 90) + cy, r: frost3Clear() ? 60 : 52, z: -9000, col: frost3Clear() ? '#fff6dc' : '#f4f1ff', halo: frost3Clear() ? '#ffe7b0' : '#b8c8ff' });
  frost3Aurora(K, cx);
  const gy = (o.gy ?? 460) + 10;
  frost3Range(K, { x1: cx - 9000, x2: cx + 9000, z: -7000, y: gy + 300, n: 14, hMin: 1500, hMax: 2600, col: frost3Clear() ? '#8eaad6' : '#55689c', snowCol: frost3Clear() ? '#f4f8ff' : '#c6d2f0', seed: 3, wide: 0.75 });
  if (o.summit !== false) frost3Summit(K, o.summitX ?? cx + 300, -5200, 2500);
  frost3Range(K, { x1: cx - 5200, x2: cx + 5200, z: -3800, y: gy + 120, n: 12, hMin: 700, hMax: 1400, col: frost3Clear() ? '#7a96c4' : '#4f6293', snowCol: frost3Clear() ? '#f6f9ff' : '#d2dcf4', seed: 9, wide: 0.8 });
  // a snowfield running back to the ranges
  K.box({ x: cx, y: gy + 400, w: w + 12000, h: 400, d: 3400, z: -2400, col: frost3Clear() ? '#e6eefc' : '#b6c4e2', rough: 1, cast: false });
  K.hills({ x1: cx - 4000, x2: cx + 4000, y: gy, h: 60, amp: 70, z: -1900, d: 300, col: frost3Clear() ? '#dfe9fa' : '#a9b9dc', seed: 4, freq: 9 });
  K.hills({ x1: cx - 3000, x2: cx + 3000, y: gy, h: 20, amp: 40, z: -1250, d: 260, col: frost3Clear() ? '#eaf1fc' : '#bccbe6', seed: 7, freq: 12 });
  // a far forest band
  for (let i = 0; i < (o.forest ?? 60); i++) {
    const x = cx - 3000 + M3.hsh(i * 1.31 + 2) * 6000, z = -1450 - M3.hsh(i * 2.7) * 500;
    frost3Pine(K, x, gy - 6 + M3.hsh(i * 5) * 8, z, 150 + M3.hsh(i * 9.1) * 150, { cast: false });
  }
  // clouds
  const cc = frost3Clear() ? ['#ffffff', '#e2ecfa'] : ['#7d8fc0', '#5f6fa2'];
  for (let i = 0; i < (o.clouds ?? 7); i++) frost3Cloud(K, { x: cx - 3000 + i * 1000 + M3.hsh(i) * 400, y: cy - 140 - M3.hsh(i * 3) * 220, z: -3000 - M3.hsh(i * 5) * 1200, s: 2.6 + M3.hsh(i * 7) * 1.6, col: cc[0], shade: cc[1], drift: 10 + M3.hsh(i) * 10, span: 6000 });
}
// weather: falling snow (blizzard) and glitter on the ground
function frost3Weather(K, sc, o = {}) {
  // 'fall' motes drop one full span below where they start, so start them a span above the view
  const x1 = -300, x2 = sc.w + 300, span = (sc.h || 540) + 300, top = (o.top ?? -150) - span, bot = o.top ?? -150;
  const per = (x2 - x1) * span * 2 / 1e6;
  K.motes({ kind: 'fall', x1, x2, y1: top, y2: bot, z1: -900, z2: 300, n: Math.round((o.n || 260) * per), size: o.size || 9, col: '#ffffff', opacity: 0.85, when: () => !frost3Clear() });
  K.motes({ kind: 'fall', x1, x2, y1: top, y2: bot, z1: -200, z2: 380, n: Math.round((o.n || 260) * per * 0.2), size: (o.size || 9) * 1.8, col: '#f2f6ff', opacity: 0.55, when: () => !frost3Clear() });
  if (o.glitter !== false) for (const g of sc.grounds) if ((g[3] || sc.ground) === 'snow' || (g[3] || sc.ground) === 'ice') frost3Glitter(K, g[0], g[1], g[2], o.gz1 ?? -620, o.gz2 ?? 300, Math.round((g[1] - g[0]) / 5));
}
// twinkling sparkles lying on a snow surface
function frost3Glitter(K, x1, x2, y, z1, z2, n) {
  const T3 = K.T, pos = new Float32Array(n * 3), seed = new Float32Array(n);
  for (let i = 0; i < n; i++) { pos[i * 3] = x1 + M3.hsh(i * 1.37 + x1) * (x2 - x1); pos[i * 3 + 1] = -y + 1.5; pos[i * 3 + 2] = z1 + M3.hsh(i * 2.91 + 5) * (z2 - z1); seed[i] = M3.hsh(i * 7.7 + 1); }
  const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(pos, 3)); g.setAttribute('seed', new T3.BufferAttribute(seed, 1));
  const m = new T3.ShaderMaterial({ transparent: true, depthWrite: false, blending: T3.AdditiveBlending,
    uniforms: { uTime: R3.time, uSize: { get value() { return 5.5 * (R3.h / H); } } },
    vertexShader: `uniform float uTime, uSize; attribute float seed; varying float vA;
      void main(){ float k = sin(uTime * (1.5 + seed * 3.0) + seed * 60.0); vA = pow(max(0.0, k), 8.0);
        vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = uSize * (0.5 + seed) * (${R3.D.toFixed(1)} / -mv.z); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying float vA; void main(){ vec2 d = gl_PointCoord - 0.5; float c = max(0.0, 1.0 - abs(d.x) * 9.0) * max(0.0, 1.0 - length(d) * 2.0) + max(0.0, 1.0 - abs(d.y) * 9.0) * max(0.0, 1.0 - length(d) * 2.0) + smoothstep(0.25, 0.0, length(d)); gl_FragColor = vec4(vec3(1.0, 0.98, 0.94) * 1.6, min(1.0, c) * vA); }` });
  const pts = new T3.Points(g, m); pts.frustumCulled = false; pts.userData.dynamic = true; K.add(pts); return pts;
}
// warm window: frame, glowing glass with mullions, snowy sill, optional shutters. x,y = bottom centre on facade at z
function frost3Window(K, x, y, z, w = 70, h = 64, o = {}) {
  const g = K.group({ x, y, z });
  K.into(g, () => {
    K.box({ x: 0, y: 0, w: w + 12, h: h + 12, d: 8, col: o.frame || FC.logDk, r: 2 });
    K.box({ x: 0, y: -6, w, h, d: 9, col: o.lit === false ? '#3e5580' : (o.glass || '#ffb458'), glow: o.lit === false ? 0 : (o.glow ?? 1.15), rough: 0.3, cast: false });
    K.box({ x: 0, y: -6, w: 5, h, d: 12, col: o.frame || FC.logDk, cast: false });
    K.box({ x: 0, y: -6 - h / 2 + 2, w, h: 5, d: 12, col: o.frame || FC.logDk, cast: false });
    K.box({ x: 0, y: 4, w: w + 22, h: 8, d: 18, col: o.sill || FC.plank });
    K.sphere({ x: 0, y: -2, z: 4, r: (w + 18) / 2, sx: 1, sy: 0.12, sz: 0.3, col: FC.snow, ico: 2, cast: false });
    if (o.shutters) for (const k of [-1, 1]) K.box({ x: k * (w / 2 + 16), y: -2, w: 20, h: h + 8, d: 5, col: o.shutters, tex: 'planks', tile: 60, r: 2 });
    if (o.curtain) for (const k of [-1, 1]) K.box({ x: k * (w / 2 - 9), y: -8, w: 14, h: h - 6, d: 4, z: 6, col: o.curtain, cast: false, r: 2 });
  });
  return g;
}
// cosy lantern on a bracket (no point light unless o.light)
function frost3Lantern(K, x, y, z, o = {}) {
  const g = K.group({ x, y, z });
  K.into(g, () => {
    K.box({ x: 0, y: 0, w: 16, h: 4, d: 16, col: FC.ink, metal: 0.5, rough: 0.4 });
    K.box({ x: 0, y: -4, w: 12, h: 18, d: 12, col: '#ffd890', glow: 3, cast: false });
    for (const [dx, dz] of [[-7, -7], [7, -7], [-7, 7], [7, 7]]) K.box({ x: dx, y: -4, w: 2, h: 18, d: 2, z: dz, col: FC.ink, metal: 0.5 });
    K.cone({ x: 0, y: -22, r: 12, h: 9, seg: 4, col: FC.ink, metal: 0.5, ry: Math.PI / 4 });
    if (o.snow !== false) K.sphere({ x: 0, y: -29, r: 9, sy: 0.35, col: FC.snow, ico: 1, cast: false });
  });
  K.glow({ x, y: y - 13, z: z + 6, r: o.halo || 46, col: '#ffcf80', opacity: 0.55, pulse: 3 });
  if (o.light) K.light({ x, y: y - 14, z: z + 30, col: '#ffc070', int: o.int || 1.6, dist: o.dist || 320, flicker: true });
  return g;
}
// rising chimney smoke
function frost3Smoke(K, x, y, z, o = {}) {
  K.motes({ kind: 'rise', x1: x - 6, x2: x + 6, y1: y - (o.h || 220), y2: y, z1: z - 6, z2: z + 6, n: o.n || 14, size: o.size || 34, col: o.col || '#c9d2e6', opacity: 0.35, add: false });
}
// a brass gear (dynamic, turning). x,y = centre
function frost3GearGeo(r, teeth, d) {
  return M3.geo(`fgear|${r}|${teeth}|${d}`, () => {
    const T3 = THREE, s = new T3.Shape(), n = teeth * 4, ri = r * 0.82;
    for (let i = 0; i <= n; i++) { const a = (i - 0.5) / n * Math.PI * 2, rr = (i % 4 === 1 || i % 4 === 2) ? r : ri; const px = Math.cos(a) * rr, py = Math.sin(a) * rr; if (i) s.lineTo(px, py); else s.moveTo(px, py); }
    const hole = new T3.Path(); hole.absarc(0, 0, r * 0.18, 0, Math.PI * 2, true); s.holes.push(hole);
    const nw = teeth >= 10 ? 5 : 4;
    for (let k = 0; k < nw; k++) {
      const a0 = k / nw * Math.PI * 2 + 0.22, a1 = (k + 1) / nw * Math.PI * 2 - 0.22, r0 = r * 0.32, r1 = r * 0.64, p = new T3.Path();
      p.moveTo(Math.cos(a0) * r0, Math.sin(a0) * r0); p.absarc(0, 0, r1, a0, a1, false); p.lineTo(Math.cos(a1) * r0, Math.sin(a1) * r0); p.absarc(0, 0, r0, a1, a0, true);
      s.holes.push(p);
    }
    const g = new T3.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: 1.4, bevelThickness: 1.4, bevelSegments: 1, curveSegments: 8 }); g.translate(0, 0, -d / 2);
    return g;
  });
}
function frost3Gear(K, x, y, z, r, o = {}) {
  const teeth = o.teeth || Math.max(8, Math.round(r / 6)), d = o.d || Math.max(8, r * 0.22);
  const g = K.group({ x, y, z, dynamic: o.speed !== 0 });
  const m = new THREE.Mesh(frost3GearGeo(r, teeth, d), M3.std(o.col || FC.brass, { metal: o.metal ?? 0.75, rough: o.rough ?? 0.32 }));
  m.castShadow = o.cast ?? true; m.receiveShadow = true; g.add(m);
  K.into(g, () => { K.cyl({ x: 0, y: d / 2 + 3, r: r * 0.2, h: d + 6, col: o.hub || FC.iron, metal: 0.6, rough: 0.35, rx: Math.PI / 2, cast: false }); });
  if (o.speed !== 0) { const sp = o.speed ?? 0.5, ph = o.ph || 0, on = o.on; K.anim((t, dt) => { if (!on || on()) g.rotation.z += sp * (dt || 0.016); }); g.rotation.z = ph; }
  return g;
}
// golden fish weather vane on a pole. x,y = foot of the pole; s = scale. Each one swings and its tail spinner turns.
function frost3FishVane(K, x, y, z, s = 1, o = {}) {
  const g = K.group({ x, y, z, s });
  K.into(g, () => {
    K.cyl({ x: 0, y: 0, r: 3.5, h: 70, col: FC.ink, metal: 0.6, rough: 0.4 });
    for (const ry of [0, Math.PI / 2]) K.box({ x: 0, y: -40, w: 40, h: 3, d: 3, col: FC.ink, metal: 0.6, ry });
    K.sphere({ x: 0, y: -70, r: 5, col: FC.gold, metal: 0.85, rough: 0.25 });
  });
  const fish = K.group({ x: 0, y: -82, z: 0, dynamic: true, parent: g });
  const gold = { col: FC.gold, metal: 0.85, rough: 0.22, glow: 0.12, emissive: '#ffb030' };
  K.into(fish, () => {
    K.sphere({ x: 0, y: 0, r: 16, sx: 1.7, sy: 0.85, sz: 0.5, ...gold });
    K.extrude({ pts: [[24, 0], [44, -16], [40, 0], [44, 16]], d: 5, ...gold });
    K.extrude({ pts: [[-6, -12], [6, -24], [12, -12]], d: 3, ...gold });
    K.sphere({ x: -16, y: -3, z: 6, r: 3, col: FC.ink });
    K.sphere({ x: -16, y: -3, z: -6, r: 3, col: FC.ink });
  });
  const ph = M3.hsh(x * 1.3 + (o.seed || 0)) * 6;
  K.anim((t) => { fish.rotation.y = Math.sin(t * 0.9 + ph) * 0.55 + Math.sin(t * 2.3 + ph) * 0.12; fish.rotation.z = Math.sin(t * 1.7 + ph) * 0.05; });
  return g;
}
// snow cap slab along the top of something (rounded, overhanging). x = centre, y = top surface
function frost3Cap(K, x, y, z, w, d, o = {}) {
  return K.box({ x, y: y + 2, w: w + (o.over ?? 10), h: o.h || 12, d: d + (o.over ?? 10), z, col: FC.snow, r: Math.min(6, (o.h || 12) / 2 - 0.1), rough: 0.85, cast: o.cast ?? false });
}
// generic flat text plaque: a board with painted text (picture on a rounded box)
function frost3Plaque(K, x, y, z, w, h, text, o = {}) {
  K.box({ x, y: y + h / 2, z, w, h, d: o.d || 8, col: o.col || '#d9a56a', tex: o.tex === undefined ? 'planks' : o.tex, tile: 90, r: 3 });
  K.picture({ x, y, z: z + (o.d || 8) / 2 + 0.7, w: w - 8, h: h - 6, alpha: true, glow: o.glow, key: 'fplq|' + text + '|' + w + '|' + h + (o.ink || '') + (o.sub || ''), draw(c, ww, hh) {
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = o.ink || '#3a2414';
    const fit = (t, size, font) => { let fs = size; c.font = font(fs); while (fs > 4 && c.measureText(t).width > ww * 0.9) { fs *= 0.93; c.font = font(fs); } return fs; };
    fit(text, o.size || hh * (o.sub ? 0.5 : 0.66), (f) => `800 ${f}px Sniglet, Nunito, sans-serif`); c.fillText(text, ww / 2, o.sub ? hh * 0.36 : hh / 2 + 1);
    if (o.sub) { fit(o.sub, hh * 0.32, (f) => `700 ${f}px Nunito, sans-serif`); c.fillText(o.sub, ww / 2, hh * 0.76); }
  } });
}
// hide the old 2D weather overlay while the 3D view is active
function frost3NoFx(sc) { if (!sc.fx || sc._f3fx) return; const f = sc.fx; sc._f3fx = f; sc.fx = function (c) { if (!frost3On()) f.call(this, c); }; }
const frost3Actor = (sid, name) => SCENES[sid].actors.find((a) => a.name === name);
// smooth turn toward the player (models built facing +x)
function frost3Face(g, a, dt, base = 0.5) {
  // turn toward the camera on the way round (+x model front ends up 3/4 toward the viewer)
  const want = a.facing > 0 ? -base : base - Math.PI;
  const cur = g.rotation.y; g.rotation.y = cur + (want - cur) * Math.min(1, (dt || 0.016) * 6);
}
// Merge the static meshes of a model (or any group) by material, keeping animated
// sub-groups (userData.dynamic) and show/hide groups (K.when / {when}) as separate pieces.
function frost3Bake(root) {
  const condObjs = new Set(R3.conds.map((c) => c[0]));
  const roots = [root];
  root.traverse((o) => { if (o !== root && !o.isMesh && (o.userData.dynamic || condObjs.has(o))) { o.userData.dynamic = true; roots.push(o); } });
  for (const r of roots.reverse()) M3.bake(r);
  return root;
}
// after a set3d: pre-merge every show/hide group so the global bake can't swallow it
function frost3FixConds() {
  frost3DropGhost();
  for (const [o] of R3.conds) if (!o.isMesh && !o.isPoints && !o.isSprite && !o.isLight && !o.userData.dynamic && o.children) { frost3Bake(o); o.userData.dynamic = true; }
    else if (o.isMesh && !o.userData.dynamic) o.userData.dynamic = true;
}
// a puffy cloud merged into two draw calls
function frost3Cloud(K, o) {
  const s = o.s || 1, g = K.group({ x: o.x, y: o.y, z: o.z ?? -2500, s, dynamic: true }), T3 = K.T, lit = [], sh = [];
  for (let i = 0; i < 7; i++) {
    const geo = new T3.IcosahedronGeometry(1, 2), r = 34 + Math.sin(i / 6 * Math.PI) * 22;
    geo.scale(r, r * 0.8, r); geo.translate((i - 3) * 34 + M3.hsh(i + o.x) * 10, Math.sin(i / 6 * Math.PI) * 34 + M3.hsh(i * 3 + o.x) * 16, M3.hsh(i * 9) * 20);
    (i % 3 ? lit : sh).push(geo);
  }
  K.into(g, () => { frost3Merged(K, lit, M3.std(o.col || '#ffffff', { rough: 1 }), { recv: false }); frost3Merged(K, sh, M3.std(o.shade || '#dfe6f4', { rough: 1 }), { recv: false }); });
  const x0 = g.position.x, sp = o.drift ?? 8, span = o.span || 4000; if (sp) K.anim((t) => { g.position.x = x0 + ((t * sp) % span); });
  return g;
}
// ground clutter on snow: dry grass tufts, snow-capped pebbles, footprints. Deterministic per scene.
function frost3SnowDetails(K, x1, x2, y, o = {}) {
  const seed = o.seed || 1, z1 = o.z1 ?? -420, z2 = o.z2 ?? 200, T3 = K.T, tufts = [], rocks = [], caps = [], prints = [];
  for (let x = x1 + 30; x < x2; x += 70 + M3.hsh(x * 0.7 + seed) * 120) {
    const k = M3.hsh(x * 1.3 + seed), z = z1 + M3.hsh(x * 2.1 + seed) * (z2 - z1);
    if (o.skip && o.skip(x, z)) continue;
    if (k < 0.45) for (let j = -2; j <= 2; j++) { const bh = 9 + M3.hsh(x + j) * 13, g = new T3.ConeGeometry(0.9, bh, 3); g.translate(0, bh / 2, 0); g.rotateZ(j * 0.17 + (M3.hsh(x * 3 + j) - 0.5) * 0.5); g.translate(x + j * 5.5, -y, z + (M3.hsh(j + x) - 0.5) * 12); tufts.push(g); }
    else if (k < 0.75) { const r = 6 + M3.hsh(x) * 8, g = new T3.IcosahedronGeometry(r, 0); g.scale(1.3, 0.7, 1); g.translate(x, -y + r * 0.3, z); rocks.push(g); const c = new T3.IcosahedronGeometry(r * 0.8, 1); c.scale(1.2, 0.3, 0.9); c.translate(x, -y + r * 0.75, z); caps.push(c); }
  }
  if (o.prints) for (const [px1, px2, pz] of o.prints) for (let x = px1, i = 0; x < px2; x += 34, i++) { const g = new T3.CylinderGeometry(5, 5, 1, 10); g.scale(1, 1, 0.55); g.translate(x, -y + 0.6, pz + (i % 2) * 12); prints.push(g); }
  if (tufts.length) frost3Merged(K, tufts, M3.std('#b9a878', { rough: 1 }));
  if (rocks.length) frost3Merged(K, rocks, M3.std('#7d7a98', { rough: 0.95, flat: true }), { cast: true });
  if (caps.length) frost3Merged(K, caps, M3.std(FC.snow, { rough: 0.9 }));
  if (prints.length) frost3Merged(K, prints, M3.std('#b4c2e0', { rough: 1 }));
}
// a matte skin over the engine's floor slab (the default metal floor is glossy and blooms under lamps)
function frost3FloorSkin(K, sc, o = {}) {
  const [z1, z2] = sc.floorZ || [-700, 140];
  for (const g of sc.grounds) K.box({ x: (g[0] + g[1]) / 2, y: g[2] + 1.2, w: g[1] - g[0], h: 1.6, d: z2 - z1 - 2, z: (z1 + z2) / 2, col: o.col || '#56617e', tex: o.tex || 'metal', tile: o.tile || 80, metal: o.metal ?? 0.25, rough: o.rough ?? 0.78, cast: false });
}
// the core keeps the previous scene's player avatar in the scene after a rebuild (ghost copy); drop it
function frost3DropGhost() {
  if (R3.player && !R3.avatars.has('player') && R3.player.root && R3.player.root.parent) R3.player.root.parent.remove(R3.player.root);
}
// The core hides every R3.models entry that isn't a live actor, which includes hazard models
// (they never show). Wrap hazard model3d builders with this to force their group visible.
function frost3Hz(build) {
  return (K, h) => {
    const root = K.group({ dynamic: true }); let upd = null;
    K.into(root, () => { upd = build(K, h); });
    return (t, dt, hz) => { if (root.parent) root.parent.visible = true; if (typeof upd === 'function') upd(t, dt, hz); };
  };
}

// ---------- creature and prop models (local coords, origin at the feet, facing +x) ----------
function frost3Penguin(K, a, o = {}) {
  const s = o.s || 1, root = K.group({ s, z: o.z ?? -16 * s }), body = K.group({ parent: root, dynamic: true });
  const blk = { col: '#262a3e', rough: 0.55 }, wht = { col: '#f8f8fb', rough: 0.6 };
  let flL, flR;
  K.into(body, () => {
    K.sphere({ x: 0, y: -30, r: 22, sx: 0.95, sy: 1.25, sz: 0.9, ...blk, ico: 2 });
    K.sphere({ x: 5, y: -27, z: 0, r: 18, sx: 0.85, sy: 1.12, sz: 0.85, ...wht, ico: 2 });
    K.sphere({ x: 2, y: -62, r: 15, ...blk, ico: 2 });
    K.sphere({ x: 8, y: -61, r: 11, sx: 0.8, sz: 0.9, ...wht, ico: 2 });
    K.cone({ x: 22, y: -59, r: 4.5, h: 12, col: '#ff9a3a', rz: -Math.PI / 2 }).position.set(24, 59, 0);
    for (const k of [-1, 1]) { K.sphere({ x: 13, y: -66, z: k * 7, r: 3.6, col: '#fff' }); K.sphere({ x: 15.5, y: -66, z: k * 7.4, r: 2, col: FC.ink }); }
    for (const k of [-1, 1]) K.sphere({ x: 4, y: -2, z: k * 8, r: 7, sx: 1.4, sy: 0.4, col: '#ff9a3a' });
    flL = K.group({ x: -2, y: -44, z: -17, dynamic: true }); flR = K.group({ x: -2, y: -44, z: 17, dynamic: true });
    for (const f of [flL, flR]) K.into(f, () => K.sphere({ x: 0, y: 14, r: 13, sx: 0.4, sy: 1.1, sz: 0.25, ...blk }));
    if (o.cap) { K.cyl({ x: 2, y: -72, r: 12, h: 10, col: o.cap }); K.box({ x: 12, y: -72, w: 12, h: 3, d: 18, col: o.cap }); K.sphere({ x: 2, y: -84, r: 3, col: FC.gold, metal: 0.7 }); }
    if (o.bow) { K.sphere({ x: 15, y: -48, z: -5, r: 5, sx: 0.5, col: o.bow }); K.sphere({ x: 15, y: -48, z: 5, r: 5, sx: 0.5, col: o.bow }); K.sphere({ x: 16, y: -48, r: 2.5, col: o.bow }); }
    if (o.monocle) K.torus({ x: 15.6, y: -66, z: 7.4, r: 4.4, t: 0.9, col: FC.gold, metal: 0.8, ry: Math.PI / 2 });
    if (o.bag) { K.box({ x: -12, y: -14, z: 14, w: 18, h: 16, d: 8, col: '#a0623d', r: 2 }); K.rope({ pts: [[-12, -30, 14], [0, -50, 12], [10, -50, -12]], r: 1.4, col: '#7a4527' }); }
  });
  const ph = M3.hsh(a.x || 1) * 6;
  frost3Bake(root);
  return (t, dt, a2) => {
    const mv = a2.moving, face = mv && a2.wdir ? a2.wdir : (o.face ? o.face(a2) : a2.facing);
    root.rotation.y += ((face > 0 ? -0.45 : 0.45 - Math.PI) - root.rotation.y) * Math.min(1, (dt || 0.016) * 6);
    const w = mv ? 10 : 1.6, amp = mv ? 0.13 : 0.03;
    body.rotation.x = Math.sin(t * w + ph) * amp; body.position.y = Math.abs(Math.sin(t * w + ph)) * (mv ? 3 : 0.6);
    const flap = (o.flap && o.flap(a2)) || (a2.name && typeof isTalking === 'function' && isTalking(a2.name)) ? Math.sin(t * 14) * 0.6 : Math.sin(t * 1.3 + ph) * 0.08;
    flL.rotation.x = 0.15 + Math.max(0, flap); flR.rotation.x = -0.15 - Math.max(0, flap);
  };
}
function frost3Yak(K, a) {
  const root = K.group({ z: -62 }), body = K.group({ parent: root, dynamic: true }), head = K.group({ x: 92, y: -74, parent: body, dynamic: true }), tail = K.group({ x: -70, y: -82, parent: body, dynamic: true });
  const matted = { col: '#6a4630', rough: 0.95, ico: 1, flat: true }, sleek = { col: '#8a5a3a', rough: 0.45, ico: 2 };
  K.into(body, () => {
    for (const st of [{ ...matted, when: () => !F('frost_yak_brushed') }, { ...sleek, when: () => F('frost_yak_brushed') }]) {
      const g = K.group({ when: st.when });
      K.into(g, () => {
        K.sphere({ x: 0, y: -74, r: 60, sx: 1.35, sy: 0.82, sz: 0.85, ...st });
        K.sphere({ x: 38, y: -86, r: 40, sx: 0.9, sy: 0.95, sz: 0.85, ...st });
        for (let i = 0; i < 12; i++) { const ax = -64 + i * 11.5; for (const k of [-1, 1]) K.cone({ x: ax, y: -26, z: k * 40, r: 9, h: 34, seg: 5, col: st.col, flat: st.flat, rx: Math.PI }).position.y = 30; }
        if (st.flat) for (let i = 0; i < 6; i++) K.sphere({ x: -50 + i * 20, y: -112 + (i % 2) * 8, z: (M3.hsh(i) - 0.5) * 40, r: 12, col: '#5a3a26', ico: 0, flat: true });
      });
    }
    for (const [lx, lz] of [[-46, -22], [-40, 22], [36, -22], [42, 22]]) { K.cyl({ x: lx, y: 0, r: 8, rt: 9, h: 40, z: lz, col: '#4a3020' }); K.cyl({ x: lx, y: 0, r: 9, h: 7, z: lz, col: '#2a2020' }); }
    K.sphere({ x: 30, y: -66, z: 0, r: 8, col: '#ffd25a', when: () => F('frost_yak_brushed') });
  });
  K.into(head, () => {
    K.sphere({ x: 10, y: 0, r: 26, sx: 1.1, sy: 0.95, sz: 0.9, col: '#5a3a26', ico: 2 });
    K.sphere({ x: 30, y: 8, r: 15, sx: 0.9, sy: 0.75, col: '#c79a7a', ico: 2 });
    for (const k of [-1, 1]) { K.sphere({ x: 38, y: 6, z: k * 5, r: 2.5, col: '#3a2418' }); K.sphere({ x: 18, y: -8, z: k * 16, r: 4.2, col: '#fff' }); K.sphere({ x: 21, y: -8, z: k * 16.5, r: 2.4, col: FC.ink }); }
    for (const k of [-1, 1]) { const h = K.torus({ x: 2, y: -18, z: k * 20, r: 16, t: 4.5, arc: Math.PI * 0.8, col: '#f0e6d0', rough: 0.4 }); h.rotation.set(0, 0, 0.6); h.rotation.x = k * 0.3; }
    K.sphere({ x: -2, y: -20, r: 16, sx: 1.2, sy: 0.6, col: '#4a2e1e', ico: 1, flat: true });
    K.sphere({ x: 2, y: -26, z: 0, r: 6, col: '#ff8fb8', when: () => F('frost_yak_brushed') });
  });
  K.into(tail, () => { K.cyl({ x: 0, y: 0, r: 4, h: 30, col: '#4a2e1e' }); K.sphere({ x: 0, y: 4, r: 9, sy: 1.6, col: '#4a2e1e', ico: 1 }); });
  frost3Bake(root);
  return (t, dt, a2) => {
    frost3Face(root, a2, dt, 0.6);
    body.scale.y = 1 + Math.sin(t * 1.6) * 0.012;
    head.rotation.z = Math.sin(t * 0.9) * 0.08 - 0.05; head.position.y = 74 + Math.sin(t * 1.6) * 1.5;
    tail.rotation.z = Math.sin(t * 3.1) * 0.35;
  };
}
function frost3Snowman(K, a) {
  const root = K.group({ z: -50 }), top = K.group({ parent: root, dynamic: true });
  K.into(root, () => {
    K.sphere({ x: 0, y: -40, r: 46, sy: 0.92, col: FC.snow, ico: 2, rough: 0.9 });
    K.sphere({ x: 0, y: -104, r: 34, col: FC.snow, ico: 2, rough: 0.9 });
    for (const y of [-92, -112, -60]) K.sphere({ x: 0, y, z: y < -100 ? 33 : y < -80 ? 33 : 44, r: 4.5, col: '#2a2430' });
    K.torus({ x: 0, y: -132, r: 24, t: 7, col: FC.teal, rx: Math.PI / 2 + 0.25, rough: 0.8 });
    K.box({ x: 12, y: -100, z: 24, w: 10, h: 30, d: 5, col: FC.teal, rz: 0.2 });
    for (const k of [-1, 1]) { const arm = K.cyl({ x: k * 40, y: -104, r: 2.6, h: 56, col: '#6a4a30' }); arm.rotation.z = k * 1.0; arm.position.set(k * 50, 110, 0); }
  });
  K.into(top, () => {
    K.sphere({ x: 0, y: -162, r: 25, col: FC.snow, ico: 2, rough: 0.9 });
    K.cone({ x: 0, y: -160, z: 34, r: 5, h: 22, col: '#7a4a2a', rx: Math.PI / 2 }).position.set(0, 160, 34);
    for (const k of [-1, 1]) K.sphere({ x: k * 9, y: -168, z: 21, r: 3.2, col: '#2a2430' });
    for (let i = 0; i < 5; i++) K.sphere({ x: -10 + i * 5, y: -152 + Math.abs(i - 2) * -1.5, z: 22, r: 1.8, col: '#2a2430' });
    for (const k of [-1, 1]) K.box({ x: k * 9, y: -176, z: 20, w: 10, h: 2.5, d: 2, col: '#2a2430', rz: k * 0.35 });
    const hat = K.group({ when: () => F('frost_snowman_done') });
    K.into(hat, () => { K.cyl({ x: 0, y: -182, r: 30, h: 4, col: '#2a2440', rough: 0.5 }); K.cyl({ x: 0, y: -186, r: 18, h: 40, col: '#2a2440', rough: 0.5 }); K.cyl({ x: 0, y: -186, r: 18.6, h: 8, col: FC.red }); });
  });
  frost3Bake(root);
  return (t) => { top.rotation.z = Math.sin(t * 0.8) * 0.02; top.rotation.y = Math.sin(t * 0.5) * 0.15; };
}
// the island airship that takes you home: a striped fish balloon with a wicker basket
function frost3Kitefish(K, a) {
  const root = K.group({ z: -72, dynamic: true }), loon = K.group({ x: 0, y: -150, parent: root, dynamic: true });
  const tex = M3.canvasTex('frostKiteStripes', 256, 128, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#ffc94a' : '#ff7a3a'; c.fillRect(i * w / 8, 0, w / 8 + 1, h); } c.fillStyle = 'rgba(255,255,255,.15)'; c.fillRect(0, h * 0.15, w, h * 0.12); });
  const stripes = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55 });
  K.into(loon, () => {
    const b = K.sphere({ x: 0, y: 0, r: 70, sx: 1.45, sy: 0.82, sz: 0.82, mat: stripes, seg: 28 }); b.rotation.y = 0;
    K.extrude({ pts: [[96, 0], [150, -46], [138, 0], [150, 46]], d: 12, col: '#ff7a3a', rough: 0.6 });
    K.extrude({ pts: [[-10, -52], [20, -84], [40, -50]], d: 6, col: '#ff7a3a' });
    K.extrude({ pts: [[0, 50], [24, 74], [40, 48]], d: 6, col: '#ff7a3a' });
    for (const k of [-1, 1]) { K.sphere({ x: -70, y: -10, z: k * 44, r: 13, col: '#fff' }); K.sphere({ x: -76, y: -10, z: k * 52, r: 7, col: FC.ink }); }
    K.torus({ x: -96, y: 12, r: 9, t: 2.5, arc: Math.PI, col: '#a0402a', ry: Math.PI / 2, rz: Math.PI });
  });
  K.into(root, () => {
    K.lathe({ x: 0, y: 26, pts: [[0, 0], [40, 0], [46, -34], [44, -40], [0, -40]], col: '#b98352', tex: 'fabric', seg: 20 });
    K.torus({ x: 0, y: -14, r: 45, t: 3, col: '#7a4a2a', rx: Math.PI / 2 });
    for (const [dx, dz] of [[-34, -20], [34, -20], [-34, 20], [34, 20]]) K.rope({ pts: [[dx, -14, dz], [dx * 1.2, -60, dz * 1.4], [dx * 1.3, -96, dz * 1.6]], r: 1.4, col: '#7a5a3a' });
    K.box({ x: 0, y: 8, w: 30, h: 22, d: 30, z: 20, col: '#7a5ac8', r: 4 });
  });
  frost3Bake(root);
  return (t) => { loon.position.y = 150 + Math.sin(t * 1.6) * 6; loon.rotation.z = Math.sin(t * 0.9) * 0.04; root.rotation.y = Math.sin(t * 0.4) * 0.12; };
}
// Flurry the snow imp. mood(): 'smug'|'sad'|'happy'|'hurt'; o.crystal(): holding Nimbus's crystal; o.scarf()
function frost3FlurryFace(K, mood) {
  return K.picture({ x: 0, y: 2, z: 23.2, w: 44, h: 36, alpha: true, key: 'flurryFace|' + mood, draw(c, w, h) {
    c.translate(w / 2, h / 2); c.lineCap = 'round'; c.lineJoin = 'round';
    if (mood === 'hurt') { for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 9 - 4, -7); c.lineTo(k * 9 + 4, 1); c.moveTo(k * 9 + 4, -7); c.lineTo(k * 9 - 4, 1); c.lineWidth = 2.6; c.strokeStyle = FC.ink; c.stroke(); } c.beginPath(); c.ellipse(0, 9, 5, 4, 0, 0, 6.3); c.fillStyle = '#4a3a6a'; c.fill(); return; }
    for (const k of [-1, 1]) {
      c.beginPath(); c.ellipse(k * 9, -3, 6.5, mood === 'sad' ? 6 : 7.5, 0, 0, 6.3); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = FC.ink; c.stroke();
      c.beginPath(); c.arc(k * 9 + 1.5, -2 + (mood === 'sad' ? 1 : 0), 3.4, 0, 6.3); c.fillStyle = mood === 'sad' ? '#3a6ab0' : FC.ink; c.fill();
      c.beginPath(); c.arc(k * 9 + 2.5, -3.6, 1.2, 0, 6.3); c.fillStyle = '#fff'; c.fill();
      c.beginPath(); if (mood === 'smug') { c.moveTo(k * 4, -12); c.lineTo(k * 15, -13); } else if (mood === 'sad') { c.moveTo(k * 4, -13); c.lineTo(k * 14, -10); } else { c.moveTo(k * 4, -14); c.quadraticCurveTo(k * 9, -17, k * 14, -14); }
      c.lineWidth = 2.2; c.strokeStyle = FC.ink; c.stroke();
    }
    c.beginPath();
    if (mood === 'smug') { c.moveTo(-9, 8); c.quadraticCurveTo(2, 17, 11, 6); c.lineWidth = 2.4; c.strokeStyle = FC.ink; c.stroke(); }
    else if (mood === 'sad') { c.moveTo(-7, 13); c.quadraticCurveTo(0, 7, 7, 13); c.lineWidth = 2.4; c.strokeStyle = FC.ink; c.stroke(); c.fillStyle = '#7fd0ff'; c.beginPath(); c.ellipse(-12, 6, 2, 3, 0, 0, 6.3); c.fill(); }
    else { c.moveTo(-9, 7); c.quadraticCurveTo(0, 19, 9, 7); c.closePath(); c.fillStyle = '#4a3a6a'; c.fill(); }
    c.fillStyle = 'rgba(255,140,190,.55)'; c.beginPath(); c.ellipse(-15, 6, 4, 2.5, 0, 0, 6.3); c.fill(); c.beginPath(); c.ellipse(15, 6, 4, 2.5, 0, 0, 6.3); c.fill();
  } });
}
function frost3Flurry(K, o = {}) {
  const root = K.group({ z: o.z ?? -12, dynamic: true }), bob = K.group({ parent: root, dynamic: true }), skirt = K.group({ y: 18, parent: bob, dynamic: true }), face = K.group({ parent: bob, dynamic: true });
  const icy = { col: '#c8ecff', rough: 0.25, metal: 0.05, glow: 0.35, emissive: '#7fcfff' };
  const arms = [];
  K.into(bob, () => {
    K.sphere({ x: 0, y: 0, r: 24, ...icy, ico: 2 });
    K.sphere({ x: -8, y: -11, z: 14, r: 7, sx: 1.2, sy: 0.6, col: '#ffffff', glow: 0.6, cast: false });
    for (const k of [-1, 1]) { const h = K.cone({ x: 0, y: 0, r: 6, h: 26, col: '#e9fbff', rough: 0.15, glow: 0.4, emissive: '#9fe0ff', seg: 6 }); h.position.set(k * 13, 30, 0); h.rotation.z = -k * 0.45; }
    for (const k of [-1, 1]) { const g = K.group({ x: k * 22, y: 2, dynamic: true }); K.into(g, () => K.sphere({ x: k * 7, y: 0, r: 7, sx: 1.4, sy: 0.85, col: '#dff3ff', glow: 0.3, emissive: '#7fcfff' })); arms.push([g, k]); }
    const sc = K.group({ when: () => !!(o.scarf && o.scarf()) });
    K.into(sc, () => { K.torus({ x: 0, y: 12, r: 21.5, t: 5.5, col: FC.teal, rx: Math.PI / 2 }); K.box({ x: 12, y: 36, z: 20, w: 8, h: 20, d: 5, col: FC.teal, rz: 0.2 }); });
    const cr = K.group({ y: -64, dynamic: true, when: () => !!(o.crystal && o.crystal()) });
    K.into(cr, () => { const m = K.sphere({ x: 0, y: 0, r: 11, sy: 1.6, ico: 0, flat: true, mat: frost3IceGlowMat() }); m.castShadow = false; K.glow({ x: 0, y: 0, r: 34, col: '#9fe8ff', opacity: 0.8, pulse: 4 }); });
    K.anim((t) => { cr.rotation.y = t * 2; });
  });
  K.into(skirt, () => { for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; K.sphere({ x: Math.cos(a) * 20, y: 0, z: Math.sin(a) * 20, r: 11, col: '#eef8ff', glow: 0.25, emissive: '#bfe6ff', ico: 1 }); } });
  const faces = {};
  K.into(face, () => { for (const m of ['smug', 'sad', 'happy', 'hurt']) faces[m] = frost3FlurryFace(K, m); });
  K.into(root, () => K.glow({ x: 0, y: 4, r: 80, col: '#bfeaff', opacity: 0.45, pulse: 2 }));
  frost3Bake(root);
  return (t, dt, face_ = 1) => {
    const mood = o.mood ? o.mood() : 'smug';
    for (const m in faces) faces[m].visible = m === mood;
    bob.position.y = mood === 'hurt' ? 0 : -Math.sin(t * 4) * 4;
    bob.rotation.z = mood === 'hurt' ? Math.sin(t * 30) * 0.25 : Math.sin(t * 1.3) * 0.06;
    skirt.rotation.y = t * 1.5;
    root.rotation.y += ((face_ > 0 ? 0.35 : -0.35) - root.rotation.y) * Math.min(1, (dt || 0.016) * 5);
    for (const [g, k] of arms) g.rotation.z = (mood === 'smug' ? Math.sin(t * 6 + k) * 0.4 : mood === 'happy' ? Math.sin(t * 9 + k) * 0.6 : 0.5 * k) + k * 0.3;
  };
}
function frost3HayBale(K, cr) {
  const w = cr.w, h = cr.h;
  K.box({ x: 0, y: 0, w, h, d: w + 6, col: '#e6c25a', tex: 'grass', tile: 40, r: 6 });
  for (const k of [-1, 1]) K.box({ x: k * w * 0.26, y: 0.5, w: 4, h: h + 1, d: w + 8, col: '#9a6a3a', cast: false });
  for (let i = 0; i < 6; i++) { const s = K.box({ x: -w / 2 + 6 + i * 10, y: -h + 2, w: 2, h: 10, d: 2, z: w / 2 - 4 - (i % 3) * 18, col: '#f0d070', cast: false }); s.rotation.z = (M3.hsh(i) - 0.5) * 1.4; }
  K.sphere({ x: 0, y: -h - 2, r: w * 0.5, sx: 1, sy: 0.16, sz: 1, col: FC.snow, cast: false });
}

// ---------- building helpers ----------
// a snow (or other) blanket along a polyline top surface: pts [[x,y],...] left→right, thickness th
function frost3Band(K, pts, th, z, d, o = {}) {
  const poly = pts.map(([x, y]) => [x, y - th]).concat(pts.slice().reverse().map(([x, y]) => [x, y + (o.under || 0)]));
  return K.extrude({ pts: poly, d, z, col: o.col || FC.snow, rough: o.rough ?? 0.85, cast: o.cast ?? false, bevel: o.bevel ?? 2, tex: o.tex, tile: o.tile });
}
// a sloped roof slab between two points (game coords), thickness th, depth d, centred on z
function frost3Slab(K, x1, y1, x2, y2, th, d, z, o = {}) {
  const len = Math.hypot(x2 - x1, y2 - y1), ang = Math.atan2(y1 - y2, x2 - x1);
  const m = K.box({ x: 0, y: 0, w: len, h: th, d, z: 0, col: o.col, tex: o.tex, tile: o.tile || 70, r: o.r, rough: o.rough, cast: o.cast, metal: o.metal });
  const nx = -Math.sin(ang), ny = Math.cos(ang), off = o.off || 0;
  m.position.set((x1 + x2) / 2 + nx * off, -(y1 + y2) / 2 + ny * off, z); m.rotation.z = ang;
  return m;
}
// a log wall face: stacked logs along x at front depth z, from y1 (top) to y2 (bottom)
function frost3Logs(K, x1, x2, y1, y2, z, o = {}) {
  const r = o.r || 10, gs = [], T3 = K.T;
  for (let y = y2 - r, i = 0; y > y1 + r * 0.5; y -= r * 1.9, i++) {
    const g = new T3.CylinderGeometry(r, r, x2 - x1 + (i % 2 ? 24 : 12), 10); g.rotateZ(Math.PI / 2); g.translate((x1 + x2) / 2 + (i % 2 ? 0 : 6), -y, z); gs.push(g);
    if (o.ends) for (const ex of [x1 - 8, x2 + 8]) { const e = new T3.CylinderGeometry(r * 0.96, r * 0.96, 10, 10); e.rotateX(Math.PI / 2); e.translate(ex + (i % 2 ? (ex < x1 ? -6 : 6) : 0), -y, z + 6); o.ends.push(e); }
  }
  return frost3Merged(K, gs, M3.std(o.col || FC.log, { tex: 'bark', rough: 0.85 }), { cast: true });
}
function frost3Chimney(K, px, ry, z) {
  K.box({ x: px, y: ry + 24, w: 36, h: 86, d: 36, z, col: FC.stone, tex: 'stone', tile: 50 });
  K.box({ x: px, y: ry - 60, w: 46, h: 12, d: 46, z, col: FC.stoneDk, r: 2 });
  frost3Cap(K, px, ry - 72, z, 44, 44, { h: 10, over: 4 });
  // exactly one clay chimney pot on each chimney
  K.lathe({ x: px, y: ry - 70, z, pts: [[0, 0], [12, 0], [10, -6], [9, -20], [13, -22], [13, -28], [8, -28], [7, -24], [0, -24]], col: '#c8694a', rough: 0.7, seg: 18 });
  K.cyl({ x: px, y: ry - 94, z, r: 7, h: 1, col: '#2a1a1a', cast: false });
  K.glow({ x: px, y: ry - 104, z: z + 10, r: 26, col: '#ffb070', opacity: 0.35, pulse: 5 });
  frost3Smoke(K, px, ry - 100, z, { h: 260, n: 12, size: 30 });
}
function frost3DistantCabin(K, x, y, z, s = 1) {
  const g = K.group({ x, y, z, s });
  K.into(g, () => {
    K.box({ x: 0, y: 0, w: 120, h: 70, d: 90, col: '#7a5a50', cast: false });
    K.roof({ x: 0, y: -70, w: 120, h: 50, d: 90, col: FC.snow, tex: 'plain', over: 12, cast: false });
    K.box({ x: -26, y: -22, w: 24, h: 26, d: 92, col: '#ffcf7a', glow: 2.6, cast: false });
    K.box({ x: 24, y: -22, w: 24, h: 26, d: 92, col: '#ffcf7a', glow: 2.6, cast: false });
    K.box({ x: 36, y: -104, w: 16, h: 30, d: 16, col: FC.stoneDk, cast: false });
  });
  K.glow({ x, y: y - 26 * s, z: z + 60, r: 70 * s, col: '#ffc070', opacity: 0.4, pulse: 2 });
}

// ============================================================
// BASE CAMP in 3D
// ============================================================
function frost3Lodge(K) {
  const X = 920, FR = -30, Z = -150, D = 240;
  // stone plinth and the log body
  K.box({ x: X, y: 462, w: 420, h: 30, d: D + 16, z: Z, col: FC.stone, tex: 'stone', tile: 60, r: 3 });
  K.box({ x: X, y: 434, w: 400, h: 186, d: D, z: Z, col: FC.logDk, tex: 'bark', tile: 90 });
  const ends = []; frost3Logs(K, 720, 1120, 252, 434, FR, { r: 10, ends });
  frost3Merged(K, ends, M3.std(FC.logEnd, { rough: 0.8 }), { cast: true });
  // gable: planked triangle with the sign
  K.extrude({ pts: [[716, 252], [1124, 252], [X, 132]], d: 14, z: FR + 2, col: '#b9874e', tex: 'planks', tile: 60 });
  K.box({ x: X, y: 258, w: 430, h: 14, d: 22, z: FR + 6, col: FC.logDk, tex: 'planks', tile: 80 });
  frost3Icicles(K, 712, 1128, 258, FR + 14, { len: 26, step: 12, seed: 3 });
  frost3Plaque(K, X, 200, FR + 12, 214, 40, 'The Toasty Mitten', { col: '#f4d9a0', ink: '#7a2a20', tex: null });
  // roof slabs (red shingles) under a fat blanket of snow
  for (const k of [-1, 1]) {
    const ex = X + k * 236, ey = 262;
    frost3Slab(K, k < 0 ? ex : X, k < 0 ? ey : 126, k < 0 ? X : ex, k < 0 ? 126 : ey, 16, D + 56, Z, { col: FC.roof, tex: 'shingle', tile: 60 });
    frost3Slab(K, k < 0 ? ex + 6 : X, k < 0 ? ey - 4 : 126, k < 0 ? X : ex - 6, k < 0 ? 126 : ey - 4, 14, D + 44, Z + 4, { col: FC.snow, off: 13, r: 6, rough: 0.85 });
  }
  K.cyl({ x: X, y: 104, r: 15, h: D + 50, z: Z + 4, col: FC.snow, rx: Math.PI / 2, seg: 12 }).position.set(X, -116, Z + 4);
  // exactly three chimneys, each topped with one clay pot (the cocoa recipe counts them)
  for (const px of [800, 930, 1050]) { const ry = 130 + Math.abs(px - 920) / 240 * 130; frost3Chimney(K, px, ry, Z + 30); }
  // windows, door, porch
  frost3Window(K, 794, 372, FR + 10, 80, 66, { shutters: '#3f8a62', curtain: '#c0403a', frame: '#5a321c' });
  frost3Window(K, 1046, 372, FR + 10, 80, 66, { shutters: '#3f8a62', curtain: '#c0403a', frame: '#5a321c' });
  for (const wx of [794, 1046]) { K.box({ x: wx, y: 392, w: 96, h: 14, d: 20, z: FR + 14, col: '#7a4a2a', tex: 'planks' }); frost3Drift(K, wx - 40, wx + 40, 380, FR + 16, { r: 10, gap: 22, sy: 0.5 }); }
  K.box({ x: X, y: 460, w: 92, h: 120, d: 10, z: FR + 6, col: '#5a321c', r: 3 });
  K.box({ x: X, y: 460, w: 66, h: 106, d: 12, z: FR + 8, col: '#3f8a62', tex: 'planks', tile: 40, r: 3 });
  for (const yy of [430, 380]) K.box({ x: X, y: yy, w: 66, h: 5, d: 14, z: FR + 9, col: FC.ink, metal: 0.4 });
  K.torus({ x: X, y: 392, z: FR + 18, r: 16, t: 5, col: '#2f7a4a', rough: 0.9 });
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; K.sphere({ x: X + Math.cos(a) * 16, y: 392 + Math.sin(a) * 16, z: FR + 22, r: 2.6, col: FC.red, cast: false }); }
  K.sphere({ x: X + 24, y: 408, z: FR + 16, r: 4, col: FC.brass, metal: 0.8, rough: 0.3 });
  K.box({ x: X, y: 461, w: 190, h: 8, d: 52, z: FR + 20, col: FC.plank, tex: 'planks', tile: 60 });
  for (const px of [846, 994]) { K.cyl({ x: px, y: 460, r: 6, h: 142, z: -40, col: FC.logDk, tex: 'bark' }); }
  frost3Lantern(K, 866, 362, FR + 16); frost3Lantern(K, 974, 362, FR + 16);
  K.light({ x: X, y: 380, z: 110, col: '#ffbe6a', int: 1.5, dist: 420, flicker: true });
  // bench, skis, woodpile under a lean-to
  K.box({ x: 1010, y: 438, w: 70, h: 8, d: 26, z: FR + 30, col: FC.plank, tex: 'planks' });
  for (const bx of [984, 1036]) K.box({ x: bx, y: 460, w: 6, h: 22, d: 22, z: FR + 30, col: FC.plankDk });
  frost3Cap(K, 1010, 430, FR + 30, 70, 26, { h: 8, over: 2 });
  for (const [sx, col] of [[1090, '#e0503f'], [1102, '#4a7bd8']]) K.box({ x: sx, y: 460, w: 6, h: 150, d: 4, z: FR + 24, col, rz: -0.12, r: 2 });
  K.box({ x: 1166, y: 330, w: 92, h: 8, d: 70, z: -70, col: FC.plankDk, tex: 'planks', rz: -0.15 });
  frost3Cap(K, 1166, 322, -70, 92, 70, { h: 9 });
  for (const px of [1126, 1206]) K.cyl({ x: px, y: 460, r: 4, h: 130, z: -40, col: FC.logDk });
  for (let r = 0; r < 4; r++) for (let i = 0; i < 4 - (r === 3 ? 1 : 0); i++) {
    const lg = K.cyl({ x: 1136 + i * 19 + (r % 2) * 9, y: 0, r: 9, h: 60, z: -60, col: FC.log, tex: 'bark', rx: Math.PI / 2 });
    lg.position.y = -(452 - r * 17);
  }
  const ends2 = []; const T3 = K.T;
  for (let r = 0; r < 4; r++) for (let i = 0; i < 4 - (r === 3 ? 1 : 0); i++) { const e = new T3.CylinderGeometry(8.4, 8.4, 2, 10); e.rotateX(Math.PI / 2); e.translate(1136 + i * 19 + (r % 2) * 9, -(452 - r * 17), -29); ends2.push(e); }
  frost3Merged(K, ends2, M3.std(FC.logEnd, { rough: 0.8 }));
}
function frost3GearShop(K) {
  const X = 1550, Z = -160, FR = -40, D = 270;
  K.box({ x: X, y: 462, w: 360, h: 18, d: D, z: Z, col: FC.stone, tex: 'stone', tile: 60 });
  K.extrude({ pts: [[1388, 462], [X, 168], [1712, 462]], d: D - 20, z: Z, col: '#8a6a4a', tex: 'planks', tile: 60 });
  K.extrude({ pts: [[1404, 460], [X, 192], [1696, 460]], d: 12, z: FR, col: '#e3c184', tex: 'planks', tile: 44 });
  for (const k of [-1, 1]) {
    const ex = X + k * 196, ey = 444;
    frost3Slab(K, k < 0 ? ex : X, k < 0 ? ey : 146, k < 0 ? X : ex, k < 0 ? 146 : ey, 18, D + 30, Z, { col: FC.roofBlue, tex: 'shingle', tile: 50 });
    frost3Slab(K, k < 0 ? ex + 14 : X, k < 0 ? ey - 22 : 146, k < 0 ? X : ex - 14, k < 0 ? 146 : ey - 22, 14, D + 16, Z + 4, { col: FC.snow, off: 14, r: 6 });
  }
  K.sphere({ x: X, y: 132, z: Z + 4, r: 18, sx: 1.3, sy: 0.8, sz: (D + 20) / 36, col: FC.snow, ico: 2, cast: false });
  frost3Icicles(K, 1366, 1430, 440, FR + 30, { len: 20, seed: 7 });
  frost3Icicles(K, 1670, 1734, 440, FR + 30, { len: 20, seed: 9 });
  // bay display window with gear inside
  K.box({ x: 1462, y: 430, w: 116, h: 100, d: 46, z: FR + 4, col: '#7a4a2a', tex: 'planks', r: 3 });
  K.box({ x: 1462, y: 420, w: 96, h: 76, d: 48, z: FR + 5, col: '#ffb458', glow: 1.0, cast: false });
  K.box({ x: 1462, y: 420, w: 4, h: 76, d: 52, z: FR + 5, col: '#5a321c', cast: false });
  K.box({ x: 1462, y: 436, w: 130, h: 10, d: 58, z: FR + 6, col: FC.plank });
  frost3Cap(K, 1462, 330, FR + 4, 120, 50, { h: 10 });
  K.picture({ x: 1440, y: 362, z: FR + 30, w: 34, h: 22, key: 'frostSale', glow: 0.6, draw(c, w, h) { c.fillStyle = '#fff6e0'; c.fillRect(0, 0, w, h); c.fillStyle = '#c0303a'; c.font = '800 13px Sniglet, Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SALE!', w / 2, h / 2 + 1); } });
  K.torus({ x: 1486, y: 372, z: FR + 30, r: 12, t: 3.5, col: '#e0503f', rough: 0.7 });
  // door and lantern
  K.box({ x: 1590, y: 460, w: 84, h: 116, d: 10, z: FR + 6, col: '#5a321c', r: 3 });
  K.box({ x: 1590, y: 460, w: 62, h: 98, d: 12, z: FR + 8, col: '#c0403a', tex: 'planks', tile: 40, r: 3 });
  K.sphere({ x: 1610, y: 412, z: FR + 16, r: 4, col: FC.brass, metal: 0.8, rough: 0.3 });
  frost3Plaque(K, 1590, 384, FR + 16, 42, 16, 'OPEN', { col: '#3f8a62', ink: '#eaffea', tex: null, d: 3 });
  frost3Lantern(K, 1640, 360, FR + 14, { light: true, int: 1.4, dist: 320 });
  // sign and crossed ice axes
  frost3Plaque(K, X, 302, FR + 12, 140, 46, 'CRAG’S CLIMBING', { col: '#f1e2c2', ink: '#3a2414', tex: null, sub: 'SUPPLY' });
  K.cyl({ x: X, y: 226, z: FR + 10, r: 22, h: 6, col: '#a0623d', rx: Math.PI / 2 }).position.set(X, -226, FR + 10);
  for (const k of [-1, 1]) { const ax = K.box({ x: 0, y: 0, w: 5, h: 54, d: 5, col: '#7a4a2a' }); ax.position.set(X, -226, FR + 18); ax.rotation.z = k * 0.7; const hd = K.box({ x: 0, y: 0, w: 22, h: 5, d: 6, col: FC.steel, metal: 0.7, rough: 0.3 }); hd.position.set(X - k * 18, -205, FR + 18); hd.rotation.z = k * 0.7; }
  // skis, a sled and a rope coil outside
  for (const [sx, col] of [[1712, '#ffd25a'], [1722, '#62c6c9']]) K.box({ x: sx, y: 460, w: 6, h: 140, d: 4, z: FR + 10, col, rz: 0.16, r: 2 });
  K.box({ x: 1380, y: 452, w: 70, h: 8, d: 34, z: FR + 34, col: '#c0403a', r: 3, rz: 0.05 });
  for (const k of [-1, 1]) K.box({ x: 1380, y: 460, w: 76, h: 4, d: 3, z: FR + 34 + k * 14, col: FC.steel, metal: 0.7 });
  K.torus({ x: 1690, y: 340, z: FR + 6, r: 16, t: 5, col: '#e0b04e', rough: 0.9 });
}
function frost3PostOffice(K) {
  const CX = 1960, Z = -160;
  // the dome of ice blocks
  const tex = M3.canvasTex('frostIgloo', 1024, 256, (c, w, h) => {
    c.fillStyle = '#eef6ff'; c.fillRect(0, 0, w, h);
    const rows = 7;
    for (let r = 0; r < rows; r++) {
      const y0 = r * h / rows, n = Math.max(6, Math.round(26 * Math.cos((rows - 1 - r) / rows * 1.2)));
      for (let k = 0; k < n; k++) { const x0 = (k + (r % 2) * 0.5) * w / n, v = 0.9 + M3.hsh(r * 31 + k) * 0.1; c.fillStyle = `rgb(${210 * v | 0},${232 * v | 0},${252 * v | 0})`; c.fillRect(x0 + 3, y0 + 3, w / n - 6, h / rows - 6); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(x0 + 5, y0 + 4, w / n - 12, 3); }
      c.fillStyle = 'rgba(80,120,180,.35)'; c.fillRect(0, y0, w, 3);
    }
  });
  tex.wrapS = THREE.RepeatWrapping;
  const dome = new THREE.Mesh(M3.geo('frostDome160', () => new THREE.SphereGeometry(160, 48, 18, 0, Math.PI * 2, 0, Math.PI / 2)), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.35, metalness: 0.05, envMapIntensity: 1.3 }));
  dome.position.set(CX, -460, Z); dome.castShadow = dome.receiveShadow = true; K.add(dome);
  K.sphere({ x: CX - 10, y: 318, z: Z + 20, r: 104, sx: 1.05, sy: 0.24, sz: 1.05, col: FC.snow, ico: 2, cast: false });
  // the entry tunnel with its own arch of blocks
  const T3 = K.T, s = new T3.Shape();
  s.moveTo(CX - 66, -460); s.lineTo(CX - 66, -384); s.absarc(CX, -384, 66, Math.PI, 0, true); s.lineTo(CX + 66, -460); s.lineTo(CX - 66, -460);
  const hole = new T3.Path(); hole.moveTo(CX - 38, -460); hole.lineTo(CX + 38, -460); hole.lineTo(CX + 38, -388); hole.absarc(CX, -388, 38, 0, Math.PI, false); hole.lineTo(CX - 38, -460); s.holes.push(hole);
  const ag = new T3.ExtrudeGeometry(s, { depth: 70, bevelEnabled: true, bevelSize: 3, bevelThickness: 3, bevelSegments: 2, curveSegments: 18 }); ag.translate(0, 0, -70 - 6);
  const uv = ag.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 60, uv.getY(i) / 60);
  const arch = new T3.Mesh(ag, M3.std('#e4f1fc', { tex: 'brick', rough: 0.4 })); arch.castShadow = arch.receiveShadow = true; K.add(arch);
  K.box({ x: CX, y: 460, w: 78, h: 110, d: 6, z: -72, col: '#2f5a9a', r: 4 });
  K.box({ x: CX, y: 460, w: 66, h: 100, d: 8, z: -70, col: '#4a7bd8', tex: 'planks', tile: 40, r: 4 });
  K.box({ x: CX, y: 398, w: 28, h: 6, d: 10, z: -64, col: FC.brass, metal: 0.8, rough: 0.3 });
  K.light({ x: CX, y: 400, z: 40, col: '#ffcf8a', int: 1.3, dist: 330 });
  K.glow({ x: CX, y: 400, z: -40, r: 70, col: '#ffcf8a', opacity: 0.35 });
  frost3Plaque(K, CX, 300, -4, 196, 40, 'PENGUIN POST', { col: '#4a7bd8', ink: '#fff3d6', tex: null });
  frost3Cap(K, CX, 280, -4, 196, 8, { h: 7, over: 6 });
  frost3Icicles(K, CX - 92, CX + 92, 320, 2, { len: 16, seed: 11 });
  // a little penguin weather vane on top of the dome
  const vg = K.group({ x: CX, y: 300, z: Z });
  K.into(vg, () => { K.cyl({ x: 0, y: 0, r: 2.5, h: 44, col: FC.ink, metal: 0.6 }); });
  const pv = K.group({ x: CX, y: 256, z: Z, s: 0.42, dynamic: true });
  let pu; K.into(pv, () => { pu = frost3Penguin(K, { x: CX }, { face: () => (Math.cos(T * 0.6) > 0 ? 1 : -1) }); });
  K.anim((t, dt) => pu(t, dt, { facing: Math.cos(t * 0.6) > 0 ? 1 : -1 }));
  // parcels, the mailbox and the hours sign
  for (const [px, py, pw, ph, col] of [[2052, 460, 36, 26, '#d9b48a'], [2050, 434, 28, 20, '#c9a07a'], [2084, 460, 26, 18, '#e0c09a']]) {
    K.box({ x: px, y: py, w: pw, h: ph, d: 26, z: -36, col, r: 2 });
    K.box({ x: px, y: py + 0.5, w: 4, h: ph + 1, d: 27, z: -36, col: '#7a4527', cast: false });
  }
  frost3Cap(K, 2050, 414, -36, 28, 26, { h: 6, over: 2 });
  K.cyl({ x: 2154, y: 460, r: 4, h: 40, z: -80, col: FC.ink });
  K.box({ x: 2154, y: 424, w: 40, h: 50, d: 34, z: -80, col: '#4a7bd8', r: 10 });
  K.box({ x: 2178, y: 400, w: 4, h: 22, d: 4, z: -80, col: FC.red }); K.box({ x: 2183, y: 400, w: 12, h: 8, d: 4, z: -80, col: FC.red });
  frost3Cap(K, 2154, 374, -80, 40, 34, { h: 8 });
  K.cyl({ x: 1846, y: 460, r: 4.5, h: 170, z: -60, col: FC.logDk });
  frost3Plaque(K, 1846, 277, -56, 108, 36, 'We deliver', { col: '#fff8ea', ink: '#3a2414', tex: null, sub: '(eventually)' });
  frost3Cap(K, 1846, 259, -56, 108, 8, { h: 6 });
  // mail sacks (the standable pile)
  for (const [x, y, r] of [[2150, 438, 24], [2190, 438, 24], [2170, 405, 26]]) {
    K.sphere({ x, y, z: 0, r, sx: 1, sy: 0.95, sz: 1, col: '#d9b48a', tex: 'fabric', ico: 2 });
    K.cyl({ x: x - 2, y: y - r * 0.85, z: 0, r: 5, rt: 8, h: 9, col: '#c9a07a' });
    K.picture({ x, y: y + 2, z: r * 0.98, w: 22, h: 10, alpha: true, key: 'frostMail', draw(c, w, h) { c.fillStyle = '#4a7bd8'; c.font = '800 9px Sniglet, Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('MAIL', w / 2, h / 2); } });
  }
  K.sphere({ x: 2170, y: 382, z: 0, r: 16, sx: 1.1, sy: 0.2, col: FC.snow, cast: false });
}
function frost3Barn(K) {
  const X = 2400, BZ = -210, FZ = -22;
  const red = { col: FC.barn, tex: 'planks', tile: 50 };
  // back wall (inside face), side walls, front posts
  K.box({ x: X, y: 460, w: 360, h: 330, d: 16, z: BZ, col: '#6a4430', tex: 'planks', tile: 46 });
  for (const sx of [2228, 2572]) K.box({ x: sx, y: 460, w: 16, h: 210, d: FZ - BZ, z: (BZ + FZ) / 2, ...red });
  for (const sx of [2240, 2560]) { K.box({ x: sx, y: 460, w: 40, h: 210, d: 18, z: FZ, ...red }); K.box({ x: sx + (sx < X ? -16 : 16), y: 460, w: 9, h: 212, d: 20, z: FZ + 1, col: FC.cream }); K.box({ x: sx + (sx < X ? 16 : -16), y: 460, w: 6, h: 210, d: 20, z: FZ + 1, col: FC.cream }); }
  K.box({ x: X, y: 262, w: 366, h: 14, d: 22, z: FZ + 2, col: FC.cream });
  // loft floor running back to the wall
  K.box({ x: 2385, y: 268, w: 230, h: 18, d: 150, z: -128, col: FC.plank, tex: 'planks', tile: 70 });
  for (const px of [2290, 2480]) K.cyl({ x: px, y: 460, r: 7, h: 194, z: -120, col: FC.plankDk, tex: 'bark' });
  // gambrel roof, cut away at the front like a dollhouse, with a ridge walk
  const prof = [[2194, 262], [2252, 172], [2350, 132], [2450, 132], [2548, 172], [2606, 262]];
  K.extrude({ pts: prof.concat([[2606, 276], [2194, 276]]), d: 200, z: -118, col: '#5e3d40', tex: 'shingle', tile: 50 });
  K.extrude({ pts: [[2214, 262], [2262, 182], [2350, 144], [2450, 144], [2538, 182], [2586, 262]], d: 202, z: -118, col: '#3a2422', cast: false });
  frost3Band(K, [[2196, 256], [2252, 168], [2350, 130]], 12, -118, 206, { bevel: 4 });
  frost3Band(K, [[2450, 130], [2548, 168], [2604, 256]], 12, -118, 206, { bevel: 4 });
  K.box({ x: X, y: 140, w: 110, h: 10, d: 260, z: -95, col: FC.plank, tex: 'planks', tile: 50, r: 2 });
  frost3Icicles(K, 2190, 2260, 262, -14, { len: 22, seed: 4 }); frost3Icicles(K, 2540, 2610, 262, -14, { len: 22, seed: 6 });
  // round loft window and the hoist
  K.torus({ x: X, y: 196, z: BZ + 10, r: 24, t: 5, col: FC.cream });
  K.cyl({ x: X, y: 196, z: BZ + 9, r: 22, h: 4, col: '#ffcd78', glow: 1.5, rx: Math.PI / 2, cast: false }).position.set(X, -196, BZ + 9);
  K.box({ x: X, y: 152, w: 14, h: 14, d: 100, z: -70, col: FC.plankDk, tex: 'planks' });
  const hoist = K.group({ x: X, y: 160, z: -26, dynamic: true });
  K.into(hoist, () => {
    K.torus({ x: 0, y: 6, r: 9, t: 3, col: FC.steel, metal: 0.7, rough: 0.3 });
    K.cyl({ x: 0, y: 64, r: 1.4, h: 58, col: '#c9a46a' });
    K.torus({ x: 0, y: 70, r: 6, t: 2, arc: Math.PI * 1.4, col: FC.steel, metal: 0.7, rz: 2 });
  });
  K.anim((t) => { hoist.rotation.z = Math.sin(t * 1.3) * 0.08; });
  // warm interior: lantern light, hay, hanging tools, stalls
  K.light({ x: X, y: 360, z: -60, col: '#ffb860', int: 1.7, dist: 420, flicker: true });
  frost3Lantern(K, 2330, 300, BZ + 30); frost3Lantern(K, 2470, 300, BZ + 30);
  for (let i = 0; i < 7; i++) K.sphere({ x: 2280 + i * 40, y: 460, z: -150 + (i % 2) * 30, r: 34 + (i % 3) * 6, sx: 1.2, sy: 0.55, col: i % 2 ? '#e6c25a' : '#d4ad48', tex: 'grass', ico: 1 });
  for (let i = 0; i < 5; i++) K.sphere({ x: 2300 + i * 46, y: 250, z: -170, r: 30, sx: 1.2, sy: 0.6, col: '#e6c25a', tex: 'grass', ico: 1 });
  for (const [tx, kind] of [[2300, 'fork'], [2330, 'rake'], [2500, 'saw']]) {
    if (kind === 'saw') { K.box({ x: tx, y: 345, w: 46, h: 14, d: 3, z: BZ + 12, col: FC.steel, metal: 0.7 }); K.box({ x: tx + 26, y: 347, w: 12, h: 20, d: 6, z: BZ + 12, col: '#a0623d' }); continue; }
    K.box({ x: tx, y: 420, w: 4, h: 90, d: 4, z: BZ + 12, col: '#a0623d' });
    for (let i = -1; i <= 1; i++) K.box({ x: tx + i * 6, y: 436, w: 2, h: 16, d: 2, z: BZ + 12, col: FC.steel, metal: 0.7 });
  }
  for (const sx of [2300, 2500]) K.box({ x: sx, y: 460, w: 8, h: 60, d: 90, z: -150, col: FC.plankDk, tex: 'planks' });
  // sliding barn doors parked either side, with white X braces
  for (const dx of [2190, 2610]) {
    K.box({ x: dx, y: 460, w: 60, h: 190, d: 10, z: FZ - 4, ...red });
    for (const k of [-1, 1]) { const b = K.box({ x: 0, y: 0, w: 8, h: 196, d: 4, col: FC.cream }); b.position.set(dx, -365, FZ + 3); b.rotation.z = k * 0.3; }
    K.box({ x: dx, y: 460, w: 60, h: 8, d: 12, z: FZ - 2, col: FC.cream }); K.box({ x: dx, y: 278, w: 60, h: 8, d: 12, z: FZ - 2, col: FC.cream });
  }
  K.box({ x: X, y: 270, w: 500, h: 6, d: 6, z: FZ + 6, col: FC.iron, metal: 0.6 });
}
function frost3YakPen(K) {
  for (let x = 2600; x <= 2790; x += 38) { K.box({ x, y: 460, w: 10, h: 62, d: 10, z: -80, col: '#a37a54', tex: 'planks', r: 2 }); frost3Cap(K, x, 398, -80, 10, 10, { h: 6, over: 4 }); }
  for (const y of [418, 442]) K.box({ x: 2695, y, w: 204, h: 8, d: 6, z: -76, col: '#c9a27a', tex: 'planks', r: 2 });
  frost3Cap(K, 2695, 410, -76, 204, 6, { h: 5, over: 2 });
  K.cyl({ x: 2658, y: 460, r: 5, h: 226, z: -16, col: FC.logDk, tex: 'bark' });
  frost3Plaque(K, 2635, 255, -8, 112, 48, 'BUTTERHORN', { col: '#d9a56a', ink: '#3a2414', sub: '(please read)' });
  frost3Cap(K, 2635, 231, -8, 112, 8, { h: 7 });
  K.box({ x: 2768, y: 460, w: 58, h: 20, d: 34, z: -40, col: '#8a5a35', tex: 'planks', r: 3 });
  K.box({ x: 2768, y: 443, w: 48, h: 4, d: 26, z: -40, col: '#cfeeff', rough: 0.1, metal: 0.1 });
  K.sphere({ x: 2612, y: 460, z: -30, r: 26, sx: 1.2, sy: 0.5, col: '#e6c25a', tex: 'grass', ico: 1 });
  // trail sign
  K.cyl({ x: 2770, y: 460, r: 4, h: 156, z: -20, col: FC.logDk });
  const ar = K.extrude({ pts: [[2730, 304], [2794, 304], [2812, 321], [2794, 338], [2730, 338]], d: 6, z: -16, col: '#cfe0ff', tex: 'planks', tile: 50 });
  K.picture({ x: 2766, y: 321, z: -12.4, w: 70, h: 30, alpha: true, key: 'frostTrailSign', draw(c, w, h) { c.fillStyle = '#2a2440'; c.font = '800 17px Sniglet, Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Trail →', w / 2, h / 2 + 1); } });
  frost3Cap(K, 2768, 304, -16, 70, 6, { h: 6 });
}
function frost3CampSet(K) {
  const sc = this;
  frost3Backdrop(K, sc, { summitX: 1500, sunX: 300, sunY: 120 });
  frost3Weather(K, sc, { n: 300 });
  // distant village cabins and the tree line
  for (const [x, s] of [[300, 0.9], [520, 1], [1240, 0.9], [1690, 1.1], [2180, 0.9], [2900, 1]]) frost3DistantCabin(K, x, 462, -1050 - M3.hsh(x) * 200, s);
  for (let i = 0; i < 34; i++) { const x = -200 + i * 95 + M3.hsh(i * 3.3) * 60; frost3Pine(K, x, 462, -740 - M3.hsh(i * 1.7) * 200, 150 + M3.hsh(i * 7.7) * 140); }
  for (const [x, z, h] of [[30, -280, 210], [640, -320, 170], [1180, -300, 200], [1330, -520, 170], [1760, -300, 160], [2120, -520, 200], [2700, -300, 220], [2790, -480, 190], [560, -560, 230], [1690, -560, 230]]) frost3Pine(K, x, 462, z, h);
  frost3Drift(K, -200, 3000, 460, -640, { r: 60, gap: 110, sy: 0.5 });
  frost3Drift(K, -200, 3000, 460, 250, { r: 30, gap: 120, sy: 0.42, dz: 50, sink: 0.62 });
  frost3Drift(K, 0, 2800, 460, -230, { r: 26, gap: 160, sy: 0.4, dz: 60 });
  frost3SnowDetails(K, 0, 2800, 460, { seed: 1, z1: -200, z2: 220, prints: [[380, 1300, 90], [1500, 2700, 140]] });
  // windsock
  K.cyl({ x: 16, y: 460, r: 3, h: 130, z: -60, col: FC.steel, metal: 0.6 });
  const sock = K.group({ x: 18, y: 336, z: -60, dynamic: true });
  K.into(sock, () => { for (let i = 0; i < 5; i++) K.cyl({ x: 6 + i * 12, y: 0, r: 9 - i * 1.1, rt: 10 - i * 1.1, rb: 9 - i * 1.1, h: 12, col: i % 2 ? '#ffffff' : '#ff7a3a', open: true, side: THREE.DoubleSide, rz: Math.PI / 2 }).position.set(6 + i * 12, 0, 0); });
  K.anim((t) => { const wv = frost3Clear() ? 0.25 : 1; sock.rotation.y = Math.sin(t * 2.3) * 0.25 * wv - 0.3; sock.rotation.z = -0.1 - (1 - wv) * 0.9 + Math.sin(t * 6) * 0.05 * wv; });
  // luggage and the professor's toppled tea tray
  K.box({ x: 402, y: 460, w: 44, h: 32, d: 30, z: -40, col: '#7a5ac8', r: 5 }); K.box({ x: 402, y: 436, w: 34, h: 22, d: 24, z: -40, col: '#c98a3a', r: 5 });
  frost3Cap(K, 402, 414, -40, 34, 24, { h: 6 });
  const tray = K.box({ x: 700, y: 460, w: 78, h: 4, d: 40, z: 30, col: '#c0c6d6', metal: 0.6, rough: 0.3, r: 1 }); tray.rotation.z = -0.08;
  K.lathe({ x: 668, y: 460, z: 26, pts: [[0, 0], [9, 0], [11, -8], [8, -15], [0, -16]], col: '#fff8ea', seg: 14 });
  K.cyl({ x: 668, y: 452, z: 26, r: 11.2, h: 3, col: '#ff6fae' });
  K.cyl({ x: 738, y: 460, z: 44, r: 7, h: 8, col: '#fff8ea', rz: 1.3 });
  K.cyl({ x: 700, y: 460.5, z: 44, r: 26, h: 0.6, col: '#a8683e', rough: 0.2, cast: false });
  // welcome sign
  for (const px of [446, 546]) K.cyl({ x: px, y: 460, r: 6, h: 120, z: -40, col: '#7a4527', tex: 'bark' });
  frost3Plaque(K, 495, 353, -34, 152, 72, 'FROSTGEAR PEAK', { col: '#d9a56a', ink: '#3a2414', sub: 'Base Camp' });
  frost3Cap(K, 495, 317, -34, 152, 8, { h: 10 });
  frost3Icicles(K, 424, 566, 389, -28, { len: 14, seed: 2 });
  frost3Lodge(K);
  K.lamp({ x: 1345, y: 460, z: -40, h: 150, col: FC.ink, glass: '#ffe0a0', lightCol: '#ffc070', int: 1.3, dist: 340 });
  K.sphere({ x: 1345, y: 290, z: -40, r: 15, sy: 0.4, col: FC.snow, cast: false });
  frost3GearShop(K);
  frost3PostOffice(K);
  frost3Barn(K);
  frost3YakPen(K);
  frost3FixConds();
}

// ============================================================
// INTERIORS in 3D: The Toasty Mitten, Crag's Climbing Supply, Penguin Post
// ============================================================
const FROST_ENV_LODGE = {
  sky: ['#1e1210', '#3a2420'], ground: '#4a2e20', fog: ['#2a1a16', 1800, 6000],
  sun: ['#ffd2a0', 0.9, [-0.35, 0.75, 0.6]], hemi: ['#ffd8b0', '#4a2a1a', 0.85], env: 0.3, exposure: 1.0,
  bloom: [0.55, 0.55, 0.82], grade: { sat: 1.12, con: 1.06, vig: 0.42, warm: [1.08, 1.0, 0.92], cool: [0.96, 0.96, 1.02] },
};
const FROST_ENV_GEAR = {
  sky: ['#20160f', '#3a2a1c'], ground: '#5a3a24', fog: ['#2a1e16', 1800, 6000],
  sun: ['#ffe2b8', 1.0, [-0.3, 0.75, 0.6]], hemi: ['#ffe6c4', '#4a3420', 0.9], env: 0.35, exposure: 1.0,
  bloom: [0.5, 0.55, 0.84], grade: { sat: 1.1, con: 1.05, vig: 0.4, warm: [1.06, 1.0, 0.94], cool: [0.96, 0.97, 1.02] },
};
const FROST_ENV_POST = {
  sky: ['#10182c', '#1d2a44'], ground: '#4a3a40', fog: ['#16203a', 1800, 6000],
  sun: ['#e8f0ff', 0.8, [-0.3, 0.75, 0.6]], hemi: ['#cfe2ff', '#3a3040', 0.95], env: 0.45, exposure: 1.0,
  bloom: [0.5, 0.55, 0.84], grade: { sat: 1.1, con: 1.05, vig: 0.4, warm: [1.05, 1.0, 0.96], cool: [0.92, 0.97, 1.08] },
};

// ---------- interior helpers ----------
// a hanging lamp: cord from the ceiling (y0) to the shade at y
function frost3IntPendant(K, x, y, z, o = {}) {
  const y0 = o.y0 ?? -10;
  K.cyl({ x, y, r: 1.3, h: y - y0, z, col: FC.ink, cast: false });
  K.cone({ x, y: y + 4, r: 24, h: 18, z, col: o.col || '#3f8a62', seg: 18, rough: 0.5 });
  K.sphere({ x, y: y + 6, z, r: 8, col: '#fff1c0', glow: 4, cast: false });
  K.glow({ x, y: y + 12, z: z + 6, r: 90, col: '#ffd890', opacity: 0.4 });
  if (o.light) K.light({ x, y: y + 30, z: z + 60, col: o.lightCol || '#ffd59a', int: o.int || 1.5, dist: o.dist || 460, flicker: o.flicker });
}
// a window on the back wall with a live snowy night outside (canvas redrawn each frame)
function frost3IntWindow(K, x, y, z, w, h, frame) {
  const pw = w + 32, ph = h + 36, sc = 2, cv = document.createElement('canvas'); cv.width = pw * sc; cv.height = ph * sc;
  const c = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const draw = () => { c.setTransform(sc, 0, 0, sc, 0, 0); c.clearRect(0, 0, pw, ph); c.lineJoin = 'round'; c.lineCap = 'round'; frostWindowSnow(c, 16, 12, w, h, frame); tex.needsUpdate = true; };
  draw();
  const m = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.05, roughness: 0.6, emissive: new THREE.Color('#9fb6e8'), emissiveMap: tex, emissiveIntensity: 0.55 }));
  m.position.set(x + w / 2, -(y + h / 2 + 6), z); m.userData.dynamic = true; K.add(m);
  let acc = 0; K.anim((t, dt) => { acc += dt || 0.016; if (acc > 1 / 20) { acc = 0; draw(); } });
  // a deep 3D reveal around the glass
  K.box({ x: x + w / 2, y: y + h + 8, w: w + 26, h: 10, d: 30, z: z + 4, col: frame || FC.logDk, r: 2 });
  for (const k of [-1, 1]) K.box({ x: x + w / 2 + k * (w / 2 + 10), y: y + h + 6, w: 8, h: h + 18, d: 18, z: z + 2, col: frame || FC.logDk, r: 2 });
  K.box({ x: x + w / 2, y: y - 4, w: w + 26, h: 8, d: 18, z: z + 2, col: frame || FC.logDk, r: 2 });
  // cool moonlight spilling in
  K.glow({ x: x + w / 2, y: y + h / 2, z: z + 10, r: w * 0.9, col: '#a8c4ff', opacity: 0.35 });
  return m;
}
// a clock hand pivoting at its parent's origin
function frost3IntHand(K, parent, len, w) { const m = K.box({ parent, x: 0, y: 0, w, h: len, d: 1, col: FC.ink, cast: false }); m.geometry.translate(0, len / 2, 0); m.position.set(0, 0, 0); return m; }
// a framed picture on a wall
function frost3IntFrame(K, x, y, z, w, h, key, draw, o = {}) {
  K.box({ x, y: y + h / 2 + 6, w: w + 14, h: h + 12, d: 6, z, col: o.frame || FC.brass, metal: o.metal ?? 0.5, rough: 0.4, r: 2 });
  K.picture({ x, y, z: z + 3.4, w, h, key, draw, res: 3 });
}
// floor rug: concentric flat discs (squashed in depth)
function frost3IntRug(K, x, z, r, cols, sz = 0.45) {
  cols.forEach((col, i) => { const m = K.cyl({ x, y: 460, z, r: r * (1 - i / cols.length * 0.9), h: 1.2 + i * 0.3, seg: 40, col, tex: 'carpet', tile: 120, cast: false }); m.scale.z = sz; });
}
// a horizontal cylinder along x (pipes/rods/logs): centre x, game y, z
function frost3IntRodX(K, x1, x2, y, z, r, o = {}) {
  const m = K.cyl({ x: 0, y: 0, r, h: x2 - x1, col: o.col || FC.brass, metal: o.metal, rough: o.rough, seg: o.seg || 12, cast: o.cast, tex: o.tex });
  m.rotation.z = Math.PI / 2; m.position.set((x1 + x2) / 2, -y, z); return m;
}
// back wall, ceiling with beams and side walls for a room of width w
function frost3IntShell(K, w, o) {
  const BZ = o.bz ?? -260;
  // ceiling boards and beams running toward the camera
  K.box({ x: w / 2, y: 2, w: w + 800, h: 40, d: 520, z: BZ + 220, col: o.ceil || '#5a321c', tex: 'planks', tile: 90, cast: false });
  for (const bx of o.beams || []) K.box({ x: bx, y: 26, w: 26, h: 26, d: 460, z: BZ + 220, col: o.beam || '#6a3a22', tex: 'planks', tile: 80, cast: false, r: 2 });
  // side walls (angled a touch outward so the room reads as a box)
  for (const k of [-1, 1]) {
    const sx = k < 0 ? -8 : w + 8, m = K.box({ x: 0, y: 0, w: 16, h: 560, d: 420, col: o.side || o.wall, tex: o.sideTex || o.wallTex || 'planks', tile: 80 });
    m.position.set(sx, -190, BZ + 200); m.rotation.y = k * 0.08;
  }
}

// ============================================================
// THE TOASTY MITTEN (Hettie's lodge)
// ============================================================
function frost3IntFire(K, x) {
  const gy = 460, Z = -228, D = 64;
  // chimney breast up to the ceiling
  K.box({ x: x + 130, y: gy - 186, w: 112, h: gy - 186 + 10, d: 48, z: Z - 6, col: FC.stone, tex: 'stone', tile: 46 });
  // hearth with an arched firebox
  const T3 = K.T, s = new T3.Shape(), ox = x, oy = gy;
  s.moveTo(ox, -oy); s.lineTo(ox + 180, -oy); s.lineTo(ox + 180, -(oy - 190)); s.lineTo(ox, -(oy - 190)); s.lineTo(ox, -oy);
  const hole = new T3.Path(); hole.moveTo(ox + 30, -oy); hole.lineTo(ox + 150, -oy); hole.lineTo(ox + 150, -(oy - 80)); hole.absarc(ox + 90, -(oy - 80), 60, 0, Math.PI, false); hole.lineTo(ox + 30, -oy); s.holes.push(hole);
  const g = new T3.ExtrudeGeometry(s, { depth: D, bevelEnabled: true, bevelSize: 3, bevelThickness: 3, bevelSegments: 2, curveSegments: 16 }); g.translate(0, 0, Z - D / 2);
  const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 50, uv.getY(i) / 50);
  const hm = new T3.Mesh(g, M3.std(FC.stone, { tex: 'stone' })); hm.castShadow = hm.receiveShadow = true; K.add(hm);
  // keystones around the arch
  for (let i = -3; i <= 3; i++) { const a = Math.PI / 2 + i * 0.42, ks = K.box({ x: 0, y: 0, w: 18, h: 16, d: 8, col: i === 0 ? '#c8b8a8' : '#b0a2b0', r: 2 }); ks.position.set(x + 90 + Math.cos(a) * 66, -(gy - 80) + Math.sin(a) * 66, Z + D / 2 + 3); ks.rotation.z = a - Math.PI / 2; }
  // soot-black firebox interior and hearth stone
  K.box({ x: x + 90, y: gy, w: 124, h: 142, d: 8, z: Z - D / 2 + 6, col: '#1e1416', rough: 1 });
  K.box({ x: x + 90, y: gy + 1, w: 200, h: 6, d: 30, z: Z + D / 2 + 12, col: '#5a4a5a', tex: 'stone', tile: 40, r: 2 });
  // logs, grate and the fire itself
  for (const [lx, ly, len] of [[x + 90, gy - 10, 90], [x + 92, gy - 22, 66]]) { const l = K.cyl({ x: 0, y: 0, r: 7, h: len, col: '#6a3a22', tex: 'bark', seg: 10 }); l.rotation.z = Math.PI / 2; l.rotation.y = 0.15; l.position.set(lx, -ly, Z + 4); }
  for (let i = 0; i < 5; i++) K.box({ x: x + 50 + i * 20, y: gy, w: 3, h: 22, d: 3, z: Z + 18, col: FC.ink, metal: 0.5 });
  const fire = K.group({ x: x + 90, y: gy - 16, z: Z + 6, dynamic: true }), flames = [];
  const fcol = [['#ff4a10', 0.9], ['#ff7a18', 1.05], ['#ffb030', 1.25]];
  K.into(fire, () => {
    for (let layer = 0; layer < 3; layer++) for (let i = 0; i < 5; i++) {
      const f = K.cone({ x: (i - 2) * 17, y: 0, z: layer * 6 - 4, r: 13 - layer * 3, h: 1, seg: 7, col: fcol[layer][0], glow: fcol[layer][1], rough: 1, cast: false });
      flames.push([f, layer, i]);
    }
  });
  for (const [f] of flames) { f.geometry = f.geometry.clone(); f.geometry.translate(0, 0.5, 0); }
  K.anim((t) => { for (const [f, layer, i] of flames) { const h = (44 + Math.sin(t * 9 + i * 2 + layer) * 11 + (i === 2 ? 22 : 0)) * (1 - layer * 0.3); f.scale.y = h; f.position.y = 0; f.position.x = (i - 2) * 17 + Math.sin(t * 6 + i + layer) * 2; } });
  K.glow({ x: x + 90, y: gy - 40, z: Z + 40, r: 150, col: '#ff9a40', opacity: 0.55, pulse: 7 });
  K.glow({ x: x + 90, y: gy - 18, z: Z + 30, r: 60, col: '#ffd070', opacity: 0.8, pulse: 11 });
  K.motes({ kind: 'rise', x1: x + 70, x2: x + 110, y1: gy - 150, y2: gy - 30, z1: Z + 4, z2: Z + 20, n: 14, size: 5, col: '#ffc070', opacity: 1 });
  K.light({ x: x + 90, y: gy - 50, z: Z + 90, col: '#ff9a4a', int: 2.4, dist: 560, flicker: true });
  // mantel, garland, stockings, mugs, clock, candles
  K.box({ x: x + 90, y: gy - 186, w: 214, h: 18, d: 86, z: Z + 8, col: '#7a4527', tex: 'planks', tile: 60, r: 3 });
  for (let i = 0; i < 3; i++) { K.cyl({ x: x + 22 + i * 26, y: gy - 204, z: Z + 20, r: 7, h: 18, col: ['#e8524a', '#4a7bd8', '#ffd25a'][i] }); K.torus({ x: x + 31 + i * 26, y: gy - 213, z: Z + 20, r: 4.5, t: 1.5, col: ['#e8524a', '#4a7bd8', '#ffd25a'][i] }); }
  K.cyl({ x: x + 150, y: gy - 207, z: Z + 10, r: 15, h: 6, col: FC.brass, metal: 0.7, rough: 0.3, rx: Math.PI / 2 }).position.set(x + 150, -(gy - 222), Z + 10);
  K.cyl({ x: x + 150, y: gy - 207, z: Z + 13, r: 11.5, h: 2, col: '#fff8ea', rx: Math.PI / 2 }).position.set(x + 150, -(gy - 222), Z + 13.5);
  const hands = K.group({ x: x + 150, y: gy - 222, z: Z + 15, dynamic: true }), hm2 = frost3IntHand(K, hands, 8, 1.6), hh = frost3IntHand(K, hands, 5.5, 1.6);
  K.anim((t) => { hm2.rotation.z = -t * 0.8; hh.rotation.z = -t * 0.07; });
  for (const cx of [x + 96, x + 118]) { K.cyl({ x: cx, y: gy - 204, z: Z + 26, r: 3.2, h: 26, col: '#fff3d6' }); K.sphere({ x: cx, y: gy - 234, z: Z + 26, r: 3, sy: 1.8, col: '#ffd25a', glow: 4, cast: false }); K.glow({ x: cx, y: gy - 234, z: Z + 30, r: 18, col: '#ffd890', opacity: 0.7, pulse: 13 }); }
  const gpts = []; for (let i = 0; i <= 8; i++) gpts.push([x - 10 + i * 25.5, gy - 180 + Math.sin(i / 8 * Math.PI * 4) * 6 + 8, Z + 52]);
  K.rope({ pts: gpts, r: 4.5, col: '#2f6a4a', seg: 48 });
  for (let i = 0; i < 9; i++) K.sphere({ x: x - 6 + i * 25, y: gy - 176 + (i % 2) * 5, z: Z + 56, r: 3.2, col: '#e8524a', cast: false });
  for (const [sx, col] of [[x + 20, '#e8524a'], [x + 160, '#62c6c9']]) { K.box({ x: sx, y: gy - 150, w: 16, h: 36, d: 8, z: Z + 50, col, r: 3, tex: 'fabric' }); K.box({ x: sx + 6, y: gy - 150, w: 26, h: 12, d: 9, z: Z + 50, col, r: 4, tex: 'fabric' }); K.box({ x: sx, y: gy - 182, w: 18, h: 8, d: 9, z: Z + 51, col: '#fff8ea', r: 3 }); }
  // poker stand and the log basket
  K.cyl({ x: x + 200, y: gy, z: Z + 36, r: 2, h: 76, col: FC.ink, metal: 0.6 }); K.cyl({ x: x + 200, y: gy, z: Z + 36, r: 9, h: 3, col: FC.ink, metal: 0.6 });
  K.lathe({ x: x - 30, y: gy, z: Z + 30, pts: [[0, 0], [22, 0], [26, -30], [0, -30]], col: '#a0623d', tex: 'fabric', seg: 14 });
  for (let i = 0; i < 3; i++) { const l = K.cyl({ x: 0, y: 0, r: 6, h: 48, col: '#d9a56a', tex: 'bark', seg: 8 }); l.rotation.x = Math.PI / 2; l.position.set(x - 44 + i * 13, -(gy - 36), Z + 30); }
}
function frost3LodgeSet(K) {
  const W_ = 1200, BZ = -260;
  frost3IntShell(K, W_, { wall: '#b9774a', beams: [70, 430, 790, 1150], side: '#8a5232' });
  // log wall
  K.box({ x: W_ / 2, y: 470, w: W_ + 400, h: 500, d: 20, z: BZ - 12, col: '#6a3a22', tex: 'planks', tile: 90 });
  const ends = []; frost3Logs(K, -200, W_ + 200, -20, 380, BZ + 2, { r: 12, col: '#b9774a' });
  // wainscot + rails
  K.box({ x: W_ / 2, y: 460, w: W_ + 400, h: 82, d: 12, z: BZ + 12, col: '#8a5232', tex: 'planks', tile: 46 });
  for (const [yy, hh] of [[384, 12], [460, 12]]) K.box({ x: W_ / 2, y: yy, w: W_ + 400, h: hh, d: 20, z: BZ + 16, col: '#5a2e1c', r: 2 });
  // posts with braces and the long beam
  for (const px of [73, 433, 793]) {
    K.box({ x: px, y: 460, w: 28, h: 480, d: 28, z: BZ + 22, col: '#7a4527', tex: 'bark', tile: 60, r: 3 });
    for (const k of [-1, 1]) K.extrude({ pts: [[px + k * 14, 150], [px + k * 62, 150], [px + k * 14, 202]], d: 18, z: BZ + 22, col: '#6a3a22', tex: 'planks', tile: 50 });
  }
  K.box({ x: W_ / 2, y: 152, w: W_ + 400, h: 16, d: 26, z: BZ + 26, col: '#6a3a22', tex: 'planks', tile: 80, r: 2 });
  // door, coat hooks, boots
  K.box({ x: 112, y: 462, w: 90, h: 122, d: 10, z: BZ + 26, col: '#6a3a22', r: 4 });
  K.box({ x: 112, y: 460, w: 66, h: 106, d: 10, z: BZ + 30, col: '#3f9f6a', tex: 'planks', tile: 30, r: 3 });
  for (const yy of [436, 386]) K.box({ x: 112, y: yy, w: 66, h: 5, d: 12, z: BZ + 31, col: FC.ink, metal: 0.4 });
  K.sphere({ x: 134, y: 410, z: BZ + 37, r: 4, col: FC.brass, metal: 0.8, rough: 0.3 });
  K.box({ x: 177, y: 308, w: 50, h: 8, d: 10, z: BZ + 24, col: '#6a3a22' });
  for (const [hx, col, kind] of [[162, '#e8524a', 'scarf'], [180, '#4a7bd8', 'hat'], [196, '#ffd25a', 'scarf']]) {
    if (kind === 'scarf') { K.box({ x: hx, y: 360, w: 9, h: 48, d: 5, z: BZ + 32, col, tex: 'fabric', r: 2 }); for (let yy = 322; yy < 358; yy += 10) K.box({ x: hx, y: yy + 3, w: 9.4, h: 3, d: 5.4, z: BZ + 32, col: '#fff8ea', cast: false }); }
    else { K.sphere({ x: hx, y: 326, z: BZ + 34, r: 10, sy: 0.9, col, tex: 'fabric' }); K.sphere({ x: hx, y: 314, z: BZ + 34, r: 4, col: '#fff' }); }
  }
  for (const bx of [166, 190]) { K.box({ x: bx, y: 460, w: 14, h: 24, d: 18, z: BZ + 40, col: '#5a3a2a', r: 3 }); K.box({ x: bx + 5, y: 460, w: 24, h: 8, d: 18, z: BZ + 40, col: '#3a2a2a', r: 3 }); K.sphere({ x: bx, y: 436, z: BZ + 40, r: 7, sy: 0.4, col: '#fff', cast: false }); }
  // window with a live snowy night and red curtains
  frost3IntWindow(K, 210, 110, BZ + 24, 110, 90, '#7a4527');
  K.box({ x: 265, y: 96, w: 150, h: 6, d: 6, z: BZ + 40, col: FC.ink, metal: 0.5 });
  for (const k of [-1, 1]) K.extrude({ pts: k < 0 ? [[192, 96], [224, 96], [206, 160], [214, 216], [192, 216]] : [[338, 96], [306, 96], [324, 160], [316, 216], [338, 216]], d: 10, z: BZ + 40, col: '#b0405a', tex: 'fabric', tile: 30, bevel: 2 });
  // moonlight shaft across the room
  const shaft = K.extrude({ pts: [[214, 110], [318, 110], [560, 460], [330, 460]], d: 2, z: BZ + 120, col: '#a8c4ff', basic: true, opacity: 0.07 });
  shaft.material = M3.basic('#a8c4ff', { opacity: 0.03, add: true }); shaft.rotation.x = -0.25; shaft.position.z = BZ + 20; shaft.castShadow = false;
  frost3IntFire(K, 260);
  // framed pictures
  frost3IntFrame(K, 520, 200, BZ + 26, 56, 44, 'lodgeYeti', (c, w, h) => { c.fillStyle = '#cfe8ff'; c.fillRect(0, 0, w, h); c.fillStyle = '#f3f6ff'; c.beginPath(); c.arc(w / 2, h * 0.8, 18, 0, 7); c.fill(); c.beginPath(); c.arc(w / 2, h * 0.36, 12, 0, 7); c.fill(); c.fillStyle = '#a9c2ee'; c.beginPath(); c.ellipse(w / 2, h * 0.38, 8, 6, 0, 0, 7); c.fill(); c.fillStyle = FC.ink; c.beginPath(); c.arc(w / 2 - 3, h * 0.36, 1.2, 0, 7); c.arc(w / 2 + 3, h * 0.36, 1.2, 0, 7); c.fill(); c.fillStyle = '#7a5ac8'; c.fillRect(w / 2 + 10, h * 0.6, 8, 10); });
  frost3Plaque(K, 520, 238, BZ + 28, 74, 13, 'Sunday regular', { col: '#fff3d6', tex: null, d: 3 });
  frost3IntFrame(K, 660, 196, BZ + 26, 56, 44, 'lodgeMum', (c, w, h) => { c.fillStyle = '#f4e0c0'; c.fillRect(0, 0, w, h); c.fillStyle = '#7a5ac8'; c.beginPath(); c.moveTo(w / 2 - 18, h); c.quadraticCurveTo(w / 2, h * 0.55, w / 2 + 18, h); c.fill(); c.fillStyle = '#c98d62'; c.beginPath(); c.arc(w / 2, h * 0.45, 10, 0, 7); c.fill(); c.fillStyle = '#d8d8e4'; c.beginPath(); c.arc(w / 2, h * 0.24, 8, 0, 7); c.fill(); c.fillStyle = FC.ink; c.fillRect(w / 2 - 5, h * 0.43, 2, 2); c.fillRect(w / 2 + 3, h * 0.43, 2, 2); });
  frost3IntFrame(K, 735, 196, BZ + 26, 56, 44, 'lodgePeak', (c, w, h) => { c.fillStyle = '#9fd2f8'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(0, h); c.lineTo(w * 0.42, h * 0.25); c.lineTo(w * 0.62, h * 0.55); c.lineTo(w * 0.78, h * 0.4); c.lineTo(w, h); c.fill(); c.fillStyle = '#c9a24a'; c.fillRect(w * 0.38, h * 0.18, 7, 5); });
  // the pantry shelves under the beam
  for (const sy of [208, 262]) K.box({ x: 921, y: sy + 8, w: 96, h: 8, d: 34, z: BZ + 36, col: '#7a4527', tex: 'planks' });
  for (let i = 0; i < 4; i++) { K.cyl({ x: 890 + i * 21, y: 208, z: BZ + 38, r: 8, h: 22, col: ['#ffe1a0', '#ffc9dc', '#d9f0c0', '#cfe8ff'][i], rough: 0.25 }); K.cyl({ x: 890 + i * 21, y: 186, z: BZ + 38, r: 8.5, h: 5, col: '#a0623d' }); }
  for (let i = 0; i < 3; i++) K.box({ x: 895 + i * 28, y: 262, w: 22, h: 24, d: 22, z: BZ + 38, col: ['#e8524a', '#7a5ac8', '#4fb06a'][i], r: 3 });
  // knitted mittens drying on a line
  K.rope({ pts: [[440, 58, -140], [560, 84, -140], [680, 58, -140]], r: 1.2, col: '#3a3350' });
  const mits = K.group({ dynamic: true }), mlist = [];
  K.into(mits, () => { for (let i = 0; i < 4; i++) { const g = K.group({ x: 470 + i * 60, y: 72 + Math.sin(i) * 4, z: -140, dynamic: true }); K.into(g, () => { K.box({ x: 0, y: 26, w: 20, h: 26, d: 8, col: ['#e8524a', '#62c6c9', '#ffd25a', '#7a5ac8'][i], tex: 'fabric', r: 5 }); K.box({ x: 9, y: 18, w: 8, h: 12, d: 7, col: ['#e8524a', '#62c6c9', '#ffd25a', '#7a5ac8'][i], tex: 'fabric', r: 3 }); K.box({ x: 0, y: 4, w: 3, h: 6, d: 3, col: '#c9a26a' }); }); mlist.push(g); } });
  K.anim((t) => mlist.forEach((g, i) => { g.rotation.z = Math.sin(t + i) * 0.08; }));
  // Grandpa's armchair (he sits at 520) with a knitted throw
  K.box({ x: 520, y: 452, w: 106, h: 30, d: 74, z: -46, col: '#4a7bd8', tex: 'fabric', r: 10 });
  K.box({ x: 520, y: 420, w: 104, h: 84, d: 22, z: -84, col: '#3a63b8', tex: 'fabric', r: 10 });
  for (const k of [-1, 1]) K.box({ x: 520 + k * 54, y: 458, w: 22, h: 64, d: 78, z: -46, col: '#3a63b8', tex: 'fabric', r: 9 });
  for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) K.sphere({ x: 494 + k * 26, y: 362 + r * 22, z: -72, r: 2.4, col: '#1d3270', cast: false });
  K.box({ x: 504, y: 400, w: 48, h: 56, d: 4, z: -72, col: '#e8a23a', tex: 'fabric', tile: 20, rz: 0.12, r: 2 });
  // side table: its top is the platform at y = 390 (x 590..690)
  K.box({ x: 640, y: 404, w: 100, h: 14, d: 70, z: -10, col: '#a0623d', tex: 'planks', tile: 50, r: 3 });
  for (const lx of [600, 680]) for (const lz of [-36, 16]) K.box({ x: lx, y: 460, w: 9, h: 56, d: 9, z: lz, col: '#7a4527' });
  K.box({ x: 640, y: 432, w: 80, h: 5, d: 56, z: -10, col: '#7a4527' });
  for (let i = 0; i < 2; i++) K.box({ x: 618 + i * 24, y: 427, w: 18, h: 14, d: 14, z: -18, col: ['#e8524a', '#4a7bd8'][i], r: 2 });
  for (const [mx, col] of [[620, '#ffd25a'], [648, '#e8524a']]) { K.cyl({ x: mx, y: 390, z: -30, r: 8, h: 16, col }); K.torus({ x: mx + 9, y: 382, z: -30, r: 4.5, t: 1.5, col }); K.cyl({ x: mx, y: 375, z: -30, r: 7, h: 1, col: '#6a3a22' }); }
  K.motes({ kind: 'rise', x1: 618, x2: 652, y1: 300, y2: 372, z1: -34, z2: -26, n: 8, size: 14, col: '#ffffff', opacity: 0.3, add: false });
  K.cyl({ x: 674, y: 390, z: -28, r: 13, h: 2, col: '#fff8ea' }); for (let i = 0; i < 3; i++) K.cyl({ x: 668 + i * 6, y: 388, z: -28, r: 3.6, h: 3, col: '#c98a5a' });
  // hanging shelf (platform at y 270, x 700..840), slung from the ceiling on chains
  // counter with panels, cocoa tins, a cake under a glass dome and a bell
  K.box({ x: 855, y: 460, w: 190, h: 82, d: 70, z: -96, col: '#a0623d', tex: 'planks', tile: 46, r: 4 });
  for (let i = 0; i < 4; i++) K.box({ x: 789 + i * 45, y: 448, w: 36, h: 54, d: 4, z: -60, col: '#8a5232', tex: 'planks', tile: 30, r: 3 });
  K.box({ x: 855, y: 378, w: 212, h: 14, d: 82, z: -96, col: '#d9a56a', tex: 'planks', tile: 70, r: 4 });
  for (let i = 0; i < 3; i++) { K.cyl({ x: 772 + i * 22, y: 364, z: -100, r: 9, h: 26, col: ['#e8524a', '#6a3a22', '#e8524a'][i] }); K.cyl({ x: 772 + i * 22, y: 342, z: -100, r: 9.4, h: 5, col: FC.brass, metal: 0.7, rough: 0.3 }); }
  K.cyl({ x: 930, y: 364, z: -96, r: 22, h: 3, col: FC.brass, metal: 0.7, rough: 0.3 }); K.cyl({ x: 930, y: 361, z: -96, r: 14, h: 18, col: '#f4c8d8' }); K.sphere({ x: 930, y: 342, z: -96, r: 3.5, col: '#e8524a' });
  const dome = K.sphere({ x: 930, y: 362, z: -96, r: 21, col: '#dff2ff', opacity: 0.25, rough: 0.05, cast: false }); dome.scale.y = 21; dome.geometry = M3.geo('frostHemi', () => new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2));
  K.lathe({ x: 896, y: 364, z: -90, pts: [[0, 0], [9, 0], [8, -5], [4, -9], [0, -10]], col: '#e0b04e', metal: 0.8, rough: 0.3 });
  // Hettie's cast-iron cocoa stove (Hearth & Co.) with its pipe to the ceiling
  frost3IntStove(K, 1040);
  // the rafter beam (platform at y 150, x 880..1160): a heavy tie beam on iron brackets
  K.box({ x: 1030, y: 172, w: 340, h: 22, d: 44, z: -6, col: '#7a4527', tex: 'bark', tile: 70, r: 3 });
  for (const bx of [890, 1150]) { K.box({ x: bx, y: 168, w: 14, h: 18, d: 48, z: -6, col: FC.ink, metal: 0.5, rough: 0.4 }); }
  for (const bx of [900, 1140]) K.cyl({ x: bx, y: 150, z: -24, r: 2, h: 160, col: FC.ink, metal: 0.6, cast: false });
  K.box({ x: 1190, y: 460, w: 26, h: 500, d: 30, z: -50, col: '#7a4527', tex: 'bark', tile: 60, r: 3 });
  // the recipe card pinned to that post
  K.box({ x: 1150, y: 286, w: 84, h: 64, d: 4, z: -30, col: '#a0623d', tex: 'planks', r: 2 });
  K.picture({ x: 1150, y: 254, z: -27.4, w: 76, h: 56, res: 3, key: 'frostRecipeCard', rz: 0.05, draw(c, w, h) {
    c.fillStyle = '#fff8ea'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8524a'; c.fillRect(0, 0, w, 11);
    c.fillStyle = '#fff'; c.font = '800 7.5px Sniglet, Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('AVALANCHE COCOA', w / 2, 6);
    c.fillStyle = '#3a2414'; c.font = '700 5.4px Nunito, sans-serif'; c.textAlign = 'left';
    ['1. Yak milk in', '2. Flame = chimney pots', '3. Stir 3 times', '4. Cocoa, THEN mint', '5. Mallows on top'].forEach((s_, i) => c.fillText(s_, 5, 18 + i * 7.6));
    c.fillStyle = 'rgba(120,70,40,.35)'; c.beginPath(); c.arc(w - 10, h - 9, 5, 0, 7); c.fill();
  } });
  K.sphere({ x: 1150, y: 228, z: -25, r: 3, col: '#e8524a' });
  // hanging oil lamps on chains (two lights)
  for (const lx of [600, 900]) { K.cyl({ x: lx, y: 64, r: 1.2, h: 70, z: -40, col: FC.ink, cast: false }); frost3Lantern(K, lx, 96, -40, { snow: false, light: true, int: 1.25, dist: 420 }); }
  // rugs
  frost3IntRug(K, 360, 10, 160, ['#b0405a', '#e8a23a', '#62a07a', '#fff3d6'], 0.42);
  frost3IntRug(K, 870, 20, 110, ['#4a7bd8', '#3a63b8'], 0.4);
  frost3IntRug(K, 112, -40, 48, ['#8a6a4a'], 0.45);
  // foreground: a firewood stack and a footstool, low at the bottom corners
  for (let r = 0; r < 2; r++) for (let i = 0; i < 4 - r; i++) { const l = K.cyl({ x: 0, y: 0, r: 9, h: 70, col: FC.log, tex: 'bark', seg: 10 }); l.rotation.x = Math.PI / 2; l.position.set(170 + i * 19 + r * 9, -(451 - r * 17), 250); K.cyl({ x: 170 + i * 19 + r * 9, y: 451 - r * 17 + 8.4, z: 285.5, r: 8.4, h: 1, col: FC.logEnd, rx: Math.PI / 2, cast: false }).position.set(170 + i * 19 + r * 9, -(451 - r * 17), 285.5); }
  K.box({ x: 1030, y: 460, w: 70, h: 26, d: 50, z: 250, col: '#b0405a', tex: 'fabric', r: 10 });
  for (const lx of [1002, 1058]) K.cyl({ x: lx, y: 460, r: 4, h: 8, z: 250, col: '#5a2e1c' });
  frost3FixConds();
}
function frost3IntStove(K, x) {
  const Z = -110;
  K.cyl({ x, y: 330, r: 9, h: 320, z: Z - 10, col: '#3a3350', metal: 0.5, rough: 0.45 });
  for (let y = 60; y < 300; y += 50) K.cyl({ x, y, r: 11, h: 6, z: Z - 10, col: '#2a2440', metal: 0.5 });
  K.box({ x, y: 448, w: 124, h: 112, d: 84, z: Z, col: '#3a3350', metal: 0.45, rough: 0.45, r: 10 });
  K.box({ x, y: 340, w: 138, h: 12, d: 94, z: Z, col: '#4a4462', metal: 0.5, rough: 0.4, r: 4 });
  for (const lx of [988, 1092]) K.box({ x: lx, y: 460, w: 12, h: 14, d: 12, z: Z + 30, col: '#2a2440', metal: 0.5 });
  K.box({ x, y: 442, w: 92, h: 40, d: 6, z: Z + 42, col: '#221c35', r: 6 });
  const fb = K.group({ x, y: 432, z: Z + 44, dynamic: true }), fl = [];
  K.into(fb, () => { for (let i = 0; i < 3; i++) fl.push(K.sphere({ x: -22 + i * 22, y: 0, r: 8, sy: 1.3, col: ['#ff8a3a', '#ffd25a', '#ff5a3a'][i], glow: 3.4, cast: false })); });
  K.anim((t) => fl.forEach((f, i) => { f.scale.y = 8 * (1.1 + Math.abs(Math.sin(t * 8 + i)) * 0.5); }));
  K.glow({ x, y: 422, z: Z + 56, r: 70, col: '#ff9a4a', opacity: 0.55, pulse: 6 });
  K.light({ x, y: 420, z: Z + 110, col: '#ff9a50', int: 1.4, dist: 340, flicker: true });
  K.picture({ x, y: 362, z: Z + 42.4, w: 80, h: 12, alpha: true, key: 'frostHearthCo', res: 3, draw(c, w, h) { c.fillStyle = '#e0b04e'; c.font = '800 9px Sniglet, Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('HEARTH & CO.', w / 2, h / 2 + 1); } });
  // the big cocoa pot with a wooden handle, steaming
  K.cyl({ x, y: 328, r: 30, rt: 32, h: 40, z: Z, col: '#b7c3d8', metal: 0.7, rough: 0.25 });
  K.cyl({ x, y: 288, r: 33, h: 4, z: Z, col: '#9aa6bc', metal: 0.7, rough: 0.3 });
  K.cyl({ x, y: 289, r: 28, h: 1, z: Z, col: '#6a3a22' });
  const hd = K.box({ x: 0, y: 0, w: 34, h: 6, d: 6, col: '#7a4527' }); hd.position.set(x + 46, -306, Z);
  K.motes({ kind: 'rise', x1: x - 16, x2: x + 16, y1: 190, y2: 290, z1: Z - 10, z2: Z + 10, n: 12, size: 26, col: '#ffffff', opacity: 0.28, add: false });
}

// ============================================================
// CRAG'S CLIMBING SUPPLY
// ============================================================
function frost3GearShopSet(K) {
  const W_ = 1000, BZ = -260;
  frost3IntShell(K, W_, { wall: '#e3c184', side: '#c9a26a', ceil: '#6a3a22', beams: [40, 360, 700, 980] });
  K.box({ x: W_ / 2, y: 470, w: W_ + 400, h: 500, d: 16, z: BZ - 6, col: '#e3c184', tex: 'planks', tile: 40 });
  for (let x = -180; x < W_ + 200; x += 28) K.box({ x, y: 470, w: 4, h: 500, d: 6, z: BZ + 3, col: '#c9a26a', cast: false });
  K.box({ x: 370, y: 460, w: 940, h: 82, d: 12, z: BZ + 10, col: '#a8683e', tex: 'planks', tile: 34 });
  K.box({ x: 370, y: 384, w: 944, h: 12, d: 20, z: BZ + 14, col: '#7a4527', r: 2 });
  // door and the bench of boots
  K.box({ x: 112, y: 462, w: 90, h: 122, d: 10, z: BZ + 18, col: '#7a4527', r: 4 });
  K.box({ x: 112, y: 460, w: 66, h: 106, d: 10, z: BZ + 22, col: '#e8524a', tex: 'planks', tile: 30, r: 3 });
  K.sphere({ x: 134, y: 410, z: BZ + 29, r: 4, col: FC.brass, metal: 0.8, rough: 0.3 });
  K.box({ x: 195, y: 420, w: 74, h: 8, d: 34, z: BZ + 40, col: '#8a5a35', tex: 'planks' });
  for (const lx of [166, 224]) K.box({ x: lx, y: 460, w: 6, h: 32, d: 28, z: BZ + 40, col: '#6a3a22' });
  for (const bx of [184, 206]) K.box({ x: bx, y: 412, w: 16, h: 22, d: 20, z: BZ + 40, col: '#7a4527', r: 4 });
  // window with snow outside and a plant on the sill
  frost3IntWindow(K, 190, 120, BZ + 16, 100, 90, '#a0623d');
  K.cyl({ x: 223, y: 206, z: BZ + 34, r: 9, rt: 10, h: 14, col: '#c8694a' });
  for (const [lx, ly, a] of [[218, 188, -0.6], [228, 186, 0.6], [223, 182, 0]]) { const lf = K.sphere({ x: lx, y: ly, z: BZ + 34, r: 6, sx: 1, sy: 0.5, sz: 0.4, col: '#4fb06a' }); lf.rotation.z = -a; }
  // trail map and Bodil's ratings
  frost3IntFrame(K, 250, 282, BZ + 18, 80, 76, 'gearRoutes', (c, w, h) => { c.fillStyle = '#cfe8ff'; c.fillRect(0, 0, w, h); c.fillStyle = '#eef6ff'; c.beginPath(); c.moveTo(0, h); c.lineTo(w * 0.4, h * 0.16); c.lineTo(w * 0.58, h * 0.36); c.lineTo(w * 0.72, h * 0.1); c.lineTo(w, h); c.fill(); c.strokeStyle = '#8e9bbb'; c.lineWidth = 1.2; c.stroke(); c.setLineDash([3, 3]); c.strokeStyle = '#e8524a'; c.lineWidth = 2; c.beginPath(); c.moveTo(w * 0.12, h * 0.92); c.lineTo(w * 0.32, h * 0.68); c.lineTo(w * 0.55, h * 0.72); c.lineTo(w * 0.48, h * 0.48); c.lineTo(w * 0.66, h * 0.4); c.lineTo(w * 0.72, h * 0.14); c.stroke(); c.setLineDash([]); c.fillStyle = FC.ink; c.font = '800 8px Sniglet, Nunito'; c.textAlign = 'center'; c.fillText('ROUTES', w / 2, 9); }, { frame: '#fff8ea', metal: 0 });
  frost3IntFrame(K, 120, 285, BZ + 18, 150, 102, 'gearRatings2', (c, w, h) => {
    c.fillStyle = '#fff8ea'; c.fillRect(0, 0, w, h); c.fillStyle = FC.ink; c.textAlign = 'center'; c.font = '800 12px Sniglet, Nunito'; c.fillText('BODIL’S RATINGS', w / 2, 16);
    c.textAlign = 'left'; [['Yeti hugs:', 5], ['Penguins:', 3], ['Blizzards:', 1], ['Socks:', 4]].forEach(([s_, n], i) => { const yy = 36 + i * 16; c.font = '700 11px Nunito, sans-serif'; c.fillStyle = FC.ink; c.fillText(s_, 14, yy); c.strokeStyle = '#3a7bd8'; c.lineWidth = 1.5; c.lineCap = 'round'; for (let k = 0; k < n; k++) { const fx = 80 + k * 13, fy = yy - 4; c.beginPath(); for (let q = 0; q < 3; q++) { const an = q * Math.PI / 3; c.moveTo(fx - Math.cos(an) * 5, fy - Math.sin(an) * 5); c.lineTo(fx + Math.cos(an) * 5, fy + Math.sin(an) * 5); } c.stroke(); } });
  }, { frame: '#a0623d', metal: 0 });
  K.sphere({ x: 120, y: 232, z: BZ + 24, r: 3.5, col: '#e8524a' });
  // pegboard: rope coils, carabiners, a helmet, ice axes
  K.box({ x: 400, y: 200, w: 200, h: 120, d: 8, z: BZ + 18, col: '#d9b48a', r: 4 });
  K.picture({ x: 400, y: 140, z: BZ + 22.2, w: 192, h: 112, alpha: true, key: 'gearPegHoles', draw(c, w, h) { c.fillStyle = 'rgba(100,60,30,.4)'; for (let y = 8; y < h; y += 12) for (let x = 8; x < w; x += 12) { c.beginPath(); c.arc(x, y, 1.4, 0, 7); c.fill(); } } });
  for (let i = 0; i < 3; i++) { const col = ['#e8524a', '#62c6c9', '#ffd25a'][i]; for (let r = 0; r < 3; r++) { const tr = K.torus({ x: 340 + i * 60, y: 132 + r * 3, z: BZ + 30 + r * 3, r: 19 - r * 3, t: 3.2, col, rough: 0.8 }); tr.scale.y = 0.9; } }
  for (let i = 0; i < 6; i++) K.torus({ x: 318 + i * 30, y: 178, z: BZ + 28, r: 6, t: 1.8, col: ['#ffd25a', '#b7c3d8', '#e8524a'][i % 3], metal: 0.7, rough: 0.3 }).scale.y = 1.5;
  K.sphere({ x: 283, y: 116, z: BZ + 34, r: 15, col: '#ff8a3a', rough: 0.35 });
  K.box({ x: 283, y: 120, w: 32, h: 4, d: 30, z: BZ + 34, col: '#3a3350' });
  for (const [ax, a] of [[512, -0.25], [530, 0.25]]) { const hdl = K.box({ x: 0, y: 0, w: 6, h: 78, d: 6, col: '#a0623d' }); hdl.position.set(ax, -140, BZ + 30); hdl.rotation.z = -a; const hd = K.box({ x: 0, y: 0, w: 28, h: 6, d: 4, col: FC.steel, metal: 0.8, rough: 0.25 }); hd.position.set(ax + Math.sin(a) * 38, -101, BZ + 30); hd.rotation.z = -a + 0.2; }
  // ski rack with six skis
  for (const ry of [300, 430]) K.box({ x: 391, y: ry + 10, w: 156, h: 10, d: 24, z: BZ + 30, col: '#7a4527', r: 2 });
  for (let i = 0; i < 6; i++) { const sk = K.box({ x: 0, y: 0, w: 12, h: 200, d: 5, col: ['#e8524a', '#4a7bd8', '#ffd25a', '#4fb06a', '#7a5ac8', '#ff8a5b'][i], r: 3, rough: 0.35 }); sk.position.set(330 + i * 22, -340, BZ + 40); sk.rotation.z = 0.05; K.box({ x: 330 + i * 22, y: 356, w: 14, h: 16, d: 9, z: BZ + 42, col: FC.ink }); }
  // thermos shelf with the Crag Mk II flasks
  K.box({ x: 580, y: 200, w: 210, h: 10, d: 40, z: BZ + 32, col: '#7a4527', tex: 'planks', r: 2 });
  for (let i = 0; i < 5; i++) { const tx = 505 + i * 38; K.cyl({ x: tx, y: 190, z: BZ + 36, r: 11, h: 48, col: '#4fb06a', rough: 0.35, metal: 0.2 }); K.cyl({ x: tx, y: 142, z: BZ + 36, r: 12.5, h: 9, col: '#3a3350' }); K.cyl({ x: tx, y: 170, z: BZ + 36, r: 11.4, h: 6, col: '#fff3d6' }); }
  frost3Plaque(K, 580, 222, BZ + 30, 170, 18, 'Crag Mk II Thermos · 15¢', { col: '#fff3d6', tex: null, d: 3 });
  // backpacks on hooks
  for (const [bx, col] of [[620, '#e8524a'], [660, '#4a7bd8']]) { K.box({ x: bx, y: 298, w: 30, h: 40, d: 18, z: BZ + 30, col, tex: 'fabric', r: 7 }); K.box({ x: bx, y: 294, w: 22, h: 14, d: 6, z: BZ + 40, col: '#3a3350', r: 3 }); K.box({ x: bx, y: 272, w: 4, h: 10, d: 4, z: BZ + 40, col: '#ffd25a' }); }
  // the counter with boots, a brass register and a bell (Bodil stands in front at 580)
  K.box({ x: 580, y: 460, w: 240, h: 96, d: 70, z: -120, col: '#a0623d', tex: 'planks', tile: 46, r: 4 });
  for (let i = 0; i < 4; i++) K.box({ x: 488 + i * 57, y: 448, w: 48, h: 72, d: 4, z: -84, col: '#8a5232', tex: 'planks', tile: 30, r: 3 });
  K.box({ x: 580, y: 364, w: 262, h: 14, d: 82, z: -120, col: '#d9a56a', tex: 'planks', tile: 70, r: 4 });
  for (let i = 0; i < 3; i++) { const col = ['#7a4527', '#3a63b8', '#b0405a'][i]; K.box({ x: 500 + i * 70, y: 350, w: 26, h: 32, d: 22, z: -124, col, r: 6 }); K.box({ x: 506 + i * 70, y: 350, w: 40, h: 10, d: 24, z: -124, col: '#3a3350', r: 4 }); }
  K.box({ x: 681, y: 350, w: 30, h: 30, d: 26, z: -120, col: FC.brass, metal: 0.7, rough: 0.3, r: 3 }); K.box({ x: 681, y: 320, w: 22, h: 10, d: 4, z: -106, col: '#1d2a44' }); K.box({ x: 681, y: 316, w: 14, h: 4, d: 4.4, z: -106, col: '#7dffb0', glow: 1.6, cast: false });
  K.lathe({ x: 460, y: 350, z: -112, pts: [[0, 0], [9, 0], [8, -5], [4, -9], [0, -10]], col: '#e0b04e', metal: 0.8, rough: 0.3 });
  K.motes({ kind: 'rise', x1: 694, x2: 714, y1: 380, y2: 452, z1: -60, z2: -40, n: 8, size: 20, col: '#ffffff', opacity: 0.25, add: false });
  // the practice climbing wall (holds are the platforms)
  const WZ = -52;
  const panels = ['#8d8aa8', '#8580a2', '#958fb0', '#7f7c9c'];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) K.box({ x: 770 + i * 60, y: 140 + j * 80, w: 58, h: 78, d: 14, z: WZ - 8 + (i % 2) * 2, col: panels[(i + j * 3) % 4], rough: 0.85, tex: 'stone', tile: 70, r: 2 });
  K.box({ x: 860, y: 462, w: 256, h: 410, d: 8, z: WZ - 22, col: '#4a4462' });
  for (let i = 0; i < 26; i++) { const hx = 752 + M3.hsh(i * 3) * 216, hy = 76 + M3.hsh(i * 5) * 360, s = 5 + M3.hsh(i * 9) * 5; K.sphere({ x: hx, y: hy, z: WZ + 1, r: s, sx: 1.3, sy: 0.9, sz: 0.6, col: ['#e8524a', '#ffd25a', '#62c6c9', '#4fb06a', '#ff8fb8'][i % 5], rough: 0.6, ico: 1 }); }
  for (let i = 0; i < 9; i++) K.sphere({ x: 752 + M3.hsh(i * 7) * 216, y: 84 + M3.hsh(i * 3.3) * 350, z: WZ - 0.5, r: 7, sx: 1.4, sy: 0.8, sz: 0.1, col: '#e4e2ee', cast: false });
  K.torus({ x: 960, y: 70, z: WZ + 6, r: 6, t: 2, col: '#3a3350', metal: 0.6 });
  K.rope({ pts: [[960, 76, WZ + 8], [968, 260, WZ + 14], [952, 440, WZ + 10]], r: 2.2, col: '#e8524a' });
  K.box({ x: 860, y: 460, w: 252, h: 14, d: 50, z: -40, col: '#4a7bd8', tex: 'fabric', r: 6 });
  K.cyl({ x: 930, y: 62, z: WZ + 4, r: 1.5, h: 26, col: FC.ink }); K.extrude({ pts: [[930, 40], [950, 46], [930, 52]], d: 2, z: WZ + 4, col: '#ffd25a' });
  frost3Plaque(K, 860, 418, WZ + 6, 210, 18, 'PRACTICE WALL · PRIZE AT TOP!', { col: '#ffd25a', tex: null, d: 3 });
  // lights: two green pendants and a warm wall light at the climbing wall
  frost3IntPendant(K, 250, 76, -60, { light: true, int: 1.3, dist: 420 });
  frost3IntPendant(K, 610, 76, -60, { light: true, int: 1.3, dist: 420 });
  K.light({ x: 860, y: 200, z: 120, col: '#ffe0b0', int: 1.1, dist: 420 });
  // a swaying price tag on the ice axes
  const tag = K.group({ x: 536, y: 140, z: BZ + 40, dynamic: true });
  K.into(tag, () => { K.box({ x: 0, y: 12, w: 1, h: 12, d: 1, col: FC.ink }); K.box({ x: 0, y: 22, w: 18, h: 10, d: 2, col: '#fff3d6' }); });
  K.anim((t) => { tag.rotation.z = Math.sin(t * 1.6) * 0.15; });
  frost3IntRug(K, 200, 0, 70, ['#4fb06a', '#ffd25a'], 0.45);
  frost3IntRug(K, 580, 10, 140, ['#b0405a'], 0.38);
  // foreground: a coiled rope and a pair of crampons by the door, a crate of chalk bags at the right
  for (let i = 0; i < 3; i++) K.torus({ x: 175, y: 455 - i * 6, z: 250, r: 26 - i * 4, t: 5, col: '#e8524a', rough: 0.8, rx: Math.PI / 2 });
  K.box({ x: 830, y: 460, w: 70, h: 30, d: 50, z: 250, col: '#b98352', tex: 'planks', tile: 40, r: 3 });
  for (let i = 0; i < 3; i++) K.sphere({ x: 810 + i * 20, y: 428, z: 250, r: 9, sy: 0.8, col: ['#ffd25a', '#62c6c9', '#ff8fb8'][i], tex: 'fabric' });
  frost3FixConds();
}
// a resin climbing hold: top surface at y=0 from x 0..w
function frost3IntHold(K, p) {
  const cols = ['#e8524a', '#ffd25a', '#62c6c9', '#4fb06a'], col = cols[Math.floor(p.x / 10) % 4], w = p.w;
  K.box({ x: w / 2, y: 12, w, h: 12, d: 58, z: -22, col, rough: 0.55, r: 5 });
  K.sphere({ x: w * 0.55, y: 14, z: -26, r: w * 0.48, sx: 1, sy: 0.32, sz: 0.55, col, rough: 0.55, ico: 2 });
  K.sphere({ x: w * 0.5, y: 18, z: 6, r: 4, col: FC.ink, metal: 0.6 });
  K.box({ x: w * 0.3, y: 1, w: w * 0.4, h: 1.5, d: 30, z: -16, col: '#ffffff', opacity: 0.55, cast: false });
}

// ============================================================
// PENGUIN POST
// ============================================================
function frost3PostSet(K) {
  const W_ = 1100, BZ = -260;
  frost3IntShell(K, W_, { wall: '#bcd6ee', side: '#a9c6e2', sideTex: 'brick', ceil: '#2f3e60', beam: '#4a5a80', beams: [60, 420, 780, 1080] });
  // ice-brick back wall: real rounded blocks
  K.box({ x: W_ / 2, y: 470, w: W_ + 400, h: 500, d: 10, z: BZ - 8, col: '#8fb0d4' });
  const iceA = { col: '#d4e9fa', rough: 0.3, metal: 0.05 }, iceB = { col: '#c2dcf3', rough: 0.3, metal: 0.05 }, iceC = { col: '#e0f0fc', rough: 0.3, metal: 0.05 };
  for (let y = 0, r = 0; y < 460; y += 36, r++) for (let x = -200 - (r % 2) * 40; x < W_ + 200; x += 80) {
    const k = M3.hsh(x * 0.11 + r * 3.3); K.box({ x: x + 40, y: y + 36, w: 76, h: 32, d: 14, z: BZ + (k - 0.5) * 3, ...(k < 0.33 ? iceA : k < 0.66 ? iceB : iceC), r: 5, cast: false });
  }
  // envelope bunting
  for (const [x1, x2, sag] of [[20, 380, 40], [380, 760, 34]]) {
    const pts = []; for (let i = 0; i <= 12; i++) { const u = i / 12; pts.push([lerp(x1, x2, u), 30 + sag * 2 * 2 * u * (1 - u), -150]); }
    K.rope({ pts, r: 1.2, col: '#7a4527' });
    for (let i = 1; i < 9; i++) { const k = i / 9, ex = lerp(x1, x2, k), ey = 30 + sag * 2 * 2 * k * (1 - k); const e = K.box({ x: ex, y: ey + 16, w: 18, h: 12, d: 2, z: -150, col: ['#fff8ea', '#ffc9dc', '#cfe8ff'][i % 3], cast: false }); e.rotation.z = Math.sin(i) * 0.15; }
  }
  // the pneumatic tube along the ceiling with capsules whooshing through
  const tubeMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#d8f0ff'), roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.35, depthWrite: false });
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(-200, -96, -200), new THREE.Vector3(600, -96, -200), new THREE.Vector3(636, -86, -200), new THREE.Vector3(640, -50, -200), new THREE.Vector3(640, 40, -200)]);
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 60, 9, 12), tubeMat); tube.userData.dynamic = true; K.add(tube);
  for (let x = 60; x < 600; x += 140) frost3IntRodX(K, x - 6, x + 6, 96, -200, 11, { col: FC.brass, metal: 0.8, rough: 0.3 });
  const caps = []; for (let i = 0; i < 2; i++) caps.push(K.group({ x: 0, y: 96, z: -200, dynamic: true }));
  for (const cg of caps) K.into(cg, () => { const m = frost3IntRodX(K, -11, 11, 0, 0, 6.5, { col: FC.brass, metal: 0.8, rough: 0.3 }); m.position.y = 0; });
  K.anim((t) => caps.forEach((cg, i) => { cg.position.x = frostMod(t * 0.4 + i * 0.5, 1) * 640 - 40; }));
  // door
  K.box({ x: 112, y: 462, w: 90, h: 122, d: 10, z: BZ + 18, col: '#2f5a9a', r: 4 });
  K.box({ x: 112, y: 460, w: 66, h: 106, d: 10, z: BZ + 22, col: '#4a7bd8', tex: 'planks', tile: 30, r: 3 });
  K.sphere({ x: 134, y: 410, z: BZ + 29, r: 4, col: FC.brass, metal: 0.8, rough: 0.3 });
  // sorting chute from the ceiling with letters tumbling down it
  const ch = new THREE.CatmullRomCurve3([new THREE.Vector3(220, 40, -190), new THREE.Vector3(220, -240, -190), new THREE.Vector3(236, -292, -190), new THREE.Vector3(280, -312, -190), new THREE.Vector3(340, -322, -190)]);
  const chute = new THREE.Mesh(new THREE.TubeGeometry(ch, 40, 20, 12, false), M3.std('#b7c3d8', { metal: 0.6, rough: 0.35 })); chute.castShadow = true; K.add(chute);
  for (let y = 40; y < 240; y += 60) frost3IntRodX(K, 196, 244, y, -190, 3, { col: '#8392ae', metal: 0.6 }).scale.set(1, 1, 8);
  const lets = []; for (let i = 0; i < 3; i++) lets.push(K.box({ x: 220, y: 0, w: 24, h: 16, d: 2, z: -164, col: '#fff8ea', cast: false, dynamic: true }));
  K.anim((t) => lets.forEach((l, i) => { const k = frostMod(t * 0.35 + i / 3, 1); l.position.set(220 + Math.sin(k * 6) * 4, -(k * 260), -164); l.rotation.z = k * 3; }));
  // back sorting table with pigeonholes
  K.box({ x: 265, y: 392, w: 270, h: 92, d: 40, z: BZ + 26, col: '#8a5232', tex: 'planks', tile: 50 });
  for (let r = 0; r < 3; r++) for (let k = 0; k < 9; k++) { K.box({ x: 148 + k * 29, y: 330 + r * 28, w: 25, h: 24, d: 6, z: BZ + 47, col: '#5a3020' }); if (M3.hsh(r * 11 + k) > 0.4) K.box({ x: 148 + k * 29, y: 328 + r * 28, w: 17, h: 10, d: 8, z: BZ + 48, col: ['#fff8ea', '#ffc9dc', '#cfe8ff', '#ffe1a0'][(r + k) % 4], cast: false }); }
  K.box({ x: 265, y: 412, w: 296, h: 12, d: 90, z: BZ + 64, col: '#d9a56a', tex: 'planks', r: 3 });
  for (const lx of [126, 404]) K.box({ x: lx, y: 460, w: 12, h: 48, d: 12, z: BZ + 70, col: '#7a4527' });
  K.box({ x: 345, y: 400, w: 90, h: 40, d: 40, z: BZ + 70, col: '#d9b48a', tex: 'fabric', r: 6 });
  // clerks at work: one stamping, one filing letters (decor, not actors)
  const pA = K.group({ x: 200, y: 460, z: -130, s: 0.95, dynamic: true }); let uA; K.into(pA, () => { uA = frost3Penguin(K, { x: 200 }, { cap: '#ff8a5b' }); });
  const pB = K.group({ x: 330, y: 460, z: -130, s: 0.92, dynamic: true }); let uB; K.into(pB, () => { uB = frost3Penguin(K, { x: 330 }, { cap: '#7a5ac8', flap: () => Math.sin(T * 2) > 0.5 }); });
  const stamp = K.group({ x: 222, y: 400, z: -175, dynamic: true }); K.into(stamp, () => { K.box({ x: 0, y: 0, w: 16, h: 5, d: 12, col: '#e8524a' }); K.box({ x: 0, y: -5, w: 9, h: 16, d: 9, col: '#a0623d' }); });
  K.anim((t, dt) => { uA(t, dt, { facing: 1 }); const st = Math.max(0, Math.sin(t * 5)); stamp.position.y = -(400 - st * 12); pB.position.x = 330 + Math.sin(t * 0.8) * 30; uB(t, dt, { facing: Math.cos(t * 0.8) > 0 ? 1 : -1 }); });
  // the counter: tiled ice front (Postmaster stands on the step behind it)
  K.box({ x: 500, y: 460, w: 212, h: 90, d: 20, z: -8, col: '#4a7bd8', tex: 'tiles', tile: 40, r: 5 });
  K.box({ x: 500, y: 370, w: 224, h: 12, d: 40, z: -14, col: '#cfe8ff', rough: 0.2, r: 4 });
  K.box({ x: 500, y: 460, w: 212, h: 76, d: 56, z: -50, col: '#2f5a9a', r: 4 });
  frost3Plaque(K, 500, 418, 3, 150, 18, 'NO SLIP · NO PARCEL', { col: '#fff3d6', tex: null, d: 3 });
  K.box({ x: 421, y: 358, w: 30, h: 14, d: 22, z: -14, col: FC.brass, metal: 0.7, rough: 0.3, r: 3 }); K.cyl({ x: 421, y: 344, z: -14, r: 15, h: 2, col: '#e0b04e', metal: 0.8, rough: 0.3 }); K.box({ x: 421, y: 342, w: 18, h: 10, d: 14, z: -14, col: '#d9b48a', r: 2 });
  K.box({ x: 575, y: 358, w: 30, h: 7, d: 20, z: -14, col: '#3a3350', r: 2 }); K.box({ x: 575, y: 357, w: 26, h: 2, d: 16, z: -14, col: '#e8524a' });
  K.box({ x: 545, y: 358, w: 10, h: 18, d: 10, z: -16, col: '#7a4527' });
  // posters: employee of the month and the wanted sign, a clock with moving hands
  frost3IntFrame(K, 670, 200, BZ + 22, 126, 146, 'postEmployee', (c, w, h) => {
    c.fillStyle = '#fff8ea'; c.fillRect(0, 0, w, h); c.fillStyle = '#cfe8ff'; c.fillRect(6, 40, w - 12, h - 56);
    c.save(); c.beginPath(); c.rect(6, 40, w - 12, h - 56); c.clip(); c.fillStyle = 'rgba(255,210,90,.5)'; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; c.beginPath(); c.moveTo(w / 2, h - 30); c.lineTo(w / 2 + Math.cos(a) * 90, h - 30 + Math.sin(a) * 90); c.lineTo(w / 2 + Math.cos(a + 0.2) * 90, h - 30 + Math.sin(a + 0.2) * 90); c.closePath(); c.fill(); }
    c.translate(w / 2, h - 22); c.lineJoin = 'round'; c.lineCap = 'round'; frostPenguin(c, 0, { monocle: true, cap: '#e8524a', s: 1.0 }); c.restore();
    c.fillStyle = FC.ink; c.textAlign = 'center'; c.font = '800 12px Sniglet, Nunito'; c.fillText('EMPLOYEE', w / 2, 16); c.fillText('OF THE MONTH', w / 2, 32); c.font = '700 9px Nunito, sans-serif'; c.fillText('(every month)', w / 2, h - 5);
  }, { frame: '#fff8ea', metal: 0 });
  K.picture({ x: 470, y: 236, z: BZ + 24, w: 104, h: 80, rz: -0.05, res: 3, key: 'postWanted', draw(c, w, h) { c.fillStyle = '#ffe7a0'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(120,80,20,.4)'; c.lineWidth = 2; c.strokeRect(2, 2, w - 4, h - 4); c.textAlign = 'center'; c.font = '800 12px Sniglet, Nunito'; c.fillStyle = '#b0405a'; c.fillText('WANTED:', w / 2, 18); c.fillStyle = FC.ink; c.font = '800 13px Sniglet, Nunito'; c.fillText('TALLER', w / 2, 36); c.fillText('SHELVES', w / 2, 52); c.font = '700 8px Nunito, sans-serif'; c.fillText('(or shorter parcels)', w / 2, 70); } });
  K.cyl({ x: 420, y: 150, z: BZ + 20, r: 22, h: 8, col: FC.brass, metal: 0.7, rough: 0.3, rx: Math.PI / 2 }).position.set(420, -150, BZ + 20);
  K.cyl({ x: 420, y: 150, z: BZ + 24, r: 17, h: 2, col: '#fff8ea', rx: Math.PI / 2 }).position.set(420, -150, BZ + 25);
  const ch1 = K.group({ x: 420, y: 150, z: BZ + 27, dynamic: true }), mh = frost3IntHand(K, ch1, 13, 2), hh = frost3IntHand(K, ch1, 8, 2.4);
  K.anim((t) => { mh.rotation.z = -t * 2; hh.rotation.z = -t * 0.2; });
  // the cubby wall (the climbable shelves stick out of it)
  const CZ = -96;
  K.box({ x: 930, y: 462, w: 306, h: 446, d: 110, z: CZ, col: '#a0623d', tex: 'planks', tile: 60, r: 4 });
  for (let r = 0; r < 9; r++) for (let k = 0; k < 6; k++) {
    const x = 811 + k * 48, y = 70 + r * 47, h_ = M3.hsh(r * 7 + k);
    K.box({ x, y, w: 42, h: 40, d: 1, z: CZ + 55.5, col: '#4a2616', cast: false });
    if (h_ > 0.62) { K.box({ x, y: y - 2, w: 32, h: 26, d: 16, z: CZ + 57, col: ['#d9b48a', '#c9a07a', '#e0c09a'][(r + k) % 3], r: 2 }); K.box({ x, y: y - 2, w: 3, h: 27, d: 17, z: CZ + 57, col: '#7a4527', cast: false }); }
    else if (h_ > 0.3) for (let j = 0; j < 3; j++) K.box({ x: x - 2 + j * 2, y: y - 4 - j * 2, w: 28, h: 20, d: 2, z: CZ + 57 + j * 2, col: ['#fff8ea', '#ffc9dc', '#cfe8ff'][(r + k + j) % 3], cast: false });
    K.box({ x, y: y + 2, w: 18, h: 4, d: 4, z: CZ + 66, col: '#e0b04e', metal: 0.7, rough: 0.3, cast: false });
  }
  for (let k = 0; k <= 6; k++) K.box({ x: 787 + k * 48, y: 460, w: 6, h: 430, d: 10, z: CZ + 60, col: '#8a5232' });
  for (let r = 0; r <= 9; r++) K.box({ x: 931, y: 76 + r * 47 - 47 + 3, w: 296, h: 6, d: 10, z: CZ + 60, col: '#8a5232' });
  // mail sacks and a clerk asleep on them
  for (const [x, y] of [[700, 446], [736, 448]]) { K.sphere({ x, y, z: -150, r: 22, sy: 0.8, col: '#d9b48a', tex: 'fabric', ico: 2 }); K.cyl({ x, y: y - 14, z: -150, r: 4, rt: 6, h: 8, col: '#7a4527' }); }
  const pS = K.group({ x: 718, y: 434, z: -140, s: 0.62, rz: 0.25, dynamic: true }); let uS; K.into(pS, () => { uS = frost3Penguin(K, { x: 718 }, { cap: '#62c6c9' }); });
  K.anim((t, dt) => { uS(t, dt, { facing: -1 }); pS.scale.y = 0.62 * (1 + Math.sin(t * 1.5) * 0.03); });
  const zz = K.picture({ x: 700, y: 396, z: -120, w: 16, h: 16, alpha: true, key: 'postZ', draw(c, w, h) { c.fillStyle = FC.ink; c.font = '800 14px Sniglet, Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('z', w / 2, h / 2); } });
  zz.userData.dynamic = true; zz.material.transparent = true;
  K.anim((t) => { const k = frostMod(t * 0.5, 1); zz.position.set(700 - k * 6, -(396 - k * 26), -120); zz.material.opacity = 1 - k; zz.scale.setScalar(1 + k * 0.5); });
  // hanging lamps and a cool light for the cubbies
  frost3IntPendant(K, 300, 140, -80, { light: true, int: 1.4, dist: 440 });
  frost3IntPendant(K, 560, 140, -80, { light: true, int: 1.4, dist: 440 });
  K.light({ x: 930, y: 230, z: 120, col: '#ffe6c0', int: 1.1, dist: 460 });
  // rugs
  frost3IntRug(K, 500, 30, 160, ['#e8524a', '#fff3d6', '#e8524a'], 0.36);
  frost3IntRug(K, 112, -40, 46, ['#6a7a9a'], 0.45);
  // foreground: mail sacks and a stack of parcels, low at the bottom corners
  for (const [x, r] of [[170, 24], [210, 20]]) { K.sphere({ x, y: 460 - r * 0.7, z: 250, r, sy: 0.8, col: '#d9b48a', tex: 'fabric', ico: 2 }); K.cyl({ x, y: 460 - r * 1.3, z: 250, r: 4, rt: 6, h: 8, col: '#7a4527' }); }
  for (const [x, y, w, h] of [[930, 460, 56, 26], [940, 434, 40, 18]]) { K.box({ x, y, w, h, d: 40, z: 250, col: '#d9b48a', r: 3 }); K.box({ x, y: y + 0.5, w: 4, h: h + 1, d: 41, z: 250, col: '#7a4527', cast: false }); }
  frost3FixConds();
}
// a cubby shelf sticking out of the pigeonhole wall: top at y 0, x 0..w
function frost3IntShelf(K, p) {
  const w = p.w;
  K.box({ x: w / 2, y: 14, w: w + 8, h: 14, d: 86, z: -6, col: '#b07a4c', tex: 'planks', tile: 50, r: 3 });
  K.box({ x: w / 2, y: 2, w: w + 10, h: 5, d: 4, z: 37, col: '#e0b04e', metal: 0.7, rough: 0.3, cast: false });
  for (const bx of [10, w - 10]) K.extrude({ pts: [[bx - 3, 14], [bx + 3, 14], [bx + 3, 44]], d: 5, z: -40, col: '#7a4527' });
}
// the marshmallow parcel (pickup, origin at its centre)
function frost3IntParcel(K, p) {
  K.box({ x: 0, y: 20, w: 56, h: 40, d: 40, col: '#d9b48a', r: 5 });
  K.box({ x: 0, y: 20.5, w: 5, h: 41, d: 41, col: '#7a4527', cast: false });
  K.box({ x: 0, y: 2, w: 57, h: 5, d: 41, col: '#7a4527', cast: false });
  for (const [x, z] of [[-14, -6], [0, 6], [14, -4]]) K.cyl({ x, y: -20, z, r: 7, h: 12, col: '#ffffff', rough: 0.9 });
  K.picture({ x: 8, y: 6, z: 20.5, w: 26, h: 14, alpha: true, key: 'parcelHH', draw(c, w, h) { c.fillStyle = '#fff8ea'; c.fillRect(0, 0, w, h); c.fillStyle = FC.ink; c.font = '800 8px Sniglet, Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('H.H.', w / 2, h / 2 + 1); } });
}
// Pudding the cat: curled up asleep, tail tip twitching
function frost3IntCat(K, a) {
  const root = K.group({ z: -26 }), body = K.group({ parent: root, dynamic: true }), tail = K.group({ x: 24, y: -6, parent: root, dynamic: true });
  const fur = { col: '#f0a25a', rough: 0.8 };
  K.into(body, () => {
    K.sphere({ x: 0, y: -13, r: 28, sx: 1, sy: 0.5, sz: 0.75, ...fur, ico: 2 });
    for (let i = 0; i < 4; i++) K.box({ x: -12 + i * 9, y: -20, w: 4, h: 4, d: 30, z: 0, col: '#d07a3a', cast: false }).position.y = 22;
    K.sphere({ x: -22, y: -14, z: 6, r: 12, ...fur, ico: 2 });
    for (const k of [-1, 1]) { const e = K.cone({ x: 0, y: 0, r: 5, h: 10, col: '#f0a25a', seg: 4 }); e.position.set(-24 + k * 1, 26, 6 + k * 7); e.rotation.set(k * 0.4, 0, 0.5); }
    for (const k of [-1, 1]) K.torus({ x: -32, y: -16, z: 6 + k * 5, r: 2.6, t: 0.8, arc: Math.PI, col: FC.ink, ry: Math.PI / 2, rx: Math.PI });
    K.sphere({ x: -33.5, y: -12, z: 6, r: 1.8, col: '#ff8fa8' });
  });
  K.into(tail, () => { K.sphere({ x: 4, y: 0, z: 14, r: 7, sx: 1.6, sy: 0.6, ...fur }); K.sphere({ x: -8, y: 2, z: 22, r: 6, sx: 1.6, sy: 0.6, col: '#d07a3a' }); });
  const zz = K.picture({ x: -14, y: -48, z: 10, w: 16, h: 16, alpha: true, key: 'postZ', draw(c, w, h) { c.fillStyle = FC.ink; c.font = '800 14px Sniglet, Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('z', w / 2, h / 2); } });
  zz.userData.dynamic = true;
  frost3Bake(root);
  return (t) => { body.scale.y = 1 + Math.sin(t * 2) * 0.05; tail.rotation.y = Math.sin(t * 2.3) * 0.25 + Math.sin(t * 7) * 0.05; const k = frostMod(t * 0.5, 1); zz.position.set(-14 + k * 10, 44 + k * 30, 10); zz.material.opacity = 1 - k; };
}

// ---------- wiring ----------
(function frost3IntWire() {
  const none = () => {};
  const lodge = SCENES.frost_lodge;
  Object.assign(lodge, { floorZ: [-260, 320], set3d: frost3LodgeSet, env3d: FROST_ENV_LODGE });
  frost3Actor('frost_lodge', 'Pudding').model3d = frost3IntCat;
  lodge.plats[0].model3d = none; // side table is part of the set
  lodge.plats[1].model3d = (K, p) => {
    K.box({ x: p.w / 2, y: 16, w: p.w + 10, h: 16, d: 64, z: -8, col: '#a0623d', tex: 'planks', tile: 50, r: 3 });
    for (const bx of [8, p.w - 8]) K.cyl({ x: bx, y: 0, r: 1.6, h: 270, z: -34, col: FC.ink, metal: 0.6, cast: false });
    for (let i = 0; i < 4; i++) { const jx = 16 + i * 32; K.cyl({ x: jx, y: 0, z: -24, r: 10, h: 26, col: ['#cfe8ff', '#ffe1a0', '#ffc9dc', '#d9f0c0'][i], rough: 0.2 }); K.cyl({ x: jx, y: -26, z: -24, r: 9, h: 7, col: '#a0623d' }); }
  };
  lodge.plats[2].model3d = none; // the rafter beam is part of the set
  const gear = SCENES.frost_gear;
  Object.assign(gear, { floorZ: [-260, 320], set3d: frost3GearShopSet, env3d: FROST_ENV_GEAR });
  for (const p of gear.plats) p.model3d = frost3IntHold;
  const post = SCENES.frost_post;
  Object.assign(post, { floorZ: [-260, 320], set3d: frost3PostSet, env3d: FROST_ENV_POST });
  for (const p of post.plats) p.model3d = frost3IntShelf;
  const parcel = post.pickups.find((p) => p.key === 'frost_parcel'); if (parcel) parcel.model3d = frost3IntParcel;
  frost3Actor('frost_post', 'Postmaster Waddleworth').model3d = (K, a) => {
    const g = K.group({ z: -30 }); let u; K.into(g, () => { u = frost3Penguin(K, a, { s: 1.2, monocle: true, cap: '#e8524a', bow: '#ffd25a' }); });
    return u;
  };
  frost3Actor('frost_post', 'Clerk Dabble').model3d = (K, a) => frost3Penguin(K, a, { cap: '#4a7bd8' });
  frost3Actor('frost_post', 'Clerk Nib').model3d = (K, a) => frost3Penguin(K, a, { cap: '#4fb06a', face: () => 1, flap: () => Math.sin(T * 0.8) > 0.6 });
})();

// ============================================================
// MOUNTAIN SCENES IN 3D: Switchback Trail, Yeti's Pass, Ice Cave
// ============================================================
let _fmFall = null, _fmCaveIce = null;
function frost3MtnFallMat() { return _fmFall || (_fmFall = new THREE.MeshStandardMaterial({ color: new THREE.Color('#a8dcf6'), roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.8, emissive: new THREE.Color('#4a9ad8'), emissiveIntensity: 0.45 })); }
function frost3MtnCaveIce() { return _fmCaveIce || (_fmCaveIce = new THREE.MeshStandardMaterial({ color: new THREE.Color('#6fb8e8'), roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.45, emissive: new THREE.Color('#1f5aa8'), emissiveIntensity: 0.4, depthWrite: false })); }
const FM = { rock: '#66728f', rockLt: '#8490ae', rockDk: '#48516d', cave: '#1d2b52', caveDk: '#121c3a' };
// box geometry in game coords (x centre, y bottom, z centre) for merging
function frost3MtnBox(x, y, z, w, h, d) { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, -(y - h / 2), z); return g; }
// faceted boulder geometry (game coords: x,y centre)
function frost3MtnRockGeo(x, y, z, r, sx = 1.3, sy = 0.8, sz = 1, seed = 0, det = 0) {
  const g = new THREE.IcosahedronGeometry(r, det); g.scale(sx, sy, sz);
  g.rotateY(M3.hsh(seed * 1.7 + x) * 6); g.rotateX((M3.hsh(seed + y) - 0.5) * 0.6); g.translate(x, -y, z); return g;
}
// remove the core's default box walls (brick) so we can dress them ourselves
function frost3MtnDropWalls(K, sc) {
  const root = R3.root;
  for (const wl of sc.walls || []) {
    const cx = (wl.x1 + wl.x2) / 2;
    for (const m of root.children.slice()) if (m.isMesh && m.geometry.parameters && m.geometry.parameters.depth === 180 && Math.abs(m.position.x - cx) < 0.5 && Math.abs(m.position.z + 20) < 0.5) root.remove(m);
  }
}
// a craggy cliff mass: an extruded silhouette with faceted boulders studding its front face
function frost3MtnCliff(K, pts, z, d, o = {}) {
  K.extrude({ pts, d, z, col: o.col || FM.rock, rough: 0.95, tex: 'stone', tile: 160, cast: o.cast ?? true });
  const rocks = [], snows = [], seed = o.seed || 1;
  let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9; for (const [x, y] of pts) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
  const inside = (px, py) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) c = !c; } return c; };
  const n = o.n || 60, fz = z + d / 2;
  for (let i = 0; i < n * 3 && rocks.length < n; i++) {
    const x = minX + M3.hsh(i * 3.1 + seed) * (maxX - minX), y = minY + M3.hsh(i * 7.3 + seed) * (maxY - minY);
    if (!inside(x, y) || (o.skip && o.skip(x, y))) continue;
    const r = (o.size || 50) * (0.6 + M3.hsh(i * 1.7 + seed) * 0.8);
    rocks.push(frost3MtnRockGeo(x, y, fz - r * 0.35, r, 1.5, 0.75, 0.7, i + seed, 0));
    if (M3.hsh(i * 13 + seed) > (o.snow ?? 0.5)) snows.push(frost3MtnRockGeo(x, y - r * 0.55, fz - r * 0.2, r * 0.85, 1.4, 0.22, 0.75, i + seed, 1));
  }
  frost3Merged(K, rocks, M3.std(o.col2 || FM.rockLt, { rough: 0.9, flat: true }), { cast: true });
  if (snows.length) frost3Merged(K, snows, M3.std(FC.snow, { rough: 0.85 }));
}
// ---------- platform models ----------
function frost3MtnRockLedge(K, p) {
  const w = p.w, s = p.x * 0.37 + p.y;
  K.extrude({ pts: [[-4, 6], [w + 4, 6], [w + 8, 22], [w - 16, 40], [w * 0.62, 52 + M3.hsh(p.x) * 10], [w * 0.32, 46], [2, 34]], d: 240, z: -96, col: '#7a87a8', rough: 0.95, bevel: 5, tex: 'stone', tile: 90 });
  const rocks = [];
  for (let i = 0; i < Math.max(3, w / 40); i++) { const x = 8 + M3.hsh(i + s) * (w - 16), r = 12 + M3.hsh(i * 3 + s) * 10; rocks.push(frost3MtnRockGeo(x, 22 + M3.hsh(i * 5 + s) * 14, 26 - r * 0.3, r, 1.4, 0.8, 0.7, i + s)); }
  frost3Merged(K, rocks, M3.std('#97a3c2', { rough: 0.9, flat: true }), { cast: true });
  K.box({ x: w / 2, y: 13, w: w + 16, h: 13, d: 252, z: -96, col: FC.snow, r: 6, rough: 0.85 });
  for (let i = 0; i < 3; i++) K.sphere({ x: 10 + M3.hsh(i * 9 + s) * (w - 20), y: 8, z: 30, r: 12, sx: 1.6, sy: 0.45, col: FC.snow, ico: 1, cast: false });
  frost3Icicles(K, w * 0.45, w * 0.9, 34, 24, { len: 16, seed: s });
}
function frost3MtnIceLedge(K, p) {
  const w = p.w;
  frost3Merged(K, [frost3MtnBox(w / 2, 20, -96, w, 20, 236)], frost3IceMat(), { cast: false });
  K.box({ x: w / 2, y: 13, w: w - 10, h: 8, d: 220, z: -96, col: '#8fd8ff', glow: 0.9, emissive: '#5fc0ff', cast: false });
  frost3Icicles(K, 4, w - 4, 18, -10, { len: 22, seed: p.x, glow: true, dz: 50 });
  K.sphere({ x: w * 0.3, y: 0, z: -30, r: 14, sx: 1.6, sy: 0.3, col: FC.snow, cast: false });
}
function frost3MtnCrumble(K, p) {
  const gs = [], cracks = [];
  for (let i = 0; i < Math.ceil(p.w / 30); i++) {
    const g = new THREE.BoxGeometry(27, 18, 96); g.rotateZ((M3.hsh(i + p.x) - 0.5) * 0.08); g.rotateY((M3.hsh(i * 3) - 0.5) * 0.08); g.translate(i * 30 + 14, -9 - (i % 2), (M3.hsh(i * 7) - 0.5) * 6); gs.push(g);
    cracks.push(frost3MtnRockGeo(i * 30 + 14, 22, 30, 7, 1.2, 0.9, 1, i));
  }
  frost3Merged(K, gs, M3.std('#d6ecfa', { rough: 0.5 }), { cast: true });
  frost3Merged(K, cracks, M3.std('#b9d8f0', { rough: 0.6, flat: true }));
  for (let i = 0; i < 3; i++) K.sphere({ x: 15 + i * 40, y: 0, z: (i - 1) * 20, r: 11, sx: 1.4, sy: 0.35, col: FC.snow, cast: false });
}
// ---------- creature + hazard models ----------
// NOTE: the core hides every R3.models group not owned by a live actor *before* positioning hazards
// and never shows hazard groups again, so each hazard update re-shows its own parent group.
function frost3MtnHare(K, a) {
  const root = K.group({ z: -12 }), body = K.group({ parent: root, dynamic: true }), ears = K.group({ x: 10, y: -32, parent: body, dynamic: true });
  const fur = { col: '#fbfdff', rough: 0.8, ico: 2 };
  K.into(body, () => {
    K.sphere({ x: -2, y: -14, r: 15, sx: 1.15, sy: 0.82, ...fur });
    K.sphere({ x: -18, y: -16, r: 6, ...fur });
    K.sphere({ x: 13, y: -25, r: 10, ...fur });
    for (const k of [-1, 1]) { K.sphere({ x: 19, y: -28, z: k * 5, r: 2.3, col: FC.ink }); K.sphere({ x: 4 + k * 0, y: -4, z: k * 8, r: 6, sx: 1.6, sy: 0.5, ...fur }); }
    K.sphere({ x: 23, y: -23, r: 2.2, col: '#ff8fb8' });
  });
  K.into(ears, () => { for (const k of [-1, 1]) { const e = K.sphere({ x: 0, y: -10, z: k * 4, r: 4, sx: 0.8, sy: 3.2, col: '#fbfdff' }); e.rotation.z = -0.2; K.sphere({ x: 1.5, y: -10, z: k * 4.6, r: 2, sx: 0.6, sy: 2.6, col: '#ffc0d0' }).rotation.z = -0.2; } });
  frost3Bake(root);
  return (t, dt, a2) => {
    const mv = a2.moving, face = mv && a2.wdir ? a2.wdir : a2.facing;
    root.rotation.y += ((face > 0 ? -0.35 : 0.35 - Math.PI) - root.rotation.y) * Math.min(1, (dt || 0.016) * 8);
    body.position.y = mv ? Math.abs(Math.sin(t * 9)) * 10 : 0;
    ears.rotation.z = Math.sin(t * 2.3) * 0.12 + (mv ? -0.3 : 0);
  };
}
function frost3MtnMite(K, h) {
  const root = K.group({ z: -18, dynamic: true }), body = K.group({ parent: root, dynamic: true });
  K.into(body, () => {
    K.sphere({ x: 0, y: -16, r: 18, sx: 1.05, ico: 2, col: '#f4f8ff', rough: 0.7 });
    for (let i = 0; i < 5; i++) { const a = -0.9 + i * 0.45, c = K.cone({ x: 0, y: 0, r: 4, h: 14, col: '#bfefff', rough: 0.15, glow: 0.5, emissive: '#7fd8ff', seg: 5 }); c.position.set(Math.sin(a) * 15, 16 + Math.cos(a) * 15, -2); c.rotation.z = -a; }
    for (const k of [-1, 1]) { K.sphere({ x: k * 7, y: -19, z: 15, r: 2.8, col: FC.ink }); K.box({ x: k * 7, y: -25, z: 15, w: 10, h: 2.5, d: 2, col: FC.ink, rz: -k * 0.4 }); }
    for (let i = 0; i < 4; i++) K.cone({ x: -6 + i * 4, y: -8, z: 16.5, r: 1.6, h: 4, col: '#fff', rx: Math.PI }).position.set(-6 + i * 4, 9, 16.5);
  });
  frost3Bake(root);
  return (t, dt, hh) => { root.parent.visible = true; const sq = Math.abs(Math.sin(t * 10)); body.scale.set(1 + sq * 0.06, 1 - sq * 0.06, 1); root.rotation.y = hh.dir < 0 ? -0.5 : 0.5; };
}
function frost3MtnIcicle(K, h) {
  const g = K.group({ dynamic: true });
  K.into(g, () => {
    const m = new THREE.Mesh(M3.geo('fmIcicle', () => { const c = new THREE.ConeGeometry(12, 48, 6); c.rotateX(Math.PI); c.translate(0, -24, 0); return c; }), frost3IceGlowMat()); g.add(m);
    K.sphere({ x: 0, y: 2, r: 13, sx: 1.2, sy: 0.4, col: FC.snow, cast: false });
  });
  return (t, dt, hh) => { g.parent.visible = true; g.visible = hh.state !== 'gone'; g.position.x = hh.state === 'shake' ? Math.sin(t * 60) * 2 : 0; };
}
function frost3MtnSnowDrop(period, ph, top) {
  return (K, h) => {
    const g = K.group({ dynamic: true });
    K.into(g, () => { K.sphere({ x: 0, y: 0, r: 16, ico: 2, col: '#f4f8ff', rough: 0.8 }); for (let i = 0; i < 4; i++) K.sphere({ x: -10 + i * 7, y: -13 + (i % 2) * 3, r: 5, col: '#ffffff', ico: 1 }); });
    return (t, dt, hh) => { g.parent.visible = true; const k = frostMod(t / period + ph, 1); g.visible = hh.st === 'fall' || k > 0.7; g.position.x = hh.st === 'fall' ? 0 : Math.sin(t * 50) * 2; g.position.y = hh.st === 'fall' ? 0 : -(k - 0.7) * 20; g.rotation.z = t * 3; };
  };
}
// Rumbleton the yeti
function frost3MtnFluffGeo(pts, det = 1) { return pts.map(([x, y, r, z = 0]) => { const g = new THREE.IcosahedronGeometry(r, det); g.translate(x, -y, z); return g; }); }
function frost3MtnYeti(K, a) {
  const root = K.group({ z: -62, dynamic: true }), cold = K.group({ parent: root, dynamic: true, when: () => !F('frost_yeti_warm') }), warm = K.group({ parent: root, dynamic: true, when: () => F('frost_yeti_warm') });
  const furM = M3.std('#eef3ff', { rough: 0.95 }), shM = M3.std('#c9d7f2', { rough: 0.95 }), faceM = M3.std('#a9c2ee', { rough: 0.7 });
  const ring = (cx, cy, rx, ry, n, r, z = 0) => { const out = [[cx, cy, Math.min(rx, ry), z]]; for (let i = 0; i < n; i++) { const an = i / n * Math.PI * 2; out.push([cx + Math.cos(an) * rx, cy + Math.sin(an) * ry, r, z + Math.sin(an * 3) * 8]); } return out; };
  let coldHead, mouthC, needles, warmHead, mouthW, armW, steam;
  K.into(cold, () => {
    K.add(frost3Merged(K, frost3MtnFluffGeo([...ring(0, -70, 62, 52, 16, 22), [-46, -22, 24, 20], [46, -22, 24, 20], [0, -66, 50, -10], [-26, -56, 15, 44], [24, -56, 15, 44]]), furM, { cast: true }));
    for (const k of [-1, 1]) K.sphere({ x: k * 40, y: -8, z: 30, r: 22, sx: 1.2, sy: 0.55, col: '#9db0d8' });
    // frost crystals stuck in the fur
    for (let i = 0; i < 9; i++) { const an = -2.6 + i * 0.65, c = K.cone({ x: 0, y: 0, r: 4, h: 16, mat: frost3IceGlowMat(), seg: 5 }); c.position.set(Math.cos(an) * 64, 70 - Math.sin(an) * 56, 20); c.rotation.z = an - Math.PI / 2; c.castShadow = false; }
    // the long red scarf he is knitting
    K.rope({ pts: [[-30, -50, 46], [-50, -42, 40], [-80, -34, 30], [-110, -20, 30], [-140, -8, 34], [-160, -2, 40]], r: 6, col: '#e8524a' });
    needles = K.group({ x: -10, y: -62, z: 50, dynamic: true });
    K.into(needles, () => { for (const k of [-1, 1]) { const n = K.cyl({ x: 0, y: 0, r: 1.5, h: 40, col: '#ffd25a', metal: 0.5 }); n.position.set(k * 6, 18, 0); n.rotation.z = k * 0.5; } K.sphere({ x: 0, y: 4, r: 9, sx: 1.4, col: '#e8524a', ico: 1 }); });
    coldHead = K.group({ y: -128, dynamic: true });
    K.into(coldHead, () => {
      K.add(frost3Merged(K, frost3MtnFluffGeo(ring(0, 0, 40, 34, 12, 14)), furM, { cast: true }));
      K.sphere({ x: 0, y: 4, z: 26, r: 26, sx: 1.08, sy: 0.85, sz: 0.5, mat: faceM });
      for (const k of [-1, 1]) { K.sphere({ x: k * 11, y: -2, z: 38, r: 5.5, col: '#fff' }); K.sphere({ x: k * 11, y: -1, z: 42.5, r: 2.6, col: FC.ink }); K.box({ x: k * 11, y: -8, z: 40, w: 16, h: 5, d: 4, col: '#ffffff', r: 1.5 }); }
      for (const k of [-1, 1]) K.cone({ x: k * 16, y: 0, z: 36, r: 3, h: 12, mat: frost3IceGlowMat(), rx: Math.PI }).position.set(k * 16, -14, 38);
      mouthC = K.box({ x: 0, y: 16, z: 40, w: 22, h: 4, d: 3, col: FC.ink });
      K.sphere({ x: 0, y: -34, r: 30, sx: 1, sy: 0.35, col: FC.snow, cast: false });
    });
  });
  K.into(warm, () => {
    for (const k of [-1, 1]) { K.cyl({ x: k * 30, y: 0, r: 18, h: 42, col: '#eef3ff' }); K.sphere({ x: k * 30, y: -2, z: 6, r: 24, sx: 1.1, sy: 0.4, col: '#9db0d8' }); }
    K.add(frost3Merged(K, frost3MtnFluffGeo([...ring(0, -110, 60, 70, 18, 21), [0, -104, 56, -8]]), furM, { cast: true }));
    K.sphere({ x: 0, y: -80, z: 34, r: 40, sx: 1, sy: 0.78, sz: 0.5, mat: shM });
    const armL = K.group({ x: -58, y: -140, dynamic: true });
    K.into(armL, () => K.add(frost3Merged(K, frost3MtnFluffGeo([[0, 0, 17], [-4, 26, 17], [-6, 50, 16]]), furM, { cast: true })));
    armL.rotation.z = -0.3;
    armW = K.group({ x: 58, y: -140, dynamic: true });
    K.into(armW, () => K.add(frost3Merged(K, frost3MtnFluffGeo([[0, 0, 17], [6, 26, 17], [10, 50, 16]]), furM, { cast: true })));
    // striped red scarf
    K.torus({ x: 0, y: -168, r: 38, t: 10, col: '#e8524a', rx: Math.PI / 2 });
    for (let i = 0; i < 5; i++) K.box({ x: -28 + i * 14, y: -160, z: 40 - Math.abs(i - 2) * 4, w: 5, h: 16, d: 4, col: '#fff3d6' });
    K.box({ x: 26, y: -120, z: 42, w: 14, h: 44, d: 6, col: '#e8524a', rz: -0.2 });
    warmHead = K.group({ y: -206, dynamic: true });
    K.into(warmHead, () => {
      K.add(frost3Merged(K, frost3MtnFluffGeo(ring(0, 0, 42, 36, 12, 15)), furM, { cast: true }));
      K.sphere({ x: 0, y: 6, z: 28, r: 28, sx: 1.08, sy: 0.85, sz: 0.5, mat: faceM });
      for (const k of [-1, 1]) { K.torus({ x: k * 11, y: 0, z: 41, r: 5, t: 1.6, arc: Math.PI, col: FC.ink }); K.sphere({ x: k * 19, y: 10, z: 40, r: 5, sx: 1.3, sy: 0.6, col: '#ff9ab4' }); }
      mouthW = K.sphere({ x: 0, y: 16, z: 41, r: 8, sx: 1.4, sy: 0.6, sz: 0.4, col: '#6a3a5a' });
    });
    steam = K.group({ y: -230, dynamic: true });
    K.into(steam, () => { for (let i = 0; i < 6; i++) K.sphere({ x: (i % 2 ? 1 : -1) * 46, y: 0, r: 8, col: '#ffffff', opacity: 0.5, ico: 1, cast: false }); });
  });
  frost3Bake(root);
  return (t, dt, a2) => {
    const talking = typeof isTalking === 'function' && isTalking('Rumbleton');
    root.rotation.y += ((a2.facing > 0 ? 0.25 : -0.25) - root.rotation.y) * Math.min(1, (dt || 0.016) * 3);
    if (!F('frost_yeti_warm')) {
      root.position.x = Math.sin(t * 40) * 1.6;
      coldHead.rotation.z = Math.sin(t * 31) * 0.02; needles.rotation.z = Math.sin(t * 7) * 0.25;
      mouthC.position.y = -(16 + Math.sin(t * 40));
    } else {
      cold.visible = false;
      warmHead.rotation.z = Math.sin(t * 1.2) * 0.05; warmHead.position.y = 206 + Math.sin(t * 2) * 1.5;
      mouthW.scale.y = 0.6 * 8 * (talking ? 0.6 + Math.abs(Math.sin(t * 14)) : 0.6);
      armW.rotation.z = (a2.wave || a2.moving ? Math.sin(t * 8) * 0.4 : 0) + 0.6;
      steam.children.forEach((s, i) => { const k = frostMod(t * 0.6 + i / 6, 1); s.position.y = k * 60; s.position.x = ((i % 2) ? 1 : -1) * (46 + k * 10); s.scale.setScalar(6 + k * 10); s.material.opacity = 0.5 * (1 - k); });
      steam.visible = !frost3Clear();
    }
  };
}
// a thaw bell on a wooden frame (cave)
function frost3MtnBell(K, a) {
  const root = K.group({ z: -26 }), bell = K.group({ y: -140, parent: root, dynamic: true });
  K.into(root, () => {
    for (const k of [-1, 1]) K.box({ x: k * 30, y: 0, w: 9, h: 150, d: 9, col: '#7a4527', tex: 'planks', r: 2 });
    K.box({ x: 0, y: -144, w: 78, h: 10, d: 14, col: '#7a4527', tex: 'planks', r: 2 });
    K.sphere({ x: 0, y: -156, r: 20, sx: 2, sy: 0.35, col: FC.snow, cast: false });
    frost3Plaque(K, 0, -168, 4, 54, 16, 'RESET', { col: '#2a3a6a', ink: '#fff3d6', tex: null, d: 3 });
  });
  K.into(bell, () => {
    K.lathe({ x: 0, y: 0, pts: [[0, 6], [6, 6], [12, 12], [18, 34], [24, 50], [20, 52], [0, 46]].map(([r, y]) => [r, -y]).map(([r, y]) => [r, -y]), col: '#bfefff', rough: 0.15, metal: 0.2, glow: 0.4, emissive: '#62c6c9', seg: 20 });
    K.sphere({ x: 0, y: 54, r: 6, col: '#62c6c9', metal: 0.5 });
    K.glow({ x: 0, y: 34, z: 10, r: 50, col: '#9fe8ff', opacity: 0.4, pulse: 2 });
  });
  frost3Bake(root);
  return (t, dt, a2) => { bell.rotation.z = a2.ring > 0 ? Math.sin(t * 30) * 0.4 * a2.ring : Math.sin(t * 1.5) * 0.05; };
}
// a sliding block of clear ice (crate, origin bottom-centre)
function frost3MtnIceBlock(K, cr) {
  const w = cr.w, h = cr.h;
  frost3Merged(K, [frost3MtnBox(0, 0, 0, w, h, w)], frost3IceMat(), { cast: false });
  K.box({ x: 0, y: -6, w: w - 16, h: h - 16, d: w - 16, col: '#9fe0ff', glow: 0.7, emissive: '#5fc0ff', rough: 0.2, cast: false });
  K.box({ x: 0, y: -h + 2, w: w + 4, h: 9, d: w + 4, col: FC.snow, r: 4, rough: 0.85, cast: false });
  K.box({ x: -w / 2 + 10, y: -12, w: 4, h: h - 24, d: 2, z: w / 2 + 0.5, col: '#ffffff', glow: 0.8, cast: false });
}

// ============================================================
// SWITCHBACK TRAIL
// ============================================================
function frost3TrailSet(K) {
  const sc = this, gy = 1620;
  frost3MtnDropWalls(K, sc);
  frost3Backdrop(K, sc, { gy, summit: false, sunX: 900, sunY: -900, clouds: 6 });
  const sg = K.group({ y: gy - 460 }); K.into(sg, () => frost3Summit(K, 1100, -5600, 3600));
  frost3Weather(K, sc, { n: 220, gz1: -500, gz2: 300 });
  // the great cliff face, set back behind the ledges, with a snowy skyline rim
  const cliff = [[-60, 1700], [-60, 700], [0, 700], [120, 640], [200, 520], [380, 420], [520, 266], [640, 160], [820, 100], [1000, 60], [1400, 30], [1500, 30], [1500, 1700]];
  frost3MtnCliff(K, cliff, -400, 260, { n: 150, size: 46, seed: 3, snow: 0.9, col: '#465170', col2: '#55617f', skip: (x, y) => x > 120 && x < 270 && y > 690 });
  K.extrude({ pts: [[0, 708], [120, 648], [200, 528], [380, 428], [520, 274], [640, 168], [820, 108], [1000, 68], [1500, 38], [1500, 20], [1000, 50], [820, 90], [640, 150], [520, 256], [380, 410], [200, 510], [120, 630], [-60, 690]], d: 280, z: -390, col: FC.snow, rough: 0.85, bevel: 6, cast: false });
  // strata snow ledges across the cliff face
  // frozen waterfall (glowing ice column)
  const wf = []; for (let i = 0; i < 8; i++) { const g = new THREE.CylinderGeometry(22 - i % 3 * 4, 28 - i % 2 * 6, 930, 8, 1); g.translate(160 + i * 11, -(700 + 465), -250 + (i % 3) * 10); wf.push(g); }
  frost3Merged(K, wf, frost3MtnFallMat());
  frost3Icicles(K, 132, 244, 704, -180, { len: 46, step: 9, glow: true, seed: 6 });
  for (let i = 0; i < 6; i++) K.cone({ x: 150 + i * 18, y: gy, z: -170 + (i % 2) * 20, r: 14, h: 40 + M3.hsh(i) * 40, mat: frost3IceGlowMat(), cast: false });
  K.glow({ x: 200, y: 1150, z: -200, r: 220, col: '#9fe0ff', opacity: 0.18, pulse: 0.8 });
  // the right-hand cliff wall (gameplay wall 1372..1440)
  frost3MtnCliff(K, [[1372, 300], [1400, 280], [1460, 270], [1460, 1720], [1372, 1720]], -20, 180, { n: 26, size: 44, seed: 9 });
  K.box({ x: 1416, y: 300, w: 100, h: 14, d: 190, z: -20, col: FC.snow, r: 6, cast: false });
  frost3MtnCliff(K, [[-60, -2000], [30, -2000], [30, 1500], [-60, 1500]], -20, 180, { n: 30, size: 40, seed: 12 });
  // overhang that drops icicles
  frost3MtnCliff(K, [[1230, 60], [1400, 50], [1460, 50], [1460, 120], [1330, 128], [1260, 110]], -60, 140, { n: 8, size: 30, seed: 5 });
  frost3Icicles(K, 1264, 1398, 118, 8, { len: 26, seed: 4, glow: true });
  // little pines growing on the cliff
  for (const [x, y, h] of [[360, 1490, 90], [1150, 1000, 100], [560, 790, 80], [1020, 340, 90], [1370, 1620, 170], [1260, 1620, 130], [410, 1490, 60], [640, 790, 56], [80, 600, 70], [1090, 1250, 70]]) frost3Pine(K, x, y, -70, h);
  // the warm vent with a snowmint patch
  K.box({ x: 1206, y: 1000, w: 44, h: 18, d: 40, z: -30, col: '#4a4a5a', r: 7 });
  K.cyl({ x: 1206, y: 983, z: -30, r: 12, h: 2, col: '#1a1420' });
  for (let i = 0; i < 9; i++) K.sphere({ x: 1172 + i * 8, y: 994 - (i % 2) * 4, z: -6, r: 5, sx: 1.2, sy: 0.6, col: '#7fe0d0', glow: 0.3, emissive: '#3fb0a0' });
  K.motes({ kind: 'rise', x1: 1196, x2: 1216, y1: 820, y2: 984, z1: -40, z2: -20, n: 16, size: 30, col: '#ffffff', opacity: 0.35, add: false });
  K.glow({ x: 1206, y: 960, z: -10, r: 70, col: '#ffd0a0', opacity: 0.3, pulse: 2 });
  // trail markers with fluttering pennants
  for (const [x, y] of [[440, 1490], [700, 1370], [1230, 1000], [340, 680], [870, 450], [1380, 240]]) {
    K.cyl({ x, y, r: 3, h: 56, z: -40, col: '#7a4527' }); K.sphere({ x, y: y - 56, z: -40, r: 5, sy: 0.5, col: FC.snow, cast: false });
    K.box({ x: x - 9, y: y - 40, w: 12, h: 3, d: 4, z: -40, col: FC.ink }); frost3Lantern(K, x - 14, y - 22, -40, { halo: 40 });
    const pn = K.group({ x: x + 3, y: y - 50, z: -40, dynamic: true });
    K.into(pn, () => K.extrude({ pts: [[0, -6], [26, 0], [0, 6]], d: 1.5, col: '#e8524a', side: THREE.DoubleSide }));
    const ph = x * 0.1; K.anim((t) => { const wv = frost3Clear() ? 0.4 : 1; pn.rotation.y = Math.sin(t * 8 * wv + ph) * 0.5 * wv; });
  }
  // signs
  K.cyl({ x: 120, y: gy, r: 4, h: 84, z: -30, col: FC.logDk });
  frost3Plaque(K, 120, 1555, -26, 110, 30, '↑ Yeti’s Pass', { col: '#cfe0ff', tex: null, ink: FC.ink });
  K.cyl({ x: 1300, y: 240, r: 4, h: 84, z: -30, col: FC.logDk });
  frost3Plaque(K, 1300, 175, -26, 86, 30, 'Pass →', { col: '#cfe0ff', tex: null, ink: FC.ink });
  for (const px of [503, 613]) K.cyl({ x: px, y: gy, r: 3, h: 50, z: -60, col: '#7a4527' });
  frost3Plaque(K, 558, 1550, -56, 140, 40, 'Ice ledges', { col: '#fff8ea', tex: null, ink: FC.ink, sub: 'are slippery!' });
  frost3Cap(K, 558, 1530, -56, 140, 8, { h: 6 });
  // the tow-rope winch house
  K.box({ x: 251, y: gy, w: 54, h: 104, d: 60, z: -50, col: '#8a5232', tex: 'bark', tile: 40 });
  K.extrude({ pts: [[216, 1520], [251, 1492], [286, 1520]], d: 70, z: -50, col: '#5a3a3a', tex: 'shingle', tile: 40 });
  K.sphere({ x: 251, y: 1505, z: -50, r: 30, sx: 1.3, sy: 0.35, sz: 1.2, col: FC.snow, cast: false });
  frost3Gear(K, 250, 1530, -14, 14, { teeth: 8, speed: 2, on: () => F('frost_trail_top') });
  const tow = K.group({ dynamic: true, when: () => F('frost_trail_top') });
  K.into(tow, () => { K.cyl({ x: 250, y: 1530, r: 1.8, h: 130, z: -14, col: '#c9a26a' }); for (let i = 0; i < 5; i++) K.box({ x: 250, y: 1520 - i * 26, z: -12, w: 12, h: 5, d: 5, col: '#7a4527' }); });
  K.anim((t) => { if (F('frost_trail_top')) tow.children.forEach((m, i) => { if (i) m.position.y = -(1520 - (((i - 1) * 26 + t * 30) % 130)) + 2.5; }); });
  // snow ground clutter, drifts and the foreground
  frost3Drift(K, -100, 1500, gy, -420, { r: 50, gap: 110, sy: 0.5 });
  frost3Drift(K, -100, 1500, gy, 240, { r: 28, gap: 120, sy: 0.4, sink: 0.62, dz: 50 });
  frost3SnowDetails(K, 0, 1400, gy, { seed: 5, z1: -300, z2: 200, prints: [[300, 1300, 110]] });
  // spindrift blowing off the skyline
  K.motes({ kind: 'float', x1: 300, x2: 1300, y1: 40, y2: 460, z1: -200, z2: 0, n: 40, size: 26, col: '#e8f0ff', opacity: 0.3, add: false, when: () => !frost3Clear() });
  // the drift that hides the secret alcove (fades when the player is close)
  const alc = K.group({ x: 0, y: 0, z: 40, dynamic: true });
  const snowM = M3.std(FC.snow, { rough: 0.85 }).clone(), pineM = M3.std(FC.pine, { flat: true }).clone(), pineD = M3.std(FC.pineDk, { flat: true }).clone();
  for (const m of [snowM, pineM, pineD]) { m.transparent = true; m.opacity = 1; }
  K.into(alc, () => {
    K.sphere({ x: 136, y: 588, r: 70, sx: 1.4, sy: 0.85, sz: 0.6, mat: snowM, ico: 2 });
    K.sphere({ x: 92, y: 596, r: 40, sx: 1.2, sy: 0.7, sz: 0.6, mat: snowM, ico: 2 });
    for (const [x, y, r] of [[60, 560, 26], [118, 532, 30], [170, 540, 28], [204, 576, 30], [150, 610, 34]]) K.sphere({ x, y, r, sx: 1.2, sy: 0.8, sz: 0.7, mat: snowM, ico: 1 });
    for (const [px, ph] of [[210, 90], [62, 70]]) for (let i = 0; i < 3; i++) K.cyl({ x: px, y: 612 - 14 - i * 22, rt: 0, rb: 34 - i * 7, h: 40, seg: 8, mat: i % 2 ? pineM : pineD, flat: true }).scale.setScalar(ph / 90);
  });
  K.anim((t, dt) => { const near = Math.abs(P.x - 135) < 110 && P.y < 660, want = near ? 0.3 : 1; const o = snowM.opacity + (want - snowM.opacity) * Math.min(1, (dt || 0.016) * 6); for (const m of [snowM, pineM, pineD]) { m.opacity = o; m.depthWrite = o > 0.95; } });
  frost3FixConds();
}

// ============================================================
// YETI'S PASS
// ============================================================
function frost3MtnPillar(K, x, w, top, z, seed) {
  frost3MtnCliff(K, [[x, 470], [x + 6, top + 30], [x + w * 0.3, top + 4], [x + w / 2, top - 10], [x + w * 0.75, top + 6], [x + w - 4, top + 24], [x + w, 470]], z, 130, { n: 20, size: 34, seed, snow: 0.55 });
  K.sphere({ x: x + w / 2, y: top + 6, z, r: w * 0.55, sx: 1, sy: 0.22, sz: 1.3, col: FC.snow, ico: 2, cast: false });
  frost3Icicles(K, x + 6, x + w - 6, top + 22, z + 66, { len: 24, seed });
}
function frost3PassSet(K) {
  const sc = this;
  frost3MtnDropWalls(K, sc);
  frost3Backdrop(K, sc, { summitX: 1200, sunX: 760, sunY: 70 });
  frost3Weather(K, sc, { n: 300 });
  // a low ridge of snowy boulders far behind
  const rocks = [], caps = [];
  for (let i = 0; i < 16; i++) { const x = i * 150 + M3.hsh(i) * 60 - 100, r = 50 + M3.hsh(i + 3) * 40, z = -560 - M3.hsh(i * 5) * 120; rocks.push(frost3MtnRockGeo(x, 460, z, r, 1.5, 0.9, 1, i)); caps.push(frost3MtnRockGeo(x, 460 - r * 0.75, z, r * 0.8, 1.4, 0.3, 0.9, i, 1)); }
  frost3Merged(K, rocks, M3.std('#7d88a8', { rough: 0.95, flat: true }), { cast: true }); frost3Merged(K, caps, M3.std(FC.snow, { rough: 0.9 }));
  for (const [x, z, h] of [[60, -300, 220], [700, -330, 180], [1960, -300, 240], [160, -480, 150], [760, -520, 130], [1660, -420, 160], [-60, -400, 200], [2080, -460, 200], [560, -640, 200], [1820, -620, 220]]) frost3Pine(K, x, 462, z, h);
  frost3Drift(K, -200, 2200, 460, -640, { r: 60, gap: 110, sy: 0.5 });
  frost3Drift(K, -200, 2200, 460, 250, { r: 28, gap: 120, sy: 0.42, sink: 0.62, dz: 50 });
  frost3SnowDetails(K, 0, 2000, 460, { seed: 9, z1: -240, z2: 210, prints: [[80, 1080, 120]], skip: (x) => x > 1360 && x < 1620 });
  // lookout hut: log walls, a snowy roof you can stand on (front slope crosses z=0 at y=330)
  K.box({ x: 370, y: 462, w: 196, h: 14, d: 180, z: -96, col: FC.stone, tex: 'stone', tile: 50 });
  K.box({ x: 370, y: 448, w: 180, h: 112, d: 164, z: -98, col: FC.logDk, tex: 'bark', tile: 60 });
  const ends = []; frost3Logs(K, 280, 460, 338, 450, -14, { r: 9, ends }); frost3Merged(K, ends, M3.std(FC.logEnd, { rough: 0.8 }), { cast: true });
  K.box({ x: 362, y: 460, w: 58, h: 86, d: 8, z: -8, col: '#5a321c', r: 3 }); K.box({ x: 362, y: 460, w: 46, h: 78, d: 10, z: -7, col: '#7a4527', tex: 'planks', tile: 40, r: 3 });
  K.sphere({ x: 378, y: 420, z: -1, r: 3.5, col: FC.brass, metal: 0.8 });
  frost3Window(K, 424, 412, -6, 40, 36, { frame: '#5a321c', curtain: '#c0403a' });
  frost3Plaque(K, 424, 356, -6, 64, 15, 'LOOKOUT', { col: '#5a321c', ink: '#fff3d6', tex: null, d: 3 });
  for (const k of [-1, 1]) {
    const slab = K.box({ x: 0, y: 0, w: 216, h: 12, d: 150, col: '#5a3a3a', tex: 'shingle', tile: 40 });
    slab.position.set(370, -340, -95 + k * 70); slab.rotation.x = k * Math.atan2(44, 140);
    const snow = K.box({ x: 0, y: 0, w: 224, h: 12, d: 152, col: FC.snow, r: 5, rough: 0.85 });
    snow.position.set(370, -328.3, -95 + k * 71); snow.rotation.x = k * Math.atan2(44, 140);
  }
  K.cyl({ x: 370, y: 0, r: 10, h: 226, z: -95, col: FC.snow, rz: Math.PI / 2 }).position.set(370, -296, -95);
  frost3Icicles(K, 262, 478, 345, 44, { len: 13, seed: 4 });
  // firewood stack
  for (let r = 0; r < 3; r++) for (let i = 0; i < 3; i++) K.cyl({ x: 474 + i * 12 + (r % 2) * 5, y: 0, r: 6, h: 50, z: -40, col: FC.log, rx: Math.PI / 2, tex: 'bark' }).position.set(474 + i * 12 + (r % 2) * 5, -(452 - r * 11), -40);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 3; i++) K.cyl({ x: 0, y: 0, r: 5.6, h: 1, z: 0, col: FC.logEnd, rx: Math.PI / 2 }).position.set(474 + i * 12 + (r % 2) * 5, -(452 - r * 11), -14.5);
  K.sphere({ x: 488, y: 424, z: -40, r: 26, sx: 1, sy: 0.3, col: FC.snow, cast: false });
  K.light({ x: 400, y: 380, z: 90, col: '#ffbe6a', int: 1.2, dist: 360, flicker: true });
  // telescope on a tripod
  for (const [dx, dz] of [[-20, 10], [20, 10], [0, -20]]) { const lg = K.cyl({ x: 0, y: 0, r: 2.6, h: 64, col: '#7a4527' }); lg.position.set(560 + dx / 2, -430, -10 + dz / 2); lg.rotation.set(-dz * 0.012, 0, dx * 0.012); }
  K.box({ x: 560, y: 402, w: 16, h: 16, d: 16, z: -10, col: '#5c6984', metal: 0.4 });
  const tube = K.group({ x: 560, y: 386, z: -10 });
  K.into(tube, () => {
    K.cyl({ x: 0, y: 0, r: 9, rt: 8, h: 64, col: '#c9a24a', metal: 0.7, rough: 0.3 }).position.set(0, 20, 0);
    K.cyl({ x: 0, y: 0, r: 11, h: 10, col: '#8a6a3a', metal: 0.5 }).position.set(0, 52, 0);
    K.cyl({ x: 0, y: 0, r: 6, h: 6, col: '#8a6a3a', metal: 0.5 }).position.set(0, -14, 0);
  });
  tube.rotation.z = -1.15;
  // cairn
  for (const [x, y, r] of [[640, 452, 14], [652, 432, 11], [644, 414, 9], [648, 400, 6]]) K.sphere({ x, y, z: -30, r, sx: 1.3, ico: 0, flat: true, col: '#8d8aa8' });
  K.sphere({ x: 648, y: 394, z: -30, r: 7, sy: 0.4, col: FC.snow });
  // the narrow gap and its two great pillars
  frost3MtnCliff(K, [[980, 470], [980, 230], [1010, 200], [1040, 214], [1080, 176], [1120, 196], [1160, 170], [1210, 190], [1210, 470]], -300, 120, { n: 20, size: 34, col: '#4a5472', col2: '#5a6484', seed: 61 });
  K.sphere({ x: 1095, y: 196, z: -300, r: 120, sx: 1, sy: 0.12, sz: 0.6, col: FC.snowSh, cast: false });
  frost3MtnPillar(K, 850, 140, 150, -150, 3); frost3MtnPillar(K, 1200, 130, 160, -150, 7);
  // cave mouth: a rocky arch with glowing blue ice inside
  const T3 = K.T, s = new T3.Shape();
  s.moveTo(1366, -470); s.quadraticCurveTo(1362, -262, 1490, -252); s.quadraticCurveTo(1618, -262, 1614, -470); s.lineTo(1366, -470);
  const hole = new T3.Path(); hole.moveTo(1412, -470); hole.lineTo(1568, -470); hole.quadraticCurveTo(1570, -318, 1490, -310); hole.quadraticCurveTo(1410, -318, 1412, -470); s.holes.push(hole);
  const ag = new T3.ExtrudeGeometry(s, { depth: 120, bevelEnabled: true, bevelSize: 6, bevelThickness: 6, bevelSegments: 2, curveSegments: 16 }); ag.translate(0, 0, -130);
  const uv = ag.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 160, uv.getY(i) / 160);
  const arch = new T3.Mesh(ag, M3.std('#6d7a96', { tex: 'stone', rough: 0.95 })); arch.castShadow = arch.receiveShadow = true; K.add(arch);
  const ab = []; for (let i = 0; i < 14; i++) { const an = Math.PI * (i / 13), r = 105; ab.push(frost3MtnRockGeo(1490 - Math.cos(an) * r * 1.0, 470 - Math.sin(an) * r * 1.85, -8, 18 + M3.hsh(i) * 8, 1.2, 1, 0.8, i)); }
  frost3Merged(K, ab, M3.std(FM.rockLt, { flat: true, rough: 0.9 }), { cast: true });
  K.sphere({ x: 1490, y: 262, z: -60, r: 130, sx: 1, sy: 0.16, sz: 0.6, col: FC.snow, ico: 2, cast: false });
  K.box({ x: 1490, y: 470, w: 170, h: 170, d: 4, z: -140, col: '#2a5a9a', glow: 1.2, emissive: '#3a90e0', cast: false });
  for (let i = 0; i < 7; i++) K.cone({ x: 1420 + i * 24, y: 462, z: -100 + (i % 2) * 20, r: 9, h: 24 + M3.hsh(i * 3) * 32, mat: frost3IceGlowMat(), cast: false });
  frost3Icicles(K, 1416, 1564, 316, -20, { len: 30, seed: 9, glow: true, step: 11 });
  K.glow({ x: 1490, y: 410, z: -60, r: 160, col: '#7fdcff', opacity: 0.45, pulse: 1.5 });
  K.motes({ kind: 'float', x1: 1420, x2: 1560, y1: 330, y2: 450, z1: -120, z2: -40, n: 18, size: 7, col: '#bff4ff' });
  K.light({ x: 1490, y: 400, z: 30, col: '#7fd0ff', int: 1.3, dist: 320 });
  // rocky ledges backdrop behind the two rock platforms
  frost3MtnCliff(K, [[1560, 470], [1580, 340], [1740, 330], [1760, 230], [1900, 220], [1920, 470]], -150, 150, { n: 22, size: 34, seed: 17 });
  // signs
  for (const [x, txt, w] of [[1304, 'Ice Cave', 90], [1960, 'Cable Car →', 110]]) { K.cyl({ x, y: 460, r: 4, h: 84, z: -30, col: FC.logDk }); frost3Plaque(K, x, 395, -26, w, 30, txt, { col: '#cfe0ff', tex: null, ink: FC.ink }); frost3Cap(K, x, 380, -26, w, 6, { h: 6 }); }
  // Rumbleton's sled (once he is warm)
  const sled = K.group({ x: 180, y: 460, z: -20, dynamic: true, when: () => F('frost_yeti_warm') });
  K.into(sled, () => {
    K.box({ x: 0, y: -10, w: 100, h: 12, d: 44, col: '#e8524a', r: 4 });
    for (let i = 0; i < 3; i++) K.box({ x: -30 + i * 30, y: -21, w: 14, h: 2, d: 44, col: '#fff3d6', cast: false });
    for (const k of [-1, 1]) { K.box({ x: 0, y: 0, w: 108, h: 4, d: 4, z: k * 18, col: FC.steel, metal: 0.7 }); K.torus({ x: 54, y: -10, z: k * 18, r: 10, t: 2, arc: Math.PI, col: FC.steel, metal: 0.7, rz: -Math.PI / 2 }); }
  });
  frost3FixConds();
}

// ============================================================
// THE ICE CAVE
// ============================================================
function frost3CaveSet(K) {
  const sc = this, W2 = sc.w;
  frost3MtnDropWalls(K, sc);
  // back wall: dark rock with translucent ice layers
  K.box({ x: W2 / 2, y: 470, w: W2 + 400, h: 520, d: 40, z: -500, col: FM.cave, tex: 'stone', tile: 200, rough: 0.9 });
  const bw = [];
  for (let i = 0; i < 90; i++) { const x = -100 + M3.hsh(i * 2.3) * (W2 + 200), y = 60 + M3.hsh(i * 5.1) * 400, r = 40 + M3.hsh(i * 1.9) * 70; bw.push(frost3MtnRockGeo(x, y, -470 + M3.hsh(i) * 30, r, 1.6, 0.9, 0.5, i, 0)); }
  frost3Merged(K, bw, M3.std('#2c3f6c', { flat: true, rough: 0.8 }), { cast: false });
  const panels = [];
  for (let i = 0; i < 18; i++) { const x = M3.hsh(i * 2.7) * W2, y = 140 + M3.hsh(i * 6.1) * 240, g = new THREE.IcosahedronGeometry(1, 1); g.scale(140 + M3.hsh(i) * 160, 50 + M3.hsh(i + 4) * 60, 30); g.translate(x, -y, -430); panels.push(g); }
  frost3Merged(K, panels, frost3MtnCaveIce());
  // ceiling: rock slab and a forest of icicles
  K.box({ x: W2 / 2, y: 60, w: W2 + 600, h: 200, d: 760, z: -150, col: FM.caveDk, tex: 'stone', tile: 160 });
  const ceil = [];
  for (let i = 0; i < 70; i++) { const x = -200 + i * 44, r = 30 + M3.hsh(i) * 30; ceil.push(frost3MtnRockGeo(x, 56 + M3.hsh(i * 3) * 16, -200 + M3.hsh(i * 7) * 300, r, 1.4, 0.6, 1, i)); }
  frost3Merged(K, ceil, M3.std('#2c3f6c', { flat: true, rough: 0.8 }), { cast: false });
  for (const [z, len, seed] of [[-380, 70, 1], [-250, 60, 2], [-120, 54, 3], [-30, 40, 4]]) frost3Icicles(K, -100, W2 + 100, 64 + seed * 4, z, { len, step: 20, r: 5, seed, dz: 40 });
  // crystal clusters, glowing
  for (const [x, y] of [[150, 130], [640, 110], [1150, 140], [1900, 130], [2450, 90]]) {
    const cg = []; for (let k = -2; k <= 2; k++) { const h = 50 - Math.abs(k) * 12, g = new THREE.OctahedronGeometry(1, 0); g.scale(9, h / 2, 9); g.rotateZ(k * 0.35); g.translate(x + k * 13, -(y + Math.abs(k) * 4 - h / 2 + 30), -330); cg.push(g); }
    frost3Merged(K, cg, frost3IceGlowMat());
    K.glow({ x, y: y - 6, z: -300, r: 110, col: '#82ebff', opacity: 0.35, pulse: 2 });
  }
  // light shafts from cracks in the ceiling
  for (let i = 0; i < 6; i++) {
    const x = 260 + i * 420 + M3.hsh(i) * 100, sh = new THREE.Mesh(M3.geo('fmShaft', () => { const g = new THREE.CylinderGeometry(20, 110, 420, 16, 1, true); g.translate(0, -210, 0); return g; }), new THREE.MeshBasicMaterial({ color: new THREE.Color('#9fe0ff'), transparent: true, opacity: 0.04, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    sh.position.set(x, -60, -260); sh.rotation.z = 0.12; sh.userData.dynamic = true; K.add(sh);
    K.anim((t) => { sh.material.opacity = 0.035 + Math.sin(t * 0.7 + i * 2) * 0.02; });
  }
  // stalagmites along the back of the floor
  const stg = []; for (let i = 0; i < 26; i++) { const x = 60 + M3.hsh(i * 8.3) * 2500, h = 40 + M3.hsh(i * 3.9) * 90; if (x > 860 && x < 1000) continue; const g = new THREE.ConeGeometry(14 + M3.hsh(i) * 10, h, 6); g.translate(x, -(460 - h / 2), -300 - M3.hsh(i * 5) * 120); stg.push(g); }
  frost3Merged(K, stg, frost3IceMat());
  // the cave mouth glowing with daylight at the far left
  K.box({ x: 60, y: 470, w: 180, h: 260, d: 4, z: -380, col: '#cfe8ff', glow: 0.7, emissive: '#9fd0ff', cast: false });
  frost3MtnCliff(K, [[-200, 470], [-200, 120], [20, 120], [40, 220], [-20, 300], [-30, 470]], -300, 140, { n: 14, size: 30, col: '#2c3f6c', col2: '#3a4f80', seed: 22 });
  frost3MtnCliff(K, [[150, 470], [140, 300], [170, 210], [210, 200], [230, 470]], -330, 100, { n: 8, size: 24, col: '#2c3f6c', col2: '#3a4f80', seed: 23 });
  frost3Drift(K, -60, 300, 460, -200, { r: 40, gap: 70, sy: 0.4 });
  frost3SnowDetails(K, 0, 300, 460, { seed: 2, z1: -200, z2: 120 });
  // the room-1 ice wall (gameplay wall 880..940) and the far ice cliff (2300..2640)
  frost3Merged(K, [frost3MtnBox(910, 460, -20, 60, 230, 170)], frost3IceMat());
  K.box({ x: 910, y: 456, w: 40, h: 220, d: 140, z: -20, col: '#7fd0ff', glow: 0.35, emissive: '#3aa0f0', rough: 0.2, cast: false });
  frost3Cap(K, 910, 230, -20, 60, 170, { h: 10 }); frost3Icicles(K, 880, 940, 236, 60, { len: 16, seed: 2 });
  frost3Merged(K, [frost3MtnBox(2470, 460, -40, 340, 280, 240)], frost3IceMat());
  K.box({ x: 2470, y: 456, w: 320, h: 266, d: 210, z: -50, col: '#5aaee8', glow: 0.3, emissive: '#2a80d0', rough: 0.2, cast: false });
  frost3Cap(K, 2470, 180, -40, 340, 240, { h: 12 }); frost3Icicles(K, 2304, 2420, 186, 76, { len: 18, seed: 7, glow: true });
  // frozen fish in blocks of the wall (just for fun)
  for (const [x, y, col] of [[560, 200, '#ffb36a'], [1700, 170, '#ff8fb8'], [2100, 230, '#ffd25a'], [1290, 220, '#9fe3ff']]) {
    frost3Merged(K, [frost3MtnBox(x, y + 24, -400, 80, 48, 30)], frost3IceMat());
    K.sphere({ x, y, z: -400, r: 14, sx: 1.6, sy: 0.7, sz: 0.4, col, glow: 0.3 });
    K.extrude({ pts: [[x + 20, y], [x + 32, y - 10], [x + 32, y + 10]], d: 4, z: -400, col });
  }
  // signs
  for (const [x, y, w, a, b, posts] of [[620, 315, 200, 'ICE BLOCKS SLIDE', 'until they hit something!', [540, 700]], [1435, 335, 210, 'Stuck? Ring the bell', 'and the blocks refreeze.', [1350, 1520]]]) {
    for (const px of posts) K.cyl({ x: px, y: 460, r: 3, h: 460 - y - 30, z: -90, col: '#7a4527' });
    frost3Plaque(K, x, y, -86, w, 66, a, { col: '#fff8ea', tex: null, ink: FC.ink, sub: b });
    frost3Cap(K, x, y - 33, -86, w, 8, { h: 6 });
  }
  // shimmer and drips
  K.motes({ kind: 'float', x1: 0, x2: W2, y1: 100, y2: 420, z1: -380, z2: 60, n: 90, size: 5, col: '#9fe4ff', opacity: 0.6 });
  K.motes({ kind: 'fall', x1: 0, x2: W2, y1: -300, y2: 90, z1: -300, z2: 0, n: 24, size: 5, col: '#dff6ff', opacity: 0.8 });
  frost3Glitter(K, 300, W2, 460, -600, 200, 500);
  frost3FixConds();
}

// ---------- wiring ----------
(function frost3MtnWire() {
  const none = () => {};
  // trail
  const tr = SCENES.frost_trail;
  Object.assign(tr, { floorZ: [-700, 330], set3d: frost3TrailSet });
  frost3NoFx(tr);
  for (const p of tr.plats) p.model3d = p.draw === frostRockLedge ? frost3MtnRockLedge : p.draw === frostIceLedge ? frost3MtnIceLedge : p.crumble ? frost3MtnCrumble : p.model3d;
  frost3Actor('frost_trail', 'Thimble').model3d = frost3MtnHare;
  { const hz = tr.hazards; tr.hazards = () => { const l = hz(); l[0].model3d = frost3Hz(frost3MtnMite); for (const i of [1, 2, 3]) l[i].model3d = frost3Hz(frost3MtnIcicle); l[4].model3d = frost3Hz(frost3MtnSnowDrop(2.2, 0, 262)); return l; }; }
  // pass
  const ps = SCENES.frost_pass;
  Object.assign(ps, { floorZ: [-700, 330], set3d: frost3PassSet });
  frost3NoFx(ps);
  ps.plats[0].model3d = none;
  for (const p of ps.plats) if (p.draw === frostRockLedge) p.model3d = frost3MtnRockLedge;
  frost3Actor('frost_pass', 'Rumbleton').model3d = frost3MtnYeti;
  // cave
  const cv = SCENES.frost_cave;
  Object.assign(cv, { floorZ: [-520, 260], set3d: frost3CaveSet, env3d: {
    sky: ['#060c20', '#0e1a3c', '#16305e'], ground: '#1a2c58', fog: ['#0e1c40', 900, 4200], sun: ['#8fd0ff', 0.55, [-0.3, 0.8, 0.5]], hemi: ['#4a6ab0', '#0c1634', 0.75],
    env: 0.35, exposure: 0.95, bloom: [0.55, 0.55, 0.8], grade: { sat: 1.15, con: 1.08, vig: 0.45, warm: [0.98, 1.0, 1.02], cool: [0.88, 0.96, 1.14] } } });
  for (const p of cv.plats) if (p.draw === frostIceLedge) p.model3d = frost3MtnIceLedge;
  cv.plats[1].model3d = (K, p) => K.box({ x: p.w / 2, y: 12, w: p.w, h: 12, d: 100, col: FC.snow, r: 5 });
  cv.plats[4].model3d = none;
  for (const cr of cv.crates) cr.model3d = frost3MtnIceBlock;
  for (const n of ['West Thaw Bell', 'East Thaw Bell']) frost3Actor('frost_cave', n).model3d = frost3MtnBell;
  { const hz = cv.hazards; cv.hazards = () => { const l = hz(); for (const h of l) h.model3d = frost3Hz(frost3MtnIcicle); return l; }; }
})();

// ============================================================
// CABLE CAR STATION, GONDOLA RIDE and BOILER HALL in 3D
// ============================================================
// a spinning bull wheel facing the camera. x,y = centre
function frost3CabWheel(K, x, y, z, r, on) {
  const g = K.group({ x, y, z, dynamic: true });
  K.into(g, () => {
    K.torus({ x: 0, y: 0, r: r - 4, t: 6, col: '#5c6984', metal: 0.6, rough: 0.35, seg: 36 });
    K.torus({ x: 0, y: 0, r: r - 4, t: 3, z: 4, col: '#2a3048', metal: 0.4, rough: 0.6, seg: 36 });
    for (let i = 0; i < 6; i++) { const s = K.box({ x: 0, y: 0, w: r * 2 - 14, h: 5, d: 5, col: '#b7c3d8', metal: 0.7, rough: 0.3 }); s.position.set(0, 0, 0); s.rotation.z = i * Math.PI / 6; }
    const hub = K.cyl({ x: 0, y: 0, r: 11, h: 16, col: FC.brass, metal: 0.8, rough: 0.3 }); hub.rotation.x = Math.PI / 2; hub.position.set(0, 0, 2);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; K.sphere({ x: Math.cos(a) * (r - 4), y: Math.sin(a) * (r - 4), z: 6, r: 2, col: FC.ink, cast: false }); }
  });
  K.anim((t, dt) => { if (on()) g.rotation.z -= 1.5 * (dt || 0.016); });
  return g;
}
// Gondola No. 7, origin at the cabin floor (feet), open front so riders stay visible.
function frost3CabGondola(K, o = {}) {
  const g = K.group({ x: o.x || 0, y: o.y || 0, z: o.z || 0, dynamic: true });
  const red = { col: '#e0503f', rough: 0.42, metal: 0.12 }, redLt = { col: '#f06a58', rough: 0.4, metal: 0.12 }, steel = { col: '#7c8aa8', metal: 0.65, rough: 0.35 };
  K.into(g, () => {
    K.box({ x: 0, y: 34, w: 146, h: 30, d: 110, ...red, r: 10 });
    K.box({ x: 0, y: 4, w: 138, h: 5, d: 102, col: '#5a6683', metal: 0.5, rough: 0.5 });
    K.box({ x: 0, y: 18, w: 147, h: 4, d: 111, col: FC.cream, cast: false });
    K.picture({ x: 0, y: 26, z: 55.6, w: 62, h: 14, alpha: true, key: 'frostNo7', draw(c, w, h) { c.fillStyle = '#fff3d6'; c.font = '800 12px Sniglet, Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('NO. 7', w / 2, h / 2 + 1); } });
    // back wall with a big warm-tinted window
    K.box({ x: 0, y: 0, w: 146, h: 62, d: 8, z: -50, ...red });
    K.box({ x: 0, y: -62, w: 128, h: 72, d: 5, z: -51, col: '#2a3550', rough: 0.15, metal: 0.3, glow: 0.25, emissive: '#ffb860' });
    for (const k of [-1, 1]) K.box({ x: k * 68, y: -62, w: 10, h: 74, d: 8, z: -50, ...red });
    K.box({ x: 0, y: -132, w: 146, h: 20, d: 8, z: -50, ...red });
    // side half-walls, corner pillars, roof
    for (const k of [-1, 1]) { K.box({ x: k * 69, y: 0, w: 8, h: 62, d: 100, ...red }); for (const zz of [-50, 50]) K.box({ x: k * 69, y: 0, w: 8, h: 152, d: 8, z: zz, ...red, r: 2 }); }
    K.box({ x: 0, y: -150, w: 158, h: 16, d: 118, ...redLt, r: 7 });
    frost3Cap(K, 0, -166, 0, 140, 100, { h: 8, over: 4 });
    K.box({ x: 0, y: -147, w: 84, h: 4, d: 22, col: '#fff0c8', glow: 2.2, cast: false });
    // hanger, yoke and grip on the cable
    K.cyl({ x: 0, y: -168, r: 3.5, h: 34, ...steel });
    K.rope({ pts: [[-56, -150, 0], [0, -176, 0], [56, -150, 0]], r: 3, col: '#7c8aa8' });
    K.box({ x: 0, y: -196, w: 42, h: 22, d: 30, col: '#5c6984', metal: 0.5, rough: 0.4, r: 6 });
    for (const k of [-1, 1]) { const w = K.cyl({ x: 0, y: 0, r: 6.5, h: 36, col: '#b7c3d8', metal: 0.7, rough: 0.3 }); w.rotation.x = Math.PI / 2; w.position.set(k * 10, 210, 0); }
  });
  // the ice shell Flurry blasts onto the grip
  const ice = K.group({ parent: g, dynamic: true, when: o.frozen || (() => false) });
  K.into(ice, () => {
    for (const [x, y, r, sx, sy] of [[-10, -214, 24, 1.3, 1.1], [14, -220, 20, 1.1, 1.3], [2, -232, 16, 1.2, 0.9], [-24, -200, 12, 1, 1]]) { const m = K.sphere({ x, y, r, sx, sy, ico: 0, flat: true, mat: frost3IceMat() }); m.castShadow = false; m.rotation.set(x * 0.1, y * 0.07, 0.4); }
    frost3Icicles(K, -30, 30, -192, 0, { len: 20, step: 8, seed: 5 });
  });
  return { g, ice };
}

// ---------- CABLE CAR STATION ----------
function frost3CabBaseSet(K) {
  const sc = this, on = () => F('frost_cable_on');
  frost3Backdrop(K, sc, { summitX: 1900, sunX: 900, sunY: 70 });
  frost3Weather(K, sc, { n: 300 });
  for (const [x, z, h] of [[80, -320, 190], [330, -280, 150], [1460, -300, 210], [190, -520, 140], [1400, -520, 170], [30, -460, 160], [560, -600, 230], [1300, -640, 220], [-60, -250, 200]]) frost3Pine(K, x, 462, z, h);
  for (let i = 0; i < 20; i++) { const x = -200 + i * 95 + M3.hsh(i * 2.3) * 60; frost3Pine(K, x, 462, -760 - M3.hsh(i * 1.9) * 200, 150 + M3.hsh(i * 5.7) * 140); }
  frost3Drift(K, -200, 1700, 460, -650, { r: 60, gap: 110, sy: 0.5 });
  frost3Drift(K, -200, 1700, 460, 250, { r: 30, gap: 120, sy: 0.42, dz: 50, sink: 0.62 });
  frost3SnowDetails(K, 0, 1500, 460, { seed: 13, z1: -200, z2: 220, prints: [[60, 760, 100]], skip: (x) => x > 500 && x < 600 });
  // the terminal shed: log walls, open boarding hall, snow-loaded roof (standable at y 240)
  const FR = -20, BZ = -290;
  K.box({ x: 860, y: 460, w: 480, h: 218, d: 12, z: BZ, col: '#3a2a2a', tex: 'planks', tile: 46 });
  for (const sx of [626, 1094]) K.box({ x: sx, y: 460, w: 12, h: 218, d: BZ * -1 + FR, z: (BZ + FR) / 2, col: FC.logDk, tex: 'bark', tile: 90 });
  frost3Logs(K, 620, 806, 244, 460, FR, { r: 10 });
  frost3Logs(K, 806, 1100, 244, 284, FR, { r: 10 });
  for (const fx of [812, 1088]) K.box({ x: fx, y: 460, w: 14, h: 184, d: 26, z: FR + 2, col: '#6a3a22', tex: 'planks', tile: 50 });
  K.box({ x: 950, y: 290, w: 290, h: 14, d: 28, z: FR + 2, col: '#6a3a22', tex: 'planks', tile: 50 });
  K.box({ x: 950, y: 460, w: 270, h: 10, d: 250, z: -150, col: '#7a5a3a', tex: 'planks', tile: 60 });
  for (let x = 830; x < 1080; x += 28) K.box({ x, y: 450, w: 14, h: 1, d: 6, z: -28, col: '#e8c860', cast: false });
  K.light({ x: 950, y: 330, z: -130, col: '#ffbe70', int: 1.6, dist: 380, flicker: true });
  for (const lx of [880, 1020]) { K.cyl({ x: lx, y: 300, r: 1.2, h: 50, z: -150, col: FC.ink, cast: false }); K.sphere({ x: lx, y: 306, z: -150, r: 8, col: '#fff0c0', glow: 3, cast: false }); }
  // roof: dark fascia, then a snow slab whose top sits exactly at the platform (y 240)
  K.box({ x: 860, y: 262, w: 512, h: 14, d: 340, z: -130, col: '#5a3a3a', tex: 'shingle', tile: 60 });
  K.box({ x: 860, y: 249, w: 508, h: 9, d: 334, z: -130, col: FC.snow, r: 4, rough: 0.85 });
  frost3Icicles(K, 606, 1114, 263, 38, { len: 24, step: 11, seed: 8 });
  frost3Plaque(K, 752, 306, FR + 12, 104, 26, 'CABLE CAR', { col: '#ffd25a', ink: '#3a2414', tex: null });
  frost3Lantern(K, 640, 300, FR + 16, { light: true, int: 1.3, dist: 300 });
  // the start-up card pinned to the logs
  const card = K.picture({ x: 672, y: 350, z: FR + 11, w: 84, h: 72, res: 3, key: 'frostStartCard', draw(c, w, h) {
    c.fillStyle = '#fff8ea'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8524a'; c.fillRect(0, 0, w, 13);
    c.fillStyle = '#fff3d6'; c.font = '800 9px Sniglet, Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('START-UP', w / 2, 7);
    c.fillStyle = '#2a2440'; c.font = '700 7.6px Nunito, sans-serif';
    ['Warm the belly,', 'free the feet,', 'grab the rope,', 'then off we go!'].forEach((s, i) => c.fillText(s, w / 2, 23 + i * 12));
    c.strokeStyle = 'rgba(42,36,64,.5)'; c.lineWidth = 1.5; c.strokeRect(1, 1, w - 2, h - 2);
  } });
  card.rotation.z = 0.04;
  K.sphere({ x: 672, y: 316, z: FR + 13, r: 3, col: '#4a7bd8', cast: false });
  // control panel housing: screen, four levers, key light
  K.box({ x: 845, y: 460, w: 92, h: 110, d: 26, z: -16, col: '#5c6984', metal: 0.5, rough: 0.4, r: 6 });
  for (let x = 806; x <= 884; x += 13) K.sphere({ x, y: 358, z: -2, r: 1.8, col: FC.ink, cast: false });
  const scr = (col, glow, when) => K.box({ x: 845, y: 402, w: 70, h: 40, d: 4, z: -2, col, glow, emissive: col, cast: false, when, dynamic: true });
  scr('#2a3550', 0, () => !on() && !F('frost_panel_open')); scr('#ffd25a', 0.9, () => !on() && F('frost_panel_open')); scr('#7dffb0', 1.1, on);
  const levers = [];
  ['#e8524a', '#ffd25a', '#4fb06a', '#4a7bd8'][0] && ['#e8524a', '#ffd25a', '#4fb06a', '#4a7bd8'].forEach((col, i) => {
    K.box({ x: 817 + i * 17, y: 446, w: 10, h: 32, d: 4, z: -2, col: '#2a3048', cast: false });
    const lv = K.group({ x: 817 + i * 17, y: 430, z: 2, dynamic: true });
    K.into(lv, () => { K.cyl({ x: 0, y: 0, r: 2, h: 16, col: '#b7c3d8', metal: 0.7 }); K.sphere({ x: 0, y: -18, r: 6, col }); });
    levers.push(lv);
  });
  K.anim((t, dt) => levers.forEach((lv, i) => { const want = on() ? 0 : Math.PI; lv.rotation.z += (want - lv.rotation.z) * Math.min(1, (dt || 0.016) * (4 + i)); }));
  K.sphere({ x: 845, y: 452, z: -2, r: 5, col: '#ffd25a', glow: 2, when: () => F('frost_panel_open'), dynamic: true, cast: false });
  K.picture({ x: 845, y: 366, z: -2.5, w: 70, h: 10, alpha: true, key: 'frostGondPanel', draw(c, w, h) { c.fillStyle = '#fff3d6'; c.font = '800 8px Sniglet, Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('GONDOLA', w / 2, h / 2); } });
  // gauge on a pipe stand up on the roof
  K.cyl({ x: 1000, y: 240, r: 4, h: 26, z: -200, col: FC.copper, metal: 0.7, rough: 0.35 });
  K.cyl({ x: 1000, y: 200, r: 21, h: 8, z: -200, col: FC.brass, metal: 0.8, rough: 0.3 }).rotation.x = Math.PI / 2;
  K.cyl({ x: 1000, y: 200, r: 17, h: 2, z: -195, col: '#fff6e0', cast: false }).rotation.x = Math.PI / 2;
  const needle = K.group({ x: 1000, y: 200, z: -193, dynamic: true });
  K.into(needle, () => K.box({ x: 0, y: 0, w: 2.5, h: 15, d: 1.5, col: FC.red, cast: false }));
  K.anim((t) => { needle.rotation.z = on() ? -0.9 + Math.sin(t * 3) * 0.08 : 1.2; });
  // the bull-wheel tower on lattice legs, with its beacon and the cable climbing into the storm
  K.box({ x: 1160, y: 460, w: 120, h: 330, d: 120, z: -100, col: '#7c8aa8', tex: 'metal', tile: 66, metal: 0.45, rough: 0.45 });
  K.box({ x: 1160, y: 420, w: 72, h: 116, d: 10, z: -38, col: '#3a4560', metal: 0.3 });
  for (let y = 314; y < 410; y += 40) for (const k of [-1, 1]) { const b = K.box({ x: 0, y: 0, w: 4, h: 86, d: 4, col: '#9aa8c4', metal: 0.6 }); b.position.set(1160, -(y + 18), -32); b.rotation.z = k * 1.08; }
  K.picture({ x: 1160, y: 450, z: -39.4, w: 120, h: 20, key: 'frostStripes120', draw(c, w, h) { c.fillStyle = '#ffd25a'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a2440'; for (let x = -h; x < w; x += 20) { c.beginPath(); c.moveTo(x, h); c.lineTo(x + 10, h); c.lineTo(x + 10 + h, 0); c.lineTo(x + h, 0); c.fill(); } } });
  frost3Cap(K, 1160, 130, -100, 120, 120, { h: 10 });
  frost3Icicles(K, 1102, 1218, 136, -36, { len: 18, seed: 9 });
  frost3CabWheel(K, 1160, 210, -30, 46, on);
  const bm = new THREE.MeshStandardMaterial({ color: '#ff5a4a', emissive: new THREE.Color('#ff3a2a'), emissiveIntensity: 2 });
  const beacon = K.sphere({ x: 1210, y: 120, z: -60, r: 6, mat: bm, cast: false });
  const bg = K.glow({ x: 1210, y: 120, z: -50, r: 40, col: '#ff6a5a', opacity: 0.6 });
  K.anim((t) => { const b = Math.sin(t * 4) > 0; bm.emissiveIntensity = b ? 2.6 : 0.2; bg.material.opacity = b ? 0.6 : 0; });
  for (const [y0, z] of [[166, -30], [254, -30]]) K.rope({ pts: [[1160, y0, z], [2000, y0 - 520, z], [2900, y0 - 1080, z]], r: 2.6, col: '#5c6984', seg: 4 });
  K.motes({ kind: 'rise', x1: 1206, x2: 1222, y1: 40, y2: 140, z1: -70, z2: -50, n: 12, size: 26, col: '#e8eef8', opacity: 0.45, add: false, when: on });
  // waiting area: timetable, bench, crates, sign, oil drums (the step up to the roof)
  for (const px of [408, 482]) K.cyl({ x: px, y: 460, r: 3.5, h: 64, z: -50, col: '#7a4527' });
  K.box({ x: 445, y: 400, w: 92, h: 72, d: 6, z: -48, col: '#2f3a36', r: 3 });
  K.picture({ x: 445, y: 364, z: -44.6, w: 84, h: 64, alpha: true, key: 'frostTimetable', draw(c, w, h) { c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff3d6'; c.font = '800 11px Sniglet, Nunito'; c.fillText('NEXT CAR', w / 2, 12); c.fillStyle = 'rgba(255,255,255,.75)'; c.font = '700 9px Nunito, sans-serif'; c.fillText('Whenever Ziggy', w / 2, 32); c.fillText('stops shaking', w / 2, 45); } });
  frost3Cap(K, 445, 328, -48, 92, 6, { h: 6 });
  K.box({ x: 257, y: 436, w: 72, h: 8, d: 26, z: -40, col: '#8a5a35', tex: 'planks' });
  for (const lx of [231, 283]) K.box({ x: lx, y: 460, w: 6, h: 24, d: 22, z: -40, col: '#6a3a22' });
  frost3Cap(K, 257, 428, -40, 72, 26, { h: 7, over: 2 });
  for (const [x, y, s] of [[1293, 460, 46], [1336, 460, 40], [1308, 414, 36]]) { K.box({ x, y, w: s, h: s, d: s, z: -70, col: '#c68b52', tex: 'planks', tile: 46, r: 3 }); }
  frost3Cap(K, 1308, 378, -70, 36, 36, { h: 6, over: 2 });
  K.cyl({ x: 300, y: 460, r: 4, h: 86, z: -24, col: FC.logDk });
  K.extrude({ pts: [[244, 376], [356, 376], [356, 410], [244, 410], [228, 393]], d: 6, z: -20, col: '#cfe0ff', tex: 'planks', tile: 50 });
  K.picture({ x: 300, y: 393, z: -16.4, w: 104, h: 28, alpha: true, key: 'frostPassSign3', draw(c, w, h) { c.fillStyle = '#2a2440'; c.textAlign = 'center'; c.textBaseline = 'middle'; let fz = 15; do { c.font = `800 ${fz}px Sniglet, Nunito`; fz -= 0.5; } while (fz > 7 && c.measureText('← Yeti’s Pass').width > w - 14); c.fillText('← Yeti’s Pass', w / 2 + 2, h / 2 + 1); } });
  frost3Cap(K, 300, 376, -20, 112, 6, { h: 6 });
  for (const [x, y] of [[540, 460], [574, 460], [556, 414]]) {
    K.cyl({ x, y, r: 17, h: 44, z: 0, col: '#4a7bd8', rough: 0.4, metal: 0.25 });
    for (const yy of [y - 12, y - 32]) K.cyl({ x, y: yy + 2, r: 17.8, h: 4, z: 0, col: '#2f5f9a', metal: 0.3 });
    K.picture({ x, y: y - 22, z: 17.6, w: 22, h: 10, alpha: true, key: 'frostOil', draw(c, w, h) { c.fillStyle = '#fff3d6'; c.font = '800 9px Sniglet, Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('OIL', w / 2, h / 2); } });
  }
  K.sphere({ x: 540, y: 416, z: -6, r: 14, sy: 0.3, col: FC.snow, cast: false });
  // Gondola No. 7 parked in the boarding hall
  frost3CabGondola(K, { x: 1010, y: 446, z: -130 });
  frost3FixConds();
}

// ---------- GONDOLA RIDE ----------
const frost3CabRideObj = {};
function frost3CabStation(K) {
  // the Nimbus weather station facade at the summit (2D: frostStationFront at 3360,420 scale 0.8)
  const X = 3456, GY = 420, TOP = 236, Z = -110, FR = -10;
  K.box({ x: X, y: GY, w: 214, h: 186, d: 200, z: Z, col: '#8a7a9a', tex: 'stone', tile: 46 });
  K.box({ x: X, y: TOP + 6, w: 222, h: 12, d: 208, z: Z, col: '#a8833a', metal: 0.6, rough: 0.35 });
  for (let x = X - 100; x <= X + 100; x += 13) K.sphere({ x, y: TOP, z: FR + 5, r: 1.8, col: FC.ink, cast: false });
  const dome = new THREE.Mesh(M3.geo('frostDome96', () => new THREE.SphereGeometry(96, 36, 14, 0, Math.PI * 2, 0, Math.PI / 2)), M3.std('#c9a24a', { metal: 0.75, rough: 0.3 }));
  dome.scale.y = 0.7; dome.position.set(X, -TOP, Z); dome.castShadow = dome.receiveShadow = true; K.add(dome);
  for (let i = 0; i < 8; i++) { const rib = K.torus({ x: X, y: TOP, z: Z, r: 96, t: 2.2, arc: Math.PI, col: '#8a6a2a', metal: 0.7, seg: 24 }); rib.rotation.set(0, i / 8 * Math.PI, 0); rib.scale.y = 0.7; }
  K.sphere({ x: X, y: TOP - 58, z: Z, r: 52, sx: 1, sy: 0.28, sz: 1, col: FC.snow, ico: 2, cast: false });
  frost3Icicles(K, X - 108, X + 108, TOP + 12, FR + 2, { len: 22, step: 10, seed: 21 });
  // door, porthole windows, plaque, lantern
  K.box({ x: X - 2, y: GY, w: 78, h: 104, d: 8, z: FR + 2, col: '#5c6984', metal: 0.5, rough: 0.4, r: 6 });
  K.box({ x: X - 2, y: GY, w: 60, h: 94, d: 10, z: FR + 3, col: '#4a7bd8', tex: 'planks', tile: 40, r: 4 });
  K.box({ x: X - 2, y: GY - 52, w: 18, h: 5, d: 12, z: FR + 4, col: FC.brass, metal: 0.8, rough: 0.3 });
  for (const wx of [3388, 3524]) {
    K.torus({ x: wx, y: 300, z: FR + 3, r: 17, t: 4.5, col: '#c9a24a', metal: 0.8, rough: 0.3 });
    const gl = K.cyl({ x: wx, y: 300, r: 15, h: 3, col: '#ffcd78', glow: 1.4, cast: false }); gl.rotation.x = Math.PI / 2; gl.position.set(wx, -300, FR + 1);
  }
  frost3Plaque(K, X, 263, FR + 6, 176, 20, 'NIMBUS WEATHER STATION', { col: '#fff3d6', ink: '#3a2414', tex: null, d: 4 });
  frost3Lantern(K, X - 2, 318, FR + 10, { light: true, int: 1.2, dist: 300 });
  // EXACTLY FOUR golden fish vanes on the roof (the Perfect Day breeze clue)
  frost3FishVane(K, 3366, TOP - 2, FR - 30, 0.7, { seed: 1 });
  frost3FishVane(K, 3423, 191, Z + 60, 0.7, { seed: 2 });
  frost3FishVane(K, 3489, 191, Z + 60, 0.7, { seed: 3 });
  frost3FishVane(K, 3546, TOP - 2, FR - 30, 0.7, { seed: 4 });
}
function frost3CabRideSet(K) {
  const sc = this, R = frostRide, O = frost3CabRideObj, going = () => R.state === 'go';
  // sky, aurora, distant ranges (the camera roams 1100px vertically)
  K.sun({ x: 760, y: 120, r: frost3Clear() ? 60 : 52, z: -9000, col: frost3Clear() ? '#fff6dc' : '#f4f1ff', halo: frost3Clear() ? '#ffe7b0' : '#b8c8ff' });
  frost3Aurora(K, 1800, 14000);
  frost3Range(K, { x1: -5000, x2: 9000, z: -7000, y: 1900, n: 16, hMin: 2600, hMax: 4200, col: frost3Clear() ? '#8eaad6' : '#55689c', snowCol: frost3Clear() ? '#f4f8ff' : '#c6d2f0', seed: 5, wide: 0.7 });
  frost3Range(K, { x1: -2600, x2: 6400, z: -3800, y: 1600, n: 13, hMin: 1300, hMax: 2300, col: frost3Clear() ? '#7a96c4' : '#4f6293', snowCol: frost3Clear() ? '#f6f9ff' : '#d2dcf4', seed: 11, wide: 0.55 });
  const cc = frost3Clear() ? ['#ffffff', '#e2ecfa'] : ['#7d8fc0', '#5f6fa2'];
  for (let i = 0; i < 9; i++) frost3Cloud(K, { x: -1500 + i * 900 + M3.hsh(i) * 300, y: 120 + M3.hsh(i * 3) * 520, z: -2600 - M3.hsh(i * 5) * 1200, s: 2.4 + M3.hsh(i * 7) * 1.6, col: cc[0], shade: cc[1], drift: 12 + M3.hsh(i) * 10, span: 6000 });
  frost3Weather(K, sc, { n: 240, glitter: false });
  // the chasm: three bands of snow-tipped spires sinking into mist
  const spire = (x, top, w, z, col, s = 1) => {
    K.cyl({ x, y: 1500, rt: 0, rb: w, h: 1500 - top, z, seg: 6, col, flat: true, rough: 1, cast: false, ry: M3.hsh(x) * 3 });
    K.cyl({ x: x + w * 0.4, y: 1500, rt: 0, rb: w * 0.7, h: (1500 - top) * 0.8, z: z + 20, seg: 5, col, flat: true, rough: 1, cast: false, ry: M3.hsh(x + 1) * 3 });
    const sh = (1500 - top) * 0.16; K.cyl({ x, y: top + sh - 1, rt: 0, rb: w * 0.16, h: sh + 1, z, seg: 6, col: '#eef3ff', flat: true, cast: false, ry: M3.hsh(x) * 3 });
    for (let i = 0; i < 3 * s; i++) frost3Pine(K, x - w * 0.5 + i * w * 0.35, top + (1500 - top) * (0.35 + M3.hsh(x + i) * 0.2), z + w * 0.4, 60 + M3.hsh(x * i) * 40, { cast: false });
  };
  const cols = frost3Clear() ? ['#5e7cad', '#6f8cbc', '#7f9ac8'] : ['#4a5682', '#56628e', '#66729a'];
  for (let i = -2; i < 16; i++) {
    spire(i * 260 + M3.hsh(i) * 90, 820 + M3.hsh(i * 3) * 140, 120 + M3.hsh(i + 9) * 70, -420 - M3.hsh(i * 7) * 120, cols[0]);
    spire(i * 300 + 140 + M3.hsh(i + 30) * 100, 760 + M3.hsh(i * 5) * 150, 160 + M3.hsh(i + 2) * 80, -1000 - M3.hsh(i * 11) * 200, cols[1], 0);
    spire(i * 360 + 60, 700 + M3.hsh(i * 13) * 160, 220 + M3.hsh(i + 4) * 90, -1800 - M3.hsh(i * 2) * 300, cols[2], 0);
  }
  // low foreground spires at the bottom edge (well below the cable)
  for (const x of [700, 1350, 2050, 2700]) spire(x, 1060 + M3.hsh(x) * 40, 110, 220, cols[0], 0);
  // drifting mist banks
  const mist = (x, y, z, w, sp) => {
    const m = K.picture({ x, y, z, w, h: 170, basic: true, res: 0.25, key: 'frostMist', draw(c, ww, hh) { const g = c.createRadialGradient(ww / 2, ww / 2, 0, ww / 2, ww / 2, ww / 2); g.addColorStop(0, 'rgba(225,232,248,.75)'); g.addColorStop(1, 'rgba(225,232,248,0)'); c.save(); c.scale(1, hh / ww); c.fillStyle = g; c.fillRect(0, 0, ww, ww); c.restore(); } });
    m.material.depthWrite = false; m.material.opacity = 0.38; m.userData.dynamic = true;
    K.anim((t) => { m.position.x = -600 + ((x + t * sp) % 5000); });
  };
  for (let i = 0; i < 7; i++) mist(i * 760, 920 + (i % 3) * 60, -500 - (i % 4) * 300, 900 + (i % 2) * 400, 18 + (i % 3) * 8);
  // base terminal (left): log hall with its own bull wheel
  K.box({ x: 215, y: 1100, w: 430, h: 270, d: 12, z: -300, col: '#3a2a2a', tex: 'planks', tile: 46 });
  frost3Logs(K, 0, 430, 842, 1000, -80, { r: 11 });
  K.box({ x: 215, y: 1500, w: 440, h: 500, d: 10, z: 66, col: FC.stoneDk, tex: 'stone', tile: 70, rough: 1 });
  frost3Drift(K, -20, 440, 1004, 70, { r: 22, gap: 60, sy: 0.4, sink: 0.2 });
  K.box({ x: 215, y: 842, w: 460, h: 16, d: 230, z: -190, col: '#5a3a3a', tex: 'shingle', tile: 60 });
  K.box({ x: 215, y: 828, w: 456, h: 10, d: 224, z: -190, col: FC.snow, r: 4 });
  frost3Icicles(K, 0, 440, 842, -76, { len: 24, seed: 2 });
  frost3Plaque(K, 150, 880, -66, 150, 24, 'BASE STATION', { col: '#ffd25a', ink: '#3a2414', tex: null });
  frost3CabWheel(K, 300, 790, -70, 40, going);
  K.light({ x: 200, y: 930, z: -10, col: '#ffbe70', int: 1.4, dist: 380, flicker: true });
  frost3Lantern(K, 60, 920, -64);
  // the mid-way pylon (behind the cable; only its cross-arm reaches forward)
  const px = frostRideX(0.5), py = frostRideY(0.5) - 205;
  for (const [k, kz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const leg = K.box({ x: 0, y: 0, w: 9, h: 1500 - py, d: 9, col: '#5c6984', metal: 0.5, rough: 0.45 });
    leg.position.set(px + k * 42, -(py + 1500) / 2, -70 + kz * 30); leg.rotation.z = -k * 0.075;
  }
  for (let y = py + 70; y < 1300; y += 80) { const w = 28 + (y - py) * 0.15; for (const s of [-1, 1]) { const b = K.box({ x: 0, y: 0, w: 4, h: Math.hypot(w * 2, 80), d: 4, col: '#8392ae', metal: 0.5 }); b.position.set(px, -(y + 40), -40); b.rotation.z = s * Math.atan2(w * 2, 80); } }
  K.box({ x: px, y: py + 22, w: 124, h: 16, d: 40, z: -50, col: '#7c8aa8', metal: 0.5, rough: 0.4, r: 4 });
  K.box({ x: px, y: py + 14, w: 16, h: 12, d: 70, z: -20, col: '#7c8aa8', metal: 0.5 });
  frost3Cap(K, px, py + 6, -50, 118, 36, { h: 7 });
  for (const k of [-1, 1]) { const w = K.cyl({ x: 0, y: 0, r: 9, h: 14, col: '#b7c3d8', metal: 0.7, rough: 0.3 }); w.rotation.x = Math.PI / 2; w.position.set(px + k * 44, -(py + 2), 0); }
  frost3Icicles(K, px - 58, px + 58, py + 22, -30, { len: 18, seed: 12 });
  K.sphere({ x: px, y: py - 4, z: -50, r: 5, col: '#ff5a4a', glow: 2.5, cast: false });
  // the cable (and the return rope behind it)
  const cab = []; for (let k = -0.05; k <= 0.9901; k += 0.025) cab.push([frostRideX(k), frostRideY(k) - 207, 0]);
  cab.push([3230, 178, 0]);
  K.rope({ pts: cab, r: 3, col: '#4a5268', seg: 120 });
  K.rope({ pts: cab.map(([x, y]) => [x, y - 22, -60]), r: 2.4, col: '#5c6984', seg: 120 });
  // summit cliff: a jumble of snow-capped rock under the station deck
  K.box({ x: 3400, y: 1500, w: 420, h: 1074, d: 12, z: 66, col: FC.rockDk, tex: 'stone', tile: 120, rough: 1 });
  for (let i = 0; i < 46; i++) {
    const y = 470 + (i % 12) * 70 + M3.hsh(i) * 30, x = 3200 + Math.floor(i / 12) * 110 + M3.hsh(i * 3) * 60, r = 36 + M3.hsh(i * 5) * 34;
    K.sphere({ x, y, z: 70, r, sx: 1.2, sy: 0.85, sz: 0.5, ico: 0, flat: true, col: i % 2 ? FC.rock : FC.rockDk, rough: 1 }).rotation.set(i, i * 2, 0);
  }
  for (let i = 0; i < 16; i++) {
    const y = 440 + i * 50 + M3.hsh(i) * 20, r = 40 + M3.hsh(i * 5) * 40;
    K.sphere({ x: 3180 + M3.hsh(i * 3) * 30, y, z: -60 + M3.hsh(i * 7) * 100, r, sx: 0.9, sy: 0.8, sz: 1.2, ico: 0, flat: true, col: i % 2 ? FC.rock : FC.rockDk, rough: 1 }).rotation.set(i, i * 2, 0);
    if (i % 3 === 0) K.sphere({ x: 3175, y: y - r * 0.55, z: -20, r: r * 0.6, sx: 1.2, sy: 0.3, col: FC.snow, ico: 1, cast: false });
  }
  frost3Drift(K, 3210, 3600, 424, 62, { r: 16, gap: 50, sy: 0.35, sink: 0.1 });
  frost3Icicles(K, 3196, 3600, 432, 68, { len: 30, seed: 5 });
  // the summit wheel tower
  K.box({ x: 3230, y: 420, w: 60, h: 224, d: 60, z: -90, col: '#7c8aa8', tex: 'metal', tile: 56, metal: 0.45, rough: 0.45 });
  frost3Cap(K, 3230, 196, -90, 60, 60, { h: 9 });
  frost3CabWheel(K, 3230, 212, -54, 34, going);
  K.box({ x: 3187, y: 420, w: 14, h: 40, d: 14, z: -30, col: '#7c8aa8', metal: 0.4 });
  frost3Cap(K, 3187, 380, -30, 14, 14, { h: 6, over: 4 });
  frost3CabStation(K);
  frost3FloorSkin(K, sc, { col: '#5a6683' });
  // the gondola and Flurry, driven every frame by tick3d
  const gon = frost3CabGondola(K, { frozen: () => F('frost_grip_frozen') });
  O.gon = gon.g;
  O.light = K.light({ x: 0, y: 0, z: 70, col: '#ffd59a', int: 1.1, dist: 300 });
  O.light.userData.dynamic = true;
  const fl = K.group({ dynamic: true }); let fu;
  K.into(fl, () => { fu = frost3Flurry(K, { mood: () => 'smug', crystal: () => true }); });
  O.fl = fl; O.fu = fu;
  frost3FixConds();
}
function frost3CabRideTick(t, dt) {
  const R = frostRide, O = frost3CabRideObj;
  if (!O.gon) return;
  let gx = 3240, gy = 420, sw = 0;
  if (R.state !== 'arrived') { gx = frostRideX(R.u); gy = frostRideY(R.u); sw = R.sway || 0; }
  O.gon.position.set(gx, -gy, 0); O.gon.rotation.z = -sw;
  O.light.position.set(gx, -(gy - 100), 70);
  const show = (R.state === 'flurry' || R.state === 'stuck') && !F('frost_grip_fixed');
  O.fl.visible = show;
  if (show) { O.fl.position.set(R.fx, -R.fy, 0); O.fu(t, dt, R.fx > P.x ? -1 : 1); }
}

// ---------- BOILER HALL ----------
const FROST_ENV_STATION = {
  sky: ['#0b1020', '#182038'], ground: '#2a3148', fog: ['#141a2c', 1500, 5200],
  sun: ['#ffd9a8', 1.0, [-0.3, 0.7, 0.65]], hemi: ['#9aaad8', '#3a3040', 1.3], env: 0.5, exposure: 1.0, bloom: [0.62, 0.6, 0.82],
  grade: { sat: 1.1, con: 1.06, vig: 0.42, warm: [1.06, 1.0, 0.94], cool: [0.9, 0.95, 1.1] },
};
function frost3CabPipeH(K, x1, x2, y, z, r, col) {
  const p = K.cyl({ x: 0, y: 0, r, h: x2 - x1, z, col, metal: 0.7, rough: 0.32, seg: 14 }); p.rotation.z = Math.PI / 2; p.position.set((x1 + x2) / 2, -y, z);
  for (let x = x1 + 60; x < x2 - 20; x += 180) { const f = K.cyl({ x: 0, y: 0, r: r + 3, h: 8, z, col: '#8a5a2a', metal: 0.6, rough: 0.4, seg: 14 }); f.rotation.z = Math.PI / 2; f.position.set(x, -y, z); }
}
function frost3CabPipeV(K, x, y1, y2, z, r, col) {
  K.cyl({ x, y: y2, r, h: y2 - y1, z, col, metal: 0.7, rough: 0.32, seg: 14 });
  for (let y = y1 + 50; y < y2 - 20; y += 150) K.cyl({ x, y: y + 4, r: r + 3, h: 8, z, col: '#8a5a2a', metal: 0.6, rough: 0.4, seg: 14 });
}
function frost3CabValveWheel(K, x, y, z, r, col = '#e8524a') {
  K.torus({ x, y, z, r, t: 2.6, col, rough: 0.5 });
  for (let i = 0; i < 2; i++) K.box({ x, y: y + 1.5, z, w: r * 2, h: 3, d: 3, col, rz: i * Math.PI / 2 + 0.4 }).position.set(x, -y, z);
}
function frost3CabPorthole(K, x, y, z, r) {
  K.torus({ x, y, z, r: r + 4, t: 6, col: '#c9a24a', metal: 0.8, rough: 0.3, seg: 32 });
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; K.sphere({ x: x + Math.cos(a) * (r + 4), y: y + Math.sin(a) * (r + 4), z: z + 5, r: 2.2, col: FC.ink, metal: 0.6, cast: false }); }
  for (const clear of [false, true]) {
    const m = K.picture({ x, y, z: z - 1, w: r * 2, h: r * 2, alpha: true, glow: 0.55, key: 'frostPort' + r + clear, draw(c, w, h) {
      c.save(); c.beginPath(); c.arc(w / 2, h / 2, w / 2, 0, 6.3); c.clip();
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, clear ? '#3d8fe0' : '#4a5a86'); g.addColorStop(1, clear ? '#bfe6ff' : '#b8c2dc'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.fillStyle = clear ? '#eef6ff' : '#dfe5ef'; c.beginPath(); c.moveTo(0, h); c.lineTo(w * 0.3, h * 0.6); c.lineTo(w * 0.5, h * 0.75); c.lineTo(w * 0.75, h * 0.55); c.lineTo(w, h * 0.8); c.lineTo(w, h); c.fill();
      c.fillStyle = '#fff'; if (!clear) for (let i = 0; i < 14; i++) { c.beginPath(); c.arc(M3.hsh(i) * w, M3.hsh(i + 3) * h * 0.8, 1.6, 0, 6.3); c.fill(); } else { c.fillStyle = '#fff7cf'; c.beginPath(); c.arc(w * 0.68, h * 0.3, w * 0.12, 0, 6.3); c.fill(); }
      c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.moveTo(0, h * 0.4); c.lineTo(w * 0.4, 0); c.lineTo(w * 0.55, 0); c.lineTo(0, h * 0.55); c.fill(); c.restore();
    } });
    K.when(m, clear ? frost3Clear : () => !frost3Clear());
  }
}
function frost3CabCagedLamp(K, x, y, z, light) {
  K.cyl({ x, y: y - 16, r: 1.4, h: y - 16 - 30, z, col: FC.ink, cast: false });
  K.box({ x, y: y - 12, w: 26, h: 6, d: 26, z, col: '#5c6984', metal: 0.5 });
  K.sphere({ x, y: y + 2, z, r: 10, sy: 1.2, col: '#ffe08a', glow: 3.2, cast: false });
  for (let i = 0; i < 4; i++) { const b = K.box({ x, y: y + 13, w: 2, h: 26, d: 2, col: '#3a3350', metal: 0.5, cast: false }); b.position.set(x + Math.cos(i * Math.PI / 2) * 11, -(y + 1), z + Math.sin(i * Math.PI / 2) * 11); }
  K.torus({ x, y: y + 2, z, r: 11, t: 1.2, col: '#3a3350', rx: Math.PI / 2, cast: false });
  K.glow({ x, y: y + 2, z: z + 8, r: 70, col: '#ffd890', opacity: 0.5, pulse: 3 });
  if (light) K.light({ x, y: y + 30, z: z - 50, col: '#ffcf8a', int: 0.95, dist: 460, flicker: true });
}
function frost3CabStation1Set(K) {
  const boil = () => F('frost_boiler_on'), hot = () => F('frost_door_thawed'), BZ = -262;
  // riveted steel back wall, dado rail, panelling, ceiling beams
  K.box({ x: 750, y: 470, w: 1900, h: 700, d: 16, z: BZ - 8, col: '#5a6a92', tex: 'metal', tile: 120, metal: 0.2, rough: 0.55 });
  K.box({ x: 750, y: 460, w: 1900, h: 100, d: 10, z: BZ + 4, col: '#34405a', metal: 0.3, rough: 0.6 });
  for (let x = -120; x < 1620; x += 60) K.box({ x: x + 30, y: 452, w: 50, h: 82, d: 6, z: BZ + 10, col: '#3e4a66', metal: 0.3, rough: 0.6, r: 2 });
  K.box({ x: 750, y: 364, w: 1900, h: 12, d: 16, z: BZ + 10, col: '#c9a24a', metal: 0.8, rough: 0.3, r: 2 });
  K.box({ x: 750, y: 30, w: 1900, h: 60, d: 300, z: -120, col: '#20263a', metal: 0.4, rough: 0.6 });
  for (let x = -60; x < 1600; x += 240) K.box({ x, y: 44, w: 22, h: 20, d: 300, z: -110, col: '#2e3650', metal: 0.5, rough: 0.5 });
  // pipes and valve wheels
  frost3CabPipeH(K, -200, 1700, 40, BZ + 22, 11, FC.copper);
  frost3CabPipeH(K, 140, 700, 120, BZ + 20, 7, '#b7c3d8');
  frost3CabPipeV(K, 920, 40, 460, BZ + 22, 9, FC.copper);
  frost3CabPipeV(K, 1300, 40, 300, BZ + 22, 8, '#b7c3d8');
  frost3CabPipeH(K, 1000, 1300, 300, BZ + 22, 7, '#b7c3d8');
  frost3CabValveWheel(K, 300, 120, BZ + 32, 12); frost3CabValveWheel(K, 920, 220, BZ + 34, 12);
  // live steam lines: boiler -> junction -> door (glow orange when hot)
  for (const [x1, x2, on] of [[880, 1010, boil], [1120, 1310, hot]]) {
    const cold = K.group({ dynamic: true, when: () => !on() }), warm = K.group({ dynamic: true, when: on });
    K.into(cold, () => frost3CabPipeH(K, x1, x2, 420, -60, 8, '#8a8f9e'));
    K.into(warm, () => frost3CabPipeH(K, x1, x2, 420, -60, 8, '#e8a23a'));
  }
  K.motes({ kind: 'rise', x1: 950, x2: 990, y1: 330, y2: 410, z1: -64, z2: -56, n: 10, size: 30, col: '#eef2fa', opacity: 0.4, add: false, when: boil });
  K.motes({ kind: 'rise', x1: 452, x2: 468, y1: -40, y2: 36, z1: BZ + 30, z2: BZ + 40, n: 8, size: 26, col: '#eef2fa', opacity: 0.35, add: false, when: boil });
  // brass gears on the wall: slow when cold, whirring once the boiler is lit
  const gears = [];
  for (const [x, y, r, d] of [[640, 86, 24, 1], [686, 96, 16, -1], [716, 66, 14, 1], [610, 132, 15, -1], [760, 110, 30, -1], [800, 64, 13, 1]]) gears.push([frost3Gear(K, x, y, BZ + 24, r, { speed: 0.0001, d: 8 }), d * 24 / r]);
  K.anim((t, dt) => { const s = boil() ? 1.4 : 0.06; for (const [g, k] of gears) g.rotation.z += k * s * (dt || 0.016); });
  // portholes on the snowy night, caged lamps
  frost3CabPorthole(K, 200, 160, BZ + 14, 50); frost3CabPorthole(K, 1420, 150, BZ + 14, 40);
  frost3CabCagedLamp(K, 560, 92, -150, true); frost3CabCagedLamp(K, 860, 92, -150, true); frost3CabCagedLamp(K, 1180, 92, -150, true);
  // blueprint pinned up
  K.picture({ x: 250, y: 250, z: BZ + 12, w: 120, h: 88, res: 2.5, key: 'frostBlueprint', rz: -0.04, draw(c, w, h) {
    c.fillStyle = '#3a6ac8'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 0.6; for (let x = 0; x < w; x += 8) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } for (let y = 0; y < h; y += 8) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.4; c.strokeRect(6, 6, w - 12, h - 12); c.beginPath(); c.arc(w / 2, h * 0.62, 24, Math.PI, 0); c.lineTo(w / 2 + 24, h * 0.8); c.lineTo(w / 2 - 24, h * 0.8); c.closePath(); c.stroke();
    c.beginPath(); c.arc(w / 2, h * 0.62, 7, 0, 6.3); c.stroke(); c.fillStyle = '#fff'; c.font = '800 9px Sniglet, Nunito'; c.textAlign = 'center'; c.fillText('NIMBUS mk1', w / 2, 20);
  } });
  for (const [px, py] of [[196, 210], [304, 210]]) K.sphere({ x: px, y: py, z: BZ + 14, r: 3, col: FC.red, cast: false });
  // the portrait of Our Founder: the professor in his PINK scarf
  K.box({ x: 415, y: 310, w: 112, h: 132, d: 10, z: BZ + 14, col: '#c9a24a', metal: 0.75, rough: 0.3, r: 4 });
  K.box({ x: 415, y: 304, w: 94, h: 114, d: 4, z: BZ + 19, col: '#8a6a2a', metal: 0.6 });
  K.picture({ x: 415, y: 245, z: BZ + 21.5, w: 88, h: 108, res: 3, key: 'frostFounder', draw(c, w, h) {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9fd0ff'); g.addColorStop(1, '#eaf6ff'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(0, h); c.lineTo(w * 0.3, h * 0.5); c.lineTo(w * 0.5, h * 0.68); c.lineTo(w * 0.78, h * 0.38); c.lineTo(w, h * 0.6); c.lineTo(w, h); c.fill();
    c.save(); c.translate(w / 2, h + 26); c.scale(1.12, 1.12); c.lineJoin = 'round'; c.lineCap = 'round'; drawAvatar(c, fullLook(FROST_LOOK.prof), { t: 0, facing: 1, noShadow: true }); c.restore();
    // his favourite PINK scarf, painted big and proud
    c.lineJoin = 'round'; c.lineCap = 'round'; c.fillStyle = '#ff6fae'; c.strokeStyle = '#a8336e'; c.lineWidth = 1.4;
    c.beginPath(); c.ellipse(w / 2, 74, 19, 6.5, 0, 0, 6.3); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(w / 2 + 4, 76); c.lineTo(w / 2 + 14, 77); c.lineTo(w / 2 + 17, 104); c.lineTo(w / 2 + 7, 104); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1.6; for (const yy of [84, 92, 100]) { c.beginPath(); c.moveTo(w / 2 + 7, yy); c.lineTo(w / 2 + 16, yy); c.stroke(); }
    c.strokeStyle = '#a8336e'; c.lineWidth = 1.2; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(w / 2 + 8 + i * 2.6, 104); c.lineTo(w / 2 + 8 + i * 2.6, 108); c.stroke(); }
  } });
  frost3Plaque(K, 415, 328, BZ + 20, 96, 20, 'Our Founder', { col: '#fff3d6', ink: '#3a2414', tex: null, d: 3 });
  K.glow({ x: 415, y: 230, z: BZ + 60, r: 90, col: '#ffe0a0', opacity: 0.18 });
  // the professor's desk
  const DZ = -110;
  K.box({ x: 410, y: 394, w: 164, h: 14, d: 76, z: DZ, col: '#a0623d', tex: 'planks', tile: 60, r: 3 });
  for (const lx of [346, 474]) K.box({ x: lx, y: 460, w: 12, h: 66, d: 66, z: DZ, col: '#7a4527', tex: 'planks' });
  K.box({ x: 372, y: 454, w: 42, h: 52, d: 4, z: DZ + 36, col: '#8a5232', tex: 'planks' });
  K.sphere({ x: 372, y: 428, z: DZ + 39, r: 2.6, col: FC.brass, metal: 0.8 });
  for (let i = 0; i < 5; i++) K.box({ x: 368 + i * 0.6, y: 380 - i * 3, w: 40, h: 3, d: 30, z: DZ + 4, col: i % 2 ? '#fff8ea' : '#f4ecd8', rz: (M3.hsh(i) - 0.5) * 0.12, cast: false });
  K.box({ x: 410, y: 380, w: 20, h: 20, d: 18, z: DZ, col: '#e8524a', r: 5 });
  K.cyl({ x: 436, y: 380, r: 6, h: 10, z: DZ + 10, col: '#1d2440' });
  const quill = K.box({ x: 440, y: 362, w: 2, h: 26, d: 2, z: DZ + 10, col: '#fff', rz: -0.4 }); quill.castShadow = false;
  K.cyl({ x: 472, y: 380, r: 8, h: 4, z: DZ - 10, col: '#3a3350', metal: 0.5 });
  K.cyl({ x: 474, y: 376, r: 1.6, h: 36, z: DZ - 10, col: FC.brass, metal: 0.8 });
  K.cone({ x: 482, y: 334, r: 12, h: 12, z: DZ - 10, col: '#3f8a62', seg: 14 });
  K.sphere({ x: 482, y: 336, z: DZ - 10, r: 5, col: '#fff1c0', glow: 4, cast: false });
  K.glow({ x: 482, y: 344, z: DZ, r: 60, col: '#ffe0a0', opacity: 0.45 });
  K.light({ x: 470, y: 330, z: DZ + 60, col: '#ffe0a0', int: 1.0, dist: 280 });
  // tool board, coal bin and shovel
  K.box({ x: 680, y: 290, w: 120, h: 90, d: 6, z: BZ + 12, col: '#6a5a4a', tex: 'fabric', tile: 30 });
  const hm = K.group({ x: 650, y: 245, z: BZ + 18 }); K.into(hm, () => { K.box({ x: 0, y: 30, w: 8, h: 60, d: 6, col: '#a0623d' }); K.box({ x: 0, y: -26, w: 22, h: 10, d: 10, col: '#8a8f9e', metal: 0.7 }); }); hm.rotation.z = -0.4;
  const wr = K.group({ x: 690, y: 245, z: BZ + 18 }); K.into(wr, () => { K.box({ x: 0, y: 30, w: 6, h: 60, d: 4, col: '#b7c3d8', metal: 0.7 }); K.torus({ x: 0, y: -36, r: 8, t: 2.5, arc: Math.PI * 1.6, col: '#b7c3d8', metal: 0.7 }); }); wr.rotation.z = 0.3;
  K.torus({ x: 720, y: 245, z: BZ + 18, r: 11, t: 2.8, col: '#ffd25a' });
  K.box({ x: 685, y: 460, w: 92, h: 50, d: 50, z: -150, col: '#5c5a6e', metal: 0.4, rough: 0.6, r: 4 });
  for (let i = 0; i < 12; i++) K.sphere({ x: 646 + (i % 6) * 15, y: 410 - (i < 6 ? 0 : 6), z: -160 + (i >= 6 ? 16 : 0), r: 7, ico: 0, flat: true, col: '#2a2430', rough: 0.8 });
  const sh = K.group({ x: 736, y: 440, z: -120 }); K.into(sh, () => { K.box({ x: 0, y: 0, w: 6, h: 56, d: 5, col: '#a0623d' }); K.box({ x: 0, y: 20, w: 20, h: 22, d: 4, col: '#8a8f9e', metal: 0.7 }); }); sh.rotation.z = 0.5;
  // steam junction panel
  K.box({ x: 1065, y: 460, w: 112, h: 82, d: 30, z: -90, col: '#5c6984', metal: 0.5, rough: 0.4, r: 8 });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) K.box({ x: 1033 + i * 32, y: 418 + j * 30, w: 26, h: 26, d: 6, z: -73, col: '#c98a3a', metal: 0.6, rough: 0.35, r: 3 });
  frost3Plaque(K, 1065, 370, -74, 84, 16, 'JUNCTION', { col: '#2a3352', ink: '#fff3d6', tex: null, d: 3 });
  // supports under the catwalk plats
  for (const p of sc_station1_plats()) for (const bx of [p.x + 16, p.x + p.w - 16]) { K.box({ x: bx, y: p.y + 30, w: 10, h: 12, d: 210, z: -150, col: '#5c6984', metal: 0.5, rough: 0.4 }); const st = K.box({ x: 0, y: 0, w: 6, h: 90, d: 6, col: '#7c8aa8', metal: 0.5 }); st.position.set(bx, -(p.y + 60), -230); st.rotation.x = 0.0; }
  // hazard stripes, exit door, summit sign
  K.picture({ x: 1380, y: 456, z: -30, w: 140, h: 8, rx: -Math.PI / 2 + 0.01, key: 'frostStripesFloor', draw(c, w, h) { c.fillStyle = '#ffd25a'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a2440'; for (let x = -h; x < w; x += 16) { c.beginPath(); c.moveTo(x, h); c.lineTo(x + 8, h); c.lineTo(x + 8 + h, 0); c.lineTo(x + h, 0); c.fill(); } } }).position.y = -459.2;
  K.box({ x: 80, y: 464, w: 86, h: 122, d: 14, z: BZ + 10, col: '#5c6984', metal: 0.5, rough: 0.4, r: 6 });
  K.box({ x: 80, y: 460, w: 64, h: 110, d: 16, z: BZ + 12, col: '#4a7bd8', tex: 'planks', tile: 40, r: 4 });
  K.sphere({ x: 100, y: 410, z: BZ + 22, r: 4, col: FC.brass, metal: 0.8 });
  K.extrude({ pts: [[42, 306], [130, 306], [130, 334], [42, 334], [30, 320]], d: 5, z: BZ + 24, col: '#cfe0ff' });
  K.picture({ x: 84, y: 320, z: BZ + 27, w: 84, h: 24, alpha: true, key: 'frostSummitSign2', draw(c, w, h) { c.fillStyle = '#2a2440'; c.font = '800 14px Sniglet, Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('← Summit', w / 2, h / 2 + 1); } });
  // firebox light from the boiler (brighter when lit)
  const fl = K.light({ x: 780, y: 380, z: -20, col: '#ff9a4a', int: 0.4, dist: 380 });
  K.anim((t) => { fl.intensity = boil() ? 1.1 + Math.sin(t * 13) * 0.1 + Math.sin(t * 7.1) * 0.08 : 0.3; });
  // a steel crate and a pipe stub framing the bottom corners
  K.box({ x: 1470, y: 470, w: 70, h: 40, d: 50, z: 200, col: '#5c6984', tex: 'metal', tile: 40, metal: 0.45, rough: 0.5 });
  K.box({ x: 20, y: 470, w: 60, h: 34, d: 50, z: 210, col: '#7a4a2a', tex: 'planks', tile: 40 });
  frost3FloorSkin(K, this, { col: '#4e5876' });
  frost3FixConds();
}
const sc_station1_plats = () => SCENES.frost_station1.plats;
// matte riveted catwalk (top at local y 0, spanning 0..w) instead of the glossy default
function frost3CabPlat(K, p) {
  K.box({ x: p.w / 2, y: 16, w: p.w, h: 16, d: 96, col: '#7c8aa8', tex: 'metal', tile: 48, metal: 0.25, rough: 0.75, r: 2 });
  K.box({ x: p.w / 2, y: 17, w: p.w + 2, h: 4, d: 4, z: 47, col: '#ffd25a', rough: 0.7, cast: false });
  for (let x = 8; x < p.w; x += 16) K.sphere({ x, y: 8, z: 48.5, r: 1.6, col: FC.ink, cast: false });
}
// the copper boiler (actor model, origin at its feet). Sits behind the play plane.
function frost3CabBoiler(K, a) {
  const root = K.group({ z: -110 }), on = () => F('frost_boiler_on');
  K.into(root, () => {
    K.cyl({ x: 0, y: 0, r: 98, h: 190, col: '#c98a3a', metal: 0.75, rough: 0.3, seg: 32 });
    K.sphere({ x: 0, y: -190, r: 98, sy: 0.6, col: '#c98a3a', metal: 0.75, rough: 0.3, seg: 32 });
    for (const y of [-196, -120, -40]) K.cyl({ x: 0, y: y + 7, r: 101, h: 14, col: '#8a5a2a', metal: 0.6, rough: 0.4, seg: 32 });
    for (let i = 0; i < 14; i++) { const a = -0.9 + i * 0.14; K.sphere({ x: Math.sin(a) * 101.5, y: -120, z: Math.cos(a) * 101.5, r: 2.4, col: FC.ink, metal: 0.6, cast: false }); }
    K.box({ x: 0, y: -40, w: 104, h: 64, d: 14, z: 96, col: '#3a2a2a', metal: 0.4, r: 6 });
    // flames: dim pilot when cold, roaring when lit
    for (const [lit, gl] of [[false, 0.6], [true, 3]]) {
      const fg = K.group({ dynamic: true, when: () => on() === lit });
      K.into(fg, () => { for (let i = 0; i < 4; i++) K.sphere({ x: -30 + i * 20, y: -66, z: 104, r: 9, sy: lit ? 1.8 : 0.7, col: ['#ff8a3a', '#ffd25a', '#ff5a3a', '#ffd25a'][i], glow: gl, cast: false }); });
    }
    // pressure gauge
    K.cyl({ x: 60, y: -170, z: 0, r: 28, h: 10, col: FC.brass, metal: 0.8, rough: 0.3 }).rotation.x = Math.PI / 2;
    root.children[root.children.length - 1].position.set(60, 170, 100);
    K.cyl({ x: 60, y: -170, r: 23, h: 2, col: '#fff6e0', cast: false }).rotation.x = Math.PI / 2;
    root.children[root.children.length - 1].position.set(60, 170, 105.5);
    // valve stem
    K.box({ x: -50, y: -166, w: 40, h: 20, d: 16, z: 100, col: '#8a8f9e', metal: 0.6, rough: 0.4, r: 3 });
  });
  const needle = K.group({ x: 60, y: -170, z: 107, parent: root, dynamic: true });
  K.into(needle, () => K.box({ x: 0, y: 0, w: 3, h: 21, d: 2, col: FC.red, cast: false }));
  const wheel = K.group({ x: -50, y: -176, z: 112, parent: root, dynamic: true, when: on });
  K.into(wheel, () => { K.torus({ x: 0, y: 0, r: 20, t: 3.5, col: '#e0b04e', metal: 0.8, rough: 0.3 }); for (let i = 0; i < 2; i++) K.box({ x: 0, y: 1.5, w: 40, h: 4, d: 4, col: '#e0b04e', metal: 0.8, rz: i * Math.PI / 2 }); K.cyl({ x: 0, y: 4, r: 6, h: 8, col: '#c98a3a', metal: 0.8 }).rotation.x = Math.PI / 2; });
  const labels = {};
  K.into(root, () => {
    for (const [k, text, col] of [['off', 'NO VALVE!', '#ff9a8a'], ['on', 'PRESSURE: GOOD', '#7dffb0']]) {
      const g = K.group({ dynamic: true, when: k === 'on' ? on : () => !on() });
      K.into(g, () => { K.box({ x: 0, y: -6, w: 110, h: 20, d: 4, z: 101, col: '#1d2440', r: 3 }); K.picture({ x: 0, y: -16, z: 103.4, w: 104, h: 16, alpha: true, glow: 1.2, key: 'frostBoilerLbl' + k, draw(c, w, h) { c.fillStyle = col; c.font = '800 11px Sniglet, Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, w / 2, h / 2 + 1); } }); });
      labels[k] = g;
    }
    K.motes({ kind: 'rise', x1: 60, x2: 84, y1: -420, y2: -250, z1: 40, z2: 60, n: 12, size: 34, col: '#f2f4fa', opacity: 0.45, add: false, when: on });
  });
  frost3Bake(root);
  return (t) => { needle.rotation.z = on() ? -1.2 + Math.sin(t * 4) * 0.08 : 1.5; wheel.rotation.z = t * 0.5; };
}
// Dinkle the kettle robot: frosty and asleep until the boiler is lit, then bouncing
function frost3CabDinkle(K, a) {
  const root = K.group({ z: -28 }), body = K.group({ parent: root, dynamic: true }), awake = () => F('frost_boiler_on');
  const shell = (col, when) => ({ col, rough: 0.3, metal: 0.35, when, dynamic: true });
  K.into(root, () => { for (const k of [-1, 1]) { K.cyl({ x: 0, y: 0, r: 3, h: 14, z: k * 10, col: '#7c8aa8', metal: 0.6 }); K.sphere({ x: 3, y: -2, z: k * 10, r: 7, sx: 1.2, sy: 0.5, col: '#3a3350' }); } });
  K.into(body, () => {
    for (const [col, when] of [['#62c6c9', awake], ['#a9bfd4', () => !awake()]]) {
      const g = K.group(shell(col, when));
      K.into(g, () => {
        K.sphere({ x: 0, y: -36, r: 26, sy: 0.85, col, rough: 0.3, metal: 0.35, ico: 2 });
        const sp = K.cyl({ x: 0, y: 0, r: 4, rt: 3, rb: 6, h: 30, col, metal: 0.35, rough: 0.3 }); sp.position.set(30, 46, 0); sp.rotation.z = -0.9;
      });
    }
    K.cyl({ x: 0, y: -16, r: 25, h: 6, col: '#c9a24a', metal: 0.8, rough: 0.3 });
    K.cyl({ x: 0, y: -56, r: 15, h: 5, col: '#3a3350', metal: 0.4 });
    K.sphere({ x: 0, y: -64, r: 4.5, col: '#ffd25a', metal: 0.6 });
    K.torus({ x: -26, y: -36, r: 9, t: 2.5, arc: Math.PI, col: '#3a3350', rz: Math.PI / 2 });
    const eyes = K.group({ dynamic: true, when: awake });
    K.into(eyes, () => { for (const k of [-1, 1]) { K.sphere({ x: 12, y: -38, z: k * 8, r: 5, col: '#fff' }); K.sphere({ x: 16, y: -38, z: k * 8, r: 2.6, col: FC.ink }); } });
    const shut = K.group({ dynamic: true, when: () => !awake() });
    K.into(shut, () => { for (const k of [-1, 1]) K.box({ x: 20, y: -36, z: k * 8, w: 2, h: 2, d: 9, col: FC.ink }); K.sphere({ x: 0, y: -58, r: 15, sy: 0.4, col: FC.snow }); frost3Icicles(K, 38, 44, -52, 0, { len: 12, step: 4, seed: 3 }); });
    K.motes({ kind: 'rise', x1: 42, x2: 50, y1: -130, y2: -58, z1: -3, z2: 3, n: 8, size: 18, col: '#f2f4fa', opacity: 0.5, add: false, when: awake });
  });
  frost3Bake(root);
  return (t, dt, a2) => { const w = awake(); body.position.y = w ? Math.abs(Math.sin(t * 5)) * 4 : 0; body.rotation.z = w ? Math.sin(t * 5) * 0.05 : 0; frost3Face(root, a2, dt, 0.5); };
}
// the frozen door into the gear shaft; its ice shell melts away once steam arrives
function frost3CabFrozenDoor(K, a) {
  const root = K.group({ z: -50 });
  K.into(root, () => {
    K.box({ x: 0, y: 0, w: 124, h: 174, d: 16, col: '#5c6984', metal: 0.5, rough: 0.4, r: 8 });
    K.box({ x: 0, y: 0, w: 86, h: 152, d: 18, col: '#4a7bd8', tex: 'planks', tile: 40, r: 4 });
    for (const y of [-40, -110]) K.box({ x: 0, y, w: 88, h: 5, d: 20, col: '#2a3352', metal: 0.5 });
    K.sphere({ x: 28, y: -76, z: 11, r: 4.5, col: FC.brass, metal: 0.8 });
    frost3Plaque(K, 0, -220, 4, 100, 24, 'GEAR SHAFT', { col: '#ffd25a', ink: '#3a2414', tex: null });
  });
  const iceMat = frost3IceMat().clone();
  const ice = K.group({ parent: root, dynamic: true });
  K.into(ice, () => {
    K.extrude({ pts: [[-74, 0], [-80, -120], [-50, -184], [10, -196], [70, -176], [84, -100], [76, 0]], d: 50, z: 18, mat: iceMat, bevel: 6 }).castShadow = false;
    for (const [x, y, w, h] of [[-50, -160, 5, 80], [30, -150, 4, 50]]) K.box({ x, y: y + h, w, h, d: 2, z: 50, col: '#ffffff', glow: 0.8, cast: false });
    frost3Icicles(K, -70, 80, -6, 40, { len: 18, step: 9, seed: 7 });
  });
  const steam = K.group({ parent: root, dynamic: true });
  K.into(steam, () => K.motes({ kind: 'rise', x1: -50, x2: 50, y1: -260, y2: -60, z1: 30, z2: 50, n: 18, size: 40, col: '#f4f6fa', opacity: 0.5, add: false }));
  frost3Bake(root);
  return () => {
    const thawed = F('frost_door_thawed'), melt = thawed ? clamp((T - (frostDoorMeltT || -99)) / 2, 0, 1) : 0;
    ice.visible = melt < 1; iceMat.opacity = 0.78 * (1 - melt); ice.scale.y = 1 - melt * 0.4;
    steam.visible = thawed && melt < 1;
  };
}

// ---------- wiring ----------
(function frost3CabWire() {
  const none = () => {};
  const cb = SCENES.frost_cablebase;
  Object.assign(cb, { floorZ: [-700, 330], set3d: frost3CabBaseSet });
  frost3NoFx(cb);
  cb.plats[0].model3d = none; cb.plats[1].model3d = none;
  const ride = SCENES.frost_ride;
  Object.assign(ride, { floorZ: [-160, 60], set3d: frost3CabRideSet, tick3d: frost3CabRideTick });
  frost3NoFx(ride);
  const st = SCENES.frost_station1;
  Object.assign(st, { floorZ: [-262, 140], set3d: frost3CabStation1Set, env3d: FROST_ENV_STATION });
  for (const p of st.plats) p.model3d = frost3CabPlat;
  cb.plats[2].model3d = frost3CabPlat;
  frost3Actor('frost_station1', 'Boiler').model3d = frost3CabBoiler;
  frost3Actor('frost_station1', 'Dinkle').model3d = frost3CabDinkle;
  frost3Actor('frost_station1', 'Frozen Door').model3d = frost3CabFrozenDoor;
})();

// ============================================================
// STATION INTERIOR KIT (shaft + control room)
// ============================================================
// a caged bulkhead lamp on the wall; light optional
function frost3CagedLamp(K, x, y, z, o = {}) {
  K.box({ x, y: y + 4, w: 26, h: 8, d: 12, z, col: FC.iron, metal: 0.6, rough: 0.4 });
  K.sphere({ x, y: y - 12, z: z + 8, r: 10, sy: 1.2, col: '#ffe2a0', glow: 3.2, cast: false });
  for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI; K.torus({ x, y: y - 12, z: z + 8, r: 11.5, t: 1.2, col: FC.iron, metal: 0.6, ry: a, cast: false }); }
  K.glow({ x, y: y - 12, z: z + 16, r: o.halo || 44, col: '#ffd28a', opacity: 0.32, pulse: 2.5 });
  if (o.light) K.light({ x, y: y - 12, z: z + 70, col: '#ffcf8a', int: o.int || 1.5, dist: o.dist || 460, flicker: true });
}
// a porthole looking out on the snowy night (or blue sky once Nimbus is fixed)
function frost3Porthole(K, x, y, z, r) {
  K.torus({ x, y, z, r: r + 4, t: 7, col: FC.brass, metal: 0.8, rough: 0.3, seg: 32 });
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; K.sphere({ x: x + Math.cos(a) * (r + 4), y: y + Math.sin(a) * (r + 4), z: z + 6, r: 2.6, col: '#8a6a2a', metal: 0.7 }); }
  for (const clear of [false, true]) {
    const m = K.picture({ x, y, z: z - 1, w: r * 2.2, h: r * 2.2, glow: 0.9, alpha: true, key: 'frostPortRound' + clear, draw(c, w, h) {
      c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 0.5, 0, 6.3); c.clip();
      const g = c.createLinearGradient(0, 0, 0, h); (clear ? ['#4a9ae8', '#bfe2ff'] : ['#16224a', '#4d6aa8']).forEach((s, i) => g.addColorStop(i, s)); c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.fillStyle = clear ? '#e8f2ff' : '#9fb3dc'; c.beginPath(); c.moveTo(0, h); c.lineTo(w * 0.3, h * 0.55); c.lineTo(w * 0.5, h * 0.75); c.lineTo(w * 0.75, h * 0.45); c.lineTo(w, h * 0.8); c.lineTo(w, h); c.fill();
      if (!clear) { c.fillStyle = '#fff'; for (let i = 0; i < 18; i++) { c.beginPath(); c.arc(M3.hsh(i) * w, M3.hsh(i + 9) * h, 1 + M3.hsh(i * 3) * 1.6, 0, 6.3); c.fill(); } }
    } });
    m.userData.dynamic = true; K.when(m, () => frost3Clear() === clear);
  }
  K.sphere({ x: x - r * 0.3, y: y - r * 0.3, z: z + 2, r: r * 0.35, sx: 1.4, sy: 0.5, col: '#ffffff', opacity: 0.18, cast: false });
}
// a riveted steel wall panel field at depth z
function frost3SteelWall(K, x1, x2, y1, y2, z, o = {}) {
  K.box({ x: (x1 + x2) / 2, y: y2, w: x2 - x1, h: y2 - y1, d: 24, z, col: o.col || '#3b4766', tex: 'metal', tile: o.tile || 110, metal: 0.45, rough: 0.5 });
  for (let x = x1 + (o.rib || 200) / 2; x < x2; x += o.rib || 200) K.box({ x, y: y2, w: 22, h: y2 - y1, d: 16, z: z + 16, col: '#2e3854', metal: 0.5, rough: 0.45, tex: 'metal', tile: 60 });
}
function frost3PipeH(K, x1, x2, y, z, r, col) {
  K.cyl({ x: 0, y: 0, r, h: x2 - x1, col, metal: 0.75, rough: 0.3, rz: Math.PI / 2 }).position.set((x1 + x2) / 2, -y, z);
  for (let x = x1 + 60; x < x2; x += 180) K.cyl({ x: 0, y: 0, r: r + 3, h: 10, col: FC.brass, metal: 0.8, rough: 0.3, rz: Math.PI / 2 }).position.set(x, -y, z);
}
function frost3PipeV(K, x, y1, y2, z, r, col) {
  K.cyl({ x, y: y2, r, h: y2 - y1, z, col, metal: 0.75, rough: 0.3 });
  for (let y = y1 + 60; y < y2; y += 200) K.cyl({ x, y: y + 5, r: r + 3, h: 10, z, col: FC.brass, metal: 0.8, rough: 0.3 });
}
function frost3Stripes(K, x1, x2, y, z, d = 30) {
  K.picture({ x: (x1 + x2) / 2, y: y - 0.6, z, w: x2 - x1, h: d, rx: -Math.PI / 2, key: 'frostStripes' + (x2 - x1) + '|' + d, draw(c, w, h) { c.fillStyle = '#ffd25a'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a2440'; for (let x = -h; x < w; x += 26) { c.beginPath(); c.moveTo(x, h); c.lineTo(x + 13, h); c.lineTo(x + 13 + h, 0); c.lineTo(x + h, 0); c.fill(); } } });
}
function frost3Door(K, x, y, z, o = {}) {
  K.box({ x, y, w: 92, h: 128, d: 14, z, col: FC.steelDk, metal: 0.5, rough: 0.4, r: 6 });
  K.box({ x, y, w: 66, h: 110, d: 16, z: z + 2, col: o.col || '#4a7bd8', tex: 'metal', tile: 50, metal: 0.3, rough: 0.5, r: 4 });
  K.box({ x, y: y - 68, w: 36, h: 24, d: 18, z: z + 2, col: '#ffcd78', glow: 1.2, cast: false });
  K.sphere({ x: x + 22, y: y - 52, z: z + 12, r: 4, col: FC.brass, metal: 0.8, rough: 0.3 });
}

// ============================================================
// THE GEAR SHAFT in 3D
// ============================================================
function frost3ShaftSet(K) {
  const BZ = -300;
  frost3SteelWall(K, -200, 1400, -200, 1760, BZ, { rib: 200 });
  frost3FloorSkin(K, this);
  for (let y = 120; y < 1720; y += 300) K.box({ x: 600, y: y + 14, w: 1600, h: 28, d: 30, z: BZ + 22, col: '#2a3350', metal: 0.5, rough: 0.4, tex: 'metal', tile: 60 });
  // side walls framing the shaft
  for (const [sx, k] of [[-14, 1], [1214, -1]]) { const m = K.box({ x: sx, y: 1760, w: 28, h: 1960, d: 340, z: BZ / 2 - 10, col: '#323d5a', tex: 'metal', tile: 100, metal: 0.45, rough: 0.5 }); m.rotation.y = k * 0.05; }
  // giant gear train on the back wall
  const on = () => true;
  frost3Gear(K, 300, 1350, BZ + 40, 170, { speed: 0.18, teeth: 26, d: 26, rough: 0.55 });
  frost3Gear(K, 520, 1180, BZ + 70, 90, { speed: -0.34, teeth: 14, d: 22, col: FC.copper, rough: 0.55 });
  frost3Gear(K, 880, 880, BZ + 40, 210, { speed: 0.14, teeth: 30, d: 28, rough: 0.55 });
  frost3Gear(K, 250, 620, BZ + 40, 140, { speed: -0.22, teeth: 22, d: 24, col: FC.copper, rough: 0.55 });
  frost3Gear(K, 640, 380, BZ + 40, 120, { speed: 0.26, teeth: 18, d: 24, rough: 0.55 });
  frost3Gear(K, 1000, 1560, BZ + 40, 120, { speed: -0.24, teeth: 18, d: 22, col: FC.copper, rough: 0.55 });
  frost3Gear(K, 120, 160, BZ + 40, 90, { speed: 0.3, teeth: 14, d: 22, rough: 0.55 });
  for (const [gx, gy, r, sp] of [[1100, 300, 40, 0.8], [1040, 500, 40, -0.8], [1100, 700, 40, 0.8], [1040, 900, 40, -0.8], [1100, 1100, 40, 0.8], [1040, 1300, 40, -0.8], [1100, 1500, 40, 0.8]]) frost3Gear(K, gx, gy, BZ + 90, r, { speed: sp, teeth: 10, d: 14, col: '#b99a5a', on, rough: 0.6, metal: 0.55 });
  // pipes
  frost3PipeV(K, 40, -200, 1720, BZ + 60, 12, FC.copper); frost3PipeV(K, 1170, -200, 1720, BZ + 60, 12, FC.steel); frost3PipeV(K, 660, -200, 1720, BZ + 50, 8, '#6a7088');
  frost3PipeV(K, 500, -200, 300, BZ + 70, 7, FC.copper); frost3PipeH(K, 60, 640, 1440, BZ + 70, 8, FC.steel);
  // the drive chain racing up to the control room
  K.box({ x: 1080, y: 1720, w: 26, h: 1620, d: 18, z: BZ + 120, col: '#2a3350', metal: 0.5 });
  const chain = K.group({ x: 1080, y: 0, z: BZ + 132, dynamic: true });
  const T3 = K.T, links = [];
  for (let y = 100; y < 1740; y += 26) { const g = new T3.BoxGeometry(14, 18, 6); g.translate(0, -y, 0); links.push(g); }
  K.into(chain, () => frost3Merged(K, links, M3.std(FC.brass, { metal: 0.8, rough: 0.3 }), { dynamic: true }));
  K.anim((t) => { chain.position.y = ((t * 40) % 26); });
  K.glow({ x: 1070, y: 125, z: BZ + 140, r: 120, col: '#ffd278', opacity: 0.35, pulse: 2 });
  // portholes, gauges, lamps (6 lights)
  for (const [x, y, r] of [[600, 1580, 44], [300, 1150, 36], [700, 640, 40]]) frost3Porthole(K, x, y, BZ + 42, r);
  for (let y = 250; y < 1700; y += 330) { K.cyl({ x: 1130, y, z: BZ + 30, r: 20, h: 8, col: FC.brass, metal: 0.8, rough: 0.3, rx: Math.PI / 2 }).position.set(1130, -y, BZ + 34); K.cyl({ x: 1130, y, z: BZ + 30, r: 16, h: 2, col: '#fff6e0', rx: Math.PI / 2, cast: false }).position.set(1130, -y, BZ + 39); }
  for (const [lx, ly] of [[260, 1640], [860, 1420], [340, 1160], [900, 920], [260, 660], [640, 200]]) frost3CagedLamp(K, lx, ly, BZ + 24, { light: true, int: 1.4, dist: 520 });
  // catwalk support arms back to the wall under every fixed platform
  for (const [x, y, w] of [[250, 1590, 150], [700, 1350, 300], [820, 1100, 280], [600, 990, 120], [120, 760, 180], [100, 520, 320], [500, 400, 140], [720, 290, 160], [940, 190, 260], [300, 300, 110]]) {
    K.box({ x: x + w / 2, y: y + 14, w: w - 10, h: 6, d: 250, z: -175, col: '#465270', tex: 'metal', tile: 50, metal: 0.2, rough: 0.85 });
    for (const bx of [x + 16, x + w - 16]) { const b = K.box({ x: 0, y: 0, w: 8, h: 60, d: 8, col: '#7c8aa8', metal: 0.6, rough: 0.4 }); b.position.set(bx, -(y + 44), -40); b.rotation.x = -0.9; }
  }
  // control room door up top, boiler hall door at the bottom, signs
  K.box({ x: 1070, y: 194, w: 270, h: 140, d: 40, z: BZ + 30, col: '#2a3352', metal: 0.5, rough: 0.4, r: 6 });
  frost3Door(K, 1120, 190, BZ + 60, { col: '#c0403a' });
  frost3Plaque(K, 1040, 96, BZ + 54, 150, 28, 'CONTROL ROOM', { col: FC.brass, ink: '#3a2414', tex: null });
  frost3Door(K, 100, 1720, BZ + 30);
  K.cyl({ x: 220, y: 1720, r: 4, h: 60, z: -60, col: FC.ink });
  frost3Plaque(K, 220, 1668, -56, 70, 30, 'Up ↑', { col: '#cfe0ff', ink: FC.ink, tex: null });
  for (const [x, y] of [[860, 1100], [760, 290]]) frost3Plaque(K, x, y - 53, BZ + 40, 60, 24, 'STEAM!', { col: '#ffd25a', ink: FC.ink, tex: null });
  for (let y = 1500, n = 1; y > 100; y -= 300, n++) frost3Plaque(K, 90, y, BZ + 40, 44, 30, 'L' + n, { col: '#2a3352', ink: '#ffd25a', tex: null });
  frost3Stripes(K, 0, 1200, 1720, 60, 140);
  // drifting steam and dust in the shaft
  K.motes({ kind: 'rise', x1: 100, x2: 1100, y1: 200, y2: 1720, z1: -260, z2: 0, n: 40, size: 40, col: '#c8d4ee', opacity: 0.12, add: false });
  K.motes({ kind: 'float', x1: 0, x2: 1200, y1: 0, y2: 1720, z1: -250, z2: 100, n: 120, size: 4, col: '#ffe2a8', opacity: 0.7 });
  frost3FixConds();
}
// matte steel catwalks (brass-trimmed when the 2D style is brass). Top at local y = 0, spanning 0..w.
function frost3Catwalk(K, p) {
  const w = p.w, brass = p.s === 'brass';
  K.box({ x: w / 2, y: 6, w, h: 6, d: 90, col: brass ? '#8a6a3a' : '#5a6683', tex: 'metal', tile: 24, metal: 0.3, rough: 0.75 });
  K.box({ x: w / 2, y: 16, w: w + 6, h: 10, d: 94, col: brass ? FC.brass : '#7c8aa8', metal: brass ? 0.6 : 0.4, rough: 0.55, r: 2 });
  for (const x of [10, w - 10]) for (const z of [-40, 40]) K.sphere({ x, y: 8, z: z + (z > 0 ? 7 : -7), r: 3, col: FC.brass, metal: 0.8, rough: 0.3 });
  if (p.move) for (let i = 0; i < 3; i++) K.cyl({ x: w / 2 + (i - 1) * 24, y: 30, r: 4, h: 14, col: '#ffd25a', glow: 0.8, cast: false });
}
// hazards in the shaft
function frost3VentModel(K, h) {
  K.box({ x: 0, y: 2, w: 40, h: 12, d: 40, col: FC.steelDk, metal: 0.5, rough: 0.4, r: 3 });
  for (let i = -1; i <= 1; i++) K.box({ x: i * 10, y: -9, w: 4, h: 2, d: 34, col: '#1d2440', cast: false });
  const puffs = [], steam = K.group({ dynamic: true }), warn = K.group({ dynamic: true });
  K.into(steam, () => { for (let i = 0; i < 7; i++) puffs.push(K.sphere({ x: 0, y: 0, r: 1, col: '#ffffff', opacity: 0.75, cast: false, ico: 1 })); });
  K.into(warn, () => { for (let i = 0; i < 3; i++) K.sphere({ x: -8 + i * 8, y: -16, r: 3.5, col: '#ffffff', opacity: 0.7, cast: false }); });
  return (t, dt, hz) => {
    steam.visible = !!hz.on; warn.visible = !!hz.warn && !hz.on;
    if (hz.on) puffs.forEach((p, i) => { const k = ((t * 2.4 + i / 7) % 1); p.position.set(Math.sin(i * 3 + t * 8) * 8, 10 + k * 150, Math.cos(i * 2 + t * 5) * 6); p.scale.setScalar(12 + k * 16); p.material.opacity = 0.8 * (1 - k); });
    if (hz.warn) warn.children.forEach((p, i) => { p.position.y = 16 + Math.abs(Math.sin(t * 20 + i)) * 6; });
  };
}
function frost3PendulumModel(K, h) {
  const AX = 470, AY = 300, LEN = 150;
  const arm = K.group({ x: AX, y: AY, z: 0, dynamic: true });
  K.box({ x: AX, y: AY - 6, w: 40, h: 16, d: 40, col: FC.iron, metal: 0.6, rough: 0.35 });
  K.into(arm, () => {
    K.box({ x: 0, y: LEN - 20, w: 6, h: LEN - 24, d: 6, col: FC.brass, metal: 0.8, rough: 0.3 });
    K.sphere({ x: 0, y: 0, r: 8, col: '#8a6a3a', metal: 0.7 });
    K.sphere({ x: 0, y: LEN, r: 24, col: FC.brass, metal: 0.85, rough: 0.25 });
    K.torus({ x: 0, y: LEN, r: 24, t: 3, col: FC.copper, metal: 0.8, rough: 0.3 });
    K.cone({ x: 0, y: LEN + 40, r: 10, h: 18, col: FC.iron, metal: 0.6, rx: Math.PI });
  });
  return (t, dt, hz) => { arm.rotation.z = hz.a; };
}

// ============================================================
// NIMBUS AND THE CONTROL ROOM in 3D
// ============================================================
function frost3NimbusFace(K, kind) {
  return K.picture({ x: 0, y: -210, z: 128, w: 236, h: 116, alpha: true, glow: 1.6, key: 'nimbusFace|' + kind, draw(c, w, h) {
    c.translate(w / 2, h / 2 + 2); const ec = kind === 'happy' ? '#7dffd0' : '#ff9a8a';
    c.shadowColor = ec; c.shadowBlur = 10; c.strokeStyle = ec; c.lineCap = 'round'; c.lineJoin = 'round';
    if (kind === 'happy') { for (const k of [-1, 1]) { c.beginPath(); c.arc(k * 48, -2, 16, Math.PI + 0.2, -0.2); c.lineWidth = 7; c.stroke(); } c.beginPath(); c.arc(0, 14, 30, 0.3, Math.PI - 0.3); c.lineWidth = 6; c.stroke(); }
    else if (kind === 'sneeze') { for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 48 - k * 14, -12); c.lineTo(k * 48 + k * 14, 0); c.lineTo(k * 48 - k * 14, 10); c.lineWidth = 6; c.stroke(); } c.beginPath(); c.ellipse(0, 30, 16, 12, 0, 0, 6.3); c.lineWidth = 5; c.stroke(); }
    else { c.beginPath(); c.moveTo(-26, 34); for (let i = 0; i <= 8; i++) c.lineTo(-26 + i * 6.5, 34 + (i % 2 ? -6 : 4)); c.lineWidth = 5; c.stroke(); }
  } });
}
function frost3NimbusSpiral(K, k) {
  const m = K.picture({ x: k * 48, y: -212, z: 129, w: 44, h: 44, alpha: true, glow: 1.6, key: 'nimbusSpiral', draw(c, w, h) {
    c.translate(w / 2, h / 2); c.shadowColor = '#ff9a8a'; c.shadowBlur = 6; c.strokeStyle = '#ff9a8a'; c.lineWidth = 3.4; c.beginPath(); for (let a = 0; a < 12; a += 0.3) { const r = a * 1.6; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.stroke();
  } });
  m.userData.dynamic = true; return m;
}
function frost3Nimbus(K, a) {
  const root = K.group({ z: -150 }), body = K.group({ parent: root, dynamic: true });
  const brass = { col: FC.brass, metal: 0.75, rough: 0.3 };
  let spirals = [], faces = {}, cheeks = [], arms = [], crystal;
  K.into(root, () => {
    K.box({ x: 0, y: 0, w: 390, h: 60, d: 230, col: '#7a5a3e', tex: 'planks', tile: 60, r: 12 });
    for (const i of [0, 1, 3, 4]) frost3Gear(K, -150 + i * 75, -30, 118, 20, { speed: (i % 2 ? 1 : -1) * 0.9, teeth: 10, d: 8, on: () => true });
    K.box({ x: 0, y: -24, w: 118, h: 28, d: 10, z: 117, ...brass, r: 4 });
    K.picture({ x: 0, y: -38, z: 123, w: 100, h: 22, alpha: true, key: 'nimbusPlate', draw(c, w, h) { c.font = '800 16px Sniglet, Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = FC.ink; c.fillText('NIMBUS', w / 2, h / 2 + 1); } });
  });
  K.into(body, () => {
    K.box({ x: 0, y: -50, w: 340, h: 250, d: 220, col: '#d4e6f4', rough: 0.35, metal: 0.1, r: 60, seg: 4 });
    K.box({ x: 0, y: -50, w: 346, h: 70, d: 226, col: '#b4cde3', rough: 0.4, r: 30, seg: 3 });
    K.box({ x: 0, y: -114, w: 350, h: 16, d: 230, ...brass, r: 6 });
    K.sphere({ x: -90, y: -270, z: 80, r: 50, sx: 1.4, sy: 0.4, sz: 0.5, col: '#ffffff', opacity: 0.35, cast: false });
    // face screen
    K.box({ x: 0, y: -142, w: 262, h: 140, d: 20, z: 106, ...brass, r: 30, seg: 3 });
    K.box({ x: 0, y: -148, w: 244, h: 124, d: 22, z: 108, col: '#1d2a44', rough: 0.2, metal: 0.3, r: 28, seg: 3 });
    faces.sick = frost3NimbusFace(K, 'sick'); faces.sneeze = frost3NimbusFace(K, 'sneeze'); faces.happy = frost3NimbusFace(K, 'happy');
    spirals = [frost3NimbusSpiral(K, -1), frost3NimbusSpiral(K, 1)];
    // cheek lamps
    for (const k of [-1, 1]) { const m = K.sphere({ x: k * 140, y: -210, z: 96, r: 14, col: '#ff7a6a', glow: 1.2, emissive: '#ff5a4a', mat: new THREE.MeshStandardMaterial({ color: '#ff7a6a', emissive: '#ff5a4a', emissiveIntensity: 1.2, roughness: 0.3 }) }); cheeks.push(m); K.torus({ x: k * 140, y: -210, z: 98, r: 15, t: 3, ...brass }); }
    // chimneys
    for (const k of [-1, 1]) { K.cyl({ x: k * 110, y: -280, r: 17, h: 80, col: FC.copper, metal: 0.75, rough: 0.3 }); K.cyl({ x: k * 110, y: -356, r: 23, h: 14, col: '#a86a2a', metal: 0.7, rough: 0.35 }); }
    // fish antenna (Nimbus's own little vane, as in the 2D art)
    K.cyl({ x: 0, y: -298, r: 3, h: 54, col: FC.ink, metal: 0.6 });
    // crystal socket
    K.torus({ x: 0, y: -82, z: 108, r: 24, t: 6, col: '#3a4a6a', metal: 0.6, rough: 0.35 });
    K.cyl({ x: 0, y: -82, z: 104, r: 19, h: 6, col: '#1d2440', rx: Math.PI / 2 }).position.set(0, 82, 106);
    crystal = K.group({ y: -82, z: 116, dynamic: true, when: () => F('frost_crystal_in') });
    K.into(crystal, () => { K.sphere({ x: 0, y: 0, r: 13, sy: 1.5, ico: 0, flat: true, mat: frost3IceGlowMat() }); K.glow({ x: 0, y: 0, r: 60, col: '#9fe8ff', opacity: 0.75, pulse: 3 }); });
    // snow and icicles while it is sick
    const sick = K.group({ when: () => !frost3Clear() });
    K.into(sick, () => { K.box({ x: 0, y: -292, w: 250, h: 22, d: 170, col: FC.snow, r: 10 }); frost3Icicles(K, -160, -60, -106, 112, { len: 20, seed: 2 }); frost3Icicles(K, 60, 160, -106, 112, { len: 20, seed: 5 }); });
    // bellows arms
    for (const k of [-1, 1]) {
      const g = K.group({ x: k * 172, y: -170, z: 0, dynamic: true }); arms.push([g, k]);
      K.into(g, () => { K.box({ x: k * 35, y: 16, w: 70, h: 32, d: 40, ...brass, r: 10 }); for (let i = 0; i < 4; i++) K.box({ x: k * (12 + i * 14), y: 17, w: 3, h: 34, d: 42, col: '#8a6a2a', cast: false }); K.sphere({ x: k * 80, y: 0, r: 20, col: '#d4e6f4', rough: 0.35 }); });
    }
  });
  const vane = frost3FishVane(K, 0, -340, -150, 0.42, { seed: 7 }); root.add(vane); vane.position.set(0, 340, 0);
  // steam puffs (happy) or snow sneezes from the chimneys
  const puffs = [];
  K.into(body, () => { for (let i = 0; i < 8; i++) puffs.push(K.sphere({ x: 0, y: 0, r: 1, col: '#ffffff', opacity: 0.6, cast: false, ico: 1 })); });
  frost3Bake(root);
  return (t, dt, a2) => {
    const happy = frost3Clear(), sn = a2.sneeze || 0;
    body.position.x = Math.sin(t * 50) * sn * 5; body.scale.y = 1 + (sn > 0.3 ? -0.04 : Math.sin(t * 1.4) * 0.008);
    faces.happy.visible = happy; faces.sneeze.visible = !happy && sn > 0.3; faces.sick.visible = !happy && sn <= 0.3;
    for (const [i, s] of spirals.entries()) { s.visible = faces.sick.visible; s.rotation.z = t * 3 * (i ? -1 : 1); }
    for (const [i, m] of cheeks.entries()) { const on = happy || Math.sin(t * 6 + (i ? 1 : -1)) > 0; m.material.color.set(happy ? '#ffd25a' : on ? '#ff7a6a' : '#7a3a4a'); m.material.emissive.set(happy ? '#ffb020' : '#ff5a4a'); m.material.emissiveIntensity = on ? 1.3 : 0.05; }
    for (const [g, k] of arms) g.rotation.z = -k * (0.2 + Math.sin(t * (happy ? 3 : 1.4)) * 0.12);
    puffs.forEach((p, i) => { const k = (t * (happy ? 0.35 : 0.8) + i / 8) % 1, side = i % 2 ? 1 : -1; p.position.set(side * 110 + Math.sin(i * 3 + t) * 10, 370 + k * 90, 0); p.scale.setScalar(10 + k * 18); p.material.opacity = 0.6 * (1 - k); });
  };
}
function frost3ControlSet(K) {
  const sc = this, BZ = -300;
  sc._f3clear = frost3Clear();
  frost3FloorSkin(K, sc);
  // the great window: a real view of the mountains outside
  frost3Backdrop(K, sc, { summit: false, sunX: 760, sunY: 70, forest: 50, gy: 520 });
  K.motes({ kind: 'fall', x1: 100, x2: 1200, y1: -540, y2: 0, z1: -900, z2: -340, n: 260, size: 9, col: '#ffffff', when: () => !frost3Clear() });
  // wall pieces around the window opening (x 200..1100, y 30..230)
  const wall = { col: '#3b4766', tex: 'metal', tile: 110, metal: 0.45, rough: 0.5 };
  K.box({ x: 650, y: 470, w: 1500, h: 240, d: 24, z: BZ, ...wall });
  K.box({ x: 650, y: 30, w: 1500, h: 200, d: 24, z: BZ, ...wall });
  K.box({ x: 50, y: 230, w: 300, h: 200, d: 24, z: BZ, ...wall });
  K.box({ x: 1250, y: 230, w: 300, h: 200, d: 24, z: BZ, ...wall });
  K.box({ x: 650, y: 470, w: 1500, h: 110, d: 26, z: BZ + 4, col: '#34405a', metal: 0.3, rough: 0.6 });
  for (let x = 30; x < 1300; x += 60) K.box({ x, y: 452, w: 50, h: 80, d: 8, z: BZ + 18, col: '#3e4a66', metal: 0.3, rough: 0.6, r: 2 });
  K.box({ x: 650, y: 364, w: 1310, h: 12, d: 34, z: BZ + 16, ...{ col: FC.brass, metal: 0.8, rough: 0.3 } });
  // brass window frame with mullions and a wide sill
  const brass = { col: FC.brass, metal: 0.8, rough: 0.3 };
  K.box({ x: 650, y: 34, w: 930, h: 12, d: 40, z: BZ + 14, ...brass });
  K.box({ x: 650, y: 246, w: 960, h: 18, d: 70, z: BZ + 30, ...brass });
  for (const x of [196, 1104]) K.box({ x, y: 240, w: 14, h: 216, d: 40, z: BZ + 14, ...brass });
  for (const x of [425, 650, 875]) K.box({ x, y: 234, w: 10, h: 206, d: 20, z: BZ + 6, ...brass });
  K.box({ x: 650, y: 132, w: 900, h: 6, d: 12, z: BZ + 4, ...brass });
  K.picture({ x: 650, y: 130, z: BZ + 2, w: 900, h: 200, basic: true, alpha: true, key: 'frostGlassSheen', draw(c, w, h) { const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, 'rgba(255,255,255,.10)'); g.addColorStop(0.3, 'rgba(255,255,255,0)'); g.addColorStop(0.55, 'rgba(255,255,255,.06)'); g.addColorStop(0.62, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); } }).material.depthWrite = false;
  // sill clutter: potted fern, teapot, brass telescope
  K.lathe({ x: 237, y: 238, z: BZ + 40, pts: [[0, 0], [13, 0], [16, -22], [0, -22]], col: '#c8694a', seg: 14 });
  for (let i = 0; i < 7; i++) { const l = K.sphere({ x: 0, y: 0, r: 16, sx: 0.25, sy: 1, sz: 0.1, col: '#4fb06a' }); l.position.set(237 + Math.sin(-1.2 + i * 0.4) * 14, -(214 - Math.cos(-1.2 + i * 0.4) * 14), BZ + 40); l.rotation.z = 1.2 - i * 0.4; }
  K.sphere({ x: 1060, y: 226, z: BZ + 40, r: 14, sy: 0.8, col: '#7a5ac8', rough: 0.3 });
  const scope = K.cyl({ x: 0, y: 0, r: 6, rt: 4, h: 46, col: FC.brass, metal: 0.85, rough: 0.25 }); scope.position.set(1000, -226, BZ + 40); scope.rotation.z = Math.PI / 2 + 0.3;
  // map, barograph, indicator bank
  K.box({ x: 100, y: 172, w: 144, h: 114, d: 8, z: BZ + 16, ...brass });
  K.picture({ x: 100, y: 115, z: BZ + 21, w: 126, h: 96, key: 'frostSkyRoutes', draw(c, w, h) { c.fillStyle = '#bfe0f4'; c.fillRect(0, 0, w, h); c.font = '800 9px Sniglet, Nunito'; c.textAlign = 'center'; c.fillStyle = FC.ink; c.fillText('SKY ROUTES', w / 2, 10); c.setLineDash([3, 4]); c.strokeStyle = 'rgba(90,60,40,.7)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(22, 72); c.lineTo(52, 32); c.lineTo(88, 52); c.lineTo(102, 18); c.stroke(); c.setLineDash([]); for (const [ix, iy, col] of [[22, 72, '#7dc46a'], [52, 32, '#e9c98a'], [88, 52, '#9fd2f8'], [102, 18, '#d9a6e8'], [32, 28, '#ffd25a']]) { c.beginPath(); c.ellipse(ix, iy, 12, 7, 0, 0, 6.3); c.fillStyle = col; c.fill(); c.strokeStyle = FC.ink; c.lineWidth = 1.2; c.stroke(); } } });
  K.box({ x: 100, y: 312, w: 140, h: 110, d: 14, z: BZ + 16, col: FC.steelDk, metal: 0.5, rough: 0.4, r: 6 });
  K.picture({ x: 100, y: 244, z: BZ + 24, w: 116, h: 60, glow: 0.4, key: 'frostBaro', draw(c, w, h) { c.fillStyle = '#fff8ea'; c.fillRect(0, 0, w, h); c.strokeStyle = '#4a7bd8'; c.lineWidth = 1.5; c.beginPath(); for (let x = 0; x < w; x += 3) c.lineTo(x, h / 2 + Math.sin(x * 0.09) * 14 + Math.sin(x * 0.3) * 3); c.stroke(); } });
  frost3Plaque(K, 100, 292, BZ + 24, 90, 16, 'BAROGRAPH', { col: FC.steelDk, ink: '#fff3d6', tex: null, d: 2 });
  K.box({ x: 1155, y: 322, w: 32, h: 264, d: 16, z: BZ + 16, col: '#2a3352', metal: 0.5, r: 4 });
  const leds = [];
  for (let i = 0; i < 10; i++) { const m = new THREE.Mesh(M3.geo('sph16', () => new THREE.SphereGeometry(1, 16, 11)), new THREE.MeshStandardMaterial({ color: '#1d2440', emissive: ['#7dffb0', '#ffd25a', '#ff7a6a'][i % 3], emissiveIntensity: 0, roughness: 0.3 })); m.scale.setScalar(5.5); m.position.set(1155, -(76 + i * 24), BZ + 26); m.userData.dynamic = true; K.add(m); leds.push(m); }
  K.anim((t) => leds.forEach((m, i) => { m.material.emissiveIntensity = Math.sin(t * (2 + i * 0.7) + i) > (frost3Clear() ? -0.5 : 0.2) ? 2.2 : 0; }));
  // lamps
  for (const lx of [330, 760]) { K.cyl({ x: lx, y: 22, r: 1.4, h: 30, z: -120, col: FC.ink }); frost3CagedLamp(K, lx, 30, -120, { light: true, int: 1.5, dist: 560 }); }
  K.light({ x: 650, y: 140, z: -200, col: frost3Clear() ? '#fff2d0' : '#9fb8ff', int: 1.0, dist: 700 });
  // the tuning console
  K.box({ x: 1015, y: 460, w: 150, h: 128, d: 90, z: -60, col: '#5c6984', metal: 0.5, rough: 0.4, r: 8, tex: 'metal', tile: 60 });
  const top = K.box({ x: 0, y: 0, w: 170, h: 14, d: 100, col: '#7c8aa8', metal: 0.5, rough: 0.35, r: 4 }); top.position.set(1015, -330, -60); top.rotation.x = 0.25;
  for (const st of ['none', 'tune', 'clear']) {
    const m = K.picture({ x: 1015, y: 368, z: -14, w: 124, h: 52, glow: 1.4, key: 'frostConsole|' + st, draw(c, w, h) {
      c.fillStyle = st === 'clear' ? '#1d4a3a' : '#1d2a44'; c.fillRect(0, 0, w, h); c.strokeStyle = st === 'clear' ? 'rgba(125,255,176,.6)' : 'rgba(255,154,138,.5)'; c.lineWidth = 1.5; c.beginPath(); for (let x = 0; x < w; x += 4) c.lineTo(x, 40 + Math.sin(x * 0.15) * (st === 'clear' ? 3 : 7)); c.stroke();
      c.fillStyle = st === 'clear' ? '#7dffb0' : '#ff9a8a'; c.font = '800 13px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(st === 'clear' ? 'PERFECT DAY' : st === 'tune' ? 'TUNE ME' : 'NO CRYSTAL', w / 2, 16);
    } });
    m.userData.dynamic = true; K.when(m, () => (frost3Clear() ? 'clear' : F('frost_crystal_in') ? 'tune' : 'none') === st);
  }
  for (let i = 0; i < 3; i++) { K.cyl({ x: 975 + i * 40, y: 424, z: -10, r: 12, h: 10, col: ['#e8524a', '#ffd25a', '#ff6fae'][i], rx: Math.PI / 2 }).position.set(975 + i * 40, -424, -12); K.box({ x: 975 + i * 40, y: 424, z: -4, w: 3, h: 10, d: 4, col: FC.ink }); }
  // cable bundles to Nimbus
  for (const [col, dz] of [[FC.red, 0], ['#4a7bd8', 10], ['#ffd25a', 20]]) K.rope({ pts: [[950, 440, -60 + dz], [890, 462, -40 + dz], [820, 456, -80 + dz], [790, 420, -110 + dz]], r: 4, col });
  // roof hatch ladder and the ceiling hatch
  for (const k of [-14, 14]) K.cyl({ x: 1200 + k, y: 460, r: 3, h: 470, z: -40, col: FC.steel, metal: 0.7, rough: 0.3 });
  for (let y = 20; y < 460; y += 26) K.cyl({ x: 0, y: 0, r: 2.4, h: 30, col: FC.steel, metal: 0.7, rz: Math.PI / 2 }).position.set(1200, -y, -40);
  K.box({ x: 1200, y: 8, w: 70, h: 16, d: 70, z: -40, col: '#5c6984', metal: 0.5, r: 3 });
  frost3Plaque(K, 1200, 250, -30, 48, 18, 'ROOF', { col: '#ffd25a', ink: FC.ink, tex: null, d: 3 });
  frost3Door(K, 70, 460, BZ + 30);
  K.cyl({ x: 120, y: 460, r: 4, h: 70, z: -60, col: FC.ink });
  frost3Plaque(K, 120, 398, -56, 76, 28, '↓ Shaft', { col: '#cfe0ff', ink: FC.ink, tex: null });
  frost3Stripes(K, 0, 160, 460, -40, 70); frost3Stripes(K, 1150, 1300, 460, -40, 70);
  // the glow of a fixed sky
  K.glow({ x: 650, y: 130, z: BZ - 20, r: 520, col: '#fff6d2', opacity: 0.35 }).userData.dynamic = true;
  frost3FixConds();
}

// ============================================================
// THE ROOF in 3D — four chimneys, four golden fish vanes, the boss fight
// ============================================================
function frost3ValveModel(i) {
  return (K, a) => {
    const v = frostValves[i], root = K.group({ z: -24 });
    let wheel, bar, ring, steam, puffs = [];
    K.into(root, () => {
      K.box({ x: 0, y: 0, w: 56, h: 40, d: 56, col: '#8a8f9e', metal: 0.5, rough: 0.4, r: 6 });
      K.cyl({ x: 0, y: -36, r: 13, h: 76, col: FC.copper, metal: 0.75, rough: 0.3 });
      K.cyl({ x: 0, y: -108, r: 22, h: 18, col: '#8a5a2a', metal: 0.7, rough: 0.35 });
      K.cyl({ x: 0, y: -70, r: 16, h: 8, col: FC.brass, metal: 0.8, rough: 0.3 });
      wheel = K.group({ x: -40, y: -24, z: 18, dynamic: true });
      K.into(wheel, () => { K.torus({ x: 0, y: 0, r: 16, t: 3.2, col: FC.red, metal: 0.3, rough: 0.4 }); for (let k = 0; k < 4; k++) K.box({ x: 0, y: 1, w: 3, h: 30, d: 3, col: FC.red, rz: k * Math.PI / 4 }); K.sphere({ x: 0, y: 0, r: 4, col: FC.brass, metal: 0.8 }); });
      K.box({ x: 32, y: -4, w: 12, h: 34, d: 10, z: 20, col: '#1d2440', r: 2 });
      bar = K.box({ x: 32, y: -6, w: 7, h: 1, d: 12, z: 20, col: '#7dffb0', glow: 1.4, emissive: '#7dffb0', mat: new THREE.MeshStandardMaterial({ color: '#7dffb0', emissive: '#7dffb0', emissiveIntensity: 1.4 }) });
      bar.userData.dynamic = true;
      ring = K.group({ dynamic: true });
      K.into(ring, () => { const m = K.cyl({ x: 0, y: 1, r: 60, h: 1, col: '#ffd25a', opacity: 0.45, glow: 1.5, cast: false }); m.material.depthWrite = false; });
      steam = K.group({ dynamic: true });
      K.into(steam, () => { for (let k = 0; k < 10; k++) puffs.push(K.sphere({ x: 0, y: 0, r: 1, col: '#ffffff', opacity: 0.8, cast: false, ico: 1 })); });
    });
    frost3Bake(root);
    return (t) => {
      const B = frostBoss, target = (B.state === 'hover' || B.state === 'dive') && B.vi === i && (!F('frost_boss') || frostRematch);
      wheel.rotation.z = v.fire > 0 ? t * 12 : 0;
      const pr = 1 - v.cool / 2.2; bar.scale.y = Math.max(0.01, 28 * pr); bar.position.y = 6 + 14 * pr; bar.material.color.set(pr >= 1 ? '#7dffb0' : '#ffd25a'); bar.material.emissive.set(pr >= 1 ? '#7dffb0' : '#ffd25a');
      ring.visible = target; if (target) ring.children[0].material.opacity = 0.35 + Math.sin(t * 12) * 0.25;
      steam.visible = v.fire > 0;
      if (v.fire > 0) puffs.forEach((p, k) => { const kk = (t * 3 + k / 10) % 1; p.position.set(Math.sin(k * 2.3 + t * 9) * 14, 126 + kk * 220, Math.cos(k * 1.7 + t * 7) * 10); p.scale.setScalar(14 + kk * 20); p.material.opacity = 0.9 * (1 - kk * 0.7); });
    };
  };
}
function frost3RoofSet(K) {
  const sc = this;
  frost3Backdrop(K, sc, { summit: false, sunX: 900, sunY: 70, forest: 0, gy: 720, clouds: 9 });
  // a sea of clouds far below the summit
  for (let i = 0; i < 12; i++) frost3Cloud(K, { x: -1500 + i * 420 + M3.hsh(i * 3) * 200, y: 640 + M3.hsh(i) * 60, z: -1400 - M3.hsh(i * 7) * 900, s: 3 + M3.hsh(i * 5) * 2, col: frost3Clear() ? '#ffffff' : '#a9b6dc', shade: frost3Clear() ? '#dbe6f6' : '#7f8fbe', drift: 6, span: 3000 });
  frost3Weather(K, sc, { n: 320, glitter: false });
  frost3FloorSkin(K, sc, { col: '#6a7690' });
  // parapet wall, rail and copper pipe along the back of the roof
  K.box({ x: 750, y: 470, w: 1700, h: 90, d: 60, z: -150, col: '#4e5a78', tex: 'metal', tile: 100, metal: 0.4, rough: 0.5 });
  frost3Cap(K, 750, 380, -150, 1700, 60, { h: 12 });
  frost3Icicles(K, -100, 1600, 392, -118, { len: 22, step: 16, seed: 9 });
  for (let x = -90; x < 1600; x += 60) K.box({ x, y: 380, w: 7, h: 60, d: 7, z: -128, col: '#8392ae', metal: 0.6, rough: 0.4 });
  K.box({ x: 750, y: 324, w: 1700, h: 7, d: 7, z: -128, col: '#8392ae', metal: 0.6, rough: 0.4 });
  frost3PipeH(K, -100, 1600, 372, -110, 8, FC.copper);
  // four stone chimneys, each with one golden fish vane (the dial puzzle counts them)
  for (const x of [250, 590, 930, 1300]) {
    const z = x === 1300 ? -52 : -70;
    K.box({ x, y: 462, w: 60, h: 162, d: 70, z, col: '#8a7a9a', tex: 'stone', tile: 50 });
    K.box({ x, y: 306, w: 74, h: 14, d: 84, z, col: '#6a5a7a', r: 3 });
    frost3Cap(K, x, 292, z, 70, 80, { h: 9, over: 4 });
    frost3Icicles(K, x - 36, x + 36, 306, z + 44, { len: 16, seed: x });
    frost3FishVane(K, x, 292, z, 0.95, { seed: x });
    frost3Smoke(K, x + 20, 285, z, { h: 160, n: 10, size: 26, col: '#e6ecf8' });
  }
  // the brass observatory dome over Nimbus
  const dome = new THREE.Mesh(M3.geo('frostDome120', () => new THREE.SphereGeometry(120, 40, 14, 0, Math.PI * 2, 0, Math.PI / 2)), M3.std(FC.brass, { metal: 0.8, rough: 0.28 }));
  dome.position.set(760, -460, -170); dome.castShadow = dome.receiveShadow = true; K.add(dome);
  for (let a = 0; a < 8; a++) { const t = K.torus({ x: 760, y: 460, z: -170, r: 121, t: 2.5, arc: Math.PI, col: '#8a6a2a', metal: 0.7, rough: 0.4 }); t.rotation.y = a / 8 * Math.PI; }
  K.sphere({ x: 760, y: 345, z: -170, r: 70, sx: 1.2, sy: 0.25, col: FC.snow, cast: false });
  K.torus({ x: 760, y: 400, z: -58, r: 17, t: 4, col: FC.brass, metal: 0.8, rough: 0.3 });
  K.cyl({ x: 760, y: 400, z: -60, r: 13, h: 3, col: frost3Clear() ? '#bfe6ff' : '#ffd77a', glow: 1.6, rx: Math.PI / 2, cast: false }).position.set(760, -400, -60);
  // vent box (the step up to the east chimney) and the hatch
  K.box({ x: 1210, y: 460, w: 60, h: 80, d: 80, z: -50, col: '#7c8aa8', metal: 0.5, rough: 0.4, r: 4 });
  for (let i = 0; i < 3; i++) K.box({ x: 1210, y: 416 - i * 16 + 7, w: 44, h: 7, d: 4, z: -9, col: '#4a5672', cast: false });
  K.box({ x: 110, y: 462, w: 84, h: 32, d: 70, z: -40, col: '#5c6984', metal: 0.5, r: 4 });
  K.box({ x: 110, y: 432, w: 64, h: 22, d: 54, z: -40, col: '#8392ae', metal: 0.5, r: 4 });
  // lamp posts with lanterns
  for (const x of [540, 990]) { K.cyl({ x, y: 460, r: 5, h: 120, z: -60, col: FC.ink, metal: 0.5 }); K.box({ x: x + 16, y: 344, w: 34, h: 5, d: 5, z: -60, col: FC.ink }); frost3Lantern(K, x + 30, 348, -60, { light: true, int: 1.3, dist: 360 }); }
  // the roof freezes over in the last phase of the fight
  const ice = K.group({ dynamic: true, when: () => SCENES.frost_roof.grounds[0][3] === 'ice' });
  K.into(ice, () => { for (let x = 60; x < 1500; x += 200) { const m = K.cyl({ x: x + 60, y: 461, r: 80, h: 3, z: 40, col: '#d2f5ff', rough: 0.05, metal: 0.2, glow: 0.3, emissive: '#9fdcff', cast: false }); m.scale.z = 0.5; } });
  frost3Drift(K, -200, 1700, 460, 260, { r: 26, gap: 130, sy: 0.4, dz: 30, sink: 0.6 });
  frost3FixConds();
}
// Flurry the boss, driven from frostBoss each frame
function frost3RoofTick(t, dt, K) {
  const sc = SCENES.frost_roof;
  if (!sc._f3boss || sc._f3boss.root.parent !== R3.root) {
    const g = new THREE.Group(); let u; K.into(g, () => { u = frost3Flurry(K, { mood: () => sc._f3mood, crystal: () => frostBoss.state !== 'beaten' }); });
    const shadow = new THREE.Mesh(M3.geo('frostShadowDisc', () => new THREE.CircleGeometry(1, 24)), new THREE.MeshBasicMaterial({ color: '#141e3c', transparent: true, opacity: 0.3, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2; R3.root.add(g); R3.root.add(shadow);
    sc._f3boss = { root: g, u, shadow };
  }
  const B = frostBoss, show = (!F('frost_boss') || frostRematch) && B.state !== 'idle', o = sc._f3boss;
  o.root.visible = o.shadow.visible = show;
  if (!show) return;
  sc._f3mood = B.state === 'hurt' ? 'hurt' : B.state === 'beaten' ? 'sad' : 'smug';
  o.root.position.set(B.x, -B.y, 30);
  o.u(t, dt, P.x < B.x ? -1 : 1);
  o.shadow.position.set(B.x, -459, 30); o.shadow.scale.set(30, 12, 1); o.shadow.material.opacity = B.state === 'hover' ? 0.35 : 0.18;
}
function frost3RoofHud(c) {
  const B = frostBoss;
  if ((F('frost_boss') && !frostRematch) || B.state === 'idle') return;
  c.save(); c.translate(cam.x + W / 2 - 60, cam.y + 92); frostText(c, 'FLURRY', 60, -14, 14, '#fff3d6');
  for (let i = 0; i < 3; i++) { c.fillStyle = i < B.hp ? '#bfefff' : 'rgba(255,255,255,.2)'; star(c, 20 + i * 40, 10, 14, 6); c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); }
  c.restore();
}

// ---------- wiring for the shaft, control room and roof ----------
(function frost3WireTop() {
  const shaft = SCENES.frost_shaft;
  Object.assign(shaft, { floorZ: [-300, 140], set3d: frost3ShaftSet, env3d: { sky: ['#0e1428', '#1a2238'], fog: ['#141c34', 1400, 6000], sun: ['#ffd8a8', 0.7, [-0.4, 0.7, 0.6]], hemi: ['#8a9cd8', '#3a3048', 0.95], env: 0.5, exposure: 1.05, bloom: [0.6, 0.6, 0.8] } });
  const hz = shaft.hazards;
  shaft.hazards = () => { const list = hz(); list[0].model3d = frost3Hz(frost3VentModel); list[1].model3d = frost3Hz(frost3VentModel); list[2].model3d = frost3Hz(frost3PendulumModel); return list; };
  for (const p of shaft.plats) p.model3d = frost3Catwalk;
  const ctrl = SCENES.frost_control;
  Object.assign(ctrl, { floorZ: [-300, 140], set3d: frost3ControlSet,
    // the storm rolls back during the finale: rebuild once so the window, sky and light change
    tick3d() { if (frost3Clear() !== this._f3clear) { this._f3clear = frost3Clear(); R3.sid = null; } }, env3d: { hemi: ['#9fb2ea', '#3a3858', 1.0], sun: ['#ffe0b8', 1.1, [-0.3, 0.7, 0.65]], exposure: 1.02 } });
  frost3Actor('frost_control', 'Nimbus').model3d = frost3Nimbus;
  frost3Actor('frost_control', 'Flurry').model3d = (K, a) => { const u = frost3Flurry(K, { mood: () => (frost3Clear() ? 'happy' : 'sad'), scarf: () => frost3Clear() }); return (t, dt, a2) => u(t, dt, a2.facing); };
  const roof = SCENES.frost_roof;
  Object.assign(roof, { floorZ: [-200, 330], set3d: frost3RoofSet, tick3d: frost3RoofTick, over2d: frost3RoofHud });
  frost3NoFx(roof);
  for (let i = 0; i < 3; i++) frost3Actor('frost_roof', ['West Valve', 'Middle Valve', 'East Valve'][i]).model3d = frost3ValveModel(i);
  roof.plats[0].model3d = (K, p) => { K.box({ x: p.w / 2, y: 10, w: p.w + 4, h: 10, d: 100, z: -40, col: '#9aa6bc', metal: 0.5, rough: 0.4, tex: 'metal', tile: 50 }); frost3Cap(K, p.w / 2, 0, -40, p.w, 100, { h: 6, over: 2 }); };
  roof.plats[1].model3d = (K, p) => { K.box({ x: p.w / 2, y: 8, w: p.w, h: 8, d: 60, z: 6, col: '#7c8aa8', metal: 0.6, rough: 0.35, tex: 'metal', tile: 40 }); for (const x of [8, p.w - 8]) K.box({ x, y: 30, w: 5, h: 22, d: 5, z: 30, col: FC.ink, metal: 0.6, rz: 0.5 * (x < p.w / 2 ? -1 : 1) }); };
})();

// ---------- wiring: hook the 3D sets and models onto the scenes ----------
(function frost3Wire() {
  const none = () => {};
  const flurryActor = (mood, scarf) => (K, a) => { const u = frost3Flurry(K, { mood, scarf }); return (t, dt, a2) => u(t, dt, a2.facing); };
  // Base Camp
  const camp = SCENES.frost_camp;
  Object.assign(camp, { floorZ: [-700, 330], set3d: frost3CampSet });
  frost3NoFx(camp);
  frost3Actor('frost_camp', 'The Kitefish').model3d = frost3Kitefish;
  frost3Actor('frost_camp', 'Sir Frostington').model3d = frost3Snowman;
  frost3Actor('frost_camp', 'Courier Pebble').model3d = (K, a) => frost3Penguin(K, a, { cap: '#4a7bd8', bag: true });
  frost3Actor('frost_camp', 'Butterhorn').model3d = frost3Yak;
  frost3Actor('frost_camp', 'Flurry').model3d = flurryActor(() => 'happy', () => true);
  camp.crates[0].model3d = frost3HayBale;
  for (const i of [2, 3, 4]) camp.plats[i].model3d = none;
})();

// ============================================================
// FROSTGEAR PEAK v3 — CABIN ZERO
// A blizzard knocks the Kitefish out of the sky. A friendly "visiting
// scientist" keeps offering to help. Flurry the snow imp is caught on the
// roof and spills the beans: Professor Sleet put him up to it. Sleet jams
// the crystal in backwards, Nimbus sneezes an avalanche, and you earn the
// Gust Glide to climb back up and beat Sleet in the Storm Core.
// Acts: 1 Whiteout · 2 Up the Mountain · 3 Avalanche! · 4 Into the Storm
// ============================================================
FROST_LOOK.sleet = { skin: '#efd9c6', hair: 'spiky', hairColor: '#aab4c8', hat: 'goggles', hatColor: '#5a6274', shirt: '#5a6274', pattern: 'stripe', extra: 'labcoat', extraColor: '#f4f6fb', pants: '#2a2838', shoes: '#2a2030', glasses: 'monocle', mustache: '#aab4c8', body: 'tall', eyes: 'sleepy' };
FROST_LOOK.sleetHotel = { ...FROST_LOOK.sleet, extra: 'cape', extraColor: '#3a4256', scarf: '#c9a24a', shirt: '#5a6274', pattern: 'stripe', hatColor: '#c9a24a' };
const frostJumpHeld = () => !!(keys.Space || keys.ArrowUp || keys.KeyW || (typeof pointerHeld !== 'undefined' && pointerHeld));
const frostGlideOn = () => typeof hasPower === 'function' && hasPower('frost_glide');

Object.assign(ISLANDS.frost, {
  start: 'frost_crash', spawn: { x: 380, y: 460 }, map: { x: 760, y: 405 }, secrets: 13,
  tag: 'The lift operator swears there’s only one gondola. Who called from the other one?',
  intro: 'A voice cuts through the static on your way to Frostgear Peak. “Cabin Zero calling. Does anybody see us?” A small cloud winds up a very large snowball. There’s just time to duck.',
  goal: frostGoal3, objective: frostObjective, encore: () => frostRescuePuzzle(), quests: frostQuests3, bonus: frostBonus3,
});
// Once Sleet has set the avalanche off, it has to be outrun before anything else. Landing on the island, loading a save
// or walking into any other Frostgear scene in that state goes straight back to the top of the run (see frostWrapEnter).
const frostAvaPending = () => F('frost_twist') && !F('frost_avalanche');
Object.defineProperty(ISLANDS.frost, 'start', { configurable: true, enumerable: true, get() { return frostAvaPending() ? 'frost_avalanche' : 'frost_crash'; } });
Object.defineProperty(ISLANDS.frost, 'spawn', { configurable: true, enumerable: true, get() { return frostAvaPending() ? { x: 160, y: 300 } : { x: 380, y: 460 }; } });
let frostAvaSending = false;
function frostAvaSend() {
  if (frostAvaSending) return; frostAvaSending = true;
  (function go() {
    if (!frostAvaPending() || mode !== 'play' || !scene || scene.island !== 'frost' || scene.id === 'frost_avalanche') { frostAvaSending = false; return; }
    if (fade.dir || dlg || cutActive() || modalOpen()) { storyLater(0.1, go); return; }
    frostAvaSending = false; toast('The avalanche is still coming. RUN!'); goScene('frost_avalanche', { x: 160, y: 300 });
  })();
}

// The Sun Hotel sews a brass sunburst onto every uniform.
function frostSun(c, x, y, r) {
  c.save(); c.translate(x, y);
  c.beginPath();
  for (let i = 0; i < 18; i++) {
    const a = i * Math.PI / 9, d = i % 2 ? r * .53 : r;
    c.lineTo(d * Math.sin(a), -d * Math.cos(a));
  }
  c.closePath(); fs(c, '#febf56', Math.max(1, r * .06), '#78402d');
  circ(c, 0, 0, r * .38); fs(c, '#fff1a0', Math.max(1, r * .045), '#884423'); c.restore();
}
function frostBadgeNote() {
  openNote({ title: 'Flurry’s “shiny badge”', style: 'paper', w: 440, h: 200, text: 'A little brass badge. Stamped into it: the nine-pointed sun of the Sun Hotel. Flurry is very proud of it.', draw(c, w, h, t) {
    c.fillStyle = '#2a3352'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 30; i++) { c.fillStyle = 'rgba(255,255,255,.4)'; circ(c, frostMod(hash(i) * w + t * 20, w), frostMod(hash(i + 3) * h + t * 30, h), 1.5); c.fill(); }
    c.save(); c.translate(w / 2, h / 2); c.rotate(Math.sin(t) * 0.1); frostSun(c, 0, 0, 62); c.restore();
  } });
}
function frostPatchNote() {
  openNote({ title: 'Professor Sleet’s coat', style: 'paper', w: 440, h: 210, text: 'A neat grey patch is sewn onto his lab coat. Something round is hidden underneath. At one corner, a few brass threads peek out in a pointed ray.', draw(c, w, h) {
    c.fillStyle = '#eef1f8'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(60,70,100,.15)'; for (let x = 0; x < w; x += 10) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    c.save(); c.beginPath(); c.rect(w / 2 - 70, h / 2 - 60, 140, 120); c.clip(); frostSun(c, w / 2 + 64, h / 2 - 56, 46); c.restore();
    rr(c, w / 2 - 66, h / 2 - 56, 120, 104, 6); fs(c, '#8a93a8', 3);
    c.setLineDash([6, 6]); c.lineWidth = 2; c.strokeStyle = '#3a3350'; rr(c, w / 2 - 60, h / 2 - 50, 108, 92, 4); c.stroke(); c.setLineDash([]);
    c.strokeStyle = '#c9a24a'; c.lineWidth = 3; c.beginPath(); c.arc(w / 2 + 58, h / 2 - 50, 10, Math.PI * 0.2, Math.PI * 1.1); c.stroke();
  } });
}

// ---------- migration + replay ----------
function frostMigrate() {
  if (!S || F('frost_v3')) return;
  const old = Object.keys(S.flags).some((k) => k.startsWith('frost_') && k !== 'frost_seen') || S.stamps.includes('frost');
  S.flags.frost_v3 = true; saveGame();
  if (!old) return;
  if (F('frost_clear') || S.stamps.includes('frost')) {
    S.flags.frost_oldclear = true; saveGame();
    setTimeout(() => { if (!dlg && mode === 'play') frostReplayOffer(); }, 1200);
    return;
  }
  // a story in progress keeps going; only the old roof ending is replayed
  for (const k of ['frost_hook', 'frost_dig1', 'frost_dig2', 'frost_met_sleet']) S.flags[k] = true;
  if (F('frost_boss')) { for (const k of ['frost_boss', 'frost_crystal_in', 'frost_roof_seen', 'frost_tuned']) delete S.flags[k]; take('frost_crystal'); }
  saveGame();
}
function frostReplayOffer() {
  say([[null, 'Frostgear Peak has a brand-new story: a crash landing, a suspicious scientist, an avalanche, and a new power to earn!'],
    { choices: [
      ['Play the new story!', [[null, 'Your coins, secrets and badges stay. Everything else on Frostgear Peak starts fresh.'], () => frostReplayReset()]],
      ['Maybe later.', [[null, 'Read the glowing story sign at Base Camp whenever you’re ready.']]],
    ] }]);
}
function frostReplayReset() {
  for (const k of Object.keys(S.flags)) if ((k.startsWith('frost_') && k !== 'frost_seen') || k.startsWith('zone_frost_')) delete S.flags[k];
  S.inv = S.inv.filter((id) => !id.startsWith('frost_'));
  for (const k of Object.keys(S.collected)) if (k.startsWith('frost_') && !k.startsWith('frost_c_') && !k.startsWith('frost_flake') && k !== 'frost_file2pick') delete S.collected[k];
  for (const k of Object.keys(S.objs)) if (k.startsWith('frost_')) delete S.objs[k];
  S.flags.frost_v3 = true; S.flags.frost_replay = true; saveGame();
  frostBossReset(); frostHook.ph = null; stopChase(); bossBar(null);
  goScene('frost_crash', { x: 380, y: 460 });
}
function frostWrapEnter() {
  for (const id in SCENES) {
    const sc = SCENES[id]; if (sc.island !== 'frost' || sc._f3mig) continue; sc._f3mig = true;
    const o = sc.onEnter; sc.onEnter = function () {
      frostMigrate();
      if (id !== 'frost_avalanche' && frostAvaPending()) { if (id === 'frost_roof') { frostTwistOn = 0; frostBoss.state = 'idle'; } frostAvaSend(); return; }
      if (o) o.call(this);
    };
  }
}

// ---------- checkpoints, updrafts, shouts ----------
function frostCheckpoint(sc, x, y) { sc._cp = { x, y }; lastEntry = { x, y }; }
function frostCheckpointRespawn(sc, msg) {
  if (fade.dir) return;
  const cp = sc._cp || lastEntry; sfx('hurt'); flash('#eaf6ff', 0.6);
  startFade(() => {
    P.x = cp.x; P.y = cp.y; P.vx = 0; P.vy = 0; P.climb = null; P.target = null; P.onGround = false; P.hurtT = 0; snapCamera();
    if (STORY.chase) { STORY.chase.x = cp.x - STORY.chase.dir * (STORY.chase.gap || 520); STORY.chase.t = 0; }
  });
  if (msg) toast(msg);
}
// rising air: lifts a gliding player (Gust Glide + jump held) between x1..x2, up to y = top
function frostUpdrafts(dt, cols) {
  for (const u of cols) u.lifting = false;
  if (!P.mods || !P.mods.glide || P.onGround || P.climb || !frostJumpHeld()) return null;
  for (const u of cols) {
    if (u.on && !u.on()) continue;
    if (P.x > u.x1 && P.x < u.x2 && P.y > u.top && P.y < u.bot + 60) {
      P.vy += (-(u.lift || 400) - P.vy) * Math.min(1, dt * 12); u.lifting = true;
      if (!F('frost_rode_updraft')) { setF('frost_rode_updraft'); snapPhoto('Gliding on thin air', 'frost_p_glide'); }
      return u;
    }
  }
  return null;
}
function frostDrawUpdraft2D(c, u) {
  if (u.on && !u.on()) return;
  const h = u.bot - u.top, cx = (u.x1 + u.x2) / 2, w = u.x2 - u.x1;
  const g = c.createLinearGradient(0, u.top, 0, u.bot); g.addColorStop(0, 'rgba(255,220,170,0)'); g.addColorStop(1, 'rgba(255,200,150,.22)');
  c.fillStyle = g; c.fillRect(u.x1, u.top, w, h);
  c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2.5;
  for (let i = 0; i < 8; i++) { const k = frostMod(T * 0.6 + i / 8, 1), y = u.bot - k * h, x = cx + Math.sin(T * 3 + i * 2) * w * 0.3; c.globalAlpha = Math.sin(k * Math.PI); c.beginPath(); c.moveTo(x - 8, y + 16); c.quadraticCurveTo(x, y, x + 8, y + 16); c.stroke(); }
  c.globalAlpha = 1;
}
const frostShoutS = { text: '', t: 0, x: 0, y: 0 };
function frostShout(text, secs = 2.2) { frostShoutS.text = text; frostShoutS.t = secs; sfx('blip'); }
function frostShoutDraw(c, x, y) {
  if (frostShoutS.t <= 0) return;
  const a = Math.min(1, frostShoutS.t * 3);
  c.save(); c.globalAlpha = a; c.font = '800 18px Sniglet, Nunito, sans-serif'; const tw = c.measureText(frostShoutS.text).width + 26;
  rr(c, x - tw / 2, y - 40, tw, 34, 14); fs(c, '#fffdf6', 3);
  c.beginPath(); c.moveTo(x - 8, y - 7); c.lineTo(x, y + 6); c.lineTo(x + 8, y - 7); c.closePath(); fs(c, '#fffdf6'); c.lineWidth = 3; c.strokeStyle = INK; c.beginPath(); c.moveTo(x - 8, y - 6); c.lineTo(x, y + 6); c.lineTo(x + 8, y - 6); c.stroke();
  c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(frostShoutS.text, x, y - 23); c.restore();
}

// ---------- Flurry as a sidekick (after the twist) ----------
function frostBuddyHint() {
  const g = frostGoal3();
  return rnd([
    'Tip from your fluffy friend: ' + g,
    'I used to think snow was the best thing ever. Now it’s second. Friends are first. Then snow. Then marshmallows.',
    'When I find Sleet I’m going to give him the WORST brain-freeze. A polite one. But the worst.',
    'Hold jump while you’re falling! The Glide catches the air. And rising warm air pushes you UP!',
    'Real snowflakes have six arms. Sleet’s fake overload snow has eight. EIGHT! Disgusting.',
  ]);
}
function frostBuddy(extra = {}) {
  return Object.assign({ name: 'Flurry', x: 100, y: 300, w: 70, h: 90, voice: 1.6, facing: 1, buddy: true,
    cond: () => F('frost_avalanche') && !F('frost_clear'),
    update(dt, a) { const tx = P.x - P.facing * 70, ty = P.y - 112 + Math.sin(T * 2.4) * 8; a.x += (tx - a.x) * Math.min(1, dt * 2.6); a.y += (ty - a.y) * Math.min(1, dt * 3.2); a.facing = P.x > a.x ? 1 : -1; },
    draw: (c, t, a) => frostFlurry(c, t, { mood: 'happy', face: a.facing }),
    talk() { say([['Flurry', frostBuddyHint()]]); } }, extra);
}

// ============================================================
// ACT 1 — THE CRASH SITE (the hook)
// ============================================================
const frostHook = { ph: null, t: 0 };
const frostGust = { t: 0, phase: 'calm', last: 'calm', told: false };
const FROST_ROCKS = [[900, 960, 392], [1110, 1170, 388], [1560, 1620, 392], [1740, 1800, 388]];
function frostSheltered() {
  if (!P.onGround) return false;
  for (const [x1, x2, top] of FROST_ROCKS) if (P.x > x1 - 95 && P.x <= x1 + 2 && P.y > top) return true;
  if (!F('frost_dig2') && P.x > 1205 && P.x <= 1302) return true;
  return false;
}
function frostDig(n, a) {
  const k = 'frost_dig' + n; if (F(k)) return;
  a.digs = (a.digs || 0) + 1; sfx('snow'); shake(3, 0.15); burst(a.x - 30, 360 + Math.random() * 60, ['#ffffff', '#dfeaff', '#c4d6f4'], 16, 300);
  if (a.digs < 3) { toast(a.digs === 1 ? 'Dig! Scoop! (keep digging)' : 'Almost through… one more!'); return; }
  setF(k); sfx('pop'); burst(a.x, 340, ['#ffffff', '#dfeaff'], 40, 420); shake(6, 0.3);
  toast(n === 1 ? 'You tunnelled through the drift!' : 'Through! You can see lights ahead!');
}
function frostCrashUpdate(dt) {
  frostShoutS.t -= dt;
  if (!F('frost_hook') || cutActive()) return;
  const G_ = frostGust; G_.t = (G_.t + dt) % 5.2;
  G_.phase = G_.t < 3.0 ? 'calm' : G_.t < 3.9 ? 'warn' : 'gust';
  if (G_.phase !== G_.last) { if (G_.phase === 'warn') { sfx('whoosh'); } if (G_.phase === 'gust') { sfx('whoosh'); shake(3, 1.0); } G_.last = G_.phase; }
  if (G_.phase === 'gust' && P.x > 740 && P.x < 1960 && !frostSheltered()) {
    const ox = P.x; P.x = Math.max(745, P.x - 250 * dt);
    for (const [x1, x2, top] of FROST_ROCKS) if (ox >= x2 + 14 && P.x < x2 + 14 && P.y > top) P.x = x2 + 14;
    if (Math.random() < 0.3) particles.push({ x: P.x + 20, y: P.y - 40 - Math.random() * 60, vx: -420, vy: -20, g: 0, life: 0.4, t: 0, col: 'rgba(255,255,255,.9)', r: 3 });
    if (!G_.pushedMsg) { G_.pushedMsg = true; toast('Whoa! The gust shoves you back. Shelter behind a boulder next time!'); }
  }
}
function frostHookStart() {
  setF('frost_v3'); frostHook.ph = 'fly'; frostHook.t = 0; P.x = 380; P.y = 460; P.facing = 1;
  setForm({ name: 'aboard the Kitefish', model3d: () => () => {}, draw: () => {}, noPet: true });
  cutscene([
    { wait: 1.4 },
    { say: [[null, 'Frostgear Peak at last! The Kitefish bucks and shudders through the swirling snow.'],
      ['Pipkin', 'Cabin Zero calling. Mum says to try every channel. Can anybody see us?'],
      ['me', 'Hang on! I’ll try to get a little closer.'],
      ['Flurry', 'Ooh, a BIRDIE! Wanna play a game? It’s called BOWLING!', { mood: 'smug' }], ['me', 'Uh-oh.']] },
    { do: () => { frostHook.ph = 'blow'; frostHook.t = 0; sfx('whoosh'); shake(8, 0.6); flash('#eef6ff', 0.5); } },
    { wait: 1.35 },
    { do: () => { shake(18, 0.8); sfx('thud'); sfx('crack'); burst(230, 420, ['#ffffff', '#dfeaff', '#ffc94a'], 36, 460); } },
    { wait: 1.0 },
    { do: () => { clearForm(); P.x = 400; P.y = 460; P.facing = -1; burst(400, 420, ['#ffffff', '#eaf2ff'], 26, 320); sfx('pop'); frostHook.ph = 'taunt'; frostHook.t = 0; } },
    { wait: 0.6 },
    { do: () => snapPhoto('Fashionably late landing', 'frost_p_crash') },
    { wait: 0.3 },
    { say: [['me', 'Pfft! Ptoo! Snow in my nose. Snow in my EARS.'], ['Flurry', 'STRIKE! Ten points to Flurry! Hee hee hee!', { mood: 'smug' }], ['Flurry', 'Nobody stops the FOREVER SNOW DAY! Not even birdies! Toodle-oo!']] },
    { do: () => { frostHook.ph = 'flee'; frostHook.t = 0; sfx('whistle'); } },
    { wait: 1.1 },
    { card: ['Chapter 1', 'Whiteout'] },
    { say: [['me', 'The Kitefish is nose-down in a snowdrift. It looks okay… ish. But nothing could fly in this wind.'], [null, 'Base Camp is somewhere to the right. Dig through the drifts and get there before the storm buries it!']] },
  ], () => { setF('frost_hook'); frostHook.ph = 'done'; });
}
function frostKiteUpdate(dt, a) {
  const H_ = frostHook;
  if (H_.ph === 'fly' || H_.ph === 'blow') H_.t += dt;
  if (H_.ph === 'fly') { const k = Math.min(1, H_.t / 2.6); a.x = lerp(-200, 560, k); a.y = 230 - Math.sin(k * Math.PI) * 40 + Math.sin(T * 3) * 6; a.rot = Math.sin(T * 2.2) * 0.1; }
  else if (H_.ph === 'blow') { const k = Math.min(1, H_.t / 1.3); a.x = lerp(560, 230, k); a.y = lerp(200, 460, k * k); a.rot = -k * Math.PI * 2.35; }
  else { a.x = 230; a.y = 460; a.rot = -0.38; }
}
SCENES.frost_crash = {
  id: 'frost_crash', island: 'frost', name: 'Kitefish Crash Site', w: 2000, h: 540, ground: 'snow',
  grounds: [[0, 2000, 460]],
  get music() { return frostMusic(); },
  exits: { right: { to: 'frost_camp', spawn: { x: 70, y: 460 } } },
  walls: [
    { x1: 640, x2: 720, top: 228, cond: () => !F('frost_dig1'), standable: false },
    { x1: 1300, x2: 1380, top: 228, cond: () => !F('frost_dig2'), standable: false },
    ...FROST_ROCKS.map(([x1, x2, top]) => ({ x1, x2, top })),
  ],
  bg: (c, sc) => frostSky(c, sc, { station: true }),
  fx(c) {
    frostSnow(c, { n: 160, wind: frostGust.phase === 'gust' ? 900 : frostGust.phase === 'warn' ? 420 : 200 });
    if (frostGust.phase !== 'calm' && F('frost_hook')) { c.strokeStyle = `rgba(255,255,255,${frostGust.phase === 'gust' ? 0.6 : 0.3})`; c.lineWidth = 2; for (let i = 0; i < 26; i++) { const x = frostMod(hash(i) * W - T * 1400, W + 200) - 100, y = hash(i + 7) * H; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 60 + hash(i) * 80, y - 4); c.stroke(); } }
  },
  back(c) {
    c.fillStyle = '#eef3fc'; for (const [x1, x2, top] of FROST_ROCKS) { rr(c, x1 - 6, top - 6, x2 - x1 + 12, 470 - top, 18); fs(c, '#7d88a6', 3); ell(c, (x1 + x2) / 2, top, (x2 - x1) / 2 + 8, 9); fs(c, '#f4f8ff', 2); }
    for (const [n, x] of [[1, 680], [2, 1340]]) if (!F('frost_dig' + n)) { c.beginPath(); c.moveTo(x - 90, 462); c.quadraticCurveTo(x - 70, 210, x, 214); c.quadraticCurveTo(x + 70, 210, x + 90, 462); c.closePath(); fs(c, '#f4f8ff', 3); }
    rr(c, 1880, 360, 12, 100, 3); fs(c, '#7a4527', 2); rr(c, 1840, 340, 120, 40, 6); fs(c, '#d9a56a', 2.5); frostText(c, 'BASE CAMP →', 1900, 361, 13);
  },
  over2d(c) { const a = SCENES.frost_crash.actors.find((x) => x.name === 'Flurry'); if (a) frostShoutDraw(c, a.x, a.y - 50); },
  update(dt) { frostCrashUpdate(dt); },
  onEnter() {
    frostGust.t = 0; frostGust.phase = 'calm'; frostGust.last = 'calm';
    if (!F('frost_hook')) frostHookStart(); else { frostHook.ph = 'done'; if (P.form && P.form.name === 'aboard the Kitefish') clearForm(); }
  },
  actors: [
    { name: 'The Kitefish', x: 230, y: 460, w: 210, h: 200, hint: 'Fly the Kitefish', rot: -0.38,
      update(dt, a) { frostKiteUpdate(dt, a); },
      draw: (c, t, a) => { c.save(); c.rotate(a.rot || 0); drawKitefish(c, t, 0.9); c.restore(); },
      talk() { if (!F('frost_hook')) return; openMap(true); } },
    { name: 'Flurry', x: 820, y: 210, w: 70, h: 80, voice: 1.6, passive: true, facing: -1,
      cond: () => ['fly', 'blow', 'taunt', 'flee'].includes(frostHook.ph),
      update(dt, a) {
        const H_ = frostHook;
        if (H_.ph === 'fly' || H_.ph === 'blow') { a.x = 760 + Math.sin(T * 1.7) * 30; a.y = 190 + Math.sin(T * 2.3) * 14; a.facing = -1; }
        else if (H_.ph === 'taunt') { a.x += (560 - a.x) * Math.min(1, dt * 2); a.y += (280 - a.y) * Math.min(1, dt * 2); a.facing = -1; }
        else if (H_.ph === 'flee') { H_.t += dt; a.x += 520 * dt; a.y -= 200 * dt; a.facing = 1; if (H_.t > 2) H_.ph = 'done'; }
      },
      draw: (c, t, a) => frostFlurry(c, t, { mood: 'smug', crystal: true, face: a.facing }) },
    { name: 'Snowdrift', x: 680, y: 460, w: 120, h: 230, hint: 'Dig through the drift', cond: () => !F('frost_dig1') && F('frost_hook'), talk(a) { frostDig(1, a); } },
    { name: 'Big Snowdrift', x: 1340, y: 460, w: 120, h: 230, hint: 'Dig through the drift', cond: () => !F('frost_dig2') && F('frost_hook'), talk(a) { frostDig(2, a); } },
    { name: 'Professor Sleet', x: 2100, y: 460, look: FROST_LOOK.sleet, voice: 0.8, cond: () => F('frost_hook') && !F('frost_met_sleet'), talk() { say([['Professor Sleet', 'Hurry along, hurry along! Base Camp is just ahead.']]); } },
    { name: 'Signpost', x: 1900, y: 460, w: 90, h: 130, read: { title: 'Signpost', style: 'sign', text: '*→ BASE CAMP* (very close)\n*← KITEFISH LANDING* (not this close)\n*Wind warning:* when the snow blows sideways, hide behind a rock. The rocks don’t mind.' } },
  ],
  pickups: [
    { key: 'frost_c_cr1', coin: 5, x: 930, y: 352 }, { key: 'frost_c_cr2', coin: 5, x: 1140, y: 348 }, { key: 'frost_c_cr3', coin: 5, x: 1590, y: 352 }, { key: 'frost_c_cr4', coin: 5, x: 1770, y: 348 },
    { key: 'secret_frost_crash', coin: 20, secret: true, x: 1020, y: 250 },
  ],
  zones: [{ x1: 740, x2: 820, once: 'gusthint', cond: () => F('frost_dig1'), enter() { frostGust.t = 0; say([['me', 'Brrr. Listen to that wind howl!'], [null, 'When the snow starts streaking sideways, a big gust is coming. Duck down on the left side of a boulder until it passes!']]); } },
    { x1: 1640, x2: 1760, once: 'sleet', cond: () => F('frost_hook') && !F('frost_met_sleet'), enter() { frostMeetSleet(); } }],
};
function frostMeetSleet() {
  cutscene([
    { do: () => { const a = storyActor('Professor Sleet'); if (a) a.x = 2080; } },
    { walk: 'Professor Sleet', to: 1860, speed: 150 },
    { say: [
      ['Professor Sleet', 'Hallo there! Goodness, what a landing. I saw the whole thing through my, ah, scientific binoculars.', { mood: 'happy' }],
      ['Professor Sleet', 'Professor Sleet. Visiting scientist. And what a nuisance about that radio.'],
      ['me', 'You heard the family in Cabin Zero?'],
      ['Professor Sleet', 'A reflection! I mean, an echo. One of those mountain things. I’d turn that radio off.'],
      { choices: [
        ['Did you see that snow imp?', [['Professor Sleet', 'The little cloud? Never seen it before in my life. Awful creature. Simply awful. Shall we move on?']]],
        ['What are you studying?', [['Professor Sleet', 'Weather! Readings! Numbers! Very sciency. I write them ALL down on my clipboard. Every single one.']]],
      ] },
      ['Professor Sleet', 'Base Camp is just ahead. Hurry along, before the storm buries it! I shall be right behind you. Helping.'],
    ] },
    { walk: 'Professor Sleet', to: 2100, speed: 170 },
    { do: () => setF('frost_met_sleet') },
  ]);
}

// ============================================================
// BASE CAMP additions: Sleet, his "instruments", the workshop door
// ============================================================
function frostClues() { return ['frost_clue_patch', 'frost_clue_blank', 'frost_clue_cocoa'].filter((k) => F(k)).length; }
function frostAccuseChoices() {
  if (F('frost_accused') || F('frost_twist') || frostClues() < 3) return [];
  return [['I think Professor Sleet is a fake!', [
    ['Professor Thistlecog', 'Sleet? A FAKE? Nonsense! He has a clipboard! And a lab coat! And a very confident walk!'],
    ['me', 'His weather readings are all blank. He’s hiding something round under that patch. And he can’t stand cocoa.'],
    ['Professor Thistlecog', '…Can’t stand COCOA? Hmm. That IS suspicious. Every real scientist runs on cocoa.'],
    ['Professor Thistlecog', 'I’ll mark the emergency release inside my storm dome. If he tries to draw power, look for my red ribbon.'],
    () => { setF('frost_accused'); badge('frost_b_sharp'); }]]];
}
function frostSleetTalk() {
  const S_ = 'Professor Sleet';
  if (F('frost_twist')) return;
  say([[S_, rnd(['Ah, my young friend! Still here? Splendid. Splendid splendid.', 'Science never sleeps! Well. It naps. Frequently.', 'Do mind the blizzard. It’s very… educational.'])],
    { choices: [
      ['What’s that patch on your coat?', [[S_, 'Patch? What patch? Oh, THAT patch. I spilled soup there. Mushroom soup. So I sewed a patch over it. Fashion!', { mood: 'sad' }], () => { setF('frost_clue_patch'); frostPatchNote(); }]],
      ['How’s the science going?', [[S_, 'Marvellously! I take readings every hour. Wind, snow, pressure, more snow. All on my clipboard, by my instruments.']]],
      ['Want to help fix Nimbus?', [[S_, 'Help? I’m ALWAYS helping. Helping is my middle name. Professor Helping Sleet.'], [S_, 'Though between you and me, I’d leave that machine alone. A really BIG storm would be fascinating.']]],
      ['Bye!', [[S_, 'Toodle-pip! Do mind the avalanches. Ha ha. Just a little weather joke.']]],
    ] }]);
}
function frostSleetUse(id) {
  if (id === 'frost_cocoa' || id === 'frost_hotcocoa') {
    say([['Professor Sleet', 'BLEURGH! Get that AWAY from me! I can’t ABIDE cocoa! Never could!', { mood: 'sad' }], ['me', 'Who doesn’t like cocoa?'], () => { setF('frost_clue_cocoa'); badge('frost_b_cocoa'); }]);
    return true;
  }
  say([['Professor Sleet', 'No thank you. I have everything a scientist needs. Mostly clipboards.']]); return true;
}
function frostReadingsNote() {
  setF('frost_clue_blank');
  openNote({ title: 'Professor Sleet’s Weather Readings', style: 'paper', text: '*WEATHER READINGS — Prof. Sleet (very real scientist)*\n*Monday:* —\n*Tuesday:* —\n*Wednesday:* —\n*Thursday:* —\n*Friday:* —\nEvery single line is blank. Not one number. In the corner is a tiny doodle: a tiny sun with nine rays.\n(The anemometer on top isn’t even plugged in.)' });
}
(function frostCampV3() {
  const camp = SCENES.frost_camp;
  camp.exits.left = { to: 'frost_crash', spawn: { x: 1930, y: 460 } };
  frost3Actor('frost_camp', 'The Kitefish').cond = () => false;
  camp.actors.push(
    { name: 'Thistlecog’s Workshop', door: 'frost_workshop', spawn: { x: 170, y: 460 }, x: 250, y: 460, w: 80, h: 120, lock: () => (F('frost_avalanche') ? null : 'Locked. A sign on the door says: “OUT INVENTING. BACK SOON-ISH. — A.T.”') },
    { name: 'Story Sign', x: 380, y: 460, w: 70, h: 120, hint: 'Read: the new story sign', cond: () => F('frost_oldclear') && !F('frost_twist') && !F('frost_replay'), talk() { frostReplayOffer(); } },
    { name: 'Professor Sleet', x: 770, y: 460, look: FROST_LOOK.sleet, voice: 0.8, cond: () => F('frost_met_sleet') && !F('frost_twist') && !F('frost_ride_done'), use(id) { return frostSleetUse(id); }, talk() { frostSleetTalk(); } },
    { name: 'Weather Instruments', x: 836, y: 460, w: 50, h: 140, hint: 'Look at: Sleet’s instruments', cond: () => F('frost_met_sleet'), talk() { if (F('frost_twist')) { say([[null, 'Sleet’s “instruments”. The anemometer isn’t plugged in, the barometer is painted on, and the clipboard is still blank. Some scientist.']]); return; } frostReadingsNote(); } },
  );
  camp.pickups.push({ key: 'secret_frost_workroof', coin: 20, secret: true, x: 250, y: 236, hidden: false });
  camp.plats.push({ x: 150, y: 300, w: 200, s: 'wood', draw: () => {}, model3d: () => {} });
  // Sleet's tea-stained gossip at the lodge: the cocoa clue
  const hettie = SCENES.frost_lodge.actors.find((a) => a.name === 'Hettie'), ht = hettie.talk;
  hettie.talk = function () {
    if (F('frost_met_sleet') && !F('frost_clue_cocoa') && !F('frost_twist')) {
      say([['Hettie', 'Three mugs for Cabin Zero, still on my counter. I asked Professor Sleet if they’d be back before the cocoa cooled.'], ['Hettie', 'He emptied all three into my geraniums. Said he “can’t abide cocoa”. Darling, those weren’t YOURS. Can you look through the order rack by the fire?', { mood: 'sad' }], () => setF('frost_clue_cocoa')], () => ht.call(this));
      return;
    }
    if (F('frost_avalanche') && !F('frost_clear')) { say([['Hettie', 'An AVALANCHE! It stopped right at my back door. I’ve made it into a very large snow-cone. Now go and sort out that dreadful Sleet!']]); return; }
    if (F('frost_home') && !F('frost_hot_mugs')) {
      say([['Hettie', 'Three clean mugs. The little ones came in to thank me. There’s a fourth one under the counter, {name}. For the pilot.'], () => setF('frost_hot_mugs')]); return;
    }
    ht.call(this);
  };
})();

// ============================================================
// THE WORKSHOP — Thistlecog builds the Gust Glide
// ============================================================
function frostPrimerNote() {
  return { title: 'Thistlecog’s Weather Primer', style: 'paper', text: '*For young scientists and forgetful professors.*\n*Why are mountain tops cold?* Higher up, there is less air pressing down, so rising air spreads out, and spreading air cools. It gets about *6 or 7 °C colder for every 1,000 metres* you climb.\n*Fronts* are where warm air meets cold air. On a weather map:\n*Cold front:* a blue line with *triangles*. Heavy cold air shoves under the warm air and pushes it *up fast*: strong updrafts, tall clouds, sudden snow.\n*Warm front:* a red line with *half-circles*. Warm air slides *gently* up over the cold. Slow rising, drizzle, not much lift.\n*H* means high pressure: sinking air, calm and clear. *No lift at all.*\n*Snowflakes* form when water vapour freezes onto a speck of dust inside a cloud colder than 0 °C. Water molecules link up in hexagons, so *every real snowflake has six arms*. No two are exactly alike!' };
}
const FROST_ROUTE_Q = [
  { q: 'Base Camp (1,000 m) is −2 °C. The Storm Core is at 3,000 m. How cold is it up there?', opts: ['−2 °C', '−9 °C', '−15 °C', '+12 °C'], ok: 2, why: ['NO CHANGE? Air gets colder as you climb! Check the primer.', 'Only 7 °C colder? That’s just ONE thousand metres. It’s two!', '', 'WARMER? Mountains get COLDER as you climb. Brr.'] },
  { q: 'The East Ridge is the only way up. What gives it such a strong updraft?', opts: ['Warm front', 'Cold front', 'High pressure'], ok: 1, why: ['A warm front lifts GENTLY. Find the East Ridge on the map!', '', 'A big H means sinking, calm air. No lift at all!'] },
  { q: 'Sleet’s overload is making fake snow. Which flake is REAL?', opts: ['A', 'B', 'C'], ok: 1, why: ['Count the arms. Eight? FAKE!', '', 'Count the arms. Five? FAKE!'] },
];
function frostRouteLayout() {
  const out = [];
  FROST_ROUTE_Q.forEach((Q, qi) => { const y = 60 + qi * 112, n = Q.opts.length, bw = qi === 2 ? 80 : n === 4 ? 78 : 104; Q.opts.forEach((o, i) => out.push({ qi, i, x: 392 + i * (bw + 8), y: y + 46, w: bw, h: qi === 2 ? 52 : 34 })); });
  return { opts: out, go: { x: 560, y: 396, w: 170, h: 46 } };
}
function frostFlake2D(c, x, y, r, arms, col = '#dff4ff') {
  c.save(); c.translate(x, y); c.strokeStyle = col; c.lineWidth = 3; c.lineCap = 'round';
  for (let i = 0; i < arms; i++) { const a = i / arms * TAU - Math.PI / 2; c.save(); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.lineTo(r, 0); c.moveTo(r * 0.5, 0); c.lineTo(r * 0.72, -r * 0.2); c.moveTo(r * 0.5, 0); c.lineTo(r * 0.72, r * 0.2); c.stroke(); c.restore(); }
  circ(c, 0, 0, r * 0.12); c.fillStyle = col; c.fill(); c.restore();
}
function frostRoutePuzzle() {
  return {
    title: 'Thistlecog’s Weather Map', w: 760, h: 460, solvedFlag: 'frost_route', already: 'Route planned: up the East Ridge, wrapped up for −15 °C. And beware the eight-armed fake snow.',
    hint: 'Answer all three using the map and the Weather Primer on the wall, then press PLAN ROUTE.',
    init: () => ({ a: [-1, -1, -1], msg: 'PLAN THE GLIDE ROUTE TO THE STORM CORE.', ok: false, bad: -1 }),
    draw(c, st, t) {
      c.fillStyle = vgrad(c, 0, 460, ['#2d3a5c', '#1b2340']); c.fillRect(0, 0, 760, 460);
      // the map
      rr(c, 16, 16, 352, 428, 12); fs(c, '#efe6cf', 3);
      c.fillStyle = '#b9d3ea'; ell(c, 290, 380, 56, 26); c.fill(); frostText(c, 'Frozen Lake', 290, 380, 11, '#2a3a5a');
      frostText(c, 'H', 290, 340, 30, '#2a3a5a');
      c.beginPath(); c.moveTo(40, 420); c.lineTo(190, 92); c.lineTo(340, 420); c.closePath(); fs(c, '#c9c2d6', 2.5);
      c.beginPath(); c.moveTo(150, 180); c.lineTo(190, 92); c.lineTo(230, 180); c.quadraticCurveTo(190, 196, 150, 180); fs(c, '#ffffff', 2);
      c.fillStyle = '#e8524a'; star(c, 190, 92, 8, 4); c.fill(); frostText(c, 'Storm Core', 190, 66, 12); frostText(c, '3,000 m  ? °C', 190, 80, 10, '#3a3350', 'center', 'Nunito, sans-serif');
      c.fillStyle = '#7a4527'; c.fillRect(66, 396, 16, 12); frostText(c, 'Base Camp', 74, 424, 11); frostText(c, '1,000 m  −2 °C', 74, 437, 10, '#3a3350', 'center', 'Nunito, sans-serif');
      frostText(c, 'West Valley', 70, 250, 11, '#7a2a20'); frostText(c, 'East Ridge', 316, 230, 11, '#1d3f7a');
      // warm front (red, half-circles) over the west valley
      c.strokeStyle = '#d8402e'; c.lineWidth = 3.5; c.beginPath(); c.moveTo(30, 300); c.quadraticCurveTo(80, 270, 118, 190); c.stroke();
      for (let i = 0; i < 4; i++) { const k = 0.15 + i * 0.24, x = lerp(30, 118, k), y = lerp(300, 190, k) + Math.sin(k * 3) * 8; c.beginPath(); c.arc(x + 4, y + 2, 7, -0.2, Math.PI - 0.2, true); c.fillStyle = '#d8402e'; c.fill(); }
      // cold front (blue, triangles) pushing at the east ridge
      c.strokeStyle = '#2a64d0'; c.lineWidth = 3.5; c.beginPath(); c.moveTo(356, 120); c.quadraticCurveTo(300, 190, 330, 300); c.stroke();
      for (let i = 0; i < 4; i++) { const k = 0.12 + i * 0.24, x = lerp(356, 330, k) - Math.sin(k * Math.PI) * 40, y = lerp(120, 300, k); c.beginPath(); c.moveTo(x - 6, y - 7); c.lineTo(x - 20, y); c.lineTo(x - 6, y + 7); c.closePath(); c.fillStyle = '#2a64d0'; c.fill(); }
      c.fillStyle = 'rgba(42,100,208,.8)'; for (let i = 0; i < 3; i++) { const y = 200 + i * 30; c.beginPath(); c.moveTo(262, y + 10); c.lineTo(262, y - 12); c.lineTo(256, y - 4); c.moveTo(262, y - 12); c.lineTo(268, y - 4); c.lineWidth = 2.5; c.strokeStyle = '#2a64d0'; c.stroke(); }
      frostText(c, 'KEY: ▲ cold front   ● warm front   H high pressure', 192, 36, 10, '#3a3350', 'center', 'Nunito, sans-serif');
      // questions
      const L = frostRouteLayout();
      FROST_ROUTE_Q.forEach((Q, qi) => {
        const y = 60 + qi * 112;
        rr(c, 384, y - 20, 362, 104, 10); fs(c, st.bad === qi ? '#4a2a3a' : '#26304e', 2);
        c.save(); c.font = '700 13px Nunito, sans-serif'; c.fillStyle = '#fff3d6'; c.textAlign = 'left'; c.textBaseline = 'top';
        const words = Q.q.split(' '); let line = '', ly = y - 12; for (const w_ of words) { if (c.measureText(line + w_).width > 340) { c.fillText(line, 394, ly); line = ''; ly += 16; } line += w_ + ' '; } c.fillText(line, 394, ly); c.restore();
      });
      for (const o of L.opts) {
        const on = st.a[o.qi] === o.i; rr(c, o.x, o.y, o.w, o.h, 8); fs(c, on ? '#ffd25a' : '#fff6e0', 2.5);
        if (o.qi === 2) frostFlake2D(c, o.x + o.w / 2 - 14, o.y + o.h / 2, 18, [8, 6, 5][o.i], '#4a7bd8');
        frostText(c, FROST_ROUTE_Q[o.qi].opts[o.i], o.qi === 2 ? o.x + o.w - 16 : o.x + o.w / 2, o.y + o.h / 2 + 1, o.qi === 2 ? 15 : 13);
      }
      pzButton(c, L.go.x, L.go.y, L.go.w, L.go.h, 'PLAN ROUTE', st.ok, '#7dffb0');
      rr(c, 384, 396, 168, 46, 8); fs(c, '#141a30', 2);
      c.save(); c.font = '700 11px Nunito, sans-serif'; c.fillStyle = st.ok ? '#7dffb0' : '#ffd25a'; c.textAlign = 'left'; c.textBaseline = 'top';
      const words = st.msg.split(' '); let line = '', ly = 400; for (const w_ of words) { if (c.measureText(line + w_).width > 156) { c.fillText(line, 390, ly); line = ''; ly += 13; } line += w_ + ' '; } c.fillText(line, 390, ly); c.restore();
    },
    click(x, y, st) {
      const L = frostRouteLayout();
      for (const o of L.opts) if (inRect(x, y, o.x, o.y, o.w, o.h)) { st.a[o.qi] = o.i; st.bad = -1; sfx('click'); return; }
      if (inRect(x, y, L.go.x, L.go.y, L.go.w, L.go.h)) {
        sfx('lever');
        const miss = FROST_ROUTE_Q.findIndex((Q, qi) => st.a[qi] !== Q.ok);
        if (miss < 0) { st.ok = true; st.msg = 'ROUTE PLANNED! EAST RIDGE, −15 °C, SIX ARMS ONLY.'; return; }
        sfx('wrong'); st.bad = miss;
        st.msg = st.a[miss] < 0 ? 'ANSWER ALL THREE QUESTIONS FIRST.' : FROST_ROUTE_Q[miss].why[st.a[miss]];
      }
    },
    check: (st) => st.ok,
    onSolve() { say([['Professor Thistlecog', 'BRILLIANT! The East Ridge, where the cold front shoves warm air skyward. Wrap up for minus fifteen.', { mood: 'happy' }], ['Professor Thistlecog', 'And remember: real snow has six arms. If you see eight-armed flakes, that’s Sleet’s overload, not honest weather.']]); },
  };
}
function frostWorkshopProfTalk() {
  const T_ = 'Professor Thistlecog';
  if (F('frost_clear')) { say([[T_, rnd(['A perfect day! I’ve started work on the Gust Glide Mark II. It has cup holders.', 'Honorary Sky Pilot {name}! Do drop by. Bring cocoa. NOT for Sleet.'])]]); return; }
  if (!F('frost_ws_met')) {
    say([[T_, 'You’re ALIVE! Oh, thank goodness. And you brought… FLURRY?!', { mood: 'wow' }],
      ['Flurry', 'I’m a good guy now! Sleet tricked me. I’m very sorry about the crystal. And the blizzards. And your tea tray.'],
      [T_, 'Hmph. Well. Everyone deserves a second chance. Even fluffy ones.'],
      [T_, 'I rode my tea tray all the way down. AGAIN. Now listen: Sleet has jammed the crystal in backwards. Nimbus will keep building pressure until it POPS.'],
      [T_, 'Then it’s blizzards on every island. Forever. The gondola’s broken, so the only way up is the East Ridge. Crevasses. Cliffs. Wild wind.'],
      [T_, 'Nobody could cross it on foot… but they could GLIDE! Behold! My Experimental Umbrella-Wing!', { mood: 'happy' }],
      [null, 'He whips a sheet off the workbench. Underneath is a brass umbrella frame with… no canopy at all.'],
      [T_, 'Ah. The canopy blew away in the blizzard. I need fabric. Strong. Warm. VERY long.'],
      ['Flurry', 'Rumbleton has been knitting a scarf for the WHOLE MOUNTAIN! It’s ENORMOUS!'],
      [T_, 'Perfect! And before anybody flies anywhere, we plan the route. My weather map is on the table. Read my primer on the wall first.'],
      () => { setF('frost_ws_met'); setF('frost_need_canopy'); }]);
    return;
  }
  if (!frostGlideOn()) {
    if (F('frost_canopy') && F('frost_route')) {
      say([[T_, 'Canopy fitted, route planned… stand back! A little brass, a little yeti wool and a LOT of science!'],
        () => { sfx('magic'); shake(4, 0.4); sparkle(760, 340, '#ffd25a', 24); },
        [null, 'CLICK-CLACK-FWUMP! The umbrella-wing snaps open: a brass frame with a cosy striped canopy.'],
        [T_, 'The Gust Glide! Hold jump while you’re falling and it catches the air. Ride warm rising air and it carries you UP!'],
        [T_, 'Try it here first. Climb the ladder to the loft and glide across to the far shelf. Then: the East Ridge, right of the Cable Car Station!'],
        () => { setF('frost_glide_got'); grantPower('frost_glide'); }]);
      return;
    }
    const need = [];
    if (!F('frost_canopy')) need.push(has('frost_bigscarf') ? 'use Rumbleton’s scarf on the umbrella-wing' : 'a canopy (ask Rumbleton in Yeti’s Pass for his scarf)');
    if (!F('frost_route')) need.push('a route (solve my weather map on the table)');
    say([[T_, 'Still need: ' + need.join(', and ') + '.'], [T_, rnd(['Science waits for no one! Except me. It always waits for me. I’m very slow.', 'Hurry, hurry! Every minute, Nimbus gets more sneezy.'])]]);
    return;
  }
  say([[T_, 'The East Ridge is right of the Cable Car Station. Glide over the crevasses, ride the updraft chimney up, and sort Sleet out!'], { choices: [...frostAccuseChoices(), ['Any advice?', [[T_, 'Hold jump to glide. In rising air, keep holding it and you’ll go UP. And never trust a man who hates cocoa.']]], ['Bye!', []]] }]);
}
SCENES.frost_workshop = {
  id: 'frost_workshop', island: 'frost', name: 'Thistlecog’s Workshop', w: 1100, h: 540, ground: 'floor', music: 'frostinside',
  grounds: [[0, 1100, 460]],
  ladders: [{ x: 300, top: 250, bot: 460, style: 'wood' }],
  plats: [{ x: 150, y: 250, w: 260, s: 'wood' }, { x: 820, y: 280, w: 220, s: 'shelf' }],
  bg(c) { c.fillStyle = '#2a2236'; c.fillRect(0, 0, W, H); },
  back(c) {
    c.fillStyle = '#6a4a3a'; c.fillRect(0, 0, 1100, 460); c.fillStyle = '#5a3a2a'; for (let x = 0; x < 1100; x += 60) c.fillRect(x, 0, 4, 460);
    rr(c, 140, 300, 90, 110, 6); fs(c, '#f4ead8', 2.5); frostText(c, 'PRIMER', 185, 320, 12);
    rr(c, 360, 380, 140, 80, 6); fs(c, '#a0623d', 2.5); rr(c, 370, 384, 120, 50, 4); fs(c, '#efe6cf', 2);
    rr(c, 690, 380, 160, 80, 6); fs(c, '#7a4527', 2.5); c.strokeStyle = '#c9a24a'; c.lineWidth = 4; c.beginPath(); c.moveTo(770, 380); c.lineTo(770, 300); c.stroke();
    if (F('frost_canopy') || frostGlideOn()) { c.beginPath(); c.moveTo(700, 320); c.quadraticCurveTo(770, 250, 840, 320); c.closePath(); fs(c, '#e8524a', 2.5); }
    else { c.strokeStyle = '#c9a24a'; c.lineWidth = 3; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(770, 300); c.lineTo(700 + i * 35, 320); c.stroke(); } }
  },
  actors: [
    { name: 'Exit', door: 'frost_camp', spawn: { x: 250, y: 460 }, x: 70, y: 460, w: 70, h: 110 },
    { name: 'Weather Primer', x: 185, y: 420, w: 90, h: 120, read: () => frostPrimerNote() },
    { name: 'Weather Map', x: 430, y: 460, w: 140, h: 90, hint: 'Use: the weather map', talk() { if (!F('frost_ws_met')) { say([[null, 'A weather map covered in squiggles, triangles and little half-circles.']]); return; } openPuzzle(frostRoutePuzzle()); } },
    { name: 'Professor Thistlecog', x: 590, y: 460, look: FROST_LOOK.prof, voice: 0.9, talk() { frostWorkshopProfTalk(); } },
    { name: 'Umbrella-Wing', x: 770, y: 460, w: 160, h: 170, hint: 'Look at: the Umbrella-Wing',
      use(id) {
        if (id !== 'frost_bigscarf') return false;
        take('frost_bigscarf'); setF('frost_canopy');
        say([[null, 'You and the Professor stretch Rumbleton’s enormous scarf over the brass ribs. Snip, tuck, stitch. It fits like it was knitted for it.'], () => { sfx('magic'); sparkle(770, 330, '#ff8fb8', 20); }, ['Professor Thistlecog', 'Yeti wool! Warm, strong and slightly smells of cocoa. PERFECT.', { mood: 'happy' }]]);
        return true;
      },
      talk() { say([[null, frostGlideOn() ? 'The workbench is empty now. The Gust Glide is folded on your back, humming happily.' : F('frost_canopy') ? 'A brass umbrella-wing with a cosy scarf canopy. It just needs the Professor’s finishing touch.' : 'A brass umbrella frame with no canopy. It needs strong, warm, VERY long fabric.']]); } },
    frostBuddy({ cond: () => F('frost_avalanche') && !F('frost_clear') }),
  ],
  pickups: [
    { key: 'frost_c_ws1', coin: 5, x: 220, y: 216 }, { key: 'frost_c_ws2', coin: 5, x: 600, y: 200, cond: () => frostGlideOn() },
    { key: 'secret_frost_workshop', coin: 20, secret: true, x: 960, y: 240 },
  ],
};
// Rumbleton's very long scarf
(function frostYetiScarf() {
  const a = SCENES.frost_pass.actors.find((x) => x.name === 'Rumbleton'), t0 = a.talk;
  a.talk = function () {
    if (F('frost_need_canopy') && !has('frost_bigscarf') && !F('frost_canopy')) {
      say([['Rumbleton', 'Small friend! You are not squashed! I heard the avalanche go WHUMPF.', { mood: 'happy' }],
        ['me', 'Rumbleton, could we borrow your big scarf? It’s for wings. To stop Sleet.'],
        ['Rumbleton', 'My scarf? It is four hundred metres long. I was going to wrap the whole mountain so nobody was ever cold.'],
        ['Rumbleton', 'But a mountain is allowed to be cold. A friend is not. Take it!', { mood: 'happy' }],
        () => give('frost_bigscarf'),
        [null, 'He winds it into a ball the size of a sofa. Somehow it fits in your bag.']]);
      return;
    }
    t0.call(this);
  };
})();

// ============================================================
// ACT 3 — AVALANCHE RUN (chase)
// ============================================================
const frostAva = { caught: 0, done: false, replay: false, x: -300, t0: 0 };
SCENES.frost_avalanche = {
  id: 'frost_avalanche', island: 'frost', name: 'Avalanche Run', w: 4300, h: 900, ground: 'snow',
  grounds: [[0, 720, 300], [720, 1320, 370], [1480, 2040, 440], [2420, 3060, 500], [3060, 3196, 560], [3490, 4300, 600]],
  walls: [{ x1: 2620, x2: 2680, top: 440 }, { x1: 2860, x2: 2920, top: 432 }],
  plats: [
    { x: 2040, y: 440, w: 124, s: 'crumble', crumble: 0.55 }, { x: 2168, y: 440, w: 124, s: 'crumble', crumble: 0.55 }, { x: 2296, y: 440, w: 124, s: 'crumble', crumble: 0.55 },
    { x: 3196, y: 560, w: 100, s: 'spring', bounce: 1180 },
  ],
  get music() { return 'frostboss'; },
  bg: (c, sc) => frostSky(c, sc, { aurora: true, dusk: true }),
  fx: (c) => frostSnow(c, { n: 180, wind: -260 }),
  back(c) {
    const x = STORY.chase ? STORY.chase.x : frostAva.x;
    c.fillStyle = 'rgba(244,248,255,.96)'; c.beginPath(); c.moveTo(x - 1400, 900); c.lineTo(x - 1400, -100);
    for (let i = 0; i <= 12; i++) { const yy = -100 + i * 85; c.lineTo(x + 40 + Math.sin(T * 6 + i) * 30, yy); }
    c.lineTo(x - 1400, 900); c.fill();
    for (let i = 0; i < 6; i++) { circ(c, x + Math.sin(T * 5 + i) * 30, 120 + i * 120, 60 + Math.sin(T * 7 + i) * 10); c.fillStyle = '#ffffff'; c.fill(); }
  },
  over2d(c) { const a = SCENES.frost_avalanche.actors[0]; if (a) frostShoutDraw(c, a.x, a.y - 50); },
  front(c) { if (!frost3On()) { const a = SCENES.frost_avalanche.actors[0]; if (a) frostShoutDraw(c, a.x, a.y - 50); } },
  update(dt) {
    frostShoutS.t -= dt;
    if (P.y > 860 && !fade.dir) { frostAva.caught++; frostCheckpointRespawn(this, 'Down the crevasse! Back to the last safe spot.'); }
  },
  onEnter() {
    frostAva.caught = 0; frostAva.done = false; frostAva.x = -300; frostCheckpoint(this, 160, 300); frostShoutS.t = 0;
    if (F('frost_avalanche')) frostAva.replay = true;
    frostAvaIntro();
  },
  onExit() { stopChase(); frostAva.replay = false; },
  actors: [
    frostBuddy({ cond: () => true, talk() { say([['Flurry', 'RUN! Talk later! Running now!']]); } }),
    { name: 'Big Boulder', x: 3900, y: 600, w: 160, h: 220, passive: true, draw(c) { rr(c, -80, -200, 160, 200, 40); fs(c, '#7d88a6', 3); ell(c, 0, -196, 80, 16); fs(c, '#f4f8ff', 2); } },
  ],
  pickups: [{ key: 'frost_c_av1', coin: 5, x: 1400, y: 300 }, { key: 'frost_c_av2', coin: 5, x: 2230, y: 360 }, { key: 'frost_c_av3', coin: 5, x: 3430, y: 300 }],
  zones: [
    { x1: 1480, x2: 1560, enter() { frostCheckpoint(SCENES.frost_avalanche, 1520, 440); } },
    { x1: 2420, x2: 2500, enter() { frostCheckpoint(SCENES.frost_avalanche, 2460, 500); } },
    { x1: 3060, x2: 3120, enter() { frostCheckpoint(SCENES.frost_avalanche, 3090, 560); } },
    { x1: 1100, x2: 1180, enter() { frostShout('Crevasse! JUMP!'); } },
    { x1: 1860, x2: 1940, enter() { frostShout('That bridge is crumbling! Don’t stop!'); } },
    { x1: 2480, x2: 2560, enter() { frostShout('Rocks! Hop over them!'); } },
    { x1: 2980, x2: 3040, enter() { frostShout('Snow ramp! Keep running!'); } },
  ],
};
function frostAvaIntro() {
  stopChase();
  const replay = frostAva.replay;
  cutscene([
    { do: () => { frostAva.x = P.x - 520; shake(10, 2); sfx('crack'); } },
    { cam: 480, y: 300, t: 1.2 },
    { say: replay ? [['Flurry', 'Avalanche Run, take two! Ready? GO GO GO!', { mood: 'happy' }]] : [[null, 'Behind you, the whole snowfield is sliding. A white wall of snow roars down the mountain.'], ['Flurry', 'RUN! Down the mountain! I’ll fly ahead and shout when something’s coming!', { mood: 'wow' }]] },
    { cam: null },
    ...(replay ? [] : [{ card: ['Chapter 3', 'Avalanche!'] }]),
  ], () => {
    frostAva.t0 = T;
    startChase({ x: P.x - 520, speed: 230, accel: 10, max: 278, gap: 520, reach: 46, end: 3720, name: 'avalanche',
      onEscape: frostAvaEscape,
      onCaught: () => { frostAva.caught++; frostCheckpointRespawn(SCENES.frost_avalanche, rnd(['WHUMPF! The avalanche spits you out at the last safe spot.', 'Swallowed by snow! Back you go. Keep running!'])); return true; } });
  });
}
function frostAvaEscape() {
  const secs = Math.round((T - frostAva.t0) * 10) / 10, clean = !frostAva.caught;
  frostAva.done = true;
  if (clean) badge('frost_b_avalanche');
  if (clean) setF('frost_ava_clean');
  if (frostAva.replay) {
    cutscene([{ me: 3830 }, { do: () => { shake(16, 1.4); flash('#ffffff', 0.8); sfx('crack'); } }, { wait: 1.2 }, { say: [['Flurry', clean ? `Not caught ONCE! ${secs} seconds! You’re an Avalanche Ace!` : `Made it in ${secs} seconds! Can you do it without getting caught?`, { mood: 'happy' }]] }, { scene: 'frost_cablebase', spawn: { x: 1300, y: 460 } }]);
    return;
  }
  cutscene([
    { me: 3830 },
    { do: () => { shake(18, 1.8); flash('#ffffff', 0.9); sfx('crack'); } },
    { wait: 1.4 },
    { say: [[null, 'You dive behind a huge boulder. The avalanche thunders past on both sides… and rumbles away into the valley.']] },
    { do: () => snapPhoto('Snow way out!', 'frost_p_avalanche') },
    { wait: 0.4 },
    { say: [['Flurry', 'We made it! We’re ALIVE! I’m slightly flatter. But alive!', { mood: 'happy' }],
      ['Flurry', 'Okay. I’m on YOUR side now. Officially. Sleet tricked me, and I am FURIOUS. Furiously fluffy.'],
      ['me', 'Where’s Professor Thistlecog?'],
      ['Flurry', 'He zoomed past me on a tea tray yelling “NOT AGAIN!” He’s probably back at Base Camp.']] },
    { do: () => setF('frost_avalanche') },
    { scene: 'frost_cablebase', spawn: { x: 1250, y: 460 } },
    { say: [[null, 'A pair of boots wiggles out of a snowdrift. You grab them and pull. POP! Out comes Ziggy.'],
      ['Ziggy', 'The cable jumped off its wheels! Gondola No. 7 is stuck halfway up! I’m never going outside again. Ever.', { mood: 'sad' }],
      ['Flurry', 'Sleet’s locked himself inside Nimbus’s Storm Core. And with the gondola broken there’s no way back up!'],
      ['Ziggy', 'Well… there’s the East Ridge, past the station there. But the wind’s wild. You’d need WINGS.'],
      ['Flurry', 'WINGS! The Professor was building wings! To Base Camp!']] },
  ]);
}
(function frostCablebaseV3() {
  const cb = SCENES.frost_cablebase;
  cb.exits = cb.exits || {};
  cb.walls = cb.walls || [];
  cb.walls.push({ x1: 1490, x2: 1540, top: -400, cond: () => !frostGlideOn() || !F('frost_avalanche'), onBump() { if (!dlg && !(T - (cb._bump || 0) < 4)) { cb._bump = T; toast(F('frost_avalanche') ? 'The East Ridge wind is wild. You need wings! (Find the Professor at Base Camp.)' : 'A howling wind roars off the East Ridge. Nobody could walk out there.'); } } });
  cb.exits.right = { to: 'frost_crevasse', spawn: { x: 170, y: 460 } };   // (x 70 put the player under the exit arrow and its label)
  const oe = cb.onEnter; cb.onEnter = function () { if (oe) oe.call(this); if (F('frost_yeti_warm') && !F('frost_ch2')) { setF('frost_ch2'); chapterCard('Chapter 2', 'Up the Mountain'); } };
  const gon = cb.actors.find((a) => a.name === 'Gondola No. 7'), gt = gon.talk;
  gon.talk = function () {
    if (F('frost_twist') && !F('frost_sleet_beaten')) { say([[null, 'The cable has jumped off its wheels. Gondola No. 7 dangles halfway up the mountain, swinging sadly.'], ['Ziggy', 'I’ll fix it! Soon! Probably! The East Ridge is your only way up.']]); return; }
    if (F('frost_cable_on') && !F('frost_ride_done') && !F('frost_relay')) { frostDispatch(2); return; }
    // one last call before the first ride: Sleet leaves Base Camp when you go up, so the look into him has to be done by now
    if (F('frost_cable_on') && !F('frost_ride_done') && F('frost_met_sleet') && !F('frost_accused') && !F('frost_ride_warned')) {
      say([['Professor Thistlecog', 'Hold on! Once we’re up there, we won’t be back down in a hurry. Any last questions for our visitor at Base Camp?'],
        { choices: [
          ['All aboard!', [() => { setF('frost_ride_warned'); gt.call(this); }]],
          ['Not yet. One more look around.', [() => setF('frost_ride_warned'), ['Professor Thistlecog', 'Good thinking. A scientist checks everything twice. I’ll hold the gondola.']]],
        ] }]);
      return;
    }
    gt.call(this);
  };
  const z = cb.actors.find((a) => a.name === 'Ziggy'), zt = z.talk;
  z.talk = function () {
    if (F('frost_avalanche') && !F('frost_sleet_beaten')) { say([['Ziggy', frostGlideOn() ? 'WINGS! You have actual WINGS! The East Ridge is right there. Go, go! I’ll be here. Hiding.' : 'The Professor’s workshop is back at Base Camp, by the landing pad. Go get those wings!']]); return; }
    if (F('frost_sleet_beaten') && !F('frost_clear')) { say([['Ziggy', 'I put the cable back on its wheels! With my bare hands! And a crowbar! And a lot of crying!', { mood: 'happy' }]]); return; }
    zt.call(this);
  };
  const pr = cb.actors.find((a) => a.name === 'Professor Thistlecog'), pt = pr.talk;
  pr.talk = function () { const ac = frostAccuseChoices(); if (ac.length) { say([['Professor Thistlecog', 'Yes, yes? Something on your mind?'], { choices: [...ac, ['Never mind.', []]] }]); return; } pt.call(this); };
  cb.actors.push(frostBuddy({ cond: () => F('frost_avalanche') && !F('frost_sleet_beaten') }));
})();

// ============================================================
// ACT 4 — THE EAST RIDGE (crevasses), THE UPDRAFT CHIMNEY, THE STORM CORE
// ============================================================
function frostFlakeGot() {
  const n = ['frost_flake1', 'frost_flake2', 'frost_flake3', 'frost_flake4', 'frost_flake5', 'frost_flake6'].filter((k) => S.collected[k]).length;
  toast(`Six-armed snow crystal! ${n} of 6`); sfx('magic');
  if (n >= 6) { badge('frost_b_crystals'); givePet('frost_puff'); }
}
const frostFlakeDraw = (c, t) => { c.save(); c.rotate(t * 0.8); frostFlake2D(c, 0, 0, 16, 6, '#bfefff'); c.restore(); };
const frostFlake = (n, x, y) => ({ key: 'frost_flake' + n, x, y, draw: frostFlakeDraw, onGet: frostFlakeGot });
const FROST_CREV_UPS = [
  { x1: 1600, x2: 1720, top: 110, bot: 740, lift: 420 },
  { x1: 2190, x2: 2320, top: 90, bot: 460, lift: 420 },
];
SCENES.frost_crevasse = {
  id: 'frost_crevasse', island: 'frost', name: 'East Ridge Crevasses', w: 3000, h: 760, ground: 'snow',
  grounds: [[0, 560, 460], [1000, 1400, 460], [1900, 2330, 460], [2400, 3000, 460]],
  walls: [{ x1: 2330, x2: 2400, top: 140 }],
  plats: [{ x: 1430, y: 640, w: 110, s: 'ice' }],
  exits: { left: { to: 'frost_cablebase', spawn: { x: 1420, y: 460 } }, right: { to: 'frost_updraft', spawn: { x: 80, y: 1820 } } },
  get music() { return frostMusic(); },
  mods: () => (frostGlideOn() ? { glide: 140 } : null),
  updrafts: FROST_CREV_UPS,
  bg: (c, sc) => frostSky(c, sc, { aurora: true, dusk: !frostClear() }),
  fx: (c) => frostSnow(c, { n: 120, wind: 200 }),
  back(c) {
    for (const [x1, x2] of [[560, 1000], [1400, 1900]]) { c.fillStyle = vgrad(c, 460, 760, ['#4a7bd8', '#0e1a3a']); c.fillRect(x1, 460, x2 - x1, 300); }
    rr(c, 2330, 140, 70, 330, 8); fs(c, '#bfe6ff', 3);
    for (const u of FROST_CREV_UPS) frostDrawUpdraft2D(c, u);
  },
  update(dt) { frostUpdrafts(dt, FROST_CREV_UPS); if (P.y > 730 && !fade.dir) frostCheckpointRespawn(this, 'Into the crevasse! Hold jump to glide, and ride the warm air up.'); },
  onEnter() {
    frostCheckpoint(this, 120, 460);
    if (F('frost_glide_got') && !F('frost_ch4')) { setF('frost_ch4'); setTimeout(() => chapterCard('Chapter 4', 'Into the Storm'), 300); setTimeout(() => { if (scene === SCENES.frost_crevasse && !dlg) say([['Flurry', 'Look at those gaps! Jump, then HOLD jump to glide across. And the shimmery warm air in the cracks? Glide into it and it lifts you UP!', { mood: 'wow' }]]); }, 3200); }
  },
  actors: [
    frostBuddy({ cond: () => F('frost_avalanche') && !F('frost_clear') }),
    { name: 'Trail Cairn', x: 300, y: 460, w: 70, h: 110, read: { title: 'Trail cairn', style: 'sign', text: '*EAST RIDGE.* Updraft Cup route, est. long ago.\n“Don’t fight the wind. Listen to it. It always tells you where it wants to go.” — scratched into the stone, signed *C.K.*' } },
  ],
  pickups: [
    { key: 'frost_c_cv1', coin: 5, x: 780, y: 320 }, { key: 'frost_c_cv2', coin: 5, x: 1200, y: 420 }, { key: 'frost_c_cv3', coin: 5, x: 2600, y: 420 },
    frostFlake(1, 800, 236), frostFlake(2, 1660, 140), frostFlake(3, 2365, 80),
    { key: 'frost_file2pick', x: 1480, y: 600, hidden: true, draw(c) { c.save(); c.rotate(-0.1); rr(c, -18, -13, 36, 26, 3); fs(c, '#f0e2b8', 2.5); frostSun(c, 0, 0, 8); c.restore(); }, onGet() { sagaFile('frost_file2'); sfx('secret'); toast('A yellowed newspaper clipping, wedged in the ice! (Island File)'); } },
  ],
  zones: [
    { x1: 1000, x2: 1080, enter() { frostCheckpoint(SCENES.frost_crevasse, 1060, 460); } },
    { x1: 1900, x2: 1980, enter() { frostCheckpoint(SCENES.frost_crevasse, 1960, 460); } },
    { x1: 2400, x2: 2480, enter() { frostCheckpoint(SCENES.frost_crevasse, 2460, 460); } },
  ],
};
const FROST_CHIM_UPS = [
  { x1: 240, x2: 360, top: 1400, bot: 1820, lift: 440 },
  { x1: 590, x2: 690, top: 1080, bot: 1500, lift: 440 },
  { x1: 860, x2: 970, top: 560, bot: 1160, lift: 440 },
  { x1: 330, x2: 440, top: 300, bot: 800, lift: 440 },
  { x1: 840, x2: 950, top: 60, bot: 470, lift: 440 },
];
SCENES.frost_updraft = {
  id: 'frost_updraft', island: 'frost', name: 'The Updraft Chimney', w: 1200, h: 1900, ground: 'snow',
  grounds: [[0, 1200, 1820]],
  walls: [{ x1: -40, x2: 30, top: -2000 }, { x1: 1170, x2: 1240, top: -2000 }],
  plats: [
    { x: 400, y: 1500, w: 290, s: 'ice' }, { x: 820, y: 1160, w: 320, s: 'rock' }, { x: 110, y: 800, w: 330, s: 'rock' },
    { x: 690, y: 470, w: 260, s: 'ice' }, { x: 60, y: 180, w: 700, s: 'rock' }, { x: 1010, y: 160, w: 140, s: 'ice' },
  ],
  exits: { left: { to: 'frost_crevasse', spawn: { x: 2940, y: 460 } } },
  get music() { return frostMusic(); },
  mods: () => (frostGlideOn() ? { glide: 140 } : null),
  updrafts: FROST_CHIM_UPS,
  bg(c) { c.fillStyle = vgrad(c, 0, H, ['#0e1530', '#24345e']); c.fillRect(0, 0, W, H); },
  back(c) {
    c.fillStyle = '#3a4668'; c.fillRect(0, 0, 40, 1900); c.fillRect(1160, 0, 40, 1900);
    for (const u of FROST_CHIM_UPS) { frostDrawUpdraft2D(c, u); c.fillStyle = '#ff9a5a'; rr(c, (u.x1 + u.x2) / 2 - 20, u.bot - 6, 40, 10, 4); c.fill(); }
  },
  update(dt) { frostUpdrafts(dt, FROST_CHIM_UPS); },
  hazards: () => [dropper(760, 600, 1150, 1.6, (c) => { circ(c, 0, 0, 12); fs(c, '#dff4ff', 2); }), dropper(520, 820, 1490, 1.3, (c) => { circ(c, 0, 0, 12); fs(c, '#dff4ff', 2); }, 1.2)],
  onEnter() {
    if (!F('frost_chimney_seen')) { setF('frost_chimney_seen'); setTimeout(() => { if (scene === SCENES.frost_updraft && !dlg) say([[null, 'A brass loudspeaker crackles somewhere far above.'], ['Sleet', '(through the speaker) Testing, testing. This is your FRIENDLY visiting scientist. Please turn back. Or don’t. The hail will sort you out.'], ['Flurry', 'Ignore him! See the warm air rising from those glowing vents? Jump in, hold jump, and ride it up!']]); }, 700); }
  },
  actors: [
    frostBuddy({ cond: () => F('frost_avalanche') && !F('frost_clear') }),
    { name: 'Storm Core Hatch', door: 'frost_core', spawn: { x: 120, y: 460 }, x: 200, y: 180, w: 90, h: 130, hint: 'Go in: the Storm Core' },
  ],
  pickups: [
    { key: 'frost_c_ud1', coin: 5, x: 500, y: 1466 }, { key: 'frost_c_ud2', coin: 5, x: 1060, y: 1126 }, { key: 'frost_c_ud3', coin: 5, x: 200, y: 766 },
    frostFlake(4, 1120, 640), frostFlake(5, 70, 560), frostFlake(6, 895, 300),
    { key: 'secret_frost_updraft', coin: 25, secret: true, x: 1080, y: 120 },
  ],
};

// ---------- THE STORM CORE: boss ----------
const frostCore = { phase: 1, hp: 6, state: 'idle', x: 750, y: 170, tx: 750, ty: 170, t: 0, throwT: 2, roamT: 3, hoverT: 0, hurtT: 0, frozenT: 0, vi: 0, lastVi: -1, gustT: 4, gust: 0, hits: 0, ouch: 0 };
const frostCoreValves = [{ x: 380, cool: 0, fire: 0 }, { x: 750, cool: 0, fire: 0 }, { x: 1120, cool: 0, fire: 0 }];
const FROST_CORE_UPS = [{ x1: 120, x2: 250, top: 70, bot: 460, lift: 460, on: () => frostCore.phase === 2 && frostCore.state !== 'idle' }, { x1: 1250, x2: 1380, top: 70, bot: 460, lift: 460, on: () => frostCore.phase === 2 && frostCore.state !== 'idle' }];
function frostCoreReset() {
  Object.assign(frostCore, { phase: 1, hp: 6, state: 'idle', x: 750, y: 170, tx: 750, ty: 170, t: 0, throwT: 2, roamT: 3, hoverT: 0, hurtT: 0, frozenT: 0, lastVi: -1, gustT: 4, gust: 0, ouch: 0 });
  for (const v of frostCoreValves) { v.cool = 0; v.fire = 0; }
  SCENES.frost_core.grounds[0][3] = undefined;
}
function frostCoreFire(i) {
  const v = frostCoreValves[i];
  if (F('frost_sleet_beaten')) { say([[null, 'The thaw valve hisses happily. Nobody to blast.']]); return; }
  if (v.cool > 0) { toast('The valve is still building up pressure…'); sfx('locked'); return; }
  v.cool = 2.0; v.fire = 0.9; sfx('steam'); shake(3, 0.2);
}
function frostCoreThrow(spread) {
  const B = frostCore;
  for (const off of spread) {
    const ft = 1.0, tx = P.x + off, ty = P.y - 50;
    projectiles.push({ x: B.x, y: B.y + 30, vx: (tx - B.x) / ft, vy: (ty - B.y - 30 - 0.5 * 800 * ft * ft) / ft, g: 800, r: 12, floor: 470,
      draw(c, p) { c.save(); c.translate(p.x, p.y); c.rotate(T * 6); frostFlake2D(c, 0, 0, 12, 8, '#ffffff'); c.restore(); } });
  }
  sfx('whoosh');
}
function frostCoreHit() {
  const B = frostCore; if (B.state === 'hurt' || B.state === 'dead') return;
  B.hp = bossHit(1); B.state = 'hurt'; B.hurtT = 1.4; projectiles = [];
  burst(B.x, B.y, ['#ffffff', '#bfe6ff', '#ffe1a0'], 24);
  const line = { 5: 'Steam?! In MY storm core? How… how WARM of you!', 3: 'OOF! Get OFF my pressure valve, you gliding gremlin!', 1: 'My propeller! You FROZE my PROPELLER?!' }[B.hp];
  if (line) toast('Sleet: “' + line + '”');
}
function frostCoreStomp() {
  const B = frostCore; if (B.phase !== 2 || B.state === 'hurt') return;
  frostCoreHit(); P.vy = -760; P.vx = (P.x < 750 ? -1 : 1) * 320; P.onGround = false; P.plat = null; sfx('boing');
  toast('CLONK! You stomp on the pressure release!');
}
function frostCorePhase(n) {
  const B = frostCore; B.phase = n; B.state = 'talk'; projectiles = [];
  const lines = n === 2
    ? [['Sleet', 'ENOUGH! Up, up and AWAY! Let’s see you steam me up HERE!', { mood: 'smug' }], [null, 'The storm pod soars up out of reach. Below you, the floor vents clank open and warm air roars upward.'], ['Flurry', 'Warm air by the walls! Jump in and HOLD jump to rise. Then glide over and land on his bubble!', { mood: 'wow' }]]
    : [['Sleet', 'OVERLOAD! MAXIMUM STORM! Let’s see you touch me NOW!', { mood: 'smug' }], [null, 'A whirlwind wraps around the pod. Ice spreads across the floor. It’s slippery!'], ['Flurry', 'He’s spinning too fast to touch! But I can FREEZE his propeller!', { mood: 'wow' }], [null, 'When Sleet is right over a valve, press Q (or the Power button, or click Flurry). Then open that valve!']];
  say(lines, () => { B.state = n === 2 ? 'high' : 'sweep'; B.throwT = 1.5; if (n === 3) SCENES.frost_core.grounds[0][3] = 'ice'; });
}
function frostCoreFreeze() {
  const B = frostCore;
  if (B.phase !== 3 || B.state !== 'sweep') { say([['Flurry', B.phase < 3 ? 'Not yet! Steam him first. I’ll tell you when I can help!' : 'Hang on, he’s not spinning yet!']]); return; }
  const vi = frostCoreValves.findIndex((v) => Math.abs(v.x - B.x) < 120);
  if (vi < 0) { say([['Flurry', 'Not yet! Wait till he’s right over a valve, then press Q. The glowing ring shows which one!']]); return; }
  B.state = 'frozen'; B.vi = vi; B.frozenT = 4.2; B.tx = frostCoreValves[vi].x; B.ty = 300; sfx('crack'); flash('#dff6ff', 0.6);
  toast('Flurry: “FREEZE!” The propeller ices up and the pod sinks! Open that valve!');
}
function frostCoreUpdate(dt) {
  const B = frostCore; B.t += dt;
  for (let i = 0; i < 3; i++) {
    const v = frostCoreValves[i]; v.cool = Math.max(0, v.cool - dt); v.fire = Math.max(0, v.fire - dt);
    if (v.fire > 0.1 && (B.state === 'hover' || B.state === 'frozen') && Math.abs(B.x - v.x) < 85 && B.y > 240) frostCoreHit();
  }
  if (B.state === 'idle' || B.state === 'talk' || B.state === 'dead') return;
  const mv = (sp) => { const dx = B.tx - B.x, dy = B.ty - B.y, d = Math.hypot(dx, dy); if (d > 2) { const s = Math.min(d, sp * dt); B.x += dx / d * s; B.y += dy / d * s; } return d; };
  if (B.state === 'roam') {
    if (mv(250) < 10) { B.tx = 300 + Math.random() * 900; B.ty = 140 + Math.random() * 60; }
    B.throwT -= dt; if (B.throwT <= 0) { B.throwT = B.hp >= 6 ? 1.8 : 1.4; frostCoreThrow(B.hp >= 6 ? [0] : [-80, 0, 80]); }
    B.roamT -= dt;
    if (B.roamT <= 0) { let vi; do { vi = Math.floor(Math.random() * 3); } while (vi === B.lastVi); B.vi = vi; B.lastVi = vi; B.state = 'dive'; B.tx = frostCoreValves[vi].x; B.ty = 300; sfx('whistle'); }
  } else if (B.state === 'dive') {
    if (mv(340) < 6) { B.state = 'hover'; B.hoverT = Math.max(2.3, Math.abs(P.x - frostCoreValves[B.vi].x) / 290 + 1.2); }
  } else if (B.state === 'hover') {
    B.y = 300 + Math.sin(B.t * 5) * 8; B.hoverT -= dt;
    if (B.hoverT <= 0) { B.state = 'roam'; B.roamT = 2.8; B.tx = 300 + Math.random() * 900; B.ty = 150; }
  } else if (B.state === 'high') {
    B.tx = 750 + Math.sin(B.t * 0.35) * 420; B.ty = 250 + Math.sin(B.t * 0.9) * 16; mv(300);
    B.throwT -= dt; if (B.throwT <= 0) { B.throwT = 2.4; frostCoreThrow([0]); }
    B.gustT -= dt; if (B.gustT <= 0) { B.gustT = 4.5; B.gust = 1.2; sfx('whoosh'); toast('Sleet’s fans blast a gust across the floor!'); }
  } else if (B.state === 'sweep') {
    B.tx = 750 + Math.sin(B.t * 0.55) * 440; B.ty = 240 + Math.sin(B.t * 1.7) * 14; mv(260);
    B.throwT -= dt; if (B.throwT <= 0) { B.throwT = 1.7; frostCoreThrow([-60, 60]); }
    if (hitCircle(B.x, B.y + 10, 78)) hurt(B.x, 1.1);
  } else if (B.state === 'frozen') {
    mv(300); B.frozenT -= dt; if (B.frozenT <= 0) { B.state = 'sweep'; B.ty = 240; toast('The ice cracks off his propeller. Try again!'); }
  } else if (B.state === 'hurt') {
    B.hurtT -= dt; B.ty = 150; B.tx = 750; mv(280);
    if (B.hurtT <= 0) {
      if (B.hp <= 0) { frostCoreBeaten(); return; }
      if (B.hp === 4 && B.phase === 1) { frostCorePhase(2); return; }
      if (B.hp === 2 && B.phase === 2) { frostCorePhase(3); return; }
      B.state = B.phase === 1 ? 'roam' : B.phase === 2 ? 'high' : 'sweep'; B.roamT = 2.4; B.throwT = 1;
    }
  }
  if (B.gust > 0) { B.gust -= dt; if (P.onGround && P.x > 260 && P.x < 1240) P.x += (P.x < 750 ? -1 : 1) * 180 * dt; }
}
function frostCoreBeaten() {
  const B = frostCore; B.state = 'dead'; bossBar(null); projectiles = []; SCENES.frost_core.grounds[0][3] = undefined;
  cutscene([
    { do: () => { sfx('crack'); shake(14, 1.4); flash('#ffffff', 0.9); B.tx = 900; B.ty = 430; } },
    { wait: 1.4 },
    { do: () => { B.state = 'crashed'; frostCore.sleetOut = true; sfx('thud'); shake(10, 0.5); burst(980, 420, ['#ffffff', '#dfeaff'], 30, 360); } },
    { say: [[null, 'The storm pod sputters, spins and crashes to the floor with a mighty KER-THUNK. Sleet shoots out of the hatch… and lands head-first in a snowdrift.'], [null, 'Two boots wiggle in the air.'], ['Flurry', 'HA! Who’s stuck in the snow NOW?', { mood: 'happy' }]] },
    { do: () => { frostCore.sleetUp = true; sparkle(1000, 420, '#bfefff', 20); sfx('crack'); } },
    { say: [['Sleet', 'Pfft! PTOO! You… you meddling… GLIDING… CHILD!', { mood: 'sad' }],
      [null, 'Flurry blows a frosty puff at his boots. Crackle! Sleet’s feet are frozen into a big block of ice.'],
      ['Flurry', 'There. Now you can’t sneak off. Just like poor Rumbleton’s bottom.'],
      [null, 'Something glints in the nose of the wrecked pod. The tuning crystal!']] },
    { do: () => { give('frost_crystal'); if (!frostCore.ouch) badge('frost_b_untouched'); snapPhoto('Sleet gets snowed under', 'frost_p_boss'); setF('frost_core_won'); setMusic('frostclear'); } },
    { wait: 0.6 },
    { say: [['Flurry', 'Quick! Let’s get that crystal back into Nimbus. The RIGHT way round this time!'], [null, 'Flurry slides Sleet’s ice block down the hatch like a sledge. WHEEE… THUD.']] },
    { do: () => setF('frost_sleet_beaten') },
    { scene: 'frost_control', spawn: { x: 380, y: 460 } },
    { say: [['Professor Thistlecog', 'I took… the stairs… ALL of them! Ziggy is still wrestling the cable back on. Did I miss anything?', { mood: 'wow' }], ['Flurry', 'Only EVERYTHING. We beat Sleet! Now put the crystal in, {name}!']] },
  ]);
}
SCENES.frost_core = {
  id: 'frost_core', island: 'frost', name: 'The Storm Core', w: 1500, h: 540, ground: 'metal',
  grounds: [[0, 1500, 460]],
  plats: [{ x: 0, y: -999, w: 210, s: 'metal', draw: () => {}, model3d: () => {}, cond: () => frostCore.phase === 2 && frostCore.state === 'high', onLand() { frostCoreStomp(); } }],
  get music() { return F('frost_sleet_beaten') ? frostMusic() : 'frostboss'; },
  mods: () => (frostGlideOn() ? { glide: 140 } : null),
  updrafts: FROST_CORE_UPS,
  bg(c) { c.fillStyle = vgrad(c, 0, H, ['#0c1026', '#22305a']); c.fillRect(0, 0, W, H); },
  back(c) {
    c.fillStyle = '#5a4a30'; c.beginPath(); c.arc(750, 520, 720, Math.PI, 0); c.fill(); c.fillStyle = '#2a2440'; c.beginPath(); c.arc(750, 520, 680, Math.PI, 0); c.fill();
    const g = c.createRadialGradient(750, 90, 0, 750, 90, 120); g.addColorStop(0, 'rgba(160,230,255,.9)'); g.addColorStop(1, 'rgba(160,230,255,0)'); c.fillStyle = g; circ(c, 750, 90, 120); c.fill();
    for (const u of FROST_CORE_UPS) frostDrawUpdraft2D(c, u);
  },
  front(c) {
    const B = frostCore; if (F('frost_sleet_beaten') || B.state === 'idle') return;
    c.save(); c.translate(B.x, B.y); ell(c, 0, 0, 70, 46); fs(c, '#c98a3a', 3); circ(c, 0, -24, 34); c.fillStyle = 'rgba(190,230,255,.6)'; c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); frostSun(c, 0, 18, 14);
    if (B.state === 'sweep') { c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 4; for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(0, 0, 80 + i * 8, 40 + i * 10, T * 6 + i, 0, 5); c.stroke(); } }
    c.restore();
  },
  update(dt) {
    if (!F('frost_sleet_beaten')) frostCoreUpdate(dt);
    else if (frostCore.state === 'dead' || frostCore.state === 'crashed') { const B = frostCore; B.x += (B.tx - B.x) * Math.min(1, dt * 3); B.y += (B.ty - B.y) * Math.min(1, dt * 3); }
    frostUpdrafts(dt, FROST_CORE_UPS);
    const p = this.plats[0]; p.x = frostCore.x - 105; p.y = frostCore.y - 128;
    if (P.hurtT > 1.1 && !F('frost_sleet_beaten') && !frostCore._ouchLatch) { frostCore._ouchLatch = true; frostCore.ouch++; } else if (P.hurtT <= 0) frostCore._ouchLatch = false;
  },
  onPower() { if (frostCore.phase === 3 && !F('frost_sleet_beaten')) { frostCoreFreeze(); return true; } return false; },
  onEnter() {
    if (F('frost_sleet_beaten')) { frostCore.state = 'crashed'; frostCore.sleetUp = false; frostCore.x = 900; frostCore.y = 430; return; }
    frostCoreReset(); projectiles = [];
    let release = false;
    cutscene([
      { cam: 750, y: 200, t: 1.0 },
      { say: [[null, 'Inside Nimbus’s dome, a storm spins around a cage of brass. At its heart, the pressure gauge swings into the red.'],
        [null, 'A storm pod hangs from a fat cable plugged into the cage. In its nose, jammed in backwards, glows the tuning crystal.'],
        ['Sleet', 'Go away. The hotel is closed to complaints.', { mood: 'smug' }],
        ['Sleet', 'Every time the wind dies I can hear that woman on the radio. I thought if I turned it up enough…'],
        ['Sleet', 'I can still hear her. Why can I still hear her?'],
        ['Flurry', 'Steam melts his ice shield! Open a thaw valve when he swoops low over it!'],
        ...(F('frost_accused') ? [
          [null, 'A red ribbon flutters from the pod’s power cable. Professor Thistlecog listened.'],
          { choices: [
            ['Pull the emergency release.', [[null, 'One tug and a whole knot of cables comes loose. The propeller slows to a lazy tick.'], () => { release = true; }]],
            ['I’ll take him on with the valves!', []],
          ] },
        ] : [])] },
      { cam: null },
    ], () => {
      if (release) { frostCoreBeaten(); return; }
      bossBar({ name: 'Sleet’s Storm Pod', max: 6, col: '#7fd0ff' }); frostCore.state = 'roam'; frostCore.roamT = 2.5;
    });
  },
  onExit() { projectiles = []; bossBar(null); },
  actors: [
    { name: 'Vent Hatch', door: 'frost_updraft', spawn: { x: 200, y: 180 }, x: 60, y: 460, w: 70, h: 110, hint: 'Exit: Updraft Chimney', lock: () => (F('frost_sleet_beaten') || frostCore.state === 'idle' ? null : 'No running away now! Flurry’s counting on you.') },
    { name: 'Hatch to Control Room', door: 'frost_control', spawn: { x: 380, y: 460 }, x: 1440, y: 460, w: 80, h: 110, cond: () => F('frost_sleet_beaten') },
    { name: 'West Thaw Valve', x: 380, y: 460, w: 90, h: 130, hint: 'Open: West Thaw Valve', talk() { frostCoreFire(0); } },
    { name: 'Middle Thaw Valve', x: 750, y: 460, w: 90, h: 130, hint: 'Open: Middle Thaw Valve', talk() { frostCoreFire(1); } },
    { name: 'East Thaw Valve', x: 1120, y: 460, w: 90, h: 130, hint: 'Open: East Thaw Valve', talk() { frostCoreFire(2); } },
    frostBuddy({ cond: () => !F('frost_sleet_beaten') || !F('frost_clear'), talk() { if (!F('frost_sleet_beaten') && frostCore.phase === 3) { frostCoreFreeze(); return; } say([['Flurry', frostCore.phase === 1 ? 'Wait till he swoops low over a valve, then open THAT valve!' : frostCore.phase === 2 ? 'Jump into the warm air by the walls, hold jump to rise, then glide onto his bubble!' : 'Go go go!']]); } }),
    { name: 'Sleet', x: 750, y: 200, look: FROST_LOOK.sleetHotel, voice: 0.8, passive: true, h: 118,
      cond: () => { const B = frostCore; if (B.state === 'idle') return false; if (B.state === 'crashed') return !!B.sleetUp && !F('frost_sleet_beaten'); return !F('frost_sleet_beaten'); },
      update(dt, a) { if (frostCore.state === 'crashed') { a.x = 1060; a.y = 460; } else { a.x = frostCore.x; a.y = frostCore.y + 6; } a.face = P.x < a.x ? -1 : 1; } },
  ],
  pickups: [],
};

// ============================================================
// THE TWIST on the station roof (replaces the old Flurry ending)
// ============================================================
let frostTwistOn = 0;   // 0 hidden, 1 professor, 2 unmasked
(function frostRoofV3() {
  const roof = SCENES.frost_roof;
  roof.actors.push(
    { name: 'Professor Sleet', x: 110, y: 460, look: FROST_LOOK.sleet, voice: 0.8, passive: true, cond: () => frostTwistOn === 1 },
    { name: 'Sleet', x: 110, y: 460, look: FROST_LOOK.sleetHotel, voice: 0.8, passive: true, cond: () => frostTwistOn === 2 },
  );
  const oe = roof.onEnter;
  roof.onEnter = function () {
    frostTwistOn = 0;
    if (F('frost_twist') && !F('frost_avalanche')) { frostBoss.state = 'idle'; setTimeout(() => goScene('frost_avalanche', { x: 160, y: 300 }), 50); return; }
    oe.call(this);
  };
  const hatch = roof.actors.find((a) => a.name === 'Hatch'), hl = hatch.lock;
  hatch.lock = () => (F('frost_twist') && !F('frost_sleet_beaten') ? 'The hatch is jammed with ice. The storm core is sealed.' : hl());
})();
function frostTwist() {
  const B = frostBoss; B.state = 'beaten'; B.tx = P.x + (P.x < 750 ? 120 : -120); B.ty = 420;
  scene.grounds[0][3] = undefined; projectiles = [];
  const sleetTo = () => clamp(P.x - 150, 260, 1300);
  setTimeout(() => cutscene([
    { say: [
      [null, 'Flurry tumbles out of the sky and lands on the roof with a soft, sad PUFF.'],
      ['Flurry', 'Fine! FINE! You win! Take your silly sensible weather!', { mood: 'sad' }],
      { choices: [
        ['Why did you take the crystal?', [['Flurry', 'Because Nimbus only makes snow at three in the morning, when everyone’s ASLEEP! Nobody plays in the snow any more!', { mood: 'sad' }]]],
        ['Are you okay?', [['Flurry', 'No! Snow imps are made of snow days. And there aren’t ANY. Not real ones, where everybody comes out to play.', { mood: 'sad' }]]],
      ] },
      ['Flurry', 'And anyway, it wasn’t even MY idea! The nice professor said it would be FUN!'],
      ['me', 'Professor Thistlecog?'],
      ['Flurry', 'No, the OTHER one! Tall. Clipboard. Funny patch on his coat. Professor SLEET!'],
      ['Flurry', 'He said if I hid the crystal, it would snow FOREVER and everyone would come out to play. He even gave me a shiny badge. Look!'],
    ] },
    { do: () => frostBadgeNote(), until: () => !modalOpen() },
    { say: [['me', F('frost_clue_blank') ? 'The Sun Hotel emblem. It’s on Sleet’s clipboard too!' : 'That sun is on every sign at the hotel.'], ['Flurry', 'Here. Nimbus’s crystal. I kept it polished. I’m not a MONSTER.']] },
    { do: () => { give('frost_crystal', true); frostTwistOn = 1; const a = storyActor('Professor Sleet'); if (a) { a.x = 110; a.walkTo = null; } } },
    { walk: 'Professor Sleet', to: sleetTo(), speed: 170 },
    { say: [['Professor Sleet', 'Bravo! BRAVO! You caught the little menace! What a hero. What a STAR.', { mood: 'happy' }],
      ['Professor Sleet', 'Now hand me that crystal, there’s a good child. I’ll put it somewhere… safe.'],
      ['Flurry', 'That’s HIM! That’s the one who told me to do it!', { mood: 'wow' }]] },
    { do: () => { take('frost_crystal'); sfx('whoosh'); shake(6, 0.4); flash('#dff6ff', 0.5); burst(P.x, P.y - 60, ['#bfefff', '#ffffff'], 18); } },
    { say: [[null, 'Sleet flicks a brass gadget on his wrist. WHOOSH! A tiny whirlwind snatches the crystal right out of your hand.'], ['Professor Sleet', 'Ahem. Allow me to introduce myself. Properly.']] },
    { do: () => { const a = storyActor('Professor Sleet'), x = a ? a.x : sleetTo(); frostTwistOn = 2; const b = storyActor('Sleet'); if (b) b.x = x; sfx('magic'); flash('#c9a24a', 0.5); } },
    { wait: 0.4 },
    { do: () => snapPhoto('Pro-FAKE-sor Sleet, unmasked!', 'frost_p_unmask') },
    { say: [[null, 'He rips the patch off his coat. Underneath, stitched in brass thread: the nine-pointed sun of the Sun Hotel.'],
      ['Sleet', 'Professor? Proprietor, actually. The Sun Hotel. We guarantee an uninterrupted view.', { mood: 'smug' }],
      ['Sleet', 'A lift inspector came to close my private line. Can’t write a ticket if she can’t see the cable.'],
      ['Sleet', 'A little more snow and I can keep the whole valley closed until I get those brakes fixed.'],
      ['Flurry', 'You made me bury the family’s tracks! I thought we were playing hide and seek!', { mood: 'sad' }],
      ['Sleet', 'I told you to keep them hidden a little longer. Now I’ll have to do it myself.']] },
    { walk: 'Sleet', to: 110, speed: 300 },
    { do: () => { frostTwistOn = 0; sfx('door'); } },
    { wait: 1.0 },
    { do: () => { shake(10, 1.6); sfx('thud'); } },
    { say: [[null, 'From deep below, Nimbus booms: “CRYSTAL… INSERTED… BACKWARDS. PRESSURE… RISING. AH… AHHH…”'], ['Flurry', 'Oh no. Oh no no no. That’s the BIG sneeze face.']] },
    { do: () => { flash('#ffffff', 1); shake(24, 2.2); sfx('crack'); sfx('steam'); } },
    { wait: 1.1 },
    { say: [[null, 'AAAAH-CHOOOOOOOOOOO!'], [null, 'The whole mountain shudders. Above the station, a crack zigzags across the snowfield… and the snow begins to SLIDE.'], ['Flurry', 'That’s not a sneeze. That’s an AVALANCHE! RUN!', { mood: 'wow' }]] },
    { do: () => { setF('frost_boss'); setF('frost_twist'); setMusic('frostboss'); } },
    { scene: 'frost_avalanche', spawn: { x: 160, y: 300 } },
  ]), 1100);
}

// ============================================================
// FINALE in the control room: tune Nimbus and locate Cabin Zero
// ============================================================

(function frostControlV3() {
  const ctrl = SCENES.frost_control;
  frost3Actor('frost_control', 'Flurry').cond = () => F('frost_sleet_beaten');
  const prof = frost3Actor('frost_control', 'Professor Thistlecog'); prof.cond = () => F('frost_door_thawed') && (!F('frost_twist') || F('frost_sleet_beaten'));
  const pt = prof.talk;
  prof.talk = function () {
    if (frostFinalePending()) { frostFinale3(); return; }
    if (F('frost_sleet_beaten') && !F('frost_crystal_in')) { say([['Professor Thistlecog', 'The crystal! Put it into Nimbus’s chest. Gently. The RIGHT way round.']]); return; }
    if (F('frost_epilogue')) { say([['Professor Thistlecog', 'Nimbus has opened a weather request line. Eight requests for sunshine and one for rain. From a mushroom.']]); return; }
    const ac = frostAccuseChoices(); if (ac.length) { say([['Professor Thistlecog', 'Hmm? Something to tell me?'], { choices: [...ac, ['Never mind.', []]] }]); return; }
    pt.call(this);
  };
  ctrl.actors.push(
    { name: 'Sleet', x: 200, y: 460, look: FROST_LOOK.sleetHotel, voice: 0.8, cond: () => F('frost_sleet_beaten') && !F('frost_epilogue_esc'),
      face: 1,
      talk() { say([['Sleet', F('frost_clear') ? 'Do you think your friends downstairs would accept a voucher?' : rnd(['My feet are cold. Is this what “irony” feels like?', 'You’ll never tune it. The settings are scrambled, and I didn’t write them down. Ha!', 'Release me this instant! I have a very important… blizzard to attend.'])]]); } },
    { name: 'Ice Block', x: 200, y: 460, w: 60, h: 40, passive: true, cond: () => F('frost_sleet_beaten') && !F('frost_epilogue_esc'), draw(c) { rr(c, -34, -36, 68, 36, 8); c.fillStyle = 'rgba(190,235,255,.75)'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke(); } },
  );
  const con = frost3Actor('frost_control', 'Tuning Console'), ct = con.talk;
  con.talk = function () { if (frostFinalePending()) { frostFinale3(); return; } ct.call(this); };
  const oe = ctrl.onEnter;
  ctrl.onEnter = function () {
    if (oe) oe.call(this);
    if (frostFinalePending()) storyLater(0.8, () => { if (scene === ctrl && mode === 'play' && frostFinalePending() && !cutActive() && !dlg && !modalOpen() && !fade.dir) frostFinale3(); });
  };
})();
// A passenger can vanish in plain sight on a sunny mountain. Read the landscape,
// dust the mirrors, then pilot two different flights across the same six gaps.
function frostRescuePuzzle(leg = 0, checkpoint, clearLeg) {
  const ground = [0, 1, 1, 2, 1, 2, 2];
  const storms = back => {
    const clouds = [[1, 3], [2, 2], [3, 3]];
    if ((back ? 2 : 1) !== clearLeg) clouds.push([4, 2]);
    if (back) clouds.push([4, 3]);
    return clouds;
  };
  const X = (i) => 68 + 100 * i, Y = (j) => 286 - 64 * j;
  const arrival = ['The radio crackles. “We see two firs below us. The sun is on our left.”',
    clearLeg === 1 ? 'Signal crew has cleared the middle cloud. Fly right to Cabin Zero.' : 'Snow on a second cable! Fly right to Cabin Zero. Avoid the storm clouds.',
    clearLeg === 2 ? 'Signal crew opened a path at cabin height. Fly left to the lodge.' : 'Passengers aboard. A new cloud! Fly left to the lodge. Steam is limited.'];
  function enter(st, n) {
    st.leg = n; st.x = n === 2 ? 6 : 0; st.y = n === 2 ? 2 : 0;
    st.steam = 1; st.trail = []; st.msg = arrival[n];
    if (checkpoint) checkpoint(n);
    sfx('magic');
  }
  function move(st, i) {
    if (st.done) return;
    if (st.leg === 0) {
      if (i === 2) { enter(st, 1); return; }
      if (i < 2) {
        st.dust = i;
        st.msg = i ? 'Two firs, but the sun is on the right. No tracks in the sky.' : 'The snow catches on one tall fir. No cable here.';
        sfx('whoosh');
      }
      return;
    }
    const back = st.leg === 2, x = st.x + (back ? -1 : 1), y = st.y + 1 - i;
    if (i === 3) {
      const last = st.trail.pop();
      if (last) { st.glide = null; Object.assign(st, last); st.msg = 'Back one gust. Try a different height.'; sfx('tick'); }
      else st.msg = 'This is the start of this flight.';
      return;
    }
    const fail = (msg) => { st.msg = msg; sfx('bong'); };
    if (back && i === 0 && !st.steam) return fail('Out of steam. Undo a gust to change where you use it.');
    if (y < ground[x]) return fail('That gust would send us into the ridge. Choose a higher route.');
    if (y > 3) return fail('Above the flight ceiling. We can’t go higher.');
    if (storms(back).some(([a, b]) => a === x && b === y)) return fail('Thundercloud! Go around it. Undo works all the way back.');
    if (x === 6 && y !== 2) return fail('Too high to dock. Line up with the cabin.');
    if (x === 0 && y !== 0) return fail('We must land by the lodge door. Start descending earlier.');
    st.glide = { x: st.x, y: st.y, start: st.now || 0 };
    st.trail.push({ x: st.x, y: st.y, steam: st.steam });
    if (back && i === 0) st.steam--;
    st.x = x; st.y = y; sfx('whoosh');
    st.msg = back ? 'The load pulls us down. Only steam can lift the cabin.' : 'Catch the cabin at the far end of the snow trail.';
    if (x === 6) enter(st, 2);
    if (x === 0) { st.done = true; st.msg = 'Home! Four little hands draw hearts in the steamed-up windows.'; }
  }
  return {
    title: 'The invisible gondola', w: 736, h: 452, solveDelay: 1400,
    hint: 'Dust a slope with snow. Then fly one column per gust. The white dots show open sky. Use the buttons or keys 1–3 and U to undo.',
    init: () => ({ leg, x: leg === 2 ? 6 : 0, y: leg === 2 ? 2 : 0, steam: 1, trail: [], done: false, msg: arrival[leg] }),
    draw(c, st, t) {
      const back = st.leg === 2; st.now = t;
      c.fillStyle = vgrad(c, 0, 352, ['#4e88bd', '#f3bfac', '#fff0d7']); c.fillRect(0, 0, 736, 452);
      for (const r of [47, 38, 30]) { circ(c, 488, 100, r); c.fillStyle = r === 30 ? '#fffbd9' : '#fff7bc55'; c.fill(); }
      for (let i = 0; i < 12; i++) {
        const x = i * 71, y = 148 + hash(i + 7) * 85;
        c.beginPath(); c.moveTo(x - 159, 340); c.lineTo(x, y); c.lineTo(x + 159, 340); c.fillStyle = '#a79bc4'; c.fill();
        c.beginPath(); c.moveTo(x - 47, y + 56); c.lineTo(x, y); c.lineTo(x + 43, y + 52); c.lineTo(x + 3, y + 36); c.lineTo(x - 6, y + 47); c.lineTo(x - 24, y + 39); c.fillStyle = '#f6eff2'; c.fill();
      }
      const heading = ['Search the valley', 'Outward flight    →    Cabin Zero', 'Return flight    ←    The Toasty Mitten'][st.leg];
      rr(c, 143, 9, 450, 46, 23); fs(c, '#253455', 2, '#a2c3ec'); frostText(c, heading, 368, 33, 21, '#fff7dc');
      if (!st.leg) {
        for (let i = 0; i < 3; i++) {
          const x = 124 + i * 244;
          ell(c, x, 352, 164, 65); fs(c, '#f0f5ff', 2, '#8e94c7');
          frostPineArt(c, x - 22, 313, 108, 23 + i);
          if (i) frostPineArt(c, x + 27, 308, 89, 32 + i);
          if (i === st.dust) for (let k = 0; k < 67; k++) {
            const dx = x - 98 + hash(k) * 196, dy = 61 + (hash(k + 1) * 244 + t * 56) % 244;
            circ(c, dx, dy, 2.6); c.fillStyle = '#ffffff'; c.fill();
          }
          frostPlaque(c, x, 328, ['West', 'Middle', 'East'][i], '#fff3db', 16);
        }
      } else {
        for (let i = 0; i < ground.length; i++) {
          const x = X(i), y = Y(ground[i]) + 36;
          rr(c, x - 51, y, 102, 367 - y, 11); fs(c, '#586693', 3, '#35426c');
          for (let k = 0; k < 4; k++) {
            rr(c, x - 41 + k * 22, y + 11, 8, 32 + hash(k + x) * 36, 4); c.fillStyle = '#6d80aa'; c.fill();
          }
          frostSnowCap(c, x - 51, x + 51, y, 10, i + 1);
          for (let j = ground[i]; j <= 3; j++) { circ(c, x, Y(j), 6); fs(c, '#fffefa', 2, '#414574'); }
        }
        frostDistantCabin(c, X(0), 323, .62);
        for (const [i, j] of storms(back)) {
          const x = X(i), y = Y(j) + 2 * Math.sin(t + j);
          c.fillStyle = '#40395d'; ell(c, x, y + 2, 36, 14); c.fill(); circ(c, x - 6, y - 6, 17); c.fill(); circ(c, x + 12, y - 2, 14); c.fill();
          c.beginPath(); c.moveTo(x + 2, y - 14); c.lineTo(x - 11, y + 4); c.lineTo(x, y + 4); c.lineTo(x - 5, y + 21); c.lineTo(x + 12, y - 2); c.lineTo(x + 3, y - 2); fs(c, '#ffdc79', 1.4);
        }
        if (st.trail.length) {
          c.strokeStyle = '#fbf5ce'; c.lineWidth = 3; c.setLineDash([5, 5]); c.beginPath();
          for (const p of st.trail) c.lineTo(X(p.x), Y(p.y));
          c.lineTo(X(st.x), Y(st.y)); c.stroke(); c.setLineDash([]);
        }
        c.strokeStyle = '#fbffff'; c.lineWidth = 5; c.beginPath(); c.moveTo(585, 92); c.lineTo(756, 149); c.stroke();
        if (!back) for (let i = 0; i < 28; i++) { circ(c, 599 + hash(i) * 131, 69 + (hash(i + 1) * 122 + t * 44) % 122, 2); c.fillStyle = '#fff'; c.fill(); }
        const glide = st.glide, u = glide ? clamp((t - glide.start) / .34, 0, 1) : 1;
        const dx = glide ? X(glide.x) + (X(st.x) - X(glide.x)) * u : X(st.x);
        const dy = glide ? Y(glide.y) + (Y(st.y) - Y(glide.y)) * u - Math.sin(u * Math.PI) * 8 : Y(st.y);
        c.save(); c.translate(dx, dy + (back ? 3 : 25)); c.scale(back ? -1 : 1, 1);
        drawKitefish(c, t, back ? .26 : .36); c.restore();
        c.save(); c.translate(back ? dx : X(6), back ? dy + 31 : Y(2) + 30);
        if (back) c.rotate(.15 * Math.sin(u * Math.PI * 2));
        c.scale(back ? .24 : .33, back ? .24 : .33);
        frostGondola(c, 0, 0, t);
        for (const x of [-34, 0, 34]) {
          const y = x === 0 ? -99 : -88;
          circ(c, x, y, 15); fs(c, x === 0 ? '#b96544' : '#f0aa71', 2);
          for (const d of [-5, 5]) { circ(c, x + d, y, 2); c.fillStyle = INK; c.fill(); }
          rr(c, x - 16, y - 14, 32, 10, 4); fs(c, x === 0 ? '#81e2ac' : '#ffcb53', 2);
        }
        frostGondola(c, 0, 0, t, { front: true, label: 'ZERO' }); c.restore();
      }
      c.fillStyle = '#182640'; c.fillRect(0, 350, 736, 102);
      c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fffbdf'; c.fillText(st.msg, 368, 373, 702);
      const buttons = !st.leg ? ['Snow west', 'Snow middle', 'Snow east'] : back ? ['Steam ↑  ×' + st.steam, 'Warm air ←', 'Coast ↓', 'Undo'] : ['Warm air ↑', 'Breeze →', 'Chill ↓', 'Undo'];
      const width = 720 / buttons.length;
      buttons.forEach((name, i) => pzButton(c, 13 + i * width, 394, width - 10, 47, name, false, i === 3 ? '#cecee8' : ['#ffcf95', '#f7f7e3', '#b4e6ff'][i]));
    },
    click(x, y, st) {
      const count = st.leg ? 4 : 3, width = 720 / count;
      for (let i = 0; i < count; i++) if (inRect(x, y, 13 + i * width, 394, width - 10, 47)) { move(st, i); return; }
    },
    key(code, st) { const i = ['Digit1', 'Digit2', 'Digit3', 'KeyU'].indexOf(code); if (i >= 0) move(st, i); },
    check: (st) => st.done,
  };
}
function frostFindZero() {
  const launch = () => {
    const def = frostRescuePuzzle(getF('frost_flight', 0), (leg) => setF('frost_flight', leg), getF('frost_clear_leg'));
    def.onSolve = () => { setF('frost_home'); frostFinale3(); };
    openPuzzle(def);
  };
  if (F('frost_radio')) { launch(); return; }
  say([
    ['Nimbus', 'PREVIEWING PERFECT DAY. VISIBILITY… ONE HUNDRED PERCENT.'],
    [null, 'A gap opens in the clouds. A little voice crackles through the radio.'],
    ['Pipkin', 'Cabin Zero to anyone. Mum’s out of tissues for drawing SOS on the window.'],
    ...(S.voyages?.frost?.ending === 0 ? [['Pipkin', 'There’s a puppy on skates down there. Bess, you have to see this.']]
      : S.voyages?.frost?.ending === 1 ? [['Pipkin', 'That dog in the conductor’s cap is looking straight at us! Mum, I think somebody knows we’re here.']] : []),
    ['Sleet', 'My hotel promised a view without cables. So I put mirrors on each side of the cabin. Even the grip is polished silver.'],
    ['me', 'You left a whole family up there?'],
    ['Sleet', 'I told them they could have a late checkout.'],
    ['Flurry', 'Mirrors. That’s why every snowflake came back with a tiny ME on it. I can make it snow again! Just a little.'],
    ['Professor Thistlecog', 'I can lend you one burst of steam for the tow home. First find the cabin, then fly the rescue kite to it.'],
    ...(F('frost_relay') ? [
      ['Ziggy', 'Outpost here! The penguins have a fan that can push one storm cloud off course. When should they use it?'],
      { choices: [
        ['Open a path to the family.', [() => setF('frost_clear_leg', 1), ['Ziggy', 'The way out is clear. Save your steam for the middle ridge coming home!']]],
        ['Keep the fan for the heavier trip home.', [() => setF('frost_clear_leg', 2), ['Ziggy', 'We’ll clear the way home at cabin height. Watch the storm on your way out.']]],
      ] },
    ] : []),
    () => setF('frost_radio'),
  ], launch);
}

// A legacy save may have cleared the storm or collected the hearing notice
// without the final stamp. Resume after its last completed beat.
function frostFinalePending() { return F('frost_sleet_beaten') && F('frost_tuned') && !(F('frost_epilogue') && S.stamps.includes('frost')); }
function frostFinale3() {
  if (cutActive()) return;
  if (F('frost_epilogue')) { frostFinish(); return; }
  if (!F('frost_clear') && !F('frost_home')) { frostFindZero(); return; }
  const T_ = 'Professor Thistlecog', steps = [];
  if (!F('frost_clear')) steps.push(
    { say: [[null, 'Nimbus’s gears whirr faster and faster. Its chimneys cough once… twice…'], ['Nimbus', 'AH… AH… AAAAH…', { mood: 'wow' }]] },
    { do: () => { setF('frost_clear'); flash('#fff7cf', 1); sfx('fanfare'); shake(6, 0.6); confetti(90); setMusic('frostclear'); } },
    { wait: 0.9 },
    { say: [['Nimbus', '…AHHHH. SUNSHINE. FORECAST: A PERFECT DAY.', { mood: 'happy' }],
      [null, 'Nimbus shakes the last snow from its chimneys. Sunlight pours in. On the valley floor a tiny orange dot waves both arms.'],
      [T_, 'BLUE SKY! Oh, Nimbus, you beautiful brass bucket!', { mood: 'happy' }],
      ['Pipkin', 'Cabin Zero to snow cloud. We’re home. Mum says you can have my other marshmallow.'],
      ['Flurry', 'Me? That’s the first time anybody ever thanked me for snow.'],
      [T_, 'I spent my whole life trying to make a perfect day. It took a snow cloud to make it a good one.'],
      [T_, 'How would you like a job? Official Snow Day Engineer. Fresh, fluffy snow every Friday. On purpose.'],
      ['Flurry', 'Every… Friday? And everyone will come outside? And PLAY?', { mood: 'wow' }],
      ['Nimbus', 'FRIDAYS: SNOW. CHANCE OF SNOWBALLS: ONE HUNDRED PERCENT.'],
      ['Flurry', 'YES! I accept! I’ll make the fluffiest snow ever made!', { mood: 'happy' }],
      [T_, '{name}, you crossed the crevasses, outran an avalanche and brought a family home. I hereby name you Honorary Sky Pilot of Frostgear Peak!', { mood: 'happy' }]] },
    { wait: 0.4 });
  if (!F('frost_epilogue_esc')) steps.push(
    { cam: 218, y: 330, t: .6 },
    { say: [
      ['Sleet', 'I’ll refund all three fares. On condition that we never have to mention that little brake test.'],
      ['Pipkin', 'Mum says thank you for the lift, Mr Sleet. She couldn’t have done the inspection without it.'],
      ['me', 'She did the inspection? Up there?'],
      ['Pipkin', 'We had nothing else to do! We tested the alarm. We tried the doors. We called every number in the hotel directory.'],
      ['Bess', 'He answered on the very first ring when I asked for room service.'],
      ['Pipkin', 'Mum’s written down the times. She says he can have a copy.'],
      [null, 'Nobody says anything. Then a printer in the corner starts spitting out paper. It goes on for some time.'],
      ['Sleet', 'Could I have the short version?'],
      ['Nimbus', 'NO.'],
    ] },
    { do: () => { setF('frost_epilogue_esc'); sfx('whistle'); } },
    { cam: null },
    { say: [[null, 'The rescue team takes Sleet down to the lodge to face the inspector. Three small cocoa rings stain the last sheet.']] });
  if (!S.saga.includes('frost_file1')) steps.push(
    { do: () => { sagaFile('frost_file1'); openNote({ title: SAGA.frost_file1.title, style: 'letter', text: SAGA.frost_file1.text }); }, until: () => !modalOpen() });
  steps.push(
    { say: [
      [T_, 'You know, Nimbus, perhaps you should listen to the people stuck out in your weather.'],
      ['Nimbus', 'REQUEST LINE OPEN.'],
      ['Pipkin', 'Could you leave a little bit of cloud over the lodge?'],
      ['Flurry', 'What shape?'],
      ['Bess', 'You.'],
      [null, 'Flurry goes very still. Then he floats down until his feet are brushing the chimney.'],
      ['Flurry', 'Cabin Zero, can you see me?'],
      ['Pipkin', 'We can see you.'],
    ] },
    { do: () => setF('frost_epilogue') });
  cutscene(steps, () => frostFinish());
}
function frostFinish() {
  if (S.stamps.includes('frost')) { playComic(frostComicOutro(), () => { addCoins(50); toast('New story complete! +50 coins. Check your Journal for bonus quests.'); }); return; }
  awardStamp('frost');
}

// ============================================================
// Bonus: Avalanche Run replay, snowball rematch, the six crystals
// ============================================================
let frostRematch = false;
(function frostBonusV3() {
  const ride = SCENES.frost_ride;
  ride.actors.push({ name: 'Avalanche Run Sign', x: 3330, y: 420, w: 70, h: 110, hint: 'Read: AVALANCHE RUN (experts)', cond: () => frostRide.state === 'arrived' && F('frost_clear'),
    talk() { say([[null, 'AVALANCHE RUN. Experts only. Flurry will start the snow for you. (Escape without getting caught to become an Avalanche Ace!)'], { choices: [['Start the run!', [() => { frostAva.replay = true; goScene('frost_avalanche', { x: 160, y: 300 }); }]], ['Not now.', []]] }]); } });
  const roof = SCENES.frost_roof;
  roof.actors.push({ name: 'Flurry (rematch)', x: 900, y: 400, w: 70, h: 80, voice: 1.6, cond: () => F('frost_clear') && frostBoss.state === 'idle',
    draw: (c, t) => frostFlurry(c, t, { mood: 'happy', scarf: '#62c6c9' }),
    talk() { say([['Flurry', F('frost_rematch_won') ? 'You’re the Snow Day Champ! Again? ANYTIME.' : 'Friday snowball rematch? Same rules: steam tickles me, three tickles and you win!', { mood: 'happy' }], { choices: [['Rematch!', [() => { frostRematch = true; frostBossReset(); frostBoss.state = 'roam'; frostBoss.roamT = 2; }]], ['Later!', []]] }]); } });
  // the old roof ending: in a rematch, a friendly finish; otherwise the twist
  const ou = roof.update;
  roof.update = function (dt) { if (frostRematch && F('frost_boss')) { frostBossUpdate(dt); return; } ou.call(this, dt); };
})();
function frostBossBeatenV3() {
  if (frostRematch) {
    frostRematch = false; frostBoss.state = 'idle'; projectiles = []; scene.grounds[0][3] = undefined;
    setF('frost_rematch_won'); badge('frost_b_rematch');
    say([['Flurry', 'Hee hee! You WIN! That was the best Friday EVER!', { mood: 'happy' }]]);
    return;
  }
  frostTwist();
}

// ============================================================
// Items, power, pet, badges, Island Files
// ============================================================
Object.assign(ITEMS, {
  frost_bigscarf: { name: 'Rumbleton’s Longest Scarf', desc: 'Four hundred metres of stripy yeti knitting, wound into a ball the size of a sofa. Warm, strong and very long. Perfect canopy material.', icon(c) { circ(c, 32, 34, 22); fs(c, '#e8524a'); c.strokeStyle = '#ffd25a'; c.lineWidth = 4; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(32, 34, 8 + i * 6, 0.4 + i, 2.6 + i); c.stroke(); } c.beginPath(); c.moveTo(50, 44); c.quadraticCurveTo(58, 54, 52, 60); c.lineWidth = 6; c.strokeStyle = '#62c6c9'; c.stroke(); } },
});
POWERS.frost_glide = { name: 'Gust Glide', island: 'frost', color: '#9fe0ff', cooldown: 0.5,
  desc: 'Thistlecog’s umbrella-wing, with a canopy knitted by a yeti. Hold jump while falling to glide. Glide into rising warm air and it carries you up!',
  passiveMsg: 'Gust Glide is always on: hold jump while you’re falling to glide.',
  mods: { glide: 140 },
  icon(c) { c.beginPath(); c.moveTo(6, 34); c.quadraticCurveTo(32, -2, 58, 34); c.quadraticCurveTo(45, 28, 32, 34); c.quadraticCurveTo(19, 28, 6, 34); fs(c, '#e8524a', 3); c.beginPath(); c.moveTo(19, 30); c.quadraticCurveTo(26, 14, 32, 10); c.moveTo(45, 30); c.quadraticCurveTo(38, 14, 32, 10); c.lineWidth = 2.5; c.strokeStyle = '#ffd25a'; c.stroke(); c.beginPath(); c.moveTo(32, 34); c.lineTo(32, 54); c.quadraticCurveTo(32, 60, 26, 58); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(); } };
PETS.frost_puff = { name: 'Puff', desc: 'A baby storm cloud who followed you home from the East Ridge. Rains a tiny bit when happy.', price: 0, where: 'Frostgear Peak: find all six snow crystals', fly: true,
  lines: ['*pitter-patter*', 'Pfff!', '*tiny thunder*', '*rains on your shoes, happily*'],
  model3d(K, pet) {
    const g = K.group({ dynamic: true });
    K.into(g, () => {
      for (const [x, y, r] of [[-12, 0, 12], [0, -6, 15], [13, 0, 11], [4, 5, 10]]) K.sphere({ x, y, r, col: '#f4f8ff', rough: 1, ico: 2 });
      for (const k of [-1, 1]) K.sphere({ x: k * 5 + 2, y: -4, z: 13, r: 2.6, col: FC.ink });
      K.sphere({ x: 2, y: 2, z: 14, r: 2, sy: 0.5, col: '#ff8fb8' });
    });
    return (t) => { g.position.y = Math.sin(t * 3) * 3; g.rotation.z = Math.sin(t * 1.7) * 0.08; };
  },
  draw(c, t) { for (const [x, y, r] of [[-12, 0, 12], [0, -6, 15], [13, 0, 11]]) { circ(c, x, y + Math.sin(t * 3) * 3, r); fs(c, '#f4f8ff', 2); } c.fillStyle = INK; circ(c, -3, -4, 2.4); c.fill(); circ(c, 7, -4, 2.4); c.fill(); } };
Object.assign(BADGES, {
  frost_b_sharp: { name: 'Sharp Eye', desc: 'Spotted the fake professor before anyone else did.' },
  frost_b_avalanche: { name: 'Avalanche Ace', desc: 'Outran the avalanche without getting caught once.' },
  frost_b_untouched: { name: 'Weatherproof', desc: 'Beat Sleet without taking a single hit.' },
  frost_b_crystals: { name: 'Six-Armed Hunter', desc: 'Found all six real snow crystals on the East Ridge.' },
  frost_b_rematch: { name: 'Snow Day Champ', desc: 'Won the Friday snowball rematch against Flurry.' },
  frost_b_cocoa: { name: 'Spit Take', desc: 'Offered cocoa to someone who can’t abide it.', secret: true },
});
SAGA.frost_file1 = { n: 6, island: 'frost', title: 'The short version', style: 'letter',
  text: 'FROSTGEAR LIFT INSPECTOR’S REPORT\n\nCabin Zero closed. Mirrors to be removed. The hotel will pay for a public emergency line, a rescue lamp at every tower and three replacement hot chocolates.\n\nPassenger recommendations, adopted unanimously:\n1. All windows should open.\n2. All cabins should be visible.\n3. Snowballs allowed on Fridays.\n\nSigned by the inspector and her assistants, Pipkin and Bess.' };
SAGA.frost_file2 = { n: 7, island: 'frost', title: 'A room with a view', style: 'paper',
  text: 'THE FROSTGEAR HERALD\n\nThe owner of the Sun Hotel has promised a clear view of the mountain from every room, even after the new cable car opens.\n\n“Not a single passenger in sight,” promised Mr Sleet. The editor has asked him whether anyone plans to ride in it.\n\nWe await his reply.' };
// ============================================================
// Journal: goal, quests, bonus
// ============================================================
function frostObjective() {
  if (F('frost_oldclear') && !F('frost_replay') && !F('frost_twist')) return frostGoal3();
  if (!F('frost_met_prof')) return 'Find shelter at Base Camp.';
  if (!F('frost_boss') && frostDispatchHint()) return frostDispatchHint();
  if (!F('frost_yeti_warm')) return 'Warm the yeti in the pass.';
  if (!F('frost_cable_on')) return 'Find out who runs the mountain lift.';
  if (!F('frost_ride_done')) return 'Ride No. 7 to the summit.';
  if (!F('frost_door_thawed')) return 'Find a way inside the weather station.';
  if (!F('frost_boss')) return 'Find Flurry and the missing crystal.';
  if (!F('frost_avalanche')) return 'Outrun the avalanche!';
  if (!frostGlideOn()) return 'Find a way back up without the lift.';
  if (!F('frost_sleet_beaten')) return 'Stop Sleet in the Storm Core.';
  if (!F('frost_tuned')) return 'Restore Nimbus’s forecast.';
  if (!F('frost_home') && !F('frost_clear')) return 'Bring Cabin Zero home.';
  return frostGoal3();
}
function frostGoal3() {
  if (F('frost_oldclear') && !F('frost_replay') && !F('frost_twist')) return 'New story! Read the glowing sign at Base Camp to play it.';
  if (!F('frost_hook')) return 'Hold on tight!';
  if (!F('frost_met_sleet') && !F('frost_met_prof')) {
  if (!F('frost_dig1')) return 'Dig through the snowdrift: click it a few times.';
  if (!F('frost_dig2')) return 'When the wind howls, hide left of a boulder. Head right.';
  return 'Keep going right to reach Base Camp.';
  }
  if (!F('frost_met_prof')) return 'Find Professor Thistlecog at Base Camp.';
  if (!F('frost_boss') && frostDispatchHint()) return frostDispatchHint();
  if (!F('frost_boss')) return frostGoal().replace('Stop Flurry on the station roof. Open a steam valve when Flurry swoops low over it.', 'Catch Flurry on the roof: open a valve when Flurry swoops low.');
  if (!F('frost_avalanche')) return 'RUN! Outrun the avalanche down the mountain!';
  if (!F('frost_ws_met')) return 'Find Professor Thistlecog’s workshop at Base Camp.';
  if (!frostGlideOn()) {
    if (!F('frost_canopy')) return has('frost_bigscarf') ? 'Use Rumbleton’s scarf on the umbrella-wing.' : 'Ask Rumbleton in Yeti’s Pass for his giant scarf.';
    if (!F('frost_route')) return 'Plan the route on the weather map. Read the primer first.';
    return 'Talk to the Professor to finish the Gust Glide.';
  }
  if (!F('frost_sleet_beaten')) {
    if (scene && scene.id === 'frost_core') return frostCore.phase === 1 ? 'Open a thaw valve when Sleet swoops low over it.' : frostCore.phase === 2 ? 'Ride the warm air up, then glide onto Sleet’s pod.' : 'Press Q when Sleet is over a valve. Then open that valve!';
    if (scene && scene.id === 'frost_updraft') return 'Ride the updrafts up: hold jump in the rising air.';
    if (scene && scene.id === 'frost_crevasse') return 'Glide over the crevasses: jump, then hold jump.';
    return 'Take the East Ridge (right of the Cable Car Station) up.';
  }
  if (!F('frost_crystal_in')) return 'Put the tuning crystal back into Nimbus.';
  if (!F('frost_tuned')) return 'Tune Nimbus at the console. Check the Professor’s page.';
  if (frostFinalePending()) return F('frost_home') || F('frost_clear') ? 'Return to the control room.' : 'Return to the Tuning Console to guide Cabin Zero home.';
  return 'Frostgear Peak is saved! Try the bonus quests in your Journal.';
}
function frostQuests3() {
  const q = frostQuests();
  const main = [
    { name: 'Reach Base Camp', done: F('frost_met_sleet'), hint: 'Dig through the drifts and dodge the gusts.' },
    ...q.slice(0, 6),
    ...(F('frost_met_prof') && (!F('frost_ride_done') || F('frost_relay')) ? [
      { name: 'Rebuild the missing departure', done: F('frost_ledger'), hint: 'Check the order rack next to Hettie in the Toasty Mitten.' },
      { name: 'Find the inspector’s letter', done: F('frost_chute'), hint: 'The returns chute is on the right at Penguin Post.' },
      { name: 'Reach the radio outpost', done: F('frost_relay'), hint: 'Power up Seven and inspect the outpost lamp to the right of the gondola. Bring both records.' },
    ] : []),
    { name: 'Catch Flurry', done: F('frost_boss'), hint: 'Steam valves on the station roof.' },
  ];
  if (F('frost_twist')) main.push({ name: 'Escape the avalanche', done: F('frost_avalanche'), hint: 'Run right! Jump the gaps.' });
  if (F('frost_avalanche')) main.push({ name: 'Earn the Gust Glide', done: frostGlideOn(), hint: 'The Professor’s workshop at Base Camp. He needs a canopy and a route.' });
  if (frostGlideOn()) main.push({ name: 'Climb the East Ridge', done: F('frost_chimney_seen') && (F('frost_sleet_beaten') || (scene && scene.id === 'frost_core')), hint: 'Glide the crevasses, ride the updrafts.' });
  if (frostGlideOn()) main.push({ name: 'Defeat Sleet', done: F('frost_sleet_beaten'), hint: 'The Storm Core, at the top of the Updraft Chimney.' });
  if (F('frost_sleet_beaten')) main.push({ name: 'Tune Nimbus to a perfect day', done: F('frost_tuned'), hint: 'Crystal in, then the console.' });
  if (F('frost_met_sleet')) main.push({ name: 'The call from Cabin Zero', done: F('frost_home') || F('frost_clear'), hint: !F('frost_radio') ? 'Does the lift operator know who sent it? Ask around and listen for a voice when the storm lifts.' : 'Use the Tuning Console. Follow the white dots and keep steam in case you have to climb over the ridge.' });
  const side = q.slice(8);
  if (F('frost_met_sleet')) side.unshift({ name: 'Side quest: Something fishy about Sleet', done: F('frost_accused') || F('frost_twist'), hint: `Clues found: ${frostClues()} of 3. Look closely at Sleet, his instruments, and ask around. Then tell Professor Thistlecog. ` + (F('frost_ride_done') ? 'Do it before you step out onto the station roof.' : 'Do it before you ride the cable car: Sleet won’t wait at Base Camp.') });
  return [...main, ...side];
}
function frostBonus3() {
  const n = ['frost_flake1', 'frost_flake2', 'frost_flake3', 'frost_flake4', 'frost_flake5', 'frost_flake6'].filter((k) => S.collected[k]).length;
  return [
    { name: 'Avalanche Ace', done: F('frost_ava_clean'), hint: 'Escape the avalanche without getting caught once. Read the AVALANCHE RUN sign by the summit gondola.' },
    { name: 'Six-Armed Hunter', done: n >= 6, hint: `Real snow crystals found: ${n} of 6. They hide on the East Ridge and in the Updraft Chimney. You’ll need the Glide.` },
    { name: 'Snow Day Rematch', done: F('frost_rematch_won'), hint: 'Flurry is waiting on the station roof for a friendly snowball fight.' },
  ];
}

// ============================================================
// v3 — 3D sets for the new scenes and story props
// ============================================================
function frost3Sun(K, x, y, z, r) {
  K.picture({ x, y, z, w: 2.2 * r, h: 2.2 * r, key: 'hotelSun', alpha: true, glow: .27,
    draw(c, w, h) { frostSun(c, w / 2, h / 2, w * .44); } });
}
// rising warm air: a glowing vent, rings drifting upward and rising motes
function frost3Updraft(K, u, o = {}) {
  const h = u.bot - u.top, cx = (u.x1 + u.x2) / 2, w = u.x2 - u.x1, z = o.z ?? -10;
  if (o.vent !== false) {
    K.cyl({ x: cx, y: u.bot + 2, z, r: w * 0.45, h: 12, col: '#4a4a5a', metal: 0.5, rough: 0.4 });
    for (let i = -2; i <= 2; i++) K.box({ x: cx + i * w * 0.15, y: u.bot - 9, z, w: 4, h: 3, d: w * 0.7, col: FC.ink, cast: false });
    K.cyl({ x: cx, y: u.bot - 9.5, z, r: w * 0.36, h: 1, col: '#ff9a4a', glow: 2.4, emissive: '#ff7a2a', cast: false, when: u.on });
  }
  K.glow({ x: cx, y: u.bot - 30, z: z + 20, r: w * 1.1, col: '#ffbf80', opacity: 0.35, pulse: 2.5, when: u.on });
  const rings = [];
  const g = K.group({ x: cx, y: u.bot, z, dynamic: true, when: u.on });
  K.into(g, () => { for (let i = 0; i < 5; i++) { const m = K.torus({ x: 0, y: 0, r: w * 0.38, t: 2.2, col: '#fff0dc', glow: 1.2, emissive: '#ffd8a8', rx: Math.PI / 2, cast: false }); m.material = m.material.clone(); m.material.transparent = true; m.material.depthWrite = false; rings.push(m); } });
  K.anim((t) => { rings.forEach((m, i) => { const k = (t * 0.45 + i / 5) % 1; m.position.y = k * h; m.rotation.z = t * 2 + i; const s = 0.7 + k * 0.6; m.scale.set(s, s, s); m.material.opacity = Math.sin(k * Math.PI) * 0.5; }); });
  K.motes({ kind: 'rise', x1: u.x1 + 10, x2: u.x2 - 10, y1: u.top, y2: u.bot, z1: z - 40, z2: z + 30, n: Math.round(h / 12), size: 16, col: '#fff2dc', opacity: 0.55, when: u.on });
}
const frost3FlurryActor = (mood, o = {}) => (K, a) => { const u = frost3Flurry(K, { mood: typeof mood === 'function' ? mood : () => mood, scarf: o.scarf, crystal: o.crystal }); return (t, dt, a2) => u(t, dt, a2.facing || 1); };
function frost3Boulder(K, x, w, top, z, seed, o = {}) {
  const rocks = [], caps = [], gy = o.gy ?? 470, h = gy - top;
  rocks.push(frost3MtnRockGeo(x, gy - h * 0.45, z, w * 0.62, 1.05, h / w * 1.25, 1.1, seed, 1));
  rocks.push(frost3MtnRockGeo(x - w * 0.35, gy - h * 0.15, z + 18, w * 0.34, 1.3, 0.8, 1, seed + 2, 0));
  rocks.push(frost3MtnRockGeo(x + w * 0.38, gy - h * 0.12, z - 14, w * 0.3, 1.2, 0.8, 1, seed + 4, 0));
  caps.push(frost3MtnRockGeo(x, top + 6, z, w * 0.55, 1.2, 0.22, 1.1, seed + 9, 1));
  frost3Merged(K, rocks, M3.std(o.col || '#8490ae', { rough: 0.92, flat: true }), { cast: true });
  frost3Merged(K, caps, M3.std(FC.snow, { rough: 0.85 }));
}

// craggy cliff dressing over the front faces of ground slabs in tall scenes
function frost3GroundCliffs(K, sc, z, o = {}) {
  for (const g of sc.grounds) {
    const [x1, x2, y] = g, bot = (sc.h || 540) + 300;
    frost3MtnCliff(K, [[x1 - 4, y + 16], [x2 + 4, y + 16], [x2 + 4, bot], [x1 - 4, bot]], z, o.d || 60, { n: Math.round((x2 - x1) / 26), size: 42, seed: x1 + 7, snow: 0.55, col: o.col || '#56627f', col2: o.col2 || '#6c789a' });
    frost3Icicles(K, x1 + 10, x2 - 10, y + 18, z + (o.d || 60) / 2 + 6, { len: 26, seed: x1, step: 18 });
  }
}
// ---------- the crash site ----------
function frost3CrashSet(K) {
  const sc = this;
  frost3Backdrop(K, sc, { summitX: 1400, sunX: 1500, sunY: 110 });
  frost3Weather(K, sc, { n: 380 });
  for (let i = 0; i < 26; i++) { const x = -200 + i * 95 + M3.hsh(i * 2.1) * 60; frost3Pine(K, x, 462, -720 - M3.hsh(i * 1.3) * 220, 160 + M3.hsh(i * 5.7) * 140); }
  for (const [x, z, h] of [[40, -300, 220], [560, -380, 190], [860, -300, 170], [1250, -440, 230], [1480, -330, 180], [1990, -340, 210], [1700, -560, 200], [1050, -560, 160]]) frost3Pine(K, x, 462, z, h);
  frost3Drift(K, -200, 2200, 460, -620, { r: 60, gap: 110, sy: 0.5 });
  frost3Drift(K, -200, 2200, 460, 250, { r: 30, gap: 120, sy: 0.42, dz: 50, sink: 0.62 });
  frost3SnowDetails(K, 0, 2000, 460, { seed: 11, z1: -220, z2: 220, prints: [[460, 1880, 100]] });
  // crash furrow: a ploughed trench and heaps of thrown snow round the Kitefish
  for (let i = 0; i < 10; i++) K.sphere({ x: 90 + i * 34, y: 462, z: -90 + (i % 3) * 40, r: 28 + M3.hsh(i * 3) * 22, sx: 1.5, sy: 0.55, col: i % 3 ? FC.snow : FC.snowSh, ico: 2, cast: false });
  K.box({ x: 400, y: 461.4, w: 260, h: 1.6, d: 46, z: 60, col: '#a9b8da', cast: false });
  for (let i = 0; i < 6; i++) K.sphere({ x: 300 + i * 42, y: 462, z: 92 + (i % 2) * 10, r: 14, sx: 1.4, sy: 0.5, col: FC.snow, cast: false });
  // spilled luggage, a lost goggle strap and snapped branches
  const bag = K.box({ x: 486, y: 460, w: 42, h: 30, d: 28, z: 96, col: '#7a5ac8', r: 6 }); bag.rotation.z = 0.25;
  K.box({ x: 540, y: 460, w: 30, h: 22, d: 22, z: 130, col: '#c98a3a', r: 5, rz: -0.2 });
  for (let i = 0; i < 4; i++) K.cyl({ x: 150 + i * 70, y: 456, z: 110 - i * 30, r: 3, h: 40 + i * 6, col: FC.trunk, rz: 1.2 + i * 0.4 });
  // the two great drifts: solid before digging, a tunnel afterwards
  for (const [n, x] of [[1, 680], [2, 1340]]) {
    const whole = K.group({ dynamic: true, when: () => !F('frost_dig' + n) });
    K.into(whole, () => {
      // The wall stops the player at x-54 (or x+54): everything a stopped player could touch stays behind z -35,
      // and only a waist-high tongue between x-22 and x+22 crosses the lane. (The old drift swallowed the player.)
      K.sphere({ x: x + 6, y: 470, z: -135, r: 150, sx: 0.64, sy: 1.5, sz: 0.62, col: FC.snow, ico: 2, rough: 0.9 });
      K.sphere({ x: x - 2, y: 262, z: -112, r: 64, sx: 1.1, sy: 0.85, sz: 0.95, col: '#ffffff', ico: 2 });
      for (const [dx, dy, r, dz] of [[-66, 404, 44, -34], [62, 364, 40, -34], [-50, 320, 34, -44], [64, 300, 30, -30], [-92, 446, 40, -20], [96, 448, 38, -24]]) K.sphere({ x: x + dx, y: dy, z: -50 + dz, r, sx: 1.1, sy: 0.85, col: dy > 380 ? FC.snowSh : FC.snow, ico: 2 });
      K.sphere({ x, y: 468, z: 0, r: 44, sx: 0.5, sy: 1.5, sz: 2.2, col: FC.snow, ico: 2, rough: 0.9 });
      for (const [dx, r, dz] of [[-40, 24, 96], [8, 28, 104], [52, 22, 92]]) K.sphere({ x: x + dx, y: 464, z: dz, r, sx: 1.3, sy: 0.55, col: FC.snowSh, ico: 2, cast: false });
      K.sphere({ x: x + 90, y: 470, z: -160, r: 120, sx: 1.0, sy: 1.2, sz: 0.9, col: FC.snowSh, ico: 2 });
      K.sphere({ x: x - 100, y: 470, z: -180, r: 100, sx: 0.9, sy: 0.9, sz: 0.8, col: FC.snow, ico: 2 });
      frost3Icicles(K, x - 46, x + 34, 302, -66, { len: 14, seed: x });
    });
    const tun = K.group({ dynamic: true, when: () => F('frost_dig' + n) });
    K.into(tun, () => {
      K.sphere({ x, y: 470, z: -190, r: 150, sx: 0.6, sy: 1.5, sz: 0.7, col: FC.snow, ico: 2 });
      const arch = K.torus({ x, y: 460, z: -54, r: 118, t: 30, arc: Math.PI, col: FC.snow, rough: 0.9 }); arch.position.y = -460;   // behind the lane: the player walks in front of the dug-out arch, not through its legs
      for (const k of [-1, 1]) K.sphere({ x: x + k * 140, y: 470, z: -68, r: 48, sx: 1, sy: 0.7, col: FC.snowSh, ico: 2 });
      for (let i = 0; i < 5; i++) K.sphere({ x: x - 160 + i * 18, y: 462, z: 110 + (i % 2) * 20, r: 16, sy: 0.6, col: FC.snow, ico: 1, cast: false });
    });
  }
  // wind-break boulders
  FROST_ROCKS.forEach(([x1, x2, top], i) => frost3Boulder(K, (x1 + x2) / 2, x2 - x1 + 20, top, -10, 20 + i * 7));
  // gust streaks: a band of fast white streaks that blows past during a gust
  const sgeos = [];
  for (let i = 0; i < 60; i++) { const g = new THREE.BoxGeometry(70 + M3.hsh(i) * 140, 2.2, 2.2); g.translate(M3.hsh(i * 3.3) * 2400, -(60 + M3.hsh(i * 7.1) * 420), -200 + M3.hsh(i * 1.9) * 420); sgeos.push(g); }
  const smat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.6, depthWrite: false });
  const streaks = K.group({ dynamic: true, when: () => frostGust.phase !== 'calm' && F('frost_hook') });
  K.into(streaks, () => frost3Merged(K, sgeos, smat, { cast: false, recv: false }));
  K.anim((t) => { streaks.position.x = cam.x - 600 + 1200 - ((t * 1500) % 2400); smat.opacity = frostGust.phase === 'gust' ? 0.75 : 0.3; });
  // signpost and a pair of storm lanterns
  K.cyl({ x: 1900, y: 460, r: 6, h: 132, z: -30, col: '#7a4527', tex: 'bark' });
  frost3Plaque(K, 1900, 352, -24, 132, 40, 'BASE CAMP →', { col: '#d9a56a', ink: '#3a2414' });
  frost3Cap(K, 1900, 330, -24, 132, 8, { h: 8 });
  for (const x of [1180, 1830]) { K.cyl({ x, y: 460, r: 4, h: 110, z: -90, col: FC.ink, metal: 0.5 }); K.box({ x: x + 12, y: 352, w: 26, h: 4, d: 4, z: -90, col: FC.ink }); frost3Lantern(K, x + 22, 356, -90, { light: true, int: 1.4, dist: 380 }); }
  frost3Icicles(K, 1840, 1960, 374, -18, { len: 12, seed: 4 });
  frost3FixConds();
}

// ---------- Base Camp: the workshop, Sleet's instruments, the story sign ----------
function frost3CampV3Set(K) {
  const X = 250;
  // workshop: plank walls, flat snowy roof (the walkable ledge at y 300), round window, chimney gear
  K.box({ x: X, y: 462, w: 230, h: 162, d: 300, z: -150, col: '#b88a5a', tex: 'planks', tile: 60, r: 3 });
  K.box({ x: X, y: 462, w: 238, h: 16, d: 306, z: -150, col: FC.stoneDk, tex: 'stone', tile: 50 });
  for (const k of [-1, 1]) K.box({ x: X + k * 112, y: 462, w: 14, h: 164, d: 14, z: 2, col: FC.logDk, tex: 'bark' });
  K.box({ x: X, y: 308, w: 252, h: 14, d: 316, z: -150, col: '#7a4527', tex: 'planks', tile: 60 });
  frost3Cap(K, X, 300, -150, 250, 316, { h: 12, over: 6 });
  frost3Icicles(K, X - 120, X + 120, 312, 6, { len: 18, seed: 31 });
  K.box({ x: X, y: 460, w: 66, h: 104, d: 8, z: 2, col: '#4a7bd8', tex: 'planks', tile: 40, r: 3 });
  K.box({ x: X, y: 352, w: 82, h: 10, d: 14, z: 4, col: FC.brass, metal: 0.7, rough: 0.35 });
  K.sphere({ x: X + 22, y: 408, z: 8, r: 4, col: FC.brass, metal: 0.8 });
  for (const wx of [X - 78, X + 78]) { K.torus({ x: wx, y: 385, z: 2, r: 20, t: 4, col: FC.brass, metal: 0.8, rough: 0.3 }); K.cyl({ x: wx, y: 385, z: 0, r: 18, h: 2, col: '#ffcf7a', glow: 2.2, rx: Math.PI / 2, cast: false }).position.set(wx, -385, 1); }
  K.glow({ x: X, y: 390, z: 30, r: 160, col: '#ffcf80', opacity: 0.3 });
  frost3Plaque(K, X, 322, 6, 170, 22, 'THISTLECOG WORKS', { col: '#2a3352', ink: '#ffd25a', tex: null });
  K.box({ x: X + 80, y: 300, w: 30, h: 70, d: 30, z: -240, col: '#a8584a', tex: 'brick', tile: 40 });
  frost3Gear(K, X + 80, 214, -222, 18, { speed: frost3Clear() ? 1.2 : 0.4, teeth: 8 });
  frost3Smoke(K, X + 80, 230, -240, { h: 200, n: 10, size: 30 });
  // a brass umbrella weathervane on the roof
  K.cyl({ x: X - 70, y: 300, r: 2.5, h: 70, z: -200, col: FC.ink, metal: 0.6 });
  K.lathe({ x: X - 70, y: 232, z: -200, pts: [[0, 0], [26, 6], [30, 12], [0, 8]], col: FC.red, seg: 8 });
  // the story sign (only for players who finished the old story)
  const sg = K.group({ dynamic: true, when: () => F('frost_oldclear') && !F('frost_twist') && !F('frost_replay') });
  K.into(sg, () => { K.cyl({ x: 380, y: 460, r: 4, h: 110, z: -20, col: '#7a4527' }); frost3Plaque(K, 380, 360, -16, 110, 46, 'NEW STORY!', { col: '#ffd25a', ink: '#3a2414', glow: 0.8, sub: 'read me' }); K.glow({ x: 380, y: 380, z: 10, r: 80, col: '#ffe08a', opacity: 0.6, pulse: 3 }); });
  // Sleet's "weather instruments": tripod, spinning anemometer, blank clipboard, a crate with a painted-over emblem
  const ins = K.group({ dynamic: true, when: () => F('frost_met_sleet') });
  K.into(ins, () => {
    for (const k of [-1, 0, 1]) { const l = K.cyl({ x: 836 + k * 14, y: 460, z: -40 + (k ? 0 : -16), r: 2, h: 96, col: '#5a6274', metal: 0.5 }); l.rotation.z = -k * 0.16; }
    K.cyl({ x: 836, y: 366, z: -44, r: 2.4, h: 60, col: '#5a6274', metal: 0.5 });
    const cups = K.group({ x: 836, y: 306, z: -44, dynamic: true });
    K.into(cups, () => { for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; K.box({ x: Math.cos(a) * 12, y: 0, z: Math.sin(a) * 12, w: 24, h: 2, d: 2, col: FC.steel, ry: -a }); K.sphere({ x: Math.cos(a) * 24, y: 0, z: Math.sin(a) * 24, r: 5, col: '#c0c8d8', metal: 0.6 }); } });
    K.anim((t) => { cups.rotation.y = t * 0.4; });
    K.box({ x: 836, y: 400, w: 26, h: 34, d: 2, z: -24, col: '#a0623d', r: 1 });
    K.box({ x: 836, y: 397, w: 22, h: 28, d: 1, z: -22.5, col: '#fffdf6', cast: false });
    K.box({ x: 870, y: 460, w: 46, h: 36, d: 40, z: -80, col: '#5a6274', tex: 'planks', tile: 40, r: 3 });
    frost3Sun(K, 870, 442, -59, 9);
    K.box({ x: 868, y: 445, w: 22, h: 16, d: 1.5, z: -58.5, col: '#7a8296', cast: false });
  });
}

// ---------- the workshop interior ----------
function frost3WorkshopSet(K) {
  const sc = this, BZ = -260;
  K.box({ x: 550, y: 470, w: 1400, h: 500, d: 20, z: BZ, col: '#8a5a3a', tex: 'planks', tile: 70 });
  K.box({ x: 550, y: 470, w: 1400, h: 120, d: 24, z: BZ + 4, col: '#5a3a2a', tex: 'planks', tile: 60 });
  frost3IntShell(K, 1100, { bz: BZ, wall: '#7a4e32', ceil: '#4a2c1a', beams: [120, 380, 640, 900], beam: '#5a321c' });
  frost3IntWindow(K, 446, 120, BZ + 14, 150, 110, FC.logDk);
  frost3IntRug(K, 560, -60, 220, ['#4a7bd8', '#ffd25a', '#e8524a'], 0.4);
  frost3IntPendant(K, 430, 170, -60, { light: true, int: 1.6, dist: 520, col: '#c98a3a' });
  frost3IntPendant(K, 800, 160, -80, { light: true, int: 1.4, dist: 480, col: '#3f8a62' });
  // primer poster and a chalkboard full of scribbles
  frost3IntFrame(K, 185, 340, BZ + 12, 96, 120, 'frostPrimerPoster', (c, w, h) => {
    c.fillStyle = '#f4ead8'; c.fillRect(0, 0, w, h); c.fillStyle = '#3a2414'; c.font = '800 10px Sniglet, sans-serif'; c.textAlign = 'center'; c.fillText('WEATHER', w / 2, 12); c.fillText('PRIMER', w / 2, 23);
    frostFlake2D(c, 26, 50, 13, 6, '#4a7bd8'); c.fillStyle = '#2a64d0'; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(56 + i * 12, 46); c.lineTo(62 + i * 12, 38); c.lineTo(68 + i * 12, 46); c.fill(); }
    c.fillStyle = '#d8402e'; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(60 + i * 12, 62, 5, Math.PI, 0); c.fill(); }
    c.fillStyle = 'rgba(58,36,20,.6)'; for (let i = 0; i < 5; i++) c.fillRect(10, 76 + i * 8, w - 20 - (i % 2) * 14, 3);
  }, { frame: FC.logDk, metal: 0 });
  K.box({ x: 700, y: 300, w: 170, h: 110, d: 6, z: BZ + 10, col: FC.logDk, r: 2 });
  K.picture({ x: 700, y: 245, z: BZ + 13.5, w: 156, h: 96, key: 'frostChalk', draw(c, w, h) {
    c.fillStyle = '#2a3a34'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(255,255,255,.85)'; c.fillStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2; c.font = '700 16px Sniglet, sans-serif';
    c.fillText('WINGS?!', 10, 22); c.beginPath(); c.moveTo(70, 60); c.quadraticCurveTo(100, 30, 130, 60); c.moveTo(100, 40); c.lineTo(100, 80); c.stroke();
    c.font = '700 10px Nunito, sans-serif'; c.fillText('lift > weight', 12, 50); c.fillText('warm air ↑', 12, 66); c.fillText('NO more tea trays', 12, 86);
  } });
  // tea tray trophy: NEVER AGAIN
  K.cyl({ x: 920, y: 260, z: BZ + 14, r: 34, h: 3, col: '#c0c6d6', metal: 0.7, rough: 0.3, rx: Math.PI / 2 }).position.set(920, -260, BZ + 14);
  frost3Plaque(K, 920, 300, BZ + 14, 90, 18, 'NEVER AGAIN', { col: '#2a3352', ink: '#ffd25a', tex: null });
  // turning wall gears
  frost3Gear(K, 60, 200, BZ + 20, 40, { speed: 0.5 }); frost3Gear(K, 116, 160, BZ + 22, 22, { speed: -0.9, ph: 0.3 });
  frost3Gear(K, 1040, 150, BZ + 20, 34, { speed: -0.4 });
  // shelves of jars and gizmos along the back wall
  for (const [x, y] of [[960, 340], [960, 400]]) { K.box({ x, y, w: 150, h: 8, d: 40, z: BZ + 30, col: FC.plank, tex: 'planks' }); for (let i = 0; i < 5; i++) K.lathe({ x: x - 60 + i * 30, y: y - 8, z: BZ + 30, pts: [[0, 0], [9, 0], [10, -18], [6, -24], [0, -24]], col: ['#62c6c9', '#ffd25a', '#ff8fb8', '#7fe0d0', '#c98a3a'][i], rough: 0.2, seg: 10 }); }
  // the weather map table
  K.box({ x: 430, y: 460, w: 150, h: 70, d: 90, z: -40, col: '#a0623d', tex: 'planks', tile: 40, r: 3 });
  for (const k of [-1, 1]) for (const kz of [-1, 1]) K.box({ x: 430 + k * 64, y: 460, w: 8, h: 60, d: 8, z: -40 + kz * 36, col: '#6a3a22' });
  K.picture({ x: 430, y: 389, z: -40, w: 136, h: 80, rx: -Math.PI / 2 + 0.25, key: 'frostMapTop', draw(c, w, h) {
    c.fillStyle = '#efe6cf'; c.fillRect(0, 0, w, h); c.beginPath(); c.moveTo(20, h - 8); c.lineTo(w / 2, 10); c.lineTo(w - 20, h - 8); c.closePath(); c.fillStyle = '#c9c2d6'; c.fill();
    c.strokeStyle = '#2a64d0'; c.lineWidth = 2; c.beginPath(); c.moveTo(w - 10, 8); c.quadraticCurveTo(w - 40, 40, w - 20, h - 6); c.stroke(); c.strokeStyle = '#d8402e'; c.beginPath(); c.moveTo(8, h - 20); c.quadraticCurveTo(30, 40, 50, 14); c.stroke();
  } });
  K.cyl({ x: 470, y: 392, z: -20, r: 7, h: 12, col: '#fff8ea' }); K.cyl({ x: 470, y: 381, z: -20, r: 6.5, h: 1, col: '#6a3a22', cast: false });
  // workbench + the umbrella-wing frame (canopy appears once the scarf is fitted)
  K.box({ x: 770, y: 460, w: 170, h: 74, d: 90, z: -60, col: '#7a4527', tex: 'planks', tile: 40, r: 3 });
  const wing = K.group({ x: 770, y: 380, z: -50, dynamic: true, when: () => !frostGlideOn() });
  K.into(wing, () => {
    K.cyl({ x: 0, y: 0, r: 3, h: 90, col: FC.brass, metal: 0.8, rough: 0.3 });
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, rib = K.cyl({ x: 0, y: 0, r: 1.6, h: 80, col: FC.brass, metal: 0.8 }); rib.geometry.translate(0, 40, 0); rib.position.set(0, 90, 0); rib.rotation.set(Math.cos(a) * 1.1, 0, Math.sin(a) * 1.1); }
    const can = K.group({ dynamic: true, when: () => F('frost_canopy') });
    K.into(can, () => { const m = K.lathe({ x: 0, y: -92, pts: [[0, -6], [30, 4], [56, 22], [64, 32], [0, 18]], col: FC.red, seg: 16, tex: 'fabric', tile: 30 }); m.material = m.material.clone(); m.material.side = THREE.DoubleSide; for (let i = 0; i < 4; i++) K.torus({ x: 0, y: -98 + i * 7, r: 18 + i * 12, t: 2.2, col: i % 2 ? '#ffd25a' : '#62c6c9', rx: Math.PI / 2 }); });
  });
  K.box({ x: 700, y: 382, w: 30, h: 8, d: 30, z: -40, col: FC.steel, metal: 0.6 }); K.cyl({ x: 840, y: 386, z: -50, r: 10, h: 14, col: '#4fb06a', metal: 0.4 });
  // stove in the corner for warmth
  K.cyl({ x: 1050, y: 460, z: -150, r: 30, h: 90, col: FC.iron, metal: 0.6, rough: 0.5 });
  K.box({ x: 1050, y: 420, w: 26, h: 20, d: 4, z: -119, col: '#ff8a3a', glow: 2.4, cast: false });
  K.cyl({ x: 1050, y: 370, z: -150, r: 8, h: 370, col: FC.iron, metal: 0.6 });
  K.light({ x: 1050, y: 410, z: -80, col: '#ff9a50', int: 1.1, dist: 380, flicker: true });
  // loft: crates and a hanging lantern
  for (const [x, w] of [[190, 50], [240, 40]]) K.crate({ x, y: 250, z: -40, w });
  // far shelf props
  for (let i = 0; i < 3; i++) K.box({ x: 860 + i * 40, y: 280, w: 30, h: 26 + i * 6, d: 30, z: -30, col: ['#e8524a', '#4a7bd8', '#ffd25a'][i], r: 4 });
  frost3FixConds();
}

// ---------- the avalanche run ----------
function frost3AvaSet(K) {
  const sc = this;
  frost3Backdrop(K, sc, { gy: 600, summit: false, sunX: 3000, sunY: -100, clouds: 8, forest: 70 });
  K.motes({ kind: 'fall', x1: -300, x2: 4600, y1: -1200, y2: 0, z1: -900, z2: 300, n: 900, size: 10, col: '#ffffff', opacity: 0.85 });
  // the mountainside rising up behind, on the left
  const slope = [[-600, 1000], [-600, -600], [200, -500], [900, -260], [1600, -40], [2300, 120], [3000, 260], [3800, 380], [4700, 480], [4700, 1000]];
  K.extrude({ pts: slope, d: 400, z: -900, col: '#b9c6e2', tex: 'snow', tile: 300, rough: 0.9, cast: false });
  frost3MtnCliff(K, [[-600, 1000], [-600, 0], [300, 40], [1100, 240], [1900, 380], [2600, 470], [3400, 560], [4700, 640], [4700, 1000]], -620, 200, { n: 70, size: 60, seed: 41, snow: 0.35, col: '#5b6684', col2: '#6f7b9a' });
  // crevasses: dark blue depth and glowing ice lips
  for (const [x1, x2, y1, y2] of [[1320, 1480, 370, 440], [2040, 2420, 440, 500], [3296, 3490, 560, 600]]) {
    K.box({ x: (x1 + x2) / 2, y: 1300, w: x2 - x1 + 4, h: 700, d: 820, z: -280, col: '#13224a', rough: 1, cast: false });
    for (const [x, y] of [[x1, y1], [x2, y2]]) { frost3Merged(K, [frost3MtnBox(x, y + 300, -280, 18, 300, 830)], frost3IceMat(), { cast: false }); frost3Icicles(K, x - 30, x + 30, y + 14, 100, { len: 30, seed: x, glow: true }); }
    K.glow({ x: (x1 + x2) / 2, y: Math.max(y1, y2) + 160, z: 0, r: 160, col: '#4fb4ff', opacity: 0.35 });
  }
  // rocks to hop and the escape boulder
  for (const wl of sc.walls) frost3Boulder(K, (wl.x1 + wl.x2) / 2, wl.x2 - wl.x1 + 22, wl.top, -6, wl.x1, { gy: 510 });
  // wind-torn pines leaning downhill, flags
  for (const [x, y, z, h, lean] of [[300, 300, -300, 200, 0.15], [900, 370, -260, 180, 0.2], [1700, 440, -300, 220, 0.1], [2600, 500, -280, 200, 0.2], [3700, 600, -260, 220, 0.12], [3990, 600, -340, 180, 0.1], [520, 300, -190, 150, 0.25], [2800, 500, -200, 150, 0.2]]) { const p = frost3Pine(K, x, y, z, h); p.rotation.z = -lean; }
  for (const [x, y] of [[700, 300], [1500, 440], [2440, 500], [3080, 560]]) { K.cyl({ x, y, r: 3, h: 70, z: -60, col: '#7a4527' }); const f = K.group({ x: x + 2, y: y - 64, z: -60, dynamic: true }); K.into(f, () => K.extrude({ pts: [[0, -7], [30, 0], [0, 7]], d: 1.5, col: '#e8524a', side: THREE.DoubleSide })); K.anim((t) => { f.rotation.y = Math.sin(t * 10 + x) * 0.5; }); }
  // the snow ramp (kicker)
  // escape boulder
  frost3Boulder(K, 3900, 170, 400, -40, 77, { col: '#7d88a6', gy: 610 });
  frost3GroundCliffs(K, sc, 300, { d: 70 });
  frost3SnowDetails(K, 0, 720, 300, { seed: 3, z1: -300, z2: 200 }); frost3SnowDetails(K, 1480, 2040, 440, { seed: 5, z1: -300, z2: 200 }); frost3SnowDetails(K, 3560, 4300, 600, { seed: 7, z1: -300, z2: 200 });
  frost3Drift(K, -200, 4500, 600, 260, { r: 30, gap: 140, sy: 0.4, sink: 0.62, dz: 40 });
  frost3FixConds();
}
function frost3AvaTick(t, dt, K) {
  const sc = SCENES.frost_avalanche;
  if (!sc._f3ava || sc._f3ava.root.parent !== R3.root) {
    const root = new THREE.Group(); root.userData.dynamic = true; const balls = [];
    const mats = [M3.std('#ffffff', { rough: 0.9 }), M3.std('#e4ecfa', { rough: 0.9 }), M3.std('#c8d6f0', { rough: 1 })];
    for (let i = 0; i < 16; i++) {
      const r = 90 + M3.hsh(i * 3.7) * 90, m = new THREE.Mesh(M3.geo('frostAvaBall', () => new THREE.IcosahedronGeometry(1, 1)), mats[i % 3]);
      m.scale.setScalar(r); m.userData.base = [-60 - M3.hsh(i * 1.3) * 260, -(-260 + (i / 15) * 1250), -300 + M3.hsh(i * 5.1) * 380, r]; m.castShadow = false; root.add(m); balls.push(m);
    }
    const spray = new THREE.Group(); root.add(spray);
    K.into(spray, () => K.motes({ kind: 'float', x1: -200, x2: 120, y1: -300, y2: 1000, z1: -300, z2: 160, n: 160, size: 40, col: '#ffffff', opacity: 0.7, add: false }));
    R3.root.add(root); sc._f3ava = { root, balls, fade: 1 };
  }
  const o = sc._f3ava, x = STORY.chase ? STORY.chase.x : frostAva.x;
  if (frostAva.done) { frostAva.x += 900 * dt; o.root.position.x = Math.max(o.root.position.x + 900 * dt, x); }
  else o.root.position.x = x;
  o.root.position.y = 0;
  o.balls.forEach((m, i) => { const [bx, by, bz, r] = m.userData.base; m.position.set(bx + Math.sin(t * 3 + i) * 26, by + Math.sin(t * 4 + i * 2) * 20, bz); m.rotation.set(t * (1 + i % 3), t * 0.7, -t * 2); m.scale.setScalar(r * (1 + Math.sin(t * 5 + i) * 0.06)); });
}

// ---------- East Ridge crevasses ----------
function frost3CrevSet(K) {
  const sc = this;
  frost3Backdrop(K, sc, { summitX: 2400, sunX: 2200, sunY: 70, gy: 470 });
  frost3Weather(K, sc, { n: 240 });
  for (const [x1, x2] of [[560, 1000], [1400, 1900]]) {
    K.box({ x: (x1 + x2) / 2, y: 1900, w: x2 - x1 + 4, h: 1000, d: 840, z: -280, col: '#0c1838', rough: 1, cast: false });
    K.box({ x: (x1 + x2) / 2, y: 1900, w: x2 - x1 + 40, h: 1430, d: 30, z: -690, col: '#1a3266', tex: 'ice', tile: 120, rough: 0.4, cast: false });
    for (const x of [x1, x2]) { frost3Merged(K, [frost3MtnBox(x, 800, -280, 26, 340, 850)], frost3IceMat(), { cast: false }); K.box({ x, y: 800, w: 8, h: 330, d: 840, z: -280, col: '#8fd8ff', glow: 0.8, emissive: '#4fb0ff', cast: false }); frost3Icicles(K, x - 34, x + 34, 474, 110, { len: 34, seed: x, glow: true }); }
    K.glow({ x: (x1 + x2) / 2, y: 650, z: 40, r: 220, col: '#4fb4ff', opacity: 0.32 });
    for (let i = 0; i < 6; i++) K.cone({ x: x1 + 40 + i * (x2 - x1 - 80) / 5, y: 790, z: -200 + (i % 3) * 120, r: 18, h: 60 + M3.hsh(i + x1) * 70, mat: frost3IceGlowMat(), cast: false });
  }
  // the great ice wall
  frost3Merged(K, [frost3MtnBox(2365, 470, -140, 90, 330, 440)], frost3IceMat(), { cast: false });
  K.box({ x: 2365, y: 470, w: 50, h: 320, d: 300, z: -150, col: '#9fe0ff', glow: 0.6, emissive: '#4fb0ff', cast: false });
  frost3Cap(K, 2365, 140, -140, 90, 440, { h: 14 });
  frost3Icicles(K, 2322, 2408, 156, 82, { len: 40, seed: 7, glow: true });
  for (const u of FROST_CREV_UPS) frost3Updraft(K, u, { vent: u.bot <= 470 });
  for (const u of FROST_CREV_UPS) if (u.bot > 470) { K.cyl({ x: (u.x1 + u.x2) / 2, y: 752, z: -10, r: 40, h: 14, col: '#4a4a5a', metal: 0.4 }); K.light({ x: (u.x1 + u.x2) / 2, y: 690, z: 60, col: '#ffb070', int: 1.2, dist: 360 }); }
  // the ice ledge with the hidden clipping
  // Updraft Cup relics: cairn, banner poles and prayer-flag bunting
  for (let i = 0; i < 5; i++) K.sphere({ x: 300 + (i % 2) * 6, y: 460 - i * 16 - 8, z: -40, r: 18 - i * 2.4, sx: 1.3, sy: 0.6, col: i % 2 ? '#8490ae' : '#6f7b9a', ico: 0, flat: true });
  for (const [x1, x2] of [[100, 520], [1040, 1360], [2480, 2900]]) { K.cyl({ x: x1, y: 460, r: 4, h: 150, z: -120, col: '#7a4527' }); K.cyl({ x: x2, y: 460, r: 4, h: 150, z: -120, col: '#7a4527' }); K.bunting({ x1, x2, y1: 318, y2: 318, z: -120, sag: 34 }); }
  frost3Plaque(K, 2700, 410, -150, 170, 40, 'UPDRAFT CUP', { col: '#2a3352', ink: '#ffd25a', sub: 'East Ridge course', tex: null });
  for (const x of [2620, 2780]) K.cyl({ x, y: 460, r: 4, h: 78, z: -154, col: '#7a4527' });
  for (const [x, z, h] of [[200, -360, 200], [1200, -400, 220], [2100, -360, 180], [2900, -380, 210], [60, -250, 150], [2960, -250, 160]]) frost3Pine(K, x, 462, z, h);
  frost3GroundCliffs(K, sc, 340, { d: 70 });
  frost3Drift(K, -200, 3200, 460, -560, { r: 50, gap: 110, sy: 0.5 });
  for (const [x1, x2] of [[0, 560], [1000, 1400], [1900, 2330], [2400, 3000]]) { frost3SnowDetails(K, x1, x2, 460, { seed: x1 + 3, z1: -260, z2: 200 }); frost3Drift(K, x1 + 20, x2 - 20, 460, 240, { r: 26, gap: 110, sy: 0.4, sink: 0.62, dz: 40 }); }
  for (const x of [400, 2600]) frost3Lantern(K, x, 400, -60, { light: true, int: 1.2, dist: 340 });
  frost3FixConds();
}

// ---------- the Updraft Chimney ----------
function frost3ChimSet(K) {
  const sc = this, BZ = -320;
  K.box({ x: 600, y: 2200, w: 1700, h: 2600, d: 40, z: BZ, col: '#2c3a62', tex: 'stone', tile: 160, rough: 0.95 });
  frost3MtnCliff(K, [[-300, 2000], [-300, -200], [40, -200], [40, 2000]], -60, 260, { n: 40, size: 56, seed: 61, snow: 0.7, col: '#3a4668', col2: '#4a5678' });
  frost3MtnCliff(K, [[1160, 2000], [1160, -200], [1500, -200], [1500, 2000]], -60, 260, { n: 40, size: 56, seed: 67, snow: 0.7, col: '#3a4668', col2: '#4a5678' });
  // glowing ice veins in the back wall
  for (let i = 0; i < 14; i++) { const x = 100 + M3.hsh(i * 2.3) * 1000, y = 100 + i * 130; for (let j = 0; j < 3; j++) { const m = K.box({ x: x + j * 14, y: y + j * 26, w: 4, h: 30, d: 4, z: BZ + 24, col: '#8fd8ff', glow: 0.7, emissive: '#4fb0ff', cast: false }); m.rotation.z = (j % 2 ? 0.6 : -0.5); } }
  // chunky rock studs on the back wall
  const studs = []; for (let i = 0; i < 46; i++) studs.push(frost3MtnRockGeo(60 + M3.hsh(i * 1.7) * 1080, M3.hsh(i * 3.9) * 1820, BZ + 40, 30 + M3.hsh(i) * 40, 1.4, 0.8, 0.6, i, 0));
  frost3Merged(K, studs, M3.std('#34426a', { rough: 0.95, flat: true }), { cast: false });
  // daylight at the top of the chimney
  K.glow({ x: 600, y: -40, z: -100, r: 520, col: frost3Clear() ? '#fff4d8' : '#b8c8ff', opacity: 0.55 });
  K.motes({ kind: 'fall', x1: 0, x2: 1200, y1: -600, y2: 700, z1: -300, z2: 200, n: 160, size: 9, col: '#ffffff', opacity: 0.7 });
  for (const u of FROST_CHIM_UPS) frost3Updraft(K, u, {});
  for (const u of [FROST_CHIM_UPS[0], FROST_CHIM_UPS[2], FROST_CHIM_UPS[4]]) K.light({ x: (u.x1 + u.x2) / 2, y: u.bot - 40, z: 80, col: '#ffa860', int: 1.3, dist: 420 });
  // Sleet's brass loudspeaker horn near the top
  K.cyl({ x: 1060, y: 60, z: -100, r: 4, h: 60, col: FC.ink, metal: 0.6, rz: 0.6 });
  const horn = K.lathe({ x: 1030, y: 40, z: -90, pts: [[4, 0], [8, -20], [20, -40], [40, -52]], col: FC.brass, metal: 0.8, rough: 0.3, seg: 18 }); horn.rotation.z = 2.2; horn.material = horn.material.clone(); horn.material.side = THREE.DoubleSide;
  frost3Sun(K, 1072, 70, -80, 10);
  // the Storm Core hatch: a round brass door with the Sun Hotel badge
  K.cyl({ x: 200, y: 180, z: -60, r: 62, h: 18, col: FC.brass, metal: 0.8, rough: 0.3, rx: Math.PI / 2 }).position.set(200, -118, -60);
  K.cyl({ x: 200, y: 180, z: -50, r: 50, h: 6, col: '#5a6274', metal: 0.6, rough: 0.4, rx: Math.PI / 2 }).position.set(200, -118, -48);
  frost3Sun(K, 200, 118, -42, 28);
  K.glow({ x: 200, y: 118, z: -20, r: 110, col: '#7fd0ff', opacity: 0.45, pulse: 2 });
  K.light({ x: 200, y: 110, z: 40, col: '#7fd0ff', int: 1.4, dist: 360 });
  frost3Drift(K, 40, 1160, 1820, 200, { r: 30, gap: 110, sy: 0.42, sink: 0.62 });
  frost3SnowDetails(K, 40, 1160, 1820, { seed: 9, z1: -260, z2: 160 });
  frost3FixConds();
}

// ---------- the Storm Core ----------
function frost3CoreValveModel(i) {
  return (K, a) => {
    const v = frostCoreValves[i], root = K.group({ z: -24 });
    let wheel, ring, steam, puffs = [];
    K.into(root, () => {
      K.box({ x: 0, y: 0, w: 56, h: 40, d: 56, col: '#8a8f9e', metal: 0.5, rough: 0.4, r: 6 });
      K.cyl({ x: 0, y: -36, r: 13, h: 76, col: FC.copper, metal: 0.75, rough: 0.3 });
      K.cyl({ x: 0, y: -108, r: 22, h: 18, col: '#8a5a2a', metal: 0.7, rough: 0.35 });
      wheel = K.group({ x: -40, y: -24, z: 18, dynamic: true });
      K.into(wheel, () => { K.torus({ x: 0, y: 0, r: 16, t: 3.2, col: FC.red, metal: 0.3, rough: 0.4 }); for (let k = 0; k < 4; k++) K.box({ x: 0, y: 1, w: 3, h: 30, d: 3, col: FC.red, rz: k * Math.PI / 4 }); });
      ring = K.group({ dynamic: true });
      K.into(ring, () => { const m = K.cyl({ x: 0, y: 1, r: 64, h: 1, col: '#ffd25a', opacity: 0.45, glow: 1.5, cast: false }); m.material = m.material.clone(); m.material.depthWrite = false; });
      steam = K.group({ dynamic: true });
      K.into(steam, () => { for (let k = 0; k < 10; k++) { const p = K.sphere({ x: 0, y: 0, r: 1, col: '#ffffff', opacity: 0.8, cast: false, ico: 1 }); p.material = p.material.clone(); puffs.push(p); } });
    });
    frost3Bake(root);
    return (t) => {
      const B = frostCore, over = !F('frost_sleet_beaten') && ((B.state === 'hover' || B.state === 'dive' || B.state === 'frozen') && B.vi === i || (B.state === 'sweep' && Math.abs(B.x - v.x) < 120));
      wheel.rotation.z = v.fire > 0 ? t * 12 : 0;
      ring.visible = over; if (over) ring.children[0].material.opacity = 0.35 + Math.sin(t * 12) * 0.25;
      steam.visible = v.fire > 0;
      if (v.fire > 0) puffs.forEach((p, k) => { const kk = (t * 3 + k / 10) % 1; p.position.set(Math.sin(k * 2.3 + t * 9) * 14, 126 + kk * 220, Math.cos(k * 1.7 + t * 7) * 10); p.scale.setScalar(14 + kk * 20); p.material.opacity = 0.9 * (1 - kk * 0.7); });
    };
  };
}
function frost3CoreSet(K) {
  const sc = this, CZ = 260, R = 880;
  frost3FloorSkin(K, sc, { col: '#4a4256', tex: 'metal', tile: 90 });
  // curved brass dome wall: ribbed panels around an arc
  for (let i = -6; i <= 6; i++) {
    const a = i / 6 * 1.05, x = 750 + Math.sin(a) * R, z = CZ - Math.cos(a) * R;
    const p = K.box({ x, y: 470, w: 160, h: 620, d: 18, z, col: i % 2 ? '#94703e' : '#7e5e34', tex: 'metal', tile: 120, metal: 0.55, rough: 0.45 }); p.rotation.y = -a;
    const rib = K.box({ x: 750 + Math.sin(a + 0.087) * (R - 14), y: 470, w: 14, h: 620, d: 14, z: CZ - Math.cos(a + 0.087) * (R - 14), col: FC.brass, metal: 0.8, rough: 0.3 }); rib.rotation.y = -a;
  }
  K.box({ x: 750, y: 470, w: 2400, h: 30, d: 40, z: CZ - R + 30, col: FC.brass, metal: 0.7, rough: 0.3 });
  // round portholes showing the storm outside
  for (const i of [-4, -2, 2, 4]) { const a = i / 6 * 1.05, x = 750 + Math.sin(a) * (R - 12), z = CZ - Math.cos(a) * (R - 12); const g = K.group({ x, y: 250, z, ry: -a }); K.into(g, () => { K.torus({ x: 0, y: 0, r: 46, t: 8, col: FC.brass, metal: 0.8, rough: 0.3 }); K.cyl({ x: 0, y: 0, r: 42, h: 3, col: frost3Clear() ? '#9fd4ff' : '#3a4a7a', glow: 0.8, rx: Math.PI / 2 }).position.set(0, 0, 0); }); }
  // pipes and gauges
  frost3PipeH(K, 0, 1500, 420, CZ - R + 60, 12, FC.copper); frost3PipeH(K, 0, 1500, 120, CZ - R + 70, 9, FC.copper);
  for (const x of [300, 1200]) frost3PipeV(K, x, 120, 470, -560, 10, FC.copper);
  frost3Gear(K, 160, 230, -560, 60, { speed: 0.5 }); frost3Gear(K, 250, 160, -550, 34, { speed: -0.9 }); frost3Gear(K, 1340, 220, -560, 56, { speed: -0.5 }); frost3Gear(K, 1250, 150, -550, 30, { speed: 1 });
  // the compressor in its cage, and the storm swirling round it
  const ws = K.group({ x: 750, y: 110, z: -260, dynamic: true });
  K.into(ws, () => {
    const st = K.sphere({ x: 0, y: 0, r: 42, sy: 1.5, ico: 0, flat: true, col: '#bfefff', glow: 2.2, emissive: '#5fc8ff', rough: 0.1, cast: false });
    for (let i = 0; i < 3; i++) K.torus({ x: 0, y: 0, r: 70 + i * 10, t: 4, col: FC.brass, metal: 0.8, rough: 0.3, rx: i * 1.0, ry: i * 0.7 });
    K.glow({ x: 0, y: 0, r: 200, col: '#7fd8ff', opacity: 0.7, pulse: 3 });
  });
  K.anim((t) => { ws.rotation.y = t * 0.6; ws.children.forEach((m, i) => { if (i > 0 && i < 4) m.rotation.z = t * (0.5 + i * 0.3); }); });
  K.light({ x: 750, y: 160, z: -100, col: '#8fd8ff', int: 2.0, dist: 900 });
  K.cyl({ x: 750, y: 204, z: -262, r: 13, h: 18, col: FC.brass, metal: 0.8, rough: 0.3 }); K.cyl({ x: 750, y: 190, z: -262, r: 4, h: 14, col: FC.ink, metal: 0.5 });   // the socket the pod's cable plugs into
  const swirl = K.group({ x: 750, y: 110, z: -260, dynamic: true, when: () => !F('frost_sleet_beaten') });
  K.into(swirl, () => { for (let i = 0; i < 3; i++) { const m = K.torus({ x: 0, y: 0, r: 180 + i * 70, t: 22 - i * 4, col: i % 2 ? '#5a6a9a' : '#8a9ac8', rough: 1, rx: Math.PI / 2 - 0.25, cast: false }); m.material = m.material.clone(); m.material.transparent = true; m.material.opacity = 0.45 - i * 0.1; } });
  K.anim((t) => { swirl.rotation.y = -t * 0.8; });
  K.motes({ kind: 'float', x1: 200, x2: 1300, y1: 0, y2: 420, z1: -500, z2: 100, n: 200, size: 10, col: '#ffffff', opacity: 0.7, when: () => !F('frost_sleet_beaten') });
  // floor vents (updrafts in phase 2) and the warm wall lamps
  for (const u of FROST_CORE_UPS) frost3Updraft(K, u, {});
  for (const x of [80, 1420]) { K.box({ x, y: 300, w: 20, h: 40, d: 20, z: -500, col: FC.ink, metal: 0.5 }); K.sphere({ x, y: 290, z: -486, r: 14, col: '#ffd890', glow: 3, cast: false }); }
  K.light({ x: 260, y: 300, z: 60, col: '#ffc070', int: 1.1, dist: 520 }); K.light({ x: 1240, y: 300, z: 60, col: '#ffc070', int: 1.1, dist: 520 });
  // hatches
  K.cyl({ x: 60, y: 400, z: -40, r: 44, h: 10, col: FC.brass, metal: 0.8, rx: Math.PI / 2 }).position.set(60, -400, -40);
  K.box({ x: 1440, y: 460, w: 90, h: 14, d: 90, z: -20, col: FC.brass, metal: 0.7, when: () => F('frost_sleet_beaten') });
  frost3Stripes(K, 1395, 1485, 459, 10, 90);
  frost3FixConds();
}
// Sleet's storm pod: brass hull, glass dome (Sleet's avatar stands inside), propeller, frost cloud
function frost3CoreTick(t, dt, K) {
  const sc = SCENES.frost_core;
  if (!sc._f3pod || sc._f3pod.root.parent !== R3.root) {
    const root = new THREE.Group(); root.userData.dynamic = true; let prop, cloud, whirl, ice, gem;
    K.into(root, () => {
      K.sphere({ x: 0, y: 30, r: 74, sx: 1.05, sy: 0.55, col: FC.copper, metal: 0.75, rough: 0.3, ico: 2 });
      K.torus({ x: 0, y: 14, r: 76, t: 7, col: FC.brass, metal: 0.85, rough: 0.25, rx: Math.PI / 2 });
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; K.sphere({ x: Math.cos(a) * 76, y: 14, z: Math.sin(a) * 76, r: 4, col: FC.ink, metal: 0.6 }); }
      frost3Sun(K, 0, 44, 66, 18);
      const dome = K.sphere({ x: 0, y: -46, r: 72, sy: 1.15, col: '#cfefff', rough: 0.05, metal: 0.1, opacity: 0.28, cast: false, ico: 2 }); dome.material = dome.material.clone(); dome.material.transparent = true; dome.material.depthWrite = false; dome.renderOrder = 5;
      prop = K.group({ y: -136, dynamic: true });
      K.into(prop, () => { K.cyl({ x: 0, y: 0, r: 5, h: 20, col: FC.ink, metal: 0.6 }); for (let k = 0; k < 3; k++) K.box({ x: 0, y: -4, w: 130, h: 3, d: 14, col: FC.brass, metal: 0.8, ry: k * Math.PI / 3 }); });
      ice = K.group({ y: -136, dynamic: true });
      K.into(ice, () => K.sphere({ x: 0, y: 0, r: 70, sy: 0.25, mat: frost3IceGlowMat(), ico: 1, cast: false }));
      cloud = K.group({ y: 70, dynamic: true });
      K.into(cloud, () => { for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; K.sphere({ x: Math.cos(a) * 50, y: 0, z: Math.sin(a) * 30, r: 30, col: '#7a8ab8', rough: 1, ico: 1, cast: false }); } });
      whirl = K.group({ dynamic: true });
      K.into(whirl, () => { for (let i = 0; i < 3; i++) { const m = K.torus({ x: 0, y: 0, r: 96 + i * 10, t: 3, col: '#ffffff', glow: 0.8, rx: Math.PI / 2 + 0.3 * (i - 1), cast: false }); m.material = m.material.clone(); m.material.transparent = true; m.material.opacity = 0.5; } });
      K.glow({ x: 0, y: 40, r: 120, col: '#7fd0ff', opacity: 0.35, pulse: 4 });
      // the tuning crystal, jammed backwards into a brass socket on the pod's nose (as the opening caption says)
      gem = K.group({ x: 80, y: 14, z: 30, dynamic: true });
      K.into(gem, () => {
        K.cyl({ x: 0, y: 0, r: 9, h: 14, col: FC.brass, metal: 0.85, rough: 0.3, rz: -Math.PI / 2 }).position.set(-2, 0, 0);
        K.sphere({ x: 16, y: 0, r: 9, sx: 1.7, sy: 0.9, sz: 0.9, ico: 0, flat: true, col: '#8ff0ff', glow: 2.6, emissive: '#5fd8ff', rough: 0.1, cast: false });
        K.glow({ x: 16, y: 0, z: 6, r: 34, col: '#8ff0ff', opacity: 0.7, pulse: 4 });
      });
    });
    // the fat cable from the pod to the pressure cage: five straight pieces along a sagging curve, re-aimed every frame
    const cab = new THREE.Group(); cab.userData.dynamic = true; const segs = [];
    const cmat = M3.std('#2b3048', { rough: 0.75, metal: 0.25 }), cgeo = M3.geo('frostCableSeg', () => new THREE.CylinderGeometry(1, 1, 1, 8));
    for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(cgeo, cmat); m.castShadow = false; cab.add(m); segs.push(m); }
    for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(M3.geo('frostCableCuff', () => new THREE.SphereGeometry(1, 10, 8)), i === 0 || i === 5 ? M3.std(FC.brass, { metal: 0.8, rough: 0.3 }) : cmat); m.castShadow = false; cab.add(m); segs.push(m); }
    R3.root.add(root); R3.root.add(cab); sc._f3pod = { root, prop, cloud, whirl, ice, gem, cab, segs };
  }
  const B = frostCore, o = sc._f3pod;
  o.root.visible = B.state !== 'idle';
  o.root.position.set(B.x, -B.y, 10);
  const crashed = B.state === 'crashed';
  o.gem.visible = !F('frost_core_won');
  o.cab.visible = o.root.visible && !crashed && B.state !== 'dead' && !F('frost_sleet_beaten');
  if (o.cab.visible) {
    const V = THREE.Vector3, a = new V(B.x - 20, -(B.y + 6), -52), c = new V(750, -196, -262), m = new V((a.x + c.x) / 2, Math.min(a.y, c.y) - 70, (a.z + c.z) / 2), up = new V(0, 1, 0), pts = [];
    for (let i = 0; i <= 5; i++) { const k = i / 5, u = 1 - k; pts.push(new V(u * u * a.x + 2 * u * k * m.x + k * k * c.x, u * u * a.y + 2 * u * k * m.y + k * k * c.y, u * u * a.z + 2 * u * k * m.z + k * k * c.z)); }
    for (let i = 0; i < 5; i++) { const s = o.segs[i], d = pts[i + 1].clone().sub(pts[i]), len = d.length() || 1; s.position.copy(pts[i]).add(pts[i + 1]).multiplyScalar(0.5); s.scale.set(6.5, len, 6.5); s.quaternion.setFromUnitVectors(up, d.multiplyScalar(1 / len)); }
    for (let i = 0; i < 6; i++) { const s = o.segs[5 + i]; s.position.copy(pts[i]); s.scale.setScalar(i === 0 || i === 5 ? 9.5 : 6.5); }
  }
  o.root.rotation.z = crashed ? 0.5 : B.state === 'hurt' || B.state === 'dead' ? Math.sin(t * 30) * 0.2 : Math.sin(t * 1.5) * 0.05;
  o.prop.rotation.y += dt * (B.state === 'frozen' || crashed ? 0 : 18);
  o.ice.visible = B.state === 'frozen';
  o.cloud.visible = !crashed; o.cloud.rotation.y = t * 2;
  o.whirl.visible = B.state === 'sweep'; o.whirl.rotation.y = t * 7;
}

// Ice block for the control room
function frost3IceBlock(K, a) { frost3Merged(K, [frost3MtnBox(0, 0, 0, 78, 44, 66)], frost3IceMat(), { cast: false }); K.sphere({ x: 0, y: -46, r: 30, sy: 0.25, col: FC.snow, cast: false }); }

// the Gust Glide umbrella-wing. The engine shows it over the player while gliding, on every island.
glideProp3d = function (K) {
  const c = K.lathe({ x: 0, y: 0, pts: [[0, -12], [24, -8], [46, 4], [56, 14], [0, 6]], col: FC.red, seg: 16 }); c.material = c.material.clone(); c.material.side = THREE.DoubleSide;
  for (let i = 0; i < 3; i++) K.torus({ x: 0, y: -4 + i * 6, r: 18 + i * 13, t: 2, col: i % 2 ? '#ffd25a' : '#62c6c9', rx: Math.PI / 2 });
  K.cyl({ x: 0, y: 70, r: 2, h: 82, col: FC.brass, metal: 0.8 });
  K.sphere({ x: 0, y: -14, r: 4, col: FC.brass, metal: 0.8 });
};
function frost3GlideTick() { } // still wired to the glide scenes; the engine draws the glider now
// ---------- wiring ----------
(function frost3WireV3() {
  const crash = SCENES.frost_crash;
  Object.assign(crash, { floorZ: [-700, 330], set3d: frost3CrashSet });
  frost3NoFx(crash);
  frost3Actor('frost_crash', 'The Kitefish').model3d = (K, a) => { const g = K.group({ dynamic: true }); let u; K.into(g, () => { u = frost3Kitefish(K, a); }); return (t, dt, a2) => { g.rotation.z = -(a2.rot || 0); if (u) u(t, dt, a2); }; };
  frost3Actor('frost_crash', 'Flurry').model3d = frost3FlurryActor('smug', { crystal: () => true });
  frost3Actor('frost_crash', 'Snowdrift').model3d = () => {}; frost3Actor('frost_crash', 'Big Snowdrift').model3d = () => {};
  frost3Actor('frost_crash', 'Signpost').model3d = () => {};
  const camp = SCENES.frost_camp, cs = camp.set3d;
  camp.set3d = function (K) { cs.call(this, K); frost3CampV3Set(K); frost3FixConds(); };
  for (const n of ['Thistlecog’s Workshop', 'Story Sign', 'Weather Instruments']) frost3Actor('frost_camp', n).model3d = () => {};
  const ws = SCENES.frost_workshop;
  Object.assign(ws, { floorZ: [-260, 140], set3d: frost3WorkshopSet, tick3d: frost3GlideTick, env3d: FROST_ENV_GEAR });
  for (const n of ['Weather Primer', 'Weather Map', 'Umbrella-Wing']) frost3Actor('frost_workshop', n).model3d = () => {};
  const ava = SCENES.frost_avalanche;
  Object.assign(ava, { floorZ: [-700, 260], set3d: frost3AvaSet, tick3d: frost3AvaTick, noBlades: true,
    env3d: { sky: ['#141c3c', '#2a3a6c', '#5a6ea4', '#9aa6cc'], fog: ['#6a7cb0', 1400, 7000], sun: ['#ffd8b0', 1.3, [-0.5, 0.6, 0.6]], hemi: ['#a0b4ea', '#4a5684', 1.15], exposure: 1.0, bloom: [0.55, 0.6, 0.85] } });
  frost3NoFx(ava);
  frost3Actor('frost_avalanche', 'Big Boulder').model3d = () => {};
  const crev = SCENES.frost_crevasse;
  Object.assign(crev, { floorZ: [-700, 300], set3d: frost3CrevSet, tick3d: frost3GlideTick });
  frost3NoFx(crev);
  frost3Actor('frost_crevasse', 'Trail Cairn').model3d = () => {};
  // platforms are built before set3d runs, so their models are wired here
  ava.plats[3].model3d = (K2, p) => { K2.extrude({ pts: [[0, 0], [p.w, -44], [p.w + 10, -44], [p.w + 10, 80], [0, 80]], d: 160, z: -60, col: FC.snow, rough: 0.8 }); K2.box({ x: p.w * 0.55, y: -16, w: p.w * 0.9, h: 4, d: 150, z: -60, col: '#e8f2ff', rough: 0.25, rz: 0.42 }); K2.cyl({ x: p.w, y: 0, r: 2.5, h: 60, z: 60, col: FC.ink }); K2.extrude({ pts: [[p.w, -60], [p.w + 30, -52], [p.w, -44]], d: 1.5, z: 60, col: '#ffd25a', side: THREE.DoubleSide }); };
  for (let i = 0; i < 3; i++) ava.plats[i].model3d = frost3MtnCrumble;
  SCENES.frost_crevasse.plats[0].model3d = frost3MtnIceLedge;
  for (const p of SCENES.frost_updraft.plats) p.model3d = p.s === 'ice' ? frost3MtnIceLedge : frost3MtnRockLedge;
  const hail = (K, h) => { K.sphere({ x: 0, y: 0, r: 13, ico: 1, flat: true, mat: frost3IceGlowMat(), cast: false }); K.glow({ x: 0, y: 0, r: 30, col: '#bfefff', opacity: 0.5 }); };
  const hz = SCENES.frost_updraft.hazards; SCENES.frost_updraft.hazards = () => hz().map((h) => Object.assign(h, { model3d: frost3Hz(hail) }));
  const chim = SCENES.frost_updraft;
  Object.assign(chim, { floorZ: [-320, 220], set3d: frost3ChimSet, tick3d: frost3GlideTick, env3d: { sky: ['#0a1028', '#18244a'], fog: ['#101a38', 1500, 6000], sun: ['#ffe0c0', 1.3, [-0.3, 0.8, 0.55]], hemi: ['#b4c6f4', '#4a4058', 1.6], exposure: 1.15, bloom: [0.6, 0.6, 0.8] } });
  frost3Actor('frost_updraft', 'Storm Core Hatch').model3d = () => {};
  const core = SCENES.frost_core;
  Object.assign(core, { floorZ: [-600, 160], set3d: frost3CoreSet, tick3d(t, dt, K) { frost3CoreTick(t, dt, K); frost3GlideTick(t, dt, K); }, env3d: { ...FROST_ENV_STATION, hemi: ['#9aaad8', '#3a3040', 1.1], bloom: [0.7, 0.6, 0.8] } });
  ['West Thaw Valve', 'Middle Thaw Valve', 'East Thaw Valve'].forEach((n, i) => { frost3Actor('frost_core', n).model3d = frost3CoreValveModel(i); });
  frost3Actor('frost_core', 'Vent Hatch').model3d = () => {}; frost3Actor('frost_core', 'Hatch to Control Room').model3d = () => {};

  frost3Actor('frost_control', 'Ice Block').model3d = frost3IceBlock;
  frost3Actor('frost_ride', 'Avalanche Run Sign').model3d = (K) => { K.cyl({ x: 0, y: 0, r: 4, h: 100, z: -30, col: '#7a4527' }); frost3Plaque(K, 0, -120, -26, 120, 40, 'AVALANCHE RUN', { col: '#e8524a', ink: '#fff6e0', sub: 'experts only', tex: null }); };
  frost3Actor('frost_roof', 'Flurry (rematch)').model3d = frost3FlurryActor('happy', { scarf: () => true });
  // Flurry the sidekick everywhere
  for (const id of ['frost_workshop', 'frost_avalanche', 'frost_cablebase', 'frost_crevasse', 'frost_updraft', 'frost_core']) for (const a of SCENES[id].actors) if (a.buddy) a.model3d = frost3FlurryActor('happy');
})();

// The Sun Hotel kept its own timetable. Three independent witnesses and a
// jammed mail chute supply the record Ziggy needs before his first departure.
const FROST_CHITS = [
  {
    name: 'Grandpa Wendell  ·  Opening time',
    cards: ['Door', 'Cocoa', 'Mittens', 'Bell'], order: [2, 3, 1, 0],
    notes: ['The bell rang two places after the cocoa boiled.', 'I put on my mittens just before the bell.', 'The door was open before the cocoa boiled.'],
    intro: 'Put the morning in order, earliest on the left.',
    tip: 'Cocoa, Mittens and Bell make an unbroken block.',
  }, {
    name: 'Hettie  ·  The queue for breakfast',
    cards: ['Porter', 'Pipkin', 'Mum', 'Bess', 'Guide'], order: [3, 4, 0, 2, 1],
    notes: ['Mum stood directly between Pipkin and Bess.', 'Pipkin came before Bess. The guide was behind Mum.', 'The porter stood two places ahead of Mum.'],
    intro: 'Five mugs out. Only the porter and the guide came back.',
    tip: 'The porter, then the three family members, must be together.',
  }, {
    name: 'The porter  ·  Loading the lift',
    cards: ['Skis', 'Post', 'Guests', 'Bags', 'Towels', 'Fuel'], order: [2, 0, 5, 1, 4, 3],
    notes: ['The guests went straight after the post. Their bags went next.', 'The skis went two places before the guests.', 'The towels went immediately before the fuel, after the skis.'],
    intro: 'Reconstruct all six loads. Where does the family fit?',
    tip: 'The skis must touch the post. Only one pair of loads can follow the bags.',
  }, {
    name: 'Pipkin  ·  The last radio call',
    cards: ['Latch', 'Climb', 'Clunk', 'Halt', 'Flag', 'Call'], order: [3, 2, 5, 1, 0, 4],
    notes: ['We heard a clunk right after we started to climb.', 'We waved a flag just after we halted. We called after the flag.', 'The latch clicked three places before the halt.', 'We started to climb before we halted, after the latch.'],
    intro: 'Listen to Pipkin’s account. Arrange the sounds and signals.',
    tip: 'The latch and the halt have exactly two events between them.',
  },
];
function frostLedgerPuzzle() {
  const box = n => 684 / n;
  return wildPuzzle('frost_ledger', {
    title: 'Three mugs left untouched', rounds: FROST_CHITS,
    hint: 'Select two cards to trade their places until all statements fit. Use taps or the numbered keys. “Just before” means in the very next slot to the left.',
    start: r => ({ order: r.order.slice(), held: -1 }),
    move(d, r, i) {
      if (d.held === -1) d.held = i;
      else { const h = d.held; [d.order[h], d.order[i]] = [d.order[i], d.order[h]]; d.held = -1; }
    },
    win: d => d.order.every((v, i) => v === i),
    status(d, r) { return d.held < 0 ? r.intro : 'Move “' + r.cards[d.order[d.held]] + '” where? Tap again to let go.'; },
    pick(x, y, d, r) { if (inRect(x, y, 26, 229, 683, 102)) return Math.floor((x - 26) / box(r.order.length)); },
    key(code, d) { const i = +code.slice(5) - 1; if (code.startsWith('Digit') && i >= 0 && i < d.order.length) return i; },
    hintAt(d, r, n) {
      if (!n) return r.tip;
      const i = d.order.findIndex((v, k) => v !== k);
      return 'Check slot ' + (i + 1) + '. ' + r.cards[i] + ' belongs there.';
    },
    draw(c, d, r, t) {
      rr(c, 25, 53, 686, 154, 9); fs(c, '#ffefcf', 3, '#705050');
      for (let i = 0; i < 14; i++) { circ(c, 48 + i * 49, 58, 5); c.fillStyle = '#493c55'; c.fill(); }
      r.notes.forEach((line, i) => {
        const y = 134 + (i - (r.notes.length - 1) / 2) * 33;
        c.fillStyle = '#dacbb5'; c.fillRect(48, y + 14, 640, 1.5);
        wildText(c, line, 368, y, 19, '#2e3551', 636);
      });
      d.order.forEach((v, i) => {
        const w = box(d.order.length), x = 26 + i * w, y = i === d.held ? 214 + Math.sin(t * 4) * 2 : 231;
        rr(c, x + 3, y, w - 6, 99, 8); fs(c, i === d.held ? '#ffd16c' : '#dffaff', 3);
        c.fillStyle = '#bf4c55'; c.fillRect(x + 4, y + 35, w - 8, 4);
        wildText(c, '0' + (i + 1), x + w / 2, y + 19, 16, '#87414c');
        wildText(c, r.cards[v], x + w / 2, y + 65, 20, INK, w - 14);
        for (let k = 0; k < 5; k++) { circ(c, x + w / 2 - 32 + 16 * k, y + 96, 3); c.fillStyle = '#345078'; c.fill(); }
      });
    },
    winText: 'Pipkin’s order has a cabin number in tiny lettering.',
    finish() {
      give('frost_ledger');
      say([['Hettie', 'Here it is, dear. Special breakfast for Cabin Zero. Booked by the Sun Hotel. Charged to the inspection office.'],
        ['me', 'The children ordered a third hot chocolate for their mum. Why isn’t her name in the guest book?'],
        ['Hettie', F('frost_chute') ? 'Compare that signature with your letter. Take both to Ziggy’s station.' : 'Check the mail chute at Penguin Post, east of here. The hotel gets a lot of letters marked RETURN TO SENDER.']]);
    },
  });
}

const FROST_CHUTES = [
  ['.X..o', '.....', '...##', '..@..'],
  ['....o', '..##.', '..X..', '....#', '.@#..'],
  ['#....', '..Xo.', '..#Xo', '.....', '....@'],
  ['.o...#', '.X....', '#.o...', '#X.#.@', '#....#'],
  ['...##.', '.X.#..', '.X@.#.', '#..o.o', '....#.'],
];
function frostMailStep(d, r, dir) {
  const offset = [-r.w, 1, r.w, -1][dir];
  const valid = p => r.cells[p] && r.cells[p] !== '#' && (dir % 2 === 0 || Math.floor(p / r.w) === Math.floor((p - offset) / r.w));
  const man = d.man + offset, boxes = d.boxes.slice(), i = boxes.indexOf(man);
  if (!valid(man)) return null;
  if (i >= 0) {
    if (!valid(man + offset) || boxes.includes(man + offset)) return null;
    boxes[i] = man + offset; boxes.sort((a, b) => a - b);
  }
  return { man, boxes };
}
function frostMailWin(d, r) { return d.boxes.every(p => r.cells[p] === 'o'); }
function frostMailPuzzle() {
  const rounds = FROST_CHUTES.map((map, i) => ({
    name: ['The custard crate', 'Up the sorting line', 'A double delivery', 'The long way round', 'Dead letter office'][i],
    intro: i === 0 ? 'Push the parcel onto the gold stamp.' : 'Unjam the next chute. You can walk across an empty stamp.',
    cells: map.join(''), w: map[0].length, h: map.length,
  }));
  const arrow = [[549, 109], [631, 177], [549, 245], [467, 177]];
  const dirs = ['up', 'right', 'down', 'left'];
  return wildPuzzle('frost_chute', {
    title: 'Penguin Post  ·  Below the counter', rounds,
    hint: 'Walk behind a box to push it onto a gold stamp. You can’t pull parcels, or push two at once. Tap the arrows or use the arrow keys. U undoes a move.',
    start(r) { return { man: r.cells.indexOf('@'), boxes: [...r.cells].flatMap((v, k) => v === 'X' ? [k] : []) }; },
    move(d, r, a) {
      const step = frostMailStep(d, r, a);
      if (!step) return 'No room. Move around the parcel or undo a step.';
      Object.assign(d, step);
    },
    win: frostMailWin,
    hintAt(d, r, n) {
      if (!n) return 'Push along a wall only when there’s a stamp on that same wall.';
      const path = wildRoute(d, [0, 1, 2, 3], (p, a) => frostMailStep(p, r, a), p => frostMailWin(p, r));
      if (!path) return 'A parcel is trapped. Undo a push or restart this chute.';
      return 'Walk ' + path.slice(0, n === 1 ? 1 : 5).map(k => dirs[k]).join(', then ') + '.';
    },
    pick(x, y) { for (const [j, [a, b]] of arrow.entries()) if (inRect(x, y, a - 39, b - 31, 78, 62)) return j; },
    key(code) { const i = ['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'].indexOf(code); if (i >= 0) return i; },
    draw(c, d, r, t) {
      for (let i = 0; i < r.cells.length; i++) {
        const x = 242 - r.w * 29 + (i % r.w) * 58 + 29, y = 198 - r.h * 29 + Math.floor(i / r.w) * 58 + 29;
        const wall = r.cells[i] === '#', goal = r.cells[i] === 'o';
        rr(c, x - 28, y - 28, 56, 56, 6); fs(c, wall ? '#303651' : '#aedbe5', 2, '#253e61');
        if (wall) { rr(c, x - 23, y - 22, 46, 24, 4); fs(c, '#535370', 2); }
        if (goal) { circ(c, x, y, 22); fs(c, '#ffc451', 3); wildText(c, '★', x, y, 26, INK); }
        if (d.boxes.includes(i)) {
          rr(c, x - 24, y - 23, 48, 46, 4); fs(c, goal ? '#7be69d' : '#d18b52', 3);
          c.fillStyle = '#fff1cd'; c.fillRect(x - 4, y - 22, 8, 44); c.fillRect(x - 23, y - 5, 46, 8);
          circ(c, x, y, 9); fs(c, goal ? '#287052' : '#c8534d', 2);
          if (goal) wildText(c, '✓', x, y, 15);
        }
        if (d.man === i) {
          c.save(); c.translate(x, y + 22); frostPenguin(c, t, { s: .58, cap: '#e8524a', face: 1 }); c.restore();
        }
      }
      for (const [i, [x, y]] of arrow.entries()) pzButton(c, x - 39, y - 31, 78, 62, ['↑', '→', '↓', '←'][i], false, '#ddf7ff');
      wildText(c, 'STAMPS   ' + d.boxes.filter(p => r.cells[p] === 'o').length + ' / ' + d.boxes.length, 549, 317, 17);
    },
    winText: 'A sealed report slides out from under the conveyor.',
    finish() {
      give('frost_chute');
      say([['Clerk Nib', 'Oh crumbs. I kept returning this inspection report. It says NO SUCH CABIN on the envelope.'],
        [null, 'Inside, a woman has written “Cabin Zero. Failed brake test. Do not run.” Below her signature are two little drawings of a family in the snow.'],
        ['me', F('frost_ledger') ? 'I recognize that handwriting. Pipkin’s mum was the inspector! Ziggy needs to see this.' : 'Two kids and a woman with a badge. Check Hettie’s order rack at the Toasty Mitten.']]);
    },
  });
}

// Party, lantern side and charge define the entire rescue problem. The least
// remaining cost is independent of how a party reached its side of the line.
const FROST_RELAYS = [
  ['Signal crew', [3, 1, 2]],
  ['First aid', [2, 7, 1, 10]],
  ['Heating crew', [8, 3, 12, 2, 5]],
  ['Rescue detail', [6, 14, 1, 9, 2, 16]],
];
function frostRelayNext(where, far, r) {
  const result = [];
  for (let i = 0; i < r.times.length; i++) {
    if (!!(where & (1 << i)) !== far) continue;
    for (let j = i; j < r.times.length; j++) {
      if (!!(where & (1 << j)) !== far) continue;
      const group = (1 << i) | (1 << j);
      result.push({ group, where: where ^ group, minutes: Math.max(r.times[i], r.times[j]) });
    }
  }
  return result;
}
function frostRelayPlan(where, far, r) {
  const queue = [{ where, far, time: 0, first: 0 }], visited = new Set();
  while (queue.length) {
    queue.sort((a, b) => b.time - a.time);
    const p = queue.pop(), key = p.where * 2 + Number(p.far);
    if (visited.has(key)) continue;
    if (p.where === r.all) return p;
    visited.add(key);
    for (const move of frostRelayNext(p.where, p.far, r)) {
      if (!visited.has(move.where * 2 + Number(!p.far))) queue.push({
        where: move.where, far: !p.far, time: p.time + move.minutes, first: p.first || move.group,
      });
    }
  }
}
function frostRelayPuzzle() {
  const rounds = FROST_RELAYS.map(([name, times]) => {
    const r = { name, times, all: (1 << times.length) - 1, intro: 'Choose one or two penguins on the lit side. Send the lamp with them.' };
    r.limit = frostRelayPlan(0, false, r).time;
    return r;
  });
  const bits = (r, mask) => r.times.filter((_, i) => mask & (1 << i));
  function point(i, d) {
    const offset = Math.floor(i / 3) * 73;
    return [243 + (i % 3) * 125, d.where & (1 << i) ? 89 + offset : 311 - offset];
  }
  return wildPuzzle('frost_relay', {
    title: 'The whiteout crossing', rounds,
    hint: 'Get every penguin to the top before the lamp runs down. One or two can cross per trip. The slower one sets the time. Someone must bring the lamp back. Press 1–6 and Space, or tap.',
    start: () => ({ where: 0, far: false, selected: 0, elapsed: 0 }),
    move(d, r, a) {
      if (a !== 'send') {
        if (!!(d.where & (1 << a)) !== d.far) return 'Pick someone on the same side as the lamp.';
        const group = d.selected ^ (1 << a);
        if (bits(r, group).length > 2) return 'Only two can fit under one lamp. Tap again to put a penguin down.';
        d.selected = group; return;
      }
      const m = frostRelayNext(d.where, d.far, r).find(m => m.group === d.selected);
      if (!m) return 'Select a penguin to carry the lamp.';
      if (d.elapsed + m.minutes > r.limit) return 'Not enough light. Undo a trip or restart with the same crew.';
      d.where = m.where; d.far = !d.far; d.elapsed += m.minutes; d.selected = 0;
    },
    win: (d, r) => d.where === r.all,
    status(d, r) {
      if (d.elapsed + frostRelayPlan(d.where, d.far, r).time > r.limit) return 'That route is too slow. Undo a crossing to find a faster route.';
      if (d.selected) return 'This trip will take ' + Math.max(...bits(r, d.selected)) + ' min. Tap Cross when ready.';
      return d.far ? 'Someone must bring the lamp back.' : 'Who should cross next?';
    },
    hintAt(d, r, n) {
      if (!n) return 'Try sending the two slowest together. Save your quickest for return trips.';
      const p = frostRelayPlan(d.where, d.far, r);
      if (d.elapsed + p.time > r.limit) return 'Even the quickest finish needs ' + p.time + ' more min. Undo the last crossing.';
      return (d.far ? 'Bring back ' : 'Send over ') + bits(r, p.first).join(' and ') + ' min. Tap Cross.';
    },
    key(code, d, r) {
      if (code === 'Space') return 'send';
      const i = +code.slice(5) - 1; if (code.startsWith('Digit') && i >= 0 && i < r.times.length) return i;
    },
    pick(x, y, d, r) {
      if (inRect(x, y, 578, 159, 132, 61)) return 'send';
      for (let i = 0; i < r.times.length; i++) { const [cx, cy] = point(i, d); if (inRect(x, y, cx - 57, cy - 33, 114, 66)) return i; }
    },
    draw(c, d, r, t) {
      for (const far of [true, false]) {
        const y = far ? 52 : 201;
        rr(c, 16, y, 550, 144, 16); fs(c, far === d.far ? '#4c7388' : '#253a58', 3, far === d.far ? '#ffdf89' : '#5e7b9b');
        wildText(c, far ? 'OUTPOST' : 'STATION', 97, y + 35, 18, '#f2fbff');
        if (far === d.far) {
          circ(c, 97, y + 90, 29); fs(c, '#ffed9a', 3, '#ffcd74');
          wildText(c, '☀', 97, y + 90, 32, '#815035');
        }
      }
      r.times.forEach((v, i) => {
        const [x, y] = point(i, d), chosen = d.selected & (1 << i);
        rr(c, x - 56, y - 30, 112, 60, 9); fs(c, chosen ? '#ffdb79' : '#e6f6ff', 3);
        c.save(); c.translate(x - 31, y + 22); frostPenguin(c, t, { s: .52, cap: '#d74d46', face: 1 }); c.restore();
        wildText(c, '#' + (i + 1), x + 20, y - 11, 14, '#586588');
        wildText(c, v + ' min', x + 20, y + 11, 17, INK);
      });
      wildText(c, 'LIGHT LEFT', 644, 86, 16); wildText(c, (r.limit - d.elapsed) + ' min', 644, 118, 23, '#ffea93');
      pzButton(c, 578, 159, 132, 61, d.far ? 'Cross ↓' : 'Cross ↑', true);
      wildText(c, '1–2 per trip', 644, 267, 16); wildText(c, 'Lamp moves', 644, 295, 16);
      wildText(c, 'every trip.', 644, 317, 16);
    },
    winText: 'The outpost lights up. A radio comes alive!',
    finish() {
      give('frost_relay');
      say([['Ziggy', 'The penguins reached the outpost! Try their radio, quick!'],
        ['Pipkin', 'Hello? The man in the white coat punched Mum’s ticket. Then he pulled the lever himself.'],
        ['me', 'Mum was supposed to inspect the cable. Somebody gave her a ride instead.'],
        ['Ziggy', 'Take this radio. I’ll keep the crews listening. Go on up in Seven. We’ll call you when we have a fix.']]);
    },
  });
}


const FROST_LOGS = [
  ['frost_ledger', 'Order rack', 'frost_lodge', 682, 'Hettie',
    'The three down here never came back for their cocoa. Their ticket got mixed in with my breakfast orders. Help me put these in order?',
    'Three mugs for Cabin Zero, owing to the inspector. A family ticket signed by Pipkin’s mum.'],
  ['frost_chute', 'Mail chute', 'frost_post', 882, 'Clerk Nib',
    'Something’s lodged in the returns chute. I can squeeze in and push the parcels. You tell me which way to waddle.',
    'The inspector grounded Cabin Zero after the brake test. Somebody returned her report unopened.'],
  ['frost_relay', 'Outpost lamp', 'frost_cablebase', 1224, 'Ziggy',
    'One working lamp. Four crews to send across the snow bridge. If we get the radio running, we’ll hear the whole mountain.',
    'A radio on the outpost frequency. The rescue crew can clear one thundercloud for the flight.'],
];
function frostDispatchHint() {
  if (F('frost_ride_done') || F('frost_relay')) return '';
  if (!F('frost_ledger')) return 'Sort the order rack at the Toasty Mitten in Base Camp.';
  if (!F('frost_chute')) return 'Unjam the mail chute at Penguin Post in Base Camp.';
  return F('frost_cable_on') ? 'Operate the outpost lamp beside Gondola No. 7.' : '';
}
function frostDispatch(i) {
  const [id, , , , who, intro, finding] = FROST_LOGS[i];
  if (F(id)) { say([[who, finding]]); return; }
  if (i === 2) {
    if (!F('frost_ledger') || !F('frost_chute')) {
      say([['Ziggy', 'Zero was struck from the register. I need two records before I can call out the crew.'],
        ['Ziggy', frostDispatchHint()], ['Ziggy', 'Rumbleton’s sled in the pass goes straight back down to Base Camp.']]); return;
    }
    if (!F('frost_cable_on')) { say([['Ziggy', 'No current yet. Get the gondola controls working first.']]); return; }
  }
  const open = () => openPuzzle([frostLedgerPuzzle, frostMailPuzzle, frostRelayPuzzle][i]());
  if (F(id + '_board')) open();
  else say([...(i === 2 ? [[null, 'Two signatures. One match. Ziggy uncaps his pen and writes CABIN ZERO back in the book.']] : []), [who, intro]], open);
}
FROST_LOGS.forEach(([id, name, room, x, , , desc], i) => {
  const labels = ['ORDERS', 'RETURNS', 'OUTPOST'];
  ITEMS[id] = { name: ['Family ticket', 'Returned report', 'Outpost radio'][i], desc,
    icon(c) { rr(c, 7, 12, 50, 41, 5); fs(c, '#ffe6c7', 3); wildText(c, ['3', '!', 'FM'][i], 32, 33, 20, INK); } };
  SCENES[room].actors.push({
    name, x, y: 460, w: 88, h: 132, cond: () => !F('frost_ride_done'),
    hint: 'Examine: ' + name, talk() { frostDispatch(i); },
    use(item) {
      if (i !== 2 || !['frost_ledger', 'frost_chute'].includes(item)) return false;
      frostDispatch(i); return true;
    },
    draw(c) {
      rr(c, -35, -112, 70, 112, 8); fs(c, '#a74442', 3); rr(c, -30, -80, 60, 57, 4); fs(c, '#e4ba7b', 2);
      wildText(c, labels[i], 0, -97, 13, '#fff5cb', 66);
      if (!F(id)) { circ(c, 0, -128, 13); fs(c, '#ffd464', 2); }
    },
    model3d(K) {
      const panel = K.group({ z: -45 });
      K.into(panel, () => {
        K.box({ x: 0, y: 0, w: 74, h: 104, d: 46, col: '#94413f', r: 6, tex: 'planks' });
        frost3Plaque(K, 0, -98, 26, 88, 31, labels[i], { col: '#263c5a', ink: '#ffdd99', tex: null });
        if (i === 2) {
          K.cyl({ x: 0, y: -105, r: 18, h: 46, col: '#ffe49e', emissive: '#ffd066', glow: 1.8 });
          K.cone({ x: 0, y: -151, r: 25, h: 15, col: '#984041' });
        } else {
          for (let row = 0; row < (i ? 1 : 3); row++) {
            K.box({ x: 0, y: -12 - 22 * row, z: 24, w: 59, h: i ? 48 : 15, d: 5, col: '#37273c' });
            K.box({ x: row * 3, y: -12 - 22 * row, z: 27, w: i ? 42 : 32, h: i ? 34 : 13, d: i ? 25 : 4, rz: .13, col: i ? '#d79a64' : '#ffedcc' });
          }
        }
        const glow = K.group({ dynamic: true, when: () => !F(id) });
        K.into(glow, () => { K.glow({ x: 0, y: i === 2 ? -130 : -109, z: 10, r: 85, col: '#ffdc94', opacity: .7, pulse: 3 }); });
      });
    },
  });
});


// Pipkin and Bess finally have somewhere to stand outside the radio.
SCENES.frost_lodge.actors.push(
  { name: 'Pipkin', x: 682, y: 460, scale: .85, voice: 1.42, cond: () => F('frost_home'),
    look: { ...FROST_LOOK.tilly, skin: '#b87c58', hatColor: '#ffcc58', shirt: '#4a7bd8', scarf: '#ef6c53', glasses: 'round' },
    talk() {
      say([['Pipkin', 'Hello? Hello? Cabin Zero to…'],
        [null, 'Pipkin lowers the radio. You’re standing right there.'],
        ['Pipkin', getF('frost_clear_leg') === 1 ? 'That gap in the clouds gave us our first look at you.' : 'I could see our house all the way home. Mum says she never took her eyes off you.'],
        ['Pipkin', 'I’m going to keep this though. So I can call Flurry on Fridays.']]);
    } },
  { name: 'Bess', x: 225, y: 460, scale: .77, voice: 1.55, cond: () => F('frost_home'),
    look: { ...FROST_LOOK.tilly, skin: '#b87c58', hair: 'ponytail', hatColor: '#ffcc58', shirt: '#ab587b', scarf: '#81e2ac', freckles: true },
    talk() { say([['Bess', 'We tried the emergency number six times. Then I had an idea. I asked for two hot chocolates and a lawyer.'],
      ['Bess', 'They asked if I’d like marshmallows with that.']]); } },
);
frostWrapEnter();
