// ============================================================
// THE STORMCROWN — the saga finale.
// The Gale's flying fortress, built to lift eight boats out of the sea,
// hangs in a storm over Driftwind Harbor. Ride a storm-kite up a
// thermal, sneak through the lower decks, run the eight-power
// gauntlet, face Captain Corvina Vex on the storm deck, learn the
// truth about a snapped tow-line (she believes the harbor cut her loose), and outrun the collapse.
// Every global here is prefixed crown / CROWN.
// ============================================================
const CROWN_STORY = ['cove', 'moss', 'frost', 'comet', 'hollow', 'volt', 'colossus', 'tangle'];
function crownStampCount() { return S && S.stamps ? CROWN_STORY.filter((id) => S.stamps.includes(id)).length : 0; }
// power id → [fallback name, home island name, how to use it]
const CROWN_PW = {
  cove_grapple: ['Anchor Grapple', 'Tidewhistle Cove', 'Stand under a hook ring and press Q (or the Power button) to zip across.'],
  moss_glow: ['Moonglow', 'Glowmoss Hollow', 'Moonglow lights up the dark. Press Q to flash it and reveal hidden glyph steps.'],
  frost_glide: ['Gust Glide', 'Frostgear Peak', 'Hold jump while you fall to glide. Warm updrafts lift a glider!'],
  comet_dash: ['Comet Dash', 'The Comet Line', 'Press Q for a burst of speed plus an extra air jump. Dash, then jump!'],
  hollow_ghost: ['Ghost Step', 'Hollowmoor Manor', 'Press Q to turn ghostly for a few seconds and walk through the bars.'],
  volt_bound: ['Super Bound', 'Voltage Bay', 'Super Bound gives a higher jump and a double jump: jump again in the air.'],
  colo_clap: ['Thunder Clap', 'Colossus Cay', 'Press Q next to cracked metal to shatter it with a shockwave.'],
  tangle_slow: ['Slow Tick', 'Tanglewatch', 'Press Q to slow down machines and hazards for a few seconds.'],
};
const CROWN_PW_IDS = Object.keys(CROWN_PW);

ISLANDS.crown = {
  name: 'The Stormcrown', tag: 'Eight boats are rising out of the water. Nobody called for a rescue.', order: 99,
  get start() { return !F('crown_launched') ? 'crown_pier' : !F('crown_boarded') ? 'crown_updraft' : F('crown_done') || F('crown_escaped') ? 'crown_party' : F('crown_boss_won') ? 'crown_collapse' : F('crown_atrium_met') ? 'crown_atrium' : F('crown_hold_clear') ? 'crown_barracks' : 'crown_hold'; },
  get spawn() { const s = this.start; return s === 'crown_updraft' ? { x: 700, y: 3140 } : s === 'crown_collapse' ? { x: 160, y: 460 } : s === 'crown_party' ? { x: 700, y: 460 } : s === 'crown_atrium' ? { x: 1000, y: 460 } : s === 'crown_hold' ? { x: 180, y: 460 } : s === 'crown_barracks' ? { x: 120, y: 460 } : { x: 320, y: 460 }; },
  map: { x: 602, y: 254, lx: 52 }, stampColor: '#5b6fe0', secrets: 6, music: 'crown',
  // opens once all 8 stamps are in AND the harbor has watched it rise (hub.js sets saga_crown_risen)
  locked: () => crownStampCount() < 8 || !(S && S.flags && S.flags.saga_crown_risen),
  lockedLabel: 'Storm Clouds', lockedFog: '#55548a', lockedFogSize: 0.6,
  get lockedHint() { return crownStampCount() < 8 ? 'Earn all 8 island stamps to reach it' : 'Fly home to Driftwind Harbor first!'; },
  mapNote: () => (crownStampCount() >= 8 && !(S && S.flags && S.flags.saga_crown_risen) ? 'A storm is breaking over Driftwind Harbor. Fly home to the dock!' : null),
  intro: 'Six red lamps mean abandon ship. They are shining over a harbor full of perfectly good boats. Vex is winching the fleet into her flying fortress, with the crews still aboard. Old Pim knows that distress call. Thirty years ago it was his.',
  goal: () => crownGoal(), quests: () => crownQuests(), bonus: () => crownBonus(),
  rewardCoins: 300, rewardOutfit: 'crown_stormbreaker',
  env3d: { sky: ['#141030', '#2a2a5a', '#4a4a78'], ground: '#1a1a2a', fog: ['#2a2a4a', 1600, 8200], sun: ['#b8c8ff', 1.5, [-0.4, 0.8, 0.5]], hemi: ['#7a8ae0', '#2a2230', 1.0], env: 0.5, exposure: 1.05, bloom: [0.55, 0.6, 0.78], grade: { sat: 1.1, con: 1.08, vig: 0.42, warm: [1.02, 0.98, 1.0], cool: [0.9, 0.95, 1.12] } },
  mapArt(c, t) { crownMapArt(c, t); },
  map3d(K, R) { crownMap3d(K, R); },
  cardArt(c, t, w, h) { crownCardArt(c, t, w, h); },
  stamp(c, t) { crownStampArt(c, t); },
  comicIntro: () => crownComicIntro(),
  comicOutro: () => crownComicOutro(),
};

// ---------- music ----------
// a driving minor-key march for the fortress, a pounding boss theme, a desperate chase and a warm homecoming
SONGS.crown = { bpm: 112, root: 220, wave: 'triangle', swing: 0.08, pad: 'sawtooth',
  mel: [0, null, 3, 7, 8, null, 7, 3, 5, null, 3, 2, 0, null, null, null, 7, null, 8, 10, 12, null, 10, 8, 7, null, 5, 3, 5, null, null, null],
  bass: [0, 0, null, 0, 8, 8, null, 8, 5, 5, null, 5, 7, 7, 7, null],
  chords: [[0, 3, 7], [8, 12, 15], [5, 8, 12], [7, 11, 14]],
  drums: 'k..hs.h.k.khs..h' };
SONGS.crown_boss = { bpm: 150, root: 196, wave: 'square', swing: 0.05, pad: 'sawtooth',
  mel: [0, 0, 3, 0, 7, null, 6, null, 5, 5, 3, 5, 0, null, null, null, 12, null, 10, 8, 7, null, 8, 10, 12, 10, 8, 7, 6, null, 7, null],
  bass: [0, 0, 0, 0, 8, 8, 8, 8, 5, 5, 5, 5, 7, 7, 6, 7],
  chords: [[0, 3, 7], [8, 12, 15], [5, 8, 12], [7, 11, 14]],
  drums: 'k.hsk.hsk.hskkss' };
SONGS.crown_chase = { bpm: 168, root: 233, wave: 'square', swing: 0.04, pad: 'triangle',
  mel: [0, 3, 7, 10, 12, 10, 7, 3, 5, 8, 12, 8, 7, null, 7, null, 0, 3, 7, 10, 12, 15, 14, 12, 10, 12, 10, 7, 8, 7, 5, 3],
  bass: [0, 0, 12, 0, 0, 0, 12, 0, 8, 8, 5, 8, 7, 7, 11, 7],
  chords: [[0, 3, 7], [0, 3, 7], [8, 12, 15], [7, 11, 14]],
  drums: 'k.hsk.hsk.hsk.ss' };
SONGS.crown_home = { bpm: 100, root: 262, wave: 'triangle', swing: 0.25, pad: 'sine',
  mel: [0, null, 4, 7, 12, null, 11, 9, 7, null, 9, 7, 4, null, null, null, 5, null, 9, 12, 14, null, 12, 11, 12, null, 7, 4, 7, null, null, null],
  bass: [0, null, 7, null, 5, null, 9, null, 9, null, 4, null, 7, null, 11, null],
  chords: [[0, 4, 7], [5, 9, 12], [9, 12, 16], [7, 11, 14]],
  drums: 'k..hs..hk.k.s..h' };

OUTFITS.crown_stormbreaker = { name: 'Stormbreaker', price: 0, look: { hat: 'goggles', hatColor: '#c98a3a', shirt: '#3a4a8a', pattern: 'star', extra: 'cape', extraColor: '#ffd25a', pants: '#2a2838', shoes: '#4a3424', scarf: '#62c6c9' } };

// ---------- the cast ----------
const CROWN_LOOK = {
  vex: { skin: '#e9c2a0', hair: 'long', hairColor: '#1d1a26', hat: 'goggles', hatColor: '#c98a3a', shirt: '#5a6274', pattern: 'plain', extra: 'cape', extraColor: '#3a4256', pants: '#2a2838', shoes: '#4a3424', scarf: '#c9a24a', body: 'tall', eyes: 'sleepy', lips: true },
  // The deck hands belong to this crew. Only harbor residents share a look across islands.

  tock: { skin: '#d8d2c0', hair: 'bald', hairColor: '#2a2838', hat: 'tophat', hatColor: '#2a2838', shirt: '#7a5a3a', pattern: 'stripe', extra: 'vest', extraColor: '#c9a24a', pants: '#3a3350', shoes: '#2a2030', glasses: 'monocle', body: 'tall', eyes: 'sleepy' },
  grunt: { skin: '#c98d62', hair: 'tuft', hairColor: '#2a1a14', shirt: '#5a6274', pattern: 'stripe', extra: 'vest', extraColor: '#3a4256', hat: 'beanie', hatColor: '#3a4256', pants: '#2a2838', shoes: '#2a2030', eyes: 'sleepy' },
  grunt2: { skin: '#f2c9a0', hair: 'bob', hairColor: '#6a3a22', shirt: '#5a6274', pattern: 'stripe', extra: 'vest', extraColor: '#3a4256', hat: 'beanie', hatColor: '#3a4256', pants: '#2a2838', shoes: '#2a2030', eyes: 'round', freckles: true },
  bramble: { skin: '#c98d62', hair: 'bald', hairColor: '#2a1a14', beard: '#3a2a22', hat: 'beanie', hatColor: '#3a4256', shirt: '#5a6274', pattern: 'stripe', extra: 'vest', extraColor: '#3a4256', pants: '#2a2838', shoes: '#3b2f4a', body: 'round', eyes: 'sleepy' },
  brine: { skin: '#f2c9a0', hair: 'spiky', hairColor: '#e8524a', hat: 'beanie', hatColor: '#3a4256', shirt: '#5a6274', pattern: 'stripe', extra: 'vest', extraColor: '#3a4256', pants: '#2a2838', shoes: '#3b2f4a', body: 'small', eyes: 'wide' },
  fennick: { skin: '#e7b48e', hair: 'curly', hairColor: '#c98a3a', hat: 'ranger', hatColor: '#6a5a3a', shirt: '#e9d2a8', pattern: 'plaid', extra: 'vest', extraColor: '#5a6274', scarf: '#c9a24a', pants: '#3a3350', shoes: '#4a3424', glasses: 'round', mustache: '#c98a3a', body: 'tall', eyes: 'happy' },
  fennickGale: { skin: '#e7b48e', hair: 'curly', hairColor: '#c98a3a', hat: 'goggles', hatColor: '#c9a24a', shirt: '#5a6274', pattern: 'stripe', extra: 'cape', extraColor: '#3a4256', scarf: '#c9a24a', pants: '#2a2838', shoes: '#4a3424', glasses: 'shades', mustache: '#c98a3a', body: 'tall', eyes: 'round' },
  tamsin: { skin: '#7a4e32', hair: 'bun', hairColor: '#2a1a14', hat: 'bandana', hatColor: '#e8524a', shirt: '#fff3d6', pattern: 'stripe', extra: 'apron', extraColor: '#c98a5a', pants: '#2f5f9a', shoes: '#4a3424', freckles: true, body: 'tall' },
  sleet: { skin: '#995333', hair: 'curly', hairColor: '#302044', hat: 'beanie', hatColor: '#187679', shirt: '#ee772d', pattern: 'stripe', pants: '#343751', glasses: 'round' },
  polisher: { skin: '#f2c89d', hair: 'bob', hairColor: '#be5337', shirt: '#327a83', pants: '#624539', hat: 'none', scarf: '#ffcb52', extra: 'backpack', extraColor: '#884e33' },
  // harbor folk: borrowed from the hub when it defines them, so they look the same everywhere
  wren: { skin: '#c98d62', hair: 'bun', hairColor: '#e8e8f0', hat: 'pirate', hatColor: '#2f5f9a', shirt: '#fff3d6', pattern: 'stripe', extra: 'vest', extraColor: '#2f5f9a', pants: '#3a3350', eyes: 'happy', body: 'tall' },
  pim: { skin: '#e7b48e', hair: 'long', hairColor: '#cfd2dc', hat: 'beanie', hatColor: '#4fb06a', shirt: '#c98a5a', pattern: 'plaid', pants: '#5a4a3a', beard: '#cfd2dc', eyes: 'sleepy', body: 'small' },
  juno: { skin: '#f8dcc0', hair: 'ponytail', hairColor: '#e8524a', hat: 'none', shirt: '#ffd25a', pattern: 'stripe', pants: '#4a7bd8', freckles: true, eyes: 'wide', body: 'small' },
  gully: { skin: '#f2c9a0', hair: 'bald', hairColor: '#ccc', hat: 'cap', hatColor: '#4a7bd8', shirt: '#4a7bd8', extra: 'backpack', extraColor: '#c98a5a', pants: '#3a3350', mustache: '#e8e8f0', glasses: 'round', body: 'round' },
  mabel: { skin: '#8a5a3c', hair: 'curly', hairColor: '#2a1a14', hat: 'bow', hatColor: '#ff8fb8', shirt: '#ff8fb8', pattern: 'dots', extra: 'apron', extraColor: '#fff3d6', pants: '#7a5ac8', lips: true, glasses: 'round' },
};
const CROWN_HUBKEY = { wren: 'wren', pim: 'pim', juno: 'juno', gully: 'gully', mabel: 'mabel' };
// Runs on entering any Stormcrown scene (every island file has loaded by then): where the home island's own look table is
// present, copy it over ours in place, so the finale can never drift from it. Builds without that island keep the copies above.
function crownSyncLooks() {
  if (crownSyncLooks.done) return; crownSyncLooks.done = true;
  const put = (k, src) => { const d = CROWN_LOOK[k]; if (!d || !src || typeof src !== 'object') return; for (const p of Object.keys(d)) delete d[p]; Object.assign(d, src); };
  try { if (typeof HUBLOOK !== 'undefined') for (const k of ['fennick', 'fennickGale', 'bramble', 'brine']) put(k, HUBLOOK[k]); } catch (e) { }



}
function crownL(k) { try { if (CROWN_HUBKEY[k] && typeof HUBLOOK !== 'undefined' && HUBLOOK[CROWN_HUBKEY[k]]) return HUBLOOK[CROWN_HUBKEY[k]]; } catch (e) { } return CROWN_LOOK[k]; }

// transient (unsaved) state for the island's set pieces
const crownS = { expect: null, zip: null, glyphT: 0, flashT: 0, stealth: null, boltT: 3, boss: null, credits: null, trial: null, gateTip: {}, kiteT: 0, launchT: 0 };

// ---------- powers: gates, hints and a safety net ----------
function crownPwName(id) { return (POWERS[id] && POWERS[id].name) || (CROWN_PW[id] ? CROWN_PW[id][0] : id); }
function crownPwState(id) { if (!POWERS[id]) return 'absent'; if (!hasPower(id)) return 'missing'; return S.power === id ? 'on' : 'off'; }
// a gate counts as passable when the power is on, or when this world has no such power at all (bypass route)
const crownBy = (id) => F('crown_by_' + id);
function crownEquip(id) { storyFixSave(); if (!hasPower(id)) return; S.power = id; saveGame(); updatePowerBtn(); sfx('magic'); sparkle(P.x, P.y - 60, (POWERS[id] && POWERS[id].color) || '#c9f0ff', 14); toast(`${crownPwName(id)} equipped!`); }
function crownUsed(id) {
  if (!S) return; const a = Array.isArray(S.flags.crown_pw) ? S.flags.crown_pw.slice() : [];
  if (!a.includes(id)) { a.push(id); S.flags.crown_pw = a; saveGame(); if (CROWN_PW_IDS.every((k) => a.includes(k))) badge('crown_eightwinds'); }
}
// dialogue for a power-gate actor: equip it, grant a missing one, or open a bypass when the power doesn't exist
function crownGateSay(id, what, after) {
  const nm = crownPwName(id), st = crownPwState(id), how = CROWN_PW[id][2], home = CROWN_PW[id][1];
  if (st === 'on') { say([[null, what], ['me', `This is a job for ${nm}. It’s ready!`], [null, how]], after); return; }
  if (st === 'off') {
    say([[null, what], ['me', `I bet ${nm} would get me through. I earned it on ${home}.`], { choices: [
      [`Equip ${nm}`, [() => crownEquip(id), [null, how]]],
      ['Keep my current power', [[null, `You can switch any time: Journal → Powers & pets.`]]],
    ] }], after); return;
  }
  if (st === 'missing') {
    say([[null, what], [null, `Think back to ${home}. You learned a trick there that would work here.`], { choices: [
      ['Reach for it', [() => { grantPower(id); }, [null, `The power of ${home} comes home to you!`]]],
      ['Not now', []],
    ] }], after); return;
  }
  say([[null, what], [null, 'Bramble’s spare planks and a lot of rope will have to do. You rig a way across.'], () => { setF('crown_by_' + id); sfx('click'); }], after);
}
// a quick tip the first time a scene needs a power the player hasn't equipped
function crownTip(id, where) {
  if (crownS.gateTip[where] || !S) return; crownS.gateTip[where] = 1;
  const st = crownPwState(id);
  if (st === 'off') toast(`Tip: this needs ${crownPwName(id)}. Equip it in Journal → Powers & pets, or ask the ${where}.`);
  else if (st === 'missing' || st === 'absent') toast(`Tip: look at the ${where} to find a way through.`);
}
// self-powers (dash, ghost, slow): if the real power didn't do its thing, do it ourselves
function crownExpect(id) { crownS.expect = { id, t: 0.2 }; crownUsed(id); }
function crownExpectTick(dt) {
  const e = crownS.expect; if (!e) return;
  e.t -= dt; if (e.t > 0) return; crownS.expect = null;
  const m = P.mods || {};
  if (e.id === 'comet_dash' && !(m.speed > 1.2)) { powerBoost({ speed: 1.9, airJumps: 1 }, 1.2); sparkle(P.x, P.y - 40, '#ffd6f0', 12); sfx('whoosh'); }
  if (e.id === 'hollow_ghost' && !m.ghost) { powerBoost({ ghost: true }, 5); sfx('magic'); }
  if (e.id === 'tangle_slow' && worldTimeScale() === 1) slowTime(5);
}
// generic scene power handler: self-powers get the safety net; wrong powers near a gate get a nudge
function crownScenePower(id, need) {
  if (id === 'comet_dash' || id === 'hollow_ghost' || id === 'tangle_slow') { crownExpect(id); return false; }
  if (need && need.indexOf(id) < 0 && CROWN_PW[need[0]]) { toast(`Hmm. ${crownPwName(need[0])} might work better here.`); }
  crownUsed(id);
  return false;
}

// ---------- items ----------
function crownIco(c, f) { c.save(); c.lineJoin = 'round'; c.lineCap = 'round'; f(c); c.restore(); }
function crownEmblem2D(c, x, y, r, col = '#c9a24a', bg = '#3a4256') {
  circ(c, x, y, r); fs(c, bg, 2.5); circ(c, x, y, r * 0.78); c.lineWidth = Math.max(2, r * 0.14); c.strokeStyle = col; c.stroke();
  c.beginPath(); for (let i = 0; i <= 26; i++) { const a = i / 26 * TAU * 1.35, rr2 = r * 0.62 * (1 - i / 34); const px = x + Math.cos(a) * rr2, py = y + Math.sin(a) * rr2; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.lineWidth = Math.max(2, r * 0.16); c.strokeStyle = col; c.stroke();
}
ITEMS.crown_canvas = { name: 'Storm-Sail Canvas', desc: 'A huge bolt of waxed sail canvas from Tamsin’s loft. Strong enough to catch a storm.', icon(c) { crownIco(c, (c) => { rr(c, 8, 18, 48, 32, 8); fs(c, '#f0e2c0'); c.strokeStyle = 'rgba(34,28,53,.35)'; c.lineWidth = 2; for (let x = 16; x < 56; x += 9) { c.beginPath(); c.moveTo(x, 20); c.lineTo(x - 4, 48); c.stroke(); } circ(c, 12, 34, 9); fs(c, '#d8c49a'); circ(c, 12, 34, 3); fs(c, '#8a6a3a', 1.5); }); } };
ITEMS.crown_flint = { name: 'Flint Striker', desc: 'Strike it to make a spark. Perfect for lighting the beacon braziers.', icon(c) { crownIco(c, (c) => { rr(c, 10, 30, 30, 14, 5); fs(c, '#7a7a8a'); rr(c, 26, 18, 30, 12, 4); fs(c, '#c98a3a'); c.save(); c.translate(44, 16); c.fillStyle = '#ffd25a'; star(c, 0, 0, 10, 3.5); c.fill(); c.restore(); }); } };
ITEMS.crown_line = { name: 'Kestrel Tow-Line', desc: 'Old Pim’s coil of three-strand “Kestrel braid”. One end is frayed into a messy brush, like it snapped under a huge pull.', icon(c) { crownIco(c, (c) => { for (let i = 0; i < 4; i++) { ell(c, 32, 34, 22 - i * 4, 15 - i * 3); c.lineWidth = 5; c.strokeStyle = i % 2 ? '#c9a46a' : '#a8844a'; c.stroke(); } c.lineWidth = 3; c.strokeStyle = '#c9a46a'; for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(52, 38); c.lineTo(60, 44 + k * 4); c.stroke(); } }); } };
ITEMS.crown_notes = { name: 'Tamsin’s Wind Notes', desc: 'A sailmaker’s cheat sheet about wind and lift.', icon(c) { crownIco(c, (c) => { rr(c, 12, 8, 40, 50, 4); fs(c, '#fdf3d8'); c.fillStyle = 'rgba(34,28,53,.5)'; for (let i = 0; i < 6; i++) c.fillRect(18, 18 + i * 6, 28 - (i % 3) * 6, 2.5); c.strokeStyle = '#4a7bd8'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(18, 52); c.quadraticCurveTo(30, 40, 46, 48); c.stroke(); }); },
  read: { title: 'Tamsin’s Wind Notes', style: 'paper', text: '*Where wind comes from:* the sun warms some air more than other air. Warm air is lighter, so it rises. Cooler air slides in underneath to take its place. That sliding air is WIND.\n*Pressure:* air always flows from HIGH pressure to LOW pressure, like a ball rolling downhill.\n*Thermals:* a fire, a sunny rock or a hot chimney makes a column of rising warm air. Gliders and kites ride them up like an elevator.\n*Lift:* tilt a sail a little into the wind (about 15°) and the air pushes it UP. Too flat: no lift. Too steep (45°): the air tumbles off the back. That’s a STALL.\n*The line:* a kite only flies because someone holds the line. Let go, and it just blows away. — T.R.' } };
ITEMS.crown_keyring = { name: 'Brig Keyring', desc: 'Big iron keys for the brig. Jingly.', icon(c) { crownIco(c, (c) => { circ(c, 22, 22, 12); c.lineWidth = 4; c.strokeStyle = '#9aa3b8'; c.stroke(); for (let i = 0; i < 3; i++) { c.save(); c.translate(26 + i * 8, 32); c.rotate(0.3 - i * 0.25); rr(c, -3, 0, 6, 24, 2); fs(c, '#c9a24a', 2); rr(c, -3, 18, 10, 4, 1); fs(c, '#c9a24a', 1.5); c.restore(); } }); } };
ITEMS.crown_plan = { name: 'Stormcrown Deck Plan', desc: 'A Gale crew map of the fortress.', icon(c) { crownIco(c, (c) => { rr(c, 6, 12, 52, 40, 3); fs(c, '#d8e4f0'); c.strokeStyle = '#3a4a8a'; c.lineWidth = 2; c.beginPath(); c.moveTo(32, 16); c.lineTo(32, 48); c.moveTo(12, 36); c.lineTo(52, 36); c.stroke(); circ(c, 32, 24, 6); fs(c, '#e8524a', 1.5); }); },
  read: { title: 'Stormcrown Deck Plan (crew copy)', style: 'paper', text: '*THE CROWN LIFT* (Windwell Atrium, centre) goes to the Storm Deck. Captain’s orders: it stays SEALED with three Gale Sigils.\n*Deep Sigil:* brig evidence locker. Lower Decks: broken gantry, blackout hold, brig.\n*Chart Sigil:* Mr. Quill, chart room. Wind Wing: the wind shaft, then the vent run.\n*Clock Sigil:* Chief Ratchet, turbine hall. Upper Wing: up the great mast.\n*NOTE:* the lift rides on air pressure. Open the valves from HIGH to LOW or it won’t budge. — Deck Officer' } };
ITEMS.crown_sigil1 = { name: 'Deep Sigil', desc: 'A brass Gale Sigil with a blue anchor-stone. One of three keys to the Crown Lift.', icon(c) { crownEmblem2D(c, 32, 32, 24, '#c9a24a', '#2f5f9a'); } };
ITEMS.crown_sigil2 = { name: 'Chart Sigil', desc: 'A brass Gale Sigil with a green compass-stone. One of three keys to the Crown Lift.', icon(c) { crownEmblem2D(c, 32, 32, 24, '#c9a24a', '#2f8a5a'); } };
ITEMS.crown_sigil3 = { name: 'Clock Sigil', desc: 'A brass Gale Sigil with a red clock-stone. One of three keys to the Crown Lift.', icon(c) { crownEmblem2D(c, 32, 32, 24, '#c9a24a', '#b0405a'); } };

// ---------- badges and the last Island File ----------
BADGES.crown_stowaway = { name: 'Unseen Stowaway', desc: 'Sneaked through the hold and the barracks without being spotted once.' };
BADGES.crown_eightwinds = { name: 'Harbor Watch', desc: 'Used all eight island powers on the Stormcrown.' };
BADGES.crown_calm = { name: 'Eye of the Storm', desc: 'Defeated Captain Vex without being hit.' };
BADGES.crown_stormrun = { name: 'Storm Runner', desc: 'Escaped the collapsing Stormcrown in under 22 seconds.' };
BADGES.crown_hero = { name: 'Captain of the Night Watch', desc: 'Brought the fleet home and rescued the rescuer.' };
BADGES.crown_tea = { name: 'Tea with Villains', desc: 'Had a cup of brig tea with Bramble & Brine.', secret: true };
SAGA.crown_file = { n: 19, island: 'crown', title: 'The Last Order', style: 'letter',
  text: 'To every crew of the Gale, and to Driftwind Harbor, who should read it too.\nThe Stormcrown is grounded. Strike the false distress lamps. Return every boat and pay for every dent.\nFor thirty years I believed one thing: that you let go of me. A rope told me otherwise. It snapped, with the harbor still holding the other end. And a dockhand rowed out every morning at first light, for a year, to look for me.\nI don’t know how to say sorry to a whole harbor. So I’ll start by repairing the ribs of the hospital launch.\nThe Gale is disbanded. Take the swirl off every flag: it was a rider’s mark, and it is going back on a kite. Ratchet, take the paint off the gauges. Bramble: return the biscuits.\n— Corvina Kestrel (formerly Vex)' };

// ---------- journal ----------
function crownSigils() { return ['crown_sigil1', 'crown_sigil2', 'crown_sigil3'].filter((k, i) => has(k) || F('crown_sigplace' + (i + 1))).length; }
function crownKiteParts() { return (F('crown_canvas_on') ? 1 : 0) + (F('crown_line_on') ? 1 : 0); }
function crownBraziers() { return [1, 2, 3].filter((i) => F('crown_brz' + i)).length; }
function crownGoal() {
  if (F('crown_tow_pending')) return 'Talk to Captain Wren at the harbor to take the tow-line.';
  if (!F('crown_intro')) return 'Look up. Something is in the storm.';
  if (!F('crown_met_wren')) return 'Check on Captain Wren and the Kitefish.';
  if (!F('crown_launched')) {
    if (!F('crown_q_kite')) return 'Find Tamsin in the Sail Loft.';
    if (!F('crown_canvas_on')) return has('crown_canvas') ? 'Bring the canvas to the storm-kite frame.' : 'Get the storm-sail canvas from the Sail Loft.';
    if (!F('crown_line_on')) return has('crown_line') ? 'Tie the tow-line onto the storm-kite.' : 'Ask Old Pim for a strong tow-line.';
    if (crownBraziers() < 3) return has('crown_flint') ? `Light the beacon braziers (${crownBraziers()}/3).` : 'Find a flint striker to light the braziers.';
    if (!F('crown_trim')) return 'Trim the storm-kite’s angle, then launch!';
    return 'Launch the storm-kite!';
  }
  if (!F('crown_boarded')) return 'Ride the warm updrafts up to the Stormcrown.';
  if (!F('crown_hold_clear')) return 'Sneak past the searchlights. Hide behind crates.';
  if (!F('crown_barracks_clear')) return 'Slip past the guards in the barracks.';
  if (!F('crown_atrium_met')) return 'Find the heart of the Stormcrown.';
  if (!F('crown_gate_open')) { const n = crownSigils(); return n < 3 ? `Win the three Gale Sigils (${n}/3).` : 'Place the three sigils on the Crown Lift gate.'; }
  if (!F('crown_manifest')&&!F('crown_boss_won')) return 'Use the rescue basket beside the Crown Lift.';
  if (!F('crown_pressure')) return 'Open the lift valves from HIGH to LOW pressure.';
  if (!F('crown_boss_won')) {
    const B = crownS.boss;
    if (B && scene && scene.id === 'crown_storm') return B.phase === 1 ? 'Tilt the sails a little so her gusts fly up.' : B.phase === 2 ? 'Clip a rod’s cable, then stand by it for the strike.' : B.phase === 3 ? 'Shut the open winch feeds. Swap powers as you go.' : 'Show her the truth.';
    return 'Ride the Crown Lift to the Storm Deck. Face Vex.';
  }
  if (!F('crown_escaped')) return 'Run! Get off the collapsing Stormcrown!';
  if (!F('crown_done')) return 'Celebrate with the harbor!';
  if (!F('crown_credits_seen')) return 'Watch the credits from the lookout hill.';
  return 'You did it. The fleet is home.';
}
function crownQuests() {
  const q = [{ name: 'Build the storm-kite', done: F('crown_launched'), hint: 'Canvas from the loft, a tow-line from Old Pim, three lit braziers for a thermal, then trim the angle.' }];
  if (F('crown_launched')) q.push({ name: 'Board the Stormcrown', done: F('crown_boarded'), hint: 'Stay inside the shimmering warm-air columns. They lift you up.' });
  if (F('crown_boarded')) q.push({ name: 'Sneak through the lower decks', done: F('crown_barracks_clear'), hint: 'Stand behind cover while lights or guards look your way. Move when they look away.' });
  if (F('crown_atrium_met')) {
    q.push({ name: 'Deep Sigil: the brig', done: crownSigils() >= 1 && (has('crown_sigil1') || F('crown_sigplace1')), hint: 'Left door: broken gantry (Anchor Grapple), blackout hold (Moonglow), brig (Ghost Step).' });
    q.push({ name: 'Chart Sigil: Fennick Quill', done: has('crown_sigil2') || F('crown_sigplace2'), hint: 'Right door: the wind shaft (Gust Glide), then the vent run (Comet Dash).' });
    q.push({ name: 'Clock Sigil: Chief Ratchet', done: has('crown_sigil3') || F('crown_sigplace3'), hint: 'Mast stair: climb with Super Bound, then the turbine (Thunder Clap, Slow Tick).' });
    q.push({ name: 'Save the eight crews', done: F('crown_manifest') || F('crown_boss_won'), hint: 'Free the signal keepers in the brig. Use the paired winches left of the Crown Lift.' });
    q.push({ name: 'Power the Crown Lift', done: F('crown_pressure'), hint: 'Air flows from HIGH pressure to LOW. Read the gauges.' });
  }
  if (F('crown_pressure')) q.push({ name: 'Stop Captain Vex', done: F('crown_boss_won'), hint: 'Use the deck itself: tilt the sails, ground the lightning, cut the winch feeds. You can swap powers at any time, even mid-fight: Journal → Powers & pets, or click the signs on the deck.' });
  if (F('crown_boss_won')) q.push({ name: 'Escape the Stormcrown', done: F('crown_escaped'), hint: 'Keep running right. Jump the gaps. Leap for the Kitefish!' });
  if (F('crown_tow_pending') || F('crown_held_fast')) q.push({ name: 'Take the other end', done: F('crown_held_fast'), hint: 'Talk to Wren. Ease through positive gusts, haul on negative ones.' });
  if (F('crown_escaped')) q.push({ name: 'Come home', done: F('crown_done'), hint: 'The whole harbor is waiting.' });
  q.push({ name: 'Bramble & Brine', done: F('crown_bb_free'), hint: 'They were fired and locked up in the brig.' });
  return q;
}
function crownBonus() {
  const sec = Object.keys(S.collected).filter((k) => k.startsWith('secret_crown_')).length;
  return [
    { name: 'Storm Runner: escape in under 22 seconds', done: S.badges.includes('crown_stormrun'), hint: 'Bramble runs practice escapes at the harbor party. Comet Dash helps!' },
    { name: 'Eye of the Storm: beat Vex without a hit', done: S.badges.includes('crown_calm'), hint: 'Vex offers a friendly rematch at the harbor party.' },
    { name: `Find all ${ISLANDS.crown.secrets} Stormcrown secrets (${sec})`, done: sec >= ISLANDS.crown.secrets, hint: 'Look up high, in the dark and off to the sides of the big drops. The Kitefish at the party flies you back to the Sail Loft or the Stormcrown.' },
    { name: 'Harbor Watch: use every power on the Stormcrown', done: S.badges.includes('crown_eightwinds'), hint: 'Some powers can be used in more than one place.' },
  ];
}
function crownSecretGet(label) { return () => { toast(`${label}`); }; }

// ============================================================
// 2D art: map icon, landing card, stamp, comics and a simple 2D fallback for every scene
// ============================================================
function crownFort2D(c, x, y, s, t, calm) {
  c.save(); c.translate(x, y); c.scale(s, s);
  // storm skirt
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + t * 0.2; c.fillStyle = calm ? 'rgba(255,240,220,.55)' : i % 2 ? 'rgba(58,56,96,.9)' : 'rgba(42,40,74,.9)'; circ(c, Math.cos(a) * 92, 70 + Math.sin(a) * 14, 26 + (i % 3) * 6); c.fill(); }
  // inverted hull
  c.beginPath(); c.moveTo(-96, 0); c.lineTo(96, 0); c.lineTo(40, 70); c.lineTo(8, 128); c.lineTo(-30, 82); c.closePath(); fs(c, '#4a4a64');
  c.fillStyle = '#c9a24a'; c.fillRect(-84, 14, 168, 6); c.fillRect(-56, 44, 112, 5);
  for (let i = -3; i <= 3; i++) { circ(c, i * 22, 30, 4.5); fs(c, calm ? '#ffe9a0' : '#9fd0ff', 1.5); }
  // deck, towers and spire
  ell(c, 0, 0, 100, 14); fs(c, '#6a6a86');
  for (const k of [-1, 1]) { rr(c, k * 58 - 8, -46, 16, 46, 3); fs(c, '#5a5a78'); }
  c.beginPath(); c.moveTo(-14, 0); c.lineTo(-10, -92); c.lineTo(0, -112); c.lineTo(10, -92); c.lineTo(14, 0); c.closePath(); fs(c, '#5a5a78');
  circ(c, 0, -60, 8); fs(c, calm ? '#ffd25a' : '#9b7bff', 2);
  // vanes on the rim
  for (let i = 0; i < 5; i++) {
    const vx = -80 + i * 40, vy = -12 - (i % 2) * 10; c.save(); c.translate(vx, vy); c.rotate(t * (calm ? 0.8 : 3) + i);
    for (let k = 0; k < 4; k++) { c.rotate(TAU / 4); c.beginPath(); c.moveTo(0, 0); c.lineTo(-4, -18); c.lineTo(4, -18); c.closePath(); fs(c, '#f0e2c0', 1.5); }
    c.restore();
  }
  // crown ring
  c.save(); c.translate(0, -122); c.scale(1, 0.35); circ(c, 0, 0, 30); c.lineWidth = 6; c.strokeStyle = calm ? '#ffd25a' : '#9fd0ff'; c.stroke(); c.restore();
  if (!calm && (t % 3.1) < 0.12) { c.strokeStyle = '#eef4ff'; c.lineWidth = 3; c.beginPath(); c.moveTo(30, 90); c.lineTo(46, 130); c.lineTo(36, 132); c.lineTo(54, 180); c.stroke(); }
  c.restore();
}
function crownMapArt(c, t) {
  c.save(); c.translate(0, -70 + Math.sin(t * 0.9) * 5);
  crownFort2D(c, 0, 0, 0.62, t, F('crown_done'));
  c.restore();
}
function crownStormBg(c, w, h, t, calm) {
  c.fillStyle = vgrad(c, 0, h, calm ? ['#ff9a6a', '#ffc98a', '#ffe9c8'] : ['#141030', '#2a2a5a', '#4a4a78']); c.fillRect(0, 0, w, h);
  for (let i = 0; i < 7; i++) { c.fillStyle = calm ? 'rgba(255,240,220,.35)' : 'rgba(20,18,40,.45)'; circ(c, (i * 97 + t * 8) % (w + 80) - 40, 30 + (i % 3) * 22, 40 + (i % 2) * 14); c.fill(); }
}
function crownHarbor2D(c, w, gy, t, lit = true) {
  c.fillStyle = '#1a2a4a'; c.fillRect(0, gy, w, 400);
  for (let i = 0; i < 9; i++) { const x = i * w / 9 + 10, hh = 30 + (i * 37 % 26); rr(c, x, gy - hh, w / 9 - 12, hh, 3); fs(c, ['#3a3a5a', '#4a3a5a', '#3a4a5a'][i % 3], 1.5); if (lit) { c.fillStyle = '#ffd27a'; c.fillRect(x + 8, gy - hh + 10, 7, 7); c.fillRect(x + 22, gy - hh + 10, 7, 7); } }
  rr(c, w - 50, gy - 90, 18, 90, 3); fs(c, '#f4ead8', 1.5); circ(c, w - 41, gy - 92, 8); fs(c, '#ffe9a0', 1.5);
}
function crownCardArt(c, t, w, h) {
  crownStormBg(c, w, h, t, false);
  crownHarbor2D(c, w, h - 26, t);
  crownFort2D(c, w * 0.66, 66 + Math.sin(t) * 4, 0.55, t, false);
  c.save(); c.translate(w * 0.2, 120 + Math.sin(t * 1.6) * 5); drawKitefish(c, t, 0.32); c.restore();
}
function crownStampArt(c, t) {
  c.fillStyle = '#5b6fe0';
  c.beginPath(); c.moveTo(-60, 30); c.lineTo(-66, -34); c.lineTo(-32, -6); c.lineTo(0, -52); c.lineTo(32, -6); c.lineTo(66, -34); c.lineTo(60, 30); c.closePath(); fs(c, '#5b6fe0', 5);
  rr(c, -62, 26, 124, 18, 6); fs(c, '#c9a24a', 4);
  for (const x of [-66, 0, 66]) { circ(c, x, x ? -36 : -54, 8); fs(c, '#ffd25a', 3); }
  c.lineWidth = 6; c.strokeStyle = '#fff8ea'; c.beginPath(); for (let i = 0; i <= 20; i++) { const a = i / 20 * TAU * 1.2, r = 24 * (1 - i / 26); const px = Math.cos(a) * r, py = 0 + Math.sin(a) * r; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke();
  c.fillStyle = '#ffd25a'; c.beginPath(); c.moveTo(10, 52); c.lineTo(-2, 70); c.lineTo(6, 70); c.lineTo(-6, 90); c.lineTo(16, 64); c.lineTo(8, 64); c.lineTo(18, 52); c.closePath(); fs(c, '#ffd25a', 3);
}
function crownComicIntro() {
  return [
    [{ wide: true, caption: 'At midnight every boat in the harbor weighed anchor. Nobody had touched the ropes.', draw(c, t, w, h) { crownStormBg(c, w, h, t, false); crownHarbor2D(c, w, h - 40, t); crownFort2D(c, w * 0.55, 70 + Math.sin(t) * 4, 0.7, t, false); panelSfx(c, 'KRAKA-BOOM!', 120, 60, 30, '#cfe0ff'); } }],
    [{ caption: 'Captain Vex is calling every boat to an emergency that never happened.', draw(c, t, w, h) { panelBg(c, w, h, ['#1a1438', '#3a3a6a']); c.fillStyle = 'rgba(160,190,255,.5)'; circ(c, 186, 120, 40 + Math.sin(t * 5) * 4); c.fill(); panelPerson(c, CROWN_LOOK.vex, 150, 220, 2.1, { facing: 1, mood: 'smug' }); panelBubble(c, 150, 36, 'All boats. Follow the red lights.', 130, 70); } },
      { caption: 'You have eight powers, a harbor full of friends, and no way up.', draw(c, t, w, h) { panelBg(c, w, h, ['#22285a', '#4a4a7a']); crownHarbor2D(c, w, 200, t); panelPlayer(c, 110, 214, 1.8, { facing: 1, mood: 'wow' }); panelPerson(c, crownL('wren'), 200, 214, 1.8, { facing: -1 }); crownFort2D(c, 240, 50, 0.32, t, false); } }],
  ];
}
function crownComicOutro() {
  return [[{ wide: true, caption: 'Eight boats came home. So did a rider missing for thirty years.', draw(c, t, w, h) { crownStormBg(c, w, h, t, true); crownHarbor2D(c, w, h - 40, t); crownFort2D(c, w * 0.75, 60, 0.4, t, true); panelPerson(c, crownL('pim'), 250, h - 30, 1.5, { facing: 1, mood: 'happy' }); panelPerson(c, CROWN_LOOK.vex, 310, h - 30, 1.5, { facing: -1, mood: 'happy' }); panelPlayer(c, 400, h - 30, 1.5, { facing: -1, mood: 'happy' }); for (let i = 0; i < 6; i++) { c.fillStyle = ['#ffd25a', '#ff8fb8', '#62c6c9'][i % 3]; star(c, 60 + i * 95, 40 + (i % 2) * 30, 10 + (t * 20 % 6), 4); c.fill(); } } }]];
}
// the plain 2D fallback for machines without WebGL
function crownBg2D(kind) {
  return function (c) {
    const calm = kind === 'home', t = T;
    if (kind === 'in') { c.fillStyle = vgrad(c, 0, H, ['#2a2c40', '#3a3e58', '#22243a']); c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(201,162,74,.35)'; for (let x = -((cam.x * 0.5) % 180); x < W; x += 180) c.fillRect(x, 0, 10, H); return; }
    if (kind === 'dark') { c.fillStyle = '#0a0a16'; c.fillRect(0, 0, W, H); return; }
    crownStormBg(c, W, H, t, calm);
    if (kind === 'harbor' || calm) crownHarbor2D(c, W, H - 120 - (cam.y * 0.1), t);
  };
}

// ============================================================
// 3D kit: storm sky, lightning, rain, hull interiors and set pieces
// ============================================================
const CROWN3 = { brass: '#c9a24a', iron: '#4a4f66', dark: '#2a2c3e', copper: '#b8703a', canvas: '#efe0bc', wall: '#454a62', rivet: '#8a90a8', glass: '#7a9ae8', gale: '#3a4256' };
const crownBr = (o) => ({ col: CROWN3.brass, metal: 0.75, rough: 0.32, ...o });
const crownIr = (o) => ({ col: CROWN3.iron, metal: 0.45, rough: 0.55, tex: 'metal', tile: 80, ...o });
// a cylinder lying along x from x1 to x2 at game y, depth z
function crownRodX(K, x1, x2, y, z, r, o = {}) { const m = K.cyl({ x: (x1 + x2) / 2, y: y + (x2 - x1) / 2, z, r, h: x2 - x1, seg: o.seg || 12, ...o }); m.rotation.z = Math.PI / 2; m.position.y = -y; return m; }
function crownRodZ(K, z1, z2, x, y, r, o = {}) { const m = K.cyl({ x, y, z: (z1 + z2) / 2, r, h: z2 - z1, seg: o.seg || 12, ...o }); m.rotation.x = Math.PI / 2; m.position.y = -y; return m; }
function crownBake(K, g) { M3.bake(g); return g; }
// the Gale emblem: a gust swirl in a brass ring, as a picture
function crownEmblemPic(K, o) {
  return K.picture({ x: o.x, y: o.y, z: o.z || 0, w: o.r * 2, h: o.r * 2, key: 'crownEmb' + (o.bg || ''), alpha: true, glow: o.glow || 0, parent: o.parent, draw(c, w, h) { crownEmblem2D(c, w / 2, h / 2, w / 2 - 2, '#e0b85a', o.bg || '#3a4256'); } });
}
// a caged bulkhead lamp; light: adds a real point light (count them!)
function crownLamp(K, o) {
  const g = K.group({ x: o.x, y: o.y, z: o.z || 0 });
  K.box({ parent: g, x: 0, y: -26, w: 30, h: 8, d: 30, col: CROWN3.dark, metal: 0.5, rough: 0.4 });
  K.sphere({ parent: g, x: 0, y: -12, r: 11, col: o.col || '#ffd99a', glow: 2.6, cast: false });
  for (let i = 0; i < 4; i++) { const a = i / 4 * TAU; K.box({ parent: g, x: Math.cos(a) * 12, y: 0, z: Math.sin(a) * 12, w: 2.5, h: 26, d: 2.5, col: CROWN3.brass, metal: 0.7, rough: 0.3 }); }
  if (o.hang) K.cyl({ parent: g, x: 0, y: -26, r: 1.5, h: o.hang, col: '#2a2a32' });
  K.glow({ x: o.x, y: o.y - 12, z: (o.z || 0) + 4, r: o.gr || 70, col: o.col || '#ffd99a', opacity: 0.5 });
  if (o.light) K.light({ x: o.x, y: o.y - 10, z: (o.z || 0) + 40, col: o.col || '#ffd9a0', int: o.int || 1.3, dist: o.dist || 420, flicker: o.flicker });
  return g;
}
// a spinning gear in the x-y plane
function crownGear(K, o) {
  const g = K.group({ x: o.x, y: o.y, z: o.z || 0, dynamic: true }), r = o.r || 40, n = o.teeth || 12, col = o.col || CROWN3.brass;
  K.cyl({ parent: g, x: 0, y: (o.t || 10) / 2, r: r * 0.86, h: o.t || 10, seg: 28, col, metal: 0.55, rough: 0.62, rx: Math.PI / 2 }).position.set(0, 0, 0);   // brushed brass: polished teeth flashed white slivers as they turned
  for (let i = 0; i < n; i++) { const a = i / n * TAU, b = K.box({ parent: g, x: Math.cos(a) * r * 0.94, y: -Math.sin(a) * r * 0.94 + r * 0.09, w: r * 0.18, h: r * 0.18, d: (o.t || 10), col, metal: 0.55, rough: 0.62 }); b.rotation.z = a; }
  K.cyl({ parent: g, x: 0, y: (o.t || 10) / 2 + 2, r: r * 0.22, h: (o.t || 10) + 4, seg: 14, col: CROWN3.dark, metal: 0.5, rx: Math.PI / 2 }).position.set(0, 0, 0);
  for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; K.cyl({ parent: g, x: Math.cos(a) * r * 0.55, y: 0, r: r * 0.13, h: (o.t || 10) + 1, seg: 10, col: CROWN3.dark, rx: Math.PI / 2 }).position.set(Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, 0); }
  crownBake(K, g);
  const sp = o.spd ?? 0.5; K.anim((t, dt) => { g.rotation.z += sp * dt * (o.slow ? worldTimeScale() : 1); });
  return g;
}
// a wind-vane rotor: four canvas sails on brass arms, spinning around z (facing the camera)
function crownVane(K, o) {
  const s = o.s || 1, g = K.group({ x: o.x, y: o.y, z: o.z || 0, s, dynamic: true });
  const hub = K.group({ parent: g, x: 0, y: 0, dynamic: true });
  K.sphere({ parent: hub, x: 0, y: 0, r: 14, col: CROWN3.brass, metal: 0.8, rough: 0.3 });
  for (let i = 0; i < 4; i++) {
    const arm = K.group({ parent: hub, x: 0, y: 0, rz: i / 4 * TAU });
    K.box({ parent: arm, x: 0, y: 0, w: 6, h: 110, d: 6, col: CROWN3.brass, metal: 0.7, rough: 0.35 });
    K.extrude({ parent: arm, pts: [[4, -14], [40, -30], [34, -108], [4, -104]], d: 3, col: o.sail || CROWN3.canvas, rough: 0.95 });
  }
  crownBake(K, hub);
  if (o.mast !== false) { K.cyl({ parent: g, x: 0, y: o.mastH || 160, r: 6, h: o.mastH || 160, col: CROWN3.iron, metal: 0.5, rough: 0.5 }); K.box({ parent: g, x: 0, y: 4, w: 30, h: 30, d: 22, z: -10, col: CROWN3.dark, metal: 0.4, r: 4 }); }
  const sp = o.spd ?? 1.6; let a = 0;
  K.anim((t, dt) => { const k = o.speedFn ? o.speedFn() : 1; a += sp * k * dt; hub.rotation.z = a; });
  return { g, hub };
}
// a winch: brass lantern with a glowing glass belly
function crownDrum(K, o) {
  const g = K.group({ x: o.x, y: o.y, z: o.z || 0, s: o.s || 1 });
  K.cyl({ parent: g, x: 0, y: 0, r: 16, h: 8, col: CROWN3.brass, metal: 0.8, rough: 0.3 });
  K.sphere({ parent: g, x: 0, y: -24, r: 15, sy: 1.15, col: o.col || '#9fd0ff', glow: o.glow ?? 1.8, rough: 0.1, cast: false });
  for (let i = 0; i < 4; i++) { const a = i / 4 * TAU; K.box({ parent: g, x: Math.cos(a) * 15, y: -6, z: Math.sin(a) * 15, w: 3, h: 38, d: 3, col: CROWN3.brass, metal: 0.8 }); }
  K.cyl({ parent: g, x: 0, y: -42, r: 12, rt: 4, h: 12, col: CROWN3.brass, metal: 0.8, rough: 0.3 });
  K.torus({ parent: g, x: 0, y: -58, r: 7, t: 2, col: CROWN3.brass, metal: 0.8 });
  return g;
}
// a clock face on a transparent square: rim, twelve ticks, XII III VI IX, and (when time is a number of hours) two hands
function crownClockFace(c, w, h, time) {
  const r = w / 2; c.translate(r, h / 2); c.strokeStyle = '#3a2a1a'; c.fillStyle = '#3a2a1a'; c.lineCap = 'round';
  c.lineWidth = r * 0.05; c.beginPath(); c.arc(0, 0, r * 0.93, 0, 6.3); c.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832; c.lineWidth = r * (i % 3 ? 0.035 : 0.07); c.beginPath(); c.moveTo(Math.sin(a) * r * 0.8, -Math.cos(a) * r * 0.8); c.lineTo(Math.sin(a) * r * 0.9, -Math.cos(a) * r * 0.9); c.stroke(); }
  c.font = `800 ${r * 0.26}px Nunito, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
  ['XII', 'III', 'VI', 'IX'].forEach((n, i) => { const a = i / 4 * 6.2832; c.fillText(n, Math.sin(a) * r * 0.6, -Math.cos(a) * r * 0.6 + r * 0.02); });
  if (time != null) { const hand = (a, len, lw) => { c.lineWidth = lw; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(a) * len, -Math.cos(a) * len); c.stroke(); }; hand((time % 12) / 12 * 6.2832, r * 0.42, r * 0.09); hand((time % 1) * 6.2832, r * 0.7, r * 0.06); c.beginPath(); c.arc(0, 0, r * 0.08, 0, 6.3); c.fill(); }
}
// a cargo crate, optionally stencilled with the Gale emblem
function crownCrate(K, o) {
  const w = o.w || 70, h = o.h || w, d = o.d || w;
  K.box({ x: o.x, y: o.y, z: o.z || 0, w, h, d, col: o.col || '#8a6a4a', tex: 'planks', tile: 50, r: 3 });
  for (const k of [-1, 1]) K.box({ x: o.x + k * (w / 2 - 5), y: o.y, z: o.z || 0, w: 9, h: h + 1, d: d + 2, col: '#4a3a2a', r: 2 });
  if (o.gale !== false) crownEmblemPic(K, { x: o.x, y: o.y - h / 2, z: (o.z || 0) + d / 2 + 1.5, r: Math.min(w, h) * 0.28 });
}
// metal tube through points [[x,y,z],...]
function crownPipe(K, pts, o = {}) {
  const T3 = K.T, curve = new T3.CatmullRomCurve3(pts.map(([x, y, z]) => K.V(x, y, z || 0)), false, 'catmullrom', 0.05);
  const m = new T3.Mesh(new T3.TubeGeometry(curve, o.seg || 32, o.r || 8, 10), M3.std(o.col || CROWN3.copper, { metal: 0.7, rough: 0.35 }));
  m.castShadow = true; m.receiveShadow = true; return K.add(m);
}
// falling rain streaks (custom points shader: fast and slanted)
function crownRain(K, o) {
  const T3 = K.T, n = o.n || 300, pos = new Float32Array(n * 3), seed = new Float32Array(n), H3 = (o.y2 - o.y1);
  for (let i = 0; i < n; i++) { pos[i * 3] = o.x1 + M3.hsh(i * 1.3 + 7) * (o.x2 - o.x1); pos[i * 3 + 1] = -(o.y1 + M3.hsh(i * 2.7 + 3) * H3); pos[i * 3 + 2] = (o.z1 ?? -300) + M3.hsh(i * 4.1 + 1) * ((o.z2 ?? 200) - (o.z1 ?? -300)); seed[i] = M3.hsh(i * 9.9 + 2); }
  const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(pos, 3)); g.setAttribute('seed', new T3.BufferAttribute(seed, 1));
  const m = new T3.ShaderMaterial({ transparent: true, depthWrite: false, blending: T3.AdditiveBlending,
    uniforms: { uTime: R3.time, uCol: { value: new T3.Color(o.col || '#a8c0ff') }, uSize: { value: 1 } },
    vertexShader: `uniform float uTime, uSize; attribute float seed; varying float vA;
      void main(){ vec3 p = position; float f = mod(uTime * (${(o.spd || 900).toFixed(1)} + seed * 300.0) + seed * ${H3.toFixed(1)}, ${H3.toFixed(1)});
        p.y = position.y - f; p.x = position.x - f * ${(o.slant ?? 0.22).toFixed(3)}; vA = 0.4 + seed * 0.6;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_PointSize = uSize * ${(o.size || 26).toFixed(1)} * (${R3.D.toFixed(1)} / -mv.z); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform vec3 uCol; varying float vA; void main(){ vec2 d = gl_PointCoord - 0.5; float a = smoothstep(0.06, 0.0, abs(d.x - d.y * ${(o.slant ?? 0.22).toFixed(3)})) * (1.0 - smoothstep(0.3, 0.5, abs(d.y))); gl_FragColor = vec4(uCol, a * vA * ${(o.opacity ?? 0.55).toFixed(2)}); }` });
  m.uniforms.uSize = { get value() { return R3.h / H; } };
  const pts = new T3.Points(g, m); pts.frustumCulled = false; pts.userData.dynamic = true; return K.add(pts);
}
// storm clouds, lightning that really flashes the scene, and (optionally) the sea and harbor far below
function crownStorm(K, o = {}) {
  const x1 = o.x1 ?? -1500, x2 = o.x2 ?? 4000, cy = o.cy ?? 100;
  for (let i = 0; i < (o.clouds ?? 9); i++) { const x = x1 + (x2 - x1) * (i + M3.hsh(i * 3.3)) / (o.clouds ?? 9); M3.bake(K.cloud({ x, y: cy + M3.hsh(i * 7.1) * (o.cloudSpan ?? 260), z: -2400 - M3.hsh(i * 1.9) * 1800, s: 2.2 + M3.hsh(i) * 1.8, col: o.calm ? '#ffe6d0' : '#3e3c66', shade: o.calm ? '#f4b8a0' : '#2a2a4c', drift: o.calm ? 6 : 14, span: 6000 })); }
  if (o.sea !== false && o.seaY != null) {
    K.water({ x1: x1 - 3000, x2: x2 + 3000, y: o.seaY, z1: -9000, z2: -700, col: o.calm ? '#3a7ab0' : '#1a2a4a', amp: 9, deep: o.calm ? '#1a3a6a' : '#0a1224', opacity: 1 });
    if (o.harbor) crownHarborFar(K, { x: o.harbor, y: o.seaY, z: o.harborZ ?? -3400, s: o.harborS ?? 2.2, calm: o.calm });
  }
  if (o.calm) return;
  // lightning bolts: a few jagged ribbons in the sky, flashed one at a time
  const T3 = K.T, bolts = [];
  for (let i = 0; i < 3; i++) {
    const pts = []; let x = 0, y = 0; pts.push([x, y]);
    for (let k = 0; k < 9; k++) { x += (M3.hsh(i * 11 + k) - 0.5) * 140; y += 80 + M3.hsh(i * 5 + k) * 40; pts.push([x, y]); }
    const shape = [...pts.map(([px, py]) => [px - 7, py]), ...pts.slice().reverse().map(([px, py]) => [px + 7, py])];
    const bz = -2600 - i * 500, bx = x1 + 400 + (x2 - x1 - 800) * (i + 0.5) / 3;
    const m = K.extrude({ pts: shape, d: 4, z: bz, mat: M3.basic('#e8f0ff', { fog: false }), cast: false, recv: false }); m.position.x = bx; m.position.y = -(cy - 400); m.visible = false; m.userData.dynamic = true; m.material.toneMapped = false;
    bolts.push(m);
  }
  let next = 1.5 + M3.hsh(cy) * 3, on = 0, which = 0;
  const base = R3.hemi.intensity;
  K.anim((t, dt) => {
    next -= dt;
    if (next <= 0) { which = Math.floor(Math.random() * bolts.length); on = 0.32; next = 4 + Math.random() * 6; if (o.thunder !== false) setTimeout(() => { if (mode === 'play' && scene && scene.island === 'crown') sfx('thud'); }, 300); }
    if (on > 0) { on -= dt; const f = on > 0.22 || (on < 0.14 && on > 0.06) ? 1 : 0; bolts.forEach((b, i) => { b.visible = f && i === which; }); R3.hemi.intensity = base + f * 2.2; }
    else { bolts.forEach((b) => { b.visible = false; }); R3.hemi.intensity = base; }
  });
}
// the harbor far below: houses with lit windows, the lighthouse, the statue's plinth
function crownHarborFar(K, o) {
  const g = K.group({ x: o.x, y: o.y, z: o.z, s: o.s || 1 });
  K.box({ parent: g, x: 0, y: 14, w: 1100, h: 40, d: 260, col: '#4a3a32', tex: 'stone', tile: 120 });
  const cols = ['#d8c4b0', '#c0ccd8', '#e0d4a8', '#d4c0d8'], roofs = ['#8a4a42', '#4a5a8a', '#6a4a7a', '#8a6a3a'];
  for (let i = 0; i < 11; i++) {
    const x = -480 + i * 92, h = 60 + M3.hsh(i * 3.1) * 50;
    K.box({ parent: g, x, y: -6, w: 76, h, d: 70, z: -40 + (i % 2) * 30, col: cols[i % 4], r: 2 });
    K.roof({ parent: g, x, y: -6 - h, w: 76, h: 30, d: 70, col: roofs[i % 4], z: -40 + (i % 2) * 30 });
    for (const wx of [-18, 18]) K.box({ parent: g, x: x + wx, y: -6 - h * 0.45, w: 14, h: 16, d: 4, z: -40 + (i % 2) * 30 + 36, col: '#ffd27a', glow: o.calm ? 1.2 : 2.4, cast: false });
  }
  K.cyl({ parent: g, x: 560, y: -6, r: 22, rt: 16, h: 170, col: '#f4ead8' }); K.box({ parent: g, x: 560, y: -176, w: 30, h: 26, d: 30, col: '#ffe9a0', glow: 3, cast: false }); K.cone({ parent: g, x: 560, y: -200, r: 24, h: 26, col: '#3a3a4a' });
  K.glow({ x: o.x + 560 * (o.s || 1), y: o.y - 188 * (o.s || 1), z: o.z + 20, r: 160, col: '#ffe6a0', opacity: 0.6, pulse: 2 });
  for (let i = 0; i < 6; i++) K.glow({ x: o.x + (-420 + i * 170) * (o.s || 1), y: o.y - 60 * (o.s || 1), z: o.z + 60, r: 90, col: '#ffcf80', opacity: 0.35 });
}
// the Stormcrown itself: inverted rock-and-brass hull, deck towers, eight spinning vanes, a crown ring and a storm skirt
function crownFort3d(K, o) {
  const s = o.s || 1, calm = !!o.calm, g = K.group({ x: o.x, y: o.y, z: o.z || 0, s, dynamic: true });
  const body = K.group({ parent: g, x: 0, y: 0 });
  K.cyl({ parent: body, x: 0, y: 130, rt: 104, rb: 10, h: 130, seg: 14, col: '#4a4a62', flat: true, rough: 0.9 });
  for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; K.sphere({ parent: body, x: Math.cos(a) * 52, y: 100 + M3.hsh(i) * 30, z: Math.sin(a) * 52, r: 16 + M3.hsh(i * 3) * 10, ico: 0, flat: true, col: '#3a3a52' }); }
  K.torus({ parent: body, x: 0, y: 22, r: 92, t: 5, col: CROWN3.brass, metal: 0.8, rough: 0.3, rx: Math.PI / 2 });
  K.torus({ parent: body, x: 0, y: 66, r: 56, t: 4, col: CROWN3.brass, metal: 0.8, rough: 0.3, rx: Math.PI / 2 });
  for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; K.box({ parent: body, x: Math.cos(a) * 86, y: 38, z: Math.sin(a) * 86, w: 10, h: 10, d: 4, ry: -a + Math.PI / 2, col: calm ? '#ffe09a' : '#9fc4ff', glow: 2.4, cast: false }); }
  K.cyl({ parent: body, x: 0, y: 0, r: 108, h: 12, seg: 28, col: '#5a5a76', metal: 0.3, rough: 0.6 });
  K.torus({ parent: body, x: 0, y: -10, r: 108, t: 3, col: CROWN3.brass, metal: 0.8, rough: 0.3, rx: Math.PI / 2 });
  for (const [x, z, h] of [[-60, -30, 50], [60, -30, 60], [-30, 50, 40], [40, 45, 44]]) { K.cyl({ parent: body, x, y: -12, z, r: 13, h, seg: 10, col: '#55557a' }); K.cone({ parent: body, x, y: -12 - h, z, r: 16, h: 22, seg: 10, col: CROWN3.gale }); }
  K.cyl({ parent: body, x: 0, y: -12, r: 20, rt: 12, h: 110, seg: 12, col: '#55557a' }); K.cone({ parent: body, x: 0, y: -122, r: 14, h: 34, seg: 12, col: CROWN3.brass, metal: 0.8 });
  K.sphere({ parent: body, x: 0, y: -70, z: 14, r: 9, col: calm ? '#ffd25a' : '#b89bff', glow: 3, cast: false });
  crownBake(K, body);
  // vanes on the rim
  const vanes = [];
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * TAU, vx = Math.cos(a) * 96, vz = Math.sin(a) * 96;
    K.cyl({ parent: g, x: vx, y: -12, z: vz, r: 3, h: 34, col: CROWN3.iron });
    const v = K.group({ parent: g, x: vx, y: -50, z: vz, ry: -a, dynamic: true });
    for (let k = 0; k < 4; k++) { const b = K.box({ parent: v, x: 0, y: -10, w: 6, h: 20, d: 1.5, col: CROWN3.canvas }); b.position.set(Math.cos(k / 4 * TAU) * 10, Math.sin(k / 4 * TAU) * 10, 0); b.rotation.z = k / 4 * TAU + Math.PI / 2; }
    crownBake(K, v); vanes.push(v);
  }
  // crown ventilation ring
  const ring = K.group({ parent: g, x: 0, y: -150, dynamic: true });
  K.torus({ parent: ring, x: 0, y: 0, r: 38, t: 4, col: calm ? '#ffd25a' : '#9fd0ff', glow: 2.2, rx: Math.PI / 2, cast: false });
  K.glow({ parent: ring, x: 0, y: 0, z: 0, r: 70, col: calm ? '#ffe6a0' : '#a8c4ff', opacity: 0.5 });
  // storm skirt
  const skirt = K.group({ parent: g, x: 0, y: 60, dynamic: true });
  if (o.skirt !== false) for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; K.sphere({ parent: skirt, x: Math.cos(a) * 150, y: (i % 3) * 14, z: Math.sin(a) * 120, r: 40 + (i % 3) * 10, ico: 2, col: calm ? '#ffe8d8' : i % 2 ? '#3a3866' : '#2c2a52', rough: 1, cast: false }); }
  crownBake(K, skirt);
  const y0 = g.position.y, spd = calm ? 0.8 : 3.2;
  K.anim((t, dt) => { for (const v of vanes) v.rotation.z += spd * dt; ring.rotation.y = t * 0.6; skirt.rotation.y = -t * 0.08; g.position.y = y0 + Math.sin(t * 0.7) * 6 * s; if (o.spin) body.rotation.y = t * 0.03; });
  return g;
}
// Captain Wren's Kitefish: a striped balloon fish with fins, an eye and a gondola. Origin = gondola bottom.
function crownKitefish3d(K, o) {
  const g = K.group({ x: o.x, y: o.y, z: o.z || 0, s: o.s || 1, ry: o.ry || 0, dynamic: true });
  const tex = M3.canvasTex('crownKfStripes', 64, 256, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#ff8a5b' : '#ffd25a'; c.fillRect(0, i * h / 8, w, h / 8 + 1); } });
  const body = K.sphere({ parent: g, x: 0, y: -100, r: 46, sy: 2, sx: 1, sz: 1, seg: 24, mat: new K.T.MeshStandardMaterial({ map: tex, roughness: 0.6 }) }); body.rotation.z = Math.PI / 2;
  K.sphere({ parent: g, x: -10, y: -124, z: 22, r: 30, sx: 1.8, sy: 0.35, sz: 0.6, col: '#ffffff', opacity: 0.25, cast: false });
  K.extrude({ parent: g, pts: [[-10, -144], [12, -178], [42, -140]], d: 8, col: '#62c6c9' });
  if (!o.torn) K.extrude({ parent: g, pts: [[8, -58], [30, -36], [46, -62]], d: 8, col: '#62c6c9' });
  else K.extrude({ parent: g, pts: [[8, -58], [22, -46], [16, -40], [30, -50]], d: 8, col: '#4a9a9c' });
  for (const z of [-30, 30]) K.extrude({ parent: g, pts: [[-30, -96], [-56, -70], [-20, -84]], d: 4, z, col: '#62c6c9' });
  const tail = K.group({ parent: g, x: -90, y: -100, dynamic: true });
  K.extrude({ parent: tail, pts: [[0, 0], [-34, -40], [-26, 0], [-34, 40]], d: 6, col: '#ff8a5b' });
  K.sphere({ parent: g, x: 64, y: -108, z: 26, r: 11, col: '#ffffff' }); K.sphere({ parent: g, x: 68, y: -107, z: 34, r: 5.5, col: INK });
  for (const [x, z] of [[-40, -18], [-10, 18], [20, -18], [44, 18]]) K.cyl({ parent: g, x: x * 0.9, y: -18, z, r: 1.4, h: 44, col: '#3a2a22' });
  K.box({ parent: g, x: 0, y: 0, w: 100, h: 26, d: 52, col: '#a0623d', tex: 'planks', tile: 40, r: 6 });
  K.box({ parent: g, x: 0, y: -24, w: 110, h: 7, d: 58, col: '#c98a5a', r: 3 });
  const ribbons = [];
  for (let i = 0; i < 3; i++) { const r = K.box({ parent: g, x: -150, y: -96 + i * 8, w: 100, h: 4, d: 2, col: ['#ff8a5b', '#ffd25a', '#62c6c9'][i], cast: false }); r.userData.dynamic = true; ribbons.push(r); }
  M3.bake(g);
  const y0 = g.position.y, ph = M3.hsh(o.x || 1) * 6;
  K.anim((t) => { tail.rotation.y = Math.sin(t * 3 + ph) * 0.35; ribbons.forEach((r, i) => { r.rotation.y = Math.sin(t * 4 + i) * 0.4; }); if (o.bob !== false) { g.position.y = y0 + Math.sin(t * 1.6 + ph) * (o.bobAmp ?? 5); g.rotation.z = (o.tilt || 0) + Math.sin(t * 1.1 + ph) * 0.03; } });
  return g;
}
// a deck railing along x at game y, depth z
function crownRail(K, x1, x2, y, z, o = {}) {
  for (let x = x1; x <= x2; x += o.gap || 70) K.cyl({ x, y, z, r: 3, h: o.h || 44, col: o.col || CROWN3.brass, metal: 0.7, rough: 0.35, seg: 8 });
  crownRodX(K, x1, x2, y - (o.h || 44), z, 3.5, crownBr({}));
  crownRodX(K, x1, x2, y - (o.h || 44) / 2, z, 2, crownBr({}));
}
// a riveted hull interior: back wall, ribs, pipes, portholes with the storm outside, ceiling beams, lamps
function crownHull(K, o) {
  const x1 = o.x1 ?? 0, x2 = o.x2 ?? 2000, zb = o.zb ?? -260, top = o.top ?? 30, fl = o.floor ?? 460, w = x2 - x1, cx = (x1 + x2) / 2;
  K.box({ x: cx, y: fl + 2, w: w + 400, h: fl - top + 80, d: 24, z: zb, col: o.wall || CROWN3.wall, tex: 'metal', tile: 120, metal: 0.35, rough: 0.6 });
  K.box({ x: cx, y: fl + 2, w: w + 400, h: 96, d: 14, z: zb + 18, col: shade(o.wall || CROWN3.wall, -0.25), tex: 'metal', tile: 90, metal: 0.4, rough: 0.5 });
  K.box({ x: cx, y: fl - 94, w: w + 400, h: 8, d: 22, z: zb + 20, ...crownBr({ metal: 0.3, rough: 0.85 }) });   // brushed, not polished: a polished strip mirrored the key light as a white streak that stayed put on screen
  for (let x = x1 - 120; x <= x2 + 120; x += o.rib || 220) {
    K.box({ x, y: fl + 2, w: 22, h: fl - top + 60, d: 30, z: zb + 14, col: shade(o.wall || CROWN3.wall, -0.15), metal: 0.5, rough: 0.45 });
    K.box({ x, y: fl + 2, w: 8, h: fl - top + 60, d: 34, z: zb + 16, ...crownBr({ rough: 0.4 }) });
    for (let y = top + 40; y < fl - 100; y += 46) K.sphere({ x: x + 16, y, z: zb + 14, r: 3, ico: 0, col: CROWN3.rivet, metal: 0.6, rough: 0.4 });
  }
  if (o.pipes !== false) {
    const py = o.pipeY ?? (top + 90);
    crownRodX(K, x1 - 200, x2 + 200, py, zb + 34, 9, { col: CROWN3.copper, metal: 0.7, rough: 0.35 });
    crownRodX(K, x1 - 200, x2 + 200, py + 26, zb + 30, 6, { col: '#8a8a9a', metal: 0.7, rough: 0.35 });
    for (let x = x1; x <= x2; x += 260) { crownRodX(K, x - 8, x + 8, py, zb + 34, 12, { col: CROWN3.brass, metal: 0.8 }); }
  }
  for (const px of o.ports || []) {
    K.torus({ x: px, y: o.portY ?? 230, z: zb + 14, r: 40, t: 8, ...crownBr({}) });
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; K.sphere({ x: px + Math.cos(a) * 40, y: (o.portY ?? 230) + Math.sin(a) * 40, z: zb + 22, r: 3.5, ico: 0, col: CROWN3.rivet, metal: 0.7 }); }
    K.cyl({ x: px, y: (o.portY ?? 230), z: zb + 10, r: 34, h: 4, seg: 24, col: o.portCol || '#7a8ae8', glow: o.portGlow ?? 0.9, rough: 0.05, metal: 0.2, rx: Math.PI / 2 }).position.y = -(o.portY ?? 230);
  }
  if (o.sconces !== false) for (let x = x1 + 110; x < x2; x += o.sconceGap || 440) {
    const sy = o.sconceY ?? Math.min(300, fl - 170);
    K.box({ x, y: sy + 16, w: 26, h: 34, d: 14, z: zb + 18, ...crownBr({}) });
    K.sphere({ x, y: sy - 4, z: zb + 30, r: 10, col: o.sconceCol || '#ffd9a0', glow: 2.6, cast: false });
    K.glow({ x, y: sy - 4, z: zb + 40, r: 110, col: o.sconceCol || '#ffd9a0', opacity: 0.42 });
  }
  if (o.beams !== false) {
    K.box({ x: cx, y: top + 6, w: w + 400, h: 40, d: 420, z: zb + 190, col: shade(o.wall || CROWN3.wall, -0.35), metal: 0.4, rough: 0.6 });
    for (let x = x1 - 100; x <= x2 + 100; x += 240) K.box({ x, y: top + 26, w: 26, h: 24, d: 420, z: zb + 190, col: CROWN3.dark, metal: 0.5, rough: 0.45 });
  }
}
// A notice board for a sign hotspot (x = the hotspot's x, y = the ground there). It stands behind the walking line, so nobody
// is hidden by it. lines: [[text, size, ink], ...] top to bottom, each shrunk to fit the board; art(c, w, h) draws under the text.
function crownNotice(K, o) {
  const w = o.w || 112, h = o.h || 62, z = o.z ?? -70, bot = o.bot ?? (o.y - 58), col = o.col || '#efe0bc';
  if (o.legs !== false) for (const k of [-1, 1]) K.box({ x: o.x + k * (w / 2 - 14), y: o.y, w: 6, h: o.y - bot + 4, d: 6, z: z - 3, col: o.leg || CROWN3.dark, metal: 0.5 });
  K.box({ x: o.x, y: bot + 4, w: w + 8, h: h + 8, d: 5, z, col: o.rim || CROWN3.dark, r: 3, metal: o.rimMetal ?? 0.4, rough: 0.6 });
  return K.picture({ x: o.x, y: bot - h / 2, z: z + 3.2, w, h, res: 4, glow: o.glow ?? 0.3, key: 'crownNotice|' + o.lines.map((l) => l[0]).join('|') + '|' + w + 'x' + h + col, draw(c, ww, hh) {
    c.fillStyle = col; c.fillRect(0, 0, ww, hh); if (o.art) o.art(c, ww, hh);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    const total = o.lines.reduce((a, l) => a + l[1] * 1.22, 0); let y = o.top != null ? o.top : (hh - total) / 2;
    for (const [text, size, ink] of o.lines) { let fz = size; c.font = `800 ${fz}px Nunito, sans-serif`; const tw = c.measureText(text).width; if (tw > ww - 8) { fz *= (ww - 8) / tw; c.font = `800 ${fz}px Nunito, sans-serif`; } c.fillStyle = ink || o.ink || '#2a2838'; c.fillText(text, ww / 2, y + size * 0.61); y += size * 1.22; }
  } });
}
// the sky outside a breach in the hull: storm clouds and lightning glow seen through a jagged hole
function crownBreach(K, o) {
  const pts = []; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, r = (o.r || 120) * (0.75 + M3.hsh(i * 3.7 + o.x) * 0.4); pts.push([o.x + Math.cos(a) * r * 1.2, o.y + Math.sin(a) * r]); }
  K.extrude({ pts, d: 6, z: (o.z ?? -260) + 14, col: '#2a2850', glow: 0.25, emissive: '#5a6ad8', cast: false });
  for (let i = 0; i < 14; i++) { const [px, py] = pts[i]; const b = K.box({ x: px, y: py + 10, w: 26, h: 18, d: 30, z: (o.z ?? -260) + 22, col: CROWN3.wall, metal: 0.4, rough: 0.5 }); b.rotation.z = M3.hsh(i + o.x) * 2; }
}
// rising warm air: a soft, additive shimmer column whose streaks scroll upward
function crownShimmer(K, x1, x2, y1, y2, z, col) {
  const T3 = K.T, tex = M3.canvasTex('crownShim', 128, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) { const x = 10 + M3.hsh(i * 3.1) * (w - 20), y = M3.hsh(i * 7.7) * h, l = 30 + M3.hsh(i) * 60; const a = 0.25 + 0.35 * (1 - Math.abs(x - w / 2) / (w / 2)); c.fillStyle = `rgba(255,255,255,${a})`; c.fillRect(x, y, 2.5, l); c.fillRect(x, y - h, 2.5, l); }
  });
  const t = tex.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = T3.RepeatWrapping; t.repeat.set(1, (y2 - y1) / 400);
  const fade = M3.canvasTex('crownShimFade', 64, 128, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#000'); g.addColorStop(0.18, '#fff'); g.addColorStop(0.82, '#fff'); g.addColorStop(1, '#000'); c.fillStyle = g; c.fillRect(0, 0, w, h); const g2 = c.createLinearGradient(0, 0, w, 0); g2.addColorStop(0, 'rgba(0,0,0,1)'); g2.addColorStop(0.25, 'rgba(0,0,0,0)'); g2.addColorStop(0.75, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(0,0,0,1)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
  const m = new T3.Mesh(new T3.PlaneGeometry(x2 - x1, y2 - y1), new T3.MeshBasicMaterial({ map: t, alphaMap: fade, color: new T3.Color(col || '#ffb070'), transparent: true, opacity: 0.26, blending: T3.AdditiveBlending, depthWrite: false }));
  m.position.set((x1 + x2) / 2, -(y1 + y2) / 2, z || 0); m.userData.dynamic = true; K.add(m);
  K.anim((tt, dt) => { t.offset.y -= dt * 0.35; });
  return m;
}
// the world-map model: the fortress floating high above its own little storm (golden and calm once the saga is done)
function crownMap3d(K, R) {
  const calm = F('crown_done'), s = R * 0.0046;
  crownFort3d(K, { x: 0, y: -R * 0.95, z: 0, s, calm, skirt: false });
  const ring = K.group({ x: 0, y: -6, z: 0, dynamic: true });
  for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; K.sphere({ parent: ring, x: Math.cos(a) * R * 0.5, y: -R * 0.35 - (i % 3) * 5, z: Math.sin(a) * R * 0.4, r: R * 0.15, sy: 0.55, ico: 2, col: calm ? '#fff2e0' : i % 2 ? '#4a4878' : '#3a3866', rough: 1, cast: false }); }
  K.anim((t) => { ring.rotation.y = t * 0.15; });
  if (!calm) { K.glow({ x: 0, y: -R * 0.95 - 150 * s, z: 0, r: R * 0.6, col: '#a8c4ff', opacity: 0.45, pulse: 3 }); const bolt = K.extrude({ pts: [[-4, 0], [10, R * 0.35], [-2, R * 0.38], [12, R * 0.8], [4, R * 0.8], [-8, R * 0.42], [4, R * 0.4], [-12, 0]], d: 2, mat: M3.basic('#e8f0ff', { fog: false }), cast: false }); bolt.position.set(R * 0.25, -R * 0.15, 10); bolt.scale.setScalar(0.6); bolt.userData.dynamic = true; K.anim((t) => { bolt.visible = (t % 3.3) < 0.12; }); }
  else K.glow({ x: 0, y: -R * 0.95 - 150 * s, z: 0, r: R * 0.6, col: '#ffe6a0', opacity: 0.45, pulse: 1.5 });
}

// ============================================================
// ACT 1 — the Launch Pier, the Sail Loft and the storm-kite
// ============================================================
function crownPierHook() {
  cutscene([
    { cam: 900, y: 120, t: 1.4 },
    { say: [[null, 'Above Driftwind Harbor, the storm has a shape. A fortress, hanging in the clouds, crowned with spinning vanes.']] },
    { sfx: 'bong', do: () => { crownS.bcast = 6; } },
    { say: [['Captain Vex', 'Good evening, Driftwind Harbor. Captain Corvina Vex here, speaking from the Stormcrown. Don’t get up.'],
      ['Captain Vex', 'You’re in the eye of a squall. It’s dead calm. I’ve been here before.'],
      ['Captain Vex', 'At six red lamps, sail under the hooks. The ship will lift you clear. All of you.'],
      ['Captain Vex', 'If you would rather stay home, I do understand. Unfortunately, I didn’t ask.', { mood: 'smug' }]] },
    { cam: 560, y: 300, t: 0.5 },
    { do: () => { crownS.gust = 1.6; }, sfx: 'whoosh', shake: [10, 1.2] },
    { wait: 1.3 },
    { do: () => { setF('crown_kf_down'); burst(560, 380, ['#62c6c9', '#ffd25a', '#ff8a5b'], 18); }, sfx: 'crack', shake: [16, 0.5], flash: '#cfd8ff' },
    { wait: 0.6 },
    { say: [['Captain Wren', 'WHOA! Easy, girl! Easy! That gust came straight DOWN out of that thing!'], ['Captain Wren', '{name}! You alright? Good. Come here. She’s hurt.', { mood: 'sad' }]] },
    { cam: null },
    { card: ['Chapter 1', 'Ride the Updraft'] },
  ], () => { setF('crown_intro'); });
}
function crownWrenTalk() {
  if (!F('crown_met_wren')) {
    say([['Captain Wren', 'She tore her steering fin. She’ll mend, but she can’t fly into THAT storm. Not tonight.', { mood: 'sad' }],
      ['Captain Wren', 'Who’s a brave fish? You are. Yes you are. Don’t look at me like that, she understands every word.'],
      { choices: [
        ['How do we get up there?', [['Captain Wren', 'Up? With no wind and no Kitefish?'], ['Captain Wren', 'Ha! You know who’d try it? Tamsin Reel, at the Sail Loft. She once built a kite so big it lifted a cow.'], ['Captain Wren', 'By accident. The cow was fine. Bit surprised.']]],
        ['Is that really Vex up there?', [['Captain Wren', 'Listen to that call. Long, short, short. It’s in our oldest rescue book.'], ['Captain Wren', 'We stopped using it thirty years ago. She even got the wrong note right.', { mood: 'happy' }]]],
      ] },
      ['Captain Wren', 'Go find Tamsin in the Sail Loft, up the pier. Tell her Wren sent you. Tell her it’s an emergency. Tell her NOT to bring the cow.'],
      () => setF('crown_met_wren')]);
    return;
  }
  if (F('crown_launched')) { say([['Captain Wren', 'Go on! The harbor’s holding your line!']]); return; }
  say([['Captain Wren', rnd(['Tamsin will know what to do. She always does. Usually after she takes the pins out of her mouth.', 'Who’s a brave fish? You are. The pier’s right where you left it, girl.', 'A kite only flies because someone holds the line. That’s what my mum used to say.', 'The braziers at the end of the pier are for signalling ships. Big hot fires. Very handy.'])]]);
}
function crownPimTalk() {
  if (F('crown_launched')) { say([['Old Pim', 'Bring that line home, eh? It’s waited long enough.', { mood: 'sad' }]]); return; }
  if (has('crown_line') || F('crown_line_on')) { say([['Old Pim', 'That braid will hold. It held thirty years in my shed. It’ll hold one more night.']]); return; }
  if (!F('crown_q_kite')) { say([['Old Pim', 'Ooh, that sky. I’ve only seen a sky like that once before. A long, long time ago.', { mood: 'sad' }], ['Old Pim', 'Mind the well, it’s hungry. Mind the storm, it’s hungrier.']]); return; }
  say([['Old Pim', 'A tow-line for a storm-kite? Strong enough to hold you in THAT?'],
    ['Old Pim', '...I have one. I haven’t touched it in thirty years.', { mood: 'sad' }],
    { wait: 0.6 },
    ['Old Pim', 'It’s Kestrel braid. Three strands, twisted the way only one rider ever twisted them. Corvina Kestrel.'],
    { choices: [
      ['Corvina Kestrel? The rider on the statue?', [['Old Pim', 'The best Kitefish rider this harbor ever had. Fearless. Funny. Terrible at knots, so she invented her own.'], ['Old Pim', 'She was lost in the Great Squall. That statue up on Kestrel Hill is her.'], ['Old Pim', 'I was the dockhand boy on the other end of this line.']]],
      ['Why keep an old rope?', [['Old Pim', 'It was her tow-line. Half of it, anyway. The half that came home.', { mood: 'sad' }], ['Old Pim', 'Silly old man. I suppose I thought the other half might come home too, one day.']]],
    ] },
    ['Old Pim', 'Two little tugs meant “I’m safe.” We had a whole language, her and me.'],
    ['Old Pim', 'Here. Take it. See that frayed end? It snapped in the squall, pulled apart strand by strand. Never could bring myself to trim it.'],
    () => give('crown_line'),
    ['Old Pim', 'Bring it home, eh?'],
  ]);
}
function crownJunoTalk() {
  if (F('crown_launched')) { say([['Juno', 'I’m holding the line! Well. I’m holding the bit of the line that’s holding the line. Same thing!', { mood: 'happy' }]]); return; }
  if (!F('crown_q_kite')) { say([['Juno', 'Is that a FLYING CASTLE? Can I ride it? Can I ride it NEXT time?', { mood: 'happy' }], ['Juno', 'My kite won’t fly tonight. There’s no wind at all. Not even a tiny one.']]); return; }
  say([['Juno', 'A STORM-KITE? For a person? That’s the best thing that’s ever happened in my whole life!', { mood: 'happy' }],
    ['Juno', 'Kite tip from me, Juno, kite expert: kites only fly when they’re tilted a little into the wind. Not flat, not too steep!'],
    ['Juno', 'Too flat and the air slides right past. Too steep and it just flops. Tamsin says “stall”. I say “flop”.']]);
}
function crownTamsinPierTalk() {
  if (F('crown_launched')) { say([['Tamsin Reel', 'Ride the shimmer! Warm air rises!']]); return; }
  const need = [];
  if (!F('crown_canvas_on')) need.push(has('crown_canvas') ? 'Put the canvas on the frame (use it on the Storm-Kite).' : 'The canvas is up on my loft rafters.');
  if (!F('crown_line_on')) need.push(has('crown_line') ? 'Tie Pim’s line onto the kite (use it on the Storm-Kite).' : 'We need a strong tow-line. Old Pim has the best rope in the harbor.');
  if (crownBraziers() < 3) need.push(has('crown_flint') ? `Light the beacon braziers with the flint. ${crownBraziers()} of 3 so far.` : 'Grab the flint striker from my workbench to light the braziers.');
  if (!need.length) { say([['Tamsin Reel', 'Mmf! Look at her. Isn’t she beautiful? Now trim her angle on the frame and up you go.', { mood: 'happy' }]]); return; }
  say([['Tamsin Reel', 'Mmf— sorry, pins. Right. Still to do:'], ...need.map((n) => ['Tamsin Reel', n])]);
}
function crownKiteTalk() {
  if (F('crown_launched') && !F('crown_boarded')) { say([['Tamsin Reel', 'Back down already? Lucky I sewed a spare! Up you go again, love.'], { choices: [['Launch again!', [() => goScene('crown_updraft', { x: 700, y: 3140 })]], ['Not yet', []]] }]); return; }
  if (F('crown_launched')) { say([[null, 'The launch frame is empty. Your storm-kite is up there somewhere.']]); return; }
  if (!F('crown_q_kite')) { say([[null, 'A huge wooden launch frame. The kite on it is just bare bamboo ribs, like a giant skeleton.'], [null, 'Where the ribs cross, there is a faded red badge: a swirl of wind in a ring.'], ['me', 'That mark again. On a harbor kite?']]); return; }
  const missing = [];
  if (!F('crown_canvas_on')) missing.push('sail canvas');
  if (!F('crown_line_on')) missing.push('a tow-line');
  if (missing.length) { say([[null, `The storm-kite frame still needs ${missing.join(' and ')}.`]]); return; }
  if (crownBraziers() < 3) { say([['Tamsin Reel', 'She’s ready, but there’s no wind to lift her! Light all three braziers. Warm air rises, and it’ll carry her up.']]); return; }
  if (!F('crown_trim')) { openPuzzle(crownTrimPuzzle()); return; }
  crownLaunch();
}
function crownKiteUse(id) {
  if (id === 'crown_canvas') { take('crown_canvas'); setF('crown_canvas_on'); sfx('scrape'); say([[null, 'You and Tamsin stretch the canvas over the ribs and lace it tight. FWUMP. It catches the heat from the pier like a sail.'], ['Tamsin Reel', 'Measure twice, sew once. Lovely.']]); return true; }
  if (id === 'crown_line') { take('crown_line'); setF('crown_line_on'); sfx('click'); say([[null, 'You tie Pim’s Kestrel braid to the kite’s bridle and run it back to the big winch. Wren, Juno and half the harbor grab hold.'], ['Captain Wren', 'We’ve got you, {name}. The whole harbor is holding your line.']]); return true; }
  if (id === 'crown_flint') { say([['me', 'Fire on the kite? Probably not.']]); return true; }
  return false;
}
// the angle-of-attack puzzle: find the tilt that gives lift without stalling
function crownTrimPuzzle() {
  return {
    title: 'Trim the storm-kite', w: 640, h: 380, solvedFlag: 'crown_trim', already: 'She’s trimmed and ready.',
    hint: 'Tilt the kite with − and +, then press Test. Tamsin’s notes say how much tilt gives lift.',
    init: () => ({ a: 0, msg: 'Set the angle, then test it.', test: 0, ok: false }),
    draw(c, st, t) {
      c.fillStyle = vgrad(c, 0, 380, ['#1a1a3a', '#3a3a6a']); c.fillRect(0, 0, 640, 380);
      // air flow lines from the left
      const a = st.a * Math.PI / 180, cx = 300, cy = 190;
      for (let i = 0; i < 7; i++) {
        const y0 = 70 + i * 40; c.beginPath(); c.moveTo(20, y0);
        for (let x = 20; x < 620; x += 10) {
          let y = y0; const d = x - cx;
          if (st.test > 0) {
            if (st.a <= 5) y = y0 + Math.sin(x * 0.05 + t * 8) * 1.5;
            else if (st.a >= 30 && d > 0) y = y0 + Math.sin(x * 0.15 + t * 14 + i) * Math.min(26, d * 0.2);
            else y = y0 + (Math.abs(d) < 120 ? Math.sin((d + 120) / 240 * Math.PI) * (y0 < cy ? -1 : 1) * 10 : 0) + (d > 0 ? d * Math.sin(a) * 0.4 : 0);
          }
          c.lineTo(x, y);
        }
        c.strokeStyle = 'rgba(160,200,255,.45)'; c.lineWidth = 2; c.stroke();
      }
      // the kite, side-on
      c.save(); c.translate(cx, cy - (st.test > 0 && st.ok ? Math.min(60, st.test * 60) : 0)); c.rotate(-a);
      c.beginPath(); c.moveTo(-90, 0); c.lineTo(90, 0); c.lineWidth = 8; c.strokeStyle = '#c9a24a'; c.stroke();
      c.beginPath(); c.moveTo(-86, -4); c.quadraticCurveTo(0, -22, 86, -4); c.lineTo(86, 2); c.lineTo(-86, 2); c.closePath(); fs(c, '#efe0bc', 3);
      c.restore();
      c.beginPath(); c.moveTo(cx, cy + 6); c.lineTo(cx - 40, 370); c.lineWidth = 3; c.strokeStyle = '#c9a46a'; c.stroke();
      // protractor and readout
      c.beginPath(); c.arc(cx, cy, 120, Math.PI, Math.PI * 1.25, false); c.strokeStyle = 'rgba(255,246,224,.4)'; c.lineWidth = 2; c.stroke();
      c.font = '800 26px Sniglet, Nunito, sans-serif'; c.fillStyle = '#fff6e0'; c.textAlign = 'left'; c.fillText(`Tilt: ${st.a}°`, 24, 40);
      // lift meter
      const lift = st.test > 0 ? (st.a <= 5 ? 0.08 : st.a >= 30 ? 0.15 : st.a >= 25 ? 0.5 : st.a >= 10 && st.a <= 20 ? 1 : 0.6) : 0;
      rr(c, 560, 60, 40, 240, 10); fs(c, 'rgba(20,12,36,.7)', 3); const lh = 232 * lift; rr(c, 564, 296 - lh, 32, lh, 8); c.fillStyle = lift > 0.9 ? '#7dd87a' : lift > 0.4 ? '#ffd25a' : '#e8524a'; c.fill();
      c.font = '800 14px Nunito, sans-serif'; c.fillStyle = '#fff6e0'; c.textAlign = 'center'; c.fillText('LIFT', 580, 50);
      pzButton(c, 40, 310, 70, 48, '−'); pzButton(c, 120, 310, 70, 48, '+'); pzButton(c, 220, 310, 130, 48, 'Test', st.test > 0);
      c.font = '700 16px Nunito, sans-serif'; c.fillStyle = '#fff6e0'; c.textAlign = 'left'; c.fillText(st.msg, 370, 340);
      if (st.test > 0) st.test = Math.min(1.5, st.test + 1 / 60);
    },
    click(x, y, st) {
      if (inRect(x, y, 40, 310, 70, 48)) { st.a = Math.max(0, st.a - 5); st.test = 0; st.msg = 'Set the angle, then test it.'; sfx('click'); }
      else if (inRect(x, y, 120, 310, 70, 48)) { st.a = Math.min(45, st.a + 5); st.test = 0; st.msg = 'Set the angle, then test it.'; sfx('click'); }
      else if (inRect(x, y, 220, 310, 130, 48)) {
        st.test = 0.01;
        if (st.a <= 5) { st.msg = 'Too flat: the air slides right past.'; sfx('wrong'); }
        else if (st.a >= 30) { st.msg = 'Too steep: STALL! The air tumbles off.'; sfx('wrong'); }
        else if (st.a >= 25) { st.msg = 'Wobbly... nearly stalling.'; sfx('wrong'); }
        else if (st.a >= 10 && st.a <= 20) { st.msg = 'Smooth air, big lift. Perfect!'; st.ok = true; }
        else { st.msg = 'A little lift. Not enough to carry you.'; sfx('wrong'); }
      }
    },
    check: (st) => st.ok,
    solveDelay: 1400,
    onSolve() { say([['Tamsin Reel', 'Fifteen degrees! The sweet spot. You’ve got a sailmaker’s eye, {name}.', { mood: 'happy' }], ['Tamsin Reel', 'Talk to the kite when you’re ready to launch.']]); },
  };
}
function crownLaunch() {
  say([['Tamsin Reel', 'Last lesson. Stay inside the shimmering columns of warm air. They lift you. Outside them, you’ll sink.'],
    ['Captain Wren', 'And dodge anything with a Gale swirl on it. We’ll hold the line as long as it reaches.'],
    { choices: [['Launch!', []], ['Not yet', [() => { crownS.noLaunch = 1; }]]] }], () => {
    if (crownS.noLaunch) { crownS.noLaunch = 0; return; }
    cutscene([
      { me: 2190 },
      { face: 'me', dir: 1 },
      { say: [['Juno', 'Three... two... ONE!', { mood: 'happy' }]] },
      { do: () => { crownS.launchT = 0.01; }, sfx: 'whoosh', shake: [8, 1.4] },
      { wait: 1.4 },
      { photo: 'Up, up and away on a storm-kite!' },
      { wait: 0.4 },
      { do: () => { setF('crown_launched'); crownS.launchT = 0; goScene('crown_updraft', { x: 700, y: 3140 }); } },
    ]);
  });
}

SCENES.crown_pier = {
  id: 'crown_pier', island: 'crown', name: 'Launch Pier', w: 2400, h: 540, ground: 'dock', floorZ: [-420, 140],
  grounds: [[0, 2400, 460]],
  env3d: { sky: ['#0c0a22', '#1e1e46', '#3a3866'], fog: ['#24244a', 1500, 7200], sun: ['#aab8ff', 1.2, [-0.3, 0.8, 0.5]], hemi: ['#6a78d8', '#2a2030', 0.95] },
  bg: crownBg2D('harbor'),
  onEnter() { if (!F('crown_intro')) crownLater(() => { if (scene && scene.id === 'crown_pier' && !F('crown_intro') && !cutActive()) crownPierHook(); }, 300); },
  update(dt) { if (crownS.gust > 0) crownS.gust -= dt; if (crownS.bcast > 0) crownS.bcast -= dt; if (crownS.launchT > 0) crownS.launchT += dt; },
  actors: [
    { name: 'The Kitefish', x: 560, y: 460, w: 220, h: 200, hint: 'Look: the Kitefish',
      talk() { say([['me', 'Her steering fin is torn right through.'], ['Captain Wren', 'She’ll be fine with a patch and a rest. Won’t you, girl? Yes you will.']]); },
      model3d(K, a) {
        const kf = crownKitefish3d(K, { x: 0, y: 0, z: -20, s: 1, torn: true, bob: false });
        let ang = 0, yy = -200;
        return (t, dt) => {
          const down = F('crown_kf_down');
          if (crownS.gust > 0) { ang += dt * 7; yy = -200 + Math.sin(t * 9) * 30; }
          else if (down) { ang += (0.32 - ang) * Math.min(1, dt * 6); yy += (14 - yy) * Math.min(1, dt * 5); }
          else { ang = Math.sin(t * 1.1) * 0.04; yy = -200 + Math.sin(t * 1.6) * 6; }
          kf.rotation.z = -ang; kf.position.y = -yy;
        };
      } },
    { name: 'Captain Wren', x: 720, y: 460, get look() { return crownL('wren'); }, voice: 0.8, talk: crownWrenTalk },
    { name: 'Old Pim', x: 1060, y: 460, get look() { return crownL('pim'); }, voice: 0.7, talk: crownPimTalk,
      use(id) { if (id === 'crown_flint') { say([['Old Pim', 'Careful with that! My beard is very flammable. And very handsome.']]); return true; } return false; } },
    { name: 'Sail Loft', x: 1340, y: 460, w: 90, h: 160, door: 'crown_loft', spawn: { x: 120, y: 460 } },
    { name: 'Juno', x: 1560, y: 460, get look() { return crownL('juno'); }, voice: 1.4, talk: crownJunoTalk },
    { name: 'Tamsin Reel', x: 1660, y: 460, look: CROWN_LOOK.tamsin, voice: 1.0, cond: () => F('crown_q_kite') && !F('crown_launched'), talk: crownTamsinPierTalk },
    ...[['Red Brazier', 1780, 1], ['Gold Brazier', 1920, 2], ['Blue Brazier', 2060, 3]].map(([name, x, i]) => ({ name, x, y: 460, w: 60, h: 130,
      get hint() { return F('crown_brz' + i) ? `${name} (lit)` : `Look: ${name}`; },
      talk() { if (F('crown_brz' + i)) { say([[null, 'The brazier roars. Hot air ripples up from it into the dark.']]); return; } if (has('crown_flint')) { this.use('crown_flint'); return; } say([[null, 'A cold iron beacon brazier, stacked with dry driftwood. It needs a spark.']]); },
      use(id) {
        if (id !== 'crown_flint') return false;
        if (F('crown_brz' + i)) { say([[null, 'It’s already burning.']]); return true; }
        setF('crown_brz' + i); sfx('steam'); burst(x, 340, ['#ffd25a', '#ff8a5b', '#e8524a'], 16); shake(3, 0.2);
        const n = crownBraziers();
        if (n === 3) say([[null, 'WHOOMPH! All three braziers blaze. Above them, the air begins to shimmer and climb.'], ['Tamsin Reel', 'A thermal! Hot air rising. That’s our elevator to the sky!', { mood: 'happy' }]]);
        else say([[null, `WHOOMPH! The brazier catches. (${n} of 3)`]]);
        return true;
      } })),
    { name: 'Storm-Kite', x: 2230, y: 460, w: 150, h: 220, hint: 'Look: the Storm-Kite', talk: crownKiteTalk, use: crownKiteUse },
    { name: 'Harbor Notice', x: 860, y: 460, w: 60, h: 120, read: { title: 'HARBOR NOTICE', style: 'sign', text: 'STORM WARNING: all Kitefish GROUNDED until further notice.\nBy order of the Harbor Master.\nP.S. Whoever keeps drawing moustaches on the statue: we know it’s you, Gully.' } },
  ],
  pickups: [
    { key: 'crown_pc1', coin: 5, x: 300, y: 380 }, { key: 'crown_pc2', coin: 5, x: 1200, y: 380 }, { key: 'crown_pc3', coin: 5, x: 2330, y: 380 },
  ],
  set3d(K) {
    crownStorm(K, { x1: -1200, x2: 3800, cy: -100, seaY: 492, harbor: null });
    crownFort3d(K, { x: 1350, y: -400, z: -3300, s: 5.2 });
    K.glow({ x: 1350, y: -380, z: -3200, r: 900, col: '#6a7ae0', opacity: 0.25 });
    // the harbor town behind the pier
    const cols = ['#d8c4b0', '#c0ccd8', '#e0d4a8', '#d4c0d8', '#c8d8c0'], roofs = ['#8a4a42', '#4a5a8a', '#6a4a7a', '#8a6a3a', '#3a7a6a'];
    for (let i = 0; i < 14; i++) { const x = -300 + i * 210, h = 150 + M3.hsh(i * 2.3) * 120; K.house({ x, y: 430, z: -1050 - (i % 3) * 120, w: 170, h, d: 140, col: cols[i % 5], roofCol: roofs[i % 5], roofH: 70, windows: [[-40, h * 0.55, 34, 40, M3.hsh(i) > 0.3], [40, h * 0.55, 34, 40, M3.hsh(i + 9) > 0.4]], trim: '#f4ead8' }); }
    K.box({ x: 1200, y: 470, w: 4000, h: 50, d: 500, z: -1150, col: '#5a4a42', tex: 'stone', tile: 120 });
    // lighthouse with a sweeping beam
    K.cyl({ x: 2650, y: 430, z: -900, r: 50, rt: 36, h: 380, col: '#f4ead8' }); for (let k = 0; k < 3; k++) K.cyl({ x: 2650, y: 330 - k * 110, z: -900, r: 50 - k * 4.6, h: 26, col: '#e8524a' });
    K.box({ x: 2650, y: 50, w: 70, h: 60, d: 70, z: -900, col: '#ffe9a0', glow: 3, cast: false }); K.cone({ x: 2650, y: -10, z: -900, r: 50, h: 40, col: '#3a3a4a' });
    const beam = K.group({ x: 2650, y: 20, z: -900, dynamic: true }); // (three open cones inside each other: the beam is brightest along its middle and fades out at the sides, with no flat end cap, so it no longer reads as a hard-edged pale slab)
    for (const [r, op] of [[120, 0.022], [78, 0.026], [40, 0.034]]) { const bm = K.cone({ parent: beam, x: 0, y: 0, r, h: 1400, open: true, seg: 28, mat: M3.basic('#fff0c0', { add: true, opacity: op }), cast: false, recv: false }); bm.material.depthWrite = false; bm.material.side = THREE.DoubleSide; bm.rotation.z = Math.PI / 2; bm.position.set(700, 0, 0); }
    K.anim((t) => { beam.rotation.y = t * 0.6; });
    // pier props: bollards, rope coils, lamps, crates, Pim's net shed and the Sail Loft
    // (the iron bollards stand along the far, seaward edge. On the near edge they stood knee-high right where you stop to talk
    // to Pim, Juno and Tamsin and hid the player's legs; the near edge now has low mooring cleats that stay below everyone's feet)
    for (const x of [140, 500, 800, 1560, 1860, 2100, 2360]) { K.cyl({ x, y: 460, z: -392, r: 14, h: 34, col: '#3a3a44', metal: 0.4 }); K.sphere({ x, y: 426, z: -392, r: 15, sy: 0.6, col: '#3a3a44', metal: 0.4 }); }
    for (const x of [140, 420, 980, 1480, 1700, 2340]) { K.box({ x, y: 460, w: 26, h: 5, d: 12, z: 124, col: '#3a3a44', metal: 0.4, r: 2 }); K.box({ x, y: 455, w: 8, h: 6, d: 8, z: 124, col: '#3a3a44', metal: 0.4 }); K.box({ x, y: 449, w: 40, h: 5, d: 8, z: 124, col: '#3a3a44', metal: 0.4, r: 2 }); }
    for (const [x, z] of [[250, -260], [1150, -300], [1720, -280]]) for (let i = 0; i < 3; i++) K.torus({ x, y: 456 - i * 6, z, r: 26 - i * 4, t: 5, col: '#c9a46a', rx: Math.PI / 2 });
    for (const [x, z, lit] of [[380, -320, true], [1180, -340, true], [2300, -330, true]]) K.lamp({ x, y: 460, z, h: 190, lit, int: 1.2, dist: 460 });
    crownCrate(K, { x: 320, y: 460, z: -150, w: 70, gale: false }); crownCrate(K, { x: 340, y: 390, z: -160, w: 54, gale: false }); K.barrel({ x: 900, y: 460, z: -200 }); K.barrel({ x: 950, y: 460, z: -250, col: '#7a5a3a' });
    K.house({ x: 1060, y: 460, z: -330, w: 200, h: 140, d: 130, col: '#8a6a4a', tex: 'planks', tile: 60, roofCol: '#4a6a5a', roofH: 60, windows: [[-50, 80, 34, 34, true]], door: { x: 40, col: '#5a3a22' } });
    K.sign({ x: 1060, y: 304, z: -262, w: 120, h: 30, text: 'PIM’S NETS', col: '#e9d6a8' });
    K.house({ x: 1340, y: 460, z: -230, w: 280, h: 260, d: 200, col: '#d0b890', tex: 'planks', tile: 70, roofCol: '#a04a3a', roofH: 100, windows: [[-90, 170, 44, 50, true], [90, 170, 44, 50, true], [0, 220, 40, 40, true]], door: { x: 0, w: 64, h: 104, col: '#6a3a22' } });
    K.sign({ x: 1340, y: 316, z: -126, w: 170, h: 38, text: 'SAIL LOFT', col: '#efe0bc' });
    for (let i = 0; i < 4; i++) K.extrude({ pts: [[0, -40], [26, 0], [0, 50], [-26, 0]], d: 3, z: -128, col: ['#e8524a', '#ffd25a', '#62c6c9', '#9b7bff'][i] }).position.set(1220 + i * 80, -260, -126);
    // the notice board
    K.box({ x: 860, y: 460, w: 8, h: 120, d: 8, z: -30, col: '#6a4a30' }); K.box({ x: 860, y: 380, w: 70, h: 54, d: 6, z: -26, col: '#e9d6a8', tex: 'planks', tile: 40 });
    // the notice itself, pinned to the board (it was bare planks)
    K.picture({ x: 860, y: 353, z: -22.6, w: 58, h: 44, res: 4, glow: 0.25, key: 'crownHarborNotice', draw(c, w, h) {
      c.fillStyle = '#fff8ea'; c.fillRect(0, 0, w, h); c.fillStyle = '#b03a2a'; c.fillRect(0, 0, w, 11); c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = '#fff8ea'; c.font = '800 6.4px Nunito, sans-serif'; c.fillText('HARBOR NOTICE', w / 2, 5.8);
      c.fillStyle = '#2a2838'; c.font = '800 6.2px Nunito, sans-serif'; c.fillText('STORM WARNING', w / 2, 18); c.font = '800 4.6px Nunito, sans-serif'; c.fillText('all Kitefish GROUNDED', w / 2, 26); c.fillText('until further notice.', w / 2, 32);
      c.font = '700 3.6px Nunito, sans-serif'; c.fillStyle = '#5a5a6a'; c.fillText('By order of the Harbor Master.', w / 2, 39.5);
      c.fillStyle = '#c9a24a'; for (const [px, py] of [[4, 3], [w - 4, 3]]) { c.beginPath(); c.arc(px, py, 1.5, 0, 6.3); c.fill(); }
    } });
    // beacon braziers and their fires
    for (const [x, i] of [[1780, 1], [1920, 2], [2060, 3]]) {
      K.cyl({ x, y: 460, z: -40, r: 8, h: 90, col: '#2a2a32', metal: 0.5 });
      K.cyl({ x, y: 370, z: -40, r: 34, rb: 22, h: 34, col: ['#8a3a32', '#8a6a2a', '#2a4a7a'][i - 1], metal: 0.4, rough: 0.5 });
      for (let k = 0; k < 3; k++) K.box({ x: x - 14 + k * 14, y: 340, z: -40, w: 10, h: 10, d: 44, col: '#6a4a30', tex: 'bark' });
      const lit = () => F('crown_brz' + i);
      const fl = K.group({ x, y: 336, z: -40, when: lit });
      K.sphere({ parent: fl, x: 0, y: -8, r: 20, sy: 1.4, col: '#ffb040', glow: 3.2, cast: false });
      K.sphere({ parent: fl, x: 0, y: -22, r: 11, sy: 1.6, col: '#fff0a0', glow: 4, cast: false });
      K.glow({ x, y: 320, z: -30, r: 120, col: '#ff9a40', opacity: 0.6, pulse: 6, when: lit });
      K.light({ x, y: 310, z: 20, col: '#ff9a50', int: 1.6, dist: 420, flicker: true, when: lit });
      K.motes({ x1: x - 26, x2: x + 26, y1: -200, y2: 330, z1: -60, z2: -20, n: 26, size: 7, col: '#ffb060', kind: 'rise', when: lit });
    }
    // the thermal column: visible heat shimmer once all three are lit
    K.when(crownShimmer(K, 1720, 2120, -1200, 330, -40, '#ff9a60'), () => crownBraziers() === 3);
    // the launch frame and the storm-kite
    for (const k of [-1, 1]) { const leg = K.box({ x: 2200 + k * 70, y: 460, w: 14, h: 260, d: 14, z: -60, col: '#8a6a4a', tex: 'planks', tile: 40 }); leg.rotation.z = k * 0.22; }
    K.box({ x: 2200, y: 230, w: 150, h: 14, d: 16, z: -60, col: '#8a6a4a', tex: 'planks', tile: 40 });
    K.cyl({ x: 2100, y: 460, z: -88, r: 30, h: 44, col: '#5a4a3a', metal: 0.3 }); crownRodZ(K, -128, -48, 2100, 420, 10, { col: '#c9a46a' });   // the winch, on the far side of the walking line
    const kite = K.group({ x: 2200, y: 170, z: -40, dynamic: true });
    for (const [x1, y1, x2, y2] of [[0, -110, 0, 120], [-90, 0, 90, 0]]) { const len = Math.hypot(x2 - x1, y2 - y1), r = K.cyl({ parent: kite, x: (x1 + x2) / 2, y: (y1 + y2) / 2 + len / 2, r: 3.5, h: len, col: '#c9a46a' }); r.position.y = -(y1 + y2) / 2; r.rotation.z = Math.atan2(x2 - x1, y2 - y1); }
    K.extrude({ parent: kite, pts: [[0, -110], [90, 0], [0, 120], [-90, 0]], d: 3, z: 2, mat: M3.std('#efe0bc', { rough: 0.95, side: THREE.DoubleSide }), when: () => F('crown_canvas_on') });
    crownEmblemPic(K, { parent: kite, x: 0, y: 0, z: 5, r: 26, bg: '#e8524a' });
    K.rope({ pts: [[2200, 290, -40], [2160, 370, -60], [2100, 420, -88]], r: 2.2, when: () => F('crown_line_on') });
    K.anim((t, dt) => { const k = crownS.launchT || 0; kite.position.y = -(170 - k * k * 260); kite.rotation.z = Math.sin(t * 1.3) * 0.05 + (crownS.gust > 0 ? Math.sin(t * 20) * 0.2 : 0); });
    // Vex's broadcast horns crackle on the poles
    for (const x of [600, 1500]) { K.cyl({ x, y: 460, z: -380, r: 6, h: 260, col: '#3a3a44', metal: 0.5 }); K.cone({ x: x + 10, y: 210, z: -370, r: 22, h: 40, col: CROWN3.brass, metal: 0.8, rx: -1.2 }); }
    crownRain(K, { x1: -200, x2: 2600, y1: -300, y2: 560, z1: -600, z2: 260, n: 520 });
    // foreground: rope coil and crates at the bottom corners
    K.torus({ x: 60, y: 520, z: 300, r: 40, t: 9, col: '#c9a46a', rx: Math.PI / 2 }); crownCrate(K, { x: 2380, y: 560, z: 300, w: 100, gale: false });
  },
};

SCENES.crown_loft = {
  id: 'crown_loft', island: 'crown', name: 'The Sail Loft', w: 1240, h: 540, ground: 'floor', floorZ: [-260, 140],
  grounds: [[0, 1240, 460]],
  plats: [{ x: 740, y: 350, w: 130, s: 'shelf' }, { x: 900, y: 240, w: 300, s: 'wood' }, { x: 120, y: 230, w: 300, s: 'wood' }],
  ladders: [{ x: 440, top: 230, bot: 460 }],
  env3d: { sky: ['#1a1430', '#2a2040'], fog: ['#2a2032', 900, 3600], sun: ['#ffd8a8', 0.8, [-0.4, 0.8, 0.6]], hemi: ['#ffd8b0', '#3a2a22', 0.9] },
  bg: crownBg2D('in'),
  actors: [
    { name: 'Exit', x: 50, y: 460, w: 80, h: 160, get door() { return F('crown_escaped') ? 'crown_party' : 'crown_pier'; }, get spawn() { return F('crown_escaped') ? { x: 200, y: 460 } : { x: 1340, y: 460 }; }, get hint() { return F('crown_escaped') ? 'Back to the party' : 'Back to the pier'; } },
    { name: 'Tamsin Reel', x: 560, y: 460, look: CROWN_LOOK.tamsin, voice: 1.0, cond: () => !F('crown_q_kite'), talk() {
      if (!F('crown_met_wren')) { say([['Tamsin Reel', 'Mmf— sorry, pins. Shop’s shut, love. No wind, no kites, no customers. Talk to Captain Wren on the pier, she’s in a state.']]); return; }
      say([['Tamsin Reel', 'Mmf— sorry, pins. Wren sent you? About the... oh. Oh, THAT. The flying fortress.'],
        ['me', 'We need to get up there. Tonight.'],
        ['Tamsin Reel', 'Then we build a storm-kite! Big enough to carry a person. I’ve had the frame out on the pier for years. It’s been waiting for a night this daft.', { mood: 'happy' }],
        ['Tamsin Reel', 'My mum built that frame for Corvina Kestrel, the year of the Great Squall.'], ['Tamsin Reel', 'That’s her rider’s mark on the spine. She never got to fly it.'],
        ['me', 'The swirl. So it was her mark before it was the Gale’s.'],
        { choices: [
          ['But there’s no wind!', [['Tamsin Reel', 'So we make our own! Here’s the secret: wind is just air on the move.'], ['Tamsin Reel', 'Warm air is lighter, so it RISES. Light a fire, and you get a column of warm air going straight up. A thermal.'], ['Tamsin Reel', 'Light the three beacon braziers at the end of the pier, and their heat will carry the kite right up. Gliding birds do it every day.']]],
          ['How does a kite even fly?', [['Tamsin Reel', 'Tilt a sail a little into moving air, and the air shoves it upward. That’s LIFT.'], ['Tamsin Reel', 'Too flat, no lift. Too steep, the air tumbles off the back and down you go. That’s a stall. The sweet spot is about fifteen degrees.']]],
        ] },
        ['Tamsin Reel', 'So: canvas from my rafters, a tow-line strong enough to hold you, three braziers lit. I wrote it all down for you.'],
        () => give('crown_notes'),
        ['Tamsin Reel', 'The flint striker’s on my workbench. The big canvas bolt is up on the right-hand rafters. Climb the shelves. I’ll meet you at the frame!'],
        () => setF('crown_q_kite'),
      ]);
    } },
    { name: 'Chalkboard', x: 300, y: 460, w: 120, h: 150, read: { title: 'LIFT LESSONS (for apprentices)', style: 'poster', text: '1. A kite flies because it is TILTED into the wind.\n2. Flat (0°): air slides past. No lift.\n3. Steep (45°): air tumbles off the back. STALL!\n4. Just right: about 15°. Big, smooth lift.\n5. Always, ALWAYS have someone holding the line.\n— T.R.' } },
    { name: 'Hanging Kites', x: 1060, y: 160, w: 140, h: 80, passive: true },
  ],
  pickups: [
    { key: 'crown_flint_pick', item: 'crown_flint', x: 640, y: 360 },
    { key: 'crown_canvas_pick', item: 'crown_canvas', x: 1100, y: 196 },
    { key: 'secret_crown_loft', secret: true, x: 160, y: 190, onGet() { say([[null, 'Tucked behind a rafter: a faded kite-tail ribbon, embroidered with two letters. “C.K.”']]); }, draw(c) { c.lineWidth = 5; c.strokeStyle = '#e8524a'; c.beginPath(); c.moveTo(-18, -12); c.bezierCurveTo(-4, -20, 4, 10, 18, 4); c.stroke(); c.fillStyle = '#ffd25a'; c.font = '800 12px Nunito'; c.fillText('CK', -8, 14); } },
    { key: 'crown_lc1', coin: 5, x: 800, y: 300 }, { key: 'crown_lc2', coin: 5, x: 960, y: 196 }, { key: 'crown_lc3', coin: 10, x: 300, y: 196 },
  ],
  set3d(K) {
    const zb = -250;
    K.box({ x: 620, y: 470, w: 1700, h: 480, d: 20, z: zb, col: '#a8805a', tex: 'planks', tile: 90 });
    K.box({ x: 620, y: 470, w: 1700, h: 110, d: 14, z: zb + 14, col: '#7a5a3a', tex: 'planks', tile: 70 });
    for (let x = -100; x < 1400; x += 200) { K.box({ x, y: 470, w: 18, h: 480, d: 30, z: zb + 14, col: '#6a4a30', tex: 'bark' }); }
    K.box({ x: 620, y: 40, w: 1700, h: 30, d: 400, z: -60, col: '#5a3a22', tex: 'planks', tile: 80 });
    for (let x = -60; x < 1400; x += 180) K.box({ x, y: 64, w: 22, h: 22, d: 400, z: -60, col: '#4a2a18', tex: 'bark' });
    for (const x of [180, 980]) K.window({ x, y: 300, z: zb + 12, w: 90, h: 110, lit: false, glass: '#4a5a9a', frame: '#e9d6a8' });
    // chalkboard
    K.box({ x: 300, y: 400, w: 140, h: 110, d: 8, z: zb + 20, col: '#6a4a30' });
    K.picture({ x: 300, y: 345, z: zb + 25, w: 124, h: 94, key: 'crownChalk', draw(c, w, h) { c.fillStyle = '#2a3a32'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e8f0e0'; c.lineWidth = 2; c.font = '800 11px Nunito'; c.fillStyle = '#e8f0e0'; c.fillText('LIFT!', 8, 14); c.beginPath(); c.moveTo(20, 70); c.lineTo(100, 55); c.stroke(); c.fillText('15°', 60, 80); c.beginPath(); c.arc(20, 70, 30, -0.26, 0); c.stroke(); for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(6, 30 + i * 12); c.lineTo(36, 30 + i * 12); c.stroke(); } c.fillText('↑ up!', 70, 40); } });
    // sewing table, workbench, sail bolts on shelves
    K.box({ x: 640, y: 460, w: 150, h: 70, d: 80, z: -60, col: '#8a5a3a', tex: 'planks', tile: 50, r: 3 });
    K.box({ x: 640, y: 390, w: 160, h: 10, d: 90, z: -60, col: '#a8784a', tex: 'planks', tile: 50 });
    K.cyl({ x: 600, y: 380, z: -40, r: 10, h: 20, col: '#c9a24a', metal: 0.6 }); K.box({ x: 680, y: 382, w: 30, h: 6, d: 20, z: -50, col: '#e8e8f0', metal: 0.8 });
    for (let i = 0; i < 6; i++) { const r = K.cyl({ x: 1100 - i * 44, y: 214, z: -40 + (i % 2) * 20, r: 16, h: 120, col: ['#efe0bc', '#e8524a', '#62c6c9', '#ffd25a', '#efe0bc', '#9b7bff'][i] }); r.rotation.x = Math.PI / 2; r.position.y = -224; }
    K.box({ x: 805, y: 350, w: 140, h: 8, d: 60, z: -40, col: '#7a5a3a', tex: 'planks' });
    for (let i = 0; i < 5; i++) K.box({ x: 760 + i * 22, y: 342, w: 18, h: 40 + (i % 2) * 14, d: 30, z: -50, col: ['#e8524a', '#4a7bd8', '#ffd25a', '#4fb06a', '#efe0bc'][i] });
    // hanging kites from the rafters
    for (let i = 0; i < 6; i++) { const x = 160 + i * 190, y = 120 + (i % 2) * 30; K.extrude({ pts: [[x, y - 40], [x + 30, y], [x, y + 50], [x - 30, y]], d: 3, z: -120, col: ['#e8524a', '#ffd25a', '#62c6c9', '#9b7bff', '#ff8fb8', '#4fb06a'][i] }); K.cyl({ x, y: y - 40, z: -120, r: 1, h: 60, col: '#3a2a22' }); }
    crownLamp(K, { x: 400, y: 150, z: -40, hang: 90, light: true, int: 1.3, dist: 520 }); crownLamp(K, { x: 900, y: 150, z: -40, hang: 90, light: true, int: 1.3, dist: 520 });
    K.motes({ x1: 100, x2: 1150, y1: 100, y2: 440, z1: -200, z2: 60, n: 50, size: 5, col: '#ffe6b0', kind: 'float' });
    K.box({ x: 620, y: 470, w: 400, h: 4, d: 220, z: -20, col: '#a63e55', tex: 'carpet', tile: 120, recv: true, cast: false });
    crownCrate(K, { x: 1180, y: 570, z: 260, w: 90, gale: false });
  },
};

// ============================================================
// The updraft: ride the thermals up to the Stormcrown's belly
// ============================================================
const CROWN_THERMALS = [[520, 860, 2450, 3260], [880, 1220, 1850, 2700], [300, 640, 1250, 2100], [760, 1100, 650, 1500], [380, 780, 120, 900]];
const CROWN_BOLTS = [[700, 2050, 2450, 0], [1000, 950, 1350, 1.4], [520, 320, 720, 2.6]];
function crownThermal(x, y) { return CROWN_THERMALS.findIndex(([a, b, t, bt]) => x > a && x < b && y > t && y < bt); }
function crownKnock(fx) { if (P.hurtT > 0) return; P.hurtT = 1.0; P.vy = 320; P.vx = Math.sign(P.x - fx || 1) * 320; sfx('hurt'); shake(6, 0.25); burst(P.x, P.y - 50, ['#fff', '#9fd0ff'], 10); }
SCENES.crown_updraft = {
  id: 'crown_updraft', island: 'crown', name: 'The Updraft', w: 1400, h: 3300, ground: 'dock', floorZ: [-200, 120],
  grounds: [[560, 840, 3180]],
  noPet: true, music: 'crown_chase',
  env3d: { sky: ['#0a0820', '#22205a', '#5a4a8a'], fog: ['#2a2a5a', 1200, 7000], sun: ['#c8d0ff', 1.4, [-0.3, 0.8, 0.5]], hemi: ['#8a9aff', '#2a2030', 1.1] },
  bg: crownBg2D('storm'),
  onEnter() {
    crownS.kiteCp = 0;
    if (!F('crown_updraft_tip')) { setF('crown_updraft_tip'); crownLater(() => { if (scene.id === 'crown_updraft') say([['Tamsin (on the line)', 'Stay in the shimmer! Warm air rises, and it’ll lift you. Outside it, you’ll sink!'], ['Tamsin (on the line)', 'Steer left and right to hop from column to column. Dodge those Gale drones and the lightning!']]); }, 500); }
  },
  zones: [{ x1: 330, x2: 830, y1: -600, y2: 260, enter() {
    if (F('crown_boarded')) { goScene('crown_hold', { x: 180, y: 460 }); return; }
    cutscene([{ say: [[null, 'The open cargo hatch yawns above you. You let go of the kite handles and grab the edge, then tumble inside...']] }, { flash: '#ffffff', sfx: 'crack' }, { do: () => { setF('crown_boarded'); goScene('crown_hold', { x: 180, y: 460 }); } }]);
  } }],
  update(dt) {
    if (cutActive() || dlg) { P.vy = Math.min(P.vy, 0); return; }
    const k = crownThermal(P.x, P.y);
    if (k >= 0) { P.vy = Math.max(P.vy - 2700 * dt, -390); if (k > crownS.kiteCp) { crownS.kiteCp = k; const t = CROWN_THERMALS[k]; lastEntry = { x: (t[0] + t[1]) / 2, y: Math.min(t[3] - 80, P.y + 40) }; } }
    else P.vy = Math.min(P.vy, 115);
    jumpQueued = false; jumpBuffer = 0;
  },
  hazards: () => [
    ...[[900, 1300, 2300, 0.9], [300, 720, 1640, 1.1], [720, 1120, 1040, 1.3], [360, 780, 520, 1.5]].map(([x1, x2, y, sp], i) => hazard({ x: x1, y, d: 1, t: i, update(dt) { this.t += dt * sp; this.x = (x1 + x2) / 2 + Math.sin(this.t) * (x2 - x1) / 2; this.y = y + Math.sin(this.t * 2.3) * 30; this.d = Math.cos(this.t) >= 0 ? 1 : -1; if (hitCircle(this.x, this.y, 28)) crownKnock(this.x); },
      draw(c) { if (r3Active()) return; c.save(); c.translate(this.x, this.y); crownEmblem2D(c, 0, 0, 18); c.restore(); },
      model3d(K, h) { const g = K.group({ x: 0, y: 0 }); K.sphere({ parent: g, x: 0, y: 0, r: 18, col: CROWN3.gale, metal: 0.5, rough: 0.4 }); crownEmblemPic(K, { parent: g, x: 0, y: 0, z: 19, r: 13 }); K.sphere({ parent: g, x: 0, y: 6, z: 14, r: 5, col: '#ff5a5a', glow: 3, cast: false }); const prop = K.group({ parent: g, x: 0, y: -24, dynamic: true }); for (let k = 0; k < 2; k++) K.box({ parent: prop, x: 0, y: 0, w: 60, h: 3, d: 8, col: '#c0c8d8', metal: 0.8, ry: k * Math.PI / 2 }); K.cyl({ parent: g, x: 0, y: -18, r: 2, h: 8, col: CROWN3.iron }); return (t) => { prop.rotation.y = t * 30; g.rotation.z = Math.sin(t * 3) * 0.15; }; } })),
    ...CROWN_BOLTS.map(([x, y1, y2, ph]) => hazard({ x, y: y1, st: 0, t: ph, update(dt) { this.t += dt; const c = this.t % 4.2; this.st = c < 2.6 ? 0 : c < 3.6 ? 1 : 2; if (this.st === 2 && P.x > x - 46 && P.x < x + 46 && P.y > y1 && P.y - 100 < y2) crownKnock(x); if (this.st === 2 && !this.boom) { this.boom = 1; if (Math.abs(P.y - (y1 + y2) / 2) < 600) sfx('zap'); } if (this.st !== 2) this.boom = 0; },
      draw(c) { if (r3Active() || !this.st) return; c.strokeStyle = this.st === 2 ? '#f0f6ff' : 'rgba(160,200,255,.4)'; c.lineWidth = this.st === 2 ? 8 : 2; c.beginPath(); for (let y = y1; y < y2; y += 40) c.lineTo(x + Math.sin(y * 0.13 + T * 30) * 18, y); c.stroke(); },
      model3d(K, h) { const g = K.group({ x: 0, y: 0 }); const pts = []; for (let i = 0; i <= 10; i++) pts.push([(M3.hsh(i + x) - 0.5) * 40, (y2 - y1) * i / 10]); const shape = [...pts.map(([a, b]) => [a - 5, b]), ...pts.slice().reverse().map(([a, b]) => [a + 5, b])]; const bolt = K.extrude({ parent: g, pts: shape, d: 3, mat: M3.basic('#f0f6ff', { fog: false }), cast: false }); bolt.material.toneMapped = false; const warn = K.extrude({ parent: g, pts: shape.map(([a, b]) => [a * 0.4, b]), d: 2, mat: M3.basic('#6a8aff', { add: true, opacity: 0.35 }), cast: false }); const gl = K.glow({ parent: g, x: 0, y: (y2 - y1) / 2, z: 10, r: 200, col: '#c8d8ff', opacity: 0.0 });
        return (t, dt, hh) => { bolt.visible = hh.st === 2; warn.visible = hh.st === 1 && Math.floor(t * 12) % 2 === 0; gl.material.opacity = hh.st === 2 ? 0.8 : 0; }; } })),
  ],
  pickups: [
    { key: 'crown_uc1', coin: 5, x: 690, y: 2700 }, { key: 'crown_uc2', coin: 5, x: 1050, y: 2100 }, { key: 'crown_uc3', coin: 5, x: 470, y: 1500 }, { key: 'crown_uc4', coin: 5, x: 930, y: 900 }, { key: 'crown_uc5', coin: 10, x: 1300, y: 1900 },
  ],
  set3d(K) {
    crownStorm(K, { x1: -1500, x2: 3000, cy: 200, cloudSpan: 2800, clouds: 14, seaY: 3420 });
    crownHarborFar(K, { x: 700, y: 3420, z: -2600, s: 2.4 });
    for (let i = 0; i < 16; i++) M3.bake(K.cloud({ x: -300 + (i % 4) * 560 + M3.hsh(i) * 200, y: 300 + i * 190, z: -700 - M3.hsh(i * 3) * 900, s: 1.4 + M3.hsh(i * 5), col: '#4a4878', shade: '#34325e', drift: 20 }));
    // the pier and braziers far below the start
    K.box({ x: 700, y: 3200, w: 340, h: 20, d: 200, col: '#bf8658', tex: 'planks', tile: 60 });
    for (const x of [600, 700, 800]) { K.cyl({ x, y: 3180, z: -40, r: 26, rb: 16, h: 30, col: '#5a3a32', metal: 0.4 }); K.sphere({ x, y: 3150, z: -40, r: 16, sy: 1.4, col: '#ffb040', glow: 3, cast: false }); }
    // thermals: tall rising-warm-air columns with sparks
    for (const [a, b, t, bt] of CROWN_THERMALS) {
      crownShimmer(K, a, b, t, bt, -30, '#ff9a60');
      K.motes({ x1: a + 10, x2: b - 10, y1: t, y2: bt, z1: -60, z2: 20, n: Math.round((bt - t) / 18), size: 8, col: '#ffb070', kind: 'rise' });
    }
    // the Stormcrown's belly at the top, with the open cargo hatch
    K.box({ x: 700, y: 120, w: 3200, h: 300, d: 1400, z: -700, col: '#3a3a52', tex: 'stone', tile: 160, rough: 0.9 });
    K.box({ x: 700, y: 128, w: 3200, h: 24, d: 1420, z: -700, ...crownBr({}) });
    for (let x = -700; x < 2200; x += 180) { K.box({ x, y: 140, w: 18, h: 40, d: 30, z: 0, ...crownBr({}) }); K.sphere({ x, y: 150, z: -60, r: 7, col: '#9fc4ff', glow: 2.4, cast: false }); }
    for (let i = 0; i < 6; i++) K.sphere({ x: -400 + i * 420, y: 170 + M3.hsh(i) * 30, z: -420 - M3.hsh(i * 2) * 300, r: 70 + M3.hsh(i) * 40, sy: 0.6, ico: 1, flat: true, col: '#3a3a52' });
    // the open cargo hatch: a warm lit opening with a light shaft pouring down out of it
    K.box({ x: 580, y: 150, w: 380, h: 40, d: 220, z: -40, ...crownBr({}) });
    K.box({ x: 580, y: 140, w: 330, h: 30, d: 200, z: -36, col: '#ffcf90', glow: 2.2, cast: false });
    for (const k of [-1, 1]) { const d = K.box({ x: 580 + k * 230, y: 150, w: 120, h: 14, d: 200, z: -30, col: '#5a5a76', metal: 0.4 }); d.rotation.z = k * 0.5; }
    const shaft = K.cyl({ x: 580, y: 900, z: -40, r: 300, rt: 160, h: 760, seg: 24, open: true, mat: M3.basic('#ffd8a0', { add: true, opacity: 0.06 }), cast: false, recv: false }); shaft.material.depthWrite = false;
    K.glow({ x: 580, y: 130, z: 30, r: 300, col: '#ffd08a', opacity: 0.6, pulse: 2 });
    for (let x = -700; x < 2200; x += 260) { K.cyl({ x, y: 160, z: 20, r: 22, h: 6, col: '#ffe09a', glow: 2, rx: Math.PI / 2, cast: false }).position.y = -110; K.torus({ x, y: 110, z: 24, r: 24, t: 4, ...crownBr({}) }); }
    for (const [x, len] of [[150, 260], [1000, 200], [1250, 320]]) { for (let y = 140; y < 140 + len; y += 20) K.torus({ x, y, z: -80, r: 7, t: 2.4, col: '#8a90a8', metal: 0.8, ry: (y / 20) % 2 ? Math.PI / 2 : 0 }); crownDrum(K, { x, y: 140 + len + 60, z: -80, s: 0.9, col: '#9fd0ff' }); }
    K.light({ x: 580, y: 160, z: 120, col: '#ffcf90', int: 1.6, dist: 700 });
    crownEmblemPic(K, { x: 1060, y: 40, z: -10, r: 56 });
    crownRain(K, { x1: -300, x2: 1700, y1: 0, y2: 3300, z1: -500, z2: 200, n: 900 });
    // the storm-kite above the player, and the tow-line trailing down to the harbor
    const kite = K.group({ x: 0, y: 0, dynamic: true });
    K.extrude({ parent: kite, pts: [[0, -110], [90, 0], [0, 120], [-90, 0]], d: 3, mat: M3.std('#efe0bc', { rough: 0.95, side: THREE.DoubleSide }) });
    crownEmblemPic(K, { parent: kite, x: 0, y: 0, z: 4, r: 26, bg: '#e8524a' });
    for (const [x2, y2] of [[0, -110], [0, 120], [90, 0], [-90, 0]]) { const len = Math.hypot(x2, y2), r = K.cyl({ parent: kite, x: x2 / 2, y: y2 / 2 + len / 2, r: 3, h: len, col: '#c9a46a' }); r.position.y = -y2 / 2; r.rotation.z = Math.atan2(x2, y2); }
    const tails = []; for (let i = 0; i < 5; i++) tails.push(K.box({ parent: kite, x: -6 + (i % 2) * 12, y: 140 + i * 30, w: 14, h: 20, d: 2, col: ['#e8524a', '#ffd25a', '#62c6c9'][i % 3], cast: false }));
    for (const k of [-1, 1]) { const r = K.cyl({ parent: kite, x: k * 18, y: 230, r: 1.2, h: 120, col: '#c9a46a' }); r.rotation.z = k * 0.15; }
    const line = K.cyl({ x: 0, y: 0, r: 1.6, h: 1, col: '#c9a46a', dynamic: true });
    K.anim((t) => {
      kite.position.set(P.x - P.facing * 10, -(P.y - 245), 4); kite.rotation.z = -P.vx / 290 * 0.25 + Math.sin(t * 2) * 0.05;
      tails.forEach((b, i) => { b.position.x = Math.sin(t * 5 + i) * (8 + i * 3); });
      const len = Math.max(10, SCENES.crown_updraft.h + 200 - P.y); line.scale.y = len; line.position.set(P.x - 30, -(P.y + len / 2 - 40), -10);
    });
  },
};

// ============================================================
// ACT 2 opening: stealth through the lower hold and the barracks
// ============================================================
// covers: [x1, x2]; while you stand inside one you can't be seen
function crownInCover(sc) { return (sc.covers || []).some(([a, b]) => P.x > a && P.x < b); }
function crownSpotted(msg) {
  if (F('crown_escaped')) { if (!crownS.waved) { crownS.waved = 1; toast('The Gale is disbanded. The crew just waves as you pass.'); } return; }
  if (crownS.grace > 0 || fade.dir) return;
  crownS.grace = 1.6; S.flags.crown_spotted = true; saveGame();
  sfx('wrong'); flash('#ff4a4a', 0.45); shake(6, 0.3);
  toast(msg || 'Spotted! Back to cover...');
  respawn();
}
function crownCoverTick(sc, dt) {
  if (crownS.grace > 0) crownS.grace -= dt;
  const c = (sc.covers || []).find(([a, b]) => P.x > a && P.x < b);
  if (c && P.onGround) { const cx = (c[0] + c[1]) / 2; if (!lastEntry || Math.abs(lastEntry.x - cx) > 2) { if (cx > (lastEntry ? lastEntry.x : 0)) lastEntry = { x: cx, y: 460 }; } }
}
function crownHiddenMark(c) {
  if (!crownInCover(scene)) return;
  c.save(); c.translate(P.x, P.y - 132 + Math.sin(T * 4) * 3); c.globalAlpha = 0.9;
  ell(c, 0, 0, 16, 9); fs(c, '#2a2850', 2.5, '#9fd0ff'); c.lineWidth = 3; c.strokeStyle = '#9fd0ff'; c.beginPath(); c.moveTo(-14, 8); c.lineTo(14, -8); c.stroke();
  c.restore();
}
const CROWN_LIGHTS = [[720, 270, 0.85, 0], [1330, 270, 1.05, 1.5], [1960, 290, 1.3, 3]];
function crownLightX(i) { const [c, a, w, ph] = CROWN_LIGHTS[i]; return c + Math.sin(T * w + ph) * a; }
SCENES.crown_hold = {
  id: 'crown_hold', island: 'crown', name: 'The Lower Hold', w: 2600, h: 540, ground: 'metal', floorZ: [-300, 140],
  grounds: [[0, 2600, 460]],
  plats: [{ x: 1010, y: 370, w: 90, s: 'metal' }, { x: 1100, y: 280, w: 90, s: 'metal' }, { x: 1010, y: 190, w: 90, s: 'metal' }],
  covers: [[500, 590], [820, 905], [1180, 1265], [1430, 1515], [1790, 1870], [2060, 2140]],
  exits: { right: { to: 'crown_barracks', spawn: { x: 110, y: 460 } } },
  env3d: { sky: ['#14121e', '#24222e'], fog: ['#1a1a28', 1100, 4600], sun: ['#9aaae8', 0.8, [-0.3, 0.9, 0.4]], hemi: ['#8a90c8', '#3a3440', 1.0], bloom: [0.7, 0.6, 0.72] },
  bg: crownBg2D('in'),
  onEnter() {
    crownS.grace = 0;
    if (!F('crown_hold_in')) {
      setF('crown_hold_in');
      cutscene([
        { flash: '#ffffff', shake: [14, 0.6], sfx: 'crack' },
        { wait: 0.6 },
        { say: [['me', 'Ow. Ow ow ow. I’m in!'], [null, 'Your storm-kite is a crumple of canvas on the floor. You untie Pim’s tow-line and coil it over your shoulder. Not leaving that behind.']] },
        () => give('crown_line', true),
        { say: [['Gale grunt (far off)', 'Oi. Did you hear something?'], ['Other grunt (far off)', 'A biscuit. The ones in my pocket are very crunchy.'], ['Gale grunt (far off)', '...Sweep the lights anyway.']] },
        { card: ['Chapter 2', 'Stowaway'] },
        { say: [[null, 'Searchlights sweep the hold. Stand behind crate stacks while a beam passes, then dash to the next one. An eye over your head means you’re hidden.']] },
      ]);
    }
  },
  onExit() { if (P.x > 2400) setF('crown_hold_clear'); },
  update(dt) {
    crownCoverTick(this, dt);
    if (cutActive() || dlg || P.y < 400) return;
    if (crownInCover(this)) return;
    for (let i = 0; i < 3; i++) if (Math.abs(P.x - crownLightX(i)) < 62) { crownSpotted('A searchlight spotted you! Back to cover...'); break; }
  },
  over2d(c) {
    crownHiddenMark(c);
    if (!r3Active()) for (let i = 0; i < 3; i++) { const x = crownLightX(i); c.fillStyle = 'rgba(255,240,170,.22)'; c.beginPath(); c.moveTo(CROWN_LIGHTS[i][0] - 10, 50); c.lineTo(x - 62, 460); c.lineTo(x + 62, 460); c.lineTo(CROWN_LIGHTS[i][0] + 10, 50); c.fill(); }
    // the booth grunts chatter
    const lines = ['“...and THAT’S why you never feed biscuits to a Kitefish.”', '“I miss Bramble and Brine.”', '“Brine bit my ankle.”', '“He bit EVERYONE’S ankle. Still miss him.”'];
    const k = Math.floor(T / 4) % lines.length; if (Math.abs(P.x - 2380) < 700) { c.font = '700 13px Nunito, sans-serif'; c.textAlign = 'center'; const tw = c.measureText(lines[k]).width + 20; rr(c, 2380 - tw / 2, 96, tw, 26, 10); fs(c, 'rgba(255,246,224,.92)', 2); c.fillStyle = INK; c.fillText(lines[k], 2380, 113); }   // above the booth guards' heads (it used to lie across their foreheads)
  },
  actors: [
    { name: 'Wrecked Storm-Kite', x: 230, y: 460, w: 140, h: 80, passive: false, talk() { say([[null, 'What’s left of your storm-kite. It did its job. Tamsin will be proud. And then very cross about the canvas.']]); } },
    { name: 'Mopsy', x: 2340, y: 250, look: CROWN_LOOK.grunt, behind: true, fixedFace: true, face: -1, passive: true },
    { name: 'Thud', x: 2420, y: 250, look: CROWN_LOOK.grunt2, behind: true, fixedFace: true, face: -1, passive: true },
  ],
  pickups: [
    { key: 'secret_crown_hold', secret: true, x: 1055, y: 150, onGet() { say([[null, 'A dented biscuit tin. The lid says: “EMERGENCY BISCUITS. DO NOT TOUCH. THIS MEANS YOU, BRAMBLE. — BRINE”']]); }, draw(c) { rr(c, -16, -12, 32, 24, 4); fs(c, '#4a7bd8'); c.fillStyle = '#ffd25a'; c.fillRect(-12, -3, 24, 5); } },
    { key: 'crown_hc1', coin: 5, x: 860, y: 400 }, { key: 'crown_hc2', coin: 5, x: 1470, y: 400 }, { key: 'crown_hc3', coin: 10, x: 1145, y: 240 }, { key: 'crown_hc4', coin: 5, x: 2100, y: 400 },
  ],
  set3d(K) {
    crownHull(K, { x1: 0, x2: 2600, zb: -300, top: 30, ports: [380, 1160, 1640, 2240], portY: 210 });
    // the crash hole and the wrecked kite
    crownBreach(K, { x: 230, y: 110, r: 90, z: -300 });
    K.motes({ x1: 120, x2: 360, y1: 60, y2: 460, z1: -260, z2: -100, n: 40, size: 6, col: '#a8c0ff', kind: 'fall' });
    K.extrude({ pts: [[160, 460], [230, 380], [320, 430], [290, 460]], d: 60, z: -40, col: '#efe0bc', rough: 0.95 });
    for (const [x, r] of [[200, 0.6], [270, -0.4]]) { const b = K.cyl({ x, y: 460, z: -40, r: 3.5, h: 140, col: '#c9a46a' }); b.rotation.z = r; }
    // cover crate stacks (in front of the play plane, low enough to peek over)
    for (const [a, b] of SCENES.crown_hold.covers) { const cx = (a + b) / 2; crownCrate(K, { x: cx - 8, y: 470, z: 80, w: 96, h: 74, d: 70 }); crownCrate(K, { x: cx + 20, y: 470, z: 40, w: 60, h: 46, gale: false }); }
    // cargo: Gale crates, barrels, nets of stolen goods along the back
    for (let i = 0; i < 14; i++) { const x = 120 + i * 180 + M3.hsh(i) * 40; crownCrate(K, { x, y: 460, z: -220, w: 80 + M3.hsh(i * 2) * 30 }); if (i % 3 === 0) crownCrate(K, { x: x + 10, y: 370, z: -230, w: 60 }); if (i % 4 === 1) K.barrel({ x: x + 70, y: 460, z: -160, col: '#5a6274' }); }
    for (let i = 0; i < 4; i++) crownDrum(K, { x: 400 + i * 560, y: 460, z: -150, col: ['#7fd6ff', '#7affe0', '#c9f0ff', '#d6b8ff'][i], glow: 1.4 });
    // the climbable crate tower (the secret's on top)
    // (two stacks standing behind the walking line, from the floor up to each ledge; the three metal ledges reach forward from them)
    for (const [x, top] of [[1055, 190], [1145, 280]]) for (let y = 470, i = 0; y > top + 1; i++) { const h = Math.min(92, y - top); K.box({ x: x + (i % 2 ? 3 : -2), y, w: 92 - (i % 2) * 6, h, d: 74, z: -53, col: i % 2 ? '#7a5c40' : '#8a6a4a', tex: 'planks', tile: 50, r: 3 }); y -= h; }
    // ceiling rails and the three searchlights with their beams and floor spots
    crownRodX(K, 300, 2400, 50, -40, 7, crownIr({}));
    const beams = [];
    for (let i = 0; i < 3; i++) {
      const g = K.group({ x: CROWN_LIGHTS[i][0], y: 60, z: -40, dynamic: true });
      K.box({ parent: g, x: 0, y: 0, w: 40, h: 30, d: 40, col: CROWN3.dark, metal: 0.5 });
      K.cyl({ parent: g, x: 0, y: 34, r: 18, rt: 14, h: 30, col: CROWN3.iron, metal: 0.6 });
      K.sphere({ parent: g, x: 0, y: 36, r: 13, col: '#fff4c0', glow: 3, cast: false });
      const cone = K.cone({ parent: g, x: 0, y: 0, r: 70, h: 1, mat: M3.basic('#fff0b0', { add: true, opacity: 0.12 }), open: true, cast: false, recv: false }); cone.material.depthWrite = false;
      const spot = K.cyl({ x: 0, y: 461, z: 0, r: 64, h: 2, mat: M3.basic('#fff0b0', { add: true, opacity: 0.4 }), dynamic: true, cast: false, recv: false });
      beams.push([g, cone, spot]);
    }
    K.light({ x: 1330, y: 300, z: 60, col: '#fff0c0', int: 0.9, dist: 700, dynamic: true });
    K.anim(() => { for (let i = 0; i < 3; i++) { const [g, cone, spot] = beams[i], sx = crownLightX(i), cx = CROWN_LIGHTS[i][0]; const dx = sx - cx, len = Math.hypot(dx, 364); cone.rotation.z = Math.atan2(dx, 364); cone.position.set(dx / 2, -218, 0); cone.scale.set(1, len, 1); spot.position.set(sx, -461, 0); const red = crownS.grace > 0.8; spot.material.color.set(red ? '#ff6a6a' : '#fff0b0'); } });
    // the light booth with the two grunts
    K.box({ x: 2380, y: 252, w: 260, h: 14, d: 120, z: -60, ...crownIr({}) });
    K.box({ x: 2380, y: 160, w: 270, h: 6, d: 130, z: -60, col: '#9fc4ff', opacity: 0.2, cast: false });
    for (const x of [2250, 2510]) K.box({ x, y: 460, w: 14, h: 210, d: 14, z: -60, ...crownIr({}) });
    K.box({ x: 2380, y: 238, w: 90, h: 34, d: 30, z: -90, col: CROWN3.dark, metal: 0.4 }); for (let i = 0; i < 5; i++) K.sphere({ x: 2350 + i * 14, y: 218, z: -74, r: 3, col: ['#ff5a5a', '#7dd87a', '#ffd25a'][i % 3], glow: 3, cast: false });
    crownLamp(K, { x: 2380, y: 110, z: -40, light: true, int: 1, dist: 400 });
    crownLamp(K, { x: 120, y: 80, z: -60, light: false }); crownLamp(K, { x: 2560, y: 80, z: -60, light: false });
    crownGear(K, { x: 1660, y: 120, z: -270, r: 70, teeth: 16, spd: 0.3 }); crownGear(K, { x: 1765, y: 150, z: -266, r: 40, teeth: 10, spd: -0.52 });
    crownRain(K, { x1: 140, x2: 330, y1: 60, y2: 460, z1: -280, z2: -220, n: 60 });
    // exit hatch
    K.box({ x: 2560, y: 460, w: 90, h: 170, d: 20, z: -30, col: '#2a2c3e', metal: 0.5, r: 6 }); K.torus({ x: 2560, y: 380, z: -14, r: 18, t: 4, ...crownBr({}) });
  },
};
// guards: patrol between a and b, pause and look around at each end
function crownGuard(name, look, a, b, ph) {
  return { name, x: a + 20, y: 460, look, fixedFace: true, face: 1, f0: 1, voice: 0.6, gx: [a, b], pause: ph, pt: 0, gi: 0, walkSpeed: 75, passive: true };
}
function crownGuardTick(sc, dt) {
  for (const g of (sc.actors || []).filter((a) => a.gx)) {
    if (g.walkTo == null) {
      g.pt += dt; g.face = g.pt < 0.8 ? g.f0 : g.pt < 1.6 ? -g.f0 : g.f0;
      if (g.pt > g.pause) { g.gi = 1 - g.gi; g.walkTo = g.gx[g.gi]; g.pt = 0; g.pause = 2.2; }
    } else { g.face = Math.sign(g.walkTo - g.x) || g.face; g.f0 = g.face; }
    if (cutActive() || dlg || crownInCover(sc) || crownS.grace > 0) continue;
    const dx = P.x - g.x;
    if (Math.abs(dx) < 300 && Math.sign(dx) === g.face && Math.abs(P.y - g.y) < 120) crownSpotted(`${g.name} spotted you! Back to cover...`);
    else if (Math.abs(dx) < 34) crownSpotted(`You bumped right into ${g.name}! Back to cover...`);
  }
}
SCENES.crown_barracks = {
  id: 'crown_barracks', island: 'crown', name: 'Gale Barracks', w: 2400, h: 540, ground: 'metal', floorZ: [-300, 140],
  grounds: [[0, 2400, 460]],
  covers: [[290, 370], [640, 720], [960, 1040], [1220, 1290], [1560, 1640], [1880, 1960]],
  exits: { left: { to: 'crown_hold', spawn: { x: 2480, y: 460 } }, right: { to: 'crown_atrium', spawn: { x: 110, y: 460 } } },
  env3d: { sky: ['#14121e', '#24222e'], fog: ['#1e1a24', 1100, 4600], sun: ['#ffd0a0', 0.8, [-0.3, 0.9, 0.4]], hemi: ['#b0a0d0', '#3a3440', 1.0] },
  bg: crownBg2D('in'),
  onEnter() {
    crownS.grace = 0; setF('crown_hold_clear');
    if (!F('crown_barracks_in')) { setF('crown_barracks_in'); crownLater(() => { if (scene.id === 'crown_barracks') say([[null, 'Gale barracks. Two guards on patrol. They can only see what’s in FRONT of them.'], [null, 'Hide behind the bunk curtains, laundry carts and lockers when a guard faces you. Sneak along behind their backs.']]); }, 400); }
  },
  onExit() { if (P.x > 2300 && !F('crown_barracks_clear')) { setF('crown_barracks_clear'); if (!F('crown_spotted')) badge('crown_stowaway'); } },
  update(dt) { crownCoverTick(this, dt); crownGuardTick(this, dt); },
  over2d(c) {
    crownHiddenMark(c);
    const lines = [['Grunt Pike', '“Captain’s been staring at that old rope stub again.”'], ['Grunt Moss', '“Don’t mention the statue. Last time someone did, she made it snow in the canteen.”'], ['Grunt Pike', '“Chief Ratchet says the fortress is FINE. He says it a lot. Very fast.”'], ['Grunt Moss', '“I heard creaking. Big creaking. Fortress-sized creaking.”']];
    const k = Math.floor(T / 4.5) % lines.length, a = (this.actors || []).find((x) => x.name === lines[k][0]);
    if (a && Math.abs(P.x - a.x) < 600) { c.font = '700 13px Nunito, sans-serif'; c.textAlign = 'center'; const tw = c.measureText(lines[k][1]).width + 20; rr(c, a.x - tw / 2, a.y - 172, tw, 26, 10); fs(c, 'rgba(255,246,224,.92)', 2); c.fillStyle = INK; c.fillText(lines[k][1], a.x, a.y - 155); }
    if (!r3Active()) for (const g of (this.actors || []).filter((x) => x.gx)) { c.fillStyle = 'rgba(255,240,170,.18)'; c.beginPath(); c.moveTo(g.x, g.y - 70); c.lineTo(g.x + g.face * 300, g.y - 120); c.lineTo(g.x + g.face * 300, g.y); c.fill(); }
  },
  actors: [
    crownGuard('Grunt Pike', CROWN_LOOK.grunt, 470, 1120, 1.5),
    crownGuard('Grunt Moss', CROWN_LOOK.grunt2, 1340, 1980, 3.0),
    { name: 'Crew Notice Board', x: 180, y: 460, w: 90, h: 140, read: { title: 'CREW NOTICES', style: 'poster', text: '*BRAMBLE & BRINE* have been FIRED for “being caught twelve times”. They are in the BRIG. Do NOT feed them biscuits.\n*FROM CHIEF RATCHET:* the creaking noises are NORMAL. Stop asking.\n*FROM MR. QUILL:* new deck maps available in the Chart Room. Please stop drawing faces on them.\n*CAPTAIN’S ORDERS:* do not mention the harbor statue. Ever.\n*NIGHT WATCH*\nNico and Pearl refused to hoist the hospital launch. Confiscate their signal lamps. The red shutters must stay open until the last boat is in the racks.' } },
  ],
  pickups: [
    { key: 'crown_plan_pick', item: 'crown_plan', x: 1255, y: 410 },
    { key: 'crown_bc1', coin: 5, x: 680, y: 400 }, { key: 'crown_bc2', coin: 5, x: 1600, y: 400 }, { key: 'crown_bc3', coin: 5, x: 2200, y: 400 },
  ],
  set3d(K) {
    crownHull(K, { x1: 0, x2: 2400, zb: -300, top: 30, ports: [500, 1440, 2160], portY: 200, wall: '#4a4458' });
    // bunks with curtains along the back, lockers, mess tables, laundry carts
    for (let i = 0; i < 8; i++) { const x = 140 + i * 300; for (const y of [460, 330]) { K.box({ x, y: y - 20, w: 200, h: 16, d: 90, z: -230, col: '#5a4a3a', tex: 'planks', tile: 50 }); K.box({ x, y: y - 36, w: 190, h: 14, d: 80, z: -230, col: ['#8a5a6a', '#5a6a8a', '#6a8a6a'][i % 3], r: 5 }); K.sphere({ x: x - 70, y: y - 50, z: -230, r: 16, sx: 1.4, sy: 0.6, col: '#efe0bc' }); } for (const k of [-1, 1]) K.box({ x: x + k * 100, y: 460, w: 10, h: 280, d: 10, z: -230, col: '#3a3a44', metal: 0.4 }); }
    for (const [a, b] of SCENES.crown_barracks.covers) { const cx = (a + b) / 2, kind = Math.round(cx) % 3;
      if (kind === 0) { K.box({ x: cx, y: 470, w: 100, h: 64, d: 60, z: 70, col: '#8a8a9a', metal: 0.5, r: 6 }); K.sphere({ x: cx, y: 410, z: 70, r: 44, sy: 0.4, sx: 1.2, col: '#efe0bc', rough: 1 }); for (let k = 0; k < 4; k++) K.sphere({ x: cx - 30 + k * 20, y: 398, z: 76, r: 12, col: ['#e8524a', '#4a7bd8', '#ffd25a', '#fff'][k] }); }
      else if (kind === 1) { for (let k = 0; k < 3; k++) K.box({ x: cx - 30 + k * 30, y: 470, w: 28, h: 96, d: 34, z: 70, col: '#5a6274', metal: 0.4, r: 2 }); }
      else { K.box({ x: cx, y: 470, w: 120, h: 70, d: 70, z: 70, col: '#7a5a3a', tex: 'planks', tile: 40 }); K.box({ x: cx, y: 400, w: 130, h: 8, d: 80, z: 70, col: '#a8784a', tex: 'planks' }); for (let k = 0; k < 3; k++) K.cyl({ x: cx - 30 + k * 30, y: 392, z: 70, r: 8, h: 12, col: '#efe0bc' }); }
    }
    for (let i = 0; i < 5; i++) { const x = 420 + i * 420; K.box({ x, y: 460, w: 180, h: 56, d: 70, z: -110, col: '#6a4a30', tex: 'planks', tile: 40 }); K.box({ x, y: 404, w: 190, h: 8, d: 80, z: -110, col: '#8a6a4a', tex: 'planks' }); K.cyl({ x: x - 50, y: 396, z: -110, r: 9, h: 14, col: '#c9a24a', metal: 0.6 }); K.sphere({ x: x + 40, y: 396, z: -100, r: 10, sy: 0.5, col: '#e9c28a' }); }
    K.box({ x: 180, y: 460, w: 10, h: 140, d: 10, z: -60, col: '#5a3a22' }); K.box({ x: 180, y: 360, w: 100, h: 80, d: 6, z: -56, col: '#e9d6a8', tex: 'planks', tile: 40 });
    for (let i = 0; i < 4; i++) K.box({ x: 150 + (i % 2) * 50, y: 340 + Math.floor(i / 2) * 34, w: 36, h: 26, d: 2, z: -52, col: ['#fff6e0', '#ffd8d8', '#d8f0ff', '#fff6e0'][i] });
    // hammock strung across, a dartboard with Vex's face crossed out? no: a portrait of Vex, framed
    K.picture({ x: 960, y: 200, z: -276, w: 120, h: 150, key: 'crownVexPortrait', draw(c, w, h) { c.fillStyle = '#c9a24a'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a2838'; c.fillRect(8, 8, w - 16, h - 16); c.save(); c.translate(w / 2, h - 12); c.scale(1.05, 1.05); drawAvatar(c, CROWN_LOOK.vex, { facing: 1, t: 0, mood: 'smug' }); c.restore(); c.fillStyle = '#e9d6a8'; c.font = '800 10px Nunito'; c.textAlign = 'center'; c.fillText('OUR CAPTAIN', w / 2, 20); } });
    crownEmblemPic(K, { x: 1440, y: 120, z: -270, r: 50 });
    for (const x of [380, 1200, 2000]) crownLamp(K, { x, y: 120, z: -40, hang: 60, light: true, int: 1.1, dist: 480, col: '#ffd0a0', flicker: x === 1200 });
    K.motes({ x1: 0, x2: 2400, y1: 80, y2: 440, z1: -260, z2: 80, n: 60, size: 4, col: '#ffe6c0', kind: 'float' });
    // the guards' torch cones (follow the guards)
    const cones = (SCENES.crown_barracks.actors || []).filter((a) => a.gx).map((g) => { const c = K.cone({ x: 0, y: 0, r: 70, h: 300, mat: M3.basic('#fff0b0', { add: true, opacity: 0.09 }), open: true, cast: false, recv: false, dynamic: true }); c.material.depthWrite = false; return [g, c]; });
    K.anim(() => { for (const [g, c] of cones) { c.position.set(g.x + g.face * 160, -(g.y - 70), 10); c.rotation.z = g.face * Math.PI / 2; } });
  },
};

// ============================================================
// ACT 3 hub — the Windwell Atrium: Vex appears, the lift is sealed
// ============================================================
// the freed crew wait in the atrium until the fortress comes down; after that they are at the party, not here
function crownCrewAboard() { return F('crown_bb_free') && !F('crown_escaped'); }
function crownVexMeet() {
  const vex = storyActor('Captain Vex');
  cutscene([
    { me: 520 },
    { cam: 1000, t: 1.2 },
    { say: [[null, 'A tower of air spins eight long pennants. Each has a boat’s name sewn in the hem. The Soggy Biscuit is halfway up.']] },
    { do: () => { setF('crown_vex_here'); crownS.vexDrop = 1; const a = storyActor('Captain Vex'); if (a) { a.y = 120; a.x = 820; } }, sfx: 'whoosh' },
    { until: () => !crownS.vexDrop },
    { cam: 700, t: 0.6 },
    { say: [['Captain Vex', 'Oh, you again. Good. I hate being underestimated.', { mood: 'smug' }],
      ['Captain Vex', 'Welcome to the Windwell. Every pennant is a towline. When it reaches the roof, another boat is safe aboard.'],
      ['me', 'The little blue one is the hospital launch. They’re trying to get OUT.'],
      ['Captain Vex', 'The last time the Great Squall crossed this bay a girl disappeared. They put up a statue. Very nice boots. No lifeboat.'],
      ['me', 'So you lit a false distress call?'],
      ['Captain Vex', 'I know how long it takes this harbor to answer a real one. I won’t wait that long again.'],



      { choices: [
        ['Let the hospital boat go!', [['Captain Vex', 'To do what? Look for the next lost rider? Ask them how that worked out last time.'], ['Captain Vex', 'When the storm comes, everyone lets go of the rope. So now I’m holding ALL the rope.']]],
        ['Why are you doing this?', [['Captain Vex', 'I spent nine days counting the cracks in a float. No one else is going to count cracks.']]],
      ] },
      ['Captain Vex', '...What’s that on your shoulder?']] },
    { do: () => { crownS.lineYank = 1; }, sfx: 'whoosh', shake: [4, 0.3] },
    { wait: 0.6 },
    () => take('crown_line'),
    { say: [['Captain Vex', 'Kestrel braid. Three strands, twisted backwards.'], { wait: 0.8 }, ['Captain Vex', 'Nobody’s twisted rope like this in thirty years. Where did you—', { mood: 'sad' }], { wait: 0.6 }, ['Captain Vex', 'Never mind. It doesn’t matter. This kind of rope doesn’t hold anyway.', { mood: 'angry' }],
      ['Captain Vex', 'The Crown Lift goes to my storm deck. I’ve sealed it with three Gale Sigils: one in my brig, one with my mapmaker, one with my engineer.'],
      ['Captain Vex', 'Go and fetch them, if you like. You’ll need every trick those islands taught you. I’ll be upstairs. Holding the rope.', { mood: 'smug' }]] },
    { do: () => { crownS.vexRise = 1; }, sfx: 'whoosh' },
    { until: () => !crownS.vexRise },
    { do: () => { setF('crown_vex_here', false); setF('crown_atrium_met'); } },
    { cam: null },
    { card: ['Chapter 3', 'Harbor Watch'] },
    { say: [[null, 'Three wings, three sigils, in any order you like. The doors are marked. Your Journal lists which powers each wing needs.']] },
  ]);
}
// Rig the basket with two independent cables. The lamp clearance is tested
// in the same coordinates as the drawing, between the two reel positions.
function crownRigPuzzle(){
  const labels=['L −','L +','R −','R +','Undo','Route','Reset'];
  const keys=['Digit1','Digit2','Digit3','Digit4','KeyZ','KeyH','KeyR','KeyA','KeyD'];
  // Animation stays local. Checkpoints contain only whole, legal turns.
  let swing=null;
  function reelToStop(s,side) {
    const boat=s.i, boarding=s.aboard, rig=fleet[boat], at=s.at;
    const target=(boarding?rig.landing:rig.target)[side];
    if(at[side]===target){s.message='This cable is at its goal. Use single turns to steer around lamps.';return;}
    const dir=side*2+Number(at[side]<target);
    while(s.i===boat && s.aboard===boarding && !s.done && s.at[side]!==target){
      const prev=s.at;step(s,dir,true);
      if(s.at===prev)break;
    }
    if(s.at!==at)sfx('tick');
    if(s.i===boat && s.at!==at)swing={from:at,time:0,duration:.09*Math.abs(s.at[side]-at[side])};
  }
  const stage=(i,aboard=false)=>({i,aboard,at:(aboard?fleet[i].target:fleet[i].post).slice(),past:[],message:fleet[i].radio});
  function step(s,i,running=false){
    if(!Number.isInteger(i)||i<0||i>8||s.done)return;
    if(i>=7)return reelToStop(s,i-7);
    const rig=fleet[s.i], dest=s.aboard?rig.landing:rig.target;
    if(i===5){
      const route=rigRoute(rig,s.at,dest);
      s.message=route?.length?'Next turn  '+labels[route[0]]+'     ·     '+route.length+' turns to the ring.':'Back up one turn.';
      return;
    }
    if(i===4){
      if(!s.past.length){s.message='Already at this checkpoint.';return;}
      swing=null;
      s.at=s.past.pop();s.message='Back one turn.';
    } else if(i===6){
      swing=null;Object.assign(s,stage(s.i,s.aboard));s.message='Reset to your last safe point.';
    } else {
      const next=turnReel(rig,s.at,i);
      if(!next){s.message='Blocked! Keep clear of hot lamps and stay inside the frame.'; sfx('bong');return;}
      swing={from:s.at,time:0,duration:.13};
      s.past.push(s.at);if(s.past.length>100)s.past.shift();s.at=next;s.message=rig.radio;
      if(!running)sfx('tick');
      if(next[0]===dest[0]&&next[1]===dest[1]){
        if(!s.aboard){
          Object.assign(s,stage(s.i,true));s.message='Passengers aboard! Find the green landing ring.';sfx('get');
        } else if(s.i===fleet.length-1) {
          s.done=true;s.message='The nurse waves. All eight crews are clear!';return;
        } else {
          swing=null;Object.assign(s,stage(s.i+1));sfx('coin');
        }
      }
    }
    // Keep the preceding turn if interrupted during the victory animation.
    S.flags.crown_basket=structuredClone(s);saveGame();
  }
  return {
    title:'Night watch  ·  The hanging fleet',w:780,h:464,solveDelay:1600,
    hint:'Tap a side panel (A/D) to reel toward its goal. Steer around lamps one turn at a time with − and + (1–4). Z undoes. H plots a route.',
    init:()=>F('crown_basket')?structuredClone(getF('crown_basket')):stage(0),
    key(code,s){step(s,keys.indexOf(code));},
    click(x,y,s){
      if(y>=402&&y<=456&&x>=8&&x<772)step(s,Math.floor((x-8)/109));
      else if(y>=60&&y<=206&&Math.abs(x-79)<=68)step(s,7);
      else if(y>=60&&y<=206&&Math.abs(x-701)<=68)step(s,8);
    },
    check:s=>s.done,
    onSolve(){
      delete S.flags.crown_basket;
      setF('crown_manifest');snapPhoto('Eight green lights, eight crews safe','crown_crews');
      say([['Nico Reed','Eight crews on deck. No one left on the hooks.'],
        ['Pearl Wick','Every boat is still hanging from the rack. Get Vex to reverse the winch before that keel splits.']]);
    },
    draw(c,s,t){
      const rig=fleet[s.i],goal=s.aboard?rig.landing:rig.target;
      const pos=pair=>{const p=rigPosition(pair);return [194+21.8*p.x,53+21.8*p.y];};
      let shown=s.at;
      if(swing){
        if(!swing.time)swing.time=t;
        const u=Math.min(1,(t-swing.time)/swing.duration);
        shown=s.at.map((length,i)=>swing.from[i]+(length-swing.from[i])*u);
        if(u===1)swing=null;
      }
      const [x,y]=pos(shown), [gx,gy]=pos(goal);
      panelBg(c,780,464,['#101839','#42436c','#eb8e74']);
      for(let i=0;i<34;i++){circ(c,12+(i*97)%748,54+(i*83)%270,1.2);fs(c,'#fff2ce',0);}
      for(let j=0;j<3;j++){
        c.beginPath();c.moveTo(0,350);
        for(let a=0;a<=790;a+=4)c.lineTo(a,323+j*10+Math.sin(a*.044+t*1.4+j)*6);
        c.lineTo(790,366);c.lineTo(0,366);fs(c,['#417f96','#23516e','#143352'][j],0);
      }
      // The work boat stays in view after its passengers board.
      const [bx,by]=pos(rig.target);
      c.save();c.translate(bx,by+19);c.rotate(.04*Math.sin(t*2));
      c.beginPath();c.moveTo(-50,0);c.lineTo(50,0);c.lineTo(32,22);c.lineTo(-34,22);c.closePath();fs(c,'#eb734f');
      rr(c,-30,-12,24,12,3);fs(c,'#ffe9ba');c.restore();
      for(const h of rig.hazards){
        const [hx,hy]=pos(h);circ(c,hx,hy,30);fs(c,'#e65e6144',1.5,'#f09887');
        circ(c,hx,hy,14);fs(c,'#dc4955',3);hubPzText(c,'×',hx,hy,24);
      }
      for(const pole of [194,586]){
        c.beginPath();c.moveTo(pole,53);c.lineTo(x,y);c.strokeStyle='#ffe1a4';c.lineWidth=3;c.stroke();
        circ(c,pole,53,13);fs(c,'#f6ae52',3);circ(c,pole,53,5);fs(c,INK,0);
      }
      const signal=s.aboard?'#86ffe2':'#ffde68';
      circ(c,gx,gy,19+2*Math.sin(t*4));fs(c,'#25204788',3,signal);
      hubPzText(c,'+',gx,gy,21,signal);
      if(s.aboard){circ(c,x,y-8,8);fs(c,'#ffca91');}
      rr(c,x-16,y-3,32,17,4);fs(c,'#eeb55d');rr(c,x-19,y-6,38,7,3);fs(c,'#fff4cf');
      hubPzText(c,(s.i+1)+' / 8    '+rig.name,390,20,22);
      for(const [i,dx] of [[0,79],[1,701]]){
        rr(c,dx-68,60,136,146,12);fs(c,'#161d38',2,signal);
        hubPzText(c,i?'RIGHT':'LEFT',dx,84,15,'#b6cff4');
        hubPzText(c,s.at[i],dx,121,39,s.at[i]===goal[i]?'#81efc6':'#fff6df');
        hubPzText(c,'Goal  '+goal[i],dx,158,19,signal);
        hubPzText(c,s.at[i]===goal[i]?'✓ Level':'Reel to goal',dx,187,16,'#fff3dc');
      }
      hubPzText(c,s.done?'Safe':s.aboard?'To deck':'Pick up',79,235,20,signal);
      for(let j=0;j<fleet.length;j++){
        const safe=j<s.i || s.done;
        circ(c,645+j*16,233,5);fs(c,safe?'#86ffe2':j===s.i?'#ffde68':'#20263e',1,'#d8ebff');
      }
      rr(c,0,350,780,114,0);fs(c,'#121f38',0);
      hubPzText(c,s.message,390,376,18);
      labels.forEach((v,i)=>pzButton(c,10+i*109,405,104,45,v,false,i<2?'#ffdc84':i<4?'#81decf':'#fff5df'));
    },
  };
}
function crownRigTalk(){
  if(F('crown_manifest')||F('crown_boss_won')){say([[null,'All eight crew lights are green.']]);return;}
  if(!F('crown_bb_free')){say([[null,'A brass plaque reads “Authorized signal keepers only.”'],['me','I should find out who’s in the brig.']]);return;}
  openPuzzle(crownRigPuzzle());
}

function crownLiftTalk() {
  if (!F('crown_atrium_met')) { say([[null, 'A brass lift cage with three empty sockets on its gate.']]); return; }
  if (!F('crown_gate_open')) {
    const held = ['crown_sigil1', 'crown_sigil2', 'crown_sigil3'].filter((k) => has(k));
    if (held.length) { for (const k of held) crownPlaceSigil(k, true); return; }
    say([[null, `The Crown Lift gate has three sigil sockets. ${[1, 2, 3].filter((i) => F('crown_sigplace' + i)).length} of 3 are filled.`]]); return;
  }
  if (!F('crown_pressure')) { say([[null, 'The gate is open, but the lift won’t budge. Its pressure valves are closed. (The valve panel is just to the right.)']]); return; }
  if (!F('crown_boss_won') && !F('crown_manifest')) { crownRigTalk(); return; }
  if (!F('crown_boss_won') && typeof atlasGate === 'function' && atlasGate('crown')) return;
  if (F('crown_boss_won') && !F('crown_escaped')) { goScene('crown_collapse', { x: 160, y: 460 }); return; }
  if (F('crown_boss_won')) { say([[null, 'The Crown Lift creaks. The storm deck above is quiet now.']]); return; }
  cutscene([
    { me: 1000 },
    // the tow-line is the proof the finale needs: if Bramble still has it, he hands it over here
    ...(has('crown_line') ? [] : [{ say: [['Bramble', 'Wait! Your rope! We fetched it from the Captain’s chart table.'], ['Brine', 'It’s EVIDENCE. Take your evidence.']] }, () => give('crown_line')]),
    ...(S.voyages?.crown?.ending === 0 ? [{ say: [['Pearl Wick','Pim’s lamp is by the wheel. First watch is mine. I can see the star on the glass from here.']] }] :
      S.voyages?.crown?.ending === 1 ? [{ say: [['Nico Reed','I sent the lamp down to Pim. Look. That tiny star on the dock is his answer.']] }] : []),
    { say: [[null, 'You step into the cage. The gate clangs shut. Air hisses, and the lift starts to rise, up and up, into the storm.']] },
    { do: () => goScene('crown_storm', { x: 200, y: 460 }) },
  ]);
}
function crownPlaceSigil(k, quiet) {
  const i = { crown_sigil1: 1, crown_sigil2: 2, crown_sigil3: 3 }[k]; if (!i) return false;
  take(k); setF('crown_sigplace' + i); sfx('click'); burst(1000, 330, ['#ffd25a', '#9fd0ff'], 12);
  const n = [1, 2, 3].filter((j) => F('crown_sigplace' + j)).length;
  if (n >= 3) { setF('crown_gate_open'); sfx('solve'); shake(5, 0.4); say([[null, 'CLUNK. CLUNK. CLUNK. The three sigils spin and lock, and the lift gate slides open!'], [null, 'Now the lift needs air pressure. The valve panel is just to the right.']]); }
  else say([[null, `The sigil spins into its socket with a satisfying clunk. ${n} of 3.`]]);
  return true;
}
// air flows from HIGH pressure to LOW: open the tanks in order from highest to lowest
const CROWN_TANKS = [{ p: 1004, c: '#62c6c9' }, { p: 1031, c: '#e8524a' }, { p: 989, c: '#9b7bff' }, { p: 1017, c: '#ffd25a' }];
function crownValvePuzzle() {
  const order = CROWN_TANKS.map((t, i) => i).sort((a, b) => CROWN_TANKS[b].p - CROWN_TANKS[a].p);
  return {
    title: 'Crown Lift pressure valves', w: 640, h: 380, solvedFlag: 'crown_pressure', already: 'The valves hiss happily. The lift has pressure.',
    hint: 'Air flows from HIGH pressure to LOW. Open the tank valves in that order to push air along to the lift.',
    init: () => ({ seq: [], err: 0 }),
    draw(c, st, t) {
      c.fillStyle = vgrad(c, 0, 380, ['#2a2c40', '#3a3e58']); c.fillRect(0, 0, 640, 380);
      c.lineWidth = 12; c.strokeStyle = '#8a6a3a'; c.beginPath(); c.moveTo(60, 300); c.lineTo(600, 300); c.stroke();
      CROWN_TANKS.forEach((tk, i) => {
        const x = 90 + i * 140, open = st.seq.includes(i);
        rr(c, x - 44, 90, 88, 170, 30); fs(c, tk.c, 3); c.fillStyle = 'rgba(255,255,255,.25)'; rr(c, x - 34, 100, 16, 140, 8); c.fill();
        circ(c, x, 150, 32); fs(c, '#fff8ea', 3);
        const a = -Math.PI * 0.8 + (tk.p - 980) / 60 * Math.PI * 0.6 + (open ? Math.sin(t * 20) * 0.04 : 0); c.lineWidth = 3; c.strokeStyle = '#e8524a'; c.beginPath(); c.moveTo(x, 150); c.lineTo(x + Math.cos(a) * 24, 150 + Math.sin(a) * 24); c.stroke();
        c.font = '800 15px Nunito, sans-serif'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText(tk.p + ' hPa', x, 210);
        circ(c, x, 290, 18); fs(c, open ? '#7dd87a' : '#c9a24a', 3); c.fillStyle = INK; c.fillText(open ? 'OPEN' : 'shut', x, 330);
        if (open) { c.font = '800 20px Sniglet, Nunito'; c.fillStyle = '#fff6e0'; c.fillText(String(st.seq.indexOf(i) + 1), x, 80); }
      });
      c.font = '800 16px Nunito, sans-serif'; c.fillStyle = '#fff6e0'; c.textAlign = 'left'; c.fillText(st.err ? 'PFFFT! Air rushed backwards. Valves reset.' : 'Click the valves to open them in order.', 30, 40);
      c.textAlign = 'right'; c.fillText('LIFT →', 620, 290);
    },
    click(x, y, st) {
      const i = CROWN_TANKS.findIndex((tk, k) => Math.abs(x - (90 + k * 140)) < 50 && y > 80 && y < 340); if (i < 0 || st.seq.includes(i)) return;
      if (order[st.seq.length] === i) { st.seq.push(i); st.err = 0; sfx('steam'); }
      else { st.seq = []; st.err = 1; sfx('wrong'); }
    },
    check: (st) => st.seq.length === 4,
    onSolve() { say([[null, 'The air whooshes from tank to tank, high to low, and slams into the lift’s chamber. The cage rises an inch and hums, ready.'], ['me', 'Wind is just air rolling downhill. Tamsin was right.']]); },
  };
}
SCENES.crown_atrium = {
  id: 'crown_atrium', island: 'crown', name: 'The Windwell Atrium', w: 2000, h: 540, ground: 'metal', floorZ: [-440, 140],
  grounds: [[0, 2000, 460]],
  exits: { left: { to: 'crown_barracks', spawn: { x: 2290, y: 460 } } },
  env3d: { sky: ['#14122a', '#2a2848'], fog: ['#20203a', 1200, 5200], sun: ['#c8d0ff', 0.9, [-0.3, 0.9, 0.4]], hemi: ['#8a90d8', '#3a3040', 1.1], bloom: [0.8, 0.65, 0.7] },
  bg: crownBg2D('in'),
  onEnter() { if (!F('crown_atrium_met')) crownLater(() => { if (scene.id === 'crown_atrium' && !F('crown_atrium_met') && !cutActive()) crownVexMeet(); }, 300); },
  update(dt) {
    const v = (this.actors || []).find((a) => a.name === 'Captain Vex');
    if (crownS.vexDrop && v) { v.y = Math.min(460, v.y + 260 * dt); if (v.y >= 460) crownS.vexDrop = 0; }
    if (crownS.vexRise && v) { v.y -= 380 * dt; if (v.y < -200) crownS.vexRise = 0; }
    if (crownS.lineYank > 0) crownS.lineYank = Math.min(1, crownS.lineYank + dt * 2) >= 1 ? 0 : crownS.lineYank + dt * 2;
  },
  actors: [
    { name: 'Captain Vex', x: 820, y: 460, look: CROWN_LOOK.vex, voice: 0.85, cond: () => F('crown_vex_here'), passive: true },
    { name: 'Lower Decks', x: 200, y: 460, w: 100, h: 170, door: 'crown_gantry', spawn: { x: 110, y: 460 }, hint: 'Lower Decks: Deep Sigil' },
    { name: 'Mast Stair', x: 1440, y: 460, w: 100, h: 170, door: 'crown_mast', spawn: { x: 200, y: 2140 }, hint: 'Mast Stair: Clock Sigil' },
    { name: 'Wind Wing', x: 1800, y: 460, w: 100, h: 170, door: 'crown_shaft', spawn: { x: 150, y: 300 }, hint: 'Wind Wing: Chart Sigil' },
    { name: 'Crown Lift', x: 1000, y: 460, w: 130, h: 200, get hint() { return F('crown_pressure') ? 'Ride: the Crown Lift' : 'Look: the Crown Lift'; }, talk: crownLiftTalk, use(id) { if (/^crown_sigil[123]$/.test(id)) return crownPlaceSigil(id); return false; } },
    { name: 'Rescue basket', x: 834, y: 460, w: 98, h: 140, cond: () => !F('crown_vex_here'), hint: 'Use the basket winches', talk: crownRigTalk,
      draw(c){ rr(c,-40,-102,80,102,8);fs(c,'#204159');for (const x of [-20,20]) {circ(c,x,-70,13);fs(c,'#ffca5e');} },
      model3d(K) {
        K.box({x:0,y:0,z:-30,w:93,h:108,d:56,r:6,col:'#245370',metal:.55});
        for(const x of [-22,22]){K.torus({x,y:-75,z:2,r:16,t:4,col:'#e9aa51',metal:.6});K.box({x,y:-71,z:4,w:30,h:6,d:5,col:'#ffdd8c'});}
        for(let j=0;j<8;j++)for(const on of [true,false]) K.sphere({x:-35+j*10,y:-34,z:2,r:4,col:on?'#52ffc8':'#e6594a',glow:1.2,when:()=>on===(F('crown_manifest')||getF('crown_basket',{}).i>j)});
      } },
    { name: 'Pressure Valves', x: 1190, y: 460, w: 90, h: 140, talk() { if (!F('crown_gate_open')) { say([[null, 'Four pressure tanks with dials. The valve wheels are chained shut until the lift gate opens.']]); return; } openPuzzle(crownValvePuzzle()); } },
    { name: 'Deck Plan', x: 560, y: 460, w: 80, h: 140, read: () => ITEMS.crown_plan.read },
    { name: 'Bramble', x: 640, y: 460, look: CROWN_LOOK.bramble, scale: 1.18, voice: 0.55, cond: crownCrewAboard, talk() {
      if (!has('crown_line') && !F('crown_reveal')) { say([['Bramble', 'Oh! We fetched this from the Captain’s chart table. Brine said it was yours.'], ['Brine', 'I said it was EVIDENCE. Of THEFT. By HER.'], () => give('crown_line'), ['Bramble', 'She keeps a frayed stub of rope knotted round her glove, you know.'], ['Bramble', 'Rubs it with her thumb when she thinks nobody’s looking.']]); return; }
      say([['Bramble', rnd(['The lift goes all the way up to the storm deck. Mind the lightning. It doesn’t mind you.', 'I’m knitting the Captain a scarf. For when she’s nice again. It might take a while.', 'Brine says I’m too gentle to be a villain. I say thank you.'])]]); } },
    { name: 'Brine', x: 720, y: 460, look: CROWN_LOOK.brine, scale: 0.86, voice: 1.5, cond: crownCrewAboard, talk() { say([['Brine', rnd(['We’re on YOUR side now. Officially. I’ve made a badge. It says “GOODIES”.', 'Twelve times! Caught TWELVE times! And they FIRED us. Like that’s OUR fault!', 'If you see Chief Ratchet, tell him I want my socks back.', 'We flew Tavia Lark off that giant OURSELVES. Did she say thanks? She resigned. By POSTCARD.'])]]); } },
    { name: 'Nico Reed', x: 1560, y: 460, look: CROWN_LOOK.sleet, voice: 0.9, cond: crownCrewAboard, talk() { say([['Nico Reed', 'Each pennant is tied to one boat. I know all eight by heart.']]); } },
    { name: 'Pearl Wick', x: 1640, y: 460, look: CROWN_LOOK.polisher, voice: 0.8, cond: crownCrewAboard, talk() { say([['Pearl Wick', 'I have two green bulbs in my pockets. All I need is a working switch.']]); } },
    // after the ending the fortress is parked in the bay: this hatch is the way back to the party
    { name: 'Open Hatch', x: 380, y: 460, w: 90, h: 170, door: 'crown_party', spawn: { x: 200, y: 460 }, cond: () => F('crown_done'), hint: 'Hatch: the Kitefish is moored outside (back to the party)' },
  ],
  pickups: [{ key: 'crown_ac1', coin: 10, x: 1000, y: 230 }],
  plats: [{ x: 940, y: 270, w: 120, s: 'brass', cond: () => false }],
  set3d(K) {
    crownHull(K, { x1: 0, x2: 2000, zb: -430, top: 0, ports: [380, 1620], portY: 160, rib: 260, wall: '#4a4c68', pipes: true });
    // the Windwell: a glowing column of air with eight coloured ribbons spiralling up
    const ww = K.group({ x: 1000, y: 460, z: -250, dynamic: true });
    const core = K.cyl({ parent: ww, x: 0, y: 0, r: 120, h: 900, seg: 28, open: true, mat: M3.basic('#6a8aff', { add: true, opacity: 0.05 }), cast: false, recv: false }); core.material.depthWrite = false;
    K.cyl({ parent: ww, x: 0, y: 0, r: 26, h: 900, seg: 16, col: '#8ab0ff', glow: 0.9, opacity: 0.3, cast: false });
    const ribbons = K.group({ parent: ww, x: 0, y: 0, dynamic: true });
    const cols = ['#7fd6ff', '#7affe0', '#e8f4ff', '#d6b8ff', '#c8a0ff', '#ffe066', '#ffb060', '#9affc8'];
    for (let i = 0; i < 8; i++) { const pts = []; for (let k = 0; k <= 24; k++) { const a = k * 0.55 + i / 8 * TAU; pts.push(K.V(Math.cos(a) * 90, -k * 36, Math.sin(a) * 90)); } const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 4, 6), M3.std(cols[i], { glow: 0.45, rough: 0.4 })); m.castShadow = false; ribbons.add(m); }
    K.anim((t) => { ribbons.rotation.y = t * 0.9; core.rotation.y = -t * 0.3; ribbons.visible = !F('crown_reveal'); });   // the Windwell is empty once the boats have gone home
    K.motes({ x1: 880, x2: 1120, y1: -200, y2: 440, z1: -340, z2: -160, n: 60, size: 9, col: '#bcd4ff', kind: 'rise' });
    K.glow({ x: 1000, y: 240, z: -200, r: 380, col: '#8aa8ff', opacity: 0.16, pulse: 1.4 });
    K.light({ x: 1000, y: 300, z: -100, col: '#a8c0ff', int: 1.4, dist: 800 });
    // the Crown Lift cage in front of the Windwell, with its three sigil sockets
    for (const k of [-1, 1]) K.box({ x: 1000 + k * 70, y: 460, w: 14, h: 300, d: 14, z: -40, ...crownBr({}) });
    K.box({ x: 1000, y: 160, w: 160, h: 20, d: 120, z: -60, ...crownBr({}) });
    for (let k = -2; k <= 2; k++) K.cyl({ x: 1000 + k * 26, y: 460, z: -10, r: 2.5, h: 280, ...crownBr({}), when: () => !F('crown_gate_open') });
    // (the sockets sit in a brass crossbar between the cage posts: they used to hang in the air in front of the bars)
    K.box({ x: 1000, y: 352, w: 154, h: 44, d: 10, z: -40, ...crownBr({ rough: 0.5 }), r: 4 });
    for (let i = 1; i <= 3; i++) { const x = 1000 + (i - 2) * 44; K.cyl({ x, y: 330, z: -33, r: 16, h: 5, seg: 24, col: CROWN3.dark, rx: Math.PI / 2 }).position.y = -330; const sg = crownEmblemPic(K, { x, y: 330, z: -29.6, r: 14, bg: ['#2f5f9a', '#2f8a5a', '#b0405a'][i - 1] }); K.when(sg, () => F('crown_sigplace' + i)); }
    K.box({ x: 1000, y: 470, w: 150, h: 12, d: 120, z: -60, col: CROWN3.dark, metal: 0.5 });
    // the pressure tanks
    CROWN_TANKS.forEach((tk, i) => { const x = 1150 + i * 30, z = -120 - (i % 2) * 40; K.cyl({ x, y: 460, z, r: 18, h: 120, col: tk.c, metal: 0.4, rough: 0.4 }); K.sphere({ x, y: 340, z, r: 18, sy: 0.6, col: tk.c, metal: 0.4 }); K.cyl({ x, y: 380, z: z + 18, r: 9, h: 3, col: '#fff8ea', rx: Math.PI / 2 }).position.y = -380; });
    // three wing doors, each with its emblem and sign
    for (const [x, label, col] of [[200, 'LOWER DECKS', '#2f5f9a'], [1440, 'MAST STAIR', '#b0405a'], [1800, 'WIND WING', '#2f8a5a']]) {
      K.box({ x, y: 460, w: 120, h: 190, d: 20, z: -90, col: CROWN3.dark, metal: 0.5, r: 8 });
      K.box({ x, y: 452, w: 100, h: 170, d: 22, z: -88, col: '#1a1a28', r: 6 });
      K.torus({ x, y: 270, z: -76, r: 64, t: 6, arc: Math.PI, ...crownBr({}) });
      K.sign({ x, y: 245, z: -70, w: 130, h: 28, text: label, col: col, ink: '#fff6e0' });
      K.glow({ x, y: 380, z: -60, r: 90, col, opacity: 0.4 });
    }
    // the crew's deck plan on its stand (the "Read: Deck Plan" spot)
    crownNotice(K, { x: 560, y: 460, w: 104, h: 70, bot: 404, col: '#d8e4f0', rim: CROWN3.brass, rimMetal: 0.6, top: 3, lines: [['DECK PLAN', 9, '#3a4a8a']], art(c, w, h) {
      c.strokeStyle = '#3a4a8a'; c.fillStyle = '#3a4a8a'; c.lineWidth = 1.2; c.lineJoin = 'round';
      c.beginPath(); c.moveTo(14, 34); c.lineTo(w - 14, 34); c.lineTo(w / 2 + 8, h - 6); c.lineTo(w / 2 - 8, h - 6); c.closePath(); c.stroke();          // the hull, upside-down rock
      c.strokeRect(22, 26, w - 44, 8); for (const x of [34, w / 2, w - 34]) { c.beginPath(); c.moveTo(x, 26); c.lineTo(x, 16); c.stroke(); c.beginPath(); c.moveTo(x - 6, 17); c.lineTo(x + 6, 21); c.moveTo(x - 6, 21); c.lineTo(x + 6, 17); c.stroke(); }   // storm deck and its three vanes
      for (const [y, a, b] of [[41, 22, w - 22], [48, 30, w - 30], [55, 38, w - 38]]) { c.beginPath(); c.moveTo(a, y); c.lineTo(b, y); c.stroke(); }
      c.beginPath(); c.moveTo(w / 2, 34); c.lineTo(w / 2, 55); c.stroke();                                                                             // the Crown Lift
      c.fillStyle = '#e8524a'; c.beginPath(); c.arc(w / 2, 44.5, 2.6, 0, 6.3); c.fill();
    } });
    // balconies and gears high on the walls
    K.box({ x: 1000, y: 120, w: 2400, h: 18, d: 120, z: -340, ...crownIr({}) }); crownRail(K, -200, 2200, 102, -290, { gap: 80, h: 36 });
    crownGear(K, { x: 520, y: 150, z: -410, r: 90, teeth: 18, spd: 0.25 }); crownGear(K, { x: 1480, y: 150, z: -410, r: 90, teeth: 18, spd: -0.25 });
    crownLamp(K, { x: 400, y: 260, z: -60, light: true, int: 1.1, dist: 520 }); crownLamp(K, { x: 1620, y: 260, z: -60, light: true, int: 1.1, dist: 520 });
    crownEmblemPic(K, { x: 1000, y: 60, z: -380, r: 90 });
    // Vex's yank: the rope flies to her hand (a short streak)
    K.box({ x: 600, y: 380, w: 260, h: 4, d: 4, z: 20, col: '#c9a46a', dynamic: true, when: () => crownS.lineYank > 0 });
    // gauntlet glow following Vex
    const gl = K.glow({ x: 0, y: 0, z: 30, r: 40, col: '#9fd0ff', opacity: 0.8, pulse: 6, when: () => F('crown_vex_here') });
    K.anim(() => { const v = (SCENES.crown_atrium.actors || []).find((a) => a.name === 'Captain Vex'); if (v) gl.position.set(v.x + 22, -(v.y - 50), 30); });
  },
};

// ============================================================
// LOWER WING 1 — the Broken Gantry (Anchor Grapple)
// ============================================================
const CROWN_HOOKS = { crown_gantry: [[650, 190, 900, 400], [1130, 170, 1360, 360], [1610, 190, 1860, 460]] };
function crownGrappleTry() {
  const hooks = CROWN_HOOKS[scene.id]; if (!hooks || crownS.zip) return false;
  let best = null, bd = 1e9;
  for (const h of hooks) { const d = Math.hypot(h[0] - P.x, h[1] - (P.y - 60)); if (P.x < h[2] - 40 && d < 460 && d < bd) { bd = d; best = h; } }
  if (!best) { toast('No hook ring in reach. Get closer to one!'); return true; }
  crownS.zip = { t: 0, x0: P.x, y0: P.y, h: best }; crownUsed('cove_grapple'); sfx('whoosh');
  return true;
}
function crownZipTick(dt) {
  const z = crownS.zip; if (!z) return;
  z.t += dt; const [hx, hy, lx, ly] = z.h;
  if (z.t < 0.35) { const k = z.t / 0.35, e = k * k * (3 - 2 * k); P.x = lerp(z.x0, hx, e); P.y = lerp(z.y0, hy + 120, e); }
  else if (z.t < 0.85) { const k = (z.t - 0.35) / 0.5, e = k * k * (3 - 2 * k); P.x = lerp(hx, lx, e); P.y = lerp(hy + 120, ly, e) - Math.sin(k * Math.PI) * 50; P.facing = Math.sign(lx - hx) || 1; }
  else { P.x = lx; P.y = ly; crownS.zip = null; sfx('land'); dust(P.x, P.y); lastEntry = { x: lx, y: ly }; }
  P.vx = 0; P.vy = 0; if (crownS.zip) P.onGround = false;
}
function crownHookRing(x, y) { return { name: 'Hook Ring', x, y: y + 70, w: 70, h: 90, hint: 'Hook Ring (Q: Anchor Grapple)', talk() { crownGateSay('cove_grapple', 'A heavy brass hook ring hangs from a chain over the gap.'); } }; }
SCENES.crown_gantry = {
  id: 'crown_gantry', island: 'crown', name: 'The Broken Gantry', w: 2200, h: 540, ground: 'metal', floorZ: [-180, 120],
  grounds: [[0, 480, 460], [1780, 2200, 460]],
  plats: [{ x: 830, y: 400, w: 150, s: 'metal' }, { x: 1290, y: 360, w: 140, s: 'metal' },
    { x: 480, y: 420, w: 350, s: 'bridge', cond: () => crownBy('cove_grapple') }, { x: 980, y: 380, w: 310, s: 'bridge', cond: () => crownBy('cove_grapple') }, { x: 1430, y: 410, w: 350, s: 'bridge', cond: () => crownBy('cove_grapple') }],
  exits: { left: { to: 'crown_atrium', spawn: { x: 300, y: 460 } }, right: { to: 'crown_dark', spawn: { x: 100, y: 460 } } },
  env3d: { sky: ['#100e22', '#24224a'], fog: ['#1e1e3a', 900, 5200], sun: ['#b8c4ff', 1.0, [-0.3, 0.9, 0.4]], hemi: ['#8a90d8', '#2a2430', 1.0] },
  bg: crownBg2D('in'),
  onEnter() { crownS.zip = null; crownLater(() => crownTip('cove_grapple', 'hook ring'), 900); },
  update(dt) { crownZipTick(dt); },
  onPower(id) { if (id === 'cove_grapple') return crownGrappleTry(); return crownScenePower(id, ['cove_grapple']); },
  actors: [
    crownHookRing(650, 190), crownHookRing(1130, 170), crownHookRing(1610, 190),
    { name: 'Danger Sign', x: 420, y: 460, w: 70, h: 120, read: { title: 'DANGER', style: 'sign', text: 'GANTRY OUT.\nUse the HOOK RINGS.\nDo NOT look down.\n(Grunt Pike, I can see you looking down.)' } },
  ],
  pickups: [{ key: 'crown_gc1', coin: 5, x: 900, y: 340 }, { key: 'crown_gc2', coin: 5, x: 1360, y: 300 }, { key: 'crown_gc3', coin: 10, x: 1130, y: 120 }],
  set3d(K) {
    // a vast interior chasm: far wall, giant chains and gears, the Windwell's glow far below
    K.box({ x: 1100, y: 1400, w: 3200, h: 1500, d: 30, z: -900, col: '#3a3c58', tex: 'metal', tile: 160, metal: 0.4 });
    for (let x = -300; x < 2600; x += 300) { K.box({ x, y: 1400, w: 40, h: 1500, d: 50, z: -880, ...crownBr({ rough: 0.45 }) }); }
    for (const [x, z] of [[300, -700], [1000, -760], [1700, -640]]) crownGear(K, { x, y: 250, z, r: 160, teeth: 22, spd: (x % 2 ? 0.2 : -0.2) });
    K.glow({ x: 1100, y: 640, z: -500, r: 800, col: '#7a9aff', opacity: 0.4, pulse: 1 }); K.glow({ x: 1100, y: 560, z: -300, r: 420, col: '#c8a0ff', opacity: 0.25, pulse: 1.7 });
    K.motes({ x1: 500, x2: 1800, y1: 300, y2: 1200, z1: -600, z2: -60, n: 90, size: 9, col: '#a8c4ff', kind: 'rise' });
    for (let i = 0; i < 4; i++) crownBreach(K, { x: 200 + i * 560, y: 120 + (i % 2) * 60, r: 70, z: -880 });
    // catwalk ends with railings; twisted broken stubs over the gap
    crownRail(K, 0, 470, 460, -60, {}); crownRail(K, 1790, 2200, 460, -60, {});
    // the danger sign at the break (the "Read: Danger Sign" spot)
    crownNotice(K, { x: 420, y: 460, z: -76, w: 100, h: 64, bot: 400, col: '#ffe9a0', top: 13, lines: [['GANTRY OUT.', 9, '#2a2838'], ['Use the HOOK RINGS.', 6.6], ['Do NOT look down.', 6.6], ['(Grunt Pike, I can see you looking down.)', 4.4, '#5a5a6a']], art(c, w, h) { c.fillStyle = '#b03a2a'; c.fillRect(0, 0, w, 12); c.fillStyle = '#fff8ea'; c.font = '800 8.5px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('DANGER', w / 2, 6.4); } });
    for (const [x, d] of [[480, 1], [1780, -1]]) for (let i = 0; i < 3; i++) { const b = K.box({ x: x + d * (14 + i * 16), y: 470 + i * 6, w: 20, h: 8, d: 100, ...crownIr({}) }); b.rotation.z = d * (0.3 + i * 0.25); }
    for (const p of [[830, 980, 400], [1290, 1430, 360]]) { crownRail(K, p[0] + 10, p[1] - 10, p[2], -40, { gap: 60 }); K.cyl({ x: (p[0] + p[1]) / 2, y: p[2] + 300, z: -20, r: 6, h: 280, ...crownIr({}) }); }
    // the hook rings on chains from the ceiling beam
    K.box({ x: 1100, y: 40, w: 2600, h: 40, d: 120, z: -40, ...crownIr({}) });
    for (const [hx, hy] of CROWN_HOOKS.crown_gantry) { for (let y = 60; y < hy - 20; y += 22) K.torus({ x: hx, y, z: 0, r: 8, t: 2.6, col: '#8a90a8', metal: 0.8, rough: 0.3, ry: (y / 22) % 2 ? Math.PI / 2 : 0 }); K.torus({ x: hx, y: hy, z: 0, r: 24, t: 6, ...crownBr({}) }); K.glow({ x: hx, y: hy, z: 10, r: 60, col: '#ffd99a', opacity: 0.5, pulse: 3 }); }
    // pipes, a few lamps, rain through the breaches
    crownPipe(K, [[-100, 110, -300], [700, 130, -320], [1400, 100, -300], [2300, 120, -320]], { r: 12 });
    crownLamp(K, { x: 240, y: 300, z: -80, light: true, int: 1.2, dist: 500 }); crownLamp(K, { x: 1990, y: 300, z: -80, light: true, int: 1.2, dist: 500 });
    crownRain(K, { x1: 0, x2: 2200, y1: 0, y2: 900, z1: -860, z2: -700, n: 200 });
    // the grapple rope (shown while zipping)
    const rope = K.cyl({ x: 0, y: 0, r: 2.2, h: 1, col: '#c9a46a', dynamic: true }); rope.visible = false;
    K.anim(() => { const z = crownS.zip; rope.visible = !!z; if (!z) return; const hx = z.h[0], hy = z.h[1], px = P.x, py = P.y - 80, dx = hx - px, dy = hy - py, len = Math.hypot(dx, dy); rope.scale.y = len; rope.position.set((hx + px) / 2, -(hy + py) / 2, 6); rope.rotation.z = Math.atan2(dx, -dy); });
  },
};

// ============================================================
// LOWER WING 2 — the Blackout Hold (Moonglow)
// ============================================================
const crownGlyphOn = () => crownS.glyphT > 0 || crownBy('moss_glow');
function crownGlyphPlat(x, y, w) { return { x, y, w, s: 'stone', cond: crownGlyphOn, glyph: true, model3d(K, p) { K.box({ x: p.w / 2, y: 16, w: p.w, h: 16, d: 90, col: '#5ad8c8', glow: 1.6, rough: 0.3, opacity: 0.85, cast: false }); K.picture({ x: p.w / 2, y: -4, z: 0, w: p.w * 0.7, h: 70, rx: -Math.PI / 2, key: 'crownGlyph', alpha: true, glow: 2, draw(c, w, h) { c.strokeStyle = '#e8fff8'; c.lineWidth = 4; c.beginPath(); c.arc(w / 2, h / 2, h * 0.3, 0, 5); c.moveTo(w * 0.2, h / 2); c.lineTo(w * 0.8, h / 2); c.stroke(); } }); } }; }
SCENES.crown_dark = {
  id: 'crown_dark', island: 'crown', name: 'The Blackout Hold', w: 2400, h: 540, ground: 'metal', floorZ: [-260, 120],
  grounds: [[0, 700, 460], [1080, 1500, 460], [1980, 2400, 460]],
  plats: [crownGlyphPlat(760, 440, 260), crownGlyphPlat(1130, 360, 120), crownGlyphPlat(1270, 260, 120), crownGlyphPlat(1550, 440, 240)],
  walls: [{ x1: 1360, x2: 1400, top: 0, cond: () => !F('crown_mites') }],
  dark: true, playerLight: 170, darkColor: 'rgba(4,4,14,.93)', lightCol: '#9fe8ff',
  lights: () => [[340, 300, 120, '#ff9a60'], [2180, 300, 120, '#ff9a60'], ...(crownGlyphOn() ? [[890, 420, 170, '#5ad8c8'], [1300, 300, 150, '#5ad8c8'], [1670, 420, 170, '#5ad8c8']] : []), ...(!F('crown_mites') ? [[1380, 380, 100, '#ff5a8a']] : []), ...(crownS.flashT > 0 ? [[P.x, P.y - 60, 600, '#c8fff4']] : [])],
  exits: { left: { to: 'crown_gantry', spawn: { x: 2100, y: 460 } }, right: { to: 'crown_brig', spawn: { x: 110, y: 460 } } },
  env3d: { sky: ['#06060e', '#0e0e1a'], fog: ['#08080e', 600, 2800], hemi: ['#3a4a6a', '#101018', 0.25] },
  bg: crownBg2D('dark'),
  onEnter() { crownS.glyphT = 0; crownLater(() => crownTip('moss_glow', 'glyph marks'), 900); if (!F('crown_dark_in')) { setF('crown_dark_in'); crownLater(() => { if (scene.id === 'crown_dark') say([[null, 'Pitch black. Somebody pulled every lamp out of this hold. You can hear the floor stop somewhere ahead... and something skittering.']]); }, 400); } },
  zones: [{ x1: 1080, x2: 1200, enter() { lastEntry = { x: 1120, y: 460 }; } }, { x1: 1980, x2: 2100, enter() { lastEntry = { x: 2020, y: 460 }; setF('crown_dark_done'); } }],
  update(dt) { if (crownS.glyphT > 0) crownS.glyphT -= dt; if (crownS.flashT > 0) crownS.flashT -= dt; },
  onPower(id) {
    if (id === 'moss_glow') {
      crownS.glyphT = 9; crownS.flashT = 0.8; crownUsed('moss_glow'); sfx('magic'); flash('#c8fff4', 0.35);
      if (!F('crown_mites') && Math.abs(P.x - 1380) < 520) { setF('crown_mites'); burst(1380, 380, ['#ff5a8a', '#ffd6e8'], 20); say([[null, 'The light washes over the swarm of static mites. EEEEEK! They scatter into the vents in a fizzing cloud.']]); }
      else if (!F('crown_glyph_seen')) { setF('crown_glyph_seen'); toast('Glowing glyph steps appear over the gaps! Quick, before they fade.'); }
      return true;
    }
    return crownScenePower(id, ['moss_glow']);
  },
  actors: [
    { name: 'Glyph Marks', x: 640, y: 460, w: 80, h: 120, talk() { crownGateSay('moss_glow', 'Faint marks are scratched into the deck edge: little moons and arrows pointing out over the dark gap.'); } },
    { name: 'Static Mites', x: 1330, y: 460, w: 80, h: 160, cond: () => !F('crown_mites'), talk() { crownGateSay('moss_glow', 'A buzzing swarm of static mites blocks the corridor. They hate bright light. Their tiny eyes glow pink.'); },
      model3d(K, a) { const g = K.group({ x: 50, y: 0, dynamic: true }); const ms = []; for (let i = 0; i < 26; i++) { const m = K.group({ parent: g, x: (M3.hsh(i) - 0.5) * 70, y: -30 - M3.hsh(i * 3) * 300, z: (M3.hsh(i * 7) - 0.5) * 120 }); K.sphere({ parent: m, x: 0, y: 0, r: 9, col: '#2a2a3a', rough: 1, ico: 1 }); for (const k of [-1, 1]) K.sphere({ parent: m, x: k * 3.5, y: -2, z: 8, r: 2.2, col: '#ff5a8a', glow: 4, cast: false }); ms.push([m, m.position.clone(), i]); } return (t) => { for (const [m, p, i] of ms) { m.position.set(p.x + Math.sin(t * 7 + i) * 8, p.y + Math.cos(t * 9 + i * 2) * 8, p.z); } }; } },
  ],
  pickups: [
    { key: 'secret_crown_dark', secret: true, x: 1320, y: 220, cond: crownGlyphOn, onGet() { say([[null, 'A tiny lantern in a jar, still glowing faintly. The label: “Pearl Wick, night watch. Spare lamp. Two greens for home.”']]); }, draw(c) { rr(c, -12, -18, 24, 32, 6); fs(c, '#a8f0e0'); circ(c, 0, -2, 7); c.fillStyle = '#fff8c0'; c.fill(); } },
    { key: 'crown_dc1', coin: 5, x: 890, y: 380 }, { key: 'crown_dc2', coin: 5, x: 1670, y: 380 }, { key: 'crown_dc3', coin: 5, x: 300, y: 400 },
  ],
  set3d(K) {
    crownHull(K, { x1: 0, x2: 2400, zb: -250, top: 40, ports: [], wall: '#2e3044', pipes: true, sconces: false });
    // open pits with nothing below: dark void and a faint draught of glitter
    for (const [a, b] of [[700, 1080], [1500, 1980]]) { K.box({ x: (a + b) / 2, y: 1200, w: b - a, h: 700, d: 360, z: -70, col: '#020206' }); K.motes({ x1: a, x2: b, y1: 460, y2: 900, z1: -150, z2: 50, n: 30, size: 5, col: '#5a7aa8', kind: 'rise' }); }
    // dead lamps, piles of cargo, chains and cobwebs of cable
    for (let i = 0; i < 9; i++) { const x = 120 + i * 270; crownLamp(K, { x, y: 120, z: -60, light: false, col: '#2a2a30', gr: 1 }); }
    for (let i = 0; i < 6; i++) crownCrate(K, { x: 200 + i * 380 + M3.hsh(i) * 60, y: 460, z: -190, w: 90 });
    for (const x of [340, 2180]) { K.box({ x, y: 460, w: 40, h: 140, d: 40, z: -100, col: CROWN3.dark }); K.sphere({ x, y: 310, z: -100, r: 12, col: '#ff9a60', glow: 3, cast: false }); K.glow({ x, y: 310, z: -90, r: 80, col: '#ff9a60', opacity: 0.6, pulse: 3 }); }
    // moon glyphs painted on the deck edge (they glow once revealed)
    for (const x of [640, 1460, 1110]) K.picture({ x, y: 458, z: 60, w: 70, h: 40, rx: -Math.PI / 2, key: 'crownGlyphMark', alpha: true, glow: 0.6, draw(c, w, h) { c.strokeStyle = '#5ad8c8'; c.lineWidth = 3; c.beginPath(); c.arc(w * 0.3, h / 2, h * 0.3, -1.2, 1.2, true); c.stroke(); c.beginPath(); c.moveTo(w * 0.5, h / 2); c.lineTo(w * 0.9, h / 2); c.lineTo(w * 0.75, h * 0.25); c.stroke(); } });
    // the secret alcove on the high glyph ledge
    K.box({ x: 1320, y: 250, w: 120, h: 10, d: 80, z: -200, col: '#3a3c58' });
    // vent where the mites lurk
    K.box({ x: 1380, y: 300, w: 80, h: 60, d: 20, z: -230, col: '#1a1a24' }); for (let i = 0; i < 4; i++) K.box({ x: 1380, y: 250 + i * 14, w: 76, h: 4, d: 24, z: -226, ...crownIr({}) });
    K.motes({ x1: 0, x2: 2400, y1: 60, y2: 440, z1: -200, z2: 60, n: 70, size: 4, col: '#4a6a9a', kind: 'float' });
  },
};

// ============================================================
// LOWER WING 3 — the Brig (Ghost Step): Bramble & Brine, and the Deep Sigil
// ============================================================
const CROWN_SYMS = ['anchor', 'moon', 'snow', 'comet', 'ghost', 'bolt', 'column', 'hourglass'];
const CROWN_CODE = ['moon', 'anchor', 'snow', 'hourglass'];
function crownSym2D(c, k, x, y, s, col = '#fff6e0') {
  c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 3.2;
  if (k === 'anchor') { c.beginPath(); c.moveTo(0, -14); c.lineTo(0, 14); c.moveTo(-8, -8); c.lineTo(8, -8); c.moveTo(-12, 4); c.quadraticCurveTo(-10, 16, 0, 14); c.quadraticCurveTo(10, 16, 12, 4); c.stroke(); circ(c, 0, -17, 3.5); c.stroke(); }
  else if (k === 'moon') { c.beginPath(); c.arc(0, 0, 13, 0.6, 5.7); c.arc(5, 0, 10, 5.0, 1.3, true); c.closePath(); c.fill(); }
  else if (k === 'snow') { for (let i = 0; i < 3; i++) { c.save(); c.rotate(i * Math.PI / 3); c.beginPath(); c.moveTo(0, -15); c.lineTo(0, 15); c.moveTo(-5, -10); c.lineTo(0, -6); c.lineTo(5, -10); c.moveTo(-5, 10); c.lineTo(0, 6); c.lineTo(5, 10); c.stroke(); c.restore(); } }
  else if (k === 'comet') { circ(c, 6, -6, 6); c.fill(); c.beginPath(); c.moveTo(2, -2); c.lineTo(-14, 14); c.moveTo(6, 2); c.lineTo(-8, 16); c.moveTo(-2, -6); c.lineTo(-16, 6); c.stroke(); }
  else if (k === 'ghost') { c.beginPath(); c.arc(0, -4, 11, Math.PI, 0); c.lineTo(11, 14); c.lineTo(5, 9); c.lineTo(0, 14); c.lineTo(-5, 9); c.lineTo(-11, 14); c.closePath(); c.fill(); c.fillStyle = '#2a2838'; circ(c, -4, -4, 2.5); c.fill(); circ(c, 4, -4, 2.5); c.fill(); }
  else if (k === 'bolt') { c.beginPath(); c.moveTo(4, -16); c.lineTo(-8, 2); c.lineTo(0, 2); c.lineTo(-4, 16); c.lineTo(8, -2); c.lineTo(0, -2); c.closePath(); c.fill(); }
  else if (k === 'column') { c.fillRect(-10, -15, 20, 4); c.fillRect(-10, 11, 20, 4); c.fillRect(-6, -11, 4, 22); c.fillRect(2, -11, 4, 22); }
  else if (k === 'hourglass') { c.beginPath(); c.moveTo(-10, -15); c.lineTo(10, -15); c.lineTo(0, 0); c.lineTo(10, 15); c.lineTo(-10, 15); c.lineTo(0, 0); c.closePath(); c.stroke(); c.beginPath(); c.moveTo(-5, 12); c.lineTo(5, 12); c.lineTo(0, 5); c.closePath(); c.fill(); }
  c.restore();
}
function crownLockerPuzzle() {
  return {
    title: 'Evidence Locker', w: 640, h: 380, solvedFlag: 'crown_locker_open', already: 'The locker is open and empty. Well, except for some biscuit crumbs.',
    hint: 'Click four symbols in order. Clear starts over.',
    init: () => ({ code: [], bad: 0 }),
    draw(c, st, t) {
      c.fillStyle = vgrad(c, 0, 380, ['#3a3e58', '#2a2c40']); c.fillRect(0, 0, 640, 380);
      rr(c, 120, 30, 400, 80, 14); fs(c, '#1a1a28', 3);
      for (let i = 0; i < 4; i++) { rr(c, 140 + i * 95, 42, 76, 56, 10); fs(c, st.bad > 0 ? '#5a2a3a' : '#2a2c40', 2); if (st.code[i]) crownSym2D(c, st.code[i], 178 + i * 95, 70, 1.3, '#ffd25a'); }
      CROWN_SYMS.forEach((k, i) => { const x = 60 + (i % 4) * 140, y = 150 + Math.floor(i / 4) * 90; rr(c, x, y, 110, 74, 12); fs(c, '#c9a24a', 3); crownSym2D(c, k, x + 55, y + 37, 1.4, '#2a2838'); });
      pzButton(c, 250, 330, 140, 40, 'Clear');
      if (st.bad > 0) st.bad -= 1 / 60;
    },
    click(x, y, st) {
      if (inRect(x, y, 250, 330, 140, 40)) { st.code = []; sfx('click'); return; }
      const i = CROWN_SYMS.findIndex((k, j) => inRect(x, y, 60 + (j % 4) * 140, 150 + Math.floor(j / 4) * 90, 110, 74)); if (i < 0 || st.code.length >= 4) return;
      st.code.push(CROWN_SYMS[i]); sfx('tick');
      if (st.code.length === 4 && st.code.join() !== CROWN_CODE.join()) { st.bad = 1; sfx('wrong'); setTimeout(() => { st.code = []; }, 500); }
    },
    check: (st) => st.code.join() === CROWN_CODE.join(),
    onSolve() { give('crown_sigil1'); say([[null, 'CLICK. Inside: Bramble’s knitting, Brine’s confiscated biscuits... and a brass Gale Sigil with a deep blue stone.'], ['Brine', 'OUR BISCUITS!'], ['Bramble', 'Our biscuits!', { mood: 'happy' }], ['Brine', 'The sigil’s yours, hero. We’re going to sneak to the Captain’s cabin and get your rope back. Meet you at the lift!']]); },
  };
}
SCENES.crown_brig = {
  id: 'crown_brig', island: 'crown', name: 'The Brig', w: 2000, h: 540, ground: 'metal', floorZ: [-300, 140],
  grounds: [[0, 2000, 460]],
  walls: [{ x1: 800, x2: 820, top: -200, ghost: true, cond: () => !F('crown_brig_open') }, { x1: 1700, x2: 1720, top: -200 }],
  exits: { left: { to: 'crown_dark', spawn: { x: 2300, y: 460 } } },
  env3d: { sky: ['#14121e', '#24222e'], fog: ['#1e1a28', 900, 4200], sun: ['#c8b8ff', 0.6, [-0.3, 0.9, 0.4]], hemi: ['#8a8ab8', '#2a2430', 0.95] },
  bg: crownBg2D('in'),
  onEnter() { crownLater(() => crownTip('hollow_ghost', 'cell bars'), 900); if (!F('crown_brig_in')) { setF('crown_brig_in'); crownLater(() => { if (scene.id === 'crown_brig') say([['Brine', 'OI! YOU! Are you a GUARD? You don’t LOOK like a guard. You look like a HERO. Ugh.'], ['Bramble', 'Hello! Don’t mind Brine. He’s like this before breakfast. And after.', { mood: 'happy' }], ['Brine', 'The keys are hanging INSIDE our cell. On a HOOK. Where we can SEE them. Every DAY.'], ['Bramble', 'The Captain has a funny sense of humour.']]); }, 500); } },
  update(dt) { crownExpectTick(dt); },
  onPower(id) { return crownScenePower(id, ['hollow_ghost']); },
  actors: [
    { name: 'Service Lift', x: 90, y: 460, w: 90, h: 170, door: 'crown_atrium', spawn: { x: 300, y: 460 }, hint: 'Service Lift: back to the atrium' },
    { name: 'Evidence Locker', x: 380, y: 460, w: 90, h: 150, talk() { if (F('crown_locker_open')) { say([[null, 'The locker is open. Just crumbs.']]); return; } if (!F('crown_bb_free')) { say([[null, 'A steel locker with a four-symbol lock. The label: “CONFISCATED: B&B. Knitting, biscuits, one (1) Gale Sigil.”'], ['Brine', 'Only WE know that code! Get us out first!']]); return; } openPuzzle(crownLockerPuzzle()); } },
    { name: 'Cell Bars', x: 790, y: 460, w: 60, h: 200, cond: () => !F('crown_brig_open'), talk() { if (has('crown_keyring')) { this.use('crown_keyring'); return; } crownGateSay('hollow_ghost', 'Thick iron bars. The cell keys hang on a hook on the OTHER side, mocking you.'); }, use(id) { if (id !== 'crown_keyring') return false; crownBrigOpen(); return true; } },
    { name: 'Bramble', x: 1000, y: 460, look: CROWN_LOOK.bramble, scale: 1.18, voice: 0.55, cond: () => !F('crown_escaped'), talk() {
      if (!F('crown_bb_free')) { say([['Bramble', 'We were fired for getting caught twelve times. I thought it was eleven.'], ['Brine', 'TWELVE! Count PROPERLY!'], ['Bramble', 'Would you like a cup of brig tea? It’s mostly water. And a bit of tea.'], { choices: [['Have a cup', [() => badge('crown_tea'), ['Bramble', 'Lovely. Mind, it’s hot. Ish.', { mood: 'happy' }], [null, 'You sip the brig tea through the bars. It is, as promised, mostly water.']]], ['Maybe later', []]] }]); return; }
      if (F('crown_locker_open')) { say([['Bramble', 'Off to the Captain’s cabin for your rope! Quietly! Brine, QUIETLY.']]); return; }
      say([['Bramble', 'The locker code? I knitted it into my scarf so I wouldn’t forget!', { mood: 'happy' }], ['Brine', 'He knits BACKWARDS. Everything he knits is backwards. His socks have the heel on TOP.'], ['Bramble', 'Here, have a look. Just read it from the other end.'], () => openNote({ title: 'Bramble’s scarf', style: 'paper', text: 'A long, lumpy, lovingly knitted scarf. Four symbols are knitted into it, in this order from the tassel end:', w: 440, h: 120, draw(c, w, h) { c.fillStyle = '#b0405a'; rr(c, 10, 30, w - 20, 60, 10); c.fill(); for (let i = 0; i < 6; i++) { c.fillStyle = '#ffd25a'; c.fillRect(14, 36 + i * 9, 6, 4); c.fillRect(w - 20, 36 + i * 9, 6, 4); } ['hourglass', 'snow', 'anchor', 'moon'].forEach((k, i) => crownSym2D(c, k, 80 + i * 95, 60, 1.2, '#fff6e0')); c.fillStyle = '#e8d8c0'; c.font = '700 11px Nunito'; c.fillText('tassel end →', 20, 110); } })]); } },
    { name: 'Brine', x: 1090, y: 460, look: CROWN_LOOK.brine, scale: 0.86, voice: 1.5, cond: () => !F('crown_escaped'), talk() {
      if (!F('crown_bb_free')) { say([['Brine', 'Get us OUT of here and we’ll open the evidence locker for you. The Captain’s Deep Sigil is in there!'], ['Brine', 'We know the code. Well. BRAMBLE knows the code. In a manner of speaking. UGH.']]); return; }
      say([['Brine', 'Bramble knitted the code into his scarf. BACKWARDS. Ask him. I can’t look at it. It makes my eyes go funny.']]); } },
    // The watch keepers refused to hoist an occupied boat.
    { name: 'Nico Reed', x: 1320, y: 460, look: CROWN_LOOK.sleet, voice: 0.9, cond: () => !F('crown_escaped'), talk() { say([['Nico Reed', F('crown_bb_free') ? 'I’ll count the boats down. Go!' : 'I rang the bell for passengers still aboard. The engineer stuffed a sock in it.']]); } },
    { name: 'Pearl Wick', x: 1450, y: 460, look: CROWN_LOOK.polisher, voice: 0.8, cond: () => !F('crown_escaped'), talk() { say([['Pearl Wick', F('crown_bb_free') ? 'Two green lamps. Leave it to me.' : 'Red brings the boats under the hooks. Two greens send them back. I reached for green and they put me in here.']]); } },
    { name: 'Cell Door Lever', x: 1600, y: 460, w: 70, h: 130, talk() { if (F('crown_brig_open')) { say([[null, 'The cell door is wide open.']]); return; } if (!has('crown_keyring')) { say([[null, 'A big lever, padlocked. The padlock needs the brig keys.']]); return; } this.use('crown_keyring'); }, use(id) { if (id !== 'crown_keyring') return false; crownBrigOpen(); return true; } },
  ],
  pickups: [
    { key: 'crown_keyring_pick', item: 'crown_keyring', x: 1520, y: 370, cond: () => !F('crown_brig_open') },
    { key: 'crown_keyring_by', item: 'crown_keyring', x: 700, y: 400, cond: () => crownBy('hollow_ghost') && !F('crown_brig_open'), onGet() { say([['Bramble', 'I’ll toss you the keys! Catch! ...Oops, too far. Got them? Good.']]); } },
    { key: 'crown_rc1', coin: 5, x: 560, y: 400 }, { key: 'crown_rc2', coin: 10, x: 1240, y: 400 },
  ],
  set3d(K) {
    crownHull(K, { x1: 0, x2: 2000, zb: -300, top: 30, ports: [520], portY: 200, wall: '#3e4054' });
    // cell bars across the cell block front (ghost-able) and the cell's back bars
    const bars = K.group({ x: 0, y: 0, when: () => !F('crown_brig_open') });
    for (let z = -260; z <= 100; z += 40) K.cyl({ parent: bars, x: 810, y: 460, z, r: 4, h: 430, col: '#5a5a6a', metal: 0.7, rough: 0.35 });
    for (const y of [60, 250, 440]) K.box({ parent: bars, x: 810, y, w: 14, h: 10, d: 380, z: -80, col: '#4a4a5a', metal: 0.6 });
    K.box({ x: 810, y: 460, w: 20, h: 10, d: 380, z: -80, col: '#4a4a5a', metal: 0.6, when: () => F('crown_brig_open') });
    const open = K.group({ x: 820, y: 0, z: 120, ry: -1.2, when: () => F('crown_brig_open') }); for (let x = 0; x <= 120; x += 30) K.cyl({ parent: open, x, y: 460, r: 4, h: 430, col: '#5a5a6a', metal: 0.7 });
    for (let z = -260; z <= 100; z += 40) K.cyl({ x: 1710, y: 460, z, r: 4, h: 430, col: '#5a5a6a', metal: 0.7, rough: 0.35 });
    // the cells: bunks, a bucket, a tiny tea set, Bramble's knitting basket
    for (const x of [1050, 1400]) { K.box({ x, y: 400, w: 200, h: 16, d: 90, z: -230, col: '#5a4a3a', tex: 'planks' }); K.box({ x, y: 384, w: 190, h: 12, d: 80, z: -230, col: '#7a6a8a', r: 4 }); for (const k of [-1, 1]) K.box({ x: x + k * 90, y: 460, w: 10, h: 60, d: 10, z: -230, col: '#3a3a44' }); }
    K.box({ x: 1200, y: 460, w: 70, h: 30, d: 50, z: -120, col: '#6a4a30', tex: 'planks' }); K.cyl({ x: 1190, y: 430, z: -120, r: 10, h: 18, col: '#efe0bc' }); K.cyl({ x: 1215, y: 430, z: -110, r: 6, h: 8, col: '#efe0bc' });
    K.cyl({ x: 940, y: 460, z: -150, r: 26, rb: 20, h: 30, col: '#a8784a', tex: 'planks' }); K.sphere({ x: 940, y: 420, z: -150, r: 14, col: '#b0405a' }); K.sphere({ x: 955, y: 425, z: -140, r: 10, col: '#ffd25a' });
    // the key hook inside (keys show as a pickup), lever, evidence locker, guard desk
    K.box({ x: 1520, y: 330, w: 10, h: 30, d: 10, z: -40, ...crownBr({}) });
    K.box({ x: 1600, y: 460, w: 50, h: 70, d: 40, z: -60, col: CROWN3.dark, metal: 0.5 }); const lv = K.group({ x: 1600, y: 390, z: -40, rz: 0.5, dynamic: true }); K.box({ parent: lv, x: 0, y: 0, w: 8, h: 60, d: 8, col: '#c0c8d8', metal: 0.8 }); K.sphere({ parent: lv, x: 0, y: -62, r: 10, col: '#e8524a' });
    K.anim(() => { lv.rotation.z = F('crown_brig_open') ? -0.6 : 0.5; });
    K.box({ x: 380, y: 460, w: 90, h: 160, d: 60, z: -150, col: '#5a6274', metal: 0.5, r: 4 }); K.box({ x: 380, y: 380, w: 4, h: 140, d: 62, z: -150, col: '#2a2c3e' }); K.cyl({ x: 400, y: 380, z: -118, r: 14, h: 6, col: CROWN3.brass, metal: 0.8, rx: Math.PI / 2 }).position.y = -380;
    K.sign({ x: 380, y: 280, z: -118, w: 110, h: 22, text: 'EVIDENCE', col: '#e9d6a8' });
    K.box({ x: 600, y: 460, w: 140, h: 70, d: 70, z: -140, col: '#6a4a30', tex: 'planks' }); K.box({ x: 600, y: 390, w: 150, h: 8, d: 80, z: -140, col: '#8a6a4a', tex: 'planks' }); K.cyl({ x: 570, y: 382, z: -140, r: 8, h: 12, col: '#efe0bc' });
    K.box({ x: 90, y: 460, w: 110, h: 180, d: 20, z: -80, col: CROWN3.dark, metal: 0.5, r: 6 }); for (let i = 0; i < 6; i++) K.box({ x: 90, y: 440 - i * 28, w: 100, h: 4, d: 22, z: -70, ...crownBr({}) });
    crownLamp(K, { x: 600, y: 140, z: -60, hang: 60, light: true, int: 1.2, dist: 520 }); crownLamp(K, { x: 1250, y: 140, z: -60, hang: 60, light: true, int: 1.1, dist: 520, flicker: true });
    K.motes({ x1: 0, x2: 2000, y1: 80, y2: 440, z1: -260, z2: 60, n: 50, size: 4, col: '#d8d0ff', kind: 'float' });
    crownEmblemPic(K, { x: 1250, y: 110, z: -270, r: 46 });
  },
};
function crownBrigOpen() {
  if (F('crown_brig_open')) return;
  take('crown_keyring'); setF('crown_brig_open'); setF('crown_bb_free'); sfx('door'); shake(4, 0.3);
  cutscene([
    { say: [[null, 'CLANK! The great cell door swings wide open.']] },
    { say: [['Brine', 'FREEDOM! Sweet, stinky, sky-fortress FREEDOM!', { mood: 'happy' }], ['Bramble', 'Thank you, hero. I’ll knit you something. Something warm. Something BIG.', { mood: 'happy' }],
      ['Nico Reed', 'Pearl! Take the green bulbs. I’ll get everyone off the lower deck.'],
      ['Brine', 'Right. The evidence locker. Bramble knows the code. In a manner of speaking. Ask him.'],
      ['Bramble', 'Oh, and hero? The Captain didn’t lock us up for being bad villains. She locked us up because we asked about the creaking.', { mood: 'sad' }],
      ['Brine', 'The whole fortress CREAKS. Chief Ratchet says it’s FINE. Chief Ratchet says everything is fine. Chief Ratchet is a LIAR.']] },
    { photo: 'Jailbreak! Bramble & Brine are free' },
  ]);
}

// ============================================================
// WIND WING 1 — the Wind Shaft (Gust Glide)
// ============================================================
const CROWN_SHAFT_UP = [[760, 960, 1300, 1720]];
const crownGliding = () => P.mods && P.mods.glide > 0 && (keys.Space || keys.ArrowUp || keys.KeyW || (typeof pointerHeld !== 'undefined' && pointerHeld));
SCENES.crown_shaft = {
  id: 'crown_shaft', island: 'crown', name: 'The Wind Shaft', w: 1600, h: 2400, ground: 'metal', floorZ: [-200, 120],
  grounds: [[1000, 1600, 2240]],
  plats: [{ x: 0, y: 300, w: 420, s: 'metal' }, { x: 1100, y: 820, w: 350, s: 'metal' }, { x: 150, y: 1380, w: 370, s: 'metal' }, { x: 1150, y: 1500, w: 200, s: 'metal' }],
  ladders: [{ x: 170, top: 300, bot: 1380, style: 'metal' }],
  exits: { left: { to: 'crown_atrium', spawn: { x: 1700, y: 460 } }, right: { to: 'crown_vents', spawn: { x: 110, y: 460 } } },
  env3d: { sky: ['#0e0e24', '#26285a'], fog: ['#1e2040', 1400, 6400], sun: ['#b8d0ff', 1.3, [-0.3, 0.9, 0.4]], hemi: ['#9ab0f0', '#3a3440', 1.35] },
  bg: crownBg2D('in'),
  onEnter() { crownLater(() => crownTip('frost_glide', 'shaft rim'), 900); if (!F('crown_shaft_in')) { setF('crown_shaft_in'); crownLater(() => { if (scene.id === 'crown_shaft') say([[null, 'A wind shaft drops away into the dark. At the very bottom, an enormous fan churns. The ledges below are much too far to jump to.']]); }, 400); } },
  update(dt) {
    if (P.onGround && P.plat && !P.plat.ground && P.y > 600) lastEntry = { x: P.x, y: P.y };
    if (P.onGround && P.y > 2200) { lastEntry = { x: 1200, y: 2240 }; setF('crown_shaft_done'); }
    for (const [a, b, t, bt] of CROWN_SHAFT_UP) if (P.x > a && P.x < b && P.y > t && P.y < bt && crownGliding()) { P.vy = Math.max(P.vy - 2700 * dt, -300); crownUsed('frost_glide'); }
    if (P.mods && P.mods.glide && !P.onGround && P.vy > 0 && crownGliding()) crownUsed('frost_glide');
  },
  onPower(id) { return crownScenePower(id, ['frost_glide']); },
  actors: [
    { name: 'Shaft Rim', x: 380, y: 300, w: 80, h: 130, talk() { crownGateSay('frost_glide', 'The ledge ends in a long, long drop. Far below and far to the right, a landing ledge glints. Hot air whistles up past you.'); } },
    { name: 'Service Ladder', x: 300, y: 300, w: 70, h: 140, cond: () => crownBy('frost_glide'), door: 'crown_vents', spawn: { x: 110, y: 460 }, hint: 'Bramble’s rope ladder (to the vents)' },
  ],
  pickups: [
    { key: 'secret_crown_shaft', secret: true, x: 1290, y: 1450, onGet() { say([[null, 'A tiny paper glider wedged in a vent. Somebody wrote on the wing: “If you’re reading this, you can fly. — F.Q.”']]); }, draw(c) { c.beginPath(); c.moveTo(-18, 6); c.lineTo(18, -4); c.lineTo(-6, 12); c.closePath(); fs(c, '#fff6e0'); } },
    { key: 'crown_sc1', coin: 5, x: 760, y: 600 }, { key: 'crown_sc2', coin: 5, x: 800, y: 1100 }, { key: 'crown_sc3', coin: 10, x: 860, y: 1350 }, { key: 'crown_sc4', coin: 5, x: 1300, y: 2000 },
  ],
  set3d(K) {
    // a tall cylindrical shaft: curved ribbed walls, pipes, lamps; the giant fan at the bottom
    K.box({ x: 800, y: 2600, w: 2600, h: 2900, d: 30, z: -560, col: '#50567a', tex: 'metal', tile: 160, metal: 0.4 });
    for (let x = -200; x < 1900; x += 220) K.box({ x, y: 2600, w: 30, h: 2900, d: 40, z: -540, ...crownBr({ rough: 0.45 }) });
    for (let y = 200; y < 2400; y += 300) {
      K.box({ x: 800, y: y + 12, w: 2600, h: 24, d: 40, z: -520, ...crownBr({ metal: 0.3, rough: 0.85 }) });   // brushed: polished, each beam mirrored the key light as a white streak fixed on screen
      for (let x = -100; x < 1800; x += 600) { const lx = x + (y % 600 ? 300 : 0); K.sphere({ x: lx, y: y - 30, z: -505, r: 8, col: '#9fc4ff', glow: 2.2, cast: false }); K.glow({ x: lx, y: y - 30, z: -490, r: 55, col: '#9fc4ff', opacity: 0.3 }); }
    }
    for (const x of [-60, 1660]) K.box({ x, y: 2600, w: 120, h: 2900, d: 700, z: -200, col: '#4a4e6a', tex: 'metal', tile: 140, metal: 0.4 });
    K.glow({ x: 500, y: 2300, z: -100, r: 700, col: '#7aa0ff', opacity: 0.35, pulse: 2 });
    for (const [y, z] of [[600, -500], [1200, -520], [1800, -500]]) crownPipe(K, [[-200, y, z], [800, y + 60, z - 20], [1800, y, z]], { r: 14 });
    for (const [x, y] of [[1270, 760], [330, 1320], [1300, 2160], [560, 240]]) crownLamp(K, { x, y, z: -120, light: true, int: 1.2, dist: 560 });
    // ledges: brackets underneath
    for (const [x1, x2, y] of [[1100, 1450, 820], [150, 520, 1380], [1150, 1350, 1500]]) { crownRail(K, x1 + 10, x2 - 10, y, -50, { gap: 60 }); for (const x of [x1 + 30, x2 - 30]) { const b = K.box({ x, y: y + 80, w: 14, h: 80, d: 14, z: -40, ...crownIr({}) }); b.rotation.z = (x < (x1 + x2) / 2 ? 0.5 : -0.5); } }
    crownRail(K, 0, 410, 300, -50, {}); crownRail(K, 1010, 1600, 2240, -50, {}); K.box({ x: 210, y: 380, w: 440, h: 80, d: 300, z: -60, ...crownIr({}) });
    // the fan in the pit
    const fan = K.group({ x: 500, y: 2330, z: -60, dynamic: true });
    for (let i = 0; i < 5; i++) { const b = K.box({ parent: fan, x: 0, y: 0, w: 360, h: 10, d: 70, col: '#6a7088', metal: 0.6, rough: 0.35 }); b.rotation.y = i / 5 * Math.PI; b.rotation.x = 0.4; }
    K.cyl({ parent: fan, x: 0, y: 10, r: 40, h: 30, ...crownBr({}) });
    crownBake(K, fan);
    K.anim((t, dt) => { fan.rotation.y += dt * 9; });
    K.box({ x: 500, y: 2400, w: 1000, h: 60, d: 300, z: -60, col: '#1a1a24' });
    K.motes({ x1: 100, x2: 950, y1: 1600, y2: 2360, z1: -200, z2: 60, n: 70, size: 8, col: '#a8c8ff', kind: 'rise' });
    // the updraft column (lifts gliders)
    for (const [a, b, t, bt] of CROWN_SHAFT_UP) { crownShimmer(K, a, b, t, bt, -30, '#ffb070'); K.motes({ x1: a, x2: b, y1: t, y2: bt, z1: -40, z2: 20, n: 30, size: 8, col: '#ffb070', kind: 'rise' }); }
    K.motes({ x1: 0, x2: 1600, y1: 0, y2: 2400, z1: -400, z2: 80, n: 120, size: 4, col: '#c8d8ff', kind: 'float' });
    crownEmblemPic(K, { x: 800, y: 420, z: -530, r: 80 });
  },
};

// ============================================================
// WIND WING 2 — the Vent Run (Comet Dash) and Fennick Quill's Chart Room
// ============================================================
function crownFennickMeet() {
  cutscene([
    { cam: 1300, t: 0.8 },
    { say: [['Fennick Quill', 'Well, well, well! If it isn’t my favourite customer! Here be: a hero!', { mood: 'happy' }],
      ['me', 'Fennick Quill. So this is where you flew off to.'],
      ['Fennick Quill', 'Left the harbor in rather a hurry, didn’t I? Spy, mapmaker and excellent speller. Still at your service.', { mood: 'smug' }],
      ['Fennick Quill', 'Every chart I sold down there had a little swirl in the corner. Nobody ever looks at the corner.'],
      ['Fennick Quill', 'These vents collapse the second you step on them. I’ve charted every one. Without a running start like a comet, you’ll never... oh.'],
      ['Fennick Quill', 'You have a dash, don’t you. You have a DASH. Nobody told me about a DASH.', { mood: 'wow' }]] },
    { walk: 'Fennick Quill', to: 2380, speed: 260 },
    { cam: null },
  ], () => setF('crown_fennick_seen'));
}
function crownFennickFall() {
  cutscene([
    { cam: 2350, t: 0.7 },
    { say: [['Fennick Quill', 'No no no! Stay back! I’ll... I’ll escape by EMERGENCY CHART TUBE!', { mood: 'wow' }]] },
    { walk: 'Fennick Quill', to: 2520, speed: 200 },
    { sfx: 'lever', shake: [6, 0.5] },
    { say: [[null, 'Fennick yanks a lever. The giant pneumatic tube beside him goes FWOOOMP... and sucks him straight in, feet first.']] },
    { do: () => { crownS.fenFly = 0.01; }, sfx: 'whoosh' },
    { wait: 1.3 },
    { do: () => { setF('crown_fennick_down'); burst(2560, 300, ['#efe0bc', '#62c6c9', '#e8524a'], 20); }, sfx: 'thud', shake: [8, 0.4] },
    { say: [[null, 'The tube spits him out across the room, straight into the big chart rack. A huge map unrolls... and rolls up again, with Fennick inside it.'],
      ['Rolled-up Chart', 'Mmmf! Here be: embarrassment! Mmmf!'],
      [null, 'Something clatters to the floor: a brass Gale Sigil with a green compass-stone.']] },
    () => give('crown_sigil2'),
    { photo: 'Here be: Fennick Quill (rolled up)' },
    { cam: null },
  ]);
}
SCENES.crown_vents = {
  id: 'crown_vents', island: 'crown', name: 'The Vent Run', w: 2800, h: 540, ground: 'metal', floorZ: [-300, 140],
  grounds: [[0, 440, 460], [1000, 1360, 460], [2000, 2800, 460]],
  plats: [{ x: 440, y: 460, w: 80, s: 'metal', crumble: 0.35 }, { x: 520, y: 460, w: 80, s: 'metal', crumble: 0.35 }, { x: 1360, y: 460, w: 70, s: 'metal', crumble: 0.3 }, { x: 1430, y: 460, w: 70, s: 'metal', crumble: 0.3 },
    { x: 600, y: 440, w: 400, s: 'bridge', cond: () => crownBy('comet_dash') }, { x: 1500, y: 440, w: 500, s: 'bridge', cond: () => crownBy('comet_dash') }],
  exits: { left: { to: 'crown_shaft', spawn: { x: 1500, y: 2240 } } },
  env3d: { sky: ['#14122a', '#2a2848'], fog: ['#1e1e3a', 900, 4800], sun: ['#ffe0b0', 0.8, [-0.3, 0.9, 0.4]], hemi: ['#9aa0d8', '#2a2430', 1.0] },
  bg: crownBg2D('in'),
  onEnter() { crownS.fenFly = 0; crownLater(() => crownTip('comet_dash', 'vent warning'), 900); if (!F('crown_fennick_seen')) crownLater(() => { if (scene.id === 'crown_vents' && !F('crown_fennick_seen') && !cutActive()) crownFennickMeet(); }, 500); },
  zones: [{ x1: 1000, x2: 1100, enter() { lastEntry = { x: 1040, y: 460 }; } }, { x1: 2000, x2: 2200, cond: () => !F('crown_fennick_down'), enter() { lastEntry = { x: 2060, y: 460 }; crownFennickFall(); } }],
  update(dt) { crownExpectTick(dt); if (crownS.fenFly > 0) crownS.fenFly += dt; },
  onPower(id) { return crownScenePower(id, ['comet_dash']); },
  actors: [
    { name: 'Vent Warning', x: 360, y: 460, w: 70, h: 130, talk() { crownGateSay('comet_dash', 'A sign: “VENT GRATES COLLAPSE UNDER LOAD. DO NOT WALK. DO NOT RUN. DO NOT EVEN THINK ABOUT IT.” The gap is huge.'); } },
    { name: 'Fennick Quill', x: 1250, y: 460, look: CROWN_LOOK.fennickGale, voice: 1.1, cond: () => !F('crown_fennick_down') && !crownS.fenFly, talk() { say([['Fennick Quill', rnd(['Here be: dragons! No, wait. Here be: you. Worse.', 'I sold that harbor maps for a whole month! They were all accurate! Mostly! Except the corners!', 'Stay over there, please. I’ve drawn a line. It’s on the map.'])]]); } },
    { name: 'Rolled-up Chart', x: 2560, y: 460, w: 80, h: 150, cond: () => F('crown_fennick_down') && !F('crown_escaped'), talk() { say([['Rolled-up Chart', rnd(['Mmmf! Unroll me! Mmmf!', 'Here be: a very tight squeeze!', 'Mmf. I suppose I deserved this. Mmmf. Nobody tell the Captain.'])], ...(F('crown_boss_won') ? [] : [['Rolled-up Chart', 'Mmf! If you’re going up to see the Captain... she won’t listen. She never listens. Mmf. Unless you show her something she can’t argue with.']])]); },
      model3d(K, a) { const g = K.group({ x: 0, y: 0 }); const r = K.cyl({ parent: g, x: 0, y: -40, r: 30, h: 150, col: '#efe0bc', rough: 0.9 }); r.rotation.z = Math.PI / 2; r.position.y = 40; K.torus({ parent: g, x: -40, y: -40, r: 31, t: 3, col: '#e8524a', ry: Math.PI / 2 }); for (const k of [-1, 1]) K.box({ parent: g, x: 80, y: -30 + k * 10, w: 20, h: 10, d: 12, col: '#3a2a20' }); K.box({ parent: g, x: -92, y: -40, w: 14, h: 8, d: 30, col: '#c98a3a' }); const lbl = K.picture({ parent: g, x: 0, y: -40, z: 31, w: 80, h: 24, key: 'crownFenLbl', alpha: true, draw(c, w, h) { c.fillStyle = '#3a2a20'; c.font = '800 12px Nunito'; c.textAlign = 'center'; c.fillText('HERE BE: ME', w / 2, h / 2 + 4); } }); return (t) => { g.rotation.z = Math.sin(t * 6) * 0.05; }; } },
    { name: 'Chart Tube Door', x: 2740, y: 460, w: 90, h: 170, door: 'crown_atrium', spawn: { x: 1700, y: 460 }, hint: 'Chart tube lift: back to the atrium' },
    { name: 'Chart Table', x: 2220, y: 460, w: 120, h: 120, read: { title: 'Fennick’s working chart', style: 'paper', text: 'A chart of the Stormcrown, in Fennick’s tidy hand.\n“STORM DECK: Captain’s lair. Three SAILS under the big vanes. Three LIGHTNING RODS. Three PRESSURE LINES into her Gauntlet.”\n“Note to self: the Captain says a sail tilted just a little turns the wind. Note to self: what does that MEAN?”\nIn the corner, very small: a Gale swirl.' } },
  ],
  pickups: [{ key: 'crown_vc1', coin: 5, x: 800, y: 300 }, { key: 'crown_vc2', coin: 5, x: 1180, y: 400 }, { key: 'crown_vc3', coin: 5, x: 1750, y: 300 }, { key: 'crown_vc4', coin: 10, x: 2400, y: 400 }],
  set3d(K) {
    crownHull(K, { x1: 0, x2: 2000, zb: -300, top: 30, ports: [260, 1180], portY: 200, wall: '#44485e' });
    // the gaps: open intake vents with a churning wind roaring up from below
    for (const [a, b] of [[440, 1000], [1360, 2000]]) { K.box({ x: (a + b) / 2, y: 1000, w: b - a, h: 500, d: 440, z: -80, col: '#0a0a12' }); K.motes({ x1: a, x2: b, y1: 300, y2: 700, z1: -200, z2: 80, n: 50, size: 8, col: '#c8d8ff', kind: 'rise' }); crownShimmer(K, a + 20, b - 20, 200, 640, -100, '#9fc4ff'); for (let x = a + 30; x < b; x += 90) K.box({ x, y: 480, w: 10, h: 30, d: 300, z: -80, ...crownIr({}) }); }
    // the warning sign before the first gap (the "Vent Warning" spot): black and yellow, with the words the narration reads out
    crownNotice(K, { x: 360, y: 460, w: 118, h: 62, bot: 402, col: '#ffd84a', top: 11, lines: [['VENT GRATES', 10, '#2a2838'], ['COLLAPSE UNDER LOAD.', 6.8], ['DO NOT WALK. DO NOT RUN.', 6], ['DO NOT EVEN THINK ABOUT IT.', 5.6]], art(c, w, h) { for (const y0 of [0, h - 7]) { c.fillStyle = '#2a2838'; c.fillRect(0, y0, w, 7); c.fillStyle = '#ffd84a'; for (let x = -8; x < w + 8; x += 14) { c.beginPath(); c.moveTo(x, y0 + 7); c.lineTo(x + 7, y0); c.lineTo(x + 14, y0); c.lineTo(x + 7, y0 + 7); c.closePath(); c.fill(); } } } });
    // the Chart Room: warm wood, maps everywhere, a globe, the chart rack and the pneumatic tube
    K.box({ x: 2400, y: 470, w: 820, h: 480, d: 20, z: -290, col: '#8a6a4a', tex: 'planks', tile: 90 });
    for (let i = 0; i < 4; i++) K.picture({ x: 2090 + i * 112, y: 200 + (i % 2) * 30, z: -276, w: 100, h: 80, key: 'crownMap' + (i % 3), draw(c, w, h) { c.fillStyle = '#efe0bc'; c.fillRect(0, 0, w, h); c.strokeStyle = '#4a7bd8'; c.lineWidth = 2; for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(20 + k * 22, 30 + (k % 2) * 20, 12, 8, 0, 0, 6.3); c.stroke(); } c.fillStyle = '#3a4256'; c.beginPath(); c.arc(w - 10, h - 10, 6, 0, 6.3); c.fill(); } });
    K.box({ x: 2220, y: 460, w: 140, h: 80, d: 80, z: -100, col: '#6a4a30', tex: 'planks' }); K.box({ x: 2220, y: 380, w: 160, h: 8, d: 100, z: -100, col: '#efe0bc' });
    K.sphere({ x: 2080, y: 360, z: -180, r: 40, col: '#4a7bd8', rough: 0.5 }); K.torus({ x: 2080, y: 360, z: -180, r: 46, t: 3, ...crownBr({}), ry: 0.4 }); K.cyl({ x: 2080, y: 460, z: -180, r: 6, h: 60, ...crownBr({}) });
    for (let i = 0; i < 8; i++) { const r = K.cyl({ x: 2560 + (i % 4) * 24 - 36, y: 120 + Math.floor(i / 4) * 40, z: -240, r: 10, h: 110, col: ['#efe0bc', '#e8d8b0'][i % 2] }); r.rotation.z = Math.PI / 2; r.position.y = -(160 + Math.floor(i / 4) * 40); }
    K.box({ x: 2560, y: 220, w: 140, h: 10, d: 60, z: -240, col: '#6a4a30' });
    crownPipe(K, [[2620, 460, -60], [2620, 300, -60], [2600, 120, -100], [2400, 60, -160]], { r: 26, col: '#9aa0b8' });
    K.torus({ x: 2620, y: 440, z: -60, r: 30, t: 6, ...crownBr({}), rx: Math.PI / 2 });
    crownLamp(K, { x: 2300, y: 140, z: -60, hang: 50, light: true, int: 1.3, dist: 560 }); crownLamp(K, { x: 1180, y: 160, z: -60, light: true, int: 1.1, dist: 520 }); crownLamp(K, { x: 200, y: 160, z: -60, light: true, int: 1.1, dist: 520 });
    crownEmblemPic(K, { x: 2700, y: 300, z: -278, r: 40 });
    // Fennick flying through the tube (a little figure shooting up and across)
    const fen = K.group({ x: 2620, y: 400, z: -40, dynamic: true }); K.sphere({ parent: fen, x: 0, y: -40, r: 22, col: CROWN_LOOK.fennickGale.extraColor }); K.sphere({ parent: fen, x: 0, y: -70, r: 16, col: CROWN_LOOK.fennickGale.skin }); K.cyl({ parent: fen, x: 0, y: -80, r: 18, h: 10, col: CROWN_LOOK.fennickGale.hairColor });
    K.anim(() => { const k = crownS.fenFly || 0; fen.visible = k > 0 && k < 1.3; if (fen.visible) { const u = k / 1.3; fen.position.set(lerp(2620, 2560, u), -(lerp(400, 160, Math.sin(u * Math.PI / 2))), -40); fen.rotation.z = u * 12; } });
  },
};

// ============================================================
// UPPER WING 1 — the Great Mast (Super Bound), outside in the storm
// ============================================================
const CROWN_MAST = [[420, 640, 1900], [820, 1040, 1600], [440, 660, 1300], [860, 1080, 1000], [460, 680, 700], [700, 1200, 420], [1180, 1320, 1060]];
SCENES.crown_mast = {
  id: 'crown_mast', island: 'crown', name: 'The Great Mast', w: 1400, h: 2300, ground: 'brass', floorZ: [-260, 120],
  grounds: [[0, 1400, 2200]],
  plats: [...CROWN_MAST.map(([a, b, y]) => ({ x: a, y, w: b - a, s: 'brass' }))],
  ladders: [{ x: 1320, top: 420, bot: 2200, style: 'rope', cond: () => crownBy('volt_bound') }],
  env3d: { sky: ['#0c0a22', '#2a2a5a', '#4a4a7a'], fog: ['#262650', 1400, 7600], sun: ['#c8d0ff', 1.3, [-0.3, 0.8, 0.5]], hemi: ['#8a9aff', '#2a2030', 1.05] },
  bg: crownBg2D('storm'),
  onEnter() { crownLater(() => crownTip('volt_bound', 'rigging sign'), 900); if (!F('crown_mast_in')) { setF('crown_mast_in'); crownLater(() => { if (scene.id === 'crown_mast') say([[null, 'Out on the open deck, the Stormcrown’s great mast stabs up into the storm. Its rigging ledges are much too far apart for an ordinary jump.']]); }, 400); } },
  update(dt) {
    if (P.onGround && P.plat && !P.plat.ground && P.y < 2150) lastEntry = { x: P.x, y: P.y };
    if (!P.onGround && P.airLeft === 0 && P.mods && P.mods.airJumps > 0 && P.vy < 0) crownUsed('volt_bound');
  },
  onPower(id) { return crownScenePower(id, ['volt_bound']); },
  actors: [
    { name: 'Rigging Sign', x: 360, y: 2200, w: 70, h: 130, talk() { crownGateSay('volt_bound', 'A sign nailed to the mast: “RIGGERS ONLY. LEDGES 300 FEET APART. (They’re 300 somethings, anyway.)”'); } },
    { name: 'Atrium Stair', x: 90, y: 2200, w: 90, h: 170, door: 'crown_atrium', spawn: { x: 1440, y: 460 }, hint: 'Back down to the atrium' },
    { name: 'Crow’s Nest Hatch', x: 1100, y: 420, w: 90, h: 140, door: 'crown_turbine', spawn: { x: 100, y: 460 }, hint: 'Go in: the Turbine Hall' },
  ],
  pickups: [
    { key: 'secret_crown_mast', secret: true, x: 1280, y: 1020, onGet() { say([[null, 'Tied to the spar: a weathered brass compass. On the back, scratched by a young hand: “For Corvina. Come home. — P.”']]); }, draw(c) { circ(c, 0, 0, 16); fs(c, '#c9a24a'); circ(c, 0, 0, 11); fs(c, '#fff8ea'); c.strokeStyle = '#e8524a'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 8); c.lineTo(0, -8); c.stroke(); } },
    { key: 'crown_mc1', coin: 5, x: 530, y: 1840 }, { key: 'crown_mc2', coin: 5, x: 930, y: 1540 }, { key: 'crown_mc3', coin: 5, x: 550, y: 1240 }, { key: 'crown_mc4', coin: 5, x: 970, y: 940 }, { key: 'crown_mc5', coin: 10, x: 570, y: 640 },
  ],
  set3d(K) {
    crownStorm(K, { x1: -1500, x2: 3000, cy: 300, cloudSpan: 2000, clouds: 12, seaY: 4200, harbor: 700, harborZ: -3800, harborS: 2.6 });
    // the deck below and the great mast
    K.box({ x: 700, y: 2240.4, w: 3000, h: 40, d: 900, z: -50, col: '#5a5a76', metal: 0.3 });
    // the near railing stands well forward, so on screen it runs below the player's feet, not across their legs
    crownRail(K, -200, 1600, 2200, 270, { gap: 90, h: 40 });
    // the riggers' sign (the "Rigging Sign" spot), nailed to a mast timber with the deck lamp on top
    K.cyl({ x: 360, y: 2200, z: -76, r: 9, rt: 7, h: 150, col: '#6a4a30', tex: 'bark' }); K.box({ x: 360, y: 2204, w: 34, h: 6, d: 34, z: -76, col: '#4a3a2a', r: 2 });
    crownNotice(K, { x: 360, y: 2200, z: -66, w: 112, h: 50, bot: 2152, legs: false, col: '#e2c79a', rim: '#6a4a30', rimMetal: 0, ink: '#3a2414', lines: [['RIGGERS ONLY.', 10], ['LEDGES 300 FEET APART.', 6.6], ['(They’re 300 somethings, anyway.)', 5.2, '#6a4a30']], art(c, w, h) { c.fillStyle = '#8a8a96'; for (const [px, py] of [[5, 5], [w - 5, 5], [5, h - 5], [w - 5, h - 5]]) { c.beginPath(); c.arc(px, py, 1.6, 0, 6.3); c.fill(); } } });
    K.cyl({ x: 700, y: 2200, z: -140, r: 46, rt: 30, h: 2400, col: '#6a4a30', tex: 'bark' });
    for (let y = 2000; y > 0; y -= 300) K.torus({ x: 700, y, z: -140, r: 44 - (2200 - y) / 150, t: 6, ...crownBr({}), rx: Math.PI / 2 });
    // yard-arms and furled sails that flap in the wind
    const sails = [];
    for (const [y, w] of [[1750, 700], [1150, 600], [550, 500]]) { crownRodX(K, 700 - w / 2, 700 + w / 2, y, -140, 9, { col: '#6a4a30', tex: 'bark' }); const s = K.group({ x: 700, y: y + 10, z: -170, dynamic: true }); const pic = K.picture({ parent: s, x: 0, y: 72, z: 0, w: w - 40, h: 140, key: 'crownMastSail' + w, draw(c, ww, hh) { c.fillStyle = '#e8dcc0'; c.fillRect(0, 0, ww, hh); c.fillStyle = 'rgba(120,96,70,.25)'; for (let x = 0; x < ww; x += 36) c.fillRect(x, 0, 2, hh); c.fillStyle = '#3a4256'; c.fillRect(0, hh - 14, ww, 14); for (const fx of [0.22, 0.78]) crownEmblem2D(c, ww * fx, hh / 2 - 4, 36, '#e0b85a', '#3a4256'); } }); pic.material.side = THREE.DoubleSide; sails.push(s); }
    K.anim((t) => sails.forEach((s, i) => { s.rotation.x = Math.sin(t * 2.2 + i) * 0.18 - 0.15; }));
    // rigging ropes from the mast to the deck edges
    for (const [x, y] of [[-100, 2200], [1500, 2200], [-200, 1700], [1600, 1600]]) K.rope({ pts: [[700, 300, -140], [x, y, -80]], r: 2 });
    // ledge brackets and lanterns
    for (const [a, b, y] of CROWN_MAST) { for (const x of [a + 20, b - 20]) { const br = K.box({ x, y: y + 60, w: 10, h: 60, d: 10, z: -40, ...crownIr({}) }); br.rotation.z = x < (a + b) / 2 ? 0.4 : -0.4; } }
    crownLamp(K, { x: 900, y: 1560, z: -60, light: true, int: 1.2, dist: 600 }); crownLamp(K, { x: 560, y: 1260, z: -60, light: true, int: 1.1, dist: 600 }); crownLamp(K, { x: 980, y: 960, z: -60, light: true, int: 1.1, dist: 600 }); crownLamp(K, { x: 360, y: 2050, z: -76, light: true, int: 1.1, dist: 600 });
    // the crow's nest: a brass ring platform with the turbine hall hatch
    K.cyl({ x: 950, y: 444.4, z: -120, r: 260, h: 24, seg: 32, ...crownBr({ rough: 0.65, metal: 0.5 }) }); crownRail(K, 700, 1200, 420, -60, { gap: 50 });   // top just under the platform line (it stood 4 px above it, so feet sank in)
    K.box({ x: 1100, y: 420, w: 100, h: 150, d: 30, z: -60, col: CROWN3.dark, metal: 0.5, r: 8 }); K.torus({ x: 1100, y: 330, z: -44, r: 22, t: 4, ...crownBr({}) });
    crownVane(K, { x: 950, y: 140, z: -300, s: 1.8, spd: 3 });
    crownRain(K, { x1: -300, x2: 1700, y1: 0, y2: 2300, z1: -500, z2: 220, n: 800 });
  },
};

// ============================================================
// UPPER WING 2 — the Turbine Hall (Thunder Clap, Slow Tick) and Chief Ratchet
// ============================================================
const CROWN_ROTORS = [1000, 1180, 1360];
function crownRotor(x, i) {
  return hazard({ x, y: 300, ang: i * 0.7, hit: 0, update(dt) {
      const w = crownBy('tangle_slow') ? 1.6 : 6.6; this.ang = (this.ang + w * dt) % TAU;
      if (this.hit > 0) this.hit -= dt;
      let danger = false; for (let k = 0; k < 3; k++) { const a = ((this.ang + k * TAU / 3) % TAU + TAU) % TAU; if (Math.abs(a - Math.PI / 2) < 0.25) danger = true; }
      this.danger = danger;
      if (danger && Math.abs(P.x - x) < 60 && P.y > 330 && this.hit <= 0 && !cutActive()) { this.hit = 0.6; hurt(x + 80, 1.1); P.vx = -460; }
    },
    draw(c) { if (r3Active()) return; c.save(); c.translate(x, 300); for (let k = 0; k < 3; k++) { c.save(); c.rotate(this.ang + k * TAU / 3); rr(c, -10, 0, 20, 170, 8); fs(c, '#9aa0b8', 2); c.restore(); } circ(c, 0, 0, 24); fs(c, '#c9a24a'); c.restore(); },
    model3d(K, h) {
      const g = K.group({ x: 0, y: 0, z: -10 }), rot = K.group({ parent: g, x: 0, y: 0, dynamic: true });
      for (let k = 0; k < 3; k++) { const arm = K.group({ parent: rot, x: 0, y: 0, rz: -k * TAU / 3 }); K.extrude({ parent: arm, pts: [[-12, 10], [12, 10], [26, 170], [-22, 180]], d: 14, col: '#c8d0e8', metal: 0.3, rough: 0.45 }); K.box({ parent: arm, x: 0, y: 182, w: 52, h: 8, d: 18, col: '#e8524a' }); }
      K.cyl({ parent: rot, x: 0, y: 14, r: 30, h: 28, ...crownBr({}), rx: Math.PI / 2 }).position.set(0, 0, 0);
      crownBake(K, rot);
      return (t, dt, hh) => { rot.rotation.z = Math.PI / 2 - hh.ang; };
    } });
}
function crownTockMeet() {
  cutscene([
    { cam: 1500, t: 0.8 },
    { say: [['Chief Ratchet', 'You’re late, hero.', { mood: 'smug' }],
      ['Chief Ratchet', 'My turbine drives the Stormcrown. Six and a half turns a second. Nobody walks through that and keeps their eyebrows.'],
      { choices: [
        ['What’s that creaking?', [['Chief Ratchet', 'Creaking? What creaking? There’s no creaking.'], [null, 'The whole hall creaks. Loudly.'], ['Chief Ratchet', '...That was the wind.']]],
        ['Give me the Clock Sigil!', [['Chief Ratchet', 'Come and take it. If you can get through the blades.', { mood: 'smug' }]]],
      ] },
      ['Chief Ratchet', 'Turbine to MAXIMUM. Hold tight!']] },
    { do: () => { crownS.tockMax = 1; }, sfx: 'steam', shake: [6, 0.8] },
    { cam: null },
  ], () => setF('crown_tock_seen'));
}
function crownTockFall() {
  cutscene([
    { cam: 1950, t: 0.6 },
    { say: [['Chief Ratchet', 'Through MY turbine? Impossible! I’ll run the winch twice as fast! Faster! FASTER!', { mood: 'angry' }]] },
    { do: () => { crownS.tockSpin = 0.01; }, sfx: 'tick' },
    { wait: 1.2 },
    { say: [[null, 'Ratchet cranks his clockwork console so hard that his own mask’s hands start spinning. Behind him, the giant cuckoo clock he calls an office bursts open...']] },
    { do: () => { crownS.cuckoo = 0.01; setF('crown_tock_down'); }, sfx: 'boing', shake: [8, 0.4] },
    { wait: 0.9 },
    { say: [[null, '...and a huge wooden cuckoo shoots out on its spring, BONKS him, and scoops him inside. The little door clicks shut.'],
      ['Cuckoo Clock', 'CUCKOO!'], ['Cuckoo Clock', '...This is very undignified.'],
      [null, 'The Clock Sigil rolls out from under the clock and stops at your feet.']] },
    () => give('crown_sigil3'),
    { photo: 'Chief Ratchet: wound up' },
    { say: [['Cuckoo Clock', 'Before you go, hero. Since I’m stuck. You may as well know.'],
      ['Cuckoo Clock', 'The boat rack is overloaded. Seven is the limit. It’s cracking. When it cracks, it FALLS. Right onto the harbor.'],
      ['me', 'And you didn’t tell Vex?!'],
      ['Cuckoo Clock', 'She wanted all eight boats by sunrise. My winch can lift seven. I painted an eight over the seven.'],
      ['Cuckoo Clock', 'CUCKOO.']] },
    { cam: null },
  ]);
}
SCENES.crown_turbine = {
  id: 'crown_turbine', island: 'crown', name: 'The Turbine Hall', w: 2400, h: 540, ground: 'metal', floorZ: [-320, 140],
  grounds: [[0, 2400, 460]],
  walls: [{ x1: 440, x2: 490, top: -200, cond: () => !F('crown_bulkhead') && !crownBy('colo_clap') }],
  env3d: { sky: ['#1a1220', '#2e2234'], fog: ['#2a1e2a', 900, 4600], sun: ['#ffc8a0', 0.9, [-0.3, 0.9, 0.4]], hemi: ['#d8a0a0', '#2a2030', 1.0], bloom: [0.7, 0.6, 0.72] },
  bg: crownBg2D('in'),
  onEnter() { crownS.tockSpin = 0; crownS.cuckoo = F('crown_tock_down') ? 2 : 0; crownLater(() => crownTip(F('crown_bulkhead') ? 'tangle_slow' : 'colo_clap', F('crown_bulkhead') ? 'turbine sign' : 'cracked bulkhead'), 900); },
  zones: [{ x1: 560, x2: 760, cond: () => !F('crown_tock_seen'), enter() { crownTockMeet(); } },
    { x1: 1500, x2: 1600, enter() { lastEntry = { x: 1560, y: 460 }; if (!F('crown_tock_down')) crownTockFall(); } }],
  update(dt) { crownExpectTick(dt); if (crownS.tockSpin > 0) crownS.tockSpin += dt; if (crownS.cuckoo > 0 && crownS.cuckoo < 2) crownS.cuckoo += dt; if (P.x > 560 && P.x < 900) lastEntry = { x: 620, y: 460 }; },
  onPower(id) { if (id === 'tangle_slow') { crownExpect(id); return false; } return crownScenePower(id, F('crown_bulkhead') ? ['tangle_slow'] : ['colo_clap']); },
  hazards: () => CROWN_ROTORS.map((x, i) => crownRotor(x, i)),
  actors: [
    { name: 'Cracked Bulkhead', x: 465, y: 460, w: 80, h: 230, powerRange: 320, cond: () => !F('crown_bulkhead'), talk() { crownGateSay('colo_clap', 'A thick iron bulkhead, split by a long crack. It booms like a drum when you knock on it. One big shockwave might do it.'); },
      onPower(id) { if (id !== 'colo_clap') return false; setF('crown_bulkhead'); crownUsed('colo_clap'); sfx('crack'); shake(14, 0.6); flash('#fff4d0', 0.5); burst(465, 340, ['#8a90a8', '#c9a24a', '#5a6274'], 26); say([[null, 'BOOOOM! The shockwave hits the crack and the bulkhead bursts apart into a shower of rivets!']]); return true; },
      model3d(K, a) { K.box({ x: 0, y: 0, w: 60, h: 420, d: 300, z: -100, ...crownIr({ col: '#4a4f66' }) }); K.extrude({ pts: [[-4, -380], [8, -300], [-6, -220], [10, -140], [-2, -60], [6, 0], [10, 0], [2, -60], [14, -140], [-2, -220], [12, -300], [0, -380]], d: 6, z: 52, col: '#ffb060', glow: 1.6 }); for (let y = -380; y < 0; y += 50) for (const k of [-1, 1]) K.sphere({ x: k * 22, y, z: 52, r: 4, ico: 0, col: CROWN3.rivet, metal: 0.7 }); } },
    { name: 'Turbine Sign', x: 860, y: 460, w: 70, h: 130, talk() { crownGateSay('tangle_slow', 'A brass sign: “TURBINE: 6½ TURNS PER SECOND. DO NOT CROSS WHILE RUNNING.” The blades are a whirring blur.'); } },
    { name: 'Chief Ratchet', x: 1960, y: 460, look: CROWN_LOOK.tock, voice: 0.75, cond: () => !F('crown_tock_down') || crownS.cuckoo > 0 && crownS.cuckoo < 0.3, talk() { say([['Chief Ratchet', rnd(['Still late.', 'The blades will turn forever. Well. Until something cracks.'])]]); } },
    { name: 'Cuckoo Clock', x: 2120, y: 460, w: 120, h: 260, cond: () => F('crown_tock_down'), talk() { if (F('crown_escaped')) { say([[null, 'Chief Ratchet’s cuckoo-clock office. Empty now. The wooden cuckoo looks very pleased with itself.']]); return; } say([['Cuckoo Clock', rnd(['CUCKOO! ...Sorry. Reflex.', 'If you see Brine, tell him I don’t have his socks. I have ONE of his socks.', 'It’s quite cosy in here, actually. Don’t tell anyone.'])]]); } },
    { name: 'Service Lift', x: 2320, y: 460, w: 90, h: 170, door: 'crown_atrium', spawn: { x: 1440, y: 460 }, hint: 'Service Lift: back to the atrium' },
  ],
  pickups: [
    { key: 'secret_crown_turbine', secret: true, x: 1380, y: 100, onGet() { say([[null, 'Stuck to the top of the turbine housing: one stripy sock. Brine’s, presumably.']]); }, draw(c) { rr(c, -6, -16, 12, 22, 4); fs(c, '#e8524a'); rr(c, -6, 2, 20, 10, 4); fs(c, '#e8524a'); c.fillStyle = '#fff'; c.fillRect(-6, -10, 12, 3); } },
    { key: 'crown_tc1', coin: 5, x: 650, y: 400 }, { key: 'crown_tc2', coin: 5, x: 1090, y: 400 }, { key: 'crown_tc3', coin: 5, x: 1270, y: 400 }, { key: 'crown_tc4', coin: 10, x: 1800, y: 400 },
  ],
  plats: [{ x: 1600, y: 360, w: 90, s: 'metal' }, { x: 1470, y: 250, w: 90, s: 'metal' }, { x: 1290, y: 140, w: 180, s: 'metal' }],
  set3d(K) {
    crownHull(K, { x1: 0, x2: 2400, zb: -320, top: 20, ports: [300, 1700], portY: 180, wall: '#4e4250' });
    // the turbine housing: a huge round cowling around the three rotors
    K.box({ x: 1180, y: 520, w: 620, h: 60, d: 260, z: -120, col: CROWN3.dark, metal: 0.5 });
    for (const x of CROWN_ROTORS) { K.torus({ x, y: 300, z: -40, r: 196, t: 10, ...crownBr({}), cast: false }); K.cyl({ x, y: 300, z: -160, r: 40, h: 200, ...crownBr({}), rx: Math.PI / 2 }).position.y = -300; K.glow({ x, y: 300, z: -30, r: 120, col: '#ffb060', opacity: 0.25 }); }
    crownRodX(K, 880, 1480, 100, -140, 16, crownIr({}));
    // the brass sign before the rotors (the "Turbine Sign" spot)
    crownNotice(K, { x: 860, y: 460, z: -24, w: 100, h: 60, bot: 404, col: '#e0bc62', rim: '#8a6a2a', rimMetal: 0.7, leg: '#8a6a2a', ink: '#3a2a14', lines: [['TURBINE', 11], ['6½ TURNS PER SECOND.', 6.6], ['DO NOT CROSS', 6.6], ['WHILE RUNNING.', 6.6]] });
    crownGear(K, { x: 700, y: 180, z: -300, r: 110, teeth: 20, spd: 1.2, slow: true }); crownGear(K, { x: 860, y: 260, z: -296, r: 60, teeth: 12, spd: -2.2, slow: true }); crownGear(K, { x: 1640, y: 200, z: -300, r: 90, teeth: 16, spd: -1.4, slow: true });
    // Ratchet’s corner: console, ticking clocks on the wall, and his giant cuckoo-clock office
    K.box({ x: 1900, y: 460, w: 130, h: 90, d: 60, z: -60, col: '#5a3a2a', tex: 'planks', r: 4 }); for (let i = 0; i < 6; i++) K.sphere({ x: 1850 + i * 20, y: 360, z: -30, r: 5, col: ['#ff5a5a', '#7dd87a', '#ffd25a'][i % 3], glow: 3, cast: false });
    const lev = K.group({ x: 1930, y: 370, z: -40, dynamic: true }); K.box({ parent: lev, x: 0, y: 0, w: 6, h: 50, d: 6, col: '#c0c8d8', metal: 0.8 }); K.sphere({ parent: lev, x: 0, y: -52, r: 8, col: '#e8524a' });
    for (let i = 0; i < 5; i++) { const x = 1700 + i * 110, y = 130 + (i % 2) * 50; K.cyl({ x, y, z: -296, r: 34, h: 8, ...crownBr({}), rx: Math.PI / 2 }).position.y = -y; K.cyl({ x, y, z: -291, r: 28, h: 4, col: '#fff8ea', rx: Math.PI / 2 }).position.y = -y; K.picture({ x, y, z: -288.6, w: 54, h: 54, res: 3, alpha: true, key: 'crownWallClock', draw(c, w, h) { crownClockFace(c, w, h, null); } }); }
    const hands = []; for (let i = 0; i < 5; i++) { const x = 1700 + i * 110, y = 130 + (i % 2) * 50; const h = K.box({ x, y: y + 2, w: 3, h: 22, d: 2, z: -286, col: INK, dynamic: true }); hands.push([h, x, y]); }
    K.box({ x: 2120, y: 460, w: 150, h: 260, d: 100, z: -120, col: '#7a4a2a', tex: 'planks', tile: 50, r: 6 }); K.roof({ x: 2120, y: 200, w: 150, h: 70, d: 100, z: -120, col: '#5a2a1a' });
    K.cyl({ x: 2120, y: 280, z: -66, r: 40, h: 8, col: '#fff8ea', rx: Math.PI / 2 }).position.y = -280;
    // (the face was a blank disc: numerals, ticks and hands stopped at one minute to twelve, late as ever)
    K.picture({ x: 2120, y: 280, z: -61.6, w: 76, h: 76, res: 4, alpha: true, key: 'crownCuckooFace', draw(c, w, h) { crownClockFace(c, w, h, 11.92); } });
    const door = K.group({ x: 2090, y: 380, z: -68, dynamic: true }); K.box({ parent: door, x: 30, y: 0, w: 60, h: 80, d: 6, col: '#5a2a1a', tex: 'planks' });
    const bird = K.group({ x: 2120, y: 350, z: -100, dynamic: true }); K.sphere({ parent: bird, x: 0, y: -20, r: 22, col: '#c98a3a' }); K.cone({ parent: bird, x: 22, y: -20, r: 7, h: 18, col: '#ffd25a', rz: -Math.PI / 2 }); K.sphere({ parent: bird, x: 10, y: -28, z: 14, r: 4, col: INK });
    K.anim((t, dt) => { const sp = crownS.tockSpin > 0 ? 30 : 1; hands.forEach(([h, x, y], i) => { h.rotation.z = -t * sp * (0.6 + i * 0.2); h.position.set(x + Math.sin(-h.rotation.z) * 0, -y, -286); }); lev.rotation.z = crownS.tockMax ? -0.6 : 0.4; const c = crownS.cuckoo || 0; const pop = F('crown_tock_down') ? (c < 2 ? Math.min(1, c * 2) : 0.6 + Math.max(0, Math.sin(t * 1.7)) * 0.4 * (Math.sin(t * 1.7) > 0.95 ? 1 : 0)) : 0; door.rotation.y = -pop * 1.6; bird.position.z = -100 + pop * 110; });
    crownLamp(K, { x: 300, y: 150, z: -60, light: true, int: 1.1, dist: 520 }); crownLamp(K, { x: 1180, y: 60, z: -60, light: true, int: 1.4, dist: 640 }); crownLamp(K, { x: 2000, y: 150, z: -60, light: true, int: 1.1, dist: 520 });
    K.motes({ x1: 860, x2: 1500, y1: 120, y2: 460, z1: -200, z2: 60, n: 60, size: 6, col: '#ffb070', kind: 'float' });
    K.box({ x: 2320, y: 460, w: 100, h: 170, d: 20, z: -80, col: CROWN3.dark, metal: 0.5, r: 6 });
  },
};

// ============================================================
// ACT 4 — the Storm Deck: Captain Corvina Vex, three phases, all in the scenery
//   1. Gusts: tilt the sails 15° so her gusts are turned up into the vanes (lift!).
//   2. Lightning: clip the rods' ground cables; stand near a grounded rod when she calls a strike.
//   3. winch feeds: behind the grille (Ghost Step), up high (Anchor Grapple / Super Bound), past the fan (Slow Tick).
// ============================================================
const CROWN_SAILS = [330, 560, 1180];
const CROWN_RODS = [[250, 460], [1310, 460], [1150, 140]];
const CROWN_FEEDS = [[100, 460, '#7fd6ff'], [800, 110, '#ffd25a'], [1540, 460, '#c8a0ff']];
const CROWN_HOOKS_STORM = [[800, 30, 800, 110], [1150, 50, 1150, 140]];
function crownBossNew() { return { phase: 1, atk: 2.5, sails: [0, 0, 0], jam: [false, false, false], clip: [false, false, false], spent: [false, false, false], feeds: [false, false, false], strike: null, bolt: null, stun: 0, hits: 0, ribbons: 0, push: 0 }; }
function crownBossHurt(fx) { const B = crownS.boss; if (P.hurtT > 0) return; if (B) B.hits++; hurt(fx, 0.9); }
function crownBossDamage() {
  const B = crownS.boss; const hp = bossHit(1);
  if (hp === 6 && B.phase === 1) { B.phase = 2; B.atk = 3.5; projectiles = []; crownLater(() => say([['Captain Vex', 'You turned my own wind against my own vanes. Using a SAIL. How very... harbor of you.', { mood: 'angry' }], ['Captain Vex', 'Let’s see how you like lightning.'], [null, 'Lightning rods stand on the deck, their ground cables dangling. A grounded rod pulls lightning toward itself. Clip the cables, then stand near a rod when she calls a strike!'], [null, 'The third rod is up on the high platform. Swing up from the hook ring with Anchor Grapple, or leap up with Super Bound.'], [null, 'You can switch powers at any time, even now: open your Journal and choose Powers & pets, or click the HOOK sign.']]), 300); }
  else if (hp === 3 && B.phase === 2) { crownOpenValves(B); }
  else if (hp <= 0) { B.phase = 4; projectiles = []; B.strike = null; if (!crownS.rematch) setF('crown_vex_down', (B.hits || 0) === 0 ? 2 : 1); crownLater(() => crownReveal(), 700); }
  return hp;
}
function crownStormStart() {
  const re = !!crownS.rematch;
  cutscene([
    { cam: 800, t: 1.0 },
    ...(re ? [{ say: [['Corvina', 'A friendly rematch, is it? No boats this time. Just the old tricks. Ready?', { mood: 'smug' }]] }] : [
      { say: [[null, 'The top of the Stormcrown. Rain hammers the deck. Three giant vanes scream overhead. Captain Vex stands at the heart of it, her Gauntlet crackling.']] },
      { say: [['Captain Vex', 'You came all this way. Up a thermal, past my crew, through my brig, my vents, my turbine. I’m almost proud.'],
        ['Captain Vex', 'Last chance. Get on a lifeboat. There’s a seat with your name on it.', { mood: 'smug' }],
        ['me', 'I got the crews out. Now lower their boats. The hospital launch has a call to answer.'],
        ['Captain Vex', 'Then make me let go.', { mood: 'angry' }]] },
      { card: ['Chapter 4', 'The Gale Queen'] },
    ]),
    { say: [[null, 'Her gusts blow along the deck. The three sails under the vanes can be tilted. Remember Tamsin’s lesson: the right tilt turns the wind upward.'], [null, 'This fight needs more than one power. You can switch at any time, even mid-fight: Journal, then Powers & pets.']] },
  ], () => { crownS.boss = crownBossNew(); bossBar({ name: re ? 'Corvina (sparring)' : 'Captain Corvina Vex', max: 9, col: '#9b7bff' }); setMusic('crown_boss'); });
}
function crownGust(dir) {
  sfx('whoosh');
  projectiles.push({ x: 800 + dir * 30, y: 300, vx: dir * 360, vy: 220, r: 26, crown: 'gust', t: 0,
    update(dt, p) {
      const B = crownS.boss; const px = p.x; p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt;
      if (!p.up && p.y > 410) { p.y = 410; p.vy = 0; }
      if (p.up) { if (p.y < 140) { p.dead = true; if (B && !B.jam[p.up - 1]) { B.jam[p.up - 1] = true; sfx('crack'); burst(CROWN_SAILS[p.up - 1], 140, ['#efe0bc', '#ffd25a'], 18); crownBossDamage(); } } return; }
      if (B && p.y >= 400) for (let i = 0; i < 3; i++) {
        const sx = CROWN_SAILS[i]; if (B.jam[i] || (px - sx) * (p.x - sx) > 0) continue;
        const a = B.sails[i];
        if (a === 15) { p.up = i + 1; p.vx = 0; p.vy = -760; p.x = sx; sparkle(sx, 400, '#c9f0ff', 14); sfx('boing'); return; }
        if (a === 45) { p.dead = true; burst(sx, 400, ['#fff', '#9fd0ff'], 12); sfx('thud'); if (!crownS.stallTip) { crownS.stallTip = 1; toast('STALL! Too steep: the gust just tumbled off the sail.'); } return; }
        if (!crownS.flatTip) { crownS.flatTip = 1; toast('Too flat: the gust slid right past the sail.'); }
      }
      if (hitCircle(p.x, p.y, 24)) { p.dead = true; crownBossHurt(p.x - p.vx * 0.1); burst(p.x, p.y, ['#fff', '#cfe0ff'], 10); }
      if (p.x < -60 || p.x > 1660 || p.t > 6) p.dead = true;
    },
    draw(c, p) { if (r3Active()) return; c.save(); c.translate(p.x, p.y); c.rotate(-T * 8 * Math.sign(p.vx || 1)); c.strokeStyle = 'rgba(220,235,255,.9)'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 20, 0, 4.5); c.stroke(); c.beginPath(); c.arc(0, 0, 10, 1, 5); c.stroke(); c.restore(); } });
}
function crownBossTick(dt) {
  const B = crownS.boss; if (!B || B.phase > 3 || cutActive() || dlg) return;
  const k = worldTimeScale(), vx = 800;
  if (B.stun > 0) { B.stun -= dt; return; }
  // Vex shoves you off her dais
  if (Math.abs(P.x - vx) < 70 && Math.abs(P.y - 330) < 40) { P.vx = Math.sign(P.x - vx || 1) * 520; P.vy = -420; P.onGround = false; sfx('whoosh'); }
  B.atk -= dt * k;
  if (B.phase === 1 && B.atk <= 0) { B.atk = 2.4; crownGust(P.x < vx ? -1 : 1); }
  if (B.phase === 2) {
    if (B.strike) {
      B.strike.t -= dt * k;
      if (B.strike.t <= 0) {
        const x = B.strike.x, y = B.strike.y; B.strike = null;
        const ri = CROWN_RODS.findIndex(([rx, ry], i) => B.clip[i] && !B.spent[i] && Math.abs(rx - x) < 200 && Math.abs(ry - y) < 220);
        sfx('zap'); shake(10, 0.35); flash('#e8f0ff', 0.55);
        if (ri >= 0) { B.spent[ri] = true; B.bolt = { x: CROWN_RODS[ri][0], y: CROWN_RODS[ri][1] - 150, t: 0.45, rod: ri }; burst(CROWN_RODS[ri][0], CROWN_RODS[ri][1] - 150, ['#e8f0ff', '#9fd0ff', '#ffd25a'], 20); crownLater(() => crownBossDamage(), 300); }
        else { B.bolt = { x, y, t: 0.3 }; if (Math.abs(P.x - x) < 70 && Math.abs(P.y - y) < 120) crownBossHurt(x + (P.x < x ? 40 : -40)); }
      }
    } else if (B.atk <= 0) { B.atk = 3.0; B.strike = { x: P.x, y: P.onGround ? P.y : 460, t: 1.3 }; B.mid = Math.random() < 0.5; sfx('steam'); }
    if (B.mid && B.atk < 1.5) { B.mid = false; crownGust(P.x < vx ? -1 : 1); }
  }
  if (B.phase === 3 && B.atk <= 0) { B.atk = 1.9; crownGust(P.x < vx ? -1 : 1); }
  if (B.bolt) { B.bolt.t -= dt; if (B.bolt.t <= 0) B.bolt = null; }
}
function crownSailTalk(i) {
  const B = crownS.boss;
  if (!B) { say([[null, 'A big canvas sail on a pivot, under one of the giant vanes. A dial on the pivot reads its tilt.']]); return; }
  if (B.jam[i]) { say([[null, 'The vane above this sail is jammed solid. Nice work.']]); return; }
  say([[null, `The sail is tilted ${B.sails[i]}°. Set its tilt:`], { choices: [
    ['Flat (0°)', [() => { B.sails[i] = 0; sfx('click'); }]],
    ['A little (15°)', [() => { B.sails[i] = 15; sfx('click'); }]],
    ['Steep (45°)', [() => { B.sails[i] = 45; sfx('click'); }]],
  ] }]);
}
function crownRodTalk(i) {
  const B = crownS.boss;
  if (!B || B.phase < 2) { say([[null, 'A copper lightning rod. Its ground cable hangs loose, unclipped from the hull.']]); return; }
  if (B.spent[i]) { say([[null, 'This rod is melted into a twisty copper noodle. It did its job.']]); return; }
  if (B.clip[i]) { say([[null, 'Grounded and ready. Stand nearby when she calls a strike!']]); return; }
  B.clip[i] = true; sfx('click'); sparkle(CROWN_RODS[i][0], CROWN_RODS[i][1] - 40, '#ffd25a', 10);
  say([[null, 'You clip the ground cable to the hull. CLUNK. Now this rod gives lightning an easy path, straight down into the winch capacitor under Vex’s dais.']]);
}
function crownFeedTalk(i) {
  const B = crownS.boss;
  if (!B || B.phase < 3) { say([[null, 'A brass winch feed, thick as a tree trunk, shaking with pressure. Its valve wheel is wide open.']]); return; }
  if (B.feeds[i]) { say([[null, 'This feed is shut. The glow has drained away.']]); return; }
  B.feeds[i] = true; sfx('steam'); shake(6, 0.4); burst(CROWN_FEEDS[i][0], CROWN_FEEDS[i][1] - 60, [CROWN_FEEDS[i][2], '#fff'], 20);
  say([[null, 'You heave the valve wheel round and round. The cable slackens. The hook below you stops climbing.']], () => crownBossDamage());
}
// the same help the wings give: a tip the first time a spot wants a power you own but have not equipped
function crownStormTip(id, key, where) {
  if (!S || S.power === id || crownS.gateTip['storm_' + key]) return; crownS.gateTip['storm_' + key] = 1;
  toast(crownPwState(id) === 'off' ? `Tip: ${crownPwName(id)} works here. Click the ${where} to equip it, or use Journal → Powers & pets.` : `Tip: click the ${where} to find a way through.`);
}
function crownStormTips() {
  const B = crownS.boss; if (!B || B.phase > 3 || cutActive() || dlg || !P.onGround || P.y < 400) return;
  if (B.phase === 2 && B.spent[0] && B.spent[1] && !B.clip[2] && P.x > 980 && P.x < 1260) crownStormTip('cove_grapple', 'hook2', 'HOOK sign');
  if (B.phase === 3) {
    if (!B.feeds[0] && P.x < 330) crownStormTip('hollow_ghost', 'grille', 'grille');
    else if (!B.feeds[1] && P.x > 600 && P.x < 720) crownStormTip('cove_grapple', 'hook1', 'HOOK sign');
    else if (!B.feeds[2] && P.x > 1250 && P.x < 1385) crownStormTip('tangle_slow', 'fan', 'FAN sign');
  }
}
function crownStormPower(id) {
  const B = crownS.boss;
  if (id === 'cove_grapple') {
    const hooks = CROWN_HOOKS_STORM; if (crownS.zip) return true;
    let best = null, bd = 1e9; for (const h of hooks) { const d = Math.hypot(h[0] - P.x, h[1] - (P.y - 60)); if (d < 460 && d < bd && P.y > h[3] + 20) { bd = d; best = h; } }
    if (!best) { toast('No hook ring in reach.'); return true; }
    crownS.zip = { t: 0, x0: P.x, y0: P.y, h: best }; crownUsed('cove_grapple'); sfx('whoosh'); return true;
  }
  if (id === 'colo_clap' && B && B.phase <= 3) { crownUsed('colo_clap'); if (Math.abs(P.x - 800) < 380) { B.stun = 3; projectiles = []; shake(10, 0.4); flash('#fff4d0', 0.4); burst(800, 300, ['#fff4d0', '#c9a24a'], 22); toast('THOOM! The shockwave knocks Vex off balance! (3 seconds)'); } else toast('Too far away! Get closer to Vex.'); return true; }
  if (id === 'moss_glow') { crownUsed('moss_glow'); flash('#c8fff4', 0.3); return false; }
  return crownScenePower(id, []);
}
// a small lit sign on the storm deck (the deck is dark: the board glows a little so it can be read)
function crownDeckSign(K, x, text) {
  for (const k of [-1, 1]) K.box({ x: x + k * 22, y: 460, w: 6, h: 62, d: 6, z: -70, col: CROWN3.dark, metal: 0.5 });
  K.box({ x, y: 400, w: 70, h: 30, d: 6, z: -70, col: '#ffe9a0', glow: 0.55, r: 3, cast: false });
  K.picture({ x, y: 385, z: -66.4, w: 62, h: 24, key: 'crownDeckSign' + text, alpha: true, draw(c, w, h) { c.fillStyle = '#2a2838'; c.font = `800 ${Math.round(h * 0.82)}px Sniglet, Nunito, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, w / 2, h / 2 + 1); } });
}
SCENES.crown_storm = {
  id: 'crown_storm', island: 'crown', name: 'The Storm Deck', w: 1600, h: 540, ground: 'metal', floorZ: [-520, 140], music: 'crown_boss',
  grounds: [[0, 1600, 460]],
  plats: [{ x: 720, y: 330, w: 160, s: 'brass' }, { x: 990, y: 350, w: 90, s: 'metal' }, { x: 1080, y: 140, w: 150, s: 'metal' }, { x: 730, y: 110, w: 140, s: 'metal' }],
  walls: [{ x1: 190, x2: 206, top: 190, ghost: true, cond: () => !(crownS.boss && crownS.boss.feeds[0]) }],
  env3d: { sky: ['#06051a', '#1a1a48', '#3a3a6a'], fog: ['#20204a', 1200, 7600], sun: ['#c8d4ff', 1.5, [-0.3, 0.85, 0.5]], hemi: ['#8a9aff', '#2a2030', 1.15], bloom: [0.7, 0.65, 0.72] },
  bg: crownBg2D('storm'),
  onEnter() {
    crownS.zip = null; crownS.boss = null; crownS.stallTip = 0; crownS.flatTip = 0; crownS.ribbons = 0; projectiles = [];
    if (F('crown_boss_won') && !crownS.rematch) { const esc = F('crown_escaped'); crownLater(() => goScene(esc ? 'crown_party' : 'crown_collapse', esc ? { x: 1400, y: 460 } : { x: 160, y: 460 }), 200); return; }
    // she is already beaten (the fight was won, then the game was closed during the reveal): go straight to the reveal
    if (F('crown_vex_down') && !crownS.rematch) { crownS.boss = Object.assign(crownBossNew(), { phase: 4, hits: getF('crown_vex_down') === 2 ? 0 : 1 }); crownLater(() => { if (scene.id === 'crown_storm' && !cutActive()) crownReveal(); }, 500); return; }
    crownLater(() => { if (scene.id === 'crown_storm') crownStormStart(); }, 400);
  },
  onExit() { bossBar(null); crownS.boss = null; projectiles = []; },
  update(dt) { crownZipTick(dt); crownExpectTick(dt); crownBossTick(dt); crownStormTips(); if (crownS.ribbons > 0) crownS.ribbons += dt; if (crownS.pimFly > 0) crownS.pimFly = Math.min(3, crownS.pimFly + dt); },
  onPower(id) { return crownStormPower(id); },
  hazards: () => [Object.assign(crownRotor(1440, 0), { y: 300 })],
  actors: [
    { name: 'Captain Vex', x: 800, y: 330, look: CROWN_LOOK.vex, voice: 0.85, fixedFace: true, face: -1, cond: () => !crownS.rematch, passive: true, get mood() { const B = crownS.boss; return B && B.phase >= 4 ? 'sad' : 'smug'; } },
    { name: 'Corvina', x: 800, y: 330, look: CROWN_LOOK.vex, voice: 0.85, fixedFace: true, face: -1, cond: () => !!crownS.rematch, passive: true },
    { name: 'Old Pim', x: 300, y: 460, get look() { return crownL('pim'); }, voice: 0.7, cond: () => crownS.pimFly > 2.2, passive: true },
    ...CROWN_SAILS.map((x, i) => ({ name: ['West Sail', 'Middle Sail', 'East Sail'][i], x, y: 460, w: 90, h: 180, get hint() { const B = crownS.boss; return B ? `Tilt the sail (${B.sails[i]}°)` : 'Look: sail'; }, talk() { crownSailTalk(i); } })),
    ...CROWN_RODS.map(([x, y], i) => ({ name: ['West Rod', 'East Rod', 'High Rod'][i], x, y, w: 70, h: 200, get hint() { const B = crownS.boss; return B && B.clip[i] ? 'Grounded rod' : 'Clip the ground cable'; }, cond: () => !crownS.boss || crownS.boss.phase >= 2, talk() { crownRodTalk(i); } })),
    ...CROWN_FEEDS.map(([x, y], i) => ({ name: ['Grille Feed', 'High Feed', 'Fan Feed'][i], x, y, w: 80, h: 140, hint: 'Close the winch valve', cond: () => !crownS.boss || crownS.boss.phase >= 3, talk() { crownFeedTalk(i); } })),
    // quick power swaps, as in the wings: click one for a hint and an Equip button
    { name: 'Rod Hook Sign', x: 1105, y: 460, w: 50, h: 120, hint: 'Hook ring above (Q: Anchor Grapple)', cond: () => { const B = crownS.boss; return !!B && B.phase === 2; }, talk() { crownGateSay('cove_grapple', 'A brass hook ring hangs over the high platform, where the third lightning rod stands.'); } },
    { name: 'Feed Hook Sign', x: 660, y: 460, w: 56, h: 120, hint: 'Hook ring above (Q: Anchor Grapple)', cond: () => { const B = crownS.boss; return !!B && B.phase === 3 && !B.feeds[1]; }, talk() { crownGateSay('cove_grapple', 'A brass hook ring hangs high above the dais, beside the upper winch feed.'); } },
    { name: 'Feed Grille', x: 198, y: 460, w: 30, h: 260, hint: 'Grille (Q: Ghost Step)', cond: () => { const B = crownS.boss; return !!B && B.phase === 3 && !B.feeds[0]; }, talk() { crownGateSay('hollow_ghost', 'An iron grille walls off the west winch feed. The bars are much too close to squeeze through.'); } },
    { name: 'Fan Sign', x: 1365, y: 460, w: 50, h: 120, hint: 'Fan (Q: Slow Tick)', cond: () => { const B = crownS.boss; return !!B && B.phase === 3 && !B.feeds[2]; }, talk() { crownGateSay('tangle_slow', 'A whirling fan guards the east winch feed. Its blades are a blur.'); } },
  ],
  set3d(K) {
    crownStorm(K, { x1: -1500, x2: 3200, cy: 0, cloudSpan: 600, clouds: 12, seaY: 3600, harbor: 800, harborZ: -3600, harborS: 3 });
    // the round storm deck, its rim and railing
    // (its top is the ground line, a hair above the engine's own floor slab so the round deck is what you see; matte, so the
    // storm light does not burn a white patch into it)
    K.cyl({ x: 800, y: 489.6, z: -190, r: 1100, h: 30, seg: 48, col: '#5a5a76', metal: 0.15, rough: 0.9 });
    K.torus({ x: 800, y: 460, z: -190, r: 1100, t: 10, ...crownBr({}), rx: Math.PI / 2 });
    // the near railing stands well forward of the walking line, so on screen it runs below everyone's feet, not across their legs
    crownRail(K, -190, 1790, 460, 270, { gap: 110, h: 40 });
    for (let a = 0; a < 16; a++) { const x = 800 + Math.cos(a / 16 * TAU) * 1050, z = -190 + Math.sin(a / 16 * TAU) * 300; if (z > 60) continue; K.cyl({ x, y: 460, z, r: 6, h: 50, ...crownBr({}) }); }
    // the three great vanes over the sails (they jam when hit)
    const vanes = CROWN_SAILS.map((x, i) => crownVane(K, { x, y: 150, z: -160, s: 1.25, spd: 3.6, mastH: 320, speedFn: () => { const B = crownS.boss; return B && B.jam[i] ? 0 : 1; } }));
    // sails on pivots with angle dials
    const sails = CROWN_SAILS.map((x) => { const g = K.group({ x, y: 400, z: -20, dynamic: true }); K.extrude({ parent: g, pts: [[-6, -70], [6, -70], [40, 60], [-40, 60]], d: 4, mat: M3.std(CROWN3.canvas, { rough: 0.95, side: THREE.DoubleSide }) }); K.box({ parent: g, x: 0, y: 64, w: 6, h: 140, d: 6, col: CROWN3.brass, metal: 0.7 }); K.cyl({ x, y: 470, z: -20, r: 20, h: 14, ...crownIr({}) }); return g; });
    // lightning rods with cables; their bolts
    const rods = CROWN_RODS.map(([x, y], i) => { K.cyl({ x, y, z: -40, r: 9, rt: 3, h: 170, col: '#e0904a', metal: 0.6, rough: 0.3 }); K.sphere({ x, y: y - 172, z: -40, r: 10, col: '#ffb070', metal: 0.5, glow: 0.6 }); K.cyl({ x, y, z: -40, r: 22, h: 14, ...crownBr({ rough: 0.7, metal: 0.4 }) }); K.glow({ x, y: y - 172, z: -30, r: 50, col: '#ffb070', opacity: 0.5, pulse: 4 }); const cab = K.rope({ pts: [[x, y - 40, -40], [x + 30, y - 10, -10], [x + 50, y + 2, 20]], r: 2.5, col: '#3a3a44', dynamic: true }); return cab; });
    const ground = CROWN_RODS.map(([x, y], i) => K.box({ x: x + 50, y: y + 2, w: 24, h: 6, d: 24, z: 20, col: '#ffd25a', metal: 0.7, glow: 0.6, when: () => crownS.boss && crownS.boss.clip[i] }));
    const T3 = THREE, boltMat = M3.basic('#f0f6ff', { fog: false }); boltMat.toneMapped = false;
    const boltPts = []; for (let i = 0; i <= 8; i++) boltPts.push([(M3.hsh(i * 3.3) - 0.5) * 50, -i * 90]);
    const bolt = K.extrude({ pts: [...boltPts.map(([a, b]) => [a - 7, b]), ...boltPts.slice().reverse().map(([a, b]) => [a + 7, b])], d: 4, mat: boltMat, cast: false, recv: false }); bolt.userData.dynamic = true; bolt.visible = false;
    const ring = K.torus({ x: 0, y: 0, z: 0, r: 70, t: 7, mat: M3.basic('#c8e0ff', { add: true, opacity: 0.9 }), rx: Math.PI / 2, dynamic: true, cast: false }); ring.visible = false;
    const pillar = K.cyl({ x: 0, y: 0, z: 0, r: 40, h: 1, seg: 16, open: true, mat: M3.basic('#9fc8ff', { add: true, opacity: 0.18 }), dynamic: true, cast: false, recv: false }); pillar.material.depthWrite = false; pillar.visible = false;
    // Vex's dais, the winch capacitor beneath, her gauntlet glow
    // (the drum now stands behind the walking line with the platform reaching forward over it, and its two winches flank it
    // at the back: nothing solid is left between the player and the camera under the dais)
    K.cyl({ x: 800, y: 460, z: -104, r: 70, rt: 64, h: 124, ...crownIr({}) });
    K.cyl({ x: 800, y: 336, z: -52, r: 98, h: 6, seg: 32, ...crownIr({ col: CROWN3.dark }) });
    K.torus({ x: 800, y: 330, z: -40, r: 94, t: 5, ...crownBr({}), rx: Math.PI / 2 });
    crownDrum(K, { x: 894, y: 460, z: -96, s: 1.3, col: '#b090ff', glow: 1.1 }); crownDrum(K, { x: 706, y: 460, z: -96, s: 1.3, col: '#b090ff', glow: 1.1 });
    const gaunt = K.glow({ x: 830, y: 270, z: 30, r: 60, col: '#9fd0ff', opacity: 0.9, pulse: 7 });
    // the three winch feeds (pipes into the dais); they go dark when closed
    const feedGlow = CROWN_FEEDS.map(([x, y, col], i) => {
      const py = i === 1 ? y - 30 : y - 60;
      crownPipe(K, i === 1 ? [[x, py, -120], [x, 200, -100], [800, 300, -70]] : [[x, py, -100], [(x + 800) / 2, py - 40, -100], [800, 400, -104]], { r: 16, col: '#8a8a9a' });
      K.box({ x, y, w: 60, h: 90, d: 60, z: -100, ...crownIr({}) }); K.torus({ x, y: y - 110, z: -60, r: 22, t: 4, col: '#e8524a', metal: 0.5 });
      return K.glow({ x, y: py, z: -70, r: 90, col, opacity: 0.8, pulse: 4, when: () => !(crownS.boss && crownS.boss.feeds[i]) });
    });
    // the grille in front of the west feed (ghost through it)
    const gr = K.group({ x: 198, y: 0, when: () => !(crownS.boss && crownS.boss.feeds[0]) }); for (let z = -200; z <= 100; z += 30) K.cyl({ parent: gr, x: 0, y: 460, z, r: 3, h: 270, col: '#6a6a7a', metal: 0.7 }); K.box({ parent: gr, x: 0, y: 196, w: 10, h: 10, d: 320, z: -50, col: '#6a6a7a', metal: 0.7 });
    // hook rings for the high feed and the high rod
    for (const [hx, hy] of CROWN_HOOKS_STORM) { K.torus({ x: hx, y: hy, z: 0, r: 20, t: 5, ...crownBr({}) }); K.cyl({ x: hx, y: hy - 18, z: 0, r: 2, h: 80, col: '#8a90a8', metal: 0.8 }); K.glow({ x: hx, y: hy, z: 10, r: 50, col: '#ffd99a', opacity: 0.5, pulse: 3 }); }
    for (const [x1, x2, y] of [[1080, 1230, 140], [730, 870, 110], [990, 1080, 350]]) crownRail(K, x1 + 8, x2 - 8, y, -50, { gap: 50, h: 30 });
    // small deck signs: what to click for a quick power swap during the fight
    for (const [x, text] of [[660, 'HOOK'], [1105, 'HOOK'], [1365, 'FAN']]) crownDeckSign(K, x, text);
    // the fan guarding the east feed is the rotor hazard; its housing
    K.torus({ x: 1440, y: 300, z: -40, r: 196, t: 10, ...crownIr({}) });
    crownLamp(K, { x: 400, y: 260, z: -120, light: true, int: 1.2, dist: 700 }); crownLamp(K, { x: 1200, y: 260, z: -120, light: true, int: 1.2, dist: 700 });
    K.light({ x: 800, y: 250, z: 120, col: '#a8c4ff', int: 1.2, dist: 700 });
    crownRain(K, { x1: -300, x2: 1900, y1: -100, y2: 560, z1: -500, z2: 220, n: 700 });
    // the all-clear signal: eight ribbons streaming out from the Gauntlet (after the reveal)
    const rib = K.group({ x: 800, y: 260, z: 0, dynamic: true }); const ribs = [];
    const rcols = ['#7fd6ff', '#7affe0', '#e8f4ff', '#d6b8ff', '#c8a0ff', '#ffe066', '#ffb060', '#9affc8'];
    for (let i = 0; i < 8; i++) { const m = K.box({ parent: rib, x: 0, y: 0, w: 900, h: 10, d: 4, col: rcols[i], glow: 2.5, cast: false }); m.geometry.translate(450, 0, 0); m.rotation.z = -0.2 - i * 0.39 + Math.PI * 0.1; m.rotation.y = (i % 2 ? 0.4 : -0.4); ribs.push(m); }
    // Pim's rickety little Kitefish
    const pimKf = crownKitefish3d(K, { x: 0, y: 0, z: -40, s: 0.6, bob: false });
    K.anim((t, dt) => {
      const B = crownS.boss;
      sails.forEach((g, i) => { const a = (B ? B.sails[i] : 0) * Math.PI / 180; g.rotation.z += (-a - g.rotation.z) * Math.min(1, dt * 8); });
      vanes.forEach((v, i) => { v.hub.children.forEach(() => { }); });
      rods.forEach((cab, i) => { const on = B && B.clip[i]; cab.position.set(0, on ? 0 : 0, 0); cab.visible = !(B && B.spent[i]); });
      bolt.visible = !!(B && B.bolt); if (B && B.bolt) { bolt.position.set(B.bolt.x, -(B.bolt.y), -20); bolt.scale.y = 1 + Math.random() * 0.2; }
      ring.visible = pillar.visible = !!(B && B.strike); if (B && B.strike) { pillar.scale.y = 700; pillar.position.set(B.strike.x, -(B.strike.y - 350), 0); pillar.material.opacity = 0.12 + 0.1 * Math.sin(t * 24); ring.position.set(B.strike.x, -(B.strike.y - 4), 10); const s = 0.6 + (1.3 - B.strike.t) * 0.5; ring.scale.set(s, s, s); ring.material.opacity = 0.4 + 0.4 * Math.sin(t * 20); }
      gaunt.material.opacity = B && B.stun > 0 ? 0.2 : 0.9;
      const r = crownS.ribbons || 0; rib.visible = r > 0; if (r > 0) { rib.rotation.z = t * 0.3; ribs.forEach((m, i) => { m.scale.x = Math.min(1.6, r * 0.8); }); }
      const pf = crownS.pimFly || 0; pimKf.visible = pf > 0; if (pf > 0) { const u = Math.min(1, pf / 2.2); pimKf.position.set(lerp(-300, 220, u), -(lerp(120, 450, u * u) + Math.sin(t * 9) * 6 * (1 - u)), -40); pimKf.rotation.z = Math.sin(t * 7) * 0.12 * (1 - u); }
    });
  },
};
function crownReveal() {
  bossBar(null); setMusic('crown');
  const B = crownS.boss || {}; const nohit = (B.hits || 0) === 0;
  if (crownS.rematch) { if (nohit) badge('crown_calm'); cutscene([{ say: [['Corvina', nohit ? 'Not a scratch on you! Ha! You’d have made a terrifying sky-pirate.' : 'Well fought. Again sometime? Bring snacks.', { mood: 'happy' }]] }], () => { crownS.rematch = false; goScene('crown_party', { x: 700, y: 460 }); }); return; }
  if (nohit) badge('crown_calm');
  if (!has('crown_line')) give('crown_line', true);   // the proof she can't argue with is always in the hero's hands here
  const hasLog = S.saga && S.saga.includes('hub_logbook');
  // Pim's logbook, read aloud word for word as it reads in the harbor (hub.js, SAGA.hub_logbook)
  const logLines = [['me', '“Day 1. The Squall took Corvina’s kite. Her tow-line SNAPPED. I was holding it.”'], ['me', '“Nobody cut it. Nobody let go.”'], ['me', '“Day 2. Rowed out at first light. I will row out every morning at first light until I find her.”'], ['me', '“Day 211. The harbor master says to stop looking. I said no.”'], ['me', '“Day 365. One whole year of mornings. Still nothing.”'], ['me', '“Corvina, if you ever read this: the line snapped. We looked. I looked. Come home.”']];
  const steps = [
    { cam: 800, t: 0.6 },
    { say: [[null, 'The Gauntlet sputters and dies. Vex sinks to one knee on her dais. The storm around the deck falters, as if it’s holding its breath.']] },
    { say: [['Captain Vex', 'Thirty years. Thirty years I’ve been the storm. Do you know why?', { mood: 'sad' }],
      ['Captain Vex', 'In the Great Squall, my Kitefish was being towed home on a line. Driftwind Harbor held the other end.'],
      ['Captain Vex', 'And then the line went slack. They CUT me loose, to save their own boats. I drifted for nine days.', { mood: 'angry' }],
      ['Captain Vex', 'I swore I’d never need a harbor again. So I built one that needs ME.'],
      ['Captain Vex', 'I even took my own rider’s mark, the gust in a ring, and made it a pirate flag.'], ['Captain Vex', 'So they would know who was coming.']] },
    // she has always believed it was cut or let go. Her own stub is frayed, but thirty years of worrying at it explains that to her.
    // Only the two halves together prove it: a rope cannot snap unless someone is pulling on both ends.
    { say: [{ choices: [['Show her Pim’s tow-line', []]] }, [null, 'You hold out the coil of Kestrel braid. Its torn end flutters in the wind like a paintbrush.'],
      ['Captain Vex', '...That’s the other half. Of MY line.', { mood: 'sad' }],
      ['me', 'Look at the end. A knife would leave it clean and straight. This was pulled apart, strand by strand.'],
      ['Captain Vex', 'Rope frays. Mine has been fraying for thirty years.', { mood: 'angry' }],
      [null, 'You hold Pim’s end against the frayed stub knotted round her glove.'], [null, 'Long strand to short. Short to long. The two ends fit together like puzzle pieces.'],
      ['me', 'It broke in the middle. And a rope can’t snap unless somebody is pulling on BOTH ends.'],
      ['me', 'If they had let go, you would have the whole rope, not a stub. Somebody held on. As hard as they could.'],
      ['Captain Vex', 'It wasn’t cut. It... snapped. And someone was still holding on.', { mood: 'wow' }]] },
  ];
  if (hasLog) steps.push({ say: [{ choices: [['Read her Old Pim’s logbook', []]] }, [null, 'You open the old logbook from Pim’s sea chest and read aloud.'], ...logLines, ['Captain Vex', 'Pim. Little Pim, the dockhand boy. He... looked for me? Every morning?', { mood: 'sad' }]] });
  else steps.push(
    { say: [[null, 'A rattling, wheezing sound comes from over the deck rail. A tiny, patched-up Kitefish, flying lopsided...']] },
    { do: () => { crownS.pimFly = 0.01; }, sfx: 'whoosh' },
    { wait: 2.4 },
    { say: [['Old Pim', 'Corvina.'], ['Captain Vex', '...Pim? Little Pim, the dockhand boy?', { mood: 'wow' }],
      ['Old Pim', 'Not so little anymore. Not so young, either. I borrowed Juno’s practice Kitefish. Don’t tell her.'],
      ['Old Pim', 'The line snapped, Corvina. I was holding it. It burned right through my hands.'],
      ['Old Pim', 'I rowed out every morning at first light, for a whole year. I only stopped when the harbor master took my oars away.', { mood: 'sad' }]] });
  steps.push(
    { say: [['Captain Vex', 'I was so sure. I was so ANGRY. For thirty years I thought the whole world let go of me.', { mood: 'sad' }],
      ['me', 'Nobody let go. The line broke. And they kept looking.'],
      ...(S.voyages?.crown?.ending != null ? [['me','Your lamp. Number nineteen. Star in the glass. Pim signed it out every morning to look for you.'],['Captain Vex','I bought it at a dock sale. I thought the light felt familiar.']] : []),
      { wait: 1.0 },
      ['Captain Vex', '...Then get me a signal lamp. Two greens. We’re sending them home.']] },
    { photo: 'The truth, at last' },
    { do: () => { crownS.ribbons = 0.01; }, sfx: 'magic', flash: '#ffffff', shake: [8, 1.2] },
    { say: [[null, 'Corvina throws the winch into reverse. Pearl’s green lights come on. Eight bright pennants stream out to sea as the boats settle gently into the waves.']] },
    { wait: 1.0 },
    { do: () => { crownS.ribbons = 0; }, sfx: 'crack', shake: [18, 1.5], flash: '#ff6a4a' },
    { say: [[null, 'CRRRRACK. The whole deck lurches. Somewhere deep below, metal groans.'],
      ['Captain Vex', 'The rack’s split the keel! We’ve got seconds before the hull breaks apart!'],
      ...(F('crown_tock_down') ? [['me', 'Ratchet knew! He said it would fall on the harbor!']] : []),
      ['Captain Vex', 'Not while I’m at the helm. I’ll hold her steady and steer her out over the open sea.'],
      ['me', 'Come with us!'],
      ['Captain Vex', 'Someone has to hold the line this time. RUN, hero! Down through the lower ring! Your captain is coming for you!', { mood: 'happy' }]] },
    { card: ['Chapter 5', 'The Fall of the Stormcrown'] },
    { do: () => { setF('crown_boss_won'); setF('crown_reveal'); crownS.pimFly = 0; goScene('crown_collapse', { x: 160, y: 460 }); } },
  );
  cutscene(steps);
}

// ============================================================
// The escape: run down the collapsing Stormcrown, then the last leap
// ============================================================
const CROWN_CPS = [160, 1600, 2780, 3620];
function crownChaseStart() {
  crownS.chase = { t0: T, cp: 0, lastX: P.x, leap: null };
  setMusic('crown_chase');
  startChase({ x: P.x - 600, speed: crownS.trial ? 250 : 225, accel: 5, max: crownS.trial ? 315 : 300, gap: 640, reach: 40, end: 4870, onEscape: crownLastLeap,
    onCaught() { const c = crownS.chase; const x = CROWN_CPS[c.cp]; sfx('hurt'); toast('The collapse caught up! Back to the last safe spot...'); P.x = x; P.y = crownCpY(x); P.vx = 0; P.vy = 0; lastEntry = { x, y: P.y }; STORY.chase.x = x - 560; STORY.chase.t = 0; c.lastX = x; snapCamera(); return true; } });
}
function crownCpY(x) { return x === 2780 ? 420 : x === 3620 ? 260 : 460; }
function crownLastLeap() {
  const el = (T - crownS.chase.t0);
  crownS.chase.leap = { t: 0 };
  slowTime(1.6, 0.4);
  cutscene([
    { do: () => { crownS.leapOn = 1; }, sfx: 'whoosh' },
    { until: () => !crownS.leapOn },
    { photo: 'The last leap!' },
    { say: [['Captain Wren', 'GOTCHA! Ha HA! Who’s a brave fish? Who’s a brave HERO?', { mood: 'happy' }], ['Juno', 'We patched her fin with Tamsin’s spare canvas! Tamsin says you still owe her a kite.', { mood: 'happy' }],
      ...(crownS.trial ? [] : [['Brine', 'We made it! I KNEW we’d make it. Bramble, stop crying.'], ['Bramble', 'Happy tears!', { mood: 'happy' }]])] },
    () => { if (el < 22) badge('crown_stormrun'); if (crownS.trial) toast(`Storm Run time: ${el.toFixed(1)} seconds${el < 22 ? '. Storm Runner!' : '. Under 22 earns the badge!'}`); },
    ...(crownS.trial ? [{ do: () => { crownS.trial = false; goScene('crown_party', { x: 700, y: 460 }); } }] : [
      { say: [[null, 'Behind you, the Stormcrown groans out over the open sea. Its vanes slow. Its glow softens from storm-blue to gold. Gently, so gently, it settles onto the water like a giant tired bird.'],
        ['Captain Wren', 'She did it. Vex steered it clear of the harbor.'],
        ['Juno', 'Her cape’s snagged in the wind! She’s going out to sea!'],
        ['me', 'Get me to the dock. I’ve got the other end of her line.']] },
      { do: () => { setF('crown_escaped'); setF('crown_tow_pending'); stopChase(); goScene('crown_party', { x: 700, y: 460 }); } },
    ]),
  ]);
}
function crownCollapseHazards() {
  const pursuer = hazard({ x: 0, y: 460, update() { this.x = STORY.chase ? STORY.chase.x : -800; },
    draw(c) { if (r3Active()) return; c.fillStyle = 'rgba(30,26,60,.92)'; c.fillRect(this.x - 900, 0, 900, 540); for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(70,64,120,.9)'; circ(c, this.x - 20 + Math.sin(T * 3 + i) * 20, 60 + i * 80, 50); c.fill(); } },
    model3d(K, h) {
      const g = K.group({ x: 0, y: 0 });
      const puffs = []; for (let i = 0; i < 14; i++) { const m = K.sphere({ parent: g, x: -60 - (i % 3) * 120, y: -40 - i * 40, z: -200 + (i % 4) * 90, r: 80 + (i % 3) * 30, ico: 2, col: i % 3 === 0 ? '#6a4a8a' : i % 2 ? '#3a3060' : '#4a3a70', rough: 1 }); puffs.push([m, m.position.clone(), i]); }
      for (let i = 0; i < 5; i++) K.glow({ parent: g, x: -30 - i * 40, y: -60 - i * 110, z: 60, r: 140, col: i % 2 ? '#ff7a4a' : '#b08aff', opacity: 0.5, pulse: 6 + i });
      const deb = []; for (let i = 0; i < 10; i++) { const m = K.box({ parent: g, x: -40 - i * 30, y: -100 - i * 30, z: -100 + (i % 3) * 80, w: 30 + (i % 3) * 20, h: 14, d: 40, ...crownIr({}) }); deb.push([m, i]); }
      K.glow({ parent: g, x: -80, y: -260, z: 40, r: 300, col: '#6a5aff', opacity: 0.45, pulse: 5 });
      return (t) => { for (const [m, p, i] of puffs) m.position.set(p.x + Math.sin(t * 2 + i) * 30, p.y + Math.cos(t * 1.7 + i) * 20, p.z); for (const [m, i] of deb) { m.rotation.set(t * (1 + i * 0.3), t * 0.7, t * (0.5 + i * 0.2)); m.position.y = (100 + i * 30) + Math.sin(t * 3 + i) * 40; } };
    } });
  const gears = [2920, 3110, 4520].map((x, i) => hazard({ x, y: 0, ph: i * 1.3, st: 0, update(dt) {
      this.ph += dt; const c = this.ph % 3.2; this.st = c < 1.8 ? 0 : c < 2.4 ? 1 : 2;
      const fl = x > 4000 ? 380 : 420;
      this.y = this.st === 2 ? lerp(-60, fl - 30, Math.min(1, (c - 2.4) / 0.4)) : -60;
      if (this.st === 2 && hitCircle(x, this.y, 30)) { hurt(x - 40, 0.8); }
    },
    draw(c) { if (r3Active()) return; if (this.st === 1) { c.fillStyle = 'rgba(255,90,90,.35)'; ell(c, x, 420, 40, 10); c.fill(); } if (this.st === 2) { c.save(); c.translate(x, this.y); gearShape(c, 0, 0, 30, 10, T * 6, '#c9a24a'); c.restore(); } },
    model3d(K, h) { const g = K.group({ x: 0, y: 0 }); const gr = crownGear(K, { x: 0, y: 0, z: 0, r: 34, teeth: 10, spd: 6 }); g.add(gr); const warn = K.torus({ x: 0, y: 0, z: 0, r: 36, t: 3, mat: M3.basic('#ff5a5a', { add: true, opacity: 0.7 }), rx: Math.PI / 2, dynamic: true }); return (t, dt, hh) => { gr.visible = hh.st === 2; warn.visible = hh.st === 1; warn.position.y = -((x > 4000 ? 380 : 420) - hh.y); }; } }));
  return [pursuer, ...gears];
}
SCENES.crown_collapse = {
  id: 'crown_collapse', island: 'crown', name: 'The Collapsing Ring', w: 5300, h: 540, ground: 'metal', floorZ: [-300, 140], music: 'crown_chase',
  grounds: [[0, 620, 460], [780, 1200, 460], [1560, 1950, 460], [1950, 2250, 400], [2250, 2550, 340], [2750, 3400, 420], [4350, 4900, 380]],
  plats: [{ x: 1240, y: 440, w: 100, s: 'metal', crumble: 0.3 }, { x: 1390, y: 430, w: 100, s: 'metal', crumble: 0.3 },
    { x: 3420, y: 430, w: 90, s: 'spring', bounce: 1300 }, { x: 4990, y: 470, w: 150, s: 'metal', model3d() { }, draw() { } }, { x: 3550, y: 260, w: 500, s: 'metal' }, { x: 4050, y: 260, w: 75, s: 'metal', crumble: 0.25 }, { x: 4125, y: 260, w: 75, s: 'metal', crumble: 0.25 }],
  walls: [{ x1: 1740, x2: 1770, top: 400, show3d: true }],
  env3d: { sky: ['#0a0820', '#3a1a4a', '#c0584a'], fog: ['#3a2040', 1400, 7600], sun: ['#ffb8a0', 1.6, [-0.3, 0.8, 0.5]], hemi: ['#c09ae0', '#3a2030', 1.25], bloom: [0.7, 0.65, 0.72] },
  bg: crownBg2D('storm'),
  onEnter() {
    crownS.leapOn = 0; projectiles = [];
    if (!crownS.trial && F('crown_escaped')) { crownLater(() => goScene('crown_party', { x: 1700, y: 460 }), 200); return; }
    crownLater(() => { if (scene.id !== 'crown_collapse') return;
      if (crownS.trial) { say([['Bramble', 'Storm Run practice! The old lower ring still crumbles beautifully. Ready? GO!']], crownChaseStart); return; }
      say([[null, 'The lower ring of the Stormcrown is tearing itself apart behind you. Run right! Don’t stop!']], crownChaseStart); }, 400);
  },
  onExit() { stopChase(); },
  update(dt) {
    crownExpectTick(dt); crownZipTick(dt);
    const c = crownS.chase; if (!c) return;
    for (let i = CROWN_CPS.length - 1; i > c.cp; i--) if (P.x > CROWN_CPS[i] && P.onGround) { c.cp = i; lastEntry = { x: CROWN_CPS[i], y: crownCpY(CROWN_CPS[i]) }; break; }
    if (STORY.chase && P.x < c.lastX - 250) { STORY.chase.x = P.x - 560; STORY.chase.t = 0; }
    c.lastX = P.x;
    if (crownS.leapOn) { const L = c.leap; L.t += dt; const u = Math.min(1, L.t / 1.3); P.x = lerp(4880, 5060, u); P.y = lerp(380, 470, u) - Math.sin(u * Math.PI) * 160; P.vx = 0; P.vy = 0; P.facing = 1; if (u >= 1) { crownS.leapOn = 0; sfx('land'); } }
  },
  onPower(id) { if (id === 'cove_grapple') { toast('No time for hooks! RUN!'); return true; } return crownScenePower(id, []); },
  over2d(c) { const ch = crownS.chase; if (crownS.trial && ch && !crownS.leapOn) { const el = T - ch.t0; c.save(); c.font = '800 24px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.lineWidth = 5; c.strokeStyle = INK; const tx = cam.x + W / 2; c.strokeText(`⏱ ${el.toFixed(1)}s`, tx, cam.y + 120); c.fillStyle = el < 22 ? '#fff6e0' : '#ff8a8a'; c.fillText(`⏱ ${el.toFixed(1)}s`, tx, cam.y + 120); c.restore(); } },
  hazards: () => crownCollapseHazards(),
  actors: [],
  pickups: [{ key: 'crown_xc1', coin: 10, x: 2400, y: 280 }, { key: 'crown_xc2', coin: 10, x: 3800, y: 200 }, { key: 'crown_xc3', coin: 10, x: 4600, y: 320 }],
  set3d(K) {
    crownStorm(K, { x1: -1500, x2: 6800, cy: 0, cloudSpan: 500, clouds: 16, seaY: 3000 });
    K.glow({ x: 5600, y: 300, z: -3000, r: 1400, col: '#ff9a6a', opacity: 0.35 });
    // the ring's outer wall behind, cracking; broken girders; sparks
    K.box({ x: 2650, y: 640, w: 5600, h: 420, d: 30, z: -300, col: '#4a4c66', tex: 'metal', tile: 140, metal: 0.4 });
    for (let x = 0; x < 5300; x += 230) { const b = K.box({ x, y: 640, w: 24, h: 420 + (M3.hsh(x) * 120 | 0), d: 40, z: -280, ...crownBr({ rough: 0.45 }) }); b.rotation.z = (M3.hsh(x * 3) - 0.5) * 0.25; }
    for (let i = 0; i < 9; i++) crownBreach(K, { x: 300 + i * 560, y: 300 + (i % 3) * 30, r: 50 + (i % 2) * 20, z: -300 });
    for (let i = 0; i < 8; i++) K.glow({ x: 300 + i * 650, y: 240, z: -260, r: 180, col: '#ff8a5a', opacity: 0.35, pulse: 3 + i });
    for (const [a, b] of [[620, 780], [1200, 1560], [2550, 2750], [3400, 4350], [4900, 5300]]) { for (let k = 0; k < 3; k++) { const x = a + (b - a) * (k + 0.5) / 3, bm = K.box({ x, y: 520 + k * 20, w: 120, h: 12, d: 60, z: -80 + k * 40, ...crownIr({}) }); bm.rotation.z = (k - 1) * 0.6; } K.motes({ x1: a, x2: b, y1: 300, y2: 700, z1: -150, z2: 50, n: 30, size: 6, col: '#ffb070', kind: 'rise' }); }
    crownRail(K, 0, 610, 460, -60, {}); crownRail(K, 790, 1190, 460, -60, {}); crownRail(K, 2760, 3390, 420, -60, {}); crownRail(K, 4360, 4890, 380, -60, {});
    for (const x of [400, 1400, 2400, 3900]) crownLamp(K, { x, y: 200, z: -200, light: true, int: 1.1, dist: 700, flicker: true, col: '#ffb080' });
    // the spring vent: a steam jet that launches you to the upper deck
    K.motes({ x1: 3420, x2: 3510, y1: 120, y2: 430, z1: -30, z2: 30, n: 30, size: 10, col: '#e8f0ff', kind: 'rise' });
    // Wren's Kitefish waiting past the edge
    crownKitefish3d(K, { x: 5070, y: 500, z: -10, s: 1.1, bobAmp: 8 });
    K.light({ x: 5070, y: 350, z: 140, col: '#ffd8a0', int: 1.4, dist: 600 });
    crownRain(K, { x1: -300, x2: 5600, y1: -100, y2: 560, z1: -280, z2: 220, n: 1100 });
  },
};

// ============================================================
// ENDING — the harbor celebration, the new plaque, a title, the stamp
// ============================================================
// Guests from the eight islands: for each, the friend who can really be there (alive today, free, and on the hero's side),
// found by name in that island's own scenes so they look the same, each with a line of their own.
const CROWN_GUESTS = {
  cove: ['Nell Starling', 'The tide came in right on the bell tonight, partner! Case closed. Biggest case EVER.'],
  moss: ['Tansy Glimmer', 'The hatchlings blinked all the way here. Look in my sleeve!'],
  frost: ['Professor Thistlecog', 'Nimbus logged a perfect breeze at dusk, Sky Pilot. I checked it three times. Then I had a cocoa.'],
  comet: ['Conductor Bellweather', 'The Comet Line ran four minutes EARLY tonight. A tailwind! And I don’t mind one bit.'],
  hollow: ['Ivy Hollowmoor', 'The fog lifted over Hollowmoor, and the Starwell is shining! Lady Elspeth sends her love.'],
  volt: ['Fizz', 'I’ve got four volunteers for rescue duty. You might recognize their mug shots.'],
  colossus: ['Kip', 'The Warden sent a sapling. It’s his idea of a small gift. Can I borrow a crane?'],
  tangle: ['Ottilie', 'I got your thank-you note last Tuesday. I waited until tonight to open it.'],
};
// The night ferry can carry one message upstream. The reply comes through
// the very pipe Vex opens in the last phase, even after a save and reload.
const CROWN_RETURN = {
  cove: [1, 'We tied a boot to the clapper. Listen for that little squeak.', 'BONG. Squeak. A single rubber boot sails out of the pipe and wedges in the valve.'],
  moss: [0, 'I put out the lamps. You’ll know why when you see the first little light.', 'A moonmoth slips between the bars. A thousand more follow. The valve closes under the weight of their wings.'],
  frost: [2, 'Nimbus has a very local cold front ready. About six inches across.', 'One tiny snowcloud sails out. The wheel ices over. In the sudden quiet, someone sneezes.'],
  comet: [1, 'I’ve issued a ticket for a parcel. One way. Absolutely no refunds.', 'A mail sack thumps onto the valve and drags the handle down. Stamped on the canvas in red ink, RETURN TO SENDER.'],
  hollow: [0, 'Lady Elspeth says she can do one last haunting. No cameras, please.', 'A white glove passes through the bars, turns the valve and gives a little wave.'],
  volt: [2, 'I have a jar of green stuff. I asked him nicely. He said yes.', 'A green hand oozes through the pipe and stops the fan. “GLOOP FIX DRAFT!”'],
  colossus: [0, 'He says he’ll only use one finger. I’ve asked him to use the little one.', 'A single low note shakes the grille. The wheel turns by itself. Somewhere very far away a giant giggles.'],
  tangle: [2, 'I wound the second hand backwards. Give it a minute. Or take one.', 'For one minute the fan spins backwards, drawing the wind straight out of the pipe. The wheel clicks shut.'],
};
const CROWN_VALVES = ['west grille', 'upper hook', 'east fan'];
function crownReturnMail() {
  const sent = getF('crown_signal_sent');
  if (sent && CROWN_RETURN[sent]) return '<p class="goal">' + esc(CROWN_GUESTS[sent][0] + ' turned the ' + CROWN_VALVES[CROWN_RETURN[sent][0]] + ' against Vex. The winch slowed just in time.') + '</p>';
  if (!F('hub_rescue') || F('crown_boss_won') || F('crown_vex_down') || S.stamps.includes('crown') || crownS.boss?.phase >= 3) return '';
  const islands = S.stamps.filter(id => CROWN_RETURN[id]);
  if (!islands.length) return '<p>Earn an island stamp and the pilots can carry a message for you.</p>';
  const pick = getF('hub_return');
  return `<p class="eyebrow">One letter upstream</p>
    <p class="goal">Quill missed a service hatch under Pier Six. The night ferry can slip a letter through. Ask a friend to reverse one of Vex’s valves when she opens it. You can change your mind until then.</p>
    <div class="encores">${islands.map(id => `<button class="btn" aria-pressed="${id === pick}" data-signal="${id}"><span>${esc(ISLANDS[id].name)}</span>${id === pick ? '✓ ' : ''}${esc(CROWN_GUESTS[id][0])} · ${CROWN_VALVES[CROWN_RETURN[id][0]]}</button>`).join('')}</div>
    ${islands.includes(pick) ? `<p class="goal">“${esc(CROWN_RETURN[pick][1])}” — ${esc(CROWN_GUESTS[pick][0])}</p>` : ''}`;
}

function crownOpenValves(B) {
  B.phase = 3; B.atk = 2.5; B.strike = null;
  const pick = getF('crown_signal_sent') || getF('hub_return');
  const reply = !crownS.rematch && F('hub_rescue') && S.stamps.includes(pick) && CROWN_RETURN[pick];
  const lines = [['Captain Vex', 'Three pressure lines to my Gauntlet. I can hoist the whole fleet with one hand!', { mood: 'angry' }]];
  if (reply) {
    const [i, , payoff] = reply;
    B.feeds[i] = true;
    bossHit(1);
    setF('crown_signal_sent', pick);
    lines.push([null, payoff], ['me', 'That’s ' + CROWN_GUESTS[pick][0] + '! The ' + CROWN_VALVES[i] + ' is shut. The cable’s going slack!'],
      ['Captain Vex', 'The night ferry. Quill swore he’d seen to that.']);
  }
  const signs = ['Grille · Ghost Step', 'Upper valve · Anchor Grapple', 'Fan · Slow Tick'];
  lines.push([null, 'Shut the open feeds to cut the wind to her Gauntlet!'], [null, signs.filter((_, i) => !B.feeds[i]).join('   /   ')],
    [null, 'Switch powers in your Journal or tap a sign on deck for a quick swap.']);
  crownLater(() => { if (crownS.boss === B && B.phase === 3) say(lines); }, 300);
}

function crownFriendFor(id) {
  const I = ISLANDS[id], G = CROWN_GUESTS[id]; if (!I || !G) return null;
  for (const sid of Object.keys(SCENES)) {
    if (SCENES[sid].island !== id) continue;
    for (const a of SCENES[sid].actors || []) {
      if (!a || a.name !== G[0]) continue;
      let look = null; try { look = a.look; } catch (e) { }
      if (look && typeof look === 'object') return { name: a.name, look, island: I.name, line: G[1] };
    }
  }
  return null;
}
function crownFriendActors() {
  const out = [];
  CROWN_STORY.forEach((id, i) => {
    const f = crownFriendFor(id); if (!f) return;
    const x = [340, 2420, 2660, 3120, 3300, 3720, 3900, 4080][i];
    out.push({ name: f.name, x, y: 460, look: f.look, crownFriend: id, crownLine: f.line, voice: 0.9 + (i % 3) * 0.15, talk() { say([[f.name, f.line, { mood: 'happy' }]]); } });
  });
  return out;
}
// the plaques on Corvina's statue: the old one is the harbor's (hub.js, hubStatueRead); the new one is repeated there after the ending
const CROWN_PLAQUE_OLD = '*CORVINA KESTREL*\nFirst and finest rider of the Kitefish.\nShe flew where no one else dared.\nLost to the Great Squall, thirty summers ago.\n*“FLY HIGH, COME HOME.”*\nRaised by the grateful people of Driftwind Harbor.';
const CROWN_PLAQUE_NEW = '*CORVINA KESTREL*\nSky-rider. Sailmaker. Rope-twister.\nLost to the Great Squall.\nFound again, by a friend who never stopped looking,\nand a hero who wouldn’t let go.\n*“FLY HIGH, COME HOME.”*\n*WELCOME HOME.*';
// The whole homecoming is one cut scene, and nothing is saved while a cut scene runs. Its last step sets crown_done and gives
// the stamp, so the ending, the title, the last Island File and the stamp are saved together or not at all. Until crown_done
// is saved, entering the party (or talking to Wren) plays it again.
// At the last leap the chase ends. Save the rescue separately so a player
// who leaves the winch never has to run the collapsing ring again.
ISLANDS.crown.encore = crownTowPuzzle;
ISLANDS.crown.objective = () => {
  if (F('crown_tow_pending')) return 'Help Wren tow Corvina home.';
  if (F('crown_boss_won') || !F('crown_met_wren')) return crownGoal();
  if (!F('crown_launched')) return 'Build a kite that can climb the storm.';
  if (!F('crown_atrium_met')) return 'Reach the heart of the fortress.';
  if (!F('crown_gate_open')) return 'Break the seal on the lift · ' + crownSigils() + '/3';
  if (!F('crown_manifest')) return 'Bring all eight crews to safety at the Crown Lift.';
  if (!F('crown_pressure')) return 'Find a way to power the lift.';
  return 'Stop Vex before the hoist drops the fleet.';
};
function crownTowPuzzle() {
  const support = F('hub_rescue') ? 2 : 0;
  const signed = n => n > 0 ? '+' + n : String(n);
  return {
    title: 'The other end of the line', w: 740, h: 470, solveDelay: 1500,
    hint: 'Add the wave and your move to the tension. Stay within 1–5. Haul gains a length, easing gives one back.',
    init: () => ({ ...newTow(support), x: 488, last: 0 }),
    draw(c, st, t) {
      const done = st.beat === towWinds.length, wind = towWinds[st.beat] || 0;
      st.x += ((done ? 246 : 488 - 54 * st.length) - st.x) * (1 - Math.exp(-5 * (t - st.last))); st.last = t;
      crownStormBg(c, 740, 470, t, done);
      for (let i = 0; i < 75; i++) {
        const a = hash(i)*740, y = hash(i+43)*187;
        c.fillStyle = '#ffe3a994'; c.fillRect(a,y,2,2);
      }
      crownFort2D(c, 391, 142, .46, t, true);
      const x = Math.min(632, st.x), y = 186 + Math.sin(t * 3) * (done ? 2 : 7);
      c.fillStyle = vgrad(c,191,268,['#338eae','#142e57']); c.fillRect(0,191,740,80);
      for (let i = 0; i < 110; i++) {
        c.fillStyle = '#9bedf497'; c.fillRect(750-((i*79+t*60)%795), 193+hash(i)*68, 12+hash(i+1)*22, 2);
      }
      c.save(); c.translate(80,224); c.scale(.88,.88); drawKitefish(c,t,.8); c.restore();
      c.save(); c.translate(97,166); c.scale(.55,.55); drawAvatar(c,S.look,{t,facing:1,noShadow:true}); c.restore();
      c.save(); c.translate(x,y); c.rotate(Math.sin(t*2)*.08);
      c.beginPath(); c.moveTo(-91, -25); c.quadraticCurveTo(-72,-104,0,-78); c.quadraticCurveTo(72,-104,91,-25); c.lineTo(0,13); c.closePath(); fs(c,'#703aa1',3);
      c.beginPath(); c.moveTo(-91,-25); c.lineTo(0,8); c.lineTo(91,-25); c.strokeStyle='#ffc457'; c.lineWidth=4; c.stroke();
      c.scale(.7,.7); drawAvatar(c, fullLook(CROWN_LOOK.vex), {t,facing:-1,noShadow:true,mood:done ? 'happy':'wow'}); c.restore();
      c.beginPath(); c.moveTo(152,176); c.quadraticCurveTo((x + 152)/2, 180+(6-st.strain)*19,x-12,y-11);
      c.strokeStyle=INK; c.lineWidth=8; c.stroke(); c.strokeStyle='#ffdb8c'; c.lineWidth=4; c.stroke();
      rr(c,15,14,710,58,16); fs(c,'#10162d',2);
      hubPzText(c,'SWELLS',75,43,17);
      towWinds.forEach((w,i) => {
        const u = 153+i*45;
        circ(c,u,43,20); fs(c,i===st.beat ? '#ffce4b' : i<st.beat ? '#238973' : '#343858',2);
        hubPzText(c,i<st.beat ? '✓' : signed(w),u,43,17);
      });
      hubPzText(c, support ? 'Pilot assists   ' + st.assists : 'Kitefish crew',613,43,18,'#ffe6aa');
      rr(c,0,263,740,207,0); fs(c,'#101e38',0);
      hubPzText(c,'Tension  '+st.strain,85,295,20);
      for(let j=1;j<=5;j++){ rr(c,148+j*34,284,28,22,5); fs(c,j<=st.strain ? '#5fdac0' : '#284860',2); }
      hubPzText(c, done?'Safe!':'Swell  '+signed(wind),436,295,21,'#ffda73');
      hubPzText(c,'Gain  '+st.length+' / 2',622,295,20);
      hubPzText(c,st.message,370,340,18,'#fff4d8');
      towCommands.forEach((label,i)=>{
        const u=20+i*238, next=st.strain+wind+(i-1)*2;
        pzButton(c,u,376,222,48,label+'   '+signed((i-1)*2),false);
        hubPzText(c, done?'✓':'Tension → '+next,u+111,447,16,next>5||next<1?'#ff9c86':'#97edcf');
      });
    },
    click(x,y,st) {
      for(let i=0;i<3;i++) if(inRect(x,y,20+i*238,376,222,48)){
        const before=st.beat; towTurn(st,i-1); sfx(st.beat===before?'bong':'lever');
      }
    },
    check: st => st.beat === towWinds.length,
    onSolve() {
      setF('crown_tow_pending',false); setF('crown_held_fast');
      say([['Captain Vex','When that line came over the water, I thought I was back in the squall.'],
        ['me','I paid it out. Just enough to ride the wave.'],
        ['Captain Vex','Two tugs for “safe”. Do you think Pim remembers?'],
        [null,'Before you answer, two small tugs travel back along the line.']], crownPartyCutscene);
    },
  };
}
function crownTakeLine() {
  if (mode !== 'play' || dlg || modalOpen() || cutActive()) return;
  say([['Captain Wren','She got the fortress down. Now her glider’s stuck out there. Look at the sail!'],
    ['Old Pim','Same squall. Same stretch of water. Come on, old hands.'],
    ...(F('hub_rescue') ? [['Captain Wren','Three red lights in the channel you found! The ferry pilots have our spare line. They can catch two mistakes.']] : []),
    ['Old Pim','Haul in the lulls. Let the line run a little in the hard gusts. We need two lengths to reach the dock.']],
    () => openPuzzle(crownTowPuzzle()));
}

function crownPartyCutscene() {
  if (F('crown_tow_pending')) return crownTakeLine();
  if (F('crown_done') || cutActive()) return;
  const friends = (SCENES.crown_party.actors || []).filter(a => a.crownFriend);
  const ally = friends.find(a => a.crownFriend === getF('crown_signal_sent'));
  const fr = ally ? [ally, ...friends.filter(a => a !== ally).slice(0, 2)] : friends.slice(0, 3);
  cutscene([
    { do: () => { confetti(160); sfx('fanfare'); } },
    { cam: 900, t: 0.8 },
    { say: [['Captain Wren', 'THERE they are! Everyone! Three cheers for {name}!', { mood: 'happy' }], ['Everyone', 'HIP HIP... HOORAY!'], ['Everyone', 'HIP HIP... HOORAY!!'], ['Everyone', 'HIP HIP... HOOOORAAAAY!!!']] },
    ...fr.map((a) => ({ say: [[a.name, a.crownLine, { mood: 'happy' }]] })),
    { say: [['Juno', 'Look! LOOK! Up there!', { mood: 'wow' }]] },
    { do: () => { setF('crown_vex_party'); crownS.vexLand = 1; const v = storyActor('Corvina'); if (v) v.y = 60; }, sfx: 'whoosh' },
    { until: () => !crownS.vexLand },
    { cam: 1100, t: 0.6 },
    { say: [[null, 'The line draws a kite-wing cape over the rail. Corvina lands, very carefully, beside the statue. The whole harbor goes quiet.'],
      ['Corvina', 'Driftwind Harbor. I... am not good at this part.', { mood: 'sad' }],
      ['Corvina', 'I heard you counting the children as the boats came down. I used to count like that. I made you afraid of your own rescue lights. I’m sorry.'],
      ['Corvina', 'The Stormcrown can lift fifty boats in a gale. We’ll turn it into a rescue station. First watch is mine.'],
      ['Corvina', 'And the swirl comes off every flag. It was my rider’s mark. It goes back on a kite, where it belongs.'],
      ['Brine', 'She’s VERY sorry. She practised in the mirror.'], ['Corvina', 'Thank you, Brine.'],
      ['Old Pim', 'Welcome home, Corvina.', { mood: 'happy' }],
      ['Corvina', 'Thank you for holding the line, Pim. All those years.', { mood: 'happy' }],
      ['Old Pim', F('crown_held_fast') ? 'Two tugs. Funny what the hands remember.' : 'That’s what lines are for.']] },
    { cam: 1200, t: 0.6 },
    { say: [['Captain Wren', 'Now then. The statue. Gully, if you would.'], [null, 'Gully tugs a rope. The old plaque, “LOST TO THE GREAT SQUALL”, clatters off. A shiny new one gleams underneath.']] },
    { do: () => { setF('crown_plaque'); burst(1200, 300, ['#ffd25a', '#fff6e0'], 30); }, sfx: 'secret', flash: '#fff6e0' },
    () => openNote({ title: 'The new plaque', style: 'sign', text: CROWN_PLAQUE_NEW }),
    { photo: 'Welcome home, Corvina' },
    { say: [['Corvina', 'One more thing. For you, hero. My last order as captain of the Gale.'], () => sagaFile('crown_file'),
      ['Corvina', 'Read it later. It has terrible handwriting. The Gale’s finished. Let’s go and be something better.']] },
    { say: [['Captain Wren', 'And by the power vested in me by... me, mostly...'], ['Captain Wren', '{name}, I name you CAPTAIN OF THE NIGHT WATCH. First shift starts with breakfast!', { mood: 'happy' }]] },
    () => { if (!F('crown_title')) { setF('crown_title'); toast('New title: Captain of the Night Watch'); } sfx('fanfare'); confetti(120); },
    { say: [['Chief Ratchet', 'Community service. Fixing the harbor clock. For free. Free is my least favourite number.'], ['Fennick Quill', 'And I’m redrawing every chart in the harbor. Correctly. With NO swirls in the corners. Here be: honesty.'], ['Bramble', 'I knitted everyone scarves!', { mood: 'happy' }], ['Brine', 'He knitted them BACKWARDS.']] },
    { do: () => { setF('crown_done'); crownS.creditWait = 0; awardStamp('crown'); } },
  ]);
}
SCENES.crown_party = {
  id: 'crown_party', island: 'crown', name: 'Homecoming at the Harbor', w: 4300, h: 540, ground: 'cobble', floorZ: [-420, 140], music: 'crown_home',
  grounds: [[0, 4300, 460]],
  env3d: { sky: ['#4a3a8a', '#ff8a6a', '#ffd8a0'], ground: '#5a4a5a', fog: ['#f0b89a', 1800, 9000], sun: ['#ffc890', 2.6, [0.5, 0.45, 0.55]], hemi: ['#ffd8c0', '#6a4a5a', 1.2], bloom: [0.5, 0.6, 0.8], grade: { sat: 1.15, con: 1.05, vig: 0.3, warm: [1.08, 1.0, 0.94], cool: [0.96, 0.98, 1.04] } },
  bg: crownBg2D('home'),
  onEnter() {
    this.actors = [...SCENES.crown_party.baseActors, ...crownFriendActors()];
    for (const a of this.actors) { a.hx = a.hx ?? a.x; a.walkT = 0; }
    crownS.vexLand = 0;
    // the homecoming plays, and plays again after a reload, until its ending is saved (crown_done is set in its last step)
    if (F('crown_escaped') && !F('crown_done')) crownLater(() => { if (scene.id === 'crown_party') crownPartyCutscene(); }, 600);
    // safety nets for a save that was closed between the ending and its rewards
    if (F('crown_done') && !S.stamps.includes('crown')) awardStamp('crown');
    else if (F('crown_done') && !S.owned.includes(ISLANDS.crown.rewardOutfit)) { S.owned.push(ISLANDS.crown.rewardOutfit); addCoins(ISLANDS.crown.rewardCoins); toast('Your Stormcrown reward was waiting for you: coins and the Stormbreaker outfit.'); }
    if (F('crown_done') && !F('crown_credits_seen')) crownS.creditWait = 0;
  },
  update(dt) {
    const v = (this.actors || []).find((a) => a.name === 'Corvina');
    if (crownS.vexLand && v) { v.y = Math.min(460, v.y + 220 * dt); if (v.y >= 460) crownS.vexLand = 0; }
    if (F('crown_done') && !F('crown_credits_seen') && crownS.creditWait != null) {
      if (!modalOpen() && !dlg && !cutActive() && mode === 'play') { crownS.creditWait += dt; if (crownS.creditWait > 1.6) { crownS.creditWait = null; goScene('crown_credits', { x: 480, y: 460 }); } }
      else crownS.creditWait = 0;
    }
  },
  baseActors: [
    { name: 'Captain Wren', x: 980, y: 460, get look() { return crownL('wren'); }, voice: 0.8, talk() {
      const line = ['Captain Wren', rnd(['Captain of the Night Watch! Has a ring to it. I came up with it in the bath.', 'Who’s a brave fish? She is. Who’s a brave hero? You are.', 'The Kitefish wants a new fin. A STRIPY one. She has opinions now.'])];
      if (F('crown_tow_pending')) return crownTakeLine();
      if (!F('crown_done')) { if (F('crown_escaped')) say([['Captain Wren', 'There you are! Come on. Let’s finish the welcome properly.']], crownPartyCutscene); else say([line]); return; }
      say([line, { choices: [['Fly the whole Stormcrown story again', [['Captain Wren', 'Again? From the storm-kite? Ha! Tamsin will be thrilled. Your stamp, badges and secrets stay yours.'], { choices: [['Yes, from the start!', [() => crownReplay()]], ['Maybe later', []]] }]], ['Just saying hi', []]] }]); } },
    { name: 'Old Pim', x: 1100, y: 460, get look() { return crownL('pim'); }, voice: 0.7, talk() { say([['Old Pim', rnd(['Thirty years. And she still ties a terrible knot.', 'Mind the well, it’s hungry. Mind the happiness, it’s catching.', 'Thank you, {name}. You brought her home.'])]]); } },
    { name: 'Corvina', x: 1310, y: 460, look: CROWN_LOOK.vex, voice: 0.85, cond: () => F('crown_vex_party') || F('crown_done'), talk() {
      if (!F('crown_done')) { say([['Corvina', 'Hello, hero.']]); return; }
      say([['Corvina', 'Hello, hero. Fancy a friendly rematch on the old storm deck? No boats. Just the sails, the rods and the feeds.'], { choices: [
        ['Rematch!', [() => { crownS.rematch = true; goScene('crown_storm', { x: 200, y: 460 }); }]],
        ['Tell me about the Great Squall', [['Corvina', 'The sky went green. The sea stood up. My line held for an hour, and then... well. You know the rest now.'], ['Corvina', 'I drifted to a rock with a broken kite and a lot of time to be angry. I should have spent it hoping.']]],
        ['Not now', []]] }]); } },
    { name: 'Tamsin Reel', x: 140, y: 460, look: CROWN_LOOK.tamsin, voice: 1.0, talk() { say([['Tamsin Reel', rnd(['Mmf— sorry, pins. I’m making you a new storm-kite. With a cup holder.', 'Fifteen degrees, {name}. Remember it. It works on kites AND on life. Somehow.'])]]); } },
    { name: 'Juno', x: 560, y: 460, get look() { return crownL('juno'); }, voice: 1.4, talk() { say([['Juno', rnd(['Can I ride a storm-kite NEXT time? I’ve been very patient.', 'I flew my kite today! There was WIND! Real wind!'])]]); } },
    { name: 'Gully', x: 760, y: 460, get look() { return crownL('gully'); }, voice: 0.9, talk() { say([['Gully', 'I did NOT draw the moustache on the statue. ...That was a long time ago. And it was a very good moustache.']]); } },
    { name: 'Mabel', x: 1560, y: 460, get look() { return crownL('mabel'); }, voice: 1.1, talk() { say([['Mabel', 'Free cake for heroes! And for ex-villains, just this once. Brine, put that DOWN.']]); } },
    { name: 'Bramble', x: 1780, y: 460, look: CROWN_LOOK.bramble, scale: 1.18, voice: 0.55, talk() {
      if (!F('crown_done')) { say([['Bramble', 'Happy tears! Still!']]); return; }
      say([['Bramble', 'Fancy a Storm Run? I rigged the wrecked lower ring so it crumbles on cue. Beat twenty-two seconds and you’re a Storm Runner!'], { choices: [['Let’s run!', [() => { crownS.trial = true; goScene('crown_collapse', { x: 160, y: 460 }); }]], ['Maybe later', []]] }]); } },
    { name: 'Brine', x: 1860, y: 460, look: CROWN_LOOK.brine, scale: 0.86, voice: 1.5, talk() { say([['Brine', rnd(['We’re GOODIES now. It says so on my badge.', 'Bramble knitted me a scarf. It’s BACKWARDS. I love it.', 'I got a letter from a lantern peddler. He wants to sell us party lanterns. Half price.', 'Dash Dazzleby is STILL under that bell. Bramble posted him a scarf. Through the gap.', 'Gallant’s teaching a class in the Bottle. “Being Good Is Harder.” I might enrol. Don’t tell Bramble.', 'Tavia Lark sent a postcard. She’s selling tours of the Stormcrown now. I’m in the brochure!'])]]); } },
    { name: 'Chief Ratchet', x: 2100, y: 460, look: CROWN_LOOK.tock, voice: 0.75, talk() { say([['Chief Ratchet', 'The harbor clock was three minutes slow. Now it’s right. I feel strange. Is this... helpfulness?']]); } },
    { name: 'Fennick Quill', x: 2200, y: 460, look: CROWN_LOOK.fennick, voice: 1.1, talk() { say([['Fennick Quill', 'Here be: a properly labelled harbor. Here be: an apology. Here be: a very sore mapmaker.']]); } },
    { name: 'Nico Reed', x: 2900, y: 460, look: CROWN_LOOK.sleet, voice: 0.9, talk() { say([['Nico Reed', 'All eight boats made it home. Even the one with a tree growing on deck.']]); } },
    { name: 'Pearl Wick', x: 3500, y: 460, look: CROWN_LOOK.polisher, voice: 0.8, talk() { say([['Pearl Wick', 'I put my green lamp in the window. It means you can always come in.']]); } },
    { name: 'Corvina’s Statue', x: 1200, y: 460, w: 110, h: 250, read: () => F('crown_plaque') ? { title: 'The new plaque', style: 'sign', text: CROWN_PLAQUE_NEW } : { title: 'The old plaque', style: 'sign', text: CROWN_PLAQUE_OLD } },
    { name: 'Lookout Hill', x: 4230, y: 460, w: 80, h: 160, door: 'crown_credits', spawn: { x: 480, y: 460 }, hint: 'Lookout Hill: watch the credits', lock: () => F('crown_done') ? null : 'Later. The party’s just getting started.' },
    { name: 'The Kitefish', x: 60, y: 460, w: 120, h: 200, get passive() { return !F('crown_done'); }, hint: 'Fly the Kitefish', talk() {
      say([[null, 'The Kitefish wags her patched fin. Where to?'], { choices: [
        ['The Sail Loft', [() => goScene('crown_loft', { x: 120, y: 460 })]],
        ['The Stormcrown, parked in the bay', [() => goScene('crown_atrium', { x: 480, y: 460 })]],
        ['Stay at the party', []]] }]); } },
  ],
  actors: [],
  pickups: [],
  set3d(K) {
    crownStorm(K, { x1: -1500, x2: 5600, cy: -60, calm: true, seaY: 492, clouds: 10 });
    K.sun({ x: 1800, y: 200, r: 90, col: '#fff0c0', halo: '#ffb070' });
    // the Stormcrown, calm and golden, settled in the bay
    crownFort3d(K, { x: 1900, y: 200, z: -3400, s: 4.2, calm: true, spin: true, skirt: false });
    // harbor plaza: houses behind, bunting, lanterns, stalls
    const cols = ['#f2d7c4', '#d6e4ee', '#f1e3b8', '#e7d2e6', '#cfe5d4'], roofs = ['#b86a5e', '#5f7fb8', '#7f6aa8', '#c08a4a', '#4f8a72'];
    for (let i = 0; i < 20; i++) { const x = -100 + i * 230, h = 170 + M3.hsh(i * 3.7) * 90; K.house({ x, y: 460, z: -520 - (i % 2) * 90, w: 190, h, d: 150, col: cols[i % 5], roofCol: roofs[i % 5], roofH: 80, windows: [[-45, h * 0.6, 36, 44, true], [45, h * 0.6, 36, 44, true]], door: { x: 0 }, chimney: i % 3 === 0 ? 1 : 0 }); }
    for (let i = 0; i < 7; i++) crownBunting(K, -100 + i * 640, 540 + i * 640, 170, 190, -250, 60);
    for (const x of [380, 1000, 1700, 2600, 3500]) K.lamp({ x, y: 460, z: -300, h: 190, int: 1.1, dist: 480 });
    // the statue of Corvina: the harbor's own bronze rider and kite from Kestrel Hill (built by hub.js, which is in every build),
    // so it is the same statue in both places. The plain stone figure below is only a fallback for a build without the harbor.
    const stZ = -140, hubSt = typeof hubStatue3 === 'function';
    if (hubSt) hubStatue3(K, 1200, stZ);
    else {
      K.box({ x: 1200, y: 460, w: 150, h: 90, d: 110, z: stZ, col: '#b9b3c9', tex: 'stone', tile: 50 });
      K.box({ x: 1200, y: 370, w: 132, h: 14, d: 96, z: stZ, col: '#b9b3c9', tex: 'stone', tile: 50 });
      K.cyl({ x: 1200, y: 356, z: stZ, r: 20, rt: 14, h: 120, col: '#8a7a4a', metal: 0.6, rough: 0.45 }); K.sphere({ x: 1200, y: 218, z: stZ, r: 18, col: '#8a7a4a', metal: 0.6, rough: 0.45 });
    }
    // its plaque: the old wording until Gully pulls the rope, then the new one (both sit on the plinth's own brass plate)
    const plq = { x: 1200, y: 389, z: stZ + (hubSt ? 46.4 : 56), w: 88, h: 46, res: 4 };
    K.picture({ ...plq, key: 'crownPlaqueOld', when: () => !F('crown_plaque'), draw(c, w, h) { c.fillStyle = '#b08a40'; c.fillRect(0, 0, w, h); c.strokeStyle = '#7a5a20'; c.lineWidth = 1.5; c.strokeRect(2, 2, w - 4, h - 4); c.fillStyle = '#3a2a10'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 8.4px Nunito, sans-serif'; c.fillText('CORVINA KESTREL', w / 2, 16); c.font = '800 5.8px Nunito, sans-serif'; c.fillText('LOST TO THE GREAT SQUALL', w / 2, 30); } });
    K.picture({ ...plq, key: 'crownPlaqueNew', glow: 0.5, when: () => F('crown_plaque'), draw(c, w, h) { c.fillStyle = '#e8c260'; c.fillRect(0, 0, w, h); c.strokeStyle = '#9a7420'; c.lineWidth = 1.5; c.strokeRect(2, 2, w - 4, h - 4); c.fillStyle = '#3a2410'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 8.4px Nunito, sans-serif'; c.fillText('CORVINA KESTREL', w / 2, 12); c.font = '800 7px Nunito, sans-serif'; c.fillText('FOUND AGAIN.', w / 2, 24); c.fillText('WELCOME HOME.', w / 2, 35); } });
    K.glow({ x: 1200, y: 300, z: -230, r: 210, col: '#ffe6a0', opacity: 0.3, when: () => F('crown_plaque') });   // behind the statue, as a halo: in front of it, it washed the bronze out
    // cake table, stalls with striped awnings, Ratchet’s ladder by the clock, Fennick's easel
    K.box({ x: 1600, y: 460, w: 160, h: 60, d: 70, z: -160, col: '#efe0bc', r: 4 }); K.cyl({ x: 1580, y: 400, z: -160, r: 34, rt: 28, h: 40, col: '#ff8fb8' }); K.cyl({ x: 1580, y: 360, z: -160, r: 24, rt: 18, h: 26, col: '#fff6e0' }); K.sphere({ x: 1580, y: 330, z: -160, r: 8, col: '#e8524a' });
    for (const [x, c1] of [[640, '#e8524a'], [2780, '#4a7bd8'], [3600, '#4fb06a']]) { K.box({ x, y: 460, w: 150, h: 70, d: 70, z: -240, col: '#a8784a', tex: 'planks' }); K.picture({ x, y: 330, z: -240, w: 170, h: 70, rx: -0.6, key: 'crownAwn' + c1, draw(c, w, h) { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#fff6e0' : c1; c.fillRect(i * w / 8, 0, w / 8 + 1, h); } } }); for (const k of [-1, 1]) K.cyl({ x: x + k * 70, y: 460, z: -240, r: 3, h: 140, col: '#6a4a30' }); }
    // (the harbor clock was a blank cream box hanging in the gap between two houses: it now stands on its own iron post, with a face)
    // (it stands in front of the bunting line, so no pennant hangs across its face)
    K.cyl({ x: 2100, y: 460, z: -236, r: 12, rt: 9, h: 14, col: '#3a3a4a', metal: 0.5 }); K.cyl({ x: 2100, y: 448, z: -236, r: 5, h: 170, col: '#3a3a4a', metal: 0.5 });
    K.cyl({ x: 2100, y: 244, z: -236, r: 38, h: 16, seg: 28, col: '#3a3a4a', metal: 0.5, rx: Math.PI / 2 }).position.y = -244; K.cyl({ x: 2100, y: 244, z: -227, r: 33, h: 3, seg: 28, col: '#fff8ea', rx: Math.PI / 2 }).position.y = -244;
    K.torus({ x: 2100, y: 244, z: -226, r: 34, t: 3.5, ...crownBr({ rough: 0.6 }) });
    K.picture({ x: 2100, y: 244, z: -224.8, w: 62, h: 62, res: 4, alpha: true, glow: 0.35, key: 'crownHarborClock', draw(c, w, h) { crownClockFace(c, w, h, 7.5); } });
    for (const k of [-1, 1]) { const l = K.box({ x: 2100 + k * 20, y: 460, w: 6, h: 180, d: 6, z: -210, col: '#8a6a4a' }); l.rotation.z = k * 0.08; } for (let i = 0; i < 5; i++) K.box({ x: 2100, y: 440 - i * 30, w: 36 - i * 2.4, h: 4, d: 4, z: -210, col: '#8a6a4a' });
    K.box({ x: 2240, y: 400, w: 80, h: 70, d: 6, z: -120, col: '#efe0bc' });
    // (the easel was a blank board: Fennick's new chart of the harbor, drawn honestly, with a compass rose and no swirl in the corner)
    K.picture({ x: 2240, y: 365, z: -116.6, w: 74, h: 64, res: 4, key: 'crownFennickChart', draw(c, w, h) {
      c.fillStyle = '#f2e2b8'; c.fillRect(0, 0, w, h); c.fillStyle = '#9ac8e0'; c.fillRect(3, 3, w - 6, h - 6);
      c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 0.7; for (let y = 10; y < h - 4; y += 7) { c.beginPath(); for (let x = 5; x < w - 8; x += 9) { c.moveTo(x, y); c.quadraticCurveTo(x + 2, y - 1.6, x + 4.5, y); } c.stroke(); }
      c.fillStyle = '#7ab86a'; c.strokeStyle = '#5a4a2a'; c.lineWidth = 0.9; c.beginPath(); c.moveTo(3, 30); c.quadraticCurveTo(20, 24, 30, 34); c.quadraticCurveTo(42, 46, 36, h - 3); c.lineTo(3, h - 3); c.closePath(); c.fill(); c.stroke();
      for (const [x, y, r] of [[50, 20, 5], [61, 40, 4]]) { c.beginPath(); c.ellipse(x, y, r * 1.3, r, 0, 0, 6.3); c.fill(); c.stroke(); }
      c.fillStyle = '#e8524a'; for (const [x, y] of [[12, 40], [20, 44], [16, 50]]) c.fillRect(x, y, 4, 3.4);
      c.fillStyle = '#8a5a3a'; c.fillRect(30, 37, 12, 2);
      c.strokeStyle = '#e8524a'; c.setLineDash([2, 2]); c.beginPath(); c.moveTo(42, 38); c.lineTo(50, 24); c.stroke(); c.setLineDash([]);
      c.save(); c.translate(w - 13, h - 14); c.fillStyle = '#2f5f9a'; for (let i = 0; i < 4; i++) { c.rotate(Math.PI / 2); c.beginPath(); c.moveTo(0, -8); c.lineTo(2, 0); c.lineTo(-2, 0); c.closePath(); c.fill(); } c.fillStyle = '#e8524a'; c.beginPath(); c.moveTo(0, -8); c.lineTo(2, 0); c.lineTo(-2, 0); c.closePath(); c.fill(); c.restore();
    } });
    for (const k of [-1, 1]) { const l = K.box({ x: 2240 + k * 30, y: 460, w: 5, h: 120, d: 5, z: -126, col: '#6a4a30' }); l.rotation.z = k * 0.2; }
    // the Kitefish moored by the plaza, fin patched with Tamsin's spare canvas
    crownKitefish3d(K, { x: 60, y: 300, z: -200, s: 0.9, bobAmp: 6 });
    // fireworks over the bay
    const fw = []; for (let i = 0; i < 9; i++) { const g = K.group({ x: 300 + i * 480, y: 80, z: -1800, dynamic: true }); for (let k = 0; k < 14; k++) { const a = k / 14 * TAU; K.sphere({ parent: g, x: Math.cos(a) * 60, y: Math.sin(a) * 60, r: 7, col: ['#ffd25a', '#ff8fb8', '#62c6c9', '#9b7bff', '#7dd87a'][i], glow: 4, cast: false }); } M3.bake(g); fw.push(g); }
    K.anim((t) => fw.forEach((g, i) => { const u = ((t * 0.35 + i * 0.37) % 1); g.scale.setScalar(0.2 + u * 1.6); g.visible = u < 0.8; g.position.y = -(80 - u * 40); }));
    K.motes({ x1: 0, x2: 4300, y1: 40, y2: 440, z1: -400, z2: 100, n: 120, size: 7, col: '#ffe6a0', kind: 'float' });
  },
};

// ============================================================
// CREDITS — your own photo album as a slideshow, then the cast
// ============================================================
function crownCast() {
  const cast = [
    [S.name, 'The hero. Captain of the Night Watch.', S.look],
    ['Captain Wren', 'Captain of the Kitefish', crownL('wren')],
    ['Old Pim', 'The one who held the line', crownL('pim')],
    ['Corvina Kestrel', 'Formerly Captain Vex, the Gale Queen', CROWN_LOOK.vex],
    ['Tamsin Reel', 'Sailmaker, kite-builder, pin-holder', CROWN_LOOK.tamsin],
    ['Juno', 'Kite expert (self-appointed)', crownL('juno')],
    ['Bramble & Brine', 'Ex-villains. Current goodies.', CROWN_LOOK.bramble, CROWN_LOOK.brine],
    ['Chief Ratchet', 'Ship engineer. Briefly a cuckoo.', CROWN_LOOK.tock],
    ['Fennick Quill', 'Mapmaker. Here be: sorry.', CROWN_LOOK.fennick],
    ['Nico Reed & Pearl Wick', 'Signal keepers', CROWN_LOOK.sleet, CROWN_LOOK.polisher],
    ['Grunts Pike, Moss, Mopsy & Thud', 'Searchlights, patrols and snacks', CROWN_LOOK.grunt, CROWN_LOOK.grunt2],
  ];
  for (const id of CROWN_STORY) { const f = crownFriendFor(id); if (f) cast.push([f.name, `With love from ${f.island}`, f.look]); }
  cast.push(['The Kitefish', 'As herself', null]);
  return cast;
}
function crownCreditsStart() {
  albumLoad();
  const mine = (ALBUM || []).filter((p) => p.owner === S.name && p.img).slice().sort((a, b) => (a.date || 0) - (b.date || 0)).slice(-24);
  const photos = mine.map((p) => { const im = new Image(); im.src = p.img; return { im, caption: p.caption, place: p.place, island: p.island }; });
  const cast = crownCast();
  const C = { t: 0, photos, cast, tTitle: 3.5, tPhoto: 3.2, tCast: 2.4 };
  C.tEnd = C.tTitle + photos.length * C.tPhoto + Math.ceil(cast.length / 2) * C.tCast + 5;
  crownS.cred = C;
  const b = document.createElement('button'); b.className = 'btn small'; b.textContent = 'Skip credits'; b.id = 'crownSkip';
  b.style.cssText = 'position:fixed;right:18px;bottom:18px;z-index:50'; b.onclick = () => crownCreditsEnd(); document.body.appendChild(b);
  setMusic('crown_home');
  cutscene([{ wait: C.tEnd }], () => crownCreditsEnd(true));
  crownS.credCut = STORY.cut;
}
// leaving the hill in the middle of the credits (the Map button still works) must not leave their long cut scene running somewhere else
function crownCreditsStop() {
  const b = document.getElementById('crownSkip'); if (b) b.remove();
  const C = crownS.credCut; crownS.cred = null; crownS.credCut = null;
  if (C && STORY.cut === C) { C.steps.length = 0; C.wait = 0; C.until = null; C.onDone = null; cutNext(); }
}
function crownCreditsEnd(natural) {
  const b = document.getElementById('crownSkip'); if (b) b.remove();
  if (!crownS.cred) return;
  crownS.cred = null;
  if (STORY.cut) { STORY.cut.steps.length = 0; STORY.cut.wait = 0; cutNext(); }
  if (!F('crown_credits_seen')) { setF('crown_credits_seen'); badge('crown_hero'); }
  say([[null, 'THE END.'], [null, `Thank you for playing, ${S.name}. The boats are home, and so is everyone else.`], [null, 'The Kitefish is always ready. Your Journal has bonus quests for the Stormcrown, and every island is still out there to explore.']]);
}
function crownCreditsDraw(c) {
  const C = crownS.cred; if (!C) return;
  const t = C.t; c.save();
  c.fillStyle = 'rgba(8,6,24,.55)'; c.fillRect(0, 0, W, H);
  c.textAlign = 'center'; c.textBaseline = 'middle';
  const fadeIn = (u, d) => clamp(Math.min(u / 0.5, (d - u) / 0.5), 0, 1);
  if (t < C.tTitle) {
    c.globalAlpha = fadeIn(t, C.tTitle);
    c.font = '800 54px Sniglet, Nunito, sans-serif'; c.lineWidth = 10; c.strokeStyle = INK; c.strokeText('The Stormcrown', W / 2, H / 2 - 30); c.fillStyle = '#ffd25a'; c.fillText('The Stormcrown', W / 2, H / 2 - 30);
    c.font = '800 20px Nunito, sans-serif'; c.fillStyle = '#fff6e0'; c.fillText(`starring ${S.name}`, W / 2, H / 2 + 28);
  } else if (t < C.tTitle + C.photos.length * C.tPhoto) {
    const k = Math.floor((t - C.tTitle) / C.tPhoto), u = (t - C.tTitle) - k * C.tPhoto, p = C.photos[k];
    c.globalAlpha = fadeIn(u, C.tPhoto);
    c.font = '800 16px Nunito, sans-serif'; c.fillStyle = '#ffd25a'; c.fillText(`Your adventure  •  ${k + 1} of ${C.photos.length}`, W / 2, 98);
    c.save(); c.translate(W / 2, H / 2 + 34); c.rotate((k % 2 ? 1 : -1) * 0.03 + Math.sin(u) * 0.01); const s = 0.86 + u * 0.02; c.scale(s, s);
    c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(-246, -150, 500, 340);
    c.fillStyle = '#fffdf6'; c.fillRect(-254, -160, 508, 350);
    if (p.im.complete && p.im.naturalWidth) c.drawImage(p.im, -240, -146, 480, 270); else { c.fillStyle = '#334'; c.fillRect(-240, -146, 480, 270); }
    c.fillStyle = INK; c.font = '800 18px Nunito, sans-serif'; c.fillText(p.caption.length > 52 ? p.caption.slice(0, 51) + '…' : p.caption, 0, 150);
    c.font = '700 13px Nunito, sans-serif'; c.fillStyle = '#6a6070'; c.fillText(`${(ISLANDS[p.island] && ISLANDS[p.island].name) || ''}${p.place ? ' — ' + p.place : ''}`, 0, 172);
    c.restore();
  } else if (t < C.tEnd - 5) {
    const t2 = t - C.tTitle - C.photos.length * C.tPhoto, k = Math.floor(t2 / C.tCast), u = t2 - k * C.tCast;
    c.globalAlpha = fadeIn(u, C.tCast);
    c.font = '800 16px Nunito, sans-serif'; c.fillStyle = '#ffd25a'; c.fillText('THE CAST', W / 2, 98);
    for (let j = 0; j < 2; j++) {
      const e = C.cast[k * 2 + j]; if (!e) continue;
      const cx = W / 2 + (j ? 230 : -230), cy = H / 2 + 40;
      const looks = e.slice(2).filter(Boolean);
      looks.forEach((L, li) => { c.save(); c.translate(cx + (li - (looks.length - 1) / 2) * 90, cy + 40); c.scale(1.7, 1.7); try { drawAvatar(c, L, { facing: j ? -1 : 1, t: T, mood: 'happy' }); } catch (er) { } c.restore(); });
      if (!looks.length) { c.save(); c.translate(cx, cy + 50); drawKitefish(c, T, 0.8); c.restore(); }
      c.font = '800 24px Sniglet, Nunito, sans-serif'; c.lineWidth = 6; c.strokeStyle = INK; c.strokeText(e[0], cx, cy + 88); c.fillStyle = '#fff6e0'; c.fillText(e[0], cx, cy + 88);
      c.font = '700 15px Nunito, sans-serif'; c.fillStyle = '#c8d8ff'; c.fillText(e[1], cx, cy + 116);
    }
  } else {
    c.globalAlpha = fadeIn(t - (C.tEnd - 5), 5);
    c.font = '800 60px Sniglet, Nunito, sans-serif'; c.lineWidth = 10; c.strokeStyle = INK; c.strokeText('THE END', W / 2, H / 2 - 20); c.fillStyle = '#fff6e0'; c.fillText('THE END', W / 2, H / 2 - 20);
    c.font = '800 18px Nunito, sans-serif'; c.fillStyle = '#ffd25a'; c.fillText('Driftwind Isles', W / 2, H / 2 + 34);
  }
  c.restore();
}
SCENES.crown_credits = {
  id: 'crown_credits', island: 'crown', name: 'Lookout Hill', w: 960, h: 540, ground: 'grass', floorZ: [-500, 140], music: 'crown_home',
  grounds: [[0, 960, 460]],
  exits: { left: { to: 'crown_party', spawn: { x: 4160, y: 460 } } },
  env3d: { sky: ['#0a0a2a', '#1a2a5a', '#3a3a6a'], ground: '#1a2a2a', fog: ['#1a2040', 1800, 9000], sun: ['#c8d8ff', 1.0, [-0.3, 0.8, 0.5]], hemi: ['#8a9ae0', '#2a3a30', 0.9], bloom: [0.7, 0.6, 0.7] },
  bg: crownBg2D('home'),
  onEnter() { crownLater(() => { if (scene.id === 'crown_credits' && !crownS.cred && F('crown_done')) crownCreditsStart(); }, 900); },
  onExit() { crownCreditsStop(); },
  update(dt) { if (crownS.cred) crownS.cred.t += dt; },
  fx(c) { crownCreditsDraw(c); },
  actors: [
    { name: 'Starry Bench', x: 640, y: 460, w: 110, h: 90, hint: 'Sit: watch the credits again', talk() { if (!crownS.cred) crownCreditsStart(); } },
  ],
  set3d(K) {
    // night sky with stars, the harbor below, the golden Stormcrown resting in the bay
    // (the stars were glowing balls about one pixel across, which the bloom turned into soft squares: they are now round soft-edged sprites a few pixels across, a few of them brighter)
    for (let i = 0; i < 72; i++) K.glow({ x: -1500 + M3.hsh(i * 1.3) * 4000, y: -800 + M3.hsh(i * 2.7) * 900, z: -4000, r: (i % 9 ? 20 : 36) + M3.hsh(i) * 12, col: i % 5 ? '#ffffff' : '#ffeec0', opacity: 0.95 });
    K.water({ x1: -3000, x2: 4000, y: 700, z1: -6000, z2: -900, col: '#1a3a6a', amp: 6, deep: '#0a1a3a' });
    crownHarborFar(K, { x: 480, y: 700, z: -1800, s: 1.6, calm: true });
    crownFort3d(K, { x: 900, y: 520, z: -3200, s: 3.4, calm: true, spin: true, skirt: false });
    K.hills({ x1: -1500, x2: 2500, y: 470, h: 20, amp: 30, z: -700, col: '#2a4a3a', d: 400 });
    K.tree({ x: 120, y: 460, z: -160, s: 1.1, col: '#3a6a4a' }); K.tree({ x: 860, y: 460, z: -200, s: 0.9, kind: 'pine', col: '#2a5a3a' });
    K.box({ x: 640, y: 440, w: 110, h: 10, d: 40, z: -30, col: '#8a6a4a', tex: 'planks' }); for (const k of [-1, 1]) K.box({ x: 640 + k * 44, y: 460, w: 8, h: 20, d: 30, z: -30, col: '#6a4a30' });
    const fw = []; for (let i = 0; i < 6; i++) { const g = K.group({ x: -300 + i * 340, y: 0, z: -2400, dynamic: true }); for (let k = 0; k < 16; k++) { const a = k / 16 * TAU; K.sphere({ parent: g, x: Math.cos(a) * 90, y: Math.sin(a) * 90, r: 9, col: ['#ffd25a', '#ff8fb8', '#62c6c9', '#9b7bff', '#7dd87a', '#ff8a5b'][i], glow: 4, cast: false }); } M3.bake(g); fw.push(g); }
    K.anim((t) => fw.forEach((g, i) => { const u = ((t * 0.3 + i * 0.29) % 1); g.scale.setScalar(0.15 + u * 1.8); g.visible = u < 0.75; g.position.y = -(60 - u * 60) + 100; }));
    K.motes({ x1: 0, x2: 960, y1: 300, y2: 460, z1: -300, z2: 60, n: 40, size: 6, col: '#c8ffb0', kind: 'float' });
    K.lamp({ x: 260, y: 460, z: -120, h: 150, int: 1.0, dist: 420 });
  },
};

// ---------- game-time delayed triggers (advance with the game, not the wall clock) ----------
function crownLater(fn, ms) { (crownS.pend || (crownS.pend = [])).push({ fn, t: (ms || 0) / 1000, sid: scene && scene.id }); }
function crownPendTick(dt) {
  const q = crownS.pend; if (!q || !q.length) return;
  for (let i = q.length - 1; i >= 0; i--) {
    const p = q[i]; if (!scene || scene.id !== p.sid) { q.splice(i, 1); continue; }
    if (fade.dir || dlg || modalOpen()) continue;
    p.t -= dt; if (p.t <= 0) { q.splice(i, 1); try { p.fn(); } catch (e) { console.error('crownLater', e); } }
  }
}
for (const id of Object.keys(SCENES)) { const sc = SCENES[id]; if (sc.island !== 'crown' || sc._crownWrap) continue; const f = sc.update; sc.update = function (dt) { crownPendTick(dt); if (f) f.call(this, dt); }; const en = sc.onEnter; sc.onEnter = function (...a) { crownSyncLooks(); if (en) return en.apply(this, a); }; sc._crownWrap = true; }

// replay the finale from the launch pier: keeps the stamp, badges, secrets and Island File
function crownReplay() {
  for (const k of Object.keys(S.flags)) if (k.startsWith('crown_') && k !== 'crown_seen' && k !== 'crown_pw') delete S.flags[k];
  S.inv = S.inv.filter((id) => !id.startsWith('crown_'));
  for (const k of Object.keys(S.collected)) if (k.startsWith('crown_')) delete S.collected[k];
  if (S.power == null && S.powers && S.powers.length) S.power = S.powers[0];
  for (const k of Object.keys(crownS)) if (k !== 'gateTip') crownS[k] = null;
  crownS.gateTip = {}; crownS.pend = [];
  saveGame(); toast('The storm gathers over Driftwind Harbor once more...');
  goScene('crown_pier', { x: 320, y: 460 });
}

// a string of pennants built from merged static meshes (cheap: one draw per colour for the whole plaza)
function crownBunting(K, x1, x2, y1, y2, z, sag) {
  const cols = ['#e8524a', '#ffd25a', '#4fb0e8', '#6cc26a', '#f08ad8'], n = 12, pts = [];
  for (let i = 0; i <= 12; i++) { const u = i / 12; pts.push([lerp(x1, x2, u), lerp(y1, y2, u) + Math.sin(u * Math.PI) * sag, z]); }
  K.rope({ pts, r: 1.4, col: '#5a4a3a', cast: false });
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = lerp(x1, x2, u), y = lerp(y1, y2, u) + Math.sin(u * Math.PI) * sag; K.extrude({ pts: [[x - 10, y], [x + 10, y], [x, y + 26]], d: 2, z, col: cols[i % cols.length], rough: 0.9, cast: false }); }
}
