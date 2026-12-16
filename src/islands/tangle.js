// ============================================================
// TANGLEWATCH: a clockmaker town built around the great Time-Bell.
// Mister Tock cracks the bell; time shatters into three eras of the same places:
// Founding Day (the past), Today, and the Clockwork Future (gone wrong under Tock).
// The Pocket Bell hops you between eras. Four bell fragments, any order.
// Twist: kind young Tilly on Founding Day is old Ottilie, the clockmaker. A fair time loop.
// ONE TIMELINE: Founding Day is 300 years before Today; the Clockwork Future is 300 years after Today (so 600 after Founding Day).
//  - Tilly was nine on Founding Day. That evening the town's Time-Bell rang for the first time and threw her 239 years
//    forward; she lived the other 61 one day at a time, so Ottilie is 70 Today. (The town bell, not her Pocket Bell.)
//  - The Time-Lock wants a key that has lived 300 honest years. A key left in the Founders' Box on Founding Day has done
//    exactly that Today: the box is due Today, the hero lifts the key out Today and carries it to the vault in the Future.
// ============================================================
ISLANDS.tangle = {
  name: 'Tanglewatch', tag: 'A market vanishes at 11:59. Where did the minute go?', order: 8,
  get start() { return F('tangle_done') ? 'tangle_square' : 'tangle_square'; },
  get spawn() { return { x: 420, y: 460 }; },
  map: { x: 480, y: 105 }, stampColor: '#d9a440', secrets: 6, music: 'tangle',
  locked: () => !S || S.stamps.filter((s) => ['cove', 'moss', 'frost', 'comet', 'hollow', 'volt', 'colossus', 'tangle'].includes(s)).length < 3,
  lockedHint: 'Earn any 3 island stamps to find this island.', lockedLabel: 'Uncharted (3 stamps)',
  intro: 'You fly in for the famous pear market, held in the last minute before noon. At 11:58 the stalls are full. At twelve, the street is empty. The clockmaker knows your name. You haven’t met her yet.',
  goal: () => tgGoal(),
  encore: tgMinutePuzzle,
  objective() {
    if (F('tangle_boss_won') || !F('tangle_hook')) return tgGoal();
    if (!F('tangle_bell')) return 'Find out where the pear market went.';
    if (!F('tangle_hopped')) return 'Visit another Tanglewatch with the Pocket Bell.';
    if (has('tangle_charm') && !F('tangle_twist')) return 'Who else hums the apprentice’s tune?';
    if (tgFrags() < 4) return 'Recover the bell in three eras · ' + tgFrags() + '/4 pieces';
    if (!F('tangle_mendready')) return tgGoal();
    return TG_BOSS.phase && scene?.id === 'tangle_heart' ? 'Stop the clockwork to free the market.' : 'Take back the stolen minute in the tower.';
  },
  quests: () => tgQuests(),
  bonus: () => tgBonus(),
  rewardCoins: 175, rewardOutfit: 'tangle_keeper',
  mapArt(c, t) { tgMapArt(c, t); },
  cardArt(c, t, w, h) { tgCardArt(c, t, w, h); },
  stamp(c, t) { tgStampArt(c, t); },
  map3d(K, R) { tgMap3d(K, R); },
  comicIntro: () => tgComicIntro(),
  comicOutro: () => tgComicOutro(),
};

// ---------- music: one tune per era ----------
SONGS.tangle = { bpm: 118, root: 349, wave: 'triangle', swing: 0.18, pad: 'sine',
  mel: [0, null, 4, 7, 12, null, 11, 7, 9, null, 7, 4, 5, null, null, null, 7, null, 9, 11, 12, null, 14, 12, 11, null, 9, 7, 4, null, null, null],
  bass: [0, 7, 12, 7, 5, 9, 12, 9, 0, 7, 12, 7, 7, 11, 14, 11],
  chords: [[0, 4, 7], [5, 9, 12], [0, 4, 7], [7, 11, 14]], drums: 'k.h.s.h.k.hhs.h.' };
SONGS.tangle_past = { bpm: 100, root: 294, wave: 'triangle', swing: 0.32, pad: 'triangle',
  mel: [7, null, 5, 7, 9, null, 7, 5, 4, null, 2, null, 0, null, null, null, 4, null, 5, 7, 9, null, 12, null, 11, null, 9, 7, 7, null, null, null],
  bass: [0, null, 7, null, 5, null, 7, null, 0, null, 7, null, 7, null, 5, null],
  chords: [[0, 4, 7], [5, 9, 12], [7, 11, 14], [0, 4, 7]], drums: 'k...h...k.h.h...' };
SONGS.tangle_future = { bpm: 126, root: 220, wave: 'square', swing: 0.05, pad: 'sawtooth',
  mel: [0, null, 3, null, 7, 6, 7, null, 10, null, 8, 7, 3, null, null, null, 0, null, 3, null, 7, null, 12, 10, 8, null, 7, null, 6, null, null, null],
  bass: [0, 0, 0, 7, 3, 3, 3, 8, 0, 0, 0, 7, 6, 6, 7, 7],
  chords: [[0, 3, 7], [8, 12, 15], [3, 7, 10], [7, 11, 14]], drums: 'k.hsk.hsk.hsk.hs' };
SONGS.tangle_bright = { bpm: 124, root: 392, wave: 'triangle', swing: 0.2, pad: 'sine',
  mel: [12, null, 11, 12, 16, null, 14, 12, 9, null, 11, 12, 14, null, null, null, 7, null, 9, 11, 12, 14, 16, null, 19, null, 16, 14, 12, null, null, null],
  bass: [0, 4, 7, 4, 5, 9, 12, 9, 2, 5, 9, 5, 7, 11, 14, 11],
  chords: [[0, 4, 7, 11], [5, 9, 12, 16], [2, 5, 9, 12], [7, 11, 14, 17]], drums: 'k.h.s.hhk.h.s.hs' };
SONGS.tangle_chase = { bpm: 168, root: 262, wave: 'square', swing: 0.08, pad: 'triangle',
  mel: [0, 3, 7, 3, 10, 7, 3, 7, 12, null, 10, 7, 8, 7, 5, 3, 0, 3, 7, 3, 10, 7, 12, 15, 14, null, 12, null, 11, null, 7, null],
  bass: [0, 0, 7, 0, 5, 5, 7, 5, 0, 0, 7, 0, 7, 7, 11, 7],
  chords: [[0, 3, 7], [5, 8, 12], [0, 3, 7], [7, 11, 14]], drums: 'k.hsk.hsk.hsk.ss' };
SONGS.tangle_boss = { bpm: 140, root: 247, wave: 'sawtooth', swing: 0.04, pad: 'square',
  mel: [0, null, 0, 3, 7, null, 6, null, 5, null, 3, null, 0, null, -2, null, 0, null, 0, 3, 7, null, 10, null, 12, 11, 10, 7, 6, null, 5, null],
  bass: [0, 0, 12, 0, 0, 0, 10, 0, 8, 8, 7, 7, 6, 6, 5, 5],
  chords: [[0, 3, 7], [0, 3, 6], [-4, 0, 3], [-5, -1, 2]], drums: 'k.s.k.s.kks.k.ss' };

OUTFITS.tangle_keeper = { name: 'Keeper of the Hour', price: 0, look: { hat: 'goggles', hatColor: '#d9a440', shirt: '#2f4a6a', pattern: 'stripe', extra: 'cape', extraColor: '#d9a440', pants: '#3a3350', shoes: '#5a3a2a', scarf: '#62c6c9', glasses: 'monocle' } };

// ---------- the cast ----------
const TG_TOCK = { skin: '#d8d2c0', hair: 'bald', hairColor: '#2a2838', hat: 'tophat', hatColor: '#2a2838', shirt: '#7a5a3a', pattern: 'stripe', extra: 'vest', extraColor: '#c9a24a', pants: '#3a3350', shoes: '#2a2030', glasses: 'monocle', body: 'tall', eyes: 'sleepy' };
const TG_LOOK = {
  ottilie: { skin: '#f2c9a0', hair: 'bun', hairColor: '#e8e8f0', hat: 'goggles', hatColor: '#c9a24a', shirt: '#7a5ac8', pattern: 'dots', extra: 'apron', extraColor: '#8a5a3a', pants: '#3a3350', shoes: '#5a3a2a', glasses: 'round', freckles: true, body: 'small', eyes: 'happy' },
  tilly: { skin: '#f2c9a0', hair: 'bun', hairColor: '#c98a3a', hat: 'goggles', hatColor: '#c9a24a', shirt: '#7a5ac8', pattern: 'plain', extra: 'apron', extraColor: '#8a5a3a', pants: '#7a5238', shoes: '#5a3a2a', freckles: true, body: 'small', eyes: 'wide' },
  hollis: { skin: '#c98d62', hair: 'curly', hairColor: '#2a1a14', hat: 'none', shirt: '#e9d2a8', pattern: 'plaid', extra: 'apron', extraColor: '#5a3a2a', beard: '#2a1a14', pants: '#5a4a3a', shoes: '#3a2a1a', body: 'round', eyes: 'happy' },
  mayor: { skin: '#7a4e32', hair: 'wavy', hairColor: '#2a1a14', hat: 'tophat', hatColor: '#7a2a3e', shirt: '#b0405a', pattern: 'plain', extra: 'cape', extraColor: '#7a2a3e', pants: '#3a2838', shoes: '#2a1a14', lips: true, body: 'tall', eyes: 'round' },
  crier: { skin: '#f8dcc0', hair: 'tuft', hairColor: '#e8824a', hat: 'pirate', hatColor: '#2f3f7a', shirt: '#e8524a', pattern: 'plain', extra: 'vest', extraColor: '#ffd25a', pants: '#2f3f7a', shoes: '#2a1a14', mustache: '#e8824a', body: 'round', eyes: 'wide' },
  fen: { skin: '#a86e48', hair: 'long', hairColor: '#6a3a22', hat: 'sunhat', hatColor: '#c9a46a', shirt: '#6a8a4a', pattern: 'plain', extra: 'overalls', extraColor: '#7a5238', pants: '#7a5238', shoes: '#4a3424', body: 'tall', eyes: 'happy' },
  rowan: { skin: '#a86e48', hair: 'long', hairColor: '#6a3a22', hat: 'ranger', hatColor: '#6a8a4a', shirt: '#4fb06a', pattern: 'plain', extra: 'vest', extraColor: '#7a5238', pants: '#7a5238', shoes: '#4a3424', body: 'tall', eyes: 'happy' },
  whitlock: { skin: '#e7b48e', hair: 'bald', hairColor: '#cfd2dc', hat: 'hood', hatColor: '#5a4a7a', shirt: '#5a4a7a', pattern: 'plain', extra: 'cape', extraColor: '#3a2f58', beard: '#cfd2dc', pants: '#3a2f58', shoes: '#2a1a14', eyes: 'sleepy', body: 'round' },
  ned: { skin: '#e7b48e', hair: 'spiky', hairColor: '#cfd2dc', hat: 'cap', hatColor: '#2f5f9a', shirt: '#ff8a5b', pattern: 'plain', extra: 'overalls', extraColor: '#2f5f9a', pants: '#2f5f9a', shoes: '#3a2a1a', mustache: '#cfd2dc', body: 'round', eyes: 'sleepy' },
  hesper: { skin: '#5a3a26', hair: 'ponytail', hairColor: '#2a1a14', hat: 'none', shirt: '#62c6c9', pattern: 'plain', extra: 'labcoat', pants: '#3a3350', shoes: '#3a2a1a', glasses: 'round', lips: true, body: 'tall', eyes: 'round' },
  juni: { skin: '#c98d62', hair: 'curly', hairColor: '#2a1a14', hat: 'cap', hatColor: '#ffd25a', shirt: '#ff8fb8', pattern: 'star', pants: '#4fb06a', shoes: '#e8524a', body: 'small', eyes: 'wide' },
  nova: { skin: '#c98d62', hair: 'curly', hairColor: '#62c6c9', hat: 'goggles', hatColor: '#e8524a', shirt: '#3a3350', pattern: 'star', extra: 'backpack', extraColor: '#e8524a', pants: '#2a2838', shoes: '#e8524a', body: 'small', eyes: 'wide' },
  mo: { skin: '#f2c9a0', hair: 'tuft', hairColor: '#e8e8f0', hat: 'beanie', hatColor: '#e8524a', shirt: '#4a7bd8', pattern: 'stripe', pants: '#2f3f5a', shoes: '#2a1a14', beard: '#e8e8f0', body: 'round', eyes: 'happy' },
  spray: { skin: '#e7b48e', hair: 'ponytail', hairColor: '#e8524a', hat: 'pirate', hatColor: '#3a2a20', shirt: '#fff3d6', pattern: 'stripe', extra: 'vest', extraColor: '#5a3a22', pants: '#5a3a22', shoes: '#2a1a14', freckles: true, body: 'tall', eyes: 'happy' },
  hobb: { skin: '#e7b48e', hair: 'tuft', hairColor: '#6a3a22', hat: 'sunhat', hatColor: '#c9a46a', shirt: '#c98a3a', pattern: 'plaid', pants: '#5a4a3a', shoes: '#3a2a1a', beard: '#6a3a22', body: 'round', eyes: 'wide' },
};

// ---------- eras ----------
// game-time timer (storyLater when the engine has it, so stepped tests and replays are frame-exact)
function tgLater(fn, ms) { if (typeof storyLater === 'function') storyLater((ms || 0) / 1000, fn); else setTimeout(fn, ms); }
const TG = { force: null, flick: null, hopUI: null, lastHopT: -9, bossHurt: false, ring: 0 };
const TG_ERA = {
  past: { name: 'Founding Day', when: 'three hundred years ago', col: '#ffcf7a', song: 'tangle_past' },
  now: { name: 'Today', when: 'the present', col: '#bff0ff', song: 'tangle' },
  future: { name: 'The Clockwork Future', when: 'three hundred years from now', col: '#ff5a5a', song: 'tangle_future' },
};
function tgEra() { return TG.force || (S && S.flags.tangle_era) || 'now'; }
const tgIs = (e) => tgEra() === e;
const tgPast = () => tgIs('past'), tgNow = () => tgIs('now'), tgFut = () => tgIs('future');
const tgBright = () => F('tangle_mended');
function tgView() { return TG.flick || tgEra(); }
function tgEraName(e) { return e === 'future' && tgBright() ? 'The Bright Future' : TG_ERA[e].name; }
function tgSong(e) { return e === 'future' && tgBright() ? 'tangle_bright' : TG_ERA[e].song; }
function tgFrags() { return ['tangle_fa', 'tangle_fb', 'tangle_fc', 'tangle_fd'].filter((k) => F(k)).length; }

// why the Pocket Bell can't take you to era `to` from right here (or null)
function tgHopBlock(to) {
  if (!scene || scene.island !== 'tangle') return 'The Pocket Bell only rings on Tanglewatch.';
  if (scene.eraLock) return scene.lockMsg || 'The Pocket Bell won’t ring in here. This place only exists in one time.';
  if (STORY.cut || dlg || fade.dir) return 'Not right now!';
  if (!P.onGround || P.climb) return 'Get both feet on solid ground first, then ring the bell.';
  TG.force = to;
  try {
    for (const r of scene.hopBlock || []) if (P.x > r.x1 && P.x < r.x2 && (!r.cond || r.cond(to))) return r.msg;
    for (const w of scene.walls || []) if ((!w.cond || w.cond()) && P.x + 14 > w.x1 && P.x - 14 < w.x2 && P.y > w.top + 1 && P.y - 80 < (w.bot ?? 99999)) return 'Something solid stands right here in that time. Step aside first!';
    const ok = allPlats().some((p) => P.x > p.x - 8 && P.x < p.x + p.w + 8 && Math.abs(p.y - P.y) < 8);
    if (!ok) return 'There’s nothing to stand on right here in that time. Find ground that lasts!';
  } finally { TG.force = null; }
  return null;
}
function tgHop(to, quiet) {
  if (!to || to === tgEra()) return false;
  const m = tgHopBlock(to); if (m) { toast(m); sfx('locked'); return false; }
  const from = tgEra();
  setF('tangle_era', to); S.flags.tangle_hops = getF('tangle_hops', 0) + 1; TG.lastHopT = T;
  flash(TG_ERA[to].col, 0.95); sfx('bong'); sfx('magic'); shake(5, 0.35);
  for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; particles.push({ x: P.x + Math.cos(a) * 20, y: P.y - 60 + Math.sin(a) * 20, vx: Math.cos(a) * 340, vy: Math.sin(a) * 340, g: 0, life: 0.6, t: 0, col: TG_ERA[to].col, r: 4, star: true }); }
  P.plat = null; P.onGround = false; P.vy = 0;
  hazards = scene.hazards ? scene.hazards() : [];
  setMusic(scene.music); updateHud(); sceneTitle = { text: scene.name, t: 0 };
  if (!quiet) toast(`${tgEraName(to)}: ${TG_ERA[to].when}`);
  if (getF('tangle_hops', 0) >= 60) badge('tangle_sixty');
  if (scene.onHop) scene.onHop(to, from);
  if (!F('tangle_hopped')) { setF('tangle_hopped'); tgLater(() => chapterCard('Chapter 2', 'Three Times Over'), 700); }
  saveGame();
  return true;
}
function tgBellMenu() {
  if (!has('tangle_pocketbell')) return;
  if (scene.eraLock) { toast(scene.lockMsg || 'The Pocket Bell won’t ring in here.'); sfx('locked'); return; }
  if (STORY.cut || dlg || modalOpen()) return;
  const cur = tgEra(); let pick = null;
  const opts = ['past', 'now', 'future'].filter((e) => e !== cur).map((e) => [`${tgEraName(e)} (${TG_ERA[e].when})`, [() => { pick = e; }]]);
  say([[null, `The Pocket Bell trembles in your hand. You are in ${tgEraName(cur)}. Ring it for…`], { choices: [...opts, ['Never mind', []]] }], () => { if (pick) tgHop(pick); });
}
// the on-screen Hop button (phones) and the T key
function tgHudSync() {
  let b = document.getElementById('btnTgHop');
  const show = !!(S && mode === 'play' && scene && scene.island === 'tangle' && has('tangle_pocketbell') && !scene.eraLock);
  if (!b && show) {
    const box = document.querySelector('.hud-btns'); if (!box) return;
    b = document.createElement('button'); b.className = 'btn power'; b.id = 'btnTgHop'; b.style.setProperty('--pc', '#ffcf7a');
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg><span>Hop (T)</span>';
    b.onclick = (e) => { e.stopPropagation(); tgBellMenu(); };
    box.insertBefore(b, box.firstChild);
  }
  if (b) b.hidden = !show;
}
setInterval(() => { try { tgHudSync(); } catch (e) { } }, 300);
window.addEventListener('keydown', (e) => {
  if (e.code !== 'KeyT' || e.repeat || mode !== 'play' || !scene || scene.island !== 'tangle' || dlg || STORY.cut || modalOpen()) return;
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
  if (has('tangle_pocketbell')) tgBellMenu();
});

// ---------- items ----------
function tgIcoBell(c, glow) {
  c.save(); c.translate(32, 34);
  if (glow) { const g = c.createRadialGradient(0, 0, 4, 0, 0, 30); g.addColorStop(0, 'rgba(255,230,150,.7)'); g.addColorStop(1, 'rgba(255,230,150,0)'); c.fillStyle = g; c.fillRect(-32, -32, 64, 64); }
  c.beginPath(); c.moveTo(-18, 14); c.quadraticCurveTo(-18, -16, 0, -18); c.quadraticCurveTo(18, -16, 18, 14); c.lineTo(22, 18); c.lineTo(-22, 18); c.closePath(); fs(c, '#e0b04e');
  c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-10, -8, 4, 16);
  circ(c, 0, 22, 5); fs(c, '#a0703a'); circ(c, 0, -22, 5); fs(c, '#a0703a', 2);
  c.strokeStyle = '#7a4a2a'; c.lineWidth = 2; c.beginPath(); c.arc(0, -2, 7, 0, TAU); c.stroke(); c.beginPath(); c.moveTo(0, -2); c.lineTo(0, -7); c.moveTo(0, -2); c.lineTo(4, 0); c.stroke();
  c.restore();
}
function tgIcoFrag(c, k) {
  c.save(); c.translate(32, 32);
  const g = c.createRadialGradient(0, 0, 2, 0, 0, 30); g.addColorStop(0, 'rgba(255,240,180,.8)'); g.addColorStop(1, 'rgba(255,240,180,0)'); c.fillStyle = g; c.fillRect(-32, -32, 64, 64);
  const pts = [[[-16, -14], [12, -18], [18, 6], [2, 16], [-14, 8]], [[-18, -4], [-4, -18], [16, -10], [14, 14], [-8, 16]], [[-12, -18], [16, -14], [12, 4], [18, 16], [-16, 12]], [[-18, -10], [8, -18], [18, -2], [6, 18], [-12, 14]]][k % 4];
  c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); fs(c, ['#d9a440', '#e8b860', '#c99430', '#f0c870'][k % 4]);
  c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(pts[0][0] + 6, pts[0][1] + 6); c.lineTo(pts[1][0] - 6, pts[1][1] + 6); c.stroke();
  c.fillStyle = '#7a4a2a'; c.font = '800 14px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(['XII', 'III', 'VI', 'IX'][k % 4], 0, 0);
  c.restore();
}
function tgIcoGear(c, big) { gearShape(c, 32, 32, big ? 24 : 16, big ? 12 : 8, 0.2, '#c9a24a'); circ(c, 32, 32, 5); fs(c, '#6a4a2a'); }
function tgIcoKey(c, old) {
  c.save(); c.translate(32, 32); c.rotate(-0.6);
  const col = old ? '#6aa88a' : '#f0c040';
  circ(c, -14, 0, 10); fs(c, col); circ(c, -14, 0, 4); fs(c, '#3a3350', 1.5);
  rr(c, -6, -3, 30, 6, 2); fs(c, col); rr(c, 14, 2, 4, 9, 1); fs(c, col); rr(c, 20, 2, 4, 6, 1); fs(c, col);
  if (old) { c.fillStyle = 'rgba(40,90,60,.5)'; circ(c, -10, 4, 3); c.fill(); circ(c, 8, 0, 2); c.fill(); }
  c.restore();
}
ITEMS.tangle_pocketbell = { name: 'Pocket Bell', desc: 'A brass bell no bigger than an egg, warm to the touch. Ring it to hop between Founding Day, Today and the Clockwork Future (press T, or tap Hop). A paper tag hangs from it.', icon(c) { tgIcoBell(c, true); },
  read: { title: 'The tag on the Pocket Bell', style: 'paper', text: 'For the one who arrives right on time.\nRing once for yesterday, twice for today, thrice for tomorrow. (Or just shake it and think hard. It knows.)\nMind the hum. — S.' },
  useAnywhere() { if (scene && scene.island === 'tangle') { tgLater(tgBellMenu, 60); return true; } return false; } };
ITEMS.tangle_frag_a = { name: 'Bell Fragment (XII)', desc: 'A curved shard of the Time-Bell, marked XII. It hums when you hold it near your ear. This one grew up a tree.', icon(c) { tgIcoFrag(c, 0); } };
ITEMS.tangle_frag_b = { name: 'Bell Fragment (III)', desc: 'A shard of the Time-Bell marked III. It spent 300 years in a bridge’s gearhouse and smells faintly of grease.', icon(c) { tgIcoFrag(c, 1); } };
ITEMS.tangle_frag_c = { name: 'Bell Fragment (VI)', desc: 'A shard of the Time-Bell marked VI, rescued from the Guild’s Founding Day vault.', icon(c) { tgIcoFrag(c, 2); } };
ITEMS.tangle_frag_d = { name: 'Bell Fragment (IX)', desc: 'A shard of the Time-Bell marked IX, from the Founders’ Strongroom. Slightly dog-slobbered.', icon(c) { tgIcoFrag(c, 3); } };
ITEMS.tangle_acorn = { name: 'Clockoak Acorn', desc: 'A ridged acorn with a tiny spiral on its cap. Fen says clockoaks grow fast as gossip, if you plant them in full sun and water them.', icon(c) { ell(c, 32, 38, 13, 15); fs(c, '#b0703a'); c.beginPath(); c.arc(32, 26, 15, Math.PI, 0); c.closePath(); fs(c, '#7a5232'); c.strokeStyle = '#d9a440'; c.lineWidth = 2; c.beginPath(); c.arc(32, 22, 5, 0, 5); c.stroke(); rr(c, 30, 6, 4, 8, 2); fs(c, '#5a3a22'); } };
ITEMS.tangle_bucket = { name: 'Wooden Bucket', desc: 'An empty wooden bucket. Every gardener’s best friend, after worms.', icon(c) { c.beginPath(); c.moveTo(16, 24); c.lineTo(48, 24); c.lineTo(44, 54); c.lineTo(20, 54); c.closePath(); fs(c, '#a0703a'); c.strokeStyle = '#3a3350'; c.lineWidth = 3; c.beginPath(); c.arc(32, 26, 16, Math.PI, 0); c.stroke(); for (const y of [32, 46]) { c.fillStyle = '#6a6a7a'; c.fillRect(18, y, 28, 3); } } };
ITEMS.tangle_water = { name: 'Bucket of Water', desc: 'A bucket of cold, clear well water. Try not to slosh.', icon(c) { ITEMS.tangle_bucket.icon(c); ell(c, 32, 25, 15, 4); fs(c, '#7fd6ff', 2); } };
ITEMS.tangle_gear = { name: 'Small Gear', desc: 'A small brass gear with twelve teeth. Mister Tock tossed it away from the Gearbridge.', icon(c) { tgIcoGear(c, false); } };
ITEMS.tangle_gear2 = { name: 'Another Small Gear', desc: 'The second gear Tock threw. It still has a bit of pigeon feather stuck in it.', icon(c) { tgIcoGear(c, false); } };
ITEMS.tangle_speech = { name: 'Mayor’s Speech', desc: 'Three pages of very fancy handwriting. The first line is “Citizens! Friends! People standing at the back!”', icon(c) { for (let i = 0; i < 3; i++) { c.save(); c.translate(32 + i * 3 - 3, 32 + i * 2 - 2); c.rotate(-0.1 + i * 0.1); rr(c, -14, -18, 28, 36, 2); fs(c, '#fdf3d8', 2); c.restore(); } c.fillStyle = '#3a3350'; for (let i = 0; i < 5; i++) c.fillRect(24, 24 + i * 5, 18 - (i % 2) * 5, 2); },
  read: { title: 'The Mayor’s Founding Day Speech', style: 'letter', text: 'Citizens! Friends! People standing at the back!\nToday we found a town of clockmakers. Today we lay the stone of a great bell tower, and seal the Founders’ Box for the folk of three hundred years hence.\nTo them we say: we hope you still have bread. And bells. And manners.\nAnd now, the Strongroom key, which I shall keep VERY safe. (Note to self: do not lose key.)' } };
ITEMS.tangle_key = { name: 'Founders’ Key', desc: 'The brand-new brass key to the Founders’ Strongroom, shiny enough to see your nose in. Master Hollis built the Strongroom with a Time-Lock.', icon(c) { tgIcoKey(c, false); } };
ITEMS.tangle_oldkey = { name: 'Ancient Founders’ Key', desc: 'The very same key, after waiting three hundred honest years in the Founders’ Box, from Founding Day to Today. It’s gone green and crusty. Perfect.', icon(c) { tgIcoKey(c, true); } };
ITEMS.tangle_charm = { name: 'Tilly’s Pendulum Bob', desc: 'A small brass pendulum bob with a star punched in it, from the very first clock Tilly ever built. It ticks faintly when you hold it still.', icon(c) { c.strokeStyle = '#7a4a2a'; c.lineWidth = 3; c.beginPath(); c.moveTo(32, 6); c.lineTo(32, 30); c.stroke(); circ(c, 32, 40, 13); fs(c, '#e0b04e'); c.fillStyle = '#7a4a2a'; star(c, 32, 40, 6, 2.5); c.fill(); } };
ITEMS.tangle_card = { name: 'Old Numbers Card', desc: 'A museum card that explains Babylonian numbers.', icon(c) { rr(c, 10, 14, 44, 36, 3); fs(c, '#f4e6c8'); c.fillStyle = '#5a3a22'; c.font = '800 14px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('▼ ◀', 32, 36); },
  read: { title: 'Museum of Time: Old Numbers', style: 'paper', text: 'Four thousand years ago, the Babylonians wrote numbers by pressing a stick into wet clay.\n*A tall wedge ▼ means 1.* *A sideways wedge ◀ means 10.* Count them up: ◀◀ ▼▼▼ is 23.\nThey counted in SIXTIES, not tens. That’s why an hour has 60 minutes, a minute has 60 seconds, and a circle has 360 degrees!\nOne idea about why: use your thumb to count the 12 finger-bones on one hand, and fold down a finger on the other hand for each dozen. Five fingers × 12 = 60.' },
  examine() { openNote(ITEMS.tangle_card.read); } };
ITEMS.tangle_rubbing = { name: 'Watchword Rubbing', desc: 'A charcoal rubbing of the Guild’s old watchword plaque. Three groups of wedges.', icon(c) { rr(c, 10, 12, 44, 40, 3); fs(c, '#e8e2d4'); c.fillStyle = '#2a2838'; c.font = '800 10px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('◀▼▼', 32, 26); c.fillText('◀◀▼▼▼▼', 32, 38); c.fillText('▼▼▼▼▼▼▼', 32, 50); },
  read: null, examine() { tgShowRubbing(); } };
ITEMS.tangle_lunch = { name: 'Ned’s Lunchbox', desc: 'A dented tin lunchbox with NED painted on the lid. It has been waiting on the wrong side of the river for a week. It smells… brave.', icon(c) { rr(c, 12, 22, 40, 28, 4); fs(c, '#4a7bd8'); c.strokeStyle = '#3a3350'; c.lineWidth = 3; c.beginPath(); c.arc(32, 22, 8, Math.PI, 0); c.stroke(); c.fillStyle = '#fff'; c.font = '800 11px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('NED', 32, 40); } };
ITEMS.tangle_mouse = { name: 'Broken Clockwork Mouse', desc: 'A brass mouse with a wind-up key in its back and a sad, crooked whisker. It doesn’t tick. Maybe a clockmaker could fix it.', icon(c) { ell(c, 30, 40, 16, 10); fs(c, '#c9a24a'); circ(c, 44, 34, 6); fs(c, '#c9a24a'); circ(c, 46, 28, 4); fs(c, '#e8b860'); c.strokeStyle = '#7a4a2a'; c.lineWidth = 2; c.beginPath(); c.moveTo(14, 40); c.quadraticCurveTo(4, 34, 8, 26); c.stroke(); rr(c, 26, 22, 4, 8, 1); fs(c, '#a0703a'); } };
ITEMS.tangle_watch = { name: 'Broken Pocket Watch', desc: 'From Ottilie’s “Free: Too Broken Even For Me” bin. Its hands spin backwards when you blow on it.', icon(c) { circ(c, 32, 36, 16); fs(c, '#e0b04e'); circ(c, 32, 36, 12); fs(c, '#fff8ea', 2); c.strokeStyle = '#3a3350'; c.lineWidth = 2; c.beginPath(); c.moveTo(32, 36); c.lineTo(28, 28); c.moveTo(32, 36); c.lineTo(38, 38); c.stroke(); circ(c, 32, 17, 4); fs(c, '#e0b04e'); } };

// ---------- the power: Slow Tick ----------
POWERS.tangle_slow = { name: 'Slow Tick', island: 'tangle', color: '#9fd8ff', cooldown: 7,
  desc: 'Press Q to lengthen time’s pendulum: for 5 seconds, hazards, gears, moving platforms and enemies slow to a crawl. You stay quick.',
  icon(c) { c.save(); c.translate(32, 32); const g = c.createRadialGradient(0, 0, 4, 0, 0, 30); g.addColorStop(0, 'rgba(160,220,255,.8)'); g.addColorStop(1, 'rgba(160,220,255,0)'); c.fillStyle = g; c.fillRect(-32, -32, 64, 64); circ(c, 0, 0, 20); fs(c, '#dff4ff'); c.strokeStyle = '#3a5a8a'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 14, -1.2, 2.4); c.stroke(); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -11); c.moveTo(0, 0); c.lineTo(7, 4); c.stroke(); c.strokeStyle = '#e0b04e'; c.beginPath(); c.moveTo(0, -20); c.lineTo(-10, 26); c.stroke(); circ(c, -10, 26, 5); fs(c, '#e0b04e', 2); c.restore(); },
  use(handled) { slowTime(5, 0.3); sparkle(P.x, P.y - 60, '#bfe6ff', 14); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; particles.push({ x: P.x, y: P.y - 55, vx: Math.cos(a) * 220, vy: Math.sin(a) * 220, g: 0, life: 0.7, t: 0, col: '#bfe6ff', r: 3 }); } } };

// ---------- the pet: Minute, a clockwork mouse ----------
PETS.tangle_minute = { name: 'Minute', desc: 'A wind-up brass mouse Ottilie repaired. Ticks when happy. Always on time.', price: 0, where: 'Tanglewatch (bonus quest)', fly: false,
  lines: ['Tick!', 'Tick-tick-squeak!', '*winds itself up*', 'Squeak o’clock!', '*polishes whiskers*'],
  model3d(K) {
    const B = { col: '#d9a440', metal: 0.7, rough: 0.35 };
    const body = K.group({ x: 0, y: 0, z: 0, dynamic: true });
    K.sphere({ parent: body, ...B, x: 0, y: -10, r: 12, sx: 1.4, sy: 0.85 });
    K.sphere({ parent: body, ...B, x: 15, y: -14, r: 7, sx: 1.2 });
    for (const k of [-1, 1]) K.sphere({ parent: body, col: '#f0c870', metal: 0.6, rough: 0.3, x: 13, y: -22, z: k * 6, r: 4.5, sz: 0.4 });
    K.sphere({ parent: body, col: '#2a2030', x: 22, y: -15, r: 2.2 });
    const key = K.group({ parent: body, x: -2, y: -21, z: 0 });
    K.box({ parent: key, x: 0, y: 0, w: 3, h: 8, d: 3, col: '#a0703a', metal: 0.6 }); K.torus({ parent: key, x: 0, y: -10, r: 4, t: 1.6, col: '#a0703a', metal: 0.6, rz: 0 });
    const tail = K.rope({ parent: body, pts: [[-16, -8], [-26, -14], [-30, -6]], r: 1.4, col: '#a0703a' });
    return (t) => { key.rotation.y = t * 6; body.rotation.z = Math.sin(t * 14) * 0.03; };
  },
  draw(c, t) { ell(c, 0, -10, 16, 10); fs(c, '#d9a440'); circ(c, 14, -14, 7); fs(c, '#d9a440'); circ(c, 14, -22, 4); fs(c, '#f0c870', 1.5); } };

// ---------- badges ----------
BADGES.tangle_gardener = { name: '300-Year Gardener', desc: 'Planted an acorn on Founding Day and climbed the tree Today.' };
BADGES.tangle_paradox = { name: 'Paradox Pal', desc: 'Discovered who Tilly really is.' };
BADGES.tangle_hound = { name: 'Faster Than a Hound', desc: 'Escaped Ratchet in the Gearworks without being caught once.' };
BADGES.tangle_perfect = { name: 'Perfect Timing', desc: 'Outwitted Tock’s clockwork without getting hurt.' };
BADGES.tangle_keeper = { name: 'Keeper of the Hour', desc: 'Mended and rang the Time-Bell of Tanglewatch.' };
BADGES.tangle_sixty = { name: 'Sixty Hops', desc: 'Rang the Pocket Bell sixty times. The Babylonians would be proud.', secret: true };

// ---------- undelivered mail ----------
SAGA.tangle_file1 = { n: 16, island: 'tangle', title: 'Late Fee, Paid in Full', style: 'letter',
  text: 'Mr Tock,\nYour mother’s letter was returned to sender 109,500 times. We are waiving all postage owing on the condition that you stop sending our post office back to yesterday.\nEnclosed, one pear.\nJuni, Acting Postmaster' };
SAGA.tangle_file2 = { n: 17, island: 'tangle', title: 'A Page Torn From Tock’s Notebook', style: 'paper',
  text: 'Another birthday. The postman brought six bills, a beetle in a box, and nothing from Mum. Her last card said “at market, last minute before noon”. I went every day. For how many years? I forget.\nI could build a clock with nothing BUT last minutes. I could check them all.' };

// ---------- journal: goal, quests, bonus ----------
function tgGoal() {
  if (!F('tangle_hook')) return 'Look up at the Time-Bell tower!';
  if (!F('tangle_bell')) return 'Follow the clockmaker into her shop';
  if (!F('tangle_hopped')) return 'Ring the Pocket Bell (press T or tap Hop)';
  if (has('tangle_charm') && !F('tangle_twist')) return 'Show Tilly’s pendulum bob to Ottilie (Today)';
  const n = tgFrags();
  if (n < 4) {
    if (!F('tangle_twist') && n >= 2) return `Fragments ${n}/4. Help the apprentice on Founding Day`;
    if (F('tangle_vault_open') && !F('tangle_fd')) return 'Grab the fragment in the Strongroom!';
    return `Find the 4 Time-Bell fragments (${n}/4)`;
  }
  if (!F('tangle_twist')) return 'Help the apprentice on Founding Day';
  if (tgMailActive()) return tgPostGoal();
  if (!F('tangle_mendready') && F('tangle_post_choice')) return 'Ask Ottilie for the tower key in the Clock Shop.';
  if (!F('tangle_mendready')) return 'Bring all 4 fragments to Ottilie (shop, Today)';
  if (!F('tangle_boss_won')) return scene?.id === 'tangle_heart'
    ? (TG_BOSS.phase ? 'Use Slow Tick and reach the glowing levers.' : 'Use the echo dial near the tower entrance.')
    : 'Go inside the clock tower in Clocksquare, Today.';
  if (!F('tangle_mended')) return 'Climb to the belfry and mend the Time-Bell';
  if (!F('tangle_done')) return 'Celebrate in Clocksquare';
  return 'Tanglewatch is saved! Try the bonus quests';
}
function tgQuests() {
  const q = [{ name: 'Get the Pocket Bell', done: F('tangle_bell'), hint: 'The old clockmaker is waiting in her shop on Clocksquare.' }];
  if (!F('tangle_bell')) return q;
  const orch = F('tangle_fa') ? '' : F('tangle_tree') ? 'Hop to Today and climb the Great Clockoak up Lookout Bluff.' : F('tangle_planted') ? 'Your acorn’s in the ground. Bring water to that patch: fill the bucket at the well.' : has('tangle_acorn') ? 'Plant the acorn in the sunny plot on Founding Day, then water it.' : F('tangle_sundial') ? 'Ask Fen the gardener for an acorn.' : F('tangle_seen_bluff') ? 'Nothing grows on Lookout Bluff Today. On Founding Day, Fen the gardener’s sundial needs fixing: point its pointer NORTH.' : 'Orchard Hill is up the path from the Harbor Quay (left of Clocksquare).';
  q.push({ name: 'Fragment XII: Orchard Hill', done: F('tangle_fa'), hint: orch });
  const brid = F('tangle_fb') ? '' : F('tangle_bridge') ? 'The bridge you fixed still stands in the Clockwork Future. Check its gearhouse.' : (has('tangle_gear') && has('tangle_gear2')) ? 'Fix Ned’s gearbox (Today). Meshing gears turn opposite ways!' : F('tangle_jam_seen') ? 'Tock tossed two small gears: one into the Tick-Tock Lane fountain, one onto the quay crane (Today).' : 'Gearbridge Crossing is right of Tick-Tock Lane, which is right of Clocksquare.';
  q.push({ name: 'Fragment III: the Gearbridge', done: F('tangle_fb'), hint: brid });
  const guild = F('tangle_fc') ? '' : (has('tangle_rubbing') || F('tangle_rubbing_got')) ? 'Read the wedges (Old Numbers card from the Museum Today) and dial the watchword in the Guildhall on Founding Day.' : F('tangle_guard_met') ? 'The watchword was carved on a plaque built to last for centuries. Look for it in the Guildhall in the Clockwork Future.' : 'The Guildhall door is on Clocksquare. Visit it on Founding Day.';
  q.push({ name: 'Fragment VI: the Guild’s watchword', done: F('tangle_fc'), hint: guild });
  const vault = F('tangle_fd') ? '' : F('tangle_vault_open') ? 'Take the fragment from the Strongroom!' : has('tangle_oldkey') ? (hasPower('tangle_slow') ? 'Climb the Tockspire (Clockwork Future, across the river) to the Strongroom.' : 'The Tockspire’s gears spin too fast. You need a way to slow time. Help the apprentice on Founding Day.') : F('tangle_hidden') ? 'Your key is ageing in the Founders’ Box at the foot of the bell tower. Count the years: in which time has it waited exactly three hundred?' : has('tangle_key') ? 'The Time-Lock only opens for a key that has LIVED three hundred years. On Founding Day, something in Clocksquare is about to be sealed for exactly that long.' : has('tangle_speech') ? 'Give the Mayor her speech (Clocksquare, Founding Day).' : F('tangle_mayor_met') ? 'The Mayor lost her speech. The town crier in Tick-Tock Lane picked up some papers (Founding Day).' : 'Across the river, the Founders’ Strongroom has a Time-Lock. The Mayor on Founding Day has its key.';
  q.push({ name: 'Fragment IX: the Founders’ Strongroom', done: F('tangle_fd'), hint: vault });
  const til = F('tangle_twist') ? '' : has('tangle_charm') ? 'Show Tilly’s pendulum bob to Ottilie in her shop, Today.' : F('tangle_tilly_met') ? 'Help Tilly finish her first clock. Master Hollis’s chalkboard has the pendulum rule.' : 'Ottilie says: visit the clock workshop on Founding Day and meet the apprentice.';
  q.push({ name: 'Meet the apprentice on Founding Day', done: F('tangle_twist'), hint: til });
  if (F('tangle_twist') && (tgMailActive() || F('tangle_post_choice'))) q.push({ name: 'The dead-letter office', done: F('tangle_post_choice'), hint: tgPostGoal() });
  if (tgFrags() >= 4 || F('tangle_mendready')) q.push({ name: 'Mend the Time-Bell', done: F('tangle_mended'), hint: !F('tangle_twist') ? 'First, help the apprentice on Founding Day: you’ll need Slow Tick.' : !F('tangle_mendready') ? 'Bring all four fragments to Ottilie.' : !F('tangle_boss_won') ? 'In the tower, use the echo dial to keep a copy of yourself on each switch, or race Tock with Slow Tick (Q).' : 'Climb to the belfry and ring the bell.' });
  if (F('tangle_bridge') || F('tangle_lunch_got')) q.push({ name: 'Side quest: Ned’s lunch', done: F('tangle_lunch_done'), hint: has('tangle_lunch') ? 'Give Ned his lunchbox (Gearbridge, Today).' : 'Ned’s lunchbox has sat on the far bank all week. Find it (Today).' });
  if (F('tangle_juni_met')) q.push({ name: 'Side quest: Juni’s great idea', done: F('tangle_juni_done'), hint: 'Juni wants proof that time travel is real. Tell her something only a time traveler could know (try Nova, in the future).' });
  return q;
}
function tgBonus() {
  const sec = Object.keys(S.collected).filter((k) => k.startsWith('secret_tangle_')).length;
  return [
    { name: 'Gearworks Run time trial: escape Ratchet in under 16 seconds', done: F('tangle_trial'), hint: `Best: ${getF('tangle_best', 0) ? getF('tangle_best', 0).toFixed(1) + 's' : 'not yet'}. The Gearworks door is in the Tockspire Yard (Clockwork Future).` },
    { name: `Find all ${ISLANDS.tangle.secrets} secrets`, done: sec >= ISLANDS.tangle.secrets, hint: `${sec} found. Try rooftops, ship rigging, treetops and archive shelves, in every era.` },
    { name: 'Adopt Minute, the clockwork mouse', done: !!(S.pets && S.pets.includes('tangle_minute')), hint: has('tangle_mouse') ? 'Ask Ottilie to fix the mouse.' : 'Something small and brass is hiding in the Tockspire Yard in the future.' },
  ];
}

// ---------- talk helpers ----------
// tgMenu(name, [{ id, q, a: lines, when?: () => bool, once?: bool }], bye): a list of questions; asked ones are remembered
function tgMenu(name, qs, bye = 'Bye!') {
  const avail = qs.filter((x) => !x.when || x.when());
  const fresh = avail.filter((x) => !F('tgq_' + x.id));
  const list = (fresh.length ? fresh : avail).filter((x) => !(x.once && F('tgq_' + x.id)));
  const ch = list.slice(0, 4).map((x) => [x.q, [() => { S.flags['tgq_' + x.id] = true; }, ...(typeof x.a === 'function' ? x.a() : x.a), () => tgMenu(name, qs, bye)]]);
  ch.push([bye, []]);
  say([{ choices: ch }]);
}
function tgSecretToast() { const n = Object.keys(S.collected).filter((k) => k.startsWith('secret_tangle')).length; toast(`Secret found! ${n} of ${ISLANDS.tangle.secrets} on this island`); sfx('secret'); }
function tgActor(sid, name) { return (SCENES[sid].actors || []).find((a) => a.name === name); }
function tgFragPick(key, item, flag, x, y, cond, extra = {}) {
  const k = ['tangle_frag_a', 'tangle_frag_b', 'tangle_frag_c', 'tangle_frag_d'].indexOf(item);
  return { key, x, y, cond, model3d(K) { tgFrag3d(K, 0, 0, 0, 1); }, draw(c) { c.save(); c.scale(0.8, 0.8); c.translate(-32, -32); tgIcoFrag(c, k); c.restore(); }, ...extra,
    onGet() { give(item); setF(flag); sparkle(x, y, '#ffe6a0', 20); sfx('fanfare'); shake(3, 0.2); if (extra.after) extra.after(); else tgFragSay(); } };
}
function tgFragSay() {
  const n = tgFrags();
  const lines = [[null, `A Time-Bell fragment! (${n} of 4) It hums the same note as the cracked bell in the tower.`]];
  if (n === 4) lines.push(['me', 'That’s all four! Ottilie will know how to fix the bell.']);
  else if (n === 2 && !F('tangle_twist')) lines.push([null, 'The fragment hums a tune: tum-ti-TUM-tum. Ottilie said to meet the apprentice on Founding Day. Maybe now’s the time.']);
  say(lines);
}

// ============================================================
// 3D KIT for Tanglewatch: one set of builders, four palettes
// (sepia-gold past, pastel today, chrome-and-red future, and the bright future after the mend)
// ============================================================
const TGC = {
  past: { sky: ['#b8743a', '#e8b878', '#fbe6bc'], fog: ['#e6c48c', 1500, 7500], sun: ['#ffd49a', 2.7, [-0.6, 0.55, 0.55]], hemi: ['#ffe0b0', '#7a5a3a', 1.05], ground: '#a08a5a', env: 0.4, exposure: 1.0, bloom: [0.38, 0.6, 0.84],
    grade: { sat: 0.8, con: 1.07, vig: 0.45, warm: [1.12, 1.0, 0.84], cool: [1.02, 0.96, 0.88] },
    wall: ['#e2c99a', '#d6b884', '#ead7ae', '#cfae7a'], beam: '#5a3a22', roof: ['#8a4a2a', '#7a5a3a', '#9a5a32'], trim: '#f0dfbe', stone: '#b89e78', wood: '#8a5a32', woodDk: '#5a3a22', metal: '#c9a24a', accent: '#b0503a', glass: '#ffd890', glow: '#ffc870', cloth: ['#b0503a', '#c9a24a', '#6a7a4a', '#e2c99a'], leaf: '#7a8a3a', far: '#c8a878', mid: '#a88a62' },
  now: { sky: ['#5aaee8', '#b8e2f8', '#ffe8ee'], fog: ['#f2e4ee', 2000, 9500], sun: ['#fff0dc', 3.0, [-0.5, 0.8, 0.5]], hemi: ['#d8ecff', '#9a8a7a', 1.15], ground: '#9ab88a', env: 0.55, exposure: 1.04, bloom: [0.3, 0.55, 0.86],
    grade: { sat: 1.06, con: 1.02, vig: 0.28, warm: [1.04, 1.0, 0.98], cool: [0.96, 1.0, 1.05] },
    wall: ['#f6c8d0', '#bfe3f0', '#f8e6a8', '#c8e8c0', '#e0d0f4', '#ffd8b8'], beam: '#fffaf0', roof: ['#e8836a', '#5a8ad0', '#7ab87a', '#b07ad0'], trim: '#fffaf0', stone: '#d8ccc0', wood: '#c08658', woodDk: '#8a5a3a', metal: '#7a8aa0', accent: '#62c6c9', glass: '#a8d8f0', glow: '#ffe6a0', cloth: ['#ff8fb8', '#62c6c9', '#ffd25a', '#7dd87a'], leaf: '#5aa84a', far: '#a8c8e8', mid: '#c8b0c8' },
  future: { sky: ['#0c0810', '#3a0c18', '#902a28'], fog: ['#3a1620', 1100, 6800], sun: ['#ffb0a0', 2.0, [0.4, 0.7, 0.5]], hemi: ['#c0c8e8', '#3a2028', 1.2], ground: '#3a3440', env: 0.8, exposure: 1.12, bloom: [0.8, 0.55, 0.7],
    grade: { sat: 0.92, con: 1.12, vig: 0.48, warm: [1.06, 0.94, 0.94], cool: [0.9, 0.98, 1.1] },
    wall: ['#4a4e5e', '#3a3e4c', '#5a5e70', '#444452'], beam: '#22242e', roof: ['#2a2c38', '#22242e'], trim: '#9aa2b4', stone: '#5a5a66', wood: '#4a3a3a', woodDk: '#2a2026', metal: '#b8c0d0', accent: '#e8323a', glass: '#ff4a4a', glow: '#ff3a3a', cloth: ['#e8323a', '#2a2c38', '#9aa2b4'], leaf: '#4a5a4a', far: '#2a1a24', mid: '#3a2430' },
  bright: { sky: ['#1e8ad0', '#6cccf0', '#ffe6b8'], fog: ['#b8e4f0', 2600, 12000], sun: ['#fff2d0', 2.8, [-0.4, 0.85, 0.5]], hemi: ['#d0f4ff', '#7a9a70', 1.05], ground: '#8ac88a', env: 0.5, exposure: 0.98, bloom: [0.34, 0.55, 0.88],
    grade: { sat: 1.14, con: 1.03, vig: 0.24, warm: [1.03, 1.02, 0.97], cool: [0.95, 1.02, 1.04] },
    wall: ['#a8e6d4', '#b8d8ff', '#ffd8b0', '#cfeeaa'], beam: '#2aa890', roof: ['#2ab8a0', '#f0b83a', '#4a9ae0'], trim: '#fff8ec', stone: '#cfc4b0', wood: '#d8b890', woodDk: '#9a7a5a', metal: '#ffd25a', accent: '#3ac8b0', glass: '#a8fff0', glow: '#a8fff0', cloth: ['#3ac8b0', '#ffd25a', '#ff8fb8', '#7dd87a'], leaf: '#4ac06a', far: '#a8d8e8', mid: '#b8e8d8' },
};
function tgPalKey(e = tgView()) { return e === 'future' && tgBright() ? 'bright' : e; }
function tgPal(e) { return TGC[tgPalKey(e)]; }
function tgEnv(e, mod) { const p = tgPal(e); const o = { sky: p.sky, fog: p.fog, sun: p.sun, hemi: p.hemi, ground: p.ground, env: p.env, exposure: p.exposure, bloom: p.bloom, grade: p.grade }; return mod ? { ...o, ...mod(o, tgPalKey(e)) } : o; }

// ---------- scene factory ----------
// tgScene(id, def): def.sets = { past(K, pal), now(K, pal), future(K, pal) } (or def.set for one-era scenes).
// def.grounds3 = { past, now, future } ground styles. def.eraLock = 'future' | 'now' for places that exist in one time.
function tgScene(id, d) {
  const base = d.name; const sets = d.sets || {};
  const sc = { id, island: 'tangle', h: 540, grounds: [[0, d.w, 460]], ...d };
  delete sc.name; delete sc.music; delete sc.ground; delete sc.env3d;
  Object.defineProperty(sc, 'name', { enumerable: true, get() { return d.eraLock ? base : `${base} · ${tgEraName(tgEra())}`; } });
  Object.defineProperty(sc, 'music', { enumerable: true, get() { return d.song ? (typeof d.song === 'function' ? d.song() : d.song) : tgSong(tgEra()); } });
  Object.defineProperty(sc, 'ground', { enumerable: true, get() { const g = d.grounds3 || {}; return g[tgPalKey()] || g[tgView()] || d.ground || 'cobble'; } });
  Object.defineProperty(sc, 'env3d', { enumerable: true, get() { return tgEnv(d.eraLock || tgView(), d.envMod); } });
  sc.key3d = () => tgPalKey(d.eraLock || tgView()) + '|' + (d.key ? d.key() : '');
  sc.set3d = function (K) { const e = d.eraLock || tgView(), pal = tgPal(e); try { (sets[e] || d.set3dAll || (() => { })).call(this, K, pal, tgPalKey(e)); } catch (err) { console.error('tangle set3d', id, e, err); } };
  if (d.eraLock) sc.lockMsg = d.lockMsg;
  const upd = d.update;
  sc.update = function (dt) { if (upd) upd.call(this, dt); };
  const ent = d.onEnter;
  sc.onEnter = function () { if (d.eraLock && S.flags.tangle_era !== d.eraLock) S.flags.tangle_era = d.eraLock; if (ent) ent.call(this); };
  // simple 2D fallback for machines without WebGL
  if (!sc.bg) sc.bg = function (c) { const p = tgPal(d.eraLock || tgView()); c.fillStyle = vgrad(c, 0, H, p.sky); c.fillRect(0, 0, W, H); c.fillStyle = p.mid; for (let i = 0; i < 9; i++) { const x = ((i * 170 - cam.x * 0.3) % 1600 + 1600) % 1600 - 200; c.fillRect(x, 250 - (i % 3) * 40, 120, 300); } };
  if (!sc.back) sc.back = function (c) { const p = tgPal(d.eraLock || tgView()); for (let x = 60; x < this.w; x += 340) { c.fillStyle = p.wall[(x / 340 | 0) % p.wall.length]; c.fillRect(x, 200, 240, 260); c.fillStyle = p.roof[(x / 340 | 0) % p.roof.length]; c.beginPath(); c.moveTo(x - 10, 200); c.lineTo(x + 120, 120); c.lineTo(x + 250, 200); c.fill(); } };
  SCENES[id] = sc; return sc;
}

// ---------- small shared pieces ----------
const tgB = (p, o) => ({ col: p.metal, metal: 0.75, rough: 0.32, ...o });
function tgGearPts(r, teeth, dep = 0.2, hole = 0) {
  const pts = [], n = teeth * 4;
  for (let i = 0; i < n; i++) { const a = i / n * TAU, k = i % 4, rr_ = k === 1 || k === 2 ? r : r * (1 - dep); pts.push([Math.cos(a) * rr_, Math.sin(a) * rr_]); }
  return pts;
}
// a gear: x, y = centre. spin = radians/sec (0 = static). Returns the group.
function tgGear(K, o) {
  const g = K.group({ x: o.x, y: o.y, z: o.z || 0, dynamic: !!o.spin || !!o.dynamic, parent: o.parent });
  K.extrude({ parent: g, pts: tgGearPts(o.r, o.teeth || Math.max(8, Math.round(o.r / 7)), o.dep ?? 0.18), d: o.d || 14, col: o.col || '#c9a24a', metal: o.metal ?? 0.55, rough: o.rough ?? 0.55, cast: o.cast ?? true });   // (brushed, not polished: polished edges threw white slivers that bloomed)
  K.cyl({ parent: g, x: 0, y: (o.d || 14) * 0, r: o.r * 0.28, h: 3, col: o.hub || '#6a4a2a', metal: 0.6, rx: Math.PI / 2 }).position.set(0, 0, (o.d || 14) / 2 + (o.r > 30 ? 5.5 : 2));
  // (the spokes stand 4 proud of the gear face: 1 proud, the two surfaces flickered against each other as dashed hairlines)
  if (o.r > 30) for (let i = 0; i < 4; i++) { const sp = K.box({ parent: g, x: 0, y: 0, w: o.r * 1.4, h: o.r * 0.12, d: (o.d || 14) + 8, col: o.col || '#c9a24a', metal: Math.min(o.metal ?? 0.5, 0.5), rough: 0.7 }); sp.position.set(0, 0, 0); sp.rotation.z = i * Math.PI / 4; }
  if (o.spin) { const sp = o.spin; K.anim((t, dt) => { g.rotation.z += sp * dt * (o.slow === false ? 1 : worldTimeScale()); }); }
  return g;
}
// clock face picture (with real hands that turn)
function tgClock(K, o) {
  const r = o.r || 40, g = K.group({ x: o.x, y: o.y, z: o.z || 0, parent: o.parent });
  const fc = o.face || '#fff6e0', ink = o.ink || '#3a2a20';
  K.cyl({ parent: g, x: 0, y: 0, r: r + 6, h: 8, col: o.rim || '#c9a24a', metal: 0.7, rough: 0.35, rx: Math.PI / 2, seg: 32 }).position.set(0, 0, 0);
  K.picture({ parent: g, x: 0, y: 0, z: 4.5, w: r * 2, h: r * 2, res: o.res || 2, glow: o.glow || 0, alpha: true, key: 'tgclock|' + fc + ink + (o.roman ? 'R' : '') + (o.eye ? 'E' : ''), draw(c, w, h) {
    c.fillStyle = fc; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 1, 0, TAU); c.fill();
    c.fillStyle = ink; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `800 ${w * 0.13}px Sniglet, Nunito, sans-serif`;
    for (let i = 1; i <= 12; i++) { const a = i / 12 * TAU - Math.PI / 2; if (o.roman || i % 3 === 0) c.fillText(o.roman ? ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][i - 1] : String(i), w / 2 + Math.cos(a) * w * 0.36, h / 2 + Math.sin(a) * w * 0.36); else { c.beginPath(); c.arc(w / 2 + Math.cos(a) * w * 0.38, h / 2 + Math.sin(a) * w * 0.38, w * 0.02, 0, TAU); c.fill(); } }
    if (o.eye) { c.fillStyle = '#e8323a'; c.beginPath(); c.arc(w / 2, h / 2, w * 0.16, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(w / 2 - w * 0.04, h / 2 - w * 0.04, w * 0.04, 0, TAU); c.fill(); }
  } });
  const hands = K.group({ parent: g, x: 0, y: 0, z: 7, dynamic: true });
  const hh = K.box({ parent: hands, x: 0, y: 0, w: r * 0.09, h: r * 0.5, d: 2, col: ink, cast: false }); hh.position.set(0, r * 0.22, 0);
  const mh = K.group({ parent: hands, x: 0, y: 0 }); const m = K.box({ parent: mh, x: 0, y: 0, w: r * 0.06, h: r * 0.78, d: 2, col: ink, cast: false }); m.position.set(0, r * 0.36, 1);
  K.sphere({ parent: hands, x: 0, y: 0, z: 2, r: r * 0.07, col: o.rim || '#c9a24a', metal: 0.7 });
  const sp = o.speed ?? 0.02, ph = o.x * 0.01;
  K.anim((t) => { const k = o.stuck ? 0 : t * sp + ph; hh.parent && (hands.rotation.z = -(o.stuck ? 1.9 : k)); mh.rotation.z = -(o.stuck ? 3.2 : k * 12); });
  return g;
}
function tgSign(K, o) {
  const w = o.w || 150, h = o.h || 34;
  return K.picture({ parent: o.parent, x: o.x, y: o.y, z: o.z || 0, w, h, res: o.res || 3, glow: o.glow || 0, alpha: true, ry: o.ry, key: 'tgsign|' + o.text + w + h + (o.bg || '') + (o.fg || ''), draw(c, ww, hh) {
    rr(c, 1, 1, ww - 2, hh - 2, Math.min(8, hh / 3)); c.fillStyle = o.bg || '#3a2a20'; c.fill(); c.lineWidth = 2; c.strokeStyle = o.edge || '#c9a24a'; c.stroke();
    let fz = o.size || hh * 0.55; c.font = `800 ${fz}px Sniglet, Nunito, sans-serif`; const tw = c.measureText(o.text).width; if (tw > ww * 0.88) { fz *= ww * 0.88 / tw; c.font = `800 ${fz}px Sniglet, Nunito, sans-serif`; }
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = o.fg || '#ffe6a0'; c.fillText(o.text, ww / 2, hh / 2 + 1);
  } });
}
function tgBanner(K, x, y, z, p, kind) {
  // hanging cloth banner: era emblem
  const w = 46, h = 100;
  K.box({ x, y: y - h - 4, w: w + 12, h: 5, d: 5, z, col: p.woodDk, cast: false });
  return K.picture({ x, y: y - h / 2, z: z + 1, w, h, res: 2, key: 'tgban|' + kind, draw(c, ww, hh) {
    const col = { past: '#b0503a', now: '#62c6c9', future: '#b81e28', bright: '#3ac8b0' }[kind], ink = { past: '#f0d28a', now: '#fff', future: '#1a1018', bright: '#fff6c8' }[kind];
    c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.lineTo(ww, 0); c.lineTo(ww, hh); c.lineTo(ww / 2, hh - 14); c.lineTo(0, hh); c.closePath(); c.fill();
    c.strokeStyle = ink; c.lineWidth = 2.5; c.beginPath(); c.arc(ww / 2, hh * 0.4, ww * 0.3, 0, TAU); c.stroke();
    if (kind === 'future') { c.fillStyle = ink; c.beginPath(); c.arc(ww / 2, hh * 0.4, ww * 0.14, 0, TAU); c.fill(); c.fillStyle = '#ff5a5a'; c.beginPath(); c.arc(ww / 2, hh * 0.4, ww * 0.07, 0, TAU); c.fill(); }
    else { c.beginPath(); c.moveTo(ww / 2, hh * 0.4); c.lineTo(ww / 2, hh * 0.24); c.moveTo(ww / 2, hh * 0.4); c.lineTo(ww * 0.64, hh * 0.46); c.stroke(); }
  } });
}

// static bunting (merged by the baker; K.bunting's flutter keeps every pennant as its own draw call)
function tgBunting(K, o) {
  const n = o.n || 10, cols = o.cols || ['#e8524a', '#ffd25a', '#4fb06a', '#62c6c9', '#ff8fb8'], sag = o.sag ?? 40, P = (u) => [lerp(o.x1, o.x2, u), lerp(o.y1, o.y2, u) + Math.sin(u * Math.PI) * sag];
  const pts = []; for (let i = 0; i <= 12; i++) { const [x, y] = P(i / 12); pts.push([x, y, o.z || 0]); } K.rope({ pts, r: 1.2, col: '#5a4a3a', cast: false });
  for (let i = 0; i < n; i++) { const [x, y] = P((i + 0.5) / n); K.extrude({ pts: [[x - 10, y], [x + 10, y], [x, y + 24]], d: 2, z: o.z || 0, col: cols[i % cols.length], rough: 0.9, cast: false }); }
}
// static cloud (merged by the baker, unlike K.cloud which stays dynamic)
function tgCloud(K, o) { const s = o.s || 1, c = o.col || '#ffffff', sh = o.shade || '#dfe6f4'; for (let i = 0; i < 6; i++) K.sphere({ x: o.x + ((i - 2.5) * 34 + M3.hsh(i + o.x) * 10) * s, y: o.y - (Math.sin(i / 5 * Math.PI) * 34 + M3.hsh(i * 3 + o.x) * 16) * s, z: o.z + M3.hsh(i * 9) * 20 * s, r: (34 + Math.sin(i / 5 * Math.PI) * 22) * s, col: i % 3 ? c : sh, ico: 2, rough: 1, cast: false, recv: false }); }
// ---------- sky, far and mid layers ----------
function tgWorld(K, pal, kind, o = {}) {
  const x1 = (o.x1 ?? 0) - 1600, x2 = (o.x2 ?? 2400) + 1600, hz = o.hz ?? 470;
  K.sky(pal.sky);
  if (kind === 'future') {
    K.sun({ x: o.sunX ?? 300, y: 120, r: 55, col: '#ff6a5a', halo: '#ff3a3a' });
    for (let i = 0; i < 5; i++) tgCloud(K, { x: x1 + 600 + i * 900, y: -120 - (i % 2) * 140, z: -3200, s: 2.2, col: '#3a1c26', shade: '#24101a', drift: 12 });
    // the chrome city of Tock
    for (let i = 0; i < 26; i++) { const x = x1 + i * (x2 - x1) / 26 + M3.hsh(i * 3) * 60, h = 500 + M3.hsh(i * 7) * 900, w = 90 + M3.hsh(i) * 120; K.box({ x, y: hz + 40, z: -2600 - (i % 3) * 300, w, h, d: 120, col: i % 2 ? '#2a2a36' : '#34343f', metal: 0.6, rough: 0.4, cast: false }); if (i % 2 === 0) K.box({ x, y: hz + 40 - h * (0.3 + M3.hsh(i * 9) * 0.5), z: -2600 - (i % 3) * 300 + 62, w: w * 0.6, h: 10, d: 2, col: '#ff3a3a', glow: 2.2, cast: false }); if (i % 4 === 1) { K.cone({ x, y: hz + 40 - h, z: -2600 - (i % 3) * 300, r: w * 0.3, h: 160, col: '#4a4a58', metal: 0.7 }); K.sphere({ x, y: hz + 40 - h - 170, z: -2600 - (i % 3) * 300, r: 10, col: '#ff3a3a', glow: 3, cast: false }); } }
    K.hills({ x1, x2, y: hz + 60, z: -1700, h: 60, amp: 60, col: '#1e1418', seed: 4 });
    // Tock's airship, drifting
    const sh = K.group({ x: x1 + 1400, y: 60, z: -2000, dynamic: true });
    K.sphere({ parent: sh, x: 0, y: 0, r: 90, sx: 2.4, sy: 0.75, col: '#3a3a48', metal: 0.5, rough: 0.4 }); K.box({ parent: sh, x: 0, y: 70, w: 120, h: 40, d: 50, col: '#24242e', r: 6 }); K.box({ parent: sh, x: -60, y: 50, w: 140, h: 8, d: 2, z: 26, col: '#ff3a3a', glow: 2.5, cast: false });
    K.anim((t) => { sh.position.x = x1 + 1400 + ((t * 18) % 3000); });
    K.motes({ x1: o.x1 ?? 0, x2: o.x2 ?? 2400, y1: 60, y2: 480, z1: -400, z2: 120, n: 70, kind: 'rise', col: '#ff7a4a', size: 5, opacity: 0.8 });
    return;
  }
  if (kind === 'bright') {
    K.sun({ x: o.sunX ?? 760, y: 90, r: 60, col: '#fffbe8', halo: '#fff2b0' });
    for (let i = 0; i < 8; i++) tgCloud(K, { x: x1 + i * 700, y: -60 - (i % 3) * 90, z: -2800, s: 1.5, drift: 10 });
    for (let i = 0; i < 18; i++) { const x = x1 + i * (x2 - x1) / 18 + M3.hsh(i * 3) * 60, h = 320 + M3.hsh(i * 7) * 520, w = 90 + M3.hsh(i) * 90, z = -2600 - (i % 3) * 250; K.cyl({ x, y: hz + 40, z, r: w / 2, rt: w * 0.42, h, col: i % 2 ? '#cdeee4' : '#dff2f4', seg: 12 }); K.sphere({ x, y: hz + 40 - h, z, r: w * 0.48, sy: 0.6, col: i % 3 ? '#3ac8b0' : '#ffd25a', metal: 0.3 }); K.sphere({ x, y: hz + 40 - h - 10, z: z + 10, r: w * 0.3, col: '#4ac06a', ico: 1 }); }
    K.hills({ x1, x2, y: hz + 60, z: -1700, h: 80, amp: 70, col: '#7ac88a', seed: 2 });
    for (let i = 0; i < 4; i++) { const b = K.group({ x: x1 + 700 + i * 1100, y: -40 + (i % 2) * 80, z: -1900, dynamic: true }); K.sphere({ parent: b, x: 0, y: 0, r: 40, sy: 1.15, col: ['#ff8fb8', '#ffd25a', '#62c6c9', '#7dd87a'][i] }); K.box({ parent: b, x: 0, y: 70, w: 22, h: 16, d: 22, col: '#b08050' }); const y0 = b.position.y; K.anim((t) => { b.position.y = y0 + Math.sin(t * 0.6 + i) * 18; }); }
    K.motes({ x1: o.x1 ?? 0, x2: o.x2 ?? 2400, y1: 80, y2: 460, z1: -400, z2: 120, n: 50, kind: 'float', col: '#fff2a0', size: 7 });
    return;
  }
  if (kind === 'past') {
    K.sun({ x: o.sunX ?? 200, y: 150, r: 70, col: '#fff0c8', halo: '#ffc870' });
    for (let i = 0; i < 6; i++) tgCloud(K, { x: x1 + i * 900, y: -40 - (i % 3) * 90, z: -3000, s: 1.7, col: '#ffe8c8', shade: '#e8b888', drift: 6 });
    K.mountains({ x1, x2, y: hz + 80, z: -4800, n: 9, hMin: 500, hMax: 1100, col: '#c8a07a', snow: false, seed: 3 });
    K.hills({ x1, x2, y: hz + 60, z: -1900, h: 110, amp: 90, col: '#b0a060', seed: 6 });
    // a few timber cottages and a windmill far away
    for (let i = 0; i < 10; i++) { const x = x1 + 400 + i * (x2 - x1 - 800) / 10, z = -1500 - (i % 2) * 200; K.box({ x, y: hz + 30, z, w: 90, h: 70, d: 70, col: pal.wall[i % 4] }); K.roof({ x, y: hz - 40, z, w: 90, h: 50, d: 70, col: pal.roof[i % 3] }); }
    const wm = K.group({ x: (o.x2 ?? 2400) - 500, y: hz - 60, z: -1600 });
    K.cyl({ parent: wm, x: 0, y: 60, r: 40, rt: 26, h: 200, col: '#e2c99a' }); K.cone({ parent: wm, x: 0, y: -140, r: 34, h: 50, col: '#8a4a2a' });
    const sails = K.group({ parent: wm, x: 0, y: -110, z: 38, dynamic: true }); for (let i = 0; i < 4; i++) { const s = K.box({ parent: sails, x: 0, y: 0, w: 22, h: 150, d: 3, col: '#f0dfbe' }); s.geometry.translate(0, 75, 0); s.rotation.z = i * Math.PI / 2; }
    K.anim((t) => { sails.rotation.z = t * 0.5 * worldTimeScale(); });
    // birds
    const bd = K.group({ x: 0, y: 0, z: -900, dynamic: true }); for (let i = 0; i < 5; i++) K.box({ parent: bd, x: i * 40, y: 80 + (i % 2) * 20, w: 18, h: 3, d: 3, col: '#5a3a22', cast: false });
    K.anim((t) => { bd.position.x = (o.x1 ?? 0) + ((t * 40) % ((o.x2 ?? 2400) + 600)) - 300; });
    K.motes({ x1: o.x1 ?? 0, x2: o.x2 ?? 2400, y1: 100, y2: 460, z1: -300, z2: 120, n: 60, kind: 'float', col: '#ffe0a0', size: 5, opacity: 0.7 });
    return;
  }
  // today
  K.sun({ x: o.sunX ?? 760, y: 100, r: 55, col: '#fff8e8', halo: '#ffe8c0' });
  for (let i = 0; i < 7; i++) tgCloud(K, { x: x1 + i * 800, y: -70 - (i % 3) * 80, z: -2900, s: 1.6, drift: 9 });
  K.mountains({ x1, x2, y: hz + 80, z: -4800, n: 9, hMin: 600, hMax: 1200, col: '#a0b8d8', snow: true, seed: 3 });
  K.hills({ x1, x2, y: hz + 60, z: -1900, h: 110, amp: 90, col: '#8ac078', seed: 6 });
  for (let i = 0; i < 14; i++) { const x = x1 + 300 + i * (x2 - x1 - 600) / 14, z = -1500 - (i % 2) * 220, h = 90 + (i % 3) * 30; K.box({ x, y: hz + 30, z, w: 100, h, d: 70, col: pal.wall[i % 6] }); K.roof({ x, y: hz + 30 - h, z, w: 100, h: 46, d: 70, col: pal.roof[i % 4] }); }
  K.motes({ x1: o.x1 ?? 0, x2: o.x2 ?? 2400, y1: 100, y2: 460, z1: -300, z2: 120, n: 40, kind: 'float', col: '#ffffff', size: 5, opacity: 0.6 });
}

// ---------- buildings: one function, four looks ----------
// x = centre, w, h, z (centre depth), door: {x, col}|false, win: count per floor, floors, kind: era key
function tgBuilding(K, pal, kind, o) {
  const w = o.w || 260, h = o.h || 240, d = o.d || 150, z = o.z ?? -330, y = o.y ?? 460, wall = o.col || pal.wall[(o.i || 0) % pal.wall.length], roof = o.roof || pal.roof[(o.i || 0) % pal.roof.length];
  const g = K.group({ x: o.x, y, z });
  const fl = o.floors || (h > 200 ? 2 : 1), nw = o.win ?? Math.max(1, Math.round(w / 110));
  if (kind === 'future') {
    K.box({ parent: g, x: 0, y: 0, w, h, d, col: wall, tex: 'metal', tile: 96, metal: 0.2, rough: 0.55 });
    for (let k = 1; k < fl + 1; k++) K.box({ parent: g, x: 0, y: -h * k / (fl + 1) + 10, w: w + 6, h: 6, d: d + 6, col: '#22242e', metal: 0.5 });
    for (let f = 0; f < fl; f++) for (let i = 0; i < nw; i++) { const wx = -w / 2 + (i + 0.5) * w / nw, wy = -h * (f + 0.6) / (fl + 0.2); K.box({ parent: g, x: wx, y: wy + 14, w: Math.min(70, w / nw - 30), h: 14, d: 4, z: d / 2 + 1, col: (i + f) % 3 ? '#ff3a3a' : '#ffb070', glow: (i + f) % 3 ? 2.0 : 1.4, cast: false }); }
    K.box({ parent: g, x: 0, y: -h, w: w + 20, h: 16, d: d + 20, col: '#22242e', metal: 0.6 });
    for (const k of [-1, 1]) K.cyl({ parent: g, x: k * (w / 2 - 14), y: 0, r: 7, h: h + 30, col: '#8a92a4', metal: 0.8, rough: 0.3, z: d / 2 + 8 });
    if (o.fan !== false) { const fan = K.group({ parent: g, x: w * 0.25, y: -h - 30, z: 0, dynamic: true }); K.cyl({ parent: g, x: w * 0.25, y: -h, r: 26, h: 20, col: '#3a3a48', metal: 0.6 }); for (let i = 0; i < 3; i++) { const b = K.box({ parent: fan, x: 0, y: 0, w: 46, h: 4, d: 10, col: '#9aa2b4', metal: 0.7 }); b.rotation.y = i * Math.PI / 3; } K.anim((t, dt) => { fan.rotation.y += dt * 8 * worldTimeScale(); }); }
    if (o.door !== false) { const dx = o.door && o.door.x || 0; K.box({ parent: g, x: dx, y: 0, w: 70, h: 110, d: 8, z: d / 2 + 2, col: '#1a1a22', metal: 0.5 }); K.box({ parent: g, x: dx, y: -112, w: 80, h: 6, d: 10, z: d / 2 + 4, col: '#ff3a3a', glow: 2.4, cast: false }); }
    return g;
  }
  if (kind === 'bright') {
    K.box({ parent: g, x: 0, y: 0, w, h, d, col: wall, r: 10 });
    for (let f = 0; f < fl; f++) for (let i = 0; i < nw; i++) { const wx = -w / 2 + (i + 0.5) * w / nw, wy = -h * (f + 0.55) / (fl + 0.2); K.cyl({ parent: g, x: wx, y: wy - 20, r: 20, h: 6, col: '#a8fff0', glow: 0.7, rx: Math.PI / 2, cast: false }).position.set(wx, -(wy - 20), d / 2 + 2); K.torus({ parent: g, x: wx, y: wy - 20, z: d / 2 + 3, r: 21, t: 3, col: '#ffd25a', metal: 0.6 }); }
    K.sphere({ parent: g, x: 0, y: -h, r: Math.min(w, d) * 0.48, sy: 0.45, col: roof, metal: 0.3, rough: 0.4 });
    for (let i = 0; i < 4; i++) K.bush({ parent: g, x: -w / 2 + 30 + i * (w - 60) / 3, y: -h - 6, z: d / 2 - 16, s: 0.7, col: '#4ac06a', flowers: ['#ff8fb8', '#ffd25a'][i % 2] });
    if (o.door !== false) { const dx = o.door && o.door.x || 0; K.box({ parent: g, x: dx, y: 0, w: 64, h: 104, d: 8, z: d / 2 + 2, col: '#3ac8b0', r: 6 }); K.torus({ parent: g, x: dx, y: -70, z: d / 2 + 5, r: 32, t: 4, col: '#ffd25a', metal: 0.6, arc: Math.PI }); }
    return g;
  }
  if (kind === 'past') {
    // timber-framed: plaster, dark beams, small leaded windows, steep roof, jettied upper floor
    K.box({ parent: g, x: 0, y: 0, w, h: h * 0.52, d, col: wall, tex: 'plain', tile: 90 });
    K.box({ parent: g, x: 0, y: -h * 0.52, w: w + 20, h: h * 0.48, d: d + 16, z: 8, col: pal.wall[((o.i || 0) + 1) % 4], tex: 'plain', tile: 90 });
    K.box({ parent: g, x: 0, y: 0, w: w + 4, h: 18, d: d + 4, col: pal.stone, tex: 'stone', tile: 50 });
    for (const yy of [-h * 0.52, -h * 0.52 - 4, -h]) K.box({ parent: g, x: 0, y: yy, w: w + 24, h: 9, d: d + 20, z: 8, col: pal.beam, tex: 'planks', tile: 60 });
    for (let i = 0; i <= Math.round(w / 60); i++) { const bx = -w / 2 + i * w / Math.round(w / 60); K.box({ parent: g, x: bx, y: 0, w: 8, h: h * 0.52, d: 4, z: d / 2 + 1, col: pal.beam }); K.box({ parent: g, x: bx * (w + 20) / w, y: -h * 0.52, w: 8, h: h * 0.48, d: 4, z: d / 2 + 17, col: pal.beam }); if (i < Math.round(w / 60)) { const bb = K.box({ parent: g, x: bx + w / Math.round(w / 60) / 2, y: -h * 0.52 - 6, w: 6, h: h * 0.44, d: 3, z: d / 2 + 17, col: pal.beam }); bb.rotation.z = (i % 2 ? 0.55 : -0.55); } }
    K.roof({ parent: g, x: 0, y: -h, w: w + 20, h: Math.min(150, w * 0.55), d: d + 20, col: roof, tex: 'shingle', tile: 50 });
    for (let i = 0; i < nw; i++) { const wx = -w / 2 + (i + 0.5) * w / nw; K.window({ parent: g, x: wx, y: -h * 0.74 + 30, z: d / 2 + 14, w: 34, h: 40, lit: o.lit ?? (i % 2 === 0), frame: pal.beam, glass: '#e8c070', glow: 1.0 }); }
    if (o.chimney !== false) { K.box({ parent: g, x: w * 0.3, y: -h - 40, w: 28, h: 90, d: 28, col: pal.stone, tex: 'brick', tile: 40 }); K.motes({ x1: o.x + w * 0.3 - 10, x2: o.x + w * 0.3 + 10, y1: y - h - 260, y2: y - h - 140, z1: z - 10, z2: z + 10, n: 12, kind: 'rise', col: '#e8d8c0', size: 16, opacity: 0.35, add: false }); }
    if (o.door !== false) { const dx = o.door && o.door.x || 0; K.box({ parent: g, x: dx, y: 0, w: 62, h: 100, d: 8, z: d / 2 + 2, col: (o.door && o.door.col) || pal.wood, tex: 'planks', tile: 40, r: 2 }); K.box({ parent: g, x: dx, y: -100, w: 74, h: 10, d: 12, z: d / 2 + 4, col: pal.beam }); K.sphere({ parent: g, x: dx + 20, y: -50, z: d / 2 + 8, r: 3.5, col: pal.metal, metal: 0.7 }); }
    return g;
  }
  // today: pastel townhouse, white trim, shutters, flower boxes, striped awning
  K.box({ parent: g, x: 0, y: 0, w, h, d, col: wall, tex: 'plain', tile: 100 });
  K.box({ parent: g, x: 0, y: 0, w: w + 6, h: 14, d: d + 6, col: pal.stone, tex: 'stone', tile: 50 });
  K.box({ parent: g, x: 0, y: -h + 8, w: w + 14, h: 14, d: d + 14, col: pal.trim });
  for (let k = 1; k < fl; k++) K.box({ parent: g, x: 0, y: -h * k / fl, w: w + 6, h: 6, d: d + 6, col: pal.trim });
  for (const k of [-1, 1]) K.box({ parent: g, x: k * (w / 2 - 6), y: 0, w: 12, h, d: d + 6, col: pal.trim });
  K.roof({ parent: g, x: 0, y: -h, w: w + 6, h: Math.min(120, w * 0.42), d, col: roof, tex: 'shingle', tile: 50 });
  const ddx = o.door && o.door.x || 0; for (let f = 0; f < fl; f++) for (let i = 0; i < nw; i++) { const wx = -w / 2 + (i + 0.5) * w / nw; if (f === 0 && o.door !== false && (Math.abs(wx - ddx) < 70 || o.awning)) continue; K.window({ parent: g, x: wx, y: -h * (f + 0.5) / fl + 30, z: d / 2 + 2, w: 40, h: 52, lit: (i + f) % 3 === 0, frame: pal.trim, shutters: pal.roof[(i + f + (o.i || 0)) % 4], box: f > 0 && i % 2 === 0, glass: '#bfe2f4', glow: 1.0 }); }
  if (o.awning) { const aw = K.picture({ parent: g, x: 0, y: -h / fl + 20, z: d / 2 + 34, w: w - 30, h: 70, rx: -1.0, res: 1, key: 'tgawn' + o.awning + (w - 30), draw(c, ww, hh) { for (let i = 0; i < 10; i++) { c.fillStyle = i % 2 ? '#fffaf0' : o.awning; c.fillRect(i * ww / 10, 0, ww / 10 + 1, hh); } } }); }
  if (o.door !== false) { const dx = o.door && o.door.x || 0; K.box({ parent: g, x: dx, y: 0, w: 74, h: 112, d: 8, z: d / 2 + 1, col: pal.trim }); K.box({ parent: g, x: dx, y: 0, w: 60, h: 104, d: 10, z: d / 2 + 2, col: (o.door && o.door.col) || pal.roof[((o.i || 0) + 2) % 4], tex: 'planks', tile: 40, r: 3 }); K.sphere({ parent: g, x: dx + 18, y: -52, z: d / 2 + 9, r: 4, col: '#e0b04e', metal: 0.8 }); }
  return g;
}

// lamps: past lantern post, today iron lamp, future red pylon, bright crystal lamp
function tgLamp(K, pal, kind, x, z, light = false, y = 460) {
  if (kind === 'future') { K.box({ x, y, z, w: 14, h: 170, d: 14, col: '#3a3a48', metal: 0.6 }); K.box({ x, y: y - 170, z, w: 40, h: 12, d: 18, col: '#ff3a3a', glow: 2.6, cast: false }); K.glow({ x, y: y - 176, z: z + 10, r: 50, col: '#ff4a4a', opacity: 0.5 }); if (light) K.light({ x, y: y - 160, z: z + 40, col: '#ff5040', int: 1.6, dist: 380 }); return; }
  if (kind === 'bright') { K.cyl({ x, y, z, r: 5, h: 150, col: '#ffd25a', metal: 0.6 }); K.sphere({ x, y: y - 166, z, r: 16, col: '#a8fff0', glow: 2.2, cast: false }); K.glow({ x, y: y - 166, z: z + 10, r: 50, col: '#a8fff0', opacity: 0.5 }); if (light) K.light({ x, y: y - 160, z: z + 40, col: '#c8fff0', int: 1.3, dist: 360 }); return; }
  if (kind === 'past') { K.box({ x, y, z, w: 12, h: 140, d: 12, col: pal.woodDk, tex: 'planks' }); K.box({ x: x + 16, y: y - 136, z, w: 40, h: 6, d: 8, col: pal.woodDk }); K.box({ x: x + 30, y: y - 104, z, w: 18, h: 26, d: 18, col: '#ffc860', glow: 2.0, cast: false }); K.cone({ x: x + 30, y: y - 130, z, r: 14, h: 10, seg: 4, col: pal.woodDk }); K.glow({ x: x + 30, y: y - 118, z: z + 10, r: 40, col: '#ffc860', opacity: 0.5 }); if (light) K.light({ x: x + 30, y: y - 110, z: z + 40, col: '#ffb860', int: 1.4, dist: 340, flicker: true }); return; }
  K.lamp({ x, y, z, h: 160, col: '#2a3a4a', light });
}

// ---------- the Time-Bell tower ----------
function tgTower(K, pal, kind, x, z, o = {}) {
  const g = K.group({ x, y: 460, z }); const w = 230, top = o.top || 260;
  const stone = kind === 'future' ? '#4a4c58' : kind === 'bright' ? '#e6dcc8' : kind === 'past' ? '#c8b088' : '#e8dccc';
  K.box({ parent: g, x: 0, y: 0, w: w + 40, h: 60, d: w + 40, col: pal.stone, tex: 'stone', tile: 60 });
  if (kind === 'past') {
    // Founding Day: only the first floors are built; scaffolding everywhere
    K.box({ parent: g, x: 0, y: -60, w, h: 240, d: w, col: stone, tex: 'brick', tile: 70 });
    for (let i = 0; i < 7; i++) K.box({ parent: g, x: -w / 2 + 20 + i * 32, y: -300 - (i % 3) * 22, w: 26, h: 22 + (i % 3) * 22, d: w * 0.9, col: stone, tex: 'brick', tile: 60 });
    for (const sx of [-w / 2 - 30, w / 2 + 30]) { for (let yy = 0; yy < 420; yy += 110) K.box({ parent: g, x: sx, y: -yy - 100, w: 70, h: 6, d: w + 60, col: pal.wood, tex: 'planks' }); for (const sz of [-w / 2 - 20, w / 2 + 20]) K.cyl({ parent: g, x: sx, y: 0, z: sz, r: 5, h: 440, col: pal.woodDk, tex: 'bark' }); }
    K.box({ parent: g, x: 0, y: -330, w: 18, h: 240, d: 18, z: w / 2 + 40, col: pal.woodDk });
    const crane = K.group({ parent: g, x: 0, y: -560, z: w / 2 + 40, dynamic: true }); K.box({ parent: crane, x: 60, y: 0, w: 160, h: 10, d: 10, col: pal.woodDk }); K.rope({ parent: crane, pts: [[130, 0], [130, 80]], r: 1.5 }); K.box({ parent: crane, x: 130, y: 110, w: 40, h: 30, d: 30, col: pal.stone, tex: 'stone', tile: 30 });
    K.anim((t) => { crane.rotation.y = Math.sin(t * 0.3) * 0.5; });
    // the Time-Bell itself waits on a cart, freshly cast
    // (on a low cart beside the tower, behind the walking line: it used to hang in the air right on it, and everyone
    // on the way to the tower door walked through the bell)
    K.box({ parent: g, x: 240, y: -24, w: 150, h: 14, d: 120, z: 60, col: pal.wood, tex: 'planks', tile: 40, r: 2 });
    for (const wx of [190, 290]) for (const wz of [0, 120]) K.torus({ parent: g, x: wx, y: -20, z: wz, r: 17, t: 4, col: pal.woodDk });
    tgBell3d(K, { parent: g, x: 240, y: -43, z: 60, s: 0.9, col: '#d9a440' });
    return g;
  }
  K.box({ parent: g, x: 0, y: -60, w, h: top, d: w, col: stone, tex: kind === 'future' ? 'metal' : 'brick', tile: 80, metal: kind === 'future' ? 0.4 : 0 });
  for (const k of [-1, 1]) K.box({ parent: g, x: k * (w / 2 + 6), y: -60, w: 22, h: top, d: w + 12, col: kind === 'future' ? '#2a2c38' : pal.trim, tex: kind === 'future' ? 'metal' : 'stone', tile: 60, metal: kind === 'future' ? 0.6 : 0 });
  for (const yy of [-60 - top * 0.12, -60 - top * 0.86]) K.box({ parent: g, x: 0, y: yy, w: w + 30, h: 14, d: w + 30, col: kind === 'future' ? '#ff3a3a' : pal.trim, glow: kind === 'future' ? 1.6 : 0 });
  // the great clock face
  tgClock(K, { parent: g, x: 0, y: -60 - top * 0.5, z: w / 2 + 4, r: 70, roman: true, face: kind === 'future' ? '#1a1a22' : kind === 'bright' ? '#fffbe8' : '#fff6e0', ink: kind === 'future' ? '#ff4a4a' : '#3a2a20', rim: kind === 'future' ? '#9aa2b4' : '#d9a440', eye: kind === 'future', stuck: kind === 'now' && !F('tangle_mended'), glow: kind === 'future' ? 0.8 : 0.15, speed: 0.05 });
  // the open belfry with the bell
  const by = -60 - top;
  K.box({ parent: g, x: 0, y: by, w: w + 30, h: 16, d: w + 30, col: pal.trim });
  for (const px of [-w / 2 + 8, w / 2 - 8]) for (const pz of [-w / 2 + 8, w / 2 - 8]) K.box({ parent: g, x: px, y: by - 16, w: 22, h: 150, d: 22, z: pz, col: stone, tex: 'stone', tile: 50 });
  K.box({ parent: g, x: 0, y: by - 166, w: w + 30, h: 22, d: w + 30, col: pal.trim });
  if (kind === 'future') { K.cone({ parent: g, x: 0, y: by - 188, r: w * 0.78, h: 260, seg: 4, col: '#2a2c38', metal: 0.6, rough: 0.35, ry: Math.PI / 4 }); K.sphere({ parent: g, x: 0, y: by - 460, r: 14, col: '#ff3a3a', glow: 3, cast: false }); K.glow({ parent: g, x: 0, y: by - 460, z: 10, r: 60, col: '#ff3a3a', opacity: 0.6, pulse: 2 }); }
  else if (kind === 'bright') { K.sphere({ parent: g, x: 0, y: by - 190, r: w * 0.56, sy: 0.7, col: '#3ac8b0', metal: 0.3 }); K.sphere({ parent: g, x: 0, y: by - 290, r: 14, col: '#ffd25a', metal: 0.8 }); for (let i = 0; i < 6; i++) K.bush({ parent: g, x: -w / 2 + i * w / 5, y: by - 4, z: w / 2 + 10, s: 0.6, col: '#4ac06a', flowers: '#ff8fb8' }); }
  else K.cone({ parent: g, x: 0, y: by - 188, r: w * 0.76, h: 240, seg: 4, col: pal.roof[1], tex: 'shingle', tile: 50, ry: Math.PI / 4 });
  K.box({ parent: g, x: 0, y: by - 140, w: 12, h: 12, d: 12, col: pal.woodDk });
  tgBell3d(K, { parent: g, x: 0, y: by - 26, z: 0, s: 1.05, cracked: !F('tangle_mended') && F('tangle_cracked'), col: kind === 'future' ? '#8a8a96' : '#d9a440', glow: tgBright() && kind !== 'future' ? 0.3 : 0 });
  // the balcony where Tock stood
  K.box({ parent: g, x: 0, y: by + 8, w: w + 70, h: 10, d: 60, z: w / 2 + 30, col: pal.trim });
  for (let i = 0; i <= 10; i++) K.box({ parent: g, x: -w / 2 - 30 + i * (w + 60) / 10, y: by, w: 4, h: 34, d: 4, z: w / 2 + 56, col: kind === 'future' ? '#9aa2b4' : pal.woodDk });
  if (kind === 'future') { tgBanner(K, x - 80, 460 - 140, z + w / 2 + 6, pal, 'future'); tgBanner(K, x + 80, 460 - 140, z + w / 2 + 6, pal, 'future'); }
  if (kind === 'now') { tgBunting(K, { x1: x - 600, y1: 460 - 330, x2: x - w / 2 - 20, y2: 460 - 380, z: z + w / 2 + 20, n: 7 }); tgBunting(K, { x1: x + w / 2 + 20, y1: 460 - 380, x2: x + 600, y2: 460 - 330, z: z + w / 2 + 20, n: 7 }); }
  return g;
}
function tgBell3d(K, o) {
  const s = o.s || 1, g = K.group({ x: o.x, y: o.y, z: o.z || 0, s, parent: o.parent, dynamic: !!o.swing });
  K.lathe({ parent: g, pts: [[0, -112], [18, -112], [30, -104], [38, -80], [42, -40], [50, -14], [64, 0], [66, 6], [0, 6]], col: o.col || '#d9a440', metal: 0.85, rough: 0.28, glow: o.glow || 0, seg: 28 });
  K.torus({ parent: g, x: 0, y: -60, r: 41, t: 3, col: shade(o.col || '#d9a440', -0.15), metal: 0.85, rough: 0.3, rx: Math.PI / 2 });
  K.torus({ parent: g, x: 0, y: -14, r: 51, t: 3, col: shade(o.col || '#d9a440', -0.15), metal: 0.85, rough: 0.3, rx: Math.PI / 2 });
  K.box({ parent: g, x: 0, y: -112, w: 26, h: 16, d: 14, col: '#5a3a22' });
  if (o.cracked) { const c = K.extrude({ parent: g, pts: [[-6, -100], [4, -78], [-8, -60], [8, -36], [-4, -16], [6, 4], [2, 4], [-8, -16], [4, -36], [-12, -60], [0, -78], [-10, -100]], d: 4, col: '#1a1018' }); c.position.set(10, 0, 50); c.rotation.y = 0.25; for (let i = 0; i < 4; i++) { const hole = K.sphere({ parent: g, x: -30 + i * 22, y: -40 - (i % 2) * 30, z: 40 - Math.abs(i - 1.5) * 6, r: 9, sy: 0.6, sz: 0.3, col: '#1a1018' }); } }
  if (o.swing) { K.anim((t) => { g.rotation.z = Math.sin(t * 2.2) * o.swing; }); }
  return g;
}
function tgFrag3d(K, x, y, z, s = 1) {
  const g = K.group({ x, y, z, s, dynamic: true });
  const sh = K.extrude({ parent: g, pts: [[-16, -14], [12, -18], [18, 6], [2, 16], [-14, 8]], d: 6, col: '#e0b04e', metal: 0.85, rough: 0.25, glow: 0.25, emissive: '#ffb040' });
  K.glow({ parent: g, x: 0, y: 0, z: 4, r: 40, col: '#ffe6a0', opacity: 0.8, pulse: 3 });
  K.anim((t) => { sh.rotation.y = t * 2.2; });
  return g;
}

// ---------- ground clutter and foreground ----------
function tgClutter(K, pal, kind, x1, x2, o = {}) {
  const zb = o.z ?? -150, y = o.y ?? 460;
  for (let x = x1 + 60, i = 0; x < x2 - 40; x += 170 + M3.hsh(x) * 120, i++) {
    if (o.skip && o.skip.some(([a, b]) => x > a && x < b)) continue;
    const z = zb + M3.hsh(x * 3) * 80, k = i % 4;
    if (kind === 'past') { if (k === 0) K.barrel({ x, y, z, col: pal.wood }); else if (k === 1) K.crate({ x, y, z, w: 44, col: pal.wood }); else if (k === 2) { K.box({ x, y, z, w: 40, h: 26, d: 30, col: pal.woodDk }); for (let j = 0; j < 4; j++) K.sphere({ x: x - 12 + j * 8, y: y - 30, z, r: 7, col: ['#c0503a', '#d9a440', '#8a9a3a'][j % 3] }); } else K.bush({ x, y, z, s: 0.7, col: pal.leaf }); }
    else if (kind === 'future') { if (k === 0) { K.cyl({ x, y, z, r: 20, h: 60, col: '#3a3a48', metal: 0.6 }); K.box({ x, y: y - 40, z: z + 21, w: 20, h: 8, d: 2, col: '#ff3a3a', glow: 2, cast: false }); } else if (k === 1) K.box({ x, y, z, w: 60, h: 46, d: 40, col: '#2a2c38', metal: 0.5, r: 3 }); else if (k === 2) { K.cyl({ x, y: y + 140, z, r: 8, h: 300, col: '#6a7080', metal: 0.7, rz: Math.PI / 2 }); } else { K.box({ x, y, z, w: 30, h: 80, d: 30, col: '#4a4e5e', metal: 0.6 }); K.sphere({ x, y: y - 90, z, r: 9, col: '#ff3a3a', glow: 2.5, cast: false }); } }
    else if (kind === 'bright') { if (k === 0) K.bush({ x, y, z, s: 0.8, col: pal.leaf, flowers: '#ff8fb8' }); else if (k === 1) { K.cyl({ x, y, z, r: 22, rt: 26, h: 34, col: '#fff6e0' }); K.tree({ x, y: y - 34, z, s: 0.35, col: '#4ac06a' }); } else if (k === 2) { K.box({ x, y: y - 26, z, w: 90, h: 8, d: 28, col: '#ffd25a', r: 3 }); for (const k2 of [-1, 1]) K.box({ x: x + k2 * 36, y, z, w: 6, h: 26, d: 24, col: '#3ac8b0' }); } else K.bush({ x, y, z, s: 0.7, col: '#5ad07a', flowers: '#ffd25a' }); }
    else { if (k === 0) { K.box({ x, y: y - 26, z, w: 90, h: 8, d: 28, col: pal.wood, tex: 'planks', r: 2 }); for (const k2 of [-1, 1]) K.box({ x: x + k2 * 36, y, z, w: 6, h: 26, d: 24, col: '#3a4a5a', metal: 0.5 }); } else if (k === 1) { K.cyl({ x, y, z, r: 20, rt: 24, h: 34, col: '#e8836a', tex: 'brick', tile: 30 }); K.bush({ x, y: y - 30, z, s: 0.55, col: pal.leaf, flowers: pal.cloth[i % 4] }); } else if (k === 2) { K.cyl({ x, y, z, r: 14, h: 50, col: '#62c6c9' }); K.sphere({ x, y: y - 52, z, r: 14, sy: 0.5, col: '#62c6c9' }); } else K.bush({ x, y, z, s: 0.7, col: pal.leaf, flowers: '#ff8fb8' }); }
  }
}
function tgFore(K, pal, kind, x1, x2, y = 460) {
  for (let x = x1 + 80, i = 0; x < x2; x += 420 + M3.hsh(x) * 200, i++) {
    const z = 260 + (i % 2) * 40;
    if (kind === 'future') { K.cyl({ x, y: y + 60, z, r: 18, h: 120, col: '#2a2c38', metal: 0.6 }); K.box({ x, y: y - 50, z: z + 19, w: 22, h: 6, d: 2, col: '#ff3a3a', glow: 2, cast: false }); }
    else if (kind === 'past') { K.box({ x, y: y + 40, z, w: 14, h: 90, d: 14, col: pal.woodDk, tex: 'planks' }); K.rope({ pts: [[x, y - 40, z], [x + 140, y - 20, z], [x + 280, y - 40, z]], r: 2, col: '#c9a46a' }); }
    else if (kind === 'bright') K.bush({ x, y: y + 30, z, s: 1.0, col: '#4ac06a', flowers: '#ffd25a' });
    else { K.box({ x, y: y + 40, z, w: 12, h: 70, d: 12, col: '#2a3a4a', metal: 0.5 }); K.bush({ x: x + 60, y: y + 30, z, s: 0.9, col: pal.leaf, flowers: '#ff8fb8' }); }
  }
}

// ---------- creatures and machines ----------
// Tock's clock-face mask: a passive companion actor that rides on Tock's face
function tgMaskActor(tock) {
  return { name: 'tock_mask', passive: true, noCopy: true, x: tock.x, y: tock.y, get cond() { return tock.cond; },
    update(dt, a) { a.x = tock.x; a.y = tock.y; },
    model3d(K, a) {
      const g = K.group({ x: 0, y: -84, z: 34, dynamic: true, s: 1.25 });
      K.cyl({ parent: g, x: 0, y: 0, r: 17, h: 4, col: '#f4ecd8', rx: Math.PI / 2, seg: 24 }).position.set(0, 0, 0);
      K.torus({ parent: g, x: 0, y: 0, r: 17, t: 1.8, col: '#c9a24a', metal: 0.8, rough: 0.3 });
      const brows = []; for (const k of [-1, 1]) { const b = K.box({ parent: g, x: k * 7, y: -6, w: 8, h: 2, d: 2, z: 3, col: '#2a2030', cast: false }); brows.push(b); K.sphere({ parent: g, x: k * 6, y: -1, z: 3, r: 2, col: '#2a2030' }); }
      const hh = K.group({ parent: g, x: 0, y: 0, z: 3 }); const h1 = K.box({ parent: hh, x: 0, y: 0, w: 2, h: 10, d: 1.5, col: '#e8323a', cast: false }); h1.position.set(0, -2, 0);
      const mm = K.group({ parent: g, x: 0, y: 0, z: 3.4 }); const m1 = K.box({ parent: mm, x: 0, y: 0, w: 1.6, h: 14, d: 1.5, col: '#2a2030', cast: false }); m1.position.set(0, -6, 0);
      return (t, dt, a) => { const mood = (a.mood || 'smug'); hh.rotation.z = -t * 0.8; mm.rotation.z = -t * 9; brows[0].rotation.z = mood === 'angry' ? -0.4 : 0.25; brows[1].rotation.z = mood === 'angry' ? 0.4 : -0.25; g.rotation.y = (P.x < a.x ? -0.35 : 0.35); };
    } };
}
function tgTockPair(extra) {
  const t = { name: 'Mister Tock', x: 0, y: 460, look: TG_TOCK, voice: 0.7, cond: () => false, noCopy: true, ...extra };
  return [t, tgMaskActor(t)];
}
// Ratchet, Tock's clockwork hound
function tgHound3d(K, o = {}) {
  const B = { col: '#b8902a', metal: 0.8, rough: 0.3 }, D = { col: '#3a3440', metal: 0.6, rough: 0.4 };
  const g = K.group({ x: 0, y: 0, z: 0, dynamic: true, s: o.s || 1 });
  const body = K.group({ parent: g, x: 0, y: -56, z: 0 });
  K.box({ parent: body, ...B, x: 0, y: 22, w: 96, h: 44, d: 44, r: 14 });
  tgGear(K, { parent: body, x: -8, y: 0, z: 23, r: 18, teeth: 10, col: '#d9b04a', d: 4, spin: 3, slow: false });
  K.box({ parent: body, ...D, x: 0, y: -18, w: 70, h: 8, d: 30, r: 3 });
  const keyG = K.group({ parent: body, x: -10, y: -24, z: 0 }); K.box({ parent: keyG, ...B, x: 0, y: 0, w: 4, h: 14, d: 4 }); K.torus({ parent: keyG, ...B, x: 0, y: -18, r: 8, t: 2.4 });
  const head = K.group({ parent: body, x: 54, y: -14, z: 0 });
  K.box({ parent: head, ...B, x: 6, y: 18, w: 44, h: 34, d: 34, r: 10 }); K.box({ parent: head, ...D, x: 32, y: 14, w: 26, h: 18, d: 24, r: 6 });
  K.box({ parent: head, col: '#f4f4f8', metal: 0.5, x: 32, y: 22, w: 24, h: 4, d: 22, cast: false });
  for (const k of [-1, 1]) { K.sphere({ parent: head, x: 16, y: -2, z: k * 12, r: 5, col: '#ff3a3a', glow: 3, cast: false }); const ear = K.box({ parent: head, ...D, x: -6, y: -10, z: k * 12, w: 8, h: 22, d: 12, r: 2 }); ear.rotation.z = 0.4; }
  const legs = []; for (const [lx, lz] of [[-32, -16], [-32, 16], [32, -16], [32, 16]]) { const lg = K.group({ parent: body, x: lx, y: 22, z: lz }); K.box({ parent: lg, ...D, x: 0, y: 34, w: 12, h: 42, d: 12, r: 3 }); K.box({ parent: lg, ...B, x: 4, y: 38, w: 20, h: 8, d: 14, r: 3 }); legs.push(lg); }
  const tail = K.group({ parent: body, x: -50, y: 0, z: 0 }); tgGear(K, { parent: tail, x: -10, y: -14, r: 10, teeth: 8, col: '#d9b04a', d: 4 }); K.box({ parent: tail, ...D, x: -4, y: -4, w: 16, h: 4, d: 4 }).rotation.z = 0.6;
  return (t, dt, run) => { const k = run ? 16 : 3; legs.forEach((l, i) => { l.rotation.z = Math.sin(t * k + (i % 2) * Math.PI + (i > 1 ? 0.6 : 0)) * (run ? 0.7 : 0.08); }); body.position.y = 56 + (run ? Math.abs(Math.sin(t * k)) * 6 : Math.sin(t * 2) * 1.5); keyG.rotation.y = t * 5; tail.rotation.z = Math.sin(t * 9) * 0.5; head.rotation.z = run ? -0.1 : Math.sin(t * 1.3) * 0.08; g.rotation.y = 0; };
}
// a kind little robot / a guard robot
function tgRobot3d(K, o = {}) {
  const mt = o.guard ? { col: '#9aa2b4', metal: 0.8, rough: 0.3 } : { col: o.col || '#c9a24a', metal: 0.75, rough: 0.35 };
  const eye = o.guard ? '#ff3a3a' : '#7affe0';
  const g = K.group({ x: 0, y: 0, z: 0, dynamic: true, s: o.s || 1 });
  const body = K.group({ parent: g, x: 0, y: 0, z: 0 });
  if (o.guard) { for (const k of [-1, 1]) K.box({ parent: body, ...mt, x: k * 12, y: 0, w: 14, h: 50, d: 16, r: 3 }); K.box({ parent: body, col: '#2a2c38', metal: 0.5, x: 0, y: -48, w: 54, h: 60, d: 36, r: 8 }); K.box({ parent: body, col: '#ff3a3a', glow: 2, x: 0, y: -80, w: 30, h: 6, d: 2, z: 19, cast: false }); }
  else { K.cyl({ parent: body, col: '#3a3440', metal: 0.5, x: 0, y: 0, r: 16, h: 12 }); for (const k of [-1, 1]) K.cyl({ parent: body, col: '#3a3440', x: k * 12, y: 0, r: 9, h: 4, rx: Math.PI / 2 }).position.set(k * 12, 9, 0); K.cyl({ parent: body, ...mt, x: 0, y: -10, r: 20, rt: 17, h: 52 }); }
  const by = o.guard ? -108 : -62;
  tgClock(K, { parent: body, x: 0, y: by + 34, z: o.guard ? 19 : 17, r: 11, face: '#fff6e0', speed: 0.3 });
  const head = K.group({ parent: body, x: 0, y: by, z: 0 });
  K.sphere({ parent: head, ...mt, x: 0, y: -14, r: o.guard ? 20 : 18, sy: o.guard ? 0.8 : 1 });
  K.sphere({ parent: head, col: eye, glow: 2.6, x: 0, y: -14, z: 15, r: o.guard ? 6 : 7, cast: false });
  K.cyl({ parent: head, ...mt, x: 0, y: -30, r: 1.5, h: 16 }); K.sphere({ parent: head, col: eye, glow: 2, x: 0, y: -48, r: 3.5, cast: false });
  const arms = []; for (const k of [-1, 1]) { const a = K.group({ parent: body, x: k * (o.guard ? 32 : 22), y: by + 30, z: 0 }); K.box({ parent: a, ...mt, x: 0, y: 30, w: 6, h: 34, d: 6 }); K.sphere({ parent: a, col: '#3a3440', x: 0, y: 34, r: 6 }); arms.push(a); }
  return (t, dt, a) => { const mv = a && a.moving; arms[0].rotation.z = Math.sin(t * (mv ? 8 : 1.6)) * 0.25 + 0.15; arms[1].rotation.z = -Math.sin(t * (mv ? 8 : 1.6) + 1) * 0.25 - 0.15; head.rotation.y = Math.sin(t * 0.8) * 0.4; body.position.y = mv ? -Math.abs(Math.sin(t * 9)) * 2 : 0; g.scale.x = a && a.face < 0 ? -(o.s || 1) : (o.s || 1); };
}
// the horse cart from 300 years ago (opening hook)
function tgCart3d(K) {
  // (the cart rolls along the near edge of the square, in front of everyone: on the walking line it drove straight
  // through the player, who stands in its path)
  const g = K.group({ x: 0, y: 0, z: 82, dynamic: true });
  const W = { col: '#8a5a32', tex: 'planks', tile: 40 };
  K.box({ parent: g, ...W, x: -60, y: -40, w: 130, h: 40, d: 70, r: 3 }); K.box({ parent: g, col: '#e0c060', x: -60, y: -78, w: 110, h: 30, d: 60, r: 12, rough: 1 });
  const wheels = []; for (const wx of [-100, -20]) for (const wz of [-40, 40]) { const w = K.group({ parent: g, x: wx, y: -28, z: wz }); K.torus({ parent: w, x: 0, y: 0, r: 24, t: 3.5, col: '#5a3a22' }); for (let i = 0; i < 4; i++) { const s = K.box({ parent: w, x: 0, y: 0, w: 3, h: 46, d: 3, col: '#5a3a22' }); s.geometry.translate(0, 23, 0); s.rotation.z = i * Math.PI / 4; } wheels.push(w); }
  K.box({ parent: g, x: 30, y: -52, w: 80, h: 5, d: 5, z: -18, col: '#5a3a22' }); K.box({ parent: g, x: 30, y: -52, w: 80, h: 5, d: 5, z: 18, col: '#5a3a22' });
  const horse = K.group({ parent: g, x: 110, y: 0, z: 0 }); const HC = { col: '#7a4a2a', rough: 0.8 };
  K.sphere({ parent: horse, ...HC, x: 0, y: -80, r: 30, sx: 1.6, sy: 0.9, sz: 0.8 });
  const neck = K.group({ parent: horse, x: 36, y: -96 }); K.box({ parent: neck, ...HC, x: 6, y: 0, w: 24, h: 50, d: 22, r: 8 }).rotation.z = -0.5; K.box({ parent: neck, ...HC, x: 26, y: -28, w: 40, h: 22, d: 20, r: 8 }); K.box({ parent: neck, col: '#3a2418', x: 0, y: -14, w: 8, h: 40, d: 24, r: 3 }).rotation.z = -0.5; K.sphere({ parent: neck, col: '#1a1018', x: 30, y: -42, z: 9, r: 2.5 });
  const legs = []; for (const [lx, lz] of [[-28, -12], [-28, 12], [28, -12], [28, 12]]) { const l = K.group({ parent: horse, x: lx, y: -60, z: lz }); K.box({ parent: l, ...HC, x: 0, y: 54, w: 10, h: 60, d: 10 }); K.box({ parent: l, col: '#2a1a12', x: 0, y: 60, w: 12, h: 8, d: 12 }); /* the legs reach the hooves (they stopped 22 short) */ legs.push(l); }
  K.box({ parent: horse, col: '#3a2418', x: -50, y: -84, w: 30, h: 6, d: 6 }).rotation.z = 0.7;
  return (t, dt, a) => { const mv = a && a.moving; wheels.forEach((w) => { w.rotation.z -= (mv ? 8 : 0) * dt; }); legs.forEach((l, i) => { l.rotation.z = mv ? Math.sin(t * 12 + (i % 2) * Math.PI) * 0.5 : 0; }); horse.position.y = mv ? -Math.abs(Math.sin(t * 12)) * 4 : 0; };
}
// generic interior shell
function tgRoom(K, pal, kind, w, o = {}) {
  const zb = o.z ?? -250, y = 460;
  K.sky(kind === 'future' ? ['#120a10', '#2a1018'] : kind === 'bright' ? ['#bff0f0', '#fff8e0'] : kind === 'past' ? ['#3a2418', '#7a4a2a'] : ['#e8d0d8', '#fff0e0']);
  const wallCol = o.wall || (kind === 'future' ? '#3a3e4c' : kind === 'bright' ? '#eaf8f4' : kind === 'past' ? '#c8a070' : '#f0d8c8');
  K.box({ x: w / 2, y: y + 10, w: w + 200, h: 560, d: 30, z: zb, col: wallCol, tex: kind === 'future' ? 'metal' : kind === 'past' ? 'plain' : 'wallpaper', tile: 140, metal: kind === 'future' ? 0.3 : 0 });
  K.box({ x: w / 2, y, w: w + 200, h: 120, d: 36, z: zb + 4, col: kind === 'future' ? '#2a2c38' : kind === 'bright' ? '#3ac8b0' : pal.wood, tex: kind === 'future' ? 'metal' : 'planks', tile: 120, metal: kind === 'future' ? 0.5 : 0 });
  K.box({ x: w / 2, y: y - 120, w: w + 200, h: 8, d: 42, z: zb + 6, col: kind === 'future' ? '#ff3a3a' : pal.trim, glow: kind === 'future' ? 1.4 : 0 });
  for (let x = 0; x <= w; x += 240) { K.box({ x, y: 60, w: 30, h: 34, d: 400, z: zb + 180, col: kind === 'future' ? '#22242e' : pal.woodDk, tex: 'planks', tile: 80 }); }
  K.box({ x: w / 2, y: 30, w: w + 200, h: 30, d: 400, z: zb + 180, col: kind === 'future' ? '#1a1a22' : pal.woodDk });
  for (const sx of [-60, w + 60]) K.box({ x: sx, y: y + 10, w: 30, h: 560, d: 420, z: zb + 200, col: wallCol, tex: 'plain', tile: 140, ry: sx < 0 ? 0.35 : -0.35 });
  K.box({ x: w / 2, y: y + 1, w: Math.min(w * 0.6, 700), h: 2, d: 150, z: -40, col: kind === 'future' ? '#4a1018' : kind === 'bright' ? '#ffd25a' : kind === 'past' ? '#8a3a2a' : '#7a5ac8', tex: 'carpet', tile: 200, cast: false });
}

// ============================================================
// SCENES (1): Clocksquare, the clock shop, the quay, Orchard Hill, Tick-Tock Lane, the Gearbridge
// ============================================================
const tgCoin = (key, x, y, cond) => ({ key: 'tangle_c_' + key, coin: 5, x, y, cond });
// (the era is looked up when the prompt is drawn. It used to be read once, when this file loaded, so every door said
  // Today's name in all three times. In the bright future the old names are back, like the signs.)
const tgDoorHint = (m) => ({ get hint() { const e = tgEra(); return (e === 'future' && tgBright() ? m.now : m[e]) || m.now; } });
const tgHinted = (a, m) => Object.defineProperty(a, 'hint', Object.getOwnPropertyDescriptor(tgDoorHint(m), 'hint'));

// ---------- CLOCKSQUARE (the hub) ----------
const [TG_TOCK_SQ, TG_MASK_SQ] = tgTockPair({ x: 1300, y: 138, cond: () => TG.tockAt === 'tangle_square', fixedFace: false });
tgScene('tangle_square', {
  name: 'Clocksquare', w: 2600, grounds3: { past: 'cobble', now: 'tile', future: 'metal', bright: 'tile' },
  exits: { left: { to: 'tangle_quay', spawn: { x: 1700, y: 460 }, cond: () => F('tangle_bell'), msg: 'Ottilie is waving at you from the clock shop!' }, right: { to: 'tangle_market', spawn: { x: 150, y: 460 }, cond: () => F('tangle_bell'), msg: 'Ottilie is waving at you from the clock shop!' } },
  key: () => [F('tangle_cracked'), F('tangle_mended')].map(Number).join(''),
  plats: [
    { x: 960, y: 360, w: 120, s: 'wood', cond: tgPast }, { x: 1080, y: 255, w: 110, s: 'wood', cond: tgPast }, { x: 1180, y: 160, w: 240, s: 'wood', cond: tgPast },
    { x: 260, y: 350, w: 150, s: 'awning', cond: tgNow, model3d: tgCanopy }, { x: 2300, y: 350, w: 150, s: 'awning', cond: tgNow, model3d: tgCanopy },
    { x: 1700, y: 360, w: 120, s: 'metal', cond: () => tgFut() }, { x: 1830, y: 260, w: 110, s: 'metal', cond: () => tgFut() },
  ],
  pickups: [
    { key: 'secret_tangle_scaffold', secret: true, x: 1300, y: 112, cond: tgPast, draw(c) { tgIcoSecret(c, '#c9a24a'); }, onGet() { tgLater(() => say([[null, 'A founder’s silver trowel, left on top of the half-built tower. Engraved: “To whoever finds this: the tower WAS finished. Probably.”']]), 200); } },
    tgCoin('sq1', 330, 300, tgNow), tgCoin('sq2', 2370, 300, tgNow), tgCoin('sq3', 1020, 310, tgPast), tgCoin('sq4', 1880, 210, tgFut), tgCoin('sq5', 1760, 310, tgFut), tgCoin('sq6', 1130, 205, tgPast),
  ],
  actors: [
    tgHinted({ name: 'Clock Shop', x: 560, y: 460, w: 90, h: 130, door: 'tangle_shop', spawn: { x: 200, y: 460 } }, { past: 'Go in: Hollis & Apprentice Clockworks', now: 'Go in: Brasswick’s Clocks', future: 'Go in: Department of Correct Time' }),
    tgHinted({ name: 'Guildhall', x: 1980, y: 460, w: 100, h: 140, door: 'tangle_guild', spawn: { x: 180, y: 460 }, lock: () => (F('tangle_bell') ? null : 'Ottilie is waving at you from the clock shop!') }, { past: 'Go in: Guild of Clockmakers', now: 'Go in: Museum of Time', future: 'Go in: Ministry of Punctuality' }),
    { name: 'Tower Door', x: 1300, y: 460, w: 90, h: 140, get door() { return F('tangle_boss_won') ? 'tangle_belfry' : 'tangle_heart'; }, get spawn() { return F('tangle_boss_won') ? { x: 160, y: 460 } : { x: 150, y: 820 }; }, get hint() { return 'Time-Bell Tower'; },
      lock: () => { if (tgPast()) return 'The tower door is a pile of planks with a sign: “BUILDERS ONLY. Yes, even you. ESPECIALLY you.”'; if (tgFut()) return tgBright() ? 'The door is open, but a gardener-robot is waxing the stairs. “Come back in a few hundred years!”' : 'Sealed with a red wax seal shaped like a clock face. Lord Tock’s seal. It hums angrily.'; if (F('tangle_done')) return null; if (!F('tangle_mendready')) return 'Locked tight. From inside comes grinding, clanking… and someone humming off-key. Ottilie might have a key.'; return null; } },
    { name: 'Founders’ Box', x: 1110, y: 460, w: 80, h: 80, talk: () => tgBoxTalk(), use: (id) => tgBoxUse(id), model3d(K) { K.into(K.group({ x: 0, y: 0, z: -56 }), () => tgBoxModel(K)); /* behind the walking line: the player stood inside the stone */ }, get hint() { return tgPast() ? 'The Founders’ Box' : 'The cornerstone'; } },
    { name: 'Mayor Constance', x: 960, y: 460, look: TG_LOOK.mayor, cond: () => tgPast() && F('tangle_hook'), talk: () => tgMayorTalk(), use: (id) => tgMayorUse(id), voice: 0.9 },
    { name: 'Master Hollis', x: 1520, y: 460, look: TG_LOOK.hollis, cond: tgPast, talk: () => tgHollisTalk(), voice: 0.75 },
    { name: 'Tik', x: 820, y: 460, w: 60, h: 110, cond: tgFut, talk: () => tgTikTalk(), model3d(K, a) { return tgRobot3d(K, { col: '#c9a24a' }); }, voice: 1.5 },
    { name: 'Ottilie', x: 640, y: 460, look: TG_LOOK.ottilie, cond: () => tgNow() && (TG.ottOut || F('tangle_finale_sq')), talk: () => tgOttSquareTalk(), voice: 1.1 },
    { name: 'Horse Cart', x: -300, y: 460, w: 200, h: 120, passive: true, cond: () => TG.cart, model3d(K, a) { return tgCart3d(K); }, walkSpeed: 430 },
    { name: 'Farmer Hobb', x: -250, y: 460, look: TG_LOOK.hobb, passive: true, noCopy: true, cond: () => TG.cart, walkSpeed: 430, behind: true },
    TG_TOCK_SQ, TG_MASK_SQ,
  ],
  onEnter() { tgSquareEnter(); },
  onHop(to) { tgSquareEnter(); },
  tick3d(t, dt) { tgLookUp(dt); },
  sets: {
    past(K, p) { tgSquareSet(K, p, 'past'); },
    now(K, p) { tgSquareSet(K, p, 'now'); },
    future(K, p, k) { tgSquareSet(K, p, k); },
  },
});
function tgIcoSecret(c, col) { c.save(); const g = c.createRadialGradient(0, 0, 2, 0, 0, 26); g.addColorStop(0, 'rgba(220,190,255,.8)'); g.addColorStop(1, 'rgba(220,190,255,0)'); c.fillStyle = g; c.fillRect(-26, -26, 52, 52); star(c, 0, 0, 14, 6); fs(c, col || '#c8a0ff'); c.restore(); }
function tgSquareSet(K, p, kind) {
  tgWorld(K, p, kind, { x1: 0, x2: 2600, sunX: kind === 'past' ? 300 : 900 });
  const builds = [[180, 300, 230], [560, 320, 250], [880, 230, 210], [1720, 230, 220], [1980, 360, 280], [2390, 320, 240]];
  builds.forEach(([x, w, h], i) => { if (i === 4) return; tgBuilding(K, p, kind, { x, w, h, i, z: -340, awning: kind === 'now' && i !== 1 ? p.cloth[i % 4] : null, door: i === 1 ? {} : (i % 2 ? false : {}) }); });
  // the Guildhall: a grand columned front
  const gx = 1980, gz = -340, gw = 360, gh = 280;
  if (kind === 'future') tgBuilding(K, p, kind, { x: gx, w: gw, h: gh + 40, i: 1, z: gz });
  else { K.box({ x: gx, y: 460, w: gw, h: gh, d: 160, z: gz, col: kind === 'past' ? '#d8c09a' : kind === 'bright' ? '#cdeee4' : '#f0e6d8', tex: 'stone', tile: 80 }); K.extrude({ pts: [[gx - gw / 2 - 20, 460 - gh], [gx + gw / 2 + 20, 460 - gh], [gx, 460 - gh - 110]], d: 180, z: gz, col: kind === 'bright' ? '#3ac8b0' : p.roof[0], tex: 'shingle', tile: 50 }); for (const dx of [-155, -105, -58, 58, 105, 155]) K.cyl({ x: gx + dx, y: 460, z: gz + 95, r: 13, h: gh - 20, col: p.trim, tex: 'stone', tile: 40 }); K.box({ x: gx, y: 460 - gh + 20, w: gw + 20, h: 20, d: 200, z: gz + 10, col: p.trim }); K.box({ x: gx, y: 460, w: 80, h: 130, d: 8, z: gz + 82, col: p.woodDk, tex: 'planks', tile: 40 }); for (let i = 0; i < 3; i++) K.box({ x: gx, y: 460 - i * 8, w: 280 - i * 40, h: 8, d: 30, z: gz + 128 - i * 14, col: p.stone, tex: 'stone' }); tgClock(K, { x: gx, y: 460 - gh - 50, z: gz + 92, r: 26, roman: true, face: p.trim, rim: p.metal }); }
  // (the columns leave the doorway clear, the steps climb towards the door, and the name board hangs on the front of
  // the beam over the columns: it used to sit behind them and read "MUS_UM O_ TIME")
  tgSign(K, { x: gx, y: kind === 'future' ? 460 - gh + 28 : 460 - gh + 10, z: kind === 'future' ? gz + 84 : gz + 114, w: 230, h: 30, text: { past: 'GUILD OF CLOCKMAKERS', now: 'MUSEUM OF TIME', future: 'MINISTRY OF PUNCTUALITY', bright: 'MUSEUM OF TIME' }[kind], bg: kind === 'future' ? '#1a1018' : p.woodDk, fg: kind === 'future' ? '#ff5a5a' : '#ffe6a0', glow: kind === 'future' ? 1.2 : 0 });
  // (the board hangs under the eaves: lower down, Today's flower boxes covered its ends, on Founding Day it was buried
  // in the jettied upper floor, and the "Go in" prompt sat on top of it whenever the player reached the door)
  tgSign(K, { x: 560, y: 232, z: kind === 'past' ? -243 : -255, w: 180, h: 24, text: { past: 'HOLLIS & APPRENTICE', now: 'BRASSWICK’S CLOCKS', future: 'DEPT. OF CORRECT TIME', bright: 'BRASSWICK’S CLOCKS' }[kind], bg: kind === 'future' ? '#1a1018' : kind === 'now' ? '#7a5ac8' : p.woodDk, fg: kind === 'future' ? '#ff5a5a' : '#fff3d6', glow: kind === 'future' ? 1.2 : 0.1 });
  tgClock(K, { x: 680, y: 460 - 200, z: -240, r: 22, face: p.trim, rim: p.metal });
  tgTower(K, p, kind, 1300, -175, { top: 260 });
  // the square's paving pattern: a compass rose of stones
  K.cyl({ x: 1300, y: 461, z: 40, r: 150, h: 2, seg: 48, col: kind === 'future' ? '#2a2c38' : kind === 'past' ? '#a89070' : '#e8e0f0', cast: false }).scale.z = 0.35;
  K.torus({ x: 1300, y: 459, z: 40, r: 150, t: 3, col: kind === 'future' ? '#ff3a3a' : p.metal, glow: kind === 'future' ? 1.5 : 0, rx: Math.PI / 2, seg: 48 }).scale.y = 0.35;
  // (lamp posts stand behind the walking line, clear of where people stand: on it, they cut across everyone who passed)
  for (const L of [[490, true], [1000, false], [1590, false], [2250, true]]) tgLamp(K, p, kind, L[0], -44, L[1]);
  tgClutter(K, p, kind, 0, 2600, { skip: [[1150, 1460], [480, 650], [1900, 2070]] });
  if (kind === 'past') {
    // Founding Day: a little stage, flags, a cart of bricks, the town's first sundial
    K.box({ x: 940, y: 460, w: 220, h: 30, d: 110, z: -110, col: p.wood, tex: 'planks', tile: 50 }); for (const x of [850, 1030]) K.cyl({ x, y: 430, z: -150, r: 4, h: 140, col: p.woodDk });
    tgBunting(K, { x1: 840, y1: 300, x2: 1040, y2: 300, z: -150, n: 8, cols: ['#b0503a', '#d9a440', '#e2c99a'] });
    tgBunting(K, { x1: 0, y1: 230, x2: 700, y2: 260, z: -200, n: 10, cols: ['#b0503a', '#d9a440', '#6a7a4a'] });
    K.box({ x: 1700, y: 460, w: 120, h: 50, d: 70, z: -90, col: p.wood, tex: 'planks' }); for (let i = 0; i < 9; i++) K.box({ x: 1660 + (i % 3) * 36, y: 410 - Math.floor(i / 3) * 18, w: 32, h: 16, d: 22, z: -90, col: '#b05a3a', tex: 'brick', tile: 30 });
    K.flag({ x: 2140, y: 460, z: -60, h: 220, col: '#b0503a' });
  } else if (kind === 'now') {
    for (const x of [300, 2340]) { K.cyl({ x, y: 460, z: -150, r: 24, h: 4, col: '#fffaf0' }); K.cyl({ x, y: 456, z: -150, r: 3, h: 40, col: '#3a4a5a' }); K.cyl({ x, y: 420, z: -150, r: 30, h: 4, col: '#fffaf0' }); K.cone({ x, y: 400, z: -150, r: 46, h: 30, col: p.cloth[x % 3], seg: 8 }); K.cyl({ x, y: 420, z: -150, r: 2.5, h: 46, col: '#3a4a5a' }); }   // the parasol's pole
    K.flag({ x: 2140, y: 460, z: -60, h: 220, col: '#62c6c9' });
  } else if (kind === 'future') {
    // Lord Tock's statue and the giant screen
    const sx = 1650; K.box({ x: sx, y: 460, w: 120, h: 80, d: 120, z: -120, col: '#2a2c38', metal: 0.5 });
    K.cyl({ x: sx, y: 380, z: -120, r: 22, rt: 18, h: 120, col: '#9aa2b4', metal: 0.85, rough: 0.25 }); K.sphere({ x: sx, y: 240, z: -120, r: 24, col: '#9aa2b4', metal: 0.85, rough: 0.25 }); K.cyl({ x: sx, y: 220, z: -120, r: 26, h: 8, col: '#9aa2b4', metal: 0.85 }); K.cyl({ x: sx, y: 212, z: -120, r: 17, h: 46, col: '#9aa2b4', metal: 0.85 });
    tgClock(K, { x: sx, y: 240, z: -96, r: 15, face: '#1a1a22', ink: '#ff4a4a', eye: true });
    const scr = K.picture({ x: 880, y: 160, z: -230, w: 230, h: 130, res: 2, glow: 1.2, key: 'tgscreen', draw(c, w, h) { c.fillStyle = '#1a0a10'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ff3a3a'; c.lineWidth = 4; c.strokeRect(2, 2, w - 4, h - 4); c.fillStyle = '#fff6e0'; c.beginPath(); c.arc(60, 64, 34, 0, TAU); c.fill(); c.strokeStyle = '#2a2030'; c.lineWidth = 3; c.beginPath(); c.moveTo(60, 64); c.lineTo(60, 40); c.moveTo(60, 64); c.lineTo(78, 70); c.stroke(); c.fillStyle = '#ff5a5a'; c.font = '800 17px Sniglet, Nunito, sans-serif'; c.textAlign = 'left'; c.fillText('BE ON TIME.', 104, 48); c.fillText('BE ORDERLY.', 104, 72); c.fillText('BE TOCK’S.', 104, 96); } });
    for (const x of [500, 1900]) { const beam = K.cone({ x, y: 40, z: -500, r: 120, h: 600, col: '#ff5a4a', basic: true, opacity: 0.08, cast: false }); beam.material.depthWrite = false; }
  } else {
    // the bright future: gardens, a fountain of light and a statue of a kid with a bell
    for (const x of [460, 840, 1720, 2300]) { K.tree({ x, y: 460, z: -150, s: 0.8, col: p.leaf }); }
    const sx = 1650; K.cyl({ x: sx, y: 460, z: -120, r: 70, h: 30, col: '#e8e0d0' }); K.cyl({ x: sx, y: 432, z: -120, r: 60, h: 4, col: '#7fd6ff', opacity: 0.8 });
    K.cyl({ x: sx, y: 430, z: -120, r: 12, h: 100, col: '#ffd25a', metal: 0.7 }); tgBell3d(K, { x: sx, y: 310, z: -120, s: 0.35, col: '#ffd25a', glow: 0.4 });
    K.motes({ x1: sx - 40, x2: sx + 40, y1: 300, y2: 430, z1: -140, z2: -100, n: 30, kind: 'rise', col: '#a8fff0', size: 8 });
    tgBunting(K, { x1: 300, y1: 230, x2: 1100, y2: 260, z: -200, n: 10 }); tgBunting(K, { x1: 1500, y1: 260, x2: 2300, y2: 230, z: -200, n: 10 });
  }
  tgFore(K, p, kind, 0, 2600);
}
const TG_STORY_V = 1;
function tgSquareEnter() {
  TG.tockAt = null; TG.ottOut = false; TG.finaleRun = false; TG.look = 0; if (!S.flags.tangle_v) S.flags.tangle_v = TG_STORY_V;
  if (F('tangle_done') && !S.stamps.includes('tangle')) tgLater(() => { if (!S.stamps.includes('tangle') && F('tangle_done')) awardStamp('tangle'); }, 400);
  if (!F('tangle_hook')) { tgLater(() => tgHookCutscene(), 300); return; }
  if (tgPast() && !F('tangle_tock_past')) tgLater(() => tgTockPastTaunt(), 400);
  else if (tgFut() && !tgBright() && !F('tangle_tock_fut')) tgLater(() => tgTockFutTaunt(), 400);
  else if (tgNow() && F('tangle_mended') && !F('tangle_done')) tgLater(() => tgFinaleSquare(), 300);
}

// ---------- THE CLOCK SHOP ----------
tgScene('tangle_shop', {
  name: 'The Clock Shop', w: 1100, floorZ: [-260, 140], grounds3: { past: 'floor', now: 'floor', future: 'metal', bright: 'tile' },
  key: () => [F('tangle_twist')].map(Number).join(''),
  actors: [
    { name: 'Back to Clocksquare', x: 90, y: 460, w: 90, h: 140, door: 'tangle_square', spawn: { x: 560, y: 460 }, hint: 'Out to Clocksquare' },
    { name: 'Ottilie', x: 640, y: 460, look: TG_LOOK.ottilie, cond: tgNow, talk: () => tgOttTalk(), use: (id) => tgOttUse(id), voice: 1.1 },
    { name: 'Free Bin', x: 930, y: 460, w: 70, h: 70, cond: tgNow, talk: () => tgFreeBin(), model3d(K) { K.into(K.group({ x: 0, y: 0, z: -40 }), () => { K.box({ x: 0, y: 0, w: 70, h: 50, d: 50, col: '#c08658', tex: 'planks', tile: 30, r: 3 }); for (let i = 0; i < 5; i++) tgGear(K, { x: -24 + i * 12, y: -56 - (i % 2) * 6, z: -8 + (i % 3) * 6, r: 8 + (i % 2) * 4, col: ['#c9a24a', '#9aa2b4', '#e0b04e'][i % 3], d: 4 }); tgSign(K, { x: 0, y: -20, z: 26, w: 60, h: 16, text: 'FREE!', bg: '#ffd25a', fg: '#3a2a20' }); }); } },
    { name: 'Tilly', x: 660, y: 460, look: TG_LOOK.tilly, cond: tgPast, talk: () => tgTillyTalk(), use: (id) => tgTillyUse(id), voice: 1.45 },
    { name: 'Tilly’s Clock', x: 820, y: 400, w: 90, h: 120, cond: tgPast, talk: () => tgTillyClock(), get hint() { return F('tangle_escapement') ? 'Tilly’s first clock (ticking!)' : 'Tilly’s unfinished clock'; }, model3d(K) { let u; K.into(K.group({ x: 0, y: -12, z: -100 }), () => { u = tgTillyClock3d(K); }); return u; } },   // on the workbench (it hung in the air in front of it)
    { name: 'Chalkboard', x: 360, y: 400, w: 120, h: 120, cond: tgPast, read: { title: 'Master Hollis’s chalkboard', style: 'sign', text: 'PENDULUM RULES (no exceptions, Sprocket!)\n1. A pendulum about *one metre* long swings once every *second*. We call it a seconds pendulum.\n2. Longer pendulum = SLOWER tick. Shorter = faster.\n3. The ESCAPEMENT lets the gears escape one tooth per swing: the anchor’s two pallets catch the escape wheel, tick… tock.\n4. Wash your hands before lunch. Oil is not a sauce.' } },
    { name: 'Clerk-9', x: 640, y: 460, w: 60, h: 120, cond: tgFut, talk: () => tgClerkTalk(), model3d(K) { return tgRobot3d(K, { guard: false, col: '#9aa2b4' }); }, voice: 1.3 },
    { name: 'Old Portrait', x: 380, y: 360, w: 110, h: 130, cond: tgFut, read: () => ({ title: 'A dusty portrait', style: 'paper', text: 'A painting of a cheerful old woman in goggles, with a star-shaped scar on her thumb.\n*OTTILIE “SPROCKET” BRASSWICK. Founder of Brasswick’s Clocks.*\nUnderneath, smaller: “She said she learned everything from a traveler who arrived right on time.”' + (tgBright() ? '\nSomeone has tucked a fresh flower into the frame.' : '\nSomebody stamped DISCONTINUED across it in red. How rude.') }) },
  ],
  sets: { past(K, p) { tgShopSet(K, p, 'past'); }, now(K, p) { tgShopSet(K, p, 'now'); }, future(K, p, k) { tgShopSet(K, p, k); } },
  onEnter() { if (tgPast() && !F('tangle_tilly_met')) tgLater(() => tgTillyMeet(), 400); },
  onHop(to) { if (to === 'past' && !F('tangle_tilly_met')) tgLater(() => tgTillyMeet(), 500); },
});
function tgShopSet(K, p, kind) {
  tgRoom(K, p, kind, 1100, { wall: kind === 'now' ? '#f0dce4' : null });
  const zb = -250;
  // the door back out
  K.box({ x: 90, y: 460, w: 90, h: 150, d: 20, z: zb + 20, col: kind === 'future' ? '#1a1a22' : p.woodDk, tex: 'planks', tile: 40 }); K.box({ x: 90, y: 310, w: 110, h: 12, d: 30, z: zb + 22, col: p.trim });
  // a wall of clocks (cuckoos, regulators, sunbursts), each ticking its own way
  const clocks = kind === 'future' ? 5 : 11;
  for (let i = 0; i < clocks; i++) { const x = 230 + i * (760 / clocks), y = 160 + (i % 3) * 60; tgClock(K, { x, y, z: zb + 22, r: 18 + (i % 3) * 6, face: kind === 'future' ? '#1a1a22' : p.trim, ink: kind === 'future' ? '#ff4a4a' : '#3a2a20', rim: i % 2 ? p.metal : p.wood, speed: 0.1 + (i % 4) * 0.2, eye: kind === 'future' && i % 2 === 0 }); }
  if (kind !== 'future') for (const x of [200, 980]) { K.box({ x, y: 400, w: 50, h: 200, d: 30, z: zb + 30, col: p.wood, tex: 'planks' }); tgClock(K, { x, y: 230, z: zb + 46, r: 18, face: p.trim, rim: p.metal }); const pend = K.group({ x, y: 260, z: zb + 48, dynamic: true }); K.cyl({ parent: pend, x: 0, y: 100, r: 1.5, h: 100, col: p.metal, metal: 0.7 }); K.cyl({ parent: pend, x: 0, y: 112, r: 12, h: 3, col: p.metal, metal: 0.8, rx: Math.PI / 2 }).position.set(0, -106, 0); K.anim((t) => { pend.rotation.z = Math.sin(t * Math.PI) * 0.18; }); }
  // the workbench
  K.box({ x: 760, y: 400, w: 340, h: 12, d: 110, z: -110, col: p.wood, tex: 'planks', tile: 50 });
  for (const x of [610, 910]) K.box({ x, y: 460, w: 14, h: 60, d: 90, z: -110, col: p.woodDk });
  for (let i = 0; i < 6; i++) tgGear(K, { x: 640 + i * 40, y: 384 - (i % 2) * 4, z: -120 + (i % 3) * 14, r: 8 + (i % 3) * 3, col: [p.metal, '#9aa2b4', '#e0b04e'][i % 3], d: 3 });
  K.box({ x: 900, y: 388, w: 40, h: 30, d: 30, z: -130, col: p.woodDk }); K.cyl({ x: 700, y: 388, z: -140, r: 3, h: 70, col: '#3a3a48', metal: 0.6 }); K.sphere({ x: 700, y: 318, z: -140, r: 14, col: kind === 'future' ? '#ff5a4a' : '#ffe6a0', glow: 1.6, cast: false });
  K.light({ x: 700, y: 330, z: 60, col: kind === 'future' ? '#ff7060' : '#ffd890', int: 1.5, dist: 520, flicker: kind === 'past' });
  // shelves with clocks, jars and tools
  for (let s = 0; s < 3; s++) { K.box({ x: 360, y: 330 - s * 60, w: 170, h: 8, d: 40, z: zb + 40, col: p.woodDk }); for (let b = 0; b < 5; b++) { const k = (s + b) % 3; if (k === 0) K.cyl({ x: 300 + b * 30, y: 322 - s * 60, z: zb + 44, r: 8, h: 22, col: ['#e8b860', '#9fd8ff', '#c8e8a0'][b % 3], opacity: 0.85 }); else if (k === 1) tgGear(K, { x: 300 + b * 30, y: 310 - s * 60, z: zb + 44, r: 10, col: p.metal, d: 3 }); else K.box({ x: 300 + b * 30, y: 322 - s * 60, z: zb + 44, w: 20, h: 26, d: 14, col: p.cloth[b % p.cloth.length] }); } }
  if (kind === 'past') {
    // Master Hollis's chalkboard and Tilly's stool
    K.box({ x: 360, y: 460 - 50, w: 150, h: 110, d: 6, z: zb + 40, col: '#2a3a2a' }); K.picture({ x: 360, y: 355, z: zb + 44, w: 140, h: 100, res: 2, key: 'tgchalk', alpha: true, draw(c, w, h) { c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2; c.beginPath(); c.moveTo(70, 8); c.lineTo(50, 70); c.stroke(); c.beginPath(); c.arc(50, 76, 8, 0, TAU); c.stroke(); c.fillStyle = 'rgba(255,255,255,.85)'; c.font = '700 11px Nunito, sans-serif'; c.fillText('1 m = 1 sec', 70, 50); c.fillText('tick... tock', 74, 86); } });
    K.cyl({ x: 560, y: 460, z: -90, r: 18, h: 50, col: p.wood });
    K.motes({ x1: 500, x2: 900, y1: 150, y2: 420, z1: -150, z2: 60, n: 40, kind: 'float', col: '#ffe0a0', size: 5 });
  } else if (kind === 'future') {
    for (let i = 0; i < 4; i++) K.box({ x: 260 + i * 220, y: 140, w: 120, h: 70, d: 4, z: zb + 22, col: '#1a0a10' });
    K.picture({ x: 760, y: 140, z: zb + 26, w: 120, h: 70, res: 2, glow: 1, key: 'tgposter', draw(c, w, h) { c.fillStyle = '#2a0a10'; c.fillRect(0, 0, w, h); c.fillStyle = '#ff5a5a'; c.font = '800 13px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.fillText(tgBright() ? 'WELCOME!' : 'LATE IS', w / 2, 30); c.fillText(tgBright() ? 'TAKE YOUR TIME' : 'ILLEGAL', w / 2, 50); } });
    K.box({ x: 380, y: 360, w: 120, h: 140, d: 8, z: zb + 26, col: '#9a7a4a' }); K.picture({ x: 380, y: 290, z: zb + 31, w: 100, h: 120, res: 2, key: 'tgportrait', draw(c, w, h) { c.fillStyle = '#5a4a6a'; c.fillRect(0, 0, w, h); c.fillStyle = '#f2c9a0'; c.beginPath(); c.arc(50, 56, 22, 0, TAU); c.fill(); c.fillStyle = '#e8e8f0'; c.beginPath(); c.arc(50, 32, 12, 0, TAU); c.fill(); c.fillStyle = '#c9a24a'; c.fillRect(30, 40, 40, 7); c.fillStyle = '#7a5ac8'; c.fillRect(24, 80, 52, 40); c.strokeStyle = '#3a2a20'; c.lineWidth = 2; for (const x of [42, 58]) { c.beginPath(); c.arc(x, 56, 5, 0, TAU); c.stroke(); } c.beginPath(); c.arc(50, 64, 7, 0.2, Math.PI - 0.2); c.stroke(); } });
    if (!tgBright()) for (let i = 0; i < 6; i++) K.box({ x: 200 + i * 150, y: 460, w: 60, h: 40, d: 40, z: -60 - (i % 2) * 70, col: '#2a2c38', metal: 0.5, r: 3 });
  } else {
    // Ottilie's cozy shop: rug, a cat basket, a kettle
    K.box({ x: 460, y: 460, w: 70, h: 26, d: 50, z: -80, col: '#a0703a', r: 10 }); K.sphere({ x: 460, y: 436, z: -80, r: 22, sy: 0.6, col: '#e8824a' });
    K.cyl({ x: 840, y: 388, z: -100, r: 14, rt: 10, h: 26, col: '#62c6c9', metal: 0.3 });
    K.motes({ x1: 500, x2: 900, y1: 150, y2: 420, z1: -150, z2: 60, n: 30, kind: 'float', col: '#fff6e0', size: 5 });
  }
}

// ---------- THE HARBOR QUAY ----------
tgScene('tangle_quay', {
  name: 'Harbor Quay', w: 1800, floorZ: [-260, 140], grounds3: { past: 'dock', now: 'dock', future: 'metal', bright: 'dock' }, noWater: true,
  exits: { right: { to: 'tangle_square', spawn: { x: 150, y: 460 } } },
  plats: [
    { x: 960, y: 360, w: 110, s: 'metal', cond: tgNow }, { x: 1080, y: 260, w: 110, s: 'metal', cond: tgNow }, { x: 1190, y: 160, w: 170, s: 'metal', cond: tgNow, model3d() { } },
    { x: 1260, y: 360, w: 100, s: 'wood', cond: tgPast }, { x: 1390, y: 260, w: 100, s: 'wood', cond: tgPast }, { x: 1260, y: 160, w: 110, s: 'wood', cond: tgPast },
  ],
  pickups: [
    { key: 'tangle_gear_crane', item: 'tangle_gear2', x: 1300, y: 120, cond: () => tgNow() && F('tangle_jam_seen'), onGet() { setF('tangle_gearB'); tgLater(() => say([['me', 'Gear number two! It was wedged in the crane’s pulley. A pigeon was using it as a hat.']]), 150); } },
    { key: 'secret_tangle_rigging', secret: true, x: 1310, y: 118, cond: tgPast, draw(c) { tgIcoSecret(c, '#ffd25a'); }, onGet() { tgLater(() => say([[null, 'In the crow’s nest: a carved wooden whistle shaped like a bell. Captain Spray’s spare. Toot!']]), 200); } },
    tgCoin('q1', 1010, 310, tgNow), tgCoin('q2', 1130, 210, tgNow), tgCoin('q3', 1310, 310, tgPast), tgCoin('q4', 1440, 210, tgPast), tgCoin('q5', 520, 400, tgFut), tgCoin('q6', 760, 400, () => true),
  ],
  hazards() { return tgFut() && !tgBright() ? [tgGuard(1050, 1550, 460, 80)] : []; },
  actors: [
    { name: 'Path to Orchard Hill', x: 120, y: 460, w: 100, h: 150, door: 'tangle_orchard', spawn: { x: 220, y: 920 }, hint: 'Up the path: Orchard Hill' },
    { name: 'Mo Barnacle', x: 600, y: 460, look: TG_LOOK.mo, cond: tgNow, talk: () => tgMoTalk(), voice: 0.8 },
    { name: 'Captain Spray', x: 680, y: 460, look: TG_LOOK.spray, cond: tgPast, talk: () => tgSprayTalk(), voice: 1.05 },
    { name: 'SCAN-O-TRON', x: 640, y: 460, w: 70, h: 140, cond: () => tgFut() && !tgBright(), talk: () => tgScanTalk(), model3d(K) { return tgRobot3d(K, { guard: true, s: 1.15 }); }, voice: 0.6 },
    { name: 'Mo the Fourth', x: 600, y: 460, look: { ...TG_LOOK.mo, hat: 'goggles', hatColor: '#3ac8b0', shirt: '#3ac8b0' }, cond: () => tgFut() && tgBright(), talk: () => say([['Mo the Fourth', 'Ahoy! Great-great-great-grandpa Mo always said the fish come back when the bell rings right. And look! FISH!', { mood: 'happy' }]]), voice: 0.85 },
  ],
  sets: { past(K, p) { tgQuaySet(K, p, 'past'); }, now(K, p) { tgQuaySet(K, p, 'now'); }, future(K, p, k) { tgQuaySet(K, p, k); } },
});
function tgQuaySet(K, p, kind) {
  tgWorld(K, p, kind, { x1: 0, x2: 1800, sunX: 100 });
  K.water({ x1: -1600, x2: 3400, y: 520, z1: -3400, z2: -262, col: kind === 'future' ? '#3a1a24' : kind === 'past' ? '#5a9a9a' : kind === 'bright' ? '#3ac8d8' : '#3a9ad0', amp: 6, deep: kind === 'future' ? '#1a0a10' : '#1a4a6a' });
  // the hill path stairs on the left
  // (six steps, each one higher and further back: they used to be stacked at one depth, which made a single stone pillar)
  for (let i = 0; i < 6; i++) K.box({ x: 132, y: 460, w: 110, h: 22 * (i + 1), d: 34, z: -66 - i * 34, col: p.stone, tex: 'stone', tile: 40 });
  K.box({ x: 60, y: 460, w: 90, h: 260, d: 300, z: -300, col: kind === 'future' ? '#3a3440' : '#8a9a6a', tex: kind === 'future' ? 'metal' : 'grass' });
  // (the sign stands on its own post in front of the steps: it used to be half buried in the hill block)
  K.box({ x: 300, y: 460, w: 7, h: 108, d: 7, z: -46, col: p.woodDk }); tgSign(K, { x: 300, y: 346, z: -41, w: 130, h: 28, text: 'ORCHARD HILL ↑', bg: p.woodDk });
  // bollards, nets, crates
  for (let x = 300; x < 1800; x += 220) { K.cyl({ x, y: 460, z: 110, r: 12, rt: 10, h: 34, col: kind === 'future' ? '#9aa2b4' : '#3a3440', metal: 0.5 }); }
  tgClutter(K, p, kind, 200, 1800, { z: -200, skip: [[900, 1400]] });
  for (const L of [[400, true], [1600, false]]) tgLamp(K, p, kind, L[0], -60, L[1]);
  if (kind === 'past') {
    // the founders' tall ship and its rigging
    const sx = 1360; K.boat({ x: sx, y: 500, z: -520, w: 620, d: 160, col: '#6a4a2a', mastH: 380, sail: '#f0dfbe', cabin: '#8a5a32' });
    for (const [x, y] of [[1310, 360], [1440, 260], [1315, 160]]) { K.box({ x, y: y + 26, w: 8, h: 26, d: 8, z: -30, col: p.woodDk }); K.cyl({ x, y: y + 74, z: -30, r: 4, h: 140, col: p.woodDk, rz: Math.PI / 2 }); }
    K.rope({ pts: [[1200, 460, -40], [1300, 150, -20], [1450, 460, -40]], r: 2 }); K.rope({ pts: [[1200, 460, -14], [1440, 250, -10], [1500, 460, -14]], r: 2 });
    K.box({ x: 1310, y: 150, w: 70, h: 30, d: 70, z: -20, col: p.wood, tex: 'planks' });
    for (let i = 0; i < 4; i++) K.crate({ x: 820 + i * 50, y: 460, z: -150 + (i % 2) * 30, w: 44 });
    K.flag({ x: 900, y: 460, z: -220, h: 200, col: '#b0503a' });
  } else if (kind === 'now') {
    // the harbor crane (its arm is the top platform)
    const cx = 1080; K.box({ x: cx, y: 460, w: 80, h: 30, d: 80, z: -60, col: '#e8b84a', metal: 0.3 });
    K.box({ x: cx, y: 430, w: 30, h: 252, d: 30, z: -60, col: '#e8b84a', metal: 0.3 }); for (let y = 200; y < 430; y += 46) { const b = K.box({ x: cx, y, w: 40, h: 4, d: 4, z: -44, col: '#c8902a' }); b.rotation.z = 0.7; }
    // (the arm's top is where you stand: it was built 18 higher, so the player hung in front of the arm, and the thin
    // plate under it crossed the neck of whoever stood on the ledge below)
    K.box({ x: cx + 150, y: 178, w: 340, h: 18, d: 70, z: -40, col: '#e8b84a', metal: 0.3 });
    K.rope({ pts: [[cx + 290, 178, -40], [cx + 290, 340, -40]], r: 1.5, col: '#3a3440' }); K.box({ x: cx + 290, y: 370, w: 50, h: 30, d: 50, z: -44, col: '#3a7ab8', r: 3 });
    tgGear(K, { x: cx + 318, y: 169, z: 2, r: 16, col: '#9aa2b4', spin: 0.8 });
    K.boat({ x: 1500, y: 500, z: -520, w: 260, d: 90, col: '#e8524a', mastH: 180, cabin: '#fff6e0' }); K.boat({ x: 420, y: 500, z: -700, w: 200, d: 80, col: '#62c6c9', mastH: 150 });
    K.flag({ x: 900, y: 460, z: -220, h: 200, col: '#62c6c9' });
  } else if (kind === 'future') {
    K.box({ x: 1200, y: 460, w: 280, h: 160, d: 120, z: -180, col: '#3a3e4c', metal: 0.5 }); K.box({ x: 1200, y: 360, w: 200, h: 10, d: 4, z: -118, col: '#ff3a3a', glow: 2.2, cast: false }); tgSign(K, { x: 1200, y: 330, z: -116, w: 200, h: 30, text: 'TOCK CUSTOMS: NO TIME-TRAVELERS', bg: '#1a1018', fg: '#ff5a5a', glow: 1.2 });
    const ship = K.group({ x: 1500, y: 470, z: -700 }); K.box({ parent: ship, x: 0, y: 0, w: 500, h: 90, d: 140, col: '#2a2c38', metal: 0.6 }); K.box({ parent: ship, x: 60, y: -90, w: 200, h: 80, d: 100, col: '#3a3e4c', metal: 0.5 }); K.box({ parent: ship, x: 60, y: -140, w: 160, h: 8, d: 2, z: 52, col: '#ff3a3a', glow: 2, cast: false });
  } else {
    K.boat({ x: 1300, y: 500, z: -520, w: 420, d: 120, col: '#3ac8b0', mastH: 260, sail: '#fff6d0', cabin: '#ffd25a' });
    K.boat({ x: 500, y: 500, z: -760, w: 200, d: 80, col: '#ff8fb8', mastH: 150 });
    tgBunting(K, { x1: 300, y1: 260, x2: 1700, y2: 260, z: -200, n: 16 });
  }
  tgFore(K, p, kind, 200, 1800);
}

// ---------- ORCHARD HILL ----------
tgScene('tangle_orchard', {
  name: 'Orchard Hill', w: 1900, h: 1000, grounds: [[0, 1900, 920]], grounds3: { past: 'grass', now: 'grass', future: 'stone', bright: 'grass' },
  walls: [{ x1: 1500, x2: 1900, top: 420 }],
  key: () => [F('tangle_tree'), F('tangle_planted'), F('tangle_sundial')].map(Number).join(''),
  plats: [
    { x: 1130, y: 800, w: 150, s: 'branch', cond: () => !tgPast() && F('tangle_tree'), model3d() { } },
    { x: 1290, y: 680, w: 150, s: 'branch', cond: () => !tgPast() && F('tangle_tree'), model3d() { } },
    { x: 1120, y: 560, w: 150, s: 'branch', cond: () => !tgPast() && F('tangle_tree'), model3d() { } },
    { x: 1300, y: 440, w: 170, s: 'branch', cond: () => !tgPast() && F('tangle_tree'), model3d() { } },
    { x: 1170, y: 320, w: 130, s: 'branch', cond: () => tgFut() && F('tangle_tree'), model3d() { } },
  ],
  pickups: [
    tgFragPick('tangle_frag_a_pk', 'tangle_frag_a', 'tangle_fa', 1760, 370, tgNow, { after() { if (F('tangle_tree')) badge('tangle_gardener'); snapPhoto('Seed you later! A 300-year-old shortcut', 'tangle_tree'); tgFragSay(); } }),
    { key: 'tangle_bucket_pk', item: 'tangle_bucket', x: 380, y: 880, cond: tgPast },
    { key: 'secret_tangle_crown', secret: true, x: 1230, y: 280, cond: () => tgFut() && F('tangle_tree'), draw(c) { tgIcoSecret(c, '#7dd87a'); }, onGet() { tgLater(() => say([[null, 'In the top branches: a carved heart that says “F + the Sun, Founding Day.” Fen really loved sunshine.']]), 200); } },
    tgCoin('o1', 1200, 760, () => !tgPast() && F('tangle_tree')), tgCoin('o2', 1360, 640, () => !tgPast() && F('tangle_tree')), tgCoin('o3', 1190, 520, () => !tgPast() && F('tangle_tree')), tgCoin('o4', 1650, 380, () => true), tgCoin('o5', 600, 880, tgPast),
  ],
  actors: [
    { name: 'Path down to the Quay', x: 90, y: 920, w: 100, h: 150, door: 'tangle_quay', spawn: { x: 200, y: 460 }, hint: 'Down to Harbor Quay' },
    { name: 'Fen', x: 520, y: 920, look: TG_LOOK.fen, cond: tgPast, talk: () => tgFenTalk(), use: (id) => tgFenUse(id), voice: 0.95 },
    { name: 'Ranger Rowan', x: 520, y: 920, look: TG_LOOK.rowan, cond: tgNow, talk: () => tgRowanTalk(), voice: 0.9 },
    { name: 'Sundial', x: 800, y: 920, w: 90, h: 80, cond: tgPast, puzzle: () => tgSundialPuzzle(), get hint() { return F('tangle_sundial') ? 'The sundial (telling true time)' : 'A crooked sundial'; }, model3d(K) { let u; K.into(K.group({ x: 0, y: 0, z: -62 }), () => { u = tgSundial3d(K); }); return u; } },
    { name: 'Old Sundial', x: 800, y: 920, w: 90, h: 80, cond: () => !tgPast(), talk: () => say([[null, tgFut() && !tgBright() ? 'Fen’s sundial, rusted solid. A Tock sticker says: SUNDIALS ARE BANNED. USE A TOCK.' : 'Fen’s old sundial, still pointing true north after three hundred years. A plaque reads: “A sundial tells true time only when its pointer points NORTH.”']]), model3d(K) { let u; K.into(K.group({ x: 0, y: 0, z: -62 }), () => { u = tgSundial3d(K, true); }); return u; } },
    { name: 'The Well', x: 290, y: 920, w: 80, h: 110, cond: tgPast, talk: () => say([[null, has('tangle_bucket') ? 'A deep stone well. Use your bucket on it to fill it up.' : has('tangle_water') ? 'You already have a full bucket.' : 'A deep stone well with cold, clear water. You need something to carry water in.']]), use: (id) => { if (id !== 'tangle_bucket') return false; take('tangle_bucket'); give('tangle_water'); sfx('splash'); say([[null, 'You lower the bucket… splash… and haul it up, full of cold water.']]); return true; }, model3d(K) { K.into(K.group({ x: 0, y: 0, z: -64 }), () => { K.cyl({ x: 0, y: 0, r: 38, h: 50, col: '#b89e78', tex: 'stone', tile: 30 }); K.cyl({ x: 0, y: -48, r: 30, h: 2, col: '#3a5a6a' }); for (const k of [-1, 1]) K.box({ x: k * 32, y: -50, w: 8, h: 80, d: 8, col: '#5a3a22' }); K.roof({ x: 0, y: -130, w: 90, h: 34, d: 70, col: '#8a4a2a' }); K.cyl({ x: 0, y: -75, r: 4, h: 70, col: '#5a3a22', rz: Math.PI / 2 }); K.rope({ pts: [[0, -110], [0, -60]], r: 1.2 }); }); } },
    { name: 'Sunny Plot', x: 1250, y: 920, w: 100, h: 60, cond: tgPast, talk: () => tgPlotTalk(), use: (id) => tgPlotUse(id), get hint() { return F('tangle_tree') ? 'Your clockoak sapling' : F('tangle_sundial') ? 'The sunny plot' : 'A patch of soil'; }, model3d(K) { return tgPlot3d(K); } },
    { name: 'Lookout Bluff sign', x: 1420, y: 920, w: 60, h: 112, cond: () => !tgPast(), read: () => ({ title: 'Lookout Bluff', style: 'sign', text: F('tangle_tree') ? 'THE GREAT CLOCKOAK. Planted on Founding Day by a mysterious stranger who “looked like they were in a hurry.” Climbing permitted. Falling discouraged.' : 'LOOKOUT BLUFF. No climbing! (There’s nothing to climb anyway.) Fun fact: this hill had no trees even on Founding Day. Gardener Fen always said the sunny plot was “waiting for the right seed.”' }) },
  ],
  onEnter() { if (tgNow()) setF('tangle_seen_bluff'); tgOrchardEnter(); },
  onHop(to) { if (to === 'now') setF('tangle_seen_bluff'); tgOrchardEnter(); },
  sets: { past(K, p) { tgOrchardSet(K, p, 'past'); }, now(K, p) { tgOrchardSet(K, p, 'now'); }, future(K, p, k) { tgOrchardSet(K, p, k); } },
});
function tgOrchardEnter() {
  if (!tgPast() && F('tangle_tree') && !F('tangle_tree_seen')) { setF('tangle_tree_seen'); tgLater(() => cutscene([{ cam: 1250, y: 560, t: 1.2 }, { say: [['me', tgNow() ? 'WHOA. The acorn I planted three hundred years ago… is a GIANT tree!' : 'The clockoak survived all the way to the future! Its bark has gone all silvery.'], ['me', 'And its branches reach right up to Lookout Bluff!']] }, { cam: null }]), 400); }
}
function tgOrchardSet(K, p, kind) {
  tgWorld(K, p, kind, { x1: 0, x2: 1900, hz: 920, sunX: 200 });
  // the bluff (gameplay wall) as a grassy cliff
  const top = kind === 'future' ? '#4a4e5e' : '#8ab868';
  K.box({ x: 1700, y: 930, w: 420, h: 498, d: 400, z: -80, col: kind === 'future' ? '#3a3440' : '#9a8a70', tex: 'stone', tile: 120 });
  K.box({ x: 1700, y: 432, w: 430, h: 12, d: 410, z: -80, col: kind === 'bright' ? '#7ac88a' : top, tex: kind === 'future' ? 'metal' : 'grass', r: 6 });
  for (let i = 0; i < 6; i++) K.rock({ x: 1510 + (i % 2) * 6, y: 900 - i * 80, z: -70 - (i % 3) * 50, s: 1.2, col: '#8a7a68' });   // behind the walking line (in front, they hid whoever stood at the foot of the bluff)
  // the Lookout Bluff sign (there was a "Read" prompt here and nothing to read)
  if (kind !== 'past') { K.box({ x: 1420, y: 920, w: 8, h: 88, d: 8, z: -40, col: p.woodDk }); tgSign(K, { x: 1420, y: 920 - 102, z: -35, w: 124, h: 30, text: 'LOOKOUT BLUFF', bg: kind === 'future' ? '#1a1018' : p.woodDk, fg: kind === 'future' ? '#ff5a5a' : '#ffe6a0' }); }
  if (kind !== 'future') K.grass({ x1: 1510, x2: 1890, y: 420, z1: 40, z2: 110, col: kind === 'past' ? '#a0a050' : '#6cb957', n: 60 });
  // the hillside behind
  K.hills({ x1: -1200, x2: 3000, y: 920, z: -900, h: 260, amp: 120, col: kind === 'future' ? '#2a2030' : kind === 'past' ? '#b8a060' : '#8ac078', seed: 9 });
  // the orchard: rows of trees (past = young; now = grown; future = rusted metal trees; bright = blossoms)
  for (let i = 0; i < 7; i++) { const x = 160 + i * 180, z = -380 - (i % 2) * 120; if (kind === 'future' && !tgBright()) { K.cyl({ x, y: 920, z, r: 9, h: 180, col: '#5a5e70', metal: 0.7 }); for (let k = 0; k < 3; k++) tgGear(K, { x: x + (k - 1) * 30, y: 760 - k * 20, z: z + 10, r: 24, col: '#6a6e80', d: 4 }); } else K.tree({ x, y: 920, z, s: kind === 'past' ? 0.55 : 0.9, col: kind === 'bright' ? (i % 2 ? '#ff9ac8' : '#4ac06a') : p.leaf }); }
  // the barn with its weathervane (N points toward the bluff… at the top right!)
  const bx = 200; K.box({ x: bx, y: 920, w: 220, h: 170, d: 140, z: -230, col: kind === 'future' ? '#3a3e4c' : '#b0503a', tex: kind === 'future' ? 'metal' : 'planks', tile: 60 }); K.roof({ x: bx, y: 750, z: -230, w: 230, h: 90, d: 150, col: kind === 'future' ? '#22242e' : '#6a3a22' });
  K.box({ x: bx, y: 920, w: 80, h: 110, d: 6, z: -158, col: kind === 'future' ? '#1a1a22' : '#f0dfbe', tex: 'planks', tile: 30 });
  const vane = K.group({ x: bx, y: 660, z: -230 }); K.cyl({ parent: vane, x: 0, y: 0, r: 2.5, h: 40, col: '#3a3440' }); K.box({ parent: vane, x: 0, y: -30, w: 60, h: 3, d: 3, col: '#3a3440' }); K.box({ parent: vane, x: 0, y: -30, w: 3, h: 3, d: 60, col: '#3a3440' });
  for (const [l, dx, dz] of [['N', 34, -6], ['S', -34, 6], ['E', 0, 34], ['W', 0, -34]]) tgSign(K, { parent: vane, x: dx, y: -38, z: dz, w: 14, h: 14, text: l, bg: '#3a3440', fg: '#ffe6a0', edge: '#3a3440' });
  const arrow = K.group({ parent: vane, x: 0, y: -48, z: 0 }); K.box({ parent: arrow, x: 6, y: 0, w: 56, h: 4, d: 4, col: '#d9a440', metal: 0.6 }); K.cone({ parent: arrow, x: 36, y: 6, r: 6, h: 12, col: '#d9a440', metal: 0.6, rz: -Math.PI / 2 });
  // the farm fence and the well path
  if (kind !== 'future') K.fence({ x1: 40, x2: 1000, y: 920, z: -140, col: kind === 'past' ? '#8a6a4a' : '#fffaf0', h: 44, gap: 40 });
  tgClutter(K, p, kind, 340, 1100, { y: 920, z: -200, skip: [[700, 900]] });
  // the clockoak itself
  if (F('tangle_tree') && kind !== 'past') tgClockoak(K, kind);
  if (kind === 'past') { K.motes({ x1: 0, x2: 1500, y1: 600, y2: 900, z1: -200, z2: 100, n: 40, kind: 'float', col: '#ffe890', size: 6 }); }
  K.light({ x: 1700, y: 360, z: 80, col: '#ffe6a0', int: 1.1, dist: 360 });
  tgFore(K, p, kind, 0, 1500, 920);
}
function tgClockoak(K, kind) {
  const x = 1290, bark = kind === 'future' && !tgBright() ? '#8a92a4' : '#7a5236', leaf = kind === 'future' ? (tgBright() ? '#ff9ac8' : '#5a7a6a') : '#4a9a4a';
  K.cyl({ x, y: 930, z: -60, r: 60, rt: 34, h: 620, col: bark, tex: 'bark', tile: 60, metal: kind === 'future' && !tgBright() ? 0.6 : 0 });
  for (const [bx, by, w] of [[1130, 800, 150], [1290, 680, 150], [1120, 560, 150], [1300, 440, 170], ...(kind === 'future' ? [[1170, 320, 130]] : [])]) {
    const c = K.cyl({ x: bx + w / 2, y: by + 12, r: 13, rt: 9, h: w + 40, col: bark, tex: 'bark', tile: 60 }); c.rotation.z = Math.PI / 2; c.position.y = -(by + 12);
    for (let i = 0; i < 3; i++) K.sphere({ x: bx + i * w / 2, y: by - 30, z: -70 - (i % 2) * 40, r: 40, sy: 0.6, col: leaf, ico: 2, tex: 'leaves' });
  }
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; K.sphere({ x: x + Math.cos(a) * 160, y: 260 + Math.sin(a) * 60, z: -120 + Math.sin(a * 2) * 60, r: 90, col: leaf, ico: 2, tex: 'leaves' }); }
  // tiny clock-shaped acorns hang everywhere
  for (let i = 0; i < 10; i++) K.sphere({ x: 1150 + i * 32, y: 300 + (i % 3) * 30, z: -26, r: 7, col: '#d9a440', metal: 0.5 });
}

// ---------- TICK-TOCK LANE ----------
tgScene('tangle_market', {
  name: 'Tick-Tock Lane', w: 2000, key: () => [F('tangle_boss_won'), F('tangle_done'), getF('tangle_post_choice')].join(), grounds3: { past: 'cobble', now: 'cobble', future: 'metal', bright: 'tile' },
  exits: { left: { to: 'tangle_square', spawn: { x: 2450, y: 460 } }, right: { to: 'tangle_river', spawn: { x: 150, y: 460 } } },
  plats: [
    { x: 1120, y: 380, w: 160, s: 'stone', cond: () => !tgPast(), model3d() { } },
    { x: 1540, y: 360, w: 80, s: 'wood', cond: tgPast }, { x: 1650, y: 250, w: 80, s: 'wood', cond: tgPast }, { x: 1540, y: 150, w: 90, s: 'wood', cond: tgPast },
  ],
  pickups: [
    { key: 'tangle_gear_fountain', item: 'tangle_gear', x: 1200, y: 270, cond: () => tgNow() && F('tangle_jam_seen'), onGet() { setF('tangle_gearA'); tgLater(() => say([['me', 'Got one of Ned’s gears! It was sitting on top of the fountain like a little brass crown.']]), 150); } },
    { key: 'secret_tangle_lanebell', secret: true, x: 1590, y: 106, cond: tgPast, draw(c) { tgIcoSecret(c, '#ffd25a'); }, onGet() { sfx('bong'); tgLater(() => say([[null, 'DING! You rang the Test-Your-Strength bell from the top, which is definitely cheating. The prize: a lucky brass button with a bell on it.']]), 200); } },
    tgCoin('m1', 1200, 330, () => !tgPast()), tgCoin('m2', 1590, 310, tgPast), tgCoin('m3', 1700, 200, tgPast), tgCoin('m4', 400, 400, tgFut), tgCoin('m5', 1850, 400, tgNow),
  ],
  hazards() { return tgFut() && !tgBright() ? [tgGuard(900, 1400, 460, 90)] : []; },
  actors: [
    { name: 'Pear Market', x: 1500, y: 460, w: 135, h: 210, cond: tgNow,
      model3d() { /* The full stall is part of the street set, behind the hero. */ },
      talk() {
        if (F('tangle_done') && getF('tangle_post_choice') === 'table') return say([[null, 'Pip has set three places today. Under your napkin is a pear sliced into boats.'], ['me', 'I have a minute.']]);
        if (F('tangle_done') && F('tangle_post_choice')) return say([[null, 'Pinned to the stall is a postcard from three centuries ago.'], [null, '“Dear {name}, my son has sent me a woolly hat. Also a very surprised dog. Thank you for the second chance.”']]);
        if (F('tangle_boss_won')) return say([['me', 'One pear, please.'], [null, 'The price has gone up a penny. Apparently you were in the queue for three hundred years.']]);
        say([[null, 'Two brass footprints. Two blue ones. They’re just your size.'], ['Juni', 'I watched two people hold the gates for a third. All three wore your boots.'], ['me', 'Popular boots.'], ['Juni', 'All three had your face, too.']]);
      },
      draw(c) { rr(c, -65, -90, 130, 90, 5); fs(c, '#77412f'); for (let i = 0; i < 6; i++) { rr(c, -66 + i * 22, -112, 22, 30, 4); fs(c, i % 2 ? '#fff1bf' : '#e44e43'); } } },
    { name: 'Juni', x: 560, y: 460, look: TG_LOOK.juni, cond: tgNow, talk: () => tgJuniTalk(), voice: 1.5 },
    { name: 'Crier Horatio', x: 880, y: 460, look: TG_LOOK.crier, cond: tgPast, talk: () => tgCrierTalk(), voice: 0.85 },
    { name: 'Nova', x: 700, y: 460, look: TG_LOOK.nova, cond: tgFut, talk: () => tgNovaTalk(), voice: 1.4 },
    { name: 'Test-Your-Strength', x: 1590, y: 460, w: 80, h: 150, cond: tgPast, talk: () => say([[null, 'RING THE BELL, WIN A PRIZE! You swing the mallet with everything you’ve got… DONK. The puck rises about as high as your knee.'], ['me', 'Maybe there’s another way to the top.']]) },
  ],
  sets: { past(K, p) { tgMarketSet(K, p, 'past'); }, now(K, p) { tgMarketSet(K, p, 'now'); }, future(K, p, k) { tgMarketSet(K, p, k); } },
});
function tgMarketSet(K, p, kind) {
  tgWorld(K, p, kind, { x1: 0, x2: 2000, sunX: 500 });
  [[170, 260, 250], [470, 260, 220], [780, 240, 270], [1500, 260, 240], [1820, 280, 260]].forEach(([x, w, h], i) => tgBuilding(K, p, kind, { x, w, h, i: i + 2, z: -340, awning: kind === 'now' ? p.cloth[(i + 1) % 4] : null, door: i % 2 ? {} : false }));
  for (const L of [[300, true], [1000, false], [1700, false]]) tgLamp(K, p, kind, L[0], -44, L[1]);
  const fz = -122, bz = -98;   // the fountain: basin and bowl sit behind the walking line (the basin used to reach across it and swallow whoever walked by)
  tgClutter(K, p, kind, 0, 2000, { skip: [[1060, 1340], [480, 640], [1480, 1700]] });
  if (kind === 'past') {
    // Founding Day fair: stalls and the Test-Your-Strength pole
    for (const [x, c] of [[400, '#b0503a'], [1250, '#c9a24a']]) { K.box({ x, y: 460, w: 150, h: 70, d: 70, z: -150, col: p.wood, tex: 'planks' }); for (const k of [-1, 1]) K.cyl({ x: x + k * 70, y: 400, z: -150, r: 4, h: 110, col: p.woodDk }); K.roof({ x, y: 290, z: -150, w: 160, h: 40, d: 90, col: c, tex: 'fabric', tile: 40 }); }
    K.box({ x: 1590, y: 460, w: 60, h: 20, d: 60, z: -40, col: p.woodDk }); K.box({ x: 1590, y: 460, w: 24, h: 340, d: 20, z: -60, col: '#d8c09a', tex: 'planks' });
    for (let i = 0; i < 8; i++) K.box({ x: 1590, y: 440 - i * 40, w: 26, h: 4, d: 22, z: -48, col: ['#b0503a', '#d9a440'][i % 2] });
    tgBell3d(K, { x: 1590, y: 112, z: -60, s: 0.3, col: '#d9a440' }); tgSign(K, { x: 1590, y: 206, z: -48, w: 140, h: 24, text: 'RING THE BELL!', bg: '#b0503a' });   // lower on the pole: at the top, the hidden prize glowed in front of it
    tgBunting(K, { x1: 0, y1: 240, x2: 2000, y2: 240, z: -180, n: 18, cols: ['#b0503a', '#d9a440', '#e2c99a', '#6a7a4a'] });
  } else if (kind === 'now') {
    // the fountain (its rim and top are where the gear landed)
    K.cyl({ x: 1200, y: 460, z: fz, r: 114, h: 50, col: '#e8dccc', tex: 'stone', tile: 50, seg: 32 }); K.cyl({ x: 1200, y: 418, z: fz, r: 104, h: 4, col: '#7fd6ff', opacity: 0.85, seg: 32 });
    K.cyl({ x: 1200, y: 410, z: bz, r: 18, h: 110, col: '#e8dccc', tex: 'stone' }); K.cyl({ x: 1200, y: 400, z: bz, r: 80, rt: 60, h: 20, col: '#e8dccc', tex: 'stone', seg: 28 });
    K.motes({ x1: 1150, x2: 1250, y1: 280, y2: 400, z1: bz - 30, z2: bz + 30, n: 30, kind: 'fall', col: '#bfefff', size: 6 });
    // The stall comes back when the missing minute does.
    const open = F('tangle_boss_won');
    K.box({ x: 1500, y: 460, z: -106, w: 156, d: 72, h: 70, col: '#975639', tex: 'planks' });
    for (const x of [1430, 1570]) K.cyl({ x, y: 396, z: -106, r: 4, h: 138, col: p.woodDk });
    for (let i = 0; i < 8; i++) K.box({ x: 1416 + i * 24, y: 273, z: -106, w: 24, h: 19, d: 108, col: i % 2 ? '#ffe1a4' : '#d95241', r: 5 });
    tgSign(K, { x: 1500, y: 259, z: -45, w: 170, h: 27, text: open ? 'PEARS · 6d' : 'MISSING · 11:59', bg: '#426450', fg: '#fff7ca' });
    if (F('tangle_done') && getF('tangle_post_choice') === 'table') {
      K.cyl({ x: 1810, y: 460, z: -89, r: 9, h: 64, col: p.woodDk });
      K.cyl({ x: 1810, y: 396, z: -89, r: 75, h: 8, col: '#e77b62', tex: 'fabric' });
      for (const x of [1760, 1810, 1860]) {
        K.cyl({ x, y: 388, z: -89, r: 21, h: 3, col: '#fff0cb' });
        K.sphere({ x, y: 378, z: -89, r: 9, col: '#becf68' });
      }
    }
    if (open) for (let i = 0; i < 7; i++) {
      const x = 1440 + i * 20;
      K.sphere({ x, y: 380, z: -88, r: 11, col: i % 2 ? '#bdd65d' : '#ffe366' });
      K.sphere({ x, y: 369, z: -88, r: 7, col: i % 2 ? '#bdd65d' : '#ffe366' });
      K.cyl({ x, y: 366, z: -88, r: 1.7, h: 9, col: p.woodDk });
    } else {
      K.box({ x: 1500, y: 389, z: -106, w: 133, h: 115, d: 6, col: '#503459', tex: 'planks' });
      tgClock(K, { x: 1500, y: 329, z: -96, r: 44, face: '#fff6e0', rim: '#d9a440', speed: 0 });
    }
    // Juni's lemonade stand
    K.box({ x: 560, y: 460, w: 130, h: 60, d: 60, z: -110, col: '#ffd25a', tex: 'planks' }); for (const k of [-1, 1]) K.cyl({ x: 560 + k * 58, y: 400, z: -104, r: 2.5, h: 152, col: '#fffaf0' }); tgSign(K, { x: 560, y: 258, z: -100, w: 130, h: 26, text: 'LEMONADE 5¢', bg: '#ff8fb8', fg: '#fff' });   // up on two poles, clear of the seller who stood in front of it and of the "Talk" prompt over her head
    for (let i = 0; i < 3; i++) K.cyl({ x: 530 + i * 30, y: 400, z: -110, r: 8, h: 20, col: '#fff27a', opacity: 0.85 });
  } else if (kind === 'future') {
    K.box({ x: 1600, y: 460, w: 20, h: 260, d: 20, z: -60, col: '#3a3a48', metal: 0.6 }); K.box({ x: 1600, y: 220, w: 260, h: 30, d: 30, z: -60, col: '#2a2c38', metal: 0.6 }); K.box({ x: 1600, y: 205, w: 220, h: 8, d: 2, z: -44, col: '#ff3a3a', glow: 2.5, cast: false });
    tgSign(K, { x: 1600, y: 170, z: -40, w: 230, h: 30, text: 'CHECKPOINT: SHOW YOUR TIME-CARD', bg: '#1a1018', fg: '#ff5a5a', glow: 1 });
    K.cyl({ x: 1200, y: 460, z: fz, r: 114, h: 50, col: '#3a3e4c', metal: 0.4, seg: 32 }); K.cyl({ x: 1200, y: 418, z: fz, r: 104, h: 4, col: '#5a1a24', seg: 32 }); K.cyl({ x: 1200, y: 410, z: bz, r: 18, h: 110, col: '#4a4e5e', metal: 0.5 }); K.cyl({ x: 1200, y: 400, z: bz, r: 80, rt: 60, h: 20, col: '#4a4e5e', metal: 0.5, seg: 28 });
  } else {
    K.cyl({ x: 1200, y: 460, z: fz, r: 114, h: 50, col: '#fff6e0', seg: 32 }); K.cyl({ x: 1200, y: 418, z: fz, r: 104, h: 4, col: '#7fefff', opacity: 0.85, seg: 32 }); K.cyl({ x: 1200, y: 410, z: bz, r: 18, h: 110, col: '#ffd25a', metal: 0.6 }); K.cyl({ x: 1200, y: 400, z: bz, r: 80, rt: 60, h: 20, col: '#fff6e0', seg: 28 });
    K.motes({ x1: 1150, x2: 1250, y1: 280, y2: 400, z1: bz - 30, z2: bz + 30, n: 30, kind: 'fall', col: '#bfffef', size: 6 });
    K.box({ x: 700, y: 460, w: 130, h: 60, d: 60, z: -110, col: '#3ac8b0', tex: 'planks' }); for (const k of [-1, 1]) K.cyl({ x: 700 + k * 58, y: 400, z: -104, r: 2.5, h: 152, col: '#fffaf0' }); tgSign(K, { x: 700, y: 258, z: -100, w: 150, h: 26, text: 'JUNI’S LEMONADE · EST. TODAY', bg: '#ffd25a', fg: '#3a2a20' });
    tgBunting(K, { x1: 0, y1: 240, x2: 2000, y2: 240, z: -180, n: 18 });
  }
  tgFore(K, p, kind, 0, 2000);
}

// ---------- GEARBRIDGE CROSSING ----------
tgScene('tangle_river', {
  name: 'Gearbridge Crossing', w: 2400, grounds: [[0, 760, 460], [1640, 2400, 460]], kill: [[760, 1640, 540]], noWater: true,
  grounds3: { past: 'grass', now: 'cobble', future: 'metal', bright: 'grass' },
  exits: { left: { to: 'tangle_market', spawn: { x: 1850, y: 460 } }, right: { to: 'tangle_yard', spawn: { x: 150, y: 460 } } },
  key: () => [F('tangle_bridge'), F('tangle_jam_seen')].map(Number).join(''),
  plats: [
    { x: 760, y: 460, w: 880, s: 'bridge', cond: () => !tgPast() && F('tangle_bridge'), model3d() { } },
    ...[800, 940, 1080, 1220, 1360, 1500].map((x) => ({ x, y: 474, w: 70, s: 'rock', cond: tgPast })),
  ],
  pickups: [
    tgFragPick('tangle_frag_b_pk', 'tangle_frag_b', 'tangle_fb', 1200, 410, () => tgFut() && F('tangle_bridge')),
    { key: 'tangle_c_rv1', coin: 5, x: 1080, y: 420, cond: tgPast }, { key: 'tangle_c_rv2', coin: 5, x: 1360, y: 420, cond: tgPast }, { key: 'tangle_c_rv3', coin: 10, x: 1450, y: 410, cond: () => tgNow() && F('tangle_bridge') },
  ],
  hopBlock: [{ x1: 760, x2: 1640, cond: (to) => to === 'past' || !F('tangle_bridge'), msg: 'You’re over the river! In that time there’s nothing here but water. Hop from the bank.' }],
  actors: [
    { name: 'Ned', x: 500, y: 460, look: TG_LOOK.ned, cond: tgNow, talk: () => tgNedTalk(), use: (id) => tgNedUse(id), voice: 0.75 },
    { name: 'Gearbox', x: 660, y: 460, w: 80, h: 110, cond: tgNow, puzzle: () => tgGearPuzzle(), get hint() { return F('tangle_bridge') ? 'The bridge gearbox (working!)' : 'The bridge gearbox (jammed)'; }, model3d(K) { K.into(K.group({ x: 0, y: 0, z: -52 }), () => tgGearbox3d(K)); } },   // behind the walking line
    { name: 'Surveyor Dot', x: 560, y: 460, look: { skin: '#e7b48e', hair: 'bob', hairColor: '#6a3a22', hat: 'sunhat', hatColor: '#d9a440', shirt: '#6a7a4a', pattern: 'plaid', extra: 'backpack', extraColor: '#8a5a32', pants: '#7a5238', body: 'small', eyes: 'happy' }, cond: tgPast, talk: () => tgDotTalk(), voice: 1.25 },
    { name: 'Fragment on the ruins', x: 1200, y: 300, w: 60, h: 60, passive: true, cond: () => tgFut() && !F('tangle_bridge') && !F('tangle_fb'), model3d(K) { tgFrag3d(K, 0, -20, 0, 1.2); } },
    ...tgTockPair({ x: 900, y: 300, cond: () => TG.tockAt === 'tangle_river' }),
  ],
  zones: [{ x1: 250, x2: 700, cond: () => tgNow() && !F('tangle_jam_seen') && F('tangle_bell'), enter() { tgJamCutscene(); } }],
  sets: { past(K, p) { tgRiverSet(K, p, 'past'); }, now(K, p) { tgRiverSet(K, p, 'now'); }, future(K, p, k) { tgRiverSet(K, p, k); } },
});
function tgRiverSet(K, p, kind) {
  tgWorld(K, p, kind, { x1: 0, x2: 2400, sunX: 1200 });
  K.water({ x1: -1200, x2: 3600, y: 520, z1: -3000, z2: 300, col: kind === 'future' && !tgBright() ? '#4a1a28' : kind === 'past' ? '#5aa0a0' : '#3aa8d8', amp: 5, deep: kind === 'future' ? '#1a0a10' : '#1a4a6a' });
  if (kind === 'future' && !tgBright()) K.motes({ x1: 760, x2: 1640, y1: 470, y2: 540, z1: -300, z2: 200, n: 40, kind: 'rise', col: '#ff6a4a', size: 6 });
  for (const [x1, x2] of [[0, 760], [1640, 2400]]) for (let i = 0; i < 5; i++) K.rock({ x: x1 === 0 ? 740 + i * 10 : 1660 - i * 10, y: 500 + i * 12, z: -200 + i * 90, s: 1.3, col: kind === 'future' ? '#4a4a58' : '#8a8a8a' });
  const brCol = kind === 'future' && !tgBright() ? '#5a5e70' : kind === 'bright' ? '#cdeee4' : '#c9a080';
  if (kind === 'past') {
    // founders surveying the river; the first pylons going in
    for (const x of [980, 1420]) { K.cyl({ x, y: 560, z: -200, r: 30, h: 160, col: p.stone, tex: 'stone' }); for (let k = 0; k < 4; k++) K.cyl({ x: x - 40 + k * 26, y: 560, z: -130, r: 5, h: 220, col: p.woodDk }); }
    K.box({ x: 600, y: 460, w: 90, h: 40, d: 60, z: -160, col: p.wood, tex: 'planks' }); K.cyl({ x: 640, y: 420, z: -160, r: 2, h: 70, col: p.woodDk }); K.box({ x: 640, y: 350, w: 30, h: 20, d: 20, z: -160, col: p.metal, metal: 0.6 });
    K.boat({ x: 1900, y: 525, z: -600, w: 180, d: 70, col: '#8a5a32', mastH: 0, mast: false });
  } else {
    // the drawbridge: stone pylons, the gearhouse in the middle, two leaves
    // (each pylon is a low foot under the road with its tower behind the walking line: as one block 100 high across
    // the road, it swallowed the player to the hair on the way to the bridge)
    for (const x of [760, 1640]) { K.box({ x, y: 560, w: 80, h: 97, d: 260, z: -60, col: brCol, tex: 'stone', tile: 50, metal: kind === 'future' ? 0.3 : 0 }); K.box({ x, y: 464, w: 80, h: 104, d: 176, z: -102, col: brCol, tex: 'stone', tile: 50, metal: kind === 'future' ? 0.3 : 0 }); }
    const fixed = F('tangle_bridge');
    if (fixed) {
      // (the deck's top is the walking line: it used to be 4 above it. The rail runs along the far side only; on the
      // near side a low kerb, so nobody's legs are hidden)
      K.box({ x: 1200, y: 478, w: 880, h: 18, d: 120, z: 0, col: kind === 'future' && !tgBright() ? '#4a4e5e' : '#a87a4c', tex: kind === 'future' ? 'metal' : 'planks', tile: 60, metal: kind === 'future' ? 0.4 : 0 });
      K.box({ x: 1200, y: 430, w: 880, h: 6, d: 6, z: -58, col: brCol, metal: 0.5 }); for (let x = 780; x < 1640; x += 44) K.box({ x, y: 460, w: 4, h: 32, d: 4, z: -58, col: brCol, metal: 0.5 });
      K.box({ x: 1200, y: 460, w: 880, h: 6, d: 6, z: 58, col: brCol, metal: 0.5 });
      K.box({ x: 1200, y: 560, w: 90, h: 90, d: 200, z: -40, col: brCol, tex: 'stone' });
      // the gearhouse on top of the middle pylon (behind the walkway)
      K.box({ x: 1200, y: 462, w: 130, h: 110, d: 90, z: -120, col: kind === 'future' && !tgBright() ? '#3a3e4c' : '#e8c890', tex: kind === 'future' ? 'metal' : 'planks', metal: kind === 'future' ? 0.4 : 0 }); K.roof({ x: 1200, y: 352, z: -120, w: 140, h: 50, d: 100, col: kind === 'future' && !tgBright() ? '#22242e' : p.roof[0] });
      tgGear(K, { x: 1200, y: 400, z: -74, r: 30, col: p.metal, spin: kind === 'future' && !tgBright() ? 0.4 : 0.6 });
      if (kind === 'future' && !tgBright()) { tgBanner(K, 900, 420, -60, p, 'future'); tgBanner(K, 1500, 420, -60, p, 'future'); K.box({ x: 1200, y: 352 - 60, w: 50, h: 8, d: 2, z: -70, col: '#ff3a3a', glow: 2, cast: false }); }
    } else if (kind === 'now') {
      // both leaves raised and jammed
      for (const [x, dir] of [[800, -1], [1600, 1]]) { const leaf = K.group({ x, y: 460, z: 0 }); const b = K.box({ parent: leaf, x: dir * -210, y: 9, w: 420, h: 18, d: 120, col: '#a87a4c', tex: 'planks', tile: 60 }); leaf.rotation.z = -dir * 1.15; }   // raised (with the sign the other way round, both leaves hung down into the river)
    } else {
      // future, unfixed: the bridge fell long ago; ruins stick out of the goo, and a fragment glints on the middle pylon
      K.box({ x: 1200, y: 600, w: 90, h: 300, d: 120, z: -40, col: '#4a4a58', tex: 'stone' });
      for (const [x, r] of [[900, 0.5], [1450, -0.4]]) { const b = K.box({ x, y: 540, w: 260, h: 18, d: 110, z: 0, col: '#3a3440', tex: 'planks' }); b.rotation.z = r; }
      K.glow({ x: 1200, y: 280, z: 20, r: 80, col: '#ffe6a0', opacity: 0.4, pulse: 2 });
    }
    // Ned's control hut on the left bank
    K.box({ x: 560, y: 460, w: 120, h: 130, d: 100, z: -200, col: kind === 'future' ? '#3a3e4c' : '#f8e6a8', tex: kind === 'future' ? 'metal' : 'planks', tile: 50 }); K.roof({ x: 560, y: 330, z: -200, w: 130, h: 50, d: 110, col: p.roof[0] });
    K.window({ x: 560, y: 380, z: -148, w: 40, h: 40, lit: true, frame: p.trim });
  }
  tgBuilding(K, p, kind, { x: 250, w: 280, h: 230, i: 3, z: -360 }); tgBuilding(K, p, kind, { x: 2150, w: 300, h: 250, i: 1, z: -360, door: false });
  tgClutter(K, p, kind, 0, 740, { skip: [[440, 720]] }); tgClutter(K, p, kind, 1660, 2400);
  for (const L of [[320, true], [1900, true]]) tgLamp(K, p, kind, L[0], -40, L[1]);
  tgFore(K, p, kind, 0, 700); tgFore(K, p, kind, 1700, 2400);
}

// ============================================================
// SCENES (2): Tockspire Yard, the Guildhall, the Tockspire, the Strongroom,
// the Gearworks Run (chase), the Heart of the Clock (boss), the Belfry
// ============================================================

// ---------- slow-aware hazards (they use their own clocks, advanced by the slowed dt) ----------
// a platform that moves on its own clock: kind 'sin' (ax/ay) or 'circle' (cx, cy, r, ph)
function tgMover(p, o) {
  if (p.x0 == null) { p.x0 = p.x; p.y0 = p.y; }
  return { t: 0, plat: p, update(dt) { if (o.stop && o.stop()) return; this.t += dt; const ox = p.x; let nx, ny;
      if (o.circle) { const a = this.t * o.spd + (o.ph || 0); nx = o.cx + Math.cos(a) * o.r - p.w / 2; ny = o.cy + Math.sin(a) * o.r; }
      else { const s = Math.sin(this.t * o.spd + (o.ph || 0)); nx = p.x0 + s * (o.ax || 0); ny = p.y0 + s * (o.ay || 0); }
      p.x = nx; p.y = ny; if (P.onGround && P.plat === p && !P.climb) { P.x += nx - ox; P.y = ny; } }, draw() { } };
}
function tgPend(ax, ay, len, amp, spd, ph, o = {}) {
  return { x: ax, y: ay, t: 0, a: 0, r: o.r || 28, update(dt) { if (o.stop && o.stop()) return; this.t += dt; this.a = Math.sin(this.t * spd + ph) * (o.amp ? o.amp() : amp); const bx = ax + Math.sin(this.a) * len, by = ay + Math.cos(this.a) * len; if (hitCircle(bx, by, this.r)) hurt(bx, 1.1); },
    draw(c) { const bx = ax + Math.sin(this.a) * len, by = ay + Math.cos(this.a) * len; c.lineWidth = 6; c.strokeStyle = INK; c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke(); circ(c, bx, by, this.r); fs(c, '#e0b04e'); },
    model3d(K, h) { const g = K.group({ x: 0, y: 0, z: 0, dynamic: true }); K.cyl({ parent: g, x: 0, y: len, r: o.rod || 5, h: len, col: '#8a6a3a', metal: 0.7, rough: 0.35 }); K.cyl({ parent: g, x: 0, y: len + 10, r: this.r, h: 20, col: '#e0b04e', metal: 0.85, rough: 0.25, rx: Math.PI / 2, seg: 28 }).position.set(0, -len, 0); K.torus({ parent: g, x: 0, y: len, r: this.r, t: 3, col: '#8a6a3a', metal: 0.8 }); K.sphere({ parent: g, x: 0, y: 0, r: 10, col: '#3a3440', metal: 0.6 }); if (o.star) K.picture({ parent: g, x: 0, y: len, z: 11, w: this.r * 1.2, h: this.r * 1.2, alpha: true, key: 'tgpstar', draw(c, w, hh) { c.fillStyle = '#7a4a2a'; star(c, w / 2, hh / 2, w * 0.4, w * 0.18); c.fill(); } }); return (t, dt, hz) => { g.rotation.z = hz.a; }; } };
}
// a piston that slams down from top to bot
function tgPiston(x, top, bot, w, spd, ph) {
  return { kind: 'piston', x, y: top, t: ph || 0, update(dt) { this.t += dt * spd; const k = (this.t % 2) / 2; const s = k < 0.15 ? k / 0.15 : k < 0.35 ? 1 : k < 0.75 ? 1 - (k - 0.35) / 0.4 : 0; this.y = top + (bot - top) * s; if (P.x > x - w / 2 - 12 && P.x < x + w / 2 + 12 && P.y - PH < this.y && P.y > this.y - 40) hurt(x + (P.x < x ? 1 : -1), 0.7); },
    draw(c) { rr(c, x - w / 2, this.y - 40, w, 40, 4); fs(c, '#8a92a4'); },
    model3d(K, h) { const g = K.group({ x: 0, y: 0 }); K.box({ parent: g, x: 0, y: 0, w, h: 40, d: 70, col: '#5a5e70', metal: 0.7, rough: 0.35, r: 4 }); K.box({ parent: g, x: 0, y: -40, w: 16, h: 500, d: 16, col: '#9aa2b4', metal: 0.85 }); K.box({ parent: g, x: 0, y: 2, w: w - 8, h: 4, d: 72, col: '#ff3a3a', glow: 1.6, cast: false }); } };
}
// a steam vent that blasts upward on a timer
function tgVent(x, y, spd, ph) {
  return { kind: 'vent', x, y, t: ph || 0, on: false, update(dt) { this.t += dt * spd; const k = this.t % 3; this.on = k > 2 && k < 2.9; if (this.on && P.x > x - 26 && P.x < x + 26 && P.y > y - 170) hurt(x + (P.x < x ? 1 : -1), 0.7); },
    draw(c) { if (this.on) { c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(x - 22, y - 170, 44, 170); } },
    model3d(K, h) { K.box({ x: 0, y: 0, w: 60, h: 14, d: 60, col: '#3a3a48', metal: 0.6 }); K.box({ x: 0, y: -14, w: 40, h: 4, d: 40, col: '#ff3a3a', glow: 1.4, cast: false }); const plume = K.group({ x: 0, y: 0, dynamic: true }); for (let i = 0; i < 6; i++) K.sphere({ parent: plume, x: Math.sin(i * 2) * 6, y: -20 - i * 26, r: 18 + i * 3, col: '#f4f4f8', basic: true, opacity: 0.55, cast: false }); return (t, dt, hz) => { plume.visible = hz.on; plume.scale.set(1, hz.on ? 1 + Math.sin(t * 30) * 0.06 : 1, 1); }; } };
}
// a clockwork guard who marches back and forth
function tgGuard(x1, x2, y, spd) {
  return Object.assign(patrol(x1, x2, y, spd, (c) => { rr(c, -18, -110, 36, 110, 8); fs(c, '#9aa2b4'); }, 22), { model3d(K, h) { const u = tgRobot3d(K, { guard: true }); return (t, dt, hz) => u(t, dt, { moving: true, face: hz.dir }); } });
}
// cogs thrown by Tock (boss)
function tgCogs() {
  return { list: [], x: 0, y: 0, update(dt) { for (const c of this.list) { c.vy += 900 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.rot += dt * 8; if (c.y > 812) { c.y = 812; c.vy = -Math.abs(c.vy) * 0.35; c.vx *= 0.7; c.b = (c.b || 0) + 1; } if (!c.dead && hitCircle(c.x, c.y, 16)) { hurt(c.x, 0.9); c.dead = true; } } this.list = this.list.filter((c) => !c.dead && (c.b || 0) < 3 && c.x > -50 && c.x < 1700); },
    throwAt(x, y, tx, ty, t) { const vx = (tx - x) / t, vy = (ty - y - 0.5 * 900 * t * t) / t; this.list.push({ x, y, vx, vy, rot: 0 }); sfx('whoosh'); },
    draw(c) { for (const k of this.list) gearShape(c, k.x, k.y, 14, 8, k.rot, '#c9a24a'); },
    model3d(K, h) { const pool = []; for (let i = 0; i < 8; i++) { const g = tgGear(K, { x: 0, y: 0, r: 15, teeth: 8, col: '#e0b04e', d: 6, dynamic: true }); g.visible = false; pool.push(g); } return (t, dt, hz) => { pool.forEach((g, i) => { const c = hz.list[i]; g.visible = !!c; if (c) { g.position.set(c.x, -c.y, 20); g.rotation.z = -c.rot; } }); }; } };
}

// ---------- TOCKSPIRE YARD (the far bank) ----------
tgScene('tangle_yard', {
  name: 'Tockspire Yard', w: 2000, grounds3: { past: 'grass', now: 'grass', future: 'metal', bright: 'grass' },
  get h() { return 540; },
  exits: { left: { to: 'tangle_river', spawn: { x: 2250, y: 460 } } },
  pickups: [
    { key: 'tangle_lunch_pk', item: 'tangle_lunch', x: 420, y: 430, cond: tgNow, onGet() { setF('tangle_lunch_got'); } },
    { key: 'tangle_mouse_pk', item: 'tangle_mouse', x: 260, y: 430, cond: () => tgFut() && S.stamps.includes('tangle') },
    tgCoin('y1', 900, 400, tgPast), tgCoin('y2', 1100, 400, tgNow), tgCoin('y3', 700, 400, tgFut), tgCoin('y4', 1800, 400, () => true),
  ],
  hazards() { return tgFut() && !tgBright() ? [tgGuard(520, 1050, 460, 85)] : []; },
  actors: [
    { name: 'Tockspire', x: 1500, y: 460, w: 110, h: 160, cond: tgFut, door: 'tangle_spire', spawn: { x: 120, y: 1920 }, get hint() { return tgBright() ? 'Go in: Tockspire Gardens' : 'Go in: the Tockspire'; },
      lock: () => (hasPower('tangle_slow') ? null : 'You peek inside. Gears whirl so fast they blur, and pendulums swing like giant scythes. Nobody could climb that… unless time itself slowed down. (Ottilie said to meet the apprentice on Founding Day.)') },
    { name: 'Gearworks', x: 1850, y: 460, w: 100, h: 150, cond: () => tgFut() && F('tangle_chase_done'), door: 'tangle_run', spawn: { x: 200, y: 460 }, hint: 'Gearworks Run (time trial)' },
    { name: 'Strongroom sign', x: 1520, y: 460, w: 70, h: 100, cond: () => !tgFut(), use: (id) => { if (id !== 'tangle_key' && id !== 'tangle_oldkey') return false; say(tgPast() ? [[null, 'The Time-Lock isn’t fitted yet. Master Hollis is still polishing it in the square.']] : [[null, 'Today the famous Time-Lock sits behind thick museum glass. No key is getting anywhere near it.'], ['me', 'Then this key has to travel to a time when the lock is out in the open.']]); return true; }, read: () => (tgPast() ? { title: 'A builder’s sign', style: 'sign', text: 'FOUNDERS’ STRONGROOM (under construction). Time-Lock by Master Hollis. It opens only for its own key, aged by honest time. No shortcuts!' } : { title: 'Historic Site', style: 'sign', text: 'THE FOUNDERS’ STRONGROOM. Built on Founding Day. Never opened! Its famous Time-Lock only opens for a key that has truly lived three hundred years, and the key was lost on Founding Day. Locksmiths have cried here. (The lock is kept behind glass. Please do not tap.)' }) },
    { name: 'Miller Agnes', x: 900, y: 460, look: { skin: '#f8dcc0', hair: 'bun', hairColor: '#e8e8f0', hat: 'bandana', hatColor: '#b0503a', shirt: '#e2c99a', pattern: 'plain', extra: 'apron', extraColor: '#fff3d6', pants: '#7a5238', body: 'round', eyes: 'happy' }, cond: tgPast, talk: () => tgMenu('Miller Agnes', [
      { id: 'ag1', q: 'What’s that big stone building?', a: [['Miller Agnes', 'The Founders’ Strongroom! Master Hollis put a Time-Lock on it. Says it can tell how old a key is by how it FEELS. Like me with bread.']] },
      { id: 'ag2', q: 'Nice windmill!', a: [['Miller Agnes', 'She grinds flour for the whole town. And on windy days, she grinds my patience.', { mood: 'happy' }]] },
      { id: 'ag3', q: 'Seen anyone strange today?', a: [['Miller Agnes', 'A tall fellow in a top hat with a CLOCK for a face. Asked me what year it was. I told him: “Year One, dear. Today’s Founding Day.” He laughed like a squeaky hinge.']] },
    ], 'Bye, Agnes!'), voice: 1.1 },
  ],
  sets: { past(K, p) { tgYardSet(K, p, 'past'); }, now(K, p) { tgYardSet(K, p, 'now'); }, future(K, p, k) { tgYardSet(K, p, k); } },
});
function tgYardSet(K, p, kind) {
  tgWorld(K, p, kind, { x1: 0, x2: 2000, sunX: 1400 });
  K.water({ x1: -1600, x2: 200, y: 520, z1: -3000, z2: 300, col: kind === 'future' && !tgBright() ? '#4a1a28' : '#3aa8d8', amp: 5, deep: '#1a2a3a' });
  // the Strongroom (past: half-built; now: sealed relic; future: swallowed by the Tockspire)
  if (kind !== 'future') { K.box({ x: 1560, y: 460, w: 280, h: kind === 'past' ? 120 : 180, d: 200, z: -260, col: p.stone, tex: 'stone', tile: 60 }); K.box({ x: 1560, y: 460, w: 70, h: 110, d: 8, z: -158, col: kind === 'past' ? p.wood : '#7a7a86', metal: kind === 'past' ? 0 : 0.6 }); tgClock(K, { x: 1560, y: 400, z: -152, r: 14, face: '#fff6e0', rim: p.metal, stuck: true }); }
  if (kind === 'past') {
    for (let i = 0; i < 5; i++) K.box({ x: 1440 + i * 60, y: 340 - (i % 2) * 20, w: 50, h: 24, d: 40, z: -180, col: p.stone, tex: 'stone' });
    const wm = K.group({ x: 1100, y: 460, z: -420 }); K.cyl({ parent: wm, x: 0, y: 0, r: 110, rt: 70, h: 360, col: '#e2c99a', tex: 'plain' }); K.cone({ parent: wm, x: 0, y: -360, r: 90, h: 120, col: '#8a4a2a', tex: 'shingle' });
    const sails = K.group({ parent: wm, x: 0, y: -330, z: 100, dynamic: true }); for (let i = 0; i < 4; i++) { const s = K.box({ parent: sails, x: 0, y: 0, w: 50, h: 300, d: 4, col: '#f0dfbe', tex: 'fabric', tile: 30 }); s.geometry.translate(0, 150, 0); s.rotation.z = i * Math.PI / 2; }
    K.anim((t) => { sails.rotation.z = t * 0.6 * worldTimeScale(); });
    for (let i = 0; i < 6; i++) K.box({ x: 300 + i * 120, y: 460, w: 60, h: 30, d: 40, z: -120 - (i % 2) * 50, col: '#e0c060', r: 10, rough: 1 });
  } else if (kind === 'now') {
    const wt = K.group({ x: 1100, y: 460, z: -400 }); for (const [dx, dz] of [[-60, -60], [60, -60], [-60, 60], [60, 60]]) K.cyl({ parent: wt, x: dx, y: 0, z: dz, r: 7, h: 300, col: '#9aa2b4', metal: 0.6 }); K.cyl({ parent: wt, x: 0, y: -300, r: 110, h: 140, col: '#bfe3f0', metal: 0.3 }); K.cone({ parent: wt, x: 0, y: -440, r: 120, h: 60, col: '#5a8ad0' }); tgSign(K, { parent: wt, x: 0, y: -370, z: 112, w: 180, h: 34, text: 'TANGLEWATCH', bg: '#5a8ad0', fg: '#fff' });
    for (let i = 0; i < 4; i++) K.tree({ x: 250 + i * 260, y: 460, z: -250 - (i % 2) * 80, s: 0.9, col: p.leaf });
    K.box({ x: 420, y: 460, w: 110, h: 30, d: 50, z: -40, col: p.wood, tex: 'planks' }); for (const k of [-1, 1]) K.box({ x: 420 + k * 44, y: 460, w: 6, h: 30, d: 44, z: -40, col: '#3a4a5a' });
  } else {
    // the Tockspire: a tower of chrome and gears rising out of sight
    const tx = 1500, tz = -260, B = kind === 'bright';
    K.light({ x: tx, y: 300, z: tz + 260, col: B ? '#fff0d0' : '#ff8070', int: 1.6, dist: 600 }); K.box({ x: tx, y: 460, w: 320, h: 900, d: 260, z: tz, col: B ? '#cdeee4' : '#5a5e70', tex: B ? 'plain' : 'metal', tile: 120, metal: B ? 0 : 0.5 });
    for (let i = 0; i < 6; i++) K.box({ x: tx, y: 400 - i * 140, w: 340, h: 12, d: 280, z: tz, col: B ? '#3ac8b0' : '#ff3a3a', glow: B ? 0.3 : 1.8 });
    for (const [gx, gy, r, sp] of [[tx - 180, 200, 70, 0.8], [tx + 190, 120, 90, -0.6], [tx - 160, -20, 50, 1.4]]) tgGear(K, { x: gx, y: gy, z: tz + 120, r, col: B ? '#ffd25a' : '#9aa2b4', spin: sp, d: 20 });
    tgClock(K, { x: tx, y: 120, z: tz + 132, r: 60, face: B ? '#fffbe8' : '#1a1a22', ink: B ? '#3a2a20' : '#ff4a4a', eye: !B, rim: B ? '#ffd25a' : '#9aa2b4', speed: 0.2 });
    K.box({ x: tx, y: 460, w: 120, h: 170, d: 10, z: tz + 132, col: B ? '#3ac8b0' : '#1a1a22', metal: 0.4 }); K.box({ x: tx, y: 290, w: 130, h: 8, d: 14, z: tz + 134, col: B ? '#ffd25a' : '#ff3a3a', glow: 2, cast: false });
    tgSign(K, { x: tx, y: 250, z: tz + 136, w: 220, h: 30, text: B ? 'TOCKSPIRE GARDENS' : 'THE TOCKSPIRE · KEEP OUT', bg: B ? '#ffd25a' : '#1a1018', fg: B ? '#3a2a20' : '#ff5a5a', glow: B ? 0 : 1 });
    if (B) for (let i = 0; i < 8; i++) K.bush({ x: tx - 150 + (i % 4) * 100, y: 400 - Math.floor(i / 4) * 280, z: tz + 140, s: 0.7, col: '#4ac06a', flowers: '#ff8fb8' });
    // the Gearworks shed
    K.box({ x: 1850, y: 460, w: 160, h: 170, d: 120, z: -160, col: B ? '#e0f2fa' : '#2a2c38', metal: 0.4 }); K.box({ x: 1850, y: 460, w: 90, h: 140, d: 8, z: -98, col: '#1a1a22' }); tgGear(K, { x: 1850, y: 260, z: -96, r: 30, col: B ? '#ffd25a' : '#9aa2b4', spin: 1 });
    if (!B) { tgBanner(K, 1260, 400, -140, p, 'future'); tgBanner(K, 1740, 400, -140, p, 'future'); }
  }
  tgClutter(K, p, kind, 200, 1300);
  for (const L of [[600, true], [1300, true]]) tgLamp(K, p, kind, L[0], -40, L[1]);
  tgFore(K, p, kind, 200, 2000);
}

// ---------- THE GUILDHALL ----------
tgScene('tangle_guild', {
  name: 'The Guildhall', w: 1500, floorZ: [-260, 140], grounds3: { past: 'carpet', now: 'tile', future: 'metal', bright: 'tile' },
  key: () => [F('tangle_watchword')].map(Number).join(''),
  walls: [{ x1: 1150, x2: 1180, top: -600, cond: () => !(tgPast() && F('tangle_watchword')) }],
  hopBlock: [{ x1: 1180, x2: 1500, msg: 'Better not hop from inside the vault. In other times this room is sealed up tight!' }],
  plats: [
    // (the set builds these three archive shelves itself, behind the walking line)
    { x: 220, y: 360, w: 120, s: 'shelf', cond: tgFut, model3d() { } }, { x: 370, y: 260, w: 110, s: 'shelf', cond: tgFut, model3d() { } }, { x: 220, y: 160, w: 120, s: 'shelf', cond: tgFut, model3d() { } },
  ],
  pickups: [
    tgFragPick('tangle_frag_c_pk', 'tangle_frag_c', 'tangle_fc', 1340, 400, tgPast),
    { key: 'secret_tangle_file2', secret: true, x: 280, y: 118, cond: tgFut, draw(c) { rr(c, -16, -12, 32, 24, 3); fs(c, '#e8e2d4'); c.fillStyle = '#3a3440'; c.fillRect(-10, -6, 20, 3); c.fillRect(-10, 0, 14, 3); }, onGet() { sagaFile('tangle_file2'); tgLater(() => say([[null, 'Tucked behind the top shelf: a page torn from a notebook, covered in tiny ticking handwriting. It’s Mister Tock’s! It smells of pears.']]), 200); } },
    tgCoin('g1', 410, 210, tgFut), tgCoin('g2', 700, 400, tgNow), tgCoin('g3', 1440, 400, tgPast),
  ],
  actors: [
    { name: 'Back to Clocksquare', x: 90, y: 460, w: 90, h: 140, door: 'tangle_square', spawn: { x: 1980, y: 460 }, hint: 'Out to Clocksquare' },
    { name: 'Brother Whitlock', x: 1030, y: 460, look: TG_LOOK.whitlock, cond: tgPast, talk: () => tgWhitlockTalk(), voice: 0.7 },
    { name: 'Watchword Lock', x: 1110, y: 420, w: 60, h: 120, cond: tgPast, puzzle: () => tgDialPuzzle(), get hint() { return F('tangle_watchword') ? 'The vault door (open)' : 'The vault’s watchword lock'; } },
    { name: 'Guild Roll', x: 560, y: 380, w: 120, h: 150, cond: tgPast, read: { title: 'The Guild Roll, Founding Day', style: 'book', text: 'MASTERS: Hollis (bells, locks, pendulums), Peverell (springs), Marchbank (cuckoos, regrettably).\nJOURNEYMEN: Pell, Ashdown, Fitch.\nAPPRENTICES: Tilly, called “Sprocket” (age 9). Note from Master Hollis: will be the best of us. Do not tell her. Her head is big enough.' } },
    { name: 'Dr. Hesper Dial', x: 520, y: 460, look: TG_LOOK.hesper, cond: tgNow, talk: () => tgHesperTalk(), voice: 1.15 },
    { name: 'Babylonian Tablet', x: 740, y: 420, w: 80, h: 100, cond: tgNow, talk: () => tgTabletTalk() },
    { name: 'Lost Apprentice Notice', x: 450, y: 400, w: 60, h: 110, cond: tgNow, hint: 'A faded notice in a frame', read: { title: 'Exhibit: The Lost Apprentice', style: 'paper', text: 'A chalk sketch of a tiny bell, no bigger than an egg. In the corner, in a child’s handwriting: “Founding Day. Age 9.”\n*MISSING, since the evening of Founding Day:* the Guild’s youngest apprentice. She was polishing the new Time-Bell when it rang for the very first time. One BONG, and she was gone.\nMaster Hollis searched for a year. He kept her workbench just as she left it.\n(Somebody has drawn a small star in the margin.)' } },
    { name: 'Seconds Pendulum', x: 300, y: 420, w: 80, h: 160, cond: tgNow, read: { title: 'Exhibit: The Seconds Pendulum', style: 'sign', text: 'Watch it swing! This pendulum is almost exactly ONE METRE long, so each swing takes ONE SECOND.\nA scientist named Galileo noticed that a swinging lamp in a cathedral always took the same time per swing, big swing or small. Clockmakers have used pendulums ever since.\nLonger pendulum = slower swing. Shorter = faster.' } },
    { name: 'Sundial Exhibit', x: 920, y: 420, w: 80, h: 100, cond: tgNow, read: { title: 'Exhibit: Sundials', style: 'sign', text: 'The oldest clocks used SHADOWS. The pointer on a sundial is called a GNOMON.\nIn the northern half of the world, the gnomon must point to TRUE NORTH (toward the North Star). Then its shadow points north at noon, and moves like a clock hand all day.\nA sundial pointing the wrong way tells the wrong time. Very confidently.' } },
    { name: 'Escapement Model', x: 1060, y: 420, w: 80, h: 120, cond: tgNow, read: { title: 'Exhibit: The Escapement', style: 'sign', text: 'Why does a clock go TICK-TOCK? Meet the ESCAPEMENT.\nThe gears want to spin all at once. The ANCHOR rocks with the pendulum, and its two hooks (PALLETS) catch the ESCAPE WHEEL’s teeth: one tooth escapes each swing. Tick! Tock!\nWithout it, a clock would unwind in one big WHIRRR.' } },
    { name: 'Watchword Plaque', x: 680, y: 400, w: 120, h: 120, cond: tgFut, talk: () => tgPlaqueTalk() },
  ],
  sets: { past(K, p) { tgGuildSet(K, p, 'past'); }, now(K, p) { tgGuildSet(K, p, 'now'); }, future(K, p, k) { tgGuildSet(K, p, k); } },
});
function tgGuildSet(K, p, kind) {
  tgRoom(K, p, kind, 1500, { wall: kind === 'past' ? '#7a4a3a' : kind === 'now' ? '#e8e0f4' : null });
  const zb = -250;
  K.box({ x: 90, y: 460, w: 90, h: 150, d: 20, z: zb + 20, col: p.woodDk, tex: 'planks' });
  // columns, arches, a big round window with a clock in it
  // (no column in the middle bay: one stood in front of the great clock, another in front of the Guild Roll)
  for (const x of [200, 380, 860, 1010]) { K.cyl({ x, y: 460, z: zb + 40, r: 16, h: 400, col: kind === 'future' ? '#4a4e5e' : p.trim, tex: 'stone', tile: 50 }); }
  tgClock(K, { x: 760, y: 170, z: zb + 24, r: 70, roman: true, face: kind === 'future' ? '#1a1a22' : p.trim, ink: kind === 'future' ? '#ff4a4a' : '#3a2a20', rim: p.metal, eye: kind === 'future' && !tgBright(), glow: 0.3, speed: 0.05 });
  // the vault partition and its door
  const open = kind === 'past' && F('tangle_watchword');
  // (open: a doorway through the partition. It used to stay a solid wall that the player walked straight through,
  // with the three dials of the lock left hanging in the air)
  const part = { col: kind === 'future' ? '#3a3e4c' : p.stone, tex: 'stone', tile: 60 };
  if (open) { K.box({ x: 1165, y: 460, w: 40, h: 500, d: 170, z: -125, ...part }); K.box({ x: 1165, y: 290, w: 40, h: 330, d: 130, z: 25, ...part }); }
  else K.box({ x: 1165, y: 460, w: 40, h: 500, d: 300, z: -60, ...part });
  if (!open) { K.box({ x: 1110, y: 460, w: 70, h: 140, d: 14, z: -10, col: kind === 'past' ? '#8a6a3a' : '#7a7a86', metal: 0.6, rough: 0.35, r: 4 }); }
  if (kind === 'past' && !open) { for (let i = 0; i < 3; i++) K.cyl({ x: 1110, y: 360 - i * 30 + 15, z: 0, r: 13, h: 6, col: p.metal, metal: 0.7, rx: Math.PI / 2 }).position.set(1110, -(380 - i * 30), 0); }
  // inside the vault: shelves of treasures
  for (let s = 0; s < 3; s++) K.box({ x: 1340, y: 420 - s * 80, w: 240, h: 8, d: 60, z: zb + 50, col: p.woodDk });
  for (let i = 0; i < 6; i++) tgClock(K, { x: 1250 + (i % 3) * 90, y: 380 - Math.floor(i / 3) * 80, z: zb + 60, r: 18, face: p.trim, rim: p.metal });
  if (kind === 'now') {
    // museum: glass cases, the tablet, ropes
    for (const x of [740, 920, 1060]) { K.box({ x, y: 460, w: 90, h: 80, d: 70, z: -60, col: '#3a3440', r: 4 }); K.box({ x, y: 380, w: 86, h: 70, d: 66, z: -60, col: '#cfefff', opacity: 0.25, metal: 0.4, rough: 0.05, cast: false }); }
    K.box({ x: 740, y: 368, w: 50, h: 44, d: 10, z: -60, col: '#c8a070' }); K.picture({ x: 740, y: 346, z: -54, w: 46, h: 40, res: 3, key: 'tgtablet', draw(c, w, h) { c.fillStyle = '#c8a070'; c.fillRect(0, 0, w, h); c.fillStyle = '#6a4a2a'; c.font = '700 8px Nunito, sans-serif'; c.fillText('▼ ◀ ▼▼', 6, 14); c.fillText('◀◀ ▼▼▼', 6, 26); c.fillText('▼▼▼▼▼', 6, 36); } });
    tgSundial3dStatic(K, 920, 376, -60); tgGear(K, { x: 1060, y: 345, z: -60, r: 24, teeth: 15, spin: 0.6, col: p.metal });
    // the framed notice about the lost apprentice (a story prop: it foreshadows who Ottilie is)
    K.box({ x: 450, y: 392, w: 64, h: 86, d: 6, z: zb + 30, col: p.woodDk });
    K.picture({ x: 450, y: 349, z: zb + 34, w: 54, h: 74, res: 3, key: 'tgmissing', draw(c, w, h) { c.fillStyle = '#f1e2bf'; c.fillRect(0, 0, w, h); c.fillStyle = '#8a3a2a'; c.font = '800 9px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('MISSING', w / 2, 12); c.strokeStyle = '#5a4a3a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(w / 2 - 11, 44); c.quadraticCurveTo(w / 2 - 11, 22, w / 2, 20); c.quadraticCurveTo(w / 2 + 11, 22, w / 2 + 11, 44); c.lineTo(w / 2 + 14, 47); c.lineTo(w / 2 - 14, 47); c.closePath(); c.stroke(); c.beginPath(); c.arc(w / 2, 50, 2.5, 0, TAU); c.stroke(); c.fillStyle = '#5a4a3a'; for (let i = 0; i < 3; i++) c.fillRect(8, 58 + i * 5, w - 16 - (i % 2) * 10, 1.5); } });
    const pend = K.group({ x: 300, y: 260, z: -80, dynamic: true }); K.cyl({ parent: pend, x: 0, y: 150, r: 2, h: 150, col: p.metal, metal: 0.7 }); K.sphere({ parent: pend, x: 0, y: 160, r: 14, col: '#e0b04e', metal: 0.85 }); K.anim((t) => { pend.rotation.z = Math.sin(t * Math.PI) * 0.3; }); K.box({ x: 300, y: 270, w: 124, h: 16, d: 30, z: -80, col: p.woodDk });
    for (const k of [-1, 1]) { K.box({ x: 300 + k * 56, y: 460, w: 8, h: 192, d: 10, z: -80, col: p.woodDk }); K.box({ x: 300 + k * 56, y: 460, w: 30, h: 8, d: 44, z: -80, col: p.woodDk }); }   // the stand it hangs from (the bar used to float)
    // (the rope barrier runs between the visitor and the cases: in front of the walking line, it crossed everyone's legs)
    for (let x = 640; x <= 1120; x += 120) { K.cyl({ x, y: 460, z: -18, r: 4, h: 50, col: p.metal, metal: 0.7 }); } K.rope({ pts: [[640, 412, -18], [760, 425, -18], [880, 412, -18], [1000, 425, -18], [1120, 412, -18]], r: 2, col: '#b0405a' });
  } else if (kind === 'past') {
    for (const bx of [250, 450, 650, 915]) tgBanner(K, bx, 280, zb + 30, p, 'past');
    K.box({ x: 560, y: 460, w: 140, h: 12, d: 80, z: -100, col: p.wood }); K.box({ x: 560, y: 360, w: 110, h: 130, d: 8, z: zb + 34, col: '#e8d8b0' });
    // the Guild Roll's writing (it was a blank board)
    K.picture({ x: 560, y: 295, z: zb + 38.6, w: 100, h: 120, res: 3, key: 'tgroll', alpha: true, draw(c, w, h) { c.fillStyle = '#5a3a22'; c.textAlign = 'center'; c.font = '800 10px Nunito, sans-serif'; c.fillText('THE GUILD ROLL', w / 2, 16); c.fillRect(14, 22, w - 28, 1.5); c.font = '800 7px Nunito, sans-serif'; c.textAlign = 'left'; ['MASTERS', 'JOURNEYMEN', 'APPRENTICES'].forEach((t, i) => { const y = 36 + i * 28; c.fillStyle = '#8a3a2a'; c.fillText(t, 12, y); c.fillStyle = 'rgba(90,58,34,.75)'; for (let k = 0; k < 2; k++) c.fillRect(12, y + 5 + k * 7, w - 24 - ((i + k) % 3) * 14, 2); }); } });
    K.light({ x: 600, y: 200, z: 80, col: '#ffc870', int: 1.4, dist: 600, flicker: true });
  } else {
    // ruined ministry: toppled shelves, paper drifts, the archive shelves you can climb
    for (const [x, y, w] of [[280, 360, 120], [425, 260, 110], [280, 160, 120]]) { K.box({ x, y: y + 16, w: w + 10, h: 16, d: 70, z: -40, col: p.woodDk, tex: 'planks' }); for (let b = 0; b < 4; b++) K.box({ x: x - w / 2 + 16 + b * 26, y, w: 18, h: 30, d: 40, z: -60, col: ['#5a4a3a', '#3a3e4c', '#7a5a3a'][b % 3] }); }
    K.box({ x: 340, y: 460, w: 20, h: 330, d: 70, z: -80, col: p.woodDk });
    if (!tgBright()) for (let i = 0; i < 10; i++) { const b = K.box({ x: 500 + i * 60, y: 460, w: 40, h: 4, d: 30, z: -40 + (i % 3) * 30, col: '#e8e2d4', cast: false }); b.rotation.y = i; }
    // the watchword plaque
    K.box({ x: 680, y: 470, w: 140, h: 150, d: 20, z: zb + 40, col: '#6a6a72', tex: 'stone' }); K.picture({ x: 680, y: 380, z: zb + 51, w: 120, h: 120, res: 3, key: 'tgplaque', draw(c, w, h) { tgDrawPlaque(c, w, h); } });
    K.light({ x: 680, y: 300, z: 120, col: tgBright() ? '#fff0c0' : '#ff7060', int: 1.3, dist: 500 });
  }
}
function tgSundial3dStatic(K, x, y, z) { K.cyl({ x, y, z, r: 30, h: 6, col: '#e8dccc', seg: 24 }); const g = K.extrude({ pts: [[0, 0], [26, 0], [0, -24]], d: 3, col: '#c9a24a', metal: 0.7 }); g.position.set(x - 6, -(y - 6), z); }

// ---------- THE TOCKSPIRE (future only): a gear-filled climb that needs Slow Tick ----------
const TG_SPIRE_CP = [[200, 1800], [680, 1360], [450, 920], [890, 590], [660, 480]];
tgScene('tangle_spire', {
  name: 'The Tockspire', w: 1000, h: 2000, eraLock: 'future', lockMsg: 'The Pocket Bell won’t ring inside the Tockspire. Tock built it out of stolen minutes.',
  grounds: [[0, 1000, 1920]], grounds3: { future: 'metal', bright: 'metal' }, floorZ: [-260, 140],
  get song() { return tgBright() ? 'tangle_bright' : 'tangle_future'; },
  plats: [
    { x: 120, y: 1800, w: 160, s: 'metal', cp: true, cond: () => true },
    { x: 330, y: 1690, w: 120, s: 'brass', cond: () => true },
    { x: 620, y: 1580, w: 180, s: 'metal', cond: () => true },
    { x: 820, y: 1470, w: 150, s: 'metal', cond: () => true },
    { x: 600, y: 1360, w: 170, s: 'metal', cp: true, cond: () => true },
    { x: 400, y: 1250, w: 140, s: 'metal', cond: () => true },
    { x: 220, y: 1030, w: 110, s: 'brass', cond: () => true },
    { x: 380, y: 920, w: 150, s: 'metal', cp: true, cond: () => true },
    { x: 600, y: 810, w: 110, s: 'brass', cond: () => true },
    { x: 760, y: 700, w: 110, s: 'brass', cond: () => true },
    { x: 820, y: 590, w: 150, s: 'metal', cp: true, cond: () => true },
    { x: 560, y: 480, w: 200, s: 'metal', cp: true, cond: () => true },
    { x: 330, y: 370, w: 120, s: 'brass', cond: () => true },
    { x: 0, y: 260, w: 330, s: 'metal', cp: true, cond: () => true, model3d() { } },
  ],
  pickups: [
    { key: 'secret_tangle_spire', secret: true, x: 930, y: 1420, cond: () => true, draw(c) { tgIcoSecret(c, '#ff8a8a'); }, onGet() { tgLater(() => say([[null, 'Wedged in a gear: Tock’s spare monocle, with a sticky note: “If found, return to Tock. Reward: one (1) minute.”']]), 200); } },
    tgCoin('sp1', 380, 1640, () => true), tgCoin('sp2', 700, 1530, () => true), tgCoin('sp3', 460, 1200, () => true), tgCoin('sp4', 270, 980, () => true), tgCoin('sp5', 650, 760, () => true), tgCoin('sp6', 380, 320, () => true),
  ],
  hazards() {
    const pl = this.plats; const B = tgBright();
    return [
      tgMover(pl[1], { ax: 120, spd: 2.4 }), tgMover(pl[6], { ay: 110, spd: 1.8 }), tgMover(pl[8], { ay: 50, spd: 2.6 }), tgMover(pl[9], { ay: 50, spd: 2.6, ph: Math.PI }), tgMover(pl[12], { ax: 110, spd: 2.6 }),
      tgPiston(935, 1260, 1470, 66, 0.9, 0.5),
      tgPend(690, 1140, 196, 1.0, 2.8, 0, { r: 26 }), tgPend(660, 250, 196, 0.95, 3.0, 1.2, { r: 26 }),
    ];
  },
  actors: [
    { name: 'Down to the Yard', x: 60, y: 1920, w: 80, h: 140, door: 'tangle_yard', spawn: { x: 1500, y: 460 }, hint: 'Back out to the Yard' },
    { name: 'Strongroom Door', x: 150, y: 260, w: 100, h: 150, door: 'tangle_vault', spawn: { x: 200, y: 460 }, hint: 'Up into the Strongroom' },
  ],
  onEnter() { lastEntry = { x: 200, y: 1800 }; TG.spCP = 0; if (!F('tangle_spire_hint')) { setF('tangle_spire_hint'); tgLater(() => say([['me', 'Whoa. Everything in here spins, swings or smashes.'], [null, 'Press Q to use Slow Tick. Moving platforms, pendulums and pistons slow down for 5 seconds. Climb to the Strongroom at the top!']]), 600); } },
  update(dt) {
    if (P.onGround && P.plat && P.plat.cp) { const i = this.plats.indexOf(P.plat); lastEntry = { x: P.plat.x + P.plat.w / 2, y: P.plat.y }; }
    if (!P.onGround && P.vy > 0 && P.y > lastEntry.y + 300 && !fade.dir) { toast('Whoops! Back to the last ledge.'); respawn(); }
  },
  set3dAll(K, p, k) {
    const B = k === 'bright';
    K.sky(B ? ['#9fe0f0', '#e8fff8'] : ['#08060c', '#2a0c14']);
    K.box({ x: 500, y: 2000, w: 1400, h: 2200, d: 30, z: -250, col: B ? '#d0ece6' : '#4a4458', tex: 'metal', tile: 160, metal: 0.1, rough: 0.7 }); for (let y = 1900; y > 0; y -= 160) for (let x = 40; x < 1000; x += 160) K.box({ x, y, w: 10, h: 10, d: 6, z: -232, col: B ? '#ffd25a' : '#8a6a3a', metal: 0.3 });
    for (const sx of [-20, 1020]) K.box({ x: sx, y: 2000, w: 40, h: 2200, d: 200, z: -150, col: B ? '#cdeee4' : '#5a5466', tex: 'metal', tile: 120, metal: 0.15, rough: 0.6 });
    // huge background gears turning (slowed by Slow Tick)
    const gs = [[200, 1500, 160, 0.3], [820, 1200, 200, -0.25], [300, 700, 180, 0.35], [760, 300, 150, -0.4], [500, 1000, 90, 0.7], [140, 300, 110, -0.5]];
    for (const [x, y, r, sp] of gs) tgGear(K, { x, y, z: -200, r, col: B ? '#ffd25a' : (r > 120 ? '#a07a3a' : '#c9a24a'), spin: sp, d: 24, metal: 0.35, rough: 0.5 }); for (const [x1, x2, y] of [[0, 1000, 1640], [0, 1000, 1040], [0, 1000, 420]]) K.cyl({ x: (x1 + x2) / 2, y: y + 500, z: -215, r: 10, h: 1000, col: B ? '#3ac8b0' : '#7a6a5a', metal: 0.3, rz: Math.PI / 2 }); K.rope({ pts: [[880, 0], [880, 1900]], r: 4, col: '#8a8a96' }); K.rope({ pts: [[100, 0], [100, 1700]], r: 4, col: '#8a8a96' });
    for (let y = 1900; y > 100; y -= 200) K.box({ x: 500, y, w: 1000, h: 8, d: 4, z: -232, col: B ? '#3ac8b0' : '#ff3a3a', glow: B ? 0.4 : 1.4, cast: false });
    // the static ledges get bolts and red edge-lights
    for (const pl of this.plats) if (!pl.cp && pl.s === 'metal') K.box({ x: pl.x + pl.w / 2, y: pl.y + 18, w: pl.w, h: 3, d: 98, col: B ? '#3ac8b0' : '#ff3a3a', glow: 1.2, cast: false });
    K.box({ x: 165, y: 272, w: 330, h: 14, d: 200, z: -40, col: B ? '#e8e0d0' : '#4a4e5e', tex: 'metal', metal: 0.4 });
    K.box({ x: 150, y: 260, w: 90, h: 140, d: 10, z: -120, col: B ? '#3ac8b0' : '#1a1a22', metal: 0.5 }); K.box({ x: 150, y: 116, w: 100, h: 8, d: 14, z: -118, col: B ? '#ffd25a' : '#ff3a3a', glow: 2, cast: false });
    tgSign(K, { x: 150, y: 96, z: -112, w: 150, h: 24, text: 'STRONGROOM ↑', bg: B ? '#ffd25a' : '#1a1018', fg: B ? '#3a2a20' : '#ff5a5a', glow: B ? 0 : 1 });
    K.box({ x: 60, y: 1920, w: 80, h: 130, d: 10, z: -140, col: '#1a1a22' });
    for (const [x, y] of [[300, 1700], [700, 1200], [300, 750], [600, 300]]) K.light({ x, y, z: 160, col: B ? '#fff0d0' : (y % 2 ? '#ffb080' : '#ff8060'), int: 1.9, dist: 800 });
    K.motes({ x1: 0, x2: 1000, y1: 200, y2: 1900, z1: -200, z2: 100, n: 90, kind: 'rise', col: B ? '#fff2a0' : '#ff7a4a', size: 5 });
  },
});

// ---------- THE STRONGROOM (future only) ----------
const [TG_TOCK_VT, TG_MASK_VT] = tgTockPair({ x: 330, y: 300, cond: () => TG.tockAt === 'tangle_vault' });
tgScene('tangle_vault', {
  name: 'The Founders’ Strongroom', w: 1100, eraLock: 'future', floorZ: [-260, 140], grounds3: { future: 'metal', bright: 'tile' },
  lockMsg: 'The Pocket Bell won’t ring this close to the Time-Lock. It just hums nervously.',
  key: () => [F('tangle_vault_open'), F('tangle_fd')].map(Number).join(''),
  walls: [{ x1: 760, x2: 790, top: -600, cond: () => !F('tangle_vault_open') }],
  plats: [{ x: 250, y: 330, w: 160, s: 'metal', cond: () => true, model3d() { } }],
  pickups: [tgFragPick('tangle_frag_d_pk', 'tangle_frag_d', 'tangle_fd', 940, 400, () => F('tangle_vault_open'), { after() { tgVaultGrab(); } })],
  actors: [
    { name: 'Down the Tockspire', x: 90, y: 460, w: 90, h: 140, door: 'tangle_spire', spawn: { x: 200, y: 260 }, hint: 'Back down the Tockspire' },
    { name: 'Time-Lock', x: 700, y: 420, w: 80, h: 140, cond: () => !F('tangle_vault_open'), talk: () => tgTimeLockTalk(), use: (id) => tgTimeLockUse(id),
      // the lock sits in a stone housing on the partition wall, behind the walking line (it hung in the air with its edge in the stone)
      model3d(K) { K.into(K.group({ x: -8, y: 0, z: -52 }), () => { K.box({ x: 0, y: 2, w: 140, h: 150, d: 18, z: -22, col: '#8a7a60', tex: 'stone', tile: 60, r: 4 }); tgTimeLock3d(K); }); } },
    { name: 'Ratchet', x: 420, y: 460, w: 140, h: 90, behind: true, cond: () => !F('tangle_fd'), talk: () => say([[null, 'A clockwork hound the size of a pony, curled up asleep. Its wind-up key turns slowly as it snores: zzz… tick… zzz… tock.'], ['me', '(Tiptoe. Tiptoe.)']]), model3d(K, a) { const u = tgHound3d(K); return (t, dt) => { u(t, dt, false); }; } },
    TG_TOCK_VT, TG_MASK_VT,
  ],
  set3dAll(K, p, k) {
    const B = k === 'bright';
    tgRoom(K, p, k, 1100, { wall: B ? '#f4f0e6' : '#4a4436' });
    const zb = -250;
    // old founders' stone, wrapped in Tock's chrome
    K.box({ x: 900, y: 460, w: 400, h: 480, d: 40, z: zb + 20, col: '#b89e78', tex: 'stone', tile: 60 });
    // (open: a doorway through the partition, which used to stay a solid wall that the player walked through)
    if (F('tangle_vault_open')) { K.box({ x: 775, y: 460, w: 40, h: 480, d: 170, z: -125, col: '#8a7a60', tex: 'stone', tile: 60 }); K.box({ x: 775, y: 290, w: 40, h: 310, d: 130, z: 25, col: '#8a7a60', tex: 'stone', tile: 60 }); }
    else { K.box({ x: 775, y: 460, w: 40, h: 480, d: 300, z: -60, col: '#8a7a60', tex: 'stone', tile: 60 }); K.box({ x: 775, y: 460, w: 46, h: 170, d: 120, z: -10, col: '#6a5a40', tex: 'planks', tile: 40 }); }
    for (let s = 0; s < 3; s++) K.box({ x: 930, y: 420 - s * 90, w: 260, h: 8, d: 60, z: zb + 56, col: '#5a3a22' });
    for (let i = 0; i < 8; i++) { const x = 830 + (i % 4) * 60, y = 412 - Math.floor(i / 4) * 90; if (i % 2) K.box({ x, y, w: 36, h: 24, d: 26, z: zb + 60, col: '#d9a440', metal: 0.7, rough: 0.3 }); else K.cyl({ x, y, z: zb + 60, r: 14, h: 30, col: '#c9a24a', metal: 0.7 }); }
    K.box({ x: 330, y: 342, w: 170, h: 12, d: 90, z: -10, col: B ? '#3ac8b0' : '#3a3e4c', metal: 0.5 });
    for (const [x, sp] of [[200, 0.6], [540, -0.5]]) tgGear(K, { x, y: 150, z: zb + 40, r: 70, col: B ? '#ffd25a' : '#5a5e70', spin: sp, d: 16, metal: 0.4, rough: 0.55 });
    K.light({ x: 900, y: 250, z: 100, col: '#ffe0a0', int: 1.5, dist: 520 }); K.light({ x: 330, y: 220, z: 120, col: B ? '#fff0d0' : '#ff6050', int: 1.2, dist: 460 });
    K.motes({ x1: 820, x2: 1060, y1: 200, y2: 440, z1: -150, z2: 50, n: 26, kind: 'float', col: '#ffe6a0', size: 6 });
  },
});

// ---------- THE GEARWORKS RUN (future only): the chase ----------
const TG_RUN = { cps: [200, 1460, 2060, 2780], cp: 0, caught: 0, t0: 0, trial: false };
tgScene('tangle_run', {
  name: 'The Gearworks Run', w: 3600, eraLock: 'future', song: 'tangle_chase', floorZ: [-300, 140],
  grounds: [[0, 1580, 460], [2020, 3020, 460], [3220, 3600, 440]], grounds3: { future: 'metal', bright: 'metal' },
  lockMsg: 'No time to ring bells! RUN!',
  walls: [{ x1: 600, x2: 660, top: 400 }, { x1: 1350, x2: 1420, top: 340 }],
  plats: [1590, 1700, 1810, 1920].map((x) => ({ x, y: 460, w: 100, s: 'crumble', crumble: 0.35, cond: () => true })),
  hazards() { return [tgVent(960, 460, 1.1, 0.2), tgVent(1090, 460, 1.1, 1.2), tgVent(1220, 460, 1.1, 2.2), tgPiston(2350, 230, 460, 80, 0.8, 0), tgPiston(2620, 230, 460, 80, 0.8, 1.0), tgHoundHazard()]; },
  actors: [{ name: 'Back to the Yard', x: 3520, y: 440, w: 80, h: 140, door: 'tangle_yard', spawn: { x: 1850, y: 460 }, cond: () => !STORY.chase, hint: 'Out to the Tockspire Yard' }],
  onEnter() { tgRunStart(); },
  update(dt) { tgRunUpdate(dt); },
  set3dAll(K, p, k) {
    const B = k === 'bright';
    tgWorld(K, p, B ? 'bright' : 'future', { x1: 0, x2: 3600, sunX: 2000 });
    // the factory hall: back wall, pipes, huge gears, conveyor rails
    K.box({ x: 1800, y: 470, w: 4200, h: 420, d: 30, z: -300, col: B ? '#e0f2f0' : '#2a2c38', tex: 'metal', tile: 140, metal: 0.4 });
    for (let x = 100; x < 3600; x += 380) { tgGear(K, { x, y: 220, z: -270, r: 90 + (x % 3) * 20, col: B ? '#ffd25a' : '#5a5e70', spin: (x % 2 ? 0.6 : -0.6), d: 18, metal: 0.4, rough: 0.55 }); K.cyl({ x: x + 190, y: 470, z: -250, r: 14, h: 420, col: B ? '#3ac8b0' : '#4a4e5e', metal: 0.6 }); }
    K.cyl({ x: 1800, y: 140 + 2100, z: -200, r: 16, h: 4200, col: B ? '#3ac8b0' : '#6a7080', metal: 0.7, rz: Math.PI / 2 });
    // obstacles: crate pile, a steel step, a low pipe
    for (let i = 0; i < 3; i++) K.crate({ x: 630, y: 460 - i * 0, z: -30 + i * 34, w: 60, col: B ? '#d8b890' : '#5a4a3a' });
    K.box({ x: 1385, y: 460, w: 70, h: 120, d: 140, z: -10, col: B ? '#e8e0d0' : '#4a4e5e', tex: 'metal', metal: 0.5 });
    K.box({ x: 2960, y: 470, w: 60, h: 6, d: 140, z: 20, col: '#ffd25a', glow: 1.4, cast: false }); tgSign(K, { x: 2900, y: 380, z: -120, w: 120, h: 26, text: 'JUMP! →', bg: '#1a1018', fg: '#ffd25a', glow: 1 });
    // the pits (glowing below)
    for (const [a, b] of [[1580, 2020], [3020, 3220]]) { K.box({ x: (a + b) / 2, y: 900, w: b - a, h: 40, d: 400, z: -80, col: B ? '#7fefff' : '#ff4a2a', glow: 1.6, cast: false }); K.light({ x: (a + b) / 2, y: 600, z: 40, col: B ? '#a8fff0' : '#ff5a30', int: 1.8, dist: 500 }); }
    K.box({ x: 3120, y: 380, w: 8, h: 8, d: 8, col: '#9aa2b4', metal: 0.8 }); K.rope({ pts: [[3120, 380], [3120, 100]], r: 2, col: '#6a7080' });
    tgSign(K, { x: 3380, y: 300, z: -100, w: 140, h: 30, text: 'EXIT →', bg: '#1a1018', fg: '#7affe0', glow: 1 });
    K.light({ x: 900, y: 250, z: 100, col: B ? '#fff0d0' : '#ff6050', int: 1.4, dist: 800 });
  },
});
function tgHoundHazard() {
  return { x: -400, y: 460, run: true, update(dt) { if (STORY.chase) { this.x = STORY.chase.x; this.y = 460; } else if (TG.houndHang) { this.x = 3120; this.y = 500; } }, draw(c) { rr(c, this.x - 50, this.y - 70, 100, 70, 14); fs(c, '#b8902a'); },
    model3d(K, h) { const g = K.group({ x: 0, y: 0, dynamic: true }); let u; K.into(g, () => { u = tgHound3d(K, { s: 1.25 }); }); return (t, dt, hz) => { u(t, dt * worldTimeScale(), !!STORY.chase || TG.houndHang); g.rotation.z = TG.houndHang && !STORY.chase ? Math.sin(t * 2) * 0.25 : 0; }; } };
}

// ---------- THE HEART OF THE CLOCK (now only): the boss ----------
const [TG_TOCK_HT, TG_MASK_HT] = tgTockPair({ x: 390, y: 250, cond: () => !F('tangle_done') });
const TG_BOSS = { phase: 0, cogT: 2, stop: false, hurt: false };
tgScene('tangle_heart', {
  name: 'The Heart of the Clock', w: 1600, h: 900, eraLock: 'now', song: () => (F('tangle_boss_won') ? 'tangle' : 'tangle_boss'), grounds: [[0, 1600, 820]], grounds3: { now: 'brass' }, floorZ: [-300, 140],
  lockMsg: 'The Pocket Bell won’t ring inside the Time-Bell’s own clockworks. It would be like whistling inside a whistle.',
  plats: [
    { x: 300, y: 250, w: 180, s: 'brass', cond: () => true, model3d() { } },
    { x: 200, y: 700, w: 120, s: 'brass', cond: () => TG_BOSS.phase >= 2 || F('tangle_boss_won') },
    { x: 60, y: 590, w: 120, s: 'brass', cond: () => TG_BOSS.phase >= 2 || F('tangle_boss_won') },
    { x: 200, y: 480, w: 120, s: 'brass', cond: () => TG_BOSS.phase >= 2 || F('tangle_boss_won') },
    { x: 60, y: 380, w: 150, s: 'metal', cond: () => TG_BOSS.phase >= 2 || F('tangle_boss_won') },
    ...[0, 1, 2, 3].map((i) => ({ x: 0, y: 0, w: 90, s: 'brass', tooth: i, cond: () => TG_BOSS.phase >= 3 || F('tangle_boss_won'), model3d(K) { K.box({ x: 45, y: 18, w: 90, h: 18, d: 90, col: '#e0b04e', metal: 0.75, rough: 0.3, r: 4 }); K.box({ x: 45, y: 34, w: 30, h: 16, d: 30, col: '#8a6a3a', metal: 0.6 }); } })),
    { x: 1340, y: 300, w: 170, s: 'metal', cond: () => TG_BOSS.phase >= 3 || F('tangle_boss_won') },
  ],
  hazards() {
    const pl = this.plats, stop = () => TG_BOSS.stop || F('tangle_boss_won');
    TG_BOSS.cogs = tgCogs();
    const hz = [
      tgPend(800, 120, 640, 0.75, 2.2, 0, { r: 40, rod: 8, star: true, stop, amp: () => (TG_BOSS.phase >= 3 ? 0.62 : 0.75) }),
      tgMover(pl[1], { ay: 60, spd: 2.2, stop }), tgMover(pl[2], { ax: 60, spd: 2.6, stop }), tgMover(pl[3], { ay: 60, spd: 2.2, ph: Math.PI, stop }),
      ...[0, 1, 2, 3].map((i) => tgMover(pl[5 + i], { circle: true, cx: 1250, cy: 560, r: 180, spd: 1.1, ph: i * Math.PI / 2, stop })),
      TG_BOSS.cogs,
    ];
    for (let i = 0; i < 4; i++) { const pp = pl[5 + i], a = i * Math.PI / 2; pp.x = 1250 + Math.cos(a) * 180 - 45; pp.y = 560 + Math.sin(a) * 180; }
    return hz;
  },
  actors: [
    TG_TOCK_HT, TG_MASK_HT,
    { name: 'Echo Dial', x: 225, y: 820, w: 110, h: 115, hint: 'Take back the stolen minute', cond: () => !F('tangle_boss_won') && !TG_BOSS.phase,
      talk: tgMinuteOffer, model3d(K) { tgTimeLock3d(K); K.glow({ x: 0, y: -70, z: 18, r: 75, col: '#72f1ed', pulse: 2, opacity: 0.54 }); },
      draw(c) { circ(c, 0, -63, 48); fs(c, '#ffcc66'); circ(c, 0, -63, 40); fs(c, '#72f1ed'); c.fillStyle = INK; c.fillRect(-2, -96, 4, 34); c.fillRect(0, -65, 24, 4); } },
    { name: 'Lever I', x: 1470, y: 820, w: 60, h: 120, cond: () => TG_BOSS.phase === 1, talk: () => tgBossLever(1), hint: 'Pull: Counterweight Lever', model3d(K) { return tgLever3d(K, '#e8524a'); } },
    { name: 'Lever II', x: 120, y: 380, w: 60, h: 120, cond: () => TG_BOSS.phase === 2, talk: () => tgBossLever(2), hint: 'Pull: Steam Valve Lever', model3d(K) { return tgLever3d(K, '#62c6c9'); } },
    { name: 'Anchor Pin', x: 1440, y: 300, w: 70, h: 110, cond: () => TG_BOSS.phase === 3, talk: () => tgBossLever(3), hint: 'Pull out the Anchor Pin!', model3d(K) { K.cyl({ x: 0, y: 0, z: -30, r: 10, h: 70, col: '#d9a440', metal: 0.85 }); K.sphere({ x: 0, y: -78, z: -30, r: 16, col: '#e8524a', glow: 0.8 }); K.glow({ x: 0, y: -78, z: -20, r: 50, col: '#ff8a6a', opacity: 0.6, pulse: 4 }); } },
    { name: 'Stairs to the Belfry', x: 1540, y: 820, w: 80, h: 160, cond: () => F('tangle_boss_won'), door: 'tangle_belfry', spawn: { x: 160, y: 460 }, hint: 'Up to the Belfry' },
    { name: 'Back to Clocksquare', x: 60, y: 820, w: 80, h: 140, door: 'tangle_square', spawn: { x: 1300, y: 460 }, cond: () => TG_BOSS.phase === 0 || F('tangle_boss_won'), hint: 'Out to Clocksquare' },
  ],
  onEnter() { tgBossEnter(); },
  update(dt) { tgBossUpdate(dt); },
  set3dAll(K, p) {
    K.sky(['#2a1a10', '#5a3a1a']);
    const zb = -280;
    K.box({ x: 800, y: 900, w: 1900, h: 1000, d: 30, z: zb, col: '#6a4a2a', tex: 'planks', tile: 160 });
    for (const sx of [-40, 1640]) K.box({ x: sx, y: 900, w: 80, h: 1000, d: 500, z: -40, col: '#5a3a22', tex: 'brick', tile: 100 });
    // the backdrop of the great clock face, seen from behind (numbers reversed)
    K.cyl({ x: 800, y: 260, z: zb + 20, r: 330, h: 10, col: '#a08860', rx: Math.PI / 2, seg: 48 }).position.set(800, -260, zb + 20); K.torus({ x: 800, y: 260, z: zb + 26, r: 330, t: 10, col: '#d9a440', metal: 0.6 });
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; K.box({ x: 800 + Math.cos(a) * 300, y: 260 + Math.sin(a) * 300 + 14, w: 14, h: 28, d: 6, z: zb + 30, col: '#5a3a22' }); }
    // whirring gears all over the walls
    for (const [x, y, r, sp] of [[180, 200, 120, 0.4], [1420, 160, 140, -0.35], [420, 420, 70, -0.9], [1180, 360, 80, 0.8], [960, 130, 60, -1.1], [620, 150, 50, 1.3], [1500, 620, 90, -0.5]]) tgGear(K, { x, y, z: zb + 40, r, col: ['#d9a440', '#c9a24a', '#b8902a'][r % 3], spin: sp, d: 20 });
    // Tock's perch: a machine on the central axle
    K.box({ x: 390, y: 268, w: 190, h: 18, d: 120, z: -20, col: '#b8902a', metal: 0.7, rough: 0.35, r: 4 }); for (const k of [-1, 1]) { const br = K.box({ x: 390 + k * 70, y: 380, w: 14, h: 130, d: 14, z: -60, col: '#8a6a3a', metal: 0.7 }); br.rotation.z = k * 0.35; }
    K.box({ x: 390, y: 250, w: 110, h: 46, d: 80, z: -70, col: '#5a3a22', metal: 0.4, r: 6 }); K.box({ x: 390, y: 214, w: 80, h: 8, d: 2, z: -28, col: '#ff3a3a', glow: 2, cast: false });
    tgGear(K, { x: 330, y: 230, z: -40, r: 24, col: '#d9a440', spin: 2 }); tgGear(K, { x: 450, y: 236, z: -40, r: 18, col: '#c9a24a', spin: -2.6 });
    K.cyl({ x: 800, y: 130, z: -40, r: 20, h: 30, col: '#5a3a22', metal: 0.5, rx: Math.PI / 2 }).position.set(800, -120, -20);
    // the escape wheel (its teeth are the moving platforms) and the anchor above it
    const wheel = K.group({ x: 1250, y: 560, z: -70, dynamic: true }); K.extrude({ parent: wheel, pts: tgGearPts(150, 15, 0.12), d: 16, col: '#c9a24a', metal: 0.8, rough: 0.3 }); for (let i = 0; i < 5; i++) { const s = K.box({ parent: wheel, x: 0, y: 0, w: 280, h: 14, d: 18, col: '#b8902a', metal: 0.8 }); s.position.set(0, 0, 0); s.rotation.z = i * Math.PI / 5; } K.sphere({ parent: wheel, x: 0, y: 0, z: 10, r: 24, col: '#5a3a22', metal: 0.5 });
    TG.wheel3d = wheel;
    const anc = K.group({ x: 1250, y: 330, z: -50, dynamic: true }); K.extrude({ parent: anc, pts: [[-150, 40], [-130, 60], [0, -10], [130, 60], [150, 40], [0, -40]], d: 14, col: '#8a6a3a', metal: 0.7 }); TG.anchor3d = anc;
    // the steam valve above Tock and the counterweight
    K.cyl({ x: 470, y: 200, z: -60, r: 10, h: 200, col: '#6a7080', metal: 0.7 }); const cw = K.group({ x: 390, y: 60, z: -20, dynamic: true }); K.box({ parent: cw, x: 0, y: 0, w: 70, h: 60, d: 60, col: '#3a3440', metal: 0.6, r: 6 }); K.rope({ parent: cw, pts: [[0, -60], [0, -200]], r: 2, col: '#6a7080' }); TG.cw3d = cw;
    K.light({ x: 800, y: 300, z: 200, col: '#ffcf8a', int: 1.6, dist: 900 }); K.light({ x: 250, y: 500, z: 150, col: '#ff9a6a', int: 1.2, dist: 600 }); K.light({ x: 1300, y: 450, z: 150, col: '#ffd890', int: 1.2, dist: 600 });
    K.motes({ x1: 0, x2: 1600, y1: 100, y2: 800, z1: -200, z2: 120, n: 70, kind: 'float', col: '#ffd890', size: 5 });
    K.box({ x: 1540, y: 820, w: 90, h: 160, d: 10, z: -120, col: '#3a2418' }); K.box({ x: 60, y: 820, w: 80, h: 140, d: 10, z: -120, col: '#3a2418' });
  },
  tick3d(t, dt) { if (TG.wheel3d) { const m = this.hazards ? null : null; const tooth = this.plats[5]; TG.wheel3d.rotation.z = -Math.atan2(tooth.y - 560, tooth.x + 45 - 1250); } if (TG.anchor3d) TG.anchor3d.rotation.z = Math.sin(T * 2) * 0.08 * (TG_BOSS.stop || F('tangle_boss_won') ? 0 : 1); },
});
function tgLever3d(K, col) { K.box({ x: 0, y: 0, w: 50, h: 30, d: 40, z: -34, col: '#3a3440', metal: 0.5, r: 4 }); const g = K.group({ x: 0, y: -30, z: -34, dynamic: true }); K.cyl({ parent: g, x: 0, y: 0, r: 4, h: 70, col: '#c9c9d9', metal: 0.8 }); K.sphere({ parent: g, x: 0, y: -74, r: 11, col }); K.glow({ x: 0, y: -100, z: -24, r: 40, col, opacity: 0.5, pulse: 4 }); return (t) => { g.rotation.z = 0.4 + Math.sin(t * 3) * 0.05; }; }

// ---------- THE BELFRY (now only) ----------
tgScene('tangle_belfry', {
  name: 'The Belfry', w: 1100, eraLock: 'now', floorZ: [-280, 140], grounds3: { now: 'floor' },
  lockMsg: 'Up here the Pocket Bell just hums along with the big one.',
  key: () => [F('tangle_mended'), F('tangle_placed')].map(Number).join(''),
  actors: [
    { name: 'Stairs Down', x: 80, y: 460, w: 80, h: 140, door: 'tangle_square', spawn: { x: 1300, y: 460 }, hint: 'Down to Clocksquare' },
    { name: 'The Time-Bell', x: 560, y: 360, w: 200, h: 220, talk: () => tgBellTalk(), use: (id) => tgBellUse(id) },
  ],
  set3dAll(K, p) {
    tgWorld(K, TGC[F('tangle_mended') ? 'now' : 'now'], 'now', { x1: 0, x2: 1100, sunX: 900 });
    // open arches with the town far below
    for (let i = 0; i < 14; i++) { const x = -600 + i * 180; K.box({ x, y: 900, w: 120, h: 300, d: 100, z: -1100 - (i % 3) * 120, col: TGC.now.wall[i % 6] }); K.roof({ x, y: 600, z: -1100 - (i % 3) * 120, w: 120, h: 60, d: 100, col: TGC.now.roof[i % 4] }); }
    K.box({ x: 550, y: 489.6, w: 1300, h: 30, d: 440, z: -60, col: '#e8dccc', tex: 'stone', tile: 60 });   // its top is the walking line (it was 14 above it, so everyone stood ankle-deep in the stone)
    for (const x of [20, 1080]) K.box({ x, y: 476, w: 60, h: 520, d: 80, z: -100, col: '#e8dccc', tex: 'brick', tile: 60 });
    K.box({ x: 550, y: -40, w: 1300, h: 60, d: 440, z: -60, col: '#e8dccc', tex: 'stone', tile: 60 });
    for (const x of [300, 800]) { K.box({ x, y: 476, w: 40, h: 520, d: 40, z: -240, col: '#e8dccc', tex: 'brick', tile: 60 }); }
    K.box({ x: 560, y: 70, w: 500, h: 26, d: 40, z: -190, col: '#5a3a22', tex: 'planks' }); K.box({ x: 560, y: 120, w: 40, h: 50, d: 30, z: -190, col: '#5a3a22' });
    tgBell3d(K, { x: 560, y: 330, z: -190, s: 1.9, cracked: !F('tangle_mended') && !F('tangle_placed'), col: '#d9a440', glow: F('tangle_mended') ? 0.35 : 0 });
    K.rope({ pts: [[640, 300, -150], [700, 360, -80], [690, 440, -36]], r: 3, col: '#c9a46a' }); K.sphere({ x: 690, y: 444, z: -36, r: 8, col: '#b0503a' });
    K.light({ x: 560, y: 200, z: 200, col: '#fff0d0', int: 1.4, dist: 700 });
    K.motes({ x1: 0, x2: 1100, y1: 50, y2: 460, z1: -200, z2: 100, n: 40, kind: 'float', col: '#ffffff', size: 5 });
  },
});

// ============================================================
// STORY: cutscenes, people, puzzles
// ============================================================
function tgPoof(x, y) { sfx('magic'); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; particles.push({ x, y: y - 60, vx: Math.cos(a) * 260, vy: Math.sin(a) * 260, g: 0, life: 0.7, t: 0, col: i % 2 ? '#ff5a5a' : '#ffd25a', r: 4, star: true }); } }
function tgTockAt(sid, x, y) { TG.tockAt = sid; const t = (SCENES[sid].actors || []).find((a) => a.name === 'Mister Tock'); if (t) { t.x = x; t.y = y; } tgPoof(x, y); }
function tgTockGone() { const t = scene && (scene.actors || []).find((a) => a.name === 'Mister Tock'); if (t && TG.tockAt === scene.id) tgPoof(t.x, t.y); TG.tockAt = null; }

// ---------- the hook: Tock cracks the Time-Bell ----------
function tgHookCutscene() {
  if (F('tangle_hook') || STORY.cut || !scene || scene.id !== 'tangle_square') return;
  const cart = tgActor('tangle_square', 'Horse Cart'), hobb = tgActor('tangle_square', 'Farmer Hobb'), ott = tgActor('tangle_square', 'Ottilie');
  TG.tockAt = 'tangle_square'; TG_TOCK_SQ.x = 1300; TG_TOCK_SQ.y = 138;
  cutscene([
    { wait: 0.5 },
    { say: [[null, 'BONG… BONG… The great Time-Bell of Tanglewatch rings the hour, the way it has for three hundred years.']] },
    { cam: 1300, y: 260, t: 1.1 },
    { say: [['Mister Tock', 'Tick. Tock. Tick. Tock.'], ['Mister Tock', 'Five pennies for a pear? At those prices I’ll steal the whole market. I only need ONE minute.', { mood: 'smug' }]] },
    { do: () => { sfx('whoosh'); }, wait: 0.4 },
    { do: () => { setF('tangle_cracked'); sfx('crack'); sfx('bong'); }, shake: [16, 0.9], flash: '#ffffff', wait: 0.7 },
    { say: [[null, 'CRRRACK! The clock skips from 11:58 to noon. A pear rolls across the empty cobbles. Every trader is gone.']] },
    { do: () => { TG.flick = 'past'; sfx('bong'); flash('#ffcf7a', 0.85); shake(6, 0.4); }, wait: 0.9 },
    { do: () => { TG.flick = 'future'; sfx('zap'); flash('#ff5a5a', 0.85); shake(6, 0.4); }, wait: 0.9 },
    { do: () => { TG.flick = 'past'; sfx('bong'); flash('#ffcf7a', 0.6); }, wait: 0.45 },
    { do: () => { TG.flick = null; flash('#bff0ff', 0.7); }, wait: 0.4 },
    { cam: null, t: 0.2 },
    { do: () => { TG.cart = true; cart.x = -320; hobb.x = -85; cart.walkTo = 2950; hobb.walkTo = 3185; /* he leads the horse from in front of its nose, in full view (walking beside it, the horse hid him) */ sfx('chug'); }, wait: 0.9 },
    { say: [['Farmer Hobb', 'WHOA THERE, BUTTERCUP! Since when has the lane been made of TILES?!'], ['Farmer Hobb', 'And who are YOU? Three hundred years too early for market day, that’s who!'], ['me', '…Did a horse cart from the olden days just drive through the square?']] },
    { do: () => { TG.cart = false; } },
    { cam: 1300, y: 260, t: 0.8 },
    { say: [['Mister Tock', 'Tick. Tock. You’re late, hero.', { mood: 'smug' }], ['Mister Tock', 'The last minute of every hour belongs to me. And everything in it. I’ll rent your minutes back to you, if you like.'], ['me', 'Hey! Get down here and un-crack that bell!'], ['Mister Tock', 'Un-crack? Tick! There’s no such word. Ta-ta!']] },
    { do: () => { tgTockGone(); }, wait: 0.8 },
    { cam: null, t: 0.2 },
    { do: () => { TG.ottOut = true; ott.x = 560; ott.walkTo = 660; } , wait: 0.6 },
    { say: [['Ottilie', 'You there! {name}! Into the shop, quick, before the minutes run out of the room!'], ['me', 'How do you know my name?'], ['Ottilie', 'Inside, dear! Time’s wasting, and I mean that literally.']] },
    { do: () => { ott.walkTo = 560; ott.onArrive = () => { TG.ottOut = false; }; }, wait: 0.6 },
    { photo: 'Time flies when you crack bells' },
    { card: ['Chapter 1', 'The Cracked Hour'] },
    { do: () => { setF('tangle_hook'); } },
  ], () => { TG.ottOut = false; TG.flick = null; TG.cart = false; setF('tangle_hook'); });
}
function tgTockPastTaunt() {
  if (F('tangle_tock_past') || STORY.cut || scene.id !== 'tangle_square' || !tgPast()) return;
  setF('tangle_tock_past');
  cutscene([
    { do: () => tgTockAt('tangle_square', 1300, 160) }, { cam: 1300, y: 260, t: 0.8 },
    { say: [['Mister Tock', 'Tick! Founding Day! Look at them all, laying their little stones and casting their little bell.', { mood: 'smug' }], ['Mister Tock', 'They have no idea I’ll crack it three hundred years from now. Or did I already? Time is SO confusing.'], ['me', 'Why are you doing this?'], ['Mister Tock', 'I’m owed a delivery. I have the receipt. And I have waited quite long enough.'], ['Mister Tock', 'Tock!']] },
    { do: () => tgTockGone(), wait: 0.6 }, { cam: null },
  ]);
}
function tgTockFutTaunt() {
  if (F('tangle_tock_fut') || STORY.cut || scene.id !== 'tangle_square' || !tgFut()) return;
  setF('tangle_tock_fut');
  cutscene([
    { do: () => tgTockAt('tangle_square', 1300, 138) }, { cam: 1300, y: 260, t: 0.8 },
    { say: [['Mister Tock', 'Welcome to MY Tanglewatch! Punctual. Orderly. Bedtime at four in the afternoon.', { mood: 'smug' }], ['Mister Tock', 'This is what happens when a bell cracks and nobody mends it in time. Every day the future gets a little more mine.'], ['me', 'Not if I find the four fragments first.'], ['Mister Tock', 'Tick. Tock. Better hurry, then.']] },
    { do: () => tgTockGone(), wait: 0.6 }, { cam: null },
  ]);
}

// ---------- Ottilie ----------
function tgOttSquareTalk() { say([['Ottilie', tgBright() || F('tangle_done') ? 'Hear that? The Time-Bell, ringing true. Best sound in the world.' : 'Into the shop, dear!', { mood: 'happy' }]]); }
function tgOttTalk() {
  if (!F('tangle_bell')) return tgOttBell();
  if (has('tangle_charm') && !F('tangle_twist')) return tgOttTwist();
  if (tgFrags() >= 4 && F('tangle_twist') && !F('tangle_mendready')) return tgOttMend();
  if (has('tangle_mouse')) return tgOttUse('tangle_mouse');
  tgMenu('Ottilie', [
    { id: 'ot_where', q: 'Where should I look next?', a: () => { const q = tgQuests().filter((x) => !x.done && x.hint); return q.length ? [['Ottilie', 'Let me listen to the fragments hum… ' + q[0].hint]] : [['Ottilie', 'You’ve done everything, dear. Go and enjoy the sunshine. All three hundred years of it.']]; } },
    { id: 'ot_tock', q: 'Who is Mister Tock?', a: [['Ottilie', 'A tinkerer with a clock for a face. He built a little brass dog to chase the postman. Now it just sits at the door and waits for him.'], ['Ottilie', 'He hops through time like I hop down the stairs: noisily, and with a lot of complaining.']] },
    { id: 'ot_bell', q: 'How does the Pocket Bell work?', a: [['Ottilie', 'Ring it and you’ll stand in the very same spot, in another time. Same hill, same square, same puddle.'], ['Ottilie', 'But mind what’s under your feet. If there’s nothing to stand on in that time, the bell won’t let you go. It’s polite like that.']] },
    { id: 'ot_app', q: 'Who’s the apprentice on Founding Day?', when: () => !F('tangle_twist'), a: [['Ottilie', 'Oh, just a little girl with too many gears in her pockets. Go and say hello. You’ll like her. I always did.']] },
    { id: 'ot_60', q: 'Why does an hour have 60 minutes?', a: [['Ottilie', 'Blame the Babylonians! Four thousand years ago they counted in sixties. Sixty splits nicely into halves, thirds, quarters, fifths, sixths…'], ['Ottilie', 'The Museum of Time next door has a lovely clay tablet about it. Ask Dr. Dial. She’ll talk your ear off. Twice.']] },
    { id: 'ot_replay', q: 'Can I live the whole adventure again?', when: () => F('tangle_done'), a: [['Ottilie', 'Wind the whole day back to the moment the bell cracked? I can do that. You keep your stamp, your badges and your files. Ready?'], { choices: [['Yes, rewind time!', [() => tgLater(tgReplay, 50)]], ['Not now', []]] }] },
    { id: 'ot_hum', q: 'What’s that tune you always hum?', a: [['Ottilie', '♪ Tum-ti-TUM-tum ♪? I made it up when I was a girl. It’s the sound a clock makes when it’s happy.']] },
  ], 'See you soon!');
}
function tgOttBell() {
  cutscene([{ say: [
    ['Ottilie', '♪ Tum-ti-TUM-tum… ♪ Ah. There you are. Right on time.', { mood: 'happy' }],
    ['me', 'You keep acting like you know me.'],
    ['Ottilie', 'I know a punctual face when I see one. Now listen, because the minutes are running out of the room.'],
    ['Ottilie', 'That was Mister Tock. He cracked the Time-Bell. Our bell doesn’t just ring the hours, dear. It holds the past, the present and the future in their proper places, like bookends.'],
    ['Ottilie', 'Now time’s fallen off the shelf. Four pieces of the bell flew off, and I felt each one land… in a different time.'],
    { choices: [['A different TIME?', [['Ottilie', 'Founding Day, three hundred years ago. Today. And the Clockwork Future, which Tock seems to be running now. Badly.']]], ['Can’t we just glue it?', [['Ottilie', 'Glue! Ha! You’d need glue that’s three hundred years old AND three hundred years young. No, we need the pieces.']]]] },
    ['Ottilie', 'So take this.'],
    () => { give('tangle_pocketbell'); },
    ['Ottilie', 'A Pocket Bell. I made it long ago, from a drawing I couldn’t stop thinking about. Ring it, and you’ll stand in this very spot… in another time.'],
    ['Ottilie', 'Mind the edge. I got this little star-shaped scar on my thumb from my very first gear, and I’d hate for you to match me.'],
    ['Ottilie', 'Oh, and one more thing. On Founding Day, look in on the apprentice who works in this very workshop. She’s… very good with pendulums.'],
    ['me', 'How do you know there’s an apprentice three hundred years ago?'],
    ['Ottilie', 'I’m a clockmaker, dear. Knowing what time it is is my whole job.', { mood: 'happy' }],
    [null, 'Press T or tap the Hop button to ring the Pocket Bell and pick a time. (You can also Use it from your bag.)'],
  ] }], () => { setF('tangle_bell'); });
}
function tgOttTwist() {
  cutscene([{ say: [
    ['Ottilie', 'What’s that you’ve got there?'],
    ['me', 'Tilly gave it to me. The apprentice. It’s from her first clock.'],
    ['Ottilie', '…Oh. Oh my.', { mood: 'wow' }],
    ['Ottilie', 'That’s a brass bob with a star punched in it. I punched that star. With a nail. When I was nine.'],
    ['me', 'Wait. YOU’RE Tilly?!', { mood: 'wow' }],
    ['Ottilie', 'Ottilie. Tilly for short. Sprocket, if you were Master Hollis.'],
    ['me', 'But Founding Day was three hundred years ago!'],
    ['Ottilie', 'That evening I was polishing the new Time-Bell when it rang for the very first time. BONG. And the square was gone.'],
    ['Ottilie', 'The town bell threw me 239 years forward. The other sixty-one I lived one day at a time.'],
    ['Ottilie', 'Star-shaped, from the hot gear. Remember? And the hum: tum-ti-TUM-tum. I’ve hummed it every day for sixty-one years.'],
    ['Ottilie', 'A traveler came into the workshop on Founding Day. Popped out of thin air, fixed my first clock, and told me I’d build something wonderful.'],
    ['Ottilie', 'I spent my whole life building the bell I saw in that traveler’s hand… and then I gave it to you.'],
    { choices: [
      ['So who made the Pocket Bell first?', [['Ottilie', 'Don’t think about it too hard, dear. That’s how the gears in your head start to slip.'], ['Ottilie', 'Some things are a circle. You just have to step on it and enjoy the ride.']]],
      ['You waited sixty-one years for me?', [['Ottilie', 'Sixty-one years, four months and a Tuesday. Totally worth it.', { mood: 'happy' }]]],
    ] },
    () => { take('tangle_charm'); badge('tangle_paradox'); },
    ['Ottilie', 'Now. This little bob taught me the most important thing about pendulums: the longer the pendulum, the slower it ticks.'],
    ['Ottilie', 'So let’s give the Pocket Bell a nice, long pendulum. Hold still…'],
    { wait: 0.5 },
    () => { grantPower('tangle_slow'); setF('tangle_twist'); },
  ] }, { wait: 0.6 }, { card: ['Chapter 3', 'Sprocket'] }, { say: [
    ['Ottilie', 'Press Q and time’s pendulum swings long and slow for a few seconds. Gears, guards, platforms, all slowed. Not you, though. You stay quick.'],
    ['Ottilie', 'The Tockspire across the river is full of whirling gears. Now you can climb it, and nothing in this town can out-tick you.'],
  ] }]);
}
function tgOttMend() {
  if (F('tangle_mendready')) return say([['Ottilie', 'The tower door is open, dear. Look for the echo dial.']]);
  if (!F('tangle_post_choice')) return tgPostOffice();
  if (typeof atlasGate === 'function' && atlasGate('tangle')) return;
  cutscene([{ say: [
    ['Ottilie', 'All four! XII, III, VI and IX. A whole clock face of fragments!', { mood: 'happy' }],
    ['Ottilie', 'We mend the bell where it hangs, up in the belfry. But listen…'],
    ['Ottilie', 'There are people inside that missing minute. Tock shut them behind two gates. I made an echo dial for just such an occasion.'],
    () => { setF('tangle_mendready'); sfx('get'); toast('Ottilie unlocked the Time-Bell Tower!'); },
    ['Ottilie', 'The dial remembers your footsteps. Take a walk, wind back, then walk alongside yourself. Be polite if you meet.'],
    ['Ottilie', 'And {name}? Be careful. I didn’t wait sixty-one years to lose you in a gearbox.'],
  ] }]);
}
function tgOttUse(id) {
  if (id === 'tangle_charm') { tgOttTwist(); return true; }
  if (/^tangle_frag_/.test(id)) { if (tgFrags() >= 4 && F('tangle_twist')) tgOttMend(); else say([['Ottilie', tgFrags() >= 4 ? 'All four! But you’ll need a way to slow time for what’s in that tower. Go and meet the apprentice on Founding Day first.' : `That’s ${tgFrags()} of 4. I can hear the others humming… somewhen.`]]); return true; }
  if (id === 'tangle_mouse') { take('tangle_mouse'); say([['Ottilie', 'A clockwork mouse! Rusted, rattly, and a crooked whisker. Give me two shakes of a lamb’s tail…'], { wait: 0.6 }, () => { sfx('click'); givePet('tangle_minute'); }, ['Ottilie', 'There! Tick-tock, good as new. Its name is Minute. Mind it doesn’t chew your bootlaces.', { mood: 'happy' }]]); return true; }
  if (id === 'tangle_watch') { say([['Ottilie', 'That watch? Hopeless. I tried for forty years. Keep it as a lucky charm. It’s right twice a day, which is more than some people.']]); return true; }
  return false;
}
function tgFreeBin() { if (!has('tangle_watch') && !F('tangle_watch_got')) { setF('tangle_watch_got'); give('tangle_watch'); say([[null, 'A crate labelled FREE: TOO BROKEN EVEN FOR ME. You take a pocket watch whose hands spin backwards when you blow on them.']]); } else say([[null, 'Springs, bent cogs and one very confused cuckoo. Nothing else you need.']]); }
function tgClerkTalk() { tgMenu('Clerk-9', [
  { id: 'cl1', q: 'What is this place?', a: () => [['Clerk-9', tgBright() ? 'THIS WAS THE DEPARTMENT OF CORRECT TIME. NOW IT IS A MUSEUM. I GIVE TOURS. I AM VERY HAPPY. BEEP.' : 'DEPARTMENT OF CORRECT TIME. PLEASE TAKE A NUMBER. NOW SERVING: NUMBER ONE. YOUR NUMBER IS: FOUR BILLION.']] },
  { id: 'cl2', q: 'Whose shop was this?', a: [['Clerk-9', 'A CLOCKMAKER NAMED OTTILIE BRASSWICK. LORD TOCK TURNED IT INTO THIS OFFICE. I FIND THAT… RUDE. PLEASE DO NOT TELL HIM I SAID RUDE.']] },
  { id: 'cl3', q: 'Any hints?', a: () => { const q = tgQuests().filter((x) => !x.done && x.hint); return [['Clerk-9', 'PROCESSING… ' + (q[0] ? q[0].hint.toUpperCase() : 'NO HINTS REQUIRED. HAVE A NICE DAY.')]]; } },
], 'Bye, Clerk-9!'); }

// ---------- Tilly (young Ottilie, Founding Day) ----------
function tgTillyMeet() {
  if (F('tangle_tilly_met') || STORY.cut || !scene || scene.id !== 'tangle_shop' || !tgPast()) return;
  setF('tangle_tilly_met');
  cutscene([{ say: [
    ['Tilly', '♪ Tum-ti-TUM-tum… ♪ Come ON, you stubborn little—'],
    ['Tilly', 'AAH! You just went POP! Out of thin air!', { mood: 'wow' }],
    ['me', 'Um. Hi. I’m a… traveler.'],
    ['Tilly', 'A traveler who arrives by POPPING. Master Hollis will never believe this. I’m Tilly! Apprentice clockmaker. Well, apprentice-apprentice.'],
    ['Tilly', 'This is going to be my first clock. All the parts are here, but it won’t TICK. It just sits there being a box.', { mood: 'sad' }],
    ['me', 'Maybe I can help.'],
    ['Tilly', 'Really? Master Hollis wrote the pendulum rules on the chalkboard. I’ve read them nine times. I keep getting distracted by how good my handwriting would look if I were him.'],
  ] }]);
}
function tgTillyTalk() {
  if (!F('tangle_tilly_met')) return tgTillyMeet();
  if (F('tangle_escapement') && !has('tangle_charm') && !F('tangle_twist')) return say([['Tilly', 'Traveler! You forgot your pendulum bob! The one with the star.'], () => give('tangle_charm')]);
  if (F('tangle_escapement')) return tgMenu('Tilly', [
    { id: 'ti_d', q: 'Are you going to the bell ceremony?', a: [['Tilly', 'Going? I’m IN it! Master Hollis says I may give the Time-Bell its last polish this evening.'], ['Tilly', 'I’ll be standing right underneath when it rings for the very first time. Nobody knows what it will do!', { mood: 'happy' }]] },
    { id: 'ti_a', q: 'How’s your clock?', a: [['Tilly', 'Tick… tock… tick… tock. I could listen to it all day. I probably will!', { mood: 'happy' }]] },
    { id: 'ti_b', q: 'How’s your thumb?', a: [['Tilly', 'It stings. But look, it’s shaped like a star. I’m going to keep it forever. Not on purpose. Scars are just like that.']] },
    { id: 'ti_c', q: 'What will you build next?', a: [['Tilly', 'A bell that can ring between times! I’ve already drawn it nineteen times. Master Hollis says I should start with a cuckoo clock. Boring!']] },
  ], 'Bye, Tilly!');
  tgMenu('Tilly', [
    { id: 'ti_1', q: 'Can I help with your clock?', a: [() => tgLater(() => openPuzzle(tgEscapePuzzle()), 50)] },
    { id: 'ti_2', q: 'What’s that tune you’re humming?', a: [['Tilly', 'I made it up! ♪ Tum-ti-TUM-tum ♪. It’s the sound a clock makes when it’s HAPPY. Mine isn’t happy yet.']] },
    { id: 'ti_3', q: 'Who’s Master Hollis?', a: [['Tilly', 'My teacher! He calls me Sprocket, because I’m small and I keep everything turning.'], ['Tilly', 'He’s out in the square for the founding ceremony. They’re about to hang the new Time-Bell. Everybody says it hums.']] },
  ], 'Back to work!');
}
function tgTillyUse(id) { if (id === 'tangle_pocketbell') { say([['Tilly', 'A tiny bell! It’s warm! And it hums the same note as the big Time-Bell they cast yesterday… how?', { mood: 'wow' }], ['Tilly', 'Can I draw it? I’m drawing it.']]); setF('tangle_tilly_drew'); return true; } return false; }
function tgTillyClock() { if (F('tangle_escapement')) say([[null, 'Tilly’s first clock: a little wooden case, a brass face, and a pendulum swinging exactly once a second. Tick. Tock.']]); else if (!F('tangle_tilly_met')) tgTillyMeet(); else openPuzzle(tgEscapePuzzle()); }
function tgEscapePuzzle() {
  return { title: 'Tilly’s first clock', w: 640, h: 400, solvedFlag: 'tangle_escapement', already: 'It’s ticking happily.', solveDelay: 1900,
    hint: 'Pick the right anchor and the right pendulum length, then start the clock. The chalkboard has the rules.',
    init: () => ({ anchor: -1, len: -1, msg: 'Choose an anchor and a pendulum.', test: 0, ok: false }),
    draw(c, st, t) {
      c.fillStyle = '#3a2418'; c.fillRect(0, 0, 640, 400); c.fillStyle = '#5a3a22'; rr(c, 12, 12, 300, 376, 12); c.fill();
      // the movement
      const cx = 160, cy = 120, run = st.test > 0 || st.ok;
      const rot = run ? (st.ok ? Math.floor(t * 1) * (TAU / 15) : st.anchor === 0 ? t * 6 : 0.1) : 0;
      gearShape(c, cx, cy, 52, 15, rot, '#e0b04e'); circ(c, cx, cy, 8); fs(c, '#6a4a2a');
      const sw = st.ok ? Math.sin(t * Math.PI) * 0.22 : st.test && st.len === 0 ? Math.sin(t * 9) * 0.22 : st.test && st.len === 2 ? Math.sin(t * 1.2) * 0.22 : 0;
      c.save(); c.translate(cx, cy - 66);
      if (st.anchor >= 0) { c.save(); c.rotate(sw * 0.5); c.strokeStyle = '#3a3440'; c.lineWidth = 7; c.beginPath(); if (st.anchor === 1) { c.moveTo(-46, 40); c.lineTo(0, 0); c.lineTo(46, 40); } else if (st.anchor === 2) { c.moveTo(0, 0); c.lineTo(46, 40); } else { c.moveTo(-50, 8); c.lineTo(50, 8); } c.stroke(); circ(c, 0, 0, 7); fs(c, '#8a6a3a'); c.restore(); }
      const L = [70, 200, 330][st.len] || 0;
      if (L) { c.save(); c.rotate(sw); c.strokeStyle = '#c9a24a'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, Math.min(L, 320)); c.stroke(); circ(c, 0, Math.min(L, 320), 18); fs(c, '#e0b04e'); c.fillStyle = '#7a4a2a'; star(c, 0, Math.min(L, 320), 8, 3.4); c.fill(); c.restore(); }
      c.restore();
      if (st.len === 2) { c.fillStyle = '#ff8a6a'; c.font = '800 13px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('(doesn’t fit the case!)', cx, 380); }
      // controls
      c.textAlign = 'left'; c.fillStyle = '#ffe6a0'; c.font = '800 16px Sniglet, Nunito, sans-serif'; c.fillText('1. The anchor', 336, 36);
      ['Bar', '2 hooks', '1 hook'].forEach((s, i) => pzButton(c, 336 + i * 98, 48, 92, 40, s, st.anchor === i));
      c.textAlign = 'left'; c.fillStyle = '#ffe6a0'; c.font = '800 16px Sniglet, Nunito, sans-serif'; c.fillText('2. The pendulum rod', 336, 124);
      ['25 cm', '1 metre', '4 metres'].forEach((s, i) => pzButton(c, 336 + i * 98, 136, 92, 40, s, st.len === i));
      pzButton(c, 380, 206, 200, 48, 'Start the clock!', false, '#9fe0a0');
      c.textAlign = 'left'; c.fillStyle = st.ok ? '#9fe0a0' : '#fff3d6'; c.font = '700 15px Nunito, sans-serif'; const lines = String(st.msg).match(/.{1,36}(\s|$)/g) || [st.msg]; lines.forEach((ln, i) => c.fillText(ln.trim(), 336, 290 + i * 22));
      if (st.ok) { c.fillStyle = '#ffd25a'; c.font = '800 22px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.fillText(Math.floor(t) % 2 ? 'TOCK' : 'TICK', cx, 260); }
    },
    click(x, y, st) {
      for (let i = 0; i < 3; i++) { if (inRect(x, y, 336 + i * 98, 48, 92, 40)) { st.anchor = i; st.test = 0; sfx('click'); } if (inRect(x, y, 336 + i * 98, 136, 92, 40)) { st.len = i; st.test = 0; sfx('click'); } }
      if (inRect(x, y, 380, 206, 200, 48)) {
        if (st.anchor < 0 || st.len < 0) { st.msg = 'Pick an anchor AND a pendulum first.'; sfx('wrong'); return; }
        st.test = 1;
        if (st.anchor === 0) { st.msg = 'WHIRRRR! With no hooks to catch its teeth, the escape wheel spins free and the clock unwinds in one go.'; sfx('wrong'); }
        else if (st.anchor === 2) { st.msg = 'Tick… clunk. One hook catches a tooth, but there’s no second hook to let it go. Stuck!'; sfx('wrong'); }
        else if (st.len === 0) { st.msg = 'Tick-tick-tick-tick! A short pendulum swings far too fast. This clock thinks every minute lasts fifteen seconds.'; sfx('wrong'); }
        else if (st.len === 2) { st.msg = 'Tiiiiick……. toooock. A long pendulum swings too slowly. And it pokes out the bottom of the case.'; sfx('wrong'); }
        else { st.ok = true; st.msg = 'Tick… tock… tick… tock. Two hooks catch and release one tooth per swing, and a one-metre pendulum swings once a second!'; sfx('tick'); }
      }
    },
    check: (st) => st.ok,
    onSolve() { tgTillySolved(); },
  };
}
function tgTillySolved() {
  cutscene([{ say: [
    ['Tilly', 'It TICKS! Tick… tock… tick… tock! It’s HAPPY!', { mood: 'happy' }],
    () => { sfx('tick'); },
    ['Tilly', 'Master Hollis is going to— OW! OW OW OW! Hot gear! I grabbed the one by the lamp!', { mood: 'sad' }],
    () => { shake(3, 0.2); },
    ['Tilly', '…Look. It left a little mark on my thumb. It’s shaped like a STAR.'],
    ['Tilly', 'Hey, traveler. Do you think a clock could ever… jump between times? Like you did?'],
    { choices: [
      ['Show her the Pocket Bell', [() => setF('tangle_tilly_drew'), ['Tilly', 'A pocket-sized bell that hops through TIME…', { mood: 'wow' }], ['Tilly', 'I’m drawing this. I’m drawing this RIGHT NOW. Don’t move. Okay, you can move, but slowly.']]],
      ['I think YOU could build one someday', [['Tilly', 'Me? A time bell?', { mood: 'wow' }], ['Tilly', '…Then I will. Even if it takes my whole life!', { mood: 'happy' }]]],
    ] },
    ['Tilly', 'Here. Take the pendulum bob from my practice pendulum. I punched the star in it myself, with a nail. A traveler should have something to remember Founding Day by.'],
    () => { give('tangle_charm'); },
    ['Tilly', '♪ Tum-ti-TUM-tum ♪'],
    ['me', '(That tune… where have I heard it before?)'],
  ] }, { photo: 'The apprentice and the time-hopper' }]);
}
function tgTillyClock3d(K) {
  K.box({ x: 0, y: 0, w: 60, h: 120, d: 34, col: '#8a5a32', tex: 'planks', tile: 30, r: 3 });
  tgClock(K, { x: 0, y: -88, z: 18, r: 20, face: '#fff6e0', rim: '#c9a24a', stuck: !F('tangle_escapement'), speed: 0.5 });
  const pend = K.group({ x: 0, y: -64, z: 18, dynamic: true }); K.cyl({ parent: pend, x: 0, y: 40, r: 1.2, h: 40, col: '#c9a24a', metal: 0.7 }); K.cyl({ parent: pend, x: 0, y: 46, r: 8, h: 3, col: '#e0b04e', metal: 0.8, rx: Math.PI / 2 }).position.set(0, -44, 1);
  return () => { pend.rotation.z = F('tangle_escapement') ? Math.sin(T * Math.PI) * 0.25 : 0; };
}

// ---------- Founding Day square: the Mayor, Master Hollis, the Founders' Box ----------
function tgMayorTalk() {
  const first = !F('tangle_mayor_met'); setF('tangle_mayor_met');
  if (has('tangle_speech')) return tgMayorUse('tangle_speech');
  if (F('tangle_key_got') && !has('tangle_key') && !F('tangle_hidden') && !has('tangle_oldkey') && !F('tangle_vault_open')) return say([['Mayor Constance', 'Lost the Founders’ Key already? You ARE one of us. Take the spare, and hold on tight.'], () => give('tangle_key')]);
  if (!F('tangle_key_got')) return say([
    ...(first ? [['Mayor Constance', 'Citizens! Friends! People standing at the back!'], ['Mayor Constance', '…Oh. It’s just you. Hello, person.']] : []),
    ['Mayor Constance', 'Disaster! I’ve lost my Founding Day speech! Three whole pages! I wrote “ahem” in four places!', { mood: 'sad' }],
    ['Mayor Constance', 'I had it this morning, walking up Tick-Tock Lane. Then a gust of wind, and WHOOSH. Gone.'],
    ['me', 'I’ll keep an eye out for it.'],
  ]);
  tgMenu('Mayor Constance', [
    { id: 'my1', q: 'What’s the Founders’ Box?', a: [['Mayor Constance', 'Letters for the folk of three hundred years hence! We seal it into the bell tower’s cornerstone today, to be opened in three hundred years.'], ['Mayor Constance', 'No sooner, no later. We’re a CLOCK town. We’re very particular.']] },
    { id: 'my2', q: 'What does the Founders’ Key open?', a: [['Mayor Constance', 'The Founders’ Strongroom across the river, where we’ll keep the town’s treasures. Master Hollis gave it a Time-Lock. Ask him how it works. I just nod.']] },
    { id: 'my3', q: 'Can I put something in the box?', a: [['Mayor Constance', 'Anything you like, dear. It’s for the future! The future can always use more… things.']] },
  ], 'Good luck with the speech!');
}
function tgMayorUse(id) {
  if (id !== 'tangle_speech') return false;
  take('tangle_speech'); setF('tangle_key_got');
  say([
    ['Mayor Constance', 'MY SPEECH! All three pages, and only slightly trampled!', { mood: 'happy' }],
    ['Mayor Constance', 'How can I thank you? Hmm. What does a town give a hero?'],
    ['Mayor Constance', 'Aha. The Founders’ Key! It opens the Strongroom across the river. Keep it safe forever. That’s what founders do.'],
    () => { give('tangle_key'); },
    ['Mayor Constance', 'I was going to keep it under my hat, but I keep losing hats. And speeches. And, once, a horse.'],
  ]);
  return true;
}
function tgHollisTalk() {
  tgMenu('Master Hollis', [
    { id: 'ho1', q: 'What’s a Time-Lock?', a: [['Master Hollis', 'My finest work! It FEELS the age of a key. A brand-new key? Clunk. Nope. A key that has truly lived three hundred years? Click! Open.'], ['Master Hollis', 'That way nobody can sneak back in time with a fresh copy of the key.'], ['me', 'Why would anyone sneak back in time?'], ['Master Hollis', 'Well! Just in case somebody ever invents time travel. You never know!', { mood: 'happy' }]] },
    { id: 'ho2', q: 'Do you have an apprentice?', a: [['Master Hollis', 'Tilly! I call her Sprocket: small, sharp, and keeps everything turning. She’s in the workshop building her first clock.'], ['Master Hollis', 'Stubborn as a stuck gear. She’ll be the best of us. Don’t tell her I said so. Her head’s big enough.']] },
    { id: 'ho3', q: 'Tell me about the Time-Bell.', a: [['Master Hollis', 'We cast it yesterday, from bell-metal Captain Spray brought over the sea. It hums all by itself. Never heard a bell do that.'], ['Master Hollis', 'They say if you listen closely, it hums yesterday, today and tomorrow all at once. Probably just the wind.']] },
  ], 'Thank you, Master Hollis!');
}
// Is the aged key lying in the box Today? Worked out from what the player holds, never from a "taken" flag: a save that
// lost the key (an old save that stopped half way through the hand-over) simply finds it in the box again.
function tgKeyInBox() { return F('tangle_hidden') && !has('tangle_oldkey') && !F('tangle_vault_open'); }
function tgBoxTalk() {
  if (tgPast()) {
    if (F('tangle_hidden')) return say([[null, 'The Founders’ Box, full of letters for the future. Somewhere at the bottom, wrapped in a hanky, is the Founders’ Key, waiting.']]);
    return say([[null, 'An oak chest lined with lead, full of letters for the folk of three hundred years from now. The Mayor will seal it into the tower’s cornerstone today.'], ...(has('tangle_key') ? [{ choices: [['Put the Founders’ Key inside', [() => tgBoxUse('tangle_key')]], ['Leave it', []]] }] : [])]);
  }
  if (tgNow()) {
    // three hundred years to the day: the box is due, and a key left in it on Founding Day has aged exactly what the Time-Lock asks for
    const plaque = [[null, 'A brass plaque on the cornerstone: “THE FOUNDERS’ BOX. Sealed on Founding Day. To be opened in three hundred years.”'], [null, 'Someone has chalked underneath: “THAT’S TODAY!!”'], [null, 'The seal was cut at dawn for the grand opening. Then the bell cracked, and everybody ran.']];
    if (tgKeyInBox()) return cutscene([{ say: [...plaque,
      [null, 'Three hundred years, to the day. You lift the lid of the Founders’ Box…'], () => { sfx('door'); },
      [null, 'Letters. A dried flower. A sandwich that has become a rock. And at the bottom, wrapped in a hanky…'],
      () => { give('tangle_oldkey'); setF('tangle_oldkey_got'); },
      ['me', 'The Founders’ Key! It’s gone all green and crusty. It waited three hundred years for me!'],
      ['me', 'NOW let’s see the Time-Lock call it “too shiny.”']] }]);
    if (F('tangle_hidden')) return say([[null, 'The opened Founders’ Box. Letters, a dried flower, and a three-hundred-year-old sandwich that is now technically a rock.']]);
    return say([...plaque, [null, 'You lift the lid. Letters, a dried flower, and a three-hundred-year-old sandwich that is now technically a rock.'],
      ...(F('tangle_vault_seen') ? [['me', 'No key in here. If only someone had put one in on Founding Day…']] : [])]);
  }
  // the future: the box was opened on time, three hundred years before (Today), and has been empty ever since
  return say([[null, tgBright() ? 'The Founders’ Box, kept open under glass. A card reads: “Opened right on time, three hundred years ago.”' : 'The Founders’ Box stands open and empty. A faded card reads: “Opened right on time, three hundred years ago.” A Tock sticker adds: LATE LETTERS WILL BE SHREDDED.'],
    ...(tgKeyInBox() ? [['me', 'Three hundred years ago from here is… Today. THAT’S when my key will be lying in this box.']] : F('tangle_vault_seen') && !F('tangle_hidden') && !F('tangle_vault_open') ? [['me', 'Empty. Anything left in here on Founding Day came out three hundred years ago.']] : [])]);
}
function tgBoxUse(id) {
  if (!tgPast()) { if (id === 'tangle_key' || id === 'tangle_oldkey') { say([['me', id === 'tangle_oldkey' ? 'It has done its waiting. Now it belongs in the Time-Lock.' : 'Too late to leave it here now. If I want something to be waiting in this box, I need to put it in on Founding Day.']]); return true; } return false; }
  if (id === 'tangle_key') {
    take('tangle_key'); setF('tangle_hidden'); sfx('door');
    say([[null, 'You wrap the shiny Founders’ Key in a hanky and tuck it into the bottom of the Founders’ Box.'], ...(tgActor('tangle_square', 'Mayor Constance') ? [['Mayor Constance', 'Inside? For whoever opens it in three hundred years? …How poetic. I’ll tell everyone it was my idea.', { mood: 'happy' }]] : []), ['me', 'Now it just has to wait. Three hundred years. No pressure, key.']]);
    return true;
  }
  if (id === 'tangle_speech') { say([['me', 'The Mayor will want her speech back first.']]); return true; }
  return false;
}
function tgBoxModel(K) {
  const v = tgView();
  if (v === 'past') { K.box({ x: 0, y: 0, w: 80, h: 30, d: 60, col: '#b89e78', tex: 'stone', tile: 30 }); K.box({ x: 0, y: -30, w: 60, h: 34, d: 40, col: '#8a5a32', tex: 'planks', tile: 24, r: 3 }); K.box({ x: 0, y: -62, w: 64, h: 8, d: 44, col: '#5a3a22', r: 2 }); for (const k of [-1, 1]) K.box({ x: k * 22, y: -30, w: 6, h: 36, d: 42, col: '#5a5a66', metal: 0.6 }); K.sphere({ x: 0, y: -48, z: 21, r: 4, col: '#d9a440', metal: 0.8 }); return; }
  const fut = v === 'future';
  K.box({ x: 0, y: 0, w: 90, h: 70, d: 50, col: fut && !tgBright() ? '#5a5a66' : '#c8b8a0', tex: 'stone', tile: 30 });
  K.picture({ x: 0, y: -37, z: 26, w: 82, h: 46, res: 4, key: 'tgcorner3' + fut, draw(c, w, h) { c.fillStyle = '#c9a24a'; rr(c, 1, 1, w - 2, h - 2, 4); c.fill(); c.fillStyle = '#3a2a20'; c.textAlign = 'center'; c.textBaseline = 'middle';
    // each line is shrunk until it fits the brass (two of them used to run off both edges)
    ['THE FOUNDERS’ BOX', 'Sealed on Founding Day', fut ? 'Opened 300 years ago' : '300 YEARS: OPEN ME!'].forEach((t, i) => { let fz = i ? 7 : 7.6; c.font = `800 ${fz}px Nunito, sans-serif`; const tw = c.measureText(t).width; if (tw > w - 10) { fz *= (w - 10) / tw; c.font = `800 ${fz}px Nunito, sans-serif`; } c.fillText(t, w / 2, 11 + i * 12); }); } });
}

// ---------- the future square: Tik ----------
function tgTikTalk() {
  if (tgBright()) return say([['Tik', 'BEEP-BOOP! Hello, friend! Lord Tock’s statue is now a fountain, and I am now a GARDENER. I have planted forty-one flowers. I named them all Kevin.', { mood: 'happy' }]]);
  tgMenu('Tik', [
    { id: 'tk1', q: 'Who are you?', a: [['Tik', 'UNIT TK-1. CALL ME TIK! I polish Lord Tock’s statue. Forty times a day.'], ['Tik', 'Please do not tell anyone that I like flowers. Flowers are… UNSCHEDULED.']] },
    { id: 'tk2', q: 'What happened here?', a: [['Tik', 'Three hundred years ago the Time-Bell cracked and nobody mended it. Time went wobbly. Lord Tock offered to keep it “in order.”'], ['Tik', 'Now everything is in order. Order, order, order. Bedtime is at four. I have never seen a sunset. Sunsets are after four.', { mood: 'sad' }]] },
    { id: 'tk3', q: 'Seen any glowing bell pieces?', a: () => [['Tik', 'MY SENSORS DETECT: ' + [!F('tangle_fb') && 'one in the old bridge gearhouse, if the bridge still stands', !F('tangle_fd') && 'one inside the Founders’ Strongroom, at the top of the Tockspire', !F('tangle_fc') && 'one that went to Founding Day, in the Guild’s vault'].filter(Boolean).join('; ') + '. BEEP.']] },
  ], 'Bye, Tik!');
}

// ---------- the quay ----------
function tgMoTalk() { tgMenu('Mo Barnacle', [
  { id: 'mo1', q: 'Caught anything?', a: [['Mo Barnacle', 'Since the bell cracked? A boot from three hundred years ago, a fish from three hundred years from now, and a cold.', { mood: 'sad' }], ['Mo Barnacle', 'The future fish had a little screen on its side. It said BE ON TIME. I threw it back.']] },
  { id: 'mo2', q: 'Seen a gear fly past?', when: () => F('tangle_jam_seen') && !F('tangle_gearB'), a: [['Mo Barnacle', 'A gear came whizzing over the rooftops and landed up on the crane arm! A pigeon’s been wearing it as a hat ever since.'], ['Mo Barnacle', 'Climb the crane if you like. Mind the pigeon. She bites.']] },
  { id: 'mo3', q: 'What’s up the hill path?', a: [['Mo Barnacle', 'Orchard Hill. Lovely apples. And Lookout Bluff, which nobody can climb, because it’s a sheer cliff with nothing growing on it. Shame. Best view on the island.']] },
], 'See you, Mo!'); }
function tgSprayTalk() { tgMenu('Captain Spray', [
  { id: 'sp1', q: 'Who are you?', a: [['Captain Spray', 'Captain Wendeline Spray of the Steady Hand! We sailed the bell-metal for the Time-Bell all the way across the Driftwind Sea.', { mood: 'happy' }]] },
  { id: 'sp2', q: 'What’s special about the bell-metal?', a: [['Captain Spray', 'It hums! All the way across the sea it hummed. Some nights it hummed songs I hadn’t heard yet. Gave me the shivers, and also some catchy tunes.']] },
  { id: 'sp3', q: 'Can I climb your rigging?', a: [['Captain Spray', 'Up the yardarms to the crow’s nest? Go on! Every sailor-in-training should. If you find my spare whistle up there, it’s yours.']] },
], 'Fair winds!'); }
function tgScanTalk() { say([['SCAN-O-TRON', 'HALT. SCANNING…'], ['SCAN-O-TRON', 'YOU ARE: LATE. YOU ARE: FROM THE WRONG CENTURY. YOU ARE: HOLDING A SUSPICIOUS BELL.'], ['SCAN-O-TRON', 'PENALTY: NONE. I AM ON MY BREAK. MY BREAK HAS LASTED ELEVEN YEARS. PLEASE DO NOT TELL LORD TOCK.']]); }

// ---------- Orchard Hill: Fen, the sundial, the sunny plot ----------
function tgFenTalk() {
  if (F('tangle_sundial') && F('tangle_acorn_got') && !has('tangle_acorn') && !F('tangle_planted')) return say([['Fen', 'Dropped your acorn, did you? Lucky it rolled back to me. Here.'], () => give('tangle_acorn')]);
  if (F('tangle_sundial') && !F('tangle_acorn_got')) {
    setF('tangle_acorn_got');
    return say([['Fen', 'You fixed my sundial! Look: at noon its shadow points straight at that sunny plot by the bluff. Sun from dawn to dusk!', { mood: 'happy' }], ['Fen', 'I’ve carried this clockoak acorn in my pocket for years, waiting for the right spot. And the right person.'], () => give('tangle_acorn'), ['Fen', 'You plant it! Clockoaks grow fast as gossip. Full sun, a good drink of water, and in a few hundred years… whoosh.'], ['Fen', 'There’s a bucket by the well if you need one.']]);
  }
  tgMenu('Fen', [
    { id: 'fe1', q: 'What’s wrong with the sundial?', when: () => !F('tangle_sundial'), a: [['Fen', 'Some clumsy clot bumped it this morning. A tall fellow with a clock for a face. Now it says it’s teatime at breakfast.'], ['Fen', 'A sundial’s pointer has to point NORTH to tell true time. But the N on the old stone wore off ages ago. The other letters are still there, mind.']] },
    { id: 'fe2', q: 'What are you growing?', a: [['Fen', 'Apples, pears and patience. But what I really want is a tree up on Lookout Bluff. Wouldn’t that be grand? You could climb it right to the top!'], ['Fen', 'Trouble is, a tree that big would take three hundred years. I don’t have three hundred years. I have Tuesday.']] },
    { id: 'fe3', q: 'Why is that plot so special?', a: [['Fen', 'The sunny plot! The only spot on this hill that gets sun all day long. I’ve been saving it for the right seed.']] },
  ], 'Bye, Fen!');
}
function tgFenUse(id) { if (id === 'tangle_acorn') { say([['Fen', 'Not in my hand, silly! In the sunny plot by the bluff!', { mood: 'happy' }]]); return true; } if (id === 'tangle_bucket') { say([['Fen', 'The well’s just over there. Fill it up!']]); return true; } return false; }
function tgRowanTalk() { tgMenu('Ranger Rowan', [
  { id: 'ro1', q: 'Who are you?', a: [['Ranger Rowan', 'Ranger Rowan Oakhollow! My great-great-great-great-grandma Fen planted half this orchard.', { mood: 'happy' }]] },
  { id: 'ro2', q: 'What’s on top of Lookout Bluff?', a: () => (F('tangle_tree') ? [['Ranger Rowan', 'The Great Clockoak’s top branches, and the best view in Tanglewatch. Funny… I remember the tree being here forever. But I ALSO remember it not being here. My head itches.']] : [['Ranger Rowan', 'Something shiny landed up there this morning! But it’s a sheer cliff. Family legend says Grandma Fen always wanted a tree on the bluff, but she “never found the right seed.”'], ['Ranger Rowan', 'Or the right person. That’s the other half of the legend. Nobody knows what it means.']]) },
], 'See you, Ranger!'); }
function tgSundialPuzzle() {
  return { title: 'Fen’s sundial', w: 640, h: 400, solvedFlag: 'tangle_sundial', already: 'The sundial points true north now.',
    hint: 'A sundial’s pointer (the gnomon) must point NORTH. The N wore away, but two other letters didn’t. Click the arrows to turn it.',
    init: () => ({ dir: 5 }),
    draw(c, st, t) {
      c.fillStyle = '#7a8a3a'; c.fillRect(0, 0, 640, 400); for (let i = 0; i < 50; i++) { c.fillStyle = 'rgba(40,60,20,.25)'; c.fillRect(hash(i) * 640, hash(i + 9) * 400, 3, 9); }
      const cx = 260, cy = 200; circ(c, cx, cy, 160); fs(c, '#b89e78', 4); circ(c, cx, cy, 130); fs(c, '#d8c8a8', 3);
      // the compass letters carved in the base: only S and E are still readable (N is top-right, worn away)
      const L = [['N', 1, true], ['E', 3, false], ['S', 5, false], ['W', 7, true]];
      for (const [ch, k, worn] of L) { const a = k * TAU / 8 - Math.PI / 2; c.fillStyle = worn ? 'rgba(90,70,50,.18)' : '#5a3a22'; c.font = '800 28px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(worn ? '?' : ch, cx + Math.cos(a) * 146, cy + Math.sin(a) * 146); }
      // hour marks
      c.strokeStyle = '#5a3a22'; c.lineWidth = 2; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; c.beginPath(); c.moveTo(cx + Math.cos(a) * 100, cy + Math.sin(a) * 100); c.lineTo(cx + Math.cos(a) * 122, cy + Math.sin(a) * 122); c.stroke(); }
      // the gnomon (a wedge) and its shadow
      const a = st.dir * TAU / 8 - Math.PI / 2, ok = st.dir === 1, aN = TAU / 8 - Math.PI / 2;
      // At noon the sun stands in the south, so the shadow falls to the north. It is only drawn as a clean line once the
      // pointer points north too (until then it is a shapeless blot: the letters S and E are the clue, not the shadow).
      if (ok) { c.save(); c.translate(cx, cy); c.rotate(aN + Math.PI / 2); c.fillStyle = 'rgba(40,30,20,.35)'; c.beginPath(); c.moveTo(-15, 6); c.lineTo(15, 6); c.lineTo(0, -138); c.closePath(); c.fill(); c.restore(); }
      else { c.fillStyle = 'rgba(40,30,20,.25)'; circ(c, cx, cy, 30); c.fill(); }
      c.save(); c.translate(cx, cy); c.rotate(a + Math.PI / 2);
      c.beginPath(); c.moveTo(-8, 10); c.lineTo(8, 10); c.lineTo(0, -110); c.closePath(); fs(c, '#d9a440', 3); c.restore();
      circ(c, cx, cy, 12); fs(c, '#8a6a3a');
      // the noon sun, low in the south (beyond the S)
      circ(c, 64, 334, 30); fs(c, '#ffe27a'); c.fillStyle = '#3a2418'; c.font = '700 14px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('noon sun', 64, 384);
      pzButton(c, 470, 220, 70, 50, '‹ Turn', false); pzButton(c, 550, 220, 70, 50, 'Turn ›', false);
      c.fillStyle = ok ? '#fff6c8' : '#fff3d6'; c.font = '700 15px Nunito, sans-serif'; c.textAlign = 'center';
      if (ok) { c.fillText('The noon shadow', 545, 300); c.fillText('falls true north!', 545, 320); } else c.fillText('Which way is north?', 545, 310);
    },
    click(x, y, st) { if (inRect(x, y, 470, 220, 70, 50)) { st.dir = (st.dir + 7) % 8; sfx('click'); } if (inRect(x, y, 550, 220, 70, 50)) { st.dir = (st.dir + 1) % 8; sfx('click'); } },
    check: (st) => st.dir === 1,
    onSolve() { say([[null, 'Clunk. The sundial clicks into place, pointing true north. Its noon shadow stretches across the hill… right to a patch of soil by the bluff.'], ['Fen', 'You did it! Come here, come here!', { mood: 'happy' }]]); },
  };
}
function tgSundial3d(K, old) {
  K.cyl({ x: 0, y: 0, r: 22, rt: 18, h: 50, col: '#b89e78', tex: 'stone', tile: 30 }); K.cyl({ x: 0, y: -50, r: 38, h: 8, col: old && tgFut() && !tgBright() ? '#5a5a66' : '#d8c8a8', tex: 'stone', tile: 30, seg: 24 });
  const g = K.group({ x: 0, y: -58, z: 0, dynamic: true }); const w = K.extrude({ parent: g, pts: [[-2, 0], [30, 0], [-2, -30]], d: 3, col: '#d9a440', metal: 0.7 });
  return () => { g.rotation.y = (old || F('tangle_sundial')) ? -0.6 : 1.9; };
}
function tgPlotTalk() {
  if (F('tangle_tree')) return say([[null, 'A tiny clockoak sprout, two leaves and a twirly stem. In three hundred years it’s going to be ENORMOUS.'], ['me', 'Only one way to find out… hop to Today!']]);
  if (F('tangle_planted')) return say([[null, 'Your clockoak acorn is tucked into the sunny plot. It looks thirsty.']]);
  return say([[null, F('tangle_sundial') ? 'The sunny plot: soft dark soil that gets sun from dawn to dusk. Perfect for planting something.' : 'A patch of soft dark soil at the foot of Lookout Bluff. Fen seems to be saving it for something.']]);
}
function tgPlotUse(id) {
  if (id === 'tangle_acorn') { if (F('tangle_planted')) return false; take('tangle_acorn'); setF('tangle_planted'); sfx('pop'); say([[null, 'You press the clockoak acorn into the sunny soil and pat it down.'], ['me', has('tangle_water') ? 'Now a good drink of water.' : 'Now it needs water. There’s a well and a bucket over by Fen.']]); return true; }
  if (id === 'tangle_water') { if (!F('tangle_planted')) { say([['me', 'Water first? I should plant something here first.']]); return true; } take('tangle_water'); give('tangle_bucket', true); setF('tangle_tree'); sfx('splash');
    cutscene([{ say: [[null, 'Glug glug glug. The soil drinks it all… and a tiny green sprout pokes out, with a twirly stem like a clock spring.']] }, { wait: 0.3 }, { say: [['Fen', 'A clockoak! Planted in the sunny plot! In three hundred years it’ll be the tallest tree on the island!', { mood: 'happy' }], ['me', 'Three hundred years… I know a shortcut.'], [null, 'Hop to Today to see how it grew!']] }]); return true; }
  if (id === 'tangle_bucket') { say([['me', 'An empty bucket won’t help. I should fill it at the well.']]); return true; }
  return false;
}
function tgPlot3d(K) {
  K.box({ x: 0, y: 2, w: 100, h: 6, d: 60, col: '#5a3a22', tex: 'grass', tile: 40, cast: false });
  if (F('tangle_sundial')) { K.glow({ x: 0, y: -8, z: 10, r: 60, col: '#fff2a0', opacity: 0.4, pulse: 2 }); }
  if (F('tangle_planted')) K.sphere({ x: 0, y: -2, r: 8, sy: 0.5, col: '#4a2a14' });
  if (F('tangle_tree')) { K.cyl({ x: 0, y: 0, r: 2, h: 34, col: '#5a8a3a' }); for (const k of [-1, 1]) { const l = K.sphere({ x: k * 9, y: -30, r: 9, sx: 1.4, sy: 0.4, col: '#6cb957' }); l.rotation.z = k * 0.4; } }
}

// ---------- Tick-Tock Lane: Juni, the crier, Nova ----------
function tgJuniTalk() {
  const first = !F('tangle_juni_met'); setF('tangle_juni_met');
  tgMenu('Juni', [
    { id: 'ju1', q: 'How’s the lemonade business?', a: [['Juni', 'Terrible! Ever since the bell cracked, half my customers are from the olden days and pay in CHICKENS.'], ['Juni', 'Also my lemonade is… fine. It’s FINE. It’s missing something. I don’t know what.', { mood: 'sad' }]] },
    { id: 'ju2', q: 'Did you see a gear fly by?', when: () => F('tangle_jam_seen') && !F('tangle_gearA'), a: [['Juni', 'YES! It bonked off my head and landed right on top of the fountain! I’d get it, but I’m guarding the lemonade.'], ['Juni', 'Jump on the fountain’s rim, then hop up to the top.']] },
    { id: 'ju3', q: 'Do you believe in time travel?', a: [['Juni', 'I believe in it SO MUCH. But nobody believes ME. If I could prove it, I’d be famous!'], ['Juni', 'Tell me something only a time traveler could know. Something about ME. Then I’ll believe.']] },
    { id: 'ju4', q: 'Your lemonade needs a pinch of salt.', when: () => F('tangle_nova_secret') && !F('tangle_juni_done'), a: [['Juni', 'Salt? In LEMONADE? That’s ridiculous. That’s…'], () => sfx('pop'), ['Juni', '…PERFECT. It’s PERFECT! How did you know?!', { mood: 'wow' }], ['me', 'Your great-great-great-granddaughter told me. In three hundred years. It’s the family recipe.'], ['Juni', 'So I… invent the family recipe… because my great-great-great-granddaughter told you… because I invented it?'], ['Juni', 'I need to sit down. Here, take the tip jar. You EARNED it.'], () => { setF('tangle_juni_done'); addCoins(25, P.x, P.y - 80); }] },
    { id: 'ju5', q: 'Who’s the old clockmaker?', a: [['Juni', 'Mrs. Brasswick? The grown-ups call her that. The REALLY old-timers call her Sprocket. Nobody knows why. She hums a lot.']] },
  ], 'Bye, Juni!');
}
function tgCrierTalk() {
  if (F('tangle_speech_got') && !has('tangle_speech') && !F('tangle_key_got')) return say([['Crier Horatio', 'HEAR YE: you dropped these! The Mayor’s papers, all three pages!'], () => give('tangle_speech')]);
  if (!F('tangle_speech_got')) {
    setF('tangle_speech_got');
    return say([['Crier Horatio', 'HEAR YE, HEAR YE! It is… SOME O’CLOCK! And all is… PROBABLY well!'], ['me', 'You don’t know what time it is?'], ['Crier Horatio', 'Of course not! The clocks aren’t BUILT yet! That’s the whole point of founding a clock town!'], ['Crier Horatio', 'Oh, and HEAR YE: I found these papers blowing down the lane. A very moving poem. “Citizens! Friends! People standing at the back!”'], ['me', 'That’s the Mayor’s speech! She’s looking for it.'], ['Crier Horatio', 'Then take it to her! I’m a crier, not a reader. Mostly a crier. I cry quite a lot, actually.'], () => give('tangle_speech')]);
  }
  tgMenu('Crier Horatio', [
    { id: 'cr1', q: 'What time is it?', a: [['Crier Horatio', 'HEAR YE! It is… a bit after the last time I said it! And all is WELL-ISH!']] },
    { id: 'cr2', q: 'How did people tell time before clocks?', a: [['Crier Horatio', 'Sundials, when it’s sunny! Candles with marks on them! Water dripping out of a bowl! And ME, guessing, LOUDLY!']] },
  ], 'HEAR YE: bye!');
}
function tgNovaTalk() {
  if (tgBright()) return say([['Nova', 'You DID it! The sky is blue! Lord Tock’s posters turned into flower boxes! I’m opening a lemonade stand, obviously.', { mood: 'happy' }], ['Nova', 'Family recipe. Pinch of salt.']]);
  tgMenu('Nova', [
    { id: 'no1', q: 'Who are you?', a: [['Nova', 'Psst! You’re not a Tick-Trooper. You’ve got a FACE. I’m Nova. I’m in the Resistance. The Resistance is me.'], ['Nova', 'Lord Tock made the whole town run on his schedule. Bedtime at four. Fun at… never.']] },
    { id: 'no2', q: 'What was this street like long ago?', a: [['Nova', 'Right here was my great-great-great-grandma Juni’s lemonade stand! The best in Tanglewatch.'], ['Nova', 'Family recipe: lemons, sugar, water and a pinch of SALT. The salt’s the secret. Nobody believes me.'], () => setF('tangle_nova_secret')] },
    { id: 'no3', q: 'Know anything about the Guild?', a: [['Nova', 'The old Guildhall is the Ministry of Punctuality now. There’s a plaque in there with the Guild’s ancient watchword, carved in little wedges. Nobody can read it.'], ['Nova', 'Except maybe someone who’s been to a museum. Museums are illegal now. Too much looking at the past.']] },
  ], 'Stay sneaky, Nova!');
}

// ---------- the Gearbridge: Ned, the gearbox, Tock's jam ----------
function tgJamCutscene() {
  if (F('tangle_jam_seen') || STORY.cut) return;
  setF('tangle_jam_seen');
  const t = SCENES.tangle_river.actors.find((a) => a.name === 'Mister Tock'); t.x = 780; t.y = 360;
  cutscene([
    { do: () => { TG.tockAt = 'tangle_river'; tgPoof(780, 360); } },
    { cam: 760, y: 320, t: 0.8 },
    { say: [['Ned', 'Hey! You! Get off my bridge pylon!'], ['Mister Tock', 'Tick. Tock. A bridge is just a door that hasn’t made up its mind.', { mood: 'smug' }], ['Mister Tock', 'I’ve decided for it: CLOSED. And I collect gears.']] },
    { do: () => { sfx('click'); tgThrowGear(780, 300, -1); }, wait: 0.5 },
    { do: () => { sfx('click'); tgThrowGear(780, 300, -1.4); }, wait: 0.7 },
    { say: [[null, 'Tock yanks two small gears out of the bridge’s gearbox and flings them over the rooftops. One sails toward Tick-Tock Lane, one toward the harbor.'], ['Mister Tock', 'Fetch!']] },
    { do: () => tgTockGone(), wait: 0.6 },
    { cam: null },
    { say: [['Ned', 'MY BRIDGE! And my LUNCH is on the other side! I left it on the bench by the water tower!', { mood: 'angry' }], ['Ned', 'The gearbox needs those gears. Without them, the bridge just goes up and up and up. Like my blood pressure.']] },
  ]);
}
function tgThrowGear(x, y, dir) { projectiles.push({ x, y, vx: dir * 420, vy: -620, g: 900, r: 10, t: 0, update(dt, p) { p.t += dt; if (p.t > 1.6) p.dead = true; }, draw(c, p) { gearShape(c, p.x, p.y, 12, 8, p.t * 12, '#e0b04e'); } }); }
function tgNedTalk() {
  if (has('tangle_lunch')) return tgNedUse('tangle_lunch');
  tgMenu('Ned', [
    { id: 'ne1', q: 'How do I fix the bridge?', when: () => !F('tangle_bridge'), a: () => [['Ned', 'Fix the gearbox! The crank turns clockwise. The bridge winch has to turn clockwise too, to lower her down.'], ['Ned', 'Remember: when two gears mesh, they turn OPPOSITE ways. So count your gears.'], ...(!(has('tangle_gear') && has('tangle_gear2')) ? [['Ned', 'And we need Tock’s two stolen gears back. One went toward the lane, one toward the harbor.']] : [])] },
    { id: 'ne2', q: 'How long have you been bridge-keeper?', a: [['Ned', 'Forty years. My grandpa did it before me, and his grandpa before him. First one was a lady called Dot, back on Founding Day. Measured the river herself.']] },
    { id: 'ne3', q: 'What’s in your lunch?', a: [['Ned', 'Cheese and pickle. Every day for forty years. Don’t judge me.']] },
    { id: 'ne4', q: 'How’s the bridge now?', when: () => F('tangle_bridge'), a: [['Ned', 'Smooth as butter! She’ll stand for centuries now. Probably. If somebody oils her. I’ll leave a note.']] },
  ], 'Bye, Ned!');
}
function tgNedUse(id) {
  if (id === 'tangle_lunch') { take('tangle_lunch'); setF('tangle_lunch_done'); say([['Ned', 'MY LUNCH! You crossed the river for my LUNCH?', { mood: 'wow' }], ['Ned', 'It’s a bit… vintage. I’ll eat it anyway. Here, a reward for a hero.'], () => addCoins(20, P.x, P.y - 80)]); return true; }
  if (id === 'tangle_gear' || id === 'tangle_gear2') { say([['Ned', 'That’s one of mine! Put it in the gearbox. It’s right behind me.']]); return true; }
  return false;
}
function tgGearPuzzle() {
  const smalls = 1 + (has('tangle_gear') ? 1 : 0) + (has('tangle_gear2') ? 1 : 0);
  return { title: 'The bridge gearbox', w: 640, h: 400, solvedFlag: 'tangle_bridge', already: 'The bridge is down. Ned is weeping with joy.', solveDelay: 1600,
    hint: 'Fill the gap between the crank and the winch. The winch must turn CLOCKWISE to lower the bridge. Meshing gears turn opposite ways!',
    init: () => ({ seq: [], msg: `You have ${smalls} small gear${smalls > 1 ? 's' : ''} and 1 big gear.`, spin: 0, dir: 0, ok: false }),
    draw(c, st, t) {
      c.fillStyle = '#2a3440'; c.fillRect(0, 0, 640, 400); c.fillStyle = '#3a4656'; rr(c, 16, 16, 608, 230, 14); c.fill();
      const y = 130, u = 80, x0 = 110;
      if (st.dir) st.spin += 1 / 60 * 2;
      const rot = (k) => st.spin * (k % 2 ? -1 : 1) * (st.dir || 0);
      gearShape(c, x0, y, u * 0.5, 10, rot(0), '#e8524a'); circ(c, x0, y, 7); fs(c, '#3a3440'); c.fillStyle = '#fff'; c.font = '800 13px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('CRANK (turns clockwise)', x0 + 30, y + u * 0.5 + 24);
      let x = x0 + u * 0.5, k = 1;
      for (const g of st.seq) { const r = g === 'B' ? u : u * 0.5; gearShape(c, x + r, y, r, g === 'B' ? 18 : 10, rot(k), '#e0b04e'); circ(c, x + r, y, 6); fs(c, '#6a4a2a'); x += r * 2; k++; }
      const wx = x0 + u * 0.5 + 3 * u + u * 0.5;
      const conn = st.seq.reduce((s, g) => s + (g === 'B' ? 2 : 1), 0) === 3;
      gearShape(c, wx, y, u * 0.5, 10, conn ? rot(k) : 0, '#62c6c9'); circ(c, wx, y, 7); fs(c, '#3a3440'); c.fillStyle = '#fff'; c.fillText('BRIDGE WINCH', wx, y + u * 0.5 + 24);
      for (let i = 0; i < 3; i++) { c.strokeStyle = 'rgba(255,255,255,.18)'; c.setLineDash([4, 6]); c.strokeRect(x0 + u * 0.5 + i * u + 4, y - u * 0.5, u - 8, u); c.setLineDash([]); }
      pzButton(c, 30, 270, 150, 46, 'Add small gear', false); pzButton(c, 190, 270, 140, 46, 'Add big gear', false); pzButton(c, 340, 270, 110, 46, 'Clear', false); pzButton(c, 470, 270, 140, 46, 'CRANK!', false, '#9fe0a0');
      c.fillStyle = st.ok ? '#9fe0a0' : '#fff3d6'; c.font = '700 15px Nunito, sans-serif'; c.textAlign = 'left'; (String(st.msg).match(/.{1,70}(\s|$)/g) || [st.msg]).forEach((ln, i) => c.fillText(ln.trim(), 30, 344 + i * 22));
    },
    click(x, y, st) {
      const width = st.seq.reduce((s, g) => s + (g === 'B' ? 2 : 1), 0), nS = st.seq.filter((g) => g === 'S').length, nB = st.seq.filter((g) => g === 'B').length;
      if (inRect(x, y, 30, 270, 150, 46)) { if (nS >= smalls) { st.msg = smalls < 3 ? 'No more small gears! Tock threw the other two away. Find them in Tick-Tock Lane and at the harbor.' : 'That’s all your small gears.'; sfx('wrong'); } else if (width + 1 > 3) { st.msg = 'No room for another gear.'; sfx('wrong'); } else { st.seq.push('S'); st.dir = 0; sfx('click'); } }
      if (inRect(x, y, 190, 270, 140, 46)) { if (nB >= 1) { st.msg = 'You only have one big gear.'; sfx('wrong'); } else if (width + 2 > 3) { st.msg = 'The big gear won’t fit in there.'; sfx('wrong'); } else { st.seq.push('B'); st.dir = 0; sfx('click'); } }
      if (inRect(x, y, 340, 270, 110, 46)) { st.seq = []; st.dir = 0; st.msg = 'Cleared.'; sfx('click'); }
      if (inRect(x, y, 470, 270, 140, 46)) {
        if (width < 3) { st.msg = 'The gears don’t reach the winch yet. Fill the whole gap.'; sfx('wrong'); return; }
        st.dir = 1;
        if (st.seq.length % 2 === 1) { st.ok = true; st.msg = `Crank clockwise, then ${st.seq.map((g, i) => i % 2 ? 'clockwise' : 'anti-clockwise').join(', ')}, so the winch turns CLOCKWISE! The bridge creaks down… CLUNK!`; sfx('lever'); }
        else { st.msg = 'BOINNNG! The winch spins the wrong way and the bridge goes UP even more. Two gears in between means the winch turns backwards. Try an odd number!'; sfx('boing'); }
      }
    },
    check: (st) => st.ok,
    onSolve() { take('tangle_gear'); take('tangle_gear2'); cutscene([{ shake: [6, 0.6], sfx: 'chug', wait: 0.4 }, { cam: 1200, t: 1.2 }, { say: [[null, 'Clank… clank… CLUNK. The two leaves of the Gearbridge swing down and meet in the middle.'], ['Ned', 'YOU FIXED IT! She’ll stand for centuries now!', { mood: 'happy' }], ['me', 'Centuries, huh? I wonder what she looks like in the future…']] }, { cam: null }]); },
  };
}
function tgGearbox3d(K) {
  K.box({ x: 0, y: 0, w: 80, h: 110, d: 50, col: '#3a7ab8', metal: 0.3, r: 4 }); K.box({ x: 0, y: -14, w: 64, h: 80, d: 1, z: 25.6, col: '#1f2c3c', cast: false }); K.box({ x: 0, y: -14, w: 64, h: 80, d: 3, z: 35, col: '#cfefff', opacity: 0.2, cast: false });
  const fixed = F('tangle_bridge');
  tgGear(K, { x: -16, y: -70, z: 29, d: 5, r: 14, col: '#e8524a', spin: fixed ? 1.5 : 0 }); tgGear(K, { x: 14, y: -50, z: 29, d: 5, r: 12, col: '#e0b04e', spin: fixed ? -1.7 : 0 }); if (fixed) tgGear(K, { x: -10, y: -30, z: 29, d: 5, r: 12, col: '#e0b04e', spin: 1.7 });
  K.cyl({ x: 40, y: -60, r: 5, h: 30, col: '#9aa2b4', metal: 0.7, rz: Math.PI / 2 });
}
function tgDotTalk() { tgMenu('Surveyor Dot', [
  { id: 'do1', q: 'What are you measuring?', a: [['Surveyor Dot', 'The river! Someday there’ll be a bridge right here. A DRAWBRIDGE, with GEARS! I’ve already named the gears. That one’s Gerald.', { mood: 'happy' }]] },
  { id: 'do2', q: 'How do I get across?', a: [['Surveyor Dot', 'Hop on the stepping stones! They’re a bit slippery. Just like my handwriting.']] },
  { id: 'do3', q: 'What’s on the far bank?', a: [['Surveyor Dot', 'The miller’s windmill, and the new Strongroom Master Hollis is building. With a Time-Lock! He says it’s “in case of time travel.” He is a very silly man.']] },
], 'Bye, Dot!'); }

// ---------- the Guildhall: the watchword ----------
function tgWhitlockTalk() {
  setF('tangle_guard_met');
  if (F('tangle_watchword')) return say([['Brother Whitlock', 'You knew the watchword! Even I don’t know the watchword. I was asleep at the meeting where we chose it. zzz…']]);
  tgMenu('Brother Whitlock', [
    { id: 'wh1', q: 'Can I see the vault?', a: [['Brother Whitlock', 'Halt! Who goes… zzz… there? Oh. Hello.'], ['Brother Whitlock', 'Only Guild members may enter. Turn the three dials of the lock to the watchword. Three numbers.'], ['Brother Whitlock', 'And this morning a strange glowing shard fell through the roof and landed on the treasure shelf. Very rude of it.']] },
    { id: 'wh2', q: 'What’s the watchword?', a: [['Brother Whitlock', 'I can’t tell you! Also, I don’t know. I fell asleep at the meeting.'], ['Brother Whitlock', 'The Guild carves all its secrets in the ancient wedge-numbers, so thieves can’t read them. We’re carving the watchword on a plaque this very week. It’ll last for centuries!', { mood: 'happy' }]] },
    { id: 'wh3', q: 'Why are the dials numbered up to 59?', a: [['Brother Whitlock', 'Sixty marks per dial, like minutes on a clock face. We clockmakers love a sixty.']] },
  ], 'Sleep well!');
}
function tgDialPuzzle() {
  if (!F('tangle_guard_met')) setF('tangle_guard_met');
  const W = [12, 24, 7];
  return { title: 'The watchword lock', w: 640, h: 400, solvedFlag: 'tangle_watchword', already: 'The vault door stands open.',
    hint: 'Three dials, 0 to 59. The watchword was carved in wedge-numbers on a plaque that lasted for centuries.',
    init: () => ({ v: [0, 0, 0] }),
    draw(c, st, t) {
      c.fillStyle = '#3a2418'; c.fillRect(0, 0, 640, 400); rr(c, 30, 30, 580, 250, 20); fs(c, '#8a6a3a', 4);
      for (let i = 0; i < 3; i++) { const x = 140 + i * 180, y = 150; circ(c, x, y, 70); fs(c, '#e0b04e', 4); circ(c, x, y, 54); fs(c, '#fff3d6', 3); for (let k = 0; k < 60; k += 5) { const a = k / 60 * TAU - Math.PI / 2; c.strokeStyle = '#5a3a22'; c.lineWidth = k % 15 ? 1.5 : 3; c.beginPath(); c.moveTo(x + Math.cos(a) * 46, y + Math.sin(a) * 46); c.lineTo(x + Math.cos(a) * 54, y + Math.sin(a) * 54); c.stroke(); }
        const a = st.v[i] / 60 * TAU - Math.PI / 2; c.strokeStyle = '#b0503a'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 40, y + Math.sin(a) * 40); c.stroke(); circ(c, x, y, 7); fs(c, '#5a3a22');
        c.fillStyle = '#3a2418'; c.font = '800 26px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(st.v[i]), x, y + 26 > y ? y + 92 : y);
        [['−10', -10], ['−1', -1], ['+1', 1], ['+10', 10]].forEach(([lb], j) => pzButton(c, x - 84 + j * 42, 300, 40, 40, lb, false)); }
      c.fillStyle = '#ffe6a0'; c.font = '700 15px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('Turn each dial, then the vault will open by itself.', 320, 370);
    },
    click(x, y, st) { for (let i = 0; i < 3; i++) { const cx = 140 + i * 180; [-10, -1, 1, 10].forEach((d, j) => { if (inRect(x, y, cx - 84 + j * 42, 300, 40, 40)) { st.v[i] = (st.v[i] + d + 60) % 60; sfx('tick'); } }); } },
    check: (st) => st.v.every((v, i) => v === W[i]),
    onSolve() { sfx('door'); say([[null, 'Click. Click. CLUNK. The vault door swings open!'], ['Brother Whitlock', 'Correct! …How did you know? NOBODY knows! I don’t even know!', { mood: 'wow' }], ['me', 'Let’s just say I read it six hundred years from now.']]); },
  };
}
function tgDrawWedge(c, x, y, s, kind) { c.beginPath(); if (kind === 1) { c.moveTo(x - s * 0.5, y - s); c.lineTo(x + s * 0.5, y - s); c.lineTo(x, y + s * 0.2); } else { c.moveTo(x + s * 0.6, y - s * 0.55); c.lineTo(x + s * 0.6, y + s * 0.55); c.lineTo(x - s * 0.6, y); } c.closePath(); c.fill(); }
function tgDrawWedgeNum(c, x, y, n, s) { const tens = Math.floor(n / 10), ones = n % 10; let cx = x; for (let i = 0; i < tens; i++) { tgDrawWedge(c, cx, y, s, 10); cx += s * 1.4; } if (tens) cx += s * 0.4; for (let i = 0; i < ones; i++) { const row = ones > 4 ? (i < Math.ceil(ones / 2) ? 0 : 1) : 0, col = ones > 4 ? (row ? i - Math.ceil(ones / 2) : i) : i; tgDrawWedge(c, cx + col * s * 1.1, y + row * s * 1.25 - (ones > 4 ? s * 0.6 : 0), s, 1); } }
function tgDrawPlaque(c, w, h) {
  c.fillStyle = '#7a7a84'; c.fillRect(0, 0, w, h); c.strokeStyle = '#4a4a54'; c.lineWidth = 4; c.strokeRect(4, 4, w - 8, h - 8);
  c.fillStyle = '#2a2830'; c.font = '800 8px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('THE GUILD’S WATCHWORD', w / 2, 16);
  [12, 24, 7].forEach((n, i) => tgDrawWedgeNum(c, 18, 38 + i * 28, n, 6));
  c.font = '700 6px Nunito, sans-serif'; c.fillText('first · second · third', w / 2, h - 8);
}
function tgPlaqueTalk() {
  if (!has('tangle_rubbing')) { give('tangle_rubbing', true); setF('tangle_rubbing_got'); }
  openNote({ title: 'A plaque in the old Guild wall', style: 'paper', w: 440, h: 150, button: 'Got it',
    text: 'THE GUILD’S WATCHWORD, carved on Founding Day. Three numbers, read top to bottom, in the ancient wedge-numbers.\n(You make a charcoal rubbing of it. It’s in your bag now.)',
    draw(c, w, h) { c.fillStyle = '#7a7a84'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a2830'; c.font = '800 14px Nunito, sans-serif'; c.textAlign = 'left'; ['first', 'second', 'third'].forEach((l, i) => { c.fillText(l, 20, 34 + i * 46); tgDrawWedgeNum(c, 130, 34 + i * 46, [12, 24, 7][i], 11); }); } });
}
function tgShowRubbing() { openNote({ title: 'Watchword Rubbing', style: 'paper', w: 440, h: 150, text: 'Three numbers in wedges, read top to bottom. The Museum of Time’s Old Numbers card explains how to read them.', draw(c, w, h) { c.fillStyle = '#e8e2d4'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a2830'; c.font = '800 14px Nunito, sans-serif'; c.textAlign = 'left'; ['first', 'second', 'third'].forEach((l, i) => { c.fillText(l, 20, 34 + i * 46); tgDrawWedgeNum(c, 130, 34 + i * 46, [12, 24, 7][i], 11); }); } }); }
function tgHesperTalk() { tgMenu('Dr. Hesper Dial', [
  { id: 'he1', q: 'What is this place?', a: [['Dr. Hesper Dial', 'The Museum of Time! Sundials, pendulums, escapements, a cuckoo clock that only cuckoos on birthdays… I LOVE it here. I sleep here. Not on purpose.', { mood: 'happy' }]] },
  { id: 'he2', q: 'Can you read old numbers?', a: [['Dr. Hesper Dial', 'Babylonian wedge-numbers? Of course! Look at the clay tablet in the case. Tall wedge, one. Sideways wedge, ten. Easy-peasy, four-thousand-year-old lemon squeezy.']] },
  { id: 'he3', q: 'Was this building always a museum?', a: [['Dr. Hesper Dial', 'No! On Founding Day it was the Guild of Clockmakers. Legend says they carved their secret watchword on a plaque somewhere in these walls.'], ['Dr. Hesper Dial', 'We’ve never found it. It must be behind three hundred years of plaster. Maybe someday, someone will knock these walls down and see it. Hopefully not soon. I like my walls.']] },
  { id: 'he4', q: 'Why 60 minutes?', a: [['Dr. Hesper Dial', 'The Babylonians counted in sixties! Sixty splits evenly into 2, 3, 4, 5, 6, 10, 12, 15, 20 and 30 pieces. Very handy for sharing pies.'], ['Dr. Hesper Dial', 'Try it with your hands: count the twelve finger-bones on one hand with your thumb, and use the other hand’s five fingers to keep track. Twelve times five: sixty!']] },
], 'Thanks, Dr. Dial!'); }
function tgTabletTalk() { if (!has('tangle_card')) { give('tangle_card'); say([[null, 'A clay tablet covered in wedge marks. Beside it, a stack of cards: “TAKE ONE! How to read Babylonian numbers.”'], () => openNote(ITEMS.tangle_card.read)]); } else openNote(ITEMS.tangle_card.read); }

// ---------- the Strongroom ----------
function tgTimeLockTalk() { setF('tangle_vault_seen'); say([[null, 'A brass lock the size of a door, ticking softly. Its plate reads: “TIME-LOCK. I open only for my own key, aged by three hundred honest years. No shortcuts. — Hollis.”'], [null, 'Scratched underneath with a screwdriver: “TICK. TOCK. WHY WON’T YOU OPEN?!”']]); }
function tgTimeLockUse(id) {
  if (id === 'tangle_key') { setF('tangle_vault_seen'); say([[null, 'You slide in the shiny Founders’ Key. The lock goes very quiet… then CLUNK, it spits the key back out.'], [null, 'A little brass flag pops up: TOO SHINY. THIS KEY SKIPPED ITS YEARS INSTEAD OF LIVING THEM.'], ['me', 'So it only opens for a key that really LIVED three hundred years… Where could a key sit and wait that long, starting on Founding Day?']]); sfx('locked'); return true; }
  if (id === 'tangle_oldkey') { cutscene([{ say: [[null, 'You slide in the green, crusty Founders’ Key. The lock sniffs it… tick… tick…'], () => { sfx('click'); }, [null, 'Three hundred honest years, from Founding Day to Today. CLICK. CLACK. CLUNK! The Time-Lock swings open!']] }, { do: () => { take('tangle_oldkey'); setF('tangle_vault_open'); sfx('door'); shake(5, 0.4); } }, { wait: 0.4 }, { say: [['Ratchet', '…zzz… snrk… tick… zzz…'], ['me', '(Shh. Don’t wake the dog. Grab the fragment and tiptoe out.)']] }]); return true; }
  return false;
}
function tgTimeLock3d(K) { K.cyl({ x: 0, y: -70, r: 60, h: 24, col: '#c9a24a', metal: 0.8, rough: 0.3, rx: Math.PI / 2, seg: 32 }).position.set(0, 70, 0); tgClock(K, { x: 0, y: -70, z: 14, r: 40, face: '#fff6e0', rim: '#8a6a3a', speed: 0.4 }); K.box({ x: 0, y: -16, w: 16, h: 26, d: 6, z: 14, col: '#2a2030' }); }
function tgVaultGrab() {
  const hound = SCENES.tangle_vault.actors.find((a) => a.name === 'Ratchet');
  cutscene([
    { say: [[null, `A Time-Bell fragment! (${tgFrags()} of 4)`]] },
    { do: () => { tgTockAt('tangle_vault', 330, 330); } },
    { say: [['Mister Tock', 'Tick. Tock. Three hundred years I’ve scratched at that lock…', { mood: 'smug' }], ['Mister Tock', 'And you simply HAD the right key. How delightful. You’ve opened my front door.'], ['Mister Tock', 'Ratchet! Wakey-wakey. FETCH!', { mood: 'angry' }]] },
    { shake: [10, 0.7], sfx: 'thud', wait: 0.4 },
    { say: [['Ratchet', 'GRRRR-TICK-TICK-TICK!'], ['me', 'RUN!!']] },
    { do: () => tgTockGone() },
    { scene: 'tangle_run', spawn: { x: 200, y: 460 } },
  ]);
}

// ---------- the chase ----------
function tgRunStart() {
  TG_RUN.cp = 0; TG_RUN.caught = 0; TG_RUN.t0 = T; TG_RUN.trial = F('tangle_chase_done'); TG.houndHang = false;
  for (const p of SCENES.tangle_run.plats) { p.gone = 0; p.ct = 0; }
  lastEntry = { x: 200, y: 460 };
  const go = () => { TG_RUN.t0 = T; startChase({ x: P.x - 520, dir: 1, speed: 250, gap: 560, reach: 50, end: 3400, name: 'Ratchet', onEscape: tgRunEscape, onCaught: tgRunCaught }); };
  if (!TG_RUN.trial) tgLater(() => { toast('RUN! Ratchet is right behind you! (Q slows him down)'); go(); }, 350); else tgLater(() => { toast('Time trial! Escape in under 16 seconds.'); go(); }, 350);
}
function tgRunUpdate(dt) {
  const C = STORY.chase; if (!C) return;
  C.speed = (232 + Math.min(40, (T - TG_RUN.t0) * 2)) * worldTimeScale();
  if (TG_RUN.cp < TG_RUN.cps.length - 1 && P.x > TG_RUN.cps[TG_RUN.cp + 1] && P.onGround) { TG_RUN.cp++; lastEntry = { x: TG_RUN.cps[TG_RUN.cp], y: 460 }; }
  if (P.y > 640 && !fade.dir) tgRunReset();
}
function tgRunReset() { const cx = TG_RUN.cps[TG_RUN.cp]; lastEntry = { x: cx, y: 460 }; respawn(); if (STORY.chase) { STORY.chase.x = cx - 480; STORY.chase.t = 0; } for (const p of SCENES.tangle_run.plats) { p.gone = 0; p.ct = 0; } }
function tgRunCaught() { TG_RUN.caught++; toast('Ratchet caught you! Back a few steps…'); tgRunReset(); return true; }
function tgRunEscape() {
  const time = T - TG_RUN.t0;
  if (TG_RUN.trial) {
    const best = getF('tangle_best', 0); if (!best || time < best) setF('tangle_best', time);
    if (time < 16 && !F('tangle_trial')) { setF('tangle_trial'); sfx('fanfare'); confetti(60); }
    toast(`Escaped in ${time.toFixed(1)} seconds!${time < 16 ? ' Under 16!' : ' Try for under 16!'}`); TG.houndHang = true; return;
  }
  setF('tangle_chase_done'); if (TG_RUN.caught === 0) badge('tangle_hound');
  TG.houndHang = true;
  cutscene([
    { cam: 3120, y: 300, t: 0.7 },
    { say: [[null, 'Ratchet leaps after you across the gap… and his wind-up key snags on a dangling crane hook!'], ['Ratchet', 'tick… tick… whine…'], ['me', 'Dog-gone it, Ratchet. Stay. Good boy.']] },
    { photo: 'Dog-gone it!' },
    { cam: null },
    { say: [[null, `You escaped with Fragment IX! (${tgFrags()} of 4)`]] },
  ]);
}

// Every move advances all three versions of the player by one beat. A recording
// holds its final tile. The clock waits for the player, including on touch.
function tgMinutePuzzle() {
  const tiles = [7, 8, 1, 9, 10, 17, 3, 4, 5, 12, 13];
  const pads = [1, 17], gates = [9, 4], colors = ['#ffcc66', '#72f1ed'];
  const X = (n) => 80 + n % 7 * 96, Y = (n) => 99 + Math.floor(n / 7) * 87;
  const pos = (track, beat) => track[Math.min(track.length - 1, beat)];
  const held = (st, i, beat) => st.reels.some((track) => pos(track, beat) === pads[i]);
  const commands = ['Keep echo', 'Wait', 'Undo', 'Erase last echo'];
  const boxes = [[15, 210], [236, 113], [360, 122], [493, 226]];
  function act(st, cmd) {
    const from = st.live.at(-1), n = st.live.length, pad = pads.indexOf(from);
    function nope(msg) { st.msg = msg; sfx('wrong'); }
    if (cmd === 'Undo') {
      if (n === 1) return nope('At the first beat. Erase an echo to change a recorded walk.');
      st.live.pop(); st.msg = 'One beat back. Your echoes rewind too.'; sfx('tick'); return;
    }
    if (cmd === 'Erase last echo') {
      if (!st.reels.length) return nope('No echo to erase. Tap Undo to retrace one step.');
      st.reels.pop(); st.live = [7]; st.msg = 'One echo gone. Ready for a new take.'; sfx('whoosh'); return;
    }
    if (cmd === 'Keep echo') {
      if (pad < 0) return nope('Finish your walk on a round switch before keeping an echo.');
      if (st.reels.some((r) => r.at(-1) === from)) return nope('That switch already has an echo. Try the other one.');
      st.reels.push(st.live); st.live = [7]; sfx('magic');
      st.msg = st.reels.length === 1 ? 'Walk again. Watch your first echo open gate A.' : 'One last walk. Let your echoes do the work!'; return;
    }
    if (n > 10) return nope('All ten beats used. Undo a move, or keep an echo on a switch.');
    const to = cmd === 'Wait' ? from : cmd;
    if (!tiles.includes(to) || Math.abs(to % 7 - from % 7) + Math.abs(Math.floor(to / 7) - Math.floor(from / 7)) > 1)
      return nope('Tap a neighboring stone, one step across or up and down.');
    const gate = gates.indexOf(to);
    if (gate >= 0 && !held(st, gate, n)) return nope(st.reels.length > gate ? 'An echo is on the way. Wait a beat.' : 'Gate ' + 'AB'[gate] + ' needs someone to stay on its switch.');
    st.live.push(to); sfx('tick');
    if (to === 13) st.msg = 'The shutters fly up. The market is back in time!';
    else if (pads.includes(to)) st.msg = 'Keep an echo here. It will repeat your walk and stay put.';
    else if (to === 10 && st.reels.length === 1) st.msg = 'Two gates. Could you be in three places at once?';
    else st.msg = st.reels.length === 2 ? 'Reach the pear stall before the last beat ends.' : 'One foot on a switch, one gate up. Who can stay behind?';
  }
  return {
    title: 'The stolen minute', w: 736, h: 436, solveDelay: 1400,
    hint: 'Tap a neighboring stone or use arrows. Keep echo (E) repeats your walk and holds the last switch. Space waits. Backspace undoes.',
    init: () => ({ live: [7], reels: [], msg: 'Reach the market. The brass and blue switches lift matching gates.' }),
    draw(c, st, t) {
      const beat = st.live.length - 1, here = st.live[beat];
      const text = (s, x, y, size, col = '#fff4dc') => {
        c.font = '800 ' + size + 'px Nunito, sans-serif'; c.fillStyle = col;
        c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y);
      };
      panelBg(c, 736, 436, ['#393164', '#b96765', '#f3b65d']);
      circ(c, 510, 85, 66); fs(c, '#ffda87', 6, '#ffebbc');
      for (let i = 0; i < 18; i++) {
        const x = i * 45 - 20, y = 88 + (i * 71 % 95);
        c.fillStyle = '#5d3b5d'; c.fillRect(x, y, 49, 240);
        for (let j = 0; j < 3; j++) { c.fillStyle = i % 3 ? '#ba727a' : '#edac6f'; c.fillRect(x + j * 12, y + 9, 6, 12); }
      }
      tgDrawTower2D(c, X(5), 309, 0.78, t, true);
      tgDrawTower2D(c, X(0), 323, 1.04, t, false);
      c.fillStyle = '#231d3b'; c.fillRect(0, 0, 736, 43);
      text('BEAT   ' + beat + ' / 10', 82, 22, 18); text('ECHOES   ' + st.reels.length + ' / 2', 640, 22, 18);
      for (let j = 1; j <= 10; j++) {
        circ(c, 182 + j * 34, 22, 8); fs(c, j <= beat ? '#ffd967' : '#594c70', 2, '#987791');
      }
      for (const n of tiles) {
        const x = X(n), y = Y(n);
        rr(c, x - 46, y - 33, 92, 80, 13); fs(c, '#80503d');
        rr(c, x - 46, y - 40, 92, 78, 13); fs(c, n === here ? '#ffefa8' : '#ecd3a7');
        rr(c, x - 39, y - 33, 78, 63, 9); c.strokeStyle = '#c89a6a'; c.lineWidth = 2; c.stroke();
      }
      st.reels.forEach((r, i) => {
        c.beginPath(); r.forEach((n, j) => c[j ? 'lineTo' : 'moveTo'](X(n), Y(n) + i * 7));
        c.strokeStyle = i ? '#197d83' : '#b24639'; c.lineWidth = 4; c.setLineDash([6, 7]); c.stroke(); c.setLineDash([]);
      });
      for (let j = 0; j < 2; j++) {
        const pad = pads[j], gate = gates[j], on = held(st, j, beat) || here === pad;
        const x = X(gate), y = Y(gate), letter = 'AB'[j];
        circ(c, X(pad), Y(pad), 30); fs(c, colors[j], 5, on ? '#ffffff' : INK);
        text(letter, X(pad), Y(pad) + 1, 25, INK);
        if (!on) for (let k = -1; k < 2; k++) { rr(c, x + k * 22 - 6, y - 24, 12, 56, 4); fs(c, '#43374a'); }
        rr(c, x - 42, y - 44, 84, 25, 6); fs(c, colors[j]);
        text(letter + (on ? '  OPEN' : '  GATE'), x, y - 31, 15, INK);
      }
      const mx = X(13), my = Y(13);
      rr(c, mx - 39, my - 43, 78, 62, 5); fs(c, '#763f34');
      for (let j = 0; j < 6; j++) { rr(c, mx - 45 + j * 15, my - 54, 15, 23, 5); fs(c, j % 2 ? '#fff1bf' : '#e44e43', 1.3); }
      for (let j = -1; j <= 1; j++) { circ(c, mx + 20 * j, my - 5, 9); fs(c, '#bdd65d'); circ(c, mx + 20 * j, my - 13, 5); fs(c, '#bad856', 1); }
      text('MARKET', mx, my + 27, 15, INK);
      st.reels.forEach((r, i) => {
        const n = pos(r, beat);
        c.save(); c.globalAlpha = 0.64; c.shadowColor = colors[i]; c.shadowBlur = 12;
        panelPlayer(c, X(n) + (i ? 19 : -19), Y(n) + 21, 0.49, { t, facing: 1 }); c.restore();
      });
      panelPlayer(c, X(here), Y(here) + 28, 0.58, { t, facing: 1, mood: here === 13 ? 'happy' : 'normal' });
      c.fillStyle = '#231d3b'; c.fillRect(0, 324, 736, 112);
      text(st.msg, 368, 346, 18);
      boxes.forEach(([x, w], i) => pzButton(c, x, 370, w, 52, commands[i], i === 0 && pads.includes(here)));
    },
    click(x, y, st) {
      const i = boxes.findIndex(([left, w]) => inRect(x, y, left, 370, w, 52));
      if (i >= 0) return act(st, commands[i]);
      const n = tiles.find((k) => Math.abs(X(k) - x) <= 47 && Math.abs(Y(k) - y) <= 43);
      if (n != null) act(st, n);
    },
    key(code, st) {
      const moves = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
      if (moves[code]) act(st, st.live.at(-1) + moves[code]);
      else if (code === 'Space') act(st, 'Wait');
      else if (code === 'KeyE') act(st, 'Keep echo');
      else if (code === 'Backspace') act(st, 'Undo');
    },
    check: (st) => st.live.at(-1) === 13,
    onSolve() {
      TG_BOSS.phase = 0; TG_BOSS.stop = true; TG_TOCK_HT.x = 1250; TG_TOCK_HT.y = 470;
      setF('tangle_echo'); setF('tangle_boss_won'); badge('tangle_perfect'); setMusic('tangle');
      cutscene([
        { sfx: 'bong', flash: '#ffd974', cam: 1250, y: 500, t: 0.6 },
        { say: [[null, 'Three pairs of identical boots stamp at once. Tock’s escape wheel goes beautifully, utterly backwards.'],
          ['Mister Tock', 'You can’t bring two friends! It says ONE PLAYER on the dial!'],
          ['me', 'Read the name on each ticket.'],
          ['Mister Tock', '…Oh, that’s good. I hate it. But that’s good.']] },
        { photo: 'Me, myself and the other one' }, { cam: null },
        { say: [['me', 'The market’s free. Now for the bell, upstairs on the right.']] },
      ]);
    },
  };
}
function tgMinuteOffer() {
  if (F('tangle_boss_won') || TG_BOSS.phase || cutActive() || dlg || modalOpen()) return;
  TG_BOSS.offered = true;
  let duel = false;
  say([{ choices: [
    ['Slip into the stolen minute. (Echo puzzle)', []],
    ['Race his machine for the minute. (Action)', [() => { duel = true; }]],
  ] }], () => {
    if (!duel) return openPuzzle(tgMinutePuzzle());
    TG_BOSS.stop = false; TG_BOSS.phase = 1; bossBar({ name: 'Mister Tock', max: 3, col: '#e8323a' });
    toast('Past the pendulum, pull the lever on the right! Q slows time.');
  });
}

// ---------- the tower challenge ----------
function tgBossEnter() {
  lastEntry = { x: 150, y: 820 };
  if (F('tangle_boss_won')) { TG_BOSS.stop = true; TG_BOSS.phase = 0; const t = TG_TOCK_HT; t.x = 1250; t.y = 470; return; }
  TG_BOSS.phase = 0; TG_BOSS.stop = true; TG_BOSS.offered = false; TG_BOSS.hurt = false; TG_BOSS.cogT = 2.5; TG_TOCK_HT.x = 390; TG_TOCK_HT.y = 250;
  tgLater(() => {
    if (scene?.id !== 'tangle_heart' || F('tangle_boss_won') || TG_BOSS.phase || TG_BOSS.offered || modalOpen() || dlg || cutActive()) return;
    cutscene([
      { card: ['Chapter 4', 'The Stolen Minute'] },
      { cam: 600, y: 420, t: 1.0 },
      { say: [['Mister Tock', 'My market has two gates. Both have to be held open. Count your feet, hero. Take your time.', { mood: 'smug' }],
        [null, 'From the echo dial comes your own voice. “I’ll hold the first one.”'],
        ['me', 'I haven’t said that yet.'],
        ['Mister Tock', 'Or beat my machine to stop the clock. Three levers. One of you. I like those odds.']] },
      { cam: null },
    ], tgMinuteOffer);
  }, 400);
}
function tgBossUpdate(dt) {
  if (P.hurtT > 1.1 && TG_BOSS.phase > 0) TG_BOSS.hurt = true;
  if (TG_BOSS.phase > 0 && !TG_BOSS.stop && !STORY.cut && TG_BOSS.cogs) {
    TG_BOSS.cogT -= dt * worldTimeScale();
    if (TG_BOSS.cogT <= 0) { TG_BOSS.cogT = [0, 3.2, 2.4, 1.9][TG_BOSS.phase]; TG_BOSS.cogs.throwAt(390, 210, P.x + (Math.random() - 0.5) * 60, P.y - 40, 1.15); }
  }
  if (TG.cw3d) { const target = TG.cwDrop ? 160 : 60; const cur = -TG.cw3d.position.y; TG.cw3d.position.y = -(cur + (target - cur) * Math.min(1, dt * 8)); }
}
function tgBossLever(n) {
  if (TG_BOSS.phase !== n || STORY.cut) return;
  if (n === 1) cutscene([
    { do: () => { sfx('lever'); TG.cwDrop = true; }, wait: 0.5 },
    { do: () => { sfx('thud'); bossHit(1); burst(390, 230, ['#c9a24a', '#fff'], 18); }, wait: 0.5 },
    { say: [['Mister Tock', 'OOF! Tick… that was MY counterweight!', { mood: 'angry' }], ['Mister Tock', 'Fine! Gear stairs, activate!']] },
    { do: () => { TG.cwDrop = false; TG_BOSS.phase = 2; TG_BOSS.cogT = 2; lastEntry = { x: 1400, y: 820 }; toast('Climb the moving gear stairs (left) to the steam valve lever!'); } },
  ]);
  if (n === 2) cutscene([
    { do: () => { sfx('lever'); }, wait: 0.3 },
    { do: () => { sfx('steam'); bossHit(1); for (let i = 0; i < 30; i++) particles.push({ x: 470, y: 120 + i * 4, vx: (Math.random() - 0.5) * 120, vy: 200 + Math.random() * 200, g: 0, life: 0.8, t: 0, col: 'rgba(255,255,255,.8)', r: 9 }); }, wait: 0.6 },
    { say: [['Mister Tock', 'AAACK! STEAM! My mustache! I don’t even HAVE a mustache!', { mood: 'angry' }], ['Mister Tock', 'Enough! Escape wheel: FULL SPEED!']] },
    { do: () => { TG_BOSS.phase = 3; TG_BOSS.cogT = 2; lastEntry = { x: 150, y: 820 }; toast('Ride the escape wheel’s teeth up to the Anchor Pin (top right)!'); } },
  ]);
  if (n === 3) {
    TG_BOSS.stop = true;
    cutscene([
      { do: () => { sfx('lever'); shake(8, 0.5); }, wait: 0.4 },
      { say: [[null, 'You yank out the Anchor Pin. The escape wheel catches… the pendulum shudders… and the whole machine stops dead.']] },
      { do: () => { sfx('crack'); bossHit(1); }, wait: 0.5 },
      { do: () => { TG_TOCK_HT.x = 1250; TG_TOCK_HT.y = 470; tgPoof(1250, 470); sfx('boing'); }, wait: 0.6 },
      { cam: 1250, y: 500, t: 0.7 },
      { say: [['Mister Tock', 'Tick… tock… tick…… I’m stuck in my own escape wheel.', { mood: 'sad' }], ['Mister Tock', 'This is a VERY undignified time.'], ['me', 'Stay there. I’ve got a bell to fix.']] },
      { photo: 'Tock-ed out!' },
      { cam: null },
      { do: () => { bossBar(null); setF('tangle_boss_won'); if (!TG_BOSS.hurt) badge('tangle_perfect'); toast('The stairs to the belfry are open!'); } },
    ]);
  }
}

// ---------- the belfry: mend and ring ----------
function tgBellTalk() {
  if (F('tangle_mended')) return say([[null, 'The Time-Bell hums happily: yesterday, today and tomorrow, all in tune.']]);
  if (!F('tangle_placed')) {
    if (tgFrags() < 4) return say([[null, 'The cracked Time-Bell. Four bell-shaped holes where the fragments belong.']]);
    return cutscene([
      { say: [[null, 'You lift the four fragments. They hum, louder and louder, and pull toward the bell like magnets.']] },
      { do: () => { take('tangle_frag_a'); sfx('bong'); sparkle(500, 280, '#ffe6a0', 16); }, wait: 0.5 },
      { do: () => { take('tangle_frag_b'); sfx('bong'); sparkle(620, 240, '#ffe6a0', 16); }, wait: 0.5 },
      { do: () => { take('tangle_frag_c'); sfx('bong'); sparkle(540, 330, '#ffe6a0', 16); }, wait: 0.5 },
      { do: () => { take('tangle_frag_d'); sfx('bong'); sparkle(600, 320, '#ffe6a0', 16); setF('tangle_placed'); flash('#fff6c8', 0.8); }, wait: 0.7 },
      { say: [[null, 'XII, III, VI, IX. The cracks glow gold… and seal. The Time-Bell is whole again.'], { choices: [['Ring it!', [() => tgLater(tgRing, 50)]], ['Not yet', []]] }] },
    ]);
  }
  say([[null, 'The mended Time-Bell, waiting.'], { choices: [['Ring it!', [() => tgLater(tgRing, 50)]], ['Not yet', []]] }]);
}
function tgBellUse(id) { if (/^tangle_frag_/.test(id)) { tgBellTalk(); return true; } return false; }
function tgRing() {
  if (F('tangle_mended') || STORY.cut) return;
  cutscene([
    { do: () => { sfx('bong'); shake(10, 0.6); flash('#ffffff', 0.7); }, wait: 0.8 },
    { do: () => { sfx('bong'); shake(14, 0.7); flash('#ffe6a0', 0.8); }, wait: 0.8 },
    { do: () => { sfx('bong'); sfx('fanfare'); shake(18, 0.9); flash('#ffffff', 1); setF('tangle_mended'); badge('tangle_keeper'); }, wait: 1.0 },
    { photo: 'Ding-dong, the hour is mended!' },
    { say: [[null, 'BONNNNNG. The note rolls out over Tanglewatch… and through it, backwards and forwards, three hundred years each way.'], [null, 'Somewhere, time clicks back onto its shelf.']] },
    { scene: 'tangle_square', spawn: { x: 1050, y: 460 } },
  ]);
}

// ---------- the finale in Clocksquare ----------
function tgFinaleSquare() {
  if (F('tangle_done') || TG.finaleRun || !scene || scene.id !== 'tangle_square' || !tgNow()) return;
  if (STORY.cut || dlg || fade.dir || modalOpen()) { tgLater(tgFinaleSquare, 250); return; }   // still arriving from the belfry: try again in a moment
  TG.finaleRun = true;
  setF('tangle_finale_sq');
  const sx = 1300;
  const lunch = F('tangle_lunch_done');
  cutscene([
    { wait: 0.3 },
    { say: [[null, 'Eleven fifty-nine. The market blinks back into the lane, mid-argument. “SIX pennies? For ONE pear?”'],
      ...(F('tangle_echo') ? [['me', 'I’ll hold the first one.'], [null, 'Your voice slips down into the echo dial. Somewhere below, you hear yourself gasp.']] : [])] },
    { say: [['Juni', 'HOORAY! The bell! It sounds RIGHT again!', { mood: 'happy' }], ['Ned', lunch ? 'My bridge is down, my lunch is eaten, and the bell is fixed! Best. Day. Ever.' : 'My bridge is down and the bell is fixed! Best. Day. Ever.'], [null, 'Over at the Museum of Time, every clock sets itself at once. Dr. Dial faints with joy.']] },
    { do: () => { TG.flick = 'past'; flash('#ffcf7a', 0.7); sfx('bong'); } , wait: 0.3 },
    { say: [[null, 'Three hundred years ago, on Founding Day, the brand-new Time-Bell rings for the very first time. Somehow, it already sounds mended.']] },
    { do: () => { TG.flick = 'future'; flash('#a8fff0', 0.8); sfx('magic'); }, wait: 0.4 },
    { say: [[null, 'Three hundred years from now, the red sky cracks open like an egg. Blue, gold and green pour out. Tock’s chrome towers sprout gardens, and Tik plants forty-one flowers.']] },
    { do: () => { TG.flick = null; flash('#ffffff', 0.6); } , wait: 0.4 },
    { say: [['Ottilie', 'Well, {name}. You’ve mended the hour.', { mood: 'happy' }], ['Ottilie', 'By the authority of me, an old clockmaker who has waited sixty-one years to say it: I name you KEEPER OF THE HOUR!'], () => { confetti(100); sfx('fanfare'); }, ['me', 'Keeper of the Hour! Does it come with a hat?'], ['Ottilie', 'It comes with a cape. Hats are extra.']] },
    { do: () => { tgTockAt('tangle_square', sx, 138); } },
    { say: [['Mister Tock', 'Did you find her? The woman at the pear stall. Brass thimble on her left thumb.'],
      ['Juni', 'She left this for you. Mind the juice.'],
      [null, 'A pear wrapped in a letter. The paper is three centuries old. The pear is warm from the sun.'],
      ['Mister Tock', '“Dear Pip, I’ll always have a minute for you.” Nobody else calls me Pip.'],
      ['me', 'You could have asked us to help you look.'],
      ['Mister Tock', 'I was nine. Then the mail kept coming back. By the time I thought of asking, I was rather good at being horrible.'],
      ...(S.voyages?.tangle?.ending === 0 ? [['Juni', 'Tuesday is back! I’m meeting Tilly for both lunches. She’s bringing her younger self to the second one.']]
        : S.voyages?.tangle?.ending === 1 ? [['Juni', 'Tilly sent a note from the day between days. She says you can stay there as long as you like if you leave off the stamp.']] : []),
      ...tgPostEnding(),
      ['Juni', 'That leaves one hundred and nine thousand five hundred apologies. You can start by licking the stamps.']] },
    { do: () => { sagaFile('tangle_file1'); tgTockGone(); }, wait: 0.8 },
    { do: () => { setF('tangle_done'); } },
  ], () => { setF('tangle_done'); awardStamp('tangle'); });   // flag and stamp in the same frame: no save can hold one without the other
}
// A platform less than 150 above somewhere to stand is built behind the walking line: at full depth its front edge
// sliced the head of whoever stood under it (the Mayor under the Founding Day scaffold, for one).
function tgLowPlat(K, p) {
  const s = p.s || 'wood', w = p.w, B = (o) => K.box({ x: w / 2, z: -26, d: 44, ...o });
  if (s === 'metal') B({ y: 16, w, h: 16, col: '#9aa6bc', tex: 'metal', tile: 64, metal: 0.3, rough: 0.6 });
  else if (s === 'brass') B({ y: 16, w, h: 16, col: '#d9aa4c', tex: 'metal', tile: 64, metal: 0.5, rough: 0.5, r: 3 });
  else { B({ y: 18, w, h: 18, col: '#c08658', tex: 'planks', tile: 80, r: 3 }); for (const x of [14, w - 14]) K.box({ x, y: 44, w: 10, h: 26, d: 10, z: -40, col: '#7a4e32', tex: 'planks' }); }
}
// the two café canopies you can climb on (Today): striped cloth on two posts, built behind the walking line
// (they used to float in the middle of the square with nothing under them, their scalloped edge across people's heads)
function tgCanopy(K, p) {
  const w = p.w, cols = ['#e8524a', '#fff6e0'];
  for (let i = 0; i < 8; i++) { K.box({ x: (i + 0.5) * w / 8, y: 9, w: w / 8 + 0.4, h: 9, d: 46, z: -28, col: cols[i % 2], rough: 0.9 }); K.sphere({ x: (i + 0.5) * w / 8, y: 12, z: -6, r: w / 16, sy: 0.6, col: cols[i % 2] }); }
  for (const x of [8, w - 8]) K.cyl({ x, y: 110, z: -53, r: 3, h: 104, col: '#fffaf0' });
}
// Clocksquare is one screen tall, so the camera cannot rise when a scene looks up at the tower: Tock, on the belfry
// balcony, stood behind the black bar at the top of the picture with his own speech bubble over the rest of him.
// While a cut-scene looks at the tower, the view (the 3D camera and the flat layer drawn over it, together) lifts.
const TG_LOOK_UP = 150;
function tgLookUp(dt) {
  const o = STORY.camOv, want = STORY.cut && o && o.y != null && o.sid === 'tangle_square' ? 1 : 0;
  TG.look = (TG.look || 0) + (want - (TG.look || 0)) * (1 - Math.exp(-dt * 3.2));
  if (TG.look < 0.003) { TG.look = 0; return; }
  const dy = -TG.look * TG_LOOK_UP - cam.y;
  cam.y += dy; R3.vy += dy; R3.camera.position.y -= dy;
}
for (const id in SCENES) {
  const sc = SCENES[id]; if (sc.island !== 'tangle') continue;
  const under = (p, x1, x2, y) => x2 > p.x + 10 && x1 < p.x + p.w - 10 && y - p.y > 20 && y - p.y < 150;
  for (const p of sc.plats || []) if (!p.model3d && ['wood', 'shelf', 'metal', 'brass'].includes(p.s || 'wood') && ((sc.grounds || []).some((g) => under(p, g[0], g[1], g[2])) || sc.plats.some((q) => q !== p && under(p, q.x, q.x + q.w, q.y)))) p.model3d = tgLowPlat;
}

// celebration crowd in the square once the bell is mended
SCENES.tangle_square.actors.push(
  { name: 'Juni', x: 820, y: 460, look: TG_LOOK.juni, cond: () => tgNow() && F('tangle_mended'), talk: () => say([['Juni', F('tangle_juni_done') ? 'I just sold forty lemonades! With SALT! People keep asking where the recipe came from. I say: the FUTURE.' : 'I just sold forty lemonades! It’s still missing SOMETHING. But ringing bells makes people thirsty!', { mood: 'happy' }]]), voice: 1.5 },
  { name: 'Ned', x: 1560, y: 460, look: TG_LOOK.ned, cond: () => tgNow() && F('tangle_mended'), talk: () => say([['Ned', F('tangle_lunch_done') ? 'Fixed bridge, fixed bell, and somebody brought me a fresh sandwich. I could cry. I might.' : 'Fixed bridge, fixed bell! Now if only my lunchbox wasn’t still sitting on the far bank.', { mood: 'happy' }]]), voice: 0.75 },
);

// rewind Tanglewatch's story (keeps the stamp, badges, files, pets, secrets and coins)
function tgReplay() {
  for (const k of Object.keys(S.flags)) if ((k.startsWith('tangle_') && k !== 'tangle_seen' && k !== 'tangle_best' && k !== 'tangle_trial' && k !== 'tangle_hops') || k.startsWith('tgq_')) delete S.flags[k];
  S.inv = S.inv.filter((id) => !id.startsWith('tangle_'));
  for (const k of Object.keys(S.collected)) if (k.startsWith('tangle_') && !k.startsWith('tangle_c_')) delete S.collected[k];
  S.flags.tangle_v = TG_STORY_V; TG.finaleRun = false; TG_BOSS.phase = 0; TG_BOSS.stop = false; saveGame();
  goScene('tangle_square', { x: 420, y: 460 });
}

// ============================================================
// ART: map, landing card, stamp, map model, comics
// ============================================================
function tgDrawTower2D(c, x, gy, s, t, cracked) {
  c.save(); c.translate(x, gy); c.scale(s, s);
  rr(c, -22, -150, 44, 150, 4); fs(c, '#e8dccc'); rr(c, -26, -160, 52, 12, 3); fs(c, '#fffaf0');
  circ(c, 0, -110, 15); fs(c, '#fff6e0'); c.strokeStyle = '#3a2a20'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -110); c.lineTo(Math.sin(t) * 9, -110 - Math.cos(t) * 9); c.moveTo(0, -110); c.lineTo(6, -106); c.stroke();
  for (const k of [-1, 1]) { rr(c, k * 18 - 4, -196, 8, 38, 2); fs(c, '#e8dccc'); }
  c.beginPath(); c.moveTo(-30, -196); c.lineTo(0, -232); c.lineTo(30, -196); c.closePath(); fs(c, '#5a8ad0');
  c.beginPath(); c.moveTo(-11, -164); c.quadraticCurveTo(-11, -188, 0, -188); c.quadraticCurveTo(11, -188, 11, -164); c.closePath(); fs(c, '#e0b04e');
  if (cracked) { c.strokeStyle = '#2a2030'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(2, -186); c.lineTo(-2, -178); c.lineTo(3, -170); c.lineTo(-1, -165); c.stroke(); }
  c.restore();
}
function tgMapArt(c, t) {
  c.save();
  ell(c, 0, 4, 112, 34); c.fillStyle = 'rgba(20,60,100,.25)'; c.fill();
  ell(c, 0, 0, 104, 30); fs(c, '#ecd39a'); ell(c, -4, -6, 86, 24); fs(c, '#7ac078');
  const cols = ['#f6c8d0', '#bfe3f0', '#f8e6a8', '#c8e8c0'];
  for (let i = 0; i < 4; i++) { const x = -70 + i * 26 + (i > 1 ? 40 : 0); rr(c, x - 10, -30, 20, 18, 2); fs(c, cols[i]); c.beginPath(); c.moveTo(x - 13, -30); c.lineTo(x, -42); c.lineTo(x + 13, -30); c.closePath(); fs(c, ['#e8836a', '#5a8ad0', '#7ab87a', '#b07ad0'][i]); }
  tgDrawTower2D(c, 0, -8, 0.42, t * 0.6, !(S && S.flags && S.flags.tangle_mended));
  c.restore();
}
function tgCardArt(c, t, w, h) {
  // three bands: past, today, future, meeting at a single tower
  const bands = [['#e8b878', '#fbe6bc'], ['#8fd0f4', '#ffe8ee'], ['#3a0c18', '#902a28']];
  for (let i = 0; i < 3; i++) { c.save(); c.beginPath(); c.moveTo(i * w / 3 - 30, 0); c.lineTo((i + 1) * w / 3 + 30, 0); c.lineTo((i + 1) * w / 3 - 30, h); c.lineTo(i * w / 3 - 90, h); c.closePath(); c.clip(); c.fillStyle = vgrad(c, 0, h, bands[i]); c.fillRect(0, 0, w, h);
    for (let k = 0; k < 6; k++) { const x = i * w / 3 + k * 34 - 20, hh = 40 + (k * 37 % 50); c.fillStyle = i === 0 ? '#c9a070' : i === 1 ? ['#f6c8d0', '#bfe3f0', '#f8e6a8'][k % 3] : '#3a3e4c'; c.fillRect(x, h - 30 - hh, 28, hh + 30); if (i === 2) { c.fillStyle = '#ff3a3a'; c.fillRect(x + 6, h - 20 - hh, 16, 3); } }
    c.restore(); }
  c.fillStyle = '#5a4a3a'; c.fillRect(0, h - 16, w, 16);
  tgDrawTower2D(c, w / 2, h - 14, 0.62, t, true);
  c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; for (let i = 0; i < 3; i++) { const r = 30 + ((t * 40 + i * 30) % 90); c.globalAlpha = 1 - r / 120; c.beginPath(); c.arc(w / 2, h - 14 - 0.62 * 176, r, 0, TAU); c.stroke(); } c.globalAlpha = 1;
}
function tgStampArt(c, t) {
  c.save();
  circ(c, 0, 0, 70); fs(c, '#fff6e0', 4, '#d9a440');
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; c.fillStyle = '#7a4a2a'; c.fillRect(Math.cos(a) * 60 - 2, Math.sin(a) * 60 - 2, 4, 4); }
  c.beginPath(); c.moveTo(-30, 24); c.quadraticCurveTo(-30, -30, 0, -34); c.quadraticCurveTo(30, -30, 30, 24); c.lineTo(38, 32); c.lineTo(-38, 32); c.closePath(); fs(c, '#e0b04e');
  circ(c, 0, 38, 8); fs(c, '#a0703a'); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-16, -14, 6, 28);
  c.strokeStyle = '#7a4a2a'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -18); c.moveTo(0, 0); c.lineTo(12, 6); c.stroke(); circ(c, 0, 0, 4); fs(c, '#7a4a2a');
  c.font = '800 13px Sniglet, Nunito, sans-serif'; c.fillStyle = '#7a4a2a'; c.textAlign = 'center'; c.fillText('PAST · NOW · NEXT', 0, -46);
  c.restore();
}
function tgMap3d(K, R) {
  const s = R / 100;
  K.sphere({ x: 0, y: 6, r: R, sy: 0.16, col: '#ecd39a', tex: 'sand', rough: 1 });
  K.sphere({ x: 0, y: 0, r: R * 0.8, sy: 0.22, col: '#7ac078', tex: 'grass', rough: 1 });
  const cols = ['#f6c8d0', '#bfe3f0', '#f8e6a8', '#c8e8c0', '#e0d0f4'];
  for (let i = 0; i < 5; i++) { const a = i * 1.25 + 0.5; K.house({ x: Math.cos(a) * 50 * s, y: -10 * s, z: Math.sin(a) * 34 * s, w: 24 * s, h: 22 * s, d: 22 * s, col: cols[i], roofCol: ['#e8836a', '#5a8ad0', '#7ab87a', '#b07ad0', '#e8836a'][i], roofH: 14 * s, windows: [[0, 12 * s, 7 * s, 7 * s, true]], trim: false }); }
  // the giant clocktower
  const g = K.group({ x: 0, y: -10 * s, z: -6 * s, s: 0.72 });
  K.box({ parent: g, x: 0, y: 0, w: 26 * s, h: 96 * s, d: 26 * s, col: '#e8dccc', tex: 'brick', tile: 20 });
  K.box({ parent: g, x: 0, y: -96 * s, w: 32 * s, h: 4 * s, d: 32 * s, col: '#fffaf0' });
  for (const [px, pz] of [[-11, -11], [11, -11], [-11, 11], [11, 11]]) K.box({ parent: g, x: px * s, y: -100 * s, w: 4 * s, h: 22 * s, d: 4 * s, z: pz * s, col: '#e8dccc' });
  K.cone({ parent: g, x: 0, y: -122 * s, r: 24 * s, h: 26 * s, seg: 4, col: '#5a8ad0', ry: Math.PI / 4 });
  K.lathe({ parent: g, pts: [[0, -118 * s], [3 * s, -118 * s], [6 * s, -112 * s], [8 * s, -104 * s], [0, -104 * s]], col: '#e0b04e', metal: 0.8, rough: 0.3 });
  for (const [dz, ry] of [[13.5, 0], [-13.5, Math.PI]]) { const face = K.group({ parent: g, x: 0, y: -70 * s, z: dz * s, ry }); K.cyl({ parent: face, x: 0, y: 0, r: 9 * s, h: 1.5 * s, col: '#fff6e0', rx: Math.PI / 2, glow: 0.3 }).position.set(0, 0, 0); const hands = K.group({ parent: face, x: 0, y: 0, z: 1.2 * s, dynamic: true }); const hh = K.box({ parent: hands, x: 0, y: 0, w: 1.2 * s, h: 7 * s, d: 0.8 * s, col: '#3a2a20' }); hh.position.set(0, 3 * s, 0); RM.anims.push((t) => { hands.rotation.z = -t * 0.8; }); }
  K.glow({ x: 0, y: -112 * s, z: 0, r: 30 * s, col: '#ffe6a0', opacity: 0.5, pulse: 2 });
  for (let i = 0; i < 3; i++) K.tree({ x: (-80 + i * 70) * s, y: -6 * s, z: 46 * s - (i % 2) * 14 * s, s: 0.22 * s, col: '#5aa84a' });
  // three era-coloured rings drift around the tower
  const rings = K.group({ x: 0, y: -60 * s, z: -6 * s, dynamic: true });
  ['#ffcf7a', '#8fd8f0', '#ff5a5a'].forEach((col, i) => { const r = K.torus({ parent: rings, x: 0, y: 0, r: (34 + i * 7) * s, t: 1.2 * s, col, glow: 1.4, cast: false }); r.rotation.x = Math.PI / 2 + i * 0.3; r.rotation.y = i * 0.8; });
  RM.anims.push((t) => { rings.rotation.y = t * 0.4; });
}
function tgComicIntro() {
  return [[
    { caption: 'At 11:59 the pear market opens for one minute. Get there early. Bring exact change.', draw(c, t, w, h) { panelBg(c, w, h, ['#8fd0f4', '#ffe8ee']); for (let i = 0; i < 7; i++) { c.fillStyle = ['#f6c8d0', '#bfe3f0', '#f8e6a8', '#c8e8c0'][i % 4]; c.fillRect(i * 46 - 10, 150 - (i % 3) * 18, 40, 100); c.fillStyle = ['#e8836a', '#5a8ad0', '#7ab87a'][i % 3]; c.beginPath(); c.moveTo(i * 46 - 14, 150 - (i % 3) * 18); c.lineTo(i * 46 + 10, 130 - (i % 3) * 18); c.lineTo(i * 46 + 34, 150 - (i % 3) * 18); c.fill(); } c.fillStyle = '#c9bfa9'; c.fillRect(0, 200, w, 30); tgDrawTower2D(c, w / 2, 205, 0.85, t, false); } },
    { caption: 'For three hundred years the bell has rung every hour. It holds the past, the present and the future in their places.', draw(c, t, w, h) { panelBg(c, w, h, ['#5a8ad0', '#bfe3f0']); c.save(); c.translate(w / 2, 130); c.rotate(Math.sin(t * 3) * 0.15); c.beginPath(); c.moveTo(-60, 40); c.quadraticCurveTo(-60, -60, 0, -66); c.quadraticCurveTo(60, -60, 60, 40); c.lineTo(72, 52); c.lineTo(-72, 52); c.closePath(); fs(c, '#e0b04e'); circ(c, 0, 62, 12); fs(c, '#a0703a'); c.restore(); panelSfx(c, 'BONG!', 70, 50, 30); panelSfx(c, 'BONG!', 240, 200, 26, '#fff6e0', 0.1); } },
    { caption: 'But this morning, someone is waiting in the belfry…', draw(c, t, w, h) { panelBg(c, w, h, ['#2a1a3a', '#7a4a6a']); c.fillStyle = '#1a1018'; c.fillRect(0, 170, w, 60); for (const k of [40, 260]) c.fillRect(k, 40, 18, 140); panelPerson(c, TG_TOCK, 150, 196, 1.5, { facing: -1 }); c.fillStyle = '#f4ecd8'; circ(c, 150, 196 - 1.5 * 82, 18); c.fill(); c.strokeStyle = '#e8323a'; c.lineWidth = 2; c.beginPath(); c.moveTo(150, 73); c.lineTo(150, 62); c.moveTo(150, 73); c.lineTo(158, 78); c.stroke(); panelBubble(c, 90, 40, 'Tick. Tock.', 140, 70); } },
  ]];
}
function tgComicOutro() {
  return [[
    { caption: 'The mended Time-Bell rings true, three hundred years in every direction.', draw(c, t, w, h) { panelBg(c, w, h, ['#3ab0d8', '#fff4d0']); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 3; for (let i = 0; i < 4; i++) { const r = 20 + ((t * 50 + i * 30) % 120); c.globalAlpha = 1 - r / 140; c.beginPath(); c.arc(w / 2, 100, r, 0, TAU); c.stroke(); } c.globalAlpha = 1; c.save(); c.translate(w / 2, 110); c.beginPath(); c.moveTo(-40, 26); c.quadraticCurveTo(-40, -40, 0, -44); c.quadraticCurveTo(40, -40, 40, 26); c.lineTo(48, 34); c.lineTo(-48, 34); c.closePath(); fs(c, '#ffd25a'); c.restore(); panelPlayer(c, 60, 220, 1.2, { mood: 'happy' }); panelPerson(c, TG_LOOK.ottilie, 240, 220, 1.2, { mood: 'happy', facing: -1 }); } },
    { caption: 'In the future, the red sky cracks open. Gardens grow on Tock’s chrome towers.', draw(c, t, w, h) { panelBg(c, w, h, ['#4ab8d8', '#a8ecf0']); for (let i = 0; i < 5; i++) { const x = 20 + i * 60, hh = 90 + (i % 2) * 50; c.fillStyle = '#f4fbf8'; c.fillRect(x, 220 - hh, 44, hh); c.fillStyle = '#4ac06a'; circ(c, x + 22, 220 - hh, 26); c.fill(); c.fillStyle = '#ff8fb8'; circ(c, x + 14, 216 - hh, 5); c.fill(); } panelSfx(c, 'BLOOM!', 150, 40, 28, '#ffd25a'); } },
    { caption: getF('tangle_post_choice') === 'table' ? 'Every noon, Pip sets two places at the pear stall.' : 'For the first time, every letter in Tanglewatch arrives on time.', draw(c, t, w, h) {
      panelBg(c, w, h, ['#8fcdd7', '#ffcf77']); panelPerson(c, TG_LOOK.juni, w * 0.22, h * 0.9, 0.9, { facing: 1, mood: 'happy' });
      for (let i = 0; i < 5; i++) { c.save(); c.translate(w * 0.4 + 28 * i, h * 0.47 + Math.sin(i + t * 2) * 27); c.rotate(0.2 * i); tgEnvelope(c, 0, 0, 45, '#fff4d8'); c.restore(); }
    } },
  ]];
}

// THE LETTER THAT ANSWERED ITSELF. The same post office exists at different
// addresses as the town grows. Only the mail crosses a century on its own.
function tgMailActive() {
  return F('tangle_twist') && tgFrags() === 4 && !F('tangle_mendready') && !F('tangle_done') && !F('tangle_post_choice');
}
function tgPostGoal() {
  if (!F('tangle_post')) return 'Take the fragments to Ottilie in the shop Today.';
  if (!F('tangle_perf')) return 'Find the stamp cutter on Harbor Quay · Founding Day.';
  if (!F('tangle_sort')) return 'Find the letter sorter on Tick-Tock Lane · Today.';
  if (!F('tangle_send')) return 'Go to the Guildhall · Clockwork Future.';
  return 'Return to Ottilie at the Clock Shop · Today.';
}
function tgPostOffice() {
  if (!F('tangle_post')) return say([['Ottilie', 'Put the fragments on the counter. See that little envelope caught in the crack?'],
    [null, 'A reply in your handwriting. “Sorry. No one named Pip at this address.” You have never written this.'],
    ['Ottilie', 'A dead letter. Every time it comes back, the reply lands a little earlier. This one has soaked clean through my desk.'],
    ['Ottilie', 'Start at Harbor Quay on Founding Day. Find the stamp cutter. A stamp can tell you who sent it.'],
    () => setF('tangle_post')]);
  if (!F('tangle_send')) return say([['Ottilie', tgPostGoal()]]);
  say([['Ottilie', 'Pip. The first little boy to put a clock in a lunch box so the bell would ring early.'],
    ['me', 'Mister Tock? He stole an entire market to look for one letter?'],
    ['Ottilie', 'He stole all the time he could find. What he wanted was a minute with his mother.'],
    ['Ottilie', 'There’s enough ink for one return address. Do we give them a table in the same minute, or a way to keep writing?'],
    { choices: [
      ['A table for two at the pear stall.', [() => setF('tangle_post_choice', 'table'), ['Ottilie', 'There. Two place cards. Valid at eleven fifty-nine, every day.']]],
      ['Keep a mail slot open between years.', [() => setF('tangle_post_choice', 'mail'), ['Ottilie', 'A little door in time. A pen fits. A person would have to be very thin.']]],
    ] }, ['Ottilie', 'Ask me for the tower key when you’re ready to go.']]);
}
function tgPostEnding() {
  if (getF('tangle_post_choice') === 'table') return [[null, 'At the stall a woman with a brass thimble pulls out a chair. Pip sits. For a long moment neither of them says anything.'],
    ['Mister Tock', 'She still cuts my pear into boats.']];
  if (F('tangle_post_choice')) return [[null, 'Pip writes one word. “Mum?” A reply pops out before he lifts his pen. “Coat. It’s cold in three hundred years.”'],
    ['Mister Tock', 'Could I borrow a second sheet? And a third?']];
  return [['Mister Tock', 'I think I’ll write her back.']];
}
function tgEnvelope(c, x, y, w, fill) {
  rr(c, x - w / 2, y - w / 3, w, w * 0.67, 5); fs(c, fill, 2);
  c.beginPath(); c.moveTo(x - w / 2, y - w / 3); c.lineTo(x, y + w / 12); c.lineTo(x + w / 2, y - w / 3); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
  circ(c, x, y + w / 12, w / 11); fs(c, '#bd4337', 1);
}
ITEMS.tangle_perforation = { name: 'A heart in the post', desc: 'The mark of the pear seller.', icon(c) { folkSeal(c, '#c84a53'); },
  read: { style: 'letter', title: 'Undelivered to Pip', text: 'Pip, I saved the very last pear. Come at eleven fifty-nine. I have a minute. I always have a minute.\nMum\n\nA forwarding stamp says SORT ON TICK-TOCK LANE, TODAY.' } };
ITEMS.tangle_sortcard = { name: 'The forwarding wheels', desc: 'A slip from the bottom of the letter sorter.', icon(c) { tgEnvelope(c, 32, 32, 50, '#ffc678'); },
  read: { style: 'letter', title: 'Clerk-9’s receipt', text: 'Delivery 5223. Every trip around a wheel lasts six ticks. The last key winds the first wheel and unwinds the third.\nFor delivery please report to the Ministry of Punctuality in the Guildhall, Clockwork Future.' } };
const TG_POST_INK = { ink: '#462944', sky: ['#e28c70', '#ffdda0', '#ddae84'] };
function tgPerforationPuzzle() {
  const rows = ['2 2', '7', '7', '5', '3', '1'], cols = ['2', '4', '5', '5', '5', '4', '2'];
  const g = folkGrid(78, 94, 48, 36, 7, 6);
  const runs = row => row.map(i => i === 1 ? 'x' : ' ').join('').split(/ +/).filter(Boolean).map(x => x.length).join(' ');
  const row = (a, i) => a.slice(i * 7, i * 7 + 7);
  const col = (a, i) => a.filter((_, j) => j % 7 === i);
  return folkPanel({ ...TG_POST_INK, id: 'tangle_perf', title: 'The cutter’s proof', submit: 'Cut stamp',
    brief: 'Bring back the sender’s mark. Each number is a run of solid red stamps.',
    hint: 'Tap a cell to cycle ink, X, blank. Arrows and Space work too. Separate two runs with at least one empty cell. X is a pencil mark.',
    start: () => ({ a: Array(42).fill(0) }), hit: g.hit, key: g.key,
    move(d, i) { d.a[i] = (d.a[i] + 1) % 3; },
    draw(c, d) {
      cols.forEach((n, i) => folkTile(c, 79 + i * 48, 60, 42, 31, runs(col(d.a, i)) === n ? '#85dbc1' : '#fff5cf', n));
      rows.forEach((n, i) => folkTile(c, 13, 95 + i * 36, 59, 31, runs(row(d.a, i)) === n ? '#85dbc1' : '#fff5cf', n));
      d.a.forEach((a, i) => { const [x, y] = g.point(i); folkTile(c, x, y, 44, 33, a === 1 ? '#c03b41' : '#fff0cd', a === 2 ? '×' : ''); });
      g.draw(c);
      c.save(); c.translate(562, 166); c.rotate(0.12); tgEnvelope(c, 0, 0, 168, '#fff7dd'); c.restore();
      folkText(c, 'P I P', 565, 138, 22);
      folkText(c, 'RETURNED   109,500 ×', 567, 259, 18, '#8d3336');
      folkText(c, 'ADDRESS UNKNOWN', 567, 286, 15);
    },
    report: () => 'Mint numbers match their row or column. The holes along the edge held a very old letter together.',
    error(d) {
      const r = rows.findIndex((n, i) => runs(row(d.a, i)) !== n), k = cols.findIndex((n, i) => runs(col(d.a, i)) !== n);
      return r >= 0 ? 'Count the red runs in row ' + (r + 1) + '.' : k >= 0 ? 'Column ' + (k + 1) + ' has the wrong run.' : '';
    },
    hints: ['The two rows marked 7 are solid. The first and last columns need only those two cells.', 'Row four fills the middle five. Row five fills the middle three.', 'Put two pairs in the top row at 2–3 and 5–6. The last mark is at the bottom center.'],
    success: 'The watermark is a heart. There’s a letter inside!',
    complete() { give('tangle_perforation'); say([['Captain Spray', 'I know that stamp. The pear seller used to cut it for her boy. He never came to collect it.'],
      ['me', 'Pip. Now I can run his letter through the sorter on Tick-Tock Lane Today.']]); },
  });
}
function tgSorterPuzzle() {
  const names = ['Quay', 'Lane', 'Shop', 'Spare'], colors = ['#92d4e8', '#ffd37a', '#fba2a0'];
  return folkPanel({ ...TG_POST_INK, id: 'tangle_sort', title: 'Return to sender', submit: 'Post batch',
    brief: 'Sort nine envelopes into their named trays. Only the top envelope can move.',
    hint: 'Tap a tray to lift the top envelope. Tap another to drop it. Each tray holds three, including Spare. Keyboard 1–4.',
    start: () => ({ stacks: ['012', '120', '201', ''], held: -1 }), hit: x => x < 10 || x >= 730 ? -1 : Math.floor((x - 10) / 180),
    move(d, i) {
      if (i >= 4) return;
      const a = d.stacks;
      if (d.held === i) { d.held = -1; return; }
      if (d.held < 0) {
        if (!a[i]) return 'Nothing to lift.';
        d.held = i; return 'Drop the ' + names[a[i].at(-1)] + ' envelope on an open tray.';
      }
      if (a[i].length === 3) return 'That tray is full. The envelope is still in your hand.';
      a[i] += a[d.held].at(-1); a[d.held] = a[d.held].slice(0, -1); d.held = -1;
    },
    draw(c, d, t) {
      d.stacks.forEach((pile, i) => {
        const x = 100 + 180 * i;
        folkTile(c, x - 80, 71, 160, 229, d.held === i ? '#ffd259' : '#99563d');
        folkTile(c, x - 71, 252, 142, 39, colors[i] || '#f8efda', i + 1 + '   ' + names[i]);
        [...pile].forEach((v, j) => {
          const y = 222 - 55 * j - (d.held === i && j === pile.length - 1 ? 8 + 2 * Math.sin(t * 5) : 0);
          folkTile(c, x - 65, y - 23, 130, 46, colors[v]);
          tgEnvelope(c, x - 41, y, 33, '#fff9d0'); folkText(c, names[v], x + 19, y, 19);
        });
      });
    },
    report: () => 'The sort key is trapped under nine letters. Free it without bending the envelopes.',
    error: d => d.stacks.join('/') === '000/111/222/' ? '' : 'The first three trays each need three letters for their own stop.',
    hints: ['Keep the bottom letter in each named tray. Clear one down to its bottom first.', 'Move twice from Quay to Spare. Then go Lane to Quay and Lane to Spare.', 'From reset use tray pairs 14, 14, 21, 24, 32, 31, 43, 42, 43.'],
    success: 'A brass key falls out with a receipt dated three centuries from now.',
    complete() { give('tangle_sortcard'); say([['Juni', 'You know who wrote all those “address unknown” replies? The sorter itself. It copies the last person who touched it.'],
      ['me', 'It copied me. Before I touched it.'],
      ['Juni', 'Try the Ministry of Punctuality. That’s what the Guildhall is called in the future.']]); },
  });
}
function tgWheelsPuzzle() {
  const teeth = [[1, 1, 0, 0], [0, 1, 1, 0], [0, 0, 1, 1], [1, 0, -1, 1]];
  return folkPanel({ ...TG_POST_INK, id: 'tangle_send', title: 'The Ministry of Punctuality', submit: 'Deliver',
    brief: 'Forward to box 5 2 2 3. Each wheel wraps to zero after five.',
    hint: 'Press a key below the wheels or use 1–4. Each + moves that wheel one tick ahead. The last key also sends C one tick back.',
    start: () => ({ wheels: [0, 0, 0, 0], last: -1 }), hit: x => x >= 10 && x < 730 ? Math.floor((x - 10) / 180) : -1,
    move(d, i) { if (i < 4) { d.last = i; d.wheels = d.wheels.map((n, j) => (6 + n + teeth[i][j]) % 6); } },
    draw(c, d) {
      d.wheels.forEach((n, i) => {
        const x = 100 + 180 * i;
        circ(c, x, 152, 76); fs(c, '#7e4939');
        circ(c, x, 152, 67); fs(c, '#fff3c9');
        for (let k = 0; k < 6; k++) {
          const a = k * TAU / 6, xx = x + Math.sin(a) * 49, yy = 152 - Math.cos(a) * 49;
          if (k === n) { circ(c, xx, yy, 16); fs(c, '#ffbd62'); }
          folkText(c, k, xx, yy, 18);
        }
        folkTile(c, x - 22, 130, 44, 44, n === [5, 2, 2, 3][i] ? '#88dab2' : '#e5987c', 'ABCD'[i], 24);
        pzButton(c, x - 80, 244, 160, 54, ['A+   B+', 'B+   C+', 'C+   D+', 'A+   C−   D+'][i], d.last === i);
      });
    },
    report: d => 'Address now   ' + d.wheels.join('   ') + '.   The last wheel pushes a third gear backwards.',
    error: d => d.wheels.join('') === '5223' ? '' : 'Unclaimed. Check all four wheels before you drop the letter.',
    hints: ['All turns commute. Count how many presses of each key you need, ignoring order.', 'From zero, hit A+B and B+C once each. Leave B on 2. Only two keys remain.', 'From reset press 1, 2, then five turns of 3 and four turns of 4.'],
    success: 'PIP TOCK, age nine. Delivery accepted.',
    complete() { say([[null, 'A brass dog yelps and tears away down the stairs. The receipt has changed. “Received by Pip Tock.”'],
      ['me', 'I know that name. I need to see Ottilie in the shop Today.']]); },
  });
}
for (const [where, era, name, x, need, done, title, puzzle] of [
  ['quay', tgPast, 'Stamp Cutter', 965, 'tangle_post', 'tangle_perf', 'CUT', tgPerforationPuzzle],
  ['market', tgNow, 'Letter Sorter', 817, 'tangle_perf', 'tangle_sort', 'SORT', tgSorterPuzzle],
  ['guild', tgFut, 'Forwarding Office', 935, 'tangle_sort', 'tangle_send', 'SEND', tgWheelsPuzzle],
]) {
  SCENES['tangle_' + where].actors.push({ name, x, y: 460, w: 112, h: 144, behind: true, cond: () => era() && F(need),
    talk() {
      if (!F(done)) return openPuzzle(puzzle());
      if (!F('tangle_post_choice')) return say([[null, tgPostGoal()]]);
      say([[null, getF('tangle_post_choice') === 'mail' ? 'A letter plops out. “Dear Pip. Please stop sending the dog. He eats the stamps.”' : 'A card is pinned to the slot. “Closed for lunch. Back in a minute.”']]);
    },
    draw(c) { folkTile(c, -49, -125, 98, 123, '#f5b786', title); },
    model3d(K) {
      const color = where === 'quay' ? '#b34035' : where === 'market' ? '#227b80' : '#5c4984';
      K.cyl({ x: 0, y: 0, z: -10, r: 29, h: 130, col: color, metal: 0.3 });
      K.cyl({ x: 0, y: -124, z: -10, r: 36, h: 12, col: '#ebae54', metal: 0.65 });
      K.box({ x: 0, y: -94, z: 20, w: 48, h: 10, d: 5, col: '#291732' });
      K.picture({ x: 0, y: -58, z: 21, w: 57, h: 42, key: 'tgpost' + title, draw(c, w, h) { c.fillStyle = '#ffedbd'; c.fillRect(0, 0, w, h); folkText(c, title, w / 2, h / 2, 14); } });
    } });
}
