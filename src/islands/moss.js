// ============================================================
// ISLAND 2 — GLOWMOSS HOLLOW
// A night jungle that lives by the light of the Moon Lantern.
// Something that hates light cracked it. Catch the five
// Moon-fireflies, mend the glass, face the shadow… and help it.
// ============================================================

// ---------- state helpers ----------
const mossLit = () => F('moss_lit');
const MOSS_FF_KEYS = ['landing', 'garden', 'grotto', 'pond', 'shrine'];
const MOSS_FF_NAMES = { landing: 'Zip', garden: 'Boing', grotto: 'Glimmer', pond: 'Hum', shrine: 'Old Ember' };
const mossFF = () => MOSS_FF_KEYS.filter((k) => F('moss_ff_' + k)).length;
const mossBerries = () => ['moss_berry1', 'moss_berry2', 'moss_berry3'].filter((k) => S && S.collected[k]).length;
const mossCrystals = () => [0, 1, 2, 3].filter((i) => F('moss_crystal' + i)).length;
function mossG() { if (MOSS_HOOK.bright > 0) return 1; return mossLit() ? 1 : 0.14 + mossFF() * 0.07; }
function mossNextFirefly() {
  if (!F('moss_ff_garden')) return 'the bouncy Bouncecap Garden (through the arch at the crossroads)';
  if (!F('moss_ff_grotto')) return 'the dark Webhollow Grotto (the cave at the crossroads)';
  if (!F('moss_ff_pond')) return 'Croakmire Pond, where the frog choir sings';
  if (!F('moss_ff_river')) return 'the lily pads of Lilypad Run';
  return 'the old Moon Temple past the river';
}

ISLANDS.moss = {
  name: 'Glowmoss Hollow', tag: 'A jungle that glows by moonlight… until tonight.', order: 2,
  start: 'moss_landing', spawn: { x: 420, y: 460 }, map: { x: 290, y: 150 },
  stampColor: '#3fa88a', secrets: 12, music: 'moss',
  intro: 'Glowmoss Hollow lives by the light of the Moon Lantern on Moonwatch Summit. Its glow calls the great silver Moonmoth home. But something cracked the lantern, its fireflies scattered, and the jungle is fading into the dark.',
  goal: () => {
    if (mossLit()) return 'Glowmoss Hollow shines again! Hunt for the last secrets, or fly on to another island.';
    if (!F('moss_met_wick')) return F('moss_met_tansy') ? 'Climb to the very top of Hollowbough Village and find Old Wick’s workshop.' : 'Say hello to the girl with the firefly net near the Kitefish.';
    const n = mossFF();
    if (n < 5) return `Catch the scattered Moon-fireflies (${n} of 5). Try ${mossNextFirefly()}.`;
    if (!F('moss_thorns')) return 'All five fireflies! Use the firefly jar on the shadow-thorns blocking the rope bridge at the top of the village.';
    if (!F('moss_boss_done')) return F('moss_boss_on') ? 'Light the three moss lamps on Moonwatch Summit to drive back the shadow!' : 'Climb Moonwatch and reach the summit.';
    if (!F('moss_gloom_happy')) {
      if (has('moss_goggles')) return 'Give the Dusk Goggles to Gloomble in the burrow under the summit.';
      if (!F('moss_gloom_talk')) return 'Follow the shadow creature into the hole under the roots on the summit.';
      if (!has('moss_shell') && !S.collected.moss_shellp) return 'Find something dark enough to look through in Gloomble’s burrow.';
      if (!has('moss_silk') && !F('moss_silk_given')) return 'Auntie Eightknit in Webhollow Grotto spins moonsilk. Light her parlor’s crystals so she can see to spin.';
      return 'Combine the Dusk-Beetle Shell with the Moonsilk Thread to make goggles for Gloomble.';
    }
    if (!F('moss_glass_in')) {
      if (has('moss_mended')) return 'Set the mended Moonglass into the Moon Lantern on the summit.';
      if (has('moss_sap')) return 'Combine the Cracked Moonglass with the Amber Sap in your Backpack.';
      return 'Mend the cracked Moonglass. Grandmother Gnarl at the crossroads weeps amber sap… when she laughs.';
    }
    return 'Use the firefly jar on the Moon Lantern to set the Moon-fireflies free inside it.';
  },
  quests: () => {
    const q = [{ name: 'Meet Old Wick, the Lanternkeeper', done: F('moss_met_wick'), hint: 'His workshop is at the very top of Hollowbough Village.' }];
    if (F('moss_met_wick')) q.push(
      { name: `Catch the five Moon-fireflies (${mossFF()}/5)`, done: mossFF() >= 5, hint: 'Somewhere bouncy, somewhere dark, somewhere musical, somewhere wet, somewhere old.' },
      { name: 'Mend the cracked Moonglass', done: has('moss_mended') || F('moss_glass_in'), hint: has('moss_sap') ? 'Combine the glass and the sap.' : 'Grandmother Gnarl only weeps sap when she laughs. Tree jokes?' },
      { name: 'Burn away the shadow-thorns on the rope bridge', done: F('moss_thorns'), hint: 'Only five fireflies together shine bright enough.' });
    if (F('moss_thorns')) q.push({ name: 'Face the shadow on Moonwatch Summit', done: F('moss_boss_done'), hint: F('moss_boss_on') ? 'Light the three old moss lamps.' : 'Climb Moonwatch.' });
    if (F('moss_boss_done')) q.push({ name: 'Help Gloomble', done: F('moss_gloom_happy'), hint: 'Something dark to look through, and something strong to tie it on.' });
    if (F('moss_gloom_happy')) q.push({ name: 'Relight the Moon Lantern', done: mossLit(), hint: 'Glass first, then fireflies.' });
    if (F('moss_met_tansy')) q.push({ name: 'Side quest: Sparkbert the runaway', done: F('moss_sparkbert_home'), hint: 'Tansy’s pet firefly flew toward the spider caves.' });
    if (F('moss_met_shellby')) q.push({ name: 'Side quest: Captain Shellby’s spectacles', done: F('moss_specs_back'), hint: 'A little frog was admiring them.' });
    if (F('moss_met_chef')) q.push({ name: `Side quest: Sparkberries for the soup (${mossBerries()}/3)`, done: F('moss_soup'), hint: 'Bouncy place, wet place, old place. Look high.' });
    return q;
  },
  rewardCoins: 150, rewardOutfit: 'moss_keeper',
  mapArt(c, t) { mossMapArt(c, t); },
  cardArt(c, t, w, h) { mossCardArt(c, t, w, h); },
  stamp(c, t) { mossStampArt(c, t); },
  comicIntro: () => mossComicIntro(),
  comicOutro: () => mossComicOutro(),
};

SONGS.moss = { bpm: 84, root: 220, wave: 'triangle', swing: 0.14, pad: 'sine',
  mel: [12, null, 15, null, 19, null, 17, 15, 12, null, null, 10, 12, null, null, null, 15, null, 17, 19, 22, null, 19, null, 17, null, 15, 12, 10, null, null, null],
  bass: [0, null, null, 7, 5, null, null, 3, 0, null, null, 7, 10, null, 7, null],
  chords: [[0, 3, 7], [5, 8, 12], [3, 7, 10], [7, 10, 14]], drums: 'k.....h.k..h..h.' };
SONGS.moss_lit = { bpm: 96, root: 262, wave: 'triangle', swing: 0.1, pad: 'triangle',
  mel: [12, null, 16, 19, 21, null, 19, 16, 14, null, 16, null, 12, null, null, null, 19, null, 21, 23, 24, null, 21, 19, 16, null, 19, 21, 24, null, null, null],
  bass: [0, null, 7, null, 9, null, 5, null, 0, null, 7, null, 5, null, 7, null],
  chords: [[0, 4, 7], [9, 12, 16], [5, 9, 12], [7, 11, 14]], drums: 'k..hs..hk.khs..h' };
SONGS.moss_boss = { bpm: 138, root: 196, wave: 'square', swing: 0,
  mel: [0, 3, 7, 3, 8, 7, 3, null, 0, 3, 7, 10, 8, 7, 3, null, 5, 8, 12, 8, 10, 8, 7, null, 3, 5, 7, 5, 3, 2, 0, null],
  bass: [0, 0, null, 0, 8, null, 7, null, 5, 5, null, 5, 7, null, 7, null],
  chords: [[0, 3, 7], [8, 12, 15], [5, 8, 12], [7, 11, 14]], drums: 'k.hsk.hsk.hsk.ss', pad: 'triangle' };

OUTFITS.moss_keeper = { name: 'Lanternkeeper', price: 0, look: { hat: 'hood', hatColor: '#24305e', shirt: '#3fa88a', pattern: 'star', extra: 'cape', extraColor: '#1d2a5a', pants: '#2a3350', scarf: '#ffd25a', shoes: '#3b2f4a' } };

// ---------- people ----------
const MOSS_LOOKS = {
  tansy: { skin: '#f2c9a0', hair: 'ponytail', hairColor: '#e8524a', hat: 'goggles', hatColor: '#ffd25a', shirt: '#ffd25a', pattern: 'dots', extra: 'backpack', extraColor: '#4fb06a', pants: '#2f5f9a', freckles: true, eyes: 'wide', body: 'small' },
  wick: { skin: '#c98d62', hair: 'long', hairColor: '#e8e8f0', hat: 'hood', hatColor: '#3a4a7a', shirt: '#3a4a7a', pattern: 'star', extra: 'cape', extraColor: '#2a2f5a', beard: '#e8e8f0', glasses: 'round', eyes: 'sleepy', body: 'tall', pants: '#2a2440' },
  chef: { skin: '#e7b48e', hair: 'bald', hairColor: '#6a3a22', hat: 'chef', shirt: '#fff3d6', pattern: 'plain', extra: 'apron', extraColor: '#e8524a', mustache: '#6a3a22', body: 'round', eyes: 'happy', pants: '#3a3350' },
  juniper: { skin: '#7a4e32', hair: 'bun', hairColor: '#2a1a14', hat: 'ranger', hatColor: '#c9a26a', shirt: '#c9a26a', pattern: 'plaid', extra: 'vest', extraColor: '#6a8a4a', glasses: 'round', pants: '#5a4a3a', body: 'tall', lips: true },
  bodie: { skin: '#5a3a26', hair: 'curly', hairColor: '#2a1a14', hat: 'beanie', hatColor: '#9b7bff', shirt: '#62c6c9', pattern: 'stripe', pants: '#3a3350', body: 'small', eyes: 'round' },
  nettle: { skin: '#f8dcc0', hair: 'wavy', hairColor: '#c98a3a', hat: 'flower', hatColor: '#ff8fb8', shirt: '#7a5ac8', pattern: 'heart', extra: 'apron', extraColor: '#fff3d6', pants: '#4a3a6a', eyes: 'sleepy' },
};

// ============================================================
// ITEMS
// ============================================================
function mossJarIcon(c, n) {
  rr(c, 16, 18, 32, 38, 9); fs(c, 'rgba(200,235,255,.35)');
  for (let i = 0; i < n; i++) { const x = 24 + (i % 3) * 8, y = 44 - Math.floor(i / 3) * 10; const rg = c.createRadialGradient(x, y, 0, x, y, 9); rg.addColorStop(0, 'rgba(240,255,150,.95)'); rg.addColorStop(1, 'rgba(240,255,150,0)'); c.fillStyle = rg; circ(c, x, y, 9); c.fill(); circ(c, x, y, 2.6); c.fillStyle = '#fbffc8'; c.fill(); }
  rr(c, 14, 10, 36, 10, 3); fs(c, '#c98a5a');
  c.fillStyle = 'rgba(255,255,255,.5)'; rr(c, 20, 24, 5, 22, 2); c.fill();
}
ITEMS.moss_jar = { name: 'Firefly Jar', desc: () => `Old Wick’s jar. Smells like home (and pickles). Moon-fireflies inside: ${mossFF()} of 5.`, icon(c) { mossJarIcon(c, S ? mossFF() : 0); } };
ITEMS.moss_glass = { name: 'Cracked Moonglass', desc: 'The lantern’s glass, split right down the middle. It needs a glue strong enough for moonlight.', icon(c) { c.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + Math.PI / 6; c.lineTo(32 + Math.cos(a) * 24, 32 + Math.sin(a) * 24); } c.closePath(); fs(c, '#cfeaff'); c.beginPath(); c.moveTo(26, 9); c.lineTo(34, 24); c.lineTo(28, 34); c.lineTo(38, 46); c.lineTo(33, 56); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke(); c.fillStyle = 'rgba(255,255,255,.7)'; rr(c, 16, 22, 4, 16, 2); c.fill(); } };
ITEMS.moss_sap = { name: 'Amber Sap', desc: 'Golden tree-tears from Grandmother Gnarl, caught in a curled leaf. Sticky enough to glue the moon.', icon(c) { c.beginPath(); c.moveTo(8, 40); c.quadraticCurveTo(32, 64, 56, 40); c.quadraticCurveTo(32, 46, 8, 40); fs(c, '#4fb06a'); c.beginPath(); c.moveTo(32, 8); c.quadraticCurveTo(46, 30, 32, 44); c.quadraticCurveTo(18, 30, 32, 8); fs(c, '#f0a830'); c.fillStyle = 'rgba(255,255,255,.6)'; ell(c, 28, 30, 3, 6); c.fill(); } };
ITEMS.moss_mended = { name: 'Mended Moonglass', desc: 'Glued with amber sap. The seam glows faintly gold. Ready for the lantern.', icon(c) { c.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + Math.PI / 6; c.lineTo(32 + Math.cos(a) * 24, 32 + Math.sin(a) * 24); } c.closePath(); fs(c, '#dff4ff'); c.beginPath(); c.moveTo(26, 9); c.lineTo(34, 24); c.lineTo(28, 34); c.lineTo(38, 46); c.lineTo(33, 56); c.lineWidth = 3.5; c.strokeStyle = '#f0a830'; c.stroke(); c.fillStyle = '#fff'; star(c, 46, 18, 6, 2); c.fill(); } };
ITEMS.moss_glowcap = { name: 'Glowcap', desc: 'A little mushroom that glows soft blue. Bright enough to read by.', icon(c) { const rg = c.createRadialGradient(32, 26, 0, 32, 26, 30); rg.addColorStop(0, 'rgba(94,230,208,.6)'); rg.addColorStop(1, 'rgba(94,230,208,0)'); c.fillStyle = rg; circ(c, 32, 28, 30); c.fill(); rr(c, 27, 30, 10, 24, 4); fs(c, '#e9e2cf'); c.beginPath(); c.moveTo(10, 32); c.quadraticCurveTo(12, 8, 32, 8); c.quadraticCurveTo(52, 8, 54, 32); c.quadraticCurveTo(32, 26, 10, 32); fs(c, '#5ee6d0'); c.fillStyle = '#fff'; circ(c, 24, 18, 3); c.fill(); circ(c, 40, 20, 2.5); c.fill(); } };
const mossRubbingNote = (part) => ({
  title: part === 'top' ? 'Temple rubbing (top half)' : part === 'bot' ? 'Temple rubbing (bottom half)' : 'The Moon Chant (temple rubbing)', style: 'paper', w: 440, h: 150,
  text: part === 'top' ? 'Charcoal on paper, torn across the middle. *“First the thin moon climbs… then the leaf listens…”* The rest is missing.'
    : part === 'bot' ? 'Charcoal on paper, torn and river-damp. *“…then the star sings… and the moon is round and whole.”*'
      : '*“First the thin moon climbs, then the leaf listens, then the star sings, and the moon is round and whole.”* Four glyphs, in order, from the temple’s altar stone.',
  draw(c, w, h, t) {
    c.fillStyle = '#efe6cc'; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(60,50,40,.12)'; for (let i = 0; i < 60; i++) { c.fillRect(hash(i) * w, hash(i + 9) * h, 3, 1); }
    const ids = [1, 5, 4, 3];
    ids.forEach((id, i) => {
      const show = part === 'full' || (part === 'top' && i < 2) || (part === 'bot' && i >= 2);
      const x = 70 + i * 100, y = 72;
      rr(c, x - 38, y - 40, 76, 80, 8); c.fillStyle = show ? 'rgba(40,34,50,.85)' : 'rgba(40,34,50,.1)'; c.fill();
      if (show) { mossGlyph(c, id, x, y, 26, '#efe6cc'); c.fillStyle = INK; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(i + 1), x, y + 56); }
    });
  },
});
ITEMS.moss_rubtop = { name: 'Rubbing (top half)', desc: 'Juniper’s charcoal rubbing of the temple chant. Torn. Shows the first two glyphs.', read: mossRubbingNote('top'), icon(c) { rr(c, 10, 14, 44, 22, 2); fs(c, '#efe6cc'); c.beginPath(); c.moveTo(10, 36); for (let x = 10; x <= 54; x += 6) c.lineTo(x, 36 + (x % 12 ? 5 : 0)); c.lineTo(54, 36); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); mossGlyph(c, 1, 22, 25, 7, INK); mossGlyph(c, 5, 42, 25, 7, INK); } };
ITEMS.moss_rubbot = { name: 'Rubbing (bottom half)', desc: 'A soggy scrap of charcoal rubbing, fished from the reeds. Shows two glyphs.', read: mossRubbingNote('bot'), icon(c) { rr(c, 10, 28, 44, 22, 2); fs(c, '#e6dcc0'); c.beginPath(); c.moveTo(10, 28); for (let x = 10; x <= 54; x += 6) c.lineTo(x, 28 - (x % 12 ? 5 : 0)); c.lineTo(54, 28); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); mossGlyph(c, 4, 22, 40, 7, INK); mossGlyph(c, 3, 42, 40, 7, INK); } };
ITEMS.moss_rubbing = { name: 'The Moon Chant', desc: 'Both halves of the temple rubbing, pieced together. Four glyphs, in order.', read: mossRubbingNote('full'), icon(c) { rr(c, 8, 12, 48, 40, 3); fs(c, '#efe6cc'); c.strokeStyle = 'rgba(34,28,53,.4)'; c.beginPath(); c.moveTo(8, 32); c.lineTo(56, 32); c.lineWidth = 1.5; c.stroke(); mossGlyph(c, 1, 20, 22, 6, INK); mossGlyph(c, 5, 44, 22, 6, INK); mossGlyph(c, 4, 20, 42, 6, INK); mossGlyph(c, 3, 44, 42, 6, INK); } };
ITEMS.moss_sparkbert = { name: 'Sparkbert', desc: 'Tansy’s tiny pet firefly, cupped in a leaf. He blinks twice when he’s happy. He is not blinking.', icon(c, t) { c.beginPath(); c.moveTo(8, 40); c.quadraticCurveTo(32, 64, 56, 40); c.quadraticCurveTo(32, 48, 8, 40); fs(c, '#4fb06a'); c.save(); c.translate(32, 32); mossDrawMoonfly(c, t || 0, 3, 0.8); c.restore(); } };
ITEMS.moss_specs = { name: 'Tiny Spectacles', desc: 'Thick round turtle-sized spectacles. A frog was wearing them as a hat.', icon(c) { for (const x of [20, 44]) { circ(c, x, 34, 11); fs(c, 'rgba(200,235,255,.5)', 3.5); } c.beginPath(); c.moveTo(31, 32); c.quadraticCurveTo(32, 26, 33, 32); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.moveTo(9, 32); c.lineTo(4, 26); c.moveTo(55, 32); c.lineTo(60, 26); c.stroke(); } };
ITEMS.moss_silk = { name: 'Moonsilk Thread', desc: 'A spool of Auntie Eightknit’s silvery thread. Strongest string in the Hollow.', icon(c) { rr(c, 18, 12, 28, 40, 6); fs(c, '#c98a5a'); rr(c, 20, 18, 24, 28, 4); fs(c, '#e8f0ff', 2); c.strokeStyle = 'rgba(150,170,220,.8)'; c.lineWidth = 1.5; for (let y = 21; y < 45; y += 3) { c.beginPath(); c.moveTo(21, y); c.lineTo(43, y); c.stroke(); } c.beginPath(); c.moveTo(44, 30); c.quadraticCurveTo(58, 40, 50, 56); c.strokeStyle = '#e8f0ff'; c.lineWidth = 2; c.stroke(); } };
ITEMS.moss_shell = { name: 'Dusk-Beetle Shell', desc: 'Two curved wing-shells, smoky black and see-through. Looking through them, even the moon looks gentle.', icon(c) { for (const k of [-1, 1]) { ell(c, 32 + k * 11, 32, 10, 18, k * 0.15); fs(c, 'rgba(40,30,70,.85)'); c.fillStyle = 'rgba(180,160,255,.5)'; ell(c, 30 + k * 11, 24, 3, 6, k * 0.15); c.fill(); } } };
ITEMS.moss_goggles = { name: 'Dusk Goggles', desc: 'Dusk-beetle lenses tied with moonsilk. Made for very big, very sensitive eyes.', icon(c) { c.beginPath(); c.moveTo(4, 30); c.quadraticCurveTo(32, 14, 60, 30); c.lineWidth = 3; c.strokeStyle = '#e8f0ff'; c.stroke(); for (const x of [20, 44]) { circ(c, x, 34, 12); fs(c, '#2a2046', 3); c.fillStyle = 'rgba(190,170,255,.5)'; ell(c, x - 4, 29, 3, 4); c.fill(); circ(c, x, 34, 12); c.lineWidth = 2.5; c.strokeStyle = '#c9d6ea'; c.stroke(); } } };
recipe('moss_glass', 'moss_sap', 'moss_mended', 'You drizzle the amber sap along the crack and press the halves together. The seam glows gold. The Moonglass is whole again!');
recipe('moss_rubtop', 'moss_rubbot', 'moss_rubbing', 'You line up the torn edges. A perfect match! Now you can read the whole Moon Chant.');
recipe('moss_shell', 'moss_silk', 'moss_goggles', 'You tie the two dusk-beetle lenses together with moonsilk and add a long, comfy strap. Dusk Goggles!');

// ============================================================
// ART LIBRARY
// ============================================================
function mossUp(sc) { return (sc.h || H) > H ? ((sc.h || H) - H) - cam.y : 0; }

// ---------- art infrastructure: sprite + world-tile caches ----------
const MOSS_SPR = new Map();
// a small offscreen sprite kept in a named slot; redrawn only when its key (state) changes
function mossSpr(slot, key, w, h, draw, maxRes = 2) {
  const res = Math.min(maxRes, Math.max(1, (typeof scaleK === 'number' && scaleK) || 1));
  let e = MOSS_SPR.get(slot);
  if (!e || e.key !== key || e.res !== res) {
    const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.ceil(w * res)); cv.height = Math.max(1, Math.ceil(h * res));
    const cc = cv.getContext('2d'); cc.setTransform(res, 0, 0, res, 0, 0); cc.lineJoin = 'round'; cc.lineCap = 'round';
    try { draw(cc, w, h); } catch (err) { console.error(err); }
    e = { cv, key, res, w, h }; MOSS_SPR.set(slot, e);
  }
  return e;
}
// heavy static world art, split into tiles so only what is on screen is drawn/blitted
function mossTiles(c, key, x0, y0, w, h, draw, tile = 640) {
  const vx0 = cam.x - 60, vx1 = cam.x + W + 60, vy0 = cam.y - 60, vy1 = cam.y + H + 60;
  for (let tx = x0; tx < x0 + w; tx += tile) for (let ty = y0; ty < y0 + h; ty += tile) {
    const tw = Math.min(tile, x0 + w - tx), th = Math.min(tile, y0 + h - ty);
    if (tx + tw < vx0 || tx > vx1 || ty + th < vy0 || ty > vy1) continue;
    cachedArt(c, key + '@' + tx + ',' + ty, tx - 1, ty - 1, tw + 2, th + 2, (cc) => draw(cc, tx - 120, tx + tw + 120, ty - 120, ty + th + 120));
  }
}
const mossKey = () => (mossLit() ? 'L' : 'D' + mossFF());
function mossGlowSpr(col) {
  return mossSpr('glow' + col, col, 64, 64, (cc) => { const rg = cc.createRadialGradient(32, 32, 0, 32, 32, 32); rg.addColorStop(0, hexA(col, 0.9)); rg.addColorStop(0.22, hexA(col, 0.42)); rg.addColorStop(0.55, hexA(col, 0.12)); rg.addColorStop(1, hexA(col, 0)); cc.fillStyle = rg; cc.fillRect(0, 0, 64, 64); }, 1);
}
function mossGlow(c, x, y, r, col, a) {
  if (a <= 0.01 || r <= 0) return;
  const e = mossGlowSpr(col), ga = c.globalAlpha; c.globalAlpha = ga * Math.min(1, a); c.drawImage(e.cv, x - r, y - r, r * 2, r * 2); c.globalAlpha = ga;
}
function mossWrap(w, x, r, f) { f(x); if (x - r < 0) f(x + w); if (x + r > w) f(x - w); }
const MOSS_TEAL = '#5ee6d0', MOSS_VIO = '#9b7bff', MOSS_PINK = '#ff8fd0', MOSS_AMB = '#ffb04a', MOSS_LIME = '#d8ff8a', MOSS_BLUE = '#7fd6ff';
const MOSS_GLOWS = [MOSS_TEAL, MOSS_VIO, MOSS_PINK, MOSS_TEAL, MOSS_BLUE, MOSS_LIME];

// ---------- foliage ----------
// a leafy clump in three tones, lit from the upper right (the moon) with a rim of moonlight
function mossClump(c, x, y, r, tones, seed, rim, leafy = true) {
  c.fillStyle = tones[0];
  for (let j = 0; j < 5; j++) { const a = j / 5 * TAU + seed; circ(c, x - r * 0.1 + Math.cos(a) * r * 0.42, y + r * 0.12 + Math.sin(a) * r * 0.32, r * 0.62); c.fill(); }
  c.fillStyle = tones[1];
  for (let j = 0; j < 4; j++) { const a = -0.9 + j * 0.55 + seed * 0.1; circ(c, x + Math.cos(a) * r * 0.32, y - r * 0.08 + Math.sin(a) * r * 0.3, r * 0.5); c.fill(); }
  if (leafy) {
    const n = Math.round(8 + r * 0.5);
    for (let j = 0; j < n; j++) {
      const a = -Math.PI + hash(seed + j * 1.31) * Math.PI * 1.15, d = r * (0.72 + hash(seed * 3 + j) * 0.3);
      const lx = x + Math.cos(a) * d, ly = y + Math.sin(a) * d * 0.85, light = Math.cos(a + 0.8) > 0.2;
      c.fillStyle = light ? tones[2] : tones[1];
      ell(c, lx, ly, r * 0.2, r * 0.09, a + 1.3); c.fill();
    }
  }
  c.fillStyle = tones[2];
  circ(c, x + r * 0.28, y - r * 0.3, r * 0.3); c.fill();
  if (rim) { c.strokeStyle = rim; c.lineWidth = Math.max(1, r * 0.045); c.beginPath(); c.arc(x + r * 0.05, y + r * 0.02, r * 0.8, -1.45, -0.5); c.stroke(); }
}
function mossDrawCanopyStrip(c, w, h, k, L, g) {
  const cf = MOSS_LAYERS[k], T3 = L ? cf.L : cf.D, rim = L ? cf.rimL : cf.rimD, base = h - 94, s = cf.sc;
  // emergent giants on the far layer, rising above the rest
  if (k === 0) for (let i = 0; i < 6; i++) {
    const x = (i + hash(i * 3.7)) * w / 6, top = base - 150 - hash(i + 2) * 90;
    mossWrap(w, x, 90, (xx) => {
      c.fillStyle = T3[0]; c.beginPath(); c.moveTo(xx - 5, base); c.lineTo(xx - 2, top); c.lineTo(xx + 3, top); c.lineTo(xx + 6, base); c.closePath(); c.fill();
      c.strokeStyle = T3[0]; c.lineWidth = 3; c.beginPath(); c.moveTo(xx, top + 40); c.quadraticCurveTo(xx - 20, top + 20, xx - 34, top + 14); c.moveTo(xx, top + 30); c.quadraticCurveTo(xx + 18, top + 16, xx + 30, top + 12); c.stroke();
      mossClump(c, xx - 30, top + 10, 20, T3, i + 1, null, true); mossClump(c, xx + 30, top + 8, 19, T3, i + 4, null, true); mossClump(c, xx, top - 8, 26, T3, i + 7, null, true);
    });
  }
  // a few glowing giant mushrooms far away (the jungle's signature), and treehouse windows
  if (k === 0) for (let i = 0; i < 4; i++) {
    const x = hash(i * 9.1 + k) * w, mh = (50 + hash(i + 5) * 50) * s, cr = (20 + hash(i + 8) * 14) * s, col = MOSS_GLOWS[(i + k) % 6];
    mossWrap(w, x, cr * 2, (xx) => {
      c.fillStyle = T3[1]; c.fillRect(xx - 3 * s, base - mh, 6 * s, mh);
      mossGlow(c, xx, base - mh, cr * 2.4, col, (0.1 + 0.25 * g) * (k ? 1 : 0.7));
      c.beginPath(); c.moveTo(xx - cr, base - mh + 4); c.quadraticCurveTo(xx, base - mh - cr * 1.3, xx + cr, base - mh + 4); c.closePath();
      c.fillStyle = shade(col, L ? -0.45 : -0.8 + 0.25 * g); c.fill();
      c.fillStyle = hexA(col, 0.25 + 0.5 * g); for (let j = 0; j < 3; j++) { circ(c, xx - cr * 0.4 + j * cr * 0.4, base - mh - cr * 0.35 - (j % 2) * 4, 1.6 * s); c.fill(); }
    });
  }
  // the canopy itself
  const step = cf.step;
  for (let i = 0; i < Math.ceil(w / step); i++) {
    const x = i * step + hash(i * 3.1 + cf.seed) * step * 0.5, r = (30 + hash(i + cf.seed) * 30) * s, y = base - 12 - hash(i * 1.7 + cf.seed) * 56 * s;
    mossWrap(w, x, r * 2.2, (xx) => {
      c.fillStyle = T3[0]; c.fillRect(xx - 4 * s, y, 8 * s, base - y + 4);
      mossClump(c, xx - r * 0.75, y + r * 0.35, r * 0.72, T3, i + cf.seed, null, cf.leafy);
      mossClump(c, xx + r * 0.8, y + r * 0.3, r * 0.75, T3, i * 2 + cf.seed, k ? rim : null, cf.leafy);
      mossClump(c, xx, y - r * 0.15, r, T3, i * 3 + cf.seed, k ? rim : null, cf.leafy);
    });
    // a palm or tree-fern poking out
    if (k > 0 && hash(i * 2.9 + cf.seed) > 0.62) {
      const px = x + r * 1.1, ph = (90 + hash(i) * 50) * s;
      mossWrap(w, px, 70 * s, (xx) => {
        c.lineWidth = 5 * s; c.strokeStyle = T3[0]; c.beginPath(); c.moveTo(xx, base); c.quadraticCurveTo(xx + 10, base - ph / 2, xx + 4, base - ph); c.stroke();
        for (let q = 0; q < 6; q++) {
          c.save(); c.translate(xx + 4, base - ph); c.rotate(-2.9 + q * 0.55);
          c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(24 * s, -12 * s, 50 * s, 6 * s); c.quadraticCurveTo(24 * s, 2, 0, 0); c.fillStyle = q % 2 ? T3[1] : T3[0]; c.fill();
          c.restore();
        }
        c.strokeStyle = rim; c.lineWidth = 1.2; c.beginPath(); c.moveTo(xx + 4, base - ph); c.quadraticCurveTo(xx + 28 * s, base - ph - 14 * s, xx + 52 * s, base - ph + 4); c.stroke();
      });
    }
    // hanging vines from the near crowns
    if (k === 2) for (let q = 0; q < 3; q++) {
      const vx = x - r + q * r * 0.9 + hash(i + q) * 12, vl = 30 + hash(i * 5 + q) * 80;
      mossWrap(w, vx, 10, (xx) => {
        c.strokeStyle = T3[0]; c.lineWidth = 2; c.beginPath(); c.moveTo(xx, y + r * 0.4); c.quadraticCurveTo(xx + 4, y + r * 0.4 + vl * 0.5, xx - 2, y + r * 0.4 + vl); c.stroke();
        c.fillStyle = T3[1]; for (let u = 0.3; u < 1; u += 0.25) { ell(c, xx + (u * 10 % 2 ? 4 : -4), y + r * 0.4 + vl * u, 4, 2, 0.5); c.fill(); }
        mossGlow(c, xx - 2, y + r * 0.4 + vl + 3, 8, MOSS_GLOWS[(i + q) % 6], 0.15 + 0.6 * g);
      });
    }
  }
  // glowing moss specks + little flowers on the crowns
  for (let i = 0; i < w / (k ? 14 : 22); i++) {
    const x = hash(i * 4.3 + k) * w, y = base - 20 - hash(i * 2.7 + k * 3) * 70 * s, col = MOSS_GLOWS[i % 6];
    c.fillStyle = hexA(col, (0.12 + 0.55 * g) * (0.5 + 0.5 * hash(i))); circ(c, x, y, (0.9 + hash(i + 2) * 1.3) * s); c.fill();
  }
  // solid body below the tree line, then mist pooling at its foot (atmospheric depth)
  c.fillStyle = T3[0]; c.fillRect(0, base, w, h - base);
  const mc = L ? cf.mistL : cf.mistD;
  c.fillStyle = vgrad(c, base - 70, base + 50, [mc + '0)', mc + '.28)', mc + '.42)']); c.fillRect(0, base - 70, w, 120);
  c.fillStyle = mc + '.42)'; c.fillRect(0, base + 50, w, h - base - 50);
}
const MOSS_LAYERS = [
  { par: 0.12, sc: 0.8, seed: 1, step: 78, leafy: true, D: ['#0c1536', '#121e48', '#1d2d62'], L: ['#1a245e', '#23306f', '#3a4c9e'], rimD: 'rgba(160,185,255,.2)', rimL: 'rgba(200,220,255,.34)', mistD: 'rgba(70,95,170,', mistL: 'rgba(90,140,210,' },
  { par: 0.25, sc: 1.0, seed: 7, step: 96, leafy: true, D: ['#07131f', '#0c1f30', '#16344c'], L: ['#0f2d46', '#174460', '#246684'], rimD: 'rgba(140,200,240,.22)', rimL: 'rgba(170,240,255,.36)', mistD: 'rgba(40,85,120,', mistL: 'rgba(60,150,170,' },
  { par: 0.45, sc: 1.25, seed: 13, step: 128, leafy: true, D: ['#030a12', '#07141f', '#0e2533'], L: ['#09202e', '#0f3346', '#195069'], rimD: 'rgba(110,220,210,.22)', rimL: 'rgba(140,255,230,.34)', mistD: 'rgba(30,70,95,', mistL: 'rgba(50,130,140,' },
];
function mossDrawStars(c, w, h, L) {
  // milky band of nebula
  for (let i = 0; i < 16; i++) {
    const u = i / 15, x = u * w, y = 70 + Math.sin(u * TAU) * 40 + u * 90, r = 80 + hash(i) * 90, col = ['#6a4ad8', '#2aa8b8', '#c84aa8', '#3a6ae8'][i % 4];
    mossWrap(w, x, r, (xx) => { const rg = c.createRadialGradient(xx, y, 0, xx, y, r); rg.addColorStop(0, hexA(col, L ? 0.2 : 0.12)); rg.addColorStop(1, hexA(col, 0)); c.fillStyle = rg; c.fillRect(xx - r, y - r, r * 2, r * 2); });
  }
  for (let i = 0; i < 520; i++) { const u = hash(i * 1.7), x = u * w, y = 70 + Math.sin(u * TAU) * 40 + u * 90 + (hash(i + 3) - 0.5) * 90; c.fillStyle = `rgba(230,235,255,${0.12 + hash(i + 9) * 0.3})`; c.fillRect(x, y, 1, 1); }
  for (let i = 0; i < 240; i++) { const x = hash(i + 0.5) * w, y = hash(i + 77.3) * h, b = hash(i + 9.9); c.fillStyle = `rgba(255,250,${200 + b * 55 | 0},${0.25 + b * 0.55})`; const s = b > 0.92 ? 2.2 : b > 0.6 ? 1.5 : 1; c.fillRect(x, y, s, s); }
  for (let i = 0; i < 14; i++) { const x = hash(i * 5.5) * w, y = hash(i * 8.8) * h * 0.8; mossGlow(c, x, y, 7, '#e8f0ff', 0.6); c.strokeStyle = 'rgba(235,240,255,.55)'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(x - 6, y); c.lineTo(x + 6, y); c.moveTo(x, y - 6); c.lineTo(x, y + 6); c.stroke(); }
}
function mossDrawMoon(c, L) {
  const cx = 200, cy = 200;
  let rg = c.createRadialGradient(cx, cy, 30, cx, cy, 200); rg.addColorStop(0, `rgba(255,248,220,${L ? 0.5 : 0.38})`); rg.addColorStop(0.3, `rgba(200,215,255,${L ? 0.18 : 0.13})`); rg.addColorStop(1, 'rgba(200,215,255,0)'); c.fillStyle = rg; c.fillRect(0, 0, 400, 400);
  c.strokeStyle = 'rgba(230,235,255,.12)'; c.lineWidth = 3; circ(c, cx, cy, 66); c.stroke(); c.lineWidth = 1.5; circ(c, cx, cy, 92); c.stroke();
  rg = c.createRadialGradient(cx - 12, cy - 14, 4, cx, cy, 42); rg.addColorStop(0, '#fffdf0'); rg.addColorStop(0.7, '#f6eccb'); rg.addColorStop(1, '#d9d0b4');
  circ(c, cx, cy, 40); c.fillStyle = rg; c.fill();
  c.fillStyle = 'rgba(170,160,130,.35)';
  for (const [x, y, rx, ry] of [[-14, -8, 12, 9], [10, 10, 9, 6], [12, -16, 6, 5], [-6, 18, 7, 5], [-22, 8, 5, 6]]) { ell(c, cx + x, cy + y, rx, ry, 0.4); c.fill(); }
  c.strokeStyle = 'rgba(150,140,115,.45)'; c.lineWidth = 1.2; for (const [x, y, r] of [[18, 0, 4], [-2, -24, 3], [-28, -6, 2.5], [4, 26, 3]]) { circ(c, cx + x, cy + y, r); c.stroke(); }
  c.save(); circ(c, cx, cy, 40); c.clip(); c.fillStyle = 'rgba(120,130,190,.18)'; circ(c, cx - 18, cy + 16, 44); c.fill(); c.restore();
}
function mossDrawSummitSil(c, L) {
  // the peak sits at (460, 22) in this sprite
  const ox = 460, oy = 170, col = L ? '#26306a' : '#0d1434', col2 = L ? '#2f3b7c' : '#141c42';
  const pts = [[-440, 150], [-300, 60], [-230, 40], [-170, -10], [-120, -50], [-70, -100], [-40, -128], [-20, -148], [8, -136], [30, -118], [90, -70], [160, -20], [260, 40], [470, 150]];
  c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(ox + x, oy + y) : c.moveTo(ox + x, oy + y))); c.closePath(); c.fillStyle = col; c.fill();
  // lit (right) faces
  c.beginPath(); c.moveTo(ox - 20, oy - 148); c.lineTo(ox + 8, oy - 136); c.lineTo(ox + 30, oy - 118); c.lineTo(ox + 90, oy - 70); c.lineTo(ox + 160, oy - 20); c.lineTo(ox + 260, oy + 40); c.lineTo(ox + 470, oy + 150); c.lineTo(ox + 60, oy + 150); c.lineTo(ox + 10, oy - 60); c.closePath(); c.fillStyle = col2; c.fill();
  c.strokeStyle = L ? 'rgba(200,220,255,.55)' : 'rgba(150,175,255,.4)'; c.lineWidth = 2; c.beginPath(); c.moveTo(ox - 20, oy - 148); for (const [x, y] of pts.slice(8)) c.lineTo(ox + x, oy + y); c.stroke();
  // switchback path lanterns and tree silhouettes on the slopes
  for (let i = 0; i < 26; i++) { const u = hash(i * 3.3), x = -360 + u * 700, slope = x < -20 ? 150 - (x + 440) / 420 * 298 : -148 + (x + 20) / 490 * 298, y = slope + 10 + hash(i + 2) * 40; c.fillStyle = col; circ(c, ox + x, oy + y - 6, 7 + hash(i) * 7); c.fill(); c.fillRect(ox + x - 1, oy + y - 6, 2, 12); }
  for (let i = 0; i < 7; i++) { const x = -130 + i * 30, y = -40 - (i % 2) * 30 + i * 2; c.fillStyle = 'rgba(255,220,150,.5)'; circ(c, ox + x * 0.6, oy + y + 40, 1.4); c.fill(); }
  // the arch at the very top
  c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.moveTo(ox - 30, oy - 146); c.lineTo(ox - 30, oy - 168); c.quadraticCurveTo(ox - 20, oy - 182, ox - 10, oy - 168); c.lineTo(ox - 10, oy - 146); c.stroke();
}
function mossDrawCloud(c, w, h, L, seed) {
  const body = L ? 'rgba(70,80,160,.55)' : 'rgba(30,38,90,.6)', rim = L ? 'rgba(220,230,255,.6)' : 'rgba(190,205,255,.45)';
  const puffs = []; for (let i = 0; i < 9; i++) puffs.push([40 + i * (w - 80) / 8 + (hash(i + seed) - 0.5) * 20, h * 0.58 - Math.sin(i / 8 * Math.PI) * h * 0.25 + (hash(i * 2 + seed) - 0.5) * 10, 18 + Math.sin(i / 8 * Math.PI) * 22 + hash(i + seed * 3) * 8]);
  c.fillStyle = body; for (const [x, y, r] of puffs) { circ(c, x, y, r); c.fill(); }
  c.fillRect(30, h * 0.58, w - 60, h * 0.2);
  c.strokeStyle = rim; c.lineWidth = 2; for (const [x, y, r] of puffs) { c.beginPath(); c.arc(x, y, r, -2.4, -0.5); c.stroke(); }
}
function mossMix(hex, rgb, a) { const p = parseCol(hex); return `rgb(${Math.round(p[0] + (rgb[0] - p[0]) * a)},${Math.round(p[1] + (rgb[1] - p[1]) * a)},${Math.round(p[2] + (rgb[2] - p[2]) * a)})`; }
function mossSky(c, sc) {
  const g = mossG(), L = mossLit(), up = mossUp(sc), drop = sc.skyDrop || 0;
  // one baked backdrop: gradient + nebula + stars + moon + the far summit, sliding together
  const ns = !!sc.noSummit, BW = W + 120, BH = H + 60;
  const bd = mossSpr('backdrop', 'bd' + L + ns, BW, BH, (cc, w, h) => {
    cc.fillStyle = vgrad(cc, 0, h, L ? ['#121852', '#262c84', '#3a52a0', '#4f8fa8'] : ['#03051a', '#0a1036', '#15214e', '#1f3a5c']); cc.fillRect(0, 0, w, h);
    mossDrawStars(cc, w, h - 140, L);
    cc.save(); cc.translate(770, 150); cc.scale(0.66, 0.66); cc.translate(-200, -200); mossDrawMoon(cc, L); cc.restore();
    if (!ns) { cc.save(); cc.translate(-160, 190); mossDrawSummitSil(cc, L); cc.restore(); }
  }, 1.5);
  const shx = Math.min(110, cam.x * 0.04), shy = Math.min(60, up * 0.05), sy0 = -60 + shy, vis = Math.min(BH, Math.max(60, 330 + drop + up * 0.12 - sy0 + 4));
  c.drawImage(bd.cv, 0, 0, bd.cv.width, bd.cv.height * vis / BH, -shx, sy0, BW, vis);
  for (let i = 0; i < 18; i++) { const a = Math.max(0, Math.sin(T * (0.6 + hash(i + 3)) + i * 2.1)); if (a < 0.4) continue; const x = ((hash(i * 7.7) * 1100 - cam.x * 0.02) % 1000 + 1000) % 1000 - 20, y = hash(i * 3.9) * 300 + sy0 + 40; mossGlow(c, x, y, 6 + a * 4, '#ffffff', a * 0.8); }
  if (L) {
    const au = mossSpr('aurora', 'au', 1400, 220, (cc) => { for (let k = 0; k < 3; k++) { cc.beginPath(); for (let x = -20; x <= 1420; x += 20) { const y = 60 + k * 34 + Math.sin(x * 0.0045 + k * 2) * 26; if (x === -20) cc.moveTo(x, y); else cc.lineTo(x, y); } cc.lineWidth = 30 - k * 7; cc.strokeStyle = ['rgba(94,230,208,.2)', 'rgba(155,123,255,.17)', 'rgba(255,143,208,.12)'][k]; cc.stroke(); cc.lineWidth = 6; cc.strokeStyle = ['rgba(180,255,240,.16)', 'rgba(210,190,255,.12)', 'rgba(255,200,230,.1)'][k]; cc.stroke(); } }, 1);
    const ax = 220 - Math.sin(T * 0.15) * 200, k = au.cv.width / 1400; c.drawImage(au.cv, ax * k, 0, W * k, au.cv.height, 0, 10 + up * 0.03 + Math.sin(T * 0.4) * 6, W, 220);
  }
  const mx = 770 - shx, my = 90 + shy;
  // drifting moonlit clouds
  for (let i = 0; i < 2; i++) {
    const cl = mossSpr('cloud' + i, 'cl' + L, 320 - i * 50, 90, (cc, w, h) => mossDrawCloud(cc, w, h, L, i * 7), 1.5);
    const span = W + 500, x = ((i * 410 + T * (4 + i * 2) - cam.x * 0.03) % span + span) % span - 360, y = 40 + i * 62 + up * 0.04 + drop * 0.2;
    c.drawImage(cl.cv, x, y, cl.w, cl.h);
  }
  // moonbeams slanting down through the night
  for (let i = 0; i < 2; i++) {
    const a = 2.1 + i * 0.15 + Math.sin(T * 0.13 + i) * 0.02, wd = 0.025 + hash(i) * 0.025, len = 600, al = (L ? 0.07 : 0.05) * (0.7 + 0.3 * Math.sin(T * 0.4 + i * 2));
    const ex = mx + Math.cos(a) * len, ey = my + Math.sin(a) * len;
    const lg = c.createLinearGradient(mx, my, ex, ey); lg.addColorStop(0, `rgba(220,230,255,${al})`); lg.addColorStop(1, 'rgba(220,230,255,0)');
    c.fillStyle = lg; c.beginPath(); c.moveTo(mx, my); c.lineTo(mx + Math.cos(a - wd) * len, my + Math.sin(a - wd) * len); c.lineTo(mx + Math.cos(a + wd) * len, my + Math.sin(a + wd) * len); c.closePath(); c.fill();
  }
  if (!sc.noSummit) {
    const sx = 300 - shx, sy = 300 + shy;
    const lg = L ? 1 : 0.18 + 0.1 * Math.sin(T * 3);
    mossGlow(c, sx - 20, sy - 160, 90, '#fff4be', 0.9 * lg);
    c.fillStyle = L ? '#fff6c8' : '#5a5a7a'; circ(c, sx - 20, sy - 158, 3.2); c.fill();
    if (L) { const a = T * 0.5, sm = mossSpr('skyMoth', 'm', 80, 80, (cc) => { cc.translate(40, 34); cc.scale(0.18, 0.18); mossDrawMoonmoth(cc, 0, 1); }, 2); c.save(); c.translate(sx - 20 + Math.cos(a) * 60, sy - 190 + Math.sin(a * 2) * 14); c.scale(1, 0.85 + 0.15 * Math.sin(T * 3)); c.drawImage(sm.cv, -40, -34, 80, 80); c.restore(); }
  }
  const bases = [330 + drop + up * 0.12, 395 + drop * 1.3 + up * 0.25, 455 + up * 0.45];
  const gq = Math.round(g * 10) / 10, nL = drop ? 2 : 3;
  for (let k = 0; k < nL; k++) {
    const cf = MOSS_LAYERS[k], hS = 380;
    const sp = mossSpr('canopy' + k, 'c' + L + gq, 1200, hS, (cc, w, h) => mossDrawCanopyStrip(cc, w, h, k, L, gq), k === 2 ? 2 : 1.5);
    const top = bases[k] - (hS - 94), ox = -(((cam.x * cf.par) % 1200) + 1200) % 1200;
    if (top > H) continue;
    c.drawImage(sp.cv, ox, top, 1200, hS); if (ox + 1200 < W) c.drawImage(sp.cv, ox + 1200, top, 1200, hS);
    if (!sp.below) sp.below = mossMix((L ? cf.L : cf.D)[0], (L ? cf.mistL : cf.mistD).slice(5).split(',').slice(0, 3).map(Number), 0.42);
    const fillTo = k < nL - 1 ? Math.min(H, bases[k + 1]) : H;
    if (top + hS < fillTo) { c.fillStyle = sp.below; c.fillRect(0, top + hS - 1, W, fillTo - top - hS + 1); }
  }
  // drifting glow pollen over the canopy
  for (let i = 0; i < 16; i++) {
    const x = ((hash(i * 2.3) * 1200 + T * (6 + hash(i) * 8) - cam.x * 0.3) % 1100 + 1100) % 1100 - 70, y = bases[1] - 80 + hash(i * 4.1) * 120 + Math.sin(T + i) * 10;
    c.fillStyle = hexA(MOSS_GLOWS[i % 6], (0.15 + 0.5 * g) * (0.5 + 0.5 * Math.sin(T * 2 + i))); circ(c, x, y, 1.5); c.fill();
  }
}
// ---------- foreground framing (screen space) ----------
function mossDrawForeBush(c, w, h, g, seed) {
  const dk = '#02070d', dk2 = '#06121a', rim = `rgba(110,240,210,${0.2 + 0.45 * g})`;
  // glow bulbs on stalks behind the leaves
  for (let i = 0; i < 3; i++) {
    const bx = 90 + i * 120 + hash(seed + i) * 40, by = 80 + hash(seed * 2 + i) * 70, col = [MOSS_PINK, MOSS_TEAL, MOSS_VIO][(i + seed) % 3];
    c.strokeStyle = dk2; c.lineWidth = 4; c.beginPath(); c.moveTo(bx + 20, h); c.quadraticCurveTo(bx - 10, by + 80, bx, by); c.stroke();
    mossGlow(c, bx, by, 34, col, 0.25 + 0.55 * g);
    ell(c, bx, by, 7, 10); c.fillStyle = shade(col, -0.5 + 0.55 * g); c.fill();
    c.fillStyle = `rgba(255,255,255,${0.2 + 0.5 * g})`; circ(c, bx - 2, by - 3, 2); c.fill();
  }
  // big split leaves
  for (let i = 0; i < 6; i++) {
    c.save(); c.translate(w * 0.5 + (i - 2.5) * 46, h + 10); c.rotate(-1.15 + i * 0.46 + (hash(seed + i) - 0.5) * 0.2);
    const len = 170 + hash(seed * 3 + i) * 90, wd = len * 0.36;
    c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-wd, -len * 0.3, -wd * 0.8, -len * 0.85, 0, -len); c.bezierCurveTo(wd * 0.8, -len * 0.85, wd, -len * 0.3, 0, 0);
    c.fillStyle = i % 2 ? dk : dk2; c.fill();
    c.strokeStyle = rim; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -len); c.bezierCurveTo(wd * 0.8, -len * 0.85, wd, -len * 0.3, 0, 0); c.stroke();
    c.strokeStyle = `rgba(110,240,210,${0.08 + 0.2 * g})`; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, -6); c.lineTo(0, -len + 10); c.stroke();
    // slits
    c.strokeStyle = i % 2 ? dk2 : '#0a1a24'; c.lineWidth = 3; for (let q = 1; q < 5; q++) { const yy = -len * q / 5.5; c.beginPath(); c.moveTo(wd * 0.5, yy + 4); c.lineTo(wd * 0.15, yy - 4); c.stroke(); }
    c.restore();
  }
  // fern fronds in front
  for (let i = 0; i < 4; i++) {
    c.save(); c.translate(40 + i * 110, h + 6); c.rotate(-2.2 + i * 0.5);
    c.strokeStyle = dk; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(60, -20, 120, 10); c.stroke();
    c.fillStyle = dk; for (let q = 1; q < 10; q++) { const u = q / 10, px = u * 120, py = -Math.sin(u * Math.PI) * 14 + u * 10; ell(c, px, py - 6, 8 * (1 - u * 0.5), 3, -0.5); c.fill(); ell(c, px, py + 5, 8 * (1 - u * 0.5), 3, 0.5); c.fill(); }
    c.restore();
  }
}
function mossDrawForeVine(c, w, h, g, seed) {
  const dk = '#030a10', rim = `rgba(150,200,255,${0.18 + 0.3 * g})`;
  c.strokeStyle = dk; c.lineWidth = 12; c.beginPath(); c.moveTo(-10, 30); c.bezierCurveTo(80, 70, 150, 10, w + 10, 40); c.stroke();
  c.strokeStyle = rim; c.lineWidth = 2; c.beginPath(); c.moveTo(-10, 24); c.bezierCurveTo(80, 64, 150, 4, w + 10, 34); c.stroke();
  for (let i = 0; i < 9; i++) {
    const x = 10 + i * (w - 20) / 8 + hash(seed + i) * 10, len = 40 + hash(seed * 2 + i) * (h - 70), y0 = 34 + Math.sin(i) * 12;
    c.strokeStyle = dk; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y0); c.quadraticCurveTo(x + 6, y0 + len * 0.5, x, y0 + len); c.stroke();
    c.fillStyle = dk; for (let u = 0.15; u < 1; u += 0.14) { ell(c, x + (Math.round(u * 7) % 2 ? 6 : -6), y0 + len * u, 7, 3, Math.round(u * 7) % 2 ? 0.6 : -0.6); c.fill(); }
    if (i % 2) { mossGlow(c, x, y0 + len + 5, 14, MOSS_GLOWS[(i + seed) % 6], 0.2 + 0.6 * g); c.fillStyle = `rgba(230,255,240,${0.3 + 0.6 * g})`; circ(c, x, y0 + len + 5, 2.2); c.fill(); }
  }
  for (let i = 0; i < 7; i++) { c.fillStyle = dk; circ(c, i * 40 + hash(i + seed) * 20, 20 + hash(i * 3) * 30, 20 + hash(i + 1) * 12); c.fill(); }
}
function mossFore(c, sc) {
  sc = sc || scene;
  const g = mossG(), gq = Math.round(g * 10) / 10;
  const by = H + ((sc.h || H) - cam.y - H) * 1.3;
  if (by < H + 300) {
    const step = 640, off = cam.x * 1.35, i0 = Math.floor(off / step) - 1;
    for (let i = i0; i < i0 + 4; i++) {
      if (hash(i * 2.2 + 1) < 0.3) continue;
      const x = i * step - off + hash(i * 5.3) * 220;
      if (x > 230 && x < 730) continue;
      const v = Math.abs(i) % 2, sp = mossSpr('foreBush' + v, 'fb' + gq, 460, 300, (cc, w, h) => mossDrawForeBush(cc, w, h, gq, v * 5 + 1), 2);
      const sw = Math.sin(T * 0.9 + i) * 0.015;
      c.save(); c.translate(x, by + 70); c.rotate(sw); c.drawImage(sp.cv, -170, -222, 340, 222); c.restore();
    }
  }
  // hanging vines in the top corners, sliding with the camera
  const ty = -((cam.y) * 1.3) * 0 - Math.max(0, Math.min(140, (cam.y) * 0.4)) * 0;
  const step2 = 900, off2 = cam.x * 1.3, j0 = Math.floor(off2 / step2) - 1;
  for (let j = j0; j < j0 + 3; j++) {
    if (hash(j * 3.7 + 2) < 0.35) continue;
    const x = j * step2 - off2 + hash(j * 1.9) * 200;
    if (x > 120 && x < 640) continue;
    const v = Math.abs(j) % 2, sp = mossSpr('foreVine' + v, 'fv' + gq, 280, 210, (cc, w, h) => mossDrawForeVine(cc, w, h, gq, v * 3 + 2), 2);
    c.save(); c.translate(x, ty - 12 + Math.sin(T * 0.7 + j) * 3); c.drawImage(sp.cv, 0, 0, 280, 210); c.restore();
  }
}
// ---------- living light ----------
function mossFlies(c, n = 22) {
  const g = mossG(); const cnt = Math.round(n * (0.45 + 0.6 * g));
  for (let i = 0; i < cnt; i++) {
    const depth = 0.7 + hash(i * 9.1) * 0.5;
    const x = ((hash(i * 3.3) * 1300 + Math.sin(T * 0.3 + i) * 60 + Math.sin(T * 1.1 + i * 3) * 12 - cam.x * 0.9 * depth) % 1100 + 1100) % 1100 - 70;
    const y = hash(i * 7.1) * 420 + 50 + Math.sin(T * 0.7 + i * 2) * 30 + Math.cos(T * 1.7 + i) * 6;
    const a = Math.max(0, Math.sin(T * 1.7 + i * 1.3));
    if (a < 0.05) continue;
    const col = i % 7 === 0 ? MOSS_TEAL : i % 11 === 0 ? MOSS_PINK : '#e6ff96';
    mossGlow(c, x, y, 12 * depth + a * 6, col, 0.85 * a);
    c.fillStyle = `rgba(255,255,230,${a})`; circ(c, x, y, 1.3 * depth); c.fill();
  }
  // a couple of big soft bokeh fireflies drifting right in front of the lens
  for (let i = 0; i < 3; i++) {
    const a = Math.max(0, Math.sin(T * 0.6 + i * 2.2)); if (a < 0.05) continue;
    const x = ((hash(i * 13.3) * 1400 + T * (14 + i * 5) - cam.x * 1.4) % 1260 + 1260) % 1260 - 150, y = 90 + hash(i * 5.9) * 360 + Math.sin(T * 0.5 + i) * 30;
    mossGlow(c, x, y, 26, '#e6ff96', 0.28 * a);
  }
}
function mossMistSpr(L) {
  return mossSpr('mist', 'm' + L, 512, 96, (cc) => {
    cc.save(); cc.scale(1, 96 / 512); const rg = cc.createRadialGradient(256, 256, 0, 256, 256, 256);
    const col = L ? '170,230,235' : '160,190,255'; rg.addColorStop(0, `rgba(${col},1)`); rg.addColorStop(0.5, `rgba(${col},.45)`); rg.addColorStop(1, `rgba(${col},0)`); cc.fillStyle = rg; cc.fillRect(0, 0, 512, 512); cc.restore();
  }, 1);
}
function mossMist(c, x1, x2, y, a = 0.09) {
  const sp = mossMistSpr(mossLit()), ga = c.globalAlpha;
  for (let k = 0; k < 2; k++) {
    const sp2 = 12 + k * 7, per = 560;
    for (let x = x1 - 400; x < x2 + 400; x += per) {
      const xx = x + ((T * sp2 + k * 190) % per);
      if (xx < cam.x - 700 || xx > cam.x + W + 100) continue;
      c.globalAlpha = ga * a * (2.8 - k * 0.6) * (0.75 + 0.25 * Math.sin(T * 0.3 + x * 0.01 + k));
      c.drawImage(sp.cv, xx - 30, y - 60 - k * 26, 620, 70 + k * 16);
    }
  }
  c.globalAlpha = ga;
}
function mossGroundGlow(c, x1, x2, y) {
  const g = mossG(), a0 = Math.max(x1 + 10, Math.floor((cam.x - 40) / 34) * 34 + 10), a1 = Math.min(x2, cam.x + W + 40);
  for (let x = a0; x < a1; x += 34) {
    const a = (0.12 + 0.88 * g) * (0.3 + 0.25 * Math.sin(T * 1.4 + x * 0.05));
    c.fillStyle = `rgba(94,230,208,${a})`; ell(c, x + hash(x) * 20, y + 3, 9 + hash(x + 1) * 9, 2.6); c.fill();
  }
}
// spores / glowing motes rising out of the moss: drawn per frame, world space
function mossMotes(c, x1, x2, y1, y2, n, cols = MOSS_GLOWS) {
  const g = mossG();
  for (let i = 0; i < n; i++) {
    const x = x1 + hash(i * 2.7 + x1) * (x2 - x1) + Math.sin(T * 0.5 + i) * 20;
    if (x < cam.x - 20 || x > cam.x + W + 20) continue;
    const y = y2 - ((T * (8 + hash(i) * 12) + hash(i * 5) * (y2 - y1)) % (y2 - y1));
    const a = (0.25 + 0.6 * g) * (0.5 + 0.5 * Math.sin(T * 2 + i));
    mossGlow(c, x, y, 7, cols[i % cols.length], a); c.fillStyle = `rgba(255,255,255,${a * 0.8})`; circ(c, x, y, 1); c.fill();
  }
}
// ---------- the ground: rich moss lip, soil, pebbles, roots, tiny glowing things (cached) ----------
function mossGround(c, x1, x2, y, kind = 'moss', bot = 620, b0 = -1e9, b1 = 1e9) {
  const g = mossG(), L = mossLit();
  const xa = Math.max(x1, b0), xb = Math.min(x2, b1); if (xb <= xa) return;
  const pal = {
    moss: { soil: ['#182036', '#0d1222'], lip: L ? ['#1d5a50', '#2f8a6e', '#56c79a'] : ['#163f3e', '#24695a', '#3f9e7e'], stone: '#3a3a58' },
    stone: { soil: ['#3c3a5c', '#24223c'], lip: L ? ['#4a4870', '#6c6a96', '#9a98c4'] : ['#3a3858', '#56547e', '#7e7ca8'], stone: '#5a5880' },
    cave: { soil: ['#1c1630', '#0c0818'], lip: ['#2a2244', '#3e3264', '#5a4a8a'], stone: '#2e2648' },
    cliff: { soil: ['#2a2640', '#16142a'], lip: L ? ['#1d5a50', '#2f8a6e', '#56c79a'] : ['#163f3e', '#24695a', '#3f9e7e'], stone: '#3e3a5c' },
  }[kind];
  // soil body with strata
  c.fillStyle = vgrad(c, y + 6, y + 160, pal.soil); c.fillRect(xa, y + 6, xb - xa, bot - y);
  c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 3; for (let k = 0; k < 3; k++) { c.beginPath(); for (let x = xa; x <= xb + 20; x += 40) c.lineTo(x, y + 44 + k * 34 + Math.sin(x * 0.013 + k * 2) * 7); c.stroke(); }
  // stones embedded in the soil
  for (let x = Math.floor(xa / 46) * 46; x < xb; x += 46) {
    if (hash(x * 0.37 + y) < 0.35) continue;
    const sx = x + hash(x + 1) * 30, sy = y + 30 + hash(x * 1.3) * 70, r = 6 + hash(x + 7) * 12;
    ell(c, sx, sy, r * 1.3, r * 0.8, hash(x) - 0.5); fs(c, shade(pal.stone, (hash(x + 3) - 0.5) * 0.3), 2);
  }
  // roots poking through the soil face
  if (kind !== 'stone') for (let x = Math.floor(xa / 130) * 130; x < xb; x += 130) {
    if (hash(x * 0.71 + 3) < 0.45) continue;
    const rx = x + hash(x) * 60; c.strokeStyle = kind === 'cave' ? '#3a2e4a' : '#3b2c3e'; c.lineWidth = 5; c.beginPath(); c.moveTo(rx, y + 10); c.bezierCurveTo(rx + 20, y + 30, rx - 10, y + 50, rx + 26, y + 80); c.stroke();
    c.lineWidth = 2; c.beginPath(); c.moveTo(rx + 8, y + 40); c.quadraticCurveTo(rx + 30, y + 46, rx + 36, y + 60); c.stroke();
  }
  // glow worms in the soil
  for (let x = Math.floor(xa / 70) * 70; x < xb; x += 70) { if (hash(x * 1.9) < 0.5) continue; const gx = x + hash(x * 3) * 50, gy = y + 26 + hash(x * 5) * 90; mossGlow(c, gx, gy, 6, MOSS_GLOWS[(x / 70 | 0) % 6], 0.25 + 0.5 * g); }
  if (kind === 'stone') {
    // flagstones
    c.fillStyle = pal.lip[1]; c.fillRect(xa, y - 2, xb - xa, 18);
    for (let x = Math.floor(xa / 58) * 58; x < xb; x += 58) {
      const w = 50 + hash(x) * 6; rr(c, x + 2, y - 2, w, 16, 3); fs(c, shade(pal.lip[1], (hash(x + 2) - 0.5) * 0.18), 2);
      c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(x + 5, y, w - 8, 2);
      if (hash(x * 2.1) > 0.6) { c.strokeStyle = 'rgba(20,10,30,.35)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x + 10 + hash(x) * 20, y); c.lineTo(x + 18 + hash(x) * 20, y + 8); c.lineTo(x + 14 + hash(x) * 20, y + 14); c.stroke(); }
    }
    c.strokeStyle = 'rgba(20,10,30,.5)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(xa, y); c.lineTo(xb, y); c.stroke();
    // moss in the joints
    for (let x = Math.floor(xa / 58) * 58; x < xb; x += 58) { if (hash(x * 1.7) < 0.4) continue; c.fillStyle = L ? '#3f9e7e' : '#2a6a5a'; ell(c, x + 1, y - 1, 7 + hash(x) * 8, 3.5); c.fill(); c.fillStyle = `rgba(110,255,220,${0.2 + 0.5 * g})`; circ(c, x + 1, y - 3, 1.4); c.fill(); }
  } else {
    // the moss lip: lumpy, overhanging, three tones
    const lip = pal.lip, x0 = Math.floor(xa / 22) * 22;
    c.fillStyle = lip[0]; c.beginPath(); c.moveTo(xa, y + 4);
    for (let x = x0; x <= xb + 22; x += 22) c.quadraticCurveTo(x + 11, y + 22 + hash(x) * 10, x + 22, y + 12 + hash(x + 5) * 6);
    c.lineTo(xb, y - 2); c.lineTo(xa, y - 2); c.closePath(); c.fill();
    c.fillStyle = lip[1]; c.beginPath(); c.moveTo(xa, y + 2);
    for (let x = x0; x <= xb + 22; x += 22) c.quadraticCurveTo(x + 11, y + 13 + hash(x + 2) * 6, x + 22, y + 7 + hash(x + 9) * 4);
    c.lineTo(xb, y - 3); c.lineTo(xa, y - 3); c.closePath(); c.fill();
    c.strokeStyle = shade(lip[0], -0.5); c.lineWidth = 2.5; c.beginPath(); c.moveTo(xa, y); c.lineTo(xb, y); c.stroke();
    // bumps and clumps on top
    for (let x = x0; x < xb; x += 22) {
      const cx = x + hash(x * 1.1) * 14, r = 5 + hash(x * 2.3) * 7;
      c.fillStyle = lip[1]; ell(c, cx, y - 1, r * 1.3, r * 0.55); c.fill();
      c.fillStyle = lip[2]; ell(c, cx + r * 0.3, y - r * 0.35, r * 0.7, r * 0.25); c.fill();
    }
    // grass blades and tiny ferns
    c.lineWidth = 1.6;
    for (let x = x0; x < xb; x += 9) {
      if (hash(x * 0.9) < 0.45) continue;
      const hgt = 6 + hash(x * 1.7) * 14, lean = (hash(x * 3.1) - 0.5) * 8;
      c.strokeStyle = hash(x) > 0.5 ? lip[2] : lip[1]; c.beginPath(); c.moveTo(x, y + 1); c.quadraticCurveTo(x + lean * 0.3, y - hgt * 0.6, x + lean, y - hgt); c.stroke();
    }
  }
  // tiny glowing mushrooms, flowers and pebbles along the edge
  for (let x = Math.floor(xa / 37) * 37; x < xb; x += 37) {
    const r = hash(x * 4.1 + 1), px = x + hash(x * 2.2) * 25;
    if (r < 0.22) { ell(c, px, y + 1, 5 + hash(x) * 4, 3.5); fs(c, pal.stone, 1.5); }
    else if (r < 0.36) { const col = MOSS_GLOWS[(x / 37 | 0) % 6]; mossGlow(c, px, y - 6, 12, col, 0.2 + 0.6 * g); c.strokeStyle = '#d8d0e8'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(px, y); c.lineTo(px, y - 5); c.stroke(); c.beginPath(); c.arc(px, y - 5, 4, Math.PI, 0); c.closePath(); c.fillStyle = shade(col, -0.5 + 0.5 * g); c.fill(); c.fillStyle = `rgba(255,255,255,${0.3 + 0.5 * g})`; circ(c, px - 1, y - 7, 0.9); c.fill(); }
    else if (r < 0.46 && kind !== 'cave') { const col = [MOSS_PINK, MOSS_BLUE, MOSS_VIO][(x / 37 | 0) % 3]; c.strokeStyle = '#2a6a5a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(px, y); c.quadraticCurveTo(px + 3, y - 8, px + 1, y - 13); c.stroke(); mossGlow(c, px + 1, y - 13, 8, col, 0.15 + 0.5 * g); c.fillStyle = shade(col, -0.35 + 0.35 * g); for (let q = 0; q < 5; q++) { circ(c, px + 1 + Math.cos(q * 1.26) * 2.4, y - 13 + Math.sin(q * 1.26) * 2.4, 1.6); c.fill(); } }
  }
}
// ---------- trees, vines, ferns, fungi, flowers ----------
function mossTrunk(c, x, gy, top, w, col = '#3b2f52') {
  const g = mossG(), L = mossLit(), seed = x * 0.013;
  // buttress roots
  for (const k of [-1, 1]) for (let i = 0; i < 2; i++) {
    const rx = x + k * w * (0.3 + i * 0.12), ex = x + k * w * (1.25 + i * 0.75 + hash(x + i + k) * 0.4), ry = gy - 90 - i * 30;
    c.beginPath(); c.moveTo(rx - k * w * 0.18, ry); c.quadraticCurveTo(rx + k * w * 0.2, gy - 30, ex, gy + 6); c.lineTo(ex - k * (18 - i * 5), gy + 6); c.quadraticCurveTo(rx, gy - 8, rx - k * w * 0.32, ry + 30); c.closePath(); fs(c, shade(col, -0.08 * i), 2.5);
    c.strokeStyle = 'rgba(10,6,24,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(rx, ry + 20); c.quadraticCurveTo(rx + k * w * 0.3, gy - 20, ex - k * 10, gy + 2); c.stroke();
  }
  c.beginPath(); c.moveTo(x - w * 0.5, top); c.lineTo(x - w * 0.55, gy - 70); c.quadraticCurveTo(x - w * 0.62, gy - 12, x - w * 1.0, gy + 4); c.lineTo(x + w * 1.0, gy + 4); c.quadraticCurveTo(x + w * 0.62, gy - 12, x + w * 0.55, gy - 70); c.lineTo(x + w * 0.5, top); c.closePath(); fs(c, col, 3);
  c.save(); c.clip();
  // bark plates: long wavy furrows with lit ridges
  for (let i = -4; i <= 4; i++) {
    const bx = x + i * w * 0.12;
    c.strokeStyle = 'rgba(8,4,20,.42)'; c.lineWidth = 3 + hash(i + seed) * 2; c.beginPath(); for (let y = top; y < gy + 10; y += 26) c.lineTo(bx + Math.sin(y * 0.018 + i * 1.7 + seed) * 6, y); c.stroke();
    c.strokeStyle = `rgba(190,180,255,${0.05 + (i > 0 ? 0.05 : 0)})`; c.lineWidth = 1.5; c.beginPath(); for (let y = top; y < gy + 10; y += 26) c.lineTo(bx + 5 + Math.sin(y * 0.018 + i * 1.7 + seed) * 6, y); c.stroke();
  }
  // cross-cracks and knots
  for (let i = 0; i < (gy - top) / 60; i++) {
    const yy = top + 20 + i * 60 + hash(i + seed) * 30, xx = x + (hash(i * 3 + seed) - 0.5) * w * 0.7;
    c.strokeStyle = 'rgba(8,4,20,.35)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(xx - 8, yy); c.quadraticCurveTo(xx, yy + 3, xx + 9, yy - 1); c.stroke();
    if (hash(i * 7 + seed) > 0.75) { ell(c, xx, yy + 18, 7, 10); c.fillStyle = shade(col, -0.35); c.fill(); ell(c, xx, yy + 18, 3.5, 5); c.fillStyle = 'rgba(8,4,20,.6)'; c.fill(); c.strokeStyle = shade(col, 0.15); c.lineWidth = 1.2; ell(c, xx, yy + 18, 9, 12); c.stroke(); }
  }
  // moonlight on the right edge, shadow on the left
  let lg = c.createLinearGradient(x - w, 0, x + w * 0.6, 0); lg.addColorStop(0, 'rgba(6,2,20,.45)'); lg.addColorStop(0.45, 'rgba(6,2,20,0)'); lg.addColorStop(0.86, 'rgba(170,190,255,0)'); lg.addColorStop(1, `rgba(170,200,255,${L ? 0.3 : 0.2})`);
  c.fillStyle = lg; c.fillRect(x - w * 1.3, top, w * 2.6, gy - top + 10);
  // mossy mantles with drips
  for (let i = 0; i < (gy - top) / 110; i++) {
    const yy = top + 40 + i * 110 + hash(i * 2 + seed) * 40, xx = x + (hash(i * 5 + seed) - 0.5) * w * 0.6, mw = 18 + hash(i + seed * 2) * 22;
    c.fillStyle = L ? '#2a7a62' : '#1d4f4a'; ell(c, xx, yy, mw, 8); c.fill();
    c.fillStyle = L ? '#4cb68c' : '#2f6e5e'; ell(c, xx + 4, yy - 3, mw * 0.7, 4); c.fill();
    c.strokeStyle = L ? '#2a7a62' : '#1d4f4a'; c.lineWidth = 1.5; for (let q = 0; q < 5; q++) { const dx = xx - mw * 0.7 + q * mw * 0.35, dl = 8 + hash(q + i + seed) * 22; c.beginPath(); c.moveTo(dx, yy + 4); c.lineTo(dx + 1, yy + dl); c.stroke(); }
    c.fillStyle = `rgba(110,255,220,${0.15 + 0.6 * g})`; for (let q = 0; q < 4; q++) { circ(c, xx - mw * 0.6 + q * mw * 0.4, yy - 2 + hash(q * 3 + i) * 5, 1.6); c.fill(); }
  }
  c.restore();
  // bracket fungi that glow
  for (let i = 0; i < Math.min(5, (gy - top) / 130); i++) {
    const k = i % 2 ? 1 : -1, yy = gy - 120 - i * 130 - hash(i + seed) * 40; if (yy < top + 30) break;
    const fx = x + k * w * 0.52, col = [MOSS_TEAL, MOSS_AMB, MOSS_VIO][i % 3];
    mossGlow(c, fx + k * 10, yy, 46, col, 0.12 + 0.5 * g);
    for (let q = 0; q < 3; q++) { c.beginPath(); c.ellipse(fx + k * (10 + q * 3), yy + q * 9, 22 - q * 5, 7 - q, 0, k > 0 ? -Math.PI * 0.5 : Math.PI * 0.5, k > 0 ? Math.PI * 0.5 : Math.PI * 1.5); c.closePath(); fs(c, shade(col, -0.62 + 0.5 * g), 2); c.fillStyle = hexA(col, 0.3 + 0.5 * g); c.fillRect(fx + k * (12 + q * 3) - 6, yy + q * 9 - 1, 12, 1.4); }
  }
}
function mossVine(c, x, y, len, ph = 0, col = '#2f7a5e') {
  const sw = Math.sin(T * 1.1 + ph) * 8;
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + sw, y + len * 0.5, x + sw * 1.6, y + len); c.lineWidth = 3.5; c.strokeStyle = '#0c1a1e'; c.stroke(); c.lineWidth = 1.8; c.strokeStyle = col; c.stroke();
  for (let k = 0.12; k < 1; k += 0.11) {
    const lx = x + sw * 1.6 * k * k + (sw * (k - k * k)), ly = y + len * k, s = Math.round(k * 9) % 2 ? 1 : -1;
    c.beginPath(); c.moveTo(lx, ly); c.quadraticCurveTo(lx + s * 6, ly - 5, lx + s * 11, ly + 1); c.quadraticCurveTo(lx + s * 5, ly + 3, lx, ly); c.fillStyle = s > 0 ? shade(col, 0.15) : col; c.fill();
  }
  const g = mossG(); mossGlow(c, x + sw * 1.6, y + len + 4, 12, MOSS_GLOWS[Math.abs(Math.round(ph * 3)) % 6], 0.15 + 0.7 * g);
  c.fillStyle = `rgba(220,255,240,${0.25 + 0.6 * g})`; circ(c, x + sw * 1.6, y + len + 4, 2.2); c.fill();
}
// a hanging curtain of moss (static, for caches)
function mossCurtain(c, x, y, w, len, seed = 0) {
  const L = mossLit(), g = mossG();
  for (let i = 0; i < w / 4; i++) {
    const xx = x + i * 4 + hash(i + seed) * 3, l = len * (0.35 + hash(i * 1.7 + seed) * 0.65) * (1 - Math.abs(i / (w / 4) - 0.5) * 0.8);
    c.strokeStyle = i % 3 ? (L ? '#2a6a5a' : '#1a4444') : (L ? '#4a9a7a' : '#2a5a54'); c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(xx, y); c.quadraticCurveTo(xx + 3, y + l * 0.5, xx - 1, y + l); c.stroke();
    if (hash(i * 3.1 + seed) > 0.8) { c.fillStyle = `rgba(140,255,220,${0.2 + 0.6 * g})`; circ(c, xx - 1, y + l + 2, 1.4); c.fill(); }
  }
  c.fillStyle = L ? '#2f7a62' : '#1d4a46'; ell(c, x + w / 2, y + 2, w / 2 + 4, 6); c.fill();
}
function mossFern(c, x, gy, s = 1, col = '#2a6a5a') {
  c.save(); c.translate(x, gy); c.scale(s, s);
  const sway = Math.sin(T + x) * 0.03;
  for (let k = 0; k < 7; k++) {
    c.save(); c.rotate(-2.75 + k * 0.38 + sway);
    const len = 50 + (k % 3) * 10, cl = k % 2 ? col : shade(col, 0.12);
    c.strokeStyle = shade(col, -0.35); c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(len * 0.5, -len * 0.18, len, 4); c.stroke();
    c.fillStyle = cl;
    for (let i = 2; i < 13; i++) { const u = i / 13, px = u * len, py = -Math.sin(u * Math.PI) * len * 0.12 + u * 4, lw = 7 * (1 - u * 0.65); ell(c, px, py - 3, lw, 2.4, -0.7); c.fill(); ell(c, px, py + 3, lw, 2.4, 0.7); c.fill(); }
    c.restore();
  }
  c.restore();
}
function mossGlowShroom(c, x, gy, s, hue, g, lean = 0) {
  c.save(); c.translate(x, gy); c.scale(s, s); c.rotate(lean);
  mossGlow(c, 0, -36, 70, hue, 0.18 + 0.55 * g);
  c.beginPath(); c.moveTo(-6, 0); c.quadraticCurveTo(-9, -18, -4, -34); c.lineTo(5, -34); c.quadraticCurveTo(3, -18, 7, 0); c.closePath(); fs(c, '#d6cfe6', 2);
  c.strokeStyle = 'rgba(80,60,120,.25)'; c.lineWidth = 1; for (let y = -28; y < -2; y += 7) { c.beginPath(); c.moveTo(-5, y); c.quadraticCurveTo(0, y + 2, 5, y); c.stroke(); }
  c.beginPath(); c.ellipse(0, -33, 27, 6, 0, 0, Math.PI); c.fillStyle = shade(hue, -0.6 + 0.3 * g); c.fill();
  c.strokeStyle = hexA(hue, 0.35 + 0.4 * g); c.lineWidth = 1; for (let i = -5; i <= 5; i++) { c.beginPath(); c.moveTo(i * 2, -32); c.lineTo(i * 4.8, -28.5 + Math.abs(i) * 0.3); c.stroke(); }
  c.beginPath(); c.moveTo(-29, -32); c.bezierCurveTo(-29, -64, 29, -64, 29, -32); c.quadraticCurveTo(0, -38, -29, -32); fs(c, shade(hue, -0.52 + 0.52 * g), 2.2);
  c.fillStyle = `rgba(255,255,255,${0.25 + 0.55 * g})`;
  for (const [sx, sy, r] of [[-14, -46, 4], [3, -53, 3.2], [15, -43, 3.6], [-3, -41, 2.2], [22, -36, 1.8], [-22, -37, 2]]) { circ(c, sx, sy, r); c.fill(); }
  c.strokeStyle = hexA('#ffffff', 0.15 + 0.4 * g); c.lineWidth = 2; c.beginPath(); c.moveTo(-18, -52); c.quadraticCurveTo(-4, -60, 12, -57); c.stroke();
  c.restore();
}
function mossShrooms(c, x, gy, s = 1, hue = '#5ee6d0') {
  const g = mossG();
  mossGlowShroom(c, x - 20 * s, gy, 0.36 * s, hue, g, -0.15); mossGlowShroom(c, x + 26 * s, gy, 0.48 * s, hue, g, 0.12); mossGlowShroom(c, x, gy, 0.72 * s, hue, g);
  mossGlowShroom(c, x + 44 * s, gy, 0.24 * s, hue, g, 0.25);
}
// tall glow-bell flowers: a curved stalk with hanging lit bells
function mossBells(c, x, gy, h, hue, seed = 0) {
  const g = mossG();
  c.strokeStyle = '#1a3a34'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, gy); c.bezierCurveTo(x - 6, gy - h * 0.5, x + 10, gy - h, x + 36, gy - h * 0.9); c.stroke();
  c.strokeStyle = '#2f6a56'; c.lineWidth = 2; c.stroke();
  for (let i = 0; i < 2; i++) { c.save(); c.translate(x + 2 - i * 2, gy - h * (0.25 + i * 0.22)); c.rotate(i ? -0.9 : 0.8); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(14, -10, 26, 0); c.quadraticCurveTo(14, 6, 0, 0); c.fillStyle = '#245a4a'; c.fill(); c.restore(); }
  for (let i = 0; i < 3; i++) {
    const t = 0.55 + i * 0.2, bx = x + 4 + i * 13 + (i ? 6 : 0), by = gy - h * (0.95 - i * 0.04) + i * 4;
    c.strokeStyle = '#2f6a56'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(bx, by - 8); c.lineTo(bx, by); c.stroke(); void t;
    mossGlow(c, bx, by + 8, 22, hue, 0.2 + 0.65 * g);
    c.beginPath(); c.moveTo(bx - 7, by + 12); c.quadraticCurveTo(bx - 8, by - 1, bx, by); c.quadraticCurveTo(bx + 8, by - 1, bx + 7, by + 12); c.quadraticCurveTo(bx, by + 9, bx - 7, by + 12); fs(c, shade(hue, -0.45 + 0.5 * g), 1.5);
    c.fillStyle = `rgba(255,255,230,${0.3 + 0.6 * g})`; circ(c, bx, by + 11, 1.8); c.fill();
  }
  void seed;
}
// glow-reeds: clumps of thin stalks with luminous bulbs
function mossReeds(c, x, gy, n, hue, h = 60) {
  const g = mossG();
  for (let i = 0; i < n; i++) {
    const rx = x + (i - n / 2) * 6, rh = h * (0.6 + hash(x + i) * 0.5), lean = (hash(i * 3 + x) - 0.5) * 14;
    c.strokeStyle = '#1d4a40'; c.lineWidth = 2; c.beginPath(); c.moveTo(rx, gy); c.quadraticCurveTo(rx + lean * 0.3, gy - rh * 0.6, rx + lean, gy - rh); c.stroke();
    mossGlow(c, rx + lean, gy - rh, 10, hue, 0.2 + 0.6 * g); c.fillStyle = shade(hue, -0.3 + 0.4 * g); ell(c, rx + lean, gy - rh, 2.4, 4); c.fill();
  }
}
function mossRock(c, x, gy, w, h, col = '#4a4668', mossy = true) {
  const L = mossLit(), g = mossG();
  c.beginPath(); c.moveTo(x, gy); c.quadraticCurveTo(x - 6, gy - h * 0.7, x + w * 0.22, gy - h * 0.95); c.quadraticCurveTo(x + w * 0.5, gy - h * 1.12, x + w * 0.8, gy - h * 0.8); c.quadraticCurveTo(x + w + 6, gy - h * 0.45, x + w + 4, gy); c.closePath(); fs(c, col, 2.5);
  c.strokeStyle = 'rgba(10,6,24,.35)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x + w * 0.4, gy - h * 0.9); c.lineTo(x + w * 0.46, gy - h * 0.5); c.lineTo(x + w * 0.38, gy - h * 0.2); c.stroke();
  c.strokeStyle = 'rgba(190,200,255,.25)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + w * 0.55, gy - h * 1.05); c.quadraticCurveTo(x + w * 0.85, gy - h * 0.85, x + w + 2, gy - h * 0.4); c.stroke();
  if (mossy) { c.fillStyle = L ? '#2f8a6e' : '#215a52'; ell(c, x + w * 0.38, gy - h * 0.98, w * 0.3, h * 0.13); c.fill(); c.fillStyle = L ? '#56c79a' : '#317a66'; ell(c, x + w * 0.42, gy - h * 1.02, w * 0.18, h * 0.06); c.fill(); c.fillStyle = `rgba(110,255,220,${0.2 + 0.5 * g})`; circ(c, x + w * 0.3, gy - h * 1.0, 1.6); c.fill(); circ(c, x + w * 0.5, gy - h * 1.03, 1.3); c.fill(); }
}
// dim, misty tree giants standing between the sky and the playfield (world space, cached)
function mossFarTrunks(c, list, gy, top = -60) {
  const L = mossLit(), g = mossG();
  for (const [x, w] of list) {
    const col = L ? '#1c2452' : '#111838';
    c.fillStyle = col; c.beginPath(); c.moveTo(x - w * 0.5, top); c.lineTo(x - w * 0.55, gy - 60); c.quadraticCurveTo(x - w * 0.7, gy - 6, x - w * 1.6, gy + 4); c.lineTo(x + w * 1.6, gy + 4); c.quadraticCurveTo(x + w * 0.7, gy - 6, x + w * 0.55, gy - 60); c.lineTo(x + w * 0.5, top); c.closePath(); c.fill();
    c.strokeStyle = L ? 'rgba(170,200,255,.28)' : 'rgba(140,170,255,.18)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + w * 0.5, top); c.lineTo(x + w * 0.55, gy - 60); c.quadraticCurveTo(x + w * 0.7, gy - 6, x + w * 1.6, gy + 4); c.stroke();
    c.strokeStyle = 'rgba(0,0,0,.22)'; c.lineWidth = 2; for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(x + i * w * 0.25, top); c.lineTo(x + i * w * 0.28, gy - 40); c.stroke(); }
    for (let i = 0; i < 4; i++) { const yy = top + 60 + i * ((gy - top) / 4), xx = x + (hash(x + i) - 0.5) * w * 0.6; c.fillStyle = `rgba(110,255,220,${0.08 + 0.35 * g})`; ell(c, xx, yy, 5 + hash(i) * 5, 2.5); c.fill(); }
    c.fillStyle = vgrad(c, gy - 160, gy, ['rgba(60,90,150,0)', L ? 'rgba(70,130,170,.35)' : 'rgba(50,70,130,.35)']); c.fillRect(x - w * 1.7, gy - 160, w * 3.4, 164);
  }
}
// a carved lantern post; its lamp wakes when the Hollow is lit
function mossLampPost(c, x, gy, h = 130) {
  const L = mossLit();
  c.beginPath(); c.moveTo(x - 7, gy); c.quadraticCurveTo(x - 3, gy - h * 0.5, x - 6, gy - h); c.lineTo(x + 5, gy - h); c.quadraticCurveTo(x + 2, gy - h * 0.5, x + 8, gy); c.closePath(); fs(c, '#4a3a5a', 2.5);
  c.strokeStyle = 'rgba(10,6,24,.4)'; c.lineWidth = 1.2; for (let y = gy - h + 14; y < gy; y += 22) { c.beginPath(); c.moveTo(x - 5, y); c.lineTo(x + 5, y + 4); c.stroke(); }
  c.strokeStyle = '#24543f'; c.lineWidth = 2.5; c.beginPath(); for (let y = gy; y > gy - h * 0.8; y -= 8) c.lineTo(x + Math.sin(y * 0.15) * 8, y); c.stroke();
  c.fillStyle = '#2f7a5e'; for (let y = gy - 10; y > gy - h * 0.8; y -= 18) { ell(c, x + Math.sin(y * 0.15) * 8 + 4, y, 5, 2.5, 0.5); c.fill(); }
  c.beginPath(); c.moveTo(x, gy - h); c.quadraticCurveTo(x + 22, gy - h - 6, x + 26, gy - h + 10); c.lineWidth = 5; c.strokeStyle = '#4a3a5a'; c.stroke();
  const lx = x + 26, ly = gy - h + 12;
  if (L) mossGlow(c, lx, ly + 16, 60, '#fff1b0', 0.7);
  c.beginPath(); c.moveTo(lx - 12, ly + 6); c.lineTo(lx - 9, ly + 30); c.lineTo(lx + 9, ly + 30); c.lineTo(lx + 12, ly + 6); c.closePath(); fs(c, L ? '#fff1b0' : '#343a5a', 2.5);
  c.strokeStyle = '#2a2440'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(lx, ly + 6); c.lineTo(lx, ly + 30); c.stroke();
  c.beginPath(); c.moveTo(lx - 15, ly + 7); c.quadraticCurveTo(lx, ly - 6, lx + 15, ly + 7); c.closePath(); fs(c, '#5a4a6a', 2);
  rr(c, lx - 10, ly + 29, 20, 5, 2); fs(c, '#5a4a6a', 1.5);
  if (!L) { c.strokeStyle = 'rgba(200,220,255,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(lx - 4, ly + 10); c.lineTo(lx + 1, ly + 18); c.lineTo(lx - 2, ly + 26); c.stroke(); }
}
function mossCrate(c, x, gy, s, col = '#8a5a3a') {
  rr(c, x, gy - s, s, s, 3); fs(c, col, 2.5);
  c.strokeStyle = shade(col, -0.35); c.lineWidth = 1.5; for (let i = 1; i < 3; i++) { c.beginPath(); c.moveTo(x + 2, gy - s + i * s / 3); c.lineTo(x + s - 2, gy - s + i * s / 3); c.stroke(); }
  c.strokeStyle = shade(col, -0.45); c.lineWidth = 3; c.beginPath(); c.moveTo(x + 4, gy - 4); c.lineTo(x + s - 4, gy - s + 4); c.stroke();
  c.fillStyle = '#9aa0b8'; for (const [dx, dy] of [[4, 4], [s - 7, 4], [4, s - 7], [s - 7, s - 7]]) { c.fillRect(x + dx, gy - s + dy, 3, 3); }
}
function mossBarrel(c, x, gy, col = '#7a4a30') {
  rr(c, x, gy - 46, 36, 46, 10); fs(c, col, 2.5);
  c.strokeStyle = shade(col, -0.3); c.lineWidth = 1.2; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(x + i * 9, gy - 44); c.quadraticCurveTo(x + i * 9 + (i - 2) * 2, gy - 23, x + i * 9, gy - 2); c.stroke(); }
  c.fillStyle = '#5a5a72'; c.fillRect(x + 1, gy - 38, 34, 4); c.fillRect(x + 1, gy - 12, 34, 4);
  c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(x + 2, gy - 37, 34, 1.2);
}
function mossHut(c, x, gy, w, h, wall, roof, o = {}) {
  const g = mossG(), L = mossLit(), warm = 0.3 + 0.7 * g;
  // stilts + base beam
  rr(c, x - 6, gy - 10, w + 12, 12, 4); fs(c, '#5a3e2c', 2.5);
  // walls: planks with grain, knots and pegs
  rr(c, x, gy - h, w, h - 6, 18); fs(c, wall, 3);
  c.save(); rr(c, x, gy - h, w, h - 6, 18); c.clip();
  for (let xx = x, i = 0; xx < x + w; xx += 16, i++) {
    c.fillStyle = i % 2 ? 'rgba(255,240,220,.05)' : 'rgba(20,10,30,.08)'; c.fillRect(xx, gy - h, 16, h);
    c.strokeStyle = shade(wall, -0.28); c.lineWidth = 2; c.beginPath(); c.moveTo(xx, gy - h); c.lineTo(xx + 1, gy); c.stroke();
    c.strokeStyle = shade(wall, -0.12); c.lineWidth = 1; c.beginPath(); for (let y = gy - h; y < gy; y += 18) c.lineTo(xx + 8 + Math.sin(y * 0.05 + i) * 2.5, y); c.stroke();
    if (hash(i + x) > 0.7) { const ky = gy - h * (0.2 + hash(i * 3 + x) * 0.6); ell(c, xx + 8, ky, 2.5, 4); c.fillStyle = shade(wall, -0.35); c.fill(); }
    c.fillStyle = shade(wall, -0.4); circ(c, xx + 8, gy - h + 14, 1.3); c.fill(); circ(c, xx + 8, gy - 18, 1.3); c.fill();
  }
  // shadow under the eaves + moonlight on the right edge
  c.fillStyle = vgrad(c, gy - h, gy - h + 46, ['rgba(10,4,26,.55)', 'rgba(10,4,26,0)']); c.fillRect(x, gy - h, w, 46);
  const lg = c.createLinearGradient(x, 0, x + w, 0); lg.addColorStop(0, 'rgba(10,4,26,.3)'); lg.addColorStop(0.4, 'rgba(10,4,26,0)'); lg.addColorStop(0.9, 'rgba(180,200,255,0)'); lg.addColorStop(1, 'rgba(180,200,255,.16)'); c.fillStyle = lg; c.fillRect(x, gy - h, w, h);
  c.restore();
  // round windows: warm light, curtains, a flower box
  const wy = gy - h * 0.56;
  for (const wx of o.wins || [x + w * 0.3]) {
    mossGlow(c, wx, wy, 58, '#ffc870', 0.35 * warm);
    circ(c, wx, wy, 17); fs(c, '#6a4a32', 2.5);
    circ(c, wx, wy, 13); c.fillStyle = warm > 0.5 ? '#ffd98a' : mossMix('#ffd98a', [90, 60, 50], 1 - warm * 1.4); c.fill();
    c.fillStyle = warm > 0.5 ? 'rgba(220,120,90,.55)' : 'rgba(60,30,40,.5)'; c.beginPath(); c.moveTo(wx - 13, wy - 4); c.quadraticCurveTo(wx - 8, wy - 2, wx - 6, wy + 12); c.lineTo(wx - 12, wy + 8); c.closePath(); c.fill(); c.beginPath(); c.moveTo(wx + 13, wy - 4); c.quadraticCurveTo(wx + 8, wy - 2, wx + 6, wy + 12); c.lineTo(wx + 12, wy + 8); c.closePath(); c.fill();
    c.strokeStyle = '#4a3020'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(wx - 13, wy); c.lineTo(wx + 13, wy); c.moveTo(wx, wy - 13); c.lineTo(wx, wy + 13); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.35)'; ell(c, wx - 5, wy - 6, 3, 2, -0.6); c.fill();
    rr(c, wx - 20, wy + 16, 40, 9, 3); fs(c, '#7a5238', 2);
    for (let k = 0; k < 5; k++) { const fx = wx - 15 + k * 7.5, col = ['#ff8fb8', '#ffd25a', '#9b7bff', '#ff8fb8', '#62c6c9'][k]; c.fillStyle = '#2f7a5e'; ell(c, fx, wy + 15, 4, 2.5); c.fill(); circ(c, fx, wy + 12, 2.6); c.fillStyle = col; c.fill(); }
  }
  // door: arched planks, hinges, a lamp beside it, a mat
  if (o.door !== false) {
    const dx = o.doorX ?? x + w * 0.62, dc = o.doorCol || '#6a3e2a';
    c.beginPath(); c.moveTo(dx - 22, gy - 6); c.lineTo(dx - 22, gy - 50); c.arc(dx, gy - 50, 22, Math.PI, 0); c.lineTo(dx + 22, gy - 6); c.closePath(); fs(c, '#4a3020', 2.5);
    c.beginPath(); c.moveTo(dx - 18, gy - 6); c.lineTo(dx - 18, gy - 50); c.arc(dx, gy - 50, 18, Math.PI, 0); c.lineTo(dx + 18, gy - 6); c.closePath(); fs(c, dc, 2.5);
    c.strokeStyle = shade(dc, -0.3); c.lineWidth = 1.5; for (const k of [-9, 0, 9]) { c.beginPath(); c.moveTo(dx + k, gy - 6); c.lineTo(dx + k, gy - 64 + Math.abs(k) * 0.6); c.stroke(); }
    c.fillStyle = '#3a3350'; for (const yy of [gy - 22, gy - 48]) { rr(c, dx - 18, yy, 16, 4, 1.5); c.fill(); }
    circ(c, dx + 11, gy - 30, 2.8); fs(c, '#ffd25a', 1.2);
    rr(c, dx - 20, gy - 8, 40, 5, 2); fs(c, '#a04a4a', 1.5);
    const lx = dx + 30; c.strokeStyle = '#3a3350'; c.lineWidth = 2; c.beginPath(); c.moveTo(dx + 22, gy - 62); c.lineTo(lx, gy - 62); c.lineTo(lx, gy - 56); c.stroke();
    mossGlow(c, lx, gy - 48, 30, '#ffc870', 0.45 * warm); rr(c, lx - 5, gy - 56, 10, 13, 3); fs(c, warm > 0.5 ? '#ffe7a0' : '#7a6a5a', 1.5);
  }
  // leaf-thatch roof: four tiers of pointed leaves, veins, moss and a sprout on top
  const cx = x + w / 2;
  for (let i = 0; i < 4; i++) {
    const ry = gy - h - 6 - i * 17, rw = w / 2 + 28 - i * 15, col = i % 2 ? roof : shade(roof, 0.1);
    c.beginPath(); c.moveTo(cx - rw, ry + 14); c.quadraticCurveTo(cx, ry - 34, cx + rw, ry + 14);
    const n = Math.max(6, Math.round(rw / 11));
    for (let k = 0; k <= n; k++) { const px = cx + rw - (2 * rw * k) / n; c.lineTo(px + rw / n * 0.5, ry + 22 + (k % 2 ? 2 : 0)); c.lineTo(px, ry + 14); }
    c.closePath(); fs(c, col, 2.5);
    c.strokeStyle = shade(col, -0.3); c.lineWidth = 1.2;
    for (let k = 1; k < n; k++) { const px = cx + rw - (2 * rw * k) / n; c.beginPath(); c.moveTo(px, ry + 20); c.lineTo(px + (px - cx) * 0.06, ry + 6 - Math.cos((px - cx) / rw) * 10); c.stroke(); }
    c.strokeStyle = shade(col, 0.25); c.lineWidth = 2; c.beginPath(); c.moveTo(cx + rw * 0.2, ry - 8); c.quadraticCurveTo(cx + rw * 0.6, ry - 2, cx + rw * 0.92, ry + 12); c.stroke();
  }
  c.strokeStyle = '#2f6a46'; c.lineWidth = 3; c.beginPath(); c.moveTo(cx, gy - h - 60); c.quadraticCurveTo(cx + 4, gy - h - 76, cx + 14, gy - h - 78); c.stroke();
  c.beginPath(); c.moveTo(cx + 14, gy - h - 78); c.quadraticCurveTo(cx + 22, gy - h - 92, cx + 32, gy - h - 82); c.quadraticCurveTo(cx + 22, gy - h - 78, cx + 14, gy - h - 78); fs(c, '#4fb06a', 1.5);
  c.fillStyle = L ? '#3f9e7e' : '#2a6a5a'; for (let k = 0; k < 6; k++) { ell(c, cx - w * 0.4 + k * w * 0.16, gy - h + 10 + hash(k + x) * 4, 10, 4); c.fill(); }
  c.fillStyle = `rgba(110,255,220,${0.2 + 0.6 * g})`; for (let k = 0; k < 8; k++) { circ(c, cx - w * 0.45 + hash(k * 3 + x) * w * 0.9, gy - h - 4 - hash(k + x) * 50, 1.5); c.fill(); }
  mossCurtain(c, x - 18, gy - h + 12, 26, 30, x); mossCurtain(c, x + w - 10, gy - h + 12, 26, 40, x + 1);
  if (o.label) {
    c.font = '800 15px Sniglet, Nunito, sans-serif'; const tw = c.measureText(o.label).width + 26;
    c.strokeStyle = '#3a3350'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(cx - tw / 2 + 10, gy - h + 12); c.lineTo(cx - tw / 2 + 14, gy - h - 4); c.moveTo(cx + tw / 2 - 10, gy - h + 12); c.lineTo(cx + tw / 2 - 14, gy - h - 4); c.stroke();
    rr(c, cx - tw / 2, gy - h - 6, tw, 28, 6); fs(c, '#e8c890', 2.5);
    c.strokeStyle = 'rgba(120,80,40,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(cx - tw / 2 + 6, gy - h + 1); c.lineTo(cx + tw / 2 - 6, gy - h + 1); c.moveTo(cx - tw / 2 + 6, gy - h + 16); c.lineTo(cx + tw / 2 - 6, gy - h + 16); c.stroke();
    c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.label, cx, gy - h + 8);
  }
}
function mossPaperLantern(c, x, y, col = '#ff8fb8', ph = 0) {
  const g = mossG(), sw = Math.sin(T * 1.3 + ph) * 0.08;
  c.save(); c.translate(x, y); c.rotate(sw);
  c.beginPath(); c.moveTo(0, -30); c.lineTo(0, 0); c.lineWidth = 1.5; c.strokeStyle = '#1a1428'; c.stroke();
  mossGlow(c, 0, 14, 52, col, 0.15 + 0.6 * g);
  ell(c, 0, 14, 12, 15); fs(c, g > 0.5 ? shade(col, 0.45) : shade(col, -0.45 + 0.6 * g), 2);
  c.strokeStyle = 'rgba(34,28,53,.35)'; c.lineWidth = 1; for (const k of [-6, 0, 6]) { c.beginPath(); c.moveTo(k, 0); c.quadraticCurveTo(k * 1.7, 14, k, 28); c.stroke(); }
  c.fillStyle = `rgba(255,255,240,${0.15 + 0.6 * g})`; ell(c, -3, 9, 3, 6); c.fill();
  rr(c, -6, -2, 12, 4, 1); fs(c, '#3a3350', 1.5); rr(c, -6, 27, 12, 4, 1); fs(c, '#3a3350', 1.5);
  c.strokeStyle = shade(col, -0.2); c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, 31); c.lineTo(Math.sin(T * 2 + ph) * 2, 40); c.stroke();
  c.restore();
}
// cache a static platform's art as a sprite (moving platforms draw live)
function mossPlatSpr(c, p, padX, padT, hgt, draw) {
  if (p.move || p.crumble) { draw(c, p.x, p.y); return; }
  const e = mossSpr('plat:' + scene.id + ':' + p.x + ',' + p.y, mossKey(), p.w + padX * 2, hgt, (cc) => draw(cc, padX, padT), 2);
  c.drawImage(e.cv, p.x - padX, p.y - padT, e.w, e.h);
}
function mossLogArt(c, x, y, w) {
  const g = mossG(), L = mossLit();
  rr(c, x, y, w, 28, 14); fs(c, '#5a3e34', 2.5);
  c.save(); rr(c, x, y, w, 28, 14); c.clip();
  c.strokeStyle = 'rgba(20,8,20,.4)'; c.lineWidth = 1.5; for (let k = 0; k < 4; k++) { c.beginPath(); for (let xx = x + 6; xx < x + w - 14; xx += 14) c.lineTo(xx, y + 7 + k * 5.5 + Math.sin(xx * 0.08 + k) * 1.5); c.stroke(); }
  c.strokeStyle = 'rgba(255,220,200,.1)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x + 10, y + 5); c.lineTo(x + w - 20, y + 5); c.stroke();
  c.fillStyle = 'rgba(10,4,20,.3)'; c.fillRect(x, y + 20, w, 8);
  c.restore();
  ell(c, x + w - 10, y + 14, 10, 13); fs(c, '#c9a06a', 2); c.strokeStyle = '#8a6a44'; c.lineWidth = 1.2; for (const r of [3, 6, 9]) { ell(c, x + w - 10, y + 14, r * 0.75, r); c.stroke(); }
  c.beginPath(); c.moveTo(x + w - 10, y + 14); c.lineTo(x + w - 4, y + 4); c.strokeStyle = '#5a3e34'; c.lineWidth = 1.5; c.stroke();
  c.beginPath(); c.moveTo(x + 4, y + 4); c.lineTo(x - 4, y + 8); c.lineTo(x + 2, y + 13); c.lineTo(x - 5, y + 18); c.lineTo(x + 4, y + 25); c.fillStyle = '#4a3028'; c.fill();
  for (let xx = x + 8; xx < x + w - 18; xx += 16) { c.fillStyle = L ? '#2f8a6e' : '#215a52'; ell(c, xx, y + 1, 11, 5); c.fill(); c.fillStyle = L ? '#56c79a' : '#347e68'; ell(c, xx + 2, y - 1, 6, 2.2); c.fill(); }
  c.strokeStyle = L ? '#2f8a6e' : '#215a52'; c.lineWidth = 1.4; for (let xx = x + 16; xx < x + w - 20; xx += 22) { c.beginPath(); c.moveTo(xx, y + 4); c.lineTo(xx + 1, y + 14 + hash(xx) * 14); c.stroke(); }
  mossGlowShroom(c, x + w * 0.28, y + 1, 0.22, MOSS_TEAL, g); mossGlowShroom(c, x + w * 0.34, y + 1, 0.14, MOSS_TEAL, g, 0.3);
  c.fillStyle = `rgba(110,255,220,${0.2 + 0.6 * g})`; for (let xx = x + 20; xx < x + w - 10; xx += 28) { circ(c, xx, y - 2, 1.6); c.fill(); }
}
function mossLogDraw(c, x, y, w) {
  const p = scene && scene.plats && scene.plats.find((q) => q.x === x && q.y === y);
  if (p) mossPlatSpr(c, p, 14, 26, 70, (cc, ox, oy) => mossLogArt(cc, ox, oy, w)); else mossLogArt(c, x, y, w);
}
function mossBranchArt(c, x, y, w) {
  const g = mossG(), L = mossLit();
  c.beginPath(); c.moveTo(x - 10, y + 2); c.quadraticCurveTo(x + w / 2, y - 3, x + w + 10, y + 3); c.lineTo(x + w + 14, y + 12); c.quadraticCurveTo(x + w / 2, y + 22, x - 12, y + 16); c.closePath(); fs(c, '#5e4436', 2.5);
  c.strokeStyle = 'rgba(20,8,20,.35)'; c.lineWidth = 1.4; for (let k = 0; k < 2; k++) { c.beginPath(); for (let xx = x - 4; xx < x + w + 8; xx += 12) c.lineTo(xx, y + 7 + k * 5 + Math.sin(xx * 0.1 + k * 2) * 1.2); c.stroke(); }
  c.strokeStyle = '#5e4436'; c.lineWidth = 4; c.beginPath(); c.moveTo(x + w + 6, y + 6); c.quadraticCurveTo(x + w + 24, y - 2, x + w + 30, y - 16); c.stroke();
  for (const [lx, ly, r] of [[x + w + 30, y - 18, 0.4], [x + w + 22, y - 10, -0.4], [x - 14, y + 4, 2.6]]) { c.save(); c.translate(lx, ly); c.rotate(r); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(8, -7, 18, 0); c.quadraticCurveTo(8, 5, 0, 0); fs(c, L ? '#3fa86a' : '#2a6a4a', 1.5); c.restore(); }
  for (let xx = x + 6; xx < x + w; xx += 18) { c.fillStyle = L ? '#2f8a6e' : '#215a52'; ell(c, xx, y + 1, 11, 4.5); c.fill(); c.fillStyle = L ? '#56c79a' : '#347e68'; ell(c, xx + 2, y - 1, 6, 2); c.fill(); }
  c.fillStyle = `rgba(110,255,220,${0.2 + 0.6 * g})`; for (let xx = x + 16; xx < x + w; xx += 30) { circ(c, xx, y - 2, 1.8); c.fill(); }
}
function mossBranchDraw(c, p) {
  mossPlatSpr(c, p, 30, 30, 70, (cc, ox, oy) => mossBranchArt(cc, ox, oy, p.w));
  mossVine(c, p.x + p.w * 0.7, p.y + 14, 40 + (p.x % 30), p.x);
}
function mossRockArt(c, x, y, w) {
  const g = mossG(), L = mossLit(), cave = scene && scene.ground === 'cave';
  const body = cave ? '#3e3466' : '#55507a';
  c.beginPath(); c.moveTo(x - 4, y + 2);
  for (let k = 0; k <= 6; k++) { const xx = x + (w * k) / 6; c.lineTo(xx, y + 18 + hash(x + k) * 22 + (k > 0 && k < 6 ? 14 : 0)); }
  c.lineTo(x + w + 4, y + 2); c.closePath(); fs(c, body, 3);
  c.strokeStyle = 'rgba(10,6,24,.35)'; c.lineWidth = 1.5; for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(x + w * k / 4, y + 6); c.lineTo(x + w * k / 4 + 6, y + 24 + hash(k + x) * 10); c.stroke(); }
  c.strokeStyle = 'rgba(0,0,0,.2)'; c.lineWidth = 1; for (let k = 0; k < 2; k++) { c.beginPath(); c.moveTo(x + 2, y + 12 + k * 8); c.lineTo(x + w - 2, y + 14 + k * 8); c.stroke(); }
  rr(c, x - 4, y - 2, w + 8, 10, 5); fs(c, cave ? '#54487e' : '#6f6a92', 2.5);
  c.fillStyle = 'rgba(220,225,255,.18)'; c.fillRect(x + 2, y - 1, w - 4, 2);
  if (cave) { for (let xx = x + 10; xx < x + w - 6; xx += 24) mossGlow(c, xx + hash(xx) * 6, y, 10, MOSS_GLOWS[(xx / 24 | 0) % 6], 0.15 + 0.4 * g); c.fillStyle = 'rgba(160,140,220,.5)'; for (let xx = x + 8; xx < x + w; xx += 18) { circ(c, xx, y + 1, 1.5); c.fill(); } }
  else {
    for (let xx = x + 6; xx < x + w - 4; xx += 18) { c.fillStyle = L ? '#2f8a6e' : '#215a52'; ell(c, xx + hash(xx) * 6, y - 1, 10, 4); c.fill(); c.fillStyle = L ? '#56c79a' : '#347e68'; ell(c, xx + hash(xx) * 6 + 2, y - 2.5, 5, 1.6); c.fill(); }
    c.strokeStyle = L ? '#2f8a6e' : '#215a52'; c.lineWidth = 1.3; for (let xx = x + 10; xx < x + w; xx += 26) { c.beginPath(); c.moveTo(xx, y + 6); c.lineTo(xx + 1, y + 16 + hash(xx) * 12); c.stroke(); }
    c.fillStyle = `rgba(110,255,220,${0.2 + 0.55 * g})`; for (let xx = x + 14; xx < x + w; xx += 30) { circ(c, xx, y - 3, 1.7); c.fill(); }
  }
}
function mossRockDraw(c, p) { mossPlatSpr(c, p, 10, 10, 70, (cc, ox, oy) => mossRockArt(cc, ox, oy, p.w)); }
function mossCapDraw(c, p) {
  const col = p.col || '#ff8fd0', x = p.x, y = p.y, w = p.w, g = mossG();
  const stemH = p.stem ?? 90, cx = x + w / 2;
  // stem with rings, a skirt and a soft side light
  c.beginPath(); c.moveTo(cx - 8, y + 6); c.quadraticCurveTo(cx - 11, y + stemH * 0.5, cx - 10, y + 6 + stemH); c.lineTo(cx + 10, y + 6 + stemH); c.quadraticCurveTo(cx + 11, y + stemH * 0.5, cx + 8, y + 6); c.closePath(); fs(c, mossLit() ? '#9a90c0' : '#7a6ea0', 2.5);
  c.fillStyle = hexA(col, 0.35); c.fillRect(cx + 3, y + 10, 3, stemH - 10);
  c.strokeStyle = 'rgba(80,60,120,.22)'; c.lineWidth = 1.2; for (let yy = y + 24; yy < y + stemH; yy += 26) { c.beginPath(); c.moveTo(cx - 9, yy); c.quadraticCurveTo(cx, yy + 3, cx + 9, yy); c.stroke(); }
  if (stemH > 120) { c.beginPath(); c.moveTo(cx - 9, y + 30); c.quadraticCurveTo(cx, y + 26, cx + 9, y + 30); c.lineTo(cx + 13, y + 40); c.quadraticCurveTo(cx, y + 36, cx - 13, y + 40); c.closePath(); fs(c, '#d6cfe6', 1.5); }
  mossGlow(c, cx, y, w * 0.9, col, 0.2 + 0.45 * g);
  // gills underneath
  c.beginPath(); c.ellipse(cx, y + 11, w / 2 + 4, 6, 0, 0, Math.PI); c.fillStyle = shade(col, -0.55); c.fill();
  c.strokeStyle = hexA(col, 0.5); c.lineWidth = 1; for (let k = -6; k <= 6; k++) { c.beginPath(); c.moveTo(cx + k * 2, y + 11); c.lineTo(cx + k * (w / 13), y + 15 - Math.abs(k) * 0.4); c.stroke(); }
  c.beginPath(); c.moveTo(x - 6, y + 12); c.quadraticCurveTo(cx, y - (p.bounce ? 34 : 24), x + w + 6, y + 12); c.quadraticCurveTo(cx, y + 4, x - 6, y + 12); fs(c, col, 2.5);
  c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + w * 0.12, y + 2); c.quadraticCurveTo(cx - w * 0.1, y - (p.bounce ? 20 : 14), cx + w * 0.15, y - (p.bounce ? 19 : 13)); c.stroke();
  for (let k = 0; k < (p.bounce ? 5 : 4); k++) { const sx = x + w * (0.16 + k * (p.bounce ? 0.17 : 0.22)), sy = y - 4 - Math.sin(k * 1.7) * 6; mossGlow(c, sx, sy, 8, '#ffffff', 0.25 + 0.3 * g); circ(c, sx, sy, p.bounce ? 5 : 3.5); c.fillStyle = p.bounce ? '#fff' : 'rgba(255,255,255,.6)'; c.fill(); }
  if (p.bounce) { c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.5; for (let k = 0; k < 2; k++) { const a = (T * 2 + k * 0.5) % 1; c.globalAlpha = 1 - a; c.beginPath(); c.ellipse(cx, y - 8, w * 0.3 + a * 10, 4 + a * 3, 0, Math.PI, 0); c.stroke(); } c.globalAlpha = 1; }
  if (p.crumble) { c.strokeStyle = INK; c.lineWidth = 1.8; c.beginPath(); c.moveTo(x + w * 0.4, y - 8); c.lineTo(x + w * 0.46, y + 2); c.lineTo(x + w * 0.4, y + 9); c.moveTo(x + w * 0.66, y - 6); c.lineTo(x + w * 0.6, y + 6); c.stroke(); }
}
function mossLilyDraw(c, p) {
  const cx = p.x + p.w / 2;
  c.fillStyle = 'rgba(160,220,255,.16)'; ell(c, cx, p.y + 13, p.w / 2 + 14, 6); c.fill();
  c.strokeStyle = `rgba(190,235,255,${0.18 + 0.12 * Math.sin(T * 2 + p.x)})`; c.lineWidth = 1.2; ell(c, cx, p.y + 13, p.w / 2 + 18 + Math.sin(T * 1.5 + p.x) * 3, 7); c.stroke();
  mossPlatSpr(c, p, 14, 22, 50, (cc, ox, oy) => mossLilyArt(cc, ox, oy, p));
  if (p.crumble && p.ct > 0) { c.fillStyle = 'rgba(160,220,255,.6)'; ell(c, cx, p.y + 8, p.w / 3 * (p.ct / p.crumble), 4); c.fill(); }
}
function mossLilyArt(c, x, y, p) {
  const w = p.w, g = mossG(), cx = x + w / 2;
  c.beginPath(); c.ellipse(cx, y + 6, w / 2 + 4, 11, 0, 0.25, TAU - 0.05); c.lineTo(cx, y + 6); c.closePath(); fs(c, p.crumble ? '#8ab05a' : '#3fa86a', 2.5);
  c.beginPath(); c.ellipse(cx, y + 6, w / 2 - 6, 7, 0, 0.3, TAU - 0.1); c.lineTo(cx, y + 6); c.closePath(); c.fillStyle = p.crumble ? 'rgba(200,230,150,.25)' : 'rgba(140,240,170,.22)'; c.fill();
  c.strokeStyle = 'rgba(20,60,40,.5)'; c.lineWidth = 1.3; for (let k = -3; k <= 3; k++) { c.beginPath(); c.moveTo(cx, y + 6); c.lineTo(cx + k * w * 0.15, y + (k % 2 ? -1 : 14)); c.stroke(); }
  c.fillStyle = 'rgba(220,255,255,.7)'; circ(c, cx - w * 0.2, y + 3, 1.6); c.fill(); circ(c, cx + w * 0.12, y + 8, 1.2); c.fill();
  if (p.flower) {
    const fx = x + w * 0.3; mossGlow(c, fx, y - 2, 26, MOSS_PINK, 0.2 + 0.5 * g);
    for (let k = 0; k < 8; k++) { c.save(); c.translate(fx, y); c.rotate(k * TAU / 8 + 0.2); ell(c, 0, -7, 3.5, 8); c.fillStyle = k % 2 ? '#ffc0e0' : '#ffd8ec'; c.fill(); c.lineWidth = 1.2; c.strokeStyle = '#8a4a6a'; c.stroke(); c.restore(); }
    for (let k = 0; k < 5; k++) { c.save(); c.translate(fx, y - 2); c.rotate(k * TAU / 5); ell(c, 0, -4, 2.5, 5); c.fillStyle = '#fff0f8'; c.fill(); c.restore(); }
    circ(c, fx, y - 2, 2.6); fs(c, '#ffd25a', 1);
  }
}
function mossStoneArt(c, x, y, w) {
  const g = mossG(), L = mossLit();
  rr(c, x, y, w, 24, 4); fs(c, '#77739a', 2.5);
  c.strokeStyle = 'rgba(20,10,30,.35)'; c.lineWidth = 1.5; for (let xx = x + 30; xx < x + w; xx += 34) { c.beginPath(); c.moveTo(xx, y + 2); c.lineTo(xx + (hash(xx) - 0.5) * 4, y + 22); c.stroke(); }
  c.fillStyle = 'rgba(230,230,255,.16)'; c.fillRect(x + 3, y + 2, w - 6, 3);
  c.strokeStyle = 'rgba(20,10,30,.25)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x + 4, y + 16); c.lineTo(x + w - 4, y + 16); c.stroke();
  for (let xx = x + 17; xx < x + w - 10; xx += 34) { c.fillStyle = 'rgba(20,10,30,.25)'; circ(c, xx, y + 10, 3); c.fill(); }
  for (let xx = x + 6; xx < x + w - 4; xx += 20) { c.fillStyle = L ? '#2f8a6e' : '#215a52'; ell(c, xx + hash(xx) * 8, y + 1, 8, 3.2); c.fill(); c.fillStyle = L ? '#56c79a' : '#347e68'; ell(c, xx + hash(xx) * 8 + 2, y - 0.5, 4, 1.4); c.fill(); }
  c.strokeStyle = L ? '#2f8a6e' : '#215a52'; c.lineWidth = 1.3; for (let xx = x + 12; xx < x + w; xx += 40) { c.beginPath(); c.moveTo(xx, y + 4); c.lineTo(xx + 1, y + 16 + hash(xx) * 12); c.stroke(); }
  c.fillStyle = `rgba(110,255,220,${0.15 + 0.5 * g})`; ell(c, x + w * 0.5, y + 1, 6, 2); c.fill();
}
function mossStoneDraw(c, p) { mossPlatSpr(c, p, 6, 8, 60, (cc, ox, oy) => mossStoneArt(cc, ox, oy, p.w)); }
function mossGlyph(c, id, x, y, r, col) {
  c.save(); c.translate(x, y); c.lineWidth = Math.max(1.5, r * 0.16); c.strokeStyle = col; c.fillStyle = col;
  switch (id) {
    case 0: circ(c, 0, 0, r * 0.7); c.stroke(); break; // new moon
    case 1: c.beginPath(); c.arc(0, 0, r * 0.75, Math.PI * 0.35, Math.PI * 1.65); c.arc(r * 0.35, 0, r * 0.55, Math.PI * 1.45, Math.PI * 0.55, true); c.closePath(); c.fill(); break; // crescent
    case 2: c.beginPath(); c.arc(0, 0, r * 0.75, Math.PI * 0.5, Math.PI * 1.5); c.closePath(); c.fill(); circ(c, 0, 0, r * 0.75); c.stroke(); break; // half
    case 3: circ(c, 0, 0, r * 0.78); c.fill(); circ(c, 0, 0, r * 1.02); c.lineWidth = Math.max(1, r * 0.08); c.stroke(); break; // full
    case 4: star(c, 0, 0, r * 0.85, r * 0.36); c.fill(); break; // star
    case 5: c.beginPath(); c.moveTo(0, r * 0.85); c.quadraticCurveTo(-r * 0.9, 0, 0, -r * 0.85); c.quadraticCurveTo(r * 0.9, 0, 0, r * 0.85); c.fill(); c.beginPath(); c.moveTo(0, r * 0.85); c.lineTo(0, -r * 0.5); c.strokeStyle = col === INK ? '#efe6cc' : 'rgba(34,28,53,.6)'; c.lineWidth = Math.max(1, r * 0.08); c.stroke(); break; // leaf
    case 6: c.beginPath(); c.moveTo(-r * 0.9, 0); c.quadraticCurveTo(0, -r * 0.8, r * 0.9, 0); c.quadraticCurveTo(0, r * 0.8, -r * 0.9, 0); c.stroke(); circ(c, 0, 0, r * 0.25); c.fill(); break; // eye
    case 7: c.beginPath(); for (let k = 0; k < 2; k++) { const yy = -r * 0.25 + k * r * 0.5; c.moveTo(-r * 0.85, yy); c.quadraticCurveTo(-r * 0.42, yy - r * 0.35, 0, yy); c.quadraticCurveTo(r * 0.42, yy + r * 0.35, r * 0.85, yy); } c.stroke(); break; // wave
  }
  c.restore();
}
const MOSS_GLYPH_NAMES = ['dark moon', 'thin moon', 'half moon', 'round moon', 'star', 'leaf', 'eye', 'water'];

// ---------- creatures ----------
function mossDrawMoonfly(c, t, k = 0, s = 1) {
  c.save(); c.scale(s, s); c.translate(0, Math.sin(t * 5 + k) * 3);
  const g = 0.7 + Math.sin(t * 4 + k) * 0.3;
  mossGlow(c, 6, 5, 44, '#e6ffa0', 0.9 * g); mossGlow(c, 7, 5, 16, '#ffffff', 0.5 * g);
  const wf = Math.sin(t * 34 + k) * 0.5;
  c.save(); c.rotate(-0.5 + wf); ell(c, -2, -13, 6, 11); fs(c, 'rgba(225,242,255,.85)', 1.5); c.restore();
  c.save(); c.rotate(0.4 - wf); ell(c, 4, -13, 6, 11); fs(c, 'rgba(225,242,255,.85)', 1.5); c.restore();
  ell(c, 7, 5, 10, 9, 0.3); fs(c, '#f4ff9e', 2);
  c.strokeStyle = 'rgba(160,190,60,.5)'; c.lineWidth = 1.2; for (const k of [4, 9]) { c.beginPath(); c.arc(k, 5, 8, -1.1, 1.1); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,.8)'; ell(c, 4, 1, 3, 2); c.fill();
  circ(c, -6, -2, 7.5); fs(c, '#3a3560', 2);
  circ(c, -8.5, -3, 2.6); c.fillStyle = '#fff'; c.fill(); circ(c, -8.5, -2.6, 1.2); c.fillStyle = INK; c.fill();
  c.beginPath(); c.moveTo(-8, -8); c.quadraticCurveTo(-12, -18, -16, -16); c.moveTo(-5, -9); c.quadraticCurveTo(-6, -20, -2, -20); c.lineWidth = 1.5; c.strokeStyle = INK; c.stroke();
  c.restore();
}
function mossDrawGloomble(c, t, o = {}) {
  c.save(); const s = o.s || 1; c.scale(s, s);
  const fl = o.float ? Math.sin(t * 2.4) * 6 : 0;
  if (o.float) {
    for (let i = 0; i < 5; i++) { const x0 = -28 + i * 14; c.beginPath(); c.moveTo(x0, -16 + fl); c.quadraticCurveTo(x0 + Math.sin(t * 3 + i) * 10, 14 + fl, x0 + Math.sin(t * 2 + i) * 16, 34 + (i % 2) * 12); c.lineWidth = 10 - i; c.strokeStyle = 'rgba(40,24,84,.55)'; c.stroke(); }
  } else { c.fillStyle = 'rgba(10,6,26,.35)'; ell(c, 0, 0, 36, 6); c.fill(); }
  c.translate(0, fl + (o.scared ? 6 : 0));
  if (o.scared) c.scale(1.05, 0.9);
  // ears
  for (const k of [-1, 1]) {
    c.save(); c.translate(k * 20, -74); c.rotate(k * (0.45 + Math.sin(t * 1.8 + k) * 0.08) + (o.scared ? k * 0.9 : 0) + (o.happy ? -k * 0.25 : 0));
    c.beginPath(); c.moveTo(-9, 2); c.quadraticCurveTo(-14, -36, 0, -54); c.quadraticCurveTo(14, -36, 9, 2); c.closePath(); fs(c, '#2e2256', 3);
    c.beginPath(); c.moveTo(-4, -6); c.quadraticCurveTo(-7, -30, 0, -44); c.quadraticCurveTo(7, -30, 4, -6); c.closePath(); c.fillStyle = '#8f74e8'; c.fill();
    c.restore();
  }
  // fuzzy body
  c.beginPath();
  for (let i = 0; i <= 32; i++) { const a = i / 32 * TAU, r = (i % 2 ? 40 : 47) + Math.sin(t * 3 + i) * 1.5; c.lineTo(Math.cos(a) * r, -44 + Math.sin(a) * r * 0.95); }
  c.closePath(); fs(c, '#2a1f4c', 3);
  c.fillStyle = '#3e3070'; ell(c, -10, -62, 16, 10, -0.4); c.fill();
  c.strokeStyle = 'rgba(160,130,255,.35)'; c.lineWidth = 1.5; for (let i = 0; i < 9; i++) { const a = -2.6 + i * 0.28, r = 44; c.beginPath(); c.moveTo(Math.cos(a) * (r - 6), -44 + Math.sin(a) * (r - 6) * 0.95); c.lineTo(Math.cos(a) * r, -44 + Math.sin(a) * r * 0.95); c.stroke(); }
  ell(c, 0, -28, 22, 15); c.fillStyle = '#3a2d66'; c.fill();
  if (!o.float) for (const k of [-1, 1]) { ell(c, k * 17, -4, 11, 6); fs(c, '#2a1f4c', 2.5); }
  // arms
  for (const k of [-1, 1]) {
    c.save(); c.translate(k * 36, -36);
    const ar = o.scared ? -k * 1.9 : o.angry ? -k * 0.9 + Math.sin(t * 9) * 0.2 : k * 0.4 + Math.sin(t * 2 + k) * 0.1;
    c.rotate(ar); ell(c, k * 8, 6, 8, 13); fs(c, '#2a1f4c', 2.5); c.restore();
  }
  // face
  if (o.goggles) {
    c.beginPath(); c.moveTo(-46, -54); c.quadraticCurveTo(0, -70, 46, -54); c.lineWidth = 4; c.strokeStyle = '#e8f0ff'; c.stroke();
    for (const k of [-1, 1]) { circ(c, k * 16, -52, 15); fs(c, '#1c1638', 3); circ(c, k * 16, -52, 15); c.lineWidth = 3; c.strokeStyle = '#c9d6ea'; c.stroke(); c.fillStyle = 'rgba(190,170,255,.55)'; ell(c, k * 16 - 5, -58, 4, 5); c.fill(); }
    c.beginPath(); c.arc(0, -30, 9, 0.2, Math.PI - 0.2); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  } else if (o.scared) {
    for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 26, -56); c.lineTo(k * 10, -50); c.lineTo(k * 26, -46); c.lineWidth = 3; c.strokeStyle = '#fff4b0'; c.stroke(); c.fillStyle = 'rgba(160,220,255,.85)'; ell(c, k * 22, -40 + ((t * 30) % 14), 2.5, 4); c.fill(); }
    c.beginPath(); c.arc(0, -26, 7, Math.PI + 0.3, -0.3); c.lineWidth = 2.5; c.strokeStyle = '#fff4b0'; c.stroke();
  } else {
    const blink = (t % 4.3) < 0.12;
    for (const k of [-1, 1]) {
      const rg = c.createRadialGradient(k * 16, -54, 2, k * 16, -54, 26); rg.addColorStop(0, 'rgba(255,244,170,.35)'); rg.addColorStop(1, 'rgba(255,244,170,0)'); c.fillStyle = rg; circ(c, k * 16, -54, 26); c.fill();
      ell(c, k * 16, -54, 14, blink ? 1.5 : 16); fs(c, '#fff4b0', 2.5);
      if (!blink) { const px = (o.lookX || 0) * 3; circ(c, k * 16 + px, -51, o.angry ? 2.4 : 3.6); c.fillStyle = INK; c.fill(); c.fillStyle = '#fff'; circ(c, k * 16 + px - 1.2, -52.5, 1.1); c.fill(); }
      if (o.angry) { c.beginPath(); c.moveTo(k * 30, -76); c.lineTo(k * 6, -68); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(); }
    }
    c.beginPath();
    if (o.angry) { c.moveTo(-10, -26); for (let i = 0; i < 4; i++) c.lineTo(-10 + i * 7 + 3.5, -26 + (i % 2 ? 0 : 4)); }
    else if (o.happy) c.arc(0, -30, 9, 0.2, Math.PI - 0.2);
    else c.arc(0, -22, 7, Math.PI + 0.4, -0.4);
    c.lineWidth = 2.5; c.strokeStyle = '#fff4b0'; c.stroke();
  }
  circ(c, 0, -36, 3.5); fs(c, '#ff9ed0', 1.5);
  c.restore();
}
function mossDrawMoonmoth(c, t, s = 1) {
  c.save(); c.scale(s, s);
  const fl = Math.sin(t * 3) * 0.22;
  const rg = c.createRadialGradient(0, 0, 0, 0, 0, 220); rg.addColorStop(0, 'rgba(225,240,255,.55)'); rg.addColorStop(1, 'rgba(225,240,255,0)'); c.fillStyle = rg; circ(c, 0, 0, 220); c.fill();
  for (const k of [-1, 1]) {
    c.save(); c.scale(k, 1); c.rotate(-fl);
    c.beginPath(); c.moveTo(0, -8); c.bezierCurveTo(50, -110, 160, -120, 150, -30); c.bezierCurveTo(146, 0, 60, 10, 0, 4); fs(c, '#dfe9ff', 3);
    c.fillStyle = 'rgba(140,160,230,.35)'; c.beginPath(); c.moveTo(10, -6); c.bezierCurveTo(50, -80, 130, -90, 132, -34); c.bezierCurveTo(110, -20, 50, -6, 10, -6); c.fill();
    c.beginPath(); c.arc(92, -54, 18, 0, TAU); fs(c, '#fff8d8', 2.5); c.beginPath(); c.arc(98, -54, 14, Math.PI * 0.6, Math.PI * 1.4, true); c.arc(104, -54, 11, Math.PI * 1.35, Math.PI * 0.65); c.closePath(); c.fillStyle = '#8a9cff'; c.fill();
    c.beginPath(); c.moveTo(0, 6); c.bezierCurveTo(50, 16, 96, 70, 56, 92); c.bezierCurveTo(30, 100, 8, 50, 0, 14); fs(c, '#c8d8ff', 3);
    c.beginPath(); c.moveTo(56, 92); c.quadraticCurveTo(70, 120, 60, 140); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); circ(c, 60, 142, 6); fs(c, '#fff8d8', 2);
    for (let i = 0; i < 4; i++) { c.fillStyle = 'rgba(255,255,255,.8)'; star(c, 40 + i * 26, -20 - (i % 2) * 22, 4, 1.5); c.fill(); }
    c.restore();
  }
  ell(c, 0, 18, 13, 40); fs(c, '#fbf6e8', 3);
  c.strokeStyle = 'rgba(34,28,53,.25)'; c.lineWidth = 2; for (let y = 6; y < 52; y += 9) { c.beginPath(); c.moveTo(-11, y); c.quadraticCurveTo(0, y + 4, 11, y); c.stroke(); }
  circ(c, 0, -26, 15); fs(c, '#fbf6e8', 3);
  for (const k of [-1, 1]) {
    circ(c, k * 6, -28, 4); c.fillStyle = INK; c.fill(); c.fillStyle = '#fff'; circ(c, k * 6 - 1, -29.5, 1.4); c.fill();
    c.beginPath(); c.moveTo(k * 6, -40); c.quadraticCurveTo(k * 26, -84, k * 40, -78); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    for (let i = 0; i < 6; i++) { const u = i / 6, ax = k * (6 + 30 * u), ay = -40 - 40 * Math.sin(u * 1.6); c.beginPath(); c.moveTo(ax, ay); c.lineTo(ax + k * 7, ay - 6); c.lineWidth = 1.5; c.stroke(); }
  }
  c.beginPath(); c.arc(0, -20, 5, 0.3, Math.PI - 0.3); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
  c.restore();
}
function mossDrawFrog(c, t, col, o = {}) {
  c.save(); const s = o.s || 1; c.scale(s, s);
  const sing = o.sing || 0, hop = o.hop ? Math.abs(Math.sin(t * 6)) * 6 : 0;
  c.fillStyle = 'rgba(10,6,26,.3)'; ell(c, 0, 0, 24, 5); c.fill();
  c.translate(0, -hop);
  for (const k of [-1, 1]) { ell(c, k * 17, -8, 11, 8); fs(c, shade(col, -0.15)); }
  ell(c, 0, -20, 23, 18); fs(c, col);
  ell(c, 0, -14, 15, 10); c.fillStyle = shade(col, 0.45); c.fill();
  c.fillStyle = shade(col, -0.25); for (const [sx, sy, r] of [[-14, -28, 3], [12, -30, 2.4], [-18, -18, 2], [17, -20, 2.6]]) { circ(c, sx, sy, r); c.fill(); }
  c.fillStyle = 'rgba(255,140,170,.45)'; ell(c, -14, -24, 4, 2.4); c.fill(); ell(c, 14, -24, 4, 2.4); c.fill();
  if (sing > 0) { circ(c, 0, -10, 5 + sing * 11); fs(c, '#ffb0d0', 2); }
  for (const k of [-1, 1]) {
    circ(c, k * 11, -36, 9); fs(c, col);
    circ(c, k * 11, -37, 6); fs(c, '#fff', 1.5);
    if (o.closed) { c.beginPath(); c.arc(k * 11, -36, 4, 0.2, Math.PI - 0.2); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); }
    else { c.fillStyle = INK; ell(c, k * 11 + 1, -37, 2, 3.4); c.fill(); c.fillStyle = '#fff'; circ(c, k * 11 + 0.2, -38.6, 0.9); c.fill(); }
    if (o.specs) { circ(c, k * 11, -37, 8); c.lineWidth = 2.5; c.strokeStyle = '#3a3350'; c.stroke(); c.fillStyle = 'rgba(200,235,255,.35)'; c.fill(); }
  }
  if (o.specs) { c.beginPath(); c.moveTo(-3, -38); c.quadraticCurveTo(0, -42, 3, -38); c.lineWidth = 2; c.strokeStyle = '#3a3350'; c.stroke(); }
  c.beginPath(); if (sing > 0.2) { ell(c, 0, -25, 6, 3 + sing * 3); fs(c, '#7a2a3a', 2); } else { c.arc(0, -27, 9, 0.25, Math.PI - 0.25); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); }
  for (const k of [-1, 1]) { ell(c, k * 10, -2, 6, 3); fs(c, shade(col, -0.1), 1.5); }
  if (o.bow) { c.beginPath(); c.moveTo(0, -17); c.lineTo(-8, -21); c.lineTo(-8, -13); c.closePath(); c.moveTo(0, -17); c.lineTo(8, -21); c.lineTo(8, -13); c.closePath(); fs(c, o.bow, 1.5); }
  c.restore();
}
function mossDrawMaestro(c, t, o = {}) {
  c.fillStyle = 'rgba(10,6,26,.3)'; ell(c, 0, 0, 34, 6); c.fill();
  const bob = Math.sin(t * 2) * 1.5;
  c.save(); c.translate(0, bob);
  for (const k of [-1, 1]) { ell(c, k * 24, -10, 14, 10); fs(c, '#6a7a3a'); }
  // tailcoat
  c.beginPath(); c.moveTo(-30, -30); c.lineTo(-36, 0); c.lineTo(-14, -6); c.lineTo(0, -40); c.closePath(); fs(c, '#2a2440');
  ell(c, 0, -32, 32, 28); fs(c, '#7d8a44');
  ell(c, 0, -24, 20, 14); c.fillStyle = '#d9d79a'; c.fill();
  c.fillStyle = '#5d6a2c'; for (let i = 0; i < 9; i++) { circ(c, -22 + hash(i) * 44, -50 + hash(i + 4) * 30, 2.5 + hash(i + 2) * 2); c.fill(); }
  for (const k of [-1, 1]) { circ(c, k * 15, -58, 11); fs(c, '#7d8a44'); circ(c, k * 15, -59, 7); fs(c, '#ffe38a', 1.5); c.fillStyle = INK; ell(c, k * 15, -59, 1.8, 4.5); c.fill(); c.beginPath(); c.moveTo(k * 24, -72); c.lineTo(k * 8, o.angry ? -66 : -70); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); }
  c.beginPath(); c.arc(0, -42, 14, 0.2, Math.PI - 0.2); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  c.beginPath(); c.moveTo(0, -30); c.lineTo(-10, -36); c.lineTo(-10, -24); c.closePath(); c.moveTo(0, -30); c.lineTo(10, -36); c.lineTo(10, -24); c.closePath(); fs(c, '#e8524a', 2);
  // baton arm
  const ba = Math.sin(t * (o.conduct ? 7 : 1.5)) * (o.conduct ? 0.7 : 0.15) - 0.5;
  c.save(); c.translate(26, -36); c.rotate(ba); ell(c, 8, 0, 10, 5); fs(c, '#7d8a44', 2); c.beginPath(); c.moveTo(16, 0); c.lineTo(46, -6); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); c.lineWidth = 1.6; c.strokeStyle = '#fff'; c.stroke(); c.restore();
  // little top hat
  rr(c, -12, -94, 24, 20, 3); fs(c, '#2a2440'); rr(c, -18, -76, 36, 5, 2); fs(c, '#2a2440'); c.fillStyle = '#e8524a'; c.fillRect(-11, -80, 22, 4);
  c.restore();
}
function mossDrawAuntie(c, t, o = {}) {
  const sw = Math.sin(t * 1.2) * 3;
  c.beginPath(); c.moveTo(0, -560); c.lineTo(sw, -86); c.lineWidth = 1.5; c.strokeStyle = 'rgba(230,230,255,.8)'; c.stroke();
  c.save(); c.translate(sw, -50);
  for (const k of [-1, 1]) for (let i = 0; i < 4; i++) {
    const a = -0.9 + i * 0.5, kn = Math.sin(t * 2 + i) * 4;
    c.beginPath(); c.moveTo(k * 18, 0); c.quadraticCurveTo(k * (40 + i * 4), -22 + i * 12 + kn, k * (52 + i * 2), 12 + i * 10); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3.5; c.strokeStyle = '#7a4a9a'; c.stroke(); void a;
    circ(c, k * (52 + i * 2), 12 + i * 10, 3); fs(c, '#ff8fb8', 1.5);
  }
  ell(c, 0, 8, 30, 28); fs(c, '#7a4a9a', 3);
  c.fillStyle = '#9a6aba'; for (let i = 0; i < 3; i++) { ell(c, 0, -4 + i * 12, 22 - i * 4, 3); c.fill(); }
  // shawl
  c.beginPath(); c.moveTo(-28, -12); c.quadraticCurveTo(0, 6, 28, -12); c.lineTo(0, 26); c.closePath(); fs(c, '#ff8fb8', 2.5);
  c.fillStyle = '#fff3d6'; for (let i = 0; i < 5; i++) { circ(c, -18 + i * 9, -6 + Math.abs(i - 2) * -2 + 4, 2); c.fill(); }
  // head
  circ(c, 0, -28, 20); fs(c, '#8a5aaa', 3);
  for (let i = 0; i < 5; i++) { circ(c, -14 + i * 7, -46 + Math.abs(i - 2), 6); fs(c, '#e8e8f0', 2); }
  const scared = o.scared;
  for (const k of [-1, 1]) {
    circ(c, k * 8, -28, scared ? 6 : 4.5); fs(c, '#fff', 1.5); c.fillStyle = INK; circ(c, k * 8, -27, scared ? 1.8 : 2.2); c.fill(); c.fillStyle = '#fff'; circ(c, k * 8 - 0.8, -28, 0.8); c.fill();
    circ(c, k * 8, -28, 7.5); c.lineWidth = 2; c.strokeStyle = '#c9a24a'; c.stroke();
    c.fillStyle = INK; circ(c, k * 15, -20, 1.6); c.fill(); circ(c, k * 3, -38, 1.6); c.fill();
  }
  c.beginPath(); if (scared) { circ(c, 0, -15, 3.5); } else c.arc(0, -18, 5, 0.3, Math.PI - 0.3); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
  // knitting
  c.save(); c.translate(0, 34); c.rotate(Math.sin(t * 6) * 0.1); c.beginPath(); c.moveTo(-16, -8); c.lineTo(10, 10); c.moveTo(16, -8); c.lineTo(-10, 10); c.lineWidth = 2.5; c.strokeStyle = '#c9a24a'; c.stroke(); rr(c, -12, 2, 24, 12, 4); fs(c, '#62c6c9', 2); c.restore();
  c.restore();
}
function mossDrawShellby(c, t, o = {}) {
  c.fillStyle = 'rgba(10,6,26,.3)'; ell(c, 0, 0, 46, 7); c.fill();
  const nod = o.sleepy ? Math.sin(t * 1.2) * 3 : 0;
  for (const k of [-1, 1]) { ell(c, k * 30, -8, 12, 9); fs(c, '#8ab07a'); }
  c.beginPath(); c.moveTo(-50, -12); c.quadraticCurveTo(-46, -78, 0, -80); c.quadraticCurveTo(46, -78, 50, -12); c.closePath(); fs(c, '#5a7a4a', 3);
  c.save(); c.clip(); c.strokeStyle = '#3e5a34'; c.lineWidth = 3;
  for (const [x, y] of [[-24, -50], [0, -62], [24, -50], [-12, -28], [14, -28]]) { c.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; c.lineTo(x + Math.cos(a) * 13, y + Math.sin(a) * 11); } c.closePath(); c.stroke(); }
  c.fillStyle = `rgba(94,230,208,${0.25 + 0.5 * mossG()})`; ell(c, -10, -74, 20, 6); c.fill(); ell(c, 22, -66, 10, 4); c.fill();
  c.restore();
  rr(c, -52, -16, 104, 10, 5); fs(c, '#c9b07a', 2.5);
  c.save(); c.translate(48, -30 + nod);
  ell(c, 14, 0, 20, 16); fs(c, '#8ab07a', 3);
  if (o.specs) { for (const k of [6, 22]) { circ(c, k, -4, 7); c.lineWidth = 2.5; c.strokeStyle = '#3a3350'; c.stroke(); c.fillStyle = 'rgba(200,235,255,.35)'; c.fill(); circ(c, k, -4, 2.2); c.fillStyle = INK; c.fill(); } }
  else for (const k of [6, 22]) { c.beginPath(); c.moveTo(k - 5, -4); c.lineTo(k + 5, -4); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke(); }
  c.beginPath(); c.arc(18, 6, 6, 0.3, Math.PI - 0.6); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
  c.fillStyle = '#e8e8f0'; ell(c, 20, 13, 7, 4); c.fill();
  rr(c, -2, -26, 34, 10, 4); fs(c, '#2a3350', 2); rr(c, 2, -34, 24, 10, 3); fs(c, '#2a3350', 2); c.fillStyle = '#ffd25a'; circ(c, 14, -29, 3); c.fill();
  c.restore();
}
function mossDrawPillowpuff(c, t, o = {}) {
  const b = Math.abs(Math.sin(t * 3)) * 10;
  c.fillStyle = 'rgba(10,6,26,.3)'; ell(c, 0, 0, 22 - b * 0.5, 5); c.fill();
  c.save(); c.translate(0, -b);
  rr(c, -16, -40, 32, 40, 14); fs(c, '#f4ecd8', 3);
  for (const k of [-1, 1]) { c.fillStyle = INK; c.beginPath(); c.arc(k * 7, -24, 3.5, Math.PI + 0.3, -0.3); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); c.fillStyle = 'rgba(255,143,184,.6)'; ell(c, k * 11, -16, 4, 2.5); c.fill(); }
  c.beginPath(); c.arc(0, -14, 4, 0.2, Math.PI - 0.2); c.lineWidth = 2; c.stroke();
  for (const k of [-1, 1]) { ell(c, k * 18, -14, 5, 7, k * 0.5); fs(c, '#f4ecd8', 2); }
  const g = mossG(); const rg = c.createRadialGradient(0, -48, 0, 0, -48, 60); rg.addColorStop(0, `rgba(255,143,208,${0.2 + 0.4 * g})`); rg.addColorStop(1, 'rgba(255,143,208,0)'); c.fillStyle = rg; circ(c, 0, -48, 60); c.fill();
  c.beginPath(); c.moveTo(-34, -36); c.quadraticCurveTo(-30, -76, 0, -76); c.quadraticCurveTo(30, -76, 34, -36); c.quadraticCurveTo(0, -46, -34, -36); fs(c, '#ff8fd0', 3);
  c.fillStyle = '#fff'; circ(c, -14, -58, 5); c.fill(); circ(c, 8, -66, 4); c.fill(); circ(c, 20, -50, 4.5); c.fill();
  c.restore();
}
function mossGnarlBody(c, L, g) {
  // roots
  for (const k of [-1, 1]) for (let i = 0; i < 3; i++) {
    const ex = k * (120 + i * 50), ey = 4;
    c.beginPath(); c.moveTo(k * 40, -70 - i * 20); c.quadraticCurveTo(k * (70 + i * 30), -20, ex, ey); c.lineTo(ex - k * 22, ey); c.quadraticCurveTo(k * (50 + i * 15), -10, k * 20, -40 - i * 10); c.closePath(); fs(c, shade('#4a3a5a', -0.06 * i), 2.5);
  }
  c.beginPath(); c.moveTo(-160, 4); c.quadraticCurveTo(-90, -10, -80, -60); c.lineTo(-70, -330); c.lineTo(70, -330); c.lineTo(80, -60); c.quadraticCurveTo(90, -10, 170, 4); c.closePath(); fs(c, '#4a3a5a', 3);
  c.save(); c.clip();
  for (let i = -4; i <= 4; i++) {
    c.strokeStyle = 'rgba(10,6,24,.4)'; c.lineWidth = 3 + (i % 2); c.beginPath(); for (let y = -330; y < 4; y += 20) c.lineTo(i * 18 + Math.sin(y * 0.03 + i) * 6 + (y > -60 ? i * (y + 60) * 0.03 : 0), y); c.stroke();
    c.strokeStyle = 'rgba(200,180,255,.07)'; c.lineWidth = 1.5; c.beginPath(); for (let y = -330; y < 4; y += 20) c.lineTo(i * 18 + 5 + Math.sin(y * 0.03 + i) * 6, y); c.stroke();
  }
  // the smoother old face-plate of bark
  ell(c, 0, -190, 64, 92); c.fillStyle = 'rgba(120,100,150,.18)'; c.fill();
  const lg = c.createLinearGradient(-90, 0, 90, 0); lg.addColorStop(0, 'rgba(8,4,20,.45)'); lg.addColorStop(0.5, 'rgba(8,4,20,0)'); lg.addColorStop(0.92, 'rgba(170,190,255,0)'); lg.addColorStop(1, 'rgba(170,190,255,.22)'); c.fillStyle = lg; c.fillRect(-180, -340, 360, 350);
  for (let i = 0; i < 4; i++) { const yy = -300 + i * 70, xx = (i % 2 ? 40 : -44); c.fillStyle = L ? '#2a7a62' : '#1d4f4a'; ell(c, xx, yy, 22, 7); c.fill(); c.fillStyle = L ? '#4cb68c' : '#2f6e5e'; ell(c, xx + 4, yy - 3, 14, 3); c.fill(); }
  c.restore();
  // a hollow with an owl-shaped shadow
  ell(c, -40, -290, 12, 18); c.fillStyle = '#1a1028'; c.fill(); c.strokeStyle = '#5a4a6a'; c.lineWidth = 3; ell(c, -40, -290, 14, 20); c.stroke();
  // branches
  c.lineWidth = 22; c.strokeStyle = '#2a1e36'; c.beginPath(); c.moveTo(-40, -300); c.quadraticCurveTo(-120, -360, -180, -342); c.moveTo(40, -300); c.quadraticCurveTo(120, -380, 190, -352); c.moveTo(0, -320); c.quadraticCurveTo(10, -380, -10, -420); c.stroke();
  c.lineWidth = 15; c.strokeStyle = '#4a3a5a'; c.stroke();
  // crown: back, mid and front leaf masses with moonlit rims
  const back = L ? ['#0e3a34', '#14483e', '#1f5e50'] : ['#0a2422', '#0f302c', '#163e38'], mid = L ? ['#17503f', '#22684f', '#36906a'] : ['#0f322c', '#164038', '#1f5446'], fr = L ? ['#1f6a50', '#2e8a62', '#4cbf86'] : ['#14403a', '#1c5246', '#28705a'];
  const rimc = L ? 'rgba(190,255,220,.4)' : 'rgba(150,210,255,.25)';
  for (let i = 0; i < 9; i++) { const a = i / 8 * Math.PI, x = Math.cos(a) * 200, y = -385 - Math.sin(a) * 95; mossClump(c, x, y, 66, back, i * 1.3, null, true); }
  for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * Math.PI, x = Math.cos(a) * 160, y = -395 - Math.sin(a) * 75; mossClump(c, x, y, 54, mid, i * 2.1 + 4, rimc, true); }
  for (let i = 0; i < 5; i++) { const a = (i + 0.5) / 5 * Math.PI, x = Math.cos(a) * 110, y = -380 - Math.sin(a) * 50; mossClump(c, x, y, 44, fr, i * 3.7 + 9, rimc, true); }
  for (let i = 0; i < 40; i++) { const x = (hash(i) - 0.5) * 400, y = -320 - hash(i + 5) * 190; mossGlow(c, x, y, 6, MOSS_GLOWS[i % 6], 0.2 + 0.6 * g); c.fillStyle = `rgba(200,255,235,${0.3 + 0.6 * g})`; circ(c, x, y, 1.6); c.fill(); }
  for (const [x, w, l] of [[-200, 50, 70], [-120, 40, 90], [130, 50, 80], [200, 40, 60]]) mossCurtain(c, x - w / 2, -330, w, l, x);
  // a bird nest and little glow fungi at the feet
  c.strokeStyle = '#8a6a44'; c.lineWidth = 2; for (let k = 0; k < 6; k++) { c.beginPath(); c.arc(150, -342, 12 - k, 0.1, Math.PI - 0.1); c.stroke(); }
  mossGlowShroom(c, -110, 0, 0.4, MOSS_TEAL, g); mossGlowShroom(c, -90, 0, 0.25, MOSS_TEAL, g, 0.2); mossGlowShroom(c, 120, 0, 0.32, MOSS_VIO, g, -0.1);
}
function mossDrawGnarl(c, t, o = {}) {
  const g = mossG(), L = mossLit();
  const sp = mossSpr('gnarl', 'g' + mossKey(), 640, 600, (cc) => { cc.translate(320, 560); mossGnarlBody(cc, L, g); }, 2);
  c.drawImage(sp.cv, -320, -560, 640, 600);
  // face
  const laugh = o.laugh || 0;
  for (const k of [-1, 1]) {
    ell(c, k * 30, -200, 18, laugh ? 5 : 15); fs(c, '#2a1f38', 3);
    if (!laugh) { mossGlow(c, k * 30 + 3, -198, 16, '#ffe38a', 0.6); circ(c, k * 30 + 3, -198, 5); c.fillStyle = '#ffe38a'; c.fill(); c.fillStyle = '#fff'; circ(c, k * 30 + 1, -201, 1.6); c.fill(); }
    c.beginPath(); c.moveTo(k * 56, -228 + (o.grump ? 6 : 0)); c.quadraticCurveTo(k * 32, -240, k * 10, o.grump ? -218 : -226); c.lineWidth = 9; c.strokeStyle = '#2a1f38'; c.stroke(); c.lineWidth = 5.5; c.strokeStyle = L ? '#8a9a7a' : '#6a5a7a'; c.stroke();
  }
  c.beginPath(); c.moveTo(-6, -190); c.quadraticCurveTo(0, -165, 10, -172); c.lineWidth = 5; c.strokeStyle = '#3a2a4a'; c.stroke();
  c.strokeStyle = 'rgba(20,10,30,.4)'; c.lineWidth = 2; for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 46, -186); c.quadraticCurveTo(k * 54, -176, k * 50, -164); c.stroke(); }
  c.beginPath();
  if (laugh) { c.moveTo(-36, -150); c.quadraticCurveTo(0, -100 - Math.sin(t * 20) * 6, 36, -150); c.quadraticCurveTo(0, -140, -36, -150); fs(c, '#2a1f38', 3); c.fillStyle = '#8a3a4a'; ell(c, 0, -128, 14, 6); c.fill(); }
  else { c.moveTo(-30, -140); c.quadraticCurveTo(0, o.grump ? -152 : -128, 30, -140); c.lineWidth = 5; c.strokeStyle = '#2a1f38'; c.stroke(); }
  // swaying moss beard
  for (let i = 0; i < 7; i++) { const bx = -42 + i * 14, len = 40 + Math.sin(i * 1.7) * 14; c.beginPath(); c.moveTo(bx - 8, -128); c.quadraticCurveTo(bx + Math.sin(T * 1.3 + i) * 5, -128 + len * 0.6, bx + Math.sin(T * 1.3 + i) * 7, -128 + len); c.quadraticCurveTo(bx + 6, -128 + len * 0.5, bx + 8, -128); c.closePath(); fs(c, i % 2 ? (L ? '#4fc48a' : '#2f7a5e') : (L ? '#5ee6a0' : '#3a8a6a'), 2); }
  for (let i = 0; i < 6; i++) { const x = -36 + i * 14, y = -100 + Math.sin(i * 2) * 10; mossGlow(c, x, y, 7, MOSS_TEAL, 0.3 + 0.6 * g); }
  if (laugh) for (const k of [-1, 1]) { const ty = -186 + ((t * 70 + (k > 0 ? 30 : 0)) % 90); mossGlow(c, k * 32, ty, 14, MOSS_AMB, 0.6); c.beginPath(); c.moveTo(k * 32, ty - 10); c.quadraticCurveTo(k * 40, ty + 4, k * 32, ty + 8); c.quadraticCurveTo(k * 24, ty + 4, k * 32, ty - 10); fs(c, '#f0a830', 2); }
}
function mossDrawSnail(c, t, o = {}) {
  const g = mossG(), st = Math.sin(t * 2) * 2;
  c.fillStyle = 'rgba(10,6,26,.3)'; ell(c, 0, 0, 30, 5); c.fill();
  c.beginPath(); c.moveTo(-30, 0); c.quadraticCurveTo(-34, -10, -20, -12); c.lineTo(22, -12); c.quadraticCurveTo(32, -14, 34, -34); c.quadraticCurveTo(40, -38, 42, -30); c.quadraticCurveTo(42, -6, 30, 0); c.closePath(); fs(c, '#c9b8e0', 2.5);
  for (const k of [0, 8]) { c.beginPath(); c.moveTo(34 + k * 0.3, -34); c.lineTo(32 + k, -52 + st); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); circ(c, 32 + k, -54 + st, 3); fs(c, '#c9b8e0', 1.5); }
  circ(c, 38, -28, 3); c.fillStyle = INK; c.fill(); circ(c, 38, -28, 6); c.lineWidth = 1.5; c.strokeStyle = '#c9a24a'; c.stroke();
  const rg = c.createRadialGradient(-4, -30, 0, -4, -30, 46); rg.addColorStop(0, `rgba(94,230,208,${0.25 + 0.4 * g})`); rg.addColorStop(1, 'rgba(94,230,208,0)'); c.fillStyle = rg; circ(c, -4, -30, 46); c.fill();
  circ(c, -4, -30, 22); fs(c, '#2f8a7a', 2.5);
  c.beginPath(); for (let a = 0; a < 12; a += 0.3) { const r = 20 - a * 1.5; c.lineTo(-4 + Math.cos(a) * r, -30 + Math.sin(a) * r); } c.lineWidth = 2.5; c.strokeStyle = `rgba(160,255,230,${0.5 + 0.5 * g})`; c.stroke();
}
function mossDrawWisp(c, t) {
  mossGlow(c, 0, 0, 40, '#5a2aa0', 0.5);
  for (let i = 0; i < 3; i++) { c.fillStyle = `rgba(40,24,84,${0.5 - i * 0.14})`; circ(c, -i * 9 * Math.sign(Math.cos(t)), 6 + i * 4, 14 - i * 3); c.fill(); }
  c.beginPath(); for (let i = 0; i <= 16; i++) { const a = i / 16 * TAU, r = (i % 2 ? 14 : 18) + Math.sin(t * 6 + i) * 2; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); fs(c, '#2a1f4c', 2.5);
  for (const k of [-1, 1]) { ell(c, k * 6, -3, 4, 5); c.fillStyle = '#fff4b0'; c.fill(); }
}
function mossDrawSpore(c, t) {
  const p = 1 + Math.sin(t * 5) * 0.08;
  c.save(); c.scale(p, 1 / p);
  const rg = c.createRadialGradient(0, 0, 0, 0, 0, 30); rg.addColorStop(0, 'rgba(255,170,230,.35)'); rg.addColorStop(1, 'rgba(255,170,230,0)'); c.fillStyle = rg; circ(c, 0, 0, 30); c.fill();
  c.beginPath(); for (let i = 0; i <= 20; i++) { const a = i / 20 * TAU, r = i % 2 ? 13 : 17; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); fs(c, '#d86ab0', 2.5);
  for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 8, -4); c.lineTo(k * 3, -2); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); }
  c.beginPath(); c.arc(0, 5, 4, Math.PI + 0.3, -0.3); c.stroke();
  c.restore();
}
function mossDrawGnats(c, t) {
  for (let i = 0; i < 7; i++) { const x = Math.sin(t * 7 + i * 2.1) * 14, y = Math.cos(t * 9 + i * 1.3) * 10; circ(c, x, y, 2.6); c.fillStyle = INK; c.fill(); c.fillStyle = 'rgba(255,255,255,.6)'; ell(c, x - 2, y - 3, 2, 1.2); c.fill(); }
}
function mossDrawGulp(c, t, up) {
  c.save(); c.rotate(up ? -0.25 : Math.PI + 0.25);
  c.beginPath(); c.moveTo(-26, 0); c.quadraticCurveTo(0, -24, 26, -6); c.lineTo(30, 6); c.quadraticCurveTo(0, 22, -26, 0); fs(c, '#4a6ab8', 2.5);
  c.beginPath(); c.moveTo(-26, 0); c.lineTo(-40, -12); c.lineTo(-38, 12); c.closePath(); fs(c, '#3a5aa0', 2.5);
  c.beginPath(); c.moveTo(30, 0); c.lineTo(14, 4); c.lineTo(30, 8); fs(c, '#ff8fb8', 2);
  circ(c, 14, -6, 5); fs(c, '#fff', 1.5); circ(c, 15, -6, 2.2); c.fillStyle = INK; c.fill();
  c.fillStyle = '#7f9ee8'; for (let i = 0; i < 3; i++) { circ(c, -10 + i * 8, 2, 2); c.fill(); }
  c.restore();
}
function mossDrawPrickle(c, t) {
  c.fillStyle = 'rgba(10,6,26,.3)'; ell(c, 0, 0, 22, 4); c.fill();
  const l = Math.sin(t * 12) * 2;
  for (const k of [-6, 6]) { c.beginPath(); c.moveTo(k, -6); c.lineTo(k + l, 0); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); }
  c.beginPath(); for (let i = 0; i <= 18; i++) { const a = Math.PI + i / 18 * Math.PI, r = i % 2 ? 18 : 26; c.lineTo(Math.cos(a) * r, -8 + Math.sin(a) * r); } c.closePath(); fs(c, '#6a3a5a', 2.5);
  ell(c, 14, -8, 9, 7); fs(c, '#c98a7a', 2); circ(c, 18, -10, 1.8); c.fillStyle = INK; c.fill(); circ(c, 23, -7, 2.2); fs(c, '#3a2030', 1);
  c.beginPath(); c.moveTo(14, -15); c.lineTo(20, -13); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
}
function mossDrawBlob(c, p) {
  c.save(); c.translate(p.x, p.y);
  const rg = c.createRadialGradient(0, 0, 0, 0, 0, 26); rg.addColorStop(0, 'rgba(60,30,120,.5)'); rg.addColorStop(1, 'rgba(60,30,120,0)'); c.fillStyle = rg; circ(c, 0, 0, 26); c.fill();
  c.beginPath(); for (let i = 0; i <= 14; i++) { const a = i / 14 * TAU, r = (i % 2 ? 10 : 14) + Math.sin(T * 10 + i) * 2; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); fs(c, '#2a1f4c', 2.5);
  c.fillStyle = '#fff4b0'; circ(c, -4, -2, 2); c.fill(); circ(c, 4, -2, 2); c.fill();
  c.restore();
}
function mossDrawLantern(c, x, y, s, state) {
  // state: 'cracked' | 'glass' | 'lit'
  c.save(); c.translate(x, y); c.scale(s, s);
  const lit = state === 'lit';
  if (lit) { const rg = c.createRadialGradient(0, 40, 10, 0, 40, 260); rg.addColorStop(0, 'rgba(255,248,200,.85)'); rg.addColorStop(0.4, 'rgba(200,255,220,.3)'); rg.addColorStop(1, 'rgba(200,255,220,0)'); c.fillStyle = rg; circ(c, 0, 40, 260); c.fill(); }
  c.beginPath(); c.moveTo(0, -40); c.lineTo(0, -8); c.lineWidth = 4; c.strokeStyle = INK; c.stroke();
  circ(c, 0, -46, 9); c.lineWidth = 5; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#c9a24a'; c.stroke();
  // cap: crescent roof
  c.beginPath(); c.moveTo(-44, 6); c.quadraticCurveTo(0, -30, 44, 6); c.closePath(); fs(c, '#c9a24a', 3);
  c.beginPath(); c.arc(0, -14, 9, Math.PI * 0.3, Math.PI * 1.7); c.arc(4, -14, 7, Math.PI * 1.6, Math.PI * 0.4, true); c.closePath(); fs(c, '#fff3b0', 1.5);
  // glass body (hex)
  c.beginPath(); c.moveTo(-34, 6); c.lineTo(-40, 50); c.lineTo(-30, 92); c.lineTo(30, 92); c.lineTo(40, 50); c.lineTo(34, 6); c.closePath();
  fs(c, lit ? 'rgba(255,250,210,.95)' : state === 'glass' ? 'rgba(200,230,255,.45)' : 'rgba(120,150,190,.35)', 3);
  c.strokeStyle = '#c9a24a'; c.lineWidth = 4; c.beginPath(); c.moveTo(-40, 50); c.lineTo(40, 50); c.moveTo(0, 6); c.lineTo(0, 92); c.stroke();
  if (state === 'cracked') { c.beginPath(); c.moveTo(-20, 8); c.lineTo(-12, 30); c.lineTo(-22, 44); c.lineTo(-8, 64); c.lineTo(-14, 90); c.moveTo(-12, 30); c.lineTo(4, 34); c.moveTo(-8, 64); c.lineTo(10, 70); c.lineWidth = 2.5; c.strokeStyle = '#eaf6ff'; c.stroke(); c.lineWidth = 1; c.strokeStyle = INK; c.stroke(); }
  if (state === 'glass') { c.strokeStyle = '#f0a830'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-20, 8); c.lineTo(-12, 30); c.lineTo(-22, 44); c.lineTo(-8, 64); c.lineTo(-14, 90); c.stroke(); }
  if (lit) for (let i = 0; i < 5; i++) { c.save(); c.translate(Math.sin(T * 1.7 + i * 1.3) * 20, 46 + Math.cos(T * 2.1 + i) * 30); c.scale(0.5, 0.5); mossDrawMoonfly(c, T, i, 1); c.restore(); }
  c.fillStyle = 'rgba(255,255,255,.45)'; rr(c, -30, 14, 6, 30, 3); c.fill();
  rr(c, -36, 90, 72, 12, 5); fs(c, '#c9a24a', 3);
  c.beginPath(); c.moveTo(-10, 102); c.lineTo(0, 116); c.lineTo(10, 102); fs(c, '#c9a24a', 2.5);
  c.restore();
}
function mossBerryPickup(key, x, y) {
  return { key, x, y, onGet() { toast(`Sparkberry! ${mossBerries()} of 3${F('moss_met_chef') ? ' for Chef Bramblebuns' : ''}`); sfx('get'); }, draw(c, t) {
    const rg = c.createRadialGradient(0, 0, 0, 0, 0, 26); rg.addColorStop(0, 'rgba(255,120,200,.5)'); rg.addColorStop(1, 'rgba(255,120,200,0)'); c.fillStyle = rg; circ(c, 0, 0, 26); c.fill();
    for (const [dx, dy] of [[-6, 2], [6, 2], [0, -6]]) { circ(c, dx, dy, 7); fs(c, '#ff5aa8', 2); c.fillStyle = '#fff'; circ(c, dx - 2, dy - 2, 1.8); c.fill(); }
    c.beginPath(); c.moveTo(0, -12); c.quadraticCurveTo(8, -22, 14, -16); c.quadraticCurveTo(6, -14, 0, -12); fs(c, '#4fb06a', 1.5);
    if (Math.sin(t * 4 + x) > 0.85) sparkleDraw(c, 12, -12);
  } };
}
function mossFlyPickup(where, x, y, lines, cond) {
  return { key: 'moss_ffp_' + where, x, y, cond, need: () => has('moss_jar'), needMsg: 'A Moon-firefly! It zips out of reach. You need something to catch it in.',
    onGet() {
      setF('moss_ff_' + where); sfx('magic'); burst(x, y, ['#f4ff9e', '#fff', '#b8ffd8'], 18);
      const n = mossFF(); if (n >= 5) badge('moss_wrangler');
      toast(`Moon-firefly caught! ${n} of 5 in your jar`, ITEMS.moss_jar);
      say([[null, `You hold out the jar and the Moon-firefly ${MOSS_FF_NAMES[where]} zips inside.`], ...lines,
        [null, n === 4 && !F('moss_rite') ? 'Four Moon-fireflies! Old Wick said to meet him in Foxfire Hollow, the root tunnel beside Grandmother Gnarl.' : n < 5 ? `${n} of 5 Moon-fireflies. The glowmoss around you brightens a little.` : 'All five Moon-fireflies! The jar blazes like a little moon. Now: the shadow-thorns on the rope bridge.']]);
    },
    draw: (c, t) => mossDrawMoonfly(c, t, x, 1.1) };
}
// a little helper so every moss scene picks the right music
function mossMusic(sc, boss) {
  Object.defineProperty(sc, 'music', { get() { if (boss && F('moss_boss_on') && !F('moss_boss_done')) return 'moss_boss'; return mossLit() ? 'moss_lit' : 'moss'; }, configurable: true });
}

// ============================================================
// SCENES — Lantern Landing
// ============================================================
function mossEyesInBush(c, x, y, near) {
  mossClump(c, x - 40, y - 30, 46, ['#040d16', '#08182a', '#0f2836'], 3, 'rgba(110,220,210,.25)');
  mossClump(c, x + 42, y - 28, 44, ['#040d16', '#08182a', '#0f2836'], 5, 'rgba(110,220,210,.25)');
  mossClump(c, x, y - 52, 52, ['#040d16', '#08182a', '#102a3a'], 9, 'rgba(140,230,220,.3)');
  c.fillStyle = '#040d16'; rr(c, x - 80, y - 30, 160, 40, 16); c.fill();
  if (near) return;
  mossGlow(c, x, y - 34, 40, '#fff4b0', 0.25);
  const blink = (T % 3.7) < 0.15;
  for (const k of [-1, 1]) { ell(c, x + k * 12, y - 34, 6, blink ? 1 : 7); c.fillStyle = '#fff4b0'; c.fill(); if (!blink) { circ(c, x + k * 12, y - 33, 1.8); c.fillStyle = INK; c.fill(); } }
}
SCENES.moss_landing = {
  id: 'moss_landing', island: 'moss', name: 'Lantern Landing', w: 1700, h: 540, ground: 'moss',
  grounds: [[0, 1700, 460]],
  exits: { right: { to: 'moss_village', spawn: { x: 60, y: 1320 } } },
  bg: mossSky,
  plats: [
    { x: 860, y: 384, w: 170, s: 'wood', draw: (c, p) => mossLogDraw(c, p.x, p.y, p.w) },
    { x: 1060, y: 270, w: 150, s: 'branch', draw: mossBranchDraw },
  ],
  back(c) {
    mossTiles(c, 'back' + mossKey(), 0, 0, 1700, 470, (cc) => {
      mossFarTrunks(cc, [[90, 34], [430, 26], [1010, 40], [1630, 30]], 460);
      mossCurtain(cc, 20, -20, 70, 150, 4); mossCurtain(cc, 960, -20, 80, 110, 5); mossCurtain(cc, 1560, -20, 90, 170, 6);
      mossTrunk(cc, 720, 460, -40, 70, '#2e2848');
      mossTrunk(cc, 1320, 460, -40, 96, '#352c50');
      mossCurtain(cc, 650, -10, 60, 130, 1); mossCurtain(cc, 1240, -10, 100, 170, 2); mossCurtain(cc, 1360, -10, 50, 90, 3);
      // the branch's support: a gnarled stake bound with vine
      cc.beginPath(); cc.moveTo(1040, 460); cc.quadraticCurveTo(1036, 370, 1044, 280); cc.lineTo(1056, 280); cc.quadraticCurveTo(1050, 370, 1056, 460); cc.closePath(); fs(cc, '#4a3a5a', 2.5);
      cc.strokeStyle = '#24543f'; cc.lineWidth = 2.5; cc.beginPath(); for (let y = 460; y > 290; y -= 7) cc.lineTo(1048 + Math.sin(y * 0.16) * 9, y); cc.stroke();
      // Kitefish mooring: post, rope and a little landing deck
      for (let i = 0; i < 6; i++) { rr(cc, 120 + i * 40, 452, 38, 10, 2); fs(cc, i % 2 ? '#7a5238' : '#8a5e40', 2); }
      cc.beginPath(); cc.moveTo(366, 460); cc.lineTo(368, 360); cc.lineTo(382, 360); cc.lineTo(384, 460); cc.closePath(); fs(cc, '#6a4a3a', 2.5); ell(cc, 375, 360, 9, 4); fs(cc, '#8a6a4a', 1.5);
      cc.strokeStyle = '#c9a26a'; cc.lineWidth = 3; for (let i = 0; i < 3; i++) { ell(cc, 375, 384 + i * 6, 11, 4); cc.stroke(); }
      cc.beginPath(); cc.moveTo(375, 384); cc.quadraticCurveTo(330, 420, 280, 404); cc.lineWidth = 2; cc.stroke();
      mossCrate(cc, 440, 460, 38, '#7a5238'); mossCrate(cc, 470, 460, 30, '#8a6040'); mossBarrel(cc, 420, 460); mossCrate(cc, 446, 422, 26, '#6a4a3a');
      mossRock(cc, 30, 460, 70, 34); mossRock(cc, 1150, 460, 46, 22, '#3e3a5e');
      mossBells(cc, 590, 460, 90, MOSS_PINK); mossBells(cc, 950, 460, 70, MOSS_BLUE); mossBells(cc, 1590, 460, 120, MOSS_VIO);
      mossReeds(cc, 820, 460, 6, MOSS_TEAL); mossReeds(cc, 1200, 460, 5, MOSS_LIME, 50); mossReeds(cc, 300, 460, 4, MOSS_VIO, 40);
      mossShrooms(cc, 520, 460, 1.1, '#5ee6d0'); mossShrooms(cc, 1240, 460, 0.9, '#9b7bff'); mossShrooms(cc, 1630, 460, 1.0, '#ff8fd0');
      mossFern(cc, 760, 462, 1.1); mossFern(cc, 1180, 462, 0.9, '#2a5a6a'); mossFern(cc, 40, 462, 1.2); mossFern(cc, 880, 462, 0.8, '#245a50');
      mossLampPost(cc, 1000, 460, 140);
      sign(cc, 1640, 460, 'Village →', '#c9a26a');
    });
    for (const [x, l, p] of [[680, 160, 0], [760, 120, 2], [1290, 200, 1], [1370, 140, 3], [1420, 90, 4]]) mossVine(c, x, 0, l, p);
    mossEyesInBush(c, 1530, 440, Math.abs(P.x - 1530) < 260 || F('moss_met_wick'));
  },
  mid(c) {
    mossTiles(c, 'gr' + mossKey(), 0, 430, 1700, 115, (cc, b0, b1) => mossGround(cc, 0, 1700, 460, 'moss', 640, b0, b1));
    mossGroundGlow(c, 0, 1700, 460); mossMotes(c, 0, 1700, 220, 460, 22);
  },
  front(c) {
    mossFern(c, 1440, 470, 2.1, '#163a3a'); mossFern(c, 1480, 474, 1.7, '#1d4a44');
    mossMist(c, 0, 1700, 470, 0.07);
  },
  fore: mossFore,
  fx(c) { mossFlies(c, 24); },
  actors: [
    { name: 'The Kitefish', x: 230, y: 420, w: 210, h: 200, hint: 'Fly the Kitefish', draw: (c, t) => drawKitefish(c, t, 0.95), talk() { openMap(true); } },
    { name: 'Tansy Glimmer', x: 640, y: 460, look: MOSS_LOOKS.tansy, voice: 1.4, use(id) {
      if (id === 'moss_sparkbert') {
        take('moss_sparkbert');
        say([['Tansy Glimmer', 'Is that… SPARKBERT?!', { mood: 'wow' }],
          [null, 'The tiny firefly zips out of the leaf and loops three times around Tansy’s head. Blink. Blink.'],
          ['Tansy Glimmer', 'Two blinks! He’s HAPPY! Oh, thank you, thank you, thank you!', { mood: 'happy' }],
          ['Tansy Glimmer', 'Here. My wrangling savings. It’s mostly buttons, but some of it is coins.'],
          () => { setF('moss_sparkbert_home'); addCoins(25, this.x, this.y - 110); toast('Side quest done: Sparkbert the runaway'); }]);
        return true;
      }
      if (id === 'moss_jar') { say([['Tansy Glimmer', 'Ooh, Old Wick’s jar! It smells like pickles. Fireflies LOVE pickles. Nobody knows why.']]); return true; }
      return false;
    }, talk() {
      if (!F('moss_met_tansy')) {
        say([
          ['Tansy Glimmer', 'Shh! SHHH! Oh… phew. You’re not a shadow. You’re a person! With a flying fish!', { mood: 'wow' }],
          ['Tansy Glimmer', 'I’m Tansy Glimmer, firefly wrangler. Apprentice firefly wrangler. Okay, I’ve wrangled one firefly. And he got away.'],
          { choices: [
            ['What’s going on here?', [['Tansy Glimmer', 'The Moon Lantern up on Moonwatch Summit just went dark. Without it, the whole Hollow is fading.', { mood: 'sad' }], ['Tansy Glimmer', 'And something’s been creeping around in the dark. Something with BIG eyes.']]],
            ['Who got away?', [['Tansy Glimmer', 'Sparkbert! My pet firefly. He’s teeny-tiny, and he blinks twice when he’s happy.'], ['Tansy Glimmer', 'When the lantern went out he got scared and zoomed off toward the spider caves.', { mood: 'sad' }]]],
            ['Nice goggles.', [['Tansy Glimmer', 'Thanks! They don’t do anything. I just like how they feel on my forehead.', { mood: 'happy' }]]],
          ] },
          ['Tansy Glimmer', 'You should talk to Old Wick, the Lanternkeeper. His workshop is at the very top of Hollowbough Village. Through the trees that way. Then up. Then up some more.'],
          ['Tansy Glimmer', 'Oh, and if you see a teeny firefly blinking sadly… that’s Sparkbert. Bring him home? Please?'],
          () => setF('moss_met_tansy'),
        ]);
        return;
      }
      if (has('moss_sparkbert')) { say([['Tansy Glimmer', 'Is that a leaf with a blinky thing in it? Is it?! Give it here! (Use it on me from your Backpack.)', { mood: 'wow' }]]); return; }
      if (mossLit()) { say([['Tansy Glimmer', rnd(['Look at the jungle! It’s brighter than my grandma’s teeth!', 'Sparkbert hasn’t stopped blinking since the lantern came back. Blink blink blink. He’s SO happy.', 'I’m going to be a full firefly wrangler someday. Maybe even a moth wrangler!'])]]); return; }
      say([['Tansy Glimmer', F('moss_sparkbert_home') ? rnd(['Sparkbert says thanks. Blink blink.', 'Me and Sparkbert are guarding the Kitefish. From… shadows. Or ducks.']) : rnd(['Old Wick’s workshop is at the top of the village. Climb the ladders and the branches!', 'Sparkbert, where ARE you? Probably in the spider caves. He loves anything spooky. He’s a terrible firefly.', 'If you hear something sniffling in the dark, don’t worry. Probably.'])]]);
    } },
  ],
  pickups: [
    { key: 'moss_l1', coin: 5, x: 910, y: 350 }, { key: 'moss_l2', coin: 5, x: 980, y: 350 },
    { key: 'moss_l3', coin: 5, x: 1110, y: 236 }, { key: 'moss_l4', coin: 5, x: 1170, y: 236 },
    { key: 'secret_moss_fern', coin: 20, secret: true, x: 1460, y: 425, hidden: true },
  ],
  zones: [{ x1: 470, x2: 600, once: 'tansy', enter: () => { if (!F('moss_met_tansy')) interact(SCENES.moss_landing.actors[1]); } }],
};

// ============================================================
// Hollowbough Village (treetop, vertical)
// ============================================================
function mossDeckArt(c, x, y, w, rail) {
  const g = mossG(), L = mossLit();
  // braces lashed with rope
  for (const bx of [x + 24, x + w - 24]) {
    const ex = bx + (bx < x + w / 2 ? 30 : -30);
    c.beginPath(); c.moveTo(bx, y + 14); c.lineTo(ex, y + 70); c.lineWidth = 8; c.strokeStyle = '#2a1a1e'; c.stroke(); c.lineWidth = 5; c.strokeStyle = '#7a5238'; c.stroke();
    c.strokeStyle = '#c9a26a'; c.lineWidth = 1.5; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(bx - 4, y + 16 + k * 3); c.lineTo(bx + 4, y + 19 + k * 3); c.stroke(); }
  }
  // joist under the planks
  rr(c, x + 6, y + 12, w - 12, 8, 3); fs(c, '#5a3a28', 2);
  // planks of slightly different tones, grain, knots, nails
  for (let xx = x, i = 0; xx < x + w; xx += 24, i++) {
    const pw = Math.min(24, x + w - xx), col = ['#a0703f', '#946538', '#aa7a48'][i % 3];
    rr(c, xx, y - (i % 2 ? 0.5 : 0), pw, 16, 2); fs(c, col, 2);
    c.strokeStyle = shade(col, -0.25); c.lineWidth = 1; c.beginPath(); c.moveTo(xx + 3, y + 5 + hash(i + x) * 3); c.quadraticCurveTo(xx + pw / 2, y + 3, xx + pw - 3, y + 6 + hash(i * 2 + x) * 3); c.stroke();
    c.fillStyle = 'rgba(255,240,210,.18)'; c.fillRect(xx + 2, y + 1, pw - 4, 1.5);
    c.fillStyle = '#3a3350'; circ(c, xx + 4, y + 11, 1.1); c.fill(); circ(c, xx + pw - 4, y + 11, 1.1); c.fill();
    if (hash(i * 3.3 + x) > 0.8) { ell(c, xx + pw / 2, y + 8, 2.5, 1.6); c.fillStyle = shade(col, -0.4); c.fill(); }
  }
  // moss creeping over the edges, hanging moss beneath
  for (let xx = x + 10; xx < x + w; xx += 46 + hash(xx) * 30) { c.fillStyle = L ? '#2f8a6e' : '#215a52'; ell(c, xx, y + 1, 12, 4); c.fill(); c.fillStyle = L ? '#56c79a' : '#347e68'; ell(c, xx + 3, y - 1, 6, 1.8); c.fill(); }
  for (let xx = x + 30; xx < x + w - 20; xx += 90) mossCurtain(c, xx + hash(xx) * 30, y + 18, 22 + hash(xx * 2) * 14, 24 + hash(xx * 3) * 30, xx);
  c.fillStyle = `rgba(110,255,220,${0.2 + 0.6 * g})`; for (let xx = x + 20; xx < x + w; xx += 34) { circ(c, xx + hash(xx) * 10, y - 2, 1.5); c.fill(); }
  if (rail) { for (let xx = x + 8; xx <= x + w - 8; xx += 30) { rr(c, xx - 2, y - 30, 4, 30, 1); fs(c, '#7a5238', 1.5); } c.beginPath(); c.moveTo(x + 6, y - 28); c.lineTo(x + w - 6, y - 28); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2; c.strokeStyle = '#c98a5a'; c.stroke(); }
}
function mossDeckDraw(c, p) { mossPlatSpr(c, p, 34, 36, 130, (cc, ox, oy) => mossDeckArt(cc, ox, oy, p.w, p.rail)); }
function mossThornsDraw(c, x, gy, t) {
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * 0.22 + Math.sin(t * 1.5 + i) * 0.05, len = 110 + hash(i * 3) * 70;
    const ex = x + Math.cos(a) * len * 0.5, ey = gy + Math.sin(a) * len;
    c.beginPath(); c.moveTo(x + (i - 4) * 6, gy); c.quadraticCurveTo(x + (i - 4) * 14 + Math.sin(t + i) * 8, gy - len * 0.5, ex, ey);
    c.lineWidth = 9; c.strokeStyle = '#140c28'; c.stroke(); c.lineWidth = 5; c.strokeStyle = '#3a2464'; c.stroke();
    for (let k = 0.25; k < 1; k += 0.25) { const px = lerp(x + (i - 4) * 6, ex, k), py = lerp(gy, ey, k); c.beginPath(); c.moveTo(px - 2, py); c.lineTo(px + (i % 2 ? 10 : -10), py - 6); c.lineTo(px + 2, py - 4); c.fillStyle = '#140c28'; c.fill(); }
  }
  for (let i = 0; i < 4; i++) { const rg = c.createRadialGradient(x, gy - 60 - i * 20, 0, x, gy - 60 - i * 20, 50); rg.addColorStop(0, 'rgba(60,20,120,.35)'); rg.addColorStop(1, 'rgba(60,20,120,0)'); c.fillStyle = rg; circ(c, x, gy - 60 - i * 20, 50); c.fill(); }
}
SCENES.moss_village = {
  id: 'moss_village', island: 'moss', name: 'Hollowbough Village', w: 1800, h: 1400, ground: 'moss',
  grounds: [[0, 1800, 1320]],
  exits: {
    left: { to: 'moss_landing', spawn: { x: 1640, y: 460 }, cond: () => P.y > 1200 },
    right: { to: 'moss_crossroads', spawn: { x: 60, y: 460 }, cond: () => P.y > 1200 },
  },
  bg: mossSky,
  ladders: [
    { x: 520, top: 1100, bot: 1320, style: 'wood' },
    { x: 1460, top: 780, bot: 1320, style: 'vine' },
    { x: 1150, top: 520, bot: 780, style: 'rope' },
  ],
  walls: [{ x1: 935, x2: 995, top: -200, bot: 260, cond: () => !F('moss_thorns') }],
  plats: [
    { x: 300, y: 1100, w: 420, s: 'wood', rail: false, draw: mossDeckDraw },
    { x: 800, y: 990, w: 150, s: 'branch', draw: mossBranchDraw },
    { x: 1000, y: 880, w: 140, s: 'branch', draw: mossBranchDraw },
    { x: 1100, y: 780, w: 380, s: 'wood', draw: mossDeckDraw },
    { x: 900, y: 520, w: 420, s: 'wood', draw: mossDeckDraw },
    { x: 720, y: 420, w: 140, s: 'branch', draw: mossBranchDraw },
    { x: 500, y: 330, w: 150, s: 'branch', draw: mossBranchDraw },
    { x: 160, y: 240, w: 480, s: 'wood', draw: mossDeckDraw },
    { x: 640, y: 240, w: 360, s: 'bridge' },
    { x: 1000, y: 240, w: 180, s: 'wood', draw: mossDeckDraw },
    { x: 30, y: 110, w: 110, s: 'branch', draw: mossBranchDraw },
  ],
  back(c) {
    mossTiles(c, 'back' + mossKey(), 0, 0, 1800, 1330, (cc, b0, b1, t0, t1) => {
      const g = mossG(), L = mossLit();
      mossFarTrunks(cc, [[110, 40], [860, 48], [1690, 44]], 1320, -60);
      // great limbs reaching out under the decks
      for (const [x0, y0, x1, y1, wd] of [[440, 1150, 760, 1140, 26], [1240, 840, 980, 905, 22], [1260, 560, 1340, 545, 20], [420, 300, 640, 285, 22], [1300, 300, 1150, 270, 18], [380, 1180, 180, 1160, 22]]) {
        cc.beginPath(); cc.moveTo(x0, y0 - wd); cc.quadraticCurveTo((x0 + x1) / 2, y0 - wd * 1.6, x1, y1 - wd * 0.3); cc.lineTo(x1, y1 + wd * 0.3); cc.quadraticCurveTo((x0 + x1) / 2, y0 + wd * 0.4, x0, y0 + wd); cc.closePath(); fs(cc, '#2e2546', 2.5);
        cc.fillStyle = L ? '#2a6a5a' : '#1a4444'; ell(cc, (x0 + x1) / 2, (y0 + y1) / 2 - wd * 0.8, Math.abs(x1 - x0) * 0.3, 5); cc.fill();
        mossCurtain(cc, (x0 + x1) / 2 - 20, (y0 + y1) / 2 + 4, 50, 46, x0);
      }
      mossTrunk(cc, 410, 1320, -60, 120, '#3b2f52');
      mossTrunk(cc, 1270, 1320, -60, 140, '#352c4e');
      // little round windows carved into the trunks, glowing
      for (const [x, y] of [[392, 820], [430, 560], [1250, 1060], [1300, 420], [1236, 150]]) {
        mossGlow(cc, x, y, 34, '#ffc870', 0.18 + 0.4 * g);
        circ(cc, x, y, 11); fs(cc, '#4a3020', 2.5); circ(cc, x, y, 8); cc.fillStyle = g > 0.5 ? '#ffd98a' : '#8a6040'; cc.fill();
        cc.strokeStyle = '#4a3020'; cc.lineWidth = 1.6; cc.beginPath(); cc.moveTo(x - 8, y); cc.lineTo(x + 8, y); cc.stroke();
        rr(cc, x - 12, y + 9, 24, 4, 2); fs(cc, '#6a4a32', 1.2);
      }
      for (const [x, y, w, l] of [[330, -40, 60, 160], [1180, -40, 90, 200], [1340, 140, 50, 110], [460, 640, 40, 90], [1190, 980, 60, 120]]) mossCurtain(cc, x, y, w, l, x + y);
      // ground level: Bodie's family hut, the well, a mailbox, the signs
      mossHut(cc, 660, 1320, 200, 140, '#6a5a8a', '#2f7a5e', { wins: [700], doorX: 800 });
      rr(cc, 880, 1286, 6, 34, 2); fs(cc, '#5a3e2c', 1.5); rr(cc, 870, 1272, 26, 16, 6); fs(cc, '#4a8ad8', 2); cc.fillStyle = '#e8524a'; cc.fillRect(893, 1270, 2, 10);
      // stone well with a little roof and a bucket
      for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) { rr(cc, 958 + j * 15 - (i % 2) * 7, 1306 - i * 12, 15, 12, 3); fs(cc, shade('#7d7a9c', (hash(i * 5 + j) - 0.5) * 0.25), 1.8); }
      ell(cc, 995, 1272, 38, 8); fs(cc, '#14203a', 2.5);
      for (const k of [-1, 1]) { rr(cc, 995 + k * 32 - 3, 1210, 6, 62, 2); fs(cc, '#5a3e2c', 2); }
      cc.beginPath(); cc.moveTo(950, 1216); cc.lineTo(995, 1190); cc.lineTo(1040, 1216); cc.closePath(); fs(cc, '#4a8a3a', 2.5);
      cc.strokeStyle = '#c9a26a'; cc.lineWidth = 1.5; cc.beginPath(); cc.moveTo(995, 1222); cc.lineTo(995, 1244); cc.stroke(); rr(cc, 987, 1244, 16, 14, 3); fs(cc, '#8a6040', 1.5);
      sign(cc, 1660, 1320, 'Crossroads →', '#c9a26a'); sign(cc, 120, 1320, '← Landing', '#c9a26a');
      mossShrooms(cc, 260, 1320, 1.2); mossShrooms(cc, 1100, 1320, 1, '#ff8fd0'); mossShrooms(cc, 1600, 1320, 0.9, '#9b7bff');
      mossBells(cc, 560, 1320, 100, MOSS_BLUE); mossBells(cc, 1520, 1320, 80, MOSS_PINK); mossReeds(cc, 1050, 1320, 5, MOSS_TEAL); mossReeds(cc, 190, 1320, 4, MOSS_LIME, 50);
      mossFern(cc, 900, 1322, 1.2); mossFern(cc, 1560, 1322, 1); mossFern(cc, 40, 1322, 1.1); mossRock(cc, 1180, 1320, 50, 26);
      // Deck 1: Bramblebuns' Bistro, a cauldron on a fire, barrels and a menu board
      mossHut(cc, 330, 1100, 230, 150, '#c98a5a', '#4a8a3a', { wins: [370, 520], doorX: 450, label: 'Bramblebuns’ Bistro' });
      rr(cc, 506, 900, 16, 44, 3); fs(cc, '#5a5a72', 2); // chimney
      for (const k of [-1, 1]) { cc.strokeStyle = '#3a3350'; cc.lineWidth = 3; cc.beginPath(); cc.moveTo(605 + k * 18, 1100); cc.lineTo(605 + k * 6, 1034); cc.stroke(); }
      cc.beginPath(); cc.moveTo(582, 1052); cc.quadraticCurveTo(580, 1090, 605, 1092); cc.quadraticCurveTo(630, 1090, 628, 1052); cc.closePath(); fs(cc, '#4a4a62', 2.5); ell(cc, 605, 1052, 24, 6); fs(cc, '#6a6a8a', 2); ell(cc, 605, 1053, 19, 4); cc.fillStyle = '#c98a3a'; cc.fill();
      mossBarrel(cc, 660, 1100, '#7a4a30'); rr(cc, 300, 1052, 26, 46, 3); fs(cc, '#3a3350', 2); cc.fillStyle = '#efe6cc'; cc.font = '700 7px Nunito, sans-serif'; cc.textAlign = 'center'; cc.fillText('SOUP', 313, 1064); cc.fillText('~~~', 313, 1076);
      // Deck 2: Nettle's hut, a laundry line, flower pots
      mossHut(cc, 1250, 780, 180, 130, '#5a7a9a', '#7a4a8a', { wins: [1290], doorX: 1380 });
      cc.strokeStyle = '#c9a26a'; cc.lineWidth = 1.5; cc.beginPath(); cc.moveTo(1140, 700); cc.quadraticCurveTo(1190, 716, 1245, 700); cc.stroke();
      for (const [x, col, wd] of [[1158, '#ff8fb8', 16], [1182, '#62c6c9', 20], [1212, '#ffd25a', 14], [1232, '#9b7bff', 10]]) { const yy = 700 + Math.sin((x - 1140) / 105 * Math.PI) * 14; rr(cc, x - wd / 2, yy, wd, 22, 3); fs(cc, col, 1.5); cc.fillStyle = '#e8e8f0'; cc.fillRect(x - 2, yy - 2, 4, 4); }
      for (const [x, col] of [[1150, '#ff8fb8'], [1176, '#9b7bff']]) { rr(cc, x - 8, 766, 16, 14, 3); fs(cc, '#b0594a', 1.5); for (let k = 0; k < 3; k++) { circ(cc, x - 5 + k * 5, 760 - (k % 2) * 4, 3.5); cc.fillStyle = col; cc.fill(); } }
      // Deck 3: lookout with a brass telescope on a tripod
      for (const k of [-1, 0, 1]) { cc.strokeStyle = '#5a4a3a'; cc.lineWidth = 3; cc.beginPath(); cc.moveTo(1205, 470); cc.lineTo(1205 + k * 16, 520); cc.stroke(); }
      cc.save(); cc.translate(1205, 466); cc.rotate(-0.55); rr(cc, -8, -44, 16, 64, 5); fs(cc, '#c9a24a', 2.5); rr(cc, -11, -50, 22, 12, 4); fs(cc, '#a07a2a', 2); rr(cc, -6, 16, 12, 10, 3); fs(cc, '#a07a2a', 2); cc.fillStyle = 'rgba(255,255,255,.4)'; cc.fillRect(-5, -38, 3, 50); cc.restore();
      cc.strokeStyle = '#5a4a3a'; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(1290, 520); cc.lineTo(1290, 440); cc.stroke(); cc.beginPath(); cc.moveTo(1290, 442); cc.lineTo(1316, 450); cc.lineTo(1290, 458); cc.closePath(); fs(cc, '#e8524a', 1.5);
      // Top: the Lantern Workshop with its weathervane moth
      mossHut(cc, 260, 240, 250, 170, '#8a6a9a', '#24305e', { wins: [310, 470], doorX: 400, label: 'Lantern Workshop', doorCol: '#3a4a7a' });
      for (const [x, col] of [[200, '#62c6c9'], [540, '#ffd25a'], [600, '#ff8fb8']]) { rr(cc, x - 8, 212, 16, 28, 5); fs(cc, 'rgba(200,235,255,.45)', 1.5); mossGlow(cc, x, 226, 14, col, 0.2 + 0.5 * g); rr(cc, x - 9, 208, 18, 6, 2); fs(cc, '#c98a5a', 1.2); }
      // rope-bridge posts and the far deck
      for (const x of [640, 1000]) { rr(cc, x - 6, 186, 12, 64, 3); fs(cc, '#7a5238', 2); ell(cc, x, 186, 8, 4); fs(cc, '#a07a50', 1.5); cc.strokeStyle = '#c9a26a'; cc.lineWidth = 1.5; for (let k = 0; k < 3; k++) { cc.beginPath(); cc.moveTo(x - 6, 200 + k * 4); cc.lineTo(x + 6, 203 + k * 4); cc.stroke(); } }
      sign(cc, 1150, 240, 'Moonwatch ↑', '#c9a26a');
    });
    // lantern strings sway live
    for (const [y, sag, n] of [[960, 60, 7], [640, 50, 6], [380, 40, 6]]) {
      if (y + sag * 2 < cam.y - 60 || y - 60 > cam.y + H) continue;
      c.beginPath(); c.moveTo(470, y); c.quadraticCurveTo(840, y + sag * 2, 1200, y); c.lineWidth = 2; c.strokeStyle = '#1a1428'; c.stroke();
      for (let i = 1; i < n; i++) { const u = i / n, lx = lerp(470, 1200, u), ly = y + sag * 2 * 2 * u * (1 - u); mossPaperLantern(c, lx, ly + 2, ['#ff8fb8', '#ffd25a', '#62c6c9', '#9b7bff'][i % 4], i); }
    }
    // the cauldron fire, its steam and the chimney smoke
    if (cam.y + H > 980) {
      for (let i = 0; i < 3; i++) { const f = Math.sin(T * 12 + i * 2) * 2; c.beginPath(); c.moveTo(594 + i * 8, 1098); c.quadraticCurveTo(590 + i * 8, 1090 - f, 597 + i * 8 + f, 1080 - i % 2 * 4); c.quadraticCurveTo(602 + i * 8, 1090, 600 + i * 8, 1098); c.fillStyle = i % 2 ? '#ffd25a' : '#ff8a3a'; c.fill(); }
      mossGlow(c, 605, 1094, 30, '#ff9a4a', 0.5 + 0.1 * Math.sin(T * 9));
      for (let i = 0; i < 4; i++) { const k = (T * 0.5 + i * 0.25) % 1; c.fillStyle = `rgba(220,230,255,${0.35 * (1 - k)})`; circ(c, 605 + Math.sin(T + i * 2) * 8 * k, 1046 - k * 70, 6 + k * 10); c.fill(); }
      for (let i = 0; i < 4; i++) { const k = (T * 0.35 + i * 0.25) % 1; c.fillStyle = `rgba(200,210,240,${0.3 * (1 - k)})`; circ(c, 514 + Math.sin(T * 0.8 + i * 2) * 14 * k + k * 20, 896 - k * 110, 7 + k * 16); c.fill(); }
    }
    for (const [x, l, p] of [[560, 120, 0], [880, 160, 1], [1500, 180, 2], [1620, 100, 3], [1700, 220, 4]]) if (cam.y < 260) mossVine(c, x, 0, l, p);
    for (const [x, y, l, p] of [[700, 540, 120, 0], [1500, 820, 140, 1], [250, 1140, 100, 2]]) mossVine(c, x, y, l, p);
  },
  mid(c) {
    mossTiles(c, 'gr' + mossKey(), 0, 1290, 1800, 115, (cc, b0, b1) => mossGround(cc, 0, 1800, 1320, 'moss', 1470, b0, b1));
    mossGroundGlow(c, 0, 1800, 1320); mossMotes(c, 0, 1800, 900, 1320, 26);
    if (!F('moss_thorns')) { mossGlow(c, 965, 170, 120, '#5a2aa0', 0.45); mossThornsDraw(c, 965, 252, T); }
  },
  front(c) {
    // canopy clump hiding the secret branch
    const sp = mossSpr('vilClump', 'vc' + mossKey(), 300, 190, (cc) => { const t3 = ['#061a1e', '#0c2a2c', '#15403e'], rim = `rgba(120,240,210,${0.18 + 0.4 * mossG()})`; for (let i = 0; i < 9; i++) mossClump(cc, 30 + i * 26, 60 + (i % 3) * 32, 40, t3, i * 1.7, i % 2 ? rim : null, true); cc.fillStyle = `rgba(110,255,220,${0.25 + 0.5 * mossG()})`; for (let i = 0; i < 14; i++) { circ(cc, 20 + hash(i) * 240, 20 + hash(i + 3) * 130, 1.8); cc.fill(); } for (let i = 0; i < 3; i++) mossGlow(cc, 50 + i * 80, 120 + (i % 2) * 20, 16, MOSS_GLOWS[i], 0.3 + 0.5 * mossG()); }, 2);
    c.drawImage(sp.cv, -10 + Math.sin(T * 0.7) * 3, -20, 300, 190);
    mossMist(c, 0, 1800, 1330, 0.07);
  },
  fore: mossFore,
  fx(c) { mossFlies(c, 26); },
  actors: [
    { name: 'Lantern Workshop', door: 'moss_workshop', spawn: { x: 150, y: 460 }, x: 400, y: 240, w: 60, h: 90 },
    { name: 'Moonwatch Climb', door: 'moss_climb', spawn: { x: 160, y: 1420 }, x: 1110, y: 240, w: 70, h: 120, cond: () => F('moss_thorns') },
    { name: 'Shadow-Thorns', x: 965, y: 250, w: 100, h: 170, hint: 'Look at: Shadow-Thorns', cond: () => !F('moss_thorns'), passive: false,
      use(id) {
        if (id !== 'moss_jar') return false;
        const n = mossFF();
        if (n < 5) { say([[null, `You hold up the jar. ${n ? `The ${n} firefl${n > 1 ? 'ies glow' : 'y glows'}` : 'The empty jar glows'}… but the thorns only shiver. Not bright enough yet.`], ['me', `I need all five Moon-fireflies. I have ${n}.`]]); return true; }
        say([[null, 'You lift the jar high. All five Moon-fireflies blaze together like a tiny moon.'],
          () => { flash('#fff8d0', 0.9); sfx('magic'); shake(5, 0.5); burst(965, 160, ['#f4ff9e', '#fff', '#9b7bff'], 30); setF('moss_thorns'); },
          { wait: 0.8 },
          [null, 'The shadow-thorns hiss, curl up like burnt paper, and crumble away. The rope bridge to Moonwatch is open!'],
          ['me', 'Whatever grew those really, REALLY doesn’t like light.']]);
        return true;
      },
      talk() { say([[null, 'Black thorns, thick as rope, grown right across the bridge. They feel cold. They seem to shrink back from even a little light.'], ['me', mossFF() >= 5 ? 'My jar is blazing. Let’s try it on these. (Use the Firefly Jar.)' : 'I bet a REALLY bright light would burn these away.']]); },
      draw() { } },
    { name: 'Chef Bramblebuns', x: 640, y: 1100, look: MOSS_LOOKS.chef, voice: 0.8, talk() {
      if (!F('moss_met_chef')) {
        say([
          ['Chef Bramblebuns', 'Welcome, welcome to Bramblebuns’ Bistro! Today’s special: Mushroom Mumble Soup.', { mood: 'happy' }],
          ['Chef Bramblebuns', 'It mumbles. Don’t worry. It’s just shy.'],
          ['Chef Bramblebuns', 'Ah, but it’s missing its secret ingredient. Sparkberries! Three of them. They make the soup sparkle, and the mumbling becomes… singing.'],
          ['Chef Bramblebuns', 'They grow in the wildest spots. Something bouncy, something wet, something old. Always up high, the show-offs.'],
          () => setF('moss_met_chef'),
          { choices: [
            ['I’ll find your Sparkberries.', [['Chef Bramblebuns', 'A hero! An adventurer! A FOOD adventurer! The best kind!', { mood: 'happy' }]]],
            ['Know anything about the lantern?', [['Chef Bramblebuns', 'Cracked, tonight of all nights! Old Wick is beside himself.'], ['Chef Bramblebuns', 'If you need anything glued, Grandmother Gnarl at the crossroads weeps the stickiest amber.'], ['Chef Bramblebuns', 'But only when she laughs. And she only laughs at tree jokes. Wood you believe it? Ha!']]],
          ] },
        ]);
        return;
      }
      if (!F('moss_soup') && mossBerries() >= 3) {
        say([['Chef Bramblebuns', 'Are those… THREE SPARKBERRIES?', { mood: 'wow' }], [null, 'Plop. Plop. Plop. The soup stops mumbling and starts humming a little tune.'],
          ['Chef Bramblebuns', 'Listen to it! It’s singing! I’m not crying, you’re crying!', { mood: 'happy' }],
          ['Chef Bramblebuns', 'Here, your share of tonight’s takings. And a tip: the frog choir only sings if they can see their music.'],
          () => { setF('moss_soup'); addCoins(30, this.x, this.y - 110); toast('Side quest done: Sparkberries for the soup'); }]);
        return;
      }
      if (mossLit()) { say([['Chef Bramblebuns', rnd(['Glow-Stew for everyone! On the house! The house is a tree!', 'The soup won’t stop singing now. I may have overdone it.'])]]); return; }
      say([['Chef Bramblebuns', F('moss_soup') ? rnd(['The soup sends its regards. Hum hum hum.', 'Grandmother Gnarl loves a pun. The more groan-worthy, the better!']) : `Sparkberries: ${mossBerries()} of 3. Something bouncy, something wet, something old. Up high!`],
        ...(F('moss_gnarl_sap') ? [] : [['Chef Bramblebuns', 'Remember: Grandmother Gnarl only laughs at TREE jokes.']])]);
    } },
    { name: 'Bodie', x: 300, y: 1320, look: MOSS_LOOKS.bodie, voice: 1.45, wander: [140, 900, 45], talk() {
      say([['Bodie', mossLit() ? rnd(['IT’S GLOWING! Everything! Even my socks! Okay, not my socks.', 'Did you SEE the Moonmoth? She’s bigger than my house!']) : rnd(['Grandma says if the glow goes out for good, the whole jungle falls asleep for a hundred years. I’m not even sleepy!', 'I saw two big yellow eyes by the landing! They blinked at me! I blinked back. Then I ran.', 'You can climb the ladder to the Bistro. Or the vine on the far side. Vines are more fun.', 'There’s a branch way up in the leaves above the workshop. I’ve never been brave enough to jump to it.'])]]);
    } },
    { name: 'Nettle', x: 1250, y: 780, look: MOSS_LOOKS.nettle, voice: 1.05, wander: [1130, 1440, 28], talk() {
      say([['Nettle', mossLit() ? 'Oh! I remember now! The basket was for collecting glowmoss for the party! What party? THIS party!' : rnd(['I’ve been carrying this basket around for an hour. I forgot what it’s for.', 'The rope ladder goes up to the lookout. From there you hop across the branches to Old Wick’s.', 'It went dark so suddenly, I keep saying good morning to everybody. Wait. It IS night.'])]]);
    } },
  ],
  pickups: [
    { key: 'moss_v2', coin: 5, x: 875, y: 955 },
    { key: 'moss_v3', coin: 5, x: 1300, y: 745 }, { key: 'moss_v4', coin: 5, x: 1000, y: 485 },
    { key: 'moss_v5', coin: 5, x: 575, y: 295 }, { key: 'moss_v6', coin: 5, x: 800, y: 205 },
    { key: 'secret_moss_canopy', coin: 20, secret: true, x: 85, y: 75 },
  ],
};

// ============================================================
// Lantern Workshop (interior)
// ============================================================
function mossWickTalk(a) {
  if (!F('moss_met_wick')) {
    say([
      ['Old Wick', 'Hm? Oh! A visitor! Mind the wet paint. And the dry paint. Mind all the paint, really.', { mood: 'wow' }],
      ['Old Wick', 'I’m Wick. Lanternkeeper of Glowmoss Hollow for… oh, sixty-one years. Sixty-two? I keep the lantern lit and the moths happy.'],
      { choices: [
        ['What happened to the lantern?', [['Old Wick', 'Tonight, something climbed Moonwatch Summit and cracked the Moon Lantern’s glass. The five Moon-fireflies who live inside it got frightened and scattered.', { mood: 'sad' }]]],
        ['Why does the lantern matter?', [['Old Wick', 'Its glow guides the great Moonmoth home each night. Her wings wake the glowmoss. No lantern, no Moonmoth. No Moonmoth… the Hollow goes to sleep. For a very long time.', { mood: 'sad' }]]],
      ] },
      ['Old Wick', 'I found little scratch marks on the lantern frame. Very small hands. Very big feelings, I’d say.'],
      ['Old Wick', 'Now, I’m too creaky to go chasing fireflies. But YOU have young knees. Take my firefly jar. Moon-fireflies trust it. It smells like home.'],
      () => give('moss_jar'),
      ['Old Wick', 'Mostly like pickles. Home and pickles.'],
      ['Old Wick', 'And here’s the cracked Moonglass I rescued from the summit. It needs mending. Only amber sap is strong enough to hold moonlight.'],
      () => give('moss_glass'),
      ['Old Wick', 'Grandmother Gnarl at the crossroads weeps the finest amber in the jungle. Getting it out of her is the trick.'],
      { choices: [
        ['Where would the fireflies hide?', [['Old Wick', 'Fireflies go where they feel safe. Somewhere bouncy, somewhere dark, somewhere musical, somewhere wet… and somewhere very, very old.'], ['Old Wick', 'Ha! That’s the whole jungle. Start at the crossroads, past the village.']]],
        ['What about whatever cracked it?', [['Old Wick', 'Shadow-thorns have grown right across the rope bridge up to the summit. Only a big, bright light will burn them.'], ['Old Wick', 'Five Moon-fireflies in one jar ought to do it. Then… well. Then we see who’s up there.']]],
      ] },
      ['Old Wick', 'Off you go! Catch all five, mend the glass, and come back up. I’ll put the kettle on. I always put the kettle on.'],
      () => setF('moss_met_wick'),
    ]);
    return;
  }
  const n = mossFF();
  if (mossLit()) { say([['Old Wick', rnd(['Sixty-two years and I’ve never seen her shine brighter. Thank you, {name}.', 'Gloomble’s doing marvelously. Reads my star charts upside down, but marvelously.', 'Kettle’s on! It’s always on. I think it’s been on since Tuesday.'])]]); return; }
  if (n < 5) { say([['Old Wick', `${n} of 5 Moon-fireflies! ${n ? 'I can feel the Hollow perking up.' : 'Off you go, then.'}`], ['Old Wick', `If I were a firefly… I might try ${mossNextFirefly()}.`], ...(has('moss_glass') && !has('moss_sap') ? [['Old Wick', 'And don’t forget the glass. Grandmother Gnarl’s amber. She’s a tough audience.']] : [])]); return; }
  if (!F('moss_thorns')) { say([['Old Wick', 'All five! I can see them glowing through your backpack! Now, the shadow-thorns on the bridge. Use the jar on them.', { mood: 'happy' }]]); return; }
  if (!F('moss_boss_done')) { say([['Old Wick', 'Up the climb to the summit with you. And {name}… whatever’s up there is frightened. Frightened things bite. Be kind, and be careful.']]); return; }
  say([['Old Wick', F('moss_gloom_happy') ? 'Glass in the lantern, then the fireflies. I’ll be right behind you! Slowly. Very slowly.' : 'A Gloomble, you say? Poor thing. Their eyes are made for the deepest dark. Our lantern must be agony.'], ...(!has('moss_mended') && !F('moss_glass_in') ? [['Old Wick', has('moss_sap') ? 'You have the sap! Combine it with the glass in your Backpack.' : 'And the glass still needs Gnarl’s amber.']] : [])]);
}
SCENES.moss_workshop = {
  id: 'moss_workshop', island: 'moss', name: 'Lantern Workshop', w: 960, h: 540, ground: 'floor',
  grounds: [[0, 960, 460]],
  plats: [{ x: 210, y: 310, w: 150, s: 'shelf' }, { x: 40, y: 200, w: 120, s: 'shelf' }],
  bg(c) { c.fillStyle = '#1a1428'; c.fillRect(0, 0, W, H); },
  back(c) {
    mossTiles(c, 'back' + mossKey(), 0, 0, 960, 470, (cc) => {
      const g = mossG(), L = mossLit();
      // plank walls with grain and knots
      for (let x = 0, i = 0; x < 960; x += 32, i++) {
        const col = ['#4a3a5a', '#52416a', '#47385a'][i % 3];
        cc.fillStyle = col; cc.fillRect(x, 0, 32, 460);
        cc.strokeStyle = 'rgba(20,10,30,.5)'; cc.lineWidth = 2.5; cc.beginPath(); cc.moveTo(x, 0); cc.lineTo(x, 460); cc.stroke();
        cc.strokeStyle = 'rgba(255,230,255,.06)'; cc.lineWidth = 1.5; cc.beginPath(); cc.moveTo(x + 3, 0); cc.lineTo(x + 3, 460); cc.stroke();
        cc.strokeStyle = 'rgba(20,10,30,.22)'; cc.lineWidth = 1; for (let k = 0; k < 2; k++) { cc.beginPath(); for (let y = 0; y < 460; y += 20) cc.lineTo(x + 10 + k * 11 + Math.sin(y * 0.03 + i + k) * 3, y); cc.stroke(); }
        if (hash(i) > 0.6) { const ky = 60 + hash(i * 3) * 220; ell(cc, x + 16, ky, 3, 5); cc.fillStyle = 'rgba(20,10,30,.45)'; cc.fill(); cc.strokeStyle = 'rgba(20,10,30,.25)'; ell(cc, x + 16, ky, 6, 9); cc.stroke(); }
      }
      // wainscot panels + rail
      cc.fillStyle = '#3a2c48'; cc.fillRect(0, 340, 960, 120);
      for (let x = 10; x < 960; x += 90) { rr(cc, x, 352, 78, 96, 4); cc.strokeStyle = 'rgba(10,4,20,.5)'; cc.lineWidth = 2; cc.stroke(); cc.strokeStyle = 'rgba(255,220,255,.07)'; cc.beginPath(); cc.moveTo(x + 2, 354); cc.lineTo(x + 76, 354); cc.stroke(); }
      rr(cc, 0, 334, 960, 10, 2); fs(cc, '#6a4a5a', 2);
      // ceiling beams with rope lashings
      rr(cc, 0, 0, 960, 22, 0); fs(cc, '#2e2240', 0);
      for (const x of [120, 420, 700]) { rr(cc, x - 14, -4, 28, 40, 4); fs(cc, '#5a3e4a', 2.5); cc.strokeStyle = '#c9a26a'; cc.lineWidth = 2; for (let k = 0; k < 3; k++) { cc.beginPath(); cc.moveTo(x - 14, 26 + k * 4); cc.lineTo(x + 14, 28 + k * 4); cc.stroke(); } }
      rr(cc, -10, 18, 980, 16, 4); fs(cc, '#5a3e4a', 2.5);
      // warm shadow at the floor, cool at the ceiling
      cc.fillStyle = vgrad(cc, 0, 120, ['rgba(10,4,24,.5)', 'rgba(10,4,24,0)']); cc.fillRect(0, 0, 960, 120);
      door(cc, 74, 460, 60, 100, '#3a4a7a'); cc.strokeStyle = '#6a4a3a'; cc.lineWidth = 6; cc.beginPath(); cc.moveTo(70, 460); cc.lineTo(70, 388); cc.arc(104, 388, 34, Math.PI, 0); cc.lineTo(138, 460); cc.stroke();
      // round window: night, the summit, a sill with a candle and a pot plant
      circ(cc, 780, 170, 100); fs(cc, '#6a5040', 6);
      cc.save(); circ(cc, 780, 170, 88); cc.clip();
      cc.fillStyle = vgrad(cc, 80, 260, L ? ['#1d2466', '#3c62a0'] : ['#05071a', '#16243e']); cc.fillRect(680, 70, 200, 200);
      for (let i = 0; i < 30; i++) { cc.fillStyle = `rgba(255,255,255,${0.3 + 0.5 * hash(i + 5)})`; cc.fillRect(690 + hash(i) * 180, 80 + hash(i + 4) * 80, 1.5, 1.5); }
      circ(cc, 712, 112, 14); cc.fillStyle = '#fbf3d2'; cc.fill(); mossGlow(cc, 712, 112, 40, '#fff6d8', 0.6);
      cc.fillStyle = L ? '#28306e' : '#0d1330'; cc.beginPath(); cc.moveTo(690, 270); cc.lineTo(770, 140); cc.lineTo(800, 120); cc.lineTo(860, 200); cc.lineTo(880, 270); cc.closePath(); cc.fill();
      cc.strokeStyle = 'rgba(170,190,255,.4)'; cc.lineWidth = 1.5; cc.beginPath(); cc.moveTo(800, 120); cc.lineTo(860, 200); cc.stroke();
      mossGlow(cc, 796, 112, 32, '#fff4be', L ? 0.9 : 0.18);
      cc.fillStyle = L ? '#123a4a' : '#061420'; for (let i = 0; i < 9; i++) { circ(cc, 690 + i * 24, 250 - hash(i) * 14, 16 + hash(i + 3) * 8); cc.fill(); }
      cc.restore();
      cc.strokeStyle = '#6a5040'; cc.lineWidth = 6; cc.beginPath(); cc.moveTo(692, 170); cc.lineTo(868, 170); cc.moveTo(780, 82); cc.lineTo(780, 258); cc.stroke();
      cc.strokeStyle = 'rgba(255,255,255,.18)'; cc.lineWidth = 3; cc.beginPath(); cc.arc(780, 170, 80, -2.6, -1.9); cc.stroke();
      rr(cc, 680, 268, 200, 12, 4); fs(cc, '#7a5a42', 2.5);
      rr(cc, 836, 246, 22, 22, 4); fs(cc, '#b0594a', 2); for (let k = 0; k < 4; k++) { cc.save(); cc.translate(847, 246); cc.rotate(-1.2 + k * 0.8); cc.beginPath(); cc.moveTo(0, 0); cc.quadraticCurveTo(6, -10, 0, -22); cc.quadraticCurveTo(-6, -10, 0, 0); fs(cc, '#3fa86a', 1.5); cc.restore(); }
      rr(cc, 706, 248, 10, 20, 2); fs(cc, '#efe6cc', 1.5);
      // star chart pinned up, with lantern sketches and notes around it
      cc.save(); cc.translate(515, 130); cc.rotate(-0.02); rr(cc, -85, -60, 170, 120, 4); fs(cc, '#efe6cc', 3);
      cc.fillStyle = 'rgba(120,90,50,.15)'; for (let i = 0; i < 40; i++) cc.fillRect(-80 + hash(i) * 160, -55 + hash(i + 9) * 110, 3, 1);
      cc.strokeStyle = 'rgba(34,28,53,.25)'; cc.lineWidth = 1; circ(cc, 0, 0, 50); cc.stroke(); circ(cc, 0, 0, 30); cc.stroke();
      cc.restore();
      cc.strokeStyle = 'rgba(34,28,53,.5)'; cc.lineWidth = 1.5; cc.beginPath(); cc.moveTo(450, 160); cc.lineTo(490, 110); cc.lineTo(540, 130); cc.lineTo(580, 90); cc.stroke();
      for (const [x, y] of [[450, 160], [490, 110], [540, 130], [580, 90], [470, 90], [560, 170]]) { cc.fillStyle = INK; star(cc, x, y, 5, 2); cc.fill(); }
      for (const [x, y] of [[436, 76], [594, 76]]) { circ(cc, x, y, 4); fs(cc, '#e8524a', 1.5); }
      for (const [x, y, w, h, r, col] of [[352, 96, 60, 74, 0.08, '#e8dcc0'], [618, 110, 52, 60, -0.06, '#dfe8f0'], [370, 186, 44, 34, -0.1, '#f0e0a0']]) {
        cc.save(); cc.translate(x + w / 2, y + h / 2); cc.rotate(r); rr(cc, -w / 2, -h / 2, w, h, 2); fs(cc, col, 2);
        cc.strokeStyle = 'rgba(40,40,90,.45)'; cc.lineWidth = 1; for (let k = 0; k < 4; k++) { cc.beginPath(); cc.moveTo(-w / 2 + 6, -h / 2 + 10 + k * 8); cc.lineTo(w / 2 - 8 - hash(k + x) * 10, -h / 2 + 10 + k * 8); cc.stroke(); }
        if (w > 50) { cc.strokeStyle = 'rgba(40,40,120,.6)'; cc.lineWidth = 1.2; cc.beginPath(); cc.moveTo(-10, 6); cc.lineTo(-12, 24); cc.lineTo(12, 24); cc.lineTo(10, 6); cc.closePath(); cc.moveTo(-14, 6); cc.quadraticCurveTo(0, -8, 14, 6); cc.stroke(); }
        circ(cc, 0, -h / 2 + 4, 2.5); fs(cc, '#ffd25a', 1); cc.restore();
      }
      // workbench: vise, tools, glass panes, paint pots
      rr(cc, 466, 356, 270, 24, 4); fs(cc, '#8a5a3a', 3);
      cc.strokeStyle = 'rgba(40,20,20,.35)'; cc.lineWidth = 1.2; cc.beginPath(); cc.moveTo(472, 366); cc.lineTo(730, 366); cc.stroke();
      for (const x of [486, 696]) { rr(cc, x, 380, 16, 80, 3); fs(cc, '#6a4028', 2.5); }
      rr(cc, 490, 420, 216, 8, 2); fs(cc, '#6a4028', 2);
      rr(cc, 470, 340, 26, 18, 3); fs(cc, '#7a8098', 2); rr(cc, 466, 348, 8, 14, 2); fs(cc, '#5a6078', 1.5);
      cc.save(); cc.translate(612, 352); cc.rotate(-0.25); rr(cc, -26, -3, 40, 6, 2); fs(cc, '#a07a50', 1.5); rr(cc, 12, -8, 12, 16, 2); fs(cc, '#7a8098', 1.5); cc.restore();
      for (let i = 0; i < 3; i++) { cc.save(); cc.translate(726 - i * 6, 356); cc.rotate(0.12 + i * 0.05); rr(cc, -10, -44, 20, 44, 2); cc.fillStyle = 'rgba(200,235,255,.3)'; cc.fill(); cc.strokeStyle = 'rgba(220,240,255,.7)'; cc.lineWidth = 1.5; cc.stroke(); cc.restore(); }
      for (let i = 0; i < 4; i++) { const col = ['#62c6c9', '#ffd25a', '#ff8fb8', '#9b7bff'][i]; rr(cc, 640 + i * 20, 330 - (i % 2) * 6, 14, 30 + (i % 2) * 6, 4); fs(cc, col, 2); cc.fillStyle = col; cc.beginPath(); cc.moveTo(642 + i * 20, 332 - (i % 2) * 6); cc.lineTo(644 + i * 20, 340); cc.lineTo(646 + i * 20, 332 - (i % 2) * 6); cc.fill(); }
      for (const [x, col] of [[520, '#ffd25a'], [660, '#ff8fb8'], [740, '#62c6c9'], [430, '#9b7bff'], [300, '#62c6c9']]) { ell(cc, x, 458, 12 + hash(x) * 10, 3); cc.fillStyle = hexA(col, 0.8); cc.fill(); }
      // shelf of pickle jars (the shelf itself is a platform)
      for (let i = 0; i < 4; i++) { rr(cc, 230 + i * 30, 270, 20, 40, 6); fs(cc, 'rgba(200,235,255,.35)', 2); rr(cc, 231 + i * 30, 266, 18, 6, 2); fs(cc, '#c98a5a', 1.2); cc.fillStyle = 'rgba(120,170,60,.35)'; cc.fillRect(233 + i * 30, 290, 14, 18); }
      // tall cabinet of curiosities
      rr(cc, 150, 212, 56, 248, 4); fs(cc, '#5a3e4a', 3);
      for (let k = 0; k < 4; k++) { rr(cc, 156, 222 + k * 58, 44, 50, 2); cc.fillStyle = '#2a1e30'; cc.fill(); rr(cc, 154, 270 + k * 58, 48, 5, 1); fs(cc, '#6a4a5a', 1.5); }
      for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++) { const col = ['#c9a24a', '#62c6c9', '#e8524a', '#9b7bff', '#efe6cc'][(k + j * 2) % 5]; rr(cc, 159 + j * 14, 252 + k * 58 - (j % 2) * 8, 10, 18 + (j % 2) * 8, 2); fs(cc, col, 1.2); }
      // iron stove under the kettle
      rr(cc, 370, 404, 60, 56, 6); fs(cc, '#3a3a52', 2.5); rr(cc, 382, 424, 36, 22, 4); cc.fillStyle = '#1a1420'; cc.fill(); rr(cc, 364, 400, 72, 8, 3); fs(cc, '#4a4a62', 2);
      rr(cc, 394, 330, 12, 72, 2); fs(cc, '#3a3a52', 2);
      rr(cc, 380, 420 - 30, 40, 30, 8); fs(cc, '#5a5a7a'); rr(cc, 384, 384, 32, 10, 4); fs(cc, '#7a7a9a'); cc.beginPath(); cc.moveTo(420, 398); cc.quadraticCurveTo(432, 392, 434, 384); cc.lineWidth = 3; cc.strokeStyle = '#5a5a7a'; cc.stroke();
      // hammock with a blanket, and a braided rug
      cc.beginPath(); cc.moveTo(860, 300); cc.quadraticCurveTo(900, 380, 950, 300); cc.lineWidth = 7; cc.strokeStyle = '#2a1e30'; cc.stroke(); cc.lineWidth = 5; cc.strokeStyle = '#c9a26a'; cc.stroke();
      cc.beginPath(); cc.moveTo(872, 318); cc.quadraticCurveTo(904, 368, 940, 316); cc.quadraticCurveTo(900, 348, 872, 318); fs(cc, '#3a6aa0', 1.5); ell(cc, 930, 314, 14, 8, -0.4); fs(cc, '#efe6cc', 1.5);
      for (const x of [860, 950]) { rr(cc, x - 4, 292, 8, 12, 2); fs(cc, '#6a4a3a', 1.5); }
      // drying herbs and a moth mobile
      cc.strokeStyle = '#3a2a2a'; cc.lineWidth = 1.2; for (let i = 0; i < 4; i++) { const x = 560 + i * 28; cc.beginPath(); cc.moveTo(x, 34); cc.lineTo(x, 52); cc.stroke(); for (let k = 0; k < 5; k++) { cc.beginPath(); cc.moveTo(x, 52); cc.lineTo(x - 6 + k * 3, 74 + (k % 2) * 4); cc.strokeStyle = ['#4f8a4a', '#6a9a3a', '#8a6a9a'][i % 3]; cc.lineWidth = 2; cc.stroke(); } }
    });
    // hanging tools sway a little
    for (let i = 0; i < 3; i++) { c.save(); c.translate(250 + i * 34, 34); c.rotate(Math.sin(T + i) * 0.05); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 66); c.lineWidth = 2; c.strokeStyle = '#1a1428'; c.stroke(); rr(c, -6, 66, 12, 30, 3); fs(c, ['#c9a24a', '#9aa3b8', '#c98a5a'][i], 2); c.restore(); }
    // a warm oil lamp hangs over the bench
    c.save(); c.translate(640, 34); c.rotate(Math.sin(T * 0.9) * 0.03);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 50); c.lineWidth = 2; c.strokeStyle = '#1a1428'; c.stroke();
    mossGlow(c, 0, 66, 150, '#ffc070', 0.32 + 0.03 * Math.sin(T * 7)); mossGlow(c, 0, 66, 40, '#fff0c0', 0.8);
    c.beginPath(); c.moveTo(-14, 54); c.lineTo(14, 54); c.lineTo(8, 78); c.lineTo(-8, 78); c.closePath(); fs(c, '#ffe7a0', 2); c.beginPath(); c.moveTo(-18, 56); c.quadraticCurveTo(0, 40, 18, 56); c.closePath(); fs(c, '#c9a24a', 2);
    c.restore();
    const g = mossG();
    for (let i = 0; i < 4; i++) if (g > 0.25) mossGlow(c, 240 + i * 30, 292, 10, '#e6ff96', g * 0.8 * (0.7 + 0.3 * Math.sin(T * 3 + i)));
    mossDrawLantern(c, 560, 290, 0.6, mossLit() ? 'lit' : 'glass');
    // stove fire and kettle steam
    mossGlow(c, 400, 436, 30, '#ff8a3a', 0.5 + 0.12 * Math.sin(T * 11)); for (let i = 0; i < 3; i++) { c.fillStyle = i % 2 ? '#ffd25a' : '#ff7a3a'; ell(c, 392 + i * 8, 440 - Math.abs(Math.sin(T * 9 + i)) * 4, 3, 6); c.fill(); }
    for (let i = 0; i < 3; i++) { const k = (T * 0.45 + i / 3) % 1; c.fillStyle = `rgba(230,235,255,${0.45 * (1 - k)})`; circ(c, 436 + Math.sin(T * 2 + i) * 6 * k + k * 10, 380 - k * 60, 5 + k * 9); c.fill(); }
  },
  mid(c) {
    mossTiles(c, 'floor' + mossKey(), 0, 452, 960, 93, (cc) => {
      cc.fillStyle = '#4a2e26'; cc.fillRect(0, 460, 960, 150);
      for (let x = 0, i = 0; x < 960; x += 72, i++) { const col = ['#9c6a44', '#a87650', '#946240'][i % 3]; rr(cc, x, 458, 72, 16, 2); fs(cc, col, 2); cc.strokeStyle = shade(col, -0.25); cc.lineWidth = 1; cc.beginPath(); cc.moveTo(x + 6, 466); cc.quadraticCurveTo(x + 36, 463, x + 66, 467); cc.stroke(); cc.fillStyle = '#3a3350'; circ(cc, x + 5, 467, 1.2); cc.fill(); circ(cc, x + 67, 467, 1.2); cc.fill(); }
      cc.fillStyle = 'rgba(255,230,200,.15)'; cc.fillRect(0, 459, 960, 2);
      for (let y = 480; y < 610; y += 24) { cc.strokeStyle = 'rgba(10,4,20,.35)'; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(0, y); cc.lineTo(960, y); cc.stroke(); }
      // braided rug
      for (let k = 0; k < 4; k++) { rr(cc, 540 + k * 6, 456 + k, 220 - k * 12, 8, 4); fs(cc, ['#b04a5a', '#e8a04a', '#4a8ab0', '#b04a5a'][k], 1.5); }
    });
  },
  front(c) {
    // moonlight pouring in from the round window, with floating dust
    const L = mossLit(), a = (L ? 0.12 : 0.08) + 0.02 * Math.sin(T * 0.6);
    const lg = c.createLinearGradient(780, 170, 600, 470); lg.addColorStop(0, `rgba(200,220,255,${a})`); lg.addColorStop(1, 'rgba(200,220,255,0)');
    c.fillStyle = lg; c.beginPath(); c.moveTo(720, 110); c.lineTo(850, 230); c.lineTo(700, 470); c.lineTo(480, 470); c.closePath(); c.fill();
    for (let i = 0; i < 16; i++) { const x = 560 + hash(i) * 220 + Math.sin(T * 0.4 + i) * 12, y = 200 + ((hash(i + 4) * 260 + T * (4 + hash(i) * 6)) % 260); c.fillStyle = `rgba(235,240,255,${0.3 + 0.3 * Math.sin(T + i)})`; circ(c, x, y, 1.2); c.fill(); }
  },
  actors: [
    { name: 'Exit', door: 'moss_village', spawn: { x: 400, y: 240 }, x: 104, y: 460, w: 70, h: 100 },
    { name: 'Old Wick', x: 640, y: 460, look: MOSS_LOOKS.wick, voice: 0.72, talk: mossWickTalk, use(id) {
      if (id === 'moss_mended') { say([['Old Wick', 'Look at that seam! Gold as a sunrise. That will hold the moon itself. Take it up to the summit.', { mood: 'happy' }]]); return true; }
      if (id === 'moss_glass' || id === 'moss_sap') { say([['Old Wick', 'Glass plus sap equals mended glass. Combine them in your Backpack! I’d do it, but my hands shake. Not from age. From excitement.']]); return true; }
      if (id === 'moss_jar') { say([['Old Wick', `${mossFF()} of 5! Keep them warm and away from pickles. Actually, they like pickles. Never mind.`]]); return true; }
      if (id === 'moss_goggles') { say([['Old Wick', 'Dusk goggles! Clever. Very clever. I know someone who needs those more than I do.']]); return true; }
      return false;
    } },
    { name: 'Star Chart', x: 515, y: 200, w: 180, h: 130, read: { title: 'Wick’s notes on the Moon-fireflies', style: 'book', text: '*Boing* — loves anything springy. Lives for heights.\n*Glimmer* — shy. Likes dark corners and spiders (!).\n*Hum* — sings along to frogs. Badly.\n*Ripple* — water-lover. Naps on lily pads.\n*Old Ember* — the eldest. Always goes back to the old Moon Temple to think.\nNote to self: the Moonmoth comes when all five shine together. Buy more pickles.' } },
  ],
  pickups: [
    { key: 'moss_w1', coin: 5, x: 250, y: 276 }, { key: 'moss_w2', coin: 5, x: 320, y: 276 },
    
  ],
};

// ============================================================
// Glowpath Crossroads
// ============================================================
const MOSS_JOKES = [
  { right: 0, opts: ['Why was the pine tree in trouble? It was being knotty!', 'What do you call a sleeping dinosaur? A dino-snore!', 'Why don’t eggs tell jokes? They’d crack each other up.'],
    wrong: ['A dino-what? I’ve never met a dinosaur. I’m only three hundred.', 'I do not know any eggs personally. Next.'], good: 'Hrrk… hrrk… KNOTTY! Hrhrhrhr! Like a knot! In wood!' },
  { right: 2, opts: ['Why did the scarecrow win a prize? He was outstanding in his field.', 'What do you call a fish with no eyes? A fsh.', 'What did the tree say when spring came? What a re-LEAF!'],
    wrong: ['A field? Fields have no trees. Sad places, fields.', 'I don’t get it. I don’t have any fish.'], good: 'Re-LEAF! Oh! Oh, my bark! HOOHOOHOO!' },
  { right: 1, opts: ['Knock knock. Who’s there? Lettuce. Lettuce who? Lettuce in!', 'How do trees get on the internet? They LOG in!', 'Why was the math book sad? Too many problems.'],
    wrong: ['Lettuce is a plant, I’ll grant you. But it’s no TREE.', 'I don’t do math. I count rings. That’s different.'], good: 'They LOG in! BWAHAHAHAHA! *sniff* Oh dear, oh dear, I’m weeping!' },
];
function mossGnarlRound(i) {
  const J = MOSS_JOKES[i];
  return [{ choices: J.opts.map((o, k) => [o, k === J.right
    ? [() => setF('moss_gnarl_laugh', 1), ['Grandmother Gnarl', J.good, { mood: 'happy' }], () => setF('moss_gnarl_laugh', 0),
      ...(i < 2 ? [['Grandmother Gnarl', i === 0 ? 'Another! ANOTHER!' : 'One more! I can feel a tear coming!'], () => say(mossGnarlRound(i + 1))] : [
        () => { setF('moss_gnarl_laugh', 1); },
        [null, 'Fat golden tears roll down Grandmother Gnarl’s bark. Amber sap!'],
        ['Grandmother Gnarl', 'Oh, I haven’t laughed like that since the Great Acorn Drought. Here, sapling, catch my tears in this leaf.'],
        () => { setF('moss_gnarl_laugh', 0); setF('moss_gnarl_sap'); give('moss_sap'); if (!F('moss_gnarl_wrong')) badge('moss_puns'); },
        ['Grandmother Gnarl', 'Log in. LOG IN. Hoo hoo. I’m going to be chuckling about that one until next century.', { mood: 'happy' }],
      ])]
    : [() => { setF('moss_gnarl_grump', 1); setF('moss_gnarl_wrong'); }, ['Grandmother Gnarl', J.wrong[k < J.right ? k : k - 1]], ['Grandmother Gnarl', 'Not even a creak. Try another.'], () => { setF('moss_gnarl_grump', 0); say(mossGnarlRound(i)); }]]) }];
}
SCENES.moss_crossroads = {
  id: 'moss_crossroads', island: 'moss', name: 'Glowpath Crossroads', w: 2200, h: 540, ground: 'moss',
  grounds: [[0, 2200, 460]],
  exits: { left: { to: 'moss_village', spawn: { x: 1740, y: 1320 } }, right: { to: 'moss_pond', spawn: { x: 60, y: 460 } } },
  bg: mossSky,
  plats: [
    { x: 740, y: 370, w: 130, s: 'wood', draw: (c, p) => mossLogDraw(c, p.x, p.y, p.w) },
    { x: 1440, y: 360, w: 140, s: 'branch', draw: mossBranchDraw },
  ],
  back(c) {
    mossTiles(c, 'back' + mossKey(), 0, 0, 2200, 470, (cc) => {
      const g = mossG(), L = mossLit();
      mossFarTrunks(cc, [[60, 30], [700, 36], [1330, 30], [1980, 34]], 460);
      mossCurtain(cc, 620, -20, 80, 140, 11); mossCurtain(cc, 1700, -20, 120, 120, 12); mossCurtain(cc, 1250, -20, 60, 100, 13);
      mossTrunk(cc, 230, 460, -40, 80, '#2e2848'); mossTrunk(cc, 1500, 460, -40, 76, '#2e2848'); mossTrunk(cc, 2080, 460, -40, 90, '#352c50');
      mossCurtain(cc, 170, -10, 70, 150, 14); mossCurtain(cc, 2020, -10, 90, 180, 15);
      cc.beginPath(); cc.moveTo(1500, 460); cc.quadraticCurveTo(1496, 410, 1504, 370); cc.lineTo(1514, 370); cc.quadraticCurveTo(1508, 410, 1514, 460); cc.closePath(); fs(cc, '#4a3a5a', 2);
      // a glowing stepping-stone path through the crossroads
      for (let x = 20; x < 2200; x += 64) { const sx = x + hash(x) * 20; ell(cc, sx, 462, 18 + hash(x + 1) * 8, 3.5); fs(cc, '#5a5880', 1.5); }
      // the giant mushroom arch to the garden: two curling stems, a gilled cap, dripping glow
      const ag = cc.createRadialGradient(480, 380, 0, 480, 380, 80); ag.addColorStop(0, `rgba(255,170,230,${0.35 + 0.35 * g})`); ag.addColorStop(1, 'rgba(255,143,208,0)'); cc.fillStyle = ag; cc.beginPath(); cc.moveTo(432, 460); cc.lineTo(432, 330); cc.quadraticCurveTo(480, 300, 528, 330); cc.lineTo(528, 460); cc.closePath(); cc.fill();
      for (let i = 0; i < 10; i++) { cc.fillStyle = `rgba(255,220,250,${0.25 + 0.4 * g})`; circ(cc, 445 + hash(i) * 70, 340 + hash(i + 3) * 110, 1.5); cc.fill(); }
      for (const k of [-1, 1]) {
        cc.beginPath(); cc.moveTo(480 + k * 48 - 14, 462); cc.quadraticCurveTo(480 + k * 70, 380, 480 + k * 58 - 10, 300); cc.lineTo(480 + k * 58 + 12, 300); cc.quadraticCurveTo(480 + k * 82, 380, 480 + k * 48 + 14, 462); cc.closePath(); fs(cc, '#e2d8ee', 3);
        cc.strokeStyle = 'rgba(120,80,140,.25)'; cc.lineWidth = 1.5; for (let y = 320; y < 460; y += 22) { cc.beginPath(); cc.moveTo(480 + k * 54 - 10, y); cc.quadraticCurveTo(480 + k * 58, y + 4, 480 + k * 60 + 10, y); cc.stroke(); }
        mossGlowShroom(cc, 480 + k * 78, 462, 0.4, k > 0 ? MOSS_VIO : MOSS_PINK, g, k * 0.2);
      }
      cc.beginPath(); cc.ellipse(480, 318, 96, 14, 0, 0, Math.PI); cc.fillStyle = '#8a3a70'; cc.fill();
      cc.strokeStyle = 'rgba(255,170,230,.5)'; cc.lineWidth = 1.2; for (let i = -9; i <= 9; i++) { cc.beginPath(); cc.moveTo(480 + i * 4, 318); cc.lineTo(480 + i * 10, 330 - Math.abs(i) * 0.6); cc.stroke(); }
      cc.beginPath(); cc.moveTo(384, 322); cc.bezierCurveTo(390, 190, 570, 190, 576, 322); cc.quadraticCurveTo(480, 300, 384, 322); fs(cc, '#ff8fd0', 3);
      cc.strokeStyle = 'rgba(255,255,255,.4)'; cc.lineWidth = 3; cc.beginPath(); cc.moveTo(410, 280); cc.quadraticCurveTo(450, 228, 520, 226); cc.stroke();
      for (const [x, y, r] of [[430, 280, 7], [468, 250, 8], [520, 262, 7], [548, 296, 6], [452, 300, 4], [500, 290, 5]]) { mossGlow(cc, x, y, 14, '#ffffff', 0.3 + 0.3 * g); circ(cc, x, y, r); cc.fillStyle = '#fff'; cc.fill(); }
      cc.font = '800 14px Sniglet, Nunito, sans-serif'; cc.textAlign = 'center'; cc.textBaseline = 'middle';
      cc.strokeStyle = '#3a3350'; cc.lineWidth = 1.5; cc.beginPath(); cc.moveTo(430, 212); cc.lineTo(434, 196); cc.moveTo(530, 212); cc.lineTo(526, 196); cc.stroke();
      const bw = cc.measureText('Bouncecap Garden').width + 22; rr(cc, 480 - bw / 2, 196, bw, 22, 7); fs(cc, '#fff3d6', 2); cc.fillStyle = INK; cc.fillText('Bouncecap Garden', 480, 207);
      // the cave mouth: piled stones, moss, roots, webs, teeth of stone
      cc.beginPath(); cc.moveTo(1630, 462); cc.quadraticCurveTo(1626, 250, 1770, 238); cc.quadraticCurveTo(1914, 250, 1910, 462); cc.closePath(); fs(cc, '#4a4468', 4);
      for (let i = 0; i < 16; i++) { const a = Math.PI * (1.02 + i / 15 * 0.96), rx = 1770 + Math.cos(a) * 118, ry = 462 + Math.sin(a) * 200; cc.save(); cc.translate(rx, ry); cc.rotate(a + Math.PI / 2); rr(cc, -16, -12, 32, 24, 6); fs(cc, shade('#5a5478', (hash(i) - 0.5) * 0.3), 2); cc.restore(); }
      cc.beginPath(); cc.moveTo(1690, 462); cc.quadraticCurveTo(1694, 320, 1770, 312); cc.quadraticCurveTo(1846, 320, 1850, 462); cc.closePath(); cc.fillStyle = '#05030e'; cc.fill();
      const cg = cc.createRadialGradient(1770, 430, 0, 1770, 430, 90); cg.addColorStop(0, 'rgba(110,90,200,.25)'); cg.addColorStop(1, 'rgba(110,90,200,0)'); cc.fillStyle = cg; cc.fillRect(1690, 320, 160, 142);
      cc.fillStyle = L ? '#2f8a6e' : '#215a52'; for (let i = 0; i < 9; i++) { const a = Math.PI * (1.15 + i / 8 * 0.7); ell(cc, 1770 + Math.cos(a) * 112, 452 + Math.sin(a) * 196, 20, 8, a + Math.PI / 2); cc.fill(); }
      mossCurtain(cc, 1700, 270, 60, 50, 21); mossCurtain(cc, 1790, 262, 50, 40, 22);
      cc.strokeStyle = '#3a2e4a'; cc.lineWidth = 5; for (const [x, l] of [[1712, 60], [1790, 80], [1836, 50]]) { cc.beginPath(); cc.moveTo(x, 300); cc.bezierCurveTo(x + 10, 300 + l * 0.4, x - 8, 300 + l * 0.7, x + 4, 300 + l); cc.stroke(); }
      cc.strokeStyle = 'rgba(230,230,255,.55)'; cc.lineWidth = 1.2; for (let i = 0; i < 6; i++) { cc.beginPath(); cc.moveTo(1700, 330 + i * 4); cc.quadraticCurveTo(1730, 350 + i * 6, 1700 + i * 8, 360 + i * 10); cc.stroke(); }
      for (let i = 0; i < 5; i++) stalactite(cc, 1714 + i * 26, 318 + Math.abs(i - 2) * 4, 16 + hash(i) * 10, '#5a5478');
      sign(cc, 1960, 460, 'Pond →', '#c9a26a');
      sign(cc, 1640, 470, 'Webhollow', '#9a8ab8');
      // plants
      mossBells(cc, 620, 460, 80, MOSS_VIO); mossBells(cc, 1360, 460, 100, MOSS_PINK); mossBells(cc, 2140, 460, 90, MOSS_BLUE);
      mossReeds(cc, 860, 460, 6, MOSS_TEAL); mossReeds(cc, 1600, 460, 4, MOSS_LIME, 45); mossReeds(cc, 300, 460, 5, MOSS_VIO, 55);
      mossShrooms(cc, 660, 460, 1.0, '#9b7bff'); mossShrooms(cc, 1290, 460, 0.8); mossShrooms(cc, 1950, 460, 1.1, '#ff8fd0');
      mossFern(cc, 330, 462); mossFern(cc, 1580, 462, 1.1); mossFern(cc, 980, 462, 0.9, '#2a5a6a'); mossFern(cc, 1250, 462, 0.8, '#245a50'); mossFern(cc, 40, 462, 1.1);
      mossRock(cc, 900, 460, 54, 26); mossRock(cc, 1420, 460, 40, 20, '#3e3a5e');
      mossLampPost(cc, 1060, 460, 120);
    });
    for (const [x, l, p] of [[200, 140, 0], [280, 90, 1], [1470, 170, 2], [2050, 120, 3], [2130, 200, 4]]) mossVine(c, x, 0, l, p);
    // the arch breathes a little pink light
    mossGlow(c, 480, 380, 110, MOSS_PINK, 0.12 + 0.08 * Math.sin(T * 1.5) + 0.2 * mossG());
  },
  mid(c) {
    mossTiles(c, 'gr' + mossKey(), 0, 430, 2200, 115, (cc, b0, b1) => mossGround(cc, 0, 2200, 460, 'moss', 640, b0, b1));
    mossGroundGlow(c, 0, 2200, 460); mossMotes(c, 0, 2200, 220, 460, 26);
  },
  front(c) { mossMist(c, 0, 2200, 470, 0.07); },
  fore: mossFore,
  fx(c) { mossFlies(c, 24); },
  actors: [
    { name: 'Bouncecap Garden', door: 'moss_garden', spawn: { x: 200, y: 1120 }, x: 480, y: 460, w: 110, h: 150 },
    { name: 'Webhollow Grotto', door: 'moss_grotto', spawn: { x: 170, y: 460 }, x: 1770, y: 460, w: 140, h: 150 },
    { name: 'Signpost', x: 160, y: 460, w: 60, h: 100, read: { title: 'Glowpath Crossroads', style: 'sign', text: '↑ *Bouncecap Garden* — through the mushroom arch. Mind your head. Then mind your feet.\n→ *Croakmire Pond*, *Lilypad Run* and the *Old Moon Temple*.\n⌒ *Webhollow Grotto* — dark. Spiders. Bring a light. Or a friend. Or a friend with a light.\n← *Hollowbough Village*' }, draw(c) { rr(c, -4, -100, 8, 100, 2); fs(c, '#8a6040'); for (const [y, d, col] of [[-96, 1, '#d9a56a'], [-72, -1, '#c9a26a'], [-50, 1, '#9a8ab8']]) { c.beginPath(); c.moveTo(-30 * d, y); c.lineTo(34 * d, y); c.lineTo(44 * d, y + 9); c.lineTo(34 * d, y + 18); c.lineTo(-30 * d, y + 18); c.closePath(); fs(c, col, 2.5); } } },
    { name: 'Grandmother Gnarl', x: 1120, y: 460, w: 220, h: 300, bubbleY: 200, voice: 0.5,
      draw: (c, t) => mossDrawGnarl(c, t, { laugh: getF('moss_gnarl_laugh', 0), grump: getF('moss_gnarl_grump', 0) }),
      talk() {
        if (F('moss_gnarl_sap')) { say([['Grandmother Gnarl', rnd(['Hoo hoo. Log in. Still got it.', 'Come back with more tree jokes any time, sapling. I’m rooting for you.', 'Mind the sap. It’s sticky. That’s rather the point.'])]]); return; }
        say([
          ['Grandmother Gnarl', 'Hrrrmmm… a visitor. Speak up, sapling. My ears are full of beetles.'],
          { choices: [
            ['Could I have some amber sap?', [['Grandmother Gnarl', 'My amber only flows when I laugh till I cry. And nobody has made me laugh in three hundred years.'], ['Grandmother Gnarl', 'Squirrels are not funny. Owls think they are. They are wrong.'], ['Grandmother Gnarl', 'So. Tell me a joke, sapling. A GOOD one.'], () => say(mossGnarlRound(0))]],
            ['You’re a talking tree!', [['Grandmother Gnarl', 'And you’re a walking shrub. We all have our gifts.']]],
            ['Never mind.', [['Grandmother Gnarl', 'Hrrrm. Leaf me be, then.']]],
          ] },
        ]);
      } },
    { name: 'Sir Trundle', x: 760, y: 460, w: 80, h: 70, voice: 0.6, wander: [620, 1000, 8], draw: (c, t, a) => { c.save(); if ((a.face || 1) < 0) c.scale(-1, 1); mossDrawSnail(c, t); c.restore(); }, talk() {
      say([['Sir Trundle', mossLit() ? 'Good… heavens. Everything… is… glowing. I… shall… celebrate… by… moving… slightly… faster.' : rnd(['I… am… on… my… way… to… the… pond. I… set… off… last… spring.', 'Have… you… met… Grandmother… Gnarl? She… likes… puns. Groan-worthy… ones.', 'One… must… never… rush. Rushing… is… for… beetles.'])]]);
    } },
  ],
  pickups: [
    { key: 'moss_x1', coin: 5, x: 805, y: 336 }, { key: 'moss_x2', coin: 5, x: 1510, y: 326 },
    
  ],
};

// ============================================================
// Bouncecap Garden (vertical bounce platforming)
// ============================================================
function mossGiantShroom(c, x, gy, h, r, col, far = 0) {
  const g = mossG(), L = mossLit();
  const stemC = far ? mossMix('#8a7eb0', [22, 16, 52], 0.84) : mossMix('#a89cc8', [36, 26, 74], L ? 0.4 : 0.58);
  const capC = far ? mossMix(shade(col, -0.3), [30, 24, 70], 0.62) : shade(col, g > 0.5 ? 0 : -0.38 + 0.2 * g);
  // stem: slightly tapered, fibrous, with a frilled ring
  const sw = r * 0.18;
  c.beginPath(); c.moveTo(x - sw * 1.5, gy + 2); c.quadraticCurveTo(x - sw * 0.9, gy - h * 0.5, x - sw, gy - h); c.lineTo(x + sw, gy - h); c.quadraticCurveTo(x + sw * 0.9, gy - h * 0.5, x + sw * 1.5, gy + 2); c.closePath(); fs(c, stemC, far ? 0 : 3);
  if (!far) {
    c.save(); c.clip();
    c.strokeStyle = 'rgba(70,50,110,.18)'; c.lineWidth = 1.5; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(x + i * sw * 0.4, gy - h); c.quadraticCurveTo(x + i * sw * 0.55, gy - h * 0.5, x + i * sw * 0.7, gy); c.stroke(); }
    const lg = c.createLinearGradient(x - sw * 1.5, 0, x + sw * 1.5, 0); lg.addColorStop(0, 'rgba(20,10,40,.4)'); lg.addColorStop(0.5, 'rgba(20,10,40,0)'); lg.addColorStop(0.85, hexA(col, 0)); lg.addColorStop(1, hexA(col, 0.3)); c.fillStyle = lg; c.fillRect(x - sw * 2, gy - h, sw * 4, h);
    c.restore();
    for (let i = 0; i < h / 50; i++) { const yy = gy - 20 - i * 50 - hash(x + i) * 20; if (yy < gy - h + 20) break; mossGlow(c, x + (hash(i * 3 + x) - 0.5) * sw * 1.6, yy, 6, col, 0.25 + 0.5 * g); }
    const ry = gy - h + Math.min(90, h * 0.22);
    c.beginPath(); c.moveTo(x - sw * 1.1, ry - 6); c.quadraticCurveTo(x, ry - 12, x + sw * 1.1, ry - 6); c.lineTo(x + sw * 1.6, ry + 8); for (let k = 0; k <= 6; k++) c.lineTo(x + sw * 1.6 - k * sw * 3.2 / 6, ry + 8 + (k % 2 ? 4 : 0)); c.closePath(); fs(c, '#d8d0ea', 2);
  }
  mossGlow(c, x, gy - h - r * 0.3, r * 2, col, (far ? 0.12 : 0.22) * (0.4 + g));
  // gills under the cap
  c.beginPath(); c.ellipse(x, gy - h + 8, r, r * 0.12, 0, 0, Math.PI); c.fillStyle = shade(capC, -0.5); c.fill();
  if (!far) { c.strokeStyle = hexA(col, 0.4 + 0.3 * g); c.lineWidth = 1.2; for (let i = -9; i <= 9; i++) { c.beginPath(); c.moveTo(x + i * r * 0.03, gy - h + 8); c.lineTo(x + i * r * 0.105, gy - h + 8 + r * 0.1 * (1 - Math.abs(i) / 10)); c.stroke(); } }
  c.beginPath(); c.moveTo(x - r, gy - h + 10); c.bezierCurveTo(x - r * 1.02, gy - h - r * 1.05, x + r * 1.02, gy - h - r * 1.05, x + r, gy - h + 10); c.quadraticCurveTo(x, gy - h - 8, x - r, gy - h + 10);
  if (far) { c.fillStyle = capC; c.fill(); } else fs(c, capC, 3);
  // rim of light and glowing spots
  c.strokeStyle = `rgba(255,255,255,${far ? 0.1 : 0.25 + 0.2 * g})`; c.lineWidth = far ? 2 : 3; c.beginPath(); c.moveTo(x - r * 0.75, gy - h - r * 0.35); c.quadraticCurveTo(x - r * 0.2, gy - h - r * 0.8, x + r * 0.35, gy - h - r * 0.76); c.stroke();
  for (let i = 0; i < 7; i++) {
    const sx = x - r * 0.7 + hash(i + x) * r * 1.4, sy = gy - h - r * (0.12 + 0.55 * hash(i * 3 + x)), sr = r * (0.05 + hash(i * 7 + x) * 0.05);
    if (!far) mossGlow(c, sx, sy, sr * 3, '#ffffff', 0.15 + 0.3 * g);
    c.fillStyle = `rgba(255,255,255,${(far ? 0.15 : 0.35) + 0.4 * g})`; circ(c, sx, sy, sr); c.fill();
  }
  if (!far) { c.strokeStyle = hexA(col, 0.5); c.lineWidth = 1.5; for (let i = 0; i < 4; i++) { const dx = x - r * 0.8 + i * r * 0.55; c.beginPath(); c.moveTo(dx, gy - h + 10); c.lineTo(dx, gy - h + 18 + hash(i + x) * 18); c.stroke(); mossGlow(c, dx, gy - h + 20 + hash(i + x) * 18, 6, col, 0.3 + 0.5 * g); } }
  void L;
}
function mossSporeLights(c, x1, x2, y1, y2, n, col) {
  const g = mossG();
  for (let i = 0; i < n; i++) {
    const x = x1 + hash(i * 2.7) * (x2 - x1) + Math.sin(T * 0.5 + i) * 20, y = y2 - ((T * (8 + hash(i) * 10) + hash(i * 5) * (y2 - y1)) % (y2 - y1));
    const a = (0.2 + 0.5 * g) * (0.5 + 0.5 * Math.sin(T * 2 + i)); if (y < cam.y - 10 || y > cam.y + H + 10) continue; mossGlow(c, x, y, 8 + hash(i) * 6, col, a); c.fillStyle = hexA(col, a); circ(c, x, y, 1.5 + hash(i + 1) * 1.5); c.fill();
  }
}
SCENES.moss_garden = {
  id: 'moss_garden', island: 'moss', name: 'Bouncecap Garden', w: 1400, h: 1300, ground: 'moss',
  grounds: [[0, 1400, 1220]],
  bg(c) { mossSky(c, this); c.fillStyle = 'rgba(120,40,110,.12)'; c.fillRect(0, 0, W, H); },
  plats: [
    { x: 400, y: 1160, w: 110, s: 'mushroom', bounce: 1250, col: '#ff8fd0', stem: 60, draw: mossCapDraw },
    { x: 540, y: 880, w: 190, s: 'mushroom', col: '#9b7bff', stem: 340, draw: mossCapDraw },
    { x: 800, y: 820, w: 100, s: 'mushroom', bounce: 1150, col: '#ffb04a', stem: 400, draw: mossCapDraw },
    { x: 940, y: 580, w: 170, s: 'mushroom', col: '#62c6c9', stem: 640, draw: mossCapDraw },
    { x: 1180, y: 700, w: 170, s: 'mushroom', col: '#ff8fd0', stem: 520, draw: mossCapDraw },
    { x: 740, y: 470, w: 120, s: 'mushroom', crumble: 0.6, col: '#c9a06a', stem: 50, draw: mossCapDraw },
    { x: 440, y: 360, w: 230, s: 'mushroom', col: '#5ee6d0', stem: 860, draw: mossCapDraw },
    { x: 240, y: 390, w: 90, s: 'mushroom', bounce: 1300, col: '#9b7bff', stem: 70, draw: mossCapDraw },
    { x: 30, y: 170, w: 190, s: 'cloud' },
  ],
  back(c) {
    mossTiles(c, 'back' + mossKey(), 0, 0, 1400, 1230, (cc) => {
      const g = mossG();
      // far giants fading into the violet haze
      for (const [x, h, r, col] of [[60, 980, 120, '#62c6c9'], [560, 1150, 150, '#9b7bff'], [900, 760, 110, '#ff8fd0'], [1360, 1010, 140, '#ffb04a'], [1180, 560, 80, '#9b7bff'], [420, 620, 90, '#62c6c9']]) mossGiantShroom(cc, x, 1220, h, r, col, 1);
      cc.fillStyle = 'rgba(60,20,80,.25)'; cc.fillRect(0, 0, 1400, 1240);
      mossGiantShroom(cc, 150, 1220, 520, 150, '#9b7bff'); mossGiantShroom(cc, 1250, 1220, 380, 170, '#ff8fd0'); mossGiantShroom(cc, 980, 1220, 220, 90, '#ffb04a');
      mossGiantShroom(cc, 1320, 520, 200, 80, '#62c6c9');
      mossGiantShroom(cc, 330, 1220, 760, 110, '#ff8fd0'); mossGiantShroom(cc, 1080, 1220, 900, 130, '#9b7bff'); mossGiantShroom(cc, 760, 1220, 1080, 90, '#62c6c9');
      for (const [x, y, w, l] of [[240, 640, 60, 90], [1000, 300, 70, 110], [1180, 830, 70, 80], [690, 120, 50, 70]]) mossCurtain(cc, x, y, w, l, x);
      // a woven twig fence with flowers, seedlings, a watering can
      for (let x = 520; x <= 760; x += 20) { cc.beginPath(); cc.moveTo(x - 3, 1222); cc.lineTo(x - 2, 1180 - hash(x) * 8); cc.lineTo(x + 3, 1180 - hash(x) * 8); cc.lineTo(x + 4, 1222); cc.closePath(); fs(cc, '#a07a50', 1.8); }
      for (const y of [1192, 1206]) { cc.strokeStyle = '#7a5238'; cc.lineWidth = 4; cc.beginPath(); for (let x = 514; x <= 766; x += 10) cc.lineTo(x, y + Math.sin(x * 0.3) * 2.5); cc.stroke(); cc.strokeStyle = '#c9a26a'; cc.lineWidth = 1.5; cc.stroke(); }
      for (let i = 0; i < 10; i++) { const fx = 530 + i * 24, col = [MOSS_PINK, MOSS_VIO, MOSS_BLUE][i % 3]; cc.strokeStyle = '#2a6a5a'; cc.lineWidth = 1.5; cc.beginPath(); cc.moveTo(fx, 1222); cc.quadraticCurveTo(fx + 3, 1206, fx, 1196 - (i % 3) * 6); cc.stroke(); mossGlow(cc, fx, 1196 - (i % 3) * 6, 12, col, 0.2 + 0.5 * g); circ(cc, fx, 1196 - (i % 3) * 6, 4); cc.fillStyle = shade(col, -0.3 + 0.35 * g); cc.fill(); }
      cc.beginPath(); cc.moveTo(800, 1222); cc.lineTo(804, 1196); cc.lineTo(828, 1196); cc.lineTo(832, 1222); cc.closePath(); fs(cc, '#6a8aa8', 2); cc.beginPath(); cc.moveTo(828, 1204); cc.lineTo(848, 1190); cc.lineWidth = 4; cc.strokeStyle = '#6a8aa8'; cc.stroke();
      mossShrooms(cc, 860, 1220, 1.1, '#ff8fd0'); mossShrooms(cc, 1060, 1220, 0.9, '#9b7bff'); mossShrooms(cc, 30, 1220, 0.8, '#62c6c9');
      mossBells(cc, 200, 1220, 110, MOSS_PINK); mossBells(cc, 1160, 1220, 90, MOSS_VIO); mossReeds(cc, 940, 1220, 5, MOSS_PINK, 50); mossReeds(cc, 1340, 1220, 6, MOSS_TEAL);
      mossFern(cc, 460, 1222, 1, '#3a4a6a'); mossFern(cc, 1300, 1222, 0.9, '#3a4a6a');
      sign(cc, 300, 1220, 'Boing ↑', '#ffb0e0');
    });
    for (const [x, y, l, p] of [[200, 400, 200, 5], [880, 300, 160, 6], [1230, 760, 180, 7], [420, 700, 140, 8]]) mossVine(c, x, y, l, p, '#7a3a7a');
    for (const [x, l, p] of [[700, 160, 0], [1100, 220, 1], [320, 120, 2]]) if (cam.y < 260) mossVine(c, x, 0, l, p, '#7a3a7a');
    mossSporeLights(c, 0, 1400, 100, 1220, 50, '#ffb0e8');
  },
  mid(c) {
    mossTiles(c, 'gr' + mossKey(), 0, 1190, 1400, 115, (cc, b0, b1) => mossGround(cc, 0, 1400, 1220, 'moss', 1380, b0, b1));
    mossGroundGlow(c, 0, 1400, 1220); mossMotes(c, 0, 1400, 700, 1220, 24, [MOSS_PINK, MOSS_VIO, '#ffb0e8']);
  },
  front(c) { mossMist(c, 0, 1400, 1230, 0.08); },
  fore: mossFore,
  fx(c) { mossFlies(c, 20); },
  hazards: () => [flyer(830, 690, 110, 26, 0.8, mossDrawSpore, 14), flyer(560, 520, 70, 40, 0.7, mossDrawSpore, 14, 2)],
  actors: [
    { name: 'Garden Gate', door: 'moss_crossroads', spawn: { x: 480, y: 460 }, x: 90, y: 1220, w: 80, h: 110, draw(c) {
      const g = mossG(); mossGlow(c, 0, -50, 70, MOSS_PINK, 0.25 + 0.25 * g);
      c.fillStyle = 'rgba(255,170,230,.12)'; c.beginPath(); c.moveTo(-30, 0); c.lineTo(-30, -78); c.quadraticCurveTo(0, -112, 30, -78); c.lineTo(30, 0); c.fill();
      c.beginPath(); c.moveTo(-36, 0); c.lineTo(-36, -80); c.quadraticCurveTo(0, -120, 36, -80); c.lineTo(36, 0); c.lineWidth = 10; c.strokeStyle = '#2a1e36'; c.stroke(); c.lineWidth = 6; c.strokeStyle = '#d6cce6'; c.stroke();
      c.strokeStyle = '#2f7a5e'; c.lineWidth = 2.5; c.beginPath(); for (let a = 0; a <= 1; a += 0.05) { const x = a < 0.35 ? -36 : a > 0.65 ? 36 : -36 + (a - 0.35) / 0.3 * 72, y = a < 0.35 ? -a / 0.35 * 80 : a > 0.65 ? -(1 - a) / 0.35 * 80 : -80 - Math.sin((a - 0.35) / 0.3 * Math.PI) * 20; c.lineTo(x + Math.sin(a * 40) * 4, y); } c.stroke();
      for (const [x, y] of [[-36, -40], [36, -60], [-20, -98], [18, -100]]) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 7, y - 6, x + 12, y); c.quadraticCurveTo(x + 6, y + 4, x, y); c.fillStyle = '#3fa86a'; c.fill(); }
      c.beginPath(); c.moveTo(-22, -104); c.bezierCurveTo(-22, -128, 22, -128, 22, -104); c.quadraticCurveTo(0, -110, -22, -104); fs(c, '#ff8fd0', 2); c.fillStyle = '#fff'; circ(c, -8, -116, 3); c.fill(); circ(c, 8, -113, 2.5); c.fill();
    } },
    { name: 'Pillowpuff', x: 280, y: 1220, w: 70, h: 90, voice: 1.6, draw: (c, t) => mossDrawPillowpuff(c, t), talk() {
      if (F('moss_ff_garden')) { say([['Pillowpuff', mossLit() ? 'Boing! Boing boing! Everything is bouncy AND glowy now! Best night ever!' : rnd(['Boing. You caught Boing! He’ll be happier in the lantern. Boing.', 'The violet cap on the very top-left bounces the highest. Up to the clouds. Boing.'])]]); return; }
      say([
        ['Pillowpuff', 'Boing. Hello. I’m Pillowpuff. Everything in this garden is bouncy. Including my feelings.'],
        { choices: [
          ['How do I get up there?', [['Pillowpuff', 'Jump onto the spotty caps. They BOING you way up high. Hold the way you want to go while you fly.'], ['Pillowpuff', 'The cracked brown caps crumble if you dawdle. Don’t dawdle. Dawdling is for snails.']]],
          ['Seen a Moon-firefly?', [['Pillowpuff', 'Boing went boinging up to the very top cap. He loves heights. My glowcaps grow up there too. Take one, if you like. They’re good for reading.']]],
          ['Why are you called Pillowpuff?', [['Pillowpuff', 'Squeeze me. Go on. …See? Like a pillow. But puffier. Boing.']]],
        ] },
      ]);
    } },
  ],
  pickups: [
    mossFlyPickup('garden', 520, 312, [['me', 'Got you, Boing! You really are springy.']]),
    { key: 'moss_glowcapp', item: 'moss_glowcap', x: 630, y: 318 },
    mossBerryPickup('moss_berry1', 1290, 664),
    { key: 'moss_g1', coin: 5, x: 600, y: 846 }, { key: 'moss_g2', coin: 5, x: 680, y: 846 },
    { key: 'moss_g3', coin: 5, x: 1025, y: 546 }, 
    { key: 'secret_moss_cloud', coin: 25, secret: true, x: 125, y: 134 },
  ],
};

// ============================================================
// Webhollow Grotto (dark, light crystals, moonbeam mirrors)
// ============================================================
const MOSS_CRYSTALS = [
  { name: 'Blue Crystal', x: 380, y: 460, col: '#7fd6ff' },
  { name: 'Pink Crystal', x: 830, y: 340, col: '#ff8fd0' },
  { name: 'Green Crystal', x: 1260, y: 460, col: '#7dffb0' },
  { name: 'Violet Crystal', x: 1590, y: 320, col: '#b89bff' },
];
function mossCrystalDraw(c, t, col, lit) {
  if (lit) { const rg = c.createRadialGradient(0, -40, 0, 0, -40, 120); rg.addColorStop(0, hexA(col, 0.55)); rg.addColorStop(1, hexA(col, 0)); c.fillStyle = rg; circ(c, 0, -40, 120); c.fill(); }
  for (const [dx, h, w, r] of [[-16, 50, 16, -0.25], [14, 44, 14, 0.3], [0, 76, 22, 0]]) {
    c.save(); c.translate(dx, 0); c.rotate(r);
    c.beginPath(); c.moveTo(-w / 2, 0); c.lineTo(-w / 2, -h * 0.75); c.lineTo(0, -h); c.lineTo(w / 2, -h * 0.75); c.lineTo(w / 2, 0); c.closePath();
    fs(c, lit ? shade(col, 0.2) : shade(col, -0.62), 2.5);
    c.fillStyle = lit ? 'rgba(255,255,255,.6)' : 'rgba(255,255,255,.12)'; c.fillRect(-w / 2 + 3, -h * 0.7, 3, h * 0.6);
    c.restore();
  }
  rock(c, -30, 2, 60, 12, '#3a3456');
}
function mossDrawCaveStrip(c, w, h, k, L) {
  if (!k) { c.fillStyle = vgrad(c, 0, h, ['#0a0716', '#160f2c', '#0c0a18']); c.fillRect(0, 0, w, h); }
  const cols = k ? ['#1e1838', '#2a2250'] : ['#140f28', '#1c1638'], rim = k ? 'rgba(150,120,255,.3)' : 'rgba(120,100,220,.2)';
  // ceiling teeth
  c.fillStyle = cols[0]; c.beginPath(); c.moveTo(0, 0);
  for (let x = 0; x <= w; x += 30) { const d = hash(x * 0.37 + k) ; c.lineTo(x, (k ? 70 : 110) + d * (k ? 60 : 70)); if (d > 0.7) { c.lineTo(x + 8, (k ? 70 : 110) + d * 60 + 50 + d * 40); } }
  c.lineTo(w, 0); c.closePath(); c.fill();
  // floor ridges and stalagmites
  c.beginPath(); c.moveTo(0, h);
  for (let x = 0; x <= w; x += 30) { const d = hash(x * 0.53 + k * 3); c.lineTo(x, h - (k ? 120 : 160) - d * (k ? 60 : 70)); if (d > 0.75) c.lineTo(x + 10, h - (k ? 180 : 230) - d * 60); }
  c.lineTo(w, h); c.closePath(); c.fill();
  // stone columns
  for (let i = 0; i < (k ? 0 : 3); i++) { const x = (i + hash(i * 2 + k)) * w / 3, cw = 24 + hash(i + k) * 30; c.fillStyle = cols[1]; c.beginPath(); c.moveTo(x - cw, 0); c.quadraticCurveTo(x - cw * 0.3, h * 0.5, x - cw, h); c.lineTo(x + cw, h); c.quadraticCurveTo(x + cw * 0.3, h * 0.5, x + cw, 0); c.closePath(); c.fill(); c.strokeStyle = rim; c.lineWidth = 2; c.beginPath(); c.moveTo(x + cw, 0); c.quadraticCurveTo(x + cw * 0.3, h * 0.5, x + cw, h); c.stroke(); }
  if (k) { c.fillStyle = vgrad(c, 260, 540, ['rgba(60,40,120,0)', 'rgba(60,40,120,.18)']); c.fillRect(0, 260, w, 280); }
  // glow-worm "stars" on the far ceiling
  for (let i = 0; i < (k ? 40 : 70); i++) { const x = hash(i * 3.1 + k) * w, y = 10 + hash(i * 1.7 + k) * (k ? 120 : 160); mossGlow(c, x, y, k ? 5 : 4, i % 5 ? '#9ff0ff' : '#d8b0ff', L ? 0.8 : 0.5); }
}
function mossCaveBg(c, sc) {
  const L = mossLit();
  for (const [k, par] of [[0, 0.2], [1, 0.4]]) {
    const sp = mossSpr('cave' + k, 'cv' + L, 1200, 540, (cc, w, h) => mossDrawCaveStrip(cc, w, h, k, L), 1.5);
    const ox = -(((cam.x * par) % 1200) + 1200) % 1200;
    const r = sp.cv.height / 540, bands = k ? [[0, 200], [290, 250]] : [[0, 540]];
    for (const [y0, bh] of bands) { c.drawImage(sp.cv, 0, y0 * r, sp.cv.width, bh * r, ox, y0, 1200, bh); if (ox + 1200 < W) c.drawImage(sp.cv, 0, y0 * r, sp.cv.width, bh * r, ox + 1200, y0, 1200, bh); }
  }
  void sc;
}
// glow-worm threads hanging from a cave ceiling; drawn after the darkness so they shine (world coords)
function mossGlowWorms(c, x1, x2, ceil = 70, seed = 0) {
  const g = mossG();
  for (let x = x1 + 20; x < x2; x += (mossLit() ? 92 : 46)) {
    if (x < cam.x - 40 || x > cam.x + W + 40) continue;
    const h1 = hash(x * 0.71 + seed); if (h1 < 0.35) continue;
    const len = 30 + hash(x * 1.3 + seed) * 150, sw = Math.sin(T * 0.8 + x) * 3, top = ceil + hash(x * 2.1) * 30;
    c.strokeStyle = 'rgba(200,230,255,.22)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, top); c.quadraticCurveTo(x + sw * 0.5, top + len * 0.5, x + sw, top + len); c.stroke();
    const n = 2 + Math.floor(hash(x * 3.3) * 5);
    for (let i = 0; i < n; i++) { const u = (i + 1) / n, bx = x + sw * u * u, by = top + len * u, a = (0.6 + 0.35 * g) * (0.65 + 0.35 * Math.sin(T * 2 + x + i)); mossGlow(c, bx, by, 10, i % 3 ? '#9ff0ff' : '#c8b8ff', a); c.fillStyle = `rgba(235,255,255,${a})`; circ(c, bx, by, 1.6); c.fill(); }
  }
}
SCENES.moss_grotto = {
  id: 'moss_grotto', island: 'moss', name: 'Webhollow Grotto', w: 2200, h: 540, ground: 'cave',
  grounds: [[0, 2200, 460]],
  dark: true, darkColor: 'rgba(9,4,28,.82)',
  get playerLight() { return 150 + (mossLit() ? 120 : 0) + mossFF() * 8; },
  lights() {
    const L = [[1840, 250, 110], [210, 300, 70]]; if (!mossLit()) L.push([230, 430, 60], [1430, 430, 50], [2150, 430, 50], [650, 440, 46]);
    MOSS_CRYSTALS.forEach((k, i) => { if (F('moss_crystal' + i)) L.push([k.x, k.y - 40, 270]); else L.push([k.x, k.y - 30, 55]); });
    if (mossCrystals() >= 4) L.push([1050, 360, 200]);
    if (F('moss_beam')) L.push([2040, 300, 220], [1840, 200, 160]);
    if (mossLit()) L.push([700, 200, 260], [1450, 200, 260]);
    return L;
  },
  bg: mossCaveBg,
  plats: [
    { x: 760, y: 340, w: 150, s: 'rock' }, { x: 1520, y: 320, w: 150, s: 'rock' },
    { x: 540, y: 240, w: 100, s: 'rock' }, { x: 1700, y: 200, w: 110, s: 'rock' },
  ],
  walls: [{ x1: 2010, x2: 2050, top: -100, cond: () => !F('moss_beam') }],
  back(c) {
    mossTiles(c, 'back' + mossKey() + (F('moss_beam') ? 'b' : ''), 0, 0, 2200, 470, (cc) => {
      const g = mossG(), L = mossLit();
      // mid-distance stone columns and hanging silk
      for (const [x, w] of [[140, 40], [760, 54], [1500, 46], [1960, 40]]) { cc.fillStyle = '#1a1430'; cc.beginPath(); cc.moveTo(x - w, 0); cc.quadraticCurveTo(x - w * 0.4, 240, x - w * 1.3, 462); cc.lineTo(x + w * 1.3, 462); cc.quadraticCurveTo(x + w * 0.4, 240, x + w, 0); cc.closePath(); cc.fill(); cc.strokeStyle = 'rgba(140,110,240,.22)'; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(x + w, 0); cc.quadraticCurveTo(x + w * 0.4, 240, x + w * 1.3, 462); cc.stroke(); for (let y = 60; y < 440; y += 50) { cc.strokeStyle = 'rgba(0,0,0,.25)'; cc.beginPath(); cc.moveTo(x - w * 0.6, y); cc.quadraticCurveTo(x, y + 6, x + w * 0.6, y); cc.stroke(); } }
      // the ceiling: layered rock with drips
      cc.fillStyle = '#1e1834'; cc.beginPath(); cc.moveTo(0, -10); for (let x = 0; x <= 2200; x += 50) cc.lineTo(x, 40 + hash(x) * 50); cc.lineTo(2200, -10); cc.closePath(); cc.fill();
      cc.strokeStyle = 'rgba(150,120,255,.25)'; cc.lineWidth = 2; cc.beginPath(); for (let x = 0; x <= 2200; x += 50) cc.lineTo(x, 40 + hash(x) * 50); cc.stroke();
      cc.fillStyle = '#2a2248'; cc.beginPath(); cc.moveTo(0, -10); for (let x = 0; x <= 2200; x += 35) cc.lineTo(x, 18 + hash(x * 1.3) * 26); cc.lineTo(2200, -10); cc.closePath(); cc.fill();
      for (let x = 30; x < 2200; x += 90) { stalactite(cc, x + hash(x) * 40, 50 + hash(x) * 30, 30 + hash(x + 1) * 50, '#2e2650'); const dx = x + hash(x) * 40, dy = 50 + hash(x) * 30 + 30 + hash(x + 1) * 50; cc.fillStyle = 'rgba(180,220,255,.6)'; ell(cc, dx, dy + 4, 1.6, 2.6); cc.fill(); }
      for (let x = 60; x < 2200; x += 140) stalactite(cc, x + hash(x * 3) * 50, 40, 18 + hash(x + 7) * 24, '#3a3060');
      // cobwebs strung with dew
      cc.strokeStyle = 'rgba(220,220,255,.28)'; cc.lineWidth = 1.2;
      for (const [x, y, r] of [[300, 80, 70], [1150, 90, 90], [1950, 80, 60], [700, 120, 50], [1620, 70, 50]]) { for (let i = 0; i < 7; i++) { const a = Math.PI * 0.1 + i * Math.PI * 0.8 / 6; cc.beginPath(); cc.moveTo(x, y); cc.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); cc.stroke(); } for (let k = 1; k < 5; k++) { cc.beginPath(); for (let i = 0; i < 7; i++) { const a = Math.PI * 0.1 + i * Math.PI * 0.8 / 6, rr2 = r * k / 5 * (1 - (i % 2) * 0.06); cc.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } cc.stroke(); } for (let i = 0; i < 8; i++) { const a = Math.PI * 0.1 + hash(i + x) * Math.PI * 0.8, d = r * (0.3 + hash(i * 3 + x) * 0.6); cc.fillStyle = 'rgba(220,240,255,.7)'; circ(cc, x + Math.cos(a) * d, y + Math.sin(a) * d, 1.2); cc.fill(); } }
      // Auntie Eightknit's parlor: a rug, a stone tea table, yarn, a framed moth, the 14-foot scarf
      for (let k = 0; k < 4; k++) { ell(cc, 1080, 458, 170 - k * 34, 7 - k, 0); cc.fillStyle = ['#7a3a6a', '#c9a24a', '#5a7ac8', '#ff8fb8'][k]; cc.fill(); }
      for (let i = 0; i < 3; i++) { ell(cc, 960 + i * 60, 458, 24, 5); cc.fillStyle = 'rgba(255,240,250,.5)'; cc.fill(); for (let k = 0; k < 10; k++) { cc.fillStyle = 'rgba(255,240,250,.6)'; circ(cc, 960 + i * 60 + Math.cos(k / 10 * TAU) * 24, 458 + Math.sin(k / 10 * TAU) * 5, 1.6); cc.fill(); } }
      rr(cc, 1260, 420, 50, 12, 4); fs(cc, '#5a5478', 2); rr(cc, 1276, 432, 18, 28, 3); fs(cc, '#4a4468', 2);
      cc.beginPath(); cc.moveTo(1272, 420); cc.quadraticCurveTo(1270, 400, 1285, 398); cc.quadraticCurveTo(1300, 400, 1298, 420); cc.closePath(); fs(cc, '#ff8fb8', 1.8); cc.beginPath(); cc.moveTo(1298, 410); cc.quadraticCurveTo(1310, 404, 1312, 396); cc.lineWidth = 2.5; cc.strokeStyle = '#ff8fb8'; cc.stroke();
      rr(cc, 1180, 436, 40, 24, 8); fs(cc, '#a07a50', 2); for (const [x, col] of [[1188, '#62c6c9'], [1202, '#ffd25a'], [1214, '#ff8fb8']]) { circ(cc, x, 434, 7); fs(cc, col, 1.5); cc.strokeStyle = 'rgba(0,0,0,.2)'; cc.lineWidth = 1; cc.beginPath(); cc.arc(x, 434, 4, 0.3, 2.5); cc.stroke(); }
      cc.strokeStyle = 'rgba(230,230,255,.4)'; cc.lineWidth = 1; cc.beginPath(); cc.moveTo(880, 60); cc.lineTo(880, 210); cc.stroke(); rr(cc, 856, 210, 48, 56, 4); fs(cc, '#c9a24a', 2.5); rr(cc, 862, 216, 36, 44, 2); cc.fillStyle = '#2a2448'; cc.fill(); cc.save(); cc.translate(880, 240); cc.scale(0.1, 0.1); mossDrawMoonmoth(cc, 0, 1); cc.restore();
      cc.strokeStyle = '#ff8fb8'; cc.lineWidth = 7; cc.beginPath(); cc.moveTo(930, 70); cc.quadraticCurveTo(990, 150, 1040, 80); cc.quadraticCurveTo(1090, 170, 1150, 90); cc.quadraticCurveTo(1200, 160, 1240, 100); cc.stroke(); cc.strokeStyle = '#62c6c9'; cc.lineWidth = 2; cc.setLineDash([4, 6]); cc.stroke(); cc.setLineDash([]);
      for (const x of [930, 1040, 1150, 1240]) { cc.strokeStyle = 'rgba(230,230,255,.5)'; cc.lineWidth = 1; cc.beginPath(); cc.moveTo(x, 40); cc.lineTo(x, 80); cc.stroke(); }
      // moonbeam crack in the ceiling
      cc.fillStyle = '#04020a'; cc.beginPath(); cc.moveTo(1820, 40); cc.lineTo(1834, 90); cc.lineTo(1846, 70); cc.lineTo(1860, 40); cc.closePath(); cc.fill();
      cc.strokeStyle = 'rgba(220,235,255,.6)'; cc.lineWidth = 1.5; cc.beginPath(); cc.moveTo(1822, 40); cc.lineTo(1835, 86); cc.lineTo(1846, 68); cc.lineTo(1858, 40); cc.stroke();
      // crooked crystal mirrors on little stands
      for (const [x, r] of [[1800, 0.6], [1870, -0.4]]) { rr(cc, x - 3, 400, 6, 60, 2); fs(cc, '#5a4a6a', 2); rr(cc, x - 12, 454, 24, 6, 2); fs(cc, '#5a4a6a', 1.5); cc.save(); cc.translate(x, 396); cc.rotate(F('moss_beam') ? -0.7 : r); rr(cc, -18, -6, 36, 12, 3); fs(cc, '#c9a24a', 2); rr(cc, -15, -4, 30, 8, 2); fs(cc, '#cfeaff', 1.5); cc.fillStyle = 'rgba(255,255,255,.8)'; cc.fillRect(-12, -3, 10, 2); cc.restore(); }
      // glowing fungi and lichen
      mossShrooms(cc, 220, 460, 0.8, '#5ee6d0'); mossShrooms(cc, 1420, 460, 0.7, '#9b7bff'); mossShrooms(cc, 2150, 460, 0.7, '#ff8fd0'); mossShrooms(cc, 640, 460, 0.6, '#7fd6ff');
      for (const [x, y] of [[120, 300], [470, 200], [1000, 260], [1350, 180], [1700, 300], [2120, 220]]) for (let i = 0; i < 7; i++) mossGlow(cc, x + hash(i + x) * 50, y + hash(i * 3 + x) * 40, 6, MOSS_TEAL, 0.25 + 0.4 * g);
      mossRock(cc, 2080, 460, 110, 70, '#3a3456', false); mossRock(cc, 470, 460, 60, 30, '#2e2848', false); mossRock(cc, 1560, 460, 50, 24, '#2e2848', false);
    });
    // teacups on threads + the rocking chair keep moving
    for (let i = 0; i < 5; i++) { const x = 940 + i * 50, y = 150 + (i % 2) * 30; c.beginPath(); c.moveTo(x, 60); c.lineTo(x, y); c.strokeStyle = 'rgba(230,230,255,.5)'; c.lineWidth = 1; c.stroke(); c.save(); c.translate(x, y + 8); c.rotate(Math.sin(T + i) * 0.1); rr(c, -9, -6, 18, 14, 4); fs(c, ['#ff8fb8', '#fff3d6', '#62c6c9'][i % 3], 2); c.beginPath(); c.arc(10, 0, 4, -1.2, 1.2); c.lineWidth = 2; c.strokeStyle = '#3a3350'; c.stroke(); c.restore(); }
    c.save(); c.translate(1160, 460); c.rotate(Math.sin(T * 1.2) * 0.06); c.beginPath(); c.arc(0, 0, 40, Math.PI * 1.05, Math.PI * 1.95); c.lineWidth = 5; c.strokeStyle = '#8a5a3a'; c.stroke(); rr(c, -26, -60, 8, 50, 3); fs(c, '#8a5a3a', 2); rr(c, -26, -16, 48, 8, 3); fs(c, '#8a5a3a', 2); rr(c, -24, -56, 6, 40, 2); fs(c, '#ff8fb8', 1.5); rr(c, -18, -24, 34, 8, 3); fs(c, '#62c6c9', 1.5); c.restore();
    const beamA = F('moss_beam') ? 0.45 : 0.12 + 0.05 * Math.sin(T * 2);
    const lg = c.createLinearGradient(1840, 70, 1840, 400); lg.addColorStop(0, `rgba(230,240,255,${beamA})`); lg.addColorStop(1, `rgba(220,235,255,${beamA * 0.4})`);
    c.fillStyle = lg; c.beginPath(); c.moveTo(1830, 70); c.lineTo(1850, 70); c.lineTo(F('moss_beam') ? 2050 : 1880, F('moss_beam') ? 330 : 400); c.lineTo(F('moss_beam') ? 2010 : 1800, F('moss_beam') ? 350 : 400); c.closePath(); c.fill();
    for (let i = 0; i < 8; i++) { const u = (T * 0.08 + i / 8) % 1, x = lerp(1840, F('moss_beam') ? 2030 : 1840, u) + Math.sin(T + i) * 10, y = lerp(80, F('moss_beam') ? 340 : 400, u); c.fillStyle = `rgba(240,248,255,${0.5 * Math.sin(u * Math.PI)})`; circ(c, x, y, 1.3); c.fill(); }
  },
  mid(c) {
    mossTiles(c, 'gr' + mossKey(), 0, 430, 2200, 115, (cc, b0, b1) => mossGround(cc, 0, 2200, 460, 'cave', 640, b0, b1));
    if (!F('moss_beam')) {
      c.fillStyle = 'rgba(200,210,255,.08)'; c.fillRect(1990, 40, 80, 420);
      c.strokeStyle = 'rgba(230,235,255,.7)'; c.lineWidth = 1.4;
      for (const [cx, cy, R] of [[2030, 150, 70], [2030, 330, 90]]) {
        for (let i = 0; i < 12; i++) { const a = i * TAU / 12; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * R * (a > Math.PI * 0.5 && a < Math.PI * 1.5 ? 0.5 : 0.5), cy + Math.sin(a) * R); c.stroke(); }
        for (let r = 12; r <= R; r += 14) { c.beginPath(); for (let i = 0; i <= 12; i++) { const a = i * TAU / 12, rr2 = r + Math.sin(i * 3 + T) * 1.5; c.lineTo(cx + Math.cos(a) * rr2 * 0.5, cy + Math.sin(a) * rr2); } c.stroke(); }
      }
      for (const x of [1996, 2064]) { c.beginPath(); c.moveTo(x, 40); c.quadraticCurveTo(x + Math.sin(T + x) * 4, 250, x, 462); c.lineWidth = 2; c.stroke(); }
      c.lineWidth = 1.4;
      const rg = c.createRadialGradient(2030, 300, 0, 2030, 300, 60); rg.addColorStop(0, 'rgba(200,210,255,.25)'); rg.addColorStop(1, 'rgba(200,210,255,0)'); c.fillStyle = rg; circ(c, 2030, 300, 60); c.fill();
    }
  },
  front(c) { mossMist(c, 0, 2200, 470, 0.05); },
  fx(c) {
    if (!mossLit()) { c.save(); c.translate(-Math.round(cam.x), -Math.round(cam.y)); mossGlowWorms(c, 0, 2200, 50); c.restore(); }
    else mossFlies(c, 14);
  },
  hazards: () => {
    const sp = (c, t) => { c.scale(1.4, 1.4); drawSpider(c, t); };
    return [dropper(620, 70, 395, 1.3, sp), dropper(1380, 70, 395, 1.1, sp, 1.5), dropper(1955, 70, 395, 1.5, sp, 3)];
  },
  actors: [
    { name: 'Cave Mouth', door: 'moss_crossroads', spawn: { x: 1770, y: 460 }, x: 80, y: 460, w: 80, h: 140, draw(c) { const rg = c.createRadialGradient(0, -60, 0, 0, -60, 80); rg.addColorStop(0, 'rgba(120,140,220,.3)'); rg.addColorStop(1, 'rgba(120,140,220,0)'); c.fillStyle = rg; circ(c, 0, -60, 80); c.fill(); } },
    ...MOSS_CRYSTALS.map((k, i) => ({ name: k.name, x: k.x, y: k.y, w: 70, h: 90, get hint() { return F('moss_crystal' + i) ? k.name : `Look at: ${k.name}`; },
      draw: (c, t) => mossCrystalDraw(c, t, k.col, F('moss_crystal' + i)),
      talk() {
        if (F('moss_crystal' + i)) { say([[null, `The ${k.name.toLowerCase()} hums happily, glowing bright.`]]); return; }
        say([[null, 'A cold, dull crystal. You rub it with both hands… it warms… it tingles…'], () => { setF('moss_crystal' + i); sfx('magic'); sparkle(k.x, k.y - 50, k.col, 14); }, [null, `…and GLOWS! (${mossCrystals()} of 4 crystals lit)`],
          ...(mossCrystals() >= 4 ? [['Auntie Eightknit', 'LIGHT! Oh, glorious light! Come here, dearie, come see Auntie!', { mood: 'happy' }]] : [])]);
      } })),
    { name: 'Auntie Eightknit', x: 1050, y: 400, w: 110, h: 120, voice: 1.2, bubbleY: 270,
      draw: (c, t) => mossDrawAuntie(c, t, { scared: mossCrystals() < 4 && !mossLit() }),
      use(id) {
        if (id === 'moss_sparkbert') { say([['Auntie Eightknit', 'What a sweet little blinker. He belongs to the girl by the flying fish, doesn’t he? Take him home, dearie.']]); return true; }
        if (id === 'moss_shell') { say([['Auntie Eightknit', 'Dusk-beetle wings! Lovely and dark. They’d make fine spectacles, if you tied them together with something strong. Like my moonsilk!']]); return true; }
        return false;
      },
      talk() {
        const n = mossCrystals();
        if (!F('moss_met_auntie')) {
          say([
            ['Auntie Eightknit', 'WHO’S THERE?! Oh. Oh, it’s a little two-legs. Mind my doilies!', { mood: 'wow' }],
            ['Auntie Eightknit', 'I’m Auntie Eightknit. And yes, before you say it, I am a spider who is afraid of the dark.'],
            ['Auntie Eightknit', 'I know. I KNOW. My therapist is a moth. She’s very understanding.'],
            ['Auntie Eightknit', 'When the lantern went out, every glow crystal in my parlor went cold. They only wake up for warm hands. And I have eight cold feet.'],
            { choices: [
              ['I’ll wake your crystals up.', [['Auntie Eightknit', 'Would you, dearie? Blue by the entrance, pink up on the ledge, green by my rocking chair, violet on the far ledge.', { mood: 'happy' }]]],
              ['Have you seen a Moon-firefly?', [['Auntie Eightknit', 'Little Glimmer? She hid behind the web curtain at the back of the cave. My cousin Mabeline spun it. She spins when she’s nervous.'], ['Auntie Eightknit', 'Light my parlor first, dearie, and I’ll tell you how to get through.']]],
            ] },
            () => setF('moss_met_auntie'),
          ]);
          return;
        }
        if (n < 4) { say([['Auntie Eightknit', `${n} of 4 crystals glowing. Keep going, dearie! Blue, pink, green, violet.`], ...(F('moss_sparkbert_seen') ? [] : [['Auntie Eightknit', 'Oh, and a teeny firefly flew up to the high nook past the violet crystal. Blinking ever so sadly.'], () => setF('moss_sparkbert_seen')])]); return; }
        if (!F('moss_silk_given')) {
          say([
            ['Auntie Eightknit', 'Light! Glorious light! I can see my knitting! I was knitting a scarf. It is fourteen feet long. I couldn’t see when to stop.', { mood: 'happy' }],
            ['Auntie Eightknit', 'Here, take a spool of my moonsilk. Strongest thread in the Hollow. You never know when you’ll need to tie something important to something else important.'],
            () => { give('moss_silk'); setF('moss_silk_given'); },
            ['Auntie Eightknit', 'Now, little Glimmer. Only a moonbeam melts moonweb. There’s a crack in the ceiling by the curtain, and two crooked old crystal mirrors to steer the beam.'],
            ['Auntie Eightknit', 'Set the mirrors right, and the moonlight will do the rest.'],
          ]);
          return;
        }
        say([['Auntie Eightknit', mossLit() ? 'The whole cave is glowing! I may never be scared again! …Well. Of the dark. Brooms are still terrifying.' : F('moss_beam') ? 'The curtain’s melted! Go on, dearie, Glimmer is waiting.' : 'The moonbeam crack is at the back, by the curtain. Steer the light with the mirrors!']]);
      } },
    { name: 'Moonbeam Crack', x: 1840, y: 460, w: 120, h: 180, hint: 'Look at: the crooked mirrors', puzzle: () => mossMirrorPuzzle() },
  ],
  pickups: [
    mossFlyPickup('grotto', 2130, 400, [['me', 'Hello, Glimmer. It’s safe now. The moonlight melted the web.']]),
    { key: 'moss_sparkbertp', item: 'moss_sparkbert', x: 1760, y: 166, hidden: true },
    { key: 'moss_c1', coin: 5, x: 830, y: 306 }, { key: 'moss_c2', coin: 5, x: 1600, y: 286 },
    { key: 'secret_moss_web', coin: 25, secret: true, x: 590, y: 205, hidden: true },
  ],
};
function mossMirrorPuzzle() {
  const COLS = 8, ROWS = 5, CS = 64, OX = 64, OY = 72;
  const MIR = [[1, 2], [4, 2], [4, 0], [6, 0], [6, 3], [3, 0], [4, 4]];
  const ROCKS = [[5, 2], [3, 4], [0, 3], [7, 1], [2, 1], [5, 4], [0, 0]];
  const TARGET = [7, 3];
  const trace = (st) => {
    let x = 1, y = -1, dx = 0, dy = 1; const pts = [[OX + CS * 1.5, OY - 30]]; let hit = false;
    for (let n = 0; n < 60; n++) {
      x += dx; y += dy;
      if (x < 0 || y < 0 || x >= COLS || y >= ROWS) { pts.push([OX + CS * (x + 0.5) - dx * CS * 0.5, OY + CS * (y + 0.5) - dy * CS * 0.5]); break; }
      const cx = OX + CS * (x + 0.5), cy = OY + CS * (y + 0.5);
      if (x === TARGET[0] && y === TARGET[1]) { pts.push([cx, cy]); hit = true; break; }
      if (ROCKS.some((r) => r[0] === x && r[1] === y)) { pts.push([cx - dx * CS * 0.4, cy - dy * CS * 0.4]); break; }
      const mi = MIR.findIndex((m) => m[0] === x && m[1] === y);
      if (mi >= 0) { pts.push([cx, cy]); if (st.m[mi] === '/') { const t = dx; dx = -dy; dy = -t; } else { const t = dx; dx = dy; dy = t; } }
    }
    return { pts, hit };
  };
  return {
    title: 'The crooked crystal mirrors', w: 640, h: 420, solvedFlag: 'moss_beam', already: 'The moonbeam already shines on the curtain. It melted away.',
    hint: 'Click a crystal mirror to turn it. Steer the moonbeam from the crack to the web curtain’s heart-crystal.',
    init: () => ({ m: ['/', '\\', '\\', '/', '/', '/', '\\'] }),
    draw(c, st, t) {
      c.fillStyle = vgrad(c, 0, 420, ['#151028', '#0b0818']); c.fillRect(0, 0, 640, 420);
      rr(c, OX - 8, OY - 8, COLS * CS + 16, ROWS * CS + 16, 14); fs(c, '#221a3c', 3);
      for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { rr(c, OX + x * CS + 3, OY + y * CS + 3, CS - 6, CS - 6, 8); c.fillStyle = (x + y) % 2 ? '#2a2248' : '#262044'; c.fill(); }
      // crack
      c.fillStyle = '#04020a'; c.beginPath(); c.moveTo(OX + CS * 1.5 - 18, 0); c.lineTo(OX + CS * 1.5, OY - 6); c.lineTo(OX + CS * 1.5 + 18, 0); c.closePath(); c.fill();
      c.fillStyle = '#fbf3d2'; circ(c, OX + CS * 1.5, 14, 9); c.fill();
      for (const [x, y] of ROCKS) { const cx = OX + CS * (x + 0.5), cy = OY + CS * (y + 0.5); rock(c, cx - 24, cy + 20, 48, 40, '#5a5478'); }
      // web curtain + heart crystal at the target
      { const cx = OX + CS * (TARGET[0] + 0.5), cy = OY + CS * (TARGET[1] + 0.5); c.strokeStyle = 'rgba(230,235,255,.7)'; c.lineWidth = 1.4; for (let i = 0; i < 8; i++) { const a = i * TAU / 8; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * 30, cy + Math.sin(a) * 30); c.stroke(); } for (let r = 10; r <= 30; r += 10) { circ(c, cx, cy, r); c.stroke(); } c.beginPath(); c.moveTo(cx, cy - 14); c.lineTo(cx + 10, cy); c.lineTo(cx, cy + 14); c.lineTo(cx - 10, cy); c.closePath(); fs(c, '#ff8fd0', 2); }
      const { pts, hit } = trace(st);
      c.lineCap = 'round';
      for (const [lw, col] of [[16, 'rgba(220,235,255,.18)'], [8, 'rgba(230,240,255,.5)'], [3, '#ffffff']]) { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.lineWidth = lw; c.strokeStyle = col; c.stroke(); }
      const end = pts[pts.length - 1]; circ(c, end[0], end[1], hit ? 22 + Math.sin(t * 8) * 4 : 7); c.fillStyle = hit ? 'rgba(255,240,200,.8)' : 'rgba(255,255,255,.7)'; c.fill();
      MIR.forEach(([x, y], i) => {
        const cx = OX + CS * (x + 0.5), cy = OY + CS * (y + 0.5);
        circ(c, cx, cy, 25); fs(c, '#3a3060', 2.5);
        c.save(); c.translate(cx, cy); c.rotate(st.m[i] === '/' ? -Math.PI / 4 : Math.PI / 4);
        rr(c, -26, -6, 52, 12, 5); fs(c, '#cfeaff', 3); c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(-20, -3, 16, 3);
        c.restore();
      });
      c.font = '800 15px Nunito, sans-serif'; c.fillStyle = '#e8e0ff'; c.textAlign = 'left'; c.textBaseline = 'middle';
      c.fillText(hit ? 'The moonbeam strikes the heart-crystal!' : 'Moonlight from the crack…', 70, 405);
    },
    click(x, y, st) {
      const gx = Math.floor((x - OX) / CS), gy = Math.floor((y - OY) / CS);
      const mi = MIR.findIndex((m) => m[0] === gx && m[1] === gy);
      if (mi >= 0) { st.m[mi] = st.m[mi] === '/' ? '\\' : '/'; sfx('click'); }
    },
    check: (st) => trace(st).hit,
    onSolve() { say([[null, 'The moonbeam bounces mirror to mirror and strikes the web curtain’s heart. The moonweb sizzles, sparkles… and melts away like frost.'], () => { sfx('magic'); flash('#e8f0ff', 0.6); }, ['me', 'The way is open! There’s a soft glow behind it…']]); },
  };
}

// ============================================================
// Croakmire Pond (frog choir, music-memory puzzle)
// ============================================================
const MOSS_FROGS = [
  { name: 'Burt', col: '#4fb06a', note: 196, s: 1.25 },
  { name: 'Lula', col: '#4a8ad8', note: 262, s: 1.05 },
  { name: 'Fennel', col: '#e8708a', note: 330, s: 1.0 },
  { name: 'Tiny Pip', col: '#e8c84a', note: 392, s: 0.8 },
];
const MOSS_SONG = [0, 2, 1, 3, 2, 0];
function mossNote(i) { if (!AC || !soundOn) return; const f = MOSS_FROGS[i].note; tone(f, 0.45, 'triangle', 0.2); tone(f * 2, 0.25, 'sine', 0.06); }
function mossChoirPuzzle() {
  const LENS = [4, 5, 6];
  const FX = (i) => 170 + i * 120, FY = 250;
  return {
    title: 'Lead the Croakmire choir', w: 640, h: 400, solvedFlag: 'moss_choir', already: 'The choir already sang the Moon Song. Bravissimo!',
    hint: 'Watch which frog sings, then tap the frogs in the same order. Three phrases, each a little longer.',
    init: () => ({ round: 0, input: [], demoAt: null, demoI: -1, lit: [-1, 0], msg: 'Listen…', now: 0 }),
    draw(c, st, t) {
      st.now = t;
      const len = LENS[Math.min(st.round, 2)];
      if (st.demoAt == null) st.demoAt = t + 0.9;
      if (st.demoAt >= 0 && st.round < 3) {
        const k = Math.floor((t - st.demoAt) / 0.7);
        if (k >= 0 && k < len && k !== st.demoI) { st.demoI = k; mossNote(MOSS_SONG[k]); st.lit = [MOSS_SONG[k], t]; }
        if (k >= len) { st.demoAt = -1; st.demoI = -1; st.msg = 'Your turn! Tap the frogs in the same order.'; }
      }
      c.fillStyle = vgrad(c, 0, 400, ['#0d1838', '#1a3050', '#12334a']); c.fillRect(0, 0, 640, 400);
      for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,255,230,${0.3 + 0.4 * Math.abs(Math.sin(t + i))})`; c.fillRect(hash(i) * 640, hash(i + 3) * 140, 2, 2); }
      c.fillStyle = '#163c4a'; ell(c, 320, 330, 360, 90); c.fill();
      c.strokeStyle = 'rgba(160,220,255,.2)'; c.lineWidth = 2; for (let i = 0; i < 5; i++) { ell(c, 320, 330, 80 + i * 60 + (t * 20) % 60, 20 + i * 14); c.stroke(); }
      // maestro on the left
      c.save(); c.translate(64, 300); c.scale(0.9, 0.9); mossDrawMaestro(c, t, { conduct: st.demoAt >= 0 }); c.restore();
      MOSS_FROGS.forEach((f, i) => {
        const x = FX(i), on = st.lit[0] === i && t - st.lit[1] < 0.45;
        ell(c, x, FY + 34, 54, 16); fs(c, on ? '#7ad88a' : '#3fa86a', 2.5);
        if (on) { const rg = c.createRadialGradient(x, FY, 0, x, FY, 80); rg.addColorStop(0, hexA(f.col, 0.5)); rg.addColorStop(1, hexA(f.col, 0)); c.fillStyle = rg; circ(c, x, FY, 80); c.fill(); }
        c.save(); c.translate(x, FY + 30); mossDrawFrog(c, t, f.col, { s: f.s * 1.5, sing: on ? 1 - (t - st.lit[1]) / 0.45 : 0, closed: !on, specs: f.name === 'Tiny Pip' && !F('moss_pip_gave'), bow: i === 1 ? '#ff8fb8' : null }); c.restore();
        if (on) { c.fillStyle = '#fff6c8'; c.font = '800 28px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('♪', x + 30, FY - 70 - (t - st.lit[1]) * 40); }
        c.font = '800 13px Nunito, sans-serif'; c.fillStyle = '#e8f0ff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(f.name, x, FY + 66);
      });
      // progress
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'left'; c.fillStyle = '#fff6e0'; c.fillText(`Phrase ${Math.min(st.round + 1, 3)} of 3`, 20, 26);
      for (let i = 0; i < len; i++) { circ(c, 160 + i * 26, 26, 8); fs(c, i < st.input.length ? '#ffd25a' : 'rgba(255,255,255,.15)', 2, '#fff6e0'); }
      c.textAlign = 'center'; c.fillStyle = '#fff6e0'; c.font = '700 16px Nunito, sans-serif'; c.fillText(st.msg, 320, 70);
      pzButton(c, 470, 10, 150, 36, 'Listen again', false);
    },
    click(x, y, st) {
      if (inRect(x, y, 470, 10, 150, 36)) { st.input = []; st.demoAt = st.now + 0.4; st.demoI = -1; st.msg = 'Listen…'; sfx('tick'); return; }
      if (st.demoAt >= 0 || st.round >= 3) return;
      const i = MOSS_FROGS.findIndex((f, k) => Math.hypot(x - FX(k), y - (FY + 4)) < 52);
      if (i < 0) return;
      mossNote(i); st.lit = [i, st.now];
      if (MOSS_SONG[st.input.length] === i) {
        st.input.push(i);
        if (st.input.length >= LENS[st.round]) {
          st.round++; st.input = [];
          if (st.round < 3) { st.msg = st.round === 1 ? 'Bravo! A longer phrase now… listen.' : 'Bravissimo! The final phrase… listen.'; st.demoAt = st.now + 1.3; st.demoI = -1; }
          else st.msg = 'MAGNIFICO!';
        }
      } else { sfx('wrong'); st.msg = 'A sour note! The Maestro winces. Listen again…'; st.input = []; st.demoAt = st.now + 1.3; st.demoI = -1; }
    },
    check: (st) => st.round >= 3,
    solveDelay: 1300,
    onSolve() {
      say([['Maestro Croakley', 'MAGNIFICO! The Moon Song, sung true on the darkest night this pond has ever seen!', { mood: 'happy' }],
        [null, 'The giant bell-flower at the end of the pond slowly unfurls. Inside, something yawns and begins to glow.'],
        () => { sfx('magic'); burst(1820, 330, ['#f4ff9e', '#fff'], 20); },
        ['Tiny Pip', 'We did it! We did it! I’m so happy I don’t even need a hat!', { mood: 'happy' }]]);
    },
  };
}
// water: cached body (depth, canopy reflection) + live ripples and a shimmering moon path
function mossWaterArt(c, x1, x2, y, bot) {
  const L = mossLit(), g = mossG();
  c.fillStyle = vgrad(c, y, bot, L ? ['#2a6a9a', '#163a5a', '#0c2238'] : ['#173c5c', '#0c2238', '#061424']); c.fillRect(x1, y, x2 - x1, bot - y);
  c.fillStyle = L ? 'rgba(10,40,60,.45)' : 'rgba(4,12,24,.5)'; for (let x = x1; x < x2; x += 60) { ell(c, x + 30, y + 10, 40 + hash(x) * 20, 6); c.fill(); }
  c.fillStyle = 'rgba(190,230,255,.25)'; c.fillRect(x1, y, x2 - x1, 2);
  for (let x = x1 + 30; x < x2; x += 90) { const col = MOSS_GLOWS[(x / 90 | 0) % 6]; mossGlow(c, x + hash(x) * 40, y + 14 + hash(x * 2) * 30, 20, col, 0.08 + 0.25 * g); }
}
function mossWaterLive(c, x1, x2, y, bot) {
  const a0 = Math.max(x1, cam.x - 20), a1 = Math.min(x2, cam.x + W + 20); if (a1 <= a0) return;
  const L = mossLit(), mx = cam.x + 770 - cam.x * 0.015;
  if (mx > x1 + 20 && mx < x2 - 20) {
    for (let i = 0; i < 9; i++) { const yy = y + 8 + i * 9, w = 26 - i * 1.5 + Math.sin(T * 3 + i * 1.7) * 6, xo = Math.sin(T * 1.6 + i) * 5; c.fillStyle = `rgba(255,248,214,${(L ? 0.5 : 0.38) * (1 - i / 10)})`; ell(c, mx + xo, yy, Math.max(4, w), 1.6); c.fill(); }
    mossGlow(c, mx, y + 20, 50, '#fff6d8', 0.18);
  }
  c.strokeStyle = 'rgba(190,235,255,.32)'; c.lineWidth = 1.6;
  for (let x = Math.floor(a0 / 70) * 70; x < a1; x += 70) { const xx = x + ((T * 14 + hash(x) * 70) % 70), yy = y + 10 + hash(x * 3) * (bot - y - 30); if (xx > x2 - 20 || xx < x1) continue; c.beginPath(); c.moveTo(xx, yy); c.quadraticCurveTo(xx + 12, yy - 2.5, xx + 24, yy); c.stroke(); }
  for (let i = 0; i < 10; i++) { const x = a0 + hash(i * 3.7) * (a1 - a0), yy = y + 4 + hash(i * 1.9) * 40, k = Math.max(0, Math.sin(T * 2.5 + i * 1.3)); if (k < 0.6) continue; mossGlow(c, x, yy, 6, '#ffffff', (k - 0.6) * 1.5); }
}
function mossBankRocks(c, x, y, d) {
  for (let i = 0; i < 4; i++) { const rx = x + d * (i * 12 - 6), ry = y + 6 + i * 16; ell(c, rx, ry, 16 - i * 2, 10); fs(c, shade('#4a4668', -i * 0.08), 2); c.fillStyle = mossLit() ? '#2f8a6e' : '#215a52'; ell(c, rx - d * 2, ry - 8, 9, 3); c.fill(); }
}
function mossCattailDraw(c, p) { mossPlatSpr(c, p, 16, 40, 60 + (470 - p.y), (cc, ox, oy) => mossCattailArt(cc, { x: ox, y: oy, w: p.w }, oy + (470 - p.y))); }
function mossCattailArt(c, p, gy = 470) {
  const g = mossG();
  for (let k = 0; k < 3; k++) { const x = p.x + 14 + k * 26; c.beginPath(); c.moveTo(x, p.y + 4); c.lineTo(x + (k - 1) * 2, gy); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2; c.strokeStyle = '#5a8a3a'; c.stroke();
    for (let u = 0.3; u < 0.95; u += 0.3) { const ly = p.y + (gy - p.y) * u, d = k % 2 ? 1 : -1; c.beginPath(); c.moveTo(x, ly); c.quadraticCurveTo(x + d * 10, ly - 12, x + d * 16, ly - 30); c.quadraticCurveTo(x + d * 6, ly - 10, x, ly + 6); c.fillStyle = '#3f7a3a'; c.fill(); } }
  ell(c, p.x + p.w / 2, p.y + 6, p.w / 2 + 6, 9); fs(c, '#6a9a4a', 2.5);
  c.strokeStyle = 'rgba(20,50,20,.4)'; c.lineWidth = 1.2; for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(p.x + p.w / 2, p.y + 6); c.lineTo(p.x + p.w / 2 + k * p.w * 0.18, p.y + (k % 2 ? 0 : 12)); c.stroke(); }
  for (let k = 0; k < 3; k++) { rr(c, p.x + 8 + k * 26, p.y - 22, 12, 24, 6); fs(c, '#7a4a2a', 2); c.fillStyle = 'rgba(255,220,180,.25)'; c.fillRect(p.x + 10 + k * 26, p.y - 18, 2, 14); c.strokeStyle = '#3a5a2a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(p.x + 14 + k * 26, p.y - 22); c.lineTo(p.x + 14 + k * 26, p.y - 30); c.stroke(); mossGlow(c, p.x + 14 + k * 26, p.y - 31, 6, MOSS_LIME, 0.2 + 0.5 * g); }
}
SCENES.moss_pond = {
  id: 'moss_pond', island: 'moss', name: 'Croakmire Pond', w: 1900, h: 540, ground: 'moss',
  grounds: [[0, 700, 460], [1150, 1900, 460]],
  kill: [[700, 1150, 478, '#7fd6ff']],
  exits: { left: { to: 'moss_crossroads', spawn: { x: 2140, y: 460 } }, right: { to: 'moss_river', spawn: { x: 60, y: 460 } } },
  bg: mossSky,
  plats: [
    { x: 740, y: 440, w: 100, s: 'leaf', draw: mossLilyDraw }, { x: 880, y: 432, w: 110, s: 'leaf', flower: true, draw: mossLilyDraw }, { x: 1030, y: 440, w: 100, s: 'leaf', draw: mossLilyDraw },
    { x: 820, y: 330, w: 80, s: 'leaf', draw: mossCattailDraw }, { x: 960, y: 230, w: 80, s: 'leaf', draw: mossCattailDraw },
  ],
  back(c) {
    mossTiles(c, 'back' + mossKey() + (F('moss_choir') ? 'o' : ''), 0, 0, 1900, 470, (cc) => {
      const g = mossG(), L = mossLit();
      mossFarTrunks(cc, [[520, 30], [1060, 40], [1820, 34]], 460);
      mossTrunk(cc, 260, 460, -40, 70, '#2e2848'); mossTrunk(cc, 1620, 460, -40, 60, '#2e2848');
      for (const [x, w, l] of [[180, 90, 190], [800, 120, 120], [960, 90, 80], [1560, 100, 170]]) mossCurtain(cc, x, -20, w, l, x);
      // the choir stage: stumps with rings and moss, a stringer of tiny lights
      for (let i = 0; i < 4; i++) { const x = 1480 + i * 80; cc.beginPath(); cc.moveTo(x - 30, 462); cc.lineTo(x - 27, 432); cc.lineTo(x + 27, 432); cc.lineTo(x + 30, 462); cc.closePath(); fs(cc, '#6a4a34', 2.5); cc.strokeStyle = 'rgba(20,8,20,.35)'; cc.lineWidth = 1.2; for (const k of [-14, 0, 14]) { cc.beginPath(); cc.moveTo(x + k, 436); cc.lineTo(x + k * 1.1, 460); cc.stroke(); } ell(cc, x, 432, 28, 7); fs(cc, '#c9a06a', 2); cc.strokeStyle = '#9a7a4a'; cc.lineWidth = 1; for (const r of [8, 15, 22]) { ell(cc, x, 432, r, r * 0.25); cc.stroke(); } cc.fillStyle = L ? '#2f8a6e' : '#215a52'; ell(cc, x - 20, 448, 8, 4); cc.fill(); }
      cc.beginPath(); cc.moveTo(1342, 462); cc.lineTo(1336, 420); cc.lineTo(1404, 420); cc.lineTo(1398, 462); cc.closePath(); fs(cc, '#6a4a34', 2.5); ell(cc, 1370, 420, 35, 8); fs(cc, '#c9a06a', 2); cc.strokeStyle = '#9a7a4a'; cc.lineWidth = 1; for (const r of [10, 20, 30]) { ell(cc, 1370, 420, r, r * 0.23); cc.stroke(); }
      for (const x of [1430, 1790]) { rr(cc, x - 3, 330, 6, 132, 2); fs(cc, '#5a3e2c', 1.8); }
      cc.strokeStyle = '#2a1e30'; cc.lineWidth = 1.5; cc.beginPath(); cc.moveTo(1430, 336); cc.quadraticCurveTo(1610, 390, 1790, 336); cc.stroke();
      // reeds and cattails on the banks
      for (const [x, s] of [[560, 1], [640, 0.8], [1250, 0.9], [1190, 0.7]]) { cc.save(); cc.translate(x, 460); cc.scale(s, s); for (let k = 0; k < 5; k++) { cc.beginPath(); cc.moveTo(k * 10 - 20, 0); cc.lineTo(k * 12 - 24 + (k - 2) * 3, -90 - k * 8); cc.lineWidth = 3; cc.strokeStyle = '#2f5a3a'; cc.stroke(); rr(cc, k * 12 - 28 + (k - 2) * 3, -110 - k * 8, 8, 22, 4); fs(cc, '#6a3e22', 1.5); } for (let k = 0; k < 4; k++) { cc.beginPath(); cc.moveTo(k * 8 - 14, 0); cc.quadraticCurveTo(k * 8 - 20, -40, k * 14 - 30, -64); cc.quadraticCurveTo(k * 8 - 14, -36, k * 8 - 10, 0); cc.fillStyle = '#245a40'; cc.fill(); } cc.restore(); }
      mossBells(cc, 1100, 460, 70, MOSS_BLUE); mossReeds(cc, 400, 460, 5, MOSS_TEAL); mossReeds(cc, 1700, 460, 5, MOSS_VIO, 50);
      mossShrooms(cc, 420, 460, 0.9, '#5ee6d0'); mossShrooms(cc, 1860, 460, 0.6, '#ff8fd0'); mossFern(cc, 120, 462, 1.2); mossFern(cc, 1180, 462); mossFern(cc, 1700, 462, 0.8, '#245a50');
      mossRock(cc, 330, 460, 50, 24);
      sign(cc, 1860, 460, 'River →', '#c9a26a');
    });
    mossTiles(c, 'water' + mossKey(), 690, 440, 470, 105, (cc) => { mossWaterArt(cc, 700, 1150, 470, 560); mossBankRocks(cc, 704, 466, 1); mossBankRocks(cc, 1146, 466, -1); });
    // the pond surface moves
    mossWaterLive(c, 700, 1150, 470, 560);
    // stage lights twinkle
    for (let i = 1; i < 12; i++) { const u = i / 12, x = lerp(1430, 1790, u), y = 336 + 54 * 4 * u * (1 - u) * 0.5 + 4; mossGlow(c, x, y, 10, ['#ffd25a', '#ff8fb8', '#62c6c9'][i % 3], 0.4 + 0.3 * Math.sin(T * 3 + i)); c.fillStyle = '#fff6d8'; circ(c, x, y, 1.6); c.fill(); }
    // bell-flower
    const open = F('moss_choir'), g = mossG();
    c.beginPath(); c.moveTo(1830, 460); c.quadraticCurveTo(1850, 380, 1820, 330); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3.5; c.strokeStyle = '#4f9a5a'; c.stroke();
    for (const k of [-1, 1]) { c.save(); c.translate(1838, 410 + k * 18); c.rotate(k * 0.6 - 0.3); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(14 * k, -10, 30 * k, 0); c.quadraticCurveTo(14 * k, 6, 0, 0); fs(c, '#3f8a4a', 1.5); c.restore(); }
    c.save(); c.translate(1820, 320); c.rotate(open ? -0.2 : 0.5);
    if (open) { mossGlow(c, 0, -30, 70, '#b48aff', 0.5); for (let k = 0; k < 5; k++) { c.save(); c.rotate(-0.9 + k * 0.45); ell(c, 0, -30, 14, 30); fs(c, '#b48aff', 2.5); c.fillStyle = 'rgba(255,255,255,.3)'; ell(c, -3, -36, 4, 16); c.fill(); c.restore(); } }
    else { c.beginPath(); c.moveTo(-26, 0); c.quadraticCurveTo(-30, -60, 0, -66); c.quadraticCurveTo(30, -60, 26, 0); c.quadraticCurveTo(0, 10, -26, 0); fs(c, '#8a6ac8', 2.5); c.strokeStyle = 'rgba(40,20,80,.35)'; c.lineWidth = 1.5; for (const k of [-12, 0, 12]) { c.beginPath(); c.moveTo(k, 2); c.quadraticCurveTo(k * 1.1, -30, k * 0.4, -62); c.stroke(); } const g2 = 0.3 + 0.2 * Math.sin(T * 2); mossGlow(c, 0, -20, 26, '#f0ffa0', g2); }
    c.restore(); void g;
  },
  mid(c) {
    mossTiles(c, 'gr' + mossKey(), 0, 430, 1900, 115, (cc, b0, b1) => { mossGround(cc, 0, 700, 460, 'moss', 640, b0, b1); mossGround(cc, 1150, 1900, 460, 'moss', 640, b0, b1); });
    mossGroundGlow(c, 0, 700, 460); mossGroundGlow(c, 1150, 1900, 460); mossMotes(c, 0, 1900, 260, 470, 24);
  },
  front(c) {
    // hollow log hiding the secret: bark, rings, moss, fungi
    const sp = mossSpr('pondLog', 'pl' + mossKey(), 200, 110, (cc) => {
      const g = mossG(), L = mossLit();
      rr(cc, 10, 20, 150, 76, 36); fs(cc, '#5a3e30', 3);
      cc.save(); rr(cc, 10, 20, 150, 76, 36); cc.clip(); cc.strokeStyle = 'rgba(20,8,20,.4)'; cc.lineWidth = 2; for (let k = 0; k < 6; k++) { cc.beginPath(); for (let x = 10; x < 160; x += 12) cc.lineTo(x, 30 + k * 11 + Math.sin(x * 0.07 + k) * 2); cc.stroke(); } cc.fillStyle = 'rgba(8,4,20,.35)'; cc.fillRect(10, 70, 150, 30); cc.restore();
      ell(cc, 160, 58, 22, 36); fs(cc, '#7a5a40', 3); ell(cc, 160, 58, 15, 28); cc.fillStyle = '#140a10'; cc.fill();
      for (let x = 22; x < 150; x += 18) { cc.fillStyle = L ? '#2f8a6e' : '#215a52'; ell(cc, x, 22, 12, 6); cc.fill(); cc.fillStyle = L ? '#56c79a' : '#347e68'; ell(cc, x + 2, 19, 6, 2.2); cc.fill(); }
      mossCurtain(cc, 30, 30, 50, 26, 3);
      mossGlowShroom(cc, 70, 22, 0.3, MOSS_TEAL, g); mossGlowShroom(cc, 84, 22, 0.2, MOSS_TEAL, g, 0.3);
      for (let i = 0; i < 3; i++) { cc.beginPath(); cc.ellipse(40 + i * 30, 60 + (i % 2) * 10, 10, 4, 0, Math.PI, 0); cc.closePath(); fs(cc, '#c98a5a', 1.5); }
    }, 2);
    c.drawImage(sp.cv, -10, 366, 200, 110);
    mossMist(c, 0, 1900, 476, 0.08);
  },
  fore: mossFore,
  fx(c) { mossFlies(c, 22); },
  hazards: () => [flyer(470, 350, 140, 24, 0.9, mossDrawGnats, 15)],
  actors: [
    { name: 'Music Stand', x: 1270, y: 460, w: 60, h: 110, get hint() { return F('moss_stand_lit') ? 'Music Stand' : 'Look at: Music Stand'; }, draw(c, t) {
      const lit = F('moss_stand_lit');
      if (lit) { const rg = c.createRadialGradient(0, -80, 0, 0, -80, 90); rg.addColorStop(0, 'rgba(94,230,208,.5)'); rg.addColorStop(1, 'rgba(94,230,208,0)'); c.fillStyle = rg; circ(c, 0, -80, 90); c.fill(); }
      c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -70); c.moveTo(-14, 0); c.lineTo(0, -16); c.lineTo(14, 0); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2.5; c.strokeStyle = '#c9a24a'; c.stroke();
      c.save(); c.translate(0, -84); c.rotate(-0.15); rr(c, -26, -18, 52, 34, 3); fs(c, '#efe6cc', 2.5); c.fillStyle = INK; for (let i = 0; i < 3; i++) { c.fillRect(-20, -10 + i * 9, 40, 1.2); circ(c, -14 + i * 14, -8 + i * 8, 2.5); c.fill(); } c.restore();
      if (lit) { c.save(); c.translate(18, -104); c.scale(0.45, 0.45); mushroom(c, 0, 0, 1, 1, '#5ee6d0'); c.restore(); }
      void t;
    }, use(id) {
      if (id !== 'moss_glowcap') return false;
      take('moss_glowcap');
      say([[null, 'You tuck the glowcap into the top of the music stand. Soft blue light spills over the sheet music.'], () => { setF('moss_stand_lit'); sfx('magic'); sparkle(1270, 380, '#5ee6d0', 14); },
        ['Maestro Croakley', 'LIGHT! I can see the notes! Choir, positions! Burt, stop eating the sheet music!', { mood: 'happy' }]]);
      return true;
    }, talk() { say([[null, F('moss_stand_lit') ? 'The Moon Song, written in very wobbly frog handwriting. It glows soft blue.' : 'A music stand with sheet music on it. Far too dark to read.']]); } },
    { name: 'Maestro Croakley', x: 1370, y: 420, w: 80, h: 100, voice: 0.6, draw: (c, t) => mossDrawMaestro(c, t, { conduct: !!(dlg && dlg.who === 'Maestro Croakley'), angry: !F('moss_stand_lit') }), talk() {
      if (F('moss_choir')) { say([['Maestro Croakley', mossLit() ? 'Tonight we perform the Moon Song for the Moonmoth herself! I may weep. Frogs weep a lot, actually. We’re very moist.' : 'Bravissimo, maestro! You have a fine ear. Two fine ears, in fact.', { mood: 'happy' }]]); return; }
      if (!F('moss_stand_lit')) {
        say([
          ['Maestro Croakley', 'SILENCE! …Oh. It’s already silent. Good. Excellent. Terrible, actually.'],
          ['Maestro Croakley', 'I am Maestro Croakley, conductor of the world-famous Croakmire Philharmonic. Famous in this pond, anyway.'],
          ['Maestro Croakley', 'And we cannot perform! It is too DARK to read the music! My choir, bless their slimy little hearts, cannot remember a single note without it.'],
          { choices: [
            ['Can’t they sing from memory?', [['Maestro Croakley', 'Memory? These are FROGS. Burt forgets he’s a frog twice a day. He tried to fly on Tuesday.']]],
            ['Have you seen a Moon-firefly?', [['Maestro Croakley', 'Little Hum flew into my bell-flower and fell fast asleep. She only wakes up for the Moon Song.'], ['Maestro Croakley', 'Which we cannot sing. In the DARK. Do you see my predicament?', { mood: 'angry' }]]],
          ] },
          ['Maestro Croakley', 'If only we had a gentle light for the music stand. Something soft. A glowing mushroom, perhaps. Not a torch. Frogs are damp, but dramatic.'],
        ]);
        return;
      }
      say([['Maestro Croakley', 'Bravissimo, we can SEE! Now, listen closely. I shall conduct the Moon Song, one phrase at a time.'], ['Maestro Croakley', 'You will lead the choir: tap each singer in the order they sing. Ready? And-a one, and-a two…'], () => openPuzzle(mossChoirPuzzle())]);
    } },
    ...MOSS_FROGS.map((f, i) => ({ name: f.name, x: 1480 + i * 80, y: 432, w: 50, h: 60, voice: 1.6 - i * 0.2 + (f.name === 'Tiny Pip' ? 0.6 : 0), passive: f.name !== 'Tiny Pip',
      draw: (c, t) => mossDrawFrog(c, t, f.col, { s: f.s, sing: F('moss_choir') ? Math.max(0, Math.sin(t * 3 + i * 1.5)) : 0, closed: !F('moss_stand_lit') && !F('moss_choir'), specs: f.name === 'Tiny Pip' && !F('moss_pip_gave'), bow: i === 1 ? '#ff8fb8' : null, hop: f.name === 'Tiny Pip' && F('moss_choir') }),
      talk: f.name !== 'Tiny Pip' ? undefined : function () {
        if (F('moss_pip_gave')) { say([['Tiny Pip', rnd(['Ribbit! I’m the best singer! Burt says HE is. Burt is wrong.', 'I don’t need a hat anymore. I have SINGING.'])]]); return; }
        if (F('moss_choir')) {
          say([['Tiny Pip', 'You helped us sing! I’m SO happy! Happy frogs don’t need hats!', { mood: 'happy' }], ['Tiny Pip', 'Here, have my wobbly-hat. Everything looks wobbly through it. I loved it. Goodbye, wobbly-hat.'], () => { give('moss_specs'); setF('moss_pip_gave'); }]);
          return;
        }
        say([['Tiny Pip', 'Ribbit! Do you like my fancy hat? I found it on a rock by the river. It makes everything look wobbly!'],
          { choices: [
            ['Those are spectacles, not a hat.', [['Tiny Pip', 'Spec-ta-cles? That’s a funny word for a hat.'], ['Tiny Pip', 'Finders keepers! …Unless something makes me SO happy I forget about hats. Like SINGING. But we can’t sing in the dark.', { mood: 'sad' }]]],
            ['Very fancy!', [['Tiny Pip', 'I KNOW. Burt is so jealous. Burt wears a leaf. A LEAF.', { mood: 'happy' }]]],
          ] }]);
      } })),
  ],
  pickups: [
    mossFlyPickup('pond', 1790, 400, [['Maestro Croakley', 'There she is! Hum, our little soprano. Off you go, darling. Sing for the lantern!']], () => F('moss_choir')),
    mossBerryPickup('moss_berry2', 1000, 194),
    { key: 'moss_p1', coin: 5, x: 790, y: 404 }, { key: 'moss_p2', coin: 5, x: 935, y: 396 }, 
    { key: 'secret_moss_log', coin: 20, secret: true, x: 60, y: 430, hidden: true },
  ],
};

// ============================================================
// Lilypad Run (moving lily pads over the river)
// ============================================================
function mossGulpHaz(x, period, ph, height = 210) {
  return hazard({ x, y: 600, t: ph, st: 0, update(dt) {
    this.t += dt; const k = this.t % period;
    if (k < 0.7) { this.st = 1; this.y = 600; }
    else if (k < 1.8) { const u = (k - 0.7) / 1.1; this.st = 2; this.up = u < 0.5; this.y = 492 - Math.sin(u * Math.PI) * height; if (hitCircle(this.x, this.y, 20)) hurt(this.x); if (!this.sp) { this.sp = true; splash(this.x, 480, '#9fe3ff'); } }
    else { this.st = 0; this.sp = false; }
  }, draw(c) {
    if (this.st === 1) { c.strokeStyle = 'rgba(200,240,255,.7)'; c.lineWidth = 2; for (let r = 0; r < 3; r++) { ell(c, this.x, 486, 10 + r * 10 + (T * 30) % 10, 3 + r * 2); c.stroke(); } }
    if (this.st === 2) { c.save(); c.translate(this.x, this.y); mossDrawGulp(c, T, this.up); c.restore(); }
  } });
}
function mossIslandDraw(c, p) {
  ell(c, p.x + p.w / 2, p.y + 18, p.w / 2 + 20, 26); fs(c, '#7a6a4a', 2.5);
  ell(c, p.x + p.w / 2, p.y + 6, p.w / 2 + 10, 12); fs(c, '#3fa88a', 2.5);
  mossGroundGlow(c, p.x, p.x + p.w, p.y);
}
SCENES.moss_river = {
  id: 'moss_river', island: 'moss', name: 'Lilypad Run', w: 2700, h: 540, ground: 'moss',
  grounds: [[0, 520, 460], [2150, 2700, 460]],
  kill: [[520, 2150, 485, '#9fe3ff']],
  exits: { left: { to: 'moss_pond', spawn: { x: 1840, y: 460 } }, right: { to: 'moss_temple', spawn: { x: 60, y: 460 } } },
  bg: mossSky,
  plats: [
    { x: 560, y: 440, w: 110, s: 'leaf', move: { ay: 5, spd: 2 }, draw: mossLilyDraw },
    { x: 760, y: 440, w: 110, s: 'leaf', move: { ax: 70, spd: 1.1 }, draw: mossLilyDraw, flower: true },
    { x: 990, y: 432, w: 100, s: 'leaf', crumble: 0.7, draw: mossLilyDraw },
    { x: 1140, y: 440, w: 90, s: 'leaf', move: { ax: 40, spd: 1.6, ph: 1 }, draw: mossLilyDraw },
    { x: 1250, y: 440, w: 200, s: 'leaf', draw: mossIslandDraw },
    { x: 1290, y: 330, w: 80, s: 'leaf', draw: mossCattailDraw }, { x: 1380, y: 230, w: 80, s: 'leaf', draw: mossCattailDraw },
    { x: 1500, y: 440, w: 100, s: 'leaf', move: { ax: 60, spd: 1.0 }, draw: mossLilyDraw },
    { x: 1720, y: 440, w: 110, s: 'leaf', move: { ax: 80, spd: 1.3, ph: 1 }, draw: mossLilyDraw, flower: true },
    { x: 1960, y: 440, w: 100, s: 'leaf', move: { ay: 6, spd: 2.2 }, draw: mossLilyDraw },
    { x: 2440, y: 340, w: 120, s: 'rock' }, { x: 2560, y: 220, w: 120, s: 'rock' },
  ],
  back(c) {
    mossTiles(c, 'back' + mossKey(), 0, 0, 2700, 470, (cc) => {
      const g = mossG(), L = mossLit();
      mossFarTrunks(cc, [[60, 30], [700, 34], [1450, 40], [2040, 30]], 470);
      // far bank: a dark reedy shore line above the water
      cc.fillStyle = L ? '#123244' : '#08182a'; cc.beginPath(); cc.moveTo(520, 472); for (let x = 520; x <= 2150; x += 30) cc.lineTo(x, 462 - hash(x) * 14); cc.lineTo(2150, 472); cc.closePath(); cc.fill();
      for (let x = 540; x < 2140; x += 22) { cc.strokeStyle = L ? '#1d4a50' : '#0e2a34'; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(x, 468); cc.lineTo(x + (hash(x) - 0.5) * 8, 440 - hash(x * 2) * 26); cc.stroke(); }
      // a ruined stone bridge far upstream, half swallowed by vines
      { const bc = L ? '#2a3466' : '#161e44', br = L ? 'rgba(190,210,255,.35)' : 'rgba(150,175,255,.22)';
        cc.fillStyle = bc; cc.beginPath(); cc.moveTo(860, 300); cc.lineTo(1260, 296); cc.lineTo(1262, 330); for (let k = 3; k >= 0; k--) { const ax = 880 + k * 96; cc.lineTo(ax + 92, 330); cc.quadraticCurveTo(ax + 46, 360 - 70, ax, 330); } cc.lineTo(860, 330); cc.closePath(); cc.fill();
        for (let k = 0; k <= 4; k++) { const px = 876 + k * 96; cc.fillRect(px - 8, 320, 16, 150); }
        cc.fillStyle = L ? '#1c2452' : '#111838'; cc.fillRect(1270, 296, 60, 6);
        cc.strokeStyle = br; cc.lineWidth = 1.5; cc.beginPath(); cc.moveTo(860, 300); cc.lineTo(1260, 296); cc.stroke();
        for (let k = 0; k < 9; k++) { const vx = 880 + k * 44 + hash(k) * 20; cc.strokeStyle = L ? '#1d4a50' : '#10303a'; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(vx, 300); cc.quadraticCurveTo(vx + 4, 330, vx - 2, 340 + hash(k * 2) * 60); cc.stroke(); mossGlow(cc, vx - 2, 342 + hash(k * 2) * 60, 7, MOSS_GLOWS[k % 6], 0.2 + 0.5 * g); }
        for (let k = 0; k < 6; k++) { const lx = 900 + k * 70; mossGlow(cc, lx, 292, 8, '#ffc870', 0.25 + 0.3 * g); } }
      mossTrunk(cc, 200, 460, -40, 76, '#2e2848'); mossTrunk(cc, 2300, 460, -40, 70, '#2e2848');
      for (const [x, w, l] of [[130, 80, 160], [700, 100, 110], [1200, 90, 90], [1880, 110, 130], [2240, 80, 150]]) mossCurtain(cc, x, -20, w, l, x);
      // Shellby's dock: planks, posts, a rope, a lantern and a little flag
      for (let i = 0; i < 5; i++) { rr(cc, 380 + i * 28, 446, 28, 14, 2); fs(cc, i % 2 ? '#946538' : '#a0703f', 2); }
      for (const x of [392, 500]) { rr(cc, x, 446, 10, 60, 2); fs(cc, '#6a4a30', 2); cc.strokeStyle = '#c9a26a'; cc.lineWidth = 1.5; cc.beginPath(); cc.moveTo(x, 466); cc.lineTo(x + 10, 470); cc.moveTo(x, 472); cc.lineTo(x + 10, 476); cc.stroke(); }
      rr(cc, 470, 392, 8, 56, 2); fs(cc, '#7a5238', 2);
      cc.strokeStyle = '#2a1e30'; cc.lineWidth = 1.5; cc.beginPath(); cc.moveTo(474, 396); cc.lineTo(490, 396); cc.lineTo(490, 404); cc.stroke(); mossGlow(cc, 490, 412, 26, '#ffc870', 0.5); rr(cc, 485, 404, 10, 14, 3); fs(cc, '#ffe7a0', 1.5);
      cc.beginPath(); cc.moveTo(474, 392); cc.lineTo(474, 372); cc.lineTo(456, 378); cc.lineTo(474, 384); fs(cc, '#62c6c9', 1.5);
      // cliff and waterfall source on the right: stratified rock with moss and ferns
      cc.beginPath(); cc.moveTo(2400, 462); cc.lineTo(2420, 300); cc.lineTo(2520, 200); cc.lineTo(2700, 120); cc.lineTo(2700, 462); cc.closePath(); fs(cc, '#3a3456', 3);
      cc.save(); cc.beginPath(); cc.moveTo(2400, 462); cc.lineTo(2420, 300); cc.lineTo(2520, 200); cc.lineTo(2700, 120); cc.lineTo(2700, 462); cc.closePath(); cc.clip();
      for (let y = 140; y < 470; y += 28) { cc.strokeStyle = 'rgba(10,6,24,.35)'; cc.lineWidth = 2; cc.beginPath(); for (let x = 2400; x < 2700; x += 30) cc.lineTo(x, y + Math.sin(x * 0.05 + y) * 4); cc.stroke(); }
      for (let i = 0; i < 18; i++) { const x = 2420 + hash(i) * 280, y = 200 + hash(i + 3) * 260; rr(cc, x, y, 30 + hash(i * 2) * 20, 16, 5); fs(cc, shade('#4a4468', (hash(i * 5) - 0.5) * 0.3), 1.5); }
      cc.restore();
      cc.strokeStyle = 'rgba(170,190,255,.35)'; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(2420, 300); cc.lineTo(2520, 200); cc.lineTo(2700, 120); cc.stroke();
      for (const [x, y] of [[2440, 290], [2500, 214], [2600, 168]]) { cc.fillStyle = L ? '#2f8a6e' : '#215a52'; ell(cc, x, y, 22, 6, -0.5); cc.fill(); mossFern(cc, x, y + 4, 0.5, '#245a50'); }
      sign(cc, 2200, 460, 'Temple →', '#c9a26a'); sign(cc, 80, 460, '← Pond', '#c9a26a');
      mossShrooms(cc, 300, 460, 0.9, '#5ee6d0'); mossFern(cc, 2190, 462); mossFern(cc, 40, 462, 1.1); mossBells(cc, 260, 460, 80, MOSS_PINK); mossReeds(cc, 2350, 460, 6, MOSS_TEAL); mossShrooms(cc, 2380, 460, 0.6, '#9b7bff');
    });
    mossTiles(c, 'water' + mossKey(), 500, 440, 1670, 105, (cc) => { const g = mossG();
      mossWaterArt(cc, 520, 2150, 470, 560);
      // old snags and stumps standing in the water, with glowing fungi
      for (const [x, h] of [[680, 50], [1180, 70], [1640, 40], [2080, 60]]) { cc.beginPath(); cc.moveTo(x - 10, 480); cc.lineTo(x - 7, 480 - h); cc.lineTo(x - 1, 474 - h); cc.lineTo(x + 3, 482 - h); cc.lineTo(x + 9, 480); cc.closePath(); fs(cc, '#3a2e44', 2); mossGlowShroom(cc, x + 7, 490 - h * 0.6, 0.18, MOSS_TEAL, g, 1.2); cc.fillStyle = 'rgba(190,235,255,.25)'; ell(cc, x, 482, 16, 3); cc.fill(); }
      for (let i = 0; i < 7; i++) { const fx = 600 + i * 230 + hash(i) * 60; mossGlow(cc, fx, 476, 14, MOSS_PINK, 0.2 + 0.4 * g); for (let k = 0; k < 6; k++) { cc.save(); cc.translate(fx, 476); cc.rotate(k * TAU / 6); ell(cc, 0, -4, 2, 4.5); cc.fillStyle = '#ffc0e0'; cc.fill(); cc.restore(); } }
      for (const [x, d] of [[520, 1], [2150, -1]]) { cc.beginPath(); cc.moveTo(x, 460); cc.quadraticCurveTo(x + d * 20, 480, x + d * 10, 560); cc.lineTo(x - d * 30, 560); cc.closePath(); fs(cc, '#2a3d58', 0); mossBankRocks(cc, x + d * 4, 466, d); }
    });
    mossWaterLive(c, 520, 2150, 470, 560);
  },
  mid(c) {
    mossTiles(c, 'gr' + mossKey(), 0, 430, 2700, 115, (cc, b0, b1) => { mossGround(cc, 0, 520, 460, 'moss', 640, b0, b1); mossGround(cc, 2150, 2700, 460, 'moss', 640, b0, b1); });
    mossGroundGlow(c, 0, 520, 460); mossGroundGlow(c, 2150, 2700, 460); mossMotes(c, 520, 2150, 300, 480, 22);
  },
  front(c) {
    // the waterfall (hides a ledge behind it)
    const x0 = 2530, x1 = 2700;
    const lg = c.createLinearGradient(x0, 0, x1, 0); lg.addColorStop(0, 'rgba(150,200,255,.7)'); lg.addColorStop(0.5, 'rgba(190,225,255,.78)'); lg.addColorStop(1, 'rgba(150,200,255,.7)');
    c.fillStyle = lg; c.beginPath(); c.moveTo(x0, 196); c.lineTo(x1, 120); c.lineTo(x1, 470); c.lineTo(x0, 470); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3;
    for (let i = 0; i < 12; i++) { const x = x0 + 8 + i * 14, o = (T * 260 + i * 37) % 80; for (let y = 110 - 80 + o; y < 460; y += 80) { if (y < 196 - (x - x0) * 0.45) continue; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 40); c.stroke(); } }
    c.strokeStyle = 'rgba(120,170,230,.4)'; c.lineWidth = 2; for (let i = 0; i < 6; i++) { const x = x0 + 14 + i * 28, o = (T * 200 + i * 53) % 120; c.beginPath(); c.moveTo(x, 200 + o); c.lineTo(x, 260 + o); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 8; i++) { circ(c, x0 + 10 + i * 22, 460 + Math.sin(T * 6 + i) * 4, 14); c.fill(); }
    for (let i = 0; i < 10; i++) { const k = (T * 0.6 + i / 10) % 1; c.fillStyle = `rgba(230,245,255,${0.4 * (1 - k)})`; circ(c, x0 + hash(i) * 170, 456 - k * 60, 4 + k * 10); c.fill(); }
    mossMist(c, 520, 2150, 490, 0.1);
  },
  fore: mossFore,
  fx(c) { mossFlies(c, 22); },
  hazards: () => [mossGulpHaz(900, 3.4, 0), mossGulpHaz(1840, 3.0, 1.4)],
  actors: [
    { name: 'Captain Shellby', x: 330, y: 460, w: 110, h: 100, voice: 0.55,
      draw: (c, t) => { c.save(); c.scale(-1, 1); mossDrawShellby(c, t, { specs: F('moss_specs_back'), sleepy: !F('moss_specs_back') }); c.restore(); },
      use(id) {
        if (id !== 'moss_specs') return false;
        take('moss_specs');
        say([[null, 'You perch the spectacles on Captain Shellby’s beak.'], ['Captain Shellby', 'Well, I’ll be barnacled. A PERSON! I thought you were a very polite mushroom.', { mood: 'wow' }],
          ['Captain Shellby', 'Thank ye kindly. Here, have a few coins I found in my shell. And from now on, Shellby’s Ferry runs both ways for you. Free of charge!', { mood: 'happy' }],
          () => { setF('moss_specs_back'); addCoins(20, this.x, this.y - 100); toast('Side quest done: Captain Shellby’s spectacles'); }]);
        return true;
      },
      talk() {
        if (!F('moss_met_shellby')) {
          say([
            ['Captain Shellby', 'Ahoy there! Who goes there? A heron? A hat stand? A very tall mushroom?'],
            ['me', 'I’m {name}. I’m a person.'],
            ['Captain Shellby', 'A person-shaped mushroom! Delightful. Captain Shellby, ferryman of Lilypad Run, at your service. Slowest ferry in the jungle, and proud of it.'],
            ['Captain Shellby', 'Except I can’t ferry anyone. I’ve lost my spectacles. Can’t tell a lily pad from a gulpfish’s mouth without ’em.', { mood: 'sad' }],
            { choices: [
              ['Where did you lose them?', [['Captain Shellby', 'Left ’em on a rock by the river while I napped. Woke up, gone! Last thing I saw was a blurry little yellow blob hopping off toward the pond. Ribbiting.']]],
              ['How do I cross without a ferry?', [['Captain Shellby', 'Hop the lily pads, same as the frogs. They drift side to side, so wait for a near one. The pale pad sinks if you stand on it too long.'], ['Captain Shellby', 'And mind the gulpfish! When you see ripples, they’re about to leap.']]],
            ] },
            () => setF('moss_met_shellby'),
          ]);
          return;
        }
        if (F('moss_specs_back')) {
          say([['Captain Shellby', 'All aboard Shellby’s Ferry! Slowest in the jungle!'], { choices: [
            ['Ferry me across the river.', [[null, 'You climb onto Shellby’s shell. He paddles… very… slowly… but you get there.'], () => goScene('moss_river', { x: 2240, y: 460 })]],
            ['Not right now.', [['Captain Shellby', 'Aye. I’ll be here. I’m always here. It’s very restful.']]],
          ] }]);
          return;
        }
        say([['Captain Shellby', has('moss_specs') ? 'Is that… are those… my SPECTACLES? Pop ’em on me, would you? (Use them on me.)' : 'Still blind as a boot. A blurry yellow ribbiting blob took my spectacles toward the pond.'], ['Captain Shellby', 'Mind the ripples, they mean gulpfish!']]);
      } },
    { name: 'Ferry Bell', x: 2230, y: 460, w: 50, h: 100, cond: () => F('moss_specs_back'), hint: 'Ring for Shellby’s Ferry',
      draw(c) { rr(c, -3, -90, 6, 90, 2); fs(c, '#7a5238', 2); rr(c, -16, -96, 32, 6, 2); fs(c, '#7a5238', 2); c.beginPath(); c.moveTo(-9, -66); c.quadraticCurveTo(-10, -86, 0, -88); c.quadraticCurveTo(10, -86, 9, -66); c.closePath(); fs(c, '#c9a24a', 2); },
      talk() { say([[null, 'Ding-ding! Far across the river, a sleepy voice calls “Comiiiiing…”'], { wait: 0.6 }, () => goScene('moss_river', { x: 440, y: 460 })]); } },
  ],
  pickups: [
    mossFlyPickup('river', 1420, 182, [['me', 'Ripple! Napping on a cattail, of course. Wake up, sleepyhead!']]),
    { key: 'moss_rubbotp', item: 'moss_rubbot', x: 1300, y: 400 },
    { key: 'moss_r2', coin: 5, x: 1040, y: 396 },
    { key: 'moss_r3', coin: 5, x: 2320, y: 425 }, { key: 'moss_r4', coin: 5, x: 2500, y: 306 },
    { key: 'secret_moss_falls', coin: 25, secret: true, x: 2625, y: 184 },
  ],
};

// ============================================================
// Old Moon Temple — steps and the Moon Door
// ============================================================
// stone courses with varied blocks, mortar, chips, moss on the top edge
function mossStoneWall(c, x, y, w, h, base, seed = 0, rowH = 24) {
  const L = mossLit(), g = mossG();
  c.fillStyle = shade(base, -0.25); c.fillRect(x, y, w, h);
  for (let r = 0, yy = y; yy < y + h; r++, yy += rowH) {
    const rh = Math.min(rowH, y + h - yy);
    for (let xx = x - (r % 2) * 22; xx < x + w; ) {
      const bw = 34 + hash(xx * 0.31 + r * 7 + seed) * 30, x0 = Math.max(x, xx), x1 = Math.min(x + w, xx + bw - 2);
      if (x1 - x0 > 3) { rr(c, x0 + 1, yy + 1, x1 - x0 - 1, rh - 2, 3); c.fillStyle = shade(base, (hash(xx + r * 3 + seed) - 0.5) * 0.16); c.fill(); c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(x0 + 2, yy + 2, x1 - x0 - 4, 2); c.fillStyle = 'rgba(10,4,24,.18)'; c.fillRect(x0 + 2, yy + rh - 5, x1 - x0 - 4, 3);
        if (hash(xx * 1.7 + r + seed) > 0.85) { c.strokeStyle = 'rgba(10,4,24,.4)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x0 + 6, yy + 3); c.lineTo(x0 + 12, yy + rh * 0.5); c.lineTo(x0 + 9, yy + rh - 3); c.stroke(); }
        if (hash(xx * 2.3 + r * 5 + seed) > 0.88) { c.fillStyle = L ? '#2f8a6e' : '#215a52'; ell(c, x0 + (x1 - x0) * 0.5, yy + rh - 2, 10, 3); c.fill(); c.fillStyle = `rgba(110,255,220,${0.2 + 0.5 * g})`; circ(c, x0 + (x1 - x0) * 0.5, yy + rh - 3, 1.2); c.fill(); } }
      xx += bw;
    }
  }
}
function mossTempleFacade(c) {
  const g = mossG(), L = mossLit();
  // stepped stone temple
  for (let i = 0; i < 4; i++) {
    const w = 880 - i * 150, x = 1000 - w / 2, y = 460 - 70 - i * 70, base = i % 2 ? '#5a5678' : '#625e82';
    rr(c, x, y, w, 74, 6); fs(c, base, 3);
    c.save(); rr(c, x, y, w, 74, 6); c.clip(); mossStoneWall(c, x, y + 10, w, 64, base, i * 13, 21);
    // carved meander band
    c.fillStyle = shade(base, 0.08); c.fillRect(x, y, w, 10); c.strokeStyle = 'rgba(20,10,40,.4)'; c.lineWidth = 1.5; c.beginPath(); for (let xx = x + 4; xx < x + w - 4; xx += 16) { c.moveTo(xx, y + 8); c.lineTo(xx, y + 3); c.lineTo(xx + 8, y + 3); c.lineTo(xx + 8, y + 6); } c.stroke();
    const lg = c.createLinearGradient(x, 0, x + w, 0); lg.addColorStop(0, 'rgba(10,4,24,.3)'); lg.addColorStop(0.2, 'rgba(10,4,24,0)'); lg.addColorStop(0.9, 'rgba(180,200,255,0)'); lg.addColorStop(1, 'rgba(180,200,255,.15)'); c.fillStyle = lg; c.fillRect(x, y, w, 74);
    c.restore();
    c.fillStyle = L ? '#2f8a6e' : '#215a52'; for (let xx = x + 20; xx < x + w; xx += 50 + hash(xx) * 40) { ell(c, xx, y + 1, 16 + hash(xx) * 14, 4); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.14)'; c.fillRect(x + 6, y + 1, w - 12, 2);
  }
  // crown block with a carved border, its five roundels (mixed up on purpose)
  rr(c, 820, 70, 360, 110, 10); fs(c, '#6a6690', 3);
  rr(c, 830, 80, 340, 90, 6); c.strokeStyle = 'rgba(20,10,40,.4)'; c.lineWidth = 3; c.stroke(); rr(c, 836, 86, 328, 78, 4); c.strokeStyle = 'rgba(255,255,255,.1)'; c.lineWidth = 1.5; c.stroke();
  for (const k of [-1, 1]) { c.beginPath(); c.moveTo(1000 + k * 190, 180); c.lineTo(1000 + k * 190, 60); c.lineTo(1000 + k * 170, 50); c.lineTo(1000 + k * 170, 180); c.closePath(); fs(c, '#5a5678', 2.5); }
  c.beginPath(); c.moveTo(800, 72); c.lineTo(1000, 26); c.lineTo(1200, 72); c.closePath(); fs(c, '#5a5678', 3);
  c.save(); c.translate(1000, 54); c.scale(0.12, 0.12); c.globalAlpha = 0.8; mossDrawMoonmoth(c, 0, 1); c.restore();
  [3, 6, 0, 7, 2].forEach((id, i) => { const x = 870 + i * 65; mossGlow(c, x, 125, 34, MOSS_TEAL, 0.1 + 0.35 * g); circ(c, x, 125, 27); fs(c, '#7d7a9c', 2); circ(c, x, 125, 24); fs(c, '#4a4668', 2); mossGlyph(c, id, x, 125, 15, `rgba(200,255,230,${0.35 + 0.5 * g})`); });
  // moth statues on carved pedestals
  for (const k of [-1, 1]) { const x = 1000 + k * 280; rr(c, x - 32, 440, 64, 20, 3); fs(c, '#6a6690', 2.5); rr(c, x - 26, 320, 52, 122, 4); fs(c, '#7d7a9c', 3); rr(c, x - 30, 314, 60, 12, 3); fs(c, '#8a86a8', 2.5); c.strokeStyle = 'rgba(20,10,40,.35)'; c.lineWidth = 1.5; for (let y = 340; y < 430; y += 22) { c.beginPath(); c.moveTo(x - 18, y); c.lineTo(x + 18, y); c.stroke(); }
    c.save(); c.translate(x, 300); c.scale(0.28, 0.28); c.globalAlpha = 0.9; mossDrawMoonmoth(c, 0, 1); c.restore(); c.fillStyle = 'rgba(70,70,100,.55)'; circ(c, x, 296, 50); c.fill(); c.fillStyle = L ? '#2f8a6e' : '#215a52'; ell(c, x - 10, 316, 20, 5); c.fill(); }
  // braziers on the terraces: cold coals, or green moonfire once the Hollow is lit
  for (const x of [700, 1300, 820, 1180]) { const y = x === 700 || x === 1300 ? 390 : 320; rr(c, x - 4, y - 18, 8, 18, 2); fs(c, '#4a4668', 1.5); c.beginPath(); c.moveTo(x - 16, y - 26); c.quadraticCurveTo(x, y - 12, x + 16, y - 26); c.closePath(); fs(c, '#c9a24a', 2); }
  // roots and vines clawing over the stones
  c.strokeStyle = '#3a2e4a'; c.lineWidth = 9; for (const [x0, d] of [[560, 1], [1440, -1]]) { c.beginPath(); c.moveTo(x0, 300); c.bezierCurveTo(x0 + d * 40, 330, x0 + d * 10, 400, x0 + d * 60, 462); c.stroke(); c.lineWidth = 5; c.beginPath(); c.moveTo(x0 + d * 20, 340); c.quadraticCurveTo(x0 + d * 70, 350, x0 + d * 100, 390); c.stroke(); c.lineWidth = 9; }
  for (const [x, w, l] of [[700, 60, 80], [1210, 70, 100], [840, 40, 50], [1100, 50, 60]]) mossCurtain(c, x, x < 1000 ? 180 : 180, w, l, x);
  // bushes on the crown
  for (const [x, y, r] of [[830, 66, 22], [1170, 64, 26], [1200, 74, 18]]) mossClump(c, x, y, r, L ? ['#14403a', '#1c5246', '#2e8a62'] : ['#0c2a28', '#123834', '#1c4e44'], x, 'rgba(150,210,255,.2)', true);
}
function mossGlyphPuzzle() {
  const SOL = [1, 5, 4, 3];
  return {
    title: 'The Moon Door', w: 600, h: 400, solvedFlag: 'moss_door', already: 'The Moon Door stands open.',
    hint: 'Click the arrows to turn each stone wheel. The Moon Chant rubbing tells the order.',
    init: () => ({ d: [0, 0, 0, 0] }),
    draw(c, st, t) {
      c.fillStyle = vgrad(c, 0, 400, ['#2a2648', '#1a1630']); c.fillRect(0, 0, 600, 400);
      circ(c, 300, 200, 190); fs(c, '#5a5678', 5); circ(c, 300, 200, 172); fs(c, '#4a4668', 3);
      for (let i = 0; i < 24; i++) { const a = i * TAU / 24; c.beginPath(); c.moveTo(300 + Math.cos(a) * 176, 200 + Math.sin(a) * 176); c.lineTo(300 + Math.cos(a) * 188, 200 + Math.sin(a) * 188); c.lineWidth = 2; c.strokeStyle = 'rgba(20,10,30,.4)'; c.stroke(); }
      for (let i = 0; i < 4; i++) {
        const x = 120 + i * 120;
        circ(c, x, 200, 46); fs(c, '#7d7a9c', 3); circ(c, x, 200, 36); fs(c, '#2e2a48', 2.5);
        mossGlyph(c, st.d[i], x, 200, 26, '#c8fff0');
        c.beginPath(); c.moveTo(x, 118); c.lineTo(x + 18, 140); c.lineTo(x - 18, 140); c.closePath(); fs(c, '#fff6e0', 3);
        c.beginPath(); c.moveTo(x, 282); c.lineTo(x + 18, 260); c.lineTo(x - 18, 260); c.closePath(); fs(c, '#fff6e0', 3);
        c.fillStyle = '#e8e0ff'; c.font = '700 12px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(MOSS_GLYPH_NAMES[st.d[i]], x, 300);
        c.fillStyle = 'rgba(255,255,255,.4)'; c.font = '800 13px Nunito, sans-serif'; c.fillText(String(i + 1), x, 96);
      }
      c.fillStyle = 'rgba(200,255,230,.6)'; c.font = '800 16px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('Sing the Moon Chant, and I shall open', 300, 360);
      void t;
    },
    click(x, y, st) {
      for (let i = 0; i < 4; i++) { const bx = 120 + i * 120; if (Math.abs(x - bx) < 34) { if (y > 108 && y < 150) { st.d[i] = (st.d[i] + 1) % 8; sfx('click'); } if (y > 250 && y < 292) { st.d[i] = (st.d[i] + 7) % 8; sfx('click'); } } }
    },
    check: (st) => st.d.every((v, i) => v === SOL[i]),
    onSolve() { say([[null, 'Clunk. Clunk. Clunk. CLUNK. The four wheels glow, and the great round door rolls aside with a deep stony grumble.'], () => { shake(6, 0.8); sfx('bong'); }, ['Juniper Pell', 'You did it! Oh, my notebook is going to need a bigger notebook!', { mood: 'happy' }]]); },
  };
}
SCENES.moss_temple = {
  id: 'moss_temple', island: 'moss', name: 'Old Moon Temple', w: 1900, h: 540, ground: 'stone',
  grounds: [[0, 1900, 460]],
  exits: { left: { to: 'moss_river', spawn: { x: 2640, y: 460 } } },
  bg: mossSky,
  ladders: [{ x: 1330, top: 200, bot: 460, style: 'vine' }],
  plats: [{ x: 1180, y: 200, w: 340, s: 'stone', draw: mossStoneDraw }, { x: 1600, y: 120, w: 110, s: 'rock' }],
  back(c) {
    mossTiles(c, 'back' + mossKey(), 0, 0, 1900, 470, (cc) => {
      const g = mossG(), L = mossLit();
      mossFarTrunks(cc, [[90, 30], [480, 26], [1560, 34]], 460);
      mossTrunk(cc, 220, 460, -40, 80, '#2e2848'); mossTrunk(cc, 1820, 460, -40, 70, '#2e2848');
      mossCurtain(cc, 150, -20, 90, 160, 31); mossCurtain(cc, 1760, -20, 80, 140, 32);
      mossTempleFacade(cc);
      // roof ledge supports: an old wall with two carved pilasters
      rr(cc, 1200, 214, 300, 246, 4); fs(cc, '#4e4a6c', 3);
      cc.save(); rr(cc, 1200, 214, 300, 246, 4); cc.clip(); mossStoneWall(cc, 1200, 214, 300, 246, '#4e4a6c', 77, 30); cc.restore();
      for (const x of [1214, 1486]) { rr(cc, x - 12, 214, 24, 246, 3); fs(cc, '#5e5a7c', 2); for (let y = 240; y < 450; y += 40) { cc.strokeStyle = 'rgba(20,10,40,.3)'; cc.lineWidth = 1.2; cc.beginPath(); cc.moveTo(x - 8, y); cc.lineTo(x + 8, y); cc.stroke(); } }
      // fallen statue head on its broken pillar
      rr(cc, 1630, 130, 50, 330, 4); fs(cc, '#5a5678', 3); cc.save(); rr(cc, 1630, 130, 50, 330, 4); cc.clip(); mossStoneWall(cc, 1630, 130, 50, 330, '#5a5678', 9, 34); cc.restore();
      cc.save(); cc.translate(1655, 200); circ(cc, 0, 0, 60); fs(cc, '#7d7a9c', 3);
      cc.strokeStyle = 'rgba(20,10,40,.3)'; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(-40, -30); cc.lineTo(-20, -8); cc.lineTo(-30, 20); cc.stroke();
      for (const k of [-1, 1]) { cc.beginPath(); cc.arc(k * 22, -6, 10, 0, Math.PI); cc.lineWidth = 3; cc.strokeStyle = INK; cc.stroke(); }
      cc.beginPath(); cc.arc(0, 22, 14, 0.2, Math.PI - 0.2); cc.stroke(); cc.fillStyle = '#2f7a5e'; ell(cc, -10, -52, 40, 12); cc.fill(); cc.fillStyle = L ? '#56c79a' : '#347e68'; ell(cc, -6, -56, 24, 5); cc.fill(); mossCurtain(cc, -46, -46, 30, 40, 5);
      cc.restore();
      // moss-grown stairs up to the Moon Door
      for (let i = 0; i < 3; i++) { rr(cc, 900 - i * 14, 440 + i * 7, 200 + i * 28, 9, 3); fs(cc, '#6a6690', 2); }
      sign(cc, 80, 460, '← River', '#c9a26a');
      mossShrooms(cc, 480, 460, 1, '#9b7bff'); mossFern(cc, 600, 462, 1.1); mossFern(cc, 1560, 462); mossShrooms(cc, 1760, 460, 0.8); mossBells(cc, 360, 460, 90, MOSS_BLUE); mossReeds(cc, 1140, 460, 4, MOSS_TEAL, 40); mossRock(cc, 1530, 460, 40, 22);
      for (let i = 0; i < 6; i++) { const x = 560 + i * 170; rr(cc, x, 452 - hash(i) * 6, 22 + hash(i) * 12, 10, 3); fs(cc, '#6d6a8c', 1.5); }
    });
    // moonfire in the braziers once the Hollow is lit; faint embers before
    for (const x of [700, 1300, 820, 1180]) { const y = (x === 700 || x === 1300 ? 390 : 320) - 26; if (mossLit()) { mossGlow(c, x, y - 8, 40, '#7dffb0', 0.6); for (let k = 0; k < 3; k++) { c.fillStyle = k % 2 ? '#b8ffe0' : '#7dffb0'; ell(c, x - 5 + k * 5, y - 6 - Math.abs(Math.sin(T * 8 + k + x)) * 6, 3.5, 8); c.fill(); } } else mossGlow(c, x, y + 2, 12, '#ff7a3a', 0.25 + 0.1 * Math.sin(T * 3 + x)); }
    for (const [x, l, p] of [[700, 200, 0], [760, 140, 1], [1240, 240, 2], [1100, 120, 3], [880, 180, 4]]) mossVine(c, x, 180, l, p);
  },
  mid(c) {
    mossTiles(c, 'gr' + mossKey(), 0, 430, 1900, 115, (cc, b0, b1) => mossGround(cc, 0, 1900, 460, 'stone', 640, b0, b1));
    // the Moon Door
    const open = F('moss_door'), g = mossG();
    mossGlow(c, 1000, 360, 140, MOSS_TEAL, 0.12 + 0.2 * g);
    circ(c, 1000, 360, 104); fs(c, '#2e2a4a', 4); circ(c, 1000, 360, 100); fs(c, '#3a3658', 3);
    for (let i = 0; i < 24; i++) { const a = i * TAU / 24; c.beginPath(); c.moveTo(1000 + Math.cos(a) * 90, 360 + Math.sin(a) * 90); c.lineTo(1000 + Math.cos(a) * 100, 360 + Math.sin(a) * 100); c.lineWidth = 2; c.strokeStyle = 'rgba(200,255,230,.18)'; c.stroke(); }
    if (open) { circ(c, 1000, 360, 88); c.fillStyle = '#0a0716'; c.fill(); mossGlow(c, 1000, 390, 90, '#ffe6a0', 0.35); c.save(); c.translate(1120, 372); circ(c, 0, 0, 88); fs(c, '#6a6690', 4); circ(c, 0, 0, 70); c.strokeStyle = 'rgba(20,10,40,.3)'; c.lineWidth = 2; c.stroke(); c.restore(); }
    else {
      circ(c, 1000, 360, 88); fs(c, '#6a6690', 3);
      circ(c, 1000, 360, 72); c.strokeStyle = 'rgba(20,10,40,.3)'; c.lineWidth = 2; c.stroke();
      for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + TAU / 16; c.beginPath(); c.moveTo(1000 + Math.cos(a) * 20, 360 + Math.sin(a) * 20); c.lineTo(1000 + Math.cos(a) * 70, 360 + Math.sin(a) * 70); c.strokeStyle = 'rgba(20,10,40,.22)'; c.lineWidth = 2; c.stroke(); }
      for (let i = 0; i < 4; i++) { const a = -Math.PI / 2 + i * TAU / 4, x = 1000 + Math.cos(a) * 52, y = 360 + Math.sin(a) * 52; circ(c, x, y, 22); fs(c, '#4a4668', 2.5); mossGlow(c, x, y, 16, MOSS_TEAL, 0.2 + 0.4 * g + 0.1 * Math.sin(T * 2 + i)); circ(c, x, y, 6); c.fillStyle = 'rgba(200,255,230,.4)'; c.fill(); }
      circ(c, 1000, 360, 14); fs(c, '#c9a24a', 2.5); c.fillStyle = 'rgba(255,255,255,.4)'; circ(c, 996, 356, 4); c.fill();
      c.fillStyle = mossLit() ? '#2f8a6e' : '#215a52'; ell(c, 960, 276, 24, 6); c.fill(); ell(c, 1050, 282, 16, 5); c.fill();
    }
    rr(c, 892, 452, 216, 12, 4); fs(c, '#7d7a9c', 2.5);
    mossGroundGlow(c, 0, 1900, 460); mossMotes(c, 0, 1900, 240, 460, 20);
  },
  front(c) { mossMist(c, 0, 1900, 470, 0.07); },
  fore: mossFore,
  fx(c) { mossFlies(c, 20); },
  hazards: () => [patrol(330, 640, 460, 70, mossDrawPrickle, 16)],
  actors: [
    { name: 'Moon Door', x: 1000, y: 460, w: 190, h: 200, cond: () => !F('moss_door'), puzzle: () => mossGlyphPuzzle(),
      use(id) {
        if (id === 'moss_rubbing') { openPuzzle(mossGlyphPuzzle()); return true; }
        if (id === 'moss_rubtop' || id === 'moss_rubbot') { say([['me', 'Half a chant won’t do. I should find the other half and put them together.']]); return true; }
        return false;
      } },
    { name: 'Moon Door ', hint: 'Go in: Moon Temple', door: 'moss_shrine', spawn: { x: 150, y: 460 }, x: 1000, y: 460, w: 170, h: 190, cond: () => F('moss_door') },
    { name: 'Juniper Pell', x: 700, y: 460, look: MOSS_LOOKS.juniper, voice: 1.0, use(id) {
      if (id === 'moss_rubbot') { say([['Juniper Pell', 'The bottom half! A bit river-y, but legible. Combine it with the top half in your Backpack!', { mood: 'happy' }]]); return true; }
      if (id === 'moss_rubbing') { say([['Juniper Pell', 'The complete Moon Chant! Now set the four wheels on the door to match. In order!', { mood: 'happy' }]]); return true; }
      return false;
    }, talk() {
      if (!F('moss_met_juniper')) {
        say([
          ['Juniper Pell', 'Oh! A fellow scholar? No? Well, you have a very scholarly elbow.'],
          ['Juniper Pell', 'Juniper Pell, Society of Mossy Antiquities. I’m studying this Moon Door. Earlier tonight a little old firefly flew straight in through its keyhole!'],
          ['Juniper Pell', 'The door opens with the Moon Chant: four moon-glyphs, in order. I made a charcoal rubbing of the chant from an altar stone…'],
          ['Juniper Pell', '…and then a gulpfish leapt out of the river and sneezed on me. Half the rubbing blew away over the water.', { mood: 'sad' }],
          ['Juniper Pell', 'Here’s the top half. Find the bottom half, put them together, and you’ll have the whole chant.'],
          () => { give('moss_rubtop'); setF('moss_met_juniper'); },
          { choices: [
            ['What’s a gulpfish?', [['Juniper Pell', 'Big mouth, bad manners. They leap out of the river at the worst moments. Watch for ripples.']]],
            ['Why study old things?', [['Juniper Pell', 'Because old things are just new things that have had more time to think. And they rarely interrupt.']]],
          ] },
          ['Juniper Pell', 'The bottom half floated off toward the reedy island in the middle of the river, I think.'],
        ]);
        return;
      }
      if (F('moss_door')) { say([['Juniper Pell', mossLit() ? 'The carvings are glowing! I’ve filled four notebooks. I may need a bookshelf. Or a bigger tree.' : 'It’s open! Be careful in there: the old builders loved swinging stones. And pressure plates. Mostly swinging stones.']]); return; }
      say([['Juniper Pell', has('moss_rubbing') ? 'You have the whole chant! Set the Moon Door’s wheels to match it.' : has('moss_rubbot') ? 'You found the bottom half! Combine the two halves in your Backpack.' : 'The bottom half of my rubbing blew toward the reedy island in the middle of the river.']]);
    } },
  ],
  pickups: [
    mossBerryPickup('moss_berry3', 1470, 164),
    { key: 'moss_t1', coin: 5, x: 1250, y: 165 }, { key: 'moss_t2', coin: 5, x: 1400, y: 165 }, 
    { key: 'secret_moss_statue', coin: 25, secret: true, x: 1655, y: 84 },
  ],
};

// ============================================================
// Hall of Moons (temple interior, pushable stones, pendulums)
// ============================================================
const MOSS_PLATES = [760, 1300];
function mossPlatePressed(px) { return crates.some((cr) => Math.abs(cr.x - px) < 46 && cr.y >= 458); }
function mossStoneBlock(c, cr) {
  const x = cr.x - cr.w / 2, y = cr.y - cr.h;
  rr(c, x, y, cr.w, cr.h, 6); fs(c, '#8a86a8', 3);
  rr(c, x + 6, y + 6, cr.w - 12, cr.h - 12, 4); c.strokeStyle = 'rgba(20,10,30,.35)'; c.lineWidth = 2; c.stroke();
  mossGlyph(c, cr.id === 'sA' ? 1 : 3, cr.x, y + cr.h / 2, 16, 'rgba(40,34,60,.65)');
  c.fillStyle = '#2f7a5e'; ell(c, x + 14, y + 2, 12, 4); c.fill();
}
SCENES.moss_shrine = {
  id: 'moss_shrine', island: 'moss', name: 'Hall of Moons', w: 1700, h: 540, ground: 'stone',
  grounds: [[0, 1700, 460]],
  plats: [
    { x: 1000, y: 330, w: 260, s: 'stone', draw: mossStoneDraw },
    { x: 440, y: 250, w: 70, s: 'stone', draw: mossStoneDraw },
    { x: 300, y: 150, w: 110, s: 'stone', draw: mossStoneDraw },
  ],
  crates: [
    { id: 'sA', x: 560, y: 460, w: 64, h: 64, limit: [200, 960], draw: mossStoneBlock },
    { id: 'sB', x: 1150, y: 330, w: 64, h: 64, limit: [1030, 1420], draw: mossStoneBlock },
  ],
  walls: [{ x1: 1450, x2: 1490, top: -100, cond: () => !F('moss_gate') }],
  bg(c) {
    c.fillStyle = vgrad(c, 0, H, ['#120e24', '#1c1834']); c.fillRect(0, 0, W, H);
    for (let i = 0; i < 6; i++) { const x = ((i * 260 - cam.x * 0.4) % 1560 + 1560) % 1560 - 100; c.fillStyle = 'rgba(200,220,255,.05)'; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 50, 0); c.lineTo(x + 180, H); c.lineTo(x + 90, H); c.closePath(); c.fill(); }
  },
  back(c) {
    mossTiles(c, 'back' + mossKey() + (F('moss_gate') ? 'g' : ''), 0, 0, 1700, 470, (cc) => {
      const g = mossG(), L = mossLit();
      mossStoneWall(cc, 0, 0, 1700, 460, '#2e2a48', 5, 46);
      // carved trim bands top and bottom
      rr(cc, 0, 6, 1700, 32, 0); fs(cc, '#3a3658', 0); cc.strokeStyle = 'rgba(10,4,24,.5)'; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(0, 38); cc.lineTo(1700, 38); cc.stroke(); cc.strokeStyle = 'rgba(255,255,255,.08)'; cc.beginPath(); cc.moveTo(0, 7); cc.lineTo(1700, 7); cc.stroke();
      rr(cc, 0, 410, 1700, 50, 0); fs(cc, '#26223e', 0); cc.strokeStyle = 'rgba(200,255,230,.12)'; cc.lineWidth = 1.5; cc.beginPath(); for (let x = 0; x < 1700; x += 20) { cc.moveTo(x, 424); cc.lineTo(x + 10, 416); cc.lineTo(x + 20, 424); } cc.stroke(); cc.strokeStyle = 'rgba(10,4,24,.5)'; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(0, 410); cc.lineTo(1700, 410); cc.stroke();
      // glyph frieze and roots breaking through the walls
      for (let i = 0; i < 26; i++) mossGlyph(cc, [0, 1, 2, 3, 2, 1][i % 6], 40 + i * 64, 22, 9, `rgba(200,255,230,${0.18 + 0.4 * g})`);
      for (const [x, d] of [[420, 1], [1180, -1], [1650, -1]]) { cc.strokeStyle = '#2a2036'; cc.lineWidth = 14; cc.beginPath(); cc.moveTo(x, 0); cc.quadraticCurveTo(x + d * 40, 90, x + d * 10, 170); cc.stroke(); cc.strokeStyle = '#3a2e4a'; cc.lineWidth = 9; cc.stroke(); cc.lineWidth = 4; cc.beginPath(); cc.moveTo(x + d * 30, 80); cc.quadraticCurveTo(x + d * 70, 110, x + d * 60, 160); cc.stroke(); for (let k = 0; k < 4; k++) mossGlow(cc, x + d * (10 + k * 8), 60 + k * 30, 6, MOSS_TEAL, 0.2 + 0.4 * g); }
      cc.fillStyle = '#2f7a5e'; for (let x = 20; x < 1700; x += 90) { ell(cc, x, 36, 30, 6); cc.fill(); }
      for (let x = 60; x < 1700; x += 180) mossCurtain(cc, x, 36, 40, 50 + hash(x) * 50, x);
      for (const x of [700, 1240]) { rr(cc, x - 44, 296, 88, 118, 42); fs(cc, '#3a3658', 3); rr(cc, x - 40, 300, 80, 110, 40); fs(cc, '#1a1630', 2.5); cc.save(); cc.translate(x, 370); cc.scale(0.16, 0.16); cc.globalAlpha = 0.6; mossDrawMoonmoth(cc, 0, 1); cc.restore(); mossGlow(cc, x, 360, 40, '#cfe0ff', 0.15 + 0.2 * g); }
      // mural of the Moonmoth over the lantern, in a gilded frame
      rr(cc, 552, 52, 376, 186, 12); fs(cc, '#c9a24a', 3); rr(cc, 560, 60, 360, 170, 10); cc.fillStyle = vgrad(cc, 60, 230, ['#1a1e50', '#2a3470', '#1c2a50']); cc.fill(); cc.strokeStyle = 'rgba(20,10,30,.6)'; cc.lineWidth = 2; cc.stroke();
      for (let i = 0; i < 30; i++) { cc.fillStyle = 'rgba(255,250,220,.6)'; cc.fillRect(566 + hash(i) * 348, 66 + hash(i + 4) * 90, 1.6, 1.6); }
      cc.fillStyle = '#141c42'; cc.beginPath(); cc.moveTo(560, 230); cc.lineTo(680, 170); cc.lineTo(740, 180); cc.lineTo(820, 160); cc.lineTo(920, 220); cc.lineTo(920, 230); cc.closePath(); cc.fill();
      for (const [x, y] of [[552, 52], [928, 52], [552, 238], [928, 238]]) { circ(cc, x, y, 7); fs(cc, '#e8c860', 2); }
      // pillars with capitals, bases and fluting
      for (const x of [500, 980, 1380, 1560]) { rr(cc, x - 22, 40, 44, 420, 6); fs(cc, '#4a4668', 3); for (const k of [-12, -4, 4, 12]) { cc.strokeStyle = 'rgba(10,4,24,.3)'; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(x + k, 64); cc.lineTo(x + k, 436); cc.stroke(); } cc.fillStyle = 'rgba(255,255,255,.07)'; cc.fillRect(x - 18, 40, 8, 420); rr(cc, x - 30, 40, 60, 22, 4); fs(cc, '#5a5678', 2.5); rr(cc, x - 30, 438, 60, 22, 4); fs(cc, '#5a5678', 2.5); cc.fillStyle = L ? '#2f8a6e' : '#215a52'; ell(cc, x - 8, 40, 20, 5); cc.fill(); }
      for (const x of [500, 980, 1380]) { cc.beginPath(); cc.moveTo(x - 24, 250); cc.quadraticCurveTo(x, 274, x + 24, 250); cc.closePath(); fs(cc, '#c9a24a', 2.5); rr(cc, x - 20, 248, 40, 6, 3); fs(cc, '#e8c860', 1.5); }
      // alcove frame and the idol niche
      rr(cc, 284, 34, 142, 128, 10); fs(cc, '#3a3658', 3); rr(cc, 290, 40, 130, 116, 8); fs(cc, '#221e3a', 3); cc.fillStyle = vgrad(cc, 40, 156, ['rgba(60,40,120,.4)', 'rgba(0,0,0,0)']); cc.fillRect(292, 42, 126, 112);
      // the gate and the altar
      door(cc, 74, 460, 60, 100, '#4a4668'); cc.strokeStyle = '#5a5678'; cc.lineWidth = 8; cc.beginPath(); cc.moveTo(68, 460); cc.lineTo(68, 386); cc.arc(104, 386, 36, Math.PI, 0); cc.lineTo(140, 460); cc.stroke();
      rr(cc, 1560, 420, 110, 40, 4); fs(cc, '#7d7a9c', 3); rr(cc, 1550, 410, 130, 14, 4); fs(cc, '#8a86a8', 2.5); cc.strokeStyle = 'rgba(20,10,40,.3)'; cc.lineWidth = 1.5; cc.beginPath(); cc.moveTo(1566, 454); cc.lineTo(1664, 454); cc.stroke();
      for (const x of [1556, 1674]) { rr(cc, x - 4, 380, 8, 30, 2); fs(cc, '#efe6cc', 1.5); }
    });
    const g = mossG();
    for (const x of [1556, 1674]) { mossGlow(c, x, 374, 18, '#ffd88a', 0.55 + 0.1 * Math.sin(T * 7 + x)); c.fillStyle = '#ffe7a0'; ell(c, x, 374 - Math.abs(Math.sin(T * 6 + x)) * 2, 3, 6); c.fill(); }
    c.save(); c.translate(740, 150); c.scale(0.36, 0.36); c.globalAlpha = 0.85; mossDrawMoonmoth(c, T * 0.3, 1); c.restore();
    mossDrawLantern(c, 740, 170, 0.3, 'lit');
    for (const x of [500, 980, 1380]) { const lit = F('moss_gate') || mossLit(); if (lit) { mossGlow(c, x, 232, 70, '#a0ffdc', 0.55); for (let k = 0; k < 3; k++) { c.fillStyle = k % 2 ? '#e0fff0' : '#b8ffe0'; ell(c, x - 6 + k * 6, 240 - Math.abs(Math.sin(T * 8 + x + k)) * 6, 5, 12 - k % 2 * 3); c.fill(); } } else { mossGlow(c, x, 246, 14, '#7dffb0', 0.15); } }
    c.fillStyle = `rgba(200,255,230,${0.3 + 0.4 * g})`; for (let i = 0; i < 3; i++) { mossGlyph(c, [1, 5, 4][i], 1585 + i * 30, 440, 9, `rgba(200,255,230,${0.4 + 0.4 * g})`); }
  },
  front(c) {
    for (const x of [300, 900, 1400]) { const a = 0.06 + 0.03 * Math.sin(T + x); c.fillStyle = `rgba(210,230,255,${a})`; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 60, 0); c.lineTo(x + 200, 460); c.lineTo(x + 100, 460); c.closePath(); c.fill(); }
    for (let i = 0; i < 12; i++) { const x = (hash(i) * 1700 + T * 8) % 1700, y = (hash(i + 3) * 460 + T * 6 * (1 + hash(i))) % 460; c.fillStyle = 'rgba(230,240,255,.35)'; circ(c, x, y, 1.5); c.fill(); }
  },
  mid(c) {
    mossTiles(c, 'gr' + mossKey(), 0, 430, 1700, 115, (cc, b0, b1) => mossGround(cc, 0, 1700, 460, 'stone', 640, b0, b1));
    MOSS_PLATES.forEach((px, i) => {
      const on = mossPlatePressed(px);
      rr(c, px - 44, 454 + (on ? 4 : 0), 88, 10, 3); fs(c, on ? '#7dffb0' : '#c9a24a', 2.5);
      mossGlyph(c, i ? 3 : 1, px, 470, 6, on ? '#7dffb0' : '#c9a24a');
    });
    if (!F('moss_gate')) {
      for (let x = 1452; x < 1490; x += 12) { rr(c, x, 30, 8, 432, 3); fs(c, '#8a86a8', 2); }
      rr(c, 1440, 24, 60, 18, 4); fs(c, '#6a6690', 2.5);
      for (let i = 0; i < 2; i++) { circ(c, 1470, 100 + i * 40, 10); fs(c, mossPlatePressed(MOSS_PLATES[i]) ? '#7dffb0' : '#3a3658', 2); }
    }
  },
  update() {
    if (!F('moss_gate') && mossPlatePressed(MOSS_PLATES[0]) && mossPlatePressed(MOSS_PLATES[1])) {
      setF('moss_gate'); sfx('lever'); shake(6, 0.6); sfx('bong');
      say([[null, 'Both plates sink with a heavy CLUNK. Somewhere, old gears groan. The stone gate rumbles up into the ceiling!'], ['me', 'Yes! Ancient engineering!']]);
    }
  },
  onCrate() { if (!F('moss_shrine_tip')) { setF('moss_shrine_tip'); toast('Push the moon-stones onto the glowing plates.'); } },
  hazards: () => [pendulum(890, 30, 330, 0.7, 1.6), pendulum(1360, 30, 320, 0.8, 1.9, 1.2)],
  actors: [
    { name: 'Exit', door: 'moss_temple', spawn: { x: 1000, y: 460 }, x: 104, y: 460, w: 70, h: 100 },
    { name: 'Stone Lever', x: 250, y: 460, w: 50, h: 70, hint: 'Pull: Stone Lever (resets the stones)', draw(c) { rr(c, -16, -14, 32, 14, 3); fs(c, '#6a6690', 2.5); c.save(); c.translate(0, -12); c.rotate(-0.5); rr(c, -3, -40, 6, 40, 2); fs(c, '#c9a24a', 2); circ(c, 0, -42, 7); fs(c, '#e8524a', 2); c.restore(); },
      talk() {
        if (F('moss_gate')) { say([[null, 'The lever is stuck fast. The gate is open anyway.']]); return; }
        say([[null, 'A lever carved with the words: “IF THOU HAST MESSED IT UP, PULL.”'], { choices: [
          ['Pull it (put both stones back where they started).', [() => { delete S.objs['moss_shrine:sA']; delete S.objs['moss_shrine:sB']; loadCrates(); sfx('lever'); shake(4, 0.4); }, [null, 'Grrrind… both moon-stones slide back to where they began.']]],
          ['Leave it.', []],
        ] }]);
      } },
    { name: 'Wall Carving', x: 820, y: 460, w: 100, h: 120, read: { title: 'A carving on the wall', style: 'sign', text: 'Two moons must rest upon two moons,\nand then the gate shall rise.\nThe thin moon walks the floor below;\nthe round moon falls from high.' } },
  ],
  pickups: [
    mossFlyPickup('shrine', 1610, 380, [[null, 'The oldest Moon-firefly blinks at you slowly, like a grandparent deciding whether to approve.'], ['me', 'It’s okay, Old Ember. Everyone’s waiting for you.']]),
    { key: 'moss_h1', coin: 5, x: 1080, y: 296 }, { key: 'moss_h2', coin: 5, x: 1530, y: 425 },
    { key: 'secret_moss_idol', coin: 30, secret: true, x: 355, y: 112 },
  ],
};

// ============================================================
// Moonwatch Climb (vertical: branches, vines, shadow wisps)
// ============================================================
SCENES.moss_climb = {
  id: 'moss_climb', island: 'moss', name: 'Moonwatch Climb', w: 1100, h: 1500, ground: 'rockcliff',
  grounds: [[0, 1100, 1420]],
  bg: mossSky,
  ladders: [{ x: 300, top: 1180, bot: 1420, style: 'vine' }, { x: 880, top: 700, bot: 970, style: 'vine' }, { x: 340, top: 230, bot: 500, style: 'vine' }],
  plats: [
    { x: 220, y: 1180, w: 260, s: 'wood', draw: mossDeckDraw },
    { x: 560, y: 1080, w: 150, s: 'branch', draw: mossBranchDraw }, { x: 800, y: 970, w: 160, s: 'branch', draw: mossBranchDraw },
    { x: 760, y: 700, w: 260, s: 'wood', draw: mossDeckDraw },
    { x: 520, y: 600, w: 140, s: 'branch', draw: mossBranchDraw }, { x: 280, y: 500, w: 150, s: 'branch', draw: mossBranchDraw },
    { x: 180, y: 230, w: 300, s: 'wood', draw: mossDeckDraw },
    { x: 560, y: 160, w: 480, s: 'rock' },
  ],
  back(c) {
    mossTiles(c, 'back' + mossKey(), 0, 0, 1100, 1430, (cc) => {
      const g = mossG(), L = mossLit();
      // the cliff faces of Moonwatch: layered strata, ledges, moss, ferns and fungi
      const cliff = (side) => {
        const pts = []; if (side < 0) { for (let y = 120; y < 1500; y += 60) pts.push([60 + hash(y) * 60, y]); } else { for (let y = 60; y < 1500; y += 60) pts.push([1030 - hash(y + 3) * 70, y]); }
        const edge = side < 0 ? 0 : 1100;
        cc.beginPath(); cc.moveTo(edge, 1500); cc.lineTo(edge, pts[0][1]); for (const [x, y] of pts) cc.lineTo(x, y); cc.lineTo(edge, 1500); cc.closePath(); cc.fillStyle = '#2a2644'; cc.fill();
        cc.save(); cc.clip();
        for (let y = 100; y < 1500; y += 34) { cc.strokeStyle = 'rgba(10,6,24,.4)'; cc.lineWidth = 2.5; cc.beginPath(); for (let x = side < 0 ? 0 : 940; x < (side < 0 ? 160 : 1100); x += 20) cc.lineTo(x, y + Math.sin(x * 0.06 + y) * 5); cc.stroke(); cc.strokeStyle = 'rgba(160,150,230,.08)'; cc.lineWidth = 1.5; cc.beginPath(); for (let x = side < 0 ? 0 : 940; x < (side < 0 ? 160 : 1100); x += 20) cc.lineTo(x, y + 3 + Math.sin(x * 0.06 + y) * 5); cc.stroke(); }
        for (let i = 0; i < 26; i++) { const y = 140 + i * 52, x = side < 0 ? hash(i * 3) * 100 : 960 + hash(i * 5) * 120; rr(cc, x, y, 30 + hash(i) * 30, 18, 6); fs(cc, shade('#3a3456', (hash(i * 7) - 0.5) * 0.3), 1.5); }
        cc.restore();
        cc.strokeStyle = side < 0 ? 'rgba(170,190,255,.25)' : 'rgba(170,190,255,.4)'; cc.lineWidth = 2.5; cc.beginPath(); for (const [x, y] of pts) cc.lineTo(x, y); cc.stroke();
        for (let i = 0; i < pts.length; i += 3) { const [x, y] = pts[i]; cc.fillStyle = L ? '#2f8a6e' : '#215a52'; ell(cc, x - side * 6, y, 20, 6); cc.fill(); if (i % 2 === 0) mossFern(cc, x, y + 4, 0.55, '#245a50'); else { mossGlowShroom(cc, x - side * 4, y + 2, 0.3, MOSS_GLOWS[i % 6], g, -side * 0.3); } }
      };
      cliff(-1); cliff(1);
      mossTrunk(cc, 640, 1420, 80, 60, '#352c4e');
      for (const [x, y, w, l] of [[600, 90, 70, 120], [40, 300, 60, 160], [980, 220, 60, 200], [700, 700, 50, 90], [60, 920, 60, 140]]) mossCurtain(cc, x, y, w, l, x + y);
      // old switchback lanterns along the climb
      for (const [x, y] of [[180, 1170], [990, 690], [200, 220]]) { cc.strokeStyle = '#3a3350'; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(x, y - 60); cc.lineTo(x, y - 40); cc.stroke(); rr(cc, x - 6, y - 40, 12, 16, 4); fs(cc, mossLit() ? '#ffe7a0' : '#4a4060', 1.5); }
      sign(cc, 980, 160, 'Summit ↑', '#c9a26a');
      mossShrooms(cc, 600, 1420, 1, '#9b7bff'); mossFern(cc, 900, 1422, 1.2); mossFern(cc, 260, 1422); mossBells(cc, 460, 1420, 90, MOSS_PINK); mossReeds(cc, 800, 1420, 5, MOSS_TEAL);
      // rope-bridge end at the bottom
      for (const x of [60, 200]) { rr(cc, x, 1330, 10, 90, 3); fs(cc, '#7a5238', 2); ell(cc, x + 5, 1330, 7, 3); fs(cc, '#a07a50', 1.5); }
      cc.beginPath(); cc.moveTo(0, 1340); cc.quadraticCurveTo(100, 1370, 205, 1340); cc.lineWidth = 3; cc.strokeStyle = '#c9a26a'; cc.stroke();
      for (let x = 10; x < 200; x += 18) { const y = 1340 + Math.sin((x / 205) * Math.PI) * 15; cc.strokeStyle = '#a07a50'; cc.lineWidth = 1.5; cc.beginPath(); cc.moveTo(x, y); cc.lineTo(x, y + 26); cc.stroke(); }
    });
    for (const [x, y, l, p] of [[120, 300, 200, 0], [1000, 200, 260, 1], [960, 760, 180, 2], [140, 900, 220, 3], [700, 1120, 140, 4]]) mossVine(c, x, y, l, p);
    for (const [x, y] of [[180, 1170], [990, 690], [200, 220]]) if (mossLit()) mossGlow(c, x, y - 32, 30, '#ffc870', 0.5);
    // wind streaks
    c.strokeStyle = 'rgba(200,220,255,.14)'; c.lineWidth = 2; for (let i = 0; i < 10; i++) { const y = 200 + i * 120, x = ((T * 120 + i * 300) % 1400) - 200; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 60, y - 10, x + 140, y); c.stroke(); }
  },
  mid(c) {
    mossTiles(c, 'gr' + mossKey(), 0, 1390, 1100, 115, (cc, b0, b1) => mossGround(cc, 0, 1100, 1420, 'cliff', 1580, b0, b1));
    mossGroundGlow(c, 0, 1100, 1420); mossMotes(c, 100, 1000, 200, 1420, 30);
  },
  front(c) { mossMist(c, 0, 1100, 1430, 0.08); mossMist(c, 0, 1100, 780, 0.05); },
  fore: mossFore,
  fx(c) { mossFlies(c, 16); },
  hazards: () => [flyer(640, 1010, 90, 30, 1.0, mossDrawWisp, 16), flyer(560, 540, 110, 30, 0.9, mossDrawWisp, 16, 2), flyer(720, 300, 120, 40, 0.8, mossDrawWisp, 16, 4)],
  actors: [
    { name: 'Rope Bridge', door: 'moss_village', spawn: { x: 1090, y: 240 }, x: 120, y: 1420, w: 90, h: 110, hint: 'Back to the village' },
    { name: 'Moonwatch Summit', door: 'moss_summit', spawn: { x: 150, y: 460 }, x: 950, y: 160, w: 90, h: 120, hint: 'Go up: Moonwatch Summit', draw(c) { c.beginPath(); c.moveTo(-34, 0); c.lineTo(-34, -86); c.quadraticCurveTo(0, -120, 34, -86); c.lineTo(34, 0); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); c.lineWidth = 5; c.strokeStyle = '#7d7a9c'; c.stroke(); } },
  ],
  pickups: [
    { key: 'moss_k1', coin: 5, x: 630, y: 1046 },
    { key: 'moss_k3', coin: 5, x: 355, y: 466 }, { key: 'moss_k4', coin: 5, x: 800, y: 126 },
  ],
};

// ============================================================
// Moonwatch Summit (the shadow, the lamps, the lantern)
// ============================================================
const MOSS_BOSS = { t: 0, x: 850, y: 200, shootT: 2.5, flinch: 0, cornered: false, flee: 0 };
const mossMoth = { t: 0 };
const MOSS_LAMPS = [{ name: 'West Lamp', x: 300, y: 460 }, { name: 'Ledge Lamp', x: 590, y: 310 }, { name: 'High Lamp', x: 1520, y: 230 }];
const mossLampsLit = () => [0, 1, 2].filter((i) => F('moss_lamp' + i)).length;
const mossBossActive = () => F('moss_boss_on') && !F('moss_boss_done') && !MOSS_BOSS.cornered;
function mossLampDraw(c, t, lit) {
  if (lit) { const rg = c.createRadialGradient(0, -86, 0, 0, -86, 140); rg.addColorStop(0, 'rgba(170,255,200,.55)'); rg.addColorStop(1, 'rgba(170,255,200,0)'); c.fillStyle = rg; circ(c, 0, -86, 140); c.fill(); }
  rr(c, -5, -70, 10, 70, 3); fs(c, '#5a5678', 2.5); rr(c, -16, -6, 32, 8, 3); fs(c, '#5a5678', 2);
  c.beginPath(); c.moveTo(-18, -70); c.lineTo(-14, -104); c.lineTo(14, -104); c.lineTo(18, -70); c.closePath(); fs(c, lit ? '#d8ffe0' : '#2a3a3a', 2.5);
  c.fillStyle = lit ? '#7dffb0' : '#1f5a4a'; ell(c, 0, -78, 12, 6); c.fill();
  if (lit) { c.save(); c.translate(0, -90); c.scale(0.4, 0.4); mossDrawMoonfly(c, t, 2, 1); c.restore(); }
  c.beginPath(); c.moveTo(-20, -104); c.quadraticCurveTo(0, -122, 20, -104); c.closePath(); fs(c, '#5a5678', 2.5);
}
function mossBossEnd() {
  say([
    [null, 'The third lamp blazes. Green light pours across the summit from every side. The shadow has nowhere left to hide.'],
    () => { MOSS_BOSS.cornered = true; projectiles.length = 0; },
    { wait: 1.0 },
    ['Gloomble', 'Stop! Please, STOP! It hurts! It HURTS!', { mood: 'sad' }],
    { choices: [
      ['Wait. What hurts?', [['Gloomble', 'The LIGHT! My eyes! Gloombles have the biggest eyes in the whole world. They’re made for the deepest dark.', { mood: 'sad' }]]],
      ['Then stop smothering the lantern!', [['Gloomble', 'You don’t understand! Nobody EVER understands!', { mood: 'sad' }]]],
    ] },
    ['Gloomble', 'Every night, that lantern shines right down through the roots into my burrow. Right into my bed. Every. Single. Night.'],
    ['Gloomble', 'I haven’t slept properly in a hundred years! I just wanted ONE dark night!'],
    () => { MOSS_BOSS.flee = 0.01; sfx('whoosh'); },
    { wait: 1.3 },
    [null, 'The little shadow creature dives into a hole beneath the roots, sobbing.'],
    () => { setF('moss_boss_done'); setMusic('moss'); },
    ['me', 'It wasn’t trying to be mean. It was hurting. I should go after it.'],
  ]);
}
function mossFinale() {
  say([
    [null, 'You unscrew the lid of the firefly jar. Boing, Glimmer, Hum, Ripple and Old Ember zip out in a glowing spiral… and into the Moon Lantern.'],
    () => { setF('moss_lit'); setMusic('moss_lit'); flash('#fffbe0', 1); sfx('magic'); shake(5, 0.8); confetti(50); },
    { wait: 1.4 },
    ['Old Wick', 'Look… LOOK! The glowmoss is waking up!', { mood: 'wow' }],
    ['Tansy Glimmer', 'The whole jungle is glowing! Even the bit I fell in this morning!', { mood: 'happy' }],
    ['Gloomble ', '…It doesn’t hurt. It’s warm. Like a blanket made of… of nice.', { mood: 'happy' }],
    () => { setF('moss_moth'); mossMoth.t = 0; sfx('whistle'); },
    { wait: 3.8 },
    [null, 'Out of the night sky, on wings like silver sails, comes the great Moonmoth. She circles the lantern once, twice… and settles above the summit.'],
    ['The Moonmoth', 'Hollow. I followed your light home.'],
    ['The Moonmoth', 'And you, small shadow. You let it shine. That is the bravest thing a creature of the dark can do.'],
    ['Gloomble ', 'I… I’m sorry I broke it.', { mood: 'sad' }],
    ['The Moonmoth', 'Then help guard it. Every lantern needs someone who understands the dark.'],
    ['Old Wick', 'An assistant Lanternkeeper! With goggles! I’ve always wanted one of those.', { mood: 'happy' }],
    ['Gloomble ', 'Me? A keeper? …I would like that very, very much.', { mood: 'happy' }],
    ['The Moonmoth', '{name}, the Hollow will remember your name in every glow.'],
    ['Old Wick', 'Here. My spare Lanternkeeper’s cloak. It’s yours now. Mind the paint.', { mood: 'happy' }],
    () => awardStamp('moss'),
  ]);
}
SCENES.moss_summit = {
  id: 'moss_summit', island: 'moss', name: 'Moonwatch Summit', w: 1700, h: 540, ground: 'stone', noSummit: true, skyDrop: 120,
  grounds: [[0, 1700, 460]],
  get dark() { return !mossLit(); },
  darkColor: 'rgba(12,6,36,.72)', playerLight: 250,
  lights() {
    const L = [];
    MOSS_LAMPS.forEach((l, i) => L.push(F('moss_lamp' + i) ? [l.x, l.y - 90, 330] : [l.x, l.y - 80, 70]));
    if (F('moss_boss_on') && !F('moss_boss_done')) L.push([MOSS_BOSS.x, MOSS_BOSS.y - 10, 110]);
    L.push([850, 230, F('moss_glass_in') ? 170 : 90]);
    if (F('moss_gloom_happy')) L.push([560, 400, 160], [1000, 400, 140]);
    return L;
  },
  bg(c) { mossSky(c, this); },
  plats: [
    { x: 520, y: 310, w: 140, s: 'rock' }, { x: 660, y: 390, w: 90, s: 'rock' },
    { x: 1280, y: 350, w: 120, s: 'rock' }, { x: 1440, y: 230, w: 160, s: 'rock' },
  ],
  back(c) {
    const st = mossLit() ? 'lit' : F('moss_glass_in') ? 'glass' : 'cracked';
    mossTiles(c, 'back' + mossKey(), 0, 0, 1700, 470, (cc) => {
      const g = mossG(), L = mossLit();
      // the ancient dais: a ring of flagstones around the arch
      for (let i = 0; i < 14; i++) { const x = 560 + i * 42; rr(cc, x, 446, 40, 14, 3); fs(cc, shade('#6a6690', (hash(i) - 0.5) * 0.2), 1.8); }
      // broken old pillars with vines and moss caps
      for (const [x, h, br] of [[200, 150, 1], [1010, 90, 0], [1380, 200, 1], [1660, 120, 0], [40, 80, 1]]) {
        rr(cc, x - 20, 460 - h, 40, h, 4); fs(cc, '#4e4a6c', 3);
        cc.save(); rr(cc, x - 20, 460 - h, 40, h, 4); cc.clip(); mossStoneWall(cc, x - 20, 460 - h, 40, h, '#4e4a6c', x, 26); cc.restore();
        rr(cc, x - 26, 460 - h - 2, 52, 12, 3); fs(cc, '#5e5a7c', 2);
        if (br) { cc.beginPath(); cc.moveTo(x - 20, 460 - h); cc.lineTo(x - 8, 450 - h); cc.lineTo(x + 4, 462 - h); cc.lineTo(x + 20, 446 - h); cc.lineTo(x + 20, 460 - h); fs(cc, '#4e4a6c', 2.5); }
        cc.fillStyle = L ? '#2f8a6e' : '#215a52'; ell(cc, x, 458 - h, 22, 5); cc.fill();
        cc.strokeStyle = '#24543f'; cc.lineWidth = 2.5; cc.beginPath(); for (let y = 460; y > 470 - h; y -= 8) cc.lineTo(x + Math.sin(y * 0.12 + x) * 18, y); cc.stroke();
        cc.fillStyle = '#2f7a5e'; for (let y = 452; y > 470 - h; y -= 16) { ell(cc, x + Math.sin(y * 0.12 + x) * 18 + 4, y, 5, 2.4, 0.5); cc.fill(); }
      }
      // the stone arch the lantern hangs from: carved blocks and moss
      for (const k of [-1, 1]) { rr(cc, 850 + k * 110 - 22, 140, 44, 320, 6); fs(cc, '#5a5678', 3); cc.save(); rr(cc, 850 + k * 110 - 22, 140, 44, 320, 6); cc.clip(); mossStoneWall(cc, 850 + k * 110 - 22, 140, 44, 320, '#5a5678', k * 9, 32); cc.restore(); rr(cc, 850 + k * 110 - 28, 430, 56, 30, 4); fs(cc, '#6a6690', 2.5); mossCurtain(cc, 850 + k * 110 - 18, 170, 36, 60, k); }
      cc.beginPath(); cc.moveTo(716, 162); cc.quadraticCurveTo(850, 34, 984, 162); cc.lineTo(960, 172); cc.quadraticCurveTo(850, 70, 740, 172); cc.closePath(); fs(cc, '#6a6690', 3);
      cc.strokeStyle = 'rgba(20,10,40,.35)'; cc.lineWidth = 1.5; for (let i = 1; i < 9; i++) { const u = i / 9, x0 = lerp(716, 984, u), y0 = 162 - Math.sin(u * Math.PI) * 64, x1 = lerp(740, 960, u), y1 = 172 - Math.sin(u * Math.PI) * 51; cc.beginPath(); cc.moveTo(x0, y0); cc.lineTo(x1, y1); cc.stroke(); }
      cc.fillStyle = L ? '#2f8a6e' : '#215a52'; ell(cc, 800, 104, 26, 6, -0.4); cc.fill(); ell(cc, 900, 100, 20, 5, 0.4); cc.fill();
      [1, 2, 3, 2, 1].forEach((id, i) => mossGlyph(cc, i === 2 ? 3 : id, 770 + i * 40, 150 - Math.sin(i / 4 * Math.PI) * 50, 9, 'rgba(200,255,230,.55)'));
      // roots and the burrow hole
      cc.strokeStyle = '#2a2036'; cc.lineWidth = 16; for (const [x, d] of [[1100, 1], [1210, -1]]) { cc.beginPath(); cc.moveTo(x, 470); cc.quadraticCurveTo(x + d * 30, 430, x + d * 70, 450); cc.stroke(); }
      cc.strokeStyle = '#3a2e4a'; cc.lineWidth = 11; for (const [x, d] of [[1100, 1], [1210, -1]]) { cc.beginPath(); cc.moveTo(x, 470); cc.quadraticCurveTo(x + d * 30, 430, x + d * 70, 450); cc.stroke(); }
      ell(cc, 1150, 456, 60, 18); cc.fillStyle = '#2a2036'; cc.fill(); ell(cc, 1150, 456, 56, 16); cc.fillStyle = '#04020a'; cc.fill();
      // wildflowers, fungi and ferns
      mossShrooms(cc, 420, 460, 0.8, '#9b7bff'); mossShrooms(cc, 1600, 460, 0.9, '#ff8fd0'); mossFern(cc, 1250, 462, 1); mossFern(cc, 120, 462, 1.1); mossBells(cc, 330, 460, 80, MOSS_BLUE); mossBells(cc, 1480, 460, 100, MOSS_PINK); mossReeds(cc, 690, 460, 5, MOSS_TEAL, 40);
    });
    mossDrawLantern(c, 850, 170, 1, st);
    if (!mossLit() && F('moss_boss_on') && !F('moss_boss_done')) { c.fillStyle = 'rgba(30,14,60,.55)'; for (let i = 0; i < 6; i++) { circ(c, 850 + Math.sin(T * 2 + i) * 30, 220 + Math.cos(T * 1.7 + i) * 30, 40); c.fill(); } }
    for (let i = 0; i < 7; i++) { const x = 360 + i * 30; c.beginPath(); c.moveTo(x, 460); c.quadraticCurveTo(x + Math.sin(T * 2 + i) * 6, 440, x + 4 + Math.sin(T * 2 + i) * 10, 420); c.lineWidth = 2; c.strokeStyle = '#4f8a6a'; c.stroke(); }
  },
  mid(c) {
    mossTiles(c, 'gr' + mossKey(), 0, 430, 1700, 115, (cc, b0, b1) => mossGround(cc, 0, 1700, 460, 'stone', 640, b0, b1));
    mossGroundGlow(c, 0, 1700, 460); if (mossLit()) mossMotes(c, 0, 1700, 200, 460, 30);
  },
  front(c) { mossMist(c, 0, 1700, 470, 0.08); },
  fx(c) {
    if (!mossLit()) {
      // the shadow veils the summit, but the moon and stars still peek through
      c.globalAlpha = 0.45; mossPanelMoon(c, 770 - Math.min(110, cam.x * 0.04), 90, 0.66, false); c.globalAlpha = 1;
      for (let i = 0; i < 22; i++) { const a = 0.3 + 0.5 * Math.abs(Math.sin(T * (0.5 + hash(i)) + i)); c.fillStyle = `rgba(235,240,255,${a * 0.7})`; c.fillRect(((hash(i * 4.3) * 1000 - cam.x * 0.02) % 960 + 960) % 960, hash(i * 2.1) * 220, 1.6, 1.6); }
      c.save(); c.translate(-Math.round(cam.x), -Math.round(cam.y));
      c.strokeStyle = 'rgba(160,180,255,.22)'; c.lineWidth = 2; c.beginPath(); c.moveTo(740, 172); c.quadraticCurveTo(850, 70, 960, 172); c.stroke();
      for (const k of [-1, 1]) { c.beginPath(); c.moveTo(850 + k * 110 + 22, 150); c.lineTo(850 + k * 110 + 22, 440); c.stroke(); }
      c.restore();
    }
    mossFlies(c, mossLit() ? 40 : 6);
  },
  onEnter() { MOSS_BOSS.shootT = 2.5; MOSS_BOSS.flinch = 0; MOSS_BOSS.cornered = false; MOSS_BOSS.flee = 0; mossMoth.t = 99; },
  update(dt) {
    const B = MOSS_BOSS;
    if (!mossBossActive()) return;
    B.t += dt;
    if (B.flinch > 0) B.flinch -= dt;
    const tx = clamp(P.x + Math.sin(B.t * 0.8) * 300, 240, 1460); B.x += (tx - B.x) * Math.min(1, dt * 0.9); B.y = 185 + Math.sin(B.t * 1.3) * 60;
    if (B.flinch <= 0 && hitCircle(B.x, B.y - 4, 34)) hurt(B.x);
    B.shootT -= dt;
    if (B.shootT <= 0 && B.flinch <= 0) {
      B.shootT = 2.4 - mossLampsLit() * 0.35;
      projectiles.push({ x: B.x, y: B.y + 20, vx: clamp((P.x - B.x) * 0.9, -280, 280), vy: -120, g: 700, r: 14, floor: 455, draw: mossDrawBlob });
      sfx('pop');
    }
  },
  actors: [
    { name: 'Exit', hint: 'Back down: Moonwatch Climb', door: 'moss_climb', spawn: { x: 900, y: 160 }, x: 70, y: 460, w: 70, h: 100 },
    { name: 'Hole Under the Roots', door: 'moss_burrow', spawn: { x: 150, y: 460 }, x: 1150, y: 460, w: 120, h: 70, cond: () => F('moss_boss_done'), hint: 'Go down: the hole under the roots' },
    ...MOSS_LAMPS.map((l, i) => ({ name: l.name, x: l.x, y: l.y, w: 60, h: 130, get hint() { return F('moss_lamp' + i) ? l.name : `Light: ${l.name}`; },
      draw: (c, t) => mossLampDraw(c, t, F('moss_lamp' + i)),
      talk() {
        if (F('moss_lamp' + i)) { say([[null, 'The moss lamp glows a warm, steady green.']]); return; }
        if (!F('moss_boss_on')) { say([[null, 'An old moss lamp, cold and dark. A firefly could kindle it.']]); return; }
        setF('moss_lamp' + i); sfx('magic'); flash('#e8ffe0', 0.5); burst(l.x, l.y - 90, ['#b8ffd8', '#fff', '#f4ff9e'], 22); MOSS_BOSS.flinch = 1.8; projectiles.length = 0;
        const n = mossLampsLit();
        if (n < 3) say([[null, `A firefly hops from your jar into the lamp. It blooms with green light! (${n} of 3 lamps)`], ['Gloomble', n === 1 ? 'AAAGH! My EYES! Put it OUT!' : 'Stop it! STOP IT! Too bright! Too BRIGHT!', { mood: 'angry' }]]);
        else mossBossEnd();
      } })),
    { name: 'Gloomble', x: 850, y: 240, w: 100, h: 110, passive: true, voice: 0.9, cond: () => F('moss_boss_on') && !F('moss_boss_done') && MOSS_BOSS.flee < 1,
      update(dt, a) {
        const B = MOSS_BOSS;
        if (B.flee > 0) { B.flee = Math.min(1, B.flee + dt * 0.9); B.x = lerp(B.x, 1150, dt * 3); B.y = lerp(B.y, 470, dt * 3); }
        else if (B.cornered) { B.x = lerp(B.x, 980, dt * 2); B.y = lerp(B.y, 330, dt * 2); }
        a.x = B.x; a.y = B.y + 40;
      },
      draw: (c, t) => { const B = MOSS_BOSS; c.save(); if (B.flee > 0) c.scale(1 - B.flee * 0.7, 1 - B.flee * 0.7); mossDrawGloomble(c, t, { float: true, angry: !B.cornered && B.flinch <= 0, scared: B.cornered || B.flinch > 0, lookX: clamp((P.x - B.x) / 300, -1, 1) }); c.restore(); } },
    { name: 'Gloomble ', x: 1010, y: 460, w: 100, h: 120, voice: 0.9, cond: () => F('moss_gloom_happy'), bubbleY: 330,
      draw: (c, t) => mossDrawGloomble(c, t, { goggles: true, happy: true }),
      talk() { say([['Gloomble', mossLit() ? rnd(['Assistant Lanternkeeper Gloomble, reporting for duty! I polish the glass every night. With my ears.', 'The Moonmoth said I could ride on her back someday. I might faint. Happily!', 'I can see the stars now! There are SO many. Did you know there were so many?']) : F('moss_glass_in') ? 'The glass looks shiny! Not stabby! Now the fireflies. Use your jar on the lantern!' : 'Put the mended glass in the lantern first. Then the fireflies. I’m ready. I think. Yes. Ready.', { mood: 'happy' }]]); } },
    { name: 'Old Wick', x: 560, y: 460, look: MOSS_LOOKS.wick, voice: 0.72, cond: () => F('moss_gloom_happy'), talk() { say([['Old Wick', mossLit() ? 'Sixty-two years, and the best night of all of them.' : F('moss_glass_in') ? 'Now the fireflies, {name}! Use the jar on the lantern!' : has('moss_mended') ? 'The mended glass first! Use it on the lantern.' : 'We still need that glass mended. Grandmother Gnarl’s amber!']]); } },
    { name: 'Tansy Glimmer', x: 480, y: 460, look: MOSS_LOOKS.tansy, voice: 1.4, cond: () => F('moss_gloom_happy'), talk() { say([['Tansy Glimmer', mossLit() ? 'I’m going to wrangle the Moonmoth someday. Okay, maybe just say hi.' : 'I can’t believe the scary eyes were Gloomble! He’s so fuzzy! I want to hug him. Is that allowed?']]); } },
    { name: 'Moonmoth', hint: 'Talk: the Moonmoth', x: 850, y: 240, w: 260, h: 200, voice: 0.45, cond: () => F('moss_moth'),
      update(dt, a) {
        mossMoth.t += dt; const k = Math.min(1, mossMoth.t / 3.5), e = 1 - (1 - k) ** 3;
        const ang = (1 - e) * 5.5;
        a.x = 850 + Math.cos(ang) * 560 * (1 - e) + Math.sin(T * 0.6) * 10 * e; a.y = 240 - 330 * (1 - e) + Math.sin(ang) * 80 * (1 - e) + Math.sin(T * 1.3) * 8 * e;
      },
      draw: (c, t) => { c.save(); c.translate(0, -110); mossDrawMoonmoth(c, t, 0.6); c.restore(); },
      talk() { say([['The Moonmoth', rnd(['Fly well, {name}. When the night is long, look for my light.', 'The little shadow polishes the lantern every evening. He hums while he does it.', 'Every light needs a little dark around it, or no one would see it shine.'])]]); } },
    { name: 'Moon Lantern', x: 850, y: 460, w: 150, h: 330, hint: 'Look at: the Moon Lantern', bubbleY: 140,
      use(id) {
        if (id === 'moss_mended') {
          if (!F('moss_gloom_happy')) { say([['me', F('moss_boss_done') ? 'If I light the lantern now, that poor creature will be in agony. I should help it first.' : 'Not with that shadow creature smothering everything up here.']]); return true; }
          take('moss_mended');
          say([[null, 'You fit the mended Moonglass into the lantern’s frame. Click. A perfect fit. The golden seam catches the moonlight.'], () => { setF('moss_glass_in'); sfx('solve'); sparkle(850, 230, '#fff6c8', 16); },
            ['Gloomble ', 'Ooh. Shiny! But not stabby! The goggles WORK!', { mood: 'happy' }]]);
          return true;
        }
        if (id === 'moss_glass') { say([['me', 'It’s still cracked. The fireflies would just slip out. I need to glue it with something first.']]); return true; }
        if (id === 'moss_jar') {
          if (!F('moss_gloom_happy')) { say([['me', F('moss_boss_done') ? 'Not yet. That poor creature in the burrow would be in agony. I need to help it first.' : 'Not while that shadow is smothering the lantern!']]); return true; }
          if (!F('moss_glass_in')) { say([['me', 'The lantern has no glass in it. The fireflies would fly right out. I need to fit the Moonglass first.']]); return true; }
          mossFinale(); return true;
        }
        return false;
      },
      talk() {
        if (mossLit()) { say([[null, 'The Moon Lantern blazes with five happy fireflies. Its light spills over the whole of Glowmoss Hollow.']]); return; }
        say([[null, F('moss_glass_in') ? 'The mended Moonglass sits snug in the lantern frame, waiting for its fireflies.' : 'The Moon Lantern hangs empty in its stone arch, its frame scratched by small claws. It needs its glass back.'],
          ...(F('moss_gloom_happy') ? [['me', F('moss_glass_in') ? 'Now the fireflies. (Use the Firefly Jar on the lantern.)' : has('moss_mended') ? 'Time to fit the mended Moonglass. (Use it on the lantern.)' : 'I need to mend the Moonglass first.']] : [])]);
      } },
  ],
  zones: [
    { x1: 260, x2: 1700, once: 'ambush', cond: () => F('moss_thorns') && !F('moss_boss_on'), enter: () => {
      MOSS_BOSS.t = 0; MOSS_BOSS.x = 850; MOSS_BOSS.y = 200;
      say([
        [null, 'The Moon Lantern hangs dark and empty in its stone arch. Then the shadows around it… move.'],
        () => { setF('moss_boss_on'); setMusic('moss_boss'); shake(6, 0.6); sfx('whoosh'); },
        { wait: 0.8 },
        ['Gloomble', 'NO. No no no no. Not more LIGHT!', { mood: 'angry' }],
        ['me', 'Whoa! Who are you?!'],
        ['Gloomble', 'Go AWAY! Take your buzzy bugs and GO! This is MY dark!', { mood: 'angry' }],
        [null, 'Three old moss lamps stand around the summit. One firefly from your jar could kindle each one, and drive the shadow back. Watch out for its shadow-blobs!'],
      ]);
    } },
    { x1: 300, x2: 1700, once: 'reunion', cond: () => F('moss_gloom_happy'), enter: () => say([
      ['Old Wick', 'Phew! Those stairs! Tansy and I saw the lamps light up from the village and came running.', { mood: 'happy' }],
      ['Tansy Glimmer', 'I ran. He ambled.'],
      ['Old Wick', 'Vigorously ambled. And who is this fine fuzzy fellow in the goggles?'],
      ['Gloomble ', 'H-hello. I’m Gloomble. I’m… very sorry about your lantern.', { mood: 'sad' }],
      ['Old Wick', 'Ah. Small hands, big feelings. I thought so. Well, let’s fix it together, shall we?', { mood: 'happy' }],
    ]) },
  ],
};

// ============================================================
// Gloomble's Burrow (dark)
// ============================================================
SCENES.moss_burrow = {
  id: 'moss_burrow', island: 'moss', name: 'Gloomble’s Burrow', w: 1300, h: 540, ground: 'cave',
  grounds: [[0, 1300, 460]],
  dark: true, darkColor: 'rgba(16,8,36,.7)', playerLight: 170,
  lights() { const L = [[220, 400, 70], [620, 330, 90], [460, 280, 60]]; if (!F('moss_gloom_happy')) L.push([900, 380, 80]); if (mossLit()) L.push([900, 200, 260], [300, 200, 200]); return L; },
  bg: mossCaveBg,
  plats: [{ x: 380, y: 330, w: 160, s: 'shelf' }],
  back(c) {
    mossTiles(c, 'back' + mossKey() + (F('moss_gloom_happy') ? 'h' : ''), 0, 0, 1300, 470, (cc) => {
      const g = mossG(), L = mossLit();
      // earthen walls: soil strata, pebbles, worm tunnels
      cc.fillStyle = vgrad(cc, 0, 460, ['#1e1628', '#2a2034', '#241c30']); cc.fillRect(0, 0, 1300, 460);
      for (let y = 30; y < 460; y += 38) { cc.strokeStyle = 'rgba(0,0,0,.22)'; cc.lineWidth = 3; cc.beginPath(); for (let x = 0; x <= 1300; x += 40) cc.lineTo(x, y + Math.sin(x * 0.01 + y) * 8); cc.stroke(); cc.strokeStyle = 'rgba(200,170,255,.05)'; cc.lineWidth = 2; cc.beginPath(); for (let x = 0; x <= 1300; x += 40) cc.lineTo(x, y + 4 + Math.sin(x * 0.01 + y) * 8); cc.stroke(); }
      for (let i = 0; i < 70; i++) { const x = hash(i * 1.3) * 1300, y = hash(i * 2.9) * 440; ell(cc, x, y, 3 + hash(i) * 7, 2 + hash(i + 1) * 4, hash(i + 2)); cc.fillStyle = shade('#4a3a5a', (hash(i * 5) - 0.5) * 0.4); cc.fill(); }
      cc.strokeStyle = 'rgba(0,0,0,.3)'; cc.lineWidth = 5; for (let i = 0; i < 6; i++) { const x = 100 + i * 210; cc.beginPath(); cc.moveTo(x, 100 + hash(i) * 200); cc.bezierCurveTo(x + 30, 80, x + 50, 160, x + 90, 140 + hash(i + 3) * 60); cc.stroke(); }
      // roots hanging through the ceiling
      for (let i = 0; i < 9; i++) { const x = 60 + i * 150; cc.strokeStyle = '#2a2036'; cc.lineWidth = 11; cc.beginPath(); cc.moveTo(x, 0); cc.quadraticCurveTo(x + 40, 80, x + 10 + hash(i) * 40, 150 + hash(i + 2) * 80); cc.stroke(); cc.strokeStyle = '#4a3a5a'; cc.lineWidth = 7; cc.stroke(); cc.lineWidth = 2.5; for (let k = 0; k < 3; k++) { cc.beginPath(); cc.moveTo(x + 20 + k * 6, 60 + k * 30); cc.quadraticCurveTo(x - 10 + k * 20, 90 + k * 30, x + k * 14, 120 + k * 34); cc.stroke(); } }
      // the hole in the ceiling where the lantern light used to pour in
      ell(cc, 900, 20, 74, 28); cc.fillStyle = '#2a2036'; cc.fill(); ell(cc, 900, 20, 70, 26); cc.fillStyle = L ? '#fff6c8' : '#0a0818'; cc.fill();
      // bed of dark moss, a pillow, a tiny blanket, a rug and a stool
      for (let k = 0; k < 3; k++) { ell(cc, 640, 458, 120 - k * 30, 6 - k); cc.fillStyle = ['#3a2d66', '#5a4a9a', '#2a2046'][k]; cc.fill(); }
      ell(cc, 900, 452, 110, 18); fs(cc, '#1f3a3a', 3); for (let i = 0; i < 10; i++) { cc.fillStyle = '#2a4a48'; ell(cc, 810 + i * 20, 440 + hash(i) * 6, 12, 5); cc.fill(); }
      rr(cc, 960, 420, 50, 22, 10); fs(cc, '#6a5aa0', 2.5); rr(cc, 820, 430, 120, 20, 8); fs(cc, '#3a2d66', 2); cc.strokeStyle = '#8f74e8'; cc.lineWidth = 1.5; for (let x = 830; x < 935; x += 14) { cc.beginPath(); cc.moveTo(x, 432); cc.lineTo(x, 448); cc.stroke(); }
      rr(cc, 1060, 430, 30, 30, 4); fs(cc, '#4a3a2a', 2); rr(cc, 1066, 424, 18, 8, 3); fs(cc, '#5a4a3a', 1.5);
      // collection of dark things on the shelf and the floor
      for (let i = 0; i < 4; i++) { const x = 400 + i * 36; rr(cc, x, 300, 22, 30, 5); fs(cc, ['#2a2046', '#1a1630', '#3a2d66', '#2a2046'][i], 2); cc.fillStyle = 'rgba(180,160,255,.25)'; cc.fillRect(x + 4, 304, 3, 20); }
      for (const [x, y, r] of [[300, 452, 9], [318, 454, 6], [1100, 450, 8], [360, 456, 5]]) { ell(cc, x, y, r * 1.3, r); fs(cc, '#1a1430', 1.5); }
      cc.strokeStyle = '#1a1430'; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(1120, 456); cc.quadraticCurveTo(1130, 430, 1150, 420); cc.stroke();
      // scribbled drawings
      rr(cc, 560, 260, 120, 90, 4); fs(cc, '#d8cfb8', 2.5); cc.save(); cc.translate(620, 305); mossGlyph(cc, 3, -24, -12, 14, '#c9a24a'); cc.beginPath(); cc.moveTo(-10, -2); cc.lineTo(30, 30); cc.lineWidth = 3; cc.strokeStyle = '#c9a24a'; cc.stroke(); circ(cc, 32, 28, 8); fs(cc, '#2a1f4c', 2); cc.restore();
      rr(cc, 700, 280, 70, 60, 4); fs(cc, '#d8cfb8', 2.5); cc.strokeStyle = '#e8524a'; cc.lineWidth = 3; cc.beginPath(); cc.moveTo(710, 290); cc.lineTo(760, 330); cc.moveTo(760, 290); cc.lineTo(710, 330); cc.stroke();
      for (const [x, y] of [[566, 262], [674, 262], [706, 282], [764, 282]]) { circ(cc, x, y, 2.5); fs(cc, '#8a7a9a', 1); }
      // faint glow lichen (Gloomble keeps it trimmed)
      for (let i = 0; i < 30; i++) mossGlow(cc, hash(i * 7.1) * 1300, 40 + hash(i * 3.3) * 360, 5, i % 3 ? MOSS_TEAL : MOSS_VIO, 0.15 + 0.4 * g);
      mossShrooms(cc, 200, 460, 0.7, '#9b7bff'); mossShrooms(cc, 1180, 460, 0.6, '#5ee6d0');
    });
    if (mossLit()) { const lg = c.createLinearGradient(900, 20, 900, 460); lg.addColorStop(0, 'rgba(255,246,200,.22)'); lg.addColorStop(1, 'rgba(255,246,200,.04)'); c.fillStyle = lg; c.beginPath(); c.moveTo(840, 20); c.lineTo(960, 20); c.lineTo(1010, 460); c.lineTo(790, 460); c.closePath(); c.fill(); }
  },
  mid(c) { mossTiles(c, 'gr' + mossKey(), 0, 430, 1300, 115, (cc, b0, b1) => mossGround(cc, 0, 1300, 460, 'cave', 640, b0, b1)); },
  front(c) {
    // a tangle of roots hiding the secret stash
    c.strokeStyle = '#3a2e4a'; c.lineWidth = 14; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(1190 + i * 20, 470); c.quadraticCurveTo(1150 + i * 30, 360, 1220 + i * 12, 260); c.stroke(); }
    c.strokeStyle = '#4a3a5a'; c.lineWidth = 8; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(1180 + i * 26, 470); c.quadraticCurveTo(1240 - i * 10, 380, 1200 + i * 20, 300); c.stroke(); }
  },
  fx(c) { c.save(); c.translate(-Math.round(cam.x), -Math.round(cam.y)); mossGlowWorms(c, 0, 1300, 10, 7); c.restore(); },
  actors: [
    { name: 'Up to the Summit', door: 'moss_summit', spawn: { x: 1150, y: 460 }, x: 90, y: 460, w: 80, h: 140 },
    { name: 'Scribbled Drawings', x: 650, y: 360, w: 220, h: 110, read: { title: 'Drawings on the burrow wall', style: 'paper', w: 440, h: 170, text: 'Smudgy charcoal drawings. A big round lantern with a long, long beam of light shooting down… right into a little round bed. A small fuzzy creature with enormous eyes, crying. Underneath, in wobbly letters: *TOO BRITE. CANT SLEEP. 100 YEERS.*\nIn the corner, a tiny hopeful drawing of the same creature looking at the lantern… wearing something dark over its eyes.',
      draw(c, w, h) { c.fillStyle = '#d8cfb8'; c.fillRect(0, 0, w, h); mossDrawLantern(c, 80, 20, 0.5, 'lit'); c.fillStyle = 'rgba(240,200,80,.45)'; c.beginPath(); c.moveTo(90, 70); c.lineTo(110, 70); c.lineTo(300, 150); c.lineTo(250, 160); c.closePath(); c.fill(); ell(c, 300, 150, 60, 10); fs(c, '#3a2d66', 2); c.save(); c.translate(300, 145); mossDrawGloomble(c, T, { s: 0.5, scared: true }); c.restore(); c.save(); c.translate(400, 150); mossDrawGloomble(c, T, { s: 0.35, goggles: true, happy: true }); c.restore(); } } },
    { name: 'Gloomble', x: 900, y: 452, w: 110, h: 110, voice: 0.9, cond: () => !F('moss_gloom_happy'), bubbleY: 330,
      draw: (c, t) => mossDrawGloomble(c, t, { scared: !F('moss_gloom_talk'), happy: false }),
      use(id) {
        if (id === 'moss_goggles') {
          take('moss_goggles');
          say([[null, 'You slip the Dusk Goggles over Gloomble’s enormous eyes and tie the moonsilk strap behind his floppy ears.'],
            ['Gloomble', '…Oh.', { mood: 'wow' }],
            ['Gloomble', 'Oh! OH! It doesn’t sting! I can see you! You have a FACE! It’s a nice face!', { mood: 'happy' }],
            ['Gloomble', 'And those little blue dots on the walls… is that glowmoss? I thought glowmoss was just pain shaped like dots!'],
            ['Gloomble', 'I want to see the lantern. The real one, all lit up. Will you light it? I promise I won’t squeeze anything ever again.'],
            ['me', 'Come on. Let’s go up to the summit together.'],
            () => { setF('moss_gloom_happy'); sfx('magic'); },
            [null, 'Gloomble scampers up through the roots ahead of you, giggling.']]);
          return true;
        }
        if (id === 'moss_shell' || id === 'moss_silk') { say([['Gloomble', id === 'moss_shell' ? 'My dusk-beetle wings! They’d need tying together. And tying ON. My ears are very floppy.' : 'Shiny thread! Strong, too. But on its own it’s just… string.']]); return true; }
        if (id === 'moss_jar') { say([['Gloomble', 'Eep! Not in my face! …They’re pretty, though. From over here. With my eyes shut.', { mood: 'sad' }]]); return true; }
        return false;
      },
      talk() {
        if (!F('moss_gloom_talk')) {
          say([
            ['Gloomble', 'Go away… oh. You followed me. Into the DARK.', { mood: 'sad' }],
            ['Gloomble', 'Nobody ever follows me into the dark.'],
            { choices: [
              ['Are you okay?', [['Gloomble', 'No. My eyes sting, my nose is runny, and I think I was very rude to you up there.', { mood: 'sad' }]]],
              ['Why did you crack the lantern?', [['Gloomble', 'I only meant to cover it with my paws. But it was so bright I squeezed my eyes shut and squeezed my paws and… crack.', { mood: 'sad' }], ['Gloomble', 'The little bugs flew away. I didn’t mean to scare them. I know what being scared is like.']]],
              ['What ARE you?', [['Gloomble', 'A Gloomble. We live in the deepest dark. Our eyes are so big we can see by starlight through ten feet of dirt.'], ['Gloomble', 'Great for the dark. Terrible for everything else.']]],
            ] },
            ['Gloomble', 'Everyone in the Hollow loves the lantern. I get it. It’s pretty. Probably. I’ve never been able to look at it without crying.'],
            ['me', 'What if you had something to shade your eyes? Like sunglasses. Moon-glasses!'],
            ['Gloomble', 'Moon-glasses? …Dusk-beetle wings are so dark you can look straight at the moon through them. I keep a pair on my shelf. I collect dark things.'],
            ['Gloomble', 'But how would they stay on? I don’t have ears for glasses. Well. I have ears. They’re just very floppy.'],
            ['me', 'Then I need something strong to tie them with.'],
            () => setF('moss_gloom_talk'),
          ]);
          return;
        }
        if (has('moss_goggles')) { say([['Gloomble', 'Is… is that for me? Put them on me! Gently! (Use them on me.)', { mood: 'wow' }]]); return; }
        const sh = has('moss_shell') || S.collected.moss_shellp, si = has('moss_silk');
        say([['Gloomble', !sh ? 'The dusk-beetle wings are up on my shelf. You’ll have to jump. I’d get them, but I’m busy being sad.' : !si ? (F('moss_silk_given') ? 'Tie the wings together with something strong!' : 'Something strong to tie them… the spider in Webhollow Grotto spins the strongest thread in the Hollow. She’s scared of the dark, I hear. I’m scared of the light. We should start a club.') : 'You have wings AND thread! Tie them together in your Backpack!']]);
      } },
  ],
  pickups: [
    { key: 'moss_shellp', item: 'moss_shell', x: 470, y: 296 },
    { key: 'secret_moss_stash', coin: 30, secret: true, x: 1250, y: 425, hidden: true },
  ],
};

// ============================================================
// Comics, map, card and stamp art
// ============================================================
function mossPanelJungle(c, w, h, lit, t) {
  c.fillStyle = vgrad(c, 0, h, lit ? ['#141a58', '#2a3388', '#3c62a0', '#4a86a0'] : ['#04061a', '#0b1132', '#14224a', '#1a3050']); c.fillRect(0, 0, w, h);
  for (let i = 0; i < 6; i++) { const x = hash(i * 3.3) * w, y = 20 + hash(i * 1.9) * h * 0.4; mossGlow(c, x, y, 70 + hash(i) * 50, ['#6a4ad8', '#2aa8b8', '#c84aa8'][i % 3], lit ? 0.22 : 0.14); }
  for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(255,250,225,${0.25 + 0.5 * Math.abs(Math.sin(t * (0.5 + hash(i + 2)) + i))})`; const s = hash(i + 7) > 0.85 ? 2.2 : 1.3; c.fillRect(hash(i) * w, hash(i + 5) * h * 0.65, s, s); }
  if (lit) for (let k = 0; k < 2; k++) { c.beginPath(); for (let x = 0; x <= w; x += 16) c.lineTo(x, 40 + k * 26 + Math.sin(x * 0.01 + t * 0.5 + k) * 14); c.lineWidth = 18; c.strokeStyle = k ? 'rgba(155,123,255,.18)' : 'rgba(94,230,208,.2)'; c.stroke(); c.lineWidth = 5; c.strokeStyle = k ? 'rgba(220,200,255,.14)' : 'rgba(190,255,240,.16)'; c.stroke(); }
}
function mossPanelMoon(c, x, y, s, lit) { const mo = mossSpr('moon', 'moon' + lit, 400, 400, (cc) => mossDrawMoon(cc, lit), 2); c.drawImage(mo.cv, x - 200 * s, y - 200 * s, 400 * s, 400 * s); }
function mossPanelCanopy(c, w, h, y, col, glow, t) {
  const lit = col === '#0f3346', T3 = lit ? ['#0b2a3a', '#0f3346', '#1d5a6a'] : ['#030a12', '#061420', '#0e2533'], rim = lit ? 'rgba(150,255,230,.3)' : 'rgba(130,190,240,.18)';
  c.fillStyle = vgrad(c, y - 40, y + 10, ['rgba(80,120,200,0)', lit ? 'rgba(80,160,190,.3)' : 'rgba(50,70,140,.25)']); c.fillRect(0, y - 40, w, 50);
  c.fillStyle = T3[0]; c.fillRect(0, y, w, h - y + 60);
  for (let i = 0; i < w / 36 + 2; i++) { const x = i * 36 + hash(i) * 18, r = 20 + hash(i + 3) * 16; mossClump(c, x, y - hash(i * 2) * 18, r, T3, i * 1.7, i % 2 ? rim : null, true); }
  if (glow) for (let i = 0; i < w / 10; i++) { const x = hash(i * 3) * w, yy = y - 14 + hash(i * 7) * (h - y + 10), a = glow * (0.4 + 0.4 * Math.sin(t * 2 + i)); mossGlow(c, x, yy, 5, MOSS_GLOWS[i % 6], a); }
}
function mossPanelGround(c, w, y, h) {
  c.fillStyle = '#163f3e'; c.fillRect(0, y, w, h - y + 60);
  c.fillStyle = '#24695a'; c.beginPath(); c.moveTo(0, y + 6); for (let x = 0; x <= w + 16; x += 16) c.quadraticCurveTo(x + 8, y + 12 + hash(x) * 5, x + 16, y + 5); c.lineTo(w, y - 2); c.lineTo(0, y - 2); c.closePath(); c.fill();
  c.fillStyle = '#3f9e7e'; for (let x = 0; x < w; x += 14) { ell(c, x + hash(x) * 8, y, 7, 2.5); c.fill(); }
  for (let x = 10; x < w; x += 40) mossGlow(c, x + hash(x) * 20, y + 2, 8, MOSS_TEAL, 0.5);
}
function mossPanelSummit(c, x, y, s, col) {
  c.fillStyle = col; c.beginPath(); c.moveTo(x - 160 * s, y + 80 * s); c.lineTo(x - 70 * s, y - 10 * s); c.lineTo(x - 40 * s, y - 40 * s); c.lineTo(x, y - 70 * s); c.lineTo(x + 40 * s, y - 40 * s); c.lineTo(x + 90 * s, y + 10 * s); c.lineTo(x + 170 * s, y + 80 * s); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(180,200,255,.35)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, y - 70 * s); c.lineTo(x + 40 * s, y - 40 * s); c.lineTo(x + 90 * s, y + 10 * s); c.lineTo(x + 170 * s, y + 80 * s); c.stroke();
  for (let i = 0; i < 8; i++) { const px = x - 120 * s + i * 34 * s, py = y + 40 * s + Math.abs(i - 3.5) * 6 * s; c.fillStyle = col; circ(c, px, py, 9 * s); c.fill(); }
}
function mossComicIntro() {
  return [
    [
      { caption: 'Old Wick counts the silver Moonmoths every night. For sixty-two years the answer has been one.', draw(c, t, w, h) {
        mossPanelJungle(c, w, h, true, t); mossPanelMoon(c, 250, 50, 0.45, true);
        mossPanelSummit(c, 150, 230, 1.1, '#28306e');
        mossDrawLantern(c, 150, 96, 0.55, 'lit');
        mossPanelCanopy(c, w, h, 200, '#0f3346', 1, t);
      } },
      { caption: 'Its glow guided the great silver Moonmoth home to roost…', draw(c, t, w, h) {
        mossPanelJungle(c, w, h, true, t);
        mossPanelSummit(c, 150, 230, 1, '#28306e');
        mossDrawLantern(c, 150, 150, 0.3, 'lit');
        c.save(); c.translate(150 + Math.sin(t * 0.8) * 30, 92 + Math.cos(t * 0.8) * 8); mossDrawMoonmoth(c, t, 0.38); c.restore();
      } },
      { caption: '…and wherever her wings passed, the whole jungle glowed.', draw(c, t, w, h) {
        mossPanelJungle(c, w, h, true, t);
        c.save(); c.translate(70 + ((t * 30) % 260), 50); mossDrawMoonmoth(c, t, 0.14); c.restore();
        mossPanelCanopy(c, w, h, 120, '#0f3346', 1, t);
        for (let i = 0; i < 4; i++) { c.save(); c.translate(40 + i * 75, 222); c.scale(0.7, 0.7); mushroom(c, 0, 0, 1, 1, ['#5ee6d0', '#ff8fd0', '#9b7bff', '#ffb04a'][i]); c.restore(); }
        for (let i = 0; i < 9; i++) { c.save(); c.translate(hash(i) * w, 120 + hash(i + 2) * 70 + Math.sin(t * 2 + i) * 6); drawFirefly(c, t, i); c.restore(); }
      } },
    ],
    [
      { caption: 'Then, one night, something with very big eyes crept up the summit…', draw(c, t, w, h) {
        mossPanelJungle(c, w, h, false, t); mossPanelMoon(c, 60, 50, 0.4, false);
        mossPanelSummit(c, 150, 230, 1.1, '#0d1330');
        mossDrawLantern(c, 175, 92, 0.6, t % 2 < 1.2 ? 'glass' : 'cracked');
        c.save(); c.translate(90, 210); mossDrawGloomble(c, t, { s: 0.9, angry: true, lookX: 1 }); c.restore();
        panelSfx(c, 'CRACK!', 230, 40, 30, '#e8f0ff', 0.15);
      } },
      { caption: 'The glass split. The five Moon-fireflies scattered into the jungle in fright.', draw(c, t, w, h) {
        mossPanelJungle(c, w, h, false, t);
        mossPanelCanopy(c, w, h, 170, '#061420', 0, t);
        mossDrawLantern(c, 150, 92, 0.45, 'cracked');
        for (let i = 0; i < 5; i++) { const a = -0.3 + i * 0.85, d = 40 + ((t * 40) % 90); c.save(); c.translate(150 + Math.cos(a) * d * 1.4, 140 + Math.sin(a) * d * 0.7); mossDrawMoonfly(c, t, i, 0.5); c.restore(); }
      } },
      { caption: 'Now the glow is fading fast… and a Kitefish is coming in to land.', draw(c, t, w, h) {
        mossPanelJungle(c, w, h, false, t); mossPanelMoon(c, 250, 46, 0.4, false);
        mossPanelCanopy(c, w, h, 170, '#061420', 0.15, t);
        c.save(); c.translate(150, 150 + Math.sin(t * 2) * 5); drawKitefish(c, t, 0.55); c.restore();
        panelPlayer(c, 152, 142 + Math.sin(t * 2) * 5, 0.55, { facing: 1, mood: 'wow' });
        const bl = (t % 3) < 0.15; for (const k of [-1, 1]) { ell(c, 250 + k * 8, 200, 4, bl ? 1 : 5); c.fillStyle = '#fff4b0'; c.fill(); }
      } },
    ],
  ];
}
function mossComicOutro() {
  const nm = S ? S.name : 'friend';
  return [
    [
      { caption: 'The Moon Lantern blazed, with all five fireflies safely home.', draw(c, t, w, h) {
        mossPanelJungle(c, w, h, true, t); mossPanelMoon(c, 50, 46, 0.4, true);
        mossPanelSummit(c, 150, 240, 1.1, '#28306e');
        mossDrawLantern(c, 150, 96, 0.6, 'lit');
        mossPanelCanopy(c, w, h, 205, '#0f3346', 1, t);
        for (let i = 0; i < 6; i++) { c.save(); c.translate(150 + Math.cos(t * 0.8 + i) * 90, 120 + Math.sin(t * 0.8 + i) * 30); drawFirefly(c, t, i); c.restore(); }
      } },
      { caption: 'One silver moth came home. Three small ones came out to meet her.', draw(c, t, w, h) {
        mossPanelJungle(c, w, h, true, t);
        mossPanelCanopy(c, w, h, 150, '#0f3346', 1, t);
        c.save(); c.translate(150 + Math.sin(t * 0.7) * 40, 125 + Math.cos(t * 1.4) * 8); mossDrawMoonmoth(c, t, 0.3); c.restore();
        for (let k = -1; k <= 1; k++) { c.save(); c.translate(150 + 53 * k, 171 + 8 * Math.sin(t * 2 + k)); mossDrawMoonmoth(c, t, .14); c.restore(); }
        for (let i = 0; i < 4; i++) { c.save(); c.translate(40 + i * 75, 224); c.scale(0.6, 0.6); mushroom(c, 0, 0, 1, 1, ['#5ee6d0', '#ff8fd0', '#9b7bff', '#ffb04a'][i]); c.restore(); }
      } },
      { caption: 'And Gloomble kept one bend of the river dark, so there would always be stars.', draw(c, t, w, h) {
        mossPanelJungle(c, w, h, true, t);
        mossPanelCanopy(c, w, h, 185, '#0f3346', 1, t);
        c.save(); c.translate(150, 210); mossDrawGloomble(c, t, { s: 1.15, goggles: true, happy: true }); c.restore();
        for (let i = 0; i < 5; i++) { c.save(); c.translate(150 + Math.cos(t + i * 1.26) * 110, 80 + Math.sin(t + i * 1.26) * 30); mossDrawMoonfly(c, t, i, 0.45); c.restore(); }
      } },
    ],
    [
      { caption: 'The Keeper of the Dark helps out with the lamp too. He polishes the glass with his ears.', draw(c, t, w, h) {
        mossPanelJungle(c, w, h, true, t);
        for (let i = 0; i < 9; i++) { rr(c, i * 36 - 4, 200, 38, 30, 3); fs(c, shade('#5a5678', (hash(i) - 0.5) * 0.2), 2); } c.fillStyle = '#2f7a5e'; for (let i = 0; i < 6; i++) { ell(c, 20 + i * 52, 201, 12, 3); c.fill(); }
        mossDrawLantern(c, 190, 92, 0.6, 'lit');
        panelPerson(c, MOSS_LOOKS.wick, 70, 212, 1.5, { facing: 1, mood: 'happy' });
        c.save(); c.translate(250, 212 - Math.abs(Math.sin(t * 3)) * 6); mossDrawGloomble(c, t, { s: 0.75, goggles: true, happy: true }); c.restore();
      } },
      { caption: 'Tansy and Sparkbert became Official Firefly Wranglers. Blink, blink.', draw(c, t, w, h) {
        mossPanelJungle(c, w, h, true, t);
        mossPanelCanopy(c, w, h, 150, '#0f3346', 1, t);
        mossPanelGround(c, w, 206, h);
        panelPerson(c, MOSS_LOOKS.tansy, 120, 214, 1.8, { facing: 1, mood: 'happy' });
        c.save(); c.translate(205, 120 + Math.sin(t * 3) * 10); mossDrawMoonfly(c, t, 1, (t % 1.2) < 0.15 || ((t % 1.2) > 0.3 && (t % 1.2) < 0.45) ? 0.4 : 0.8); c.restore();
      } },
      { caption: `Everyone waved until the Kitefish was just one more star in the sky. Come back soon, ${nm}!`, draw(c, t, w, h) {
        mossPanelJungle(c, w, h, true, t);
        mossPanelCanopy(c, w, h, 170, '#0f3346', 1, t);
        c.save(); c.translate(225 + Math.sin(t) * 6, 150 + Math.sin(t * 2) * 4); drawKitefish(c, t, 0.3); c.restore();
        mossPanelGround(c, w, 206, h);
        panelPerson(c, MOSS_LOOKS.wick, 60, 214, 0.9, { facing: 1, mood: 'happy' });
        panelPerson(c, MOSS_LOOKS.tansy, 110, 214, 0.9, { facing: 1, mood: 'happy' });
        c.save(); c.translate(165, 214); mossDrawGloomble(c, t, { s: 0.5, goggles: true, happy: true }); c.restore();
      } },
    ],
  ];
}
function mossMapArt(c, t) {
  const L = !!(S && mossLit()), g = L ? 1 : 0.35 + 0.12 * Math.sin(t * 3);
  // sea shadow + rocky base + mossy top
  c.fillStyle = 'rgba(20,30,70,.3)'; ell(c, 4, 14, 124, 30); c.fill();
  ell(c, 0, 6, 112, 30); fs(c, '#2a3d58');
  c.save(); ell(c, 0, 6, 112, 30); c.clip(); c.strokeStyle = 'rgba(10,6,30,.35)'; c.lineWidth = 2; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-112, 10 + i * 6); c.quadraticCurveTo(0, 16 + i * 6, 112, 10 + i * 6); c.stroke(); } c.restore();
  ell(c, -4, -4, 98, 24); fs(c, '#3fa88a');
  // waterfall off the edge
  c.fillStyle = 'rgba(170,220,255,.75)'; c.fillRect(70, -2, 10, 30); c.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 3; i++) c.fillRect(72 + i * 3, ((t * 30 + i * 9) % 26) - 2, 1.5, 6);
  // the summit with its path and the lantern arch
  c.beginPath(); c.moveTo(-30, -22); c.lineTo(-6, -70); c.lineTo(4, -96); c.lineTo(16, -76); c.lineTo(36, -22); c.closePath(); fs(c, '#3a3456');
  c.strokeStyle = 'rgba(190,200,255,.45)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(4, -96); c.lineTo(16, -76); c.lineTo(36, -22); c.stroke();
  c.strokeStyle = 'rgba(255,220,150,.5)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-14, -24); c.lineTo(6, -40); c.lineTo(-4, -56); c.lineTo(8, -74); c.stroke();
  // layered canopy clumps
  const T3a = ['#123a34', '#1a4e44', '#2a6a5a'], T3b = ['#1a4e44', '#25604f', '#3a8a6e'];
  for (const [x, y, r, t3] of [[-74, -16, 22, T3a], [-46, -26, 26, T3b], [52, -22, 24, T3a], [80, -12, 18, T3b], [-12, -12, 17, T3b], [20, -8, 15, T3a], [-90, -4, 14, T3b]]) mossClump(c, x, y, r, t3, x, 'rgba(170,240,220,.35)', true);
  mossGlow(c, 4, -104, 46, '#fff4be', 0.85 * g);
  mossDrawLantern(c, 4, -112, 0.16, L ? 'lit' : 'cracked');
  mushroom(c, -62, -6, 0.32, g, '#ff8fd0'); mushroom(c, 64, -4, 0.28, g, '#5ee6d0'); mushroom(c, 30, -2, 0.22, g, '#9b7bff');
  for (let i = 0; i < 8; i++) { const x = -84 + i * 24, y = -40 - (i % 2) * 18 + Math.sin(t + i) * 4; mossGlow(c, x, y, 7, '#e6ff96', 0.5 + 0.5 * Math.sin(t * 3 + i)); }
  // mist ring
  c.fillStyle = 'rgba(190,215,255,.16)'; ell(c, 0, 4, 120, 10); c.fill();
  if (L) { c.save(); c.translate(4 + Math.cos(t) * 50, -120 + Math.sin(t * 2) * 8); c.scale(0.1, 0.1); mossDrawMoonmoth(c, t, 1); c.restore(); }
}
function mossCardArt(c, t, w, h) {
  mossPanelJungle(c, w, h, false, t);
  mossPanelMoon(c, 430, 42, 0.5, false);
  // moonbeams
  for (let i = 0; i < 3; i++) { const lg = c.createLinearGradient(430, 42, 200 + i * 60, h); lg.addColorStop(0, 'rgba(220,230,255,.12)'); lg.addColorStop(1, 'rgba(220,230,255,0)'); c.fillStyle = lg; c.beginPath(); c.moveTo(430, 42); c.lineTo(170 + i * 70, h); c.lineTo(210 + i * 70, h); c.closePath(); c.fill(); }
  mossPanelSummit(c, 250, 112, 0.9, '#121a40');
  mossGlow(c, 250, 30, 50, '#fff4be', 0.3 + 0.1 * Math.sin(t * 3));
  mossDrawLantern(c, 250, 22, 0.22, 'cracked');
  mossPanelCanopy(c, w, h, 128, '#061420', 0.45, t);
  // glowing mushrooms and bells in the near foliage
  for (const [x, col, s] of [[40, '#5ee6d0', 0.55], [92, '#ff8fd0', 0.4], [470, '#9b7bff', 0.5]]) mossGlowShroom(c, x, h + 2, s, col, 0.5);
  for (let i = 0; i < 5; i++) { c.save(); c.translate(60 + i * 95 + Math.sin(t + i) * 10, 96 + Math.cos(t * 1.3 + i) * 12); mossDrawMoonfly(c, t, i, 0.4); c.restore(); }
  // hanging vines framing the top corners
  for (const [x, l] of [[10, 70], [26, 44], [484, 60], [470, 36]]) { c.strokeStyle = '#030a10'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + Math.sin(t + x) * 4, l * 0.5, x, l); c.stroke(); mossGlow(c, x, l + 3, 8, MOSS_TEAL, 0.6); }
  // the watcher in the bushes
  mossClump(c, 418, 168, 30, ['#020810', '#05101a', '#0a1e2a'], 3, 'rgba(110,220,210,.25)', true);
  const bl = (t % 3.3) < 0.15; for (const k of [-1, 1]) { mossGlow(c, 418 + k * 9, 158, 10, '#fff4b0', 0.4); ell(c, 418 + k * 9, 158, 5, bl ? 1 : 6); c.fillStyle = '#fff4b0'; c.fill(); if (!bl) { c.fillStyle = INK; circ(c, 418 + k * 9, 159, 1.8); c.fill(); } }
}
function mossStampArt(c, t) {
  // scalloped stamp edge
  c.beginPath(); for (let i = 0; i <= 48; i++) { const a = i / 48 * TAU, r = i % 2 ? 80 : 84; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); fs(c, '#e8dcc0', 3);
  circ(c, 0, 0, 72); c.fillStyle = vgrad(c, -72, 72, ['#0c1438', '#123a34', '#0c2a28']); c.fill();
  c.save(); circ(c, 0, 0, 72); c.clip();
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,250,225,${0.4 + 0.4 * Math.abs(Math.sin(t + i))})`; c.fillRect(-70 + hash(i) * 140, -70 + hash(i + 4) * 70, 1.5, 1.5); }
  for (let i = 0; i < 7; i++) mossClump(c, -78 + i * 26, 64 - (i % 2) * 6, 20, ['#06201e', '#0c302c', '#16483e'], i, 'rgba(150,255,220,.3)', true);
  c.save(); c.translate(0, -6); mossDrawMoonmoth(c, t, 0.36); c.restore();
  mossDrawLantern(c, 0, -2, 0.42, 'lit');
  c.restore();
  circ(c, 0, 0, 72); c.lineWidth = 3; c.strokeStyle = '#c9a24a'; c.stroke(); circ(c, 0, 0, 66); c.lineWidth = 1.2; c.strokeStyle = 'rgba(201,162,74,.6)'; c.stroke();
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5; mossGlow(c, Math.cos(a) * 62, Math.sin(a) * 62, 12, '#f4ff9e', 0.7); c.fillStyle = '#f4ff9e'; circ(c, Math.cos(a) * 62, Math.sin(a) * 62, 4); c.fill(); }
}

// craggy rock ledges everywhere instead of the default bowls
for (const id in SCENES) if (SCENES[id].island === 'moss') for (const p of SCENES[id].plats || []) if (p.s === 'rock' && !p.draw) p.draw = mossRockDraw;
// every moss scene picks day/night/boss music by state
for (const id in SCENES) if (SCENES[id].island === 'moss') mossMusic(SCENES[id], id === 'moss_summit');

// ============================================================
// 3D DIORAMAS (three.js, see src/ART3D.md). Every 2D painter above stays as the
// fallback for machines without WebGL. Everything below is moss-local.
// ============================================================
const mossR3 = () => typeof r3Active === 'function' && r3Active();
const MOSS3 = { g: { value: 0.6 }, mats: new Map(), q: null, spots: [], flies: [], tex: new Map() };
const moss3GT = () => 0.42 + 0.58 * mossG();
const MOSS3C = { bark: '#3e3156', barkD: '#2a2242', barkL: '#54456e', moss: '#2f8a6e', mossD: '#1f5e52', mossL: '#56c79a', leaf: '#14403c', leafD: '#0c2a2c', stone: '#5e5a7e', stoneD: '#46425f', stoneL: '#77739a', wood: '#94603c', woodD: '#5e3c28', woodL: '#a87448', rope: '#c9a26a', stem: '#d8cfea', far: '#1b1c42', farD: '#13152f' };

// ---------- materials: shared, cached; glow ones breathe with the Hollow's brightness ----------
function moss3Mat(o) {
  const key = JSON.stringify(o, (k, v) => (v && v.isTexture ? v.uuid : v));
  let m = MOSS3.mats.get(key); if (m) return m;
  const T3 = THREE;
  m = new T3.MeshStandardMaterial({ color: new T3.Color(o.col || '#888888'), roughness: o.rough ?? 0.8, metalness: o.metal ?? 0, flatShading: !!o.flat });
  if (o.tex) m.map = M3.tex(o.tex);
  if (o.map) m.map = o.map;
  if (o.alphaTest) m.alphaTest = o.alphaTest;
  if (o.side === 2) m.side = T3.DoubleSide;
  if (o.opacity != null) { m.transparent = true; m.opacity = o.opacity; m.depthWrite = false; }
  if (o.glow) { m.emissive = new T3.Color(o.emissive || o.col); m.emissiveIntensity = o.glow; if (o.emap) m.emissiveMap = o.emap.isTexture ? o.emap : m.map; }
  const sway = o.sway || '', gl = !!o.glow && o.pulse !== false;
  if (sway || gl) {
    const amp = { value: o.amp ?? 6 };
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = R3.time; sh.uniforms.uMossG = MOSS3.g; sh.uniforms.uAmp = amp;
      let v = 'uniform float uTime, uAmp; varying vec3 vMW;\n' + sh.vertexShader;
      if (sway) v = v.replace('#include <begin_vertex>', `#include <begin_vertex>
        { float w = ${sway === 'up' ? 'uv.y' : '1.0 - uv.y'}; w *= w; float ph = position.x * 0.013 + position.z * 0.011 + position.y * 0.004;
          transformed.x += sin(uTime * 1.2 + ph) * uAmp * w; transformed.z += cos(uTime * 0.85 + ph * 1.3) * uAmp * 0.6 * w; }`);
      v = v.replace('#include <project_vertex>', '#include <project_vertex>\n vMW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.vertexShader = v;
      sh.fragmentShader = 'uniform float uTime, uMossG; varying vec3 vMW;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' +
        (gl ? 'totalEmissiveRadiance *= uMossG * (0.8 + 0.2 * sin(uTime * 1.7 + vMW.x * 0.011 + vMW.y * 0.017 + vMW.z * 0.006));' : ''));
    };
    m.customProgramCacheKey = () => 'moss3|' + sway + '|' + gl;
  }
  MOSS3.mats.set(key, m); return m;
}
const moss3G = (col, k = 1.6, o = {}) => moss3Mat({ col: o.base || col, emissive: col, glow: k < 1.2 ? 0.9 : k < 2 ? 1.6 : 2.4, rough: o.rough ?? 0.45, sway: o.sway, amp: o.amp, pulse: o.pulse, opacity: o.opacity });
// put a mesh into the current K parent at game coords (y down)
function moss3M(K, geo, mat, x, y, z, o = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, -y, z || 0);
  if (o.s != null) { if (typeof o.s === 'number') m.scale.setScalar(o.s); else m.scale.set(o.s[0], o.s[1], o.s[2]); }
  if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
  if (o.order) m.rotation.order = o.order;
  m.castShadow = o.cast ?? false; m.receiveShadow = o.recv ?? true;
  K.add(m, o); return m;
}
// cached unit geometries
const MOSS3G = {
  sph: () => M3.geo('m3sph', () => new THREE.IcosahedronGeometry(1, 2)),
  sphLo: () => M3.geo('m3sphlo', () => new THREE.IcosahedronGeometry(1, 1)),
  sphS: () => M3.geo('m3sphs', () => new THREE.SphereGeometry(1, 18, 12)),
  dome: () => M3.geo('m3dome', () => new THREE.SphereGeometry(1, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2)),
  disc: () => M3.geo('m3disc', () => { const g = new THREE.CircleGeometry(1, 20); g.rotateX(Math.PI / 2); return g; }),
  cyl: () => M3.geo('m3cyl', () => { const g = new THREE.CylinderGeometry(1, 1, 1, 14); g.translate(0, 0.5, 0); return g; }),
  cone: () => M3.geo('m3cone', () => { const g = new THREE.CylinderGeometry(0, 1, 1, 10); g.translate(0, 0.5, 0); return g; }),
  stem: () => M3.geo('m3stem', () => { const g = new THREE.LatheGeometry([[0, 0], [1.25, 0], [1.05, 0.12], [0.85, 0.4], [0.78, 0.75], [0.7, 1], [0, 1]].map(([r, y]) => new THREE.Vector2(r, y)), 10); return g; }),
  strand: () => M3.geo('m3strand', () => { const g = new THREE.CylinderGeometry(1, 0.35, 1, 4, 4, true); g.translate(0, -0.5, 0); return g; }),
  tip: () => M3.geo('m3tip', () => { const g = new THREE.IcosahedronGeometry(1, 0); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, 0, 0); return g; }),
  bell: () => M3.geo('m3bell', () => new THREE.LatheGeometry([[0, 1], [0.35, 0.98], [0.55, 0.75], [0.62, 0.35], [0.95, 0.02], [0.85, 0], [0.5, 0.25], [0, 0.3]].map(([r, y]) => new THREE.Vector2(r, y)), 12)),
  rbox: () => M3.geo('m3rbox', () => new THREE.RoundedBoxGeometry(1, 1, 1, 2, 0.12)),
  box: () => M3.geo('m3box', () => new THREE.BoxGeometry(1, 1, 1)),
  frond: () => M3.geo('m3frond', () => {
    const n = 7, pos = [], uv = [], idx = [];
    for (let i = 0; i <= n; i++) { const t = i / n, out = t, up = Math.sin(t * Math.PI * 0.62) * 0.55 - t * t * 0.25, w = 0.24;
      for (const s of [-1, 1]) { pos.push(s * w, up, out); uv.push(s < 0 ? 0 : 1, t); } }
    for (let i = 0; i < n; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }),
  blade: () => M3.geo('m3blade', () => { const g = new THREE.CylinderGeometry(0.15, 1, 1, 4, 3, true); g.translate(0, 0.5, 0); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i)); return g; }),
  shelf: () => M3.geo('m3shelf', () => { const g = new THREE.CylinderGeometry(1, 0.8, 0.22, 12, 1, false, -Math.PI / 2, Math.PI); return g; }),
  ring: () => M3.geo('m3ring', () => new THREE.TorusGeometry(1, 0.16, 6, 20)),
};
// procedural textures
function moss3Tex(key, w, h, draw) {
  let t = MOSS3.tex.get(key); if (t) return t;
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h);
  t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; MOSS3.tex.set(key, t); return t;
}
const moss3FernTex = () => moss3Tex('fern', 64, 256, (c, w, h) => {
  c.clearRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(w / 2, h); c.lineTo(w / 2, 4); c.stroke();
  c.fillStyle = '#fff';
  for (let y = h - 14; y > 8; y -= 11) { const k = (y / h), len = (w / 2 - 3) * (0.35 + 0.65 * Math.sin(k * Math.PI * 0.95)); for (const s of [-1, 1]) { c.beginPath(); c.moveTo(w / 2, y + 3); c.quadraticCurveTo(w / 2 + s * len * 0.6, y - 6, w / 2 + s * len, y - 10); c.quadraticCurveTo(w / 2 + s * len * 0.5, y + 2, w / 2, y + 7); c.fill(); } }
});
const moss3StripeTex = (key, cols, n = 8, vertical = false) => moss3Tex('stripe' + key, vertical ? 256 : 16, vertical ? 16 : 256, (c, w, h) => { for (let i = 0; i < n; i++) { c.fillStyle = cols[i % cols.length]; if (vertical) c.fillRect(i * w / n, 0, w / n + 1, h); else c.fillRect(0, i * h / n, w, h / n + 1); } });

// ---------- batched glow quads (halos, light shafts, mist): one draw call each ----------
function moss3Halo(x, y, z, r, col, a = 0.5, o = {}) { if (MOSS3.q) MOSS3.q.halo.push({ x, y, z, w: r * 2, h: r * 2, col, a, g: o.g ?? 1, sp: o.sp ?? 1, ph: o.ph }); }
function moss3Shaft(x, y1, y2, w1, w2, z, col = '#bfe0ff', a = 0.18, dx = 0) { if (MOSS3.q) MOSS3.q.shaft.push({ x, y1, y2, w1, w2, z, col, a, dx, g: 0, sp: 1 }); }
function moss3Mist(x1, x2, y, h, z, col = '#6ab8c8', a = 0.18, sp = 1) { if (MOSS3.q) MOSS3.q.mist.push({ x: (x1 + x2) / 2, y, w: x2 - x1, h, z, col, a, g: 0, sp }); }
function moss3QuadMesh(K, list, kind) {
  if (!list.length) return;
  const T3 = THREE, n = list.length, pos = new Float32Array(n * 12), uv = new Float32Array(n * 8), col = new Float32Array(n * 12), prm = new Float32Array(n * 16), idx = [];
  const UV = [[0, 1], [1, 1], [1, 0], [0, 0]];
  list.forEach((q, i) => {
    const c = kind === 'shaft' ? [[q.x - q.w1 / 2, q.y1], [q.x + q.w1 / 2, q.y1], [q.x + q.dx + q.w2 / 2, q.y2], [q.x + q.dx - q.w2 / 2, q.y2]]
      : [[q.x - q.w / 2, q.y - q.h / 2], [q.x + q.w / 2, q.y - q.h / 2], [q.x + q.w / 2, q.y + q.h / 2], [q.x - q.w / 2, q.y + q.h / 2]];
    const C = new T3.Color(q.col);
    for (let k = 0; k < 4; k++) { const j = i * 4 + k; pos.set([c[k][0], -c[k][1], q.z], j * 3); uv.set(UV[k], j * 2); col.set([C.r, C.g, C.b], j * 3); prm.set([q.a, q.ph ?? M3.hsh(i * 7.7 + q.x) * 6.28, q.g, q.sp], j * 4); }
    idx.push(i * 4, i * 4 + 3, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 1);
  });
  const g = new T3.BufferGeometry();
  g.setAttribute('position', new T3.BufferAttribute(pos, 3)); g.setAttribute('uv', new T3.BufferAttribute(uv, 2)); g.setAttribute('aCol', new T3.BufferAttribute(col, 3)); g.setAttribute('aP', new T3.BufferAttribute(prm, 4)); g.setIndex(idx);
  const fog = R3.scene.fog || { near: 2000, far: 9000 };
  const FR = {
    halo: 'vec2 d = vUv * 2.0 - 1.0; float r = length(d); float a = pow(max(0.0, 1.0 - r), 2.2); float k = mix(1.0, uMossG, vP.z) * (0.84 + 0.16 * sin(uTime * vP.w * 1.6 + vP.y)); gl_FragColor = vec4(vCol * a * vP.x * k * (1.0 - vFog * 0.9), 1.0);',
    shaft: 'float u = vUv.x, v = vUv.y; float a = pow(max(0.0, sin(u * 3.14159)), 1.7) * (0.25 + 0.75 * v) * smoothstep(0.0, 0.35, v) * smoothstep(1.0, 0.9, v); a *= 0.8 + 0.2 * sin(uTime * 0.6 + vW.x * 0.015 + v * 5.0 + vP.y); gl_FragColor = vec4(vCol * a * vP.x * (1.0 - vFog * 0.7), 1.0);',
    mist: 'vec2 p = vec2(vW.x * 0.0045 + uTime * 0.018 * vP.w, vW.y * 0.012 + vP.y); float n = fbm(p) * 0.65 + fbm(p * 2.3 + vec2(uTime * 0.01, 0.0)) * 0.35; float a = smoothstep(0.32, 0.8, n) * pow(max(0.0, sin(vUv.y * 3.14159)), 1.4) * smoothstep(0.0, 0.06, vUv.x) * smoothstep(1.0, 0.94, vUv.x); gl_FragColor = vec4(vCol, a * vP.x);',
  };
  const m = new T3.ShaderMaterial({
    uniforms: { uTime: R3.time, uMossG: MOSS3.g, uFogN: { value: fog.near }, uFogF: { value: fog.far } },
    vertexShader: 'attribute vec3 aCol; attribute vec4 aP; uniform float uFogN, uFogF; varying vec2 vUv; varying vec3 vCol; varying vec4 vP; varying float vFog; varying vec2 vW;\n void main(){ vUv = uv; vCol = aCol; vP = aP; vW = position.xy; vec4 mv = modelViewMatrix * vec4(position, 1.0); vFog = smoothstep(uFogN, uFogF, -mv.z); gl_Position = projectionMatrix * mv; }',
    fragmentShader: `uniform float uTime, uMossG; varying vec2 vUv; varying vec3 vCol; varying vec4 vP; varying float vFog; varying vec2 vW;
      float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y); }
      float fbm(vec2 p){ return vn(p) * 0.55 + vn(p * 2.1 + 3.1) * 0.3 + vn(p * 4.3 + 7.7) * 0.15; }
      void main(){ ${FR[kind]} }`,
    transparent: true, depthWrite: false, side: T3.DoubleSide, blending: kind === 'mist' ? T3.NormalBlending : T3.AdditiveBlending, fog: false,
  });
  const mesh = new T3.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = kind === 'mist' ? 2 : 3; mesh.userData.dynamic = true;
  K.add(mesh);
}
// fireflies: one Points cloud, many colours, each wandering and blinking
function moss3Flies(x1, x2, y1, y2, n, o = {}) { MOSS3.flies.push({ x1, x2, y1, y2, n, z1: o.z1 ?? -300, z2: o.z2 ?? 200, cols: o.cols || ['#e6ff9a', '#f4ffb0', '#b8ffd8', '#9ff0ff', '#ffd6f0'], size: o.size || 1, wander: o.wander ?? 1 }); }
function moss3FlyMesh(K) {
  const T3 = THREE; let N = 0; for (const f of MOSS3.flies) N += f.n; if (!N) return;
  const pos = new Float32Array(N * 3), col = new Float32Array(N * 3), sd = new Float32Array(N * 3); let i = 0;
  MOSS3.flies.forEach((f, fi) => { for (let k = 0; k < f.n; k++, i++) { const h = (a) => M3.hsh(k * a + fi * 13.1 + f.x1 * 0.01);
    pos.set([f.x1 + h(1.31) * (f.x2 - f.x1), -(f.y1 + h(2.71) * (f.y2 - f.y1)), f.z1 + h(4.13) * (f.z2 - f.z1)], i * 3);
    const C = new T3.Color(f.cols[k % f.cols.length]); col.set([C.r, C.g, C.b], i * 3); sd.set([h(9.9), f.size, f.wander], i * 3); } });
  const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(pos, 3)); g.setAttribute('aCol', new T3.BufferAttribute(col, 3)); g.setAttribute('aS', new T3.BufferAttribute(sd, 3));
  const fog = R3.scene.fog || { near: 2000, far: 9000 };
  const m = new T3.ShaderMaterial({ transparent: true, depthWrite: false, blending: T3.AdditiveBlending, fog: false,
    uniforms: { uTime: R3.time, uMossG: MOSS3.g, uScale: { get value() { return R3.h / H; } }, uFogN: { value: fog.near }, uFogF: { value: fog.far } },
    vertexShader: `attribute vec3 aCol; attribute vec3 aS; uniform float uTime, uScale, uMossG, uFogN, uFogF; varying vec3 vCol; varying float vA;
      void main(){ vec3 p = position; float s = aS.x; float t = uTime * (0.3 + s * 0.45);
        p.x += (sin(t * 0.9 + s * 40.0) * 34.0 + sin(t * 2.3 + s * 9.0) * 7.0) * aS.z; p.y += sin(t * 1.3 + s * 17.0) * 20.0 * aS.z; p.z += cos(t * 0.7 + s * 23.0) * 26.0 * aS.z;
        float bl = 0.5 + 0.5 * sin(uTime * (1.3 + s * 2.2) + s * 60.0); vA = (0.15 + 0.85 * bl * bl) * (0.55 + 0.45 * uMossG);
        vec4 mv = modelViewMatrix * vec4(p, 1.0); vA *= 1.0 - smoothstep(uFogN, uFogF, -mv.z) * 0.8; vCol = aCol;
        gl_PointSize = (7.0 + s * 9.0) * aS.y * uScale * (${R3.D.toFixed(1)} / -mv.z); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: 'varying vec3 vCol; varying float vA; void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d); float a = pow(smoothstep(0.5, 0.0, r), 2.0) * 0.7 + smoothstep(0.14, 0.0, r) * 1.6; gl_FragColor = vec4(vCol * a * vA * 1.6, 1.0); }' });
  const pts = new T3.Points(g, m); pts.frustumCulled = false; pts.userData.dynamic = true; pts.renderOrder = 4; K.add(pts);
}
// camera-following light rig: many light "spots" in the set, the nearest few get real point lights
function moss3Spot(x, y, z, col, int = 1.5, dist = 380, o = {}) { MOSS3.spots.push({ x, y, z, col: new THREE.Color(col), int, dist, fl: o.fl, g: o.g ?? 1, when: o.when }); }
function moss3Rig(K, n = 4) {
  const spots = MOSS3.spots; if (!spots.length) return; n = Math.min(n, spots.length);
  const L = []; for (let i = 0; i < n; i++) { const l = new THREE.PointLight('#ffffff', 0, 300, 0); K.add(l); L.push(l); }
  K.anim((t) => {
    const cx = cam.x + W / 2, cy = cam.y + H / 2;
    for (const s of spots) { s.d = (s.when && !s.when()) ? 1e9 : Math.max(0, Math.abs(s.x - cx) - 520) + Math.max(0, Math.abs(s.y - cy) - 300) * 1.2; }
    const pick = spots.slice().sort((a, b) => a.d - b.d);
    for (let i = 0; i < n; i++) { const s = pick[i], l = L[i], w = Math.max(0, 1 - s.d / 320); l.position.set(s.x, -s.y, s.z); l.color.copy(s.col); l.distance = s.dist;
      l.intensity = s.int * w * (s.g ? 0.35 + 0.65 * MOSS3.g.value : 1) * (s.fl ? 0.86 + Math.sin(t * 11 + s.x) * 0.08 + Math.sin(t * 6.3 + s.y) * 0.06 : 1); }
  });
}
// dark scenes: colour the engine's light pool to match scene.lights() entries [x, y, r, col]
function moss3PoolColors(sc) {
  if (!R3.pool.length || !sc.lights) return;
  const L = sc.lights(); for (let i = 1; i < R3.pool.length; i++) { const s = L[i - 1]; if (s && s[3]) R3.pool[i].color.set(s[3]); }
}
// dark scenes: the engine takes only the first 6 lights, so in 3D hand it the 6 nearest the camera
function moss3Near(L, n = 6) {
  if (!mossR3()) return L;
  const cx = cam.x + W / 2, cy = cam.y + H / 2, d = (s) => Math.max(0, Math.abs(s[0] - cx) - 480 - s[2]) + Math.max(0, Math.abs(s[1] - cy) - 270 - s[2]);
  return L.slice().sort((a, b) => d(a) - d(b)).slice(0, n);
}

function moss3Begin(K) {
  // core bug workaround: r3Build clears R3.avatars (dropping 'player') but leaves the old player mesh in the scene; re-register it so it is reused, not duplicated
  if (R3.player && !R3.avatars.has('player')) R3.avatars.set('player', R3.player);
  MOSS3.q = { halo: MOSS3.pend || [], shaft: [], mist: [] }; MOSS3.pend = null; MOSS3.spots = []; MOSS3.flies = [];
  MOSS3.g.value = moss3GT();
  K.anim((t, dt) => { MOSS3.g.value += (moss3GT() - MOSS3.g.value) * Math.min(1, dt * 1.2); });
}
function moss3End(K, nLights = 4) {
  moss3QuadMesh(K, MOSS3.q.mist, 'mist'); moss3QuadMesh(K, MOSS3.q.shaft, 'shaft'); moss3QuadMesh(K, MOSS3.q.halo, 'halo');
  moss3FlyMesh(K); moss3Rig(K, nLights);
  MOSS3.q = null;
  // the moon is a soft fill here: set dressing doesn't cast (halves the shadow pass); creatures and people still do
  R3.root.traverse((o) => { if (o.isMesh && !o.userData.m3cast) o.castShadow = false; });
  moss3MergeColours(R3.root);
}
// a scene opts in: build(K) inside begin/end, rebuild when key() changes (e.g. the Hollow lights up)
function moss3Scene(id, o) {
  const sc = SCENES[id];
  sc.set3d = function (K) { moss3HideWalls(this); moss3Begin(K); o.build.call(this, K); moss3End(K, o.lights ?? 4); this._m3key = o.key ? o.key() : ''; };
  sc.tick3d = function (t, dt, K) { if (o.key && o.key() !== this._m3key) { this._m3key = o.key(); R3.sid = null; } if (this.dark) moss3PoolColors(this); if (o.tick) o.tick.call(this, t, dt, K); };
  if (o.env) Object.defineProperty(sc, 'env3d', { get: () => o.env, configurable: true });
  if (o.floorZ) sc.floorZ = o.floorZ;
  if (o.noWater) sc.noWater = true;
  // 2D-only weather and overlays step aside in 3D
  for (const k of ['fx', 'fore']) if (sc[k]) { const f0 = sc[k]; sc[k] = function (c) { if (mossR3()) { if (k === 'fx' && o.fx3) o.fx3.call(this, c); return; } f0.call(this, c); }; }
  return sc;
}
const mossActor = (id, name) => SCENES[id].actors.find((a) => a.name === name);
// A creature or prop that stands on the path is built a little way behind it (z about -46), so the player walks past in
// front. Built at z 0 they stood in the walking lane itself and the player walked straight through them.
const moss3Back = (fn, z = -46) => (K, a) => { const g = K.group({ z, dynamic: true }); let u; K.into(g, () => { u = fn(K, a); }); return u; };

// ============================================================
// KIT: jungle pieces
// ============================================================
// sky: gradient, stars, moon with halo
function moss3Sky(K, o = {}) {
  K.sky(o.stops || ['#070a24', '#121a4a', '#1d3a62', '#2a5a6a']);
  const T3 = THREE, n = o.stars ?? 260, pos = new Float32Array(n * 3), sd = new Float32Array(n);
  for (let i = 0; i < n; i++) { pos.set([-4000 + M3.hsh(i * 1.7) * 14000, 300 + M3.hsh(i * 3.1) * 4200 - (o.starsLow ? 1500 : 0), -9500], i * 3); sd[i] = M3.hsh(i * 5.3); }
  const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(pos, 3)); g.setAttribute('aS', new T3.BufferAttribute(sd, 1));
  const m = new T3.ShaderMaterial({ transparent: true, depthWrite: false, blending: T3.AdditiveBlending, fog: false, uniforms: { uTime: R3.time, uScale: { get value() { return R3.h / H; } } },
    vertexShader: 'attribute float aS; uniform float uTime, uScale; varying float vA; void main(){ vA = (0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * (0.6 + aS * 2.0) + aS * 70.0))) * (0.4 + aS * 0.6); vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = (1.5 + aS * 2.5) * uScale; gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'varying float vA; void main(){ float r = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vec3(0.85, 0.92, 1.0) * smoothstep(0.5, 0.1, r) * vA, 1.0); }' });
  const pts = new T3.Points(g, m); pts.frustumCulled = false; pts.userData.dynamic = true; pts.renderOrder = -1; K.add(pts);
  if (o.moon) {
    const [mx, my, mr] = o.moon, z = -9000, k = (R3.D - z) / R3.D;
    const moon = new T3.Mesh(new T3.CircleGeometry(mr, 40), new T3.MeshBasicMaterial({ color: new T3.Color('#fff6dc').multiplyScalar(1.6), fog: false, map: moss3Tex('moonface', 128, 128, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 128, 128); c.fillStyle = 'rgba(120,130,170,.22)'; for (const [x, y, r] of [[40, 50, 16], [80, 36, 10], [74, 84, 20], [36, 90, 8], [96, 66, 7]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } }) }));
    moon.material.toneMapped = false; moon.position.set(mx * k, -my * k, z); moon.scale.setScalar(k); moon.userData.dynamic = true; K.add(moon);
    moss3Halo(mx * k, my * k, z + 20, mr * k * 4.5, '#cfe0ff', 0.55, { g: 0 });
    moss3Halo(mx * k, my * k, z + 30, mr * k * 1.8, '#fff6dc', 0.6, { g: 0 });
  }
}
// ground beyond the gameplay floor, out to the far fog
function moss3FarGround(K, x1, x2, y, col = '#132c36') {
  K.box({ x: (x1 + x2) / 2, y: y + 60, w: x2 - x1 + 6000, h: 60, d: 7000, z: -690 - 3500, col, tex: 'grass', tile: 340, cast: false });
}
// a dark living-moss carpet over the gameplay floor, freckled with glowing specks
const moss3SpeckTex = () => moss3Tex('speck', 256, 256, (c, w, h) => { c.fillStyle = '#000'; c.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { const x = M3.hsh(i * 1.3) * w, y = M3.hsh(i * 2.9) * h, r = 0.8 + M3.hsh(i * 4.1) * 1.8; c.fillStyle = ['#5ee6d0', '#9b7bff', '#d8ff8a', '#7fd6ff', '#ff8fd0'][i % 5]; c.globalAlpha = 0.5 + M3.hsh(i) * 0.5; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } });
function moss3Carpet(K, sc, col = '#1c4c48', speck = '#ffffff') {
  const [z1, z2] = sc.floorZ || [-700, 140], tex = moss3SpeckTex(); tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  for (const g of sc.grounds) { const w = g[1] - g[0], d = z2 - z1 + 6;
    const m = K.box({ x: (g[0] + g[1]) / 2, y: g[2] - 2.2, w: w + 4, h: 1.4, d, z: (z1 + z2) / 2, mat: moss3Mat({ col, tex: 'grass', emissive: speck, glow: 1.4, emap: tex, rough: 0.95 }), cast: false });
    const uv = m.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / 200, uv.getY(i) * d / 200); }
}
// distant forest: trunk silhouettes, canopy masses, far glow specks (all baked)
function moss3FarForest(K, x1, x2, gy, o = {}) {
  const seed = o.seed || 1, z0 = o.z ?? -3400, n = o.n ?? Math.round((x2 - x1 + 4000) / 420);
  for (let i = 0; i < n; i++) {
    const h = (a) => M3.hsh(i * a + seed * 7.3), x = x1 - 2000 + (i + h(1.1) * 0.7) * (x2 - x1 + 4000) / n, z = z0 - h(2.3) * 1600, r = 70 + h(3.7) * 110;
    K.cyl({ x, y: gy + 20, r: r * 0.85, rb: r * 1.25, h: 2200 + gy, z, col: i % 3 ? MOSS3C.far : MOSS3C.farD, seg: 10, cast: false, recv: false });
    if (h(5.1) > 0.45) moss3Halo(x + (h(6) - 0.5) * r, gy - 120 - h(7) * 400, z + r + 10, 30 + h(8) * 40, MOSS_GLOWS[i % 6], 0.35);
  }
  for (let i = 0; i < (o.canopy ?? 14); i++) {
    const h = (a) => M3.hsh(i * a + seed * 3.9), x = x1 - 2400 + i * (x2 - x1 + 4800) / (o.canopy ?? 14);
    moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: '#0b1a2c', flat: true, rough: 1 }), x, (o.cy ?? -260) - h(1) * 300, z0 - 400 - h(2) * 1200, { s: [380 + h(3) * 300, 220 + h(4) * 120, 300] });
  }
  for (let i = 0; i < (o.glows ?? 26); i++) { const h = (a) => M3.hsh(i * a + seed * 5.7); moss3Halo(x1 - 1200 + h(1) * (x2 - x1 + 2400), gy - 30 - h(2) * 500, -1800 - h(3) * 1600, 14 + h(4) * 22, MOSS_GLOWS[i % 6], 0.5); }
}
// a giant jungle tree: flared lathe trunk, roots, moss, shelf fungi
function moss3Trunk(K, o) {
  const T3 = THREE, r = o.r || 60, h = o.h || 900, seed = o.seed ?? o.x, col = o.col || MOSS3C.bark, g = K.group({ x: o.x, y: o.y, z: o.z || 0 });
  const prof = [[r * 2.1, 0], [r * 1.5, -24], [r * 1.18, -70], [r * 1.02, -150], [r * 0.95, -h * 0.5], [r * 0.86, -h]];
  const key = 'm3trunk' + Math.round(r) + '|' + Math.round(h);
  const geo = M3.geo(key, () => { const lg = new T3.LatheGeometry(prof.map(([rr, y]) => new T3.Vector2(rr, -y)), 14); const uv = lg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * r * 6.28 / 160, uv.getY(i) * h / 160); return lg; });
  K.into(g, () => {
    moss3M(K, geo, moss3Mat({ col, tex: 'bark', rough: 0.95 }), 0, 0, 0, { cast: true, ry: Math.PI + (M3.hsh(seed) - 0.5) * 2.4 });   // the bark's seam (it starts facing the camera) is turned to the back: it showed as a hairline up some trunks
    // roots
    for (let i = 0; i < (o.roots ?? 6); i++) { const a = (i / (o.roots ?? 6)) * Math.PI * 2 + M3.hsh(seed + i) * 0.6; moss3M(K, MOSS3G.sphLo(), moss3Mat({ col, tex: 'bark', rough: 0.95 }), Math.cos(a) * r * 1.9, -4, Math.sin(a) * r * 1.9, { s: [r * 1.1, r * 0.32, r * 0.42], ry: -a, cast: true }); }
    // moss collars and patches
    moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: MOSS3C.moss, tex: 'grass', flat: true }), 0, -6, 0, { s: [r * 2.2, r * 0.22, r * 2.2] });
    for (let i = 0; i < 4; i++) { const yy = -120 - M3.hsh(seed + i * 3) * (h * 0.6), a = 0.4 + (M3.hsh(seed + i * 5) - 0.5) * 1.6; moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: i % 2 ? MOSS3C.moss : MOSS3C.mossD, flat: true }), Math.sin(a) * r * 0.95, yy, Math.cos(a) * r * 0.95, { s: [r * 0.45, 12, r * 0.3], ry: a }); }
    // glowing shelf fungi stacked on the camera side
    for (const [yy, side, s, c] of o.shelves || []) { const a = side * 0.75, cr = (r * (yy > -150 ? 1.05 : 0.93)); moss3M(K, MOSS3G.shelf(), moss3G(c || MOSS_TEAL, 0.9, { base: '#d8e8f0' }), Math.sin(a) * cr, yy, Math.cos(a) * cr, { s: [s, s * 0.9, s], ry: a });
      moss3Halo(o.x + Math.sin(a) * (cr + s), (o.y || 0) + yy + 8, (o.z || 0) + Math.cos(a) * (cr + s), s * 2.4, c || MOSS_TEAL, 0.35); }
    // glow lichen dots
    for (let i = 0; i < (o.lichen ?? 5); i++) { const yy = -40 - M3.hsh(seed * 1.3 + i) * Math.min(h, 500), a = (M3.hsh(seed + i * 9) - 0.5) * 1.8; moss3M(K, MOSS3G.tip(), moss3G(MOSS_GLOWS[i % 6], 2), Math.sin(a) * r * 1.0, yy, Math.cos(a) * r * 1.0, { s: 3.5 }); }
  });
  return g;
}
// big dark canopy masses along the top of the view, with moonlit rims and hanging moss
function moss3Canopy(K, x1, x2, y, o = {}) {
  const seed = o.seed || 1, n = Math.max(3, Math.round((x2 - x1) / (o.gap || 210)));
  for (let i = 0; i < n; i++) {
    const h = (a) => M3.hsh(i * a + seed * 2.9), x = x1 + (i + h(1)) * (x2 - x1) / n, z = (o.z ?? -320) - h(2) * (o.dz ?? 380), r = (o.r || 130) * (0.7 + h(3) * 0.6);
    const yy = y - h(4) * 60;
    moss3M(K, MOSS3G.sph(), moss3Mat({ col: i % 3 ? '#16463e' : '#11362f', tex: 'leaves', rough: 0.9 }), x, yy, z, { s: [r * 1.3, r * 0.7, r], ry: h(5) * 3, cast: true });
    for (let k = 0; k < 4; k++) { const a = k * 1.7 + h(10) * 3, rr = r * (0.35 + 0.25 * h(11 + k)); moss3M(K, MOSS3G.sph(), moss3Mat({ col: k % 2 ? '#1f5e4e' : '#287060', tex: 'leaves', rough: 0.85 }), x + Math.cos(a) * r * 0.9, yy + r * 0.35 + Math.sin(a) * r * 0.15, z + r * 0.45, { s: [rr * 1.2, rr * 0.8, rr], ry: a }); }
    for (let k = 0; k < 5; k++) moss3M(K, MOSS3G.tip(), moss3G(MOSS_GLOWS[(i + k) % 6], 2.2), x + (h(20 + k) - 0.5) * r * 2, yy + r * 0.55 + h(30 + k) * 20, z + r * 0.6, { s: 3 });
    if (o.curtains !== false && h(8) > 0.3) moss3Curtain(K, { x: x - r * 0.3, y: y + r * 0.45 - h(4) * 60, z: z + r * 0.5, w: r * 0.8, len: 60 + h(9) * 140, n: 7 });
  }
}
// hanging moss: swaying strands with glowing tips
function moss3Curtain(K, o) {
  const n = o.n || 8, matS = moss3Mat({ col: o.col || '#2a7a64', sway: 'down', amp: o.amp ?? 5, rough: 0.9 }), matT = moss3Mat({ col: o.tip || MOSS_TEAL, emissive: o.tip || MOSS_TEAL, glow: 2.2, sway: 'down', amp: o.amp ?? 5 });
  for (let i = 0; i < n; i++) {
    const h = (a) => M3.hsh(i * a + o.x * 0.37 + o.y * 0.11), x = o.x + h(1) * o.w, z = (o.z || 0) + (h(2) - 0.5) * 30, len = o.len * (0.45 + h(3) * 0.55), th = 2.2 + h(4) * 2.2;
    moss3M(K, MOSS3G.strand(), matS, x, o.y, z, { s: [th, len, th] });
    if (o.tips !== false && h(5) > 0.35) { const tm = moss3M(K, MOSS3G.tip(), matT, x, o.y + len, z, { s: 2.6 + h(6) * 1.5 }); void tm; }
  }
}
// a glowing mushroom: lathe stem, dome cap, luminous gills, spots
function moss3Shroom(K, o) {
  const s = o.s || 1, col = o.col || MOSS_TEAL, g = K.group({ x: o.x, y: o.y, z: o.z || 0, rz: o.lean || 0 });
  const hgt = (o.h || 46) * s, r = (o.r || 22) * s;
  K.into(g, () => {
    moss3M(K, MOSS3G.stem(), moss3Mat({ col: o.stem || MOSS3C.stem, emissive: col, glow: 0.12, rough: 0.7 }), 0, 0, 0, { s: [r * 0.24, hgt, r * 0.24] });
    moss3M(K, MOSS3G.dome(), moss3Mat({ col: o.cap || mossMix(col, [40, 30, 80], 0.45), emissive: col, glow: 0.45, rough: 0.5 }), 0, -hgt + 2, 0, { s: [r, r * (o.flat ?? 0.62), r], cast: true });
    moss3M(K, MOSS3G.disc(), moss3G(col, 2.4), 0, -hgt + 1.5, 0, { s: r * 0.96 });
    for (let i = 0; i < (o.spots ?? 4); i++) { const a = i * 2.1 + s, rr = r * (0.3 + 0.35 * M3.hsh(i + o.x)); moss3M(K, MOSS3G.tip(), moss3G('#f4fbff', 1.4), Math.cos(a) * rr, -hgt - r * 0.5 * Math.sqrt(1 - (rr / r) ** 2) - 1, Math.sin(a) * rr + 2, { s: r * 0.09 + 1 }); }
  });
  if (o.halo !== false) moss3Halo(o.x + Math.sin(o.lean || 0) * -hgt, o.y - hgt + 4, (o.z || 0) + r + 4, r * 2.8, col, o.ha ?? 0.42);
  return g;
}
function moss3Shrooms(K, x, y, z, s = 1, col = MOSS_TEAL, ha) {
  moss3Shroom(K, { x, y, z, s: s * 1.15, col, ha }); moss3Shroom(K, { x: x + 22 * s, y, z: z + 14, s: s * 0.7, col, lean: 0.25, halo: false }); moss3Shroom(K, { x: x - 18 * s, y, z: z + 10, s: s * 0.55, col, lean: -0.3, halo: false });
}
// fern: arching fronds round a crown
function moss3Fern(K, o) {
  const s = (o.s || 1) * 70, n = o.n || 9, mat = moss3Mat({ col: o.col || '#2f7a62', map: moss3FernTex(), alphaTest: 0.45, side: 2, sway: 'up', amp: o.amp ?? 3, rough: 0.85 });
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + M3.hsh(i + o.x) * 0.5, sc = s * (0.75 + M3.hsh(i * 3 + o.x) * 0.45); moss3M(K, MOSS3G.frond(), mat, o.x, o.y, o.z || 0, { s: [sc * 1.1, sc, sc], ry: a, cast: !!o.cast }); }
}
// bell flowers on an arching stalk
function moss3Bells(K, o) {
  const h = o.h || 90, col = o.col || MOSS_PINK, x = o.x, z = o.z || 0;
  K.rope({ pts: [[x, o.y, z], [x + 4, o.y - h * 0.6, z], [x + 18, o.y - h, z], [x + 36, o.y - h * 0.92, z]], r: 2.2, col: '#2f6a52', seg: 10, cast: false });
  for (let i = 0; i < 3; i++) { const bx = x + 10 + i * 13, by = o.y - h * 0.95 + 10 + i * 4; moss3M(K, MOSS3G.bell(), moss3G(col, 1.3, { base: mossMix(col, [255, 255, 255], 0.2) }), bx, by + 18, z + 2, { s: 9 - i, rz: 0.2 }); moss3Halo(bx, by + 12, z + 12, 22, col, 0.32); }
  K.rope({ pts: [[x + 2, o.y, z + 6], [x - 8, o.y - h * 0.4, z + 6], [x - 20, o.y - h * 0.55, z + 6]], r: 1.6, col: '#2f6a52', seg: 6, cast: false });
}
// reeds with glowing seed-tips
function moss3Reeds(K, o) {
  const n = o.n || 5, h = o.h || 60, col = o.col || MOSS_TEAL, mat = moss3Mat({ col: '#2a6a5a', sway: 'up', amp: 4, rough: 0.9 });
  for (let i = 0; i < n; i++) { const hh = h * (0.6 + M3.hsh(i + o.x) * 0.6), x = o.x + (i - n / 2) * 7, z = (o.z || 0) + (M3.hsh(i * 2 + o.x) - 0.5) * 24;
    const m = moss3M(K, MOSS3G.blade(), mat, x, o.y, z, { s: [2.4, hh, 2.4], rz: (i - n / 2) * 0.07 }); void m;
    moss3M(K, MOSS3G.tip(), moss3Mat({ col, emissive: col, glow: 2.2, sway: 'up', amp: 4 }), x + (i - n / 2) * 0.07 * -hh, o.y - hh, z, { s: 3.2 }); }
  moss3Halo(o.x, o.y - h * 0.8, (o.z || 0) + 10, h * 0.6, col, 0.22);
}
// mossy boulder
function moss3Rock(K, o) {
  const s = o.s || 1, col = o.col || MOSS3C.stone;
  moss3M(K, MOSS3G.sphLo(), moss3Mat({ col, tex: 'stone', flat: true, rough: 0.95 }), o.x, (o.y || 0) - 10 * s, o.z || 0, { s: [36 * s * (o.sx || 1.2), 24 * s, 30 * s], ry: M3.hsh(o.x) * 3, cast: true });
  if (o.moss !== false) moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: MOSS3C.moss, tex: 'grass', flat: true }), o.x - 4 * s, (o.y || 0) - 26 * s, (o.z || 0) + 2, { s: [26 * s * (o.sx || 1.2), 8 * s, 22 * s], ry: M3.hsh(o.x + 1) * 3 });
}
// paper lantern (glowing) with halo; optional light spot
function moss3PaperLantern(K, x, y, z, col, o = {}) {
  const r = o.r || 11;
  moss3M(K, MOSS3G.sph(), moss3G(col, 1.5, { base: mossMix(col, [255, 255, 255], 0.35), pulse: false }), x, y, z, { s: [r, r * 1.2, r] });
  for (const k of [-1, 1]) moss3M(K, MOSS3G.cyl(), moss3Mat({ col: '#3a2a3a', rough: 0.6 }), x, y + k * r * 1.15 + (k < 0 ? 0 : 3), z, { s: [r * 0.5, 3, r * 0.5] });
  moss3Halo(x, y, z + 6, r * 4, col, 0.45, { g: 0 });
}
function moss3LanternString(K, x1, y1, x2, y2, sag, z, n, cols) {
  const pts = []; for (let i = 0; i <= 12; i++) { const u = i / 12; pts.push([lerp(x1, x2, u), lerp(y1, y2, u) + 4 * sag * u * (1 - u), z]); }
  K.rope({ pts, r: 1.4, col: '#2a2034', seg: 30, cast: false });
  for (let i = 1; i < n; i++) { const u = i / n; moss3PaperLantern(K, lerp(x1, x2, u), lerp(y1, y2, u) + 4 * sag * u * (1 - u) + 16, z, cols[i % cols.length]); }
}
// hanging vine with leaves
function moss3Vine(K, x, y, len, z, o = {}) {
  const pts = []; for (let i = 0; i <= 6; i++) pts.push([x + Math.sin(i * 1.3 + x) * 10, y + len * i / 6, z]);
  K.rope({ pts, r: o.r || 2.4, col: o.col || '#2f6a4a', seg: 16, cast: false });
  for (let i = 1; i < 7; i++) moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: i % 2 ? '#3f8a5a' : '#2f7a4e', flat: true }), x + Math.sin(i * 1.3 + x) * 10 + (i % 2 ? 6 : -6), y + len * i / 6.5, z + 3, { s: [8, 3.5, 5], rz: i % 2 ? 0.5 : -0.5 });
  if (o.glow !== false) moss3M(K, MOSS3G.tip(), moss3G(o.glow || MOSS_LIME, 2.2), x + Math.sin(6 * 1.3 + x) * 10, y + len + 3, z, { s: 3.5 });
}
// glowing moss carpet clumps on the ground
function moss3Clumps(K, x1, x2, y, z1, z2, n, seed = 1) {
  for (let i = 0; i < n; i++) { const h = (a) => M3.hsh(i * a + seed), x = x1 + h(1.3) * (x2 - x1), z = z1 + h(2.1) * (z2 - z1), r = 14 + h(3) * 20;
    moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: i % 2 ? MOSS3C.moss : '#287a64', tex: 'grass', flat: true }), x, y - 2, z, { s: [r * 1.4, r * 0.4, r], ry: h(4) * 3 });
    if (h(5) > 0.4) moss3M(K, MOSS3G.tip(), moss3G(MOSS_GLOWS[i % 6], 2), x + (h(6) - 0.5) * r, y - r * 0.4, z + (h(7) - 0.5) * r * 0.6, { s: 2.6 }); }
}
// a signpost: post, arrow-ish board, text
// A sign that can be read in the dark. The kit's sign is unlit wood with dark ink: in the Hollow that is black on black.
// Here the board carries a little light of its own (as if a lantern hung by it) and the words are in pale glow-paint.
// x = centre, y = ground (or the board's bottom when postH is 0), like K.sign.
function moss3Board(K, o) {
  const w = o.w || 160, h = o.h || 34, d = o.d || 8, g = K.group({ x: o.x, y: o.y, z: o.z || 0, parent: o.parent });
  if (o.postH) for (const k of [-1, 1]) K.box({ parent: g, x: k * w * 0.35, y: 0, w: 8, h: o.postH, d: 8, col: '#7a563a', tex: 'planks', glow: 0.3 });
  const by = -(o.postH || 0);
  // a pale board (pink, cream) takes dark ink and less glow: pale letters on a pale glowing board washed out to nothing
  const bc = new THREE.Color(o.col || '#9a7048'), pale = 0.2126 * bc.r + 0.7152 * bc.g + 0.0722 * bc.b > 0.3;
  if (pale && !o.ink) o = { ...o, ink: '#3a1c34', edge: 'rgba(255,255,255,.55)' };
  K.box({ parent: g, x: 0, y: by, w, h, d, col: o.col || '#9a7048', tex: 'planks', r: 3, tile: 90, glow: o.lit ?? (pale ? 0.1 : 0.34) });
  K.picture({ parent: g, x: 0, y: by - h / 2, z: d / 2 + 0.8, w: w - 8, h: h - 6, key: 'mossboard|' + o.text + '|' + w + '|' + h + (o.ink || ''), alpha: true, glow: pale ? 0.15 : 0.5, res: 3, draw(c, ww, hh) {
    moss3GlowText(c, o.text, ww, hh, o);
  } });
  return g;
}
// pale glow-paint lettering with a dark edge, fitted to a w x h picture
function moss3GlowText(c, text, ww, hh, o = {}) {
  let fz = o.size || hh * 0.68; c.font = `800 ${fz}px Sniglet, Nunito, sans-serif`; const tw = c.measureText(text).width; if (tw > ww * 0.9) { fz *= ww * 0.9 / tw; c.font = `800 ${fz}px Sniglet, Nunito, sans-serif`; }
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = fz * 0.13; c.strokeStyle = o.edge || 'rgba(34,20,30,.92)'; c.strokeText(text, ww / 2, hh / 2 + 1);
  c.fillStyle = o.ink || '#f4ffd6'; c.fillText(text, ww / 2, hh / 2 + 1);
}
// The crossroads signpost. It is built here, by its actor, so that the actor's old flat 2D drawing no longer shows on top
// of the 3D one (the two used to be drawn over each other: three blank arrow boards in front, the words behind them).
function moss3Signpost(K) {
  K.cyl({ x: 0, y: 0, z: -20, r: 5, h: 128, col: '#7a563a', tex: 'bark', glow: 0.3 });
  [['Garden', 1, '#a47a50'], ['Village', -1, '#9a7048'], ['Pond', 1, '#a47a50'], ['Cave', 1, '#7c6ea4']].forEach(([text, d, col], i) => {
    const cy = -114 + i * 23, x0 = -34 * d, x1 = 40 * d, tip = 54 * d;
    K.extrude({ pts: [[x0, cy - 10], [x1, cy - 10], [tip, cy], [x1, cy + 10], [x0, cy + 10]], d: 6, z: -14, col, tex: 'planks', tile: 90, glow: 0.34 });
    K.picture({ x: 4 * d, y: cy, z: -10.2, w: 68, h: 17, key: 'mosspost|' + text, alpha: true, glow: 0.5, res: 4, draw(c, w, h) { moss3GlowText(c, text, w, h, { size: 13 }); } });
  });
}
function moss3Sign(K, x, y, z, text, o = {}) {
  return moss3Board(K, { x, y, z, w: o.w || Math.max(110, text.length * 13), h: o.h || 34, text, postH: o.postH ?? 64, col: o.col });
}
// moss lamp post (lantern glass glows; spot light joins the rig)
function moss3LampPost(K, x, y, z, h = 140, col = '#ffc870') {
  K.cyl({ x, y, z, r: 5, rt: 4, h: h, col: '#3a3350', metal: 0.3, rough: 0.6 });
  K.cyl({ x, y, z, r: 12, rt: 9, h: 14, col: '#3a3350', metal: 0.3, rough: 0.6 });
  K.box({ x: x + 14, y: y - h + 6, z, w: 34, h: 5, d: 5, col: '#3a3350' });
  moss3M(K, MOSS3G.box(), moss3G(col, 1.8, { pulse: false }), x + 28, y - h + 40, z, { s: [16, 22, 16] });
  K.cone({ x: x + 28, y: y - h + 22, z, r: 14, h: 12, col: '#2a2240', seg: 6 });
  K.box({ x: x + 28, y: y - h + 52, z, w: 18, h: 4, d: 18, col: '#2a2240' });
  moss3Halo(x + 28, y - h + 40, z + 14, 70, col, 0.55, { g: 0 });
  moss3Spot(x + 28, y - h + 40, z + 40, col, 1.4, 360, { fl: 1, g: 0 });
}
// wooden crate / barrel props
function moss3Crate(K, x, y, z, s = 40, col = '#7a5238') { K.box({ x, y, z, w: s, h: s, d: s, col, tex: 'planks', tile: 40, r: 3, cast: true }); K.box({ x, y: y - s / 2 + 3, z: z + s / 2 + 0.5, w: s - 6, h: 4, d: 1.5, col: '#4a3020' }); }
// a rope-lashed post
function moss3Post(K, x, y, z, h, r = 7) {
  K.cyl({ x, y, z, r, rt: r * 0.85, h, col: '#6a4a32', tex: 'bark', cast: true });
  for (let k = 0; k < 3; k++) moss3M(K, MOSS3G.ring(), moss3Mat({ col: MOSS3C.rope }), x, y - h + 18 + k * 6, z, { s: r * 1.05, rx: Math.PI / 2 });
  moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: MOSS3C.moss, flat: true }), x, y - h, z, { s: [r * 1.2, 4, r * 1.2] });
}
// ---------- more set pieces ----------
// treehouse hut: plank body, gabled shingle roof dripping moss, round glowing windows, arched door, name board
function moss3Hut(K, o) {
  const w = o.w, h = o.h, d = o.d || 130, cx = o.x + w / 2, z = o.z ?? -150, y = o.y;
  K.box({ x: cx, y, z, w, h, d, col: o.col, tex: 'planks', tile: 60, r: 4, cast: true });
  K.box({ x: cx, y, z, w: w + 8, h: 14, d: d + 8, col: MOSS3C.woodD, tex: 'planks', tile: 50, r: 3 });
  K.roof({ x: cx, y: y - h, z, w: w + 10, h: o.roofH || Math.min(110, w * 0.42), d, col: o.roof, tile: 60 });
  for (let i = 0; i < Math.round(w / 40); i++) moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: i % 2 ? MOSS3C.moss : MOSS3C.mossD, flat: true }), o.x - 10 + i * 40 + M3.hsh(i + o.x) * 20, y - h + 2, z + d / 2 + 14, { s: [18, 6, 10] });
  moss3Curtain(K, { x: o.x - 6, y: y - h + 4, z: z + d / 2 + 16, w: w + 12, len: 26, n: Math.round(w / 18), amp: 2 });
  for (const wx of o.wins || []) { moss3M(K, MOSS3G.ring(), moss3Mat({ col: '#4a3020' }), wx, y - h * 0.58, z + d / 2 + 2, { s: 15 }); moss3M(K, MOSS3G.disc(), moss3G('#ffc870', 0.8, { pulse: false }), wx, y - h * 0.58, z + d / 2 + 2, { s: 14, rx: -Math.PI / 2 });
    K.box({ x: wx, y: y - h * 0.58 + 1.5, z: z + d / 2 + 3, w: 26, h: 3, d: 2, col: '#4a3020' }); moss3Halo(wx, y - h * 0.58, z + d / 2 + 10, 36, '#ffc870', 0.22, { g: 0 }); }
  if (o.doorX != null) { K.box({ x: o.doorX, y, z: z + d / 2 + 1, w: 50, h: 80, d: 6, col: o.doorCol || '#5a3a5a', tex: 'planks', tile: 40, r: 4 }); moss3M(K, M3.geo('m3arch', () => new THREE.CylinderGeometry(1, 1, 1, 16, 1, false, -Math.PI / 2, Math.PI)), moss3Mat({ col: o.doorCol || '#5a3a5a' }), o.doorX, y - 80, z + d / 2 + 1, { s: [25, 6, 25], rx: Math.PI / 2 }); m3S(K, '#e0b04e', o.doorX + 14, y - 40, z + d / 2 + 6, 3.5, { em: '#e0b04e', glow: 0.4 }); }
  // the name board hangs under the eave, in front of the moss fringe. (At the eave line it sat inside the roof: only loose dark letters showed.)
  if (o.label) moss3Board(K, { x: o.doorX ?? cx, y: y - h + 46, z: z + d / 2 + 22, w: Math.max(150, o.label.length * 11), h: 30, text: o.label });
  if (o.spot !== false) moss3Spot((o.wins || [cx])[0], y - h * 0.58, z + d / 2 + 60, '#ffc870', 1.2, 340, { g: 0 });
}
// a glyph medallion (moon symbols) as a glowing carved disc
function moss3Glyph(K, id, x, y, z, r, o = {}) {
  K.picture({ x, y, z, w: r * 2, h: r * 2, key: 'glyph' + id + (o.ink || ''), alpha: true, glow: o.glow ?? 0.9, basic: o.basic, draw(c, w, h) { mossGlyph(c, id, w / 2, h / 2, w * 0.36, o.ink || '#c8fff0'); } });
}
// cave interior: back rock, ceiling with stalactites, columns, floor boulders
function moss3Cave(K, x1, x2, gy, o = {}) {
  const col = o.col || '#3e3474', colD = o.colD || '#2c2656', zb = o.zb ?? -520;
  for (let x = x1 - 300; x < x2 + 300; x += 150) { const h = (a) => M3.hsh(x * a + 3.3); moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: h(1) > 0.5 ? col : colD, tex: 'stone', flat: true, rough: 1 }), x, gy - 120 - h(2) * 200, zb - h(3) * 120, { s: [170, 260 + h(4) * 120, 90], ry: h(5) * 3 }); }
  for (let x = x1 - 300; x < x2 + 300; x += 120) { const h = (a) => M3.hsh(x * a + 7.1); moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: colD, tex: 'stone', flat: true, rough: 1 }), x, (o.ceil ?? 20) - 60 - h(1) * 40, -150 - h(2) * 380, { s: [130, 90, 150], ry: h(3) * 3, cast: true });
    for (let k = 0; k < 2; k++) moss3M(K, MOSS3G.cone(), moss3Mat({ col: k ? col : '#3a3060', tex: 'stone', flat: true }), x + (h(4 + k) - 0.5) * 100, (o.ceil ?? 20) + 10 + h(6 + k) * 30 + 40 + h(8 + k) * 60, -80 - h(9 + k) * 400, { s: [10 + h(10 + k) * 14, 40 + h(8 + k) * 60, 10 + h(10 + k) * 14], rx: Math.PI });
    if (h(12) > 0.45) moss3Curtain(K, { x: x - 30, y: (o.ceil ?? 20) + 30, z: -100 - h(13) * 300, w: 60, len: 60 + h(14) * 150, n: 5, col: '#9aa8d8', tip: h(15) > 0.5 ? '#9ff0ff' : '#c8b8ff', amp: 2 }); }
  for (const [x, w] of o.cols || []) { K.cyl({ x, y: gy + 10, z: -300, r: w * 0.7, rb: w * 1.3, h: gy + 200, col: colD, tex: 'stone', seg: 9, flat: true, cast: true }); }
  for (let x = x1; x < x2; x += 260) { const h = (a) => M3.hsh(x * a + 9.7); moss3M(K, MOSS3G.cone(), moss3Mat({ col, tex: 'stone', flat: true }), x + h(1) * 160, gy, -260 - h(2) * 200, { s: [20 + h(3) * 20, 50 + h(4) * 90, 20 + h(3) * 20] }); moss3Rock(K, { x: x + h(5) * 200, y: gy, z: -200 - h(6) * 200, s: 1 + h(7), col, moss: false }); }
  for (let i = 0; i < Math.round((x2 - x1) / 40); i++) { const h = (a) => M3.hsh(i * a + 1.9); moss3M(K, MOSS3G.tip(), moss3G(h(1) > 0.3 ? MOSS_TEAL : MOSS_VIO, 2.4), x1 + h(2) * (x2 - x1), gy - 40 - h(3) * 380, zb + 80 + h(4) * 40, { s: 2.5 + h(5) * 2 }); }
}
// pond / river water (darker than the engine default), with glowing lily-light reflections
function moss3Water(K, x1, x2, y, o = {}) {
  const wm = K.water({ x1, x2, y, z1: o.z1 ?? -700, z2: o.z2 ?? 260, col: o.col || '#14485a', opacity: 0.92, amp: o.amp ?? 3, deep: '#06141c' }); wm.material.roughness = 0.42; wm.material.metalness = 0; wm.material.envMapIntensity = 0.25;
  // Below full quality the engine's water has no ripples to break up reflections, and at roughness 0.42 the lamps that
  // hang low over the pond and river showed as one huge white wedge on the flat surface. There the water is kept matt.
  K.anim(() => { const r = R3.fine && R3.fine.value > 0.5 ? 0.42 : 0.93; if (wm.material.roughness !== r) wm.material.roughness = r; });
  for (let x = x1 + 60; x < x2; x += 110) moss3Halo(x + M3.hsh(x) * 60, y + 4, -260 - M3.hsh(x * 3) * 300, 22, MOSS_GLOWS[(x / 110 | 0) % 6], 0.16);
}
// shadow-thorns: black thorny tendrils with a violet haze
function moss3Thorns(K, x, gy, when) {
  const g = K.group({ x, y: gy, z: 10, dynamic: true, when });
  K.into(g, () => { for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.22, len = 110 + M3.hsh(i * 3) * 70; const pts = [[(i - 4) * 6, 0, (i % 3 - 1) * 14], [(i - 4) * 14, -len * 0.5, (i % 3 - 1) * 20], [Math.cos(a) * len * 0.5, Math.sin(a) * len, (i % 3 - 1) * 10]]; K.rope({ pts, r: 4.5 - (i % 3), col: '#1a1030', cast: true });
    for (let k = 1; k < 4; k++) { const u = k / 4, px = lerp(pts[0][0], pts[2][0], u), py = lerp(0, pts[2][1], u); moss3M(K, MOSS3G.cone(), moss3Mat({ col: '#2a1850' }), px, py, pts[1][2], { s: [3, 12, 3], rz: i % 2 ? -1 : 1 }); } }
    K.glow({ x: 0, y: -90, z: 10, r: 130, col: '#5a2aa0', opacity: 0.55 }); });
  M3.bake(g);
}
// the Moon Lantern: crescent cap, hex glass body, gold frame; state() = 'cracked' | 'glass' | 'lit'
function moss3MoonLantern(K, x, y, z, s, state, o = {}) {
  const T3 = THREE, g = K.group({ x, y, z, s });
  const gold = moss3Mat({ col: '#c9a24a', metal: 0.8, rough: 0.3 });
  K.into(g, () => {
    if (o.chain !== false) K.cyl({ x: 0, y: -8, r: 2.4, h: o.chain || 40, col: '#3a3350', metal: 0.5 });
    moss3M(K, MOSS3G.ring(), gold, 0, -46, 0, { s: 9 });
    moss3M(K, MOSS3G.dome(), gold, 0, 8, 0, { s: [46, 34, 46], cast: true });
    moss3M(K, M3.geo('m3moonC', () => { const sh = new T3.Shape(); sh.absarc(0, 0, 10, Math.PI * 0.3, Math.PI * 1.7, false); sh.absarc(5, 0, 8, Math.PI * 1.6, Math.PI * 0.4, true); return new T3.ExtrudeGeometry(sh, { depth: 3, bevelEnabled: false }); }), moss3Mat({ col: '#fff3b0', emissive: '#fff3b0', glow: 1.4, pulse: false }), 0, -22, 30, {});
    const hex = M3.geo('m3hex', () => { const c = new T3.CylinderGeometry(38, 32, 86, 6, 1, true); return c; });
    const states = { cracked: moss3Mat({ col: '#7896be', opacity: 0.45, rough: 0.1, side: 2 }), glass: moss3Mat({ col: '#c8e6ff', opacity: 0.5, rough: 0.05, metal: 0.1, side: 2 }), lit: moss3Mat({ col: '#fffad2', emissive: '#fff6c0', glow: 1.3, pulse: false, side: 2 }) };
    const body = moss3M(K, hex, states.cracked, 0, 50, 0, { ry: Math.PI / 6, dynamic: true });
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; moss3M(K, MOSS3G.cyl(), gold, Math.sin(a) * 36, 93, Math.cos(a) * 36, { s: [2.4, 88, 2.4], rx: Math.cos(a) * 0.07, rz: -Math.sin(a) * 0.07 }); }
    moss3M(K, MOSS3G.ring(), gold, 0, 50, 0, { s: [40, 40, 34], rx: Math.PI / 2 });
    K.cyl({ x: 0, y: 104, r: 36, h: 12, col: '#c9a24a', metal: 0.8, rough: 0.3 }); K.cone({ x: 0, y: 118, r: 12, h: 14, col: '#c9a24a', metal: 0.8, rx: Math.PI }).position.y = -110;
    const crack = K.group({ dynamic: true }), seam = K.group({ dynamic: true });
    const path = [[-20, 8], [-12, 30], [-22, 44], [-8, 64], [-14, 90]];
    for (let i = 0; i < path.length - 1; i++) { const [x1, y1] = path[i], [x2, y2] = path[i + 1], len = Math.hypot(x2 - x1, y2 - y1), rz = -Math.atan2(x2 - x1, -(y2 - y1));
      moss3M(K, MOSS3G.cyl(), moss3Mat({ col: '#1c1430' }), x1, y1, 33, { s: [1.4, len, 1.4], rz: rz + Math.PI, parent: crack });
      moss3M(K, MOSS3G.cyl(), moss3Mat({ col: '#f0a830', emissive: '#f0a830', glow: 1.6, pulse: false }), x1, y1, 33, { s: [2, len, 2], rz: rz + Math.PI, parent: seam }); }
    const flies = K.group({ dynamic: true }), fl = [];
    K.into(flies, () => { for (let i = 0; i < 5; i++) fl.push(m3S(K, '#f4ff9e', 0, 50, 0, 4.5, { em: '#eaff80', glow: 3, cast: false })); });
    const halo = K.glow({ x: 0, y: 50, z: 10, r: 190, col: '#fff2c0', opacity: s < 0.7 ? 0.3 : 0.32 }), halo2 = K.glow({ x: 0, y: 50, z: 20, r: 70, col: '#ffffff', opacity: s < 0.7 ? 0.2 : 0.3 });
    K.anim((t) => { const st = state(); body.material = states[st]; crack.visible = st === 'cracked'; seam.visible = st === 'glass'; flies.visible = halo.visible = halo2.visible = st === 'lit';
      if (st === 'lit') fl.forEach((m, i) => m.position.set(Math.sin(t * 1.7 + i * 1.3) * 20, -(46 + Math.cos(t * 2.1 + i) * 30), Math.cos(t * 1.3 + i * 2) * 14)); });
  });
  return g;
}
// attach 3D models to a scene's hazards (by index); f(h) returns the model3d function
function moss3Haz(id, fns) { const sc = SCENES[id], h0 = sc.hazards; sc.hazards = function () { const hs = h0.call(this); hs.forEach((h, i) => { const f = fns[i]; if (f) h.model3d = moss3Model(f(h)); }); return hs; }; }
// dark-scene lights for 3D: tag colours by position, hand the engine the nearest six
function moss3Lights(id, colOf) { const sc = SCENES[id], l0 = sc.lights; sc.lights = function () { const L = l0.call(this); if (!mossR3()) return L; return moss3Near(L.map((s) => [s[0], s[1], s[2], colOf(s)])); }; }
// the engine draws conditional walls as brick columns; moss builds its own (thorns, web, gate) instead
function moss3HideWalls(sc) { for (const e of R3.conds) if (e[0].isMesh && (sc.walls || []).some((w) => Math.abs(e[0].position.x - (w.x1 + w.x2) / 2) < 1)) e[1] = () => false; }

// bake a creature/prop model: merge static meshes inside each moving group (meshes toggled one by one carry userData.dynamic)
const m3K = (m) => { m.userData.dynamic = true; return m; };
function moss3Model(fn) {
  return function (K, a) { const g = K.group({}); let u; K.into(g, () => { u = fn(K, a); }); const gs = [g]; g.traverse((o) => { if (o !== g && o.isGroup && o.userData.dynamic) gs.push(o); }); for (const q of gs) M3.bake(q); return u; };
}
// collapse many plain-coloured materials into one vertex-coloured mesh per (texture, roughness, metal, shading, sway) so the
// set costs a handful of draw calls; runs before the core baker (which would drop the colour attribute)
const MOSS3_VC = new Map();
function moss3MergeColours(root) {
  const T3 = THREE, buckets = new Map();
  root.updateMatrixWorld(true);
  root.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || Array.isArray(o.material)) return;
    const m = o.material; if (!m.isMeshStandardMaterial || m.transparent || m.vertexColors || m.emissiveMap) return;
    const glow = m.emissiveIntensity > 0 && m.emissive && m.emissive.getHex() !== 0; if (glow && m.emissive.getHex() !== m.color.getHex()) return;
    for (let p = o; p && p !== root; p = p.parent) if (p.userData.dynamic) return;
    const rough = Math.round(m.roughness * 10) / 10, metal = Math.round(m.metalness * 10) / 10;
    const key = [m.map ? m.map.uuid : '', rough, metal, m.flatShading, m.side, m.alphaTest, m.customProgramCacheKey && m.onBeforeCompile ? m.customProgramCacheKey() : '', o.receiveShadow, glow ? m.emissiveIntensity : 0].join('|');
    if (!buckets.has(key)) buckets.set(key, { m, rough, metal, glow: glow ? m.emissiveIntensity : 0, list: [] });
    buckets.get(key).list.push(o);
  });
  const inv = new T3.Matrix4().copy(root.matrixWorld).invert();
  for (const [key, b] of buckets) {
    if (b.list.length < 2) continue;
    const gs = [];
    for (const o of b.list) {
      let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(a)) g.deleteAttribute(a);
      if (!g.attributes.uv) g.setAttribute('uv', new T3.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
      if (!g.attributes.normal) g.computeVertexNormals();
      const n = g.attributes.position.count, c = o.material.color, cols = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b; }
      g.setAttribute('color', new T3.Float32BufferAttribute(cols, 3));
      g.applyMatrix4(new T3.Matrix4().multiplyMatrices(inv, o.matrixWorld)); gs.push(g);
    }
    const merged = T3.BufferGeometryUtils.mergeGeometries(gs, false); gs.forEach((g) => g.dispose());
    if (!merged) continue;
    let mat = MOSS3_VC.get(key);
    if (!mat) { const m = b.m; mat = new T3.MeshStandardMaterial({ color: '#ffffff', vertexColors: true, map: m.map, roughness: b.rough, metalness: b.metal, flatShading: m.flatShading, side: m.side, alphaTest: m.alphaTest, envMapIntensity: m.envMapIntensity });
      const gl = b.glow; if (gl) { mat.emissive = new T3.Color('#ffffff'); mat.emissiveIntensity = gl; }
      const hook = m.onBeforeCompile && m.customProgramCacheKey ? m.onBeforeCompile : null;
      if (hook || gl) { mat.onBeforeCompile = (sh, r) => { if (hook) hook(sh, r); if (gl) sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance *= vColor.rgb;'); };
        mat.customProgramCacheKey = () => (hook ? m.customProgramCacheKey() : '') + '|vc' + (gl ? 'g' : ''); }
      MOSS3_VC.set(key, mat); }
    for (const o of b.list) o.parent.remove(o);
    const mesh = new T3.Mesh(merged, mat); mesh.receiveShadow = b.list[0].receiveShadow; mesh.castShadow = false; mesh.userData.baked = true; root.add(mesh);
  }
}

// ============================================================
// 3D platforms (top surface at local y = 0, spanning x 0..w)
// ============================================================
const moss3LogEnd = () => moss3Tex('logend', 64, 64, (c) => { c.fillStyle = '#d8b890'; c.fillRect(0, 0, 64, 64); c.strokeStyle = 'rgba(90,50,30,.5)'; c.lineWidth = 2; for (let r2 = 4; r2 < 32; r2 += 5) { c.beginPath(); c.arc(32, 32, r2, 0, 7); c.stroke(); } });
// plat halos: static plats queue into the scene batch, moving ones carry a sprite
function moss3PHalo(K, p, lx, ly, z, r, col, a) {
  if (p.move) { K.glow({ x: lx, y: ly, z, r, col, opacity: a }); return; }
  (MOSS3.q ? MOSS3.q.halo : (MOSS3.pend || (MOSS3.pend = []))).push({ x: p.x + lx, y: p.y + ly, z, w: r * 2, h: r * 2, col, a, g: 1, sp: 1 });
}
const MOSS3_PLANK = ['#a0703f', '#946538', '#aa7a48'];
function moss3Deck(K, p) {
  const w = p.w, d = 104;
  for (let x = 0, i = 0; x < w; x += 24, i++) { const pw = Math.min(24, w - x); K.box({ x: x + pw / 2, y: 15 + (i % 3 === 1 ? 0.6 : 0), w: pw - 1.6, h: 15, d: d - (i % 3) * 5, z: (i % 2) * 2, col: MOSS3_PLANK[i % 3], tex: 'planks', tile: 70, r: 2, cast: true }); }
  for (const z of [-34, 34]) K.box({ x: w / 2, y: 30, w: w - 10, h: 14, d: 12, z, col: MOSS3C.woodD, tex: 'planks', tile: 60 });
  for (const [bx, dir] of [[24, 1], [w - 24, -1]]) { const m = K.cyl({ x: bx + dir * 14, y: 82, r: 4.5, h: 66, col: '#6a4a30', tex: 'bark', z: 30 }); m.rotation.z = -dir * 0.45; moss3M(K, MOSS3G.ring(), moss3Mat({ col: MOSS3C.rope }), bx, 22, 30, { s: 6, rx: Math.PI / 2 }); }
  for (let x = 10, i = 0; x < w - 6; x += 30 + M3.hsh(x + p.x) * 26, i++) {
    moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: i % 2 ? MOSS3C.moss : MOSS3C.mossD, tex: 'grass', flat: true }), x, 1, d / 2 - 4, { s: [14 + M3.hsh(x) * 8, 4.5, 9] });
    if (M3.hsh(x * 3 + p.y) > 0.55) moss3M(K, MOSS3G.tip(), moss3G(MOSS_GLOWS[i % 6], 2.2), x + 6, -3, d / 2 - 2, { s: 2.4 });
  }
  for (let x = 30; x < w - 20; x += 90) moss3Curtain(K, { x: x + M3.hsh(x + p.x) * 30, y: 30, z: d / 2 - 14, w: 26, len: 40 + M3.hsh(x * 3 + p.x) * 50, n: 4, amp: 3 });
}
function moss3BranchPlat(K, p) {
  const w = p.w, T3 = THREE;
  const m = moss3M(K, M3.geo('m3branch' + w, () => { const g = new T3.CylinderGeometry(10, 13, w + 34, 10, 4); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.6, uv.getY(i) * (w + 34) / 120); return g; }), moss3Mat({ col: '#5e4466', tex: 'bark', rough: 0.95 }), w / 2, 12, 0, { rz: Math.PI / 2, cast: true });
  void m;
  moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: MOSS3C.moss, tex: 'grass', flat: true }), w / 2, 0, 0, { s: [w * 0.42, 4, 13] });
  for (const [x, s] of [[-8, 1], [w + 10, 1.15]]) { for (let i = 0; i < 3; i++) moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: i % 2 ? '#1f5e4c' : '#2a7a5e', tex: 'leaves', flat: true }), x + (i - 1) * 14 * s, 4 - (i % 2) * 10, (i - 1) * 12, { s: [22 * s, 15 * s, 18 * s], cast: true }); }
  moss3M(K, MOSS3G.tip(), moss3G(MOSS_LIME, 2), w + 18, -12, 14, { s: 3 });
  moss3Shroom(K, { x: w * 0.3, y: 20, z: 10, s: 0.32, col: MOSS_TEAL, lean: 0.9, halo: false });
  moss3M(K, MOSS3G.cyl(), moss3Mat({ col: '#5e4466', tex: 'bark' }), w * 0.62, 18, 4, { s: [3, 26, 3], rz: 2.4 });
}
function moss3LogPlat(K, p) {
  const w = p.w, T3 = THREE, r = 20;
  moss3M(K, M3.geo('m3log' + w, () => { const g = new T3.CylinderGeometry(r, r + 2, w + 10, 14, 1); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 1.2, uv.getY(i) * w / 110); return g; }), moss3Mat({ col: '#5a3e30', tex: 'bark', rough: 0.95 }), w / 2, r - 1, 0, { rz: Math.PI / 2, cast: true });
  for (const x of [-6, w + 6]) { moss3M(K, MOSS3G.disc(), moss3Mat({ col: '#a07a52', map: moss3LogEnd() }), x, r - 1, 0, { s: r - 0.5, rz: x < 0 ? -Math.PI / 2 : Math.PI / 2 }); }
  moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: MOSS3C.moss, tex: 'grass', flat: true }), w * 0.45, 1, 0, { s: [w * 0.4, 5, 16] });
  moss3Shroom(K, { x: w * 0.75, y: 2, z: 12, s: 0.38, col: MOSS_VIO, halo: false }); moss3Shroom(K, { x: w * 0.82, y: 2, z: 4, s: 0.26, col: MOSS_VIO, lean: 0.3, halo: false });
  for (let i = 0; i < 3; i++) moss3M(K, MOSS3G.shelf(), moss3G(MOSS_AMB, 0.6, { base: '#e8c890' }), 30 + i * 30, 22 + (i % 2) * 8, r - 2, { s: [10, 8, 10] });
}
// mushroom-cap platforms in the Bouncecap Garden
function moss3CapPlat(K, p) {
  const w = p.w, col = p.col || '#ff8fd0', crumble = !!p.crumble, bounce = !!p.bounce, R = w / 2 + 10, hh = bounce ? 34 : 26;
  const capCol = crumble ? '#b08a5a' : mossMix(col, [50, 30, 90], 0.3);
  moss3M(K, MOSS3G.dome(), moss3Mat({ col: capCol, emissive: col, glow: crumble ? 0.05 : 0.35, rough: 0.55, tex: crumble ? 'stone' : undefined }), w / 2, hh - 2, 0, { s: [R, hh, R * 0.85], cast: true });
  moss3M(K, MOSS3G.disc(), moss3G(col, crumble ? 0.2 : 2.0), w / 2, hh - 2.5, 0, { s: [R * 0.97, 1, R * 0.82] });
  const sh = (p.stem || 60) + 4, sr = Math.min(24, w * 0.13);
  moss3M(K, MOSS3G.stem(), moss3Mat({ col: MOSS3C.stem, emissive: col, glow: 0.1, rough: 0.7 }), w / 2, hh + sh - 6, 0, { s: [sr, sh, sr] });
  if (sh > 120) moss3M(K, MOSS3G.cyl(), moss3Mat({ col: '#e8e0f4', rough: 0.8 }), w / 2, hh + 46, 0, { s: [sr * 1.6, 8, sr * 1.6] });
  if (!crumble) for (let i = 0; i < 6; i++) { const a = i * 1.9 + w, rr = R * (0.25 + 0.5 * M3.hsh(i + p.x)); moss3M(K, MOSS3G.sphS(), moss3G('#fff6fc', 1.1), w / 2 + Math.cos(a) * rr, hh - 2 - hh * Math.sqrt(Math.max(0, 1 - (rr / R) ** 2)) + 1, Math.sin(a) * rr * 0.8 + 4, { s: [R * 0.11, R * 0.05, R * 0.11] }); }
  else for (let i = 0; i < 4; i++) moss3M(K, MOSS3G.box(), moss3Mat({ col: '#3a2418' }), w * (0.2 + i * 0.2), -2, 18, { s: [2.5, 8, R * 0.9], ry: (i - 1.5) * 0.4 });
  if (bounce) for (let i = 0; i < 2; i++) moss3M(K, MOSS3G.ring(), moss3G(col, 1.4), w / 2, hh + 8 + i * 10, 0, { s: [R * (0.5 - i * 0.08), R * (0.5 - i * 0.08), R * 0.4], rx: Math.PI / 2 });
  if (!crumble) moss3PHalo(K, p, w / 2, hh, 40, R * 1.8, col, 0.4);
}
function moss3LilyPlat(K, p) {
  const T3 = THREE, w = p.w, R = w / 2 + 8;
  const tex = moss3Tex('lily', 128, 128, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 128, 128); c.strokeStyle = 'rgba(0,40,20,.35)'; c.lineWidth = 2; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; c.beginPath(); c.moveTo(64, 64); c.lineTo(64 + Math.cos(a) * 64, 64 + Math.sin(a) * 64); c.stroke(); } c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(64, 64, 6, 0, 7); c.fill(); });
  moss3M(K, M3.geo('m3lily', () => new T3.CylinderGeometry(1, 0.94, 1, 28, 1, false, 0.32, Math.PI * 2 - 0.64)), moss3Mat({ col: '#4fa86a', map: tex, rough: 0.35 }), w / 2, 6, 0, { s: [R, 7, R * 0.82], ry: Math.PI / 2, cast: true });
  moss3M(K, MOSS3G.ring(), moss3Mat({ col: '#3f8a5a', rough: 0.4 }), w / 2, 2, 0, { s: [R * 0.97, R * 0.8, 6], rx: Math.PI / 2 });
  for (let i = 0; i < 3; i++) moss3M(K, MOSS3G.tip(), moss3G('#cfffff', 1.4), w * (0.25 + i * 0.25), -1, (i - 1) * 16, { s: 1.6 });
  if (p.flower) {
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; moss3M(K, MOSS3G.sphLo(), moss3G(MOSS_PINK, 0.9, { base: '#ffd6ec' }), w * 0.68 + Math.cos(a) * 9, -8, 10 + Math.sin(a) * 9, { s: [5, 12, 5], rz: Math.cos(a) * 0.6, rx: Math.sin(a) * 0.6 }); }
    moss3M(K, MOSS3G.sph(), moss3G('#ffe38a', 2.2), w * 0.68, -10, 10, { s: 4.5 });
    moss3PHalo(K, p, w * 0.68, -10, 30, 40, MOSS_PINK, 0.5);
  }
}
function moss3CattailPlat(K, p) {
  const w = p.w, gy = 470 - p.y, mat = moss3Mat({ col: '#4f7a3a', rough: 0.8 });
  moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: '#6a9a4a', tex: 'leaves', flat: true }), w / 2, 6, 0, { s: [w / 2 + 8, 8, 26], cast: true });
  for (let k = 0; k < 3; k++) { const x = 14 + k * 26;
    moss3M(K, MOSS3G.cyl(), mat, x, gy, (k - 1) * 8, { s: [2.4, gy - 2, 2.4], rz: (k - 1) * -0.02 });
    moss3M(K, MOSS3G.rbox(), moss3Mat({ col: '#7a4a2a', rough: 0.9 }), x, -12, (k - 1) * 8 + 6, { s: [11, 24, 11] });
    moss3M(K, MOSS3G.cyl(), mat, x, -24, (k - 1) * 8 + 6, { s: [1.4, 12, 1.4] });
    for (let u = 0.3; u < 0.95; u += 0.3) moss3M(K, MOSS3G.blade(), moss3Mat({ col: '#3f7a46', sway: 'up', amp: 3 }), x, gy * u + 10, (k - 1) * 8, { s: [3, 36, 1.5], rz: (k % 2 ? 1 : -1) * 0.5 });
  }
  moss3M(K, MOSS3G.tip(), moss3G(MOSS_LIME, 2), w * 0.5, -30, 12, { s: 2.2 });
}
function moss3IslandPlat(K, p) {
  const w = p.w;
  moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: '#6a5a44', tex: 'stone', flat: true }), w / 2, 20, 0, { s: [w / 2 + 22, 30, 60], cast: true });
  moss3M(K, MOSS3G.dome(), moss3Mat({ col: '#3f9e84', tex: 'grass' }), w / 2, 4, 0, { s: [w / 2 + 12, 9, 54] });
  moss3Fern(K, { x: 30, y: 0, z: -24, s: 0.55, n: 7 }); moss3Shroom(K, { x: w - 30, y: 0, z: -20, s: 0.5, col: MOSS_PINK });
  moss3Reeds(K, { x: w - 10, y: 2, z: 24, n: 4, h: 40, col: MOSS_TEAL });
}
function moss3RockPlat(K, p) {
  const w = p.w, cave = p.cave;
  K.box({ x: w / 2, y: 30, w: w + 6, h: 30, d: 92, col: cave ? '#5c5092' : '#5a5678', tex: 'stone', tile: 80, r: 9, cast: true, glow: cave ? 0.22 : 0 });
  // in the cave a rim of glow-lichen marks the top of each ledge (without it the ledges were nearly invisible against the black rock)
  if (cave) { moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: '#2f7f86', emissive: '#58e0d0', glow: 0.5, pulse: false, flat: true, rough: 0.8 }), w * 0.5, 1.5, 0, { s: [w * 0.47, 3.4, 43] }); moss3M(K, MOSS3G.box(), moss3Mat({ col: '#58e0d0', emissive: '#58e0d0', glow: 0.7, pulse: false }), w / 2, 3, 46.6, { s: [w - 14, 2, 1.2] }); }
  moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: cave ? '#4a4180' : MOSS3C.stoneD, tex: 'stone', flat: true }), w * 0.3, 34, 10, { s: [w * 0.32, 18, 44] });
  moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: cave ? '#4a4180' : MOSS3C.stoneD, tex: 'stone', flat: true }), w * 0.75, 36, -6, { s: [w * 0.28, 16, 40] });
  if (!cave) moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: MOSS3C.moss, tex: 'grass', flat: true }), w * 0.5, 1, 0, { s: [w * 0.44, 4, 40] });
  for (let i = 0; i < 3; i++) moss3M(K, MOSS3G.tip(), moss3G(cave ? '#9ff0ff' : MOSS_GLOWS[i * 2], 2), w * (0.2 + i * 0.3), 14 + (i % 2) * 8, 46, { s: 2.2 });
}
function moss3StonePlat(K, p) {
  const w = p.w;
  K.box({ x: w / 2, y: 26, w: w + 4, h: 26, d: 96, col: MOSS3C.stoneL, tex: 'stone', tile: 70, r: 4, cast: true });
  K.box({ x: w / 2, y: 30, w: w - 8, h: 6, d: 90, col: MOSS3C.stoneD });
  for (let x = 30; x < w - 20; x += 60) K.box({ x, y: 22, z: 48.5, w: 34, h: 3, d: 2, col: MOSS3C.stoneD });
  moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: MOSS3C.moss, tex: 'grass', flat: true }), w * 0.25, 0, 30, { s: [w * 0.18, 4, 18] });
}
function moss3ShelfPlat(K, p) {
  const w = p.w;
  K.box({ x: w / 2, y: 12, w: w + 10, h: 12, d: 60, z: -30, col: '#8a5a3a', tex: 'planks', tile: 60, r: 2, cast: true });
  for (const x of [14, w - 14]) { K.box({ x, y: 50, w: 8, h: 38, d: 8, z: -50, col: '#5a3a28' }); const b = K.cyl({ x, y: 40, r: 2.5, h: 40, col: '#5a3a28', z: -30 }); b.rotation.x = 0.8; }
}
function moss3BridgePlat(K, p) {
  const w = p.w;
  for (let x = 0, i = 0; x < w; x += 22, i++) K.box({ x: x + 10, y: 12, w: 19, h: 10, d: 84, z: (i % 2) * 3, col: MOSS3_PLANK[i % 3], tex: 'planks', tile: 50, r: 1.5, cast: true });
  for (const z of [-42, 42]) { K.rope({ pts: [[-4, 2, z], [w / 2, 8, z], [w + 4, 2, z]], r: 2.2, col: MOSS3C.rope, cast: false }); K.rope({ pts: [[-4, -46, z], [w / 2, -26, z], [w + 4, -46, z]], r: 2.4, col: MOSS3C.rope, cast: false });
    for (let x = 30; x < w; x += 44) K.rope({ pts: [[x, 0, z], [x, -30 + Math.sin(x / w * Math.PI) * 18, z]], r: 1.2, col: MOSS3C.rope, cast: false }); }
}
function moss3CloudPlat(K, p) {
  const w = p.w;
  for (let i = 0; i < 6; i++) moss3M(K, MOSS3G.sph(), moss3Mat({ col: '#e8dcff', emissive: '#c8a8ff', glow: 0.35, rough: 1 }), (i + 0.5) * w / 6, 10 - (i % 2) * 6, (i % 2) * 14 - 7, { s: [w / 6 + 10, (w / 6 + 10) * 0.6, w / 6 + 10] });
  moss3PHalo(K, p, w / 2, 6, 30, w * 0.7, '#c8a8ff', 0.4);
}
function moss3AssignPlats() {
  for (const id of Object.keys(SCENES)) {
    const sc = SCENES[id]; if (sc.island !== 'moss') continue;
    for (const p of sc.plats || []) {
      if (p.model3d) continue;
      const d = p.draw, ds = d ? String(d) : '';
      p.model3d = d === mossDeckDraw ? moss3Deck : d === mossBranchDraw ? moss3BranchPlat : ds.includes('mossLogDraw') ? moss3LogPlat : d === mossCapDraw ? moss3CapPlat
        : d === mossLilyDraw ? moss3LilyPlat : d === mossCattailDraw ? moss3CattailPlat : d === mossIslandDraw ? moss3IslandPlat : d === mossStoneDraw ? moss3StonePlat
        : p.s === 'rock' ? (sc.ground === 'cave' ? (K, pp) => moss3RockPlat(K, { ...pp, cave: true }) : moss3RockPlat) : p.s === 'shelf' ? moss3ShelfPlat : p.s === 'bridge' ? moss3BridgePlat : p.s === 'cloud' ? moss3CloudPlat : undefined;
    }
  }
}

// ============================================================
// 3D creatures and props (actor model3d: origin at the feet, y down)
// ============================================================
// toon-ish shared colours
const M3INK = '#1c1430';
function moss3Eye(K, x, y, z, r, o = {}) {
  moss3M(K, MOSS3G.sphS(), moss3Mat({ col: o.white || '#ffffff', rough: 0.3, emissive: o.glowCol, glow: o.glow || 0, pulse: false }), x, y, z, { s: [r, r * (o.sy || 1), r * 0.7] });
  const pu = moss3M(K, MOSS3G.sphS(), moss3Mat({ col: o.pupil || M3INK, rough: 0.2 }), x + (o.px || 0), y + (o.py || 0), z + r * 0.55, { s: [r * (o.pr || 0.45), r * (o.pr || 0.45) * (o.psy || 1), r * 0.25] });
  if (o.spark !== false) moss3M(K, MOSS3G.sphS(), moss3Mat({ col: '#ffffff', emissive: '#ffffff', glow: 0.6, pulse: false }), x + (o.px || 0) - r * 0.15, y + (o.py || 0) - r * 0.18, z + r * 0.72, { s: r * 0.12 });
  return pu;
}
// the Kitefish airship (moss-local model; would be nice as a shared core model)
function moss3Kitefish(K, a) {
  const T3 = THREE, s = 0.95, root = K.group({ x: 0, y: 0, z: -66, s, dynamic: true });   // z -66: at -30 its belly and gondola hung in the walking lane at head height
  let body, tail, fins = [], ribbons = [];
  K.into(root, () => {
    const stripes = moss3StripeTex('kite', ['#ffd25a', '#ff8a5b'], 14, false);
    body = moss3M(K, MOSS3G.sphS(), moss3Mat({ col: '#ffffff', map: stripes, rough: 0.55 }), 0, -100, 0, { s: [46, 92, 50], rz: Math.PI / 2, cast: true });
    moss3M(K, MOSS3G.sphS(), moss3Mat({ col: '#ffffff', opacity: 0.18, rough: 0.2 }), -14, -128, 18, { s: [50, 12, 26] });
    tail = K.group({ x: -86, y: -100, z: 0, dynamic: true });
    K.into(tail, () => { K.extrude({ pts: [[0, 0], [-40, -40], [-28, 0], [-40, 40]], d: 8, col: '#ff8a5b', rough: 0.6, bevel: 2 }); });
    const finTop = K.extrude({ pts: [[-12, -142], [8, -178], [44, -142]], d: 6, col: '#62c6c9', bevel: 2 }); finTop.position.z = 0;
    for (const zz of [-34, 34]) { const f = K.group({ x: 10, y: -62, z: zz, dynamic: true }); K.into(f, () => K.extrude({ pts: [[0, 0], [22, 22], [38, -4]], d: 4, col: '#62c6c9', bevel: 1.5 })); fins.push(f); }
    moss3Eye(K, 66, -110, 34, 11, { px: 2 }); moss3Eye(K, 66, -110, -34, 11);
    K.torus({ x: 82, y: -92, z: 26, r: 7, t: 1.6, arc: 1.6, col: M3INK, rz: 0.4 });
    // gondola + ropes + lantern
    K.box({ x: 0, y: 0, w: 100, h: 24, d: 56, col: '#a0623d', tex: 'planks', tile: 40, r: 6, cast: true });
    K.box({ x: 0, y: -22, w: 110, h: 7, d: 62, col: '#c98a5a', r: 3 });
    for (const x of [-40, -10, 20, 44]) for (const zz of [-24, 24]) K.rope({ pts: [[x * 0.8, -26, zz], [x, -60, zz * 0.6]], r: 1.1, col: '#3a2a20', cast: false });
    moss3M(K, MOSS3G.box(), moss3G('#ffc870', 1.8, { pulse: false }), 40, -36, 30, { s: [10, 14, 10] });
    K.glow({ x: 40, y: -36, z: 34, r: 42, col: '#ffc870', opacity: 0.55 });
    const cols = ['#ff8a5b', '#ffd25a', '#62c6c9'];
    for (let i = 0; i < 3; i++) { const rib = K.group({ x: -100, y: -100 + (i - 1) * 9, z: 4, dynamic: true }); const segs = []; K.into(rib, () => { for (let k = 0; k < 7; k++) segs.push(m3K(moss3M(K, MOSS3G.box(), moss3Mat({ col: cols[i], rough: 0.8, side: 2 }), -k * 14 - 7, 0, 0, { s: [15, 4, 1] }))); }); ribbons.push(segs); }
  });
  return (t) => {
    root.position.y = -Math.sin(t * 1.6) * 5; root.rotation.z = Math.sin(t * 1.1) * 0.025;
    tail.rotation.y = Math.sin(t * 3) * 0.35; fins.forEach((f, i) => { f.rotation.z = Math.sin(t * 4 + i) * 0.25; });
    ribbons.forEach((segs, i) => segs.forEach((m, k) => { m.position.y = Math.sin(t * 4 + k * 0.9 + i) * (2 + k * 1.2); m.rotation.z = Math.cos(t * 4 + k * 0.9 + i) * 0.3; }));
  };
}
// glowing eyes in a dark bush (the Gloomble, watching)
function moss3EyesBush(K, x, y, z) {
  for (const [dx, dy, r] of [[-40, -26, 46], [42, -24, 44], [0, -50, 54], [-70, -10, 30], [72, -8, 30]]) moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: '#0a1a26', tex: 'leaves', flat: true, rough: 1 }), x + dx, y + dy, z - Math.abs(dx) * 0.3, { s: [r, r * 0.8, r * 0.8], cast: true });
  const eyes = K.group({ x, y: y - 36, z: z + 40, dynamic: true, when: () => !(Math.abs(P.x - x) < 260 || F('moss_met_wick')) });
  let lids = [];
  K.into(eyes, () => { for (const k of [-1, 1]) { moss3M(K, MOSS3G.sphS(), moss3Mat({ col: '#fff4b0', emissive: '#fff4b0', glow: 2.2, pulse: false }), k * 12, 0, 0, { s: [6, 7.5, 3] }); moss3M(K, MOSS3G.sphS(), moss3Mat({ col: M3INK }), k * 12, 1, 2.6, { s: [2, 2.2, 1] }); lids.push(moss3M(K, MOSS3G.sphS(), moss3Mat({ col: '#0a1a26' }), k * 12, -9, 3, { s: [7, 3, 3] })); }
    K.glow({ x: 0, y: 0, z: 4, r: 50, col: '#fff4b0', opacity: 0.35 }); });
  K.anim((t) => { const b = (t % 3.7) < 0.15; lids.forEach((l) => { l.position.y = b ? 0 : 9; l.scale.y = b ? 8 : 3; }); });
}
// small helpers for creatures
const m3S = (K, col, x, y, z, s, o = {}) => moss3M(K, o.lo ? MOSS3G.sphLo() : MOSS3G.sphS(), o.mat || moss3Mat({ col, rough: o.rough ?? 0.6, emissive: o.em, glow: o.glow, pulse: false, flat: o.flat, tex: o.tex }), x, y, z, { s, cast: o.cast ?? true, rx: o.rx, ry: o.ry, rz: o.rz });
const m3C = (K, col, x, y, z, r, h, o = {}) => moss3M(K, MOSS3G.cyl(), o.mat || moss3Mat({ col, rough: o.rough ?? 0.6, metal: o.metal, emissive: o.em, glow: o.glow, pulse: false }), x, y, z, { s: [r, h, o.rz2 ?? r], rx: o.rx, ry: o.ry, rz: o.rz, cast: o.cast ?? true });
function moss3Smile(K, x, y, z, r, col = M3INK, frown = false, t = 1.6) { return moss3M(K, M3.geo('m3smile', () => new THREE.TorusGeometry(1, 0.13, 6, 14, Math.PI * 0.8)), moss3Mat({ col, rough: 0.5 }), x, y, z, { s: [r, r, r], rz: frown ? Math.PI * 0.1 : Math.PI * 1.1, cast: false }); }
const m3Dyn = (K, o = {}) => K.group({ x: o.x || 0, y: o.y || 0, z: o.z || 0, dynamic: true, s: o.s });

// ---------- Gloomble: fuzzy shadow creature with huge eyes ----------
function moss3Gloomble(K, st, o = {}) {
  const root = m3Dyn(K, { s: o.s || 1 }), body = m3Dyn(K, { parent: root });
  let ears = [], eyes = [], lids = [], brows = [], pupils = [], arms = [], goggles, tendrils = [], smile, frown, worry, tears = [];
  K.into(body, () => {
    m3S(K, '#2a1f4c', 0, -44, 0, [44, 42, 38], { lo: true, flat: true, tex: 'leaves' });
    m3S(K, '#2a1f4c', 0, -44, 0, [46, 40, 34], { mat: moss3Mat({ col: '#3a2d66', flat: true, rough: 0.9 }), lo: true });
    m3S(K, '#43357a', 0, -28, 22, [24, 16, 14]);
    m3S(K, '#ff9ed0', 0, -38, 37, [4, 3.4, 3], { em: '#ff9ed0', glow: 0.5 });
    for (const k of [-1, 1]) {
      const e = m3Dyn(K, { x: k * 20, y: -76 }); ears.push(e);
      K.into(e, () => { m3S(K, '#2e2256', 0, -26, 0, [10, 28, 6]); m3S(K, '#8f74e8', 0, -24, 3.5, [5.5, 20, 3], { em: '#8f74e8', glow: 0.35 }); });
      const ey = m3Dyn(K, { x: k * 16, y: -54, z: 26 }); eyes.push(ey);
      K.into(ey, () => { m3S(K, '#fff4b0', 0, 0, 0, [14, 16, 8], { em: '#fff4b0', glow: 1.3 }); pupils.push(m3K(m3S(K, M3INK, 0, 3, 7, [4, 4, 2], { cast: false }))); m3S(K, '#ffffff', -1.5, 0, 8.5, 1.2, { em: '#ffffff', glow: 1, cast: false }); lids.push(m3K(m3S(K, '#2a1f4c', 0, -10, 4, [15, 6, 6], { cast: false }))); });
      K.glow({ x: k * 16, y: -54, z: 34, r: 30, col: '#fff4b0', opacity: 0.35 });
      brows.push(m3K(moss3M(K, MOSS3G.box(), moss3Mat({ col: M3INK }), k * 18, -74, 30, { s: [24, 4, 4], rz: k * 0.35 })));
      const ar = m3Dyn(K, { x: k * 38, y: -38 }); arms.push(ar); K.into(ar, () => m3S(K, '#2a1f4c', k * 6, 8, 0, [8, 13, 8], { lo: true }));
      m3S(K, '#2a1f4c', k * 17, -4, 6, [11, 6, 9], { lo: true });
    }
    smile = m3K(moss3Smile(K, 0, -28, 33, 8, '#fff4b0')); frown = m3K(moss3Smile(K, 0, -22, 33, 7, '#fff4b0', true));
    for (const k of [-1, 1]) tears.push(m3K(m3S(K, '#a0dcff', k * 22, -40, 30, [2.5, 4, 2], { em: '#a0dcff', glow: 0.8, cast: false })));
    goggles = m3Dyn(K, {}); K.into(goggles, () => { for (const k of [-1, 1]) { moss3M(K, MOSS3G.ring(), moss3Mat({ col: '#c9d6ea', metal: 0.6, rough: 0.3 }), k * 16, -52, 30, { s: 15 }); m3S(K, '#1c1638', k * 16, -52, 29, [14, 14, 4], { mat: moss3Mat({ col: '#2a2046', rough: 0.15, metal: 0.3 }) }); m3S(K, '#bea8ff', k * 16 - 5, -58, 32, [3, 4, 1], { em: '#bea8ff', glow: 0.6, cast: false }); }
      K.rope({ pts: [[-30, -54, 26], [-46, -60, 0], [-30, -66, -30], [30, -66, -30], [46, -60, 0], [30, -54, 26]], r: 2, col: '#e8f0ff', cast: false }); });
  });
  K.into(root, () => { for (let i = 0; i < 5; i++) tendrils.push(m3K(m3S(K, '#281854', -24 + i * 12, 0, -6, [9 - i * 0.5, 22, 9], { mat: moss3Mat({ col: '#281854', opacity: 0.55 }), cast: false }))); });
  return (t, dt, a) => {
    const S2 = st(a), fl = S2.float ? Math.sin(t * 2.4) * 6 : 0;
    body.position.y = -(fl + (S2.scared ? 6 : 0)); body.scale.set(S2.scared ? 1.05 : 1, S2.scared ? 0.9 : 1, 1);
    root.scale.setScalar((o.s || 1) * (S2.shrink ?? 1));
    ears.forEach((e, i) => { const k = i ? 1 : -1; e.rotation.z = -(k * (0.45 + Math.sin(t * 1.8 + k) * 0.08) + (S2.scared ? k * 0.9 : 0) + (S2.happy ? -k * 0.25 : 0)); });
    const blink = (t % 4.3) < 0.12, shut = S2.scared && !S2.goggles;
    lids.forEach((l) => { l.position.y = blink || shut ? 0 : -12; l.scale.y = blink || shut ? 15 : 5; });
    pupils.forEach((p) => { p.position.x = (S2.lookX || 0) * 3; p.scale.setScalar(S2.angry ? 3 : 4.2); p.scale.z = 2; });
    eyes.forEach((e) => { e.visible = !S2.goggles; });
    brows.forEach((b) => { b.visible = !!S2.angry && !S2.goggles; });
    arms.forEach((ar, i) => { const k = i ? 1 : -1; ar.rotation.z = -(S2.scared ? -k * 1.9 : S2.angry ? -k * 0.9 + Math.sin(t * 9) * 0.2 : k * 0.4 + Math.sin(t * 2 + k) * 0.1); });
    goggles.visible = !!S2.goggles; smile.visible = !!(S2.happy || S2.goggles); frown.visible = !smile.visible;
    tears.forEach((tr, i) => { tr.visible = !!S2.scared && !S2.goggles; tr.position.y = 40 - ((t * 30 + i * 7) % 14); });
    tendrils.forEach((td, i) => { td.visible = !!S2.float; td.position.x = -24 + i * 12 + Math.sin(t * 3 + i) * 8; td.position.y = -(fl * 0.5 + 10) - 22; td.rotation.z = Math.sin(t * 2 + i) * 0.4; });
    if (S2.face != null) root.rotation.y = S2.face * 0.25;
  };
}
// ---------- the great Moonmoth ----------
function moss3Moonmoth(K, s = 1) {
  const T3 = THREE, root = m3Dyn(K, { y: -110, s }), wings = [];
  const wingShape = (pts) => { const sh = new T3.Shape(); sh.moveTo(pts[0][0], -pts[0][1]); for (let i = 1; i < pts.length; i += 3) sh.bezierCurveTo(pts[i][0], -pts[i][1], pts[i + 1][0], -pts[i + 1][1], pts[i + 2][0], -pts[i + 2][1]); return new T3.ExtrudeGeometry(sh, { depth: 3, bevelEnabled: true, bevelSize: 2, bevelThickness: 1.5, bevelSegments: 1 }); };
  const upG = M3.geo('m3mothUp', () => wingShape([[0, -8], [50, -110], [160, -120], [150, -30], [146, 0], [60, 10], [0, 4]]));
  const loG = M3.geo('m3mothLo', () => wingShape([[0, 6], [50, 16], [96, 70], [56, 92], [30, 100], [8, 50], [0, 14]]));
  const wm = moss3Mat({ col: '#dfe9ff', emissive: '#b8ccff', glow: 0.55, rough: 0.5, side: 2 }), wl = moss3Mat({ col: '#c8d8ff', emissive: '#a8bcff', glow: 0.5, rough: 0.5, side: 2 });
  K.into(root, () => {
    for (const k of [-1, 1]) { const w = m3Dyn(K, {}); wings.push([w, k]); K.into(w, () => {
      moss3M(K, upG, wm, 0, 0, 0, { s: [k * 0.62, 0.62, 1], cast: true }); moss3M(K, loG, wl, 0, 0, -1, { s: [k * 0.62, 0.62, 1] });
      m3S(K, '#fff8d8', k * 57, -33, 4, [11, 11, 2], { em: '#fff8d8', glow: 1.2 }); m3S(K, '#8a9cff', k * 61, -33, 5, [7, 7, 2], { em: '#8a9cff', glow: 0.8 });
      for (let i = 0; i < 4; i++) moss3M(K, MOSS3G.tip(), moss3G('#ffffff', 2.4, { pulse: false }), k * (25 + i * 16), -12 - (i % 2) * 14, 4, { s: 2.2 });
      K.rope({ pts: [[k * 35, 57, 0], [k * 44, 72, 0], [k * 37, 86, 0]], r: 1.4, col: M3INK, cast: false }); m3S(K, '#fff8d8', k * 37, 88, 0, 4, { em: '#fff8d8', glow: 1 }); }); }
    m3S(K, '#fbf6e8', 0, 12, 4, [9, 26, 9], { em: '#fff6e0', glow: 0.25 });
    m3S(K, '#fbf6e8', 0, -17, 6, 10, { em: '#fff6e0', glow: 0.25 });
    for (const k of [-1, 1]) { moss3Eye(K, k * 4.5, -18, 13, 3); K.rope({ pts: [[k * 4, -25, 8], [k * 15, -52, 6], [k * 26, -50, 4]], r: 1.4, col: M3INK, cast: false }); }
    K.glow({ x: 0, y: 0, z: -10, r: 170, col: '#cfe0ff', opacity: 0.22 });
  });
  return (t) => { const fl = Math.sin(t * 3) * 0.5; for (const [w, k] of wings) w.rotation.y = k * fl; root.position.y = 110 + Math.sin(t * 3) * 3; };
}
// ---------- Grandmother Gnarl, the laughing tree ----------
function moss3Gnarl(K, a) {
  // She stands well behind the path (z -180). At z -70 the flare of her trunk (155 wide at the ground) and her roots lay
  // right across the walking lane, and anyone walking past her was swallowed up to the chin.
  const T3 = THREE, root = K.group({ x: 0, y: 0, z: -180 });
  let lidsL = [], mouthO, mouthC, mouthG, tears = [], browsG = [], beard = [];
  K.into(root, () => {
    moss3Trunk(K, { x: 0, y: 0, z: 0, r: 74, h: 420, col: '#4a3a5a', roots: 0, lichen: 6, shelves: [[-300, -1, 18, MOSS_AMB]] });
    // her roots spread sideways and back, never forward onto the path
    for (const an of [0.3, -0.25, -0.95, Math.PI - 0.3, Math.PI + 0.25, Math.PI + 0.95, -Math.PI / 2]) moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: '#4a3a5a', tex: 'bark', rough: 0.95 }), Math.cos(an) * 140, -4, Math.sin(an) * 140, { s: [81, 24, 31], ry: -an, cast: true });
    m3S(K, '#5a4a6e', 0, -190, 52, [60, 86, 26], { tex: 'bark' });
    for (const k of [-1, 1]) {
      m3S(K, '#1e1530', k * 30, -200, 70, [18, 15, 8], { cast: false });
      m3S(K, '#ffe38a', k * 30 + 3, -198, 76, [5.5, 5.5, 3], { em: '#ffe38a', glow: 2.2, cast: false });
      lidsL.push(m3K(m3S(K, '#4a3a5a', k * 30, -204, 76, [19, 6, 6], { cast: false })));
      browsG.push(m3K(moss3M(K, MOSS3G.box(), moss3Mat({ col: '#2a1f38' }), k * 32, -230, 74, { s: [44, 9, 10], rz: k * 0.3 })));
      K.glow({ x: k * 30, y: -198, z: 80, r: 22, col: '#ffe38a', opacity: 0.4 });
    }
    m3C(K, '#4a3a5a', 2, -170, 70, 8, 26, { rx: -0.9 });
    mouthC = m3K(moss3Smile(K, 0, -150, 72, 30, '#2a1f38', false)); mouthC.scale.z = 3;
    mouthO = m3K(m3S(K, '#2a1f38', 0, -132, 70, [34, 18, 8], { cast: false })); mouthG = m3K(m3S(K, '#8a3a4a', 0, -126, 74, [16, 8, 4], { cast: false }));
    for (let i = 0; i < 7; i++) { const bx = -42 + i * 14; beard.push(moss3M(K, MOSS3G.strand(), moss3Mat({ col: '#2a7a64', sway: 'down', amp: 4 }), bx, -124, 72, { s: [5, 40 + Math.sin(i * 1.7) * 14, 4] })); moss3M(K, MOSS3G.tip(), moss3Mat({ col: MOSS_TEAL, emissive: MOSS_TEAL, glow: 2.2, sway: 'down', amp: 4 }), bx, -124 + 40 + Math.sin(i * 1.7) * 14, 72, { s: 3 }); }
    for (const k of [-1, 1]) tears.push(m3K(m3S(K, '#f0a830', k * 32, -180, 80, [5, 8, 5], { em: '#f0a830', glow: 1.6, cast: false })));
    // branches + crown
    for (const [x1, y1, x2, y2] of [[-30, -330, -190, -370], [30, -330, 200, -390], [0, -380, 10, -470]]) { const len = Math.hypot(x2 - x1, y2 - y1); m3C(K, '#3a2c4a', x1, y1, 0, 12, len, { rz: Math.atan2(x2 - x1, -(y2 - y1)) * -1 }); }
    for (let i = 0; i < 16; i++) { const an = i / 15 * Math.PI, rr = i % 2 ? 190 : 140; m3S(K, i % 3 ? '#16463e' : '#1f5e4e', Math.cos(an) * rr, -400 - Math.sin(an) * 90 - (i % 2) * 20, (i % 3 - 1) * 50, [70, 52, 60], { mat: moss3Mat({ col: i % 3 ? '#16463e' : '#1f5e4e', tex: 'leaves', rough: 0.85 }) }); }
    for (let i = 0; i < 22; i++) moss3M(K, MOSS3G.tip(), moss3G(MOSS_GLOWS[i % 6], 2.2), (M3.hsh(i) - 0.5) * 380, -330 - M3.hsh(i + 5) * 190, 60 + M3.hsh(i + 2) * 20, { s: 3 });
    moss3Curtain(K, { x: -220, y: -330, z: 50, w: 80, len: 80, n: 5 }); moss3Curtain(K, { x: 120, y: -330, z: 50, w: 90, len: 70, n: 5 });
    for (let k = 0; k < 4; k++) moss3M(K, MOSS3G.ring(), moss3Mat({ col: '#8a6a44' }), 150, -342 + k * 2, 20, { s: 12 - k * 2, rx: Math.PI / 2 });
  });
  return (t) => {
    const laugh = getF('moss_gnarl_laugh', 0), grump = getF('moss_gnarl_grump', 0);
    lidsL.forEach((l) => { l.position.y = laugh ? 198 : 214; l.scale.y = laugh ? 14 : 6; });
    browsG.forEach((b, i) => { const k = i ? 1 : -1; b.rotation.z = k * (grump ? -0.25 : 0.3); b.position.y = grump ? 222 : 230; });
    mouthC.visible = !laugh; mouthO.visible = mouthG.visible = !!laugh; mouthO.scale.y = 18 + Math.sin(t * 20) * 4; mouthC.rotation.z = grump ? Math.PI * 0.1 : Math.PI * 1.1; mouthC.position.y = grump ? 160 : 150;
    tears.forEach((tr, i) => { tr.visible = !!laugh; tr.position.y = 186 - ((t * 70 + i * 30) % 90); });
  };
}
// ---------- Sir Trundle the snail ----------
function moss3Snail(K) {
  const root = m3Dyn(K, {}); let stalks = [];
  K.into(root, () => {
    m3S(K, '#b8a8d8', 4, -8, 0, [34, 9, 14]); m3S(K, '#b8a8d8', 32, -26, 0, [10, 16, 10]);
    const sh = m3Dyn(K, { x: -4, y: -30 }); K.into(sh, () => { m3S(K, '#2f8a7a', 0, 0, 0, [23, 23, 16], { em: MOSS_TEAL, glow: 0.3 }); for (let i = 0; i < 3; i++) moss3M(K, MOSS3G.ring(), moss3G('#a0ffe6', 1.4), 2 + i * 2, -1, 15 - i * 2, { s: 16 - i * 5 }); });
    K.glow({ x: -4, y: -30, z: 20, r: 46, col: MOSS_TEAL, opacity: 0.35 });
    for (const k of [0, 8]) { const s2 = m3Dyn(K, { x: 34 + k * 0.3, y: -38, z: k - 4 }); stalks.push(s2); K.into(s2, () => { m3C(K, '#b8a8d8', 0, 0, 0, 1.6, 16, { rz: -0.15 }); m3S(K, '#e8e0f8', 2, -17, 0, 3.4); m3S(K, M3INK, 3.5, -17, 2.5, 1.6); }); }
    moss3M(K, MOSS3G.ring(), moss3Mat({ col: '#c9a24a', metal: 0.8, rough: 0.3 }), 40, -27, 9, { s: 5.5 });
  });
  return (t, dt, a) => { root.scale.x = (a.face || 1) < 0 ? -1 : 1; stalks.forEach((s2, i) => { s2.rotation.z = Math.sin(t * 2 + i) * 0.15; }); root.children[0] && (root.position.y = 0); };
}
// ---------- Pillowpuff ----------
function moss3Pillowpuff(K) {
  const root = m3Dyn(K, {});
  K.into(root, () => {
    moss3M(K, MOSS3G.rbox(), moss3Mat({ col: '#f4ecd8', rough: 0.9 }), 0, -20, 0, { s: [32, 40, 28], cast: true });
    for (const k of [-1, 1]) { moss3Smile(K, k * 7, -26, 14.5, 3.5, M3INK, true); m3S(K, '#ff8fb8', k * 11, -18, 14, [4, 2.4, 1], { cast: false }); m3S(K, '#f4ecd8', k * 18, -14, 4, [5, 7, 5]); }
    moss3Smile(K, 0, -15, 14.5, 3.5);
    moss3M(K, MOSS3G.dome(), moss3Mat({ col: '#ff8fd0', emissive: '#ff8fd0', glow: 0.5 }), 0, -38, 0, { s: [36, 34, 30], cast: true });
    for (const [x, y, z] of [[-14, -58, 18], [8, -66, 12], [20, -50, 20]]) m3S(K, '#ffffff', x, y, z, 4.5, { em: '#ffffff', glow: 0.8 });
    K.glow({ x: 0, y: -50, z: 20, r: 60, col: '#ff8fd0', opacity: 0.35 });
  });
  return (t) => { const b = Math.abs(Math.sin(t * 3)) * 10; root.position.y = b; root.scale.set(1 + (b < 2 ? 0.06 : 0), 1 - (b < 2 ? 0.06 : 0), 1); };
}
// ---------- glow crystals in the grotto ----------
function moss3Crystal(K, col, lit) {
  const T3 = THREE, geo = M3.geo('m3xtal', () => { const g = new T3.CylinderGeometry(0.55, 0.62, 1, 6); g.translate(0, 0.5, 0); const c2 = new T3.ConeGeometry(0.55, 0.42, 6); c2.translate(0, 1.21, 0); return T3.BufferGeometryUtils.mergeGeometries([g.toNonIndexed(), c2.toNonIndexed()]); });
  const on = moss3Mat({ col: mossMix(col, [255, 255, 255], 0.25), emissive: col, glow: 2.2, rough: 0.15, metal: 0.1, pulse: false }), off = moss3Mat({ col: mossMix(col, [20, 16, 40], 0.45), emissive: col, glow: 0.18, rough: 0.2, metal: 0.2, pulse: false });
  const parts = [];
  for (const [dx, h, w, r] of [[-16, 50, 16, 0.25], [14, 44, 14, -0.3], [0, 76, 22, 0], [-6, 30, 12, 0.5]]) parts.push(m3K(moss3M(K, geo, off, dx, 0, (dx === -6 ? 12 : 0), { s: [w, h / 1.42, w * 0.8], rz: r, cast: true })));
  moss3Rock(K, { x: 0, y: 4, z: -4, s: 0.9, col: '#3a3456', moss: false });
  const halo = K.glow({ x: 0, y: -40, z: 30, r: 110, col, opacity: 0.6 }), small = K.glow({ x: 0, y: -30, z: 26, r: 40, col, opacity: 0.25 });
  return (t) => { const L = lit(); parts.forEach((p) => { p.material = L ? on : off; }); halo.visible = L; small.visible = !L; if (L) halo.material.opacity = 0.5 + 0.12 * Math.sin(t * 2.2); };
}
// ---------- Auntie Eightknit, the spider who fears the dark ----------
function moss3Auntie(K, a) {
  const root = m3Dyn(K, {}), body = m3Dyn(K, { parent: root, y: -50 }); let legs = [], eyesW = [], needles;
  const thread = m3K(moss3M(K, MOSS3G.cyl(), moss3Mat({ col: '#e8e8ff', emissive: '#c8d0ff', glow: 0.6, pulse: false }), 0, -86, 0, { s: [0.9, 480, 0.9], parent: root }));
  K.into(body, () => {
    m3S(K, '#8a58ac', 0, 8, 0, [30, 28, 24], { tex: 'fabric', em: '#8a58ac', glow: 0.42 }); for (let i = 0; i < 3; i++) m3S(K, '#b88ad6', 0, -2 + i * 12, 14, [21 - i * 4, 3, 10], { cast: false, em: '#b88ad6', glow: 0.4 });   // she carries a little light of her own: unlit she was navy on black
    moss3M(K, MOSS3G.cone(), moss3Mat({ col: '#ff8fb8', tex: 'fabric' }), 0, 24, 4, { s: [32, 34, 26], rx: Math.PI });
    for (let i = 0; i < 5; i++) m3S(K, '#fff3d6', -18 + i * 9, -4 + Math.abs(i - 2) * 2, 24, 2.2, { cast: false });
    m3S(K, '#9a68bc', 0, -28, 2, [20, 19, 18], { em: '#9a68bc', glow: 0.42 });
    for (let i = 0; i < 5; i++) m3S(K, '#e8e8f0', -14 + i * 7, -46 + Math.abs(i - 2), 0, 6.5, { lo: true, em: '#e8e8f0', glow: 0.25 });
    for (const k of [-1, 1]) { eyesW.push(m3K(m3S(K, '#ffffff', k * 8, -28, 17, [4.5, 4.5, 3], { cast: false }))); m3S(K, M3INK, k * 8, -27, 19.5, [2, 2, 1], { cast: false }); moss3M(K, MOSS3G.ring(), moss3Mat({ col: '#c9a24a', metal: 0.7, rough: 0.3 }), k * 8, -28, 19, { s: 7.5 }); for (const [dx, dy] of [[15, -20], [3, -38]]) m3S(K, M3INK, k * dx, dy, 16, 1.6, { cast: false }); }
    moss3Smile(K, 0, -18, 19, 5);
    for (const k of [-1, 1]) for (let i = 0; i < 4; i++) { const lg = m3Dyn(K, { x: k * 18, y: 0 }); legs.push([lg, k, i]); K.into(lg, () => { const ex = k * (40 + i * 4), ey = -22 + i * 12; const l1 = Math.hypot(ex - 0, ey); m3C(K, '#6a5290', 0, 0, 0, 2.6, l1, { rz: Math.atan2(ex, -ey) * -1 + Math.PI, em: '#6a5290', glow: 0.4 }); const fx = k * (52 + i * 2), fy = 12 + i * 10; m3C(K, '#6a5290', ex, ey, 0, 2.2, Math.hypot(fx - ex, fy - ey), { rz: Math.atan2(fx - ex, -(fy - ey)) * -1 + Math.PI, em: '#6a5290', glow: 0.4 }); m3S(K, '#ff8fb8', fx, fy, 0, 3.2, { cast: false }); }); }
    needles = m3Dyn(K, { y: 34, z: 16 }); K.into(needles, () => { m3C(K, '#c9a24a', -8, 0, 0, 1, 26, { rz: 0.9, metal: 0.6 }); m3C(K, '#c9a24a', 8, 0, 0, 1, 26, { rz: -0.9, metal: 0.6 }); m3S(K, '#62c6c9', 0, 8, 0, [10, 6, 6], { tex: 'fabric' }); });
  });
  return (t) => { const sw = Math.sin(t * 1.2) * 3; body.position.x = sw; thread.position.x = sw * 0.5; const sc = mossCrystals() < 4 && !mossLit(); eyesW.forEach((e) => e.scale.set(sc ? 6 : 4.5, sc ? 6 : 4.5, 3));
    legs.forEach(([lg, k, i]) => { lg.rotation.z = Math.sin(t * 2 + i) * 0.08 * k; }); needles.rotation.z = Math.sin(t * 6) * 0.1; };
}
// ---------- frogs of the Croakmire choir ----------
function moss3Frog(K, col, f) {
  const root = m3Dyn(K, { s: f.s || 1 }); let sac, lids = [], pupils = [], specs, mouthO, mouthC;
  const dk = mossMix(col, [20, 20, 40], 0.3), lt = mossMix(col, [255, 255, 230], 0.45);
  K.into(root, () => {
    for (const k of [-1, 1]) { m3S(K, dk, k * 17, -8, -2, [11, 8, 12]); m3S(K, dk, k * 10, -2, 8, [6, 3, 6]); }
    m3S(K, col, 0, -20, 0, [23, 18, 20], { rough: 0.35 }); m3S(K, lt, 0, -14, 9, [15, 10, 10], { rough: 0.4, cast: false });
    for (const [sx, sy, r] of [[-14, -28, 3], [12, -30, 2.4], [-18, -18, 2], [17, -20, 2.6]]) m3S(K, dk, sx, sy, 14, [r, r, 1.4], { cast: false });
    for (const k of [-1, 1]) { m3S(K, col, k * 11, -36, 3, 9, { rough: 0.35 }); m3S(K, '#ffffff', k * 11, -37, 9, [6, 6, 3], { cast: false }); pupils.push(m3S(K, M3INK, k * 11 + 1, -37, 11.5, [2, 3.4, 1], { cast: false })); lids.push(m3K(m3S(K, col, k * 11, -40, 9.5, [6.8, 3.5, 3.5], { cast: false }))); m3S(K, '#ff8cab', k * 14, -24, 16, [4, 2.4, 1], { cast: false }); }
    sac = m3K(m3S(K, '#ffb0d0', 0, -10, 15, 5, { em: '#ffb0d0', glow: 0.3, cast: false }));
    mouthC = m3K(moss3Smile(K, 0, -27, 18, 8)); mouthO = m3K(m3S(K, '#7a2a3a', 0, -25, 17, [6, 4, 2], { cast: false }));
    if (f.bow) for (const k of [-1, 1]) moss3M(K, MOSS3G.cone(), moss3Mat({ col: f.bow }), k * 4, -17, 18, { s: [4, 8, 2], rz: k * Math.PI / 2 });
    specs = m3Dyn(K, {}); K.into(specs, () => { for (const k of [-1, 1]) moss3M(K, MOSS3G.ring(), moss3Mat({ col: '#3a3350', metal: 0.4 }), k * 11, -37, 12, { s: 8 }); m3C(K, '#3a3350', -3, -38, 12, 0.8, 6, { rz: Math.PI / 2 }); });
  });
  return (t, st) => { const s = st(); sac.scale.setScalar(5 + s.sing * 11); sac.scale.z = 4 + s.sing * 6; mouthO.visible = s.sing > 0.2; mouthC.visible = !mouthO.visible;
    lids.forEach((l) => { l.position.y = s.closed ? 37 : 42; l.scale.y = s.closed ? 6.5 : 2.5; }); specs.visible = !!s.specs; root.position.y = -(s.hop ? Math.abs(Math.sin(t * 6)) * 6 : 0); };
}
function moss3Maestro(K) {
  const root = m3Dyn(K, {}); let arm;
  K.into(root, () => {
    for (const k of [-1, 1]) m3S(K, '#6a7a3a', k * 24, -10, 0, [14, 10, 14]);
    moss3M(K, MOSS3G.cone(), moss3Mat({ col: '#2a2440', tex: 'fabric' }), -8, 2, -10, { s: [30, 44, 24], rx: Math.PI, rz: 0.2 });
    m3S(K, '#7d8a44', 0, -32, 0, [32, 28, 26], { rough: 0.4 }); m3S(K, '#d9d79a', 0, -24, 14, [20, 14, 14], { cast: false });
    for (let i = 0; i < 7; i++) m3S(K, '#5d6a2c', -22 + M3.hsh(i) * 44, -50 + M3.hsh(i + 4) * 30, 22, [3, 3, 1.5], { cast: false });
    for (const k of [-1, 1]) { m3S(K, '#7d8a44', k * 15, -58, 4, 11); m3S(K, '#ffe38a', k * 15, -59, 12, [7, 7, 3], { em: '#ffe38a', glow: 0.4, cast: false }); m3S(K, M3INK, k * 15, -59, 14.5, [1.8, 4.5, 1], { cast: false }); }
    moss3Smile(K, 0, -42, 24, 14);
    for (const k of [-1, 1]) moss3M(K, MOSS3G.cone(), moss3Mat({ col: '#e8524a' }), k * 5, -30, 26, { s: [5, 10, 3], rz: k * Math.PI / 2 });
    m3C(K, '#2a2440', 0, -74, 0, 13, 22); m3C(K, '#2a2440', 0, -74, 0, 19, 4); m3C(K, '#e8524a', 0, -78, 0, 13.4, 4);
    arm = m3Dyn(K, { x: 26, y: -36 }); K.into(arm, () => { m3S(K, '#7d8a44', 8, 0, 6, [10, 5, 5]); m3C(K, '#fff6e0', 16, 0, 8, 1.2, 32, { rz: -Math.PI / 2 + 0.2, mat: moss3Mat({ col: '#fff6e0', emissive: '#fff6e0', glow: 0.4, pulse: false }) }); });
  });
  return (t) => { const c = !!(dlg && dlg.who === 'Maestro Croakley'); arm.rotation.z = -(Math.sin(t * (c ? 7 : 1.5)) * (c ? 0.7 : 0.15) - 0.5); root.position.y = -Math.sin(t * 2) * 1.5; };
}
// ---------- Captain Shellby the ferry turtle (faces left) ----------
function moss3Shellby(K) {
  const root = m3Dyn(K, {}), head = m3Dyn(K, { parent: root, x: -62, y: -30 }); let specs, closed;
  const shellTex = moss3Tex('shell', 128, 128, (c) => { c.fillStyle = '#5a7a4a'; c.fillRect(0, 0, 128, 128); c.strokeStyle = '#3e5a34'; c.lineWidth = 4; for (const [x, y] of [[32, 40], [64, 24], [96, 40], [44, 84], [84, 84], [64, 120], [8, 90], [120, 90]]) { c.beginPath(); for (let i = 0; i < 6; i++) { const an = i / 6 * 6.283; c.lineTo(x + Math.cos(an) * 20, y + Math.sin(an) * 20); } c.closePath(); c.stroke(); } });
  K.into(root, () => {
    for (const k of [-1, 1]) for (const zz of [-24, 24]) m3S(K, '#8ab07a', k * 30, -8, zz, [12, 9, 12]);
    moss3M(K, MOSS3G.dome(), moss3Mat({ col: '#ffffff', map: shellTex, rough: 0.6 }), 0, -14, 0, { s: [52, 64, 44], cast: true });
    m3C(K, '#c9b07a', 0, -6, 0, 54, 10, { rz2: 46 });
    for (const [x, y, z] of [[-10, -74, 20], [22, -66, 26]]) m3S(K, MOSS_TEAL, x, y, z, [12, 4, 8], { em: MOSS_TEAL, glow: 1.2 });
    m3S(K, '#8ab07a', -40, -24, 0, [14, 10, 10]);
  });
  K.into(head, () => {
    m3S(K, '#8ab07a', -10, 0, 0, [20, 16, 16]); m3S(K, '#e8e8f0', -16, 12, 10, [7, 4, 4], { cast: false });
    moss3Smile(K, -16, 6, 15, 6);
    closed = m3Dyn(K, {}); K.into(closed, () => { for (const z of [-1, 1]) for (const x of [-6, -22]) moss3M(K, MOSS3G.box(), moss3Mat({ col: M3INK }), x, -4, z * 2 + 14, { s: [10, 2.5, 2] }); });
    specs = m3Dyn(K, {}); K.into(specs, () => { for (const x of [-6, -22]) { moss3M(K, MOSS3G.ring(), moss3Mat({ col: '#3a3350', metal: 0.4 }), x, -4, 15, { s: 7 }); m3S(K, M3INK, x, -4, 14, 2.2, { cast: false }); } });
    moss3M(K, MOSS3G.rbox(), moss3Mat({ col: '#2a3350', tex: 'fabric' }), -14, -18, 0, { s: [34, 10, 26] }); moss3M(K, MOSS3G.rbox(), moss3Mat({ col: '#2a3350', tex: 'fabric' }), -14, -26, 0, { s: [24, 10, 20] });
    m3S(K, '#ffd25a', -14, -22, 11, 3, { em: '#ffd25a', glow: 0.5 });
  });
  return (t) => { const on = F('moss_specs_back'); specs.visible = on; closed.visible = !on; head.position.y = -(30 - (on ? 0 : Math.sin(t * 1.2) * 3)); };
}
// ---------- hazards ----------
function moss3SporeH(K) { const g = m3Dyn(K, {}); K.into(g, () => { m3S(K, '#d86ab0', 0, 0, 0, 15, { lo: true, flat: true, em: '#ff8fd0', glow: 0.6 }); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, b = (i % 3) * 0.9; moss3M(K, MOSS3G.cone(), moss3Mat({ col: '#ffc0e8', emissive: '#ff8fd0', glow: 0.8, pulse: false }), Math.cos(a) * 13 * Math.cos(b), Math.sin(a) * 13, Math.sin(b) * 13, { s: [3, 9, 3], rz: -a - Math.PI / 2 }); } for (const k of [-1, 1]) moss3M(K, MOSS3G.box(), moss3Mat({ col: M3INK }), k * 5, -3, 14, { s: [6, 2, 2], rz: k * 0.4 }); K.glow({ x: 0, y: 0, z: 0, r: 34, col: '#ff8fd0', opacity: 0.45 }); }); return (t) => { g.rotation.z = t * 1.5; const p = 1 + Math.sin(t * 5) * 0.08; g.scale.set(p, 1 / p, 1); }; }
function moss3WispH(K) { const g = m3Dyn(K, {}), tr = []; K.into(g, () => { m3S(K, '#2a1f4c', 0, 0, 0, 17, { lo: true, flat: true, em: '#5a2aa0', glow: 0.4 }); for (const k of [-1, 1]) m3S(K, '#fff4b0', k * 6, -3, 13, [4, 5, 2], { em: '#fff4b0', glow: 2, cast: false }); for (let i = 0; i < 3; i++) tr.push(m3K(m3S(K, '#281854', -i * 10, 8 + i * 4, -6, 13 - i * 3, { mat: moss3Mat({ col: '#3a2470', opacity: 0.5 - i * 0.12 }), cast: false }))); K.glow({ x: 0, y: 0, z: -5, r: 50, col: '#7a3ad0', opacity: 0.5 }); }); return (t, dt, h) => { const f = h.f || 1; tr.forEach((m, i) => { m.position.x = -f * (i + 1) * 10; }); g.rotation.z = Math.sin(t * 6) * 0.2; }; }
function moss3GnatsH(K) { const g = m3Dyn(K, {}), b = []; K.into(g, () => { for (let i = 0; i < 7; i++) b.push(m3K(m3S(K, M3INK, 0, 0, 0, 2.6, { cast: false }))); }); return (t) => b.forEach((m, i) => { m.position.set(Math.sin(t * 7 + i * 2.1) * 14, Math.cos(t * 9 + i * 1.3) * 10, Math.sin(t * 5 + i) * 10); }); }
function moss3SpiderH(K, top) {
  const g = m3Dyn(K, { s: 1.4 }), legs = []; const thread = m3K(moss3M(K, MOSS3G.cyl(), moss3Mat({ col: '#dcdcff', emissive: '#aab4ff', glow: 0.5, pulse: false }), 0, 0, 0, { s: [0.8, 1, 0.8] }));
  K.into(g, () => { m3S(K, '#2a1e40', 0, 2, 0, [12, 11, 10]); m3S(K, '#3a2a58', 0, -8, 3, 7); for (const k of [-1, 1]) { m3S(K, '#ffffff', k * 3, -9, 9, 2.4, { cast: false }); m3S(K, '#ff4a6a', k * 3, -9, 10.5, 1.2, { em: '#ff4a6a', glow: 1.5, cast: false }); for (let i = 0; i < 4; i++) { const l = m3Dyn(K, { x: k * 8, y: 0 }); legs.push([l, k, i]); K.into(l, () => m3C(K, '#1a1428', 0, 0, 0, 1.2, 16, { rz: k * (1.1 + i * 0.3) })); } } });
  return (t, dt, h) => { thread.scale.y = Math.max(1, h.y - top + 400); legs.forEach(([l, k, i]) => { l.rotation.z = Math.sin(t * 6 + i) * 0.15 * k; }); };
}
function moss3GulpH(K) {
  const fish = m3Dyn(K, {}), rip = m3Dyn(K, { y: -114 });
  K.into(fish, () => { m3S(K, '#4a6ab8', 0, 0, 0, [28, 13, 12], { rough: 0.3 }); moss3M(K, MOSS3G.cone(), moss3Mat({ col: '#3a5aa0' }), -30, 0, 0, { s: [12, 16, 4], rz: Math.PI / 2 }); m3S(K, '#7f9ee8', 0, 6, 8, [16, 5, 4], { cast: false }); m3S(K, '#ff8fb8', 26, 3, 0, [6, 4, 6]); moss3Eye(K, 14, -5, 9, 5); });
  K.into(rip, () => { for (let r = 0; r < 3; r++) moss3M(K, MOSS3G.ring(), moss3G('#c8f0ff', 1, { pulse: false }), 0, 0, 0, { s: [12 + r * 10, 12 + r * 10, 4 + r * 2], rx: Math.PI / 2 }); });
  return (t, dt, h) => { fish.visible = h.st === 2; rip.visible = h.st === 1; fish.rotation.z = h.up ? 0.6 : -0.6 + Math.PI * 0; fish.scale.y = h.up ? 1 : -1; rip.position.y = -(486 - h.y); rip.scale.setScalar(1 + ((t * 3) % 1) * 0.3); };
}
function moss3PrickleH(K) {
  const g = m3Dyn(K, {}), feet = [];
  K.into(g, () => { m3S(K, '#6a3a5a', 0, -14, 0, [24, 18, 18]); for (let i = 0; i < 16; i++) { const a = Math.PI * (1.05 + (i % 8) / 7 * 0.9), zz = i < 8 ? 8 : -8; moss3M(K, MOSS3G.cone(), moss3Mat({ col: '#3a1a30' }), Math.cos(a) * 20, -14 + Math.sin(a) * 16, zz, { s: [3.5, 14, 3.5], rz: -a - Math.PI / 2 }); }
    m3S(K, '#c98a7a', 18, -10, 4, [9, 7, 8]); m3S(K, '#3a2030', 26, -8, 6, 2.6, { cast: false }); m3S(K, M3INK, 20, -14, 11, 1.8, { cast: false }); for (const k of [-6, 6]) feet.push(m3K(m3C(K, M3INK, k, -6, 6, 1.6, 6))); });
  return (t, dt, h) => { g.scale.x = h.dir < 0 ? -1 : 1; feet.forEach((f, i) => { f.rotation.z = Math.sin(t * 12 + i * 3) * 0.4; }); };
}
function moss3PendulumH(K, ax, ay, len) {
  const arm = K.group({ x: ax, y: ay, z: 0, dynamic: true });
  K.box({ x: ax, y: ay + 4, z: 0, w: 40, h: 22, d: 30, col: MOSS3C.stoneD, tex: 'stone', r: 3 });
  K.into(arm, () => { for (let i = 0; i < Math.floor(len / 18); i++) moss3M(K, MOSS3G.ring(), moss3Mat({ col: '#8a8aa8', metal: 0.7, rough: 0.35 }), 0, i * 18 + 9, 0, { s: [5, 9, 5], ry: i % 2 ? Math.PI / 2 : 0 }); m3S(K, '#8a86a8', 0, len, 0, 24, { mat: moss3Mat({ col: '#8a86a8', tex: 'stone', rough: 0.8 }) }); m3S(K, '#c8fff0', 0, len, 22, [9, 9, 3], { em: MOSS_TEAL, glow: 1.4 }); K.glow({ x: 0, y: len, z: 26, r: 40, col: MOSS_TEAL, opacity: 0.35 }); });
  return (t, dt, h) => { arm.rotation.z = h.a; };
}
// ---------- pickups ----------
function moss3FireflyPick(K) {
  const g = m3Dyn(K, { s: 1.15 }), wings = [];
  K.into(g, () => { m3S(K, '#f4ff9e', 6, 4, 0, [10, 8.5, 8], { em: '#eaff80', glow: 2.6 }); m3S(K, '#3a3560', -6, -2, 2, 7); moss3Eye(K, -9, -3, 6, 2.6, { spark: false });
    for (const k of [-1, 1]) { const w = m3Dyn(K, { x: 0, y: -10, z: k * 3 }); wings.push(w); K.into(w, () => m3S(K, '#e8f4ff', 0, -4, 0, [5, 11, 1.5], { mat: moss3Mat({ col: '#e8f4ff', opacity: 0.7, emissive: '#cfe8ff', glow: 0.4, pulse: false }), cast: false })); }
    K.glow({ x: 6, y: 4, z: 6, r: 46, col: '#e6ffa0', opacity: 0.6 }); K.glow({ x: 6, y: 4, z: 8, r: 16, col: '#ffffff', opacity: 0.45 }); });
  K.anim((t) => wings.forEach((w, i) => { w.rotation.z = (i ? -1 : 1) * (0.5 + Math.sin(t * 34) * 0.5); }));
}
function moss3BerryPick(K) { for (const [dx, dy] of [[-6, 2], [6, 2], [0, -6]]) m3S(K, '#ff5aa8', dx, dy, 0, 7, { em: '#ff5aa8', glow: 0.9, rough: 0.25 }); m3S(K, '#4fb06a', 6, -14, 0, [8, 3, 4], { rz: 0.5 }); K.glow({ x: 0, y: 0, z: 4, r: 34, col: '#ff78c8', opacity: 0.55 }); }
// moon-stone crate for the Hall of Moons (glyph on the face is the clue)
function moss3StoneBlock(K, cr) {
  K.box({ x: 0, y: 0, w: cr.w, h: cr.h, d: cr.w, col: '#8a86a8', tex: 'stone', tile: 60, r: 6, cast: true });
  const id = cr.id === 'sA' ? 1 : 3;
  K.picture({ x: 0, y: -cr.h / 2, z: cr.w / 2 + 1, w: cr.w - 12, h: cr.h - 12, key: 'mblock' + id, alpha: true, glow: 0.6, draw(c, w, h) { c.strokeStyle = 'rgba(30,24,50,.5)'; c.lineWidth = 3; c.strokeRect(3, 3, w - 6, h - 6); mossGlyph(c, id, w / 2, h / 2, 17, '#c8fff0'); } });
}

// ============================================================
// 3D SCENES
// ============================================================
ISLANDS.moss.env3d = { sky: ['#070a24', '#14204e', '#1f3e66', '#2a5c6c'], ground: '#123038', fog: ['#16324a', 700, 5600], sun: ['#a8d0ff', 0.55, [-0.35, 0.9, 0.45]], hemi: ['#4a5cc0', '#1a4a40', 0.6], env: 0.3, exposure: 1.05, bloom: [0.85, 0.55, 0.62], grade: { sat: 1.32, con: 1.08, vig: 0.45, warm: [0.98, 1.02, 1.04], cool: [0.88, 0.95, 1.12] } };
moss3AssignPlats();

// shared outdoor jungle backdrop: sky, far forest, mid trunks, canopy, mist, fireflies
function moss3Jungle(K, o) {
  const x1 = o.x1 ?? 0, x2 = o.x2, gy = o.gy ?? 460, seed = o.seed || 1;
  moss3Sky(K, { moon: o.moon, stars: o.stars });
  if (o.carpet !== false) moss3Carpet(K, o.sc);
  moss3FarGround(K, x1, x2, gy + 3);
  moss3FarForest(K, x1, x2, gy, { seed, cy: o.farCy ?? -260 });
  // mid layer: trunks with glowing shelf fungi, curtains, background mushrooms
  const nm = Math.round((x2 - x1 + 1400) / 360);
  for (let i = 0; i < nm; i++) {
    const h = (a) => M3.hsh(i * a + seed * 4.1), x = x1 - 700 + (i + h(1) * 0.8) * (x2 - x1 + 1400) / nm, z = -1150 - h(2) * 700;
    if (h(3) > 0.3) moss3Trunk(K, { x, y: gy, z, r: 46 + h(4) * 44, h: 1800 + gy, col: '#2c2648', roots: 4, lichen: 3, shelves: h(5) > 0.4 ? [[-160 - h(6) * 200, 1, 26, MOSS_GLOWS[i % 6]], [-260 - h(7) * 200, -1, 20, MOSS_GLOWS[(i + 2) % 6]]] : [] });
    else moss3Shroom(K, { x, y: gy, z, s: 3.2 + h(8) * 2.2, col: MOSS_GLOWS[i % 6], ha: 0.5 });
    if (h(9) > 0.5) moss3Curtain(K, { x: x - 60, y: (o.canY ?? -40) - 200, z: z + 80, w: 120, len: 260 + h(10) * 200, n: 8, amp: 4 });
  }
  moss3Canopy(K, x1 - 500, x2 + 500, o.canY ?? -40, { seed, z: -380, dz: 500, r: 150 });
  moss3Mist(x1 - 1500, x2 + 1500, gy - 40, 220, -1300, '#4a8ab0', 0.22, 0.7);
  moss3Mist(x1 - 600, x2 + 600, gy - 6, 70, -420, '#7ad8d0', 0.16, 1.2);
  moss3Mist(x1 - 600, x2 + 600, gy + 4, 50, 60, '#9fe8e0', 0.1, 1.6);
  moss3Clumps(K, x1, x2, gy, -640, -80, Math.round((x2 - x1) / 70), seed);
  moss3Flies(x1, x2, gy - 360, gy - 20, Math.round((x2 - x1) / 30), { z1: -500, z2: 120 });
  moss3Flies(x1 - 600, x2 + 600, gy - 600, gy - 60, Math.round((x2 - x1) / 40), { z1: -1800, z2: -700, size: 1.6 });
}
// foreground framing at the bottom edge: dark fern silhouettes + a few glow tips
function moss3Fore(K, x1, x2, gy, seed = 1) {
  for (let x = x1 + 60; x < x2; x += 260 + M3.hsh(x + seed) * 240) {
    const z = 230 + M3.hsh(x * 2 + seed) * 70;
    moss3Fern(K, { x, y: gy + 70, z, s: 1.1 + M3.hsh(x * 3) * 0.5, col: '#0e2a2c', n: 8, amp: 2 });
    if (M3.hsh(x * 5 + seed) > 0.5) moss3Shroom(K, { x: x + 40, y: gy + 64, z: z + 10, s: 0.7, col: MOSS_GLOWS[(x / 260 | 0) % 6], ha: 0.3 });
  }
}

// ---------- Lantern Landing ----------
SCENES.moss_landing.actors[0].model3d = moss3Kitefish;
moss3Scene('moss_landing', {
  key: mossKey, lights: 4,
  build(K) {
    moss3Jungle(K, { sc: this, x2: 1700, moon: [1180, 70, 40], seed: 1 });
    // the set
    moss3Trunk(K, { x: 720, y: 460, z: -330, r: 52, h: 1100, shelves: [[-150, 1, 22, MOSS_TEAL], [-190, 1, 16, MOSS_TEAL], [-300, -1, 20, MOSS_VIO]] });
    moss3Trunk(K, { x: 1320, y: 460, z: -420, r: 74, h: 1100, shelves: [[-120, -1, 26, MOSS_PINK], [-160, -1, 18, MOSS_PINK], [-340, 1, 24, MOSS_TEAL]] });
    moss3Trunk(K, { x: 60, y: 460, z: -560, r: 60, h: 1100, shelves: [[-220, 1, 22, MOSS_BLUE]] });
    // the branch's support: a gnarled stake bound with vine
    K.cyl({ x: 1050, y: 460, z: -10, r: 9, rt: 7, h: 186, col: '#4a3a5a', tex: 'bark', cast: true });
    moss3Vine(K, 1050, 284, 170, 6, { glow: MOSS_LIME });
    // Kitefish mooring: deck, post, rope coil, cargo
    for (let i = 0; i < 7; i++) K.box({ x: 110 + i * 38, y: 466, z: -60, w: 36, h: 10, d: 120, col: MOSS3_PLANK[i % 3], tex: 'planks', tile: 50, r: 2, cast: true });
    moss3Post(K, 375, 466, -20, 110);
    moss3M(K, MOSS3G.ring(), moss3Mat({ col: MOSS3C.rope }), 375, 452, 24, { s: [16, 16, 30], rx: Math.PI / 2 });
    K.rope({ pts: [[375, 380, -20], [320, 410, 0], [262, 398, -30]], r: 2, col: MOSS3C.rope, cast: false });
    moss3Crate(K, 440, 460, -90, 40); moss3Crate(K, 478, 460, -60, 30, '#8a6040'); moss3Crate(K, 446, 420, -90, 28, '#6a4a3a'); K.barrel({ x: 408, y: 460, z: -40, s: 0.8, col: '#7a4a30' });
    moss3Rock(K, { x: 30, y: 460, z: -100, s: 1.4 }); moss3Rock(K, { x: 1150, y: 460, z: -260, s: 0.9, col: '#4a4668' });
    moss3Bells(K, { x: 590, y: 460, z: -150, h: 90, col: MOSS_PINK }); moss3Bells(K, { x: 950, y: 460, z: -220, h: 72, col: MOSS_BLUE }); moss3Bells(K, { x: 1590, y: 460, z: -160, h: 120, col: MOSS_VIO });
    moss3Reeds(K, { x: 820, y: 460, z: -120, n: 6, col: MOSS_TEAL }); moss3Reeds(K, { x: 1200, y: 460, z: -200, n: 5, h: 50, col: MOSS_LIME }); moss3Reeds(K, { x: 300, y: 460, z: -180, n: 4, h: 44, col: MOSS_VIO });
    moss3Shrooms(K, 520, 460, -110, 1.1, MOSS_TEAL); moss3Shrooms(K, 1240, 460, -150, 0.9, MOSS_VIO); moss3Shrooms(K, 1630, 460, -120, 1.0, MOSS_PINK);
    moss3Shroom(K, { x: 880, y: 460, z: -520, s: 2.6, col: MOSS_TEAL }); moss3Shroom(K, { x: 1480, y: 460, z: -600, s: 3.4, col: MOSS_VIO, lean: -0.15 });
    moss3Fern(K, { x: 760, y: 462, z: -200, s: 1.1 }); moss3Fern(K, { x: 1180, y: 462, z: -90, s: 0.9, col: '#2a5a6a' }); moss3Fern(K, { x: 40, y: 462, z: -260, s: 1.2 }); moss3Fern(K, { x: 880, y: 462, z: -60, s: 0.8, col: '#245a50' });
    moss3LampPost(K, 1000, 460, -60, 140);
    moss3Sign(K, 1640, 460, -40, 'Village →');
    moss3EyesBush(K, 1530, 452, -120);
    for (const [x, l] of [[680, 160], [760, 120], [1290, 200], [1370, 140], [1420, 90]]) moss3Vine(K, x, -60, l + 60, -140 - (x % 7) * 10);
    // moonlight through the canopy gap
    moss3Shaft(1100, -60, 470, 120, 260, -300, '#bcd8ff', 0.16, -120); moss3Shaft(1260, -60, 470, 70, 170, -200, '#bcd8ff', 0.12, -90); moss3Shaft(420, -60, 470, 90, 200, -420, '#a8f0e0', 0.1, -60);
    moss3Spot(560, 400, 40, MOSS_TEAL, 1.1, 300); moss3Spot(1260, 400, -60, MOSS_VIO, 1.1, 300); moss3Spot(1630, 400, 0, MOSS_PINK, 1.1, 300); moss3Spot(230, 380, 60, '#ffc870', 1.0, 320, { g: 0 });
    // front framing (bottom edge only), the big fern that hides the secret
    moss3Fern(K, { x: 1450, y: 474, z: 120, s: 1.5, col: '#163a3a', n: 10 });
    moss3Fore(K, 0, 1700, 460, 1);
  },
});

// ---------- Hollowbough Village (vertical treetop town) ----------
moss3Scene('moss_village', {
  key: () => mossKey() + F('moss_thorns'), lights: 5,
  build(K) {
    moss3Jungle(K, { sc: this, x2: 1800, gy: 1320, moon: [1500, -60, 46], seed: 2, canY: -120, farCy: -500 });
    moss3Canopy(K, -300, 2100, 520, { seed: 9, z: -900, dz: 400, r: 170, gap: 320 });
    // the two great village trees, carved with little round windows
    moss3Trunk(K, { x: 410, y: 1320, z: -300, r: 92, h: 1700, shelves: [[-360, 1, 28, MOSS_TEAL], [-760, -1, 24, MOSS_VIO], [-1060, 1, 22, MOSS_PINK]], lichen: 9 });
    moss3Trunk(K, { x: 1270, y: 1320, z: -320, r: 104, h: 1700, shelves: [[-300, -1, 30, MOSS_BLUE], [-860, 1, 24, MOSS_TEAL], [-1180, -1, 20, MOSS_LIME]], lichen: 9 });
    for (const [x, y] of [[392, 820], [430, 560], [1250, 1060], [1300, 420], [1236, 150]]) { const tz = x < 800 ? -300 + 96 : -320 + 106; moss3M(K, MOSS3G.ring(), moss3Mat({ col: '#4a3020' }), x, y, tz, { s: 14 }); moss3M(K, MOSS3G.disc(), moss3G('#ffd98a', 1.5), x, y, tz + 1, { s: 12, rx: -Math.PI / 2 }); moss3Halo(x, y, tz + 10, 40, '#ffc870', 0.4); }
    // great limbs reaching out under the decks
    for (const [x0, y0, x1, y1, wd] of [[440, 1150, 760, 1140, 26], [1240, 840, 980, 905, 22], [1260, 560, 1340, 545, 20], [420, 300, 640, 285, 22], [1300, 300, 1150, 270, 18], [380, 1180, 180, 1160, 22]]) {
      const len = Math.hypot(x1 - x0, y1 - y0); moss3M(K, MOSS3G.cyl(), moss3Mat({ col: MOSS3C.bark, tex: 'bark' }), x0, y0, -150, { s: [wd * 0.7, len, wd * 0.7], rz: -Math.atan2(x1 - x0, -(y1 - y0)), cast: true });
      moss3Curtain(K, { x: (x0 + x1) / 2 - 30, y: (y0 + y1) / 2 + 10, z: -130, w: 60, len: 60, n: 5 }); }
    // ground floor: Bodie's family hut, mailbox, well, signs, plants
    moss3Hut(K, { x: 660, y: 1320, w: 200, h: 140, col: '#6a5a8a', roof: '#2f7a5e', wins: [700], doorX: 800, z: -210 });
    K.cyl({ x: 883, y: 1320, z: -80, r: 3, h: 34, col: '#5a3e2c' }); K.box({ x: 883, y: 1286, z: -80, w: 26, h: 16, d: 18, col: '#4a8ad8', r: 5 }); K.box({ x: 896, y: 1290, z: -76, w: 2, h: 12, d: 2, col: '#e8524a' });
    K.cyl({ x: 995, y: 1320, z: -120, r: 40, h: 48, col: '#7d7a9c', tex: 'stone', tile: 50, seg: 16, cast: true }); moss3M(K, MOSS3G.disc(), moss3Mat({ col: '#0a1a2e', rough: 0.1 }), 995, 1274, -120, { s: 34, rx: Math.PI }); for (const k of [-1, 1]) K.box({ x: 995 + k * 34, y: 1272, z: -120, w: 7, h: 64, d: 7, col: '#5a3e2c' }); K.roof({ x: 995, y: 1208, z: -120, w: 90, h: 30, d: 70, col: '#4a8a3a' }); K.rope({ pts: [[995, 1212, -120], [995, 1236, -120]], r: 1, col: MOSS3C.rope }); K.box({ x: 995, y: 1252, z: -120, w: 16, h: 14, d: 14, col: '#8a6040', r: 3 });
    moss3Sign(K, 1660, 1320, -40, 'Crossroads →'); moss3Sign(K, 196, 1320, -40, '← Landing');   // 196: clear of the arrival spot at x 60
    moss3Shrooms(K, 260, 1320, -120, 1.2, MOSS_TEAL); moss3Shrooms(K, 1100, 1320, -110, 1, MOSS_PINK); moss3Shrooms(K, 1600, 1320, -140, 0.9, MOSS_VIO);
    moss3Bells(K, { x: 560, y: 1320, z: -60, h: 100, col: MOSS_BLUE }); moss3Bells(K, { x: 1520, y: 1320, z: -100, h: 80, col: MOSS_PINK }); moss3Reeds(K, { x: 1050, y: 1320, z: -40, n: 5, col: MOSS_TEAL }); moss3Reeds(K, { x: 190, y: 1320, z: -80, n: 4, h: 50, col: MOSS_LIME });
    moss3Fern(K, { x: 900, y: 1322, z: -60, s: 1.2 }); moss3Fern(K, { x: 1560, y: 1322, z: -40, s: 1 }); moss3Fern(K, { x: 40, y: 1322, z: -160, s: 1.1 }); moss3Rock(K, { x: 1180, y: 1320, z: -60 });
    // deck 1: Bramblebuns' Bistro, cauldron on a fire, barrel, menu board
    moss3Hut(K, { x: 330, y: 1100, w: 230, h: 150, col: '#c98a5a', roof: '#4a8a3a', wins: [370, 520], doorX: 450, label: 'Bramblebuns’ Bistro', z: -150 });
    K.box({ x: 514, y: 960, z: -170, w: 18, h: 70, d: 18, col: '#5a5a72', tex: 'brick', tile: 40 });
    K.motes({ x1: 500, x2: 530, y1: 820, y2: 950, z1: -175, z2: -165, n: 14, kind: 'rise', col: '#9aa8c8', size: 16, add: false, opacity: 0.35 });
    for (const k of [-1, 1]) K.cyl({ x: 605 + k * 14, y: 1100, z: -30, r: 2, h: 70, col: '#3a3350', rz: -k * 0.2 });
    K.lathe({ x: 605, y: 1052, z: -30, pts: [[0, 40], [18, 38], [24, 20], [22, 0], [19, 0]], col: '#4a4a62', metal: 0.5, rough: 0.4 }); moss3M(K, MOSS3G.disc(), moss3G('#c98a3a', 0.8, { pulse: false }), 605, 1054, -30, { s: 18, rx: Math.PI });
    K.motes({ x1: 595, x2: 615, y1: 990, y2: 1050, z1: -35, z2: -25, n: 10, kind: 'rise', col: '#dfe6ff', size: 12, add: false, opacity: 0.4 });
    moss3M(K, MOSS3G.cone(), moss3G('#ff8a3a', 2.6), 605, 1098, -30, { s: [12, 22, 12] }); moss3M(K, MOSS3G.cone(), moss3G('#ffd25a', 3), 605, 1098, -26, { s: [6, 14, 6] });
    moss3Halo(605, 1090, -10, 50, '#ff9a4a', 0.6, { g: 0 }); moss3Spot(605, 1080, 30, '#ff9a4a', 1.6, 320, { fl: 1, g: 0 });
    K.barrel({ x: 665, y: 1100, z: -40, s: 0.8, col: '#7a4a30' });
    K.box({ x: 313, y: 1098, z: -50, w: 28, h: 46, d: 6, col: '#3a3350', r: 2 }); K.picture({ x: 313, y: 1074, z: -46.5, w: 24, h: 40, key: 'soup', alpha: true, draw(c, w, h) { c.fillStyle = '#efe6cc'; c.font = '800 7px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('SOUP', w / 2, 10); c.fillText('~~~', w / 2, 22); c.fillText('~~', w / 2, 32); } });
    // deck 2: Nettle's hut, laundry line, flower pots
    moss3Hut(K, { x: 1250, y: 780, w: 180, h: 130, col: '#5a7a9a', roof: '#7a4a8a', wins: [1290], doorX: 1380, z: -150 });
    K.rope({ pts: [[1140, 700, -90], [1190, 716, -90], [1245, 700, -90]], r: 1.2, col: MOSS3C.rope }); for (const [x, col, wd] of [[1158, '#ff8fb8', 16], [1182, '#62c6c9', 20], [1212, '#ffd25a', 14], [1232, '#9b7bff', 10]]) K.box({ x, y: 732 + Math.sin((x - 1140) / 105 * Math.PI) * 10, z: -90, w: wd, h: 22, d: 2, col, tex: 'fabric', r: 0.8 });
    K.cyl({ x: 1140, y: 780, z: -90, r: 3, h: 84, col: '#5a3e2c' });
    for (const [x, col] of [[1150, '#ff8fb8'], [1176, '#9b7bff']]) { K.lathe({ x, y: 766, z: -40, pts: [[0, -14], [8, -14], [9, 0], [7, 0]], col: '#b0594a' }); for (let k = 0; k < 3; k++) m3S(K, col, x - 5 + k * 5, 760 - (k % 2) * 4, -40, 3.5, { em: col, glow: 0.8 }); }
    // deck 3: lookout with a brass telescope on a tripod, and a pennant
    for (const k of [-1, 0, 1]) K.cyl({ x: 1205 + k * 8, y: 520, z: -40 + Math.abs(k) * 6, r: 2, h: 54, col: '#5a4a3a', rz: -k * 0.28 });
    const tel = K.group({ x: 1205, y: 470, z: -40, rz: -0.55 }); K.into(tel, () => { K.cyl({ x: 0, y: 20, r: 7, rt: 8, h: 64, col: '#c9a24a', metal: 0.85, rough: 0.3 }); K.cyl({ x: 0, y: -40, r: 10, h: 12, col: '#a07a2a', metal: 0.8, rough: 0.3 }); });
    K.flag({ x: 1290, y: 520, z: -60, h: 80, w: 30, fh: 16, col: '#e8524a' });
    // the top: the Lantern Workshop, jars, rope-bridge posts, the Moonwatch sign
    moss3Hut(K, { x: 260, y: 240, w: 250, h: 170, col: '#8a6a9a', roof: '#24305e', wins: [310, 470], doorX: 400, label: 'Lantern Workshop', doorCol: '#3a4a7a', z: -150 });
    for (const [x, col] of [[200, '#62c6c9'], [540, '#ffd25a'], [600, '#ff8fb8']]) { moss3M(K, MOSS3G.cyl(), moss3Mat({ col: '#cfe8ff', opacity: 0.4, rough: 0.1 }), x, 240, -40, { s: [8, 28, 8] }); m3S(K, col, x, 222, -40, 5, { em: col, glow: 2.4 }); K.cyl({ x, y: 212, z: -40, r: 9, h: 6, col: '#c98a5a' }); moss3Halo(x, 222, -30, 26, col, 0.5); }
    for (const x of [640, 1000]) moss3Post(K, x, 250, -46, 64, 6);
    moss3Sign(K, 1150, 240, -40, 'Moonwatch ↑', { postH: 70 });
    // the way up to Moonwatch, open once the thorns are gone
    const climb = K.group({ x: 1110, y: 240, z: -30, when: () => F('moss_thorns'), dynamic: true }); K.into(climb, () => { for (const k of [-1, 1]) K.cyl({ x: k * 30, y: 0, r: 5, h: 220, col: '#6a4a32', tex: 'bark' }); for (let y = 0; y < 220; y += 26) K.cyl({ x: -30, y: -y - 10, r: 2.4, h: 60, col: '#a07a50', rz: Math.PI / 2 }); }); M3.bake(climb);
    moss3Thorns(K, 965, 252, () => !F('moss_thorns'));
    // paper lantern strings across the gap
    for (const [y, sag, n] of [[960, 60, 7], [640, 50, 6], [380, 40, 6]]) moss3LanternString(K, 470, y, 1200, y, sag, -70, n, ['#ff8fb8', '#ffd25a', '#62c6c9', '#9b7bff']);
    for (const [y] of [[1010], [690], [420]]) moss3Spot(835, y, 20, '#ffd8a8', 1.0, 360, { g: 0 });
    for (const [x, y, l] of [[700, 540, 120], [1500, 820, 140], [250, 1140, 100], [560, -40, 160], [880, -40, 200], [1620, -40, 140]]) moss3Vine(K, x, y, l, -100 - (x % 5) * 20);
    moss3Shaft(980, -100, 1320, 120, 320, -380, '#bcd8ff', 0.12, -160); moss3Shaft(700, -100, 900, 80, 200, -500, '#a8f0e0', 0.08, -80);
    moss3Mist(-600, 2400, 900, 200, -700, '#4a8ab0', 0.14, 0.6);
    moss3Flies(0, 1800, 0, 1300, 50, { z1: -400, z2: 100 });
    // the canopy clump in front, hiding the secret branch
    for (const [x, y, r] of [[40, 70, 70], [110, 40, 80], [190, 90, 70], [250, 30, 60], [10, 150, 60], [140, 140, 66]]) moss3M(K, MOSS3G.sph(), moss3Mat({ col: '#0c2a2a', tex: 'leaves', rough: 0.9 }), x, y, 150, { s: [r, r * 0.8, r * 0.7] });
    moss3Fore(K, 0, 1800, 1320, 2);
  },
});

// ---------- Lantern Workshop (interior) ----------
moss3Scene('moss_workshop', {
  key: mossKey, lights: 4, floorZ: [-260, 140],
  env: { sky: ['#0b0818', '#1a1428'], fog: ['#1a1428', 1400, 4000], sun: ['#9fc4ff', 0.25, [0.4, 0.6, 0.7]], hemi: ['#6a5a9a', '#3a2418', 0.55], bloom: [0.7, 0.5, 0.66], exposure: 1.1, grade: { warm: [1.06, 1.0, 0.94] } },
  build(K) {
    const Z = -262, wallCols = ['#4a3a5a', '#52416a', '#47385a'];
    K.sky(['#0b0818', '#1a1428']);
    for (let x = -100, i = 0; x < 1060; x += 32, i++) K.box({ x: x + 16, y: 470, z: Z, w: 31, h: 520, d: 14, col: wallCols[i % 3], tex: 'planks', tile: 130 });
    K.box({ x: 480, y: 462, z: Z + 10, w: 1200, h: 122, d: 10, col: '#3a2c48', tex: 'planks', tile: 60 });
    for (let x = 10; x < 960; x += 90) K.box({ x: x + 39, y: 450, z: Z + 16, w: 74, h: 92, d: 3, col: '#45355a', r: 2 });
    K.box({ x: 480, y: 344, z: Z + 18, w: 1200, h: 10, d: 12, col: '#6a4a5a', r: 2 });
    for (const x of [120, 420, 700]) K.box({ x, y: 40, z: -60, w: 28, h: 40, d: 420, col: '#5a3e4a', tex: 'planks', cast: true });
    K.box({ x: 480, y: 30, z: Z + 30, w: 1200, h: 20, d: 30, col: '#5a3e4a', tex: 'planks' });
    for (const k of [-1, 1]) { const m = K.box({ x: k < 0 ? -40 : 1000, y: 470, z: -60, w: 30, h: 520, d: 420, col: '#3a2c48', tex: 'planks', tile: 60 }); m.rotation.y = k * 0.35; }
    // door with its arch
    K.box({ x: 104, y: 460, z: Z + 20, w: 60, h: 100, d: 8, col: '#3a4a7a', tex: 'planks', tile: 40, r: 3 }); moss3M(K, M3.geo('m3archW', () => new THREE.TorusGeometry(34, 5, 8, 16, Math.PI)), moss3Mat({ col: '#6a4a3a' }), 104, 388, Z + 24, {}); for (const k of [-1, 1]) K.box({ x: 104 + k * 34, y: 460, z: Z + 24, w: 10, h: 72, d: 10, col: '#6a4a3a' });
    // round window: the summit at night
    moss3M(K, MOSS3G.ring(), moss3Mat({ col: '#6a5040', tex: 'planks' }), 780, 170, Z + 16, { s: [100, 100, 60] });
    K.picture({ x: 780, y: 170, z: Z + 10, w: 190, h: 190, key: 'wsWin' + mossLit(), basic: true, draw(c, w, h) { const L = mossLit(); c.fillStyle = vgrad(c, 0, h, L ? ['#1d2466', '#3c62a0'] : ['#05071a', '#16243e']); c.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,255,255,${0.3 + 0.5 * hash(i + 5)})`; c.fillRect(hash(i) * w, hash(i + 4) * h * 0.5, 1.5, 1.5); } c.fillStyle = '#fbf3d2'; c.beginPath(); c.arc(36, 40, 12, 0, 7); c.fill(); c.fillStyle = L ? '#28306e' : '#0d1330'; c.beginPath(); c.moveTo(0, h); c.lineTo(85, 70); c.lineTo(115, 50); c.lineTo(175, 130); c.lineTo(w, h); c.fill(); c.fillStyle = L ? 'rgba(255,240,190,.9)' : 'rgba(255,240,190,.25)'; c.beginPath(); c.arc(112, 44, 8, 0, 7); c.fill(); c.fillStyle = L ? '#123a4a' : '#061420'; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(i * 24, h - 10 - hash(i) * 14, 16 + hash(i + 3) * 8, 0, 7); c.fill(); } } });
    for (const r of [0, Math.PI / 2]) K.box({ x: 780, y: 258, z: Z + 18, w: 6, h: 176, d: 6, col: '#6a5040', rz: r }).position.y = -170;
    K.box({ x: 780, y: 280, z: Z + 30, w: 210, h: 12, d: 30, col: '#7a5a42', tex: 'planks', r: 3 });
    K.cyl({ x: 711, y: 268, z: Z + 30, r: 5, h: 20, col: '#efe6cc' }); moss3M(K, MOSS3G.cone(), moss3G('#ffd25a', 2.5, { pulse: false }), 711, 248, Z + 30, { s: [3, 8, 3] }); K.glow({ x: 711, y: 244, z: Z + 40, r: 24, col: '#ffc870', opacity: 0.6 });
    K.lathe({ x: 847, y: 268, z: Z + 30, pts: [[0, -22], [11, -22], [10, 0], [8, 0]], col: '#b0594a' }); for (let k = 0; k < 4; k++) moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: '#3f8a5a', flat: true }), 847 + (k - 1.5) * 8, 236, Z + 30, { s: [5, 14, 5], rz: (k - 1.5) * 0.5 });
    moss3Shaft(780, 120, 470, 150, 280, -150, '#bcd0ff', mossLit() ? 0.16 : 0.1, -200);
    K.motes({ x1: 520, x2: 800, y1: 200, y2: 460, z1: -200, z2: 0, n: 30, col: '#e8f0ff', size: 4 });
    // Wick's star chart (the actor's reading spot), sketches and notes
    K.box({ x: 515, y: 194, z: Z + 18, w: 176, h: 126, d: 3, col: '#c9b890' });
    K.picture({ x: 515, y: 130, z: Z + 20.5, w: 170, h: 120, key: 'starchart', draw(c, w, h) { c.fillStyle = '#efe6cc'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(34,28,53,.25)'; c.lineWidth = 1; c.beginPath(); c.arc(w / 2, h / 2, 50, 0, 7); c.stroke(); c.beginPath(); c.arc(w / 2, h / 2, 30, 0, 7); c.stroke(); c.strokeStyle = 'rgba(34,28,53,.6)'; c.lineWidth = 1.5; c.beginPath(); const S = [[20, 100], [60, 50], [110, 70], [150, 30]]; S.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.fillStyle = INK; for (const [x, y] of [...S, [40, 30], [130, 110]]) { star(c, x, y, 5, 2); c.fill(); } c.fillStyle = '#e8524a'; for (const [x, y] of [[6, 6], [164, 6]]) { c.beginPath(); c.arc(x, y, 3.5, 0, 7); c.fill(); } } });
    for (const [x, y, w, h, r, col] of [[382, 133, 60, 74, 0.08, '#e8dcc0'], [644, 140, 52, 60, -0.06, '#dfe8f0'], [392, 203, 44, 34, -0.1, '#f0e0a0']]) K.picture({ x, y, z: Z + 20, w, h, rz: -r, key: 'note' + x, draw(c, ww, hh) { c.fillStyle = col; c.fillRect(0, 0, ww, hh); c.strokeStyle = 'rgba(40,40,90,.45)'; c.lineWidth = 1; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(6, 10 + k * 8); c.lineTo(ww - 8 - hash(k + x) * 10, 10 + k * 8); c.stroke(); } if (ww > 50) { c.strokeStyle = 'rgba(40,40,120,.6)'; c.beginPath(); c.moveTo(ww / 2 - 10, hh / 2 + 6); c.lineTo(ww / 2 - 12, hh / 2 + 24); c.lineTo(ww / 2 + 12, hh / 2 + 24); c.lineTo(ww / 2 + 10, hh / 2 + 6); c.closePath(); c.stroke(); } } });
    // workbench with vise, tools, glass panes, paint pots, and the lantern under repair
    K.box({ x: 601, y: 380, z: -150, w: 270, h: 24, d: 90, col: '#8a5a3a', tex: 'planks', tile: 60, r: 3, cast: true });
    for (const x of [486, 716]) for (const z of [-185, -115]) K.box({ x, y: 460, z, w: 14, h: 80, d: 14, col: '#6a4028', tex: 'planks' });
    K.box({ x: 601, y: 428, z: -150, w: 216, h: 8, d: 70, col: '#6a4028' });
    K.box({ x: 483, y: 356, z: -150, w: 26, h: 18, d: 30, col: '#7a8098', metal: 0.6, rough: 0.4 });
    for (let i = 0; i < 4; i++) { const col = ['#62c6c9', '#ffd25a', '#ff8fb8', '#9b7bff'][i]; K.lathe({ x: 640 + i * 20, y: 356, z: -130, pts: [[0, -22 - (i % 2) * 6], [7, -22 - (i % 2) * 6], [7, 0], [0, 0]], col, rough: 0.4 }); }
    for (let i = 0; i < 3; i++) moss3M(K, MOSS3G.box(), moss3Mat({ col: '#cfeaff', opacity: 0.35, rough: 0.05, metal: 0.2 }), 726 - i * 6, 334, -170 + i * 6, { s: [20, 44, 2], rz: 0.12 + i * 0.05 });
    moss3MoonLantern(K, 560, 290, -150, 0.6, () => (mossLit() ? 'lit' : 'glass'));
    // shelf of pickle jars (the shelves themselves are platforms)
    for (let i = 0; i < 4; i++) { moss3M(K, MOSS3G.cyl(), moss3Mat({ col: '#cfe8ff', opacity: 0.35, rough: 0.1 }), 240 + i * 30, 298, -36, { s: [10, 38, 10] }); K.cyl({ x: 240 + i * 30, y: 262, z: -36, r: 10, h: 6, col: '#c98a5a' }); m3S(K, '#88aa40', 240 + i * 30, 280, -36, [8, 10, 8], { mat: moss3Mat({ col: '#88aa40', emissive: '#e6ff96', glow: 0.5 }) }); }
    // cabinet of curiosities
    K.box({ x: 178, y: 460, z: -200, w: 56, h: 248, d: 50, col: '#5a3e4a', tex: 'planks', r: 3, cast: true });
    for (let k = 0; k < 4; k++) { K.box({ x: 178, y: 270 + k * 58, z: -172, w: 44, h: 50, d: 4, col: '#2a1e30' }); for (let j = 0; j < 3; j++) K.box({ x: 164 + j * 14, y: 270 + k * 58, z: -168, w: 10, h: 18 + (j % 2) * 8, d: 8, col: ['#c9a24a', '#62c6c9', '#e8524a', '#9b7bff', '#efe6cc'][(k + j * 2) % 5], r: 2 }); }
    // iron stove, fire, kettle and steam
    K.box({ x: 400, y: 460, z: -170, w: 60, h: 56, d: 50, col: '#3a3a52', metal: 0.5, rough: 0.5, r: 5, cast: true }); K.box({ x: 400, y: 446, z: -144, w: 36, h: 22, d: 2, col: '#1a1420' });
    moss3M(K, MOSS3G.cone(), moss3G('#ff7a3a', 2.6), 400, 446, -142, { s: [9, 16, 4] }); moss3Halo(400, 436, -130, 40, '#ff8a3a', 0.6, { g: 0 }); moss3Spot(400, 420, -100, '#ff8a3a', 1.4, 300, { fl: 1, g: 0 });
    K.cyl({ x: 400, y: 404, z: -170, r: 6, h: 404, col: '#3a3a52', metal: 0.5 });
    K.lathe({ x: 400, y: 404, z: -160, pts: [[0, -32], [10, -30], [20, -20], [20, -4], [16, 0], [0, 0]], col: '#5a5a7a', metal: 0.6, rough: 0.35 });
    K.motes({ x1: 425, x2: 445, y1: 320, y2: 380, z1: -165, z2: -155, n: 10, kind: 'rise', col: '#e6ebff', size: 12, add: false, opacity: 0.45 });
    // hammock with a blanket, braided rug
    K.rope({ pts: [[860, 300, -180], [880, 350, -170], [905, 370, -165], [930, 350, -170], [950, 300, -180]], r: 5, col: MOSS3C.rope });
    m3S(K, '#3a6aa0', 905, 352, -168, [36, 10, 18], { mat: moss3Mat({ col: '#3a6aa0', tex: 'fabric' }) });
    for (let k = 0; k < 4; k++) moss3M(K, MOSS3G.cyl(), moss3Mat({ col: ['#b04a5a', '#e8a04a', '#4a8ab0', '#b04a5a'][k], tex: 'fabric' }), 650, 459.5 - k * 0.6, -60, { s: [120 - k * 24, 1.2, 70 - k * 14] });
    // hanging tools and the oil lamp over the bench
    for (let i = 0; i < 3; i++) { K.rope({ pts: [[250 + i * 34, 30, -120], [250 + i * 34, 96, -120]], r: 0.8, col: '#1a1428' }); K.box({ x: 250 + i * 34, y: 126, z: -120, w: 12, h: 30, d: 6, col: ['#c9a24a', '#9aa6bc', '#8a5a3a'][i], metal: 0.5, r: 2 }); }
    K.rope({ pts: [[640, 30, -100], [640, 84, -100]], r: 1, col: '#1a1428' });
    K.lathe({ x: 640, y: 112, z: -100, pts: [[0, 28], [16, 26], [10, 8], [8, 0], [0, 0]], col: '#ffe7a0', glow: 1.8, rough: 0.3 }); K.cone({ x: 640, y: 86, z: -100, r: 18, h: 12, col: '#c9a24a', metal: 0.7, rough: 0.3 });
    moss3Halo(640, 100, -80, 140, '#ffc070', 0.45, { g: 0 }); moss3Spot(640, 110, -40, '#ffc880', 2.0, 620, { fl: 1, g: 0 }); moss3Spot(780, 200, -100, '#9fb8ff', 0.8, 500, { g: 0 });
    // a paper lantern by the door: the corner where the player comes in had no light at all and they arrived as a dark shape
    K.cyl({ x: 96, y: 222, z: -90, r: 0.9, h: 200, col: '#3a2a20' }); moss3PaperLantern(K, 96, 236, -90, '#ffc870'); moss3Halo(96, 236, -80, 44, '#ffc870', 0.3, { g: 0 }); moss3Spot(170, 350, 60, '#ffc890', 1.1, 320, { g: 0 });
    moss3Clumps(K, 0, 960, 460, -240, -200, 6, 3);
  },
});

// ---------- Glowpath Crossroads ----------
mossActor('moss_crossroads', 'Grandmother Gnarl').model3d = moss3Gnarl;
mossActor('moss_crossroads', 'Sir Trundle').model3d = moss3Back((K) => moss3Snail(K));
mossActor('moss_crossroads', 'Signpost').model3d = moss3Signpost;
moss3Scene('moss_crossroads', {
  key: mossKey, lights: 5,
  build(K) {
    moss3Jungle(K, { sc: this, x2: 2200, moon: [900, 60, 36], seed: 3 });
    moss3Trunk(K, { x: 230, y: 460, z: -360, r: 62, h: 1100, shelves: [[-160, 1, 22, MOSS_VIO], [-260, -1, 18, MOSS_TEAL]] });
    moss3Trunk(K, { x: 1500, y: 460, z: -430, r: 58, h: 1100, shelves: [[-200, -1, 22, MOSS_PINK]] });
    moss3Trunk(K, { x: 2080, y: 460, z: -380, r: 70, h: 1100, shelves: [[-140, 1, 24, MOSS_BLUE], [-180, 1, 16, MOSS_BLUE]] });
    // glowing stepping-stone path
    for (let x = 20; x < 2200; x += 64) { const sx = x + M3.hsh(x) * 20; moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: '#5a5880', emissive: '#5ee6d0', glow: 0.25, flat: true }), sx, 458, 40 + M3.hsh(x * 2) * 30, { s: [18 + M3.hsh(x + 1) * 8, 4, 12] }); }
    // the giant mushroom arch to Bouncecap Garden
    for (const k of [-1, 1]) { const pts = []; for (let i = 0; i <= 8; i++) { const u = i / 8; pts.push([480 + k * (52 - Math.sin(u * Math.PI) * 6 - u * 18), 460 - u * 190, -40]); } K.rope({ pts, r: 13, col: '#d6cce6', seg: 16, cast: true });
      moss3Shroom(K, { x: 480 + k * 78, y: 462, z: -10, s: 0.75, col: k > 0 ? MOSS_VIO : MOSS_PINK }); }
    moss3M(K, MOSS3G.dome(), moss3Mat({ col: '#d84aa0', emissive: MOSS_PINK, glow: 0.6, rough: 0.5 }), 480, 272, -40, { s: [120, 70, 70], cast: true });
    moss3M(K, MOSS3G.disc(), moss3G(MOSS_PINK, 2.2), 480, 270, -40, { s: [116, 1, 66] });
    for (const [x, y, r] of [[430, 228, 9], [468, 210, 10], [520, 218, 8], [548, 246, 7], [450, 248, 6]]) m3S(K, '#ffffff', x, y, -40 + 50, [r, r * 0.5, r], { em: '#ffe0f4', glow: 1.2 });
    moss3Curtain(K, { x: 400, y: 272, z: 10, w: 160, len: 40, n: 10, col: '#c06aa8', tip: MOSS_PINK, amp: 3 });
    moss3Board(K, { x: 480, y: 222, z: 32, w: 190, h: 28, text: 'Bouncecap Garden' });
    moss3Halo(480, 380, -60, 120, MOSS_PINK, 0.35); moss3Spot(480, 330, 30, MOSS_PINK, 1.4, 360);
    // the cave mouth to Webhollow
    for (let i = 0; i < 16; i++) { const a = Math.PI * (1.02 + i / 15 * 0.96); moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: i % 2 ? '#4a4668' : '#5a5678', tex: 'stone', flat: true }), 1770 + Math.cos(a) * 124, 462 + Math.sin(a) * 206, -60, { s: [34, 28, 50], rz: a, cast: true }); }
    for (let i = 0; i < 9; i++) { const a = Math.PI * (1.1 + i / 8 * 0.8); moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: MOSS3C.moss, tex: 'grass', flat: true }), 1770 + Math.cos(a) * 128, 450 + Math.sin(a) * 214, -30, { s: [24, 8, 30] }); }
    // the dark of the cave: cut to the shape of the arch (it was a 230 x 200 box, whose top corners stuck out past the stones)
    { const pts = [[1770 - 122, 462]]; for (let i = 0; i <= 20; i++) { const a = Math.PI * (1 + i / 20); pts.push([1770 + Math.cos(a) * 122, 462 + Math.sin(a) * 204]); } pts.push([1770 + 122, 462]); K.extrude({ pts, d: 6, z: -92, col: '#06040e', cast: false }); }
    for (let i = 0; i < 5; i++) moss3M(K, MOSS3G.cone(), moss3Mat({ col: '#5a5478', tex: 'stone', flat: true }), 1714 + i * 26, 268 + Math.abs(i - 2) * 4, -50, { s: [8, 20 + M3.hsh(i) * 12, 8], rx: Math.PI });
    moss3Curtain(K, { x: 1700, y: 270, z: -40, w: 140, len: 50, n: 8, col: '#9aa8d8', tip: '#c8b8ff' });
    moss3Halo(1770, 400, -90, 90, '#6e5ac8', 0.45);
    // Webhollow's name hangs over the cave mouth. (On its post at z +10 it stood across the walking lane, at chest height.)
    moss3Board(K, { x: 1770, y: 252, z: -6, w: 130, h: 30, text: 'Webhollow', col: '#7c6ea4' }); moss3Sign(K, 1960, 460, -40, 'Pond →');
    // (the Signpost is built by its actor: see moss3Signpost)
    moss3Bells(K, { x: 620, y: 460, z: -100, h: 80, col: MOSS_VIO }); moss3Bells(K, { x: 1360, y: 460, z: -160, h: 100, col: MOSS_PINK }); moss3Bells(K, { x: 2140, y: 460, z: -120, h: 90, col: MOSS_BLUE });
    moss3Reeds(K, { x: 860, y: 460, z: -110, n: 6, col: MOSS_TEAL }); moss3Reeds(K, { x: 1600, y: 460, z: -90, n: 4, h: 45, col: MOSS_LIME }); moss3Reeds(K, { x: 300, y: 460, z: -80, n: 5, h: 55, col: MOSS_VIO });
    moss3Shrooms(K, 660, 460, -150, 1.0, MOSS_VIO); moss3Shrooms(K, 1290, 460, -220, 0.8, MOSS_TEAL); moss3Shrooms(K, 1950, 460, -120, 1.1, MOSS_PINK);
    moss3Shroom(K, { x: 960, y: 460, z: -600, s: 3, col: MOSS_BLUE }); moss3Shroom(K, { x: 1900, y: 460, z: -640, s: 3.6, col: MOSS_TEAL, lean: 0.12 });
    moss3Fern(K, { x: 330, y: 462, z: -60 }); moss3Fern(K, { x: 1580, y: 462, z: -60, s: 1.1 }); moss3Fern(K, { x: 980, y: 462, z: -260, s: 0.9 }); moss3Fern(K, { x: 40, y: 462, z: -120, s: 1.1 });
    moss3Rock(K, { x: 900, y: 460, z: -80, s: 1.2 }); moss3Rock(K, { x: 1420, y: 460, z: -60, s: 0.9, col: '#4a4668' });
    moss3LampPost(K, 1060, 460, -30, 120);
    for (const [x, l] of [[200, 140], [280, 90], [1470, 170], [2050, 120], [2130, 200]]) moss3Vine(K, x, -60, l + 60, -120 - (x % 7) * 12);
    moss3Shaft(1150, -60, 470, 130, 300, -300, '#bcd8ff', 0.16, -100); moss3Shaft(700, -60, 470, 60, 160, -260, '#a8f0e0', 0.1, -60);
    moss3Spot(660, 400, -40, MOSS_VIO, 1.0, 280); moss3Spot(1290, 400, -80, MOSS_TEAL, 1.0, 280); moss3Spot(1950, 400, -40, MOSS_PINK, 1.0, 280); moss3Spot(1120, 170, 120, '#ffd8a0', 1.4, 340, { g: 0 });
    moss3Fore(K, 0, 2200, 460, 3);
  },
});

// ---------- Bouncecap Garden (vertical) ----------
mossActor('moss_garden', 'Pillowpuff').model3d = moss3Back((K) => moss3Pillowpuff(K));
mossActor('moss_garden', 'Garden Gate').model3d = (K) => {
  for (const k of [-1, 1]) K.cyl({ x: k * 36, y: 0, r: 6, h: 80, col: '#d6cce6' });
  moss3M(K, M3.geo('m3gate', () => new THREE.TorusGeometry(36, 6, 8, 16, Math.PI)), moss3Mat({ col: '#d6cce6' }), 0, -80, 0, {});
  K.rope({ pts: [[-36, 0, 6], [-30, -50, 8], [0, -118, 8], [30, -50, 8], [36, 0, 6]], r: 2, col: '#2f7a5e', cast: false });
  moss3M(K, MOSS3G.dome(), moss3Mat({ col: '#d84aa0', emissive: MOSS_PINK, glow: 0.6 }), 0, -112, 0, { s: [24, 18, 20] });
  moss3M(K, MOSS3G.box(), moss3Mat({ col: '#ffaae6', opacity: 0.18, emissive: MOSS_PINK, glow: 0.4, pulse: false }), 0, -50, -2, { s: [60, 100, 2] });
  K.glow({ x: 0, y: -50, z: 10, r: 70, col: MOSS_PINK, opacity: 0.4 });
};
moss3Haz('moss_garden', [() => moss3SporeH, () => moss3SporeH]);
moss3Scene('moss_garden', {
  key: mossKey, lights: 5,
  env: { sky: ['#12082c', '#2a1450', '#4a2a6a', '#5a3a6a'], fog: ['#2a1a46', 800, 5200], hemi: ['#7a4ac0', '#2a4a40', 0.6] },
  build(K) {
    moss3Jungle(K, { sc: this, x2: 1400, gy: 1220, moon: [300, -120, 40], seed: 4, canY: -140, farCy: -520 });
    for (const [x, h, r, col, z] of [[60, 980, 120, MOSS_TEAL, -900], [560, 1150, 150, MOSS_VIO, -1100], [900, 760, 110, MOSS_PINK, -800], [1360, 1010, 140, MOSS_AMB, -1000], [1180, 560, 80, MOSS_VIO, -700], [420, 620, 90, MOSS_TEAL, -650]]) moss3Shroom(K, { x, y: 1220, z, s: h / 46, r: r / (h / 46), col, ha: 0.45 });
    for (const [x, h, r, col] of [[150, 520, 150, MOSS_VIO], [1250, 380, 170, MOSS_PINK], [980, 220, 90, MOSS_AMB], [330, 760, 110, MOSS_PINK], [1080, 900, 130, MOSS_VIO], [760, 1080, 90, MOSS_TEAL]]) moss3Shroom(K, { x, y: 1220, z: -340 - (x % 3) * 60, s: h / 46, r: r / (h / 46), col, ha: 0.4, spots: 6 });
    moss3Shroom(K, { x: 1320, y: 520, z: -300, s: 200 / 46, r: 80 / (200 / 46), col: MOSS_TEAL });
    for (const [x, y, w, l] of [[240, 640, 60, 90], [1000, 300, 70, 110], [1180, 830, 70, 80], [690, 120, 50, 70]]) moss3Curtain(K, { x, y, z: -200, w, len: l, n: 6, col: '#7a3a7a', tip: MOSS_PINK });
    // twig fence with flowers, seedlings
    for (let x = 520; x <= 760; x += 20) K.cyl({ x, y: 1222, z: -60, r: 3, h: 42 + M3.hsh(x) * 8, col: '#a07a50', tex: 'bark' });
    for (const y of [1192, 1206]) K.rope({ pts: [[514, y, -58], [640, y + 3, -56], [766, y, -58]], r: 2.4, col: '#7a5238', cast: false });
    for (let i = 0; i < 10; i++) { const fx = 530 + i * 24, col = [MOSS_PINK, MOSS_VIO, MOSS_BLUE][i % 3]; K.cyl({ x: fx, y: 1222, z: -40, r: 1.2, h: 30, col: '#2a6a5a' }); m3S(K, col, fx, 1190, -40, 5, { em: col, glow: 1.2 }); }
    moss3Shrooms(K, 860, 1220, -100, 1.1, MOSS_PINK); moss3Shrooms(K, 1060, 1220, -140, 0.9, MOSS_VIO); moss3Shrooms(K, 30, 1220, -120, 0.8, MOSS_TEAL);
    moss3Bells(K, { x: 200, y: 1220, z: -90, h: 110, col: MOSS_PINK }); moss3Bells(K, { x: 1160, y: 1220, z: -80, h: 90, col: MOSS_VIO }); moss3Reeds(K, { x: 940, y: 1220, z: -60, n: 5, h: 50, col: MOSS_PINK }); moss3Reeds(K, { x: 1340, y: 1220, z: -90, n: 6, col: MOSS_TEAL });
    moss3Fern(K, { x: 460, y: 1222, z: -60, col: '#3a4a6a' }); moss3Fern(K, { x: 1300, y: 1222, z: -40, s: 0.9, col: '#3a4a6a' });
    moss3Sign(K, 300, 1220, -40, 'Boing ↑', { col: '#ffb0e0' });
    for (const [x, y, l] of [[200, 400, 200], [880, 300, 160], [1230, 760, 180], [420, 700, 140], [700, -140, 300], [1100, -140, 360], [320, -140, 260]]) moss3Vine(K, x, y, l, -160, { col: '#7a3a7a', glow: MOSS_PINK });
    K.motes({ x1: 0, x2: 1400, y1: 100, y2: 1220, z1: -500, z2: 100, n: 70, kind: 'rise', col: '#ffb0e8', size: 7 });
    moss3Shaft(700, -140, 1220, 140, 360, -420, '#e0c8ff', 0.1, -120);
    moss3Mist(-600, 2000, 700, 300, -900, '#8a4ab0', 0.16, 0.5); moss3Mist(-200, 1600, 1210, 60, -300, '#ffb0e8', 0.12, 1);
    for (const p of this.plats) if (p.s === 'mushroom' && !p.crumble) moss3Spot(p.x + p.w / 2, p.y + 30, 40, p.col, 0.9, 260);
    moss3Spot(280, 1160, 60, MOSS_PINK, 1.0, 300);
    moss3Fore(K, 0, 1400, 1220, 4);
  },
});

// ---------- Webhollow Grotto (dark) ----------
mossActor('moss_grotto', 'Auntie Eightknit').model3d = moss3Back(moss3Auntie, -52);
MOSS_CRYSTALS.forEach((k, i) => { mossActor('moss_grotto', k.name).model3d = moss3Back((K) => moss3Crystal(K, k.col, () => F('moss_crystal' + i)), k.y >= 460 ? -50 : -24); });   // the two on ledges go back less: a ledge is only 96 deep
mossActor('moss_grotto', 'Cave Mouth').model3d = (K) => { K.glow({ x: 0, y: -60, z: -20, r: 90, col: '#7888dc', opacity: 0.4 }); for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + i / 8 * 0.9); moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: '#3a3460', tex: 'stone', flat: true }), Math.cos(a) * 50, Math.sin(a) * 110, -30, { s: [22, 18, 30], rz: a }); } };
moss3Haz('moss_grotto', [() => moss3SpiderTop(70), () => moss3SpiderTop(70), () => moss3SpiderTop(70)]);
function moss3SpiderTop(top) { return (K) => moss3SpiderH(K, top); }
moss3Lights('moss_grotto', (s) => { const k = MOSS_CRYSTALS.find((c) => c.x === s[0]); if (k) return k.col; if (s[0] === 2040 || s[0] === 1840) return '#cfe0ff'; if (s[0] === 1050) return '#ffd8f0'; if (s[2] >= 260) return '#cfeaff'; return '#7fe8dc'; });
moss3Scene('moss_grotto', {
  key: () => mossKey() + F('moss_beam'), lights: 0, floorZ: [-520, 140],
  env: { sky: ['#05030e', '#0c0820'], ground: '#140f28', fog: ['#120e2c', 700, 3200], sun: ['#8a9cff', 0.3, [0.2, 0.9, 0.4]], hemi: ['#6a5ad0', '#2a2040', 0.95], env: 0.15, bloom: [0.8, 0.55, 0.62], exposure: 1.2 },
  build(K) {
    K.sky(['#05030e', '#0c0820']);
    moss3Carpet(K, this, '#2a2246', '#ffffff');
    moss3Cave(K, 0, 2200, 460, { cols: [[140, 40], [760, 54], [1500, 46], [1960, 40]] });
    // cobwebs strung with dew
    for (const [x, y, r] of [[300, 80, 70], [1150, 90, 90], [1950, 80, 60], [700, 120, 50], [1620, 70, 50]]) moss3Web(K, x, y, -160, r);
    // Auntie Eightknit's parlor: rug, tea table, yarn basket, teacups on threads, rocking chair
    for (let k = 0; k < 4; k++) moss3M(K, MOSS3G.cyl(), moss3Mat({ col: ['#7a3a6a', '#c9a24a', '#5a7ac8', '#ff8fb8'][k], tex: 'fabric' }), 1080, 459.5 - k * 0.7, -120, { s: [170 - k * 34, 1.2, 90 - k * 18] });
    K.cyl({ x: 1285, y: 460, z: -150, r: 10, rb: 14, h: 30, col: '#4a4468', tex: 'stone' }); K.cyl({ x: 1285, y: 430, z: -150, r: 30, h: 8, col: '#5a5478', tex: 'stone' });
    for (const k of [-1, 1]) { K.lathe({ x: 1285 + k * 14, y: 422, z: -146, pts: [[0, -10], [7, -10], [5, 0], [0, 0]], col: '#f4ecf8' }); }
    K.cyl({ x: 1200, y: 460, z: -100, r: 22, rb: 18, h: 24, col: '#a07a50', tex: 'planks' }); for (const [x, col] of [[1188, '#62c6c9'], [1202, '#ffd25a'], [1214, '#ff8fb8']]) m3S(K, col, x, 432, -96, 8, { mat: moss3Mat({ col, tex: 'fabric' }) });
    const cups = K.group({ dynamic: true }); K.into(cups, () => { for (let i = 0; i < 5; i++) { const x = 940 + i * 50, y = 150 + (i % 2) * 30; K.cyl({ x, y, z: -60, r: 0.6, h: y - 40, col: '#dcdcff' }); K.lathe({ x, y: y + 18, z: -60, pts: [[0, -16], [9, -16], [7, 0], [0, 0]], col: ['#ff8fb8', '#62c6c9', '#ffd25a', '#9b7bff', '#fff3d6'][i] }); } });
    const chair = K.group({ x: 1160, y: 460, z: -90, dynamic: true }); K.into(chair, () => { moss3M(K, M3.geo('m3rocker', () => new THREE.TorusGeometry(40, 3, 6, 16, Math.PI * 0.9)), moss3Mat({ col: '#8a5a3a', tex: 'planks' }), 0, -40, 0, { rz: Math.PI * 1.05 }); K.box({ x: 0, y: -14, w: 50, h: 6, d: 40, col: '#8a5a3a', tex: 'planks' }); K.box({ x: -22, y: -14, w: 6, h: 56, d: 40, col: '#8a5a3a', tex: 'planks' }); K.box({ x: 4, y: -20, w: 30, h: 4, d: 34, col: '#ff8fb8', tex: 'fabric' }); });
    K.anim((t) => { chair.rotation.z = Math.sin(t * 1.2) * 0.06; cups.children.forEach((c, i) => { c.rotation.z = Math.sin(t + i) * 0.004; }); });
    // the moonbeam crack, the crooked crystal mirrors, the web curtain
    moss3M(K, MOSS3G.box(), moss3Mat({ col: '#d8e8ff', emissive: '#d8e8ff', glow: 1.2, pulse: false }), 1840, 70, -60, { s: [50, 6, 40], rz: 0.1 });
    moss3Shaft(1840, 70, 400, 30, 90, -60, '#dce8ff', 0.12, 0);
    const beamOn = K.group({ dynamic: true, when: () => F('moss_beam') }); K.into(beamOn, () => { const bm = moss3M(K, MOSS3G.cyl(), moss3Mat({ col: '#ffffff', emissive: '#e8f0ff', glow: 3, pulse: false, opacity: 0.6 }), 1835, 396, -20, { s: [4, 200, 4], rz: -1.25 }); void bm; K.glow({ x: 2030, y: 330, z: 0, r: 120, col: '#e8f0ff', opacity: 0.7 }); });
    for (const [x, r] of [[1800, 0.6], [1870, -0.4]]) { K.cyl({ x, y: 460, z: -40, r: 3, h: 64, col: '#5a4a6a' }); K.box({ x, y: 460, z: -40, w: 24, h: 6, d: 16, col: '#5a4a6a' }); const m = K.group({ x, y: 396, z: -40, dynamic: true }); K.into(m, () => { K.box({ x: 0, y: 14, w: 30, h: 28, d: 4, col: '#7fa6c8', metal: 0.2, rough: 0.5 }); K.box({ x: -5, y: 9, w: 5, h: 18, d: 4.6, col: '#d6ecff', rough: 0.4, rz: 0.5 }); K.box({ x: 0, y: 16, w: 34, h: 32, d: 3, z: -2, col: '#8a7aa8', metal: 0.6 }); }); K.anim(() => { m.rotation.z = -(F('moss_beam') ? -0.7 : r); }); }
    const web = K.group({ dynamic: true, when: () => !F('moss_beam') }); K.into(web, () => { moss3Web(K, 2030, 150, 0, 70, 1); moss3Web(K, 2030, 330, 0, 90, 1); for (const x of [1996, 2064]) K.cyl({ x, y: 462, z: 0, r: 1.2, h: 430, col: '#e8f0ff', glow: 0.8 }); K.glow({ x: 2030, y: 300, z: 10, r: 60, col: '#c8d2ff', opacity: 0.25 }); }); M3.bake(web);
    // glowing fungi and lichen
    moss3Shrooms(K, 220, 460, -120, 0.8, MOSS_TEAL); moss3Shrooms(K, 1420, 460, -140, 0.7, MOSS_VIO); moss3Shrooms(K, 2150, 460, -100, 0.7, MOSS_PINK); moss3Shrooms(K, 640, 460, -80, 0.6, MOSS_BLUE);
    for (const [x, y] of [[120, 300], [470, 200], [1000, 260], [1350, 180], [1700, 300], [2120, 220]]) for (let i = 0; i < 7; i++) moss3M(K, MOSS3G.tip(), moss3G(MOSS_TEAL, 2.4), x + M3.hsh(i + x) * 50, y + M3.hsh(i * 3 + x) * 40, -420, { s: 3 });
    moss3Rock(K, { x: 2080, y: 460, z: -60, s: 2.2, col: '#3a3456', moss: false }); moss3Rock(K, { x: 470, y: 460, z: -80, s: 1.2, col: '#2e2848', moss: false });
    moss3Mist(-300, 2500, 450, 50, -200, '#6a5ac8', 0.14, 0.8);
    moss3Flies(0, 2200, 120, 440, mossLit() ? 60 : 24, { z1: -400, z2: 80, cols: ['#9ff0ff', '#c8b8ff', '#e6ff9a'] });
  },
});
// a dewy spiderweb disc
function moss3Web(K, x, y, z, r, front) {
  const mat = moss3Mat({ col: '#e8ecff', emissive: '#c8d2ff', glow: front ? 0.7 : 0.3, pulse: false, rough: 0.4 });
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; moss3M(K, MOSS3G.cyl(), mat, x, y, z, { s: [0.7, r, 0.7], rz: a, cast: false }); }
  for (let rr = 14; rr <= r; rr += 16) moss3M(K, M3.geo('m3webring', () => new THREE.TorusGeometry(1, 0.012, 3, 28)), mat, x, y, z, { s: [rr, rr, rr], cast: false });
  for (let i = 0; i < 6; i++) { const a = M3.hsh(x + i) * 6.28, rr = r * (0.3 + 0.6 * M3.hsh(i * 3 + y)); moss3M(K, MOSS3G.tip(), moss3G('#dff4ff', 2), x + Math.cos(a) * rr, y + Math.sin(a) * rr, z + 1, { s: 1.8 }); }
}

// ---------- Croakmire Pond ----------
mossActor('moss_pond', 'Maestro Croakley').model3d = moss3Back((K) => { moss3Rock(K, { x: 0, y: 46, z: -10, s: 1.4, col: '#4a4668' }); return moss3Maestro(K); }, -52);
MOSS_FROGS.forEach((f, i) => { mossActor('moss_pond', f.name).model3d = moss3Back((K) => { const u = moss3Frog(K, f.col, { s: f.s, bow: i === 1 ? '#ff8fb8' : null }); return (t) => u(t, () => ({ sing: F('moss_choir') ? Math.max(0, Math.sin(t * 3 + i * 1.5)) : 0, closed: !F('moss_stand_lit') && !F('moss_choir'), specs: f.name === 'Tiny Pip' && !F('moss_pip_gave') })); }); });
mossActor('moss_pond', 'Music Stand').model3d = (K) => {
  for (const k of [-1, 0, 1]) K.cyl({ x: k * 8, y: 0, z: Math.abs(k) * 6 - 3, r: 1.6, h: 60, col: '#3a3350', rz: -k * 0.2 });
  K.cyl({ x: 0, y: -50, r: 2, h: 34, col: '#3a3350' });
  const b = K.group({ x: 0, y: -84, rz: 0.15 }); K.into(b, () => { K.box({ x: 0, y: 18, w: 58, h: 38, d: 3, col: '#5a4a3a' }); K.picture({ x: 0, y: 0, z: 2, w: 52, h: 34, key: 'sheet', glow: 0.25, draw(c, w, h) { c.fillStyle = '#efe6cc'; c.fillRect(0, 0, w, h); c.fillStyle = INK; for (let i = 0; i < 3; i++) { c.fillRect(4, 8 + i * 9, w - 8, 1.2); c.beginPath(); c.arc(10 + i * 14, 10 + i * 8, 2.5, 0, 7); c.fill(); } } }); });
  const cap = K.group({ x: 18, y: -104, dynamic: true, when: () => F('moss_stand_lit') }); K.into(cap, () => { moss3Shroom(K, { x: 0, y: 0, z: 4, s: 0.35, col: MOSS_TEAL, halo: false }); K.glow({ x: 0, y: -10, z: 10, r: 80, col: MOSS_TEAL, opacity: 0.6 }); });
};
{ const st = mossActor('moss_pond', 'Music Stand'); st.model3d = moss3Back(st.model3d, -44); }
moss3Haz('moss_pond', [() => moss3GnatsH]);
moss3Scene('moss_pond', {
  key: () => mossKey() + F('moss_choir') + F('moss_stand_lit'), lights: 5, noWater: true,
  build(K) {
    moss3Jungle(K, { sc: this, x2: 1900, moon: [920, 60, 44], seed: 5 });
    moss3Water(K, 560, 1290, 464);
    for (const [x, d] of [[704, 1], [1146, -1]]) for (let i = 0; i < 4; i++) moss3Rock(K, { x: x + d * (i * 10 - 6), y: 476 + i * 6, z: 110 - i * 60, s: 0.6, col: '#4a4668' });
    moss3Trunk(K, { x: 260, y: 460, z: -380, r: 60, h: 1100, shelves: [[-150, 1, 20, MOSS_TEAL]] }); moss3Trunk(K, { x: 1620, y: 460, z: -420, r: 54, h: 1100, shelves: [[-220, -1, 22, MOSS_VIO]] });
    for (const [x, w, l] of [[180, 90, 190], [800, 120, 120], [960, 90, 80], [1560, 100, 170]]) moss3Curtain(K, { x, y: -60, z: -200, w, len: l + 60, n: 7 });
    // choir stage: four stumps (the frogs stand on them) and a string of tiny lights
    for (let i = 0; i < 4; i++) { const x = 1480 + i * 80; K.cyl({ x, y: 462, z: -46, r: 27, rb: 31, h: 30, col: '#6a4a34', tex: 'bark', cast: true }); moss3M(K, MOSS3G.disc(), moss3Mat({ col: '#c9a070', map: moss3LogEnd() }), x, 431.5, -46, { s: 27, rx: Math.PI }); }   // the choir's stumps stand behind the path (they were on it)
    for (const x of [1430, 1790]) K.cyl({ x, y: 462, z: -30, r: 3, h: 132, col: '#5a3e2c' });
    const lp = []; for (let i = 0; i <= 12; i++) { const u = i / 12; lp.push([lerp(1430, 1790, u), 336 + 54 * 4 * u * (1 - u) * 0.5, -30]); } K.rope({ pts: lp, r: 1, col: '#2a2034', cast: false });
    for (let i = 1; i < 12; i++) { const u = i / 12, col = ['#ffd25a', '#ff8fb8', '#62c6c9'][i % 3]; m3S(K, col, lerp(1430, 1790, u), 340 + 54 * 4 * u * (1 - u) * 0.5, -30, 3.5, { em: col, glow: 2.6, cast: false }); moss3Halo(lerp(1430, 1790, u), 340 + 54 * 4 * u * (1 - u) * 0.5, -24, 16, col, 0.5); }
    moss3Spot(1610, 380, 60, '#ffd8b0', 1.2, 340);
    // the giant bell-flower: closed bud, or open and glowing after the Moon Song
    K.rope({ pts: [[1850, 462, -40], [1846, 400, -40], [1830, 340, -40], [1820, 322, -40]], r: 4, col: '#3f8a4a' });
    for (const k of [-1, 1]) moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: '#3f8a4a', flat: true }), 1838 + k * 16, 410 + k * 18, -36, { s: [18, 5, 10], rz: k * 0.6 - 0.3 });
    const bud = K.group({ x: 1820, y: 320, z: -40, rz: -0.5, when: () => !F('moss_choir'), dynamic: true }); K.into(bud, () => { m3S(K, '#8a6ac8', 0, -34, 0, [26, 36, 26], { em: '#b48aff', glow: 0.4 }); }); M3.bake(bud);
    const open = K.group({ x: 1820, y: 320, z: -40, rz: 0.2, when: () => F('moss_choir'), dynamic: true }); K.into(open, () => { for (let k = 0; k < 5; k++) moss3M(K, MOSS3G.sph(), moss3G('#b48aff', 1.0, { base: '#d8c0ff' }), Math.sin(-0.9 + k * 0.45) * 26, -30 - Math.cos(-0.9 + k * 0.45) * 20, -6 + (k % 2) * 8, { s: [14, 30, 8], rz: -(-0.9 + k * 0.45) }); m3S(K, '#fff6c8', 0, -14, 6, 8, { em: '#fff6c8', glow: 2.4 }); K.glow({ x: 0, y: -30, z: 20, r: 100, col: '#b48aff', opacity: 0.55 }); }); M3.bake(open);
    // reeds, cattails, bells, fungi
    for (const [x, s] of [[560, 1], [640, 0.8], [1250, 0.9], [1190, 0.7]]) { moss3Reeds(K, { x, y: 460, z: 40, n: 5, h: 80 * s, col: MOSS_LIME }); }
    moss3Bells(K, { x: 1100, y: 460, z: -60, h: 70, col: MOSS_BLUE }); moss3Reeds(K, { x: 400, y: 460, z: -80, n: 5, col: MOSS_TEAL }); moss3Reeds(K, { x: 1700, y: 460, z: -90, n: 5, h: 50, col: MOSS_VIO });
    moss3Shrooms(K, 420, 460, -140, 0.9, MOSS_TEAL); moss3Shrooms(K, 1860, 460, -100, 0.6, MOSS_PINK); moss3Fern(K, { x: 120, y: 462, z: -100, s: 1.2 }); moss3Fern(K, { x: 1180, y: 462, z: -40 }); moss3Fern(K, { x: 1700, y: 462, z: -200, s: 0.8 });
    moss3Rock(K, { x: 330, y: 460, z: -120 }); moss3Sign(K, 1860, 460, -40, 'River →');
    for (let i = 0; i < 4; i++) { const lp2 = { x: 640 + i * 190 + (i % 2) * 40, y: 462, w: 44 + (i % 2) * 18, flower: i === 3 }; K.into(K.group({ x: lp2.x, y: lp2.y, z: -160 - i * 70 }), () => moss3LilyPlat(K, lp2)); }
    // the hollow log, behind the path. (In front, at z +130, it hid the player from the chin down where they arrive from the Crossroads.)
    moss3M(K, M3.geo('m3hlog', () => new THREE.CylinderGeometry(36, 38, 150, 14, 1, true)), moss3Mat({ col: '#5a3e30', tex: 'bark', side: 2 }), 80, 420, -78, { rz: Math.PI / 2, cast: true });
    moss3M(K, MOSS3G.ring(), moss3Mat({ col: '#7a5a40' }), 155, 420, -78, { s: [6, 36, 36], ry: Math.PI / 2 });
    moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: MOSS3C.moss, tex: 'grass', flat: true }), 80, 386, -78, { s: [70, 8, 30] });
    moss3Shroom(K, { x: 70, y: 388, z: -68, s: 0.4, col: MOSS_TEAL });
    moss3Shaft(940, -60, 470, 120, 240, -260, '#bcd8ff', 0.15, -60);
    moss3Spot(420, 400, -60, MOSS_TEAL, 1.0, 280); moss3Spot(930, 440, 80, '#bfe8ff', 0.8, 380);
    moss3Fore(K, 0, 1900, 460, 5);
  },
});

// ---------- Lilypad Run ----------
mossActor('moss_river', 'Captain Shellby').model3d = moss3Back((K) => moss3Shellby(K), -62);
mossActor('moss_river', 'Ferry Bell').model3d = (K) => {
  K.cyl({ x: 0, y: 0, r: 3.5, h: 92, col: '#7a5238', tex: 'bark' }); K.box({ x: 0, y: -90, w: 34, h: 6, d: 8, col: '#7a5238' });
  const b = K.group({ x: 9, y: -86, dynamic: true }); K.into(b, () => { K.lathe({ x: 0, y: 22, pts: [[0, -22], [5, -22], [8, -14], [9, -4], [12, 0], [0, 0]], col: '#e0b04e', metal: 0.85, rough: 0.25 }); m3S(K, '#c9a24a', 0, 24, 0, 2.4); });
  K.anim((t) => { b.rotation.z = Math.sin(t * 2) * 0.08; });
};
moss3Haz('moss_river', [() => moss3GulpH, () => moss3GulpH]);
moss3Scene('moss_river', {
  key: mossKey, lights: 5, noWater: true,
  build(K) {
    moss3Jungle(K, { sc: this, x2: 2700, moon: [1300, 50, 44], seed: 6 });
    moss3Water(K, 420, 2250, 472, { amp: 4 });
    for (const [x, d] of [[520, 1], [2150, -1]]) for (let i = 0; i < 5; i++) moss3Rock(K, { x: x + d * (i * 8 - 4), y: 480 + i * 4, z: 120 - i * 70, s: 0.7, col: '#4a4668' });
    // a ruined stone bridge far upstream, glowing lanterns along it
    const bz = -1000; K.box({ x: 1070, y: 330, z: bz, w: 440, h: 30, d: 60, col: '#2a3466', tex: 'stone', tile: 80 });
    for (let k = 0; k <= 4; k++) { if (k === 2) continue; K.box({ x: 876 + k * 96, y: 470, z: bz, w: 22, h: 150, d: 50, col: '#232c58', tex: 'stone' }); }
    for (let k = 0; k < 6; k++) { m3S(K, '#ffc870', 900 + k * 70, 292, bz, 4, { em: '#ffc870', glow: 2.6, cast: false }); moss3Halo(900 + k * 70, 292, bz + 20, 26, '#ffc870', 0.45); }
    moss3Curtain(K, { x: 870, y: 315, z: bz + 34, w: 400, len: 80, n: 14 });
    moss3Trunk(K, { x: 200, y: 460, z: -380, r: 62, h: 1100, shelves: [[-170, 1, 22, MOSS_TEAL]] }); moss3Trunk(K, { x: 2300, y: 460, z: -420, r: 58, h: 1100, shelves: [[-200, -1, 20, MOSS_PINK]] });
    // snags in the water with glowing fungi; glowing water flowers
    for (const [x, h] of [[680, 50], [1180, 70], [1640, 40], [2080, 60]]) { K.cyl({ x, y: 490, z: -120, r: 7, rb: 10, h: h + 20, col: '#4a3a4a', tex: 'bark', cast: true }); moss3M(K, MOSS3G.shelf(), moss3G(MOSS_AMB, 0.9, { base: '#e8c890' }), x, 470 - h * 0.6, -112, { s: 8 }); }
    for (let i = 0; i < 7; i++) { const fx = 600 + i * 230 + M3.hsh(i) * 60, fz = -40 - M3.hsh(i * 3) * 300; for (let k = 0; k < 6; k++) moss3M(K, MOSS3G.sphLo(), moss3G(MOSS_PINK, 0.9, { base: '#ffd0ec' }), fx + Math.cos(k * 1.05) * 6, 470, fz + Math.sin(k * 1.05) * 6, { s: [3, 6, 3], rz: Math.cos(k * 1.05) * 0.7, rx: Math.sin(k * 1.05) * 0.7 }); moss3Halo(fx, 466, fz + 10, 26, MOSS_PINK, 0.4); }
    // Shellby's dock: planks, posts, rope, lantern pole
    for (let i = 0; i < 5; i++) K.box({ x: 394 + i * 28, y: 458, z: -40, w: 27, h: 12, d: 110, col: MOSS3_PLANK[i % 3], tex: 'planks', tile: 50, r: 1.5, cast: true });
    for (const x of [392, 500]) for (const zz of [-90, 10]) moss3Post(K, x, 520, zz, 80, 5);
    K.cyl({ x: 474, y: 452, z: -80, r: 3, h: 70, col: '#7a5238' }); K.box({ x: 486, y: 386, z: -80, w: 24, h: 3, d: 3, col: '#7a5238' }); moss3PaperLantern(K, 496, 398, -80, '#ffc870'); moss3Spot(496, 398, -20, '#ffc870', 1.2, 340, { g: 0 });
    // the cliff and waterfall on the right
    for (let y = 140, i = 0; y < 470; y += 34, i++) K.box({ x: 2560, y: y + 34, z: -150 - (i % 2) * 20, w: 320 + (i % 3) * 20, h: 34, d: 240, col: i % 2 ? '#4a4468' : '#423c5e', tex: 'stone', tile: 70, r: 6, cast: true });
    for (const [x, y] of [[2440, 290], [2500, 214], [2600, 168]]) { moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: MOSS3C.moss, flat: true }), x, y, -30, { s: [24, 6, 20] }); moss3Fern(K, { x, y: y + 4, z: -20, s: 0.5, col: '#245a50' }); }
    // The fall is a sheet that widens as it drops and bows forward, with soft sides, top and foot, pouring over a foamy lip.
    // (It was a flat 170 x 300 rectangle with a straight left edge and a flat top.)
    const fall = moss3M(K, M3.geo('m3fall2', () => { const g = new THREE.PlaneGeometry(1, 1, 8, 12), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) + 0.5, v = 0.5 - p.getY(i), w = 118 + 74 * v * v; p.setXYZ(i, (u - 0.5) * w + Math.sin(v * 7 + u * 3) * 3, (0.5 - v) * 318, Math.sin(u * Math.PI) * 14 + v * 12); } g.computeVertexNormals(); return g; }),
      new THREE.MeshStandardMaterial({ color: new THREE.Color('#bfe0ff'), emissive: new THREE.Color('#6aa8e8'), emissiveIntensity: 0.5, transparent: true, opacity: 0.62, depthWrite: false, roughness: 0.1, map: moss3FallTex(), alphaMap: moss3FallEdge() }), 2615, 307, -34, { recv: false }); fall.userData.dynamic = true;
    m3S(K, '#e4f2ff', 2615, 150, -36, [64, 9, 24], { em: '#bfe0ff', glow: 0.55, cast: false });
    for (const [hx, hy, hr, ha] of [[2560, 452, 60, 0.26], [2625, 444, 84, 0.3], [2690, 454, 62, 0.24], [2615, 152, 60, 0.18]]) moss3Halo(hx, hy, -16, hr, '#cfe6ff', ha, { g: 0 });
    K.anim((t) => { fall.material.map.offset.y = (t * 1.6) % 1; });
    K.motes({ x1: 2540, x2: 2700, y1: 400, y2: 470, z1: -30, z2: 30, n: 30, kind: 'rise', col: '#e6f4ff', size: 10, opacity: 0.5 });
    moss3Sign(K, 2200, 460, -40, 'Temple →'); moss3Sign(K, 176, 460, -40, '← Pond');
    moss3Shrooms(K, 300, 460, -120, 0.9, MOSS_TEAL); moss3Fern(K, { x: 2190, y: 462, z: -60 }); moss3Fern(K, { x: 40, y: 462, z: -100, s: 1.1 }); moss3Bells(K, { x: 260, y: 460, z: -70, h: 80, col: MOSS_PINK }); moss3Reeds(K, { x: 2350, y: 460, z: -60, n: 6, col: MOSS_TEAL }); moss3Shrooms(K, 2380, 460, -110, 0.6, MOSS_VIO);
    for (let x = 560; x < 2140; x += 150) moss3Reeds(K, { x: x + M3.hsh(x) * 60, y: 476, z: -500 - M3.hsh(x * 3) * 150, n: 6, h: 70, col: MOSS_GLOWS[(x / 150 | 0) % 6] });
    moss3Shaft(1300, -60, 480, 160, 320, -320, '#bcd8ff', 0.16, -60); moss3Shaft(780, -60, 480, 70, 180, -200, '#a8f0e0', 0.1, -40);
    moss3Spot(300, 400, -40, MOSS_TEAL, 1.0, 280); moss3Spot(1350, 380, 80, '#bcd8ff', 0.9, 420); moss3Spot(1900, 430, 60, MOSS_PINK, 0.8, 320); moss3Spot(2380, 400, -40, MOSS_VIO, 0.9, 280);
    moss3Fore(K, 0, 520, 460, 6); moss3Fore(K, 2150, 2700, 460, 7);
  },
});
// soft sides, top and foot for the waterfall sheet (an alpha map: it stays still while the streaks scroll)
const moss3FallEdge = () => moss3Tex('falledge', 64, 128, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#000'); g.addColorStop(0.22, '#fff'); g.addColorStop(0.78, '#fff'); g.addColorStop(1, '#000'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'multiply'; const v = c.createLinearGradient(0, 0, 0, h); v.addColorStop(0, '#000'); v.addColorStop(0.06, '#fff'); v.addColorStop(0.82, '#fff'); v.addColorStop(1, '#000'); c.fillStyle = v; c.fillRect(0, 0, w, h); });
const moss3FallTex = () => { const t = moss3Tex('fall', 64, 256, (c, w, h) => { c.fillStyle = 'rgba(200,230,255,.5)'; c.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,255,255,${0.3 + M3.hsh(i) * 0.6})`; c.fillRect(M3.hsh(i * 3) * w, M3.hsh(i * 7) * h, 2, 30 + M3.hsh(i * 5) * 50); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };

// ---------- Old Moon Temple ----------
mossActor('moss_temple', 'Moon Door').model3d = (K) => {
  // the closed round door, with its four glyph wheels (puzzle inside)
  K.cyl({ x: 0, y: -100, z: -36, r: 88, h: 14, col: '#6a6690', tex: 'stone', rx: Math.PI / 2 }).position.set(0, 100, -36);
  moss3M(K, MOSS3G.ring(), moss3Mat({ col: '#3a3658', tex: 'stone' }), 0, -100, -30, { s: [96, 96, 30] });
  for (let i = 0; i < 4; i++) { const a = -Math.PI / 2 + i * Math.PI / 2; moss3M(K, MOSS3G.cyl(), moss3Mat({ col: '#4a4668', tex: 'stone' }), Math.cos(a) * 52, -100 + Math.sin(a) * 52, -28, { s: [21, 6, 21], rx: Math.PI / 2 }); m3S(K, MOSS_TEAL, Math.cos(a) * 52, -100 + Math.sin(a) * 52, -22, [8, 8, 2], { em: MOSS_TEAL, glow: 0.7, cast: false }); }
  m3S(K, '#c9a24a', 0, -100, -26, [14, 14, 5], { mat: moss3Mat({ col: '#c9a24a', metal: 0.8, rough: 0.3 }) });
  K.glow({ x: 0, y: -100, z: -10, r: 150, col: MOSS_TEAL, opacity: 0.12 });
};
mossActor('moss_temple', 'Moon Door ').model3d = (K) => {
  moss3M(K, MOSS3G.disc(), moss3Mat({ col: '#05030c' }), 0, -100, -38, { s: 88, rx: -Math.PI / 2 });
  K.cyl({ x: 120, y: -88, z: -30, r: 88, h: 16, col: '#6a6690', tex: 'stone' }).rotation.x = Math.PI / 2;
  K.glow({ x: 0, y: -70, z: -20, r: 120, col: '#ffe6a0', opacity: 0.45 });
};
moss3Haz('moss_temple', [() => moss3PrickleH]);
moss3Scene('moss_temple', {
  key: mossKey, lights: 5,
  build(K) {
    moss3Jungle(K, { sc: this, x2: 1900, moon: [1000, -10, 54], seed: 7 });
    const Z = -150, L = mossLit();
    // stepped temple
    for (let i = 0; i < 4; i++) { const w = 880 - i * 150, y = 460 - i * 70; K.box({ x: 1000, y, z: Z - 60 - i * 40, w, h: 74, d: 240 - i * 30, col: i % 2 ? '#5a5678' : '#625e82', tex: 'stone', tile: 60, r: 5, cast: true }); K.box({ x: 1000, y: y - 60, z: Z - 60 - i * 40 + (240 - i * 30) / 2, w: w - 20, h: 8, d: 3, col: '#47435f' }); }
    // crown block and its five roundels (mixed up on purpose: they are not the door's order)
    K.box({ x: 1000, y: 180, z: Z - 200, w: 360, h: 110, d: 120, col: '#6a6690', tex: 'stone', tile: 60, r: 8, cast: true });
    for (const k of [-1, 1]) K.box({ x: 1000 + k * 180, y: 180, z: Z - 200, w: 22, h: 130, d: 130, col: '#5a5678', tex: 'stone', r: 3 });
    [3, 6, 0, 7, 2].forEach((id, i) => { const x = 870 + i * 65; moss3M(K, MOSS3G.cyl(), moss3Mat({ col: '#4a4668', tex: 'stone' }), x, 125, Z - 138, { s: [26, 6, 26], rx: Math.PI / 2 }); K.picture({ x, y: 125, z: Z - 129, w: 50, h: 50, key: 'crown' + id, basic: true, draw(c, w, h) { c.fillStyle = '#2e2a48'; c.beginPath(); c.arc(w / 2, h / 2, 24, 0, 7); c.fill(); c.strokeStyle = '#7d7a9c'; c.lineWidth = 3; c.stroke(); mossGlyph(c, id, w / 2, h / 2, 15, '#c8fff0'); } }); moss3Halo(x, 125, Z - 128, 30, MOSS_TEAL, 0.18); });
    const mothPic = (x, y, z, s, key) => K.picture({ x, y, z, w: 330 * s, h: 300 * s, key, alpha: true, glow: 0.35, draw(c, w, h) { c.translate(w / 2, h * 0.55); c.scale(w / 330, w / 330); mossDrawMoonmoth(c, 0, 0.9); } });
    mothPic(1000, 46, Z - 140, 0.2, 'mothsm');
    // moth statues on carved pedestals
    for (const k of [-1, 1]) { const x = 1000 + k * 280; K.box({ x, y: 460, z: Z, w: 64, h: 20, d: 64, col: '#6a6690', tex: 'stone', r: 3 }); K.box({ x, y: 440, z: Z, w: 52, h: 122, d: 52, col: '#7d7a9c', tex: 'stone', r: 4, cast: true }); K.box({ x, y: 318, z: Z, w: 60, h: 12, d: 60, col: '#8a86a8', tex: 'stone', r: 3 });
      const st = K.group({ x, y: 300, z: Z, s: 0.5 }); K.into(st, () => { const sm = moss3Mat({ col: '#8a86a8', tex: 'stone', flat: true }); for (const kk of [-1, 1]) { m3S(K, '', kk * 40, -40, 0, [44, 36, 8], { mat: sm, lo: true, rz: kk * 0.5 }); m3S(K, '', kk * 26, 20, 0, [26, 30, 7], { mat: sm, lo: true, rz: -kk * 0.4 }); } m3S(K, '', 0, 0, 4, [12, 44, 12], { mat: sm }); m3S(K, '', 0, -52, 6, 14, { mat: sm }); });
      moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: MOSS3C.moss, flat: true }), x - 10, 306, Z + 24, { s: [24, 6, 14] }); }
    // braziers: cold coals, or green moonfire once the Hollow is lit
    for (const x of [700, 1300, 820, 1180]) { const y = x === 700 || x === 1300 ? 390 : 320; K.cyl({ x, y, z: Z + 40, r: 4, h: 18, col: '#4a4668' }); K.lathe({ x, y: y - 18, z: Z + 40, pts: [[0, 0], [10, 0], [17, -9], [16, -10], [0, -6]], col: '#4a4668', metal: 0.3 });
      if (L) { moss3M(K, MOSS3G.cone(), moss3G('#7dffb0', 2.6), x, y - 24, Z + 40, { s: [10, 22, 10] }); moss3Halo(x, y - 34, Z + 50, 50, '#7dffb0', 0.6); moss3Spot(x, y - 34, Z + 80, '#7dffb0', 1.2, 300); } else { m3S(K, '#ff6a3a', x, y - 26, Z + 40, [10, 3, 10], { em: '#ff6a3a', glow: 0.8 }); moss3Halo(x, y - 30, Z + 50, 18, '#ff8a4a', 0.3); } }
    // the door ring set in the facade, stairs, roots
    moss3M(K, MOSS3G.ring(), moss3Mat({ col: '#2e2a4a', tex: 'stone' }), 1000, 360, -50, { s: [104, 104, 50] });
    for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; moss3M(K, MOSS3G.box(), moss3G(MOSS_TEAL, 0.8, { base: '#9ad8d0' }), 1000 + Math.cos(a) * 96, 360 + Math.sin(a) * 96, -40, { s: [10, 2, 2], rz: -a }); }
    K.box({ x: 1000, y: 462, z: -110, w: 200, h: 206, d: 10, col: '#0a0716' });
    for (let i = 0; i < 3; i++) K.box({ x: 1000, y: 460 - i * 7 + 7, z: -30 - i * 16, w: 216 - i * 28, h: 9, d: 80, col: '#6a6690', tex: 'stone', r: 3 });
    for (const [x, w, l] of [[700, 60, 80], [1210, 70, 100], [840, 40, 50], [1100, 50, 60]]) moss3Curtain(K, { x, y: 180, z: Z - 20, w, len: l, n: 5 });
    for (const [x, l] of [[700, 200], [760, 140], [1240, 240], [1100, 120], [880, 180]]) moss3Vine(K, x, 180, l, Z - 10);
    for (const [x, y, r] of [[830, 66, 22], [1170, 64, 26], [1200, 74, 18]]) moss3M(K, MOSS3G.sph(), moss3Mat({ col: '#16463e', tex: 'leaves' }), x, y, Z - 160, { s: [r * 1.5, r * 1.2, r * 1.2] });
    // the roof-ledge wall with pilasters (under the stone ledge)
    K.box({ x: 1350, y: 460, z: -50, w: 300, h: 246, d: 60, col: '#4e4a6c', tex: 'stone', tile: 60, cast: true }); for (const x of [1214, 1486]) K.box({ x, y: 460, z: -16, w: 24, h: 246, d: 16, col: '#5e5a7c', tex: 'stone' });
    // the fallen statue head on its broken pillar
    K.box({ x: 1655, y: 460, z: -40, w: 50, h: 330, d: 50, col: '#5a5678', tex: 'stone', tile: 50, cast: true });
    const head = K.group({ x: 1480, y: 450, z: -170, rz: 0.4 }); K.into(head, () => { m3S(K, '#6a6690', 0, -50, 0, [60, 50, 50], { mat: moss3Mat({ col: '#6a6690', tex: 'stone' }) }); for (const k of [-1, 1]) moss3Smile(K, k * 22, -56, 46, 10, '#2a2448', true); moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: MOSS3C.moss, flat: true }), 0, -96, 0, { s: [44, 10, 34] }); });
    moss3Sign(K, 176, 460, -40, '← River');
    moss3Shrooms(K, 480, 460, -100, 1, MOSS_VIO); moss3Fern(K, { x: 600, y: 462, z: -60, s: 1.1 }); moss3Fern(K, { x: 1560, y: 462, z: -100 }); moss3Shrooms(K, 1760, 460, -80, 0.8, MOSS_TEAL); moss3Bells(K, { x: 360, y: 460, z: -80, h: 90, col: MOSS_BLUE }); moss3Reeds(K, { x: 1140, y: 460, z: -10, n: 4, h: 40, col: MOSS_TEAL }); moss3Rock(K, { x: 1530, y: 460, z: -40, s: 0.8 });
    for (let i = 0; i < 6; i++) K.box({ x: 560 + i * 170, y: 462, z: 30 + (i % 2) * 30, w: 22 + M3.hsh(i) * 12, h: 6, d: 16, col: '#6d6a8c', tex: 'stone', r: 2 });
    moss3Shaft(1000, -60, 470, 160, 300, -260, '#bcd8ff', 0.15, 0);
    moss3Spot(1000, 330, 40, MOSS_TEAL, 0.8, 360); moss3Spot(480, 400, -40, MOSS_VIO, 1.0, 280); moss3Spot(1655, 120, 40, '#bcd8ff', 0.7, 300); moss3Spot(1000, 120, 60, '#cfe0ff', 1.3, 520, { g: 0 }); moss3Spot(720, 300, 40, '#bcd8ff', 0.9, 420, { g: 0 }); moss3Spot(1300, 300, 40, '#bcd8ff', 0.9, 420, { g: 0 });
    moss3Fore(K, 0, 1900, 460, 8);
  },
});

// ---------- Hall of Moons (temple interior) ----------
SCENES.moss_shrine.crates.forEach((cr) => { cr.model3d = moss3StoneBlock; });
mossActor('moss_shrine', 'Stone Lever').model3d = (K) => { K.box({ x: 0, y: 0, w: 32, h: 14, d: 30, col: '#6a6690', tex: 'stone', r: 3 }); const arm = K.group({ y: -12, dynamic: true }); K.into(arm, () => { K.cyl({ x: 0, y: 0, r: 3, h: 40, col: '#8a86a8', metal: 0.3 }); m3S(K, '#c9a24a', 0, -42, 0, 6, { mat: moss3Mat({ col: '#c9a24a', metal: 0.8, rough: 0.3 }) }); }); K.anim(() => { arm.rotation.z = F('moss_gate') ? -0.5 : 0.5; }); };
moss3Haz('moss_shrine', [() => (K) => moss3PendulumH(K, 890, 30, 330), () => (K) => moss3PendulumH(K, 1360, 30, 320)]);
moss3Scene('moss_shrine', {
  key: () => mossKey() + F('moss_gate'), lights: 5, floorZ: [-280, 140],
  env: { sky: ['#06051a', '#141032'], fog: ['#141032', 1200, 4200], sun: ['#a8c4ff', 0.45, [0.4, 0.8, 0.6]], hemi: ['#7a7ad8', '#2a2040', 1.0], bloom: [0.75, 0.5, 0.7] },
  build(K) {
    const Z = -282, g = mossG(), lit = F('moss_gate') || mossLit();
    K.sky(['#06051a', '#141032']);
    K.box({ x: 850, y: 470, z: Z, w: 2000, h: 520, d: 16, col: '#2e2a48', tex: 'stone', tile: 90 });
    K.box({ x: 850, y: 38, z: Z + 14, w: 2000, h: 32, d: 14, col: '#3a3658', tex: 'stone' }); K.box({ x: 850, y: 460, z: Z + 14, w: 2000, h: 50, d: 14, col: '#26223e', tex: 'stone' });
    for (let i = 0; i < 26; i++) moss3Glyph(K, [0, 1, 2, 3, 2, 1][i % 6], 40 + i * 64, 22, Z + 22, 10, { glow: 0.3 + 0.6 * g });
    for (const k of [-1, 1]) { const m = K.box({ x: k < 0 ? -60 : 1760, y: 470, z: -80, w: 40, h: 520, d: 420, col: '#2a2644', tex: 'stone', tile: 90 }); m.rotation.y = k * 0.3; }
    K.box({ x: 850, y: 6, z: -70, w: 2000, h: 60, d: 440, col: '#221e3a', tex: 'stone', tile: 120 });
    for (const [x, d] of [[420, 1], [1180, -1], [1650, -1]]) K.rope({ pts: [[x, 0, Z + 24], [x + d * 40, 90, Z + 30], [x + d * 10, 170, Z + 26]], r: 7, col: '#3a2e4a' });
    for (let x = 60; x < 1700; x += 180) moss3Curtain(K, { x, y: 36, z: Z + 30, w: 40, len: 50 + M3.hsh(x) * 50, n: 4 });
    // arched niches with moth carvings
    for (const x of [700, 1240]) { K.box({ x, y: 414, z: Z + 18, w: 88, h: 76, d: 6, col: '#1a1630' }); moss3M(K, M3.geo('m3niche', () => new THREE.CylinderGeometry(44, 44, 6, 16, 1, false, -Math.PI / 2, Math.PI)), moss3Mat({ col: '#1a1630' }), x, 338, Z + 18, { rx: Math.PI / 2 }); moss3M(K, M3.geo('m3nicheR', () => new THREE.TorusGeometry(44, 4, 6, 16, Math.PI)), moss3Mat({ col: '#3a3658', tex: 'stone' }), x, 338, Z + 22, {}); K.picture({ x, y: 370, z: Z + 23, w: 60, h: 54, key: 'mothniche', alpha: true, glow: 0.3, draw(c, w, h) { c.translate(w / 2, h * 0.55); c.scale(0.17, 0.17); c.globalAlpha = 0.7; mossDrawMoonmoth(c, 0, 1); } }); }
    // the mural of the Moonmoth over the lantern, in a gilded frame
    K.box({ x: 740, y: 238, z: Z + 16, w: 376, h: 186, d: 8, col: '#c9a24a', metal: 0.7, rough: 0.35 });
    K.picture({ x: 740, y: 145, z: Z + 21, w: 360, h: 170, key: 'mural', glow: 0.1, draw(c, w, h) { c.fillStyle = vgrad(c, 0, h, ['#1a1e50', '#2a3470', '#1c2a50']); c.fillRect(0, 0, w, h); for (let i = 0; i < 30; i++) { c.fillStyle = 'rgba(255,250,220,.6)'; c.fillRect(hash(i) * w, hash(i + 4) * h * 0.55, 1.6, 1.6); } c.save(); c.translate(w / 2, 80); c.scale(0.36, 0.36); mossDrawMoonmoth(c, 0, 1); c.restore(); mossDrawLantern(c, w / 2, 112, 0.3, 'lit'); } });
    for (const [x, y] of [[552, 52], [928, 52], [552, 238], [928, 238]]) m3S(K, '#e8c860', x, y, Z + 24, 7, { mat: moss3Mat({ col: '#e8c860', metal: 0.8, rough: 0.3 }) });
    // pillars with capitals, and braziers that wake when the gate rises
    for (const x of [500, 980, 1380, 1560]) { K.cyl({ x, y: 460, z: -200, r: 22, h: 420, col: '#4a4668', tex: 'stone', tile: 60, seg: 12, cast: true }); K.box({ x, y: 64, z: -200, w: 60, h: 24, d: 60, col: '#5a5678', tex: 'stone', r: 3 }); K.box({ x, y: 460, z: -200, w: 56, h: 20, d: 56, col: '#5a5678', tex: 'stone', r: 3 }); }
    for (const x of [500, 980, 1380]) { K.lathe({ x, y: 248, z: -170, pts: [[0, 0], [8, 0], [24, -14], [22, -16], [0, -10]], col: '#c9a24a', metal: 0.7, rough: 0.35 });
      if (lit) { moss3M(K, MOSS3G.cone(), moss3G('#a0ffdc', 2.6), x, 236, -170, { s: [12, 26, 12] }); moss3Halo(x, 226, -150, 70, '#a0ffdc', 0.55); moss3Spot(x, 220, -120, '#a0ffdc', 1.4, 380); } }
    // idol niche (the secret sits on the shelf in it)
    K.box({ x: 355, y: 162, z: Z + 16, w: 142, h: 128, d: 10, col: '#3a3658', tex: 'stone', r: 6 }); K.box({ x: 355, y: 156, z: Z + 20, w: 130, h: 116, d: 6, col: '#221e3a' }); moss3Halo(355, 100, Z + 40, 70, '#6a4ad8', 0.35);
    // exit door, altar with candles
    K.box({ x: 104, y: 460, z: Z + 20, w: 60, h: 100, d: 8, col: '#4a4668', tex: 'stone', r: 3 }); moss3M(K, M3.geo('m3archS', () => new THREE.TorusGeometry(36, 6, 8, 16, Math.PI)), moss3Mat({ col: '#5a5678', tex: 'stone' }), 104, 386, Z + 26, {}); for (const k of [-1, 1]) K.box({ x: 104 + k * 36, y: 460, z: Z + 26, w: 12, h: 74, d: 12, col: '#5a5678', tex: 'stone' });
    K.box({ x: 1615, y: 460, z: -90, w: 110, h: 40, d: 80, col: '#7d7a9c', tex: 'stone', r: 3, cast: true }); K.box({ x: 1615, y: 420, z: -90, w: 130, h: 14, d: 90, col: '#8a86a8', tex: 'stone', r: 3 });
    for (const x of [1556, 1674]) { K.cyl({ x, y: 406, z: -70, r: 4, h: 30, col: '#efe6cc' }); moss3M(K, MOSS3G.cone(), moss3G('#ffd88a', 2.8, { pulse: false }), x, 376, -70, { s: [3.5, 9, 3.5] }); moss3Halo(x, 372, -60, 22, '#ffd88a', 0.6, { g: 0 }); }
    moss3Spot(1615, 360, -20, '#ffd88a', 1.2, 320, { fl: 1, g: 0 });
    // the pressure plates (thin moon, round moon) and the gate
    MOSS_PLATES.forEach((px, i) => { const pl = K.group({ x: px, y: 460, z: 0, dynamic: true }); let on = null, off = null; K.into(pl, () => { off = K.box({ x: 0, y: 2, w: 88, h: 8, d: 70, col: '#c9a24a', metal: 0.2, rough: 0.7, r: 2 }); on = K.box({ x: 0, y: 2, w: 88, h: 8, d: 70, mat: moss3G('#7dffb0', 1.2), r: 2 }); moss3Glyph(K, i ? 3 : 1, 0, -4, 36, 13, { ink: '#2a2448', glow: 0 }); });
      K.box({ x: px, y: 462, z: -48, w: 46, h: 52, d: 12, col: '#6a6690', tex: 'stone', r: 4 }); K.picture({ x: px, y: 434, z: -41.5, w: 40, h: 40, key: 'plateglyph' + i, basic: true, draw(c, w, h) { c.fillStyle = '#3a3658'; c.fillRect(0, 0, w, h); mossGlyph(c, i ? 3 : 1, w / 2, h / 2, 14, '#c9a24a'); } }); moss3M(K, MOSS3G.disc(), moss3Mat({ col: '#2a2448' }), 0, -2.3, 0, { s: [30, 1, 22], rx: Math.PI, parent: pl });
      const gl = K.glow({ x: px, y: 440, z: 20, r: 70, col: '#7dffb0', opacity: 0.5 }); K.anim(() => { const p2 = mossPlatePressed(px); on.visible = p2; off.visible = !p2; gl.visible = p2; pl.position.y = -(460 + (p2 ? 4 : 0)); }); });
    const gate = K.group({ x: 1470, y: 0, z: 0, dynamic: true }); K.into(gate, () => { for (let x = -16; x <= 16; x += 12) K.box({ x, y: 462, w: 8, h: 432, d: 10, col: '#8a86a8', metal: 0.4, rough: 0.5 }); K.box({ x: 0, y: 42, w: 60, h: 18, d: 30, col: '#6a6690', tex: 'stone', r: 3 }); });
    const lamps = MOSS_PLATES.map((px, i) => moss3M(K, MOSS3G.sph(), moss3Mat({ col: '#3a3658' }), 1470, 100 + i * 40, 14, { s: 10, parent: gate }));
    K.anim((t, dt) => { const open = F('moss_gate'); gate.position.y += ((open ? 420 : 0) - gate.position.y) * Math.min(1, dt * 2); lamps.forEach((l, i) => { l.material = mossPlatePressed(MOSS_PLATES[i]) ? moss3G('#7dffb0', 2) : moss3Mat({ col: '#3a3658' }); }); });
    // the wall carving (read it)
    K.box({ x: 820, y: 452, z: -160, w: 100, h: 110, d: 12, col: '#6a6690', tex: 'stone', r: 4, cast: true });
    K.picture({ x: 820, y: 396, z: -153, w: 86, h: 96, key: 'carving', glow: 0.25, draw(c, w, h) { c.fillStyle = '#6a6690'; c.fillRect(0, 0, w, h); mossGlyph(c, 1, w * 0.3, 20, 10, '#c8fff0'); mossGlyph(c, 3, w * 0.7, 20, 10, '#c8fff0'); c.fillStyle = 'rgba(30,24,50,.55)'; for (let i = 0; i < 6; i++) c.fillRect(10, 40 + i * 9, w - 20 - hash(i) * 20, 3); } });
    // light from the ceiling cracks, dust
    for (const x of [300, 900, 1400]) moss3Shaft(x + 30, 20, 460, 60, 120, -200, '#d2e6ff', 0.14, 120);
    K.motes({ x1: 0, x2: 1700, y1: 40, y2: 460, z1: -250, z2: 80, n: 50, col: '#e6f0ff', size: 4 });
    moss3MoonLantern(K, 740, 170, Z + 40, 0.3, () => 'lit', { chain: 30 });
    moss3Spot(740, 170, Z + 120, '#fff2c0', 1.0, 420, { g: 0 }); moss3Spot(300, 300, 40, '#c8d8ff', 0.8, 400, { g: 0 });
    moss3Clumps(K, 0, 1700, 460, -270, -230, 14, 5);
    moss3Flies(0, 1700, 100, 440, 20, { z1: -240, z2: 60, cols: ['#e6ff9a', '#c8fff0'] });
  },
});

// ---------- Moonwatch Climb (vertical cliff) ----------
mossActor('moss_climb', 'Moonwatch Summit').model3d = (K) => { for (const k of [-1, 1]) K.box({ x: k * 34, y: 0, w: 14, h: 90, d: 20, col: '#6a6690', tex: 'stone', r: 3 }); moss3M(K, M3.geo('m3sumArch', () => new THREE.TorusGeometry(34, 7, 8, 16, Math.PI)), moss3Mat({ col: '#6a6690', tex: 'stone' }), 0, -90, 0, {}); moss3M(K, MOSS3G.box(), moss3Mat({ col: '#bcd8ff', opacity: 0.2, emissive: '#bcd8ff', glow: 0.6, pulse: false }), 0, -55, -4, { s: [56, 110, 2] }); K.glow({ x: 0, y: -70, z: 8, r: 80, col: '#bcd8ff', opacity: 0.4 }); };
moss3Haz('moss_climb', [() => moss3WispH, () => moss3WispH, () => moss3WispH]);
moss3Scene('moss_climb', {
  key: mossKey, lights: 5,
  build(K) {
    moss3Jungle(K, { sc: this, x2: 1100, gy: 1420, moon: [700, -300, 60], seed: 8, canY: -200, farCy: -700 });
    // the cliff faces of Moonwatch: stacked strata ledges with moss, ferns and fungi
    for (const side of [-1, 1]) for (let y = 60, i = 0; y < 1500; y += 52, i++) { const h = (a) => M3.hsh(i * a + side * 3.3), w = 150 + h(1) * 90, x = side < 0 ? 40 + h(2) * 40 : 1060 - h(2) * 40;
      moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: i % 2 ? '#40395e' : '#4a4468', tex: 'stone', flat: true, rough: 0.95 }), x + side * 30, y + 26, -150 - h(3) * 60, { s: [w * 0.75, 40 + h(4) * 14, 150], ry: h(5) * 0.6, cast: true });
      if (i % 2) moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: '#2a7a64', tex: 'grass', flat: true }), x - side * w * 0.15, y - 8, -60, { s: [w * 0.4, 10, 50], ry: h(6) });
      if (h(7) > 0.6) moss3Curtain(K, { x: x - side * w * 0.3 - 20, y: y + 10, z: -30, w: 50, len: 40 + h(8) * 60, n: 4, amp: 3 });
      if (h(9) > 0.5) for (let k = 0; k < 4; k++) moss3M(K, MOSS3G.tip(), moss3G(MOSS_GLOWS[(i + k) % 6], 2.2), x - side * w * (0.1 + 0.1 * k), y + 10 + k * 6, -20, { s: 2.4 });
      if (i % 3 === 0) { moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: MOSS3C.moss, tex: 'grass', flat: true }), x - side * w * 0.3, y, 10, { s: [40, 7, 30] }); if (i % 2) moss3Fern(K, { x: x - side * w * 0.35, y: y + 2, z: 20, s: 0.55, col: '#245a50' }); else moss3Shroom(K, { x: x - side * w * 0.3, y, z: 30, s: 0.5, col: MOSS_GLOWS[i % 6] }); } }
    moss3Trunk(K, { x: 640, y: 1420, z: -420, r: 66, h: 1800, shelves: [[-300, 1, 24, MOSS_TEAL], [-700, -1, 20, MOSS_VIO], [-1100, 1, 22, MOSS_PINK]] });
    for (const [x, y, w, l] of [[600, 90, 70, 120], [40, 300, 60, 160], [980, 220, 60, 200], [700, 700, 50, 90], [60, 920, 60, 140]]) moss3Curtain(K, { x, y, z: -60, w, len: l, n: 6 });
    for (const [x, y, l] of [[120, 300, 200], [1000, 200, 260], [960, 760, 180], [140, 900, 220], [700, 1120, 140]]) moss3Vine(K, x, y, l, -40);
    // switchback lanterns
    for (const [x, y] of [[180, 1170], [990, 690], [200, 220]]) { K.cyl({ x, y: y - 40, z: -40, r: 1, h: 20, col: '#3a3350' }); moss3PaperLantern(K, x, y - 32, -40, '#ffc870', { r: 8 }); moss3Spot(x, y - 32, 20, '#ffc870', 1.2, 320, { g: 0 }); }
    moss3Sign(K, 980, 160, -40, 'Summit ↑');
    moss3Shrooms(K, 600, 1420, -80, 1, MOSS_VIO); moss3Fern(K, { x: 900, y: 1422, z: -60, s: 1.2 }); moss3Fern(K, { x: 260, y: 1422, z: -60 }); moss3Bells(K, { x: 460, y: 1420, z: -60, h: 90, col: MOSS_PINK }); moss3Reeds(K, { x: 800, y: 1420, z: -40, n: 5, col: MOSS_TEAL });
    // rope-bridge end at the bottom
    for (const x of [60, 200]) moss3Post(K, x, 1420, -40, 90, 5);
    K.rope({ pts: [[-40, 1340, -40], [60, 1345, -40], [130, 1356, -40], [200, 1340, -40]], r: 2.2, col: MOSS3C.rope });
    for (let x = 10; x < 200; x += 18) K.box({ x, y: 1380, z: -40, w: 14, h: 4, d: 40, col: MOSS3_PLANK[(x / 18 | 0) % 3] });
    K.motes({ x1: 0, x2: 1100, y1: 0, y2: 1400, z1: -300, z2: 100, n: 40, col: '#cfe8ff', size: 5 });
    moss3Mist(-500, 1600, 1420, 80, -100, '#7ad8d0', 0.16, 1.2); moss3Mist(-500, 1600, 780, 160, -300, '#6aa0c8', 0.14, 0.8);
    moss3Shaft(560, -200, 1420, 150, 360, -380, '#bcd8ff', 0.14, -80);
    moss3Flies(100, 1000, 100, 1400, 40, { z1: -300, z2: 80 });
    moss3Fore(K, 0, 1100, 1420, 9);
  },
});

// ---------- Moonwatch Summit (the shadow, the lamps, the lantern) ----------
MOSS_LAMPS.forEach((l, i) => { mossActor('moss_summit', l.name).model3d = (K) => {
  K.cyl({ x: 0, y: 0, r: 5, h: 70, col: '#5a5678', tex: 'stone' }); K.box({ x: 0, y: 0, w: 32, h: 8, d: 24, col: '#5a5678', tex: 'stone', r: 2 });
  K.lathe({ x: 0, y: -70, pts: [[0, 0], [8, 0], [16, -10], [18, -24], [15, -26], [0, -18]], col: '#6a6690', metal: 0.2 });
  const on = K.group({ dynamic: true, when: () => F('moss_lamp' + i) }); K.into(on, () => { m3S(K, '#f4ff9e', 0, -90, 0, [7, 6, 6], { em: '#eaff80', glow: 3 }); K.glow({ x: 0, y: -90, z: 10, r: 130, col: '#aaffc8', opacity: 0.6 }); });
  const off = K.group({ dynamic: true, when: () => !F('moss_lamp' + i) }); K.into(off, () => m3S(K, '#3a3a50', 0, -84, 0, [10, 4, 10]));
}; });
mossActor('moss_summit', 'Gloomble').model3d = (K) => moss3Gloomble(K, () => { const B = MOSS_BOSS; return { float: true, angry: !B.cornered && B.flinch <= 0, scared: B.cornered || B.flinch > 0, lookX: clamp((P.x - B.x) / 300, -1, 1), shrink: B.flee > 0 ? 1 - B.flee * 0.7 : 1 }; });
mossActor('moss_summit', 'Gloomble ').model3d = moss3Back((K) => moss3Gloomble(K, () => ({ goggles: true, happy: true })), -52);
mossActor('moss_summit', 'Moonmoth').model3d = (K) => moss3Moonmoth(K, 0.75);
moss3Lights('moss_summit', (s) => { const l = MOSS_LAMPS.find((m) => m.x === s[0]); if (l) return F('moss_lamp' + MOSS_LAMPS.indexOf(l)) ? '#aaffc8' : '#4a8a7a'; if (s[0] === 850 && s[1] === 230) return F('moss_glass_in') ? '#fff2c0' : '#8aa0d8'; if (Math.abs(s[0] - MOSS_BOSS.x) < 2) return '#8a5ad8'; return '#ffd8a0'; });
moss3Scene('moss_summit', {
  key: () => mossKey() + F('moss_boss_done'), lights: 5,
  get env() { return mossLit() ? { sky: ['#0c1450', '#24408a', '#3c6aa8', '#5a8ab0'], fog: ['#2a4a7a', 1200, 7000], sun: ['#e8f0ff', 1.1, [-0.2, 0.9, 0.5]], hemi: ['#7a8ae0', '#2a5a50', 0.9], bloom: [0.6, 0.5, 0.72] }
    : { sky: ['#03030e', '#0a0c26', '#141c3e', '#1c2a4a'], fog: ['#0e1a30', 900, 6000], sun: ['#9fb8ff', 0.4, [-0.2, 0.9, 0.5]], hemi: ['#3a4a9a', '#142a30', 0.4], env: 0.12, bloom: [0.9, 0.6, 0.6], exposure: 1.1 }; },
  build(K) {
    const L = mossLit();
    moss3Sky(K, { moon: [770, 60, 70], stars: 420, stops: L ? ['#0c1450', '#24408a', '#3c6aa8', '#5a8ab0'] : ['#03030e', '#0a0c26', '#141c3e', '#1c2a4a'] });
    moss3Carpet(K, this, '#3a3a5e', '#ffffff');
    moss3FarGround(K, 0, 1700, 470, '#141a34');
    // the view from the top: the canopy of the whole Hollow far below, glowing
    for (let i = 0; i < 60; i++) { const h = (a) => M3.hsh(i * a + 11), x = -2500 + h(1) * 7000, z = -1500 - h(2) * 3000; moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: L ? '#1f5e4e' : '#0c2228', tex: 'leaves', flat: true }), x, 560 + h(3) * 80, z, { s: [200 + h(4) * 200, 120, 160] }); moss3Halo(x, 470 + h(5) * 60, z + 150, 40 + h(6) * 40, MOSS_GLOWS[i % 6], L ? 0.7 : 0.3); }
    for (let i = 0; i < 6; i++) { const x = -1200 + i * 900; K.cyl({ x, y: 700, z: -5200, r: 0, rb: 900, h: 1200 + M3.hsh(i) * 800, col: '#10183a', seg: 6, flat: true, cast: false }); }
    // flagstone dais, broken pillars, roots
    for (let i = 0; i < 14; i++) K.box({ x: 580 + i * 42, y: 461, z: -20 - (i % 3) * 40, w: 40, h: 4, d: 38, col: '#6a6690', tex: 'stone', r: 2 });
    for (const [x, h, br] of [[200, 150, 1], [1010, 90, 0], [1380, 200, 1], [1660, 120, 0], [40, 80, 1]]) { K.cyl({ x, y: 460, z: -160, r: 20, h, col: '#4e4a6c', tex: 'stone', seg: 10, cast: true }); K.box({ x, y: 460 - h + 6, z: -160, w: 52, h: 12, d: 52, col: '#5e5a7c', tex: 'stone', r: 3 }); if (br) moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: MOSS3C.moss, flat: true }), x, 460 - h - 8, -160, { s: [26, 8, 26] }); else moss3Vine(K, x + 14, 460 - h, h - 20, -140); }
    // the stone arch the lantern hangs from
    for (const k of [-1, 1]) K.box({ x: 850 + k * 110, y: 460, z: -60, w: 44, h: 320, d: 60, col: '#5a5678', tex: 'stone', tile: 60, r: 5, cast: true });
    moss3M(K, M3.geo('m3sArch', () => new THREE.TorusGeometry(110, 24, 8, 24, Math.PI)), moss3Mat({ col: '#5a5678', tex: 'stone' }), 850, 140, -60, { cast: true });
    [1, 2, 3, 2, 1].forEach((id, i) => moss3Glyph(K, i === 2 ? 3 : id, 770 + i * 40, 150 - Math.sin(i / 4 * Math.PI) * 60 - 10, -30, 12, { glow: 0.9 }));
    moss3MoonLantern(K, 850, 170, -40, 1, () => (L ? 'lit' : F('moss_glass_in') ? 'glass' : 'cracked'), { chain: 1 });
    // during the fight, shadow smothers the lantern
    const smoke = K.group({ dynamic: true, when: () => !mossLit() && F('moss_boss_on') && !F('moss_boss_done') }), puffs = [];
    K.into(smoke, () => { for (let i = 0; i < 7; i++) puffs.push(m3S(K, '#1e0e3c', 850, 220, -10, 42, { mat: moss3Mat({ col: '#1e0e3c', opacity: 0.6 }), cast: false })); });
    K.anim((t) => puffs.forEach((p, i) => p.position.set(850 + Math.sin(t * 2 + i) * 34, -(220 + Math.cos(t * 1.7 + i) * 34), -10 + i * 3)));
    // the burrow hole under the roots
    moss3M(K, MOSS3G.disc(), moss3Mat({ col: '#020108' }), 1150, 459, 10, { s: [58, 1, 40], rx: Math.PI });
    moss3M(K, MOSS3G.ring(), moss3Mat({ col: '#2a2036', tex: 'bark' }), 1150, 458, 10, { s: [60, 42, 12], rx: Math.PI / 2 });
    for (const k of [-1, 1]) K.rope({ pts: [[1150 + k * 30, 470, -60], [1150 + k * 60, 440, -20], [1150 + k * 90, 458, 30]], r: 8, col: '#3a2c4a' });
    moss3Shrooms(K, 420, 460, -80, 0.8, MOSS_VIO); moss3Shrooms(K, 1600, 460, -60, 0.9, MOSS_PINK); moss3Fern(K, { x: 1250, y: 462, z: -60 }); moss3Fern(K, { x: 120, y: 462, z: -80, s: 1.1 }); moss3Bells(K, { x: 330, y: 460, z: -60, h: 80, col: MOSS_BLUE }); moss3Bells(K, { x: 1480, y: 460, z: -80, h: 100, col: MOSS_PINK }); moss3Reeds(K, { x: 690, y: 460, z: 20, n: 5, col: MOSS_TEAL });
    K.grass({ x1: 360, x2: 560, y: 460, z1: -60, z2: 40, col: '#4f8a6a', n: 40, h: 34 });
    moss3Mist(-1000, 2700, 520, 160, -900, '#5a7ab0', 0.2, 0.5); moss3Mist(-400, 2100, 455, 40, 50, '#8ab8d8', 0.12, 1.2);
    if (L) { moss3Flies(0, 1700, 100, 450, 70, { z1: -400, z2: 100 }); moss3Shaft(850, 220, 470, 120, 420, -70, '#fff2c0', 0.09, 0); } else moss3Flies(0, 1700, 100, 450, 12, { z1: -300, z2: 80 });
  },
});

// ---------- Gloomble's Burrow (dark) ----------
mossActor('moss_burrow', 'Gloomble').model3d = moss3Back((K) => moss3Gloomble(K, () => ({ scared: !F('moss_gloom_talk') })), -52);
moss3Lights('moss_burrow', (s) => (s[0] === 900 && s[1] === 380 ? '#fff4b0' : s[2] >= 200 ? '#fff6c8' : '#7fe8dc'));
moss3Scene('moss_burrow', {
  key: () => mossKey() + F('moss_gloom_happy'), lights: 0, floorZ: [-320, 140],
  env: { sky: ['#06030e', '#120a22'], ground: '#1a1228', fog: ['#160e2a', 900, 3000], sun: ['#9a8aff', 0.3, [0.3, 0.9, 0.4]], hemi: ['#8a6ac8', '#3a2430', 1.0], env: 0.15, bloom: [0.8, 0.55, 0.62], exposure: 1.2 },
  build(K) {
    const L = mossLit(), Z = -322;
    K.sky(['#06030e', '#120a22']);
    moss3Carpet(K, this, '#3a2a40', '#ffffff');
    // earthen walls with strata, pebbles; roots hanging through the ceiling
    for (let y = 30, i = 0; y < 470; y += 38, i++) K.box({ x: 650, y: y + 40, z: Z - (i % 2) * 10, w: 1900, h: 40, d: 30, col: i % 2 ? '#5a4468' : '#664c70', tex: 'stone', tile: 120, r: 6 });
    for (let i = 0; i < 40; i++) m3S(K, '#4a3a5a', M3.hsh(i * 1.3) * 1300, 40 + M3.hsh(i * 2.9) * 400, Z + 20, [4 + M3.hsh(i) * 7, 3 + M3.hsh(i + 1) * 4, 4], { lo: true, flat: true, cast: false });
    K.box({ x: 650, y: 20, z: -100, w: 1900, h: 80, d: 460, col: '#2a2036', tex: 'stone', tile: 120 });
    for (let i = 0; i < 9; i++) { const x = 60 + i * 150; K.rope({ pts: [[x, -10, -150], [x + 40, 80, -140], [x + 10 + M3.hsh(i) * 40, 150 + M3.hsh(i + 2) * 80, -130]], r: 6 - (i % 3), col: '#3a2c4a' }); }
    for (const k of [-1, 1]) { const m = K.box({ x: k < 0 ? -40 : 1340, y: 470, z: -100, w: 40, h: 520, d: 460, col: '#2e2240', tex: 'stone', tile: 90 }); m.rotation.y = k * 0.3; }
    // the hole in the ceiling: dark sky, or the lantern's light pouring in once lit
    moss3M(K, MOSS3G.disc(), moss3Mat({ col: L ? '#fff6c8' : '#0a0818', emissive: L ? '#fff6c8' : undefined, glow: L ? 2 : 0, pulse: false }), 900, 58, -80, { s: [70, 1, 50] });
    moss3M(K, MOSS3G.ring(), moss3Mat({ col: '#2a2036', tex: 'bark' }), 900, 60, -80, { s: [72, 52, 14], rx: Math.PI / 2 });
    if (L) moss3Shaft(900, 60, 460, 140, 260, -80, '#fff2c0', 0.28, 30);
    // Gloomble's moss bed, pillow, blanket, rug, stool
    for (let k = 0; k < 3; k++) moss3M(K, MOSS3G.cyl(), moss3Mat({ col: ['#3a2d66', '#5a4a9a', '#2a2046'][k], tex: 'fabric' }), 640, 459.5 - k * 0.6, -80, { s: [120 - k * 30, 1, 60 - k * 14] });
    moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: '#1f3a3a', tex: 'grass', flat: true }), 900, 456, -120, { s: [110, 18, 60], cast: true });
    for (let i = 0; i < 10; i++) m3S(K, '#2a4a48', 810 + i * 20, 442 + M3.hsh(i) * 6, -100, [12, 5, 10], { lo: true });
    moss3M(K, MOSS3G.rbox(), moss3Mat({ col: '#6a5aa0', tex: 'fabric' }), 985, 431, -120, { s: [50, 22, 34] });
    moss3M(K, MOSS3G.rbox(), moss3Mat({ col: '#3a2d66', tex: 'fabric' }), 880, 440, -96, { s: [120, 8, 50] });
    K.cyl({ x: 1075, y: 460, z: -60, r: 15, h: 30, col: '#4a3a2a', tex: 'bark' }); K.cyl({ x: 1075, y: 430, z: -60, r: 17, h: 6, col: '#5a4a3a', tex: 'planks' });
    // the shelf of dark treasures (the shelf is a platform)
    for (let i = 0; i < 4; i++) if (i !== 2) K.lathe({ x: 411 + i * 36, y: 330, z: -36, pts: [[0, -30], [8, -30], [11, -16], [11, 0], [0, 0]], col: ['#2a2046', '#1a1630', '#3a2d66', '#2a2046'][i], rough: 0.2, metal: 0.2 });
    for (const [x, y, r] of [[300, 452, 9], [318, 454, 6], [1100, 450, 8], [360, 456, 5]]) m3S(K, '#1a1430', x, y, -30, [r * 1.3, r, r], { mat: moss3Mat({ col: '#1a1430', rough: 0.15, metal: 0.3 }) });
    // the scribbled drawings (read them): a lantern beam burning a little shadow
    K.picture({ x: 620, y: 305, z: Z + 32, w: 120, h: 90, key: 'scrib1b', glow: 0.09, draw(c, w, h) { c.fillStyle = '#b3a88e'; c.fillRect(0, 0, w, h); c.save(); c.translate(36, 33); mossGlyph(c, 3, 0, 0, 14, '#c9a24a'); c.restore(); c.strokeStyle = '#c9a24a'; c.lineWidth = 3; c.beginPath(); c.moveTo(50, 43); c.lineTo(90, 75); c.stroke(); c.fillStyle = '#2a1f4c'; c.beginPath(); c.arc(96, 74, 10, 0, 7); c.fill(); c.fillStyle = '#fff4b0'; c.fillRect(92, 70, 3, 3); c.fillRect(98, 70, 3, 3); } });
    K.picture({ x: 735, y: 310, z: Z + 32, w: 70, h: 60, key: 'scrib2b', glow: 0.09, draw(c, w, h) { c.fillStyle = '#b3a88e'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e8524a'; c.lineWidth = 3; c.beginPath(); c.moveTo(10, 10); c.lineTo(60, 50); c.moveTo(60, 10); c.lineTo(10, 50); c.stroke(); } });
    for (const [x, y] of [[566, 262], [674, 262], [706, 282], [764, 282]]) m3S(K, '#8a7a9a', x, y, Z + 36, 2.5, { cast: false });
    // faint glow lichen (Gloomble keeps it trimmed), glow-worm threads
    for (let i = 0; i < 30; i++) moss3M(K, MOSS3G.tip(), moss3G(i % 3 ? MOSS_TEAL : MOSS_VIO, 2), M3.hsh(i * 7.1) * 1300, 40 + M3.hsh(i * 3.3) * 360, Z + 24, { s: 2.6 });
    for (let x = 30; x < 1300; x += 70) if (M3.hsh(x * 0.71 + 7) > 0.35) moss3Curtain(K, { x, y: 60, z: -120 - M3.hsh(x) * 150, w: 10, len: 40 + M3.hsh(x * 1.3) * 140, n: 1, col: '#c8d8ff', tip: '#9ff0ff', amp: 2 });
    moss3Shrooms(K, 200, 460, -60, 0.7, MOSS_VIO); moss3Shrooms(K, 1180, 460, -60, 0.6, MOSS_TEAL);
    // a tangle of roots in front hiding the secret stash
    for (let i = 0; i < 7; i++) K.rope({ pts: [[1180 + i * 18, 520, 110], [1200 + i * 14, 440 - (i % 3) * 20, 120], [1260 + i * 10, 400 + (i % 2) * 30, 110], [1320, 380, 100]], r: 7 - (i % 3), col: '#2a1e36' });
    moss3Flies(0, 1300, 120, 440, L ? 40 : 10, { z1: -280, z2: 60, cols: ['#9ff0ff', '#c8b8ff'] });
  },
});

// ============================================================
// GLOWMOSS HOLLOW v3 — "The Moon Lantern and the Shadow-Machine"
// The lantern goes out the moment you land. Catch the five Moon-fireflies,
// earn Moonglow, face the shadow on the summit… and find out the jolly
// travelling lantern-polisher is a collector with a Gloom Engine.
// ============================================================
const MOSS_HOOK = { bright: 0, lamp: 0, flicker: 0, thorns: 0, zx: 700, zy: 330, run: false };
const MOSS_GLOW = { until: -1, at: -9 };
const mossGlyphOn = () => T < MOSS_GLOW.until;
const mossGlyphFade = () => clamp((MOSS_GLOW.until - T) / 1.5, 0, 1);
const mossEvid = () => ['print', 'oil', 'crate'].filter((k) => F('moss_evid_' + k)).length;
const MOSS_BUFFO = { skin: '#f2c8a2', hair: 'tuft', hairColor: '#8a4a2a', hat: 'tophat', hatColor: '#6a3a5a', shirt: '#fff3d6', pattern: 'stripe', extra: 'apron', extraColor: '#e8a04a', pants: '#5a4a6a', shoes: '#4a3424', mustache: '#8a4a2a', body: 'round', eyes: 'happy', brows: true, scarf: '#e8524a' };
const MOSS_BUFFO_COLLECTOR = { ...MOSS_BUFFO, shirt: '#5a6274', pattern: 'stripe', extra: 'vest', extraColor: '#3a4256', hat: 'goggles', hatColor: '#c9a24a', pants: '#2a2838', scarf: '#c9a24a', eyes: 'sleepy' };


// ---------- the power: Moonglow ----------
function mossGlowIcon(c) {
  const rg = c.createRadialGradient(32, 32, 2, 32, 32, 30); rg.addColorStop(0, 'rgba(220,255,240,.95)'); rg.addColorStop(0.45, 'rgba(120,240,210,.55)'); rg.addColorStop(1, 'rgba(120,240,210,0)');
  c.fillStyle = rg; circ(c, 32, 32, 30); c.fill();
  c.beginPath(); c.arc(32, 32, 15, Math.PI * 0.3, Math.PI * 1.7); c.arc(38, 32, 12, Math.PI * 1.62, Math.PI * 0.38, true); c.closePath(); fs(c, '#fff6c8', 2.5);
  c.fillStyle = '#fff'; for (const [x, y] of [[50, 14], [12, 48], [52, 46]]) { star(c, x, y, 4, 1.4); c.fill(); }
}
POWERS.moss_glow = {
  name: 'Moonglow', island: 'moss', color: '#a8ffe0', cooldown: 1.2,
  desc: 'Moon-firefly light lives in your hands now. In dark places it lights up much more around you. Press Q to flash: hidden glyph stones appear for a few seconds, and shadow creatures flinch away.',
  mods: { light: 360 },
  icon: mossGlowIcon,
  use() { mossGlowFlash(); },
};
function mossGlowFlash() {
  MOSS_GLOW.until = T + 6; MOSS_GLOW.at = T;
  flash('#d8fff0', 0.42); sfx('magic');
  burst(P.x, P.y - 60, ['#c8fff0', '#ffffff', '#9ff0ff', '#f4ff9e'], 16, 220); sparkle(P.x, P.y - 60, '#c8fff0', 12);
  let scared = 0;
  for (const h of hazards) if (h.mossShadow && Math.hypot((h.x || 0) - P.x, (h.y || 0) - (P.y - 50)) < 420) { h.stun = 2.8; scared++; }
  if (scared && !F('moss_scare_tip')) { setF('moss_scare_tip'); toast('The shadow creature freezes in the light!'); }
  if (scene && (scene.plats || []).some((p) => p.glyph) && !F('moss_glyph_tip')) { setF('moss_glyph_tip'); toast('Glyph stones! They fade after a few seconds. Flash again to keep them.'); }
}
// shadow hazards freeze for a moment when Moonglow flashes
function mossShadowify(h) { const u = h.update; h.mossShadow = true; h.update = function (dt) { if (this.stun > 0) { this.stun -= dt; return; } u.call(this, dt); }; const d = h.draw; if (d) h.draw = function (c) { if (this.stun > 0) c.globalAlpha = 0.45; d.call(this, c); c.globalAlpha = 1; }; return h; }
// hidden glyph stone platforms: only there while Moonglow's flash lasts
function mossGlyphPlat(x, y, w, gid = 2) { return { x, y, w, s: 'stone', glyph: true, gid, cond: mossGlyphOn, draw: mossGlyphPlatDraw, model3d: moss3GlyphPlat }; }
function mossGlyphPlatDraw(c, p) {
  const k = mossGlyphFade(); if (k < 1 && Math.sin(T * 22) > 0.2) return;
  mossGlow(c, p.x + p.w / 2, p.y + 6, p.w * 0.8, '#9ff0e0', 0.5);
  rr(c, p.x, p.y, p.w, 16, 6); fs(c, '#5ecab4', 2.5); c.fillStyle = 'rgba(255,255,255,.35)'; rr(c, p.x + 4, p.y + 2, p.w - 8, 4, 2); c.fill();
  mossGlyph(c, p.gid, p.x + p.w / 2, p.y + 9, 6, '#fff6c8');
}
// faint glyph marks show where hidden stones wait (2D)
function mossGlyphHints2D(c, sc) { if (mossGlyphOn()) return; for (const p of sc.plats || []) if (p.glyph) { c.globalAlpha = 0.28 + 0.12 * Math.sin(T * 2 + p.x); mossGlyph(c, p.gid, p.x + p.w / 2, p.y + 6, 8, '#9ff0e0'); c.globalAlpha = 1; } }

// ---------- Sparkbert, the hidden pet ----------
PETS.moss_sparkbert = {
  name: 'Sparkbert', desc: 'Tansy’s tiny pet firefly. He blinks twice when he’s happy, which is nearly always now.', price: 0, where: 'Glowmoss Hollow bonus quest', fly: true,
  lines: ['Blink blink! (He’s happy.)', 'Bzzz… blink… blink!', '*does a tiny loop-the-loop*', 'Blink-blink-blink! (Very happy.)', '*glows extra bright for you*'],
  model3d(K, pet) {
    const g = K.group({ dynamic: true }), wings = []; let tail;
    K.into(g, () => {
      K.sphere({ x: -5, y: 0, z: 0, r: 6, col: '#3a3560', rough: 0.5 });
      K.sphere({ x: 3, y: 1, z: 0, r: 4.5, col: '#4a4678', rough: 0.5 });
      for (const k of [-1, 1]) K.sphere({ x: 5.5, y: -1, z: k * 2.6, r: 1.6, col: '#ffffff', glow: 0.6 });
      tail = K.sphere({ x: -11, y: 2, z: 0, r: 5.5, mat: new THREE.MeshStandardMaterial({ color: '#f4ff9e', emissive: '#eaff80', emissiveIntensity: 2, roughness: 0.4 }) });
      for (const k of [-1, 1]) { const w = K.group({ x: -3, y: -5, z: k * 2, dynamic: true }); wings.push(w); K.into(w, () => K.sphere({ x: 0, y: -5, z: 0, r: 4, sy: 1.6, sz: 0.3, col: '#e8f4ff', opacity: 0.7 })); }
      K.glow({ x: -11, y: 2, z: 4, r: 34, col: '#eaff90', opacity: 0.75 });
    });
    return (t) => { wings.forEach((w, i) => { w.rotation.x = (i ? -1 : 1) * (0.6 + Math.sin(t * 40) * 0.5); }); const b = (t % 2.2) < 0.18 || ((t % 2.2) > 0.32 && (t % 2.2) < 0.5); if (tail && tail.material) tail.material.emissiveIntensity = b ? 4 : 1.4; g.rotation.z = Math.sin(t * 3) * 0.15; };
  },
  draw(c, t) { c.save(); c.translate(0, -10); mossDrawMoonfly(c, t, 3, 0.8); c.restore(); },
};

// ---------- badges ----------
BADGES.moss_wrangler = { name: 'Firefly Wrangler', desc: 'Caught all five Moon-fireflies of Glowmoss Hollow.' };
BADGES.moss_raft = { name: 'River Runner', desc: 'Rode Thornwater Rapids all the way without a single splash.' };
BADGES.moss_engine = { name: 'Lights On!', desc: 'Switched off the Gloom Engine for good.' };   // badge text is on show from the start: it must not name the culprit
BADGES.moss_flawless = { name: 'Untouchable Glow', desc: 'Beat the Gloom Engine without getting hit once.' };
BADGES.moss_friend = { name: 'Friend in the Dark', desc: 'Helped Gloomble see the light without tears.' };
BADGES.moss_puns = { name: 'Groan-Worthy', desc: 'Made Grandmother Gnarl laugh three times in a row without a single dud joke.', secret: true };

// ---------- pages from two very different field books ----------
SAGA.moss_file1 = { n: 4, island: 'moss', style: 'letter', title: 'A blank space on the map',
  text: 'Census of Glowmoss Hollow. Year 62. One adult Moonmoth. Three young.\n\nRoost: ___________________\n\nNo, I didn’t forget. I have sixty-two maps in this drawer. The only one I’m certain about is the one where I left a blank.\n\nOld Wick\n\n(There’s a tiny black pawprint alongside his name.)' };
SAGA.moss_file2 = { n: 5, island: 'moss', style: 'book', title: 'A collector’s price list',
  text: 'A jewel beetle, one copper.\nA singing beetle, two.\nThe ONLY singing beetle, fifty.\n\nA Moonmoth? Enough for a velvet travelling case with a little bed for me and a much bigger one for my moustache.\n\nNo charge for children under three. No tapping on the glass. — B.' };
function mossFilePick(key, x, y, file, o = {}) {
  return { key, x, y, secret: !!o.secret, hidden: !!o.hidden, cond: o.cond, onGet() { sagaFile(file); sfx('page'); if (o.onGet) o.onGet(); },
    draw(c, t) { c.save(); c.rotate(Math.sin(t * 2 + x) * 0.15); rr(c, -14, -18, 28, 36, 3); fs(c, '#efe6cc', 2.5); c.strokeStyle = 'rgba(34,28,53,.4)'; c.lineWidth = 1.5; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-9, -8 + i * 7); c.lineTo(9, -8 + i * 7); c.stroke(); } mossMark(c, 0, -14, 6); c.restore(); },
    model3d(K) { const g = K.group({ dynamic: true }); K.into(g, () => { K.picture({ x: 0, y: 0, z: 0, w: 34, h: 44, key: 'buffonote', glow: 0.5, draw(c, w, h) { c.fillStyle = '#efe6cc'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(34,28,53,.45)'; c.lineWidth = 2; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(6, 18 + i * 5); c.lineTo(w - 6, 18 + i * 5); c.stroke(); } mossMark(c, w / 2, 9, 6); } }); K.glow({ x: 0, y: 0, z: -4, r: 46, col: '#ffd25a', opacity: 0.5 }); }); K.anim((t) => { g.rotation.y = Math.sin(t * 1.6 + x) * 0.6; }); } };
}
// Buffo’s mark. His gilded capital B has two very conspicuous antennae.
function mossMark(c, x, y, r, col = '#c9a24a') {
  c.save(); c.translate(x, y); c.lineWidth = Math.max(1.5, r * .18); c.strokeStyle = col;
  c.beginPath(); c.moveTo(-r * .55, r * .76); c.lineTo(-r * .55, -r * .65);
  for (const k of [-.65, .05]) { c.moveTo(-r * .55, k * r); c.bezierCurveTo(r, (k - .4) * r, r, (k + 1) * r, -r * .55, (k + .7) * r); }
  c.moveTo(-r * .55, -r * .6); c.lineTo(-r, -r); c.moveTo(-r * .55, -r * .6); c.lineTo(0, -r); c.stroke(); c.restore();
}
function moss3Mark(K, x, y, z, r, o = {}) { K.picture({ x, y, z, w: r * 2.4, h: r * 2.4, key: 'buffomark' + (o.col || ''), alpha: true, glow: o.glow ?? 0.3, draw(c, w, h) { mossMark(c, w / 2, h / 2, w * 0.38, o.col || '#d8b860'); } }); }

// ---------- save upgrade: old progress here gets a clean replay of the new story ----------
const MOSS_ITEMS = () => Object.keys(ITEMS).filter((k) => k.startsWith('moss_'));
function mossOldProgress() { return Object.keys(S.flags).some((k) => /^moss_/.test(k) && k !== 'moss_seen' && S.flags[k]); }
function mossResetIsland() {
  for (const k of Object.keys(S.flags)) if (/^(moss_|zone_moss_)/.test(k) && k !== 'moss_seen') delete S.flags[k];
  S.inv = S.inv.filter((id) => !id.startsWith('moss_'));
  for (const k of Object.keys(S.collected)) if (/^moss_(ffp_|berry|glowcapp|rubbotp|sparkbertp|shellp|filep|hammerp)/.test(k)) delete S.collected[k];
  for (const k of Object.keys(S.objs || {})) if (k.startsWith('moss_')) delete S.objs[k];
  if (S.saga) S.saga = S.saga.filter((id) => !id.startsWith('moss_'));
  setF('moss_v3'); saveGame(); loadCrates();
}
function mossUpgradeCheck() {
  if (F('moss_v3')) return false;
  if (!mossOldProgress() && !S.stamps.includes('moss')) { setF('moss_v3'); return false; }
  const done = S.stamps.includes('moss');
  say([[null, 'Glowmoss Hollow has a brand-new story! The lantern, the fireflies, the shadow… and somebody new who is not what he seems.'],
    { choices: done ? [
      ['Play the new story (your stamp, coins and outfit stay)', [() => { mossResetIsland(); mossGo3Land(); }]],
      ['Not now, just look around', [() => setF('moss_v3_later'), [null, 'You can start the new story any time: talk to Tansy by the Kitefish.']]],
    ] : [['Start the new story (your coins stay)', [() => { mossResetIsland(); mossGo3Land(); }]]] }]);
  return true;
}
function mossGo3Land() { goScene('moss_landing', { x: 420, y: 460 }, true); }

// ---------- where to look next (short, for the HUD) ----------
function mossNextFirefly3() {
  if (!F('moss_ff_garden')) return 'the Bouncecap Garden';
  if (!F('moss_ff_grotto')) return 'Webhollow Grotto';
  if (!F('moss_ff_pond')) return 'Croakmire Pond';
  return 'the Moonwell, past the temple';
}
function mossObjective() {
  if (!F('moss_v3') || F('moss_epilogue')) return mossGoal3();
  if (mossLit()) return S.collected.moss_filep1 ? 'Talk to Old Wick on Moonwatch Summit.' : 'Sign Wick’s census at the summit.';
  if (!F('moss_hook')) return 'Keep the thorns away from Zip!';
  if (!F('moss_met_wick')) return 'Who keeps the Moon Lantern?';
  if (mossFF() < 4) return `Bring the Moon-fireflies together • ${mossFF()}/5`;
  if (!F('moss_rite') && !F('moss_census')) return mossStudyHint();
  if (!F('moss_rite')) return 'Find Old Wick beneath the village.';
  if (mossFF() < 5) return 'Find the last firefly beyond the thorns.';
  if (!F('moss_boss_done')) return 'Find the shadow on Moonwatch Summit.';
  if (!F('moss_gloom_happy')) return 'Could the shadow need your help?';
  if (!F('moss_reveal')) return 'Find out who gave Gloomble that hammer.';
  if (!F('moss_rapids_done')) return 'Catch the cart before the falls!';
  if (!F('moss_mboss_done')) return mossMBActive() ? 'Shut down the Gloom Engine!' : 'Help Gloomble guide the Moonmoth.';
  if (mossBroodReady()) return 'Guide the little moons with Gloomble.';
  return 'Bring the Moon Lantern back to life.';
}
function mossGoal3() {
  if (!F('moss_v3')) { if (mossLit()) return 'Glowmoss Hollow shines! Ask Tansy about the new story.'; return 'Land on the Hollow to begin the new story.'; }
  if (F('moss_epilogue') && mossLit()) return S.stamps.includes('moss') ? 'Glowmoss Hollow shines! Try the bonus quests (Journal).' : 'Glowmoss Hollow shines again!';
  if (mossLit()) {   // the lantern is lit, but the story isn't over until Wick’s page is read and Wick has spoken
    if (!scene || scene.id !== 'moss_summit') return 'Go back up to the Moon Lantern on Moonwatch Summit.';
    if (!F('moss_epi_page')) return 'The lantern is lit! Who else is here?';
    return S.collected.moss_filep1 ? 'Talk to Old Wick by the Moon Lantern.' : 'Sign the page just right of the Moon Lantern.';
  }
  if (!F('moss_hook')) return 'Catch that Moon-firefly before the thorns do!';
  if (!F('moss_met_wick')) return 'Climb Hollowbough Village to Old Wick’s workshop.';
  const n = mossFF();
  if (n < 4) return `Moon-fireflies ${n}/5. Try ${mossNextFirefly3()}.`;
  if (!F('moss_rite') && !F('moss_census')) return mossStudyHint();
  if (!F('moss_rite')) return 'Meet Old Wick in Foxfire Hollow, by Gnarl.';
  if (n < 5) {
    if (!F('moss_river_clear')) return 'Flash Moonglow (Q) at the thorns on Lilypad Run.';
    if (!F('moss_door')) return 'Open the Moon Door in the Old Moon Temple.';
    if (!F('moss_gate')) return 'Push the moon-stones onto the plates in the Hall.';
    if (!F('moss_wheel')) return 'Fix the Moonwheel in the Moonwell Observatory.';
    return 'Flash (Q) the glyph stones and climb to Old Ember.';
  }
  if (!F('moss_thorns')) return 'Use the firefly jar on the thorns at the rope bridge.';
  if (!F('moss_boss_on')) return 'Cross the rope bridge and climb to the summit.';
  if (!F('moss_boss_done')) return 'Light the three moss lamps! (Click each lamp.)';
  if (!F('moss_gloom_happy')) {
    if (has('moss_goggles')) return 'Give the Dusk Goggles to Gloomble in his burrow.';
    if (!F('moss_gloom_talk')) return 'Follow the shadow into the hole under the roots.';
    if (!has('moss_shell') && !S.collected.moss_shellp) return 'Find something dark to look through in the burrow.';
    if (!has('moss_silk') && !F('moss_silk_given')) return 'Get moonsilk from Auntie Eightknit (light her crystals).';
    return 'Combine the Dusk-Beetle Shell and the Moonsilk Thread.';
  }
  if (!F('moss_reveal')) return mossEvid() >= 3 ? 'Tell Gloomble who the “nice man” is.' : mossEvid() ? `Search the hidden workshop for clues (${mossEvid()}/3).` : 'Follow Gloomble down the root tunnel in his burrow.';
  if (!F('moss_rapids_done')) return 'Ride the raft! Get the firefly jar back!';
  if (!F('moss_mboss_done')) return mossMBActive() ? 'Flash Moonglow at the engine’s weak points. Ask Gloomble for a clue.' : 'Talk to Gloomble beside the Moon Lantern on Moonwatch Summit.';
  if (mossBroodReady()) return 'Talk to Gloomble by the Moon Lantern.';
  if (!F('moss_glass_in')) {
    if (has('moss_mended')) return 'Fit the mended Moonglass into the Moon Lantern.';
    if (has('moss_sap')) return 'Combine the Cracked Moonglass with the Amber Sap.';
    return 'Make Grandmother Gnarl laugh for her amber sap.';
  }
  return 'Use the firefly jar on the Moon Lantern!';
}
// odd things the player has noticed for themselves about the thorns and the visitor with the cart (clues, never conclusions)
const MOSS_ODD = [['moss_odd_sap', 'thorn sap that smells like engine oil'], ['moss_odd_swirl', 'a B with antennae on a polisher’s cart'], ['moss_odd_smell', 'polish that smells of engines'], ['moss_nettle_clue', 'a basket that smells like a ferry engine'], ['moss_odd_summit', 'a stranger who keeps asking the way to the summit']];
function mossThornHint() {
  if (F('moss_gloom_happy')) return 'Gloomble’s “nice man” keeps crates down a tunnel behind the burrow. Look at everything in there.';
  if (F('moss_gloom_talk')) return 'Gloomble cracked the lantern, but he didn’t grow the thorns. A “nice man” gave him a hammer with a B with antennae…';
  const odd = MOSS_ODD.filter(([k]) => F(k)).map(([, t]) => t);
  if (odd.length) return `Odd things so far: ${odd.join('; ')}. What links them?`;
  return 'Shadow-thorns don’t grow by themselves. Take a close look at some, and ask around the village.';
}
function mossQuests3() {
  if (!F('moss_v3')) return [];
  const q = [{ name: 'Save the runaway Moon-firefly', done: F('moss_hook'), hint: 'Run! Jump the log and the branch!' }];
  if (F('moss_hook')) q.push({ name: 'Meet Old Wick, the Lanternkeeper', done: F('moss_met_wick'), hint: 'His workshop is at the very top of Hollowbough Village.' });
  if (F('moss_met_wick')) q.push(
    { name: `Catch the five Moon-fireflies (${mossFF()}/5)`, done: mossFF() >= 5, hint: 'Somewhere bouncy, somewhere dark, somewhere musical… and somewhere very, very old.' },
    { name: 'Mend the cracked Moonglass', done: has('moss_mended') || F('moss_glass_in'), hint: has('moss_sap') ? 'Combine the glass and the sap in your Backpack.' : 'Grandmother Gnarl only weeps sap when she laughs. Tree jokes!' });
  if (F('moss_met_wick') && (!F('moss_rite') || F('moss_census'))) {
    for (const [id, place, name] of MOSS_STUDIES) q.push({ name, done: F(id), hint: 'Inspect the green field stand near the entrance to ' + place + '.' });
    q.push({ name: 'Revise the census', done: F('moss_census'), hint: 'Bring three rubbings and four Moon-fireflies to Old Wick in Foxfire Hollow.' });
  }
  if (mossFF() >= 4 || F('moss_rite')) q.push({ name: 'Learn the Lanternkeeper’s secret', done: F('moss_rite'), hint: 'Old Wick waits in Foxfire Hollow, the root tunnel by Grandmother Gnarl.' });
  if (F('moss_met_wick')) q.push({ name: 'Mystery: where did the shadow-thorns come from?', done: F('moss_reveal'), hint: mossThornHint() });
  if (F('moss_thorns')) q.push({ name: 'Face the shadow on Moonwatch Summit', done: F('moss_boss_done'), hint: 'Light the three old moss lamps.' });
  if (F('moss_boss_done')) q.push({ name: 'Help Gloomble', done: F('moss_gloom_happy'), hint: 'Something dark to look through, and something strong to tie it on.' });
  if (F('moss_gloom_happy')) q.push({ name: 'Search the hidden workshop for clues', done: F('moss_reveal'), hint: mossEvid() >= 3 ? 'Three clues! Tell Gloomble who they point to.' : `Gloomble’s tunnel is behind his bed. Three things down there look wrong. (${mossEvid()} of 3 found.)` });
  if (F('moss_reveal')) q.push({ name: 'Guide the Moonmoth past the Gloom Engine', done: F('moss_mboss_done'), hint: mossMBActive() ? 'Ask Gloomble what he sees in the shadow.' : 'Gloomble knows two ways to help her on Moonwatch Summit. You can also use the lantern to pick a plan.' });
  if (F('moss_mboss_done') && F('moss_census')) q.push({ name: 'Choose a nursery', done: F('moss_habitat'), hint: 'Talk to Gloomble beside the lantern and guide the young moths as you did at the pond.' });
  if (F('moss_mboss_done')) q.push({ name: 'Relight the Moon Lantern', done: mossLit(), hint: 'Glass first, then fireflies.' });
  if (mossLit()) q.push({ name: 'Sign the census', done: F('moss_epilogue'), hint: S.collected.moss_filep1 ? 'Talk to Old Wick by the Moon Lantern.' : 'Look for a loose page to the right of the Moon Lantern.' });
  if (F('moss_met_tansy')) q.push({ name: 'Side quest: Sparkbert the runaway', done: F('moss_sparkbert_home'), hint: 'Tansy’s pet firefly flew toward the spider caves.' });
  if (F('moss_met_shellby')) q.push({ name: 'Side quest: Captain Shellby’s spectacles', done: F('moss_specs_back'), hint: 'A little frog was admiring them.' });
  if (F('moss_met_chef')) q.push({ name: `Side quest: Sparkberries for the soup (${mossBerries()}/3)`, done: F('moss_soup'), hint: 'Bouncy place, wet place, old place. Look high.' });
  return q;
}
Object.assign(ISLANDS.moss, {
  goal: mossGoal3, objective: mossObjective, encore: () => mossBeaconPuzzle(), quests: mossQuests3, map: { x: 270, y: 165 },
  tag: 'Five lost fireflies. A silver moth. Who lit a second moon?',
  intro: 'Every night a silver moth flies upriver to wake the Hollow. Tonight the Moon Lantern that guides her goes dark. Down by the reeds a dozen little moons blink on, one after another. Which one will she follow?',
  bonus: () => [
    { name: 'Sparkbert’s flash code', done: F('moss_pet_got'), hint: F('moss_sparkbert_home') ? 'Real fireflies talk in flashes. Tansy says Sparkbert wants a word with you.' : 'First bring Sparkbert home to Tansy. He flew toward the spider caves.' },
    { name: 'Thornwater perfect run: no splash, no bump', done: F('moss_bonus_raft'), hint: 'Gloomble’s raft waits at the dock in Buffo’s Hideaway.' },
    { name: `Every glow in the Hollow: all ${ISLANDS.moss.secrets} secrets`, done: Object.keys(S.collected).filter((k) => k.startsWith('secret_moss_')).length >= ISLANDS.moss.secrets, hint: 'Flash Moonglow in odd places. Glyph stones hide the best ones.' },
  ],
  comicIntro: () => { const pg = mossComicIntro()[0]; pg[2] = { ...pg[2], caption: 'Tonight, a Kitefish is gliding in to land. Its rider has no idea what is about to happen…' }; return [pg]; },
});

// ============================================================
// v3: the hook on Lantern Landing — the lantern goes out, the thorns burst up, RUN!
// ============================================================
function mossThornWall(o = {}) {
  return { x: -999, y: o.y ?? 460, on: false,
    update() { const C = STORY.chase; this.on = !!(C && scene && C.sid === scene.id); if (this.on) this.x = C.x - (C.dir || 1) * 30; else if (o.hook && MOSS_HOOK.thorns === 1) { this.on = true; this.x = 70; } else this.x = -999; },
    draw(c) { if (!this.on) return; for (let i = 0; i < 4; i++) mossThornsDraw(c, this.x - i * 70, this.y, T + i); mossGlow(c, this.x - 60, this.y - 120, 200, '#5a2aa0', 0.5); },
    model3d: moss3Model((K, h) => moss3ThornWall(K, o.big ? 1.35 : 1)) };
}
function moss3ThornWall(K, s = 1) {
  const root = m3Dyn(K, { s }), arms = [];
  K.into(root, () => {
    const dark = moss3Mat({ col: '#160c2c', rough: 0.7 }), vio = moss3Mat({ col: '#3a2464', emissive: '#6a3ad0', glow: 0.5, pulse: false });
    for (let i = 0; i < 13; i++) {
      const h = (a) => M3.hsh(i * a + 3.7), a = m3Dyn(K, { x: -220 + h(1) * 240, z: -220 + h(2) * 190 }); arms.push([a, h(3) * 6]);
      K.into(a, () => {
        const len = 160 + h(4) * 220, bend = (h(5) - 0.4) * 120;
        const pts = [[0, 0, 0], [bend * 0.3, -len * 0.4, 10], [bend * 0.8, -len * 0.75, -6], [bend + 30, -len, 0]];
        K.rope({ pts, r: 9 - h(6) * 4, col: '#160c2c', mat: dark, seg: 12 });
        for (let k = 1; k < 6; k++) { const u = k / 6, p = [lerp(0, bend + 30, u), -len * u]; moss3M(K, MOSS3G.cone(), k % 2 ? dark : vio, p[0], -p[1], 4, { s: [4, 18, 4], rz: k % 2 ? -1.2 : 1.2 }); }
        moss3M(K, MOSS3G.cone(), vio, bend + 30, len, 0, { s: [6, 26, 6], rz: (h(7) - 0.5) * 0.6 });
      });
    }
    for (let i = 0; i < 5; i++) m3S(K, '#120828', -60 - i * 40, -40 - (i % 2) * 40, -40, [70, 60, 60], { mat: moss3Mat({ col: '#1a0c34', opacity: 0.5 }), cast: false });
    K.glow({ x: -80, y: -140, z: 40, r: 260, col: '#6a2ad0', opacity: 0.55 });
    K.glow({ x: 20, y: -60, z: 60, r: 120, col: '#b080ff', opacity: 0.35 });
  });
  return (t, dt, h) => { root.visible = !!h.on; arms.forEach(([a, ph]) => { a.rotation.z = Math.sin(t * 2.2 + ph) * 0.12; a.scale.y = 1 + Math.sin(t * 3 + ph) * 0.06; }); };
}
{
  const L = SCENES.moss_landing;
  L.hazards = () => [mossThornWall({ hook: true })];
  L.actors.push({ name: 'Zip', x: 410, y: 246, w: 40, h: 40, passive: true, cond: () => !F('moss_hook'), voice: 2,
    draw: (c, t) => mossDrawMoonfly(c, t, 2, 1.2), model3d: (K) => moss3FireflyPick(K) });
  for (const z of L.zones) if (z.once === 'tansy') { const c0 = z.cond; z.cond = () => F('moss_hook') && (!c0 || c0()); }
  L.walls = (L.walls || []).concat([{ x1: 782, x2: 812, top: 420, cond: () => !F('moss_hook') }, { x1: 1228, x2: 1258, top: 414, cond: () => !F('moss_hook') }]);
  const m2 = L.mid; L.mid = function (c) { m2.call(this, c); if (!F('moss_hook')) for (const x of [797, 1243]) { rr(c, x - 22, 418, 44, 44, 18); fs(c, '#5a3e30', 3); mossThornsDraw(c, x, 424, T); } };
  L.onEnter = function () {
    MOSS_HOOK.run = false; MOSS_HOOK.thorns = 0;
    if (mossUpgradeCheck()) return;
    if (!F('moss_hook')) mossHook();
  };
  L.update = function (dt) {
    const z = storyActor('Zip'); if (!z || F('moss_hook')) return;
    if (MOSS_HOOK.run && STORY.chase) MOSS_HOOK.zx = Math.max(MOSS_HOOK.zx, clamp(P.x + 250, 700, 1480));
    z.x += (MOSS_HOOK.zx - z.x) * Math.min(1, dt * 3.2); z.y = MOSS_HOOK.zy + Math.sin(T * 5) * 14 + Math.sin(T * 2.3) * 10;
  };
  // far away on the skyline: Moonwatch Summit and its lantern, which goes out as you land
  const s3 = L.set3d;
  L.set3d = function (K) {
    s3.call(this, K);
    const z = -5200, k = (R3.D - z) / R3.D, sx = 1250 * k - 480 * (k - 1) * 0.0, sy = 40;
    const peak = K.group({ x: 1320, y: 520, z });
    K.into(peak, () => { K.cone({ x: 0, y: 0, r: 900, h: 1500, col: '#0c1030', seg: 7, flat: true, cast: false, recv: false }); K.cone({ x: -700, y: 0, r: 700, h: 900, col: '#0a0d28', seg: 6, flat: true, cast: false, recv: false }); });
    const glow = K.glow({ x: 1320, y: 520 - 1500 - 30, z: z + 40, r: 900, col: '#fff2c0', opacity: 0 }), core = K.glow({ x: 1320, y: 520 - 1500 - 30, z: z + 60, r: 260, col: '#ffffff', opacity: 0 });
    glow.userData.dynamic = core.userData.dynamic = true;
    K.anim((t) => { const fl = MOSS_HOOK.flicker ? (Math.sin(t * 40) > 0 ? 1 : 0.2) * (0.6 + 0.4 * Math.sin(t * 13)) : 1, a = MOSS_HOOK.lamp * fl; glow.material.opacity = 0.75 * a; core.material.opacity = 0.9 * a; });
    for (const x of [797, 1243]) { const lg = K.group({ x, y: 0, z: 0, dynamic: true, when: () => !F('moss_hook') }); K.into(lg, () => { moss3M(K, MOSS3G.cyl(), moss3Mat({ col: '#4a3428', tex: 'bark' }), 0, 440, -110, { s: [20, 230, 20], rx: Math.PI / 2, cast: true }); for (let i = 0; i < 6; i++) moss3M(K, MOSS3G.cone(), moss3Mat({ col: '#2a1850', emissive: '#6a3ad0', glow: 0.5, pulse: false }), (i % 2 ? 8 : -8), 422, -90 + i * 36, { s: [4, 18, 4], rz: i % 2 ? -0.5 : 0.5 }); K.glow({ x: 0, y: 430, z: 30, r: 70, col: '#8a4ae0', opacity: 0.35 }); }); }
    void sx; void sy;
  };
}
function mossHook() {
  MOSS_HOOK.bright = 1; MOSS_HOOK.lamp = 1; MOSS_HOOK.zx = 410; MOSS_HOOK.zy = 246; P.facing = 1;   // the Moon-firefly waits above the path: at 300,300 its glow sat on the Kitefish's face like a blown-out headlamp
  const tz = storyActor('Tansy Glimmer'); if (tz) { tz.x = 640; tz.walkTo = null; }
  cutscene([
    { wait: 0.9 },
    { say: [[null, 'Glowmoss Hollow glitters under the moon. Every leaf, every mushroom, every mossy root glows. And far above, on Moonwatch Summit, the Moon Lantern shines like a second moon…']] },
    { cam: 1250, t: 1.1 },
    { do: () => { MOSS_HOOK.flicker = 1; sfx('zap'); } }, { wait: 1.5 },
    { do: () => { MOSS_HOOK.lamp = 0; MOSS_HOOK.flicker = 0; MOSS_HOOK.bright = 0; sfx('crack'); shake(7, 0.7); flash('#120a30', 0.75); } },
    { wait: 0.6 },
    { say: [[null, '…flickers… and goes OUT. CRACK! The sound rolls down the mountain like thunder. All across the jungle, the glow begins to fade.']] },
    { cam: 380, t: 0.7 },
    { do: () => { MOSS_HOOK.thorns = 1; shake(12, 0.9); sfx('thud'); burst(80, 400, ['#3a2464', '#160c2c', '#9b7bff'], 26, 320); } },
    { wait: 0.7 },
    { say: [['me', 'Whoa! What ARE those?!'], ['Tansy Glimmer', 'SHADOW-THORNS! They grow wherever the light dies!', { mood: 'wow' }]] },
    { do: () => { MOSS_HOOK.zx = 470; MOSS_HOOK.zy = 330; sfx('whoosh'); } }, { wait: 0.8 },
    { say: [['Tansy Glimmer', 'And look, a Moon-firefly from the lantern! If the thorns catch it, its light goes out for good!'], ['Tansy Glimmer', 'CATCH IT! Here, take my net! RUN!', { mood: 'wow' }]] },
    { cam: null },
  ], mossHookChase);
}
function mossHookChase() {
  MOSS_HOOK.run = true; MOSS_HOOK.zx = 720;
  const tz = storyActor('Tansy Glimmer'); if (tz) { tz.walkSpeed = 240; tz.walkTo = 1560; }
  toast('Run right! Jump with Space or ↑.');
  startChase({ x: P.x - 470, speed: 150, accel: 16, max: 260, gap: 540, reach: 44, end: 1430, name: 'thorns',
    onEscape: mossHookCatch,
    onCaught: () => { MOSS_HOOK.zx = 720; const t2 = storyActor('Tansy Glimmer'); if (t2) { t2.x = 640; t2.walkTo = 1560; } return false; } });
}
function mossHookCatch() {
  MOSS_HOOK.run = false; MOSS_HOOK.zx = 1490; MOSS_HOOK.zy = 400;
  cutscene([
    { say: [[null, 'Zip darts into the big fern. You leap, swing Tansy’s net… SWOOSH!']] },
    { do: () => { setF('moss_ff_landing'); setF('moss_hook'); MOSS_HOOK.thorns = 0; sfx('magic'); burst(1480, 380, ['#f4ff9e', '#fff', '#b8ffd8'], 22); flash('#f8ffd0', 0.6); } },
    { wait: 0.4 },
    { say: [['me', 'GOT you!'], [null, 'Inside the net the little firefly blazes like a spark. Behind you, the shadow-thorns hiss, shrink from its light… and sink back into the ground.']] },
    { do: () => snapPhoto('Caught in a flash!', 'moss_photo_zip') },
    { wait: 0.5 },
    { say: [
      ['Tansy Glimmer', 'You CAUGHT it! With MY net! That was the best catch I have ever seen, and I have seen ONE catch!', { mood: 'happy' }],
      ['Tansy Glimmer', 'I’m Tansy Glimmer, firefly wrangler. Apprentice firefly wrangler. And that’s Zip, the fastest of the five Moon-fireflies who live in the lantern.'],
      ['Tansy Glimmer', 'If Zip fell out, the lantern must be cracked! Look at him calling downriver. Short, long, short.'],
      [null, 'A little yellow lamp by the bank blinks short, long, short. Zip hides under your collar.'],
      ['Tansy Glimmer', 'That’s odd. A real firefly would answer him the other way round. Long, short, long.'],
      { choices: [
        ['Who looks after the lantern?', [['Tansy Glimmer', 'Old Wick, the Lanternkeeper! His workshop is at the very top of Hollowbough Village. Through the trees that way. Then up. Then up some more.']]],
        ['What happens if the glow goes out?', [['Tansy Glimmer', 'The lantern’s light calls the great Moonmoth home. Her wings wake the glowmoss. No light, no Moonmoth… and the whole jungle falls asleep for a hundred years.', { mood: 'sad' }]]],
        ['Nice goggles.', [['Tansy Glimmer', 'Thanks! They don’t do anything. I just like how they feel on my forehead.', { mood: 'happy' }]]],
      ] },
      ['Tansy Glimmer', 'Keep Zip safe in the net until you find something better. Old Wick has a firefly jar, I bet!'],
      ['Tansy Glimmer', 'Oh, and my pet firefly Sparkbert flew off when the lights went funny. He’s teeny and blinks twice when he’s happy. If you see him… bring him home? Please?'],
      () => setF('moss_met_tansy'),
    ] },
    { card: ['Chapter 1', 'Lights Out'] },
  ]);
}
// Tansy: replay offer, and (after the stamp) Sparkbert's flash code
{
  const tz = mossActor('moss_landing', 'Tansy Glimmer'), t0 = tz.talk;
  tz.talk = function (a) {
    if (F('moss_v3') && !F('moss_hook')) { say([['Tansy Glimmer', 'No time to talk! The firefly! CATCH IT!', { mood: 'wow' }]]); return; }
    if (!F('moss_v3') && F('moss_v3_later')) { say([['Tansy Glimmer', 'Psst! There’s a whole NEW adventure in the Hollow. Want to start it?'], { choices: [['Yes, start the new story!', [() => { mossResetIsland(); mossGo3Land(); }]], ['Maybe later.', []]] }]); return; }
    if (S.stamps.includes('moss') && F('moss_sparkbert_home') && !F('moss_pet_got')) {
      say([['Tansy Glimmer', 'Sparkbert keeps flashing at you! Real fireflies talk with flashes, you know. Every kind of firefly has its own blinky code.'],
        ['Tansy Glimmer', 'If you can flash his code back to him, he’ll know you’re friends. Want to try?'],
        { choices: [['Yes! Teach me the code.', [() => openPuzzle(mossFlashPuzzle())]], ['Not right now.', []]] }]);
      return;
    }
    return t0.call(this, a);
  };
}
// Sparkbert's flash code: watch the pattern of short and long flashes, then flash it back
function mossFlashPuzzle() {
  const CODES = [[0, 0], [0, 1, 0], [1, 0, 0, 1]];
  return {
    title: 'Sparkbert’s flash code', w: 640, h: 400, solvedFlag: 'moss_pet_got', already: 'Sparkbert already flies with you.',
    hint: 'Watch Sparkbert: a quick blink is SHORT, a slow glow is LONG. Then press the buttons in the same order.',
    init: () => ({ round: 0, input: [], demoAt: null, now: 0, msg: 'Watch closely…', lit: 0 }),
    draw(c, st, t) {
      st.now = t; if (st.demoAt == null) st.demoAt = t + 0.8;
      c.fillStyle = vgrad(c, 0, 400, ['#0a1030', '#14204e', '#1f3e66']); c.fillRect(0, 0, 640, 400);
      for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,255,255,${0.3 + 0.5 * hash(i)})`; c.fillRect(hash(i * 3) * 640, hash(i * 7) * 200, 2, 2); }
      const code = CODES[Math.min(st.round, 2)];
      let on = false;
      if (st.demoAt >= 0) {
        let tt = t - st.demoAt, k = 0;
        for (const s of code) { const d = s ? 1.0 : 0.3; if (tt >= 0 && tt < d) { on = true; break; } tt -= d + 0.45; k++; }
        if (k >= code.length && tt > 0) { st.demoAt = -1; st.msg = 'Your turn! Flash it back.'; }
      }
      if (st.lit > t) on = true;
      c.save(); c.translate(320, 150); if (on) mossGlow(c, -16, 4, 90, '#eaff90', 0.9); c.scale(3, 3); mossDrawMoonfly(c, on ? t : 0, on ? 3 : 0, 1); c.restore();
      c.fillStyle = '#fff6e0'; c.font = '800 20px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.fillText(st.msg, 320, 262);
      c.font = '700 15px Nunito, sans-serif'; c.fillText(`Code ${Math.min(st.round + 1, 3)} of 3   ·   ${st.input.map((v) => (v ? 'LONG' : 'short')).join(' · ') || ' '}`, 320, 290);
      pzButton(c, 140, 318, 160, 54, 'Short blink', false); pzButton(c, 340, 318, 160, 54, 'Long glow', false);
      pzButton(c, 500, 14, 126, 34, 'Watch again', false);
    },
    click(x, y, st) {
      if (inRect(x, y, 500, 14, 126, 34)) { st.input = []; st.demoAt = st.now + 0.4; st.msg = 'Watch closely…'; sfx('tick'); return; }
      if (st.demoAt >= 0 || st.round >= 3) return;
      let v = -1; if (inRect(x, y, 140, 318, 160, 54)) v = 0; else if (inRect(x, y, 340, 318, 160, 54)) v = 1; if (v < 0) return;
      st.lit = st.now + (v ? 0.8 : 0.25); sfx(v ? 'magic' : 'tick');
      const code = CODES[st.round];
      if (code[st.input.length] === v) { st.input.push(v); if (st.input.length >= code.length) { st.round++; st.input = []; if (st.round < 3) { st.msg = 'Blink blink! He likes that. Next code…'; st.demoAt = st.now + 1.4; } else st.msg = 'BLINK BLINK BLINK!'; } }
      else { sfx('wrong'); st.input = []; st.msg = 'He tilts his head. Watch again…'; st.demoAt = st.now + 1.2; }
    },
    check: (st) => st.round >= 3, solveDelay: 1000,
    onSolve() {
      say([['Tansy Glimmer', 'He flashed “FRIEND” back at you! Three blinks and a glow! That means he wants to go adventuring with you!', { mood: 'wow' }],
        ['Tansy Glimmer', 'Take good care of him. Feed him nothing. He eats moonlight. Bye, Sparkbert! Blink blink!', { mood: 'happy' }],
        () => { givePet('moss_sparkbert'); snapPhoto('Bright new buddy', 'moss_photo_pet'); }]);
    },
  };
}

// ============================================================
// v3: Hollowbough Village — Buffo Brassbuckle and his very shiny cart
// ============================================================
function mossBuffoTalk() {
  if (!F('moss_met_buffo')) {
    say([
      ['Buffo Brassbuckle', 'Shine on, sunshine! Mind the cart, she’s freshly buffed. You can see your face in her! Go on, look! …Lovely face.', { mood: 'happy' }],
      ['Buffo Brassbuckle', 'Buffo Brassbuckle, travelling lantern-polisher! No lantern too lofty, no wick too wonky!'],
      [null, 'A row of tiny lamps on the cart blinks in time with Zip. One has a little door lined with teeth.'],
      ['Buffo Brassbuckle', 'Moth collection! I mean, moth PROTECTION. A lamp with a lid keeps all sorts of trouble out.', { mood: 'wow' }],
      { choices: [
        ['What’s the symbol on your cart?', [['Buffo Brassbuckle', 'That? My signature! A “B”, for Buffo.'], ['me', 'Your B has antennae.'], ['Buffo Brassbuckle', 'It’s a very… FRIENDLY B. Artistic! Next question!', { mood: 'wow' }], () => setF('moss_odd_swirl')]],
        ['What’s that smell?', [['Buffo Brassbuckle', 'My Secret-Recipe Polish! It smells like… flowers. Sea flowers. Engine… flowers.'], ['Buffo Brassbuckle', 'Don’t drink it. Or sniff it too much. Or think about it.'], () => setF('moss_odd_smell')]],
        ['Why come all the way here?', [['Buffo Brassbuckle', 'For the summit, of course! Best view in the islands for… polishing. Up high. Right next to the lantern. Purely for polishing reasons.'], () => setF('moss_odd_summit')]],
      ] },
      ['Buffo Brassbuckle', 'Once those nasty thorns clear off the rope bridge, I’ll be straight up to Moonwatch Summit with my rags. Shine on!'],
      () => setF('moss_met_buffo'),
    ]);
    return;
  }
  const n = mossFF();
  say([['Buffo Brassbuckle', rnd([
    'Spot any silver wings? I’m compiling a list of very rare things. The shorter the better.',
    'Seen any big-eyed shadow creatures? No? Good! I mean, oh no. I mean… carry on!',
    'Is the rope bridge clear yet? Just asking! No reason! Shine on!',
    'Want your shoes polished? Your teeth? I once polished a lighthouse so bright the seagulls wore sunglasses.',
    ...(n >= 3 ? ['That jar of yours is getting VERY bright, sunshine. Keep going! All five! The summit is going to LOVE it.'] : []),
  ])]]);
}
{
  const V = SCENES.moss_village;
  V.actors.push(
    { name: 'Buffo Brassbuckle', x: 1250, y: 1320, look: MOSS_BUFFO, voice: 0.95, cond: () => !F('moss_boss_done'), talk: mossBuffoTalk,
      use(id) {
        if (id === 'moss_jar') { say([['Buffo Brassbuckle', 'Ooh, fireflies! Lovely and bright. Keep collecting, sunshine. All five! Every single one!', { mood: 'happy' }]]); return true; }
        if (id === 'moss_glass' || id === 'moss_mended') { say([['Buffo Brassbuckle', 'The lantern glass! Let me give it a little buff for— no? Not even a teeny buff? Suit yourself.']]); return true; }
        return false;
      } },
    { name: 'Buffo’s Cart', x: 1350, y: 1320, w: 130, h: 120, hint: 'Look at: Buffo’s cart', cond: () => !F('moss_reveal'),
      talk() { setF('moss_odd_swirl'); say([[null, 'BUFFO’S BRILLIANT BUFFING. The brass B has antennae. From inside the cart comes a tiny, muffled song.'], ['me', 'Either the polish can sing, or there’s something alive in there.']]); },
      draw(c, t) { mossCartDraw(c, t); }, model3d: (K) => moss3BuffoCart(K) },
  );
  const th = mossActor('moss_village', 'Shadow-Thorns'), th0 = th.talk;
  th.talk = function () { th0.call(this); setF('moss_odd_sap'); say([[null, 'Where a thorn has snapped, it oozes a thick black sap. It smells exactly like engine oil.'], ['me', 'Engine oil? In a jungle? Weird…']]); };
  const nt = mossActor('moss_village', 'Nettle'), nt0 = nt.talk;
  nt.talk = function (a) { if (F('moss_met_buffo') && !F('moss_reveal') && !F('moss_nettle_clue')) { setF('moss_nettle_clue'); say([['Nettle', 'That polisher fellow polished my basket. Now it smells like the ferry engine at Driftwind Harbor. Is that what baskets smell like? I forget.']]); return; } return nt0.call(this, a); };
}
function mossCartDraw(c, t) {
  for (const k of [-1, 1]) { circ(c, k * 46, -18, 18); fs(c, '#6a4028', 3); circ(c, k * 46, -18, 6); fs(c, '#c9a24a', 2); }
  rr(c, -66, -96, 132, 70, 8); fs(c, '#4a7ac0', 3); rr(c, -60, -90, 120, 18, 6); fs(c, '#e8a04a', 2);
  c.fillStyle = INK; c.font = '800 11px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('BUFFO’S BUFFING', 0, -77);
  mossMark(c, 0, -50, 14, '#e8c860');
  c.beginPath(); c.moveTo(66, -60); c.lineTo(100, -86); c.lineWidth = 5; c.strokeStyle = INK; c.stroke();
  for (let i = 0; i < 3; i++) { rr(c, -50 + i * 26, -120 + Math.sin(t * 2 + i) * 2, 18, 24, 4); fs(c, ['#ff8fb8', '#ffd25a', '#62c6c9'][i], 2); }
}
function moss3BuffoCart(K, o = {}) {
  const g = K.group({ z: o.z ?? -70 });
  K.into(g, () => {
    const blue = '#3a6ab0', brass = moss3Mat({ col: '#d8b04a', metal: 0.85, rough: 0.25 });
    K.box({ x: 0, y: -26, w: 140, h: 66, d: 70, col: blue, r: 8, cast: true });
    K.box({ x: 0, y: -90, w: 148, h: 10, d: 78, col: '#e8a04a', r: 4 });
    K.box({ x: 0, y: -26, w: 144, h: 8, d: 74, col: '#2a4a80', r: 3 });
    for (const k of [-1, 1]) for (const zz of [-36, 36]) { moss3M(K, MOSS3G.ring(), moss3Mat({ col: '#5a3a24' }), k * 48, 18, zz, { s: [20, 20, 30] }); moss3M(K, MOSS3G.cyl(), brass, k * 48, 18, zz - 3, { s: [5, 6, 5], rx: Math.PI / 2 }); }
    K.picture({ x: 0, y: -74, z: 36, w: 130, h: 20, key: 'buffoSign', draw(c, w, h) { c.fillStyle = '#2a4a80'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffe29a'; c.font = '800 13px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 11px Nunito, sans-serif'; c.fillText('BUFFO’S BUFFING', w / 2, h / 2 + 1); } });
    moss3M(K, MOSS3G.cyl(), brass, 0, -40, 36, { s: [20, 3, 20], rx: Math.PI / 2 });
    moss3Mark(K, 0, -40, 39.5, 15, { glow: 0.4 });
    K.cyl({ x: 84, y: -40, z: 0, r: 3, h: 70, col: '#5a3a24', rz: -0.9 });
    for (let i = 0; i < 5; i++) K.cyl({ x: -50 + i * 24, y: -96, z: -14 + (i % 2) * 22, r: 9, h: 22, col: ['#ff8fb8', '#ffd25a', '#62c6c9', '#9b7bff', '#e8524a'][i], metal: 0.3, rough: 0.35 });
    for (let i = 0; i < 3; i++) K.box({ x: -40 + i * 40, y: -100, z: 26, w: 26, h: 6, d: 14, col: ['#fff3d6', '#e8d8b8', '#fff'][i], r: 2 });
    K.cyl({ x: -60, y: -96, z: -30, r: 3, h: 60, col: '#6a4028' }); K.box({ x: -60, y: -156, z: -30, w: 90, h: 4, d: 4, col: '#6a4028' });
    for (let i = 0; i < 3; i++) K.box({ x: -90 + i * 30, y: -132, z: -30, w: 16, h: 22, d: 2, col: ['#e8524a', '#fff3d6', '#62c6c9'][i], r: 1 });
    K.glow({ x: 0, y: -40, z: 42, r: 34, col: '#ffd27a', opacity: 0.2 });
  });
}

// ============================================================
// v3: Old Wick (jar for Zip, Foxfire Hollow, a word about Buffo)
// ============================================================
function mossWickTalk3(a) {
  if (!F('moss_met_wick')) {
    say([
      ['Old Wick', 'Hm? Oh! A visitor! Mind the wet paint. And the dry paint. Mind all the paint, really.', { mood: 'wow' }],
      ['Old Wick', 'Did you hear that CRACK? The Moon Lantern. Its glass split right down the middle, not an hour ago. I saw it from my window.', { mood: 'sad' }],
      ['Old Wick', 'I’m Wick. Lanternkeeper of Glowmoss Hollow for… sixty-one years. Sixty-two? And what’s that glowing in your net?'],
      ['me', 'A Moon-firefly. Zip. The thorns nearly got him!'],
      ['Old Wick', 'ZIP! The fastest of the five! Bless your quick knees. Here, pop him into my firefly jar. Moon-fireflies trust it. It smells like home.'],
      () => give('moss_jar'),
      ['Old Wick', 'Mostly like pickles. Home and pickles.'],
      { choices: [
        ['Why does the lantern matter?', [['Old Wick', 'Its glow guides the great Moonmoth home each night. Her wings wake the glowmoss. No lantern, no Moonmoth… and the Hollow goes to sleep. For a very long time.', { mood: 'sad' }]]],
        ['Who cracked it?', [['Old Wick', 'The glass came down covered in little scratch marks. Very small hands. Very big feelings, I’d say.'], ['Old Wick', 'But a small creature couldn’t make those shadow-thorns spring up like that. Something else is going on.']]],
      ] },
      ['Old Wick', 'Here’s the Moonglass itself. It came tumbling down the mountain and landed in my moss-bed, cracked right across.'],
      () => give('moss_glass'),
      ['Old Wick', 'It needs mending. Only amber sap is strong enough to hold moonlight.'],
      ['Old Wick', 'Grandmother Gnarl at the crossroads weeps the finest amber in the jungle. Getting it out of her is the trick.'],
      ['Old Wick', 'Four more fireflies are lost out there. Fireflies go where they feel safe: somewhere bouncy, somewhere dark, somewhere musical… and somewhere very, very old.'],
      ['Old Wick', 'Odd thing. The garden, the grotto and the pond have all reported silver specks. I’ve set out green field stands. Make a rubbing at each one.'],
      ['Old Wick', 'When you have FOUR in that jar, meet me in Foxfire Hollow, the root tunnel beside Grandmother Gnarl. Bring the three rubbings and I’ll teach you the Lanternkeeper’s secret.'],
      { choices: [
        ['Anyone else I should know about?', [['Old Wick', 'A jolly fellow with a cart rolled in a week ago. Buffo something. Polished my kettle so bright I could see my nose hairs.'], ['Old Wick', 'Nice chap. Kept asking me the quickest way up to the summit, though. Every day for a week.'], ['Old Wick', 'And tonight the lantern cracks. Funny, that.'], () => setF('moss_odd_summit')]],
        ['I’m on it!', [['Old Wick', 'That’s the spirit! I’ll put the kettle on. I always put the kettle on.', { mood: 'happy' }]]],
      ] },
      () => setF('moss_met_wick'),
    ], () => chapterCard('Chapter 2', 'Five Little Lights'));
    return;
  }
  const n = mossFF();
  if (mossLit()) { say([['Old Wick', rnd(['Sixty-two years and I’ve never seen her shine brighter. Thank you, {name}.', 'Gloomble reads my star charts upside down. He says the stars look friendlier that way.', 'Kettle’s on! It’s always on. I think it’s been on since Tuesday.'])]]); return; }
  if (n < 4) { say([['Old Wick', `${n} of 5 Moon-fireflies! ${n > 1 ? 'I can feel the Hollow perking up.' : 'Off you go, then.'}`], ['Old Wick', `If I were a firefly… I might try ${mossNextFirefly3()}.`], ...(has('moss_glass') && !has('moss_sap') && !has('moss_mended') ? [['Old Wick', 'And don’t forget the glass. Grandmother Gnarl’s amber. She’s a tough audience.']] : [])]); return; }
  if (!F('moss_rite') && mossMissingStudy()) { say([['Old Wick', mossStudyHint()]]); return; }
  if (!F('moss_rite')) { say([['Old Wick', 'Four! Then it’s time. Meet me in Foxfire Hollow, the root tunnel beside Grandmother Gnarl. I’ll be there before you. I know a shortcut. (It’s the laundry chute.)', { mood: 'happy' }]]); return; }
  if (n < 5) { say([['Old Wick', 'Moonglow suits you! Old Ember is the last. She’ll be somewhere VERY old: past the river, past the temple. Flash your light at anything that looks too dark.']]); return; }
  if (!F('moss_thorns')) { say([['Old Wick', 'All five! I can see them glowing through your backpack! Now, the shadow-thorns on the bridge. Use the jar on them.', { mood: 'happy' }]]); return; }
  if (!F('moss_reveal')) { say([['Old Wick', 'Up to the summit with you. And {name}… whatever’s up there is frightened. Frightened things bite. Be kind, and be careful.']]); return; }
  say([['Old Wick', 'Buffo?! A collector? And I let him polish my KETTLE. Go, {name}! Stop that machine!', { mood: 'angry' }]]);
}
mossActor('moss_workshop', 'Old Wick').talk = mossWickTalk3;
mossActor('moss_workshop', 'Star Chart').read = { title: 'Wick’s notes on the Moon-fireflies', style: 'book', text: '*Zip* — fastest of the five. Never sits still. Never.\n*Boing* — loves anything springy. Lives for heights.\n*Glimmer* — shy. Likes dark corners and spiders (!).\n*Hum* — sings along to frogs. Badly.\n*Old Ember* — oldest and wisest. Remembers the Moonwell, where the lantern was first lit, long ago.\n\nFireflies make COLD light: no fire, no heat. Must ask the fungi how they do it too.' };

// ============================================================
// v3: Glowpath Crossroads — the way into Foxfire Hollow
// ============================================================
SCENES.moss_crossroads.actors.push({ name: 'Foxfire Hollow', door: 'moss_foxfire', spawn: { x: 150, y: 460 }, x: 1385, y: 460, w: 90, h: 130, hint: 'Go in: Foxfire Hollow',
  lock: () => (F('moss_met_wick') ? null : 'A dark tunnel of roots, glowing faintly green. Something inside smells like old mushrooms. Maybe ask the Lanternkeeper about it first.'),
  draw(c, t) { c.beginPath(); c.ellipse(0, 0, 44, 110, 0, Math.PI, 0); c.closePath(); fs(c, '#0a1a14', 3); for (let i = 0; i < 6; i++) { c.fillStyle = `rgba(150,255,170,${0.4 + 0.3 * Math.sin(t * 2 + i)})`; circ(c, -30 + i * 12, -20 - (i % 3) * 22, 3); c.fill(); } },
  model3d: (K) => {
    for (let i = 0; i < 9; i++) { const a = Math.PI * (1.02 + i / 8 * 0.96), cx = Math.cos(a), sy = Math.sin(a); K.rope({ pts: [[cx * 40, sy * 90, -40], [cx * 54, sy * 118, -16], [cx * 66, sy * 126 + 8, 12]], r: 9 - (i % 3) * 2, col: i % 2 ? '#3a2c4a' : '#2a2036' }); }
    moss3M(K, MOSS3G.disc(), moss3Mat({ col: '#03080a' }), 0, -60, -34, { s: [50, 1, 110], rx: Math.PI / 2 });
    for (let i = 0; i < 6; i++) moss3M(K, MOSS3G.shelf(), moss3G('#9dff9a', 1.2, { base: '#d8f0c8' }), (i % 2 ? 40 : -40) + (i % 2 ? 4 : -4), -20 - i * 18, -10, { s: 9, ry: i % 2 ? 0.7 : -0.7 });
    K.glow({ x: 0, y: -60, z: -20, r: 110, col: '#7dffa0', opacity: 0.35 });
  } });

// ============================================================
// v3: Lilypad Run — shadow-thorns choke the river until Moonglow burns them
// ============================================================
{
  const R = SCENES.moss_river;
  R.pickups = R.pickups.filter((p) => p.key !== 'moss_ffp_river');
  R.walls = (R.walls || []).concat([{ x1: 500, x2: 545, top: -300, cond: () => !F('moss_river_clear') }]);
  R.actors.push({ name: 'Thorn Sprouts', x: 545, y: 460, w: 110, h: 180, cond: () => !F('moss_river_clear'), hint: 'Look at: shadow-thorns',
    talk() { setF('moss_odd_sap'); say([[null, 'A thicket of shadow-thorns has sprouted right across the lily-pad path. They ooze black sap that smells like engine oil.'], ['me', hasPower('moss_glow') ? 'They hate light. Time for a Moonglow flash! (Press Q.)' : F('moss_rite') ? 'Switch to Moonglow in my Journal, then flash it with Q!' : 'They’re too thick to push through. I need a light brighter than a lantern.']]); },
    onPower(id) {
      if (id !== 'moss_glow') return false;
      setF('moss_river_clear'); shake(5, 0.5); sfx('crack'); burst(545, 380, ['#3a2464', '#160c2c', '#c8fff0'], 26, 260);
      say([[null, 'Your hands blaze with Moonglow. The thorns hiss, curl up like burnt paper, and crumble into the river.'], ['me', 'The way to the temple is open!']]);
      return true;
    },
    draw(c, t) { mossThornsDraw(c, 0, 0, t); }, model3d: (K) => { const u = moss3ThornWall(K, 0.62), on = { on: true }; return (t, dt) => u(t, dt, on); } });
  const sh = mossActor('moss_river', 'Captain Shellby'), sh0 = sh.talk;
  sh.talk = function (a) { if (F('moss_specs_back') && !F('moss_river_clear')) { say([['Captain Shellby', 'Can’t paddle through those shadow-thorns, matey! They’d scratch my shell. Clear ’em off first, and I’ll ferry you anywhere.']]); return; } return sh0.call(this, a); };
}
// Moonwatch Climb: the wisps are shadow creatures — a Moonglow flash freezes them
{ const C = SCENES.moss_climb, h0 = C.hazards; C.hazards = function () { return h0.call(this).map(mossShadowify); }; }
// Hall of Moons: Old Ember has moved on, up into the Moonwell
{
  const H2 = SCENES.moss_shrine;
  H2.pickups = H2.pickups.filter((p) => p.key !== 'moss_ffp_shrine');
  H2.actors.push({ name: 'Moonwell Arch', door: 'moss_observatory', spawn: { x: 120, y: 920 }, x: 1610, y: 460, w: 110, h: 170, hint: 'Go in: the Moonwell', cond: () => F('moss_gate'),
    draw(c, t) { c.beginPath(); c.ellipse(0, 0, 50, 140, 0, Math.PI, 0); c.closePath(); fs(c, '#141032', 3); mossGlow(c, 0, -80, 60, '#bcd8ff', 0.4 + 0.1 * Math.sin(t * 2)); },
    model3d: (K) => { for (const k of [-1, 1]) K.box({ x: k * 58, y: 0, w: 22, h: 150, d: 40, col: '#5a5678', tex: 'stone', r: 3 }); moss3M(K, M3.geo('m3mwArch', () => new THREE.TorusGeometry(58, 11, 8, 18, Math.PI)), moss3Mat({ col: '#5a5678', tex: 'stone' }), 0, -150, 0, {}); moss3M(K, MOSS3G.box(), moss3Mat({ col: '#bcd8ff', opacity: 0.25, emissive: '#bcd8ff', glow: 0.8, pulse: false }), 0, -75, -6, { s: [94, 150, 2] }); moss3Glyph(K, 3, 0, -178, 8, 14, { glow: 1 }); K.glow({ x: 0, y: -90, z: 10, r: 90, col: '#bcd8ff', opacity: 0.4 }); } });
}

// ============================================================
// NEW SCENE: Foxfire Hollow — living light, and the Lanternkeeper's secret (Moonglow)
// ============================================================
const MOSS_FOX_LIGHTS = [[260, 400, 120, '#9dff9a'], [520, 300, 110, '#7fffd0'], [820, 400, 150, '#c8fff0'], [1060, 420, 110, '#9dff9a'], [1300, 330, 120, '#7fd6ff'], [1500, 400, 120, '#9dff9a'], [150, 300, 90, '#7fffd0']];
function mossLumenPuzzle() {
  const JARS = [
    { name: 'Glowworm Dew', tag: 'luciferin', col: '#d8ff8a', k: 'fuel' },
    { name: 'Ember Coal', tag: 'VERY HOT!', col: '#ff7a3a', k: 'fire' },
    { name: 'Sparkberry Jam', tag: 'sweet & sticky', col: '#ff5aa8', k: 'jam' },
    { name: 'Foxfire Dust', tag: 'luciferase', col: '#9dff9a', k: 'help' },
    { name: 'Pond Water', tag: 'wet', col: '#7fb8ff', k: 'water' },
    { name: 'Puffball Puff', tag: 'squeeze: PFFF!', col: '#efe6ff', k: 'air' },
  ];
  const JX = (i) => 60 + i * 92, JY = 70;
  return {
    title: 'The Lumen Bowl', w: 640, h: 420, solvedFlag: 'moss_lumen', already: 'The bowl still glows with cold, living light.',
    hint: 'Click jars to pour them into the bowl (three at most). Then press Stir! Wick’s slate has the recipe.',
    init: () => ({ bowl: [], msg: 'Pour in three things. Choose carefully!', glow: 0, bad: 0, now: 0 }),
    draw(c, st, t) {
      st.now = t;
      c.fillStyle = vgrad(c, 0, 420, ['#08141a', '#0e2426', '#081418']); c.fillRect(0, 0, 640, 420);
      rr(c, 30, 150, 580, 14, 6); fs(c, '#5a3e2c', 3);
      JARS.forEach((j, i) => {
        const x = JX(i), used = st.bowl.includes(i);
        c.globalAlpha = used ? 0.35 : 1;
        rr(c, x, JY, 64, 78, 12); fs(c, 'rgba(200,235,255,.25)', 3); rr(c, x + 6, JY + 26, 52, 46, 8); c.fillStyle = j.col; c.fill(); rr(c, x + 8, JY - 8, 48, 12, 4); fs(c, '#8a5a3a', 2.5);
        if (j.k === 'fuel' || j.k === 'help') { c.globalAlpha *= 0.5 + 0.3 * Math.sin(t * 3 + i); mossGlow(c, x + 32, JY + 48, 36, j.col, 0.6); c.globalAlpha = used ? 0.35 : 1; }
        c.fillStyle = '#fff6e0'; c.font = '800 12px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText(j.name, x + 32, JY + 100); c.font = 'italic 700 11px Nunito, sans-serif'; c.fillStyle = '#bfe8d8'; c.fillText(j.tag, x + 32, JY + 115);
        c.globalAlpha = 1;
      });
      // the bowl
      const g = st.glow, bx = 320, by = 300;
      if (g > 0) mossGlow(c, bx, by - 10, 170 * g, '#b8ffd0', 0.9 * g);
      if (st.bad > 0) { mossGlow(c, bx, by - 10, 120, '#ff7a3a', st.bad); for (let i = 0; i < 6; i++) { c.fillStyle = `rgba(230,230,240,${0.5 * st.bad})`; circ(c, bx - 40 + i * 16 + Math.sin(t * 4 + i) * 6, by - 40 - ((t * 60 + i * 20) % 60), 8); c.fill(); } st.bad = Math.max(0, st.bad - 0.01); }
      c.beginPath(); c.ellipse(bx, by, 120, 34, 0, 0, Math.PI); c.lineTo(bx - 120, by); fs(c, '#6a6690', 3);
      c.beginPath(); c.ellipse(bx, by, 120, 24, 0, 0, TAU); fs(c, g > 0 ? `rgba(${180 + 60 * g},255,${200 + 40 * g},1)` : '#1a2a30', 3);
      st.bowl.forEach((i, k) => { c.fillStyle = JARS[i].col; circ(c, bx - 50 + k * 50, by, 12); c.fill(); });
      c.fillStyle = '#fff6e0'; c.font = '800 17px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.fillText(st.msg, 320, 382);
      pzButton(c, 470, 270, 120, 44, 'Stir!', false); pzButton(c, 50, 270, 120, 44, 'Empty', false);
    },
    click(x, y, st) {
      if (inRect(x, y, 50, 270, 120, 44)) { st.bowl = []; st.glow = 0; st.msg = 'Bowl emptied. Try again!'; sfx('splash'); return; }
      if (inRect(x, y, 470, 270, 120, 44)) {
        sfx('steam');
        const has_ = (k) => st.bowl.some((i) => JARS[i].k === k);
        if (has_('fire')) { st.bad = 1; st.glow = 0; st.msg = 'HSSSS! Fire makes HOT light. Living light is COLD!'; sfx('wrong'); return; }
        if (st.bowl.length < 3) { st.msg = 'Not enough yet. The recipe has three parts.'; return; }
        if (!has_('fuel')) { st.msg = 'Dark as a boot. It needs a glow-fuel (luciferin).'; sfx('wrong'); return; }
        if (!has_('help')) { st.msg = 'A faint shimmer… gone. The fuel needs its helper!'; sfx('wrong'); return; }
        if (!has_('air')) { st.msg = 'It just sits there. Living light needs AIR (oxygen).'; sfx('wrong'); return; }
        st.glow = 1; st.msg = 'It GLOWS! Cold, green, living light!'; return;
      }
      for (let i = 0; i < JARS.length; i++) if (inRect(x, y, JX(i), JY - 10, 64, 130)) {
        if (st.bowl.includes(i)) { st.bowl = st.bowl.filter((k) => k !== i); sfx('tick'); st.msg = `Took the ${JARS[i].name} back out.`; return; }
        if (st.bowl.length >= 3) { st.msg = 'The bowl holds three things. Empty it first.'; return; }
        st.bowl.push(i); st.glow = 0; sfx('splash'); st.msg = `Poured in the ${JARS[i].name}.`; return;
      }
    },
    check: (st) => st.glow >= 1, solveDelay: 1100,
    onSolve() { mossRite(); },
  };
}
function mossRite() {
  say([
    [null, 'The bowl begins to glow: soft, cool, moon-green light, like a pool of liquid firefly. You can hold your hand right over it. It isn’t even warm.'],
    ['Old Wick', 'THERE she is! Living light! Cold as a pebble and bright as a star. Now hold out your hands, {name}.', { mood: 'happy' }],
    () => { flash('#d8fff0', 0.8); sfx('magic'); sparkle(P.x, P.y - 60, '#c8fff0', 24); },
    [null, 'Wick dips your hands into the glowing bowl. The light doesn’t wash off. It soaks in, cool as moonlight, cosy as a hug.'],
    ['Old Wick', 'That’s the Lanternkeeper’s secret: Moonglow. My old hands only manage a flicker these days. Yours are going to SHINE.'],
    () => { setF('moss_rite'); grantPower('moss_glow'); snapPhoto('Glow-getter!', 'moss_photo_glow'); },
    ['Old Wick', 'In dark places it lights up the whole path. And press Q to FLASH it. Shadow creatures hate a flash, and the old builders hid glyph stones that only appear in moonglow.'],
    ['Old Wick', 'Try it on those gnats by the far wall. See the faint glyphs? Flash, and climb!'],
    ['Old Wick', 'Then: the river. I hear shadow-thorns have choked Lilypad Run. Old Ember will be past it, somewhere very, very old.'],
  ]);
}
function mossFoxWickTalk() {
  if (mossFF() >= 4 && !F('moss_rite') && !F('moss_census')) return mossStudyRoom();
  if (F('moss_rite')) { say([['Old Wick', rnd(['Flash with Q! The glyph stones by the far wall will show you.', 'Bioluminescence: light from life! Say it three times fast. I can’t.', 'The river next, {name}. Burn those thorns with a flash.', 'Did you know some fish in the deep, dark sea make their own light too? Little lanterns on their noses! Show-offs.'])]]); return; }
  if (mossFF() < 4) { say([['Old Wick', 'Ah! Exploring, are we? This is Foxfire Hollow. Those mushrooms glow all on their own: nobody lights them.'], ['Old Wick', `Come back with four Moon-fireflies (you have ${mossFF()}) and I’ll show you the Lanternkeeper’s secret.`]]); return; }
  say([
    ['Old Wick', 'Four Moon-fireflies! Then you’re ready. Look around you, {name}. What do you see?'],
    ['me', 'Glowing mushrooms. Glowing worms. Glowing… everything.'],
    ['Old Wick', 'Living light! Fireflies, glowworms, these foxfire mushrooms, even fish in the deepest sea. They make their own light. It has a big name: bio-lu-mi-nes-cence. Light from life.'],
    { choices: [
      ['How do they do it?', [['Old Wick', 'They mix a glow-fuel called luciferin with a helper called luciferase, plus a breath of air. Pop! Light!'], ['Old Wick', 'And it’s COLD light. Almost none of it turns into heat, which is why you can hold a firefly without burning your hand.']]],
      ['Why do they glow?', [['Old Wick', 'Fireflies flash to find each other: every kind has its own blinky code. Some deep-sea fish glow to catch dinner. And some mushrooms glow to invite bugs over to spread their spores.']]],
    ] },
    ['Old Wick', 'Mix living light in the Lumen Bowl, and I can pass the Lanternkeeper’s secret on to you. The recipe’s on my slate. Careful: one of those jars is a trick!'],
    () => setF('moss_fox_talk'),
  ]);
}
SCENES.moss_foxfire = {
  id: 'moss_foxfire', island: 'moss', name: 'Foxfire Hollow', w: 1600, h: 540, ground: 'moss',
  grounds: [[0, 1600, 460]],
  dark: true, darkColor: 'rgba(4,10,18,.84)', playerLight: 150, playerLightCol: '#d8ffe8',
  lights() { return MOSS_FOX_LIGHTS.map((l) => l.slice()); },
  bg(c) { c.fillStyle = vgrad(c, 0, H, ['#02060a', '#06141a', '#0a1c1c']); c.fillRect(0, 0, W, H); },
  back(c) {
    for (let i = 0; i < 14; i++) { const x = i * 120 + 40; c.fillStyle = i % 2 ? '#0c1a1c' : '#0a1618'; c.fillRect(x, 0, 60, 460); }
    for (const [x, y, r, col] of MOSS_FOX_LIGHTS) { mossGlow(c, x, y, r * 0.8, col, 0.4); mossShrooms(c, x, 460, 1, col); }
    rr(c, 30, 330, 90, 130, 40); fs(c, '#020406', 3);
    c.beginPath(); c.ellipse(820, 440, 60, 16, 0, 0, TAU); fs(c, F('moss_lumen') ? '#b8ffd0' : '#2a3a40', 3);
    rr(c, 920, 330, 110, 80, 6); fs(c, '#1a2a2a', 3); c.fillStyle = '#e0f0e8'; c.font = '700 12px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('LIVING LIGHT', 975, 355); c.fillText('1 fuel 2 helper', 975, 375); c.fillText('3 air', 975, 393);
  },
  mid(c) { mossTiles(c, 'grF', 0, 430, 1600, 115, (cc, b0, b1) => mossGround(cc, 0, 1600, 460, 'moss', 640, b0, b1)); mossGlyphHints2D(c, this); },
  plats: [
    { x: 300, y: 350, w: 140, s: 'branch', draw: mossBranchDraw },
    { x: 500, y: 255, w: 130, s: 'branch', draw: mossBranchDraw },
    mossGlyphPlat(1060, 370, 100, 3), mossGlyphPlat(1210, 280, 100, 1), mossGlyphPlat(1370, 190, 110, 5),
  ],
  hazards: () => [mossShadowify(Object.assign(flyer(1240, 330, 120, 34, 0.85, mossDrawGnats, 16), { model3d: moss3Model(moss3GnatsH) }))],
  actors: [
    { name: 'Root Tunnel', door: 'moss_crossroads', spawn: { x: 1385, y: 460 }, x: 70, y: 460, w: 90, h: 140, hint: 'Back to the crossroads' },
    { name: 'Old Wick', x: 640, y: 460, look: MOSS_LOOKS.wick, voice: 0.72, cond: () => F('moss_met_wick'), talk: mossFoxWickTalk },
    { name: 'Lumen Bowl', x: 820, y: 460, w: 120, h: 90, get hint() { return F('moss_lumen') ? 'Lumen Bowl' : 'Look at: the Lumen Bowl'; },
      talk() {
        if (F('moss_rite')) { say([[null, 'The bowl still glows with cold, living light.']]); return; }
        if (F('moss_lumen')) { mossRite(); return; }
        if (mossFF() < 4) { say([[null, 'A stone bowl full of clear spring water, with six jars on a shelf beside it.'], ['Old Wick', 'Not yet, not yet! Four Moon-fireflies first.']]); return; }
        if (!F('moss_census')) return mossStudyRoom();
        if (!F('moss_fox_talk')) { mossFoxWickTalk(); return; }
        openPuzzle(mossLumenPuzzle());
      } },
    { name: 'Wick’s Slate', x: 975, y: 460, w: 110, h: 140, read: { title: 'Wick’s slate', style: 'sign', text: '*LIVING LIGHT* (bio-lu-mi-nes-cence)\nFireflies, glowworms, foxfire mushrooms and deep-sea fish all make their own light.\nThe recipe is always the same:\n*1.* a glow-fuel, called *luciferin*\n*2.* a helper that makes it shine, called *luciferase*\n*3.* a breath of *air* (oxygen)\nIt is COLD light. No fire needed. No fire WANTED!' } },
    { name: 'Foxfire Log', x: 260, y: 460, w: 160, h: 70, read: { title: 'A glowing log', style: 'paper', text: 'An old fallen log, soft with rot, glowing a ghostly green. The glow comes from a mushroom that lives inside the wood.\nPeople have called it *foxfire* for hundreds of years. Long ago, sailors and miners used glowing wood like this as a gentle light that could never start a fire.' } },
  ],
  pickups: [
    { key: 'moss_f1', coin: 5, x: 370, y: 316 }, { key: 'moss_f2', coin: 5, x: 565, y: 220 },
    { key: 'moss_f3', coin: 5, x: 1110, y: 336 }, { key: 'moss_f4', coin: 5, x: 1260, y: 246 },
    { key: 'secret_moss_foxfire', coin: 30, secret: true, x: 1425, y: 150 },
  ],
  onEnter() {
    if (mossFF() >= 4 && !F('moss_rite') && !F('moss_ch3')) {
      setF('moss_ch3');
      cutscene([{ wait: 0.4 }, { card: ['Chapter 3', 'Moonglow'] }, { say: [['Old Wick', 'There you are! Four fireflies, I can see them from here. Come, come! Talk to me, and mind the mushrooms. They bruise.', { mood: 'happy' }]] }]);
    }
  },
};
mossMusic(SCENES.moss_foxfire);
moss3Lights('moss_foxfire', (s) => s[3] || '#9dff9a');
moss3Scene('moss_foxfire', {
  key: () => mossKey() + F('moss_lumen'), lights: 0, floorZ: [-520, 140],
  env: { sky: ['#02060a', '#06141a'], ground: '#0c2020', fog: ['#061416', 700, 3400], sun: ['#8affc8', 0.25, [0.3, 0.9, 0.4]], hemi: ['#3a8a7a', '#0a2020', 0.55], env: 0.1, bloom: [0.62, 0.5, 0.7], exposure: 1.1 },   // was bloom [1.0, 0.6, 0.55]: every glow bled into one pale haze over the play area
  build(K) {
    const lit = F('moss_lumen');
    K.sky(['#02060a', '#06141a']);
    moss3Carpet(K, this, '#16302c', '#c8ffd8');
    moss3Cave(K, 0, 1600, 460, { col: '#20323a', colD: '#141f26', zb: -560, ceil: 0, cols: [[700, 60], [1180, 50]] });
    // giant glowing foxfire logs
    for (const [x, z, len, ry] of [[260, -60, 260, 0.1], [1120, -320, 360, -0.2], [520, -420, 300, 0.3], [1480, -140, 220, 0.05]]) {
      const g = K.group({ x, y: 446, z, ry });
      K.into(g, () => {
        moss3M(K, MOSS3G.cyl(), moss3Mat({ col: '#3a2c2a', tex: 'bark', rough: 1 }), 0, 0, 0, { s: [26, len, 26], rz: Math.PI / 2, cast: true });
        moss3M(K, MOSS3G.cyl(), moss3G('#9dff9a', 1.3, { base: '#5a7a50' }), len / 2 + 1, 0, 0, { s: [22, 2, 22], rz: Math.PI / 2 });
        for (let i = 0; i < 9; i++) { const u = (i / 8 - 0.5) * len * 0.9; moss3M(K, MOSS3G.sphLo(), moss3G('#9dff9a', 1.6), u, -18 - (i % 2) * 6, 16 + (i % 3) * 4, { s: [10 + (i % 3) * 5, 4, 8] }); }
        for (let i = 0; i < 4; i++) moss3M(K, MOSS3G.shelf(), moss3G('#c8ffb0', 1.0, { base: '#d8f0c8' }), -len * 0.3 + i * len * 0.2, -26, 20, { s: 10 + i * 2 });
      });
      moss3Halo(x, 420, z + 40, len * 0.6, '#9dff9a', 0.17);
    }
    // foxfire mushroom clusters everywhere
    // (the cluster for the light at x 150 stands to one side, at 214: at 150 it sat right behind the player where they arrive)
    for (const [x, y, r, col] of MOSS_FOX_LIGHTS) { moss3Shrooms(K, x === 150 ? 214 : x, 460, x === 150 ? -170 : -60 - (x % 5) * 30, 1.1, col, 0.24); moss3Spot(x, y, 20, col, 1.4, 320); }
    for (let i = 0; i < 16; i++) { const h = (a) => M3.hsh(i * a + 4.4); moss3Shroom(K, { x: h(1) * 1600, y: 460, z: -200 - h(2) * 300, s: 1.6 + h(3) * 2.2, col: ['#9dff9a', '#7fffd0', '#c8fff0', '#7fd6ff'][i % 4], lean: (h(4) - 0.5) * 0.4, ha: 0.24 }); }
    // glowworm threads from the ceiling
    for (let x = 40; x < 1600; x += 46) if (M3.hsh(x * 0.37) > 0.3) moss3Curtain(K, { x, y: 30, z: -80 - M3.hsh(x) * 360, w: 12, len: 60 + M3.hsh(x * 1.7) * 220, n: 2, col: '#d8ecff', tip: '#b8f8ff', amp: 2 });
    // the Lumen Spring: stone basin, shelf of jars, Wick's slate, stool and kettle
    K.cyl({ x: 820, y: 460, z: -40, r: 66, rt: 74, h: 34, col: '#4e5a6a', tex: 'stone', seg: 20, cast: true });
    moss3M(K, MOSS3G.disc(), lit ? moss3G('#b8ffd0', 2.4) : moss3Mat({ col: '#0e2a30', rough: 0.05, metal: 0.2 }), 820, 427, -40, { s: 62, rx: Math.PI });
    if (lit) { moss3Halo(820, 420, -10, 160, '#b8ffd0', 0.6); moss3Spot(820, 400, 40, '#b8ffd0', 2, 380); }
    K.box({ x: 900, y: 400, z: -120, w: 150, h: 8, d: 34, col: '#5a3e2c', tex: 'planks' });
    for (let i = 0; i < 6; i++) { const col = ['#d8ff8a', '#ff7a3a', '#ff5aa8', '#9dff9a', '#7fb8ff', '#efe6ff'][i]; K.lathe({ x: 836 + i * 26, y: 392, z: -120, pts: [[0, 0], [9, 0], [10, -18], [6, -24], [6, -28], [0, -28]], col, rough: 0.2, glow: i === 0 || i === 3 ? 1.2 : i === 1 ? 0.8 : 0.1, opacity: 0.85 }); }
    for (const k of [-1, 1]) K.box({ x: 900 + k * 66, y: 460, z: -120, w: 6, h: 60, d: 6, col: '#5a3e2c' });
    K.box({ x: 975, y: 400, z: -60, w: 110, h: 80, d: 6, col: '#1a2a2a', r: 2 });
    K.picture({ x: 975, y: 360, z: -56, w: 100, h: 70, key: 'wickslate', glow: 0.25, draw(c, w, h) { c.fillStyle = '#1e3030'; c.fillRect(0, 0, w, h); c.fillStyle = '#e0f0e8'; c.font = '800 10px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('LIVING LIGHT', w / 2, 13); c.font = '700 9px Nunito, sans-serif'; c.fillText('1 glow-fuel (luciferin)', w / 2, 30); c.fillText('2 helper (luciferase)', w / 2, 44); c.fillText('3 air!   NO FIRE', w / 2, 58); } });
    for (const k of [-1, 1]) K.box({ x: 975 + k * 40, y: 460, z: -60, w: 6, h: 60, d: 6, col: '#5a3e2c' });
    K.cyl({ x: 700, y: 460, z: -90, r: 16, h: 30, col: '#4a3a2a', tex: 'bark' }); K.cyl({ x: 700, y: 430, z: -90, r: 18, h: 5, col: '#5a4a3a', tex: 'planks' });
    K.lathe({ x: 700, y: 425, z: -90, pts: [[0, 0], [10, 0], [12, -10], [8, -16], [0, -16]], col: '#3a6ab0', metal: 0.5, rough: 0.3 });
    // the tunnel mouth back to the crossroads
    for (let i = 0; i < 9; i++) { const a = Math.PI * (1.02 + i / 8 * 0.96), cx = Math.cos(a), sy = Math.sin(a); K.rope({ pts: [[70 + cx * 44, 460 + sy * 100, -30], [70 + cx * 56, 460 + sy * 124, 0], [70 + cx * 64, 460 + sy * 132 + 8, 20]], r: 9 - (i % 3) * 2, col: '#2a2036' }); }
    moss3M(K, MOSS3G.disc(), moss3Mat({ col: '#010304' }), 70, 400, -34, { s: [52, 1, 120], rx: Math.PI / 2 });
    // faint glyph carvings on the far wall where the hidden stones wait
    moss3GlyphHints(K, this);
    moss3Mist(-200, 1800, 450, 60, -300, '#6affc0', 0.14, 0.8); moss3Mist(-200, 1800, 462, 30, 60, '#9dffd0', 0.1, 1.2);
    moss3Flies(0, 1600, 120, 440, 50, { z1: -400, z2: 100, cols: ['#d8ff8a', '#9dff9a', '#b8ffd8', '#9ff0ff'] });
    moss3Fore(K, 0, 1600, 460, 7);
  },
});
// ---------- shared 3D bits for glyph stones ----------
function moss3GlyphPlat(K, p) {
  const g = K.group({ dynamic: true }), inner = K.group({ dynamic: true, parent: g });
  K.into(inner, () => {
    K.box({ x: p.w / 2, y: 16, w: p.w, h: 16, d: 90, col: '#4a8a84', tex: 'stone', r: 5, glow: 0.25, emissive: '#5ecab4' });
    moss3M(K, MOSS3G.box(), moss3Mat({ col: '#9ff0e0', emissive: '#9ff0e0', glow: 1.8, pulse: false }), p.w / 2, 1, 0, { s: [p.w - 10, 1.5, 80] });
    moss3Glyph(K, p.gid, p.w / 2, 8, 46, 10, { glow: 1.6, ink: '#fff6c8' });
    K.glow({ x: p.w / 2, y: 4, z: 20, r: p.w * 1.1, col: '#9ff0e0', opacity: 0.45 });
  });
  K.anim((t) => { const k = mossGlyphFade(); inner.visible = !(k < 1 && Math.sin(t * 22) > 0.2); const pop = clamp((t - MOSS_GLOW.at) / 0.25, 0, 1); inner.scale.set(1, 0.3 + 0.7 * pop, 1); });
}
function moss3GlyphHints(K, sc) {
  for (const p of sc.plats || []) if (p.glyph) {
    const g = K.group({ x: p.x + p.w / 2, y: p.y + 4, z: -30, dynamic: true, when: () => !mossGlyphOn() });
    K.into(g, () => { moss3Glyph(K, p.gid, 0, 0, 0, 12, { glow: 0.7, ink: '#7fe8d0' }); K.glow({ x: 0, y: 0, z: 6, r: 40, col: '#7fe8d0', opacity: 0.22 }); });
  }
}

// ============================================================
// NEW SCENE: Moonwell Observatory — the moon's month, glyph stones, Old Ember
// ============================================================
// draw the moon at phase p (0 new, .25 first quarter lit on the right, .5 full, .75 last quarter lit on the left)
function mossPhaseDraw(c, x, y, r, p, dark = '#1a1e3a', lit = '#fff6dc') {
  circ(c, x, y, r); c.fillStyle = dark; c.fill();
  p = ((p % 1) + 1) % 1; const k = Math.cos(p * TAU);
  if (p > 0.02 && p < 0.98) {
    c.beginPath();
    if (p <= 0.5) { c.arc(x, y, r, -Math.PI / 2, Math.PI / 2, false); c.ellipse(x, y, Math.abs(k) * r, r, 0, Math.PI / 2, -Math.PI / 2, k > 0); }
    else { c.arc(x, y, r, Math.PI / 2, -Math.PI / 2, false); c.ellipse(x, y, Math.abs(k) * r, r, 0, -Math.PI / 2, Math.PI / 2, k > 0); }
    c.closePath(); c.fillStyle = lit; c.fill();
  }
  circ(c, x, y, r); c.lineWidth = Math.max(1.5, r * 0.08); c.strokeStyle = INK; c.stroke();
}
function mossWornMoon(c, x, y, r) { circ(c, x, y, r); c.fillStyle = '#4a4668'; c.fill(); c.strokeStyle = 'rgba(20,16,40,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - r * 0.6, y - r * 0.3); c.lineTo(x - r * 0.1, y); c.lineTo(x - r * 0.3, y + r * 0.5); c.moveTo(x - r * 0.1, y); c.lineTo(x + r * 0.5, y - r * 0.2); c.stroke(); circ(c, x, y, r); c.lineWidth = Math.max(1.5, r * 0.08); c.strokeStyle = INK; c.stroke(); }
const MOSS_PHASE_OPTS = [0.125, 0.375, 0.625, 0.875];
const MOSS_PHASE_NAMES = ['thin, lit on the right', 'fat, lit on the right', 'fat, lit on the left', 'thin, lit on the left'];
function mossMoonwheelPuzzle() {
  const CX = 320, CY = 205, R = 140, SOL = [0, 1, 2, 3];
  const pos = (i) => [CX + Math.sin(i / 8 * TAU) * R, CY - Math.cos(i / 8 * TAU) * R];
  return {
    title: 'The Moonwheel', w: 640, h: 420, solvedFlag: 'moss_wheel', already: 'The Moonwheel is set. Moonlight pours up the well.',
    hint: 'The eight moons go round in order, one month. Click the four loose moons to turn them. The mural by the door explains how the moon changes.',
    init: () => ({ d: [2, 3, 0, 1] }),
    draw(c, st, t) {
      c.fillStyle = vgrad(c, 0, 420, ['#0a0c26', '#141c3e', '#1c2a4a']); c.fillRect(0, 0, 640, 420);
      circ(c, CX, CY, R + 50); fs(c, '#4e4a6c', 4); circ(c, CX, CY, R - 46); fs(c, '#3a3658', 3);
      c.save(); c.translate(CX, CY); c.rotate(t * 0.1); for (let i = 0; i < 12; i++) { c.rotate(TAU / 12); c.fillStyle = 'rgba(200,220,255,.2)'; c.fillRect(-2, -R + 52, 4, 14); } c.restore();
      c.fillStyle = '#c8d8ff'; c.font = '800 14px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('one month', CX, CY - 4); c.fillText('↻ this way round', CX, CY + 16);
      for (let i = 0; i < 8; i++) {
        const [x, y] = pos(i), fixed = i % 2 === 0, p = fixed ? i / 8 : MOSS_PHASE_OPTS[st.d[(i - 1) / 2]];
        if (!fixed) { circ(c, x, y, 40); fs(c, '#6a6690', 3); }
        mossPhaseDraw(c, x, y, fixed ? 30 : 33, p);
        c.fillStyle = fixed ? '#bfc8ee' : '#ffd25a'; c.font = '800 11px Nunito, sans-serif';
        const lab = ['NEW', '', 'FIRST QUARTER', '', 'FULL', '', 'LAST QUARTER', ''][i];
        if (lab) { const ly = y + (y > CY + 10 ? 48 : y < CY - 10 ? -40 : 48); c.fillText(lab, x, ly); }
      }
      const ok = st.d.every((v, i) => v === SOL[i]);
      if (ok) { mossGlow(c, CX, CY, 200, '#cfe0ff', 0.5); }
    },
    click(x, y, st) {
      for (let k = 0; k < 4; k++) { const [px, py] = pos(k * 2 + 1); if (Math.hypot(x - px, y - py) < 42) { st.d[k] = (st.d[k] + 1) % 4; sfx('click'); return; } }
    },
    check: (st) => st.d.every((v, i) => v === SOL[i]), solveDelay: 900,
    onSolve() {
      say([[null, 'Clunk… clunk… the Moonwheel turns into place. A beam of moonlight shoots straight up the old well to the brass orrery at the very top of the tower…'],
        () => { sfx('magic'); shake(5, 0.8); flash('#e8f0ff', 0.6); },
        [null, '…and something up there yawns, stretches, and begins to glow.'],
        ['me', 'Old Ember! Now I just need to get up there.'],
        ...(hasPower('moss_glow') ? [['me', 'Those faint glyphs on the walls… a Moonglow flash should wake the hidden stones. (Press Q.)']] : [['me', 'Those faint glyphs on the walls look like hidden stones. Old Wick’s Moonglow would light them up.']])]);
    },
  };
}
SCENES.moss_observatory = {
  id: 'moss_observatory', island: 'moss', name: 'Moonwell Observatory', w: 1500, h: 1000, ground: 'stone',
  grounds: [[0, 1500, 920]],
  bg(c) { c.fillStyle = vgrad(c, 0, H, ['#070a24', '#14204e', '#1f3e66']); c.fillRect(0, 0, W, H); },
  back(c) {
    c.fillStyle = '#2e2a48'; c.fillRect(0, 120, 1500, 800);
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, x = 750 + Math.sin(a) * 260, y = 560 - Math.cos(a) * 260; if (i % 2) mossWornMoon(c, x, y, 34); else mossPhaseDraw(c, x, y, 34, i / 8, '#22264a', '#e8e0c0'); }
    circ(c, 750, 560, 120); fs(c, '#3a3658', 3);
    c.fillStyle = F('moss_wheel') ? 'rgba(220,235,255,.25)' : 'rgba(0,0,0,.2)'; c.fillRect(710, 140, 80, 780);
    rr(c, 600, 120, 320, 30, 8); fs(c, '#c9a24a', 3);
  },
  mid(c) { mossGlyphHints2D(c, this); },
  plats: [
    { x: 170, y: 800, w: 170, s: 'stone', draw: mossStoneDraw },
    { x: 410, y: 690, w: 150, s: 'stone', draw: mossStoneDraw },
    mossGlyphPlat(630, 590, 100, 1), mossGlyphPlat(810, 490, 100, 2),
    { x: 970, y: 400, w: 340, s: 'stone', draw: mossStoneDraw },
    mossGlyphPlat(1190, 290, 100, 3), mossGlyphPlat(990, 200, 100, 5),
    { x: 600, y: 150, w: 320, s: 'stone', draw: mossStoneDraw },
    mossGlyphPlat(440, 222, 100, 6), mossGlyphPlat(250, 300, 100, 7),
  ],
  actors: [
    { name: 'Back to the Hall', door: 'moss_shrine', spawn: { x: 1560, y: 460 }, x: 60, y: 920, w: 90, h: 150, hint: 'Back to the Hall of Moons' },
    { name: 'Moonwheel', x: 750, y: 920, w: 200, h: 170, get hint() { return F('moss_wheel') ? 'Moonwheel' : 'Look at: the Moonwheel'; }, puzzle: () => mossMoonwheelPuzzle() },
    { name: 'Moon Mural', x: 330, y: 920, w: 170, h: 160, read: { title: 'The Moon’s Month (carved round the wall)', style: 'sign', text: 'Eight moons in a ring, but four of them have crumbled away. Under them, worn old words:\n*The moon grows from the right, and shrinks from the right.*\nNew moon: dark. Then a thin smile of light on the RIGHT (a crescent). Then half. Then fat and nearly round (gibbous). Then FULL.\nThen it shrinks again: fat, half, thin… now lit on the LEFT, until it is dark once more.\nOne whole turn takes about twenty-nine and a half days.\n(Pencilled underneath in Juniper’s handwriting: “Growing = waxing. Shrinking = waning. Lit on the right? It’s getting bright!”)' } },
  ],
  pickups: [
    mossFlyPickup('shrine', 770, 104, [[null, 'The oldest Moon-firefly blinks at you slowly, like a grandparent deciding whether to approve.'], ['me', 'Everyone’s waiting for you, Old Ember.'], [null, 'She glows. Approved.']], () => F('moss_wheel')),
    { key: 'moss_o1', coin: 5, x: 255, y: 766 }, { key: 'moss_o2', coin: 5, x: 485, y: 656 }, { key: 'moss_o3', coin: 5, x: 1140, y: 366 },
    { key: 'secret_moss_orrery', coin: 30, secret: true, x: 300, y: 262 },
  ],
};
mossMusic(SCENES.moss_observatory);
moss3Scene('moss_observatory', {
  key: () => mossKey() + F('moss_wheel'), lights: 5, floorZ: [-330, 140],
  env: { sky: ['#03040f', '#0a1030', '#16245a', '#1c2c5a'], fog: ['#141a40', 1200, 5200], sun: ['#c8d8ff', 1.1, [-0.3, 0.9, 0.45]], hemi: ['#7a8ae8', '#2a2848', 1.15], env: 0.25, bloom: [0.8, 0.5, 0.66], exposure: 1.1 },
  build(K) {
    const W2 = F('moss_wheel'), Z = -330;
    moss3Sky(K, { moon: [760, -120, 70], stars: 380, stops: ['#03040f', '#0a1030', '#16245a', '#1c2c5a'] });
    // the round tower: curved back wall of big stone blocks, ribs, a gallery rail, an open dome
    for (let i = 0; i < 15; i++) { const a = (i / 14 - 0.5) * 1.9, x = 750 + Math.sin(a) * 900, z = Z - 40 - (1 - Math.cos(a)) * 420; const m = K.box({ x, y: 930, z, w: 136, h: 820, d: 40, col: i % 2 ? '#3a3658' : '#34304f', tex: 'stone', tile: 90, cast: false }); m.rotation.y = -a; }
    for (let i = 0; i < 6; i++) { const x = 140 + i * 244; K.box({ x, y: 930, z: Z + 10, w: 30, h: 820, d: 40, col: '#4e4a6c', tex: 'stone', tile: 60, r: 4 }); K.box({ x, y: 128, z: Z + 16, w: 52, h: 24, d: 52, col: '#5e5a7c', tex: 'stone', r: 3 }); }
    K.box({ x: 750, y: 120, z: Z + 30, w: 1700, h: 26, d: 60, col: '#5a5678', tex: 'stone', r: 4 });
    moss3M(K, M3.geo('m3domeRing', () => new THREE.TorusGeometry(820, 26, 8, 40, Math.PI)), moss3Mat({ col: '#4e4a6c', tex: 'stone' }), 750, 120, Z - 200, { rx: 0.2 });
    // the great mural: eight moons in a ring (the month), carved and glowing
    // (the words sit in the upper half of the ring: in the middle they were hidden behind the Moonwheel's gold rim)
    K.picture({ x: 750, y: 560, z: Z + 32, w: 600, h: 600, key: 'moonring2', alpha: true, glow: 0.35, draw(c, w, h) {
      c.strokeStyle = 'rgba(200,215,255,.5)'; c.lineWidth = 6; c.beginPath(); c.arc(w / 2, h / 2, 250, 0, TAU); c.stroke();
      for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, x = w / 2 + Math.sin(a) * 250, y = h / 2 - Math.cos(a) * 250; if (i % 2) mossWornMoon(c, x, y, 40); else mossPhaseDraw(c, x, y, 40, i / 8, '#26284e', '#f4ecd0'); }
      c.fillStyle = 'rgba(220,230,255,.8)'; c.font = '800 26px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('THE MOON’S MONTH', w / 2, h / 2 - 104); c.font = '700 18px Nunito, sans-serif'; c.fillText('grows from the right', w / 2, h / 2 - 76); c.fillText('shrinks from the right', w / 2, h / 2 - 54); } });
    // stone landings and their supports (the natural platforms)
    for (const p of this.plats) if (!p.glyph) { K.box({ x: p.x + p.w / 2, y: p.y + 40, z: -150, w: p.w, h: 24, d: 220, col: '#4e4a6c', tex: 'stone', r: 4 }); }
    // the floor: a mosaic of moons around the Moonwell
    K.cyl({ x: 750, y: 920, z: -60, r: 120, h: 6, col: '#6a6690', tex: 'stone', seg: 28 });
    K.picture({ x: 750, y: 916, z: -60, w: 240, h: 240, key: 'wellmosaic', glow: 0.25, draw(c, w, h) { c.fillStyle = '#2a2a50'; c.beginPath(); c.arc(w / 2, h / 2, w / 2, 0, TAU); c.fill(); for (let i = 0; i < 8; i += 2) { const a = i / 8 * TAU; mossPhaseDraw(c, w / 2 + Math.sin(a) * 90, h / 2 - Math.cos(a) * 90, 16, i / 8, '#1a1e3a', '#e8e0c0'); } c.fillStyle = '#05060f'; c.beginPath(); c.arc(w / 2, h / 2, 46, 0, TAU); c.fill(); } }).rotation.x = -Math.PI / 2;
    // the Moonwheel itself: a big stone dial on a plinth
    const wheel = K.group({ x: 750, y: 700, z: -150, dynamic: true });
    K.into(wheel, () => { moss3M(K, MOSS3G.cyl(), moss3Mat({ col: '#5a5678', tex: 'stone' }), 0, 0, 0, { s: [86, 16, 86], rx: Math.PI / 2 }); moss3M(K, MOSS3G.ring(), moss3Mat({ col: '#c9a24a', metal: 0.8, rough: 0.3 }), 0, 0, 17, { s: 86 });
      K.picture({ x: 0, y: 0, z: 18, w: 150, h: 150, key: 'wheelface' + (W2 ? 1 : 0), alpha: true, glow: W2 ? 0.9 : 0.3, draw(c, w, h) { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, fixed = i % 2 === 0; mossPhaseDraw(c, w / 2 + Math.sin(a) * 52, h / 2 - Math.cos(a) * 52, 14, fixed || W2 ? i / 8 : 0.5 + i * 0.13, '#22264a', '#f4ecd0'); } } }); });
    K.box({ x: 750, y: 920, z: -150, w: 60, h: 140, d: 50, col: '#4e4a6c', tex: 'stone', r: 4 });
    K.anim((t) => { wheel.rotation.z = W2 ? Math.sin(t * 0.4) * 0.05 : 0; });
    // the brass orrery at the top: moon and rings turning on a tall mast
    K.cyl({ x: 760, y: 150, z: -90, r: 8, h: 760, col: '#c9a24a', metal: 0.8, rough: 0.3 });
    const orr = K.group({ x: 760, y: 70, z: -60, dynamic: true }), arms = [];
    K.into(orr, () => {
      moss3M(K, MOSS3G.ring(), moss3Mat({ col: '#d8b04a', metal: 0.85, rough: 0.25 }), 0, 0, 0, { s: [130, 130, 60], rx: Math.PI / 2 });
      moss3M(K, MOSS3G.ring(), moss3Mat({ col: '#d8b04a', metal: 0.85, rough: 0.25 }), 0, 0, 0, { s: [90, 90, 50], rx: 1.2 });
      for (let i = 0; i < 4; i++) { const a = K.group({ dynamic: true }); arms.push(a); K.into(a, () => { K.cyl({ x: 0, y: 0, r: 2, h: 120 - i * 20, col: '#c9a24a', metal: 0.8, rz: Math.PI / 2 }); K.sphere({ x: 120 - i * 20, y: 0, r: 10 + i * 3, col: ['#9ff0ff', '#ff8fd0', '#d8ff8a', '#c8b8ff'][i], glow: W2 ? 1.2 : 0.2, rough: 0.4 }); }); }
      K.sphere({ x: 0, y: 10, r: 28, col: '#f4ecd0', glow: W2 ? 1.6 : 0.15, rough: 0.5 });
    });
    K.anim((t) => { arms.forEach((a, i) => { a.rotation.y = t * (0.3 + i * 0.17) + i; }); orr.rotation.y = t * 0.05; });
    if (W2) { moss3Shaft(750, 150, 920, 70, 140, -60, '#dfe8ff', 0.3, 0); moss3Halo(760, 80, -20, 240, '#fff6dc', 0.55, { g: 0 }); moss3Spot(760, 110, 60, '#fff2c0', 2.2, 420); }
    moss3Spot(750, 820, 60, '#bcd8ff', 1.4, 420, { g: 0 }); moss3Spot(330, 820, 60, '#ffc870', 1.2, 360, { g: 0 }); moss3Spot(1140, 360, 60, '#bcd8ff', 1.2, 400, { g: 0 }); moss3Spot(760, 200, 60, '#bcd8ff', 1.0, 400, { g: 0 });
    // braziers, vines, moss and the door back to the hall
    for (const x of [200, 1300]) { K.cyl({ x, y: 920, z: -120, r: 16, rt: 26, h: 56, col: '#5a5678', tex: 'stone' }); moss3M(K, MOSS3G.sphLo(), moss3G('#ffc870', 2), x, 858, -120, { s: [18, 10, 18] }); moss3Halo(x, 850, -100, 70, '#ffc870', 0.5, { g: 0 }); }
    for (const x of [60, 480, 1010, 1440]) moss3Vine(K, x, 120, 300 + (x % 7) * 40, Z + 40);
    for (let x = 80; x < 1500; x += 160) moss3Curtain(K, { x, y: 130, z: Z + 50, w: 50, len: 40 + M3.hsh(x) * 80, n: 4 });
    K.box({ x: 60, y: 920, z: -20, w: 100, h: 160, d: 30, col: '#141032' }); moss3M(K, M3.geo('m3obsArch', () => new THREE.TorusGeometry(50, 10, 8, 16, Math.PI)), moss3Mat({ col: '#5a5678', tex: 'stone' }), 60, 760, -10, {});
    moss3Shrooms(K, 980, 920, -100, 1.0, MOSS_VIO); moss3Shrooms(K, 520, 920, -140, 0.9, MOSS_TEAL); moss3Fern(K, { x: 1220, y: 922, z: -80 }); moss3Fern(K, { x: 280, y: 922, z: -60, s: 1.1 });
    moss3GlyphHints(K, this);
    moss3Mist(-300, 1800, 900, 80, -200, '#8aa8e0', 0.14, 0.8);
    moss3Flies(0, 1500, 150, 880, 40, { z1: -300, z2: 80, cols: ['#c8d8ff', '#fff6dc', '#9ff0ff'] });
  },
});

// ============================================================
// NEW SCENE: Buffo's Hideaway — three clues, and the polisher shows his true colours
// ============================================================
const MOSS_HIDE = { buffo: false, boat: 1290, boatGo: false };
function mossClue(key, lines) {
  const first = !F('moss_evid_' + key);
  setF('moss_evid_' + key); sfx(first ? 'secret' : 'page');
  const n = mossEvid();
  say([...lines, ...(first ? [[null, `Clue found! (${n} of 3)`]] : [])], () => { if (n >= 3 && first && !F('moss_reveal')) mossWho(); });
}
// three clues are on the table: Gloomble asks who they point to, and the PLAYER names the culprit.
// A wrong name costs a line from Gloomble and another go; it also resumes here after a reload (the scene's onEnter, or talking to Gloomble).
function mossWho() {
  const G = 'Gloomble'; let right = false;
  const wrong = (who, why) => [who, [[G, why, { mood: 'sad' }], () => setF('moss_who_wrong')]];
  say([
    [G, F('moss_who_wrong') ? 'Think! A cart. A B with antennae. Oil that isn’t polish. And “shine on”. WHO is the nice man?' : 'Oil that isn’t polish. A machine that grows thorns. Cages with a B. So WHO is the nice man?'],
    { choices: [
      wrong('Old Wick, the Lanternkeeper', 'The kettle man? He smells of pickles and paint, not boats. And he hasn’t got a cart!'),
      ['Buffo, the lantern-polisher', [() => { right = true; }]],
      wrong('Chef Bramblebuns', 'The soup man? His soup mumbles, but it doesn’t smell like an engine!'),
    ] },
  ], () => { if (F('moss_reveal')) return; if (right) mossReveal(); else mossWho(); });
}
function mossReveal() {
  const b = mossActor('moss_hideout', 'Buffo Brassbuckle');
  cutscene([
    { do: () => { MOSS_HIDE.buffo = true; b.x = 40; b.look = MOSS_BUFFO; } },
    { say: [['me', 'Buffo! His “polish” is engine oil, and his engine grows the thorns. And he gave you that hammer.'], ['Gloomble', 'The shine-on man! It was HIM. It was all him!', { mood: 'wow' }], ['Gloomble', '…and he’s right behind you.', { mood: 'sad' }]] },
    { walk: 'Buffo Brassbuckle', to: Math.max(160, P.x - 170), speed: 150 },
    { face: 'me', dir: -1 },
    { say: [
      ['Buffo Brassbuckle', 'Well, well, WELL. Shine on, sunshine. Snooping, are we?', { mood: 'smug' }],
      ['me', 'Why turn the lights off if you’re selling lamps?'],
      ['Buffo Brassbuckle', 'Lamp sales? Pennies. But a ticket to see the last Moonmoth in the world? I can charge whatever I want.', { mood: 'happy' }],
      ['Gloomble', 'You said you were my FRIEND! You said if I tapped the lantern, the hurting would stop!', { mood: 'sad' }],
      ['Buffo Brassbuckle', 'And it did stop! For almost an hour! You’re welcome.'],
    ] },
    { do: () => { b.look = MOSS_BUFFO_COLLECTOR; sfx('whoosh'); burst(b.x, b.y - 60, ['#e8a04a', '#fff3d6', '#5a6274'], 18); } },
    { say: [[null, 'Buffo whips off his apron. A row of tiny glass cases clinks together.'], ['Buffo Brassbuckle', 'I’ll use a little live bait. Ooh, five pieces in one jar. How handy!', { mood: 'smug' }]] },
    { do: () => { take('moss_jar'); sfx('whoosh'); flash('#ffffff', 0.5); burst(P.x, P.y - 60, ['#f4ff9e', '#fff'], 16); } },
    { say: [[null, 'Buffo flicks his polishing rag. A gust of wind snatches the firefly jar right out of your hands and into his!'], ['me', 'HEY! Give those back!'], ['Buffo Brassbuckle', 'Toodle-oo, sunshine! Mind the thorns!', { mood: 'happy' }]] },
    { walk: 'Buffo Brassbuckle', to: 1290, speed: 320 },
    { do: () => { MOSS_HIDE.buffo = false; MOSS_HIDE.boatGo = true; shake(9, 1); sfx('chug'); MOSS_HOOK.thorns = 0; } },
    { wait: 0.6 },
    { say: [[null, 'He hops into his cart, which (of course) is also a boat, and yanks a lever. Black thorns burst out of the walls as the cart-boat zooms off down the underground stream!'], ['Gloomble', 'My bark raft is tied up at the dock! Quick, quick, QUICK!', { mood: 'wow' }]] },
    { do: () => { setF('moss_reveal'); snapPhoto('Buffo’s true colours', 'moss_photo_reveal'); } },
    { card: ['Chapter 4', 'The Shadow-Machine'] },
    { scene: 'moss_rapids', spawn: { x: 445, y: 448 } },
  ]);
}
SCENES.moss_hideout = {
  id: 'moss_hideout', island: 'moss', get name() { return F('moss_reveal') ? 'Buffo’s Hideaway' : 'The Root Workshop'; }, w: 1600, h: 540, ground: 'cave',   // not named for its owner until the player has worked out who that is
  grounds: [[0, 1180, 460]],
  kill: [[1180, 1600, 478, '#7fd6ff']],
  dark: true, darkColor: 'rgba(10,6,24,.8)', playerLight: 160,
  lights() { const L = [[300, 330, 200, '#ffc870'], [620, 300, 220, '#ffd8a0'], [900, 330, 200, '#ffc870'], [1300, 380, 220, '#9ff0ff'], [150, 380, 90, '#9b7bff']]; if (mossLit()) L.push([800, 150, 300, '#fff2c0']); return L; },
  bg(c) { c.fillStyle = vgrad(c, 0, H, ['#0a0616', '#160e28']); c.fillRect(0, 0, W, H); },
  back(c) {
    c.fillStyle = '#241a34'; c.fillRect(0, 60, 1600, 410);
    for (const x of [280, 360]) { rr(c, x - 26, 400, 52, 60, 10); fs(c, '#6a4a30', 3); }
    rr(c, 520, 380, 200, 16, 4); fs(c, '#6a4a30', 3); rr(c, 540, 300, 160, 80, 4); fs(c, '#3a6ab0', 3);
    for (const x of [820, 900]) { rr(c, x - 34, 392, 68, 68, 4); fs(c, '#7a5a3a', 3); mossMark(c, x, 426, 18); }
    c.fillStyle = '#0e2a3a'; c.fillRect(1180, 470, 420, 80);
    if (!MOSS_HIDE.boatGo && !F('moss_reveal')) { c.save(); c.translate(MOSS_HIDE.boat, 470); mossCartDraw(c, T); c.restore(); }
  },
  mid(c) { mossTiles(c, 'grH', 0, 430, 1180, 115, (cc, b0, b1) => mossGround(cc, 0, 1180, 460, 'cave', 640, b0, b1)); mossGlyphHints2D(c, this); },
  plats: [
    { x: 1180, y: 452, w: 240, s: 'wood', draw: mossDeckDraw },
    mossGlyphPlat(1000, 360, 100, 6), mossGlyphPlat(830, 270, 100, 7), mossGlyphPlat(650, 190, 120, 1),
  ],
  hazards: () => [mossShadowify(Object.assign(flyer(880, 300, 130, 30, 0.8, mossDrawGnats, 16), { model3d: moss3Model(moss3GnatsH) }))],
  actors: [
    { name: 'Root Tunnel', door: 'moss_burrow', spawn: { x: 1180, y: 460 }, x: 60, y: 460, w: 90, h: 140, hint: 'Back to Gloomble’s burrow' },
    { name: 'Gloomble', x: 200, y: 460, w: 100, h: 110, voice: 0.9, bubbleY: 330, cond: () => F('moss_gloom_happy') && !F('moss_reveal'),
      talk() { if (mossEvid() >= 3) { mossWho(); return; } say([['Gloomble', rnd(['He keeps his things in here. I can see in the dark, remember? Look at EVERYTHING.', 'Something smells like a boat. Boats don’t live in caves. Usually.', 'Three things seem wrong to me: the papers on the bench, the barrels, and the crates.'])]]); },
      model3d: (K) => { const g = K.group({ z: -52, dynamic: true }); let u; K.into(g, () => { u = moss3Gloomble(K, () => ({ goggles: true, happy: mossEvid() < 3, scared: false })); }); return u; } },   // behind the path, like the other creatures (see moss3Back, defined later)
    { name: 'Polish Barrels', x: 320, y: 460, w: 120, h: 90, hint: 'Look at: polish barrels',
      talk() { mossClue('oil', [[null, 'Two big barrels stencilled “BUFFO’S SECRET-RECIPE POLISH”. You pry a lid open. Black, thick, slippery…'], ['me', F('moss_odd_sap') ? 'This isn’t polish. It’s ENGINE OIL! The same stuff that oozes out of the shadow-thorns!' : 'This isn’t polish. It’s ENGINE OIL! What does a lantern-polisher want with barrels of engine oil?']]); } },
    { name: 'Blueprint', x: 620, y: 460, w: 200, h: 170, hint: 'Look at: papers on the bench',
      talk() { openNote({ title: 'A blueprint, pinned to the bench', style: 'paper', text: '*THE GLOOM ENGINE* (Mk. II), patent pending.\nBurns oil. Puffs out shadow. Grows shadow-thorns along its root-pipes.\n*Step 1.* Bury root-pipes under the jungle. Test engine nightly. QUIETLY.\n*Step 2.* Smother the old lamps with smoke. Set out new ones.\n*Step 3.* Copy every firefly flash. Shut lid on first flutter.\nNOTE: the big glass eye is VERY delicate. Do not flash bright lights at it. Seriously.' }); mossClue('print', [['me', 'A machine that makes the dark… and the thorns! And it has a weak spot: its big glass eye hates bright light.']]); } },
    { name: 'Velvet Cages', x: 860, y: 460, w: 160, h: 90, hint: 'Look at: crates',
      talk() { mossClue('crate', [[null, 'Twenty-seven little cages. A velvet cushion and a water dish in each. The locks are stamped with a brass B that has antennae.'], ['me', F('moss_odd_swirl') ? 'The same stamp as on the polisher’s cart!' : 'There’s a B on Gloomble’s hammer too.']]); } },
    { name: 'Speaking Tube', x: 1060, y: 460, w: 60, h: 140, hint: 'Listen: speaking tube',
      talk() { setF('moss_tube'); say([[null, 'You put your ear to the tube. A tiny voice is singing in a language you don’t know.'], ['Gloomble', 'A singing beetle. He said he was letting it go last week.']]); } },
    { name: 'Buffo’s Cot', x: 470, y: 460, w: 120, h: 60, read: { title: 'Buffo’s cot', style: 'paper', text: 'A tidy little cot with a frilly pillow. Embroidered on it: *SHINE ON, BUFFO.*\nOn the side table: a teapot, a polishing rag, and a circus poster. “See the world’s LAST singing beetle!” The date has been crossed out and changed six times.' } },
    { name: 'Buffo Brassbuckle', x: 40, y: 460, look: MOSS_BUFFO, voice: 0.95, passive: true, cond: () => MOSS_HIDE.buffo },
    { name: 'Thornwater Dock', x: 1300, y: 452, w: 140, h: 120, hint: 'Take Gloomble’s raft', cond: () => F('moss_reveal'),
      talk() {
        if (!F('moss_rapids_done')) { goScene('moss_rapids', { x: 445, y: 448 }); return; }
        if (S.stamps.includes('moss')) { say([['me', 'Gloomble’s bark raft. Fancy another run down Thornwater Rapids?'], { choices: [['Perfect-run challenge! (No splash, no bump.)', [() => { MOSS_RAFT.trial = true; goScene('moss_rapids', { x: 445, y: 448 }); }]], ['Not now.', []]] }]); return; }
        say([[null, 'Gloomble’s bark raft bobs at the dock. The rapids roar somewhere downstream.']]);
      },
      model3d: (K) => { moss3Raft(K, { w: 200 }); } },
  ],
  pickups: [
    mossFilePick('moss_filep2', 715, 150, 'moss_file2'),
    { key: 'secret_moss_hideout', coin: 30, secret: true, x: 520, y: 425, hidden: true },
  ],
  onEnter() { MOSS_HIDE.buffo = false; MOSS_HIDE.boatGo = F('moss_reveal'); if (mossEvid() >= 3 && !F('moss_reveal')) { cutscene([{ wait: 0.4 }], mossWho); return; } if (F('moss_gloom_happy') && !F('moss_reveal') && !F('moss_hide_intro')) { setF('moss_hide_intro'); say([['Gloomble', 'This is it. His secret room. He made me promise never to come in here. I’m breaking a promise! I feel so naughty!', { mood: 'wow' }], ['Gloomble', 'Let’s look for clues. Quick, before he comes back.']]); } },
};
mossMusic(SCENES.moss_hideout);
moss3Lights('moss_hideout', (s) => s[3] || '#ffc870');
moss3Scene('moss_hideout', {
  key: () => mossKey() + F('moss_reveal'), lights: 0, floorZ: [-300, 140], noWater: true,
  env: { sky: ['#0a0616', '#160e28'], ground: '#1a1228', fog: ['#160e2a', 900, 3200], sun: ['#ffc890', 0.3, [0.3, 0.9, 0.4]], hemi: ['#8a6ac8', '#3a2430', 0.9], env: 0.2, bloom: [0.85, 0.55, 0.6], exposure: 1.15 },
  build(K) {
    const Z = -300, rev = F('moss_reveal');
    K.sky(['#0a0616', '#160e28']);
    moss3Carpet(K, this, '#2a2036', '#ffffff');
    // zb -440: the cave's rock blobs (90 deep) stay behind the plank wall at z -300. At -380 they bulged through it and covered the corners of the blueprint and the map.
    moss3Cave(K, 0, 1600, 460, { col: '#3a2c52', colD: '#2a2040', zb: -440, ceil: 10 });
    // rough plank walls where Buffo has fitted out the cave
    for (let i = 0; i < 10; i++) K.box({ x: 120 + i * 104, y: 470, z: Z, w: 100, h: 300, d: 10, col: ['#5a3e30', '#4e3428', '#62442e'][i % 3], tex: 'planks', tile: 60, r: 2 });
    K.box({ x: 640, y: 172, z: Z + 10, w: 1100, h: 14, d: 20, col: '#3a2820', tex: 'planks' });
    // polish barrels
    for (const [x, z] of [[280, -80], [360, -60], [320, -150]]) { K.barrel({ x, y: 460, z, s: 1.1, col: '#6a4a30' }); K.picture({ x, y: 430, z: z + 30, w: 40, h: 18, key: 'polishlbl', draw(c, w, h) { c.fillStyle = '#e8a04a'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a1a10'; c.font = '800 8px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('POLISH', w / 2, 12); } }); }
    moss3M(K, MOSS3G.disc(), moss3Mat({ col: '#05040a', rough: 0.05, metal: 0.4 }), 330, 459, 0, { s: [60, 1, 22] });
    // workbench with the blueprint, lamp, tools
    K.box({ x: 620, y: 400, z: -60, w: 220, h: 12, d: 80, col: '#6a4a30', tex: 'planks' }); for (const k of [-1, 1]) K.box({ x: 620 + k * 96, y: 460, z: -60, w: 10, h: 60, d: 60, col: '#5a3e2c' });
    K.picture({ x: 620, y: 300, z: Z + 12, w: 200, h: 120, key: 'gloomprint', glow: 0.3, draw(c, w, h) { c.fillStyle = '#2a5aa0'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d8ecff'; c.lineWidth = 2; c.strokeRect(6, 6, w - 12, h - 12); c.beginPath(); c.arc(100, 64, 30, 0, TAU); c.moveTo(70, 64); c.lineTo(40, 100); c.moveTo(130, 64); c.lineTo(160, 100); c.rect(84, 18, 32, 18); c.moveTo(100, 18); c.lineTo(100, 8); c.stroke(); c.beginPath(); c.arc(100, 64, 12, 0, TAU); c.stroke(); c.fillStyle = '#d8ecff'; c.font = '800 11px Nunito, sans-serif'; c.fillText('GLOOM ENGINE', 12, 22); c.fillText('eye = weak!', 128, 50); } });
    K.lamp({ x: 700, y: 400, z: -80, h: 40, light: false }); moss3Halo(700, 350, -50, 80, '#ffd8a0', 0.5, { g: 0 });
    for (let i = 0; i < 4; i++) K.box({ x: 540 + i * 20, y: 388, z: -50, w: 6, h: 24, d: 6, col: ['#9aa3b8', '#c9a24a', '#c98a5a', '#9aa3b8'][i], metal: 0.6 });
    // the cot and tea set
    K.box({ x: 470, y: 450, z: -110, w: 120, h: 20, d: 60, col: '#8a6a9a', tex: 'fabric', r: 6 }); K.box({ x: 420, y: 436, z: -110, w: 34, h: 14, d: 40, col: '#fff3d6', r: 6 });
    K.lathe({ x: 520, y: 440, z: -80, pts: [[0, 0], [9, 0], [11, -8], [6, -14], [0, -14]], col: '#e8524a', rough: 0.3 });
    // Travelling cages, stacked
    for (const [x, y, z, s] of [[830, 460, -80, 64], [900, 460, -70, 60], [860, 396, -80, 56], [960, 460, -150, 70]]) { K.box({ x, y, z, w: s, h: s, d: s, col: '#7a5a3a', tex: 'planks', tile: 40, r: 3, cast: true }); moss3Mark(K, x, y - s / 2, z + s / 2 + 1, s * 0.3, { glow: 0.18 }); }
    // the speaking tube
    K.cyl({ x: 1060, y: 460, z: -40, r: 6, h: 120, col: '#c9a24a', metal: 0.85, rough: 0.25 }); K.cone({ x: 1060, y: 340, z: -40, r: 16, h: 24, col: '#c9a24a', metal: 0.85, rough: 0.25, rx: Math.PI });
    // the underground stream and the dock
    moss3Water(K, 1180, 1900, 474, { z1: -400, z2: 200, col: '#0e3a4a' });
    for (const k of [0, 1, 2]) moss3Post(K, 1190 + k * 110, 480, 40, 60);
    moss3Halo(1300, 400, -100, 160, '#9ff0ff', 0.25);
    if (!rev) { const bt = K.group({ x: MOSS_HIDE.boat, y: 470, z: -40 }); K.into(bt, () => moss3BuffoCart(K, { z: 0 })); }
    // a map of the Hollow on the wall, with the summit circled
    K.picture({ x: 940, y: 290, z: Z + 12, w: 140, h: 100, key: 'buffomap2', glow: 0.2, draw(c, w, h) { c.fillStyle = '#e8dcb8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#6a5a3a'; c.lineWidth = 2; c.beginPath(); c.moveTo(10, 80); c.quadraticCurveTo(50, 30, 70, 20); c.quadraticCurveTo(90, 30, 130, 80); c.stroke(); c.strokeStyle = '#e8524a'; c.lineWidth = 3; c.beginPath(); c.arc(70, 22, 12, 0, TAU); c.stroke(); c.fillStyle = '#e8524a'; c.font = '800 11px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('MOTH TRAP!', w / 2, 94); } });   // the words sit along the bottom, clear of the glyph stone that floats in front of this wall
    moss3GlyphHints(K, this);
    moss3Shrooms(K, 228, 460, -150, 0.7, MOSS_VIO); moss3Shrooms(K, 1120, 460, -60, 0.6, MOSS_TEAL);   // was at x 160, right behind the player where they arrive
    moss3Flies(0, 1600, 120, 440, 14, { z1: -280, z2: 60, cols: ['#9ff0ff', '#c8b8ff'] });
  },
});

// ============================================================
// NEW SCENE: Thornwater Rapids — the raft chase
// ============================================================
const MOSS_RAFT = { seg: 0, cp: 0, v: 0, slowT: 0, ride: false, hits: 0, falls: 0, t0: 0, trial: false, sinkT: 0, boat: 900, bombT: 2.5, balloon: 0, done: false };
const MOSS_RAFT_P = { x: 330, y: 448, w: 230, s: 'wood', raft: true, move: { ax: 0, ay: 0, spd: 0 }, draw: (c, p) => mossRaftDraw(c, p), model3d: (K, p) => moss3Raft(K, p) };
const MOSS_SNAGS = [900, 1250, 1600, 2980, 3340, 3700];
function mossRaftDraw(c, p) { for (let i = 0; i < 8; i++) { rr(c, p.x + i * p.w / 8, p.y - 2, p.w / 8 - 2, 18, 6); fs(c, ['#8a5a3a', '#7a4e30', '#946238'][i % 3], 2.5); } c.strokeStyle = '#c9a26a'; c.lineWidth = 3; for (const k of [0.25, 0.75]) { c.beginPath(); c.moveTo(p.x + p.w * k, p.y - 2); c.lineTo(p.x + p.w * k, p.y + 16); c.stroke(); } }
function moss3Raft(K, p) {
  const w = p.w || 220, g = K.group({ dynamic: true });
  K.into(g, () => {
    for (let i = 0; i < 7; i++) moss3M(K, MOSS3G.cyl(), moss3Mat({ col: ['#7a5238', '#6a4630', '#86593a'][i % 3], tex: 'bark' }), w / 2, 10, -60 + i * 20, { s: [10, w, 10], rz: Math.PI / 2, cast: true });
    for (const k of [0.15, 0.5, 0.85]) moss3M(K, MOSS3G.box(), moss3Mat({ col: '#c9a26a' }), w * k, 1, 0, { s: [6, 4, 150] });
    K.cyl({ x: w * 0.85, y: 0, z: -40, r: 3, h: 70, col: '#5a3a24' }); K.flag({ x: w * 0.85, y: -66, z: -40, w: 34, h: 22, col: '#9b7bff' });
    moss3M(K, MOSS3G.cyl(), moss3Mat({ col: '#5a3a24' }), w * 0.1, -10, 40, { s: [3, 120, 3], rz: 0.9 });
  });
  K.anim((t) => { g.rotation.z = Math.sin(t * 2.2) * 0.02; g.position.y = Math.sin(t * 3) * 1.5; });
}
function mossRaftSnag(x) {
  return { x, y: 448, update() { if (MOSS_RAFT.seg < 1 || MOSS_RAFT.done) return; if (P.hurtT <= 0 && hitCircle(this.x, 428, 16)) mossRaftBump(this.x); },
    draw(c) { mossThornsDraw(c, this.x, 470, T); },
    model3d: moss3Model((K) => { const dark = moss3Mat({ col: '#160c2c', rough: 0.7 }); for (let i = 0; i < 5; i++) { const a = -0.6 + i * 0.3; K.rope({ pts: [[0, 40, (i - 2) * 16], [Math.sin(a) * 20, 10, (i - 2) * 22], [Math.sin(a) * 34, -26 - (i % 2) * 14, (i - 2) * 18]], r: 5, col: '#1c1034' }); moss3M(K, MOSS3G.cone(), dark, Math.sin(a) * 34, 26 + (i % 2) * 14, (i - 2) * 18, { s: [4, 14, 4], rz: -a }); } K.glow({ x: 0, y: -10, z: 30, r: 60, col: '#8a4ae0', opacity: 0.4 }); }) };
}
function mossRaftFish(x, period, ph) {
  return { x, y: 600, t: ph, st: 0, update(dt) {
      this.t += dt; const k = this.t % period;
      if (k < 1.0) { this.st = 1; this.y = 600; }
      else if (k < 2.1) { const u = (k - 1.0) / 1.1; this.st = 2; this.up = u < 0.5; this.y = 480 - Math.sin(u * Math.PI) * 170; this.x = x + (u - 0.5) * 120; if (!this.sp) { this.sp = true; splash(this.x, 476, '#9fe3ff'); } if (P.hurtT <= 0 && hitCircle(this.x, this.y, 20)) mossRaftBump(this.x); }
      else { this.st = 0; this.sp = false; this.y = 600; }
    }, draw(c) { if (this.st === 2) { c.save(); c.translate(this.x, this.y); mossDrawGulp(c, T, this.up); c.restore(); } },
    model3d: moss3Model(moss3GulpH) };
}
function mossRaftBump(x) {
  P.vy = -430; P.onGround = false; P.plat = null; P.hurtT = 1.0; P.vx = 0;
  MOSS_RAFT.slowT = 1.1; MOSS_RAFT.hits++;
  sfx('hurt'); shake(5, 0.25); burst(P.x, P.y - 50, ['#fff', '#b8a0ff'], 10);
  if (MOSS_RAFT.hits === 1 && !MOSS_RAFT.trial) toast('Ouch! Jump over the thorns!');
  void x;
}
function mossRaftPlace(cp) {
  const p = MOSS_RAFT_P;
  MOSS_RAFT.cp = cp;
  p.bx = p.x = cp === 0 ? 330 : cp === 1 ? 1890 : 2690; p.by = p.y = 448; p.gone = 0; p.dx = 0;
  MOSS_RAFT.seg = cp === 0 ? 1 : cp === 1 ? 2 : 3; MOSS_RAFT.sinkT = 0; MOSS_RAFT.slowT = 0; MOSS_RAFT.bombT = 2.5;
  P.x = p.x + p.w / 2; P.y = 448; P.vx = 0; P.vy = 0; P.onGround = true; P.plat = p; P.hurtT = 0; P.climb = null; MOSS_RAFT.ride = true;
  for (const q of SCENES.moss_rapids.plats) if (q.crumble) { q.ct = 0; q.gone = 0; }
  projectiles = [];
  if (STORY.chase) { STORY.chase.x = P.x - 560; STORY.chase.t = 0; }
  snapCamera();
}
function mossRaftFail() {
  MOSS_RAFT.falls++; splash(P.x, 470, '#9fe3ff'); sfx('splash'); flash('#9fe3ff', 0.5); shake(6, 0.3);
  mossRaftPlace(MOSS_RAFT.cp);
  if (!MOSS_RAFT.trial) toast(MOSS_RAFT.cp === 1 ? 'Splash! Back to the log jam.' : 'Splash! Back on the raft. Keep going!');
}
function mossRapidsStart() {
  MOSS_RAFT.hits = 0; MOSS_RAFT.falls = 0; MOSS_RAFT.done = false; MOSS_RAFT.balloon = 0; MOSS_RAFT.boat = 1200;
  mossRaftPlace(0); MOSS_RAFT.seg = 0; MOSS_HOOK.thorns = 0;
  const lines = MOSS_RAFT.trial ? [['Gloomble', 'The perfect-run challenge! No splashes, no bumps. Ready… steady…', { mood: 'happy' }]]
    : [['Gloomble', 'Hold on tight! The thorns are right behind us!', { mood: 'wow' }], ['Gloomble', 'Jump over anything thorny. And if they get too close, FLASH them!', { mood: 'wow' }]];
  cutscene([{ wait: 0.3 }, { say: lines }], () => {
    MOSS_RAFT.seg = 1; MOSS_RAFT.t0 = T;
    startChase({ x: P.x - 560, speed: 200, accel: 0, gap: 600, reach: 40, end: 4410, name: 'thorns', onEscape: mossRapidsEnd, onCaught: () => { mossRaftFail(); return true; } });
  });
}
function mossRapidsEnd() {
  MOSS_RAFT.done = true; projectiles = [];
  const tm = T - MOSS_RAFT.t0;
  if (MOSS_RAFT.trial) {
    MOSS_RAFT.trial = false;
    const ok = MOSS_RAFT.falls === 0 && MOSS_RAFT.hits === 0;
    if (ok) setF('moss_bonus_raft');
    if (!MOSS_RAFT.falls) badge('moss_raft');
    say([['Gloomble', `${tm.toFixed(1)} seconds, ${MOSS_RAFT.falls} splash${MOSS_RAFT.falls === 1 ? '' : 'es'}, ${MOSS_RAFT.hits} bump${MOSS_RAFT.hits === 1 ? '' : 's'}! ${ok ? 'A PERFECT RUN! You’re the best rafter in the Hollow!' : 'A perfect run means no splashes AND no bumps. Try again?'}`, { mood: ok ? 'happy' : 'wow' }]], () => goScene('moss_hideout', { x: 1300, y: 452 }));
    return;
  }
  cutscene([
    { say: [[null, 'You leap from the sinking raft, bounce off the wrecked cart-boat, and tumble onto the bank. And there, wedged in the wreck, glowing like a little moon…']] },
    { do: () => { give('moss_jar'); sfx('magic'); burst(P.x, P.y - 60, ['#f4ff9e', '#fff'], 18); } },
    { say: [['me', 'The firefly jar! All five are safe!'], ['Gloomble', 'Up there! LOOK!', { mood: 'wow' }]] },
    { do: () => { MOSS_RAFT.balloon = 1; sfx('whoosh'); } },
    { cam: 4300, y: 200, t: 1.0 },
    { say: [['Buffo Brassbuckle', 'Keep your silly bugs, sunshine! My Gloom Engine is warming up on the summit. In ten minutes this whole Hollow will be as dark as the inside of a boot!', { mood: 'smug' }], [null, 'Buffo floats away up the cliff, dangling from a brass balloon shaped like a teapot.']] },
    { cam: null },
    { say: [['Gloomble', 'He’s going to the summit! I know every root tunnel in this mountain. Hold on to my tail!', { mood: 'wow' }]] },
    { do: () => { setF('moss_rapids_done'); if (!MOSS_RAFT.falls) badge('moss_raft'); snapPhoto('Rapid response!', 'moss_photo_raft'); } },
    { scene: 'moss_summit', spawn: { x: 300, y: 460 } },
  ]);
}
SCENES.moss_rapids = {
  id: 'moss_rapids', island: 'moss', name: 'Thornwater Rapids', w: 4700, h: 540, ground: 'moss', noPet: true,
  grounds: [[0, 330, 460], [4380, 4700, 460]],
  bg(c) { c.fillStyle = vgrad(c, 0, H, ['#070a24', '#14204e', '#1f3e66']); c.fillRect(0, 0, W, H); },
  back(c) { for (let x = 0; x < 4700; x += 220) { c.fillStyle = x % 440 ? '#1a2440' : '#14203a'; c.fillRect(x, 0, 180, 300 + (x % 3) * 40); } },
  mid(c) { c.fillStyle = '#1a5a7a'; c.fillRect(330, 470, 4050, 80); for (let i = 0; i < 40; i++) { const x = 330 + ((i * 113 + T * 260) % 4050); c.fillStyle = 'rgba(220,240,255,.5)'; c.fillRect(x, 474 + (i % 3) * 6, 30, 3); } if (MOSS_RAFT.boat < 4700) { c.save(); c.translate(MOSS_RAFT.boat, 470); mossCartDraw(c, T); c.restore(); } },
  plats: [
    MOSS_RAFT_P,
    { x: 2135, y: 440, w: 130, s: 'wood', crumble: 0.6, draw: (c, p) => mossLogDraw(c, p.x, p.y, p.w) },
    { x: 2295, y: 432, w: 130, s: 'wood', crumble: 0.6, draw: (c, p) => mossLogDraw(c, p.x, p.y, p.w) },
    { x: 2455, y: 420, w: 215, s: 'rock' },
    { x: 4150, y: 410, w: 150, s: 'wood', jam: true },
  ],
  hazards: () => [mossThornWall({ big: true, y: 480 }), ...MOSS_SNAGS.map(mossRaftSnag), mossRaftFish(1120, 3.6, 0.5), mossRaftFish(3200, 3.2, 1.6)],
  actors: [
    { name: 'Gloomble', x: 400, y: 448, w: 90, h: 100, voice: 0.9, passive: true, bubbleY: 330,
      update(dt, a) { const p = MOSS_RAFT_P; if (MOSS_RAFT.done) { a.x += (4470 - a.x) * Math.min(1, dt * 3); a.y = 460; return; } a.x = p.x + 46; a.y = p.y; },
      model3d: (K) => { const g = K.group({ z: -26, dynamic: true }); let u; K.into(g, () => { u = moss3Gloomble(K, () => ({ goggles: true, happy: false, scared: STORY.danger > 0.5, s: 0.85 }), { s: 0.85 }); }); return u; } },   // towards the back of the raft, so the player beside him is not standing inside him
    { name: 'Buffo Brassbuckle', x: 1200, y: 440, look: MOSS_BUFFO_COLLECTOR, voice: 0.95, passive: true, cond: () => !MOSS_RAFT.trial,
      update(dt, a) { a.x = MOSS_RAFT.boat; a.y = 440 - MOSS_RAFT.balloon * 0; if (MOSS_RAFT.balloon) { MOSS_RAFT.balloon += dt * 0.6; a.y = 400 - (MOSS_RAFT.balloon - 1) * 260; } } },
    { name: 'Buffo’s Boat', x: 1200, y: 470, w: 140, h: 100, passive: true, cond: () => !MOSS_RAFT.trial, update(dt, a) { a.x = MOSS_RAFT.boat; }, model3d: (K) => { moss3BuffoCart(K, { z: 0 }); } },
    { name: 'Teapot Balloon', x: 4300, y: 380, w: 80, h: 80, passive: true, cond: () => MOSS_RAFT.balloon > 0 && !MOSS_RAFT.trial, update(dt, a) { a.x = MOSS_RAFT.boat; a.y = 330 - (MOSS_RAFT.balloon - 1) * 260; },
      model3d: (K) => { K.lathe({ x: 0, y: -120, pts: [[0, 0], [30, -6], [52, -40], [54, -80], [40, -110], [0, -120]], col: '#c9a24a', metal: 0.7, rough: 0.3 }); K.cyl({ x: 52, y: -150, r: 8, h: 40, col: '#c9a24a', metal: 0.7, rz: -0.8 }); for (const k of [-1, 1]) K.rope({ pts: [[k * 30, -126, 0], [k * 12, -60, 0], [0, 0, 0]], r: 1.2, col: '#c9a26a' }); } },
  ],
  update(dt) {
    const R = MOSS_RAFT, p = MOSS_RAFT_P;
    if (R.slowT > 0) R.slowT -= dt;
    // the raft carries you through the air as well (you jump from a moving raft, you keep its speed)
    if (!P.onGround && R.ride) P.x += p.dx; if (P.onGround) R.ride = P.plat === p;
    const onRaft = P.onGround && P.plat === p;
    let v = 0;
    if (R.seg === 1) { v = 215; if (p.x >= 1890) { p.bx = 1890; R.seg = 2; R.cp = 1; if (!R.trial) toast('Log jam! Hop across the logs!'); } }
    else if (R.seg === 3) { v = onRaft || R.ride ? 265 : 0; if (p.x >= 3890) { p.bx = 3890; R.seg = 4; R.sinkT = 0; if (!R.trial) toast('The raft is breaking up! JUMP to the cart!'); } }
    else if (R.seg === 2 && P.onGround && P.plat && P.plat.s === 'rock' && P.x > 2480) { R.seg = 3; R.cp = 2; p.bx = 2690; shake(8, 0.6); sfx('crack'); burst(2300, 440, ['#7a5238', '#c9a26a', '#9fe3ff'], 24); if (!R.trial) toast('CRACK! The jam bursts, and the raft shoots through!'); }
    else if (R.seg === 4) { R.sinkT += dt; if (R.sinkT > 1.6) { p.by += dt * 60; if (p.by > 490) p.gone = 99; } }
    if (R.slowT > 0) v *= 0.45;
    if (R.seg >= 1 && !R.done) p.bx += v * dt;
    // the thorns chase faster or slower depending on the stretch of river
    const C = STORY.chase; if (C) C.speed = R.seg === 1 ? 205 : R.seg === 2 ? 95 : R.seg === 3 ? 250 : 130;
    // Buffo's cart-boat stays ahead, lobbing polish-bombs back at you
    if (!R.done && !R.trial) {
      const tgt = R.seg <= 2 ? Math.min(p.x + 900, 2900) : Math.min(p.x + 620, 4200);
      R.boat += (tgt - R.boat) * Math.min(1, dt * 1.5);
      if (R.seg === 3) { R.bombT -= dt; if (R.bombT <= 0 && R.boat - P.x < 900) { R.bombT = 2.6; const tx = P.x + v * 1.1 + (Math.random() - 0.5) * 60, x0 = R.boat - 40, y0 = 380; projectiles.push({ x: x0, y: y0, vx: (tx - x0) / 1.1, vy: -433, r: 13, update(dt2, q) { q.vy += 900 * dt2; q.x += q.vx * dt2; q.y += q.vy * dt2; if (P.hurtT <= 0 && hitCircle(q.x, q.y, q.r)) { mossRaftBump(q.x); q.dead = true; burst(q.x, q.y, ['#2a1a10', '#e8a04a'], 10); } if (q.y > 470) { q.dead = true; splash(q.x, 470, '#3a2a20'); } }, draw(c, q) { circ(c, q.x, q.y, 12); fs(c, '#2a1a10', 2.5); c.fillStyle = '#e8a04a'; c.fillRect(q.x - 6, q.y - 4, 12, 4); } }); sfx('pop'); } }
    }
    // fell in the river? back to the last safe spot
    if (!R.done && P.y > 476 && P.x > 330 && P.x < 4380 && !fade.dir) mossRaftFail();
  },
  onPower(id) {
    if (id !== 'moss_glow' || !STORY.chase) return false;
    STORY.chase.x -= 240; toast('The thorns shrink back from your Moonglow!'); return true;
  },
  onEnter() {
    MOSS_RAFT.done = false; MOSS_RAFT_P.gone = 0; MOSS_RAFT_P.bx = MOSS_RAFT_P.x = 330; MOSS_RAFT_P.by = MOSS_RAFT_P.y = 448;
    if (!F('moss_reveal')) { goScene('moss_hideout', { x: 200, y: 460 }, true); return; }
    if (F('moss_rapids_done') && !MOSS_RAFT.trial) { goScene('moss_hideout', { x: 1300, y: 452 }, true); return; }
    mossRapidsStart();
  },
  onExit() { MOSS_RAFT.trial = MOSS_RAFT.trial && !MOSS_RAFT.done; stopChase(); },
};
mossMusic(SCENES.moss_rapids, true);
Object.defineProperty(SCENES.moss_rapids, 'music', { get: () => 'moss_boss', configurable: true });
moss3Scene('moss_rapids', {
  lights: 4, noWater: true,
  env: { sky: ['#050820', '#101a48', '#1c3660', '#24506a'], fog: ['#14304a', 900, 6200], sun: ['#a8d0ff', 0.7, [-0.35, 0.9, 0.45]], hemi: ['#4a5cc0', '#1a4a40', 0.7], env: 0.35, bloom: [0.8, 0.55, 0.65], exposure: 1.08 },
  build(K) {
    moss3Sky(K, { moon: [2400, 40, 60], stars: 300 });
    moss3Carpet(K, this);
    moss3FarGround(K, 0, 4700, 520, '#0e2230');
    moss3FarForest(K, 0, 4700, 470, { seed: 6, n: 26, canopy: 18, glows: 30 });
    { const wm = K.water({ x1: 330, x2: 4380, y: 474, z1: -900, z2: 260, col: '#0e3a52', opacity: 0.94, amp: 6, deep: '#04121a' }); wm.material.roughness = 0.8; wm.material.metalness = 0; wm.material.envMapIntensity = 0.04; for (let x = 400; x < 4380; x += 90) moss3Halo(x, 478, -200 - M3.hsh(x) * 300, 26, MOSS_GLOWS[(x / 90 | 0) % 6], 0.14); }
    // the gorge: tall rock walls behind, boulders along the far bank
    for (let x = -400; x < 5200; x += 260) { const h = (a) => M3.hsh(x * a + 5.5); moss3M(K, MOSS3G.sphLo(), moss3Mat({ col: h(1) > 0.5 ? '#3a3a5e' : '#2e2e4e', tex: 'stone', flat: true, rough: 1 }), x, 280 - h(2) * 220, -1000 - h(3) * 200, { s: [200, 420 + h(4) * 200, 160], ry: h(5) * 3 }); if (h(6) > 0.4) moss3Curtain(K, { x: x - 40, y: 60 - h(7) * 100, z: -860, w: 90, len: 200 + h(8) * 200, n: 6 }); }
    for (let x = 200; x < 4600; x += 170) { const h = (a) => M3.hsh(x * a + 9.1); moss3Rock(K, { x: x + h(1) * 80, y: 478, z: -520 - h(2) * 260, s: 1 + h(3) * 1.4, col: '#4a4668' }); if (h(4) > 0.5) moss3Shrooms(K, x + 40, 470, -480 - h(5) * 200, 1 + h(6), MOSS_GLOWS[(x / 170 | 0) % 6]); }
    // foam and spray streaks: the river is fast here
    K.motes({ x1: 330, x2: 4380, y1: 440, y2: 476, z1: -600, z2: 100, n: 140, kind: 'float', col: '#cfefff', size: 5, opacity: 0.35 });
    moss3Mist(0, 4700, 470, 40, -300, '#8ab8d8', 0.08, 2.2);
    // the log jam and the rock island with the wreck
    for (let i = 0; i < 6; i++) moss3M(K, MOSS3G.cyl(), moss3Mat({ col: '#5a3a24', tex: 'bark' }), 2120 + i * 55, 472 - (i % 2) * 8, -140 - i * 30, { s: [12, 260, 12], rz: Math.PI / 2 + (i - 3) * 0.3, ry: (i % 3) * 0.5, cast: true });
    moss3Rock(K, { x: 2562, y: 470, z: 0, s: 2.6, sx: 1.8, col: '#4a4668' });
    moss3Rock(K, { x: 4225, y: 470, z: 0, s: 2.8, sx: 1.4, col: '#4a4668' });
    // the banks: start and finish
    moss3Sign(K, 160, 460, -60, 'Thornwater ↓'); moss3Post(K, 300, 470, 30, 80);
    moss3Shrooms(K, 4500, 460, -80, 1.2, MOSS_PINK); moss3Fern(K, { x: 4620, y: 462, z: -40, s: 1.2 }); moss3Fern(K, { x: 80, y: 462, z: -60 });
    moss3Spot(400, 380, 60, '#ffc870', 1.2, 380, { g: 0 }); moss3Spot(2300, 380, 60, MOSS_TEAL, 1.2, 400); moss3Spot(4300, 380, 60, '#ffc870', 1.2, 400, { g: 0 });
    moss3Flies(0, 4700, 150, 440, 80, { z1: -500, z2: 100 });
  },
});

// ============================================================
// v3: Gloomble's burrow — the sympathetic twist (a "friend" with a cart talked him into it)
// ============================================================
ITEMS.moss_hammer = { name: 'Tapping-Hammer', desc: 'A little brass hammer. Stamped on the handle: a B with antennae. It smells of engine oil.', icon(c) { rr(c, 28, 24, 8, 34, 3); fs(c, '#6a4a30', 2.5); rr(c, 14, 10, 36, 16, 5); fs(c, '#d8b04a', 2.5); mossMark(c, 32, 46, 5, '#e8c860'); } };
{
  const B = SCENES.moss_burrow, g = mossActor('moss_burrow', 'Gloomble'), u0 = g.use;
  B.pickups.push({ key: 'moss_hammerp', item: 'moss_hammer', x: 410, y: 296, cond: () => F('moss_gloom_talk') });
  B.actors.push({ name: 'Root Tunnel', door: 'moss_hideout', spawn: { x: 160, y: 460 }, x: 1185, y: 460, w: 90, h: 140, hint: 'Go in: the secret tunnel', cond: () => F('moss_gloom_happy') });
  g.talk = function () {
    if (!F('moss_gloom_talk')) {
      say([
        ['Gloomble', 'Go away… oh. You followed me. Into the DARK.', { mood: 'sad' }],
        ['Gloomble', 'Nobody ever follows me into the dark.'],
        { choices: [
          ['Are you okay?', [['Gloomble', 'No. My eyes sting, my nose is runny, and I was very rude to you up there.', { mood: 'sad' }]]],
          ['What ARE you?', [['Gloomble', 'A Gloomble. We live in the deepest dark. Our eyes are so big we can see by starlight through ten feet of dirt.'], ['Gloomble', 'Great for the dark. Terrible for everything else.']]],
        ] },
        ['me', 'Why did you crack the lantern?'],
        ['Gloomble', 'Every night it shines right down through the roots into my bed. I haven’t slept properly in a hundred years.', { mood: 'sad' }],
        ['Gloomble', 'Then, a week ago, a nice man came with a shiny cart. He was my FRIEND. He brought me cocoa every night.'],
        ['Gloomble', 'He said lanterns are like eggs: give one a little tap, the light runs out, and I could finally sleep.'],
        ['Gloomble', 'He gave me a little brass hammer. I tapped. It went CRACK. The bugs flew off… and then horrible thorns came up out of nowhere! I didn’t make the thorns! I promise!', { mood: 'sad' }],
        ['me', 'A nice man with a shiny cart? Did he tell you his name?'],
        ['Gloomble', 'He never said. He just said “shine on” a lot. The hammer’s up on my shelf. It smells funny. Like a boat.'],
        ['Gloomble', 'Everyone loves the lantern. I get it. It’s pretty. Probably. I’ve never once looked at it without crying.'],
        ['me', 'What if you had something to shade your eyes? Like sunglasses. Moon-glasses!'],
        ['Gloomble', 'Moon-glasses? …Dusk-beetle wings are so dark you can look straight at the moon through them. I keep a pair on my shelf. I collect dark things.'],
        ['Gloomble', 'But how would they stay on? My ears are very floppy.'],
        ['me', 'Then I need something strong to tie them with.'],
        () => setF('moss_gloom_talk'),
      ]);
      return;
    }
    if (has('moss_goggles')) { say([['Gloomble', 'Is… is that for me? Put them on me! Gently! (Use them on me.)', { mood: 'wow' }]]); return; }
    const sh = has('moss_shell') || S.collected.moss_shellp, si = has('moss_silk');
    say([['Gloomble', !sh ? 'The dusk-beetle wings are up on my shelf, next to the hammer. You’ll have to jump. I’d get them, but I’m busy being sad.' : !si ? (F('moss_silk_given') ? 'Tie the wings together with something strong!' : 'Something strong to tie them… the spider lady in Webhollow Grotto spins the strongest thread in the Hollow. She’s scared of the dark, though.') : 'Wings and thread! Tie them together in your Backpack!']]);
  };
  g.use = function (id, a) {
    if (id === 'moss_hammer') { say([['Gloomble', 'That’s the hammer the nice man gave me. Look, there’s a B with antennae on the handle. Same as on his cart.', { mood: 'sad' }]]); return true; }
    if (id !== 'moss_goggles') return u0.call(this, id, a);
    take('moss_goggles');
    say([[null, 'You slip the Dusk Goggles over Gloomble’s enormous eyes and tie the moonsilk strap behind his floppy ears.'],
      ['Gloomble', '…Oh.', { mood: 'wow' }],
      ['Gloomble', 'Oh! OH! It doesn’t sting! I can see you! You have a FACE! It’s a nice face!', { mood: 'happy' }],
      ['Gloomble', 'And those little blue dots on the walls… is that glowmoss? I thought glowmoss was just pain shaped like dots!'],
      () => { setF('moss_gloom_happy'); sfx('magic'); badge('moss_friend'); },
      ['Gloomble', 'Now I can see properly… wait. That B on the hammer. The nice man has crates and crates with that B, down the secret tunnel behind my bed.'],
      ['Gloomble', 'He goes down there every night. He said never, EVER follow him.'],
      ['me', 'Then that’s exactly where we’re going.'],
      ['Gloomble', 'Ooh. Sneaky. I like sneaky. Follow me!', { mood: 'happy' }]]);
    return true;
  };
}

// ============================================================
// v3: Moonwatch Summit — Buffo "polishes", the Gloom Engine rises, the lantern flares
// ============================================================
const MOSS_MB = { t: 0, over: false, smog: [1, 1, 1], spot: 0, spotT: 0, eye: 0, eyeT: 0, spikes: [], sweep: -1, sweepT: 3, blobT: 2.5, ouch: 0, hurtWas: 0, beam: null, phase: 1, boom: -9, call: 0 };
const MOSS_MB_SPOTS = [[1060, 390, 'Down LOW, by the roots!'], [1340, 290, 'On the ROCK ledge!'], [1520, 165, 'Way up HIGH!']];
const MOSS_MB_EYE = [1300, 250];
const MOSS_EPI = { ending: false };
const mossMBActive = () => F('moss_mboss_on') && !F('moss_mboss_done') && !MOSS_MB.over && !!STORY.boss;
function mossMBReset() { Object.assign(MOSS_MB, { t: 0, over: false, smog: [1, 1, 1], spot: 0, spotT: 0, eye: 0, eyeT: 0, spikes: [], sweep: -1, sweepT: 3, blobT: 2.5, ouch: 0, hurtWas: 0, beam: null, phase: 1, call: 0 }); }
function mossLampOn(i) { if (!F('moss_lamp' + i)) return false; if (F('moss_mboss_on') && !F('moss_mboss_done') && MOSS_MB.smog[i]) return false; return true; }
// At the summit a second way past the engine. One bit per beacon, from left to right.
// Each pull reverses every shutter on its cord. The paired cords can always be undone.
const MOSS_BENDS = [
  { name: 'Fern Bend', call: '010', replies: ['010', '101', '001'], cords: [1, 2, 4], lit: 7 },
  { name: 'The Narrows', call: '110', replies: ['011', '110', '001'], cords: [5, 6, 2], lit: 7 },
  { name: 'Moonwatch', call: '1001', replies: ['0110', '1001', '0100'], cords: [3, 6, 7], lit: 3 },
];
function mossBeaconPuzzle(start = 0, checkpoint, sparkbert = false) {
  const bx = (i) => 132 + i * 236;
  function move(st, i) {
    if (st.done) return;
    const bend = MOSS_BENDS[st.bend];
    if (i < 3) {
      st.lit ^= bend.cords[i];
      st.msg = 'Leave only the living light uncovered.';
      sfx('lever'); return;
    }
    if (!st.lit) { st.msg = 'Pitch black. She needs one light to follow.'; sfx('bong'); return; }
    if (st.lit & (st.lit - 1)) { st.msg = 'More than one light! She’s circling.'; sfx('bong'); return; }
    const pick = [1, 2, 4].indexOf(st.lit);
    const echo = [...bend.call].findIndex((v, j) => v === bend.replies[pick][j]);
    if (echo >= 0) {
      st.misses++;
      st.msg = 'Beat ' + (echo + 1) + ' copies Zip. That’s a trap!';
      sfx('wrong'); return;
    }
    if (st.bend === MOSS_BENDS.length - 1) {
      st.msg = 'Silver wings above the summit!'; st.done = true; return;
    }
    st.bend++; st.lit = MOSS_BENDS[st.bend].lit; st.misses = 0; sfx('magic');
    st.msg = st.bend === 1 ? 'She’s through! Some cords move two shutters.' : 'Last bend. Buffo tied all three together!';
    if (checkpoint) checkpoint(st.bend);
  }
  return {
    title: 'Moonmoth Passage', w: 736, h: 434, solveDelay: 1100,
    hint: 'Fireflies answer each short flash with a long one and each long with a short. Pull the cords to cover the fakes. Numbers 1–3 pull, Space guides.',
    init: () => ({ bend: start, lit: MOSS_BENDS[start].lit, misses: 0, done: false, msg: 'Leave only the living light uncovered.' }),
    draw(c, st, t) {
      const bend = MOSS_BENDS[st.bend];
      function label(s, x, y, size, col = '#fff7df', max = 440) {
        c.font = '800 ' + size + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillStyle = col; c.fillText(s, x, y, max);
      }
      function code(str, x, y, ink) {
        [...str].forEach((v, j) => {
          const cx = x + (j - (str.length - 1) / 2) * 35;
          if (v === '0') circ(c, cx, y, 6); else rr(c, cx - 14, y - 5, 28, 10, 5);
          c.fillStyle = ink; c.fill();
          if (Math.floor(t * 1.6) % (str.length + 1) === j) {
            rr(c, cx - 11, y + 9, 22, 2, 1); c.fill();
          }
        });
      }
      c.fillStyle = vgrad(c, 0, 434, ['#171739', '#514288', '#277488', '#102644']); c.fillRect(0, 0, 736, 434);
      for (let i = 0; i < 72; i++) {
        const x = hash(i * 2) * 736, y = hash(i * 2 + 1) * 202;
        c.fillStyle = 'rgba(228,244,255,.75)'; circ(c, x, y, 1 + 0.7 * Math.sin(2 * t + i)); c.fill();
      }
      for (let i = 0; i < 27; i++) {
        const x = i * 30, y = 131 + 33 * hash(i);
        c.fillStyle = '#183153'; ell(c, x, y + 39, 29, 64, .3); c.fill();
        c.fillStyle = '#102540'; ell(c, x, y + 61, 25, 55, -.4); c.fill();
      }
      c.fillStyle = vgrad(c, 197, 355, ['#216679', '#103354', '#0b233b']); c.fillRect(0, 197, 736, 237);
      for (let i = 0; i < 80; i++) {
        c.fillStyle = 'rgba(159,226,233,.24)';
        c.fillRect(hash(i) * 736 + Math.sin(t * 2 + i) * 5, 201 + hash(i + 1) * 145, 30 * hash(i + 7), 1.8);
      }
      label('BEND ' + (st.bend + 1) + ' / 3', 103, 26, 16, '#afe6ea');
      label(bend.name, 103, 51, 19);
      rr(c, 202, 13, 332, 58, 28); fs(c, '#181631', 2, '#918ad6');
      c.save(); c.translate(239, 44); mossDrawMoonfly(c, t, 0, 1.25); c.restore();
      label('Zip calls', 311, 44, 19); code(bend.call, 444, 43, '#e5ff87');
      c.save(); c.translate(633, 50 + Math.sin(t * 2) * 5); mossDrawMoonmoth(c, t, .37); c.restore();
      label('Each reply must swap every short and long flash.', 368, 94, 18);
      bend.replies.forEach((reply, i) => {
        const x = bx(i), lit = !!(st.lit & (1 << i)), letter = 'ABC'[i];
        if (lit) {
          mossGlow(c, x, 178, 94, '#c6ffa8', .85);
          for (let n = 0; n < 9; n++) {
            const w = 44 - 3 * n + 9 * Math.sin(n + t * 3);
            c.fillStyle = 'rgba(220,250,169,.4)'; c.fillRect(x - w / 2, 201 + n * 4, w, 2);
          }
        }
        rr(c, x - 5, 186, 10, 25, 3); fs(c, '#704055', 2);
        rr(c, x - 30, 137, 60, 59, 15); fs(c, lit ? '#fffbbc' : '#353457', 3);
        if (!lit) for (let j = 0; j < 4; j++) { rr(c, x - 28, 141 + 13 * j, 56, 12, 4); fs(c, '#584b6d', 2); }
        circ(c, x, 128, 8); fs(c, '#f5ce83', 2);
        rr(c, x - 35, 129, 70, 13, 6); fs(c, '#efab54', 3);
        rr(c, x - 31, 189, 62, 10, 4); fs(c, '#efab54', 2);
        label(letter, x, 166, 27, lit ? '#1e3550' : '#fff7ea');
        if (sparkbert && st.misses && [...reply].every((v, j) => v !== bend.call[j])) {
          c.save(); c.translate(x + 60, 157 + 6 * Math.sin(t * 3)); mossDrawMoonfly(c, t, 1, 1.2); c.restore();
        }
        rr(c, x - 90, 214, 180, 57, 15); fs(c, '#13172f', 2, lit ? '#dffd96' : '#756795');
        code(reply, x, 231, '#fffce1'); label(lit ? 'SHINING' : 'COVERED', x, 255, 14, lit ? '#e5ff96' : '#c5bfda');
        const names = ['A', 'B', 'C'].filter((_, n) => bend.cords[i] & (1 << n));
        pzButton(c, x - 102, 289, 204, 52, 'Pull ' + names.join(' + '), false, '#c6e5f5');
      });
      rr(c, 13, 355, 710, 66, 16); fs(c, '#13172f', 2, '#514875');
      c.save(); c.translate(53, 413); mossDrawGloomble(c, t, { s: .52, goggles: true, happy: st.done }); c.restore();
      label(st.msg, 298, 390, 18, '#fffcea', 414);
      pzButton(c, 518, 364, 196, 48, st.done ? 'Home!' : 'Guide her', true);
    },
    click(x, y, st) {
      for (let i = 0; i < 3; i++) if (inRect(x, y, bx(i) - 102, 289, 204, 52)) move(st, i);
      if (inRect(x, y, 518, 364, 196, 48)) move(st, 3);
    },
    key(code, st) {
      const i = ['Digit1', 'Digit2', 'Digit3', 'Space'].indexOf(code);
      if (i >= 0) move(st, i);
    },
    check: (st) => st.done,
  };
}
function mossEngineChoice() {
  let fight = false;
  say([
    ['Gloomble ', 'Look downriver. One live light at each bend. Two hungry fakes. We can close their shutters from here.'],
    ...(F('moss_sparkbert_home') ? [['Gloomble ', 'Sparkbert’s back! If we pick a fake, he’ll fly over to his friends.']] : []),
    ['Gloomble ', 'Get her past all three bends and she can fold the whole machine up with one beat of her wings.'],
    { choices: [
      [F('moss_bend') ? 'Back to the shutters!' : 'Guide her through the dark.', []],
      ['I’ll fight the engine with Moonglow.', [() => { fight = true; }, ['Gloomble ', 'Then stand by each lamp and flash it with Moonglow! I’ll watch for cracks.']]],
    ] },
  ], () => {
    if (fight) {
      bossBar({ name: 'The Gloom Engine', max: 9, col: '#9b7bff' });
      if (hasPower('moss_glow') && S.power !== 'moss_glow') { S.power = 'moss_glow'; updatePowerBtn(); toast('Moonglow equipped!'); }
      MOSS_MB.t = 0;
    } else {
      const def = mossBeaconPuzzle(getF('moss_bend', 0), (bend) => setF('moss_bend', bend), F('moss_sparkbert_home'));
      def.onSolve = () => { setF('moss_quiet'); mossEngineDown(); };
      openPuzzle(def);
    }
  });
}

const mossNeedsPlan = () => F('moss_mboss_on') && !F('moss_mboss_done') && !mossMBActive() && !cutActive();
function mossEngineIntro() {
  mossMBReset(); projectiles = [];
  if (F('moss_mboss_on')) { setMusic('moss_boss'); mossEngineChoice(); return; }
  cutscene([
    { wait: 0.5 },
    { say: [[null, 'You burst out of a root tunnel onto Moonwatch Summit. The ground shakes. Behind the lantern arch, something huge unfolds out of the dark: pipes, bellows, a smokestack… and one enormous glass eye.']] },
    { do: () => { setF('moss_mboss_on'); setMusic('moss_boss'); shake(10, 1.2); sfx('chug'); } },
    { cam: 1240, t: 1.0 },
    { say: [
      ['Buffo Brassbuckle ', 'Behold! The GLOOM ENGINE! She eats oil and burps out shadow!', { mood: 'smug' }],
      [null, 'Black smoke rolls over the lamps. Far below, a string of bright little mouths opens along the river.'],
      ['Buffo Brassbuckle ', 'When the moth comes, she’ll fly straight into my jar. A silver moth under glass! Name your price, sunshine!'],
      ['Gloomble ', 'Take your hand off the light, {name}. I want to show you something I can ONLY see in the dark.'],
    ] },
    { cam: null },
  ], mossEngineChoice);
}
function mossEnginePhase(n) {
  MOSS_MB.phase = n; projectiles = []; MOSS_MB.spikes = []; MOSS_MB.sweep = -1;
  const lines = n === 2 ? [
    ['Buffo Brassbuckle ', 'Ow! OW! My lovely engine! Fine. SHIELDS UP!', { mood: 'angry' }],
    [null, 'A bubble of swirling shadow wraps around the engine. Thorns start punching up out of the ground.'],
    ['Gloomble ', 'I can see a crack in the shadow! My eyes are made for the dark! I’ll shout where it is. You flash it!', { mood: 'wow' }],
  ] : [
    ['Buffo Brassbuckle ', 'Enough! Full power! Open the EYE! Drink the light!', { mood: 'angry' }],
    [null, 'The great glass eye creaks open and starts to suck the glow out of the lamps. A wave of shadow rolls across the ground.'],
    ['me', 'The blueprint said the eye hates bright light. Get up on the rock ledge and flash it while it’s OPEN!'],
  ];
  cutscene([{ do: () => { flash('#9b7bff', 0.5); shake(8, 0.8); sfx('chug'); } }, { say: lines }]);
}
function mossEngineHit(msg) {
  const hp = bossHit(1);
  burst(1180, 300, ['#9b7bff', '#fff', '#c8fff0'], 20, 300);
  if (msg) toast(msg);
  if (hp <= 0) { mossEngineDown(); return; }
  if (hp === 6) mossEnginePhase(2); else if (hp === 3) mossEnginePhase(3);
}
function mossEngineOnPower(id) {
  if (!mossMBActive() || cutActive()) return false;
  if (id !== 'moss_glow') { toast('Switch to Moonglow in your Journal (Powers)!'); return true; }
  const B = MOSS_MB, hp = STORY.boss.hp;
  if (hp > 6) {
    for (let i = 0; i < 3; i++) { const l = MOSS_LAMPS[i]; if (B.smog[i] && Math.abs(P.x - l.x) < 150 && Math.abs(P.y - l.y) < 140) { B.smog[i] = 0; B.beam = { x: l.x, y: l.y - 90, t: 0.8 }; sfx('magic'); mossEngineHit(`${l.name} blazes! Its beam hits the engine!`); return true; } }
    toast('Get closer to a smothered lamp, then flash!'); return true;
  }
  if (hp > 3) {
    const [sx, sy] = MOSS_MB_SPOTS[B.spot];
    if (Math.abs(P.x - sx) < 140 && Math.abs((P.y - 60) - sy) < 140) { B.beam = { x: P.x, y: P.y - 60, t: 0.6, to: [sx, sy] }; B.spot = (B.spot + 1 + Math.floor(Math.random() * 2)) % 3; B.spotT = 0; B.call = 0; mossEngineHit('The shield cracks!'); return true; }
    toast('Not there! Follow Gloomble’s shouts to the crack.'); return true;
  }
  const [ex, ey] = MOSS_MB_EYE;
  if (B.eye > 0.8 && Math.abs(P.x - ex) < 170 && Math.abs((P.y - 60) - ey) < 150) { B.beam = { x: P.x, y: P.y - 60, t: 0.6, to: [ex, ey] }; B.eye = 0; B.eyeT = 0; mossEngineHit('Right in the eye! It overloads!'); return true; }
  toast(B.eye > 0.8 ? 'Get up on the rock ledge, close to the eye!' : 'Wait for the eye to OPEN!'); return true;
}
function mossEngineUpdate(dt) {
  if (!mossMBActive() || cutActive() || dlg) return;
  const B = MOSS_MB, hp = STORY.boss.hp; B.t += dt;
  if (P.hurtT > 1.1 && B.hurtWas <= 1.1) B.ouch++; B.hurtWas = P.hurtT;
  if (B.beam) { B.beam.t -= dt; if (B.beam.t <= 0) B.beam = null; }
  // shadow-blobs lobbed from the smokestack
  B.blobT -= dt;
  if (B.blobT <= 0) { B.blobT = hp > 6 ? 2.4 : hp > 3 ? 3.2 : 2.8; projectiles.push({ x: 1180, y: 190, vx: clamp((P.x - 1180) * 0.85, -330, 330), vy: -160, g: 700, r: 14, floor: 455, draw: mossDrawBlob }); sfx('pop'); }
  if (hp <= 6 && hp > 3) {
    B.spotT += dt; if (B.spotT > 4.5) { B.spotT = 0; B.spot = (B.spot + 1) % 3; B.call = 0; }
    if (!B.call) { B.call = 1; toast(`Gloomble: “The crack! ${MOSS_MB_SPOTS[B.spot][2]}”`); }
    // thorn spikes punch up under you: a purple glow first, then the spike
    B.sweepT -= dt;
    if (B.sweepT <= 0) { B.sweepT = 2.6; B.spikes.push({ x: clamp(P.x, 120, 1640), t: 0 }); }
    for (const s of B.spikes) { s.t += dt; if (s.t > 0.9 && s.t < 1.45 && Math.abs(P.x - s.x) < 42 && P.y > 400) hurt(s.x); }
    B.spikes = B.spikes.filter((s) => s.t < 1.6);
  }
  if (hp <= 3) {
    // the eye: shut 2.2s, open 2.2s
    B.eyeT += dt; const cyc = B.eyeT % 4.6; B.eye = cyc < 2.2 ? Math.max(0, B.eye - dt * 3) : Math.min(1, B.eye + dt * 3);
    if (cyc >= 2.2 && cyc - dt < 2.2) toast('The eye is OPEN! Flash it!');
    // a wave of shadow rolls along the ground: jump it
    B.sweepT -= dt;
    if (B.sweepT <= 0 && B.sweep < 0) { B.sweepT = 3.6; B.sweep = 1150; }
    if (B.sweep >= 0) { B.sweep -= dt * 460; if (B.sweep < 60) B.sweep = -1; else if (Math.abs(P.x - B.sweep) < 34 && P.y > 420) hurt(B.sweep + 40); }
  }
}
function mossEngineDown() {
  MOSS_MB.over = true; projectiles = []; MOSS_MB.spikes = []; MOSS_MB.sweep = -1;
  cutscene([
    { do: () => { bossBar(null); shake(14, 1.6); sfx('crack'); flash('#ffffff', 1); MOSS_MB.boom = T; } },
    { wait: 1.3 },
    { say: [
      [null, F('moss_quiet') ? 'Two silver wings fill the sky. One beat. Buffo’s glass eye pops like a bubble, and a hundred little brass jaws snap shut on empty air.' : 'The Gloom Engine’s eye swells with moonlight… wobbles… and goes off like a giant sneeze. FWOOMPH! The smoke rains down as harmless black glitter.'],
      ['Buffo Brassbuckle ', 'My ENGINE! My beautiful— ACHOO! I’m covered in my own polish!', { mood: 'angry' }],
      [null, 'Gloomble pounces and ties Buffo up with Auntie Eightknit’s leftover moonsilk. Neatly. With a bow.'],
      ['Gloomble ', 'That’s for the hammer. And for the cocoa. Which was NOT very good.', { mood: 'angry' }],
    ] },
    { do: () => { setF('moss_mboss_done'); setMusic('moss'); badge('moss_engine'); if (!MOSS_MB.ouch) badge('moss_flawless'); snapPhoto('Lights out for the Gloom Engine!', 'moss_photo_engine'); } },
  ]);
}
// the finale and the epilogue: the last Moonmoth has company
function mossFinale3() {
  say([
    [null, 'You unscrew the lid of the firefly jar. Zip, Boing, Glimmer, Hum and Old Ember spiral out in a ribbon of light… and into the Moon Lantern.'],
    () => { setF('moss_lit'); setMusic('moss_lit'); flash('#fffbe0', 1); sfx('magic'); shake(5, 0.8); confetti(50); },
    { wait: 1.4 },
    ['Old Wick', 'Look… LOOK! The glowmoss is waking up!', { mood: 'wow' }],
    ['Tansy Glimmer', 'The whole jungle is glowing! Even the bit I fell in this morning!', { mood: 'happy' }],
    ['Gloomble ', '…It doesn’t hurt. It’s warm. Like a blanket made of… of nice.', { mood: 'happy' }],
    () => { setF('moss_moth'); mossMoth.t = 0; sfx('whistle'); },
    { wait: 3.8 },
    [null, 'Out of the night sky, on wings like silver sails, comes the great Moonmoth. She circles the lantern once, twice… and settles above the summit.'],
    ['The Moonmoth', F('moss_quiet') ? 'Someone left a path for me. A path of little pools of dark, exactly where I needed them.' : 'Hollow. I followed your light home.'],
    ['The Moonmoth', 'And you, small shadow. What do you need?'],
    ['Gloomble ', 'Could one bend stay dark? I miss seeing my stars.'],
    ['The Moonmoth', 'Then Fern Bend is yours. Will you guard it? Every lantern needs someone who understands the dark.'],
    ['Old Wick', 'An assistant Lanternkeeper! With goggles! I’ve always wanted one of those.', { mood: 'happy' }],
    ['Gloomble ', 'Me? A keeper? …I would like that very, very much.', { mood: 'happy' }],
    () => snapPhoto('The moth-er of all moments', 'moss_photo_moth'),
  ], mossEpilogue);
}
function mossEpilogue() {
  cutscene([
    { cam: 1120, t: .6 },
    { say: [
      ['Buffo Brassbuckle  ', 'Do you know what people will pay to see the last silver Moonmoth?'],
      ['Gloomble ', 'Which one?'],
      [null, 'Three little faces peek around a leaf. Buffo opens his mouth. For once, nothing comes out.'],
      ['Tansy Glimmer', 'We’re keeping your cart. Twenty-seven more cages to open. You can start with the one that’s singing.'],
      [null, 'A beetle steps onto Buffo’s moustache, clears its throat, and begins a very long song.'],
    ] },
    { cam: 850, t: .6 },
    { do: () => { setF('moss_epi_page'); sfx('page'); } },
    { say: [['Old Wick', 'There’s one more signature I need in my field book. The page is beside the lamp.']] },
    { cam: null },
  ]);
}
function mossEpilogueEnd() {
  if (F('moss_epilogue') || MOSS_EPI.ending) return;
  MOSS_EPI.ending = true;
  say([
    ['Old Wick', 'Have a look. Did I leave enough room for your name?'],
    ['me', 'You left half the page blank.'],
    ['Old Wick', 'I thought we could keep a place for all the things we haven’t seen yet.'],
    ...(S.voyages?.moss?.ending === 0 ? [[null, 'A chorus starts up in the branches. The three smallest moths fold their wings.']]
      : S.voyages?.moss?.ending === 1 ? [[null, 'One tug on a bell rope below. Beetles arrive with tiny folded blankets.']] : []),
    [null, getF('moss_habitat') === 'garden' ? 'Down in the garden three hungry mouths get to work on the apple trees.' : 'Three tiny reflections wobble across the pond. A long low note ripples the water.'],
    [null, 'One by one, the shutters at Fern Bend close. There are hundreds of stars in the water.'],
    ['Gloomble ', 'Oh. There you are.', { mood: 'happy' }],
    ['Old Wick', 'Our first Keeper of the Dark. And for you, {name}… kneel down, would you? Mind the paint.'],
    [null, 'Old Wick taps you on each shoulder with a paintbrush.'],
    ['Old Wick', 'I name you Honorary Lanternkeeper of Glowmoss Hollow. Here: my spare Lanternkeeper’s cloak. It’s yours now.', { mood: 'happy' }],
    () => { MOSS_EPI.ending = false; setF('moss_epilogue'); if (S.stamps.includes('moss')) { toast('Story complete! Your stamp was already yours.'); addCoins(50); } else awardStamp('moss'); },
  ]);
}
{
  const SM = SCENES.moss_summit, u0 = SM.update, e0 = SM.onEnter, l0 = SM.lights;
  const act = (n) => mossActor('moss_summit', n);
  // Wick, Tansy and the goggled Gloomble now arrive after the Gloom Engine is beaten
  act('Old Wick').cond = () => F('moss_mboss_done');
  act('Tansy Glimmer').cond = () => F('moss_mboss_done');
  act('Gloomble ').cond = () => F('moss_mboss_on') || F('moss_mboss_done');
  const wk = act('Old Wick'), wkt = wk.talk;
  wk.talk = function () {
    if (mossLit() && F('moss_epi_page') && !F('moss_epilogue')) {
      if (S.collected.moss_filep1) { mossEpilogueEnd(); return; }
      say([['Old Wick', 'My census page is over by the lantern. Pick it up, would you? My knees have retired for the night.']]); return;
    }
    return wkt.call(this);
  };
  const gl = act('Gloomble '), glt = gl.talk;
  gl.talk = function () { if (mossBroodReady()) return mossLaunchBrood(); if (mossNeedsPlan()) return mossEngineChoice(); if (mossMBActive()) { say([['Gloomble ', MOSS_MB.phase === 2 ? `The crack is ${MOSS_MB_SPOTS[MOSS_MB.spot][2].toLowerCase()} Flash it!` : MOSS_MB.phase === 3 ? 'Wait for the big eye to open, then flash it from the rock ledge!' : 'Flash the smothered lamps! Stand right next to them!']]); return; } return glt.call(this); };
  const ml = act('Moon Lantern');
  ml.use = function (id) {
    if (id === 'moss_mended') {
      if (!F('moss_mboss_done')) { say([['me', F('moss_mboss_on') ? 'Not while that engine is puffing shadow everywhere!' : F('moss_boss_done') ? 'Something’s still not right up here. Buffo, the thorns… I need to find out what’s going on first.' : 'Not with that shadow creature smothering everything up here.']]); return true; }
      take('moss_mended');
      say([[null, 'You fit the mended Moonglass into the lantern’s frame. Click. A perfect fit. The golden seam catches the moonlight.'], () => { setF('moss_glass_in'); sfx('solve'); sparkle(850, 230, '#fff6c8', 16); }, ['Gloomble ', 'Ooh. Shiny! But not stabby! The goggles WORK!', { mood: 'happy' }]]);
      return true;
    }
    if (id === 'moss_glass') { say([['me', 'It’s still cracked. The fireflies would just slip out. I need to glue it with something first.']]); return true; }
    if (id === 'moss_jar') {
      if (!F('moss_mboss_done')) { say([['me', 'Not yet. It isn’t safe up here.']]); return true; }
      if (!F('moss_glass_in')) { say([['me', 'The lantern has no glass in it. The fireflies would fly right out. I need to fit the Moonglass first.']]); return true; }
      if (mossLit()) { say([['me', 'It’s already shining.']]); return true; }
      if (mossBroodReady()) { mossLaunchBrood(); return true; }
      if (typeof atlasGate === 'function' && atlasGate('moss')) return true;
      mossFinale3(); return true;
    }
    return false;
  };
  const mlt = ml.talk;
  ml.talk = function () { if (mossBroodReady()) return mossLaunchBrood(); if (mossNeedsPlan()) return mossEngineChoice(); if (!mossLit() && F('moss_mboss_done')) { say([[null, F('moss_glass_in') ? 'The mended Moonglass sits snug in the lantern frame, waiting for its fireflies.' : 'The Moon Lantern hangs empty in its stone arch.'], ['me', F('moss_glass_in') ? 'Now the fireflies. (Use the Firefly Jar on the lantern.)' : has('moss_mended') ? 'Time to fit the mended Moonglass. (Use it on the lantern.)' : has('moss_sap') ? 'I should combine the glass with the amber sap first.' : 'I still need to mend the Moonglass. Grandmother Gnarl’s amber sap!']]); return; } return mlt.call(this); };
  // the moss lamps: smothered by the engine's shadow during the fight
  MOSS_LAMPS.forEach((l, i) => {
    const a = act(l.name), t0 = a.talk;
    a.talk = function () { if (mossMBActive()) { say([[null, 'The lamp is choked with thick black smog.'], ['me', 'A Moonglow flash right here should blast it off! (Press Q.)']]); return; } return t0.call(this); };
    a.model3d = (K) => {
      K.cyl({ x: 0, y: 0, r: 5, h: 70, col: '#5a5678', tex: 'stone' }); K.box({ x: 0, y: 0, w: 32, h: 8, d: 24, col: '#5a5678', tex: 'stone', r: 2 });
      K.lathe({ x: 0, y: -70, pts: [[0, 0], [8, 0], [16, -10], [18, -24], [15, -26], [0, -18]], col: '#6a6690', metal: 0.2 });
      const on = K.group({ dynamic: true, when: () => mossLampOn(i) }); K.into(on, () => { m3S(K, '#f4ff9e', 0, -90, 0, [7, 6, 6], { em: '#eaff80', glow: 3 }); K.glow({ x: 0, y: -90, z: 10, r: 130, col: '#aaffc8', opacity: 0.6 }); });
      const off = K.group({ dynamic: true, when: () => !mossLampOn(i) }); K.into(off, () => m3S(K, '#3a3a50', 0, -84, 0, [10, 4, 10]));
      const smog = K.group({ dynamic: true, when: () => mossMBActive() && MOSS_MB.smog[i] }), puffs = [];
      K.into(smog, () => { for (let k = 0; k < 5; k++) puffs.push(m3S(K, '#1a0c34', 0, -90, 0, 18, { mat: moss3Mat({ col: '#1a0c34', opacity: 0.75 }), cast: false })); K.glow({ x: 0, y: -90, z: 20, r: 70, col: '#6a2ad0', opacity: 0.45 }); });
      return (t) => puffs.forEach((p, k) => p.position.set(Math.sin(t * 2 + k * 1.3) * 16, 90 + Math.cos(t * 1.6 + k) * 14, Math.sin(t + k) * 10));
    };
  });
  SM.actors.push(
    // before the reveal: the jolly polisher "polishing" the lantern
    { name: 'Buffo Brassbuckle', x: 760, y: 460, look: MOSS_BUFFO, voice: 0.95, cond: () => F('moss_boss_done') && !F('moss_reveal'),
      talk() { say([['Buffo Brassbuckle', rnd(['Don’t mind me, sunshine! Just giving the lantern’s crown a little buff. Up inside. Where nobody looks. For… shininess.', 'Off you go after that beastie! Down the hole! Shoo, shoo! I’ll keep an eye on things up here.', 'Lovely view from up here. Perfect for, ah, polishing. Love watching the moths fly by.'])]]); },
      use(id) { if (id === 'moss_hammer') { say([['Buffo Brassbuckle', 'A hammer? Never seen it before in my LIFE. Lots of hammers have my initial. Very fashionable. Shine on!', { mood: 'wow' }], ['me', 'He’s sweating. Polishers don’t sweat.']]); return true; } return false; } },
    // during the fight: the driver of the Gloom Engine
    { name: 'Buffo Brassbuckle ', x: 1100, y: 316, look: MOSS_BUFFO_COLLECTOR, voice: 0.95, passive: true, behind: true, cond: () => F('moss_mboss_on') && !F('moss_mboss_done') },
    // afterwards: tied up with moonsilk, laughing
    { name: 'Buffo Brassbuckle  ', x: 1120, y: 460, look: MOSS_BUFFO_COLLECTOR, voice: 0.95, cond: () => F('moss_mboss_done') && !F('moss_epi_page'),
      talk() { say([['Buffo Brassbuckle  ', rnd(['You’ll see, sunshine. You’ll ALL see.', 'These knots are excellent. My compliments to the Gloomble.', 'Nobody else sells tickets to see a Moonmoth. I checked.'])]]); } },
    { name: 'The Gloom Engine', x: 1180, y: 460, w: 280, h: 300, passive: true, cond: () => F('moss_mboss_on'), model3d: (K) => moss3GloomEngine(K) },
  );
  (SM.pickups = SM.pickups || []).push(mossFilePick('moss_filep1', 980, 420, 'moss_file1', {
    cond: () => F('moss_epi_page'),
    onGet: () => storyLater(.3, () => { if (scene === SM && !dlg && !cutActive() && !modalOpen()) mossEpilogueEnd(); }),
  }));
  SM.lights = function () { const L = l0.call(this); if (mossMBActive()) { L.push([1300, 250, MOSS_MB.eye > 0.5 ? 200 : 90, '#b89bff']); MOSS_LAMPS.forEach((l, i) => { if (MOSS_MB.smog[i]) { const e = L.find((s) => s[0] === l.x); if (e) e[2] = 60; } }); } return L; };
  SM.update = function (dt) { u0.call(this, dt); mossEngineUpdate(dt); };
  SM.onPower = mossEngineOnPower;
  SM.onEnter = function () {
    e0.call(this);
    MOSS_EPI.ending = false;
    if (F('moss_rapids_done') && !F('moss_mboss_done')) { bossBar(null); mossEngineIntro(); return; }
    if (mossLit() && !F('moss_epi_page')) { cutscene([{ wait: 0.5 }], mossEpilogue); return; }
    if (F('moss_epi_page') && S.collected.moss_filep1 && !F('moss_epilogue')) cutscene([{ wait: 0.5 }], mossEpilogueEnd);
  };
  SM.onExit = function () { if (STORY.boss) bossBar(null); };
  Object.defineProperty(SM, 'music', { get() { if ((F('moss_boss_on') && !F('moss_boss_done')) || mossMBActive()) return 'moss_boss'; return mossLit() ? 'moss_lit' : 'moss'; }, configurable: true });
  SM.zones = SM.zones.filter((z) => z.once !== 'reunion');
  SM.zones.push(
    { x1: 0, x2: 1700, once: 'buffo1', cond: () => F('moss_boss_done') && !F('moss_gloom_talk') && !cutActive() && !dlg, enter: () => {
      const b = act('Buffo Brassbuckle'); b.x = -40;
      cutscene([{ walk: 'Buffo Brassbuckle', to: 760, speed: 170 }, { say: [
        ['Buffo Brassbuckle', 'Bravo, sunshine! BRAVO! You chased off the beastie! I watched the whole thing from behind a rock. Very bravely.', { mood: 'happy' }],
        ['Buffo Brassbuckle', 'Now, don’t you worry about the lantern. I’ll give its crown a little polish while you’re busy. Up inside. Where nobody looks.'],
        ['Buffo Brassbuckle', 'Off you go after that creature! Down the hole! Shoo, shoo! Shine on!'],
      ] }]);
    } },
    { x1: 300, x2: 1700, once: 'reunion3', cond: () => F('moss_mboss_done') && !mossLit() && !cutActive() && !dlg, enter: () => say([
      ['Old Wick', 'Phew! Those stairs! Tansy and I saw the shadow lift from the village and came running.', { mood: 'happy' }],
      ['Tansy Glimmer', 'I ran. He ambled.'],
      ['Old Wick', 'Vigorously ambled. And who is this fine fuzzy fellow in the goggles?'],
      ['Gloomble ', 'H-hello. I’m Gloomble. I’m… very sorry about your lantern. A bad man tricked me.', { mood: 'sad' }],
      ['Old Wick', 'Ah. Small hands, big feelings, and a bad friend. I thought so. Well, let’s fix it together, shall we?', { mood: 'happy' }],
      ...(F('moss_glass_in') ? [] : has('moss_mended') ? [['Old Wick', 'Fit the mended glass into the lantern, {name}. Then the fireflies.']] : [['Old Wick', 'The glass still needs mending, {name}. Grandmother Gnarl’s amber sap: make her laugh!']]),
    ]) },
  );
}
// ---------- 3D: the Gloom Engine ----------
function moss3GloomEngine(K) {
  const root = m3Dyn(K, { z: -150 }), eyeLid = [], vents = [], shield = [], wreck = m3Dyn(K, {}), alive = m3Dyn(K, {});
  const brass = moss3Mat({ col: '#c9a24a', metal: 0.35, rough: 0.4, emissive: '#5a3a10', glow: 0.35, pulse: false }), iron = moss3Mat({ col: '#4a4266', metal: 0.3, rough: 0.5 }), dark = moss3Mat({ col: '#1a1030', rough: 0.6 });
  let eye, eyeGlow, smoke = [], body, crack;
  K.into(root, () => {
    K.into(alive, () => {
      body = m3Dyn(K, {});
      K.into(body, () => {
        // legs like a beetle's, a boiler belly, bellows on the back, a crooked smokestack
        for (const [x, z, k] of [[-110, 40, -1], [110, 40, 1], [-90, -60, -1], [90, -60, 1]]) { K.rope({ pts: [[x * 0.5, -120, z], [x * 1.1, -70, z], [x * 1.25, 0, z * 1.1]], r: 9, col: '#3a3350' }); moss3M(K, MOSS3G.cone(), iron, x * 1.25, 0, z * 1.1, { s: [12, 18, 12], rx: Math.PI }); void k; }
        moss3M(K, MOSS3G.sph(), brass, 0, -170, 0, { s: [130, 100, 90], cast: true });
        for (let i = 0; i < 3; i++) moss3M(K, MOSS3G.ring(), iron, 0, -(130 + i * 40), 0, { s: [126 - Math.abs(i - 1) * 16, 126 - Math.abs(i - 1) * 16, 120], rx: Math.PI / 2 });
        for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; moss3M(K, MOSS3G.sphLo(), brass, Math.cos(a) * 128, -170 + Math.sin(a) * 96, 30, { s: 5 }); }
        moss3M(K, MOSS3G.cyl(), iron, 40, -250, -20, { s: [26, 130, 26], rz: -0.15 });
        moss3M(K, MOSS3G.cone(), iron, 60, -350, -20, { s: [40, 30, 40], rx: Math.PI });
        for (let i = 0; i < 3; i++) { const v = m3Dyn(K, { x: -80 + i * 80, y: -150, z: -80 }); vents.push(v); K.into(v, () => { moss3M(K, MOSS3G.box(), moss3Mat({ col: '#6a4a8a', tex: 'fabric', rough: 0.9 }), 0, 0, 0, { s: [60, 40, 30] }); for (let k = 0; k < 4; k++) moss3M(K, MOSS3G.box(), iron, 0, -18 + k * 12, 16, { s: [64, 3, 4] }); }); }
        // the cockpit perch where Buffo sits, with levers
        K.box({ x: -80, y: -146, z: 50, w: 90, h: 10, d: 50, col: '#3a3350', metal: 0.5 }); for (let k = 0; k < 3; k++) K.cyl({ x: -110 + k * 22, y: -156, z: 60, r: 2.5, h: 30, col: '#c9a24a', metal: 0.8, rz: (k - 1) * 0.4 });
        moss3Mark(K, 0, -110, 92, 26, { glow: 0.8 });
        // the great glass eye with a brass shutter
        moss3M(K, MOSS3G.ring(), brass, 120, -230, 40, { s: [52, 52, 40] });
        eye = moss3M(K, MOSS3G.sph(), moss3Mat({ col: '#cfe0ff', emissive: '#9b7bff', glow: 1.4, pulse: false, rough: 0.05, metal: 0.2 }), 120, -230, 40, { s: [44, 44, 26] }); eye.userData.dynamic = true;
        m3S(K, '#1a1030', 120, -230, 66, [16, 16, 6], { cast: false });
        for (const k of [-1, 1]) eyeLid.push(m3K(moss3M(K, MOSS3G.sph(), iron, 120, -230, 44, { s: [50, 26, 30] })));
        eyeGlow = K.glow({ x: 120, y: -230, z: 80, r: 120, col: '#b89bff', opacity: 0 }); eyeGlow.userData.dynamic = true;
        crack = K.glow({ x: 0, y: 0, z: 300, r: 60, col: '#ff9ef0', opacity: 0 }); crack.userData.dynamic = true;
      });
      for (let i = 0; i < 6; i++) smoke.push(m3K(m3S(K, '#1a0c34', 60, -390, -20, 30, { mat: moss3Mat({ col: '#1a0c34', opacity: 0.55 }), cast: false })));
      // phase 2: a bubble of swirling shadow
      const sh = m3Dyn(K, {}); shield.push(sh);
      K.into(sh, () => { moss3M(K, MOSS3G.sph(), moss3Mat({ col: '#3a1a6a', emissive: '#6a2ad0', glow: 0.35, pulse: false, opacity: 0.14 }), 0, -190, 20, { s: [190, 200, 150] }); });
    });
    K.into(wreck, () => {
      for (let i = 0; i < 14; i++) { const h = (a) => M3.hsh(i * a + 2.2); moss3M(K, i % 3 ? MOSS3G.box() : MOSS3G.cyl(), i % 2 ? brass : iron, (h(1) - 0.5) * 300, -(6 + h(2) * 20), (h(3) - 0.5) * 140, { s: [20 + h(4) * 40, 10 + h(5) * 20, 20 + h(6) * 30], ry: h(7) * 3, rz: (h(8) - 0.5) * 1.2, cast: true }); }
      moss3M(K, MOSS3G.sph(), moss3Mat({ col: '#cfe0ff', rough: 0.05, opacity: 0.6 }), 40, -30, 20, { s: [40, 30, 24], rz: 0.6 });
      K.motes({ x1: -200, x2: 200, y1: -120, y2: 0, z1: -80, z2: 80, n: 50, kind: 'rise', col: '#2a1a40', size: 10, opacity: 0.6, add: false });
    });
  });
  return (t) => {
    const done = F('moss_mboss_done'), boom = clamp((T - MOSS_MB.boom) / 1.3, 0, 1), dying = MOSS_MB.over && !done;
    alive.visible = !done; wreck.visible = done;
    const hp = STORY.boss ? STORY.boss.hp : 9;
    body.position.x = Math.sin(t * 9) * (dying ? 6 * (1 - boom) : 0.8); body.position.y = Math.sin(t * 2) * 3;
    vents.forEach((v, i) => { v.scale.y = 1 + Math.sin(t * 3 + i) * 0.25; });
    smoke.forEach((p, i) => { const k = (t * 0.35 + i / 6) % 1; p.position.set(60 + Math.sin(t + i) * 20 * k + k * 40, 390 + k * 260, -20); p.scale.setScalar(20 + k * 50); });
    const e = MOSS_MB.eye; eyeLid.forEach((l, i) => { l.position.y = 230 + (i ? 1 : -1) * (14 + e * 36); l.scale.y = 26 - e * 12; });
    eyeGlow.material.opacity = e * 0.7; eye.scale.setScalar(44 * (1 + e * 0.08 + (dying ? boom * 0.5 : 0)));
    shield[0].visible = mossMBActive() && hp <= 6 && hp > 3; shield[0].rotation.y = t * 0.6;
    // the crack in the shield, placed in world space at the weak spot (root is 150 behind the play plane)
    if (shield[0].visible) { const [sx, sy] = MOSS_MB_SPOTS[MOSS_MB.spot]; crack.position.set(sx - 1180, -(sy - 460) + 0, 150 + 30); crack.material.opacity = 0.7 + Math.sin(t * 10) * 0.2; crack.scale.setScalar(110 + Math.sin(t * 8) * 20); } else crack.material.opacity = 0;
  };
}
// Tansy’s field guide. The player can work the three habitats in any order
// alongside the original firefly hunt. Finished plates become physical evidence.
const MOSS_STUDIES = [
  ['moss_bites', 'Bouncecap Garden', 'Chewed leaves', 'Pillowpuff', 359, 1220, '#96dfa2',
    'My best leaves! Someone chewed pictures in them. Hold them up to the light. That last one has a face.',
    'Four sizes of bite, a little bigger each time. Look at the last leaf. Whoever ate it has started growing wings.'],
  ['moss_threads', 'Webhollow Grotto', 'Humming silk', 'Auntie Eightknit', 234, 460, '#ffcf98',
    'That’s my thread, but I didn’t spin those little sleeping bags. Follow the strand that moves when I hum.',
    'Three empty sleeping bags. See the tiny silver scales on the inside? They all woke up together.'],
  ['moss_twins', 'Croakmire Pond', 'Talking ripples', 'Maestro Croakley', 493, 460, '#98e7ff',
    'Two specks are answering my baton. One watches me over the water. The other watches my reflection!',
    'You got them home! They tucked their wings in. Two juveniles with a silver spot on each wing. And a third one asleep under a lily pad.'],
];
const mossStudyIds = ['moss_garden', 'moss_grotto', 'moss_pond'];
function mossMissingStudy() { return MOSS_STUDIES.find(([id]) => !F(id)); }
function mossStudyHint() {
  const missing = mossMissingStudy();
  return missing ? missing[2] + ' near the entrance to ' + missing[1] + '.' : 'Show your field notes to Wick in Foxfire Hollow.';
}
function mossReport(i) {
  const [id, , name, who, , , , , finding] = MOSS_STUDIES[i];
  give(id);
  say([[who, finding], [null, 'You add a rubbing to your notebook. ' + name + '.'],
    ['me', mossMissingStudy() ? mossStudyHint() : 'I’d better show Old Wick. All three rubbings, together.']]);
}

const MOSS_LEAVES = [
  ['00100', '01110', '11111', '01010', '00100'],
  ['011110', '110011', '101101', '111111', '101101', '010010'],
  ['1100011', '1110111', '1011101', '0111110', '1011101', '1110111', '0101010'],
  ['10100101', '01011010', '11011011', '11111111', '01011010', '10111101', '11100111', '01100110'],
];
function mossRuns(bits) { return bits.split('0').filter(Boolean).map(s => s.length).join(' ') || '0'; }
function mossLeafPuzzle() {
  const rounds = MOSS_LEAVES.map((rows, i) => {
    const n = rows.length, cell = Math.floor(227 / n);
    return { name: ['The smallest bite', 'Two black eyes', 'A pair of wings', 'A silver face'][i],
      intro: i ? 'The next leaf is larger. Look for groups that almost fill a line.' : 'Five in a row on a five-square leaf must fill the whole row.',
      n, cell, x: 435 - n * cell / 2, y: 346 - n * cell, rows: rows.map(mossRuns),
      cols: rows.map((_, x) => mossRuns(rows.map(row => row[x]).join(''))), mask: rows.join('') };
  });
  const matches = (d, i, r) => (d.bits[i] === 1) === (r.mask[i] === '1');
  return wildPuzzle('moss_bites', {
    title: 'What ate the leaves?', rounds,
    hint: 'Numbers count groups of holes in order. Leave at least one gap between groups. Tap to mark a hole, cross it out, or clear it. Arrows and Space also work.',
    start: r => ({ bits: Array(r.n ** 2).fill(0), cursor: 0 }),
    move(d, r, i) { d.bits[i] = (d.bits[i] + 1) % 3; d.cursor = i; },
    win: (d, r) => d.bits.every((_, i) => matches(d, i, r)),
    winText: 'A moth’s face appears in the last leaf.',
    finish: () => mossReport(0),
    hintAt(d, r, n) {
      if (!n) return 'A row marked 1  3 has a single hole, a gap, then three touching holes.';
      if (n === 1) return 'Start with the biggest numbers. Count from both ends and fill the overlap.';
      let k = d.bits.findIndex((v, i) => v && !matches(d, i, r));
      if (k < 0) k = d.bits.findIndex((_, i) => !matches(d, i, r));
      return 'Row ' + (1 + Math.floor(k / r.n)) + ', column ' + (1 + k % r.n) + (r.mask[k] === '1' ? ' needs a hole.' : ' must be empty.');
    },
    pick(x, y, d, r) {
      const j = Math.floor((x - r.x) / r.cell), i = Math.floor((y - r.y) / r.cell);
      if (j >= 0 && j < r.n && i >= 0 && i < r.n) return j + i * r.n;
    },
    key(code, d, r) {
      if (code === 'Space') return d.cursor;
      const delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -r.n, ArrowDown: r.n }[code];
      if (delta) d.cursor = (d.cursor + delta + d.bits.length) % d.bits.length;
    },
    draw(c, d, r) {
      const X = j => r.x + (j + .5) * r.cell, Y = i => r.y + (i + .5) * r.cell;
      const ink = (line, clue) => mossRuns(line.map(v => Number(v === 1)).join('')) === clue ? '#adffb9' : '#fff7dc';
      wildText(c, 'EXAMPLE', 109, 115, 15, '#92e4c5');
      wildText(c, '1   2', 109, 154, 23);
      for (let k = 0; k < 4; k++) {
        rr(c, 50 + k * 31, 181, 29, 29, 6); fs(c, '#377674', 2);
        if (k !== 1) { circ(c, 64 + k * 31, 196, 9); fs(c, '#fff2a3', 2); }
      }
      wildText(c, 'One hole, a gap,', 109, 244, 17);
      wildText(c, 'then two holes.', 109, 266, 17);
      for (let i = 0; i < r.n; i++) {
        const row = d.bits.slice(i * r.n, (i + 1) * r.n), col = r.rows.map((_, j) => d.bits[j * r.n + i]);
        wildText(c, r.rows[i], r.x - 42, Y(i), 19, ink(row, r.rows[i]));
        const nums = r.cols[i].split(' ');
        nums.forEach((v, k) => wildText(c, v, X(i), r.y - 13 - (nums.length - 1 - k) * 17, 17, ink(col, r.cols[i])));
        row.forEach((v, j) => {
          const cell = r.cell, k = i * r.n + j;
          rr(c, X(j) - cell / 2 + 1, Y(i) - cell / 2 + 1, cell - 2, cell - 2, 5);
          fs(c, (i + j) % 2 ? '#2d7265' : '#348471', 2, k === d.cursor ? '#ffd565' : '#133b47');
          if (v === 1) { circ(c, X(j), Y(i), cell * .34); fs(c, '#fff3aa', 2); }
          if (v === 2) wildText(c, '×', X(j), Y(i), 23, '#183e45');
        });
      }
      wildText(c, 'Green clues', 650, 154, 17, '#adffb9');
      wildText(c, 'match your', 650, 177, 17);
      wildText(c, 'marks so far.', 650, 200, 17);
    },
  });
}

// Each thread can carry a vibration once. With no directed edges, a remaining
// trail is possible iff all unused edges still touch the component underfoot.
const MOSS_WEBS = [
  ['Silken ladder', '12 25 54 41 15 58 89', 9],
  ['The empty hammock', '14 47 78 85 54 42 21 15 53 32 25 56 63', 3],
  ['The broken music box', '12 23 36 65 52 24 41 15 58 87 74 45 59 98', 8],
  ['Three silver cradles', '12 23 36 69 98 87 74 41 15 52 24 45 56 68 85 53', 3],
];
function mossSilkRoute(d, r) {
  const reachable = new Set([d.pin]);
  for (let n = 0; n < 9; n++) for (const e of r.edges) {
    if (!(d.used & (1 << e.i)) && (reachable.has(e.a) || reachable.has(e.b))) { reachable.add(e.a); reachable.add(e.b); }
  }
  return r.edges.every(e => d.used & (1 << e.i) || reachable.has(e.a));
}
function mossSilkPuzzle() {
  const x = n => 242 + ((n - 1) % 3) * 126, y = n => 81 + Math.floor((n - 1) / 3) * 119;
  const rounds = MOSS_WEBS.map(([name, list, end]) => ({ name, end, intro: 'Start at 1. Carry the hum along every strand once. End on ' + end + '.',
    edges: list.split(' ').map(([a, b], i) => ({ a: +a, b: +b, i })) }));
  const edge = (d, r, a) => r.edges.find(e => !(d.used >> e.i & 1) && (e.a === d.pin && e.b === a || e.a === a && e.b === d.pin));
  return wildPuzzle('moss_threads', {
    title: 'Eightknit’s loom', rounds,
    hint: 'Tap a connected knot or press its number. Silver threads still hum. Golden ones are spent. You can revisit knots. Crossed threads never join between knots.',
    start: () => ({ pin: 1, used: 0 }),
    move(d, r, a) {
      const e = edge(d, r, a); if (!e) return 'Follow a single silver thread from the bright knot.';
      d.pin = a; d.used |= 1 << e.i;
    },
    win: (d, r) => d.used === (1 << r.edges.length) - 1 && d.pin === r.end,
    winText: 'Something rustles behind the empty cradles.',
    finish: () => mossReport(1),
    status: (d, r) => mossSilkRoute(d, r) ? r.edges.filter(e => !(d.used >> e.i & 1)).length + ' threads left. Finish on ' + r.end + '.' : 'Part of the web is cut off. Undo until the silver threads connect.',
    hintAt(d, r, n) {
      if (!mossSilkRoute(d, r)) return 'Undo the last break or restart this web. Those threads are out of reach.';
      if (!n) return 'If a strand is the only way out of a loop, save that strand for last.';
      for (let k = 1; k <= 9; k++) {
        const e = edge(d, r, k);
        if (e && mossSilkRoute({ pin: k, used: d.used | (1 << e.i) }, r)) return 'Knot ' + k + ' keeps every remaining thread within reach.';
      }
    },
    pick(px, py) { for (let i = 1; i <= 9; i++) if (Math.hypot(x(i) - px, y(i) - py) < 39) return i; },
    key: code => /^Digit[1-9]$/.test(code) ? +code.slice(-1) : null,
    draw(c, d, r, t) {
      c.save(); c.translate(87, 264); mossDrawMoonfly(c, t, 0, 2.8); c.restore();
      wildText(c, 'YOUR KNOT', 89, 123, 16); wildText(c, d.pin, 89, 163, 32, '#d7ffa1');
      wildText(c, 'FINISH', 641, 123, 16); wildText(c, r.end, 641, 163, 32, '#fcacdc');
      for (const e of r.edges) {
        const used = d.used >> e.i & 1;
        c.lineWidth = used ? 3 : 6; c.strokeStyle = used ? '#f9b75f' : '#dceafa';
        c.beginPath(); c.moveTo(x(e.a), y(e.a)); c.lineTo(x(e.b), y(e.b)); c.stroke();
      }
      for (let i = 1; i <= 9; i++) {
        if (!r.edges.some(e => e.a === i || e.b === i)) continue;
        circ(c, x(i), y(i), 25); fs(c, i === d.pin ? '#e0ff86' : '#251f46', 4, i === r.end ? '#f9aadc' : '#99b8d3');
        wildText(c, i, x(i), y(i), 22, i === d.pin ? INK : '#fff7e3');
      }
    },
  });
}


const MOSS_TWINS = [
  ['.##.......#....*', '........#...#..*'],
  ['...#..#.#..#.#...#......*', '..#.......#.#...........*'],
  ['.#...#......#.#.#.#....###.....#...*', '..#..##..##..#.......#.............*'],
  ['..#.#...#......##...##....#.#......*', '...#...#.###.#.....#.....#...#...#.*'],
  ['....#...#.........#.#..............*', '....#.#......#.#.....#.#.......#...*'],
  ['....#...#........#...##......###.#.*', '..##.....##..#.....##..............*'],
  ['...#...#....#...#...............#..*', '..#...#.....##.##..#....#..#.#.....*'],
];
function mossTwinStep(pos, r, a) {
  return pos.map((p, j) => {
    const dir = j ? (4 - a) % 4 : a, y = Math.floor(p / r.n) + [-1, 0, 1, 0][dir], x = p % r.n + [0, 1, 0, -1][dir], k = y * r.n + x;
    return x < 0 || x >= r.n || y < 0 || y >= r.n || r.banks[j][k] === '#' ? p : k;
  });
}
function mossTwinWin(d, r) { return d.every((p, j) => r.banks[j][p] === '*'); }
function mossTwinPuzzle(route) {
  const banks = !route ? MOSS_TWINS.slice(0, 3) : MOSS_TWINS.slice(route === 'pond' ? 3 : 5, route === 'pond' ? 5 : 7);
  const rounds = banks.map((pair, i) => ({
    name: (route ? (route === 'pond' ? 'Reed beds' : 'Apple trees') : ['A soft echo', 'Under the bridge', 'Two moons'][i]) + '   ·   Match both stars',
    banks: pair, n: Math.sqrt(pair[0].length), intro: 'Both follow up and down. The right one swaps left and right.',
  }));
  const dirs = ['up', 'right', 'down', 'left'];
  return wildPuzzle(route ? 'moss_fledged_' + route : 'moss_twins', {
    title: route ? 'A first flight' : 'The reflection duet', rounds,
    hint: 'Tap a direction or use the arrow keys. Both moths move unless a rock or edge stops them. Get them onto their stars at the same time.',
    start: () => [0, 0],
    move(d, r, a) {
      const next = mossTwinStep(d, r, a);
      if (d.every((p, j) => p === next[j])) return 'Both are against an edge. Try a different direction.';
      Object.assign(d, next);
    },
    win: mossTwinWin, winText: route ? 'Three little moons lift off together.' : 'They settle on the water, wing to wing.',
    finish() {
      if (!route) return mossReport(2);
      delete S.flags.moss_fledged_pond_board;
      delete S.flags.moss_fledged_garden_board;
      setF('moss_habitat', route);
      say([['Gloomble ', route === 'pond' ? 'The frogs are already singing them to sleep.' : 'I hope those apple trees have enough leaves.'],
        ['Gloomble ', 'The little ones are safe. Finish the lantern now. Their mum’s looking for that light.']]);
    },
    hintAt(d, r, n) {
      if (!n) return 'Pin one against an edge to move its partner alone. They can leave a star.';
      const path = wildRoute(d, [0, 1, 2, 3], (p, a) => mossTwinStep(p, r, a), p => mossTwinWin(p, r));
      return path ? 'From here try ' + path.slice(0, n === 1 ? 1 : 4).map(k => dirs[k]).join(', then ') + '.' : 'That pair is stranded. Undo or restart this part of the flight.';
    },
    key(code) { const i = ['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'].indexOf(code); return i < 0 ? null : i; },
    pick(x, y) { for (let i = 0; i < 4; i++) if (inRect(x, y, 44 + 165 * i, 300, 153, 47)) return i; },
    draw(c, d, r, t) {
      const cell = Math.floor(237 / r.n);
      r.banks.forEach((bank, j) => {
        for (let k = 0; k < bank.length; k++) {
          const x = 66 + 363 * j + k % r.n * cell, y = 51 + Math.floor(k / r.n) * cell, edge = bank[k] === '#';
          rr(c, x, y, cell - 1, cell - 1, 7); fs(c, edge ? '#372f4b' : '#25787a', 2, '#12283f');
          if (edge) { ell(c, x + cell * .45, y + cell * .36, cell * .32, cell * .18, -.38); c.fillStyle = '#625878'; c.fill(); }
          if (bank[k] === '*') wildText(c, '★', x + cell / 2, y + cell / 2, cell * .8, '#ffe48a');
          if (k === d[j]) {
            c.save(); c.translate(x + cell / 2, y + cell / 2);
            circ(c, 0, 0, cell * .42); fs(c, j ? '#ffa3cb' : '#d6ff91', 2);
            mossDrawMoonmoth(c, t, cell / 250); c.restore();
          }
        }
      });
      wildText(c, '⇄', 367, 162, 42);
      ['↑  Up', '→  Right', '↓  Down', '←  Left'].forEach((s, j) => pzButton(c, 44 + 165 * j, 300, 153, 47, s, false, '#b1e6ec'));
    },
  });
}
function mossStudy(i) {
  const [id, , , who, , , , intro, finding] = MOSS_STUDIES[i];
  if (F(id)) { say([[who, finding]]); return; }
  const open = () => openPuzzle([mossLeafPuzzle, mossSilkPuzzle, mossTwinPuzzle][i]());
  if (F(id + '_board')) open(); else say([[who, intro]], open);
}
function mossStudyRoom() {
  const missing = mossMissingStudy();
  if (missing) {
    say([['Old Wick', 'No more light until we know what’s living in that shade. Look for the green field stands.'],
      ['Old Wick', mossStudyHint()]]); return;
  }
  say([
    [null, 'Old Wick spreads out your rubbings. The dots on the eaten leaves fit the spots on the silk. The silk fits the little wings.'],
    ['Old Wick', 'For sixty-two years I’ve written “one Moonmoth” in this book. Every night, without fail.'],
    ['me', 'What part of the forest do you count?'],
    ['Old Wick', 'The part that’s lit. Oh.'],
    [null, 'He slides his pen over to you.'],
    { choices: [
      ['Write down where you saw the little wings.', [['Old Wick', 'Wait a moment. If someone got into my workshop, they’d know just where to look.']]],
      ['Leave the location blank.', [['Old Wick', 'Yes. Ink keeps very poorly kept secrets.']]],
    ] },
    ['me', 'One adult, three young. Address unknown.'],
    () => { setF('moss_census'); take('moss_bites'); take('moss_threads'); take('moss_twins'); give('moss_census'); },
    ['Old Wick', 'Let’s make a light cool enough for their wings. Ask me about the Lumen Bowl.'],
  ]);
}
function mossBroodReady() {
  return F('moss_census') && F('moss_mboss_done') && !F('moss_habitat') && !mossLit();
}
function mossLaunchBrood() {
  let route;
  say([
    ['Gloomble ', 'Under here! Three tiny moon faces. They want to fly with their mum, but the lamps have turned them all around.'],
    ['Gloomble ', 'Two of them follow you like they did at the pond. The third rides on my ear. Wherever they land is their new home.'],
    { choices: [
      ['Nest in the reeds at Croakmire Pond.', [() => { route = 'pond'; }]],
      ['Nest in the trees at Bouncecap Garden.', [() => { route = 'garden'; }]],
    ] },
  ], () => {
    openPuzzle(mossTwinPuzzle(route));
  });
}
function mossFieldStand(K, i) {
  const col = MOSS_STUDIES[i][6];
  const stem = K.group({ z: -22 });
  K.into(stem, () => {
    K.cyl({ x: 0, y: 0, r: 7, h: 84, col: '#885338', tex: 'wood' });
    K.box({ x: 0, y: -62, w: 65, h: 48, d: 18, r: 5, col: '#396055', tex: 'wood' });
    K.box({ x: 0, y: -65, z: 10, w: 53, h: 39, d: 3, col: '#fff3c7' });
    K.picture({ x: 0, y: -84, z: 13, w: 45, h: 40, key: 'mossField' + i, alpha: true,
      draw(c, w, h) { wildText(c, ['☘', '✳', '♫'][i], w / 2, h / 2, 32, '#314452'); } });
    const gem = K.group({ dynamic: true, when: () => !F(MOSS_STUDIES[i][0]) });
    K.into(gem, () => {
      K.sphere({ x: 0, y: -136, r: 11, col, emissive: col, glow: 1.3 });
      K.glow({ x: 0, y: -136, r: 84, col, opacity: .6 });
    });
    K.anim(t => { gem.position.y = 4 * Math.sin(t * 2 + i); });
  });
}
MOSS_STUDIES.forEach(([id, , name, , x, y, col, , desc], i) => {
  ITEMS[id] = { name, desc, icon(c) {
    rr(c, 8, 8, 48, 51, 5); fs(c, '#fff3c7', 3);
    wildText(c, ['☘', '✳', '♫'][i], 32, 32, 34, '#314452');
  } };
  SCENES[mossStudyIds[i]].actors.push({
    name, x, y, w: 80, h: 130, hint: 'Investigate: ' + name, cond: () => F('moss_met_wick') && !F('moss_rite'),
    talk() { mossStudy(i); }, model3d(K) { mossFieldStand(K, i); },
    draw(c) { rr(c, -6, -67, 12, 67, 4); fs(c, '#885338', 2); rr(c, -28, -115, 56, 57, 8); fs(c, col, 3); wildText(c, '?', 0, -87, 36, INK); },
  });
});
ITEMS.moss_census = { name: 'Wick’s new census', desc: 'One adult. Three young. Address unknown.',
  icon(c) { rr(c, 8, 8, 48, 51, 5); fs(c, '#fff3c7', 3); wildText(c, '1 + 3', 32, 32, 17, '#314452'); } };
for (const [i, route] of [[0, 'garden'], [2, 'pond']]) {
  SCENES[mossStudyIds[i]].actors.push({
    name: 'The little moons', x: MOSS_STUDIES[i][4], y: MOSS_STUDIES[i][5], w: 134, h: 180, cond: () => getF('moss_habitat') === route,
    talk() { say([[null, route === 'pond' ? 'The three nestlings have taught the frogs a new verse. You know the tune.' : 'All the new leaves are full of little holes. The shape of a pair of goggles.']]); },
    draw(c, t) { for (let j = -1; j <= 1; j++) { c.save(); c.translate(j * 45, -98 + 22 * Math.sin(t + j)); mossDrawMoonmoth(c, t, .2); c.restore(); } },
    model3d(K) {
      for (let j = -1; j <= 1; j++) {
        const baby = K.group({ dynamic: true, x: j * 45, z: -22 });
        K.into(baby, () => {
          K.sphere({ x: 0, y: 0, r: 6, col: '#4b335f' });
          for (const k of [-1, 1]) K.sphere({ x: 10 * k, y: -4, r: 9, sy: 1.5, sz: .24, rz: k * .55, col: '#dacafa', emissive: '#cdefff', glow: .32 });
          K.glow({ x: 0, y: 0, r: 45, col: '#d8ceff', opacity: .55 });
        });
        K.anim(t => { baby.position.y = 98 + 22 * Math.sin(t + j); baby.rotation.y = Math.sin(t * 4 + j) * .65; });
      }
    },
  });
}


// Moonglow's big light radius makes the engine's player lamp very strong in dark scenes: soften its colour so the avatar isn't washed out
for (const id of Object.keys(SCENES)) if (SCENES[id].island === 'moss') { const sc = SCENES[id], c0 = sc.playerLightCol; Object.defineProperty(sc, 'playerLightCol', { get: () => ((P.mods && P.mods.light > 250) ? '#7a8c84' : (c0 || '#ffe2b0')), configurable: true }); }
// an old save that resumes somewhere else in the Hollow is sent to the landing, where the new story is offered
for (const id of Object.keys(SCENES)) if (SCENES[id].island === 'moss' && id !== 'moss_landing') { const sc = SCENES[id], e0 = sc.onEnter; sc.onEnter = function () { if (!F('moss_v3') && !F('moss_v3_later') && (mossOldProgress() || S.stamps.includes('moss'))) { setTimeout(() => goScene('moss_landing', { x: 420, y: 460 }, true), 0); return; } if (e0) return e0.call(this); }; }

// pickups: Moon-fireflies and sparkberries get real 3D models
for (const id of Object.keys(SCENES)) if (SCENES[id].island === 'moss') for (const p of SCENES[id].pickups || []) { if (p.key.startsWith('moss_ffp_')) p.model3d = moss3FireflyPick; else if (p.key.startsWith('moss_berry')) p.model3d = moss3BerryPick; }
// every moss creature / prop / pickup / crate model gets its static parts baked
for (const id of Object.keys(SCENES)) if (SCENES[id].island === 'moss') { const sc = SCENES[id]; for (const list of [sc.actors, sc.pickups, sc.crates]) for (const a of list || []) if (a.model3d && !a.model3d.m3w) { a.model3d = moss3Model(a.model3d); a.model3d.m3w = 1; } }
