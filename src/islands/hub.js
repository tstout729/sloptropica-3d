// ============================================================
// HOME — DRIFTWIND HARBOR: the hub town, shop and tutorial.
// Also the reference example of every engine feature.
// ============================================================
ISLANDS.hub = {
  hub: true, name: 'Driftwind Harbor', tag: 'Home port of the Kitefish.', order: 0,
  start: 'hub_dock', spawn: { x: 380, y: 460 }, map: { x: 470, y: 300, r: 95 },
  secrets: 4, music: 'hub',
  goal: () => !F('hub_met_wren') ? 'Say hello to Captain Wren on the dock.' : 'Explore the harbor, then fly the Kitefish to an island.',
  quests: () => [
    { name: 'Pim’s lucky key', done: F('hub_pim_done'), hint: F('hub_pim_asked') ? 'Something magnetic, something stringy… and the well.' : 'Old Pim by the well looks worried.' },
    { name: 'The notice-board lockbox', done: F('hub_lockbox'), hint: 'The postcard on the board has the clue.' },
  ],
  mapArt(c, t) { hubMapArt(c, t); },
  comicIntro: () => [[
    { caption: 'A gull lands on your windowsill with a letter tied to its leg.', draw(c, t, w, h) { hubComicRoom(c, t, w, h); } },
    { caption: '“Dear Traveler: the islands are in trouble. Come quick. Bring the Kitefish. — Captain Wren”', draw(c, t, w, h) { hubComicLetter(c, t, w, h); } },
    { caption: 'You untie the Kitefish, and away you go.', draw(c, t, w, h) { hubComicFly(c, t, w, h); } },
  ]],
};
SONGS.hub = { bpm: 108, root: 392, wave: 'triangle', swing: 0.12,
  mel: [7, null, 4, 7, 9, null, 7, 4, 2, null, 4, null, 0, null, null, null, 7, null, 9, 11, 12, null, 11, 9, 7, null, 4, 2, 4, null, null, null],
  bass: [0, null, 7, null, 5, null, 7, null, 0, null, 7, null, 2, null, 7, null], chords: [[0, 4, 7], [5, 9, 12], [0, 4, 7], [7, 11, 14]], drums: 'k..hs..hk.khs..h', pad: 'triangle' };

// ---------- items ----------
ITEMS.magnet = { name: 'Horseshoe Magnet', desc: 'Red and silver. Grabs anything made of iron.', icon(c) { c.lineWidth = 14; c.strokeStyle = INK; c.beginPath(); c.arc(32, 28, 16, Math.PI, 0, true); c.stroke(); c.lineWidth = 9; c.strokeStyle = '#e8524a'; c.stroke(); c.fillStyle = '#dfe6f2'; rr(c, 11, 26, 10, 12, 2); fs(c, '#dfe6f2', 2.5); rr(c, 43, 26, 10, 12, 2); fs(c, '#dfe6f2', 2.5); } };
ITEMS.string = { name: 'Kite String', desc: 'A long spool of strong string from Juno’s kite kit.', icon(c) { rr(c, 18, 14, 28, 36, 6); fs(c, '#c98a5a'); for (let y = 20; y < 46; y += 4) { c.beginPath(); c.moveTo(20, y); c.lineTo(44, y); c.lineWidth = 2; c.strokeStyle = '#fff3d6'; c.stroke(); } c.beginPath(); c.moveTo(46, 30); c.quadraticCurveTo(58, 40, 52, 56); c.lineWidth = 2; c.strokeStyle = '#fff3d6'; c.stroke(); } };
ITEMS.magstring = { name: 'Magnet on a String', desc: 'Lower it into something deep and see what sticks.', icon(c) { c.beginPath(); c.moveTo(32, 4); c.lineTo(32, 26); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 12; c.beginPath(); c.arc(32, 40, 13, Math.PI, 0, true); c.stroke(); c.lineWidth = 7; c.strokeStyle = '#e8524a'; c.stroke(); rr(c, 15, 38, 8, 10, 2); fs(c, '#dfe6f2', 2); rr(c, 41, 38, 8, 10, 2); fs(c, '#dfe6f2', 2); } };
ITEMS.pimkey = { name: 'Pim’s Lucky Key', desc: 'An old iron key with a four-leaf clover on the bow.', icon(c) { circ(c, 20, 32, 12); fs(c, '#9aa3b8'); circ(c, 20, 32, 5); fs(c, '#2a2140', 2); rr(c, 30, 28, 26, 8, 2); fs(c, '#9aa3b8'); rr(c, 46, 36, 4, 8, 1); fs(c, '#9aa3b8', 2); rr(c, 52, 36, 4, 6, 1); fs(c, '#9aa3b8', 2); } };
ITEMS.letter = { name: 'Soggy Letter', desc: 'Addressed to “Postmaster Gully, Driftwind Harbor.” Found floating by the dock.', read: { title: 'A soggy letter', style: 'letter', text: 'Dear Gully,\nThe lighthouse keeper on Tidewhistle says the clock there has stopped. The tide has gone strange. Send someone brave.\n— A friend at sea' }, icon(c) { rr(c, 10, 16, 44, 32, 3); fs(c, '#fdf3d8'); c.beginPath(); c.moveTo(10, 16); c.lineTo(32, 34); c.lineTo(54, 16); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke(); c.fillStyle = 'rgba(74,123,216,.35)'; ell(c, 40, 40, 10, 5); c.fill(); } };
ITEMS.charm = { name: 'Golden Kite Charm', desc: 'A tiny gold kite. Legend says it brings fair winds. (A secret!)', icon(c) { c.beginPath(); c.moveTo(32, 8); c.lineTo(50, 28); c.lineTo(32, 52); c.lineTo(14, 28); c.closePath(); fs(c, '#ffd25a'); c.beginPath(); c.moveTo(32, 8); c.lineTo(32, 52); c.moveTo(14, 28); c.lineTo(50, 28); c.lineWidth = 2; c.stroke(); c.beginPath(); c.moveTo(32, 52); c.quadraticCurveTo(24, 58, 30, 62); c.stroke(); } };
recipe('magnet', 'string', 'magstring', 'You tie the kite string around the magnet. Perfect for fishing out metal things.');

// ---------- outfits (sold in the shop) ----------
Object.assign(OUTFITS, {
  skycaptain: { name: 'Sky Captain', price: 60, look: { hat: 'pirate', hatColor: '#2f5f9a', shirt: '#fff3d6', pattern: 'stripe', extra: 'vest', extraColor: '#2f5f9a', pants: '#3a3350', scarf: '#e8524a' } },
  wizard: { name: 'Apprentice Wizard', price: 80, look: { hat: 'wizard', hatColor: '#7a5ac8', shirt: '#7a5ac8', pattern: 'star', extra: 'cape', extraColor: '#4a3a8a', pants: '#3a3350', scarf: null } },
  rockstar: { name: 'Rock Star', price: 90, look: { hat: 'headphones', hatColor: '#e8524a', glasses: 'shades', shirt: '#221c35', pattern: 'star', extra: 'necklace', extraColor: '#ffd25a', pants: '#3a3350' } },
  royal: { name: 'Royal Visitor', price: 120, look: { hat: 'crown', shirt: '#e8524a', pattern: 'plain', extra: 'cape', extraColor: '#7a2a3e', pants: '#fff3d6', scarf: null } },
  gardener: { name: 'Gardener', price: 50, look: { hat: 'sunhat', hatColor: '#f0d27a', shirt: '#ff8fb8', pattern: 'dots', extra: 'overalls', extraColor: '#4a7bd8', pants: '#4a7bd8' } },
  scientist: { name: 'Lab Genius', price: 70, look: { hat: 'goggles', shirt: '#62c6c9', extra: 'labcoat', glasses: 'round', pants: '#3a3350' } },
  hero: { name: 'Caped Hero', price: 100, look: { hat: 'none', shirt: '#4a7bd8', pattern: 'star', extra: 'cape', extraColor: '#e8524a', pants: '#4a7bd8', shoes: '#e8524a' } },
  chefout: { name: 'Head Chef', price: 40, look: { hat: 'chef', shirt: '#fff', pattern: 'plain', extra: 'apron', extraColor: '#e8524a', pants: '#3a3350' } },
  wings: { name: 'Fairy Wings', price: 110, look: { hat: 'flower', hatColor: '#ff8fb8', shirt: '#cfe8ff', pattern: 'heart', extra: 'wings', pants: '#9b7bff' } },
  curio: { name: 'Curio Collector', price: 0, look: { hat: 'fez', hatColor: '#b0405a', glasses: 'monocle', shirt: '#6a7a4a', pattern: 'plaid', extra: 'vest', extraColor: '#8a4a3a', pants: '#5a4a3a' } },
});
const SHOP_STOCK = ['skycaptain', 'gardener', 'chefout', 'scientist', 'wizard', 'rockstar', 'hero', 'wings', 'royal'];

// ---------- people ----------
const HUBLOOK = {
  wren: { skin: '#c98d62', hair: 'bun', hairColor: '#e8e8f0', hat: 'pirate', hatColor: '#2f5f9a', shirt: '#fff3d6', pattern: 'stripe', extra: 'vest', extraColor: '#2f5f9a', pants: '#3a3350', eyes: 'happy', body: 'tall' },
  gully: { skin: '#f2c9a0', hair: 'bald', hairColor: '#ccc', hat: 'cap', hatColor: '#4a7bd8', shirt: '#4a7bd8', extra: 'backpack', extraColor: '#c98a5a', pants: '#3a3350', mustache: '#e8e8f0', glasses: 'round', body: 'round' },
  mabel: { skin: '#8a5a3c', hair: 'curly', hairColor: '#2a1a14', hat: 'bow', hatColor: '#ff8fb8', shirt: '#ff8fb8', pattern: 'dots', extra: 'apron', extraColor: '#fff3d6', pants: '#7a5ac8', lips: true, glasses: 'round' },
  pim: { skin: '#e7b48e', hair: 'long', hairColor: '#cfd2dc', hat: 'beanie', hatColor: '#4fb06a', shirt: '#c98a5a', pattern: 'plaid', pants: '#5a4a3a', beard: '#cfd2dc', eyes: 'sleepy', body: 'small' },
  juno: { skin: '#f8dcc0', hair: 'ponytail', hairColor: '#e8524a', hat: 'none', shirt: '#ffd25a', pattern: 'stripe', pants: '#4a7bd8', freckles: true, eyes: 'wide', body: 'small' },
  dot: { skin: '#5a3a26', hair: 'mohawk', hairColor: '#62c6c9', shirt: '#7a5ac8', pattern: 'heart', pants: '#3a3350', extra: 'backpack', extraColor: '#62c6c9', body: 'small' },
};

// ============================================================
// ART — Driftwind Harbor, storybook pass.
// Key light: late-morning sun, upper left. Heavy static detail is
// drawn once into cachedArt chunks; anything that moves is drawn live.
// ============================================================
const HUB_HZ = 318;
const HUB_FONT = 'Sniglet, Nunito, sans-serif';
// parallax strip drawn once and slid (screen space)
function hubLayer(c, key, px, y0, w, h, fn) { c.save(); c.translate(-Math.round(cam.x * px), 0); cachedArt(c, key, 0, y0, w, h, fn); c.restore(); }
// a wide world-space drawing cut into cached chunks (only visible chunks are blitted)
function hubChunks(c, key, x0, x1, y0, h, fn, cw = 640) {
  for (let x = x0; x < x1; x += cw) {
    const w = Math.min(cw, x1 - x);
    if (x + w < cam.x - 60 || x > cam.x + W + 60) continue;
    cachedArt(c, key + '@' + x, x, y0, w, h, fn);
  }
}
function hubText(c, s, x, y, size, col = INK, weight = 800, outline = null, ow = 4) {
  c.font = `${weight} ${size}px ${HUB_FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
  if (outline) { c.lineWidth = ow; c.strokeStyle = outline; c.strokeText(s, x, y); }
  c.fillStyle = col; c.fillText(s, x, y);
}
function hubGlow(c, x, y, r, col, a) {
  const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, hexA(col, a)); g.addColorStop(1, hexA(col, 0));
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
}

// ---------- materials ----------
function hubPlanksV(c, x, y, w, h, col, pw = 16, seed = 0) { // vertical boards with grain + knots
  for (let i = 0, xx = x; xx < x + w; i++, xx += pw) {
    const k = hash(seed + i * 1.7);
    c.fillStyle = shade(col, (k - 0.5) * 0.16); c.fillRect(xx, y, Math.min(pw, x + w - xx), h);
    c.strokeStyle = 'rgba(40,22,30,.35)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(xx, y); c.lineTo(xx, y + h); c.stroke();
    c.strokeStyle = 'rgba(40,22,30,.12)'; c.lineWidth = 1;
    for (let g = 0; g < 2; g++) { const gx = xx + 4 + g * 6 + k * 3; c.beginPath(); c.moveTo(gx, y + 2); c.bezierCurveTo(gx + 2, y + h * 0.3, gx - 2, y + h * 0.6, gx + 1, y + h - 2); c.stroke(); }
    if (k > 0.7) { c.fillStyle = 'rgba(40,22,30,.25)'; ell(c, xx + pw / 2, y + h * hash(seed + i * 3.3), 2.2, 3.4); c.fill(); }
  }
}
function hubPlanksH(c, x, y, w, h, col, ph = 12, seed = 0) { // horizontal clapboard with drop shadows
  for (let i = 0, yy = y; yy < y + h; i++, yy += ph) {
    c.fillStyle = shade(col, (hash(seed + i * 2.1) - 0.5) * 0.08); c.fillRect(x, yy, w, Math.min(ph, y + h - yy));
    c.fillStyle = 'rgba(60,30,70,.13)'; c.fillRect(x, yy, w, 3);
    c.fillStyle = 'rgba(255,255,240,.18)'; c.fillRect(x, yy + ph - 2, w, 1.5);
  }
  c.fillStyle = 'rgba(60,30,70,.12)';
  for (let i = 0; i < w / 60; i++) { const sx = x + hash(seed + i * 5.1) * w, sy = y + hash(seed + i * 9.7) * h; c.fillRect(sx, sy, 1.5, ph * 0.7); }
}
function hubBricks(c, x, y, w, h, col, bw = 24, bh = 11, seed = 0) {
  c.fillStyle = shade(col, -0.22); c.fillRect(x, y, w, h);
  for (let r = 0, yy = y; yy < y + h; r++, yy += bh) {
    for (let xx = x - (r % 2) * bw / 2; xx < x + w; xx += bw) {
      const k = hash(seed + r * 31 + xx * 0.37);
      c.fillStyle = shade(col, (k - 0.5) * 0.2); rr(c, Math.max(x, xx + 1), yy + 1, Math.min(bw - 2, x + w - xx - 1), bh - 2, 1.5); c.fill();
      if (k > 0.85) { c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(xx + 3, yy + 2, bw * 0.4, 2); }
    }
  }
}
function hubStones(c, x, y, w, h, col, sz = 20, seed = 0) { // irregular rounded stone blocks
  c.fillStyle = shade(col, -0.3); c.fillRect(x, y, w, h);
  for (let r = 0, yy = y; yy < y + h - 2; r++) {
    const rh = sz * (0.6 + hash(seed + r) * 0.35);
    for (let xx = x - hash(seed + r * 7) * sz; xx < x + w;) {
      const bw = sz * (0.8 + hash(seed + r * 13 + xx) * 0.9), k = hash(seed + xx * 0.71 + r);
      const x0 = Math.max(x + 1, xx + 1.5), x1 = Math.min(x + w - 1, xx + bw - 1.5);
      if (x1 - x0 > 3) { c.fillStyle = shade(col, (k - 0.5) * 0.24); rr(c, x0, yy + 1.5, x1 - x0, Math.min(rh, y + h - yy) - 3, 4); c.fill(); c.fillStyle = 'rgba(255,255,245,.16)'; rr(c, x0 + 2, yy + 2.5, (x1 - x0) * 0.6, 3, 1.5); c.fill(); }
      if (k > 0.86) { c.fillStyle = 'rgba(90,150,80,.55)'; ell(c, xx + bw * 0.3, yy + rh - 3, bw * 0.3, 2.5); c.fill(); }
      xx += bw;
    }
    yy += rh;
  }
}
function hubShingles(c, x0, y0, x1, y1, col, type = 'scallop', sz = 14, seed = 0) {
  c.fillStyle = shade(col, -0.18); c.fillRect(x0, y0, x1 - x0, y1 - y0);
  for (let r = 0, yy = y0; yy < y1 + sz; r++, yy += sz * 0.72) {
    for (let xx = x0 - (r % 2) * sz / 2 - sz; xx < x1 + sz; xx += sz) {
      const k = hash(seed + r * 17 + xx * 0.13);
      c.fillStyle = shade(col, (k - 0.5) * 0.18 + 0.02);
      if (type === 'scallop') { c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx, yy + sz * 0.45); c.arc(xx + sz / 2, yy + sz * 0.45, sz / 2, Math.PI, 0, true); c.lineTo(xx + sz, yy); c.closePath(); c.fill(); }
      else { c.fillRect(xx + 1, yy, sz - 2, sz * 0.86); }
      c.strokeStyle = 'rgba(40,20,50,.28)'; c.lineWidth = 1.2; c.beginPath();
      if (type === 'scallop') c.arc(xx + sz / 2, yy + sz * 0.45, sz / 2, 0.15, Math.PI - 0.15); else { c.moveTo(xx, yy + sz * 0.86); c.lineTo(xx + sz, yy + sz * 0.86); c.moveTo(xx + 0.5, yy); c.lineTo(xx + 0.5, yy + sz * 0.86); }
      c.stroke();
    }
  }
}
function hubGable(c, xl, xr, yb, yp, col, type = 'tile', sz = 14, trim = '#fff3d6') {
  const xm = (xl + xr) / 2;
  c.beginPath(); c.moveTo(xl, yb); c.lineTo(xm, yp); c.lineTo(xr, yb); c.closePath(); fs(c, col);
  c.save(); c.beginPath(); c.moveTo(xl, yb); c.lineTo(xm, yp); c.lineTo(xr, yb); c.closePath(); c.clip();
  hubShingles(c, xl, yp, xr, yb, col, type, sz, xl);
  const g = c.createLinearGradient(xl, 0, xr, 0); g.addColorStop(0, 'rgba(255,250,230,.18)'); g.addColorStop(0.5, 'rgba(255,250,230,0)'); g.addColorStop(0.5, 'rgba(40,20,70,.08)'); g.addColorStop(1, 'rgba(40,20,70,.22)');
  c.fillStyle = g; c.fillRect(xl, yp, xr - xl, yb - yp);
  c.restore();
  // barge boards
  c.lineCap = 'round';
  c.beginPath(); c.moveTo(xl - 4, yb + 2); c.lineTo(xm, yp - 3); c.lineTo(xr + 4, yb + 2); c.lineWidth = 8; c.strokeStyle = shade(trim, -0.6); c.stroke(); c.lineWidth = 5; c.strokeStyle = trim; c.stroke();
}
function hubWin(c, x, y, w, h, o = {}) {
  const fr = o.frame || '#fbf4e4';
  if (o.shutter) for (const sx of [x - w * 0.42 - 4, x + w + 4]) { rr(c, sx, y - 2, w * 0.42, h + 4, 2); fs(c, o.shutter, 2); c.strokeStyle = 'rgba(30,20,50,.35)'; c.lineWidth = 1.2; for (let yy = y + 4; yy < y + h; yy += 5) { c.beginPath(); c.moveTo(sx + 3, yy); c.lineTo(sx + w * 0.42 - 3, yy); c.stroke(); } }
  if (o.arch) { c.beginPath(); c.moveTo(x - 5, y + h + 4); c.lineTo(x - 5, y + w / 2 - 2); c.arc(x + w / 2, y + w / 2 - 2, w / 2 + 5, Math.PI, 0); c.lineTo(x + w + 5, y + h + 4); c.closePath(); fs(c, fr, 2.5); }
  else { rr(c, x - 5, y - 5, w + 10, h + 10, 3); fs(c, fr, 2.5); }
  const glass = () => { if (o.arch) { c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + w / 2); c.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w, y + h); c.closePath(); } else { c.beginPath(); c.rect(x, y, w, h); } };
  glass(); c.fillStyle = o.lit ? vgrad(c, y, y + h, ['#fff1b8', '#ffc46a']) : vgrad(c, y, y + h, ['#e2f4fb', '#93cbe6', '#5d9fc6']); c.fill();
  c.save(); glass(); c.clip();
  if (o.curtain) { c.fillStyle = o.curtain; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w * 0.32, y + h * 0.4, x + w * 0.12, y + h); c.lineTo(x, y + h); c.fill(); c.beginPath(); c.moveTo(x + w, y); c.quadraticCurveTo(x + w * 0.68, y + h * 0.4, x + w * 0.88, y + h); c.lineTo(x + w, y + h); c.fill(); }
  if (o.inside) o.inside(c);
  c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.moveTo(x + w * 0.15, y + h); c.lineTo(x + w * 0.55, y); c.lineTo(x + w * 0.72, y); c.lineTo(x + w * 0.32, y + h); c.fill();
  c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.moveTo(x + w * 0.42, y + h); c.lineTo(x + w * 0.82, y); c.lineTo(x + w * 0.88, y); c.lineTo(x + w * 0.48, y + h); c.fill();
  c.fillStyle = 'rgba(30,40,90,.16)'; c.fillRect(x, y, w, 5);
  c.restore();
  c.strokeStyle = shade(fr, -0.55); c.lineWidth = 2.5; c.beginPath();
  c.moveTo(x + w / 2, y + (o.arch ? 0 : 0)); c.lineTo(x + w / 2, y + h); c.moveTo(x, y + h * (o.arch ? 0.6 : 0.5)); c.lineTo(x + w, y + h * (o.arch ? 0.6 : 0.5)); c.stroke();
  c.strokeStyle = fr; c.lineWidth = 1.2; c.stroke();
  glass(); c.lineWidth = 2; c.strokeStyle = shade(fr, -0.6); c.stroke();
  rr(c, x - 9, y + h + 3, w + 18, 7, 2); fs(c, fr, 2);
  if (o.box) hubFlowerBox(c, x - 6, y + h + 10, w + 12, o.box);
}
function hubFlowerBox(c, x, y, w, seed = 1) {
  const cols = ['#ff6f7d', '#ffd25a', '#ff9ad5', '#ffffff', '#ff8a4a', '#b98aff'];
  c.fillStyle = '#3f8a4f'; for (let i = 0; i < w / 6; i++) { ell(c, x + 4 + i * 6, y - 2 - hash(seed + i) * 4, 5, 4, hash(i + seed) - 0.5); c.fill(); }
  for (let i = 0; i < w / 9; i++) { const fx = x + 5 + i * 9 + hash(seed + i * 3) * 4, fy = y - 5 - hash(seed + i * 7) * 7; c.fillStyle = cols[Math.floor(hash(seed * 7 + i) * cols.length)]; circ(c, fx, fy, 3.2); c.fill(); c.fillStyle = '#ffe9a0'; circ(c, fx, fy, 1.1); c.fill(); }
  rr(c, x, y, w, 10, 2); fs(c, '#9a6a42', 2);
  c.fillStyle = 'rgba(255,240,210,.25)'; c.fillRect(x + 2, y + 2, w - 4, 2);
}
function hubPanelDoor(c, x, gy, w, h, col, o = {}) {
  // frame + door with raised panels; o.arch rounds the top
  const top = gy - h;
  if (o.arch) { c.beginPath(); c.moveTo(x - 7, gy); c.lineTo(x - 7, top + w / 2); c.arc(x + w / 2, top + w / 2, w / 2 + 7, Math.PI, 0); c.lineTo(x + w + 7, gy); c.closePath(); fs(c, o.frame || '#f3ead6', 2.5); }
  else { rr(c, x - 7, top - 7, w + 14, h + 7, 3); fs(c, o.frame || '#f3ead6', 2.5); }
  if (o.arch) { c.beginPath(); c.moveTo(x, gy); c.lineTo(x, top + w / 2); c.arc(x + w / 2, top + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w, gy); c.closePath(); }
  else { c.beginPath(); c.rect(x, top, w, h); }
  fs(c, col);
  const pad = 6, pw = (w - pad * 3) / 2;
  for (const px of [x + pad, x + pad * 2 + pw]) {
    rr(c, px, top + (o.arch ? w * 0.45 : 10), pw, h * 0.32, 3); fs(c, shade(col, 0.06), 1.5);
    rr(c, px, gy - h * 0.42, pw, h * 0.34, 3); fs(c, shade(col, 0.06), 1.5);
  }
  circ(c, x + w - 9, gy - h * 0.45, 3.6); fs(c, '#ffd25a', 1.5);
  rr(c, x - 10, gy - 5, w + 20, 7, 2); fs(c, '#cfc6b6', 2);
}
function hubBush(c, x, gy, w, h, col = '#4f9e52', seed = 1) {
  const n = Math.max(3, Math.round(w / 16));
  for (let i = 0; i < n; i++) { const u = i / (n - 1), bx = x + (u - 0.5) * w * 0.8, r = h * (0.4 + Math.sin(u * Math.PI) * 0.35) * (0.85 + hash(seed + i) * 0.3); circ(c, bx, gy - r * 0.9, r); fs(c, col, 2); }
  c.fillStyle = shade(col, 0.22); for (let i = 0; i < n; i++) { const u = i / (n - 1), bx = x + (u - 0.5) * w * 0.7, r = h * (0.18 + Math.sin(u * Math.PI) * 0.18); circ(c, bx - r * 0.3, gy - h * (0.5 + Math.sin(u * Math.PI) * 0.4), r); c.fill(); }
  c.fillStyle = shade(col, 0.42); for (let i = 0; i < n; i++) { const bx = x + (hash(seed + i * 3) - 0.5) * w * 0.6; circ(c, bx - 4, gy - h * (0.7 + hash(seed + i) * 0.4), 2.5 + hash(i) * 2); c.fill(); }
}
function hubFlowers(c, x, gy, w, seed = 1, cols = ['#ff6f7d', '#ffd25a', '#ffffff', '#b98aff', '#ff9ad5']) {
  for (let i = 0; i < w / 7; i++) {
    const fx = x + i * 7 + hash(seed + i) * 5, fh = 8 + hash(seed + i * 3) * 14;
    c.strokeStyle = '#3f8a4f'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(fx, gy); c.quadraticCurveTo(fx - 2, gy - fh / 2, fx + 1, gy - fh); c.stroke();
    c.fillStyle = '#4f9e52'; ell(c, fx - 3, gy - fh * 0.4, 3.5, 1.6, -0.5); c.fill();
    c.fillStyle = cols[Math.floor(hash(seed * 3 + i) * cols.length)]; circ(c, fx + 1, gy - fh, 3); c.fill(); c.fillStyle = 'rgba(255,240,180,.9)'; circ(c, fx + 1, gy - fh, 1); c.fill();
  }
}
function hubGrass(c, x, gy, w, seed = 1, col = '#5aa858') {
  c.fillStyle = col;
  for (let i = 0; i < w / 9; i++) { const gx = x + i * 9 + hash(seed + i) * 6, gh = 5 + hash(seed + i * 5) * 9; c.beginPath(); c.moveTo(gx - 4, gy); c.quadraticCurveTo(gx - 3, gy - gh * 0.6, gx - 5, gy - gh); c.quadraticCurveTo(gx, gy - gh * 0.5, gx + 1, gy - 2); c.quadraticCurveTo(gx + 2, gy - gh * 0.7, gx + 5, gy - gh * 0.85); c.quadraticCurveTo(gx + 3, gy - gh * 0.3, gx + 4, gy); c.closePath(); c.fill(); }
}
function hubBarrel(c, x, gy, col = '#a86b3c', w = 34, h = 44) {
  c.beginPath(); c.moveTo(x + 3, gy); c.quadraticCurveTo(x - 3, gy - h / 2, x + 3, gy - h); c.lineTo(x + w - 3, gy - h); c.quadraticCurveTo(x + w + 3, gy - h / 2, x + w - 3, gy); c.closePath(); fs(c, col);
  c.save(); c.clip(); c.strokeStyle = 'rgba(50,25,20,.35)'; c.lineWidth = 1.3; for (let i = 1; i < 5; i++) { const sx = x + i * w / 5; c.beginPath(); c.moveTo(sx, gy); c.quadraticCurveTo(sx + (sx - x - w / 2) * 0.15, gy - h / 2, sx, gy - h); c.stroke(); } c.restore();
  for (const hy of [gy - h * 0.2, gy - h * 0.8]) { rr(c, x - 1, hy - 3, w + 2, 6, 2); fs(c, '#5c5a6e', 1.5); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x + 2, hy - 2, w * 0.4, 1.5); }
  ell(c, x + w / 2, gy - h, w / 2 - 3, 4); fs(c, shade(col, -0.2), 1.5);
}
function hubCrateBox(c, x, gy, w, h, col = '#c68b52', label) {
  rr(c, x, gy - h, w, h, 2); fs(c, col);
  hubPlanksH(c, x + 4, gy - h + 4, w - 8, h - 8, col, 9, x);
  c.strokeStyle = shade(col, -0.45); c.lineWidth = 2; c.strokeRect(x + 4, gy - h + 4, w - 8, h - 8);
  c.lineWidth = 5; c.strokeStyle = shade(col, -0.1); c.beginPath(); c.moveTo(x + 6, gy - h + 6); c.lineTo(x + w - 6, gy - 6); c.stroke();
  c.lineWidth = 1.2; c.strokeStyle = shade(col, -0.5); c.stroke();
  c.fillStyle = '#3a3048'; for (const [nx, ny] of [[x + 4, gy - h + 4], [x + w - 4, gy - h + 4], [x + 4, gy - 4], [x + w - 4, gy - 4]]) { circ(c, nx, ny, 1.4); c.fill(); }
  if (label) { c.save(); c.translate(x + w / 2, gy - h / 2); c.rotate(-0.08); rr(c, -w * 0.42, -8, w * 0.84, 16, 3); c.fillStyle = 'rgba(255,248,230,.85)'; c.fill(); hubText(c, label, 0, 0.5, Math.min(11, w / 6), '#a8342c', 800); c.restore(); }
}
function hubRopeCoil(c, x, gy, r = 14) {
  for (let i = 0; i < 4; i++) { ell(c, x, gy - 3 - i * 3.2, r - i * 1.5, 4.5); fs(c, '#d8b980', 1.6); }
  c.strokeStyle = '#d8b980'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + r - 6, gy - 14); c.quadraticCurveTo(x + r + 10, gy - 6, x + r + 18, gy - 1); c.stroke();
}
function hubTrap(c, x, gy, w = 44, h = 26) { // lobster pot
  c.beginPath(); c.moveTo(x, gy); c.lineTo(x, gy - h * 0.6); c.quadraticCurveTo(x + w / 2, gy - h * 1.35, x + w, gy - h * 0.6); c.lineTo(x + w, gy); c.closePath(); fs(c, '#9a7a55', 2);
  c.save(); c.clip(); c.strokeStyle = 'rgba(40,30,30,.55)'; c.lineWidth = 1; for (let i = -h; i < w + h; i += 6) { c.beginPath(); c.moveTo(x + i, gy); c.lineTo(x + i + h, gy - h * 1.4); c.moveTo(x + i + h, gy); c.lineTo(x + i, gy - h * 1.4); c.stroke(); } c.restore();
  for (const bx of [x + 2, x + w / 2, x + w - 2]) { c.strokeStyle = '#6e4a30'; c.lineWidth = 3; c.beginPath(); c.moveTo(bx, gy); c.lineTo(bx, gy - h * (bx === x + w / 2 ? 0.98 : 0.6)); c.stroke(); }
  rr(c, x - 1, gy - 4, w + 2, 4, 1); fs(c, '#6e4a30', 1.5);
}
function hubFloat(c, x, y, col = '#e8524a') { ell(c, x, y, 7, 5); fs(c, col, 1.8); c.fillStyle = '#fff'; c.fillRect(x - 7, y - 1, 14, 2.5); }
function hubWoodPost(c, x, gy, h, w = 16, col = '#8a5a3a', cap = true) {
  rr(c, x - w / 2, gy - h, w, h + 2, 3); fs(c, col);
  c.strokeStyle = 'rgba(40,20,20,.3)'; c.lineWidth = 1; for (let i = 0; i < 3; i++) { const gx = x - w / 2 + 3 + i * (w - 6) / 2; c.beginPath(); c.moveTo(gx, gy - h + 4); c.quadraticCurveTo(gx + 1.5, gy - h / 2, gx, gy - 2); c.stroke(); }
  if (cap) { ell(c, x, gy - h, w / 2, 3.5); fs(c, shade(col, 0.12), 1.5); c.strokeStyle = 'rgba(40,20,20,.35)'; c.lineWidth = 1; ell(c, x, gy - h, w / 4, 1.6); c.stroke(); }
}
function hubBunting(c, x1, y1, x2, y2, sag, t, cols = ['#e8524a', '#ffd25a', '#62c6c9', '#ff8fb8', '#4fb06a', '#7a5ac8'], size = 12) {
  c.strokeStyle = '#5a4a3a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + sag * 2, x2, y2); c.stroke();
  const n = Math.floor(Math.hypot(x2 - x1, y2 - y1) / (size * 1.6));
  for (let i = 1; i < n; i++) {
    const u = i / n, ix = (1 - u) * (1 - u) * x1 + 2 * u * (1 - u) * (x1 + x2) / 2 + u * u * x2, iy = (1 - u) * (1 - u) * y1 + 2 * u * (1 - u) * ((y1 + y2) / 2 + sag * 2) + u * u * y2;
    const sw = Math.sin(t * 3 + i * 0.9 + x1) * 3;
    c.beginPath(); c.moveTo(ix - size / 2, iy); c.lineTo(ix + size / 2, iy); c.lineTo(ix + sw, iy + size * 1.15); c.closePath(); c.fillStyle = cols[(i + Math.round(x1)) % cols.length]; c.fill();
    c.strokeStyle = 'rgba(40,20,50,.35)'; c.lineWidth = 1; c.stroke();
  }
}
function hubSmoke(c, x, y, t, k = 0, s = 1) {
  for (let i = 0; i < 6; i++) {
    const p = ((t * 0.22 + i / 6 + k) % 1), r = (5 + p * 16) * s;
    c.fillStyle = `rgba(236,236,246,${0.5 * (1 - p)})`; circ(c, x + Math.sin(p * 5 + k * 9) * 6 * s + p * 26 * s, y - p * 90 * s, r); c.fill();
  }
}
// ---------- small critters ----------
function hubPerchGull(c, x, y, t, face = 1, k = 0) {
  c.save(); c.translate(x, y); c.scale(face, 1);
  const bob = Math.sin(t * 2 + k) > 0.92 ? -3 : 0, look = Math.sin(t * 0.7 + k * 3) > 0.6 ? -1 : 1;
  c.strokeStyle = '#f0a040'; c.lineWidth = 2; c.beginPath(); c.moveTo(-3, 0); c.lineTo(-3, -7); c.moveTo(3, 0); c.lineTo(3, -7); c.stroke();
  ell(c, 0, -14, 13, 9); fs(c, '#f8f8ff', 2);
  c.beginPath(); c.moveTo(-14, -16); c.quadraticCurveTo(-2, -22, 9, -14); c.quadraticCurveTo(-2, -8, -14, -12); c.closePath(); fs(c, '#9aa6c0', 1.6);
  c.fillStyle = '#2a2a3a'; c.beginPath(); c.moveTo(-14, -16); c.lineTo(-22, -12); c.lineTo(-14, -12); c.fill();
  c.save(); c.translate(8, -24 + bob); c.scale(look, 1);
  circ(c, 0, 0, 7); fs(c, '#ffffff', 2);
  c.beginPath(); c.moveTo(5, -1); c.lineTo(14, 1); c.lineTo(5, 3); c.closePath(); fs(c, '#ffb43a', 1.3);
  c.fillStyle = '#e8524a'; circ(c, 11, 2, 1); c.fill();
  c.fillStyle = INK; circ(c, 2.5, -1.5, 1.5); c.fill();
  c.restore(); c.restore();
}
function hubCat(c, x, gy, t, col = '#f0a050', face = 1, k = 0) {
  c.save(); c.translate(x, gy); c.scale(face, 1);
  const sw = Math.sin(t * 2.2 + k);
  c.strokeStyle = shade(col, -0.5); c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-10, -4); c.quadraticCurveTo(-24, -6 + sw * 4, -22 + sw * 6, -22); c.stroke(); c.strokeStyle = col; c.lineWidth = 3.5; c.stroke();
  ell(c, -2, -12, 13, 12); fs(c, col, 2);
  ell(c, 2, -6, 8, 6); fs(c, '#fff3e0', 1.5);
  c.save(); c.translate(6, -26);
  for (const ex of [-6, 6]) { c.beginPath(); c.moveTo(ex - 4, -4); c.lineTo(ex + (ex > 0 ? 2 : -2), -13); c.lineTo(ex + 4 * Math.sign(ex) * -0.2 + (ex > 0 ? 5 : -1), -3); c.closePath(); fs(c, col, 1.8); }
  circ(c, 0, 0, 10); fs(c, col, 2);
  c.fillStyle = shade(col, -0.25); c.fillRect(-2, -9, 1.6, 5); c.fillRect(2, -9, 1.6, 5);
  const bl = (t * 0.9 + k) % 4 < 0.12;
  c.fillStyle = INK; if (bl) { c.fillRect(-5, 0, 4, 1.4); c.fillRect(3, 0, 4, 1.4); } else { ell(c, -3, 0, 1.6, 2.4); c.fill(); ell(c, 5, 0, 1.6, 2.4); c.fill(); }
  c.fillStyle = '#ff8fb8'; circ(c, 1, 3.5, 1.4); c.fill();
  c.strokeStyle = 'rgba(40,30,40,.5)'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(6, 4); c.lineTo(14, 3); c.moveTo(6, 5); c.lineTo(14, 6); c.moveTo(-4, 4); c.lineTo(-11, 3); c.stroke();
  c.restore(); c.restore();
}
function hubPigeon(c, x, gy, t, k = 0, col = '#9aa0b8') {
  const peck = Math.max(0, Math.sin(t * 3 + k * 5)) ** 6, face = Math.sin(t * 0.4 + k) > 0 ? 1 : -1;
  c.save(); c.translate(x + Math.sin(t * 0.4 + k) * 10, gy); c.scale(face, 1);
  c.strokeStyle = '#e8705a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-2, 0); c.lineTo(-2, -4); c.moveTo(2, 0); c.lineTo(2, -4); c.stroke();
  ell(c, 0, -8, 9, 6); fs(c, col, 1.6);
  c.fillStyle = shade(col, -0.25); ell(c, -3, -9, 6, 3.5, -0.2); c.fill();
  c.save(); c.translate(6, -12 + peck * 8); c.rotate(peck * 0.8);
  circ(c, 0, 0, 4.2); fs(c, '#7a7f9a', 1.5); c.fillStyle = '#7fd0b0'; circ(c, -1, 3, 2.2); c.fill();
  c.fillStyle = '#e8a070'; c.beginPath(); c.moveTo(3, -1); c.lineTo(7, 0.5); c.lineTo(3, 1.5); c.fill(); c.fillStyle = INK; circ(c, 1.2, -1, 1); c.fill();
  c.restore(); c.restore();
}
function hubDog(c, x, gy, t, face, moving) {
  c.save(); c.translate(x, gy); c.scale(face, 1);
  const ph = t * 9, wag = Math.sin(t * 12) * 0.5;
  for (const [lx, o] of [[-12, 0], [-7, Math.PI], [8, Math.PI], [13, 0]]) { const a = moving ? Math.sin(ph + o) * 0.45 : 0; c.save(); c.translate(lx, -12); c.rotate(a); rr(c, -2.5, 0, 5, 12, 2); fs(c, '#c98a5a', 1.5); c.restore(); }
  c.save(); c.translate(-16, -20); c.rotate(-0.8 + wag); rr(c, -2, -12, 4, 13, 2); fs(c, '#c98a5a', 1.5); c.restore();
  ell(c, 0, -18, 18, 9); fs(c, '#d99a64', 2);
  c.fillStyle = '#fff3e0'; ell(c, 6, -14, 8, 4); c.fill();
  c.save(); c.translate(17, -27 + (moving ? Math.abs(Math.sin(ph)) * -1.5 : 0));
  ell(c, 0, 0, 9, 8); fs(c, '#d99a64', 2); ell(c, 8, 3, 6, 4); fs(c, '#f3d2a8', 1.5); circ(c, 13, 2, 2); c.fillStyle = INK; c.fill();
  ell(c, -4, 3, 4, 8, 0.3); fs(c, '#8a5a35', 1.5);
  c.fillStyle = INK; circ(c, 3, -2, 1.6); c.fill();
  if (!moving) { c.fillStyle = '#ff7a8a'; ell(c, 10, 8, 2.5, 3.5); c.fill(); }
  c.restore();
  rr(c, 9, -26, 4, 8, 2); fs(c, '#e8524a', 1.2);
  c.restore();
}
function hubButterfly(c, x, y, t, col = '#ffd25a', k = 0) {
  const f = Math.abs(Math.sin(t * 14 + k));
  c.save(); c.translate(x, y);
  c.fillStyle = col; ell(c, -4, -2, 5 * f + 1, 4, -0.4); c.fill(); ell(c, 4, -2, 5 * f + 1, 4, 0.4); c.fill();
  c.fillStyle = shade(col, -0.2); ell(c, -3, 3, 3 * f + 1, 2.5, 0.3); c.fill(); ell(c, 3, 3, 3 * f + 1, 2.5, -0.3); c.fill();
  c.fillStyle = INK; c.fillRect(-0.7, -4, 1.4, 8);
  c.restore();
}
function hubFlyGull(c, x, y, t, s = 0.6, k = 0) { c.save(); c.translate(x, y); c.scale(s, s); drawGull(c, t + k); c.restore(); }

// ---------- sky, sea and the far world (screen space) ----------
function hubCloudArt(c, seed, w) {
  const n = 5 + Math.floor(hash(seed) * 3), L = [];
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1), x = (u - 0.5) * w * 0.78;
    const r = w * (0.1 + 0.15 * Math.sin(0.25 + u * 2.65)) * (0.85 + hash(seed * 3 + i) * 0.35);
    L.push([x, -r * 0.45 - hash(seed + i * 7) * w * 0.04, r]);
  }
  const blob = (dx, dy, k) => { c.beginPath(); for (const [x, y, r] of L) { c.moveTo(x + dx + r * k, y + dy); c.arc(x + dx, y + dy, r * k, 0, TAU); } c.rect(-w * 0.44 + dx, -w * 0.06 + dy, w * 0.88, w * 0.1); };
  blob(0, 0, 1); c.fillStyle = vgrad(c, -w * 0.4, w * 0.06, ['#ffffff', '#f4f2fb', '#cfd0ee', '#b4b8e2']); c.fill();
  blob(-w * 0.02, -w * 0.035, 0.84); c.fillStyle = vgrad(c, -w * 0.45, w * 0.02, ['rgba(255,253,244,1)', 'rgba(255,252,240,.85)', 'rgba(255,252,240,0)']); c.fill();
  c.fillStyle = 'rgba(255,226,180,.22)'; for (const [x, y, r] of L) { circ(c, x - r * 0.3, y - r * 0.4, r * 0.45); c.fill(); }
}
const HUB_CLOUDS = [[80, 64, 190, 0.05, 5], [520, 40, 260, 0.07, 4], [900, 110, 150, 0.04, 6], [1250, 72, 230, 0.06, 4.5], [330, 150, 110, 0.03, 7], [1580, 132, 130, 0.035, 6.5]];
function hubClouds(c) {
  for (let i = 0; i < HUB_CLOUDS.length; i++) {
    const [bx, y, w, px, dr] = HUB_CLOUDS[i], span = 1900;
    const x = ((bx - cam.x * px + T * dr) % span + span) % span - 300;
    c.save(); c.translate(Math.round(x), y);
    cachedArt(c, 'cloud' + i, -w * 0.62, -w * 0.56, w * 1.24, w * 0.72, (cc) => hubCloudArt(cc, i + 2, w));
    c.restore();
  }
}
function hubFarIslands(c) {
  const hz = HUB_HZ;
  const hump = (x, w, h, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(x - w / 2, hz + 1); c.bezierCurveTo(x - w * 0.32, hz - h * 0.85, x - w * 0.12, hz - h, x + w * 0.04, hz - h * 0.96); c.bezierCurveTo(x + w * 0.22, hz - h * 0.9, x + w * 0.36, hz - h * 0.35, x + w / 2, hz + 1); c.closePath(); c.fill(); };
  hump(140, 260, 52, '#bcd6e8'); hump(560, 340, 70, '#b6d1e5'); hump(1010, 260, 44, '#bcd6e8'); hump(1260, 200, 34, '#c2dbeb');
  c.fillStyle = '#a9c6dd'; c.beginPath(); c.moveTo(596, hz - 62); c.lineTo(600, hz - 94); c.lineTo(608, hz - 94); c.lineTo(612, hz - 60); c.fill(); c.fillRect(597, hz - 100, 14, 7);
  hump(330, 170, 30, '#a8c8df'); hump(820, 220, 36, '#a8c8df');
  c.fillStyle = 'rgba(255,240,220,.35)'; c.fillRect(0, hz - 6, 1400, 6);
}
function hubHeadland(c) { // dock scene: green headland with a lighthouse, far right
  const hz = HUB_HZ, ol = 'rgba(50,80,110,.35)';
  c.fillStyle = '#8fb6c4'; c.beginPath(); c.moveTo(640, hz + 2); c.bezierCurveTo(700, hz - 40, 760, hz - 70, 860, hz - 76); c.bezierCurveTo(960, hz - 82, 1040, hz - 60, 1100, hz - 66); c.lineTo(1300, hz - 70); c.lineTo(1300, hz + 2); c.closePath(); c.fill(); c.strokeStyle = ol; c.lineWidth = 1.5; c.stroke();
  c.fillStyle = '#9ec8b4'; c.beginPath(); c.moveTo(690, hz - 30); c.bezierCurveTo(760, hz - 72, 820, hz - 80, 880, hz - 80); c.bezierCurveTo(960, hz - 86, 1040, hz - 66, 1100, hz - 70); c.lineTo(1300, hz - 74); c.lineTo(1300, hz - 56); c.lineTo(700, hz - 26); c.closePath(); c.fill();
  c.fillStyle = 'rgba(70,110,130,.25)'; for (let i = 0; i < 9; i++) { const x = 720 + i * 60; c.fillRect(x, hz - 50 + (i % 3) * 8, 3, 40); }
  // cottages
  for (const [x, col, rf, b] of [[900, '#f3efe6', '#d8907a', 74], [930, '#eadfcf', '#7f9fd0', 76], [1160, '#f3efe6', '#c98a9a', 64]]) { c.fillStyle = col; c.fillRect(x, hz - b - 16, 22, 18); c.fillStyle = rf; c.beginPath(); c.moveTo(x - 3, hz - b - 16); c.lineTo(x + 11, hz - b - 26); c.lineTo(x + 25, hz - b - 16); c.fill(); c.fillStyle = 'rgba(70,100,130,.5)'; c.fillRect(x + 5, hz - b - 11, 4, 4); }
  // trees
  c.fillStyle = '#7fae9c'; for (const x of [770, 790, 980, 1010, 1060, 1210, 1240]) { circ(c, x, hz - 84 - hash(x) * 6, 9 + hash(x + 1) * 5); c.fill(); }
  // lighthouse
  const lx = 1110, ly = hz - 70;
  c.fillStyle = '#f2ece4'; c.beginPath(); c.moveTo(lx - 12, ly); c.lineTo(lx - 8, ly - 70); c.lineTo(lx + 8, ly - 70); c.lineTo(lx + 12, ly); c.closePath(); c.fill(); c.strokeStyle = ol; c.stroke();
  c.save(); c.clip(); c.fillStyle = '#d98a86'; c.fillRect(lx - 14, ly - 22, 28, 12); c.fillRect(lx - 14, ly - 50, 28, 12); c.restore();
  c.fillStyle = '#6f7f9a'; c.fillRect(lx - 11, ly - 74, 22, 5); c.fillStyle = '#fff4c8'; c.fillRect(lx - 6, ly - 86, 12, 12); c.fillStyle = '#d98a86'; c.beginPath(); c.moveTo(lx - 9, ly - 86); c.lineTo(lx, ly - 96); c.lineTo(lx + 9, ly - 86); c.fill();
  c.fillStyle = 'rgba(200,225,240,.25)'; c.fillRect(600, hz - 140, 700, 142);
}
function hubSea(c, sx) {
  const hz = HUB_HZ;
  for (let j = 0; j < 10; j++) {
    const y = hz + 6 + j * 5 + j * j * 1.5, sp = 26 + j * 12, amp = 1 + j * 0.5, off = ((cam.x * (0.12 + j * 0.045) + T * (5 + j * 2) + j * 37) % sp + sp) % sp;
    c.beginPath();
    for (let x = -sp - off; x < W + sp; x += sp) { c.moveTo(x, y); c.quadraticCurveTo(x + sp * 0.25, y - amp * 2, x + sp * 0.5, y); }
    c.strokeStyle = j % 2 ? `rgba(20,70,120,${0.12 + j * 0.012})` : `rgba(255,255,255,${0.2 + j * 0.03})`; c.lineWidth = 1 + j * 0.16; c.stroke();
  }
  for (let i = 0; i < 46; i++) {
    const u = i / 46, y = hz + 2 + Math.pow(u, 1.5) * (H - hz), k = Math.sin(T * 3.2 + i * 12.7);
    if (k < 0.15) continue;
    const spread = 14 + (y - hz) * 0.5, x = sx + (hash(i * 3.1 + Math.floor(T * 1.5 + i * 0.37)) - 0.5) * spread * 2;
    c.fillStyle = `rgba(255,251,228,${k * 0.85})`; c.fillRect(x, y, 3 + (y - hz) * 0.06, 1.4 + (y - hz) * 0.012);
  }
}
function hubHills(c) { // main street: hills with a hillside village (parallax .15)
  const base = 470;
  c.fillStyle = '#a9cbc6'; c.beginPath(); c.moveTo(0, base); c.lineTo(0, 300);
  for (let x = 0; x <= 1400; x += 50) c.lineTo(x, 286 - Math.sin(x * 0.006) * 34 - Math.sin(x * 0.017 + 1) * 10);
  c.lineTo(1400, base); c.closePath(); c.fill();
  c.fillStyle = '#97c0b0'; c.beginPath(); c.moveTo(0, base); c.lineTo(0, 330);
  for (let x = 0; x <= 1400; x += 40) c.lineTo(x, 318 - Math.sin(x * 0.008 + 2) * 26 - Math.sin(x * 0.021) * 8);
  c.lineTo(1400, base); c.closePath(); c.fill();
  // fields & hedges
  c.strokeStyle = 'rgba(110,150,120,.45)'; c.lineWidth = 2; for (let i = 0; i < 18; i++) { const x = hash(i * 3) * 1400, y = 320 + hash(i * 5) * 40; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 40, y - 6, x + 90, y + 2); c.stroke(); }
  c.fillStyle = '#88b3a0'; for (let i = 0; i < 40; i++) { const x = hash(i * 7.7) * 1400, y = 300 + hash(i * 3.3) * 60; circ(c, x, y, 5 + hash(i) * 6); c.fill(); }
  // hillside houses
  const cols = ['#f4ece0', '#f6e2cc', '#e8eef4', '#f4dfe4', '#efe8d0'], roofs = ['#d99a8a', '#8eaad6', '#c7a0c8', '#e0b878', '#90c0a0'];
  for (let i = 0; i < 46; i++) {
    const x = 20 + i * 30 + hash(i) * 14; const gy = 318 - Math.sin(x * 0.008 + 2) * 26 - Math.sin(x * 0.021) * 8 + 8 + hash(i * 2) * 18;
    const w = 14 + hash(i * 3) * 10, h = 10 + hash(i * 4) * 8;
    c.fillStyle = cols[i % 5]; c.fillRect(x, gy - h, w, h);
    c.fillStyle = roofs[(i * 3) % 5]; c.beginPath(); c.moveTo(x - 2, gy - h); c.lineTo(x + w / 2, gy - h - 7); c.lineTo(x + w + 2, gy - h); c.fill();
    c.fillStyle = 'rgba(80,100,130,.45)'; c.fillRect(x + 3, gy - h + 3, 3, 3); if (w > 18) c.fillRect(x + w - 6, gy - h + 3, 3, 3);
  }
  // windmill tower (sails are drawn live)
  c.fillStyle = '#efe6d6'; c.beginPath(); c.moveTo(904, 282); c.lineTo(910, 240); c.lineTo(926, 240); c.lineTo(932, 282); c.fill();
  c.fillStyle = '#c99a8a'; c.beginPath(); c.moveTo(906, 242); c.lineTo(918, 228); c.lineTo(930, 242); c.fill();
  c.fillStyle = 'rgba(205,228,238,.32)'; c.fillRect(0, 240, 1400, 240);
}
const HUB_ROW_COLS = ['#f2d7c4', '#d6e4ee', '#f1e3b8', '#e7d2e6', '#cfe5d4', '#f4c9b8', '#dcd6f0'];
const HUB_ROW_ROOFS = ['#b86a5e', '#5f7fb8', '#7f6aa8', '#c08a4a', '#4f8a72'];
function hubBackRow(c) { // main street: back row of tall harbor houses (parallax .45)
  const base = 470;
  for (let i = 0, x = -10; x < 1900; i++) {
    const w = 70 + hash(i * 1.3) * 60, h = 150 + hash(i * 2.7) * 120, col = HUB_ROW_COLS[i % HUB_ROW_COLS.length], rf = HUB_ROW_ROOFS[(i * 2) % HUB_ROW_ROOFS.length];
    const top = base - h, kind = Math.floor(hash(i * 5.1) * 3);
    c.fillStyle = col; c.fillRect(x, top, w, h);
    c.fillStyle = 'rgba(60,70,110,.12)'; c.fillRect(x + w - 10, top, 10, h);
    c.fillStyle = rf;
    if (kind === 0) { c.beginPath(); c.moveTo(x - 5, top + 2); c.lineTo(x + w / 2, top - w * 0.38); c.lineTo(x + w + 5, top + 2); c.fill(); }
    else if (kind === 1) { c.beginPath(); c.moveTo(x - 3, top + 2); c.lineTo(x + 8, top - 22); c.lineTo(x + w - 8, top - 22); c.lineTo(x + w + 3, top + 2); c.fill(); }
    else { c.fillRect(x - 3, top - 8, w + 6, 10); for (let s = x; s < x + w - 6; s += 12) c.fillRect(s, top - 14, 7, 7); }
    if (hash(i * 9.1) > 0.4) { c.fillStyle = '#b07a6a'; c.fillRect(x + w * 0.7, top - (kind === 0 ? w * 0.3 : 30), 10, 26); }
    c.strokeStyle = 'rgba(60,70,110,.3)'; c.lineWidth = 1.5; c.strokeRect(x, top, w, h);
    // windows grid
    const cols = Math.max(2, Math.floor(w / 28)), rows = Math.floor((h - 30) / 38);
    for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
      const wx = x + (w / cols) * (q + 0.5) - 6, wy = top + 16 + r * 38;
      c.fillStyle = hash(i * 13 + r * 3 + q) > 0.85 ? 'rgba(255,226,150,.9)' : 'rgba(90,120,160,.55)'; c.fillRect(wx, wy, 12, 18);
      c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(wx - 2, wy + 18, 16, 2);
    }
    x += w;
  }
  // atmospheric haze
  c.fillStyle = vgrad(c, 170, base, ['rgba(200,226,242,.5)', 'rgba(200,226,242,.28)']); c.fillRect(-10, 160, 1920, base - 160);
}
function hubSky(c, sc) {
  const main = sc.id === 'hub_main', hz = HUB_HZ;
  const sx = 176 - Math.round(cam.x * 0.02), sy = 92;
  c.fillStyle = vgrad(c, 0, hz, ['#3b97dc', '#6cbaea', '#a8daf2', '#e4f1ec', '#ffe0b4']); c.fillRect(0, 0, W, main ? 340 : hz + 4);
  hubGlow(c, sx, sy, 260, '#fff2cc', 0.75);
  for (let i = 0; i < 10; i++) { const a = i * TAU / 10 + 0.25, wv = 0.04 + hash(i) * 0.05; c.fillStyle = `rgba(255,248,222,${0.04 + hash(i * 3) * 0.05})`; c.beginPath(); c.moveTo(sx, sy); c.arc(sx, sy, 420, a - wv, a + wv); c.closePath(); c.fill(); }
  { const g = c.createRadialGradient(sx, sy, 0, sx, sy, 48); g.addColorStop(0, '#fffef6'); g.addColorStop(0.6, '#fff6d8'); g.addColorStop(0.85, 'rgba(255,236,180,.9)'); g.addColorStop(1, 'rgba(255,236,180,0)'); c.fillStyle = g; circ(c, sx, sy, 48); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,.3)';
  for (let i = 0; i < 4; i++) { const x = ((i * 400 - cam.x * 0.02 + T * 2) % 1600 + 1600) % 1600 - 300; ell(c, x, 30 + (i * 23) % 60, 130 + i * 18, 3 + (i % 2) * 2, -0.04); c.fill(); }
  hubClouds(c);
  if (main) {
    hubLayer(c, 'hills', 0.15, 220, 1400, 118, hubHills);
    // windmill sails
    const wx = 918 - Math.round(cam.x * 0.15), wy = 248;
    c.save(); c.translate(wx, wy); c.rotate(T * 0.6); c.fillStyle = '#e9e0cf'; c.strokeStyle = 'rgba(80,90,120,.5)'; c.lineWidth = 1;
    for (let i = 0; i < 4; i++) { c.rotate(TAU / 4); c.fillRect(-1, -30, 2, 30); c.fillRect(1, -30, 7, 22); c.strokeRect(1, -30, 7, 22); }
    c.restore(); c.fillStyle = '#8a6a5a'; circ(c, wx, wy, 2.5); c.fill();
    hubLayer(c, 'backrow', 0.45, 140, 1920, 332, hubBackRow);
    // chimney smoke on the back row
    for (const [x, y, k] of [[150, 250, 0.1], [560, 230, 0.5], [1040, 260, 0.8], [1460, 240, 0.3]]) hubSmoke(c, x - Math.round(cam.x * 0.45), y, T, k, 0.6);
  } else {
    hubLayer(c, 'farisl', 0.05, 200, 1400, 122, hubFarIslands);
    c.fillStyle = vgrad(c, hz, H, ['#a6dbec', '#62bade', '#3496c8', '#22729f']); c.fillRect(0, hz, W, H - hz);
    c.fillStyle = 'rgba(255,240,215,.5)'; c.fillRect(0, hz - 1, W, 3);
    hubLayer(c, 'headland', 0.14, 160, 1300, 162, hubHeadland);
    hubSea(c, sx);
    const lx = 1110 - Math.round(cam.x * 0.14), ly = HUB_HZ - 150;
    const blink = 0.5 + 0.5 * Math.sin(T * 2.4);
    hubGlow(c, lx, ly, 26, '#fff0b0', 0.55 * blink);
  }
  // gulls wheeling
  for (let i = 0; i < 3; i++) { const gx = ((T * (34 + i * 8) + i * 520) % 1400) - 200, gy = 110 + i * 46 + Math.sin(T * 0.9 + i) * 14; hubFlyGull(c, gx, gy, T, 0.42 + i * 0.1, i); }
}
// sunbeams + drifting motes (screen space)
function hubLightFx(c, n = 18, col = '255,246,214') {
  for (let i = 0; i < 2; i++) {
    const x = 70 + i * 250 - cam.x * 0.05, a = 0.07 + 0.025 * Math.sin(T * 0.5 + i * 2);
    const g = c.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`);
    c.fillStyle = g; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 60 + i * 30, 0); c.lineTo(x + 300 + i * 40, 420); c.lineTo(x + 170 + i * 20, 420); c.closePath(); c.fill();
  }
  for (let i = 0; i < n; i++) {
    const x = ((hash(i) * 1400 + T * (8 + hash(i + 3) * 10) - cam.x * 0.3) % 1100 + 1100) % 1100 - 70, y = (hash(i * 7) * 480 + Math.sin(T * 0.6 + i) * 20 + 540 - (T * 4 + i * 40) % 540) % 540;
    c.fillStyle = `rgba(255,250,220,${0.35 + 0.3 * Math.sin(T * 2 + i)})`; circ(c, x, y, 1.2 + hash(i * 5) * 1.6); c.fill();
  }
}

// ---------- Kitefish Dock ----------
// Exactly five boats moored in the harbor: the lockbox clue (3-2-5). Do not add boats here.
const HUB_BOATS = [[660, 430, '#e8524a', 0.7, 0], [760, 436, '#4fb06a', 0.55, 2], [1330, 432, '#62c6c9', 0.75, 1], [1480, 428, '#ffd25a', 0.6, 3], [1600, 434, '#7a5ac8', 0.7, 0]];
const HUB_BOAT_TIES = [720, 830, 1392, 1512, 1672];
const HUB_PILINGS = Array.from({ length: 15 }, (_, i) => 30 + i * 120);
const HUB_FISHER = { skin: '#d9a066', hair: 'tuft', hairColor: '#5a3a22', hat: 'sunhat', hatColor: '#e3c477', shirt: '#e8a04a', pattern: 'plaid', pants: '#4a6a8a', extra: 'overalls', extraColor: '#4a7a6a', beard: '#9a7a5a', eyes: 'sleepy', body: 'round' };
const HUB_SAILOR = { skin: '#f2c9a0', hair: 'ponytail', hairColor: '#3a2a22', hat: 'cap', hatColor: '#fff3d6', shirt: '#fff3d6', pattern: 'stripe', pants: '#2f5f9a', eyes: 'happy', body: 'small' };
// Raised distress balloons are visible from the starting dock. A pilot's
// balloon comes down only after the player actually reaches the ferry.
const HUB_RED_LIGHTS = [[247, 171], [334, 132], [412, 194]];
const HUB_PILOTS = [
  { ...HUB_SAILOR, skin: '#94593c', hat: 'goggles', hatColor: '#ffba34', scarf: '#f34132' },
  { ...HUB_SAILOR, hair: 'curly', hairColor: '#882c15', shirt: '#178484', freckles: true },
  { ...HUB_SAILOR, skin: '#cd8857', hair: 'bun', glasses: 'round', hat: 'none', shirt: '#ffb433' },
];
function hubSignalBalloon2d(c, i, t) {
  for (const side of [-1, 1]) {
    c.beginPath(); c.moveTo(side*20, 10); c.lineTo(side*27, -55); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  }
  ell(c, 0, -85, 42, 48); fs(c, '#ed3e37', 3);
  ell(c, 0, -85, 25, 48); fs(c, '#ff5b42', 1.5);
  ell(c, -20, -110, 7, 12); fs(c, '#ffffffb0', 0);
  c.save(); c.translate(0, 21); c.scale(.58,.58);
  drawAvatar(c, fullLook(HUB_PILOTS[i]), {t, facing:-1, noShadow:true, mood:'wow'}); c.restore();
  c.save(); c.translate(0, 7); c.scale(1, .51); drawLifeRing(c, 0, 0, 32); c.restore();
}

function hubSignalBalloon3(K, distant) {
  const balloon = K.group({ dynamic:true });
  K.into(balloon, () => {
    const seg = distant ? 10 : 24;
    K.sphere({ y:-85, r:41, sy:1.17, seg, col:'#fa3035', tex:distant ? null : 'fabric', glow:distant ? 0 : .17, cast:false });
    K.cyl({ y:-35, rt:14, rb:9, h:9, col:'#983333', seg:10, cast:false });
    for (const side of [-1, 1]) {
      K.rope({ pts:[[side*21,6,0], [side*28,-53,0]], r:1.3, col:'#643333', cast:false });
      if (!distant) {
        const cord = [];
        for (let j=0; j<=12; j++) {
          const a = Math.PI*j/12;
          cord.push([side*24*Math.sin(a), -85+48*Math.cos(a), 34*Math.sin(a)]);
        }
        K.rope({ pts:cord, r:.95, col:'#ffbe6d', cast:false });
      }
    }
    K.cyl({ y:23, h:21, rt:24, rb:18, seg:12, tex:distant ? null : 'planks', tile:48, col:'#cb7b39', cast:false });
    K.torus({ y:4, r:25, t:6, rx:Math.PI/2, seg, col:'#fff6cf', cast:false });
    if (!distant) for (let i=0; i<4; i++) {
      K.torus({ y:4, r:25, t:6.25, rx:Math.PI/2, ry:i*Math.PI/2, arc:.62, seg:7, col:'#fb332b', cast:false });
    }
  });
  M3.bake(balloon);
  return balloon;
}

function hubBoatArt(c, col, kind) {
  const sailC = '#fff6e6';
  if (kind === 0) {
    rr(c, -4, -122, 7, 104, 2); fs(c, '#8a6040', 2);
    c.beginPath(); c.moveTo(6, -114); c.quadraticCurveTo(58, -72, 56, -34); c.lineTo(6, -34); c.closePath(); fs(c, sailC, 2.5);
    c.save(); c.beginPath(); c.moveTo(6, -114); c.quadraticCurveTo(58, -72, 56, -34); c.lineTo(6, -34); c.closePath(); c.clip();
    c.fillStyle = col; c.fillRect(0, -70, 70, 9); c.fillStyle = 'rgba(80,60,90,.18)'; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(6, -100 + i * 18); c.quadraticCurveTo(30, -90 + i * 18, 60, -86 + i * 16); c.lineTo(60, -84 + i * 16); c.quadraticCurveTo(30, -88 + i * 18, 6, -98 + i * 18); c.fill(); }
    c.restore();
    c.beginPath(); c.moveTo(-6, -110); c.lineTo(-54, -32); c.lineTo(-8, -32); c.closePath(); fs(c, '#f3ead8', 2.5);
    rr(c, -2, -36, 62, 5, 2); fs(c, '#8a6040', 1.5);
    c.strokeStyle = 'rgba(40,30,50,.55)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-1, -122); c.lineTo(-66, -26); c.moveTo(1, -122); c.lineTo(60, -27); c.stroke();
  } else if (kind === 1) {
    rr(c, -2, -86, 5, 40, 2); fs(c, '#d8dde8', 1.5);
    rr(c, -10, -78, 20, 4, 2); fs(c, '#d8dde8', 1.5);
    rr(c, -40, -54, 58, 32, 6); fs(c, '#fbf7ef');
    rr(c, -36, -62, 50, 10, 4); fs(c, col, 2);
    for (let i = 0; i < 3; i++) { rr(c, -34 + i * 17, -46, 12, 10, 2); fs(c, '#8cc4e0', 1.5); c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(-32 + i * 17, -45, 3, 8); }
    rr(c, 18, -40, 30, 4, 2); fs(c, '#d8dde8', 1.5);
  } else if (kind === 2) {
    rr(c, -46, -66, 34, 44, 4); fs(c, '#f3ead8');
    c.beginPath(); c.moveTo(-50, -64); c.lineTo(-29, -76); c.lineTo(-8, -64); c.closePath(); fs(c, col, 2);
    rr(c, -40, -58, 22, 14, 2); fs(c, '#8cc4e0', 1.5);
    rr(c, 4, -96, 5, 74, 2); fs(c, '#8a6040', 2);
    c.strokeStyle = '#5a4a3a'; c.lineWidth = 2; c.beginPath(); c.moveTo(6, -92); c.lineTo(52, -52); c.stroke();
    c.beginPath(); c.moveTo(48, -52); c.quadraticCurveTo(62, -36, 46, -24); c.quadraticCurveTo(34, -36, 48, -52); c.fillStyle = 'rgba(70,60,60,.35)'; c.fill(); c.strokeStyle = 'rgba(50,40,40,.6)'; c.lineWidth = 1; c.stroke();
    hubFloat(c, 44, -30, '#ffd25a'); hubFloat(c, 54, -40, '#e8524a');
  } else {
    rr(c, -24, -118, 7, 100, 2); fs(c, '#8a6040', 2);
    c.beginPath(); c.moveTo(-16, -112); c.lineTo(30, -124); c.quadraticCurveTo(46, -80, 50, -38); c.lineTo(-16, -38); c.closePath(); fs(c, '#f6e2b8', 2.5);
    c.save(); c.beginPath(); c.moveTo(-16, -112); c.lineTo(30, -124); c.quadraticCurveTo(46, -80, 50, -38); c.lineTo(-16, -38); c.closePath(); c.clip(); c.strokeStyle = 'rgba(120,80,40,.3)'; c.lineWidth = 1.2; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-16, -100 + i * 14); c.lineTo(56, -108 + i * 16); c.stroke(); } c.fillStyle = col; circ(c, 14, -78, 10); c.fill(); c.restore();
    c.strokeStyle = '#8a6040'; c.lineWidth = 3.5; c.beginPath(); c.moveTo(-18, -112); c.lineTo(32, -125); c.stroke();
    rr(c, -18, -40, 72, 5, 2); fs(c, '#8a6040', 1.5);
    c.strokeStyle = 'rgba(40,30,50,.55)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-21, -118); c.lineTo(-62, -26); c.stroke();
  }
  const hull = () => { c.beginPath(); c.moveTo(-64, -24); c.lineTo(56, -24); c.quadraticCurveTo(68, -26, 74, -32); c.quadraticCurveTo(64, -6, 44, 8); c.quadraticCurveTo(0, 14, -46, 8); c.quadraticCurveTo(-60, -2, -64, -24); c.closePath(); };
  hull(); fs(c, col, 2.5);
  c.save(); hull(); c.clip();
  c.strokeStyle = 'rgba(40,20,60,.22)'; c.lineWidth = 1.5;
  for (const y of [-14, -5]) { c.beginPath(); c.moveTo(-70, y); c.quadraticCurveTo(0, y + 5, 80, y - 8); c.stroke(); }
  c.fillStyle = '#fff4e2'; c.beginPath(); c.moveTo(-70, 1); c.quadraticCurveTo(0, 7, 80, -4); c.lineTo(80, 0); c.quadraticCurveTo(0, 11, -70, 5); c.fill();
  c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(-70, -22, 160, 3);
  c.restore();
  c.lineCap = 'round'; c.beginPath(); c.moveTo(-64, -24); c.lineTo(56, -24); c.quadraticCurveTo(68, -26, 75, -33); c.lineWidth = 6; c.strokeStyle = '#4a3040'; c.stroke(); c.lineWidth = 3.5; c.strokeStyle = '#e9d6b0'; c.stroke();
  for (const fx of [-34, 8]) { rr(c, fx, -21, 7, 14, 3.5); fs(c, '#f4f6fb', 1.5); c.fillStyle = '#4a7bd8'; c.fillRect(fx + 1, -16, 5, 2.5); }
}
function hubBoat(c, i) {
  const [x, y, col, s, kind] = HUB_BOATS[i];
  const bob = Math.sin(T * 1.5 + x) * 2, rot = Math.sin(T + x) * 0.03;
  for (let k = 0; k < 4; k++) { const w = 104 * s * (1 - k * 0.2); c.fillStyle = hexA(col, 0.3 - k * 0.06); c.fillRect(x - w / 2 + Math.sin(T * 2 + k + x) * 3, y + 7 * s + bob + k * 4, w, 2.5); }
  c.save(); c.translate(x, y + bob); c.rotate(rot); c.scale(s, s);
  cachedArt(c, 'boat' + i, -82, -140, 166, 160, (cc) => hubBoatArt(cc, col, kind));
  const top = [-122, -86, -96, -118][kind], fx = kind === 2 ? 6 : kind === 3 ? -20 : 0;
  c.beginPath(); c.moveTo(fx, top); for (let j = 1; j <= 4; j++) c.lineTo(fx - j * 6, top + 3 + Math.sin(T * 7 + j + x) * 2 * j / 4); c.lineTo(fx, top + 9); c.closePath(); c.fillStyle = ['#ffd25a', '#e8524a', '#fff3d6', '#62c6c9'][kind]; c.fill();
  if (i === 2) { c.save(); c.translate(-30, -24); c.scale(AV * 0.85, AV * 0.85); drawAvatar(c, HUB_SAILOR, { facing: 1, t: T, seed: 3, mood: 'happy' }); c.restore(); }
  c.restore();
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.5; ell(c, x, y + 6 * s + bob, 66 * s + Math.sin(T * 2 + x) * 3, 3); c.stroke();
  // mooring line to the dock
  const bx = x + 70 * s, by = y - 24 * s + bob, tx = HUB_BOAT_TIES[i];
  c.strokeStyle = '#4a3a30'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(bx, by); c.quadraticCurveTo((bx + tx) / 2, Math.max(by, 438) + 8, tx, 430); c.stroke();
  c.strokeStyle = '#d8b980'; c.lineWidth = 1.2; c.stroke();
}
function hubNetShed(c) {
  // stilts, braces
  for (const x of [1081, 1279]) hubWoodPost(c, x, 462, 214, 14, '#7a5034', false);
  c.lineCap = 'round';
  for (const [a, b, d, e] of [[1086, 262, 1274, 330], [1274, 262, 1086, 330], [1086, 262, 1180, 248]]) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.lineWidth = 8; c.strokeStyle = '#4a3040'; c.stroke(); c.lineWidth = 5; c.strokeStyle = '#8a6040'; c.stroke(); }
  // drying net on a line under the shed, with floats
  c.strokeStyle = '#5a4a3a'; c.lineWidth = 2; c.beginPath(); c.moveTo(1088, 346); c.quadraticCurveTo(1180, 366, 1272, 346); c.stroke();
  c.save(); c.beginPath(); c.moveTo(1092, 348); c.quadraticCurveTo(1180, 368, 1268, 348); c.lineTo(1250, 420); c.quadraticCurveTo(1180, 440, 1110, 418); c.closePath(); c.fillStyle = 'rgba(110,130,110,.28)'; c.fill(); c.clip();
  c.strokeStyle = 'rgba(70,80,70,.6)'; c.lineWidth = 1; for (let i = -100; i < 300; i += 9) { c.beginPath(); c.moveTo(1092 + i, 340); c.lineTo(1092 + i + 80, 440); c.moveTo(1092 + i + 80, 340); c.lineTo(1092 + i, 440); c.stroke(); }
  c.restore();
  for (let i = 0; i < 7; i++) hubFloat(c, 1104 + i * 26, 352 + Math.sin(i / 6 * Math.PI) * 9, i % 2 ? '#ffd25a' : '#e8524a');
  hubTrap(c, 1102, 460, 50, 28); hubTrap(c, 1150, 460, 46, 26); hubTrap(c, 1124, 434, 46, 24);
  // oars leaning
  for (const [x, a] of [[1236, 0.18], [1252, 0.1]]) { c.save(); c.translate(x, 460); c.rotate(a); rr(c, -2.5, -112, 5, 112, 2); fs(c, '#c99a66', 1.8); rr(c, -7, -26, 14, 28, 6); fs(c, '#e8524a', 1.8); c.restore(); }
  hubRopeCoil(c, 1206, 460, 13);
  // body: board-and-batten walls
  rr(c, 1060, 140, 240, 112, 4); fs(c, '#8fb0c2');
  c.save(); rr(c, 1060, 140, 240, 112, 4); c.clip(); hubPlanksV(c, 1060, 140, 240, 112, '#8fb0c2', 14, 4); c.restore();
  // open front with a dim, warm interior
  rr(c, 1086, 166, 188, 84, 3); c.fillStyle = vgrad(c, 166, 250, ['#3a2830', '#5a4038']); c.fill();
  c.save(); rr(c, 1086, 166, 188, 84, 3); c.clip();
  hubPlanksV(c, 1086, 166, 188, 84, '#4e3a36', 18, 8);
  c.fillStyle = 'rgba(20,10,20,.35)'; c.fillRect(1086, 166, 188, 14);
  // net drape + oars + life ring inside
  c.beginPath(); c.moveTo(1090, 170); c.quadraticCurveTo(1130, 205, 1170, 172); c.quadraticCurveTo(1210, 205, 1270, 170); c.lineTo(1270, 168); c.lineTo(1090, 168); c.closePath(); c.fillStyle = 'rgba(150,170,140,.35)'; c.fill();
  c.strokeStyle = 'rgba(190,200,170,.45)'; c.lineWidth = 1; for (let i = 0; i < 22; i++) { c.beginPath(); c.moveTo(1090 + i * 8.5, 168); c.lineTo(1094 + i * 8.5, 196 - Math.abs(Math.sin(i * 0.36)) * 18); c.stroke(); }
  c.strokeStyle = '#3a3350'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(1180, 168); c.lineTo(1180, 180); c.stroke(); rr(c, 1173, 180, 14, 16, 3); fs(c, '#ffe7a0', 2); c.beginPath(); c.moveTo(1171, 181); c.lineTo(1180, 174); c.lineTo(1189, 181); c.closePath(); fs(c, '#3a3350', 1.5);
  for (const [x, a] of [[1244, -0.3], [1252, 0.3]]) { c.save(); c.translate(x, 214); c.rotate(a); c.fillStyle = '#b88a5a'; c.fillRect(-2, -38, 4, 70); c.fillStyle = '#c96a4a'; rr(c, -6, 18, 12, 20, 5); c.fill(); c.restore(); }
  c.restore();
  c.strokeStyle = '#e8dcc0'; c.lineWidth = 4; rr(c, 1086, 166, 188, 84, 3); c.stroke(); c.strokeStyle = '#4a3040'; c.lineWidth = 1.5; c.stroke();
  // header board
  rr(c, 1124, 146, 112, 17, 4); fs(c, '#fff3d6', 2);
  hubText(c, 'NETS & TACKLE', 1180, 155, 10.5, '#2f5f9a');
  // little side window + life ring on the right pillar
  c.lineWidth = 6; c.strokeStyle = '#e8524a'; circ(c, 1288, 206, 9); c.stroke(); c.strokeStyle = '#fff3e0'; c.setLineDash([6, 8]); c.stroke(); c.setLineDash([]); c.lineWidth = 1; c.strokeStyle = '#4a3040'; circ(c, 1288, 206, 12); c.stroke(); circ(c, 1288, 206, 6); c.stroke();
  // roof
  hubGable(c, 1040, 1320, 150, 90, '#c0504a', 'tile', 13, '#f3ead6');
  // weathervane fish
  c.strokeStyle = '#3a3350'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(1180, 92); c.lineTo(1180, 62); c.stroke();
  c.beginPath(); c.moveTo(1162, 62); c.quadraticCurveTo(1180, 52, 1196, 62); c.lineTo(1204, 56); c.lineTo(1204, 68); c.lineTo(1196, 62); c.quadraticCurveTo(1180, 72, 1162, 62); fs(c, '#e0b04e', 1.8);
  // shadow cast by the shed onto the stilts area
  c.fillStyle = 'rgba(30,20,60,.16)'; c.fillRect(1086, 252, 188, 30);
}
function hubKiteStage(c) {
  // landing stage under the Kitefish gondola
  for (const x of [118, 200, 282]) hubWoodPost(c, x, 462, 22, 10, '#6e4a30', false);
  rr(c, 104, 438, 192, 10, 3); fs(c, '#b98a5c');
  c.strokeStyle = 'rgba(60,30,20,.4)'; c.lineWidth = 1.2; for (let x = 124; x < 296; x += 20) { c.beginPath(); c.moveTo(x, 438); c.lineTo(x, 448); c.stroke(); }
  for (let i = 0; i < 3; i++) { rr(c, 296 + i * 9, 444 + i * 6, 22 - i * 4, 6, 2); fs(c, '#a77a4e', 1.5); }
  for (const x of [108, 292]) { rr(c, x - 2.5, 368, 5, 72, 2); fs(c, '#d8c8a8', 1.5); circ(c, x, 366, 4); fs(c, '#ffd25a', 1.5); }
  // mooring mast (lattice tower)
  const mx = 346;
  for (const k of [-1, 1]) { c.beginPath(); c.moveTo(mx + k * 15, 462); c.lineTo(mx + k * 7, 214); c.lineWidth = 7; c.strokeStyle = '#3a3350'; c.stroke(); c.lineWidth = 4; c.strokeStyle = '#c9d2de'; c.stroke(); }
  c.lineWidth = 2.5; c.strokeStyle = '#8a96aa';
  for (let y = 450, k = 1; y > 226; y -= 28, k = -k) { const w0 = 7 + (y - 214) / 248 * 8, w1 = 7 + (y - 28 - 214) / 248 * 8; c.beginPath(); c.moveTo(mx - k * w0, y); c.lineTo(mx + k * w1, y - 28); c.stroke(); c.beginPath(); c.moveTo(mx - w0, y); c.lineTo(mx + w0, y); c.stroke(); }
  rr(c, mx - 16, 206, 32, 10, 3); fs(c, '#e8524a', 2);
  rr(c, mx - 22, 214, 26, 5, 2); fs(c, '#c9d2de', 1.5);
  c.beginPath(); c.moveTo(mx - 2, 206); c.lineTo(mx - 2, 150); c.lineWidth = 3; c.strokeStyle = '#3a3350'; c.stroke();
  circ(c, mx - 2, 148, 4); fs(c, '#ffd25a', 1.5);
  rr(c, mx - 28, 452, 56, 10, 3); fs(c, '#7d8798');
  // little plaque
  rr(c, mx - 30, 300, 60, 22, 4); fs(c, '#2f5f9a', 2); hubText(c, 'KITEFISH', mx, 311, 10, '#fff3d6');
}
function hubArch(c) {
  for (const x of [1512, 1672]) {
    hubWoodPost(c, x, 462, 210, 18, '#7a5034');
    c.strokeStyle = '#d8b980'; c.lineWidth = 2.5; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(x - 9, 404 + i * 5); c.lineTo(x + 9, 400 + i * 5); c.stroke(); }
    rr(c, x - 13, 450, 26, 12, 3); fs(c, '#a7a3c4', 2);
  }
  const P = (u, off) => { const a = (1 - u) * (1 - u), b = 2 * u * (1 - u), d = u * u; return [a * 1486 + b * 1592 + d * 1698, a * (262 + off) + b * (194 + off) + d * (262 + off)]; };
  c.beginPath(); c.moveTo(1486, 262); c.quadraticCurveTo(1592, 194, 1698, 262); c.lineTo(1698, 298); c.quadraticCurveTo(1592, 230, 1486, 298); c.closePath(); fs(c, '#2f5f9a', 3);
  c.save(); c.clip(); c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1; for (let y = 190; y < 300; y += 7) { c.beginPath(); c.moveTo(1480, y); c.quadraticCurveTo(1592, y - 66, 1704, y); c.stroke(); } c.restore();
  c.strokeStyle = '#fff3d6'; c.lineWidth = 2; c.beginPath(); c.moveTo(1492, 268); c.quadraticCurveTo(1592, 204, 1692, 268); c.moveTo(1492, 292); c.quadraticCurveTo(1592, 228, 1692, 292); c.stroke();
  const s = 'DRIFTWIND HARBOR';
  c.font = `800 14px ${HUB_FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
  for (let i = 0; i < s.length; i++) {
    const u = 0.14 + (i / (s.length - 1)) * 0.72, [px, py] = P(u, 18), [qx, qy] = P(u + 0.01, 18);
    c.save(); c.translate(px, py); c.rotate(Math.atan2(qy - py, qx - px)); c.fillStyle = '#ffe9a0'; c.fillText(s[i], 0, 0); c.restore();
  }
  // kite emblem on top
  c.beginPath(); c.moveTo(1592, 188); c.lineTo(1606, 206); c.lineTo(1592, 228); c.lineTo(1578, 206); c.closePath(); fs(c, '#ffd25a', 2.5);
  c.strokeStyle = '#a0623d'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(1592, 188); c.lineTo(1592, 228); c.moveTo(1578, 206); c.lineTo(1606, 206); c.stroke();
  // "Town" arrow board on the right post
  c.beginPath(); c.moveTo(1630, 318); c.lineTo(1688, 318); c.lineTo(1700, 332); c.lineTo(1688, 346); c.lineTo(1630, 346); c.closePath(); fs(c, '#d9a56a', 2.5);
  hubText(c, 'Town →', 1662, 332, 14);
  // hanging flower baskets
  for (const x of [1512, 1672]) { c.strokeStyle = '#5a4a3a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x - 10, 300); c.lineTo(x - 22, 330); c.moveTo(x - 10, 300); c.lineTo(x + 2, 330); c.stroke(); }
}
function hubDockUnder(c) {
  c.fillStyle = vgrad(c, 470, 540, ['#1f6a98', '#2a86b8', '#1d6596']); c.fillRect(0, 466, 1700, 76);
  c.fillStyle = vgrad(c, 474, 520, ['rgba(8,24,50,.55)', 'rgba(8,24,50,0)']); c.fillRect(0, 474, 1700, 46);
  for (let i = 0; i < HUB_PILINGS.length - 1; i++) { const a = HUB_PILINGS[i] + 9, b = HUB_PILINGS[i + 1] + 9; c.beginPath(); c.moveTo(a, 486); c.lineTo(b, 512); c.moveTo(b, 486); c.lineTo(a, 512); c.lineWidth = 6; c.strokeStyle = '#2a2236'; c.stroke(); c.lineWidth = 3.5; c.strokeStyle = '#5a3e2c'; c.stroke(); }
  for (const x of HUB_PILINGS) {
    rr(c, x, 470, 18, 80, 3); fs(c, '#6e4a30');
    c.fillStyle = 'rgba(40,90,70,.6)'; c.fillRect(x + 1, 506, 16, 6); c.fillStyle = '#d8dce8'; for (let k = 0; k < 4; k++) { circ(c, x + 3 + hash(x + k) * 12, 514 + hash(x * k + 1) * 20, 1.6); c.fill(); }
    c.fillStyle = 'rgba(30,90,140,.45)'; c.fillRect(x, 510, 18, 40);
  }
}
function hubBollard(c, x) { hubWoodPost(c, x, 462, 44, 15, '#7a5034'); c.strokeStyle = '#d8b980'; c.lineWidth = 2.5; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(x - 7, 432 + k * 4); c.lineTo(x + 7, 429 + k * 4); c.stroke(); } }
function hubDockPropsA(c) {
  hubBollard(c, 18); hubBollard(c, 600);
  hubKiteStage(c);
  hubCrateBox(c, 372, 460, 40, 36, '#c68b52', 'FISH'); hubCrateBox(c, 378, 424, 30, 26, '#b57a4c');
  hubBarrel(c, 420, 460, '#a86b3c'); hubBarrel(c, 456, 460, '#9a6036'); hubBarrel(c, 440, 416, '#b4774a', 30, 30);
  c.beginPath(); c.moveTo(500, 460); c.lineTo(496, 432); c.lineTo(530, 432); c.lineTo(526, 460); c.closePath(); fs(c, '#8aa0b8');
  c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(500, 436, 4, 20); rr(c, 494, 430, 38, 5, 2); fs(c, '#a9bccf', 1.5);
  for (const [x, a] of [[506, -0.4], [516, 0.1], [524, 0.5]]) { c.save(); c.translate(x, 430); c.rotate(a); ell(c, 0, -6, 4, 9); fs(c, '#9fb8d8', 1.5); c.beginPath(); c.moveTo(0, -15); c.lineTo(-5, -22); c.lineTo(5, -22); c.closePath(); fs(c, '#9fb8d8', 1.5); c.restore(); }
  hubRopeCoil(c, 556, 460, 12);
}
function hubDockPropsB(c) {
  hubBollard(c, 720); hubBollard(c, 830); hubBollard(c, 1000);
  c.strokeStyle = '#c9a26a'; c.lineWidth = 2; c.beginPath(); c.moveTo(830, 422); c.quadraticCurveTo(915, 446, 1000, 422); c.stroke();
  hubTrap(c, 984, 460, 46, 26); hubTrap(c, 1030, 460, 26, 24); hubTrap(c, 1004, 436, 42, 22);
  hubWoodPost(c, 944, 462, 112, 9, '#7a5034'); rr(c, 940, 352, 68, 6, 2); fs(c, '#7a5034', 2);
  c.strokeStyle = '#3a3350'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(952, 358); c.lineTo(952, 368); c.moveTo(1000, 358); c.lineTo(1000, 368); c.stroke();
  rr(c, 936, 366, 80, 30, 6); fs(c, '#d9a56a', 2.5); hubText(c, 'Net Shed', 976, 381, 13);
}
function hubDockArch(c) {
  hubBollard(c, 1392);
  hubArch(c);
  hubFlowers(c, 1520, 460, 26, 3); hubFlowers(c, 1650, 460, 18, 9);
}
function hubDeckArt(c) {
  const y = 460;
  for (let i = 0, x = 0; x < 1700; i++) {
    const pw = 40 + hash(i * 1.9) * 34; c.fillStyle = shade('#c0905e', (hash(i * 3.7) - 0.5) * 0.2); c.fillRect(x, y, pw, 16);
    c.strokeStyle = 'rgba(90,50,30,.28)'; c.lineWidth = 1; for (let g = 0; g < 2; g++) { const gy = y + 5 + g * 6 + hash(i + g) * 2; c.beginPath(); c.moveTo(x + 3, gy); c.bezierCurveTo(x + pw * 0.3, gy - 2, x + pw * 0.6, gy + 2, x + pw - 3, gy); c.stroke(); }
    if (hash(i * 5.3) > 0.7) { c.fillStyle = 'rgba(80,40,20,.35)'; ell(c, x + pw * hash(i * 2.2), y + 8, 3, 2); c.fill(); }
    c.fillStyle = 'rgba(50,25,20,.6)'; c.fillRect(x, y, 2, 16);
    c.fillStyle = '#4a3a40'; circ(c, x + 6, y + 4, 1.3); c.fill(); circ(c, x + 6, y + 12, 1.3); c.fill();
    x += pw;
  }
  c.fillStyle = 'rgba(255,236,200,.55)'; c.fillRect(0, y, 1700, 2.5);
  c.fillStyle = '#4a3040'; c.fillRect(0, y - 1, 1700, 1.5); c.fillRect(0, y + 15, 1700, 1.5);
  c.fillStyle = '#6e4a30'; c.fillRect(0, y + 16, 1700, 10); c.fillStyle = 'rgba(255,230,190,.18)'; c.fillRect(0, y + 17, 1700, 2);
  for (const x of HUB_PILINGS) { c.fillStyle = '#3a3350'; circ(c, x + 9, y + 21, 2.2); c.fill(); }
  c.fillStyle = '#3a2a30'; c.fillRect(0, y + 26, 1700, 1.5);
}
function hubDockBack(c) {
  HUB_RED_LIGHTS.forEach(([x,y], i) => {
    if (getF('hub_pilots') & (1 << i)) return;
    c.save(); c.translate(x + cam.x * .62, y + 5*Math.sin(T + i)); c.scale(.32,.32);
    hubSignalBalloon2d(c, i, T); c.restore();
  });
  cachedArt(c, 'shed', 1030, 50, 300, 414, hubNetShed);
  // a buoy or two and the odd jumping fish in the harbor
  for (const [bx, k] of [[560, 0], [900, 1.3], [1220, 2.1]]) { const by = 440 + Math.sin(T * 1.8 + k) * 2; c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 1.2; ell(c, bx, by + 6, 12, 2.5); c.stroke(); c.beginPath(); c.moveTo(bx - 7, by + 5); c.quadraticCurveTo(bx, by - 16, bx + 7, by + 5); c.closePath(); fs(c, k === 1.3 ? '#ffd25a' : '#e8524a', 2); c.fillStyle = '#fff'; c.fillRect(bx - 6, by - 2, 12, 3); }
  for (const [fx0, k] of [[980, 0], [580, 0.45], [1420, 0.7]]) {
    const p = ((T * 0.22 + k) % 1); if (p > 0.16) continue;
    const u = p / 0.16, fx = fx0 + u * 46, fy = 446 - Math.sin(u * Math.PI) * 30;
    c.save(); c.translate(fx, fy); c.rotate(-Math.PI / 2 + u * Math.PI); ell(c, 0, 0, 9, 4); fs(c, '#9fd0e8', 1.5); c.beginPath(); c.moveTo(-8, 0); c.lineTo(-14, -4); c.lineTo(-14, 4); c.closePath(); fs(c, '#9fd0e8', 1.2); c.restore();
    c.fillStyle = 'rgba(255,255,255,.7)'; for (let j = 0; j < 4; j++) { circ(c, fx0 + (u < 0.5 ? 0 : 46) + (j - 1.5) * 4, 446 - Math.sin(u * 8 + j) * 3 - 2, 1.8); c.fill(); }
  }
  for (let i = 0; i < HUB_BOATS.length; i++) hubBoat(c, i);
  hubChunks(c, 'under', 0, 1700, 462, 80, hubDockUnder, 850);
  if (cam.x < 660) cachedArt(c, 'propsA', 0, 136, 640, 330, hubDockPropsA);
  if (cam.x > -260 && cam.x < 1080) cachedArt(c, 'propsB', 690, 330, 370, 136, hubDockPropsB);
  if (cam.x > 420) cachedArt(c, 'arch', 1370, 176, 330, 290, hubDockArch);
  // live details on top of the static dock
  for (const x of HUB_PILINGS) { if (x < cam.x - 40 || x > cam.x + W + 40) continue; const r = 14 + Math.sin(T * 2 + x) * 2; c.strokeStyle = 'rgba(200,235,255,.45)'; c.lineWidth = 1.3; ell(c, x + 9, 510, r, 2.4); c.stroke(); }
  c.strokeStyle = 'rgba(200,240,255,.22)'; c.lineWidth = 1.5;
  for (let i = 0; i < 14; i++) { const x = ((i * 137 + T * 18) % 1700), y = 520 + (i % 3) * 7; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 10, y - 3 + Math.sin(T * 3 + i) * 2, x + 20, y); c.stroke(); }
  // Kitefish mooring ropes (follow the bob)
  const kb = Math.sin(T * 1.6) * 5 * 0.95;
  c.strokeStyle = '#4a3a30'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(326, 216); c.quadraticCurveTo(306, 290 + kb, 284, 330 + kb); c.stroke(); c.strokeStyle = '#d8b980'; c.lineWidth = 1.2; c.stroke();
  c.strokeStyle = '#4a3a30'; c.lineWidth = 2; c.beginPath(); c.moveTo(118, 438); c.quadraticCurveTo(130, 430 + kb, 158, 420 + kb); c.stroke();
  // flags + windsock on the mast
  const wind = Math.sin(T * 1.3) * 0.15;
  c.save(); c.translate(344, 156); c.rotate(wind * 0.5);
  c.beginPath(); c.moveTo(0, -4); for (let j = 0; j <= 5; j++) c.lineTo(8 + j * 9, -6 + j * 1.2 + Math.sin(T * 6 - j) * (1 + j * 0.6)); for (let j = 5; j >= 0; j--) c.lineTo(8 + j * 9, 6 - j * 1.6 + Math.sin(T * 6 - j) * (1 + j * 0.6)); c.closePath(); fs(c, '#ff8a4a', 2);
  c.fillStyle = '#fff3e0'; for (let j = 1; j < 5; j += 2) c.fillRect(8 + j * 9, -5 + Math.sin(T * 6 - j) * (1 + j * 0.6), 7, 9);
  c.restore();
  for (const [x, col] of [[108, '#62c6c9'], [292, '#e8524a']]) { c.beginPath(); c.moveTo(x + 2, 370); for (let j = 1; j <= 4; j++) c.lineTo(x + 2 + j * 7, 372 + Math.sin(T * 6 + j + x) * j * 0.8); c.lineTo(x + 2, 384); c.closePath(); c.fillStyle = col; c.fill(); }
  hubBunting(c, 352, 212, 1060, 152, 70, T);
  hubBunting(c, 1300, 152, 1512, 254, 18, T);
  // perched gulls + the dock cat
  hubPerchGull(c, 600, 418, T, -1, 0); hubPerchGull(c, 1180, 94, T, 1, 2); hubPerchGull(c, 1520, 236, T, -1, 4);
  hubCat(c, 452, 386, T, '#f0a050', 1, 0.5);
  // lantern glow inside the shed
  hubGlow(c, 1180, 192, 56, '#ffcf70', 0.3 + 0.05 * Math.sin(T * 7));
  // the fisherman
  c.save(); c.translate(1404, 460); c.scale(AV * 0.92, AV * 0.92); drawAvatar(c, HUB_FISHER, { facing: 1, t: T, seed: 9 }); c.restore();
  const tip = [1438, 330 + Math.sin(T * 1.2) * 3], bob = 448 + Math.sin(T * 2.6) * 1.5;
  c.lineCap = 'round'; c.beginPath(); c.moveTo(1418, 412); c.quadraticCurveTo(1432, 368, tip[0], tip[1]); c.lineWidth = 4.5; c.strokeStyle = '#3a2a30'; c.stroke(); c.lineWidth = 2.5; c.strokeStyle = '#a0623d'; c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 1; c.beginPath(); c.moveTo(tip[0], tip[1]); c.quadraticCurveTo(tip[0] + 4, (tip[1] + bob) / 2, tip[0] - 2, bob); c.stroke();
  circ(c, tip[0] - 2, bob, 3.2); fs(c, '#e8524a', 1.4); c.strokeStyle = 'rgba(255,255,255,.5)'; ell(c, tip[0] - 2, bob + 4, 7, 1.5); c.stroke();
}
function hubDockFore(c) {
  for (let k = 0; k < 4; k++) {
    const x = k * 620 + 120 - cam.x * 1.35; if (x < -120 || x > W + 120) continue;
    c.fillStyle = 'rgba(20,30,50,.25)'; ell(c, x + 4, 548, 40, 8); c.fill();
    rr(c, x - 19, 484, 38, 80, 6); fs(c, '#5c3e2c', 3);
    c.strokeStyle = 'rgba(30,15,15,.35)'; c.lineWidth = 2; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x - 12 + i * 12, 492); c.lineTo(x - 11 + i * 12, 540); c.stroke(); }
    ell(c, x, 484, 19, 6); fs(c, '#7a5a42', 2.5);
    c.strokeStyle = '#c9a26a'; c.lineWidth = 4; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(x - 19, 506 + i * 6); c.lineTo(x + 19, 500 + i * 6); c.stroke(); }
    const nx = (k + 1) * 620 + 120 - cam.x * 1.35;
    c.strokeStyle = '#3a2a22'; c.lineWidth = 6; c.beginPath(); c.moveTo(x + 16, 510); c.quadraticCurveTo((x + nx) / 2, 556, nx - 16, 510); c.stroke(); c.strokeStyle = '#c9a26a'; c.lineWidth = 3.5; c.stroke();
    if (k === 1) hubPerchGull(c, x, 480, T, 1, 7);
  }
}

// ---------- Main Street ----------
// Clues: the Post Office has exactly 3 windows; Main Street has exactly 2 lamp posts (x 600, 1330). Don't add more.
const HUB_TOWN = {
  baker: { skin: '#c98d62', hair: 'bald', hat: 'chef', hatColor: '#ffffff', shirt: '#ffffff', extra: 'apron', extraColor: '#f0c070', pants: '#5a4a3a', mustache: '#3a2a22', body: 'round', eyes: 'happy' },
  vendor: { skin: '#8a5a3c', hair: 'curly', hairColor: '#2a1a14', hat: 'bandana', hatColor: '#4fb06a', shirt: '#ffd25a', pattern: 'stripe', extra: 'apron', extraColor: '#4fb06a', pants: '#3a3350', body: 'tall', lips: true },
  balcony: { skin: '#f0c8a8', hair: 'bun', hairColor: '#c96a4a', shirt: '#62c6c9', pattern: 'dots', extra: 'apron', extraColor: '#fff3d6', pants: '#7a5ac8', body: 'tall', lips: true },
};
function hubLampPost(c, x, gy) {
  const col = '#2f4a48';
  rr(c, x - 13, gy - 12, 26, 12, 3); fs(c, col); rr(c, x - 9, gy - 26, 18, 15, 3); fs(c, col);
  rr(c, x - 4, gy - 150, 8, 126, 3); fs(c, col);
  c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x - 1.5, gy - 146); c.lineTo(x - 1.5, gy - 28); c.stroke();
  for (const y of [gy - 80, gy - 150]) { rr(c, x - 7, y - 3, 14, 7, 3); fs(c, col, 2); }
  // scroll arm + hanging flower basket
  c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 3, gy - 128); c.quadraticCurveTo(x + 26, gy - 136, x + 30, gy - 122); c.arc(x + 25, gy - 122, 5, 0, Math.PI * 1.4); c.lineWidth = 5; c.strokeStyle = '#1e2a2c'; c.stroke(); c.lineWidth = 2.5; c.strokeStyle = col; c.stroke();
  c.strokeStyle = '#3a3350'; c.lineWidth = 1; c.beginPath(); c.moveTo(x + 28, gy - 126); c.lineTo(x + 20, gy - 104); c.moveTo(x + 28, gy - 126); c.lineTo(x + 36, gy - 104); c.stroke();
  hubFlowerBox(c, x + 16, gy - 104, 24, x);
  // lantern
  c.beginPath(); c.moveTo(x - 10, gy - 154); c.lineTo(x - 13, gy - 186); c.lineTo(x + 13, gy - 186); c.lineTo(x + 10, gy - 154); c.closePath(); fs(c, '#fff4cc', 2.5);
  c.save(); c.clip(); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(x - 9, gy - 186, 4, 34); c.fillStyle = 'rgba(200,150,60,.25)'; c.fillRect(x - 13, gy - 166, 26, 14); c.restore();
  c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.moveTo(x, gy - 186); c.lineTo(x, gy - 154); c.stroke();
  rr(c, x - 13, gy - 156, 26, 5, 2); fs(c, col, 2);
  c.beginPath(); c.moveTo(x - 17, gy - 185); c.lineTo(x, gy - 200); c.lineTo(x + 17, gy - 185); c.closePath(); fs(c, col, 2.5);
  circ(c, x, gy - 203, 3.5); fs(c, '#e0b04e', 1.5);
}
function hubPostOffice(c) {
  // ivy shadow on the side
  rr(c, 200, 236, 280, 224, 2); fs(c, '#cfe5dc');
  c.save(); rr(c, 200, 236, 280, 224, 2); c.clip();
  hubPlanksH(c, 200, 236, 280, 186, '#cfe5dc', 13, 21);
  c.fillStyle = vgrad(c, 236, 268, ['rgba(40,30,90,.32)', 'rgba(40,30,90,0)']); c.fillRect(200, 236, 280, 32);
  c.fillStyle = 'rgba(40,30,90,.12)'; c.fillRect(448, 236, 32, 224);
  hubStones(c, 200, 420, 280, 40, '#bdb6cf', 16, 5);
  c.restore();
  for (const x of [200, 466]) for (let y = 240, k = 0; y < 418; y += 20, k++) { rr(c, x + (x === 200 ? 0 : k % 2 ? 0 : -4), y, k % 2 ? 14 : 18, 17, 2); fs(c, '#f3ead6', 1.5); }
  // cornice ledge (the stand-on ledge at y 228)
  rr(c, 192, 227, 296, 11, 2); fs(c, '#f3ead6', 2.5);
  for (let x = 198; x < 484; x += 10) { rr(c, x, 239, 5, 5, 1); fs(c, '#e4d8c0', 1); }
  hubGable(c, 186, 494, 229, 164, '#3f6fae', 'scallop', 14, '#f3ead6');
  // envelope crest in the pediment
  rr(c, 325, 180, 30, 20, 3); fs(c, '#fff8ea', 2); c.strokeStyle = '#8a7a6a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(325, 181); c.lineTo(340, 193); c.lineTo(355, 181); c.stroke(); circ(c, 340, 194, 3.5); fs(c, '#e8524a', 1.2);
  // weathervane
  c.strokeStyle = '#3a3350'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(340, 165); c.lineTo(340, 132); c.moveTo(330, 146); c.lineTo(350, 146); c.stroke();
  c.beginPath(); c.moveTo(322, 136); c.lineTo(354, 136); c.lineTo(354, 131); c.lineTo(362, 137); c.lineTo(354, 143); c.lineTo(354, 138); c.lineTo(322, 138); c.closePath(); fs(c, '#e0b04e', 1.5);
  // THE THREE WINDOWS (lockbox clue: exactly three)
  for (let i = 0; i < 3; i++) {
    const x = 222 + i * 92;
    hubWin(c, x, 260, 46, 46, { arch: true, frame: '#fbf4e4', box: i + 2, curtain: i === 1 ? null : 'rgba(255,240,220,.85)' });
    c.beginPath(); c.moveTo(x + 17, 248); c.lineTo(x + 29, 248); c.lineTo(x + 27, 258); c.lineTo(x + 19, 258); c.closePath(); fs(c, '#e4d8c0', 1.5);
  }
  // door + steps (no glass on the door, so the window count stays obvious)
  hubPanelDoor(c, 314, 460, 52, 86, '#2f5f9a', { arch: true, frame: '#f3ead6' });
  rr(c, 300, 452, 80, 8, 2); fs(c, '#cfc6d8', 2);
  rr(c, 330, 400, 20, 4, 1); fs(c, '#e0b04e', 1.2);
  // POST OFFICE sign
  rr(c, 266, 207, 148, 33, 8); fs(c, '#fff3d6', 3);
  c.strokeStyle = '#e0b04e'; c.lineWidth = 2; rr(c, 271, 212, 138, 23, 5); c.stroke();
  hubText(c, 'POST OFFICE', 340, 224, 17);
  // red pillar mailbox
  rr(c, 418, 452, 38, 8, 2); fs(c, '#3a3350', 2);
  rr(c, 421, 412, 32, 42, 4); fs(c, '#e8524a');
  ell(c, 437, 412, 18, 8); fs(c, '#e8524a'); rr(c, 417, 408, 40, 6, 3); fs(c, '#c63a3a', 2);
  rr(c, 426, 424, 22, 4, 1); c.fillStyle = INK; c.fill();
  circ(c, 437, 440, 6); fs(c, '#ffd25a', 1.5); c.fillStyle = '#e8524a'; c.fillRect(434, 437, 6, 5);
  // ivy up the left corner + bushes
  c.strokeStyle = '#3f7a46'; c.lineWidth = 2; c.beginPath(); c.moveTo(204, 460); c.bezierCurveTo(196, 400, 214, 360, 204, 300); c.bezierCurveTo(198, 270, 212, 250, 206, 236); c.stroke();
  for (let i = 0; i < 26; i++) { const y = 452 - i * 8.5, x = 204 + Math.sin(i * 1.3) * 7; c.fillStyle = i % 3 ? '#4f9e52' : '#6fbf5e'; ell(c, x, y, 5, 3.5, i); c.fill(); }
  hubBush(c, 252, 460, 64, 30, '#4f9e52', 3); hubBush(c, 395, 460, 34, 22, '#5aa858', 8);
  hubFlowers(c, 226, 460, 60, 4);
}
function hubBakery(c) {
  // chimney behind the roof
  hubBricks(c, 652, 196, 22, 50, '#b0594a', 11, 7, 3); c.strokeStyle = '#4a2a30'; c.lineWidth = 2; c.strokeRect(652, 196, 22, 50); rr(c, 648, 192, 30, 7, 2); fs(c, '#8a4a3a', 2);
  rr(c, 504, 252, 200, 208, 2); fs(c, '#f6e6c4');
  c.save(); rr(c, 504, 252, 200, 208, 2); c.clip();
  c.fillStyle = 'rgba(120,90,60,.1)'; for (let i = 0; i < 30; i++) { ell(c, 504 + hash(i * 3) * 200, 252 + hash(i * 7) * 120, 6 + hash(i) * 14, 3 + hash(i * 2) * 5); c.fill(); }
  hubBricks(c, 504, 360, 200, 100, '#c98a6a', 22, 10, 11);
  c.fillStyle = 'rgba(40,30,80,.16)'; c.fillRect(504, 252, 200, 14);
  c.restore();
  // timber frame
  c.lineCap = 'butt';
  const beam = (a, b, d, e) => { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.lineWidth = 9; c.strokeStyle = '#4a3040'; c.stroke(); c.lineWidth = 6; c.strokeStyle = '#8a5a3a'; c.stroke(); };
  beam(504, 256, 704, 256); beam(504, 360, 704, 360); beam(508, 256, 508, 360); beam(700, 256, 700, 360); beam(604, 256, 604, 360);
  beam(508, 330, 540, 262); beam(700, 330, 668, 262);
  c.lineCap = 'round';
  hubGable(c, 492, 716, 256, 198, '#b8584a', 'tile', 12, '#f3ead6');
  hubWin(c, 538, 276, 36, 40, { box: 5, curtain: '#ff9ab8', frame: '#fbf4e4' });
  hubWin(c, 634, 276, 36, 40, { box: 6, curtain: '#ff9ab8', frame: '#fbf4e4' });
  // sign band
  rr(c, 524, 334, 160, 22, 5); fs(c, '#4f8a6a', 2.5); hubText(c, 'BAKERY', 604, 345, 14, '#fff3d6');
  for (const k of [-1, 1]) { ell(c, 604 + k * 60, 345, 9, 5); fs(c, '#e0a050', 1.5); c.strokeStyle = '#a06a30'; c.lineWidth = 1; c.beginPath(); c.moveTo(604 + k * 60 - 3, 342); c.lineTo(604 + k * 60 - 1, 348); c.moveTo(604 + k * 60 + 2, 342); c.lineTo(604 + k * 60 + 4, 348); c.stroke(); }
  // display window full of bread
  hubWin(c, 514, 378, 72, 58, { frame: '#4f8a6a', inside: (cc) => {
    cc.fillStyle = '#6a4a3a'; cc.fillRect(514, 378, 72, 58); cc.fillStyle = 'rgba(255,200,120,.35)'; cc.fillRect(514, 378, 72, 58);
    cc.fillStyle = '#8a5a3a'; cc.fillRect(514, 404, 72, 3); cc.fillRect(514, 428, 72, 3);
    for (let i = 0; i < 4; i++) { ell(cc, 524 + i * 17, 398, 8, 5); fs(cc, ['#e0a050', '#c98040', '#f0c070', '#d89048'][i], 1.2); }
    for (let i = 0; i < 3; i++) { circ(cc, 528 + i * 22, 421, 7); fs(cc, ['#f7c5d0', '#fff3d6', '#c98040'][i], 1.2); }
  } });
  // striped mini awning over the window
  c.save(); rr(c, 506, 364, 88, 12, 2); c.clip(); for (let x = 506; x < 594; x += 11) { c.fillStyle = (x / 11) % 2 < 1 ? '#ffd25a' : '#fff6e0'; c.fillRect(x, 364, 11, 12); } c.restore();
  rr(c, 506, 364, 88, 12, 2); fs(c, null, 2);
  for (let x = 506; x < 594; x += 11) { c.beginPath(); c.arc(x + 5.5, 376, 5.5, 0, Math.PI); c.fillStyle = (x / 11) % 2 < 1 ? '#ffd25a' : '#fff6e0'; c.fill(); c.strokeStyle = 'rgba(60,40,50,.5)'; c.lineWidth = 1; c.stroke(); }
  // open doorway with warm light inside (the baker stands here)
  rr(c, 619, 372, 62, 88, 3); fs(c, '#f3ead6', 2.5);
  c.beginPath(); c.moveTo(626, 460); c.lineTo(626, 400); c.arc(650, 400, 24, Math.PI, 0); c.lineTo(674, 460); c.closePath(); c.fillStyle = vgrad(c, 376, 460, ['#ffcf88', '#c98050', '#7a4a3a']); c.fill(); c.lineWidth = 2; c.strokeStyle = '#4a3040'; c.stroke();
  c.beginPath(); c.moveTo(674, 460); c.lineTo(674, 400); c.lineTo(684, 396); c.lineTo(684, 462); c.closePath(); fs(c, '#4f8a6a', 2);
  rr(c, 612, 454, 76, 6, 2); fs(c, '#cfc6b6', 2);
  hubBush(c, 694, 460, 18, 16, '#5aa858', 2);
}
function hubShopFacade(c) {
  rr(c, 716, 250, 268, 210, 2); fs(c, '#f8d6e4');
  c.save(); rr(c, 716, 250, 268, 210, 2); c.clip();
  hubPlanksV(c, 716, 250, 268, 210, '#f8d6e4', 13, 31);
  c.fillStyle = vgrad(c, 346, 380, ['rgba(80,30,80,.3)', 'rgba(80,30,80,0)']); c.fillRect(716, 346, 268, 34);
  c.fillStyle = 'rgba(40,30,90,.14)'; c.fillRect(716, 250, 268, 10);
  c.restore();
  for (const x of [716, 970]) { rr(c, x, 250, 14, 210, 2); fs(c, '#fff3e6', 2); rr(c, x - 3, 252, 20, 8, 2); fs(c, '#fff3e6', 1.5); rr(c, x - 3, 446, 20, 14, 2); fs(c, '#efe0d0', 1.5); }
  // mansard roof with sign
  c.beginPath(); c.moveTo(704, 254); c.lineTo(730, 200); c.lineTo(970, 200); c.lineTo(996, 254); c.closePath(); fs(c, '#e77fa8');
  c.save(); c.beginPath(); c.moveTo(704, 254); c.lineTo(730, 200); c.lineTo(970, 200); c.lineTo(996, 254); c.closePath(); c.clip(); hubShingles(c, 700, 200, 1000, 256, '#e77fa8', 'scallop', 13, 9); c.restore();
  rr(c, 724, 194, 252, 8, 3); fs(c, '#fff3e6', 2);
  for (let x = 736; x < 970; x += 16) { c.strokeStyle = '#3a3350'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, 194); c.lineTo(x, 184); c.stroke(); circ(c, x, 183, 2.5); fs(c, '#e0b04e', 1); }
  rr(c, 760, 210, 180, 36, 10); fs(c, '#fff3d6', 3); c.strokeStyle = '#e77fa8'; c.lineWidth = 2; rr(c, 766, 216, 168, 24, 6); c.stroke();
  hubText(c, 'Bits & Bobbins', 850, 228, 18);
  // spool + needle emblems on the sign ends
  for (const k of [-1, 1]) { const sx = 850 + k * 102; rr(c, sx - 6, 218, 12, 20, 2); fs(c, '#c98a5a', 1.5); rr(c, sx - 4, 222, 8, 12, 1); fs(c, k < 0 ? '#62c6c9' : '#ffd25a', 1); }
  // upper windows
  hubWin(c, 742, 270, 40, 44, { arch: true, curtain: '#ff8fb8', box: 7 });
  hubWin(c, 918, 270, 40, 44, { arch: true, curtain: '#ff8fb8', box: 8 });
  c.strokeStyle = '#e77fa8'; c.lineWidth = 2; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(796, 322); c.quadraticCurveTo(850, 336, 904, 322); c.stroke(); c.setLineDash([]);
  for (const [dx, col] of [[-30, '#62c6c9'], [0, '#ffd25a'], [30, '#ff8fb8']]) { circ(c, 850 + dx, 328 + (dx ? -2 : 2), 5); fs(c, col, 1.5); c.fillStyle = 'rgba(60,30,50,.5)'; circ(c, 848 + dx, 328 + (dx ? -2 : 2), 0.9); c.fill(); circ(c, 852 + dx, 328 + (dx ? -2 : 2), 0.9); c.fill(); }
  // display windows
  const display = (x, kind) => hubWin(c, x, 366, 82, 76, { frame: '#fff3e6', inside: (cc) => {
    cc.fillStyle = '#fbe9f0'; cc.fillRect(x, 366, 82, 76); cc.fillStyle = 'rgba(255,220,160,.35)'; cc.fillRect(x, 366, 82, 76);
    cc.fillStyle = '#e8c0d0'; cc.fillRect(x, 430, 82, 12);
    if (kind === 0) {
      cc.fillStyle = '#c9a24a'; cc.fillRect(x + 28, 410, 3, 22); ell(cc, x + 30, 432, 10, 3); fs(cc, '#c9a24a', 1);
      cc.beginPath(); cc.moveTo(x + 18, 382); cc.lineTo(x + 42, 382); cc.lineTo(x + 46, 412); cc.lineTo(x + 14, 412); cc.closePath(); fs(cc, '#7a5ac8', 1.5);
      ell(cc, x + 30, 380, 8, 5); fs(cc, '#e9e2cf', 1.2);
      cc.beginPath(); cc.moveTo(x + 22, 376); cc.lineTo(x + 30, 352); cc.lineTo(x + 38, 376); cc.closePath(); fs(cc, '#7a5ac8', 1.5);
      for (let i = 0; i < 3; i++) { rr(cc, x + 54, 400 + i * 10, 22, 9, 3); fs(cc, ['#62c6c9', '#ffd25a', '#e8524a'][i], 1.2); }
    } else {
      for (let i = 0; i < 3; i++) { cc.fillStyle = '#c9a24a'; cc.fillRect(x + 16 + i * 25, 396 + (i % 2) * 8, 2, 40); ell(cc, x + 17 + i * 25, 394 + (i % 2) * 8, 11, 5); fs(cc, ['#e8524a', '#4a7bd8', '#ffd25a'][i], 1.2); ell(cc, x + 17 + i * 25, 390 + (i % 2) * 8, 6, 5); fs(cc, ['#e8524a', '#4a7bd8', '#ffd25a'][i], 1.2); }
    }
  } });
  display(730, 0); display(888, 1);
  // door with a little glass pane + OPEN sign
  hubPanelDoor(c, 824, 460, 52, 82, '#b0405a', { arch: true, frame: '#fff3e6' });
  c.beginPath(); c.moveTo(832, 410); c.lineTo(832, 398); c.arc(850, 398, 18, Math.PI, 0); c.lineTo(868, 410); c.closePath(); c.fillStyle = vgrad(c, 380, 410, ['#e2f4fb', '#93cbe6']); c.fill(); c.strokeStyle = '#4a2030'; c.lineWidth = 2; c.stroke();
  rr(c, 836, 412, 28, 12, 2); fs(c, '#fff3d6', 1.5); hubText(c, 'OPEN', 850, 418.5, 8, '#e8524a');
  // topiary pots at the corners
  for (const x of [706, 994]) { c.beginPath(); c.moveTo(x - 11, 460); c.lineTo(x - 13, 440); c.lineTo(x + 13, 440); c.lineTo(x + 11, 460); c.closePath(); fs(c, '#c8714a', 2); c.fillStyle = '#7a4a30'; c.fillRect(x - 1.5, 420, 3, 20); circ(c, x, 414, 14); fs(c, '#4f9e52', 2); c.fillStyle = '#7fc46a'; circ(c, x - 4, 409, 5); c.fill(); }
}
function hubCafe(c) {
  // garden wall + rose trellis behind Dot
  hubBricks(c, 1000, 420, 112, 40, '#d0a08a', 18, 9, 2); c.strokeStyle = '#4a2a30'; c.lineWidth = 2; c.strokeRect(1000, 420, 112, 40); rr(c, 996, 414, 120, 8, 2); fs(c, '#e8dcc8', 2);
  c.lineWidth = 6; c.strokeStyle = '#4a3040'; c.beginPath(); c.moveTo(1010, 416); c.lineTo(1010, 352); c.arc(1056, 352, 46, Math.PI, 0); c.lineTo(1102, 416); c.stroke();
  c.lineWidth = 3.5; c.strokeStyle = '#f3ead6'; c.stroke();
  for (let i = 0; i < 26; i++) { const a = Math.PI + (i / 25) * Math.PI, r = 46 + Math.sin(i * 2.1) * 5; const x = 1056 + Math.cos(a) * r, y = 352 + Math.sin(a) * r; c.fillStyle = i % 2 ? '#4f9e52' : '#3f8a4f'; ell(c, x, y, 7, 5, a); c.fill(); if (i % 3 === 0) { c.fillStyle = '#ff6f8d'; circ(c, x + 2, y, 3.5); c.fill(); c.fillStyle = '#ffb0c0'; circ(c, x + 1, y - 1, 1.5); c.fill(); } }
  for (const x of [1010, 1102]) for (let y = 360; y < 414; y += 10) { c.fillStyle = '#4f9e52'; ell(c, x + Math.sin(y) * 4, y, 5, 3.5, y); c.fill(); if (y % 30 === 0) { c.fillStyle = '#ff6f8d'; circ(c, x + 3, y, 3); c.fill(); } }
  hubBush(c, 1056, 420, 90, 22, '#4f9e52', 6);
  // café table + umbrella
  rr(c, 1050, 372, 4, 66, 2); fs(c, '#8a6a4a', 1.5);
  c.beginPath(); c.moveTo(1008, 380); c.quadraticCurveTo(1052, 340, 1096, 380); c.closePath(); fs(c, '#fff6e0');
  c.save(); c.beginPath(); c.moveTo(1008, 380); c.quadraticCurveTo(1052, 340, 1096, 380); c.closePath(); c.clip(); c.fillStyle = '#e8524a'; for (let i = 0; i < 6; i += 2) { c.beginPath(); c.moveTo(1052, 358); c.lineTo(1008 + i * 14.6, 382); c.lineTo(1008 + (i + 1) * 14.6, 382); c.closePath(); c.fill(); } c.restore();
  for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(1015.3 + i * 14.6, 380, 7.3, 0, Math.PI); c.fillStyle = i % 2 ? '#fff6e0' : '#e8524a'; c.fill(); }
  ell(c, 1052, 430, 26, 5); fs(c, '#f3ead6', 2); rr(c, 1049, 432, 6, 26, 2); fs(c, '#3a3350', 1.5); ell(c, 1052, 459, 14, 3); fs(c, '#3a3350', 1.5);
  rr(c, 1040, 418, 10, 10, 3); fs(c, '#fff', 1.5); c.strokeStyle = '#3a3350'; c.lineWidth = 1.5; c.beginPath(); c.arc(1051, 423, 3, -1.2, 1.2); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 2; i++) { ell(c, 1046 + i * 3, 410 - i * 6, 2, 4); c.fill(); }
  for (const k of [-1, 1]) { const x = 1052 + k * 36; c.strokeStyle = '#3a3350'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x - 8 * k, 460); c.lineTo(x - 6 * k, 436); c.lineTo(x + 8 * k, 436); c.lineTo(x + 8 * k, 460); c.moveTo(x + 8 * k, 436); c.lineTo(x + 9 * k, 408); c.stroke(); ell(c, x + 1 * k, 436, 10, 3); fs(c, '#e8524a', 1.5); }
}
function hubNoticeBoard(c) {
  for (const x of [1128, 1248]) { hubWoodPost(c, x + 7, 462, 162, 13, '#7a4527', false); }
  hubGable(c, 1104, 1286, 334, 296, '#4f8a6a', 'tile', 10, '#f3ead6');
  rr(c, 1118, 330, 154, 102, 5); fs(c, '#a0623d');
  rr(c, 1128, 340, 134, 82, 3); fs(c, '#d9b48a', 2);
  c.fillStyle = 'rgba(120,80,40,.3)'; for (let i = 0; i < 60; i++) { circ(c, 1130 + hash(i * 3) * 130, 342 + hash(i * 5) * 78, 1 + hash(i) * 1.2); c.fill(); }
  // gazette
  c.save(); c.translate(1162, 365); c.rotate(-0.04); rr(c, -26, -18, 52, 36, 2); fs(c, '#fff8ea', 1.5);
  hubText(c, 'GAZETTE', 0, -11, 7.5, '#2a2140'); c.fillStyle = '#2a2140'; c.fillRect(-22, -6, 44, 1.5);
  c.fillStyle = 'rgba(42,33,64,.45)'; for (let i = 0; i < 5; i++) c.fillRect(-22, -2 + i * 4, i % 2 ? 18 : 22, 1.8); rr(c, 2, -2, 20, 18, 1); c.fillStyle = '#a9cde0'; c.fill(); c.fillStyle = '#7da868'; c.fillRect(2, 10, 20, 6);
  c.restore();
  // postcard with a lighthouse
  c.save(); c.translate(1223, 366); c.rotate(0.05); rr(c, -27, -20, 54, 40, 2); fs(c, '#fdf3d8', 1.5);
  c.fillStyle = vgrad(c, -16, 16, ['#ffd8a8', '#8fd3f4']); c.fillRect(-23, -16, 30, 32); c.fillStyle = '#4aaed8'; c.fillRect(-23, 6, 30, 10);
  c.fillStyle = '#fff'; c.fillRect(-12, -8, 6, 16); c.fillStyle = '#e8524a'; c.fillRect(-12, -2, 6, 3); c.fillRect(-13, -11, 8, 3);
  rr(c, 12, -16, 11, 13, 1); fs(c, '#e8524a', 1); c.fillStyle = 'rgba(42,33,64,.5)'; for (let i = 0; i < 3; i++) c.fillRect(10, 2 + i * 5, 13, 1.5);
  c.restore();
  // LOST poster
  c.save(); c.translate(1163, 401); c.rotate(0.03); rr(c, -23, -13, 46, 26, 2); fs(c, '#cfe8ff', 1.5);
  hubText(c, 'LOST!', -9, -5, 8, '#e8524a'); c.fillStyle = 'rgba(42,33,64,.45)'; c.fillRect(-20, 4, 22, 1.6); c.fillRect(-20, 8, 18, 1.6);
  circ(c, 10, 0, 4); fs(c, '#9aa3b8', 1.2); c.fillStyle = '#9aa3b8'; c.fillRect(13, -1, 9, 3); c.fillStyle = '#4fb06a'; circ(c, 10, 0, 1.6); c.fill();
  c.restore();
  for (const [x, y, col] of [[1162, 349, '#e8524a'], [1223, 348, '#ffd25a'], [1163, 390, '#4a7bd8'], [1245, 390, '#4fb06a']]) { circ(c, x, y, 2.6); fs(c, col, 1.2); }
}
function hubFruitBack(c) {
  for (const x of [1376, 1474]) { rr(c, x - 2.5, 340, 5, 100, 2); fs(c, '#8a6a4a', 1.5); }
  c.beginPath(); c.moveTo(1362, 352); c.lineTo(1374, 326); c.lineTo(1476, 326); c.lineTo(1488, 352); c.closePath(); fs(c, '#fff6e0');
  c.save(); c.beginPath(); c.moveTo(1362, 352); c.lineTo(1374, 326); c.lineTo(1476, 326); c.lineTo(1488, 352); c.closePath(); c.clip(); c.fillStyle = '#4fb06a'; for (let x = 1360; x < 1490; x += 18) c.fillRect(x, 320, 9, 40); c.restore();
  for (let x = 1362; x < 1486; x += 12.4) { c.beginPath(); c.arc(x + 6.2, 352, 6.2, 0, Math.PI); c.fillStyle = ((x - 1362) / 12.4) % 2 < 1 ? '#4fb06a' : '#fff6e0'; c.fill(); c.strokeStyle = 'rgba(40,60,40,.5)'; c.lineWidth = 1; c.stroke(); }
  rr(c, 1390, 306, 70, 20, 5); fs(c, '#fff3d6', 2); hubText(c, 'FRESH FRUIT', 1425, 316.5, 9, '#4f8a6a');
}
function hubFruitFront(c) {
  rr(c, 1366, 404, 118, 42, 4); fs(c, '#4f8a6a');
  c.save(); rr(c, 1366, 404, 118, 42, 4); c.clip(); hubPlanksV(c, 1366, 404, 118, 42, '#4f8a6a', 14, 3); c.restore();
  rr(c, 1362, 400, 126, 7, 2); fs(c, '#e8dcc0', 2);
  const fruit = [['#e8524a', '#ff8a7a'], ['#ff9a3a', '#ffc070'], ['#ffd84a', '#fff0a0'], ['#8fd060', '#c0f080']];
  for (let b = 0; b < 4; b++) {
    const bx = 1370 + b * 28;
    for (let i = 0; i < 7; i++) { const fx = bx + 5 + (i % 4) * 6 + (i > 3 ? 3 : 0), fy = 396 - (i > 3 ? 6 : 0); circ(c, fx, fy, 4.6); fs(c, fruit[b][0], 1.2); c.fillStyle = fruit[b][1]; circ(c, fx - 1.5, fy - 1.5, 1.4); c.fill(); }
    rr(c, bx, 396, 26, 8, 1); fs(c, '#c99a66', 1.5);
  }
  for (const [x, t] of [[1384, '3c'], [1466, '5c']]) { rr(c, x - 9, 416, 18, 11, 2); fs(c, '#fff8ea', 1.2); hubText(c, t, x, 421.5, 7.5, '#2a2140'); }
  circ(c, 1392, 444, 15); fs(c, '#8a5a3a', 2.5); circ(c, 1392, 444, 4); fs(c, '#3a3350', 1.5);
  c.strokeStyle = '#4a3040'; c.lineWidth = 2; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; c.beginPath(); c.moveTo(1392, 444); c.lineTo(1392 + Math.cos(a) * 13, 444 + Math.sin(a) * 13); c.stroke(); }
  rr(c, 1474, 444, 6, 16, 2); fs(c, '#8a5a3a', 1.5);
}
function hubWell(c) {
  for (const x of [1525, 1635]) hubWoodPost(c, x, 406, 106, 12, '#7a4527', false);
  // windlass drum + crank
  rr(c, 1524, 324, 112, 6, 3); fs(c, '#8a5a3a', 2);
  rr(c, 1562, 318, 36, 18, 6); fs(c, '#a0623d', 2); c.strokeStyle = '#d8b980'; c.lineWidth = 2; for (let x = 1566; x < 1596; x += 4) { c.beginPath(); c.moveTo(x, 319); c.lineTo(x + 1, 335); c.stroke(); }
  c.strokeStyle = '#3a3350'; c.lineWidth = 3; c.beginPath(); c.moveTo(1636, 327); c.lineTo(1648, 327); c.lineTo(1648, 344); c.stroke(); rr(c, 1645, 342, 6, 12, 2); fs(c, '#a0623d', 1.5);
  hubGable(c, 1498, 1662, 314, 268, '#c0504a', 'tile', 11, '#f3ead6');
  // stone ring
  rr(c, 1512, 400, 136, 56, 12); fs(c, '#a9a5c6');
  c.save(); rr(c, 1512, 400, 136, 56, 12); c.clip(); hubStones(c, 1512, 400, 136, 56, '#aaa6c8', 16, 4); c.fillStyle = vgrad(c, 400, 456, ['rgba(255,255,255,0)', 'rgba(40,30,80,.25)']); c.fillRect(1512, 400, 136, 56); c.restore();
  ell(c, 1580, 401, 70, 10); fs(c, '#bfbcd8', 2.5); ell(c, 1580, 401, 58, 6); c.fillStyle = '#1e1a34'; c.fill();
  c.fillStyle = 'rgba(80,160,90,.6)'; for (const [x, y] of [[1520, 420], [1600, 446], [1636, 428]]) { ell(c, x, y, 10, 4); c.fill(); }
  hubGrass(c, 1508, 460, 40, 2); hubGrass(c, 1620, 460, 44, 5); hubFlowers(c, 1630, 460, 26, 7);
}
function hubTree(c, x, gy) {
  c.fillStyle = 'rgba(30,40,40,.14)'; ell(c, x, gy - 2, 90, 9); c.fill();
  c.beginPath(); c.moveTo(x - 26, gy); c.quadraticCurveTo(x - 12, gy - 10, x - 12, gy - 60); c.quadraticCurveTo(x - 16, gy - 120, x - 30, gy - 170); c.lineTo(x - 14, gy - 176); c.quadraticCurveTo(x, gy - 140, x + 6, gy - 180); c.lineTo(x + 20, gy - 176); c.quadraticCurveTo(x + 12, gy - 120, x + 14, gy - 60); c.quadraticCurveTo(x + 14, gy - 10, x + 30, gy); c.closePath(); fs(c, '#8a6040');
  c.strokeStyle = 'rgba(50,30,20,.35)'; c.lineWidth = 1.5; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(x - 8 + i * 4, gy - 8); c.quadraticCurveTo(x - 10 + i * 4 + Math.sin(i) * 4, gy - 70, x - 6 + i * 3, gy - 130); c.stroke(); }
  c.fillStyle = '#5a3a2a'; ell(c, x + 2, gy - 80, 4, 6); c.fill();
  const clumps = [[-70, -200, 44], [-30, -236, 52], [24, -244, 54], [70, -210, 46], [-50, -168, 40], [44, -170, 42], [0, -196, 50], [90, -176, 34], [-88, -176, 32]];
  for (const [dx, dy, r] of clumps) { circ(c, x + dx, gy + dy, r); fs(c, '#3f8a4f', 2.5); }
  c.fillStyle = '#56a356'; for (const [dx, dy, r] of clumps) { circ(c, x + dx - r * 0.15, gy + dy - r * 0.2, r * 0.72); c.fill(); }
  c.fillStyle = '#7cc46a'; for (const [dx, dy, r] of clumps) { circ(c, x + dx - r * 0.32, gy + dy - r * 0.42, r * 0.36); c.fill(); }
  c.fillStyle = 'rgba(30,60,40,.35)'; for (let i = 0; i < 40; i++) { const a = hash(i * 3) * TAU, r = 30 + hash(i * 7) * 70; ell(c, x + Math.cos(a) * r, gy - 205 + Math.sin(a) * r * 0.6, 4, 2.5, a); c.fill(); }
  c.fillStyle = '#e8524a'; for (let i = 0; i < 9; i++) { circ(c, x - 80 + hash(i * 5) * 160, gy - 240 + hash(i * 9) * 90, 4); c.fill(); }
}
function hubCottage(c) { // yellow cottage 1800-2000
  hubBricks(c, 1946, 236, 22, 50, '#b0594a', 11, 7, 6); c.strokeStyle = '#4a2a30'; c.lineWidth = 2; c.strokeRect(1946, 236, 22, 50); rr(c, 1942, 232, 30, 7, 2); fs(c, '#8a4a3a', 2);
  rr(c, 1804, 300, 192, 160, 2); fs(c, '#f6dc9c');
  c.save(); rr(c, 1804, 300, 192, 160, 2); c.clip(); hubPlanksH(c, 1804, 300, 192, 140, '#f6dc9c', 12, 17); hubStones(c, 1804, 440, 192, 20, '#bdb6cf', 12, 3); c.fillStyle = vgrad(c, 300, 326, ['rgba(40,30,90,.3)', 'rgba(40,30,90,0)']); c.fillRect(1804, 300, 192, 26); c.restore();
  hubGable(c, 1786, 2014, 304, 222, '#4fb06a', 'scallop', 13, '#fff3d6');
  circ(c, 1900, 270, 13); fs(c, '#fbf4e4', 2.5); circ(c, 1900, 270, 9); c.fillStyle = vgrad(c, 261, 279, ['#e2f4fb', '#7fbbe0']); c.fill(); c.strokeStyle = '#4a3040'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(1891, 270); c.lineTo(1909, 270); c.moveTo(1900, 261); c.lineTo(1900, 279); c.stroke();
  hubWin(c, 1826, 336, 38, 44, { shutter: '#4f8a6a', box: 11, curtain: 'rgba(255,240,220,.85)' });
  hubWin(c, 1936, 336, 38, 44, { shutter: '#4f8a6a', box: 12, curtain: 'rgba(255,240,220,.85)' });
  hubPanelDoor(c, 1878, 460, 44, 78, '#e8524a', { arch: true, frame: '#fff3d6' });
  c.fillStyle = '#ffd25a'; rr(c, 1893, 412, 14, 4, 1); c.fill();
  hubBush(c, 1830, 460, 44, 22, '#4f9e52', 12); hubFlowers(c, 1930, 460, 56, 13);
}
function hubLilacHouse(c) { // two-storey house 2120-2360
  hubBricks(c, 2296, 194, 24, 56, '#b0594a', 12, 7, 9); c.strokeStyle = '#4a2a30'; c.lineWidth = 2; c.strokeRect(2296, 194, 24, 56); rr(c, 2292, 190, 32, 7, 2); fs(c, '#8a4a3a', 2);
  rr(c, 2124, 262, 232, 198, 2); fs(c, '#dccbef');
  c.save(); rr(c, 2124, 262, 232, 198, 2); c.clip();
  c.fillStyle = 'rgba(120,90,140,.12)'; for (let i = 0; i < 26; i++) { ell(c, 2124 + hash(i * 3) * 232, 262 + hash(i * 5) * 120, 8 + hash(i) * 12, 3 + hash(i * 2) * 4); c.fill(); }
  hubBricks(c, 2124, 376, 232, 84, '#c98a7a', 22, 10, 21);
  c.fillStyle = vgrad(c, 262, 290, ['rgba(40,30,90,.3)', 'rgba(40,30,90,0)']); c.fillRect(2124, 262, 232, 28);
  c.restore();
  rr(c, 2120, 372, 240, 8, 2); fs(c, '#f3ead6', 2);
  hubGable(c, 2106, 2374, 266, 184, '#7a5ac8', 'scallop', 14, '#fff3d6');
  // gable vent
  c.beginPath(); c.moveTo(2226, 250); c.lineTo(2240, 230); c.lineTo(2254, 250); c.closePath(); fs(c, '#fbf4e4', 2);
  hubWin(c, 2144, 292, 36, 42, { box: 21, curtain: '#ffd25a' });
  hubWin(c, 2306, 292, 36, 42, { box: 22, curtain: '#ffd25a' });
  // balcony French door (person stands in front of it)
  hubWin(c, 2214, 284, 52, 62, { curtain: 'rgba(255,240,220,.85)' });
  rr(c, 2186, 346, 108, 8, 2); fs(c, '#f3ead6', 2);
  for (const x of [2194, 2286]) { c.beginPath(); c.moveTo(x, 354); c.quadraticCurveTo(x, 368, x + (x < 2240 ? 12 : -12), 372); c.lineWidth = 4; c.strokeStyle = '#4a3040'; c.stroke(); }
  // ground floor
  hubWin(c, 2146, 396, 66, 42, { frame: '#fbf4e4', shutter: '#7a5ac8', curtain: 'rgba(255,240,220,.85)', box: 23 });
  hubPanelDoor(c, 2290, 460, 46, 80, '#4a7bd8', { frame: '#fbf4e4' });
  // bicycle leaning on the wall
  c.lineCap = 'round';
  for (const wx of [2228, 2268]) { c.lineWidth = 4; c.strokeStyle = '#3a3350'; circ(c, wx, 446, 13); c.stroke(); c.lineWidth = 1; c.strokeStyle = '#9aa3b8'; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; c.beginPath(); c.moveTo(wx, 446); c.lineTo(wx + Math.cos(a) * 12, 446 + Math.sin(a) * 12); c.stroke(); } }
  c.lineWidth = 3.5; c.strokeStyle = '#4fb06a'; c.beginPath(); c.moveTo(2228, 446); c.lineTo(2246, 446); c.lineTo(2262, 424); c.lineTo(2240, 424); c.lineTo(2228, 446); c.moveTo(2246, 446); c.lineTo(2238, 418); c.moveTo(2262, 424); c.lineTo(2268, 446); c.moveTo(2262, 424); c.lineTo(2260, 414); c.stroke();
  c.lineWidth = 3; c.strokeStyle = '#3a3350'; c.beginPath(); c.moveTo(2232, 417); c.lineTo(2244, 417); c.moveTo(2254, 413); c.lineTo(2266, 411); c.stroke();
  rr(c, 2264, 404, 16, 12, 2); fs(c, '#c99a66', 1.5); c.fillStyle = '#ff6f8d'; circ(c, 2268, 402, 3); c.fill(); c.fillStyle = '#ffd25a'; circ(c, 2275, 401, 3); c.fill();
  hubFlowers(c, 2130, 460, 14, 31); hubFlowers(c, 2336, 460, 18, 33);
}
function hubGarden(c) {
  hubGrass(c, 2000, 460, 120, 41, '#5aa858');
  hubFlowers(c, 2004, 452, 112, 44, ['#ff6f7d', '#ffd25a', '#ffffff', '#ff9ad5']);
  for (let x = 2006; x < 2118; x += 12) { c.beginPath(); c.moveTo(x - 4, 460); c.lineTo(x - 4, 430); c.lineTo(x, 424); c.lineTo(x + 4, 430); c.lineTo(x + 4, 460); c.closePath(); fs(c, '#fbf4e4', 1.8); }
  rr(c, 2000, 434, 120, 5, 2); fs(c, '#fbf4e4', 1.5); rr(c, 2000, 450, 120, 5, 2); fs(c, '#fbf4e4', 1.5);
  // laundry poles
  for (const x of [2004, 2116]) { rr(c, x - 3, 320, 6, 140, 2); fs(c, '#8a6a4a', 1.5); }
}
function hubRoadBlock(c) {
  // the closed hill road climbing away to the right
  c.fillStyle = '#7fb070'; c.beginPath(); c.moveTo(2366, 460); c.quadraticCurveTo(2420, 420, 2500, 352); c.lineTo(2500, 460); c.closePath(); fs(c, '#79ad6a');
  c.beginPath(); c.moveTo(2400, 460); c.quadraticCurveTo(2450, 430, 2500, 400); c.lineTo(2500, 424); c.quadraticCurveTo(2460, 446, 2440, 460); c.closePath(); fs(c, '#c9a87a', 2);
  c.fillStyle = 'rgba(120,90,60,.4)'; for (let i = 0; i < 12; i++) { circ(c, 2430 + hash(i) * 60, 424 + hash(i * 3) * 30, 2 + hash(i * 5) * 2); c.fill(); }
  hubBush(c, 2480, 380, 50, 30, '#4f9e52', 51); hubGrass(c, 2370, 460, 30, 52);
  // the hill road is open now: a signpost to Kestrel Hill
  rr(c, 2436, 360, 6, 100, 2); fs(c, '#8a5a3a', 2);
  c.beginPath(); c.moveTo(2392, 368); c.lineTo(2478, 368); c.lineTo(2492, 382); c.lineTo(2478, 396); c.lineTo(2392, 396); c.closePath(); fs(c, '#ffd25a', 2.5); hubText(c, 'KESTREL HILL', 2440, 383, 9);
  for (const x of [2386, 2494]) { c.beginPath(); c.moveTo(x - 9, 460); c.lineTo(x - 3, 432); c.lineTo(x + 3, 432); c.lineTo(x + 9, 460); c.closePath(); fs(c, '#ff8a3a', 2); c.fillStyle = '#fff'; c.fillRect(x - 6, 444, 12, 4); rr(c, x - 12, 457, 24, 4, 1); fs(c, '#ff8a3a', 1.5); }
  // a pile of cobbles + shovel (repairs)
  for (let i = 0; i < 7; i++) { rr(c, 2448 + (i % 4) * 9 + (i > 3 ? 4 : 0), 452 - (i > 3 ? 7 : 0), 9, 8, 3); fs(c, '#a9a5b8', 1.5); }
  c.save(); c.translate(2466, 444); c.rotate(0.3); rr(c, -2, -46, 4, 44, 2); fs(c, '#c99a66', 1.5); c.beginPath(); c.moveTo(-6, -2); c.lineTo(6, -2); c.lineTo(4, 10); c.lineTo(-4, 10); c.closePath(); fs(c, '#9aa3b8', 1.5); c.restore();
}
function hubOverlook(c) {
  hubStones(c, 0, 424, 136, 36, '#b9b3c9', 14, 8); c.strokeStyle = '#4a3a50'; c.lineWidth = 2; c.strokeRect(0, 424, 136, 36); rr(c, -4, 418, 144, 8, 2); fs(c, '#d8d0e0', 2);
  c.strokeStyle = '#2f4a48'; c.lineWidth = 3; for (let x = 8; x < 134; x += 12) { c.beginPath(); c.moveTo(x, 418); c.lineTo(x, 392); c.stroke(); circ(c, x, 391, 2.2); c.fillStyle = '#2f4a48'; c.fill(); }
  c.beginPath(); c.moveTo(0, 396); c.lineTo(136, 396); c.lineWidth = 4; c.stroke();
  // coin telescope
  rr(c, 60, 404, 12, 16, 2); fs(c, '#4a7bd8', 2); rr(c, 64, 372, 4, 34, 1); fs(c, '#3a3350', 1.5);
  c.save(); c.translate(66, 366); c.rotate(-0.35); rr(c, -16, -7, 34, 14, 5); fs(c, '#e0b04e', 2); rr(c, 16, -9, 6, 18, 2); fs(c, '#c9a24a', 1.5); c.restore();
  // signpost
  hubWoodPost(c, 26, 462, 80, 8, '#7a4527');
  c.beginPath(); c.moveTo(4, 396); c.lineTo(14, 384); c.lineTo(66, 384); c.lineTo(66, 408); c.lineTo(14, 408); c.closePath(); fs(c, '#d9a56a', 2.5); hubText(c, 'Dock', 42, 396.5, 12);
  // flower barrel
  hubBarrel(c, 102, 460, '#a86b3c', 30, 30); hubFlowers(c, 104, 432, 26, 61); hubBush(c, 117, 434, 30, 14, '#4f9e52', 62);
}
function hubMainFar(c) {
  hubOverlook(c);
  hubPostOffice(c);
  hubBakery(c);
  hubShopFacade(c);
  hubCafe(c);
  hubNoticeBoard(c);
  hubLampPost(c, 600, 460); hubLampPost(c, 1330, 460);
  hubFruitBack(c);
  hubWell(c);
  hubCottage(c);
  hubTree(c, 1756, 460);
  hubGarden(c);
  hubLilacHouse(c);
  hubRoadBlock(c);
  hubGrass(c, 486, 460, 18, 71); hubGrass(c, 984, 460, 14, 72); hubGrass(c, 1282, 460, 40, 73); hubGrass(c, 1996, 460, 10, 74);
}
function hubStreetArt(c) {
  for (let i = 0, x = 0; x < 2500; i++) {
    const w = 48 + hash(i * 2.3) * 34; c.fillStyle = shade('#ddd2bb', (hash(i * 1.1) - 0.5) * 0.12); c.fillRect(x, 460, w, 15);
    c.fillStyle = 'rgba(70,50,60,.4)'; c.fillRect(x, 460, 1.5, 15);
    if (hash(i * 4.4) > 0.8) { c.strokeStyle = 'rgba(70,50,60,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x + w * 0.3, 461); c.lineTo(x + w * 0.4, 467); c.lineTo(x + w * 0.35, 474); c.stroke(); }
    if (hash(i * 6.1) > 0.75) hubGrass(c, x - 4, 475, 10, i, '#6fae5e');
    x += w;
  }
  c.fillStyle = 'rgba(255,250,235,.55)'; c.fillRect(0, 460, 2500, 2);
  c.fillStyle = '#4a3a50'; c.fillRect(0, 459, 2500, 1.5);
  c.fillStyle = '#b9ae9a'; c.fillRect(0, 475, 2500, 7); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(0, 475, 2500, 1.5); c.fillStyle = 'rgba(60,40,50,.35)'; c.fillRect(0, 482, 2500, 2);
  c.fillStyle = '#7d7468'; c.fillRect(0, 484, 2500, 60);
  for (let r = 0, y = 485; y < 545; r++, y += 12) {
    for (let i = 0, x = -(r % 2) * 13; x < 2500; i++) {
      const w = 20 + hash(r * 91 + i * 1.7) * 12, k = hash(r * 33 + i * 2.9);
      c.fillStyle = shade('#a89d8b', (k - 0.5) * 0.26); rr(c, x + 1.5, y + 1, w - 3, 10, 4); c.fill();
      c.fillStyle = 'rgba(255,250,235,.22)'; rr(c, x + 3, y + 2, w * 0.55, 2.5, 1); c.fill();
      if (k > 0.93) { c.fillStyle = 'rgba(90,150,80,.6)'; ell(c, x, y + 10, 4, 2); c.fill(); }
      x += w;
    }
  }
  c.fillStyle = vgrad(c, 484, 520, ['rgba(30,20,50,.28)', 'rgba(30,20,50,0)']); c.fillRect(0, 484, 2500, 36);
  // drain grate + puddle bases
  rr(c, 1190, 486, 40, 12, 2); fs(c, '#4a4458', 2); c.strokeStyle = '#2a2438'; c.lineWidth = 2; for (let x = 1196; x < 1228; x += 6) { c.beginPath(); c.moveTo(x, 488); c.lineTo(x, 496); c.stroke(); }
  for (const [x, w] of [[700, 70], [1620, 90], [2200, 60]]) { ell(c, x, 506, w / 2, 8); c.fillStyle = vgrad(c, 498, 514, ['#7fbfe0', '#cfeaf8']); c.fill(); c.strokeStyle = 'rgba(60,50,70,.4)'; c.lineWidth = 1.5; c.stroke(); c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(x - w * 0.25, 503, w * 0.3, 1.5); c.fillRect(x + w * 0.1, 507, w * 0.15, 1.5); }
}
function hubMainBack(c) {
  hubChunks(c, 'mainF', 0, 2500, 100, 372, hubMainFar, 625);
  const vis = (a, b) => b > cam.x - 40 && a < cam.x + W + 40;
  // chimney smoke
  if (vis(600, 720)) hubSmoke(c, 663, 192, T, 0.1, 0.8);
  if (vis(1900, 2020)) hubSmoke(c, 1957, 230, T, 0.4, 0.7);
  if (vis(2250, 2380)) hubSmoke(c, 2308, 188, T, 0.7, 0.9);
  // bunting over the street
  if (vis(470, 730)) hubBunting(c, 482, 236, 714, 252, 20, T);
  if (vis(980, 1130)) hubBunting(c, 990, 256, 1112, 318, 14, T);
  if (vis(1300, 1520)) hubBunting(c, 1336, 266, 1508, 300, 16, T, undefined, 10);
  // the baker in the bakery door
  if (vis(600, 700)) { c.save(); c.translate(650, 458); c.scale(AV * 0.9, AV * 0.9); drawAvatar(c, HUB_TOWN.baker, { facing: -1, t: T, seed: 4 }); c.restore(); }
  // notice-board lockbox (changes when solved)
  if (vis(1120, 1270)) { rr(c, 1205, 392, 40, 22, 4); fs(c, F('hub_lockbox') ? '#8a8a9a' : '#ffd25a', 2); rr(c, 1220, 399, 10, 9, 2); fs(c, F('hub_lockbox') ? '#6a6a7a' : '#c9a24a', 1.5); if (!F('hub_lockbox')) { c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(1208, 395, 10, 2); } }
  // fruit vendor behind the cart
  if (vis(1360, 1490)) { c.save(); c.translate(1425, 450); c.scale(AV * 0.92, AV * 0.92); drawAvatar(c, HUB_TOWN.vendor, { facing: -1, t: T, seed: 7 }); c.restore(); cachedArt(c, 'fruitF', 1356, 380, 136, 82, hubFruitFront); }
  // well bucket on its rope
  if (vis(1500, 1660)) { const sw = Math.sin(T * 1.4) * 3; c.strokeStyle = '#c9a26a'; c.lineWidth = 2; c.beginPath(); c.moveTo(1580, 334); c.lineTo(1580 + sw, 372); c.stroke(); c.save(); c.translate(1580 + sw, 372); c.rotate(sw * 0.02); c.beginPath(); c.moveTo(-9, 0); c.lineTo(9, 0); c.lineTo(7, 16); c.lineTo(-7, 16); c.closePath(); fs(c, '#a0623d', 2); c.fillStyle = '#5c5a6e'; c.fillRect(-8, 3, 16, 2.5); c.strokeStyle = '#3a3350'; c.lineWidth = 1.5; c.beginPath(); c.arc(0, 0, 9, Math.PI, 0); c.stroke(); c.restore(); }
  // cat on the cottage ridge, butterflies, laundry
  if (vis(1800, 2000)) hubCat(c, 1900, 226, T, '#5a5a6a', -1, 2);
  if (vis(1990, 2130)) {
    c.strokeStyle = '#5a4a3a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(2004, 326); c.quadraticCurveTo(2060, 344, 2116, 326); c.stroke();
    const items = [[2022, '#e8524a', 0], [2046, '#fff3d6', 1], [2070, '#4a7bd8', 2], [2094, '#ffd25a', 0]];
    for (const [x, col, k] of items) {
      const y = 326 + Math.sin(((x - 2004) / 112) * Math.PI) * 9, sw = Math.sin(T * 2.4 + x * 0.1) * 3;
      c.save(); c.translate(x, y);
      if (k === 0) { c.beginPath(); c.moveTo(-9, 0); c.lineTo(9, 0); c.lineTo(11 + sw, 22); c.lineTo(-7 + sw, 22); c.closePath(); fs(c, col, 1.8); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-7 + sw * 0.5, 8, 15, 2.5); }
      else if (k === 1) { c.beginPath(); c.moveTo(-10, 0); c.lineTo(10, 0); c.lineTo(8 + sw, 24); c.lineTo(2 + sw, 24); c.lineTo(0, 10); c.lineTo(-2 + sw, 24); c.lineTo(-8 + sw, 24); c.closePath(); fs(c, col, 1.8); }
      else { c.beginPath(); c.moveTo(-6, 0); c.lineTo(6, 0); c.lineTo(6 + sw, 14); c.lineTo(-6 + sw, 14); c.closePath(); fs(c, col, 1.8); }
      c.fillStyle = '#c99a66'; c.fillRect(-7, -2, 3, 5); c.fillRect(4, -2, 3, 5);
      c.restore();
    }
    for (let i = 0; i < 2; i++) hubButterfly(c, 2060 + Math.sin(T * 0.7 + i * 3) * 50, 410 + Math.sin(T * 1.3 + i) * 20, T, i ? '#ff9ad5' : '#ffd25a', i);
  }
  if (vis(1660, 1860)) hubButterfly(c, 1740 + Math.sin(T * 0.5) * 60, 330 + Math.cos(T * 0.9) * 30, T, '#9fd0ff', 3);
  // balcony neighbour watering plants
  if (vis(2180, 2300)) {
    c.save(); c.translate(2236, 348); c.scale(AV * 0.82, AV * 0.82); drawAvatar(c, HUB_TOWN.balcony, { facing: 1, t: T, seed: 5 }); c.restore();
    const tip = Math.sin(T * 0.8) > 0;
    c.save(); c.translate(2262, 300); c.rotate(tip ? 0.35 : 0.1); rr(c, -8, -8, 16, 14, 3); fs(c, '#62c6c9', 1.8); c.strokeStyle = '#62c6c9'; c.lineWidth = 3; c.beginPath(); c.moveTo(7, -2); c.lineTo(18, -8); c.stroke(); c.restore();
    if (tip) { c.fillStyle = 'rgba(160,220,255,.85)'; for (let i = 0; i < 4; i++) { const p = (T * 2 + i / 4) % 1; circ(c, 2282 + p * 4, 300 + p * 46, 1.6); c.fill(); } }
    cachedArt(c, 'balc', 2180, 300, 120, 56, (cc) => { rr(cc, 2186, 316, 108, 4, 2); fs(cc, '#3a3350', 1.5); cc.strokeStyle = '#3a3350'; cc.lineWidth = 2; for (let x = 2190; x < 2292; x += 8) { cc.beginPath(); cc.moveTo(x, 320); cc.lineTo(x, 346); cc.stroke(); } hubFlowerBox(cc, 2190, 312, 34, 81); hubFlowerBox(cc, 2256, 312, 34, 82); });
  }
  // street life: dog, pigeons
  if (vis(1800, 2360)) { const s = Math.sin(T * 0.22), d = Math.cos(T * 0.22); hubDog(c, 2080 + s * 250, 456, T, d > 0 ? 1 : -1, Math.abs(d) > 0.12); }
  for (const [x, k] of [[1092, 0], [1112, 1.7], [1296, 3.1], [2410, 4.2]]) if (vis(x - 20, x + 20)) hubPigeon(c, x, 458, T, k);
}
function hubMainFore(c) {
  for (let k = 0; k < 6; k++) {
    const x = k * 640 + 260 - cam.x * 1.32; if (x < -140 || x > W + 140) continue;
    c.fillStyle = 'rgba(20,20,40,.25)'; ell(c, x + 6, 548, 70, 10); c.fill();
    if (k % 2 === 0) {
      c.beginPath(); c.moveTo(x - 58, 496); c.lineTo(x - 48, 560); c.lineTo(x + 48, 560); c.lineTo(x + 58, 496); c.closePath(); fs(c, '#c8714a', 3);
      c.save(); c.clip(); c.fillStyle = 'rgba(255,230,190,.25)'; c.fillRect(x - 60, 504, 120, 6); c.fillStyle = 'rgba(60,20,20,.2)'; for (let i = 0; i < 5; i++) c.fillRect(x - 50 + i * 22, 514, 10, 8); c.restore();
      rr(c, x - 62, 488, 124, 12, 4); fs(c, '#d8875a', 3);
      for (let i = 0; i < 9; i++) { const fx = x - 50 + i * 12.5, fy = 482 - hash(i + k) * 8 + Math.sin(T * 1.5 + i) * 1.5; c.fillStyle = i % 2 ? '#3f8a4f' : '#4f9e52'; ell(c, fx, fy + 6, 10, 7, i); c.fill(); }
      for (let i = 0; i < 7; i++) { const fx = x - 44 + i * 15, fy = 476 - hash(i * 3 + k) * 6 + Math.sin(T * 1.5 + i) * 1.5; circ(c, fx, fy, 6); fs(c, ['#ff6f7d', '#ffd25a', '#ff9ad5', '#ffffff'][i % 4], 2); c.fillStyle = '#ffe9a0'; circ(c, fx, fy, 2); c.fill(); }
    } else {
      rr(c, x - 12, 486, 24, 70, 6); fs(c, '#2f4a48', 3); ell(c, x, 486, 15, 7); fs(c, '#3f5a58', 2.5); rr(c, x - 15, 500, 30, 6, 3); fs(c, '#3f5a58', 2);
      c.strokeStyle = '#1e2a2c'; c.lineWidth = 4; const nx = x + 120; c.beginPath(); c.moveTo(x + 12, 504); c.quadraticCurveTo(x + 60, 540, nx, 520); c.stroke();
    }
  }
}
function hubPetals(c) {
  for (let i = 0; i < 12; i++) {
    const x = ((hash(i) * 1200 + T * (22 + hash(i + 2) * 18) - cam.x * 0.2) % 1100 + 1100) % 1100 - 70, y = ((hash(i * 3) * 540 + T * (10 + hash(i * 4) * 8)) % 600) - 30 + Math.sin(T * 1.7 + i) * 10;
    c.save(); c.translate(x, y); c.rotate(T * 2 + i); c.fillStyle = i % 3 ? 'rgba(255,190,210,.8)' : 'rgba(255,255,255,.8)'; ell(c, 0, 0, 3.5, 2); c.fill(); c.restore();
  }
}
// restyled stand-on pieces (footprints unchanged)
function hubAwningPlat(c, p) {
  const x = p.x, y = p.y, w = p.w;
  for (const bx of [x + 40, x + w - 40]) { c.strokeStyle = '#3a3350'; c.lineWidth = 3; c.beginPath(); c.moveTo(bx, y + 14); c.lineTo(bx + (bx < x + w / 2 ? 18 : -18), y + 40); c.stroke(); }
  rr(c, x, y, w, 16, 4); fs(c, '#fff6fa');
  c.save(); rr(c, x, y, w, 16, 4); c.clip(); c.fillStyle = '#ff8fb8'; for (let xx = x; xx < x + w; xx += 30) c.fillRect(xx, y, 15, 16); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(x, y + 1, w, 3); c.fillStyle = 'rgba(80,20,60,.18)'; c.fillRect(x, y + 11, w, 5); c.restore();
  rr(c, x, y, w, 16, 4); fs(c, null, 2.5);
  for (let xx = x, i = 0; xx < x + w - 2; xx += 15, i++) { c.beginPath(); c.moveTo(xx, y + 15); c.lineTo(xx + 15, y + 15); c.quadraticCurveTo(xx + 7.5, y + 30, xx, y + 15); c.fillStyle = i % 2 ? '#fff6fa' : '#ff8fb8'; c.fill(); c.strokeStyle = 'rgba(90,30,60,.55)'; c.lineWidth = 1.2; c.stroke(); }
}
function hubLedgePlat(c, p) {
  const x = p.x, y = p.y, w = p.w;
  hubWoodPost(c, x + w / 2, 462, 462 - y - 12, 12, '#7a4527', false);
  c.strokeStyle = '#4a3040'; c.lineWidth = 5; c.beginPath(); c.moveTo(x + w / 2, y + 40); c.lineTo(x + 8, y + 14); c.moveTo(x + w / 2, y + 40); c.lineTo(x + w - 8, y + 14); c.stroke();
  c.strokeStyle = '#8a5a3a'; c.lineWidth = 3; c.stroke();
  hubFlowers(c, x + 6, y + 1, w - 12, 91);
  rr(c, x, y, w, 14, 3); fs(c, '#c98a5a');
  c.strokeStyle = 'rgba(60,30,20,.4)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x + 4, y + 7); c.lineTo(x + w - 4, y + 7); c.stroke();
  c.fillStyle = '#3a3048'; circ(c, x + 6, y + 7, 1.6); c.fill(); circ(c, x + w - 6, y + 7, 1.6); c.fill();
}
function hubKite(c) {
  const jx = 2050, kx = jx + 120 + Math.sin(T * 0.8) * 40, ky = 150 + Math.sin(T * 1.3) * 20, tilt = Math.sin(T * 0.9) * 0.15;
  c.strokeStyle = '#fff3d6'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(jx + 20, 400); c.quadraticCurveTo(jx + 90, 260, kx, ky + 30); c.stroke();
  c.beginPath(); c.moveTo(kx, ky + 56); for (let i = 1; i < 8; i++) c.lineTo(kx + Math.sin(T * 4 + i) * 9, ky + 56 + i * 11); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
  for (let i = 1; i < 8; i += 2) { const bx = kx + Math.sin(T * 4 + i) * 9, by = ky + 56 + i * 11; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx - 6, by - 4); c.lineTo(bx - 6, by + 4); c.closePath(); c.moveTo(bx, by); c.lineTo(bx + 6, by - 4); c.lineTo(bx + 6, by + 4); c.closePath(); fs(c, ['#ffd25a', '#62c6c9', '#ff8fb8', '#4fb06a'][(i >> 1) % 4], 1.2); }
  c.save(); c.translate(kx, ky + 26); c.rotate(tilt);
  for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 6, -10); c.quadraticCurveTo(k * 34, -30 + Math.sin(T * 5) * 4, k * 36, 2); c.quadraticCurveTo(k * 22, -2, k * 6, 6); c.closePath(); fs(c, '#4fb06a', 2); c.strokeStyle = 'rgba(30,70,40,.6)'; c.lineWidth = 1; c.beginPath(); c.moveTo(k * 8, -6); c.lineTo(k * 30, -18); c.moveTo(k * 8, 0); c.lineTo(k * 30, -4); c.stroke(); }
  c.beginPath(); c.moveTo(0, -28); c.lineTo(15, 0); c.lineTo(0, 30); c.lineTo(-15, 0); c.closePath(); fs(c, '#e8524a', 2.5);
  c.fillStyle = '#ffd25a'; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-5, 6 + i * 7); c.lineTo(0, 2 + i * 7); c.lineTo(5, 6 + i * 7); c.lineTo(0, 9 + i * 7); c.closePath(); c.fill(); }
  for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 4, -24); c.lineTo(k * 9, -36); c.lineTo(k * 8, -22); c.closePath(); fs(c, '#ffd25a', 1.5); }
  for (const k of [-1, 1]) { circ(c, k * 5, -12, 3.4); fs(c, '#fff', 1.2); c.fillStyle = INK; circ(c, k * 5 + 0.6, -11.5, 1.6); c.fill(); }
  c.beginPath(); c.arc(0, -5, 4, 0.2, Math.PI - 0.2); c.strokeStyle = INK; c.lineWidth = 1.5; c.stroke();
  c.restore();
}

// ---------- Bits & Bobbins (shop interior) ----------
function hubShopWall(c) {
  // wallpaper with a little damask motif
  c.fillStyle = '#f4d3df'; c.fillRect(0, 0, 960, 345);
  c.fillStyle = '#f8dfe8'; for (let x = 0; x < 960; x += 48) c.fillRect(x, 0, 24, 345);
  for (let r = 0, y = 40; y < 340; r++, y += 52) for (let x = (r % 2) * 24 + 12; x < 960; x += 48) {
    c.fillStyle = '#e8b6c9'; c.beginPath(); c.moveTo(x, y - 12); c.quadraticCurveTo(x + 9, y - 2, x, y + 12); c.quadraticCurveTo(x - 9, y - 2, x, y - 12); c.fill();
    c.fillStyle = '#efc6d5'; circ(c, x - 7, y + 8, 2.2); c.fill(); circ(c, x + 7, y + 8, 2.2); c.fill(); circ(c, x, y - 16, 1.8); c.fill();
  }
  // ceiling beam + crown molding
  c.fillStyle = '#7a2a3e'; c.fillRect(0, 0, 960, 14); rr(c, -4, 12, 968, 14, 3); fs(c, '#fff3e6', 2.5);
  for (let x = 4; x < 960; x += 12) { rr(c, x, 26, 6, 6, 1); fs(c, '#efe0d0', 1); }
  c.fillStyle = vgrad(c, 32, 60, ['rgba(80,20,60,.22)', 'rgba(80,20,60,0)']); c.fillRect(0, 32, 960, 28);
  // wainscoting
  rr(c, -4, 336, 968, 10, 2); fs(c, '#fff3e6', 2.5);
  c.fillStyle = '#a8405a'; c.fillRect(0, 346, 960, 84);
  for (let x = 8; x < 960; x += 72) { rr(c, x, 356, 60, 64, 4); fs(c, '#b44c66', 2); rr(c, x + 7, 363, 46, 50, 3); c.strokeStyle = 'rgba(255,220,230,.25)'; c.lineWidth = 2; c.stroke(); }
  rr(c, -4, 428, 968, 32, 2); fs(c, '#7a2a3e', 2.5); c.fillStyle = 'rgba(255,220,230,.2)'; c.fillRect(0, 432, 960, 3);
  // banner
  // big arched window onto the street
  const wx = 206, wy = 104, ww = 268, wh = 216;
  c.beginPath(); c.moveTo(wx - 12, wy + wh + 8); c.lineTo(wx - 12, wy + 70); c.quadraticCurveTo(wx + ww / 2, wy - 40, wx + ww + 12, wy + 70); c.lineTo(wx + ww + 12, wy + wh + 8); c.closePath(); fs(c, '#fff3e6', 3);
  const glass = () => { c.beginPath(); c.moveTo(wx, wy + wh); c.lineTo(wx, wy + 72); c.quadraticCurveTo(wx + ww / 2, wy - 22, wx + ww, wy + 72); c.lineTo(wx + ww, wy + wh); c.closePath(); };
  glass(); c.save(); c.clip();
  c.fillStyle = vgrad(c, wy - 20, wy + wh, ['#6cbaea', '#bfe4f6', '#ffe6c4']); c.fillRect(wx, wy - 30, ww, wh + 40);
  c.fillStyle = '#fff'; cloud(c, wx + 30, wy + 50, 0.5); cloud(c, wx + 170, wy + 30, 0.4);
  const hs = [[wx - 10, 120, '#f6dc9c', '#4fb06a'], [wx + 100, 90, '#dccbef', '#7a5ac8'], [wx + 180, 110, '#cfe5dc', '#3f6fae']];
  for (const [hx, hh, wc, rc] of hs) { c.fillStyle = wc; c.fillRect(hx, wy + wh - hh, 96, hh); c.fillStyle = rc; c.beginPath(); c.moveTo(hx - 6, wy + wh - hh); c.lineTo(hx + 48, wy + wh - hh - 40); c.lineTo(hx + 102, wy + wh - hh); c.fill(); c.fillStyle = 'rgba(80,110,160,.55)'; for (let i = 0; i < 2; i++) c.fillRect(hx + 16 + i * 44, wy + wh - hh + 20, 18, 22); }
  c.fillStyle = '#c9bfa9'; c.fillRect(wx, wy + wh - 16, ww, 16);
  c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(wx + 30, wy + wh); c.lineTo(wx + 140, wy); c.lineTo(wx + 180, wy); c.lineTo(wx + 70, wy + wh); c.fill();
  c.restore();
  glass(); c.lineWidth = 3; c.strokeStyle = '#7a2a3e'; c.stroke();
  c.strokeStyle = '#fff3e6'; c.lineWidth = 6; c.beginPath(); c.moveTo(wx + ww / 3, wy + 30); c.lineTo(wx + ww / 3, wy + wh); c.moveTo(wx + ww * 2 / 3, wy + 30); c.lineTo(wx + ww * 2 / 3, wy + wh); c.moveTo(wx, wy + 130); c.lineTo(wx + ww, wy + 130); c.stroke();
  rr(c, wx - 18, wy + wh + 4, ww + 36, 10, 3); fs(c, '#fff3e6', 2.5);
  // curtains tied back
  for (const k of [-1, 1]) { const cx = k < 0 ? wx - 10 : wx + ww + 10; c.beginPath(); c.moveTo(cx, wy - 10); c.quadraticCurveTo(cx - k * 30, wy + 90, cx - k * 8, wy + 150); c.quadraticCurveTo(cx - k * 26, wy + 200, cx + k * 6, wy + wh + 10); c.lineTo(cx + k * 30, wy + wh + 10); c.quadraticCurveTo(cx + k * 14, wy + 150, cx + k * 30, wy - 10); c.closePath(); fs(c, '#b0405a', 2.5); c.strokeStyle = 'rgba(60,10,30,.3)'; c.lineWidth = 1.5; for (let i = 1; i < 3; i++) { c.beginPath(); c.moveTo(cx + k * i * 9, wy); c.quadraticCurveTo(cx + k * i * 5, wy + 90, cx + k * i * 3, wy + 150); c.stroke(); } rr(c, cx - 8, wy + 144, 16, 10, 4); fs(c, '#e0b04e', 1.5); }
  rr(c, wx - 40, wy - 16, ww + 80, 7, 3); fs(c, '#c9a24a', 2);
  // spool wall (pegboard of threads) between the shelves
  rr(c, 520, 156, 150, 160, 6); fs(c, '#e8c9a0', 2.5);
  c.fillStyle = 'rgba(120,80,40,.35)'; for (let y = 166; y < 310; y += 12) for (let x = 528; x < 666; x += 12) { circ(c, x, y, 1.2); c.fill(); }
  const sc = ['#e8524a', '#ff8fb8', '#ffd25a', '#62c6c9', '#4a7bd8', '#7a5ac8', '#4fb06a', '#ff8a4a'];
  for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) { const x = 534 + i * 22, y = 172 + r * 36; rr(c, x, y, 14, 4, 1); fs(c, '#c99a66', 1); rr(c, x + 1.5, y + 4, 11, 20, 2); fs(c, sc[(i + r * 3) % 8], 1.5); rr(c, x, y + 24, 14, 4, 1); fs(c, '#c99a66', 1); }
  // banner
  { const bx = 596, bw = 270; c.beginPath(); c.moveTo(bx, 44); c.lineTo(bx + bw, 44); c.lineTo(bx + bw - 12, 64); c.lineTo(bx + bw, 84); c.lineTo(bx, 84); c.lineTo(bx + 12, 64); c.closePath(); fs(c, '#62c6c9', 3);
  c.strokeStyle = '#fff3e6'; c.lineWidth = 1.5; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(bx + 14, 50); c.lineTo(bx + bw - 14, 50); c.moveTo(bx + 14, 78); c.lineTo(bx + bw - 14, 78); c.stroke(); c.setLineDash([]);
  hubText(c, 'Outfits for Every Island', bx + bw / 2, 64.5, 17, '#fff6e0', 800, '#2a6a70', 4); }
  // framed fashion sketches + a wall clock
  for (const [fx, col] of [[704, '#ffd6e6'], [792, '#d8f0ff']]) {
    rr(c, fx, 104, 56, 74, 3); fs(c, '#c9a24a', 3); rr(c, fx + 6, 110, 44, 62, 2); fs(c, '#fff8ea', 1.5);
    c.fillStyle = col; c.beginPath(); c.moveTo(fx + 28, 126); c.lineTo(fx + 40, 164); c.lineTo(fx + 16, 164); c.closePath(); c.fill(); c.strokeStyle = '#5a4a5a'; c.lineWidth = 1.2; c.stroke(); circ(c, fx + 28, 120, 5); c.stroke(); c.beginPath(); c.moveTo(fx + 22, 136); c.lineTo(fx + 34, 136); c.stroke();
  }
  // fabric-bolt cubby by the door
  rr(c, 6, 142, 76, 288, 4); fs(c, '#8a4a3a');
  for (let r = 0; r < 6; r++) { rr(c, 12, 150 + r * 46, 64, 40, 2); c.fillStyle = '#5a2a2a'; c.fill(); for (let i = 0; i < 3; i++) { rr(c, 15 + i * 20, 156 + r * 46, 18, 32, 4); fs(c, sc[(r * 3 + i * 5) % 8], 1.5); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(18 + i * 20, 160 + r * 46); c.lineTo(18 + i * 20, 184 + r * 46); c.stroke(); } }
  // door to the street with a little bell
  rr(c, 88, 350, 84, 112, 4); fs(c, '#fff3e6', 2.5);
  door(c, 100, 460, 60, 100, '#b0405a');
  rr(c, 110, 380, 40, 30, 3); c.fillStyle = vgrad(c, 380, 410, ['#e2f4fb', '#93cbe6']); c.fill(); c.strokeStyle = '#4a2030'; c.lineWidth = 2; c.stroke();
  c.strokeStyle = '#3a3350'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(130, 350); c.lineTo(130, 340); c.stroke();
  rr(c, 112, 424, 36, 14, 2); fs(c, '#fff3d6', 1.5); hubText(c, 'OPEN', 130, 431.5, 9, '#e8524a');
  // garment rack between door and mannequins
  c.strokeStyle = '#c9a24a'; c.lineWidth = 4; c.beginPath(); c.moveTo(186, 460); c.lineTo(186, 330); c.lineTo(262, 330); c.lineTo(262, 460); c.stroke();
  for (let i = 0; i < 5; i++) { const gx = 196 + i * 15, col = sc[(i * 3 + 1) % 8]; c.strokeStyle = '#5a4a5a'; c.lineWidth = 1.5; c.beginPath(); c.arc(gx, 334, 3, Math.PI, 0); c.stroke(); c.beginPath(); c.moveTo(gx - 10, 344); c.lineTo(gx + 10, 344); c.lineTo(gx + 12, 404 - (i % 2) * 16); c.lineTo(gx - 12, 404 - (i % 2) * 16); c.closePath(); fs(c, col, 1.8); }
  // ornate mirror
  rr(c, 856, 244, 78, 182, 34); fs(c, '#c9a24a', 3);
  for (let i = 0; i < 9; i++) { circ(c, 860 + (i % 2) * 70, 270 + i * 18, 3); fs(c, '#e0c070', 1); }
  rr(c, 868, 258, 54, 156, 26); c.fillStyle = vgrad(c, 258, 414, ['#e2f2ff', '#bcd8ee', '#d8e6f4']); c.fill(); c.lineWidth = 2; c.strokeStyle = '#7a5a2a'; c.stroke();
  c.save(); rr(c, 868, 258, 54, 156, 26); c.clip(); c.fillStyle = 'rgba(244,211,223,.6)'; c.fillRect(868, 340, 54, 74); c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.moveTo(874, 330); c.lineTo(900, 262); c.lineTo(908, 262); c.lineTo(882, 330); c.fill(); c.restore();
  circ(c, 895, 244, 8); fs(c, '#e0b04e', 2);
}
function hubShopNear(c) {
  // fitting dais (Mabel stands on it)
  ell(c, 690, 376, 134, 12); fs(c, '#d8a070', 2.5);
  c.beginPath(); c.moveTo(556, 376); c.lineTo(556, 460); c.lineTo(824, 460); c.lineTo(824, 376); c.closePath(); fs(c, '#b0405a');
  c.save(); c.beginPath(); c.rect(556, 376, 268, 84); c.clip();
  c.strokeStyle = 'rgba(60,10,30,.3)'; c.lineWidth = 2; for (let x = 572; x < 824; x += 22) { c.beginPath(); c.moveTo(x, 384); c.quadraticCurveTo(x + 4, 420, x - 2, 460); c.stroke(); }
  c.restore();
  for (let x = 556, i = 0; x < 822; x += 19, i++) { c.beginPath(); c.moveTo(x, 384); c.lineTo(x + 19, 384); c.quadraticCurveTo(x + 9.5, 400, x, 384); c.fillStyle = i % 2 ? '#ffd25a' : '#ff8fb8'; c.fill(); c.strokeStyle = 'rgba(90,30,60,.5)'; c.lineWidth = 1; c.stroke(); }
  rr(c, 552, 376, 276, 8, 3); fs(c, '#e0b04e', 2);
  // cash register + tape measure + pincushion on the dais
  rr(c, 582, 334, 52, 38, 5); fs(c, '#c9a24a');
  rr(c, 588, 322, 40, 14, 3); fs(c, '#f3ead6', 2); hubText(c, '¢ 25', 608, 329.5, 9, '#2a2140');
  for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { circ(c, 592 + i * 10, 346 + r * 10, 3); fs(c, '#fff3e6', 1.2); }
  rr(c, 578, 368, 60, 6, 2); fs(c, '#8a6a3a', 1.5);
  circ(c, 790, 364, 9); fs(c, '#e8524a', 2); for (let i = 0; i < 5; i++) { c.strokeStyle = '#9aa3b8'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(786 + i * 2, 358); c.lineTo(784 + i * 3, 350); c.stroke(); circ(c, 784 + i * 3, 350, 1.5); c.fillStyle = hubSc(i); c.fill(); }
  c.strokeStyle = '#ffd25a'; c.lineWidth = 3; c.beginPath(); c.moveTo(740, 372); c.quadraticCurveTo(760, 360, 778, 372); c.stroke(); c.lineWidth = 1; c.strokeStyle = '#2a2140'; c.stroke();
}
function hubShopMannequins(c) {
  // mannequins on pedestals
  for (const [x, id] of [[300, 'wizard'], [420, 'skycaptain']]) {
    ell(c, x, 456, 30, 7); fs(c, '#c9a24a', 2); rr(c, x - 26, 448, 52, 9, 4); fs(c, '#e0b04e', 2);
    c.save(); c.translate(x, 450); c.scale(1.1, 1.1); drawAvatar(c, fullLook({ skin: '#e9e2cf', hair: 'bald', ...OUTFITS[id].look, eyes: 'sleepy', brows: false }), { t: 0, facing: 1 }); c.restore();
    c.strokeStyle = '#5a4a5a'; c.lineWidth = 1; c.beginPath(); c.moveTo(x + 18, 392); c.lineTo(x + 26, 410); c.stroke(); c.save(); c.translate(x + 26, 410); c.rotate(0.2); rr(c, -9, 0, 18, 12, 2); fs(c, '#fff8ea', 1.2); hubText(c, `${OUTFITS[id].price}`, 0, 6.5, 8, '#e8524a'); c.restore();
  }
}
function hubSc(i) { return ['#e8524a', '#ffd25a', '#62c6c9', '#4a7bd8', '#7a5ac8'][i % 5]; }
function hubShopFloor(c) {
  for (let i = 0, x = 0; x < 1010; i++) { const w = 90 + hash(i * 1.3) * 60; for (let r = 0; r < 6; r++) { const xx = x + (r % 2) * 40 - 40; c.fillStyle = shade('#a86a48', (hash(i * 7 + r) - 0.5) * 0.16); c.fillRect(xx, 460 + r * 14, w, 14); c.fillStyle = 'rgba(50,20,20,.4)'; c.fillRect(xx, 460 + r * 14, 1.5, 14); c.fillRect(xx, 473 + r * 14, w, 1.2); } x += w; }
  c.fillStyle = 'rgba(255,230,200,.35)'; c.fillRect(0, 460, 960, 2); c.fillStyle = '#4a2030'; c.fillRect(0, 459, 960, 1.5);
  ell(c, 470, 508, 300, 26); fs(c, '#62c6c9', 3);
  ell(c, 470, 508, 280, 20); fs(c, '#fff3e6', 2); ell(c, 470, 508, 262, 15); fs(c, '#b0405a', 2);
  c.fillStyle = '#ffd25a'; for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; c.save(); c.translate(470 + Math.cos(a) * 236, 508 + Math.sin(a) * 12); c.rotate(Math.PI / 4); c.fillRect(-3, -3, 6, 6); c.restore(); }
  ell(c, 470, 508, 90, 7); fs(c, '#62c6c9', 1.5);
}
function hubShopBack(c) {
  cachedArt(c, 'wall', 0, 0, 960, 462, hubShopWall);
  // wall clock
  c.save(); c.translate(255, 70);
  circ(c, 640, 92, 22); fs(c, '#fff8ea', 3); c.strokeStyle = '#c9a24a'; c.lineWidth = 3; circ(c, 640, 92, 22); c.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; c.fillStyle = '#2a2140'; circ(c, 640 + Math.cos(a) * 17, 92 + Math.sin(a) * 17, 1.3); c.fill(); }
  c.lineCap = 'round'; c.strokeStyle = '#2a2140'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(640, 92); c.lineTo(640 + Math.cos(T * 0.02 - 1.2) * 10, 92 + Math.sin(T * 0.02 - 1.2) * 10); c.stroke();
  c.lineWidth = 1.5; c.beginPath(); c.moveTo(640, 92); c.lineTo(640 + Math.cos(T * 0.25) * 15, 92 + Math.sin(T * 0.25) * 15); c.stroke();
  c.save(); c.translate(640, 116); c.rotate(Math.sin(T * 3) * 0.3); c.strokeStyle = '#c9a24a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 18); c.stroke(); circ(c, 0, 20, 4); fs(c, '#e0b04e', 1.2); c.restore();
  c.restore();
  // pendant lamps + warm pools of light
  for (const [x, k] of [[300, 0], [420, 1]]) {
    const sw = Math.sin(T * 0.8 + k) * 0.03;
    c.save(); c.translate(x, 0); c.rotate(sw);
    c.strokeStyle = '#3a3350'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 64); c.stroke();
    hubGlow(c, 0, 82, 70, '#ffd890', 0.45);
    c.beginPath(); c.moveTo(-18, 84); c.quadraticCurveTo(-14, 64, 0, 62); c.quadraticCurveTo(14, 64, 18, 84); c.closePath(); fs(c, '#62c6c9', 2);
    ell(c, 0, 86, 7, 4); c.fillStyle = '#fff6c8'; c.fill();
    c.restore();
    c.save(); c.globalCompositeOperation = 'screen'; const g = c.createLinearGradient(0, 86, 0, 460); g.addColorStop(0, 'rgba(255,220,150,.22)'); g.addColorStop(1, 'rgba(255,220,150,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x - 14, 86); c.lineTo(x + 14, 86); c.lineTo(x + 70, 460); c.lineTo(x - 70, 460); c.closePath(); c.fill(); c.restore();
  }
  // the shop cat, asleep on the cubby
  const br = Math.sin(T * 1.6) * 1.2;
  c.save(); c.translate(44, 142);
  ell(c, 0, -9 - br * 0.3, 22, 10 + br * 0.5); fs(c, '#f0f0f6', 2); ell(c, -6, -12 - br * 0.3, 9, 5); c.fillStyle = '#9aa0b8'; c.fill();
  circ(c, 18, -10, 8); fs(c, '#f0f0f6', 2);
  for (const ex of [13, 22]) { c.beginPath(); c.moveTo(ex - 3, -15); c.lineTo(ex, -22); c.lineTo(ex + 3, -15); c.closePath(); fs(c, '#f0f0f6', 1.5); }
  c.strokeStyle = INK; c.lineWidth = 1.2; c.beginPath(); c.arc(16, -10, 2, 0.2, Math.PI - 0.2); c.moveTo(23, -10); c.arc(21, -10, 2, 0.2, Math.PI - 0.2); c.stroke();
  c.strokeStyle = '#d8d8e4'; c.lineWidth = 4; c.beginPath(); c.moveTo(-20, -4); c.quadraticCurveTo(-28, 4 + Math.sin(T * 0.8) * 3, -14, 6); c.stroke();
  if (Math.sin(T * 0.7) > 0) { const p = (T * 0.6) % 1; hubText(c, 'z', 30 + p * 10, -26 - p * 20, 10 + p * 4, `rgba(80,60,120,${1 - p})`); }
  c.restore();
}
function hubShopFore(c) { cachedArt(c, 'fore', 0, 0, 960, 540, hubShopForeArt); }
function hubShopForeArt(c) {
  // velvet swags in the top corners
  for (const k of [0, 1]) {
    c.save(); if (k) { c.translate(960, 0); c.scale(-1, 1); } c.scale(0.8, 0.84);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(150, 0); c.quadraticCurveTo(90, 40, 30, 46); c.quadraticCurveTo(20, 120, 34, 210); c.lineTo(0, 216); c.closePath(); fs(c, '#8a2440', 3);
    c.strokeStyle = 'rgba(40,0,20,.35)'; c.lineWidth = 2; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(i * 30, 2); c.quadraticCurveTo(i * 20, 30, 10 + i * 4, 40 + i * 4); c.stroke(); }
    c.strokeStyle = '#e0b04e'; c.lineWidth = 3; c.beginPath(); c.moveTo(150, 2); c.quadraticCurveTo(90, 42, 30, 48); c.stroke();
    for (let i = 0; i < 8; i++) { c.fillStyle = '#e0b04e'; circ(c, 140 - i * 15, 8 + i * 5.6, 3); c.fill(); }
    rr(c, 20, 196, 22, 34, 8); fs(c, '#e0b04e', 2);
    c.restore();
  }
  // basket of yarn, bottom left
  c.fillStyle = 'rgba(30,10,30,.3)'; ell(c, 64, 544, 66, 10); c.fill();
  for (const [x, y, col] of [[34, 500, '#62c6c9'], [62, 492, '#ff8fb8'], [90, 502, '#ffd25a']]) { circ(c, x, y, 17); fs(c, col, 2.5); c.strokeStyle = shade(col, -0.25); c.lineWidth = 1.5; for (let i = -1; i <= 1; i++) { c.beginPath(); c.arc(x + i * 5, y, 13, -1, 1.2); c.stroke(); } }
  c.strokeStyle = '#c9a24a'; c.lineWidth = 3; c.beginPath(); c.moveTo(70, 470); c.lineTo(84, 500); c.moveTo(78, 468); c.lineTo(76, 500); c.stroke();
  c.beginPath(); c.moveTo(8, 506); c.lineTo(120, 506); c.lineTo(110, 556); c.lineTo(18, 556); c.closePath(); fs(c, '#c99a5a', 3);
  c.save(); c.clip(); c.strokeStyle = 'rgba(80,40,20,.5)'; c.lineWidth = 2; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(8 + i * 10, 506); c.lineTo(18 + i * 9, 556); c.stroke(); } for (let y = 516; y < 556; y += 10) { c.beginPath(); c.moveTo(0, y); c.lineTo(130, y); c.stroke(); } c.restore();
}
function hubShopFx(c) {
  c.save(); c.globalCompositeOperation = 'screen';
  const g = c.createLinearGradient(240, 110, 420, 470); g.addColorStop(0, 'rgba(255,240,200,.2)'); g.addColorStop(1, 'rgba(255,240,200,0)');
  c.fillStyle = g; c.beginPath(); c.moveTo(216, 120); c.lineTo(470, 120); c.lineTo(620, 470); c.lineTo(330, 470); c.closePath(); c.fill();
  c.restore();
  for (let i = 0; i < 22; i++) { const u = hash(i * 3.3), v = (hash(i * 7.1) + T * (0.02 + hash(i) * 0.03)) % 1, x = 230 + u * 240 + v * 150 + Math.sin(T + i) * 8, y = 130 + v * 330; c.fillStyle = `rgba(255,246,220,${0.5 * Math.sin(v * Math.PI)})`; circ(c, x, y, 1.2 + hash(i * 5) * 1.3); c.fill(); }
}

// ---------- map art ----------
function hubMapArt(c, t) {
  c.strokeStyle = `rgba(220,250,255,${0.5 + 0.2 * Math.sin(t * 2)})`; c.lineWidth = 2.5; ell(c, 0, 4, 120 + Math.sin(t * 2) * 3, 36); c.stroke();
  c.fillStyle = 'rgba(150,230,235,.5)'; ell(c, 0, 4, 116, 34); c.fill();
  ell(c, 0, 0, 108, 30); fs(c, '#f2d898');
  c.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + t * 0.3; circ(c, Math.cos(a) * 106, Math.sin(a) * 29 + 2, 2.5); c.fill(); }
  c.beginPath(); c.moveTo(-96, -4); c.bezierCurveTo(-90, -34, -40, -44, 0, -40); c.bezierCurveTo(40, -42, 92, -30, 94, -6); c.bezierCurveTo(60, 14, -60, 14, -96, -4); fs(c, '#78c060');
  c.fillStyle = '#93d276'; ell(c, -30, -30, 40, 8); c.fill();
  c.beginPath(); c.moveTo(-84, -18); c.quadraticCurveTo(-64, -62, -30, -40); c.closePath(); fs(c, '#6aae58', 2);
  // windmill on the hill
  c.fillStyle = '#efe6d6'; c.beginPath(); c.moveTo(-70, -38); c.lineTo(-66, -60); c.lineTo(-58, -60); c.lineTo(-54, -38); c.fill(); c.strokeStyle = INK; c.lineWidth = 1.5; c.stroke();
  c.save(); c.translate(-62, -60); c.rotate(t); c.strokeStyle = '#5a4a3a'; c.lineWidth = 2; for (let i = 0; i < 4; i++) { c.rotate(TAU / 4); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -14); c.stroke(); c.fillStyle = '#fff6e0'; c.fillRect(0.5, -14, 4, 10); } c.restore();
  // pier
  rr(c, 40, 6, 56, 6, 2); fs(c, '#c98a5a', 1.5); for (const x of [46, 62, 78, 92]) { c.fillStyle = '#7a4527'; c.fillRect(x, 12, 3, 8); }
  // town
  const hs = [[-56, -14, 26, 20, '#ffcf9a', '#4a7bd8'], [-26, -18, 30, 26, '#cfe5dc', '#3f6fae'], [6, -14, 24, 20, '#f8d6e4', '#e77fa8'], [30, -10, 22, 18, '#f6dc9c', '#4fb06a'], [-6, -4, 20, 14, '#dccbef', '#7a5ac8']];
  for (const [x, y, w, h, wc, rc] of hs) { rr(c, x, y - h, w, h, 2); fs(c, wc, 2); c.beginPath(); c.moveTo(x - 4, y - h + 2); c.lineTo(x + w / 2, y - h - w * 0.45); c.lineTo(x + w + 4, y - h + 2); c.closePath(); fs(c, rc, 2); c.fillStyle = 'rgba(70,100,140,.7)'; c.fillRect(x + w / 2 - 3, y - h + 6, 6, 6); }
  for (const [x, y] of [[-80, -14], [56, -20], [-44, -2]]) { circ(c, x, y - 8, 9); fs(c, '#4f9e52', 2); c.fillStyle = '#7cc46a'; circ(c, x - 3, y - 11, 4); c.fill(); }
  // lighthouse with a sweeping beam
  const lx = 76, ly = -16;
  c.save(); c.translate(lx, ly - 46); const a = Math.sin(t * 1.2) * 0.9; c.rotate(a); const g = c.createLinearGradient(0, 0, 90, 0); g.addColorStop(0, 'rgba(255,240,170,.55)'); g.addColorStop(1, 'rgba(255,240,170,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.lineTo(90, -14); c.lineTo(90, 14); c.closePath(); c.fill(); c.restore();
  c.beginPath(); c.moveTo(lx - 9, ly); c.lineTo(lx - 6, ly - 44); c.lineTo(lx + 6, ly - 44); c.lineTo(lx + 9, ly); c.closePath(); fs(c, '#fff', 2);
  c.save(); c.beginPath(); c.moveTo(lx - 9, ly); c.lineTo(lx - 6, ly - 44); c.lineTo(lx + 6, ly - 44); c.lineTo(lx + 9, ly); c.closePath(); c.clip(); c.fillStyle = '#e8524a'; c.fillRect(lx - 10, ly - 14, 20, 8); c.fillRect(lx - 10, ly - 32, 20, 8); c.restore();
  rr(c, lx - 8, ly - 50, 16, 7, 2); fs(c, '#fff3a0', 1.5); c.beginPath(); c.moveTo(lx - 9, ly - 50); c.lineTo(lx, ly - 58); c.lineTo(lx + 9, ly - 50); c.closePath(); fs(c, '#e8524a', 1.5);
  // flag on the post office
  c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-11, -56); c.lineTo(-11, -72); c.stroke(); c.beginPath(); c.moveTo(-11, -72); c.lineTo(2, -69 + Math.sin(t * 5) * 2); c.lineTo(-11, -65); c.closePath(); c.fillStyle = '#e8524a'; c.fill();
}

// ---------- intro comic ----------
function hubComicRoom(c, t, w, h) {
  c.fillStyle = vgrad(c, 0, h, ['#ffd9b0', '#f6b98e']); c.fillRect(0, 0, w, h);
  c.fillStyle = 'rgba(255,255,255,.18)'; for (let x = 0; x < w; x += 28) c.fillRect(x, 0, 14, h);
  c.fillStyle = '#a86a48'; c.fillRect(0, h - 26, w, 26); c.fillStyle = 'rgba(60,20,20,.3)'; for (let x = 0; x < w; x += 46) c.fillRect(x, h - 26, 1.5, 26);
  // window with the harbor outside
  rr(c, 14, 22, 156, 164, 6); fs(c, '#fff3e6', 4);
  c.save(); rr(c, 24, 32, 136, 144, 3); c.clip();
  c.fillStyle = vgrad(c, 32, 176, ['#ffb88a', '#ffe0b0', '#bfe4f6']); c.fillRect(24, 32, 136, 144);
  c.fillStyle = '#fff2c4'; circ(c, 120, 120, 18); c.fill(); hubGlow(c, 120, 120, 50, '#fff2c4', 0.6);
  c.fillStyle = '#a9c8dc'; c.beginPath(); c.moveTo(24, 140); c.quadraticCurveTo(60, 112, 100, 140); c.fill();
  c.fillStyle = vgrad(c, 138, 176, ['#7cc8e8', '#3a96c8']); c.fillRect(24, 138, 136, 40);
  c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.5; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(30 + i * 28 + Math.sin(t * 2 + i) * 4, 150 + (i % 2) * 10); c.lineTo(44 + i * 28 + Math.sin(t * 2 + i) * 4, 150 + (i % 2) * 10); c.stroke(); }
  c.restore();
  c.strokeStyle = '#fff3e6'; c.lineWidth = 6; c.beginPath(); c.moveTo(92, 32); c.lineTo(92, 176); c.moveTo(24, 104); c.lineTo(160, 104); c.stroke();
  rr(c, 6, 180, 172, 12, 3); fs(c, '#fff3e6', 3);
  // curtain + potted plant on the sill
  c.beginPath(); c.moveTo(4, 14); c.quadraticCurveTo(40, 80, 20, 186); c.lineTo(4, 186); c.closePath(); fs(c, '#62c6c9', 2.5);
  c.beginPath(); c.moveTo(150, 166); c.lineTo(146, 180); c.lineTo(170, 180); c.lineTo(166, 166); c.closePath(); fs(c, '#c8714a', 2);
  for (let i = 0; i < 5; i++) { c.save(); c.translate(158, 166); c.rotate(-0.9 + i * 0.45); ell(c, 0, -10, 4, 10); fs(c, '#4f9e52', 1.5); c.restore(); }
  // the gull lands, letter tied on
  c.save(); c.translate(84 + Math.sin(t * 6) * 1, 168 + Math.sin(t * 6) * 2); c.scale(1.25, 1.25); drawGull(c, t); c.restore();
  c.save(); c.translate(104, 170); c.rotate(-0.12); rr(c, -2, -8, 28, 18, 3); fs(c, '#fff8ea', 2); c.strokeStyle = '#8a7a6a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-2, -8); c.lineTo(12, 2); c.lineTo(26, -8); c.stroke(); circ(c, 12, 3, 3); fs(c, '#e8524a', 1); c.restore();
  panelSfx(c, 'flap flap', 60, 40, 15);
  panelPlayer(c, 232, 226, 1.6, { facing: -1, mood: 'wow' });
}
function hubComicLetter(c, t, w, h) {
  c.fillStyle = '#8a5a3a'; c.fillRect(0, 0, w, h);
  hubPlanksH(c, 0, 0, w, h, '#9a6a42', 38, 5);
  hubGlow(c, 252, 40, 120, '#ffcf70', 0.45 + Math.sin(t * 9) * 0.04);
  // candle
  rr(c, 244, 44, 16, 40, 3); fs(c, '#fff3e0', 2); ell(c, 252, 86, 20, 6); fs(c, '#c9a24a', 2);
  c.beginPath(); c.moveTo(252, 22 + Math.sin(t * 11) * 1.5); c.quadraticCurveTo(260, 36, 252, 44); c.quadraticCurveTo(244, 36, 252, 22 + Math.sin(t * 11) * 1.5); c.fillStyle = '#ffd25a'; c.fill(); c.fillStyle = '#fff6c8'; ell(c, 252, 37, 2.5, 4); c.fill();
  // compass + ink
  circ(c, 40, 196, 22); fs(c, '#c9a24a', 2.5); circ(c, 40, 196, 16); fs(c, '#fff8ea', 1.5); c.save(); c.translate(40, 196); c.rotate(Math.sin(t * 1.5) * 0.3); c.beginPath(); c.moveTo(0, -13); c.lineTo(4, 0); c.lineTo(0, 13); c.lineTo(-4, 0); c.closePath(); c.fillStyle = '#e8524a'; c.fill(); c.restore();
  rr(c, 256, 170, 26, 28, 6); fs(c, '#2a2140', 2.5); c.save(); c.translate(270, 170); c.rotate(0.5); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(8, -40, 26, -66); c.quadraticCurveTo(10, -36, 0, 0); fs(c, '#fff3e6', 1.5); c.restore();
  // the letter
  c.save(); c.translate(w / 2 - 14, h / 2 + 8); c.rotate(-0.06);
  c.fillStyle = 'rgba(30,10,10,.3)'; rr(c, -104, -70, 220, 150, 6); c.fill();
  rr(c, -110, -76, 214, 148, 4); fs(c, '#fff8ea', 3);
  c.strokeStyle = 'rgba(120,160,200,.35)'; c.lineWidth = 1; for (let y = -50; y < 64; y += 16) { c.beginPath(); c.moveTo(-98, y + 6); c.lineTo(92, y + 6); c.stroke(); }
  c.fillStyle = '#2a3a6a'; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.font = `700 12px ${HUB_FONT}`;
  const lines = ['Dear Traveler,', 'The islands are in trouble!', 'Come quick, and bring', 'the Kitefish.'];
  lines.forEach((s, i) => c.fillText(s, -96, -38 + i * 16 + 4));
  c.font = `700 12px ${HUB_FONT}`; c.fillText('— Captain Wren', -64, 50);
  c.translate(80, 28); c.rotate(0.3); circ(c, 0, 0, 18); fs(c, '#d8443c', 2.5); c.beginPath(); c.moveTo(0, -9); c.lineTo(7, 0); c.lineTo(0, 10); c.lineTo(-7, 0); c.closePath(); fs(c, '#ff8a7a', 1.5);
  c.restore();
}
function hubComicFly(c, t, w, h) {
  c.fillStyle = vgrad(c, 0, h, ['#6cc0ec', '#b8e2f8', '#ffe6c4']); c.fillRect(0, 0, w, h);
  hubGlow(c, 260, 40, 110, '#fff2cc', 0.8); c.fillStyle = '#fffbe8'; circ(c, 260, 40, 22); c.fill();
  c.fillStyle = vgrad(c, 170, h, ['#7cc8e8', '#3a96c8']); c.fillRect(0, 176, w, h - 176);
  c.fillStyle = '#a9c8dc'; c.beginPath(); c.ellipse(60, 178, 70, 14, 0, Math.PI, 0); c.fill(); c.beginPath(); c.ellipse(250, 178, 50, 10, 0, Math.PI, 0); c.fill();
  // tiny harbor town receding below
  c.fillStyle = '#f2d898'; ell(c, 70, 200, 46, 9); c.fill(); c.fillStyle = '#78c060'; ell(c, 70, 196, 36, 7); c.fill();
  for (let i = 0; i < 4; i++) { c.fillStyle = ['#ffcf9a', '#cfe5dc', '#f8d6e4', '#f6dc9c'][i]; c.fillRect(48 + i * 11, 186, 8, 7); c.fillStyle = ['#4a7bd8', '#3f6fae', '#e77fa8', '#4fb06a'][i]; c.beginPath(); c.moveTo(47 + i * 11, 186); c.lineTo(52 + i * 11, 181); c.lineTo(57 + i * 11, 186); c.fill(); }
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.5; for (let i = 0; i < 8; i++) { const x = ((i * 50 - t * 30) % 330 + 330) % 330 - 15; c.beginPath(); c.moveTo(x, 210 + (i % 3) * 7); c.lineTo(x + 14, 210 + (i % 3) * 7); c.stroke(); }
  for (let i = 0; i < 3; i++) { const x = ((i * 150 - t * 60) % 450 + 450) % 450 - 100; c.save(); c.translate(x, 50 + i * 48); hubComicCloud(c, i); c.restore(); }
  // speed lines
  c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2; for (let i = 0; i < 6; i++) { const y = 90 + i * 16, x = 30 + ((t * 200 + i * 37) % 60); c.beginPath(); c.moveTo(x, y); c.lineTo(x + 30 + i * 4, y); c.stroke(); }
  c.save(); c.translate(170, 168 + Math.sin(t * 2) * 6); drawKitefish(c, t, 0.75); c.restore();
  panelPlayer(c, 172, 156 + Math.sin(t * 2) * 6, 0.6, { facing: 1, mood: 'happy' });
  for (let i = 0; i < 2; i++) { c.save(); c.translate(250 - i * 40 + Math.sin(t + i) * 6, 110 + i * 20); c.scale(0.5, 0.5); drawGull(c, t + i * 2); c.restore(); }
  panelSfx(c, 'WHOOSH!', 222, 46, 30);
}
function hubComicCloud(c, i) { hubCloudArt(c, i + 11, 120 + i * 30); }


// ---------- Kitefish Dock ----------
SCENES.hub_dock = {
  id: 'hub_dock', island: 'hub', name: 'Kitefish Dock', w: 1700, h: 540, ground: 'dock',
  grounds: [[0, 1700, 460]],
  exits: { right: { to: 'hub_main', spawn: { x: 40, y: 460 } } },
  bg: hubSky,
  plats: [{ x: 1080, y: 250, w: 200, s: 'wood' }],
  crates: [{ id: 'c1', x: 860, y: 460, w: 64, h: 64, label: 'FRAGILE?', draw: (c, cr) => { c.save(); c.translate(Math.round(cr.x), Math.round(cr.y)); cachedArt(c, 'crate', -cr.w / 2 - 4, -cr.h - 4, cr.w + 8, cr.h + 8, (cc) => hubCrateBox(cc, -cr.w / 2, 0, cr.w, cr.h, '#c68b52', cr.label)); c.restore(); } }],
  back(c) { hubDockBack(c); },
  mid(c) { hubChunks(c, 'deck', 0, 1700, 456, 76, hubDeckArt, 850); },
  fore(c) { hubDockFore(c); },
  fx(c) { hubLightFx(c, 16, '255,246,214'); },
  actors: [
    { name: 'The Kitefish', x: 200, y: 420, w: 210, h: 200, hint: 'Fly the Kitefish', draw: (c, t) => drawKitefish(c, t, 0.95), talk() {
      if (!F('hub_met_wren')) { say([['Captain Wren', 'Hold your horses, sky-sailor! Come say hello before you fly off!']]); return; }
      openMap(true);
    } },
    { name: 'Captain Wren', x: 560, y: 460, look: HUBLOOK.wren, voice: 0.8, talk() {
      if (!F('hub_met_wren')) {
        let ticket = false;
        say([
          ['Captain Wren', 'You made it! Look past the lighthouse. See those three red specks?'],
          ['Captain Wren', 'Those are the night ferry’s pilots. They followed a brand-new chart straight into a storm.'],
          ['Captain Wren', 'Here’s the funny part. Their ticket says Pier Six. Count the piers on Quill’s map. Five.'],
          { choices: [
            ['Where else are we needed?', [['Captain Wren', 'Tidewhistle Cove. The tide went out three days ago. Forty festival guests are still out there sharing one pie.']]],
            ['Let me see that ticket.', [() => { ticket = true; }, ['Captain Wren', 'Plot the route. If you find the pier, meet me in Sky Rally on the map.']]],
            ['How do I get around?', [
              ['Captain Wren', 'Tap where you want to walk. Tap above your head to jump. Tap a person to talk.'],
              ['Captain Wren', 'Push that crate up to the net shed. I hid some coins on the shelf. Practice money.'],
              ['Captain Wren', 'The Kitefish can fly you to any clear island. I’d start with Tidewhistle Cove.'],
            ]],
          ] },
          ['Captain Wren', 'I’ll leave the chart under Stories in your Journal. Marlo and the kids at the Gull’s Nest know the flags.'],
          ...(F('hub_glider_seen') ? [['Captain Wren', 'One more thing. That swirl we saw on the glider? Look for it on the statue up on Kestrel Hill.']] : []),
          () => { setF('hub_met_wren'); addCoins(20); toast('Captain Wren gave you 20 coins'); },
        ], () => { if (ticket) openPuzzle(harborChart()); });
        return;
      }
      say([['Captain Wren', rnd(['Islands won’t save themselves! Well. Some might. Most won’t.', 'Stuck? Check your Journal. It tracks what you’re up to on each island.', 'Coins hide in high places and behind things. Look up!', 'Mabel’s shop in town has outfits. You can also copy what people are wearing while you talk to them.'])]]);
    } },
  ],
  pickups: [
    { key: 'hub_c1', coin: 5, x: 1110, y: 215 }, { key: 'hub_c2', coin: 5, x: 1150, y: 215 }, { key: 'hub_c3', coin: 5, x: 1190, y: 215 }, { key: 'hub_c4', coin: 5, x: 1230, y: 215 },
    { key: 'secret_hub_letter', item: 'letter', secret: true, x: 1660, y: 430, hidden: true },
  ],
  zones: [{ x1: 420, x2: 520, once: 'wren', enter: () => { if (!F('hub_met_wren')) interact(SCENES.hub_dock.actors[1]); } }],
};

// ---------- Main Street ----------
SCENES.hub_main = {
  id: 'hub_main', island: 'hub', name: 'Main Street', w: 2500, h: 540, ground: 'cobble',
  grounds: [[0, 2500, 460]],
  exits: { left: { to: 'hub_dock', spawn: { x: 1660, y: 460 } }, right: { to: 'hub_main', cond: () => false, msg: 'The hill road is closed for repairs. (More to come!)' } },
  bg: hubSky,
  plats: [
    { x: 700, y: 330, w: 300, s: 'awning', col: '#ff8fb8', draw: (c, p) => cachedArt(c, 'awning', p.x - 4, p.y - 4, p.w + 8, 50, (cc) => hubAwningPlat(cc, p)) },
    { x: 196, y: 228, w: 288, s: 'wood', draw: () => { } },   // post office roof ledge
    { x: 140, y: 340, w: 70, s: 'wood', draw: (c, p) => cachedArt(c, 'ledge', p.x - 10, p.y - 30, p.w + 20, 466 - p.y + 30, (cc) => hubLedgePlat(cc, p)) },
  ],
  back(c) { hubMainBack(c); },   // Post Office: exactly 3 windows; exactly 2 lamp posts (lockbox clue)
  mid(c) { hubChunks(c, 'street', 0, 2500, 456, 86, hubStreetArt, 625); },
  front(c) { hubKite(c); },
  fore(c) { hubMainFore(c); },
  fx(c) { hubLightFx(c, 10, '255,246,214'); hubPetals(c); },
  actors: [
    { name: 'Bits & Bobbins', door: 'hub_shop', spawn: { x: 130, y: 460 }, x: 850, y: 460, w: 70, h: 110 },
    { name: 'Notice Board', x: 1195, y: 460, w: 160, h: 140, hint: 'Look at: Notice Board', talk() {
      say([{ choices: [
        ['Read the Harbor Gazette', [() => openNote({ title: 'The Driftwind Harbor Gazette', style: 'poster', text: '*TIDE TROUBLE IN TIDEWHISTLE COVE!* Boats stuck in mud as town clock stops dead at noon.\n*GLOWMOSS GOES DARK.* Jungle residents report “a deeply un-glowy situation.”\n*BLIZZARD ON FROSTGEAR PEAK* enters its third week. Yeti declines to comment.\n*NEW ISLAND SIGHTED?* Fishermen report strange lights in the northern fog.' })]],
        ['Read the postcard', [() => openNote({ title: 'A postcard pinned to the board', style: 'letter', text: 'Gully — I locked the spare coin box on the board. The code is easy if you just look around:\nFirst, the windows on the Post Office.\nSecond, the lamp posts on Main Street.\nThird, the boats moored in the harbor.\n— Wren' })]],
        ['Try the little lockbox', [() => openPuzzle(lockboxPuzzle())]],
        ['Never mind', []],
      ] }]);
    } },
    { name: 'Postmaster Gully', x: 520, y: 460, look: HUBLOOK.gully, voice: 0.85, use(id) {
      if (id === 'letter') { take('letter'); say([['Postmaster Gully', 'My letter! Soggy, but readable. Tidewhistle Cove needs help, eh? Thank you!', { mood: 'happy' }], () => { addCoins(15, this.x, this.y - 100); setF('hub_letter_given'); }]); return true; }
      return false;
    }, talk() {
      if (has('letter')) { say([['Postmaster Gully', 'Is that a letter? Hand it over! Use it on me from your Backpack.']]); return; }
      say([['Postmaster Gully', F('hub_letter_given') ? 'All mail delivered! A rare and beautiful day.' : 'A letter for me washed off the mail boat. If you see one floating around the dock, I’d be grateful.'], ['Postmaster Gully', 'Fun fact: our Post Office has exactly as many windows as it needs. No more, no less.']]);
    } },
    { name: 'Old Pim', x: 1700, y: 460, look: HUBLOOK.pim, voice: 0.7, use(id) {
      if (id === 'pimkey') {
        take('pimkey');
        say([['Old Pim', 'My key! My lucky key! I’d know that clover anywhere!', { mood: 'happy' }],
          ['Old Pim', 'Here, I keep a curio cabinet full of odd clothes. Take this outfit. It suits a collector of lost things.'],
          () => { setF('hub_pim_done'); if (!S.owned.includes('curio')) S.owned.push('curio'); addCoins(30, this.x, this.y - 100); saveGame(); toast('New outfit in your closet: Curio Collector'); }]);
        return true;
      }
      if (id === 'magstring') { say([['Old Pim', 'Clever! But don’t fish ME. Fish the well.']]); return true; }
      return false;
    }, talk() {
      if (F('hub_pim_done')) { say([['Old Pim', 'Lucky key, lucky day. Mind the well, it’s hungry.']]); return; }
      if (has('pimkey')) { say([['Old Pim', 'Is that… my key? Give it here, please!']]); return; }
      say([
        ['Old Pim', 'Oh, dear. Oh, deary dear.', { mood: 'sad' }],
        { choices: [
          ['What’s wrong?', [['Old Pim', 'I dropped my lucky key down the well. It’s iron, with a clover on it. Too deep to reach.', { mood: 'sad' }], ['Old Pim', 'If only I had something to grab it with. Something… sticky. For iron.'], () => setF('hub_pim_asked')]],
          ['Nice beard!', [['Old Pim', 'Thank you. I grew it myself.', { mood: 'happy' }]]],
        ] },
      ]);
    } },
    { name: 'The Well', x: 1580, y: 452, w: 140, h: 160, use(id) {
      if (id === 'magstring') {
        if (S.collected.hub_well) { say([[null, 'You lower the magnet again. Nothing but water this time.']]); return true; }
        S.collected.hub_well = true; saveGame();
        say([[null, 'You lower the magnet into the dark… down… down… CLINK.'], { wait: 0.6 }, () => { give('pimkey'); addCoins(10, 1580, 380); sfx('splash'); }, [null, 'Up comes an old iron key with a clover on it, plus a few stuck coins.']]);
        return true;
      }
      if (id === 'magnet' || id === 'string') { say([['me', id === 'magnet' ? 'If only I could lower this down there…' : 'String alone won’t grab anything.']]); return true; }
      return false;
    }, talk() { say([[null, 'A deep stone well. Way down at the bottom, something glints.'], ['me', 'Too far down to reach by hand.']]); } },
    { name: 'Juno', x: 2050, y: 460, look: HUBLOOK.juno, voice: 1.35, talk() {
      if (has('string') || has('magstring') || F('hub_pim_done')) { say([['Juno', 'Wheee! My kite’s the highest in the harbor!', { mood: 'happy' }]]); return; }
      say([
        ['Juno', 'Look at my kite! It’s a dragon. A small one. Shh, it’s shy.'],
        { choices: [
          ['Can I borrow some string?', [['Juno', 'I have a spare spool! But it’s my BEST spool.'], { choices: [
            ['I’ll trade you 5 coins for it.', [() => { if ((S.coins || 0) >= 5) { S.coins -= 5; updateHud(); give('string'); say([['Juno', 'Deal! Pleasure doing business!', { mood: 'happy' }]]); } else say([['Juno', 'You don’t have 5 coins! There are some on the net shed at the dock.']]); }]],
            // she only hears about Pim's key from a player who has heard about it too
            F('hub_pim_asked') ? ['Please? It’s for Old Pim.', [['Juno', 'For Old Pim? He gave me this kite! Take it, take it.', { mood: 'happy' }], () => give('string')]]
              : ['Please? I’ll bring it back.', [['Juno', 'Hmm. You do have an honest face. Okay! But my dragon is watching you.', { mood: 'happy' }], () => give('string')]],
          ] }]],
          ['Cool dragon.', [['Juno', 'Thanks! His name is Kevin.']]],
        ] },
      ]);
    } },
    { name: 'Dot', x: 1000, y: 460, look: HUBLOOK.dot, voice: 1.3, wander: [940, 1080, 50], talk() {
      say([['Dot', rnd(['I heard there’s gold hidden on the Post Office roof. Not that I checked. I can’t jump that high.', 'Did you know you can copy people’s outfits while they’re talking? Mine’s very copyable.', 'The fog up north is glowing again. Spooky!'])]]);
    } },
  ],
  pickups: [
    { key: 'secret_hub_roof', coin: 25, secret: true, x: 430, y: 196 },
    { key: 'hub_m1', coin: 5, x: 760, y: 296 }, { key: 'hub_m2', coin: 5, x: 850, y: 296 }, { key: 'hub_m3', coin: 5, x: 940, y: 296 },
  ],
};
function lockboxPuzzle() {
  return {
    title: 'A little brass lockbox', w: 560, h: 340, solvedFlag: 'hub_lockbox', already: 'The lockbox is open and empty now.',
    hint: 'Click the arrows to turn each dial. The postcard on the board has the clue.',
    init: () => ({ d: [0, 0, 0] }),
    draw(c, st, t) {
      c.fillStyle = vgrad(c, 0, 340, ['#5a3a2a', '#3a2420']); c.fillRect(0, 0, 560, 340);
      rr(c, 80, 60, 400, 220, 22); fs(c, '#e0b04e', 4); rr(c, 100, 80, 360, 180, 14); fs(c, '#c99a3a', 2);
      for (let i = 0; i < 3; i++) {
        const x = 140 + i * 110;
        rr(c, x, 120, 80, 100, 10); fs(c, '#fff8ea', 3);
        c.fillStyle = INK; c.font = '800 54px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(st.d[i]), x + 40, 172);
        c.beginPath(); c.moveTo(x + 40, 92); c.lineTo(x + 58, 112); c.lineTo(x + 22, 112); c.closePath(); fs(c, '#fff6e0', 3);
        c.beginPath(); c.moveTo(x + 40, 248); c.lineTo(x + 58, 228); c.lineTo(x + 22, 228); c.closePath(); fs(c, '#fff6e0', 3);
      }
    },
    click(x, y, st) {
      for (let i = 0; i < 3; i++) { const bx = 140 + i * 110; if (x > bx && x < bx + 80) { if (y > 84 && y < 118) { st.d[i] = (st.d[i] + 1) % 10; sfx('click'); } if (y > 222 && y < 256) { st.d[i] = (st.d[i] + 9) % 10; sfx('click'); } } }
    },
    check: (st) => st.d.join('') === '325',
    onSolve() { say([[null, 'Click! The lockbox pops open. Inside: a pile of coins and a tiny golden kite.'], () => { addCoins(40, P.x, P.y - 120); S.collected.secret_hub_charm = true; saveGame(); give('charm'); sfx('secret'); toast(`Secret found! ${Object.keys(S.collected).filter((k) => k.startsWith('secret_hub')).length} of ${ISLANDS.hub.secrets} in the harbor`); }]); },
  };
}

// ---------- Shop interior ----------
SCENES.hub_shop = {
  id: 'hub_shop', island: 'hub', name: 'Bits & Bobbins', w: 960, h: 540, ground: 'carpet',
  grounds: [[0, 960, 460]],
  plats: [{ x: 520, y: 330, w: 150, s: 'shelf' }, { x: 700, y: 230, w: 150, s: 'shelf' }],
  bg(c) { c.fillStyle = '#3a2a3a'; c.fillRect(0, 0, W, H); },
  back(c) { hubShopBack(c); cachedArt(c, 'near', 540, 300, 300, 162, hubShopNear); cachedArt(c, 'mannequins', 250, 280, 220, 182, (cc) => hubShopMannequins(cc)); },
  mid(c) { cachedArt(c, 'floor', 0, 456, 960, 90, hubShopFloor); },
  fore(c) { hubShopFore(c); },
  fx(c) { hubShopFx(c); },
  actors: [
    { name: 'Exit', door: 'hub_main', spawn: { x: 850, y: 460 }, x: 130, y: 460, w: 70, h: 100 },
    { name: 'Mabel', x: 690, y: 380, look: HUBLOOK.mabel, voice: 1.15, talk() {
      say([
        ['Mabel', F('hub_shop_hi') ? 'Back again, darling? Let’s find you something fabulous.' : 'Welcome to Bits & Bobbins! Every outfit hand-stitched by yours truly.', { mood: 'happy' }],
        () => setF('hub_shop_hi'),
        { choices: [
          ['Show me the outfits.', [() => openShop(SHOP_STOCK, 'Bits & Bobbins')]],
          ['Any tips?', [['Mabel', 'Island heroes often get a special outfit as thanks. And coins hide in the oddest places, like on top of my shelves.']]],
          ['Just browsing.', [['Mabel', 'Browse away, darling!']]],
        ] },
      ]);
    } },
    { name: 'Mirror', x: 895, y: 420, w: 80, h: 180, hint: 'Look in the mirror', talk() { openCloset(); } },
  ],
  pickups: [
    { key: 'hub_magnet', item: 'magnet', x: 790, y: 190 },
    { key: 'secret_hub_shelf', coin: 20, secret: true, x: 560, y: 120, hidden: false },
  ],
};
// extra ledge for the shelf secret
SCENES.hub_shop.plats.push({ x: 500, y: 140, w: 110, s: 'shelf' });

// ============================================================
// 3D dioramas (three.js; see src/ART3D.md). Every 2D painter above stays as the no-WebGL fallback.
// Clues kept exact here: Post Office front = 3 windows, Main Street = 2 lamp posts, dock = 5 moored boats.
// ============================================================
function hub3on() { return typeof r3Active === 'function' && r3Active(); }
function hubShape3(T3, pts) { const s = new T3.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, -y) : s.moveTo(x, -y))); return s; }
// an outline (game coords, y down) extruded d deep and centred on z, with optional holes
function hubSolid3(K, o) {
  const T3 = K.T, s = hubShape3(T3, o.pts);
  for (const h of o.holes || []) { const p = new T3.Path(); h.forEach(([x, y], i) => (i ? p.lineTo(x, -y) : p.moveTo(x, -y))); s.holes.push(p); }
  const d = o.d || 10, g = new T3.ExtrudeGeometry(s, { depth: d, bevelEnabled: !!o.bevel, bevelSize: o.bevel || 0, bevelThickness: o.bevel || 0, bevelSegments: 2, curveSegments: 6 });
  g.translate(0, 0, -d / 2);
  if (o.tex) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / (o.tile || 128), uv.getY(i) / (o.tile || 128)); }
  const m = new T3.Mesh(g, o.mat || M3.std(o.col || '#cccccc', { rough: o.rough, metal: o.metal, glow: o.glow, tex: o.tex, side: o.side }));
  m.position.set(o.x || 0, -(o.y || 0), o.z || 0); m.castShadow = o.cast ?? true; m.receiveShadow = o.recv ?? true;
  if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
  return K.add(m, { parent: o.parent, dynamic: o.dynamic, when: o.when });
}
// arch outline, base at y 0, top at y -h, centred on x 0
function hubArchPts(w, h, n = 14) {
  const r = w / 2, pts = [[-r, 0], [-r, -(h - r)]];
  for (let i = 1; i < n; i++) { const a = Math.PI - (i / n) * Math.PI; pts.push([Math.cos(a) * r, -(h - r) - Math.sin(a) * r]); }
  pts.push([r, -(h - r)], [r, 0]); return pts;
}
function hubOff3(pts, dx, dy) { return pts.map(([x, y]) => [x + dx, y + dy]); }
// crisp text on a transparent (or coloured) plate. x,y = centre
function hubText3(K, o) {
  return K.picture({ parent: o.parent, x: o.x, y: o.y, z: o.z || 0, w: o.w, h: o.h, res: o.res || 3, alpha: !o.bg, glow: o.glow, rx: o.rx, ry: o.ry, rz: o.rz, when: o.when,
    key: 'hub3t|' + o.text + '|' + o.w + 'x' + o.h + '|' + (o.ink || '') + (o.bg || '') + (o.size || '') + (o.outline || ''),
    draw(c, w, h) {
      if (o.bg) { c.fillStyle = o.bg; c.fillRect(0, 0, w, h); }
      let fz = o.size || h * 0.66; c.font = `800 ${fz}px ${HUB_FONT}`; const tw = c.measureText(o.text).width + (o.outline ? (o.ow || 3) : 0); if (tw > w * 0.94) { fz *= w * 0.94 / tw; c.font = `800 ${fz}px ${HUB_FONT}`; } c.textAlign = 'center'; c.textBaseline = 'middle';
      if (o.outline) { c.lineJoin = 'round'; c.lineWidth = o.ow || 3; c.strokeStyle = o.outline; c.strokeText(o.text, w / 2, h / 2 + 1); }
      c.fillStyle = o.ink || '#3a2414'; c.fillText(o.text, w / 2, h / 2 + 1);
    } });
}
// a painted sign board with a rim. x,y = centre, z = board centre
function hubBoard3(K, o) {
  const d = o.d || 6;
  if (o.rim) K.box({ parent: o.parent, x: o.x, y: o.y + o.h / 2 + 3, z: o.z - 1, w: o.w + 6, h: o.h + 6, d, col: o.rim, r: Math.min(5, o.h / 4) });
  K.box({ parent: o.parent, x: o.x, y: o.y + o.h / 2, z: o.z, w: o.w, h: o.h, d, col: o.col || '#fff3d6', r: Math.min(4, o.h / 4), tex: o.tex, tile: 90 });
  hubText3(K, { parent: o.parent, text: o.text, x: o.x, y: o.y, z: o.z + d / 2 + 0.6, w: o.w - 8, h: o.h - 4, ink: o.ink, size: o.size, outline: o.outline });
}
const HUB3_FLOWERS = ['#ff6f7d', '#ffd25a', '#ffffff', '#b98aff', '#ff9ad5', '#ff8a4a'];
// a strip of leafy clumps dotted with flowers along x1..x2 at ground y
function hubFlowers3(K, x1, x2, y, z, o = {}) {
  const n = Math.max(2, Math.round((x2 - x1) / (o.gap || 14))), cols = o.cols || HUB3_FLOWERS;
  for (let i = 0; i < n; i++) {
    const x = x1 + (i + 0.5) * (x2 - x1) / n, zz = z + (M3.hsh(i * 3.1 + x1) - 0.5) * (o.dz || 16), s = o.s || 1;
    K.sphere({ parent: o.parent, x, y: y - 6 * s, z: zz, r: 9 * s, sy: 0.75, col: i % 2 ? '#4f9e52' : '#3f8a4f', ico: 1, flat: true });
    if (M3.hsh(i * 7.7 + x1) > 0.25) K.sphere({ parent: o.parent, x: x + 2, y: y - 14 * s, z: zz + 5 * s, r: 4.2 * s, col: cols[(i + (o.seed || 0)) % cols.length], ico: 1 });
  }
}
function hubFlowerBox3(K, x, y, z, w, o = {}) { // x centre, y = box bottom, front face at z
  K.box({ parent: o.parent, x, y, z: z + 7, w, h: 11, d: 14, col: o.col || '#8a5a3a', tex: 'planks', tile: 40, r: 2 });
  hubFlowers3(K, x - w / 2 + 2, x + w / 2 - 2, y - 10, z + 7, { parent: o.parent, gap: 9, s: 0.8, seed: Math.round(x) });
}
// a person who isn't an actor (the baker, fisherman...). Only if the 3D avatar module exists.
function hubPerson3(K, look, x, y, z, o = {}) {
  if (typeof buildAvatar3D !== 'function') return null;
  try {
    const inst = buildAvatar3D(look);
    inst.root.position.set(x, -y, z); inst.root.scale.setScalar(o.s || 1);
    inst.root.userData.figure = inst;
    if (z < -390) inst.root.traverse(m => { m.castShadow = false; });
    K.add(inst.root, { dynamic: true });
    K.anim((t, dt) => {
      inst.root.visible = Math.abs(x - R3.vx - W/2) * K.depthScale(z) < W/2 + 105;
      if (inst.root.visible) inst.update({ facing: o.face || 1, t, dt, seed: x, mood: o.mood || null, look: { x: o.lookX || 0, y: 0 } });
    });
    return inst;
  } catch (e) { return null; }
}
// a sea gull: flying in a loop (o.fly) or perched
function hubGull3(K, o) {
  const g = K.group({ x: o.x, y: o.y, z: o.z || 0, s: o.s || 1, dynamic: true }), wings = [];
  K.into(g, () => {
    K.sphere({ x: 0, y: 0, r: 9, sx: 1.7, sy: 0.85, sz: 0.85, col: '#fbfbff' });
    K.sphere({ x: 13, y: -6, r: 6.2, col: '#fbfbff' });
    K.cone({ x: 21, y: -6 + 4, r: 2.2, h: 8, col: '#ffb020', rz: -Math.PI / 2 });
    K.sphere({ x: 15, y: -8, z: 4.5, r: 1.3, col: '#1e1a2a' }); K.sphere({ x: 15, y: -8, z: -4.5, r: 1.3, col: '#1e1a2a' });
    K.box({ x: -16, y: 2, w: 12, h: 3, d: 9, col: '#3a3a48', rz: 0.2 });
    if (!o.fly) for (const k of [-1, 1]) K.cyl({ x: 2, y: 18, z: k * 3, r: 1, h: 10, col: '#ffb020', cast: false });
    for (const k of [-1, 1]) {
      const wg = K.group({ x: 0, y: -3, z: k * 6, dynamic: true });
      K.box({ parent: wg, x: 0, y: 0, z: k * 15, w: 15, h: 2, d: 30, col: '#eef0f8', cast: !!o.fly });
      K.box({ parent: wg, x: -2, y: 0, z: k * 33, w: 11, h: 2, d: 9, col: '#3a3a48', cast: false });
      M3.bake(wg); wings.push([wg, k]);
    }
  });
  if (o.fly) g.traverse(m => { m.castShadow = false; });
  M3.bake(g);
  const ph = M3.hsh(o.x) * 6;
  if (o.fly) {
    const { r = 260, sp = 0.35, rz = 0.4 } = o.fly;
    K.anim((t) => {
      const a = t * sp + ph, x = o.x + Math.cos(a) * r, z = (o.z || 0) + Math.sin(a) * r * rz, y = o.y + Math.sin(a * 2.3) * 22;
      g.position.set(x, -y, z); g.rotation.y = Math.atan2(-Math.cos(a) * rz, -Math.sin(a)) * (sp > 0 ? 1 : -1); g.rotation.z = Math.sin(a * 2.3) * 0.15;
      const f = Math.sin(t * 7 + ph) * 0.55; for (const [wg, k] of wings) wg.rotation.x = k * f;
    });
  } else {
    for (const [wg, k] of wings) { wg.rotation.x = k * -0.05; wg.scale.z = 0.5; }
    g.rotation.y = o.face < 0 ? Math.PI : 0;
    K.anim((t) => { g.rotation.z = -Math.max(0, Math.sin(t * 1.7 + ph) - 0.7) * 0.9; });
  }
  return g;
}
// a little cat (sitting or curled up asleep)
function hubCat3(K, o) {
  const c = o.col || '#f0a050', dk = o.dark || '#c07030', g = K.group({ x: o.x, y: o.y, z: o.z || 0, dynamic: true, ry: o.face < 0 ? Math.PI : 0 });
  let tail = null, head = null;
  K.into(g, () => {
    if (o.sleep) {
      K.sphere({ x: 0, y: -9, r: 16, sx: 1.35, sy: 0.6, sz: 0.95, col: c });
      head = K.group({ x: 15, y: -9, z: 6 });
      K.sphere({ parent: head, x: 0, y: 0, r: 8.5, col: c });
      for (const k of [-1, 1]) K.cone({ parent: head, x: 0, y: -5, z: k * 5, r: 3.2, h: 7, col: c });
      K.rope({ pts: [[-18, -4, 6], [-10, -1, 14], [6, -2, 16]], r: 3, col: dk });
    } else {
      K.sphere({ x: 0, y: -12, r: 12, sx: 0.95, sy: 1.15, sz: 0.85, col: c });
      head = K.group({ x: 5, y: -30, z: 0 });
      K.sphere({ parent: head, x: 0, y: 0, r: 9, col: c });
      for (const k of [-1, 1]) K.cone({ parent: head, x: 0, y: -6, z: k * 5, r: 3.4, h: 8, col: c });
      for (const k of [-1, 1]) K.sphere({ parent: head, x: 7.5, y: -1, z: k * 3.6, r: 1.6, col: '#2a3a20' });
      K.sphere({ parent: head, x: 9, y: 2, r: 1.4, col: '#ff8fa0' });
      for (const k of [-1, 1]) K.sphere({ x: 7, y: -3, z: k * 5, r: 3.5, col: c });
      tail = K.group({ x: -9, y: -4, z: 0 });
      K.rope({ parent: tail, pts: [[0, 0, 0], [-10, -2, 0], [-16, -12, 2], [-14, -22, 3]], r: 2.6, col: dk });
    }
  });
  head.userData.dynamic = true;
  if (tail) tail.userData.dynamic = true;
  M3.bake(head); M3.bake(g);
  const ph = M3.hsh(o.x) * 6;
  K.anim((t) => {
    if (tail) tail.rotation.x = Math.sin(t * 1.6 + ph) * 0.5;
    if (head && !o.sleep) head.rotation.y = Math.sin(t * 0.5 + ph) * 0.35;
    if (o.sleep) g.scale.y = 1 + Math.sin(t * 1.6) * 0.04;
  });
  return g;
}
// a fluttering butterfly that wanders around (x, y)
function hubButterfly3(K, o) {
  const g = K.group({ x: o.x, y: o.y, z: o.z || 0, dynamic: true }), ws = [];
  for (const k of [-1, 1]) { const w = K.group({ parent: g }); K.sphere({ parent: w, x: 0, y: 0, z: k * 6, r: 6, sx: 0.8, sy: 0.12, sz: 1, col: o.col || '#ffd25a', cast: false }); ws.push([w, k]); }
  K.box({ parent: g, x: 0, y: 1, w: 8, h: 2, d: 2, col: '#3a3350', cast: false });
  const ph = M3.hsh(o.x + 3) * 6;
  K.anim((t) => {
    g.position.set(o.x + Math.sin(t * 0.5 + ph) * (o.rx || 60), -(o.y + Math.sin(t * 1.1 + ph) * 26), (o.z || 0) + Math.cos(t * 0.4 + ph) * 40);
    g.rotation.y = Math.cos(t * 0.5 + ph) > 0 ? 0 : Math.PI;
    const f = Math.sin(t * 18 + ph) * 0.9; for (const [w, k] of ws) w.rotation.x = k * f;
  });
}
function hubPigeon3(K, x, y, z, k = 0) {
  const g = K.group({ x, y, z, dynamic: true, ry: k > 1.5 ? Math.PI : 0 });
  K.sphere({ parent: g, x: 0, y: -8, r: 8, sx: 1.4, sy: 0.85, col: '#9aa0b8' });
  const h = K.group({ parent: g, x: 9, y: -14 });
  K.sphere({ parent: h, x: 0, y: 0, r: 4.6, col: '#7a7f9a' }); K.cone({ parent: h, x: 6, y: 2, r: 1.4, h: 5, col: '#e0a060', rz: -Math.PI / 2 });
  K.box({ parent: g, x: -12, y: -6, w: 8, h: 3, d: 6, col: '#6a6f88' });
  K.anim((t) => { const p = (t * 0.8 + k) % 3; h.rotation.z = p < 0.5 ? -Math.sin(p * Math.PI * 4) * 0.6 : 0; });
}
// ornate green lamp post (only ever two on Main Street: the lockbox clue)
function hubLamp3(K, x, z) {
  const col = '#2f4a48', m = { col, metal: 0.55, rough: 0.38 }, g = K.group({ x, y: 460, z });
  K.cyl({ parent: g, y: 0, r: 16, rt: 13, h: 12, ...m });
  K.cyl({ parent: g, y: -12, r: 10, rt: 8, h: 18, ...m });
  K.cyl({ parent: g, y: -28, r: 4.8, rt: 3.8, h: 128, ...m, seg: 10 });
  for (const y of [-84, -150]) K.torus({ parent: g, y, r: 5.6, t: 2.4, ...m, rx: Math.PI / 2 });
  // scroll arm + hanging flower basket
  K.torus({ parent: g, x: 14, y: -130, r: 13, t: 1.8, arc: Math.PI, ...m });
  K.sphere({ parent: g, x: 27, y: -130, r: 3, ...m });
  K.rope({ parent: g, pts: [[25, -128, 0], [20, -108, 0]], r: 0.8, col: '#3a3350' });
  K.rope({ parent: g, pts: [[25, -128, 0], [32, -108, 0]], r: 0.8, col: '#3a3350' });
  K.lathe({ parent: g, x: 26, y: -108, pts: [[0, 12], [9, 12], [12, 4], [12, 0], [0, 0]], col: '#8a5a3a', tex: 'planks', seg: 12 });
  hubFlowers3(K, 16, 36, -108, 0, { parent: g, gap: 6, s: 0.6, dz: 8, seed: 2 });
  // lantern
  K.box({ parent: g, y: -154, w: 24, h: 5, d: 24, ...m });
  K.box({ parent: g, y: -158, w: 18, h: 30, d: 18, col: '#fff1b8', glow: 2.4, cast: false });
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) K.box({ parent: g, x: a * 10, z: b * 10, y: -157, w: 3, h: 32, d: 3, ...m });
  K.box({ parent: g, y: -186, w: 28, h: 4, d: 28, ...m });
  K.cone({ parent: g, y: -189, r: 19, h: 16, ...m, seg: 4, ry: Math.PI / 4 });
  K.sphere({ parent: g, y: -208, r: 4, col: '#e0b04e', metal: 0.8, rough: 0.3 });
  K.light({ x, y: 460 - 172, z: z + 34, col: '#ffcf80', int: 1.0, dist: 280 });
  K.glow({ x, y: 460 - 174, z: z + 4, r: 44, col: '#ffd890', opacity: 0.5 });
}
// a cylinder between two points (game coords)
function hubBar3(K, o) {
  const T3 = K.T, a = new T3.Vector3(o.x1, -o.y1, o.z1 || 0), b = new T3.Vector3(o.x2, -o.y2, o.z2 || 0), len = a.distanceTo(b);
  const m = K.cyl({ parent: o.parent, x: 0, y: 0, r: o.r || 3, rt: o.rt, rb: o.rb, h: len, col: o.col, tex: o.tex, tile: o.tile, metal: o.metal, rough: o.rough, seg: o.seg || 10, cast: o.cast, when: o.when });
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new T3.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  return m;
}
// chimney smoke
function hubSmoke3(K, x, y, z, n = 14) { K.motes({ x1: x - 6, x2: x + 6, y1: y - 120, y2: y, z1: z - 6, z2: z + 6, n, kind: 'rise', col: '#ffffff', size: 30, opacity: 0.32, add: false }); }
// sunny-day sky dressing shared by the outdoor scenes
function hubSky3(K, clouds) {
  K.sun({ x: -250, y: -180, r: 62, col: '#fff7e0', halo: '#ffe2a0' });
  for (const [x, y, z, s] of clouds) K.cloud({ x, y, z, s, drift: 7, span: 5000, col: '#ffffff', shade: '#e6e9f6' });
}

// ---------- 3D boats ----------
// hull bands (three.js coords, y up): deck edge at y≈0, keel at -h; stern at -w/2, bow at +w/2
function hubHullGeos(w, h, d) {
  const T3 = THREE, N = 22;
  const hw = (u) => d / 2 * (u < 0.5 ? 0.8 + 0.2 * Math.sin(u / 0.5 * Math.PI / 2) : Math.pow(Math.cos((u - 0.5) / 0.5 * Math.PI / 2), 0.7));
  const top = (u) => Math.pow(u, 3) * 18 + (1 - u) * 4;
  const dep = (u) => h * (1 - Math.pow(Math.max(0, u - 0.62) / 0.38, 2) * 0.55) * (u < 0.1 ? 0.8 + u / 0.1 * 0.2 : 1);
  const P = (u, a, s) => { const th = a * Math.PI / 2; return [-w / 2 + u * w, top(u) - dep(u) * Math.pow(Math.cos(th), 1.25), s * hw(u) * Math.pow(Math.sin(th), 0.55)]; };
  const band = (as) => {
    const pos = [], idx = []; let base = 0; const R = as.length;
    for (const s of [-1, 1]) {
      for (let i = 0; i <= N; i++) for (const a of as) pos.push(...P(i / N, a, s));
      for (let i = 0; i < N; i++) for (let k = 0; k < R - 1; k++) { const p = base + i * R + k, q = p + R; idx.push(p, q, p + 1, q, q + 1, p + 1); }
      base += (N + 1) * R;
    }
    const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  };
  const trim = band([1, 0.97, 0.92]), paint = band([0.92, 0.84, 0.74, 0.64, 0.56]), bottom = band([0.56, 0.42, 0.28, 0.14, 0]);
  // transom (flat stern) + deck
  const tp = [], ti = [], as = [1, 0.92, 0.8, 0.64, 0.5, 0.3, 0.12, 0];
  tp.push(-w / 2, top(0) - dep(0) * 0.45, 0);
  for (const s of [-1, 1]) for (const a of (s < 0 ? as : as.slice().reverse())) tp.push(...P(0, a, s));
  for (let i = 1; i < tp.length / 3 - 1; i++) ti.push(0, i, i + 1);
  const transom = new T3.BufferGeometry(); transom.setAttribute('position', new T3.Float32BufferAttribute(tp, 3)); transom.setIndex(ti); transom.computeVertexNormals();
  const dp = [], du = [], di = [];
  for (let i = 0; i <= N; i++) for (const s of [-1, 1]) { const p = P(i / N, 0.985, s); dp.push(p[0], p[1] - 3, p[2] * 0.98); du.push(p[0] / 60, p[2] / 60); }
  for (let i = 0; i < N; i++) { const a = i * 2; di.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  const deck = new T3.BufferGeometry(); deck.setAttribute('position', new T3.Float32BufferAttribute(dp, 3)); deck.setAttribute('uv', new T3.Float32BufferAttribute(du, 2)); deck.setIndex(di); deck.computeVertexNormals();
  return { trim, paint, bottom, transom, deck, sheer: (u, s) => P(u, 1, s), hw, top, dep };
}
// a bellied sail between tack a, clew b, throat c and peak e (three coords [x, y])
function hubSailGeo(a, b, c, e, belly) {
  const g = new THREE.PlaneGeometry(1, 1, 6, 8), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) + 0.5, v = p.getY(i) + 0.5;
    const x0 = a[0] + (b[0] - a[0]) * u, y0 = a[1] + (b[1] - a[1]) * u, x1 = c[0] + (e[0] - c[0]) * u, y1 = c[1] + (e[1] - c[1]) * u;
    p.setXYZ(i, x0 + (x1 - x0) * v, y0 + (y1 - y0) * v, Math.sin(u * Math.PI) * Math.sin((0.12 + v * 0.76) * Math.PI) * belly);
  }
  g.computeVertexNormals(); return g;
}
function hubSailMat(col, stripe) {
  const t = M3.canvasTex('hubsail' + col + stripe, 64, 64, (c) => { c.fillStyle = col; c.fillRect(0, 0, 64, 64); c.fillStyle = 'rgba(120,90,60,.08)'; for (let y = 4; y < 64; y += 9) c.fillRect(0, y, 64, 1.5); if (stripe) { c.fillStyle = stripe; c.fillRect(0, 26, 64, 9); } });
  return M3.std('#ffffff', { map: t, side: THREE.DoubleSide, rough: 0.92 });
}
// one moored boat. o: x, y (waterline), z, w, d, h, col, kind ('sloop'|'trawler'|'launch'|'gaff'), sail, stripe, flag, face
function hubBoat3(K, o) {
  const T3 = K.T, w = o.w || 230, d = o.d || 80, h = o.h || 58, H = hubHullGeos(w, h, d);
  const g = K.group({ x: o.x, y: o.y, z: o.z, dynamic: true, ry: (o.face < 0 ? Math.PI : 0) + (o.ry || 0) });
  const hull = K.group({ parent: g });
  hull.position.y = h * 0.42 - 4;   // waterline ~ 40% up the hull
  const mk = (geo, mat) => { const m = new T3.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; hull.add(m); return m; };
  const side = T3.DoubleSide;
  mk(H.trim, M3.std(o.trim || '#fff6e6', { side, rough: 0.5 }));
  mk(H.paint, M3.std(o.col, { side, rough: 0.45 }));
  mk(H.bottom, M3.std(o.bottom || '#3a3350', { side, rough: 0.7 }));
  mk(H.transom, M3.std(o.col, { side, rough: 0.45 }));
  mk(H.deck, M3.std('#d8a46e', { tex: 'planks', side, rough: 0.8 }));
  // rub rail along both sheers
  for (const s of [-1, 1]) { const pts = []; for (let i = 0; i <= 10; i++) { const p = H.sheer(i / 10, s); pts.push([p[0], -p[1] - 1, p[2] * 1.02]); } K.rope({ parent: hull, pts, r: 2.6, col: o.rail || '#8a5a3a', seg: 30 }); }
  // fenders on the dock side
  for (const fx of [-w * 0.25, w * 0.12]) K.cyl({ parent: hull, x: fx, y: 20, z: (o.face < 0 ? -1 : 1) * (H.hw(fx / w + 0.5) + 4), r: 5.5, h: 22, col: '#f4f6fb' });
  const dy = -(H.top(0.4) + 2);   // deck height (game coords inside hull group)
  const wood = '#8a6040', mast = (x, top) => K.cyl({ parent: hull, x, y: dy, r: 4.2, rt: 3, h: top, col: wood, tex: 'bark', tile: 60 });
  const pennant = (x, y, col) => {
    const f = new T3.Mesh(M3.geo('hubpennant', () => { const s = new T3.Shape(); s.moveTo(0, 0); s.lineTo(0, -10); s.lineTo(30, -5); s.closePath(); return new T3.ShapeGeometry(s); }), M3.std(col, { side, rough: 0.9 }));
    f.userData.dynamic = true; f.position.set(x, -y, 0); hull.add(f); const ph = M3.hsh(o.x) * 6; K.anim((t) => { f.rotation.y = Math.PI + Math.sin(t * 5 + ph) * 0.35; f.scale.x = 1 + Math.sin(t * 9 + ph) * 0.06; });
  };
  const sail = (a, b, c, e, belly, stripe) => { const m = new T3.Mesh(hubSailGeo(a, b, c, e, belly), hubSailMat(o.sail || '#fff8ea', stripe)); m.castShadow = true; m.receiveShadow = true; hull.add(m); return m; };
  if (o.kind === 'sloop' || o.kind === 'gaff') {
    const mx = -w * 0.06, mh = o.mastH || 230, top = dy - mh;
    mast(mx, mh);
    hubBar3(K, { parent: hull, x1: mx, y1: dy - 28, x2: mx - w * 0.42, y2: dy - 30, r: 2.6, col: wood });   // boom
    if (o.kind === 'sloop') {
      sail([mx - 3, -(dy - 30)], [mx - w * 0.4, -(dy - 30)], [mx - 3, -(top + 12)], [mx - 3, -(top + 12)], -14, o.stripe);
      sail([w * 0.42, -(dy - 8)], [mx + 8, -(dy - 14)], [mx + 6, -(top + 26)], [mx + 6, -(top + 26)], 10, null);   // jib
      K.rope({ parent: hull, pts: [[mx, top + 4, 0], [w * 0.46, dy + 2, 0]], r: 0.9, col: '#5a4a3a' });
    } else {
      sail([mx - 4, -(dy - 30)], [mx - w * 0.42, -(dy - 32)], [mx - 4, -(top + 30)], [mx - w * 0.34, -(top - 6)], -16, null);
      hubBar3(K, { parent: hull, x1: mx, y1: top + 30, x2: mx - w * 0.36, y2: top - 8, r: 2.4, col: wood });   // gaff
      K.rope({ parent: hull, pts: [[mx, top + 4, 0], [w * 0.47, dy + 2, 0]], r: 0.9, col: '#5a4a3a' });
    }
    K.rope({ parent: hull, pts: [[mx, top + 4, 0], [-w * 0.48, dy + 2, 0]], r: 0.8, col: '#5a4a3a' });
    pennant(mx, top - 2, o.flag || '#ffd25a');
    K.box({ parent: hull, x: w * 0.06, y: dy, w: w * 0.24, h: 16, d: d * 0.5, col: '#fbf7ef', r: 4 });   // cockpit coaming
  } else if (o.kind === 'trawler') {
    const cx = -w * 0.14;
    K.box({ parent: hull, x: cx, y: dy, w: 70, h: 54, d: d * 0.66, col: '#f3ead8', r: 4 });
    for (const k of [-1, 0, 1]) K.box({ parent: hull, x: cx + k * 21, y: dy - 30, z: d * 0.33 + 1, w: 16, h: 14, d: 3, col: '#8cc4e0', rough: 0.15, metal: 0.3, cast: false });
    K.box({ parent: hull, x: cx, y: dy - 54, w: 82, h: 8, d: d * 0.78, col: o.col, r: 3 });
    K.cyl({ parent: hull, x: cx - 22, y: dy - 62, r: 5, h: 22, col: '#3a3350' });
    mast(w * 0.16, 150);
    hubBar3(K, { parent: hull, x1: w * 0.16, y1: dy - 120, x2: w * 0.42, y2: dy - 70, r: 2.6, col: wood });
    K.rope({ parent: hull, pts: [[w * 0.16, dy - 146, 0], [w * 0.4, dy - 70, 6], [w * 0.4, dy - 20, 8]], r: 1, col: '#5a4a3a' });
    const net = K.picture({ parent: hull, x: w * 0.4, y: dy - 40, z: 8, w: 40, h: 56, alpha: true, side: T3.DoubleSide, key: 'hubnetbag', draw(c, ww, hh) { c.strokeStyle = 'rgba(70,90,70,.9)'; c.lineWidth = 1.2; for (let i = -10; i < 60; i += 6) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + 20, hh); c.moveTo(i + 20, 0); c.lineTo(i, hh); c.stroke(); } } });
    net.material.side = T3.DoubleSide;
    for (const [fx, fc] of [[w * 0.36, '#ffd25a'], [w * 0.44, '#e8524a']]) K.sphere({ parent: hull, x: fx, y: dy - 18, z: 10, r: 5, col: fc });
    pennant(w * 0.16, dy - 150, o.flag || '#e8524a');
  } else if (o.kind === 'launch') {
    const cx = -w * 0.04;
    K.box({ parent: hull, x: cx, y: dy, w: 96, h: 34, d: d * 0.68, col: '#fbf7ef', r: 6 });
    K.box({ parent: hull, x: cx, y: dy - 34, w: 104, h: 10, d: d * 0.74, col: o.col, r: 4 });
    for (const k of [-1, 0, 1]) { K.cyl({ parent: hull, x: cx + k * 30, y: dy - 10, z: d * 0.34 + 1, r: 7.5, h: 3, col: '#8cc4e0', rough: 0.15, metal: 0.3, rx: Math.PI / 2, cast: false }); K.torus({ parent: hull, x: cx + k * 30, y: dy - 17, z: d * 0.34 + 2, r: 8, t: 1.6, col: '#d8dde8', metal: 0.7, rough: 0.3 }); }
    K.box({ parent: hull, x: cx + 20, y: dy - 44, w: 4, h: 40, d: 4, col: '#d8dde8', metal: 0.6 });
    K.box({ parent: hull, x: cx + 20, y: dy - 78, w: 22, h: 4, d: 4, col: '#d8dde8', metal: 0.6 });
    K.box({ parent: hull, x: w * 0.3, y: dy - 2, w: 36, h: 4, d: 4, z: d * 0.3, col: '#d8dde8', metal: 0.6 });
    pennant(cx + 20, dy - 84, o.flag || '#fff3d6');
    hubPerson3(K, HUB_SAILOR, o.x - 50 * (o.face < 0 ? -1 : 1), o.y - 4 - (h * 0.42 - 4) - 6, o.z + 4, { face: 1, s: 0.9, mood: 'happy' });
  }
  // The open sea shader does not sample shadows. Keep the deck lit by the sky.
  if (o.z < -390) g.traverse(m => { m.castShadow = false; });
  M3.bake(g);
  // gentle bob + roll
  const y0 = g.position.y, ph = M3.hsh(o.x) * 6;
  K.anim((t) => { g.position.y = y0 + Math.sin(t * 1.3 + ph) * 3; g.rotation.z = Math.sin(t * 1.05 + ph) * 0.025; g.rotation.x = Math.sin(t * 0.8 + ph) * 0.02; });
  return g;
}
// the five moored boats (the third lockbox number). Kept clear of the play plane so they are easy to count.
const HUB3_BOATS = [
  { x: 610, z: -520, col: '#e8524a', kind: 'sloop', sail: '#fff8ea', stripe: '#e8524a', flag: '#ffd25a', face: 1, w: 240, mastH: 250, tie: 600 },
  { x: 930, z: -480, col: '#4fb06a', kind: 'trawler', flag: '#e8524a', face: -1, w: 230, tie: 830 },
  { x: 1250, z: -540, col: '#62c6c9', kind: 'launch', flag: '#fff3d6', face: 1, w: 220, tie: 1240 },
  { x: 1520, z: -500, col: '#ffd25a', kind: 'gaff', sail: '#f6e2b8', flag: '#62c6c9', face: -1, w: 240, mastH: 220, tie: 1450 },
  { x: 1800, z: -530, col: '#7a5ac8', kind: 'sloop', sail: '#fff8ea', stripe: '#7a5ac8', flag: '#ffd25a', face: 1, w: 230, mastH: 240, tie: 1640 },
];

// ---------- Kitefish Dock (3D) ----------
function hubLighthouse3(K, x, z, dy = 0) {
  const g = K.group({ x, y: dy, z });
  K.into(g, () => {
    for (const [dx, dz, s, c] of [[-120, 40, 3.2, '#8f8a98'], [60, 60, 3.6, '#a09aa8'], [180, -20, 2.6, '#8a8494'], [-40, -60, 3.4, '#9a94a2'], [260, 50, 1.8, '#8f8a98'], [-230, -10, 2.2, '#a09aa8']]) K.rock({ x: dx, y: 520, z: dz, s, col: c });
    K.cyl({ x: 0, y: 470, z: 0, r: 230, rt: 200, h: 60, col: '#8a8494', tex: 'stone', tile: 120, seg: 12, flat: true });
    K.cyl({ x: 0, y: 410, z: 0, r: 205, rt: 190, h: 10, col: '#79bd63', tex: 'grass', seg: 12 });
    for (const [dx, dz] of [[-150, 60], [130, 90], [-90, -110]]) K.bush({ x: dx, y: 400, z: dz, s: 1.3, col: '#4f9e52' });
    // keeper's cottage
    K.house({ x: 120, y: 402, z: -40, w: 130, h: 90, d: 110, col: '#fff6ea', roofCol: '#e8524a', roofH: 55, windows: [[-30, 50, 26, 30], [30, 50, 26, 30]], door: { x: 0, w: 30, h: 50, col: '#2f5f9a' }, chimney: 1, frame: '#fff' });
    // striped tower
    const bands = ['#fff8f0', '#e8524a', '#fff8f0', '#e8524a', '#fff8f0'];
    for (let i = 0; i < 5; i++) K.cyl({ x: -40, y: 402 - i * 62, z: 0, rb: 52 - i * 4.6, rt: 52 - (i + 1) * 4.6, h: 62, col: bands[i], seg: 24 });
    K.cyl({ x: -40, y: 92, z: 0, r: 40, h: 10, col: '#2f4a48', metal: 0.4 });
    K.torus({ x: -40, y: 76, z: 0, r: 38, t: 2, col: '#2f4a48', rx: Math.PI / 2 });
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; K.box({ x: -40 + Math.cos(a) * 38, y: 92, z: Math.sin(a) * 38, w: 2.5, h: 16, d: 2.5, col: '#2f4a48' }); }
    K.cyl({ x: -40, y: 82, z: 0, r: 22, h: 34, col: '#fff2b0', glow: 3.0, cast: false });
    K.cone({ x: -40, y: 48, z: 0, r: 30, h: 28, col: '#e8524a' });
    K.sphere({ x: -40, y: 18, z: 0, r: 5, col: '#e0b04e', metal: 0.8 });
  });
  K.glow({ x: x - 40, y: 66 + dy, z: z + 30, r: 110, col: '#fff0b0', opacity: 0.75, pulse: 1.2 });
  // the sweeping beam
  const T3 = K.T, pivot = K.group({ x: x - 40, y: 66 + dy, z, dynamic: true });
  const geo = new T3.ConeGeometry(80, 900, 24, 1, true); geo.translate(0, -450, 0); geo.rotateZ(Math.PI / 2 + 0.06);
  const beam = new T3.Mesh(geo, M3.basic('#fff4c8', { add: true, opacity: 0.11, fog: false })); beam.material.side = T3.DoubleSide; beam.castShadow = false;
  pivot.add(beam);
  K.anim((t) => { pivot.rotation.y = t * 0.6; });
}
function hubHarborHill3(K) {
  const hy = (x) => x < 1700 ? 470 : x < 2300 ? 470 - (x - 1700) * 0.25 : x < 3000 ? 320 - (x - 2300) * 0.1 : 250;
  const pts = [[1450, 560], [1560, 520], [1700, 470]]; for (let x = 1800; x <= 4600; x += 100) pts.push([x, hy(x)]); pts.push([4600, 600], [1450, 600]);
  K.extrude({ pts, d: 700, z: -1250, col: '#9a958a', rough: 1, tex: 'stone', tile: 200 });
  const cap = []; for (let x = 1560; x <= 4600; x += 100) cap.push([x, hy(x) - 2]); for (let x = 4600; x >= 1560; x -= 100) cap.push([x, hy(x) + 16]);
  K.extrude({ pts: cap, d: 706, z: -1250, col: '#7cbf68', rough: 1, tex: 'grass', tile: 200 });
  K.box({ x: 2900, y: 560, w: 3200, h: 70, d: 30, z: -895, col: '#a9a5b8', tex: 'stone', tile: 80 });   // sea wall
  const cols = HUB_ROW_COLS, roofs = HUB_ROW_ROOFS;
  let i = 0;
  for (const [x, z, w, h] of [[1780, -960, 150, 120], [1950, -1010, 170, 150], [2130, -960, 140, 130], [2300, -1060, 180, 170], [2470, -980, 150, 120], [2640, -1100, 190, 180], [2820, -1000, 160, 140], [3000, -1080, 180, 160], [2060, -1200, 160, 150], [2400, -1250, 170, 170], [2760, -1260, 180, 160], [3200, -1000, 170, 140]]) {
    const y = hy(x) + 20, nw = Math.max(2, Math.floor(w / 55));
    const windows = []; for (let k = 0; k < nw; k++) for (let r = 0; r < (h > 140 ? 2 : 1); r++) windows.push([(k - (nw - 1) / 2) * 50, 46 + r * 56, 24, 30, M3.hsh(i * 5 + k + r) > 0.7]);
    K.house({ x, y, z, w, h: h + 20, d: 120, col: cols[i % cols.length], roofCol: roofs[i % roofs.length], roofH: 60 + (i % 3) * 14, windows, door: { x: (M3.hsh(i) - 0.5) * w * 0.4, w: 28, h: 50, col: roofs[(i + 2) % roofs.length] }, chimney: i % 2 ? 1 : -1, frame: '#fff8ea' });
    i++;
  }
  // a little bell tower on top of the hill
  K.box({ x: 3420, y: 280, z: -1150, w: 70, h: 300, d: 70, col: '#f3ead6', tex: 'plain' });
  K.box({ x: 3420, y: -20, z: -1150, w: 84, h: 12, d: 84, col: '#fff8ea' });
  K.cone({ x: 3420, y: -32, z: -1150, r: 60, h: 90, seg: 4, col: '#4f8a72', ry: Math.PI / 4 });
  K.cyl({ x: 3420, y: -60, z: -1112, r: 20, h: 6, col: '#ffffff', rx: Math.PI / 2 });
  for (const [x, z, s] of [[1880, -1150, 0.8], [2250, -900, 0.7], [2560, -1180, 0.9], [2920, -1180, 0.8], [3300, -1050, 0.9], [3600, -1200, 1]]) K.tree({ x, y: hy(x) + 6, z, s, col: '#5aa84a' });
}
function hubBollard3(K, x, z, y = 460) {
  K.cyl({ x, y, z, r: 10, rt: 9, h: 34, col: '#6e4a30', tex: 'bark', tile: 50 });
  K.sphere({ x, y: y - 34, z, r: 9.5, sy: 0.5, col: '#5a3a28' });
  for (let k = 0; k < 3; k++) K.torus({ x, y: y - 12 - k * 5, z, r: 10.5, t: 1.8, col: '#d8b980', rx: Math.PI / 2 });
}
function hubTrap3(K, x, y, z, w = 46, h = 26) {
  const g = K.group({ x, y, z });
  K.box({ parent: g, y: 0, w, h: 4, d: 34, col: '#6a4a32', tex: 'planks', tile: 40 });
  for (let i = 0; i <= 3; i++) K.torus({ parent: g, x: -w / 2 + 4 + i * (w - 8) / 3, y: -4, r: 17, t: 1.4, arc: Math.PI, col: '#8a6a4a', ry: Math.PI / 2 });
  hubBar3(K, { parent: g, x1: -w / 2 + 2, y1: -21, x2: w / 2 - 2, y2: -21, r: 1.4, col: '#8a6a4a' });
  K.picture({ parent: g, x: 0, y: -14, z: 17.5, w: w - 4, h: 22, alpha: true, key: 'hubtrapnet', draw(c, ww, hh) { c.strokeStyle = 'rgba(60,50,40,.85)'; c.lineWidth = 1; for (let i = -20; i < ww + 20; i += 5) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + 12, hh); c.moveTo(i + 12, 0); c.lineTo(i, hh); c.stroke(); } } });
}
function hubRopeCoil3(K, x, y, z, r = 13) { for (let k = 0; k < 3; k++) K.torus({ x, y: y - 2 - k * 3.4, z, r: r - k * 2.4, t: 2.4, col: '#c9a46a', rx: Math.PI / 2 }); }
function hubDockSet3d(K) {
  hubSky3(K, [[-700, -700, -3400, 2.6], [500, -880, -3800, 3.2], [1500, -560, -3000, 2.2], [2400, -820, -3600, 3], [3300, -640, -3200, 2.4]]);
  // open sea, distant islands, lighthouse islet (left) and the harbor town on its hill (right)
  K.water({ x1: -3800, x2: 5600, y: 492, z1: -6400, z2: 230, col: '#189dc2', amp: 5, opacity: .96, deep: '#13487f',
    shallow: '#3be8ca', shores: [[-420,-1500,272],[320,-70,495],[1080,-230,420],[1710,-130,500]], rip: 1.3 });
  K.mountains({ x1:-4300, x2:5300, y:710, z:-3700, n:19, hMin:480, hMax:1350, col:'#6279ae', snow:false });
  K.hills({ x1:-3900, x2:4300, y:510, h:310, amp:290, freq:5, seed:3, z:-2770, d:90, col:'#4f8f9f' });
  K.hills({ x1:-2700, x2:4200, y:518, h:118, amp:180, freq:5, seed:8, z:-1890, d:80, col:'#479a80' });
  for (const [x,y,z,s] of [[-1530,-170,-2400,2.3],[-85,-310,-3040,1.4],[1130,-110,-2280,1.1],[2160,-260,-2000,2.5]]) {
    K.cloud({x,y,z,s,drift:4});
  }
  hubLighthouse3(K, -420, -1500);
  hubHarborHill3(K);
  // the dock carries on past the play area
  for (const [x1, x2] of [[-700, 0], [1700, 2300]]) {
    K.box({ x: (x1 + x2) / 2, y: 482, w: x2 - x1, h: 22, d: 340, z: -30, col: '#bf8658', tex: 'planks', tile: 110 });
    for (let x = x1 + 20; x < x2; x += 120) for (const z of [120, -30, -180]) K.cyl({ x, y: 940, r: 11, h: 470, col: '#6a4a32', tex: 'bark', z });
  }
  // timber edging, fenders and bollards along the water side
  K.box({ x: 800, y: 470, w: 3000, h: 12, d: 14, z: -206, col: '#7a5034', tex: 'planks', tile: 90 });
  K.box({ x: 800, y: 488, w: 3000, h: 14, d: 8, z: 143, col: '#6a4630', tex: 'planks', tile: 90 });
  for (let x = -640; x < 2300; x += 70) K.cyl({ x, y: 500, z: -214, r: 6, h: 36, col: '#5a3a28', tex: 'bark', tile: 40 });
  for (const b of HUB3_BOATS) hubBollard3(K, b.tie, -186);
  hubBollard3(K, 18, -186); hubBollard3(K, 1100, -186);
  // the five boats + their mooring lines
  for (const b of HUB3_BOATS) {
    hubBoat3(K, { ...b, y: 492 });
    const bowX = b.x + (b.face < 0 ? -1 : 1) * b.w * 0.42, stX = b.x - (b.face < 0 ? -1 : 1) * b.w * 0.44;
    for (const ex of [bowX, stX]) K.rope({ pts: [[b.tie, 440, -186], [(b.tie + ex) / 2, 486, (b.z - 186) / 2], [ex, 462, b.z + 20]], r: 1.4, col: '#c9a46a' });
  }
  // buoys
  for (const [x, z, c] of [[420, -760, '#e8524a'], [1060, -900, '#ffd25a'], [1380, -700, '#e8524a'], [180, -1100, '#ffd25a']]) {
    const g = K.group({ x, y: 494, z, dynamic: true });
    K.cyl({ parent: g, y: 6, r: 14, rt: 11, h: 18, col: c }); K.cyl({ parent: g, y: -12, r: 5, rt: 2, h: 26, col: '#fff8f0' }); K.sphere({ parent: g, y: -40, r: 4, col: c, glow: 1.2 });
    g.traverse(m => { m.castShadow = false; });
    M3.bake(g);
    const ph = M3.hsh(x) * 6; K.anim((t) => { g.position.y = -494 + Math.sin(t * 1.6 + ph) * 4; g.rotation.z = Math.sin(t * 1.2 + ph) * 0.12; });
  }
  // --- Kitefish landing stage + lattice mooring mast ---
  K.box({ x: 200, y: 460, z: -110, w: 200, h: 22, d: 150, col: '#b98a5c', tex: 'planks', tile: 70, r: 3 });
  for (let i = 0; i < 3; i++) K.box({ x: 316 + i * 14, y: 460, z: -110, w: 18, h: 16 - i * 5, d: 120, col: '#a77a4e', tex: 'planks', tile: 50 });
  for (const x of [108, 292]) {
    K.flag({ x, y: 438, z: -40, h: 70, w: 34, fh: 16, col: x < 200 ? '#62c6c9' : '#e8524a' });
  }
  const mx = 360, mz = -150;
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) hubBar3(K, { x1: mx + a * 22, y1: 460, z1: mz + b * 22, x2: mx + a * 8, y2: 214, z2: mz + b * 8, r: 3.4, col: '#c9d2de', metal: 0.5, rough: 0.4 });
  for (let y = 440; y > 230; y -= 30) {
    const k0 = 8 + (y - 214) / 246 * 14, k1 = 8 + (y - 30 - 214) / 246 * 14;
    for (const s of [-1, 1]) { hubBar3(K, { x1: mx - k0, y1: y, z1: mz + s * k0, x2: mx + k1, y2: y - 30, z2: mz + s * k1, r: 1.5, col: '#8a96aa', metal: 0.5 }); hubBar3(K, { x1: mx + s * k0, y1: y, z1: mz - k0, x2: mx + s * k1, y2: y - 30, z2: mz + k1, r: 1.5, col: '#8a96aa', metal: 0.5 }); }
  }
  K.cyl({ x: mx, y: 214, z: mz, r: 18, h: 12, col: '#e8524a', r: 18 });
  K.cyl({ x: mx, y: 202, z: mz, r: 2.5, h: 56, col: '#3a3350', metal: 0.4 });
  K.sphere({ x: mx, y: 144, z: mz, r: 5, col: '#ffd25a', metal: 0.7, rough: 0.3 });
  hubBoard3(K, { x: mx, y: 300, z: mz + 26, w: 70, h: 22, col: '#2f5f9a', ink: '#fff3d6', text: 'KITEFISH' });
  { // windsock
    const sock = K.group({ x: mx, y: 160, z: mz, dynamic: true });
    K.into(sock, () => { for (let i = 0; i < 4; i++) K.cyl({ x: 10 + i * 11, y: 0, r: 7 - i * 1.2, rt: 7 - (i + 1) * 1.2, h: 11, col: i % 2 ? '#fff3e0' : '#ff8a4a', rz: -Math.PI / 2 }).position.set(8 + i * 11, 0, 0); });
    M3.bake(sock);
    K.anim((t) => { sock.rotation.y = -0.4 + Math.sin(t * 0.7) * 0.5; sock.rotation.z = -0.1 + Math.sin(t * 2.3) * 0.05; });
  }
  K.rope({ pts: [[mx - 6, 216, mz + 10], [300, 300, -120], [250, 380, -90]], r: 1.8, col: '#c9a46a' });
  // Bright planters mark the boardwalk edge, behind the walking line.
  for (const x of [56,396,813,1140,1550]) {
    hubFlowerBox3(K,x,455,-162,86,{col:'#266e7a'});
    K.box({x,y:460,z:-155,w:80,h:9,d:14,r:2,col:'#6f4635',tex:'planks'});
  }
  // --- dock clutter (behind the play plane) ---
  K.crate({ x: 394, y: 460, z: -160, w: 44, h: 38, d: 40 }); K.crate({ x: 398, y: 422, z: -165, w: 32, h: 28, d: 30, col: '#b57a4c' });
  hubText3(K, { text: 'FISH', x: 394, y: 441, z: -139.4, w: 34, h: 14, ink: '#4a2a18' });
  K.barrel({ x: 442, y: 460, z: -150, s: 0.9 }); K.barrel({ x: 482, y: 460, z: -170, s: 0.9, col: '#9a6036' }); K.barrel({ x: 460, y: 413, z: -160, s: 0.75, col: '#b4774a' });
  hubCat3(K, { x: 462, y: 374, z: -150, col: '#f0a050', face: 1 });
  K.cyl({ x: 520, y: 460, z: -120, r: 16, rt: 18, h: 28, col: '#8aa0b8', metal: 0.5, rough: 0.35 });
  for (const [a, dx] of [[-0.4, -6], [0.1, 0], [0.5, 6]]) { const f = K.sphere({ x: 520 + dx, y: 424, z: -120, r: 4.5, sy: 2.2, col: '#9fb8d8', metal: 0.4, rough: 0.3 }); f.rotation.z = a; }
  hubRopeCoil3(K, 560, 460, -90);
  // net shed sign + lobster pots
  K.cyl({ x: 928, y: 460, z: -150, r: 4.5, h: 112, col: '#7a5034', tex: 'bark' });
  hubBar3(K, { x1: 924, y1: 352, z1: -150, x2: 1012, y2: 352, z2: -150, r: 3, col: '#7a5034' });
  for (const x of [952, 1000]) K.rope({ pts: [[x, 354, -150], [x, 366, -150]], r: 0.8, col: '#3a3350' });
  hubBoard3(K, { x: 976, y: 381, z: -150, w: 80, h: 28, col: '#d9a56a', text: 'Net Shed', tex: 'planks' });
  hubTrap3(K, 990, 460, -175); hubTrap3(K, 1036, 460, -160, 30, 24); hubTrap3(K, 1010, 434, -170, 42, 22);
  // under the shed: drying net with floats, more pots, oars, rope
  K.picture({ x: 1180, y: 384, z: -112, w: 170, h: 74, alpha: true, key: 'hubdrynet', draw(c, w, h) { c.strokeStyle = 'rgba(70,90,70,.75)'; c.lineWidth = 1.1; for (let i = -60; i < w + 60; i += 8) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + 50, h); c.moveTo(i + 50, 0); c.lineTo(i, h); c.stroke(); } } });
  K.rope({ pts: [[1092, 346, -112], [1180, 366, -112], [1268, 346, -112]], r: 1.4, col: '#5a4a3a' });
  for (let i = 0; i < 7; i++) K.sphere({ x: 1104 + i * 26, y: 352 + Math.sin(i / 6 * Math.PI) * 9, z: -110, r: 5.5, sx: 1.3, col: i % 2 ? '#ffd25a' : '#e8524a' });
  hubTrap3(K, 1110, 460, -170, 50, 28); hubTrap3(K, 1160, 460, -185, 46, 26);
  for (const [x, a] of [[1236, 0.18], [1252, 0.08]]) { hubBar3(K, { x1: x - 10, y1: 460, z1: -60, x2: x + 12, y2: 350, z2: -100, r: 2.4, col: '#c99a66' }); K.box({ x: x - 8, y: 460, z: -62, w: 12, h: 30, d: 4, col: '#e8524a', r: 3, rz: -a }); }
  hubRopeCoil3(K, 1206, 460, -140);
  // fisherman at the end of the dock (only with 3D people)
  if (hubPerson3(K, HUB_FISHER, 1400, 460, -170, { face: 1, s: 0.95 })) {
    hubBar3(K, { x1: 1418, y1: 404, z1: -170, x2: 1478, y2: 318, z2: -290, r: 1.8, rt: 1.2, col: '#a0623d' });
    K.rope({ pts: [[1478, 318, -290], [1484, 400, -300], [1480, 490, -310]], r: 0.5, col: '#ffffff' });
    const bob = K.group({ x: 1480, y: 490, z: -310, dynamic: true }); K.sphere({ parent: bob, r: 4, col: '#e8524a' }); K.sphere({ parent: bob, y: -4, r: 2.5, col: '#fff' });
    K.anim((t) => { bob.position.y = -490 + Math.sin(t * 2.6) * 1.5; });
  }
  // --- net shed body (its floor is the shelf platform) ---
  K.box({ x: 1180, y: 250, z: -116, w: 240, h: 124, d: 10, col: '#4e3a36', tex: 'planks', tile: 60 });
  for (const x of [1066, 1294]) {
    K.box({ x, y: 250, z: -40, w: 14, h: 124, d: 160, col: '#8fb0c2', tex: 'planks', tile: 50 });
    K.box({ x, y: 250, z: 42, w: 18, h: 124, d: 8, col: '#e8dcc0', r: 2 });
  }
  for (let x = 1076; x < 1290; x += 22) K.box({ x, y: 250, z: -120, w: 5, h: 124, d: 4, col: '#7d9fb2' });
  K.box({ x: 1180, y: 144, z: 40, w: 248, h: 18, d: 12, col: '#e8dcc0', r: 3 });
  hubBoard3(K, { x: 1180, y: 135, z: 49, w: 112, h: 16, col: '#fff3d6', ink: '#2f5f9a', text: 'NETS & TACKLE', size: 10 });
  K.roof({ x: 1180, y: 127, z: -40, w: 248, h: 62, d: 170, col: '#c0504a', tex: 'shingle', tile: 60 });
  // weathervane fish
  K.cyl({ x: 1180, y: 68, z: -40, r: 2, h: 30, col: '#3a3350' });
  const vane = K.group({ x: 1180, y: 44, z: -40, dynamic: true });
  K.sphere({ parent: vane, x: 0, y: 0, r: 16, sx: 1.2, sy: 0.4, sz: 0.15, col: '#e0b04e', metal: 0.75, rough: 0.3 });
  K.extrude({ parent: vane, pts: [[16, 0], [30, -8], [30, 8]], d: 2, col: '#e0b04e', metal: 0.75 });
  K.anim((t) => { vane.rotation.y = Math.sin(t * 0.4) * 0.6; });
  hubGull3(K, { x: 1215, y: 64, z: -40, face: -1 });
  // inside: net drape, oars, hanging lantern, life ring on the pillar
  K.picture({ x: 1180, y: 186, z: -108, w: 188, h: 36, alpha: true, key: 'hubshednet', draw(c, w, h) { c.strokeStyle = 'rgba(190,200,170,.8)'; c.lineWidth = 1.2; for (let i = 0; i < 24; i++) { c.beginPath(); c.moveTo(i * 8, 0); c.lineTo(i * 8 + 3, h * (0.5 + 0.5 * Math.abs(Math.sin(i * 0.36)))); c.stroke(); } c.beginPath(); c.moveTo(0, 2); for (let x = 0; x <= w; x += 6) c.lineTo(x, 2 + Math.abs(Math.sin(x / w * Math.PI * 2)) * 16); c.stroke(); } });
  for (const [x, a] of [[1244, -0.3], [1256, 0.3]]) { const o = K.group({ x, y: 214, z: -104, rz: a }); K.box({ parent: o, y: 32, w: 4, h: 70, d: 4, col: '#b88a5a' }); K.box({ parent: o, y: 38, w: 12, h: 22, d: 3, col: '#c96a4a', r: 3 }); }
  K.rope({ pts: [[1180, 168, -70], [1180, 180, -70]], r: 0.8, col: '#3a3350' });
  K.box({ x: 1180, y: 196, z: -70, w: 13, h: 16, d: 13, col: '#ffe7a0', glow: 2.2, cast: false });
  K.cone({ x: 1180, y: 180, z: -70, r: 11, h: 8, col: '#3a3350', seg: 4, ry: Math.PI / 4 });
  K.light({ x: 1180, y: 196, z: -40, col: '#ffcf70', int: 1.3, dist: 260, flicker: true });
  K.glow({ x: 1180, y: 190, z: -66, r: 40, col: '#ffcf70', opacity: 0.5, pulse: 7 });
  K.torus({ x: 1294, y: 206, z: 50, r: 10, t: 3.6, col: '#e8524a' });
  for (let i = 0; i < 4; i++) K.torus({ x: 1294, y: 206, z: 50.4, r: 10, t: 3.8, arc: 0.45, col: '#fff3e0', rz: i * Math.PI / 2 });
  // --- DRIFTWIND HARBOR gateway arch to town ---
  const az = -60;
  for (const x of [1512, 1672]) {
    K.box({ x, y: 460, z: az, w: 22, h: 210, d: 22, col: '#7a5034', tex: 'planks', tile: 60, r: 2 });
    K.box({ x, y: 460, z: az, w: 30, h: 14, d: 30, col: '#a7a3c4', tex: 'stone', tile: 40, r: 3 });
    for (let i = 0; i < 4; i++) K.torus({ x, y: 400 - i * 6, z: az, r: 12.5, t: 1.8, col: '#d8b980', rx: Math.PI / 2 });
    K.rope({ pts: [[x - 10, 300, az + 12], [x - 22, 330, az + 14]], r: 0.8, col: '#5a4a3a' }); K.rope({ pts: [[x - 10, 300, az + 12], [x + 2, 330, az + 14]], r: 0.8, col: '#5a4a3a' });
    K.lathe({ x: x - 10, y: 342, z: az + 14, pts: [[0, 12], [10, 12], [13, 4], [13, 0], [0, 0]], col: '#8a5a3a', seg: 12 });
    hubFlowers3(K, x - 22, x + 2, 332, az + 14, { gap: 6, s: 0.6, dz: 8 });
  }
  const archPt = (u, off) => { const a = (1 - u) * (1 - u), b = 2 * u * (1 - u), d = u * u; return [a * 1486 + b * 1592 + d * 1698, a * (262 + off) + b * (194 + off) + d * (262 + off)]; };
  const band = []; for (let i = 0; i <= 20; i++) band.push(archPt(i / 20, 0)); for (let i = 20; i >= 0; i--) band.push(archPt(i / 20, 38));
  K.extrude({ pts: band, d: 26, z: az, col: '#2f5f9a', bevel: 2 });
  for (const off of [4, 34]) { const line = []; for (let i = 0; i <= 12; i++) { const [px, py] = archPt(i / 12, off); line.push([px, py, az + 15]); } K.rope({ pts: line, r: 1.2, col: '#fff3d6' }); }
  K.picture({ x: 1592, y: 236, z: az + 15, w: 220, h: 100, alpha: true, res: 3, key: 'hubarchtext', draw(c) {
    const s = 'DRIFTWIND HARBOR'; c.font = `800 15px ${HUB_FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#ffe9a0';
    for (let i = 0; i < s.length; i++) { const u = 0.14 + (i / (s.length - 1)) * 0.72, [px, py] = archPt(u, 19), [qx, qy] = archPt(u + 0.01, 19); c.save(); c.translate(px - 1482, py - 186); c.rotate(Math.atan2(qy - py, qx - px)); c.fillText(s[i], 0, 0); c.restore(); }
  } });
  K.extrude({ pts: [[1592, 176], [1608, 196], [1592, 220], [1576, 196]], d: 6, z: az, col: '#ffd25a', bevel: 1.5 });
  hubGull3(K, { x: 1640, y: 214, z: az, face: -1 });
  K.extrude({ pts: [[1630, 318], [1688, 318], [1700, 332], [1688, 346], [1630, 346]], d: 6, z: az + 14, col: '#d9a56a', tex: 'planks', tile: 40 });
  hubText3(K, { text: 'Town →', x: 1662, y: 332, z: az + 17.2, w: 64, h: 22, size: 14 });
  hubFlowers3(K, 1500, 1540, 460, az + 30); hubFlowers3(K, 1652, 1690, 460, az + 30, { seed: 3 });
  // flags, bunting and gulls
  K.bunting({ x1: mx, y1: 214, x2: 1066, y2: 160, z: -100, sag: 70, n: 22 });
  K.bunting({ x1: 1294, y1: 160, x2: 1512, y2: 256, z: -80, sag: 18, n: 8 });
  hubGull3(K, { x: 600, y: 120, z: -400, fly: { r: 300, sp: 0.32, rz: 0.5 } });
  hubGull3(K, { x: 1300, y: 60, z: -700, s: 0.9, fly: { r: 420, sp: -0.25, rz: 0.4 } });
  hubGull3(K, { x: 200, y: 150, z: -900, s: 0.9, fly: { r: 260, sp: 0.4, rz: 0.6 } });
  hubGull3(K, { x: 18, y: 403, z: -186, face: 1 });
  // foreground: pilings with a rope swag in the water in front of the dock (below the play area)
  for (let k = 0; k < 4; k++) {
    const x = -60 + k * 620;
    K.cyl({ x, y: 600, z: 250, r: 19, rt: 17, h: 172, col: '#5c3e2c', tex: 'bark', tile: 60 });
    K.sphere({ x, y: 428, z: 250, r: 17, sy: 0.3, col: '#7a5a42' });
    for (let i = 0; i < 3; i++) K.torus({ x, y: 446 + i * 6, z: 250, r: 19, t: 2.4, col: '#c9a26a', rx: Math.PI / 2 });
    if (k < 3) K.rope({ pts: [[x + 14, 452, 250], [x + 310, 488, 270], [x + 606, 452, 250]], r: 3.4, col: '#c9a26a' });
  }
  // sea sparkle + sun motes
  K.motes({ x1: -200, x2: 1900, y1: 120, y2: 440, z1: -400, z2: 60, n: 40, kind: 'float', col: '#fff4d0', size: 5, opacity: 0.5 });
}
// the Kitefish, as a 3D model (origin = the actor's feet)
function hubKitefish3(K) {
  const fish = buildKitefish(K);
  fish.position.z = -80;
  // The model is hovering beyond the rear edge of the landing platform.
  fish.traverse(m => { m.castShadow = false; });
  fish.rotation.y = -.23;
  fish.scale.setScalar(1.08);
  return t => {
    fish.position.y = 91 + Math.sin(t*1.6)*5;
    fish.rotation.z = Math.sin(t*1.1)*.045;
  };
}
// the pushable FRAGILE? crate (origin = bottom centre)
function hubCrate3(K, cr) {
  // The crate sits a little behind the walking line (its front face at z +17, just behind the player's middle), so the
  // player pushing it, or passing it, stays in front of it. It was centred on the line and its front hid their body.
  const w = cr.w, h = cr.h, d = 52, cz = -9, fz = cz + d / 2;
  K.box({ x: 0, y: 0, z: cz, w, h, d, col: '#c68b52', tex: 'planks', tile: 40, r: 3 });
  for (const k of [-1, 1]) K.box({ x: k * (w / 2 - 5), y: 0, z: cz, w: 8, h: h + 1, d: d + 2, col: '#8a5a34', r: 2 });
  for (const yy of [0, -(h - 7)]) K.box({ x: 0, y: yy, z: cz, w: w + 1, h: 7, d: d + 2, col: '#8a5a34', r: 2 });
  hubText3(K, { text: cr.label || '', x: 0, y: -h / 2, z: fz + 3.4, w: w - 6, h: 18, ink: '#b03a2a', size: 12.5, outline: '#f3e2c4', ow: 3 });
  for (const k of [-1, 1]) K.sphere({ x: k * (w / 2 - 5), y: -h / 2, z: fz + 2, r: 2, col: '#4a4a52', metal: 0.6 });
}
// net shed floor (the coin shelf): top surface at local y 0, x 0..w
function hubShedFloor3(K, p) {
  K.box({ x: p.w / 2, y: 16, z: -38, w: p.w + 24, h: 16, d: 160, col: '#9a6a44', tex: 'planks', tile: 60, r: 2 });
  K.box({ x: p.w / 2, y: 24, z: 42, w: p.w + 24, h: 8, d: 6, col: '#7a5034' });
  for (const x of [1, p.w - 1]) for (const z of [-12, -108]) K.box({ x, y: 210, z, w: 15, h: 194, d: 15, col: '#7a5034', tex: 'planks', tile: 50, r: 2 });
  for (const [x1, y1, x2, y2] of [[6, 30, p.w - 6, 110], [p.w - 6, 30, 6, 110]]) hubBar3(K, { x1, y1, z1: -108, x2, y2, z2: -108, r: 4, col: '#8a6040' });
  K.box({ x: p.w / 2, y: 30, z: -38, w: p.w, h: 8, d: 6, col: '#7a5034' });
}

// ---------- Main Street (3D) ----------
// an arched window on a facade facing +z (front face at z). x centre, y = sill top
function hubArchWin3(K, o) {
  const w = o.w, h = o.h, g = K.group({ x: o.x, y: o.y, z: o.z, parent: o.parent });
  hubSolid3(K, { parent: g, pts: hubArchPts(w + 14, h + 7), holes: [hubArchPts(w, h)], d: 7, z: 3.5, col: o.frame || '#fbf4e4', rough: 0.6 });
  hubSolid3(K, { parent: g, pts: hubArchPts(w, h), d: 2, z: -2, col: o.glass || '#7fb8dc', rough: 0.12, metal: 0.35, cast: false });
  if (o.curtain) for (const k of [-1, 1]) K.box({ parent: g, x: k * (w / 2 - 7), y: -2, z: -0.4, w: 12, h: h - 10, d: 2, col: o.curtain, cast: false });
  K.box({ parent: g, x: 0, y: 0, z: 1, w: 3.5, h, d: 3, col: o.frame || '#fbf4e4', cast: false });
  K.box({ parent: g, x: 0, y: -h * 0.48, z: 1, w, h: 3.5, d: 3, col: o.frame || '#fbf4e4', cast: false });
  K.box({ parent: g, x: 0, y: 6, z: 7, w: w + 22, h: 6, d: 14, col: o.frame || '#fbf4e4', r: 2 });   // sill
  K.box({ parent: g, x: 0, y: -h - 2, z: 6, w: 12, h: 12, d: 8, col: o.key || '#e4d8c0', r: 2 });   // keystone
  if (o.box) hubFlowerBox3(K, 0, 18, 6, w + 10, { parent: g });
  return g;
}
// square window with shutters
function hubSqWin3(K, o) {
  const g = K.group({ x: o.x, y: o.y, z: o.z, parent: o.parent }), w = o.w, h = o.h, f = o.frame || '#fbf4e4';
  K.box({ parent: g, x: 0, y: 0, z: 2, w: w + 12, h: h + 12, d: 5, col: f, r: 2 });
  K.box({ parent: g, x: 0, y: -6, z: 3, w, h, d: 4, col: o.glass || '#7fb8dc', rough: 0.12, metal: 0.35, glow: o.lit ? 1.2 : 0, cast: false });
  K.box({ parent: g, x: 0, y: -6, z: 5, w: 3, h, d: 3, col: f, cast: false }); K.box({ parent: g, x: 0, y: -6 - h / 2 + 1.5, z: 5, w, h: 3, d: 3, col: f, cast: false });
  K.box({ parent: g, x: 0, y: 3, z: 7, w: w + 18, h: 5, d: 12, col: f });
  if (o.shutter) for (const k of [-1, 1]) K.box({ parent: g, x: k * (w / 2 + 13), y: -4, z: 4, w: 14, h: h + 6, d: 3, col: o.shutter, tex: 'planks', tile: 40 });
  if (o.box) hubFlowerBox3(K, 0, 16, 6, w + 8, { parent: g });
  return g;
}
function hubDoor3(K, o) { // x centre, y ground, front of wall at z
  const g = K.group({ x: o.x, y: o.y || 460, z: o.z, parent: o.parent }), w = o.w, h = o.h, f = o.frame || '#f3ead6';
  const rect = (ww, hh) => [[-ww / 2, 0], [-ww / 2, -hh], [ww / 2, -hh], [ww / 2, 0]], P = o.arch ? hubArchPts : rect;
  hubSolid3(K, { parent: g, pts: P(w + 14, h + 7), holes: [P(w, h)], d: 8, z: 4, col: f });
  hubSolid3(K, { parent: g, pts: P(w, h), d: 4, z: 1, col: o.col, tex: 'planks', tile: 40 });
  for (const [px, py] of [[-w * 0.22, -h * 0.25], [w * 0.22, -h * 0.25], [-w * 0.22, -h * 0.6], [w * 0.22, -h * 0.6]]) K.box({ parent: g, x: px, y: py + 11, z: 3.6, w: w * 0.3, h: 22, d: 1.4, col: o.col, r: 0.6 });
  K.sphere({ parent: g, x: w * 0.32, y: -h * 0.45, z: 5, r: 3.6, col: '#e0b04e', metal: 0.8, rough: 0.3 });
  if (o.step) K.box({ parent: g, x: 0, y: 0, z: 14, w: w + 30, h: 6, d: 24, col: '#cfc6d8', tex: 'stone', tile: 40, r: 2 });
  return g;
}
function hubBackRow3(K) {
  const cols = HUB_ROW_COLS, roofs = HUB_ROW_ROOFS;
  let x = 150, i = 0;
  while (x < 3000) {
    const w = 150 + M3.hsh(i * 3.3) * 90, h = 250 + M3.hsh(i * 7.1) * 150, z = -620 - M3.hsh(i * 2.2) * 90, nw = Math.max(2, Math.floor(w / 58)), rows = Math.floor((h - 60) / 72);
    const windows = []; for (let r = 0; r < rows; r++) for (let k = 0; k < nw; k++) windows.push([(k - (nw - 1) / 2) * (w / nw), 70 + r * 72, 26, 34, M3.hsh(i * 11 + r * 3 + k) > 0.82]);
    K.house({ x: x + w / 2, y: 470, z, w, h, d: 140, col: cols[i % cols.length], roofCol: roofs[(i * 2) % roofs.length], roofH: 50 + M3.hsh(i) * 50, windows, door: { x: 0, w: 34, h: 56, col: roofs[(i + 1) % roofs.length] }, chimney: i % 3 === 0 ? 1 : i % 3 === 1 ? -1 : 0, frame: '#fff8ea', flowerBox: false });
    x += w + 6 + M3.hsh(i * 5.5) * 20; i++;
  }
}
function hubHillside3(K) {
  const ridge = (x1, x2, y0, z, col, amp, seed) => { const pts = [[x1, 1000], [x1, 900]]; for (let x = x1; x <= x2; x += 60) { const u = Math.min(1, (x - x1) / 900); pts.push([x, 900 - (900 - y0) * (u * u * (3 - 2 * u)) - amp * (0.5 * Math.sin(x * 0.004 + seed) + 0.3 * Math.sin(x * 0.009 + seed * 2)) * u]); } pts.push([x2, 1000]); K.extrude({ pts, d: 160, z, col, rough: 1, cast: false }); };
  const rY = (x, x1, y0, amp, seed) => { const u = Math.min(1, Math.max(0, (x - x1) / 900)); return 900 - (900 - y0) * (u * u * (3 - 2 * u)) - amp * (0.5 * Math.sin(x * 0.004 + seed) + 0.3 * Math.sin(x * 0.009 + seed * 2)) * u; };
  ridge(-300, 6000, 250, -2000, '#8cc27a', 70, 2);
  ridge(300, 7000, 60, -3800, '#a3c3cf', 140, 5);
  // a hillside village of tiny cottages and round trees
  for (let i = 0; i < 22; i++) {
    const x = 700 + i * 190 + M3.hsh(i) * 80, z = -1900 + M3.hsh(i * 5) * 60, y = rY(x, -300, 250, 70, 2) + 30 + M3.hsh(i * 3) * 40;
    K.box({ x, y, z, w: 70, h: 56, d: 60, col: HUB_ROW_COLS[i % 7], r: 3 });
    K.roof({ x, y: y - 56, z, w: 70, h: 34, d: 60, col: HUB_ROW_ROOFS[i % 5], over: 6 });
    K.sphere({ x: x + 70 + M3.hsh(i * 9) * 30, y: y - 30, z: z + 20, r: 30, col: i % 2 ? '#5aa84a' : '#4f9e52', ico: 1, flat: true });
  }
}
function hubMainSet3d(K) {
  hubSky3(K, [[-500, -720, -3400, 2.6], [700, -900, -3800, 3.2], [1800, -580, -3000, 2.2], [2900, -840, -3600, 3], [3900, -660, -3200, 2.4]]);
  hubHillside3(K);
  hubBackRow3(K);
  // the sea far below the overlook (left end), with the lighthouse islet
  K.water({ x1: -4200, x2: 400, y: 900, z1: -6000, z2: -300, col: '#2a91d0', amp: 4, opacity: 0.95, deep: '#0d3f6a' });
  K.box({ x: -300, y: 1300, z: 0, w: 600, h: 840, d: 280, col: '#9a958a', tex: 'stone', tile: 140 });
  hubLighthouse3(K, -760, -2600, 408);
  // pavement strip along the shop fronts + curb + gutter
  K.box({ x: 1250, y: 460, z: -60, w: 2500, h: 2, d: 110, col: '#d6ccb8', tex: 'tiles', tile: 60, recv: true, cast: false });
  K.box({ x: 1250, y: 460, z: 46, w: 2500, h: 3, d: 10, col: '#b9ae9a', tex: 'stone', tile: 60, cast: false });
  // ===== overlook (0-136) =====
  K.box({ x: 60, y: 460, z: -110, w: 150, h: 36, d: 40, col: '#b9b3c9', tex: 'stone', tile: 50, r: 3 });
  K.box({ x: 60, y: 424, z: -110, w: 158, h: 8, d: 46, col: '#d8d0e0', r: 2 });
  for (let x = -4; x < 136; x += 12) K.cyl({ x, y: 418, z: -110, r: 1.6, h: 26, col: '#2f4a48', metal: 0.5 });
  hubBar3(K, { x1: -10, y1: 394, z1: -110, x2: 136, y2: 394, z2: -110, r: 2.2, col: '#2f4a48', metal: 0.5 });
  { const tg = K.group({ x: 66, y: 420, z: -95 }); K.cyl({ parent: tg, y: 0, r: 7, h: 14, col: '#4a7bd8' }); K.cyl({ parent: tg, y: -14, r: 2.5, h: 30, col: '#3a3350' }); hubBar3(K, { parent: tg, x1: -16, y1: -50, x2: 18, y2: -62, r: 7, rt: 6, col: '#e0b04e', metal: 0.7, rough: 0.3 }); }
  K.cyl({ x: 26, y: 460, z: -60, r: 4.5, h: 80, col: '#7a4527', tex: 'bark' });
  K.extrude({ pts: [[4, 396], [14, 384], [66, 384], [66, 408], [14, 408]], d: 6, z: -55, col: '#d9a56a', tex: 'planks', tile: 40 });
  hubText3(K, { text: 'Dock', x: 40, y: 396, z: -51.6, w: 44, h: 18, size: 13 });
  K.barrel({ x: 104, y: 460, z: -60, s: 0.62 }); hubFlowers3(K, 92, 118, 428, -60, { gap: 7, s: 0.8 });
  // ===== Post Office (200-480): EXACTLY three front windows =====
  const pz = -40;
  K.box({ x: 340, y: 460, z: pz - 110, w: 280, h: 232, d: 220, col: '#cfe5dc', tex: 'planks', tile: 52 });
  K.box({ x: 340, y: 460, z: pz - 110, w: 286, h: 40, d: 226, col: '#bdb6cf', tex: 'stone', tile: 50 });
  for (const x of [207, 473]) for (let y = 418, k = 0; y > 236; y -= 20, k++) K.box({ x: x + (k % 2 ? 0 : (x < 300 ? 2 : -2)), y, z: pz + 1, w: k % 2 ? 14 : 18, h: 18, d: 6, col: '#f3ead6', r: 1.5 });
  K.roof({ x: 340, y: 229, z: pz - 110, w: 280, h: 66, d: 220, col: '#3f6fae', tex: 'shingle', tile: 50 });
  K.box({ x: 340, y: 232, z: pz - 110, w: 300, h: 6, d: 236, col: '#f3ead6' });
  for (let i = 0; i < 3; i++) hubArchWin3(K, { x: 245 + i * 92, y: 306, z: pz, w: 46, h: 50, frame: '#fbf4e4', glass: '#86c2e4', curtain: i === 1 ? null : '#fff1e0', box: true });
  hubDoor3(K, { x: 340, z: pz, w: 52, h: 86, col: '#2f5f9a', arch: true, step: true });
  K.box({ x: 340, y: 400, z: pz + 9, w: 20, h: 4, d: 3, col: '#e0b04e', metal: 0.8, rough: 0.3 });
  hubBoard3(K, { x: 340, y: 214, z: -20, w: 146, h: 28, col: '#fff3d6', rim: '#e0b04e', text: 'POST OFFICE', size: 18 });
  { const cg = K.group({ x: 340, y: 192, z: -24 }); K.box({ parent: cg, y: 0, w: 30, h: 20, d: 4, col: '#fff8ea', r: 2 }); K.extrude({ parent: cg, pts: [[-14, -19], [0, -9], [14, -19], [14, -17], [0, -7], [-14, -17]], d: 1, z: 2.4, col: '#8a7a6a' }); K.sphere({ parent: cg, y: -8, z: 3, r: 3.5, sz: 0.4, col: '#e8524a' }); }
  K.cyl({ x: 340, y: 164, z: pz - 110, r: 2, h: 36, col: '#3a3350' });
  const pv = K.group({ x: 340, y: 136, z: pz - 110, dynamic: true }); K.extrude({ parent: pv, pts: [[-18, -1], [14, -1], [14, -5], [22, 1], [14, 7], [14, 3], [-18, 3]], d: 2, col: '#e0b04e', metal: 0.7, rough: 0.3 });
  K.anim((t) => { pv.rotation.y = Math.sin(t * 0.3) * 0.8; });
  // red pillar mailbox
  K.box({ x: 437, y: 460, z: -18, w: 38, h: 8, d: 34, col: '#3a3350', r: 2 });
  K.cyl({ x: 437, y: 452, z: -18, r: 15, h: 42, col: '#e8524a', rough: 0.4 });
  K.sphere({ x: 437, y: 410, z: -18, r: 16, sy: 0.55, col: '#e8524a', rough: 0.4 }); K.cyl({ x: 437, y: 412, z: -18, r: 18, h: 4, col: '#c63a3a' });
  K.box({ x: 437, y: 426, z: -3, w: 20, h: 4, d: 3, col: '#2a2140' }); K.cyl({ x: 437, y: 444, z: -3, r: 5, h: 2, col: '#ffd25a', rx: Math.PI / 2 });
  // ivy + bushes
  for (let i = 0; i < 26; i++) K.sphere({ x: 204 + Math.sin(i * 1.3) * 7, y: 452 - i * 8.5, z: pz + 6, r: 6, sz: 0.5, col: i % 3 ? '#4f9e52' : '#6fbf5e', ico: 1, flat: true });
  K.bush({ x: 254, y: 460, z: pz + 26, s: 1.1 }); K.bush({ x: 398, y: 460, z: pz + 24, s: 0.8, col: '#5aa858' }); hubFlowers3(K, 226, 286, 460, pz + 40);
  // ===== Bakery (504-704) =====
  const bz = -90;
  K.box({ x: 604, y: 460, z: bz - 100, w: 200, h: 102, d: 200, col: '#c98a6a', tex: 'brick', tile: 60 });
  K.box({ x: 604, y: 358, z: bz - 100, w: 204, h: 106, d: 204, col: '#f6e6c4', tex: 'plain', tile: 100 });
  for (const [x1, y1, x2, y2] of [[506, 258, 702, 258], [506, 360, 702, 360], [508, 258, 508, 360], [700, 258, 700, 360], [604, 258, 604, 360], [508, 330, 540, 262], [700, 330, 668, 262]]) hubBar3(K, { x1, y1, z1: bz + 3, x2, y2, z2: bz + 3, r: 3.6, col: '#7a4a2e', seg: 6 });
  K.roof({ x: 604, y: 253, z: bz - 100, w: 204, h: 60, d: 204, col: '#b8584a', tex: 'shingle', tile: 44 });
  K.box({ x: 663, y: 246, z: bz - 120, w: 24, h: 60, d: 24, col: '#b0594a', tex: 'brick', tile: 40 }); K.box({ x: 663, y: 188, z: bz - 120, w: 32, h: 6, d: 32, col: '#8a4a3a' });
  hubSmoke3(K, 663, 176, bz - 120);
  hubSqWin3(K, { x: 556, y: 318, z: bz, w: 36, h: 40, box: true, frame: '#fbf4e4' });
  hubSqWin3(K, { x: 652, y: 318, z: bz, w: 36, h: 40, box: true, frame: '#fbf4e4' });
  hubBoard3(K, { x: 604, y: 345, z: bz + 5, w: 160, h: 22, col: '#4f8a6a', ink: '#fff3d6', text: 'BAKERY', size: 15 });
  // bread display window + striped awning
  K.box({ x: 550, y: 442, z: bz + 3, w: 84, h: 70, d: 6, col: '#4f8a6a', r: 2 });
  K.picture({ x: 550, y: 406, z: bz + 6.5, w: 72, h: 58, glow: 0.35, key: 'hubbread', draw(c, w, h) {
    c.fillStyle = '#7a5040'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,210,140,.45)'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#8a5a3a'; c.fillRect(0, 24, w, 3); c.fillRect(0, 48, w, 3);
    for (let i = 0; i < 4; i++) { c.fillStyle = ['#e0a050', '#c98040', '#f0c070', '#d89048'][i]; c.beginPath(); c.ellipse(10 + i * 17, 18, 8, 5.5, 0, 0, 7); c.fill(); }
    for (let i = 0; i < 3; i++) { c.fillStyle = ['#f7c5d0', '#fff3d6', '#c98040'][i]; c.beginPath(); c.arc(14 + i * 22, 42, 7, 0, 7); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(10, h); c.lineTo(34, 0); c.lineTo(44, 0); c.lineTo(20, h); c.fill();
  } });
  for (let i = 0; i < 8; i++) K.box({ x: 512 + i * 11 + 5.5, y: 376, z: bz + 16, w: 11, h: 3, d: 30, col: i % 2 ? '#fff6e0' : '#ffd25a', rx: -0.35, cast: true });
  // open doorway with warm light and the baker
  hubSolid3(K, { pts: hubOff3(hubArchPts(62, 92), 650, 460), holes: [hubOff3(hubArchPts(48, 82), 650, 460)], d: 10, z: bz + 3, col: '#f3ead6' });
  hubSolid3(K, { pts: hubOff3(hubArchPts(48, 82), 650, 460), d: 2, z: bz + 0.6, col: '#ffcf88', glow: 0.9, cast: false });
  K.box({ x: 680, y: 460, z: bz + 18, w: 6, h: 70, d: 34, col: '#4f8a6a', tex: 'planks', tile: 30, ry: 0.5 });
  K.light({ x: 650, y: 410, z: bz + 50, col: '#ffbf70', int: 0.9, dist: 230 });
  hubPerson3(K, HUB_TOWN.baker, 650, 458, bz + 6, { face: -1, s: 0.92, mood: 'happy' });
  K.box({ x: 650, y: 460, z: bz + 16, w: 76, h: 4, d: 26, col: '#cfc6b6', tex: 'stone', tile: 30 });
  K.bush({ x: 700, y: 460, z: bz + 30, s: 0.5, col: '#5aa858' });
  // ===== lamp post #1 =====
  hubLamp3(K, 600, -34);
  // ===== Bits & Bobbins (716-984) =====
  const sz = -56;
  K.box({ x: 850, y: 460, z: sz - 100, w: 268, h: 206, d: 200, col: '#f8d6e4', tex: 'planks', tile: 40 });
  for (const x of [723, 977]) K.box({ x, y: 460, z: sz + 3, w: 16, h: 206, d: 8, col: '#fff3e6', r: 2 });
  hubSolid3(K, { pts: [[704, 254], [730, 200], [970, 200], [996, 254]], d: 214, z: sz - 100, col: '#e77fa8', tex: 'shingle', tile: 40 });
  K.box({ x: 850, y: 200, z: sz - 100, w: 252, h: 8, d: 200, col: '#fff3e6', r: 2 });
  for (let x = 736; x < 970; x += 18) { K.cyl({ x, y: 192, z: sz - 4, r: 1.2, h: 10, col: '#3a3350' }); K.sphere({ x, y: 182, z: sz - 4, r: 2.6, col: '#e0b04e', metal: 0.7 }); }
  hubBoard3(K, { x: 850, y: 228, z: sz + 8, w: 180, h: 34, col: '#fff3d6', rim: '#e77fa8', text: 'Bits & Bobbins', size: 19 });
  for (const k of [-1, 1]) { K.cyl({ x: 850 + k * 104, y: 238, z: sz + 14, r: 6, h: 20, col: '#c98a5a' }); K.cyl({ x: 850 + k * 104, y: 235, z: sz + 14, r: 7.5, h: 14, col: k < 0 ? '#62c6c9' : '#ffd25a' }); }
  hubArchWin3(K, { x: 762, y: 314, z: sz, w: 40, h: 44, curtain: '#ff8fb8', box: true, frame: '#fff3e6' });
  hubArchWin3(K, { x: 938, y: 314, z: sz, w: 40, h: 44, curtain: '#ff8fb8', box: true, frame: '#fff3e6' });
  K.rope({ pts: [[796, 322, sz + 4], [850, 334, sz + 6], [904, 322, sz + 4]], r: 1, col: '#e77fa8' });
  for (const [dx, col] of [[-30, '#62c6c9'], [0, '#ffd25a'], [30, '#ff8fb8']]) K.sphere({ x: 850 + dx, y: 330 + (dx ? 0 : 4), z: sz + 6, r: 5, col });
  for (const [x, kind] of [[771, 0], [929, 1]]) {
    K.box({ x, y: 442, z: sz + 1.5, w: 82, h: 76, d: 3, col: '#fbe9f0', glow: 0.3, cast: false });
    hubSolid3(K, { pts: [[x - 46, 362], [x + 46, 362], [x + 46, 447], [x - 46, 447]], holes: [[[x - 41, 366], [x + 41, 366], [x + 41, 442], [x - 41, 442]]], d: 24, z: sz + 12, col: '#fff3e6' });
    K.box({ x, y: 442, z: sz + 12, w: 82, h: 10, d: 20, col: '#e8c0d0' });
    hubSolid3(K, { pts: [[x - 41, 366], [x + 41, 366], [x + 41, 442], [x - 41, 442]], d: 1, z: sz + 23, mat: M3.std('#cfeaf6', { opacity: 0.18, rough: 0.05, metal: 0.4 }), cast: false });
    if (kind === 0) { K.cyl({ x: x - 12, y: 430, z: sz + 12, r: 2, h: 40, col: '#c9a24a', metal: 0.6 }); K.lathe({ x: x - 12, y: 392, z: sz + 12, pts: [[0, 0], [12, 0], [10, -14], [12, -30], [5, -36], [0, -36]], col: '#7a5ac8' }); K.cone({ x: x - 12, y: 354, z: sz + 12, r: 9, h: 26, col: '#7a5ac8' }); for (let i = 0; i < 3; i++) K.box({ x: x + 22, y: 430 - i * 10, z: sz + 12, w: 24, h: 9, d: 16, col: ['#62c6c9', '#ffd25a', '#e8524a'][i], r: 3 }); }
    else for (let i = 0; i < 3; i++) { const hx = x - 26 + i * 26, hy = 400 + (i % 2) * 8; K.cyl({ x: hx, y: 430, z: sz + 12, r: 1.6, h: 430 - hy, col: '#c9a24a' }); K.cyl({ x: hx, y: hy, z: sz + 12, r: 13, h: 3, col: ['#e8524a', '#4a7bd8', '#ffd25a'][i] }); K.sphere({ x: hx, y: hy - 6, z: sz + 12, r: 7, sy: 0.8, col: ['#e8524a', '#4a7bd8', '#ffd25a'][i] }); }
  }
  hubDoor3(K, { x: 850, z: sz, w: 52, h: 82, col: '#b0405a', arch: true, frame: '#fff3e6', step: true });
  K.box({ x: 850, y: 424, z: sz + 9, w: 28, h: 12, d: 2, col: '#fff3d6', r: 1 }); hubText3(K, { text: 'OPEN', x: 850, y: 418, z: sz + 10.2, w: 26, h: 10, ink: '#e8524a', size: 9 });
  for (const x of [706, 994]) { K.cyl({ x, y: 460, z: sz + 26, r: 11, rt: 13, h: 20, col: '#c8714a' }); K.cyl({ x, y: 440, z: sz + 26, r: 2, h: 22, col: '#7a4a30' }); K.sphere({ x, y: 408, z: sz + 26, r: 15, col: '#4f9e52', ico: 2, tex: 'leaves' }); }
  // ===== café garden (1000-1112) =====
  const cz = -120;
  K.box({ x: 1056, y: 460, z: cz, w: 112, h: 40, d: 20, col: '#d0a08a', tex: 'brick', tile: 40 }); K.box({ x: 1056, y: 420, z: cz, w: 120, h: 6, d: 26, col: '#e8dcc8' });
  for (const x of [1010, 1102]) K.cyl({ x, y: 416, z: cz, r: 3, h: 64, col: '#f3ead6' });
  K.torus({ x: 1056, y: 352, z: cz, r: 46, t: 3, arc: Math.PI, col: '#f3ead6' });
  for (let i = 0; i < 26; i++) { const a = Math.PI - (i / 25) * Math.PI, r = 46 + Math.sin(i * 2.1) * 5; K.sphere({ x: 1056 + Math.cos(a) * r, y: 352 - Math.sin(a) * r, z: cz + 4, r: 8, col: i % 2 ? '#4f9e52' : '#3f8a4f', ico: 1, flat: true }); if (i % 3 === 0) K.sphere({ x: 1058 + Math.cos(a) * r, y: 352 - Math.sin(a) * r, z: cz + 11, r: 4, col: '#ff6f8d' }); }
  for (const x of [1010, 1102]) for (let y = 360; y < 414; y += 12) K.sphere({ x: x + Math.sin(y) * 4, y, z: cz + 4, r: 6, col: '#4f9e52', ico: 1, flat: true });
  K.cyl({ x: 1052, y: 460, z: cz + 50, r: 2.5, h: 92, col: '#8a6a4a' });
  K.cone({ x: 1052, y: 372, z: cz + 50, r: 48, h: 20, seg: 12, mat: M3.std('#ffffff', { map: M3.canvasTex('hubumb', 96, 8, (c) => { for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? '#fff6e0' : '#e8524a'; c.fillRect(i * 8, 0, 8, 8); } }), rough: 0.8 }) });
  K.cyl({ x: 1052, y: 460, z: cz + 50, r: 3, h: 30, col: '#3a3350' }); K.cyl({ x: 1052, y: 432, z: cz + 50, r: 26, h: 4, col: '#f3ead6' });
  K.cyl({ x: 1042, y: 428, z: cz + 50, r: 5, h: 10, col: '#ffffff' });
  for (const k of [-1, 1]) { const ch = K.group({ x: 1052 + k * 38, y: 460, z: cz + 50, ry: k * 0.4 }); K.cyl({ parent: ch, y: -26, r: 11, h: 3, col: '#e8524a' }); for (const [a, b] of [[-7, -7], [7, -7], [-7, 7], [7, 7]]) K.cyl({ parent: ch, x: a, z: b, y: 0, r: 1.2, h: 26, col: '#3a3350' }); K.box({ parent: ch, x: k * 9, y: -29, w: 2, h: 24, d: 18, col: '#3a3350' }); }
  // ===== notice board (1104-1286) + lockbox =====
  const nz = -30;
  for (const x of [1135, 1255]) K.box({ x, y: 460, z: nz - 6, w: 13, h: 166, d: 13, col: '#7a4527', tex: 'planks', tile: 40 });
  K.roof({ x: 1195, y: 300, z: nz - 6, w: 168, h: 36, d: 50, col: '#4f8a6a', tex: 'shingle', tile: 40, over: 10 });
  K.box({ x: 1195, y: 432, z: nz - 4, w: 156, h: 104, d: 10, col: '#a0623d', tex: 'planks', tile: 50, r: 3 });
  K.box({ x: 1195, y: 423, z: nz + 1.5, w: 136, h: 84, d: 2, col: '#d9b48a', tex: 'sand', tile: 60 });
  const paper = (o) => K.picture({ x: o.x, y: o.y, z: nz + 3.2 + (o.dz || 0), w: o.w, h: o.h, rz: o.rz || 0, key: o.key, res: 4, draw: o.draw });
  paper({ x: 1162, y: 365, w: 52, h: 36, rz: 0.04, key: 'hubgazette', draw(c, w, h) { c.fillStyle = '#fff8ea'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a2140'; c.font = `800 7.5px ${HUB_FONT}`; c.textAlign = 'center'; c.fillText('GAZETTE', w / 2, 8); c.fillRect(4, 11, w - 8, 1.2); c.fillStyle = 'rgba(42,33,64,.45)'; for (let i = 0; i < 5; i++) c.fillRect(4, 15 + i * 4, i % 2 ? 18 : 22, 1.6); c.fillStyle = '#a9cde0'; c.fillRect(28, 15, 20, 12); c.fillStyle = '#7da868'; c.fillRect(28, 27, 20, 5); } });
  paper({ x: 1223, y: 366, w: 54, h: 40, rz: -0.05, key: 'hubpostcard', draw(c, w, h) { c.fillStyle = '#fdf3d8'; c.fillRect(0, 0, w, h); const g = c.createLinearGradient(0, 4, 0, 36); g.addColorStop(0, '#ffd8a8'); g.addColorStop(1, '#8fd3f4'); c.fillStyle = g; c.fillRect(4, 4, 30, 32); c.fillStyle = '#4aaed8'; c.fillRect(4, 26, 30, 10); c.fillStyle = '#fff'; c.fillRect(15, 12, 6, 16); c.fillStyle = '#e8524a'; c.fillRect(15, 18, 6, 3); c.fillRect(14, 9, 8, 3); c.fillStyle = '#e8524a'; c.fillRect(39, 4, 11, 13); c.fillStyle = 'rgba(42,33,64,.5)'; for (let i = 0; i < 3; i++) c.fillRect(37, 22 + i * 5, 13, 1.5); } });
  paper({ x: 1163, y: 401, w: 46, h: 26, rz: -0.03, key: 'hublost', draw(c, w, h) { c.fillStyle = '#cfe8ff'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8524a'; c.font = `800 8px ${HUB_FONT}`; c.fillText('LOST!', 3, 10); c.fillStyle = 'rgba(42,33,64,.45)'; c.fillRect(3, 16, 22, 1.6); c.fillRect(3, 20, 18, 1.6); c.fillStyle = '#9aa3b8'; c.beginPath(); c.arc(33, 13, 4, 0, 7); c.fill(); c.fillRect(36, 12, 9, 3); c.fillStyle = '#4fb06a'; c.beginPath(); c.arc(33, 13, 1.6, 0, 7); c.fill(); } });
  for (const [x, y, col] of [[1162, 349, '#e8524a'], [1223, 348, '#ffd25a'], [1163, 390, '#4a7bd8']]) K.sphere({ x, y, z: nz + 5, r: 2.8, col });
  // the lockbox (shut until solved, then open and empty)
  K.box({ x: 1225, y: 414, z: nz + 9, w: 40, h: 22, d: 14, col: '#e0b04e', metal: 0.75, rough: 0.3, r: 3, when: () => !F('hub_lockbox'), dynamic: true });
  K.box({ x: 1225, y: 406, z: nz + 16.5, w: 10, h: 9, d: 2, col: '#8a6a2a', metal: 0.6, when: () => !F('hub_lockbox'), dynamic: true });
  for (let i = 0; i < 3; i++) K.cyl({ x: 1213 + i * 12, y: 395, z: nz + 16, r: 3, h: 2, col: '#fff8ea', rx: Math.PI / 2, when: () => !F('hub_lockbox'), dynamic: true });
  K.box({ x: 1225, y: 414, z: nz + 9, w: 40, h: 16, d: 14, col: '#8a8a9a', metal: 0.6, rough: 0.4, r: 2, when: () => F('hub_lockbox'), dynamic: true });
  K.box({ x: 1225, y: 398, z: nz + 2, w: 40, h: 14, d: 3, col: '#8a8a9a', metal: 0.6, rough: 0.4, rx: -0.5, when: () => F('hub_lockbox'), dynamic: true });
  // ===== lamp post #2 =====
  hubLamp3(K, 1330, -34);
  // ===== fruit stall (1362-1488) =====
  const fz = -110;
  for (const x of [1376, 1474]) K.cyl({ x, y: 446, z: fz - 10, r: 2.8, h: 104, col: '#8a6a4a' });
  for (let i = 0; i < 7; i++) K.box({ x: 1368 + i * 18 + 9, y: 352, z: fz + 6, w: 18, h: 3, d: 64, col: i % 2 ? '#fff6e0' : '#4fb06a', rx: -0.32 });
  for (let i = 0; i < 7; i++) K.cyl({ x: 1368 + i * 18 + 9, y: 364, z: fz + 36, r: 9, h: 18, col: i % 2 ? '#fff6e0' : '#4fb06a', rz: Math.PI / 2, open: false }).position.set(1368 + i * 18 + 9, -350, fz + 36);
  hubBoard3(K, { x: 1425, y: 316, z: fz + 2, w: 76, h: 20, text: 'FRESH FRUIT', ink: '#4f8a6a', size: 10 });
  K.box({ x: 1425, y: 446, z: fz + 10, w: 118, h: 42, d: 60, col: '#4f8a6a', tex: 'planks', tile: 40, r: 2 });
  K.box({ x: 1425, y: 404, z: fz + 10, w: 126, h: 6, d: 66, col: '#e8dcc0' });
  const fruit = ['#e8524a', '#ff9a3a', '#ffd84a', '#8fd060'];
  for (let b = 0; b < 4; b++) {
    const bx = 1381 + b * 29; K.box({ x: bx, y: 398, z: fz + 14, w: 26, h: 10, d: 30, col: '#c99a66', tex: 'planks', tile: 30 });
    for (let i = 0; i < 6; i++) K.sphere({ x: bx - 7 + (i % 3) * 7, y: 386 - (i > 2 ? 6 : 0), z: fz + 8 + (i > 2 ? 0 : 10), r: 5, col: fruit[b], rough: 0.4 });
  }
  for (const [x, t] of [[1384, '3c'], [1466, '5c']]) { K.box({ x, y: 427, z: fz + 41, w: 18, h: 11, d: 1, col: '#fff8ea' }); hubText3(K, { text: t, x, y: 421.5, z: fz + 42, w: 16, h: 10, ink: '#2a2140', size: 8 }); }
  K.torus({ x: 1392, y: 446, z: fz + 44, r: 14, t: 2.6, col: '#8a5a3a' }); for (let i = 0; i < 3; i++) K.box({ x: 1392, y: 446 + 13, z: fz + 44, w: 2, h: 26, d: 2, col: '#4a3040', rz: i * Math.PI / 3 }).position.set(1392, -446, fz + 44);
  hubPerson3(K, HUB_TOWN.vendor, 1425, 456, fz - 46, { face: -1, s: 0.92 });
  // ===== the well (1498-1662) =====
  const wz = -84;
  K.cyl({ x: 1580, y: 460, z: wz, r: 66, h: 60, col: '#a9a5c6', tex: 'stone', tile: 60, seg: 28 });
  K.torus({ x: 1580, y: 400, z: wz, r: 64, t: 7, col: '#bfbcd8', rx: Math.PI / 2, seg: 32 });
  K.cyl({ x: 1580, y: 410, z: wz, r: 56, h: 2, col: '#141026', rough: 0.15, metal: 0.3 });
  K.glow({ x: 1592, y: 412, z: wz + 10, r: 10, col: '#e0e8ff', opacity: 0.6, pulse: 2.2 });
  for (const [x, y, z] of [[1520, 420, wz + 40], [1600, 446, wz + 62], [1636, 428, wz + 40]]) K.sphere({ x, y, z, r: 9, sy: 0.4, col: '#5a9a5a', flat: true });
  for (const x of [1525, 1635]) K.box({ x, y: 406, z: wz, w: 12, h: 96, d: 12, col: '#7a4527', tex: 'planks', tile: 40 });
  hubBar3(K, { x1: 1520, y1: 327, z1: wz, x2: 1648, y2: 327, z2: wz, r: 3, col: '#8a5a3a' });
  hubBar3(K, { x1: 1562, y1: 327, z1: wz, x2: 1598, y2: 327, z2: wz, r: 10, col: '#a0623d', tex: 'bark', seg: 14 });
  hubBar3(K, { x1: 1648, y1: 327, z1: wz, x2: 1648, y2: 346, z2: wz, r: 2, col: '#3a3350' }); K.box({ x: 1648, y: 356, z: wz + 4, w: 6, h: 12, d: 6, col: '#a0623d', r: 2 });
  K.roof({ x: 1580, y: 314, z: wz, w: 150, h: 46, d: 110, col: '#c0504a', tex: 'shingle', tile: 40, over: 12 });
  const bucket = K.group({ x: 1580, y: 334, z: wz, dynamic: true });
  K.rope({ parent: bucket, pts: [[0, 0, 0], [0, 38, 0]], r: 0.9, col: '#c9a26a' });
  K.cyl({ parent: bucket, y: 54, r: 9, rt: 10, h: 16, col: '#a0623d', tex: 'planks', tile: 20 }); K.torus({ parent: bucket, y: 40, r: 9, t: 1, arc: Math.PI, col: '#3a3350' });
  K.anim((t) => { bucket.rotation.z = Math.sin(t * 1.4) * 0.05; });
  hubFlowers3(K, 1500, 1530, 460, wz + 70); hubFlowers3(K, 1630, 1660, 460, wz + 70, { seed: 2 });
  // ===== the apple tree (1756) =====
  K.tree({ x: 1760, y: 460, z: -170, s: 1.3, col: '#4f9e52', trunkH: 100 });
  for (let i = 0; i < 10; i++) K.sphere({ x: 1760 - 80 + M3.hsh(i * 5) * 160, y: 460 - 200 - M3.hsh(i * 9) * 110, z: -170 + 50 + M3.hsh(i * 3) * 40, r: 5, col: '#e8524a', rough: 0.35 });
  hubButterfly3(K, { x: 1740, y: 330, z: -60, col: '#9fd0ff' });
  // ===== yellow cottage (1804-1996) =====
  const yz = -110;
  K.box({ x: 1900, y: 460, z: yz - 90, w: 192, h: 160, d: 180, col: '#f6dc9c', tex: 'planks', tile: 46 });
  K.box({ x: 1900, y: 460, z: yz - 90, w: 196, h: 20, d: 184, col: '#bdb6cf', tex: 'stone', tile: 40 });
  K.roof({ x: 1900, y: 300, z: yz - 90, w: 192, h: 80, d: 180, col: '#4fb06a', tex: 'shingle', tile: 44 });
  K.box({ x: 1957, y: 272, z: yz - 110, w: 24, h: 60, d: 24, col: '#b0594a', tex: 'brick', tile: 40 }); K.box({ x: 1957, y: 214, z: yz - 110, w: 32, h: 6, d: 32, col: '#8a4a3a' });
  hubSmoke3(K, 1957, 200, yz - 110);
  K.torus({ x: 1900, y: 268, z: yz + 17, r: 13, t: 3, col: '#fbf4e4' }); K.cyl({ x: 1900, y: 268, z: yz + 15, r: 10, h: 2, col: '#7fbbe0', rough: 0.15, metal: 0.3, rx: Math.PI / 2 }).position.set(1900, -268, yz + 15);
  hubSqWin3(K, { x: 1845, y: 384, z: yz, w: 38, h: 44, shutter: '#4f8a6a', box: true });
  hubSqWin3(K, { x: 1955, y: 384, z: yz, w: 38, h: 44, shutter: '#4f8a6a', box: true });
  hubDoor3(K, { x: 1900, z: yz, w: 44, h: 78, col: '#e8524a', arch: true, frame: '#fff3d6', step: true });
  K.bush({ x: 1830, y: 460, z: yz + 26, s: 0.9 }); hubFlowers3(K, 1930, 1990, 460, yz + 30);
  hubCat3(K, { x: 1880, y: 226, z: yz - 90, col: '#5a5a6a', dark: '#3a3a48', face: -1 });
  // ===== garden + laundry line (2000-2120) =====
  K.fence({ x1: 2004, x2: 2118, y: 460, z: -70, h: 34, gap: 12, col: '#fbf4e4' });
  hubFlowers3(K, 2004, 2118, 460, -100, { gap: 10 });
  K.rope({ pts: [[1996, 326, -120], [2060, 344, -120], [2124, 326, -120]], r: 1, col: '#5a4a3a' });
  { const items = [[2022, '#e8524a', 0], [2046, '#fff3d6', 1], [2070, '#4a7bd8', 2], [2094, '#ffd25a', 0]];
    for (const [x, col, k] of items) { const y = 326 + Math.sin(((x - 1996) / 128) * Math.PI) * 18 - 2, cg = K.group({ x, y, z: -120, dynamic: true }); K.box({ parent: cg, y: k === 2 ? 14 : 24, w: k === 2 ? 12 : 20, h: k === 2 ? 14 : 24, d: 2, col, r: 1 }); for (const px of [-6, 6]) K.box({ parent: cg, x: px, y: 3, w: 3, h: 6, d: 4, col: '#c99a66' }); const ph = x * 0.1; K.anim((t) => { cg.rotation.x = Math.sin(t * 2.4 + ph) * 0.25; }); } }
  hubButterfly3(K, { x: 2060, y: 410, z: -40, col: '#ffd25a' }); hubButterfly3(K, { x: 2090, y: 400, z: -80, col: '#ff9ad5' });
  // Juno's dragon kite
  const kite = K.group({ x: 2170, y: 150, z: -80, dynamic: true });
  K.into(kite, () => {
    K.extrude({ pts: [[0, -28], [15, 0], [0, 30], [-15, 0]], d: 3, col: '#e8524a' });
    for (const k of [-1, 1]) K.extrude({ pts: [[k * 6, -10], [k * 30, -26], [k * 36, 2], [k * 6, 6]], d: 2, col: '#4fb06a' });
    for (const k of [-1, 1]) { K.sphere({ x: k * 5, y: -12, z: 2.5, r: 3.4, sz: 0.4, col: '#ffffff' }); K.sphere({ x: k * 5.4, y: -11.5, z: 3.5, r: 1.6, sz: 0.4, col: '#2a2140' }); }
    for (let i = 0; i < 3; i++) K.extrude({ pts: [[-5, 6 + i * 7], [0, 2 + i * 7], [5, 6 + i * 7], [0, 9 + i * 7]], d: 4, col: '#ffd25a' });
  });
  const tailBows = []; for (let i = 1; i < 8; i++) tailBows.push(K.box({ x: 2170, y: 150 + 30 + i * 11, z: -80, w: 10, h: 6, d: 2, col: i % 2 ? '#ffd25a' : '#62c6c9', dynamic: true }));
  const strGeo = new K.T.BufferGeometry(); strGeo.setAttribute('position', new K.T.BufferAttribute(new Float32Array(21 * 3), 3)); const strLine = new K.T.Line(strGeo, new K.T.LineBasicMaterial({ color: '#fff3d6' })); K.add(strLine, { dynamic: true }); strLine.frustumCulled = false;
  K.anim((t) => {
    const kx = 2170 + Math.sin(t * 0.8) * 40, ky = 150 + Math.sin(t * 1.3) * 20; kite.position.set(kx, -ky, -80); kite.rotation.z = Math.sin(t * 0.9) * 0.15;
    tailBows.forEach((b, i) => b.position.set(kx + Math.sin(t * 4 + i) * 9, -(ky + 30 + (i + 1) * 11), -80));
    const p = strLine.geometry.attributes.position, sx = 2068, sy = 380, sz = 6;
    for (let i = 0; i <= 20; i++) { const u = i / 20, x = (1 - u) * (1 - u) * sx + 2 * u * (1 - u) * (sx + 90) + u * u * kx, y = (1 - u) * (1 - u) * sy + 2 * u * (1 - u) * 260 + u * u * (ky + 28), z = sz + (-80 - sz) * u; p.setXYZ(i, x, -y, z); }
    p.needsUpdate = true;
  });
  // ===== lilac house (2124-2356) =====
  const lz = -100;
  K.box({ x: 2240, y: 460, z: lz - 100, w: 232, h: 86, d: 200, col: '#c98a7a', tex: 'brick', tile: 50 });
  K.box({ x: 2240, y: 374, z: lz - 100, w: 232, h: 112, d: 200, col: '#dccbef', tex: 'plain', tile: 90 });
  K.box({ x: 2240, y: 376, z: lz - 100, w: 240, h: 8, d: 208, col: '#f3ead6' });
  K.roof({ x: 2240, y: 262, z: lz - 100, w: 232, h: 80, d: 200, col: '#7a5ac8', tex: 'shingle', tile: 44 });
  K.box({ x: 2308, y: 246, z: lz - 120, w: 26, h: 64, d: 26, col: '#b0594a', tex: 'brick', tile: 40 }); K.box({ x: 2308, y: 182, z: lz - 120, w: 34, h: 6, d: 34, col: '#8a4a3a' });
  hubSmoke3(K, 2308, 168, lz - 120);
  hubSqWin3(K, { x: 2162, y: 334, z: lz, w: 36, h: 42, box: true });
  hubSqWin3(K, { x: 2324, y: 334, z: lz, w: 36, h: 42, box: true });
  hubSqWin3(K, { x: 2240, y: 346, z: lz, w: 50, h: 62, frame: '#fbf4e4' });
  K.box({ x: 2240, y: 354, z: lz + 26, w: 112, h: 7, d: 52, col: '#f3ead6' });
  for (let x = 2188; x <= 2292; x += 8) K.cyl({ x, y: 347, z: lz + 50, r: 1.2, h: 26, col: '#3a3350' });
  hubBar3(K, { x1: 2186, y1: 320, z1: lz + 50, x2: 2294, y2: 320, z2: lz + 50, r: 2, col: '#3a3350' });
  for (const x of [2190, 2290]) hubBar3(K, { x1: x, y1: 320, z1: lz + 2, x2: x, y2: 320, z2: lz + 50, r: 2, col: '#3a3350' });
  hubFlowerBox3(K, 2205, 318, lz + 44, 34); hubFlowerBox3(K, 2275, 318, lz + 44, 34);
  if (hubPerson3(K, HUB_TOWN.balcony, 2236, 347, lz + 20, { face: 1, s: 0.85 })) {
    const can = K.group({ x: 2262, y: 300, z: lz + 26, dynamic: true }); K.box({ parent: can, y: 6, w: 16, h: 14, d: 10, col: '#62c6c9', r: 3 }); hubBar3(K, { parent: can, x1: 7, y1: -2, x2: 18, y2: -8, r: 1.6, col: '#62c6c9' });
    K.anim((t) => { can.rotation.z = -(Math.sin(t * 0.8) > 0 ? 0.35 : 0.1); });
  }
  hubSqWin3(K, { x: 2179, y: 438, z: lz, w: 66, h: 42, shutter: '#7a5ac8', box: true });
  hubDoor3(K, { x: 2313, z: lz, w: 46, h: 80, col: '#4a7bd8', step: true });
  { // bicycle leaning on the wall
    const bk = K.group({ x: 2248, y: 460, z: lz + 22, ry: 0.05 });
    for (const wx of [-20, 20]) { K.torus({ parent: bk, x: wx, y: -14, r: 13, t: 2, col: '#3a3350' }); K.cyl({ parent: bk, x: wx, y: -14 + 1, r: 1.5, h: 2, col: '#9aa3b8', rx: Math.PI / 2 }).position.set(wx, 14, 0); }
    for (const [x1, y1, x2, y2] of [[-20, -14, -2, -14], [-2, -14, 14, -36], [14, -36, -8, -36], [-8, -36, -20, -14], [-2, -14, -10, -42], [14, -36, 20, -14], [14, -36, 12, -46]]) hubBar3(K, { parent: bk, x1, y1, x2, y2, r: 1.8, col: '#4fb06a' });
    K.box({ parent: bk, x: -10, y: -42, w: 12, h: 3, d: 6, col: '#3a3350' }); K.box({ parent: bk, x: 12, y: -46, w: 3, h: 3, d: 16, col: '#3a3350' });
    K.box({ parent: bk, x: 22, y: -44, w: 16, h: 12, d: 12, col: '#c99a66', tex: 'planks', tile: 20 }); K.sphere({ parent: bk, x: 18, y: -52, r: 3, col: '#ff6f8d' }); K.sphere({ parent: bk, x: 25, y: -53, r: 3, col: '#ffd25a' });
  }
  hubFlowers3(K, 2128, 2144, 460, lz + 20); hubFlowers3(K, 2336, 2356, 460, lz + 20, { seed: 4 });
  // ===== road closed (2366-2500) =====
  K.extrude({ pts: [[2360, 470], [2420, 440], [2500, 380], [2620, 330], [2800, 300], [2800, 470]], d: 600, z: -320, col: '#79ad6a', tex: 'grass', tile: 200 });
  K.extrude({ pts: [[2400, 462], [2450, 436], [2520, 400], [2620, 360], [2620, 376], [2530, 414], [2460, 446], [2430, 462]], d: 170, z: -120, col: '#c9a87a', tex: 'sand', tile: 100 });
  // the hill road is open now: signpost to Kestrel Hill
  K.cyl({ x: 2440, y: 460, z: -24, r: 4, h: 110, col: '#7a4527', tex: 'bark' });
  K.extrude({ pts: [[2388, 362], [2482, 362], [2498, 378], [2482, 394], [2388, 394]], d: 6, z: -18, col: '#ffd25a' });
  hubText3(K, { text: 'Kestrel Hill →', x: 2440, y: 378, z: -14.6, w: 88, h: 24, size: 12 });
  // (the lower board hangs in front of the post and of the grass bank, whose face is at z -20, so all of it reads)
  K.extrude({ pts: [[2398, 400], [2474, 400], [2474, 420], [2398, 420], [2384, 410]], d: 6, z: -14, col: '#62c6c9' });
  hubText3(K, { text: '← Main Street', x: 2432, y: 410, z: -10.6, w: 72, h: 16, size: 9 });
  for (const x of [2386, 2494]) { K.cone({ x, y: 456, z: -40, r: 9, h: 28, col: '#ff8a3a' }); K.cyl({ x, y: 444, z: -40, r: 6, h: 4, col: '#ffffff' }); K.box({ x, y: 460, z: -40, w: 24, h: 4, d: 24, col: '#ff8a3a' }); }
  for (let i = 0; i < 7; i++) K.box({ x: 2452 + (i % 4) * 9 + (i > 3 ? 4 : 0), y: 460 - (i > 3 ? 8 : 0), z: -60, w: 9, h: 8, d: 9, col: '#a9a5b8', r: 2 });
  hubBar3(K, { x1: 2458, y1: 458, z1: -50, x2: 2476, y2: 400, z2: -56, r: 2, col: '#c99a66' });
  K.bush({ x: 2480, y: 400, z: -200, s: 1.1 });
  // ===== bunting, pigeons, petals, gulls =====
  K.bunting({ x1: 482, y1: 236, x2: 714, y2: 252, z: -30, sag: 20, n: 10 });
  K.bunting({ x1: 990, y1: 256, x2: 1112, y2: 318, z: -80, sag: 14, n: 6 });
  K.bunting({ x1: 1336, y1: 266, x2: 1508, y2: 300, z: -50, sag: 16, n: 8 });
  for (const [x, z, k] of [[1092, -42, 0], [1116, -48, 1.7], [1296, -44, 3.1], [2410, -44, 4.2]]) hubPigeon3(K, x, 460, z, k);   // further back on the pavement, behind where people walk
  K.motes({ x1: 0, x2: 2500, y1: -40, y2: 460, z1: -320, z2: 80, n: 70, kind: 'fall', col: '#ffc6dc', size: 7, opacity: 0.85, add: false });
  K.motes({ x1: 0, x2: 2500, y1: 100, y2: 440, z1: -300, z2: 60, n: 40, kind: 'float', col: '#fff4d0', size: 5, opacity: 0.5 });
  hubGull3(K, { x: 700, y: 60, z: -900, fly: { r: 380, sp: 0.28, rz: 0.4 } });
  hubGull3(K, { x: 1900, y: 40, z: -1100, s: 0.9, fly: { r: 420, sp: -0.22, rz: 0.4 } });
  // ===== foreground planters (below the play area) =====
  for (const x of [250, 1540, 2180]) {
    const g = K.group({ x, y: 546, z: 230 });
    K.lathe({ parent: g, pts: [[0, 0], [52, 0], [60, -64], [66, -66], [66, -74], [0, -74]], col: '#c8714a', seg: 20 });
    for (let i = 0; i < 9; i++) K.sphere({ parent: g, x: -48 + i * 12, y: -82 - M3.hsh(i + x) * 8, z: (i % 3 - 1) * 16, r: 12, col: i % 2 ? '#3f8a4f' : '#4f9e52', ico: 1, flat: true });
    for (let i = 0; i < 8; i++) K.sphere({ parent: g, x: -44 + i * 13, y: -96 - M3.hsh(i * 3 + x) * 8, z: 14 - (i % 2) * 20, r: 6, col: HUB3_FLOWERS[i % 6] });
  }
}

// Main Street platforms
function hubPOLedge3(K, p) {   // the Post Office cornice you can stand on
  K.box({ x: p.w / 2, y: 12, z: -6, w: p.w + 8, h: 12, d: 76, col: '#f3ead6', r: 3 });
  K.box({ x: p.w / 2, y: 18, z: -10, w: p.w - 8, h: 6, d: 60, col: '#e4d8c0' });
  for (let x = 8; x < p.w; x += 12) K.box({ x, y: 24, z: 24, w: 5, h: 6, d: 6, col: '#e4d8c0' });
}
function hubLedge3(K, p) {   // flower shelf on a post beside the Post Office
  K.box({ x: p.w / 2, y: 120, z: -10, w: 13, h: 108, d: 13, col: '#7a4527', tex: 'planks', tile: 40 });
  for (const k of [-1, 1]) hubBar3(K, { x1: p.w / 2, y1: 40, z1: -10, x2: p.w / 2 + k * 28, y2: 14, z2: -10, r: 3, col: '#8a5a3a' });
  K.box({ x: p.w / 2, y: 14, z: -6, w: p.w, h: 14, d: 60, col: '#c98a5a', tex: 'planks', tile: 40, r: 3 });
  hubFlowers3(K, 8, p.w - 8, 0, -26, { gap: 9, s: 0.8, dz: 6 });
}
function hubAwning3(K, p) {   // Bits & Bobbins pink-striped awning
  const n = 10, sw = p.w / n;
  for (let i = 0; i < n; i++) K.box({ x: (i + 0.5) * sw, y: 9, z: -4, w: sw + 0.2, h: 9, d: 104, col: i % 2 ? '#fff6fa' : '#ff8fb8', rough: 0.85 });
  for (let i = 0; i < n * 2; i++) { const m = K.cyl({ x: (i + 0.5) * sw / 2, y: 9, z: 48, r: sw / 4, h: 2, col: Math.floor(i / 2) % 2 ? '#fff6fa' : '#ff8fb8', rx: Math.PI / 2, seg: 14, cast: false }); m.position.y = -10; m.scale.set(1, 1, 1); }
  for (const x of [34, p.w - 34]) hubBar3(K, { x1: x, y1: 60, z1: -52, x2: x, y2: 9, z2: 10, r: 2.6, col: '#3a3350', metal: 0.5 });
}
// shop shelves: a board on two slim posts with brackets and a brass lip
function hubShelf3(K, p) {
  K.box({ x: p.w / 2, y: 14, z: -4, w: p.w + 10, h: 14, d: 96, col: '#c08658', tex: 'planks', tile: 60, r: 3 });
  K.box({ x: p.w / 2, y: 2, z: 45, w: p.w + 10, h: 4, d: 3, col: '#e0b04e', metal: 0.75, rough: 0.3 });
  const sc = ['#e8524a', '#ffd25a', '#62c6c9', '#ff8fb8', '#7a5ac8'], n = Math.floor(p.w / 36);
  for (let i = 0; i < n; i++) {
    const x = 18 + i * (p.w - 36) / Math.max(1, n - 1), c = sc[(i + Math.round(p.x / 10)) % 5], kind = (i + Math.round(p.y / 10)) % 3;
    if (kind === 0) { K.cyl({ x, y: 0, z: -34, r: 12, h: 16, col: c }); K.cyl({ x, y: -16, z: -34, r: 13, h: 4, col: '#fff3e6' }); }
    else if (kind === 1) for (let k = 0; k < 3; k++) K.box({ x, y: -k * 6, z: -34, w: 26 - k * 2, h: 6, d: 20, col: sc[(i + k * 2) % 5], tex: 'fabric', tile: 20, r: 1.5 });
    else { K.lathe({ x, y: 0, z: -34, pts: [[0, 0], [7, 0], [8, -8], [4, -16], [5, -20], [0, -20]], col: c, seg: 14 }); K.sphere({ x, y: -24, z: -34, r: 5, col: '#ff8fb8' }); }
  }
  for (const x of [8, p.w - 8]) { K.box({ x, y: 460 - p.y, z: -46, w: 9, h: 460 - p.y - 14, d: 9, col: '#8a4a3a', tex: 'planks', tile: 40 }); hubBar3(K, { x1: x, y1: 50, z1: -44, x2: x, y2: 14, z2: 20, r: 2, col: '#8a4a3a' }); }
}
// ---------- Bits & Bobbins interior (3D) ----------
function hubShopSet3d(K) {
  const T3 = K.T, BZ = -262, LZ = -80;
  // plank floor + round rug
  K.box({ x: 480, y: 459.4, z: -60, w: 1300, h: 1, d: 400, col: '#b07048', tex: 'planks', tile: 90, cast: false });
  const rug = K.cyl({ x: 470, y: 458.8, z: -40, r: 300, h: 1, col: '#62c6c9', seg: 48, cast: false }); rug.scale.z = 0.34;
  const r2 = K.cyl({ x: 470, y: 458.4, z: -40, r: 276, h: 1, col: '#fff3e6', seg: 48, cast: false }); r2.scale.z = 0.33;
  const r3 = K.cyl({ x: 470, y: 458.0, z: -40, r: 256, h: 1, col: '#b0405a', tex: 'carpet', tile: 120, seg: 48, cast: false }); r3.scale.z = 0.32;
  for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; K.box({ x: 470 + Math.cos(a) * 232, y: 456.9, z: -40 + Math.sin(a) * 232 * 0.32, w: 7, h: 0.5, d: 7, col: '#ffd25a', ry: Math.PI / 4, cast: false }); }
  // back wall with the big arched window (a real opening: sunlight pours through)
  const archHole = hubOff3(hubArchPts(268, 216), 340, 320);
  hubSolid3(K, { pts: [[180, 470], [180, -160], [1300, -160], [1300, 470]], holes: [archHole], d: 16, z: BZ, col: '#f4d3df', tex: 'wallpaper', tile: 96 });
  hubSolid3(K, { pts: [[-400, 470], [-400, -160], [190, -160], [190, 470]], d: 16, z: LZ - 8, col: '#f4d3df', tex: 'wallpaper', tile: 96 });
  K.box({ x: 190, y: 470, z: (BZ + LZ) / 2, w: 16, h: 630, d: LZ - BZ, col: '#ecc6d4', tex: 'wallpaper', tile: 96 });
  K.box({ x: 1010, y: 470, z: -160, w: 20, h: 630, d: 200, col: '#ecc6d4', tex: 'wallpaper', tile: 96 });
  // wainscoting, chair rail, skirting (back + left sections)
  for (const [x1, x2, z] of [[190, 1300, BZ + 8], [-400, 82, LZ], [178, 190, LZ]]) {
    K.box({ x: (x1 + x2) / 2, y: 460, z: z + 4, w: x2 - x1, h: 124, d: 6, col: '#a8405a', tex: 'planks', tile: 120 });
    K.box({ x: (x1 + x2) / 2, y: 340, z: z + 8, w: x2 - x1, h: 10, d: 10, col: '#fff3e6', r: 2 });
    K.box({ x: (x1 + x2) / 2, y: 460, z: z + 8, w: x2 - x1, h: 30, d: 10, col: '#7a2a3e' });
    for (let x = x1 + 40; x < x2 - 40; x += 72) K.box({ x, y: 420, z: z + 8, w: 56, h: 62, d: 3, col: '#b44c66', r: 2 });
  }
  // ceiling, crown molding and beams
  K.box({ x: 480, y: 20, z: -80, w: 1800, h: 160, d: 380, col: '#7a2a3e', tex: 'planks', tile: 120 });
  K.box({ x: 745, y: 34, z: BZ + 14, w: 1110, h: 18, d: 16, col: '#fff3e6', r: 3 });
  K.box({ x: -105, y: 34, z: LZ + 6, w: 590, h: 18, d: 16, col: '#fff3e6', r: 3 });
  for (let x = -120; x < 1200; x += 180) K.box({ x, y: 40, z: -80, w: 26, h: 24, d: 380, col: '#5a2030', tex: 'planks', tile: 60 });
  // window frame, mullions, sill, curtains and rod
  hubSolid3(K, { pts: hubOff3(hubArchPts(292, 228), 340, 328), holes: [archHole], d: 22, z: BZ + 6, col: '#fff3e6' });
  for (const x of [295, 385]) K.box({ x, y: 320, z: BZ, w: 7, h: 200, d: 8, col: '#fff3e6' });
  K.box({ x: 340, y: 238, z: BZ, w: 268, h: 7, d: 8, col: '#fff3e6' });
  K.box({ x: 340, y: 330, z: BZ + 14, w: 300, h: 10, d: 30, col: '#fff3e6', r: 3 });
  hubBar3(K, { x1: 180, y1: 92, z1: BZ + 22, x2: 500, y2: 92, z2: BZ + 22, r: 3, col: '#c9a24a', metal: 0.7, rough: 0.3 });
  for (const k of [-1, 1]) {
    const cx = k < 0 ? 196 : 484;
    K.extrude({ pts: [[cx - 16, 92], [cx + 16, 92], [cx + 8 - k * 14, 230], [cx + 14, 330], [cx - 14, 330], [cx - 8 - k * 14, 230]], d: 14, z: BZ + 20, col: '#8a2440', tex: 'fabric', tile: 40 });
    K.torus({ x: cx - k * 6, y: 230, z: BZ + 28, r: 10, t: 2.4, col: '#e0b04e', metal: 0.7, ry: Math.PI / 2 });
  }
  // the street outside the window
  K.box({ x: 340, y: 520, z: -900, w: 1600, h: 60, d: 1000, col: '#bdb3a2', tex: 'cobble', tile: 90 });
  for (const [x, w, h, col, roof] of [[60, 200, 260, '#f6dc9c', '#4fb06a'], [290, 180, 220, '#dccbef', '#7a5ac8'], [500, 210, 280, '#cfe5dc', '#3f6fae'], [-160, 200, 240, '#f4c9b8', '#b86a5e']]) {
    K.house({ x, y: 470, z: -1000, w, h, d: 150, col, roofCol: roof, roofH: 70, windows: [[-w * 0.25, 70, 30, 40], [w * 0.25, 70, 30, 40], [-w * 0.25, 160, 30, 40], [w * 0.25, 160, 30, 40]], door: { x: 0, w: 34, h: 60, col: roof }, frame: '#fff8ea' });
  }
  K.tree({ x: 400, y: 470, z: -760, s: 0.9, col: '#5aa84a' });
  // god rays through the window
  {
    const s = hubShape3(T3, archHole), L = 330, geo = new T3.ExtrudeGeometry(s, { depth: L, bevelEnabled: false, curveSegments: 10 });
    const p = geo.attributes.position, cols = [];
    for (let i = 0; i < p.count; i++) { const z = p.getZ(i); p.setX(i, p.getX(i) + z * 0.19); p.setY(i, p.getY(i) - z * 1.19); const f = 1 - z / L; cols.push(f, f * 0.92, f * 0.75); }
    geo.setAttribute('color', new T3.Float32BufferAttribute(cols, 3)); geo.computeVertexNormals();
    const m = new T3.Mesh(geo, new T3.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.09, blending: T3.AdditiveBlending, depthWrite: false, side: T3.DoubleSide, fog: false }));
    m.position.z = BZ + 2; m.castShadow = false; m.receiveShadow = false; K.add(m);
  }
  K.motes({ x1: 220, x2: 640, y1: 120, y2: 450, z1: -250, z2: 40, n: 60, kind: 'float', col: '#fff3d0', size: 4.5, opacity: 0.6 });
  // spool pegboard + banner + framed sketches + clock on the back wall
  K.box({ x: 595, y: 316, z: BZ + 12, w: 150, h: 160, d: 8, col: '#e8c9a0', tex: 'planks', tile: 60, r: 4 });
  const sc = ['#e8524a', '#ff8fb8', '#ffd25a', '#62c6c9', '#4a7bd8', '#7a5ac8', '#4fb06a', '#ff8a4a'];
  for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) { const x = 541 + i * 22, y = 196 + r * 36; K.cyl({ x, y: y + 4, z: BZ + 22, r: 6, h: 22, col: sc[(i + r * 3) % 8], rx: 0 }); K.cyl({ x, y: y + 6, z: BZ + 22, r: 7.5, h: 3, col: '#c99a66' }); K.cyl({ x, y: y - 16, z: BZ + 22, r: 7.5, h: 3, col: '#c99a66' }); }
  K.extrude({ pts: [[600, 50], [870, 50], [858, 70], [870, 90], [600, 90], [612, 70]], d: 4, z: BZ + 12, col: '#62c6c9' });
  hubText3(K, { text: 'Outfits for Every Island', x: 735, y: 70, z: BZ + 14.4, w: 240, h: 26, ink: '#fff6e0', outline: '#2a6a70', ow: 3, size: 16 });
  for (const [fx, col] of [[732, '#ffd6e6'], [820, '#d8f0ff']]) {
    K.box({ x: fx, y: 178, z: BZ + 12, w: 56, h: 74, d: 6, col: '#c9a24a', metal: 0.6, rough: 0.35, r: 2 });
    K.picture({ x: fx, y: 141, z: BZ + 15.2, w: 44, h: 62, key: 'hubsketch' + col, draw(c, w, h) { c.fillStyle = '#fff8ea'; c.fillRect(0, 0, w, h); c.fillStyle = col; c.beginPath(); c.moveTo(22, 16); c.lineTo(34, 54); c.lineTo(10, 54); c.closePath(); c.fill(); c.strokeStyle = '#5a4a5a'; c.lineWidth = 1.2; c.stroke(); c.beginPath(); c.arc(22, 10, 5, 0, 7); c.stroke(); c.beginPath(); c.moveTo(22, 16); c.lineTo(12, 30); c.moveTo(22, 16); c.lineTo(32, 30); c.stroke(); } });
  }
  const clock = K.group({ x: 895, y: 162, z: BZ + 12, dynamic: true });
  K.cyl({ parent: clock, y: 4, r: 24, h: 8, col: '#c9a24a', metal: 0.7, rough: 0.3, rx: Math.PI / 2 }).position.set(0, 0, 0);
  K.cyl({ parent: clock, y: 3, r: 20, h: 6, col: '#fff8ea', rx: Math.PI / 2 }).position.set(0, 0, 2);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; K.sphere({ parent: clock, x: Math.cos(a) * 16, y: Math.sin(a) * 16, z: 5.5, r: 1.4, col: '#2a2140' }); }
  const hrH = K.group({ parent: clock, z: 6 }), mnH = K.group({ parent: clock, z: 7 });
  K.box({ parent: hrH, x: 0, y: 0, w: 2.6, h: 11, d: 1, col: '#2a2140' }); K.box({ parent: mnH, x: 0, y: 0, w: 1.6, h: 16, d: 1, col: '#2a2140' });
  const pend = K.group({ parent: clock, y: 24, z: 2 }); K.rope({ parent: pend, pts: [[0, 0, 0], [0, 20, 0]], r: 0.8, col: '#c9a24a' }); K.sphere({ parent: pend, y: 22, r: 4.5, sz: 0.4, col: '#e0b04e', metal: 0.8 });
  K.anim((t) => { hrH.rotation.z = -t * 0.02 - 1.2; mnH.rotation.z = -t * 0.25; pend.rotation.z = Math.sin(t * 3) * 0.3; });
  // door to the street (left section), with glass pane, OPEN sign and bell
  const dz = LZ + 4;
  hubSolid3(K, { pts: [[84, 462], [84, 348], [176, 348], [176, 462]], holes: [[[100, 460], [100, 360], [160, 360], [160, 460]]], d: 10, z: dz, col: '#fff3e6' });
  K.box({ x: 130, y: 460, z: dz - 3, w: 60, h: 100, d: 4, col: '#2f8a8a', tex: 'planks', tile: 40 });
  for (const [px, py] of [[118, 452], [142, 452]]) K.box({ x: px, y: py, z: dz - 0.5, w: 18, h: 30, d: 1.5, col: '#277474' });
  K.box({ x: 130, y: 346, z: dz + 2, w: 96, h: 8, d: 12, col: '#e0b04e', metal: 0.6, rough: 0.35 });
  K.box({ x: 130, y: 462, z: dz + 26, w: 80, h: 2, d: 36, col: '#c9a24a', tex: 'fabric', tile: 20, cast: false });
  K.box({ x: 130, y: 410, z: dz, w: 40, h: 30, d: 2, col: '#cfe8f4', rough: 0.1, metal: 0.4, glow: 0.4 });
  K.box({ x: 130, y: 438, z: dz + 1, w: 36, h: 14, d: 1.5, col: '#fff3d6' }); hubText3(K, { text: 'OPEN', x: 130, y: 431, z: dz + 2, w: 32, h: 12, ink: '#e8524a', size: 9 });
  K.sphere({ x: 150, y: 414, z: dz + 2, r: 3.6, col: '#e0b04e', metal: 0.8, rough: 0.3 });
  K.cyl({ x: 130, y: 348, z: dz + 6, r: 0.8, h: 10, col: '#3a3350' }); K.lathe({ x: 130, y: 338, z: dz + 6, pts: [[0, 12], [6, 12], [5, 4], [2, 0], [0, 0]], col: '#e0b04e', metal: 0.8, rough: 0.3 });
  // fabric-bolt cubby with the sleeping shop cat
  K.box({ x: 44, y: 430, z: LZ + 14, w: 76, h: 288, d: 40, col: '#8a4a3a', tex: 'planks', tile: 50, r: 2 });
  for (let r = 0; r < 6; r++) { K.box({ x: 44, y: 186 + r * 46, z: LZ + 30, w: 64, h: 38, d: 12, col: '#5a2a2a' }); for (let i = 0; i < 3; i++) K.cyl({ x: 24 + i * 20, y: 185 + r * 46, z: LZ + 34, r: 8, h: 32, col: sc[(r * 3 + i * 5) % 8], tex: 'fabric', tile: 20 }); }
  hubCat3(K, { x: 44, y: 142, z: LZ + 14, col: '#f0f0f6', dark: '#9aa0b8', sleep: true });
  // garment rack
  const rz = LZ + 26;
  for (const x of [186, 262]) K.cyl({ x, y: 460, z: rz, r: 2.6, h: 130, col: '#c9a24a', metal: 0.7, rough: 0.3 });
  hubBar3(K, { x1: 186, y1: 330, z1: rz, x2: 262, y2: 330, z2: rz, r: 2.6, col: '#c9a24a', metal: 0.7, rough: 0.3 });
  for (const x of [186, 262]) K.box({ x, y: 460, z: rz, w: 8, h: 4, d: 40, col: '#c9a24a', metal: 0.7 });
  for (let i = 0; i < 5; i++) { const gx = 196 + i * 14, col = sc[(i * 3 + 1) % 8]; K.torus({ x: gx, y: 334, z: rz, r: 3, t: 0.8, arc: Math.PI, col: '#5a4a5a', ry: Math.PI / 2 }); K.box({ x: gx, y: 390, z: rz, w: 5, h: 52, d: 30, col, tex: 'fabric', tile: 20, r: 2 }); }
  // dress forms wearing the window outfits
  const form = (x, top, hat) => {
    const g = K.group({ x, y: 460, z: -150 });
    K.cyl({ parent: g, y: 0, r: 26, rt: 22, h: 9, col: '#e0b04e', metal: 0.7, rough: 0.3 });
    K.cyl({ parent: g, y: -9, r: 2.5, h: 52, col: '#c9a24a', metal: 0.7 });
    K.lathe({ parent: g, y: -60, pts: [[0, 0], [20, 0], [15, -24], [21, -48], [17, -60], [5, -66], [0, -66]], col: top, tex: 'fabric', tile: 30 });
    K.sphere({ parent: g, y: -142, r: 13, col: '#e9e2cf' });
    if (hat === 'wizard') { K.cyl({ parent: g, y: -150, r: 18, h: 3, col: '#7a5ac8' }); K.cone({ parent: g, y: -153, r: 12, h: 40, col: '#7a5ac8' }); K.sphere({ parent: g, x: 4, y: -170, z: 8, r: 2.6, col: '#ffd25a', glow: 1 }); }
    else { K.cyl({ parent: g, y: -150, r: 20, h: 3, col: '#2f5f9a' }); K.sphere({ parent: g, y: -156, r: 12, sy: 0.7, col: '#2f5f9a' }); K.box({ parent: g, y: -150, w: 34, h: 6, d: 10, col: '#2f5f9a', r: 2 }); }
    K.box({ parent: g, x: 26, y: -58, z: 10, w: 18, h: 12, d: 1, col: '#fff8ea', rz: 0.2 });
  };
  form(300, '#7a5ac8', 'wizard'); form(420, '#fff3d6', 'pirate');
  hubText3(K, { text: '80', x: 326, y: 396, z: -139, w: 14, h: 10, size: 8, ink: '#2a2140', rz: 0.2 }); hubText3(K, { text: '60', x: 446, y: 396, z: -139, w: 14, h: 10, size: 8, ink: '#2a2140', rz: 0.2 });
  // Mabel's fitting dais (she stands on it at y 380)
  const dais = K.cyl({ x: 690, y: 460, z: -96, r: 134, h: 80, col: '#b0405a', tex: 'fabric', tile: 40, seg: 40 }); dais.scale.z = 0.72;
  const rim = K.torus({ x: 690, y: 380, z: -96, r: 134, t: 3.5, seg: 48, col: '#e0b04e', metal: 0.7, rough: 0.3, rx: Math.PI / 2 }); rim.scale.y = 0.72;
  for (let i = 0; i < 14; i++) { const a = Math.PI * (0.08 + i / 13 * 0.84); K.sphere({ x: 690 + Math.cos(a) * 136, y: 392, z: -96 + Math.sin(a) * 136 * 0.72, r: 7, sy: 1.2, col: i % 2 ? '#ffd25a' : '#ff8fb8' }); }
  { const rg = K.group({ x: 604, y: 380, z: -150 }); K.box({ parent: rg, y: 0, w: 52, h: 38, d: 34, col: '#c9a24a', metal: 0.7, rough: 0.35, r: 4 }); K.box({ parent: rg, y: -38, z: -6, w: 40, h: 14, d: 10, col: '#f3ead6', r: 2 }); hubText3(K, { parent: rg, text: '¢ 25', x: 0, y: -45, z: -0.6, w: 36, h: 12, ink: '#2a2140', size: 9 }); for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) K.cyl({ parent: rg, x: -15 + i * 10, y: -22 + r * 10 + 2, z: 17, r: 3, h: 2, col: '#fff3e6', rx: Math.PI / 2 }); }
  K.sphere({ x: 790, y: 366, z: -130, r: 9, col: '#e8524a', sy: 0.8 });
  for (let i = 0; i < 5; i++) K.sphere({ x: 784 + i * 3, y: 352, z: -130, r: 1.5, col: hubSc(i) });
  // the cheval mirror (looking glass)
  const mz = -54;
  for (const k of [-1, 1]) { K.box({ x: 895 + k * 44, y: 460, z: mz, w: 8, h: 150, d: 8, col: '#c9a24a', metal: 0.7, rough: 0.3 }); K.box({ x: 895 + k * 44, y: 460, z: mz, w: 12, h: 4, d: 44, col: '#c9a24a', metal: 0.7 }); }
  const mg = K.group({ x: 895, y: 335, z: mz, rx: -0.06 });
  hubSolid3(K, { parent: mg, pts: hubOff3(hubArchPts(80, 184), 0, 92), holes: [hubOff3(hubArchPts(60, 166), 0, 84)], d: 10, col: '#c9a24a', metal: 0.75, rough: 0.28, bevel: 2 });
  hubSolid3(K, { parent: mg, pts: hubOff3(hubArchPts(60, 166), 0, 84), d: 2, z: -1, col: '#dfeefa', metal: 1, rough: 0.04 });
  K.sphere({ parent: mg, y: -94, z: 4, r: 7, col: '#e0b04e', metal: 0.8, rough: 0.3 });
  // pendant lamps
  for (const [x, z, col] of [[300, -120, '#62c6c9'], [420, -120, '#62c6c9'], [700, -80, '#ff8fb8']]) {
    const lg = K.group({ x, y: 0, z, dynamic: true });
    K.rope({ parent: lg, pts: [[0, -20, 0], [0, 62, 0]], r: 0.8, col: '#3a3350' });
    K.lathe({ parent: lg, y: 84, pts: [[0, 22], [6, 22], [7, 18], [22, 2], [24, 0], [0, 0]].map(([r, y]) => [r, -y]), col, seg: 20, side: T3.DoubleSide });
    K.sphere({ parent: lg, y: 84, r: 6, col: '#fff6c8', glow: 3 });
    K.light({ parent: lg, x: 0, y: 96, z: 0, col: '#ffd9a0', int: x > 600 ? 0.8 : 1.2, dist: 360 });
    const ph = x * 0.01; K.anim((t) => { lg.rotation.z = Math.sin(t * 0.8 + ph) * 0.025; });
  }
  // foreground: velvet swags in the top corners, a basket of yarn bottom-left
  for (const k of [-1, 1]) {
    const cx = k < 0 ? -40 : 1000;
    K.extrude({ pts: [[0, -40], [170, -40], [110, 6], [40, 14], [30, 90], [44, 190], [0, 200]].map(([x, y]) => [cx - k * x, y]), d: 18, z: 140, col: '#8a2440', tex: 'fabric', tile: 40 });
    K.rope({ pts: [[cx - k * 168, -36, 152], [cx - k * 110, 8, 152], [cx - k * 36, 16, 152]], r: 2.4, col: '#e0b04e' });
    K.sphere({ x: cx - k * 36, y: 180, z: 150, r: 9, sy: 1.5, col: '#e0b04e', metal: 0.5 });
  }
  { const g = K.group({ x: 60, y: 520, z: 210 });
    K.cyl({ parent: g, y: 0, r: 52, rt: 58, h: 46, col: '#c99a5a', tex: 'planks', tile: 30 });
    for (const [x, y, col] of [[-26, -56, '#62c6c9'], [2, -64, '#ff8fb8'], [30, -54, '#ffd25a']]) K.sphere({ parent: g, x, y, z: 6, r: 17, col, tex: 'fabric', tile: 20 });
    hubBar3(K, { parent: g, x1: 8, y1: -50, x2: 24, y2: -96, z1: 10, z2: 4, r: 1.6, col: '#c9a24a' }); }
}
// ---------- wire the 3D sets into the scenes ----------
Object.assign(SCENES.hub_dock, {
  floorZ: [-200, 140],
  env3d: { sky: ['#3b8fde', '#7fc4f2', '#ffe8c8'], fog: ['#e8e4dc', 1800, 9500], sun: ['#ffe6bf', 3.1, [-0.55, 0.75, 0.5]], hemi: ['#cfe8ff', '#b08a60', 1.05], bloom: [0.34, 0.55, 0.86] },
  set3d(K) { hubDockSet3d(K); },
});
SCENES.hub_dock.plats[0].model3d = hubShedFloor3;
SCENES.hub_dock.actors[0].model3d = hubKitefish3;
SCENES.hub_dock.crates[0].model3d = hubCrate3;
Object.assign(SCENES.hub_main, {
  floorZ: [-700, 140],
  env3d: { sky: ['#3b8fde', '#86c8f2', '#ffe6c4'], fog: ['#ecdcc6', 1900, 9000], sun: ['#ffe2b8', 3.1, [-0.55, 0.75, 0.5]], hemi: ['#cfe8ff', '#a08a70', 1.05] },
  set3d(K) { hubMainSet3d(K); },
});
SCENES.hub_main.plats[0].model3d = hubAwning3;
SCENES.hub_main.plats[1].model3d = hubPOLedge3;
SCENES.hub_main.plats[2].model3d = hubLedge3;
Object.assign(SCENES.hub_shop, {
  floorZ: [-262, 140],
  env3d: { sky: ['#6cbaea', '#bfe4f6', '#ffe6c4'], fog: ['#ffe6c4', 3000, 14000], sun: ['#ffe2b0', 1.7, [-0.12, 0.76, -0.64]], hemi: ['#ffe4d8', '#6a3a3a', 0.75], env: 0.4, exposure: 1.0, bloom: [0.42, 0.6, 0.82], grade: { sat: 1.1, con: 1.05, vig: 0.38, warm: [1.06, 1.0, 0.94], cool: [0.96, 0.96, 1.04] } },
  set3d(K) { hubShopSet3d(K); },
});
for (const p of SCENES.hub_shop.plats) p.model3d = hubShelf3;
// the old 2D sparkle/petal overlays only belong to the 2D fallback
for (const id of ['hub_dock', 'hub_main', 'hub_shop']) { const f = SCENES[id].fx; SCENES[id].fx = function (c) { if (hub3on()) return; f.call(this, c); }; }

// ============================================================
// THE SAGA COMES HOME (v3): Driftwind Harbor changes as the stamps grow.
//   - first arrival: a Gale glider swoops over the dock and drops an emblem
//   - Kestrel Hill (new street): Corvina Kestrel's statue (Gale File hub_statue),
//     Fennick Quill's chart shop (the Gale's harbor spy), the Whisker & Wing pet shop,
//     and The Gull's Nest (hangout + 3 head-to-head mini-games)
//   - Old Pim's logbook (Gale File hub_logbook) in his sea chest in the net-shed loft
//   - all 8 story stamps: the Stormcrown rises, Fennick is unmasked, flag saga_crown_risen
// Debug/test: hubDebugStamps(n) fakes the first n of the 8 story stamps.
// ============================================================
const HUB_STORY_ISLES = ['cove', 'moss', 'frost', 'comet', 'hollow', 'volt', 'colossus', 'tangle'];
const HUB_ISLE_NAMES = { cove: 'Tidewhistle Cove', moss: 'Glowmoss Hollow', frost: 'Frostgear Peak', comet: 'the Comet Line', hollow: 'Hollowmoor Manor', volt: 'Voltage Bay', colossus: 'Colossus Cay', tangle: 'Tanglewatch' };
const HUB_ISLE_DETAIL = { cove: 'the tides', moss: 'the glowing moss', frost: 'the blizzard', comet: 'the comet train', hollow: 'the ghosts', volt: 'the superheroes', colossus: 'the giants', tangle: 'the clocks' };
const HUB = { glider: null, drop: null, rise: 0, rising: false, fenFly: null, pigeon: null, bbRun: 0, pending: null, cutBusy: false };
function hubSagaN() { return S && S.stamps ? HUB_STORY_ISLES.filter((id) => S.stamps.includes(id)).length : 0; }
function hubRisen() { return F('saga_crown_risen'); }
// the finale is finished: the winds are home, the storm is gone and the Stormcrown is parked in the bay
function hubWon() { return !!(S && S.stamps && S.stamps.includes('crown')); }
// story stage key: changes the 3D sets (storm size, posters, the Stormcrown). 'R' = the Stormcrown has risen, 'W' = the saga is won
function hubStage() { const n = hubSagaN(); return hubWon() ? 'W' : hubRisen() ? 'R' : n >= 8 ? '8' : n >= 7 ? '7' : n >= 5 ? '5' : n >= 3 ? '3' : n >= 1 ? '1' : '0'; }
function hubStormLevel() { return { 0: 0, 1: 1, 3: 2, 5: 3, 7: 4, 8: 4, R: 5, W: 0 }[hubStage()]; }
function hubLastIsle() { if (!S) return null; for (let i = S.stamps.length - 1; i >= 0; i--) if (HUB_STORY_ISLES.includes(S.stamps[i])) return S.stamps[i]; return null; }
function hubIsleName(id) { return (ISLANDS[id] && ISLANDS[id].name) || HUB_ISLE_NAMES[id] || id; }
// test helper: pretend the player has the first n story stamps (no rewards, no cutscenes)
function hubDebugStamps(n) { if (!S) return; S.stamps = S.stamps.filter((id) => !HUB_STORY_ISLES.includes(id)).concat(HUB_STORY_ISLES.slice(0, n)); saveGame(); updateHud(); return hubStage(); }

// ---------- the Gale emblem (2D) ----------
function hubEmblem2d(c, x, y, r, col = '#c9a24a', ink = '#3a4256') {
  c.save(); c.translate(x, y);
  c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fillStyle = ink; c.fill(); c.lineWidth = r * 0.22; c.strokeStyle = col; c.stroke();
  c.strokeStyle = '#fff3d6'; c.lineWidth = r * 0.16; c.lineCap = 'round';
  c.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI * 2.4, rr = r * 0.62 * (1 - i / 30); const px = Math.cos(a) * rr, py = Math.sin(a) * rr; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke();
  c.beginPath(); c.moveTo(-r * 0.55, r * 0.2); c.quadraticCurveTo(-r * 0.1, r * 0.45, r * 0.45, r * 0.18); c.stroke();
  c.restore();
}

// ---------- items ----------
ITEMS.hub_emblem = { name: 'Brass Gust Emblem', desc: 'Dropped by a strange glider over the dock. A swirl of wind inside a brass ring.',
  read: () => ({ title: 'The brass emblem', style: 'paper', text: 'A heavy brass ring with a swirl of wind stamped in the middle. Captain Wren went pale when she saw it.\nOn the back, scratched very small: *“Mind the harbor, Q. — V.”*' }),
  icon(c) { hubEmblem2d(c, 32, 32, 22); } };
ITEMS.hub_atlas = { name: 'Pocket Atlas', desc: 'Fennick Quill’s little book of island tips. Read it when you’re stuck.',
  read: () => ({ title: 'Fennick’s Pocket Atlas', style: 'book', text: HUB_STORY_ISLES.map((id) => `*${hubIsleName(id)}:* ${HUB_TIPS[id]}`).join('\n') + '\n— With compliments, F. Quill, Mapmaker' }),
  icon(c) { rr(c, 14, 10, 36, 44, 4); fs(c, '#2f5f9a'); rr(c, 18, 14, 28, 36, 2); fs(c, '#e9d2a8', 1.5); c.beginPath(); c.moveTo(32, 18); c.lineTo(36, 32); c.lineTo(32, 46); c.lineTo(28, 32); c.closePath(); fs(c, '#e8524a', 1.5); } };
ITEMS.hub_logbook = { name: 'Pim’s Old Logbook', desc: 'A salt-stained logbook from thirty years ago. The truth about Corvina Kestrel is inside.',
  read: () => ({ title: 'Logbook of P. Tumble, dockhand', style: 'book', text: SAGA.hub_logbook.text }),
  icon(c) { rr(c, 12, 12, 40, 42, 4); fs(c, '#7a4527'); rr(c, 16, 15, 34, 36, 2); fs(c, '#e9d6a8', 1.5); for (let y = 22; y < 46; y += 6) { c.beginPath(); c.moveTo(20, y); c.lineTo(46, y); c.lineWidth = 1.4; c.strokeStyle = '#8a7a6a'; c.stroke(); } c.beginPath(); c.arc(32, 33, 5, 0, TAU); c.lineWidth = 2; c.strokeStyle = '#2f5f9a'; c.stroke(); } };
const HUB_TIPS = {
  cove: 'Tides follow the moon, and so do clever clocks. Watch the water marks on the pilings.',
  moss: 'Dark places hide glowing paths. A little light shows a lot.',
  frost: 'Weather comes in fronts. When warm air meets cold, things get exciting.',
  comet: 'Never trust a conductor who checks his watch too often. Tick, tock.',
  hollow: 'Ghosts are mostly drafts and creaky floorboards. Mostly.',
  volt: 'Everybody there has a secret identity. Everybody.',
  colossus: 'Giants are only as big as the stories told about them.',
  tangle: 'When the clocks disagree, believe the sundial.',
};

// ---------- Gale Files ----------
SAGA.hub_statue = { n: 1, island: 'hub', style: 'letter', title: 'Harbor Watch, Report One',
  text: 'To the Captain, from your Quill.\nThe statue on Kestrel Hill still stands. The townsfolk polish her boots on Sundays and leave sea-pinks at her feet. The plaque says she was “lost to the Great Squall.” Lost! Ha.\nYou asked if anyone here still remembers her. Answer: all of them. An old dockhand called Pim climbs the hill every evening and says nothing at all. Odd fellow.\nThe Kitefish has a new rider. Young. Keen. Very useful. I shall sell them things and smile.\nMy disguise is splendid. Nobody suspects a man with good handwriting.\n— Q.' };
// The finale (crown.js, crownReveal) reads lines of this logbook aloud, word for word: keep the two in step.
SAGA.hub_logbook = { n: 18, island: 'hub', style: 'book', title: 'Pim’s Logbook: The Year After the Squall',
  text: 'Day 1. The Squall took Corvina’s kite. Her tow-line SNAPPED. I was holding it. Nobody cut it. Nobody let go.\nDay 2. Rowed out at first light. I will row out every morning at first light until I find her.\nDay 9. Rowed to the Reef of Teeth. Nothing but gulls.\nDay 74. Found a copper goggle buckle in a fishing net. Hers? I am keeping it.\nDay 211. The harbor master says to stop looking. I said no. Politely. Then I said it again, louder.\nDay 365. One whole year of mornings. Still nothing. They are building her a statue on the hill.\nIf she is out there, she must think we let go of her. We never did. I never did.\nCorvina, if you ever read this: the line snapped. We looked. I looked. Come home.' };

// ---------- badges ----------
Object.assign(BADGES, {
  hub_snap_win: { name: 'Flag Fast', desc: 'Beat Marlo at Signal Snap in The Gull’s Nest.' },
  hub_hoop_win: { name: 'Hoop Hero', desc: 'Beat Tess at Kite Hoops in The Gull’s Nest.' },
  hub_stack_win: { name: 'Tower Power', desc: 'Beat Bo at Crate Stack in The Gull’s Nest.' },
  hub_arcade_champ: { name: 'Nest Champion', desc: 'Hold the top score on all three Gull’s Nest machines.' },
  hub_pet_first: { name: 'Best Friends', desc: 'Get your first pet.' },
  hub_pet_all: { name: 'Whole Menagerie', desc: 'Own all six pets from Whisker & Wing.' },
  hub_files_all: { name: 'Gale Archivist', desc: 'Collect every Gale File in the islands.' },
  hub_crown: { name: 'Storm Watcher', desc: 'See the Stormcrown rise over Driftwind Harbor.' },
  hub_logbook: { name: 'Never Stopped Looking', desc: 'Bring Old Pim his logbook.' },
  hub_boo: { name: 'Boo!', desc: 'Scare off Bramble & Brine.', secret: true },
});
const HUB_PET_IDS = ['hub_crab', 'hub_seal', 'hub_kitelet', 'hub_moth', 'hub_tortoise', 'hub_drizzle'];
function hubCheckBadges() {
  if (!S) return;
  storyFixSave();
  if (S.pets.length) badge('hub_pet_first');
  if (HUB_PET_IDS.every((id) => S.pets.includes(id))) badge('hub_pet_all');
  const all = Object.keys(SAGA);
  if (all.length && all.every((id) => S.saga.includes(id))) badge('hub_files_all');
  if (hubRisen()) badge('hub_crown');
}

// ---------- people (new) ----------
Object.assign(HUBLOOK, {
  fennick: { skin: '#e7b48e', hair: 'curly', hairColor: '#c98a3a', hat: 'ranger', hatColor: '#6a5a3a', shirt: '#e9d2a8', pattern: 'plaid', extra: 'vest', extraColor: '#5a6274', scarf: '#c9a24a', pants: '#3a3350', shoes: '#4a3424', glasses: 'round', mustache: '#c98a3a', body: 'tall', eyes: 'happy' },
  fennickGale: { skin: '#e7b48e', hair: 'curly', hairColor: '#c98a3a', hat: 'goggles', hatColor: '#c9a24a', shirt: '#5a6274', pattern: 'stripe', extra: 'cape', extraColor: '#3a4256', scarf: '#c9a24a', pants: '#2a2838', shoes: '#4a3424', glasses: 'shades', mustache: '#c98a3a', body: 'tall', eyes: 'round' },
  bramble: { skin: '#c98d62', hair: 'bald', hairColor: '#2a1a14', beard: '#3a2a22', hat: 'beanie', hatColor: '#3a4256', shirt: '#5a6274', pattern: 'stripe', extra: 'vest', extraColor: '#3a4256', pants: '#2a2838', shoes: '#3b2f4a', body: 'round', eyes: 'sleepy' },
  brine: { skin: '#f2c9a0', hair: 'spiky', hairColor: '#e8524a', hat: 'beanie', hatColor: '#3a4256', shirt: '#5a6274', pattern: 'stripe', extra: 'vest', extraColor: '#3a4256', pants: '#2a2838', shoes: '#3b2f4a', body: 'small', eyes: 'wide' },
  fern: { skin: '#a86e48', hair: 'bun', hairColor: '#e8e8f0', hat: 'flower', hatColor: '#ff8fb8', shirt: '#4fb06a', pattern: 'dots', extra: 'apron', extraColor: '#fff3d6', pants: '#7a5238', glasses: 'round', body: 'round', eyes: 'happy' },
  marlo: { skin: '#7a4e32', hair: 'curly', hairColor: '#2a1a14', hat: 'headphones', hatColor: '#62c6c9', shirt: '#ff8a5b', pattern: 'stripe', pants: '#2f5f9a', body: 'small', eyes: 'wide' },
  tess: { skin: '#f8dcc0', hair: 'bob', hairColor: '#f0d27a', hat: 'cap', hatColor: '#e8524a', shirt: '#62c6c9', pattern: 'star', pants: '#3a3350', freckles: true, body: 'small', eyes: 'happy' },
  bo: { skin: '#c98d62', hair: 'spiky', hairColor: '#2a1a14', hat: 'none', shirt: '#ffd25a', pattern: 'plain', extra: 'overalls', extraColor: '#4a7bd8', pants: '#4a7bd8', body: 'small', eyes: 'round' },
});

// ---------- storm + Stormcrown (3D, shared by the outdoor scenes) ----------
// the storm grows on the horizon with the stamps; level 0..4, 5 = the Stormcrown has risen
function hubStorm3(K, o) {
  const L = hubStormLevel(); if (!L) return;
  const cx = o.cx, z = o.z || -5200, y0 = o.y || 330;
  const dark = M3.std('#5c6378', { rough: 1 }), darker = M3.std('#3c4258', { rough: 1 }), lit = M3.std('#8a90a8', { rough: 1 });
  const n = [0, 5, 9, 14, 20, 22][L], spread = [0, 700, 1000, 1400, 1900, 2100][L], hgt = [0, 120, 200, 320, 460, 520][L];
  for (let i = 0; i < n; i++) {
    const u = n > 1 ? i / (n - 1) : 0.5, x = cx + (u - 0.5) * spread * 2 + (M3.hsh(i * 3.7) - 0.5) * 160;
    const y = y0 - Math.sin(u * Math.PI) * hgt * (0.6 + M3.hsh(i * 1.9) * 0.5) - M3.hsh(i * 5.1) * 60, r = 110 + M3.hsh(i * 7.3) * 120 + L * 25;
    K.sphere({ x, y, z: z + M3.hsh(i) * 300, r, sy: 0.62, ico: 1, flat: true, mat: i % 3 === 0 ? lit : i % 2 ? dark : darker, cast: false, recv: false });
  }
  // a dark rain curtain under the biggest storms
  if (L >= 3) K.box({ x: cx, y: y0 + 160, z: z + 200, w: spread * 1.4, h: 220, d: 10, mat: M3.std('#4a5068', { opacity: 0.35, rough: 1 }), cast: false, recv: false });
  // lightning flickers inside the clouds
  if (L >= 3) for (let i = 0; i < (L >= 4 ? 3 : 2); i++) {
    const gx = cx + (i - 1) * spread * 0.6, gy = y0 - hgt * 0.5, s = K.glow({ x: gx, y: gy, z: z + 400, r: 420, col: '#cfe0ff', opacity: 0 });
    const ph = i * 2.3; K.anim((t) => { const k = (t * 0.37 + ph) % 4; s.material.opacity = k < 0.08 || (k > 0.16 && k < 0.22) ? 0.95 : 0; });
  }
  // at level 4 (7-8 stamps) the fortress's spires are faintly visible inside the storm
  if (L === 4) {
    const g = K.group({ x: cx, y: y0 - hgt * 0.45, z: z + 150 }), m = M3.std('#2e3348', { rough: 1, opacity: 0.85 });
    for (const [dx, h] of [[-160, 180], [-60, 260], [40, 320], [150, 220], [240, 150]]) K.cone({ parent: g, x: dx, y: 40, r: 34, h, mat: m, seg: 6, cast: false });
    K.sphere({ parent: g, x: 0, y: 60, r: 260, sy: 0.25, mat: m, cast: false });
  }
}
// the Stormcrown itself: a floating fortress-island with kite-wing sails, brass rings and a glowing gust core.
// mode 'static' (risen, baked), 'rise' (dynamic: follows HUB.rise during the cutscene) or 'parked' (after the finale: sitting on the water, calm, no storm ring)
function hubStormcrown3(K, o) {
  const dyn = o.mode === 'rise', parked = o.mode === 'parked', g = K.group({ x: o.x, y: o.y, z: o.z, s: o.s || 1, dynamic: dyn });
  const rock = M3.std('#4a4a5e', { rough: 0.95, flat: true }), rock2 = M3.std('#3a3a4e', { rough: 0.95, flat: true }), wall = M3.std('#6a7088', { rough: 0.7, tex: 'stone' });
  const brass = M3.std('#c9a24a', { metal: 0.8, rough: 0.3 }), sail = M3.std('#5a6274', { rough: 0.8 }), sail2 = M3.std('#3a4256', { rough: 0.8 });
  K.into(g, () => {
    // the upside-down rock under the fortress (under water once it is parked)
    if (!parked) K.cone({ x: 0, y: 420, r: 330, h: 420, mat: rock, seg: 9, rx: Math.PI });
    K.sphere({ y: 20, r: 340, sy: 0.18, ico: 1, mat: rock2 });
    if (!parked) for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; K.cone({ x: Math.cos(a) * 200, y: 180, z: Math.sin(a) * 160, r: 80, h: 180, mat: rock, seg: 6, rx: Math.PI }); }
    // fortress: walls, towers with spires, the crown keep
    K.cyl({ y: 0, r: 260, h: 70, mat: wall, seg: 16 });
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, x = Math.cos(a) * 240, z = Math.sin(a) * 200; K.cyl({ x, y: -40, z, r: 34, h: 150, mat: wall, seg: 10 }); K.cone({ x, y: -190, z, r: 42, h: 90, mat: sail2, seg: 8 }); }
    K.cyl({ y: -60, r: 120, rt: 100, h: 220, mat: wall, seg: 14 });
    // the crown: brass points around the keep
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; K.cone({ x: Math.cos(a) * 104, y: -280, z: Math.sin(a) * 104, r: 18, h: 70, mat: brass, seg: 5 }); }
    K.torus({ y: -282, r: 108, t: 9, mat: brass, rx: Math.PI / 2, seg: 30 });
    // kite-wing sails
    for (const k of [-1, 1]) K.extrude({ pts: [[k * 120, -230], [k * 560, -420], [k * 470, -250], [k * 600, -170], [k * 140, -110]], d: 8, mat: k < 0 ? sail : sail2, z: 0 });
    // the gust core
    K.sphere({ y: -330, r: 46, col: parked ? '#ffe9a8' : '#bfe8ff', glow: 2.6, cast: false });
  });
  const core = K.glow({ x: o.x, y: o.y - 330 * (o.s || 1), z: o.z + 60, r: 260 * (o.s || 1), col: parked ? '#ffd98a' : '#9fdcff', opacity: parked ? 0.35 : 0.5, pulse: 1.4 });
  if (parked) return g;
  // a ring of storm cloud orbiting the fortress
  const ring = K.group({ x: o.x, y: o.y - 60 * (o.s || 1), z: o.z, s: o.s || 1, dynamic: true }), cm = M3.std('#4c536a', { rough: 1 });
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; K.sphere({ parent: ring, x: Math.cos(a) * 560, y: Math.sin(i * 1.7) * 30, z: Math.sin(a) * 300, r: 120 + M3.hsh(i) * 60, sy: 0.45, ico: 1, flat: true, mat: cm, cast: false, recv: false }); }
  K.anim((t) => { ring.rotation.y = t * 0.06; });
  if (dyn) {
    const by = g.position.y, rby = ring.position.y, cy = core.position.y;
    K.anim(() => { const k = HUB.rise, e = k * k * (3 - 2 * k), dy = (1 - e) * 900; g.position.y = by - dy; ring.position.y = rby - dy; core.position.y = cy - dy; g.visible = ring.visible = core.visible = k > 0 || hubRisen(); g.rotation.z = Math.sin(k * 9) * 0.02 * (1 - k); });
  }
  return g;
}
// which version of the sky to build for this stage (cx = centre x of the storm in world units)
function hubSkyStory3(K, cx, z = -5200, y = 330, seaY = null) {
  const st = hubStage();
  // after the finale: clear sky, and the Stormcrown parked out in the bay wherever the sea is in view
  if (st === 'W') { if (seaY != null) hubStormcrown3(K, { x: cx + 520, y: seaY, z: z + 1400, s: 0.62, mode: 'parked' }); return; }
  if (st === 'R') { hubStormcrown3(K, { x: cx, y: y - 330, z: z + 1400, s: 0.95, mode: 'static' }); return; }
  hubStorm3(K, { cx, z, y });
  if (st === '8') hubStormcrown3(K, { x: cx, y: y - 330, z: z + 1400, s: 0.95, mode: 'rise' });
}
// sky colour shifts with the storm
function hubEnvStage(base) {
  const L = hubStormLevel(), e = { ...base };
  if (L >= 2) e.sky = L >= 5 ? ['#3a3f66', '#7a7aa8', '#e8b890'] : L >= 4 ? ['#4a5878', '#8a9ab8', '#e8d0b0'] : L >= 3 ? ['#5a80b0', '#9ab8d0', '#f0dcc0'] : ['#4c90cc', '#8cc0e0', '#fbe2c4'];
  if (L >= 3) { e.sun = [L >= 5 ? '#ffd0a0' : '#f0e0c8', L >= 5 ? 2.4 : 2.6, base.sun ? base.sun[2] : [-0.55, 0.75, 0.5]]; e.fog = [L >= 5 ? '#b8a8b8' : '#c8c8cc', 1800, 9000]; }
  return e;
}

// ---------- the Gale glider (arrival cutscene) ----------
function hubGlider3(K, a) {
  const g = K.group({ dynamic: true }), wing = M3.std('#5a6274', { rough: 0.7 }), rib = M3.std('#c9a24a', { metal: 0.7, rough: 0.35 });
  K.into(g, () => {
    K.extrude({ pts: [[70, -40], [-60, -50], [-110, -40], [-40, -36]], d: 150, mat: wing, z: 0 });
    hubBar3(K, { x1: 60, y1: -40, x2: -120, y2: -44, z1: 0, z2: 0, r: 2, mat: rib, col: '#c9a24a' });
    for (const k of [-1, 1]) hubBar3(K, { x1: -20, y1: -40, z1: k * 56, x2: -10, y2: -6, z2: k * 6, r: 1.4, col: '#c9a24a' });
    K.box({ x: -10, y: 0, w: 46, h: 16, d: 18, col: '#3a4256', r: 6 });   // pilot pod
    K.sphere({ x: 8, y: -12, r: 9, col: '#c9a24a', metal: 0.7, rough: 0.3 });
    K.torus({ x: -40, y: -44, z: 62, r: 14, t: 3, col: '#c9a24a', metal: 0.7 });
    K.sphere({ x: -40, y: -44, z: 62, r: 9, col: '#bfe8ff', glow: 1.4, cast: false });
  });
  return (t, dt, act) => { g.rotation.z = Math.sin(t * 3) * 0.08 + (act.tilt || 0); g.rotation.x = Math.sin(t * 2.2) * 0.12; g.scale.x = act.dir || -1; };
}
function hubGlider2d(c, t) {
  c.save(); c.rotate(Math.sin(t * 3) * 0.08);
  c.beginPath(); c.moveTo(70, -40); c.lineTo(-90, -70); c.lineTo(-130, -40); c.lineTo(-40, -28); c.closePath(); fs(c, '#5a6274', 2.5);
  rr(c, -34, -16, 46, 16, 6); fs(c, '#3a4256'); hubEmblem2d(c, -60, -48, 10);
  c.restore();
}
function hubEmblem3(K, o) {
  const g = K.group({ x: o.x, y: o.y, z: o.z || 0, s: o.s || 1, parent: o.parent, dynamic: !!o.dynamic, when: o.when });
  K.cyl({ parent: g, y: 0, r: 12, h: 3, col: '#3a4256', rx: Math.PI / 2 }).position.set(0, 0, 0);
  K.torus({ parent: g, y: 0, r: 12, t: 2.6, col: '#c9a24a', metal: 0.8, rough: 0.3 });
  K.picture({ parent: g, x: 0, y: 0, z: 2.2, w: 22, h: 22, alpha: true, key: 'hubemblem', draw(c, w, h) { hubEmblem2d(c, w / 2, h / 2, w * 0.45); } });
  return g;
}
// a paper poster on a wall (Gale propaganda or WANTED)
function hubPoster3(K, o) {
  return K.picture({ x: o.x, y: o.y, z: o.z, w: o.w || 46, h: o.h || 60, rz: o.rz || 0, ry: o.ry || 0, key: 'hubposter' + o.kind + (o.w || 46), res: 3, draw(c, w, h) { hubPosterArt(c, w, h, o.kind); } });
}
function hubPosterArt(c, w, h, kind) {
  if (kind === 'gale') {
    c.fillStyle = '#3a4256'; c.fillRect(0, 0, w, h); c.fillStyle = '#c9a24a'; c.fillRect(2, 2, w - 4, 2); c.fillRect(2, h - 4, w - 4, 2);
    hubEmblem2d(c, w / 2, h * 0.36, w * 0.28);
    c.fillStyle = '#fff3d6'; c.textAlign = 'center'; c.font = `800 ${w * 0.15}px ${HUB_FONT}`; c.fillText('THE WIND', w / 2, h * 0.72); c.fillText('HAS A PRICE', w / 2, h * 0.86);
  } else {
    c.fillStyle = '#f2e2b8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#7a5a3a'; c.lineWidth = 1.5; c.strokeRect(2, 2, w - 4, h - 4);
    c.fillStyle = '#a0302a'; c.textAlign = 'center'; c.font = `800 ${w * 0.2}px ${HUB_FONT}`; c.fillText('WANTED', w / 2, h * 0.17);
    // two silhouettes: one huge, one tiny
    c.fillStyle = '#5a6274'; c.beginPath(); c.arc(w * 0.34, h * 0.36, w * 0.11, 0, TAU); c.fill(); rr(c, w * 0.18, h * 0.44, w * 0.32, h * 0.26, 6); c.fill();
    c.beginPath(); c.arc(w * 0.72, h * 0.5, w * 0.07, 0, TAU); c.fill(); rr(c, w * 0.63, h * 0.55, w * 0.18, h * 0.15, 4); c.fill();
    c.fillStyle = '#3a2414'; c.font = `800 ${w * 0.11}px ${HUB_FONT}`; c.fillText('BRAMBLE', w * 0.34, h * 0.82); c.fillText('& BRINE', w * 0.68, h * 0.82);
    c.font = `700 ${w * 0.085}px ${HUB_FONT}`; c.fillText('Reward: 1 pie', w / 2, h * 0.94);
  }
}

// ============================================================
// PETS (sold at Whisker & Wing on Kestrel Hill). Each 3D model is ≤ 8 meshes and ≤ 50px.
// ============================================================
Object.assign(PETS, {
  hub_crab: { name: 'Teacup Crab', desc: 'A tiny hermit crab who lives in a chipped teacup.', price: 40, where: 'Whisker & Wing, Kestrel Hill', fly: false,
    lines: ['Snip snip! (That means hello.)', 'This cup is NOT for tea. It’s my house.', 'I pinched a cloud once. It got away.', 'Sideways is the best ways!'],
    model3d(K) {
      const cup = K.lathe({ x: -3, y: 0, pts: [[0, 0], [8, 0], [12, -4], [13, -16], [11.5, -16], [10.5, -5], [0, -5]], col: '#fff8ee', seg: 16 });
      K.torus({ x: -16, y: -10, r: 4, t: 1.4, col: '#7fb8e8', ry: 0 });
      const body = K.sphere({ x: 6, y: -12, r: 7, sy: 0.75, col: '#e8603a' });
      const cl = K.sphere({ x: 14, y: -8, z: 5, r: 3.6, sx: 1.3, col: '#f07048' }), cr = K.sphere({ x: 14, y: -8, z: -5, r: 3.6, sx: 1.3, col: '#f07048' });
      const el = K.sphere({ x: 9, y: -22, z: 3, r: 2.2, col: '#1e1a2a' }), er = K.sphere({ x: 9, y: -22, z: -3, r: 2.2, col: '#1e1a2a' });
      return (t, dt, p) => { const s = 1 + Math.max(0, Math.sin(t * 5)) * 0.25; cl.scale.set(3.6 * 1.3 * s, 3.6, 3.6); cr.scale.set(3.6 * 1.3 * (2.25 - s), 3.6, 3.6); cup.rotation.z = Math.sin(t * 2.4) * 0.06; body.position.y = 12 + Math.abs(Math.sin(t * 3)) * 1.2; el.position.y = er.position.y = 22 + Math.sin(t * 6) * 0.6; };
    },
    draw(c, t) { rr(c, -16, -16, 22, 16, 5); fs(c, '#fff8ee', 2); c.beginPath(); c.arc(-18, -9, 4, 0, TAU); c.lineWidth = 2; c.strokeStyle = '#7fb8e8'; c.stroke(); ell(c, 6, -12, 8, 6); fs(c, '#e8603a', 2); const s = Math.max(0, Math.sin(t * 5)) * 2; ell(c, 15, -8, 4 + s, 3); fs(c, '#f07048', 1.5); circ(c, 8, -21, 2); fs(c, '#1e1a2a'); circ(c, 4, -21, 2); fs(c, '#1e1a2a'); } },
  hub_seal: { name: 'Pudding the Seal Pup', desc: 'A round, happy harbor seal pup. Claps for everything.', price: 60, where: 'Whisker & Wing, Kestrel Hill', fly: false,
    lines: ['Arf! Arf! (Translation: fish?)', 'I’m not round, I’m extra huggable.', '*happy flipper clapping*', 'I can balance a ball on my nose. I just don’t own a ball.'],
    model3d(K) {
      const g = K.group({ dynamic: true });
      K.sphere({ parent: g, x: -2, y: -10, r: 11, sx: 1.5, sy: 0.9, col: '#a9b4c8' });
      const head = K.sphere({ parent: g, x: 12, y: -20, r: 8.5, col: '#b8c2d4' });
      K.sphere({ parent: g, x: 19, y: -19, r: 3.6, col: '#e9eef6' });
      for (const k of [-1, 1]) K.sphere({ parent: g, x: 16, y: -24, z: k * 3.6, r: 1.8, col: '#1e1a2a' });
      const fl = K.sphere({ parent: g, x: 6, y: -4, z: 9, r: 4, sx: 1.4, sy: 0.4, col: '#8a96ac' });
      K.sphere({ parent: g, x: -18, y: -4, r: 4, sx: 1.6, sy: 0.4, col: '#8a96ac' });
      return (t) => { head.position.y = 20 + Math.sin(t * 2.2) * 1.5; fl.rotation.x = Math.sin(t * 8) * 0.5; g.scale.y = 1 + Math.sin(t * 2.2) * 0.03; };
    },
    draw(c, t) { ell(c, -2, -10, 16, 10); fs(c, '#a9b4c8', 2); circ(c, 12, -20 + Math.sin(t * 2.2), 8.5); fs(c, '#b8c2d4', 2); circ(c, 19, -19, 3.5); fs(c, '#e9eef6', 1.5); circ(c, 15, -23, 1.8); fs(c, '#1e1a2a'); ell(c, 4, -3, 6, 3); fs(c, '#8a96ac', 1.5); } },
  hub_kitelet: { name: 'Kitelet', desc: 'Half fish, half kite, all wiggle. A baby of the wind.', price: 75, where: 'Whisker & Wing, Kestrel Hill', fly: true,
    lines: ['Wheee! Wind is my favourite flavour.', 'I’m a fish. I’m a kite. I’m a FISHKITE.', 'Did someone say updraft?', 'Hold my string! I don’t have a string. Hold my tail!'],
    model3d(K) {
      const g = K.group({ dynamic: true });
      K.extrude({ parent: g, pts: [[16, 0], [0, -13], [-12, 0], [0, 13]], d: 4, col: '#ff8a4a' });
      K.extrude({ parent: g, pts: [[-10, 0], [-20, -8], [-17, 0], [-20, 8]], d: 3, col: '#ffd25a' });
      K.sphere({ parent: g, x: 7, y: -3, z: 2.6, r: 2.4, col: '#fff' }); K.sphere({ parent: g, x: 7.6, y: -3, z: 4, r: 1.3, col: '#1e1a2a' });
      const bows = []; for (let i = 0; i < 3; i++) bows.push(K.box({ parent: g, x: -24 - i * 7, y: 4 + i * 3, w: 5, h: 3, d: 2, col: i % 2 ? '#62c6c9' : '#e8524a' }));
      return (t) => { g.rotation.z = Math.sin(t * 2.6) * 0.18; g.position.y = Math.sin(t * 3.1) * 3; bows.forEach((b, i) => { b.position.y = -(4 + i * 3) + Math.sin(t * 6 + i) * 2.5; }); };
    },
    draw(c, t) { c.save(); c.rotate(Math.sin(t * 2.6) * 0.18); c.beginPath(); c.moveTo(16, 0); c.lineTo(0, -13); c.lineTo(-12, 0); c.lineTo(0, 13); c.closePath(); fs(c, '#ff8a4a', 2); c.beginPath(); c.moveTo(-10, 0); c.lineTo(-20, -8); c.lineTo(-20, 8); c.closePath(); fs(c, '#ffd25a', 1.5); circ(c, 7, -3, 2.4); fs(c, '#fff', 1); circ(c, 7.6, -3, 1.2); fs(c, '#1e1a2a'); for (let i = 0; i < 3; i++) { c.fillStyle = i % 2 ? '#62c6c9' : '#e8524a'; c.fillRect(-27 - i * 7, 2 + i * 3 + Math.sin(t * 6 + i) * 2.5, 5, 3); } c.restore(); } },
  hub_moth: { name: 'Lampwick Moth', desc: 'A soft, sleepy moth whose wings glow like a lantern.', price: 90, where: 'Whisker & Wing, Kestrel Hill', fly: true,
    lines: ['I’m a night-light with legs.', 'Bzzt. Is that a lamp? Excuse me. EXCUSE ME.', 'Don’t worry, I’m the shy glowy kind.', 'I followed a lantern home once. It was the moon.'],
    model3d(K) {
      const g = K.group({ dynamic: true });
      K.sphere({ parent: g, x: 0, y: 0, r: 5, sx: 1.7, col: '#f4e6c8' });
      K.sphere({ parent: g, x: 8, y: -2, r: 4, col: '#fff3dc' });
      const wl = K.sphere({ parent: g, x: -2, y: -4, z: 10, r: 10, sx: 0.9, sy: 0.12, col: '#ffe28a', glow: 1.3, cast: false });
      const wr = K.sphere({ parent: g, x: -2, y: -4, z: -10, r: 10, sx: 0.9, sy: 0.12, col: '#ffe28a', glow: 1.3, cast: false });
      for (const k of [-1, 1]) hubBar3(K, { parent: g, x1: 10, y1: -4, z1: k * 1.5, x2: 15, y2: -12, z2: k * 5, r: 0.6, col: '#8a6a4a', cast: false });
      return (t) => { const f = Math.sin(t * 9) * 0.6; wl.rotation.x = f; wr.rotation.x = -f; g.position.y = Math.sin(t * 2.4) * 3; wl.material.emissiveIntensity = 1.1 + Math.sin(t * 2) * 0.3; };
    },
    draw(c, t) { const f = Math.abs(Math.sin(t * 9)) * 0.6 + 0.4; c.fillStyle = 'rgba(255,226,138,.35)'; circ(c, 0, 0, 20); c.fill(); ell(c, -2, -6, 10, 9 * f); fs(c, '#ffe28a', 1.5); ell(c, 0, 0, 8, 5); fs(c, '#f4e6c8', 2); circ(c, 8, -2, 4); fs(c, '#fff3dc', 1.5); } },
  hub_tortoise: { name: 'Beacon the Lighthouse Tortoise', desc: 'A slow, wise tortoise with a tiny lighthouse on his shell. It blinks when he’s happy.', price: 110, where: 'Whisker & Wing, Kestrel Hill', fly: false,
    lines: ['…Hello. (I am going as fast as I can.)', 'My lamp blinks when I’m happy. Blink. Blink.', 'Slow and steady keeps boats off the rocks.', 'I’ve been to every island. Eventually.'],
    model3d(K) {
      K.sphere({ x: 0, y: -8, r: 14, sy: 0.6, col: '#6a8a4a', flat: true, ico: 1 });
      K.cyl({ x: 0, y: -14, r: 4.5, rt: 3.5, h: 18, col: '#fff3e6' });
      const lamp = K.box({ x: 0, y: -32, w: 6, h: 6, d: 6, col: '#ffd25a', glow: 2, cast: false });
      K.cone({ x: 0, y: -38, r: 5, h: 5, col: '#e8524a' });
      const head = K.sphere({ x: 15, y: -8, r: 5, col: '#9ab070' });
      for (const k of [-1, 1]) K.box({ x: k * 8, y: 0, w: 6, h: 5, d: 22, col: '#8aa064', r: 2 });
      return (t) => { lamp.material.emissiveIntensity = Math.sin(t * 2.5) > 0.2 ? 2.4 : 0.2; head.position.x = 15 + Math.sin(t * 0.9) * 2; };
    },
    draw(c, t) { ell(c, 0, -8, 15, 9); fs(c, '#6a8a4a', 2); rr(c, -4, -30, 8, 18, 2); fs(c, '#fff3e6', 1.5); rr(c, -3, -36, 6, 6, 1); fs(c, Math.sin(t * 2.5) > 0.2 ? '#ffd25a' : '#c9a24a', 1.5); circ(c, 16, -8, 5); fs(c, '#9ab070', 1.5); } },
  hub_drizzle: { name: 'Drizzle the Cloud Puff', desc: 'A small, squishy rain cloud. Rains a little when it’s sad, which is never, because it’s with you.', price: 140, where: 'Whisker & Wing, Kestrel Hill', fly: true,
    lines: ['Puff! (I’m happy.) Drizzle. (I’m sad.) Puff!', 'I rained on a picnic once. They were very nice about it.', 'I’m mostly cloud and a little bit cuddle.', 'That big storm up there? Not my cousin. Probably.'],
    model3d(K) {
      const g = K.group({ dynamic: true });
      K.sphere({ parent: g, x: -8, y: 2, r: 9, col: '#f4f8ff', ico: 1 });
      K.sphere({ parent: g, x: 2, y: -4, r: 12, col: '#ffffff', ico: 1 });
      K.sphere({ parent: g, x: 12, y: 2, r: 8, col: '#eef3ff', ico: 1 });
      for (const x of [4, 10]) K.sphere({ parent: g, x, y: -2, z: 10, r: 1.8, col: '#2a2140' });
      K.sphere({ parent: g, x: 8, y: 2, z: 10, r: 2.2, col: '#ffb3c8' });
      return (t) => { g.position.y = Math.sin(t * 2) * 3; g.scale.set(1 + Math.sin(t * 3) * 0.05, 1 - Math.sin(t * 3) * 0.05, 1); };
    },
    draw(c, t) { const y = Math.sin(t * 2) * 3, B = [[-8, 2, 9], [2, -4, 12], [12, 2, 8]]; c.fillStyle = INK; for (const [x, yy, r] of B) { circ(c, x, yy + y, r + 2); c.fill(); } c.fillStyle = '#ffffff'; for (const [x, yy, r] of B) { circ(c, x, yy + y, r); c.fill(); } circ(c, 4, -1 + y, 1.8); fs(c, '#2a2140'); circ(c, 10, -1 + y, 1.8); fs(c, '#2a2140'); circ(c, 13, 3 + y, 2.2); c.fillStyle = '#ffb3c8'; c.fill(); } },
});
for (const id of HUB_PET_IDS) { const p = PETS[id]; p.icon = (c) => { c.save(); c.translate(32, p.fly ? 34 : 50); c.scale(1.25, 1.25); p.draw(c, T || 0, { x: 0, y: 0, face: 1 }); c.restore(); }; }
// a pet as a scene prop (the shop pens): wraps the pet's model3d in an actor model
function hubPetProp3(id) {
  return (K, a) => { const fake = { x: 0, y: 0, face: 1, hop: 0, moving: false, t: 0 }; let up = null; const g = K.group({ y: PETS[id].fly ? -24 : 0, z: HUB_PET_Z[id] || 0, s: 1.3, dynamic: true }); K.into(g, () => { up = PETS[id].model3d(K, fake); }); return (t, dt) => { fake.t = t; g.rotation.y = -0.5 + Math.sin(t * 0.4 + a.x) * 0.3; if (up) up(t, dt, fake); }; };
}
function hubBuyPet(id, free) {
  const p = PETS[id]; if (!p) return false;
  if (S.pets.includes(id)) { S.pet = id; PET.sid = null; saveGame(); toast(`${p.name} is following you now.`); return true; }
  if (!free && (S.coins || 0) < p.price) { sfx('wrong'); toast(`You need ${p.price - (S.coins || 0)} more coins for ${p.name}.`); return false; }
  if (!free) { S.coins -= p.price; updateHud(); sfx('coin'); }
  givePet(id); hubCheckBadges(); snapPhoto(`{name} and ${p.name}: best friends!`, 'hub_pet_' + id);
  return true;
}
// the pet shop counter: a grid of pets with live previews
function hubOpenPetShop() {
  const list = HUB_PET_IDS.map((id) => ({ id, ...PETS[id] }));
  const render = () => {
    openModal(`<div class="panel shop"><div class="panel-head"><h2>Whisker &amp; Wing</h2><span class="coins-pill"><i class="coin-ico"></i>${S.coins || 0}</span><button class="btn small" id="bClose">Close</button></div>
      <div class="outfit-grid">${list.map((o, i) => { const own = S.pets.includes(o.id); return `<div class="outfit shopitem"><canvas width="160" height="140" data-pet="${o.id}"></canvas><span>${esc(o.name)}</span><button class="btn small ${own ? '' : 'primary'}" data-i="${i}">${own ? (S.pet === o.id ? 'With you' : 'Take along') : `Buy · ${o.price}`}</button></div>`; }).join('')}</div>
      <p class="hint">Pets follow you to every island. Click your pet to hear what it’s thinking. Switch pets in your Journal.</p></div>`, 'shop-modal');
    const cvs = [...UI.modalBody.querySelectorAll('canvas[data-pet]')];
    const anim = () => { if (!cvs.length || !cvs[0].isConnected) return; for (const cv of cvs) { const c = cv.getContext('2d'), p = PETS[cv.dataset.pet]; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 160, 140); c.fillStyle = '#ffe8c8'; c.fillRect(0, 0, 160, 140); c.fillStyle = '#e8c99a'; c.fillRect(0, 112, 160, 28); c.translate(80, p.fly ? 70 : 112); c.scale(2.2, 2.2); c.lineJoin = 'round'; c.lineCap = 'round'; try { p.draw(c, T, { x: 0, y: 0, face: 1 }); } catch (e) { } } requestAnimationFrame(anim); };
    anim();
    UI.modalBody.querySelectorAll('.shopitem .btn').forEach((b) => b.onclick = () => { const o = list[+b.dataset.i]; if (hubBuyPet(o.id)) render(); });
    $('bClose').onclick = closeModal;
  };
  render();
}

// ============================================================
// THE GULL'S NEST ARCADE: three head-to-head games against the harbor kids.
// Each runs in a puzzle panel; game logic lives in step(st, dt) so tests can drive it.
// ============================================================
// real maritime signal flags (International Code of Signals) — the legend card teaches them
const HUB_FLAG_COL = { b: '#1f4fa8', r: '#d8322e', y: '#f6c933', w: '#ffffff' };
const HUB_FLAG_SET = ['A', 'B', 'D', 'E', 'F', 'H', 'K', 'P'];
function hubFlag2d(c, L, x, y, w, h) {
  const C = HUB_FLAG_COL, swallow = L === 'A' || L === 'B';
  c.save(); c.translate(x, y);
  c.beginPath(); if (swallow) { c.moveTo(0, 0); c.lineTo(w, 0); c.lineTo(w * 0.72, h / 2); c.lineTo(w, h); c.lineTo(0, h); } else c.rect(0, 0, w, h); c.closePath();
  c.save(); c.clip();
  const R = (col, a, b, cc, d) => { c.fillStyle = col; c.fillRect(a, b, cc, d); };
  if (L === 'A') { R(C.w, 0, 0, w / 2, h); R(C.b, w / 2, 0, w / 2, h); }
  else if (L === 'B') R(C.r, 0, 0, w, h);
  else if (L === 'D') { R(C.y, 0, 0, w, h); R(C.b, 0, h * 0.25, w, h * 0.5); }
  else if (L === 'E') { R(C.b, 0, 0, w, h / 2); R(C.r, 0, h / 2, w, h / 2); }
  else if (L === 'F') { R(C.w, 0, 0, w, h); c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w, h / 2); c.lineTo(w / 2, h); c.lineTo(0, h / 2); c.closePath(); c.fillStyle = C.r; c.fill(); }
  else if (L === 'H') { R(C.w, 0, 0, w / 2, h); R(C.r, w / 2, 0, w / 2, h); }
  else if (L === 'K') { R(C.y, 0, 0, w / 2, h); R(C.b, w / 2, 0, w / 2, h); }
  else if (L === 'P') { R(C.b, 0, 0, w, h); R(C.w, w / 3, h / 3, w / 3, h / 3); }
  c.restore();
  c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
  c.restore();
}
function hubPzBg(c, w, h, top, bot) { c.fillStyle = vgrad(c, 0, h, [top, bot]); c.fillRect(0, 0, w, h); }
function hubPzText(c, s, x, y, size, col = '#fff6e0', align = 'center') { c.font = `800 ${size}px ${HUB_FONT}`; c.textAlign = align; c.textBaseline = 'middle'; c.lineWidth = 4; c.strokeStyle = INK; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); }
const HUB_GAMES = {
  snap: { name: 'Signal Snap', kid: 'Marlo', badge: 'hub_snap_win', w: 640, h: 400,
    rules: 'A flag goes up the mast. Find it on the flag card, then click its letter before Marlo shouts it. 7 rounds. Faster answers score more.',
    table: [['Marlo', 1150], ['Captain Wren', 960], ['Juno', 720], ['Postmaster Gully', 540], ['Dot', 380]],
    init: () => ({ round: 0, you: 0, opp: 0, pts: 0, phase: 'ready', pt: 0, flag: null, opts: [], oppAt: 2, oppWrong: false, oppOut: false, msg: 'Get ready…', over: false, endT: 0, won: false }),
    step(st, dt) {
      st.pt += dt;
      if (st.phase === 'ready' && st.pt > 0.9) {
        let L; do { L = rnd(HUB_FLAG_SET); } while (L === st.flag);
        const others = HUB_FLAG_SET.filter((x) => x !== L).sort(() => Math.random() - 0.5).slice(0, 3);
        Object.assign(st, { flag: L, opts: [L, ...others].sort(() => Math.random() - 0.5), phase: 'show', pt: 0, oppAt: (1.5 + Math.random() * 1.1) * (1 - st.round * 0.035), oppWrong: Math.random() < 0.12, oppOut: false, msg: '' });
        sfx('whistle');
      } else if (st.phase === 'show') {
        if (!st.oppOut && st.pt >= st.oppAt) {
          if (st.oppWrong) { st.oppOut = true; st.msg = `Marlo shouted the wrong letter! Your chance!`; sfx('wrong'); }
          else { st.opp++; st.msg = `Marlo: “${st.flag}!” He was faster.`; st.phase = 'result'; st.pt = 0; sfx('bong'); }
        }
        if (st.phase === 'show' && st.pt > 4.5) { st.msg = 'Too slow! Nobody scores.'; st.phase = 'result'; st.pt = 0; }
      } else if (st.phase === 'result' && st.pt > 1.2) {
        st.round++;
        if (st.round >= 7) { st.over = true; st.won = st.you > st.opp; } else { st.phase = 'ready'; st.pt = 0; st.msg = `Round ${st.round + 1} of 7`; }
      }
    },
    answer(st, L) {
      if (st.phase !== 'show') return;
      if (L === st.flag) { st.you++; const b = Math.round(Math.max(0, 3 - st.pt) * 50); st.pts += 100 + b; st.msg = `Yes! “${L}”! +${100 + b}`; sfx('coin'); }
      else { st.opp++; st.msg = `Oops, that’s not ${L}. Point to Marlo.`; sfx('wrong'); }
      st.phase = 'result'; st.pt = 0;
    },
    click(st, x, y) { st.opts.forEach((L, i) => { if (inRect(x, y, 300 + i * 82, 318, 70, 56)) this.answer(st, L); }); },
    key(st, code) { const i = ['Digit1', 'Digit2', 'Digit3', 'Digit4'].indexOf(code); if (i >= 0 && st.opts[i]) this.answer(st, st.opts[i]); },
    score: (st) => st.pts,
    draw(c, st, t) {
      hubPzBg(c, 640, 400, '#7cc8ef', '#d6eefa');
      // the flag card (legend)
      rr(c, 16, 16, 250, 368, 14); fs(c, '#fff8ea', 3); hubPzText(c, 'MARLO’S FLAG CARD', 141, 38, 15, '#2f5f9a');
      HUB_FLAG_SET.forEach((L, i) => { const x = 34 + (i % 2) * 118, y = 62 + Math.floor(i / 2) * 78; hubFlag2d(c, L, x, y, 64, 44); c.font = `800 30px ${HUB_FONT}`; c.fillStyle = INK; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(L, x + 74, y + 22); });
      // the mast with the raised flag
      rr(c, 418, 40, 8, 250, 3); fs(c, '#8a5a3a', 2); circ(c, 422, 38, 7); fs(c, '#ffd25a', 2);
      if (st.flag && st.phase !== 'ready') { const k = Math.min(1, st.pt * 4), fy = 250 - k * 180; hubFlag2d(c, st.flag, 426, fy, 110, 74); }
      rr(c, 360, 288, 130, 12, 4); fs(c, '#c99a66', 2);
      // scores
      hubPzText(c, `You ${st.you}`, 330, 24, 20, '#ffd25a'); hubPzText(c, `Marlo ${st.opp}`, 560, 24, 20, '#fff6e0');
      hubPzText(c, `Round ${Math.min(7, st.round + 1)} of 7  ·  ${st.pts} pts`, 292, 52, 14, '#fff6e0', 'left');
      if (st.msg) hubPzText(c, st.msg, 456, st.phase === 'show' ? 306 : 340, st.phase === 'show' ? 14 : 18);
      // answer buttons
      if (st.phase === 'show') st.opts.forEach((L, i) => pzButton(c, 300 + i * 82, 318, 70, 56, `${L}`, false));
      if (st.over) { c.fillStyle = 'rgba(20,12,36,.6)'; c.fillRect(0, 0, 640, 400); hubPzText(c, st.won ? 'You beat Marlo!' : st.you === st.opp ? 'A draw!' : 'Marlo wins this time', 320, 180, 34, st.won ? '#ffd25a' : '#fff6e0'); hubPzText(c, `Score: ${st.pts}`, 320, 230, 22); }
    } },
  hoops: { name: 'Kite Hoops', kid: 'Tess', badge: 'hub_hoop_win', w: 640, h: 400,
    rules: 'Click (or press Space) to tug your kite up. Thread it through the hoops for a burst of speed. Beat Tess to the finish flag!',
    table: [['Tess', 1300], ['Juno', 1120], ['Dot', 900], ['Old Pim', 610], ['Mabel', 480]],
    hoopY: [200, 140, 260, 180, 300, 120, 220, 280, 160, 240, 110, 200],
    init() { return { x: 0, y: 200, vy: 0, boostT: 0, bumpT: 0, tess: 0, t: 0, hit: 0, cd: 2.2, over: false, won: false, endT: 0, youT: null, tessT: null, fin: 3320, hoops: this.hoopY.map((y, i) => ({ x: 360 + i * 240, y, done: false, ok: false })) }; },
    step(st, dt) {
      if (st.cd > 0) { st.cd -= dt; return; }
      st.t += dt; st.vy = Math.min(420, st.vy + 390 * dt); st.y += st.vy * dt;
      if (st.y > 352) { st.y = 352; st.vy = -140; st.bumpT = 0.7; sfx('thud'); }
      if (st.y < 40) { st.y = 40; st.vy = 0; }
      const sp = 130 + (st.boostT > 0 ? 75 : 0) - (st.bumpT > 0 ? 50 : 0); st.boostT -= dt; st.bumpT -= dt;
      st.x += sp * dt; st.tess += 158 * dt;
      for (const h of st.hoops) if (!h.done && st.x >= h.x) { h.done = true; if (Math.abs(st.y - h.y) < 44) { h.ok = true; st.hit++; st.boostT = 1.6; sfx('coin'); } else sfx('tick'); }
      if (st.tess >= st.fin && st.tessT == null) st.tessT = st.t;
      if (st.x >= st.fin && st.youT == null) { st.youT = st.t; if (st.tessT == null) st.tessT = st.t + (st.fin - st.tess) / 158; st.over = true; st.won = st.youT < st.tessT; }
      if (st.t > 45 && !st.over) { st.youT = st.t; st.over = true; st.won = false; }
    },
    click(st) { if (!st.over && st.cd <= 0) { st.vy = -228; sfx('blip'); } },
    key(st, code) { if (code === 'Space' || code === 'ArrowUp') this.click(st); },
    score: (st) => st.hit * 100 + Math.max(0, Math.round((30 - (st.youT || 45)) * 20)),
    draw(c, st, t) {
      hubPzBg(c, 640, 400, '#5fb3ec', '#e0f4ff');
      const cx = st.x - 160;
      // clouds + sea
      c.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 8; i++) { const x = ((i * 260 - cx * 0.4) % 2080 + 2080) % 2080 - 200; circ(c, x, 60 + (i % 3) * 30, 26); c.fill(); circ(c, x + 26, 52 + (i % 3) * 30, 20); c.fill(); }
      c.fillStyle = '#3a9ad0'; c.fillRect(0, 370, 640, 30); c.fillStyle = 'rgba(255,255,255,.5)'; for (let x = -((cx * 1.2) % 40); x < 640; x += 40) c.fillRect(x, 372, 18, 3);
      // hoops
      for (const h of st.hoops) { const x = h.x - cx; if (x < -60 || x > 700) continue; c.lineWidth = 7; c.strokeStyle = h.ok ? '#7dd87a' : h.done ? '#c9c9d9' : '#ff8a4a'; c.beginPath(); c.ellipse(x, h.y, 14, 44, 0, 0, TAU); c.stroke(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); }
      // finish flag
      { const x = st.fin - cx; if (x < 700) { rr(c, x, 120, 6, 250, 2); fs(c, '#8a5a3a', 2); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { c.fillStyle = (i + j) % 2 ? '#fff' : '#2a2140'; c.fillRect(x + 6 + i * 12, 120 + j * 12, 12, 12); } } }
      // Tess's kite (ghost)
      { const x = st.tess - cx, y = 210 + Math.sin(st.t * 2) * 60; if (x > -40 && x < 700) { c.globalAlpha = 0.6; c.save(); c.translate(x, y); c.beginPath(); c.moveTo(0, -20); c.lineTo(16, 0); c.lineTo(0, 22); c.lineTo(-16, 0); c.closePath(); fs(c, '#62c6c9', 2); c.restore(); c.globalAlpha = 1; } }
      // your kite
      c.save(); c.translate(160, st.y); c.rotate(Math.max(-0.5, Math.min(0.5, st.vy / 600))); c.beginPath(); c.moveTo(0, -22); c.lineTo(18, 0); c.lineTo(0, 24); c.lineTo(-18, 0); c.closePath(); fs(c, st.boostT > 0 ? '#ffd25a' : '#e8524a', 2.5); c.beginPath(); c.moveTo(0, 24); c.quadraticCurveTo(-20, 44 + Math.sin(t * 9) * 6, -34, 56); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); c.restore();
      if (st.boostT > 0) for (let i = 0; i < 4; i++) { c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(110 - i * 16, st.y - 8 + i * 5, 26, 3); }
      // progress bar
      rr(c, 120, 12, 400, 14, 7); fs(c, 'rgba(255,255,255,.7)', 2);
      const k1 = Math.min(1, st.x / st.fin), k2 = Math.min(1, st.tess / st.fin);
      circ(c, 120 + k2 * 400, 19, 8); fs(c, '#62c6c9', 2); circ(c, 120 + k1 * 400, 19, 8); fs(c, '#e8524a', 2);
      hubPzText(c, 'Tess', 120 + k2 * 400, 40, 12, '#62c6c9'); hubPzText(c, 'You', 120 + k1 * 400, 54, 12, '#ffd25a');
      hubPzText(c, `Hoops ${st.hit} / ${st.hoops.length}`, 560, 380, 16);
      if (st.cd > 0) hubPzText(c, st.cd > 1.4 ? 'Ready…' : st.cd > 0.5 ? 'Set…' : 'GO!', 320, 200, 44, '#ffd25a');
      if (st.over) { c.fillStyle = 'rgba(20,12,36,.6)'; c.fillRect(0, 0, 640, 400); hubPzText(c, st.won ? 'You beat Tess!' : 'Tess wins this race', 320, 170, 34, st.won ? '#ffd25a' : '#fff6e0'); hubPzText(c, `Score: ${HUB_GAMES.hoops.score(st)}  ·  Time ${(st.youT || 0).toFixed(1)}s`, 320, 224, 20); }
    } },
  stack: { name: 'Crate Stack', kid: 'Bo', badge: 'hub_stack_win', w: 640, h: 400,
    rules: 'The crate slides back and forth. Click (or press Space) to drop it. Only the part that lands on the stack stays! Build higher than Bo.',
    table: [['Bo', 1250], ['Bramble', 1100], ['Captain Wren', 860], ['Dot', 700], ['Postmaster Gully', 450]],
    init: () => ({ stack: [{ x: 200, w: 150 }], cur: { x: 95, w: 150, dir: 1 }, speed: 150, n: 0, perfect: 0, over: false, won: false, endT: 0, bo: 0, boT: 0, boTarget: 9, falls: [], cd: 0.6 }),
    step(st, dt) {
      if (st.cd > 0) { st.cd -= dt; return; }
      if (!st.over) { const c0 = st.cur; c0.x += c0.dir * st.speed * dt; if (c0.x > 380 - c0.w / 2) { c0.x = 380 - c0.w / 2; c0.dir = -1; } if (c0.x < 20 + c0.w / 2) { c0.x = 20 + c0.w / 2; c0.dir = 1; } }
      st.boT += dt; if (st.bo < st.boTarget && st.boT > 1.4) { st.bo++; st.boT = 0; }
      for (const f of st.falls) { f.vy += 900 * dt; f.y += f.vy * dt; }
      st.falls = st.falls.filter((f) => f.y < 600);
    },
    drop(st) {
      if (st.over || st.cd > 0) return;
      const top = st.stack[st.stack.length - 1], cur = st.cur, lvl = st.stack.length;
      const a = Math.max(cur.x - cur.w / 2, top.x - top.w / 2), b = Math.min(cur.x + cur.w / 2, top.x + top.w / 2), ov = b - a;
      if (ov <= 3) { st.falls.push({ x: cur.x, w: cur.w, lvl, y: 0, vy: 0 }); st.over = true; st.bo = st.boTarget; st.won = st.n > st.boTarget; sfx('crack'); return; }
      let nx = (a + b) / 2, nw = ov;
      if (Math.abs(cur.x - top.x) < 5) { nx = top.x; nw = top.w; st.perfect++; sfx('secret'); }
      else { const cutX = cur.x < top.x ? (cur.x - cur.w / 2 + a) / 2 : (b + cur.x + cur.w / 2) / 2; st.falls.push({ x: cutX, w: cur.w - ov, lvl, y: 0, vy: 0 }); sfx('thud'); }
      st.stack.push({ x: nx, w: nw }); st.n++; st.speed += 14;
      if (st.n >= 20) { st.over = true; st.bo = st.boTarget; st.won = true; return; }
      st.cur = { x: st.n % 2 ? 380 - nw / 2 : 20 + nw / 2, w: nw, dir: st.n % 2 ? -1 : 1 };
    },
    click(st) { this.drop(st); },
    key(st, code) { if (code === 'Space' || code === 'ArrowDown') this.drop(st); },
    score: (st) => st.n * 100 + st.perfect * 25,
    draw(c, st, t) {
      hubPzBg(c, 640, 400, '#ffd8a8', '#fff3e0');
      rr(c, 10, 10, 390, 380, 12); fs(c, 'rgba(255,255,255,.35)', 2);
      const CH = 24, base = 372, off = Math.max(0, st.stack.length - 11) * CH;
      const crate = (x, w, y, col) => { rr(c, x - w / 2, y - CH, w, CH, 3); fs(c, col, 2); c.strokeStyle = 'rgba(80,40,20,.45)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x - w / 2 + 4, y - CH + 4); c.lineTo(x + w / 2 - 4, y - 4); c.stroke(); };
      st.stack.forEach((s, i) => { const y = base - i * CH + off; if (y > -30 && y < 420) crate(s.x, s.w, y, i === 0 ? '#8a6a5a' : i % 2 ? '#c68b52' : '#d9a06a'); });
      for (const f of st.falls) crate(f.x, f.w, base - f.lvl * CH + off + f.y, '#b9824e');
      if (!st.over) { const y = base - st.stack.length * CH + off - 30; crate(st.cur.x, st.cur.w, y + CH, '#ffd25a'); c.strokeStyle = 'rgba(42,33,64,.3)'; c.setLineDash([4, 6]); c.beginPath(); c.moveTo(st.cur.x, y + CH); c.lineTo(st.cur.x, base - (st.stack.length - 1) * CH + off - CH); c.stroke(); c.setLineDash([]); }
      // Bo's tower
      rr(c, 420, 10, 210, 380, 12); fs(c, 'rgba(255,255,255,.35)', 2); hubPzText(c, 'Bo’s tower', 525, 34, 16, '#4a7bd8');
      for (let i = 0; i <= st.bo; i++) { const y = 372 - i * 14; rr(c, 525 - 36 + Math.sin(i * 1.7) * 6, y - 14, 72, 14, 2); fs(c, i === 0 ? '#8a6a5a' : '#c68b52', 1.5); }
      hubPzText(c, `${st.bo}`, 525, 60, 22);
      hubPzText(c, `Height ${st.n}`, 205, 30, 20, '#ffd25a'); if (st.perfect) hubPzText(c, `Perfect ×${st.perfect}`, 205, 54, 14);
      if (st.cd > 0) hubPzText(c, 'Ready…', 205, 200, 36, '#ffd25a');
      if (st.over) { c.fillStyle = 'rgba(20,12,36,.6)'; c.fillRect(0, 0, 640, 400); hubPzText(c, st.won ? 'Taller than Bo’s!' : 'Bo’s tower wins', 320, 170, 34, st.won ? '#ffd25a' : '#fff6e0'); hubPzText(c, `Score: ${HUB_GAMES.stack.score(st)}`, 320, 224, 22); }
    } },
};
// open a game panel. The panel's draw() also advances the game, using the real frame time.
function hubPlayGame(id) {
  const G = HUB_GAMES[id];
  openPuzzle({ title: `${G.name} · you vs ${G.kid}`, w: G.w, h: G.h, hint: G.rules,
    init: () => { const st = G.init(); st.game = id; return st; },
    draw(c, st, t) {
      const dt = Math.min(0.05, Math.max(0, t - (st.lt ?? t))); st.lt = t;
      hubGameTick(st, dt);
      G.draw(c, st, t);
    },
    click(x, y, st) { if (!st.over) G.click(st, x, y); },
    key(code, st) { if (!st.over && G.key) G.key(st, code); },
  });
}
// one game tick (called by the panel each frame; tests call it directly)
function hubGameTick(st, dt) {
  const G = HUB_GAMES[st.game];
  if (!st.over) G.step(st, dt);
  else if (G === HUB_GAMES.stack) G.step(st, dt);
  if (st.over) { st.endT += dt; if (st.endT > 1.8 && !st.closed) { st.closed = true; if (activePuzzle && activePuzzle.st === st) closeModal(); hubGameEnd(st.game, st); } }
}
function hubGameEnd(id, st) {
  const G = HUB_GAMES[id], score = G.score(st), key = 'hub_hs_' + id, best = getF(key, 0), first = !F('hub_win_' + id);
  if (score > best) setF(key, score);
  const lines = [];
  if (st.won) {
    setF('hub_win_' + id); badge(G.badge); addCoins(first ? 30 : 10, P.x, P.y - 120);
    lines.push([G.kid, rnd(HUB_KIDS[G.kid].win), { mood: 'wow' }], [null, `You won ${first ? 30 : 10} coins! Score: ${score}${score > best ? ' (your best!)' : ''}`]);
  } else {
    addCoins(2, P.x, P.y - 120);
    lines.push([G.kid, rnd(HUB_KIDS[G.kid].lose), { mood: 'happy' }], [null, `Score: ${score}${score > best ? ' (your best!)' : ''}. A good try earns 2 coins. Play again any time!`]);
  }
  if (st.won && first && !F('hub_channel')) lines.push([G.kid, {
    stack: 'Every crate marked Pier Six goes past the top diamond first. I marked it on the chart in your Journal.',
    snap: 'That ferry signal? F, D, K, P. I wrote the letters on your chart. Check Stories in your Journal.',
    hoops: 'I saw the ferry by the middle flag in column three! I marked it on your chart. Look under Stories.'
  }[id]]);
  if (score > G.table[0][1] && !F('hub_top_' + id)) { setF('hub_top_' + id); addCoins(25); lines.push([null, `New number one on the ${G.name} table! +25 coins.`]); }
  if (['snap', 'hoops', 'stack'].every((g) => F('hub_top_' + g))) badge('hub_arcade_champ');
  say(lines);
}
// the high-score tables (player's best slots in among the regulars)
function hubTableText(id) {
  const G = HUB_GAMES[id], rows = G.table.map(([n, s]) => [n, s]).filter((r) => r[0] !== 'Bramble' || hubSagaN() >= 1);
  const best = getF('hub_hs_' + id, 0); if (best) rows.push([`${S.name} (you)`, best]);
  rows.sort((a, b) => b[1] - a[1]);
  return `*${G.name}*\n` + rows.slice(0, 6).map((r, i) => `${i + 1}. ${r[0]} — ${r[1]}`).join('\n');
}
const HUB_KIDS = {
  Marlo: { game: 'snap', look: 'marlo',
    hi: ['Want to play Signal Snap? Real sailors use these flags. Real sailors who are ME.', 'I know every flag on the card. I sleep with the card. Under my pillow.', 'Flag B is all red. It means “danger”. Or “Marlo is winning.”'],
    win: ['WHAT? Nobody beats me at flags! …Okay, you beat me at flags.', 'You’re fast! Like, suspiciously fast. Are you part seagull?'],
    lose: ['Ha! The flag king keeps his crown! Rematch? Rematch.', 'Close one! Look at the card first, then the buttons.'],
    rumor: ['My uncle says there are pirates in the clouds. Pirates! In CLOUDS! That’s not fair, they can’t even get wet.', 'Somebody stuck a poster with a swirly ring on it on our door. Bo drew a moustache on it.'],
    after: ['The pirates in the clouds said sorry. Bo says that’s the best kind of pirate.'] },
  Tess: { game: 'hoops', look: 'tess',
    hi: ['Kite Hoops! You tug, the kite zooms. Hoops give you speed. Easy! Unless you’re racing ME.', 'I’ve won the Harbor Kite Day three years running. Well, two. One year it rained.', 'Tip: don’t tug too much. Kites like a gentle hand.'],
    win: ['No WAY! You flew that like Corvina Kestrel herself!', 'Okay, okay, you’re good. I’m still better at snacks.'],
    lose: ['Wheee! Victory lap! Try threading more hoops for speed!', 'Nice try! Hoops give you a boost. Don’t miss them!'],
    rumor: ['The wind’s been weird lately. My kite keeps pulling toward that big storm.', 'My gran says the storm cloud looks like a castle. Grans are always seeing castles.'],
    after: ['The wind’s back to normal! My kite did a loop today. On purpose, I think.'] },
  Bo: { game: 'stack', look: 'bo',
    hi: ['Crate Stack. Drop the crate. Stack it high. That’s it. That’s the game. I love it.', 'I stacked twelve once. Then I sneezed.', 'The trick is to wait. Wait. Wait… now.'],
    win: ['Whoa. That’s taller than my dad.', 'You stacked it like a pro dockhand! Old Pim would be proud.'],
    lose: ['My tower is the champion tower. It is very tall and very proud.', 'Good try! Drop it right on top of the last one and you get a perfect!'],
    rumor: ['A really big guy and a really small guy asked me where the “wind treasure” is. I said the bakery.', 'Mister Quill gave me a free map. It had my house on it. With a circle. Weird.'],
    after: ['The big guy and the small guy came back. They gave me a scarf. It’s backwards.'] },
};

// ============================================================
// STORY BEATS: arrival glider, the Stormcrown rising, Fennick's pigeon
// ============================================================
function hubActor(sid, name) { return (SCENES[sid].actors || []).find((a) => a.name === name); }
function hubCanCut() { return !fade.dir && !dlg && !modalOpen() && !cutActive() && mode === 'play'; }
// what should happen when the player arrives in an outdoor hub scene
function hubOnEnterOutdoor(sid) {
  hubCheckBadges();
  if (hubSagaN() >= 8 && !hubRisen()) HUB.pending = sid === 'hub_dock' ? 'crown' : 'toDock';
  else if (sid === 'hub_dock' && !F('hub_glider_seen')) HUB.pending = 'glider';
}
function hubRunPending() {
  if (!HUB.pending || !hubCanCut()) return;
  const p = HUB.pending; HUB.pending = null;
  if (p === 'glider') hubGliderCut();
  else if (p === 'crown') hubCrownCut();
  else if (p === 'toDock') cutscene([{ say: [[null, 'A deep rumble rolls up from the harbor. The whole street shakes. Something is happening at the dock!']] }, { shake: [8, 0.8] }, { scene: 'hub_dock', spawn: { x: 700, y: 460 } }]);
  else if (p === 'pigeon') hubPigeonCut();
}
function hubGliderCut() {
  const newbie = !F('hub_met_wren');
  S.flags.zone_hub_dockwren = true;   // Wren's intro waits until the glider has gone
  cutscene([
    { wait: 0.5 },
    { say: [['me', newbie ? 'So this is Driftwind Harbor. It smells like salt and… pie?' : 'Back in the harbor. Salt, gulls and pie. Lovely.']] },
    { do: () => { HUB.glider = { x: 1950, y: 110, t: 0 }; sfx('whoosh'); }, cam: 1240, t: 0.3 },
    { until: () => !HUB.glider || HUB.glider.x < 1000 },
    { shake: [7, 0.7], sfx: 'whoosh' },
    { until: () => !HUB.glider },
    { cam: null },
    { until: () => !HUB.drop || HUB.drop.landed },
    { say: [[null, 'Something small and shiny clatters onto the planks. CLINK!']] },
    { me: 440 },
    { do: () => { HUB.drop = null; give('hub_emblem'); } },
    { walk: 'Captain Wren', to: 510, speed: 220 },
    { say: [
      ['Captain Wren', 'Did you SEE that?! That was no gull!', { mood: 'wow' }],
      ['Captain Wren', 'What did it drop? Let me look… A swirl of wind inside a brass ring.'],
      ['Captain Wren', 'I haven’t seen that mark in thirty years. Not since the Great Squall.', { mood: 'sad' }],
      { choices: [
        ['What does it mean?', [['Captain Wren', 'Probably nothing! Probably. Ahem.'], ['Captain Wren', 'Keep it safe. If you see that swirl anywhere else, you come and tell me.']]],
        ['Who was flying that thing?', [['Captain Wren', 'Nobody I’d want to meet. Grey wings, brass rings… Keep that emblem safe, and keep your eyes open.']]],
      ] },
    ] },
    { photo: 'A mystery dropped from the sky!' },
    { do: () => setF('hub_glider_seen') },
  ], () => {
    const w = hubActor('hub_dock', 'Captain Wren');
    if (newbie && !F('hub_met_wren')) interact(w);
    else say([['Captain Wren', 'Up on Kestrel Hill there’s a statue of the bravest rider this harbor ever had.'], ['Captain Wren', 'Go and look at the kite in her hand some time. You’ll see why that mark gives me the shivers.']]);
  });
}
function hubCrownCut() {
  HUB.rising = true; HUB.rise = 0; HUB.riseOn = false; S.flags.hub_glider_seen = true; S.flags.zone_hub_dockwren = true;
  if (!has('hub_emblem')) give('hub_emblem', true);
  const fen = hubActor('hub_dock', 'Fennick Quill');
  // the clues this player really found, as the hero would shout them (at most three)
  const found = [['hub_channel', 'You painted over Pier Six!'], ['hub_clue_ink', 'The swirl on your ink cork!'], ['hub_clue_pigeon', 'The pigeon that flew straight up!'], ['hub_clue_chart', 'The pin in the empty sky!'], ['hub_fen_knew', 'You always knew where I’d been!'], ['hub_clue_emblem', 'You jumped when you saw my emblem!'], ['hub_mabel_clue', 'All that storm-grey cloth!']].filter(([f]) => F(f)).map(([, t]) => ['me', t]);
  fen.x = 1760; fen.y = 460; fen.look = HUBLOOK.fennick; HUB.fenOn = false; HUB.fenFly = null;
  const knew = ['I KNEW it!', [...found.slice(0, 3), ['Fennick Quill', 'Clever, clever! Too late, but clever.', { mood: 'smug' }]]];
  const shock = ['Fennick?! You’re one of THEM?', [['Fennick Quill', 'One of them? Darling, I’m the best of them.', { mood: 'smug' }]]];
  const spy = ['A spy? In OUR harbor?', [['Fennick Quill', 'For weeks! And nobody noticed. I’m almost offended.', { mood: 'smug' }]]];
  cutscene([
    { card: ['All eight stamps', 'The Stormcrown Rises'] },
    { shake: [6, 1.2], sfx: 'thud' },
    { cam: 860, t: 0.6 },
    { do: () => { HUB.riseOn = true; } },
    { until: () => HUB.rise >= 1 },
    { photo: 'The Stormcrown rises over Driftwind Harbor', },
    { walk: 'Captain Wren', to: 620, speed: 220 },
    { say: [['Captain Wren', 'Stars and starfish… It’s real. The Stormcrown.', { mood: 'wow' }], ['Captain Wren', 'A whole fortress, floating on stolen wind.']] },
    { do: () => { HUB.fenOn = true; }, walk: 'Fennick Quill', to: 920, speed: 180 },
    { say: [
      ['Fennick Quill', 'Right on schedule! Isn’t she lovely? I drew her charts myself.', { mood: 'happy' }],
      { choices: found.length >= 2 ? [knew, shock] : [shock, spy] },
    ] },
    { do: () => { fen.look = HUBLOOK.fennickGale; sparkle(fen.x, fen.y - 70, '#c9a24a', 20); sfx('magic'); flash('#c9a24a', 0.4); } },
    { say: [
      ['Fennick Quill', 'Quill, of the Gale. Harbor Watch. Spy, mapmaker and excellent speller.', { mood: 'smug' }],
      ['Fennick Quill', 'Every island you saved made its Windstone flare. Every flare went straight into our Siphons. You did all the heavy lifting, little hero. Thank you SO much.'],
      ...(F('hub_rescue') ? [['me', 'You forgot about the ferry pilots. I flew them home.'], ['Fennick Quill', 'The ones who know the channel?! Oh, INKSTAINS.']] : [['Fennick Quill', 'Oh, and the pigeon? She wasn’t visiting my aunt.']]),
      ['Captain Wren', 'You won’t get away with this, you… you MAP-MAN!', { mood: 'angry' }],
      ['Fennick Quill', 'Already have, Captain. The Gale Queen sends her regards. Toodle-oo!'],
    ] },
    { do: () => { HUB.fenFly = { t: 0 }; sfx('whoosh'); } },
    { until: () => !HUB.fenOn },
    { face: 'Captain Wren', dir: -1 },
    { say: [
      ['Captain Wren', '{name}… I’m too old to ride into a storm like that. But you’re not.', { mood: 'sad' }],
      ['Captain Wren', 'Everything they stole is up there. The wind of every island. Please. Fly up there and bring our wind home.'],
      { choices: [
        ['I’ll go. Leave it to me.', [['Captain Wren', 'That’s the spirit. The Kitefish will make the climb. I just know it.', { mood: 'happy' }]]],
        ['A whole fortress? Just me?', [['Captain Wren', 'You’ve got every power you earned out there. And you’ve got all of us down here, cheering.', { mood: 'happy' }]]],
      ] },
      // Pim's logbook is the best proof the hero can carry up there: point at him if it is still in the chest
      ...(S.saga.includes('hub_logbook') ? [] : [['Captain Wren', 'One thing before you fly. Go and see Old Pim on Main Street. He’s been wanting a word with you.']]),
    ] },
  ], () => { HUB.rising = false; HUB.riseOn = false; setF('saga_crown_risen'); setF('hub_fennick_gone'); hubCheckBadges(); queueToast('The Stormcrown floats above the harbor. Fly the Kitefish up to it!'); });
}
function hubPigeonCut() {
  cutscene([
    { wait: 0.4 },
    { say: [['Fennick Quill', 'Oh! A customer! One moment, just sending a letter to my… aunt.', { mood: 'happy' }]] },
    { do: () => { HUB.pigeon = { t: 0, x: 820, y: 300 }; sfx('whoosh'); } },
    { until: () => !HUB.pigeon },
    { say: [
      ['me', 'Huh. Your pigeon flew straight UP. Out of the skylight.'],
      ['Fennick Quill', 'Did she? Ha! She likes a good view before she sets off. Clever bird.', { mood: 'happy' }],
      ['me', '(Carrier pigeons fly to places. There’s nothing up there but sky… and that storm.)'],
    ] },
    { do: () => setF('hub_clue_pigeon') },
  ]);
}
// per-frame story motion in the outdoor scenes (glider, emblem drop, the rise, Fennick's exit)
function hubStoryUpdate(dt) {
  hubRunPending();
  const g = HUB.glider;
  if (g) {
    g.t += dt; g.x -= 640 * dt; g.y = 110 + Math.sin(Math.min(1, (1950 - g.x) / 2300) * Math.PI) * 190;
    if (STORY.camOv) STORY.camOv.x = Math.max(480, g.x);
    if (!HUB.drop && g.x < 520 && !has('hub_emblem')) { HUB.drop = { x: 470, y: g.y + 20, vy: 0, landed: false }; sfx('whistle'); }
    if (g.x < -400) HUB.glider = null;
  }
  const d = HUB.drop;
  if (d && !d.landed) { d.vy += 1400 * dt; d.y += d.vy * dt; if (d.y >= 452) { d.y = 452; d.landed = true; sfx('coin'); sparkle(d.x, 440, '#ffd25a', 10); shake(2, 0.15); } }
  if (HUB.riseOn && HUB.rise < 1) {
    HUB.rise = Math.min(1, HUB.rise + dt / 5.5); if (Math.random() < dt * 3) shake(3 + HUB.rise * 5, 0.3);
    if (Math.random() < dt * 0.9) { flash('#dfe8ff', 0.5); sfx('zap'); }
  }
  if (HUB.fenFly && HUB.fenOn) {
    const f = hubActor('hub_dock', 'Fennick Quill'); HUB.fenFly.t += dt; const k = HUB.fenFly.t;
    f.x += (120 + k * 60) * dt; f.y -= (80 + k * 260) * dt; f.face = 1; if (Math.random() < 0.5) sparkle(f.x, f.y - 40, '#c9d2e8', 2);
    if (f.y < -320) { HUB.fenOn = false; HUB.fenFly = null; }
  }
  if (HUB.pigeon) {
    const p = HUB.pigeon; p.t += dt; p.x -= 90 * dt; p.y -= (40 + p.t * 200) * dt; if (p.y < -120) HUB.pigeon = null;
  }
}

// ============================================================
// NEW SCENES
// ============================================================
const HUB_HILL_DOORS = { charts: 390, pets: 770, nest: 1110 };
function hubBBpos() { return { 1: [1500, 1546], 3: [1600, 1650], 5: [1572, 1832], 7: [930, 980], 8: [930, 980], W: [1450, 1496] }[hubStage()] || [1500, 1546]; }
function hubBBOn() { const s = hubStage(); return s !== '0' && s !== 'R' && !HUB.bbGone; }   // while the Stormcrown is up they are in its brig; after the finale they are back, as friends
function hubBBTalk() {
  const st = hubStage();
  const boo = ['BOO!', [() => { HUB.bbRun = 1; badge('hub_boo'); sfx('pop'); const [a, b] = [hubActor('hub_hill', 'Bramble'), hubActor('hub_hill', 'Brine')]; a.walkSpeed = 260; b.walkSpeed = 300; a.walkTo = 2060; b.walkTo = 2080; }, ['Brine', 'AAAAH! Run, Bramble! RUN!', { mood: 'wow' }], ['Bramble', 'Okay! Bye! Nice to meet you!', { mood: 'happy' }]]];
  const lines = {
    1: [['Brine', 'Psst! Bramble! Hide better! Someone’s looking!', { mood: 'angry' }], ['Bramble', 'I am hiding. I’m behind the bush.'], ['Brine', 'The bush is behind YOU, you great lump!', { mood: 'angry' }],
      { choices: [['Who are you two?', [['Brine', 'Nobody! We’re… gardeners. Yes. Gardeners.'], ['Bramble', 'I love gardening. I’m very bad at it.', { mood: 'happy' }]]], boo] }],
    3: [['Bramble', 'Brine. The boss wants to know if the statue is still here.'], ['Brine', 'Well, is it?'], ['Bramble', 'Yes. I tried to pick it up. It’s very heavy. I think I pulled a muscle.', { mood: 'sad' }],
      { choices: [['Why does your boss care about a statue?', [['Brine', 'None of your business! …She just likes statues, okay?!', { mood: 'angry' }], ['Bramble', 'She looks at this one for a long time. Through her telescope. Then she goes quiet.']]], boo] }],
    5: [['me', '…'], ['Bramble', 'We are statues.', { mood: 'happy' }], ['Brine', 'Statues don’t TALK, Bramble!', { mood: 'angry' }], ['Bramble', 'Oh. …Sorry. We are quiet statues.'],
      { choices: [['Nice disguise.', [['Brine', 'Thank you! It took us all morning. I painted my nose grey.', { mood: 'happy' }]]], boo] }],
    7: [['Bramble', 'Brine, are we the baddies?'], ['Brine', 'We are VERY bad. The worst! Now hold the sack open, I’m going to catch a gust of wind.'], ['Bramble', 'The wind keeps escaping, Brine.', { mood: 'sad' }],
      { choices: [['Why are you catching wind?', [['Brine', 'Because the Captain says soon every gust in the islands will belong to the Gale! Then we’ll be RICH. And windy.', { mood: 'smug' }], ['Bramble', 'I just want to go home. The fortress is very drafty.', { mood: 'sad' }]]], boo] }],
    W: [['Brine', 'We’re gardeners now. REAL ones. Corvina said so.'], ['Bramble', 'I love gardening. I’m still very bad at it.', { mood: 'happy' }],
      { choices: [['How’s the harbor treating you?', [['Brine', 'Nobody has chased us ALL WEEK. It’s unsettling.'], ['Bramble', 'Mabel gave me wool. Pink wool!', { mood: 'happy' }]]], boo] }],
  };
  say(lines[st === 'W' ? 'W' : st === '8' ? 7 : +st] || lines[1]);
}
// the plaque put up at the homecoming (the same words as the finale's own, crown.js CROWN_PLAQUE_NEW)
const HUB_PLAQUE_NEW = '*CORVINA KESTREL*\nSky-rider. Wind-keeper. Rope-twister.\nLost to the Great Squall.\nFound again, by a friend who never stopped looking,\nand a hero who wouldn’t let go.\n*“FLY HIGH, COME HOME.”*\n*WELCOME HOME.*';
function hubStatueRead() {
  const won = hubWon();
  openNote({ title: won ? 'The new plaque on the statue' : 'A bronze plaque on the statue', style: 'sign', text: won ? HUB_PLAQUE_NEW : '*CORVINA KESTREL*\nFirst and finest rider of the Kitefish.\nShe flew where no one else dared.\nLost to the Great Squall, thirty summers ago.\n*“FLY HIGH, COME HOME.”*\nRaised by the grateful people of Driftwind Harbor.',
    onClose: () => {
      setF('hub_statue_read');
      const L = [];
      if (!S.saga.includes('hub_statue')) L.push([null, 'As you step back, you spot a folded paper tucked behind the plaque…'], () => { sagaFile('hub_statue'); hubCheckBadges(); }, ['me', '“Harbor Watch, Report One”? From somebody who signs their name “Q.”…'],
        ...(won ? [['me', 'So that’s how Fennick kept watch on us. Sneaky.']] : [...(has('hub_emblem') ? [['me', 'Q. My brass emblem says “Mind the harbor, Q.” That glider was bringing orders to somebody right here.']] : []), ['me', 'Someone is spying on the harbor. I should keep my eyes open.']]));
      // the answer to Wren's shivers: the gust in a ring was this rider's own mark
      if (!F('hub_statue_mark') && !won) L.push(['me', 'And look at the bronze kite in her hand. There’s a swirl of wind in a ring on it.'], ['me', has('hub_emblem') ? 'The same mark as the emblem that glider dropped. So it was HER mark first.' : 'A swirl in a ring. I wonder what it means.'], () => setF('hub_statue_mark'));
      if (L.length) say(L);
    } });
}
SCENES.hub_hill = {
  id: 'hub_hill', island: 'hub', name: 'Kestrel Hill', w: 2000, h: 540, ground: 'cobble',
  grounds: [[0, 2000, 460]],
  exits: { left: { to: 'hub_main', spawn: { x: 2440, y: 460 } } },
  plats: [{ x: 1180, y: 330, w: 140, s: 'wood' }, { x: 990, y: 206, w: 100, s: 'wood' }],
  bg(c, sc) { hubSky(c, sc); hubStory2d(c); },
  back(c) { hubHill2d(c); },
  onEnter() { HUB.bbGone = false; HUB.bbRun = 0; const [x1, x2] = hubBBpos(); const a = hubActor('hub_hill', 'Bramble'), b = hubActor('hub_hill', 'Brine'); a.x = x1; b.x = x2; a.walkTo = b.walkTo = null; hubOnEnterOutdoor('hub_hill'); },
  update(dt) { hubStoryUpdate(dt); if (HUB.bbRun && hubActor('hub_hill', 'Brine').x > 2040) { HUB.bbGone = true; HUB.bbRun = 0; } },
  actors: [
    { name: 'Quill & Compass', door: 'hub_charts', spawn: { x: 130, y: 460 }, x: HUB_HILL_DOORS.charts, y: 460, w: 70, h: 110, hint: 'Go in: Quill & Compass (maps)' },
    { name: 'Whisker & Wing', door: 'hub_pets', spawn: { x: 130, y: 460 }, x: HUB_HILL_DOORS.pets, y: 460, w: 70, h: 110, hint: 'Go in: Whisker & Wing (pets)' },
    { name: 'The Gull’s Nest', door: 'hub_nest', spawn: { x: 130, y: 460 }, x: HUB_HILL_DOORS.nest, y: 460, w: 80, h: 120, hint: 'Go in: The Gull’s Nest (games)' },
    { name: 'Corvina’s Statue', x: 1700, y: 460, w: 130, h: 300, hint: 'Read the plaque', talk: hubStatueRead },
    { name: 'Telescope', x: 1910, y: 460, w: 60, h: 110, hint: 'Look through the telescope', talk() {
      const t = { 0: 'Blue sky. Gulls. A fishing boat called the Soggy Biscuit. Nothing strange at all.', 1: 'A little smudge of grey cloud, far out past the islands. Huh.', 3: 'The grey cloud is bigger. And it isn’t drifting WITH the wind… it’s drifting against it.', 5: 'A huge storm, crackling with lightning. Something big and dark is hiding in the middle of it.', 7: 'TOWERS. There are towers inside that storm. And sails like kite wings.', 8: 'TOWERS. There are towers inside that storm. And sails like kite wings.', R: 'The Stormcrown. Brass spires, kite-wing sails and a glowing core, hanging right over the harbor. Somewhere up there is Fennick. And whoever he works for.', W: 'Blue sky and white sails, with wind in every one. Out in the bay the Stormcrown sits on the water, gold in the sun, like a very large sleepy duck.' }[hubStage()];
      say([[null, 'You squint through the brass telescope…'], [null, t]]);
    } },
    { name: 'Bramble', x: 1500, y: 460, look: HUBLOOK.bramble, scale: 1.18, voice: 0.6, cond: hubBBOn, talk: hubBBTalk },
    { name: 'Brine', x: 1546, y: 460, look: HUBLOOK.brine, scale: 0.86, voice: 1.5, cond: hubBBOn, talk: hubBBTalk },
  ],
  pickups: [
    { key: 'hub_h1', coin: 5, x: 1210, y: 296 }, { key: 'hub_h2', coin: 5, x: 1250, y: 296 }, { key: 'hub_h3', coin: 5, x: 1290, y: 296 },
    { key: 'secret_hub_nest', coin: 25, secret: true, x: 1040, y: 172 },
  ],
};

// ---------- Quill & Compass: Fennick's chart shop ----------
function hubNextIsle() { return HUB_STORY_ISLES.find((id) => ISLANDS[id] && !S.stamps.includes(id) && !(ISLANDS[id].locked && ISLANDS[id].locked())) || HUB_STORY_ISLES.find((id) => !S.stamps.includes(id)); }
function hubFennickHome() {
  const ch = [];
  if (!has('hub_atlas')) ch.push(['Can I have a Pocket Atlas?', [() => give('hub_atlas'), ['Fennick Quill', 'Free of charge. It’s the least a retired spy can do. Read it from your Backpack.']]]);
  ch.push(['What happened to the swirls?', [['Fennick Quill', 'Gone from the corner of every chart. Corvina says the swirl is a rider’s mark again, not a flag.']]]);
  ch.push(['Bye!', [['Fennick Quill', 'Toodle-oo! I won’t be watching. That’s a promise.', { mood: 'happy' }]]]);
  say([['Fennick Quill', rnd(['Here be: an honest mapmaker. It’s my first week. Be gentle.', 'I’m redrawing every chart in the harbor. Correctly. It is taking FOREVER.', 'Inky carries letters to my real aunt now. My aunt is thrilled. And confused.']), { mood: 'happy' }], { choices: ch }]);
}
function hubFennickTalk() {
  if (hubWon()) { hubFennickHome(); return; }
  const n = hubSagaN(), last = hubLastIsle(), lines = [];
  if (!F('hub_fen_hi')) { lines.push(['Fennick Quill', 'Welcome, welcome! Quill & Compass, the finest charts in the chain! I opened only last week. Fresh paint, fresh ink, fresh maps!', { mood: 'happy' }], () => setF('hub_fen_hi')); }
  else if (last && !F('hub_fen_knew_' + last)) {
    lines.push(['Fennick Quill', `Back from ${hubIsleName(last)}! How were ${HUB_ISLE_DETAIL[last]}? Splendid, I bet.`, { mood: 'happy' }],
      ['me', 'How did you know where I went? I didn’t tell anybody.'],
      ['Fennick Quill', 'Oh! Er… mapmaker’s intuition! I can smell it on you. Very distinctive.'],
      ...(n >= 4 ? [['Fennick Quill', 'And you took the long way round, didn’t you? Tsk. The shortcut’s on page nine.'], ['me', '(I never told him that either…)']] : []),
      () => { setF('hub_fen_knew_' + last); setF('hub_fen_knew'); });
  } else lines.push(['Fennick Quill', rnd(['A map is just a story that holds still. Ha! Write that down.', 'Mind the ink, it’s still wet. Everything in here is still wet. I’m a very busy mapmaker.', 'Every island, every path, every hidey-hole. That’s my job. Knowing things.', 'Looking for a chart? Or a tip? I have both. I have everything. Except a good night’s sleep.'])]);
  const ch = [];
  if (!has('hub_atlas')) ch.push(['Buy the Pocket Atlas (20 coins)', [() => { if ((S.coins || 0) >= 20) { S.coins -= 20; updateHud(); give('hub_atlas'); say([['Fennick Quill', 'Splendid choice! A tip for every island inside. Read it from your Backpack.', { mood: 'happy' }]]); } else say([['Fennick Quill', 'Twenty coins, I’m afraid. Even spies… er, SHOPKEEPERS have to eat.']]); }]]);
  const nx = hubNextIsle();
  ch.push(['Any tips for my next island?', [['Fennick Quill', nx ? `${hubIsleName(nx)}? ${HUB_TIPS[nx]}` : 'You’ve been everywhere! There’s nothing left on my charts. Well. Almost nothing.'], ['Fennick Quill', 'The Pocket Atlas has a tip for every island, if you need more.']]]);
  if (n >= 2) ch.push(['What’s that ink on the counter?', [['Fennick Quill', 'Squall-Grey Number Seven. Finest ink in the world. Doesn’t run in the rain. Don’t touch the cork!'], ['me', has('hub_emblem') ? '(The cork has a swirl in a brass ring stamped on it. Exactly like the emblem that glider dropped!)' : '(The cork has a swirl inside a brass ring stamped on it.)'], ['Fennick Quill', 'Swirls are very fashionable this year.'], () => setF('hub_clue_ink')]]);
  if (n >= 1 && has('hub_emblem') && !F('hub_clue_emblem')) ch.push(['Have you seen a mark like this emblem?', [['Fennick Quill', 'Never! Never in my life. Is there writing on the back? Don’t read the back.'], ['me', '(He went as white as a sail. And how does he know there’s writing on the back?)'], () => setF('hub_clue_emblem')]]);
  if (n >= 5) ch.push(['Why is there a pin in the sky on your big map?', [['Fennick Quill', 'That? Ha. Ha ha. That’s a… cloud. A cloud I’m very fond of.'], ['Fennick Quill', 'Mapmakers get attached to clouds. It’s a known thing. Look it up.'], () => setF('hub_clue_chart')]]);
  ch.push(['Bye!', [['Fennick Quill', 'Toodle-oo! Safe travels. I’ll be watching! Your progress. On my maps.', { mood: 'happy' }]]]);
  lines.push({ choices: ch });
  say(lines);
}
function hubChartRead() {
  const n = hubSagaN(), st = hubStage();
  const pins = HUB_STORY_ISLES.filter((id) => S.stamps.includes(id)).map(hubIsleName);
  let t = 'A huge hand-drawn chart of the whole island chain, with sea serpents in the corners and a compass rose the size of a cartwheel.';
  if (pins.length) t += `\nLittle red pins stick out of every island you’ve finished: ${pins.join(', ')}.`;
  if (n >= 5 && st !== 'R' && st !== 'W') t += '\nAnd one brass pin is stuck in the empty sky, right above Driftwind Harbor. There’s nothing there. Is there?';
  if (st === 'R') t += '\nSomeone has drawn a crown in the sky above the harbor, in thick grey ink. Next to it: “HOME, at last.”';
  if (st === 'W') t += '\nThe brass pin is gone from the sky above the harbor. In its place, in neat blue ink: “Here be: nothing at all. Lovely.”';
  openNote({ title: 'The Big Chart', style: 'paper', text: t + '\nSomeone used an awful lot of ink on the compass rose.', button: 'Check the ferry ticket', onClose: () => openPuzzle(harborChart()) });
  if (n >= 5 && st !== 'W') setF('hub_clue_chart');
}
SCENES.hub_charts = {
  id: 'hub_charts', island: 'hub', name: 'Quill & Compass', w: 960, h: 540, ground: 'floor',
  grounds: [[0, 960, 460]],
  bg(c) { c.fillStyle = '#2a3048'; c.fillRect(0, 0, W, H); },
  back(c) { hubInterior2d(c, '#3a5a78', '#e9d2a8', 'Quill & Compass'); },
  onEnter() { if (hubSagaN() >= 3 && !F('hub_clue_pigeon') && !hubRisen()) HUB.pending = 'pigeon'; },
  update(dt) { hubStoryUpdate(dt); },
  actors: [
    { name: 'Exit', door: 'hub_hill', spawn: { x: HUB_HILL_DOORS.charts, y: 460 }, x: 130, y: 460, w: 70, h: 100 },
    { name: 'Fennick Quill', x: 600, y: 460, look: HUBLOOK.fennick, behind: true, voice: 1.0, cond: () => !hubRisen() || hubWon(), talk: hubFennickTalk },
    { name: 'The Big Chart', x: 380, y: 300, w: 220, h: 170, hint: 'Look at: The Big Chart', talk: hubChartRead },
    { name: 'Ink Pot', x: 700, y: 430, w: 40, h: 62, hint: 'Look at: Ink Pot', talk() {
      if (hubWon()) { say([[null, 'The ink pot has a new label: “Fair-Weather Blue No. 1”. The cork is plain.']]); return; }
      if (hubSagaN() >= 2) { say([[null, 'A pot of very dark ink labelled “Squall-Grey No. 7”.'], ['me', has('hub_emblem') ? 'The cork is stamped with a swirl in a brass ring… the same mark as my emblem!' : 'The cork is stamped with a swirl in a brass ring. Fancy.'], () => setF('hub_clue_ink')]); }
      else say([[null, 'A pot of very dark ink. It smells like rain.']]);
    } },
    { name: 'Inky the Pigeon', x: 820, y: 300, w: 40, h: 40, hint: 'Look at: Inky the Pigeon', cond: () => (!F('hub_clue_pigeon') && !hubRisen()) || !!HUB.pigeon,
      update(dt, a) { if (HUB.pigeon) { a.x = HUB.pigeon.x; a.y = HUB.pigeon.y; } else { a.x = 820; a.y = 300; } },
      model3d(K, a) { const g = K.group({ dynamic: true }); K.into(g, () => hubPigeon3(K, 0, 0, 0, 0)); K.box({ parent: g, x: -2, y: -14, z: 6, w: 10, h: 7, d: 2, col: '#fff8ea' }); return (t) => { g.rotation.z = HUB.pigeon ? -0.6 : 0; g.position.y = HUB.pigeon ? Math.sin(t * 30) * 2 : 0; }; },
      draw(c, t) { hubPigeon(c, 0, 0, t, 0); },
      talk() { say([[null, 'A sleek grey pigeon with a tiny letter tube on its leg. It stares at you. Coo.'], ['Fennick Quill', 'That’s Inky. She carries letters to my aunt. My aunt lives… very high up.']]); } },
    { name: 'A note on the counter', x: 640, y: 430, w: 60, h: 40, cond: () => hubRisen() && !hubWon(), hint: 'Read: note', talk() { openNote({ title: 'A note, pinned under the ink pot', style: 'letter', text: 'Dear Customers,\nThe shop is CLOSED. I have gone up in the world.\nDo keep the maps. You will need them less than you think, now that every wind belongs to the Gale.\nToodle-oo!\n— F. Quill, Harbor Watch (retired)' }); } },
  ],
};

// ---------- Whisker & Wing: the pet shop ----------
const HUB_PET_SPOTS = { hub_crab: [250, 400], hub_seal: [345, 460], hub_kitelet: [440, 330], hub_moth: [690, 330], hub_tortoise: [790, 460], hub_drizzle: [880, 330] };
// how far back each pet sits (its tub, bed or perch is built at the same depth in hubPetsSet3d), so nobody walks through them
const HUB_PET_Z = { hub_crab: -66, hub_seal: -72, hub_kitelet: -50, hub_moth: -50, hub_tortoise: -72, hub_drizzle: -50 };
function hubFernTalk() {
  const ch = [];
  if (!F('hub_pet_starter')) ch.push(['Can I choose my free starter pet?', [() => hubStarterOffer()]]);
  ch.push(['Show me all the pets.', [() => hubOpenPetShop()]]);
  ch.push(['How do pets work?', [['Auntie Fern', 'Your pet follows you to every island! Click it to hear what it’s thinking. Switch pets in your Journal, under Powers & pets.']]]);
  if (hubSagaN() >= 3) ch.push(['Heard any news?', [['Auntie Fern', hubWon() ? 'My parrots have a new word: “home”. They shout it at the breeze. Lovely to have a breeze again, dear.' : hubRisen() ? 'My birds won’t stop staring at that fortress in the sky. Neither will I, dear.' : 'My parrots have learned a new word: “Gale”. They whisper it at night. I don’t like it one bit.']]]);
  ch.push(['Just looking!', [['Auntie Fern', 'Look all you like, sweet pea. Gently with the moth. He’s shy.']]]);
  say([['Auntie Fern', rnd(['Hello, sweet pea! Every pet in here is house-trained. Mostly.', 'Welcome to Whisker & Wing! Wipe your feet, the crab just mopped.', 'Ah, my favourite customer! Don’t tell the others.']), { mood: 'happy' }], { choices: ch }]);
}
function hubStarterLines() {
  const pick = (id) => [`${PETS[id].name}, please!`, [() => { hubBuyPet(id, true); setF('hub_pet_starter'); }, ['Auntie Fern', `A perfect match! Look, ${PETS[id].name} likes you already.`, { mood: 'happy' }]]];
  return [['Auntie Fern', 'Every new face in the harbor gets a friend, on the house. Pick one, sweet pea!', { mood: 'happy' }],
    { choices: [pick('hub_crab'), pick('hub_seal'), pick('hub_kitelet'), ['Let me look around first.', [['Auntie Fern', 'Take your time! Ask me when you’re ready.']]]] }];
}
function hubStarterOffer() { say(hubStarterLines()); }
SCENES.hub_pets = {
  id: 'hub_pets', island: 'hub', name: 'Whisker & Wing', w: 960, h: 540, ground: 'floor',
  grounds: [[0, 960, 460]],
  bg(c) { c.fillStyle = '#3a2a24'; c.fillRect(0, 0, W, H); },
  back(c) { hubInterior2d(c, '#e9d6a8', '#7a9a5a', 'Whisker & Wing'); },
  onEnter() { hubCheckBadges(); if (!F('hub_pet_starter')) HUB.pending = 'starter'; },
  update() { if (HUB.pending === 'starter' && hubCanCut()) { HUB.pending = null; cutscene([{ walk: 'Auntie Fern', to: 312, speed: 200 }, { say: hubStarterLines() }], () => { const f = hubActor('hub_pets', 'Auntie Fern'); f.walkTo = 560; }); } },
  actors: [
    { name: 'Exit', door: 'hub_hill', spawn: { x: HUB_HILL_DOORS.pets, y: 460 }, x: 130, y: 460, w: 70, h: 100 },
    { name: 'Auntie Fern', x: 560, y: 460, look: HUBLOOK.fern, voice: 1.1, talk: hubFernTalk },
    ...HUB_PET_IDS.map((id) => ({ name: PETS[id].name, x: HUB_PET_SPOTS[id][0], y: HUB_PET_SPOTS[id][1], w: 60, h: 64, hint: `Look at: ${PETS[id].name}`, model3d: hubPetProp3(id),
      draw(c, t) { c.save(); c.scale(1.3, 1.3); if (PETS[id].fly) c.translate(0, -18); PETS[id].draw(c, t, { x: 0, y: 0, face: 1 }); c.restore(); },
      talk() {
        const p = PETS[id], own = S.pets.includes(id);
        say([[null, `${p.name}: ${p.desc}`], [null, `“${rnd(p.lines)}”`],
          { choices: own ? [['Come along with me!', [() => hubBuyPet(id)]], ['Bye, friend!', []]] : [[`Buy ${p.name} (${p.price} coins)`, [() => { if (hubBuyPet(id)) say([['Auntie Fern', 'Oh, you two are going to be trouble. The good kind.', { mood: 'happy' }]]); }]], ['Maybe later.', []]] }]);
      } })),
  ],
};

// ---------- The Gull's Nest: the hangout ----------
function hubKidTalk(kid) {
  const K_ = HUB_KIDS[kid], G = HUB_GAMES[K_.game];
  const first = [kid, rnd(hubWon() ? (Math.random() < 0.5 ? K_.after : K_.hi) : hubSagaN() >= 1 && Math.random() < 0.5 ? K_.rumor : K_.hi), { mood: 'happy' }];
  say([first, { choices: [
    [`Let’s play ${G.name}!`, [() => hubPlayGame(K_.game)]],
    ['How do you play?', [[kid, G.rules]]],
    ['See you later!', [[kid, rnd(['Later, sky-sailor!', 'Bye! Bring snacks next time!', 'See ya!'])]]],
  ] }]);
}
function hubCabinet(id, x) {
  const G = HUB_GAMES[id];
  return { name: G.name, x, y: 460, w: 90, h: 192, hint: `Play: ${G.name}`, talk() {
    say([[null, `${G.name}! You vs ${G.kid}. ${G.rules}`], { choices: [[`Challenge ${G.kid}!`, [() => hubPlayGame(id)]], ['See the high scores', [() => openNote({ title: `${G.name}: high scores`, style: 'poster', text: hubTableText(id) })]], ['Not now', []]] }]);
  } };
}
SCENES.hub_nest = {
  id: 'hub_nest', island: 'hub', name: 'The Gull’s Nest', w: 1280, h: 540, ground: 'floor',
  grounds: [[0, 1280, 460]],
  bg(c) { c.fillStyle = '#2a2030'; c.fillRect(0, 0, W, H); },
  back(c) { hubInterior2d(c, '#a8643a', '#62c6c9', 'The Gull’s Nest'); },
  onEnter() { hubCheckBadges(); },
  actors: [
    { name: 'Exit', door: 'hub_hill', spawn: { x: HUB_HILL_DOORS.nest, y: 460 }, x: 120, y: 460, w: 70, h: 100 },
    hubCabinet('snap', 300), hubCabinet('hoops', 640), hubCabinet('stack', 980),
    { name: 'Marlo', x: 390, y: 460, look: HUBLOOK.marlo, voice: 1.4, talk: () => hubKidTalk('Marlo') },
    { name: 'Tess', x: 730, y: 460, look: HUBLOOK.tess, voice: 1.5, wander: [720, 800, 40], talk: () => hubKidTalk('Tess') },
    { name: 'Bo', x: 1070, y: 460, look: HUBLOOK.bo, voice: 1.3, talk: () => hubKidTalk('Bo') },
    { name: 'High Score Board', x: 1180, y: 330, w: 130, h: 150, hint: 'Read: High Score Board', talk() { openNote({ title: 'The Gull’s Nest High Scores', style: 'poster', text: ['snap', 'hoops', 'stack'].map(hubTableText).join('\n\n') }); } },
  ],
};

// ============================================================
// 3D SETS for the new scenes + story dressing on the old ones
// ============================================================
// Corvina's statue: a bronze avatar on a stone plinth, holding up a bronze kite
const HUB_BRONZE = { skin: '#8a7a4a', hair: 'long', hairColor: '#7a6a3a', hat: 'goggles', hatColor: '#9a8a52', shirt: '#7a6e44', pattern: 'plain', extra: 'cape', extraColor: '#6e6440', pants: '#6e6440', shoes: '#5e5436', scarf: '#8a7a4a', eyes: 'round', brows: true, body: 'tall' };
function hubStatue3(K, x, z) {
  const stone = { col: '#b9b3c9', tex: 'stone', tile: 50 };
  K.box({ x, y: 460, z, w: 150, h: 22, d: 110, ...stone, r: 3 });
  K.box({ x, y: 438, z, w: 118, h: 96, d: 84, ...stone, r: 3 });
  K.box({ x, y: 342, z, w: 132, h: 14, d: 96, ...stone, r: 3 });
  K.box({ x, y: 412, z: z + 43, w: 88, h: 46, d: 3, col: '#b08a40', metal: 0.8, rough: 0.35, r: 2 });
  hubText3(K, { text: 'CORVINA KESTREL', x, y: 398, z: z + 45, w: 82, h: 12, ink: '#3a2a10', size: 8 });
  hubText3(K, { text: 'Fly high, come home', x, y: 412, z: z + 45, w: 80, h: 10, ink: '#3a2a10', size: 7 });
  // the bronze rider (uses the 3D avatar if it exists; frozen, not animated)
  let ok = false;
  if (typeof buildAvatar3D === 'function') try {
    const inst = buildAvatar3D(HUB_BRONZE); inst.root.position.set(x, -328, z); inst.root.scale.setScalar(1.45); K.add(inst.root, { dynamic: true });
    inst.update({ facing: 1, t: 0, dt: 0.016, seed: 3, mood: 'happy', talking: false, moving: false, look: { x: 0, y: -40 } });
    const bronze = M3.std('#9a8448', { metal: 0.75, rough: 0.42 }); inst.root.traverse((m) => { if (m.isMesh) m.material = bronze; }); ok = true;
  } catch (e) { ok = false; }
  if (!ok) { K.cyl({ x, y: 328, z, r: 20, rt: 14, h: 120, col: '#8a7a4a', metal: 0.6, rough: 0.45 }); K.sphere({ x, y: 190, z, r: 18, col: '#8a7a4a', metal: 0.6, rough: 0.45 }); }
  // tow-line up to a bronze kite overhead
  const kx = x + 138, ky = 112;
  hubBar3(K, { x1: x + 22, y1: 250, z1: z + 10, x2: kx, y2: ky + 30, z2: z, r: 1.6, col: '#7a6a3a' });
  K.extrude({ pts: [[kx, ky - 36], [kx + 26, ky], [kx, ky + 40], [kx - 26, ky]], d: 4, z, col: '#9a8a52', metal: 0.6, rough: 0.4 });
  hubEmblem3(K, { x: kx, y: ky, z: z + 5, s: 1.05 });   // her own rider's mark: the same gust in a ring the Gale flies
  K.extrude({ pts: [[kx - 4, ky + 40], [kx + 4, ky + 40], [kx + 14, ky + 70], [kx + 6, ky + 74]], d: 3, z, col: '#8a7a4a', metal: 0.6 });
  // sea-pinks and a few candles at her feet
  hubFlowers3(K, x - 70, x + 70, 460, z + 64, { gap: 9, cols: ['#ff8fb8', '#ff6f9d', '#ffd0e0'] });
  for (const dx of [-46, 46]) { K.cyl({ x: x + dx, y: 448, z: z + 58, r: 3, h: 10, col: '#fff3e6' }); K.sphere({ x: x + dx, y: 435, z: z + 58, r: 2.2, col: '#ffcf70', glow: 2.4, cast: false }); }
  K.glow({ x, y: 230, z: z + 60, r: 160, col: '#ffe2a0', opacity: 0.18 });
}
function hubHillSet3d(K) {
  hubSky3(K, [[-400, -760, -3400, 2.4], [900, -900, -3800, 3], [2000, -640, -3200, 2.2], [3100, -820, -3600, 2.8]]);
  hubSkyStory3(K, 1300, -4200, 520, 760);
  // the sea far below the hill, the harbor roofs and distant islands
  K.water({ x1: -3600, x2: 6000, y: 760, z1: -6400, z2: -900, col: '#2a91d0', amp: 4, opacity: 0.95, deep: '#0d3f6a' });
  K.hills({ x1: -4000, x2: 7000, y: 770, h: 30, amp: 90, freq: 5, seed: 11, z: -5800, d: 60, col: '#9ab9cf' });
  hubLighthouse3(K, 2600, -2900, 300);
  for (let i = 0; i < 16; i++) { const x = -400 + i * 190 + M3.hsh(i * 2) * 60, z = -1250 - M3.hsh(i * 7) * 200, y = 600 + M3.hsh(i) * 40; K.box({ x, y, z, w: 90, h: 70, d: 70, col: HUB_ROW_COLS[i % 7], r: 3 }); K.roof({ x, y: y - 70, z, w: 90, h: 40, d: 70, col: HUB_ROW_ROOFS[i % 5], over: 6 }); }
  // the hill top itself: grass bank behind the street, trees
  K.box({ x: 1000, y: 470, z: -520, w: 3200, h: 40, d: 420, col: '#79ad6a', tex: 'grass', tile: 160 });
  K.box({ x: 1000, y: 460, z: -60, w: 3000, h: 2, d: 110, col: '#d6ccb8', tex: 'tiles', tile: 60, cast: false, recv: true });
  for (const [x, z, s] of [[-60, -380, 1.1], [560, -420, 0.9], [940, -460, 1.2], [2120, -380, 1.1]]) K.tree({ x, y: 460, z, s, col: '#4f9e52' });
  K.grass({ x1: -200, x2: 2200, y: 460, z1: -320, z2: -200, n: 260, col: '#6fbf5a' });
  // ===== Quill & Compass (260-520) =====
  const qz = -150, qc = '#3f5f8a';
  K.box({ x: 390, y: 460, z: qz - 90, w: 250, h: 250, d: 180, col: qc, tex: 'planks', tile: 46 });
  K.box({ x: 390, y: 460, z: qz - 90, w: 256, h: 30, d: 186, col: '#8f8577', tex: 'stone', tile: 50 });
  K.roof({ x: 390, y: 210, z: qz - 90, w: 250, h: 90, d: 180, col: '#2a3048', tex: 'shingle', tile: 44 });
  hubSqWin3(K, { x: 316, y: 312, z: qz, w: 50, h: 54, frame: '#e9d2a8', glass: '#ffe3a8', lit: true });
  hubSqWin3(K, { x: 464, y: 312, z: qz, w: 50, h: 54, frame: '#e9d2a8', glass: '#ffe3a8', lit: true });
  for (const x of [316, 464]) K.picture({ x, y: 285, z: qz + 6.2, w: 40, h: 34, glow: 0.5, key: 'hubwinmap' + x, draw(c, w, h) { c.fillStyle = '#f2e2b8'; c.fillRect(0, 0, w, h); c.fillStyle = '#9ac8e0'; c.fillRect(3, 3, w - 6, h - 6); c.fillStyle = '#7ab86a'; for (const [a, b2, r] of [[12, 12, 6], [26, 20, 7], [16, 26, 4], [30, 9, 4]]) { c.beginPath(); c.arc(a, b2, r, 0, TAU); c.fill(); } c.strokeStyle = '#e8524a'; c.setLineDash([2, 2]); c.beginPath(); c.moveTo(12, 12); c.lineTo(26, 20); c.lineTo(30, 9); c.stroke(); } });
  hubDoor3(K, { x: 390, z: qz, w: 54, h: 88, col: '#2a3048', arch: true, frame: '#e9d2a8', step: true });
  hubBoard3(K, { x: 390, y: 232, z: qz + 8, w: 190, h: 30, col: '#e9d2a8', rim: '#c9a24a', text: 'Quill & Compass', size: 17 });
  { const sg = K.group({ x: 470, y: 330, z: qz + 30, dynamic: true }); K.box({ parent: sg, y: -18, w: 4, h: 18, d: 4, col: '#3a3350' }); K.cyl({ parent: sg, y: 30, r: 22, h: 4, col: '#e9d2a8', rx: Math.PI / 2 }).position.set(0, -42, 0); K.picture({ parent: sg, x: 0, y: 42, z: 2.6, w: 40, h: 40, alpha: true, key: 'hubcompass', draw(c, w, h) { c.translate(w / 2, h / 2); c.fillStyle = '#2f5f9a'; for (let i = 0; i < 4; i++) { c.rotate(Math.PI / 2); c.beginPath(); c.moveTo(0, -18); c.lineTo(4, 0); c.lineTo(-4, 0); c.closePath(); c.fill(); } c.fillStyle = '#e8524a'; c.beginPath(); c.moveTo(0, -18); c.lineTo(4, 0); c.lineTo(-4, 0); c.fill(); } }); K.anim((t) => { sg.rotation.z = Math.sin(t * 1.3) * 0.08; }); }
  // rooftop: a telescope and (once the stamps grow) the pigeon loft
  K.cyl({ x: 440, y: 150, z: qz - 60, r: 6, h: 30, col: '#c9a24a', metal: 0.7 }); hubBar3(K, { x1: 430, y1: 130, z1: qz - 60, x2: 470, y2: 100, z2: qz - 60, r: 6, col: '#c9a24a', metal: 0.75, rough: 0.3 });
  if (hubSagaN() >= 3) { K.box({ x: 330, y: 170, z: qz - 60, w: 50, h: 36, d: 40, col: '#7a6a5a', tex: 'planks', tile: 30 }); K.roof({ x: 330, y: 134, z: qz - 60, w: 50, h: 18, d: 40, col: '#2a3048', over: 4 }); hubPigeon3(K, 330, 132, qz - 40, 1); }
  hubBarrelPair3(K, 280, -40); K.bush({ x: 500, y: 460, z: qz + 30, s: 0.7 });
  // ===== Whisker & Wing (640-900) =====
  const pz = -140;
  K.box({ x: 770, y: 460, z: pz - 90, w: 250, h: 200, d: 180, col: '#cfe5c4', tex: 'planks', tile: 40 });
  K.box({ x: 770, y: 460, z: pz - 90, w: 256, h: 24, d: 186, col: '#bdb6cf', tex: 'stone', tile: 40 });
  K.roof({ x: 770, y: 260, z: pz - 90, w: 250, h: 84, d: 180, col: '#4f8a6a', tex: 'shingle', tile: 40 });
  K.torus({ x: 700, y: 340, z: pz + 6, r: 30, t: 6, col: '#fff3e6' }); K.cyl({ x: 700, y: 340, z: pz + 2, r: 28, h: 3, col: '#bfe4f6', glow: 0.5, rx: Math.PI / 2 }).position.set(700, -340, pz + 2);
  K.sphere({ x: 700, y: 348, z: pz + 10, r: 12, col: '#ff8a4a' });
  hubSqWin3(K, { x: 846, y: 330, z: pz, w: 46, h: 48, frame: '#fff3e6', glass: '#ffe3a8', lit: true, box: true });
  hubDoor3(K, { x: 770, z: pz, w: 52, h: 84, col: '#e8524a', arch: true, frame: '#fff3e6', step: true });
  hubBoard3(K, { x: 770, y: 236, z: pz + 8, w: 180, h: 30, col: '#fff3e6', rim: '#4f8a6a', text: 'Whisker & Wing', size: 17 });
  for (const [x, y] of [[650, 290], [890, 280]]) { K.box({ x, y, z: pz + 16, w: 20, h: 18, d: 18, col: '#e8a04a', r: 2 }); K.roof({ x, y: y - 18, z: pz + 16, w: 20, h: 10, d: 18, col: '#b8584a', over: 3 }); K.cyl({ x, y: y - 9, z: pz + 25.5, r: 3, h: 1, col: '#2a2140', rx: Math.PI / 2 }).position.set(x, -(y - 9), pz + 25.5); }
  hubCat3(K, { x: 820, y: 200, z: pz - 70, col: '#f0a050', face: -1 });
  hubFlowers3(K, 650, 730, 460, pz + 40); hubFlowers3(K, 812, 892, 460, pz + 40, { seed: 2 });
  // ===== The Gull's Nest (1000-1360): an old boathouse with a crow's-nest lookout =====
  const nz = -170;
  K.box({ x: 1180, y: 460, z: nz - 100, w: 360, h: 220, d: 200, col: '#c98a5a', tex: 'planks', tile: 50 });
  K.box({ x: 1180, y: 460, z: nz - 100, w: 366, h: 26, d: 206, col: '#8f8577', tex: 'stone', tile: 50 });
  K.roof({ x: 1180, y: 240, z: nz - 100, w: 360, h: 100, d: 200, col: '#2f8a8a', tex: 'shingle', tile: 50 });
  for (let i = 0; i < 4; i++) { const x = 1040 + i * 94; if (Math.abs(x - 1180) < 40) continue; K.torus({ x, y: 330, z: nz + 4, r: 20, t: 5, col: '#e0b04e', metal: 0.7, rough: 0.35 }); K.cyl({ x, y: 330, z: nz, r: 18, h: 3, col: '#ffcf70', glow: 1.4, rx: Math.PI / 2 }).position.set(x, -330, nz); }
  for (const [x, y] of [[1040, 320], [1250, 392]]) { K.torus({ x, y, z: nz + 4, r: 20, t: 5, col: '#e0b04e', metal: 0.7, rough: 0.35 }); K.cyl({ x, y, z: nz, r: 18, h: 3, col: '#ffcf70', glow: 1.4, rx: Math.PI / 2 }).position.set(x, -y, nz); }
  hubDoor3(K, { x: HUB_HILL_DOORS.nest, z: nz, w: 62, h: 96, col: '#2f8a8a', arch: true, frame: '#fff3d6', step: true });
  hubBoard3(K, { x: 1236, y: 262, z: nz + 8, w: 196, h: 32, col: '#fff3d6', rim: '#e0b04e', text: 'THE GULL’S NEST', size: 18 });
  hubText3(K, { text: 'Games · Snacks · Friends', x: 1236, y: 296, z: nz + 2, w: 160, h: 16, ink: '#fff6e0', outline: '#2a2140', ow: 3, size: 11 });
  // balcony (the platform at y 330) and the crow's nest (y 206)
  K.box({ x: 1250, y: 344, z: -30, w: 150, h: 14, d: 60, col: '#a0623d', tex: 'planks', tile: 40, r: 2 });
  for (let x = 1184; x <= 1316; x += 16) K.cyl({ x, y: 330, z: 0, r: 1.6, h: 24, col: '#fff3d6' });
  hubBar3(K, { x1: 1180, y1: 306, z1: 0, x2: 1320, y2: 306, z2: 0, r: 2, col: '#fff3d6' });
  for (const x of [1186, 1314]) K.box({ x, y: 460, z: -30, w: 10, h: 116, d: 10, col: '#7a4527', tex: 'planks', tile: 30 });
  K.cyl({ x: 1040, y: 460, z: -90, r: 7, h: 330, col: '#7a4527', tex: 'bark' });
  K.cyl({ x: 1040, y: 220, z: -40, r: 56, rt: 58, h: 14, col: '#a0623d', tex: 'planks', tile: 30 });
  K.cyl({ x: 1040, y: 206, z: -40, r: 58, h: 26, col: '#c98a5a', tex: 'planks', tile: 30, open: true });
  K.cyl({ x: 1040, y: 180, z: -60, r: 3, h: 90, col: '#7a4527' });
  K.flag({ x: 1040, y: 92, z: -60, h: 4, w: 46, fh: 26, col: '#ffd25a' });
  K.bunting({ x1: 896, y1: 250, x2: 1004, y2: 236, z: -60, sag: 20, n: 6 });
  for (const [x, col] of [[1026, '#e8524a'], [1336, '#62c6c9']]) { K.cyl({ x, y: 460, z: nz + 30, r: 14, rt: 16, h: 24, col: '#c8714a' }); K.sphere({ x, y: 420, z: nz + 30, r: 18, col: '#4f9e52', ico: 1, flat: true }); K.sphere({ x: x + 6, y: 408, z: nz + 40, r: 5, col }); }
  hubGull3(K, { x: 1070, y: 176, z: -40, face: -1 });
  // ===== Kestrel Plaza (1440-1980) =====
  K.box({ x: 1720, y: 461, z: -40, w: 560, h: 2, d: 180, col: '#cfc6d8', tex: 'stone', tile: 60, cast: false });
  hubStatue3(K, 1700, -80);
  for (let x = 1450; x < 2060; x += 14) K.cyl({ x, y: 458, z: -230, r: 1.8, h: 44, col: '#2f4a48', metal: 0.5 });
  hubBar3(K, { x1: 1446, y1: 414, z1: -230, x2: 2060, y2: 414, z2: -230, r: 2.4, col: '#2f4a48', metal: 0.5 });
  for (const x of [1520, 1880]) { const b = K.group({ x, y: 460, z: -150 }); K.box({ parent: b, y: -26, w: 90, h: 6, d: 26, col: '#a0623d', tex: 'planks', tile: 30 }); K.box({ parent: b, y: -40, z: -12, w: 90, h: 22, d: 4, col: '#a0623d', tex: 'planks', tile: 30 }); for (const k of [-38, 38]) K.box({ parent: b, x: k, y: 0, w: 6, h: 26, d: 24, col: '#2f4a48', metal: 0.5 }); }
  // telescope on a stand
  { const tg = K.group({ x: 1910, y: 460, z: -20 }); K.cyl({ parent: tg, y: 0, r: 14, h: 8, col: '#2f4a48', metal: 0.5 }); K.cyl({ parent: tg, y: -8, r: 3, h: 70, col: '#2f4a48', metal: 0.5 }); hubBar3(K, { parent: tg, x1: -18, y1: -84, x2: 26, y2: -100, r: 6, rt: 7, rb: 5, col: '#c9a24a', metal: 0.75, rough: 0.3 }); }
  K.lamp({ x: 1470, y: 460, z: -60, h: 140, int: 1.0, dist: 260 });
  // posters: the Gale's propaganda and the WANTED notices
  const n = hubSagaN();
  if (n >= 1 && !hubRisen()) { hubPoster3(K, { x: 296, y: 400, z: qz + 4, kind: 'gale' }); }
  if (n >= 3 && !hubWon()) { K.cyl({ x: 590, y: 460, z: -40, r: 5, h: 120, col: '#7a4527', tex: 'bark' }); hubPoster3(K, { x: 590, y: 380, z: -34, kind: 'wanted', w: 44, h: 56 }); hubPoster3(K, { x: 1370, y: 400, z: nz + 30, kind: 'wanted', w: 40, h: 52, rz: 0.06 }); }
  if (n >= 5 && !hubRisen()) { hubPoster3(K, { x: 860, y: 410, z: pz + 4, kind: 'gale', w: 38, h: 50, rz: -0.08 }); }
  // Bramble's too-small bush (stage 1-2)
  if (hubStage() === '1') K.bush({ x: 1520, y: 460, z: 10, s: 0.55 });
  if (hubStage() === '7' || hubStage() === '8') { K.box({ x: 955, y: 420, z: 6, w: 34, h: 6, d: 30, col: '#c9b58a' }); }
  // birds, petals, motes
  hubGull3(K, { x: 900, y: 80, z: -800, fly: { r: 380, sp: 0.3, rz: 0.4 } });
  hubGull3(K, { x: 1700, y: 40, z: -1000, s: 0.9, fly: { r: 300, sp: -0.25, rz: 0.4 } });
  K.motes({ x1: 0, x2: 2000, y1: 60, y2: 440, z1: -300, z2: 60, n: 40, kind: 'float', col: '#fff4d0', size: 5, opacity: 0.5 });
  // foreground planters at the bottom corners
  for (const x of [200, 1560]) { const g = K.group({ x, y: 548, z: 230 }); K.lathe({ parent: g, pts: [[0, 0], [48, 0], [56, -60], [62, -62], [62, -70], [0, -70]], col: '#c8714a', seg: 18 }); for (let i = 0; i < 7; i++) K.sphere({ parent: g, x: -40 + i * 13, y: -80 - M3.hsh(i + x) * 8, z: (i % 3 - 1) * 14, r: 12, col: i % 2 ? '#3f8a4f' : '#4f9e52', ico: 1, flat: true }); }
}
function hubBarrelPair3(K, x, z) { K.barrel({ x, y: 460, z, s: 0.75 }); K.barrel({ x: x + 34, y: 460, z: z - 14, s: 0.7, col: '#9a6036' }); }

// ---------- shared interior shell: floor, back wall, wainscot, ceiling beams ----------
function hubRoom3(K, o) {
  const BZ = -262, w = o.w;
  K.box({ x: w / 2, y: 459.4, z: -60, w: w + 600, h: 1, d: 400, col: o.floor, tex: 'planks', tile: 90, cast: false });
  K.box({ x: w / 2, y: 470, z: BZ, w: w + 800, h: 640, d: 16, col: o.wall, tex: o.wallTex || 'wallpaper', tile: 96 });
  K.box({ x: w / 2, y: 460, z: BZ + 12, w: w + 800, h: 120, d: 6, col: o.wains, tex: 'planks', tile: 120 });
  K.box({ x: w / 2, y: 340, z: BZ + 16, w: w + 800, h: 10, d: 10, col: o.trim, r: 2 });
  K.box({ x: w / 2, y: 460, z: BZ + 16, w: w + 800, h: 24, d: 10, col: o.skirt || '#5a3a2a' });
  K.box({ x: w / 2, y: 22, z: -80, w: w + 900, h: 160, d: 380, col: o.ceil, tex: 'planks', tile: 120 });
  for (let x = -120; x < w + 200; x += 180) K.box({ x, y: 42, z: -80, w: 26, h: 24, d: 380, col: o.beam, tex: 'planks', tile: 60 });
  for (const x of [-30, w + 30]) K.box({ x, y: 470, z: -120, w: 30, h: 640, d: 300, col: o.wall, tex: o.wallTex || 'wallpaper', tile: 96 });
  // exit door at x 130 (left)
  hubDoor3(K, { x: 130, z: BZ + 10, w: 60, h: 98, col: o.door || '#7a4a2a', frame: o.trim });
  K.box({ x: 130, y: 462, z: BZ + 50, w: 84, h: 2, d: 50, col: '#c9a24a', tex: 'fabric', tile: 20, cast: false });
}
function hubHangLamp3(K, x, z, y = 150, col = '#ffd08a', light = true) {
  K.cyl({ x, y: y - 26, z, r: 0.8, h: 90, col: '#3a3350' });
  K.cone({ x, y: y, z, r: 22, h: 20, col: '#2f5f5a', metal: 0.4, rough: 0.4 });
  K.sphere({ x, y: y + 6, z, r: 7, col: '#fff1b8', glow: 2.6, cast: false });
  if (light) K.light({ x, y: y + 20, z: z + 30, col, int: 1.2, dist: 380 });
  K.glow({ x, y: y + 8, z: z + 6, r: 50, col, opacity: 0.45 });
}
function hubChartsSet3d(K) {
  const BZ = -262, st = hubStage(), n = hubSagaN(), risen = st === 'R';
  hubRoom3(K, { w: 960, floor: '#9a6a44', wall: '#4a7a88', wains: '#3a2a24', trim: '#e9d2a8', ceil: '#2a3048', beam: '#1e2234', door: '#2a3048' });
  // compass-rose rug
  const rug = K.cyl({ x: 470, y: 458.8, z: -40, r: 260, h: 1, col: '#e9d2a8', seg: 40, cast: false }); rug.scale.z = 0.32;
  K.picture({ x: 470, y: 458.2, z: -40, w: 300, h: 160, rx: -Math.PI / 2, key: 'hubrose', draw(c, w, h) { c.translate(w / 2, h / 2); c.scale(1, h / w); c.fillStyle = '#2f5f9a'; for (let i = 0; i < 8; i++) { c.rotate(Math.PI / 4); c.beginPath(); c.moveTo(0, -(i % 2 ? 80 : 140)); c.lineTo(14, 0); c.lineTo(-14, 0); c.closePath(); c.fill(); } c.fillStyle = '#e8524a'; c.beginPath(); c.arc(0, 0, 14, 0, TAU); c.fill(); } });
  // the Big Chart on the back wall (pins grow with the stamps)
  K.box({ x: 380, y: 400, z: BZ + 19, w: 250, h: 190, d: 8, col: '#5a3a2a', r: 3 });
  K.picture({ x: 380, y: 305, z: BZ + 23.4, w: 234, h: 174, res: 3, key: 'hubbigchart' + st + n, draw(c, w, h) { hubBigChartArt(c, w, h, n, risen); } });
  // shelves of rolled maps + globe
  for (const [x, rows] of [[640, 4], [860, 4]]) {
    K.box({ x, y: 460, z: BZ + 40, w: 150, h: 300, d: 50, col: '#5a3a2a', tex: 'planks', tile: 50 });
    for (let r = 0; r < rows; r++) { const y = 196 + r * 66; K.box({ x, y: y + 8, z: BZ + 54, w: 140, h: 6, d: 40, col: '#7a4a2a' }); for (let i = 0; i < 5; i++) { const m = K.cyl({ x: x - 56 + i * 28, y: y - 4, z: BZ + 60, r: 8, h: 40, col: ['#e9d2a8', '#f2e2c0', '#d8c098'][i % 3] }); m.rotation.x = Math.PI / 2; m.position.set(x - 56 + i * 28, -(y - 4), BZ + 62); } }
  }
  { K.cyl({ x: 760, y: 460, z: -150, r: 22, h: 6, col: '#5a3a2a' }); K.cyl({ x: 760, y: 454, z: -150, r: 3, h: 64, col: '#c9a24a', metal: 0.7 }); K.torus({ x: 760, y: 364, z: -150, r: 30, t: 2, col: '#c9a24a', metal: 0.7 }); const ball = K.sphere({ x: 760, y: 364, z: -150, r: 27, col: '#4a8ac8', tex: 'leaves', tile: 30, dynamic: true }); K.anim((t) => { ball.rotation.y = t * 0.4; }); }
  // the counter (Fennick stands behind it)
  // (it was 74 high, taller than his chin, so only his hat and eyes showed. People here are mostly head: chest height is 32.)
  const CT = 428;                                                    // the counter top
  K.box({ x: 640, y: 460, z: -16, w: 300, h: 460 - CT - 6, d: 40, col: '#7a4a2a', tex: 'planks', tile: 40, r: 3 });
  K.box({ x: 640, y: CT + 6, z: -16, w: 316, h: 6, d: 46, col: '#c9a26a', r: 2 });
  for (let i = 0; i < 3; i++) K.box({ x: 668 - i * 36, y: CT - (i === 1 ? 2 : 0), z: -14, w: 36, h: 2, d: 26, col: ['#f2e2c0', '#e9d2a8', '#fff3e0'][i], ry: (i - 1) * 0.2 });
  // the ink pot (its cork shows the gust emblem: a clue)
  K.cyl({ x: 700, y: CT, z: -10, r: 9, rt: 7, h: 14, col: '#2a3048', rough: 0.2, metal: 0.3 });
  K.cyl({ x: 700, y: CT - 14, z: -10, r: 5, h: 5, col: '#c9a26a' });
  hubEmblem3(K, { x: 700, y: CT - 20, z: -10, s: 0.42, when: () => hubSagaN() >= 2 && !hubWon() });
  hubBar3(K, { x1: 694, y1: CT - 14, z1: -10, x2: 676, y2: CT - 58, z2: -14, r: 1.2, col: '#fff8ee' });
  K.extrude({ pts: [[676, CT - 58], [668, CT - 78], [682, CT - 62]], d: 2, z: -14, col: '#fff8ee' });
  // perch + pigeon cage by the window (the pigeon itself is an actor)
  K.box({ x: 820, y: 320, z: -40, w: 60, h: 4, d: 8, col: '#7a4a2a' }); K.cyl({ x: 820, y: 460, z: -40, r: 3, h: 140, col: '#7a4a2a' });
  // skylight in the ceiling (the pigeon's escape route) + window light
  K.box({ x: 800, y: 26, z: -120, w: 120, h: 6, d: 120, col: '#dff0fa', glow: 1.2, cast: false });
  K.glow({ x: 800, y: 40, z: -80, r: 120, col: '#cfe8ff', opacity: 0.35 });
  hubSqWin3(K, { x: 200, y: 300, z: BZ + 10, w: 70, h: 90, frame: '#e9d2a8', glass: '#bfe4f6', lit: true });
  K.box({ x: 210, y: 460, z: -180, w: 110, h: 60, d: 50, col: '#5a3a2a', tex: 'planks', tile: 30, r: 2 }); K.box({ x: 210, y: 400, z: -180, w: 118, h: 5, d: 56, col: '#c9a26a' });
  K.lathe({ x: 236, y: 395, z: -180, pts: [[0, 0], [8, 0], [3, -4], [2, -30], [12, -40], [0, -40]], col: '#2f5f5a', metal: 0.4 }); K.sphere({ x: 236, y: 358, z: -176, r: 5, col: '#fff1b8', glow: 2.4, cast: false }); K.glow({ x: 236, y: 360, z: -170, r: 40, col: '#ffd08a', opacity: 0.5 });
  K.box({ x: 190, y: 395, z: -180, w: 46, h: 3, d: 32, col: '#f2e2c0', ry: 0.15 });
  K.light({ x: 800, y: 140, z: -80, col: '#cfe8ff', int: 0.8, dist: 420 });
  hubHangLamp3(K, 470, -60, 150); hubHangLamp3(K, 640, -40, 170, '#ffd08a', false);
  K.motes({ x1: 680, x2: 920, y1: 110, y2: 450, z1: -200, z2: 40, n: 40, kind: 'float', col: '#e8f4ff', size: 4, opacity: 0.5 });
  // after the reveal: papers everywhere and an open window
  if (risen) for (let i = 0; i < 14; i++) K.box({ x: 220 + M3.hsh(i * 3) * 640, y: 459, z: -120 + M3.hsh(i * 7) * 180, w: 24, h: 1, d: 18, col: i % 3 ? '#f2e2c0' : '#e9d2a8', ry: M3.hsh(i) * 3, cast: false });
  if (risen) K.box({ x: 640, y: CT, z: -10, w: 34, h: 3, d: 24, col: '#fff8ee', ry: 0.2 });
}
function hubBigChartArt(c, w, h, n, risen) {
  c.fillStyle = '#f2e2b8'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#9ac8e0'; c.fillRect(6, 6, w - 12, h - 12);
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1; for (let y = 16; y < h; y += 14) { c.beginPath(); for (let x = 6; x < w - 6; x += 12) { c.moveTo(x, y); c.quadraticCurveTo(x + 3, y - 2, x + 6, y); } c.stroke(); }
  const P_ = { hub: [117, 100], cove: [49, 132], moss: [66, 55], frost: [186, 135], comet: [171, 47], hollow: [23, 83], volt: [117, 157], colossus: [213, 85], tangle: [119, 35] };
  for (const [id, [x, y]] of Object.entries(P_)) { c.fillStyle = '#7ab86a'; c.beginPath(); c.ellipse(x, y, id === 'hub' ? 15 : 11, id === 'hub' ? 9 : 7, 0, 0, TAU); c.fill(); c.strokeStyle = '#5a4a2a'; c.lineWidth = 1.2; c.stroke(); }
  HUB_STORY_ISLES.slice().forEach((id) => { if (!S || !S.stamps.includes(id)) return; const [x, y] = P_[id]; c.fillStyle = '#e8524a'; c.beginPath(); c.arc(x + 4, y - 10, 3, 0, TAU); c.fill(); c.strokeStyle = '#3a2a1a'; c.beginPath(); c.moveTo(x + 4, y - 7); c.lineTo(x + 2, y - 1); c.stroke(); });
  if ((n >= 5 || risen) && !hubWon()) { c.fillStyle = '#c9a24a'; c.beginPath(); c.arc(121, 68, 3.4, 0, TAU); c.fill(); c.strokeStyle = '#3a2a1a'; c.beginPath(); c.moveTo(121, 71); c.lineTo(119, 78); c.stroke(); }
  if (risen) { c.strokeStyle = '#3a4256'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(100, 70); c.lineTo(106, 54); c.lineTo(113, 64); c.lineTo(120, 50); c.lineTo(127, 64); c.lineTo(134, 54); c.lineTo(140, 70); c.closePath(); c.stroke(); }
  c.fillStyle = '#3a2a1a'; c.font = `800 10px ${HUB_FONT}`; c.textAlign = 'center'; c.fillText('THE DRIFTWIND ISLES', w / 2, 16);
  c.fillStyle = '#2f5f9a'; c.beginPath(); c.moveTo(w - 22, h - 34); c.lineTo(w - 18, h - 22); c.lineTo(w - 26, h - 22); c.closePath(); c.fill(); c.fillText('N', w - 22, h - 38);
}
function hubPetsSet3d(K) {
  const BZ = -262;
  hubRoom3(K, { w: 960, floor: '#c99a66', wall: '#f2e2b8', wains: '#7a9a5a', trim: '#fff3e6', ceil: '#8a5a3a', beam: '#6a4228', skirt: '#4a6a3a', door: '#e8524a' });
  // straw-lined pens and perches for the pets (the pets are actors)
  for (const [x, y, kind] of [[250, 400, 'tub'], [345, 460, 'pen'], [440, 330, 'perch'], [690, 330, 'lamp'], [790, 460, 'pen'], [880, 330, 'perch']]) {
    // (beds and tub used to reach z -4, into the walking line: Auntie Fern stood inside the seal's bed to greet you. They now end at z -36.)
    if (kind === 'pen') { const pz = HUB_PET_Z.hub_seal; K.box({ x, y: 462, z: pz, w: 90, h: 8, d: 70, col: '#e8c870', tex: 'fabric', tile: 20, cast: false }); for (const k of [-1, 1]) K.box({ x: x + k * 46, y: 460, z: pz, w: 6, h: 30, d: 72, col: '#c99a66', tex: 'planks', tile: 30 }); K.box({ x, y: 460, z: pz - 36, w: 96, h: 30, d: 6, col: '#c99a66', tex: 'planks', tile: 30 }); K.box({ x, y: 460, z: pz + 36, w: 96, h: 10, d: 5, col: '#c99a66', tex: 'planks', tile: 30 }); }
    if (kind === 'tub') { const tz = HUB_PET_Z.hub_crab; K.cyl({ x, y: 460, z: tz, r: 26, h: 60, col: '#8a5a3a', tex: 'planks', tile: 30 }); K.cyl({ x, y: 402, z: tz, r: 24, h: 2, col: '#7fc4e8', rough: 0.1, metal: 0.2 }); }
    if (kind === 'perch' || kind === 'lamp') { K.cyl({ x, y: 460, z: -50, r: 3, h: 130, col: '#7a4a2a' }); K.box({ x, y: 330, z: -50, w: 54, h: 4, d: 6, col: '#7a4a2a' }); K.cyl({ x, y: 460, z: -50, r: 16, h: 6, col: '#7a4a2a' }); }
    if (kind === 'lamp') K.glow({ x, y: 300, z: -30, r: 60, col: '#ffe28a', opacity: 0.35, pulse: 2 });
  }
  // fish tank, glowing
  K.box({ x: 600, y: 300, z: BZ + 40, w: 140, h: 90, d: 50, col: '#7fd0f0', opacity: 0.45, rough: 0.05, metal: 0.2, glow: 0.4, cast: false });
  K.box({ x: 600, y: 310, z: BZ + 40, w: 150, h: 10, d: 56, col: '#5a3a2a' }); K.box({ x: 600, y: 206, z: BZ + 40, w: 150, h: 8, d: 56, col: '#5a3a2a' });
  const fish = []; for (let i = 0; i < 4; i++) fish.push(K.sphere({ x: 560 + i * 24, y: 260 - (i % 2) * 20, z: BZ + 44, r: 5, sx: 1.6, col: ['#ff8a4a', '#ffd25a', '#62c6c9', '#ff8fb8'][i], dynamic: true }));
  K.anim((t) => fish.forEach((f, i) => { f.position.x = 600 + Math.sin(t * 0.6 + i * 1.7) * 52; f.rotation.y = Math.cos(t * 0.6 + i * 1.7) > 0 ? 0 : Math.PI; }));
  K.box({ x: 600, y: 460, z: BZ + 40, w: 150, h: 150, d: 50, col: '#7a4a2a', tex: 'planks', tile: 40 });
  // birdcages hanging from the beams
  for (const [x, z] of [[330, -150], [870, -160]]) { K.cyl({ x, y: 120, z, r: 0.8, h: 60, col: '#3a3350' }); K.torus({ x, y: 200, z, r: 20, t: 2, col: '#c9a24a', metal: 0.7, rx: Math.PI / 2 }); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; K.cyl({ x: x + Math.cos(a) * 20, y: 200, z: z + Math.sin(a) * 20, r: 0.8, h: 46, col: '#c9a24a', metal: 0.7 }); } K.sphere({ x, y: 154, z, r: 20, sy: 0.4, col: '#c9a24a', metal: 0.7 }); K.sphere({ x, y: 186, z, r: 6, col: ['#ffd25a', '#62c6c9'][x > 500 ? 1 : 0] }); }
  // sign + paw-print banner, sacks of seed, cat tree
  hubBoard3(K, { x: 480, y: 120, z: BZ + 14, w: 280, h: 40, col: '#fff3e6', rim: '#4f8a6a', text: 'Whisker & Wing · Friends for Life', size: 16 });
  for (const [x, col] of [[200, '#e9d2a8'], [232, '#d8c098']]) { K.cyl({ x, y: 460, z: BZ + 60, r: 16, rt: 12, h: 40, col, tex: 'fabric', tile: 20 }); }
  { const ct = K.group({ x: 940, y: 460, z: -150 }); K.cyl({ parent: ct, y: 0, r: 6, h: 160, col: '#c9b58a', tex: 'fabric', tile: 20 }); for (const [y, w] of [[-60, 60], [-120, 50], [-160, 70]]) K.box({ parent: ct, y, w, h: 8, d: 50, col: '#b0405a', tex: 'carpet', tile: 30 }); }
  hubCat3(K, { x: 940, y: 300, z: -150, col: '#5a5a6a', dark: '#3a3a48', sleep: true });
  hubHangLamp3(K, 240, -40, 150); hubHangLamp3(K, 720, -40, 150, '#ffd08a');
  K.motes({ x1: 200, x2: 900, y1: 120, y2: 450, z1: -200, z2: 40, n: 30, kind: 'float', col: '#fff3d0', size: 4, opacity: 0.5 });
}
function hubNestSet3d(K) {
  const BZ = -262, w = 1280;
  hubRoom3(K, { w, floor: '#a0623d', wall: '#5a3a3a', wallTex: 'planks', wains: '#3a2a2a', trim: '#e0b04e', ceil: '#3a2020', beam: '#2a1616', door: '#2f8a8a' });
  // porthole windows looking out at the sky (and the storm)
  for (const x of [470, 810, 1140]) { K.torus({ x, y: 220, z: BZ + 10, r: 34, t: 7, col: '#e0b04e', metal: 0.7, rough: 0.35 }); K.cyl({ x, y: 220, z: BZ + 6, r: 32, h: 3, col: hubStormLevel() >= 3 ? '#7a8aa8' : '#9fd8ff', glow: 0.6, rx: Math.PI / 2 }).position.set(x, -220, BZ + 6); }
  // three arcade cabinets (actors at 300, 640, 980) with glowing screens
  for (const [x, id, col] of [[300, 'snap', '#e8524a'], [640, 'hoops', '#62c6c9'], [980, 'stack', '#ffd25a']]) {
    const z = -120; K.box({ x, y: 460, z, w: 92, h: 170, d: 70, col: '#2a2140', r: 4 });
    K.box({ x, y: 452, z: z + 10, w: 96, h: 16, d: 70, col, r: 3 });
    K.box({ x, y: 360, z: z + 30, w: 80, h: 14, d: 30, col: '#3a3350', r: 2, rx: -0.3 });
    for (const [bx, bc] of [[-20, '#e8524a'], [0, '#ffd25a'], [20, '#62c6c9']]) K.sphere({ x: x + bx, y: 354, z: z + 42, r: 4, col: bc, glow: 0.8 });
    K.picture({ x, y: 318, z: z + 35.5, w: 70, h: 52, glow: 1.1, key: 'hubscreen' + id, draw(c, ww, hh) { hubScreenArt(c, ww, hh, id); } });
    K.box({ x, y: 296, z: z + 6, w: 92, h: 22, d: 74, col, r: 3, glow: 0.4 });
    hubText3(K, { text: HUB_GAMES[id].name, x, y: 285, z: z + 43.5, w: 84, h: 18, ink: '#fff6e0', outline: '#2a2140', ow: 3, size: 12 });
    K.glow({ x, y: 320, z: z + 50, r: 70, col, opacity: 0.25, pulse: 3 });
  }
  // the high-score board on the wall (shows the real tables)
  K.box({ x: 1180, y: 410, z: BZ + 21, w: 150, h: 170, d: 8, col: '#2a2140', r: 3 });
  K.picture({ x: 1180, y: 326, z: BZ + 25.4, w: 140, h: 160, res: 3, glow: 0.4, key: 'hubhs' + getF('hub_hs_snap', 0) + '|' + getF('hub_hs_hoops', 0) + '|' + getF('hub_hs_stack', 0) + (S ? S.name : ''), draw(c, ww, hh) { hubScoreArt(c, ww, hh); } });
  // couch, bean bags, rug, snack counter with jars, string lights
  const rug = K.cyl({ x: 640, y: 458.8, z: -10, r: 360, h: 1, col: '#62c6c9', tex: 'carpet', tile: 80, seg: 40, cast: false }); rug.scale.z = 0.3;
  { const c0 = K.group({ x: 820, y: 460, z: -200 }); K.box({ parent: c0, y: 0, w: 180, h: 34, d: 60, col: '#b0405a', tex: 'fabric', tile: 30, r: 8 }); K.box({ parent: c0, y: -30, z: -22, w: 180, h: 44, d: 18, col: '#b0405a', tex: 'fabric', tile: 30, r: 8 }); for (const k of [-1, 1]) K.box({ parent: c0, x: k * 92, y: -10, w: 18, h: 52, d: 60, col: '#9a3550', tex: 'fabric', tile: 30, r: 6 }); for (const [x, col] of [[-50, '#ffd25a'], [40, '#62c6c9']]) K.box({ parent: c0, x, y: -36, z: -6, w: 36, h: 28, d: 12, col, tex: 'fabric', tile: 20, r: 6, rz: 0.12 }); }
  for (const [x, col] of [[200, '#7a5ac8'], [1150, '#4fb06a']]) K.sphere({ x, y: 440, z: -10, r: 30, sy: 0.6, col, tex: 'fabric', tile: 30 });
  K.box({ x: 520, y: 460, z: -210, w: 120, h: 70, d: 50, col: '#7a4a2a', tex: 'planks', tile: 30, r: 3 }); K.box({ x: 520, y: 390, z: -210, w: 130, h: 6, d: 56, col: '#e0b04e' });
  for (let i = 0; i < 4; i++) { K.cyl({ x: 478 + i * 28, y: 386, z: -210, r: 9, h: 24, col: '#cfeaf6', opacity: 0.6, rough: 0.05 }); K.sphere({ x: 478 + i * 28, y: 374, z: -210, r: 6, col: ['#e8524a', '#ffd25a', '#ff8fb8', '#7dd87a'][i] }); K.cyl({ x: 478 + i * 28, y: 362, z: -210, r: 9.5, h: 3, col: '#c9a24a' }); }
  hubBoard3(K, { x: 520, y: 300, z: BZ + 14, w: 120, h: 28, col: '#fff3d6', rim: '#e0b04e', text: 'SNACKS', size: 16 });
  for (let i = 0; i < 22; i++) { const x = 60 + i * 56, y = 90 + Math.sin(i / 21 * Math.PI * 3) * 14; K.sphere({ x, y, z: BZ + 30, r: 4, col: ['#ffd25a', '#ff8fb8', '#62c6c9', '#7dd87a'][i % 4], glow: 2, cast: false }); }
  K.rope({ pts: Array.from({ length: 12 }, (_, i) => [60 + i * 112, 86 + Math.sin(i / 11 * Math.PI * 3) * 14, BZ + 30]), r: 0.8, col: '#3a3350' });
  // a big ship's wheel and an oar on the wall, a gull mascot
  K.torus({ x: 640, y: 200, z: BZ + 18, r: 40, t: 5, col: '#a0623d', tex: 'planks' }); for (let i = 0; i < 4; i++) K.box({ x: 640, y: 200 + 52, z: BZ + 18, w: 6, h: 104, d: 6, col: '#a0623d', rz: i * Math.PI / 4 }).position.set(640, -200, BZ + 18);
  hubGull3(K, { x: 960, y: 166, z: BZ + 40, face: -1 });
  hubHangLamp3(K, 380, -40, 160); hubHangLamp3(K, 820, -40, 160); hubHangLamp3(K, 1160, -40, 160, '#ffcf80');
  K.motes({ x1: 100, x2: 1240, y1: 120, y2: 450, z1: -200, z2: 40, n: 30, kind: 'float', col: '#fff3d0', size: 4, opacity: 0.45 });
}
function hubScreenArt(c, w, h, id) {
  if (id === 'snap') { c.fillStyle = '#7cc8ef'; c.fillRect(0, 0, w, h); c.fillStyle = '#8a5a3a'; c.fillRect(w * 0.3, 6, 3, h - 10); hubFlag2d(c, 'K', w * 0.3 + 3, 8, 26, 18); hubFlag2d(c, 'E', w * 0.62, 30, 20, 14); }
  else if (id === 'hoops') { c.fillStyle = '#5fb3ec'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ff8a4a'; c.lineWidth = 3; for (const x of [22, 50]) { c.beginPath(); c.ellipse(x, h / 2, 5, 14, 0, 0, TAU); c.stroke(); } c.fillStyle = '#e8524a'; c.beginPath(); c.moveTo(12, 14); c.lineTo(18, 22); c.lineTo(12, 30); c.lineTo(6, 22); c.closePath(); c.fill(); }
  else { c.fillStyle = '#ffd8a8'; c.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#c68b52' : '#d9a06a'; c.fillRect(w / 2 - 18 + Math.sin(i) * 4, h - 8 - i * 7, 36 - i * 2, 6); } }
}
function hubScoreArt(c, w, h) {
  c.fillStyle = '#1e1a2a'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#ffd25a'; c.font = `800 11px ${HUB_FONT}`; c.textAlign = 'center'; c.fillText('HIGH SCORES', w / 2, 13);
  let y = 26;
  for (const id of ['snap', 'hoops', 'stack']) {
    const G = HUB_GAMES[id], rows = G.table.slice(); const best = getF('hub_hs_' + id, 0); if (best && S) rows.push([S.name + '!', best]); rows.sort((a, b) => b[1] - a[1]);
    c.fillStyle = '#62c6c9'; c.font = `800 8.5px ${HUB_FONT}`; c.textAlign = 'left'; c.fillText(G.name, 6, y); y += 10;
    for (const [nm, sc] of rows.slice(0, 3)) { c.fillStyle = nm.endsWith('!') ? '#ffd25a' : '#fff6e0'; c.font = `700 7.5px ${HUB_FONT}`; c.textAlign = 'left'; c.fillText(nm.slice(0, 16), 8, y); c.textAlign = 'right'; c.fillText(String(sc), w - 6, y); y += 9; }
    y += 6;
  }
}
// story dressing for the dock and Main Street (storm, posters, the Stormcrown)
function hubDockStory3(K) {
  const z = -1140, depth = K.depthScale(z);
  HUB_RED_LIGHTS.forEach(([x,y], i) => {
    const balloon = hubSignalBalloon3(K, true);
    balloon.scale.setScalar(.32 / depth);
    balloon.position.set(480 + (x - 480) / depth, -270 - (y - 270) / depth, z);
    const start = balloon.position.y;
    K.anim(t => {
      balloon.visible = !(getF('hub_pilots') & (1 << i));
      balloon.position.y = start + Math.sin(t * .9 + i * 3) * 12;
      balloon.rotation.z = Math.sin(t * 1.3 + i) * .08;
    });
  });
  hubSkyStory3(K, 850, -4200, 470, 492);
}
function hubMainStory3(K) {
  hubSkyStory3(K, 1250, -4200, 120);
  const n = hubSagaN();
  if (n >= 1 && !hubRisen()) hubPoster3(K, { x: 290, y: 398, z: -37, kind: 'gale', w: 30, h: 40, rz: -0.05 });
  if (n >= 3 && !hubWon()) hubPoster3(K, { x: 1255, y: 446, z: -22.5, kind: 'wanted', w: 22, h: 30, rz: 0.04 });
}

// ---------- Old Pim's memories of Corvina: one for each stage of the saga, then the logbook ----------
// They never wait for the lucky-key errand: the main path has to deliver them.
const HUB_PIM_MEM = [
  [1, 'hub_pim_m1', () => [['Old Pim', 'You’ve seen the statue on Kestrel Hill? Corvina Kestrel. Fastest kite on the water.'], ['Old Pim', 'I knew her, you know. I was the dockhand boy. I held her tow-line, the day of the Great Squall.'], ['me', 'Wow. What was she like?'], ['Old Pim', 'Brave. Stubborn. Funny. A bit like you.', { mood: 'happy' }],
    ['Old Pim', 'She painted a little gust in a ring on her kite. Her own rider’s mark. Nobody else ever flew it.'], ...(has('hub_emblem') ? [['me', '(A gust in a ring. Just like the emblem that glider dropped…)']] : [])]],
  [3, 'hub_pim_m3', () => [['Old Pim', 'Corvina tied her own tow-line every morning. Double knot, then a sailor’s hitch.'], ['Old Pim', 'She used to say a good line always brings you home. Always.', { mood: 'sad' }], ['Old Pim', 'Then she’d shout it from the kite, the same every time. “Fly high, come home!”']]],
  [5, 'hub_pim_m5', () => [['Old Pim', 'Thirty years ago this very week, the Great Squall came. Blew the gulls inside out.', { mood: 'sad' }], ['Old Pim', 'Everyone says “lost”. Lost, lost, lost. I hate that word.'], ['me', 'Pim? Are you okay?'], ['Old Pim', 'Old man, old memories. Ask me again when the storm out there gets worse. It will.']]],
];
// the next thing Pim has to tell right now: a memory, the logbook ('log'), or nothing
function hubPimNext() {
  const n = hubSagaN();
  if (F('hub_pim_log_told') || S.saga.includes('hub_logbook')) return null;
  if (n >= 6 || hubRisen()) return F('hub_pim_m1') ? 'log' : HUB_PIM_MEM[0];   // late starters hear who she was first, then the logbook
  return HUB_PIM_MEM.find(([k, f]) => n >= k && !F(f)) || null;
}

// ============================================================
// THE OLD SCENES, UPGRADED (wrapping the original behaviour so old saves keep working)
// ============================================================
Object.assign(ISLANDS.hub, {
  secrets: 5,
  goal: () => {
    const n = hubSagaN();
    if (!F('hub_met_wren')) return 'Say hello to Captain Wren on the dock.';
    if (hubWon()) return Object.keys(SAGA).every((id) => S.saga.includes(id)) ? 'The winds are home. Go and say hello to your friends.' : 'The winds are home. Some Gale Files are still out there.';
    if (hubRisen()) return 'The Stormcrown is up! Fly the Kitefish to it.';
    if (n >= 8) return 'Something is happening at the dock!';
    if (has('hub_logbook') && !F('hub_logbook_shown')) return 'Show Old Pim his logbook.';
    if (F('hub_pim_log_told') && !F('hub_logbook_found')) return 'Open Pim’s sea chest in the net-shed loft.';
    if (n >= 6 && hubPimNext()) return 'Old Pim on Main Street has something to tell you.';
    if (!S.flags.seen_hub_hill) return 'Explore Kestrel Hill, past the end of Main Street.';
    if (!n) { const first = typeof FIRST_ISLAND !== 'undefined' && ISLANDS[FIRST_ISLAND]; return first ? `Fly the Kitefish to ${first.name}, a good first stop.` : 'Fly the Kitefish to an island.'; }
    return `Fly the Kitefish to an island. (${n} of 8 stamps)`;
  },
  quests: () => {
    const n = hubSagaN(), q = [
      { name: 'Pim’s lucky key', done: F('hub_pim_done'), hint: F('hub_pim_asked') ? 'Something magnetic, something stringy… and the well.' : 'Old Pim by the well has lost something. Ask him what’s wrong.' },
      { name: 'The notice-board lockbox', done: F('hub_lockbox'), hint: 'The postcard on the board has the clue.' },
    ];
    q.push({ name: 'The missing pier', done: F('hub_channel'), hint: 'Match the ferry ticket to the chart under Stories in your Journal.' });
    if (F('hub_channel')) q.push({ name: 'The three lost pilots', done: F('hub_rescue'), hint: 'Choose Rescue flight in Sky Rally on the map.' });
    if (F('hub_glider_seen')) q.push({ name: 'The statue on Kestrel Hill', done: S.saga.includes('hub_statue'), hint: 'Go up the hill road at the end of Main Street and read the statue’s plaque.' });
    if (S.flags.seen_hub_pets) q.push({ name: 'A friend for the road', done: S.pets.length > 0, hint: 'Auntie Fern at Whisker & Wing gives every newcomer a free pet.' });
    if (S.flags.seen_hub_nest) q.push({ name: 'Gull’s Nest challenger', done: ['snap', 'hoops', 'stack'].every((g) => F('hub_win_' + g)), hint: `Beat Marlo, Tess and Bo at their games. (${['snap', 'hoops', 'stack'].filter((g) => F('hub_win_' + g)).length} of 3)` });
    // from the first stamp, whether or not the lucky key was ever found
    if (n >= 1) q.push({ name: 'Old Pim’s memories', done: F('hub_logbook_shown'),
      hint: has('hub_logbook') ? 'Show Old Pim the logbook from his chest. (Use it on him from your Backpack.)'
        : F('hub_pim_log_told') ? 'Pim’s sea chest is up in the net-shed loft on the dock. Its four-letter lock word is the last word on Corvina’s statue.'
        : hubPimNext() ? 'Old Pim, by the well on Main Street, has something to tell you.' : 'Talk to Old Pim after each island you finish. He remembers a little more each time.' });
    if (n >= 8) q.push({ name: 'The Stormcrown', done: hubWon(), hint: hubRisen() ? 'Fly the Kitefish up to the fortress in the sky.' : 'Go to the dock.' });
    return q;
  },
});

// ---------- the dock: arrival glider, the rise, Pim's sea chest ----------
{
  const D = SCENES.hub_dock, wren = hubActor('hub_dock', 'Captain Wren'), oldWren = wren.talk;
  D.onEnter = function () { hubOnEnterOutdoor('hub_dock'); };
  D.update = function (dt) { hubStoryUpdate(dt); };
  wren.talk = function () {
    if (!F('hub_met_wren')) return oldWren.call(this);
    const n = hubSagaN(), st = hubStage();
    // after the finale she knows the winds are home
    if (st === 'W') {
      say([['Captain Wren', rnd(['See those sails moving again? That’s your doing.', 'Keeper of the Eight Winds, in MY harbor. I’m telling everyone.', 'Pim’s by the well if you want company. He’s smiling. It’s unsettling.']), { mood: 'happy' }], { choices: [
        ['How’s the harbor?', [['Captain Wren', 'Every sail in the bay is full. The gulls are showing off. And that fortress is parked where I can keep an eye on it.']]],
        ['Where is everybody?', [['Captain Wren', 'Still celebrating! Pick the Stormcrown on your map and the Kitefish will take you to the party.']]],
        ['Anything left to do?', [['Captain Wren', 'Your Journal keeps count of the Gale Files and secrets you’ve found.'], ['Captain Wren', 'Every island is still out there, and they’ll all be glad to see you.']]],
        ['Bye!', [['Captain Wren', 'Fair winds, Keeper. They’re all yours now.']]],
      ] }]);
      return;
    }
    if (st === 'R') {
      say([['Captain Wren', rnd(['It’s still up there. Watching us. Go get our wind back, {name}.', 'The Kitefish has never flown that high. But it’s never had YOU before.', 'Fennick sold me a map last month. I should have known. It had spelling mistakes on purpose.'])],
        ...(hubPimNext() ? [['Captain Wren', 'And go and see Old Pim before you fly. He’s been wanting a word with you.']] : [])]);
      return;
    }
    const rumor = { 1: 'Folk are whispering about grey sails on the horizon. Keep that emblem handy.', 3: 'Those WANTED posters on the board? Gully’s idea. The pie reward was mine.', 5: 'That storm out there grows every time you win. I don’t like it, {name}. Not one bit.', 7: 'One more island. Just one. And then… I don’t know what happens then.', 8: 'Something is happening! Stay close to me!' }[st];
    const ch = [['Any news?', [['Captain Wren', rumor || 'Quiet seas, happy gulls. Long may it last!']]]];
    // the opening hook, explained: it was Corvina Kestrel's own mark
    if (has('hub_emblem')) ch.push(['About that brass emblem…', [['Captain Wren', 'A swirl of wind in a ring. The last time I saw that mark, it was painted on a kite.', { mood: 'sad' }], ['Captain Wren', 'That was the day of the Great Squall, thirty years ago.'], ['Captain Wren', 'Corvina Kestrel’s kite. Our best rider. It was her own mark, and we lost her that day.'], ['Captain Wren', 'Why a grey glider is carrying it now, I don’t know.'], ['Captain Wren', 'Old Pim knew her best. Ask him. And look at her statue, up on Kestrel Hill.']]]);
    ch.push(['Any tips?', [['Captain Wren', n ? rnd(['Stuck? Check your Journal. It tracks what you’re up to on each island.', 'Coins hide in high places and behind things. Look up!', 'Up on Kestrel Hill there’s a pet shop, a chart shop and The Gull’s Nest. The kids there play games for coins!', 'Mabel’s shop in town has outfits. You can also copy what people are wearing while you talk to them.']) : 'New to all this? Start with Tidewhistle Cove. It’s marked on your map. And check your Journal whenever you’re stuck.']]]);
    ch.push(['Bye!', [['Captain Wren', 'Islands won’t save themselves! Well. Some might. Most won’t.']]]);
    say([['Captain Wren', n ? `${n} stamp${n > 1 ? 's' : ''}! The whole harbor’s talking about you.` : 'Ready to fly, sky-sailor?', { mood: 'happy' }], { choices: ch }]);
  };
  D.actors.push(
    { name: 'Gale Glider', x: 1950, y: 110, w: 10, h: 10, passive: true, cond: () => !!HUB.glider, update(dt, a) { if (HUB.glider) { a.x = HUB.glider.x; a.y = HUB.glider.y; a.dir = -1; a.tilt = Math.cos(Math.min(1, (1950 - a.x) / 2300) * Math.PI) * 0.25; } }, model3d: hubGlider3, draw: (c, t) => hubGlider2d(c, t) },
    { name: 'Brass Emblem', x: 470, y: 452, w: 10, h: 10, passive: true, cond: () => !!HUB.drop, update(dt, a) { if (HUB.drop) { a.x = HUB.drop.x; a.y = HUB.drop.y; } },
      model3d(K) { const g = hubEmblem3(K, { x: 0, y: -12, s: 0.8, dynamic: true }); return (t) => { g.rotation.y = t * 6; }; }, draw: (c, t) => { c.save(); c.scale(Math.abs(Math.cos(t * 6)) * 0.8 + 0.2, 1); hubEmblem2d(c, 0, -12, 10); c.restore(); } },
    { name: 'Fennick Quill', x: 1760, y: 460, look: HUBLOOK.fennick, voice: 1.0, cond: () => !!HUB.fenOn, talk() { } },
    { name: 'Old Sea Chest', x: 1250, y: 250, w: 60, h: 46, hint: 'Look at: Old Sea Chest', model3d: hubChest3, draw: (c) => hubChest2d(c), talk() {
      if (F('hub_logbook_found')) { say([[null, 'The chest is empty now, except for a smell of old rope and a single sea-pink, pressed flat.']]); return; }
      if (!F('hub_pim_log_told')) { say([[null, 'A heavy old sea chest. “P.T.” is carved on the lid.'], [null, 'It has a word lock with four letter dials, crusted with salt. Whoever owns it must know the word.'], ['me', 'P.T. Who in the harbor is a P.T.? They’d know how to open it.']]); return; }
      openPuzzle(hubChestPuzzle());
    } },
  );
}
function hubChestPuzzle() {
  const AL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  // four letter dials. Mouse or touch: tap a dial to pick it, tap the arrows to turn it. Keyboard: type the letters; arrow keys also work.
  return { title: 'Pim’s sea chest: a word lock', w: 560, h: 340, hint: 'Type the four letters, or click the arrows on each dial. Pim said it is the last word she shouted before every flight: the last word on her statue.',
    init: () => ({ d: [0, 0, 0, 0], cur: 0 }),
    draw(c, st) {
      c.fillStyle = vgrad(c, 0, 340, ['#5a3a2a', '#2a1a14']); c.fillRect(0, 0, 560, 340);
      rr(c, 50, 50, 460, 240, 18); fs(c, '#7a4a2a', 4); hubText(c, 'P.T.', 280, 82, 22, '#e0b04e');
      for (let i = 0; i < 4; i++) { const x = 92 + i * 100; rr(c, x, 120, 76, 96, 10); fs(c, i === st.cur ? '#fff6e0' : '#d8c8a8', i === st.cur ? 5 : 3, i === st.cur ? '#e0b04e' : INK); c.fillStyle = INK; c.font = `800 52px ${HUB_FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(AL[st.d[i]], x + 38, 170);
        c.beginPath(); c.moveTo(x + 38, 94); c.lineTo(x + 56, 114); c.lineTo(x + 20, 114); c.closePath(); fs(c, '#fff6e0', 3);
        c.beginPath(); c.moveTo(x + 38, 246); c.lineTo(x + 56, 226); c.lineTo(x + 20, 226); c.closePath(); fs(c, '#fff6e0', 3); }
      hubText(c, 'Type the letters, or tap the arrows', 280, 272, 13, '#e9d6a8', 700);
    },
    click(x, y, st) { for (let i = 0; i < 4; i++) { const bx = 92 + i * 100; if (x > bx && x < bx + 76 && y > 86 && y < 254) { st.cur = i; if (y < 118) { st.d[i] = (st.d[i] + 1) % 26; sfx('click'); } else if (y > 222) { st.d[i] = (st.d[i] + 25) % 26; sfx('click'); } } } },
    key(code, st) {
      const L = /^Key([A-Z])$/.exec(code);
      if (L) { st.d[st.cur] = AL.indexOf(L[1]); st.cur = Math.min(3, st.cur + 1); sfx('click'); }
      else if (code === 'ArrowRight' || code === 'Tab') { st.cur = (st.cur + 1) % 4; sfx('tick'); }
      else if (code === 'ArrowLeft') { st.cur = (st.cur + 3) % 4; sfx('tick'); }
      else if (code === 'Backspace') { st.d[st.cur] = 0; st.cur = Math.max(0, st.cur - 1); sfx('tick'); }
      else if (code === 'ArrowUp') { st.d[st.cur] = (st.d[st.cur] + 1) % 26; sfx('click'); }
      else if (code === 'ArrowDown') { st.d[st.cur] = (st.d[st.cur] + 25) % 26; sfx('click'); }
      else if (code === 'Escape') closeModal();   // a puzzle with a key handler gets every key, so stepping back is ours to do
    },
    check: (st) => st.d.map((k) => AL[k]).join('') === 'HOME',
    onSolve() {
      setF('hub_logbook_found'); give('hub_logbook'); sagaFile('hub_logbook'); hubCheckBadges();
      say([[null, 'H… O… M… E. The lock clicks open. Inside, wrapped in oilcloth, is a salt-stained logbook.'], ['me', '“Logbook of P. Tumble, dockhand.” Pim! Thirty years old…'], ['me', 'I should read it. And then I should take it to him.']]);
      snapPhoto('Pim’s logbook, found at last', 'hub_logbook');
    } };
}

// ---------- Main Street: rumours, posters, Pim's memories, the open hill road ----------
{
  const M = SCENES.hub_main;
  M.exits.right = { to: 'hub_hill', spawn: { x: 60, y: 460 } };
  M.onEnter = function () { hubOnEnterOutdoor('hub_main'); };
  M.update = function (dt) { hubStoryUpdate(dt); };
  const pim = hubActor('hub_main', 'Old Pim'), pimTalk = pim.talk, pimUse = pim.use;
  pim.use = function (id) {
    if (id === 'hub_logbook') { hubPimLogbook(); return true; }
    if (id === 'hub_emblem') {
      if (hubWon()) say([['Old Pim', 'Her old rider’s mark. She’s painting it on a new kite this week. Wonky as ever.', { mood: 'happy' }]]);
      else say([['Old Pim', 'Put that away, child. That’s Corvina’s mark. A gust in a ring. She painted it on her kite herself.', { mood: 'sad' }], ['Old Pim', 'Whoever is flying it now has no right. No right at all.']]);
      return true;
    }
    return pimUse.call(this, id);
  };
  // Pim's story comes first; the lucky key is a side errand he falls back to when he has nothing new to tell
  pim.talk = function () {
    if (has('pimkey')) return pimTalk.call(this);
    if (has('hub_logbook') && !F('hub_logbook_shown')) { say([['Old Pim', 'Is that… my old logbook? Give it here, child. Use it on me from your Backpack.', { mood: 'wow' }]]); return; }
    if (hubWon()) {
      // the logbook is a Gale File and a badge: a player who finished the saga without it can still fetch it
      if (!S.saga.includes('hub_logbook')) {
        if (F('hub_pim_log_told')) say([['Old Pim', 'The chest is in the net-shed loft on the dock. Four letters: the last word on her statue, up on Kestrel Hill.']]);
        else say([['Old Pim', 'One thing left, child. My old logbook, from the year I looked for her. It’s still locked in my sea chest.'], ['Old Pim', 'Net-shed loft, on the dock. The lock is four letters: the last word she shouted before every flight. The last word on her statue.'], ['Old Pim', 'Fetch it for me? I’d like to read it to her.', { mood: 'happy' }], () => setF('hub_pim_log_told')]);
        return;
      }
      say([['Old Pim', rnd(['She came home, child. Thirty years late, and grumbling about my knots.', 'Fly high, come home. She did both. Took her time over the second one.', 'I don’t climb the hill to say hello any more. She comes down and says it first.']), { mood: 'happy' }]]); return;
    }
    if (F('hub_logbook_shown')) { say([['Old Pim', rnd(['If you ever see her up there… tell her old Pim never stopped looking.', 'The line snapped. That’s all. It just snapped. I hope she knows that now.', 'Fly high, come home. You hear me, {name}? Come HOME.'])]]); return; }
    const next = hubPimNext();
    if (next === 'log') {
      say([['Old Pim', 'Sit with me a moment, {name}. I’ve something to tell you.', { mood: 'sad' }],
        ['Old Pim', 'The year after the Squall, I kept a logbook.'], ['Old Pim', 'I rowed out every morning at first light, looking for Corvina. I wrote it all down.'],
        ['Old Pim', 'It’s in my old sea chest, up in the net-shed loft on the dock. I haven’t opened it in thirty years. I couldn’t.'],
        ['Old Pim', 'The lock is four letters. It’s the last word she shouted before every flight. The last word on her statue.'],
        ['Old Pim', 'Go on. Read it. Somebody should.'],
        () => setF('hub_pim_log_told')]);
      return;
    }
    if (next) {
      const [, flag, lines] = next;
      say([...lines(), () => { setF(flag); if (hubPimNext()) say([['Old Pim', 'There’s more to tell. Ask me again when you’ve a minute.']]); }]);
      return;
    }
    if (F('hub_pim_log_told') && !F('hub_logbook_found')) { say([['Old Pim', 'The chest is in the net-shed loft on the dock. Four letters: the last word on her statue, up on Kestrel Hill.']]); return; }
    if (!F('hub_pim_done')) return pimTalk.call(this);
    say([['Old Pim', hubSagaN() >= 1 ? rnd(['Lucky key, lucky day. Mind the well, it’s hungry.', 'That storm on the horizon has the same shape as the Squall. Same colour too.', 'Every evening I climb Kestrel Hill and say hello to her. She never answers.']) : 'Lucky key, lucky day. Mind the well, it’s hungry.']]);
  };
  const gully = hubActor('hub_main', 'Postmaster Gully'), gTalk = gully.talk;
  gully.talk = function () { const st = hubStage(); if (st !== '0' && !has('letter') && Math.random() < 0.6) { say([['Postmaster Gully', { 1: 'Odd post lately. Letters with no stamp, just a little swirl drawn where the stamp should go. Very rude.', 3: 'The WANTED poster on the board is mine! Two scallywags tried to post a stolen breeze. You can’t post a breeze! It just blows away.', 5: 'Nobody’s sending letters to that storm. Nobody sane, anyway. Fennick sends a lot of letters. By pigeon.', 7: 'I’ve stamped “RETURN TO SENDER” on the whole sky. Didn’t help.', 8: 'Hold onto your hat! Something big is happening!', R: 'Mail can’t reach a flying fortress. I tried. The pigeon came back with a note: “No.”', W: 'First letter to the Stormcrown delivered this morning. Addressed to “C. Kestrel”. I may have cried on the stamp.' }[st]]]); return; } return gTalk.call(this); };
  const dot = hubActor('hub_main', 'Dot'), dTalk = dot.talk;
  dot.talk = function () { const st = hubStage(); if (st !== '0' && Math.random() < 0.6) { say([['Dot', { 1: 'I saw two grumpy pirates on Kestrel Hill! One huge, one tiny. The tiny one shouted at a bush.', 3: 'There’s a WANTED poster on the notice board! The reward is one pie. I would catch ANYONE for pie.', 5: 'The kids at The Gull’s Nest say the storm cloud looks like a castle. I think it looks like a grumpy cat.', 7: 'My mum says don’t look at the storm. So now I can’t stop looking at it.', 8: 'The ground is SHAKING! Is it an earthquake? Is it a sky-quake?', R: 'There’s a CASTLE in the SKY. This is the best and worst day of my life.', W: 'The sky castle came DOWN and parked in the bay! Best day of my life. No worst part.' }[st]]]); return; } return dTalk.call(this); };
  const juno = hubActor('hub_main', 'Juno'), jTalk = juno.talk;
  juno.talk = function () { const st = hubStage(); if (F('hub_pim_done') && ['3', '5', '7', '8', 'R', 'W'].includes(st) && Math.random() < 0.6) { say([['Juno', st === 'W' ? 'Kevin flew higher than the lighthouse today! The wind’s back, and it smells like biscuits.' : st === 'R' ? 'Kevin wants to fly up and bite that fortress. I told him he’s too small. He’s sulking.' : 'Kevin won’t fly toward the storm. He pulls the other way. Smart dragon.']]); return; } return jTalk.call(this); };
  const board = hubActor('hub_main', 'Notice Board'), bTalk = board.talk;
  board.talk = function () {
    const n = hubSagaN(); if (n < 1) return bTalk.call(this);
    const ch = [['Read the Harbor Gazette', [() => openNote({ title: 'The Driftwind Harbor Gazette', style: 'poster', text: hubGazette() })]],
      ['Read the postcard', [() => openNote({ title: 'A postcard pinned to the board', style: 'letter', text: 'Gully — I locked the spare coin box on the board. The code is easy if you just look around:\nFirst, the windows on the Post Office.\nSecond, the lamp posts on Main Street.\nThird, the boats moored in the harbor.\n— Wren' })]],
      ...(hubWon() ? [] : [['Read the grey poster', [() => openNote({ title: 'A grey poster with a brass swirl', style: 'poster', text: '*THE WIND HAS A PRICE.*\nWhy should wind blow for FREE?\nSoon, every gust in the islands will be looked after by people who know best.\nPay your breeze-tax gladly!\n— The Gale' })]]])];
    if (n >= 3 && !hubWon()) ch.push(['Read the WANTED poster', [() => openNote({ title: 'WANTED', style: 'poster', text: '*WANTED: BRAMBLE & BRINE*\nTwo Gale grunts, seen on Kestrel Hill.\nOne VERY big. One VERY small. Both VERY rude.\nCrimes: hiding badly, stealing a breeze, being mean to a bush.\n*Reward: one pie.* (Blueberry.)\nReport to Postmaster Gully.' })]]);
    ch.push(['Try the little lockbox', [() => openPuzzle(lockboxPuzzle())]], ['Never mind', []]);
    say([{ choices: ch }]);
  };
}
function hubGazette() {
  const n = hubSagaN(), st = hubStage();
  const head = { 1: '*STRANGE GLIDER SEEN OVER HARBOR!* Gulls “deeply offended”.', 3: '*GREY POSTERS APPEAR OVERNIGHT.* Town council furious. Glue “very strong”.', 5: '*STORM ON HORIZON GROWS AGAIN.* Fishermen say it sails against the wind.', 7: '*IS THERE SOMETHING IN THE STORM?* Telescope queue on Kestrel Hill reaches the bakery.', 8: '*EXTRA! EXTRA!* The harbor is shaking!', R: '*FORTRESS IN THE SKY!* Mapmaker missing! Hero expected to “sort it out”.', W: '*THE WINDS ARE HOME!* Fortress “parked very politely” in the bay. Kite sales triple overnight.' }[st];
  return `${head}\n${st === 'W' ? '*CORVINA KESTREL COMES HOME* after thirty years. Statue “a good likeness”, says Corvina Kestrel.\n*LOCAL HERO NAMED KEEPER OF THE EIGHT WINDS.*' : `*LOCAL HERO HAS ${n} STAMP${n === 1 ? '' : 'S'}!*`} Captain Wren “not surprised at all”.\n*NEW ON KESTREL HILL:* Quill & Compass charts, Whisker & Wing pets, and The Gull’s Nest, where the harbor kids play games for coins.`;
}
function hubPimLogbook() {
  const done = () => { setF('hub_logbook_shown'); badge('hub_logbook'); addCoins(25, P.x, P.y - 120); snapPhoto('Old Pim’s promise', 'hub_pim_promise'); };
  // after the finale Corvina is already home: a short, happy version
  if (hubWon()) {
    say([['Old Pim', 'My logbook. You found it.', { mood: 'wow' }],
      ['Old Pim', 'I rowed out every morning at first light, for a whole year. Went grey as a gull doing it.'], ['Old Pim', 'That’s when they started calling me Old Pim.'],
      ['Old Pim', 'Keep it safe for me, child. I’ll read it to her one day. When she’s stopped laughing at my knots.', { mood: 'happy' }], done]);
    return;
  }
  say([['Old Pim', 'My logbook. You found it.', { mood: 'wow' }],
    ['Old Pim', 'The day of the Squall, her tow-line snapped. I was holding the other end. Nobody cut it. Nobody let go.', { mood: 'sad' }],
    ['Old Pim', 'I rowed out every morning at first light, for a whole year. Went grey as a gull doing it.'], ['Old Pim', 'That’s when they started calling me Old Pim.'],
    ['Old Pim', 'Then they built her a statue, and everyone said “lost”, and I… stopped talking about it.'],
    { choices: [['She’d be proud of you, Pim.', [['Old Pim', 'You think so? …Thank you, child.', { mood: 'happy' }]]], ['Do you think she’s still out there?', [['Old Pim', 'Something in that storm feels like her. Stubborn. Angry. Lost.', { mood: 'sad' }]]]] },
    ['Old Pim', 'Keep the logbook. Something tells me it needs to go somewhere I can’t follow.'],
    ['Old Pim', 'And {name}? If you ever find her… tell her old Pim never stopped looking.'],
    done]);
}
// Mabel notices Fennick's storm-grey cloth
{
  const mabel = hubActor('hub_shop', 'Mabel'), mTalk = mabel.talk;
  mabel.talk = function () { if (hubSagaN() >= 2 && !hubRisen() && !F('hub_mabel_clue')) { say([['Mabel', 'Darling, the strangest thing. That new mapmaker, Fennick, bought every yard of storm-grey cloth I had. And brass buttons. For “curtains”.', { mood: 'wow' }], ['Mabel', 'Curtains with a CAPE pattern, if you please. Very dramatic curtains.'], () => setF('hub_mabel_clue')]); return; } return mTalk.call(this); };
}

// ---------- 2D fallbacks (no WebGL) ----------
function hubStory2d(c) {
  const L = hubStormLevel(); if (!L) return;
  c.save(); c.translate(-Math.round(cam.x * 0.05), 0);
  for (let i = 0; i < 4 + L * 3; i++) { const x = 300 + (i * 97) % (300 + L * 120), y = 250 - (i % 4) * 16 * L / 2; c.fillStyle = i % 2 ? 'rgba(80,88,110,.85)' : 'rgba(60,66,88,.85)'; circ(c, x, y, 40 + L * 8); c.fill(); }
  if (hubRisen() || HUB.rise > 0) { const k = hubRisen() ? 1 : HUB.rise, y = 150 + (1 - k) * 300; c.fillStyle = '#4a4a5e'; c.beginPath(); c.moveTo(340, y); c.lineTo(560, y); c.lineTo(450, y + 110); c.closePath(); c.fill(); rr(c, 360, y - 40, 180, 40, 6); fs(c, '#6a7088'); for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(372 + i * 38, y - 40); c.lineTo(384 + i * 38, y - 90); c.lineTo(396 + i * 38, y - 40); c.closePath(); fs(c, '#3a4256'); } circ(c, 450, y - 70, 12); fs(c, '#bfe8ff'); }
  c.restore();
}
function hubHill2d(c) {
  for (const [x, w, col, label] of [[260, 260, '#3f5f8a', 'Quill & Compass'], [640, 260, '#4f8a6a', 'Whisker & Wing'], [1000, 360, '#a8643a', 'The Gull’s Nest']]) {
    rr(c, x, 220, w, 240, 6); fs(c, col, 3); c.beginPath(); c.moveTo(x - 14, 224); c.lineTo(x + w / 2, 150); c.lineTo(x + w + 14, 224); c.closePath(); fs(c, '#7a3a3a', 3);
    rr(c, x + w / 2 - 70, 236, 140, 30, 6); fs(c, '#fff3d6', 2); hubText(c, label, x + w / 2, 252, 13);
  }
  for (const [x] of [[390], [770], [1110]]) { rr(c, x - 28, 370, 56, 90, 6); fs(c, '#5a3a2a', 2.5); }
  rr(c, 1640, 300, 120, 160, 6); fs(c, '#a9a5c6', 3); c.fillStyle = '#7a8a5a'; rr(c, 1680, 170, 40, 130, 14); c.fill(); circ(c, 1700, 160, 18); c.fill();
  rr(c, 1880, 380, 8, 80, 2); fs(c, '#8a6a3a', 2);
}
function hubInterior2d(c, wall, accent, title) {
  c.fillStyle = wall; c.fillRect(0, 0, scene.w, 460); c.fillStyle = accent; c.fillRect(0, 330, scene.w, 130);
  rr(c, scene.w / 2 - 120, 60, 240, 44, 8); fs(c, '#fff3d6', 3); hubText(c, title, scene.w / 2, 82, 20);
  rr(c, 96, 360, 68, 100, 6); fs(c, '#5a3a2a', 2.5);
}
function hubChest2d(c) { rr(c, -28, -40, 56, 40, 6); fs(c, '#7a4a2a', 2.5); rr(c, -30, -46, 60, 12, 5); fs(c, '#8a5a34', 2); rr(c, -6, -30, 12, 12, 2); fs(c, '#c9a24a', 2); }
function hubChest3(K) {
  const g = K.group({ dynamic: true });
  K.box({ parent: g, y: 0, w: 58, h: 30, d: 36, col: '#7a4a2a', tex: 'planks', tile: 30, r: 3 });
  K.box({ parent: g, y: -30, w: 60, h: 12, d: 38, col: '#8a5a34', tex: 'planks', tile: 30, r: 5, when: () => !F('hub_logbook_found') });
  for (const x of [-20, 20]) K.box({ parent: g, x, y: 1, w: 6, h: 32, d: 38, col: '#3a3350', metal: 0.6 });
  K.box({ parent: g, x: 0, y: -14, z: 19, w: 16, h: 14, d: 4, col: '#c9a24a', metal: 0.75, rough: 0.3 });
  const lid = K.group({ parent: g, x: 0, y: -30, z: -18, when: () => F('hub_logbook_found') }); K.box({ parent: lid, x: 0, y: 0, z: 0, w: 60, h: 38, d: 6, col: '#8a5a34', tex: 'planks', tile: 30, r: 2 });
  lid.rotation.x = 0;
  return () => { };
}

// ---------- wire the new 3D sets + story stages into every hub scene ----------
function hubEnvProp(sc, base) { Object.defineProperty(sc, 'env3d', { configurable: true, enumerable: true, get: () => hubEnvStage(base) }); }
{
  const dock = SCENES.hub_dock, main = SCENES.hub_main;
  const dockEnv = dock.env3d, mainEnv = main.env3d;
  dock.set3d = function (K) { hubDockSet3d(K); hubDockStory3(K); }; dock.key3d = () => hubStage(); hubEnvProp(dock, dockEnv);
  main.set3d = function (K) { hubMainSet3d(K); hubMainStory3(K); }; main.key3d = () => hubStage(); hubEnvProp(main, mainEnv);
  for (const sc of [dock, main]) { const ob = sc.bg; sc.bg = function (c, s) { ob.call(this, c, s); hubStory2d(c); }; }
}
Object.assign(SCENES.hub_hill, { floorZ: [-320, 140], set3d(K) { hubHillSet3d(K); }, key3d: () => hubStage() + (HUB.bbGone ? 'g' : '') });
hubEnvProp(SCENES.hub_hill, { sky: ['#3b8fde', '#86c8f2', '#ffe6c4'], fog: ['#ecdcc6', 2400, 11000], sun: ['#ffe2b8', 3.1, [-0.55, 0.75, 0.5]], hemi: ['#cfe8ff', '#a08a70', 1.05] });
const HUB_ROOM_ENV = (warm) => ({ sky: ['#2a2030', '#3a2a30'], fog: ['#2a2030', 3000, 14000], sun: ['#ffe2b0', 1.2, [-0.12, 0.76, -0.64]], hemi: ['#ffe4d8', '#6a3a3a', 0.85], env: 0.35, exposure: 1.0, bloom: [0.5, 0.6, 0.8], grade: { sat: 1.1, con: 1.05, vig: 0.4, warm: warm || [1.06, 1.0, 0.94], cool: [0.96, 0.96, 1.04] } });
Object.assign(SCENES.hub_charts, { floorZ: [-262, 140], env3d: { ...HUB_ROOM_ENV([1.0, 1.0, 1.04]), hemi: ['#e8f0ff', '#6a4a3a', 1.15] }, set3d(K) { hubChartsSet3d(K); }, key3d: () => hubStage() + (hubSagaN() >= 2 ? 'i' : '') });
Object.assign(SCENES.hub_pets, { floorZ: [-262, 140], env3d: HUB_ROOM_ENV(), set3d(K) { hubPetsSet3d(K); } });
Object.assign(SCENES.hub_nest, { floorZ: [-262, 140], env3d: HUB_ROOM_ENV([1.08, 1.0, 0.94]), set3d(K) { hubNestSet3d(K); }, key3d: () => hubStage() + getF('hub_hs_snap', 0) + '|' + getF('hub_hs_hoops', 0) + '|' + getF('hub_hs_stack', 0) });

// Quill's public chart stops at Pier Five. Match the ticket flags to the
// channel markers to find the ferry route. The arcade supplies optional clues.
BADGES.hub_airlift = { name: 'Night shift', desc: 'Brought all three missing pilots home to Pier Six.' };
function harborReport() {
  if (F('hub_rescue')) return hubWon() ? 'Pier Six is back in service. The night ferry still carries a spare tow-line.' : 'Three pilots rescued. They’re keeping a tow-line ready for you at Pier Six.';
  if (F('hub_channel')) {
    const missing = [1, 2, 4].filter(bit => !(getF('hub_pilots') & bit)).length;
    return 'You found Pier Six beneath Quill’s ink! ' + (missing === 1 ? 'One pilot still missing.' : missing + ' pilots still missing.') + ' Open Sky Rally on the map and choose Rescue flight.';
  }
  return 'The night ferry ticket says Pier Six. Quill’s map ends at Five. Where does the ferry go each night?';
}

function harborChart() {
  const logged = F('hub_channel'), flags = F('hub_win_snap'), boxes = F('hub_win_stack'), hoops = F('hub_win_hoops');
  const X = i => 100 + 142 * i, Y = j => 145 + 79 * j;
  return {
    title: 'Quill’s missing pier', w: 720, h: 438, solveDelay: 1350,
    hint: logged ? harborReport() : 'Read the ticket from left to right. Between columns the ferry can stay level or move one row up or down.',
    init: () => ({ route: logged ? getF('hub_channel', []) : [], msg: logged ? 'A hidden channel straight to Pier Six.' : 'Plot a course with one flag per column.', ok: false }),
    draw(c, st, t) {
      const label = (str, x, y, size, fill = INK) => { c.fillStyle = fill; c.font = '800 ' + size + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(str, x, y); };
      c.fillStyle = vgrad(c, 0, 438, ['#77ccca', '#52a2af', '#2b6780']); c.fillRect(0, 0, 720, 438);
      for (let i = 0; i < 90; i++) {
        const x = hash(i) * 720, y = 90 + hash(i + 3) * 270;
        c.fillStyle = '#ffffff42'; c.fillRect(x + Math.sin(t + i) * 3, y, 8 + hash(3 * i) * 14, 2);
      }
      rr(c, 13, 12, 694, 76, 12); fs(c, '#ffebbc', 3);
      label('NIGHT FERRY', 104, 37, 21); label('Ticket No. 006', 104, 64, 17, '#a04b34');
      for (let i = 0; i < 4; i++) {
        hubFlag2d(c, pilotSignal[i], 211 + i * 78, 30, 54, 36);
        if (flags) label(pilotSignal[i], 276 + i * 78, 49, 16);
        c.fillStyle = '#204a6260'; c.fillRect(X(i) - 1, 107, 2, 233);
      }
      label('Bound for', 610, 34, 16); label('PIER SIX', 610, 60, 24, '#a04b34');
      c.strokeStyle = '#ffe46f'; c.lineWidth = 6; c.lineJoin = 'round'; c.beginPath(); c.moveTo(0, Y(1));
      for (let i = 0; i < 4; i++) { if (st.route[i] == null) break; c.lineTo(X(i), Y(st.route[i])); }
      if (st.ok || logged) c.lineTo(665, Y(0)); c.stroke();
      for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
        const x = X(i), y = Y(j), letter = buoyColumns[i][j];
        const clue = (boxes && i === 0 && j === 0) || (hoops && i === 2 && j === 1);
        rr(c, x - 47, y - 32, 94, 64, 16); fs(c, st.route[i] === j ? '#ffcb4c' : clue ? '#9df8ae' : '#fff3cf', 3);
        hubFlag2d(c, letter, x - 30, y - 19, 58, 38);
        if (flags) label(letter, x + 37, y, 13);
      }
      c.save(); c.translate(653, 218); c.rotate(.035 * Math.sin(t * 2)); hubBoatArt(c, '#f09b46', 1); c.restore();
      label(st.ok || logged ? 'Pier 6' : '???', 652, 134, 21, '#fff4c4');
      pzButton(c, 586, 262, 120, 64, logged ? 'Back' : 'Sail', true);
      rr(c, 12, 355, 696, 68, 12); fs(c, '#fff1cf', 2);
      label(st.msg, 360, 378, 17);
      label(boxes || hoops ? 'The crew marked known buoys in green.' : 'The kids at the Gull’s Nest know these waters.', 360, 404, 15, '#74463a');
    },
    click(x, y, st) {
      if (logged) { if (inRect(x,y,586,262,120,64)) { closeModal(); openJournal('stories'); } return; }
      const i = Math.round((x - X(0)) / 142), j = Math.round((y - Y(0)) / 79);
      if (i >= 0 && i < 4 && j >= 0 && j < 3 && Math.abs(x - X(i)) < 59 && Math.abs(y - Y(j)) < 39) {
        st.route[i] = j; st.msg = 'A pencil mark. Tap another flag in that column to change it.'; sfx('tick');
      } else if (inRect(x,y,586,262,120,64)) {
        const error = chartError(st.route);
        st.ok = !error; st.msg = error || 'The ink peels back. A sixth pier, hidden under the compass!';
        if (error) sfx('wrong');
      }
    },
    check: st => st.ok,
    onSolve(st) {
      setF('hub_channel', st.route.slice());
      openNote({ title: 'A message under the ink', style: 'letter',
        text: hubWon() ? 'Quill’s old chart has one more secret. Three ferry pilots are stranded in the clouds. Find them in Sky Rally on the map.' :
          'Gully,\nThree of my pilots followed Quill’s chart and flew straight into the storm. I followed the flags on a ticket. Guess who made it home?\nSend the Kitefish. Find my red balloons. I’ll meet you over Pier Six.\n— Captain of the Night Ferry\n*On the map, choose Sky Rally, then Rescue flight.*' });
    },
  };
}
