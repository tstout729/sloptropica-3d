// ============================================================
// HOLLOWMOOR MANOR — a spooky-funny ghost story.
// Fog, a crooked mansion, a phantom that SNEEZES, and a real ghost
// who has been trying to warn everybody for ninety years.
// Village → the Crooked Path → the Manor (hall, library, gallery,
// séance parlour, secret passages) → gardens, glasshouse, hedge maze,
// crypt → the bell tower → the Starwell.
// ============================================================
const HOLLOW_HEIRS = ['cove', 'moss', 'frost', 'comet', 'hollow', 'volt', 'colossus', 'tangle'];
ISLANDS.hollow = {
  name: 'Hollowmoor Manor', tag: 'The ghost on TV is a fake. The one hiding from the cameras needs your help.', order: 5,
  get start() { return F('hollow_met_ivy') ? 'hollow_gate' : 'hollow_dock'; },
  get spawn() { return F('hollow_met_ivy') ? { x: 170, y: 460 } : { x: 250, y: 460 }; },
  map: { x: 95, y: 250 }, stampColor: '#8a6ad8', secrets: 6, music: 'hollow',
  intro: 'Hollowmoor is the foggiest island in the chain. Up on the hill, the crooked old manor has a family heir, one very calm butler, a celebrity ghost hunter… and, everyone says, a phantom. Everyone also says you should NOT land there at dusk.',
  locked: () => !S || !Array.isArray(S.stamps) || S.stamps.filter((s) => HOLLOW_HEIRS.includes(s)).length < 1,
  lockedHint: 'Earn any island stamp and the fog will part.',
  goal: () => hollowGoal(),
  objective: () => {
    if (F('hollow_boss_done')) return hollowGoal();
    if (F('hollow_finale')) return scene?.id !== 'hollow_tower' ? 'Get the Star Key back from Dash.' :
      ['Take control of the light.', 'Clear the fog from the set.', F('hollow_director') ? 'Expose Dash. Keep Elspeth off TV.' : 'Turn the Phantom against Dash.'][hollowBossP()] || 'Recover the Star Key.';
    if (F('hollow_power') || F('hollow_trap')) return hollowGoal();
    if (F('hollow_casebook')) return 'Find out who’s faking a haunting (' + Math.min(3, hollowClueCount() - 1) + '/3 clues).';
    return 'Find the family behind the haunting.';
  },
  encore: () => hollowCameraPuzzle(),
  quests: () => hollowQuests(),
  bonus: () => hollowBonus(),
  rewardCoins: 175, rewardOutfit: 'hollow_keeper',
  env3d: { sky: ['#120b26', '#2e2150', '#4a4a6e', '#5d7a72'], ground: '#232235', fog: ['#3a3458', 1100, 6200], sun: ['#c6d4ff', 1.0, [0.45, 0.82, 0.5]], hemi: ['#7a6ac8', '#26403a', 0.8], env: 0.3, exposure: 1.06, bloom: [0.72, 0.62, 0.7], grade: { sat: 1.1, con: 1.08, vig: 0.46, warm: [1.03, 0.98, 1.04], cool: [0.9, 1.0, 1.1] } },
  mapArt(c, t) { hollowMapArt(c, t); },
  map3d(K, R) { hollowMap3d(K, R); },
  cardArt(c, t, w, h) { hollowCardArt(c, t, w, h); },
  stamp(c, t) { hollowStampArt(c, t); },
  comicIntro: () => hollowComicIntro(),
  comicOutro: () => hollowComicOutro(),
};

// A creeping, tip-toeing waltz: spooky minor chords with a wink.
SONGS.hollow = { bpm: 100, root: 220, wave: 'triangle', swing: 0.34, pad: 'sine',
  mel: [0, null, 3, 7, 6, null, 3, null, 0, null, -1, 0, 3, null, null, null, 7, null, 8, 7, 6, 3, null, 6, 5, null, 3, 2, 0, null, null, null],
  bass: [0, null, 7, null, -2, null, 5, null, -4, null, 3, null, -5, null, -1, null],
  chords: [[0, 3, 7], [-2, 2, 5], [-4, 0, 3], [-5, -1, 2]], drums: 'k...h.s.k.h.h.s.' };
SONGS.hollow_chase = { bpm: 156, root: 196, wave: 'square', swing: 0.1, pad: 'triangle',
  mel: [0, 3, 6, 3, 0, 3, 7, 6, 0, 3, 6, 3, 8, 7, 6, 3, 0, 3, 6, 3, 0, 3, 7, 6, 12, 11, 10, 9, 8, 7, 6, 3],
  bass: [0, 0, 6, 0, 0, 0, 7, 6, 0, 0, 6, 0, 8, 7, 6, 3],
  chords: [[0, 3, 6], [0, 3, 7], [-2, 2, 5], [-1, 3, 6]], drums: 'k.hsk.hsk.hsk.ss' };
SONGS.hollow_boss = { bpm: 132, root: 208, wave: 'sawtooth', swing: 0.15, pad: 'triangle',
  mel: [0, null, 3, null, 7, 6, null, 3, 0, null, 3, 7, 10, null, 8, 7, 6, null, 3, null, 6, 7, null, 8, 7, null, 6, 3, 0, null, -1, null],
  bass: [0, 0, 0, 7, -2, -2, -2, 5, -4, -4, -4, 3, -5, -5, -1, -1],
  chords: [[0, 3, 7], [-2, 2, 5], [-4, 0, 3], [-5, -1, 2]], drums: 'k.h.s.hkk.h.s.hs' };
SONGS.hollow_end = { bpm: 96, root: 262, wave: 'triangle', swing: 0.25, pad: 'sine',
  mel: [0, null, 4, 7, 12, null, 11, 9, 7, null, 4, null, 5, null, null, null, 4, null, 7, 9, 12, null, 14, 12, 11, null, 7, 4, 0, null, null, null],
  bass: [0, null, 7, null, 5, null, 0, null, 9, null, 4, null, 7, null, 2, null],
  chords: [[0, 4, 7], [5, 9, 12], [-3, 0, 4], [7, 11, 14]], drums: 'k..hs.h.k.hhs..h' };

OUTFITS.hollow_keeper = { name: 'Starwell Keeper', price: 0, look: { hat: 'hood', hatColor: '#3a2a5a', shirt: '#4a3a7a', pattern: 'star', extra: 'cape', extraColor: '#2a1f44', scarf: '#9be7ff', pants: '#2a2838', shoes: '#1c1626' } };

// ---------- the cast ----------
const HOLLOW_LOOK = {
  ivy: { skin: '#f2c9a0', hair: 'bob', hairColor: '#2a1a14', hat: 'none', shirt: '#7a5ac8', pattern: 'plaid', extra: 'cape', extraColor: '#3a3350', scarf: '#4fb06a', pants: '#3a3350', shoes: '#2a2030', glasses: 'round', freckles: true, eyes: 'wide', body: 'small' },
  crumb: { skin: '#e7b48e', hair: 'bald', hairColor: '#cfd2dc', hat: 'none', shirt: '#22202e', pattern: 'plain', extra: 'bowtie', extraColor: '#fff3d6', pants: '#1c1626', shoes: '#1c1626', mustache: '#cfd2dc', eyes: 'sleepy', body: 'tall' },
  dash: { skin: '#e7b48e', hair: 'spiky', hairColor: '#f0d27a', hat: 'none', shirt: '#ff8a5b', pattern: 'star', extra: 'vest', extraColor: '#3a3350', scarf: '#ffd25a', pants: '#3a3350', shoes: '#ffd25a', glasses: 'shades', eyes: 'happy', brows: true, body: 'tall', lips: true },
  dashGhost: { skin: '#e7b48e', hair: 'spiky', hairColor: '#f0d27a', hat: 'hood', hatColor: '#dfe8ee', shirt: '#dfe8ee', pattern: 'plain', extra: 'cape', extraColor: '#c8d4dc', scarf: '#ffd25a', pants: '#c8d4dc', shoes: '#ffd25a', glasses: 'shades', eyes: 'happy', brows: true, body: 'tall' },
  bramble: { skin: '#c98d62', hair: 'tuft', hairColor: '#6a3a22', hat: 'beanie', hatColor: '#3a4256', shirt: '#5a6274', pattern: 'stripe', extra: 'vest', extraColor: '#3a4256', pants: '#2a2838', shoes: '#4a3424', beard: '#6a3a22', eyes: 'sleepy', body: 'round' },
  brine: { skin: '#f2c9a0', hair: 'spiky', hairColor: '#e8524a', hat: 'beanie', hatColor: '#3a4256', shirt: '#5a6274', pattern: 'stripe', extra: 'vest', extraColor: '#3a4256', pants: '#2a2838', shoes: '#4a3424', mustache: '#e8524a', brows: true, eyes: 'round', body: 'small' },
  cook: { skin: '#a86e48', hair: 'bun', hairColor: '#2a1a14', hat: 'chef', hatColor: '#fff3d6', shirt: '#fff3d6', pattern: 'plain', extra: 'apron', extraColor: '#e8524a', pants: '#3a3350', shoes: '#3a3350', body: 'round', eyes: 'wide', lips: true },
  mopsy: { skin: '#f8dcc0', hair: 'curly', hairColor: '#e8524a', hat: 'bandana', hatColor: '#4fb06a', shirt: '#ffd25a', pattern: 'dots', extra: 'apron', extraColor: '#4fb06a', pants: '#7a5238', freckles: true, body: 'round', eyes: 'wide' },
  fenwick: { skin: '#c98d62', hair: 'long', hairColor: '#e8e8f0', hat: 'tophat', hatColor: '#3a3350', shirt: '#3a3350', pattern: 'plain', extra: 'vest', extraColor: '#c9a24a', pants: '#3a3350', shoes: '#2a2030', beard: '#e8e8f0', glasses: 'round', eyes: 'sleepy', body: 'tall' },
};
const HOLLOW_GHOST_LOOK = { skin: '#e6f6ff', shirt: '#d6f2ff', pants: '#bfe6fa', shoes: '#bfe6fa', extraColor: '#c8ecff', hatColor: '#d6f2ff', scarf: '#bfe6fa' };

// ---------- runtime state (not saved) ----------
const HO = { phantom: 0, seance: 0, percy: 0, brine: 0, keyGlint: 0, chaseT0: 0, cp: 0, hound: 0, boss: { shotT: 1.5, hurt: 0 }, bellDrop: 0, lantern: 0, water: 0, flare: 0, gate: 0, vines: 0, beam: 0, ghostUntil: 0, inst: null, hookDone: false };
const hollowGhosting = () => !!(P.form && P.form.hollowGhost);
const hollowHeirlooms = () => ['hollow_rose', 'hollow_brooch', 'hollow_clapper'].filter((i) => has(i) || F(i + '_placed')).length;
const hollowAct = () => F('hollow_stamp') || (S && S.stamps && S.stamps.includes('hollow')) ? 5 : F('hollow_boss_done') ? 4 : F('hollow_finale') ? 3 : F('hollow_power') ? 2 : F('hollow_met_ivy') ? 1 : 0;
function hollowSay(lines, done) { say(lines, done); }
function hollowA(sid, name) { return (SCENES[sid].actors || []).find((a) => a.name === name); }

// ---------- items ----------
function hollowIconBase(c, col) { const g = c.createRadialGradient(32, 32, 4, 32, 32, 30); g.addColorStop(0, hexA(col, 0.35)); g.addColorStop(1, hexA(col, 0)); c.fillStyle = g; c.fillRect(0, 0, 64, 64); }
ITEMS.hollow_pass = { name: 'Spook Squad Intern Pass', desc: 'A laminated badge on a lanyard. Dash Dazzleby’s grin takes up most of it. Under it, tiny print: “Van access. Snacks: interns may take ONE.”',
  icon(c) { rr(c, 14, 10, 36, 46, 5); fs(c, '#fff3d6'); rr(c, 14, 10, 36, 12, 5); fs(c, '#ff8a5b'); circ(c, 32, 34, 9); fs(c, '#e7b48e'); c.fillStyle = '#f0d27a'; c.beginPath(); c.moveTo(22, 30); c.lineTo(26, 20); c.lineTo(31, 27); c.lineTo(35, 19); c.lineTo(39, 27); c.lineTo(43, 22); c.lineTo(42, 31); c.closePath(); c.fill(); c.fillStyle = INK; c.fillRect(26, 33, 12, 3); rr(c, 20, 46, 24, 4, 2); c.fill(); c.strokeStyle = '#4a7bd8'; c.lineWidth = 3; c.beginPath(); c.moveTo(26, 10); c.lineTo(32, 2); c.lineTo(38, 10); c.stroke(); } };
ITEMS.hollow_casebook = { name: 'Case Book', desc: 'Ivy’s notebook. One side is “THE CASE OF THE PHANTOM”. The other side is “THE BRAVE LIST” (47 items so far).',
  icon(c) { rr(c, 12, 10, 40, 46, 4); fs(c, '#5a3a7a'); rr(c, 16, 10, 34, 46, 3); fs(c, '#7a5ac8'); c.fillStyle = '#ffd25a'; star(c, 33, 28, 9, 4); c.fill(); c.fillStyle = '#fff3d6'; c.fillRect(20, 42, 26, 3); c.fillRect(20, 48, 18, 3); c.fillStyle = '#e8524a'; c.fillRect(44, 6, 5, 18); },
  read: () => hollowCaseNote() };
ITEMS.hollow_slide = { name: 'Painted Glass Slide', desc: 'A rectangle of glass in a wooden frame with a ghost painted on it. Shine a lamp through it and the ghost appears on a wall, huge.',
  icon(c) { rr(c, 8, 16, 48, 34, 3); fs(c, '#8a5a35'); rr(c, 14, 21, 36, 24, 2); fs(c, '#bfe8f4'); c.fillStyle = 'rgba(40,60,70,.75)'; c.beginPath(); c.moveTo(24, 42); c.quadraticCurveTo(24, 24, 32, 24); c.quadraticCurveTo(40, 24, 40, 42); c.lineTo(36, 38); c.lineTo(32, 42); c.lineTo(28, 38); c.closePath(); c.fill(); c.fillStyle = '#bfe8f4'; circ(c, 29, 31, 2); c.fill(); circ(c, 35, 31, 2); c.fill(); },
  read: { title: 'A painted glass slide', style: 'paper', text: 'The frame is stamped: *MAGIC LANTERN SLIDE No. 13 — “THE PHANTOM OF HOLLOWMOOR”*.\nA magic lantern is the great-great-grandparent of the film projector. A lamp shines through a painted glass slide, a lens makes the picture big, and it appears on a wall, a sheet… or a cloud of fog.\nSomeone has been putting on a show. A ghost doesn’t need a slide.' } };
ITEMS.hollow_rose = { name: 'The Glass Rose', desc: 'A rose blown from glass so thin it rings when you breathe on it. One of the four Hollowmoor heirlooms.',
  icon(c) { hollowIconBase(c, '#ff8fb8'); c.strokeStyle = '#4fb06a'; c.lineWidth = 3; c.beginPath(); c.moveTo(32, 58); c.lineTo(32, 32); c.stroke(); ell(c, 24, 46, 7, 3.5, -0.5); fs(c, '#62c6a0', 2); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU - Math.PI / 2; ell(c, 32 + Math.cos(a) * 8, 24 + Math.sin(a) * 7, 9, 7, a); fs(c, 'rgba(255,170,210,.85)', 2); } circ(c, 32, 24, 6); fs(c, '#ffd6ea', 2); c.fillStyle = '#fff'; circ(c, 27, 19, 2.5); c.fill(); } };
ITEMS.hollow_brooch = { name: 'The Moon Brooch', desc: 'A silver crescent moon set with a single pale stone. One of the four Hollowmoor heirlooms.',
  icon(c) { hollowIconBase(c, '#cfe0ff'); c.beginPath(); c.arc(32, 32, 20, 0, TAU); c.arc(40, 27, 16, 0, TAU, true); fs(c, '#dfe6f4'); circ(c, 22, 36, 5); fs(c, '#9be7ff', 2); c.fillStyle = '#fff'; circ(c, 20, 34, 1.6); c.fill(); } };
ITEMS.hollow_clapper = { name: 'Silver Bell Clapper', desc: 'The heavy silver tongue of the Hollowmoor noon bell. One of the four Hollowmoor heirlooms.',
  icon(c) { hollowIconBase(c, '#dfe6f4'); c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(32, 8); c.lineTo(32, 40); c.stroke(); c.strokeStyle = '#cfd6e4'; c.lineWidth = 3.5; c.stroke(); circ(c, 32, 46, 11); fs(c, '#dfe6f4'); c.fillStyle = '#fff'; circ(c, 28, 42, 3); c.fill(); torusIcon(c); function torusIcon(cc) { cc.lineWidth = 3; cc.strokeStyle = INK; cc.beginPath(); cc.arc(32, 9, 5, 0, TAU); cc.stroke(); } } };
ITEMS.hollow_key = { name: 'The Star Key', desc: 'A brass key with a five-pointed star for a bow. The last of the four Hollowmoor heirlooms. It’s warm, like it remembers being held.',
  icon(c) { hollowIconBase(c, '#ffd25a'); c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.moveTo(32, 30); c.lineTo(32, 58); c.stroke(); c.strokeStyle = '#e0b04e'; c.lineWidth = 4; c.stroke(); c.fillStyle = '#e0b04e'; c.fillRect(32, 48, 10, 4); c.fillRect(32, 54, 7, 4); star(c, 32, 20, 15, 7); fs(c, '#ffd25a'); c.fillStyle = '#fff6c0'; circ(c, 32, 20, 3); c.fill(); } };

// ---------- powers, pets, badges, playbills ----------
function hollowGhostIcon(c, s = 1, col = '#d6f6ff') {
  c.save(); c.translate(32, 34); c.scale(s, s);
  c.beginPath(); c.moveTo(-16, 18); c.lineTo(-16, -4); c.quadraticCurveTo(-16, -24, 0, -24); c.quadraticCurveTo(16, -24, 16, -4); c.lineTo(16, 18); c.lineTo(10, 12); c.lineTo(5, 18); c.lineTo(0, 12); c.lineTo(-5, 18); c.lineTo(-10, 12); c.closePath(); fs(c, col);
  c.fillStyle = INK; ell(c, -6, -6, 3, 4.5); c.fill(); ell(c, 6, -6, 3, 4.5); c.fill(); ell(c, 0, 4, 3.5, 2.5); c.fill();
  c.restore();
}
POWERS.hollow_ghost = { name: 'Ghost Step', island: 'hollow', color: '#9fe8ff', cooldown: 6,
  desc: 'Press Q to turn into a see-through ghost for 5 seconds. You move a little faster and can walk straight through shimmering spectral walls, sealed tombs and other ghostly barriers.',
  icon(c) { const g = c.createRadialGradient(32, 32, 4, 32, 32, 32); g.addColorStop(0, 'rgba(160,240,255,.6)'); g.addColorStop(1, 'rgba(160,240,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 64, 64); hollowGhostIcon(c, 1.05); },
  use(handled) { if (!handled) hollowGhostOn(); } };
PETS.hollow_wisp = { name: 'Wisp', desc: 'A ghost kitten from Hollowmoor. Purrs like a draught under a door. Floats when excited (always).', price: 0, where: 'Hollowmoor crypt', fly: true,
  lines: ['Mrrrp.', '*purrs like a chilly breeze*', 'Mew? (It walked through your bag.)', '*bats at a moth that isn’t there*', 'Mrow! (It wants to haunt something.)'],
  model3d(K) {
    const mat = hollowGhostMat('#cfefff', 0.72, 0.9), g = K.group({ x: 0, y: 0, dynamic: true });
    K.into(g, () => {
      K.sphere({ x: 0, y: 0, r: 13, sx: 1.25, sy: 0.9, mat, cast: false });
      K.sphere({ x: 13, y: -10, r: 10, mat, cast: false });
      for (const k of [-1, 1]) { const e = K.cone({ x: 13 + k * 5, y: -26, z: 0, r: 4, h: 8, mat, cast: false }); e.rotation.z = -k * 0.3; }
      for (const k of [-1, 1]) K.sphere({ x: 20, y: -11, z: k * 4, r: 1.8, col: '#2a2440', cast: false });
      const tail = K.cyl({ x: -16, y: -6, r: 2.4, h: 18, mat, cast: false }); tail.rotation.z = 0.9;
      K.glow({ x: 0, y: -4, z: 0, r: 26, col: '#9fe8ff', opacity: 0.5 });
    });
    return (t) => { g.position.y = Math.sin(t * 3) * 3; g.rotation.z = Math.sin(t * 2.2) * 0.08; };
  },
  draw(c, t) { c.globalAlpha = 0.8; ell(c, 0, -18, 14, 10); fs(c, '#d6f6ff'); circ(c, 13, -28, 9); fs(c, '#d6f6ff'); c.globalAlpha = 1; } };
BADGES.hollow_spotter = { name: 'Phantom Spotter', desc: 'Exposed the Phantom of Hollowmoor as a lantern show.' };
BADGES.hollow_friend = { name: 'Ghost Friend', desc: 'Met Lady Elspeth and learned to walk like a ghost.' };
BADGES.hollow_houndout = { name: 'Hound Dodger', desc: 'Escaped the Phantom Hound in the hedge maze.' };
BADGES.hollow_bell = { name: 'Saved by the Bell', desc: 'Turned Dash Dazzleby’s own tricks against him.' };
BADGES.hollow_inkreader = { name: 'Ghost Reader', desc: 'Read all six of Lady Elspeth’s ghost-ink notes.' };
BADGES.hollow_wisp = { name: 'Nine Lives Plus One', desc: 'Found Wisp, the ghost kitten who has been hiding since 1937.', secret: true };
SAGA.hollow_file1 = { n: 10, island: 'hollow', title: 'The last page of the play', style: 'letter',
  text: 'THE LAMPLIGHTER AND THE WOLF\nThe wolf runs down the hill. The keeper sees his teeth and bolts the door. In the window the wolf sees a hundred torch flames coming up the road.\nHe turns back into the fire. One by one he carries the children down the other side of the hill.\nCurtain. The audience shall be allowed to howl.\nIn violet ink: “For the children who live on the other side. — Violet Crumbsworth”' };
SAGA.hollow_file2 = { n: 11, island: 'hollow', title: 'The return envelope', style: 'letter',
  text: 'Dear Mr. Dazzleby,\nYou may borrow the shadow theatre for one school performance. Please leave the wolf his happy ending. My mother used to do the growl herself. I can still hear it when I have a bad cold.\nYours, Mr. Crumbsworth\nP.S. The box contains two sheets of instructions and a biscuit for the operator. The biscuit is very old.' };

// ---------- Ghost Step ----------
let _hollowGhostMats = new Map();
function hollowGhostMat(col, op, glow) {
  const k = col + op + glow; if (_hollowGhostMats.has(k)) return _hollowGhostMats.get(k);
  const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(col), emissive: new THREE.Color(col), emissiveIntensity: glow ?? 0.6, transparent: true, opacity: op ?? 0.5, roughness: 0.4, depthWrite: false });
  _hollowGhostMats.set(k, m); return m;
}
function hollowGhostModel(K, P_) {
  const g = K.group({ x: 0, y: 0, dynamic: true });
  let inst = null;
  try {
    if (typeof buildAvatar3D === 'function') {
      if (HO.inst && HO.inst.dispose) { try { HO.inst.dispose(); } catch (e) { } }
      inst = buildAvatar3D({ ...fullLook(S.look) }); HO.inst = inst;
      inst.root.traverse((o) => {
        if (!o.isMesh) return;
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        const nm = ms.map((m) => {
          if (m.name === 'av3line') { const l = m.clone(); l.onBeforeCompile = m.onBeforeCompile; l.transparent = true; l.opacity = 0.18; l.depthWrite = false; return l; }
          const n = m.clone(); n.onBeforeCompile = m.onBeforeCompile; if (m.customProgramCacheKey) n.customProgramCacheKey = m.customProgramCacheKey;
          n.transparent = true; n.opacity = 0.5; n.depthWrite = false; if (n.color) n.color.lerp(new THREE.Color('#bff0ff'), 0.55); if (n.emissive) { n.emissive.set('#5fd0ff'); n.emissiveIntensity = 0.55; }
          return n;
        });
        o.material = Array.isArray(o.material) ? nm : nm[0]; o.castShadow = false;
      });
      g.add(inst.root);
    }
  } catch (e) { inst = null; }
  K.glow({ parent: g, x: 0, y: -60, z: -10, r: 80, col: '#8fe6ff', opacity: 0.45 });
  const wisps = K.motes({ x1: -26, x2: 26, y1: -110, y2: 0, z1: -20, z2: 20, n: 24, kind: 'rise', size: 7, col: '#bff0ff', opacity: 0.8 });
  g.add(wisps);
  return (t, dt, p) => {
    if (g.parent) g.parent.scale.x = 1;
    const left = HO.ghostUntil - T, flick = left < 1.4 ? (Math.sin(T * 30) > 0 ? 1 : 0.35) : 1;
    g.position.y = -4 - Math.sin(t * 3) * 3;
    if (inst) {
      const cx = cam.x + W / 2, air = !P.onGround && !P.climb;
      inst.update({ viewYaw: Math.atan2(cx - P.x, R3.D), facing: P.facing, walk: P.walk, moving: (P.onGround && Math.abs(P.vx) > 30) || (P.climb && Math.abs(P.vy) > 1), air, climb: !!P.climb, t, dt, seed: 0, mood: 'happy', squash: P.squash, spin: 0 });
      inst.root.traverse((o) => { if (o.isMesh) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) if (m.transparent) m.opacity = (m.name === 'av3line' ? 0.18 : 0.5) * flick; });
    }
  };
}
function hollowGhostOn() {
  if (hollowGhosting()) { HO.ghostUntil = T + 5; return; }
  HO.ghostUntil = T + 5;
  setForm({ name: 'Ghost Step', hollowGhost: true, look: HOLLOW_GHOST_LOOK, model3d: hollowGhostModel, mods: { speed: 1.1, ghost: true } });
  sfx('magic'); sparkle(P.x, P.y - 60, '#9fe8ff', 20);
  if (!F('hollow_ghost_tried')) { S.flags.hollow_ghost_tried = true; saveGame(); }
}
function hollowGhostEnd() {
  if (!hollowGhosting()) return;
  clearForm();
  // never leave the player stuck inside something solid
  for (const w of (scene && scene.walls) || []) {
    if (!w.ghost || (w.cond && !w.cond())) continue;
    if (P.y > w.top + 1 && P.y - 80 < (w.bot ?? 99999) && P.x + 14 > w.x1 && P.x - 14 < w.x2) {
      P.x = (P.x - w.x1 < w.x2 - P.x) ? w.x1 - 16 : w.x2 + 16; P.vx = 0; sparkle(P.x, P.y - 50, '#9fe8ff', 10);
      toast('Pop! You stepped back out of the wall.');
    }
  }
}
function hollowGhostTick() { if (hollowGhosting() && T >= HO.ghostUntil) hollowGhostEnd(); }
setInterval(() => { try { hollowGhostTick(); } catch (e) { } }, 100);

// ---------- the investigation ----------
const HOLLOW_CLUES = [
  ['hollow_c_sneeze', 'The Phantom sneezed', 'You heard it at the dock. Do ghosts even have noses?', 'At the dock, the Phantom wailed… and then sneezed. A real ghost has no nose to sneeze with. Whoever plays the Phantom is very much alive, and has a cold. Or hay fever.'],
  ['hollow_c_prints', 'Star-soled footprints', 'Compare the muddy prints in the manor hall with prints in the village.', 'Muddy footprints in the manor hall have little stars stamped in the soles. The exact same star prints lead around the Spook Squad van in the village. Who wears star-soled sneakers?'],
  ['hollow_c_slide', 'A painted glass slide', 'Look for something dropped in the manor’s secret passages.', 'A magic-lantern slide painted with the Phantom, dropped in the passage behind the walls. Somebody is PROJECTING the ghost.'],
  ['hollow_c_rack', 'A costume rack', 'Snoop inside the Spook Squad van (Dash said interns can use it).', 'Inside the Spook Squad van: a costume rack with a floaty grey gown, a hood… and a big shaggy dog suit with a zip up the back.'],
  ['hollow_c_glint', 'A glint in the bell tower', 'Lady Elspeth’s portrait is staring at something in the gallery.', 'From the gallery window: a round glint of glass high in the bell tower. A lens. Like a projector’s.'],
];
const hollowClueCount = () => HOLLOW_CLUES.filter((c) => F(c[0])).length + (F('hollow_c_sneeze') ? 0 : 1);
function hollowClue(id, quiet) {
  if (F(id)) return;
  setF(id); const c = HOLLOW_CLUES.find((q) => q[0] === id);
  if (!quiet && c) { queueToast(`Clue added to your Case Book: ${c[1]}`); sfx('page'); }
  if (hollowClueCount() >= 4 && !F('hollow_case_ready') && F('hollow_casebook')) { S.flags.hollow_case_ready = true; saveGame(); queueToast('That’s enough clues! Tell Ivy in the hall.'); }
}
function hollowCaseNote() {
  const lines = [];
  lines.push('*THE CASE OF THE PHANTOM OF HOLLOWMOOR*');
  lines.push('Every night the Phantom wails from the tower and an heirloom vanishes: the Moon Brooch, the Glass Rose, the Silver Bell Clapper. Only the Star Key is left.');
  lines.push('*Clues*');
  for (const c of HOLLOW_CLUES) lines.push(F(c[0]) ? `✓ ${c[3]}` : `☐ ${c[1]}: ${c[2]}`);
  lines.push('*Suspects*');
  lines.push(F('hollow_exposed') ? 'Mr. Crumbsworth, the butler: NOT GUILTY. He’s calm because he plays chess with a real ghost every night. As you do.' : 'Mr. Crumbsworth, the butler: suspiciously calm. Appears behind people without a sound. Drips candle wax everywhere.');
  lines.push(F('hollow_boss_done') ? 'Dash Dazzleby: GUILTY. Play thief, TV host, sneezer.' : 'Dash Dazzleby, TV ghost hunter: arrived a week ago “to investigate”. Very sparkly shoes.');
  lines.push(F('hollow_met_dash') ? 'His crew, Bramble and Brine: Bramble keeps saying “woof”. Brine keeps telling people to stop looking at his crate.' : '');
  lines.push(F('hollow_broadcast') && F('hollow_starwell_lit') ? '*Ivy’s Brave List* (latest): 52. Hugged Great-great-granny. Like holding a snowflake.' : `*Ivy’s Brave List* (latest): ${['47. Talked to a stranger at night.', '48. Did NOT scream at a portrait. (Screamed a little.)', '49. Shook hands with a ghost. Hand went through. Still counts.', '50. Told a TV star he was a fraud. On TELEVISION.'][Math.min(3, hollowAct())]}`);
  return { title: 'Ivy’s Case Book', style: 'book', text: lines.filter(Boolean).join('\n') };
}

// ---------- the journal ----------
function hollowGoal() {
  const n = hollowClueCount();
  if (S.stamps.includes('hollow')) return 'Explore Hollowmoor and try the bonus quests';
  if (!F('hollow_hook')) return 'Look around the foggy dock';
  if (!F('hollow_met_ivy')) return 'Climb the crooked path to Hollowmoor Manor';
  if (!F('hollow_casebook')) return 'Go inside the manor';
  if (!F('hollow_trap')) { const m = HOLLOW_CLUES.slice(1).filter((c) => F(c[0])).length; return m >= 3 ? 'Tell Ivy you have enough clues' : `Find clues about the Phantom (${m}/3)`; }
  if (!F('hollow_exposed')) return 'Spring the trap in the Séance Parlour';
  if (!F('hollow_power')) return 'Listen to Lady Elspeth';
  if (F('hollow_boss_done')) return F('hollow_starwell_lit') ? 'Go back to the Starwell and finish the ceremony' : 'Rekindle the Starwell under the manor';
  if (F('hollow_director') && hollowBossP() === 2) return 'Use the Stage Glass in the tower to take over the broadcast.';
  if (F('hollow_finale')) return 'Get into the bell tower and stop Dash';
  if (hollowHeirlooms() < 3) return `Recover the hidden heirlooms (${hollowHeirlooms()}/3)`;
  if (hollowPlayActive()) return hollowPlayGoal();
  return 'Bring the heirlooms to Ivy in the hall';
}
function hollowQuests() {
  const q = [];
  q.push({ name: 'Find out what’s haunting Hollowmoor', done: F('hollow_met_ivy'), hint: 'Follow the path through the village and up the hill.' });
  if (F('hollow_casebook')) {
    for (const c of HOLLOW_CLUES) q.push({ name: 'Clue: ' + c[1], done: F(c[0]), hint: c[2] });
    q.push({ name: 'Catch the Phantom in the act', done: F('hollow_exposed'), hint: hollowClueCount() >= 4 ? 'Talk to Ivy, then light the séance candles in Lady Elspeth’s pattern (the star window in the hall).' : 'You need at least three clues besides the sneeze.' });
  }
  if (F('hollow_power')) {
    q.push({ name: 'The Glass Rose', done: has('hollow_rose') || F('hollow_rose_placed'), hint: 'In the glasshouse. Moonflowers only open for moonlight; bounce it with the mirrors.' });
    q.push({ name: 'The Moon Brooch', done: has('hollow_brooch') || F('hollow_brooch_placed'), hint: 'At the heart of the hedge maze. “Left at the lion, right at the rose, under the owl wherever it goes.”' });
    q.push({ name: 'The Silver Bell Clapper', done: has('hollow_clapper') || F('hollow_clapper_placed'), hint: 'In the crypt, with the Hollowmoor who rang the noon bell. Read the tombs.' });
    if (hollowPlayActive() || F('hollow_play_done')) q.push({ name: 'Restore the silent play', done: F('hollow_play_done'), hint: hollowPlayGoal() });
    q.push({ name: 'Stop the Phantom for good', done: F('hollow_boss_done'), hint: F('hollow_director') && hollowBossP() === 2 ? 'The library book shows the right angle. Pan your close-up until only Dash and the glass are framed.' : F('hollow_finale') ? 'Dash barricaded the bell tower door in the gallery. Furniture can’t stop a ghost.' : 'Bring all three heirlooms to Ivy.' });
    q.push({ name: 'Rekindle the Starwell', done: F('hollow_starwell_lit'), hint: 'The Starwell is at the bottom of the secret passages, past a ghostly seal.' });
  }
  if (F('hollow_met_ivy')) q.push({ name: 'Side quest: Coax Cook Bunbury out of her boat', done: F('hollow_cook_home'), hint: F('hollow_boss_done') ? 'Tell her the Phantom is caught.' : 'She won’t leave the dock until the Phantom is gone.' });
  return q;
}
function hollowInkCount() { let n = 0; for (let i = 1; i <= 6; i++) if (F('hollow_ink' + i)) n++; return n; }
function hollowBonus() {
  const secrets = Object.keys(S.collected).filter((k) => k.startsWith('secret_hollow')).length;
  return [
    { name: `Ghost Reader: read all 6 ghost-ink notes (${hollowInkCount()}/6)`, done: hollowInkCount() >= 6, hint: 'Lady Elspeth writes in ghost ink. You can only see it while you’re a ghost (Q).' },
    { name: 'Hound Sprint: escape the maze hound in under 7 seconds', done: F('hollow_sprint'), hint: F('hollow_sprint_best') ? `Your best: ${getF('hollow_sprint_best')}s. Ring the gazebo bell in the maze to race again.` : 'Ring the bell in the maze gazebo to race Bramble again. Ghost Step makes you faster!' },
    { name: `Find all 6 Hollowmoor secrets (${secrets}/6)`, done: secrets >= 6, hint: 'One of them purrs. Check the crypt’s high ledge.' },
  ];
}
function hollowSecretToast() { const n = Object.keys(S.collected).filter((k) => k.startsWith('secret_hollow')).length; toast(`Secret found! ${n} of ${ISLANDS.hollow.secrets} on this island`); }

// ============================================================
// 3D art kit for Hollowmoor (moody purple and green, candles, moonlight, fog)
// ============================================================
const HC = { stone: '#77708f', stoneD: '#4c4766', slate: '#2e2944', roof: '#2a2440', wood: '#6a4636', woodD: '#3c2820', wall: '#4e3c62', paper: '#5a476e', wain: '#3a2834', trim: '#c9a24a', brass: '#d0a650', ghost: '#9fe8ff', candle: '#ffcf7a', green: '#8fe36a', hedge: '#2c5a3e', hedgeL: '#3e7a50', glass: '#a8dce8', iron: '#2a2634', moon: '#eef3ff' };
function hollowBrass(o) { return { col: HC.brass, metal: 0.75, rough: 0.32, ...o }; }

// night sky with a big moon, faint stars and drifting fog
function hollowNight(K, o = {}) {
  const x1 = o.x1 ?? -2000, x2 = o.x2 ?? 5000;
  K.sun({ x: o.moonX ?? 760, y: o.moonY ?? 60, r: o.moonR ?? 46, col: '#f2f4ff', halo: '#9fb0ff', z: -9000 });
  K.motes({ x1: x1 * 3, x2: x2 * 3, y1: -2600, y2: -200, z1: -7000, z2: -6000, n: 140, kind: 'float', size: 22, col: '#dfe6ff', opacity: 0.7 });
  if (o.hills !== false) {
    K.hills({ x1, x2, y: 470, z: -3600, h: o.hillH ?? 260, amp: 140, col: '#1d1a33', seed: 3, freq: 5 });
    K.hills({ x1, x2, y: 470, z: -2200, h: o.hill2 ?? 120, amp: 90, col: '#25233f', seed: 7, freq: 7 });
  }
  if (o.clouds !== false) for (let i = 0; i < 5; i++) K.cloud({ x: x1 + i * (x2 - x1) / 5, y: -220 - (i % 3) * 80, z: -3200 - (i % 2) * 400, s: 1.6, col: '#3a3460', shade: '#2a2648', drift: 6 });
}
// rolling fog wisps along the floor
function hollowFog(K, x1, x2, o = {}) {
  K.motes({ x1, x2, y1: (o.y ?? 460) - (o.h ?? 90), y2: (o.y ?? 460) + 10, z1: o.z1 ?? -500, z2: o.z2 ?? 120, n: o.n ?? Math.round((x2 - x1) / 30), kind: 'float', size: o.size ?? 120, col: o.col || '#8c86b8', opacity: o.op ?? 0.16, add: false });
}
function hollowDust(K, x1, x2, o = {}) { K.motes({ x1, x2, y1: o.y1 ?? 80, y2: o.y2 ?? 440, z1: o.z1 ?? -220, z2: o.z2 ?? 60, n: o.n ?? 50, kind: 'float', size: o.size ?? 6, col: o.col || '#ffe6b0', opacity: 0.7 }); }

// a candle (optionally with a real light) — y is the base
function hollowCandle(K, x, y, z, o = {}) {
  const h = o.h ?? 26;
  if (o.holder !== false) K.cyl(hollowBrass({ x, y, z, r: 7, rt: 4, h: 5 }));
  K.cyl({ x, y: y - (o.holder !== false ? 4 : 0), z, r: o.r ?? 4.5, h, col: '#f4ead2', rough: 0.6 });
  K.sphere({ x, y: y - h - 9, z, r: 3.5, sy: 1.6, col: '#ffdf8a', glow: 3, cast: false });
  K.glow({ x, y: y - h - 10, z: z + 2, r: o.glowR ?? 26, col: o.col || '#ffc070', opacity: 0.75, pulse: 9 });
  if (o.light) K.light({ x, y: y - h - 20, z: z + 30, col: o.lightCol || '#ffb860', int: o.int ?? 1.5, dist: o.dist ?? 380, flicker: true });
}
function hollowCandelabra(K, x, y, z, o = {}) {
  const s = o.s || 1;
  K.cyl(hollowBrass({ x, y, z, r: 14 * s, rt: 5 * s, h: 8 * s }));
  K.cyl(hollowBrass({ x, y: y - 8 * s, z, r: 3 * s, h: 50 * s }));
  K.box(hollowBrass({ x, y: y - 56 * s, z, w: 60 * s, h: 4 * s, d: 4 * s }));
  for (const k of [-1, 0, 1]) hollowCandle(K, x + k * 28 * s, y - (k ? 60 : 64) * s, z, { holder: true, h: 22 * s, light: o.light && k === 0, int: o.int, dist: o.dist });
}
// gothic pointed-arch outline (for windows and doors). x = centre, y = bottom
function hollowArchPts(x, y, w, h) { const pts = [[x - w / 2, y], [x - w / 2, y - h + w * 0.55]]; for (let i = 0; i <= 10; i++) { const a = i / 10; const ax = x - w / 2 + a * w; const ay = y - h + w * 0.55 - Math.sin(a * Math.PI) * w * 0.55 - (a > 0.42 && a < 0.58 ? (0.08 - Math.abs(a - 0.5)) * w * 0.9 : 0); pts.push([ax, ay]); } pts.push([x + w / 2, y - h + w * 0.55], [x + w / 2, y]); return pts; }
function hollowGothicWindow(K, x, y, z, w, h, o = {}) {
  K.extrude({ pts: hollowArchPts(x, y + 6, w + 16, h + 12), d: 10, z: z - 2, col: o.frame || HC.stoneD, tex: 'stone', tile: 60 });
  K.extrude({ pts: hollowArchPts(x, y, w, h), d: 6, z: z + 3, col: o.lit ? (o.glass || '#ffcf7a') : (o.glass || '#2e3a5e'), glow: o.lit ? (o.glow ?? 1.4) : (o.moon ? 0.5 : 0), emissive: o.lit ? undefined : (o.moon ? '#5a78c8' : undefined), rough: 0.25, cast: false });
  K.box({ x, y, w: 4, h: h - 4, d: 10, z: z + 4, col: o.frame || HC.iron, cast: false });
  for (const yy of [y - h * 0.35, y - h * 0.65]) K.box({ x, y: yy, w: w - 2, h: 3, d: 10, z: z + 4, col: o.frame || HC.iron, cast: false });
  K.box({ x, y: y + 8, w: w + 26, h: 8, d: 20, z: z + 6, col: HC.stone, tex: 'stone', tile: 40 });
}
// a crooked mansion. x = centre, y = ground, z = centre depth, s = scale
function hollowManor3d(K, o = {}) {
  const g = K.group({ x: o.x, y: o.y, z: o.z, s: o.s || 1 });
  K.into(g, () => {
    const wall = o.wall || '#4a4260', roof = HC.roof, lit = o.lit ?? 0.5;
    const W_ = (x, y, w, h, k) => hollowGothicWindow(K, x, y, 101, w, h, { lit: M3.hsh(k * 7.3 + (o.seed || 0)) < lit, glass: M3.hsh(k * 3.1) < 0.25 ? '#a8ff9a' : undefined });
    // main block, very slightly leaning
    const main = K.group({ x: 0, y: 0, z: 0, rz: 0.015 }); K.into(main, () => {
      K.box({ x: 0, y: 0, w: 520, h: 300, d: 200, col: wall, tex: 'brick', tile: 70 });
      K.box({ x: 0, y: 0, w: 532, h: 26, d: 212, col: HC.stoneD, tex: 'stone', tile: 60 });
      K.box({ x: 0, y: -150, w: 530, h: 12, d: 210, col: HC.stone });
      K.roof({ x: 0, y: -300, w: 520, h: 190, d: 200, col: roof, tex: 'shingle', tile: 50, over: 20 });
      for (let i = 0; i < 4; i++) { W_(-195 + i * 130, -170, 54, 100, i); W_(-195 + i * 130, -36, 54, 96, i + 9); }
      K.extrude({ pts: hollowArchPts(0, 0, 96, 150), d: 12, z: 104, col: HC.woodD, tex: 'planks', tile: 40 });
      K.box({ x: 0, y: 0, w: 150, h: 10, d: 40, z: 110, col: HC.stone });
      // dormers and chimneys
      for (const dx of [-140, 140]) { K.box({ x: dx, y: -330, w: 60, h: 60, d: 60, z: 40, col: wall, tex: 'brick', tile: 50 }); K.roof({ x: dx, y: -390, w: 60, h: 40, d: 60, z: 40, col: roof, over: 8 }); hollowGothicWindow(K, dx, -336, 72, 30, 44, { lit: dx > 0 }); }
      for (const [cx, ch, rz] of [[-210, 150, 0.06], [70, 120, -0.05], [220, 170, 0.1]]) { const c = K.box({ x: cx, y: -360, w: 34, h: ch, d: 34, z: -40, col: '#5a3a3a', tex: 'brick', tile: 40 }); c.rotation.z = rz; }
    });
    // left wing, leaning the other way
    const wing = K.group({ x: -380, y: 0, z: -20, rz: -0.03 }); K.into(wing, () => {
      K.box({ x: 0, y: 0, w: 260, h: 220, d: 170, col: shade(wall, 0.08), tex: 'brick', tile: 70 });
      K.roof({ x: 0, y: -220, w: 260, h: 140, d: 170, col: roof, tex: 'shingle', tile: 50, over: 16 });
      for (let i = 0; i < 2; i++) hollowGothicWindow(K, -60 + i * 120, -60, 87, 50, 90, { lit: i === 1 && lit > 0.2 });
    });
    // the bell tower
    const tw = K.group({ x: 330, y: 0, z: 10, rz: 0.04 }); K.into(tw, () => {
      K.box({ x: 0, y: 0, w: 120, h: 560, d: 120, col: shade(wall, -0.05), tex: 'stone', tile: 60 });
      for (const yy of [-200, -380]) K.box({ x: 0, y: yy, w: 132, h: 12, d: 132, col: HC.stone });
      hollowGothicWindow(K, 0, -250, 62, 40, 80, { lit: false });
      // belfry: open arches, the bell inside
      K.box({ x: 0, y: -560, w: 140, h: 16, d: 140, col: HC.stone });
      for (const k of [-1, 1]) K.box({ x: k * 56, y: -576, w: 22, h: 110, d: 130, col: HC.stoneD, tex: 'stone', tile: 50 });
      K.box({ x: 0, y: -686, w: 140, h: 16, d: 140, col: HC.stone });
      K.lathe({ x: 0, y: -600, z: 0, pts: [[0, 0], [12, -2], [14, -16], [26, -40], [28, -48], [0, -48]].map(([r, y]) => [r, -y - 48]), col: '#8a6a3a', metal: 0.7, rough: 0.35 });
      K.cone({ x: 0, y: -700, z: 0, r: 98, h: 230, seg: 4, col: roof, ry: Math.PI / 4, flat: true });
      K.cyl({ x: 0, y: -930, z: 0, r: 2, h: 60, col: HC.iron, metal: 0.6 });
      const vane = K.extrude({ pts: [[0, 0], [30, -4], [26, 4], [34, 10], [0, 4]], d: 2, col: HC.iron, metal: 0.6 }); vane.position.set(0, 980, 0);
    });
    if (o.phantom) {
      const ph = K.group({ x: 330, y: -620, z: 90, dynamic: true, when: o.phantom });
      K.into(ph, () => { K.picture({ x: 0, y: 0, z: 0, w: 70, h: 90, key: 'hollow_phantom_small', basic: true, draw: hollowPhantomDraw, fog: false }).material.blending = THREE.AdditiveBlending; K.glow({ x: 0, y: 0, z: 4, r: 110, col: '#b8ffb0', opacity: 0.8, pulse: 7 }); });
      K.anim((t) => { ph.position.x = 330 + Math.sin(t * 2.3) * 14; ph.scale.setScalar(1 + Math.sin(t * 9) * 0.04); });
    }
  });
  return g;
}
// the phantom picture (also used as the lantern-slide image)
function hollowPhantomDraw(c, w, h) {
  c.clearRect(0, 0, w, h);
  const g = c.createRadialGradient(w / 2, h * 0.38, 2, w / 2, h * 0.45, w * 0.6); g.addColorStop(0, 'rgba(230,255,230,.95)'); g.addColorStop(0.55, 'rgba(160,255,190,.55)'); g.addColorStop(1, 'rgba(120,220,160,0)');
  c.fillStyle = g; c.beginPath(); c.moveTo(w * 0.18, h * 0.96); c.quadraticCurveTo(w * 0.1, h * 0.4, w * 0.5, h * 0.08); c.quadraticCurveTo(w * 0.9, h * 0.4, w * 0.82, h * 0.96);
  for (let i = 0; i < 5; i++) c.quadraticCurveTo(w * (0.74 - i * 0.14), h * (i % 2 ? 0.98 : 0.82), w * (0.68 - i * 0.14), h * 0.94);
  c.closePath(); c.fill();
  c.fillStyle = 'rgba(20,40,30,.85)'; c.beginPath(); c.ellipse(w * 0.41, h * 0.34, w * 0.06, h * 0.07, 0.2, 0, TAU); c.fill(); c.beginPath(); c.ellipse(w * 0.59, h * 0.34, w * 0.06, h * 0.07, -0.2, 0, TAU); c.fill();
  c.beginPath(); c.ellipse(w * 0.5, h * 0.5, w * 0.07, h * 0.08, 0, 0, TAU); c.fill();
  c.strokeStyle = 'rgba(200,255,210,.6)'; c.lineWidth = w * 0.03; c.beginPath(); c.moveTo(w * 0.2, h * 0.5); c.quadraticCurveTo(w * 0.02, h * 0.42, w * 0.06, h * 0.25); c.moveTo(w * 0.8, h * 0.5); c.quadraticCurveTo(w * 0.98, h * 0.42, w * 0.94, h * 0.25); c.stroke();
}
// translucent shimmering barrier for every wall with ghost: true
function hollowGhostWalls3d(K, sc) {
  for (const wl of sc.walls || []) {
    if (!wl.ghost || wl.noFx) continue;
    const top = Math.max(wl.top, (sc.h || 540) - 1100), bot = Math.min(wl.bot ?? 470, (sc.h || 540) + 10), h = bot - top, x = (wl.x1 + wl.x2) / 2, w = Math.max(14, wl.x2 - wl.x1);
    const g = K.group({ x, y: bot, z: 0, dynamic: true, when: wl.cond });
    K.into(g, () => {
      const m1 = hollowGhostMat('#7fdcff', 0.22, 1.0);
      K.box({ x: 0, y: 0, w, h, d: wl.d3 || 150, mat: m1, cast: false, recv: false });
      const runes = K.picture({ x: 0, y: -h / 2, z: (wl.d3 || 150) / 2 + 2, w: w + 30, h, key: 'hollow_runes' + Math.round(h), basic: true, fog: false, draw(c, ww, hh) { c.clearRect(0, 0, ww, hh); for (let i = 0; i < hh / 26; i++) { const y = i * 26 + 10; c.strokeStyle = `rgba(190,250,255,${0.35 + M3.hsh(i) * 0.4})`; c.lineWidth = 2; c.beginPath(); c.moveTo(ww * 0.25, y); c.bezierCurveTo(ww * 0.5, y - 10, ww * 0.4, y + 14, ww * 0.75, y + 4); c.stroke(); } const gg = c.createLinearGradient(0, 0, ww, 0); gg.addColorStop(0, 'rgba(160,240,255,0)'); gg.addColorStop(0.5, 'rgba(200,250,255,.35)'); gg.addColorStop(1, 'rgba(160,240,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, ww, hh); } });
      runes.material.blending = THREE.AdditiveBlending; runes.material.depthWrite = false;
      K.motes({ x1: -w / 2 - 10, x2: w / 2 + 10, y1: -h, y2: 0, z1: -50, z2: 80, n: Math.max(10, Math.round(h / 14)), kind: 'rise', size: 7, col: '#bff6ff', opacity: 0.9 });
      K.glow({ x: 0, y: -Math.min(h, 300) / 2, z: 60, r: 90, col: '#7fdcff', opacity: 0.3, pulse: 2 });
      K.anim((t) => { const gh = hollowGhosting(); runes.material.opacity = (gh ? 1 : 0.55) * (0.75 + Math.sin(t * 3 + x) * 0.25); runes.position.y = h / 2 + Math.sin(t * 1.3) * 6; m1.opacity = gh ? 0.1 : 0.22 + Math.sin(t * 2) * 0.05; });
    });
  }
}
// glowing handwriting only a ghost can see
function hollowInk3d(K, x, y, z, text, o = {}) {
  const w = o.w || 200, h = o.h || 70;
  const p = K.picture({ x, y, z, w, h, key: 'hollow_ink|' + text, basic: true, fog: false, when: hollowGhosting, draw(c, ww, hh) {
    c.clearRect(0, 0, ww, hh); c.font = `italic 700 ${o.size || 15}px Georgia, serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(180,250,255,.95)'; c.shadowColor = '#7fdcff'; c.shadowBlur = 8;
    const words = text.split(' '), lines = []; let cur = ''; for (const wd of words) { if (c.measureText(cur + ' ' + wd).width > ww * 0.92 && cur) { lines.push(cur); cur = wd; } else cur = cur ? cur + ' ' + wd : wd; } lines.push(cur);
    lines.forEach((l, i) => c.fillText(l, ww / 2, hh / 2 + (i - (lines.length - 1) / 2) * (o.size || 15) * 1.25));
  } });
  p.material.blending = THREE.AdditiveBlending; p.material.depthWrite = false;
  return p;
}
// an interior shell: back wall with wallpaper, wainscot, cornice, beams, side frames
function hollowRoom3d(K, o) {
  const x1 = o.x1 ?? 0, x2 = o.x2, top = o.top ?? 40, fy = o.fy ?? 460, zb = o.z ?? -250, w = x2 - x1, cx = (x1 + x2) / 2;
  K.box({ x: cx, y: fy + 4, w: w + 400, h: fy - top + 140, d: 30, z: zb, col: o.wall || HC.paper, tex: o.tex || 'wallpaper', tile: o.tile || 110, rough: 0.9 });
  K.box({ x: cx, y: fy, w: w + 400, h: o.wainH ?? 120, d: 14, z: zb + 20, col: o.wain || HC.wain, tex: 'planks', tile: 90, rough: 0.55 });
  for (let x = x1 - 160; x < x2 + 160; x += 110) K.box({ x: x + 55, y: fy - 16, w: 86, h: (o.wainH ?? 120) - 34, d: 5, z: zb + 29, col: shade(o.wain || HC.wain, 0.12), r: 2, rough: 0.5 });
  K.box({ x: cx, y: fy - (o.wainH ?? 120), w: w + 400, h: 10, d: 24, z: zb + 24, col: o.trim || HC.trim, metal: 0.15, rough: 0.8 });
  K.box({ x: cx, y: top + 22, w: w + 400, h: 26, d: 40, z: zb + 26, col: o.cornice || shade(o.wall || HC.paper, -0.3) });
  K.box({ x: cx, y: top + 2, w: w + 400, h: 10, d: 48, z: zb + 30, col: o.trim || HC.trim, metal: 0.15, rough: 0.8 });
  if (o.beams !== false) {
    K.box({ x: cx, y: top - 4, w: w + 400, h: 70, d: 520, z: zb + 200, col: '#20182a', rough: 1, cast: false });
    for (let x = x1 - 100; x < x2 + 140; x += o.beamGap || 260) K.box({ x, y: top + 4, w: 26, h: 34, d: 460, z: zb + 210, col: HC.woodD, tex: 'planks', tile: 80 });
  }
  if (o.rug) K.box({ x: (o.rug[0] + o.rug[1]) / 2, y: fy + 0.5, w: o.rug[1] - o.rug[0], h: 2.5, d: o.rugD || 200, z: o.rugZ ?? -60, col: o.rug[2] || '#6a2a4a', tex: 'carpet', tile: 120, rough: 1, cast: false });
  for (const px of o.pillars || []) { K.box({ x: px, y: fy, w: 44, h: fy - top, d: 44, z: zb + 40, col: o.pillar || HC.woodD, tex: 'planks', tile: 60 }); K.box({ x: px, y: top + 40, w: 58, h: 18, d: 58, z: zb + 40, col: o.trim || HC.trim, metal: 0.4 }); }
}
// an arched interior door (visual) at a door actor
function hollowDoor3d(K, x, y, z, o = {}) {
  const w = o.w || 84, h = o.h || 150;
  K.extrude({ pts: hollowArchPts(x, y, w + 26, h + 16), d: 16, z: z - 2, col: o.frame || HC.woodD, tex: 'planks', tile: 50 });
  K.extrude({ pts: hollowArchPts(x, y, w, h), d: 10, z: z + 6, col: o.col || HC.wood, tex: 'planks', tile: 40, rough: 0.6 });
  K.sphere(hollowBrass({ x: x + w * 0.3, y: y - h * 0.45, z: z + 14, r: 5 }));
  for (const yy of [y - h * 0.25, y - h * 0.7]) K.box({ x, y: yy, w: w - 6, h: 6, d: 4, z: z + 12, col: HC.iron, metal: 0.6, rough: 0.4, cast: false });
  if (o.label) hollowLabel3d(K, x, y - h - 18 + (o.labelDy || 0), z + 10, o.label);
  if (o.lamp) hollowCandle(K, x + w / 2 + 26, y - h * 0.62, z + 16, { light: o.lamp === 'light', dist: 300 });
}
// the name board over a door. It carries a little light of its own, so it still reads in a dark corner of a room
function hollowLabel3d(K, x, y, z, text) {
  const w = Math.max(90, text.length * 11), h = 24;
  K.box({ x, y, w, h, d: 8, z, col: '#3a2a20', tex: 'planks', tile: 90, r: 3 });
  K.picture({ x, y: y - h / 2, z: z + 4.6, w: w - 8, h: h - 6, key: 'hollow_label|' + text, glow: 0.6, draw(c, ww, hh) { c.fillStyle = '#2c1e18'; c.fillRect(0, 0, ww, hh); c.font = '800 14px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#ffd9a0'; c.fillText(text, ww / 2, hh / 2 + 1); } });
}
// a painted portrait with 3D pupils that follow the player (or stare at a fixed point)
function hollowPortrait3d(K, x, y, z, o) {
  const w = o.w || 110, h = o.h || 140;
  K.box(hollowBrass({ x, y: y + h / 2 + 12, w: w + 24, h: h + 24, d: 10, z, r: 3 }));
  K.picture({ x, y, z: z + 5.5, w, h, key: 'hollow_portrait|' + o.key, draw: (c, ww, hh) => hollowPaintPortrait(c, ww, hh, o) });
  if (o.label) K.box({ x, y: y + h / 2 + 30, w: 60, h: 12, d: 3, z: z + 6, col: '#e0b04e', metal: 0.7, rough: 0.3 });
  const eg = K.group({ x, y: y - h * 0.17, z: z + 6, dynamic: true }), pups = [];
  K.into(eg, () => { for (const k of [-1, 1]) pups.push(K.sphere({ x: k * w * 0.1, y: 0, z: 0.5, r: w * 0.028, sz: 0.4, col: '#1a1420', rough: 0.3, cast: false })); });
  K.anim(() => {
    let dx, dy; if (o.stare) { dx = o.stare[0]; dy = o.stare[1]; } else { dx = clamp((P.x - x) / 400, -1, 1); dy = clamp((P.y - 60 - y) / 400, -1, 1); }
    pups.forEach((p, i) => { p.position.x = (i ? 1 : -1) * w * 0.1 + dx * w * 0.022; p.position.y = -dy * h * 0.012; });
  });
}
function hollowPaintPortrait(c, w, h, o) {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, o.bg || '#3a2a3a'); g.addColorStop(1, shade(o.bg || '#3a2a3a', -0.4)); c.fillStyle = g; c.fillRect(0, 0, w, h);
  const cx = w / 2, hy = h * 0.34;
  c.fillStyle = o.coat || '#2a3a5a'; c.beginPath(); c.moveTo(w * 0.1, h); c.quadraticCurveTo(w * 0.14, h * 0.58, cx, h * 0.55); c.quadraticCurveTo(w * 0.86, h * 0.58, w * 0.9, h); c.fill();
  if (o.collar) { c.fillStyle = o.collar; c.beginPath(); c.moveTo(cx - w * 0.14, h * 0.56); c.lineTo(cx, h * 0.7); c.lineTo(cx + w * 0.14, h * 0.56); c.fill(); }
  c.fillStyle = o.skin || '#e7c4a0'; c.beginPath(); c.ellipse(cx, hy, w * 0.22, h * 0.19, 0, 0, TAU); c.fill();
  c.fillStyle = o.hair || '#2a1a14';
  if (o.style === 'bun') { c.beginPath(); c.ellipse(cx, hy - h * 0.2, w * 0.12, h * 0.08, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(cx, hy - h * 0.09, w * 0.23, h * 0.11, 0, Math.PI, TAU); c.fill(); }
  else if (o.style === 'wig') { for (const k of [-1, 1]) { c.beginPath(); c.ellipse(cx + k * w * 0.2, hy, w * 0.08, h * 0.14, 0, 0, TAU); c.fill(); } c.beginPath(); c.ellipse(cx, hy - h * 0.12, w * 0.23, h * 0.1, 0, Math.PI, TAU); c.fill(); }
  else if (o.style === 'bald') { c.beginPath(); c.ellipse(cx, hy + h * 0.02, w * 0.25, h * 0.1, 0, 0.2, Math.PI - 0.2); c.fill(); }
  else { c.beginPath(); c.ellipse(cx, hy - h * 0.08, w * 0.24, h * 0.14, 0, Math.PI, TAU); c.fill(); }
  // eye whites (pupils are 3D)
  c.fillStyle = '#f6f2e6'; for (const k of [-1, 1]) { c.beginPath(); c.ellipse(cx + k * w * 0.1, hy - h * 0.01, w * 0.055, h * 0.035, 0, 0, TAU); c.fill(); }
  c.strokeStyle = 'rgba(40,20,20,.7)'; c.lineWidth = 1.5; c.beginPath(); c.arc(cx, hy + h * 0.07, w * 0.06, 0.2, Math.PI - 0.2); c.stroke();
  if (o.mustache) { c.fillStyle = o.mustache; c.beginPath(); c.ellipse(cx - w * 0.05, hy + h * 0.06, w * 0.06, h * 0.02, 0.3, 0, TAU); c.ellipse(cx + w * 0.05, hy + h * 0.06, w * 0.06, h * 0.02, -0.3, 0, TAU); c.fill(); }
  if (o.specs) { c.strokeStyle = '#c9a24a'; c.lineWidth = 1.5; for (const k of [-1, 1]) { c.beginPath(); c.arc(cx + k * w * 0.1, hy - h * 0.01, w * 0.065, 0, TAU); c.stroke(); } }
  if (o.extra) o.extra(c, w, h);
  c.fillStyle = 'rgba(255,240,200,.08)'; for (let i = 0; i < 40; i++) c.fillRect(M3.hsh(i * 3.3) * w, M3.hsh(i * 5.1) * h, 2, 2);
  if (o.name) { c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, h - 16, w, 16); c.font = '700 9px Georgia, serif'; c.fillStyle = '#ffe9b0'; c.textAlign = 'center'; c.fillText(o.name, cx, h - 5); }
}
// shelves of books (static, baked)
const HOLLOW_BOOKCOLS = ['#7a2a3a', '#2a4a6a', '#3a5a3a', '#6a4a2a', '#4a2a5a', '#8a6a3a', '#2a2a3a'];
function hollowBookcase3d(K, x, y, z, w, h, o = {}) {
  K.box({ x, y, w, h, d: 60, z, col: HC.woodD, tex: 'planks', tile: 60 });
  K.box({ x, y: y - h + 4, w: w + 16, h: 16, d: 70, z: z + 4, col: shade(HC.woodD, 0.15) });
  const n = Math.max(3, Math.floor(h / 70));
  for (let s = 0; s < n; s++) {
    const sy = y - 10 - s * (h - 20) / n;
    K.box({ x, y: sy, w: w - 12, h: 6, d: 54, z: z + 4, col: HC.wood, tex: 'planks', tile: 60 });
    let bx = x - w / 2 + 12;
    for (let i = 0; bx < x + w / 2 - 18; i++) {
      const k = M3.hsh(s * 31 + i * 7 + x), bw = 8 + k * 9, bh = (h - 20) / n - 14 - M3.hsh(i + s + x) * 18;
      if (M3.hsh(i * 13 + s + x) < 0.08) { bx += 12; continue; }
      const b = K.box({ x: bx + bw / 2, y: sy - 6, w: bw, h: bh, d: 38, z: z + 8, col: HOLLOW_BOOKCOLS[Math.floor(k * 7) % 7], rough: 0.75 });
      if (M3.hsh(i * 3 + s * 9 + x) < 0.12) b.rotation.z = 0.18;
      bx += bw + 1.5;
    }
  }
}
function hollowArmor3d(K, x, y, z) {
  const m = { col: '#b8c0d0', metal: 0.85, rough: 0.3 };
  K.box({ x, y, w: 70, h: 18, d: 50, z, col: HC.woodD });
  for (const k of [-1, 1]) K.cyl({ ...m, x: x + k * 11, y: y - 18, z, r: 8, h: 60 });
  K.sphere({ ...m, x, y: y - 100, z, r: 26, sy: 1.2, sz: 0.8 });
  K.sphere({ ...m, x, y: y - 146, z, r: 17 });
  K.box({ x, y: y - 140, w: 22, h: 4, d: 4, z: z + 16, col: '#1a1420' });
  K.cone({ ...m, x, y: y - 162, z, r: 6, h: 14 });
  for (const k of [-1, 1]) K.cyl({ ...m, x: x + k * 30, y: y - 74, z, r: 6, h: 54 });
  K.cyl({ x: x + 36, y: y - 10, z: z + 6, r: 2.5, h: 190, col: '#6a4a3a' });
  K.cone({ ...m, x: x + 36, y: y - 200, z: z + 6, r: 7, h: 22 });
}
function hollowClock3d(K, x, y, z) {
  K.box({ x, y, w: 64, h: 230, d: 40, z, col: HC.woodD, tex: 'planks', tile: 50, r: 4 });
  K.box({ x, y: y - 230, w: 76, h: 40, d: 46, z, col: HC.wood, r: 6 });
  K.cyl(hollowBrass({ x, y: y - 196, z: z + 22, r: 25, h: 4, rx: Math.PI / 2 }));
  K.picture({ x, y: y - 198, z: z + 24.5, w: 46, h: 46, alpha: true, res: 4, key: 'hollow_clockface', draw(c, w, h) {
    c.clearRect(0, 0, w, h); c.translate(w / 2, h / 2); c.fillStyle = '#f4ead2'; c.beginPath(); c.arc(0, 0, 21.5, 0, TAU); c.fill(); c.strokeStyle = '#3a2820'; c.lineWidth = 1; c.beginPath(); c.arc(0, 0, 20.5, 0, TAU); c.stroke();
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, big = i % 3 === 0; c.lineWidth = big ? 1.6 : 0.9; c.beginPath(); c.moveTo(Math.sin(a) * (big ? 15.5 : 17), -Math.cos(a) * (big ? 15.5 : 17)); c.lineTo(Math.sin(a) * 19.5, -Math.cos(a) * 19.5); c.stroke(); }
    c.fillStyle = '#3a2820'; c.font = '700 6.5px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; [['XII', 0, -11.5], ['III', 11.5, 0.3], ['VI', 0, 12], ['IX', -11.5, 0.3]].forEach(([t, tx, ty]) => c.fillText(t, tx, ty)); c.setTransform(1, 0, 0, 1, 0, 0);
  } });
  K.box({ x, y: y - 40, w: 36, h: 110, d: 2, z: z + 21, col: '#1a1420', cast: false });
  const pend = K.group({ x, y: y - 150, z: z + 22, dynamic: true });
  K.into(pend, () => { K.box(hollowBrass({ x: 0, y: 80, w: 2, h: 80, d: 2 })); K.cyl(hollowBrass({ x: 0, y: 92, r: 9, h: 3, rx: Math.PI / 2 })); });
  K.anim((t) => { pend.rotation.z = Math.sin(t * 2.4) * 0.22; });
  const hand = K.group({ x, y: y - 198, z: z + 25.4, dynamic: true }); K.into(hand, () => { K.box({ x: 0, y: 2, w: 2, h: 17, d: 1, col: '#1a1420', cast: false }); });
  const hour = K.group({ x, y: y - 198, z: z + 25.2, dynamic: true }); K.into(hour, () => { K.box({ x: 0, y: 1.5, w: 3, h: 11, d: 1, col: '#1a1420', cast: false }); K.cyl({ x: 0, y: 1.6, r: 2.2, h: 1.6, col: HC.brass, metal: 0.7, rx: Math.PI / 2, cast: false }); });
  K.anim((t) => { hand.rotation.z = -t * 0.3; hour.rotation.z = -1.9 - t * 0.025; });
}
function hollowChandelier3d(K, x, y, z, o = {}) {
  const g = K.group({ x, y, z, dynamic: true });
  K.into(g, () => {
    K.cyl(hollowBrass({ x: 0, y: 0, r: 2, h: 120 }));
    K.torus(hollowBrass({ x: 0, y: 4, r: 54, t: 3.5, rx: Math.PI / 2 }));
    K.sphere(hollowBrass({ x: 0, y: 10, r: 12 }));
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; hollowCandle(K, Math.cos(a) * 54, 0, Math.sin(a) * 54, { holder: false, h: 18, glowR: 22 }); }
  });
  if (o.light !== false) K.light({ x, y: y + 20, z: z + 60, col: '#ffc070', int: o.int ?? 1.6, dist: o.dist ?? 600, flicker: true });
  K.anim((t) => { g.rotation.z = Math.sin(t * 0.7) * 0.03; g.rotation.y = t * 0.1; });
  return g;
}
function hollowCobweb3d(K, x, y, z, s = 1, flip = false) {
  const p = K.picture({ x, y, z, w: 90 * s, h: 90 * s, alpha: true, key: 'hollow_web', draw(c, w, h) { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(230,230,255,.55)'; c.lineWidth = 1.2; for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI / 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * w, Math.sin(a) * h); c.stroke(); } for (let r = 14; r < w; r += 14) { c.beginPath(); for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI / 2; const rr2 = r * (1 - (i % 2) * 0.08); (i ? c.lineTo : c.moveTo).call(c, Math.cos(a) * rr2, Math.sin(a) * rr2); } c.stroke(); } } });
  p.material.side = THREE.DoubleSide; if (flip) p.scale.x = -1;
  return p;
}
function hollowDeadTree3d(K, x, y, z, s = 1, seed = 0) {
  const g = K.group({ x, y, z, s });
  K.into(g, () => {
    K.cyl({ x: 0, y: 0, rt: 9, rb: 18, h: 150, col: '#2e2630', tex: 'bark' });
    const br = (bx, by, len, a, r, d) => { const m = K.cyl({ x: 0, y: 0, rt: r * 0.5, rb: r, h: len, col: '#2e2630', tex: 'bark' }); m.position.set(bx + Math.sin(a) * len / 2, -(by - Math.cos(a) * len / 2), 0); m.rotation.z = -a; if (d > 0) { const ex = bx + Math.sin(a) * len, ey = by - Math.cos(a) * len; br(ex, ey, len * 0.62, a + 0.5 + M3.hsh(seed + d) * 0.3, r * 0.6, d - 1); br(ex, ey, len * 0.55, a - 0.55 - M3.hsh(seed + d * 3) * 0.3, r * 0.6, d - 1); } };
    br(0, -140, 70, -0.4, 8, 2); br(0, -150, 80, 0.5, 8, 2); br(0, -110, 60, 1.1, 6, 1);
  });
  return g;
}
function hollowGrave3d(K, x, y, z, o = {}) {
  const t = o.t || 0, s = o.s || 1;
  const g = K.group({ x, y, z, s, rz: (M3.hsh(x) - 0.5) * 0.16 });
  K.into(g, () => {
    if (t === 0) { K.box({ x: 0, y: 0, w: 46, h: 60, d: 14, col: '#6c6880', tex: 'stone', tile: 40, r: 4 }); K.cyl({ x: 0, y: -60, r: 23, h: 14, col: '#6c6880', rx: Math.PI / 2, seg: 16 }); }
    else if (t === 1) { K.box({ x: 0, y: 0, w: 12, h: 80, d: 12, col: '#77728a', tex: 'stone', tile: 40 }); K.box({ x: 0, y: -54, w: 46, h: 12, d: 12, col: '#77728a', tex: 'stone', tile: 40 }); }
    else { K.box({ x: 0, y: 0, w: 60, h: 34, d: 30, col: '#5e5a72', tex: 'stone', tile: 40, r: 3 }); K.cone({ x: 0, y: -34, r: 14, h: 40, seg: 4, col: '#5e5a72' }); }
    K.box({ x: 0, y: 2, w: 66, h: 6, d: 30, col: '#3a4a3a', rough: 1 });
  });
}
function hollowIronFence3d(K, x1, x2, y, z, h = 90) {
  for (let x = x1; x <= x2; x += 22) { K.cyl({ x, y, z, r: 2.2, h, col: HC.iron, metal: 0.6, rough: 0.5 }); K.cone({ x, y: y - h, z, r: 4.5, h: 12, col: HC.iron, metal: 0.6, seg: 4 }); }
  for (const yy of [y - 14, y - h + 14]) K.box({ x: (x1 + x2) / 2, y: yy, w: x2 - x1, h: 4, d: 4, z, col: HC.iron, metal: 0.6, rough: 0.5 });
}
function hollowGargoyle3d(K, x, y, z, flip = 1) {
  const g = K.group({ x, y, z });
  K.into(g, () => {
    const m = { col: '#6a6680', rough: 0.95, flat: true };
    K.box({ x: 0, y: 0, w: 60, h: 90, d: 60, col: HC.stone, tex: 'stone', tile: 40 });
    K.sphere({ ...m, x: 0, y: -112, r: 24, sy: 1.1, ico: 1 });
    K.sphere({ ...m, x: 6 * flip, y: -146, r: 16, ico: 1 });
    for (const k of [-1, 1]) K.cone({ ...m, x: 6 * flip + k * 9, y: -158, r: 4, h: 14 });
    for (const k of [-1, 1]) { const wg = K.extrude({ pts: [[0, 0], [-20 * flip, -40], [-34 * flip, -10], [-22 * flip, 6]], d: 4, col: '#5a5670', flat: true }); wg.position.set(-10 * flip, 110, k * 18); }
    K.sphere({ x: 16 * flip, y: -150, z: 8, r: 3, col: '#a8ff9a', glow: 2, cast: false });
  });
}
function hollowHedge3d(K, x1, x2, y, z, h = 170, d = 110) {
  K.box({ x: (x1 + x2) / 2, y, w: x2 - x1, h, d, z, col: HC.hedge, tex: 'leaves', tile: 70, r: 14, rough: 1 });
  for (let x = x1 + 30; x < x2 - 20; x += 60) K.sphere({ x, y: y - h + 4, z: z + (M3.hsh(x) - 0.5) * 30, r: 30 + M3.hsh(x * 3) * 10, sy: 0.5, col: M3.hsh(x) < 0.5 ? HC.hedge : HC.hedgeL, ico: 1, tex: 'leaves', rough: 1 });
}
function hollowVanExt3d(K, x, y, z) {
  const g = K.group({ x, y, z });
  K.into(g, () => {
    K.box({ x: 0, y: -34, w: 320, h: 150, d: 150, col: '#3a2f5a', r: 26, rough: 0.4, metal: 0.25 });
    K.box({ x: 120, y: -34, w: 90, h: 100, d: 152, col: '#4a3a6a', r: 20, rough: 0.4, metal: 0.25 });
    K.box({ x: 150, y: -110, w: 50, h: 40, d: 140, col: '#9fd8e8', rough: 0.1, metal: 0.3, glow: 0.4, emissive: '#3a6a8a' });
    for (const wx of [-100, 100]) { const w_ = K.cyl({ x: wx, y: -10, z: 70, r: 26, h: 18, col: '#1a1420', rx: Math.PI / 2 }); void w_; K.cyl({ x: wx, y: -10, z: 80, r: 12, h: 4, col: '#c0c8d8', metal: 0.8, rx: Math.PI / 2 }); }
    K.picture({ x: -40, y: -110, z: 76, w: 210, h: 70, key: 'hollow_vanlogo', draw(c, w, h) { c.fillStyle = '#2a1f44'; c.fillRect(0, 0, w, h); c.font = '800 26px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 5; c.strokeStyle = '#1a1028'; c.strokeText('SPOOK SQUAD', w / 2, h * 0.38); c.fillStyle = '#9be36a'; c.fillText('SPOOK SQUAD', w / 2, h * 0.38); c.font = '800 13px Nunito, sans-serif'; c.fillStyle = '#ffd25a'; c.fillText('★ LIVE with DASH DAZZLEBY ★', w / 2, h * 0.78); }, glow: 0.5 });
    K.cyl({ x: -60, y: -110, z: 0, r: 3, h: 30, col: '#c0c8d8', metal: 0.7 });
    const dish = K.sphere({ x: -60, y: -150, z: 0, r: 26, sy: 0.35, col: '#dfe6f4', metal: 0.6, rough: 0.3 }); dish.rotation.z = 0.5;
    for (let i = 0; i < 5; i++) K.extrude({ pts: Array.from({ length: 10 }, (_, k) => { const a = k / 10 * TAU - Math.PI / 2, r = k % 2 ? 4 : 10; return [-140 + i * 22 + Math.cos(a) * r, -50 + Math.sin(a) * r]; }), d: 2, z: 76, col: '#ffd25a', glow: 0.8 });
    K.box({ x: 158, y: -60, w: 8, h: 16, d: 20, z: 60, col: '#ffe9a0', glow: 2.5, cast: false });
  });
  return g;
}
// A ghost printed on the crew’s borrowed theatre gear.
function hollowEmblemDraw(c, w, h) {
  c.save(); c.scale(w / 64, h / 64); hollowGhostIcon(c, 1, '#d0a650'); c.restore();
}
function hollowEmblem3d(K, x, y, z, s = 30) { const p = K.picture({ x, y, z, w: s, h: s, alpha: true, key: 'hollow_emblem', draw: hollowEmblemDraw }); return p; }
// the magic lantern projector. x,y = bottom centre, facing +x
function hollowLantern3d(K, x, y, z) {
  const g = K.group({ x, y, z, dynamic: true });
  K.into(g, () => {
    K.box({ x: 0, y: 0, w: 56, h: 50, d: 44, col: '#3a2a3a', metal: 0.5, rough: 0.4, r: 4 });
    K.cyl(hollowBrass({ x: -6, y: -50, r: 9, h: 34 }));
    K.cone(hollowBrass({ x: -6, y: -84, r: 13, h: 10 }));
    const lens = K.cyl(hollowBrass({ x: 0, y: 0, r: 12, h: 34 })); lens.rotation.z = Math.PI / 2; lens.position.set(42, 25, 0);
    K.cyl({ x: 0, y: 0, r: 10, h: 2, col: '#e8fff0', glow: 3, rz: Math.PI / 2, cast: false }).position.set(60, 25, 0);
    K.box({ x: 26, y: -6, w: 4, h: 40, d: 36, col: '#bfe8f4', glow: 0.8, cast: false });
    for (const k of [-1, 1]) K.cyl({ x: k * 20, y: 0, z: 18, r: 3, h: 4, col: '#e0b04e', metal: 0.7 });
    hollowEmblem3d(K, -10, -26, 23, 18);
  });
  return g;
}
// the fog machine. x,y = bottom centre
function hollowFogMachine3d(K, x, y, z) {
  const g = K.group({ x, y, z, dynamic: true });
  K.into(g, () => {
    K.box({ x: 0, y: 0, w: 110, h: 70, d: 80, col: '#4a5268', metal: 0.5, rough: 0.4, r: 8 });
    K.cyl({ x: -20, y: -70, r: 22, h: 40, col: '#5a6274', metal: 0.5, rough: 0.4 });
    const n = K.cyl(hollowBrass({ x: 0, y: 0, r: 10, rt: 16, h: 30 })); n.rotation.z = -Math.PI / 2; n.position.set(70, 40, 0);
    for (const k of [-1, 1]) K.cyl({ x: k * 40, y: 4, z: 30, r: 9, h: 6, col: '#1a1420', rx: Math.PI / 2 });
    K.box({ x: 30, y: -30, w: 26, h: 16, d: 2, z: 41, col: '#9be36a', glow: 1.4, cast: false });
    hollowEmblem3d(K, -26, -36, 41, 26);
  });
  return g;
}
// a real ghost: Lady Elspeth (translucent gown, tall bun, little spectacles)
function hollowElspeth3d(K, a) {
  const body = hollowGhostMat('#bfeaff', 0.62, 0.75), pale = hollowGhostMat('#e8f8ff', 0.78, 0.9), dark = hollowGhostMat('#5a7ab0', 0.7, 0.4);
  const g = K.group({ x: 0, y: 0, dynamic: true });
  K.into(g, () => {
    K.lathe({ x: 0, y: -6, z: 0, pts: [[0, 0], [20, -4], [34, -24], [30, -60], [18, -92], [14, -104], [0, -106]], mat: body, cast: false, seg: 20 });
    for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; K.cone({ x: Math.cos(a) * 24, y: 12, z: Math.sin(a) * 24, r: 9, h: 22, mat: body, cast: false }).rotation.x = Math.PI; }
    K.sphere({ x: 0, y: -100, r: 18, sx: 1.4, sy: 0.6, mat: dark, cast: false });
    for (const k of [-1, 1]) { const arm = K.cyl({ x: k * 22, y: -64, r: 5, rt: 4, h: 40, mat: body, cast: false }); arm.rotation.z = k * 0.5; }
    K.sphere({ x: 0, y: -128, r: 22, mat: pale, cast: false });
    K.sphere({ x: 0, y: -146, r: 20, sy: 0.6, mat: pale, cast: false });
    K.sphere({ x: 0, y: -162, r: 12, mat: pale, cast: false });
    for (const k of [-1, 1]) { K.sphere({ x: k * 8, y: -130, z: 18, r: 3.2, col: '#2a3050', cast: false }); K.torus({ x: k * 8, y: -130, z: 19, r: 6, t: 1, col: '#e0d090', metal: 0.6, cast: false }); }
    K.torus({ x: 0, y: -120, z: 18, r: 5, t: 1.2, arc: Math.PI, col: '#5a6a9a', cast: false, rz: Math.PI });
    K.glow({ x: 0, y: -80, z: -6, r: 120, col: '#8fdcff', opacity: 0.45, pulse: 2 });
    K.motes({ x1: -30, x2: 30, y1: -150, y2: 10, z1: -20, z2: 20, n: 18, kind: 'rise', size: 6, col: '#cff4ff', opacity: 0.8 });
  });
  return (t) => { g.position.y = -14 - Math.sin(t * 1.8 + a.x) * 7; g.rotation.y = Math.sin(t * 0.7) * 0.25; };
}
function hollowElspeth2D(c, t) {
  c.save(); c.translate(0, -11 - Math.sin(t * 1.8) * 5);
  c.globalAlpha = 0.88;
  const edge = '#45608c', ice = '#e4fcff';
  c.beginPath(); c.moveTo(-31, -8); c.quadraticCurveTo(-20, -99, -8, -96);
  c.lineTo(8, -96); c.quadraticCurveTo(20, -99, 31, -8);
  for (let i = 0; i < 4; i++) c.quadraticCurveTo(23 - i * 15.5, 3 + Math.sin(t * 3 + i) * 2, 15.5 - i * 15.5, -8);
  c.closePath(); fs(c, vgrad(c, -92, 0, ['#77aad5', '#b9e9ff', '#dbf8ff']), 2, edge);
  for (const k of [-1, 1]) {
    ell(c, k * 15, -73, 8, 21); fs(c, '#a6dbff', 1.7, edge);
    circ(c, k * 14, -56, 5); fs(c, ice, 1.7, edge);
    ell(c, k * 7, -90, 8, 7); fs(c, ice, 1.7, edge);
  }
  star(c, 0, -80, 7, 3); fs(c, '#ffe28b', 1.5, edge);
  circ(c, -4, -144, 11); fs(c, ice, 2, edge);
  circ(c, 0, -119, 24); fs(c, ice, 2, edge);
  ell(c, 1, -113, 20, 17); fs(c, '#bfe0f4', 1.5, edge);
  for (const k of [-1, 1]) {
    circ(c, k * 9, -114, 8); fs(c, ice, 1.7, edge);
    ell(c, k * 9 + 2, -114, 2.5, 4); fs(c, '#343e65', 0);
    ell(c, k * 14, -106, 3.5, 2); fs(c, '#f19fb9', 0);
  }
  c.beginPath(); c.moveTo(-4, -105); c.quadraticCurveTo(0, -101, 4, -105); c.lineWidth = 1.8; c.strokeStyle = edge; c.stroke();
  c.restore();
}
// the Phantom Hound (Bramble in a costume — mind the zip)
function hollowHound3d(K, h) {
  const fur = M3.std('#9a98b8', { rough: 1, tex: 'fabric', glow: 0.18, emissive: '#5a5a80' }), furD = M3.std('#76749a', { rough: 1, tex: 'fabric', glow: 0.12, emissive: '#4a4a70' });
  const g = K.group({ x: 0, y: 0, dynamic: true }), legs = [];
  K.into(g, () => {
    K.sphere({ x: 0, y: -62, r: 40, sx: 1.5, sy: 0.85, mat: fur });
    for (let i = 0; i < 8; i++) K.sphere({ x: -44 + i * 12, y: -92 + Math.sin(i) * 4, z: (i % 2 ? 14 : -14), r: 16, mat: i % 2 ? fur : furD, ico: 1 });
    K.sphere({ x: 58, y: -88, r: 28, mat: fur });
    K.sphere({ x: 84, y: -80, r: 15, sx: 1.4, mat: furD });
    K.sphere({ x: 104, y: -84, r: 6, col: '#1a1420' });
    for (const k of [-1, 1]) { K.cone({ x: 52, y: -120, z: k * 14, r: 9, h: 22, mat: furD }); K.sphere({ x: 74, y: -98, z: k * 11, r: 5, col: '#b8ffb0', glow: 4, cast: false }); }
    K.glow({ x: 78, y: -98, z: 14, r: 40, col: '#9cff8a', opacity: 0.8, pulse: 6 });
    K.box({ x: 0, y: -100, w: 90, h: 3, d: 4, z: 0, col: '#d8d8e0', metal: 0.9, rough: 0.2 });
    K.sphere({ x: 46, y: -101, z: 0, r: 3.5, col: '#e0b04e', metal: 0.9 });
    const tail = K.cyl({ x: -64, y: -78, r: 7, rt: 3, h: 40, mat: fur }); tail.rotation.z = 1.0;
    for (const [lx, lz] of [[-36, -16], [-36, 16], [36, -16], [36, 16]]) { const lg = K.group({ x: lx, y: -40, z: lz }); K.into(lg, () => { K.cyl({ x: 0, y: 40, r: 8, h: 40, mat: furD }); K.sphere({ x: 4, y: 40, r: 10, sy: 0.6, mat: fur }); }); legs.push(lg); }
  });
  return (t, dt, hz) => { const run = hz && hz.run != null ? hz.run : 1; g.scale.x = hz && hz.dir < 0 ? -1 : 1; g.position.y = -Math.abs(Math.sin(t * 10)) * 6 * run; legs.forEach((l, i) => { l.rotation.z = Math.sin(t * 12 + (i % 2) * Math.PI) * 0.6 * run; }); };
}
function hollowHound2D(c) { ell(c, 0, -60, 60, 34); fs(c, '#6a6880'); circ(c, 58, -88, 26); fs(c, '#6a6880'); c.fillStyle = '#b8ffb0'; circ(c, 70, -94, 5); c.fill(); }
function hollowBell3d(K, x, y, z, o = {}) {
  const g = K.group({ x, y, z, dynamic: true });
  K.into(g, () => {
    K.lathe({ x: 0, y: 0, z: 0, pts: [[0, -150], [22, -148], [30, -132], [40, -96], [54, -40], [76, -6], [80, 0], [70, 0], [52, -30], [34, -90], [20, -130], [0, -134]].map(([r, yy]) => [r, yy]), col: '#9a7238', metal: 0.6, rough: 0.56, seg: 28 });
    K.torus({ x: 0, y: -4, z: 0, r: 76, t: 4, col: '#b8894a', metal: 0.6, rough: 0.52, rx: Math.PI / 2 });
    K.box({ x: 0, y: -150, w: 40, h: 16, d: 30, col: '#3a2a20' });
    if (o.clapper !== false) K.sphere({ x: 0, y: -16, r: 12, col: '#c0c8d8', metal: 0.8, when: o.clapper });
  });
  return g;
}
// 2D fallback for every Hollowmoor scene: simple but tidy
function hollowBg2D(c, sc) {
  c.fillStyle = vgrad(c, 0, H, sc.dark || sc.inside ? ['#1a1228', '#2a1f3a', '#1a1424'] : ['#140c2a', '#3a2a5a', '#5d7a72']); c.fillRect(0, 0, W, H);
  if (!sc.inside && !sc.dark) { c.fillStyle = '#eef3ff'; circ(c, 760 - cam.x * 0.05, 80, 34); c.fill(); c.fillStyle = '#1d1a33'; c.beginPath(); c.moveTo(0, 400); for (let x = 0; x <= W; x += 40) c.lineTo(x, 330 + Math.sin((x + cam.x * 0.3) * 0.01) * 40); c.lineTo(W, H); c.lineTo(0, H); c.fill(); }
}
function hollowBack2D(c) {
  const sc = this;
  if (sc.inside) { c.fillStyle = '#4a3a5a'; c.fillRect(0, 40, sc.w, 420); c.fillStyle = '#3a2834'; c.fillRect(0, 340, sc.w, 120); }
  for (const a of sc.actors || []) if (a.door && (!a.cond || a.cond())) { rr(c, a.x - 40, a.y - 150, 80, 150, 30); fs(c, '#6a4636'); }
  for (const w of sc.walls || []) if (!w.cond || w.cond()) { c.fillStyle = w.ghost ? 'rgba(160,230,255,.35)' : '#3a3450'; c.fillRect(w.x1, Math.max(w.top, -200), w.x2 - w.x1, Math.min(w.bot ?? 470, 600) - Math.max(w.top, -200)); }
}
function hollowScene(def) {
  const sc = { island: 'hollow', h: 540, ground: 'cobble', bg: hollowBg2D, back: hollowBack2D, ...def };
  if (def.inside) sc.env3d = { env: 0.12, ...(def.env3d || {}) };
  const up = def.update;
  sc.update = function (dt) { hollowGhostTick(); if (up) up.call(this, dt); };
  SCENES[sc.id] = sc; return sc;
}
// a door actor
function hollowDoor(name, x, y, to, spawn, o = {}) { return { name, x, y, w: o.w || 90, h: o.h || 150, door: to, spawn, lock: o.lock, cond: o.cond, hint: o.hint, lockWho: o.lockWho }; }
// a ghost-ink note
function hollowInk(n, x, y, text) {
  return { name: 'Ghost Ink', x, y, w: 120, h: 120, hint: 'Read: Ghost Ink', cond: () => hollowGhosting() || false,
    talk() { const first = !F('hollow_ink' + n); if (first) setF('hollow_ink' + n); say([[null, `Glowing handwriting, only visible to ghosts: “${text}”`], () => { if (first) { const k = hollowInkCount(); toast(`Ghost ink ${k} of 6`); if (k >= 6) badge('hollow_inkreader'); } }]); } };
}
// the butler’s favourite trick: being right behind you
function hollowCrumbPop(sid, x, line) {
  const a = hollowA(sid, 'Mr. Crumbsworth'); if (!a) return;
  a.x = clamp(x, 60, SCENES[sid].w - 60); a.y = P.y; a.popT = T;
  sfx('pop');
  say([['Mr. Crumbsworth', line || 'You rang?'], ['me', 'AAH! Where did you come from?!'], ['Mr. Crumbsworth', 'The pantry, sir. I am always somewhere.']]);
}

// ============================================================
// SCENES 1–4: the dock, the village, the van, the gates
// ============================================================
// (set back from the walking line: built on it, the stacks hid the player up to the hair when walking past along the dock)
function hollowCrateStackPlat(n) { return (K, p) => { for (let i = 0; i < n; i++) { K.box({ x: p.w / 2, y: 80 * (i + 1), w: p.w, h: 78, d: 74, z: -56, col: ['#7a5a3e', '#6a4a36', '#86644a'][i % 3], tex: 'planks', tile: 40, r: 3 }); for (const k of [-1, 1]) K.box({ x: p.w / 2 + k * (p.w / 2 - 6), y: 80 * (i + 1), w: 8, h: 78, d: 76, z: -56, col: '#4a3428', r: 2 }); } }; }

// ---------- 1. Mistlight Landing (the dock) ----------
hollowScene({
  id: 'hollow_dock', name: 'Mistlight Landing', w: 1900, ground: 'cobble', floorZ: [-300, 150],
  grounds: [[0, 820, 460, 'dock'], [820, 1900, 460, 'cobble']],
  plats: [
    { x: 460, y: 380, w: 80, s: 'wood', model3d: hollowCrateStackPlat(1) },
    { x: 540, y: 300, w: 80, s: 'wood', model3d: hollowCrateStackPlat(2) },
    { x: 620, y: 220, w: 80, s: 'wood', model3d: hollowCrateStackPlat(3) },
  ],
  exits: { right: { to: 'hollow_village', spawn: { x: 110, y: 460 } } },
  actors: [
    { name: 'Cook Bunbury', x: 345, y: 460, look: HOLLOW_LOOK.cook, voice: 1.1, cond: () => !F('hollow_cook_home'), talk: () => hollowCookTalk() },
    { name: 'Harbour Sign', x: 900, y: 460, w: 110, h: 150, read: { title: 'A crooked sign', style: 'sign', text: 'WELCOME TO HOLLOWMOOR\nPopulation: Nervous\n(Please do not feed the fog.)' } },
    { name: 'Notice Board', x: 1240, y: 460, w: 120, h: 160, read: () => ({ title: 'The notice board', style: 'poster', text: '*SPOOK SQUAD LIVE!* with DASH DAZZLEBY\nTonight and every night this week: “THE PHANTOM OF HOLLOWMOOR”\nStay spooky, Squad! ★\n—\nBelow it, a smaller notice in shaky handwriting: *LOST: All my courage. Last seen running down the hill. — M. Tull, Grocer*' }) },
  ],
  pickups: [
    { key: 'secret_hollow_dock', x: 660, y: 175, secret: true, draw(c) { c.translate(-32, -34); hollowGhostIcon(c, 0.6, '#c8a0ff'); } },
    { key: 'hollow_dc1', coin: 5, x: 500, y: 345 }, { key: 'hollow_dc2', coin: 5, x: 580, y: 265 },
    { key: 'hollow_dc3', coin: 5, x: 1050, y: 420 }, { key: 'hollow_dc4', coin: 5, x: 1500, y: 420 },
  ],
  onEnter() {
    if (!S.flags.hollow_v) { S.flags.hollow_v = 1; saveGame(); }
    if (!F('hollow_hook')) setTimeout(() => { if (scene && scene.id === 'hollow_dock' && !F('hollow_hook') && !STORY.cut) hollowHook(); }, 350);
  },
  key3d: () => (F('hollow_starwell_lit') ? 'lit' : 'fog'),
  env3d: { fog: ['#3a3458', 900, 5600] },
  set3d(K) {
    const lit = F('hollow_starwell_lit');
    hollowNight(K, { moonX: 520, moonY: 40, hillH: 300 });
    K.water({ x1: -1600, x2: 830, y: 486, z1: -3200, z2: 420, col: '#23345a', amp: 4, deep: '#0e1630' });
    K.water({ x1: 830, x2: 4000, y: 486, z1: -3200, z2: -320, col: '#23345a', amp: 4, deep: '#0e1630' });
    // the hill with the manor on top
    K.sphere({ x: 1350, y: 520, z: -2900, r: 1200, sx: 1.4, sy: 0.38, col: '#1f1d36', rough: 1, cast: false });
    hollowManor3d(K, { x: 1320, y: 120, z: -2700, s: 0.9, lit: 0.35, phantom: () => HO.phantom > 0 });
    for (let i = 0; i < 9; i++) K.glow({ x: 980 + i * 42, y: 410 - i * 30 + (i % 2) * 16, z: -2500, r: 18, col: '#ffcf7a', opacity: 0.8 });
    // dock clutter
    for (const [x, z] of [[60, 130], [300, 140], [560, 135], [800, 130], [140, -280], [700, -280]]) { K.cyl({ x, y: 540, z, r: 12, h: 102, col: '#4a3428', tex: 'bark' }); K.torus({ x, y: 456, z, r: 13, t: 3, col: '#c9a46a', rx: Math.PI / 2 }); }   // (18 shorter: the near ones covered the shoes of whoever stood behind them)
    K.rope({ pts: [[60, 452, 130], [180, 462, 135], [300, 452, 140]], r: 2, col: '#c9a46a' });
    K.boat({ x: 300, y: 486, z: 205, w: 150, d: 60, col: '#5a3a5a', mast: false, s: 1 });   // moored off the front of the dock (at z 60 it was inside the dock and bobbed up through the planks)
    K.rope({ pts: [[300, 456, 140], [297, 470, 166], [292, 474, 192]], r: 2, col: '#c9a46a' });
    K.boat({ x: -120, y: 486, z: -520, w: 240, d: 80, col: '#3a3a5a', mastH: 210, sail: '#9a90b0' });
    K.boat({ x: 640, y: 486, z: -900, w: 200, d: 70, col: '#4a2a3a', mastH: 180, sail: '#7a7090' });
    for (const [x, z] of [[120, -120], [180, -150], [760, -160]]) K.barrel({ x, y: 460, z, col: '#6a4a36' });
    K.box({ x: 360, y: 460, w: 60, h: 40, d: 50, z: -200, col: '#3a4a5a', tex: 'fabric', r: 6 });
    // fishing net hung on a frame
    K.box({ x: 230, y: 460, w: 6, h: 150, d: 6, z: -230, col: '#4a3428' }); K.box({ x: 390, y: 460, w: 6, h: 150, d: 6, z: -230, col: '#4a3428' });
    K.picture({ x: 310, y: 360, z: -228, w: 160, h: 90, alpha: true, key: 'hollow_net', draw(c, w, h) { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(200,190,160,.8)'; c.lineWidth = 1.5; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(i * w / 11, 0); c.quadraticCurveTo(i * w / 11 + 8, h / 2, i * w / 11, h); c.stroke(); } for (let j = 0; j < 7; j++) { c.beginPath(); c.moveTo(0, j * h / 6); c.quadraticCurveTo(w / 2, j * h / 6 + 10, w, j * h / 6); c.stroke(); } } });
    // the harbour lane: sea wall, ferry office, lamps, sign
    K.box({ x: 1360, y: 460, w: 1100, h: 70, d: 40, z: -300, col: HC.stone, tex: 'stone', tile: 60 });
    K.house({ x: 1560, y: 460, z: -470, w: 260, h: 180, d: 160, col: '#4a4060', tex: 'planks', tile: 60, roofCol: HC.roof, roofH: 110, windows: [[-60, 100, 40, 54, lit], [60, 100, 40, 54, false]], door: { x: 0, col: '#3a2430' }, frame: '#8a7a9a', trim: false, chimney: 1 });
    K.sign({ x: 1560, y: 230, z: -380, w: 200, h: 34, text: 'FERRY OFFICE — GONE AWAY', col: '#3a2a20', ink: '#ffd9a0', size: 16 });
    K.sign({ x: 900, y: 460, z: -30, w: 150, h: 56, postH: 90, text: 'HOLLOWMOOR', col: '#5a4a3a', ink: '#ffe9b0', size: 22 });
    K.box({ x: 1240, y: 460, w: 130, h: 160, d: 10, z: -40, col: HC.woodD, tex: 'planks', tile: 40, r: 3 });
    K.picture({ x: 1220, y: 360, z: -33, w: 70, h: 90, key: 'hollow_poster', draw: hollowPosterDraw });
    K.picture({ x: 1285, y: 350, z: -33, w: 44, h: 52, key: 'hollow_lostnote', draw(c, w, h) { c.fillStyle = '#f4ead2'; c.fillRect(0, 0, w, h); c.fillStyle = '#3a2a20'; c.font = '700 7px Nunito'; c.fillText('LOST:', 4, 10); c.fillText('all my', 4, 20); c.fillText('courage', 4, 30); } });
    for (const x of [1050, 1450, 1820]) K.lamp({ x, y: 460, z: -120, h: 170, col: HC.iron, glass: lit ? '#ffe39a' : '#bfffb0', lightCol: lit ? '#ffd08a' : '#9cff9a', int: 1.2, dist: 360 });
    K.lamp({ x: 750, y: 460, z: 110, h: 150, col: HC.iron, glass: '#bfffb0', lightCol: '#9cff9a', int: 1.1, dist: 320 });
    hollowFog(K, -300, 2200, { n: 80, op: lit ? 0.06 : 0.2 });
    K.motes({ x1: 0, x2: 1900, y1: 100, y2: 440, z1: -400, z2: 100, n: 40, kind: 'float', size: 5, col: '#b8ffb0', opacity: 0.7 });
    // foreground posts and a rope coil
    K.cyl({ x: 30, y: 560, z: 300, r: 16, h: 160, col: '#3a2a22', tex: 'bark' }); K.torus({ x: 1880, y: 452, z: 260, r: 26, t: 7, col: '#c9a46a', rx: Math.PI / 2 });
  },
});
function hollowPosterDraw(c, w, h) { c.fillStyle = '#2a1f44'; c.fillRect(0, 0, w, h); c.fillStyle = '#9be36a'; c.font = '800 11px Sniglet, Nunito'; c.textAlign = 'center'; c.fillText('SPOOK', w / 2, 14); c.fillText('SQUAD', w / 2, 26); c.fillStyle = '#e7b48e'; c.beginPath(); c.arc(w / 2, h * 0.58, 14, 0, TAU); c.fill(); c.fillStyle = '#f0d27a'; c.beginPath(); c.moveTo(w / 2 - 15, h * 0.52); c.lineTo(w / 2 - 8, h * 0.36); c.lineTo(w / 2, h * 0.47); c.lineTo(w / 2 + 8, h * 0.34); c.lineTo(w / 2 + 15, h * 0.52); c.fill(); c.fillStyle = '#1a1420'; c.fillRect(w / 2 - 12, h * 0.55, 24, 5); c.fillStyle = '#ffd25a'; c.font = '700 7px Nunito'; c.fillText('★ LIVE ★', w / 2, h - 6); }
function hollowHook() {
  const cook = hollowA('hollow_dock', 'Cook Bunbury'); cook.x = 1980; cook.y = 460;
  cutscene([
    { wait: 0.5 },
    { say: [[null, 'Hollowmoor Island. Dusk. The fog is thick enough to spread on toast.']] },
    { cam: 1320, y: 220, t: 1.4 },
    { do: () => { HO.phantom = 1; shake(7, 0.9); }, sfx: 'zap', flash: '#cfffd0' },
    { say: [['The Phantom', 'LEEEEAVE HOLLOWMOOOOR! LEAVE, OR BE HAUNTED FOREVERRRR…'], ['The Phantom', 'AH… AHHH… AHHH-CHOOO!'], { wait: 0.5 }, ['me', '…Did that ghost just SNEEZE?']] },
    { do: () => { HO.phantom = 0; }, sfx: 'whoosh' },
    { cam: null, t: 0.3 },
    { do: () => { cook.walkSpeed = 520; cook.walkTo = 345; cook.y = 460; } },   // (you land at 250: at 300 her head covered yours for the whole scene)
    { say: [['Cook Bunbury', 'RUN! RUN, little traveller! Get back on your fish!', { mood: 'wow' }]] },
    { until: () => cook.walkTo == null },
    { do: () => { cook.y = 460; sfx('splash'); splash(345, 470, '#7fa8d8'); } },   // on the planks by her mooring post (446 left her floating a hand above them)
    { say: [['Cook Bunbury', 'I QUIT! Tell her ladyship I QUIT! The soup’s on the stove! Feed the cat! THERE IS NO CAT!'], ['me', 'Are you okay?'], ['Cook Bunbury', 'I am LEAVING this island. Right now. As soon as I untie this knot.'], { wait: 0.6 }, ['Cook Bunbury', '…It’s a very good knot. I tied it myself.'], ['me', 'Hmm. A phantom that sneezes. I think I’ll go up that hill.']] },
    { card: ['Chapter 1', 'A Scream at Dusk'] },
  ], () => { setF('hollow_hook'); hollowClue('hollow_c_sneeze', true); snapPhoto('Something wicked this way sneezes', 'hollow_hook'); });
}
function hollowCookTalk() {
  if (F('hollow_boss_done')) { say([['Cook Bunbury', 'The Phantom was a TV man in a bedsheet? And a dog that was a man? Well, butter my biscuits.', { mood: 'wow' }], ['Cook Bunbury', 'Right. I’m going back up that hill and I’m making the biggest pot of soup Hollowmoor has ever seen.'], () => { if (!F('hollow_cook_home')) { setF('hollow_cook_home'); addCoins(20, P.x, P.y - 80); toast('Cook Bunbury is going home! (+20 coins)'); } }]); return; }
  say([['Cook Bunbury', rnd(['Still working on this knot. Any minute now.', 'Fourteen years I cooked in that house. FOURTEEN. Never once did the soup scream back.', 'Don’t mind me. I’m leaving. Very slowly.'])],
    { choices: [
      ['What did the Phantom look like?', [['Cook Bunbury', 'Tall. Glowing. Green as a pickle. Floated right across the tower window.'], ['Cook Bunbury', 'And then it SNEEZED at me. Sneezing is a very ALIVE thing to do, if you ask me.']]],
      ['Who else lives up there?', [['Cook Bunbury', 'Miss Ivy, bless her. Brave as a badger. And Mr. Crumbsworth, the butler.'], ['Cook Bunbury', 'Calmest man alive. Too calm. A suit of armour fell on him once and he said, “Oh dear,” and finished pouring the tea.']]],
      ['Bye!', [['Cook Bunbury', 'If you see a phantom, tell it I said… nothing. Tell it nothing.']]],
    ] }]);
}

// ---------- 2. Hollowmoor Village ----------
hollowScene({
  id: 'hollow_village', name: 'Hollowmoor Village', w: 2400, ground: 'cobble', floorZ: [-320, 150],
  grounds: [[0, 2400, 460]],
  exits: { left: { to: 'hollow_dock', spawn: { x: 1800, y: 460 } }, right: { to: 'hollow_gate', spawn: { x: 110, y: 460 } } },
  actors: [
    { name: 'Mopsy Tull', x: 560, y: 460, look: HOLLOW_LOOK.mopsy, voice: 1.2, behind: true, talk: () => hollowMopsyTalk() },
    { name: 'Old Fenwick', x: 980, y: 460, look: HOLLOW_LOOK.fenwick, voice: 0.8, talk: () => hollowFenwickTalk() },
    { name: 'Dash Dazzleby', x: 1500, y: 460, look: HOLLOW_LOOK.dash, voice: 1.05, cond: () => !F('hollow_keytaken'), talk: () => hollowDashTalk() },
    { name: 'Brine', x: 1345, y: 460, look: HOLLOW_LOOK.brine, scale: 0.85, voice: 1.5, cond: () => !F('hollow_keytaken'), talk: () => say([['Brine', rnd(['Stop LOOKING at the crate.', 'It’s camera equipment. It hisses because it’s a very ANGRY camera.', 'I am not short. I am FUN-SIZED. And I will bite your ankle.'])], ['Brine', 'Go on. Shoo. Spook somewhere else.']]) },
    { name: 'Equipment Crate', x: 1430, y: 460, w: 80, h: 80, read: () => (setF('hollow_fog_seen'), { title: 'A hissing crate', style: 'paper', text: 'A big crate stencilled *CAMERA EQUIPMENT*. It hisses. Thin grey fog curls out of one corner and slides along the cobbles.\nStamped on the lid, half hidden under a sticker of Dash’s face: a gold ghost from the village theatre.' }), cond: () => !F('hollow_keytaken') },
    { name: 'Bramble', x: 1830, y: 460, look: HOLLOW_LOOK.bramble, scale: 1.2, voice: 0.6, cond: () => !F('hollow_keytaken'), talk: () => say([['Bramble', 'Hello. I’m Bramble. I hold the fuzzy microphone.'], ['Bramble', rnd(['It’s a nice night. Woof.', 'I like your hat. Woof.', 'Do you have a biscuit? Woof.'])], ['me', '…Did you just say “woof”?'], ['Bramble', '…No.', { mood: 'sad' }]]) },
    { name: 'Star Prints', x: 1600, y: 460, w: 110, h: 50, hint: 'Look: Muddy Prints', talk: () => hollowPrints('van') },
    hollowDoor('Spook Squad Van', 1720, 460, 'hollow_van', { x: 130, y: 460 }, { w: 100, h: 140, lock: () => (has('hollow_pass') || F('hollow_keytaken') ? null : 'The van’s back door has a sign: CREW ONLY (and interns). It’s locked.') }),
  ],
  pickups: [{ key: 'hollow_vc1', coin: 5, x: 300, y: 420 }, { key: 'hollow_vc2', coin: 5, x: 760, y: 420 }, { key: 'hollow_vc3', coin: 5, x: 1180, y: 420 }, { key: 'hollow_vc4', coin: 5, x: 2100, y: 420 }],
  key3d: () => (F('hollow_starwell_lit') ? 'lit' : 'fog') + (F('hollow_keytaken') ? 'k' : ''),
  set3d(K) {
    const lit = F('hollow_starwell_lit');
    hollowNight(K, { moonX: 640, moonY: 50 });
    K.sphere({ x: 2700, y: 560, z: -2500, r: 1100, sx: 1.3, sy: 0.42, col: '#1f1d36', rough: 1, cast: false });
    hollowManor3d(K, { x: 2600, y: 150, z: -2400, s: 0.8, lit: 0.3 });
    // crooked cottages along the lane
    const cols = ['#5a4a6a', '#4a5a6a', '#6a4a52', '#4a4a62', '#5a5a4a', '#4e4466'];
    const homes = [[180, 'COTTAGE'], [500, 'TULL’S GROCER'], [840, 'BAKERY'], [1200, 'THE SHIVERING KETTLE'], [1980, null], [2300, null]];
    homes.forEach(([x, label], i) => {
      const g = K.group({ x, y: 460, z: -440, rz: (M3.hsh(i * 9) - 0.5) * 0.06 });
      K.into(g, () => {
        K.house({ x: 0, y: 0, z: 0, w: 250, h: 190 + (i % 2) * 40, d: 170, col: cols[i], tex: 'plain', roofCol: HC.roof, roofH: 120, windows: [[-62, 120, 44, 56, lit || M3.hsh(i) < 0.25], [62, 120, 44, 56, lit]], door: { x: 0, col: '#3a2430' }, frame: '#9a8aa8', shutters: lit ? '#5a7a5a' : '#2a2a3a', trim: '#7a6a8a', chimney: i % 2 ? 1 : -1 });
        if (label) K.sign({ x: 0, y: -(190 + (i % 2) * 40) + 30, z: 90, w: Math.min(230, label.length * 12 + 20), h: 30, text: label, col: '#3a2a20', ink: '#ffd9a0', size: 15 });
      });
    });
    // the square: a well, a bench, lamps
    K.cyl({ x: 1250, y: 460, z: -200, r: 50, h: 60, col: HC.stone, tex: 'stone', tile: 40 });
    K.cyl({ x: 1250, y: 400, z: -200, r: 54, h: 8, col: HC.stoneD });
    for (const k of [-1, 1]) K.box({ x: 1250 + k * 44, y: 400, w: 8, h: 90, d: 8, z: -200, col: HC.woodD });
    K.roof({ x: 1250, y: 310, w: 120, h: 40, d: 90, z: -200, col: HC.roof });
    for (const x of [380, 1020, 1640, 2160]) K.lamp({ x, y: 460, z: -150, h: 170, col: HC.iron, glass: lit ? '#ffe39a' : '#3a3a48', lit: lit, int: 1.3, dist: 380 });
    if (!lit) K.light({ x: 1500, y: 300, z: 150, col: '#8a9aff', int: 0.7, dist: 900 });
    // Mopsy's barrel
    K.barrel({ x: 560, y: 460, z: -40, s: 1.45, col: '#7a5a3a' });   // she and her barrel stand a step back (behind: true), so you walk past in front instead of through it
    K.barrel({ x: 640, y: 460, z: -60, col: '#6a4a36' }); K.crate({ x: 690, y: 460, z: -120, w: 50 });
    // the Spook Squad van, set, crew things
    hollowVanExt3d(K, 1740, 453, -170);   // wheels on the cobbles (they were 17 px into them)
    if (!F('hollow_keytaken')) {
      // the crate, the camera and the film lamp all stand behind the walking line: on it (or in front of it) they hid the player
      K.box({ x: 1430, y: 460, w: 76, h: 70, d: 60, z: -72, col: '#4a5268', metal: 0.4, rough: 0.5, r: 4 });
      hollowEmblem3d(K, 1430, 425, -41, 26);
      K.motes({ x1: 1380, x2: 1520, y1: 380, y2: 460, z1: -110, z2: -10, n: 26, kind: 'rise', size: 40, col: '#a8a4c8', opacity: 0.3, add: false });
      // tripod camera with a red light
      for (const a of [0, 2.1, 4.2]) { const l = K.cyl({ x: 1580 + Math.cos(a) * 14, y: 460, z: -78 + Math.sin(a) * 14, r: 2, h: 110, col: HC.iron, metal: 0.6 }); l.rotation.z = Math.cos(a) * 0.12; }
      K.box({ x: 1580, y: 350, w: 50, h: 34, d: 30, z: -78, col: '#2a2a3a', metal: 0.5, r: 4 });
      K.sphere({ x: 1594, y: 332, z: -68, r: 3, col: '#ff3a3a', glow: 4, cast: false });
      K.box({ x: 1610, y: 340, w: 20, h: 18, d: 18, z: -78, col: '#1a1420', metal: 0.6 });
      K.lamp({ x: 1305, y: 460, z: -92, h: 150, col: HC.iron, glass: '#fff6e0', lightCol: '#fff0d0', int: 1.2, dist: 360 });
    }
    // star prints in the mud
    for (let i = 0; i < 7; i++) K.extrude({ pts: Array.from({ length: 10 }, (_, k) => { const a = k / 10 * TAU - Math.PI / 2, r = k % 2 ? 3 : 7; return [Math.cos(a) * r, Math.sin(a) * r]; }), d: 1, col: '#2a2020', cast: false, rx: -Math.PI / 2 }).position.set(1550 + i * 22, -458.6, -20 + (i % 2) * 18);
    K.box({ x: 1610, y: 460, w: 200, h: 1, d: 90, z: -10, col: '#2a2420', rough: 1, cast: false });
    // fences, bushes, dead tree, cat on a roof
    K.fence({ x1: 40, x2: 360, y: 460, z: -260, h: 46, col: '#5a5068' });
    hollowDeadTree3d(K, 2380, 460, -260, 1.1, 2);
    for (const x of [120, 760, 2050]) K.bush({ x, y: 460, z: -250, col: '#2f4a3a' });
    hollowFog(K, -300, 2700, { n: 90, op: lit ? 0.05 : 0.2 });
    if (lit) K.bunting({ x1: 200, y1: 270, x2: 1250, y2: 270, z: -250, n: 18, cols: ['#ffd25a', '#9be7ff', '#c8a0ff', '#8fe36a'] });
    K.motes({ x1: 0, x2: 2400, y1: 120, y2: 440, z1: -400, z2: 100, n: 40, kind: 'float', size: 5, col: lit ? '#ffe9a0' : '#b8ffb0', opacity: 0.7 });
  },
});
function hollowPrints(where) {
  setF(where === 'van' ? 'hollow_prints_van' : 'hollow_prints_hall');
  const both = F('hollow_prints_van') && F('hollow_prints_hall');
  if (where === 'van') say([[null, 'Muddy footprints circle the Spook Squad van. Every sole has a neat little star stamped in it.'], ...(both ? [['me', 'Star soles! Exactly like the prints in the manor hall. Whoever has been sneaking around the manor walks around this van too.'], () => hollowClue('hollow_c_prints')] : [['me', 'Fancy shoes. I’ll remember those.']])]);
  else say([[null, 'Muddy footprints cross the hall and stop at the stairs. Each sole has a little star stamped into it.'], ['me', 'The Phantom… wears shoes?'], ...(both ? [['me', 'Star soles! The same prints are all around that Spook Squad van in the village!'], () => hollowClue('hollow_c_prints')] : [['me', 'I’ve got to find who owns these shoes.']])]);
}
function hollowDashTalk() {
  if (!F('hollow_met_dash')) {
    setF('hollow_met_dash');
    say([['Dash Dazzleby', '…and THAT, Squad, is why you never whistle in a graveyard. CUT! Oh — hello! A FAN!', { mood: 'happy' }],
      ['Dash Dazzleby', 'Dash Dazzleby. SPOOK SQUAD LIVE. Ghosts! Ghouls! Great hair! You’ve seen the show.'],
      { choices: [
        ['Never heard of it.', [['Dash Dazzleby', 'Ha! I love your honesty. I hate it, actually. Moving on!']]],
        ['Is that hair real?', [['Dash Dazzleby', 'One hundred percent natural. And insured. For more than this island.', { mood: 'smug' }]]],
      ] },
      ['Dash Dazzleby', 'We’re filming the Phantom of Hollowmoor. Most haunted house in the islands! Everyone’s run away screaming. Ratings GOLD.'],
      ['Dash Dazzleby', 'Tell you what. You look brave. Be my intern! Here — a pass. Snacks are in the van. Take ONE.'],
      () => give('hollow_pass'),
      ['Dash Dazzleby', 'Ah… ah… AH-CHOO! Pardon me. Hay fever. Fog fever. I’m allergic to everything, really. Show business!'],
      ['Dash Dazzleby', 'Stay spooky, Squad! ★', { mood: 'happy' }]]);
    return;
  }
  say([['Dash Dazzleby', rnd(['Intern! Still alive? Fabulous.', 'Is it my good side you’re looking at? It’s all my good side.', 'Shh. I’m practising my scared face. *gasp* Nailed it.'])],
    { choices: [
      ['Have you seen the Phantom?', [['Dash Dazzleby', 'Seen it? I practically INVENTED… I mean, I practically interviewed it. Wails every night. Huge talent.'], ['Dash Dazzleby', 'Stays up in that tower. Or the parlour. Or wherever the lighting is best.']]],
      ['Nice shoes.', [['Dash Dazzleby', 'Dazzle-Kicks! Custom made. Little stars on the soles, so I leave a star wherever I go. Iconic.', { mood: 'smug' }], ['me', 'Little stars. Wherever you go. Got it.']]],
      ['Why do you sneeze so much?', [['Dash Dazzleby', 'Allergies! Flowers, fog, dogs, dust, feathers, glitter… AH-CHOO! …and talking about allergies.']]],
      ['Bye!', [['Dash Dazzleby', 'Stay spooky! ★']]],
    ] }]);
}
function hollowMopsyTalk() {
  if (F('hollow_starwell_lit')) { say([['Mopsy Tull', 'I came out of the barrel! First time in a WEEK! My knees have forgotten how to be knees.', { mood: 'happy' }], ['Mopsy Tull', 'The fog’s gone and I can see the stars. Free apples for everyone! Well. One apple. Here!'], () => { if (!F('hollow_apple')) { setF('hollow_apple'); addCoins(15, P.x, P.y - 80); } }]); return; }
  say([['Mopsy Tull', 'Shh! I’m not hiding. I’m doing inventory. Of this barrel. From the inside.'],
    { choices: [
      ['What’s wrong with everyone?', [['Mopsy Tull', 'The Phantom took our nerve, dearie. Nobody’s gone up that hill in a week. Every night it wails and every morning the fog’s a bit thicker.'], ['Mopsy Tull', 'Then that TV fellow turned up and made it all worse. He keeps filming us screaming. I don’t like my screaming face.']]],
      ['Want to come out?', [['Mopsy Tull', 'When the fog lifts. When the Phantom’s gone. When I can see my own feet. Until then, the barrel and I are very happy.']]],
      ['Bye!', [['Mopsy Tull', 'Mind the fog. It nibbles.']]],
    ] }]);
}
function hollowFenwickTalk() {
  if (F('hollow_starwell_lit')) { say([['Old Fenwick', 'Look at that! The Starwell’s shining again! I can see my own feet! I’d forgotten I had two.', { mood: 'happy' }], ['Old Fenwick', 'I’m off to light the lamps up the hill. ALL of them. First time in years.']]); return; }
  say([['Old Fenwick', 'Evening. I’m the lamplighter. I light every lamp on Hollowmoor… except the ones up THAT hill.'],
    { choices: [
      ['Why is it so foggy?', [['Old Fenwick', 'Under the manor there’s a well full of starlight. The Starwell. When it shines, the fog can’t stand it.'], ['Old Fenwick', 'Lady Elspeth Hollowmoor kept it, ninety years back. Some say she keeps it still.', { mood: 'wow' }]]],
      ['Who is Lady Elspeth?', [['Old Fenwick', 'Ivy’s great-great-grandmother. Clever as a fox, kind as cocoa, and she beat everyone on the island at chess.'], ['Old Fenwick', 'They say she still floats through the halls. My granny saw her once. Said she waved.']]],
      ['Bye!', [['Old Fenwick', 'Keep to the lamplight. What there is of it.']]],
    ] }]);
}

// ---------- 3. Inside the Spook Squad van ----------
hollowScene({
  id: 'hollow_van', name: 'The Spook Squad Van', w: 1100, ground: 'floor', inside: true, floorZ: [-200, 140],
  grounds: [[0, 1100, 460]],
  walls: [{ x1: 800, x2: 830, top: -600, ghost: true, d3: 120 }],
  actors: [
    hollowDoor('Van Door', 110, 460, 'hollow_village', { x: 1640, y: 460 }, { w: 90, h: 150 }),
    { name: 'Costume Rack', x: 540, y: 460, w: 170, h: 190, talk: () => { say([[null, 'A rolling costume rack. On it: a floaty grey gown with a hood. A tin of glow paint. A big shaggy DOG suit with a zip right up the back.'], ['me', 'A ghost costume… and a hound costume? On a GHOST HUNTER’S van?'], () => hollowClue('hollow_c_rack')]); } },
    { name: 'Snack Shelf', x: 300, y: 460, w: 100, h: 140, talk: () => { if (!F('hollow_snack')) { setF('hollow_snack'); say([[null, 'A shelf of snacks: Dazzle Crisps (“with Dash’s face on every crisp!”), Fog Gums, and a bag of DOG biscuits.'], ['me', 'Dash said interns can take ONE.'], () => { addCoins(5, P.x, P.y - 80); }, [null, 'You take one Dazzle Crisp. Dash’s face looks back at you. You eat it anyway.']]); } else say([[null, 'Dash said ONE. Dash will know. Dash knows everything about his crisps.']]); } },
    { name: 'Script', x: 720, y: 460, w: 80, h: 100, read: () => (F('hollow_exposed') ? { title: 'A script', style: 'paper', text: '*SPOOK SQUAD LIVE — Episode 13: “The Phantom of Hollowmoor”*\nSCENE 1: Phantom wails from the tower. (BRINE: lantern, slide 13.)\nSCENE 2: Hound howls in the maze. (BRAMBLE: the suit. DO NOT eat the biscuits in costume.)\nSCENE 3: I am very brave on camera. (ME: be brave. Hair: perfect.)\nSCENE 4: [SCRIBBLED OUT, with “CUT THE NAME BEFORE BROADCAST” written over it]' } : { title: 'A script', style: 'paper', text: '*SPOOK SQUAD LIVE — Episode 13*\nThe pages are clipped shut with a big sparkly clip that says PRIVATE. On the cover someone has doodled a lot of stars and one very handsome self-portrait.' }) },
    { name: 'Locked Trunk', x: 960, y: 460, w: 110, h: 90, talk: () => { if (!S.saga.includes('hollow_file2')) say([[null, 'A trunk with a golden ghost on the latch. Under a sequinned cape you find an envelope.'], () => sagaFile('hollow_file2'), ['me', 'He borrowed something for a school show. Where’s the school?']]); else say([[null, 'Just the sequinned cape now. It is VERY sequinned.']]); } },
  ],
  pickups: [{ key: 'hollow_vnc1', coin: 5, x: 420, y: 420 }, { key: 'hollow_vnc2', coin: 5, x: 900, y: 420 }],
  env3d: { fog: ['#1a1428', 1200, 4000], sun: ['#ffd9b0', 0.5, [-0.2, 0.8, 0.6]], hemi: ['#8a7ab8', '#2a2030', 0.7] },
  set3d(K) {
    K.sky(['#120b20', '#1a1028']);
    hollowRoom3d(K, { x1: 0, x2: 1100, top: 90, z: -190, wall: '#3a2f52', tex: 'metal', tile: 80, wain: '#2a2438', trim: '#9be36a', beamGap: 180, rug: [150, 950, '#2a3a4a'] });
    // monitors showing the manor
    for (let i = 0; i < 4; i++) {
      K.box({ x: 170 + i * 120, y: 300, w: 104, h: 74, d: 30, z: -160, col: '#1a1420', metal: 0.4, r: 4 });
      K.picture({ x: 170 + i * 120, y: 263, z: -144, w: 90, h: 60, key: 'hollow_mon' + i, glow: 1.2, draw(c, w, h) { c.fillStyle = '#0c1a14'; c.fillRect(0, 0, w, h); c.strokeStyle = '#9be36a'; c.lineWidth = 2; c.beginPath(); c.moveTo(10, h - 8); c.lineTo(22, h - 30); c.lineTo(34, h - 20); c.lineTo(34, h - 44); c.lineTo(42, h - 52); c.lineTo(50, h - 44); c.lineTo(50, h - 20); c.lineTo(80, h - 20); c.lineTo(80, h - 8); c.stroke(); c.fillStyle = 'rgba(155,227,106,.15)'; for (let y = 0; y < h; y += 4) c.fillRect(0, y, w, 1); c.fillStyle = '#ff4a4a'; c.font = '700 8px Nunito'; c.fillText(['TOWER', 'HALL', 'MAZE', 'PARLOUR'][i], 4, 10); } });
    }
    K.box({ x: 350, y: 460, w: 420, h: 110, d: 80, z: -150, col: '#2a2438', metal: 0.3, r: 4 });
    // costume rack: gown, hood, hound suit
    K.box({ x: 540, y: 270, w: 180, h: 6, d: 6, z: -60, col: '#c0c8d8', metal: 0.8 });
    for (const k of [-1, 1]) K.box({ x: 540 + k * 88, y: 460, w: 6, h: 190, d: 6, z: -60, col: '#c0c8d8', metal: 0.8 });
    K.lathe({ x: 490, y: 276, z: -60, pts: [[0, 0], [10, 4], [26, 40], [34, 130], [0, 130]], col: '#dfe8ee', rough: 0.9 });
    K.sphere({ x: 590, y: 330, z: -60, r: 36, sx: 1.1, sy: 1.4, col: '#6a6880', tex: 'fabric', rough: 1 });
    K.sphere({ x: 600, y: 286, z: -50, r: 20, col: '#6a6880', tex: 'fabric', rough: 1 });
    K.box({ x: 590, y: 380, w: 3, h: 90, d: 3, z: -26, col: '#e0e0e8', metal: 0.9 });
    K.cyl({ x: 650, y: 460, z: -20, r: 14, h: 22, col: '#9be36a', glow: 0.8 });
    // desk with script, snack shelf
    K.box({ x: 720, y: 460, w: 120, h: 80, d: 70, z: -90, col: HC.wood, tex: 'planks', r: 3 });
    K.box({ x: 720, y: 380, w: 50, h: 6, d: 36, z: -80, col: '#f4ead2' });
    K.box({ x: 300, y: 460, w: 110, h: 150, d: 40, z: -150, col: '#5a4a3a', tex: 'planks' });
    for (let i = 0; i < 9; i++) K.box({ x: 260 + (i % 3) * 40, y: 400 - Math.floor(i / 3) * 44, w: 28, h: 34, d: 22, z: -138, col: ['#ffd25a', '#9be36a', '#c8a0ff'][i % 3], r: 3 });
    // the back compartment: trunk, cape
    K.box({ x: 960, y: 460, w: 110, h: 70, d: 60, z: -40, col: '#4a2a4a', tex: 'planks', r: 5 });
    K.box(hollowBrass({ x: 960, y: 392, w: 116, h: 6, d: 64, z: -40 }));
    hollowEmblem3d(K, 960, 430, -8, 18);
    K.sphere({ x: 1000, y: 380, z: -100, r: 30, sy: 0.4, col: '#c8a0ff', metal: 0.7, rough: 0.25, glow: 0.3 });
    for (const x of [200, 600, 900]) K.box({ x, y: 104, w: 70, h: 10, d: 70, z: -40, col: '#fff6e0', glow: 1.6, cast: false });
    K.light({ x: 400, y: 160, z: 40, col: '#ffe0b0', int: 1.3, dist: 700 });
    K.light({ x: 900, y: 200, z: 20, col: '#c8a0ff', int: 0.9, dist: 500 });
    hollowDoor3d(K, 110, 460, -170, { w: 80, h: 150, col: '#3a2f52' });
    hollowGhostWalls3d(K, this);
    hollowDust(K, 0, 1100, { col: '#d8c8ff', n: 40 });
  },
});

// ---------- 4. The Crooked Path (manor gates) ----------
hollowScene({
  id: 'hollow_gate', name: 'The Crooked Path', w: 1800, ground: 'cobble', floorZ: [-320, 150],
  grounds: [[0, 1800, 460]],
  walls: [{ x1: 1090, x2: 1110, top: 180, cond: () => !F('hollow_met_ivy'), standable: false }],
  exits: { left: { to: 'hollow_village', spawn: { x: 2290, y: 460 } } },
  zones: [{ x1: 880, x2: 1090, once: 'ivy', cond: () => !F('hollow_met_ivy'), enter: () => hollowMeetIvy() }],
  actors: [
    { name: 'Ivy Hollowmoor', x: 1250, y: 460, look: HOLLOW_LOOK.ivy, voice: 1.3, cond: () => !F('hollow_met_ivy') || !!HO.ivyWalk, talk: () => hollowMeetIvy() },
    { name: 'Mr. Crumbsworth', x: -200, y: 460, look: HOLLOW_LOOK.crumb, voice: 0.75, cond: () => !!HO.crumbGate, talk: () => say([['Mr. Crumbsworth', 'After you, sir. I insist. I always insist.']]) },
    { name: 'Gate Plaque', x: 1010, y: 460, w: 70, h: 130, read: { title: 'A tarnished plaque', style: 'sign', text: 'HOLLOWMOOR MANOR\n“We keep the light.”\n(Underneath, scratched in small letters: “and the fog keeps us.”)' } },
    hollowDoor('Front Doors', 1640, 460, 'hollow_hall', { x: 130, y: 460 }, { w: 120, h: 170, lock: () => (F('hollow_met_ivy') ? null : 'The gate is locked. Someone is standing behind it with a lantern.') }),
  ],
  pickups: [{ key: 'hollow_gc1', coin: 5, x: 380, y: 420 }, { key: 'hollow_gc2', coin: 5, x: 700, y: 420 }, { key: 'hollow_gc3', coin: 5, x: 1400, y: 420 }],
  key3d: () => (F('hollow_starwell_lit') ? 'lit' : 'fog'),
  set3d(K) {
    const lit = F('hollow_starwell_lit');
    hollowNight(K, { moonX: 300, moonY: 50, hill2: 60 });
    // the manor looms right behind the porch
    hollowManor3d(K, { x: 1640, y: 470, z: -520, s: 0.92, lit: lit ? 0.9 : 0.4, seed: 4 });
    K.box({ x: 1640, y: 470, w: 300, h: 26, d: 160, z: -340, col: HC.stone, tex: 'stone', tile: 40 });
    for (let i = 0; i < 3; i++) K.box({ x: 1640, y: 470 - i * 8, w: 220 - i * 30, h: 8, d: 60, z: -170 + i * 24 - 60, col: HC.stoneD, tex: 'stone', tile: 40 });
    for (const k of [-1, 1]) { K.cyl({ x: 1640 + k * 110, y: 460, z: -150, r: 14, h: 220, col: HC.stone, tex: 'stone', tile: 40 }); K.box({ x: 1640 + k * 110, y: 240, w: 40, h: 14, d: 40, z: -150, col: HC.stoneD }); }
    K.roof({ x: 1640, y: 228, w: 260, h: 70, d: 120, z: -170, col: HC.roof, over: 10 });
    hollowDoor3d(K, 1640, 460, -150, { w: 110, h: 170, col: '#4a2a2a', lamp: 'light' });
    // the gates and pillars with gargoyles
    // (they stood ON the walking line: Ivy was inside the right pillar when you met her, and the butler walked through both)
    const GZ = -84;
    for (const k of [-1, 1]) { K.box({ x: 1100 + k * 150, y: 460, w: 60, h: 260, d: 60, z: GZ, col: HC.stone, tex: 'stone', tile: 40 }); hollowGargoyle3d(K, 1100 + k * 150, 200, GZ, -k); }
    // the tarnished plaque that the "Gate Plaque" prompt points at, on a stone post by the left gate
    K.box({ x: 1010, y: 460, w: 16, h: 76, d: 12, z: GZ + 14, col: HC.stoneD, tex: 'stone', tile: 40 });
    K.box(hollowBrass({ x: 1010, y: 394, w: 60, h: 46, d: 5, z: GZ + 20, r: 3, rough: 0.5 }));
    K.picture({ x: 1010, y: 371, z: GZ + 23, w: 54, h: 40, res: 4, key: 'hollow_gateplaque', draw(c, w, h) { c.fillStyle = '#8f7a44'; c.fillRect(0, 0, w, h); c.strokeStyle = '#5a4a28'; c.lineWidth = 1.2; c.strokeRect(2, 2, w - 4, h - 4); c.fillStyle = '#2e2412'; c.textAlign = 'center'; c.font = '700 7px Georgia, serif'; c.fillText('HOLLOWMOOR', w / 2, 13); c.fillText('MANOR', w / 2, 22); c.font = 'italic 700 4.6px Georgia, serif'; c.fillText('“We keep the light.”', w / 2, 32); } });
    const open = () => (F('hollow_met_ivy') ? 1 : 0); let ga = open();
    const gates = [-1, 1].map((k) => { const g = K.group({ x: 1100 + k * 120, y: 460, z: GZ, dynamic: true }); K.into(g, () => { for (let i = 0; i < 6; i++) { const x = -k * (12 + i * 20); K.cyl({ x, y: 0, z: 0, r: 2.5, h: 230 - Math.abs(i - 3) * 8, col: HC.iron, metal: 0.6 }); K.cone({ x, y: -230 + Math.abs(i - 3) * 8, z: 0, r: 5, h: 14, col: HC.iron, metal: 0.6, seg: 4 }); } for (const yy of [-30, -130, -200]) K.box({ x: -k * 60, y: yy, w: 120, h: 5, d: 5, col: HC.iron, metal: 0.6 }); K.torus({ x: -k * 60, y: -160, z: 0, r: 22, t: 2.5, col: HC.iron, metal: 0.6 }); }); return g; });
    K.anim((t, dt) => { ga += (open() - ga) * Math.min(1, dt * 2); gates.forEach((g, i) => { g.rotation.y = (i ? -1 : 1) * ga * 1.3; }); });
    hollowIronFence3d(K, 0, 924, 460, -90, 110); hollowIronFence3d(K, 1282, 1500, 460, -90, 110);
    // the crooked path winding up behind, with lanterns
    for (let i = 0; i < 12; i++) K.box({ x: 120 + i * 90, y: 470 - i * 4, w: 80, h: 8, d: 40, z: -200 - i * 26, col: HC.stoneD, tex: 'stone', tile: 40, r: 2 });
    for (const [x, z] of [[300, -260], [720, -300]]) K.lamp({ x, y: 460, z, h: 160, col: HC.iron, glass: lit ? '#ffe39a' : '#bfffb0', lightCol: lit ? '#ffd08a' : '#9cff9a', int: 1.3, dist: 380 });
    for (const [x, z, s] of [[80, -380, 1.2], [520, -420, 1.0], [880, -380, 1.3], [1380, -300, 0.9]]) hollowDeadTree3d(K, x, 460, z, s, x);
    for (let i = 0; i < 6; i++) hollowGrave3d(K, 260 + i * 110, 460, -180 - (i % 2) * 50, { t: i % 3, s: 0.8 });
    // bats circling the tower
    const bats = K.group({ x: 1900, y: -80, z: -620, dynamic: true });
    K.into(bats, () => { for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; K.extrude({ pts: [[0, 0], [-12, -6], [-20, 2], [-8, 0], [0, 6], [8, 0], [20, 2], [12, -6]], d: 2, col: '#1a1420', cast: false }).position.set(Math.cos(a) * 120, Math.sin(a) * 30, Math.sin(a) * 60); } });
    K.anim((t) => { bats.rotation.y = t * 0.8; });
    hollowFog(K, -300, 2100, { n: 70, op: lit ? 0.06 : 0.22 });
    K.motes({ x1: 0, x2: 1800, y1: 80, y2: 440, z1: -400, z2: 100, n: 40, kind: 'float', size: 5, col: '#b8ffb0', opacity: 0.7 });
    K.bush({ x: 40, y: 470, z: 260, col: '#1f3a2a', s: 1.6 }); K.rock({ x: 1780, y: 470, z: 250, s: 1.4, col: '#4a4660' });
  },
});
function hollowMeetIvy() {
  if (F('hollow_met_ivy') || cutActive() || dlg) return;
  const ivy = hollowA('hollow_gate', 'Ivy Hollowmoor');
  cutscene([
    { me: 1010 },
    { face: 'me', dir: 1 },
    { say: [['Ivy Hollowmoor', 'STOP right there! Who are you? Are you another ghost hunter? Because we’ve had ONE, and he’s plenty.', { mood: 'angry' }],
      { choices: [
        ['Just a traveller. I heard a scream.', [['Ivy Hollowmoor', 'Hm. You’ve got an honest face. A bit windswept, but honest.']]],
        ['I’m here to bust a ghost!', [['Ivy Hollowmoor', 'Ha! Get in line. The ghost has been busting US.']]],
      ] },
      ['Ivy Hollowmoor', 'I’m Ivy Hollowmoor. Heir to all this. The crooked bits AND the leaky bits.'],
      ['Ivy Hollowmoor', 'Every night the Phantom wails from the tower, and every morning one of our family heirlooms is gone. The Moon Brooch. The Glass Rose. The Silver Bell Clapper. Poof.'],
      ['Ivy Hollowmoor', 'Only this is left. The Star Key.', { mood: 'sad' }],
      { wait: 0.5 },
      ['Ivy Hollowmoor', 'All four open the Starwell — our family’s secret well of starlight, under the house. It keeps the fog off Hollowmoor. If the last heirloom goes, the well goes dark. Then the fog never lifts. Ever.'],
      ['me', 'Who else is up here?'],
      ['Ivy Hollowmoor', 'Everyone’s left. Cook ran off tonight. It’s just me and Crumbsworth now.'],
      ['me', 'Who’s Crumbsworth?']] },
    { do: () => { HO.crumbGate = 1; const c = hollowA('hollow_gate', 'Mr. Crumbsworth'); c.x = P.x - 70; c.y = 460; c.face = 1; sfx('pop'); } },
    { wait: 0.4 },
    { say: [['Mr. Crumbsworth', 'I am, sir.'], ['me', 'AAAH! Where did you come from?!', { mood: 'wow' }], ['Mr. Crumbsworth', 'The pantry, sir. I am always somewhere.'], ['Ivy Hollowmoor', 'He does that. You get used to it. I haven’t, but you might.'], ['Ivy Hollowmoor', 'Well? Come inside. If you’re brave enough.']] },
    { do: () => { HO.ivyWalk = 1; setF('hollow_met_ivy'); sfx('door'); shake(3, 0.3); } },
    { walk: 'Ivy Hollowmoor', to: 1640, speed: 200, nowait: true },
    { walk: 'Mr. Crumbsworth', to: 1640, speed: 160 },
    { do: () => { HO.crumbGate = 0; HO.ivyWalk = 0; } },
  ], () => { void ivy; });
}

// ============================================================
// SCENES 5–9: inside the manor
// ============================================================
const HOLLOW_STAR_PATTERN = [0, 2, 4, 6, 7];
function hollowMosaicDraw(c, w, h) {
  c.fillStyle = '#2a2234'; c.fillRect(0, 0, w, h);
  const s = Math.min(w, h) * 0.26, ox = w / 2 - s * 1.5, oy = h / 2 - s * 1.5;
  for (let i = 0; i < 9; i++) { const x = ox + (i % 3) * s, y = oy + Math.floor(i / 3) * s; c.fillStyle = (i + Math.floor(i / 3)) % 2 ? '#4a3c5a' : '#3a2e48'; c.fillRect(x + 2, y + 2, s - 4, s - 4); if (HOLLOW_STAR_PATTERN.includes(i)) { c.fillStyle = '#ffd25a'; star(c, x + s / 2, y + s / 2, s * 0.36, s * 0.15); c.fill(); } }
  c.strokeStyle = '#c9a24a'; c.lineWidth = 3; c.strokeRect(ox, oy, s * 3, s * 3);
}
const hollowNoop = () => { };

// ---------- 5. The Great Hall ----------
hollowScene({
  id: 'hollow_hall', name: 'The Great Hall', w: 2000, ground: 'tile', inside: true, floorZ: [-250, 140],
  grounds: [[0, 2000, 460]],
  plats: [
    { x: 1180, y: 395, w: 110, model3d: hollowNoop }, { x: 1290, y: 330, w: 110, model3d: hollowNoop },
    { x: 1400, y: 265, w: 110, model3d: hollowNoop }, { x: 1510, y: 200, w: 490, model3d: hollowNoop },
  ],
  exits: { left: { to: 'hollow_gate', spawn: { x: 1560, y: 460 } } },
  actors: [
    hollowDoor('Library', 260, 460, 'hollow_library', { x: 150, y: 460 }),
    { name: 'Heirloom Case', x: 440, y: 460, w: 110, h: 150, talk: () => hollowCaseTalk() },
    { name: 'Ivy Hollowmoor', x: 610, y: 460, look: HOLLOW_LOOK.ivy, voice: 1.3, cond: () => !(F('hollow_trap') && !F('hollow_exposed')), talk: () => hollowIvyTalk() },
    { name: 'Star Window', x: 840, y: 460, w: 170, h: 380, read: { title: 'The star window', style: 'paper', w: 300, h: 300, draw: (c, w, h) => hollowMosaicDraw(c, w, h), text: 'A square stained-glass window of nine panes, five of them with golden stars. Words are painted along the bottom of the frame: *“So Elspeth called, and so we come.”*' } },
    hollowDoor('Séance Parlour', 1010, 460, 'hollow_seance', { x: 150, y: 460 }, { lockWho: 'Ivy Hollowmoor', lock: () => (F('hollow_trap') ? null : 'Not the parlour! That’s where the Phantom does its loudest wailing. We go in there when we have a PLAN.') }),
    { name: 'Muddy Footprints', x: 1110, y: 460, w: 120, h: 60, hint: 'Look: Muddy Footprints', talk: () => hollowPrints('hall') },
    { name: 'Mr. Crumbsworth', x: 1660, y: 460, look: HOLLOW_LOOK.crumb, voice: 0.75, wander: [1580, 1760, 30], talk: () => hollowCrumbTalk() },
    { name: 'Lady Elspeth', x: 1300, y: 460, w: 70, h: 170, hint: 'Talk: Lady Elspeth', voice: 0.9, cond: () => F('hollow_power') && !F('hollow_starwell_lit'), model3d: hollowElspeth3d, draw: hollowElspeth2D, bubbleY: 270, talk: () => hollowElspethTalk() },
    { name: 'Cook Bunbury', x: 900, y: 460, look: HOLLOW_LOOK.cook, voice: 1.1, cond: () => F('hollow_cook_home'), talk: () => say([['Cook Bunbury', 'Soup’s on! Pumpkin and pepper. I made enough for an army. Or one very brave traveller.'], ['Cook Bunbury', 'Fourteen years in this kitchen, and this is the first night it’s felt like home again.', { mood: 'happy' }]]) },
    hollowDoor('Garden Door', 1860, 460, 'hollow_grounds', { x: 170, y: 460 }, { lockWho: 'Mr. Crumbsworth', lock: () => (F('hollow_power') ? null : 'The garden is not safe at night, sir. There is a… dog. A large one. With opinions.') }),
    hollowDoor('Gallery Stairs', 1920, 200, 'hollow_gallery', { x: 380, y: 460 }, { w: 80, h: 140 }),
    hollowInk(1, 340, 460, 'Note to self: you are a ghost now. Stop trying to sit on chairs. — E.'),
  ],
  pickups: [{ key: 'hollow_hc1', coin: 5, x: 1235, y: 360 }, { key: 'hollow_hc2', coin: 5, x: 1455, y: 230 }, { key: 'hollow_hc3', coin: 5, x: 1700, y: 165 }],
  onEnter() {
    if (F('hollow_met_ivy') && !F('hollow_casebook')) setTimeout(() => { if (scene && scene.id === 'hollow_hall' && !F('hollow_casebook') && !cutActive()) hollowHallIntro(); }, 300);
  },
  env3d: { sky: ['#140c22', '#1e1430'], fog: ['#20182e', 1300, 4200], sun: ['#ffd9b0', 0.7, [-0.4, 0.8, 0.6]], hemi: ['#a090d8', '#3a2a2a', 0.95], bloom: [0.7, 0.6, 0.72] },
  key3d: () => '' + hollowHeirlooms() + F('hollow_starwell_lit'),
  set3d(K) {
    K.sky(['#140c22', '#1e1430']);
    hollowRoom3d(K, { x1: 0, x2: 2000, top: 20, z: -240, wall: '#4a3a62', wain: '#3a2834', rug: [120, 1150, '#5a2440'], rugD: 220, pillars: [130, 1150, 1960] });
    // checkerboard marble floor inlay
    for (let i = 0; i < 22; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) K.box({ x: 30 + i * 90, y: 460.6, w: 88, h: 1, d: 88, z: -200 + j * 90, col: '#2a2234', rough: 0.85, cast: false });
    // tall windows with moonlight
    hollowGothicWindow(K, 580, 300, -228, 110, 240, { moon: true });
    // the star window: Lady Elspeth’s séance pattern in stained glass
    K.box({ x: 840, y: 330, w: 196, h: 196, d: 12, z: -228, col: HC.stoneD, tex: 'stone', tile: 40 });
    K.picture({ x: 840, y: 232, z: -220, w: 176, h: 176, key: 'hollow_starwin', glow: 0.9, draw: hollowMosaicDraw });
    K.box({ x: 840, y: 340, w: 210, h: 10, d: 24, z: -220, col: HC.stone });
    K.glow({ x: 840, y: 232, z: -200, r: 150, col: '#ffd890', opacity: 0.25, pulse: 1.4 });
    K.light({ x: 700, y: 120, z: -100, col: '#9fb0ff', int: 0.9, dist: 700 });
    // portraits (eyes follow you)
    hollowPortrait3d(K, 420, 180, -226, { key: 'grandpa', coat: '#3a4a3a', hair: '#cfd2dc', style: 'bald', mustache: '#cfd2dc', bg: '#3a2a2a', name: 'Lord Ambrose' });
    hollowPortrait3d(K, 1000, 180, -226, { key: 'twins', coat: '#5a2a4a', hair: '#c98a3a', style: 'bun', bg: '#2a2a3a', collar: '#fff3d6', name: 'Lady Rosalind' });
    // grand staircase up to the landing
    const stair = [[1180, 395, 110], [1290, 330, 110], [1400, 265, 110]];
    for (const [x, y, w] of stair) { K.box({ x: x + w / 2, y: y + 26, w, h: 26, d: 130, z: -62, col: HC.woodD, tex: 'planks', tile: 60 }); K.box({ x: x + w / 2, y: y + 6, w: w + 6, h: 8, d: 134, z: -62, col: '#5a2440', tex: 'carpet', tile: 80 }); K.box({ x: x + w / 2, y: y, w: w + 8, h: 4, d: 136, z: -62, col: HC.trim, metal: 0.15, rough: 0.8 }); K.box({ x: x + 10, y: 460, w: 12, h: 460 - y - 26, d: 12, z: -110, col: HC.woodD }); }
    { const sg = K.box({ x: 1345, y: 0, w: 380, h: 20, d: 14, z: -118, col: HC.wood }); sg.rotation.z = Math.atan2(195, 330); sg.position.set(1345, -320, -118); }
    K.box({ x: 1755, y: 200 + 26, w: 490, h: 26, d: 200, z: -50, col: HC.woodD, tex: 'planks', tile: 60 });
    K.box({ x: 1755, y: 200 + 4, w: 494, h: 8, d: 206, z: -50, col: '#5a2440', tex: 'carpet', tile: 80 });
    for (const x of [1530, 1980]) K.box({ x, y: 460, w: 30, h: 234, d: 30, z: -140, col: HC.woodD, tex: 'planks' });
    // banister with balusters
    // The stair rail runs along the FAR side of the stairs, and the landing has no rail along its front.
    // (One rail ran along the front, 60 above the treads: it crossed the face of anyone on the stairs or the landing.
    // Lower down, at waist height, it hid the coin on the landing instead.)
    K.rope({ pts: [[1180, 340, -112], [1510, 142, -112]], r: 5, col: HC.wood });
    for (let i = 0; i < 8; i++) { const x = 1190 + i * 44, bz = -112, top = 340 - (x - 1180) * 0.6, bot = x < 1510 ? (x < 1290 ? 395 : x < 1400 ? 330 : x < 1510 ? 265 : 200) : 200; K.cyl({ x, y: bot, z: bz, r: 3, h: bot - top, col: HC.wood }); }
    // the muddy star-soled prints the "Muddy Footprints" prompt points at: across the hall to the foot of the stairs
    for (let i = 0; i < 6; i++) K.extrude({ pts: Array.from({ length: 10 }, (_, k) => { const a = k / 10 * TAU - Math.PI / 2, r = k % 2 ? 3 : 7; return [Math.cos(a) * r, Math.sin(a) * r]; }), d: 1, col: '#9a7a52', rough: 1, cast: false, rx: -Math.PI / 2 }).position.set(1058 + i * 21, -456.9, 30 + (i % 2) * 16);
    // under the landing: the garden door; on the landing: the gallery door
    hollowDoor3d(K, 1860, 460, -170, { w: 90, h: 160, col: '#3a4a3a', lamp: true });
    hollowDoor3d(K, 1920, 200, -150, { w: 80, h: 140, label: 'GALLERY', labelDy: 8 });
    hollowDoor3d(K, 260, 460, -220, { label: 'LIBRARY', lamp: true });
    hollowDoor3d(K, 1010, 460, -220, { label: 'PARLOUR', col: '#4a2a3a', lamp: true });
    // the heirloom case: four velvet cushions
    K.box({ x: 440, y: 460, w: 120, h: 90, d: 60, z: -150, col: HC.woodD, tex: 'planks', r: 4 });
    K.box({ x: 440, y: 370, w: 116, h: 60, d: 56, z: -150, col: '#cfeeff', opacity: 0.3, rough: 0.05, cast: false });
    const placed = { hollow_brooch: has('hollow_brooch') || F('hollow_brooch_placed'), hollow_rose: has('hollow_rose') || F('hollow_rose_placed'), hollow_clapper: has('hollow_clapper') || F('hollow_clapper_placed'), hollow_key: true };
    ['hollow_brooch', 'hollow_rose', 'hollow_clapper', 'hollow_key'].forEach((id, i) => { K.box({ x: 400 + i * 27, y: 372, w: 22, h: 8, d: 30, z: -150, col: '#7a2a4a', tex: 'fabric' }); if (placed[id] && id !== 'hollow_key') K.sphere({ x: 400 + i * 27, y: 358, z: -150, r: 7, col: ['#dfe6f4', '#ffb8d8', '#cfd6e4'][i], metal: 0.6, rough: 0.2, glow: 0.5 }); });
    // furniture and props
    hollowArmor3d(K, 160, 460, -170); hollowArmor3d(K, 700, 460, -190);
    hollowClock3d(K, 1110, 460, -190);
    K.box({ x: 360, y: 460, w: 90, h: 70, d: 50, z: -180, col: HC.wood, tex: 'planks', r: 4 });
    hollowCandelabra(K, 360, 390, -180, { light: false });
    hollowChandelier3d(K, 760, -60, -40, { int: 1.4, dist: 700 });
    hollowCandle(K, 1530, 196, -100, { light: true, int: 1.2, dist: 420 });
    K.lathe({ x: 960, y: 460, z: -150, pts: [[0, 0], [16, 0], [22, -20], [14, -50], [18, -70], [0, -70]], col: '#3a5a7a', rough: 0.2, metal: 0.3 });
    for (const [x, y, s] of [[60, 60, 1], [1960, 60, 1.2]]) hollowCobweb3d(K, x, y, -200, s, x > 1000);
    hollowDust(K, 0, 2000, { n: 60 });
    // foreground: a velvet rope and a potted fern
    K.cyl(hollowBrass({ x: 40, y: 470, z: 250, r: 6, h: 70 })); K.rope({ pts: [[40, 400, 250], [90, 430, 255], [140, 410, 250]], r: 3, col: '#7a2a4a' });
    K.lathe({ x: 1960, y: 470, z: 250, pts: [[0, 0], [22, 0], [28, -40], [0, -40]], col: '#6a3a2a' }); for (let i = 0; i < 6; i++) { const l = K.sphere({ x: 1960 + Math.cos(i) * 20, y: 410, z: 250 + Math.sin(i) * 10, r: 26, sy: 0.25, col: '#2f5a3a', tex: 'leaves' }); l.rotation.z = (i - 3) * 0.3; }
    hollowGhostWalls3d(K, this);
    hollowInk3d(K, 340, 300, -200, 'Note to self: you are a ghost now. Stop trying to sit on chairs. — E.');
  },
});
function hollowHallIntro() {
  cutscene([
    { say: [['Ivy Hollowmoor', 'Welcome to Hollowmoor Manor. Mind the third stair. It bites.'], ['Ivy Hollowmoor', 'This is the heirloom case. Four cushions. Three empty. Every one of them vanished on a night the Phantom wailed.', { mood: 'sad' }], ['me', 'And you think the Phantom took them?'], ['Ivy Hollowmoor', 'Who else? Crumbsworth? He can’t even steal a biscuit without apologising to it.'], ['Ivy Hollowmoor', 'I’m putting you on the case. Here — my Case Book. Clues go on the left. My Brave List goes on the right. Don’t read the right side.']] },
    { do: () => { give('hollow_casebook'); setF('hollow_casebook'); } },
    { say: [['me', 'Clue number one: the Phantom sneezed. I heard it from the dock.'], ['Ivy Hollowmoor', 'A ghost that sneezes. Writing it down! Find me three more clues and we’ll work out who’s really behind this.'], ['Ivy Hollowmoor', 'Try the library, the gallery upstairs… and that TV man’s van. I don’t trust anyone that sparkly.']] },
    { card: ['Chapter 2', 'Things That Go Bump'] },
  ], () => { queueToast('Clue added to your Case Book: The Phantom sneezed'); if (hollowClueCount() >= 4) { S.flags.hollow_case_ready = true; saveGame(); } });
}
function hollowCaseTalk() {
  const have = (i) => has(i) || F(i + '_placed'), got = { brooch: have('hollow_brooch'), rose: have('hollow_rose'), clapper: have('hollow_clapper') };
  if (!F('hollow_power')) { say([[null, 'A glass case with four velvet cushions. Brass labels: MOON BROOCH (empty). GLASS ROSE (empty). BELL CLAPPER (empty). STAR KEY (Ivy wears it).'], [null, 'On the glass: a smudge, like someone pressed their nose against it. A very sparkly nose.']]); return; }
  say([[null, `MOON BROOCH: ${got.brooch ? 'found!' : 'missing'}. GLASS ROSE: ${got.rose ? 'found!' : 'missing'}. BELL CLAPPER: ${got.clapper ? 'found!' : 'missing'}. STAR KEY: ${have('hollow_key') ? 'found!' : 'stolen by the sneezer'}.`]]);
}
function hollowCrumbTalk() {
  if (F('hollow_starwell_lit')) { say([['Mr. Crumbsworth', 'Lady Elspeth has challenged me to a rematch, sir. Forty-one years and I have never won. Tonight feels lucky.', { mood: 'happy' }]]); return; }
  if (F('hollow_exposed')) { say([['Mr. Crumbsworth', rnd(['I have kept milady’s secret for forty-one years, sir. Mostly by being very calm about it.', 'Milady cheats at chess. She floats the pieces when you blink. I blink less now.', 'Shall I fetch the good bucket, sir? You look like a person about to need a bucket.'])]]); return; }
  say([['Mr. Crumbsworth', rnd(['Good evening, sir.', 'Mind the suit of armour, sir. It is a hugger.', 'The ceiling is leaking again, sir. Into the soup. Cook would have hated that.'])],
    { choices: [
      ['Aren’t you scared of the Phantom?', [['Mr. Crumbsworth', 'Scared, sir? Whatever for?'], ['Mr. Crumbsworth', 'A butler does not panic. A butler fetches a bucket.'], ['me', '(He’s SUSPICIOUSLY calm.)']]],
      ['What do you do at night?', [['Mr. Crumbsworth', 'I walk the halls with a candle and check that everything is where it should be.'], ['Mr. Crumbsworth', 'And at one o’clock precisely, I… attend to a private matter.'], ['me', 'A private matter?'], ['Mr. Crumbsworth', 'Precisely, sir.', { mood: 'smug' }]]],
      ['Bye!', [['Mr. Crumbsworth', 'Very good, sir.']]],
    ] }]);
}
function hollowIvyTalk() {
  const n = hollowClueCount();
  if (!F('hollow_casebook')) { hollowHallIntro(); return; }
  if (!F('hollow_trap')) {
    if (n >= 4) {
      say([['me', 'I’ve got it, Ivy! Ghosts don’t sneeze. This one does.'],
        ...(F('hollow_c_prints') ? [['me', 'It leaves muddy footprints with stars in the soles. Ghosts don’t wear shoes.']] : []),
        ...(F('hollow_c_slide') ? [['me', 'I found its picture painted on a glass slide, the kind a magic lantern shines through.']] : []),
        ...(F('hollow_c_rack') ? [['me', 'There’s a floaty ghost gown AND a dog suit on a rack in the Spook Squad van.']] : []),
        ...(F('hollow_c_glint') ? [['me', 'And there’s a lens up in the bell tower, like a projector’s.']] : []),
        ['Ivy Hollowmoor', 'So it’s not a ghost at all. It’s a SHOW. Somebody is putting on a show in my house!', { mood: 'angry' }],
        ['Ivy Hollowmoor', 'Right. The Phantom always appears in the Séance Parlour at midnight. It’s almost midnight. If we hold a séance, the Phantom won’t be able to resist showing off.'],
        ['Ivy Hollowmoor', 'And when it does, we catch whoever is running the show!'],
        ['me', 'How do we hold a séance?'],
        ['Ivy Hollowmoor', 'Great-great-granny Elspeth used to. Her candle pattern is in the star window here in the hall. Light the table candles to match it. Meet me in the parlour!'],
        () => { setF('hollow_trap'); }]);
      return;
    }
    const miss = HOLLOW_CLUES.filter((c) => !F(c[0]));
    say([['Ivy Hollowmoor', `${n - 1} clue${n - 1 === 1 ? '' : 's'} so far, not counting the sneeze. We need at least three.`], { choices: [
      ['Where should I look?', [['Ivy Hollowmoor', miss.length ? miss[0][2] : 'You’ve found everything!'], ...(miss[1] ? [['Ivy Hollowmoor', 'Or: ' + miss[1][2].charAt(0).toLowerCase() + miss[1][2].slice(1)]] : [])]],
      ['Tell me about the Starwell.', [['Ivy Hollowmoor', 'It’s a well under the house that’s full of starlight. Real starlight! It keeps the fog away.'], ['Ivy Hollowmoor', 'It needs all four heirlooms to open. Nobody has seen it since Great-great-granny Elspeth’s day.']]],
      ['What’s on the Brave List?', [['Ivy Hollowmoor', 'Number 46: went into the cellar ALONE. Number 47: talked to a stranger at night. That’s you. Hi.'], ['Ivy Hollowmoor', 'Number 12 was “ate a mushroom from the garden”. It was a bad idea. It’s still on the list.']]],
      ['Bye!', [['Ivy Hollowmoor', 'Be brave! Or at least be quick.']]],
    ] }]);
    return;
  }
  if (!F('hollow_power')) { say([['Ivy Hollowmoor', 'To the Séance Parlour!']]); return; }
  const hl = hollowHeirlooms();
  if (hl >= 3 && !F('hollow_finale')) {
    if (hollowPlayActive()) return hollowPlayBrief();
    if (typeof atlasGate === 'function' && atlasGate('hollow')) return;
    hollowFinaleStart(); return;
  }
  if (!F('hollow_finale')) { say([['Ivy Hollowmoor', `${hl} of 3 heirlooms back! Great-great-granny hid them where only a ghost can go: the glasshouse, the hedge maze and the crypt.`], ['Ivy Hollowmoor', 'All three are out the Garden Door. And {name}? Watch out for that dog.']]); return; }
  if (!F('hollow_boss_done')) { say([['Ivy Hollowmoor', 'Dash is in the bell tower! The door’s in the gallery, upstairs. Go get our key back!', { mood: 'angry' }]]); return; }
  if (!F('hollow_starwell_lit')) { say([['Ivy Hollowmoor', 'You got the Star Key back! To the Starwell — it’s at the very bottom of the secret passage behind the library. I’ll meet you there!', { mood: 'happy' }]]); return; }
  say([['Ivy Hollowmoor', 'Brave List, number 50: told a TV star he was a fraud. ON TELEVISION. Number 51: made a new friend. That one’s you.', { mood: 'happy' }]]);
}
function hollowElspethTalk() {
  const hl = hollowHeirlooms();
  if (F('hollow_boss_done')) { say([['Lady Elspeth', 'Down to the Starwell, dear. Through the passage, past my little seal. I’ll float ahead.']]); return; }
  if (F('hollow_finale')) { say([['Lady Elspeth', 'Furniture against a door. How rude. Walk through it, dear — the barricade is in the gallery.'], ['Lady Elspeth', 'And remember what you read in the library. A lamp, a hidden figure, a pane of glass at half a right angle. Tricks work both ways.']]); return; }
  say([['Lady Elspeth', hl >= 3 ? 'All three! Show Ivy, dear. She’ll want to cry and pretend she isn’t.' : 'I hid the heirlooms where that grinning man could never reach them.'],
    { choices: [
      ['Where is the Glass Rose?', [['Lady Elspeth', 'In the glasshouse, behind the moonflowers. They only open for moonlight. The mirrors on stands will bounce it to them, if you angle them well.'], ['Lady Elspeth', 'Light bounces off a mirror at exactly the angle it arrives. Like a ball off a wall.']]],
      ['Where is the Moon Brooch?', [['Lady Elspeth', 'At the heart of the hedge maze. Remember my little rhyme: “Left at the lion, right at the rose, under the owl wherever it goes.”']]],
      ['Where is the Bell Clapper?', [['Lady Elspeth', 'In the crypt, with the Hollowmoor who rang the noon bell every day for sixty years. Read the tombs, dear. And mind the bats. They’re terribly nosy.']]],
      ['Why did you hide them?', [['Lady Elspeth', 'A week ago that television man arrived with his crates and his shiny teeth. I heard him whisper about the Starwell.'], ['Lady Elspeth', 'So every night, while his “Phantom” made a racket, I took one heirloom and put it where only a ghost can go. A thief can’t steal what a ghost is holding.', { mood: 'smug' }]]],
      ['Bye!', [['Lady Elspeth', 'Toodle-oo, dear.']]],
    ] }]);
}

// ---------- 6. The Library ----------
hollowScene({
  id: 'hollow_library', name: 'The Library', w: 1700, ground: 'floor', inside: true, floorZ: [-250, 140],
  grounds: [[0, 1700, 460]],
  plats: [{ x: 600, y: 210, w: 640, model3d: hollowNoop }],
  ladders: [{ x: 930, top: 210, bot: 460 }],
  actors: [
    hollowDoor('Great Hall', 110, 460, 'hollow_hall', { x: 260, y: 460 }),
    { name: 'Reading Desk', x: 470, y: 460, w: 120, h: 130, hint: 'Read: Phantoms of the Stage', read: () => hollowStageBook() },
    { name: 'Brass Plaque', x: 1270, y: 460, w: 80, h: 160, read: { title: 'A brass plaque beside a bookcase', style: 'sign', text: 'LADY ELSPETH’S SHELF\n“To find my way, read as I read:\nFirst, the lamp that lights the night without a wick.\nSecond, the bloom that never wilts.\nThird, the voice that sings at noon.\nLast, the one that opens all.”' } },
    { name: 'Lady Elspeth’s Shelf', x: 1480, y: 460, w: 150, h: 200, cond: () => !F('hollow_bookcase'), puzzle: () => hollowBookPuzzle() },
    hollowDoor('Secret Passage', 1480, 460, 'hollow_passage', { x: 160, y: 460 }, { w: 150, h: 200, cond: () => F('hollow_bookcase') }),
    { name: 'Mr. Crumbsworth', x: -400, y: 460, look: HOLLOW_LOOK.crumb, voice: 0.75, cond() { return T - (this.popT || -99) < 12; }, talk: () => say([['Mr. Crumbsworth', 'I was dusting, sir. In the dark. Silently. As one does.']]) },
    hollowInk(2, 1050, 460, 'Shelf three is in alphabetical order. Shelf four is in order of how much I liked them. — E.'),
  ],
  zones: [{ x1: 700, x2: 760, once: 'crumb', enter: () => { if (!F('hollow_exposed')) hollowCrumbPop('hollow_library', P.x - 80, 'Looking for a book, sir? Might I suggest one about knocking?'); } }],
  pickups: [
    { key: 'secret_hollow_library', x: 640, y: 165, secret: true, draw(c) { c.translate(-32, -34); hollowGhostIcon(c, 0.6, '#c8a0ff'); } },
    { key: 'hollow_lc1', coin: 5, x: 800, y: 170 }, { key: 'hollow_lc2', coin: 5, x: 1100, y: 170 }, { key: 'hollow_lc3', coin: 5, x: 300, y: 420 },
  ],
  env3d: { sky: ['#140c22', '#1e1430'], fog: ['#20182e', 1300, 4200], sun: ['#ffd9b0', 0.8, [-0.4, 0.8, 0.6]], hemi: ['#b0a0e0', '#4a3a2a', 1.1] },
  key3d: () => '' + F('hollow_bookcase'),
  set3d(K) {
    K.sky(['#140c22', '#1e1430']);
    hollowRoom3d(K, { x1: 0, x2: 1700, top: 10, z: -240, wall: '#3a3050', wain: '#3a2834', rug: [250, 1350, '#2a4a5a'], beamGap: 240 });
    hollowDoor3d(K, 110, 460, -168, { w: 76, h: 150, label: 'HALL', lamp: true });   // the way back to the Great Hall: there was a prompt here and no door
    // walls of books, two storeys
    for (let x = 230; x < 1400; x += 170) { if (x > 400 && x < 560) continue; hollowBookcase3d(K, x, 460, -205, 160, 240, {}); }
    for (let x = 640; x < 1240; x += 160) hollowBookcase3d(K, x, 200, -205, 150, 180, {});
    // the gallery balcony with a railing
    K.box({ x: 920, y: 236, w: 640, h: 26, d: 150, z: -110, col: HC.woodD, tex: 'planks', tile: 60 });
    K.box({ x: 920, y: 212, w: 644, h: 6, d: 154, z: -110, col: HC.wood, tex: 'planks', tile: 60 });
    for (let x = 610; x <= 1230; x += 24) K.cyl({ x, y: 210, z: -40, r: 2.5, h: 50, col: HC.wood });
    K.box({ x: 920, y: 160, w: 640, h: 6, d: 8, z: -40, col: HC.wood });
    for (const x of [610, 1230]) K.box({ x, y: 460, w: 22, h: 250, d: 22, z: -60, col: HC.woodD, tex: 'planks' });
    // reading corner: desk, lamp, open book, armchair
    K.box({ x: 470, y: 460, w: 150, h: 80, d: 80, z: -90, col: HC.wood, tex: 'planks', r: 4 });
    K.box({ x: 470, y: 380, w: 60, h: 4, d: 40, z: -80, col: '#f4ead2' }); K.box({ x: 470, y: 381, w: 2, h: 5, d: 40, z: -80, col: '#7a2a3a' });
    K.cyl(hollowBrass({ x: 420, y: 380, z: -100, r: 10, h: 4 })); K.cyl(hollowBrass({ x: 420, y: 376, z: -100, r: 2, h: 50 }));
    K.cone({ x: 420, y: 320, z: -100, r: 20, h: 22, col: '#3a6a4a', glow: 0.6, emissive: '#5a9a6a' });
    K.light({ x: 430, y: 300, z: 0, col: '#ffd8a0', int: 1.5, dist: 520, flicker: true });
    K.box({ x: 330, y: 460, w: 90, h: 50, d: 80, z: -110, col: '#5a2a3a', tex: 'fabric', r: 12 }); K.box({ x: 330, y: 410, w: 90, h: 70, d: 20, z: -145, col: '#5a2a3a', tex: 'fabric', r: 10 });
    // Lady Elspeth's shelf (the secret door) and plaque
    const open = F('hollow_bookcase');
    const sh = K.group({ x: 1480, y: 0, z: -150, dynamic: true });
    K.into(sh, () => { hollowBookcase3d(K, 0, 460, 0, 150, 230, {}); K.box({ x: 0, y: 228, w: 150, h: 24, d: 66, z: 0, col: '#5a3a7a' }); });
    if (open) { sh.position.x = 1480 + 70; sh.rotation.y = -1.1; K.box({ x: 1480, y: 460, w: 120, h: 210, d: 20, z: -190, col: '#0a0810', cast: false }); K.glow({ x: 1480, y: 360, z: -170, r: 90, col: '#9fe8ff', opacity: 0.3 }); }
    K.box(hollowBrass({ x: 1270, y: 340, w: 60, h: 80, d: 4, z: -195, r: 3 }));
    hollowCandle(K, 1370, 300, -190, { light: true, int: 1.1, dist: 380 });
    // globe and a rolling ladder rail
    K.cyl({ x: 1600, y: 460, z: -120, r: 6, h: 70, col: HC.woodD }); K.sphere({ x: 1600, y: 360, z: -120, r: 32, col: '#3a5a7a', rough: 0.4 }); K.torus(hollowBrass({ x: 1600, y: 360, z: -120, r: 36, t: 2, ry: Math.PI / 2 }));
    K.box(hollowBrass({ x: 920, y: 34, w: 1300, h: 4, d: 4, z: -170 }));
    hollowChandelier3d(K, 1000, -60, -60, { int: 1.3, dist: 650 });
    K.light({ x: 700, y: 260, z: 80, col: '#ffcf90', int: 1.1, dist: 560 }); K.light({ x: 1250, y: 260, z: 80, col: '#ffcf90', int: 1.1, dist: 560 });
    hollowCobweb3d(K, 60, 60, -200, 1); hollowCobweb3d(K, 1650, 60, -200, 1.1, true);
    hollowDust(K, 0, 1700, { n: 70, col: '#ffe6b0' });
    // foreground: a tottering stack of books
    for (let i = 0; i < 6; i++) K.box({ x: 1660 + (i % 2) * 6, y: 470 - i * 16, w: 70, h: 16, d: 50, z: 250, col: HOLLOW_BOOKCOLS[i % 7], rz: (i % 3 - 1) * 0.06 });
    hollowInk3d(K, 1050, 330, -170, 'Shelf three is in alphabetical order. Shelf four is in order of how much I liked them. — E.');
  },
});
function hollowStageBook() {
  return { title: 'Phantoms of the Stage (and How They Are Made)', style: 'book', w: 440, h: 190, draw: (c, w, h, t) => hollowPeppersDiagram(c, w, h, t),
    text: 'A dusty book, open at a page Lady Elspeth has underlined.\n*THE GHOST IN THE GLASS.* In the 1860s, London audiences screamed as ghosts drifted across the stage and walked straight through the actors. The trick was named after the scientist who made it famous, John Henry Pepper: *Pepper’s Ghost*.\nAn actor in a white sheet stands *hidden below the stage*, lit by a bright lamp. Between the audience and the stage hangs a huge pane of clear glass, tilted at *45 degrees — half a right angle*. The glass reflects the hidden actor, and the reflection seems to float on stage. Turn the lamp off and the ghost vanishes!\n*MAGIC LANTERNS*, the grandparents of film projectors, can throw a painted ghost onto a wall, or onto a cloud of smoke or fog, so it seems to hang in the air.\n(Handwritten in the margin: “Tricks work both ways. — E.”)' };
}
function hollowPeppersDiagram(c, w, h, t) {
  c.fillStyle = '#f4ead2'; c.fillRect(0, 0, w, h);
  c.strokeStyle = '#3a2a20'; c.lineWidth = 2;
  c.fillStyle = '#c9a26a'; c.fillRect(60, 120, 260, 10); c.fillRect(60, 130, 120, 50);
  c.fillStyle = '#3a2a20'; c.font = '700 11px Nunito'; c.fillText('STAGE', 230, 145); c.fillText('hidden pit', 70, 176);
  c.save(); c.translate(150, 100); c.rotate(-Math.PI / 4); c.fillStyle = 'rgba(120,190,220,.5)'; c.fillRect(-60, -2, 120, 4); c.restore();
  c.fillText('glass at 45°', 165, 50);
  c.fillStyle = '#fff'; c.strokeStyle = '#3a2a20'; ell(c, 100, 158, 10, 18); c.fill(); c.stroke();
  c.fillStyle = '#ffd25a'; circ(c, 150, 165, 6); c.fill(); c.fillText('lamp', 160, 168);
  c.strokeStyle = 'rgba(220,160,40,.9)'; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(100, 140); c.lineTo(100, 100 + 50); c.moveTo(105, 140); c.lineTo(120, 100); c.lineTo(400, 100); c.stroke(); c.setLineDash([]);
  c.globalAlpha = 0.45 + Math.sin(t * 2) * 0.2; c.fillStyle = '#9fe8ff'; ell(c, 210, 95, 12, 22); c.fill(); c.globalAlpha = 1; c.fillStyle = '#3a2a20'; c.fillText('the “ghost”', 190, 68);
  c.fillStyle = '#e7b48e'; circ(c, 410, 100, 10); c.fill(); c.stroke(); c.fillStyle = '#3a2a20'; c.fillText('audience', 385, 128);
}
function hollowBookPuzzle() {
  const books = [['sun', '#e8a43a'], ['moon', '#3a4a8a'], ['fish', '#3a7a7a'], ['rose', '#a83a5a'], ['drum', '#7a4a2a'], ['leaf', '#3a7a3a'], ['bell', '#b08a3a'], ['crown', '#7a3a8a'], ['key', '#5a4a3a'], ['star', '#2a3a5a']];
  const want = ['moon', 'rose', 'bell', 'key'];
  const sym = (c, k, x, y, s) => {
    c.save(); c.translate(x, y); c.fillStyle = '#ffe9b0'; c.strokeStyle = '#ffe9b0'; c.lineWidth = 2.5;
    if (k === 'sun') { circ(c, 0, 0, s * 0.4); c.fill(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; c.beginPath(); c.moveTo(Math.cos(a) * s * 0.55, Math.sin(a) * s * 0.55); c.lineTo(Math.cos(a) * s * 0.8, Math.sin(a) * s * 0.8); c.stroke(); } }
    else if (k === 'moon') { c.beginPath(); c.arc(0, 0, s * 0.6, 0, TAU); c.arc(s * 0.25, -s * 0.15, s * 0.5, 0, TAU, true); c.fill(); }
    else if (k === 'fish') { ell(c, 0, 0, s * 0.55, s * 0.3); c.fill(); c.beginPath(); c.moveTo(s * 0.45, 0); c.lineTo(s * 0.8, -s * 0.3); c.lineTo(s * 0.8, s * 0.3); c.fill(); }
    else if (k === 'rose') { for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; circ(c, Math.cos(a) * s * 0.3, Math.sin(a) * s * 0.3, s * 0.28); c.fill(); } c.fillStyle = '#a83a5a'; circ(c, 0, 0, s * 0.15); c.fill(); }
    else if (k === 'drum') { c.fillRect(-s * 0.45, -s * 0.3, s * 0.9, s * 0.6); c.fillStyle = '#7a4a2a'; c.fillRect(-s * 0.45, -s * 0.05, s * 0.9, s * 0.1); }
    else if (k === 'leaf') { ell(c, 0, 0, s * 0.3, s * 0.6, 0.5); c.fill(); }
    else if (k === 'bell') { c.beginPath(); c.moveTo(-s * 0.5, s * 0.4); c.quadraticCurveTo(-s * 0.45, -s * 0.6, 0, -s * 0.6); c.quadraticCurveTo(s * 0.45, -s * 0.6, s * 0.5, s * 0.4); c.closePath(); c.fill(); circ(c, 0, s * 0.5, s * 0.12); c.fill(); }
    else if (k === 'crown') { c.beginPath(); c.moveTo(-s * 0.5, s * 0.3); c.lineTo(-s * 0.5, -s * 0.3); c.lineTo(-s * 0.25, 0); c.lineTo(0, -s * 0.45); c.lineTo(s * 0.25, 0); c.lineTo(s * 0.5, -s * 0.3); c.lineTo(s * 0.5, s * 0.3); c.closePath(); c.fill(); }
    else if (k === 'key') { c.beginPath(); c.arc(0, -s * 0.35, s * 0.22, 0, TAU); c.stroke(); c.fillRect(-2, -s * 0.15, 4, s * 0.75); c.fillRect(0, s * 0.35, s * 0.2, 4); c.fillRect(0, s * 0.5, s * 0.14, 4); }
    else if (k === 'star') { star(c, 0, 0, s * 0.55, s * 0.24); c.fill(); }
    c.restore();
  };
  return { title: 'Lady Elspeth’s Shelf', w: 640, h: 400, solvedFlag: 'hollow_bookcase', already: 'The shelf is already open.',
    hint: 'Pull four books in the order the brass plaque gives. Pull the wrong one and they all slide back.',
    init: () => ({ pulled: [], wrong: 0 }),
    draw(c, st, t) {
      c.fillStyle = '#2a1a14'; c.fillRect(0, 0, 640, 400); c.fillStyle = '#4a2e22'; c.fillRect(20, 20, 600, 360);
      c.fillStyle = '#3a2418'; c.fillRect(20, 300, 600, 16); c.fillRect(20, 110, 600, 12);
      books.forEach(([k, col], i) => {
        const x = 46 + i * 56, pulled = st.pulled.includes(k), y = 130 + (pulled ? 26 : 0) + (st.wrong > 0 ? Math.sin(t * 40) * 2 : 0);
        rr(c, x, y, 46, 170, 4); fs(c, col, 3); c.fillStyle = 'rgba(255,233,176,.5)'; c.fillRect(x + 4, y + 12, 38, 3); c.fillRect(x + 4, y + 154, 38, 3);
        sym(c, k, x + 23, y + 80, 30);
      });
      c.fillStyle = '#ffe9b0'; c.font = '700 16px Nunito'; c.textAlign = 'center';
      c.fillText(st.pulled.length ? `Pulled: ${st.pulled.length} of 4` : 'Which book first?', 320, 60);
      if (st.wrong > 0) { c.fillStyle = '#ff9a8a'; c.fillText('Clunk. The books slide back. Wrong order!', 320, 350); }
    },
    click(x, y, st) {
      const i = Math.floor((x - 46) / 56); if (i < 0 || i >= books.length || x - 46 - i * 56 > 46 || y < 120 || y > 330) return;
      const k = books[i][0]; if (st.pulled.includes(k)) return;
      st.wrong = 0;
      if (k === want[st.pulled.length]) { st.pulled.push(k); sfx('click'); }
      else { st.pulled = []; st.wrong = 1; sfx('wrong'); }
    },
    check: (st) => st.pulled.length === 4,
    onSolve() { shake(4, 0.5); sfx('door'); say([[null, 'CLICK. A grinding of old gears… and the whole bookcase swings inward like a door. Cold air spills out, smelling of dust and lamp oil.'], ['me', 'A secret passage! Inside the walls!']]); },
  };
}

// ---------- 7. Inside the Walls (secret passages) ----------
hollowScene({
  id: 'hollow_passage', name: 'Inside the Walls', w: 1900, ground: 'stone', inside: true, dark: true, playerLight: 230, floorZ: [-200, 140],
  grounds: [[0, 1900, 460]],
  plats: [{ x: 600, y: 250, w: 560, model3d: hollowNoop }],
  ladders: [{ x: 640, top: 250, bot: 460 }],
  walls: [{ x1: 1600, x2: 1630, top: -600, ghost: true, d3: 130 }],
  // (the walkway candle's light is lower and dimmer than the others: it burnt the two coins beside it out to white)
  lights: () => [[300, 380, 170, '#ffb860'], [900, 262, 120, '#9a6c34'], [1240, 400, 140, '#ffb860'], [1460, 380, 150, '#ffb860'], [1780, 380, 200, '#9fe8ff']],
  actors: [
    hollowDoor('Back of the Bookcase', 90, 460, 'hollow_library', { x: 1400, y: 460 }, { w: 100, h: 170 }),
    hollowDoor('Back of a Panel', 1080, 250, 'hollow_gallery', { x: 1550, y: 460 }, { w: 80, h: 130 }),
    hollowDoor('Behind Lord Percival', 1410, 460, 'hollow_seance', { x: 1300, y: 460 }, { w: 90, h: 150, lock: () => (F('hollow_exposed') ? null : 'A little door, bolted from the other side. Through the keyhole you can hear someone humming. Badly.') }),
    hollowDoor('Starwell Steps', 1800, 460, 'hollow_starwell', { x: 160, y: 460 }, { w: 110, h: 170, lock: () => hollowStarwellLock() }),
    { name: 'Scuffed Floor', x: 1300, y: 460, w: 90, h: 50, read: { title: 'Scuffs in the dust', style: 'paper', text: 'Fresh tracks in the dust: one set of very small boots, pacing back and forth. A puddle of candle wax. A smell of hot lamp oil.' } },
  ],
  pickups: [
    { key: 'hollow_slide_pick', item: 'hollow_slide', x: 1240, y: 430, onGet() { hollowClue('hollow_c_slide'); } },
    { key: 'hollow_pc1', coin: 5, x: 760, y: 215 }, { key: 'hollow_pc2', coin: 5, x: 960, y: 215 }, { key: 'hollow_pc3', coin: 5, x: 400, y: 420 }, { key: 'hollow_pc4', coin: 5, x: 1700, y: 420 },
  ],
  env3d: { sky: ['#07050c', '#0c0814'], fog: ['#0c0a14', 700, 2600], hemi: ['#5a4a8a', '#1a1010', 0.3] },
  set3d(K) {
    K.sky(['#07050c', '#0c0814']);
    // brick backs of rooms, timber studs, pipes
    K.box({ x: 950, y: 480, w: 2400, h: 560, d: 30, z: -190, col: '#5a3a3a', tex: 'brick', tile: 60 });
    for (let x = 40; x < 1900; x += 150) K.box({ x, y: 470, w: 24, h: 470, d: 30, z: -160, col: HC.woodD, tex: 'planks', tile: 50 });
    K.box({ x: 950, y: 30, w: 2400, h: 60, d: 380, z: 0, col: '#120c14', cast: false });
    const pipe = K.cyl({ x: 0, y: 0, r: 7, h: 1900, col: '#6a5a4a', metal: 0.6 }); pipe.rotation.z = Math.PI / 2; pipe.position.set(950, -100, -150);
    // upper walkway
    K.box({ x: 880, y: 276, w: 560, h: 26, d: 120, z: -80, col: HC.woodD, tex: 'planks', tile: 50 });
    for (let x = 620; x < 1160; x += 90) K.box({ x, y: 460, w: 12, h: 184, d: 12, z: -40, col: HC.woodD });
    // the peephole: light leaking through a portrait’s eyes from the gallery side
    for (const k of [-1, 1]) K.sphere({ x: 1080 + k * 8, y: 130, z: -170, r: 3, col: '#ffe9b0', glow: 3, cast: false });
    // Brine’s stool, oil can, spare slides; the slide spot
    K.cyl({ x: 1330, y: 460, z: -60, r: 14, h: 40, col: HC.wood }); K.cyl({ x: 1330, y: 420, z: -60, r: 18, h: 6, col: HC.woodD });
    K.cyl({ x: 1360, y: 460, z: -20, r: 8, rt: 3, h: 24, col: '#6a6a7a', metal: 0.7 });
    K.box({ x: 1290, y: 460, w: 40, h: 10, d: 30, z: -40, col: '#c9a24a', rough: 0.4 });
    hollowCandle(K, 300, 460, -120, {}); hollowCandle(K, 900, 250, -120, {}); hollowCandle(K, 1460, 460, -130, {});
    hollowDoor3d(K, 90, 460, -170, { w: 90, h: 160, col: '#3a2418' });
    hollowDoor3d(K, 1080, 250, -170, { w: 70, h: 120, col: '#3a2418' });
    hollowDoor3d(K, 1410, 460, -170, { w: 80, h: 140, col: '#3a2418' });
    // the Starwell door: iron with four keyholes
    K.extrude({ pts: hollowArchPts(1800, 460, 140, 200), d: 20, z: -170, col: '#2a2634', metal: 0.6, rough: 0.4 });
    ['moon', 'rose', 'bell', 'key'].forEach((k, i) => { K.cyl({ x: 1760 + i * 27, y: 340, z: -158, r: 9, h: 4, col: '#ffd25a', metal: 0.8, rough: 0.3, rx: Math.PI / 2 }); });
    K.glow({ x: 1800, y: 300, z: -150, r: 140, col: '#9fe8ff', opacity: 0.35, pulse: 1.5 });
    hollowCobweb3d(K, 30, 70, -170, 1.3); hollowCobweb3d(K, 1880, 70, -170, 1.2, true); hollowCobweb3d(K, 620, 290, -150, 0.8);
    // a dangling spider
    const sp = K.group({ x: 480, y: 120, z: -60, dynamic: true }); K.into(sp, () => { K.cyl({ x: 0, y: 0, r: 0.6, h: 100, col: '#c8c8e0' }); K.sphere({ x: 0, y: 6, r: 8, col: '#1a1420' }); for (let i = 0; i < 4; i++) for (const k of [-1, 1]) K.cyl({ x: k * 9, y: 6 - i * 2 + 6, r: 1, h: 12, col: '#1a1420', rz: k * (0.8 + i * 0.2) }); });
    K.anim((t) => { sp.position.y = -120 - 40 - Math.sin(t * 0.8) * 40; });
    hollowDust(K, 0, 1900, { n: 60, col: '#d8c8ff', y1: 60 });
    hollowGhostWalls3d(K, this);
  },
});
function hollowStarwellLock() {
  if (F('hollow_boss_done')) return null;
  return 'An iron door with four keyholes: a moon, a rose, a bell and a key. Far below, something hums like a held breath. You’ll need all four heirlooms… and Ivy.';
}

// ---------- 8. The Portrait Gallery ----------
hollowScene({
  id: 'hollow_gallery', name: 'The Portrait Gallery', w: 1800, ground: 'carpet', inside: true, floorZ: [-250, 140],
  grounds: [[0, 1800, 460]],
  walls: [
    { x1: 120, x2: 140, top: -600, ghost: true, d3: 140 },
    { x1: 1600, x2: 1640, top: -600, ghost: true, d3: 160, noFx: true, cond: () => F('hollow_finale') && !F('hollow_boss_done') },
  ],
  actors: [
    hollowDoor('Grand Stairs', 380, 460, 'hollow_hall', { x: 1880, y: 200 }),
    { name: 'Great-Uncle Bartholomew', x: 560, y: 380, w: 110, h: 170, read: { title: 'Great-Uncle Bartholomew Hollowmoor', style: 'sign', text: 'A round man with a huge smile, holding a bell rope in both fists.\n“Great-Uncle Bongo. Never once late for lunch.”' } },
    { name: 'Great-Aunt Agatha', x: 740, y: 380, w: 110, h: 170, read: { title: 'Great-Aunt Agatha Hollowmoor', style: 'sign', text: 'A tall lady holding a pale flower that seems to glow.\n“She grew the first moonflowers in the glasshouse.”' } },
    { name: 'Great-Aunt Mabel', x: 920, y: 380, w: 110, h: 170, read: { title: 'Great-Aunt Mabel Hollowmoor', style: 'sign', text: 'A fierce lady with garden shears and a leaf in her hair.\n“Planted the hedge maze. Got lost in it twice.”' } },
    { name: 'Ivy’s Parents', x: 1100, y: 380, w: 110, h: 170, read: { title: 'A newer painting', style: 'sign', text: 'Two smiling explorers in sun hats, waving from a boat. A note tucked in the frame, in Ivy’s writing: “Mum and Dad. Mapping the Southern Isles. Back in spring. I’m minding the house. I’m FINE.”' } },
    { name: 'Lady Elspeth’s Portrait', x: 1280, y: 380, w: 120, h: 180, talk: () => say([[null, '“Lady Elspeth Hollowmoor, Keeper of the Starwell. I keep my eyes on what matters.”'], [null, 'A kind face, little spectacles, a tall silver bun. Every other portrait’s eyes follow you around the room…'], [null, '…but hers don’t. She’s staring past you, at the tall window.']]) },
    { name: 'Tall Window', x: 1450, y: 400, w: 120, h: 220, talk: () => hollowWindowGlint() },
    hollowDoor('Loose Panel', 1550, 460, 'hollow_passage', { x: 1000, y: 250 }, { w: 70, h: 120, lock: () => (F('hollow_bookcase') ? null : 'This wall panel rattles, but it won’t budge from this side.'), hint: 'Go in: Loose Panel' }),
    hollowDoor('Bell Tower Stairs', 1720, 460, 'hollow_tower', { x: 140, y: 460 }, { lock: () => (F('hollow_finale') ? null : 'A narrow door to the bell tower stairs. It’s barred from the other side.') }),
    hollowInk(3, 1010, 460, 'Great-Uncle Bartholomew’s portrait winks if you wink first. Try it. — E.'),
  ],
  pickups: [
    { key: 'secret_hollow_gallery', x: 60, y: 400, secret: true, draw(c) { c.translate(-32, -34); hollowGhostIcon(c, 0.6, '#c8a0ff'); } },
    { key: 'hollow_gac1', coin: 5, x: 650, y: 420 }, { key: 'hollow_gac2', coin: 5, x: 1180, y: 420 },
  ],
  env3d: { sky: ['#140c22', '#1e1430'], fog: ['#20182e', 1300, 4200], sun: ['#c6d4ff', 0.8, [0.5, 0.8, 0.5]], hemi: ['#a090d8', '#3a2a2a', 0.9] },
  key3d: () => '' + F('hollow_finale') + F('hollow_boss_done'),
  set3d(K) {
    K.sky(['#140c22', '#1e1430']);
    hollowRoom3d(K, { x1: 0, x2: 1800, top: 30, z: -240, wall: '#5a2a3a', wain: '#3a2028', rug: [200, 1600, '#2a3a5a'], rugD: 160, rugZ: -40 });
    // portraits whose eyes follow you — except Elspeth’s
    hollowPortrait3d(K, 560, 220, -226, { key: 'bart', coat: '#5a3a2a', hair: '#8a6a4a', style: 'bald', mustache: '#8a6a4a', bg: '#3a2a2a', name: 'Bartholomew', extra: (c, w, h) => { c.strokeStyle = '#c9a26a'; c.lineWidth = 4; c.beginPath(); c.moveTo(w * 0.3, 0); c.lineTo(w * 0.4, h); c.stroke(); c.fillStyle = '#b08a3a'; c.beginPath(); c.arc(w * 0.8, h * 0.75, w * 0.1, Math.PI, 0); c.fill(); } });
    hollowPortrait3d(K, 740, 220, -226, { key: 'agatha', coat: '#2a5a4a', hair: '#3a2a1a', style: 'bun', bg: '#1a2a2a', name: 'Agatha', extra: (c, w, h) => { c.fillStyle = '#e8f6ff'; c.beginPath(); c.arc(w * 0.7, h * 0.75, w * 0.08, 0, TAU); c.fill(); } });
    hollowPortrait3d(K, 920, 220, -226, { key: 'mabel', coat: '#6a3a2a', hair: '#c94a2a', style: 'wig', bg: '#2a3a2a', name: 'Mabel', extra: (c, w, h) => { c.fillStyle = '#3a7a3a'; c.beginPath(); c.ellipse(w * 0.62, h * 0.12, 8, 4, 0.4, 0, TAU); c.fill(); } });
    hollowPortrait3d(K, 1100, 220, -226, { key: 'parents', coat: '#4a7bd8', hair: '#2a1a14', bg: '#4a6a8a', name: 'Mum & Dad', w: 130 });
    hollowPortrait3d(K, 1280, 210, -226, { key: 'elspeth', coat: '#3a3a6a', hair: '#dfe6f4', style: 'bun', bg: '#2a2440', name: 'Lady Elspeth', specs: true, collar: '#fff3d6', w: 120, h: 160, stare: [1, -0.6] });
    // the tall window: the bell tower outside, with a lens glint
    hollowGothicWindow(K, 1450, 380, -228, 130, 300, { moon: true, glass: '#1a2340' });
    const glint = K.group({ x: 1470, y: 150, z: -260, dynamic: true });
    K.into(glint, () => { K.box({ x: 0, y: 100, w: 60, h: 260, d: 40, z: -200, col: '#2a2440', tex: 'stone', tile: 40 }); K.sphere({ x: 0, y: 0, z: -170, r: 5, col: '#ffffff', glow: 5, cast: false }); });
    const gl = K.glow({ x: 1470, y: 150, z: -200, r: 60, col: '#e8fff0', opacity: 0.0 });
    K.anim((t) => { gl.material.opacity = Math.max(0, Math.sin(t * 1.7)) ** 12 * 0.9 + HO.keyGlint; });
    K.light({ x: 1450, y: 200, z: -100, col: '#9fb0ff', int: 1.0, dist: 650 });
    // drapes, busts, a bench
    for (const k of [-1, 1]) K.box({ x: 1450 + k * 90, y: 460, w: 36, h: 420, d: 20, z: -210, col: '#5a1a2a', tex: 'fabric', tile: 40 });
    for (const x of [470, 1190]) { K.box({ x, y: 460, w: 40, h: 110, d: 40, z: -180, col: '#d8d0c8', rough: 0.4 }); K.sphere({ x, y: 330, z: -180, r: 18, col: '#d8d0c8', rough: 0.4 }); K.sphere({ x, y: 300, z: -180, r: 14, sy: 1.1, col: '#d8d0c8', rough: 0.4 }); }
    K.box({ x: 830, y: 460, w: 160, h: 40, d: 50, z: -110, col: '#5a2a3a', tex: 'fabric', r: 8 });
    hollowDoor3d(K, 380, 460, -220, { label: 'STAIRS', lamp: true });
    hollowDoor3d(K, 1720, 460, -220, { w: 80, h: 160, label: 'TOWER', col: '#3a2a2a' });
    K.box({ x: 1550, y: 460, w: 70, h: 120, d: 6, z: -232, col: '#4a2028', r: 2 }); K.box(hollowBrass({ x: 1550, y: 340, w: 74, h: 4, d: 8, z: -230 }));
    // the barricade of good furniture (passable for ghosts)
    if (F('hollow_finale') && !F('hollow_boss_done')) {
      K.box({ x: 1620, y: 460, w: 90, h: 120, d: 100, z: -30, col: HC.wood, tex: 'planks', r: 6, rz: 0.05 });
      K.box({ x: 1610, y: 340, w: 70, h: 90, d: 80, z: -40, col: '#5a2a3a', tex: 'fabric', r: 10, rz: -0.12 });
      K.box({ x: 1630, y: 250, w: 100, h: 30, d: 60, z: -20, col: HC.woodD, tex: 'planks', rz: 0.2 });
      K.cyl({ x: 1600, y: 220, z: -10, r: 20, h: 40, col: '#3a5a7a', rough: 0.3 });
      hollowGhostWalls3d(K, { walls: [{ x1: 1600, x2: 1640, top: 150, bot: 460, ghost: true, d3: 120 }] });
    }
    hollowCandle(K, 650, 330, -200, { light: true, int: 1.1, dist: 420 }); hollowCandle(K, 1010, 330, -200, {});
    hollowChandelier3d(K, 900, -60, -60, { int: 1.0, dist: 560 });
    hollowCobweb3d(K, 40, 70, -200, 1);
    hollowDust(K, 0, 1800, { n: 50 });
    hollowGhostWalls3d(K, { walls: [this.walls[0]] });
    hollowInk3d(K, 1010, 380, -200, 'Great-Uncle Bartholomew’s portrait winks if you wink first. Try it. — E.');
  },
});
function hollowWindowGlint() {
  if (F('hollow_c_glint')) { say([[null, 'The bell tower, black against the moon. Every so often, high up, a round glint of glass catches the light.']]); return; }
  cutscene([
    { say: [[null, 'Outside, the bell tower leans against the moon like a tired giant.']] },
    { do: () => { HO.keyGlint = 0.9; sfx('zap'); }, wait: 0.5 },
    { say: [[null, 'There! High in the tower — a flash. Something round and glassy turned to catch the moonlight.'], ['me', 'That’s not a ghost. That’s a lens! Like on a projector.']] },
    { do: () => { HO.keyGlint = 0; } },
  ], () => hollowClue('hollow_c_glint'));
}

// ---------- 9. The Séance Parlour ----------
hollowScene({
  id: 'hollow_seance', name: 'The Séance Parlour', w: 1400, ground: 'carpet', inside: true, floorZ: [-250, 140],
  grounds: [[0, 1400, 460]],
  walls: [{ x1: 1180, x2: 1200, top: -600, ghost: true, d3: 140 }],
  actors: [
    hollowDoor('Great Hall', 110, 460, 'hollow_hall', { x: 1010, y: 460 }),
    { name: 'Ivy Hollowmoor', x: 420, y: 460, look: HOLLOW_LOOK.ivy, voice: 1.3, cond: () => F('hollow_trap') && !F('hollow_power'), talk: () => say(F('hollow_exposed') ? [['Ivy Hollowmoor', 'A real ghost. My great-great-granny. In my PARLOUR. Adding it to the Brave List. In capitals.', { mood: 'wow' }]] : [['Ivy Hollowmoor', 'Light the candles on the table in Lady Elspeth’s pattern. The star window in the hall, remember?'], ['Ivy Hollowmoor', 'Then we wait for our Phantom. I’ll be very brave. Right here. Behind you.']]) },
    { name: 'Séance Table', x: 660, y: 460, w: 220, h: 110, talk: () => { if (F('hollow_trap') && !F('hollow_exposed')) openPuzzle(hollowCandlePuzzle()); else if (F('hollow_exposed') && !F('hollow_power')) hollowMidpointB(); else if (F('hollow_exposed')) say([[null, 'A chessboard sits on the séance table now. The black pieces are winning. The black pieces are always winning.']]); else say([[null, 'A round table with nine candles in a square and a crystal ball. Ivy said not to touch anything without a plan.']]); } },
    { name: 'Lord Percival', x: 1060, y: 390, w: 120, h: 190, read: () => ({ title: 'Lord Percival Hollowmoor', style: 'sign', text: F('hollow_exposed') ? 'The portrait swings on a hinge now. Behind it, a cubbyhole with a scorched shelf where the lantern sat.' : 'A gloomy gentleman in a big curly wig. Look closely: the pupils of his eyes are two little round HOLES. You can see a faint glow through them.' }) },
    { name: 'Brine', x: 1060, y: 460, look: HOLLOW_LOOK.brine, scale: 0.85, voice: 1.5, cond: () => !!HO.brine, talk: () => say([['Brine', 'This is NOT what it looks like.']]) },
    { name: 'Lady Elspeth', x: 560, y: 460, w: 70, h: 170, hint: 'Talk: Lady Elspeth', voice: 0.9, cond: () => F('hollow_exposed') && (F('hollow_power') || HO.elsp), model3d: hollowElspeth3d, draw: hollowElspeth2D, bubbleY: 270, talk: () => hollowElspethTalk() },
    { name: 'Mr. Crumbsworth', x: 800, y: 460, look: HOLLOW_LOOK.crumb, voice: 0.75, cond: () => F('hollow_power') || !!HO.crumbIn, talk: () => hollowCrumbTalk() },
    hollowDoor('Secret Door', 1310, 460, 'hollow_passage', { x: 1410, y: 460 }, { w: 80, h: 150 }),
  ],
  pickups: [{ key: 'hollow_sc1', coin: 5, x: 1260, y: 420 }, { key: 'hollow_sc2', coin: 5, x: 1360, y: 420 }],
  onEnter() { if (F('hollow_exposed') && !F('hollow_power')) setTimeout(() => { if (scene && scene.id === 'hollow_seance' && !F('hollow_power') && !cutActive()) hollowMidpointB(); }, 400); },
  env3d: { sky: ['#140c22', '#1e1430'], fog: ['#20182e', 1200, 3800], sun: ['#ffd9b0', 0.6, [-0.4, 0.8, 0.6]], hemi: ['#a090d8', '#3a2a2a', 0.85], bloom: [0.75, 0.6, 0.72] },
  key3d: () => '' + F('hollow_exposed'),
  set3d(K) {
    K.sky(['#140c22', '#1e1430']);
    hollowRoom3d(K, { x1: 0, x2: 1400, top: 40, z: -240, wall: '#3a2a4a', tex: 'wallpaper', wain: '#2a1a24', rug: [380, 940, '#4a1a3a'], rugD: 260, rugZ: -50 });
    const ex = F('hollow_exposed');
    // the big mirror where the Phantom appears
    K.box(hollowBrass({ x: 660, y: 330, w: 220, h: 260, d: 10, z: -226, r: 6 }));
    K.box({ x: 660, y: 320, w: 196, h: 236, d: 4, z: -219, col: '#7f8fb6', metal: 0.5, rough: 0.5, glow: 0.14, emissive: '#56689e' });   // a soft old silvered glass: a mirror-sharp one turned the room light into a hard white square
    const ph = K.group({ x: 660, y: 200, z: -205, dynamic: true, when: () => HO.phantom > 0 });
    K.into(ph, () => { const p = K.picture({ x: 0, y: 0, z: 0, w: 170, h: 210, key: 'hollow_phantom_big', basic: true, fog: false, draw: hollowPhantomDraw }); p.material.blending = THREE.AdditiveBlending; p.material.depthWrite = false; K.glow({ x: 0, y: 0, z: 10, r: 200, col: '#b8ffb0', opacity: 0.6, pulse: 8 }); });
    K.anim((t) => { ph.position.y = -200 + Math.sin(t * 2) * 8; ph.position.x = 660 + Math.sin(t * 1.3) * 10; });
    // the projector beam from Percival’s eyes to the mirror
    const beam = K.group({ x: 1060, y: 160, z: -200, dynamic: true, when: () => HO.phantom > 0 && !HO.percy });
    K.into(beam, () => { const b = K.cone({ x: 0, y: 0, r: 70, h: 400, mat: hollowGhostMat('#d8ffd8', 0.12, 1.2), cast: false, recv: false }); b.rotation.z = -Math.PI / 2; b.position.set(-200, 0, 0); });
    // Lord Percival (swings open at the reveal)
    const pg = K.group({ x: 1000, y: 0, z: -220, dynamic: true });
    K.into(pg, () => { hollowPortrait3d(K, 60, 280, 0, { key: 'percival', coat: '#2a2a3a', hair: '#e8e0d0', style: 'wig', bg: '#2a1a2a', name: 'Lord Percival', w: 120, h: 170, stare: [-1, 0] }); });
    K.anim((t, dt) => { pg.rotation.y += ((HO.percy || ex ? -1.2 : 0) - pg.rotation.y) * Math.min(1, dt * 3); });
    K.box({ x: 1060, y: 370, w: 110, h: 160, d: 10, z: -236, col: '#0c0810', cast: false });
    if (!ex) { const lan = hollowLantern3d(K, 1040, 330, -232); lan.rotation.y = Math.PI; lan.scale.setScalar(0.8); }
    // the séance table: round, nine candles in a square, a crystal ball
    K.cyl({ x: 660, y: 460, z: -120, r: 12, rt: 20, h: 80, col: HC.woodD });
    K.cyl({ x: 660, y: 384, z: -120, r: 100, h: 10, col: '#3a1a2a', tex: 'fabric', seg: 32 });
    K.cyl({ x: 660, y: 394, z: -120, r: 106, h: 14, col: '#6a2a4a', tex: 'fabric', seg: 32, open: true });
    const lit = HOLLOW_STAR_PATTERN;
    for (let i = 0; i < 9; i++) { const cx = 660 + (i % 3 - 1) * 60, cz = -120 + (Math.floor(i / 3) - 1) * 45; if (ex) continue; K.cyl({ x: cx, y: 374, z: cz, r: 4, h: 20, col: '#f4ead2' }); if (lit.includes(i)) { K.sphere({ x: cx, y: 346, z: cz, r: 3.5, sy: 1.6, col: '#ffdf8a', glow: 3, cast: false, when: () => HO.seance > 0 && HO.seance < 3 }); K.glow({ x: cx, y: 346, z: cz + 2, r: 24, col: '#ffc070', opacity: 0.85, pulse: 9, when: () => HO.seance > 0 && HO.seance < 3 }); } }
    if (ex) { K.box({ x: 660, y: 374, w: 80, h: 6, d: 80, z: -120, col: '#e8dcc4' }); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) K.box({ x: 625 + i * 10, y: 373.4, w: 10, h: 1, d: 10, z: -155 + j * 10, col: '#2a2030', cast: false }); for (let i = 0; i < 6; i++) K.cyl({ x: 630 + i * 12, y: 373, z: -140 + (i % 2) * 40, r: 3, h: 12, col: i % 2 ? '#1a1420' : '#f4ead2' }); }
    else { K.sphere({ x: 660, y: 352, z: -120, r: 22, col: '#bfe0ff', rough: 0.05, metal: 0.2, opacity: 0.6, cast: false }); K.glow({ x: 660, y: 352, z: -100, r: 50, col: '#9fe8ff', opacity: 0.5, pulse: 2 }); }
    for (const [x, z] of [[520, -130], [800, -130], [660, -240]]) { K.box({ x, y: 460, w: 50, h: 50, d: 50, z, col: '#4a1a3a', tex: 'fabric', r: 8 }); K.box({ x, y: 410, w: 50, h: 60, d: 12, z: z - 24, col: '#4a1a3a', tex: 'fabric', r: 6 }); }
    // drapes, side tables, candles, a parrot cage (empty), tarot-like cards
    for (const x of [370, 950]) { K.box({ x, y: 460, w: 40, h: 420, d: 24, z: -215, col: '#4a1a3a', tex: 'fabric', tile: 40 }); }   // either side of the mirror, clear of Lord Percival
    K.box({ x: 250, y: 460, w: 90, h: 80, d: 50, z: -170, col: HC.wood, r: 4 });
    hollowCandelabra(K, 250, 380, -170, { light: true, int: 1.1, dist: 460 });
    K.light({ x: 660, y: 300, z: 60, col: '#c8a0ff', int: ex ? 1.0 : 0.6, dist: 600 });
    // the empty parrot cage hangs from the ceiling on a chain and swings from its hook
    const cage = K.group({ x: 900, y: 36, z: -150, dynamic: true }); K.into(cage, () => { K.cyl(hollowBrass({ x: 0, y: 154, r: 1.3, h: 154 })); K.torus(hollowBrass({ x: 0, y: 155, r: 4, t: 1.2 })); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; K.cyl({ x: Math.cos(a) * 22, y: 234, z: Math.sin(a) * 22, r: 1, h: 70, col: '#c9a24a', metal: 0.7 }); } K.sphere(hollowBrass({ x: 0, y: 164, r: 23, sy: 0.4 })); K.cyl(hollowBrass({ x: 0, y: 234, r: 24, h: 4 })); }); K.anim((t) => { cage.rotation.z = Math.sin(t * 0.9) * 0.03; });
    hollowDoor3d(K, 110, 460, -220, { label: 'HALL', lamp: true });
    hollowDoor3d(K, 1310, 460, -220, { w: 70, h: 140, col: '#2a1a24' });
    hollowCobweb3d(K, 1360, 80, -200, 1.1, true);
    hollowDust(K, 0, 1400, { n: 40, col: '#e8d0ff' });
    hollowGhostWalls3d(K, this);
  },
  tick3d() { },
});
function hollowCandlePuzzle() {
  return { title: 'The Séance Table', w: 520, h: 420, solvedFlag: 'hollow_candles',
    hint: 'Light the candles in Lady Elspeth’s pattern: the star window in the hall. Click a candle to light or snuff it.',
    init: () => ({ lit: [] }),
    draw(c, st, t) {
      c.fillStyle = '#1a1020'; c.fillRect(0, 0, 520, 420);
      c.fillStyle = '#4a1a3a'; circ(c, 260, 210, 190); c.fill(); c.strokeStyle = '#c9a24a'; c.lineWidth = 4; c.stroke();
      c.fillStyle = 'rgba(255,233,176,.12)'; circ(c, 260, 210, 150); c.fill();
      for (let i = 0; i < 9; i++) {
        const x = 260 + (i % 3 - 1) * 100, y = 210 + (Math.floor(i / 3) - 1) * 100, on = st.lit.includes(i);
        if (on) { const g = c.createRadialGradient(x, y - 26, 2, x, y - 26, 50); g.addColorStop(0, 'rgba(255,200,110,.7)'); g.addColorStop(1, 'rgba(255,200,110,0)'); c.fillStyle = g; c.fillRect(x - 50, y - 76, 100, 100); }
        rr(c, x - 10, y - 20, 20, 40, 4); fs(c, '#f4ead2');
        if (on) { c.fillStyle = '#ffcf5a'; c.beginPath(); c.ellipse(x, y - 30 + Math.sin(t * 12 + i) * 1.5, 6, 11, 0, 0, TAU); c.fill(); c.fillStyle = '#fff6c0'; c.beginPath(); c.ellipse(x, y - 28, 3, 6, 0, 0, TAU); c.fill(); }
        else { c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y - 20); c.lineTo(x, y - 28); c.stroke(); }
      }
    },
    click(x, y, st) { for (let i = 0; i < 9; i++) { const cx = 260 + (i % 3 - 1) * 100, cy = 210 + (Math.floor(i / 3) - 1) * 100; if (Math.abs(x - cx) < 40 && Math.abs(y - cy) < 46) { const k = st.lit.indexOf(i); if (k >= 0) st.lit.splice(k, 1); else st.lit.push(i); sfx(k >= 0 ? 'pop' : 'click'); } } },
    check: (st) => st.lit.length === HOLLOW_STAR_PATTERN.length && HOLLOW_STAR_PATTERN.every((i) => st.lit.includes(i)),
    onSolve() { hollowMidpoint(); },
  };
}
function hollowMidpoint() {
  HO.seance = 1;
  cutscene([
    { say: [[null, 'Five candles flicker in the shape of the star window. The room goes very, very quiet.'], ['Ivy Hollowmoor', '(whispering) Oh Phantom… we’re holding a séance… a really good one… with candles…']] },
    { wait: 1.0 },
    { do: () => { HO.phantom = 1; shake(6, 0.8); flash('#cfffd0', 0.6); }, sfx: 'zap' },
    { cam: 660, t: 0.8 },
    { say: [['The Phantom', 'WHOOOOO DAAARES DISTURB THE PHANTOM OF HOLLOWMOOOOR?'], ['Ivy Hollowmoor', 'EEP!', { mood: 'wow' }], ['me', 'Ivy, look at the light. It isn’t coming FROM the mirror. It’s shining ONTO it!']] },
    { cam: 1000, t: 1.0 },
    { say: [['me', 'From Lord Percival’s eyes!']] },
    { me: 990 },
    { do: () => { HO.percy = 1; HO.brine = 1; sfx('door'); const b = hollowA('hollow_seance', 'Brine'); b.x = 1080; b.face = -1; } },
    { wait: 0.6 },
    { say: [[null, 'The portrait swings open like a cupboard door. Behind it, perched on a stool, a very small man is cranking a magic lantern.'], ['Brine', '…'], ['Brine', 'This is NOT what it looks like.', { mood: 'angry' }], ['Ivy Hollowmoor', 'It looks like a tiny man with a projector.'], ['Brine', 'Then it’s EXACTLY what it looks like. BYE!']] },
    { do: () => { HO.phantom = 0; const b = hollowA('hollow_seance', 'Brine'); b.walkSpeed = 380; b.walkTo = 1340; sfx('whoosh'); } },
    { wait: 0.9 },
    { do: () => { HO.brine = 0; setF('hollow_exposed'); badge('hollow_spotter'); snapPhoto('Lights, camera, PHANTOM!', 'hollow_exposed'); } },
    { say: [['Ivy Hollowmoor', 'A LANTERN SHOW! The Phantom of Hollowmoor is a SLIDE! I knew it! I mean, YOU knew it. We knew it!', { mood: 'happy' }], ['me', 'Then who took the heirlooms?']] },
  ], () => { hollowMidpointB(); });
}
function hollowMidpointB() {
  HO.seance = 3;
  cutscene([
    { do: () => { HO.seance = 3; flash('#000', 0.9); shake(5, 1.2); sfx('whoosh'); }, wait: 1.2 },
    { say: [[null, 'Every candle goes out at once. The air turns cold as a cellar. Your breath puffs white.'], ['Ivy Hollowmoor', '…{name}? Did you do that?'], ['me', 'Nope.']] },
    { do: () => { HO.elsp = 1; sfx('magic'); sparkle(560, 360, '#9fe8ff', 30); } },
    { cam: 600, t: 1.0 },
    { say: [['Lady Elspeth', 'Ahem. Hello, dears.'], ['Ivy Hollowmoor', '…Is that ALSO a projector?', { mood: 'wow' }], ['Lady Elspeth', 'Certainly not. I am entirely real. Mostly see-through, but real.', { mood: 'smug' }], ['Lady Elspeth', 'Elspeth Hollowmoor. Your great-great-grandmother, Ivy. Goodness, you have my chin.']] },
    { do: () => { HO.crumbIn = 1; const c = hollowA('hollow_seance', 'Mr. Crumbsworth'); c.x = 150; c.walkTo = 800; c.walkSpeed = 110; } },
    { wait: 1.5 },
    { say: [['Mr. Crumbsworth', 'Good evening, milady. Our usual game at one o’clock?'], ['Ivy Hollowmoor', 'CRUMBSWORTH?! You KNEW?!', { mood: 'angry' }], ['Mr. Crumbsworth', 'Lady Elspeth and I have played chess every night for forty-one years, Miss. She cheats.'], ['Lady Elspeth', 'I do NOT. I simply float the pieces when you blink.'], ['me', 'So THAT’S why he’s so calm!']] },
    { say: [['Lady Elspeth', 'Now listen, all of you. That lantern show belongs to the television man with the shiny teeth. He wants the Starwell.'], ['Lady Elspeth', 'So every night while his “Phantom” wailed, I took one heirloom and hid it where only a ghost can go. The glasshouse. The hedge maze. The crypt.'], ['Ivy Hollowmoor', 'YOU were the thief?!'], ['Lady Elspeth', 'The keeper, dear. There’s a difference. Mostly in tone.'], ['Lady Elspeth', 'But the Starwell is fading. It must be rekindled with all four heirlooms before the Long Moon sets, or the fog stays forever. Ivy still has the Star Key, so we only need—'], ['Ivy Hollowmoor', 'Um.', { mood: 'sad' }]] },
    { do: () => { HO.keyGlint = 0; shake(3, 0.3); } },
    { say: [['Ivy Hollowmoor', 'The Star Key. It’s gone. It was round my neck right before the candles went out!', { mood: 'sad' }], { wait: 0.6 }, [null, 'From the dark hall outside: a faint “ah… AH-CHOO!” and running footsteps with very sparkly soles.'], ['me', 'The sneezer! He grabbed it in the blackout!']] },
    { do: () => { setF('hollow_keytaken'); } },
    { say: [['Lady Elspeth', 'Then we fetch the other three before he does. {name}, dear — you’ll have to go where only a ghost can go.'], ['me', 'But I’m not a ghost.'], ['Lady Elspeth', 'Not YET. Hold still. This tickles.', { mood: 'smug' }]] },
    { do: () => { flash('#bff0ff', 0.9); sfx('magic'); sparkle(P.x, P.y - 60, '#9fe8ff', 40); } },
    { wait: 0.4 },
    { do: () => { setF('hollow_power'); grantPower('hollow_ghost'); badge('hollow_friend'); } },
    { wait: 0.6 },
    { until: () => !modalOpen() },
    { say: [['Lady Elspeth', 'Ghost Step! Press Q and you’ll be as see-through as I am for a few seconds. Walk through anything shimmering.'], ['Lady Elspeth', 'Try that wall by Lord Percival. Go on. Walls are mostly a state of mind.']] },
    { cam: null },
    { card: ['Chapter 3', 'Only a Ghost Can Go'] },
  ], () => { HO.seance = 0; HO.crumbIn = 0; HO.elsp = 0; snapPhoto('Ghost of a chance', 'hollow_elspeth'); });
}

// ============================================================
// SCENES 10–13: the moonlit gardens, glasshouse, hedge maze and crypt
// ============================================================

// ---------- 10. The Moonlit Gardens ----------
hollowScene({
  id: 'hollow_grounds', name: 'The Moonlit Gardens', w: 2600, ground: 'grass', floorZ: [-420, 150],
  grounds: [[0, 2600, 460]],
  plats: [{ x: 1350, y: 400, w: 200, model3d: hollowNoop }],
  exits: { right: { to: 'hollow_maze', spawn: { x: 120, y: 460 } } },
  zones: [{ x1: 300, x2: 420, once: 'taunt', cond: () => F('hollow_power') && !F('hollow_finale'), enter: () => hollowDashTaunt() }],
  actors: [
    hollowDoor('Back Door', 120, 460, 'hollow_hall', { x: 1860, y: 460 }),
    hollowDoor('The Glasshouse', 540, 460, 'hollow_greenhouse', { x: 150, y: 460 }, { w: 110, h: 170 }),
    hollowDoor('Family Crypt', 1010, 460, 'hollow_crypt', { x: 160, y: 460 }, { w: 110, h: 170 }),
    { name: 'Heron Fountain', x: 1450, y: 460, w: 200, h: 120, read: { title: 'The Heron Fountain', style: 'sign', text: 'A stone heron spouting water into a moss-green basin. The bottom glitters with coins.\nA tiny brass plate: “Make a wish. Lady E. says no wishing for chess wins.”' } },
    { name: 'Lady Elspeth', x: 1800, y: 460, w: 70, h: 170, hint: 'Talk: Lady Elspeth', voice: 0.9, cond: () => F('hollow_power') && !F('hollow_starwell_lit'), model3d: hollowElspeth3d, draw: hollowElspeth2D, bubbleY: 270, talk: () => hollowElspethTalk() },
    { name: 'Maze Gate', x: 2470, y: 460, w: 120, h: 190, read: { title: 'Carved into the maze gate', style: 'sign', text: 'THE HOLLOWMOOR MAZE\nPlanted by Mabel Hollowmoor. Lost in by Mabel Hollowmoor (twice).\nUnderneath, in fresher chalk: “Left at the lion, right at the rose, under the owl wherever it goes.”' } },
    hollowInk(4, 1250, 460, 'Fountain coin count: 312. Crumbsworth throws one in every Tuesday and wishes I would cheat less at chess. — E.'),
  ],
  pickups: [{ key: 'hollow_grc1', coin: 5, x: 1400, y: 365 }, { key: 'hollow_grc2', coin: 5, x: 1500, y: 365 }, { key: 'hollow_grc3', coin: 5, x: 760, y: 420 }, { key: 'hollow_grc4', coin: 5, x: 2150, y: 420 }],
  key3d: () => (F('hollow_starwell_lit') ? 'lit' : 'fog'),
  set3d(K) {
    const lit = F('hollow_starwell_lit');
    hollowNight(K, { moonX: 980, moonY: 40, hills: false });
    // the back of the manor with the bell tower
    hollowManor3d(K, { x: 700, y: 470, z: -1150, s: 1.1, lit: lit ? 0.9 : 0.35, seed: 9 });
    K.hills({ x1: -2000, x2: 6000, y: 480, z: -2600, h: 140, amp: 90, col: '#1d1a33', seed: 5 });
    // gravel paths
    K.box({ x: 1300, y: 460.6, w: 2600, h: 1, d: 70, z: -40, col: '#7a7488', tex: 'cobble', tile: 50, rough: 1, cast: false });
    // the glasshouse: iron frame, glowing panes
    const gh = K.group({ x: 540, y: 460, z: -300 });
    K.into(gh, () => {
      K.box({ x: 0, y: 0, w: 380, h: 30, d: 200, col: HC.stone, tex: 'stone', tile: 40 });
      K.box({ x: 0, y: -30, w: 370, h: 190, d: 190, mat: hollowGhostMat('#a8f0c8', 0.28, 0.5), cast: false });
      for (let x = -180; x <= 180; x += 60) K.box({ x, y: -30, w: 5, h: 190, d: 196, col: HC.iron, metal: 0.5 });
      K.extrude({ pts: [[-190, -220], [0, -330], [190, -220]], d: 194, col: '#a8f0c8', glow: 0.5, opacity: 0.35, cast: false });
      for (let x = -150; x <= 150; x += 60) K.box({ x, y: -220, w: 4, h: 4, d: 196, col: HC.iron });
      for (let i = 0; i < 7; i++) K.sphere({ x: -150 + i * 50, y: -80 - (i % 3) * 30, z: 0, r: 34, col: '#2f6a4a', tex: 'leaves', cast: false });
      K.glow({ x: 0, y: -120, z: 110, r: 220, col: '#bfffd0', opacity: 0.3, pulse: 1.2 });
    });
    hollowDoor3d(K, 540, 460, -195, { w: 90, h: 160, col: '#3a5a4a' });
    // the manor's back porch: the door the "Back Door" prompt points at (there was only lawn here)
    K.box({ x: 120, y: 460, w: 230, h: 250, d: 60, z: -216, col: '#4a4260', tex: 'brick', tile: 70 });
    K.box({ x: 120, y: 460, w: 240, h: 22, d: 70, z: -214, col: HC.stoneD, tex: 'stone', tile: 60 });
    K.roof({ x: 120, y: 210, w: 230, h: 60, d: 60, z: -216, col: HC.roof, tex: 'shingle', tile: 50, over: 12 });
    K.box({ x: 120, y: 460, w: 130, h: 8, d: 44, z: -160, col: HC.stone, tex: 'stone', tile: 40 });
    hollowDoor3d(K, 120, 460, -182, { w: 90, h: 160, col: '#3a4a3a', lamp: true });
    // the mausoleum (crypt entrance)
    const mz = K.group({ x: 1010, y: 460, z: -260 });
    K.into(mz, () => {
      K.box({ x: 0, y: 0, w: 260, h: 220, d: 160, col: '#6a6680', tex: 'stone', tile: 50 });
      K.roof({ x: 0, y: -220, w: 270, h: 70, d: 170, col: '#4a4660', tex: 'stone', tile: 40 });
      for (const k of [-1, 1]) for (const kk of [0.5, 1]) K.cyl({ x: k * 100 * kk, y: 0, z: 90, r: 12, h: 210, col: '#8a86a0', tex: 'stone', tile: 30 });
      K.box({ x: 0, y: -204, w: 250, h: 16, d: 20, z: 90, col: '#8a86a0' });
      K.sign({ x: 0, y: -180, z: 107, w: 200, h: 26, text: 'HOLLOWMOOR', col: '#5a5670', ink: '#d8d4e8', size: 18 });   // in front of the porch columns, which used to hide half the letters
      hollowGargoyle3d(K, -150, 0, 40, 1); hollowGargoyle3d(K, 150, 0, 40, -1);
    });
    hollowDoor3d(K, 1010, 460, -170, { w: 90, h: 150, col: '#3a3650', frame: '#5a5670' });
    // the heron fountain
    // An oval basin set back from the path: you walk past in front of it, and the ledge you jump on is its front rim.
    // (As a round basin on the walking line it swallowed the player up to the neck.)
    const fz = -84;
    K.cyl({ x: 1450, y: 460, z: fz, r: 104, h: 60, col: '#6a6680', tex: 'stone', tile: 40, seg: 32 }).scale.set(1.16, 1, 0.78);
    K.cyl({ x: 1450, y: 404, z: fz, r: 96, h: 4, col: '#2a5a6a', rough: 0.05, metal: 0.4, glow: 0.2, emissive: '#2a6a8a', seg: 32 }).scale.set(1.16, 1, 0.78);
    K.cyl({ x: 1450, y: 404, z: fz, r: 18, h: 90, col: '#77728a', tex: 'stone' });
    const her = K.group({ x: 1450, y: 314, z: fz }); K.into(her, () => { K.sphere({ x: 0, y: -24, r: 22, sx: 0.8, sy: 1.2, col: '#8a86a0' }); K.cyl({ x: 10, y: -46, r: 5, h: 40, col: '#8a86a0', rz: -0.3 }); K.sphere({ x: 20, y: -92, r: 10, col: '#8a86a0' }); K.cone({ x: 36, y: -94, r: 3.5, h: 26, col: '#a89a6a', rz: -1.4 }); });
    K.motes({ x1: 1480, x2: 1530, y1: 300, y2: 400, z1: fz - 10, z2: fz + 10, n: 40, kind: 'fall', size: 6, col: '#cfefff', opacity: 0.8 });
    for (let i = 0; i < 14; i++) K.cyl({ x: 1385 + M3.hsh(i) * 130, y: 402, z: fz - 44 + M3.hsh(i * 3) * 88, r: 4, h: 1, col: '#ffd25a', metal: 0.9, cast: false });
    // statues, hedges, rose bushes, benches, lanterns
    for (const [x, z, s] of [[300, -200, 1], [1700, -220, 1.1], [2200, -200, 1]]) { K.box({ x, y: 460, w: 60, h: 80, d: 60, z, col: HC.stone, tex: 'stone' }); K.sphere({ x, y: 330, z, r: 30 * s, sy: 1.6, col: '#8a86a0', rough: 0.9 }); K.sphere({ x, y: 270, z, r: 16 * s, col: '#8a86a0' }); }
    hollowHedge3d(K, 1600, 2300, 460, -330, 150, 90);
    hollowHedge3d(K, 1250, 1320, 460, -160, 80, 60);
    for (const x of [380, 820, 1180, 2000]) K.bush({ x, y: 460, z: -150, col: '#2a4a36', flowers: '#b84a6a' });
    K.box({ x: 1800, y: 460, w: 140, h: 40, d: 40, z: -150, col: HC.wood, tex: 'planks' });
    for (const [x, z] of [[250, -120], [1200, -90], [1950, -120], [2350, -100]]) K.lamp({ x, y: 460, z, h: 140, col: HC.iron, glass: lit ? '#ffe39a' : '#bfffb0', lightCol: lit ? '#ffd08a' : '#9cff9a', int: 1.1, dist: 340 });
    // the maze entrance arch
    hollowHedge3d(K, 2380, 2600, 460, -120, 230, 120);
    K.extrude({ pts: hollowArchPts(2470, 460, 120, 200), d: 130, z: -120, col: '#120c18', cast: false });
    hollowDeadTree3d(K, 2150, 460, -460, 1.3, 7);
    hollowFog(K, -300, 2900, { n: 90, op: lit ? 0.05 : 0.2 });
    K.motes({ x1: 0, x2: 2600, y1: 200, y2: 440, z1: -400, z2: 120, n: 60, kind: 'float', size: 6, col: '#c8ff9a', opacity: 0.85 });
    K.bush({ x: 30, y: 470, z: 270, col: '#1f3a2a', s: 1.8 }); K.bush({ x: 2580, y: 470, z: 260, col: '#1f3a2a', s: 1.6 });
    hollowInk3d(K, 1250, 360, -120, 'Fountain coin count: 312. Crumbsworth throws one in every Tuesday and wishes I would cheat less at chess. — E.');
  },
});
function hollowDashTaunt() {
  say([[null, 'A loudspeaker crackles somewhere in the dark.'], ['Dash Dazzleby', 'Testing, testing… Good EVENING, intern! Love the new see-through look. Very on-trend.'], ['Dash Dazzleby', 'Thanks for the key, by the way. Three more to go! If you find them first… do bring them to me. Or the Phantom Hound will come and fetch them. He LOVES fetch.'], { wait: 0.3 }, [null, 'From the hedge maze: a long, wobbly howl. “AROOOO… woof.”'], ['me', 'That hound sounds a lot like Bramble.']]);
}

// ---------- 11. The Glasshouse ----------
hollowScene({
  id: 'hollow_greenhouse', name: 'The Glasshouse', w: 1700, ground: 'tile', inside: true, floorZ: [-250, 140],
  grounds: [[0, 1700, 460]],
  plats: [{ x: 300, y: 360, w: 160, model3d: hollowNoop }, { x: 480, y: 280, w: 130, model3d: hollowNoop }, { x: 250, y: 200, w: 170, model3d: hollowNoop }],
  walls: [{ x1: 1080, x2: 1120, top: -600, cond: () => !F('hollow_mirrors') }, { x1: 1300, x2: 1320, top: -600, ghost: true, d3: 120 }],
  actors: [
    hollowDoor('Garden', 100, 460, 'hollow_grounds', { x: 540, y: 460 }),
    { name: 'Dropped Hanky', x: 640, y: 460, w: 70, h: 50, read: { title: 'A dropped handkerchief', style: 'paper', text: 'A silk hanky, dusted yellow with pollen and embroidered with two sparkly letters: *D.D.*\nIt is extremely sneezed-on.' } },
    { name: 'Moon Mirrors', x: 820, y: 460, w: 280, h: 160, puzzle: () => hollowMirrorPuzzle() },
    { name: 'Moonflower Vines', x: 1100, y: 460, w: 90, h: 260, cond: () => !F('hollow_mirrors'), talk: () => say([[null, 'A curtain of thick vines with closed white buds, knotted from floor to roof. Behind them, something glints in a glass case.'], ['me', 'Moonflowers only open for moonlight. The moonlight is coming in through that broken pane… but it’s missing them completely.']]) },
    hollowInk(5, 960, 460, 'Moonflowers only open for moonlight. So do I, frankly. — E.'),
  ],
  pickups: [
    { key: 'hollow_rose_pick', item: 'hollow_rose', x: 1440, y: 390, onGet() { say([['me', 'The Glass Rose! It rings when I breathe on it.'], ['me', 'One heirloom down. Two to go.']]); } },
    { key: 'secret_hollow_greenhouse', x: 290, y: 160, secret: true, draw(c) { c.translate(-32, -34); hollowGhostIcon(c, 0.6, '#c8a0ff'); } },
    { key: 'hollow_ghc1', coin: 5, x: 380, y: 325 }, { key: 'hollow_ghc2', coin: 5, x: 545, y: 245 }, { key: 'hollow_ghc3', coin: 5, x: 1220, y: 420 },
  ],
  env3d: { sky: ['#0c1424', '#1a2a3a'], fog: ['#1a2430', 1200, 4200], sun: ['#c6e0ff', 0.9, [0.5, 0.85, 0.4]], hemi: ['#7aa0c8', '#2a3a2a', 0.8], bloom: [0.8, 0.6, 0.66] },
  key3d: () => '' + F('hollow_mirrors'),
  set3d(K) {
    K.sky(['#0c1424', '#1a2a3a']);
    const solved = F('hollow_mirrors');
    hollowNight(K, { moonX: 260, moonY: -150, hills: false, clouds: false });   // high over the broken pane (low down, it sat on the first mirror like a burnt-out white ball)
    // the glass back wall with iron mullions
    K.box({ x: 850, y: 470, w: 2200, h: 520, d: 6, z: -240, mat: hollowGhostMat('#9ad8c8', 0.18, 0.25), cast: false });
    for (let x = -200; x < 1900; x += 90) K.box({ x, y: 470, w: 6, h: 520, d: 10, z: -236, col: HC.iron, metal: 0.5 });
    for (const y of [330, 190, 60]) K.box({ x: 850, y, w: 2200, h: 6, d: 10, z: -236, col: HC.iron, metal: 0.5 });
    K.box({ x: 850, y: 470, w: 2200, h: 60, d: 30, z: -230, col: HC.stone, tex: 'stone', tile: 40 });
    // a slanted glass roof with a broken pane letting in a moonbeam
    K.box({ x: 850, y: 30, w: 2200, h: 6, d: 420, z: -30, mat: hollowGhostMat('#9ad8c8', 0.12, 0.2), cast: false, rx: 0.25 });
    for (let x = -200; x < 1900; x += 90) K.box({ x, y: 30, w: 5, h: 6, d: 420, z: -30, col: HC.iron, rx: 0.25 });
    const beamMat = hollowGhostMat('#dff0ff', 0.16, 1.4);
    K.cyl({ x: 700, y: 330, z: -40, r: 26, rt: 18, h: 340, mat: beamMat, cast: false, recv: false });
    K.light({ x: 700, y: 120, z: 60, col: '#c6dcff', int: 1.6, dist: 700 });
    // mirror stands (they turn when solved and the beam bounces to the vines)
    const angles = solved ? [0.6, -0.6, 0.5] : [-0.6, 0.6, -0.4];
    [[700, -60], [860, -80], [1000, -60]].forEach(([x, z], i) => { K.cyl({ x, y: 460, z, r: 14, rt: 4, h: 70, col: HC.iron, metal: 0.6 }); const m = K.group({ x, y: 360, z }); K.into(m, () => { K.box(hollowBrass({ x: 0, y: 40, w: 60, h: 80, d: 6, r: 3 })); K.box({ x: 0, y: 34, w: 50, h: 68, d: 7, col: '#cfe0ff', metal: 0.3, rough: 0.1, glow: 0.55, emissive: '#8fb0e8' }); }); m.rotation.y = angles[i]; });
    if (solved) { K.cyl({ x: 850, y: 330, z: -70, r: 6, h: 300, mat: beamMat, cast: false, rz: Math.PI / 2 - 0.1 }); K.cyl({ x: 1050, y: 340, z: -60, r: 6, h: 120, mat: beamMat, cast: false, rz: Math.PI / 2 + 0.3 }); }
    // the moonflower vine curtain
    if (!solved) {
      for (let i = 0; i < 9; i++) K.cyl({ x: 1072 + i * 7, y: 460, z: -110 + (i % 3) * 20, r: 5, h: 470, col: '#2a5a3a', tex: 'leaves', tile: 40 });
      for (let i = 0; i < 26; i++) K.sphere({ x: 1080 + M3.hsh(i) * 50, y: 40 + i * 16, z: -130 + M3.hsh(i * 3) * 80, r: 9 + M3.hsh(i * 5) * 5, sy: 1.4, col: '#e8f0e0', rough: 0.6 });
    } else {
      for (let i = 0; i < 12; i++) { const y = 60 + i * 34, side = i % 2 ? 1 : -1; K.cyl({ x: 1100 + side * 90, y: y + 30, z: -150, r: 4, h: 60, col: '#2a5a3a' }); K.sphere({ x: 1100 + side * 90, y, z: -130, r: 14, sy: 0.5, col: '#fff6ff', glow: 1.8, emissive: '#cfe8ff', cast: false }); }
    }
    // the glass display case with the Rose
    // (set back: on the walking line the player stood inside the case to take the Rose)
    K.box({ x: 1420, y: 460, w: 140, h: 70, d: 90, z: -78, col: HC.woodD, tex: 'planks', r: 4 });
    K.box({ x: 1420, y: 390, w: 130, h: 140, d: 84, z: -78, mat: hollowGhostMat('#cfeeff', 0.18, 0.4), cast: false });
    K.box(hollowBrass({ x: 1420, y: 250, w: 136, h: 6, d: 90, z: -78 }));
    K.glow({ x: 1440, y: 380, z: -20, r: 80, col: '#ffb8d8', opacity: 0.5, pulse: 2, when: () => !has('hollow_rose') && !F('hollow_rose_placed') });
    // potting tables and shelves (platforms), pots and plants
    K.box({ x: 380, y: 460, w: 170, h: 100, d: 90, z: -46, col: HC.wood, tex: 'planks', r: 3 });
    K.box({ x: 545, y: 460, w: 20, h: 180, d: 20, z: -30, col: HC.woodD }); K.box({ x: 545, y: 296, w: 140, h: 16, d: 80, z: -30, col: HC.wood, tex: 'planks' });
    K.box({ x: 335, y: 216, w: 180, h: 16, d: 70, z: -200, col: HC.wood, tex: 'planks' }); for (const x of [260, 410]) K.box({ x, y: 230, w: 10, h: 30, d: 10, z: -200, col: HC.woodD }); K.box({ x: 335, y: 216, w: 180, h: 16, d: 60, z: -40, col: HC.wood, tex: 'planks' });
    const pot = (x, y, z, s, col) => { K.lathe({ x, y, z, pts: [[0, 0], [12 * s, 0], [16 * s, -26 * s], [0, -26 * s]], col: '#a85a3a' }); for (let i = 0; i < 4; i++) K.sphere({ x: x + (i - 1.5) * 8 * s, y: y - 36 * s - (i % 2) * 10 * s, z, r: 12 * s, col: col || '#2f6a4a', tex: 'leaves' }); };
    for (const [x, y, z] of [[330, 360, -36], [420, 360, -56], [500, 280, -20], [590, 280, -30], [180, 460, -150], [620, 460, -150], [1250, 460, -160], [1560, 460, -150]]) pot(x, y, z, 1.1, M3.hsh(x) < 0.3 ? '#4a7a3a' : undefined);
    // a giant snapping-plant (asleep), hanging baskets, watering can
    K.sphere({ x: 200, y: 400, z: -60, r: 40, sy: 0.7, col: '#4a8a3a', tex: 'leaves' }); K.sphere({ x: 200, y: 370, z: -40, r: 22, sy: 0.6, col: '#c84a6a' });
    for (const x of [400, 900, 1300]) { K.rope({ pts: [[x, 40, -60], [x, 160, -60]], r: 1.5 }); K.sphere({ x, y: 175, z: -60, r: 24, sy: 0.6, col: '#a85a3a' }); for (let i = 0; i < 5; i++) K.sphere({ x: x + (i - 2) * 10, y: 190 + (i % 2) * 14, z: -50, r: 9, col: '#3a7a4a', tex: 'leaves' }); }
    K.cyl({ x: 680, y: 460, z: -64, r: 14, h: 26, col: '#7a8a9a', metal: 0.6 });
    // the dropped silk hanky (pollen-yellow in one corner) that the "Dropped Hanky" prompt points at
    { const hk = K.box({ x: 640, y: 460, w: 30, h: 2.5, d: 24, z: -30, col: '#f4f0e4', rough: 0.6, cast: false }); hk.rotation.y = 0.5; const pl = K.box({ x: 646, y: 459.4, w: 12, h: 2, d: 10, z: -26, col: '#f0d24a', rough: 0.8, cast: false }); pl.rotation.y = 0.5; }
    hollowDoor3d(K, 100, 460, -210, { w: 90, h: 160, col: '#3a5a4a' });
    K.motes({ x1: 600, x2: 1600, y1: 100, y2: 440, z1: -200, z2: 80, n: 50, kind: 'float', size: 5, col: '#ffe9b0', opacity: 0.7 });
    K.motes({ x1: 0, x2: 1700, y1: 200, y2: 440, z1: -200, z2: 80, n: 30, kind: 'float', size: 7, col: '#c8ff9a', opacity: 0.8 });
    hollowFog(K, 0, 1700, { n: 30, op: 0.1, col: '#9ad8c8' });
    hollowGhostWalls3d(K, this);
    hollowInk3d(K, 960, 330, -180, 'Moonflowers only open for moonlight. So do I, frankly. — E.');
  },
});
function hollowMirrorPuzzle() {
  const N = 6, M = 4, S_ = 80, OX = 80, OY = 70;
  const fixed = { pots: [[3, 0], [2, 3]], target: [5, 3], start: 1 };
  const trace = (st) => {
    let x = fixed.start, y = -1, dx = 0, dy = 1; const path = [[x, y]];
    for (let k = 0; k < 40; k++) {
      x += dx; y += dy; path.push([x, y]);
      if (x < 0 || y < 0 || x >= N || y >= M) return { path, hit: false };
      if (fixed.pots.some(([a, b]) => a === x && b === y)) return { path, hit: false, blocked: true };
      if (x === fixed.target[0] && y === fixed.target[1]) return { path, hit: true };
      const m = st.mir.find((q) => q.x === x && q.y === y);
      if (m) { if (m.s === '/') [dx, dy] = [-dy, -dx]; else [dx, dy] = [dy, dx]; }
    }
    return { path, hit: false };
  };
  return { title: 'Moon Mirrors', w: 640, h: 420, solvedFlag: 'hollow_mirrors', already: 'The moonflowers are already open.',
    hint: 'Click a mirror to turn it. Light bounces off a mirror at the same angle it hits it. Get the moonbeam to the moonflowers!',
    init: () => ({ mir: [{ x: 1, y: 1, s: '/' }, { x: 4, y: 1, s: '/' }, { x: 4, y: 3, s: '/' }, { x: 2, y: 2, s: '\\' }] }),
    draw(c, st, t) {
      c.fillStyle = '#0c1a24'; c.fillRect(0, 0, 640, 420);
      for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { c.fillStyle = (i + j) % 2 ? '#1a2a34' : '#16242e'; c.fillRect(OX + i * S_, OY + j * S_, S_, S_); }
      c.strokeStyle = '#3a5a5a'; c.lineWidth = 3; c.strokeRect(OX, OY, N * S_, M * S_);
      for (const [a, b] of fixed.pots) { const x = OX + a * S_ + 40, y = OY + b * S_ + 50; c.beginPath(); c.moveTo(x - 20, y - 14); c.lineTo(x + 20, y - 14); c.lineTo(x + 14, y + 20); c.lineTo(x - 14, y + 20); c.closePath(); fs(c, '#a85a3a'); for (let k = -1; k <= 1; k++) { circ(c, x + k * 12, y - 24, 11); fs(c, '#3a7a4a'); } }
      const [tx, ty] = fixed.target, tX = OX + tx * S_ + 40, tY = OY + ty * S_ + 40, res = trace(st);
      for (let k = 0; k < 5; k++) { const a = k / 5 * TAU + (res.hit ? t : 0); ell(c, tX + Math.cos(a) * 14, tY + Math.sin(a) * 14, res.hit ? 16 : 9, res.hit ? 9 : 6, a); fs(c, res.hit ? '#fff6ff' : '#cfd8c8', 2); }
      circ(c, tX, tY, 7); fs(c, res.hit ? '#ffd25a' : '#8a9a6a', 2);
      c.fillStyle = '#cfe8ff'; c.font = '700 13px Nunito'; c.textAlign = 'center'; c.fillText('moonflowers', tX, tY + 44);
      c.fillText('moonlight', OX + fixed.start * S_ + 40, OY - 34);
      // the beam
      c.strokeStyle = `rgba(220,240,255,${0.75 + Math.sin(t * 6) * 0.15})`; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath();
      res.path.forEach(([a, b], i) => { const x = OX + a * S_ + 40, y = b < 0 ? OY - 20 : OY + b * S_ + 40; (i ? c.lineTo : c.moveTo).call(c, x, y); }); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 2; c.stroke();
      for (const m of st.mir) { const x = OX + m.x * S_ + 40, y = OY + m.y * S_ + 40; c.save(); c.translate(x, y); c.rotate(m.s === '/' ? -Math.PI / 4 : Math.PI / 4); rr(c, -34, -6, 68, 12, 4); fs(c, '#d0a650'); c.fillStyle = '#e8f4ff'; c.fillRect(-30, -3, 60, 6); c.restore(); }
      if (res.hit) { c.fillStyle = '#ffd25a'; c.font = '800 18px Nunito'; c.fillText('The moonflowers are opening!', 320, 404); }
    },
    click(x, y, st) { const i = Math.floor((x - OX) / S_), j = Math.floor((y - OY) / S_); const m = st.mir.find((q) => q.x === i && q.y === j); if (m) { m.s = m.s === '/' ? '\\' : '/'; sfx('click'); } },
    check: (st) => trace(st).hit,
    onSolve() { sfx('magic'); say([[null, 'The moonbeam bounces from mirror to mirror and lands on the vines. One by one, the white buds open like tiny lanterns… and the vines pull back, rustling, to the walls.'], ['me', 'Angle in, angle out. Just like a ball off a wall!']]); },
  };
}

// ---------- 12. The Hedge Maze ----------
const HOLLOW_MAZE_CP = [1960, 2380, 2860, 3080];
function hollowHoundHazard() {
  return { x: -500, y: 460, dir: 1, run: 1, vis: 0, update() { const C = STORY.chase; if (C && scene && scene.id === 'hollow_maze') { this.x = C.x; this.vis = 1; } else this.vis = 0; },
    draw(c) { if (!this.vis) return; c.save(); c.translate(this.x, this.y); hollowHound2D(c); c.restore(); },
    model3d(K, h) { const upd = hollowHound3d(K, h); const g = K.group({}); return (t, dt, hz) => { if (g.parent) g.parent.visible = !!hz.vis; upd(t, dt, hz); }; } };
}
function hollowMazeArch(ok, x, label) {
  if (cutActive()) return;
  sfx('whoosh');
  if (ok) { goScene('hollow_maze', { x, y: 460 }); setTimeout(() => toast(label || 'Through the arch… the path goes on!'), 700); }
  else { goScene('hollow_maze', { x, y: 460 }); setTimeout(() => toast('The hedges rustle and shuffle… you’re back where you started this stretch.'), 700); }
}
hollowScene({
  id: 'hollow_maze', name: 'The Hedge Maze', w: 3400, ground: 'grass', floorZ: [-360, 150], noWater: true, music: 'hollow',
  grounds: [[0, 2440, 460], [2820, 3400, 460]],
  kill: [[2440, 2820, 490, '#3a5a6a']],
  plats: [
    { x: 2465, y: 440, w: 72, crumble: 0.5, model3d: (K, p) => hollowLily3d(K, p) },
    { x: 2585, y: 440, w: 72, crumble: 0.5, model3d: (K, p) => hollowLily3d(K, p) },
    { x: 2705, y: 440, w: 72, crumble: 0.5, model3d: (K, p) => hollowLily3d(K, p) },
    { x: 3080, y: 380, w: 80, model3d: hollowNoop },
  ],
  walls: [
    { x1: 700, x2: 720, top: -600 }, { x1: 1240, x2: 1260, top: -600 }, { x1: 1700, x2: 1720, top: -600 },
    { x1: 1860, x2: 1880, top: -600, ghost: true, d3: 160 },
    { x1: 2040, x2: 2060, top: -600, cond: () => !has('hollow_brooch') && !F('hollow_brooch_placed') },
    { x1: 2250, x2: 2300, top: 400 }, { x1: 2980, x2: 3040, top: 390 }, { x1: 3180, x2: 3240, top: 320 },
  ],
  exits: { left: { to: 'hollow_grounds', spawn: { x: 2380, y: 460 } }, right: { to: 'hollow_grounds', spawn: { x: 2380, y: 460 }, cond: () => !STORY.chase } },
  hazards: () => [hollowHoundHazard()],
  actors: [
    { name: 'Rhyme Stone', x: 300, y: 460, w: 90, h: 110, read: { title: 'A mossy stone', style: 'sign', text: '“Left at the lion,\nright at the rose,\nunder the owl\nwherever it goes.”\n— M.H. (who got lost twice, so listen to her)' } },
    { name: 'Lion Topiary', x: 600, y: 460, w: 90, h: 180, passive: true },
    { name: 'Left Arch', x: 520, y: 460, w: 70, h: 170, hint: 'Go in: Left Arch', talk: () => hollowMazeArch(true, 800, 'Left at the lion! The path goes on.') },
    { name: 'Right Arch', x: 670, y: 460, w: 70, h: 170, hint: 'Go in: Right Arch', talk: () => hollowMazeArch(false, 150) },
    { name: 'Rose Topiary', x: 1120, y: 460, w: 90, h: 180, passive: true },
    { name: 'Left Arch ', x: 1040, y: 460, w: 70, h: 170, hint: 'Go in: Left Arch', talk: () => hollowMazeArch(false, 800) },
    { name: 'Right Arch ', x: 1190, y: 460, w: 70, h: 170, hint: 'Go in: Right Arch', talk: () => hollowMazeArch(true, 1340, 'Right at the rose! Deeper in…') },
    { name: 'Owl Topiary', x: 1560, y: 460, w: 90, h: 200, passive: true },
    { name: 'Arch Under the Owl', x: 1560, y: 460, w: 80, h: 160, hint: 'Go in: Arch Under the Owl', talk: () => hollowMazeArch(true, 1800, 'Under the owl! You can see the gazebo!') },
    { name: 'Side Arch', x: 1660, y: 460, w: 60, h: 170, hint: 'Go in: Side Arch', talk: () => hollowMazeArch(false, 1340) },
    { name: 'Gazebo Bell', x: 2000, y: 460, w: 60, h: 150, cond: () => S.stamps.includes('hollow') && !STORY.chase, talk: () => say([[null, 'A little brass bell hangs in the gazebo. Ring it to race the hound again?'], { choices: [['Ring it!', [() => hollowSprintStart()]], ['Not now', []]] }]) },
  ],
  pickups: [
    { key: 'hollow_brooch_pick', item: 'hollow_brooch', x: 1960, y: 395, onGet() { hollowHoundChase(); } },
    { key: 'secret_hollow_maze', x: 1450, y: 420, secret: true, draw(c) { c.translate(-32, -34); hollowGhostIcon(c, 0.6, '#c8a0ff'); } },
    { key: 'hollow_mc1', coin: 5, x: 400, y: 420 }, { key: 'hollow_mc2', coin: 5, x: 900, y: 420 }, { key: 'hollow_mc3', coin: 5, x: 2275, y: 360 }, { key: 'hollow_mc4', coin: 5, x: 3010, y: 350 },
  ],
  onEnter() {
    // you hold the brooch but never got away: the chase was cut short (a reload). Start it again from the gazebo.
    if ((has('hollow_brooch') || F('hollow_brooch_placed')) && !F('hollow_maze_escaped') && !S.stamps.includes('hollow')) setTimeout(() => { if (scene && scene.id === 'hollow_maze' && !STORY.chase && !cutActive() && !dlg) { P.x = 1960; P.y = 460; P.vx = 0; P.vy = 0; snapCamera(); hollowHoundChase(false, true); } }, 400);
  },
  update() {
    const C = STORY.chase;
    for (const p of this.plats) if (p.crumble && p.gone > 1.3) p.gone = 1.3;
    if (C) { for (const cp of HOLLOW_MAZE_CP) if (P.x > cp + 20 && lastEntry.x < cp) lastEntry = { x: cp, y: 460 }; }
    if (!C && !S.collected.hollow_brooch_pick && Math.random() < 0.002) sfx('whistle');
  },
  set3d(K) {
    hollowNight(K, { moonX: 700, moonY: 40, hillH: 200 });
    // tall hedge walls behind and low hedges in front
    hollowHedge3d(K, -300, 3700, 460, -330, 260, 120);
    hollowHedge3d(K, -300, 2440, 506, 200, 50, 60);   // (36 lower: it used to cut every figure off at the shins)
    hollowHedge3d(K, 2820, 3700, 506, 200, 50, 60);
    // the blocking hedges between stretches (with the fork arches cut into the back hedge)
    for (const x of [710, 1250, 1710]) K.box({ x, y: 460, w: 26, h: 300, d: 300, z: -60, col: HC.hedge, tex: 'leaves', tile: 70, r: 11, rough: 1 });   // as wide as the wall it stands for: at 60 wide it swallowed half the player
    const arch = (x, w = 70, h = 170) => { K.extrude({ pts: hollowArchPts(x, 460, w, h), d: 20, z: -262, col: '#0a0810', cast: false }); K.glow({ x, y: 400, z: -250, r: 60, col: '#8a9aff', opacity: 0.2 }); };
    arch(520); arch(670); arch(1040); arch(1190); arch(1560, 80, 160); arch(1660, 60);
    // the mossy rhyme stone at the way in (there was a "Read" prompt here and no stone)
    K.box({ x: 300, y: 460, w: 62, h: 78, d: 20, z: -84, col: '#6c6880', tex: 'stone', tile: 40, r: 7, rz: 0.05 });
    K.box({ x: 298, y: 386, w: 54, h: 9, d: 24, z: -84, col: '#3e7a50', tex: 'leaves', tile: 30, r: 4, rz: 0.05, cast: false });
    K.picture({ x: 300, y: 426, z: -73.4, w: 46, h: 46, alpha: true, res: 3, key: 'hollow_rhymestone', draw(c, w, h) { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(30,26,44,.75)'; c.lineWidth = 1.6; c.lineCap = 'round'; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(6 + (i % 2) * 3, 8 + i * 10); c.lineTo(w - 7 - ((i + 1) % 2) * 6, 8 + i * 10); c.stroke(); } } }).rotation.z = -0.05;
    // topiaries: a lion, a rose and an owl
    const tp = (x, z, parts) => { const g = K.group({ x, y: 460, z }); K.into(g, () => { K.box({ x: 0, y: 0, w: 60, h: 30, d: 60, col: HC.stone }); for (const [px, py, r, sx, sy] of parts) K.sphere({ x: px, y: py, r, sx: sx || 1, sy: sy || 1, col: HC.hedgeL, tex: 'leaves', ico: 2 }); }); };
    tp(600, -200, [[0, -60, 34, 1.4, 0.8], [30, -100, 26], [30, -124, 30, 1, 0.7], [-36, -70, 12], [44, -96, 8]]);
    tp(1120, -200, [[0, -70, 12, 0.6, 2.5], [0, -130, 30], [-18, -120, 18], [18, -120, 18], [0, -150, 18]]);
    tp(1560, -230, [[0, -200, 32, 1, 1.3], [0, -250, 24], [-14, -270, 8], [14, -270, 8]]);
    for (const k of [-1, 1]) K.sphere({ x: 1560 + k * 10, y: -250 + 460, z: -208, r: 6, col: '#ffd25a', glow: 2, cast: false });
    K.box({ x: 1560, y: 460, w: 90, h: 200, d: 60, z: -240, col: HC.hedge, tex: 'leaves', tile: 60 });
    // the gazebo at the heart
    const gz = K.group({ x: 1960, y: 460, z: -152 });   // behind the walking line (its floor and front post used to cross it)
    K.into(gz, () => { K.cyl({ x: 0, y: 0, r: 110, h: 14, col: HC.stone, tex: 'stone', seg: 8 }); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; K.cyl({ x: Math.cos(a) * 96, y: -14, z: Math.sin(a) * 96, r: 5, h: 190, col: '#dcd4e8' }); } K.cone({ x: 0, y: -204, r: 130, h: 80, seg: 8, col: HC.roof }); K.cyl(hollowBrass({ x: 0, y: -60, r: 26, h: 6 })); K.box({ x: 0, y: -14, w: 30, h: 60, d: 30, col: '#dcd4e8' }); });
    const bell = K.group({ x: 2000, y: 280, z: -132, dynamic: true }); K.into(bell, () => K.lathe({ x: 0, y: 0, z: 0, pts: [[0, -20], [8, -18], [10, -6], [14, 0], [0, 0]], ...hollowBrass({}) })); K.anim((t) => { bell.rotation.z = Math.sin(t * 2) * 0.1; });
    K.glow({ x: 1960, y: 395, z: 20, r: 90, col: '#cfe0ff', opacity: 0.6, pulse: 2, when: () => !has('hollow_brooch') && !F('hollow_brooch_placed') });
    // the gardener’s gate (opens once you hold the brooch)
    const gate = K.group({ x: 2050, y: 460, z: 0, dynamic: true });
    K.into(gate, () => { for (let i = 0; i < 5; i++) { K.cyl({ x: 0, y: 0, z: -60 + i * 30, r: 3, h: 220, col: HC.iron, metal: 0.6 }); } K.box({ x: 0, y: -110, w: 6, h: 6, d: 150, col: HC.iron }); });
    K.anim((t, dt) => { const open = has('hollow_brooch') || F('hollow_brooch_placed'); gate.position.z += ((open ? -260 : 0) - gate.position.z) * Math.min(1, dt * 2); });
    // the back path: hedge stump, lily pond, fallen statue, garden wall
    K.box({ x: 2275, y: 460, w: 56, h: 60, d: 80, z: -45, col: HC.hedgeL, tex: 'leaves', tile: 40, r: 10 });
    K.box({ x: 2630, y: 530, w: 380, h: 48, d: 300, z: -80, col: '#1a2a2a', rough: 1 });
    K.water({ x1: 2440, x2: 2820, y: 476, z1: -300, z2: 140, col: '#2a4a5a', amp: 2, deep: false });
    for (let i = 0; i < 10; i++) K.sphere({ x: 2460 + M3.hsh(i) * 340, y: 474, z: -240 + M3.hsh(i * 3) * 300, r: 16, sy: 0.12, col: '#3a7a4a', cast: false });
    const st = K.group({ x: 3010, y: 460, z: 0, rz: 0.15 }); K.into(st, () => { K.box({ x: 0, y: 0, w: 70, h: 64, d: 100, col: '#8a86a0', tex: 'stone' }); K.sphere({ x: 30, y: -40, r: 26, col: '#8a86a0' }); });
    K.box({ x: 3120, y: 460, w: 90, h: 80, d: 50, z: -34, col: HC.stone, tex: 'stone' });
    K.box({ x: 3210, y: 460, w: 64, h: 140, d: 220, z: -60, col: '#5a4a4a', tex: 'brick', tile: 40 });
    K.sign({ x: 3330, y: 460, z: -100, w: 130, h: 34, postH: 80, text: 'GARDENS →', col: '#3a2a20', ink: '#ffd9a0', size: 16 });
    for (const [x, z] of [[300, -160], [1000, -160], [1800, -170], [2400, -120], [3300, -140]]) K.lamp({ x, y: 460, z, h: 130, col: HC.iron, glass: '#bfffb0', lightCol: '#9cff9a', int: 1.1, dist: 320 });
    hollowFog(K, -300, 3700, { n: 120, op: 0.24, h: 120 });
    K.motes({ x1: 0, x2: 3400, y1: 220, y2: 440, z1: -300, z2: 120, n: 70, kind: 'float', size: 6, col: '#c8ff9a', opacity: 0.85 });
    hollowGhostWalls3d(K, this);
  },
});
function hollowLily3d(K, p) { const g = K.group({ x: p.w / 2, y: 0, z: 0 }); K.into(g, () => { K.cyl({ x: 0, y: 8, r: p.w / 2 + 8, h: 8, col: '#3a8a4a', seg: 18 }); K.box({ x: p.w / 2 - 6, y: 1, w: 18, h: 2, d: 3, col: '#1a2a2a', cast: false }); K.sphere({ x: -6, y: -6, z: 6, r: 8, sy: 0.7, col: '#ffd6ea' }); }); }
function hollowHoundChase(sprint, resume) {
  if (STORY.chase || cutActive()) return;
  cutscene([
    { do: () => { shake(8, 0.8); sfx('crack'); } },
    { say: sprint ? [[null, 'DING! From somewhere in the hedges: “AROOO! …Ready when you are! Woof!”']] : resume ? [[null, 'Two green eyes. A shaggy grey shape the size of a pony. A howl like a foghorn with a cold.'], ['The Phantom Hound', 'AROOOOOOOO!'], ['me', 'RUN!']] : [[null, 'The moment you lift the brooch, the gardener’s gate creaks open… and behind you, the hedges SHAKE.'], [null, 'Two green eyes. A shaggy grey shape the size of a pony. A howl like a foghorn with a cold.'], ['The Phantom Hound', 'AROOOOOOOO!'], ['me', 'RUN!']] },
  ], () => {
    HO.chaseT0 = T; lastEntry = { x: P.x, y: 460 }; setMusic('hollow_chase');
    startChase({ x: P.x - 460, dir: 1, speed: 235, accel: 8, max: 282, gap: 480, reach: 46, end: 3262, name: 'The Phantom Hound',
      onCaught() { const C = STORY.chase; P.x = lastEntry.x; P.y = 460; P.vx = 0; P.vy = 0; if (C) { C.x = P.x - 520; C.t = 0; } snapCamera(); toast('The hound grabbed your sleeve! Back a few steps — keep running!'); return true; },
      onEscape() { hollowHoundEscaped(!!sprint); } });
  });
}
function hollowHoundEscaped(sprint) {
  const secs = Math.round((T - HO.chaseT0) * 10) / 10;
  setMusic('hollow');
  if (sprint || S.stamps.includes('hollow')) {
    const best = getF('hollow_sprint_best', 0); if (!best || secs < best) S.flags.hollow_sprint_best = secs;
    if (secs < 7) { setF('hollow_sprint'); toast(`Hound Sprint: ${secs}s! Bonus complete!`); } else toast(`Hound Sprint: ${secs}s. Try for under 7! (Ghost Step makes you faster.)`);
    if (!F('hollow_maze_escaped')) { setF('hollow_maze_escaped'); badge('hollow_houndout'); }   // a save that missed the first escape still earns its badge
    saveGame(); return;
  }
  cutscene([
    { do: () => { sfx('splash'); splash(2700, 470, '#7fa8d8'); shake(5, 0.4); } },
    { say: [[null, 'You vault the garden wall. Behind you: a skid, a yelp, and an ENORMOUS splash.'], ['The Phantom Hound', '…woof. I’m wet. Brine, I’m WET.'], ['me', 'Phantom hounds don’t complain about being wet. That’s a guy in a suit!']] },
  ], () => { setF('hollow_maze_escaped'); badge('hollow_houndout'); snapPhoto('Ruff night', 'hollow_maze'); S.flags.hollow_sprint_best = secs; saveGame(); });
}
function hollowSprintStart() { if (STORY.chase) return; P.x = 1960; P.y = 460; snapCamera(); hollowHoundChase(true); }

// ---------- 13. The Family Crypt ----------
const HOLLOW_TOMBS = [
  ['Lord Percival Hollowmoor', '1801–1879', 'He painted portraits. Badly. With peepholes.'],
  ['Agatha Hollowmoor', '1830–1911', 'Grew the first moonflower. Talked to it every day. It never once replied.'],
  ['Bartholomew “Bongo” Hollowmoor', '1845–1931', 'Twelve bongs at twelve o’clock, sixty years running. The bats moved out in protest.'],
  ['Mabel Hollowmoor', '1850–1940', 'Planted the hedge maze. Got lost in it twice. Worth it.'],
  ['Lady Elspeth Hollowmoor', '1862–1935', 'Keeper of the Starwell. Still keeping.'],
  ['Wisp, a small white kitten', '1931–1937', 'Champion of hide-and-seek. Still winning. (Try up high.)'],
];
function hollowCoffin(name) {
  if (name === 'Bartholomew') {
    if (has('hollow_clapper') || F('hollow_clapper_placed')) { say([[null, 'Great-Uncle Bartholomew’s coffin. Empty now, except for a note in curly writing: “Ring it loud. — B.”']]); return; }
    say([[null, 'The lid slides aside with a grinding groan. Inside, wrapped in a bell-ringer’s scarf: a heavy silver bell clapper.'], () => give('hollow_clapper'), ['me', 'The Silver Bell Clapper! Thank you, Great-Uncle Bongo.'], [null, 'Somewhere far above, very faintly, a bell rings once. DONG.']]);
    return;
  }
  const gag = { Mabel: 'Hedge clippings. A LOT of hedge clippings. And a very old map of the maze with “I GIVE UP” written on it.', Percival: 'A painting of a horse. It has five legs. Lord Percival has signed it proudly.', Agatha: 'A dried moonflower and a note: “Talk to it. It gets lonely.”' }[name];
  say([[null, gag], ['me', 'Not this one. Who rang the noon bell?']]);
}
hollowScene({
  id: 'hollow_crypt', name: 'The Family Crypt', w: 1900, ground: 'stone', inside: true, dark: true, playerLight: 240, floorZ: [-220, 140],
  grounds: [[0, 1900, 460]],
  plats: [{ x: 520, y: 360, w: 90, model3d: hollowNoop }, { x: 640, y: 270, w: 320, model3d: hollowNoop }],
  walls: [{ x1: 880, x2: 896, top: -600, bot: 282, ghost: true, d3: 100 }, { x1: 1180, x2: 1200, top: -600, ghost: true, d3: 160 }],
  lights: () => [[150, 360, 160, '#ffb860'], [470, 360, 150, '#ffb860'], [790, 286, 120, '#5c8794'], [1050, 360, 160, '#ffb860'], [1400, 360, 170, '#9fe8ff'], [1700, 360, 170, '#ffb860']],
  hazards: () => [Object.assign(flyer(420, 260, 140, 30, 1.1, () => { }, 16, 0), { model3d: hollowBatModel }), Object.assign(flyer(1060, 300, 90, 40, 1.4, () => { }, 16, 2), { model3d: hollowBatModel })],
  actors: [
    hollowDoor('Steps Up', 100, 460, 'hollow_grounds', { x: 1010, y: 460 }),
    ...HOLLOW_TOMBS.map(([n, d, e], i) => ({ name: n.split(' ')[0] === 'Lady' ? 'Lady Elspeth’s Tomb' : n.split(',')[0], x: 260 + i * 140, y: 460, w: 100, h: 110, hint: 'Read: Tomb', read: { title: n, style: 'sign', text: `${d}\n“${e}”` } })),
    { name: 'Mabel’s Coffin', x: 1320, y: 460, w: 110, h: 90, talk: () => hollowCoffin('Mabel') },
    { name: 'Percival’s Coffin', x: 1470, y: 460, w: 110, h: 90, talk: () => hollowCoffin('Percival') },
    { name: 'Bartholomew’s Coffin', x: 1620, y: 460, w: 110, h: 90, talk: () => hollowCoffin('Bartholomew') },
    { name: 'Agatha’s Coffin', x: 1770, y: 460, w: 110, h: 90, talk: () => hollowCoffin('Agatha') },
    hollowInk(6, 1100, 460, 'My own tomb is the fifth one along. Lovely stonework. Terrible view. — E.'),
  ],
  pickups: [
    { key: 'secret_hollow_wisp', x: 930, y: 232, secret: true, draw(c) { c.globalAlpha = 0.85; ell(c, 0, 4, 16, 11); fs(c, '#e6f6ff'); circ(c, 12, -8, 10); fs(c, '#e6f6ff'); c.beginPath(); c.moveTo(6, -14); c.lineTo(8, -24); c.lineTo(13, -16); c.moveTo(14, -16); c.lineTo(19, -24); c.lineTo(20, -13); fs(c, '#e6f6ff'); c.globalAlpha = 1; c.fillStyle = INK; circ(c, 9, -9, 1.6); c.fill(); circ(c, 16, -9, 1.6); c.fill(); }, onGet() { givePet('hollow_wisp'); badge('hollow_wisp'); say([['me', 'A ghost KITTEN! Hello, Wisp. You win hide-and-seek.'], [null, 'Wisp purrs like a chilly breeze and floats onto your shoulder. (Change pets in your Journal.)']]); } },
    { key: 'hollow_cc1', coin: 5, x: 700, y: 235 }, { key: 'hollow_cc2', coin: 5, x: 800, y: 235 }, { key: 'hollow_cc3', coin: 5, x: 1100, y: 420 }, { key: 'hollow_cc4', coin: 5, x: 1540, y: 420 },
  ],
  env3d: { sky: ['#06050c', '#0c0814'], fog: ['#0c0a14', 800, 2800], hemi: ['#5a5a9a', '#101018', 0.32] },
  set3d(K) {
    K.sky(['#06050c', '#0c0814']);
    // vaulted stone: back wall, arches, pillars
    K.box({ x: 950, y: 480, w: 2400, h: 560, d: 40, z: -210, col: '#4a4660', tex: 'stone', tile: 60 });
    K.box({ x: 950, y: 40, w: 2400, h: 120, d: 400, z: 0, col: '#16121e', cast: false });
    // (every 280 from x 50: that puts a pillar in every other gap between the tomb plaques. Every 300 from 0, one stood across Lord Percival's.)
    for (let x = -230; x <= 2010; x += 280) { K.box({ x, y: 460, w: 44, h: 440, d: 50, z: -170, col: '#5a5670', tex: 'stone', tile: 40 }); }
    for (let x = -230; x < 2010; x += 280) { const pts = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI; pts.push([x + 140 - Math.cos(a) * 140, 110 - Math.sin(a) * 60]); } pts.push([x + 280, 40], [x, 40]); K.extrude({ pts, d: 30, z: -175, col: '#5a5670', tex: 'stone', tile: 40 }); }
    // tombs with engraved plaques
    HOLLOW_TOMBS.forEach(([n, d, e], i) => { const x = 260 + i * 140; K.box({ x, y: 400, w: 110, h: 120, d: 20, z: -186, col: '#6a6680', tex: 'stone', tile: 40, r: 3 }); K.picture({ x, y: 340, z: -175, w: 96, h: 100, key: 'hollow_tomb' + i, draw(c, w, h) { c.fillStyle = '#7a768e'; c.fillRect(0, 0, w, h); c.strokeStyle = '#4a4660'; c.lineWidth = 2; c.strokeRect(4, 4, w - 8, h - 8); c.fillStyle = '#2a2638'; c.textAlign = 'center'; c.font = '700 9px Georgia, serif'; const parts = n.replace('“Bongo” ', '').split(' '); c.fillText(parts.slice(0, Math.ceil(parts.length / 2)).join(' '), w / 2, 22); c.fillText(parts.slice(Math.ceil(parts.length / 2)).join(' '), w / 2, 34); c.font = '700 9px Georgia'; c.fillText(d, w / 2, 50); if (i === 2) { c.beginPath(); c.moveTo(w / 2 - 10, 82); c.quadraticCurveTo(w / 2 - 9, 62, w / 2, 62); c.quadraticCurveTo(w / 2 + 9, 62, w / 2 + 10, 82); c.closePath(); c.fill(); } else if (i === 5) { c.beginPath(); c.arc(w / 2, 74, 8, 0, TAU); c.fill(); c.beginPath(); c.moveTo(w / 2 - 7, 69); c.lineTo(w / 2 - 5, 60); c.lineTo(w / 2 - 1, 67); c.moveTo(w / 2 + 1, 67); c.lineTo(w / 2 + 5, 60); c.lineTo(w / 2 + 7, 69); c.fill(); } else { c.fillRect(w / 2 - 1.5, 62, 3, 24); c.fillRect(w / 2 - 8, 68, 16, 3); } } }); });
    // the high ledge where Wisp hides, and its ghostly seal
    K.box({ x: 800, y: 296, w: 330, h: 26, d: 80, z: -150, col: '#5a5670', tex: 'stone', tile: 40 });
    K.box({ x: 565, y: 460, w: 90, h: 100, d: 70, z: -60, col: '#6a6680', tex: 'stone', r: 3 });
    for (const x of [700, 820]) { K.lathe({ x, y: 270, z: -150, pts: [[0, 0], [10, 0], [14, -14], [8, -30], [12, -36], [0, -36]], col: '#8a86a0' }); }
    // the inner vault: coffins on biers
    for (const [i, nm] of ['Mabel', 'Percival', 'Bartholomew', 'Agatha'].entries()) { const x = 1320 + i * 150; K.box({ x, y: 460, w: 120, h: 40, d: 70, z: -60, col: '#5a5670', tex: 'stone' }); K.box({ x, y: 420, w: 110, h: 46, d: 60, z: -60, col: i === 2 ? '#5a3a2a' : '#4a3428', tex: 'planks', tile: 40, r: 6 }); K.sign({ x, y: 360, z: -20, w: 96, h: 22, text: nm.toUpperCase(), col: '#3a3650', ink: '#d8d4e8', size: 12 }); }
    K.box({ x: 1620, y: 372, w: 20, h: 6, d: 40, z: -60, col: '#b08a3a', metal: 0.6 });
    K.rope({ pts: [[1620, 40, -100], [1615, 200, -100], [1622, 330, -100]], r: 3, col: '#c9a46a' });
    // candles, urns, roots, glowing mushrooms
    for (const [x, y, z] of [[150, 460, -150], [470, 460, -150], [1050, 460, -150], [1250, 460, -140], [1700, 460, -150], [760, 270, -130]]) hollowCandle(K, x, y, z, { h: 30 });
    for (let i = 0; i < 14; i++) K.sphere({ x: 60 + i * 135, y: 456, z: -150 + M3.hsh(i) * 40, r: 6 + M3.hsh(i * 3) * 5, sy: 0.6, col: '#9cffd0', glow: 1.6, cast: false });
    for (let i = 0; i < 6; i++) K.rope({ pts: [[200 + i * 300, 60, -150], [210 + i * 300, 140, -140], [196 + i * 300, 220, -150]], r: 4, col: '#3a2a24' });
    hollowCobweb3d(K, 30, 90, -180, 1.4); hollowCobweb3d(K, 1870, 90, -180, 1.3, true);
    hollowDoor3d(K, 100, 460, -190, { w: 90, h: 150, col: '#3a3650' });
    hollowFog(K, 0, 1900, { n: 50, op: 0.18, h: 60, col: '#6a668a' });
    hollowDust(K, 0, 1900, { col: '#cfd8ff', n: 40 });
    hollowGhostWalls3d(K, this);
    hollowInk3d(K, 1100, 360, -170, 'My own tomb is the fifth one along. Lovely stonework. Terrible view. — E.');
  },
});
function hollowBatModel(K, h) {
  const g = K.group({ dynamic: true }), wings = [];
  K.into(g, () => { K.sphere({ x: 0, y: 0, r: 10, col: '#2a2030' }); for (const k of [-1, 1]) { K.cone({ x: k * 5, y: -12, r: 3, h: 8, col: '#2a2030' }); K.sphere({ x: k * 4, y: -2, z: 8, r: 2, col: '#ff6a5a', glow: 3, cast: false }); const w = K.group({ x: k * 8, y: 0 }); K.into(w, () => K.extrude({ pts: [[0, 0], [k * 26, -10], [k * 34, 4], [k * 22, 2], [k * 14, 8]], d: 2, col: '#3a2a40' })); wings.push(w); } });
  return (t) => { wings.forEach((w, i) => { w.rotation.y = Math.sin(t * 18) * 0.9 * (i ? 1 : -1); }); };
}

// ============================================================
// SCENES 14–15: the bell tower (boss) and the Starwell (epilogue)
// ============================================================
function hollowFinaleStart() {
  cutscene([
    { say: [['Ivy Hollowmoor', 'The Glass Rose! The Moon Brooch! The Bell Clapper! You found them ALL!', { mood: 'happy' }], ['Ivy Hollowmoor', 'Now we just need the Star Key back from that sneezing—']] },
    { do: () => { shake(5, 0.6); sfx('zap'); flash('#cfffd0', 0.5); } },
    { say: [[null, 'Every lamp in the hall flickers. A loudspeaker squeals somewhere high above.'], ['Dash Dazzleby', 'Good EVENING, Squad! Coming to you LIVE from the bell tower of Hollowmoor Manor!'], ['Dash Dazzleby', 'Tonight, at last, I capture the Phantom… on camera… with the help of my brave intern! Who is going to bring me three little heirlooms. Right now.'], ['Dash Dazzleby', 'Or the Star Key goes for a long, long fall out of a very tall window. Stay spooky! ★']] },
    { say: [['Ivy Hollowmoor', 'He’s in the TOWER! The door is upstairs in the gallery, but—', { mood: 'angry' }], ['Mr. Crumbsworth', '—but it appears to be barricaded, Miss. With the good furniture. I am trying very hard to remain calm about the good furniture.'], ['Lady Elspeth', 'Furniture is no match for a ghost, dear. Walk through it.'], ['Lady Elspeth', 'One thing. It’s been ninety years since anyone saw my face. May I choose who gets to see it next?'], ['me', 'You have my word. You stay off camera.'], ['Ivy Hollowmoor', 'I can get into his van with your intern pass. I’ll switch the broadcast to rehearsal until you’re ready.']] },
    { card: ['Chapter 4', 'Don’t Film the Ghost'] },
  ], () => { setF('hollow_finale'); });
}

// ---------- 14. The Bell Tower ----------
const HOLLOW_BOSS_NAME = 'Dash Dazzleby, the Phantom of Hollowmoor';
const hollowBossP = () => getF('hollow_boss', 0);
function hollowPhantomShot(x, y) {
  const dx = P.x - x, dy = (P.y - 60) - y, d = Math.hypot(dx, dy) || 1, sp = 150;
  projectiles.push({ x, y, vx: dx / d * sp, vy: dy / d * sp, r: 22, t: 0, phantom: true,
    update(dt, p) { p.t += dt; p.x += p.vx * dt + Math.sin(p.t * 5) * 30 * dt; p.y += p.vy * dt; if (hitCircle(p.x, p.y, p.r)) { hurt(p.x, 0.7); HO.boss.hurt++; p.dead = true; burst(p.x, p.y, ['#cfffd0', '#9cff9a'], 10); } if (p.t > 5 || p.y > 470) { p.dead = true; burst(p.x, p.y, ['#cfffd0'], 6); } },
    draw(c, p) { c.save(); c.translate(p.x, p.y); c.globalAlpha = 0.85; const g = c.createRadialGradient(0, 0, 2, 0, 0, 34); g.addColorStop(0, 'rgba(220,255,220,.9)'); g.addColorStop(1, 'rgba(140,255,170,0)'); c.fillStyle = g; circ(c, 0, 0, 34); c.fill(); c.translate(-32, -36); hollowGhostIcon(c, 0.8, '#dfffe0'); c.restore(); } });
}
function hollowFogPuff(x, dir) {
  projectiles.push({ x, y: 434, vx: dir * 170, vy: 0, r: 24, t: 0,
    update(dt, p) { p.t += dt; p.x += p.vx * dt; if (hitCircle(p.x, p.y, p.r)) { hurt(p.x, 0.6); HO.boss.hurt++; p.dead = true; } if (p.t > 7 || p.x < 20 || p.x > 1780) p.dead = true; },
    draw(c, p) { c.save(); c.globalAlpha = 0.75; for (let i = 0; i < 4; i++) { circ(c, p.x + (i - 1.5) * 14, p.y - Math.sin(p.t * 6 + i) * 4, 18 + (i % 2) * 6); c.fillStyle = i % 2 ? '#cfd0e8' : '#a8a8c8'; c.fill(); } c.restore(); } });
}
function hollowHoundPatrol() {
  const h = patrol(300, 1650, 460, 240, () => { }, 30);
  return Object.assign(h, { run: 1, vis: 1, model3d(K) { const upd = hollowHound3d(K, h); const g = K.group({}); return (t, dt, hz) => { if (g.parent) g.parent.visible = hollowBossP() === 2 && !HO.bellDrop; hz.dir = hz.dir || 1; upd(t, dt, hz); }; },
    update(dt) { if (hollowBossP() !== 2 || HO.bellDrop) { this.x = -400; return; } if (this.x < 300) this.x = 300; this.x += this.dir * 240 * dt; if (this.x > 1650) { this.x = 1650; this.dir = -1; } if (this.x < 300) { this.x = 300; this.dir = 1; } if (hitCircle(this.x, this.y - 34, 32)) { if (P.hurtT <= 0) HO.boss.hurt++; hurt(this.x); } },
    draw(c) { if (hollowBossP() !== 2) return; c.save(); c.translate(this.x, this.y); if (this.dir < 0) c.scale(-1, 1); hollowHound2D(c); c.restore(); } });
}
hollowScene({
  id: 'hollow_tower', name: 'The Bell Tower', w: 1800, ground: 'floor', inside: true, floorZ: [-250, 140], music: 'hollow_boss',
  grounds: [[0, 1800, 460]],
  plats: [
    { x: 420, y: 370, w: 120, model3d: hollowNoop }, { x: 300, y: 280, w: 110, model3d: hollowNoop }, { x: 100, y: 190, w: 260, model3d: hollowNoop },
    { x: 1380, y: 370, w: 120, model3d: hollowNoop }, { x: 1530, y: 290, w: 110, move: { ax: 0, ay: 40, spd: 1.3 }, model3d: (K, p) => { K.box({ x: p.w / 2, y: 16, w: p.w, h: 16, d: 90, col: HC.woodD, tex: 'planks', tile: 50 }); K.rope({ pts: [[10, 0, 30], [10, -300, 30]], r: 2 }); K.rope({ pts: [[p.w - 10, 0, 30], [p.w - 10, -300, 30]], r: 2 }); } },
    { x: 1600, y: 180, w: 200, model3d: hollowNoop },
  ],
  walls: [{ x1: 250, x2: 266, top: -600, bot: 200, ghost: true, d3: 110, cond: () => hollowBossP() < 1 }],
  hazards: () => [hollowHoundPatrol()],
  actors: [
    hollowDoor('Tower Stairs', 70, 460, 'hollow_gallery', { x: 1690, y: 460 }, { w: 80, h: 150, cond: () => !STORY.boss }),
    { name: 'Dash Dazzleby', x: 1150, y: 240, look: HOLLOW_LOOK.dash, voice: 1.05, fixedFace: true, face: -1, cond: () => F('hollow_finale') && !F('hollow_boss_done'), hideWhen: () => HO.bellDrop > 0.6, talk: () => say([['Dash Dazzleby', rnd(['Can’t talk. LIVE TV. Smile for the Squad!', 'Ooh, you’re persistent. Persistence tests well with audiences.', 'Is it hot in here or is it just my STAR POWER?'])]]) },
    { name: 'Magic Lantern', x: 170, y: 190, w: 90, h: 90, cond: () => hollowBossP() === 0 && F('hollow_boss_started'), talk: () => hollowBossLantern() },
    { name: 'Brine', x: 540, y: 460, look: HOLLOW_LOOK.brine, scale: 0.85, voice: 1.5, cond: () => hollowBossP() === 1, talk: () => say([['Brine', 'MORE FOG! Fog, fog, fog! You can’t catch what you can’t SEE!']]) },
    { name: 'Cistern Valve', x: 1740, y: 180, w: 80, h: 90, cond: () => hollowBossP() === 1, talk: () => hollowBossValve() },
    { name: 'Stage Glass', x: 860, y: 460, w: 110, h: 170, cond: () => hollowBossP() === 2, puzzle: () => F('hollow_director') ? hollowCameraPuzzle() : hollowGlassPuzzle() },
    { name: 'Lady Elspeth', x: 470, y: 460, w: 70, h: 170, hint: 'Talk: Lady Elspeth', voice: 0.9, cond: () => F('hollow_boss_started') && !F('hollow_boss_done'), model3d: hollowElspeth3d, draw: hollowElspeth2D, bubbleY: 270, talk: () => hollowBossHint() },
    { name: 'Bramble', x: 920, y: 460, look: HOLLOW_LOOK.bramble, scale: 1.2, voice: 0.6, cond: () => !!HO.bramble, talk: () => say([['Bramble', 'Can I stop being a dog now?']]) },
    { name: 'The Great Bell', x: 1150, y: 246, w: 170, h: 160, cond: () => F('hollow_boss_done'), talk: () => say([['Dash Dazzleby', rnd(['(muffled) Hello? Is this thing on? Can someone tell my fans I’m fine? I’m FINE.', '(muffled) It’s very dark in here. And it smells like a hundred years of bats.', '(muffled) ACHOO! …There’s an echo. ACHOO! …Great.'])]]) },
  ],
  pickups: [{ key: 'hollow_tc1', coin: 5, x: 360, y: 245 }, { key: 'hollow_tc2', coin: 5, x: 1440, y: 335 }, { key: 'hollow_tc3', coin: 5, x: 1660, y: 145 }],
  onEnter() {
    HO.bellDrop = F('hollow_boss_done') ? 1 : 0; HO.reflect = 0; HO.water = 0; HO.bramble = 0; projectiles = [];
    if (hollowBossP() >= 3 && !F('hollow_boss_done')) { S.flags.hollow_boss = 2; S.flags.hollow_glass = false; }
    if (F('hollow_finale') && !F('hollow_boss_done')) {
      if (!F('hollow_boss_started')) setTimeout(() => { if (scene && scene.id === 'hollow_tower' && !cutActive()) hollowBossIntro(); }, 400);
      else if (!F('hollow_director')) bossBar({ name: HOLLOW_BOSS_NAME, max: 3, hp: 3 - hollowBossP(), col: '#9be36a' });
    }
  },
  onExit() { bossBar(null); projectiles = []; },
  update(dt) {
    if (!F('hollow_boss_started') || F('hollow_boss_done') || cutActive() || dlg) return;
    const ph = hollowBossP(); HO.boss.shotT -= dt * worldTimeScale();
    if (ph === 0 && HO.boss.shotT <= 0) { HO.boss.shotT = 2.4; hollowPhantomShot(200, 150); sfx('whoosh'); }
    if (ph === 1 && HO.boss.shotT <= 0) { HO.boss.shotT = 2.1; hollowFogPuff(640, P.x < 640 ? -1 : 1); sfx('steam'); }
  },
  env3d: { sky: ['#0c0818', '#1a1430'], fog: ['#1a1428', 1300, 4200], sun: ['#c6d4ff', 0.9, [0.4, 0.8, 0.5]], hemi: ['#8a7ac8', '#2a2030', 0.6], bloom: [0.85, 0.6, 0.66] },
  key3d: () => '' + F('hollow_boss_done'),
  set3d(K) {
    K.sky(['#0c0818', '#1a1430']);
    const done = F('hollow_boss_done');
    // the stone shell with tall open arches to the night
    K.box({ x: 900, y: 480, w: 2400, h: 600, d: 40, z: -240, col: '#4a4460', tex: 'stone', tile: 60 });
    for (const x of [300, 900, 1500]) { K.extrude({ pts: hollowArchPts(x, 380, 200, 300), d: 44, z: -238, col: '#120c22', cast: false }); K.glow({ x, y: 200, z: -230, r: 140, col: '#8a9aff', opacity: 0.25 }); }
    K.sun({ x: 900, y: 120, r: 30, col: '#f2f4ff', halo: '#9fb0ff', z: -4000 });
    K.motes({ x1: -400, x2: 2200, y1: 0, y2: 400, z1: -900, z2: -400, n: 60, kind: 'float', size: 70, col: '#7a76a8', opacity: 0.18, add: false });
    // timber trusses and the bell beam
    K.box({ x: 900, y: 40, w: 2400, h: 80, d: 400, z: 0, col: '#16101e', cast: false });
    for (const x of [100, 600, 1150, 1700]) { K.box({ x, y: 460, w: 34, h: 420, d: 34, z: -200, col: HC.woodD, tex: 'planks', tile: 50 }); }
    K.box({ x: 900, y: 60, w: 1900, h: 30, d: 40, z: -140, col: HC.woodD, tex: 'planks', tile: 60 });
    for (const x of [350, 875, 1425]) { const b = K.box({ x, y: 220, w: 14, h: 260, d: 20, z: -190, col: HC.woodD }); b.rotation.z = 0.7; }
    // left: the lantern loft and its ghostly grille
    K.box({ x: 230, y: 216, w: 260, h: 26, d: 120, z: -60, col: HC.woodD, tex: 'planks', tile: 50 });
    K.box({ x: 480, y: 396, w: 120, h: 26, d: 100, z: -60, col: HC.woodD, tex: 'planks', tile: 50 }); K.box({ x: 355, y: 306, w: 110, h: 26, d: 100, z: -60, col: HC.woodD, tex: 'planks', tile: 50 });
    for (const [x, t, b] of [[110, 216, 460], [350, 216, 460], [430, 306, 460], [530, 396, 460]]) K.box({ x, y: b, w: 12, h: b - t, d: 12, z: -30, col: HC.woodD });
    const lan = hollowLantern3d(K, 170, 190, -40);
    K.anim(() => { lan.rotation.y = hollowBossP() >= 1 ? Math.PI : 0; });
    for (let i = 0; i < 6; i++) K.cyl({ x: 252 + (i % 2) * 8, y: 192, z: -80 + i * 28, r: 2.5, h: 120, col: HC.iron, metal: 0.6, when: () => hollowBossP() < 1 });
    const lb = K.group({ x: 230, y: 160, z: -40, dynamic: true, when: () => hollowBossP() === 0 && F('hollow_boss_started') });
    K.into(lb, () => { const b = K.cone({ x: 0, y: 0, r: 60, h: 320, mat: hollowGhostMat('#d8ffd8', 0.1, 1.2), cast: false, recv: false }); b.rotation.z = Math.PI / 2 + 0.25; b.position.set(160, -30, 0); });
    // centre: the fog machine, the pipe, the stage glass and the costume pit
    const fm = hollowFogMachine3d(K, 640, 460, -60);
    const fogM = K.motes({ x1: 380, x2: 1400, y1: 300, y2: 470, z1: -200, z2: 120, n: 110, kind: 'float', size: 120, col: '#b8b4d8', opacity: 0.32, add: false });
    K.anim((t) => { const on = hollowBossP() === 1; fogM.visible = on || HO.water > 0; fm.position.x = 640 + (on ? Math.sin(t * 30) * 1.2 : 0); });
    const pipe = K.cyl({ x: 0, y: 0, r: 7, h: 1140, col: '#6a6a7a', metal: 0.6, rough: 0.4 }); pipe.rotation.z = Math.PI / 2; pipe.position.set(1190, -96, -120);
    K.cyl({ x: 640, y: 300, z: -120, r: 7, h: 204, col: '#6a6a7a', metal: 0.6 });
    const water = K.group({ x: 640, y: 300, z: -100, dynamic: true, when: () => HO.water > 0 });
    K.into(water, () => { K.cyl({ x: 0, y: 160, r: 12, h: 160, col: '#8fd0ff', glow: 0.6, opacity: 0.7, cast: false }); K.motes({ x1: -60, x2: 60, y1: 100, y2: 170, z1: -40, z2: 40, n: 40, kind: 'fall', size: 9, col: '#bfe8ff', opacity: 0.9 }); });
    // the cistern (right, high) with its valve
    K.cyl({ x: 1740, y: 180, z: -120, r: 70, h: 150, col: HC.wood, tex: 'planks', tile: 40, seg: 20 });
    for (const y of [190, 250, 310]) K.torus({ x: 1740, y: y - 136, z: -120, r: 71, t: 3, col: HC.iron, metal: 0.6, rx: Math.PI / 2 });
    const valve = K.group({ x: 1740, y: 130, z: -40, dynamic: true }); K.into(valve, () => { K.torus({ x: 0, y: 0, r: 16, t: 3, col: '#e8524a', metal: 0.5 }); for (let i = 0; i < 4; i++) K.box({ x: 0, y: 0, w: 32, h: 3, d: 3, col: '#e8524a', rz: i * Math.PI / 4 }); });
    K.anim((t) => { valve.rotation.z = hollowBossP() >= 2 ? 3 : 0; });
    K.box({ x: 1700, y: 206, w: 200, h: 26, d: 110, z: -60, col: HC.woodD, tex: 'planks', tile: 50 }); K.box({ x: 1440, y: 396, w: 120, h: 26, d: 100, z: -60, col: HC.woodD, tex: 'planks', tile: 50 });
    // the stage glass on a pivot, the hidden costume dummy and its lamp
    const glass = K.group({ x: 860, y: 460, z: -46, dynamic: true });
    K.into(glass, () => { K.box(hollowBrass({ x: 0, y: 0, w: 70, h: 14, d: 50 })); K.box({ x: 0, y: -14, w: 6, h: 60, d: 6, col: HC.iron }); const pane = K.box({ x: 0, y: -60, w: 130, h: 150, d: 3, col: '#cfeeff', opacity: 0.25, rough: 0.02, metal: 0.4, cast: false }); pane.name = 'pane'; });
    K.anim((t) => { glass.rotation.y = hollowBossP() >= 3 || HO.reflect ? 0.78 : 0.15; });
    K.box({ x: 760, y: 462, w: 120, h: 4, d: 90, z: -100, col: '#08060c', cast: false });
    K.lathe({ x: 760, y: 470, z: -100, pts: [[0, 0], [16, 0], [24, -70], [14, -100], [0, -104]], col: '#dfe8ee', rough: 0.9 });
    K.sphere({ x: 760, y: 360, z: -100, r: 13, col: '#dfe8ee' });
    // Dash’s broadcast balcony, camera and ON AIR sign
    K.box({ x: 1150, y: 266, w: 240, h: 26, d: 120, z: -60, col: HC.woodD, tex: 'planks', tile: 50 });
    for (let x = 1040; x <= 1260; x += 22) K.cyl({ x, y: 240, z: 0, r: 2.5, h: 44, col: HC.wood }); K.box({ x: 1150, y: 196, w: 230, h: 5, d: 6, z: 0, col: HC.wood });
    for (const x of [1050, 1250]) K.box({ x, y: 460, w: 16, h: 194, d: 16, z: -30, col: HC.woodD });
    for (const a of [0, 2.1, 4.2]) K.cyl({ x: 1220 + Math.cos(a) * 12, y: 240, z: -40 + Math.sin(a) * 12, r: 2, h: 90, col: HC.iron, metal: 0.6 });
    K.box({ x: 1220, y: 150, w: 46, h: 32, d: 30, z: -40, col: '#2a2a3a', metal: 0.5, r: 4 }); K.sphere({ x: 1232, y: 132, z: -28, r: 3, col: '#ff3a3a', glow: 4, cast: false });
    K.box({ x: 1362, y: 158, w: 132, h: 52, d: 8, z: -206, col: '#1a1420', r: 4 });   // beside the bell and the camera (it hung behind the bell: only "O" showed)
    K.picture({ x: 1362, y: 132, z: -201, w: 120, h: 40, key: 'hollow_onair', glow: 1.6, draw(c, w, h) { c.fillStyle = '#3a0a10'; c.fillRect(0, 0, w, h); c.fillStyle = '#ff4a4a'; c.font = '800 24px Sniglet, Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ON AIR', w / 2, h / 2 + 1); } });
    // the Great Bell (drops at the end)
    const bell = hollowBell3d(K, 1150, 104, -40, {});
    K.rope({ pts: [[1150, 60, -40], [1150, 0, -40]], r: 3 });
    const rope = K.rope({ pts: [[1190, 104, -30], [1200, 200, -20], [1195, 300, -10]], r: 2.5, col: '#c9a46a' }); void rope;
    let by = done ? 1 : 0;
    K.anim((t, dt) => { const tgt = HO.bellDrop || (F('hollow_boss_done') ? 1 : 0); by += (tgt - by) * Math.min(1, dt * (tgt > by ? 7 : 2)); bell.position.y = -(104 + by * 142); bell.rotation.z = by > 0.95 ? 0 : Math.sin(t * 0.9) * 0.05 * (1 - by); });
    // the giant reflected “ghost” behind Dash at the end
    const refl = K.group({ x: 1150, y: 180, z: -140, dynamic: true, when: () => HO.reflect > 0 });
    K.into(refl, () => { const p = K.picture({ x: 0, y: 0, z: 0, w: 300, h: 360, key: 'hollow_phantom_big', basic: true, fog: false, draw: hollowPhantomDraw }); p.material.blending = THREE.AdditiveBlending; p.material.depthWrite = false; K.glow({ x: 0, y: 0, z: 10, r: 300, col: '#b8ffb0', opacity: 0.5, pulse: 4 }); });
    K.anim((t) => { refl.scale.setScalar(0.4 + Math.min(1, HO.reflect) * 0.6); refl.position.y = -180 + Math.sin(t * 2) * 10; });
    // lights: two stage spots, a moon wash
    K.light({ x: 1150, y: 120, z: 160, col: '#fff0d0', int: 1.6, dist: 700 });
    K.light({ x: 300, y: 160, z: 100, col: '#b8ffb0', int: 1.0, dist: 500 });
    K.light({ x: 900, y: 300, z: 200, col: '#9fb0ff', int: 0.8, dist: 1000 });
    hollowDoor3d(K, 70, 460, -220, { w: 70, h: 140, col: '#3a2a2a' });
    hollowCobweb3d(K, 20, 90, -200, 1.2); hollowCobweb3d(K, 1780, 90, -200, 1.2, true);
    hollowDust(K, 0, 1800, { n: 50, col: '#d8d0ff' });
    hollowGhostWalls3d(K, this);
  },
});
function hollowBossIntro() {
  cutscene([
    { cam: 1150, t: 1.0 },
    { say: [['Ivy Hollowmoor', '*in your earpiece* The viewers are getting a commercial for cheese. We’ve got the camera!']] },
    { say: [['Dash Dazzleby', 'And HERE they are, Squad! My brave little intern! Give them a wave!', { mood: 'happy' }], ['Dash Dazzleby', 'Now. Hand over the Rose, the Brooch and the Clapper, and I’ll give you a shout-out. Big one. Maybe even your NAME.'], ['me', 'No deal, Phantom.'], ['Dash Dazzleby', 'Phantom? ME? I’m a GHOST HUNTER. Says so on my van.']] },
    { say: [['me', 'Your Phantom SNEEZED. So do you. All the time.'],
      ...(F('hollow_c_prints') ? [['me', 'It left star-soled footprints. They lead straight to your van.']] : []),
      ['me', 'Brine ran the lantern. Bramble wore the dog suit.'],
      ...(F('hollow_fog_seen') ? [['me', 'And your “camera equipment” is a fog machine with a gold theatre ghost on its lid!']] : []),
      ['Dash Dazzleby', 'That little play needed a better ending. Nobody buys a ticket to watch a nice wolf. I made it a CURSE.'],
      ['me', 'You took out the author’s name.'],
      ['Dash Dazzleby', 'It wouldn’t fit under mine! Now I need a real ghost for sweeps week. The heirlooms, please. My show’s on its last chance.']] },
    { say: [['Dash Dazzleby', 'Places, everyone! Brine — the LANTERN! Let’s give the Squad a show!'], ['Lady Elspeth', 'His lantern is up on that loft, dear, behind a grille of ghost-iron. Ghost Step will get you through. Turn that lantern on HIM.']] },
    { cam: null },
  ], () => { setF('hollow_boss_started'); setF('hollow_director'); setF('hollow_boss', 0); HO.boss.shotT = 1.5; HO.boss.hurt = 0; });
}
function hollowBossHint() {
  const ph = hollowBossP();
  say([['Lady Elspeth', ['The lantern is on the loft to the left, behind the ghost-iron grille. Climb up, press Q, walk through, and turn it around!', 'Fog everywhere! The cistern up on the right is full of rainwater. Open its valve and the pipe will soak that machine.', 'Remember the library book, dear: a hidden figure, a lamp, and a pane of glass at forty-five degrees. Use the Stage Glass. Jump over the dog.'][Math.min(2, ph)]]]);
}
function hollowBossLantern() {
  projectiles = [];
  cutscene([
    { say: [[null, 'You grab the magic lantern by its hot brass chimney and swing it round — away from you… straight at the ON AIR balcony.']] },
    { do: () => { shake(6, 0.5); sfx('zap'); HO.reflect = 0.35; } },
    { cam: 1150, t: 1.0 },
    { say: [[null, 'The painted Phantom splashes across Dash’s face and his camera lens. On the rehearsal monitor you spot a number in the corner. It’s painted slide 13!'], ['Dash Dazzleby', 'CUT! CUT! Nobody sees that slide on my show! They’ll work out I’m making the ghosts myself!', { mood: 'wow' }]] },
    { do: () => { HO.reflect = 0; setF('hollow_boss', 1); bossHit(1); } },
    { say: [['Dash Dazzleby', 'Brine! FOG! Fill this tower so thick nobody can see a THING!'], ['Brine', 'Fog, coming UP!', { mood: 'angry' }]] },
    { cam: null },
  ], () => { HO.boss.shotT = 1.5; snapPhoto('Lights, camera, ACHOO!', 'hollow_lantern'); });
}
function hollowBossValve() {
  projectiles = [];
  cutscene([
    { say: [[null, 'You heave on the red wheel. It squeals, turns… and the old pipe across the ceiling starts to rumble.']] },
    { do: () => { sfx('steam'); shake(4, 0.6); } },
    { cam: 640, t: 0.8 },
    { do: () => { HO.water = 1; sfx('splash'); shake(6, 0.6); } },
    { wait: 0.6 },
    { say: [[null, 'SPLOOSH! A hundred years of rainwater pours straight into the fog machine. It coughs. It splutters. It goes “pfffft.”'], ['Brine', 'I’m DAMP! I’m going to be damp for DAYS!', { mood: 'angry' }]] },
    { do: () => { HO.water = 0; setF('hollow_boss', 2); bossHit(1); } },
    { cam: 1150, t: 0.6 },
    { say: [['Dash Dazzleby', 'Fine. FINE. Bramble! Release… the HOUND!'], ['The Phantom Hound', 'Woof. Sorry. WOOF.'], ['Lady Elspeth', 'The Stage Glass in the middle, dear. Remember what happens at forty-five degrees?'], ...(F('hollow_director') ? [['Ivy Hollowmoor', '*in your ear* Get Dash and his projector in one shot. Leave Elspeth out. I’ll cut back from the cheese when you give me the word.']] : [])] },
    { cam: null },
  ], () => { HO.boss.shotT = 2; });
}
function hollowGlassPuzzle() {
  return { title: 'The Stage Glass', w: 640, h: 400, solvedFlag: 'hollow_glass',
    hint: 'Light the lamp on the hidden costume, then tilt the glass so its reflection reaches Dash’s eyes. (Remember the library book.)',
    init: () => ({ ang: 15, lamp: false }),
    draw(c, st, t) {
      c.fillStyle = '#120c20'; c.fillRect(0, 0, 640, 400);
      c.fillStyle = '#4a3428'; c.fillRect(0, 300, 640, 100); c.fillStyle = '#08060c'; c.fillRect(60, 300, 160, 100);
      c.fillStyle = '#c9a26a'; c.font = '700 13px Nunito'; c.textAlign = 'center'; c.fillText('hidden pit', 140, 390);
      // costume dummy + lamp
      c.fillStyle = st.lamp ? '#eef6ff' : '#6a6a7a'; ell(c, 140, 335, 16, 26); c.fill(); circ(c, 140, 304, 11); c.fill();
      circ(c, 200, 360, 10); fs(c, st.lamp ? '#ffd25a' : '#4a4a5a');
      if (st.lamp) { const g = c.createRadialGradient(200, 360, 2, 200, 360, 80); g.addColorStop(0, 'rgba(255,220,120,.6)'); g.addColorStop(1, 'rgba(255,220,120,0)'); c.fillStyle = g; c.fillRect(120, 280, 160, 160); }
      // the glass on its pivot
      const gx = 140, gy = 180, a = st.ang * Math.PI / 180;
      c.save(); c.translate(gx, gy); c.rotate(-a); c.fillStyle = 'rgba(160,220,255,.55)'; c.fillRect(-80, -3, 160, 6); c.restore();
      c.fillStyle = '#d0a650'; circ(c, gx, gy, 6); c.fill();
      c.fillStyle = '#cfe8ff'; c.fillText(`glass: ${st.ang}°`, gx, 110);
      // Dash on his balcony
      c.fillStyle = '#4a3428'; c.fillRect(470, 230, 170, 12); c.fillStyle = '#ff8a5b'; rr(c, 540, 170, 34, 60, 8); c.fill(); c.fillStyle = '#e7b48e'; circ(c, 557, 152, 18); c.fill(); c.fillStyle = '#f0d27a'; c.beginPath(); c.moveTo(538, 146); c.lineTo(548, 124); c.lineTo(557, 140); c.lineTo(566, 122); c.lineTo(576, 146); c.fill(); c.fillStyle = '#1a1420'; c.fillRect(544, 148, 26, 6);
      c.fillStyle = '#ffe9b0'; c.fillText('Dash', 557, 262);
      // the light ray: up from the dummy, off the glass
      if (st.lamp) {
        // a ray going straight up bounces off a mirror tilted by a into direction (sin 2a, cos 2a) — angle in = angle out
        const dx = Math.sin(2 * a), dy = Math.cos(2 * a);
        c.strokeStyle = 'rgba(200,255,210,.85)'; c.lineWidth = 4; c.setLineDash([10, 6]); c.lineDashOffset = -t * 30;
        c.beginPath(); c.moveTo(140, 300); c.lineTo(gx, gy); c.lineTo(gx + dx * 600, gy + dy * 600); c.stroke(); c.setLineDash([]);
        const hits = st.ang === 45;
        if (hits) { c.globalAlpha = 0.55 + Math.sin(t * 3) * 0.2; c.fillStyle = '#b8ffb0'; c.beginPath(); c.moveTo(390, 260); c.quadraticCurveTo(380, 90, 430, 70); c.quadraticCurveTo(480, 90, 470, 260); c.closePath(); c.fill(); c.globalAlpha = 1; c.fillStyle = '#ffd25a'; c.font = '800 16px Nunito'; c.fillText('A giant phantom appears behind Dash!', 320, 30); }
      }
      pzButton(c, 250, 330, 60, 44, '⟲', false); pzButton(c, 320, 330, 60, 44, '⟳', false); pzButton(c, 400, 330, 140, 44, st.lamp ? 'Lamp: ON' : 'Lamp: OFF', st.lamp);
    },
    click(x, y, st) {
      if (inRect(x, y, 250, 330, 60, 44)) { st.ang = Math.min(75, st.ang + 15); sfx('click'); }
      else if (inRect(x, y, 320, 330, 60, 44)) { st.ang = Math.max(0, st.ang - 15); sfx('click'); }
      else if (inRect(x, y, 400, 330, 140, 44)) { st.lamp = !st.lamp; sfx('lever'); }
    },
    check: (st) => st.lamp && st.ang === 45, solveDelay: 1400,
    onSolve() { hollowBossFinale(); },
  };
}
// The yellow frame is the broadcast itself. Stage left is private even if the mirror
// picks it up. The crew can rehearse indefinitely without actually going on air.
function hollowCameraPuzzle() {
  const angles = [15, 30, 45, 60, 75];
  const frame = st => {
    const x = 268 + st.pan * 36, half = st.close ? 181 : 327;
    const left = clamp(x - half, 16, 704 - half * 2);
    return [left, left + half * 2];
  };
  const buttons = [[16, 80, '←'], [104, 80, '→'], [192, 145, 'Close-up'], [345, 173, 'Turn glass'], [526, 178, 'Go live']];
  function stage(c, st, t) {
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = vgrad(c, 12, 276, ['#261e45', '#605183', '#31203c']); c.fillRect(0, 0, 720, 282);
    for (let x = 25; x < 720; x += 75) {
      rr(c, x, 36, 56, 159, 28); fs(c, '#2f355f', 4);
      circ(c, x + 26, 74, 3); fs(c, '#def3ff', 1);
      c.fillStyle = '#17152a'; c.fillRect(x + 25, 34, 6, 164); c.fillRect(x, 109, 56, 6);
    }
    for (const x of [16, 174, 558, 665]) {
      c.fillStyle = '#8b294d'; c.fillRect(x, 0, 38, 240); c.fillStyle = '#c34a55'; c.fillRect(x + 8, 0, 7, 240);
      rr(c, x - 3, 166, 44, 12, 6); fs(c, '#f3b755', 2);
    }
    rr(c, 0, 232, 720, 52, 5); fs(c, '#5a3b47', 3);
    c.save(); c.translate(121, 228); c.scale(1.13, 1); hollowElspeth2D(c, t); c.restore();
    panelPerson(c, HOLLOW_LOOK.dash, 293, 229, 1.18, { facing: -1, mood: st.ok ? 'wow' : 'smug' });
    rr(c, 380, 44, 152, 184, 13); fs(c, '#be8549', 5);
    rr(c, 388, 52, 136, 168, 9); fs(c, '#486281', 3);
    c.save(); c.beginPath(); c.rect(388, 52, 136, 168); c.clip();
    c.translate(456, 134);
    if (st.angle === 0) { c.translate(0, 92); hollowElspeth2D(c, t); }
    if (st.angle === 1) { c.scale(-1, 1); panelPerson(c, HOLLOW_LOOK.dash, 0, 99, 1.22, { facing: -1 }); }
    if (st.angle === 2) {
      c.fillStyle = '#ffe68b'; c.beginPath(); c.moveTo(0, 8); c.lineTo(-90, -52); c.lineTo(90, -52); c.fill();
      c.save(); c.translate(-45, -83); c.scale(1.4, 1.4); ITEMS.hollow_slide.icon(c); c.restore();
      rr(c, -37, 1, 74, 51, 7); fs(c, '#905035', 3); circ(c, 0, 25, 16); fs(c, '#ffe68b', 2);
      c.fillStyle = '#fff4c6'; c.textAlign = 'center'; c.font = '900 16px Nunito, sans-serif'; c.fillText('SLIDE 13', 0, 71);
    }
    if (st.angle === 3) { c.rotate(-0.17); rr(c, -62, -48, 124, 96, 5); fs(c, '#f7dfb4', 3); c.font = '900 23px Nunito, sans-serif'; c.fillStyle = '#a93649'; c.fillText('CUT!', 0, 7); }
    if (st.angle === 4) { circ(c, 0, -41, 19); fs(c, '#d2983f', 4); rr(c, -37, -40, 74, 84, 33); fs(c, '#ffbe5c', 3); circ(c, 0, 53, 14); fs(c, '#9b6536', 3); rr(c, -50, 32, 100, 19, 9); fs(c, '#e6a739', 3); }
    c.restore();
    c.fillStyle = '#d7fcff35'; c.beginPath(); c.moveTo(388, 155); c.lineTo(458, 52); c.lineTo(483, 52); c.lineTo(388, 189); c.fill();
    c.save(); c.translate(594, 122); c.scale(1.15, 1.15); hollowGhostIcon(c); c.restore();
    c.font = '800 16px Nunito, sans-serif'; c.fillStyle = '#fff2c7'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('Elspeth', 121, 253); c.fillText('Dash', 293, 253); c.fillText('Glass  ' + angles[st.angle] + '°', 456, 253);
  }
  return {
    title: 'Spook Squad • Director’s chair', w: 720, h: 414, solveDelay: 1850,
    hint: 'Frame Dash and the reflected projector together. Keep Lady Elspeth out of the yellow frame, even in reflections.',
    init: () => ({ pan: 0, close: false, angle: 0, ok: false, msg: 'Rehearsal • The yellow frame is what viewers will see.' }),
    draw(c, st, t) {
      c.fillStyle = '#161525'; c.fillRect(0, 0, 720, 414);
      const [left, right] = frame(st);
      c.save(); c.beginPath(); c.rect(16, 12, 688, 264); c.clip();
      if (st.ok) {
        c.translate(360 - (left + right) / 2, 0);
        c.beginPath(); c.rect(left, 12, right - left, 264); c.clip();
      }
      stage(c, st, t);
      c.restore();
      if (!st.ok) {
        c.fillStyle = '#070712ab'; c.fillRect(16, 12, left - 16, 264); c.fillRect(right, 12, 704 - right, 264);
        c.strokeStyle = '#ffdb58'; c.lineWidth = 4; c.strokeRect(left, 14, right - left, 260);
      }
      rr(c, 27, 23, 108, 30, 7); fs(c, st.ok ? '#b32943' : '#242037', 2);
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff6e3'; c.font = '800 16px Nunito, sans-serif'; c.fillText(st.ok ? '● ON AIR' : 'PREVIEW', 81, 38);
      c.font = '800 18px Nunito, sans-serif'; c.fillText(st.msg, 360, 306, 675);
      buttons.forEach(([x, w, label], i) => pzButton(c, x, 336, w, 60, i === 2 && st.close ? 'Go wide' : label, i === 4, '#f2e8ff'));
    },
    click(x, y, st) {
      const k = buttons.findIndex(([left, w]) => inRect(x, y, left, 336, w, 60));
      if (k < 0) return;
      sfx('click');
      if (k <= 1) { st.pan = clamp(st.pan + (k === 0 ? -1 : 1), -1, 7); st.close = true; }
      if (k === 2) st.close = !st.close;
      if (k === 3) st.angle = (st.angle + 1) % angles.length;
      if (k !== 4) { st.msg = ['Elspeth is reflected in the glass.', 'Dash has found a second good side.', 'There’s the slide and the projector!', 'A cue card! Whose idea was that?', 'The bell. Better keep that rope handy.'][st.angle]; return; }
      const [left, right] = frame(st);
      if (left < 166) st.msg = 'Ivy cut the feed. Elspeth is still in the shot!';
      else if (left > 220 || right < 363) st.msg = 'Move the frame. Viewers need to see all of Dash.';
      else if (right < 532) st.msg = 'Part of the stage glass is missing from the shot.';
      else if (st.angle === 0) st.msg = 'Wait! That’s Elspeth’s reflection. Turn the glass.';
      else if (st.angle !== 2) st.msg = 'The glass needs to show how Dash makes his Phantom.';
      else { st.ok = true; st.msg = 'Live • The only ghost on TV is a painted slide.'; }
      if (!st.ok) sfx('wrong');
    },
    check: st => st.ok,
    onSolve() { setF('hollow_broadcast'); setF('hollow_glass'); hollowBossFinale(); },
  };
}

function hollowBossFinale() {
  projectiles = [];
  cutscene([
    ...(F('hollow_broadcast') ? [{ say: [['Ivy Hollowmoor', '*on air* To everyone watching at home… look in the glass. See that number?'], ['Dash Dazzleby', 'Thirteen. I painted that one myself. Now, where’s my GOOD camera?'], [null, 'The red light blinks. Dash slowly turns to face it.'], ['Dash Dazzleby', '…How long have we been back from the cheese?']] }] : []),
    { do: () => { HO.reflect = 0.05; setF('hollow_boss', 3); } },
    { cam: 1150, t: 0.6 },
    { do: () => { HO.reflect = 1; sfx('zap'); shake(4, 0.6); } },
    { say: [[null, 'The lamp flares under the hidden costume. The tilted glass catches its reflection… and behind Dash Dazzleby, a GIANT glowing phantom rises out of thin air.'], ['me', 'Uh, Dash? Behind you.'], ['Dash Dazzleby', 'Ha! Nice try, the oldest trick in the—', { mood: 'smug' }], { wait: 0.4 }, ['Dash Dazzleby', '…', { mood: 'wow' }], ['Dash Dazzleby', 'AAAAAH! A REAL GHOST! A REAL ONE! I’M ALLERGIC!', { mood: 'wow' }]] },
    { do: () => { sfx('crack'); shake(6, 0.5); } },
    { say: [[null, 'Dash leaps backwards, flails, and grabs the nearest thing to steady himself. The nearest thing is the bell rope.']] },
    { do: () => { HO.bellDrop = 1; } },
    { wait: 0.35 },
    { do: () => { sfx('bong'); shake(14, 1.2); flash('#fff', 0.8); bossHit(1); } },
    { wait: 1.0 },
    { say: [[null, 'DONNNNNG.'], [null, 'The Great Bell of Hollowmoor drops right over Dash Dazzleby like a cake cover.'], ['Dash Dazzleby', '(muffled) …I’d like to speak to my agent.']] },
    { do: () => { HO.reflect = 0; HO.bramble = 1; bossBar(null); const b = hollowA('hollow_tower', 'Bramble'); b.x = P.x > 1250 ? P.x - 115 : P.x + 115; } },   // (he stood at 920, right where you work the stage glass)
    { say: [['Lady Elspeth', 'Boo.', { mood: 'smug' }], ['Bramble', '(unzipping the hound hood) Can I stop being a dog now?'], ['Brine', 'We are LEAVING. Bramble — emergency umbrella!'], ['Bramble', 'Bye. Woof. Sorry about the howling.']] },
    { do: () => { const b = hollowA('hollow_tower', 'Bramble'); b.walkSpeed = 260; b.walkTo = 1500; sfx('whoosh'); } },
    { wait: 1.2 },
    { do: () => { HO.bramble = 0; } },
    { say: [[null, 'Through the arch window, two figures float away under one enormous umbrella, arguing.'], [null, 'Something small and brass clatters out from under the rim of the bell and rolls to your feet.']] },
    { do: () => { give('hollow_key'); } },
    { say: [['me', 'The Star Key!'], ['Dash Dazzleby', '(muffled) Have the key. Have the whole show.'], ['Dash Dazzleby', '(muffled) Can someone at least tell me how many people saw me scream?'], ['Lady Elspeth', 'What a peculiar man. Come, dear. The Starwell is waiting.']] },
    { cam: null },
  ], () => { setF('hollow_boss_done'); badge('hollow_bell'); snapPhoto('Saved by the bell', 'hollow_bell'); setMusic('hollow'); if (HO.boss.hurt === 0) toast('Not a scratch! What a performance.'); });
}

// ---------- 15. The Starwell ----------
hollowScene({
  id: 'hollow_starwell', name: 'The Starwell', w: 1500, ground: 'cave', inside: true, floorZ: [-260, 140],
  grounds: [[0, 1500, 460]],
  actors: [
    hollowDoor('Steps Up', 100, 460, 'hollow_passage', { x: 1800, y: 460 }),
    { name: 'Ivy Hollowmoor', x: 560, y: 460, look: HOLLOW_LOOK.ivy, voice: 1.3, cond: () => F('hollow_boss_done'), talk: () => say(F('hollow_starwell_lit') ? [['Ivy Hollowmoor', 'I’m adding you to the Brave List. Not as an item. As a whole new page.', { mood: 'happy' }]] : [['Ivy Hollowmoor', 'Go on, {name}. Put them in the well. My hands are shaking too much.']]) },
    { name: 'Mr. Crumbsworth', x: 1250, y: 460, look: HOLLOW_LOOK.crumb, voice: 0.75, cond: () => F('hollow_boss_done'), talk: () => say([['Mr. Crumbsworth', F('hollow_starwell_lit') ? 'Splendid, sir. I have not felt this un-calm in forty-one years.' : 'Steady hands, sir. I find it helps to imagine one is holding a very full teapot.']]) },
    { name: 'Lady Elspeth', x: 1100, y: 460, w: 70, h: 170, hint: 'Talk: Lady Elspeth', voice: 0.9, cond: () => F('hollow_boss_done'), model3d: hollowElspeth3d, draw: hollowElspeth2D, bubbleY: 270, talk: () => say([['Lady Elspeth', F('hollow_starwell_lit') ? 'Thank you, dear. I’ve kept that well for ninety years. It’s nice to have help.' : 'Moon, rose, bell, key, dear. Into the well rim. It knows what to do.']]) },
    { name: 'The Starwell', x: 740, y: 460, w: 200, h: 140, talk: () => hollowStarwellTalk(), use: (id) => { if (['hollow_rose', 'hollow_brooch', 'hollow_clapper', 'hollow_key'].includes(id)) { hollowStarwellTalk(); return true; } return false; } },
    { name: 'The Playbill', x: 905, y: 420, w: 84, h: 106, cond: () => F('hollow_starwell_lit'), read: () => ({ title: 'The Lamplighter and the Wolf', style: 'poster', text: hollowCreditLine() + '\nTonight at moonrise. Children and ghosts admitted free. Howling encouraged.' }) },
  ],
  onEnter() {
    HO.flare = 0; HO.rekindling = 0;
    // the well is lit but the ending never finished (a reload): pick the ceremony up where it stopped
    if (F('hollow_starwell_lit') && !S.stamps.includes('hollow')) { setTimeout(() => { if (scene && scene.id === 'hollow_starwell' && !cutActive() && !dlg) hollowStarwellFinish(); }, 400); return; }
    if (F('hollow_boss_done') && !F('hollow_starwell_in')) setTimeout(() => { if (scene && scene.id === 'hollow_starwell' && !cutActive() && !dlg && !HO.rekindling) { setF('hollow_starwell_in'); hollowStarwellIntro(); } }, 400);
  },
  env3d: { sky: ['#06040e', '#0e0a1e'], fog: ['#0e0a1c', 900, 3200], sun: ['#9fb0ff', 0.6, [0.2, 0.9, 0.4]], hemi: ['#7a7ad8', '#201830', 0.8], bloom: [1.0, 0.7, 0.6] },
  key3d: () => '' + F('hollow_starwell_lit'),
  set3d(K) {
    K.sky(['#06040e', '#0e0a1e']);
    const lit = F('hollow_starwell_lit');
    // the cave: rough walls, stalactites, crystals
    K.box({ x: 750, y: 480, w: 2400, h: 600, d: 40, z: -250, col: '#2a2440', tex: 'stone', tile: 80 });
    for (let i = 0; i < 18; i++) K.rock({ x: -100 + i * 100, y: 470 + (i % 3) * 6, z: -210 + (i % 2) * 30, s: 1.6 + M3.hsh(i) * 1.2, col: '#3a3456' });
    for (let i = 0; i < 16; i++) K.cone({ x: 40 + i * 95, y: 40 + M3.hsh(i) * 60, z: -150 + M3.hsh(i * 3) * 120, r: 14 + M3.hsh(i * 5) * 12, h: -(60 + M3.hsh(i * 7) * 80), col: '#3a3456', flat: true, seg: 6 });
    K.box({ x: 750, y: 40, w: 2400, h: 120, d: 400, z: 0, col: '#0a0814', cast: false });
    for (const [x, z, c] of [[240, -160, '#9fe8ff'], [420, -200, '#c8a0ff'], [1180, -180, '#9fe8ff'], [1360, -150, '#c8a0ff']]) { for (let k = 0; k < 4; k++) { const cr = K.cone({ x: x + (k - 1.5) * 16, y: 470, z, r: 10, h: 50 + k * 14, col: c, glow: 1.4, flat: true, seg: 5, cast: false }); cr.rotation.z = (k - 1.5) * 0.25; } K.glow({ x, y: 420, z: z + 20, r: 90, col: c, opacity: 0.4, pulse: 1.5 }); }
    // the well
    K.cyl({ x: 740, y: 460, z: -160, r: 110, h: 70, col: '#7a7694', tex: 'stone', tile: 40, seg: 28 });
    K.cyl({ x: 740, y: 390, z: -160, r: 116, h: 12, col: '#9a96b0', tex: 'stone', tile: 40, seg: 28 });
    K.cyl({ x: 740, y: 390, z: -160, r: 96, h: 2, col: lit ? '#eaf4ff' : '#0a0818', glow: lit ? 2.2 : 0.2, emissive: lit ? '#bfe0ff' : '#2a2050', seg: 28, cast: false });
    ['moon', 'rose', 'bell', 'key'].forEach((k, i) => { const a = Math.PI / 2 - (i - 1.5) * 0.42; K.cyl({ x: 740 + Math.cos(a) * 114, y: 386, z: -160 + Math.sin(a) * 114 + 2, r: 9, h: 4, col: lit ? '#ffd25a' : '#4a4660', metal: 0.8, glow: lit ? 1.2 : 0, rx: Math.PI / 2 }); });
    // starlight shaft (grows during the flare) and star motes
    const shaft = K.group({ x: 740, y: 390, z: -160, dynamic: true, when: () => lit || HO.flare > 0 });
    K.into(shaft, () => { K.cyl({ x: 0, y: 0, r: 90, rt: 70, h: 900, mat: hollowGhostMat('#dff0ff', 0.22, 1.6), cast: false, recv: false }); K.motes({ x1: -90, x2: 90, y1: -800, y2: 0, z1: -90, z2: 90, n: 120, kind: 'rise', size: 9, col: '#ffffff', opacity: 0.95 }); });
    K.anim((t) => { const k = lit ? 1 : HO.flare; shaft.scale.set(1, Math.max(0.01, k), 1); });
    K.motes({ x1: 600, x2: 880, y1: 300, y2: 390, z1: -260, z2: -60, n: 50, kind: 'float', size: 7, col: lit ? '#ffffff' : '#8a8ad8', opacity: 0.9 });
    if (lit) {
      K.box({ x: 905, y: 460, w: 14, h: 89, d: 16, z: -90, col: HC.woodD });
      K.sign({ x: 905, y: 372, z: -83, w: 128, h: 78, text: 'TONIGHT', col: '#feeca3', ink: '#4a223e', size: 19 });
    }
    // steps up, roots, lanterns left by Elspeth
    for (let i = 0; i < 6; i++) K.box({ x: 60 + i * 26, y: 460 - i * 0, w: 60, h: 20 + i * 24, d: 120, z: -170, col: '#4a4660', tex: 'stone', tile: 40 });
    hollowDoor3d(K, 100, 460, -150, { w: 80, h: 140, col: '#2a2634', frame: '#4a4660' });
    for (const x of [300, 1240]) { K.lamp({ x, y: 460, z: -120, h: 120, col: HC.iron, glass: '#bff0ff', lightCol: '#9fd8ff', int: 1.2, dist: 420 }); }
    K.light({ x: 740, y: 300, z: 120, col: lit ? '#dff0ff' : '#9a9ae8', int: lit ? 2.2 : 1.5, dist: 1000 });
    hollowFog(K, 0, 1500, { n: 40, op: 0.12, col: '#6a6aa8', h: 50 });
    hollowDust(K, 0, 1500, { col: '#cfe0ff', n: 50 });
  },
});
// The four heirlooms, in the order they go into the rim. Each one is either in the bag or already in the well.
const HOLLOW_HEIR4 = ['hollow_brooch', 'hollow_rose', 'hollow_clapper', 'hollow_key'];
function hollowStarwellIntro() {
  cutscene([{ card: ['Epilogue', 'The Starwell'] }, { say: [
    [null, 'At the bottom of a hundred stone steps: a cave that hums like a held breath, and a round stone well, dark as ink.'],
    ['Ivy Hollowmoor', 'The Starwell. It’s real. It’s actually real.', { mood: 'wow' }],
    [null, 'A child’s painted wolf grins from the stone. Under its paw is a line in violet ink.'],
    ['Ivy Hollowmoor', '“If you were the wolf, would you turn back?”'],
    ['Lady Elspeth', 'I was afraid you’d find that question. I never knew what to answer. Moon, rose, bell, key, dear.'],
  ] }]);
}
function hollowStarwellTalk() {
  if (S.stamps.includes('hollow')) { say([[null, 'The Starwell blazes with gentle light. Far above, Hollowmoor is fog-free for the first time in a week.']]); return; }
  if (F('hollow_starwell_lit')) { hollowStarwellFinish(); return; }   // lit, but the ending never finished
  if (!F('hollow_boss_done')) { say([[null, 'A dark stone well. Four empty keyholes in the rim.']]); return; }
  // every heirloom was in your hands to get this far, so one that is in neither the bag nor the well was lost by a broken save: hand it back
  const lost = HOLLOW_HEIR4.filter((i) => !has(i) && !F(i + '_placed'));
  if (lost.length) { say([['Lady Elspeth', 'You dropped something on the stairs, dear. Butterfingers. Here.'], () => { for (const i of lost) give(i); }]); return; }
  const placed = HOLLOW_HEIR4.filter((i) => F(i + '_placed')).length;
  if (placed >= 4) { hollowRekindle(); return; }
  say([[null, placed ? 'Some of the heirlooms already sit in the rim of the Starwell. Place the rest?' : 'Place the four heirlooms in the rim of the Starwell?'], { choices: [['Moon, rose, bell, key!', [() => hollowRekindle()]], ['Not yet', []]] }]);
}
function hollowRekindle() {
  if (HO.rekindling || F('hollow_starwell_lit')) return;   // (a cut scene already running is fine: these steps join the end of it)
  HO.rekindling = 1;
  const steps = [{ me: 700 }];
  // only the heirlooms that are not in the rim yet are placed, so stopping half way never asks for one twice
  const put = (id, line) => { if (F(id + '_placed')) return; steps.push({ do: () => { take(id); setF(id + '_placed'); sfx('click'); } }, { say: [line] }); };
  put('hollow_brooch', [null, 'The Moon Brooch clicks into the first keyhole.']);
  put('hollow_rose', [null, 'The Glass Rose rings as it settles into the second.']);
  put('hollow_clapper', [null, 'The Bell Clapper drops into the third with a soft “dong.”']);
  put('hollow_key', ['Ivy Hollowmoor', 'And the Star Key. Last. The one that opens all.', { mood: 'wow' }]);
  if (steps.length === 1) steps.push({ say: [[null, 'All four heirlooms sit in the rim of the Starwell, humming.']] });
  cutscene([...steps,
    { wait: 0.6 },
    { do: () => { sfx('magic'); shake(8, 1.4); } },
    { do: () => { const t0 = T; const f = () => { HO.flare = Math.min(1, (T - t0) / 1.4); if (HO.flare < 1 && scene && scene.id === 'hollow_starwell') setTimeout(f, 30); }; f(); } },
    { wait: 1.6 },
    { do: () => { flash('#ffffff', 1); sfx('bong'); confetti(80); } },
    ...(F('hollow_broadcast') ? [
      { cam: 838, t: 0.6 },
      { say: [['Lady Elspeth', 'You kept your promise. Now I’m ready for one picture. Ivy, would you stand with me? Just for the family album.'], ['Ivy Hollowmoor', 'Number 52 on my Brave List. Hug a ghost. Come here, Great-great-granny.']] },
      { walk: 'Ivy Hollowmoor', to: 1040, speed: 290 },
      { photo: 'A private portrait for Elspeth' },
      { say: [['Mr. Crumbsworth', 'Perfect, milady. Even the ancestors smiled.']] },
    ] : [{ photo: 'Starlight, star bright' }]),
    { say: [[null, 'WHOOOSH! A pillar of starlight erupts from the well, up through the passages, up through the manor, up through the tower, and into the sky.'], [null, 'Across the island, the fog rolls away like a blanket pulled off a bed. In the village, every lamp flickers on at once. Somewhere, Mopsy Tull climbs out of her barrel.'], ['Ivy Hollowmoor', 'WE DID IT!', { mood: 'happy' }], ['Mr. Crumbsworth', 'Splendid. Simply splendid. I may need to sit down.']] },
    { wait: 0.4 },
    { say: [['Mr. Crumbsworth', 'Excuse me. There’s a page in the well. That is my mother’s handwriting.'],
      ['Lady Elspeth', 'Violet wrote her ending on the stones so nobody could cut it again. The wolf turns back for the children.'],
      ['Ivy Hollowmoor', 'Great-great-granny? If you were the wolf, would you turn back?'],
      ['Lady Elspeth', 'I did. I have been looking after this family for ninety years. I should like a night off.'],
      ...(S.voyages?.hollow?.ending === 0 ? [['Ivy Hollowmoor', 'Sybill wants both theatres for her wake. One for dolls. One for mourners with knees that bend.']]
        : S.voyages?.hollow?.ending === 1 ? [['Ivy Hollowmoor', 'Sybill wants a birthday seat in the royal box. I’ve put a matchbox on it so she can see.']] : []),
      ['Mr. Crumbsworth', hollowCreditLine()],
      ['Ivy Hollowmoor', 'I’m on well duty, then. You two go to the theatre. The best seats are always empty.'],
      ['Lady Elspeth', 'Occupied by ghosts, dear. But we can squeeze up.']] },
    { do: () => sagaFile('hollow_file1') },
    { cam: null },
    { do: () => { setF('hollow_starwell_lit'); } },
  ], () => { HO.flare = 0; HO.rekindling = 0; hollowStarwellFinish(); });
}
// The last beat: the title, the cloak and the stamp. Also where a lit but unfinished ceremony is picked up, so it can only ever give one stamp.
function hollowStarwellFinish() {
  if (S.stamps.includes('hollow') || cutActive() || dlg) return;
  if (!S.saga.includes('hollow_file1')) sagaFile('hollow_file1');
  cutscene([
    { say: [['Ivy Hollowmoor', '{name}! By order of the heir of Hollowmoor, I name you Honorary Hollowmoor, Keeper of the Starwell!', { mood: 'happy' }], ['Lady Elspeth', 'And Keepers need a proper cloak. Ninety years in the wardrobe. Smells only slightly of moths.'], ['Mr. Crumbsworth', 'And if you ever need anything, sir, simply look behind you. I will already be there.']] },
  ], () => { setMusic('hollow_end'); awardStamp('hollow'); });
}

// ============================================================
// comics, card, stamp, map art
// ============================================================
function hollowPanelSky(c, w, h) { panelBg(c, w, h, ['#140c2a', '#3a2a5a', '#5d7a72']); c.fillStyle = '#eef3ff'; circ(c, w * 0.8, h * 0.2, 22); c.fill(); c.fillStyle = 'rgba(238,243,255,.2)'; circ(c, w * 0.8, h * 0.2, 36); c.fill(); }
function hollowManor2D(c, x, y, s, lit = 0.4, phantom = false) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#1a1430';
  c.beginPath(); c.moveTo(-90, 0); c.lineTo(-90, -50); c.lineTo(-60, -80); c.lineTo(-30, -50); c.lineTo(-30, -60); c.lineTo(10, -100); c.lineTo(50, -62); c.lineTo(50, 0); c.closePath(); c.fill();
  c.fillRect(56, -150, 26, 150); c.beginPath(); c.moveTo(50, -150); c.lineTo(69, -200); c.lineTo(88, -150); c.closePath(); c.fill();
  c.fillRect(-20, -112, 8, 20); c.fillRect(30, -100, 8, 24);
  const wins = [[-75, -36], [-50, -36], [-10, -40], [20, -40], [-10, -70], [20, -70], [64, -110]];
  wins.forEach(([wx, wy], i) => { c.fillStyle = hash(i * 7.3) < lit ? '#ffcf7a' : '#2e3a5e'; rr(c, wx, wy, 10, 16, 4); c.fill(); });
  if (phantom) { const g = c.createRadialGradient(69, -128, 2, 69, -128, 30); g.addColorStop(0, 'rgba(200,255,200,.95)'); g.addColorStop(1, 'rgba(160,255,180,0)'); c.fillStyle = g; circ(c, 69, -128, 30); c.fill(); }
  c.restore();
}
function hollowComicIntro() {
  return [[
    { caption: 'Out at the misty western edge of the Driftwind chain sits Hollowmoor, where the fog has been getting thicker every night.', wide: true, draw(c, t, w, h) { hollowPanelSky(c, w, h); c.fillStyle = '#25233f'; c.beginPath(); c.moveTo(0, h); c.quadraticCurveTo(w * 0.5, h * 0.4, w, h); c.fill(); hollowManor2D(c, w * 0.55, h * 0.72, 0.8, 0.4, true); c.fillStyle = 'rgba(160,150,200,.35)'; for (let i = 0; i < 6; i++) { ell(c, (i * 130 + t * 20) % (w + 200) - 100, h * 0.82 + (i % 2) * 14, 120, 18); c.fill(); } panelPlayer(c, w * 0.15, h * 0.9, 0.9, { facing: 1 }); } },
  ], [
    { caption: 'Posters are up all over the island.', draw(c, t, w, h) { panelBg(c, w, h, ['#3a2a3a', '#1a1424']); c.fillStyle = '#2a1f44'; rr(c, w * 0.15, h * 0.08, w * 0.7, h * 0.84, 6); c.fill(); c.fillStyle = '#9be36a'; c.font = '800 26px Sniglet, Nunito'; c.textAlign = 'center'; c.fillText('SPOOK SQUAD', w / 2, h * 0.24); c.fillStyle = '#ffd25a'; c.font = '800 13px Nunito'; c.fillText('★ LIVE with DASH DAZZLEBY ★', w / 2, h * 0.32); panelPerson(c, HOLLOW_LOOK.dash, w / 2, h * 0.88, 1.05, { facing: 1, mood: 'happy' }); } },
    { caption: 'And every night at dusk, up in the manor’s crooked tower…', draw(c, t, w, h) { hollowPanelSky(c, w, h); hollowManor2D(c, w * 0.42, h * 1.05, 1.3, 0.3, true); panelSfx(c, 'WOOOOO!', w * 0.7, h * 0.4, 34, '#cfffd0'); } },
  ]];
}
function hollowComicOutro() {
  return [[
    { caption: 'For the first time in a week, Hollowmoor wakes up to a clear blue morning.', wide: true, draw(c, t, w, h) { panelBg(c, w, h, ['#6ab0e8', '#cfe8f8']); c.fillStyle = '#4a8a5a'; c.beginPath(); c.moveTo(0, h); c.quadraticCurveTo(w * 0.5, h * 0.45, w, h); c.fill(); hollowManor2D(c, w * 0.5, h * 0.75, 0.85, 1); c.fillStyle = '#eaf4ff'; c.fillRect(w * 0.5 + 54, 0, 8, h * 0.3); panelPlayer(c, w * 0.18, h * 0.95, 0.85, { facing: 1, mood: 'happy' }); panelPerson(c, HOLLOW_LOOK.ivy, w * 0.3, h * 0.95, 0.8, { facing: -1, mood: 'happy' }); panelPerson(c, HOLLOW_LOOK.crumb, w * 0.82, h * 0.95, 0.85, { facing: -1 }); c.globalAlpha = 0.7; c.save(); c.translate(w * 0.7, h * 0.86); hollowElspeth2D(c, t); c.restore(); c.globalAlpha = 1; } },
  ], [
    { caption: 'Dash Dazzleby’s show was cancelled. He is still under the bell. He says the acoustics are “very honest.”', draw(c, t, w, h) { panelBg(c, w, h, ['#2a2440', '#1a1428']); c.fillStyle = '#9a7238'; c.beginPath(); c.moveTo(w * 0.2, h * 0.85); c.quadraticCurveTo(w * 0.22, h * 0.2, w * 0.5, h * 0.18); c.quadraticCurveTo(w * 0.78, h * 0.2, w * 0.8, h * 0.85); c.closePath(); fs(c, '#9a7238'); panelSfx(c, 'ACHOO!', w * 0.5, h * 0.5, 30, '#ffd25a'); } },
    { caption: hollowCreditLine(), draw(c, t, w, h) {
      panelBg(c, w, h, ['#301735', '#794656']);
      rr(c, 34, 22, w - 68, h - 44, 10); fs(c, '#ffe29b');
      hollowPuppet(c, w / 2, h / 2 + 8 + Math.sin(t * 2) * 3, 2.2, true);
      caseLabel(c, 'THE WOLF', w/2, h - 43, 21, '#672b46', w - 78);
    } },
  ]];
}
function hollowCardArt(c, t, w, h) {
  c.fillStyle = vgrad(c, 0, h, ['#120b26', '#3a2a5a', '#5d7a72']); c.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(230,236,255,${0.3 + hash(i) * 0.6})`; circ(c, hash(i * 3.1) * w, hash(i * 5.7) * h * 0.6, 1 + hash(i) * 1.2); c.fill(); }
  c.fillStyle = '#eef3ff'; circ(c, w * 0.8, h * 0.25, 26); c.fill(); c.fillStyle = 'rgba(238,243,255,.15)'; circ(c, w * 0.8, h * 0.25, 44); c.fill();
  c.fillStyle = '#25233f'; c.beginPath(); c.moveTo(0, h); c.quadraticCurveTo(w * 0.35, h * 0.45, w * 0.7, h * 0.7); c.quadraticCurveTo(w * 0.9, h * 0.8, w, h); c.fill();
  hollowManor2D(c, w * 0.36, h * 0.66, 0.75, 0.45, Math.sin(t * 2) > 0);
  c.fillStyle = 'rgba(160,150,200,.35)'; for (let i = 0; i < 7; i++) { ell(c, (i * 110 + t * 18) % (w + 200) - 100, h * 0.86 + (i % 2) * 10, 110, 16); c.fill(); }
  c.fillStyle = '#1a1420'; for (let i = 0; i < 4; i++) { const bx = (w * 0.55 + i * 30 + t * 30) % w, by = h * 0.2 + Math.sin(t * 3 + i) * 8; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx - 8, by - 4); c.lineTo(bx - 4, by + 2); c.lineTo(bx, by); c.lineTo(bx + 4, by + 2); c.lineTo(bx + 8, by - 4); c.fill(); }
}
function hollowStampArt(c, t) {
  circ(c, 0, 0, 92); fs(c, '#3a2a5a', 6); circ(c, 0, 0, 78); c.fillStyle = vgrad(c, -78, 78, ['#1a1030', '#4a3a7a']); c.fill();
  c.fillStyle = '#eef3ff'; circ(c, 34, -36, 14); c.fill();
  c.save(); c.beginPath(); c.arc(0, 0, 78, 0, TAU); c.clip(); hollowManor2D(c, -6, 52, 0.62, 0.6, false); c.fillStyle = '#25233f'; c.fillRect(-80, 50, 160, 40); c.restore();
  c.save(); c.translate(-46, -14); c.globalAlpha = 0.9; c.scale(0.7, 0.7); c.translate(-32, -34); hollowGhostIcon(c, 1, '#d6f6ff'); c.restore();
  c.font = '800 17px Sniglet, Nunito'; c.textAlign = 'center'; c.fillStyle = '#ffd25a'; c.fillText('HOLLOWMOOR', 0, 72);
}
function hollowMapArt(c, t) {
  c.fillStyle = 'rgba(160,150,200,.35)'; ell(c, 0, 10, 120, 34); c.fill();
  ell(c, 0, 0, 104, 30); fs(c, '#3a4a4a'); ell(c, 0, -6, 88, 22); fs(c, '#2f4a3a');
  hollowManor2D(c, 0, -8, 0.45, 0.5, Math.sin(t * 2) > 0.3);
  c.fillStyle = 'rgba(200,200,240,.4)'; for (let i = 0; i < 4; i++) { ell(c, -80 + ((i * 50 + t * 12) % 160), 8 + (i % 2) * 6, 40, 8); c.fill(); }
}
function hollowMap3d(K, R) {
  const s = R / 100;
  K.sphere({ x: 0, y: 6, r: R * 0.95, sy: 0.18, col: '#3a4a4a', rough: 1 });
  K.sphere({ x: 0, y: 0, r: R * 0.8, sy: 0.24, col: '#2f4a3a', tex: 'grass', rough: 1 });
  K.sphere({ x: -10 * s, y: -10 * s, r: R * 0.5, sy: 0.4, col: '#2f4a3a', tex: 'grass', rough: 1 });
  for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.4; K.rock({ x: Math.cos(a) * R * 0.88, y: 4, z: Math.sin(a) * R * 0.7, s: (0.22 + M3.hsh(i) * 0.2) * s, col: '#5a5670' }); }
  hollowManor3d(K, { x: -8 * s, y: -26 * s, z: -10 * s, s: 0.075 * s, lit: 0.5, seed: 2 });
  for (const [x, z] of [[-70, 30], [60, 40], [75, -20]]) hollowDeadTree3d(K, x * s, -6 * s, z * s, 0.22 * s, x);
  const gh = K.group({ x: 40 * s, y: -60 * s, z: 20 * s, dynamic: true });
  K.into(gh, () => { K.sphere({ x: 0, y: 0, r: 7 * s, sy: 1.3, mat: hollowGhostMat('#cfefff', 0.75, 1) }); K.glow({ x: 0, y: 0, z: 0, r: 22 * s, col: '#9fe8ff', opacity: 0.6 }); });
  K.anim((t) => { gh.position.y = (60 + Math.sin(t * 1.6) * 6) * s; gh.position.x = (40 + Math.sin(t * 0.7) * 20) * s; });
  K.motes({ x1: -R, x2: R, y1: -40 * s, y2: 0, z1: -R * 0.7, z2: R * 0.7, n: 30, kind: 'float', size: 40, col: '#b8b0d8', opacity: 0.3, add: false });
  K.glow({ x: 20 * s, y: -70 * s, z: 0, r: 40 * s, col: '#b8ffb0', opacity: 0.4, pulse: 2 });
}

// THE LAMPLIGHTER AND THE WOLF. Ivy finds a credit under Dash’s pasted
// title. What the wolf did is told with light, cue cards and two shadows.
const hollowPlayActive = () => F('hollow_power') && hollowHeirlooms() === 3 && !F('hollow_finale') && !F('hollow_play_done');
function hollowPlayGoal() {
  if (!F('hollow_play')) return 'Show the three heirlooms to Ivy in the hall.';
  if (!F('hollow_stencils')) return 'Find the little stage in the library.';
  if (!F('hollow_cast')) return 'Set the cue cards in the portrait gallery.';
  if (!F('hollow_show')) return 'Perform the lost play in the séance parlour.';
  return F('hollow_play_done') ? 'Take the playbill to Ivy in the hall.' : 'Ask Ivy in the hall whose name belongs on the play.';
}
function hollowCreditLine() {
  return F('hollow_tour') ? 'Violet Crumbsworth’s wolf goes on tour. First stop, the village school.' :
    'Tonight at the manor, a free show by Violet Crumbsworth. All seats taken, even the empty ones.';
}
ITEMS.hollow_script = { name: 'The wolf’s script', desc: 'A crooked little theatre folds into the back cover.',
  icon(c) { rr(c,10,4,44,56,4); fs(c,'#ffc971',3); hollowPuppet(c,31,34,1,true); },
  read: () => ({ title: 'The Lamplighter and the Wolf', style:'book', text: [
    'The title paper is peeling. Below it a wolf has been drawn in purple ink.',
    F('hollow_stencils') ? 'An initial in the light: V. And a row of tiny scissors.' : '',
    F('hollow_cast') ? 'The crew list says V. Crumbsworth. The wolf plays the rescuer. Why did Dash cut that scene?' : '',
    F('hollow_show') ? 'The wolf and the child both go home. The “family curse” was a children’s play.' : '',
    F('hollow_play_done') ? hollowCreditLine() : hollowPlayGoal(),
  ].filter(Boolean).join('\n') }) };
function hollowPlayBrief() {
  if (!F('hollow_play')) return say([
    ['Ivy Hollowmoor', 'Hold your three heirlooms together. Hear that little rattle?'],
    [null, 'A folded script slips from the hollow clapper. A strip of shiny paper reads THE CURSE OF HOLLOWMOOR, BY DASH DAZZLEBY.'],
    ['Ivy Hollowmoor', 'He told the whole village my family locked a wolf in the tower. He made a song about it. They sing it at school.'],
    ['Mr. Crumbsworth', 'I should like to see the ending. If I may.'],
    () => { give('hollow_script'); setF('hollow_play'); },
    ['Ivy Hollowmoor', 'Try the little velvet stage in the library. That paper looks thin enough to see through with the right light.']]);
  if (!F('hollow_show')) return say([['Ivy Hollowmoor', hollowPlayGoal()]]);
  say([['Mr. Crumbsworth', 'My mother wrote this. Violet. I was the child in the first performance. I was also the tree. We were very short of trees.'],
    ['Ivy Hollowmoor', 'Dash pasted his name over hers and chopped off the rescue. What if we print a proper playbill?'],
    ['Mr. Crumbsworth', 'We can keep the play here and open the manor every Friday. Or put it on wheels. She adored going on tour.'],
    { choices: [
      ['Let the school take it on tour.', [() => { setF('hollow_tour'); setF('hollow_play_done'); }, ['Ivy Hollowmoor', 'I’ll paint the wagon. You can see the real ending from every desk.']]],
      ['Give it a home at the manor.', [() => setF('hollow_play_done'), ['Ivy Hollowmoor', 'Front row for the village children. Friday nights, for as long as I live here.']]],
    ] },
    ['Ivy Hollowmoor', 'And Violet’s name goes above the title. Tell me when you’re ready to face Dash.']]);
}
function hollowPuppet(c,x,y,scale,wolf) {
  c.save(); c.translate(x,y); c.scale(scale,scale);
  const ink = wolf ? '#36314c' : '#872d46';
  if (wolf) {
    c.beginPath(); c.moveTo(-17,-5); c.lineTo(-15,-19); c.lineTo(-6,-12); c.lineTo(6,-12); c.lineTo(13,-20);
    c.lineTo(16,-6); c.lineTo(24,-1); c.lineTo(12,7); c.lineTo(-4,12); c.lineTo(-16,6); c.closePath(); fs(c,ink,2);
    for(const k of [-1,1]){ell(c,5+6*k,-5,2.4,3);fs(c,'#ffd087',0);}
  } else {
    circ(c,0,-6,10); fs(c,ink,1);
    c.beginPath(); c.moveTo(0,-9); c.lineTo(12,14); c.lineTo(-11,14); c.closePath(); fs(c,ink,2);
    circ(c,5,-6,2.3); fs(c,'#ffe08d',0);
    c.fillStyle=ink; c.fillRect(9,0,9,3); rr(c,13,3,8,10,2);fs(c,'#ffe08d',1.6);
  }
  c.restore();
}

// Successive glass plates invert light wherever they overlap. Generate a
// target from a known combination and accept every mask with that print.
function hollowStencilBoards() {
  const masks = [0x18c63,0x9464,0x7c00,0x44220,0x12924,0x4631,0x88888,0x32303,0x4ccc4,0x21080];
  return [[5,19],[7,92],[10,749]].map(([n, solution], i) => {
    const pattern = mask => masks.slice(0,n).reduce((v, plate, j) => mask & 1<<j ? v ^ plate : v,0);
    const goal = pattern(solution);
    const plate = (c,bits,x,y,s) => {
      for(let k=0;k<20;k++) {
        c.fillStyle = bits & 1<<k ? '#432958' : '#f9d88e';
        c.fillRect(x+k%5*s, y+Math.floor(k/5)*s, s-1,s-1);
      }
    };
    return {
      name:['A pinhole in the paper','The erased signature','The cut scene'][i],bg:['#44244e','#1d2039'],
      start:()=>({ mask:0 }), won:b=>pattern(b.mask)===goal,
      note:b=>'Selected plates: ' + (masks.slice(0,n).map((_,j)=>b.mask & 1<<j ? j+1 : '').filter(Boolean).join('  ') || 'none'),
      result:['A purple V shines through.','There’s a pair of scissors in the margin.','A line in tiny script: “Let him save them.”'][i],
      tips:['Two layers of ink in the same square cancel out.', 'Look for squares belonging to just one plate. Decide those first.'],
      guide(b) {
        let best = null, size = Infinity;
        for(let m=0;m<1<<n;m++) if(pattern(m)===goal) {
          const diff = b.mask ^ m, count=diff.toString(2).split('1').length;
          if(count<size){size=count;best=diff;}
        }
        const k = Math.log2(best & -best);
        return (b.mask & 1<<k ? 'Remove' : 'Add') + ' plate ' + (k+1) + '.';
      },
      keys: code => { const k = '1234567890'.indexOf(code.slice(5)); if(code.startsWith('Digit') && k>=0 && k<n)return k; },
      pick(x,y) { for(let k=0;k<n;k++)if(inRect(x,y,15+k%5*139,207+Math.floor(k/5)*91,130,84))return k; },
      move(b,k){b.mask ^= 1<<k;},
      paint(c,b) {
        caseLabel(c,'Your shadow',178,58,17);caseLabel(c,'Match this print',542,58,17);
        for(const x of [103,467])casePanel(c,x-6,70,162,126,'#a36748');
        plate(c,pattern(b.mask),103,74,30);plate(c,goal,467,74,30);
        caseLabel(c,'→',360,133,42);
        for(let k=0;k<n;k++){
          const x=15+k%5*139,y=207+Math.floor(k/5)*91,on=b.mask & 1<<k;
          casePanel(c,x,y,130,84,on?'#91e3c8':'#856087');
          caseLabel(c,k+1,x+22,y+43,18,on?INK:'#fff',32);
          plate(c,masks[k],x+42,y+10,16);
        }
      },
    };
  });
}

// The clues are part of the surviving script, not memorized trivia. Each
// arrangement has one solution. Tap two cards to exchange their positions.
function hollowCueBoards() {
  return [
    ['The first rehearsal',['Door','Bell','Child','Wolf'],[2,0,3,1],[
      'The child appears first. The wolf follows the door immediately.',
      'The bell rings only after the wolf has passed.']],
    ['The fire scene',['Bell','Hill','Wolf','Fire','Door'],[3,1,0,4,2],[
      'The fire starts two beats before the bell. The hill comes between them.',
      'The door slams immediately after the bell. The wolf arrives after the door.']],
    ['The lost sixth cue',['Flame','Wolf','Key','Child','Rain','Bow'],[2,3,0,1,4,5],[
      'Key, then child, with no gap. The flame comes just before the wolf.',
      'Rain falls one beat after the wolf. Bow last. Child before flame.']],
  ].map(([name,names,solution,clues],i) => ({
    name,bg:['#693250','#231c39'],start:()=>({ cast:names.map((_,j)=>j), picked:-1 }),
    won:b=>b.cast.join()===solution.join(),note:b=>b.picked<0?'Choose two cards to swap. Read left to right.':'Select a second card to swap with ' + names[b.cast[b.picked]] + '.',
    result:['Act I. The keepers bolt the door.','Act II. The fire sweeps down the hill.','Act III. A signature in violet.'][i],
    tips:['Read a beat as one card. Keep linked groups together.', 'The first cue is ' + names[solution[0]] + '.'],
    guide(b){
      const k = b.cast.findIndex((v,j)=>v!==solution[j]), j=b.cast.indexOf(solution[k]);
      return 'Exchange card ' + (k+1) + ' and card ' + (j+1) + '.';
    },
    pick(x,y){if(y>=188&&y<=330&&x>=12&&x<708)return Math.floor((x-12)*names.length/696);},
    keys(code){const k=+code.at(-1);if(code.startsWith('Digit') && k>0 && k<=names.length)return k-1;},
    move(b,k){
      if(b.picked<0)b.picked=k;
      else {const j=b.picked; [b.cast[j],b.cast[k]]=[b.cast[k],b.cast[j]]; b.picked=-1;}
    },
    paint(c,b,t){
      casePanel(c,12,48,696,106,'#ffe5b5');
      clues.forEach((line,j)=>caseLabel(c,line,360,82+j*36,18,INK,663));
      b.cast.forEach((id,j)=>{
        const d=696/names.length,x=12+d*(j+0.5),y=b.picked===j?172:190;
        casePanel(c,x-d/2+4,y,d-8,138,b.picked===j?'#86e2c9':'#ffe4b0');
        caseLabel(c,'Cue '+(j+1),x,y+22,15,'#875045');
        const role=names[id];
        if(role==='Wolf'||role==='Child')hollowPuppet(c,x,y+68,1.32,role==='Wolf');
        else caseLabel(c,({Door:'▥',Bell:'◡',Fire:'♨',Flame:'♨',Hill:'▲',Key:'⚿',Rain:'☂',Bow:'★'})[role],x,y+69+Math.sin(t+j)*2,37,'#633043');
        caseLabel(c,role,x,y+112,19,INK,d-14);
      });
      caseLabel(c,'The Lamplighter and the Wolf',360,362,20,'#eebc8d');
    },
  }));
}

function hollowShadowBoards() {
  return [
    [5,[6,2],[4,23],[0,1,8,17,19,20]],
    [6,[27,18],[10,11],[0,1,14,21,22,24,29]],
    [7,[34,13],[7,28],[4,6,9,19,22,24,25,27]],
  ].map(([w,start,goals,walls],index)=>{
    const names = ['left','up','down','right'];
    const won = pair=>pair[0]===goals[0]&&pair[1]===goals[1];
    const step = (pair,k) => {
      const dest=pair.map((p,j)=>{
        const d=[j?1:-1,-w,w,j?-1:1][k],q=p+d;
        return q<0||q>=w*5||walls.includes(q)||Math.abs(q%w-p%w)>1 ? p:q;
      });
      if(dest[0]===dest[1] || (dest[0]===pair[1] && dest[1]===pair[0]) || dest.join()===pair.join())return null;
      return dest;
    };
    const pos = i => [360 + (i%w - (w-1)/2)*74,182+(Math.floor(i/w)-2)*54];
    return {
      name:['The wolf at the gate','Running into the fire','The other side of the hill'][index],bg:['#44244e','#261629'],
      start:()=>[...start],won,note:()=> 'Child follows the arrows. Wolf mirrors left and right. Walls stop just one.',
      result:['No one opens the door.','The wolf turns back.','Both make it home. The whole theatre howls.'][index],
      tips:['Land the child on C and the wolf on W at the same time.', 'Hold one puppet against a tree while the other puppet keeps going.'],
      guide(pair){const k=caseFirstMove(pair,[0,1,2,3],step,won,a=>a.join());return k==null?'Try undoing that move.':'Move the child ' + names[k] + '.';},
      pick(x,y){for(let k=0;k<4;k++)if(inRect(x,y,22+171*k,328,162,54))return k;},
      keys:code=>({ArrowLeft:0,ArrowUp:1,ArrowDown:2,ArrowRight:3})[code],
      move(pair,k){ const next=step(pair,k); if(!next)return 'The strings would tangle. Try a different direction.'; pair.splice(0,2,...next); },
      paint(c,pair,t){
        for(const x of [29,691]){casePanel(c,x-18,51,36,260,'#b13952');casePanel(c,x-23,172,46,15,'#f7c16b');}
        for(let i=0;i<w*5;i++){
          const [x,y]=pos(i),who=goals.indexOf(i),wall=walls.includes(i);
          casePanel(c,x-36,y-26,72,52,wall?'#573c5b':who<0?'#f4cd93':who?'#b2c5ed':'#fea19a','#44244e',5);
          if(wall)caseLabel(c,'▲',x,y,29,'#a5778a');
          if(who>=0&&!pair.includes(i))caseLabel(c,who?'W':'C',x,y,25,'#5c3244');
        }
        pair.forEach((p,i)=>{const [x,y]=pos(p);hollowPuppet(c,x,y+3+Math.sin(t*3+i)*1.5,1.06,i===1);if(p===goals[i])caseLabel(c,'✓',x+23,y-10,18,'#14713c');});
        ['← Left','↑ Up','↓ Down','→ Right'].forEach((v,k)=>pzButton(c,22+171*k,328,162,54,v,false));
      },
    };
  });
}
const HOLLOW_PLAY_TASKS = [
  ['hollow_library',728,'Glass plates','hollow_stencils',hollowStencilBoards,'Tap glass plates to combine their shadows. Ink on top of ink becomes light. Match the print on the right.',
    [['me','There’s still a V under Dash’s name. And a stage direction… “Let him save them.”'],['Ivy Hollowmoor','The rest of the cue cards are upstairs in the portrait gallery. Look for a little stage by the grand stairs.']]],
  ['hollow_gallery',230,'Cue cards','hollow_cast',hollowCueBoards,'Use the directions above the stage. Tap two actors or props to swap their cues.',
    [[null,'You turn over the final card. A name, in tiny block letters. V. CRUMBSWORTH.'],['me','Violet? Victor? The final scene is missing. Maybe we can play it back on the stage in the séance parlour.']]],
  ['hollow_seance',883,'Shadow stage','hollow_show',hollowShadowBoards,'Move the child to C and the wolf to W. Their left and right strings are reversed. They cannot share a square or pass through each other.',
    [[null,'The last puppet bows. A single pair of hands applauds, very softly.'],['Mr. Crumbsworth','When you are ready, would you meet us back in the hall? I think Miss Ivy should hear this, too.']]],
];
HOLLOW_PLAY_TASKS.forEach(([room,x,name,flag,boards,hint,ending],i)=>{
  SCENES[room].actors.push({name,x,y:460,w:92,h:145,hint:'Use the ' + name.toLowerCase(),
    cond:()=>F(i?HOLLOW_PLAY_TASKS[i-1][3]:'hollow_play')&&!F(flag),
    draw: (c,t) => caseProp2D(c,t,'theatre'), model3d: K => caseProp(K,'theatre'),
    talk:()=>openPuzzle(caseBench(flag,name,hint,boards(),()=>{setF(flag);say(ending);})),
  });
});
