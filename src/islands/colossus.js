// ============================================================
// COLOSSUS CAY — myths and giants.
// A sun-gold island of terraced temples, olive groves, a sea cave, a labyrinth
// and enormous sleeping colossi. You land as the ground shakes: the great Bronze
// Warden, Tamberon, has woken and is stomping toward the village.
// The twist: the "monster" is chasing the person who stole its heart.
// Globals: colo* / COLO_* / colo3* (3D kit). Flags: colo_*. Scenes: colo_*.
// ============================================================
ISLANDS.colossus = {
  name: 'Colossus Cay', tag: 'Front-row seats to tomorrow’s rampage. Who printed the tickets?', order: 7,
  // landing: the village once the island is saved; the finale scene it was left in after the Warden is called (see coloFinaleAt); else the harbor
  get start() { const at = coloFinaleAt(); return F('colo_done') ? 'colo_village' : at ? at.scene : F('colo_heart_home') ? 'colo_village' : 'colo_harbor'; },
  get spawn() { const at = coloFinaleAt(); return F('colo_done') ? { x: 1300, y: 460 } : at ? at.spawn : F('colo_heart_home') ? { x: 1100, y: 460 } : { x: 380, y: 460 }; },
  map: { x: 850, y: 255 }, stampColor: '#e8a93a', secrets: 11, music: 'colossus',
  intro: 'A postcard from Lark’s Legendary Tours offered you a summer job on Colossus Cay, the island of temples, olive groves and giant stone guardians that have slept for three hundred years. Your ticket includes a seat at tomorrow’s historic rampage. How could a tour guide know the time and place?',
  locked: () => !S || (S.stamps || []).filter((s) => ['cove', 'moss', 'frost', 'comet', 'hollow', 'volt', 'colossus', 'tangle'].includes(s)).length < 3,
  lockedHint: 'Earn any 3 island stamps to chart this island.',
  goal: () => coloGoal(),
  encore: coloCausewayPuzzle,
  objective() {
    if (coloDone() || !F('colo_hook') || F('colo_chase')) return coloGoal();
    if (!F('colo_kip_free')) return 'Rescue Kip’s cart from the fallen pillar.';
    if (!F('colo_village_talk')) return 'Warn the people of Laurel Village.';
    if (!F('colo_twist')) return 'Why does the Warden follow the tour flag?';
    if (!F('colo_trials_open')) return 'Bring the news to the Oracle.';
    if (coloTrialsDone() === 3 && !F('colo_power')) return coloGoal();
    if (!F('colo_power')) return 'Earn the thunder of Kelavo · ' + coloTrialsDone() + '/3 trials';
    if (!F('colo_climbed')) return 'Find a way onto the Warden’s shoulders.';
    if (F('colo_boss')) return 'Catch Tavia before the steps collapse!';
    return 'Save the village from Tavia’s tour.';
  },
  quests: () => coloQuests(),
  bonus: () => coloBonus(),
  rewardCoins: 180, rewardOutfit: 'colo_laurel',
  env3d: {
    sky: ['#2f86d8', '#7cc0ee', '#ffe2a8'], ground: '#c8a46a', fog: ['#f6dcae', 2400, 9800],
    sun: ['#ffe0a4', 3.5, [-0.45, 0.82, 0.5]], hemi: ['#d2e8ff', '#caa070', 1.15], env: 0.55, exposure: 1.02,
    bloom: [0.36, 0.55, 0.84], grade: { sat: 1.14, con: 1.06, vig: 0.3, warm: [1.07, 1.0, 0.92], cool: [0.93, 0.98, 1.07] },
  },
  mapArt(c, t) { coloMapArt(c, t); },
  cardArt(c, t, w, h) { coloCardArt(c, t, w, h); },
  stamp(c, t) { coloStampArt(c, t); },
  map3d(K, R) { colo3Map(K, R); },
  comicIntro: () => coloComicIntro(),
  comicOutro: () => coloComicOutro(),
};

// Mediterranean modes: a bright phrygian-dominant tune with a lyre-like triangle lead.
SONGS.colossus = { bpm: 100, root: 294, wave: 'triangle', swing: 0.14, pad: 'sine',
  mel: [0, null, 4, 5, 7, null, 8, 7, 5, null, 4, 1, 0, null, null, null, 7, null, 8, 10, 12, null, 10, 8, 7, 8, 7, 5, 4, null, null, null],
  bass: [0, null, 7, null, 5, null, 4, null, 1, null, 8, null, 7, null, 0, null],
  chords: [[0, 4, 7], [1, 5, 8], [0, 4, 7], [-2, 1, 5]], drums: 'k..h..s.k.k.h.s.' };
SONGS.colossus_tense = { bpm: 116, root: 262, wave: 'square', swing: 0.08, pad: 'triangle',
  mel: [0, 1, 0, null, 7, null, 8, 7, 4, null, 5, 4, 1, null, 0, null, 0, 1, 4, null, 5, 4, 1, 0, -2, null, 0, null, 1, null, null, null],
  bass: [0, 0, 0, 1, 0, 0, 7, 8, 0, 0, 0, 1, -2, -2, 1, 1],
  chords: [[0, 4, 7], [1, 5, 8], [0, 4, 7], [1, 5, 8]], drums: 'k.hsk.hsk.hsk.ss' };
SONGS.colossus_myst = { bpm: 84, root: 330, wave: 'sine', swing: 0.2, pad: 'sine',
  mel: [7, null, null, 8, 7, null, 4, null, 5, null, 4, null, 1, null, null, null, 0, null, 4, null, 7, null, 12, null, 10, null, 8, 7, 8, null, null, null],
  bass: [0, null, null, null, 1, null, null, null, 5, null, null, null, 4, null, null, null],
  chords: [[0, 4, 7], [1, 5, 8], [5, 8, 12], [4, 7, 10]], drums: 'k.......h...s...' };
SONGS.colossus_boss = { bpm: 150, root: 247, wave: 'square', swing: 0.04, pad: 'triangle',
  mel: [0, null, 0, 1, 4, null, 5, 7, 8, 7, 5, 4, 1, null, 0, null, 12, null, 10, 8, 7, null, 8, 10, 12, 13, 12, 10, 8, null, 7, null],
  bass: [0, 0, 7, 0, 1, 1, 8, 1, 0, 0, 7, 0, -2, -2, 5, -2],
  chords: [[0, 4, 7], [1, 5, 8], [0, 4, 7], [-2, 1, 5]], drums: 'k.hsk.hskkhsk.ss' };
SONGS.colossus_end = { bpm: 112, root: 349, wave: 'triangle', swing: 0.18, pad: 'triangle',
  mel: [0, null, 4, 7, 12, null, 11, 12, 9, null, 7, null, 5, null, 4, null, 2, null, 4, 5, 7, null, 9, 7, 5, 4, 2, null, 0, null, null, null],
  bass: [0, 7, 4, 7, 5, 9, 12, 9, 2, 9, 5, 9, 7, 11, 2, 7],
  chords: [[0, 4, 7], [5, 9, 12], [2, 5, 9], [7, 11, 14]], drums: 'k.h.s.hkk.h.s.h.' };

OUTFITS.colo_laurel = { name: 'Warden-Friend Laurel', price: 0, look: { hat: 'crown', hatColor: '#4fb06a', shirt: '#fff3d6', pattern: 'stripe', extra: 'cape', extraColor: '#e8524a', scarf: '#ffd25a', pants: '#e9d2a8', shoes: '#7a5238', glasses: false } };

// ---------------- the cast ----------------
const COLO_GRUNT = { shirt: '#5a6274', pattern: 'stripe', extra: 'vest', extraColor: '#3a4256', hat: 'beanie', hatColor: '#3a4256', pants: '#2a2838', shoes: '#2a2030' };
const COLO_LOOK = {
  tavia: { skin: '#e7b48e', hair: 'ponytail', hairColor: '#c98a3a', hat: 'sunhat', hatColor: '#ffd25a', shirt: '#62c6c9', pattern: 'dots', pants: '#e9d2a8', shoes: '#7a5238', scarf: '#5a6274', extra: 'backpack', extraColor: '#c9a24a', freckles: true, eyes: 'happy', body: 'tall', lips: true },
  oracle: { skin: '#c98d62', hair: 'long', hairColor: '#e8e8f0', hat: 'hood', hatColor: '#7a5ac8', shirt: '#fff3d6', pattern: 'plain', pants: '#7a5ac8', shoes: '#e9d2a8', extra: 'cape', extraColor: '#9b7bff', eyes: 'sleepy', body: 'round', glasses: 'round' },
  doro: { skin: '#a86e48', hair: 'curly', hairColor: '#2a1a14', shirt: '#fff3d6', pattern: 'plain', pants: '#e9d2a8', shoes: '#7a5238', extra: 'vest', extraColor: '#62c6c9', eyes: 'wide', body: 'small', freckles: true },
  archon: { skin: '#f2c9a0', hair: 'bald', hairColor: '#6a3a22', hat: 'crown', hatColor: '#4fb06a', shirt: '#fff3d6', pattern: 'stripe', pants: '#7a5ac8', shoes: '#e9d2a8', extra: 'cape', extraColor: '#e8524a', beard: '#e8e8f0', mustache: '#e8e8f0', body: 'round', eyes: 'happy' },
  nell: { skin: '#c98d62', hair: 'bun', hairColor: '#2a1a14', hat: 'bandana', hatColor: '#4fb06a', shirt: '#7a5238', pattern: 'plaid', pants: '#3a3350', shoes: '#3b2f4a', extra: 'apron', extraColor: '#e9d2a8', body: 'tall' },
  thalo: { skin: '#a86e48', hair: 'tuft', hairColor: '#e8e8f0', hat: 'cap', hatColor: '#2f5f9a', shirt: '#4a7bd8', pattern: 'stripe', pants: '#3a3350', shoes: '#3b2f4a', extra: 'vest', extraColor: '#ffd25a', beard: '#e8e8f0', body: 'round', eyes: 'sleepy' },
  kip: { skin: '#f8dcc0', hair: 'spiky', hairColor: '#c98a3a', hat: 'cap', hatColor: '#e8524a', shirt: '#ffd25a', pattern: 'star', pants: '#2f5f9a', shoes: '#e8524a', extra: 'backpack', extraColor: '#4fb06a', freckles: true, body: 'small', eyes: 'wide' },
  granny: { skin: '#e7b48e', hair: 'bun', hairColor: '#e8e8f0', hat: 'flower', hatColor: '#ff8fb8', shirt: '#ff8fb8', pattern: 'heart', pants: '#7a5238', shoes: '#3b2f4a', extra: 'apron', extraColor: '#fff3d6', glasses: 'round', body: 'small', eyes: 'happy' },
  bramble: { ...COLO_GRUNT, skin: '#c98d62', body: 'round', beard: '#6a3a22', eyes: 'sleepy' },
  brine: { ...COLO_GRUNT, skin: '#f2c9a0', body: 'small', hair: 'spiky', hairColor: '#e8524a', eyes: 'wide' },
};

// ---------------- small helpers ----------------
const coloDone = () => F('colo_done');
const coloTrialsDone = () => ['colo_t_lab', 'colo_t_owl', 'colo_t_sea'].filter(F).length;
// The finale (climb, showdown, chase, heart) has no doors back to the rest of the island. Once the Warden is called this
// says which scene it has reached, so landing on the island, a reload or a clap at the overlook can always pick it up again.
const COLO_FINALE = ['colo_giant', 'colo_shoulders', 'colo_steps'];
function coloFinaleAt() {
  if (!F('colo_called') || F('colo_heart_home')) return null;
  if (F('colo_boss')) return { scene: 'colo_steps', spawn: F('colo_chase') ? { x: 4180, y: 780 } : { x: 160, y: 380 } };
  if (F('colo_climbed')) return { scene: 'colo_shoulders', spawn: { x: 160, y: 420 } };
  return { scene: 'colo_giant', spawn: { x: 200, y: 2140 } };
}
// called from a finale scene's update(): a save that landed in the wrong finale scene (a reload during the fade between two of them) is moved on
function coloFinaleFix(id) {
  if (fade.dir || cutActive() || dlg || modalOpen()) return false;
  const at = coloFinaleAt();
  if (at && at.scene !== id) { goScene(at.scene, at.spawn); return true; }
  if (!at && F('colo_heart_home') && !(id === 'colo_steps' && COLO.replay)) { goScene('colo_village', coloDone() ? { x: 1300, y: 460 } : { x: 1100, y: 460 }); return true; }
  return false;
}
function coloActor(sid, name) { return (SCENES[sid].actors || []).find((a) => a.name === name); }
function coloSecretDraw(c, t) { const g = c.createRadialGradient(0, 0, 0, 0, 0, 30); g.addColorStop(0, 'rgba(255,230,150,.8)'); g.addColorStop(1, 'rgba(255,230,150,0)'); c.fillStyle = g; circ(c, 0, 0, 30); c.fill(); circ(c, 0, 0, 15); fs(c, '#f2c14e'); c.fillStyle = '#a86e28'; circ(c, -5, -3, 3.5); c.fill(); circ(c, 5, -3, 3.5); c.fill(); c.beginPath(); c.moveTo(-3, 3); c.lineTo(3, 3); c.lineTo(0, 7); c.closePath(); c.fill(); c.strokeStyle = '#a86e28'; c.lineWidth = 1.5; c.beginPath(); c.arc(0, 0, 11, 0, TAU); c.stroke(); }
function coloSecret(key, coins, x, y, extra = {}) { return { key: 'secret_colossus_' + key, secret: true, x, y, draw: coloSecretDraw, onGet() { addCoins(coins, x, y); }, ...extra }; }
function coloCoins(prefix, list) { return list.map(([x, y], i) => ({ key: prefix + i, coin: 5, x, y })); }
function coloText(c, text, x, y, size = 16, col = INK, align = 'center') { c.font = `800 ${size}px Sniglet, Nunito, sans-serif`; c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(text, x, y); }
// the runtime state that isn't saved (bosses, chases, animations)
const COLO = { hook: null, pillar: 0, tamX: 0, tamWalk: 0, lab: { room: 0, t: 0 }, sea: null, boss: null, chase: null, camPull: 1, camPullTo: 1, clapRings: [], trial: null, gust: 0, flash: 0 };

// ---------------- the journal ----------------
function coloGoal() {
  if (coloDone()) return S.stamps.includes('colossus') ? 'Island complete! Try the bonus quests in your Journal.' : 'Join the celebration in Laurel Village.';
  if (!F('colo_hook')) return 'Look around Sunhaven Harbor.';
  if (!F('colo_kip_free')) return has('colo_oar') ? 'Use the Long Oar on the fallen pillar.' : 'Free Kip’s cart. Find something long to lever with.';
  if (!F('colo_village_talk')) return 'Head right into Laurel Village.';
  if (!F('colo_oracle_awake')) return 'Climb the Olive Terraces to the Oracle.';
  if (!F('colo_frieze')) return 'Read the Warden’s Frieze in the Valley of the Sleepers.';
  if (!F('colo_scope')) return 'Look at the Warden through the lighthouse telescope.';
  if (!F('colo_twist')) return 'Ring the cliff bell to lure the Warden.';
  if (!F('colo_trials_open')) return 'Tell the Oracle what happened on the cliffs.';
  if (coloTrialsDone() < 3) return `Pass the Oracle’s three trials (${coloTrialsDone()} of 3 done).`;
  if (coloGardenActive()) return coloGardenGoal();
  if (!F('colo_stair_open')) return 'Ask the Oracle to unlock the Storm Stair.';
  if (!F('colo_power')) return 'Climb the Storm Stair to Kelavo’s Drum.';
  if (!F('colo_tempdoor')) return 'Press Q to Thunder Clap the cracked door.';
  if (!F('colo_called')) return 'Thunder Clap at the overlook to call the Warden.';
  if (!F('colo_heart_home') && scene && scene.island === 'colossus' && !COLO_FINALE.includes(scene.id)) return 'Thunder Clap at the temple overlook to rejoin the Warden.';
  if (!F('colo_climbed')) return 'Climb the Warden up to his shoulders!';
  if (!F('colo_boss')) return COLO.boss?.phase ? 'Stop Tavia on the Warden’s shoulders!' : 'Use the bell rack beside the Warden’s left ear.';
  if (!F('colo_chase')) return 'Chase Tavia down the Thousand Steps!';
  if (!F('colo_heart_home')) return 'Put the heart-stone back in the Warden’s chest.';
  return 'Join the celebration in Laurel Village.';
}
function coloQuests() {
  const q = [
    { name: 'Free Kip’s cart', done: F('colo_kip_free'), hint: 'A long oar and a rock make a lever. Put the rock close to the pillar.' },
  ];
  if (F('colo_kip_free')) q.push({ name: 'Wake the Oracle', done: F('colo_oracle_awake'), hint: 'Laurel Village → the Terrace Stair → up the terraces to the Sanctum. She naps. A loud gong helps.' });
  if (F('colo_oracle_awake')) q.push({ name: 'Read the Warden’s Frieze', done: F('colo_frieze'), hint: 'Valley of the Sleepers (right of the village). Put the four tiles in story order.' });
  if (F('colo_frieze')) q.push({ name: 'Spy on the Warden', done: F('colo_scope'), hint: 'The lighthouse telescope on the cliffs. Find three odd things on the giant.' });
  if (F('colo_scope')) q.push({ name: 'Lure the Warden to the cliffs', done: F('colo_twist'), hint: 'Ring the great bell on the cliffs. Tavia has a “plan”.' });
  if (F('colo_twist')) {
    q.push({ name: 'Report to the Oracle', done: F('colo_trials_open'), hint: 'The Sanctum at the top of the Olive Terraces.' });
    if (F('colo_trials_open')) {
      q.push({ name: 'Trial of Wits: the Turning Labyrinth', done: F('colo_t_lab'), hint: 'The arch in the Sanctum. Follow the Shepherd’s Path on your Star Map, one star pattern per chamber.' });
      q.push({ name: 'Trial of Riddles: Threeface the Owl', done: F('colo_t_owl'), hint: 'Owl Grove (right of the terraces). Three faces, three riddles. One wants to SEE something with teeth.' });
      q.push({ name: 'Trial of Courage: the Sea Cave', done: F('colo_t_sea'), hint: 'Rope down from the cliffs. Thalo at the harbor has a knife for knots.' });
    }
  }
  if (coloGardenActive() || F('colo_harvest')) q.push({ name: 'The orchard under the sea', done: F('colo_harvest'), hint: coloGardenGoal() });
  if (coloTrialsDone() === 3) q.push({ name: 'Earn the Thunder Clap', done: F('colo_power'), hint: 'The Storm Stair behind the Oracle. Put your three tokens on Kelavo’s Drum.' });
  if (F('colo_power')) q.push({ name: 'Climb the Bronze Warden', done: F('colo_climbed'), hint: 'Clap at the temple overlook (clap there again if you ever leave him). Clap away cracked plates and dizzy drones on the way up.' });
  if (F('colo_climbed')) q.push({ name: 'Win back the heart-stone', done: F('colo_heart_home'), hint: F('colo_chase') ? 'The Warden is kneeling at the foot of the Thousand Steps. Use the Heart-Stone on his chest.' : F('colo_boss') ? 'Run down the Thousand Steps after Tavia. Jump the gaps!' : COLO.boss?.phase ? 'Break her fans, stun all three drones at once, then smash her cracked barricade.' : 'At the bell rack, the sea bells must outweigh the town bells. Or challenge Tavia directly.' });
  // side quests
  if (F('colo_village_talk')) q.push({ name: 'Granny Calla’s missing honey cakes', done: F('colo_cakes'), hint: 'Someone with a tour flag was seen near the stall at dawn. Check the tour tent… once it’s open.' });
  if (F('colo_twist')) q.push({ name: 'Search Tavia’s tour tent', done: F('colo_tent_seen'), hint: 'The striped tent at the harbor. Read everything.' });
  return q;
}
function coloBonus() {
  return [
    { name: 'Stair Sprinter: beat the Thousand Steps in 25 seconds', done: F('colo_b_sprint'), hint: `Touch the Echo Stone in Kelavo’s temple to run the steps again.${getF('colo_best', 0) ? ' Best: ' + getF('colo_best', 0).toFixed(1) + 's' : ''}` },
    { name: 'Midnight Riddles: answer Threeface’s hard set', done: F('colo_b_riddles'), hint: 'Visit the owl after the island is saved. Think about thunder, stars and levers. One wrong answer and the set starts again.' },
    { name: 'Find the hidden bronze pet', done: !!(S.pets || []).includes('colo_owlet'), hint: 'Something chirps behind a cracked wall deep in the Turning Labyrinth. You’ll need thunder.' },
  ];
}

// ---------------- items ----------------
function coloIconBase(c, col) { c.fillStyle = 'rgba(0,0,0,.14)'; ell(c, 32, 56, 22, 5); c.fill(); }
ITEMS.colo_oar = { name: 'Long Oar', desc: 'A fisher’s oar, longer than you are. A lever waiting to happen.', icon(c) { coloIconBase(c); c.save(); c.translate(32, 32); c.rotate(-0.7); rr(c, -4, -30, 8, 46, 3); fs(c, '#c08a52'); c.beginPath(); c.ellipse(0, 24, 9, 16, 0, 0, TAU); fs(c, '#d9a46a'); c.restore(); } };
ITEMS.colo_card = { name: 'Colossus Card', desc: 'Kip’s rarest trading card: TAMBERON, the Bronze Warden.', read: { title: 'Colossus Card #1 — TAMBERON', style: 'poster', text: '*TAMBERON, the Bronze Warden.* Height: nine houses. Weight: “Don’t ask.”\nPOWER: Guarding! Sleeping! More guarding!\n*Heart:* the Sunstone, set glowing in his chest by Kelavo the Drummer. As long as it glows, he sleeps.\nFUN FACT: Tam follows bells. The old sea road had four. Each footfall lifted a bridge out of the waves.' },
  icon(c, t) { coloIconBase(c); rr(c, 14, 6, 36, 50, 5); fs(c, '#fff3d6'); rr(c, 18, 10, 28, 30, 3); fs(c, '#7cc0ee', 1.5); c.fillStyle = '#b5803e'; rr(c, 25, 18, 14, 22, 4); c.fill(); circ(c, 32, 15, 6); c.fill(); c.fillStyle = '#ffd25a'; circ(c, 32, 27, 3 + Math.sin(t * 4) * 0.6); c.fill(); c.fillStyle = '#e8524a'; c.fillRect(18, 44, 28, 6); } };
ITEMS.colo_stub = { name: 'Ticket Stub', desc: 'Found by the Warden’s empty cradle.', read: { title: 'A torn ticket stub', style: 'letter', text: '*LARK’S LEGENDARY TOURS* — “Every Myth, Guaranteed!”\nMOONLIGHT TOUR: Valley of the Sleepers.\nDate: last night. Time: 2 a.m.\nGuests: 0. Guide: 1.\n(Who takes a tour at 2 a.m. with no guests?)\nOn the back, in tiny print: *RAMPAGE TOUR*. Stops at Kip’s cart, school, bakery and baths. Refunds only if your building survives.' },
  icon(c) { coloIconBase(c); c.save(); c.translate(32, 32); c.rotate(-0.15); rr(c, -24, -13, 48, 26, 3); fs(c, '#ffd25a'); c.setLineDash([3, 3]); c.strokeStyle = '#9a6a2a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(8, -12); c.lineTo(8, 12); c.stroke(); c.setLineDash([]); coloText(c, 'LARK', -8, 0, 10, '#7a4a1a'); c.restore(); } };
ITEMS.colo_starmap = { name: 'Star Map of Pell', desc: 'The Shepherd’s Path: four star pictures in order. Sailors used it to remember the way home.', read: () => coloStarMapNote(),
  icon(c, t) { coloIconBase(c); rr(c, 8, 10, 48, 40, 4); fs(c, '#2a3a6a'); c.fillStyle = '#fff6c0'; for (const [x, y] of [[16, 20], [22, 30], [30, 24], [40, 36], [48, 18], [36, 16]]) { star(c, x, y, 3 + Math.sin(t * 3 + x) * 0.6, 1.2); c.fill(); } } };
ITEMS.colo_tablet = { name: 'Trial Tablet', desc: 'The Oracle’s tablet with three empty hollows: wits, riddles and courage.', examine() { coloTabletNote(); },
  icon(c) { coloIconBase(c); rr(c, 10, 8, 44, 48, 8); fs(c, '#e6dcc4'); [['colo_t_lab', '#4fb06a'], ['colo_t_owl', '#9b7bff'], ['colo_t_sea', '#62c6c9']].forEach(([f, col], i) => { circ(c, 32, 19 + i * 13, 5); fs(c, F(f) ? col : '#b8aa8a', 1.5); }); } };
ITEMS.colo_gear = { name: 'Bronze Gear', desc: 'A spare gear from Thea’s olive press. It has teeth, but it never bites.', icon(c, t) { coloIconBase(c); gearShape(c, 32, 30, 20, 10, t * 0.5, '#d9a24a'); circ(c, 32, 30, 6); fs(c, '#8a5a2a'); } };
ITEMS.colo_knife = { name: 'Shell Knife', desc: 'Thalo’s net-cutter: a sharp shell blade on a driftwood handle.', icon(c) { coloIconBase(c); c.save(); c.translate(32, 32); c.rotate(0.6); rr(c, -4, 2, 8, 24, 3); fs(c, '#8a6a4a'); c.beginPath(); c.moveTo(-8, 2); c.quadraticCurveTo(-10, -22, 0, -28); c.quadraticCurveTo(10, -18, 8, 2); c.closePath(); fs(c, '#f4e6f0'); c.restore(); } };
ITEMS.colo_laurel = { name: 'Laurel of Wits', desc: 'Proof you beat the Turning Labyrinth.', icon(c) { coloIconBase(c); c.lineWidth = 4; c.strokeStyle = '#4f8a3a'; c.beginPath(); c.arc(32, 32, 18, 0.5, Math.PI * 2 - 0.5 + Math.PI); c.stroke(); for (let i = 0; i < 10; i++) { const a = 0.6 + i * 0.5; c.save(); c.translate(32 + Math.cos(a) * 18, 32 + Math.sin(a) * 18); c.rotate(a); c.beginPath(); c.ellipse(0, 0, 7, 3.5, 0.6, 0, TAU); fs(c, i % 2 ? '#6cc26a' : '#4fb06a', 1.5); c.restore(); } } };
ITEMS.colo_feather = { name: 'Feather of Riddles', desc: 'A stone feather from Threeface. Warm, somehow.', icon(c) { coloIconBase(c); c.save(); c.translate(32, 32); c.rotate(-0.6); c.beginPath(); c.moveTo(0, 26); c.quadraticCurveTo(-16, 0, 0, -26); c.quadraticCurveTo(16, 0, 0, 26); fs(c, '#b8a8e8'); c.strokeStyle = '#6a5aa8'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 26); c.lineTo(0, -22); c.stroke(); c.restore(); } };
ITEMS.colo_pearl = { name: 'Pearl of Courage', desc: 'Sneezed out by a five-necked sea serpent. Still a bit damp.', icon(c, t) { coloIconBase(c); circ(c, 32, 32, 16); fs(c, '#e8f4ff'); c.fillStyle = `rgba(255,255,255,${0.6 + Math.sin(t * 3) * 0.2})`; circ(c, 26, 26, 5); c.fill(); c.fillStyle = 'rgba(120,200,220,.35)'; circ(c, 36, 38, 7); c.fill(); } };
ITEMS.colo_heart = { name: 'Heart-Stone', desc: 'The Warden’s heart: a sun-gold seed-shaped stone, warm as a cat in a sunbeam.', icon(c, t) { coloIconBase(c); c.fillStyle = `rgba(255,210,90,${0.35 + Math.sin(t * 4) * 0.15})`; circ(c, 32, 30, 26); c.fill(); c.beginPath(); c.moveTo(32, 8); c.lineTo(50, 26); c.lineTo(40, 50); c.lineTo(24, 50); c.lineTo(14, 26); c.closePath(); fs(c, '#ffc83a'); c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.moveTo(32, 12); c.lineTo(42, 24); c.lineTo(30, 24); c.closePath(); c.fill(); } };

// ---------------- the power: Thunder Clap ----------------
function coloClapIcon(c) {
  c.fillStyle = '#2a3a6a'; circ(c, 32, 32, 28); c.fill();
  c.strokeStyle = 'rgba(255,214,90,.8)'; c.lineWidth = 3; for (const r of [20, 26]) { c.beginPath(); c.arc(32, 32, r, -0.6, 0.6); c.stroke(); c.beginPath(); c.arc(32, 32, r, Math.PI - 0.6, Math.PI + 0.6); c.stroke(); }
  for (const k of [-1, 1]) { c.save(); c.translate(32 + k * 6, 34); c.rotate(k * 0.35); rr(c, -7, -14, 14, 24, 6); fs(c, '#f2c9a0'); c.restore(); }
  c.beginPath(); c.moveTo(34, 4); c.lineTo(26, 22); c.lineTo(34, 22); c.lineTo(28, 36); c.lineTo(42, 16); c.lineTo(34, 16); c.lineTo(40, 4); c.closePath(); fs(c, '#ffd25a');
}
POWERS.colo_clap = {
  name: 'Thunder Clap', island: 'colossus', color: '#ffd45a', cooldown: 1.1,
  desc: 'Press Q to clap a booming shockwave, like Kelavo’s drum. It stuns creatures and machines nearby and breaks cracked stone and bronze.',
  icon(c) { coloClapIcon(c); },
  use(handled) { coloClapFx(); coloClapHazards(); },
};
// The shockwave: always looks and sounds great, wherever you are.
function coloClapFx() {
  if (!scene) return;
  const x = P.x, y = P.y - 56;
  sfx('bong'); sfx('crack'); setTimeout(() => sfx('thud'), 90);
  shake(9, 0.35); flash('#fff3c4', 0.35);
  for (let i = 0; i < 28; i++) { const a = i / 28 * TAU; particles.push({ x: x + Math.cos(a) * 20, y: y + Math.sin(a) * 20, vx: Math.cos(a) * 520, vy: Math.sin(a) * 520, g: 0, life: 0.45, t: 0, col: i % 2 ? '#ffe68a' : '#fff', r: 4, star: i % 3 === 0 }); }
  burst(x, y, ['#ffd25a', '#fff6d0', '#9fd8ff'], 14, 200);
  projectiles.push({ x, y, t: 0, dead: false, update(dt, p) { p.t += dt; if (p.t > 0.5) p.dead = true; }, draw(c, p) { const k = p.t / 0.5; c.save(); c.globalAlpha = (1 - k) * 0.9; c.lineWidth = 10 * (1 - k) + 2; c.strokeStyle = '#ffe58a'; c.beginPath(); c.ellipse(p.x, p.y, 30 + k * 280, 22 + k * 170, 0, 0, TAU); c.stroke(); c.lineWidth = 3; c.strokeStyle = '#ffffff'; c.beginPath(); c.ellipse(p.x, p.y, 20 + k * 220, 14 + k * 130, 0, 0, TAU); c.stroke(); c.restore(); } });
  if (typeof r3Active === 'function' && r3Active() && R3.root) { try { colo3ClapRing(x, y); } catch (e) { console.error(e); } }
}
function coloClapHazards() {
  for (const h of hazards) { if (!h.onPower) continue; const hx = h.x ?? P.x, hy = h.y ?? P.y; if (Math.hypot(hx - P.x, hy - (P.y - 50)) < (h.powerRange || 330)) { try { h.onPower('colo_clap', h); } catch (e) { console.error(e); } } }
}
function colo3ClapRing(x, y) {
  const T3 = THREE, rings = [];
  for (let i = 0; i < 2; i++) {
    const m = new T3.Mesh(M3.geo('coloRing', () => new T3.TorusGeometry(1, 0.06, 6, 48)), new T3.MeshBasicMaterial({ color: new T3.Color(i ? '#ffffff' : '#ffd86a'), transparent: true, opacity: 0.9, blending: T3.AdditiveBlending, depthWrite: false }));
    m.position.set(x, -y, 30); m.userData.dynamic = true; R3.root.add(m); rings.push(m);
    const m2 = new T3.Mesh(M3.geo('coloRing', () => new T3.TorusGeometry(1, 0.06, 6, 48)), m.material); m2.rotation.x = Math.PI / 2; m2.position.set(x, -(P.y - 4), 0); m2.userData.dynamic = true; R3.root.add(m2); rings.push(m2);
  }
  const glow = K3.glow({ x, y, z: 40, r: 90, col: '#ffe08a', opacity: 0.9, parent: R3.root }); glow.userData.dynamic = true;
  const t0 = T;
  R3.anims.push(() => {
    const k = (T - t0) / 0.55; if (k > 1) { rings.forEach((m) => { m.visible = false; }); glow.visible = false; return; }
    rings.forEach((m, i) => { const s = 30 + k * (i % 2 ? 340 : 300) * (i > 1 ? 0.8 : 1); m.scale.set(s, s, s); m.material.opacity = 0.9 * (1 - k); });
    glow.scale.setScalar(180 + k * 500); glow.material.opacity = 0.9 * (1 - k);
  });
}

// ---------------- the hidden pet ----------------
PETS.colo_owlet = { name: 'Bolt the Bronze Owlet', desc: 'A tiny clockwork owl from the Turning Labyrinth. Hoots at thunder.', price: 0, where: 'Behind a cracked wall in the Turning Labyrinth', fly: true,
  lines: ['Hoo-BOOM!', 'Hoo hoo! (That means “left”.)', '*whirr* *click* hoo!', 'Hoo goes there?', 'I am small but I am BRONZE.'],
  model3d(K) {
    const B = { col: '#c48a42', metal: 0.75, rough: 0.32 };
    const body = K.group({ x: 0, y: 0, z: 0, dynamic: true });
    K.sphere({ parent: body, x: 0, y: 0, r: 13, sy: 1.15, ...B });
    K.sphere({ parent: body, x: 0, y: -16, r: 11, ...B });
    for (const k of [-1, 1]) { K.sphere({ parent: body, x: k * 5, y: -17, z: 9, r: 4.5, col: '#fff3c4', glow: 2.2 }); K.cone({ parent: body, x: k * 7, y: -26, r: 3, h: 7, col: '#8a5a2a', metal: 0.6 }); }
    K.cone({ parent: body, x: 0, y: -12, z: 10, r: 2.5, h: 5, col: '#ffd25a', rx: Math.PI / 2 });
    const wings = [-1, 1].map((k) => { const w = K.group({ parent: body, x: k * 12, y: -4, z: 0, dynamic: true }); K.sphere({ parent: w, x: k * 6, y: 0, r: 9, sx: 0.5, sy: 1, sz: 0.7, col: '#9a6a32', metal: 0.7, rough: 0.35 }); return w; });
    return (t) => { body.position.y = Math.sin(t * 4) * 2; wings.forEach((w, i) => { w.rotation.z = (i ? -1 : 1) * (0.3 + Math.sin(t * 18) * 0.5); }); };
  },
  draw(c, t) { circ(c, 0, -10, 12); fs(c, '#c48a42'); circ(c, 0, -26, 10); fs(c, '#c48a42'); c.fillStyle = '#fff3c4'; circ(c, -4, -27, 3.5); c.fill(); circ(c, 4, -27, 3.5); c.fill(); const f = Math.sin(t * 18) * 6; c.beginPath(); c.ellipse(-13, -12 - f, 5, 9, -0.4, 0, TAU); fs(c, '#9a6a32'); c.beginPath(); c.ellipse(13, -12 - f, 5, 9, 0.4, 0, TAU); fs(c, '#9a6a32'); },
};

// ---------------- badges ----------------
BADGES.colo_lever = { name: 'Give Me a Lever', desc: 'Lifted a temple pillar with an oar and a rock. Simple machines are strong machines.' };
BADGES.colo_trials = { name: 'Oracle-Approved', desc: 'Passed all three Oracle Trials of Colossus Cay.' };
BADGES.colo_owl = { name: 'Owl Be Right', desc: 'Answered all three of Threeface’s riddles without a single wrong guess.' };
BADGES.colo_knot = { name: 'Knot a Problem', desc: 'Untangled every neck of the five-necked Grumbletide.' };
BADGES.colo_nohit = { name: 'Untouchable Tour', desc: 'Foiled Tavia’s tour without getting hit.' };
BADGES.colo_friend = { name: 'Hello, Old Friend', desc: 'Woke the sleeping Warden with a gentle clap, just to say hi.', secret: true };

// ---------------- letters from the tour tent ----------------
SAGA.colo_file1 = { n: 14, island: 'colossus', title: 'Lark’s Private Itinerary', style: 'letter',
  text: 'Print a ticket for the Warden’s walk. Remove heart-stone or he’ll fall asleep halfway through. Ring at cart, school, bakery, baths. Sell souvenir rubble.\n\nBelow, in small uncertain letters: If he misses the bakery, cancel the rubble order.' };
SAGA.colo_file2 = { n: 15, island: 'colossus', title: 'A Letter Signed “C.”', style: 'letter',
  text: 'Tavia,\nWhen you were small you’d sit in the fork of the last olive tree and tell stories to the bees. We used to stand underneath and listen. You already had an audience. You could have asked.\nLove, Granny Calla' };

// notes used by items
function coloStarMapNote() {
  return { title: 'The Star Map of Pell', style: 'book', w: 440, h: 170,
    text: 'Pell the Star-Shepherd walks his flock across the sky each night. Sailors sang his path so they could steer home in the dark: *first the Crook, then the Lamb, then the Lyre, and last the Lantern.*\nA star picture with a story is easier to remember than a hundred loose dots. That’s why every people on every coast has named the stars.',
    draw(c, w, h) { c.fillStyle = '#1f2c55'; rr(c, 0, 0, w, h, 10); c.fill(); const names = ['1. The Crook', '2. The Lamb', '3. The Lyre', '4. The Lantern']; COLO_CONST_ORDER.forEach((k, i) => { coloConstDraw(c, k, 20 + i * 106, 18, 88, 110, T); coloText(c, names[i], 64 + i * 106, 150, 13, '#ffe7a0'); }); } };
}
function coloTabletNote() {
  const row = (f, name) => `${F(f) ? '✓' : '○'} ${name}`;
  openNote({ title: 'The Trial Tablet', style: 'paper', text: `${row('colo_t_lab', 'Laurel of Wits: the Turning Labyrinth')}\n${row('colo_t_owl', 'Feather of Riddles: Threeface the Owl')}\n${row('colo_t_sea', 'Pearl of Courage: the Sea Cave')}\nFill all three hollows and the Storm Stair will open.` });
}

// ============================================================
// 3D KIT for Colossus Cay: warm Mediterranean light, marble, bronze, deep blue sea.
// All helpers build in game coords (y down, z depth) through the shared kit K.
// ============================================================
const CC = {
  marble: '#f2ecdc', marbleSh: '#d8cdb4', marbleDk: '#b9ab8c', sand: '#e9cd92', stone: '#cdb68a', stoneDk: '#a88e62',
  terra: '#c8643a', tile: '#c0583a', white: '#f8f3e8', blue: '#2f72bd', blueDk: '#1f4f8a', bronze: '#b5803e', bronzeDk: '#7f5428',
  patina: '#5fa898', gold: '#f2c14e', olive: '#7d9450', oliveLt: '#a9b87c', oliveDk: '#56703a', cypress: '#3b5a33', trunk: '#7a6248',
  grass: '#b9a35e', dry: '#cdb36a', sea: '#1d7fc0', seaDeep: '#0c3f72', rock: '#b49a78', rockDk: '#8a7258', ink: '#2a1f35', pink: '#d9488a', cloth: '#e8524a',
};
const coloB = (o = {}) => ({ col: CC.bronze, metal: 0.74, rough: 0.34, ...o });
const coloBD = (o = {}) => ({ col: CC.bronzeDk, metal: 0.62, rough: 0.44, ...o });
const coloMar = (o = {}) => ({ col: CC.marble, rough: 0.55, tex: 'stone', tile: 160, ...o });
function colo3On() { return typeof r3Active === 'function' && r3Active(); }

// ---- sky, sea, sun, distant islands, clouds ----
function colo3Sky(K, sc, o = {}) {
  const x1 = -3000, x2 = (sc.w || 2000) + 3000;
  if (o.sun !== false) K.sun({ x: o.sunX ?? 640, y: o.sunY ?? 70, z: -9000, r: 64, col: o.sunCol || '#fff4d2', halo: o.halo || '#ffd48a' });
  if (o.sea !== false) K.water({ x1: x1 - 4000, x2: x2 + 4000, y: o.seaY ?? 520, z1: -9500, z2: o.seaZ2 ?? -760, col: o.seaCol || '#1f7fc4', amp: 3, deep: '#0c3f72', opacity: 0.96 });
  if (o.islands !== false) { K.hills({ x1: x1 - 2000, x2: x2 + 2000, y: o.seaY ?? 520, z: -6400, h: 10, amp: 110, freq: 5, seed: 3, col: '#9cb0c4' }); K.hills({ x1: x1, x2: x2, y: o.seaY ?? 520, z: -4600, h: -40, amp: 120, freq: 7, seed: 8, col: '#b6b0a0' }); }
  const n = o.clouds ?? 6;
  for (let i = 0; i < n; i++) colo3Cloud(K, { x: x1 + 1500 + i * ((x2 - x1 - 3000) / n), y: (o.cloudY ?? 40) + (i % 3) * 50, z: -3200 - (i % 2) * 800, s: 1.2 + M3.hsh(i + 4) * 0.8, col: o.cloudCol || '#fffaf0', shade: o.cloudSh || '#f2dcc0', drift: 6 });
  if (o.gulls !== false) colo3Gulls(K, sc, o.gullN || 2);
}
function colo3Cloud(K, o) { const g = K.cloud(o); M3.bake(g); return g; }
function colo3Post(K, x, y, text, o = {}) { return K.sign({ x, y, z: o.z ?? -30, w: o.w || 130, h: 46, postH: o.postH ?? 70, text, col: '#e9d6a8', ink: '#3a2a1a' }); }
// a soft shaft of light: fades out towards both edges and both ends, so it never reads as a hard-edged slab.
// o.beam: a beam that starts bright at its left end (a lamp) and fades along its length instead.
function colo3Shaft(K, o) {
  const a = o.a ?? 0.2, rgb = o.rgb || '255,242,192';
  const m = K.picture({ x: o.x, y: o.y, z: o.z, w: o.w, h: o.h, rz: o.rz, parent: o.parent, basic: true, fog: false, res: 0.5, key: ['coloshaft', rgb, a, o.w, o.h, o.beam ? 'b' : 's'].join('|'), draw(c, w, h) {
    const g1 = o.beam ? c.createLinearGradient(0, 0, w, 0) : c.createLinearGradient(0, 0, 0, h);
    if (o.beam) { g1.addColorStop(0, `rgba(${rgb},${a})`); g1.addColorStop(0.5, `rgba(${rgb},${a * 0.45})`); g1.addColorStop(1, `rgba(${rgb},0)`); }
    else { g1.addColorStop(0, `rgba(${rgb},0)`); g1.addColorStop(0.3, `rgba(${rgb},${a})`); g1.addColorStop(0.65, `rgba(${rgb},${a})`); g1.addColorStop(1, `rgba(${rgb},0)`); }
    c.fillStyle = g1; c.fillRect(0, 0, w, h);
    c.globalCompositeOperation = 'destination-in';
    const g2 = o.beam ? c.createLinearGradient(0, 0, 0, h) : c.createLinearGradient(0, 0, w, 0);
    g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(0.5, 'rgba(0,0,0,1)'); g2.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g2; c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'source-over';
  } });
  m.material.depthWrite = false; m.material.side = K.T.DoubleSide;
  return m;
}
// Is there somewhere to stand less than 150 below this ledge? A figure is 118 tall, so a ledge that low, built at full
// depth, slices the head of whoever stands under it. Low ledges are built behind the walking line instead (see below).
function coloLowPlat(sc, p) {
  const under = (x1, x2, y) => x2 > p.x + 10 && x1 < p.x + p.w - 10 && y - p.y > 20 && y - p.y < 150;
  return (sc.grounds || []).some((g) => under(g[0], g[1], g[2])) || (sc.plats || []).some((q) => q !== p && under(q.x, q.x + q.w, q.y));
}
// the stone ledge every marble platform uses (top surface at local y 0). o.col / o.under recolour it.
function coloStonePlat(K, q, o = {}) {
  const lo = q.low3d, d = lo ? 44 : 96, z = lo ? -26 : 0;
  K.box({ x: q.w / 2, y: 22, w: q.w + 6, h: 22, d, z, ...coloMar({ col: o.col || (q.crumble ? '#d8c4a0' : CC.marble) }), r: 5 });
  K.box({ x: q.w / 2, y: 30, w: q.w - 10, h: 8, d: lo ? 36 : 80, z: lo ? -28 : -6, col: o.under || CC.marbleSh, rough: 0.7 });
  if (q.crumble) for (let i = 1; i < 3; i++) K.box({ x: q.w * i / 3, y: 23, w: 3, h: 24, d: d + 2, z, col: '#7a6a50' });
}
function colo3Gulls(K, sc, n) {
  const gs = [];
  for (let i = 0; i < n; i++) {
    const g = K.group({ x: 0, y: 0, z: -600 - i * 220, dynamic: true });
    const w1 = K.box({ parent: g, x: -9, y: 0, w: 18, h: 2, d: 6, col: '#ffffff', cast: false }), w2 = K.box({ parent: g, x: 9, y: 0, w: 18, h: 2, d: 6, col: '#ffffff', cast: false });
    K.sphere({ parent: g, x: 0, y: 0, r: 4, sx: 1.6, col: '#ffffff', cast: false });
    gs.push([g, w1, w2, i]);
  }
  K.anim((t) => { for (const [g, w1, w2, i] of gs) { const a = t * 0.12 + i * 1.7, cx = (sc.w || 2000) / 2; g.position.set(cx + Math.sin(a) * (700 + i * 120), -(120 + i * 30 + Math.sin(a * 2.3) * 30), g.position.z); g.rotation.y = Math.cos(a) > 0 ? 0 : Math.PI; const f = Math.sin(t * 7 + i) * 0.5; w1.rotation.z = f; w2.rotation.z = -f; } });
}
// hazy golden hills with cypresses, behind the set
function colo3Hills(K, sc, o = {}) {
  const x1 = -2600, x2 = (sc.w || 2000) + 2600, y = o.y ?? 470;
  K.hills({ x1, x2, y: y + 40, z: o.z1 ?? -2600, h: o.h1 ?? 150, amp: 140, freq: 6, seed: o.seed || 2, col: o.c1 || '#c9b27a' });
  K.hills({ x1, x2, y: y + 40, z: o.z2 ?? -1700, h: o.h2 ?? 70, amp: 90, freq: 8, seed: (o.seed || 2) + 5, col: o.c2 || '#b9a35e' });
  if (o.cypress !== false) for (let i = 0; i < (o.nCyp ?? 14); i++) { const x = x1 + 800 + M3.hsh(i * 3.7 + (o.seed || 0)) * (x2 - x1 - 1600); colo3Cypress(K, x, y + 10 - M3.hsh(i) * 60, (o.z2 ?? -1700) + 120 + M3.hsh(i * 2) * 200, 120 + M3.hsh(i * 5) * 90); }
}
function colo3Cypress(K, x, y, z, h = 160) {
  K.cyl({ x, y, z, r: 5, h: h * 0.15, col: CC.trunk });
  K.sphere({ x, y: y - h * 0.55, z, r: h * 0.16, sy: 3.1, col: CC.cypress, ico: 1, flat: true, rough: 0.9 });
  K.sphere({ x: x + h * 0.03, y: y - h * 0.72, z: z + 6, r: h * 0.1, sy: 3, col: '#4a6c3e', ico: 1, flat: true, rough: 0.9 });
}
// a gnarled olive tree with silver-green clouds of leaves
function colo3Olive(K, x, y, z, s = 1, seed = 0) {
  const g = K.group({ x, y, z, s });
  K.into(g, () => {
    const tc = '#857058';
    const a = K.cyl({ x: 0, y: 0, r: 13, rt: 9, h: 70, col: tc, tex: 'bark', tile: 60 }); a.rotation.z = 0.18 + M3.hsh(seed) * 0.1;
    const b = K.cyl({ x: 10, y: -55, r: 8, rt: 5, h: 60, col: tc, tex: 'bark' }); b.rotation.z = -0.5; b.position.x = 18;
    const c = K.cyl({ x: -14, y: -55, r: 7, rt: 4, h: 55, col: tc, tex: 'bark' }); c.rotation.z = 0.6; c.position.x = -20;
    for (let i = 0; i < 6; i++) { const ang = M3.hsh(i + seed * 3) * 6.28, rr = 26 + M3.hsh(i * 7 + seed) * 26; K.sphere({ x: Math.cos(ang) * rr, y: -100 - M3.hsh(i * 5 + seed) * 40, z: Math.sin(ang) * rr * 0.7, r: 30 + M3.hsh(i * 3 + seed) * 14, sy: 0.72, col: [CC.olive, CC.oliveLt, '#8ea25e'][i % 3], ico: 1, tex: 'leaves', rough: 0.9 }); }
    for (let i = 0; i < 5; i++) K.sphere({ x: -30 + M3.hsh(i * 9 + seed) * 60, y: -88 - M3.hsh(i * 4) * 30, z: 30, r: 3, col: '#3a3048', rough: 0.4 });
  });
  return g;
}
// fluted marble column with base and capital. x,y = base centre (y = foot)
function colo3Column(K, x, y, z, h = 260, o = {}) {
  const r = o.r || 20, col = o.col || CC.marble, g = K.group({ x, y, z, parent: o.parent, when: o.when });
  K.into(g, () => {
    K.box({ x: 0, y: 0, w: r * 2.8, h: 12, d: r * 2.8, col: o.base || CC.marbleSh, r: 2 });
    K.cyl({ x: 0, y: -12, r: r * 1.15, h: 10, col, seg: 20 });
    K.cyl({ x: 0, y: -22, r, rt: r * 0.88, h: h - 50, col, seg: 16, flat: true, rough: 0.5 });
    K.cyl({ x: 0, y: -h + 28, r: r * 0.95, rt: r * 1.35, h: 14, col, seg: 20 });
    K.box({ x: 0, y: -h + 14, w: r * 3, h: 14, d: r * 3, col: o.base || CC.marbleSh, r: 2 });
    if (o.broken) K.box({ x: 4, y: -h + 14, w: r * 2, h: 10, d: r * 2, col: CC.marbleDk, rz: 0.3 });
  });
  return g;
}
// a colonnade with architrave and (optional) pediment. Columns from x1 to x2.
function colo3Colonnade(K, x1, x2, y, z, n, h, o = {}) {
  const step = (x2 - x1) / Math.max(1, n - 1);
  for (let i = 0; i < n; i++) { if (o.skip && o.skip.includes(i)) continue; colo3Column(K, x1 + i * step, y, z, h, { r: o.r || 20 }); }
  if (o.top !== false) {
    K.box({ x: (x1 + x2) / 2, y: y - h, w: x2 - x1 + 80, h: 30, d: (o.d || 60), z, ...coloMar({ col: CC.marbleSh }) });
    K.box({ x: (x1 + x2) / 2, y: y - h - 30, w: x2 - x1 + 90, h: 26, d: (o.d || 60) + 6, z, col: o.frieze || CC.marble, rough: 0.5 });
    if (o.band) K.box({ x: (x1 + x2) / 2, y: y - h - 34, w: x2 - x1 + 92, h: 16, d: 4, z: z + (o.d || 60) / 2 + 4, col: o.band, rough: 0.6, cast: false });
    if (o.pediment) { const w = x2 - x1 + 100; K.extrude({ pts: [[(x1 + x2) / 2 - w / 2, y - h - 56], [(x1 + x2) / 2 + w / 2, y - h - 56], [(x1 + x2) / 2, y - h - 56 - (o.pedH || 90)]], d: (o.d || 60) + 10, z, col: CC.marble, rough: 0.55 }); K.extrude({ pts: [[(x1 + x2) / 2 - w / 2 + 30, y - h - 60], [(x1 + x2) / 2 + w / 2 - 30, y - h - 60], [(x1 + x2) / 2, y - h - 46 - (o.pedH || 90) + 22]], d: 4, z: z + (o.d || 60) / 2 + 6, col: o.pedCol || '#c9b48a', cast: false }); }
  }
}
// a market awning you can climb on: striped cloth that reaches forward from its stall, all of it behind the walking
// line (the engine's own awning is a slab across the line, with a scalloped edge that cut through people's hair)
function coloAwningPlat(cols) {
  return (K, p) => { for (let i = 0; i < 8; i++) { K.box({ x: (i + 0.5) * p.w / 8, y: 9, w: p.w / 8 + 0.4, h: 9, d: 88, z: -49, col: cols[i % 2], rough: 0.9 }); K.sphere({ x: (i + 0.5) * p.w / 8, y: 12, z: -6, r: p.w / 16, sy: 0.6, col: cols[i % 2] }); } };
}
// stepped marble platform (stylobate)
function colo3Steps(K, x, y, z, w, d, n = 3, sh = 14) { for (let i = 0; i < n; i++) K.box({ x, y: y - i * sh, w: w - i * 30, h: sh, d: d - i * 24, z, ...coloMar({ col: i % 2 ? CC.marble : CC.marbleSh }) }); }
// a whitewashed village house with blue door and shutters, flat roof or a dome
function colo3House(K, x, y, z, w = 220, h = 170, o = {}) {
  const d = o.d || 150, g = K.group({ x, y, z });
  K.into(g, () => {
    K.box({ x: 0, y: 0, w, h, d, col: o.col || CC.white, tex: 'plain', tile: 140, rough: 0.92, r: 4 });
    K.box({ x: 0, y: 0, w: w + 6, h: 14, d: d + 6, col: '#d8c9a8', tex: 'stone', tile: 60 });
    K.box({ x: 0, y: -h, w: w + 14, h: 12, d: d + 14, col: o.col || CC.white, r: 3 });
    if (o.dome) { K.cyl({ x: o.domeX || 0, y: -h - 10, r: o.dome * 0.95, h: 22, col: CC.white }); K.sphere({ x: o.domeX || 0, y: -h - 32, r: o.dome, sy: 0.85, col: o.domeCol || CC.blue, rough: 0.45 }); K.cyl({ x: o.domeX || 0, y: -h - 32 - o.dome * 0.85, r: 3, h: 26, col: CC.gold, metal: 0.8, rough: 0.3 }); }
    else if (o.tiles) K.roof({ x: 0, y: -h - 10, w: w - 6, h: 60, d, col: CC.tile, tile: 40 });
    else { for (const k of [-1, 1]) K.box({ x: k * (w / 2 - 4), y: -h - 10, w: 8, h: 22, d: d, col: CC.white }); }
    const dc = o.door ?? 0;
    if (dc !== false) { K.box({ x: dc, y: 0, w: 66, h: 106, d: 6, z: d / 2 + 1, col: '#e8dcc2', r: 3 }); K.box({ x: dc, y: -2, w: 54, h: 96, d: 8, z: d / 2 + 2, col: o.doorCol || CC.blue, tex: 'planks', tile: 40, r: 3 }); K.sphere({ x: dc + 16, y: -48, z: d / 2 + 8, r: 3.5, col: CC.gold, metal: 0.8, rough: 0.3 }); }
    for (const [wx, wy] of o.windows || []) { K.box({ x: wx, y: -wy, w: 44, h: 48, d: 5, z: d / 2 + 1, col: '#3a4a6a', rough: 0.3 }); for (const k of [-1, 1]) K.box({ x: wx + k * 30, y: -wy + 2, w: 18, h: 52, d: 4, z: d / 2 + 3, col: o.shutter || CC.blue, tex: 'planks', tile: 30 }); K.box({ x: wx, y: -wy + 8, w: 56, h: 6, d: 14, z: d / 2 + 4, col: '#e8dcc2' }); if (o.flowers) for (let i = 0; i < 4; i++) K.sphere({ x: wx - 18 + i * 12, y: -wy + 2, z: d / 2 + 10, r: 6, col: i % 2 ? CC.pink : '#ff8a5b', ico: 0 }); }
    if (o.vine) { for (let i = 0; i < 9; i++) K.sphere({ x: o.vine + Math.sin(i) * 14, y: -20 - i * (h / 9), z: d / 2 + 6, r: 13 - i * 0.5, col: i % 3 ? CC.pink : '#5a8a3a', ico: 1, tex: 'leaves' }); }
    if (o.stair) for (let i = 0; i < 6; i++) K.box({ x: o.stair * (w / 2 + 20 - i * 12), y: -i * (h / 7), w: 40, h: h / 7, d: 44, z: d / 2 - 26, col: CC.white, r: 2 });
  });
  return g;
}
// amphora / storage jar
function colo3Amphora(K, x, y, z, s = 1, col = CC.terra) {
  const g = K.group({ x, y, z, s });
  K.lathe({ parent: g, pts: [[0, 0], [8, 0], [14, -6], [20, -26], [19, -44], [10, -58], [7, -66], [9, -70], [0, -70]], col, rough: 0.7, seg: 14 });
  K.torus({ parent: g, x: 0, y: -40, r: 19.5, t: 1.5, col: '#2a1f35', rx: Math.PI / 2, cast: false });
  for (const k of [-1, 1]) { const hnd = K.torus({ parent: g, x: k * 12, y: -60, r: 6, t: 1.8, col, arc: Math.PI }); hnd.rotation.y = Math.PI / 2; hnd.rotation.z = k * 0.6; }
  return g;
}
// a bronze brazier with a fire, glow and (optionally) a real light
function colo3Brazier(K, x, y, z, o = {}) {
  K.cyl({ x, y, z, r: 5, h: 70, ...coloBD() });
  for (const k of [-1, 0, 1]) { const l = K.cyl({ x: x + k * 12, y, z: z + (k ? 6 : -8), r: 2.5, h: 74, ...coloBD() }); l.rotation.z = k * 0.18; }
  K.lathe({ x, y: y - 68, z, pts: [[0, 0], [10, 0], [26, -12], [30, -22], [0, -22]], ...coloB(), seg: 16 });
  const fl = K.group({ x, y: y - 90, z, dynamic: true });
  const f1 = K.cone({ parent: fl, x: 0, y: 6, r: 16, h: 34, col: '#ff9a3a', glow: 2.6, cast: false }), f2 = K.cone({ parent: fl, x: 4, y: 2, r: 9, h: 26, col: '#ffe27a', glow: 3.2, cast: false });
  K.glow({ x, y: y - 100, z: z + 10, r: 60, col: '#ffb860', opacity: 0.6, pulse: 7 });
  K.anim((t) => { const k = 1 + Math.sin(t * 14 + x) * 0.12; f1.scale.set(1, k, 1); f2.scale.set(1, 2 - k, 1); fl.rotation.y = t * 2; });
  if (o.light) K.light({ x, y: y - 110, z: z + 40, col: '#ffb46a', int: o.int || 1.3, dist: o.dist || 380, flicker: true });
  if (o.smoke !== false) K.motes({ x1: x - 14, x2: x + 14, y1: y - 300, y2: y - 100, z1: z - 10, z2: z + 10, n: 14, size: 9, col: '#ffcf8a', kind: 'rise', opacity: 0.5 });
}
// a patch of wild flowers / tufts along the floor edge
function colo3Flowers(K, x1, x2, y, z1, z2, n = 30, cols = ['#d9488a', '#ffd25a', '#f6f1e6', '#9b7bff']) {
  for (let i = 0; i < n; i++) { const x = x1 + M3.hsh(i * 1.3 + x1) * (x2 - x1), z = z1 + M3.hsh(i * 2.1 + x1) * (z2 - z1); K.sphere({ x, y: y - 6, z, r: 4 + M3.hsh(i) * 2, col: cols[i % cols.length], ico: 0, cast: false }); }
}
function colo3Rocks(K, x1, x2, y, z1, z2, n = 8, col = CC.rock) { for (let i = 0; i < n; i++) K.rock({ x: x1 + M3.hsh(i * 3.3 + x1) * (x2 - x1), y: y + 6, z: z1 + M3.hsh(i * 1.9 + x2) * (z2 - z1), s: 0.4 + M3.hsh(i * 5) * 0.9, col }); }
// carved relief panel (a 2D painting on stone)
function colo3Relief(K, x, y, z, w, h, key, draw, o = {}) {
  K.box({ x, y: y + h / 2 + 8, w: w + 24, h: h + 16, d: 14, z: z - 8, ...coloMar({ col: CC.marbleSh }) });
  K.picture({ x, y, z: z + 0.5, w, h, key: 'colorelief|' + key, draw, glow: o.glow || 0, res: o.res || 1.6 });
}
// awning stripes for market stalls (picture plane)
function colo3Stall(K, x, y, z, w = 170, cols = ['#e8524a', '#fff3d6'], o = {}) {
  K.box({ x, y, z, w, h: 60, d: 70, col: '#b98a5a', tex: 'planks', tile: 50, r: 2 });
  for (const k of [-1, 1]) K.cyl({ x: x + k * (w / 2 - 6), y, z: z + 30, r: 4, h: 150, col: '#8a6a4a' });
  const aw = K.picture({ x, y: y - 160, z: z + 28, w: w + 20, h: 70, key: 'coloaw' + cols.join(''), draw(c, ww, hh) { for (let i = 0; i < 8; i++) { c.fillStyle = cols[i % 2]; c.fillRect(i * ww / 8, 0, ww / 8 + 1, hh); } c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(0, hh - 8, ww, 8); } });
  aw.rotation.x = -0.55;
  if (o.goods) for (let i = 0; i < 6; i++) K.sphere({ x: x - w / 2 + 20 + i * (w - 40) / 5, y: y - 66, z: z + 10 + (i % 2) * 14, r: 9, col: o.goods[i % o.goods.length], ico: 1 });
}
// distant terraced town on a hill (cheap silhouettes)
function colo3HillTown(K, x, y, z, n = 10, seed = 1) {
  for (let i = 0; i < n; i++) { const hx = x + (M3.hsh(i * 3 + seed) - 0.5) * 600, hy = y - M3.hsh(i * 7 + seed) * 160; K.box({ x: hx, y: hy, z: z + M3.hsh(i) * 120, w: 70 + M3.hsh(i * 2) * 50, h: 50 + M3.hsh(i * 5) * 40, d: 60, col: i % 4 ? CC.white : '#efe2c8', rough: 0.95 }); if (i % 3 === 0) K.sphere({ x: hx, y: hy - 60, z: z + 20, r: 22, sy: 0.8, col: CC.blue }); }
}
// A little pennant marks equipment rented from Lark’s Legendary Tours.
function coloEmblemDraw(c, w, h) {
  const r = Math.min(w, h) / 2 - 3; c.save(); c.translate(w / 2, h / 2);
  c.lineWidth = r * 0.16; c.strokeStyle = '#c9a24a'; c.beginPath(); c.arc(0, 0, r * 0.9, 0, TAU); c.stroke();
  c.fillStyle = '#ff876c'; c.beginPath(); c.moveTo(-r * 0.38, -r * 0.52); c.lineTo(r * 0.58, 0); c.lineTo(-r * 0.38, r * 0.52); c.fill();
  c.restore();
}
function colo3Emblem(K, x, y, z, s = 40) { K.picture({ x, y, z, w: s, h: s, key: 'coloemblem', alpha: true, draw: coloEmblemDraw }); }

// ---- the Bronze Warden, Tamberon ----
// Origin at the feet, about 1000 px tall at s = 1. Returns parts for animation.
function colo3Colossus(K, o = {}) {
  const root = K.group({ x: o.x || 0, y: o.y || 0, z: o.z || 0, s: o.s || 1, dynamic: true, ry: o.ry || 0 });
  const part = (x, y, z, parent) => K.group({ parent: parent || root, x, y, z, dynamic: true });
  const body = part(0, -470, 0), head = part(0, -390, 0, body), armL = part(-215, -800 + 470, 0, body), armR = part(215, -800 + 470, 0, body), legL = part(-78, -470, 0), legR = part(78, -470, 0);
  const heartGlow = [];
  K.into(body, () => {
    for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; K.box({ x: Math.sin(a) * 96, y: 96, z: Math.cos(a) * 74, w: 36, h: 100, d: 10, ...(i % 2 ? coloB() : coloBD()), ry: a, r: 3 }); }
    K.cyl({ x: 0, y: 10, r: 104, rt: 98, h: 56, ...coloBD(), seg: 22 });
    K.torus({ x: 0, y: -18, r: 100, t: 7, ...coloB({ col: CC.gold }), rx: Math.PI / 2, seg: 30 });
    K.sphere({ x: 0, y: -170, r: 160, sx: 1.16, sy: 1.1, sz: 0.8, ...coloB(), seg: 22 });
    for (const k of [-1, 1]) { K.sphere({ x: k * 70, y: -210, z: 100, r: 66, sx: 1, sy: 0.75, sz: 0.4, ...coloB() }); }
    for (let i = 0; i < 3; i++) K.box({ x: 0, y: -40 - i * 34, w: 120 - i * 6, h: 26, d: 30, z: 106 - i * 4, ...coloBD(), r: 8 });
    K.torus({ x: 0, y: -232, z: 126, r: 30, t: 9, ...coloBD(), seg: 24 });
    K.cyl({ x: 0, y: -232 + 22, z: 118, r: 22, h: 44, col: '#2a1a10', rough: 0.9, rx: Math.PI / 2, seg: 16 }).position.set(0, 232, 116);
    const sc = K.box({ x: 46, y: -268, w: 90, h: 7, d: 6, z: 124, col: '#3a2412', rough: 0.9, cast: false }); sc.rotation.z = 0.5;
    const hg = K.sphere({ x: 0, y: -232, z: 128, r: 24, col: '#ffcf4a', glow: 2.6, ico: 1, flat: true }); heartGlow.push(['heart', hg]);
    for (const k of [-1, 1]) { K.sphere({ x: k * 205, y: -320, r: 78, sy: 0.82, ...coloB() }); K.torus({ x: k * 205, y: -320, r: 64, t: 6, ...coloBD(), ry: Math.PI / 2 }); }
    K.box({ x: -60, y: -120, w: 10, h: 80, d: 4, z: 112, col: CC.patina, rough: 0.8, cast: false }); K.box({ x: 90, y: -90, w: 8, h: 60, d: 4, z: 108, col: CC.patina, rough: 0.8, cast: false });
    K.cyl({ x: 0, y: -330, r: 46, h: 50, ...coloBD() });
  });
  K.into(head, () => {
    K.sphere({ x: 0, y: -86, r: 84, sy: 1.12, ...coloB(), seg: 22 });
    K.box({ x: 0, y: -30, w: 116, h: 80, d: 40, z: 58, ...coloB(), r: 14 });
    K.box({ x: 0, y: -84, w: 128, h: 24, d: 30, z: 66, ...coloBD(), r: 8 });
    const eyes = []; for (const k of [-1, 1]) eyes.push(K.box({ x: k * 30, y: -78, w: 34, h: 10, d: 8, z: 82, col: '#ffd27a', glow: 3.4, cast: false, r: 3 }));
    root.userData.eyes = eyes;
    K.box({ x: 0, y: -24, w: 18, h: 46, d: 16, z: 82, ...coloBD(), r: 4 });
    const pts = []; for (let i = 0; i <= 14; i++) { const a = Math.PI * i / 14; pts.push([Math.cos(a) * 110, -Math.sin(a) * 90]); }
    const crest = K.extrude({ pts, d: 22, col: '#c8503a', rough: 0.85 }); crest.rotation.y = Math.PI / 2; crest.position.set(0, 150, 0);
    for (let i = 0; i < 16; i++) { const a = -0.2 + i / 15 * (Math.PI + 0.4); K.sphere({ x: Math.cos(a) * 86, y: -112 - Math.sin(a) * 8, z: Math.sin(a) * 60 + 8, r: 10, sx: 1.6, sy: 0.6, col: i % 2 ? CC.gold : '#c9a03a', metal: 0.8, rough: 0.3 }); }
    for (const k of [-1, 1]) K.box({ x: k * 70, y: 0, w: 22, h: 90, d: 70, z: 20, ...coloBD(), r: 8 });
  });
  for (const [arm, k] of [[armL, -1], [armR, 1]]) K.into(arm, () => {
    K.cyl({ x: 0, y: 220, r: 48, rt: 54, h: 220, ...coloB(), seg: 18 });
    K.sphere({ x: 0, y: 230, r: 50, ...coloBD() });
    K.cyl({ x: 0, y: 430, r: 40, rt: 46, h: 200, ...coloB(), seg: 18 });
    K.box({ x: 0, y: 400, w: 106, h: 120, d: 98, ...coloBD(), r: 20 });
    K.sphere({ x: 0, y: 470, r: 52, sx: 0.9, sy: 1.1, ...coloB() });
    K.box({ x: k * 30, y: 476, w: 26, h: 60, d: 30, z: 30, ...coloB(), r: 8 });
  });
  for (const leg of [legL, legR]) K.into(leg, () => {
    K.cyl({ x: 0, y: 230, r: 52, rt: 62, h: 230, ...coloB(), seg: 18 });
    K.sphere({ x: 0, y: 240, r: 56, ...coloBD() });
    K.cyl({ x: 0, y: 440, r: 44, rt: 52, h: 200, ...coloB(), seg: 18 });
    K.box({ x: 0, y: 420, w: 100, h: 160, d: 40, z: 40, ...coloBD(), r: 12 });
    K.box({ x: 0, y: 470, w: 112, h: 44, d: 180, z: 26, ...coloB(), r: 14 });
    for (let i = 0; i < 3; i++) K.box({ x: 0, y: 444 - i * 40, w: 104, h: 8, d: 104, col: '#6a4420', metal: 0.5, rough: 0.5 });
  });
  for (const g of [body, head, armL, armR, legL, legR]) M3.bake(g);
  if ((o.z || 0) < -1200) root.traverse((m) => { if (m.isMesh) m.castShadow = false; });
  const st = { root, body, head, armL, armR, legL, legR, glow: heartGlow, eyes: root.userData.eyes, phase: 0, yaw: 0 };
  st.setHeart = (on) => { for (const [k, m] of heartGlow) { if (k === 'heart') m.visible = !!on; } };
  st.walk = (t, speed = 1, amp = 0.32) => { st.phase += speed; const p = t * 1.7 * speed; legL.rotation.x = Math.sin(p) * amp; legR.rotation.x = -Math.sin(p) * amp; armL.rotation.x = -Math.sin(p) * amp * 0.8; armR.rotation.x = Math.sin(p) * amp * 0.8; body.position.y = 470 + Math.abs(Math.cos(p)) * 14 * speed; };
  st.idle = (t) => { legL.rotation.x = legR.rotation.x = 0; body.position.y = 470 + Math.sin(t * 1.2) * 4; armL.rotation.x = Math.sin(t * 0.8) * 0.05; armR.rotation.x = -Math.sin(t * 0.8) * 0.05; };
  st.eyeCol = (c, k = 3.4) => { for (const e of st.eyes) { e.material = M3.std(c, { glow: k }); } };
  return st;
}
// a sleeping stone giant lying in the hills (background)
function colo3Sleeper(K, x, y, z, s = 1, col = '#d9ccb0', flip = 1) {
  const g = K.group({ x, y, z, s }); g.scale.x *= flip;
  K.into(g, () => {
    K.sphere({ x: 0, y: -90, r: 180, sx: 2.2, sy: 0.6, sz: 0.9, col, ico: 1, flat: true, rough: 0.9 });
    K.sphere({ x: -440, y: -110, r: 90, sx: 1, sy: 0.95, col, ico: 1, flat: true, rough: 0.9 });
    K.box({ x: -450, y: -160, w: 120, h: 30, d: 120, col: shade(col, -0.1), rough: 0.9, r: 8 });
    K.sphere({ x: 360, y: -110, r: 90, sx: 1.6, sy: 0.9, col, ico: 1, flat: true, rough: 0.9 });
    K.sphere({ x: 560, y: -70, r: 70, sx: 1.5, sy: 0.7, col: shade(col, -0.06), ico: 1, flat: true, rough: 0.9 });
    K.sphere({ x: -120, y: -170, r: 70, sx: 1.8, sy: 0.6, col: shade(col, 0.05), ico: 1, flat: true, rough: 0.9 });
    for (let i = 0; i < 6; i++) K.sphere({ x: -300 + i * 140, y: -150 - M3.hsh(i + x) * 40, z: 40, r: 26, col: CC.oliveDk, ico: 1, tex: 'leaves' });
  });
  return g;
}
// small tour gust drone (brass ball, spinning rotor ring, emblem eye)
function colo3Drone(K, h) {
  const g = K.group({ x: 0, y: 0, z: 0, dynamic: true });
  K.sphere({ parent: g, x: 0, y: 0, r: 16, ...coloB({ col: '#a98a52' }) });
  K.sphere({ parent: g, x: 0, y: 0, z: 13, r: 7, col: '#9fe8ff', glow: 2.4 });
  const rot = K.group({ parent: g, x: 0, y: -18, z: 0, dynamic: true });
  for (let i = 0; i < 3; i++) K.box({ parent: rot, x: 0, y: 0, w: 46, h: 3, d: 8, col: '#5a6274', metal: 0.5, ry: i * Math.PI / 3 });
  K.cyl({ parent: g, x: 0, y: -14, r: 3, h: 8, col: '#5a6274' });
  K.torus({ parent: g, x: 0, y: 4, r: 17, t: 2.5, col: '#5a6274', metal: 0.6, rx: Math.PI / 2 });
  const stars = K.group({ parent: g, x: 0, y: -30, z: 0, dynamic: true }); for (let i = 0; i < 3; i++) K.sphere({ parent: stars, x: Math.cos(i * 2.1) * 16, y: 0, z: Math.sin(i * 2.1) * 16, r: 4, col: '#ffe27a', glow: 2 });
  return (t, dt, hh) => { rot.rotation.y = t * (hh.stun > 0 ? 2 : 30); stars.visible = hh.stun > 0; stars.rotation.y = t * 5; g.rotation.z = hh.stun > 0 ? Math.sin(t * 9) * 0.5 : Math.sin(t * 3) * 0.1; };
}

// ============================================================
// Shared scene helpers
// ============================================================
// Simple flat 2D fallback (used only on machines without WebGL).
function coloBg2D(c, sc, o = {}) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, o.top || '#3f8fe0'); g.addColorStop(0.65, o.mid || '#9ed2f2'); g.addColorStop(1, o.bot || '#ffe2a8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(255,240,200,.9)'; circ(c, 700 - cam.x * 0.02, 90 - cam.y * 0.02, 40); c.fill();
  if (o.sea !== false) { c.fillStyle = '#1f7fc4'; c.fillRect(0, 300 - cam.y * 0.3, W, H); }
  c.fillStyle = o.hill || '#c9b27a'; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 40) c.lineTo(x, 320 - cam.y * 0.35 + Math.sin((x + cam.x * 0.3) * 0.006) * 40); c.lineTo(W, H); c.fill();
}
function coloInterior2D(c, col = '#e6dcc4') { c.fillStyle = col; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(0,0,0,.08)'; for (let x = -((cam.x * 0.6) % 120); x < W; x += 120) c.fillRect(x, 60, 40, 340); }
// a person-sized 2D stand-in for 3D-only creatures
function coloBlob2D(c, col, w = 60, h = 90, label) { rr(c, -w / 2, -h, w, h, 14); fs(c, col); if (label) coloText(c, label, 0, -h - 12, 12, '#fff'); }

// The Bronze Warden walking in the background of outdoor scenes. Picks its behaviour from the story.
function colo3BgWarden(K, sc, o = {}) {
  if (F('colo_called') && !F('colo_heart_home') && !o.always) return null;
  const done = F('colo_heart_home'), twist = F('colo_twist');
  const W_ = colo3Colossus(K, { x: o.x ?? 1200, y: o.y ?? 560, z: o.z ?? -2600, s: o.s ?? 0.85 });
  W_.setHeart(done);
  if (done) W_.eyeCol('#ffe9a8', 2.2);
  else W_.eyeCol(twist ? '#ff7a3a' : '#ffb84a', 3.6);
  let tav = null;
  if (twist && !done && typeof buildAvatar3D === 'function') { tav = buildAvatar3D(COLO_LOOK.tavia); W_.body.add(tav.root); tav.root.position.set(190, 430, 20); tav.root.userData.dynamic = true; }
  const x1 = o.x1 ?? (o.x ?? 1200) - 700, x2 = o.x2 ?? (o.x ?? 1200) + 700, spd = o.spd ?? 60;
  let x = o.x ?? 1200, dir = 1;
  K.anim((t, dt) => {
    if (done) { W_.idle(t); W_.head.rotation.x = 0.25; W_.root.rotation.y = 0; return; }
    if (o.still) { W_.idle(t); } else {
      x += dir * spd * dt; if (x > x2) dir = -1; if (x < x1) dir = 1;
      W_.root.position.x = x; W_.root.rotation.y += ((dir > 0 ? Math.PI / 2 : -Math.PI / 2) - W_.root.rotation.y) * Math.min(1, dt * 1.5);
      W_.walk(t, 0.7);
    }
    // the clue: it always turns to look for Tavia
    const tv = sc.actors && sc.actors.find((a) => a.name === 'Tavia Lark' && (!a.cond || a.cond()));
    let yaw = 0; if (tv) yaw = clamp((tv.x - W_.root.position.x) * 0.0012, -1.1, 1.1) - W_.root.rotation.y;
    W_.head.rotation.y += (clamp(yaw, -1.2, 1.2) - W_.head.rotation.y) * Math.min(1, dt * 2);
    if (tav) { const sw = Math.sin(t * 0.9); W_.armR.rotation.z = sw > 0.6 ? -1.4 * (sw - 0.6) * 2.5 : 0; tav.update({ facing: -1, t, dt, seed: 2, mood: sw > 0.6 ? 'wow' : 'smug', talking: false }); }
  });
  return W_;
}
// set lastEntry as a checkpoint
function coloCheckpoint(x, y) { lastEntry = { x, y }; }

// ============================================================
// 1. SUNHAVEN HARBOR — the hook
// ============================================================
function coloHarborHook() {
  if (COLO.hookRun) return; COLO.hookRun = true;
  COLO.hook = { t0: T, walk: true, look: false, leave: 0, fall: 0 };
  setMusic('colossus_tense');
  cutscene([
    { wait: 0.8 }, { sfx: 'thud', shake: [4, 0.5] }, { wait: 0.8 }, { sfx: 'thud', shake: [7, 0.6] },
    { say: [['me', 'Is the dock… bouncing?']] },
    { cam: 1250, t: 2.0 },
    { say: [[null, 'Out in the bay, a giant made of bronze wades toward the shore. Every step sends a wave slapping into the harbor.']] },
    { do: () => { COLO.hook.fall = T; }, sfx: 'crack', shake: [6, 0.6] }, { wait: 0.6 },
    { cam: 980, t: 0.7 }, { do: () => { sfx('thud'); burst(1010, 440, ['#f2ecdc', '#d8cdb4', '#fff'], 30, 320); }, shake: [14, 0.8], flash: '#fff3d6' },
    { wait: 0.6 }, { do: () => snapPhoto('Things are looking up. Mostly the pillars.', 'colo_p_pillar') },
    { card: ['Chapter 1', 'The Warden Wakes'] },
    { say: [['Kip', 'MY CART! The pillar landed right on my cart!', { mood: 'wow' }], ['Kip', 'My whole Colossus Card collection is in there! Including the SHINY one!', { mood: 'sad' }]] },
    { do: () => { COLO.hookTavia = true; const a = coloActor('colo_harbor', 'Tavia Lark'); a.x = 1500; } },
    { cam: 640, t: 0.2 },   // she is walking over to the player, who waits by the dock: keep both in the picture
    { walk: 'Tavia Lark', to: 720, speed: 300 },
    { say: [['Tavia Lark', 'Whoa whoa WHOA! Everybody okay? Nobody squished? Legend-tastic!', { mood: 'happy' }],
      ['Tavia Lark', 'You must be my new assistant! Tavia Lark, of Lark’s Legendary Tours. “Every Myth, Guaranteed!”'],
      ['me', 'Your postcard says “Tomorrow, see the giant flatten the bakery.” The bakery’s still standing.'],
      ['Tavia Lark', 'Oh! You got the first printing. We’ve added a school and two baths. Excellent views from the roof.']] },
    { do: () => { COLO.hook.look = true; } }, { cam: 1250, t: 1.6 },
    { say: [[null, 'The giant’s glowing eyes sweep slowly across the harbor… and stop. Right on Tavia.']] },
    { cam: 820, t: 0.6 },
    { say: [['Tavia Lark', '…Heh. See? Even giants are fans of mine.', { mood: 'smug' }]] },
    { do: () => { COLO.hook.leave = T; COLO.hook.look = false; } }, { cam: 1400, t: 2.0 }, { cam: null, t: 0.4 },
    { say: [['Tavia Lark', 'Okay, assistant! First job: help the kid with his cart. I’ll go calm the village.'],
      ['Tavia Lark', 'Remember the tour rule: stay with the flag! …The flag is leaving now. Stay near where the flag WAS!'],
      [null, 'She jogs off toward the village, her tour flag bobbing. Something brass glints on her backpack.']] },
    { walk: 'Tavia Lark', to: 2450, speed: 320, nowait: true }, { wait: 1.0 },
    () => { COLO.hookTavia = false; setF('colo_hook'); setMusic('colossus'); },
  ]);
}
function coloKipTalk() {
  if (!F('colo_kip_free')) { say([['Kip', 'I’m okay, but my cart isn’t! I can’t lift a whole temple pillar. I’m only nine and a half!', { mood: 'sad' }], ['Kip', 'Grown-ups move heavy stuff with long sticks and rocks. Dad calls it “leverage”. I call it “cheating”.']]); return; }
  say([['Kip', 'And lo! The hero lifted the pillar, and the cart was saved, and Kip was AMAZED.', { mood: 'happy' }],
    { choices: [
      ['About the giant', [['Kip', 'That’s Mister Tam! Tamberon, the Bronze Warden. He’s slept on the hill since forever. He’s on my best card.'], ['Kip', 'You know what’s weird? He kept staring at the tour lady. Maybe he wants a tour.']]],
      ['About Tavia', [['Kip', 'The flag lady? She came on the ferry a week ago. She says “legend-tastic” a lot. That’s not even a word.'], ['Kip', 'She was up REALLY early yesterday. I saw her flag going up the valley in the dark.']]],
      ['Bye!', [['Kip', 'Stay with the flag! Ha! Just kidding. Stay with ME, I’m more fun.']]],
    ] }]);
}
function coloPillarUse(id) {
  if (id !== 'colo_oar') return false;
  openPuzzle(coloLeverPuzzle());
  return true;
}
function coloKipFreed() {
  take('colo_oar');
  cutscene([
    { do: () => { COLO.pillar = T; sfx('scrape'); shake(6, 0.6); burst(1010, 440, ['#d8cdb4', '#fff'], 20); } }, { wait: 1.2 },
    { say: [[null, 'The oar bends, the rock holds, and with a long CREEEAK the pillar rolls off the cart.'],
      ['Kip', 'You did it! With an OAR! That’s… actually really clever.', { mood: 'wow' }],
      ['me', 'A lever is a bar resting on a pivot. Put the pivot close to the heavy thing, push the far end, and you’re suddenly very strong.'],
      ['Kip', 'Here. You can have my shiny card. Tamberon, the Bronze Warden! See how his heart-stone glows?'],
      () => { give('colo_card'); badge('colo_lever'); },
      ['Kip', 'The village is that way. Archon Fig will be panicking. He panics professionally.']] },
  ]);
}
function coloThaloTalk() {
  const lines = [];
  if (F('colo_trials_open') && !has('colo_knife') && !F('colo_t_sea')) {
    say([['Fisher Thalo', 'So the Oracle wants you to face old Grumbletide in the sea cave, eh?'],
      ['Fisher Thalo', 'Five necks, five heads, six opinions. She’s not mean, she’s grumpy. Been thrashing for a week. I’d bet someone’s net is tangled round her.'],
      ['Fisher Thalo', 'Take my shell knife. It cuts any knot. Mind the bitey end of her. All five bitey ends.'],
      () => give('colo_knife'),
      ['Fisher Thalo', 'There’s a rope down to the cave at the far end of the cliffs.']]);
    return;
  }
  say([['Fisher Thalo', coloDone() ? 'The Warden sleeps, the sea’s calm, and the fish are back. A good week for an old man.' : 'Fifty years I’ve fished this harbor. Never seen the Warden so much as twitch an ear. Now he’s stomping about like a kid who lost his lunch.'],
    { choices: [
      ['About the sea cave', [['Fisher Thalo', 'Under the lighthouse cliffs lives Grumbletide. Five-necked sea serpent. Good neighbour. Eats crabs. Lately she’s been thrashing so hard the waves slosh into my boat.']]],
      ['About the myths', [['Fisher Thalo', 'Kelavo the Drummer beats his drum in the clouds. That’s thunder, see. When you see his lightning-sticks flash, count. Every three counts, the storm is about one kilometre away.'], ['Fisher Thalo', 'That’s the old story. The real reason: light is fast and sound is slow. Same counting works either way!']]],
      ['Bye', []],
    ] }]);
}
SCENES.colo_harbor = {
  id: 'colo_harbor', island: 'colossus', name: 'Sunhaven Harbor', w: 2400, h: 540, ground: 'cobble',
  grounds: [[0, 780, 460, 'dock'], [780, 2400, 460, 'cobble']],
  plats: [
    { x: 1330, y: 340, w: 110, s: 'stone' }, { x: 1490, y: 230, w: 110, s: 'stone' }, { x: 1640, y: 330, w: 100, s: 'stone' },
  ],
  exits: { right: { to: 'colo_village', spawn: { x: 120, y: 460 }, cond: () => F('colo_kip_free'), msg: 'Kip is still stuck under that pillar! Help him first.' } },
  actors: [
    // (front: true: in the opening scene she jogs past Kip on the near side instead of straight through him)
    { name: 'Tavia Lark', x: 1500, y: 460, look: COLO_LOOK.tavia, front: true, cond: () => !!COLO.hookTavia, talk() { } },
    { name: 'Kip', x: 1200, y: 460, look: COLO_LOOK.kip, voice: 1.4, cond: () => !F('colo_kip_free') || !F('colo_village_talk'), talk: coloKipTalk },
    { name: 'Fallen Pillar', x: 1010, y: 460, w: 280, h: 90, hint: 'A fallen temple pillar', cond: () => F('colo_hook') && !F('colo_kip_free'), use: coloPillarUse,
      talk() { say([[null, 'A marble pillar as thick as a barrel lies across Kip’s cart.'], ['me', has('colo_oar') ? 'This oar is long enough to be a lever. I just need a rock to rest it on. Plenty of those.' : 'Way too heavy to lift. I need something long to pry it with.']]); }, draw(c) { rr(c, -130, -50, 260, 46, 20); fs(c, '#f2ecdc'); } },
    { name: 'Fisher Thalo', x: 230, y: 460, look: COLO_LOOK.thalo, voice: 0.8, talk: coloThaloTalk },
    { name: 'Tour Tent', x: 1960, y: 460, w: 150, h: 190, hint: 'Lark’s Legendary Tours', door: 'colo_tent', spawn: { x: 150, y: 460 },
      lock: () => (!F('colo_twist') ? 'A sign on the tent flap: “LARK’S LEGENDARY TOURS: STAFF ONLY. Back soon! — T.L.” It’s tied shut with a very fancy knot.' : null), draw(c) { c.beginPath(); c.moveTo(-75, 0); c.lineTo(0, -180); c.lineTo(75, 0); fs(c, '#e8524a'); } },
    { name: 'Harbor Sign', x: 860, y: 460, w: 70, h: 120, read: { title: 'Welcome to Colossus Cay!', style: 'sign', text: 'Sunhaven Harbor. Population: 212 people, 3 cats, 1 sleeping giant.\n→ Laurel Village, the Olive Terraces and the Oracle.\nPLEASE DO NOT WAKE THE WARDEN.' }, draw(c) { rr(c, -30, -110, 60, 40, 4); fs(c, '#e9d6a8'); } },
  ],
  pickups: [
    { key: 'colo_oar_p', item: 'colo_oar', x: 545, y: 410, cond: () => F('colo_hook') && !F('colo_kip_free') },
    coloSecret('column', 30, 1545, 160),
    ...coloCoins('colo_hc', [[1385, 300], [1690, 290], [2200, 420], [300, 420]]),
  ],
  bg(c) { coloBg2D(c, this); },
  onEnter() { if (F('colo_hook')) setMusic('colossus'); },
  update(dt) {
    if (!F('colo_hook') && !cutActive() && !dlg && !fade.dir && !modalOpen()) coloHarborHook();
  },
  key3d() { return [F('colo_hook'), F('colo_kip_free'), F('colo_twist'), coloDone()].join(); },
  set3d(K) {
    colo3Sky(K, this, { sunX: 300, seaY: 515, seaZ2: -40 });
    // the bay: the cobbled quay ends at x 780, the sea fills the left; hills and the town to the right
    K.water({ x1: -2600, x2: 840, y: 505, z1: -1500, z2: 420, col: '#2287c6', amp: 4, deep: '#0c3f72' });
    K.hills({ x1: 1200, x2: 6000, y: 520, z: -2400, h: 160, amp: 160, freq: 5, seed: 4, col: '#c9b27a' });
    K.hills({ x1: 1500, x2: 6000, y: 520, z: -1500, h: 60, amp: 70, freq: 7, seed: 9, col: '#b9a35e' });
    colo3HillTown(K, 2500, 360, -1900, 14, 3);
    for (let i = 0; i < 8; i++) colo3Cypress(K, 1500 + i * 260 + M3.hsh(i) * 80, 380 - M3.hsh(i * 3) * 50, -1450, 150 + M3.hsh(i) * 60);
    // The old sea road now stays above water on a return visit.
    if (F('colo_bellwalk')) for (let i = 0; i < 4; i++) {
      const cx = -245 + i * 290;
      K.box({ x: cx, y: 385, z: -1250, w: 294, h: 24, d: 86, col: CC.marble, tex: 'stone', r: 4 });
      K.box({ x: cx - 140, y: 530, z: -1250, w: 32, h: 157, d: 95, col: CC.marbleSh, tex: 'stone' });
      for (let j = -5; j <= 5; j++) {
        const a = j * 0.256;
        K.box({ x: cx + 134 * Math.sin(a), y: 524 - 121 * Math.cos(a), z: -1250, w: 37, h: 28, d: 92, col: j ? CC.marble : CC.gold, rz: -a, r: 2 });
      }
    }
    // quay edge stones and bollards
    K.box({ x: 1590, y: 474, w: 1620, h: 18, d: 30, z: 128, col: CC.marbleSh, tex: 'stone', tile: 60 });
    // (bollards stand on the planks at the very front edge, the rope sags to the deck: nothing crosses anyone's legs)
    for (const bx of [120, 420, 700]) { K.cyl({ x: bx, y: 460, z: 124, r: 10, h: 22, col: '#4a3a2a' }); }
    K.rope({ pts: [[120, 446, 126], [270, 457, 130], [420, 446, 126]], r: 2.2 }); K.rope({ pts: [[420, 446, 126], [560, 457, 130], [700, 446, 126]], r: 2.2 });
    // boats bobbing in the bay
    K.boat({ x: 300, y: 512, z: 260, w: 200, col: '#2f72bd', trim: '#f4ead8', mast: false });
    K.boat({ x: -200, y: 510, z: -500, w: 240, col: '#e8524a', sail: '#fff8ea', mastH: 190 });
    K.boat({ x: 520, y: 510, z: -900, w: 180, col: '#ffd25a', sail: '#f4ead8', mastH: 150 });
    // the oar leans on a stack of crates (it's a pickup; this is just the stack)
    K.crate({ x: 600, y: 460, z: -60, w: 60 }); K.crate({ x: 650, y: 460, z: -90, w: 56 }); K.crate({ x: 620, y: 400, z: -80, w: 48 });
    colo3Amphora(K, 470, 460, -120, 1); colo3Amphora(K, 500, 460, -150, 0.9, '#d9874a');
    K.barrel({ x: 90, y: 460, z: -160 }); K.barrel({ x: 150, y: 460, z: -200, col: '#8a5a3a' });
    // fishing nets on poles
    for (const nx of [40, 300]) { K.cyl({ x: nx, y: 460, z: -320, r: 5, h: 170, col: '#8a6a4a' }); }
    K.picture({ x: 170, y: 360, z: -320, w: 250, h: 110, key: 'colonet', alpha: true, draw(c, w, h) { c.strokeStyle = 'rgba(90,70,50,.85)'; c.lineWidth = 1.5; for (let i = 0; i < 16; i++) { c.beginPath(); c.moveTo(i * w / 15, 0); c.quadraticCurveTo(i * w / 15 + 10, h * 0.6, i * w / 15 - 6, h); c.stroke(); } for (let j = 0; j < 6; j++) { c.beginPath(); c.moveTo(0, j * h / 5); c.quadraticCurveTo(w / 2, j * h / 5 + 18, w, j * h / 5); c.stroke(); } c.fillStyle = '#e8524a'; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(20 + i * 50, 4, 6, 0, TAU); c.fill(); } } });
    // whitewashed houses with blue doors
    colo3House(K, 1080, 460, -460, 240, 180, { dome: 60, windows: [[-70, 110]], flowers: true, vine: 100 });
    colo3House(K, 1420, 460, -560, 200, 230, { tiles: true, windows: [[-50, 150], [50, 150]], shutter: '#4fa0a0' });
    colo3House(K, 2250, 460, -480, 260, 200, { dome: 70, domeX: 60, windows: [[-80, 120]], flowers: true, doorCol: '#e8a93a' });
    colo3House(K, 2420, 460, -640, 220, 260, { windows: [[0, 170]] });
    // the ruined colonnade you can climb (its broken tops are the stone ledges)
    for (const [cx, top] of [[1385, 340], [1545, 230], [1690, 330]]) colo3Column(K, cx, 460, -40, 460 - top, { r: 22, broken: true });
    K.box({ x: 1300, y: 460, w: 70, h: 30, d: 60, z: -60, ...coloMar({ col: CC.marbleSh }), rz: 0.1 });
    colo3Steps(K, 1540, 469, -70, 520, 120, 2, 10);
    // the pillar that falls in the hook (pivot at its foot, x 880). It and the cart stand behind the walking line,
    // so nobody walks through them
    const pil = K.group({ x: 880, y: 460, z: -80, dynamic: true });
    K.into(pil, () => { K.cyl({ x: 0, y: 0, r: 24, rt: 21, h: 270, col: CC.marble, seg: 16, flat: true }); K.box({ x: 0, y: -270, w: 66, h: 18, d: 66, col: CC.marbleSh }); K.box({ x: 0, y: 4, w: 64, h: 12, d: 64, col: CC.marbleSh }); });
    M3.bake(pil);
    colo3Column(K, 760, 460, -80, 270, { r: 22 });
    // Kip's card cart
    const cart = K.group({ x: 1110, y: 460, z: -92 });
    K.into(cart, () => { K.box({ x: 0, y: -26, w: 120, h: 50, d: 70, col: '#e8524a', tex: 'planks', tile: 40, r: 4 }); for (const k of [-1, 1]) { K.cyl({ x: k * 44, y: -22, z: 38, r: 22, h: 8, col: '#7a4a2a', rx: Math.PI / 2 }).position.set(k * 44, 22, 38); } K.picture({ x: 0, y: -50, z: 36, w: 100, h: 30, key: 'colokipsign', draw(c, w, h) { c.fillStyle = '#ffd25a'; c.fillRect(0, 0, w, h); coloText(c, 'KIP’S CARDS', w / 2, h / 2, 13, '#7a2a1a'); } }); K.cyl({ x: 0, y: -76, r: 3, h: 80, col: '#8a6a4a' }); K.box({ x: 0, y: -150, w: 130, h: 8, d: 90, col: '#4fb06a' }); });
    // the tour tent: striped canvas with a big sign
    const tx = 1960;
    // (the whole tent stands behind the walking line. The stripes start a little inside the red canvas: lying exactly
    // on its sloping side, the two surfaces flickered against each other)
    K.extrude({ pts: [[tx - 95, 460], [tx + 95, 460], [tx, 270]], d: 220, z: -134, col: '#e8524a', rough: 0.9 });
    for (let i = 0; i < 4; i++) K.extrude({ pts: [[tx - 89 + i * 47.5, 460], [tx - 89 + i * 47.5 + 24, 460], [tx, 276], [tx, 276]], d: 222, z: -134, col: '#fff3d6', rough: 0.9 });
    K.box({ x: tx, y: 460, w: 70, h: 120, d: 4, z: -22, col: F('colo_twist') ? '#3a2410' : '#c9473a' });
    K.sign({ x: tx + 170, y: 460, z: -20, w: 190, h: 58, postH: 110, text: 'LARK’S LEGENDARY TOURS', col: '#ffd25a', ink: '#7a2a1a' });
    K.flag({ x: tx, y: 274, z: -40, h: 90, w: 46, fh: 30, col: '#62c6c9' });   // on the ridge of the tent (it used to hang in the air beside it)
    // lamps, bunting, flowers
    K.lamp({ x: 1250, y: 460, z: -120, h: 150, col: '#3a3a4a', light: false });
    colo3Post(K, 860, 460, 'Welcome!', { z: -10 });
    K.bunting({ x1: 1080, y1: 290, x2: 1420, y2: 250, z: -380, n: 8, cols: ['#2f72bd', '#ffffff', '#ffd25a'] });
    colo3Flowers(K, 800, 2380, 460, -300, -120, 30);
    colo3Olive(K, 2120, 460, -260, 0.9, 4);
    // the Warden: wading in the bay during the hook, roaming the hills after
    if (!F('colo_hook')) {
      const Wd = colo3Colossus(K, { x: -300, y: 560, z: -1700, s: 0.95, ry: Math.PI / 2 }); Wd.eyeCol('#ffb84a', 3.6); Wd.setHeart(false);
      this._w = Wd; this._pil = pil; this._x = -300;
    } else { this._w = colo3BgWarden(K, this, { x: 3000, x1: 2400, x2: 3800, z: -3300, s: 0.8, y: 520 }); this._pil = pil; }
    K.motes({ x1: 0, x2: 2400, y1: 150, y2: 450, z1: -300, z2: 120, n: 50, size: 6, col: '#fff3c4', kind: 'float', opacity: 0.6 });
  },
  tick3d(t, dt) {
    const pil = this._pil; if (pil) {
      let a = 0;
      if (F('colo_kip_free')) { const k = COLO.pillar ? clamp((T - COLO.pillar) / 1.0, 0, 1) : 1; a = -Math.PI / 2; pil.position.x = 880 + k * 420; pil.position.z = -80 - k * 70; }
      else if (F('colo_hook')) a = -Math.PI / 2;
      else if (COLO.hook && COLO.hook.fall) { const k = clamp((T - COLO.hook.fall) / 0.9, 0, 1); a = -Math.PI / 2 * k * k; }
      pil.rotation.z = a; pil.position.y = -(a < -1.4 ? 436 : 460);
    }
    const Wd = this._w; if (Wd && !F('colo_hook') && COLO.hook) {
      const h = COLO.hook;
      if (h.leave) { this._x += 140 * dt; Wd.root.rotation.y += (Math.PI / 2 - Wd.root.rotation.y) * Math.min(1, dt * 2); Wd.walk(t, 1); }
      else if (h.look) { Wd.idle(t); Wd.root.rotation.y += (0 - Wd.root.rotation.y) * Math.min(1, dt * 2); Wd.head.rotation.y += (-0.45 - Wd.head.rotation.y) * Math.min(1, dt * 2); }
      else if (this._x < 1150) { this._x += 170 * dt; Wd.walk(t, 1.1); if (Math.sin(t * 1.87) > 0.98) shake(2, 0.15); }
      else Wd.idle(t);
      Wd.root.position.x = this._x;
    }
  },
};

// ============================================================
// 2. LAUREL VILLAGE — the agora
// ============================================================
function coloArchonTalk() {
  if (coloDone()) { say([['Archon Fig', 'Warden-Friend {name}! The laurel suits you. I may commission a statue. A SMALL one. Bronze is touchy around here.', { mood: 'happy' }]]); return; }
  if (!F('colo_village_talk')) {
    say([['Archon Fig', 'Citizens! Remain calm! Do NOT panic! I am panicking ENOUGH FOR EVERYONE!', { mood: 'wow' }],
      ['Archon Fig', 'Oh! A visitor. Archon Bellamy Fig, head of Laurel Village. Welcome to Colossus Cay, where the giants sleep and the olives are excellent.'],
      ['Archon Fig', 'Normally. The Warden has woken for the first time in three hundred years and is stomping about the island! The gods must be angry!'],
      ['Tavia Lark', 'Don’t worry, Archon! My assistant here will get to the bottom of it. Won’t you, {name}?', { mood: 'happy' }],
      ['Archon Fig', 'Then go to the Oracle at the top of the Olive Terraces. Take the Terrace Stair. She’ll know what the gods want.'],
      ['Archon Fig', 'And when you save us, I shall crown you with laurels and give my famous Hero Speech. I’ve been practising for forty years. “O brave—” no, later. LATER.'],
      () => setF('colo_village_talk')]);
    return;
  }
  const speech = ['“O brave and noble hero, whose deeds—” no, too early.', '“Hark! The hero who—” hmm. “Hark” sounds like a sneeze.', '“We gather today to—” to what? I always forget what we gather for.'];
  say([['Archon Fig', F('colo_twist') ? 'A TOUR GUIDE stole our Warden’s heart? I bought a snow globe from her! Two!' : 'Any news from the Oracle? I’ll just keep practising my speech.'],
    ['Archon Fig', speech[getF('colo_speech', 0) % 3]], () => setF('colo_speech', getF('colo_speech', 0) + 1)]);
}
function coloTaviaVillageTalk() {
  say([['Tavia Lark', 'Assistant! Isn’t this LEGEND-TASTIC? A real waking giant! Ticket sales are going to go through the roof. Possibly literally.', { mood: 'happy' }],
    { choices: [
      ['How do you know where he’ll step?', [['Tavia Lark', 'Pure instinct. And four souvenir bells, placed at strategic… I mean, SCENIC locations.'], ['me', 'But why is there a bell over Kip’s cart?'], ['Tavia Lark', 'Lovely view of the wheels.']]],
      ['Ask about her backpack', [['me', 'What’s the shiny brass thing on your backpack?'], ['Tavia Lark', 'Snow globes! Souvenirs! Totally normal, very heavy, brass snow globes. Want one? No? Good, they’re not for sale.', { mood: 'smug' }]]],
      ['Ask about her flag', [['me', 'Your tour flag has a funny pole. It’s pointy at the end.'], ['Tavia Lark', 'That’s so the tour group can see it! And so I can… poke… litter. Into the bin. Tidy guide, tidy island!']]],
      ['Ask about the giant', [['Tavia Lark', 'He’s probably cranky. You’d be cranky too after a three-hundred-year nap. Go see the Oracle, she loves visitors. And naps.'], ['Tavia Lark', 'I’ll stay here. Far away from the stompy one. For… crowd control.']]],
      ['Ask about the summer job', [['Tavia Lark', 'You’re my assistant! You fix things, solve things, and are generally heroic. I hold the flag. It’s a great partnership.']]],
    ] }]);
}
function coloGrannyTalk() {
  if (F('colo_cakes')) { say([['Granny Calla', 'My cakes are back and the giant’s gone quiet. Have another, dear. You’re too skinny for a hero.']]); return; }
  if (has('colo_cakes')) {
    say([['Granny Calla', 'My honey cakes! In a TOUR TENT? That cheeky flag-waver ate six of them for breakfast!', { mood: 'angry' }],
      ['Granny Calla', 'Here, take some coins, and here’s a cake that’s still warm. Don’t tell the giant.'], () => { take('colo_cakes'); setF('colo_cakes'); addCoins(25, P.x, P.y - 80); sfx('coin'); }]);
    return;
  }
  say([['Granny Calla', 'Honey cakes! Fresh honey cakes! …Well. There WERE honey cakes. A whole basket went missing at dawn.', { mood: 'sad' }],
    ['Granny Calla', 'I think the Warden is after my cakes. Everyone wants my cakes.'],
    ['Granny Calla', 'Though… I did see a little flag bobbing past the stall, just before the basket vanished. A teal flag with a white bird on it.']]);
}
function coloNellTalk() {
  if (F('colo_trials_open') && !has('colo_gear') && !F('colo_t_owl')) {
    say([['Thea Pressly', 'Threeface wants something with teeth that doesn’t bite? Ha! That old owl. I know the answer and I’m not telling.'],
      ['Thea Pressly', '…Fine. A hint. My olive press in the grove is full of things with teeth. There’s a spare one sitting on the press-house roof. Climb up and take it.']]);
    return;
  }
  say([['Thea Pressly', 'Thea Pressly. I press olives into oil. Best on the island. The giant knocked over three of my jars and didn’t say sorry.'],
    { choices: [
      ['How does an olive press work?', [['Thea Pressly', 'A big lever squeezes the olives. Long arm, strong squeeze. A gear turns the crank so my arms don’t fall off.'], ['Thea Pressly', 'Levers, gears, pulleys: simple machines. They don’t make you stronger, they make the work EASIER. Pull further, lift heavier.']]],
      ['Why do olive trees rest in winter?', [['Thea Pressly', 'The myth says Sefira, the Olive Mother, rows away to the Star Shore every autumn to visit her sleeping son, and the trees miss her. When she rows home, spring comes.'], ['Thea Pressly', 'Doro at the temple says it’s really because the world leans as it goes round the sun, so we get less sunlight in winter. I like the boat version better.']]],
      ['Bye', []],
    ] }]);
}
function coloFountainNote() {
  return { title: 'The Fountain of Sefira', style: 'sign', text: 'Sefira, the Olive Mother, rows her silver boat to the Star Shore each autumn to sing to her sleeping son. While she is gone the trees rest and the Cay grows cold. When she rows home, spring follows her across the water.\n*Real-world note (added by Doro, age 11):* Seasons happen because the Earth is tilted. For half the year our side leans toward the sun (long, warm days), and for the other half it leans away. Myths are how people explained it before telescopes!' };
}
function coloEpilogue() {
  if (COLO.epi || coloDone()) return; COLO.epi = true;
  setMusic('colossus_end');
  cutscene([
    { wait: 0.6 },
    { card: ['Epilogue', 'A Laurel for a Hero'] },
    { me: 1240 },
    { say: [['Archon Fig', 'Citizens of Laurel Village! Today the Warden sleeps once more, and we gather to honour the hero who climbed him!', { mood: 'happy' }],
      ['Archon Fig', 'I have practised this speech for forty years. Here it is. Ahem.'],
      ['Archon Fig', '“Thank you.”'],
      ['Kip', 'That’s IT?', { mood: 'wow' }],
      ['Archon Fig', 'Forty years of editing, young man. I cut the boring bits.'],
      ['Archon Fig', 'Kneel, {name}. By the olive and the bronze, I crown you WARDEN-FRIEND OF THE CAY!']] },
    { do: () => { confetti(120); sfx('fanfare'); snapPhoto('Laurel and hearty!', 'colo_p_laurel'); } }, { wait: 1.2 },
    { say: [['Oracle Velloa', 'I foresaw this! I foresaw a celebration… with… honey cakes!', { mood: 'happy' }], ['Granny Calla', 'For once, she’s right.']] },
    { say: [['Kip', 'I thought he was waving at us. Look at his hand.'],
      [null, 'One bronze finger traces a ditch in the dirt. The spring runs into it. Floating on the water are hundreds of olive pits.'],
      ['Doro', 'Three hundred years asleep and he woke up just in time for planting.'],
      ...(S.voyages?.colossus?.ending === 0 ? [['Kip', 'The bakery’s on his shoulder now! If you want to catch a loaf, stand here when he shrugs.']]
        : S.voyages?.colossus?.ending === 1 ? [['Kip', 'Hear the bell up the hill? The village is above the tide. The market stalls still move every time he takes a step.']] : []),
      ...coloHarvestEnding(),
      ['Granny Calla', 'What shall I tell Tavia?'],
      ['Archon Fig', 'Her tickets are good for one day picking olives. Hers is a season ticket.']] },
    { do: () => sagaFile('colo_file1') },
    ...(F('colo_bellwalk') ? [{ say: [['Kip', 'Look! A new postcard from Tavia. “Walk across my amazing brand-new bridge.”'],
      ['me', 'Pass me a pen. I’m sending a correction.'],
      [null, 'You cross out “my” and write “Tamberon’s”. Kip adds a little heart where the stamp should go.']] }] : []),
    () => { setF('colo_done'); awardStamp('colossus'); },
  ]);
}
SCENES.colo_village = {
  id: 'colo_village', island: 'colossus', name: 'Laurel Village', w: 2600, h: 540, ground: 'cobble',
  grounds: [[0, 2600, 460]],
  plats: [{ x: 300, y: 330, w: 170, s: 'awning', model3d: coloAwningPlat(['#ff8fb8', '#fff3d6']) }, { x: 1690, y: 320, w: 170, s: 'awning', model3d: coloAwningPlat(['#2f72bd', '#fff3d6']) }, { x: 1880, y: 210, w: 120, s: 'stone' }],
  exits: {
    left: { to: 'colo_harbor', spawn: { x: 2300, y: 460 } },
    right: { to: 'colo_sleepers', spawn: { x: 120, y: 460 }, cond: () => F('colo_oracle_awake'), msg: 'Two village guards wave you back: “Not that way! The giant went that way! See the Oracle first!”' },
  },
  actors: [
    { name: 'Archon Fig', x: 1150, y: 460, look: COLO_LOOK.archon, voice: 0.75, talk: coloArchonTalk },
    { name: 'Tavia Lark', x: 1560, y: 460, look: COLO_LOOK.tavia, voice: 1.2, cond: () => !F('colo_frieze') && !F('colo_twist'), talk: coloTaviaVillageTalk, wander: [1450, 1650, 40] },
    { name: 'Granny Calla', x: 430, y: 460, look: COLO_LOOK.granny, voice: 1.3, talk: coloGrannyTalk },
    { name: 'Thea Pressly', x: 760, y: 460, look: COLO_LOOK.nell, voice: 0.95, talk: coloNellTalk },
    { name: 'Kip', x: 1850, y: 460, look: COLO_LOOK.kip, voice: 1.4, cond: () => F('colo_kip_free'), talk() { if (coloDone()) { say([['Kip', 'I made a NEW card. “{name}, Warden-Friend”. Power: climbing! It’s my shiniest one now.', { mood: 'happy' }]]); return; } if (F('colo_twist')) { say([['Kip', 'I KNEW the flag lady was weird! I said it! Didn’t I say it?', { mood: 'wow' }], ['Kip', 'Her tent at the harbor is open now. Bet there’s clues in there.']]); return; } coloKipTalk(); } },
    { name: 'Terrace Stair', x: 2120, y: 460, w: 150, h: 220, hint: 'Up to the Olive Terraces', door: 'colo_terraces', spawn: { x: 140, y: 1000 }, lock: () => (!F('colo_village_talk') ? 'Better talk to the important-looking man with the crown first.' : null), draw(c) { rr(c, -70, -200, 140, 200, 6); fs(c, '#f2ecdc'); } },
    { name: 'Fountain of Sefira', x: 1300, y: 460, w: 140, h: 160, read: () => coloFountainNote(), draw(c) { rr(c, -70, -60, 140, 60, 10); fs(c, '#f2ecdc'); } },
    // the Oracle and Doro come down for the celebration: they speak in the epilogue, which starts as soon as you arrive
    { name: 'Oracle Velloa', x: 960, y: 460, look: COLO_LOOK.oracle, voice: 0.7, mood: 'happy', passive: true, cond: () => F('colo_heart_home') && !coloDone() },
    { name: 'Doro', x: 1050, y: 460, look: COLO_LOOK.doro, voice: 1.3, passive: true, cond: () => F('colo_heart_home') && !coloDone() },
  ],
  pickups: [coloSecret('awning', 30, 1940, 140), ...coloCoins('colo_vc', [[380, 290], [1760, 280], [2450, 420], [60, 420]])],
  bg(c) { coloBg2D(c, this, { sea: false }); },
  onEnter() { setMusic(F('colo_heart_home') ? 'colossus_end' : 'colossus'); if (F('colo_heart_home') && !coloDone()) setTimeout(() => { if (scene && scene.id === 'colo_village') coloEpilogue(); }, 700); },
  key3d() { return [F('colo_twist'), F('colo_heart_home'), coloDone()].join(); },
  set3d(K) {
    colo3Sky(K, this, { sunX: 820, seaY: 530, islands: true });
    colo3Hills(K, this, { seed: 3 });
    colo3HillTown(K, 1400, 330, -2100, 18, 5);
    // houses around the agora
    colo3House(K, 150, 460, -420, 260, 200, { dome: 70, windows: [[-80, 130], [80, 130]], flowers: true, vine: -100 });
    colo3House(K, 620, 460, -560, 240, 250, { tiles: true, windows: [[-60, 170], [60, 170]], shutter: '#4fa0a0', door: -40 });
    colo3House(K, 980, 460, -620, 200, 300, { windows: [[0, 200], [0, 100]], stair: 1 });
    colo3House(K, 1700, 460, -600, 280, 240, { dome: 80, domeX: -40, windows: [[-80, 150], [70, 150]], flowers: true, doorCol: '#e8a93a' });
    colo3House(K, 2350, 460, -460, 260, 210, { tiles: true, windows: [[-80, 130]], vine: 90 });
    // market stalls (two awnings are platforms)
    colo3Stall(K, 385, 460, -120, 170, ['#ff8fb8', '#fff3d6'], { goods: ['#e8a93a', '#c98a3a'] });
    colo3Stall(K, 1775, 460, -120, 170, ['#2f72bd', '#fff3d6'], { goods: ['#7d9450', '#3a3048'] });
    colo3Stall(K, 860, 460, -200, 160, ['#4fb06a', '#fff3d6'], { goods: ['#c8643a', '#ffd25a'] });
    // the Terrace Stair: broad marble steps climbing toward the hills
    for (let i = 0; i < 8; i++) K.box({ x: 2120, y: 460 - i * 22, w: 170 - i * 4, h: 22, d: 70, z: -60 - i * 50, ...coloMar({ col: i % 2 ? CC.marble : CC.marbleSh }) });
    for (const k of [-1, 1]) { colo3Column(K, 2120 + k * 110, 460, -40, 230, { r: 16 }); }
    K.box({ x: 2120, y: 230, w: 270, h: 24, d: 50, z: -40, ...coloMar() });
    K.sign({ x: 2325, y: 460, z: -34, w: 150, h: 44, postH: 80, text: 'Terrace Stair ↑', col: '#f2ecdc', ink: '#3a3048' });   // behind the walking line, clear of the stair's column
    // the Fountain of Sefira: a woman rowing a boat, water spilling
    const fx = 1300, fz = -170;   // the whole basin (radius 110) sits behind the walking line
    K.cyl({ x: fx, y: 460, z: fz, r: 110, h: 36, ...coloMar({ col: CC.marbleSh }), seg: 28 });
    K.cyl({ x: fx, y: 428, z: fz, r: 96, h: 6, col: '#5fb8e8', rough: 0.1, metal: 0.2, cast: false, seg: 28 });
    K.cyl({ x: fx, y: 430, z: fz, r: 22, h: 90, ...coloMar() });
    K.extrude({ pts: [[fx - 70, 330], [fx + 70, 330], [fx + 50, 350], [fx - 50, 350]], d: 40, z: fz, ...coloMar() });
    K.sphere({ x: fx, y: 300, z: fz, r: 18, ...coloMar() }); K.box({ x: fx, y: 330, w: 30, h: 30, d: 20, z: fz, ...coloMar(), r: 6 });
    const oar = K.cyl({ x: fx + 40, y: 340, z: fz + 20, r: 3, h: 90, ...coloMar() }); oar.rotation.z = 0.8;
    K.motes({ x1: fx - 60, x2: fx + 60, y1: 300, y2: 420, z1: fz - 20, z2: fz + 20, n: 30, size: 7, col: '#cfeeff', kind: 'fall', opacity: 0.7 });
    // bunting, lamps, olive trees, flowers
    if (!F('colo_heart_home')) K.bunting({ x1: 380, y1: 230, x2: 1100, y2: 230, z: -330, n: 8, cols: ['#2f72bd', '#ffffff', '#ffd25a', '#e8524a'] });
    if (!F('colo_heart_home')) K.bunting({ x1: 1500, y1: 230, x2: 2250, y2: 240, z: -330, n: 8, cols: ['#2f72bd', '#ffffff', '#ffd25a', '#e8524a'] });
    if (F('colo_heart_home')) { K.bunting({ x1: 700, y1: 180, x2: 1900, y2: 180, z: -150, sag: 60, n: 10, cols: ['#4fb06a', '#ffd25a', '#ffffff'] }); }
    for (const lx of [560, 1020, 1560, 2000]) K.lamp({ x: lx, y: 460, z: -100, h: 150, light: false });
    colo3Olive(K, 1040, 460, -330, 1, 2); colo3Olive(K, 2500, 460, -260, 1.1, 5);
    colo3Amphora(K, 520, 460, -80, 1.1); colo3Amphora(K, 545, 460, -40, 0.8, '#d9874a'); colo3Amphora(K, 2010, 460, -60, 1);
    colo3Flowers(K, 0, 2600, 460, -260, -140, 40);
    this._w = colo3BgWarden(K, this, F('colo_heart_home') ? { x: 1700, z: -2400, s: 0.9, y: 640, still: true, always: true } : { x: 1600, x1: 900, x2: 2200, z: -2900, s: 0.9, y: 540 });
    K.motes({ x1: 0, x2: 2600, y1: 150, y2: 450, z1: -300, z2: 120, n: 40, size: 6, col: '#fff3c4', kind: 'float', opacity: 0.6 });
    if (F('colo_heart_home')) K.motes({ x1: 600, x2: 2000, y1: 100, y2: 440, z1: -200, z2: 100, n: 80, size: 9, col: '#ffd25a', kind: 'fall', opacity: 0.8 });
  },
};

// ============================================================
// 3. THE OLIVE TERRACES — a climb up to the Oracle
// ============================================================
// (the stone lip used to hang 40 below the ledge in front of the walking line and sliced the head of anyone under it:
// now the front edge is as thin as the turf, and the wall face drops behind the walking line)
function coloTerrace(x, y, w, extra = {}) { return { x, y, w, s: 'stone', model3d(K, p) { K.box({ x: p.w / 2, y: 14, w: p.w + 10, h: 16, d: 160, z: -40, col: '#c9a86a', tex: 'grass', tile: 90, r: 4 }); K.box({ x: p.w / 2, y: 15, w: p.w + 6, h: 12, d: 20, z: 34, col: CC.stoneDk, tex: 'stone', tile: 50, r: 3 }); K.box({ x: p.w / 2, y: 46, w: p.w + 6, h: 34, d: 14, z: -10, col: CC.stoneDk, tex: 'stone', tile: 50, r: 3 }); }, ...extra }; }
// the olive branch above the third terrace is only 110 over it: built behind the walking line, like every low ledge
function coloBranchPlat(K, p) {
  const z = p.low3d ? -30 : 0, m = K.cyl({ x: p.w / 2, y: 10, z, r: 11, rt: 8, h: p.w + 20, col: '#7a5236', tex: 'bark' }); m.rotation.z = Math.PI / 2; m.position.y = -11;
  for (const x of [0, p.w]) K.sphere({ x, y: -4, z: z + 8, r: 22, sy: 0.6, col: '#5aa84a', ico: 1, tex: 'leaves' });
}
SCENES.colo_terraces = {
  id: 'colo_terraces', island: 'colossus', name: 'The Olive Terraces', w: 1800, h: 1080, ground: 'grass',
  grounds: [[0, 1800, 1000]],
  plats: [coloTerrace(280, 870, 760), coloTerrace(700, 740, 900), coloTerrace(120, 610, 780), coloTerrace(560, 480, 1000), { x: 130, y: 500, w: 110, s: 'branch', model3d: coloBranchPlat }],
  exits: { left: { to: 'colo_village', spawn: { x: 2050, y: 460 } }, right: { to: 'colo_grove', spawn: { x: 120, y: 460 }, cond: () => F('colo_trials_open') || F('colo_oracle_awake'), msg: 'A goat blocks the grove path and stares at you. It looks very sure of itself. (Visit the Oracle first.)' } },
  actors: [
    { name: 'Sanctum Doors', x: 1320, y: 480, w: 130, h: 200, hint: 'Enter the Oracle’s Sanctum', door: 'colo_oracle', spawn: { x: 200, y: 460 }, draw(c) { rr(c, -60, -190, 120, 190, 8); fs(c, '#2f72bd'); } },
    { name: 'Path Sign', x: 1580, y: 1000, w: 80, h: 120, read: { title: 'Signpost', style: 'sign', text: '↑ The Oracle’s Sanctum (keep climbing, the view is worth it)\n→ Owl Grove\n← Laurel Village\nPlease do not feed the goat. He has had enough.' }, draw(c) { rr(c, -30, -110, 60, 40, 4); fs(c, '#e9d6a8'); } },
    { name: 'Goat', x: 1500, y: 740, w: 70, h: 60, talk() { say([['Goat', 'Meh.'], ['me', 'Thanks for the advice.'], ['Goat', 'MEHHH.']]); sfx('pop'); }, draw(c, t) { ell(c, 0, -30, 30, 18); fs(c, '#f2ecdc'); circ(c, 26, -46, 12); fs(c, '#f2ecdc'); }, model3d(K) { const g = K.group({ x: 0, y: 0, z: -36, dynamic: true }); K.sphere({ parent: g, x: 0, y: -34, r: 26, sx: 1.3, sy: 0.8, col: '#f2ecdc', rough: 0.9 }); K.sphere({ parent: g, x: 30, y: -52, r: 12, sx: 1.2, col: '#f2ecdc' }); for (const k of [-1, 1]) K.cone({ parent: g, x: 30 + k * 5, y: -60, r: 3, h: 14, col: '#8a7a6a' }); for (const [lx, lz] of [[-16, -10], [-16, 10], [16, -10], [16, 10]]) K.cyl({ parent: g, x: lx, y: 0, z: lz, r: 3.5, h: 22, col: '#d8cdb4' }); K.sphere({ parent: g, x: 38, y: 0, r: 4, col: '#2a1f35' }).position.set(39, 51, 8); return (t, dt, a) => { g.rotation.y = a.facing < 0 ? Math.PI : 0; g.position.y = Math.abs(Math.sin(t * 2)) * 2; }; } },
  ],
  pickups: [coloSecret('olivebranch', 30, 185, 420), ...coloCoins('colo_tc', [[400, 830], [900, 700], [250, 570], [800, 440], [1400, 440], [1700, 960]])],
  bg(c) { coloBg2D(c, this); },
  onEnter() { setMusic('colossus'); },
  set3d(K) {
    colo3Sky(K, this, { sunX: 500, seaY: 1080, cloudY: 100 });
    K.hills({ x1: -3000, x2: 5000, y: 1080, z: -2600, h: 200, amp: 160, freq: 6, seed: 7, col: '#c9b27a' });
    colo3HillTown(K, -200, 1040, -2200, 12, 9);
    // the Oracle's Sanctum facade on the top terrace
    colo3Steps(K, 1320, 480, -150, 640, 200, 3, 12);
    colo3Colonnade(K, 1080, 1560, 444, -170, 6, 280, { r: 22, pediment: true, pedH: 110, band: CC.blue });
    K.box({ x: 1320, y: 444, w: 520, h: 290, d: 30, z: -280, ...coloMar({ col: CC.marbleSh }) });
    K.box({ x: 1320, y: 444, w: 140, h: 210, d: 12, z: -260, col: '#2f72bd', tex: 'planks', tile: 40, r: 4 });
    colo3Relief(K, 1320, 140, -120, 360, 46, 'oracle-band', (c, w, h) => { c.fillStyle = '#e6dcc4'; c.fillRect(0, 0, w, h); coloText(c, '✦  KNOW WHAT YOU ASK  ✦', w / 2, h / 2, 22, '#5a4a3a'); });
    colo3Brazier(K, 1050, 480, -60, { light: true, dist: 420 }); colo3Brazier(K, 1590, 480, -60);
    // olive trees on every terrace and on the ground
    for (const [x, y, z, s, k] of [[180, 1000, -300, 1.1, 1], [520, 1000, -420, 1, 2], [1250, 1000, -380, 1.2, 3], [1650, 1000, -300, 1, 4], [420, 870, -160, 0.9, 5], [880, 870, -200, 1, 6], [1000, 740, -170, 0.95, 7], [1480, 740, -200, 0.9, 8], [300, 610, -170, 1, 9], [700, 610, -150, 0.85, 10]]) colo3Olive(K, x, y, z, s, k);
    for (let i = 0; i < 6; i++) colo3Cypress(K, 80 + i * 330, 990, -620, 180 + M3.hsh(i) * 80);
    // retaining walls behind each terrace, stairs between them
    for (const p of this.plats) if (p.s === 'stone') K.box({ x: p.x + p.w / 2, y: Math.min(1000, p.y + 140), w: p.w + 10, h: Math.min(1000, p.y + 140) - p.y - 14, d: 30, z: -140, col: '#c9ad80', tex: 'stone', tile: 60 });
    colo3Post(K, 1580, 1000, '← Village · Grove →', { w: 170 });   // clear of the spot where the player arrives from the grove (x 1700)
    for (let i = 0; i < 6; i++) K.box({ x: 1060 + i * 18, y: 1000 - i * 22, w: 40, h: 22, d: 60, z: -60 - i * 6, ...coloMar({ col: CC.marbleSh }) });
    // beehives, baskets of olives, a donkey cart
    for (const bx of [1200, 1260]) { K.lathe({ x: bx, y: 740, z: -100, pts: [[0, 0], [20, 0], [22, -20], [18, -36], [8, -44], [0, -46]], col: '#e0b860', rough: 0.9 }); }
    K.motes({ x1: 1150, x2: 1320, y1: 640, y2: 730, z1: -140, z2: -40, n: 14, size: 5, col: '#ffd25a', kind: 'float' });
    for (const [bx, by] of [[600, 870], [900, 740], [450, 610]]) { K.cyl({ x: bx, y: by, z: -60, r: 18, rt: 22, h: 26, col: '#b98a5a', tex: 'planks', tile: 20 }); for (let i = 0; i < 6; i++) K.sphere({ x: bx - 12 + (i % 3) * 12, y: by - 30, z: -60 + (i > 2 ? 8 : -8), r: 5, col: '#3a3048' }); }
    colo3Flowers(K, 0, 1800, 1000, -260, -80, 30);
    this._w = colo3BgWarden(K, this, { x: 600, x1: 0, x2: 1400, z: -3200, s: 0.95, y: 1140 });
    K.motes({ x1: 0, x2: 1800, y1: 300, y2: 1000, z1: -300, z2: 100, n: 40, size: 6, col: '#fff3c4', kind: 'float', opacity: 0.5 });
  },
};

// ============================================================
// 4. THE ORACLE'S SANCTUM — hub for the trials
// ============================================================
function coloGongRing() {
  sfx('bong'); shake(5, 0.4); flash('#fff3c4', 0.3);
  if (F('colo_oracle_awake')) { say([['Doro', 'She’s already awake! Probably. Her eyes are just very relaxed.']]); return; }
  cutscene([
    { wait: 0.5 },
    { say: [['Oracle Velloa', 'HNNNK— I’m awake! I was… meditating. With my eyes closed. And snoring. Deeply meditating.', { mood: 'wow' }],
      ['Oracle Velloa', 'A visitor! Let me see your future. Mmmm. Mmmmmm. I see… a sandwich.'],
      ['Doro', 'Your Wiseness, the GIANT. The Warden is awake.'],
      ['Oracle Velloa', 'Ah yes, the giant. Doro, the smoke!'],
      () => { COLO.smoke = T; sfx('steam'); }, { wait: 1.2 },
      ['Oracle Velloa', '“The Warden walks… because the Warden SEEKS. What was taken… must… go home.”', { mood: 'wow' }],
      ['Oracle Velloa', 'Also, still the sandwich. Very clear about the sandwich.'],
      ['Doro', 'Seeks? Taken? Oh! The Warden’s Frieze! It tells the whole legend of Tamberon. It’s in the Valley of the Sleepers, past the village.'],
      ['Doro', 'Read the frieze, and look at the Warden properly. The old lighthouse on the cliffs has a big telescope.'],
      () => setF('colo_oracle_awake'),
      ['Oracle Velloa', 'Go, young one. And if you pass a sandwich… no. Never mind. Go.']] },
  ]);
}
function coloOracleTalk() {
  if (!F('colo_oracle_awake')) { say([['Oracle Velloa', 'Zzzzz… mmm… olives… zzzz…'], ['Doro', 'She only wakes up for the Great Gong. Or figs. We’re out of figs.']]); return; }
  if (F('colo_twist') && !F('colo_trials_open')) {
    cutscene([
      { say: [['me', 'It was Tavia! The tour guide stole the Warden’s heart-stone. Now she’s hiding on his shoulders where he can’t reach her!'],
        ['Oracle Velloa', 'On the GIANT? Hah! Clever little flea.', { mood: 'wow' }],
        ['Oracle Velloa', 'Then someone must climb the Warden and bring his heart home. But he shakes off anyone who climbs him. Anyone he doesn’t trust.'],
        ['Doro', 'Except someone carrying Kelavo’s thunder! The old songs say the Warden kneels when he hears the Thunder Clap.'],
        ['Oracle Velloa', 'If he follows those bells, he’ll walk straight into the village. But I remember four other bells. The old sea road.'],
        ['Doro', 'A rack by his ear controls them. Same lever trick as moving Kip’s pillar. A little weight on a long arm goes a long way.'],
        ['Oracle Velloa', 'And the Thunder Clap is earned at the Storm Temple, by one who passes my three trials. Wits. Riddles. Courage.'],
        () => { give('colo_tablet'); give('colo_starmap'); setF('colo_trials_open'); },
        ['Doro', 'Here: the Trial Tablet, and my Star Map of Pell. You’ll need the stars in the labyrinth. And Thalo at the harbor knows the sea cave.'],
        ['Oracle Velloa', 'Any order you like. I foresee… that you will do them in SOME order.']] },
      { card: ['Chapter 2', 'Trials of the Oracle'] },
    ]);
    return;
  }
  if (F('colo_trials_open') && coloTrialsDone() < 3) {
    const left = [!F('colo_t_lab') && 'the Turning Labyrinth (through that arch)', !F('colo_t_owl') && 'Threeface the owl (Owl Grove)', !F('colo_t_sea') && 'the sea cave (rope down from the cliffs)'].filter(Boolean);
    say([['Oracle Velloa', `${coloTrialsDone()} of 3. Still to go: ${left.join(', ')}.`], ['Oracle Velloa', ['I foresee you being brave. And slightly damp.', 'I foresee… you’ll need a snack. Granny Calla makes excellent cakes.', 'Don’t trust the third face. Or do. The owl’s faces are complicated.'][getF('colo_or', 0) % 3]], () => setF('colo_or', getF('colo_or', 0) + 1)]);
    return;
  }
  if (coloTrialsDone() === 3 && !F('colo_stair_open')) {
    if (!F('colo_harvest')) return coloGardenTalk();
    cutscene([
      { say: [['Oracle Velloa', 'Wits, riddles AND courage. The tablet is full!', { mood: 'happy' }], () => { setF('colo_stair_open'); badge('colo_trials'); },
        ['Oracle Velloa', 'The Storm Stair is open. Climb to the Temple of Kelavo and place your tokens on his drum.'],
        ['Doro', 'Watch out for the gusts. And the lightning. Count after each flash! Three counts is about one kilometre.']] },
      { card: ['Chapter 3', 'Thunder in Your Hands'] },
    ]);
    return;
  }
  if (coloDone()) { say([['Oracle Velloa', 'Warden-Friend! I foresee… that you’ll be back. Everyone comes back for the cakes.']]); return; }
  say([['Oracle Velloa', F('colo_power') ? 'You carry the thunder now. Go, call the Warden from the temple overlook!' : 'The Storm Stair is open, behind that bronze door. Up, up, up!']]);
}
function coloDoroTalk() {
  say([['Doro', F('colo_trials_open') ? 'Need help? The Star Map shows the Shepherd’s Path: Crook, Lamb, Lyre, Lantern. In each labyrinth chamber, pick the arch with the right star picture.' : 'I’m Doro, the Oracle’s assistant. I write down her prophecies. This week: four sandwiches, one goat, and “the Warden seeks”.'],
    { choices: [
      ['How do myths work?', [['Doro', 'People have always asked big questions. Why does it thunder? Why is winter cold? Before science, they answered with stories, and the stories helped them remember.'], ['Doro', 'Kelavo’s drum explains thunder. Sefira’s boat explains the seasons. Pell the Star-Shepherd turns scattered stars into pictures you can remember.'], ['Doro', 'The stories aren’t “wrong”, they’re just older. And way better at parties.']]],
      ['About the stars on the ceiling', [['Doro', 'Those are Pell’s flock! Sailors learned the star pictures in order, like a song, so they could find the way home at night. A map in the sky.']]],
      ['Thanks', []],
    ] }]);
}
SCENES.colo_oracle = {
  id: 'colo_oracle', island: 'colossus', name: 'The Oracle’s Sanctum', w: 1600, h: 540, ground: 'tile', floorZ: [-280, 140],
  grounds: [[0, 1600, 460]],
  exits: { left: { to: 'colo_terraces', spawn: { x: 1250, y: 480 } } },
  actors: [
    { name: 'Oracle Velloa', x: 840, y: 460, look: COLO_LOOK.oracle, voice: 0.7, talk: coloOracleTalk, mood: 'happy' },
    { name: 'Doro', x: 620, y: 460, look: COLO_LOOK.doro, voice: 1.3, talk: coloDoroTalk },
    { name: 'Great Gong', x: 380, y: 460, w: 120, h: 200, hint: 'Ring the Great Gong', talk: coloGongRing, draw(c) { circ(c, 0, -110, 50); fs(c, '#d9a24a'); } },
    { name: 'Labyrinth Arch', x: 1180, y: 460, w: 130, h: 220, hint: 'The Turning Labyrinth (Trial of Wits)', door: 'colo_labyrinth', spawn: { x: 120, y: 460 }, lock: () => (!F('colo_trials_open') ? 'Doro: “That’s the Turning Labyrinth! Only trial-takers may enter. And only with the Oracle’s say-so.”' : F('colo_t_lab') ? null : null), draw(c) { rr(c, -60, -210, 120, 210, 50); fs(c, '#3a3048'); } },
    { name: 'Storm Stair Door', x: 1440, y: 460, w: 130, h: 220, hint: 'The Storm Stair', door: 'colo_stormstair', spawn: { x: 120, y: 1440 }, lock: () => (coloTrialsDone() < 3 ? 'A bronze door with three hollows: a laurel, a feather and a pearl. It won’t budge.' : !F('colo_stair_open') ? 'The hollows glow! Tell the Oracle you’ve finished.' : null), draw(c) { rr(c, -60, -210, 120, 210, 8); fs(c, '#b5803e'); } },
  ],
  pickups: [...coloCoins('colo_oc', [[250, 420], [1000, 420]])],
  bg(c) { coloInterior2D(c); },
  onEnter() { setMusic('colossus_myst'); },
  key3d() { return [F('colo_stair_open'), coloTrialsDone()].join(); },
  set3d(K) {
    K.sky(['#2a2140', '#5a3a5a']);
    // back wall, side walls, marble floor rug
    K.box({ x: 800, y: 470, w: 1700, h: 560, d: 30, z: -300, ...coloMar({ col: '#e8dcc2', tile: 200 }) });
    K.box({ x: 800, y: 150, w: 1700, h: 40, d: 60, z: -280, ...coloMar({ col: CC.marbleSh }) });
    for (const sx of [-30, 1630]) K.box({ x: sx, y: 470, w: 60, h: 560, d: 440, z: -80, ...coloMar({ col: CC.marbleSh }) });
    K.box({ x: 800, y: 462, w: 900, h: 2, d: 200, z: -60, col: '#7a3a5a', tex: 'carpet', tile: 200, cast: false });
    // a row of half-columns along the wall
    for (let i = 0; i < 8; i++) colo3Column(K, 100 + i * 200, 460, -270, 310, { r: 18 });
    // frescoes: Kelavo's drum, Sefira's boat, Pell and his star flock
    // (each in a clear bay between the columns: the gong hid the first one and the labyrinth arch hid the last.
    // The scroll shelves moved to the bay behind the gong, where being half covered does not matter.)
    colo3Relief(K, 600, 250, -284, 160, 80, 'fresco-kelavo', (c, w, h) => coloFresco(c, w, h, 'kelavo'));
    colo3Relief(K, 800, 250, -284, 160, 80, 'fresco-sefira', (c, w, h) => coloFresco(c, w, h, 'sefira'));
    colo3Relief(K, 1000, 250, -284, 160, 80, 'fresco-pell', (c, w, h) => coloFresco(c, w, h, 'pell'));
    // the ceiling of stars (a glowing mosaic)
    K.picture({ x: 800, y: 70, z: -200, w: 1500, h: 140, key: 'colo-ceiling', glow: 0.8, draw(c, w, h) { c.fillStyle = '#1f2c55'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff6c0'; for (let i = 0; i < 120; i++) { c.beginPath(); c.arc(M3.hsh(i) * w, M3.hsh(i + 9) * h, 1 + M3.hsh(i * 3) * 2, 0, TAU); c.fill(); } COLO_CONST_ORDER.forEach((k, i) => coloConstDraw(c, k, 180 + i * 300, 10, 120, 120, 0)); } }).rotation.x = 0.9;
    // the Great Gong
    K.box({ x: 380, y: 460, w: 150, h: 16, d: 40, z: -60, col: '#5a3a2a', tex: 'planks' });
    for (const k of [-1, 1]) K.box({ x: 380 + k * 66, y: 460, w: 12, h: 220, d: 12, z: -60, col: '#6a4a30', tex: 'planks' });
    K.box({ x: 380, y: 240, w: 150, h: 12, d: 14, z: -60, col: '#6a4a30' });
    const gong = K.group({ x: 380, y: 330, z: -60, dynamic: true }); K.cyl({ parent: gong, x: 0, y: 6, r: 56, h: 10, ...coloB({ col: '#d9a24a' }), rx: Math.PI / 2 }).position.set(0, 0, 0); K.torus({ parent: gong, x: 0, y: 0, r: 52, t: 4, ...coloBD() }); this._gong = gong;
    // the tripod of visions with smoke
    colo3Brazier(K, 840, 460, -170, { light: true, dist: 520, int: 1.6, smoke: true });
    this._smoke = K.motes({ x1: 760, x2: 920, y1: 120, y2: 360, z1: -200, z2: -120, n: 50, size: 22, col: '#b8a0e8', kind: 'rise', opacity: 0.35 });
    // the labyrinth arch and the storm door
    K.extrude({ pts: (() => { const p = [[1100, 460], [1100, 300]]; for (let i = 0; i <= 12; i++) { const a = Math.PI - Math.PI * i / 12; p.push([1180 + Math.cos(a) * 80, 300 - Math.sin(a) * 80]); } p.push([1260, 460]); return p; })(), d: 30, z: -270, col: '#2a2140' });
    K.picture({ x: 1180, y: 190, z: -250, w: 120, h: 40, key: 'colo-arch-label', draw(c, w, h) { c.fillStyle = '#e6dcc4'; c.fillRect(0, 0, w, h); coloText(c, 'WITS', w / 2, h / 2, 20, '#4f8a3a'); } });
    const done = coloTrialsDone(), open = F('colo_stair_open');
    K.box({ x: 1440, y: 460, w: 140, h: 220, d: 16, z: -275, ...coloB({ col: open ? '#d9a24a' : '#9a6a32' }), r: 6 });
    [['colo_t_lab', '#4fb06a'], ['colo_t_owl', '#9b7bff'], ['colo_t_sea', '#62c6c9']].forEach(([f, col], i) => { K.sphere({ x: 1400 + i * 40, y: 330, z: -262, r: 11, col: F(f) ? col : '#5a3a20', glow: F(f) ? 2.4 : 0 }); });
    if (open) K.glow({ x: 1440, y: 340, z: -240, r: 120, col: '#ffd25a', opacity: 0.5, pulse: 3 });
    K.light({ x: 400, y: 260, z: 60, col: '#ffd8a0', int: 1.1, dist: 700 });
    K.light({ x: 1300, y: 260, z: 60, col: '#c8b0ff', int: 0.9, dist: 700 });
    colo3Amphora(K, 200, 460, -200, 1.2); colo3Amphora(K, 250, 460, -230, 0.9, '#2f72bd'); colo3Amphora(K, 1560, 460, -200, 1.1, '#d9874a');
    // scroll shelves
    for (let i = 0; i < 3; i++) { K.box({ x: 200, y: 330 - i * 60, w: 150, h: 8, d: 40, z: -270, col: '#8a6a4a' }); for (let k = 0; k < 6; k++) K.cyl({ x: 150 + k * 20, y: 322 - i * 60, z: -260, r: 6, h: 36, col: '#efe2c0', rz: Math.PI / 2 }); }
    K.motes({ x1: 0, x2: 1600, y1: 100, y2: 450, z1: -250, z2: 100, n: 40, size: 6, col: '#ffe8b0', kind: 'float', opacity: 0.5 });
  },
  tick3d(t) { if (this._gong) this._gong.rotation.z = Math.sin(t * 2) * 0.02; },
  env3d: { fog: ['#3a2a4a', 1600, 6000], sun: ['#ffd8a8', 1.2, [-0.3, 0.8, 0.6]], hemi: ['#c8b0e0', '#6a4a3a', 0.9], bloom: [0.5, 0.6, 0.78] },
};
function coloFresco(c, w0, h0, kind) {
  // painted on a 220 x 110 grid and scaled to fit the panel, so the picture and its caption are never cut by the frame
  const w = 220, h = 110, k = Math.min(w0 / w, h0 / h);
  c.fillStyle = '#d8b88a'; c.fillRect(0, 0, w0, h0);
  c.save(); c.translate((w0 - w * k) / 2, (h0 - h * k) / 2); c.scale(k, k); c.beginPath(); c.rect(0, 0, w, h); c.clip();
  c.fillStyle = '#d8b88a'; c.fillRect(0, 0, w, h);
  c.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 40; i++) c.fillRect(M3.hsh(i) * w, M3.hsh(i + 3) * h, 6, 3);
  c.lineWidth = 3; c.strokeStyle = '#5a3020';
  if (kind === 'kelavo') { c.fillStyle = '#7cb0d8'; c.fillRect(0, 0, w, h * 0.6); c.fillStyle = '#e8e0d0'; for (const [x, y] of [[40, 30], [90, 24], [150, 34]]) { c.beginPath(); c.ellipse(x, y, 34, 16, 0, 0, TAU); c.fill(); } c.fillStyle = '#c8643a'; c.beginPath(); c.ellipse(w / 2, 52, 30, 12, 0, 0, TAU); c.fill(); c.stroke(); c.fillStyle = '#ffd25a'; c.beginPath(); c.moveTo(w / 2 + 40, 40); c.lineTo(w / 2 + 28, 70); c.lineTo(w / 2 + 40, 70); c.lineTo(w / 2 + 30, 100); c.lineTo(w / 2 + 52, 62); c.lineTo(w / 2 + 42, 62); c.closePath(); c.fill(); coloText(c, 'KELAVO’S DRUM', w / 2, h - 12, 12, '#5a3020'); }
  if (kind === 'sefira') { c.fillStyle = '#2f72bd'; c.fillRect(0, h * 0.55, w, h * 0.45); c.fillStyle = '#e8e8f0'; c.beginPath(); c.moveTo(60, 64); c.lineTo(160, 64); c.lineTo(145, 78); c.lineTo(75, 78); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#7d9450'; c.beginPath(); c.arc(110, 44, 12, 0, TAU); c.fill(); c.fillStyle = '#fff6c0'; for (let i = 0; i < 8; i++) { c.beginPath(); c.arc(20 + i * 26, 14 + (i % 2) * 8, 2, 0, TAU); c.fill(); } coloText(c, 'SEFIRA ROWS AWAY', w / 2, h - 12, 12, '#fff3d6'); }
  if (kind === 'pell') { c.fillStyle = '#1f2c55'; c.fillRect(0, 0, w, h); coloConstDraw(c, 'crook', 10, 6, 70, 80, 0); coloConstDraw(c, 'lamb', 80, 6, 70, 80, 0); coloConstDraw(c, 'lyre', 150, 6, 70, 80, 0); coloText(c, 'PELL’S FLOCK', w / 2, h - 12, 12, '#ffe7a0'); }
  c.restore();
}

// ============================================================
// 15. LARK'S TOUR TENT — evidence (open after the twist)
// ============================================================
SCENES.colo_tent = {
  id: 'colo_tent', island: 'colossus', name: 'Lark’s Tour Tent', w: 1200, h: 540, ground: 'carpet', floorZ: [-260, 140],
  grounds: [[0, 1200, 460]],
  exits: { left: { to: 'colo_harbor', spawn: { x: 1960, y: 460 } } },
  actors: [
    { name: 'Itinerary Board', x: 300, y: 460, w: 140, h: 200, read: { title: 'Lark’s Legendary Tours: This Week', style: 'poster', text: 'MON: Sunset Olive Walk (cancelled, no guests)\nTUE: Temple Steps Stroll (cancelled, no guests)\nWED: *MOONLIGHT TOUR, Valley of the Sleepers, 2 a.m.* (staff only!!)\nTHU: “Hero arrives.” Be CHEERFUL.\nFRI: RAMPAGE TOUR. Issue refunds for any unflattened buildings.\n*Check the sea bells!* Town bells must pull harder at all four crossings. Hide those blasted owl weights.' }, draw(c) { rr(c, -60, -190, 120, 120, 4); fs(c, '#e9d6a8'); } },
    { name: 'Harpoon Rack', x: 560, y: 460, w: 120, h: 200, read: { title: 'An empty rack', style: 'paper', text: 'A rack shaped for one long pole. A label: “SPARE TOUR FLAG.”\nPinned beside it, a drawing of a flag pole whose tip unscrews into a brass harpoon head with a glass belly.\nScribbled underneath: “Barb stays IN. Line pulls the stone OUT. Tock, you’re a genius. — T.”' }, draw(c) { rr(c, -10, -180, 20, 180, 4); fs(c, '#8a6a4a'); } },
    { name: 'Postcard Pile', x: 800, y: 460, w: 100, h: 90, read: { title: 'A pile of unsent postcards', style: 'letter', text: 'Forty postcards, all crossed out, all saying the same thing:\n“Dear Hero, SUMMER JOB on Colossus Cay! Relaxing! Every legend guaranteed!”\nThe crossed-out names include a pirate, a weather wizard and “anyone tall”. Only one card was actually sent.\nTo you. With a note on the copy: “Picked the most cheerful one. Cheerful heroes don’t ask questions.”' }, draw(c) { rr(c, -40, -70, 80, 30, 4); fs(c, '#fff3d6'); } },
    { name: 'Basket of Honey Cakes', x: 990, y: 460, w: 90, h: 70, cond: () => !has('colo_cakes') && !F('colo_cakes'), talk() { say([[null, 'A basket with Granny Calla’s name stitched on it. Six cakes are missing. The crumbs lead to Tavia’s pillow.'], ['me', 'I’ll take these back to Granny.'], () => give('colo_cakes')]); }, draw(c) { rr(c, -35, -40, 70, 40, 10); fs(c, '#c98a3a'); } },
    { name: 'Cracked Flagstone', x: 640, y: 460, w: 120, h: 40, hint: 'A cracked flagstone', cond: () => !F('colo_tent_floor'), talk() { say([[null, 'One flagstone in the floor is cracked right across, and it sounds hollow when you tap it.'], ['me', hasPower('colo_clap') ? 'A good thunderclap would crack it open.' : 'Something is hidden under there. I’d need a lot of force to crack it.']]); },
      onPower(id) { if (id !== 'colo_clap') return false; setF('colo_tent_floor'); burst(640, 450, ['#d8cdb4', '#8a7258'], 22); sfx('crack'); say([[null, 'CRACK! The flagstone splits, and under it is a hollow with a folded letter.']]); return true; }, draw(c) { rr(c, -60, -10, 120, 10, 2); fs(c, '#a89a80'); } },
  ],
  pickups: [{ key: 'secret_colossus_letter', secret: true, x: 640, y: 420, cond: () => F('colo_tent_floor'), draw(c) { c.save(); c.rotate(-0.1); rr(c, -18, -13, 36, 26, 3); fs(c, '#fff3d6'); c.strokeStyle = '#c9a24a'; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, 7, 0, TAU); c.stroke(); c.restore(); }, onGet() { sagaFile('colo_file2'); } }],
  bg(c) { coloInterior2D(c, '#e8a088'); },
  onEnter() { setF('colo_tent_seen'); setMusic('colossus_myst'); },
  key3d() { return [F('colo_tent_floor'), has('colo_cakes') || F('colo_cakes')].join(); },
  set3d(K) {
    K.sky(['#7a3a2a', '#e8a070']);
    // striped canvas walls glowing with daylight
    K.picture({ x: 600, y: 230, z: -270, w: 1400, h: 560, key: 'colo-tentwall', glow: 0.35, draw(c, w, h) { for (let i = 0; i < 20; i++) { c.fillStyle = i % 2 ? '#fff3d6' : '#e8524a'; c.fillRect(i * w / 20, 0, w / 20 + 1, h); } c.fillStyle = 'rgba(0,0,0,.12)'; for (let i = 0; i < 20; i++) c.fillRect(i * w / 20, 0, 2, h); } });
    for (const k of [-1, 1]) { const m = K.picture({ x: 600 + k * 640, y: 260, z: -110, w: 340, h: 520, key: 'colo-tentwall', glow: 0.3, draw() { } }); m.rotation.y = -k * 1.2; }
    K.cyl({ x: 690, y: 460, z: -236, r: 8, h: 480, col: '#8a6a4a' });   // the tent pole: clear of the harpoon rack it used to cover
    K.box({ x: 600, y: 462, w: 900, h: 2, d: 220, z: -50, col: '#2f72bd', tex: 'carpet', tile: 220, cast: false });
    // itinerary board, harpoon rack, postcards, cot, map, tour crates
    K.box({ x: 300, y: 300, w: 150, h: 130, d: 8, z: -60, col: '#c9a26a', tex: 'planks', tile: 40 });
    K.picture({ x: 300, y: 235, z: -55, w: 130, h: 110, key: 'colo-itin', draw(c, w, h) { c.fillStyle = '#fff3d6'; c.fillRect(0, 0, w, h); for (let i = 0; i < 5; i++) { c.fillStyle = i === 2 ? '#e8524a' : '#8a7a6a'; c.fillRect(10, 12 + i * 19, w - 20 - (i % 2) * 20, 6); } } });
    for (const k of [-1, 1]) K.cyl({ x: 300 + k * 60, y: 460, z: -60, r: 4, h: 170, col: '#8a6a4a' });
    K.box({ x: 560, y: 460, w: 100, h: 14, d: 30, z: -200, col: '#6a4a30' }); K.box({ x: 560, y: 300, w: 100, h: 10, d: 30, z: -200, col: '#6a4a30' }); for (const k of [-1, 1]) K.box({ x: 560 + k * 46, y: 460, w: 8, h: 170, d: 8, z: -200, col: '#6a4a30' });
    K.picture({ x: 560, y: 380, z: -184, w: 80, h: 60, key: 'colo-harpoon', draw(c, w, h) { c.fillStyle = '#efe2c0'; c.fillRect(0, 0, w, h); c.strokeStyle = '#3a3048'; c.lineWidth = 2; c.beginPath(); c.moveTo(8, h - 10); c.lineTo(w - 20, 14); c.stroke(); c.fillStyle = '#c9a24a'; c.beginPath(); c.moveTo(w - 24, 10); c.lineTo(w - 6, 6); c.lineTo(w - 14, 22); c.closePath(); c.fill(); c.fillStyle = '#9fe8ff'; c.beginPath(); c.arc(w - 26, 18, 6, 0, TAU); c.fill(); } });
    K.box({ x: 800, y: 460, w: 100, h: 40, d: 60, z: -40, col: '#8a6a4a', tex: 'planks' }); for (let i = 0; i < 6; i++) K.box({ x: 780 + i * 8, y: 420 - i * 2, w: 40, h: 2, d: 28, z: -40, col: '#fff3d6', ry: i * 0.3 });
    K.box({ x: 1060, y: 460, w: 200, h: 40, d: 90, z: -160, col: '#7a4a2a', r: 6 }); K.box({ x: 1060, y: 420, w: 190, h: 14, d: 80, z: -160, col: '#62c6c9', tex: 'fabric', tile: 30, r: 6 });
    for (const [cx, cz, s] of [[150, -160, 70], [210, -200, 56], [175, -150, 44]]) { K.crate({ x: cx, y: 460 - (s === 44 ? 70 : 0), z: cz, w: s }); }
    colo3Emblem(K, 150, 425, -124, 34); colo3Emblem(K, 210, 430, -171, 28);
    if (!has('colo_cakes') && !F('colo_cakes')) { K.cyl({ x: 990, y: 460, z: -56, r: 34, rt: 40, h: 34, col: '#c98a3a', tex: 'planks', tile: 20 }); for (let i = 0; i < 5; i++) K.cyl({ x: 970 + i * 10, y: 428, z: -56 + (i % 2) * 10, r: 10, h: 8, col: '#e8b04a' }); }
    // the cracked flagstone
    if (!F('colo_tent_floor')) { K.box({ x: 640, y: 466, w: 110, h: 8, d: 70, z: 20, col: '#b8aa8a', tex: 'stone', tile: 40 }); K.box({ x: 640, y: 461, w: 120, h: 2, d: 4, z: 20, col: '#3a2a1a', ry: 0.5, cast: false }); }
    else K.box({ x: 640, y: 470, w: 110, h: 8, d: 70, z: 20, col: '#1a1410' });
    K.light({ x: 600, y: 200, z: 80, col: '#ffcf9a', int: 1.2, dist: 900 });
    K.motes({ x1: 100, x2: 1100, y1: 120, y2: 440, z1: -200, z2: 80, n: 40, size: 6, col: '#ffe0b0', kind: 'float', opacity: 0.5 });
  },
  env3d: { fog: ['#e8a070', 1600, 6000], sun: ['#ffd8a8', 1.0, [-0.3, 0.8, 0.6]], hemi: ['#ffd8c0', '#8a4a3a', 1.0] },
};
ITEMS.colo_cakes = { name: 'Honey Cakes', desc: 'Granny Calla’s missing honey cakes, found in a tour tent. Minus six.', icon(c) { coloIconBase(c); for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(20 + i * 12, 40 - (i % 2) * 8, 12, 7, 0, 0, TAU); fs(c, '#e8b04a'); } c.fillStyle = '#fff6c0'; circ(c, 30, 30, 3); c.fill(); } };

// ============================================================
// 5. OWL GROVE — Threeface, the riddle guardian (Trial of Riddles)
// ============================================================
const COLO_OWL_FACES = ['Dawn', 'Noon', 'Dusk'];
function coloOwlAnswer(ok, next) {
  if (ok) { sfx('solve'); sparkle(1650, 280, '#ffe7a0', 16); setF('colo_owl_n', getF('colo_owl_n', 0) + 1); COLO.owlSpin = T; if (next) next(); }
  else { sfx('wrong'); setF('colo_owl_miss'); shake(3, 0.2); }
}
function coloOwlFinish() {
  cutscene([
    { do: () => { COLO.owlSpin = T; sfx('magic'); } }, { wait: 1.2 },
    { say: [['Threeface', 'HOO. HOO. HOO. Three faces, three answers, one clever visitor.', { mood: 'happy' }],
      ['Threeface', 'Take a feather from my stone wing. It will not fly. Neither do I. We get along.'],
      () => { give('colo_feather'); setF('colo_t_owl'); if (!F('colo_owl_miss')) badge('colo_owl'); if (has('colo_gear')) take('colo_gear'); },
      [null, coloTrialsDone() === 3 ? 'All three tokens! Back to the Oracle.' : `Trial of Riddles passed! (${coloTrialsDone()} of 3)`]] },
  ]);
}
function coloOwlTalk() {
  if (!F('colo_trials_open')) { say([[null, 'A huge stone owl with three faces, one on each side of its head. All three are fast asleep. One of them is snoring.'], ['Threeface', 'Hoo… zzz… come back with the Oracle’s tablet… zzz…']]); return; }
  if (coloDone() && !F('colo_b_riddles')) { coloOwlMidnight(); return; }
  if (F('colo_t_owl')) { say([['Threeface', ['Hoo. You again. My faces agree you are clever. That never happens.', 'My Dusk face wants a nap. My Dawn face wants breakfast. My Noon face wants QUIET.'][Math.floor(T) % 2]]]); return; }
  const n = getF('colo_owl_n', 0);
  if (n === 0) say([['Threeface', 'HOO! I am Threeface. Answer my three faces and earn my feather. This is my DAWN face. I am very cheerful.', { mood: 'happy' }],
    ['Threeface', 'Riddle of Dawn: When the Olive Mother rows away to the Star Shore, what comes to the Cay?'],
    { choices: [
      ['Summer', [() => coloOwlAnswer(false), ['Threeface', 'HOO-NO. When she rows HOME, spring follows. Read the fountain in the village.', { mood: 'sad' }]]],
      ['Winter', [() => coloOwlAnswer(true), ['Threeface', 'HOO-YES! The trees rest, the Cay grows cold. Now… turning to my NOON face.', { mood: 'happy' }]]],
      ['A really big sandwich', [() => coloOwlAnswer(false), ['Threeface', 'Have you been talking to the Oracle?', { mood: 'angry' }]]],
      ['Tourists', [() => coloOwlAnswer(false), ['Threeface', 'Hoo. Tourists come in summer. And at 2 a.m., apparently.']]],
    ] }]);
  else if (n === 1) say([['Threeface', 'NOON face. I do not do cheerful.', { mood: 'angry' }], ['Threeface', 'Riddle of Noon: SHOW me a thing with teeth that never bites. Use it on me. Do not describe it. SHOW.'], ['me', has('colo_gear') ? 'Teeth that never bite… I think I have just the thing.' : 'Teeth that never bite. Thea said her olive press is full of things with teeth…']]);
  else if (n === 2) say([['Threeface', 'Dusk face… yawn… nearly bedtime.', { mood: 'sad' }],
    ['Threeface', 'Riddle of Dusk: Lightning flashed over the sea. I counted six… slow… counts… before the thunder rumbled. How far away was the storm?'],
    { choices: [
      ['6 kilometres', [() => coloOwlAnswer(false), ['Threeface', 'Hoo-no. Thunder is slower than that. Ask any fisher about counting.']]],
      ['2 kilometres', [() => coloOwlAnswer(true, coloOwlFinish), ['Threeface', 'Hoo… yes. Three counts for every kilometre. Light arrives at once, but sound plods along.', { mood: 'happy' }]]],
      ['18 kilometres', [() => coloOwlAnswer(false), ['Threeface', 'Hoo. You multiplied. You should have divided. Zzz.']]],
      ['It was right on top of us', [() => coloOwlAnswer(false), ['Threeface', 'Then I would not have had time to count, would I? Hoo.']]],
    ] }]);
}
function coloOwlUse(id) {
  if (!F('colo_trials_open') || F('colo_t_owl')) return false;
  const n = getF('colo_owl_n', 0);
  if (n !== 1) { say([['Threeface', 'Hoo. Not that riddle. Talk to me first.']]); return true; }
  if (id === 'colo_gear') { coloOwlAnswer(true); say([['Threeface', 'A GEAR. Teeth, and it has never bitten anyone in its life. HOO-YES.', { mood: 'happy' }], ['Threeface', 'Keep it a moment longer. Now my DUSK face… talk to me again.']]); return true; }
  const no = { colo_knife: 'That BITES. Well, it cuts. Same thing to an owl.', colo_card: 'A giant on a card. Giants have teeth, I suppose, but they’re painted. Hoo-no.', colo_stub: 'A ticket. No teeth. Torn, though. Hoo.', colo_starmap: 'Stars have no teeth. Hoo.' };
  coloOwlAnswer(false); say([['Threeface', no[id] || 'Hoo-no. No teeth at all. Try again.', { mood: 'angry' }]]); return true;
}
function coloOwlMidnight() {
  const step = getF('colo_mid', 0);
  const R = [
    ['I am a picture made of dots, but no one ever drew me. Sailors read me, shepherds count me. What am I?', ['A constellation', 'A ladybird', 'A dotted line'], 0, 'Hoo! Pell’s flock. A story map in the sky.'],
    ['Push down on one end of me and I lift a giant at the other. I need a pivot, not muscles. What am I?', ['A pulley', 'A lever', 'A trampoline'], 1, 'Hoo! A lever, like your oar and rock.'],
    ['Why do you see the lightning before you hear the thunder?', ['Light travels faster than sound', 'Thunder is shy', 'Kelavo drums slowly'], 0, 'HOO! Light is about a million times faster. The sound just walks.'],
  ];
  const [q, opts, ok, yes] = R[step];
  const right = [['Threeface', yes, { mood: 'happy' }], () => {
    setF('colo_mid', step + 1);
    if (step + 1 >= 3) { setF('colo_mid', 0); setF('colo_b_riddles'); addCoins(40, P.x, P.y - 80); badge('colo_owl'); say([['Threeface', 'All three! You may tell people you out-riddled an owl at midnight. Nobody will believe you.']]); }
    else say([['Threeface', 'Talk to me again for the next one.']]);
  }];
  // a wrong guess costs the run: back to the first riddle (so the badge for a clean set of three can always still be earned)
  const wrong = [() => { sfx('wrong'); shake(3, 0.2); setF('colo_mid', 0); }, ['Threeface', step ? 'Hoo-no. My Midnight face starts again from the first riddle. Talk to me when you are ready.' : 'Hoo-no. Think again, and talk to me when you are ready.', { mood: 'angry' }]];
  say([
    ...(step === 0 ? [['Threeface', 'Hoo… it is late. My MIDNIGHT face only comes out for heroes.', { mood: 'smug' }], ['Threeface', 'Three hard riddles in a row. One wrong guess and we start again. Ready?']] : []),
    ['Threeface', q], { choices: opts.map((o, i) => [o, i === ok ? right : wrong]) }]);
}
SCENES.colo_grove = {
  id: 'colo_grove', island: 'colossus', name: 'Owl Grove', w: 2200, h: 540, ground: 'grass',
  grounds: [[0, 2200, 460]],
  // (the plank on the barrels is only 120 over the grass: built behind the walking line, so it never slices a head)
  plats: [{ x: 470, y: 340, w: 110, s: 'wood', model3d(K, p) { K.box({ x: p.w / 2, y: 10, w: p.w, h: 10, d: 46, z: -27, col: '#8a6a4a', tex: 'planks', tile: 60, r: 2 }); } }, { x: 600, y: 240, w: 280, s: 'stone' }, { x: 1060, y: 320, w: 120, s: 'branch' }, { x: 1200, y: 210, w: 120, s: 'branch' }],
  exits: { left: { to: 'colo_terraces', spawn: { x: 1700, y: 1000 } } },
  actors: [
    { name: 'Threeface', x: 1660, y: 460, w: 180, h: 300, hint: 'Threeface, the riddle owl', voice: 0.6, talk: coloOwlTalk, use: coloOwlUse, bubbleY: 150,
      draw(c) { circ(c, 0, -150, 70); fs(c, '#cfc4a8'); },
      // the owl and its plinth are 136 deep: built behind the walking line, or whoever walks up to it vanishes inside the stone
      model3d: (K, a) => { let upd; K.into(K.group({ x: 0, y: 0, z: -140 }), () => { upd = colo3Owl(K, a); }); return upd; } },
    { name: 'Olive Press', x: 300, y: 460, w: 160, h: 150, read: { title: 'Thea’s Olive Press', style: 'sign', text: 'A long wooden beam is the LEVER: hang stones on the far end and it squeezes the olive mash with the force of ten donkeys.\nThe crank turns GEARS, and the gears wind a rope over a PULLEY to lift the beam again.\nSimple machines: a little push, a long way, a lot of squeeze.\n— T. Pressly. Do NOT sit on the beam.' }, draw(c) { rr(c, -80, -140, 160, 140, 6); fs(c, '#a88e62'); } },
    { name: 'Season Frieze', x: 1000, y: 460, w: 140, h: 160, read: () => coloFountainNote(), draw(c) { rr(c, -60, -150, 120, 90, 4); fs(c, '#e6dcc4'); } },
  ],
  pickups: [
    { key: 'colo_gear_p', item: 'colo_gear', x: 790, y: 200, cond: () => F('colo_trials_open') && !F('colo_t_owl') },
    coloSecret('nest', 30, 1260, 140),
    ...coloCoins('colo_gc', [[520, 300], [700, 200], [1120, 280], [1900, 420], [2100, 420]]),
  ],
  bg(c) { coloBg2D(c, this, { sea: false }); },
  onEnter() { setMusic('colossus_myst'); },
  set3d(K) {
    colo3Sky(K, this, { sunX: 900, seaY: 560, islands: false });
    colo3Hills(K, this, { seed: 6, c1: '#bfae78', c2: '#a8a060' });
    // the press-house: stone walls, tiled roof (its ridge is the stone ledge), the press beam
    K.box({ x: 740, y: 460, w: 300, h: 220, d: 200, z: -200, col: CC.stone, tex: 'stone', tile: 60 });
    K.box({ x: 740, y: 240, w: 320, h: 20, d: 220, z: -170, col: CC.tile, tex: 'shingle', tile: 40 });
    K.box({ x: 740, y: 460, w: 70, h: 120, d: 8, z: -98, col: '#2f72bd', tex: 'planks', tile: 30 });
    K.barrel({ x: 525, y: 460, z: -40, s: 1.1 }); K.barrel({ x: 520, y: 402, z: -40 });
    const beam = K.box({ x: 300, y: 330, w: 340, h: 22, d: 30, z: -60, col: '#7a5a3a', tex: 'planks', tile: 60 }); beam.rotation.z = -0.08;
    K.box({ x: 170, y: 460, w: 26, h: 150, d: 26, z: -60, col: '#6a4a30', tex: 'planks' });
    K.cyl({ x: 330, y: 460, z: -60, r: 50, h: 60, col: CC.stone, tex: 'stone', tile: 40 });
    for (let i = 0; i < 3; i++) K.box({ x: 450, y: 460 - i * 34, w: 44, h: 34, d: 44, z: -60, col: CC.rockDk, r: 6 });
    K.rope({ pts: [[450, 360, -60], [452, 330, -60]] });
    { const gg = K.group({ x: 230, y: 380, z: -36, dynamic: true }); K.cyl({ parent: gg, x: 0, y: 0, r: 30, h: 10, ...coloB(), rx: Math.PI / 2 }).position.set(0, 0, 0); for (let i = 0; i < 10; i++) K.box({ parent: gg, x: Math.cos(i * 0.628) * 32, y: 4 - Math.sin(i * 0.628) * 32, w: 9, h: 9, d: 10, ...coloB(), rz: i * 0.628 }); this._gear = gg; }
    // olive trees everywhere, two climbable branches (they grow from one tall bare trunk between them)
    K.cyl({ x: 1190, y: 460, z: -52, r: 17, rt: 9, h: 300, col: '#857058', tex: 'bark', tile: 60 });
    for (const [dx, dy, r] of [[-18, 150, 34], [22, 140, 30], [0, 118, 28]]) K.sphere({ x: 1190 + dx, y: dy, z: -58, r, sy: 0.72, col: [CC.olive, CC.oliveLt, '#8ea25e'][r % 3], ico: 1, tex: 'leaves', rough: 0.9 });
    for (const [x, z, s, k] of [[120, -300, 1.2, 1], [980, -260, 1.1, 2], [1160, -120, 1.5, 3], [1380, -380, 1.2, 4], [2000, -280, 1.2, 5], [1900, -520, 1, 6], [560, -520, 1, 7], [1500, -620, 1.1, 8]]) colo3Olive(K, x, 460, z, s, k);
    // Threeface's shrine: steps, a ring of stones, offerings
    colo3Steps(K, 1660, 470, -150, 360, 240, 3, 10);   // behind the walking line (they rose 20 above it, right across it)
    for (let i = 0; i < 7; i++) { const a = Math.PI * (0.15 + i * 0.7 / 6); K.box({ x: 1660 + Math.cos(a) * 280, y: 460, w: 40, h: 90 + (i % 2) * 40, d: 40, z: -120 - Math.sin(a) * 200, ...coloMar({ col: CC.marbleSh }), r: 4 }); }
    for (const [ox, oz] of [[1560, -66], [1760, -62]]) { colo3Amphora(K, ox, 440, oz, 0.6, '#d9874a'); }
    colo3Relief(K, 1000, 366, -120, 150, 75, 'season', (c, w, h) => coloFresco(c, w, h, 'sefira'));
    K.box({ x: 1000, y: 460, w: 30, h: 50, d: 30, z: -128, ...coloMar({ col: CC.marbleSh }) });
    // beehives and buzzing bees
    for (const bx of [1880, 1940, 2000]) K.lathe({ x: bx, y: 460, z: -150, pts: [[0, 0], [22, 0], [24, -22], [20, -40], [8, -50], [0, -52]], col: '#e0b860', rough: 0.9 });
    K.motes({ x1: 1850, x2: 2050, y1: 380, y2: 450, z1: -200, z2: -100, n: 20, size: 5, col: '#ffd25a', kind: 'float' });
    // dappled light shafts through the canopy
    // (soft-edged, and only where a tree stands over them: they used to be hard-edged slabs leaning across open sky)
    for (const [lx, top] of [[150, 250], [1010, 260], [1400, 250]]) colo3Shaft(K, { x: lx, y: (top + 470) / 2, z: -200, w: 120, h: 470 - top, rz: 0.2, a: 0.22 });
    K.motes({ x1: 0, x2: 2200, y1: 120, y2: 450, z1: -300, z2: 100, n: 60, size: 6, col: '#fff3c4', kind: 'float', opacity: 0.6 });
    colo3Flowers(K, 0, 2200, 460, -260, -60, 50, ['#d9488a', '#ffd25a', '#f6f1e6', '#9b7bff', '#e8524a']);
  },
  tick3d(t) { if (this._gear) this._gear.rotation.z = t * 0.4; },
};
// Threeface: a big stone owl whose head turns to show Dawn, Noon and Dusk faces
function colo3Owl(K, a) {
  const stone = { col: '#d6ccb2', rough: 0.85 }, dark = { col: '#a89a80', rough: 0.9 };
  K.box({ x: 0, y: 0, w: 150, h: 90, d: 120, ...coloMar({ col: CC.marbleSh }), r: 8 });
  K.box({ x: 0, y: -84, w: 170, h: 14, d: 136, ...coloMar(), r: 4 });
  K.sphere({ x: 0, y: -170, r: 70, sx: 1, sy: 1.15, sz: 0.85, ...stone, ico: 2 });
  for (const k of [-1, 1]) { const w = K.sphere({ x: k * 58, y: -170, r: 50, sx: 0.4, sy: 1.1, sz: 0.8, ...dark, ico: 1, flat: true }); w.rotation.z = k * 0.15; }
  for (let i = 0; i < 5; i++) K.sphere({ x: -24 + i * 12, y: -140 + (i % 2) * 14, z: 56, r: 9, sy: 0.6, ...dark });
  for (const k of [-1, 1]) for (let i = 0; i < 3; i++) K.cone({ x: k * 18 + i * 8 - 8, y: -96, z: 30, r: 5, h: 14, ...dark, rx: Math.PI });
  const head = K.group({ x: 0, y: -280, z: 0, dynamic: true });
  K.sphere({ parent: head, x: 0, y: 0, r: 62, sy: 0.9, ...stone, ico: 2 });
  for (const k of [-1, 1]) K.cone({ parent: head, x: k * 34, y: -50, r: 14, h: 34, ...dark });
  const faces = [['#ffe27a', 'happy'], ['#ff8a5b', 'angry'], ['#9fb8ff', 'sleepy']];
  const eyeMats = [];
  faces.forEach(([col, mood], i) => {
    const f = K.group({ parent: head, x: 0, y: 0, z: 0 }); f.rotation.y = i * Math.PI * 2 / 3;
    for (const k of [-1, 1]) {
      K.cyl({ parent: f, x: k * 22, y: 0, z: 50, r: 18, h: 6, col: '#f2ecdc', rx: Math.PI / 2 }).position.set(k * 22, 4, 52);
      const e = K.sphere({ parent: f, x: k * 22, y: -4, z: 56, r: mood === 'sleepy' ? 6 : 9, sy: mood === 'sleepy' ? 0.4 : 1, col, glow: 1.6 }); eyeMats.push(e);
      const brow = K.box({ parent: f, x: k * 22, y: -18, w: 30, h: 6, d: 8, z: 56, ...dark }); brow.rotation.z = mood === 'angry' ? k * 0.4 : mood === 'happy' ? -k * 0.2 : 0;
    }
    K.cone({ parent: f, x: 0, y: 12, z: 58, r: 8, h: 22, col: '#e8b04a', rx: Math.PI * 0.6 });
  });
  M3.bake(head);
  K.glow({ x: 0, y: -290, z: 60, r: 90, col: '#ffe7a0', opacity: 0.25, pulse: 2 });
  return (t, dt) => {
    const n = clamp(getF('colo_owl_n', 0), 0, 2), target = -n * Math.PI * 2 / 3 + (COLO.owlSpin && T - COLO.owlSpin < 1.2 ? Math.sin((T - COLO.owlSpin) * 10) * 0.3 : 0);
    head.rotation.y += (target - head.rotation.y) * Math.min(1, dt * 3);
    head.position.y = 280 + Math.sin(t * 1.4) * 3;
  };
}

// ============================================================
// 6. VALLEY OF THE SLEEPERS — the frieze and the empty cradle
// ============================================================
function coloFriezeSolved() {
  cutscene([
    { say: [[null, 'The last tile clicks into place. The whole frieze glows for a moment, as if the stone remembers.'],
      ['me', '“If ever its heart is torn away, the Warden will wake, and walk, and never rest until its heart is home.”'],
      ['me', 'The Warden isn’t angry. Someone took his heart-stone!']] },
    { do: () => { COLO.taviaPop = true; const a = coloActor('colo_sleepers', 'Tavia Lark'); a.x = P.x + 420; a.walkTo = P.x + 140; a.walkSpeed = 260; } }, { wait: 1.2 },
    { say: [['Tavia Lark', 'Ooh, legend-tastic frieze! What does it… “heart torn away”. Huh! Who would do a thing like THAT?', { mood: 'wow' }],
      ['Tavia Lark', 'Probably pirates. Or a raccoon. A big raccoon. With a boat.'],
      ['me', 'You were really quick to get here.'],
      ['Tavia Lark', 'Tour guides are always quick! Listen, I have a PLAN. The lighthouse on the cliffs has a giant bronze bell. Ring it, and the Warden comes to look.'],
      ['Tavia Lark', 'Then we… talk to him. Calmly. With a net. Meet me at the cliffs! Look through the old telescope first so we know where he is.'],
      () => { setF('colo_frieze'); COLO.taviaPop = false; }] },
    { walk: 'Tavia Lark', to: 2900, speed: 320, nowait: true },
  ]);
}
SCENES.colo_sleepers = {
  id: 'colo_sleepers', island: 'colossus', name: 'Valley of the Sleepers', w: 2800, h: 540, ground: 'grass',
  grounds: [[0, 2800, 460]],
  // (the brow and nose of the toppled head ARE the ledges: their tops lie exactly on the walking line, and they sit behind it)
  plats: [{ x: 2100, y: 340, w: 140, s: 'stone', model3d(K, p) { K.box({ x: p.w / 2, y: 30, w: p.w + 20, h: 30, d: 100, z: -55, col: '#bfb498', r: 10 }); } }, { x: 2280, y: 230, w: 150, s: 'stone', model3d(K, p) { K.box({ x: p.w / 2, y: 30, w: p.w + 20, h: 30, d: 104, z: -58, col: '#bfb498', r: 10 }); } }],
  exits: { left: { to: 'colo_village', spawn: { x: 2480, y: 460 } }, right: { to: 'colo_cliffs', spawn: { x: 120, y: 460 }, cond: () => F('colo_frieze') || F('colo_twist'), msg: 'You should figure out what happened here first. Try the frieze.' } },
  actors: [
    { name: 'Warden’s Frieze', x: 820, y: 460, w: 260, h: 200, hint: 'The Warden’s Frieze (four tiles have fallen)', puzzle: () => coloFriezePuzzle(), draw(c) { rr(c, -120, -190, 240, 140, 6); fs(c, '#e6dcc4'); } },
    { name: 'Empty Cradle', x: 1480, y: 460, w: 300, h: 160, hint: 'The Warden’s empty cradle', talk() { say([[null, 'A giant-shaped hollow is carved into the hillside: the Warden’s bed for three hundred years. The stone is still warm.'], [null, 'In the dip where his chest lay there are fresh scratches, and a thin groove runs off down the slope, as if a rope had been dragged away in a hurry.'], ['me', F('colo_frieze') ? 'A rope… and something pulled out of his chest.' : 'Somebody was here. Recently.']]); }, draw(c) { ell(c, 0, -40, 140, 40); fs(c, '#a89a80'); } },
    { name: 'Tavia Lark', x: 3000, y: 460, look: COLO_LOOK.tavia, voice: 1.2, cond: () => !!COLO.taviaPop, talk() { } },
    { name: 'Sleeper Sign', x: 260, y: 460, w: 80, h: 120, read: { title: 'Valley of the Sleepers', style: 'sign', text: 'Here sleep the Stone Colossi: the Marble Maid, the Basalt Brothers and Old Granite Knees, guardians made by the Hammerfolk long ago.\nTheir captain, the Bronze Warden Tamberon, sleeps in the great cradle.\nPlease whisper. (They don’t wake up. It’s just polite.)' }, draw(c) { rr(c, -30, -110, 60, 40, 4); fs(c, '#e9d6a8'); } },
  ],
  pickups: [
    { key: 'colo_stub_p', item: 'colo_stub', x: 1640, y: 430, cond: () => F('colo_oracle_awake') },
    coloSecret('nose', 30, 2360, 160),
    coloSecret('heartplate', 40, 1480, 330, { cond: () => coloDone(), hidden: true }),   // missed it on the climb? It is here, beside the sleeping Warden's heart
    ...coloCoins('colo_sc', [[2160, 300], [2340, 190], [600, 420], [1200, 420], [2650, 420]]),
  ],
  bg(c) { coloBg2D(c, this, { sea: false, hill: '#a8a070' }); },
  onEnter() { setMusic(coloDone() ? 'colossus_end' : 'colossus_myst'); },
  onPower(id) { if (id === 'colo_clap' && coloDone() && Math.abs(P.x - 1480) < 500) { COLO.wave = T; badge('colo_friend'); say([[null, 'The sleeping Warden stirs, opens one glowing eye… and waves a huge bronze hand at you. Then he goes back to sleep.']]); return true; } return false; },
  key3d() { return [coloDone()].join(); },
  set3d(K) {
    colo3Sky(K, this, { sunX: 300, seaY: 580, islands: false, cloudY: 60 });
    colo3Hills(K, this, { seed: 11, c1: '#c2ae74', c2: '#b0a062', h1: 220, h2: 110 });
    // the sleeping stone colossi lying in the hills
    colo3Sleeper(K, 300, 470, -1500, 0.9, '#e4dccb');
    colo3Sleeper(K, 2500, 470, -1700, 1.0, '#7a7068', -1);
    colo3Sleeper(K, 1200, 420, -2600, 1.2, '#cfc0a0');
    // the toppled head of a sleeper you can climb (stone ledges = its brow and nose)
    K.sphere({ x: 2280, y: 380, z: -134, r: 150, sx: 1.1, sy: 1, sz: 0.8, col: '#cfc4a8', ico: 1, flat: true, rough: 0.9 });
    for (const k of [-1, 1]) K.sphere({ x: 2280 + k * 50, y: 312, z: -22, r: 16, sy: 0.4, col: '#8a8070' });
    // the Warden's cradle: a giant hollow in the hill
    K.extrude({ pts: [[1100, 470], [1860, 470], [1820, 330], [1700, 290], [1500, 270], [1260, 300], [1140, 360]], d: 260, z: -480, col: '#bfb090', tex: 'stone', tile: 120 });
    K.extrude({ pts: [[1180, 470], [1800, 470], [1760, 380], [1640, 345], [1500, 335], [1300, 350], [1210, 400]], d: 30, z: -340, col: '#6a5a48', rough: 1 });
    if (coloDone()) { const Wd = colo3Colossus(K, { x: 1480, y: 470, z: -420, s: 0.62 }); Wd.setHeart(true); Wd.eyeCol('#ffe9a8', 1.4); Wd.body.position.y = 470 - 150; Wd.legL.rotation.x = Wd.legR.rotation.x = -1.4; Wd.head.rotation.x = 0.35; if (Wd.barb) Wd.barb.visible = false; this._wd = Wd; }
    else this._wd = null;
    // giant footprints leading off toward the cliffs
    for (let i = 0; i < 6; i++) K.box({ x: 1900 + i * 160, y: 461, w: 90, h: 2, d: 50, z: -120 + (i % 2) * 70, col: '#7a6a48', cast: false, r: 2 });
    // the drag groove from the cradle
    K.box({ x: 1700, y: 461, w: 420, h: 2, d: 4, z: -40, col: '#4a3a28', ry: 0.05, cast: false });
    // the frieze wall
    K.box({ x: 820, y: 460, w: 330, h: 240, d: 40, z: -130, ...coloMar({ col: CC.marbleSh }) });
    K.box({ x: 820, y: 220, w: 360, h: 26, d: 56, z: -122, ...coloMar() });
    const solved = F('colo_frieze');
    for (let i = 0; i < 4; i++) { const k = COLO_FRIEZE[i]; colo3Relief(K, 700 + i * 80, 330, -106, 72, 100, 'fz' + (solved ? i : 'x' + i), (c, w, h) => solved ? coloFriezeTile(c, w, h, k, true) : coloFriezeTile(c, w, h, null), { glow: solved ? 0.25 : 0 }); }
    if (!solved) for (let i = 0; i < 4; i++) K.box({ x: 640 + i * 110, y: 460, w: 60, h: 14, d: 80, z: -84 + (i % 2) * 20, ...coloMar({ col: CC.marbleDk }), ry: i * 0.4 });
    // ancient columns, cypress, olive scrub
    for (const [cx, h, br] of [[150, 300, false], [450, 180, true], [1980, 240, true], [2650, 300, false]]) colo3Column(K, cx, 460, -260, h, { r: 24, broken: br });
    for (let i = 0; i < 6; i++) colo3Cypress(K, 100 + i * 480, 460, -560, 200 + M3.hsh(i) * 60);
    colo3Olive(K, 1020, 460, -380, 1, 3); colo3Olive(K, 2000, 460, -420, 1.1, 6);
    colo3Rocks(K, 0, 2800, 460, -400, -100, 14);
    colo3Post(K, 260, 460, 'The Sleepers', { z: -10 });
    colo3Flowers(K, 0, 2800, 460, -260, -60, 40, ['#ffd25a', '#f6f1e6', '#d9488a']);
    K.motes({ x1: 0, x2: 2800, y1: 150, y2: 450, z1: -300, z2: 100, n: 50, size: 6, col: '#fff3c4', kind: 'float', opacity: 0.55 });
    if (!coloDone()) this._w = colo3BgWarden(K, this, { x: 2400, x1: 1900, x2: 3400, z: -3000, s: 0.85, y: 600 });
  },
  tick3d(t) { const Wd = this._wd; if (Wd) { Wd.body.position.y = 320 + Math.sin(t * 0.8) * 4; const k = COLO.wave && T - COLO.wave < 3 ? Math.sin((T - COLO.wave) * 6) : 0; Wd.armR.rotation.z = COLO.wave && T - COLO.wave < 3 ? -1.6 + k * 0.3 : 0; Wd.head.rotation.x = COLO.wave && T - COLO.wave < 3 ? 0 : 0.35; } },
};

// ============================================================
// 7. LIGHTHOUSE CLIFFS — the telescope, the bell and the TWIST
// ============================================================
function coloBellRing() {
  if (F('colo_twist')) { sfx('bong'); say([[null, 'BONNNG. Far along the coast, the Warden pauses, then keeps swatting at his own shoulders.']]); return; }
  if (!F('colo_frieze')) { sfx('bong'); say([[null, 'BONNNG! The great bell rolls across the sea. Nothing happens. You should learn more first.']]); return; }
  if (!F('colo_scope')) { say([['Tavia Lark', 'Not yet! Look through the telescope first, so we know where he is. Safety first! Safety… mostly first.']]); return; }
  coloTwist();
}
function coloTwist() {
  COLO.tw = { t0: T, rise: 0, reach: 0, burst: 0, zip: 0, leave: 0 };
  setMusic('colossus_tense');
  cutscene([
    { me: 1480 }, { walk: 'Tavia Lark', to: 1700, speed: 220 }, { face: 'me', dir: 1 },
    { do: () => { sfx('bong'); shake(5, 0.5); } }, { wait: 0.9 }, { do: () => { sfx('bong'); shake(5, 0.5); } }, { wait: 0.9 }, { do: () => { sfx('bong'); shake(5, 0.5); } },
    { say: [['Tavia Lark', 'Here he comes! Okay, assistant: when he leans over the cliff, we throw the net and… ask nicely. Very nicely. From a distance.']] },
    { do: () => { COLO.tw.rise = T; sfx('splash'); }, cam: 1900, t: 2.4 },
    { do: () => shake(10, 0.8) },
    { say: [[null, 'The Warden rises out of the sea below the cliffs, streaming water, eyes blazing. His enormous hand reaches over the edge…']] },
    { do: () => { COLO.tw.reach = T; }, cam: 1350, t: 1.6 },
    { say: [[null, '…right past you. Straight for Tavia.']] },
    { do: () => { COLO.tw.burst = T; sfx('pop'); burst(1700, 380, ['#ffd25a', '#fff6c0', '#c9a24a'], 30, 300); flash('#ffe8a0', 0.6); } }, { wait: 0.7 },
    { say: [[null, 'Tavia’s backpack bursts open. Out tumbles a brass snow globe, three honey cakes… and a glowing, sun-gold stone.'],
      ['me', 'The heart-stone! YOU took it!', { mood: 'wow' }],
      ['Tavia Lark', '…Okay. So. Funny story.', { mood: 'smug' }],
      ['Tavia Lark', 'I didn’t STEAL it. I borrowed it. Forever. With a harpoon. At 2 a.m. …That sounds worse out loud.'],
      ['me', 'The Warden was never attacking the village. He was chasing YOU. He just wants his heart back!'],
      ['Tavia Lark', 'And everyone knows the safest place to hide from a giant is…']] },
    { do: () => { COLO.tw.zip = T; sfx('whoosh'); const a = coloActor('colo_cliffs', 'Tavia Lark'); a.hideZip = true; } }, { wait: 1.4 },
    { say: [['Tavia Lark', '…ON the giant! Toodles, assistant! Thanks for ringing my dinner bell!', { mood: 'happy' }],
      [null, 'Her tour flag was a harpoon gun all along. She zips up its line onto the Warden’s shoulder, and he can’t reach her there, however hard he swats.']] },
    { do: () => { COLO.tw.leave = T; snapPhoto('Tour guide? More like TOUR-DE-FRAUD!', 'colo_p_twist'); } }, { wait: 2.2 }, { cam: null, t: 0.3 },
    { say: [['me', 'He was protecting the island all along. And she used me to get close to him.'],
      ['me', 'I have to tell the Oracle. Somebody has to climb a moving giant, and I have a bad feeling it’s me.']] },
    () => { setF('colo_twist'); setMusic('colossus'); },
  ]);
}
SCENES.colo_cliffs = {
  id: 'colo_cliffs', island: 'colossus', name: 'Lighthouse Cliffs', w: 2400, h: 540, ground: 'rockcliff',
  grounds: [[0, 2060, 460]],
  walls: [{ x1: 2050, x2: 2070, top: 420 }],
  plats: [{ x: 1430, y: 350, w: 110, s: 'stone' }, { x: 1560, y: 250, w: 110, s: 'stone' }, { x: 1440, y: 150, w: 120, s: 'stone' }].map((p) => ({ ...p, model3d: (K, q) => coloStonePlat(K, q, { col: CC.white, under: '#d9d2c2' }) })),
  exits: { left: { to: 'colo_sleepers', spawn: { x: 2680, y: 460 } } },
  actors: [
    { name: 'Telescope', x: 1250, y: 460, w: 90, h: 140, hint: 'Look through the telescope', puzzle: () => coloScopePuzzle(), draw(c) { rr(c, -10, -120, 20, 120, 4); fs(c, '#b5803e'); } },
    { name: 'Great Bell', x: 1820, y: 460, w: 150, h: 230, hint: 'Ring the great bell', talk: coloBellRing, draw(c) { c.beginPath(); c.moveTo(-50, -60); c.quadraticCurveTo(-50, -170, 0, -170); c.quadraticCurveTo(50, -170, 50, -60); fs(c, '#b5803e'); } },
    { name: 'Tavia Lark', x: 1120, y: 460, look: COLO_LOOK.tavia, voice: 1.2, cond: () => F('colo_frieze') && !F('colo_twist'), hideWhen() { return !!this.hideZip; },
      talk() { say([['Tavia Lark', F('colo_scope') ? 'Ready? Ring the bell! He’ll come right to us. To ME, probably. He loves me.' : 'Have a peek through the telescope! Find the giant. Then ring the bell. Easy-peasy, legend-squeezy.', { mood: 'happy' }]]); } },
    { name: 'Rope to the Sea Cave', x: 1990, y: 460, w: 80, h: 150, hint: 'Climb down to the sea cave', door: 'colo_seacave', spawn: { x: 160, y: 460 }, cond: () => F('colo_twist'), lock: () => (!F('colo_trials_open') ? 'A frayed old rope hangs over the edge, down to a sea cave. Something big splashes down there. Better talk to the Oracle first.' : null), draw(c) { c.strokeStyle = '#c9a46a'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, -120); c.lineTo(0, 0); c.stroke(); } },
    { name: 'Lighthouse Door', x: 1500, y: 460, w: 80, h: 130, read: { title: 'The old lighthouse', style: 'sign', text: 'KEEPER’S NOTE: Gone fishing. The lamp lights itself (it’s magic. Well, it’s oil. But it FEELS like magic).\nThe telescope is free to use. The stairs outside go all the way to the gallery. Mind the gulls.' }, draw(c) { rr(c, -30, -110, 60, 110, 20); fs(c, '#2f72bd'); } },
  ],
  pickups: [coloSecret('gallery', 30, 1500, 100), ...coloCoins('colo_cc', [[1485, 310], [1615, 210], [400, 420], [900, 420]])],
  bg(c) { coloBg2D(c, this); },
  onEnter() { setMusic('colossus'); },
  key3d() { return [F('colo_twist'), F('colo_frieze')].join(); },
  set3d(K) {
    colo3Sky(K, this, { sunX: 1100, seaY: 1000, seaZ2: 400, cloudY: 30 });
    // open sea far below the cliff edge
    K.water({ x1: 1800, x2: 7000, y: 1000, z1: -4000, z2: 600, col: '#1d7fc0', amp: 6, deep: '#0c3f72' });
    // the cliff face dropping to the sea, with rocks and surf
    K.box({ x: 1020, y: 1100, w: 2100, h: 640, d: 840, z: -280, col: CC.rock, tex: 'stone', tile: 160 });
    K.extrude({ pts: [[2060, 470], [2120, 600], [2080, 760], [2160, 1000], [2000, 1100], [2000, 470]], d: 840, z: -280, col: CC.rockDk, tex: 'stone', tile: 120 });
    colo3Rocks(K, 2150, 2700, 1000, -400, 300, 10, '#8a7258');
    K.motes({ x1: 2100, x2: 2600, y1: 940, y2: 1000, z1: -300, z2: 300, n: 40, size: 14, col: '#ffffff', kind: 'float', opacity: 0.8 });
    // the lighthouse: white tower, blue bands, glowing lamp, an outside stair (stone ledges)
    const lx = 1500;
    K.cyl({ x: lx, y: 460, z: -220, r: 120, rt: 90, h: 420, col: CC.white, tex: 'plain', tile: 140, seg: 24 });
    for (const by of [380, 260, 140]) K.cyl({ x: lx, y: by, z: -220, r: 114 - (460 - by) * 0.07, h: 22, col: CC.blue, seg: 24 });
    K.cyl({ x: lx, y: 40, z: -220, r: 110, h: 14, ...coloBD(), seg: 24 });
    K.cyl({ x: lx, y: 26, z: -220, r: 60, h: 70, col: '#fff2b0', glow: 2.4, opacity: 0.9, seg: 16 });
    K.cone({ x: lx, y: -44, z: -220, r: 72, h: 60, ...coloB({ col: '#a04a3a' }), seg: 16 });
    K.light({ x: lx, y: -10, z: -100, col: '#ffe2a0', int: 1.2, dist: 600 });
    // (the beam fades along its length and towards its edges: it used to be a hard-edged pale slab. The white stair
    // ledges are the platforms' own models now: a second box on top of each one flickered against it)
    const beam = K.group({ x: lx, y: -10, z: -220, dynamic: true }); colo3Shaft(K, { parent: beam, x: 400, y: 0, z: 0, w: 800, h: 90, beam: true, rgb: '255,246,192', a: 0.3 }); this._beam = beam;
    K.box({ x: lx, y: 460, w: 74, h: 106, d: 10, z: -100, col: CC.blue, tex: 'planks', r: 4 });   // as tall as the island's other doors: at 140 the first stair ledge ran straight across it
    // the telescope on its tripod
    const tx = 1250; for (const k of [-1, 0, 1]) { const l = K.cyl({ x: tx + k * 18, y: 460, z: -10 + (k ? 0 : -16), r: 3, h: 100, ...coloBD() }); l.rotation.z = k * 0.2; }
    const tube = K.cyl({ x: tx, y: 330, z: -10, r: 12, rt: 8, h: 140, ...coloB({ col: '#c9a24a' }) }); tube.rotation.z = 1.3; tube.position.set(tx + 10, -352, -10);
    // the great bell on its frame
    const bx = 1820; for (const k of [-1, 1]) K.box({ x: bx + k * 75, y: 460, w: 18, h: 240, d: 20, z: -20, col: '#6a4a30', tex: 'planks' }); K.box({ x: bx, y: 220, w: 190, h: 22, d: 26, z: -20, col: '#6a4a30', tex: 'planks' });
    K.lathe({ x: bx, y: 240, z: -20, pts: [[0, 0], [22, 0], [40, -40], [48, -110], [58, -140], [0, -140]].map(([r, y]) => [r, -y - 140]).reverse().concat([]), ...coloB(), seg: 20 });
    K.sphere({ x: bx, y: 400, z: -20, r: 10, ...coloBD() });
    // the rope down to the cave
    if (F('colo_twist')) { K.cyl({ x: 2030, y: 470, z: -6, r: 6, h: 40, col: '#6a4a30' }); K.rope({ pts: [[2030, 430, 0], [2045, 600, 20], [2060, 900, 30]], r: 3 }); }
    colo3Rocks(K, 0, 2000, 460, -500, -100, 16);
    colo3Flowers(K, 0, 2000, 460, -300, -60, 40, ['#ffd25a', '#f6f1e6', '#9b7bff']);
    for (let i = 0; i < 4; i++) colo3Cypress(K, 120 + i * 300, 460, -560, 220);
    // the Warden: rising out of the sea during the twist, or far off with Tavia on his shoulder
    if (!F('colo_twist')) { const Wd = colo3Colossus(K, { x: 2150, y: 2100, z: -780, s: 1.3 }); Wd.eyeCol('#ff9a3a', 3.6); Wd.setHeart(false); this._tw = Wd; Wd.root.visible = false; const tav = K.group({ x: 0, y: 0, z: 0, dynamic: true }); this._heart = K.sphere({ parent: tav, x: 0, y: 0, r: 16, col: '#ffcf4a', glow: 3, ico: 1, flat: true }); K.glow({ parent: tav, x: 0, y: 0, z: 4, r: 50, col: '#ffd25a', opacity: 0.8 }); this._hg = tav; tav.visible = false; const line = K.cyl({ x: 0, y: 0, r: 1.5, h: 1, col: '#e8eef8', dynamic: true }); line.visible = false; this._line = line; }
    else this._w = colo3BgWarden(K, this, { x: 3300, x1: 2600, x2: 4200, z: -2200, s: 0.9, y: 1150 });
    K.motes({ x1: 0, x2: 2400, y1: 100, y2: 450, z1: -300, z2: 120, n: 40, size: 6, col: '#fff3c4', kind: 'float', opacity: 0.5 });
  },
  tick3d(t, dt) {
    if (this._beam) this._beam.rotation.y = t * 0.8;
    const Wd = this._tw, tw = COLO.tw; if (!Wd || !tw) return;
    Wd.root.visible = !!tw.rise;
    if (!tw.rise) return;
    const kr = clamp((T - tw.rise) / 2.2, 0, 1);
    let x = 2150, y = 2100 - 850 * (1 - Math.pow(1 - kr, 3));
    if (tw.leave) { const kl = (T - tw.leave); x += kl * 220; y += kl * 40; Wd.root.rotation.y = Math.min(Math.PI / 2, kl * 1.5); Wd.walk(t, 1); } else Wd.idle(t);
    Wd.root.position.set(x, -y, -780);
    const reach = tw.reach && !tw.leave ? clamp((T - tw.reach) / 1.4, 0, 1) : 0;
    Wd.armL.rotation.z = -reach * 1.75; Wd.armL.rotation.x = -reach * 0.25;
    Wd.head.rotation.y = tw.reach && !tw.leave ? -0.6 : Wd.head.rotation.y * 0.95; Wd.head.rotation.x = 0.2;
    const tv = coloActor('colo_cliffs', 'Tavia Lark');
    const hg = this._hg; if (hg) { hg.visible = !!tw.burst && !tw.zip; if (tw.burst) { const kb = clamp((T - tw.burst) / 0.6, 0, 1); hg.position.set(tv.x - 40 - kb * 60, -(390 - Math.sin(kb * Math.PI) * 80 + kb * 40), 30); } }
    const ln = this._line; if (ln) { ln.visible = !!tw.zip && !tw.leave; if (tw.zip) { const ds = R3.D / (R3.D + 780), ccx = cam.x + 480, ccy = cam.y + 270, sx = tv.x, sy = tv.y - 80, ex = ccx + (x - 280 - ccx) * ds, ey = ccy + (y - 1060 - ccy) * ds; const kz = clamp((T - tw.zip) / 0.8, 0, 1); const mx = lerp(sx, ex, kz), my = lerp(sy, ey, kz); ln.position.set((sx + mx) / 2, -(sy + my) / 2, 20); ln.scale.set(1, Math.hypot(mx - sx, my - sy), 1); ln.rotation.z = Math.atan2(mx - sx, my - sy); } }
  },
};

// ============================================================
// 8. GRUMBLETIDE'S GROTTO — the sea cave (Trial of Courage)
// ============================================================
const COLO_GAPS = [380, 780, 1180, 1580];
function coloSeaInit() {
  COLO.sea = { phase: 0, started: false, done: F('colo_t_sea'), heads: COLO_GAPS.map((gx, i) => ({ i, gx, st: 'idle', t: 0, x: gx, y: 560, dir: 1, knotted: false, cycle: 0, nextT: 2 + i * 0.7, spitT: 3 + i })) };
}
function coloSeaPhase(n) {
  const S_ = COLO.sea; S_.phase = n; S_.heads.forEach((h) => { h.knotted = false; h.active = false; h.st = 'idle'; h.t = 0; h.nextT = 1.2; });
  const H_ = S_.heads;
  if (n === 1) { H_[0].active = H_[0].knotted = true; H_[0].dir = 1; coloCheckpoint(160, 460); }
  if (n === 2) { H_[1].active = H_[1].knotted = true; H_[1].dir = 1; H_[2].active = true; H_[2].dir = -1; H_[2].nextT = 2.6; coloCheckpoint(560, 460); }
  if (n === 3) { H_[3].active = H_[3].knotted = true; H_[3].dir = -1; H_[0].spit = H_[1].spit = true; coloCheckpoint(960, 460); }
}
function coloSeaStart() {
  const S_ = COLO.sea; if (!S_ || S_.started || S_.done) return;
  S_.started = true;
  cutscene([
    { do: () => { S_.rise = T; sfx('splash'); shake(8, 0.8); setMusic('colossus_boss'); } }, { wait: 1.2 },
    { say: [[null, 'The water boils. Up rise five long necks, five heads, five sets of very large teeth.'],
      ['Grumbletide', 'GRRRAAAWWWL!', { mood: 'angry' }],
      ['Nib', 'Sorry! Sorry about them! I’m Nib, the small head. The others are cranky. Someone’s horrid net is knotted around our necks and it PINCHES.'],
      ['Nib', 'When a head bites at you, its neck flops onto the rocks. That’s when you can cut the knot! Please hurry. And please don’t get bitten.'],
      ['me', 'A net with… a little flag on its brass tag. Lark’s Legendary Tours!']] },
    { card: ['Trial of Courage', 'Grumbletide'] },
    () => { bossBar({ name: 'Grumbletide’s Knots', max: 3, col: '#62c6c9' }); coloSeaPhase(1); },
  ]);
}
function coloHeadHazard(i) {
  return {
    x: COLO_GAPS[i], y: 560, powerRange: 300, idx: i,
    get H() { return COLO.sea && COLO.sea.heads[i]; },
    update(dt) {
      const S_ = COLO.sea, h = this.H; if (!S_ || !h) return;
      h.t += dt;
      const gx = h.gx, bite = gx + h.dir * 170;
      if (!S_.started || S_.done || !h.active) { h.st = 'idle'; this.x = gx + Math.sin(T * 0.9 + i) * 20; this.y = (S_.rise || S_.done ? 330 : 560) + Math.sin(T * 1.7 + i * 2) * 14; h.x = this.x; h.y = this.y; return; }
      if (h.stun > 0) { h.stun -= dt; }
      if (h.st === 'idle') { this.x = gx + Math.sin(T + i) * 16; this.y = 340 + Math.sin(T * 2 + i) * 12; if (h.t > h.nextT) { h.st = 'rise'; h.t = 0; sfx('splash'); } }
      else if (h.st === 'rise') { this.x = gx; this.y = lerp(340, 250, Math.min(1, h.t / 0.9)) + Math.sin(T * 30) * 2; if (h.t > 1.0) { h.st = 'lunge'; h.t = 0; sfx('whoosh'); } }
      else if (h.st === 'lunge') { const k = Math.min(1, h.t / 0.35); this.x = lerp(gx, bite, k); this.y = lerp(250, 438, k * k); if (hitCircle(this.x, this.y - 20, 34)) hurt(this.x); if (k >= 1) { h.st = 'stuck'; h.t = 0; sfx('thud'); shake(5, 0.25); burst(bite, 450, ['#cfeaff', '#8fd0e8'], 10); } }
      else if (h.st === 'stuck') { this.x = bite + Math.sin(T * 20) * 2; this.y = 438; if (h.t > (h.knotted ? 3.0 : 1.6)) { h.st = 'back'; h.t = 0; } }
      else if (h.st === 'back') { const k = Math.min(1, h.t / 0.7); this.x = lerp(bite, gx, k); this.y = lerp(438, 340, k); if (k >= 1) { h.st = 'idle'; h.t = 0; h.nextT = h.knotted ? 1.4 : 2.2; } }
      h.x = this.x; h.y = this.y;
      if (h.spit && h.st === 'idle') { h.spitT -= dt; if (h.spitT <= 0) { h.spitT = 2.6 + Math.random(); const vx = clamp((P.x - this.x) * 0.9, -380, 380); projectiles.push({ x: this.x, y: this.y - 20, vx, vy: -520, g: 900, r: 13, floor: 470, col: '#8fd0e8', draw(c, p) { circ(c, p.x, p.y, 13); fs(c, '#9fdcf0'); } }); sfx('splash'); } }
    },
    onPower(id) { const h = this.H; if (id === 'colo_clap' && h && h.st === 'lunge') { h.st = 'back'; h.t = 0; return true; } return false; },
    draw(c) { const h = this.H; if (!h) return; c.strokeStyle = '#2f8a7a'; c.lineWidth = 22; c.beginPath(); c.moveTo(h.gx, 540); c.quadraticCurveTo(h.gx, this.y - 60, this.x, this.y); c.stroke(); ell(c, this.x, this.y - 10, 34, 22); fs(c, '#3fa898'); c.fillStyle = '#fff'; circ(c, this.x + 10, this.y - 18, 6); c.fill(); if (h.knotted) { c.strokeStyle = '#8a6a4a'; c.lineWidth = 6; c.beginPath(); c.arc(lerp(h.gx, this.x, 0.5), lerp(520, this.y, 0.5), 16, 0, TAU); c.stroke(); } },
    model3d(K, hz) { return colo3Head(K, hz, i); },
  };
}
function colo3Head(K, hz, i) {
  const skin = { col: i === 2 ? '#4aa89a' : '#3f9a8a', rough: 0.5, metal: 0.1 }, belly = { col: '#e8d8a8', rough: 0.6 };
  const head = K.group({ x: 0, y: 0, z: 0, dynamic: true });
  K.sphere({ parent: head, x: 0, y: -14, r: 34, sx: 1.4, sy: 0.85, sz: 0.9, ...skin });
  const jaw = K.group({ parent: head, x: 10, y: 0, z: 0, dynamic: true }); K.sphere({ parent: jaw, x: 14, y: 4, r: 24, sx: 1.5, sy: 0.45, sz: 0.8, ...belly });
  for (let k = 0; k < 5; k++) K.cone({ parent: head, x: 6 + k * 9, y: 2, z: 18, r: 3, h: 8, col: '#ffffff', rx: Math.PI });
  for (const k of [-1, 1]) { K.sphere({ parent: head, x: 10, y: -30, z: k * 20, r: 10, col: '#ffffff' }); K.sphere({ parent: head, x: 16, y: -30, z: k * 26, r: 5, col: '#1a1a2a' }); }
  for (let k = 0; k < 4; k++) K.cone({ parent: head, x: -30 + k * 12, y: -40 - (k % 2) * 6, r: 7, h: 20, col: '#f2c14e', rz: 0.5 });
  const segs = []; for (let k = 0; k < 7; k++) segs.push(K.sphere({ x: 0, y: 0, r: 24 - k * 1.2, ...skin, dynamic: true, cast: false }));
  segs.forEach((s) => { s.userData.dynamic = true; });
  const knot = K.group({ x: 0, y: 0, z: 0, dynamic: true }); K.torus({ parent: knot, x: 0, y: 0, r: 26, t: 5, col: '#7a5a3a', rough: 1 }); K.torus({ parent: knot, x: 0, y: 0, r: 24, t: 4, col: '#8a6a4a', rough: 1, ry: 1.2 }); K.picture({ parent: knot, x: 0, y: 26, z: 26, w: 22, h: 22, key: 'coloemblem', alpha: true, draw: coloEmblemDraw });
  return (t, dt, h_) => {
    const h = hz.H; if (!h) return;
    const dir = h.st === 'stuck' || h.st === 'lunge' ? h.dir : (P.x > hz.x ? 1 : -1);
    head.scale.x = dir; head.rotation.z = h.st === 'lunge' ? -dir * 0.4 : h.st === 'stuck' ? -dir * 0.2 : Math.sin(t * 2 + i) * 0.1;
    jaw.rotation.z = h.st === 'rise' || h.st === 'lunge' ? -0.5 : h.st === 'stuck' ? -0.15 : Math.sin(t * 3 + i) * 0.1 - 0.1;
    const ax = h.gx, ay = 600;
    for (let k = 0; k < segs.length; k++) { const u = (k + 1) / (segs.length + 1); const mx = lerp(ax, hz.x, u), my = lerp(ay, hz.y, u) - Math.sin(u * Math.PI) * (h.st === 'stuck' ? 40 : 90); segs[k].position.set(mx - hz.x, -(my - hz.y), -10 - u * 0); segs[k].scale.setScalar(24 - k * 1.3); }
    const cut = !h.knotted; knot.visible = !cut && COLO.sea && !COLO.sea.done; const u = 0.55; knot.position.set(lerp(ax, hz.x, u) - hz.x, -(lerp(ay, hz.y, u) - Math.sin(u * Math.PI) * (h.st === 'stuck' ? 40 : 90) - hz.y), 0);
    head.position.y = h.stun > 0 ? Math.sin(t * 20) * 3 : 0;
  };
}
function coloKnotCut() {
  const S_ = COLO.sea; if (!S_) return;
  const h = S_.heads.find((hh) => hh.knotted && hh.st === 'stuck');
  if (!h) { say([['me', 'The knot is up on the neck. I need to wait for a head to bite at me and flop down on the rocks.']]); return; }
  if (!has('colo_knife')) { say([['me', 'It’s pulled tight. I need something sharp. Thalo at the harbor mentioned a knife…']]); return; }
  h.knotted = false; h.st = 'back'; h.t = 0; sfx('crack'); sfx('pop'); burst(P.x, P.y - 40, ['#8a6a4a', '#c9a46a'], 14);
  const left = bossHit(1);
  say([['Grumbletide', ['Ahhhh. Oh, that’s better.', 'My NECK! It can turn again!', 'FREEEEE!'][3 - left - 1] || 'Ahhh.', { mood: 'happy' }]], () => {
    if (left > 0) coloSeaPhase(S_.phase + 1);
    else coloSeaWin();
  });
}
function coloSeaWin() {
  const S_ = COLO.sea; S_.done = true; bossBar(null); projectiles = [];
  cutscene([
    { do: () => { sfx('fanfare'); confetti(40); setMusic('colossus'); } }, { wait: 0.8 },
    { say: [[null, 'The last of the net slides into the water. All five heads stretch, yawn, and look extremely relieved.'],
      ['Nib', 'You did it! Look, they’re smiling! That one’s smiling. Well. That one always looks like that.', { mood: 'happy' }],
      ['Grumbletide', 'Hrrm. Thank you, small brave one. We are sorry about the biting. And the spitting.'],
      ['Nib', 'Here, I’ve been holding this in my cheek all week for luck. Ahh… ahh… AH-CHOO!'],
      () => { give('colo_pearl'); setF('colo_t_sea'); badge('colo_knot'); sparkle(P.x, P.y - 80, '#e8f4ff', 20); },
      ['me', 'A pearl! The Pearl of Courage. Thanks… I think. It’s a bit damp.'],
      [null, coloTrialsDone() === 3 ? 'All three tokens! Back to the Oracle.' : `Trial of Courage passed! (${coloTrialsDone()} of 3)`]] },
  ]);
}
SCENES.colo_seacave = {
  id: 'colo_seacave', island: 'colossus', name: 'Grumbletide’s Grotto', w: 1900, h: 540, ground: 'cave',
  grounds: [[0, 320, 460, 'cave'], [440, 720, 460, 'cave'], [840, 1120, 460, 'cave'], [1240, 1520, 460, 'cave'], [1640, 1900, 460, 'cave']],
  kill: [[320, 1640, 515, '#2a8aa8']],
  floorZ: [-420, 140],
  actors: [
    { name: 'Rope Up', x: 90, y: 460, w: 70, h: 200, hint: 'Climb back up to the cliffs', door: 'colo_cliffs', spawn: { x: 1960, y: 460 }, draw(c) { c.strokeStyle = '#c9a46a'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, -200); c.lineTo(0, 0); c.stroke(); } },
    { name: 'Net Knot', x: 400, y: 460, w: 90, h: 120, hint: 'Cut the net knot', cond: () => !!(COLO.sea && COLO.sea.started && !COLO.sea.done && COLO.sea.heads.some((h) => h.knotted && h.st === 'stuck')), talk: coloKnotCut, draw(c) { circ(c, 0, -30, 18); c.strokeStyle = '#8a6a4a'; c.lineWidth = 6; c.stroke(); } },
    { name: 'Nib', x: 1000, y: 330, w: 70, h: 80, voice: 1.6, cond: () => !(COLO.sea && COLO.sea.started && !COLO.sea.done), talk() { if (F('colo_t_sea')) { say([['Nib', 'Hi again! The big heads are napping. Shh. Thank you for the necks!', { mood: 'happy' }]]); return; } say([['Nib', 'Oh! A visitor! I’m Nib, the smallest head. We’re in a horrible tangle. A net with a swirly brass tag got wrapped round our necks a week ago and it PINCHES.', { mood: 'sad' }], ['Nib', has('colo_knife') ? 'You have a knife? Oh, please help! Step onto the rocks and the others will wake up. Grumpily.' : 'If you had something sharp, you could cut the knots. Old Thalo has a shell knife, I think!']]); },
      draw(c) { ell(c, 0, -40, 24, 16); fs(c, '#4aa89a'); }, model3d(K) { const g = K.group({ x: 0, y: 0, z: -300, dynamic: true }); K.sphere({ parent: g, x: 0, y: -40, r: 22, sx: 1.4, sy: 0.85, col: '#5ab8a8' }); for (const k of [-1, 1]) { K.sphere({ parent: g, x: 8, y: -52, z: k * 13, r: 7, col: '#fff' }); K.sphere({ parent: g, x: 12, y: -52, z: k * 17, r: 3.5, col: '#1a1a2a' }); } K.cyl({ parent: g, x: -10, y: 240, r: 13, rt: 11, h: 270, col: '#4aa89a' }); return (t) => { g.position.y = Math.sin(t * 2) * 6; g.rotation.z = Math.sin(t * 1.3) * 0.1; }; } },
  ],
  pickups: [coloSecret('grotto', 30, 1780, 300, { hidden: true }), ...coloCoins('colo_wc', [[580, 420], [980, 420], [1380, 420]])],
  hazards: () => COLO_GAPS.map((_, i) => coloHeadHazard(i)),
  bg(c) { coloInterior2D(c, '#1e4a58'); },
  onEnter() { coloSeaInit(); setMusic('colossus_myst'); if (F('colo_t_sea')) { COLO.sea.done = true; } },
  onExit() { if (COLO.sea && !COLO.sea.done) { bossBar(null); } projectiles = []; },
  update(dt) {
    const S_ = COLO.sea; if (!S_) return;
    if (!S_.started && !S_.done && has('colo_knife') && P.x > 380 && !cutActive() && !dlg) coloSeaStart();
    const kn = (SCENES.colo_seacave.actors || []).find((a) => a.name === 'Net Knot'); const hh = S_.heads.find((h) => h.knotted && h.st === 'stuck'); if (kn && hh) { kn.x = lerp(hh.gx, hh.x, 0.6); }
  },
  noWater: true,
  set3d(K) {
    K.sky(['#0e2a3a', '#2a6a7a']);
    // glowing turquoise water with sunlight from the cave mouth
    K.water({ x1: -400, x2: 2300, y: 500, z1: -1200, z2: 300, col: '#1f9ab0', amp: 4, deep: '#0a3a4a', opacity: 0.85 });
    K.box({ x: 950, y: 520, w: 2600, h: 20, d: 1500, z: -450, col: '#40d0d8', glow: 0.6, basic: true, opacity: 0.25, cast: false });
    // cave walls and ceiling, stalactites
    K.box({ x: 950, y: 520, w: 2700, h: 700, d: 60, z: -700, col: '#3a5a68', tex: 'stone', tile: 160 });
    K.extrude({ pts: [[-300, -200], [2300, -200], [2300, 120], [2000, 90], [1700, 150], [1400, 80], [1100, 140], [800, 70], [500, 150], [200, 90], [-300, 140]], d: 900, z: -260, col: '#2f4a58', tex: 'stone', tile: 160 });
    for (let i = 0; i < 18; i++) { const sx = 60 + i * 110 + M3.hsh(i) * 40; K.cone({ x: sx, y: 100 + M3.hsh(i * 3) * 30, z: -200 + M3.hsh(i * 5) * 260, r: 14 + M3.hsh(i) * 10, h: 60 + M3.hsh(i * 2) * 80, col: '#4a6a78', rx: Math.PI }); }
    // the cave mouth: a bright arch of sky and sea on the right
    K.box({ x: 1700, y: 420, w: 360, h: 300, d: 4, z: -680, col: '#9fe0ff', glow: 1.4, basic: true, cast: false });
    for (let i = 0; i < 4; i++) colo3Shaft(K, { x: 1500 - i * 140, y: 260, z: -300 + i * 60, w: 110, h: 520, rz: 0.5, rgb: '200,244,255', a: 0.2 });
    // the stepping-stone rock tops get seaweed, shells and crabs
    for (const g of this.grounds) { for (let i = 0; i < 5; i++) K.sphere({ x: g[0] + 20 + M3.hsh(i + g[0]) * (g[1] - g[0] - 40), y: 452, z: -150 + M3.hsh(i * 3 + g[0]) * 120, r: 9, sy: 0.5, col: ['#5aa870', '#e8a8c8', '#ffd2a0'][i % 3] }); }
    // glowing anemones and shell pickings
    for (let i = 0; i < 12; i++) K.sphere({ x: 100 + i * 160, y: 540, z: -380 + M3.hsh(i) * 120, r: 10, col: i % 2 ? '#ff8ad8' : '#8affe0', glow: 1.6, cast: false });
    // the old tour net, draped on a rock at the back (a clue)
    const net = K.picture({ x: 300, y: 380, z: -400, w: 200, h: 120, key: 'colonet2', alpha: true, draw(c, w, h) { c.strokeStyle = 'rgba(120,90,60,.9)'; c.lineWidth = 2; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(i * w / 11, 0); c.lineTo(i * w / 11 + 8, h); c.stroke(); } for (let j = 0; j < 6; j++) { c.beginPath(); c.moveTo(0, j * h / 5); c.lineTo(w, j * h / 5 + 6); c.stroke(); } coloEmblemDraw(c, 50, 50); } });
    K.light({ x: 1700, y: 300, z: -200, col: '#bff4ff', int: 1.4, dist: 1400 });
    K.light({ x: 500, y: 300, z: 0, col: '#6ad8e8', int: 0.8, dist: 900 });
    K.motes({ x1: 0, x2: 1900, y1: 120, y2: 500, z1: -400, z2: 100, n: 60, size: 7, col: '#bff4ff', kind: 'rise', opacity: 0.4 });
  },
  env3d: { fog: ['#1a4a58', 1200, 5000], sun: ['#bff4ff', 1.4, [0.6, 0.6, 0.5]], hemi: ['#6ad8e8', '#1a3a40', 1.0], bloom: [0.55, 0.6, 0.76], grade: { warm: [0.98, 1.02, 1.04], cool: [0.9, 1.0, 1.1] } },
};

// ============================================================
// 9. THE TURNING LABYRINTH (Trial of Wits)
// Four chambers. In each, pick the arch whose star picture is next on the Shepherd's Path.
// Shifting walls rise and sink between you and the arches. Then a lever-balance gate.
// ============================================================
const COLO_CONST_ORDER = ['crook', 'lamb', 'lyre', 'lantern'];
const COLO_LAB_ARCHES = [['lamb', 'crook', 'ship'], ['owl', 'lyre', 'lamb'], ['lyre', 'fish', 'crook'], ['fish', 'owl', 'lantern']];
const COLO_CONST = {
  crook: [[0.2, 0.95], [0.25, 0.7], [0.3, 0.45], [0.35, 0.22], [0.55, 0.1], [0.75, 0.2], [0.78, 0.38]],
  lamb: [[0.15, 0.5], [0.3, 0.35], [0.5, 0.4], [0.7, 0.38], [0.82, 0.25], [0.3, 0.7], [0.7, 0.7]],
  lyre: [[0.25, 0.85], [0.2, 0.5], [0.3, 0.2], [0.5, 0.35], [0.7, 0.2], [0.8, 0.5], [0.75, 0.85]],
  lantern: [[0.5, 0.1], [0.3, 0.3], [0.7, 0.3], [0.25, 0.65], [0.75, 0.65], [0.5, 0.9]],
  ship: [[0.1, 0.6], [0.9, 0.6], [0.75, 0.8], [0.25, 0.8], [0.5, 0.15], [0.5, 0.6]],
  owl: [[0.3, 0.3], [0.7, 0.3], [0.5, 0.5], [0.5, 0.85], [0.2, 0.15], [0.8, 0.15]],
  fish: [[0.1, 0.5], [0.35, 0.3], [0.65, 0.4], [0.85, 0.5], [0.65, 0.6], [0.35, 0.7], [0.95, 0.3], [0.95, 0.7]],
};
const COLO_CONST_LINES = { crook: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6]], lamb: [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [3, 6]], lyre: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0]], lantern: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5], [1, 2]], ship: [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5]], owl: [[0, 2], [1, 2], [2, 3], [4, 0], [5, 1]], fish: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [3, 6], [3, 7]] };
function coloConstDraw(c, key, x, y, w, h, t) {
  const pts = COLO_CONST[key] || []; c.save(); c.translate(x, y);
  c.strokeStyle = 'rgba(255,230,150,.55)'; c.lineWidth = 2; for (const [a, b] of COLO_CONST_LINES[key] || []) { c.beginPath(); c.moveTo(pts[a][0] * w, pts[a][1] * h); c.lineTo(pts[b][0] * w, pts[b][1] * h); c.stroke(); }
  for (const [px, py] of pts) { c.fillStyle = 'rgba(255,240,180,.35)'; c.beginPath(); c.arc(px * w, py * h, 7, 0, TAU); c.fill(); c.fillStyle = '#fff6c8'; star(c, px * w, py * h, 5 + Math.sin(t * 3 + px * 9) * 0.6, 2); c.fill(); }
  c.restore();
}
function coloLabWallUp(i) { if (COLO.lab.room >= 4 || F('colo_t_lab')) return false; return Math.sin(T * 1.9 + (i ? Math.PI : 0)) > -0.1; }
function coloLabChoose(k) {
  const r = COLO.lab.room; if (r >= 4) return;
  const want = COLO_CONST_ORDER[r], got = COLO_LAB_ARCHES[r][k];
  if (got === want) {
    sfx('solve'); toast(r < 3 ? `Chamber ${r + 1} of 4: the right path!` : 'The last chamber! Something heavy waits beyond.');
    startFade(() => { COLO.lab.room = r + 1; P.x = 120; P.y = 460; P.vx = 0; P.vy = 0; coloCheckpoint(120, 460); snapCamera(); });
  } else {
    sfx('wrong'); shake(8, 0.6);
    say([[null, 'The arch leads into a dark passage that twists… and twists… and the walls grind round behind you.'], ['me', 'Back at the first chamber! That wasn’t the next star picture on the Shepherd’s Path.']], () => startFade(() => { COLO.lab.room = 0; P.x = 120; P.y = 460; coloCheckpoint(120, 460); snapCamera(); }));
  }
}
function coloArch(k) { return { name: ['Left Arch', 'Middle Arch', 'Right Arch'][k], x: 1250 + k * 250, y: 460, w: 130, h: 190, hint: 'Go through this arch', cond: () => COLO.lab.room < 4, talk() { coloLabChoose(k); }, draw(c) { rr(c, -60, -220, 120, 220, 50); fs(c, '#2a2140'); coloConstDraw(c, COLO_LAB_ARCHES[COLO.lab.room][k], -40, -300, 80, 70, T); } }; }
SCENES.colo_labyrinth = {
  id: 'colo_labyrinth', island: 'colossus', name: 'The Turning Labyrinth', w: 2000, h: 540, ground: 'stone', floorZ: [-300, 140],
  grounds: [[0, 2000, 460]],
  walls: [{ x1: 620, x2: 680, top: 240, cond: () => coloLabWallUp(0) }, { x1: 940, x2: 1000, top: 240, cond: () => coloLabWallUp(1) }, { x1: 1860, x2: 1900, top: 100, cond: () => COLO.lab.room >= 4 && !F('colo_lab_wall') }],
  exits: { left: { to: 'colo_oracle', spawn: { x: 1180, y: 460 } } },
  actors: [
    coloArch(0), coloArch(1), coloArch(2),
    { name: 'Balance Gate', x: 1380, y: 460, w: 200, h: 240, hint: 'The Balance Gate', cond: () => COLO.lab.room >= 4, puzzle: () => coloBalancePuzzle(), draw(c) { rr(c, -90, -220, 180, 220, 8); fs(c, '#9a8a70'); } },
    { name: 'Laurel Altar', x: 1700, y: 460, w: 100, h: 140, cond: () => COLO.lab.room >= 4 && F('colo_gate') && !F('colo_t_lab'), talk() { cutscene([{ say: [[null, 'On a marble altar lies a wreath of bronze laurel leaves, warm as if the sun had just touched it.'], () => { give('colo_laurel'); setF('colo_t_lab'); sparkle(1700, 360, '#9fe08a', 20); }, ['me', 'The Laurel of Wits!'], [null, coloTrialsDone() === 3 ? 'All three tokens! Back to the Oracle.' : `Trial of Wits passed! (${coloTrialsDone()} of 3)`]] }]); }, draw(c) { rr(c, -40, -90, 80, 90, 6); fs(c, '#f2ecdc'); } },
    { name: 'Cracked Wall', x: 1880, y: 460, w: 70, h: 240, hint: 'A cracked wall. Something chirps behind it.', cond: () => COLO.lab.room >= 4 && !F('colo_lab_wall'), talk() { say([[null, 'The wall is cracked from floor to ceiling. From behind it comes a tiny metallic “hoo… hoo…”'], ['me', hasPower('colo_clap') ? 'One good Thunder Clap should do it.' : 'If only I could hit it with something like… thunder.']]); },
      onPower(id) { if (id !== 'colo_clap') return false; setF('colo_lab_wall'); sfx('crack'); burst(1880, 360, ['#8a7a68', '#c9b48a'], 26, 320); shake(8, 0.4); return true; }, draw(c) { rr(c, -30, -240, 60, 240, 4); fs(c, '#7a6a58'); } },
    { name: 'Bronze Owlet', x: 1940, y: 400, w: 60, h: 70, behind: true, cond: () => COLO.lab.room >= 4 && F('colo_lab_wall') && !(S.pets || []).includes('colo_owlet'), talk() { say([[null, 'A tiny clockwork owl blinks at you from a nook. Its wings are dusty. It looks like it has been waiting a very long time.'], ['Bronze Owlet', 'Hoo? HOO! (It hops onto your shoulder.)'], () => { givePet('colo_owlet'); sparkle(P.x, P.y - 80, '#ffd25a', 14); }]); }, draw(c, t) { PETS.colo_owlet.draw(c, t); } },
    { name: 'Star Ceiling Plaque', x: 300, y: 460, w: 90, h: 130, read: () => ({ title: 'Plaque', style: 'sign', text: `CHAMBER ${['I', 'II', 'III', 'IV', 'OF BALANCE'][COLO.lab.room]}.\nWalk the Shepherd’s Path, one star picture per chamber. A wrong arch turns the walls and starts you over.\nThe walls rise and sink with the breath of the stone: wait for them to sink, then hurry.` }), draw(c) { rr(c, -30, -110, 60, 50, 4); fs(c, '#e9d6a8'); } },
  ],
  pickups: [coloSecret('labyrinth', 30, 1100, 420, { cond: () => COLO.lab.room === 2 || (COLO.lab.room >= 4 && F('colo_t_lab')), hidden: true }), ...coloCoins('colo_lc', [[400, 420], [800, 420]])],
  bg(c) { coloInterior2D(c, '#4a3a50'); },
  onEnter() { if (!F('colo_t_lab')) COLO.lab.room = 0; else COLO.lab.room = 4; setMusic('colossus_myst'); },
  update(dt) {
    for (const [i, x1, x2] of [[0, 620, 680], [1, 940, 1000]]) if (coloLabWallUp(i) && P.x + 14 > x1 && P.x - 14 < x2 && P.y > 241) { P.x = P.x < (x1 + x2) / 2 ? x1 - 15 : x2 + 15; P.vx = 0; }
  },
  key3d() { return [COLO.lab.room, F('colo_gate'), F('colo_lab_wall'), F('colo_t_lab')].join(); },
  set3d(K) {
    const room = COLO.lab.room;
    K.sky(['#1a1424', '#3a2a40']);
    K.box({ x: 1000, y: 480, w: 2200, h: 560, d: 40, z: -320, col: '#8a7a6a', tex: 'brick', tile: 120 });
    K.box({ x: 1000, y: 40, w: 2200, h: 60, d: 460, z: -100, col: '#6a5a50', tex: 'stone', tile: 120 });
    for (const sx of [-30, 2030]) K.box({ x: sx, y: 480, w: 60, h: 560, d: 460, z: -100, col: '#7a6a5a', tex: 'brick', tile: 120 });
    // the star ceiling (the Shepherd's Path painted across the vault)
    K.picture({ x: 1000, y: 100, z: -260, w: 1900, h: 120, key: 'colo-labceil', glow: 0.7, draw(c, w, h) { c.fillStyle = '#1f2c55'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff6c0'; for (let i = 0; i < 160; i++) { c.beginPath(); c.arc(M3.hsh(i * 2) * w, M3.hsh(i + 5) * h, 1 + M3.hsh(i) * 1.5, 0, TAU); c.fill(); } } });
    // pillars, torches, broken statues, vines, a numeral for the chamber
    for (let i = 0; i < 7; i++) colo3Column(K, 150 + i * 300, 460, -290, 360, { r: 20, col: '#cfc0a0' });
    for (const tx of [450, 1100, 1650]) colo3Brazier(K, tx, 460, -230, { light: tx !== 1100, dist: 520, int: 1.5 });
    K.picture({ x: 1500, y: 120, z: -296, w: 260, h: 60, key: 'colo-labnum' + room, glow: 0.4, draw(c, w, h) { c.fillStyle = '#d8c8a8'; c.fillRect(0, 0, w, h); coloText(c, room < 4 ? 'CHAMBER ' + ['I', 'II', 'III', 'IV'][room] : 'CHAMBER OF BALANCE', w / 2, h / 2, 24, '#4a3a2a'); } });
    for (let i = 0; i < 10; i++) K.sphere({ x: 80 + i * 200, y: 120 + M3.hsh(i) * 60, z: -298, r: 18, sy: 2.2, col: '#4f7a3a', tex: 'leaves', ico: 1 });
    // the shifting walls: rise and sink in time with the gameplay walls
    const sw = [];
    for (const [i, x1, x2] of [[0, 620, 680], [1, 940, 1000]]) { const g = K.group({ x: (x1 + x2) / 2, y: 460, z: 0, dynamic: true }); K.box({ parent: g, x: 0, y: 0, w: x2 - x1, h: 220, d: 220, col: '#9a8a74', tex: 'brick', tile: 60, r: 3 }); K.box({ parent: g, x: 0, y: -220, w: x2 - x1 + 10, h: 12, d: 230, col: '#b9a888' }); sw.push([g, i]); }
    K.box({ x: 650, y: 469.4, w: 80, h: 10, d: 240, col: '#2a2030' }); K.box({ x: 970, y: 469.4, w: 80, h: 10, d: 240, col: '#2a2030' });   // a hair above the floor, so the two do not flicker
    this._sw = sw;
    if (room < 4) {
      COLO_LAB_ARCHES[room].forEach((key, k) => {
        const ax = 1250 + k * 250;
        const pts = [[ax - 70, 460], [ax - 70, 310]]; for (let i = 0; i <= 12; i++) { const a = Math.PI - Math.PI * i / 12; pts.push([ax + Math.cos(a) * 70, 310 - Math.sin(a) * 70]); } pts.push([ax + 70, 460]);
        K.extrude({ pts: [[ax - 100, 460], [ax - 100, 200], [ax + 100, 200], [ax + 100, 460]], d: 40, z: -150, col: '#b9a888', tex: 'brick', tile: 60 });
        K.extrude({ pts, d: 44, z: -150, col: '#120c18' });
        K.picture({ x: ax, y: 160, z: -120, w: 120, h: 90, key: 'colo-arch-' + key, glow: 1.2, draw(c, w, h) { c.fillStyle = '#1f2c55'; rr(c, 0, 0, w, h, 10); c.fill(); coloConstDraw(c, key, 10, 6, w - 20, h - 12, 0); } });
      });
    } else {
      // the Chamber of Balance: a lever beam over a stone gate, the laurel altar beyond
      // (nothing stops the player at the gate, so it stands behind the walking line: closed, it used to swallow them)
      const gate = K.group({ x: 1550, y: 460, z: -140, dynamic: true }); K.box({ parent: gate, x: 0, y: 0, w: 70, h: 260, d: 140, col: '#8a7a64', tex: 'brick', tile: 50 }); this._gate = gate;
      K.box({ x: 1380, y: 460, w: 40, h: 150, d: 40, z: -100, col: '#6a5a48' });
      const beam = K.group({ x: 1380, y: 300, z: -100, dynamic: true }); K.box({ parent: beam, x: 0, y: 6, w: 420, h: 14, d: 30, col: '#7a5a3a', tex: 'planks', tile: 60 }); for (let i = 1; i <= 6; i++) K.sphere({ parent: beam, x: i * 32, y: -6, r: 4, col: '#e8b04a' }); this._beam = beam;
      K.box({ x: 1700, y: 460, w: 100, h: 90, d: 70, z: -60, ...coloMar() });
      if (!F('colo_t_lab')) { const lw = K.group({ x: 1700, y: 352, z: -60, dynamic: true }); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; K.sphere({ parent: lw, x: Math.cos(a) * 22, y: Math.sin(a) * 22 * 0.4, r: 7, sx: 1.6, sy: 0.6, col: '#d9a24a', metal: 0.8, rough: 0.3 }); } K.glow({ x: 1700, y: 345, z: -30, r: 60, col: '#c8ff9a', opacity: 0.5, pulse: 3 }); this._lw = lw; }
      if (!F('colo_lab_wall')) { K.box({ x: 1880, y: 460, w: 50, h: 360, d: 200, col: '#7a6a58', tex: 'brick', tile: 50 }); for (let i = 0; i < 5; i++) K.box({ x: 1880 + (i % 2 ? 8 : -6), y: 420 - i * 60, w: 4, h: 70, d: 4, z: 102, col: '#2a2030', rz: (i % 2 ? 0.4 : -0.4), cast: false }); }
      else colo3Rocks(K, 1820, 1960, 460, -190, -60, 6, '#7a6a58');
    }
    colo3Post(K, 300, 460, room < 4 ? 'Chamber ' + ['I', 'II', 'III', 'IV'][room] : 'Balance', { z: -10 });
    K.motes({ x1: 0, x2: 2000, y1: 100, y2: 450, z1: -250, z2: 100, n: 40, size: 6, col: '#ffd8a0', kind: 'float', opacity: 0.45 });
  },
  tick3d(t, dt) {
    for (const [g, i] of this._sw || []) { const up = coloLabWallUp(i); g.position.y += ((up ? -460 : -694) - g.position.y) * Math.min(1, dt * 12); }   // sunk, the cap stone is just under the floor (it used to stand 12 proud of it)
    if (this._gate) { const open = F('colo_gate'); this._gate.position.y += ((open ? -460 + 250 : -460) - this._gate.position.y) * Math.min(1, dt * 3); }
    if (this._beam) this._beam.rotation.z = F('colo_gate') ? 0 : 0.18 + Math.sin(t) * 0.01;
    if (this._lw) this._lw.rotation.y = t;
  },
  env3d: { fog: ['#2a2030', 1400, 5200], sun: ['#ffd8a8', 0.7, [-0.3, 0.8, 0.6]], hemi: ['#a890c8', '#4a3a3a', 0.8], bloom: [0.55, 0.6, 0.76] },
};
// the gameplay wall on the far right only exists in the balance chamber
SCENES.colo_labyrinth.walls[2].show3d = false;

// ============================================================
// 10. THE STORM STAIR — climb to Kelavo's temple
// ============================================================
function coloBolt(x, y, period, ph) {
  return { x, y, t: ph, st: 'wait', period,
    update(dt) { this.t += dt; const k = this.t % this.period; const ost = this.st; this.st = k < this.period - 1.3 ? 'wait' : k < this.period - 0.3 ? 'warn' : 'strike';
      if (this.st === 'strike' && ost !== 'strike') { COLO.flash = T; flash('#e8f0ff', 0.55); sfx('zap'); setTimeout(() => sfx('thud'), 700); if (Math.abs(P.x - this.x) < 46 && Math.abs(P.y - this.y) < 60) hurt(this.x, 1.1); burst(this.x, this.y - 6, ['#fff', '#cfe0ff', '#ffe68a'], 12); } },
    draw(c) { if (this.st === 'warn') { c.strokeStyle = `rgba(160,200,255,${0.5 + Math.sin(T * 20) * 0.3})`; c.lineWidth = 4; c.beginPath(); c.ellipse(this.x, this.y - 4, 46, 12, 0, 0, TAU); c.stroke(); } if (this.st === 'strike') { c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.moveTo(this.x + 20, this.y - 500); c.lineTo(this.x - 10, this.y - 300); c.lineTo(this.x + 14, this.y - 200); c.lineTo(this.x, this.y); c.stroke(); } },
    model3d(K, h) { const ring = K.torus({ x: 0, y: -2, r: 44, t: 3, col: '#a8c8ff', glow: 2.5, rx: Math.PI / 2, dynamic: true, cast: false }); const bolt = K.group({ x: 0, y: 0, z: 0, dynamic: true }); let py = 0, px = 0; for (let i = 0; i < 6; i++) { const ny = py - 90, nx = (M3.hsh(i + h.x) - 0.5) * 60; const seg = K.cyl({ parent: bolt, x: 0, y: 0, r: 4, h: 1, col: '#ffffff', glow: 4, cast: false }); seg.position.set((px + nx) / 2, -(py + ny) / 2, 0); seg.scale.y = Math.hypot(nx - px, ny - py); seg.rotation.z = Math.atan2(nx - px, ny - py); py = ny; px = nx; } const gl = K.glow({ x: 0, y: -10, z: 10, r: 80, col: '#cfe0ff', opacity: 0.9 }); return () => { ring.visible = h.st === 'warn'; ring.scale.setScalar(0.8 + Math.sin(T * 20) * 0.1); bolt.visible = gl.visible = h.st === 'strike'; }; },
  };
}
function coloDrone(cx, cy, rx, ry, spd, ph) {
  return { x: cx, y: cy, f: 1, stun: 0, dead: false, powerRange: 340,
    update(dt) { if (this.dead) { this.y += 600 * dt; return; } if (this.stun > 0) { this.stun -= dt; this.y += Math.min(220, (this.y0 || this.y) - this.y + 60) * dt; return; } const a = T * spd + ph; const nx = cx + Math.sin(a) * rx; this.f = nx > this.x ? 1 : -1; this.x = nx; this.y = cy + Math.sin(a * 2) * ry; if (hitCircle(this.x, this.y, 20)) hurt(this.x, 0.9); },
    onPower(id) { if (id !== 'colo_clap' || this.dead) return false; this.stun = 3; this.y0 = this.y; sparkle(this.x, this.y, '#ffe27a', 10); sfx('zap'); return true; },
    draw(c) { if (this.dead) return; circ(c, this.x, this.y, 16); fs(c, '#a98a52'); c.fillStyle = '#9fe8ff'; circ(c, this.x + 6 * this.f, this.y, 6); c.fill(); },
    model3d(K, h) { return colo3Drone(K, h); },
  };
}
SCENES.colo_stormstair = {
  id: 'colo_stormstair', island: 'colossus', name: 'The Storm Stair', w: 1600, h: 1500, ground: 'stone',
  grounds: [[0, 1600, 1440, 'tile']],
  plats: [
    { x: 300, y: 1320, w: 200, s: 'stone' }, { x: 600, y: 1200, w: 180, s: 'stone' }, { x: 880, y: 1080, w: 180, s: 'crumble', crumble: 0.7 }, { x: 1150, y: 960, w: 200, s: 'stone' },
    { x: 1400, y: 775, w: 140, s: 'metal', move: { ax: 0, ay: 180, spd: 0.9, ph: 0 } },
    { x: 1150, y: 600, w: 240, s: 'stone' }, { x: 880, y: 480, w: 180, s: 'stone' }, { x: 600, y: 360, w: 200, s: 'crumble', crumble: 0.9 }, { x: 850, y: 280, w: 160, s: 'stone' }, { x: 1050, y: 200, w: 550, s: 'stone' },
  ],
  exits: { left: { to: 'colo_oracle', spawn: { x: 1440, y: 460 }, cond: () => P.y > 1300 }, right: { to: 'colo_stormtemple', spawn: { x: 120, y: 460 }, cond: () => P.y < 400, msg: 'The temple is at the TOP of the stair.' } },
  actors: [
    { name: 'Pulley Sign', x: 1250, y: 960, w: 70, h: 120, read: { title: 'The Rain Lift', style: 'sign', text: 'A PULLEY: one rope over a wheel. On one end, this lift. On the other, a bucket that fills with storm rain and empties again.\nWhen the bucket is heavy, it sinks, and the lift rises. When it spills, the lift sinks.\nStep on, wait, and let the rain do the lifting.' }, draw(c) { rr(c, -30, -110, 60, 40, 4); fs(c, '#e9d6a8'); } },
    { name: 'Gust Sign', x: 225, y: 1440, w: 70, h: 120, read: { title: 'Warning', style: 'sign', text: 'STORM STAIR.\n⚡ Glowing rings on the steps mean lightning is about to strike there. Move!\n⚡ After each flash, count. Three counts = about one kilometre.\n🌬 Gusts blow toward the cliff. Brace behind a column (stand still next to one) or keep walking into the wind.' }, draw(c) { rr(c, -30, -110, 60, 40, 4); fs(c, '#e9d6a8'); } },
  ],
  pickups: [coloSecret('storm', 30, 680, 320, { hidden: true }), ...coloCoins('colo_ssc', [[400, 1280], [690, 1160], [1250, 920], [1240, 560], [970, 440], [1300, 160]])],
  hazards: () => [coloBolt(1250, 960, 4.2, 0), coloBolt(970, 480, 3.8, 1.6), coloBolt(1450, 200, 4.6, 2.4), coloDrone(1100, 520, 220, 40, 0.9, 0), coloDrone(800, 300, 180, 30, 1.1, 2)],
  zones: [{ x1: 1150, x2: 1350, y1: 900, y2: 970, enter() { coloCheckpoint(1250, 960); } }, { x1: 880, x2: 1060, y1: 420, y2: 490, enter() { coloCheckpoint(970, 480); } }],
  bg(c) { coloBg2D(c, this, { top: '#2a3050', mid: '#5a6a8a', bot: '#c8a088' }); },
  onEnter() { setMusic('colossus_tense'); COLO.gust = 0; },
  update(dt) {
    // gusts blow toward the cliff edge (left) every few seconds
    COLO.gust += dt; const g = COLO.gust % 6;
    const gusting = g > 4.2 && P.y < 1400;
    if (gusting && !cutActive() && !dlg) { const sheltered = [300, 600, 880, 1150].some((cx) => Math.abs(P.x - (cx + 10)) < 40); if (!sheltered && !P.climb) P.x -= (P.onGround ? 110 : 100) * dt; if (!this._gtold) { this._gtold = true; toast('A gust! Keep walking into the wind.'); } }
    this._gusting = gusting;
    if (P.vy > 1250 && lastEntry.y < 1300) respawn();
  },
  set3d(K) {
    K.sky(['#1e2440', '#4a5a80', '#c89a88']);
    K.water({ x1: -4000, x2: 6000, y: 1700, z1: -9000, z2: -1200, col: '#24507a', amp: 4, deep: '#0c2a48' });
    // the cliff the stair is cut into
    K.extrude({ pts: [[-600, 1500], [-600, 300], [200, 200], [500, 420], [760, 560], [1000, 820], [1180, 1120], [1300, 1500]], d: 160, z: -380, col: '#9a8e78', tex: 'stone', tile: 160 });
    K.extrude({ pts: [[1300, 1500], [1500, 1150], [1700, 1050], [2400, 1100], [2400, 1500]], d: 200, z: -700, col: '#7a7060', tex: 'stone', tile: 160 });
    // each ledge is a marble step jutting from the cliff, with a column to shelter behind
    for (const p of this.plats) { if (p.move) continue; K.box({ x: p.x + p.w / 2, y: p.y + 60, w: p.w, h: 50, d: 160, z: -140, ...coloMar({ col: CC.marbleSh }) }); }
    for (const cx of [310, 610, 890, 1160]) colo3Column(K, cx + 10, [1320, 1200, 1080, 960][[310, 610, 890, 1160].indexOf(cx)], -40, 130, { r: 14 });
    // the pulley: wheel at the top, rope, the rain bucket
    const wheel = K.group({ x: 1470, y: 470, z: -60, dynamic: true }); K.torus({ parent: wheel, x: 0, y: 0, r: 40, t: 6, ...coloB() }); for (let i = 0; i < 4; i++) K.box({ parent: wheel, x: 0, y: 40, w: 6, h: 80, d: 6, ...coloBD(), rz: i * Math.PI / 4 }).position.set(0, 0, 0); this._wheel = wheel;
    K.box({ x: 1470, y: 470, w: 120, h: 14, d: 20, z: -80, col: '#6a4a30' }); K.box({ x: 1530, y: 960, w: 16, h: 500, d: 16, z: -100, col: '#6a4a30', tex: 'planks' });
    const rope = K.group({ x: 0, y: 0, z: 0, dynamic: true }); const r1 = K.cyl({ parent: rope, x: 0, y: 0, r: 2, h: 1, col: '#c9a46a' }); const r2 = K.cyl({ parent: rope, x: 0, y: 0, r: 2, h: 1, col: '#c9a46a' }); const bucket = K.group({ parent: rope, x: 0, y: 0, z: 0, dynamic: true }); K.cyl({ parent: bucket, x: 0, y: 0, r: 26, rt: 30, h: 44, col: '#7a5a3a', tex: 'planks', tile: 30 }); K.cyl({ parent: bucket, x: 0, y: -40, r: 26, h: 4, col: '#5a9ad0', opacity: 0.8 }); this._rope = [r1, r2, bucket];
    // storm clouds, rain, lightning glow
    for (let i = 0; i < 8; i++) colo3Cloud(K, { x: -800 + i * 500, y: 60 + (i % 3) * 60, z: -1600 - (i % 2) * 600, s: 1.8, col: '#6a7090', shade: '#3a4060', drift: 20 });
    K.motes({ x1: -200, x2: 1800, y1: 0, y2: 1500, z1: -300, z2: 200, n: 260, size: 5, col: '#c8d8ff', kind: 'fall', opacity: 0.6 });
    this._leaves = K.motes({ x1: 0, x2: 1600, y1: 100, y2: 1400, z1: -100, z2: 120, n: 50, size: 9, col: '#a9b87c', kind: 'float', opacity: 0.9 });
    this._flashL = K.light({ x: 800, y: 0, z: 400, col: '#cfe0ff', int: 0, dist: 3000 });
    // the temple far above glimpsed at the top
    colo3Colonnade(K, 1150, 1550, 200, -260, 5, 220, { r: 16, pediment: true, pedH: 70 });
    K.lamp({ x: 1120, y: 200, z: -60, h: 120, glass: '#cfe0ff', lightCol: '#cfe0ff' });
    colo3Post(K, 1250, 960, 'Rain Lift', { z: -10 }); colo3Post(K, 225, 1440, '⚠ Storm Stair', { z: -10 });   // 25 to the right: the player arrives at x 120 and covered its left end
  },
  tick3d(t, dt) {
    const lift = this.plats[4];
    if (this._wheel) this._wheel.rotation.z = (lift.y - 780) * 0.02;
    if (this._rope) { const [r1, r2, b] = this._rope; const by = 780 + (780 - lift.y) - 60; r1.position.set(1430, -(470 + lift.y) / 2, -60); r1.scale.y = lift.y - 470; r2.position.set(1510, -(470 + by) / 2, -60); r2.scale.y = Math.max(1, by - 470); b.position.set(1510, -(by + 44), -60); }
    if (this._flashL) this._flashL.intensity = COLO.flash && T - COLO.flash < 0.25 ? 3 : 0;
    if (this._leaves) this._leaves.position.x = this._gusting ? (this._leaves.position.x - dt * 500) % 400 : this._leaves.position.x * 0.98;
  },
  env3d: { sky: ['#1e2440', '#4a5a80', '#c89a88'], fog: ['#4a5070', 1600, 7000], sun: ['#cfd8ff', 1.4, [-0.4, 0.8, 0.5]], hemi: ['#9aa8d8', '#4a4040', 0.9], bloom: [0.5, 0.6, 0.75], grade: { warm: [1.0, 1.0, 1.0], cool: [0.9, 0.96, 1.1] } },
};

// ============================================================
// 11. TEMPLE OF KELAVO — the drum, the Thunder Clap, the call
// ============================================================
function coloDrumTalk() {
  if (F('colo_power')) { say([[null, 'Kelavo’s great drum hums quietly, as if it’s keeping time with your heartbeat.']]); return; }
  const tokens = ['colo_laurel', 'colo_feather', 'colo_pearl'];
  if (!tokens.every(has)) { say([[null, 'A huge bronze drum on the altar, with three hollows in its rim: a laurel, a feather and a pearl.'], ['me', 'I need all three trial tokens.']]); return; }
  if (typeof atlasGate === 'function' && atlasGate('colossus')) return;
  setMusic('colossus_boss');
  cutscene([
    { me: 820 },
    { say: [[null, 'You set the Laurel of Wits, the Feather of Riddles and the Pearl of Courage into the drum’s rim. One by one, they glow.']] },
    { do: () => { tokens.forEach(take); COLO.drum = T; sfx('magic'); } }, { wait: 1.2 },
    { do: () => { COLO.flash = T; flash('#ffffff', 0.9); sfx('zap'); shake(14, 1); } }, { wait: 0.8 }, { sfx: 'bong' },
    { say: [['Kelavo', 'WHO DRUMS ON MY DRUM?', { mood: 'wow' }],
      ['me', 'Um. Me. {name}. Hello… Mister Kelavo?'],
      ['Kelavo', 'A SMALL ONE! WITH WITS, RIDDLES AND COURAGE! HA HA! THE ORACLE SENT YOU. SHE STILL OWES ME A SANDWICH.'],
      ['Kelavo', 'YOU SEEK MY THUNDER, TO CALM MY OLD FRIEND THE WARDEN. GOOD. HE HAS BEEN STOMPING OFF-BEAT ALL WEEK.'],
      ['Kelavo', 'CLAP WITH ME, SMALL ONE! BOOM… ba-BOOM!'],
      () => { grantPower('colo_clap'); setF('colo_power'); snapPhoto('Thunderstruck!', 'colo_p_clap'); }] },
    { wait: 0.6 },
    { say: [['Kelavo', 'PRESS Q TO CLAP. IT STUNS WHAT FLIES AND CRACKS WHAT IS CRACKED. TRY THAT DOOR!'],
      ['Kelavo', 'AND REMEMBER: SEE THE FLASH, COUNT, HEAR THE BOOM. LIGHT IS FAST. I AM… DRAMATIC.']] },
    () => setMusic('colossus'),
  ]);
}
// Clap at the overlook after the Warden has been called: he is still kneeling there, so step back onto his hand.
function coloRejoinWarden() {
  const at = coloFinaleAt(); if (!at) return false;
  COLO.call = COLO.call || T - 10;
  const where = at.scene === 'colo_giant' ? 'The clap rolls out over the island. The Warden’s great hand is still waiting at the edge of the steps, palm up.'
    : at.scene === 'colo_shoulders' ? 'The clap rolls out. The Warden lowers his great hand to the temple steps and lifts you back up to his shoulder.'
      : F('colo_chase') ? 'The clap echoes down the mountain. Far below, the Warden kneels at the foot of the Thousand Steps, waiting for his heart.'
        : 'The clap echoes down the mountain. Below the temple, the Thousand Steps are still crumbling, and Tavia is still running.';
  say([[null, where], ['me', 'Hold on, Old Tam. I’m coming!']], () => goScene(at.scene, at.spawn));
  return true;
}
function coloCallWarden() {
  setF('colo_called_go');
  setMusic('colossus_boss');
  cutscene([
    { me: 1620 }, { face: 'me', dir: 1 },
    { say: [['me', 'Here goes. The biggest clap of my life.']] },
    { do: () => { coloClapFx(); shake(16, 1.2); } }, { wait: 1.0 },
    { do: () => { COLO.call = T; }, cam: 1700, t: 1.0 },
    { say: [[null, 'The thunder rolls across the whole island, over the groves and the village and the sea.'], [null, 'Far below, the Warden stops. He turns his great head. And then he comes.']] },
    { wait: 2.6 },
    { say: [[null, 'The Bronze Warden kneels beside the temple. Slowly, he lowers his enormous hand to the edge of the steps, palm up, like a stair.'],
      ['Tavia Lark', 'What? No no NO! Don’t KNEEL! Bad giant! Bad, bronze, extremely large giant!', { mood: 'angry' }],
      ['Tavia Lark', 'Drones! Stop that kid! Hey! {name}! You were supposed to be a CHEERFUL hero who doesn’t ask questions!'],
      ['me', 'I’m very cheerful. And I’m coming up.']] },
    { card: ['Chapter 4', 'Climb the Giant'] },
    () => { setF('colo_called'); goScene('colo_giant', { x: 200, y: 2140 }); },
  ]);
}
SCENES.colo_stormtemple = {
  id: 'colo_stormtemple', island: 'colossus', name: 'Temple of Kelavo', w: 1800, h: 540, ground: 'tile',
  grounds: [[0, 1800, 460]],
  walls: [{ x1: 1420, x2: 1480, top: 180, cond: () => !F('colo_tempdoor') }],
  exits: { left: { to: 'colo_stormstair', spawn: { x: 1500, y: 200 } } },
  actors: [
    { name: 'Kelavo’s Drum', x: 900, y: 460, w: 220, h: 180, hint: 'Kelavo’s Drum', talk: coloDrumTalk, use(id) { if (['colo_laurel', 'colo_feather', 'colo_pearl'].includes(id)) { coloDrumTalk(); return true; } return false; }, draw(c) { ell(c, 0, -90, 100, 40); fs(c, '#b5803e'); } },
    { name: 'Cracked Door', x: 1450, y: 460, w: 90, h: 280, hint: 'A cracked stone door', cond: () => !F('colo_tempdoor'), talk() { say([[null, 'A stone door, cracked right through, blocks the way to the overlook.'], ['me', F('colo_power') ? 'Time to try the Thunder Clap. Press Q!' : 'I bet the drum is the key to getting through.']]); },
      onPower(id) { if (id !== 'colo_clap') return false; setF('colo_tempdoor'); sfx('crack'); burst(1450, 300, ['#d8cdb4', '#a89a80', '#fff'], 40, 400); shake(12, 0.6); say([['me', 'WHOA. I can do THAT now?!', { mood: 'wow' }], [null, 'The overlook is open. From up there you can see the whole island… and the Warden.']]); return true; }, draw(c) { rr(c, -40, -280, 80, 280, 4); fs(c, '#a89a80'); } },
    { name: 'Echo Stone', x: 280, y: 460, w: 90, h: 120, hint: 'The Echo Stone (relive the chase)', cond: () => coloDone(), talk() { say([[null, 'A smooth stone that hums with the memory of the Thousand Steps. Touch it to run the collapsing stair again (bonus: under 25 seconds).'], { choices: [['Run it!', [() => { COLO.replay = true; goScene('colo_steps', { x: 160, y: 380 }); }]], ['Not now', []]] }]); }, draw(c) { ell(c, 0, -50, 40, 50); fs(c, '#9fb8ff'); } },
  ],
  pickups: [...coloCoins('colo_stc', [[500, 420], [1300, 420], [1700, 420]])],
  hazards: () => (F('colo_power') && !F('colo_called') ? [coloDrone(1100, 260, 260, 40, 1.0, 0), coloDrone(700, 230, 200, 30, 1.3, 1.5)] : []),
  bg(c) { coloBg2D(c, this, { top: '#3a4a7a', mid: '#8aa0c8', bot: '#ffd8a0' }); },
  onEnter() { setMusic('colossus'); if (coloFinaleAt()) COLO.call = COLO.call || T - 10; },   // called already: he waits here, kneeling, hand out
  onPower(id) {
    if (id !== 'colo_clap' || !F('colo_tempdoor') || F('colo_heart_home')) return false;
    if (P.x > 1500) { if (!F('colo_called')) { coloCallWarden(); return true; } return coloRejoinWarden(); }
    if (!this._toldOver) { this._toldOver = true; toast(F('colo_called') ? 'Clap at the overlook (past the broken door) to rejoin the Warden.' : 'Clap at the overlook (past the broken door) to call the Warden.'); }
    return false;
  },
  key3d() { return [F('colo_power'), F('colo_tempdoor'), F('colo_called'), F('colo_boss'), F('colo_heart_home'), coloDone()].join(); },
  set3d(K) {
    colo3Sky(K, this, { sunX: 300, seaY: 1500, cloudY: 160, cloudCol: '#e8e8f8', cloudSh: '#a8b0d0', islands: true, gulls: false });
    for (let i = 0; i < 6; i++) colo3Cloud(K, { x: -400 + i * 500, y: 380 + (i % 2) * 40, z: -900 - (i % 3) * 400, s: 2.2, col: '#f4f4ff', shade: '#c8d0e8', drift: 12 });
    // the summit: a marble platform floating above the clouds, open to the sky
    // (the marble floor is flush with the walking line: its three steps used to rise 32 above it and buried everyone
    // to the neck. The steps now climb behind the walking line, up to the colonnade.)
    K.box({ x: 900, y: 461, w: 1700, h: 2.4, d: 300, z: -80, ...coloMar({ col: CC.marbleSh }) });
    K.box({ x: 900, y: 460, w: 1670, h: 15, d: 130, z: -300, ...coloMar() }); K.box({ x: 900, y: 445, w: 1640, h: 15, d: 96, z: -316, ...coloMar({ col: CC.marbleSh }) });
    colo3Colonnade(K, 200, 1600, 430, -320, 8, 300, { r: 24, pediment: true, pedH: 120, band: '#5a6aa8' });
    colo3Relief(K, 900, 76, -296, 600, 50, 'kelavo-band', (c, w, h) => { c.fillStyle = '#5a6aa8'; c.fillRect(0, 0, w, h); coloText(c, '⚡  SEE THE FLASH · COUNT · HEAR THE BOOM  ⚡', w / 2, h / 2, 20, '#ffe7a0'); });
    for (const cx of [200, 1600]) colo3Column(K, cx, 460, -110, 330, { r: 24 });   // behind the walking line (they stood right on it)
    // Kelavo's Drum: a huge bronze kettle drum with the three token hollows (all of it behind the walking line)
    const dr = K.group({ x: 900, y: 460, z: -160 });
    K.lathe({ parent: dr, pts: [[0, 0], [70, 0], [100, -40], [110, -90], [100, -130], [0, -130]], ...coloB(), seg: 32 });
    K.cyl({ parent: dr, x: 0, y: -128, r: 104, h: 6, col: '#f2e2c0', rough: 0.8, seg: 32 });
    K.torus({ parent: dr, x: 0, y: -132, r: 104, t: 6, ...coloBD(), rx: Math.PI / 2, seg: 32 });
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; K.box({ parent: dr, x: Math.cos(a) * 104, y: -60, z: Math.sin(a) * 104, w: 6, h: 80, d: 6, ...coloBD(), ry: -a }); }
    const lit = F('colo_power');
    [['#4fb06a', -40], ['#9b7bff', 0], ['#62c6c9', 40]].forEach(([col, dx]) => K.sphere({ parent: dr, x: dx, y: -136, z: 96, r: 12, col: lit ? col : '#5a3a20', glow: lit ? 2.6 : 0 }));
    this._drumGlow = K.glow({ x: 900, y: 300, z: 0, r: 200, col: '#ffe08a', opacity: 0, pulse: 0 });
    for (const sx of [760, 1040]) { const st = K.cyl({ x: sx, y: 460, z: -44, r: 5, h: 90, col: '#7a5a3a' }); st.rotation.z = sx < 900 ? 0.6 : -0.6; }
    colo3Brazier(K, 600, 460, -120, { light: true, dist: 520 }); colo3Brazier(K, 1200, 460, -120, { light: true, dist: 520 });
    // the cracked door and the overlook rail
    if (!F('colo_tempdoor')) { K.box({ x: 1450, y: 460, w: 70, h: 290, d: 180, z: -10, col: '#a89a80', tex: 'stone', tile: 60 }); for (let i = 0; i < 6; i++) K.box({ x: 1450 + (i % 2 ? 10 : -8), y: 440 - i * 45, w: 4, h: 60, d: 4, z: 82, col: '#2a2030', rz: i % 2 ? 0.5 : -0.5, cast: false }); }
    else colo3Rocks(K, 1400, 1520, 460, -200, -60, 7, '#a89a80');
    if (coloDone()) { K.sphere({ x: 280, y: 410, z: -70, r: 46, sy: 1.1, col: '#9fb8ff', glow: 0.8, rough: 0.2 }); K.glow({ x: 280, y: 400, z: -40, r: 80, col: '#9fb8ff', opacity: 0.5, pulse: 2 }); }
    // the overlook rail runs along the far edge, between the player and the view (in front, it hid their legs)
    for (let x = 1520; x < 1800; x += 40) K.box({ x, y: 460, w: 10, h: 50, d: 10, z: -70, ...coloMar() }); K.box({ x: 1660, y: 410, w: 290, h: 10, d: 14, z: -70, ...coloMar() });
    K.motes({ x1: 0, x2: 1800, y1: 100, y2: 450, z1: -300, z2: 100, n: 60, size: 6, col: '#e8f0ff', kind: 'float', opacity: 0.5 });
    // the Warden, far below until you call him
    if (F('colo_power') && !F('colo_heart_home')) { const Wd = colo3Colossus(K, { x: 2600, y: 1500, z: -900, s: 1.1, ry: -Math.PI / 2 }); Wd.eyeCol('#ff9a3a', 3.4); Wd.setHeart(false); this._wd = Wd; this._tv = null; if (typeof buildAvatar3D === 'function' && !F('colo_boss')) { const tv = buildAvatar3D(COLO_LOOK.tavia); Wd.body.add(tv.root); tv.root.position.set(190, 430, 20); this._tv = tv; } }
    else this._wd = null;
  },
  tick3d(t, dt) {
    if (this._drumGlow) this._drumGlow.material.opacity = COLO.drum && T - COLO.drum < 4 ? 0.8 * (1 - (T - COLO.drum) / 4) : 0;
    const Wd = this._wd; if (!Wd) return;
    if (this._tv) this._tv.update({ facing: -1, t, dt, seed: 3, mood: COLO.call ? 'angry' : 'smug' });
    if (!COLO.call || !(F('colo_called_go') || F('colo_called'))) { Wd.root.position.set(2600 + Math.sin(t * 0.2) * 300, -1500, -900); Wd.walk(t, 0.5); Wd.root.rotation.y = Math.cos(t * 0.2) > 0 ? Math.PI / 2 : -Math.PI / 2; return; }
    const k = clamp((T - COLO.call) / 3, 0, 1), e = 1 - Math.pow(1 - k, 3);
    Wd.root.position.set(lerp(2600, 2050, e), -lerp(1500, 1350, e), lerp(-900, -500, e)); Wd.root.rotation.y = lerp(Wd.root.rotation.y, -0.4, Math.min(1, dt * 2));
    if (k < 1) Wd.walk(t, 1); else { Wd.idle(t); Wd.armL.rotation.z = -1.1; Wd.armL.rotation.x = -0.6; Wd.head.rotation.x = 0.3; }
  },
  env3d: { sky: ['#4a5a9a', '#9ab0e0', '#ffe0b0'], fog: ['#dfe4f4', 2200, 9000], sun: ['#fff0d0', 3.2, [-0.5, 0.7, 0.5]] },
};

// ============================================================
// FINALE helpers
// ============================================================
// remove the floor slabs the engine built from `grounds` (scenes that draw their own floors)
function colo3DropGrounds() { for (const m of R3.root.children.slice()) if (m.isMesh) R3.root.remove(m); }
// camera pull-back for big reveals (blends the 3D camera out along z, then back)
function colo3CamPull(cx, cy, kMax) {
  const k = COLO.camPull; if (k <= 1.001) return;
  const b = clamp((k - 1) / (kMax - 1), 0, 1), cam3 = R3.camera, p = cam3.position;
  const x = lerp(p.x, cx, b), y = lerp(p.y, -cy, b), z = R3.D * k;
  cam3.position.set(x, y, z); cam3.lookAt(x, y, 0);
}
function coloCamTick(dt) { COLO.camPull += (COLO.camPullTo - COLO.camPull) * Math.min(1, dt * 1.4); }
// a bronze ledge bolted to the giant (platform look; top surface stays at local y 0)
// (a ledge low enough to walk under is built behind the walking line, so it never slices the head of whoever is below)
function coloBronzePlat(K, p) {
  const lo = p.low3d, d = lo ? 44 : 90, z = lo ? -27 : 0;
  K.box({ x: p.w / 2, y: 18, w: p.w, h: 18, d, z, ...coloB({ col: '#c08a44' }), r: 4 });
  K.box({ x: p.w / 2, y: 30, w: p.w - 16, h: 12, d: lo ? 36 : 70, z: lo ? -30 : -14, ...coloBD(), r: 3 });
  for (let x = 12; x < p.w - 6; x += 30) K.sphere({ x, y: 9, z: z + d / 2 - 1, r: 3.2, col: CC.gold, metal: 0.8, rough: 0.3 });
  K.box({ x: p.w / 2, y: 44, w: p.w * 0.5, h: 16, d: 40, z: -40, ...coloBD(), r: 4 });
}
function coloGiantPlat(x, y, w, extra = {}) { return { x, y, w, s: 'brass', model3d: coloBronzePlat, ...extra }; }

// ============================================================
// 12. CLIMBING TAMBERON
// ============================================================
SCENES.colo_giant = {
  id: 'colo_giant', island: 'colossus', name: 'Climbing the Warden', w: 1400, h: 2200, ground: 'tile', noPet: false,
  grounds: [[0, 1400, 2140]],
  plats: [
    coloGiantPlat(760, 2040, 200), coloGiantPlat(900, 1920, 150), coloGiantPlat(720, 1800, 160), coloGiantPlat(520, 1690, 160),
    coloGiantPlat(700, 1570, 150, { move: { ax: 130, ay: 0, spd: 0.8, ph: 0 } }),
    coloGiantPlat(520, 1450, 170), coloGiantPlat(560, 1330, 420), coloGiantPlat(880, 1090, 160), coloGiantPlat(660, 980, 160), coloGiantPlat(460, 870, 160),
    coloGiantPlat(620, 760, 140, { move: { ax: 0, ay: 10, spd: 1.6, ph: 0 } }), coloGiantPlat(420, 650, 150), coloGiantPlat(590, 540, 160),
  ],
  walls: [{ x1: 860, x2: 890, top: 1110, bot: 1330, cond: () => !F('colo_belt') }],
  ladders: [{ x: 945, top: 1090, bot: 1330, style: 'metal' }, { x: 700, top: 380, bot: 540, style: 'metal' }],
  actors: [
    { name: 'Cracked Plate', x: 875, y: 1330, w: 70, h: 220, hint: 'A cracked bronze plate', cond: () => !F('colo_belt'), talk() { say([[null, 'A dented bronze plate, cracked right through, blocks the way to the ladder.'], ['me', 'Thunder Clap time. Press Q!']]); },
      onPower(id) { if (id !== 'colo_clap') return false; setF('colo_belt'); sfx('crack'); burst(875, 1220, [CC.bronze, CC.gold, '#fff'], 30, 340); shake(8, 0.5); return true; }, draw(c) { rr(c, -15, -220, 30, 220, 4); fs(c, '#b5803e'); } },
  ],
  pickups: [...coloCoins('colo_gc2', [[860, 2000], [780, 1290], [500, 610]]), coloSecret('heartplate', 40, 700, 700, { hidden: true })],
  hazards: () => [
    dropper(800, 380, 1060, 1.6, (c) => { circ(c, 0, 0, 12); fs(c, '#c9a24a'); }, 0),
    dropper(560, 380, 840, 1.9, (c) => { circ(c, 0, 0, 12); fs(c, '#c9a24a'); }, 1.4),
    coloDrone(640, 1000, 200, 40, 0.8, 0), coloDrone(560, 700, 160, 30, 1.0, 2),
  ].map((h, i) => (i < 2 ? Object.assign(h, { model3d(K) { const g = K.group({ x: 0, y: 0, z: 0, dynamic: true }); K.cyl({ parent: g, x: 0, y: 16, r: 8, h: 32, ...coloB({ col: '#c9a24a' }) }); K.cone({ parent: g, x: 0, y: 30, r: 10, h: 14, ...coloBD(), rx: Math.PI }); K.sphere({ parent: g, x: 0, y: -18, r: 10, ...coloBD() }); return (t) => { g.rotation.y = t * 4; }; } }) : h)),
  zones: [
    { x1: 520, x2: 680, y1: 1620, y2: 1700, enter() { coloCheckpoint(600, 1690); } },
    { x1: 560, x2: 860, y1: 1260, y2: 1340, enter() { coloCheckpoint(700, 1330); } },
    { x1: 460, x2: 620, y1: 800, y2: 880, enter() { coloCheckpoint(540, 870); } },
    { x1: 640, x2: 760, y1: 300, y2: 420, enter() { if (!F('colo_climbed')) { setF('colo_climbed'); goScene('colo_shoulders', { x: 160, y: 420 }); } else goScene('colo_shoulders', { x: 160, y: 420 }); } },
  ],
  bg(c) { coloBg2D(c, this, { top: '#3a7ad0', mid: '#9ed2f2', bot: '#ffe2a8' }); },
  onEnter() {
    setMusic('colossus_boss'); COLO.camPull = 1; COLO.camPullTo = 1;
    if (!F('colo_giant_intro')) {
      setF('colo_giant_intro');
      cutscene([
        { do: () => { COLO.camPullTo = 3.8; } }, { wait: 2.4 },
        { say: [[null, 'Up close, the Warden is a mountain of bronze: plates and straps and rivets as big as your head. He holds very still for you. Mostly.'],
          ['Tavia Lark', 'You’ll NEVER make it up here! He sways! There are drones! I’m dropping bolts!', { mood: 'angry' }],
          ['me', 'Then I’ll climb carefully.']] },
        { do: () => { COLO.camPullTo = 1; snapPhoto('Climb every bronze-tain!', 'colo_p_climb'); } }, { wait: 1.4 },
        { say: [[null, 'Climb the straps and plates. Thunder Clap (Q) stuns drones and breaks cracked bronze. Falling sends you back to your last good ledge.']] },
      ]);
    }
  },
  update(dt) { if (coloFinaleFix('colo_giant')) return; if (P.vy > 1250 && !fade.dir) respawn(); },
  set3d(K) {
    colo3Sky(K, this, { sunX: 300, seaY: 2600, cloudY: 1000, islands: true });
    for (let i = 0; i < 4; i++) colo3Cloud(K, { x: -600 + i * 650, y: 1500 + (i % 3) * 200, z: -1500 - (i % 2) * 700, s: 2.4, col: '#fffaf0', shade: '#f0dcc0', drift: 10 });
    // the world slides past behind the walking giant
    const world = K.group({ x: 0, y: 0, z: 0, dynamic: true });
    K.into(world, () => {
      K.hills({ x1: -4000, x2: 7000, y: 2400, z: -3200, h: 300, amp: 200, freq: 8, seed: 5, col: '#c9b27a' });
      colo3HillTown(K, -600, 2280, -2700, 12, 4);
      colo3Colonnade(K, -900, -300, 2140, -1500, 5, 280, { r: 22, pediment: true });
    });
    this._world = world;
    // courtyard floor (the temple steps) under the giant's feet
    K.box({ x: 700, y: 2300, w: 2600, h: 160, d: 900, z: -200, ...coloMar({ col: CC.marbleSh, tile: 200 }) });
    // the giant himself, standing, rooted at the play plane
    const Wd = colo3Colossus(K, { x: 700, y: 2140, z: -300, s: 2.0 }); Wd.eyeCol('#ff9a3a', 3.4); Wd.setHeart(false);
    this._wd = Wd;
    // the swinging bronze medallion that carries the moving ledge
    const med = K.group({ x: 0, y: 0, z: 0, dynamic: true }); const ch1 = K.cyl({ parent: med, x: 0, y: 0, r: 4, h: 1, ...coloBD() }); this._med = [med, ch1];
    // the cracked plate across the belt
    if (!F('colo_belt')) { K.box({ x: 875, y: 1330, w: 34, h: 220, d: 120, z: 0, ...coloB({ col: '#a8743a' }), r: 3 }); for (let i = 0; i < 4; i++) K.box({ x: 875 + (i % 2 ? 6 : -6), y: 1300 - i * 50, w: 3, h: 50, d: 3, z: 62, col: '#2a1a10', rz: i % 2 ? 0.5 : -0.5, cast: false }); }
    K.motes({ x1: 0, x2: 1400, y1: 200, y2: 2100, z1: -200, z2: 200, n: 80, size: 7, col: '#fff3c4', kind: 'float', opacity: 0.5 });
    K.light({ x: 700, y: 760, z: 200, col: '#ffcf8a', int: 0.8, dist: 900 });
  },
  tick3d(t, dt) {
    coloCamTick(dt);
    const Wd = this._wd; if (Wd) { Wd.idle(t); Wd.body.position.y = 470 + Math.sin(t * 1.6) * 5; Wd.head.rotation.y = Math.sin(t * 0.5) * 0.3; Wd.armR.rotation.z = Math.sin(t * 0.9) * 0.08; Wd.armL.rotation.z = -Math.sin(t * 0.9) * 0.08; }
    if (this._world) this._world.position.x = Math.sin(t * 0.15) * 260;
    const mp = this.plats[4]; if (this._med) { const [g, ch] = this._med; const ax = 820, ay = 540; ch.position.set((ax + mp.x + mp.w / 2) / 2, -(ay + mp.y) / 2, -40); ch.scale.y = Math.hypot(mp.x + mp.w / 2 - ax, mp.y - ay); ch.rotation.z = Math.atan2(mp.x + mp.w / 2 - ax, mp.y - ay); }
    colo3CamPull(700, 1120, 3.8);
  },
};

// ============================================================
// 13. ON THE WARDEN'S SHOULDERS — bell road or action challenge
// ============================================================
// Tavia's souvenir bells compete with the four bells on the sea road.
// Each real lever reuses the moment rule from the Balance Gate. There is
// one safe assignment of the four owls. No part of the puzzle needs sound.
function coloCausewayPuzzle() {
  const arms = [2, 3, 3, 4], town = [4, 2, 9, 5], places = ['Kip’s cart', 'the school', 'the bakery', 'the baths'];
  const pull = (st, i) => st.owls[i] * arms[i], safe = (st, i) => pull(st, i) > town[i];
  const X = (i) => 147 + 155 * i;
  const next = (st) => 'Step ' + (st.steps + 1) + ' heads for ' + (safe(st, st.steps) ? 'a stone. Ring when ready.' : places[st.steps] + '! Change the weights.');
  function choose(st, i) {
    if (st.steps === 4) return;
    if (i === 4) {
      st.sel = -1;
      const k = st.steps;
      if (!safe(st, k)) {
        st.msg = pull(st, k) === town[k] ? 'A tie! Neither bell can swing. Give the sea bell more pull.' : 'Too close to ' + places[k] + '! A heavier owl could pull the sea bell down.';
        sfx('wrong'); return;
      }
      st.steps++; st.move = st.time; sfx('bong');
      st.msg = st.steps === 4 ? 'The old bridge rises. Four rooftops still have roofs!' : next(st);
      return;
    }
    if (st.sel === i) { st.sel = -1; st.msg = next(st); return; }
    if (st.sel < 0) {
      st.sel = i; st.msg = 'Swap owl ' + st.owls[i] + ' with another. A longer arm gives it more pull.'; sfx('tick'); return;
    }
    const k = st.sel;
    [st.owls[k], st.owls[i]] = [st.owls[i], st.owls[k]];
    st.steps = Math.min(st.steps, i, k);
    st.move = -10; st.sel = -1; st.msg = next(st); sfx('lever');
  }
  return {
    title: 'The bells of the sea road', w: 720, h: 444, solveDelay: 1450,
    hint: 'Swap owls by tapping or pressing 1–4. Weight × arm length must beat each town bell. Space rings. Swapping an earlier step rewinds it.',
    init: () => ({ owls: [1, 2, 3, 4], steps: 0, sel: -1, time: 0, move: -10, msg: 'Keep all four steps on stone. Tam follows the bell with more pull.' }),
    click(x, y, st) {
      for (let i = 0; i < 4; i++) if (inRect(x, y, X(i) - 70, 66, 140, 304)) return choose(st, i);
      if (inRect(x, y, 506, 375, 200, 58)) choose(st, 4);
    },
    key(code, st) {
      if (/^Digit[1-4]$/.test(code)) choose(st, Number(code.slice(-1)) - 1);
      if (code === 'Enter' || code === 'Space') choose(st, 4);
    },
    check: (st) => st.steps === 4,
    draw(c, st, t) {
      st.time = t;
      panelBg(c, 720, 444, ['#62bbdf', '#ffe6b1', '#fd9072']);
      circ(c, 516, 67, 50); fs(c, '#fff2c5', 6, '#ffdc90');
      for (let k = 0; k < 16; k++) {
        const x = k * 53 - 50, y = 103 + 22 * Math.sin(k * 2.8);
        c.fillStyle = '#5d9399'; circ(c, x, y + 40, 78); c.fill();
        c.fillStyle = '#91ad82'; circ(c, x, y + 40, 65); c.fill();
      }
      c.fillStyle = vgrad(c, 138, 280, ['#58c5c6', '#2367a0']); c.fillRect(0, 138, 720, 160);
      for (let k = 0; k < 65; k++) {
        c.fillStyle = 'rgba(255,255,255,.34)'; c.fillRect((k * 137 + t * 13) % 760 - 32, 139 + k * 47 % 141, k % 2 ? 38 : 19, 2);
      }
      c.fillStyle = '#2e2340'; c.fillRect(0, 0, 720, 43); c.fillRect(0, 284, 720, 160);
      coloText(c, 'TOWN  /  red bells', 105, 22, 17, '#ffb69b');
      coloText(c, 'SEA ROAD  /  blue bells', 367, 22, 17, '#96f5ef');
      coloText(c, 'STONES   ' + st.steps + ' / 4', 621, 22, 17, '#fff3cf');
      const bridge = Math.max(0, Math.min(1, (t - st.move) * 2));
      for (let i = 0; i < 4; i++) {
        const x = X(i), wet = safe(st, i), col = wet ? '#94f3e1' : '#ff9c87';
        const lift = i < st.steps ? (i === st.steps - 1 ? bridge : 1) : 0;
        if (lift > 0) {
          c.save(); c.beginPath(); c.rect(0, 44, 720, 238); c.clip();
          rr(c, x - 156, 277 - lift * 52, 156, 69, 6); fs(c, '#ddbd86', 2);
          c.fillStyle = '#29597e'; c.beginPath(); c.arc(x - 78, 327 - lift * 46, 41, Math.PI, 2 * Math.PI); c.fill(); c.restore();
        }
        for (let k = -1; k <= 1; k++) {
          const left = x + k * 36 - 19, top = 73 + (k + i) % 3 * 8;
          rr(c, left, top, 38, 136 - top, 3); fs(c, '#fff4da', 2);
          c.beginPath(); c.arc(left + 19, top, 19, Math.PI, 2 * Math.PI); fs(c, k === 0 ? '#c04e3e' : '#3078ad', 2);
          c.fillStyle = '#7b4a42'; c.fillRect(left + 8, top + 8, 9, 11); c.fillRect(left + 24, top + 8, 6, 11);
        }
        rr(c, x - 65, 128, 130, 14, 6); fs(c, '#d5af72');
        rr(c, x - 54, 224, 108, 47, 11); fs(c, '#9b7355'); ell(c, x, 226, 55, 16); fs(c, '#f3dbac');
        const targetY = wet ? 226 : 119;
        c.strokeStyle = col; c.lineWidth = 5; c.setLineDash([7, 5]); c.beginPath();
        c.moveTo(i ? X(i - 1) + 16 : 44, 226); c.lineTo(x - 25, targetY); c.stroke(); c.setLineDash([]);
        if (i >= st.steps) {
          const bell = (y, weight, paint, selected) => {
            c.save(); c.translate(x, y); if (selected && i === st.steps) c.rotate(0.1 * Math.sin(5 * t));
            circ(c, 0, -24, 6); fs(c, '#efbd54'); circ(c, 0, 15, 8); fs(c, '#8b522e');
            c.beginPath(); c.moveTo(-29, 15); c.lineTo(-21, 5); c.bezierCurveTo(-21, -34, 21, -34, 21, 5); c.lineTo(29, 15); c.closePath(); fs(c, paint, 3, selected ? '#fffbea' : INK);
            coloText(c, String(weight), 0, -1, 19, '#fffdf1'); c.restore();
          };
          bell(113, town[i], '#ac372e', !wet); bell(221, pull(st, i), '#126380', wet);
        }
        rr(c, x - 68, 289, 136, 76, 11); fs(c, st.sel === i ? '#ffcf60' : '#ffe9bf', 3, st.sel === i ? '#fff' : '#6b4a40');
        c.save(); c.translate(x - 39, 337); c.scale(0.72, 0.72); coloOwlWeight(c, 0, 0, st.owls[i]); c.restore();
        coloText(c, 'arm ' + arms[i], x + 20, 308, 15, '#704637');
        coloText(c, st.owls[i] + ' × ' + arms[i] + ' = ' + pull(st, i), x + 18, 333, 17);
        coloText(c, wet ? 'STONE' : pull(st, i) === town[i] ? 'TIE' : 'TOWN', x + 17, 353, 13, wet ? '#096052' : '#a33434');
      }
      const a = st.steps - 1, from = a <= 0 ? 38 : X(a - 1);
      const gx = st.steps ? from + (X(a) - from) * bridge : 38, hop = Math.sin(Math.PI * bridge);
      ell(c, gx, 228, 32, 8); c.fillStyle = 'rgba(43,29,57,.35)'; c.fill();
      c.save(); c.translate(gx, 227 - 31 * hop); c.rotate(-0.16 * hop); coloPanelGiant(c, 0, 0, 0.59, '#ffdc6b', false); c.restore();
      if (hop > 0.05) for (let k = 0; k < 8; k++) { circ(c, gx - 22 - k * 6, 223 - 24 * hop * Math.sin(k), 3); c.fillStyle = '#c7ffff'; c.fill(); }
      c.fillStyle = '#2e2340'; c.fillRect(0, 369, 720, 75);
      c.fillStyle = '#fff6e0'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.font = '800 17px Nunito, sans-serif';
      wrapText(c, st.msg, 470).forEach((line, i) => c.fillText(line, 19, 393 + i * 21));
      pzButton(c, 506, 375, 200, 58, st.steps === 4 ? 'Home!' : 'Ring bell ' + (st.steps + 1), st.steps < 4 && safe(st, st.steps));
    },
    onSolve() {
      COLO.boss.phase = 4; COLO.boss.barricade = false; setMusic('colossus_tense');
      cutscene([
        { do: () => { shake(8, 0.6); COLO.camPullTo = 1.9; }, sfx: 'thud', wait: 0.8 },
        { say: [['Tavia Lark', 'That’s the old sea road! You’re a mile off the printed itinerary!'],
          [null, 'With each footfall a new arch rises from the waves. Below you, Kip pushes his cart across the bridge.'],
          ['me', 'First crossing in three hundred years. I’d buy a ticket for that.'],
          ['Tavia Lark', '…I could sell a SEASON PASS. Hold my bag.']] },
        { do: () => { give('colo_heart'); sparkle(P.x, P.y - 70, '#ffdb4c', 20); }, sfx: 'get', wait: 0.5 },
        { say: [['me', 'The heart!'], ['Tavia Lark', 'Oh dear. How very careless of me.'],
          [null, 'A skiff sweeps Tavia away. She’s already printing new postcards. Tam lowers you gently to the foot of the steps.']] },
        { photo: 'The long way home' },
        () => { setF('colo_bellwalk'); setF('colo_boss'); setF('colo_chase'); badge('colo_nohit'); goScene('colo_steps', { x: 4180, y: 780 }); },
      ]);
    },
  };
}
function coloBellOffer() {
  if (F('colo_boss') || COLO.boss?.phase || cutActive() || modalOpen() || dlg) return;
  let race = false;
  say([{ choices: [
    ['Lead Tam over the sea road. (Bell puzzle)', []],
    ['Take the satchel and run. (Action)', [() => { race = true; }]],
  ] }], () => {
    if (!race) return openPuzzle(coloCausewayPuzzle());
    COLO.boss.phase = 1; bossBar({ name: 'Tavia Lark, Tour Director', max: 3, col: '#62c6c9' });
    coloCheckpoint(160, 420); toast('Walk into the wind and Thunder Clap (Q) near both gust fans!');
  });
}

function coloBossReset() {
  COLO.boss = { phase: 0, fans: [{ x: 1010, y: 420, hp: 1 }, { x: 800, y: 230, hp: 1 }], barricade: true, fireT: 2, hit: false, droneT: 0 };
  hazards = hazards.filter((h) => !h.bossDrone); projectiles = [];
}
function coloBossStart() {
  coloBossReset();
  cutscene([
    { do: () => { COLO.camPullTo = 1.9; } }, { wait: 1.6 },
    { say: [['Tavia Lark', 'Well, well, WELL. Look who climbed a giant. Legend-tastic. Truly. I’d give you five stars.', { mood: 'smug' }],
      ['me', 'Give back the heart-stone, Tavia.'],
      ['Tavia Lark', 'I spent my life showing people sleeping statues. They look once. They yawn. Then they buy lunch somewhere else.'],
      ['Tavia Lark', 'Today they queued at dawn. I even have a waiting list!'],
      ...(has('colo_olive_token') ? [['me', 'I brought you a map, Tam. Listen. Can you hear the spring?'],
        [null, 'You tuck the little seed behind his ear. One enormous foot stops in midair.'],
        ['me', 'He’s looking for his orchard. Your tour is standing in it.']] : [['me', 'He wants his heart back, Tavia.']]),
      ['Tavia Lark', 'In a moment the bells will ring. Have your cameras ready. The bakery goes third!'],
      ['me', 'The old sea bells. If I can make them pull harder than her bells…'],
      ['Tavia Lark', 'Step away from those owls, assistant. Unless you fancy a race through my gust fans?']] },
    { do: () => { COLO.camPullTo = 1; } },
  ], coloBellOffer);
}
function coloBossFanBreak(i) {
  const B = COLO.boss; if (!B || B.phase !== 1 || !B.fans[i].hp) return false;
  B.fans[i].hp = 0; sfx('crack'); burst(B.fans[i].x, B.fans[i].y - 40, [CC.bronze, '#5a6274', '#fff'], 24, 320);
  if (B.fans.every((f) => !f.hp)) { bossHit(1); say([['Tavia Lark', 'My FANS! Those were RENTALS!', { mood: 'angry' }], ['Tavia Lark', 'Fine. Drones! Swarm formation! …Please.']], () => coloBossPhase2()); }
  else say([['Tavia Lark', 'Hey! One fan is plenty. Don’t you dare break the other one.']]);
  return true;
}
function coloBossDrone(k) {
  return { bossDrone: true, x: 1300, y: 260, stun: 0, k, t: k * 0.4, powerRange: 340,
    update(dt) {
      const B = COLO.boss; if (!B || B.phase !== 2) return;
      if (this.stun > 0) { this.stun -= dt; this.y = Math.min(this.y + 160 * dt, 440); return; }
      this.t += dt; const cyc = this.t % 4.4, a = this.k * 2.09 + this.t * 1.5;
      let tx, ty;
      if (cyc < 1.6) { tx = 1300 + Math.cos(a) * 80; ty = 240 + Math.sin(a) * 30; }
      else if (cyc < 3.6) { tx = P.x + Math.cos(a) * 110; ty = P.y - 90 + Math.sin(a) * 50; }
      else { tx = 1300; ty = 240; }
      this.x += (tx - this.x) * Math.min(1, dt * 3.2); this.y += (ty - this.y) * Math.min(1, dt * 3.2);
      if (hitCircle(this.x, this.y, 18)) hurt(this.x, 0.8);
    },
    onPower(id) { if (id !== 'colo_clap') return false; this.stun = 3.2; sfx('zap'); sparkle(this.x, this.y, '#ffe27a', 8); return true; },
    draw(c) { circ(c, this.x, this.y, 16); fs(c, '#a98a52'); },
    model3d(K, h) { return colo3Drone(K, h); },
  };
}
function coloBossPhase2() {
  const B = COLO.boss; B.phase = 2;
  for (let k = 0; k < 3; k++) hazards.push(coloBossDrone(k));
  toast('Stun all three drones with ONE clap, while they swoop at you!');
}
function coloBossPhase3() {
  const B = COLO.boss; B.phase = 3; B.fireT = 1.2;
  hazards = hazards.filter((h) => !h.bossDrone);
  coloCheckpoint(700, 500);
  say([['Tavia Lark', 'Okay, okay! Plan C: hide behind something very, very solid. And throw harpoons. Tour’s almost over, folks!', { mood: 'angry' }]]);
  toast('Jump the harpoons, get close to the cracked barricade, and CLAP!');
}
function coloBossBarricade() {
  const B = COLO.boss; if (!B || B.phase !== 3 || !B.barricade) return false;
  B.barricade = false; B.phase = 4; projectiles = []; sfx('crack'); shake(12, 0.7); burst(1200, 330, [CC.bronze, CC.gold, '#fff'], 40, 400);
  bossHit(1); bossBar(null); if (!B.hit) badge('colo_nohit');
  setMusic('colossus_tense');
  cutscene([
    { me: 1180 },
    { say: [[null, 'The barricade bursts apart. You grab the satchel strap. Tavia grabs the other strap.'],
      ['Tavia Lark', 'Let GO! It’s MINE! Well, I RENTED it! Technically it’s the GIANT’S, but—'],
      [null, 'All the dust from the fight drifts up into the Warden’s enormous bronze nose.'],
      ['me', 'Uh-oh.']] },
    { do: () => { COLO.sneeze = T; sfx('whoosh'); shake(18, 1.2); flash('#fff', 0.8); } }, { wait: 1.1 },
    { say: [[null, 'AAAH-CHOOOOM! The whole giant lurches sideways and slams into the old Storm Temple. Tavia sails off his shoulder, satchel and all, onto the top of the Thousand Steps.'],
      ['Tavia Lark', 'HA! Bless you, big guy! Toodles, assistant!'],
      [null, 'With a deep, groaning CRACK, the ancient steps begin to fall apart.']] },
    () => { setF('colo_boss'); goScene('colo_steps', { x: 160, y: 380 }); },
  ]);
  return true;
}
SCENES.colo_shoulders = {
  id: 'colo_shoulders', island: 'colossus', name: 'The Warden’s Shoulders', w: 1600, h: 540, ground: 'brass', floorZ: [-200, 120],
  grounds: [[60, 620, 420, 'brass'], [620, 980, 500, 'brass'], [980, 1540, 420, 'brass']],
  plats: [{ x: 720, y: 230, w: 160, s: 'brass', model3d: coloBronzePlat }, { x: 640, y: 360, w: 90, s: 'brass', model3d: coloBronzePlat }],
  walls: [{ x1: 1180, x2: 1220, top: 270, cond: () => !!(COLO.boss && COLO.boss.barricade && COLO.boss.phase >= 1) }],
  actors: [
    { name: 'Sea Bell Rack', x: 258, y: 420, w: 110, h: 140, hint: 'Choose a way to stop the tour', cond: () => !F('colo_boss') && !COLO.boss?.phase, talk: coloBellOffer,
      model3d(K) {
        for (const x of [-55, 55]) K.cyl({ x, y: 0, z: -48, h: 125, r: 5, col: CC.bronze, metal: 0.8 });
        K.box({ x: 0, y: -119, z: -48, w: 137, h: 10, d: 24, col: CC.gold, metal: 0.8, r: 4 });
        for (const x of [-30, 30]) {
          K.lathe({ x, y: -66, z: -48, pts: [[0, -50], [10, -50], [16, -40], [20, -15], [26, 0], [0, 0]], col: x < 0 ? '#f05a43' : '#41a6cf', glow: 0.3, metal: 0.5 });
          K.sphere({ x, y: -64, z: -48, r: 7, col: CC.gold, metal: 0.7 });
        }
        K.glow({ x: 0, y: -100, z: -30, r: 90, col: '#ffe49a', pulse: 2, opacity: 0.5 });
      },
      draw(c) { for (const x of [-25, 25]) { rr(c, x - 22, -102, 44, 54, 12); fs(c, x < 0 ? '#ee614b' : '#41a6cf'); } } },
    { name: 'Tavia Lark', x: 1350, y: 420, look: COLO_LOOK.tavia, voice: 1.2, cond: () => !F('colo_boss') && !(COLO.boss && COLO.boss.phase >= 4 && COLO.sneeze && T - COLO.sneeze > 0.6), talk() { if (!COLO.boss?.phase) return coloBellOffer(); say([['Tavia Lark', ['No refunds!', 'Stay with the flag! …No, wait, DON’T.', 'Do you know how hard it is to find good help?'][Math.floor(T) % 3], { mood: 'smug' }]]); } },
    { name: 'Gust Fan', x: 1010, y: 420, w: 80, h: 120, hint: 'A brass gust fan', cond: () => COLO.boss && COLO.boss.phase === 1 && COLO.boss.fans[0].hp > 0, talk() { say([['me', 'It’s blowing me back! Get close and Thunder Clap it (Q).']]); }, onPower(id) { return id === 'colo_clap' && coloBossFanBreak(0); }, powerRange: 340, draw(c) { circ(c, 0, -60, 40); fs(c, '#a98a52'); } },
    { name: 'High Gust Fan', x: 800, y: 330, w: 80, h: 110, hint: 'A brass gust fan', cond: () => COLO.boss && COLO.boss.phase === 1 && COLO.boss.fans[1].hp > 0, talk() { say([['me', 'Another fan, up on his helmet crest. A clap from right underneath should reach it.']]); }, onPower(id) { return id === 'colo_clap' && coloBossFanBreak(1); }, powerRange: 340, draw(c) { circ(c, 0, -60, 40); fs(c, '#a98a52'); } },
    { name: 'Cracked Barricade', x: 1200, y: 420, w: 70, h: 160, hint: 'A cracked bronze barricade', cond: () => COLO.boss && COLO.boss.phase === 3 && COLO.boss.barricade, talk() { say([['me', 'Cracked bronze. One good clap!']]); }, onPower(id) { return id === 'colo_clap' && coloBossBarricade(); }, powerRange: 360, draw(c) { rr(c, -20, -150, 40, 150, 4); fs(c, '#b5803e'); } },
  ],
  bg(c) { coloBg2D(c, this, { top: '#2f7ad8', mid: '#9ed2f2', bot: '#ffffff' }); },
  onEnter() { setMusic('colossus_boss'); COLO.camPull = 1; COLO.camPullTo = 1; COLO.sneeze = 0; if (!F('colo_boss')) { coloBossReset(); storyLater(0.6, () => { if (scene?.id === 'colo_shoulders' && !cutActive() && !dlg && !modalOpen() && !COLO.boss?.phase && !F('colo_boss')) coloBossStart(); }); } },
  onExit() { bossBar(null); hazards = []; projectiles = []; },
  update(dt) {
    if (coloFinaleFix('colo_shoulders')) return;
    const B = COLO.boss; if (!B || F('colo_boss')) return;
    if (P.hurtT > 1.15) B.hit = true;
    if (B.phase === 1) for (const f of B.fans) if (f.hp && P.x < f.x && P.x > f.x - 760 && Math.abs((P.y - 50) - (f.y - 60)) < 170) { P.x -= 170 * dt; if (Math.random() < 0.3) particles.push({ x: f.x - 40, y: f.y - 60 + (Math.random() - 0.5) * 80, vx: -500, vy: 0, g: 0, life: 0.6, t: 0, col: 'rgba(255,255,255,.7)', r: 3 }); }
    if (B.phase === 2) { const ds = hazards.filter((h) => h.bossDrone); if (ds.length === 3 && ds.every((d) => d.stun > 0)) { burst(1300, 300, ['#ffd25a', '#5a6274', '#fff'], 40, 400); sfx('crack'); bossHit(1); say([[null, 'The three dizzy drones spin into each other and crash in a heap of brass.'], ['Tavia Lark', 'NOOO! They were a matching set!', { mood: 'angry' }]], coloBossPhase3); B.phase = 2.5; } }
    if (B.phase === 3) { B.fireT -= dt; if (B.fireT <= 0) { B.fireT = 1.7; sfx('whoosh'); projectiles.push({ x: 1160, y: 384, vx: -430, vy: 0, update(d, p) { p.x += p.vx * d; if (hitCircle(p.x, p.y, 12)) { hurt(p.x, 0.8); p.dead = true; } if (p.x < -60) p.dead = true; }, draw(c, p) { c.strokeStyle = '#8a6a4a'; c.lineWidth = 4; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x + 50, p.y); c.stroke(); c.beginPath(); c.moveTo(p.x - 12, p.y); c.lineTo(p.x, p.y - 8); c.lineTo(p.x, p.y + 8); c.closePath(); fs(c, '#c9a24a'); } }); } }
    if (P.y > 640 && !fade.dir) respawn();
  },
  set3d(K) {
    colo3DropGrounds();
    K.sky(['#2f7ad8', '#8cc8f0', '#ffffff']);
    K.sun({ x: 300, y: 60, z: -9000, r: 64, col: '#fff4d2', halo: '#ffd48a' });
    // far, far below: clouds, the island, the sea
    for (let i = 0; i < 10; i++) colo3Cloud(K, { x: -1200 + i * 420, y: 700 + (i % 3) * 120, z: -700 - (i % 4) * 500, s: 2.6, col: '#ffffff', shade: '#e8e0d8', drift: 18 });
    K.water({ x1: -6000, x2: 8000, y: 2200, z1: -9000, z2: -1000, col: '#1f7fc4', amp: 3, deep: '#0c3f72' });
    K.hills({ x1: -3000, x2: 5000, y: 2200, z: -4000, h: 300, amp: 260, freq: 5, seed: 3, col: '#c9b27a' });
    // the Storm Temple's roof just below, to the right
    colo3Colonnade(K, 1700, 2300, 900, -400, 5, 260, { r: 20, pediment: true });
    // the Warden's shoulders, collar and helmet (the gameplay floors sit on them)
    const B_ = coloB(), D_ = coloBD();
    for (const [x1, x2, y] of this.grounds) { K.box({ x: (x1 + x2) / 2, y: y + 18, w: x2 - x1, h: 18, d: 200, z: -40, ...B_, r: 6 }); }
    // (the domes crest just under the walking line: they used to rise 17 above it and hide everyone's feet)
    K.sphere({ x: 340, y: 584, z: -60, r: 300, sx: 1.05, sy: 0.55, sz: 0.8, ...B_, seg: 28 });
    K.sphere({ x: 1260, y: 584, z: -60, r: 300, sx: 1.05, sy: 0.55, sz: 0.8, ...B_, seg: 28 });
    for (const cx of [340, 1260]) { K.torus({ x: cx, y: 470, z: -60, r: 250, t: 10, ...D_, rx: Math.PI / 2, seg: 32 }); for (let i = 0; i < 9; i++) K.sphere({ x: cx - 220 + i * 55, y: 432, z: 64, r: 6, col: CC.gold, metal: 0.8, rough: 0.3 }); }
    K.cyl({ x: 800, y: 642, z: -120, r: 200, h: 140, ...D_, seg: 28 });   // the collar's top lies just under the walking line (it stood 20 above it)
    // the helmet (crest = the high ledge), glowing eyes looking up at you
    const head = K.group({ x: 800, y: 500, z: -260, dynamic: true });
    K.into(head, () => {
      K.sphere({ x: 0, y: -170, r: 170, sy: 1.1, ...B_, seg: 26 });
      K.box({ x: 0, y: -60, w: 230, h: 150, d: 60, z: 130, ...B_, r: 24 });
      for (const k of [-1, 1]) K.box({ x: k * 60, y: -150, w: 66, h: 18, d: 12, z: 166, col: '#ffd27a', glow: 3, cast: false, r: 4 });
      const pts = []; for (let i = 0; i <= 14; i++) { const a = Math.PI * i / 14; pts.push([Math.cos(a) * 200, -Math.sin(a) * 120]); }
      const crest = K.extrude({ pts, d: 40, col: '#c8503a', rough: 0.85 }); crest.rotation.y = Math.PI / 2; crest.position.set(0, 330, 0);
      for (let i = 0; i < 18; i++) { const a = -0.2 + i / 17 * (Math.PI + 0.4); K.sphere({ x: Math.cos(a) * 172, y: -220 - Math.sin(a) * 10, z: Math.sin(a) * 120, r: 18, sx: 1.6, sy: 0.6, col: i % 2 ? CC.gold : '#c9a03a', metal: 0.8, rough: 0.3 }); }
    });
    M3.bake(head); this._head = head;
    // the scar on the collar
    K.box({ x: 840, y: 520, w: 120, h: 6, d: 6, z: 60, col: '#3a2412', ry: 0, rz: 0.3, cast: false });
    // gust fans (until broken), Tavia's barricade, her satchel glowing
    const fans = [];
    for (const [i, fx, fy] of [[0, 1010, 420], [1, 800, 230]]) { const g = K.group({ x: fx, y: fy, z: 0, dynamic: true }); K.box({ parent: g, x: 0, y: 0, w: 40, h: 30, d: 40, col: '#5a6274', metal: 0.5 }); K.torus({ parent: g, x: 0, y: -60, r: 34, t: 5, ...coloB({ col: '#c9a24a' }), ry: Math.PI / 2 }); const blades = K.group({ parent: g, x: 0, y: -60, z: 0, dynamic: true }); for (let k = 0; k < 4; k++) K.box({ parent: blades, x: 0, y: 0, w: 6, h: 60, d: 14, col: '#d8d8e0', metal: 0.6, rx: k * Math.PI / 4 }); K.picture({ parent: g, x: 0, y: -60, z: 6, w: 26, h: 26, key: 'coloemblem', alpha: true, draw: coloEmblemDraw }).rotation.y = Math.PI / 2; g.rotation.y = -Math.PI / 2; fans.push([g, blades, i]); }
    this._fans = fans;
    const bar = K.group({ x: 1200, y: 420, z: 0, dynamic: true }); for (let i = 0; i < 3; i++) K.box({ parent: bar, x: (i - 1) * 14, y: -i * 50, w: 44, h: 56, d: 80, ...coloB({ col: '#a8743a' }), r: 4 }); for (let i = 0; i < 4; i++) K.box({ parent: bar, x: (i % 2 ? 6 : -6), y: -20 - i * 34, w: 3, h: 40, d: 3, z: 42, col: '#2a1a10', rz: i % 2 ? 0.6 : -0.6, cast: false }); this._bar = bar;
    const sat = K.group({ x: 1390, y: 420, z: -34, dynamic: true }); K.box({ parent: sat, x: 0, y: 0, w: 40, h: 34, d: 24, col: '#7a4a2a', r: 6 }); K.sphere({ parent: sat, x: 0, y: -30, r: 12, col: '#ffcf4a', glow: 2.6, ico: 1, flat: true }); K.glow({ parent: sat, x: 0, y: -30, z: 6, r: 40, col: '#ffd25a', opacity: 0.7, pulse: 4 }); this._sat = sat;
    K.motes({ x1: 0, x2: 1600, y1: 0, y2: 500, z1: -300, z2: 200, n: 60, size: 8, col: '#ffffff', kind: 'float', opacity: 0.6 });
    K.light({ x: 1390, y: 360, z: 80, col: '#ffcf6a', int: 1.0, dist: 500 });
  },
  tick3d(t, dt) {
    coloCamTick(dt);
    const B = COLO.boss;
    if (this._head) { this._head.rotation.y = Math.sin(t * 0.4) * 0.15 + (COLO.sneeze && T - COLO.sneeze < 1 ? Math.sin((T - COLO.sneeze) * 12) * 0.3 : 0); this._head.rotation.x = COLO.sneeze && T - COLO.sneeze < 0.6 ? -0.4 : 0; }
    for (const [g, bl, i] of this._fans || []) { const alive = B && B.fans[i].hp && B.phase <= 1; g.visible = !!alive || !B; bl.rotation.x = t * 22; }
    if (this._bar) this._bar.visible = !!(B && B.barricade && B.phase >= 1 && B.phase <= 3);
    if (this._sat) this._sat.visible = !F('colo_boss') && !(COLO.sneeze && T - COLO.sneeze > 0.6);
    colo3CamPull(800, 300, 1.9);
  },
};

// ============================================================
// 14. THE THOUSAND STEPS — the collapsing-stair chase
// ============================================================
const COLO_STEPS_G = [[0, 520, 380], [520, 580, 400], [580, 640, 420], [640, 700, 440], [700, 760, 460], [760, 820, 480], [820, 880, 500], [880, 940, 520], [940, 1000, 540], [1000, 1300, 560],
  [1440, 1760, 580], [2250, 2700, 600], [2700, 2760, 620], [2760, 2820, 640], [2820, 2880, 660], [2880, 2940, 680], [2940, 3000, 700], [3000, 3060, 720], [3060, 3500, 740], [3620, 3900, 760], [4080, 4400, 780]];
function coloChaseStart() {
  if (STORY.chase) return;
  COLO.chase = { t0: T, startT: 0, fallen: 0 };
  const tv = coloActor('colo_steps', 'Tavia Lark'); tv.x = 760; tv.y = 460;
  cutscene([
    { say: [['Tavia Lark', 'Tour’s over, folks! Please exit through the gift shop! There IS no gift shop! Ha!', { mood: 'happy' }], [null, 'Behind you, the top of the stair crumbles into the clouds. RUN!']] },
    () => { COLO.chase.startT = T; setMusic('colossus_boss'); startChase({ dir: 1, speed: 190, accel: 9, max: 265, gap: 540, reach: 40, end: 4120, name: 'The falling stair', onEscape: coloChaseEscape }); },
  ]);
}
function coloChaseEscape() {
  const time = T - COLO.chase.startT;
  if (COLO.replay) {
    COLO.replay = false; const best = getF('colo_best', 0); if (!best || time < best) setF('colo_best', Math.round(time * 10) / 10);
    if (time < 25) { setF('colo_b_sprint'); addCoins(40, P.x, P.y - 80); }
    say([[null, `You reach the bottom in ${time.toFixed(1)} seconds!${time < 25 ? ' Stair Sprinter!' : ' (Bonus: under 25 seconds.)'}`]], () => goScene('colo_stormtemple', { x: 400, y: 460 }));
    return;
  }
  setMusic('colossus_tense');
  cutscene([
    { do: () => { const tv = coloActor('colo_steps', 'Tavia Lark'); tv.walkTo = null; tv.x = 4310; } },
    { me: 4180 },
    { say: [['Tavia Lark', 'Stay with the flag, fol— WHOA!', { mood: 'wow' }], [null, 'Tavia trips over her own tour flag. The satchel flies out of her hands, spinning, glowing…']] },
    { do: () => { sfx('whoosh'); COLO.satT = T; } }, { wait: 0.6 },
    { do: () => { give('colo_heart'); sfx('get'); sparkle(P.x, P.y - 90, '#ffd25a', 24); } },
    { say: [['me', 'GOT IT!', { mood: 'happy' }]] },
    { do: () => { COLO.skiff = T; sfx('whoosh'); } }, { wait: 1.6 },
    { say: [['Brine', 'GRAB HER, BRAMBLE! GRAB HER!', { mood: 'angry' }], ['Bramble', 'Grabbing, Brine. Gently. Hello, Miss Lark.'],
      ['Tavia Lark', 'Just GO! Fly! FLY!'], ['Brine', 'And YOU, hero! We’ll leave you a terrible review!'], ['Bramble', 'Nice to meet you, though.']] },
    { do: () => { COLO.skiffGo = T; } }, { wait: 1.6 },
    { say: [['Tavia Lark', 'Go on, then! Give him his nap! I’m taking the rest of the season off!', { mood: 'angry' }]] },
    { wait: 0.6 },
    { say: [[null, 'The ground shakes one last time. The Bronze Warden steps around the ruined temple and kneels at the foot of the stair. In the middle of his great chest, the empty socket waits.']] },
    () => { setF('colo_chase'); stopChase(); },
  ]);
}
function coloHeartHome() {
  take('colo_heart');
  setMusic('colossus_end');
  cutscene([
    { do: () => { COLO.heartbeat = T; sfx('magic'); } }, { wait: 0.8 },
    { do: () => { flash('#fff3c4', 1); shake(14, 1.4); sfx('fanfare'); } }, { wait: 1.4 },
    { say: [[null, 'The stone settles between two bronze ribs. A soft knock answers it, once, twice. A heartbeat.'],
      [null, 'Then a second sound, like rain on a roof. Seeds rattling in a giant’s pocket.']] },
    { do: () => snapPhoto('Home is where the heart-stone is.', 'colo_p_heart') },
    { say: [[null, 'The Warden’s eyes soften from angry orange to a sleepy gold. He looks at you for a long moment… and very gently bows his enormous head.'],
      ['me', 'You’re welcome, Old Tam. Go and get some sleep.']] },
    { do: () => { COLO.home = T; } }, { wait: 2.0 },
    () => { setF('colo_heart_home'); goScene('colo_village', { x: 1100, y: 460 }); },
  ]);
}
SCENES.colo_steps = {
  id: 'colo_steps', island: 'colossus', name: 'The Thousand Steps', w: 4400, h: 1000, ground: 'tile',
  grounds: COLO_STEPS_G.map((g) => [g[0], g[1], g[2]]),
  plats: [{ x: 1860, y: 580, w: 110, s: 'crumble', crumble: 0.45 }, { x: 2050, y: 560, w: 110, s: 'crumble', crumble: 0.45 }],
  actors: [
    { name: 'Tavia Lark', x: 760, y: 380, look: COLO_LOOK.tavia, voice: 1.2, cond: () => !F('colo_chase') || !!COLO.skiff && !COLO.skiffGo, hideWhen() { return !!COLO.skiffGo; }, talk() { } },
    { name: 'Warden’s Chest', x: 4250, y: 780, w: 220, h: 320, hint: 'Put the heart-stone home', cond: () => F('colo_chase') && !F('colo_heart_home') && !COLO.replay, use(id) { if (id === 'colo_heart') { coloHeartHome(); return true; } return false; }, talk() { say([['me', has('colo_heart') ? 'Use the Heart-Stone on his chest (Backpack → Use).' : 'His heart socket is empty.']]); }, draw(c) { circ(c, 0, -180, 60); fs(c, '#b5803e'); } },
    { name: 'Brine', x: 4600, y: 300, look: COLO_LOOK.brine, passive: true, cond: () => false },
    { name: 'Bramble', x: 4600, y: 300, look: COLO_LOOK.bramble, passive: true, cond: () => false },
  ],
  hazards: () => [
    dropper(2400, 160, 560, 1.7, (c) => { rr(c, -18, -50, 36, 100, 8); fs(c, '#f2ecdc'); }, 0),
    dropper(2580, 160, 560, 1.5, (c) => { rr(c, -18, -50, 36, 100, 8); fs(c, '#f2ecdc'); }, 1.6),
    patrol(3120, 3460, 740, 220, (c) => { circ(c, 0, -26, 26); fs(c, '#c8643a'); }, 26),
  ].map((h, i) => Object.assign(h, { model3d(K) { const g = K.group({ x: 0, y: 0, z: 0, dynamic: true }); if (i < 2) { colo3Column(K, 0, 50, 0, 100, { r: 18, parent: g }); } else { K.lathe({ parent: g, pts: [[0, 0], [10, 0], [20, -10], [26, -30], [20, -46], [10, -52], [0, -52]], col: CC.terra, rough: 0.7 }); } return (t) => { if (i === 2) g.rotation.z = -t * 6; }; } })),
  zones: [
    { x1: 1000, x2: 1300, enter() { coloCheckpoint(1100, 560); } },
    { x1: 2250, x2: 2500, enter() { coloCheckpoint(2300, 600); } },
    { x1: 3060, x2: 3300, enter() { coloCheckpoint(3100, 740); } },
    { x1: 3620, x2: 3800, enter() { coloCheckpoint(3680, 760); } },
  ],
  bg(c) { coloBg2D(c, this, { top: '#4a5a9a', mid: '#e8a070', bot: '#ffd8a0' }); },
  onEnter() {
    coloCheckpoint(160, 380);
    COLO.skiff = 0; COLO.skiffGo = 0; COLO.satT = 0; COLO.heartbeat = 0; COLO.home = 0;
    if (coloDone()) COLO.replay = true;   // once the island is saved, the steps are only ever the Echo Stone's rerun (also after a reload half way down)
    const tv = coloActor('colo_steps', 'Tavia Lark'); if (tv) tv.hideZip = false;
    if (!F('colo_chase') || COLO.replay) setTimeout(() => { if (scene && scene.id === 'colo_steps') coloChaseStart(); }, 500);
    else { setMusic('colossus_end'); if (P.x < 4000) { P.x = 4180; P.y = 780; P.vx = 0; P.vy = 0; snapCamera(); } coloCheckpoint(4180, 780); }
  },
  onExit() { stopChase(); },
  update(dt) {
    if (coloFinaleFix('colo_steps')) return;
    if (F('colo_chase') && !COLO.replay && !cutActive() && P.x < 4100) { P.x = 4100; P.vx = 0; }   // the stair above has fallen
    const tv = coloActor('colo_steps', 'Tavia Lark');
    if (STORY.chase && tv) { const tgt = Math.min(4300, Math.max(P.x + 300, Math.min(tv.x + 280 * dt, P.x + 520))); tv.x = tgt; const gr = COLO_STEPS_G.find((g) => tv.x >= g[0] && tv.x <= g[1]); if (gr) tv.y = gr[2]; tv.moving = true; tv.face = 1; tv.walkT += dt * 10; }
    if (P.y > 900 && !fade.dir) { if (STORY.chase) STORY.chase.x = lastEntry.x - 540; respawn(); }
  },
  key3d() { return [F('colo_chase'), F('colo_heart_home')].join(); },
  set3d(K) {
    colo3DropGrounds();
    K.sky(['#4a5a9a', '#e8a070', '#ffd8a0']);
    K.sun({ x: 700, y: 180, z: -9000, r: 90, col: '#fff0c8', halo: '#ffb070' });
    K.water({ x1: -4000, x2: 9000, y: 1300, z1: -9000, z2: -600, col: '#2a6aa8', amp: 4, deep: '#0c2a48' });
    for (let i = 0; i < 10; i++) colo3Cloud(K, { x: -600 + i * 560, y: 120 + (i % 3) * 70, z: -2600 - (i % 2) * 800, s: 1.8, col: '#ffe8d0', shade: '#e0a890', drift: 8 });
    K.hills({ x1: -3000, x2: 8000, y: 1200, z: -3000, h: 300, amp: 220, freq: 7, seed: 12, col: '#b89a70' });
    // the steps: each flight is a marble block that falls when the collapse reaches it
    const segs = [];
    for (const [x1, x2, y] of COLO_STEPS_G) { const g = K.group({ x: (x1 + x2) / 2, y, z: 0, dynamic: true }); K.box({ parent: g, x: 0, y: 260, w: x2 - x1, h: 260, d: 300, z: -60, ...coloMar({ col: (x1 / 60) % 2 ? CC.marble : CC.marbleSh }), r: 3 }); K.box({ parent: g, x: 0, y: 6, w: x2 - x1 - 4, h: 6, d: 300, z: -60, col: '#d8c8a8' }); M3.bake(g); segs.push({ g, x1, x2, y, fall: 0, vy: 0, rz: (M3.hsh(x1) - 0.5) * 0.6 }); }
    this._segs = segs;
    // ruined columns lining the stair, the temple above, the sea far below
    for (let x = 200; x < 4400; x += 360) colo3Column(K, x, COLO_STEPS_G.find((g) => x >= g[0] && x <= g[1])?.[2] ?? 600, -260, 300, { r: 22, broken: M3.hsh(x) > 0.5 });
    colo3Colonnade(K, -300, 300, 380, -500, 5, 320, { r: 26, pediment: true, pedH: 110 });
    // the collapse front: a wall of dust and tumbling blocks following the chase
    const front = K.group({ x: 0, y: 0, z: 0, dynamic: true });
    for (let i = 0; i < 10; i++) K.sphere({ parent: front, x: -40 - M3.hsh(i) * 120, y: 380 + (i % 5) * -70 + 200, z: -60 + (i % 3) * 60, r: 70 + M3.hsh(i * 3) * 40, col: '#d8c8a8', opacity: 0.55, rough: 1, cast: false });
    const blocks = []; for (let i = 0; i < 8; i++) blocks.push(K.box({ parent: front, x: 0, y: 0, w: 40 + M3.hsh(i) * 30, h: 30 + M3.hsh(i + 2) * 20, d: 40, ...coloMar({ col: CC.marbleSh }), dynamic: true }));
    this._front = front; this._blocks = blocks;
    // Bramble and Brine's sky-skiff
    const sk = K.group({ x: 4600, y: 200, z: 60, dynamic: true });
    K.into(sk, () => {
      K.extrude({ pts: [[-110, 0], [110, 0], [140, -40], [-140, -40]], d: 90, col: '#4a4256', metal: 0.3, rough: 0.5 });
      K.box({ x: 0, y: -40, w: 200, h: 8, d: 96, ...coloB({ col: '#c9a24a' }) });
      const wing = K.extrude({ pts: [[0, -60], [-200, -180], [200, -180]], d: 4, col: '#5a6274', rough: 0.8 }); wing.position.y = -40;
      K.picture({ x: 0, y: -130, z: 4, w: 70, h: 70, key: 'coloemblem', alpha: true, draw: coloEmblemDraw });
      K.cyl({ x: 0, y: -40, r: 4, h: 140, col: '#8a6a4a' });
    });
    if (typeof buildAvatar3D === 'function') { for (const [lk, dx] of [[COLO_LOOK.bramble, -50], [COLO_LOOK.brine, 50]]) { const a = buildAvatar3D(lk); sk.add(a.root); a.root.position.set(dx, 40, 0); (this._crew = this._crew || []).push(a); } }
    this._sk = sk; sk.visible = false;
    // the kneeling Warden at the foot of the stair
    const Wd = colo3Colossus(K, { x: 4120, y: 1500, z: -1000, s: 1.7 }); Wd.eyeCol('#ff9a3a', 3.0); Wd.setHeart(false); this._wd = Wd;
    Wd.body.position.y = 470 - 220; Wd.legL.rotation.x = -1.5; Wd.legR.rotation.x = -1.2; Wd.head.rotation.x = 0.25;
    this._heartGlow = K.glow({ x: 4120, y: 690, z: -940, r: 520, col: '#ffd25a', opacity: 0 });
    this._sat = K.group({ x: 0, y: 0, z: 30, dynamic: true }); K.sphere({ parent: this._sat, x: 0, y: 0, r: 13, col: '#ffcf4a', glow: 3, ico: 1, flat: true }); K.glow({ parent: this._sat, x: 0, y: 0, z: 4, r: 50, col: '#ffd25a', opacity: 0.8 }); this._sat.visible = false;
    K.motes({ x1: 0, x2: 4400, y1: 100, y2: 800, z1: -300, z2: 120, n: 80, size: 7, col: '#ffe8c0', kind: 'float', opacity: 0.5 });
  },
  tick3d(t, dt) {
    const C = STORY.chase, fx = C ? C.x : (F('colo_chase') && !COLO.replay ? 4000 : -9999);
    for (const s of this._segs || []) {
      const gone = fx > s.x2 + 20 && !(F('colo_chase') && !COLO.replay && s.x1 >= 4000);
      if (gone) { s.vy += 900 * dt; s.fall += s.vy * dt; } else { s.fall = Math.max(0, s.fall - 1200 * dt); s.vy = 0; }
      s.g.position.y = -(s.y + s.fall); s.g.rotation.z = Math.min(1, s.fall / 600) * s.rz;
      s.g.visible = s.fall < 1400;
    }
    if (this._front) { this._front.visible = !!C; if (C) { const gy = (COLO_STEPS_G.find((g) => C.x >= g[0] && C.x <= g[1]) || [0, 0, 600])[2]; this._front.position.set(C.x, -gy, 0); this._blocks.forEach((b, i) => { const k = (t * 0.9 + i / 8) % 1; b.position.set(-30 - (i % 3) * 30, -(-260 + k * 700), -40 + (i % 2) * 70); b.rotation.set(t * 2 + i, t * 3 + i, 0); }); } }
    const sk = this._sk; if (sk) { sk.visible = !!COLO.skiff; if (COLO.skiff) { const k = clamp((T - COLO.skiff) / 1.4, 0, 1); let x = lerp(4900, 4330, k), y = lerp(100, 300, k); if (COLO.skiffGo) { const kk = T - COLO.skiffGo; x = 4330 + kk * 380; y = 300 - kk * 180; } sk.position.set(x, -y + Math.sin(t * 3) * 6, 60); sk.rotation.z = Math.sin(t * 2) * 0.05; (this._crew || []).forEach((a, i) => a.update({ facing: -1, t, dt, seed: i, mood: i ? 'angry' : 'happy', talking: Math.sin(t * 7 + i * 3) > 0.3 })); } }
    const tv = coloActor('colo_steps', 'Tavia Lark');
    if (COLO.skiffGo && tv) tv.hideZip = true;
    if (this._sat) { this._sat.visible = !!COLO.satT && T - COLO.satT < 0.7; if (this._sat.visible) { const k = (T - COLO.satT) / 0.6; this._sat.position.set(lerp(4310, P.x, k), -(lerp(720, P.y - 90, k) - Math.sin(k * Math.PI) * 120), 30); } }
    const Wd = this._wd; if (Wd) {
      Wd.root.visible = (F('colo_chase') || !!COLO.skiffGo) && !COLO.replay;
      const lit = !!COLO.heartbeat; Wd.setHeart(lit);
      if (this._heartGlow) this._heartGlow.material.opacity = lit ? Math.max(0.15, 1 - (T - COLO.heartbeat) / 2.5) : 0;
      if (lit && !this._calm) { this._calm = true; Wd.eyeCol('#ffe9a8', 2.2); }
      Wd.head.rotation.x = COLO.home ? 0.25 + Math.min(0.5, (T - COLO.home) * 0.5) : 0.25;
      Wd.body.position.y = 250 + Math.sin(t * 1.2) * 4;
    }
  },
};

// ============================================================
// PUZZLES
// ============================================================
// --- the oar lever (harbor) ---
function coloLeverPuzzle() {
  return {
    title: 'Lever the pillar off Kip’s cart', w: 640, h: 380, solvedFlag: 'colo_kip_free_pz', solveDelay: 1400,
    hint: 'A lever is a bar on a pivot (the fulcrum). Slide the rock, then push. Where the rock sits changes how strong you are.',
    init: () => ({ f: 5, push: 0, msg: 'Slide the rock along the oar, then push down on the end.', ok: false }),
    draw(c, st, t) {
      c.fillStyle = vgrad(c, 0, 380, ['#8cc8f0', '#ffe2a8']); c.fillRect(0, 0, 640, 380); c.fillStyle = '#cdb68a'; c.fillRect(0, 300, 640, 80);
      const fx = 520 - st.f * 60, lift = st.ok ? Math.min(1, st.push) : st.push * (st.f <= 2 ? 1 : 0.12);
      // cart and pillar
      rr(c, 470, 220, 130, 60, 8); fs(c, '#e8524a'); circ(c, 495, 290, 16); fs(c, '#7a4a2a'); circ(c, 575, 290, 16); fs(c, '#7a4a2a');
      c.save(); c.translate(560, 210 - lift * 70); c.rotate(-lift * 0.15); rr(c, -170, -26, 300, 52, 24); fs(c, '#f2ecdc'); c.fillStyle = 'rgba(0,0,0,.08)'; for (let i = 0; i < 6; i++) c.fillRect(-150 + i * 46, -22, 8, 44); c.restore();
      // rock fulcrum
      c.beginPath(); c.moveTo(fx - 30, 300); c.lineTo(fx, 252); c.lineTo(fx + 30, 300); c.closePath(); fs(c, '#9a8a74');
      // the oar resting on the rock
      const ang = Math.atan2(258 - 214 + lift * 40, fx - 470) * 0 + (-0.08 + lift * 0.25);
      c.save(); c.translate(fx, 252); c.rotate(-ang); rr(c, -(fx - 70), -7, 560, 14, 7); fs(c, '#c08a52'); c.beginPath(); c.ellipse(-(fx - 70), 0, 30, 12, 0, 0, TAU); fs(c, '#d9a46a'); c.restore();
      for (let i = 1; i <= 5; i++) { coloText(c, String(i), 520 - i * 60, 330, 15, st.f === i ? '#e8524a' : '#6a5a48'); }
      coloText(c, 'rock position (1 = closest to the pillar)', 340, 356, 12, '#6a5a48');
      pzButton(c, 20, 20, 140, 44, '◀ Rock left', false); pzButton(c, 170, 20, 140, 44, 'Rock right ▶', false); pzButton(c, 470, 20, 150, 44, 'PUSH!', false, '#ffd25a');
      c.fillStyle = 'rgba(255,255,255,.85)'; rr(c, 20, 76, 600, 34, 10); c.fill(); coloText(c, st.msg, 320, 93, 14, INK);
    },
    click(x, y, st) {
      if (st.ok) return;
      if (inRect(x, y, 20, 20, 140, 44)) { st.f = Math.min(5, st.f + 1); st.push = 0; sfx('click'); }
      else if (inRect(x, y, 170, 20, 140, 44)) { st.f = Math.max(1, st.f - 1); st.push = 0; sfx('click'); }
      else if (inRect(x, y, 470, 20, 150, 44)) {
        st.push = 1; sfx('scrape');
        if (st.f <= 2) { st.ok = true; st.msg = 'CREEEAK! The pillar lifts and rolls off! Pivot close to the load = big lifting power.'; }
        else st.msg = st.f >= 4 ? 'The oar bends but the pillar barely twitches. The rock is too far from the pillar.' : 'Closer… it wobbled! Move the rock nearer to the pillar.';
      }
    },
    check: (st) => st.ok,
    onSolve() { coloKipFreed(); setF('colo_kip_free'); },
  };
}
// --- the Warden's Frieze (sleepers): put four tiles in story order ---
const COLO_FRIEZE = ['forge', 'heart', 'sleep', 'wake'];
const COLO_FRIEZE_TXT = {
  forge: 'The Hammerfolk poured bronze into the mountain and shaped a guardian as tall as nine houses.',
  heart: 'Kelavo the Drummer set a sun-bright stone in its chest, and it beat like a heart.',
  sleep: 'With its heart burning, the Warden lay down in its stone cradle and slept, and the Cay was safe.',
  wake: 'But if ever its heart is torn away, the Warden will wake, and walk, and never rest until its heart is home.',
};
function coloFriezeTile(c, w, h, k, solved) {
  c.fillStyle = '#e6dcc4'; c.fillRect(0, 0, w, h); c.strokeStyle = '#a89a80'; c.lineWidth = 3; c.strokeRect(2, 2, w - 4, h - 4);
  if (!k) { c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(8, 8, w - 16, h - 16); return; }
  const cx = w / 2, s = Math.min(w, h) / 100; c.save(); c.translate(cx, h * 0.55); c.scale(s, s);
  c.fillStyle = '#b5803e'; c.strokeStyle = '#5a3a20'; c.lineWidth = 2.5;
  if (k === 'forge') { for (const k2 of [-1, 1]) { c.save(); c.translate(k2 * 30, 0); rr(c, -8, -30, 16, 40, 6); c.fillStyle = '#9a8a74'; c.fill(); c.stroke(); c.restore(); } rr(c, -14, -44, 28, 50, 10); c.fillStyle = '#b5803e'; c.fill(); c.stroke(); c.fillStyle = '#ff9a3a'; c.beginPath(); c.arc(0, 20, 10, 0, TAU); c.fill(); }
  if (k === 'heart') { rr(c, -20, -40, 40, 60, 12); c.fill(); c.stroke(); c.fillStyle = '#ffd25a'; c.beginPath(); c.arc(0, -14, 9, 0, TAU); c.fill(); c.strokeStyle = '#ffd25a'; for (let i = 0; i < 8; i++) { const a = i * 0.785; c.beginPath(); c.moveTo(Math.cos(a) * 12, -14 + Math.sin(a) * 12); c.lineTo(Math.cos(a) * 20, -14 + Math.sin(a) * 20); c.stroke(); } }
  if (k === 'sleep') { rr(c, -40, -6, 80, 22, 10); c.fill(); c.stroke(); c.fillStyle = '#ffd25a'; c.beginPath(); c.arc(-6, 2, 5, 0, TAU); c.fill(); coloText(c, 'z z', 20, -26, 16, '#5a3a20'); c.fillStyle = '#9a8a74'; c.fillRect(-46, 16, 92, 8); }
  if (k === 'wake') { rr(c, -16, -42, 32, 56, 10); c.fill(); c.stroke(); c.fillStyle = '#2a1a10'; c.beginPath(); c.arc(0, -16, 8, 0, TAU); c.fill(); c.fillStyle = '#ff7a3a'; c.fillRect(-10, -36, 8, 3); c.fillRect(2, -36, 8, 3); c.strokeStyle = '#5a3a20'; c.beginPath(); c.moveTo(-30, 26); c.lineTo(-18, 14); c.stroke(); c.beginPath(); c.moveTo(30, 26); c.lineTo(18, 14); c.stroke(); }
  c.restore();
}
function coloFriezePuzzle() {
  return {
    title: 'The Warden’s Frieze', w: 700, h: 420, solvedFlag: 'colo_frieze_pz', already: 'The frieze is whole again. It tells the legend of Tamberon, the Bronze Warden.', solveDelay: 1200,
    hint: 'Four tiles fell off the frieze. Click two tiles to swap them. Read each one and put the legend in order, from the first hammer-ring to the last warning.',
    init: () => ({ order: ['sleep', 'wake', 'forge', 'heart'], sel: -1 }),
    draw(c, st, t) {
      c.fillStyle = '#d8cdb4'; c.fillRect(0, 0, 700, 420);
      coloText(c, 'THE LEGEND OF TAMBERON', 350, 28, 20, '#5a3a20');
      st.order.forEach((k, i) => {
        const x = 16 + i * 172, y = 50;
        c.save(); if (st.sel === i) { c.shadowColor = '#ffd25a'; c.shadowBlur = 18; }
        rr(c, x - 4, y - 4, 160, 352, 10); fs(c, st.sel === i ? '#ffd25a' : '#b9ab8c'); c.restore();
        c.save(); c.translate(x, y); coloFriezeTile(c, 152, 150, k); c.restore();
        coloText(c, ['I', 'II', 'III', 'IV'][i], x + 76, y + 168, 18, '#5a3a20');
        c.font = '700 13px Nunito, sans-serif'; c.fillStyle = INK; c.textAlign = 'left'; c.textBaseline = 'top';
        const lines = wrapText(c, COLO_FRIEZE_TXT[k], 140); lines.forEach((ln, j) => c.fillText(ln, x + 6, y + 186 + j * 17));
      });
    },
    click(x, y, st) {
      const i = Math.floor((x - 12) / 172); if (i < 0 || i > 3 || y < 46 || y > 400) return;
      if (st.sel < 0) { st.sel = i; sfx('click'); } else if (st.sel === i) { st.sel = -1; } else { const o = st.order; [o[st.sel], o[i]] = [o[i], o[st.sel]]; st.sel = -1; sfx('scrape'); }
    },
    check: (st) => st.order.every((k, i) => k === COLO_FRIEZE[i]),
    onSolve() { coloFriezeSolved(); },
  };
}
// --- the lighthouse telescope: find three clues on the Warden ---
function coloScopePuzzle() {
  const spots = [
    { id: 'socket', x: 470, y: 250, r: 38, slot: 'Empty socket', txt: 'His heart socket is EMPTY. The Sunstone from Kip’s card is gone!' },
    { id: 'scrape', x: 545, y: 200, r: 34, slot: 'Fresh scrape', txt: 'A long, fresh scrape across his chest, with a fleck of red paint in it.' },
    { id: 'glint', x: 590, y: 176, r: 20, slot: 'Brass glint', txt: 'A tiny brass flag pin, torn off a bag. Where have I seen one like that?' },
    { id: 'eyes', x: 470, y: 96, r: 40, slot: 'His stare', txt: 'Bonus sighting: his eyes are pointing at… these cliffs. At the lighthouse. Who’s here? Me. And Tavia. (The three clues are on his body.)', extra: true },
  ];
  return {
    title: 'The old lighthouse telescope', w: 720, h: 420, solvedFlag: 'colo_scope', already: 'You’ve seen enough: the empty socket, the scrape and the brass glint.', solveDelay: 1500,
    hint: 'Use the arrows (or arrow keys) to swing the telescope. Click anything odd you spot on the giant. Three clues are on his body.',
    init: () => ({ vx: 150, vy: 160, found: {}, msg: 'Swing the telescope to find the Warden.' }),
    draw(c, st, t) {
      c.fillStyle = '#10141e'; c.fillRect(0, 0, 720, 420);
      c.save(); c.beginPath(); c.arc(360, 210, 190, 0, TAU); c.clip();
      c.translate(360 - st.vx * 1.6, 210 - st.vy * 1.6); c.scale(1.6, 1.6);
      c.fillStyle = vgrad(c, -200, 400, ['#5aa8e8', '#ffe2a8']); c.fillRect(-200, -200, 1200, 700); c.fillStyle = '#1f7fc4'; c.fillRect(-200, 330, 1200, 300);
      // the Warden standing in the sea far off
      const W_ = (x, y, w, h, col) => { rr(c, x, y, w, h, Math.min(w, h) / 3); fs(c, col); };
      W_(420, 300, 40, 120, '#9a6a32'); W_(500, 300, 40, 120, '#9a6a32');
      W_(410, 150, 140, 170, '#b5803e'); W_(380, 150, 40, 150, '#a8743a'); W_(540, 150, 40, 150, '#a8743a');
      circ(c, 480, 100, 46); fs(c, '#b5803e'); c.fillStyle = '#ff9a3a'; c.fillRect(456, 92, 18, 6); c.fillRect(486, 92, 18, 6);
      c.beginPath(); c.arc(480, 60, 60, Math.PI, 0); c.lineTo(480, 60); c.fillStyle = '#c8503a'; c.fill();
      circ(c, 470, 250, 26); fs(c, '#2a1a10');
      c.strokeStyle = '#3a2412'; c.lineWidth = 5; c.beginPath(); c.moveTo(500, 236); c.lineTo(590, 178); c.stroke();
      c.fillStyle = `rgba(255,220,120,${0.6 + Math.sin(t * 8) * 0.4})`; star(c, 590, 176, 8, 3); c.fill(); circ(c, 590, 176, 3); fs(c, '#c9a24a', 1);
      for (const s of spots) if (st.found[s.id]) { c.strokeStyle = '#ffd25a'; c.lineWidth = 3; c.beginPath(); c.arc(s.x, s.y, s.r, 0, TAU); c.stroke(); }
      c.restore();
      c.lineWidth = 14; c.strokeStyle = '#2a2030'; c.beginPath(); c.arc(360, 210, 196, 0, TAU); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 1; c.beginPath(); c.moveTo(360, 30); c.lineTo(360, 390); c.moveTo(180, 210); c.lineTo(540, 210); c.stroke();
      for (const [lbl, bx, by] of [['▲', 640, 120], ['▼', 640, 260], ['◀', 590, 190], ['▶', 690, 190]]) pzButton(c, bx - 22, by - 22, 44, 44, lbl, false);
      const n = spots.filter((s) => !s.extra && st.found[s.id]).length; coloText(c, `Clues: ${n} / 3`, 80, 30, 18, '#ffd25a');
      // the notebook: one slot per clue (blank until found); the stare is listed apart, as a bonus
      spots.filter((s) => !s.extra).forEach((s, i) => coloText(c, st.found[s.id] ? '✓ ' + s.slot : '○ ? ? ?', 20, 60 + i * 22, 14, st.found[s.id] ? '#9fe08a' : '#8a8aa0', 'left'));
      if (st.found.eyes) coloText(c, '★ ' + spots[3].slot + ' (bonus)', 20, 132, 13, '#ffd25a', 'left');
      c.fillStyle = 'rgba(255,246,224,.92)'; rr(c, 20, 360, 520, 50, 10); c.fill(); c.font = '700 13px Nunito, sans-serif'; c.fillStyle = INK; c.textAlign = 'left'; c.textBaseline = 'top'; wrapText(c, st.msg, 500).slice(0, 3).forEach((l, i) => c.fillText(l, 30, 366 + i * 15));
    },
    key(code, st) { const d = 24; if (code === 'ArrowLeft') st.vx -= d; if (code === 'ArrowRight') st.vx += d; if (code === 'ArrowUp') st.vy -= d; if (code === 'ArrowDown') st.vy += d; st.vx = clamp(st.vx, 100, 700); st.vy = clamp(st.vy, 0, 360); },
    click(x, y, st) {
      for (const [k, bx, by] of [['ArrowUp', 640, 120], ['ArrowDown', 640, 260], ['ArrowLeft', 590, 190], ['ArrowRight', 690, 190]]) if (inRect(x, y, bx - 22, by - 22, 44, 44)) { this.key(k, st); sfx('click'); return; }
      if (Math.hypot(x - 360, y - 210) > 190) return;
      const wx = (x - 360) / 1.6 + st.vx, wy = (y - 210) / 1.6 + st.vy;
      for (const s of spots) if (Math.hypot(wx - s.x, wy - s.y) < s.r) { if (!st.found[s.id]) { st.found[s.id] = true; sfx(s.extra ? 'blip' : 'secret'); } st.msg = s.txt; return; }
      st.msg = 'Just bronze and sea. Keep looking.';
    },
    check: (st) => ['socket', 'scrape', 'glint'].every((k) => st.found[k]),
    onSolve(st) { say([['me', 'Empty heart socket. A fresh scrape. A pin like the one on Tavia’s pack.'], ...(st && st.found.eyes ? [['me', 'And he’s staring straight at these cliffs.']] : []), ['me', 'Hmm. Tavia’s waiting by the bell…']]); },
  };
}
// --- the Balance Gate (labyrinth): weight × distance must match on both sides ---
function coloBalancePuzzle() {
  const W_ = [1, 2, 3, 5];
  return {
    title: 'The Balance Gate', w: 720, h: 420, solvedFlag: 'colo_gate', already: 'The gate hangs open, perfectly balanced.', solveDelay: 1500,
    hint: 'The gate weighs 6 and hangs 2 notches from the pivot (6 × 2 = 12). Hang bronze owls on the other arm so weight × notch adds up to exactly 12. Too much flings the gate; too little does nothing.',
    init: () => ({ pos: {}, sel: -1, msg: 'Pick an owl weight, then click a notch to hang it.' }),
    draw(c, st, t) {
      c.fillStyle = '#3a2a40'; c.fillRect(0, 0, 720, 420);
      let tq = 0; for (const k in st.pos) tq += W_[k] * st.pos[k];
      const ang = clamp((tq - 12) * 0.03, -0.35, 0.35);
      c.save(); c.translate(260, 200); c.rotate(ang);
      rr(c, -200, -8, 420, 16, 6); fs(c, '#a8743a');
      for (let i = 1; i <= 6; i++) { circ(c, i * 32, 0, 5); fs(c, '#ffd25a', 1.5); coloText(c, String(i), i * 32, 22, 13, '#ffe7a0'); }
      c.fillStyle = '#ffe7a0'; c.fillRect(-64 - 2, 8, 4, 50); rr(c, -100, 58, 72, 70, 6); fs(c, '#9a8a74'); coloText(c, 'GATE', -64, 82, 13, INK); coloText(c, '6', -64, 104, 18, INK);
      for (const k in st.pos) { const d = st.pos[k]; c.fillStyle = '#ffe7a0'; c.fillRect(d * 32 - 1, 8, 2, 40); coloOwlWeight(c, d * 32, 64, W_[k]); }
      c.restore();
      c.beginPath(); c.moveTo(240, 330); c.lineTo(260, 200); c.lineTo(280, 330); c.closePath(); fs(c, '#6a5a48');
      coloText(c, 'Pivot', 260, 346, 13, '#ffe7a0');
      W_.forEach((w, k) => { const x = 520 + (k % 2) * 90, y = 80 + Math.floor(k / 2) * 110; c.save(); if (st.sel === k) { c.shadowColor = '#ffd25a'; c.shadowBlur = 16; } rr(c, x - 38, y - 40, 76, 96, 10); fs(c, st.pos[k] != null ? '#5a4a50' : st.sel === k ? '#ffd25a' : '#7a6a70'); c.restore(); if (st.pos[k] == null) coloOwlWeight(c, x, y, w); else coloText(c, 'hung', x, y + 10, 13, '#c8b8a8'); });
      coloText(c, `Gate side: 6 × 2 = 12      Your side: ${tq}`, 360, 390, 16, tq === 12 ? '#9fe08a' : '#ffe7a0');
      c.fillStyle = 'rgba(255,246,224,.9)'; rr(c, 20, 16, 440, 34, 10); c.fill(); coloText(c, st.msg, 240, 33, 13, INK);
    },
    click(x, y, st) {
      for (let k = 0; k < 4; k++) { const bx = 520 + (k % 2) * 90, by = 80 + Math.floor(k / 2) * 110; if (inRect(x, y, bx - 38, by - 40, 76, 96)) { if (st.pos[k] != null) { delete st.pos[k]; st.msg = 'Owl taken back.'; } else { st.sel = k; st.msg = `Owl of weight ${W_[k]} picked. Click a notch on the right arm.`; } sfx('click'); return; } }
      const d = Math.round((x - 260) / 32);
      if (st.sel >= 0 && d >= 1 && d <= 6 && Math.abs(y - 200) < 70) {
        for (const k in st.pos) if (st.pos[k] === d) delete st.pos[k];
        st.pos[st.sel] = d; st.sel = -1; sfx('scrape');
        let tq = 0; for (const k in st.pos) tq += W_[k] * st.pos[k];
        st.msg = tq === 12 ? 'Perfectly level! The gate rises gently…' : tq > 12 ? `Too heavy (${tq}): the beam slams down and the gate jumps and drops shut.` : `Not enough (${tq}). The gate doesn’t budge.`;
      }
    },
    check: (st) => { let tq = 0; for (const k in st.pos) tq += W_[k] * st.pos[k]; return tq === 12; },
    onSolve() { say([[null, 'The beam settles perfectly level, and the stone gate glides up as smoothly as a curtain.'], ['me', 'A small weight far from the pivot balances a big weight close to it. Same trick as the oar!']]); },
  };
}
function coloOwlWeight(c, x, y, w) { c.save(); c.translate(x, y); const s = 0.7 + w * 0.08; c.scale(s, s); ell(c, 0, 0, 20, 24); fs(c, '#c48a42'); circ(c, 0, -26, 16); fs(c, '#c48a42'); c.fillStyle = '#fff3c4'; circ(c, -6, -28, 5); c.fill(); circ(c, 6, -28, 5); c.fill(); c.restore(); coloText(c, String(w), x, y + 4, 16, INK); }

// ============================================================
// COMICS
// ============================================================
function coloPanelSea(c, w, h, horizon = 0.62) { panelBg(c, w, h, ['#3f8fe0', '#9ed2f2', '#ffe2a8']); c.fillStyle = '#1f7fc4'; c.fillRect(0, h * horizon, w, h); c.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 6; i++) c.fillRect((i * 57 + T * 20) % w, h * horizon + 12 + i * 9, 30, 2); }
function coloPanelIsland(c, w, h, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#e9cd92'; c.beginPath(); c.ellipse(0, 0, 110, 26, 0, 0, TAU); c.fill(); c.fillStyle = '#c9b27a'; c.beginPath(); c.moveTo(-100, 0); c.quadraticCurveTo(-40, -90, 20, -70); c.quadraticCurveTo(70, -60, 100, 0); c.fill(); for (let i = 0; i < 4; i++) { c.fillStyle = '#f8f3e8'; c.fillRect(-60 + i * 26, -36 - (i % 2) * 12, 20, 16); } c.fillStyle = '#2f72bd'; c.beginPath(); c.arc(-8, -54, 9, Math.PI, 0); c.fill(); c.restore(); }
function coloPanelGiant(c, x, y, s, eyes = '#ffb84a', heart = true) { c.save(); c.translate(x, y); c.scale(s, s); const B = '#b5803e'; rr(c, -26, -40, 20, 40, 6); fs(c, B); rr(c, 6, -40, 20, 40, 6); fs(c, B); rr(c, -36, -110, 72, 74, 22); fs(c, B); rr(c, -56, -106, 20, 60, 8); fs(c, B); rr(c, 36, -106, 20, 60, 8); fs(c, B); circ(c, 0, -132, 24); fs(c, B); c.fillStyle = '#c8503a'; c.beginPath(); c.arc(0, -146, 26, Math.PI, 0); c.fill(); c.fillStyle = eyes; c.fillRect(-14, -136, 10, 4); c.fillRect(4, -136, 10, 4); circ(c, 0, -84, 9); fs(c, heart ? '#ffd25a' : '#2a1a10'); c.restore(); }
function coloComicIntro() {
  return [
    [
      { caption: 'A postcard arrives: “SUMMER JOB on Colossus Cay! Relaxing! Every legend guaranteed! — Lark’s Legendary Tours.”', draw(c, t, w, h) { panelBg(c, w, h, ['#ffe2a8', '#f6c07a']); c.save(); c.translate(w / 2, h / 2); c.rotate(-0.08); rr(c, -120, -70, 240, 140, 6); fs(c, '#fff8ea'); c.fillStyle = '#7cc0ee'; c.fillRect(-110, -60, 110, 120); coloPanelIsland(c, w, h, -55, 30, 0.45); c.strokeStyle = '#c8b8a0'; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(10, -40 + i * 20); c.lineTo(100, -40 + i * 20); c.stroke(); } rr(c, 70, -62, 34, 40, 2); fs(c, '#e8524a'); c.restore(); panelSfx(c, 'SUMMER JOB!', 220, 40, 22); } },
      { caption: 'On the back is a ticket for tomorrow’s Rampage Tour. Seat 4B, on the bakery roof.', draw(c, t, w, h) { coloPanelSea(c, w, h, 0.66); coloPanelIsland(c, w, h, w * 0.62, h * 0.68, 0.9); panelPlayer(c, w * 0.22, h * 0.5 + Math.sin(t * 3) * 4, 0.9, { facing: 1, mood: 'happy' }); } },
      { caption: 'Its hills are guarded by enormous stone giants. They have slept for three hundred years.', draw(c, t, w, h) { panelBg(c, w, h, ['#7cc0ee', '#ffe2a8']); c.fillStyle = '#c9b27a'; c.beginPath(); c.moveTo(0, h); c.quadraticCurveTo(w * 0.3, h * 0.45, w * 0.6, h * 0.7); c.quadraticCurveTo(w * 0.8, h * 0.6, w, h * 0.7); c.lineTo(w, h); c.fill(); c.fillStyle = '#d8cdb4'; c.beginPath(); c.ellipse(w * 0.3, h * 0.62, 70, 18, -0.1, 0, TAU); c.fill(); circ(c, w * 0.3 - 74, h * 0.6, 18); c.fill(); coloText(c, 'z z z', w * 0.36, h * 0.42, 18, '#5a4a3a'); } },
    ],
    [
      { wide: true, caption: 'But as you come in to land… the whole island begins to shake.', draw(c, t, w, h) { coloPanelSea(c, w, h, 0.6); coloPanelIsland(c, w, h, w * 0.3, h * 0.66, 1.1); coloPanelGiant(c, w * 0.72, h * 0.7 + Math.abs(Math.sin(t * 4)) * 4, 1.3, '#ff9a3a', false); panelSfx(c, 'BOOM… BOOM…', w * 0.5, 50, 34, '#ffd25a'); } },
    ],
  ];
}
function coloComicOutro() {
  return [[
    { caption: 'The Bronze Warden sleeps again, his heart glowing warm in his chest.', draw(c, t, w, h) { panelBg(c, w, h, ['#ffb070', '#ffe2a8']); c.fillStyle = '#c9b27a'; c.fillRect(0, h * 0.7, w, h); coloPanelGiant(c, w / 2, h * 0.75, 1, '#ffe9a8', true); coloText(c, 'z z', w * 0.68, h * 0.2, 20, '#7a4a2a'); } },
    { caption: 'Laurel Village crowns its newest legend: Warden-Friend of the Cay.', draw(c, t, w, h) { panelBg(c, w, h, ['#7cc0ee', '#ffe2a8']); c.fillStyle = '#d8cdb4'; c.fillRect(0, h * 0.78, w, h); panelPerson(c, COLO_LOOK.archon, w * 0.28, h * 0.92, 0.9, { facing: 1, mood: 'happy' }); panelPlayer(c, w * 0.62, h * 0.92, 0.9, { facing: -1, mood: 'happy' }); c.strokeStyle = '#4fb06a'; c.lineWidth = 5; c.beginPath(); c.arc(w * 0.62, h * 0.4, 24, Math.PI * 0.9, Math.PI * 2.1); c.stroke(); } },
    { caption: getF('colo_harvest') === 'kitchen' ? 'The first oil of the new grove goes into a village supper.' : 'In the new orchard, even the smallest gardener has a tree.', draw(c, t, w, h) {
      panelBg(c, w, h, ['#70cbd1', '#ffeca2']); c.fillStyle = '#709948'; c.fillRect(0, h * 0.73, w, h);
      for (let i = 0; i < 5; i++) { const x = w * (i + 0.5) / 5; c.fillStyle = '#835531'; c.fillRect(x - 4, h * 0.44, 8, h * 0.37);
        circ(c, x, h * 0.39 + 13 * Math.sin(i + t), 33); fs(c, i % 2 ? '#719346' : '#a8c456'); }
      panelPlayer(c, w * 0.44, h * 0.97, 1, { facing: 1, mood: 'happy' });
    } },
  ]];
}

// ============================================================
// MAP, CARD, STAMP and the little 3D island on the world map
// ============================================================
function coloMapArt(c, t) {
  c.fillStyle = '#e9cd92'; c.beginPath(); c.ellipse(0, 0, 112, 30, 0, 0, TAU); c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
  c.fillStyle = '#c9b27a'; c.beginPath(); c.moveTo(-100, 0); c.quadraticCurveTo(-50, -86, 10, -70); c.quadraticCurveTo(70, -64, 104, 0); c.closePath(); fs(c, '#c9b27a');
  c.fillStyle = '#7d9450'; for (let i = 0; i < 6; i++) { circ(c, -70 + i * 26, -16 - (i % 2) * 8, 9); c.fill(); }
  for (let i = 0; i < 3; i++) { rr(c, -40 + i * 20, -52 - (i % 2) * 10, 16, 12, 2); fs(c, '#f8f3e8', 1.5); }
  coloPanelGiant(c, 58, -14 + Math.sin(t * 2) * 2, 0.42, '#ffb84a', true);
  c.fillStyle = '#f2ecdc'; for (const x of [-20, -8, 4]) c.fillRect(x, -82, 5, 18); c.beginPath(); c.moveTo(-26, -82); c.lineTo(-2, -94); c.lineTo(14, -82); c.closePath(); fs(c, '#f2ecdc', 1.5);
}
function coloCardArt(c, t, w, h) {
  c.fillStyle = vgrad(c, 0, h, ['#3f8fe0', '#9ed2f2', '#ffe2a8']); c.fillRect(0, 0, w, h);
  c.fillStyle = 'rgba(255,240,200,.9)'; circ(c, 90, 50, 26); c.fill();
  c.fillStyle = '#1f7fc4'; c.fillRect(0, h * 0.66, w, h);
  c.fillStyle = '#c9b27a'; c.beginPath(); c.moveTo(0, h * 0.7); c.quadraticCurveTo(w * 0.25, h * 0.2, w * 0.5, h * 0.5); c.quadraticCurveTo(w * 0.7, h * 0.4, w, h * 0.66); c.lineTo(w, h); c.lineTo(0, h); c.fill();
  for (let i = 0; i < 7; i++) { c.fillStyle = '#f8f3e8'; c.fillRect(60 + i * 34, h * 0.5 - (i % 3) * 12, 26, 20); }
  c.fillStyle = '#2f72bd'; c.beginPath(); c.arc(150, h * 0.46, 13, Math.PI, 0); c.fill();
  for (const x of [250, 268, 286, 304]) { c.fillStyle = '#f2ecdc'; c.fillRect(x, 40, 8, 50); } c.beginPath(); c.moveTo(240, 40); c.lineTo(282, 22); c.lineTo(322, 40); c.closePath(); c.fill();
  coloPanelGiant(c, 410, h * 0.86 + Math.abs(Math.sin(t * 3)) * 3, 1.0, '#ffb84a', false);
}
function coloStampArt(c, t) {
  circ(c, 0, 0, 90); fs(c, '#f4d27a', 6); c.strokeStyle = '#a86e28'; c.lineWidth = 3; c.setLineDash([6, 6]); c.beginPath(); c.arc(0, 0, 78, 0, TAU); c.stroke(); c.setLineDash([]);
  c.save(); c.translate(0, 34); coloPanelGiant(c, 0, 0, 0.62, '#ffe9a8', true); c.restore();
  c.strokeStyle = '#4f8a3a'; c.lineWidth = 4; for (const k of [-1, 1]) { c.beginPath(); c.arc(0, 4, 66, Math.PI / 2 + k * 0.4, Math.PI / 2 + k * 1.9, k < 0); c.stroke(); for (let i = 0; i < 6; i++) { const a = Math.PI / 2 + k * (0.55 + i * 0.24); c.save(); c.translate(Math.cos(a) * 66, 4 + Math.sin(a) * 66); c.rotate(a); c.beginPath(); c.ellipse(0, 0, 9, 4, 0.5 * k, 0, TAU); fs(c, '#6cc26a', 1.5); c.restore(); } }
  coloText(c, 'COLOSSUS CAY', 0, -66, 15, '#7a4a1a');
}
function colo3Map(K, R) {
  const s = R / 120;
  K.cyl({ x: 0, y: 4, r: R * 0.95, rb: R * 1.02, h: 14, col: '#e9cd92', tex: 'sand', seg: 28 });
  const land = K.lathe({ x: 0, y: -8, pts: [[0, -70 * s], [40 * s, -66 * s], [80 * s, -40 * s], [104 * s, -10 * s], [110 * s, 0], [0, 0]], col: '#c9b27a', seg: 24, rough: 1 }); land.scale.z = 0.7;
  for (let i = 0; i < 4; i++) { const a = i * 1.4 + 0.3; K.box({ x: Math.cos(a) * 50 * s, y: -40 * s - (i % 2) * 10 * s, z: Math.sin(a) * 26 * s, w: 16 * s, h: 14 * s, d: 14 * s, col: '#f8f3e8' }); }
  K.sphere({ x: -20 * s, y: -64 * s, z: 0, r: 8 * s, sy: 0.8, col: '#2f72bd' });
  for (const x of [-6, 6, 18]) K.cyl({ x: x * s - 40 * s, y: -66 * s, z: -10 * s, r: 2.5 * s, h: 22 * s, col: '#f2ecdc' });
  K.box({ x: -34 * s, y: -88 * s, z: -10 * s, w: 36 * s, h: 5 * s, d: 12 * s, col: '#f2ecdc' });
  for (let i = 0; i < 5; i++) K.sphere({ x: (-70 + i * 30) * s, y: -30 * s, z: (20 - (i % 2) * 30) * s, r: 9 * s, col: '#7d9450', ico: 1 });
  const W_ = colo3Colossus(K, { x: 60 * s, y: -20 * s, z: 10 * s, s: 0.08 * s }); W_.setHeart(true); W_.eyeCol('#ffd27a', 3);
  K.anim((t) => { W_.idle(t); W_.head.rotation.y = Math.sin(t * 0.7) * 0.5; W_.armR.rotation.z = Math.sin(t * 1.3) * 0.2 - 0.2; });
}

// In 3D, the set already builds every prop; only creatures with their own model are drawn.
for (const id in SCENES) {
  const sc = SCENES[id]; if (sc.island !== 'colossus') continue;
  for (const p of sc.plats || []) { p.low3d = coloLowPlat(sc, p); if ((p.s === 'stone' || p.s === 'crumble') && !p.model3d) p.model3d = coloStonePlat; }
  for (const a of sc.actors || []) if (!a.look && !a.model3d && a.draw) a.model3d = a.name === 'Bronze Owlet' ? (K) => PETS.colo_owlet.model3d(K) : () => { };
}

// THE ORCHARD UNDER THE SEA. The trials unlock a map, but the map shows
// the shoreline before the valley flooded. The players design its replacement.
function coloGardenActive() {
  return coloTrialsDone() === 3 && !F('colo_stair_open') && !F('colo_power') && !coloDone() && !F('colo_harvest');
}
function coloGardenGoal() {
  if (!F('colo_seed_chart')) return 'Take all three tokens to the Oracle.';
  if (!F('colo_seed_beds')) return 'Find Mara in Owl Grove, right of the terraces.';
  if (!F('colo_aqueduct')) return 'Repair the spring in the Valley of the Sleepers.';
  if (!F('colo_jars')) return 'Find the water jars in Laurel Village.';
  return 'Return to the Oracle with the planting plan.';
}
function coloHarvestEnding() {
  if (getF('colo_harvest') === 'kitchen') return [['Thea Pressly', 'Half the grove for the ovens, half for the vats. A month of dinners for all of Laurel. I’ll bring the bread.']];
  if (F('colo_harvest')) return [['Kip', 'Every kid in the village gets a sapling! I’ve named mine Little Tam. It’s taller than me.']];
  return [['Archon Fig', 'It seems the Warden was a gardener. We shall need a very large watering can.']];
}
function coloGardenTalk() {
  if (!F('colo_seed_chart')) return say([['Doro', 'Hold the three tokens together against the window. Their shadows make a map.'],
    ['Oracle Velloa', 'I see our original orchard. A hundred trees in the old harbor. Salty, soggy and entirely underwater.'],
    ['me', 'That’s where Tam keeps trying to go. He’s following a map of a place that’s gone.'],
    ['Oracle Velloa', 'Give him a new one. Mara in Owl Grove has the last six cuttings.'],
    () => { give('colo_tide_map'); setF('colo_seed_chart'); }]);
  if (!F('colo_jars')) return say([['Oracle Velloa', coloGardenGoal()]]);
  say([['Doro', 'Paper would blow right out of his hand. So I carved your new plan into a seed.'],
    ['Oracle Velloa', getF('colo_planting') === 'kitchen' ? 'A grove that feeds a village. I foresee a great many dirty plates.' : 'Six mother trees. In a few years, a sapling in every yard.'],
    ['Doro', 'When you reach his ear, tell him where we moved his garden. I’ll stay here and open the sluice.'],
    () => { setF('colo_harvest', getF('colo_planting')); give('colo_olive_token'); },
    ['Oracle Velloa', 'Now, before I forget, ask me for the key to the Storm Stair.']]);
}
ITEMS.colo_tide_map = { name: 'Tamberon’s lost orchard', desc: 'Three shadows on a scrap of linen.', icon(c) { folkSeal(c, '#649541'); },
  read: { title: 'The old shoreline', style: 'paper', text: 'Tamberon sleeps with a seed from every tree in his pocket. At the first spring rain he replants the trees lost in winter.\nThen the harbor flooded. The orchard disappeared, and the Warden slept on.\nMara keeps the last six cuttings in Owl Grove.' } };
ITEMS.colo_olive_token = { name: 'The smallest map', desc: 'Six trees carved into an olive pit.', icon(c) { ell(c, 32, 33, 19, 27); fs(c, '#aab346'); for (let i = 0; i < 6; i++) { circ(c, 25 + i % 2 * 14, 19 + Math.floor(i / 2) * 14, 4); fs(c, '#624528', 1.5); } },
  read: { title: 'Doro’s tiny writing', style: 'letter', text: 'Dear Tam,\nWe saved your trees. When you feel the little map behind your ear, follow the sound of running water.\nYour neighbors, Laurel Village.' } };
const COLO_GARDEN_INK = { ink: '#193d39', sky: ['#75bfa0', '#f4d8ae', '#bb865a'] };
function coloSeedPuzzle() {
  const land = '433122430122450111550111555511555551';
  const g = folkGrid(13, 63, 62, 41, 6, 6);
  const conflict = (a, b) => a % 6 === b % 6 || Math.floor(a / 6) === Math.floor(b / 6) || land[a] === land[b] ||
    (Math.abs(a % 6 - b % 6) === 1 && Math.abs(Math.floor(a / 6) - Math.floor(b / 6)) === 1);
  const clash = (d, i) => d.trees.some(j => j !== i && conflict(i, j));
  return folkPanel({ ...COLO_GARDEN_INK, id: 'colo_seed_beds', title: 'Mara’s six cuttings', submit: 'Plant',
    brief: 'One tree in each row, each column and each lettered plot. No touching corners.',
    hint: 'Tap soil or press arrows and Space to plant or lift a tree. A red trunk means the roots overlap. All six seedlings are needed.',
    start: () => ({ trees: [] }), hit: g.hit, key: g.key,
    move(d, i) {
      if (d.trees.includes(i)) d.trees = d.trees.filter(j => j !== i);
      else if (d.trees.length < 6) d.trees.push(i);
      else return 'Six trees planted. Lift a tree to try another position.';
    },
    draw(c, d, t) {
      [...land].forEach((zone, i) => {
        const [x, y] = g.point(i);
        folkTile(c, x, y, 59, 38, ['#c9b0ed', '#ffcb90', '#a3d9e4', '#ef9e99', '#f1e5aa', '#abd49d'][zone]);
        folkText(c, 'ABCDEF'[zone], x + 13, y + 20, 15);
        if (d.trees.includes(i)) {
          c.fillStyle = clash(d, i) ? '#c62734' : '#754325'; c.fillRect(x + 32, y + 19, 7, 16);
          circ(c, x + 36 + Math.sin(t * 2 + i), y + 14, 12); fs(c, clash(d, i) ? '#e6605e' : '#397a43', 2);
        }
      }); g.draw(c);
      folkTile(c, 400, 70, 327, 230, '#ffedbf');
      folkText(c, 'MARA’S FIELD BOOK', 564, 100, 20);
      ['Separate rows', 'Separate columns', 'Separate letters', 'No diagonal neighbors'].forEach((s, i) => folkText(c, s, 564, 138 + 30 * i, 18));
      folkText(c, d.trees.length + ' / 6 planted', 564, 273, 20, '#23644b');
    },
    report: d => d.trees.some(i => clash(d, i)) ? 'Red saplings compete for light. Check their row, column, letter and diagonals.' : 'A few clear plots are all that remain of the old orchard.',
    error: d => d.trees.length !== 6 ? 'Give all six cuttings a bed.' : d.trees.some(i => clash(d, i)) ? 'The red trees need more room.' : '',
    hints: ['Look for the narrowest plots. Column one must hold E or F.', 'Count columns from the left. Place D in the second column of row one, then E at the left of row three.', 'One tree per row, top to bottom. Use columns 2, 5, 1, 3, 6, 4.'],
    success: 'All six roots take hold. Then a line of white salt creeps up the stems.',
    complete() { say([['Mara', 'The ground is still salty. A good bath will save the cuttings.'],
      ['Mara', 'There’s a freshwater spring in the Valley of the Sleepers, beyond the empty cradle. Follow the broken tiles.']]); },
  });
}
// N, E, S, W are bits 1, 2, 4, 8. A lit pipe alone is insufficient. The
// actual flow must reach every tile and leave no open end on a cliff edge.
function coloWaterFlow(pipes) {
  const wet = new Set([0]), leaks = new Set();
  function neighbor(i, k) {
    const j = i + [-6, 1, 6, -1][k];
    return j >= 0 && j < 24 && Math.abs(i % 6 - j % 6) <= 1 && pipes[j] & (1 << ((k + 2) % 4)) ? j : -1;
  }
  for (const i of wet) for (let k = 0; k < 4; k++) if (pipes[i] & (1 << k)) {
    const j = neighbor(i, k);
    if (j < 0) leaks.add(i); else wet.add(j);
  }
  return { wet, leaks };
}
function coloSpringPuzzle() {
  const g = folkGrid(18, 65, 73, 61, 6, 4);
  return folkPanel({ ...COLO_GARDEN_INK, id: 'colo_aqueduct', title: 'The hillside aqueduct', submit: 'Open sluice',
    brief: 'Bring spring water to all 24 tiles. Seal every open edge.',
    hint: 'Tap a tile or use arrows and Space to turn it clockwise. Blue is wet. A red dot marks a leak from the flowing section.',
    start: () => ({ pipes: [8, 13, 5, 14, 10, 12, 9, 11, 5, 13, 6, 12, 11, 10, 9, 3, 15, 8, 3, 1, 3, 4, 3, 1] }),
    hit: g.hit, key: g.key,
    move(d, i) { const m = d.pipes[i]; d.pipes[i] = ((m << 1) | (m >> 3)) & 15; },
    draw(c, d, t) {
      const { wet, leaks } = coloWaterFlow(d.pipes);
      d.pipes.forEach((m, i) => {
        const [x, y] = g.point(i);
        folkTile(c, x, y, 71, 59, wet.has(i) ? '#b4e0c8' : '#e9c497');
        c.save(); c.translate(x + 36, y + 30);
        const color = wet.has(i) ? '#1486b6' : '#79594f';
        for (let k = 0; k < 4; k++) if (m & (1 << k)) {
          c.strokeStyle = color; c.lineWidth = 13; c.beginPath(); c.moveTo(0, 0); c.lineTo([0, 37, 0, -37][k], [-31, 0, 31, 0][k]); c.stroke();
        }
        circ(c, 0, 0, i === 0 ? 16 + Math.sin(t * 3) : 8); fs(c, i === 0 ? '#ffda69' : color, 1.5);
        if (leaks.has(i)) { circ(c, 0, 0, 7); fs(c, '#ee453b', 1.5); }
        c.restore();
      }); g.draw(c);
      folkTile(c, 471, 74, 254, 222, '#fff0c7');
      folkText(c, 'GOLD  /  SPRING', 598, 105, 18);
      folkText(c, wet.size + ' / 24', 598, 165, 36, '#116488');
      folkText(c, 'tiles watered', 598, 200, 16);
      folkText(c, leaks.size + ' leaking', 598, 256, 21, '#92352a');
    },
    report: () => 'Start at the gold spring in the top left. Every branch needs a matching channel on the next tile.',
    error: d => { const f = coloWaterFlow(d.pipes); return f.leaks.size ? 'Trace from the spring. There are still red leaks.' : f.wet.size < 24 ? 'A dry section is cut off.' : ''; },
    hints: ['Straight channels along the top run horizontally. The spring must point east.', 'The left edge from top to bottom is east, southeast, north-east-south, northeast.', 'From reset rotate row 1 by 231000, row 2 by 201001, row 3 by 103000 and row 4 by 030103 quarter turns.'],
    success: 'Cool water pours down the hillside and rinses the salt off the roots.',
    complete() { say([[null, 'Clear water bursts from six stone mouths. A tiny bronze hand turns up in the silt. It’s gripping a watering can.'],
      ['me', 'Tam was a gardener. We’ve been calling that watering can his shield for three hundred years.'],
      [null, 'A scratched arrow points to the water jars by the entrance to Laurel Village.']]); },
  });
}
function coloJarPuzzle() {
  const kitchen = getF('colo_planting') === 'kitchen', target = kitchen ? [6, 6, 0] : [4, 7, 1], cap = [12, 7, 5];
  return folkPanel({ ...COLO_GARDEN_INK, id: 'colo_jars', title: kitchen ? 'The village supper' : 'The nursery jars', submit: 'Water beds',
    brief: kitchen ? 'Divide 12 measures equally between the two big jars. Leave the small jar dry.' : 'Save four measures for beds, seven for saplings and one for a cutting.',
    hint: 'Tap one jar and then another. A pour stops when the source empties or the receiving jar fills. No water may be wasted. Keys 1–3.',
    start: () => ({ amounts: [12, 0, 0], held: -1 }), hit: x => x < 10 || x >= 730 ? -1 : Math.floor((x - 10) / 240),
    move(d, i) {
      if (i > 2) return;
      const k = d.held;
      if (k < 0) { if (!d.amounts[i]) return 'That jar is dry.'; d.held = i; return; }
      d.held = -1;
      if (i === k) return;
      const amount = Math.min(d.amounts[k], cap[i] - d.amounts[i]);
      if (!amount) return 'The receiving jar is already full.';
      d.amounts[k] -= amount; d.amounts[i] += amount;
      return 'Poured ' + amount + ' from jar ' + (k + 1) + ' into jar ' + (i + 1) + '.';
    },
    draw(c, d, t) {
      cap.forEach((capacity, i) => {
        const x = 130 + i * 240, y = 238 - 13 * capacity, v = d.amounts[i];
        folkTile(c, x - 103, 67, 206, 238, i === d.held ? '#ffcf5e' : '#fff1cc');
        rr(c, x - 62, y, 124, capacity * 13 + 7, 14); fs(c, '#b66b45', 3);
        if (v) { rr(c, x - 56, 239 - v * 13, 112, v * 13, 8); fs(c, '#5ecadb', 1); }
        for (let k = 1; k < capacity; k++) { c.fillStyle = '#5f3830'; c.fillRect(x - 61, 239 - k * 13, 13, 2); }
        folkTile(c, x - 52, 184, 104, 40, '#fff2d9', v + ' / ' + capacity, 21);
        folkText(c, 'Jar ' + (i + 1) + '    Goal ' + target[i], x, 275, 18);
      });
    },
    report: d => d.held < 0 ? 'Each jar belongs to one plot. The marks were painted on the outside, so you can’t stop halfway.' : 'Choose a jar to fill from jar ' + (d.held + 1) + '.',
    error: d => d.amounts.every((v, i) => v === target[i]) ? '' : 'Compare the amounts with the three goals.',
    hints: kitchen ? ['Use the seven-measure jar to fill the smallest. Two will remain.', 'Empty the small jar back into the largest. Save those two in the small jar and repeat.', 'From reset use jar pairs 12, 23, 31, 23, 12, 23, 31, 23, 12, 23, 31.']
      : ['Fill the small jar twice, tipping both into the middle jar. You’ll be left with three.', 'Pour the full middle jar back into the biggest one. Put the three in the middle before filling the small jar again.', 'From reset use jar pairs 13, 32, 13, 32, 21, 32, 13, 32.'],
    success: 'The soil drinks every drop. A green shoot breaks the surface.',
    complete() { say([['Thea Pressly', kitchen ? 'We can keep both food plots alive! The ovens will be busy this winter.' : 'Even this twig gets a drink. I’ll put Kip’s name on the pot.'],
      ['Thea Pressly', 'Take the planting plan to the Oracle. Tell her the gardener is welcome home.']]); },
  });
}
function coloJarsTalk() {
  if (F('colo_jars')) return say([[null, F('colo_harvest') ? coloHarvestEnding()[0][1] : coloGardenGoal()]]);
  if (F('colo_planting')) return openPuzzle(coloJarPuzzle());
  say([['Thea Pressly', 'We have twelve measures of fresh water. Enough for two big plots, or a nursery and a little garden.'],
    ['Thea Pressly', 'The kitchen feeds everyone this winter. A nursery starts a grove in every yard next year. Choose where the water goes.'],
    { choices: [
      ['Grow food for the village kitchen.', [() => setF('colo_planting', 'kitchen')]],
      ['Give every family a sapling.', [() => setF('colo_planting', 'nursery')]],
    ] }], () => openPuzzle(coloJarPuzzle()));
}
SCENES.colo_grove.actors.push({ name: 'Mara', x: 1290, y: 460, look: { ...COLO_LOOK.nell, hair: 'curly', hairColor: '#f1d9bb', hat: 'flower', hatColor: '#fd8648', shirt: '#388261' },
  cond: () => F('colo_seed_chart'), talk() {
    if (F('colo_seed_beds')) return say([['Mara', F('colo_harvest') ? 'I saved one of the new leaves for you. Press it between two pages.' : coloGardenGoal()]]);
    say([['Mara', 'Six cousins from six little groves. Plant them apart. An illness that gets one won’t get them all.'],
      ['Mara', 'One to a row, one to a column, one to a family plot. No touching corners.']], () => openPuzzle(coloSeedPuzzle()));
  } });
SCENES.colo_sleepers.actors.push({ name: 'Hillside Spring', x: 1880, y: 460, w: 135, h: 132, behind: true, cond: () => F('colo_seed_beds'),
  talk() { if (!F('colo_aqueduct')) return openPuzzle(coloSpringPuzzle()); say([[null, F('colo_harvest') ? 'Tiny olive leaves are sailing down the channels.' : coloGardenGoal()]]); },
  draw(c) { folkTile(c, -60, -95, 120, 95, '#72c6da', 'SPRING'); },
  model3d(K) {
    for (let i = 0; i < 3; i++) K.box({ x: 0, y: -i * 37, z: -25, w: 154 - i * 38, h: 38, d: 58, tex: 'stone', col: '#d1b581' });
    K.cyl({ x: 0, y: -101, z: -25, r: 34, h: 14, col: '#47aab0' });
    if (F('colo_aqueduct')) K.motes({ x1: -33, x2: 33, y1: -110, y2: -4, z1: 2, z2: 13, n: 28, kind: 'fall', col: '#b5f7ff', size: 6 });
  } });
SCENES.colo_village.actors.push({ name: 'Water Jars', x: 207, y: 460, w: 158, h: 150, behind: true, cond: () => F('colo_aqueduct'), talk: coloJarsTalk,
  draw(c) { folkTile(c, -78, -82, 155, 82, '#f5bb71', 'JARS'); },
  model3d(K) {
    for (let i = 0; i < 3; i++) {
      const x = i * 52 - 52, s = 1.1 - i * 0.16;
      K.lathe({ x, y: 0, z: -6, s, pts: [[0, 0], [16, 0], [23, -41], [11, -58], [13, -66], [0, -66]], col: '#bf6037' });
      K.torus({ x, y: -39 * s, z: -6, r: 23 * s, t: 2, col: '#f0c86f', rx: Math.PI / 2 });
      if (F('colo_harvest')) {
        K.cyl({ x, y: -55 * s, z: -6, h: 47, r: 3, col: '#66462d' });
        K.sphere({ x, y: -105 * s, z: -6, r: 24, col: getF('colo_harvest') === 'kitchen' ? '#a6ac4b' : '#588c41', ico: 1 });
      }
    }
  } });
