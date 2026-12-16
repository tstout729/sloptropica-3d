// ============================================================
// VOLTAGE BAY — superheroes in a comic-book city.
// A storm cracks the Bottle (the floating super-prison) and four
// goofy supervillains burst out over the city. Train at Bolt Academy, earn
// Super Bound, capture the villains in any order, and unmask the inside job.
// Pier 9 → Sparkline Plaza → Bolt Academy → four captures → the Skyline Run
// → the Voltstone Core.  Everything here is original.
// ============================================================
ISLANDS.volt = {
  name: 'Voltage Bay', tag: 'Four villains broke out of the Bottle. All four want to tell you who opened it.', order: 6,
  start: 'volt_pier', spawn: { x: 330, y: 460 },
  map: { x: 470, y: 470 }, stampColor: '#ffcf2a', secrets: 6, music: 'volt',
  locked: () => !S || S.stamps.filter((s) => ['cove', 'moss', 'frost', 'comet', 'hollow', 'volt', 'colossus', 'tangle'].includes(s)).length < 1,
  lockedHint: 'Earn any island stamp to chart this one.', lockedLabel: 'Uncharted (storm)',
  intro: 'Voltage Bay is the brightest city in the isles: neon signs, a hero academy, and a glass super-prison called the Bottle floating over the harbor. The forecast says sunny. The forecast is wrong.',
  goal: () => voltGoal(),
  objective: () => {
    if (F('volt_done') || F('volt_boss_won')) return voltGoal();
    if (F('volt_chased')) return F('volt_bossin') ? 'Disable Gallant’s suit in the Core.' : 'Direct a rescue with Fizz or confront Gallant.';
    if (F('volt_accused')) return voltGoal();
    if (voltCaps() === 4 || (voltCaps() >= 2 && !F('volt_twist'))) return voltGoal();
    if (F('volt_bell')) return 'Catch the escapees (' + voltCaps() + '/4). Hear their side.';
    return voltGoal();
  },
  encore: () => voltTramPuzzle(),
  quests: () => voltQuests(),
  bonus: () => voltBonus(),
  rewardCoins: 180, rewardOutfit: 'volt_hero',
  mapArt(c, t) { voltMapArt(c, t); },
  map3d(K, R) { voltMap3d(K, R); },
  cardArt(c, t, w, h) { voltCardArt(c, t, w, h); },
  stamp(c, t) { voltStampArt(c, t); },
  comicIntro: () => voltComicIntro(),
  comicOutro: () => voltComicOutro(),
  env3d: { sky: ['#2f7fe0', '#77c2ff', '#ffe6b0'], fog: ['#cfe4ff', 2600, 11000], sun: ['#fff0d0', 3.1, [-0.45, 0.8, 0.55]], hemi: ['#d0e6ff', '#7a6a8a', 1.15], env: 0.6, exposure: 1.05, bloom: [0.5, 0.5, 0.82], grade: { sat: 1.22, con: 1.07, vig: 0.3, warm: [1.05, 1.0, 0.95], cool: [0.93, 0.98, 1.08] } },
};

// A bouncy, heroic march: bright square lead, big drums, a hopeful chord climb.
SONGS.volt = { bpm: 132, root: 349, wave: 'square', swing: 0.08, pad: 'triangle',
  mel: [0, null, 4, 7, 12, null, 11, 12, 14, null, 12, 9, 7, null, null, null, 5, null, 9, 12, 17, null, 16, 14, 12, null, 14, 16, 12, null, null, null],
  bass: [0, 0, 7, 0, 5, 5, 9, 5, 7, 7, 11, 7, 0, 7, 12, 7],
  chords: [[0, 4, 7], [5, 9, 12], [7, 11, 14], [0, 4, 7, 12]], drums: 'k.hsk.hsk.ksh.hs' };
SONGS.volt_chase = { bpm: 168, root: 330, wave: 'square', swing: 0.05, pad: 'sawtooth',
  mel: [0, 3, 7, 10, 12, 10, 7, 3, 5, 8, 12, 15, 17, 15, 12, 8, 0, 3, 7, 10, 12, 15, 19, 17, 15, null, 12, null, 14, null, 15, null],
  bass: [0, 0, 12, 0, 5, 5, 17, 5, 3, 3, 15, 3, 7, 7, 19, 7],
  chords: [[0, 3, 7], [5, 8, 12], [3, 7, 10], [7, 11, 14]], drums: 'kshsk.hskshsk.ss' };
SONGS.volt_boss = { bpm: 150, root: 294, wave: 'sawtooth', swing: 0.04, pad: 'square',
  mel: [0, null, 0, 3, null, 5, 6, null, 7, null, 6, 5, 3, null, 0, null, 12, null, 10, 7, null, 6, 7, null, 3, null, 5, 6, 7, null, null, null],
  bass: [0, 0, 0, 0, 6, 6, 6, 6, 5, 5, 5, 5, 7, 7, 3, 3],
  chords: [[0, 3, 7], [6, 9, 13], [5, 8, 12], [7, 10, 14]], drums: 'k.skk.skk.sks.ss' };
SONGS.volt_win = { bpm: 120, root: 392, wave: 'triangle', swing: 0.15, pad: 'sine',
  mel: [0, 4, 7, 12, null, 11, 12, null, 9, null, 7, 4, 5, null, null, null, 7, null, 9, 11, 12, null, 14, 12, 11, null, 7, null, 12, null, null, null],
  bass: [0, 7, 4, 7, 5, 9, 12, 9, 7, 11, 14, 11, 0, 7, 12, 7],
  chords: [[0, 4, 7], [5, 9, 12], [7, 11, 14], [0, 4, 7]], drums: 'k.h.s.h.k.hks.h.' };

OUTFITS.volt_hero = { name: 'Voltage Champion', price: 0, look: { shirt: '#ffd23a', pattern: 'star', extra: 'cape', extraColor: '#2f5ac8', pants: '#2f5ac8', shoes: '#e8524a', glasses: 'shades', hat: 'none', scarf: '#e8524a' } };

// ---------- the cast ----------
const VOLT_LOOK = {
  fizz: { skin: '#8a5a3c', hair: 'curly', hairColor: '#2a1a14', hat: 'goggles', hatColor: '#ffd25a', shirt: '#ff7a3a', pattern: 'star', extra: 'backpack', extraColor: '#3a6ad8', pants: '#3a3350', shoes: '#ffd25a', eyes: 'wide', body: 'small', freckles: true },
  gallant: { skin: '#f2c9a0', hair: 'wavy', hairColor: '#ece6d6', hat: 'none', shirt: '#2f5ac8', pattern: 'star', extra: 'cape', extraColor: '#e8524a', pants: '#24346e', shoes: '#e8524a', mustache: '#ece6d6', body: 'tall', eyes: 'happy' },
  kilo: { skin: '#c98d62', hair: 'bun', hairColor: '#3a2a20', hat: 'helmet', hatColor: '#ffd25a', shirt: '#4a5a6a', pattern: 'plain', extra: 'overalls', extraColor: '#ff8a2a', glasses: 'round', pants: '#ff8a2a', shoes: '#2a2a2a', body: 'tall', eyes: 'sleepy' },
  coach: { skin: '#a86e48', hair: 'mohawk', hairColor: '#1a1a1a', hat: 'bandana', hatColor: '#e8524a', shirt: '#e8524a', pattern: 'stripe', extra: 'none', pants: '#2a2a3a', shoes: '#ffffff', body: 'round', eyes: 'wide', beard: '#1a1a1a' },
  warden: { skin: '#e7b48e', hair: 'bald', hairColor: '#8a5a3a', hat: 'cap', hatColor: '#2a3a6a', shirt: '#3a4a8a', pattern: 'plain', extra: 'tie', extraColor: '#ffd25a', pants: '#22223a', shoes: '#22223a', mustache: '#8a5a3a', body: 'round', eyes: 'sleepy' },
  mayor: { skin: '#5a3a26', hair: 'bun', hairColor: '#e6e0f0', hat: 'tophat', hatColor: '#9b4ad8', shirt: '#9b4ad8', pattern: 'dots', extra: 'necklace', extraColor: '#ffd25a', pants: '#3a2a5a', shoes: '#ffd25a', lips: true, eyes: 'happy' },
  scoop: { skin: '#f8dcc0', hair: 'tuft', hairColor: '#e8824a', hat: 'cap', hatColor: '#8a6a4a', shirt: '#f4ead8', pattern: 'plaid', extra: 'vest', extraColor: '#6a4a3a', pants: '#4a4a6a', freckles: true, body: 'small' },
  frostina: { skin: '#f2c9a0', hair: 'ponytail', hairColor: '#ff8fb8', hat: 'cap', hatColor: '#7fd6ff', shirt: '#ffffff', pattern: 'dots', extra: 'apron', extraColor: '#7fd6ff', pants: '#5a7ab8', shoes: '#ff8fb8', eyes: 'happy' },
  bev: { skin: '#c98d62', hair: 'long', hairColor: '#eeeef4', hat: 'sunhat', hatColor: '#e8d08a', shirt: '#4a8a6a', pattern: 'plain', extra: 'overalls', extraColor: '#3a5a8a', glasses: 'round', pants: '#3a5a8a', body: 'round', eyes: 'sleepy' },
  kid: { skin: '#f8dcc0', hair: 'spiky', hairColor: '#4a7bd8', hat: 'none', shirt: '#6cc26a', pattern: 'star', extra: 'cape', extraColor: '#ffd25a', pants: '#3a3350', body: 'small', eyes: 'wide' },
  kid2: { skin: '#a86e48', hair: 'ponytail', hairColor: '#1a1a1a', hat: 'headphones', hatColor: '#ff4ad8', shirt: '#4ad8d0', pattern: 'heart', extra: 'cape', extraColor: '#ff4ad8', pants: '#2a2a4a', body: 'small', eyes: 'happy' },
  // the four villains
  sogg: { skin: '#cfe6dc', hair: 'long', hairColor: '#4a7a6a', hat: 'pirate', hatColor: '#2a5a7a', shirt: '#3a8ac8', pattern: 'stripe', extra: 'backpack', extraColor: '#7fd6ff', pants: '#2a3a5a', shoes: '#ffd25a', beard: '#4a7a6a', body: 'round', eyes: 'sleepy' },
  stat: { skin: '#f8dcc0', hair: 'curly', hairColor: '#c86aff', hat: 'none', shirt: '#2a2440', pattern: 'star', extra: 'cape', extraColor: '#c86aff', pants: '#2a2440', shoes: '#ff4ad8', lips: true, glasses: 'shades', body: 'tall', eyes: 'happy' },
  baron: { skin: '#e9c2a0', hair: 'bald', hairColor: '#8a8aa0', hat: 'tophat', hatColor: '#3a3a4a', shirt: '#9a9ab0', pattern: 'plain', extra: 'cape', extraColor: '#5a5a7a', glasses: 'monocle', mustache: '#8a8aa0', pants: '#3a3a4a', shoes: '#3a3a4a', body: 'small', eyes: 'wide' },
};
const VOLT_N = { fizz: 'Fizz', gallant: 'Headmaster Gallant', kilo: 'Director Kilowatt', coach: 'Coach Thunderclap', warden: 'Warden Brick', mayor: 'Mayor Wattson', scoop: 'Scoop', frostina: 'Frostina', bev: 'Bait Bev', sogg: 'Captain Soggbottom', stat: 'Lady Static', baron: 'The Pigeon Baron', gloop: 'Gloopzilla' };

// hero suit colourways (the hero costume is a temporary form during captures)
const VOLT_SUITS = [
  { name: 'Thunder', shirt: '#ffd23a', extraColor: '#2f5ac8', pants: '#2f5ac8', shoes: '#e8524a', scarf: '#e8524a' },
  { name: 'Ruby', shirt: '#e8423a', extraColor: '#ffd25a', pants: '#2a2a3a', shoes: '#ffd25a', scarf: '#ffd25a' },
  { name: 'Nova', shirt: '#7a4ad8', extraColor: '#3ad8b0', pants: '#2a2050', shoes: '#3ad8b0', scarf: '#3ad8b0' },
];
function voltSuitLook() { const s = VOLT_SUITS[getF('volt_suitcol', 0)] || VOLT_SUITS[0]; return { shirt: s.shirt, pattern: 'star', extra: 'cape', extraColor: s.extraColor, pants: s.pants, shoes: s.shoes, glasses: 'shades', scarf: s.scarf, hat: 'none' }; }
function voltSuitUp() { if (F('volt_suit') && !(P.form && P.form.voltSuit)) { setForm({ name: 'hero', voltSuit: true, look: voltSuitLook() }); } }
function voltCivvies() { if (P.form && P.form.voltSuit) { P.form = null; } }
const voltHN = () => S && S.flags.volt_hname ? S.flags.volt_hname : 'Rookie';

// ---------- state helpers ----------
const VOLT_VILLAINS = ['sogg', 'stat', 'baron', 'gloop'];
const voltCaught = (v) => F('volt_cap_' + v);
const voltCaps = () => VOLT_VILLAINS.filter(voltCaught).length;
const voltPowerOn = () => F('volt_bell');
function voltSecretToast() { const n = Object.keys(S.collected).filter((k) => k.startsWith('secret_volt')).length; toast(`Secret found! ${n} of ${ISLANDS.volt.secrets} on this island`); sfx('secret'); }
// Super Bound is always on inside Voltage Bay once earned (so swapping powers can never strand you)
function voltMods() { return hasPower('volt_bound') && S.power !== 'volt_bound' ? { jump: 1.3, airJumps: 1 } : null; }

// ---------- items ----------
ITEMS.volt_comm = { name: 'Hero Comm', desc: 'Fizz’s home-made wristband. It beeps, it boops, it tracks villains.', icon(c) { rr(c, 10, 24, 44, 22, 8); fs(c, '#3a6ad8'); rr(c, 20, 16, 24, 34, 6); fs(c, '#2a2440'); rr(c, 23, 20, 18, 22, 4); fs(c, '#7dffb0'); c.fillStyle = '#ffd25a'; star(c, 32, 31, 6, 2.5); c.fill(); }, read: () => voltCommNote() };
ITEMS.volt_handbook = { name: 'Hero Handbook', desc: 'Bolt Academy’s official guide. Chapter 1: Capes Are Not Parachutes.', icon(c) { rr(c, 12, 10, 40, 46, 4); fs(c, '#e8524a'); rr(c, 16, 14, 32, 38, 3); fs(c, '#fff3d6'); c.fillStyle = '#ffd25a'; c.beginPath(); c.moveTo(34, 18); c.lineTo(24, 34); c.lineTo(31, 34); c.lineTo(27, 48); c.lineTo(40, 29); c.lineTo(32, 29); c.closePath(); fs(c, '#ffd25a', 2); }, read: () => voltHandbook() };
ITEMS.volt_balloon = { name: 'Charged Balloon', desc: 'Rubbed on wool until it crackles. Static cling at its finest.', icon(c) { ell(c, 32, 26, 16, 19); fs(c, '#ff4ad8'); c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(32, 45); c.quadraticCurveTo(26, 52, 34, 60); c.stroke(); c.fillStyle = '#ffd25a'; c.font = '800 12px Nunito'; c.fillText('–', 26, 24); c.fillText('–', 34, 32); } };
ITEMS.volt_rod = { name: 'Grounding Rod', desc: 'A steel pipe wired to a coil of copper wire. Lightning’s favourite shortcut to the ground.', icon(c) { rr(c, 28, 6, 8, 46, 3); fs(c, '#a8b4c8'); c.strokeStyle = '#d9822a'; c.lineWidth = 4; c.beginPath(); c.moveTo(32, 48); c.bezierCurveTo(10, 50, 54, 58, 20, 60); c.stroke(); } };
ITEMS.volt_whistle = { name: 'Pigeon Whistle', desc: 'A silver whistle with three holes: LOW, MID and HIGH. Smells faintly of birdseed.', icon(c) { rr(c, 10, 24, 38, 16, 8); fs(c, '#c8d0e0'); circ(c, 46, 32, 10); fs(c, '#c8d0e0'); for (const x of [18, 26, 34]) { circ(c, x, 32, 3); fs(c, INK, 1); } } };
ITEMS.volt_cone = { name: 'Mega Freeze Cone', desc: 'Nine scoops of Arctic Blast on a waffle cone the size of your arm. Brain freeze guaranteed.', icon(c) { c.beginPath(); c.moveTo(22, 30); c.lineTo(42, 30); c.lineTo(32, 60); c.closePath(); fs(c, '#d9a25a'); for (const [x, y, col] of [[25, 26, '#7fd6ff'], [39, 26, '#ff8fb8'], [32, 16, '#fff3d6'], [32, 6, '#7fd6ff']]) { circ(c, x, y, 9); fs(c, col); } } };
ITEMS.volt_keycard = { name: 'Bent Key Card', desc: 'Pecked from a pigeon nest. BOLT ACADEMY · STAFF · No. 0… and a peck hole where the last number was. Whoever dropped this opened the Bottle.', icon(c) { c.save(); c.translate(32, 32); c.rotate(-0.15); rr(c, -24, -16, 48, 32, 5); fs(c, '#2f5ac8'); c.fillStyle = '#ffd25a'; c.fillRect(-20, -10, 12, 9); c.fillStyle = '#fff'; c.font = '800 11px Nunito'; c.fillText('0', 2, 8); c.fillStyle = '#1e1a30'; c.beginPath(); c.arc(15, 4, 4.5, 0, TAU); c.fill(); c.restore(); } };
ITEMS.volt_slimeprint = { name: 'Slime Print', desc: 'Gloopzilla’s wobbly cast of a hand: a rubber glove with a STAR-shaped patch on the palm.', icon(c) { ell(c, 32, 34, 24, 22); fs(c, '#7af07a'); c.fillStyle = 'rgba(30,90,40,.6)'; rr(c, 22, 26, 20, 22, 6); c.fill(); for (let i = 0; i < 4; i++) { rr(c, 22 + i * 5, 14, 4, 14, 2); c.fill(); } c.fillStyle = '#ffd25a'; star(c, 32, 38, 6, 2.6); c.fill(); } };
ITEMS.volt_gloves = { name: 'Rubber Gloves', desc: 'Thick insulating gloves from Director Kilowatt. Rubber doesn’t let electricity through.', icon(c) { for (const [x, r] of [[22, -0.2], [42, 0.2]]) { c.save(); c.translate(x, 34); c.rotate(r); rr(c, -9, -10, 18, 24, 6); fs(c, '#ffd23a'); for (let i = 0; i < 3; i++) { rr(c, -8 + i * 6, -20, 5, 12, 2); fs(c, '#ffd23a', 1.5); } c.fillStyle = '#f0641e'; star(c, 0, 3, 6.5, 2.8); c.fill(); c.lineWidth = 1; c.strokeStyle = INK; c.stroke(); c.restore(); } } };   // yellow Star-Grips: the star patch is the clue
ITEMS.volt_sprinkles = { name: 'Sprinkle Cone', desc: 'A tiny cone, absolutely smothered in rainbow sprinkles. Small slimes find these irresistible.', icon(c) { c.beginPath(); c.moveTo(24, 30); c.lineTo(40, 30); c.lineTo(32, 56); c.closePath(); fs(c, '#d9a25a'); circ(c, 32, 24, 11); fs(c, '#fff3d6'); for (let i = 0; i < 8; i++) { c.fillStyle = ['#ff4ad8', '#3ae8ff', '#ffe14a', '#5aff8a'][i % 4]; c.fillRect(24 + (i * 7) % 16, 16 + (i * 5) % 14, 4, 2); } } };
ITEMS.volt_cable = { name: 'Grounding Cable', desc: 'A fat copper cable clamped to an earth stake. Hook the top end to the lightning rod.', icon(c) { c.strokeStyle = '#d9822a'; c.lineWidth = 6; c.beginPath(); c.arc(32, 34, 16, 0.3, 5.8); c.stroke(); rr(c, 40, 8, 12, 14, 3); fs(c, '#a8b4c8'); } };

recipe('volt_balloon', 'volt_handbook', 'volt_balloon', 'The handbook says: rub a balloon on wool and it steals tiny charged bits called electrons. Now it’s charged and clingy!');

// ---------- the power ----------
POWERS.volt_bound = { name: 'Super Bound', island: 'volt', color: '#ffd23a', desc: 'Leap way higher, and jump again in mid-air! (Always on while equipped: press jump twice.)',
  passiveMsg: 'Super Bound is always on: jump, then jump again in mid-air!',
  mods: { jump: 1.3, airJumps: 1 },
  icon(c) { c.save(); c.translate(32, 32); circ(c, 0, 0, 28); fs(c, '#2f5ac8'); c.fillStyle = '#ffd23a'; c.beginPath(); c.moveTo(4, -22); c.lineTo(-12, 4); c.lineTo(-1, 4); c.lineTo(-6, 22); c.lineTo(13, -6); c.lineTo(2, -6); c.closePath(); fs(c, '#ffd23a', 2.5); for (const k of [-1, 1]) { c.strokeStyle = '#fff6e0'; c.lineWidth = 3; c.beginPath(); c.moveTo(k * 18, 14); c.lineTo(k * 22, 20); c.stroke(); } c.restore(); } };
PETS.volt_gloopling = { name: 'Gloopling', desc: 'A tiny, friendly blob of Voltage Bay slime. Leaves little green footprints. Loves sprinkles.', price: 0, where: 'Voltage Bay bonus quest', fly: false, lines: ['Blorp!', 'Gloop gloop!', '*happy wobble*', 'Sprinkles?', 'Blub!'],
  model3d(K, pet) { const g = K.group({ x: 0, y: 0, z: 0, dynamic: true }); const body = K.sphere({ parent: g, x: 0, y: -14, r: 16, sy: 0.85, col: '#6aee6a', rough: 0.25, glow: 0.12, emissive: '#2a8a2a' }); for (const k of [-1, 1]) { K.sphere({ parent: g, x: k * 6, y: -20, z: 12, r: 4.5, col: '#ffffff' }); K.sphere({ parent: g, x: k * 6, y: -20, z: 16, r: 2.2, col: '#1a1a2a' }); } K.sphere({ parent: g, x: 0, y: -31, r: 4, col: '#ff8fb8' }); return (t, dt, p) => { const s = 1 + Math.sin(t * 7) * 0.06; body.scale.set(16 * s, 16 * 0.85 / s, 16 * s); }; },
  draw(c, t) { ell(c, 0, -14, 16 * (1 + Math.sin(t * 7) * 0.06), 14); fs(c, '#6aee6a'); for (const k of [-1, 1]) { circ(c, k * 6, -18, 4); fs(c, '#fff', 1.5); circ(c, k * 6, -17, 2); c.fillStyle = INK; c.fill(); } } };

// ---------- badges ----------
BADGES.volt_rookie = { name: 'Suited Up', desc: 'Picked a hero name and put on the cape at Bolt Academy.' };
BADGES.volt_bottled = { name: 'Bottled Up', desc: 'Captured all four escaped supervillains of Voltage Bay.' };
BADGES.volt_sleuth = { name: 'Inside Job', desc: 'Named the traitor on your very first try.' };
BADGES.volt_grounded = { name: 'Well Grounded', desc: 'Stopped the Gallant-Tron from the Core or the rescue radio.' };
BADGES.volt_untouchable = { name: 'Untouchable', desc: 'Dodge every zap in the Core or make every rescue call in the right order.', secret: true };
BADGES.volt_sprint = { name: 'Faster Than a Drone', desc: 'Finished the Skyline Run time trial in under 25 seconds.' };

// The local press archive
SAGA.volt_file1 = { n: 12, island: 'volt', title: 'Correction, page one', style: 'paper',
  text: 'THE SPARKLINE EXTRA\nA correction to every issue we printed this season. We counted a rescue for whoever stood nearest the camera. We seldom asked who made the catch.\nWe have removed our hero league table. In its place you will find the names of the school crossing guards, the volunteer divers and everyone who keeps this city running when the lights go out.\n— Scoop, editor, photographer and very embarrassed statistician' };
SAGA.volt_file2 = { n: 13, island: 'volt', title: 'A clipping in the Warden’s locker', style: 'paper',
  text: 'TWELVE YEARS AGO. A rookie hero called Captain Gallant carried thirteen people down an apartment stairwell before anyone thought of fetching a camera.\nIn the margin: “I was number thirteen. I wish he remembered that day the way I do.” — Brick' };

// ---------- journal ----------
function voltGoal() {
  if (F('volt_done')) return S.stamps.includes('volt') ? 'Try the bonus quests in your Journal' : 'Collect your island stamp';
  if (!F('volt_hook')) return 'Look up at the Bottle!';
  if (!F('volt_speech')) return 'Follow Fizz up to Bolt Academy';
  if (!F('volt_suit')) return 'Pick a hero name in the Great Hall';
  if (!F('volt_bell')) return 'Pass Coach Thunderclap’s training in the Dome';
  if (voltPressActive()) return voltPressGoal();
  if (voltCaps() >= 2 && !F('volt_twist')) return 'Answer the Warden’s call at City Hall';
  if (voltCaps() < 4) return `Capture the escaped villains (${voltCaps()} of 4)`;
  if (!F('volt_accused')) return voltAsked() < 4 ? `Ask every suspect the case questions (${voltAsked()} of 4)` : 'Solve the case board in the Warden’s Office';
  if (!F('volt_reveal')) return 'Go to the ceremony in Sparkline Plaza';
  if (!F('volt_chased')) return 'Chase the drone! (Plaza fire escape)';
  if (!F('volt_boss_won')) return F('volt_bossin') ? 'Stop the Gallant-Tron in the Voltstone Core' : 'Radio the four deputies with Fizz or enter the Voltstone Core';
  if (!F('volt_ceremony')) return 'Celebrate in Sparkline Plaza';
  return 'See what Director Kilowatt found in the Core';
}
function voltQuests() {
  const q = [];
  q.push({ name: 'Join Bolt Academy', done: F('volt_suit'), hint: 'Fizz is waiting in the Great Hall, up the steps from the plaza.' });
  if (F('volt_speech')) q.push({ name: 'Earn your power', done: F('volt_bell'), hint: 'In the Training Dome: rub balloons on the wool mat, stick them to the wall and climb to the bell.' });
  if (F('volt_bell')) {
    q.push({ name: 'Capture Captain Soggbottom', done: voltCaught('sogg'), hint: 'Harbor Street is flooding. That giant sponge billboard looks VERY absorbent.' });
    q.push({ name: 'Capture Lady Static', done: voltCaught('stat'), hint: 'Tram Yard. She’s full of static: give her a path to the ground. Read the magnet sign!' });
    q.push({ name: 'Capture the Pigeon Baron', done: voltCaught('baron'), hint: 'Up the fire escape. Find his whistle and work out the pigeons’ homing call.' });
    q.push({ name: 'Capture Gloopzilla', done: voltCaught('gloop'), hint: 'Bayside Park. He’s hungry. The ice-cream truck’s freezer needs a working circuit.' });
  }
  if (voltPressActive() || F('volt_press_done')) q.push({ name: 'Investigate the hero league', done: F('volt_press_done'), hint: voltPressGoal() });
  if (voltCaps() >= 2 && !F('volt_twist')) q.push({ name: 'Answer the Warden’s call', done: false, hint: 'Visit Warden Brick in City Hall. The entrance is in Sparkline Plaza.' });
  if (F('volt_twist')) q.push({ name: 'Solve the inside job', done: F('volt_accused'), hint: 'Each villain gives one clue, and each clue fits more than one suspect. Ask every suspect the case questions, then cross people off on the case board until one is left.' });
  if (F('volt_twist') && !F('volt_accused')) {
    q.push({ name: 'Clue: read the staff board', done: F('volt_fact_board'), hint: 'It hangs in the Great Hall of Bolt Academy.' });
    q.push({ name: 'Clue: talk to every suspect', done: F('volt_fact_kilo') && F('volt_fact_coach') && F('volt_fact_mayor') && F('volt_fact_gallant'), hint: 'Pick “Ask the case questions”. Director Kilowatt and the Mayor are in the plaza, the Coach is in the Dome, the Headmaster is in the Great Hall.' });
  }
  if (F('volt_reveal')) q.push({ name: 'Stop Headmaster Gallant', done: F('volt_boss_won'), hint: 'Chase the drone. At the Voltworks, ask Fizz for the rescue radio or go into the Core to tackle Gallant’s suit yourself.' });
  q.push({ name: 'Find Voltage Bay’s secrets', done: Object.keys(S.collected).filter((k) => k.startsWith('secret_volt')).length >= ISLANDS.volt.secrets, hint: 'High ledges, back alleys and places only a Super Bound can reach.' });
  return q;
}
function voltBonus() {
  return [
    { name: 'Skyline Sprint: beat the Run in under 25 seconds', done: S.badges && S.badges.includes('volt_sprint'), hint: `Ask Coach Thunderclap in the Training Dome for a time trial. Best: ${getF('volt_trial_best', 0) ? getF('volt_trial_best', 0).toFixed(1) + 's' : 'none yet'}.` },
    { name: 'Befriend the Gloopling', done: S.pets && S.pets.includes('volt_gloopling'), hint: 'Something small and green wobbles near the park fountain. Frostina sells sprinkle cones…' },
    { name: 'Open the Warden’s old locker in the Bottle', done: S.saga && S.saga.includes('volt_file2'), hint: 'Ride the Tether Lift at the Voltworks. The locker code is the number of cells in the Bottle, read top to bottom.' },
  ];
}
function voltCommNote() {
  const st = (v) => F('volt_first_responder') ? 'RESCUE DEPUTY' : voltCaught(v) ? 'CAPTURED ✔' : 'at large';
  const clues = [];
  if (voltCaught('sogg')) clues.push('• Soggbottom: the cell door opened from INSIDE, and the stranger smelled of *peppermint*.');
  if (voltCaught('stat')) clues.push('• Lady Static: the stranger whispered: *“Chins up, capes out!”*');
  if (voltCaught('baron')) clues.push('• Pigeon Baron: his pigeons stole a shiny key card: *Bolt Academy STAFF*, the number pecked off.');
  if (voltCaught('gloop')) clues.push('• Gloopzilla: a slime print of a rubber glove with a *star patch*.');
  if (clues.length && F('volt_twist')) clues.push('Not one of these clues fits only ONE person. Ask the suspects, then put the clues together on the case board.');
  return { title: 'Hero Comm', style: 'paper', text: `HERO NAME: ${voltHN()}\n` + `Captain Soggbottom — ${st('sogg')} (Harbor Street)\nLady Static — ${st('stat')} (Tram Yard)\nThe Pigeon Baron — ${st('baron')} (Rooftops)\nGloopzilla — ${st('gloop')} (Bayside Park)\n` + (clues.length ? 'CLUES\n' + clues.join('\n') : 'No clues yet. Capture a villain and ask nicely.') };
}
function voltHandbook() {
  return { title: 'The Bolt Academy Hero Handbook', style: 'book', text: '*Rule 1:* Capes are not parachutes.\n*Circuits:* electricity only flows around a complete loop, from the battery, through the wires and back again. Open a switch (or cut a wire) anywhere in a simple loop and EVERYTHING on it stops.\n*Conductors* let electricity through: copper, steel, iron, aluminium, salty water. *Insulators* block it: rubber, plastic, wood, glass, string.\n*Static electricity:* rub a balloon on wool and it grabs tiny charged bits called electrons. Charged things cling to walls and make hair stand up. Touch something connected to the ground and ZAP: the charge rushes away.\n*Magnets* pull iron and steel. They do NOT pull copper, aluminium or plastic.\n*Lightning* is giant static. It always looks for the easiest path to the ground. A lightning rod and a thick cable give it one.' };
}

// ============================================================
// runtime state + shared helpers
// ============================================================
const VOLT = { hook: { stage: 0, t: 0, sogg: false, fizz: false }, barks: [], snooze: 0, swoop: 0, sp: null, boss: { t: 0, fire: 2, pullT: 0, pull: 0, strikes: [], hits: 0, wasHurt: false, magnet: 0, dark: 0, lock: false }, chase: { t: 0, cps: [], trial: false, hang: false, done: false }, sponge: 0, rodYank: 0, gloopShrink: 0, baronFly: 0 };
// a comic speech bubble that doesn't pause the game (villain taunts)
function voltBark(who, text, dur = 2.8) { VOLT.barks = VOLT.barks.filter((b) => b.who !== who); VOLT.barks.push({ who, text, t: 0, dur }); }
function voltDrawBarks(c) {
  for (const b of VOLT.barks) {
    b.t += 1 / 60; const a = activeActors().find((q) => q.name === b.who); if (!a) continue;
    const k = Math.min(1, b.t * 6) * Math.min(1, (b.dur - b.t) * 3); if (k <= 0) continue;
    c.save(); c.globalAlpha = k; c.font = '800 15px Sniglet, Nunito, sans-serif';
    const lines = wrapText(c, b.text, 220), w = Math.max(...lines.map((l) => c.measureText(l).width)) + 22, h = lines.length * 18 + 14;
    const x = clamp(a.x - w / 2, cam.x + 8, cam.x + W - w - 8), y = Math.max(cam.y + 8, a.y - actorH(a) - h - 14 + (a.barkY || 0));
    rr(c, x, y, w, h, 10); c.fillStyle = '#fff8e6'; c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    c.beginPath(); c.moveTo(clamp(a.x - 8, x + 10, x + w - 20), y + h - 1); c.lineTo(clamp(a.x + 8, x + 18, x + w - 10), y + h - 1); c.lineTo(clamp(a.x, x + 12, x + w - 12), y + h + 12); c.closePath(); c.fillStyle = '#fff8e6'; c.fill(); c.stroke();
    c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'top'; lines.forEach((l, i) => c.fillText(l, x + w / 2, y + 8 + i * 18)); c.restore();
  }
  VOLT.barks = VOLT.barks.filter((b) => b.t < b.dur);
}
// a pool of projectiles as hazards (so they get real 3D models)
function voltShots(n, o = {}) {
  const list = [];
  for (let i = 0; i < n; i++) list.push({ x: -9999, y: -9999, vx: 0, vy: 0, g: 0, on: false, r: o.r || 14, life: 0,
    update(dt) {
      if (!this.on) { this.x = -9999; this.y = -9999; return; }
      this.life += dt; this.vy += this.g * dt; this.x += this.vx * dt; this.y += this.vy * dt;
      if (hitCircle(this.x, this.y, this.r)) { hurt(this.x, o.power || 0.8); burst(this.x, this.y, o.burst || ['#fff', '#9fd8ff'], 10); this.on = false; if (o.onHit) o.onHit(this); }
      else if (this.y > (o.floor || 470) || this.life > 5 || this.x < -100 || this.x > (scene.w + 100)) { if (this.y > (o.floor || 470) - 10) burst(this.x, Math.min(this.y, o.floor || 470), o.burst || ['#fff', '#9fd8ff'], 6); this.on = false; }
    },
    draw(c) { if (!this.on) return; circ(c, this.x, this.y, this.r); fs(c, o.col || '#7fd6ff'); },
    model3d(K, h) { const g = K.group({ x: 0, y: 0, z: 0, dynamic: true }); K.sphere({ parent: g, x: 0, y: 0, r: h.r, col: o.col || '#7fd6ff', glow: o.glow ?? 0.6, rough: 0.2, opacity: o.opacity, cast: false }); if (o.halo !== false) K.glow({ parent: g, x: 0, y: 0, z: 4, r: h.r * 2.6, col: o.col || '#7fd6ff', opacity: 0.55 }); return (t) => { g.visible = h.on; g.rotation.z = t * 6; }; } });
  return { list, fire(x, y, vx, vy, g = 0) { const s = list.find((q) => !q.on); if (!s) return; Object.assign(s, { x, y, vx, vy, g, on: true, life: 0 }); } };
}
function voltAim(x, y, spd, arc) { const dx = P.x - x, dy = (P.y - 60) - y, d = Math.hypot(dx, dy) || 1; return arc ? [dx / Math.max(0.6, Math.abs(dx) / spd), -arc] : [dx / d * spd, dy / d * spd]; }
function voltCheckpoint(xs) { for (const x of xs) if (P.onGround && P.x > x && P.x < x + 260 && lastEntry.x < x) lastEntry = { x: x + 40, y: P.y }; }

// ---------- a little 2D fallback painter (used only when WebGL is unavailable) ----------
function voltBg2D(c, sc) {
  const night = sc.night2d;
  c.fillStyle = vgrad(c, 0, H, night ? ['#1a1440', '#4a2a7a', '#ff7a8a'] : ['#2f7fe0', '#7cc4ff', '#ffe6b0']); c.fillRect(0, 0, W, H);
  const px = cam.x * 0.15; c.fillStyle = night ? '#2a2050' : '#8aa8d8';
  for (let i = 0; i < 18; i++) { const x = ((i * 137 - px) % 1400 + 1400) % 1400 - 200, h = 120 + (i * 53 % 140); c.fillRect(x, 420 - h, 70, h); c.fillStyle = night ? '#ffd25a' : '#cfe0ff'; for (let k = 0; k < 4; k++) c.fillRect(x + 10 + (k % 2) * 30, 430 - h + Math.floor(k / 2) * 30, 14, 10); c.fillStyle = night ? '#2a2050' : '#8aa8d8'; }
  if (!sc.noBottle2d) { const bx = 620 - cam.x * 0.05; c.save(); c.translate(bx, 110); c.globalAlpha = 0.85; rr(c, -40, -30, 80, 90, 30); fs(c, '#bfe6ff'); rr(c, -14, -60, 28, 34, 6); fs(c, '#c9a24a'); c.restore(); }
}
function voltScene(id, def) {
  const sc = Object.defineProperties({ id, island: 'volt', h: 540, bg: voltBg2D, mods: voltMods }, Object.getOwnPropertyDescriptors(def));
  const o2 = sc.over2dX, fr = sc.front;
  sc.over2d = function (c) { if (o2) o2.call(this, c); voltDrawBarks(c); };
  sc.front = function (c) { if (fr) fr.call(this, c); voltDrawBarks(c); };
  SCENES[id] = sc; return sc;
}
// prop actors: draw fallback for 3D-only things
const voltProp2D = (col, w = 50, h = 60) => (c) => { rr(c, -w / 2, -h, w, h, 8); fs(c, col); };
const voltDoor = (name, x, to, spawn, o = {}) => Object.assign({ name, x, y: o.y ?? 460, w: o.w || 90, h: o.h || 150, door: to, spawn, hint: o.hint || name, draw: o.draw || ((c) => { rr(c, -36, -130, 72, 130, 10); fs(c, o.col || '#3a4a8a'); }) }, o.extra || {});
function voltLocked() { return voltPowerOn() ? null : 'Coach Thunderclap’s voice booms from the Academy: “NO VILLAIN-HUNTING UNTIL YOU PASS TRAINING, ROOKIE!”'; }
function voltCaptureCheck() {
  if (voltCaps() === 4) { badge('volt_bottled'); }
  if (voltCaps() >= 2 && !F('volt_twist') && !F('volt_call')) {
    setF('volt_call');
    setTimeout(() => say([[null, 'BEEP-BEEP! Your Hero Comm lights up.'], ['Warden Brick', 'Rookie? Warden Brick. I’ve been reading the Bottle’s logs and… I spilled donut on them. But under the jam, there’s something BIG. Get to my office in City Hall. Pronto.']]), 1200);
  }
}
function voltJarCapture(v, after) {
  setF('volt_cap_' + v); sfx('magic'); flash('#fff6c0', 0.7); confetti(40);
  toast(`${VOLT_N[v]} captured! (${voltCaps()} of 4)`);
  voltCaptureCheck(); if (after) after();
}

// ============================================================
// 1. PIER 9 — landing, and the jailbreak
// ============================================================
voltScene('volt_pier', {
  name: 'Pier 9', w: 1800, ground: 'dock', floorZ: [-420, 160],
  grounds: [[0, 1800, 460]],
  exits: { right: { to: 'volt_plaza', spawn: { x: 120, y: 460 } } },
  plats: [{ x: 1440, y: 350, w: 96, s: 'wood' }, { x: 1560, y: 245, w: 96, s: 'wood' }, { x: 1440, y: 140, w: 96, s: 'wood' }],
  pickups: [{ key: 'secret_volt_pier', x: 1488, y: 84, secret: true, draw(c) { c.fillStyle = '#ffd23a'; star(c, 0, 0, 16, 7); fs(c, '#ffd23a'); } },
    { key: 'volt_c_p1', coin: 5, x: 760, y: 400 }, { key: 'volt_c_p2', coin: 5, x: 1608, y: 200 }],
  actors: [
    { name: 'The Kitefish', x: 190, y: 452, w: 210, h: 170, hint: 'Fly the Kitefish', draw: (c, t) => drawKitefish(c, t, 0.8), talk() { say([[null, 'Your Kitefish bobs beside the pier, nervously eyeing the cracked Bottle.'], { choices: [['Fly somewhere else', [() => openMap(true)]], ['Stay and be a hero', []]] }]); } },
    { name: 'Bait Bev', x: 600, y: 460, look: VOLT_LOOK.bev, voice: 0.85, behind: true, talk: () => voltBevTalk() },   // a step back, by her shack: the Captain and Fizz run past in front of her instead of through her
    { name: 'Pier Sign', x: 880, y: 460, w: 70, h: 120, read: { title: 'PIER 9', style: 'sign', text: 'Welcome to VOLTAGE BAY — “The Brightest City in the Isles!”\nAhead: Sparkline Plaza, Bolt Academy, Harbor Street.\nPlease do not feed the seagulls. They are already powerful enough.' }, draw: voltProp2D('#c9a24a', 60, 100) },
    { name: 'Bottle Viewer', x: 1300, y: 460, w: 60, h: 110, hint: 'Look through the coin viewer', talk: () => voltViewer(), draw: voltProp2D('#3a6ad8', 34, 90) },
    { name: VOLT_N.sogg, x: 1050, y: -300, look: VOLT_LOOK.sogg, cond: () => VOLT.hook.sogg, passive: true },
    { name: 'Fizz', x: 1900, y: 460, look: VOLT_LOOK.fizz, voice: 1.4, cond: () => VOLT.hook.fizz, passive: true },
  ],
  key3d() { return F('volt_boss_won') ? 'fixed' : F('volt_hook') || VOLT.hook.stage >= 3 ? 'cracked' : 'whole'; },
  onEnter() { voltCivvies(); if (!F('volt_hook')) { VOLT.hook = { stage: 0, t: 0, sogg: false, fizz: false }; setTimeout(() => { if (scene && scene.id === 'volt_pier' && !F('volt_hook') && !cutActive()) voltHookCutscene(); }, 700); } },
  update(dt) {
    const H_ = VOLT.hook; H_.t += dt;
    const sg = this.actors.find((a) => a.name === VOLT_N.sogg);
    if (H_.stage === 5 && sg && sg.y < 460) { sg.vy = (sg.vy || 0) + 2400 * dt; sg.y = Math.min(460, sg.y + sg.vy * dt); if (sg.y >= 460) { H_.stage = 6; sg.vy = 0; shake(14, 0.5); sfx('splash'); splash(sg.x, 455, '#7fd6ff'); burst(sg.x, 440, ['#fff', '#7fd6ff', '#cfe0ff'], 26); } }
    if (sg && sg.x > 1790 && H_.stage >= 6) H_.sogg = false;
  },
});
// where Captain Soggbottom comes down: in front of the player, but never on top of Bait Bev (she stands at 600)
function voltSoggX() { let sx = clamp(P.x + 230, 400, 1500); if (Math.abs(sx - 600) < 130) sx = P.x + 100 <= 460 ? 460 : 740; return sx; }
function voltHookCutscene() {
  if (F('volt_hook') || cutActive()) return;
  const H_ = VOLT.hook, sg = () => SCENES.volt_pier.actors.find((a) => a.name === VOLT_N.sogg), fz = () => SCENES.volt_pier.actors.find((a) => a.name === 'Fizz');
  cutscene([
    { wait: 0.4 }, { cam: 1180, t: 1.3 },
    { say: [[null, 'Voltage Bay! Neon signs, sunshine, and a giant glass prison floating over the harbor. They call it the Bottle. Totally normal.'], ['Bait Bev', 'Twelve years that Bottle’s been up there. Not one villain’s gotten out. It’s so peaceful, the heroes all retired. Even the seagulls are bored.']] },
    { do: () => { H_.stage = 1; H_.t = 0; sfx('thud'); } }, { shake: [4, 1.6] }, { wait: 1.8 },
    { say: [['Bait Bev', 'Huh. Storm clouds? The forecast said “sunny, with a chance of sunny.”'], ['me', 'Is that a camera balloon? It was here BEFORE the storm!']] },
    { do: () => { H_.stage = 2; H_.t = 0; sfx('steam'); } }, { wait: 1.0 },
    { do: () => { H_.stage = 3; H_.t = 0; sfx('zap'); sfx('crack'); } }, { flash: '#ffffff' }, { shake: [16, 0.8] }, { wait: 0.5 },
    { photo: 'The Bottle goes POP!' }, { wait: 0.7 },
    { do: () => { H_.stage = 4; H_.t = 0; sfx('whoosh'); } }, { wait: 1.6 },
    { say: [[null, 'KRAK-A-BOOM! Four figures burst out of the cracked Bottle and scatter over the city like popcorn out of a pan!']] },
    { cam: null, t: 0.2 },
    { do: () => { const a = sg(); a.x = voltSoggX(); a.y = -320; a.vy = 0; a.face = -1; a.fixedFace = true; H_.sogg = true; H_.stage = 5; sfx('whoosh'); } },
    { until: () => H_.stage >= 6 }, { wait: 0.5 },
    { say: [[VOLT_N.sogg, 'BLUB! Ahoy, landlubber! Captain Soggbottom is FREE!', { mood: 'happy' }], [VOLT_N.sogg, 'Twelve years in a DRY glass jar! Now I’ll make this whole city as soggy as me socks!', { mood: 'smug' }], ['me', 'Your socks are… dripping on my shoes.'], [VOLT_N.sogg, 'EXACTLY! Starting with Harbor Street! Mwa-ha-BLUB!', { mood: 'smug' }]] },
    { do: () => { const a = sg(); splash(P.x, P.y - 70, '#7fd6ff'); burst(P.x, P.y - 60, ['#7fd6ff', '#fff'], 18); sfx('splash'); a.fixedFace = false; } },
    { walk: VOLT_N.sogg, to: 1820, speed: 360, nowait: true }, { wait: 0.9 },
    { do: () => { const f = fz(); f.x = 1860; H_.fizz = true; } },
    { do: () => { const f = fz(); f.walkTo = clamp(P.x + 130, 300, 1700); f.walkSpeed = 340; } }, { until: () => fz().walkTo == null },
    { say: [['Fizz', 'Whoa-whoa-WHOA! Are you okay? You’re soggy! I’m Fizz! Bolt Academy, first year, gadget department!', { mood: 'wow' }], ['Fizz', 'Did you SEE that? Lightning cracked the Bottle! Four supervillains loose, and every real hero in town is retired!'], ['me', 'So… who stops them?'], ['Fizz', 'Headmaster Gallant will know! He used to be Captain Gallant, the greatest hero ever! Come on, the Academy’s up past Sparkline Plaza!', { mood: 'happy' }]] },
    { card: ['Chapter 1', 'Lightning in a Bottle'] },
    { walk: 'Fizz', to: 1820, speed: 340, nowait: true },
  ], () => { setF('volt_hook'); setF('volt_met_fizz'); H_.sogg = false; setTimeout(() => { H_.fizz = false; }, 2500); });
}
function voltBevTalk() {
  const lines = !F('volt_hook') ? [['Bait Bev', 'Bait! Get your bait! Worms, shrimps, and my famous Mystery Goo!']]
    : F('volt_done') ? [['Bait Bev', 'Saw you on the front page, hero! I’d rate you FIVE worms out of five. Nobody gets five worms.', { mood: 'happy' }]]
      : voltCaught('sogg') ? [['Bait Bev', 'They say a giant sponge got Soggbottom. As bait, sponges are terrible. As hero gear? Four worms out of five.']]
        : [['Bait Bev', 'That Soggbottom fella? As bait, I’d give him two worms out of five. Too soggy. Fish like a bit of crunch.'], ['Bait Bev', 'He ran off toward Harbor Street. You get there through Sparkline Plaza.']];
  say(lines);
}
function voltViewer() {
  const t = !F('volt_hook') ? 'Through the viewer: the Bottle, a huge glass prison hanging in the sky. A thick cable tethers it to the Voltworks power plant across the bay.'
    : F('volt_boss_won') ? 'The Bottle is mended and glowing softly. Four tiny, grumpy faces glare out of the cells. One cell holds a man with a very large chin.'
      : 'The Bottle is cracked down one side, its cells empty. Clipped to the tether cable you spot a little yellow league camera. Its red light is still on.';
  say([[null, '*Clunk.* You feed a pretend coin into the viewer.'], [null, t]]);
}

// ============================================================
// 2. SPARKLINE PLAZA — the hub
// ============================================================
voltScene('volt_plaza', {
  name: 'Sparkline Plaza', w: 2600, ground: 'cobble', floorZ: [-520, 160], title: true,
  grounds: [[0, 2600, 460]],
  exits: { left: { to: 'volt_pier', spawn: { x: 1700, y: 460 } }, right: { to: 'volt_park', spawn: { x: 110, y: 460 }, cond: () => voltPowerOn(), msg: 'Bayside Park is roped off: “HEROES ONLY. Rookies must pass training.”' } },
  pickups: [{ key: 'volt_c_z1', coin: 5, x: 1060, y: 330 }, { key: 'volt_c_z2', coin: 5, x: 2460, y: 400 }],
  actors: [
    { name: 'Fizz', x: 300, y: 460, look: VOLT_LOOK.fizz, voice: 1.4, cond: () => !F('volt_speech'), talk: () => say([['Fizz', 'The Academy’s right up those steps! Headmaster Gallant is giving an emergency speech. Hurry, hurry, HURRY!', { mood: 'wow' }]]) },
    voltDoor('Academy Steps', 430, 'volt_academy', { x: 130, y: 460 }, { hint: 'Up to Bolt Academy' }),
    { name: 'Comic Shop Window', x: 610, y: 460, w: 110, h: 140, read: () => (setF('volt_fact_comic'), { title: 'MEGA-MINT COMICS', style: 'poster', text: 'In the window: a faded poster for CAPTAIN GALLANT #1. A hero with a GIANT chin punches a robot.\nHis speech bubble says: *“CHINS UP, CAPES OUT!”*\nHis big red gloves have a gold STAR patch on each palm.\nA sticker says: “Signed by the hero himself! He even gave the shop cat a peppermint.”' }), draw: voltProp2D('#e8524a', 100, 120) },
    voltDoor('Harbor Street', 790, 'volt_harbor', { x: 110, y: 460 }, { lock: voltLocked, extra: { lock: voltLocked } }),
    { name: 'Mayor Wattson', x: 1230, y: 460, look: VOLT_LOOK.mayor, voice: 1.1, get passive() { return F('volt_accused') && !F('volt_reveal'); }, talk: () => voltMayorTalk() },   // on stage (and not for chatting) during the medal ceremony
    voltDoor('City Hall', 1430, 'volt_hq', { x: 170, y: 460 }, { hint: 'City Hall (Warden’s Office)' }),
    { name: 'Director Kilowatt', x: 1660, y: 460, look: VOLT_LOOK.kilo, voice: 0.8, cond: () => !F('volt_reveal'), talk: () => voltKiloTalk() },
    voltDoor('Tram Yard', 1900, 'volt_tramyard', { x: 110, y: 460 }, { extra: { lock: voltLocked } }),
    { name: 'Scoop', x: 2090, y: 460, look: VOLT_LOOK.scoop, voice: 1.35, talk: () => voltScoopTalk() },
    Object.defineProperties(voltDoor('Fire Escape', 2360, 'volt_roofs', { x: 120, y: 460 }, { hint: 'Climb to the Rooftops', extra: { lock: voltLocked } }), { door: { get: () => (F('volt_reveal') && !F('volt_chased') ? 'volt_chase' : 'volt_roofs'), enumerable: true }, hint: { get: () => (F('volt_reveal') && !F('volt_chased') ? 'Chase the drone over the rooftops!' : 'Climb to the Rooftops'), enumerable: true } }),
    // the ceremony (Chapter 3 → 4)
    { name: 'Headmaster Gallant', x: 1520, y: 460, look: VOLT_LOOK.gallant, voice: 0.9, cond: () => F('volt_accused') && !F('volt_reveal'), talk: () => voltRevealCutscene() },
    { name: 'Fizz', x: 1140, y: 460, look: VOLT_LOOK.fizz, voice: 1.4, cond: () => F('volt_accused') && !F('volt_reveal'), passive: true },   // (at 1180 her head overlapped the Mayor's, who stands at 1230)
    // celebration crowd after the boss
    { name: 'Coach Thunderclap', x: 980, y: 460, look: VOLT_LOOK.coach, voice: 0.75, cond: () => F('volt_boss_won'), talk: () => say([['Coach Thunderclap', 'FIRST hero to pass my course AND save the city in the same week! THAT’S WHAT I CALL HUSTLE!', { mood: 'happy' }], () => shake(6, 0.3)]) },
    { name: 'Fizz', x: 1150, y: 460, look: VOLT_LOOK.fizz, voice: 1.4, cond: () => F('volt_boss_won'), talk: () => voltFizzEnd() },
    { name: 'Zippy', x: 520, y: 460, look: VOLT_LOOK.kid, voice: 1.5, cond: () => F('volt_boss_won'), talk: () => say([['Zippy', `Can I have your autograph? Write “To Zippy, from ${voltHN()}”! Ooh, and draw a lightning bolt!`, { mood: 'happy' }]]) },
  ],
  key3d() { return (F('volt_boss_won') ? 'fixed' : 'broken') + (F('volt_accused') && !F('volt_reveal') ? 'stage' : ''); },
  onEnter() { voltCivvies(); { const m = this.actors.find((a) => a.name === VOLT_N.mayor); m.x = m.hx = F('volt_accused') && !F('volt_reveal') ? 1300 : 1230; } if (F('volt_boss_won') && !F('volt_ceremony')) setTimeout(() => scene.id === 'volt_plaza' && voltCeremony(), 700); if (F('volt_accused') && !F('volt_reveal')) setTimeout(() => { if (scene.id === 'volt_plaza' && !cutActive() && !F('volt_reveal')) voltRevealCutscene(); }, 600); },
  update() { if (!F('volt_boss_won') && Math.random() < 0.02) sparkle(1700 + Math.random() * 30, 330, '#ffe14a', 2); },
});
function voltScoopTalk() {
  if (voltPressActive()) return voltPressBrief();
  const h = F('volt_done') && F('volt_first_responder') ? `“${VOLT_N[getF('volt_first_responder')].toUpperCase()} ANSWERS FIRST!” Same four faces as yesterday, only now I get to print HEROES above them.`
    : F('volt_done') ? `“${voltHN().toUpperCase()} SAVES THE DAY!” Plus a big photo of the Headmaster stuck to a magnet. Bestseller!`
    : F('volt_reveal') ? '“HEADMASTER A HOAX? Hero’s chin-tastic betrayal!” I’m writing it as fast as I can!'
      : voltCaps() === 4 ? '“ALL FOUR VILLAINS BOTTLED!” Ceremony at the plaza today. Everyone’s coming. Even the seagulls.'
        : voltCaps() > 0 ? `“ROOKIE BAGS ${voltCaps()}!” A mysterious caped kid is cleaning up the city. Wait… that’s you!`
          : '“BOTTLE BURSTS! Four villains loose! Heroes all retired!” It’s the biggest news since the Great Pudding Flood.';
  say([['Scoop', `EXTRA! EXTRA! ${h}`, { mood: 'wow' }], ['Scoop', rnd(['Twelve years of headlines like “CAT STUCK IN TREE, AGAIN.” This is the best week of my life.', 'My editor says if I get a photo of a real villain, I get a raise. And a sandwich.', 'Psst. Tip for you: Director Kilowatt stomps around the plaza grumbling at wires. Very suspicious grumbling.'])]]);
}
function voltMayorTalk() {
  const facts = () => { setF('volt_fact_mayor'); };
  if (F('volt_done')) return say([['Mayor Wattson', 'Our hero! I’d cut a ribbon in your honour, but I already cut all the ribbons. Twice.', { mood: 'happy' }]]);
  say([['Mayor Wattson', !F('volt_bell') ? 'Oh, a rookie hero! Splendid! Snip snip hooray!' : 'Our new hero! Any villains I can cut a ribbon for? Snip snip hooray!', { mood: 'happy' }], [null, 'She waves golden scissors the size of a canoe paddle. In her other hand, a mug of cocoa steams, with a candy cane for a spoon.'],
    { choices: [
      ['Ask about the jailbreak', [['Mayor Wattson', 'Dreadful! The Bottle is powered by the Voltstone at the Voltworks. No power, no force field, no prison. The lightning cracked it like an egg.']]],
      ...(F('volt_twist') ? [['Ask the case questions', [facts, ['Mayor Wattson', 'A key card? Goodness, no. I have the city’s golden KEY. It opens every door in Voltage Bay. I mostly use it to cut cake.'], ['Mayor Wattson', 'Gloves? White lace, for ribbon-cutting. And what I always say is “Snip snip hooray!”'], ['Mayor Wattson', 'My snack? Peppermint cocoa, with a candy cane to stir it. Am I a suspect? How THRILLING.', { mood: 'wow' }]]]] : []),
      ['Goodbye', [['Mayor Wattson', 'Snip snip hooray!']]]] }]);
}
function voltKiloTalk() {
  setF('volt_kilo_met');
  say([['Director Kilowatt', !F('volt_bell') ? 'Don’t touch that junction box. The lightning fried half the plaza wiring. Safety first, sparks last!' : 'Still fixing this junction box. Safety first, sparks last. You’d think a city full of heroes would know that.', { mood: 'angry' }],
    { choices: [
      ['Who are you?', [['Director Kilowatt', 'Dr. Ada Kilowatt. I run the Voltworks, the power plant across the bay. The Voltstone in its core lights this whole city AND keeps the Bottle floating.'], ['Director Kilowatt', 'Last night I was at the plant. Alone. With the Voltstone. All night. …Don’t look at me like that.', { mood: 'angry' }]]],
      ['What’s with the gloves?', [() => setF('volt_kilo_gloves'), ['Director Kilowatt', 'Rubber gloves. Rubber is an INSULATOR, it won’t let electricity through.'], ['Director Kilowatt', 'Yellow Star-Grips. A star patch on each palm, so wet cables don’t slip. Every lineworker in the bay wears them.']]],
      ...(F('volt_twist') ? [['Ask the case questions', [() => setF('volt_fact_kilo'), ['Director Kilowatt', 'My key card? Voltworks card V-07. Here, look. Orange. Not an Academy card, thank goodness.'], ['Director Kilowatt', 'What do I say? “Safety first, sparks last.” You won’t catch ME chanting that Academy motto.'], ['Director Kilowatt', 'Gloves? Rubber Star-Grips, star patch on the palm. Same as half the bay.'], ['Director Kilowatt', 'Snack? Chili crisps. Extra spicy. Peppermint? Ugh. Tastes like toothpaste.', { mood: 'angry' }]]]] : []),
      ['Bye!', [['Director Kilowatt', 'Mind the puddles near the wires.']]]] }]);
}

// ============================================================
// 3. BOLT ACADEMY — courtyard
// ============================================================
voltScene('volt_academy', {
  name: 'Bolt Academy', w: 1600, ground: 'stone', floorZ: [-460, 150], title: true,
  grounds: [[0, 1600, 460]],
  plats: [{ x: 1400, y: 340, w: 110, s: 'stone' }, { x: 1460, y: 150, w: 110, s: 'stone' }],
  pickups: [{ key: 'secret_volt_academy', x: 1515, y: 92, secret: true, draw(c) { c.fillStyle = '#ffd23a'; star(c, 0, 0, 16, 7); fs(c, '#ffd23a'); } }, { key: 'volt_c_a1', coin: 5, x: 1455, y: 290 }],
  actors: [
    voltDoor('Plaza Steps', 70, 'volt_plaza', { x: 430, y: 460 }, { hint: 'Down to the plaza' }),
    { name: 'Zippy', x: 360, y: 460, look: VOLT_LOOK.kid, voice: 1.5, talk: () => say([['Zippy', 'I’m Zippy! My power is super-sneezing. A-A-ACHOO! …See? Nothing happened. It’s still loading.', { mood: 'happy' }], ['Zippy', voltPowerOn() ? 'You passed Coach’s course?! You can DOUBLE JUMP? Teach me! Wait. Don’t. I’ll sneeze.' : 'Coach Thunderclap’s course is in the Training Dome. Nobody’s rung the bell this year. Coach claps so hard my ears ring instead.']]) },
    voltDoor('Great Hall', 650, 'volt_hall', { x: 150, y: 460 }),
    { name: 'Gallant Statue', x: 960, y: 460, w: 90, h: 220, read: () => { setF('volt_fact_statue'); return { title: 'CAPTAIN GALLANT', style: 'sign', text: 'Hero of Voltage Bay. 1,000 rescues. Founder of Bolt Academy.\nThe statue shows him chin-first, cape flying, fists up. His gloves have a STAR patch on each palm.\nCarved on the base: *“CHINS UP, CAPES OUT!”*\nSomeone has left a peppermint on the plinth, like a little offering.' }; }, draw: voltProp2D('#b8b0a0', 70, 200) },
    voltDoor('Training Dome', 1270, 'volt_gym', { x: 150, y: 460 }, { extra: { lock: () => F('volt_suit') ? null : 'The Dome door is locked. A sign says: “HERO NAME FIRST, THEN TRAINING. — Coach T.” Fizz said to go to the Great Hall.' } }),
  ],
  onEnter() { voltCivvies(); },
});

// ============================================================
// 4. THE GREAT HALL — the speech, the name, the suit
// ============================================================
voltScene('volt_hall', {
  name: 'The Great Hall', w: 1400, ground: 'carpet', floorZ: [-260, 140],
  grounds: [[0, 1400, 460]],
  actors: [
    voltDoor('Courtyard', 80, 'volt_academy', { x: 650, y: 460 }),
    { name: 'Staff Board', x: 300, y: 460, w: 120, h: 180, read: () => { setF('volt_fact_board'); return { title: 'BOLT ACADEMY — STAFF & KEY CARDS', style: 'sign', text: '*School motto:* “Chins up, capes out!” (All staff and students, every morning. Twenty times.)\n*No. 01* — Headmaster Sterling Gallant (“Captain Gallant”)\n*No. 02* — Coach Bruno Thunderclap (Training Dome)\n*No. 03* — Nurse Patch (away at the Bandage Fair; card locked in the safe)\n*No. 04* — Mr. Tumble (away at the Cape Fair; card locked in the safe)\n*The Bottle’s staff hatch opens for:* Academy staff cards, Voltworks V-cards (Director Kilowatt: *V-07*), the Mayor’s golden key, and the Warden.' }; }, draw: voltProp2D('#6a4a32', 110, 160) },
    { name: 'Portrait', x: 520, y: 460, w: 120, h: 200, read: () => { setF('volt_fact_portrait'); return { title: 'Painting: “Captain Gallant Saves the Ferris Wheel”', style: 'paper', text: 'A heroic oil painting. Captain Gallant holds a Ferris wheel over his head, chin glinting.\nHis famous rubber power-gloves are bright red with a gold STAR patch on each palm. A little brass plate reads: “Star-Grip gloves. Insulated, so lightning can’t hurt the hero.”' }; }, draw: voltProp2D('#c9a24a', 110, 150) },
    { name: 'Headmaster Gallant', x: 760, y: 460, look: VOLT_LOOK.gallant, voice: 0.9, cond: () => !F('volt_accused'), talk: () => voltGallantTalk() },
    { name: 'Fizz', x: 980, y: 460, look: VOLT_LOOK.fizz, voice: 1.4, cond: () => !F('volt_bell'), talk: () => voltFizzTalk() },
    { name: 'Zippy', x: 560, y: 460, look: VOLT_LOOK.kid, voice: 1.5, cond: () => !F('volt_speech'), passive: true },
    { name: 'Lulu', x: 640, y: 460, look: VOLT_LOOK.kid2, voice: 1.45, cond: () => !F('volt_speech'), passive: true },
    { name: 'Trophy Case', x: 1140, y: 460, w: 120, h: 170, read: { title: 'TROPHY CASE', style: 'paper', text: 'Rows of shiny trophies: “Biggest Chin, 1987”, “Biggest Chin, 1988”, “Most Peppermints Given Out”.\nAn empty spot at the end has a little label: “Reserved for my NEXT big rescue. — S.G.”\nThe dust on the shelf says the empty spot has been waiting a long, long time.' }, draw: voltProp2D('#8a5a3a', 110, 150) },
    { name: 'Office 01', x: 1300, y: 460, w: 80, h: 150, talk: () => say([[null, F('volt_reveal') ? 'Office 01 is sealed with police tape. Through the glass: a peppermint jar, a league balloon in a bottle, and a framed photo of a much younger Captain Gallant, smiling at a crowd that loved him.' : 'A heavy door marked *01 — HEADMASTER*. Locked. It smells faintly of peppermint.']]), draw: voltProp2D('#5a3a2a', 70, 140) },
  ],
  onEnter() { voltCivvies(); if (!F('volt_speech')) setTimeout(() => { if (scene.id === 'volt_hall' && !cutActive() && !F('volt_speech')) voltSpeechCutscene(); }, 500); },
});
function voltSpeechCutscene() {
  if (F('volt_speech') || cutActive()) return;
  cutscene([
    { me: 420 }, { face: 'me', dir: 1 },
    { say: [['Headmaster Gallant', 'Students! Rookies! Friends! The Bottle has cracked and four villains are loose in our city!', { mood: 'wow' }], ['Headmaster Gallant', 'Captain Soggbottom! Lady Static! The Pigeon Baron! And… Gloopzilla.'], ['Lulu', 'Gloopzilla ate my homework once.'], ['Headmaster Gallant', 'Exactly. A monster. But do we panic?'], ['Zippy', 'Kind of a little bit?'], ['Headmaster Gallant', 'NO! We say… CHINS UP, CAPES OUT!', { mood: 'happy' }], [null, 'He strikes a pose. His chin catches the light like a lighthouse. A peppermint falls out of his sleeve.']] },
    { walk: 'Fizz', to: 880, nowait: true },
    { say: [['Fizz', 'Headmaster! This is the new kid! They faced Captain Soggbottom at Pier 9 and didn’t even run away!'], ['Headmaster Gallant', 'A new face! Come, come! Peppermint? Keeps the chin sharp.', { mood: 'happy' }], ['me', 'Um, thanks.'], ['Headmaster Gallant', 'Every hero needs a NAME. A name that makes villains tremble! What shall we call you?']] },
    () => voltNameChooser(),
  ]);
}
function voltNameChooser() {
  let first = 'Captain';
  const pick2 = (a) => [() => { first = a; }, { choices: ['Kapow', 'Noodle', 'Thunder-Sock', 'Pickle'].map((b) => [b, [() => { setF('volt_hname', `${first} ${b}`); }]]) }];
  say([{ choices: ['Captain', 'Doctor', 'The Mighty', 'Professor'].map((a) => [a + '…', pick2(a)]) },
    () => say([['Headmaster Gallant', `${voltHN()}! Magnificent! I can hear the villains trembling from here!`, { mood: 'happy' }], ['Fizz', `${voltHN()}?! That’s SO good. And you’ll need THIS. I made it myself!`, { mood: 'wow' }],
      { choices: VOLT_SUITS.map((s, i) => [`The ${s.name} suit`, [() => setF('volt_suitcol', i)]]) },
      () => { setF('volt_speech'); setF('volt_named'); setF('volt_suit'); setF('volt_fact_mint'); give('volt_comm'); give('volt_handbook', true); voltSuitUp(); badge('volt_rookie'); snapPhoto(`{name} suits up as ${voltHN()}!`, 'volt_suit'); },
      { wait: 0.8 },
      ['Fizz', 'The Hero Comm tracks villains, and the cape is genuine cape-fabric. The suit goes on automatically whenever you go villain-hunting. Fizz-tastic, right?', { mood: 'happy' }],
      ['Headmaster Gallant', 'Before you face a single villain, Coach Thunderclap must test you in the Training Dome. Off you go! Chins up, capes out!'],
      () => voltCivvies(),
      [null, 'Fizz also slipped you the Bolt Academy Hero Handbook. It’s full of science tips. You can read it from your bag.']]),
  ]);
}
function voltGallantTalk() {
  if (!F('volt_speech')) return voltSpeechCutscene();
  say([['Headmaster Gallant', rnd(['Chins up, capes out! Peppermint?', 'Ah, my favourite rookie! Peppermint? I always carry a pocketful.', `${voltHN()}! When I caught the Gumball Gang in ’89, I was about your size. Well. My chin was bigger.`]), { mood: 'happy' }],
    { choices: [
      ['How do I catch villains?', [['Headmaster Gallant', 'Every villain has a gimmick, and every gimmick has a weakness. Look around! The city itself is your best sidekick.'], ['Headmaster Gallant', voltPowerOn() ? 'Your Hero Comm shows where each villain is. Catch them in any order you like.' : 'But first: the Training Dome. Coach Thunderclap will make a hero of you. Or flatten you. Usually both.']]],
      ...(F('volt_twist') ? [['Ask the case questions', [() => setF('volt_fact_gallant'), ['Headmaster Gallant', 'An inside job? Shocking! Shocking. Ha. Electricity joke.'], ['Headmaster Gallant', 'My key card? Er… I seem to have misplaced it. Happens to the best of us. I’m sure it’s in a coat somewhere.', { mood: 'sad' }], ['Headmaster Gallant', 'My old Star-Grip gloves? Retired, like me. And you know what I always say. Chins up, capes out!'], ['Headmaster Gallant', 'Peppermint? No? More for me.']]]] : []),
      ['Bye', [['Headmaster Gallant', 'Chins up, capes out!']]]] }]);
}
function voltFizzTalk() {
  if (!F('volt_speech')) return say([['Fizz', 'Shh! The Headmaster’s about to speak!']]);
  say([['Fizz', 'The Training Dome is across the courtyard. Coach Thunderclap is TERRIFYING. In a good way. Mostly.', { mood: 'wow' }], ['Fizz', 'Headmaster Gallant was my hero growing up. I’ve read every Captain Gallant comic forty times. He’s the reason I wanted to be a hero.', { mood: 'happy' }]]);
}
function voltFizzEnd() {
  say([['Fizz', `${voltHN()}… I was wrong about what makes a hero. It’s not the chin, or the cape, or the statue.`, { mood: 'sad' }], ['Fizz', 'It’s who shows up when it’s scary. You showed up. Every time. Fizz-tastic.', { mood: 'happy' }]]);
}

// ============================================================
// 5. THE TRAINING DOME — static balloons and Super Bound
// ============================================================
voltScene('volt_gym', {
  name: 'Training Dome', w: 1500, ground: 'floor', floorZ: [-300, 140],
  grounds: [[0, 1500, 460]],
  plats: [
    { x: 950, y: 340, w: 100, s: 'metal', cond: () => F('volt_bal_A') || F('volt_bell') },
    { x: 1100, y: 230, w: 100, s: 'metal', cond: () => F('volt_bal_B') || F('volt_bell') },
    { x: 950, y: 120, w: 100, s: 'metal', cond: () => F('volt_bal_C') || F('volt_bell') },
    { x: 1110, y: 110, w: 330, s: 'metal' },
  ],
  pickups: [{ key: 'secret_volt_gym', x: 700, y: 60, secret: true, cond: () => voltPowerOn(), draw(c) { c.strokeStyle = '#ffd23a'; c.lineWidth = 6; circ(c, 0, 0, 16); c.stroke(); } }],
  actors: [
    voltDoor('Courtyard', 80, 'volt_academy', { x: 1270, y: 460 }),
    { name: 'Coach Thunderclap', x: 380, y: 460, look: VOLT_LOOK.coach, voice: 0.75, talk: () => voltCoachTalk() },
    { name: 'Balloon Rack', x: 620, y: 460, w: 90, h: 120, hint: 'Rub a balloon on the wool mat', talk: () => voltBalloonRack(), draw: voltProp2D('#ff4ad8', 60, 100) },
    ...['A', 'B', 'C'].map((k, i) => ({ name: 'Wall Target ' + k, x: [1000, 1150, 1000][i], y: [340, 230, 120][i], w: 70, h: 60, passive: true, cond: () => !F('volt_bal_' + k) && !F('volt_bell'), use(id) { if (id !== 'volt_balloon') return false; take('volt_balloon'); setF('volt_bal_' + k); sfx('pop'); sparkle(this.x, this.y - 30, '#ff4ad8', 14); say([[null, 'You press the crackling balloon to the target. It STICKS! Static cling holds it there like a little bouncy step.']]); return true; }, draw: voltProp2D('#ffd23a', 50, 40) })),
    { name: 'The Bell', x: 1360, y: 110, w: 70, h: 90, hint: 'Ring the bell!', talk: () => voltBell(), draw: voltProp2D('#ffd23a', 50, 70) },
  ],
  onEnter() { voltCivvies(); },
  use(id) { if (id === 'volt_balloon') { say([[null, 'Stick it on one of the yellow targets on the climbing wall. Stand close to the target and use the balloon.']]); return true; } return false; },
});
function voltCoachTalk() {
  if (S.stamps.includes('volt')) return say([['Coach Thunderclap', 'BACK FOR MORE? Want to run the Skyline Run again, against the CLOCK? Under twenty-five seconds earns you a badge!'], { choices: [['Start the time trial!', [() => voltStartTrial()]], ['Not now', [['Coach Thunderclap', 'HUSTLE LATER, THEN!']]]] }]);
  if (!voltPowerOn()) return say([['Coach Thunderclap', 'ROOKIE! You want to catch villains? Then you climb MY wall and ring MY bell!', { mood: 'angry' }], () => { shake(8, 0.3); sfx('thud'); }, [null, 'He claps. The whole Dome rattles. Somewhere, a ceiling tile gives up.'],
    { choices: [['How do I climb it?', [['Coach Thunderclap', 'No ladders. No ropes. Just SCIENCE! Rub a balloon on that wool mat. The balloon steals tiny charged bits called electrons, and becomes charged.'], ['Coach Thunderclap', 'A charged balloon clings to the wall! Stick one on each yellow target, use them as steps, and RING THAT BELL! HUSTLE!']]], ['Why is it called the Dome?', [['Coach Thunderclap', 'Because I CLAPPED THE ROOF INTO A DOME. True story. HUSTLE!']]]] }]);
  say([['Coach Thunderclap', voltCaps() < 4 ? `CHINS UP, CAPES OUT, ${voltHN().toUpperCase()}! Jump, then jump AGAIN in mid-air! That’s Super Bound!` : 'All four bottled! Best rookie I ever trained. Don’t tell the others I said that.', { mood: 'happy' }],
    ...(F('volt_twist') ? [{ choices: [['Ask the case questions', [() => setF('volt_fact_coach'), ['Coach Thunderclap', 'KEY CARD? Number 02! It’s in my locker! Or my OTHER locker! I HAVE NINE LOCKERS!'], ['Coach Thunderclap', 'WHAT DO I SAY? The school motto! Twenty times every morning! CHINS UP, CAPES OUT! And then: HUSTLE!'], ['Coach Thunderclap', 'GLOVES? Boxing gloves! Leather! SNACK? BUBBLEGUM! *pop*', { mood: 'happy' }]]], ['Bye, Coach', []]] }] : [])]);
}
function voltBalloonRack() {
  if (voltPowerOn()) return say([[null, 'A rack of balloons and a scratchy wool mat. You rub one on your head for fun. Your hair stands straight up.']]);
  if (has('volt_balloon')) return say([[null, 'You’re already holding a charged balloon. Stick it on a wall target first!']]);
  say([[null, 'You grab a balloon and rub it hard on the wool mat. Zzzzzt! It crackles. Your arm hairs stand up. It’s charged!'], () => { give('volt_balloon'); sfx('zap'); }]);
}
function voltBell() {
  if (voltPowerOn()) return say([[null, 'DONNNNG! The bell echoes around the Dome. Coach Thunderclap claps along.'], () => shake(4, 0.3)]);
  cutscene([
    { sfx: 'bong' }, { shake: [10, 0.6] }, { say: [[null, 'DONNNNNNNG!']] }, { walk: 'Coach Thunderclap', to: 900, speed: 300 },
    { say: [['Coach Thunderclap', 'THE BELL! Nobody’s rung that bell in eleven years! Get down here, rookie!', { mood: 'wow' }]] },
    { do: () => { P.x = 1000; P.y = 460; P.vx = 0; P.vy = 0; } }, { wait: 0.4 },
    { say: [['Coach Thunderclap', 'You climbed with science and guts. Now I’ll unlock the hero inside you. Ready?'], ['me', 'Ready!'], ['Coach Thunderclap', 'THUNDER…', { mood: 'angry' }], ['Coach Thunderclap', '…CLAAAAP!', { mood: 'wow' }]] },
    { flash: '#ffe14a' }, { shake: [18, 0.8] }, { sfx: 'zap' },
    { do: () => { setF('volt_bell'); grantPower('volt_bound'); } }, { wait: 0.6 }, { until: () => !modalOpen() },
    { say: [['Coach Thunderclap', 'SUPER BOUND! Jump, then jump AGAIN in mid-air. In Voltage Bay it’s always on for you!'], ['Coach Thunderclap', 'Try it! Bounce up to that gold ring over the balloon rack!']] },
    { card: ['Chapter 2', 'Four Loose Villains'] },
    { say: [[null, 'BEEP-BEEP! Your Hero Comm lights up with four blinking dots.'], ['Fizz', `Fizz to ${voltHN()}! I’ve got all four villains on the map!`], ['Fizz', 'Soggbottom is flooding Harbor Street. Lady Static is magnetizing the Tram Yard. The Pigeon Baron took the Rooftops (fire escape at the end of the plaza). And Gloopzilla is eating Bayside Park.'], ['Fizz', 'Catch them in ANY order! Read your Comm to check on them. Go, go, GO!']] },
  ]);
}

// ============================================================
// 6. HARBOR STREET — Captain Soggbottom
// ============================================================
voltScene('volt_harbor', {
  name: 'Harbor Street', w: 2100, ground: 'cobble', floorZ: [-440, 150],
  get grounds() { return voltCaught('sogg') ? [[0, 2100, 460]] : [[0, 560, 460], [1500, 2100, 460]]; },
  get kill() { return voltCaught('sogg') ? [] : [[560, 1500, 476, '#3fa6e0']]; },
  noWater: true,
  plats: [
    { x: 600, y: 410, w: 110, s: 'metal' }, { x: 780, y: 380, w: 90, s: 'wood', move: { ax: 30, spd: 1.2 } },
    { x: 930, y: 330, w: 140, s: 'metal' }, { x: 1120, y: 230, w: 130, s: 'metal' }, { x: 1320, y: 120, w: 130, s: 'metal' },
    { x: 1260, y: 400, w: 100, s: 'wood', move: { ay: 16, spd: 1.6 } },
  ],
  pickups: [{ key: 'volt_c_h1', coin: 5, x: 825, y: 320 }, { key: 'volt_c_h2', coin: 5, x: 1185, y: 180 }, { key: 'volt_c_h3', coin: 10, x: 1385, y: 70 }],
  actors: [
    ...[1, 2, 3].map((k, i) => ({ name: 'Billboard Strap ' + k, x: [1000, 1185, 1385][i], y: [330, 230, 120][i], w: 60, h: 80, hint: 'Untie the strap', cond: () => !F('volt_strap' + k) && !voltCaught('sogg'), talk() { setF('volt_strap' + k); sfx('scrape'); lastEntry = { x: this.x, y: this.y }; burst(this.x, this.y - 40, ['#c9a46a', '#fff'], 10); const n = [1, 2, 3].filter((j) => F('volt_strap' + j)).length; if (n < 3) { voltBark(VOLT_N.sogg, rnd(['Oi! Leave that sign alone!', 'That’s a perfectly good billboard, that is!', 'Stop fiddlin’ with the ropes, landlubber!'])); say([[null, `You yank the knot loose! The giant sponge billboard lurches. (${n} of 3 straps untied)`]]); } else voltSpongeCutscene(); }, draw: voltProp2D('#c9a46a', 30, 60) })),
    { name: VOLT_N.sogg, x: 1760, y: 460, look: VOLT_LOOK.sogg, voice: 0.7, cond: () => !voltCaught('sogg'), talk: () => say([[VOLT_N.sogg, 'Come any closer and I’ll WRING OUT ME BEARD on ye!', { mood: 'angry' }]]) },
    { name: 'Sogg Tank', x: 1760, y: 460, w: 10, h: 10, passive: true, cond: () => !voltCaught('sogg'), draw: () => { } },
    { name: 'Harbor Sign', x: 220, y: 460, w: 80, h: 120, read: { title: 'HARBOR STREET', style: 'sign', text: 'Fish market · Boat repair · SPONGETASTIC Sponge Co. (“Soaks up ANYTHING!”)\nSomeone has scribbled underneath in wet ink: “NOT FOR LONG. — Cpt. S.”' }, draw: voltProp2D('#3a6ad8', 70, 100) },
  ],
  hazards() { if (voltCaught('sogg')) return []; VOLT.sp = voltShots(6, { r: 15, col: '#5fc8ff', floor: 470, power: 0.9 }); VOLT.spT = 1.5; return VOLT.sp.list; },
  onEnter() { voltSuitUp(); if (!voltCaught('sogg') && F('volt_strap1') && F('volt_strap2') && F('volt_strap3')) { VOLT.sponge = 0; setF('volt_sogg_flump', false); setTimeout(() => scene.id === 'volt_harbor' && !cutActive() && voltSpongeCutscene(), 600); } if (!voltCaught('sogg') && !F('volt_sogg_intro')) { setF('volt_sogg_intro'); setTimeout(() => scene.id === 'volt_harbor' && say([[VOLT_N.sogg, `Well, if it ain’t the dripping landlubber! Come to get soggy, have ye?`, { mood: 'smug' }], [VOLT_N.sogg, 'I busted the hydrants and pumped the harbor right into the street! Soon the WHOLE city will be one big puddle! BLUB!'], ['me', 'Hmm. He’s standing right under that giant sponge billboard. Those three straps are holding it up…']]), 500); } },
  update(dt) {
    if (voltCaught('sogg') || cutActive()) return;
    VOLT.spT -= dt;
    if (VOLT.spT <= 0 && P.x > 560 && VOLT.sp) { VOLT.spT = 1.7; const [vx, vy] = voltAim(1730, 360, 420, 520); VOLT.sp.fire(1730, 360, vx, vy, 1100); sfx('splash'); if (Math.random() < 0.3) voltBark(VOLT_N.sogg, rnd(['Have a drink on me!', 'SPLOOSH!', 'Blub blub BLUB!', 'Ye can’t stay dry forever!'])); }
    const sg = activeActors().find((a) => a.name === VOLT_N.sogg); if (sg && Math.abs(P.x - sg.x) < 46 && P.y > 400) hurt(sg.x, 1.1);
  },
});
function voltSpongeCutscene() {
  cutscene([
    { cam: 1700, t: 0.5 }, { say: [[VOLT_N.sogg, 'Eh? What’s that creakin’ noise?', { mood: 'wow' }]] },
    { do: () => { VOLT.sponge = 0.01; sfx('whoosh'); } }, { wait: 0.7 },
    { do: () => { sfx('thud'); shake(18, 0.8); burst(1760, 400, ['#ffd23a', '#7fd6ff', '#fff'], 30); } }, { wait: 0.4 },
    { photo: 'Sponged!' },
    { do: () => { setF('volt_sogg_flump'); sfx('splash'); } }, { wait: 0.8 },
    { say: [[null, 'FLUMP! The giant Spongetastic sponge lands right on Captain Soggbottom… and SLURRRRP! It soaks up every drop of the flood.'], [VOLT_N.sogg, 'Nooo! Me lovely puddles! I’m… I’m DRY! I’m just a damp little man!', { mood: 'sad' }], ['me', 'Fizz said the Comm has a capture button… *beep*'], [null, 'A beam of blue light zaps out of the Hero Comm and pops Captain Soggbottom into a glass jar the size of a pickle jar.'],
      ['me', 'Before you go: how did you REALLY get out of the Bottle?'], [VOLT_N.sogg, 'Hmph. Funny thing, that. Me cell door opened a whole minute BEFORE the lightning hit. Opened from the INSIDE, it did.'], [VOLT_N.sogg, 'Someone in a big hooded coat let me out. Never saw a face. But they smelled of PEPPERMINT. Made me eyes water. More than usual.']] },
    { do: () => { voltJarCapture('sogg'); lastEntry = { x: 300, y: 460 }; } }, { cam: null },
  ]);
}

// ============================================================
// 7. THE TRAM YARD — Lady Static
// ============================================================
voltScene('volt_tramyard', {
  name: 'Tram Yard', w: 1900, ground: 'cobble', floorZ: [-460, 150],
  grounds: [[0, 1900, 460]],
  plats: [{ x: 230, y: 375, w: 70, s: 'metal' }, { x: 300, y: 300, w: 260, s: 'train' }, { x: 1440, y: 300, w: 300, s: 'train' }],
  pickups: [{ key: 'volt_c_t1', coin: 5, x: 430, y: 250 }, { key: 'volt_c_t2', coin: 5, x: 1100, y: 400 }],
  actors: [
    voltDoor('Plaza Gate', 60, 'volt_plaza', { x: 1900, y: 460 }, { hint: 'Back to the plaza' }),
    voltDoor('Voltworks Express', 1840, 'volt_plant', { x: 260, y: 460 }, { hint: 'Ride the tram to the Voltworks', extra: { cond: () => F('volt_chased') } }),
    { name: 'Magnet Sign', x: 640, y: 460, w: 90, h: 130, read: { title: 'SCRAP SORTING — USE THE BIG MAGNET', style: 'sign', text: 'MAGNETS PICK UP:\n✔ iron   ✔ steel   ✔ nickel\nMAGNETS DO NOT PICK UP:\n✘ copper   ✘ aluminium   ✘ brass   ✘ plastic   ✘ wood\n(Copper still conducts electricity brilliantly. It just doesn’t stick to magnets.)' }, draw: voltProp2D('#ffd23a', 80, 110) },
    { name: 'Junk Pile', x: 820, y: 460, w: 130, h: 100, hint: 'Rummage in the junk pile', talk: () => voltJunkPile(), draw: voltProp2D('#8a7a6a', 120, 80) },
    { name: 'Earth Stake', x: 1250, y: 460, w: 70, h: 70, hint: 'Earth stake', cond: () => !voltCaught('stat'), talk: () => say([[null, F('volt_rod_planted') ? 'Your grounding rod stands here, wired to the earth stake.' : 'A copper stake hammered deep into the ground, with a clamp on top. A tag says: “EARTH. Anything wired to this is GROUNDED: electric charge runs away into the ground.”']]), use(id) { if (id !== 'volt_rod') return false; take('volt_rod'); setF('volt_rod_planted'); sfx('lever'); voltStaticCutscene(); return true; }, draw: voltProp2D('#d9822a', 20, 50) },
    { name: VOLT_N.stat, x: 1600, y: 300, look: VOLT_LOOK.stat, voice: 1.25, cond: () => !voltCaught('stat'), talk: () => say([[VOLT_N.stat, 'Touch me, darling, and you’ll get the shock of your life! My hair holds a MILLION volts of static!', { mood: 'smug' }]]) },
    { name: 'Static Hair', x: 1600, y: 300, w: 10, h: 10, passive: true, cond: () => !voltCaught('stat'), draw: () => { } },
  ],
  hazards() { if (voltCaught('stat')) return []; VOLT.sp = voltShots(5, { r: 18, col: '#b8c0d0', glow: 0.1, halo: false, floor: 466, power: 0.9, burst: ['#c8d0e0', '#ffe14a'] }); VOLT.spT = 2; VOLT.pullT = 3; VOLT.pull = 0; return VOLT.sp.list; },
  onEnter() { voltSuitUp(); VOLT.rodYank = 0; if (!voltCaught('stat') && F('volt_rod_planted')) setTimeout(() => scene.id === 'volt_tramyard' && !cutActive() && voltStaticCutscene(), 600); if (!voltCaught('stat') && !F('volt_stat_intro')) { setF('volt_stat_intro'); setTimeout(() => scene.id === 'volt_tramyard' && say([[VOLT_N.stat, 'Well, well! A little hero in a cape! How… FLAT your hair is, darling.', { mood: 'smug' }], [VOLT_N.stat, 'I rubbed my hair on a thousand balloons in that Bottle. Now it pulls anything made of iron or steel! Bins! Lids! Your belt buckle!'], ['me', 'Static AND magnets? That’s… not how science works.'], [VOLT_N.stat, 'It’s how SUPERvillain science works, sweetie!', { mood: 'happy' }]]), 500); } },
  update(dt) {
    if (voltCaught('stat') || cutActive()) return;
    VOLT.spT -= dt; VOLT.pullT -= dt;
    if (VOLT.spT <= 0 && P.x > 760 && VOLT.sp) { VOLT.spT = 2.1; const [vx, vy] = voltAim(1600, 220, 380, 560); VOLT.sp.fire(1600, 220, vx, vy, 1050); sfx('whoosh'); if (Math.random() < 0.35) voltBark(VOLT_N.stat, rnd(['Catch, darling!', 'Bin lid! Coming through!', 'Ooh, sparky!', 'Iron you glad to see me?'])); }
    if (VOLT.pullT <= 0 && P.x > 860) { VOLT.pullT = 5.5; VOLT.pull = 1.2; sfx('zap'); voltBark(VOLT_N.stat, rnd(['Come to mama, belt buckle!', 'Hair FLIP!', 'Magnetic personality!'])); }
    if (VOLT.pull > 0) { VOLT.pull -= dt; const d = Math.sign(1600 - P.x); if (Math.abs(1600 - P.x) > 90) P.x += d * 150 * dt; if (Math.random() < 0.4) sparkle(P.x, P.y - 50, '#c86aff', 2); }
    if (Math.abs(P.x - 1600) < 50 && Math.abs(P.y - 300) < 40) hurt(1600, 1.1);
  },
});
function voltJunkPile() {
  if (voltCaught('stat') || F('volt_rod_planted') || has('volt_rod')) return say([[null, 'Just junk now: broken umbrellas, a tuba, and one very surprised rubber duck.']]);
  const RODS = [['Copper pipe', 'cu'], ['Steel pipe', 'st'], ['Wooden broom', 'wd'], ['Plastic pipe', 'pl']], WIRES = [['Copper wire', 'cu'], ['Rubber hose', 'rb'], ['Jump rope', 'jr']];
  openPuzzle({
    title: 'Build a grounding rod', w: 700, h: 420, solvedFlag: null,
    hint: 'Pick a ROD she’ll want to grab, and a WIRE to carry her static safely down to the earth stake. Then press BUILD.',
    init: () => ({ rod: -1, wire: -1, msg: 'Lady Static’s hair is FULL of static charge. Give that charge a path to the ground!', ok: false }),
    draw(c, st, t) {
      c.fillStyle = '#2a2440'; c.fillRect(0, 0, 700, 420);
      c.fillStyle = '#fff6e0'; c.font = '800 18px Nunito'; c.textAlign = 'left'; c.fillText('THE ROD (she must be able to yank it):', 24, 40); c.fillText('THE WIRE (down to the earth stake):', 24, 190);
      RODS.forEach(([n, k], i) => { pzButton(c, 24 + i * 166, 56, 154, 84, '', st.rod === i); voltJunkIcon(c, k, 101 + i * 166, 88, 'rod'); c.fillStyle = INK; c.font = '800 14px Nunito'; c.textAlign = 'center'; c.fillText(n, 101 + i * 166, 128); });
      WIRES.forEach(([n, k], i) => { pzButton(c, 24 + i * 166, 206, 154, 84, '', st.wire === i); voltJunkIcon(c, k, 101 + i * 166, 238, 'wire'); c.fillStyle = INK; c.font = '800 14px Nunito'; c.textAlign = 'center'; c.fillText(n, 101 + i * 166, 278); });
      pzButton(c, 530, 206, 146, 84, 'BUILD', st.rod >= 0 && st.wire >= 0, '#7dffb0');
      rr(c, 24, 310, 652, 92, 10); fs(c, '#fff6e0'); c.fillStyle = INK; c.font = '700 15px Nunito'; c.textAlign = 'left'; wrapText(c, st.msg, 620).forEach((l, i) => c.fillText(l, 40, 338 + i * 20));
    },
    click(x, y, st) {
      for (let i = 0; i < 4; i++) if (inRect(x, y, 24 + i * 166, 56, 154, 84)) { st.rod = i; sfx('click'); }
      for (let i = 0; i < 3; i++) if (inRect(x, y, 24 + i * 166, 206, 154, 84)) { st.wire = i; sfx('click'); }
      if (inRect(x, y, 530, 206, 146, 84) && st.rod >= 0 && st.wire >= 0) {
        const r = RODS[st.rod][1], w = WIRES[st.wire][1];
        if (r === 'wd' || r === 'pl') { st.msg = `A ${RODS[st.rod][0].toLowerCase()}? That’s an INSULATOR, electricity can’t flow through it. And no magnet would ever pull it.`; sfx('wrong'); }
        else if (r === 'cu') { st.msg = 'Copper conducts brilliantly… but check the Magnet Sign: magnets DON’T pull copper! She’d never yank it. Try a rod that conducts AND sticks to magnets.'; sfx('wrong'); }
        else if (w !== 'cu') { st.msg = `The steel pipe is perfect! But a ${WIRES[st.wire][0].toLowerCase()} is an insulator. The charge would get stuck. The wire must CONDUCT.`; sfx('wrong'); }
        else { st.ok = true; st.msg = 'Steel pipe (conducts, AND magnets pull it) + copper wire (conducts) = a grounding rod! Now plant it at the earth stake.'; }
      }
    },
    check: (st) => st.ok,
    onSolve() { give('volt_rod'); say([['me', 'A steel pipe she’ll want to grab, wired with copper down to the earth. Now to plant it on that earth stake, right under her nose!']]); },
  });
}
function voltJunkIcon(c, k, x, y, kind) {
  c.save(); c.translate(x, y);
  const col = { cu: '#d9822a', st: '#a8b4c8', wd: '#a0703a', pl: '#4ad8d0', rb: '#2a2a2a', jr: '#ff4ad8' }[k];
  if (kind === 'rod') { rr(c, -50, -7, 100, 14, 6); fs(c, col); if (k === 'wd') { c.fillStyle = '#e8c86a'; for (let i = 0; i < 6; i++) c.fillRect(44, -12 + i * 4, 18, 2); } }
  else { c.strokeStyle = col; c.lineWidth = k === 'rb' ? 9 : 4; c.beginPath(); for (let i = 0; i <= 20; i++) { const a = i / 20 * TAU * 1.5; c.lineTo(-40 + i * 4, Math.sin(a) * 10); } c.stroke(); }
  c.restore();
}
function voltStaticCutscene() {
  cutscene([
    { say: [[null, 'You jam the grounding rod into the earth-stake clamp. The steel pipe gleams. The copper wire runs straight down into the ground.'], [VOLT_N.stat, 'Ooh! Is that a STEEL pipe, darling? Shiny! MINE!', { mood: 'wow' }]] },
    { cam: 1420, t: 0.4 }, { do: () => { VOLT.rodYank = 0.01; sfx('whoosh'); } }, { wait: 0.6 },
    { do: () => { sfx('zap'); sfx('crack'); flash('#d8b0ff', 0.95); shake(16, 0.7); burst(1600, 220, ['#c86aff', '#ffe14a', '#fff'], 40); } }, { wait: 0.9 },
    { say: [[null, 'KZZZAAAPP! The moment her hair grabs the pipe, a million volts of static rush down the copper wire and vanish into the ground.'], [null, 'Her magnificent purple hair goes… flat. Completely flat. Like a pancake that gave up.'], [VOLT_N.stat, 'My… my HAIR. It’s FLAT, darling. I’m ruined. Ruined!', { mood: 'sad' }], [null, '*beep* The Hero Comm pops Lady Static into a jar. She immediately starts fluffing her hair against the glass.'],
      ['me', 'Who let you out of the Bottle?'], [VOLT_N.stat, 'Hmph. Somebody in a hooded coat, a minute before the lightning. They whispered the CHEESIEST thing as my cell opened…'], [VOLT_N.stat, '“Chins up, capes out!” Ugh. Who even SAYS that?']] },
    { do: () => voltJarCapture('stat') }, { cam: null },
  ]);
}

// ============================================================
// 8. THE ROOFTOPS — the Pigeon Baron
// ============================================================
voltScene('volt_roofs', {
  name: 'The Rooftops', w: 2200, ground: 'stone', floorZ: [-200, 120], noBlades: true,
  grounds: [[0, 430, 460], [560, 980, 400], [1110, 1500, 330], [1640, 2200, 460]],
  plats: [{ x: 1250, y: 200, w: 130, s: 'metal' }, { x: 1520, y: 120, w: 80, s: 'metal' }, { x: 1700, y: 250, w: 130, s: 'stone' }, { x: 1880, y: 140, w: 160, s: 'stone' }, { x: 470, y: 420, w: 60, s: 'wood', crumble: 0.6 }],
  pickups: [{ key: 'volt_whistle_p', item: 'volt_whistle', x: 1315, y: 150 }, { key: 'secret_volt_roofs', x: 1560, y: 64, secret: true, draw(c) { c.fillStyle = '#ffd23a'; star(c, 0, 0, 16, 7); fs(c, '#ffd23a'); } }, { key: 'volt_c_r1', coin: 5, x: 770, y: 340 }, { key: 'volt_c_r2', coin: 5, x: 1960, y: 90 }],
  actors: [
    voltDoor('Fire Escape', 70, 'volt_plaza', { x: 2360, y: 460 }, { hint: 'Climb down to the plaza' }),
    { name: 'Pigeon Coop', x: 260, y: 460, w: 120, h: 130, read: { title: 'CITY PIGEON POST', style: 'sign', text: 'Our homing pigeons ALWAYS fly home to this coop, no matter what!\nTo call them home, play the HOMING CALL on any pigeon whistle:\n*LOW · MID · …*\n(The last note has been pecked right off the sign. Typical.)' }, draw: voltProp2D('#c98a5a', 110, 110) },
    { name: 'Fancy Notebook', x: 840, y: 400, w: 60, h: 50, read: { title: 'The Pigeon Baron’s Little Book of Commands', style: 'book', text: 'My feathered darlings obey three whistled commands:\n*SWOOP!* — LOW · MID · LOW\n*SNOOZE.* — LOW · MID · MID\n*FETCH SHINIES!* — MID · MID · HIGH\nAnd NEVER, EVER whistle the coop’s homing call. They’d fly straight home to that dreadful coop and take me with them! Coo.' }, draw: voltProp2D('#9b4ad8', 40, 30) },
    { name: VOLT_N.baron, x: 1990, y: 220, look: VOLT_LOOK.baron, voice: 1.2, cond: () => !voltCaught('baron'), talk: () => say([[VOLT_N.baron, 'Coo-coo-CAH! You cannot reach the Baron! My darlings will see to that!', { mood: 'smug' }]]) },
    { name: 'Baron Chair', x: 1990, y: 220, w: 10, h: 10, passive: true, cond: () => !voltCaught('baron') || VOLT.baronFly > 0, draw: () => { } },
  ],
  hazards() {
    if (voltCaught('baron')) return [];
    const mk = (cx, cy, rx, ry, spd, ph) => { const h = flyer(cx, cy, rx, ry, spd, (c) => { ell(c, 0, 0, 14, 10); fs(c, '#8a8aa0'); }, 16, ph); const up = h.update; h.update = function (dt) { if (VOLT.snooze > 0) return; up.call(this, VOLT.swoop > 0 ? dt * 1.8 : dt); }; h.pigeon = true; return h; };
    return [mk(500, 300, 110, 40, 1.4, 0), mk(1040, 250, 130, 50, 1.2, 1), mk(1580, 230, 110, 60, 1.6, 2), mk(1840, 340, 150, 40, 1.1, 3)];
  },
  onEnter() { voltSuitUp(); VOLT.snooze = 0; VOLT.swoop = 0; if (!voltCaught('baron') && !F('volt_baron_intro')) { setF('volt_baron_intro'); setTimeout(() => scene.id === 'volt_roofs' && say([[VOLT_N.baron, 'Coo-coo-CAH! Who dares climb to the Baron’s rooftops?', { mood: 'smug' }], [VOLT_N.baron, 'Twelve years without my darlings! Now ten thousand pigeons answer to ME! They fetch me every shiny thing in the city!'], [VOLT_N.baron, 'And I shall sit up here on my flying armchair and you shall do… NOTHING!'], ['me', 'His chair is carried by pigeons. And pigeons follow whistles. I wonder…']]), 500); } },
  update(dt) {
    if (VOLT.snooze > 0) VOLT.snooze -= dt; if (VOLT.swoop > 0) VOLT.swoop -= dt;
    voltCheckpoint([0, 560, 1110, 1640]);
    if (!voltCaught('baron') && !cutActive() && Math.random() < 0.004) voltBark(VOLT_N.baron, rnd(['Coo-coo-CAH!', 'Fetch, my darlings!', 'Shinies! Bring me SHINIES!', 'You’ll never reach me!']));
  },
  use(id) { if (id !== 'volt_whistle') return false; voltWhistle(); return true; },
});
function voltWhistle() {
  if (voltCaught('baron')) return say([[null, 'You toot the whistle. A pigeon on a chimney gives you a polite nod.']]);
  if (P.x < 1550) return say([[null, 'You toot the whistle, but the pigeons over the clock tower can’t hear you from here. Get closer to the Baron!']]);
  const N = ['LOW', 'MID', 'HIGH'], F_ = [392, 523, 698];
  openPuzzle({
    title: 'The Pigeon Whistle', w: 620, h: 340, hint: 'Play three notes. The Baron’s notebook and the coop sign tell you what each tune does.',
    init: () => ({ seq: [], played: '' }),
    draw(c, st) {
      c.fillStyle = '#26304a'; c.fillRect(0, 0, 620, 340);
      c.fillStyle = '#fff6e0'; c.font = '800 20px Nunito'; c.textAlign = 'center'; c.fillText('Tap three holes on the whistle:', 310, 44);
      rr(c, 60, 90, 500, 90, 45); fs(c, '#c8d0e0'); circ(c, 560, 135, 50); fs(c, '#c8d0e0');
      N.forEach((n, i) => { circ(c, 150 + i * 140, 135, 30); fs(c, st.seq.length && st.seq[st.seq.length - 1] === i && st.flash > 0 ? '#ffd23a' : '#2a2440'); c.fillStyle = INK; c.font = '800 16px Nunito'; c.fillText(n, 150 + i * 140, 205); });
      c.fillStyle = '#fff6e0'; c.font = '800 24px Nunito'; c.fillText(st.seq.map((i) => N[i]).join(' · ') || '…', 310, 270);
      if (st.flash > 0) st.flash -= 1 / 60;
    },
    click(x, y, st) { for (let i = 0; i < 3; i++) if (Math.hypot(x - (150 + i * 140), y - 135) < 38 && st.seq.length < 3) { st.seq.push(i); st.flash = 0.25; if (typeof AC !== 'undefined' && AC && soundOn) tone(F_[i], 0.28, 'sine', 0.12, 0.05); } if (st.seq.length === 3) { st.done = true; } },
    check: (st) => st.done, solveDelay: 500,
    onSolve(st) { voltWhistleResult(st.seq.join('')); },
  });
}
function voltWhistleResult(s) {
  if (s === '012') return voltBaronCutscene();
  if (s === '010') { VOLT.swoop = 4; say([[null, 'SWOOP! Every pigeon dives at you at once! Whoops. That’s the attack command.'], [VOLT_N.baron, 'Ha! Thank you for the help, darling!', { mood: 'smug' }]]); return; }
  if (s === '011') { VOLT.snooze = 7; say([[null, 'SNOOZE. Every pigeon tucks its head under a wing. Zzzz. Peaceful, but the Baron isn’t going anywhere.'], [VOLT_N.baron, 'Wake up! WAKE UP! Who taught you that?!', { mood: 'angry' }]]); return; }
  if (s === '112') { const got = F('volt_fetched'); setF('volt_fetched'); if (!got) addCoins(15, P.x, P.y - 80); say([[null, got ? 'FETCH SHINIES! The pigeons bring you… a bottle cap. Lovely.' : 'FETCH SHINIES! A pigeon drops a pile of shiny coins at your feet. Thanks, pigeon!']]); return; }
  say([[null, 'The pigeons tilt their heads, confused. That tune isn’t a command. Check the notebook and the coop sign again.']]);
}
function voltBaronCutscene() {
  cutscene([
    { say: [[null, 'LOW · MID · HIGH. The homing call! It rings out over the rooftops…'], [VOLT_N.baron, 'No. No no no. NOT the homing call! Darlings, IGNORE IT!', { mood: 'wow' }]] },
    { cam: 1300, t: 0.3 }, { do: () => { VOLT.baronFly = 0.01; sfx('whoosh'); } }, { wait: 2.6 },
    { do: () => { sfx('thud'); shake(10, 0.4); burst(260, 340, ['#8a8aa0', '#fff', '#c8d0e0'], 30); } }, { wait: 0.6 },
    { say: [[null, 'Every pigeon flaps home to the City Pigeon Post, dragging the Baron’s flying armchair with them. It lands right on top of the coop. CRUNCH.'], [VOLT_N.baron, 'Betrayed by my own darlings! Coo… hoo… hoo.', { mood: 'sad' }], [null, '*beep* Into a jar he goes. A pigeon pecks the glass sympathetically.'],
      ['me', 'Who let you out of the Bottle?'], [VOLT_N.baron, 'A gentleman never tells. But a PIGEON might. My darlings snatched something shiny off the stranger as my cell opened. It’s in my nest.']] },
    { do: () => { voltJarCapture('baron'); VOLT.baronFly = 0; give('volt_keycard'); } },
    { say: [[null, 'A pigeon flutters down and drops a bent, shiny card at your feet: BOLT ACADEMY · STAFF · No. 0… and a peck hole where the last number was.'], ['me', 'An Academy STAFF key card! But the pigeons pecked the number off. Whose is it?']] }, { cam: null },
  ]);
}

// ============================================================
// 9. BAYSIDE PARK — Gloopzilla
// ============================================================
voltScene('volt_park', {
  name: 'Bayside Park', w: 2200, ground: 'grass', floorZ: [-480, 150],
  grounds: [[0, 2200, 460]],
  exits: { left: { to: 'volt_plaza', spawn: { x: 2500, y: 460 } } },
  plats: [{ x: 1150, y: 440, w: 90, s: 'spring', bounce: 1320, draw() { } }, { x: 1240, y: 190, w: 120, s: 'branch' }],
  pickups: [{ key: 'secret_volt_park', x: 1300, y: 130, secret: true, draw(c) { c.fillStyle = '#ffd23a'; star(c, 0, 0, 16, 7); fs(c, '#ffd23a'); } }, { key: 'volt_c_k1', coin: 5, x: 900, y: 400 }, { key: 'volt_c_k2', coin: 5, x: 2050, y: 400 }],
  actors: [
    { name: 'Frostina', x: 540, y: 460, look: VOLT_LOOK.frostina, voice: 1.2, talk: () => voltFrostinaTalk() },
    { name: 'Ice Cream Truck', x: 760, y: 460, w: 200, h: 160, hint: 'Look at the truck’s freezer circuit', talk: () => voltTruck(), draw: voltProp2D('#7fd6ff', 190, 140) },
    { name: 'Park Fountain', x: 300, y: 460, w: 120, h: 100, read: { title: 'Bayside Park', style: 'sign', text: 'The fountain gurgles. Someone has thrown in a peppermint wrapper instead of a coin.' }, draw: voltProp2D('#9fd8ff', 110, 60) },
    { name: 'Gloopling', x: 380, y: 460, w: 50, h: 50, cond: () => S.stamps.includes('volt') && !(S.pets || []).includes('volt_gloopling'), talk: () => say([[null, 'A tiny blob of green slime wobbles at you hopefully, then stares at Frostina’s truck. Then at you. Then at the truck.']]), use(id) { if (id !== 'volt_sprinkles') return false; take('volt_sprinkles'); givePet('volt_gloopling'); say([[null, 'The Gloopling gulps the sprinkle cone, does a happy wobble, and blorps onto your shoe. It’s decided you’re family now.']]); return true; }, draw: (c) => { ell(c, 0, -12, 14, 12); fs(c, '#6aee6a'); } },
    { name: VOLT_N.gloop, x: 1720, y: 460, w: 300, h: 300, voice: 0.5, cond: () => !voltCaught('gloop') || VOLT.gloopShrink > 0, talk: () => voltGloopTalk(), use(id) { if (id !== 'volt_cone') return false; take('volt_cone'); voltGloopCutscene(); return true; }, draw: (c, t) => { ell(c, 0, -130, 150 + Math.sin(t * 2) * 6, 130); fs(c, '#6aee6a'); } },
  ],
  hazards() { if (voltCaught('gloop')) return []; VOLT.sp = voltShots(4, { r: 16, col: '#6aee6a', glow: 0.35, floor: 470, power: 0.7, burst: ['#6aee6a', '#b8ffb8'] }); VOLT.spT = 2.4; return VOLT.sp.list; },
  onEnter() { voltSuitUp(); VOLT.gloopShrink = 0; if (!voltCaught('gloop') && !F('volt_gloop_intro')) { setF('volt_gloop_intro'); setTimeout(() => scene.id === 'volt_park' && say([[VOLT_N.gloop, 'GLOOOOP! HUNGRY! GLOOPZILLA HUNGRY!', { mood: 'wow' }], [null, 'An enormous green slime the size of a house is munching the park benches. A bin goes in. A swing set goes in. A pigeon goes in, and comes out looking surprised.'], [VOLT_N.gloop, 'BOTTLE FOOD YUCKY. TWELVE YEARS OF YUCKY. WANT… WANT… COLD SWEET THING!']]), 500); } },
  update(dt) {
    if (voltCaught('gloop') || cutActive()) return;
    VOLT.spT -= dt;
    if (VOLT.spT <= 0 && P.x > 950 && VOLT.sp) { VOLT.spT = 2.6; const [vx, vy] = voltAim(1640, 260, 400, 600); VOLT.sp.fire(1640, 260, vx, vy, 1100); sfx('pop'); voltBark(VOLT_N.gloop, rnd(['A-GLOOP-CHOO!', 'Hungry! HUNGRY!', 'Cold sweet thing?', 'GLORP!'])); }
    for (const [a, b] of [[1000, 1100], [1360, 1470]]) if (P.onGround && P.x > a && P.x < b) P.vx *= 0.86;
    if (P.x > 1600 && P.y > 380) { P.x = 1600; hurt(1700, 0.8); }
  },
});
function voltFrostinaTalk() {
  if (S.stamps.includes('volt') && !(S.pets || []).includes('volt_gloopling')) return say([['Frostina', 'A sprinkle cone? For the tiny slime by the fountain? On the house, hero!', { mood: 'happy' }], () => { if (!has('volt_sprinkles')) give('volt_sprinkles'); }]);
  if (voltCaught('gloop')) return say([['Frostina', 'Today’s special: “Gloopzilla Lime Swirl.” Don’t worry, it’s not made of him. Mostly.', { mood: 'happy' }]]);
  if (F('volt_truck_fixed')) return say([['Frostina', has('volt_cone') ? 'The freezer’s humming like a happy bee! Take that Mega Freeze Cone to the big fella. Every slime loves ice cream.' : 'Dropped it? Here’s another Mega Freeze Cone. The freezer’s working overtime now!'], () => { if (!has('volt_cone')) give('volt_cone'); }]);
  say([['Frostina', 'Ice cream? Sorry, hon. Today’s flavours are “Partly Cloudy with a Chance of Sprinkles” and “Warm Puddle”. The lightning knocked my freezer circuit all wonky.', { mood: 'sad' }], ['Frostina', 'And that poor slime keeps wailing for a “cold sweet thing”. If only my freezer worked…'], ['me', 'Let me look at the circuit. I’ve got a Hero Handbook!']]);
}
function voltGloopTalk() {
  if (voltCaught('gloop')) return;
  say([[VOLT_N.gloop, rnd(['GLOOP HUNGRY! COLD SWEET THING?', 'YOU HAVE COLD SWEET THING? NO? GLOOOOOP.', 'GLOOPZILLA NOT BAD. GLOOPZILLA HUNGRY.']), { mood: 'sad' }]]);
}
// the freezer circuit: rotate the wire tiles to make one closed loop
function voltTruck() {
  if (F('volt_truck_fixed')) return say([[null, 'The freezer hums happily. The truck plays its jingle: “Do-de-do-de-DOOO!”']]);
  const COLS = 5, ROWS = 3, SZ = 92, OX = 100, OY = 70;
  // loop around the rim; masks: N1 E2 S4 W8
  const SOL = [[6, 10, 10, 10, 12], [5, 0, 0, 0, 5], [3, 10, 10, 10, 9]];
  const FIX = { '1,0': 'bat', '1,4': 'fz', '0,2': 'sw', '2,2': 'spk' };
  const rot = (m) => ((m << 1) | (m >> 3)) & 15;
  openPuzzle({
    title: 'Mister Frostbyte’s Freezer Circuit', w: 680, h: 420,
    hint: 'Click wire tiles to turn them. Electricity needs ONE complete loop: battery → switch → freezer → speaker → back. Then close the switch.',
    init: () => { const g = SOL.map((r, y) => r.map((m, x) => { if (!m) return { m: 0 }; let mm = m; if (!FIX[y + ',' + x]) for (let k = 0; k < 1 + ((x * 7 + y * 3) % 3); k++) mm = rot(mm); return { m: mm, fix: FIX[y + ',' + x] }; })); return { g, sw: false }; },
    draw(c, st, t) {
      c.fillStyle = '#1e2a40'; c.fillRect(0, 0, 680, 420);
      const ok = voltLoopOK(st, SOL);
      for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
        const tl = st.g[y][x], X = OX + x * SZ, Y = OY + y * SZ; rr(c, X + 3, Y + 3, SZ - 6, SZ - 6, 10); fs(c, tl.m ? (tl.fix ? '#3a4a6a' : '#fff6e0') : '#2a3450', 2);
        if (!tl.m) continue;
        const cx = X + SZ / 2, cy = Y + SZ / 2; c.lineWidth = 9; c.strokeStyle = ok ? '#ffd23a' : '#d9822a'; c.lineCap = 'round';
        const open = tl.fix === 'sw' && !st.sw;
        for (const [b, dx, dy] of [[1, 0, -1], [2, 1, 0], [4, 0, 1], [8, -1, 0]]) if (tl.m & b) { c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + dx * SZ / 2, cy + dy * SZ / 2); if (!(open && (b === 8))) c.stroke(); }
        if (tl.fix === 'bat') { rr(c, cx - 22, cy - 28, 44, 56, 6); fs(c, '#2a2a2a'); c.fillStyle = '#ffd23a'; c.font = '800 16px Nunito'; c.textAlign = 'center'; c.fillText('+ −', cx, cy + 6); c.font = '700 11px Nunito'; c.fillStyle = '#fff'; c.fillText('BATTERY', cx, cy + 44); }
        if (tl.fix === 'fz') { rr(c, cx - 26, cy - 26, 52, 52, 8); fs(c, ok && st.sw ? '#9fe8ff' : '#6a8aa8'); c.fillStyle = INK; c.font = '800 11px Nunito'; c.textAlign = 'center'; c.fillText('FREEZER', cx, cy + 4); }
        if (tl.fix === 'spk') { circ(c, cx, cy, 22); fs(c, ok && st.sw ? '#ff8fb8' : '#8a6a7a'); c.fillStyle = INK; c.font = '800 18px Nunito'; c.textAlign = 'center'; c.fillText('♪', cx, cy + 6); }
        if (tl.fix === 'sw') { circ(c, cx - 22, cy, 6); fs(c, '#fff'); circ(c, cx + 22, cy, 6); fs(c, '#fff'); c.strokeStyle = '#e8524a'; c.lineWidth = 6; c.beginPath(); c.moveTo(cx - 22, cy); c.lineTo(cx + 22, st.sw ? cy : cy - 26); c.stroke(); c.fillStyle = '#fff'; c.font = '700 11px Nunito'; c.textAlign = 'center'; c.fillText(st.sw ? 'SWITCH: ON' : 'SWITCH: OFF', cx, cy + 40); }
      }
      if (ok && st.sw) { const per = 2 * (COLS - 1 + ROWS - 1); for (let i = 0; i < 16; i++) { const u = ((i / 16 + t * 0.25) % 1) * per; let px, py; const L1 = COLS - 1, L2 = ROWS - 1; if (u < L1) { px = u; py = 0; } else if (u < L1 + L2) { px = L1; py = u - L1; } else if (u < 2 * L1 + L2) { px = L1 - (u - L1 - L2); py = L2; } else { px = 0; py = L2 - (u - 2 * L1 - L2); } circ(c, OX + SZ / 2 + px * SZ, OY + SZ / 2 + py * SZ, 5); c.fillStyle = '#fff'; c.fill(); } }
      c.fillStyle = '#fff6e0'; c.font = '800 16px Nunito'; c.textAlign = 'center'; c.fillText(ok ? (st.sw ? 'COMPLETE CIRCUIT! The freezer is running!' : 'Loop complete! Now close the switch.') : 'The loop is broken somewhere. Turn the pale tiles.', 340, 400);
    },
    click(x, y, st) {
      const gx = Math.floor((x - OX) / SZ), gy = Math.floor((y - OY) / SZ); if (gx < 0 || gy < 0 || gx >= COLS || gy >= ROWS) return;
      const tl = st.g[gy][gx]; if (!tl.m) return;
      if (tl.fix === 'sw') { st.sw = !st.sw; sfx('click'); return; }
      if (tl.fix) { sfx('wrong'); return; }
      tl.m = rot(tl.m); sfx('tick');
    },
    check: (st) => st.sw && voltLoopOK(st, SOL),
    onSolve() { setF('volt_truck_fixed'); give('volt_cone'); say([[null, 'The freezer shudders, hums… and frosts over! The truck’s speaker bursts into its jingle: “Do-de-do-de-DOOO!”'], ['Frostina', 'You FIXED it! A complete circuit! Here, take this: the Mega Freeze Cone. Nine scoops. Nobody has ever finished one.', { mood: 'happy' }], ['me', 'I know someone who might.']]); },
  });
}
function voltLoopOK(st, SOL) {
  const norm = (m) => m;
  for (let y = 0; y < SOL.length; y++) for (let x = 0; x < SOL[0].length; x++) { const s = SOL[y][x]; if (!s) continue; const m = st.g[y][x].m; const straightOK = (s === 10 || s === 5) && (m === s); if (!(m === s || straightOK)) return false; }
  return true;
}
function voltGloopCutscene() {
  cutscene([
    { say: [['me', 'Hey, Gloopzilla! Cold sweet thing!'], [VOLT_N.gloop, 'COLD… SWEET… THING?!', { mood: 'wow' }]] },
    { do: () => { sfx('pop'); burst(1720, 300, ['#7fd6ff', '#ff8fb8', '#fff3d6'], 24); } }, { wait: 0.6 },
    { say: [[null, 'GLOMP. Nine scoops gone in one gulp.'], [VOLT_N.gloop, 'MMMMMM! …', { mood: 'happy' }], [VOLT_N.gloop, '…OW. OW OW OW. HEAD COLD. HEAD VERY COLD!', { mood: 'wow' }]] },
    { do: () => { VOLT.gloopShrink = 0.01; sfx('magic'); } }, { shake: [8, 1.2] }, { wait: 1.8 },
    { say: [[null, 'BRAIN FREEZE! The cold makes the slime shrink and wobble… smaller… and smaller… until Gloopzilla is the size of a beach ball.'], [VOLT_N.gloop, 'gloop. Gloopzilla little now. Gloopzilla… happy. Belly full.', { mood: 'happy' }], [null, '*beep* The Hero Comm pops him into a jar. He presses his face to the glass and smiles at you. Aww.'],
      ['me', 'Gloopzilla, did you see who opened the Bottle?'], [VOLT_N.gloop, 'NICE COAT PERSON. PATTED GLOOP. GLOOP KEEP HAND SHAPE.'], [null, 'He burps up a perfect slime cast of a hand: a rubber glove with a STAR-shaped patch on the palm.']] },
    { do: () => { voltJarCapture('gloop'); give('volt_slimeprint'); VOLT.gloopShrink = 0; } },
  ]);
}

// ============================================================
// 10. THE WARDEN'S OFFICE (City Hall) — the midpoint twist and the case board
// ============================================================
voltScene('volt_hq', {
  name: 'Warden’s Office', w: 1300, ground: 'tile', floorZ: [-260, 140],
  grounds: [[0, 1300, 460]],
  actors: [
    voltDoor('Plaza', 80, 'volt_plaza', { x: 1430, y: 460 }),
    { name: 'Fizz', x: 300, y: 460, look: VOLT_LOOK.fizz, voice: 1.4, cond: () => voltPowerOn() && !F('volt_reveal'), talk: () => say([['Fizz', F('volt_twist') ? 'An inside job… someone from the Academy? No way. Everyone at the Academy is GOOD. Right?' : `I’m helping the Warden tidy the jars! Well. The Warden eats donuts and I tidy. ${voltCaps()} of 4 so far!`, { mood: F('volt_twist') ? 'sad' : 'happy' }]]) },
    { name: 'Warden Brick', x: 520, y: 460, look: VOLT_LOOK.warden, voice: 0.8, talk: () => voltWardenTalk() },
    { name: 'Holding Jars', x: 780, y: 460, w: 140, h: 170, read: () => ({ title: 'Holding Jars', style: 'paper', text: VOLT_VILLAINS.map((v) => `${VOLT_N[v]}: ${voltCaught(v) ? 'IN A JAR ✔' : 'empty jar'}`).join('\n') + '\n\nThe jars are labelled “TEMPORARY. Do not shake. Do not use as a fishbowl.”' }), draw: voltProp2D('#9fd8ff', 130, 120) },
    { name: 'Case Board', x: 1060, y: 460, w: 170, h: 190, hint: 'Study the case board', cond: () => F('volt_twist'), talk: () => voltCaseBoard(), draw: voltProp2D('#c9a46a', 160, 150) },
  ],
  onEnter() { voltCivvies(); if (voltCaps() >= 2 && !F('volt_twist')) setTimeout(() => { if (scene.id === 'volt_hq' && !cutActive() && !F('volt_twist')) voltTwistCutscene(); }, 500); },
});
function voltWardenTalk() {
  if (voltCaps() >= 2 && !F('volt_twist')) return voltTwistCutscene();
  if (F('volt_accused') && !F('volt_reveal')) return say([['Warden Brick', 'The ceremony’s starting in the plaza. If you’re right about this… go and show everyone. I’ll bring the handcuffs. And a donut.']]);
  if (F('volt_twist')) return say([['Warden Brick', voltCaps() < 4 ? 'Every villain you catch knows something about who let them out. Ask them nicely, after you jar them.' : 'Four clues on the board, and every one of them fits more than one person. Ask all four suspects the case questions, then cross off whoever a clue rules out.'], ['Warden Brick', 'This donut is called Gerald. I name all my donuts. It makes eating them harder, which is good for my health.']]);
  say([['Warden Brick', voltPowerOn() ? `Twelve years I ran the Bottle. Boring years. Boring is GOOD. Now look at it. ${voltCaps()} of 4 back in jars, thanks to you.` : 'I’m the Warden of the Bottle. Well. Of an empty, cracked Bottle. Bring me villains and I’ll keep ’em in these holding jars till it’s fixed.'], ['Warden Brick', 'Donut? This one’s called Sheila.', { mood: 'happy' }]]);
}
function voltTwistCutscene() {
  if (F('volt_twist') || cutActive()) return;
  cutscene([
    { say: [['Warden Brick', 'Rookie. Close the door. Look at this.', { mood: 'sad' }], [null, 'He slaps a long paper printout onto the desk. It’s sticky with jam.'], ['Warden Brick', 'The Bottle’s log. 11:59: “STAFF HATCH OPENED. ALL CELL DOORS OPENED.” 12:00: “LIGHTNING STRIKE.”'], ['me', 'The doors opened BEFORE the lightning?'], ['Warden Brick', 'One whole minute before. The lightning didn’t break anybody out. It was a COVER STORY.', { mood: 'angry' }], ['Fizz', 'So someone let them out on purpose? From the INSIDE?', { mood: 'wow' }]] },
    { card: ['Chapter 3', 'An Inside Job'] },
    { say: [['Warden Brick', 'Besides me, only four people can open that hatch. The Headmaster. The Coach. Director Kilowatt. The Mayor.'], ['Warden Brick', 'And I was asleep, face down in a box of donuts. Fizz took a photo. So one of those four timed the escape for the cameras.'], ['Warden Brick', 'I’ve put up a case board. Every villain you jar will know something about who freed them. Get all four clues, then work out WHO.'], ['Fizz', 'And question the suspects! Their key cards, their gloves, what they say, what they snack on. One clue won’t be enough. We’ll have to put them TOGETHER.'], ['me', 'I already have some clues…']] },
    { do: () => setF('volt_twist') },
  ]);
}
// ---------- the case board ----------
// Four clues (one from each villain) against four suspects. Every clue fits TWO people, so no clue names the culprit
// alone: the player crosses out whoever each clue rules out, and only one suspect is left with no crosses.
//   fit: which suspects a clue really fits.  A cross is right when the clue does NOT fit that suspect.
const VOLT_SUS = [
  { id: 'gallant', name: 'Headmaster Gallant', short: 'the Headmaster', look: 'gallant', card: 'Academy card 01. “Misplaced”', says: '“Chins up, capes out!”', gloves: 'red rubber, star patch', smell: 'peppermints' },
  { id: 'kilo', name: 'Director Kilowatt', short: 'the Director', look: 'kilo', card: 'Voltworks card V-07. Showed it', says: '“Safety first, sparks last!”', gloves: 'yellow rubber, star patch', smell: 'chili crisps. Hates mint' },
  { id: 'coach', name: 'Coach Thunderclap', short: 'the Coach', look: 'coach', card: 'Academy card 02. Not on him', says: '“Chins up, capes out! HUSTLE!”', gloves: 'leather boxing gloves', smell: 'bubblegum' },
  { id: 'mayor', name: VOLT_N.mayor, short: 'the Mayor', look: 'mayor', card: 'no card. A golden key', says: '“Snip snip hooray!”', gloves: 'white lace', smell: 'peppermint cocoa' },
];
const VOLT_CLUES = [
  { k: 'card', row: 'KEY CARD', clue: ['Academy staff card,', 'number pecked off'], fit: ['gallant', 'coach'], nudge: 'Look at the KEY CARD row again. Who couldn’t SHOW you an Academy card?' },
  { k: 'says', row: 'WHAT THEY SAID', clue: ['“Chins up,', 'capes out!”'], fit: ['gallant', 'coach'], nudge: 'Look at the WHAT THEY SAID row again. Who chants those words every morning?' },
  { k: 'gloves', row: 'GLOVES', clue: ['rubber glove,', 'star patch on palm'], fit: ['gallant', 'kilo'], nudge: 'Look at the GLOVES row again. Who owns rubber gloves with a star on the palm?' },
  { k: 'smell', row: 'SMELL', clue: ['peppermint'], fit: ['gallant', 'mayor'], nudge: 'Look at the SMELL row again. Who would smell of peppermint?' },
];
const voltAsked = () => VOLT_SUS.filter((s) => F('volt_fact_' + s.id)).length;
const voltCross = (i, j) => !!(getF('volt_board', 0) & (1 << (i * 4 + j)));          // row i (clue), column j (suspect)
const voltCrossOK = (i, j) => !VOLT_CLUES[i].fit.includes(VOLT_SUS[j].id);          // is crossing this box right?
// What happens if suspect j is accused with the board as it stands:
//   { blank } a suspect has not been questioned · { self } j is crossed out · { open: [...] } somebody else is not ruled out yet
//   { ok } the case is made · { bad: row } a wrong accusation, and the clue row that holds the mistake
// The case is made only for the Headmaster, and only when each of the other three is ruled out by a clue that really does not
// fit them. No single clue rules out all three, so it always takes at least two clues together.
function voltJudge(j) {
  const rows = (q) => VOLT_CLUES.map((_, i) => i).filter((i) => voltCross(i, q)), others = [0, 1, 2, 3].filter((q) => q !== j);
  if (voltAsked() < 4) return { blank: true };
  if (rows(j).length) return { self: true };
  const open_ = others.filter((q) => !rows(q).length); if (open_.length) return { open: open_ };
  // A sound mark in a column cannot excuse a contradictory one in the same column.
  const wrong = others.find((q) => rows(q).some((i) => !voltCrossOK(i, q)));
  if (wrong !== undefined && rows(wrong).some((i) => voltCrossOK(i, wrong))) {
    return { conflict: rows(wrong).find((i) => !voltCrossOK(i, wrong)) };
  }
  if (VOLT_SUS[j].id === 'gallant' && wrong === undefined) return { ok: true };
  const w = wrong ?? 0; return { bad: rows(w).find((i) => !voltCrossOK(i, w)) ?? 0 };
}
function voltCaseBoard() {
  if (F('volt_accused')) return say([[null, 'The case board. A red string runs from every clue to one photo: Headmaster Gallant.']]);
  if (voltCaps() < 4) return say([['Warden Brick', `We’ve only got ${voltCaps()} of the 4 villains’ clues. Catch the rest, then come back to the board.`]]);
  if (voltPressActive()) return say([['Warden Brick', voltPressGoal()]]);
  if (typeof atlasGate === 'function' && atlasGate('volt')) return;
  const X = (j) => 150 + j * 152, Y = (i) => 150 + i * 56;
  const START = 'Click a box to cross it out when that clue does NOT fit that person. Whoever is left with no crosses is your culprit.';
  let bad = null;   // a wrong accusation: { j: who was accused, i: the row with the mistake }
  openPuzzle({
    title: 'The Case Board', w: 760, h: 470, hint: 'Cross out everyone a clue rules out, then press ACCUSE under the one suspect who is left. A wrong accusation costs you the “Inside Job” badge.',
    init: () => ({ msg: START, ok: false }),
    draw(c, st) {
      c.fillStyle = '#b98a5a'; c.fillRect(0, 0, 760, 470); c.fillStyle = 'rgba(0,0,0,.08)'; for (let i = 0; i < 60; i++) c.fillRect((i * 97) % 760, (i * 53) % 470, 3, 3);
      rr(c, 8, 8, 132, 136, 6); fs(c, '#fff6e0', 2); c.fillStyle = INK; c.textAlign = 'left'; c.font = '800 13px Nunito'; c.fillText('THE CLUES', 16, 28); c.font = '700 11px Nunito'; ['One from each villain.', 'Each clue fits more', 'than one suspect!'].forEach((l, q) => c.fillText(l, 16, 48 + q * 14)); c.fillStyle = '#c8302a'; c.font = '800 20px Nunito'; c.fillText('✘', 16, 116); c.fillStyle = INK; c.font = '700 11px Nunito'; c.fillText('= ruled out', 38, 112);
      VOLT_CLUES.forEach((cl, i) => { rr(c, 8, Y(i), 132, 48, 6); fs(c, '#fff6e0', 2); c.textAlign = 'left'; c.fillStyle = INK; c.font = '800 12px Nunito'; c.fillText(cl.row, 16, Y(i) + 15); c.fillStyle = '#c8302a'; c.font = '800 11px Nunito'; cl.clue.forEach((l, q) => c.fillText(l, 16, Y(i) + 29 + q * 13)); });
      VOLT_SUS.forEach((s, j) => {
        const asked = F('volt_fact_' + s.id), out = VOLT_CLUES.some((_, i) => voltCross(i, j));
        rr(c, X(j), 8, 144, 136, 6); fs(c, '#fffdf6', 2); c.save(); c.beginPath(); c.rect(X(j) + 4, 12, 136, 104); c.clip(); c.translate(X(j) + 72, 150); c.scale(1.35, 1.35); c.globalAlpha = out ? 0.45 : 1; drawAvatar(c, VOLT_LOOK[s.look], { t: 0, facing: 1 }); c.restore();
        c.fillStyle = INK; c.font = '800 12px Nunito'; c.textAlign = 'center'; c.fillText(s.name, X(j) + 72, 134);
        VOLT_CLUES.forEach((cl, i) => {
          const x = voltCross(i, j); rr(c, X(j), Y(i), 144, 48, 6); fs(c, x ? '#e9dcc4' : '#fff6e0', 2);
          c.fillStyle = !asked ? '#9a8a7a' : x ? '#8a7a6a' : INK; c.font = '700 12px Nunito'; c.textAlign = 'center';
          const lines = wrapText(c, asked ? s[cl.k] : '? (ask them)', 132).slice(0, 2); lines.forEach((l, q) => c.fillText(l, X(j) + 72, Y(i) + (lines.length > 1 ? 21 : 29) + q * 15));
          if (x) { c.strokeStyle = '#c8302a'; c.lineWidth = 5; c.beginPath(); c.moveTo(X(j) + 14, Y(i) + 8); c.lineTo(X(j) + 130, Y(i) + 40); c.moveTo(X(j) + 130, Y(i) + 8); c.lineTo(X(j) + 14, Y(i) + 40); c.stroke(); }
        });
        pzButton(c, X(j) + 12, 376, 120, 34, 'ACCUSE', false, out ? '#d8cfc0' : '#ffb0a0');
      });
      rr(c, 8, 418, 744, 46, 8); fs(c, '#fff6e0', 2); c.fillStyle = INK; c.font = '700 13px Nunito'; c.textAlign = 'left'; wrapText(c, st.msg, 724).slice(0, 2).forEach((l, i) => c.fillText(l, 18, 436 + i * 16));
    },
    click(x, y, st) {
      if (st.ok || bad) return;
      for (let j = 0; j < 4; j++) {
        for (let i = 0; i < 4; i++) if (inRect(x, y, X(j), Y(i), 144, 48)) {
          if (!F('volt_fact_' + VOLT_SUS[j].id)) { sfx('wrong'); st.msg = `That box is blank. Ask ${VOLT_SUS[j].name} the case questions first.`; return; }
          setF('volt_board', getF('volt_board', 0) ^ (1 << (i * 4 + j))); sfx(voltCross(i, j) ? 'scrape' : 'pop'); st.msg = START; return;
        }
        if (!inRect(x, y, X(j) + 12, 376, 120, 34)) continue;
        const s = VOLT_SUS[j], v = voltJudge(j);
        if (v.blank) { sfx('wrong'); st.msg = 'There are still blanks on the board. Ask all four suspects the case questions before you accuse anyone.'; return; }
        if (v.self) { sfx('wrong'); st.msg = `You crossed ${s.short} out yourself. Click those boxes again to clear them, or accuse somebody else.`; return; }
        if (v.open) { sfx('wrong'); st.msg = `Not yet. You haven’t ruled out ${v.open.map((q) => VOLT_SUS[q].short).join(' or ')}. Which clue does NOT fit them? Cross it out.`; return; }
        if (v.conflict != null) { sfx('wrong'); st.msg = 'One of your crosses contradicts the evidence. ' + VOLT_CLUES[v.conflict].nudge; return; }
        if (v.ok) { st.ok = true; st.msg = 'Peppermint. The motto. Star-patch gloves. A missing Academy card. Only one name is left on the board… the Headmaster.'; return; }
        bad = { j, i: v.bad }; sfx('wrong');
        setF('volt_tries', getF('volt_tries', 0) + 1);
        // the wrong crosses come off the board, the right ones stay
        let m = getF('volt_board', 0); for (let i = 0; i < 4; i++) for (let q = 0; q < 4; q++) if (!voltCrossOK(i, q)) m &= ~(1 << (i * 4 + q)); setF('volt_board', m);
        closeModal(); voltWrongAccusation(bad); return;
      }
    },
    check: (st) => st.ok, solveDelay: 1300,
    onSolve() { setF('volt_accused'); if (!getF('volt_tries', 0)) badge('volt_sleuth');
      say([['me', 'It’s Headmaster Gallant.'], ['Fizz', 'No. No way. Not the Headmaster. He’s… he’s CAPTAIN GALLANT.', { mood: 'sad' }], ['Warden Brick', 'The clues don’t lie, kid. And right now he’s at the plaza, about to hand our rookie a medal in front of the whole city.'], ['Warden Brick', 'Go to the ceremony. Show everyone the evidence. I’ll be right behind you.']]); },
  });
}
// A wrong accusation costs a little: the Warden checks it (slowly), it doesn't hold up, and he points at the row to look at again.
function voltWrongAccusation(bad) {
  const who = VOLT_SUS[bad.j].id;
  say([
    ['Warden Brick', who === 'kilo' ? 'The Director? She’d ground me for a week. Let me check that against the board.' : who === 'coach' ? 'The Coach? He’d clap me through a wall. Let me check that against the board.' : who === 'mayor' ? 'The Mayor? She signs my pay slips! Let me check that against the board.' : 'The Headmaster? Big claim, rookie. Let me check your working.'],
    { wait: 1.6 },
    [null, 'The Warden squints at the board. He eats a donut. He squints again. He eats the donut’s friend.'],
    ['Warden Brick', who === 'gallant' ? 'Right name, maybe. Wrong reasons. One of your crosses is in the wrong place.' : 'Doesn’t hold up. One of your crosses is in the wrong place, so I’ve rubbed it out.', { mood: 'sad' }],
    ['Warden Brick', VOLT_CLUES[bad.i ?? 0].nudge],
    ['Fizz', 'That’s okay! Real detectives get it wrong once. …ONCE.', { mood: 'happy' }],
  ]);
}

// ---------- the reveal at the ceremony (Chapter 3 → 4) ----------
function voltRevealCutscene() {
  if (cutActive() || F('volt_reveal')) return;
  cutscene([
    { me: 1340 }, { face: 'me', dir: 1 },
    { say: [['Mayor Wattson', 'Citizens of Voltage Bay! All four villains, back in jars! And so: a medal for our newest hero!', { mood: 'happy' }], ['Headmaster Gallant', `Chins up, capes out! Step forward, ${voltHN()}! Peppermint first?`, { mood: 'happy' }]] },
    { say: [{ choices: [['Present the evidence', []], ['Present the evidence (dramatically)', [[null, 'You point. You squint. A seagull gasps.']]]] }] },
    { say: [['me', 'Headmaster. Somebody in a big coat opened the Bottle one minute BEFORE the lightning.'], ['me', 'They smelled of peppermint. That’s you, or the Mayor and her cocoa.'], ['me', 'They whispered the Academy motto. That’s you, or the Coach.'], ['me', 'They wore rubber gloves with a star patch. That’s you, or the Director.'], ['me', 'And they dropped an Academy staff card. Only ONE name fits all four clues. Yours.'], [null, 'The crowd goes silent. A peppermint drops from the Headmaster’s sleeve and rolls across the stage.'],
      ['Headmaster Gallant', '…', { mood: 'sad' }], ['Headmaster Gallant', 'Heh. Heh heh. Well DONE, rookie. I taught you better than I thought.', { mood: 'smug' }], ['Fizz', 'Headmaster…? Why?', { mood: 'sad' }],
      ['Headmaster Gallant', 'WHY? Do you know what happens to a hero when the villains are all locked up? Nobody needs him anymore!', { mood: 'angry' }], ['Headmaster Gallant', 'Twelve years of peace. No rescues. No parades. Just a dusty trophy case and a statue the pigeons sit on.'], ['Headmaster Gallant', 'I booked every camera in the league. I would catch them all. One last perfect score. Then YOU came along.']] },
    { do: () => { VOLT.drone = 0.01; sfx('whoosh'); } }, { wait: 1.0 },
    { say: [['Headmaster Gallant', 'And now for my favourite part of any villain speech: the escape! Chins up, capes out… and SO LONG!', { mood: 'smug' }]] },
    { do: () => { VOLT.drone = 1; sfx('steam'); shake(10, 0.5); } }, { wait: 1.3 },
    { say: [['Fizz', 'He’s flying toward the Voltworks! The Voltstone! If he overloads it, the city goes dark and the Bottle falls in the bay!', { mood: 'wow' }], ['Fizz', 'We can cut him off over the rooftops! GO, GO, GO!']] },
    { card: ['Chapter 4', 'Short Circuit'] },
    { do: () => { setF('volt_reveal'); VOLT.drone = 0; } },
    { scene: 'volt_chase', spawn: { x: 120, y: 460 } },
  ]);
}

// ============================================================
// 11. THE SKYLINE RUN — chase the escape drone, outrun the storm
// ============================================================
const VOLT_CPS = [0, 860, 1640, 2300, 3150, 3900];
voltScene('volt_chase', {
  name: 'The Skyline Run', w: 4600, ground: 'stone', floorZ: [-200, 120], music: 'volt_chase', noBlades: true, noPet: false,
  grounds: [[0, 720, 460], [860, 1480, 420], [1640, 2150, 460], [2300, 2950, 380], [3150, 3700, 440], [3900, 4320, 420]],
  walls: [{ x1: 1130, x2: 1190, top: 360 }, { x1: 2580, x2: 2650, top: 290 }, { x1: 4100, x2: 4150, top: 350 }],
  plats: [{ x: 1520, y: 440, w: 90, s: 'crumble', crumble: 0.35 }, { x: 2170, y: 420, w: 100, s: 'crumble', crumble: 0.45 }, { x: 2980, y: 410, w: 140, s: 'metal' }, { x: 3720, y: 420, w: 160, s: 'crumble', crumble: 0.4 }],
  pickups: [{ key: 'volt_c_c1', coin: 5, x: 1160, y: 300 }, { key: 'volt_c_c2', coin: 5, x: 2615, y: 230 }, { key: 'volt_c_c3', coin: 10, x: 3800, y: 340 }],
  actors: [
    { name: 'Escape Drone', x: 900, y: 230, w: 10, h: 10, passive: true, draw: (c) => { rr(c, -50, -30, 100, 40, 14); fs(c, '#3a4256'); } },
    { name: 'Headmaster Gallant', x: 900, y: 165, look: VOLT_LOOK.gallant, passive: true, cond: () => !VOLT.chase.trial, voice: 0.9, bubbleX: -215 },   // standing on the drone's back (see update); he is high up, so his speech bubble sits beside him, not on top of him
  ],
  hazards() {
    const H_ = [];
    const cloud = { x: -600, y: 220, update() { this.x = STORY.chase ? STORY.chase.x : -600; }, draw(c) { c.fillStyle = 'rgba(40,40,70,.85)'; for (let i = 0; i < 5; i++) { circ(c, this.x - 60 + i * 30, this.y + Math.sin(i) * 20, 60); c.fill(); } } };
    H_.push(cloud); VOLT.cloud = cloud;
    for (const [x, ph] of [[1800, 0], [2020, 1.6], [3400, 0.8]]) H_.push({ x, y: x < 3000 ? 460 : 440, ph, on: false, update(dt) { const k = (T * 0.9 + this.ph) % 2.4; this.on = k < 0.9; if (this.on && Math.abs(P.x - this.x) < 30 && P.y > this.y - 140) hurt(this.x, 1.0); }, draw(c) { if (this.on) { c.fillStyle = 'rgba(255,255,255,.7)'; rr(c, this.x - 18, this.y - 140, 36, 140, 14); c.fill(); } } });
    return H_;
  },
  onEnter() {
    voltSuitUp(); VOLT.chase.t = 0; VOLT.chase.hang = false; VOLT.chase.done = false; lastEntry = { x: 120, y: 460 };
    setTimeout(() => { if (scene.id !== 'volt_chase') return; if (!VOLT.chase.trial && !F('volt_chase_intro')) { setF('volt_chase_intro'); say([['Headmaster Gallant', 'Catch me if you can, rookie! Oh, and watch out behind you. My friends brought the weather!', { mood: 'smug' }], [null, 'Behind you, a storm cloud full of crackling lightning boils over the rooftops. RUN!']], () => voltChaseStart()); } else voltChaseStart(); }, 400);
  },
  update(dt) {
    const C = VOLT.chase; if (!STORY.chase && !C.hang) return;
    C.t += dt;
    const dr = this.actors[0], gl = this.actors[1];
    dr.x += (Math.min(4480, Math.max(P.x + 560, dr.x)) - dr.x) * Math.min(1, dt * 2); if (C.hang) dr.x = 4480; dr.y = 230 + Math.sin(T * 3) * 10; gl.x = dr.x; gl.y = dr.y - (typeof r3Active === 'function' && r3Active() ? 65 : 30);   // he rides on the drone's back. (Hung 70 under its middle, his head was inside the hull and the tow cable ran through him.)
    for (const x of VOLT_CPS) if (P.onGround && P.x > x + 20 && P.x < x + 300 && lastEntry.x < x + 20) lastEntry = { x: x + 60, y: P.y };
    if (P.y > 560 && !fade.dir && !C.hang && STORY.chase) voltChaseFail();
    if (!C.hang && P.x > 4250 && STORY.chase && !cutActive()) voltChaseLeap();
    if (C.hang) { P.x = 4480; P.y = dr.y + 128; P.vx = 0; P.vy = 0; }   // hanging on the tow cable just under the hull, bobbing with it
    if (STORY.chase && Math.random() < dt * 1.4) { const bx = STORY.chase.x + 80 + Math.random() * 160; VOLT.bolt = { x: bx, t: 0.18 }; sfx('zap'); }
    if (VOLT.bolt) { VOLT.bolt.t -= dt; if (VOLT.bolt.t <= 0) VOLT.bolt = null; }
  },
  fx(c) { if (VOLT.chase.trial && STORY.chase) { c.save(); c.setTransform(scaleK, 0, 0, scaleK, 0, 0); c.font = '800 26px Sniglet, Nunito'; c.textAlign = 'center'; c.lineWidth = 6; c.strokeStyle = INK; const s = VOLT.chase.t.toFixed(1) + 's'; c.strokeText(s, W / 2, 86); c.fillStyle = '#ffd23a'; c.fillText(s, W / 2, 86); c.restore(); } },
});
function voltChaseStart() {
  lastEntry = { x: Math.max(120, P.x), y: P.y };
  startChase({ speed: 230, accel: 5, max: 286, gap: 560, reach: 60, end: 99999, onCaught: () => { voltChaseFail(); return true; } });
}
function voltChaseFail() {
  if (!STORY.chase) return;
  flash('#bfc8ff', 0.6); sfx('zap');
  STORY.chase.x = lastEntry.x - 520; STORY.chase.t = 0;
  startFade(() => { P.x = lastEntry.x; P.y = lastEntry.y; P.vx = 0; P.vy = 0; P.hurtT = 0; snapCamera(); });
  toast('ZAP! The storm caught you. Back a few rooftops… keep running!');
}
function voltChaseLeap() {
  const C = VOLT.chase; stopChase();
  if (C.trial) {
    const t = C.t, best = getF('volt_trial_best', 0); if (!best || t < best) setF('volt_trial_best', +t.toFixed(1));
    if (t < 25) badge('volt_sprint');
    C.hang = true;
    say([[null, `TIME: ${t.toFixed(1)} seconds! ${t < 25 ? 'Faster than a drone!' : 'Under 25 seconds earns a badge. Try again!'} (Best: ${getF('volt_trial_best', 0)}s)`]], () => { C.hang = false; C.trial = false; goScene('volt_gym', { x: 400, y: 460 }); });
    return;
  }
  cutscene([
    { do: () => { P.vy = -1180; P.vx = 520; P.onGround = false; sfx('jump'); slowTime(1.2, 0.3); } }, { wait: 0.42 },
    { do: () => { C.hang = true; sfx('boing'); } }, { photo: 'The leap of faith!' }, { wait: 0.5 },
    { say: [[null, 'With one last Super Bound you fly off the edge of the roof… and grab the drone’s dangling tow-cable!'], ['Headmaster Gallant', 'WHAT?! Get off my drone, you persistent little… HERO!', { mood: 'angry' }]] },
    { do: () => { setF('volt_chased'); C.hang = false; } },
    { scene: 'volt_plant', spawn: { x: 420, y: 460 } },
  ]);
}
function voltStartTrial() { VOLT.chase.trial = true; goScene('volt_chase', { x: 120, y: 460 }); }

// ============================================================
// 12. THE VOLTWORKS — the power plant yard
// ============================================================
voltScene('volt_plant', {
  name: 'The Voltworks', w: 1800, ground: 'metal', floorZ: [-480, 150], title: true,
  grounds: [[0, 1800, 460]],
  pickups: [{ key: 'volt_c_v1', coin: 5, x: 900, y: 400 }],
  actors: [
    voltDoor('Voltworks Tram', 120, 'volt_tramyard', { x: 320, y: 460 }, { hint: 'Ride the tram back to the city' }),
    { name: 'Fizz', x: 560, y: 460, look: VOLT_LOOK.fizz, voice: 1.4, cond: () => F('volt_chased') && !F('volt_boss_won'), talk: () => F('volt_plant_arrived') && !F('volt_bossin') ? openPuzzle(voltTramPuzzle()) : say([['Fizz', has('volt_gloves') ? 'Kilowatt gave you rubber gloves? Rubber is an insulator. Electricity can’t get through it to you. Fizz-tastic!' : 'Talk to Director Kilowatt! She knows the Core better than anyone.']]) },
    { name: 'Director Kilowatt', x: 780, y: 460, look: VOLT_LOOK.kilo, voice: 0.8, cond: () => F('volt_chased'), talk: () => voltKiloPlant() },
    voltDoor('Core Door', 1150, 'volt_core', { x: 150, y: 460 }, { w: 110, h: 170, hint: 'Into the Voltstone Core', extra: { lock: () => !has('volt_gloves') && !F('volt_boss_won') ? 'Director Kilowatt blocks the door: “Not without insulation, hero! Talk to me first.”' : null } }),
    voltDoor('Tether Lift', 1620, 'volt_bottle', { x: 140, y: 460 }, { w: 100, h: 170, hint: 'Ride the Tether Lift up to the Bottle', extra: { lock: () => F('volt_done') ? null : F('volt_boss_won') ? 'The lift is still powering up. Finish celebrating first!' : 'TETHER LIFT — OUT OF ORDER. (No power while the Voltstone is overloading.)' } }),
  ],
  key3d() { return F('volt_boss_won') ? 'calm' : 'storm'; },
  update(dt) { if (F('volt_chased') && !F('volt_plant_arrived') && !cutActive() && !dlg && !fade.dir) { VOLT.plantT = (VOLT.plantT ?? 0.5) - dt; if (VOLT.plantT <= 0) voltPlantArrive(); } },
  onEnter() { voltCivvies(); VOLT.plantT = 0.5; },
});
function voltPlantArrive() {
  if (F('volt_plant_arrived') || cutActive() || scene.id !== 'volt_plant') return; setF('volt_plant_arrived');
  let radio = false;
  cutscene([
    { do: () => { shake(10, 0.4); sfx('thud'); } },
    { say: [[null, 'The drone swings low over the Voltworks and you let go, tumbling onto the yard. The drone dives through a vent into the plant’s Core.'], ['Director Kilowatt', 'YOU! The rookie! What in the name of Ohm is going on?!', { mood: 'angry' }]] },
    { walk: 'Director Kilowatt', to: 665 },   // (Fizz stands at 560: walking to 560 put the Director inside her)
    { say: [['me', 'Gallant staged the whole jailbreak for a perfect score! And now he’s in your Core!'], ['Director Kilowatt', 'Gallant?! That chin-flapping peppermint machine? He’s hooking a battle-suit into the Voltstone! Look at those gauges!', { mood: 'wow' }], ['Director Kilowatt', 'If he overloads it, the whole city goes dark, the Bottle’s force field fails, and that big glass jar drops into the bay. With the villains inside!']] },
    { say: [['Fizz', 'I took the tram! I’m here! What did I miss?!', { mood: 'wow' }], ['Director Kilowatt', 'Listen, hero. The Core is full of wires and lightning. You’ll need these.'], () => give('volt_gloves'), ['Director Kilowatt', 'Rubber gloves. Rubber is an insulator, so electricity can’t get through it to you. Copper and steel are conductors: they’ll carry the zap. Remember that in there.'], ['Director Kilowatt', 'Safety first, sparks last. Now go and stop him.']] },
    { say: [['Warden Brick', '*on the radio* His suit’s magnet just tore the last school tram off its tracks! Coach and the whole first grade are dangling over the bay. Four volunteers here. You know them.'],
      ['Lady Static', 'I can run the winch on the juice from his suit. How about you let us out of these jars?'],
      ['Fizz', 'Trust them? Yesterday they wrecked the city.'], ['me', 'And today they’ve got exactly the powers we need.'],
      ['Fizz', 'You can call the rescue on my radio. Or I’ll handle the tram while you face Gallant inside the Core.'],
      { choices: [['Hand me the radio.', [() => { radio = true; }]], ['I’ll take on the suit.', [['Fizz', 'Go get him! If you change your mind, talk to me before you go in.']]]] }] },
  ], () => { if (radio) openPuzzle(voltTramPuzzle()); });
}
function voltKiloPlant() {
  if (F('volt_done')) return say([['Director Kilowatt', 'The Voltstone’s purring like a kitten. A kitten made of lightning. The Tether Lift takes you up to the Bottle if you want to visit our “guests”.', { mood: 'happy' }]]);
  if (F('volt_boss_won')) return say([['Director Kilowatt', 'You did it. Safety first, sparks last… and heroes in between.', { mood: 'happy' }]]);
  if (!has('volt_gloves')) { give('volt_gloves'); return say([['Director Kilowatt', 'Take these rubber gloves. Insulators! Then get in there.']]); }
  say([['Director Kilowatt', 'Inside the Core: if something needs to CONDUCT, use copper or steel. If it needs to block electricity, use rubber. And lightning always takes the easiest path to the ground.'], ['Director Kilowatt', 'Give it a better path than through the Voltstone, and you win.']]);
}

// ============================================================
// 13. THE VOLTSTONE CORE — the Gallant-Tron (three phases)
// ============================================================
voltScene('volt_core', {
  name: 'The Voltstone Core', w: 1400, ground: 'metal', floorZ: [-300, 300],
  grounds: [[0, 1400, 460]],
  plats: [
    { x: 130, y: 230, w: 150, s: 'metal' },          // breaker A ledge (left, high)
    { x: 820, y: 340, w: 110, s: 'metal' },          // step up to the middle
    { x: 640, y: 120, w: 140, s: 'metal' },          // breaker B + the lightning rod (high middle)
    { x: 1180, y: 230, w: 150, s: 'metal' },         // breaker C ledge (right, high)
  ],
  crates: [{ id: 'volt_cu', x: 660, y: 460, w: 64, h: 64, label: 'Cu', col: '#d9822a', limit: [380, 760] }, { id: 'volt_rb', x: 400, y: 460, w: 64, h: 64, label: 'RUBBER', col: '#2a2a2a', limit: [360, 760] }],
  actors: [
    voltDoor('Core Exit', 60, 'volt_plant', { x: 1150, y: 460 }, { w: 80, extra: { lock: () => F('volt_bossin') && !F('volt_boss_won') ? 'Fizz: “We can’t leave now! The Voltstone is overloading!”' : null } }),
    { name: 'Fizz', x: 1330, y: 460, look: VOLT_LOOK.fizz, voice: 1.4, cond: () => F('volt_bossin') && !F('volt_boss_won'), talk: () => voltBossTip() },
    { name: 'Big Switch', x: 290, y: 460, w: 60, h: 110, hint: 'Pull the big switch', cond: () => getF('volt_boss_p', 0) === 0 && F('volt_bossin'), talk: () => voltBigSwitch(), draw: voltProp2D('#e8524a', 30, 90) },
    { name: 'Socket Gap', x: 470, y: 460, w: 70, h: 40, passive: true, cond: () => getF('volt_boss_p', 0) === 0, draw: () => { } },
    ...['A', 'B', 'C'].map((k, i) => ({ name: 'Breaker ' + k, x: [205, 690, 1255][i], y: [230, 120, 230][i], w: 60, h: 80, hint: 'Pull breaker ' + k, cond: () => getF('volt_boss_p', 0) === 1, talk: () => voltBreaker(k), draw: voltProp2D('#ffd23a', 40, 60) })),
    { name: 'Wiring Diagram', x: 1000, y: 460, w: 120, h: 120, read: { title: 'WHO’S WIRED TO WHAT? (Core circuit chart)', style: 'paper', text: 'Each breaker cuts ONE loop:\n*Breaker A* — Voltstone → A → the Core’s ceiling LIGHTS → back.\n*Breaker B* — Voltstone → B → the staff SNACK MACHINE → back.\n*Breaker C* — Voltstone → C → the new “Gallant-Tron” suit socket → back.\n(Someone scribbled the suit loop on in a hurry. In peppermint-scented ink.)' }, draw: voltProp2D('#fff6e0', 100, 90) },
    { name: 'Cable Spool', x: 240, y: 460, w: 70, h: 70, hint: 'A big spool of copper cable', cond: () => getF('volt_boss_p', 0) === 2, talk: () => voltSpool(), draw: voltProp2D('#d9822a', 50, 50) },
    { name: 'Lightning Rod', x: 740, y: 120, w: 60, h: 120, hint: 'The lightning rod', cond: () => getF('volt_boss_p', 0) === 2 || F('volt_boss_won'), talk: () => say([[null, getF('volt_boss_p', 0) === 2 ? 'A tall copper lightning rod pokes up through the open roof. Nothing connects it to the ground… yet.' : 'The lightning rod, safely wired to the ground.']]), use(id) { if (id !== 'volt_cable' || getF('volt_boss_p', 0) !== 2) return false; take('volt_cable'); voltBossFinale(); return true; }, draw: voltProp2D('#d9822a', 12, 110) },
    { name: 'Gallant-Tron', x: 1080, y: 300, w: 220, h: 240, passive: true, cond: () => F('volt_bossin') && !F('volt_boss_won'), draw: (c) => { rr(c, -90, -220, 180, 200, 30); fs(c, '#2f5ac8'); } },
    { name: 'Headmaster Gallant', x: 1080, y: 190, look: VOLT_LOOK.gallant, voice: 0.9, passive: true, cond: () => (F('volt_bossin') && !F('volt_boss_won')) || (F('volt_ceremony') && !F('volt_done')), barkY: -20 },
    { name: 'Warden Brick', x: 900, y: 460, look: VOLT_LOOK.warden, passive: true, cond: () => F('volt_ceremony') && !F('volt_done') },
    { name: 'Director Kilowatt', x: 480, y: 460, look: VOLT_LOOK.kilo, passive: true, cond: () => F('volt_ceremony') && !F('volt_done') },   // (at 420 she stood inside the rubber block, which starts at 400)
    { name: 'Corrected standings', x: 820, y: 460, w: 70, h: 105, cond: () => F('volt_done'), read: () => SAGA.volt_file1,
      model3d(K) { K.sign({ x: 0, y: -73, z: -63, w: 108, h: 87, text: 'EXTRA!', col: '#fff2cf', ink: '#b9394a', size: 21 }); } },
  ],
  hazards() { if (!F('volt_bossin') || F('volt_boss_won')) return []; VOLT.sp = voltShots(6, { r: 15, col: '#ffe14a', glow: 1.4, floor: 466, power: 0.9, burst: ['#ffe14a', '#fff'] }); return VOLT.sp.list; },
  key3d() { return (F('volt_boss_won') ? 'won' : 'fight') + getF('volt_boss_p', 0) + (F('volt_ceremony') ? 'siph' : ''); },
  onEnter() {
    VOLT.boss.dark = 0;
    if (F('volt_boss_won')) { voltCivvies(); bossBar(null); if (F('volt_ceremony') && !F('volt_done')) setTimeout(() => scene.id === 'volt_core' && voltCorrection(), 700); return; }
    voltSuitUp(); const B = VOLT.boss; B.t = 0; B.fire = 2.5; B.pullT = 4; B.pull = 0; B.strikes = []; B.wasHurt = false; B.dark = 0;
    if (!F('volt_bossin')) setTimeout(() => { if (scene.id === 'volt_core') voltBossIntro(); }, 500);
    else { bossBar({ name: 'The Gallant-Tron', max: 3, hp: 3 - getF('volt_boss_p', 0), col: '#ffd23a' }); setMusic('volt_boss'); }
  },
  onExit() { bossBar(null); },
  update(dt) {
    if (!F('volt_bossin') || F('volt_boss_won') || cutActive()) return;
    const B = VOLT.boss, ph = getF('volt_boss_p', 0); B.t += dt;
    if (P.hurtT > 1.1 && !B.wasHurt) { B.wasHurt = true; B.hits++; } if (P.hurtT <= 0) B.wasHurt = false;
    const gx = 1080 + Math.sin(B.t * 0.7) * 90, gy = 300 + Math.sin(B.t * 1.3) * 26;
    const ga = this.actors.find((a) => a.name === 'Gallant-Tron'), gh = this.actors.find((a) => a.name === 'Headmaster Gallant');
    if (ga) { ga.x = gx; ga.y = gy; } if (gh) { gh.x = gx; gh.y = gy - 110; }
    B.fire -= dt;
    if (ph < 2 && B.fire <= 0 && VOLT.sp) { B.fire = ph === 0 ? 2.3 : 2.7; const [vx, vy] = voltAim(gx - 60, gy - 120, 250); VOLT.sp.fire(gx - 60, gy - 120, vx, vy, 0); sfx('zap'); if (Math.random() < 0.4) voltBark('Headmaster Gallant', rnd(['Chins up!', 'Zap-a-dee-doo!', 'Peppermint-powered PUNCH!', 'Detention! FOREVER!', 'Hold still, rookie!'])); }
    if (ph === 1) { B.pullT -= dt; if (B.pullT <= 0) { B.pullT = 4.2; B.pull = 1.3; sfx('steam'); voltBark('Headmaster Gallant', 'MAGNETS: ON!'); } if (B.pull > 0) { B.pull -= dt; if (Math.abs(P.x - gx) > 120) P.x += Math.sign(gx - P.x) * 130 * dt; } }
    if (ph === 2) {
      if (B.fire <= 0) { B.fire = 1.6; B.strikes.push({ x: clamp(P.x + (Math.random() - 0.5) * 220, 60, 1340), t: 0.95 }); sfx('steam'); }
      for (const s of B.strikes) { s.t -= dt; if (s.t <= 0 && !s.hit) { s.hit = true; s.bolt = 0.22; sfx('zap'); shake(6, 0.2); if (Math.abs(P.x - s.x) < 46) hurt(s.x, 1); burst(s.x, 456, ['#ffe14a', '#fff', '#9fd8ff'], 14); } if (s.bolt != null) s.bolt -= dt; }
      B.strikes = B.strikes.filter((s) => !(s.hit && s.bolt < 0));
    }
    if (B.dark > 0) B.dark -= dt;
  },
  fx(c) { if (VOLT.boss.dark > 0) { c.save(); c.setTransform(scaleK, 0, 0, scaleK, 0, 0); c.fillStyle = `rgba(5,5,20,${Math.min(0.75, VOLT.boss.dark)})`; c.fillRect(0, 0, W, H); c.restore(); } },
  over2dX(c) { for (const s of VOLT.boss.strikes || []) { if (!s.hit) { c.fillStyle = `rgba(255,225,74,${0.25 + 0.25 * Math.sin(T * 30)})`; ell(c, s.x, 460, 46, 10); c.fill(); } } },
});
// Four talents, one night’s reprieve. The winch needs a line. Either the raft
// or the winch can be ready first, but both have to be ready for the wave.
function voltTramPuzzle() {
  const crew = [
    ['sogg', 'Soggbottom', 'Lift a wave', 'One wave, coming UP! Mind the spray!'],
    ['stat', 'Lady Static', 'Run the winch', 'Drawing power from Gallant’s suit. Lowering the tram!'],
    ['baron', 'Pigeon Baron', 'Fly a line', 'Threaded the winch! My darlings demand a raise. In crumbs.'],
    ['gloop', 'Gloopzilla', 'Patch a raft', 'GLOOP FIX HOLE! GLOOP IS GLUE!'],
  ];
  return {
    title: 'The last tram • Rescue radio', w: 720, h: 448, solveDelay: 1900,
    hint: 'Call each deputy once. Secure the tram from above. Raise the raft on a wave for a soft landing. Tap Undo to rethink a call.',
    init: () => ({ order: [], msg: 'The winch has no line. The raft has a hole. Who goes first?', now: 0 }),
    draw(c, st, t) {
      st.now = t;
      const hasCrew = id => st.order.includes(id), tide = hasCrew('sogg') ? Math.min(1, (t - st.start) * 1.5) : 0;
      const y = hasCrew('stat') ? 120 : 65, seaY = 218 - tide * 24;
      const text = (s, x, cy, size, w, color = '#fff9e7') => {
        c.fillStyle = color; c.font = '800 ' + size + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, cy, w);
      };
      c.fillStyle = vgrad(c, 0, 225, ['#433c84', '#da7d89', '#ffdc88']); c.fillRect(0, 0, 720, 448);
      circ(c, 520, 98, 50); fs(c, '#ffd786', 0);
      for (let i = 0; i < 19; i++) {
        const h = 36 + hash(i) * 105, x = i * 40;
        c.fillStyle = i % 2 ? '#4a4275' : '#625081'; c.fillRect(x, 224 - h, 39, h);
        c.fillStyle = '#ffc882'; for (let k = 0; k < h - 14; k += 15) if (hash(i + k) < 0.43) c.fillRect(x + 6, 230 - h + k, 23, 7);
      }
      // Crane, slack hook, tram, raft. The picture changes after each rescue call.
      rr(c, 70, 12, 30, 222, 6); fs(c, '#5e5e8d', 3);
      rr(c, 42, 18, 334, 19, 6); fs(c, '#fac459', 3);
      rr(c, 136, 6, 100, 49, 8); fs(c, '#221d40', 3);
      text(hasCrew('stat') ? 'WINCH ON' : 'WINCH OFF', 186, 31, 15, 94, hasCrew('stat') ? '#9cffc9' : '#fff1a4');
      circ(c, 360, 28, 17); fs(c, '#4c4d73', 3);
      c.strokeStyle = '#201f45'; c.lineWidth = 6; c.beginPath(); c.moveTo(360, 28);
      if (hasCrew('baron')) { c.lineTo(360, y + 8); c.lineTo(360, y); }
      else c.lineTo(360, 48); c.stroke();
      if (!hasCrew('baron')) {
        c.strokeStyle = '#ffdda3'; c.lineWidth = 3; c.beginPath(); c.moveTo(358, 48); c.lineTo(354, 56); c.moveTo(362, 48); c.lineTo(366, 56); c.stroke();
      } else {
        for (let i = 0; i < 3; i++) {
          const x = 396 + i * 55, b = 37 + (i % 2) * 14, flap = Math.sin(t * 7 + i) * 8;
          c.beginPath(); c.moveTo(x - 17, b - flap); c.quadraticCurveTo(x - 4, b - 9, x, b); c.quadraticCurveTo(x + 5, b - 8, x + 17, b - flap);
          c.strokeStyle = '#fff9da'; c.lineWidth = 4; c.stroke();
        }
      }
      c.save(); c.translate(360, y); c.rotate(hasCrew('stat') ? 0 : 0.045 * Math.sin(t * 2));
      rr(c, -75, 0, 150, 68, 10); fs(c, '#cc433c', 3);
      for (let i = -1; i <= 1; i++) {
        c.save(); rr(c, i * 45 - 20, 7, 40, 39, 5); fs(c, '#ebf8ff', 2); c.clip();
        panelPerson(c, VOLT_LOOK[i === 0 ? 'coach' : i === 1 ? 'kid' : 'kid2'], i * 45, 50, 0.45, { mood: tide ? 'happy' : 'wow' }); c.restore();
      }
      text('LAST TRAM', 0, 57, 14, 140);
      c.restore();
      c.fillStyle = '#15648c'; c.fillRect(0, seaY, 720, 249 - seaY);
      for (let i = 0; i < 20; i++) { c.fillStyle = '#8de8ed'; c.fillRect(i * 37, seaY + 2 + Math.sin(t * 3 + i) * 3, 32, 4); }
      const raftY = 214 - tide * 25;
      rr(c, 236, raftY, 248, 21, 10); fs(c, '#f0a548', 3);
      if (hasCrew('gloop')) { ell(c, 360, raftY, 91, 8); fs(c, '#84e579', 2); }
      else {
        c.fillStyle = '#15648c'; c.fillRect(336, raftY - 2, 48, 28);
        text('HOLE', 360, raftY + 10, 14, 44);
      }
      rr(c, 552, 12, 153, 42, 12); fs(c, '#272247', 2);
      text('RADIO  ' + st.order.length + ' / 4', 628, 33, 17, 147);
      c.fillStyle = '#242042'; c.fillRect(0, 248, 720, 200);
      text(st.msg, 299, 276, 17, 568);
      pzButton(c, 598, 254, 110, 46, 'Undo', false);
      crew.forEach(([id, name, ability], i) => {
        const x = 12 + 176 * i, used = hasCrew(id);
        rr(c, x, 310, 166, 126, 12); fs(c, used ? '#8ce0bd' : '#fff3d4', 3);
        if (id === 'gloop') {
          ell(c, x + 83, 353, 39, 24 + Math.sin(t * 3) * 2); fs(c, '#7bdb61', 3);
          for (const dx of [-11, 11]) { circ(c, x + 83 + dx, 349, 7); fs(c, '#fff', 1); circ(c, x + 85 + dx, 349, 3); fs(c, INK, 0); }
          ell(c, x + 83, 361, 6, 3); fs(c, INK, 0);
        } else {
          c.save(); c.beginPath(); c.rect(x, 312, 166, 68); c.clip(); panelPerson(c, VOLT_LOOK[id], x + 83, 392, 0.72, { mood: used ? 'happy' : 'smug' }); c.restore();
        }
        if (used) { circ(c, x + 19, 330, 14); fs(c, '#264354', 1); text(st.order.indexOf(id) + 1, x + 19, 330, 16, 24); }
        text(name, x + 83, 396, 18, 158, INK); text(ability, x + 83, 418, 16, 158, '#69405d');
      });
    },
    click(x, y, st) {
      if (inRect(x, y, 598, 254, 110, 46)) { st.order.pop(); st.msg = 'Standing by. Who do you need?'; sfx('click'); return; }
      const pick = crew.find((_, i) => inRect(x, y, 12 + 176 * i, 310, 166, 126));
      if (!pick) return;
      const [id, name, , reply] = pick;
      if (st.order.includes(id)) { st.msg = name + ' is on duty. Call a different deputy.'; return; }
      const need = id === 'stat' && !st.order.includes('baron') ? 'Spinning the winch won’t help. It needs a line to the tram.'
        : id === 'sogg' && !st.order.includes('gloop') ? 'The raft will sink. Something sticky could seal that hole.'
        : id === 'sogg' && !st.order.includes('stat') ? 'The tram’s too high. Lower it on the winch first.' : '';
      if (need) { st.missed = true; st.msg = need; sfx('wrong'); return; }
      st.order.push(id); st.start = st.now; st.msg = reply; sfx(id === 'sogg' ? 'splash' : id === 'stat' ? 'zap' : 'lever');
    },
    check: st => st.order.length === crew.length,
    onSolve(st) {
      setF('volt_first_responder', st.order[0]); setF('volt_boss_won'); badge('volt_grounded'); if (!st.missed) badge('volt_untouchable');
      cutscene([
        { say: [[null, 'The tram settles on the patch of green slime. The smallest passenger bounces once. “Again!”'], ['Headmaster Gallant', '*on the radio* You saved my class? I put you four in jars.'], ['The Pigeon Baron', 'You did. Your pupils write to us. They send crumbs.']] },
        { say: [['Director Kilowatt', 'The winch drained his suit! Gallant’s stuck in the dark. The Bottle’s sinking. Pull the emergency restart lever!'], ['me', 'On three. ONE…'], ['Fizz', 'THREE!'], { choices: [['Pull the restart lever', []]] }] },
        { sfx: 'lever', flash: '#ffe689', shake: [14, 0.5] }, { wait: 0.6 },
        { say: [[null, 'All the streetlights blink on together. The Bottle rights itself. Four muddy deputies line up to return their badges.'], ['Warden Brick', 'Keep them. Your shift starts Monday. Supervised. And bring your own lunch.'], ['Fizz', 'I always wanted to be like Gallant. Turns out I want to be like us.']] },
        { scene: 'volt_plaza', spawn: { x: 1065, y: 460 } },
      ], () => voltCeremony());
    },
  };
}

function voltBossIntro() {
  if (F('volt_bossin') || cutActive() || scene.id !== 'volt_core') return;
  cutscene([
    { say: [['Fizz', '*on the radio* The four deputies got the tram down safely! You take care of the suit.'], [null, 'The Core hums. In the middle, the Voltstone blazes like a trapped sun. In front of it hovers a giant blue battle-suit with a very familiar chin painted on the front.'], ['Headmaster Gallant', 'Behold! The GALLANT-TRON! Plugged straight into the Voltstone!', { mood: 'smug' }], ['Headmaster Gallant', 'One perfect shot of me holding up the Bottle. Who’d ever remember a little rookie after that?'],
      ['me', 'There’s a whole school in that tram. You nearly dropped it!'],
      ['Headmaster Gallant', 'If I can still lift a city, I can still be its hero. Stay out of the picture!']] },
    { do: () => { setF('volt_bossin'); setF('volt_boss_p', 0); VOLT.boss.hits = 0; bossBar({ name: 'The Gallant-Tron', max: 3, hp: 3, col: '#ffd23a' }); setMusic('volt_boss'); SCENES.volt_core.hazards && (hazards = SCENES.volt_core.hazards()); } },
    { say: [['Fizz', `${voltHN()}! His shield is too strong! But look: the old Tesla coil by the door is aimed right at him. Its circuit has a GAP in the floor!`, { mood: 'wow' }], ['Fizz', 'Fill the gap with something that CONDUCTS, then pull the Big Switch! The blocks there are copper and rubber!'], ['Fizz', 'And dodge his zaps! Coach has a special badge for any hero who wins without a single one. Ask me if you want to start over!']] },
  ]);
}
function voltBossTip() {
  const p = getF('volt_boss_p', 0);
  const again = ['Start the whole fight again', [() => voltBossRestart(), ['Fizz', 'Fizz-Grabber 3000, ACTIVATE! …There. Everything’s back where it started. Round one!']]];   // a second go at the no-zap badge
  if (p === 0) return say([['Fizz', 'Push a block into the glowing gap in the floor. Copper CONDUCTS. Rubber is an INSULATOR. Then pull the Big Switch!'], { choices: [['Got it!', []], ['The blocks are stuck! Reset them', [() => voltResetBlocks(), ['Fizz', 'Fizz-Grabber 3000, ACTIVATE! …There. Blocks back where they started.']]], ...(VOLT.boss.hits ? [again] : [])] }]);
  say([['Fizz', p === 1 ? 'He’s powering the suit through one of the three breakers up high. Read the Wiring Diagram and cut HIS loop! (Double jump to reach them!)' : 'Lightning wants the easiest path to the ground! Grab the copper cable from the spool, with your rubber gloves, and hook it to the lightning rod up top!'], ...(VOLT.boss.hits ? [{ choices: [['Got it!', []], again] }] : [])]);
}
// back to the start of the fight, with a clean sheet for the no-zap badge
function voltBossRestart() {
  const B = VOLT.boss; setF('volt_boss_p', 0); if (has('volt_cable')) take('volt_cable');
  B.hits = 0; B.t = 0; B.fire = 2.5; B.pullT = 4; B.pull = 0; B.strikes = []; B.wasHurt = false; B.dark = 0;
  voltResetBlocks(); bossBar({ name: 'The Gallant-Tron', max: 3, hp: 3, col: '#ffd23a' }); P.x = 220; P.y = 460; P.vx = 0; P.hurtT = 0;
}
function voltResetBlocks() { for (const cr of crates) { const d = scene.crates.find((q) => q.id === cr.id); cr.x = d.x; cr.y = d.y - 40; cr.vy = 0; } if (P.x > 300 && P.x < 760) { P.x = 220; P.vx = 0; } sfx('whoosh'); }
function voltBigSwitch() {
  const cu = crates.find((c) => c.id === 'volt_cu'), rb = crates.find((c) => c.id === 'volt_rb'), inGap = (c) => c && Math.abs(c.x - 470) < 26;
  if (inGap(cu)) {
    cutscene([{ say: [[null, 'You heave the Big Switch down. CLUNK. Electricity races from the battery bank, through the copper block, and into the Tesla coil…']] }, { do: () => { VOLT.boss.coil = 0.6; sfx('zap'); } }, { wait: 0.3 }, { do: () => { bossHit(1); flash('#9fd8ff', 0.9); } }, { wait: 0.6 },
      { say: [['Headmaster Gallant', 'GAAAH! My shield! You completed the CIRCUIT?!', { mood: 'angry' }], ['Headmaster Gallant', 'Fine! Then let’s try MAGNETS. Switching to backup power!'], ['Fizz', 'He’s re-routed the suit through one of the three breakers up high! Check the Wiring Diagram by the wall!']] },
      { do: () => { setF('volt_boss_p', 1); VOLT.boss.pullT = 3; } }]);
  } else if (inGap(rb)) {
    sfx('wrong'); say([[null, 'CLUNK. The switch goes down… and nothing happens. The rubber block sits in the gap like a big black marshmallow.'], ['Fizz', 'Rubber is an INSULATOR! It blocks electricity. We need the COPPER block in that gap!']]);
  } else { sfx('wrong'); say([[null, 'CLUNK. Nothing. There’s still a gap in the circuit, right where the glowing floor socket is.'], ['Fizz', 'Push a block into the socket first! One that conducts!']]); }
}
function voltBreaker(k) {
  if (k === 'C') {
    cutscene([{ do: () => { sfx('lever'); } }, { say: [[null, 'You yank breaker C. The suit’s loop is cut! The Gallant-Tron’s lights stutter and die.']] }, { do: () => { bossHit(1); sfx('crack'); } }, { wait: 0.6 },
      { say: [['Headmaster Gallant', 'No power?! NO MATTER! The storm is right above us! I’ll power this suit with LIGHTNING!', { mood: 'angry' }], [null, 'With a grinding screech, the roof of the Core slides open. Storm clouds boil overhead.'], ['Fizz', 'The lightning will hit the Voltstone and overload it! Give the lightning an easier path to the ground! The copper cable spool by the door!']] },
      { do: () => { setF('volt_boss_p', 2); VOLT.boss.fire = 2; VOLT.boss.strikes = []; } }]);
  } else if (k === 'A') { VOLT.boss.dark = 2.5; sfx('lever'); say([[null, 'CLUNK. The ceiling lights go out! Whoops. That was the LIGHTS loop.'], ['Headmaster Gallant', 'Ha! Lights out, rookie!', { mood: 'smug' }]], () => { VOLT.boss.dark = 0.8; }); }
  else { sfx('lever'); say([[null, 'CLUNK. Somewhere, a vending machine sadly winds down. That was the SNACK MACHINE loop.'], ['Fizz', 'Not the snack machine! …Check the diagram!', { mood: 'sad' }]]); }
}
function voltSpool() {
  if (has('volt_cable')) return say([[null, 'You’ve already got the cable end. Now hook it onto the lightning rod up top!']]);
  if (!has('volt_gloves')) return say([['Fizz', 'DON’T touch that bare-handed! Not during a lightning storm!']]);
  say([[null, 'You pull on Kilowatt’s rubber gloves and grab the fat copper cable. The other end is clamped to an earth stake in the floor.'], ['me', 'Rubber gloves: insulator, keeps me safe. Copper cable: conductor, carries the lightning. Up to the rod!'], () => give('volt_cable')]);
}
function voltBossFinale() {
  const B = VOLT.boss;
  cutscene([
    { say: [[null, 'You clip the copper cable onto the lightning rod. Now there’s a fat, easy path from the sky straight down into the ground.'], ['Headmaster Gallant', 'One more bolt and the Voltstone is MINE! Come on, lightning, come to papa!', { mood: 'smug' }]] },
    { do: () => { B.final = 1; sfx('zap'); sfx('crack'); } }, { flash: '#ffffff' }, { shake: [22, 1.2] }, { wait: 0.5 },
    { do: () => { bossHit(1); } }, { wait: 0.5 },
    { say: [[null, 'KRAKA-THOOOM! The lightning ignores the Gallant-Tron completely. It dives down the rod, rushes along the copper cable, and vanishes harmlessly into the ground.'], ['Headmaster Gallant', 'No… NO! The suit’s starving! Emergency power! EMERGENCY MAGNETS!', { mood: 'wow' }]] },
    { do: () => { B.magnet = 0.01; sfx('steam'); } }, { wait: 1.6 },
    { photo: 'A magnetic personality' },
    { say: [[null, 'The suit’s giant magnet switches on at full blast. Every spoon, wrench, paperclip, bin lid and bolt in the Voltworks flies through the air… and sticks to the Gallant-Tron.'], [null, 'CLANG. CLANG-CLANG-CLANG. The suit topples over, buried under a mountain of junk. Only the chin sticks out.'], ['Headmaster Gallant', '…Can somebody get the stapler off my nose?', { mood: 'sad' }]] },
    { do: () => { bossBar(null); B.dark = 99; sfx('steam'); shake(6, 0.6); } },
    { say: [[null, 'Under the junk, the suit sucks one last greedy gulp of power. The Voltstone flickers… and goes out. Every light in Voltage Bay goes out with it.'], ['Fizz', 'The Voltstone’s OUT! The Bottle is sinking! The restart lever, on the pedestal! PULL IT!', { mood: 'wow' }],
      { choices: [['Pull the restart lever', []]] }] },
    { do: () => { B.dark = 0; sfx('lever'); sfx('zap'); } }, { flash: '#fff6c0' }, { shake: [14, 0.9] }, { wait: 0.6 },
    { do: () => { setF('volt_boss_won'); badge('volt_grounded'); if (VOLT.boss.hits === 0) badge('volt_untouchable'); setMusic('volt_win'); } },
    { say: [[null, 'You haul the lever down. The Voltstone roars back to life and a thousand kettles start whistling at once.'], [null, 'Then it settles to a steady, happy glow. Across the bay, the Bottle’s force field snaps back on and seals the crack.'], ['Fizz', 'YOU DID IT! Fizz-tastic! SUPER-fizz-tastic!', { mood: 'happy' }], ['Headmaster Gallant', 'Fizz… I’m sorry. I wanted to matter again. I forgot that teaching YOU was mattering.', { mood: 'sad' }], ['Fizz', '…I know. And you’re still going in a jar.', { mood: 'sad' }]] },
    { scene: 'volt_plaza', spawn: { x: 1065, y: 460 } },   // between the Coach (980) and Fizz (1150); at 1100 you stood in Fizz
  ], () => voltCeremony());
}


// ============================================================
// 14. THE BOTTLE — the floating prison (after the story)
// ============================================================
voltScene('volt_bottle', {
  name: 'The Bottle', w: 1500, ground: 'stone', floorZ: [-300, 300],
  grounds: [[0, 1500, 460]],
  plats: [{ x: 300, y: 310, w: 820, s: 'metal' }, { x: 520, y: 170, w: 380, s: 'metal' }, { x: 160, y: 390, w: 90, s: 'metal' }, { x: 1180, y: 240, w: 90, s: 'metal' }],
  pickups: [{ key: 'secret_volt_bottle', x: 1225, y: 180, secret: true, draw(c) { c.fillStyle = '#ffd23a'; star(c, 0, 0, 16, 7); fs(c, '#ffd23a'); } }],
  actors: [
    voltDoor('Tether Lift', 100, 'volt_plant', { x: 1620, y: 460 }, { w: 100, h: 170, hint: 'Ride the lift back down' }),
    { name: VOLT_N.sogg, x: 440, y: 460, look: VOLT_LOOK.sogg, voice: 0.7, talk: () => say([[VOLT_N.sogg, 'They gave me a cell with a SHOWER. Twice a day! I take back everything I said about this place. Blub.', { mood: 'happy' }]]) },
    { name: VOLT_N.stat, x: 700, y: 460, look: VOLT_LOOK.stat, voice: 1.25, talk: () => say([[VOLT_N.stat, 'The Warden lent me a hairdryer, darling. A NON-static one. I’ve never felt so… grounded.', { mood: 'happy' }]]) },
    { name: 'Headmaster Gallant', x: 960, y: 460, look: VOLT_LOOK.gallant, voice: 0.9, talk: () => say([['Headmaster Gallant', F('volt_first_responder') ? 'My class sent me a card. They drew me rather small and Gloopzilla very, very big. I think they got it right.' : 'I’m teaching the others a class. “Chins Up: Being Good Is Harder, and Better.” Gloopzilla is top of the class.', { mood: 'sad' }], ['Headmaster Gallant', 'I’ve started counting the days I get through without checking my score. Today is day two.']]) },
    { name: VOLT_N.baron, x: 560, y: 310, look: VOLT_LOOK.baron, voice: 1.2, talk: () => say([[VOLT_N.baron, 'The pigeons visit me every day. They bring me shinies. The Warden takes them away. It’s a lovely routine. Coo.']]) },
    { name: VOLT_N.gloop, x: 880, y: 310, w: 120, h: 110, voice: 0.5, talk: () => say([[VOLT_N.gloop, F('volt_first_responder') ? 'GLOOP FIX RAFT. GLOOP GET THANK YOU CARD. GLOOP NOT EAT IT.' : 'GLOOP LIKE SCHOOL! GLOOP GET GOLD STAR!', { mood: 'happy' }]]), draw: (c) => { ell(c, 0, -50, 50, 46); fs(c, '#6aee6a'); } },
    { name: 'Locker Sign', x: 1180, y: 460, w: 60, h: 90, read: { title: 'WARDEN’S LOCKER', style: 'sign', text: 'Combination reminder (for forgetful Wardens):\n“Count the cell doors on each tier, from the TOP tier down.”' }, draw: voltProp2D('#fff6e0', 50, 60) },
    { name: 'Warden’s Locker', x: 1330, y: 460, w: 80, h: 160, hint: 'The old Warden’s locker', talk: () => voltLocker(), draw: voltProp2D('#6a7a9a', 70, 150) },
  ],
  onEnter() { voltCivvies(); },
});
function voltLocker() {
  if (S.saga.includes('volt_file2')) return say([[null, 'The locker is empty now, except for a sock. Not even a matching sock.']]);
  openPuzzle({
    title: 'The Warden’s Locker', w: 520, h: 320, hint: 'Three dials. The sign says: count the cell doors on each tier, top tier first.',
    init: () => ({ d: [0, 0, 0] }),
    draw(c, st) { c.fillStyle = '#4a5a7a'; c.fillRect(0, 0, 520, 320); st.d.forEach((v, i) => { rr(c, 70 + i * 140, 70, 100, 140, 14); fs(c, '#d8dce8'); c.fillStyle = INK; c.font = '800 64px Nunito'; c.textAlign = 'center'; c.fillText(String(v), 120 + i * 140, 165); c.font = '800 14px Nunito'; c.fillText('▲ tap', 120 + i * 140, 235); }); c.fillStyle = '#fff6e0'; c.font = '800 16px Nunito'; c.fillText('TOP · MIDDLE · BOTTOM', 260, 285); },
    click(x, y, st) { for (let i = 0; i < 3; i++) if (inRect(x, y, 70 + i * 140, 70, 100, 170)) { st.d[i] = (st.d[i] + 1) % 10; sfx('tick'); } },
    check: (st) => st.d.join('') === '243',
    onSolve() { sagaFile('volt_file2'); say([[null, 'CLICK. Inside, under a lunchbox, is a folded newspaper clipping with grey ink scrawled across it. It’s a clipping about Gallant’s very first rescue.']]); },
  });
}

// The correction runs the morning after the medal ceremony.
function voltCeremony() {
  if (!F('volt_boss_won') || F('volt_ceremony') || cutActive()) return;
  if (scene.id !== 'volt_plaza') { cutscene([{ scene: 'volt_plaza', spawn: { x: 1065, y: 460 } }], () => voltCeremony()); return; }
  cutscene([
    { do: () => setMusic('volt_win') },
    { say: [[null, 'One day later. Sparkline Plaza has been patched, polished and hung with bunting. The neon signs buzz brighter than ever. The whole city has turned out.'], ['Mayor Wattson', F('volt_first_responder') ? 'I had four WANTED posters printed up yesterday. I’m giving them back to the printer. Make that THANK YOU.' : 'Citizens! Our city was cracked, flooded, magnetized, pigeon-ed and slimed. And ONE rookie fixed it all!', { mood: 'happy' }], ['Mayor Wattson', `By the power of these enormous scissors, I name ${voltHN()} the HONORARY HERO OF VOLTAGE BAY! Snip snip HOORAY!`, { mood: 'wow' }]] },
    { do: () => { confetti(120); sfx('fanfare'); } }, { photo: `Hero of Voltage Bay` },
    { say: [['Coach Thunderclap', 'THAT’S MY ROOKIE! THUNDER-CLAAAP!', { mood: 'happy' }], () => shake(10, 0.4), ['Scoop', 'Smile for the front page!'], [null, 'BEEP-BEEP. Your Hero Comm crackles.'], ['Director Kilowatt', 'Hero… it’s Kilowatt. I’m in the Core with the Warden and our prisoner. You need to see something. Now.']] },
    { do: () => setF('volt_ceremony') },
    { scene: 'volt_core', spawn: { x: 600, y: 460 } },
  ], () => voltCorrection());
}
function voltCorrection() {
  if (!F('volt_ceremony') || F('volt_done') || cutActive()) return;
  if (scene.id !== 'volt_core') { cutscene([{ scene: 'volt_core', spawn: { x: 600, y: 460 } }], () => voltCorrection()); return; }
  cutscene([
    { say: [['Director Kilowatt', 'I went through every roll of film from the league cameras. Look at this one.'],
      [null, 'A small boy in a cape braces both feet against a tram door. A whole class gets out behind him.'],
      ['me', 'Zippy?'],
      ['Director Kilowatt', 'Yes. The scoreboard gave the rescue to the man flying past in the foreground.'],
      ['Headmaster Gallant', 'That was me. I remember waving. I thought the boy was waving back.'],
      ['Warden Brick', 'He was asking you for help.'],
      [null, 'For once the Headmaster has nothing to say.']] },
    { do: () => sagaFile('volt_file1') },
    { say: [['Headmaster Gallant', 'May I write a letter to the paper?'],
      ['me', 'You could start by writing one to Zippy.'],
      ['Director Kilowatt', F('volt_byline') ? 'Tomorrow every school runner gets their name in print. Scoop had to order a bigger front page.' : 'Tomorrow there’s a map in the paper. Every crossing guard, every shelter, every safe route to school.'],
      ...(S.voyages?.volt?.ending === 0 ? [['Director Kilowatt', 'That’s Dot testing the new alarm at the market. Three rings means clear the tracks. Four means oranges are half price.']]
        : S.voyages?.volt?.ending === 1 ? [['Director Kilowatt', 'Dot’s taking applications for the academy. Zippy applied to teach. I’m going to take his class.']] : []),
      ['Warden Brick', 'Back to the Bottle, Headmaster. Take my pen.']] },
  ], () => { setF('volt_done'); awardStamp('volt'); });
}

// ============================================================
// 3D — the comic-book city (see src/ART3D.md)
// ============================================================
const VOLT_C3 = { ink: '#1e1a30', glass: '#bfe6ff', brass: '#d9aa4c', steel: '#a8b4c8', dark: '#2a2f44', cream: '#f4e6c8', brick: '#c8604a', teal: '#3aa8b0', navy: '#2a3a6a', yellow: '#ffd23a', red: '#e8423a', pink: '#ff4ad8', cyan: '#3ae8ff', lime: '#5aff8a', orange: '#ff8a2a', purple: '#7a5ab8', copper: '#d9822a', slime: '#6aee6a' };
const VOLT_B3 = ['#e8a87c', '#7fb6d8', '#f2d38a', '#c47a9a', '#8fc7a0', '#d8c4a8', '#a89ad8', '#e07a5a', '#6aa8c8', '#f0b8c8'];
const voltA = (sid, name) => SCENES[sid].actors.find((a) => a.name === name);
function voltLeagueMark(c, x, y, r, col = '#ffd23a') {
  star(c, x, y, r, r * 0.55); fs(c, col, 2);
  circ(c, x, y, r * 0.34); fs(c, '#384269', 1);
}
// window grid on a facade (lit windows glow and bloom)
function voltWins(K, o) {
  const cw = o.w / o.cols, rh = o.h / o.rows, ww = cw * (o.fw || 0.56), wh = rh * (o.fh || 0.6);
  for (let r = 0; r < o.rows; r++) for (let c = 0; c < o.cols; c++) {
    const lit = M3.hsh((o.seed || 0) * 1.7 + r * 7.31 + c * 3.17) < (o.lit ?? 0.4);
    K.box({ parent: o.parent, x: o.x - o.w / 2 + cw * (c + 0.5), y: o.y - rh * r - (rh - wh) / 2, w: ww, h: wh, d: 4, z: o.z, col: lit ? (o.litCol || '#ffe7a0') : (o.dark || '#36507a'), glow: lit ? (o.glow ?? 1.1) : 0, rough: 0.25, metal: lit ? 0 : 0.3, cast: false, recv: false });
  }
}
// a building with windows, a cornice and a rooftop thing
function voltBldg(K, o) {
  const y = o.y ?? 460, d = o.d || 160, top = y - o.h;
  K.box({ x: o.x, y, w: o.w, h: o.h, d, z: o.z, col: o.col, tex: o.tex || 'plain', tile: o.tile || 150, rough: 0.85, cast: o.cast ?? true });
  if (o.trim !== false) K.box({ x: o.x, y: top + 12, w: o.w + 14, h: 12, d: d + 14, z: o.z, col: o.trim || '#f4ead8', cast: false });
  if (o.rows) voltWins(K, { x: o.x, w: o.w - 26, y: y - (o.base || 34), h: o.h - (o.base || 34) - 30, z: o.z + d / 2 + 1.5, cols: o.cols || Math.max(2, Math.round(o.w / 56)), rows: o.rows, seed: o.seed ?? o.x, lit: o.lit, litCol: o.litCol, dark: o.dark, glow: o.glow });
  if (o.top === 'water') { for (const k of [-1, 1]) K.box({ x: o.x + k * 22, y: top, w: 5, h: 50, d: 5, z: o.z, col: '#5a4a3a', cast: false }); K.cyl({ x: o.x, y: top - 46, z: o.z, r: 34, h: 56, col: '#a0703a', tex: 'planks', tile: 40 }); K.cone({ x: o.x, y: top - 100, z: o.z, r: 38, h: 26, col: '#6a4a32' }); }
  else if (o.top === 'antenna') { K.cyl({ x: o.x + o.w * 0.2, y: top, z: o.z, r: 3, h: 130, col: '#cfd6e4', metal: 0.6, cast: false }); K.sphere({ x: o.x + o.w * 0.2, y: top - 132, z: o.z, r: 6, col: '#ff3a3a', glow: 2.2, cast: false }); }
  else if (o.top === 'spire') { K.cone({ x: o.x, y: top, z: o.z, r: Math.min(46, o.w * 0.22), h: Math.min(150, o.w * 0.6), col: o.spireCol || '#d9aa4c', metal: 0.6, rough: 0.3, seg: 6 }); }
  else if (o.top === 'dome') K.sphere({ x: o.x, y: top, z: o.z, r: Math.min(60, o.w * 0.25), sy: 0.7, col: o.spireCol || '#3ae8b0', metal: 0.4, rough: 0.3 });
  if (o.neon) voltNeon(K, { ...o.neon, z: o.z + d / 2 + 8 });
}
// a glowing neon sign
function voltNeon(K, o) {
  if (o.back !== false) K.box({ x: o.x, y: o.y + o.h / 2 + 5, w: o.w + 12, h: o.h + 10, d: 6, z: o.z - 4, col: '#1a1430', rough: 0.6, ry: o.ry, cast: false });
  return K.picture({ x: o.x, y: o.y, z: o.z, w: o.w, h: o.h, res: o.res || 3, glow: o.glow ?? 0.8, ry: o.ry, key: 'vneon|' + o.text + '|' + o.w + '|' + o.h + '|' + o.col + (o.sub || ''), draw(c, w, h) {
    c.fillStyle = '#16102a'; c.fillRect(0, 0, w, h);
    c.shadowColor = o.col; c.shadowBlur = 6; c.strokeStyle = o.col2 || o.col; c.lineWidth = 2; rr(c, 3, 3, w - 6, h - 6, 6); c.stroke();
    const lines = o.sub ? [o.text, o.sub] : [o.text];
    lines.forEach((t, i) => { let fz = (o.size || h * (o.sub ? 0.36 : 0.56)) * (i ? 0.7 : 1); c.font = `800 ${fz}px Sniglet, Nunito, sans-serif`; const tw = c.measureText(t).width; if (tw > w * 0.86) { fz *= w * 0.86 / tw; c.font = `800 ${fz}px Sniglet, Nunito, sans-serif`; } c.textAlign = 'center'; c.textBaseline = 'middle'; const ty = o.sub ? h * (i ? 0.72 : 0.36) : h / 2 + 1; c.fillStyle = i ? (o.col2 || o.col) : o.col; c.shadowBlur = 8; c.fillText(t, w / 2, ty); c.shadowBlur = 0; c.lineWidth = Math.max(1, fz * 0.06); c.strokeStyle = 'rgba(20,10,40,.6)'; c.strokeText(t, w / 2, ty); c.fillText(t, w / 2, ty); });
  } });
}
// comic poster / billboard art
function voltPoster(K, o) { return K.picture({ x: o.x, y: o.y, z: o.z, w: o.w, h: o.h, res: o.res || 3, glow: o.glow, ry: o.ry, rx: o.rx, alpha: o.alpha, key: 'vpost|' + o.key, draw: o.draw }); }
function voltFitText(c, t, w, size, font = 'Sniglet, Nunito, sans-serif') { let fz = size; c.font = `800 ${fz}px ${font}`; const tw = c.measureText(t).width; if (tw > w * 0.92) { fz *= w * 0.92 / tw; c.font = `800 ${fz}px ${font}`; } return fz; }
function voltHalftone(c, w, h, col, step = 8) { c.fillStyle = col; for (let y = 0; y < h; y += step) for (let x = (y / step % 2) * step / 2; x < w; x += step) { c.beginPath(); c.arc(x, y, step * 0.22, 0, TAU); c.fill(); } }
function voltBurstShape(c, x, y, r, n, col) { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * TAU, rr_ = i % 2 ? r * 0.62 : r; c.lineTo(x + Math.cos(a) * rr_, y + Math.sin(a) * rr_); } c.closePath(); c.fillStyle = col; c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); }

// ---------- a lightning bolt you can aim every frame ----------
function voltBolt3d(K, o = {}) {
  const T3 = K.T, g = K.group({ x: 0, y: 0, z: 0, dynamic: true }), n = o.n || 9, segs = [];
  const mat = M3.basic(o.col || '#f4fbff'); mat.toneMapped = false;
  const geo = M3.geo('vbolt', () => new T3.CylinderGeometry(1, 1, 1, 5));
  for (let i = 0; i < n; i++) { const m = new T3.Mesh(geo, mat); m.castShadow = false; m.receiveShadow = false; g.add(m); segs.push(m); }
  const glow = K.glow({ parent: g, x: 0, y: 0, r: o.glowR || 80, col: o.glow || '#9fd8ff', opacity: 0.85 });
  const up = new T3.Vector3(0, 1, 0), a = new T3.Vector3(), b = new T3.Vector3(), d = new T3.Vector3();
  g.visible = false;
  return { g, hide() { g.visible = false; }, aim(x1, y1, z1, x2, y2, z2, w = 4, jag = 30) {
    g.visible = true; let px = x1, py = -y1, pz = z1;
    for (let i = 0; i < n; i++) { const u = (i + 1) / n; let nx = x1 + (x2 - x1) * u, ny = -(y1 + (y2 - y1) * u), nz = z1 + (z2 - z1) * u; if (i < n - 1) { nx += (Math.random() - 0.5) * jag; ny += (Math.random() - 0.5) * jag * 0.3; } a.set(px, py, pz); b.set(nx, ny, nz); d.subVectors(b, a); const L = d.length() || 1; const m = segs[i]; m.position.addVectors(a, b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(up, d.normalize()); const ww = w * (1 - u * 0.4); m.scale.set(ww, L, ww); px = nx; py = ny; pz = nz; }
    glow.position.set(x2, -y2, z2 + 10);
  } };
}
// ---------- the Bottle: the floating glass super-prison (3 tiers of cells: 2, 4 and 3) ----------
function voltBottle3d(K, o) {
  const s = o.s || 1, g = K.group({ x: o.x, y: o.y, z: o.z, s, dynamic: true }), fixed = o.fixed;
  K.into(g, () => {
    K.lathe({ x: 0, y: 0, pts: [[0, 0], [100, -6], [132, -60], [138, -200], [120, -262], [64, -306], [46, -330], [46, -372], [0, -372]], col: '#cfeeff', opacity: 0.3, rough: 0.04, metal: 0.25, seg: 28, cast: false });
    [[2, -226, 62], [4, -156, 96], [3, -86, 104]].forEach(([n, y, r]) => { K.cyl({ x: 0, y: y + 6, r, h: 6, col: '#6a7a9a', metal: 0.5, cast: false }); for (let i = 0; i < n; i++) { const a = (i - (n - 1) / 2) * 0.48; K.box({ x: Math.sin(a) * r * 0.86, y, z: Math.cos(a) * r * 0.86, w: 22, h: 32, d: 5, col: '#ffe7a0', glow: 1.6, cast: false, ry: a }); } });
    K.cyl({ x: 0, y: 18, r: 104, rt: 98, h: 20, col: VOLT_C3.brass, metal: 0.7, rough: 0.3 });
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; K.cyl({ x: Math.cos(a) * 80, y: 40, z: Math.sin(a) * 80, r: 12, rt: 18, h: 22, col: '#5a6274', metal: 0.6 }); }
    K.cyl({ x: 0, y: -372, r: 54, h: 20, col: VOLT_C3.brass, metal: 0.7, rough: 0.3 }); K.cyl({ x: 0, y: -390, r: 40, rt: 30, h: 34, col: '#6a5a8a', metal: 0.4 });
    K.box({ x: 30, y: -424, w: 22, h: 16, d: 16, col: '#b08a3a', metal: 0.7 }); K.sphere({ x: 30, y: -434, r: 4, col: '#ff3a3a', glow: 2.5, cast: false });
    K.glow({ x: 0, y: 40, r: 120, col: '#9fd8ff', opacity: 0.55, pulse: 2 });
    const ff = K.sphere({ x: 0, y: -186, r: 220, sy: 1.05, col: '#9fd8ff', basic: true, opacity: 0.08, cast: false, recv: false }); K.when(ff, () => fixed());
    const cr = K.group({ x: 0, y: 0, z: 0 }); K.when(cr, () => !fixed());
    K.into(cr, () => { for (const [x0, y0, sgn] of [[-40, -40, 1], [30, -150, -1]]) { const pts = []; let x = x0, y = y0; for (let i = 0; i < 7; i++) { pts.push([x, y]); x += sgn * (14 + (i % 2) * 10) * (i % 2 ? -0.6 : 1); y -= 26; } const a = pts.map(([px, py]) => [px - 2.5, py]), b = pts.slice().reverse().map(([px, py]) => [px + 2.5, py]); K.extrude({ pts: [...a, ...b], d: 4, z: 140, col: '#1e1a30', cast: false }); K.extrude({ pts: [...a, ...b], d: 2, z: 143, col: '#ffffff', glow: 1.2, cast: false }); } K.glow({ x: 0, y: -120, z: 150, r: 60, col: '#ffe14a', opacity: 0.5, pulse: 8 }); });
  });
  M3.bake(g); const y0 = g.position.y; K.anim((t) => { g.position.y = y0 + Math.sin(t * 0.8) * 6 * s; g.rotation.y = Math.sin(t * 0.3) * 0.08; });
  return g;
}
// ---------- the city around every outdoor scene ----------
function voltSkyline(K, o) {
  const x1 = o.x1 ?? -1900, x2 = o.x2 ?? (o.w + 1900), zf = o.zFar ?? -3600, zm = o.zMid ?? -1700, gy = o.gy ?? 470;
  // far towers: cool and hazy
  for (let x = x1, i = 0; x < x2; i++) { const w = 150 + M3.hsh(i * 3.3 + 1) * 180, h = 420 + M3.hsh(i * 5.1 + 2) * 900; const col = ['#7f9cc8', '#8aa6d0', '#93abd2', '#7a95c4'][i % 4]; K.box({ x: x + w / 2, y: gy, w, h, d: 160, z: zf - M3.hsh(i) * 500, col, rough: 1, cast: false, recv: false }); if (i % 2 === 0) voltWins(K, { x: x + w / 2, w: w - 30, y: gy - 40, h: h - 80, z: zf - M3.hsh(i) * 500 + 82, cols: 3, rows: Math.round(h / 90), seed: i, lit: o.night ? 0.5 : 0.18, litCol: '#fff2c0', dark: '#a9bde0', glow: 0.9 }); if (i % 3 === 1) K.cyl({ x: x + w / 2, y: gy - h, z: zf - M3.hsh(i) * 500, r: 4, h: 160, col: '#a9bde0', cast: false }); x += w + 20 + M3.hsh(i * 7) * 120; }
  // mid buildings: comic colours
  if (o.mid !== false) for (let x = (o.mx1 ?? -900), i = 0; x < (o.mx2 ?? o.w + 900); i++) { const w = 170 + M3.hsh(i * 2.1 + 9) * 150, h = 260 + M3.hsh(i * 4.7 + 3) * 420; voltBldg(K, { x: x + w / 2, y: gy - 20, w, h, d: 140, z: zm - M3.hsh(i * 9) * 300, col: VOLT_B3[(i + (o.seed || 0)) % VOLT_B3.length], rows: Math.round(h / 70), cols: Math.round(w / 55), seed: i + 40, lit: o.night ? 0.6 : 0.25, top: ['water', 'antenna', null, 'spire', null, 'dome'][i % 6], cast: false, spireCol: ['#d9aa4c', '#3ae8b0', '#ff8a2a'][i % 3] }); x += w + 40 + M3.hsh(i * 13) * 160; }
}
function voltSky(K, o = {}) {
  if (o.sun !== false) K.sun({ x: o.sunX ?? 760, y: o.sunY ?? 70, r: 54, col: '#fff6d8', halo: '#ffe2a0' });
  for (let i = 0; i < (o.clouds ?? 3); i++) K.cloud({ x: -400 + i * 900 + M3.hsh(i) * 300, y: 30 + (i % 2) * 70, z: -2800 - (i % 2) * 600, s: 1.3 + M3.hsh(i * 2) * 0.6, drift: 8 + i * 2, col: o.cloudCol || '#ffffff', shade: o.cloudShade || '#dfe8f6' });
}
function voltSea(K, o) { K.water({ x1: o.x1 ?? -2600, x2: o.x2 ?? 4800, y: o.y ?? 500, z1: o.z1 ?? -3800, z2: o.z2 ?? -400, col: o.col || '#2f8fd8', amp: o.amp ?? 5, deep: '#164a86' }); }
// the Voltworks seen from across the bay
function voltPlantFar(K, x, z, s = 1) {
  const g = K.group({ x, y: 470, z, s });
  K.into(g, () => {
    K.box({ x: 0, y: 0, w: 520, h: 160, d: 220, col: '#d8d0c0', tex: 'plain', rough: 0.9, cast: false });
    K.box({ x: 0, y: -160, w: 540, h: 16, d: 230, col: '#ffd23a', cast: false });
    for (const k of [-1, 1]) K.lathe({ x: k * 380, y: 0, pts: [[0, 0], [110, 0], [80, -150], [92, -260], [0, -260]], col: '#e8e2d6', rough: 0.95, seg: 20, cast: false });
    for (const x of [-140, 40, 200]) { K.cyl({ x, y: -150, r: 22, h: 220, col: '#c8604a', cast: false }); K.box({ x, y: -330, w: 46, h: 14, d: 46, col: '#f4ead8', cast: false }); }
    K.picture({ x: 0, y: -100, z: 112, w: 360, h: 60, glow: 1.6, res: 2, key: 'vpfar', draw(c, w, h) { c.fillStyle = '#16102a'; c.fillRect(0, 0, w, h); c.font = '800 40px Sniglet, Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#ffe14a'; c.fillText('VOLTWORKS', w / 2, h / 2); } });
  });
  K.motes({ x1: x - 160 * s, x2: x + 220 * s, y1: 470 - 560 * s, y2: 470 - 330 * s, z1: z - 40, z2: z + 40, n: 30, kind: 'rise', size: 80 * s, col: '#ffffff', add: false, opacity: 0.3 });
  return g;
}
// a plain door on a back wall with a lit name over it, and an outdoor gate (two posts and a lit name).
// For the ways back out of a scene that had a prompt and nothing to see.
function voltExitDoor(K, x, z, label, o = {}) {
  const w = o.w || 84, h = o.h || 150;
  K.box({ x, y: 460, w: w + 16, h: h + 8, d: 10, z, col: o.frame || '#2a2f44', metal: 0.3 });
  K.box({ x, y: 460, w, h, d: 12, z: z + 2, col: o.col || '#6a3a2a', tex: o.tex || 'planks', tile: 40, r: 2 });
  K.sphere({ x: x + w * 0.3, y: 460 - h * 0.48, z: z + 10, r: 4, col: VOLT_C3.brass, metal: 0.8, rough: 0.3 });
  voltNeon(K, { x, y: 460 - h - 26, z: z + 8, w: Math.max(84, label.length * 9 + 20), h: 26, text: label, col: o.neon || '#5aff8a' });
}
function voltExitGate(K, x, z, label, o = {}) {
  const hw = o.hw || 44, h = o.h || 190;
  for (const k of [-1, 1]) { K.box({ x: x + k * hw, y: 460, w: 20, h, d: 20, z, col: o.col || '#c8604a', tex: o.tex, tile: 60, metal: o.metal }); K.sphere({ x: x + k * hw, y: 460 - h - 8, z, r: 12, col: VOLT_C3.yellow, glow: 0.8 }); }
  voltNeon(K, { x, y: 460 - h + 24, z: z + 12, w: hw * 2 - 12, h: 28, text: label, col: o.neon || '#ffe14a' });
}
// lamp post with optional real light
function voltLamp(K, x, z, o = {}) { K.lamp({ x, y: o.y ?? 460, z, h: o.h || 150, col: o.col || '#2a3a6a', glass: o.glass || '#fff0b0', light: o.light ?? false, int: 1.3, dist: 380, lightCol: '#ffe0a0' }); if (o.light === false || o.light == null) K.glow({ x, y: (o.y ?? 460) - (o.h || 150) + 6, z: z + 14, r: 46, col: '#ffe8a0', opacity: 0.6 }); }
function voltBollards(K, x1, x2, z, y = 460, gap = 220) { for (let x = x1; x <= x2; x += gap) { K.cyl({ x, y, z, r: 11, rt: 9, h: 16, col: '#2a3a6a', metal: 0.4 }); K.sphere({ x, y: y - 16, z, r: 9, sy: 0.7, col: VOLT_C3.yellow }); } }
function voltPigeon(K, parent, x, y, z, s = 1, still = false) {
  const g = K.group({ parent, x, y, z, s, dynamic: true }), col = still ? '#f4f4fa' : '#8a8aa8';
  K.sphere({ parent: g, x: 0, y: 0, r: 9, sx: 1.3, sy: 0.9, col }); K.sphere({ parent: g, x: 9, y: -6, r: 5.5, col }); K.cone({ parent: g, x: 15, y: -6, r: 2, h: 5, rz: -Math.PI / 2, col: '#ffb030' });
  const wl = K.box({ parent: g, x: -2, y: -4, w: 12, h: 2, d: 14, z: 7, col: still ? col : '#a0a0bc', dynamic: !still }), wr = K.box({ parent: g, x: -2, y: -4, w: 12, h: 2, d: 14, z: -7, col: still ? col : '#a0a0bc', dynamic: !still });
  M3.bake(g);
  return { g, flap(t, k = 1) { if (still) return; wl.rotation.x = Math.sin(t * 18) * 0.8 * k; wr.rotation.x = -Math.sin(t * 18) * 0.8 * k; } };
}

// ============================================================
// per-scene sets
// ============================================================
SCENES.volt_pier.set3d = function (K) {
  const W_ = this.w, fixed = () => F('volt_boss_won');
  voltSky(K, { sunX: 300, sunY: 90 }); voltSea(K, { y: 500, z2: -430 });
  voltSkyline(K, { w: W_, x1: 600, zMid: -1900, mx1: 900, seed: 2 });
  voltPlantFar(K, -260, -2300, 1);
  // the Bottle and its tether to the Voltworks
  voltBottle3d(K, { x: 1250, y: 40, z: -2200, s: 1.25, fixed });
  K.rope({ pts: [[1250, 80, -2200], [700, 300, -2300], [-200, 300, -2340]], r: 5, col: '#3a3f55' });
  // lighthouse on the breakwater
  K.cyl({ x: -60, y: 500, z: -900, r: 50, rt: 36, h: 300, col: '#f4f0e8', cast: false }); for (let i = 0; i < 3; i++) K.cyl({ x: -60, y: 440 - i * 90, z: -900, r: 49 - i * 4.5, rt: 47 - i * 4.5, h: 30, col: VOLT_C3.red, cast: false }); K.cyl({ x: -60, y: 200, z: -900, r: 40, h: 40, col: '#ffe7a0', glow: 1.8, cast: false }); K.cone({ x: -60, y: 160, z: -900, r: 46, h: 40, col: VOLT_C3.red });
  // boats moored behind the pier
  K.boat({ x: 520, y: 500, z: -620, w: 220, col: '#e8423a', sail: '#fff6e0', mastH: 150 }); K.boat({ x: 1120, y: 500, z: -720, w: 180, col: '#3a8ac8', mast: false, cabin: '#f4ead8' }); K.boat({ x: 1700, y: 500, z: -600, w: 200, col: '#ffd23a', sail: '#ff8fb8', mastH: 130 });
  // Bev's bait shack
  K.box({ x: 600, y: 460, w: 190, h: 120, d: 110, z: -260, col: '#6aa8c8', tex: 'planks', tile: 60 }); K.roof({ x: 600, y: 340, w: 190, h: 50, d: 110, z: -260, col: VOLT_C3.red });
  K.box({ x: 600, y: 317, w: 158, h: 36, d: 5, z: -188, col: VOLT_C3.red });
  K.picture({ x: 600, y: 299, z: -185, w: 150, h: 30, res: 3, key: 'vbait', draw(c, w, h) { c.fillStyle = '#fff6e0'; c.fillRect(0, 0, w, h); c.font = '800 20px Sniglet, Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#c8302a'; c.fillText('BAIT & BITES', w / 2, h / 2 + 1); } });
  K.box({ x: 600, y: 420, w: 120, h: 50, d: 4, z: -203, col: '#2a2440', cast: false });
  for (let i = 0; i < 4; i++) K.cyl({ x: 520 + i * 52, y: 460, z: -160, r: 14, h: 26, col: ['#e8423a', '#3a8ac8', '#ffd23a', '#5aff8a'][i] });
  // crane over the crate stack (secret goes up here)
  K.box({ x: 1600, y: 460, w: 40, h: 420, d: 40, z: -240, col: VOLT_C3.yellow, metal: 0.3 }); K.box({ x: 1500, y: 60, w: 340, h: 26, d: 30, z: -240, col: VOLT_C3.yellow, metal: 0.3 }); K.box({ x: 1600, y: 60, w: 70, h: 60, d: 60, z: -240, col: VOLT_C3.navy }); K.rope({ pts: [[1380, 60, -240], [1380, 200, -240]], r: 2, col: '#3a3f55' }); K.box({ x: 1380, y: 236, w: 60, h: 36, d: 40, z: -240, col: '#3a8ac8', tex: 'planks' });
  // the arch to the plaza
  for (const x of [1700, 1800]) K.box({ x, y: 460, w: 26, h: 230, d: 26, z: -120, col: VOLT_C3.navy, metal: 0.3 });
  voltNeon(K, { x: 1750, y: 236, z: -104, w: 150, h: 46, text: 'PIER 9', col: '#3ae8ff', sub: '→ SPARKLINE PLAZA', col2: '#ffe14a' });
  K.sign({ x: 880, y: 460, z: -60, w: 120, h: 50, postH: 80, text: 'PIER 9', col: '#f4e6c8', ink: '#2a3a6a' });
  // the coin viewer
  { const g = K.group({ x: 1300, y: 460, z: -20 }); K.cyl({ parent: g, x: 0, y: 0, r: 5, h: 80, col: '#3a6ad8', metal: 0.5 }); K.box({ parent: g, x: 0, y: -80, w: 46, h: 26, d: 26, col: '#3a6ad8', metal: 0.5, r: 6 }); for (const k of [-1, 1]) { const m = K.cyl({ parent: g, x: k * 10, y: -94, r: 7, h: 18, col: VOLT_C3.ink }); m.rotation.x = Math.PI / 2; } }
  voltLamp(K, 400, -80, { light: true }); voltLamp(K, 1000, -80); voltLamp(K, 1400, -80, { light: true });
  voltBollards(K, 120, 1700, 120, 460, 240);
  for (const [x, z] of [[260, 100], [980, 110], [1220, -340]]) { K.torus({ x, y: 452, z, r: 14, t: 5, col: '#c9a46a', rx: Math.PI / 2 }); K.torus({ x, y: 446, z, r: 9, t: 4, col: '#c9a46a', rx: Math.PI / 2 }); }
  K.motes({ x1: -200, x2: 2000, y1: 120, y2: 440, z1: -600, z2: 60, n: 40, kind: 'float', col: '#fff4d0', size: 5, opacity: 0.5 });
  // gulls
  const gulls = [0, 1].map((i) => voltPigeon(K, undefined, 300 + i * 500, 150 + i * 40, -500 - i * 200, 1.4, true));
  K.anim((t) => gulls.forEach((q, i) => { q.g.position.x = -300 + ((t * (60 + i * 15) + i * 700) % 2600); q.g.position.y = -(140 + i * 50 + Math.sin(t + i) * 20); q.flap(t + i, 0.6); }));
  // the jailbreak: storm, the TV balloon, the bolt, the four streaks
  const H_ = VOLT.hook, hookOn = () => !F('volt_hook') && H_.stage >= 1;
  const storm = K.group({ x: 0, y: 0, z: 0, dynamic: true }); K.when(storm, hookOn);
  K.into(storm, () => { for (let i = 0; i < 12; i++) K.sphere({ x: 900 + i * 90, y: -600 + Math.sin(i * 1.7) * 60, z: -2800 - (i % 3) * 120, r: 110 + M3.hsh(i) * 60, col: i % 2 ? '#4a4a66' : '#3a3a55', ico: 2, rough: 1, cast: false, recv: false }); }); M3.bake(storm);
  const ship = K.group({ x: 1800, y: -330, z: -2500, s: 1.15, dynamic: true }); K.when(ship, hookOn);
  K.into(ship, () => {
    K.sphere({ x: 0, y: -145, r: 132, sx: 1.67, sy: 0.78, col: '#fab52a', tex: 'fabric' });
    K.box({ x: 0, y: -10, w: 150, h: 60, d: 88, r: 15, col: '#214575' });
    K.picture({ x: 0, y: -148, z: 134, w: 225, h: 95, res: 2, key: 'vleagueair', draw(c,w,h) { caseLabel(c, 'HERO TV', w/2, h/2, 48, '#21396f', w); } });
    K.sphere({ x: -72, y: -34, z: 16, r: 32, col: '#b6e9ff', glow: 0.8 });
    K.glow({ x: 0, y: -39, z: 50, r: 56, col: '#f53535', opacity: 0.95, pulse: 7 });
  }); M3.bake(ship);
  const bolt = voltBolt3d(K, { n: 11 });
  const cols = ['#5fc8ff', '#c86aff', '#c8c8d8', '#6aee6a'], streaks = cols.map((c) => { const g = K.group({ x: 0, y: 0, z: 0, dynamic: true }); K.sphere({ parent: g, x: 0, y: 0, r: 16, col: c, glow: 2.2, cast: false }); K.glow({ parent: g, x: 0, y: 0, r: 70, col: c, opacity: 0.8 }); g.visible = false; return g; });
  const flare = K.glow({ x: 1250, y: -200, z: -2180, r: 400, col: '#ffffff', opacity: 0 });
  this.tick3d = (t, dt) => {
    const st = H_.stage, k = H_.t;
    if (!F('volt_hook')) {
      ship.position.x = 1800 - Math.min(1, k / 1.6) * 330 * (st >= 1 ? 1 : 0) - (st >= 2 ? 330 : 0) + (st >= 4 ? -k * 120 : 0);
      if (st === 3 && k < 0.35) bolt.aim(1240, -610, -2600, 1250, -180, -2200, 9, 70); else bolt.hide();
      flare.material.opacity = st === 3 ? Math.max(0, 0.9 - k * 1.2) : 0;
      streaks.forEach((g, i) => { if (st !== 4) { g.visible = false; return; } const u = Math.min(1, k / 1.5); g.visible = u < 1; const dirs = [[voltSoggX(), -340, 0], [2600, 120, -1400], [-400, 0, -1600], [600, 200, -1000]][i]; g.position.set(1250 + (dirs[0] - 1250) * u, -(-150 + (dirs[1] + 150) * u - Math.sin(u * Math.PI) * 300), -2200 + (dirs[2] + 2200) * u); });
    } else { bolt.hide(); streaks.forEach((g) => { g.visible = false; }); }
  };
};
voltA('volt_pier', 'The Kitefish').model3d = (K, a) => (typeof hubKitefish3 === 'function' ? hubKitefish3(K, a) : null);
voltA('volt_pier', 'Bottle Viewer').model3d = () => { };
voltA('volt_pier', 'Pier Sign').model3d = () => { };

// ---------- Sparkline Plaza ----------
SCENES.volt_plaza.set3d = function (K) {
  const W_ = this.w, fixed = F('volt_boss_won'), stage = F('volt_accused') && !F('volt_reveal');
  voltSky(K, { sunX: 820, sunY: 60 }); voltSkyline(K, { w: W_, zMid: -2000, seed: 5 });
  voltBottle3d(K, { x: 1600, y: -40, z: -2600, s: 1.1, fixed: () => F('volt_boss_won') });
  // the back row of buildings
  const ZB = -640;
  voltBldg(K, { x: 180, w: 300, h: 360, z: ZB, col: '#e8a87c', tex: 'brick', tile: 90, rows: 4, cols: 5, top: 'water', neon: { x: 180, y: 190, w: 200, h: 46, text: 'ZAP! COLA', col: '#ff4ad8', sub: 'IT FIZZES BACK', col2: '#3ae8ff' } });
  // Academy steps: a stair climbing up the hill, the Academy towering behind
  for (let i = 0; i < 8; i++) K.box({ x: 430, y: 460 - i * 14, w: 130, h: 14, d: 50, z: -520 - i * 40, col: '#d8d0c0', tex: 'stone', tile: 80 });
  for (const k of [-1, 1]) { K.box({ x: 430 + k * 76, y: 460, w: 22, h: 220, d: 22, z: -500, col: '#c8604a', tex: 'brick', tile: 60 }); K.sphere({ x: 430 + k * 76, y: 230, z: -500, r: 14, col: VOLT_C3.yellow, glow: 0.8 }); }
  voltNeon(K, { x: 430, y: 196, z: -486, w: 170, h: 46, text: 'BOLT ACADEMY', col: '#ffe14a', sub: '▲ UP THE STEPS ▲', col2: '#ff8a2a' });
  voltBldg(K, { x: 430, y: 300, w: 380, h: 300, d: 200, z: -1250, col: '#c8604a', tex: 'brick', tile: 90, rows: 3, cols: 6, top: 'spire', spireCol: '#ffd23a', lit: 0.6 });
  // comic shop
  voltBldg(K, { x: 620, w: 200, h: 300, z: ZB, col: '#7a5ab8', rows: 3, cols: 3, base: 150, top: 'antenna' });
  K.box({ x: 620, y: 460, w: 170, h: 130, d: 8, z: ZB + 84, col: '#9fe0ff', glow: 0.25, rough: 0.1 });
  voltPoster(K, { x: 620, y: 395, z: ZB + 90, w: 110, h: 120, key: 'gallantcomic', draw(c, w, h) { c.fillStyle = '#ffe14a'; c.fillRect(0, 0, w, h); voltHalftone(c, w, h, 'rgba(232,66,58,.35)', 7); c.fillStyle = '#2f5ac8'; c.fillRect(0, 0, w, 22); c.fillStyle = '#fff'; voltFitText(c, 'CAPTAIN GALLANT #1', w, 13); c.textAlign = 'center'; c.fillText('CAPTAIN GALLANT #1', w / 2, 16); c.fillStyle = '#2f5ac8'; rr(c, 34, 44, 42, 50, 8); c.fill(); c.fillStyle = '#f2c9a0'; c.beginPath(); c.arc(55, 38, 14, 0, TAU); c.fill(); c.beginPath(); c.ellipse(55, 52, 10, 6, 0, 0, TAU); c.fill(); c.fillStyle = '#e8524a'; for (const x of [22, 88]) { c.beginPath(); c.arc(x, 50, 10, 0, TAU); c.fill(); c.fillStyle = '#ffe14a'; star(c, x, 50, 5, 2); c.fill(); c.fillStyle = '#e8524a'; } c.fillStyle = '#fff'; rr(c, 6, 96, w - 12, 20, 6); c.fill(); c.fillStyle = INK; voltFitText(c, 'CHINS UP, CAPES OUT!', w - 16, 10, 'Nunito, sans-serif'); c.fillText('CHINS UP, CAPES OUT!', w / 2, 110); } });
  voltNeon(K, { x: 606, y: 300, z: ZB + 92, w: 150, h: 32, text: 'MEGA-MINT COMICS', col: '#5aff8a' });   // clear of the Harbor Street arch pillar
  // Harbor Street arch
  for (const k of [-1, 1]) K.box({ x: 790 + k * 80, y: 460, w: 30, h: 250, d: 30, z: -540, col: '#3a6ad8', metal: 0.3 });
  { const pts = []; for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12; pts.push([790 - Math.cos(a) * 95, 210 - Math.sin(a) * 50]); } for (let i = 12; i >= 0; i--) { const a = Math.PI * i / 12; pts.push([790 - Math.cos(a) * 65, 210 - Math.sin(a) * 30]); } K.extrude({ pts, d: 30, z: -540, col: '#3a6ad8', metal: 0.3 }); }
  voltNeon(K, { x: 790, y: 236, z: -522, w: 130, h: 34, text: 'HARBOR ST.', col: '#3ae8ff' });
  // City Hall
  { const cx = 1430; K.box({ x: cx, y: 460, w: 420, h: 300, d: 220, z: -700, col: '#f4ead8', tex: 'stone', tile: 120 }); for (let i = 0; i < 4; i++) K.box({ x: cx, y: 460 - i * 12, w: 300 - i * 30, h: 12, d: 50, z: -560 + i * 0 - i * 18, col: '#d8d0c0', tex: 'stone', tile: 60 });
    for (let i = 0; i < 6; i++) K.cyl({ x: cx - 150 + i * 60, y: 420, z: -580, r: 13, h: 230, col: '#fffaf0', tex: 'stone', tile: 90 }); K.extrude({ pts: [[cx - 200, 190], [cx + 200, 190], [cx, 120]], d: 60, z: -580, col: '#f4ead8' }); K.box({ x: cx, y: 190, w: 420, h: 20, d: 70, z: -580, col: '#e6dcc8' });
    K.cyl({ x: cx, y: 160, z: -720, r: 90, h: 50, col: '#f4ead8' }); K.sphere({ x: cx, y: 110, z: -720, r: 90, sy: 0.75, col: '#3ae8b0', metal: 0.5, rough: 0.3 }); K.flag({ x: cx, y: 40, z: -720, h: 90, col: VOLT_C3.yellow });
    K.cyl({ x: cx, y: 150, z: -630, r: 30, h: 8, col: VOLT_C3.brass, metal: 0.7, rx: Math.PI / 2 }); voltPoster(K, { x: cx, y: 150, z: -623, w: 52, h: 52, key: 'vhallclock', draw(c, w, h) { c.fillStyle = '#fff8ea'; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 1, 0, TAU); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2, 8); c.moveTo(w / 2, h / 2); c.lineTo(w - 14, h / 2); c.stroke(); } });
    K.box({ x: cx, y: 460, w: 80, h: 130, d: 10, z: -585, col: '#6a3a2a', tex: 'planks', tile: 40 }); voltNeon(K, { x: cx, y: 316, z: -551, w: 150, h: 30, text: 'CITY HALL', col: '#ffe14a', back: true }); }   // in front of the columns (it read "C TY H LL" from behind them)
  // Kilowatt's junction box
  if (!fixed) { K.box({ x: 1660, y: 460, w: 70, h: 120, d: 40, z: -110, col: '#6a7a8a', metal: 0.4, tex: 'metal', tile: 40 }); const dr = K.box({ x: 1700, y: 448, w: 6, h: 100, d: 40, z: -80, col: '#6a7a8a', metal: 0.4 }); dr.rotation.y = -1; for (let i = 0; i < 4; i++) K.rope({ pts: [[1640 + i * 12, 360, -110], [1630 + i * 16, 300, -150], [1600 + i * 30, 200, -400]], r: 2, col: ['#e8423a', '#ffd23a', '#3a8ac8', '#2a2a2a'][i] }); K.glow({ x: 1670, y: 340, z: -60, r: 40, col: '#ffe14a', opacity: 0.8, pulse: 22 }); for (let i = 0; i < 3; i++) K.cone({ x: 1580 + i * 50, y: 460, z: -84 + i * 12, r: 12, h: 32, col: VOLT_C3.orange }); }
  // tram gate
  for (const k of [-1, 1]) K.box({ x: 1900 + k * 90, y: 460, w: 28, h: 240, d: 28, z: -560, col: '#e8423a', metal: 0.3 }); K.box({ x: 1900, y: 220, w: 220, h: 26, d: 32, z: -560, col: '#e8423a', metal: 0.3 }); voltNeon(K, { x: 1900, y: 186, z: -540, w: 170, h: 40, text: 'TRAM YARD', col: '#ff8a2a' });
  for (const z of [-470, -420]) K.box({ x: 1900, y: 462, w: 8, h: 4, d: 300, z: z - 120, col: VOLT_C3.steel, metal: 0.8 });
  // newsstand
  { const x = 2090; K.box({ x, y: 460, w: 130, h: 110, d: 80, z: -120, col: '#3a8a6a', tex: 'planks', tile: 40 }); K.box({ x, y: 350, w: 150, h: 10, d: 100, z: -110, col: VOLT_C3.red }); for (let i = 0; i < 5; i++) K.box({ x: x - 52 + i * 26, y: 420, w: 20, h: 26, d: 3, z: -78, col: '#f4f0e8' });
    voltPoster(K, { x, y: 312, z: -78, w: 140, h: 56, key: 'vnews' + voltCaps() + F('volt_reveal') + fixed, draw(c, w, h) { c.fillStyle = '#fff6e0'; c.fillRect(0, 0, w, h); c.fillStyle = INK; c.font = '800 10px Nunito'; c.textAlign = 'center'; c.fillText('THE VOLTAGE BAY BUGLE', w / 2, 12); c.font = '800 14px Sniglet, Nunito'; c.fillStyle = '#c8302a'; const t = fixed ? 'HERO SAVES CITY!' : F('volt_reveal') ? 'HEADMASTER A HOAX!' : voltCaps() === 4 ? 'ALL FOUR BOTTLED!' : voltCaps() ? `ROOKIE BAGS ${voltCaps()}!` : 'BOTTLE BURSTS!'; c.fillText(t, w / 2, 34); c.font = '700 9px Nunito'; c.fillStyle = INK; c.fillText('EXTRA! EXTRA!', w / 2, 50); } }); }
  // fire-escape building
  voltBldg(K, { x: 2360, w: 300, h: 440, z: ZB, col: '#c8604a', tex: 'brick', tile: 90, rows: 5, cols: 4, top: 'water', neon: { x: 2360, y: 60, w: 180, h: 44, text: 'KAPOW BURGERS', col: '#ffe14a' } });   // above the top fire-escape landing, which used to cross it
  for (let i = 0; i < 4; i++) { const y = 400 - i * 90; K.box({ x: 2360, y, w: 160, h: 6, d: 50, z: ZB + 110, col: '#2a2f44', metal: 0.5 }); const s = K.box({ x: 2360 + (i % 2 ? -40 : 40), y: y + 45, w: 110, h: 5, d: 40, z: ZB + 110, col: '#2a2f44', metal: 0.5 }); s.rotation.z = (i % 2 ? 1 : -1) * 0.6; for (let k = -1; k <= 1; k += 2) K.box({ x: 2360 + k * 78, y, w: 4, h: 30, d: 4, z: ZB + 130, col: '#2a2f44' }); }
  voltBldg(K, { x: 1050, w: 260, h: 420, z: -900, col: '#7fb6d8', rows: 6, cols: 4, top: 'antenna' });
  voltBldg(K, { x: 1960, w: 260, h: 360, z: -900, col: '#f2d38a', rows: 5, cols: 4, top: 'dome', neon: { x: 1960, y: 140, w: 180, h: 40, text: 'VOLT CITY BANK', col: '#3ae8ff' } });
  voltBldg(K, { x: 2600, w: 260, h: 380, z: ZB - 40, col: '#8fc7a0', rows: 5, cols: 4 });
  // the fountain (a lightning bolt in the middle)
  K.cyl({ x: 1060, y: 460, z: -200, r: 120, h: 34, col: '#d8d0c0', tex: 'stone', tile: 60 }); K.cyl({ x: 1060, y: 432, z: -200, r: 108, h: 4, col: '#4ab0e8', rough: 0.1, metal: 0.2 });
  K.cyl({ x: 1060, y: 430, z: -200, r: 22, h: 70, col: '#d8d0c0', tex: 'stone' });
  K.extrude({ pts: [[1066, 280], [1036, 330], [1058, 330], [1044, 370], [1082, 318], [1060, 318], [1074, 280]].map(([x, y]) => [x, y + 10]), d: 14, z: -200, col: VOLT_C3.yellow, glow: 0.35, metal: 0.3 });
  K.motes({ x1: 1030, x2: 1090, y1: 300, y2: 430, z1: -220, z2: -180, n: 40, kind: 'rise', size: 10, col: '#cfeeff', opacity: 0.7 });
  if (!fixed) for (const [x, z] of [[900, -60], [1250, 40], [2200, -20]]) for (let i = 0; i < 3; i++) K.box({ x: x + i * 34, y: 461, w: 40, h: 1, d: 4, z: z + i * 6, col: '#2a2440', ry: (i - 1) * 0.6, cast: false });
  if (!fixed) { const s = K.box({ x: 2240, y: 460, w: 160, h: 40, d: 8, z: -260, col: '#1a1430' }); s.rotation.z = 0.25; }
  // celebration (after the boss)
  if (fixed) { K.bunting({ x1: 300, x2: 2300, y1: 140, y2: 140, z: -300, n: 10, sag: 70 }); voltPoster(K, { x: 1430, y: 260, z: -560, w: 300, h: 50, key: 'vthanks' + voltHN(), glow: 0.4, draw(c, w, h) { c.fillStyle = VOLT_C3.red; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; voltFitText(c, `THANK YOU, ${voltHN().toUpperCase()}!`, w, 24); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(`THANK YOU, ${voltHN().toUpperCase()}!`, w / 2, h / 2); } }); K.motes({ x1: 0, x2: W_, y1: 0, y2: 440, z1: -400, z2: 80, n: 120, kind: 'fall', size: 9, col: '#ffd23a', opacity: 0.8 }); }
  if (stage) { K.box({ x: 1430, y: 460, w: 360, h: 26, d: 150, z: -260, col: '#2f5ac8', r: 4 }); K.box({ x: 1430, y: 434, w: 40, h: 70, d: 30, z: -230, col: '#6a3a2a', tex: 'planks' }); K.bunting({ x1: 1240, x2: 1620, y1: 200, y2: 200, z: -330, n: 12, sag: 30 }); voltPoster(K, { x: 1430, y: 250, z: -340, w: 260, h: 44, key: 'vheroday', glow: 0.4, draw(c, w, h) { c.fillStyle = '#2f5ac8'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffe14a'; c.font = '800 24px Sniglet, Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('HERO DAY!', w / 2, h / 2); } }); }
  // lamps, benches, planters
  voltLamp(K, 300, -150, { light: true }); voltLamp(K, 900, -150); voltLamp(K, 1250, -150, { light: true }); voltLamp(K, 1780, -150); voltLamp(K, 2240, -150, { light: true });
  for (const x of [700, 1600, 2460]) { for (let i = 0; i < 3; i++) K.box({ x, y: 430 + i * 6, w: 110, h: 5, d: 30 - i * 6, z: -60 + i * 8, col: '#a0623d', r: 2 }); K.box({ x: x - 50, y: 460, w: 6, h: 36, d: 30, z: -60, col: '#2a2f44' }); K.box({ x: x + 50, y: 460, w: 6, h: 36, d: 30, z: -60, col: '#2a2f44' }); }
  // Planters: the near ones stand where nobody stops (they used to sit in front of the arriving player, the Mayor's and Scoop's talking spots and the Coach); the other three stand behind the walk
  for (const [x, z] of [[70, 110], [850, -105], [1335, -105], [1985, -105], [2252, 110], [2530, 110]]) { K.cyl({ x, y: 460, z, r: 26, rt: 30, h: 36, col: '#c8604a', tex: 'brick', tile: 30 }); K.bush({ x, y: 424, z, s: 0.7, col: '#4f9a48', flowers: '#ff8fb8' }); }
  K.motes({ x1: 0, x2: W_, y1: 120, y2: 440, z1: -500, z2: 60, n: 40, kind: 'float', col: '#fff4d0', size: 5, opacity: 0.5 });
  // the escape drone for the reveal
  const dr = voltDrone3d(K); dr.g.visible = false;
  // (the drone hovers 246 above his feet, so the ring of its tow rope is just over his head: at 150 the rope hung down across his face and chest)
  this.tick3d = () => { const g = voltA('volt_plaza', 'Headmaster Gallant'); if (VOLT.drone > 0 && g) { dr.g.visible = true; dr.g.position.set(g.x, -(g.y - 246 - (VOLT.drone < 1 ? 600 * (1 - Math.min(1, VOLT.drone)) : 0)), 6); dr.spin(T); } else dr.g.visible = false; };
};
// the reveal: the drone swoops in and carries the Headmaster away (logic, so it works in 2D too)
{ const u = SCENES.volt_plaza.update; SCENES.volt_plaza.update = function (dt) { if (u) u.call(this, dt); if (VOLT.drone > 0 && VOLT.drone < 1) VOLT.drone = Math.min(0.999, VOLT.drone + dt * 1.2); const g = voltA('volt_plaza', 'Headmaster Gallant'); if (g && VOLT.drone === 1) { g.y -= 260 * dt; g.x += 160 * dt; } if (g && !VOLT.drone && !F('volt_reveal')) { g.y = 460; g.x = 1520; } }; }
for (const n of ['Comic Shop Window', 'Academy Steps', 'Harbor Street', 'City Hall', 'Tram Yard', 'Fire Escape']) voltA('volt_plaza', n).model3d = () => { };
function voltDrone3d(K) {
  const g = K.group({ x: 0, y: 0, z: 0, dynamic: true }); const props = [];
  K.into(g, () => {
    K.box({ x: 0, y: 0, w: 120, h: 34, d: 70, col: '#3a4256', r: 12, metal: 0.4, rough: 0.4 }); K.box({ x: 0, y: -34, w: 70, h: 16, d: 50, col: '#5a6274', r: 6 });
    K.picture({ x: 0, y: -17, z: 36, w: 30, h: 30, alpha: true, res: 4, key: 'vleague', draw(c, w, h) { voltLeagueMark(c, w / 2, h / 2, 12); } });
    for (const [x, z] of [[-70, -30], [70, -30], [-70, 30], [70, 30]]) { K.cyl({ x, y: -10, z, r: 4, h: 20, col: '#2a2838' }); const p = K.box({ x, y: -32, z, w: 70, h: 3, d: 8, col: '#cfd6e4', dynamic: true }); props.push(p); K.glow({ x, y: 8, z, r: 26, col: '#9fd8ff', opacity: 0.6 }); }
    K.sphere({ x: 0, y: 10, z: 30, r: 7, col: '#ff3a3a', glow: 2, cast: false });
    K.rope({ pts: [[0, 0, 0], [6, 60, 0], [0, 110, 0]], r: 2, col: '#2a2838' }); K.torus({ x: 0, y: 116, r: 8, t: 2.5, col: VOLT_C3.steel, metal: 0.8 });
  }); M3.bake(g);
  return { g, spin(t) { props.forEach((p, i) => { p.rotation.y = t * 30 + i; }); } };
}

// ---------- Bolt Academy courtyard ----------
SCENES.volt_academy.set3d = function (K) {
  voltSky(K, { sunX: 300, sunY: 60 }); voltSkyline(K, { w: this.w, zMid: -2200, seed: 1 });
  K.hills({ x1: -1500, x2: 3200, y: 470, z: -1500, h: 60, amp: 60, col: '#7ab86a', seed: 3 });
  // the main Academy building
  const ZB = -700;
  K.box({ x: 650, y: 460, w: 860, h: 300, d: 220, z: ZB, col: '#c8604a', tex: 'brick', tile: 80 }); K.box({ x: 650, y: 168, w: 880, h: 18, d: 236, z: ZB, col: VOLT_C3.yellow, metal: 0.4 });
  K.roof({ x: 650, y: 160, w: 860, h: 90, d: 220, z: ZB, col: '#2f5ac8' });
  voltWins(K, { x: 650, w: 800, y: 420, h: 220, z: ZB + 112, cols: 10, rows: 3, seed: 3, lit: 0.45, litCol: '#ffe7a0', dark: '#4a6aa0' });
  // clock tower with the lightning crest
  K.box({ x: 650, y: 170, w: 150, h: 200, d: 150, z: ZB - 20, col: '#c8604a', tex: 'brick', tile: 80 }); K.cone({ x: 650, y: -30, z: ZB - 20, r: 110, h: 120, seg: 4, col: '#2f5ac8', ry: Math.PI / 4 }); K.flag({ x: 650, y: -150, z: ZB - 20, h: 70, col: VOLT_C3.yellow });
  voltPoster(K, { x: 650, y: 80, z: ZB + 58, w: 110, h: 110, glow: 0.5, key: 'vcrest', draw(c, w, h) { voltBurstShape(c, w / 2, h / 2, w / 2 - 4, 12, '#ffd23a'); c.fillStyle = '#2f5ac8'; c.beginPath(); c.moveTo(60, 14); c.lineTo(32, 58); c.lineTo(52, 58); c.lineTo(42, 96); c.lineTo(78, 46); c.lineTo(58, 46); c.closePath(); c.fill(); } });
  // the Great Hall door (arched)
  { const pts = []; for (let i = 0; i <= 14; i++) { const a = Math.PI * i / 14; pts.push([650 - Math.cos(a) * 60, 330 - Math.sin(a) * 60]); } pts.push([710, 460], [590, 460]); K.extrude({ pts, d: 12, z: ZB + 114, col: '#6a3a2a', tex: 'planks', tile: 40 }); }
  voltNeon(K, { x: 650, y: 236, z: ZB + 124, w: 150, h: 32, text: 'GREAT HALL', col: '#ffe14a' });
  K.box({ x: 650, y: 460, w: 900, h: 8, d: 60, z: ZB + 140, col: '#d8d0c0', tex: 'stone' });
  // the Training Dome
  K.cyl({ x: 1270, y: 460, z: -640, r: 260, h: 70, col: '#e6e0d4', tex: 'stone', tile: 90 }); K.sphere({ x: 1270, y: 390, z: -640, r: 250, sy: 0.72, col: '#9fe0ff', metal: 0.3, rough: 0.5 });
  for (let i = 0; i < 9; i++) { const t = K.torus({ x: 1270, y: 390, z: -640, r: 252, t: 5, arc: Math.PI, col: '#e6e0d4', metal: 0.3 }); t.rotation.y = i / 9 * Math.PI; t.scale.y = 0.72; }
  K.box({ x: 1270, y: 460, w: 120, h: 140, d: 40, z: -400, col: '#2f5ac8', metal: 0.3 }); K.box({ x: 1270, y: 460, w: 80, h: 110, d: 44, z: -398, col: '#1e1a30' });
  voltNeon(K, { x: 1270, y: 300, z: -376, w: 170, h: 36, text: 'TRAINING DOME', col: '#3ae8ff' });
  // the statue of Captain Gallant (star patches on the gloves!)
  { const g = K.group({ x: 960, y: 460, z: -170 });
    K.box({ parent: g, x: 0, y: 0, w: 110, h: 70, d: 90, col: '#d8d0c0', tex: 'stone', tile: 60 }); K.box({ parent: g, x: 0, y: -70, w: 90, h: 10, d: 76, col: '#cfc6b2' });
    const st = '#c9c3b6';
    for (const k of [-1, 1]) K.box({ parent: g, x: k * 14, y: -80, w: 20, h: 70, d: 24, col: st, r: 6 });
    K.box({ parent: g, x: 0, y: -150, w: 64, h: 80, d: 36, col: st, r: 10 }); K.sphere({ parent: g, x: 0, y: -252, r: 24, col: st }); K.sphere({ parent: g, x: 0, y: -232, z: 6, r: 16, sx: 1.1, sy: 0.7, col: st });
    K.extrude({ parent: g, pts: [[-30, -226], [30, -226], [60, -110], [-70, -100]], d: 6, z: -22, col: '#b8b0a0' });
    for (const k of [-1, 1]) { const arm = K.box({ parent: g, x: k * 44, y: -210, w: 18, h: 60, d: 20, col: st, r: 6 }); arm.rotation.z = k * 0.6; K.sphere({ parent: g, x: k * 62, y: -246, r: 15, col: '#e8524a' }); K.picture({ parent: g, x: k * 62, y: -246, z: 15.5, w: 16, h: 16, alpha: true, res: 4, key: 'vstarpatch', draw(c, w, h) { c.fillStyle = '#ffd23a'; star(c, w / 2, h / 2, 7.5, 3.2); c.fill(); } }); }
    K.picture({ parent: g, x: 0, y: -34, z: 46, w: 100, h: 30, res: 3, key: 'vstatplaque', draw(c, w, h) { c.fillStyle = '#c9a24a'; c.fillRect(0, 0, w, h); c.fillStyle = INK; c.font = '800 9px Nunito'; c.textAlign = 'center'; c.fillText('CAPTAIN GALLANT', w / 2, 12); c.font = '700 7px Nunito'; c.fillText('“CHINS UP, CAPES OUT!”', w / 2, 23); } });
    K.sphere({ parent: g, x: 30, y: -74, z: 34, r: 4, col: '#ffffff' }); }
  // balconies (the secret route) on a side wing
  K.box({ x: 1500, y: 460, w: 200, h: 420, d: 200, z: -260, col: '#c8604a', tex: 'brick', tile: 80 }); voltWins(K, { x: 1500, w: 160, y: 420, h: 360, z: -158, cols: 3, rows: 4, seed: 9, lit: 0.4 });
  // trees, hedges, flags, benches
  for (const [x, z, s] of [[200, -380, 1], [1080, -420, 0.9], [1720, -500, 1.1], [-40, -300, 1]]) K.tree({ x, y: 460, z, s, col: '#5aa84a' });
  for (const x of [300, 820, 1120]) K.bush({ x, y: 460, z: -330, s: 1.2, col: '#4f9a48', flowers: '#ffd23a' });
  for (const [x, c] of [[360, VOLT_C3.red], [940, '#2f5ac8']]) K.flag({ x, y: 460, z: -420, h: 220, col: c });
  K.sign({ x: 200, y: 460, z: -120, w: 170, h: 46, postH: 70, text: 'BOLT ACADEMY', col: '#2f5ac8', ink: '#ffe14a' });
  voltExitGate(K, 62, -70, 'PLAZA ↓', { tex: 'brick' });
  voltLamp(K, 480, -100, { light: true }); voltLamp(K, 1050, -100, { light: true });
  for (const [x, z] of [[80, 150], [400, -95], [805, 150], [1115, 150]]) { K.cyl({ x, y: 460, z, r: 24, rt: 28, h: 30, col: '#c8604a', tex: 'brick', tile: 30 }); K.bush({ x, y: 430, z, s: 0.6, col: '#4f9a48', flowers: '#ffd23a' }); }   // near ones only between the doors and people; the one that stood right in front of Zippy is behind him now
  K.motes({ x1: 0, x2: this.w, y1: 120, y2: 440, z1: -500, z2: 60, n: 40, kind: 'float', col: '#fff4d0', size: 5, opacity: 0.5 });
};
for (const n of ['Plaza Steps', 'Great Hall', 'Training Dome', 'Gallant Statue']) voltA('volt_academy', n).model3d = () => { };

// ---------- The Great Hall (interior) ----------
SCENES.volt_hall.env3d = { sun: ['#ffe8c8', 1.4, [-0.3, 0.7, 0.6]], hemi: ['#ffe8d0', '#5a3a4a', 1.0], fog: ['#3a2a4a', 1600, 6000], bloom: [0.55, 0.5, 0.8] };
SCENES.volt_hall.set3d = function (K) {
  const W_ = this.w, ZW = -262;
  K.box({ x: W_ / 2, y: 560, w: W_ + 400, h: 640, d: 20, z: ZW - 10, col: '#2f3f7a', tex: 'wallpaper', tile: 120 });
  K.box({ x: W_ / 2, y: 460, w: W_ + 400, h: 120, d: 26, z: ZW + 4, col: '#6a3a2a', tex: 'planks', tile: 60 }); K.box({ x: W_ / 2, y: 340, w: W_ + 400, h: 10, d: 30, z: ZW + 6, col: VOLT_C3.brass, metal: 0.5 });
  for (let x = 40; x < W_; x += 220) K.box({ x, y: 60, w: 40, h: 40, d: 400, z: -60, col: '#4a2a1e', tex: 'planks' });
  // tall windows with sky
  for (const x of [200, 1000, 1220]) { K.box({ x, y: 320, w: 100, h: 220, d: 10, z: ZW + 6, col: '#9fe0ff', glow: 0.7, rough: 0.1 }); K.box({ x, y: 320, w: 112, h: 10, d: 14, z: ZW + 8, col: VOLT_C3.brass }); K.box({ x, y: 210, w: 6, h: 220, d: 14, z: ZW + 8, col: VOLT_C3.brass }); K.sphere({ x, y: 100, z: ZW + 6, r: 50, sy: 1, sz: 0.1, col: '#9fe0ff', glow: 0.7 }); }
  // banners with the crest
  for (const x of [380, 640, 880]) voltPoster(K, { x, y: 170, z: ZW + 14, w: 70, h: 150, key: 'vbanner', draw(c, w, h) { c.fillStyle = '#e8423a'; c.beginPath(); c.moveTo(0, 0); c.lineTo(w, 0); c.lineTo(w, h); c.lineTo(w / 2, h - 16); c.lineTo(0, h); c.closePath(); c.fill(); c.fillStyle = '#ffd23a'; c.beginPath(); c.moveTo(42, 30); c.lineTo(22, 70); c.lineTo(34, 70); c.lineTo(26, 110); c.lineTo(50, 60); c.lineTo(38, 60); c.closePath(); c.fill(); } });
  // the stage and lectern
  K.box({ x: 760, y: 460, w: 420, h: 24, d: 160, z: -170, col: '#8a4a2a', tex: 'planks', tile: 60 }); K.box({ x: 840, y: 460, w: 56, h: 90, d: 40, z: -46, col: '#6a3a2a', tex: 'planks', tile: 40, r: 3 }); K.box({ x: 840, y: 372, w: 70, h: 8, d: 50, z: -48, col: '#4a2a1e', rx: -0.3 });   // (on the walking line it hid the player up to the chin)
  voltPoster(K, { x: 840, y: 410, z: -25, w: 40, h: 40, alpha: true, key: 'vlect', draw(c, w, h) { voltBurstShape(c, w / 2, h / 2, 18, 10, '#ffd23a'); } });
  // staff board, portrait, trophy case, office door
  voltExitDoor(K, 80, ZW + 16, 'COURTYARD');
  K.box({ x: 300, y: 430, w: 140, h: 190, d: 10, z: ZW + 16, col: '#5a3a2a', tex: 'planks' });
  voltPoster(K, { x: 300, y: 335, z: ZW + 22, w: 124, h: 170, res: 4, key: 'vstaff', draw(c, w, h) { c.fillStyle = '#1e2a3a'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd23a'; c.font = '800 10px Nunito'; c.textAlign = 'center'; c.fillText('STAFF & KEY CARDS', w / 2, 14); c.textAlign = 'left'; c.font = '700 9px Nunito'; [['01', 'Headmaster Gallant'], ['02', 'Coach Thunderclap'], ['03', 'Nurse Patch'], ['04', 'Mr. Tumble'], ['V-07', 'Dir. Kilowatt (visitor)']].forEach(([n, t], i) => { c.fillStyle = '#ffd23a'; c.fillText(n, 8, 38 + i * 24); c.fillStyle = '#fff6e0'; c.fillText(t, 36, 38 + i * 24); }); } });
  K.box({ x: 520, y: 380, w: 140, h: 190, d: 12, z: ZW + 16, col: VOLT_C3.brass, metal: 0.5, r: 3 });
  voltPoster(K, { x: 520, y: 285, z: ZW + 24, w: 120, h: 170, res: 3, key: 'vportrait', draw(c, w, h) { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#7cc4ff'); g.addColorStop(1, '#ffe6b0'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.strokeStyle = '#8a5a3a'; c.lineWidth = 3; c.beginPath(); c.arc(60, 46, 34, 0, TAU); c.stroke(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; c.beginPath(); c.moveTo(60, 46); c.lineTo(60 + Math.cos(a) * 34, 46 + Math.sin(a) * 34); c.stroke(); } c.fillStyle = '#2f5ac8'; rr(c, 44, 96, 32, 46, 6); c.fill(); c.fillStyle = '#e8524a'; c.beginPath(); c.moveTo(44, 100); c.lineTo(20, 160); c.lineTo(60, 150); c.fill(); c.fillStyle = '#f2c9a0'; c.beginPath(); c.arc(60, 88, 11, 0, TAU); c.fill(); c.beginPath(); c.ellipse(60, 99, 8, 5, 0, 0, TAU); c.fill(); for (const x of [34, 86]) { c.fillStyle = '#e8524a'; c.beginPath(); c.arc(x, 78, 9, 0, TAU); c.fill(); c.fillStyle = '#ffd23a'; star(c, x, 78, 5, 2); c.fill(); } } });
  { const x = 1140; K.box({ x, y: 460, w: 140, h: 190, d: 50, z: -220, col: '#4a2a1e', tex: 'planks' }); K.box({ x, y: 450, w: 120, h: 170, d: 4, z: -192, col: '#bfe6ff', opacity: 0.35, rough: 0.05 }); for (let r = 0; r < 3; r++) { K.box({ x, y: 450 - r * 55, w: 120, h: 4, d: 40, z: -220, col: '#6a3a2a' }); for (let i = 0; i < 3; i++) { if (r === 0 && i === 2) continue; K.cyl({ x: x - 40 + i * 40, y: 446 - r * 55, z: -215, r: 8, rt: 12, h: 26, col: VOLT_C3.brass, metal: 0.8, rough: 0.25 }); } } }
  K.box({ x: 1300, y: 460, w: 90, h: 160, d: 12, z: ZW + 16, col: '#5a3a2a', tex: 'planks', tile: 40 }); voltPoster(K, { x: 1300, y: 360, z: ZW + 24, w: 40, h: 26, key: 'v01', draw(c, w, h) { c.fillStyle = VOLT_C3.brass; c.fillRect(0, 0, w, h); c.fillStyle = INK; c.font = '800 16px Nunito'; c.textAlign = 'center'; c.fillText('01', w / 2, 19); } });
  // chandeliers + rug + chair rows at the front
  for (const x of [420, 1000]) { K.rope({ pts: [[x, 40, -60], [x, 110, -60]], r: 1.5, col: '#3a2a1e' }); K.torus({ x, y: 120, z: -60, r: 40, t: 4, col: VOLT_C3.brass, metal: 0.7, rx: Math.PI / 2 }); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; K.sphere({ x: x + Math.cos(a) * 40, y: 110, z: -60 + Math.sin(a) * 40, r: 6, col: '#fff0b0', glow: 2.4, cast: false }); } K.light({ x, y: 130, z: -20, col: '#ffe0a0', int: 1.5, dist: 520 }); }
  K.box({ x: 700, y: 461, w: 900, h: 2, d: 180, z: -60, col: '#b03040', tex: 'carpet', tile: 200 });
  for (let i = 0; i < 9; i++) { const x = 140 + i * 140; K.box({ x, y: 500, w: 70, h: 24, d: 40, z: 250, col: '#6a3a2a', r: 3 }); K.box({ x, y: 476, w: 70, h: 30, d: 8, z: 270, col: '#b03040', r: 3 }); }
  K.motes({ x1: 0, x2: W_, y1: 100, y2: 440, z1: -240, z2: 60, n: 50, kind: 'float', col: '#ffe8b0', size: 5, opacity: 0.5 });
};
for (const n of ['Courtyard', 'Staff Board', 'Portrait', 'Trophy Case', 'Office 01']) voltA('volt_hall', n).model3d = () => { };

// ---------- Training Dome (interior) ----------
SCENES.volt_gym.env3d = { sun: ['#fff2e0', 1.6, [-0.3, 0.8, 0.5]], hemi: ['#d8ecff', '#4a4a6a', 1.1], fog: ['#3a4a6a', 1600, 7000], bloom: [0.55, 0.5, 0.8] };
SCENES.volt_gym.set3d = function (K) {
  const W_ = this.w;
  K.box({ x: W_ / 2, y: 600, w: W_ + 500, h: 760, d: 20, z: -320, col: '#3a5a9a', tex: 'metal', tile: 120 });
  for (let i = 0; i < 9; i++) { const t = K.torus({ x: W_ / 2, y: 540, z: -300, r: 900, t: 8, arc: Math.PI, col: '#e6e0d4', metal: 0.3 }); t.rotation.y = (i - 4) * 0.08; t.position.z = -300 + i * 10; t.scale.y = 0.7; }
  K.box({ x: W_ / 2, y: 30, w: W_ + 500, h: 10, d: 500, z: -100, col: '#9fe0ff', glow: 0.4, opacity: 0.6, cast: false });
  voltExitDoor(K, 80, -304, 'COURTYARD', { col: '#2f5ac8', tex: 'metal' });
  // climbing wall
  K.box({ x: 1180, y: 470, w: 520, h: 470, d: 30, z: -110, col: '#ffe6b0', tex: 'plain' }); for (let i = 0; i < 40; i++) K.sphere({ x: 940 + M3.hsh(i) * 480, y: 440 - M3.hsh(i * 3) * 420, z: -92, r: 6 + M3.hsh(i * 5) * 5, sy: 0.7, col: ['#e8423a', '#2f5ac8', '#5aff8a', '#ff8a2a', '#ff4ad8'][i % 5], ico: 1 });
  for (const [k, x, y] of [['A', 1000, 340], ['B', 1150, 230], ['C', 1000, 120]]) { const t = K.cyl({ x, y: y - 24, z: -94, r: 26, h: 4, col: VOLT_C3.yellow, glow: 0.4, rx: Math.PI / 2 }); t.position.y = -(y - 34); K.when(t, () => !F('volt_bal_' + k) && !F('volt_bell')); const r2 = K.torus({ x, y: y - 34, z: -90, r: 18, t: 3, col: VOLT_C3.red }); K.when(r2, () => !F('volt_bal_' + k) && !F('volt_bell')); }
  // mats, benches, cones, rings
  for (const [x, c] of [[260, '#2f5ac8'], [500, '#e8423a'], [760, '#2f5ac8']]) K.box({ x, y: 462, w: 220, h: 8, d: 200, z: -100, col: c, r: 4 });
  K.box({ x: 150, y: 460, w: 160, h: 40, d: 40, z: -230, col: '#a0623d', tex: 'planks' });
  for (const x of [215, 255, 295]) K.cone({ x, y: 454, z: -56, r: 12, h: 30, col: VOLT_C3.orange });   // on the mat, behind the walk (they stood in front of the Coach's feet)
  K.torus({ x: 700, y: 60, z: -40, r: 26, t: 5, col: VOLT_C3.yellow, metal: 0.6, glow: 0.3 }); K.rope({ pts: [[700, 34, -40], [700, 0, -40]], r: 1.5, col: '#3a2a1e' });
  voltNeon(K, { x: 400, y: 160, z: -300, w: 260, h: 60, text: 'HUSTLE!', col: '#ff4ad8', sub: '— COACH THUNDERCLAP', col2: '#ffe14a' });
  voltPoster(K, { x: 760, y: 220, z: -305, w: 140, h: 110, key: 'vstaticposter', draw(c, w, h) { c.fillStyle = '#fff6e0'; c.fillRect(0, 0, w, h); c.fillStyle = '#2f5ac8'; c.font = '800 12px Sniglet, Nunito'; c.textAlign = 'center'; c.fillText('STATIC CLING 101', w / 2, 16); c.fillStyle = '#ff4ad8'; c.beginPath(); c.ellipse(36, 58, 18, 22, 0, 0, TAU); c.fill(); c.fillStyle = '#c8b090'; c.fillRect(70, 40, 50, 40); c.fillStyle = INK; c.font = '700 9px Nunito'; c.fillText('rub on wool →', 92, 96); c.fillText('– – –', 36, 60); } });
  // balloon rack (bobbing balloons) and the bell
  for (let i = 0; i < 3; i++) { const g = K.group({ x: 0, y: 0, z: 0, dynamic: true }); const x = 600 + (i - 1) * 22; K.sphere({ parent: g, x, y: 330 - i * 8, z: -40 - i * 10, r: 20, sy: 1.2, col: ['#ff4ad8', '#3ae8ff', '#ffe14a'][i], rough: 0.25 }); K.rope({ parent: g, pts: [[x, 354 - i * 8, -40 - i * 10], [620, 420, -40]], r: 0.8, col: '#ffffff' }); K.anim((t) => { g.position.y = Math.sin(t * 1.6 + i) * 6; }); }
  K.box({ x: 620, y: 460, w: 70, h: 50, d: 40, z: -40, col: '#6a4a32' }); K.box({ x: 620, y: 412, w: 120, h: 6, d: 70, z: -40, col: '#c8b090', tex: 'fabric', tile: 20 });   /* (it stuck out across the walk at knee height) */
  K.light({ x: 400, y: 120, z: 40, col: '#fff0d0', int: 1.2, dist: 700 }); K.light({ x: 1100, y: 80, z: 40, col: '#fff0d0', int: 1.4, dist: 700 });
  K.motes({ x1: 0, x2: W_, y1: 80, y2: 440, z1: -300, z2: 60, n: 50, kind: 'float', col: '#fff4d0', size: 5, opacity: 0.45 });
};
voltA('volt_gym', 'Balloon Rack').model3d = () => { };
voltA('volt_gym', 'Courtyard').model3d = () => { };
for (const k of ['A', 'B', 'C']) voltA('volt_gym', 'Wall Target ' + k).model3d = () => { };
voltA('volt_gym', 'The Bell').model3d = (K) => { K.box({ x: 0, y: -120, w: 60, h: 8, d: 8, col: VOLT_C3.navy }); K.cyl({ x: 0, y: -112, r: 3, h: 12, col: VOLT_C3.navy }); const g = K.group({ x: 0, y: -100, z: 0, dynamic: true }); K.lathe({ parent: g, pts: [[0, 0], [10, 0], [14, 12], [18, 40], [30, 58], [0, 58]], col: VOLT_C3.brass, metal: 0.85, rough: 0.25, seg: 24 }); K.sphere({ parent: g, x: 0, y: 62, r: 6, col: '#8a6a3a', metal: 0.6 }); return (t) => { g.rotation.z = F('volt_bell') ? Math.sin(t * 3) * 0.08 : 0; }; };

// ---------- Harbor Street ----------
SCENES.volt_harbor.key3d = () => (voltCaught('sogg') ? 'dry' : 'wet') + (F('volt_sogg_flump') ? 'f' : '');
SCENES.volt_harbor.set3d = function (K) {
  const W_ = this.w, wet = !voltCaught('sogg');
  voltSky(K, { sunX: 160, sunY: 80 }); voltSea(K, { y: 520, z2: -560 }); voltSkyline(K, { w: W_, x1: 400, zMid: -2300, mx1: 700, seed: 7 });
  voltBottle3d(K, { x: 800, y: -20, z: -2400, s: 1.15, fixed: () => F('volt_boss_won') }); voltPlantFar(K, 1800, -2800, 0.9);
  // sea wall with railing
  K.box({ x: W_ / 2, y: 520, w: W_ + 800, h: 70, d: 30, z: -470, col: '#b8b0a0', tex: 'stone', tile: 60 }); for (let x = -300; x < W_ + 300; x += 40) K.cyl({ x, y: 450, z: -470, r: 2.5, h: 40, col: '#2a3a6a' }); K.box({ x: W_ / 2, y: 410, w: W_ + 800, h: 5, d: 6, z: -470, col: '#2a3a6a' });
  K.boat({ x: 300, y: 520, z: -760, w: 240, col: '#ffd23a', sail: '#fff6e0' }); K.boat({ x: 1400, y: 520, z: -900, w: 200, col: '#3a8ac8', mast: false, cabin: '#f4ead8' });
  // shopfronts at both ends
  voltBldg(K, { x: 200, w: 340, h: 300, z: -300, col: '#7fb6d8', rows: 2, cols: 5, base: 150, top: 'water', neon: { x: 200, y: 280, w: 200, h: 40, text: 'FISH MARKET', col: '#3ae8ff' } });
  K.box({ x: 200, y: 460, w: 260, h: 110, d: 8, z: -214, col: '#2a2440' }); for (let i = 0; i < 5; i++) K.box({ x: 120 + i * 40, y: 356, w: 40, h: 10, d: 60, z: -190, col: i % 2 ? '#fff6e0' : '#3a8ac8', rx: 0.3 });
  voltBldg(K, { x: 1900, w: 360, h: 340, z: -300, col: '#e8a87c', tex: 'brick', tile: 80, rows: 2, cols: 5, base: 170, neon: { x: 1900, y: 300, w: 200, h: 40, text: 'BOAT REPAIR', col: '#ff8a2a' } });
  // the Spongetastic billboard and the giant sponge
  for (const x of [1520, 2020]) K.box({ x, y: 460, w: 16, h: 420, d: 16, z: -200, col: '#5a6274', metal: 0.4 });
  K.box({ x: 1770, y: 250, w: 520, h: 210, d: 12, z: -200, col: '#ffffff' });
  voltPoster(K, { x: 1770, y: 145, z: -193, w: 500, h: 196, key: 'vsponge', draw(c, w, h) { c.fillStyle = '#3ae8ff'; c.fillRect(0, 0, w, h); voltHalftone(c, w, h, 'rgba(255,255,255,.35)', 10); voltBurstShape(c, 66, 62, 56, 14, '#ffe14a'); c.fillStyle = INK; c.font = '800 18px Sniglet, Nunito'; c.textAlign = 'center'; c.fillText('NEW!', 66, 69); c.font = '800 46px Sniglet, Nunito'; c.lineWidth = 7; c.strokeStyle = INK; c.strokeText('SPONGETASTIC!', 262, 142); c.fillStyle = '#ffe14a'; c.fillText('SPONGETASTIC!', 262, 142); c.font = '800 22px Sniglet, Nunito'; c.fillStyle = '#fff'; c.strokeText('SOAKS UP ANYTHING!', 262, 180); c.fillText('SOAKS UP ANYTHING!', 262, 180); } });   // the words sit low and left on the board: the giant sponge hangs in front of its top right
  const sponge = K.group({ x: 1760, y: 150, z: -20, dynamic: true });
  K.into(sponge, () => { K.box({ x: 0, y: 0, w: 230, h: 110, d: 110, col: '#ffd23a', r: 18, rough: 0.95 }); K.box({ x: 0, y: -110, w: 232, h: 24, d: 112, col: '#3aa84a', r: 8 }); for (let i = 0; i < 26; i++) K.sphere({ x: -100 + M3.hsh(i) * 200, y: -10 - M3.hsh(i * 3) * 90, z: 56, r: 4 + M3.hsh(i * 7) * 5, sz: 0.3, col: '#c89a1a' }); }); M3.bake(sponge);
  if (!wet) { sponge.position.set(1760, -460, -20); sponge.scale.set(1.1, 0.7, 1); }
  else for (const [ax, ay] of [[1000, 300], [1185, 200], [1385, 90]]) { const r = K.rope({ pts: [[ax, ay, -14], [(ax + 1650) / 2, (ay + 40) / 2, -18], [1650, 50, -20]], r: 2.5, col: '#c9a46a' }); K.when(r, () => !F('volt_strap' + ([1000, 1185, 1385].indexOf(ax) + 1)) && !VOLT.sponge); }
  // scaffold poles under the strap platforms
  for (const p of this.plats.filter((q) => q.s === 'metal')) for (const x of [p.x + 8, p.x + p.w - 8]) K.cyl({ x, y: 560, z: -40, r: 4, h: 560 - p.y, col: '#5a6274', metal: 0.5 });
  // the flood
  if (wet) { K.water({ x1: 520, x2: 1540, y: 470, z1: -460, z2: 150, col: '#3fa6e0', amp: 3, deep: '#1a5a8a' }); K.motes({ x1: 560, x2: 1500, y1: 440, y2: 470, z1: -400, z2: 120, n: 60, kind: 'float', col: '#ffffff', size: 6, opacity: 0.6 }); for (const x of [380, 1640]) { K.cyl({ x, y: 460, z: -120, r: 14, h: 40, col: VOLT_C3.red }); K.motes({ x1: x - 10, x2: x + 10, y1: 260, y2: 420, z1: -130, z2: -110, n: 40, kind: 'rise', size: 14, col: '#cfeeff', opacity: 0.8 }); }
    K.box({ x: 655, y: 470, w: 150, h: 60, d: 90, z: 0, col: '#e8423a', r: 10, metal: 0.3 }); }
  else { for (const [x, z] of [[700, -60], [1100, 40], [1350, -200]]) K.cyl({ x, y: 461, z, r: 40 + M3.hsh(x) * 30, h: 1, col: '#4ab0e8', rough: 0.05, metal: 0.3 }); }
  voltLamp(K, 440, -150, { light: true }); voltLamp(K, 1690, -150, { light: true });   // (the second one stood in front of the walk, across whoever talked to the Captain)
  voltBollards(K, 60, 520, 110, 460, 150);
  K.motes({ x1: 0, x2: W_, y1: 120, y2: 440, z1: -500, z2: 60, n: 30, kind: 'float', col: '#fff4d0', size: 5, opacity: 0.4 });
  this.tick3d = (t, dt) => { if (VOLT.sponge > 0 && wet) { VOLT.sponge = Math.min(1, VOLT.sponge + dt * 2.2); const u = VOLT.sponge; sponge.position.y = -(150 + (460 - 150) * u * u); if (u >= 1) sponge.scale.set(1.1, 0.7, 1); } };
};
for (const k of [1, 2, 3]) voltA('volt_harbor', 'Billboard Strap ' + k).model3d = (K) => { K.torus({ x: 0, y: -20, r: 12, t: 4, col: '#c9a46a' }); K.box({ x: 0, y: 0, w: 20, h: 10, d: 20, col: '#5a6274', metal: 0.5 }); K.glow({ x: 0, y: -24, r: 30, col: '#ffe14a', opacity: 0.6, pulse: 4 }); };
voltA('volt_harbor', 'Harbor Sign').model3d = (K) => { K.sign({ x: 0, y: 0, z: -20, w: 120, h: 46, postH: 70, text: 'HARBOR ST.', col: '#3a6ad8', ink: '#ffffff' }); };
voltA('volt_harbor', 'Sogg Tank').model3d = (K) => { const g = K.group({ x: -22, y: 0, z: -24, dynamic: true }); K.cyl({ parent: g, x: 0, y: -40, r: 24, h: 80, col: '#7fd6ff', metal: 0.4, rough: 0.2 }); K.sphere({ parent: g, x: 0, y: -120, r: 24, col: '#7fd6ff', metal: 0.4 }); K.torus({ parent: g, x: 0, y: -70, r: 25, t: 3, col: VOLT_C3.brass, metal: 0.7, rx: Math.PI / 2 }); K.rope({ parent: g, pts: [[0, -60, 20], [-30, -40, 40], [-60, -70, 40]], r: 5, col: '#2a5a7a' }); K.cyl({ parent: g, x: -64, y: -64, z: 40, r: 7, h: 30, col: VOLT_C3.brass, metal: 0.7, rz: Math.PI / 2 }); K.motes({ x1: -110, x2: -70, y1: -110, y2: -60, z1: 30, z2: 50, n: 20, kind: 'float', col: '#cfeeff', size: 10, opacity: 0.8 }); return () => { }; };

// ---------- Tram Yard ----------
SCENES.volt_tramyard.key3d = () => (voltCaught('stat') ? 'c' : 'f') + (F('volt_rod_planted') ? 'r' : '');
SCENES.volt_tramyard.set3d = function (K) {
  const W_ = this.w, caught = voltCaught('stat');
  voltSky(K, { sunX: 700, sunY: 70 }); voltSkyline(K, { w: W_, zMid: -2000, seed: 3 });
  // depot shed
  K.box({ x: 900, y: 460, w: 1300, h: 300, d: 240, z: -720, col: '#c8604a', tex: 'brick', tile: 80 }); K.box({ x: 900, y: 160, w: 1330, h: 20, d: 260, z: -720, col: '#2a3a6a' });
  for (let i = 0; i < 4; i++) { const x = 420 + i * 320; const pts = []; for (let k = 0; k <= 12; k++) { const a = Math.PI * k / 12; pts.push([x - Math.cos(a) * 110, 300 - Math.sin(a) * 70]); } pts.push([x + 110, 460], [x - 110, 460]); K.extrude({ pts, d: 8, z: -596, col: '#1e1a30' }); }
  voltNeon(K, { x: 900, y: 112, z: -600, w: 380, h: 50, text: 'VOLT CITY TRAMWAYS', col: '#ff8a2a', sub: 'SINCE 1899', col2: '#ffe14a' });   // on the roof edge (on the wall, the crane's magnet hung in front of it)
  // rails + catenary
  for (const z of [-200, -150, 20, 70]) K.box({ x: W_ / 2, y: 462, w: W_ + 600, h: 4, d: 6, z, col: VOLT_C3.steel, metal: 0.85, rough: 0.3 });
  for (let x = -200; x < W_ + 200; x += 46) K.box({ x, y: 461, w: 16, h: 2, d: 140, z: -175, col: '#5a4a3a' });
  for (const x of [150, 900, 1650]) { K.cyl({ x, y: 460, z: -280, r: 6, h: 300, col: '#2a3a6a', metal: 0.5 }); K.box({ x: x + 60, y: 170, w: 130, h: 6, d: 6, z: -280, col: '#2a3a6a' }); }
  K.rope({ pts: [[-200, 175, -200], [900, 186, -200], [2100, 175, -200]], r: 1.4, col: '#2a2838' });
  // the two parked trams (their roofs are platforms)
  const tram = (x1, x2, col) => { const w = x2 - x1, x = (x1 + x2) / 2; K.box({ x, y: 440, w, h: 140, d: 110, z: -60, col, r: 14 }); K.box({ x, y: 376, w: w - 20, h: 50, d: 112, z: -60, col: '#fff6e0', r: 6 }); voltWins(K, { x, w: w - 40, y: 370, h: 40, z: -3, cols: Math.round(w / 50), rows: 1, seed: x, lit: 0.7, fh: 0.8 }); for (const k of [-1, 1]) { const wh = K.cyl({ x: x + k * w * 0.32, y: 0, r: 20, h: 12, col: '#2a2838', metal: 0.5 }); wh.rotation.x = Math.PI / 2; wh.position.set(x + k * w * 0.32, -444, 0); } K.box({ x, y: 300, w: 60, h: 8, d: 40, z: -60, col: '#2a2838' }); const p1 = K.box({ x: x - 10, y: 296, w: 4, h: 70, d: 4, z: -60, col: '#2a2838' }); p1.rotation.z = 0.5; K.box({ x: x - 34, y: 182, w: 40, h: 4, d: 30, z: -60, col: '#2a2838' }); voltPoster(K, { x: x + w * 0.3, y: 313, z: -2.4, w: 88, h: 20, key: 'vtramno' + x, draw(c, w2, h2) { const t = x < 1000 ? '7 HARBOR' : '9 VOLTWORKS'; c.fillStyle = '#ffe14a'; c.fillRect(0, 0, w2, h2); c.fillStyle = INK; voltFitText(c, t, w2, 14); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, w2 / 2, h2 / 2 + 1); } }); };   // on the body above the windows (it lay in the window band and was half swallowed)
  tram(300, 560, '#e8423a'); tram(1440, 1740, '#2f5ac8');
  // the scrap crane with its giant magnet
  K.box({ x: 1180, y: 460, w: 40, h: 380, d: 40, z: -420, col: VOLT_C3.yellow, metal: 0.3 }); K.box({ x: 1060, y: 80, w: 320, h: 24, d: 30, z: -420, col: VOLT_C3.yellow, metal: 0.3 }); K.rope({ pts: [[940, 80, -420], [940, 190, -420]], r: 2, col: '#2a2838' });
  K.cyl({ x: 940, y: 230, z: -420, r: 50, h: 36, col: '#e8423a', metal: 0.4 }); for (let i = 0; i < 6; i++) K.box({ x: 910 + i * 12, y: 250 + (i % 2) * 6, w: 10, h: 22, d: 30, z: -420, col: '#7a7a8a', metal: 0.6, rz: (i - 3) * 0.2 });
  // junk pile, magnet sign, earth stake
  { const g = K.group({ x: 820, y: 460, z: -80 }); K.sphere({ parent: g, x: 0, y: 0, r: 70, sy: 0.55, col: '#6a6458', ico: 1, flat: true }); for (let i = 0; i < 14; i++) { const m = K.cyl({ parent: g, x: (M3.hsh(i) - 0.5) * 110, y: -10 - M3.hsh(i * 3) * 30, z: (M3.hsh(i * 7) - 0.5) * 40, r: 4 + M3.hsh(i * 2) * 3, h: 50 + M3.hsh(i * 5) * 40, col: ['#d9822a', '#a8b4c8', '#a0703a', '#4ad8d0', '#2a2a2a', '#ff4ad8'][i % 6], metal: 0.4 }); m.rotation.z = M3.hsh(i * 9) * 3; } const tb = K.torus({ parent: g, x: 20, y: -46, r: 16, t: 5, col: VOLT_C3.brass, metal: 0.8 }); tb.rotation.x = 1; K.sphere({ parent: g, x: -30, y: -40, r: 9, col: '#ffd23a' }); }
  K.sign({ x: 640, y: 460, z: -40, w: 120, h: 70, postH: 50, text: 'MAGNETS!', col: '#ffd23a', ink: '#1e1a30' });
  voltPoster(K, { x: 640, y: 380, z: -35, w: 110, h: 60, key: 'vmagsign', draw(c, w, h) { c.fillStyle = '#ffd23a'; c.fillRect(0, 0, w, h); c.fillStyle = INK; c.font = '800 9px Nunito'; c.textAlign = 'left'; c.fillText('PULLS: iron ✔ steel ✔', 6, 16); c.fillText('NOT: copper ✘', 6, 32); c.fillText('aluminium ✘ brass ✘', 6, 46); } });
  if (!caught) { K.cyl({ x: 1250, y: 460, z: -10, r: 6, h: 40, col: VOLT_C3.copper, metal: 0.8, rough: 0.3 }); K.box({ x: 1250, y: 424, w: 22, h: 10, d: 16, z: -10, col: VOLT_C3.steel, metal: 0.7 }); K.box({ x: 1270, y: 440, w: 30, h: 16, d: 3, z: 0, col: '#5aff8a' }); }
  // the grounding rod (yanked by Lady Static)
  const rod = K.group({ x: 1250, y: 420, z: -10, dynamic: true }); K.into(rod, () => { K.cyl({ x: 0, y: 0, r: 5, h: 170, col: VOLT_C3.steel, metal: 0.8, rough: 0.3 }); }); K.when(rod, () => F('volt_rod_planted') && !caught);
  const wire = K.rope({ pts: [[1250, 424, -6], [1262, 440, 4], [1255, 458, 2], [1250, 460, -10]], r: 2, col: VOLT_C3.copper }); K.when(wire, () => F('volt_rod_planted') && !caught);
  this.tick3d = (t, dt) => { if (VOLT.rodYank > 0) { VOLT.rodYank = Math.min(1, VOLT.rodYank + dt * 2.5); const u = VOLT.rodYank; rod.position.set(1250 + (1600 - 1250) * u, -(420 - 200 * u - Math.sin(u * Math.PI) * 60), -10); rod.rotation.z = -u * 1.2; } };
  voltLamp(K, 200, -150, { light: true }); voltLamp(K, 1350, -150, { light: true });
  voltExitGate(K, 60, -80, '← PLAZA', { col: '#e8423a', metal: 0.3 });
  K.sign({ x: 1840, y: 460, z: -70, w: 132, h: 40, postH: 104, text: '9 → VOLTWORKS', col: '#2f5ac8', ink: '#ffe14a' });
  K.motes({ x1: 0, x2: W_, y1: 120, y2: 440, z1: -500, z2: 60, n: 30, kind: 'float', col: '#fff4d0', size: 5, opacity: 0.4 });
};
for (const n of ['Plaza Gate', 'Magnet Sign', 'Junk Pile', 'Earth Stake']) voltA('volt_tramyard', n).model3d = () => { };
voltA('volt_tramyard', 'Static Hair').model3d = (K) => {
  const g = K.group({ x: 0, y: -100, z: -16, dynamic: true }); const puffs = [];
  for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; puffs.push(K.sphere({ parent: g, x: Math.cos(a) * 46, y: Math.sin(a) * 40 - 20, z: (i % 2) * 10 - 6, r: 22 + (i % 3) * 5, col: i % 2 ? '#c86aff' : '#a84ae8', rough: 0.6, glow: 0.12 })); }
  K.glow({ parent: g, x: 0, y: -20, r: 120, col: '#c86aff', opacity: 0.55, pulse: 6 });
  const lids = [0, 1, 2].map((i) => K.cyl({ parent: g, x: 0, y: 0, r: 16, h: 4, col: '#a8b4c8', metal: 0.7, rough: 0.3 }));
  const arc = voltBolt3d(K, { n: 5, col: '#f0d8ff', glow: '#c86aff', glowR: 30 });
  return (t, dt) => { g.rotation.z = Math.sin(t * 2) * 0.05; puffs.forEach((p, i) => { const s = 1 + Math.sin(t * 5 + i) * 0.06; p.scale.setScalar((22 + (i % 3) * 5) * s); }); lids.forEach((l, i) => { const a = t * 1.5 + i * 2.1; l.position.set(Math.cos(a) * 110, -(-10 + Math.sin(a) * 50), Math.sin(a) * 50); l.rotation.x = t * 3 + i; }); if (Math.random() < 0.15) { const a = Math.random() * TAU; arc.aim(Math.cos(a) * 40, -120 + Math.sin(a) * 30, -10, Math.cos(a) * 120, -120 + Math.sin(a) * 90, 0, 1.6, 20); } else if (Math.random() < 0.3) arc.hide(); };
};

// ---------- The Rooftops ----------
function voltRoofFronts(K, sc, o = {}) {
  for (const [x1, x2, y] of sc.grounds) {
    const w = x2 - x1, col = VOLT_B3[(x1 / 100 | 0) % VOLT_B3.length];
    K.box({ x: (x1 + x2) / 2, y: 1000, w: w - 4, h: 1000 - y - 12, d: 6, z: 122, col, tex: o.tex || 'brick', tile: 90 });
    voltWins(K, { x: (x1 + x2) / 2, w: w - 60, y: y + 300, h: 260, z: 126, cols: Math.max(2, Math.round(w / 90)), rows: 3, seed: x1, lit: o.lit ?? 0.35 });
    K.box({ x: (x1 + x2) / 2, y: y + 4, w: w + 6, h: 16, d: 12, z: 120, col: '#e6dcc8', cast: false });
    for (const x of [x1 + 14, x2 - 14]) K.box({ x, y, w: 10, h: 26, d: 300, z: -40, col: '#e6dcc8' });
    if (w > 300) for (let x = x1 + 80; x < x2 - 60; x += 220) { K.box({ x, y, w: 50, h: 46, d: 40, z: -150, col: '#c8604a', tex: 'brick', tile: 40 }); K.box({ x, y: y - 46, w: 58, h: 8, d: 48, z: -150, col: '#4a4a5a' }); }
  }
}
SCENES.volt_roofs.set3d = function (K) {
  const W_ = this.w;
  voltSky(K, { sunX: 820, sunY: 80 }); voltSkyline(K, { w: W_, zMid: -1500, seed: 4 });
  voltBottle3d(K, { x: 900, y: -60, z: -2600, s: 1.1, fixed: () => F('volt_boss_won') });
  voltRoofFronts(K, this);
  // the top of the fire-escape ladder and its sign (the way back down to the plaza)
  for (const k of [-1, 1]) K.cyl({ x: 70 + k * 16, y: 470, z: -176, r: 3, h: 78, col: '#2a2f44', metal: 0.5 });
  K.torus({ x: 70, y: 392, z: -176, r: 16, t: 3, arc: Math.PI, col: '#2a2f44', metal: 0.5 });
  for (let i = 0; i < 3; i++) K.box({ x: 70, y: 450 - i * 18, w: 30, h: 3, d: 3, z: -176, col: '#2a2f44' });
  K.sign({ x: 70, y: 460, z: -150, w: 96, h: 30, postH: 30, text: 'PLAZA ↓', col: '#2f5ac8', ink: '#ffe14a' });
  // pigeon coop
  { const g = K.group({ x: 260, y: 460, z: -70 }); K.box({ parent: g, x: 0, y: 0, w: 150, h: 110, d: 90, col: '#c98a5a', tex: 'planks', tile: 40 }); K.roof({ parent: g, x: 0, y: -110, w: 150, h: 40, d: 90, col: '#6a4a32' }); for (let r = 0; r < 2; r++) for (let i = 0; i < 3; i++) K.cyl({ parent: g, x: -44 + i * 44, y: -30 - r * 40, z: 46, r: 12, h: 3, col: '#1e1a30', rx: Math.PI / 2 });
    K.picture({ parent: g, x: 0, y: -94, z: 47, w: 110, h: 18, res: 3, key: 'vcoop', draw(c, w, h) { c.fillStyle = '#fff6e0'; c.fillRect(0, 0, w, h); c.fillStyle = INK; c.font = '800 11px Nunito'; c.textAlign = 'center'; c.fillText('PIGEON POST', w / 2, 13); } }); }
  // the notebook on a crate
  K.box({ x: 840, y: 400, w: 50, h: 34, d: 40, z: -30, col: '#b9824e', tex: 'planks', tile: 30 }); K.box({ x: 840, y: 366, w: 30, h: 4, d: 22, z: -30, col: '#9b4ad8' });
  // water tower (its catwalk is a platform)
  K.cyl({ x: 1315, y: 200, z: -70, r: 60, h: 130, col: '#a0703a', tex: 'planks', tile: 40 }); K.cone({ x: 1315, y: 70, z: -70, r: 66, h: 40, col: '#6a4a32' }); for (const x of [1265, 1365]) K.box({ x, y: 330, w: 8, h: 130, d: 8, z: -70, col: '#5a4a3a' });
  { const nest = K.group({ x: 1315, y: 200, z: -10 }); K.torus({ parent: nest, x: 0, y: -6, r: 14, t: 5, col: '#8a6a3a', rx: Math.PI / 2 }); }
  // antenna mast
  K.cyl({ x: 1560, y: 330, z: -20, r: 5, h: 210, col: '#cfd6e4', metal: 0.6 }); K.cyl({ x: 1560, y: 120, z: -20, r: 3, h: 90, col: '#cfd6e4', metal: 0.6 }); K.sphere({ x: 1560, y: 28, z: -20, r: 6, col: '#ff3a3a', glow: 2.5 });
  // the clock tower (the Baron's perch)
  K.box({ x: 1960, y: 460, w: 380, h: 640, d: 160, z: -190, col: '#d8c4a8', tex: 'stone', tile: 90 }); K.cone({ x: 1960, y: -180, z: -190, r: 260, h: 140, seg: 4, ry: Math.PI / 4, col: '#2f5ac8' });
  K.cyl({ x: 1960, y: 20, z: -100, r: 70, h: 10, col: VOLT_C3.brass, metal: 0.7, rx: Math.PI / 2 });
  voltPoster(K, { x: 1960, y: 20, z: -94, w: 128, h: 128, key: 'vclock', draw(c, w, h) { c.fillStyle = '#fff8ea'; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 2, 0, TAU); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; c.beginPath(); c.moveTo(w / 2 + Math.cos(a) * 50, h / 2 + Math.sin(a) * 50); c.lineTo(w / 2 + Math.cos(a) * 58, h / 2 + Math.sin(a) * 58); c.stroke(); } c.lineWidth = 5; c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2 + 30, h / 2 - 20); c.moveTo(w / 2, h / 2); c.lineTo(w / 2 - 6, h / 2 - 44); c.stroke(); } });
  // the alleys between buildings (dark, with laundry lines)
  for (const [a, b] of [[430, 560], [980, 1110], [1500, 1640]]) { K.rope({ pts: [[a, 380, -100], [(a + b) / 2, 410, -100], [b, 370, -100]], r: 1, col: '#fff6e0' }); for (let i = 0; i < 3; i++) K.box({ x: a + 30 + i * 30, y: 420, w: 18, h: 26, d: 2, z: -100, col: ['#ff4ad8', '#3ae8ff', '#ffe14a'][i] }); }
  voltNeon(K, { x: 760, y: 200, z: -420, w: 200, h: 50, text: 'POW! PIZZA', col: '#ff4ad8' }); voltNeon(K, { x: 1010, y: 200, z: -420, w: 220, h: 50, text: 'HERO SUPPLY', col: '#3ae8ff' });   // over the alley, beside POW! PIZZA (it hung behind a chimney and a water-tower leg and read "O SUPPLY")
  K.motes({ x1: 0, x2: W_, y1: 60, y2: 440, z1: -400, z2: 60, n: 40, kind: 'float', col: '#fff4d0', size: 5, opacity: 0.45 });
};
for (const n of ['Fire Escape', 'Pigeon Coop', 'Fancy Notebook']) voltA('volt_roofs', n).model3d = () => { };
voltA('volt_roofs', 'Baron Chair').model3d = (K, a) => {
  const g = K.group({ x: 0, y: 0, z: 0, dynamic: true }); const birds = [];
  K.into(g, () => { K.box({ x: 0, y: 6, w: 70, h: 26, d: 50, col: '#b0303a', r: 8 }); K.box({ x: 0, y: -20, w: 70, h: 60, d: 14, z: -24, col: '#b0303a', r: 8 }); for (const k of [-1, 1]) K.box({ x: k * 36, y: -2, w: 12, h: 34, d: 50, col: '#8a2030', r: 5 }); K.box({ x: 0, y: 20, w: 72, h: 6, d: 52, col: VOLT_C3.brass, metal: 0.7 });
    for (const [x, z] of [[-34, -20], [34, -20], [-34, 20], [34, 20]]) K.rope({ pts: [[x, -4, z], [x * 0.6, -60, z * 0.6], [x * 0.3, -150, z * 0.3]], r: 1, col: '#fff6e0' }); });
  K.into(g, () => { }); M3.bake(g); for (let i = 0; i < 5; i++) birds.push(voltPigeon(K, g, (M3.hsh(i) - 0.5) * 120, -160 - M3.hsh(i * 3) * 60, (M3.hsh(i * 5) - 0.5) * 80, 1));
  return (t) => { birds.forEach((b, i) => { b.flap(t + i * 0.3); b.g.position.y = -(-160 - M3.hsh(i * 3) * 60) + Math.sin(t * 4 + i) * 6; }); g.rotation.z = Math.sin(t * 1.3) * 0.06; };
};
{ const hz = SCENES.volt_roofs.hazards; SCENES.volt_roofs.hazards = function () { const list = hz.call(this); for (const h of list) if (h.pigeon) h.model3d = (K, hh) => { const p = voltPigeon(K, undefined, 0, 0, 0, 1.6); return (t) => { p.flap(VOLT.snooze > 0 ? 0 : t); p.g.scale.x = 1.6 * (hh.f || 1); p.g.rotation.z = VOLT.snooze > 0 ? 0.5 : 0; }; }; return list; }; }
{ const u = SCENES.volt_roofs.update; SCENES.volt_roofs.update = function (dt) { u.call(this, dt); const b = voltA('volt_roofs', VOLT_N.baron), c = voltA('volt_roofs', 'Baron Chair'); if (VOLT.baronFly > 0) { VOLT.baronFly = Math.min(1, VOLT.baronFly + dt * 0.42); const k = VOLT.baronFly; b.x = c.x = 1990 + (300 - 1990) * k; b.y = c.y = 220 - Math.sin(k * Math.PI) * 140 + k * 130; } else if (!voltCaught('baron')) { b.x = c.x = 1990; b.y = c.y = 220 + Math.sin(T * 1.5) * 8; } }; }

// ---------- Bayside Park ----------
SCENES.volt_park.set3d = function (K) {
  const W_ = this.w, caught = voltCaught('gloop');
  voltSky(K, { sunX: 400, sunY: 60 }); voltSea(K, { y: 510, z2: -620 }); voltSkyline(K, { w: W_, x1: 800, zMid: -2300, mx1: 1200, seed: 6 });
  voltBottle3d(K, { x: 700, y: -30, z: -2500, s: 1.15, fixed: () => F('volt_boss_won') });
  K.box({ x: W_ / 2, y: 520, w: W_ + 800, h: 60, d: 30, z: -560, col: '#d8d0c0', tex: 'stone', tile: 60 }); for (let x = -300; x < W_ + 300; x += 50) K.cyl({ x, y: 460, z: -560, r: 3, h: 46, col: '#2a3a6a' }); K.box({ x: W_ / 2, y: 414, w: W_ + 800, h: 5, d: 6, z: -560, col: '#2a3a6a' });
  for (const [x, z, s, c] of [[100, -420, 1.1, '#5aa84a'], [520, -460, 0.9, '#6cc26a'], [1000, -430, 1.2, '#4f9a48'], [1550, -470, 1, '#5aa84a'], [2150, -420, 1.1, '#6cc26a']]) K.tree({ x, y: 460, z, s, col: c });
  // the tree with the climbable branch
  K.cyl({ x: 1320, y: 460, z: -40, r: 26, rt: 18, h: 300, col: '#7a5236', tex: 'bark' }); for (let i = 0; i < 6; i++) K.sphere({ x: 1260 + M3.hsh(i) * 140, y: 120 - M3.hsh(i * 3) * 60, z: -60 + M3.hsh(i * 7) * 30, r: 50 + M3.hsh(i * 5) * 20, col: ['#4f9a48', '#5aa84a', '#6cc26a'][i % 3], ico: 2, tex: 'leaves' });
  // bandstand
  { const x = 1950, z = -330; K.cyl({ x, y: 460, z, r: 140, h: 24, col: '#f4ead8' }); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; K.cyl({ x: x + Math.cos(a) * 120, y: 436, z: z + Math.sin(a) * 120, r: 5, h: 180, col: '#fffaf0' }); } K.cone({ x, y: 256, z, r: 160, h: 80, seg: 8, col: VOLT_C3.red }); K.sphere({ x, y: 176, z, r: 10, col: VOLT_C3.yellow, metal: 0.6 }); }
  // the fountain + benches + lamps + flowers
  K.cyl({ x: 300, y: 460, z: -88, r: 70, h: 26, col: '#d8d0c0', tex: 'stone' }); K.cyl({ x: 300, y: 438, z: -88, r: 60, h: 3, col: '#4ab0e8', rough: 0.05, metal: 0.2 }); K.cyl({ x: 300, y: 440, z: -88, r: 12, h: 50, col: '#d8d0c0' }); K.motes({ x1: 280, x2: 320, y1: 340, y2: 430, z1: -98, z2: -78, n: 30, kind: 'rise', size: 9, col: '#cfeeff', opacity: 0.7 });
  for (const x of [200, 1100, 2080]) { for (let i = 0; i < 3; i++) K.box({ x, y: 430 + i * 6, w: 110, h: 5, d: 30 - i * 6, z: -200 + i * 8, col: '#a0623d', r: 2 }); for (const k of [-1, 1]) K.box({ x: x + k * 50, y: 460, w: 6, h: 36, d: 30, z: -200, col: '#2a2f44' }); }
  for (const x of [80, 640, 1460, 1800]) K.bush({ x, y: 460, z: 120, s: 0.8, col: '#4f9a48', flowers: ['#ff8fb8', '#ffe14a', '#c86aff'][x % 3] });
  voltLamp(K, 450, -150, { light: true }); voltLamp(K, 1250, -150, { light: true });
  // the ice-cream truck (Mister Frostbyte)
  { const g = K.group({ x: 760, y: 460, z: -110 });
    K.box({ parent: g, x: -10, y: -22, w: 210, h: 130, d: 110, col: '#9fe0ff', r: 16 }); K.box({ parent: g, x: 108, y: -22, w: 60, h: 90, d: 106, col: '#9fe0ff', r: 14 }); K.box({ parent: g, x: 120, y: -70, w: 30, h: 36, d: 108, col: '#cfeeff', glow: 0.2, rough: 0.1 });
    K.box({ parent: g, x: -10, y: -60, w: 130, h: 60, d: 4, z: 56, col: '#2a2440' }); for (let i = 0; i < 6; i++) K.box({ parent: g, x: -70 + i * 24, y: -122, w: 24, h: 10, d: 30, z: 66, col: i % 2 ? '#fff6e0' : '#ff8fb8', rx: 0.4 });
    for (const k of [-1, 1]) { const wh = K.cyl({ parent: g, x: k * 70, y: 0, r: 22, h: 14, col: '#2a2838' }); wh.rotation.x = Math.PI / 2; wh.position.set(k * 70, 0, 52); }
    K.cone({ parent: g, x: -10, y: -152, r: 20, h: 50, col: '#d9a25a', rx: Math.PI }); K.sphere({ parent: g, x: -10, y: -206, r: 24, col: '#ff8fb8' }); K.sphere({ parent: g, x: -10, y: -230, r: 18, col: '#fff6e0' });
    K.picture({ parent: g, x: -10, y: -160, z: 56, w: 176, h: 26, res: 3, key: 'vfrost', draw(c, w, h) { c.fillStyle = '#ff8fb8'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; voltFitText(c, 'MISTER FROSTBYTE', w - 8, 16); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('MISTER FROSTBYTE', w / 2, h / 2 + 1); } });
    const fz = K.box({ parent: g, x: 60, y: -40, w: 30, h: 30, d: 4, z: 56, col: F('volt_truck_fixed') ? '#bff4ff' : '#4a5a7a', glow: F('volt_truck_fixed') ? 1.2 : 0 }); }
  // slime puddles + the bouncy slime blob + Gloopzilla’s mess
  if (!caught) { for (const [a, b] of [[1000, 1100], [1360, 1470]]) K.cyl({ x: (a + b) / 2, y: 461, z: -20, r: (b - a) / 2 + 10, h: 2, col: VOLT_C3.slime, rough: 0.1, glow: 0.15 }); for (let i = 0; i < 4; i++) { const b = K.box({ x: 1500 + i * 60, y: 460, w: 90, h: 8, d: 30, z: -240 + i * 30, col: '#a0623d' }); b.rotation.z = (i - 1.5) * 0.4; } }
  K.motes({ x1: 0, x2: W_, y1: 120, y2: 440, z1: -500, z2: 60, n: 40, kind: 'float', col: '#fff4d0', size: 5, opacity: 0.45 });
};
for (const n of ['Ice Cream Truck', 'Park Fountain']) voltA('volt_park', n).model3d = () => { };
voltA('volt_park', 'Gloopling').model3d = (K) => PETS.volt_gloopling.model3d(K, {});
voltA('volt_park', VOLT_N.gloop).model3d = (K, a) => {
  const g = K.group({ x: 0, y: 0, z: -40, dynamic: true });
  const body = K.sphere({ parent: g, x: 0, y: -140, r: 150, sy: 0.92, col: '#5ae85a', rough: 0.15, opacity: 0.82, glow: 0.12, cast: true });
  const core = K.sphere({ parent: g, x: 0, y: -120, r: 110, sy: 0.85, col: '#2a9a3a', rough: 0.4, cast: false });
  for (const [x, y, c] of [[-50, -90, '#a0623d'], [40, -60, '#a8b4c8'], [10, -170, '#e8423a']]) K.box({ parent: g, x, y, w: 40, h: 20, d: 20, z: 10, col: c, rz: x * 0.02 });
  const eyes = [-1, 1].map((k) => { const e = K.group({ parent: g, x: k * 50, y: -210, z: 120 }); K.sphere({ parent: e, x: 0, y: 0, r: 30, col: '#ffffff', rough: 0.2 }); const p = K.sphere({ parent: e, x: 0, y: 0, z: 22, r: 13, col: '#1e1a30' }); return { e, p }; });
  K.sphere({ parent: g, x: 0, y: -140, z: 136, r: 34, sx: 1.4, sy: 0.6, sz: 0.3, col: '#1e4a1e' });
  return (t, dt, aa) => {
    let k = 1; if (VOLT.gloopShrink > 0) { VOLT.gloopShrink = Math.min(1, VOLT.gloopShrink + dt * 0.5); k = 1 - VOLT.gloopShrink * 0.72; }
    const w = 1 + Math.sin(t * 2.2) * 0.04; g.scale.set(k * w, k / w, k);
    eyes.forEach(({ p }) => { const dx = clamp((P.x - aa.x) / 600, -1, 1); p.position.x = dx * 10; p.position.y = 4 + Math.sin(t * 3) * 1; });
  };
};

// ---------- Warden's Office (City Hall) ----------
SCENES.volt_hq.env3d = { sun: ['#fff2e0', 1.3, [-0.3, 0.8, 0.5]], hemi: ['#d8e4ff', '#4a3a4a', 1.0], fog: ['#2a3a5a', 1600, 6000], bloom: [0.5, 0.5, 0.82] };
SCENES.volt_hq.set3d = function (K) {
  const W_ = this.w, ZW = -262;
  K.box({ x: W_ / 2, y: 560, w: W_ + 400, h: 640, d: 20, z: ZW - 10, col: '#5a6a8a', tex: 'brick', tile: 70 });
  K.box({ x: W_ / 2, y: 460, w: W_ + 400, h: 100, d: 26, z: ZW + 4, col: '#3a4a6a', tex: 'metal', tile: 80 });
  for (let x = 60; x < W_; x += 260) K.box({ x, y: 50, w: 30, h: 30, d: 400, z: -60, col: '#3a4a6a', metal: 0.4 });
  voltExitDoor(K, 80, ZW + 16, 'PLAZA', { col: '#3a4a6a', tex: 'metal' });
  // the big window with the Bottle outside
  K.box({ x: 260, y: 330, w: 200, h: 180, d: 12, z: ZW + 6, col: '#2a2f44', metal: 0.4 });
  voltPoster(K, { x: 260, y: 240, z: ZW + 14, w: 180, h: 160, glow: 0.8, key: 'vhqwin' + F('volt_boss_won'), draw(c, w, h) { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5aa8f0'); g.addColorStop(1, '#ffe6b0'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#8aa8d8'; for (let i = 0; i < 9; i++) c.fillRect(i * 22, h - 30 - (i * 37 % 50), 18, 80); c.globalAlpha = 0.8; c.fillStyle = '#cfeeff'; rr(c, 70, 34, 44, 54, 18); c.fill(); c.fillStyle = '#d9aa4c'; c.fillRect(82, 20, 20, 16); c.globalAlpha = 1; if (!F('volt_boss_won')) { c.strokeStyle = '#1e1a30'; c.lineWidth = 2; c.beginPath(); c.moveTo(84, 40); c.lineTo(94, 56); c.lineTo(86, 70); c.stroke(); } c.fillStyle = '#2a2f44'; c.fillRect(w / 2 - 2, 0, 4, h); c.fillRect(0, h / 2 - 2, w, 4); } });
  voltNeon(K, { x: 700, y: 130, z: ZW + 16, w: 280, h: 46, text: 'WARDEN’S OFFICE', col: '#ffe14a', sub: 'THE BOTTLE · CITY OF VOLTAGE BAY', col2: '#3ae8ff' });
  // wanted posters (stamped when caught)
  VOLT_VILLAINS.forEach((v, i) => voltPoster(K, { x: 520 + i * 120, y: 238, z: ZW + 14, w: 92, h: 120, key: 'vwanted' + v + voltCaught(v), draw(c, w, h) { c.fillStyle = '#f4e6c8'; c.fillRect(0, 0, w, h); c.fillStyle = INK; c.font = '800 12px Sniglet, Nunito'; c.textAlign = 'center'; c.fillText('WANTED', w / 2, 14); if (v !== 'gloop') { c.save(); c.translate(w / 2, 96); c.scale(0.8, 0.8); drawAvatar(c, VOLT_LOOK[v], { t: 0 }); c.restore(); } else { c.fillStyle = '#6aee6a'; c.beginPath(); c.ellipse(w / 2, 64, 30, 26, 0, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(w / 2 - 10, 56, 6, 0, TAU); c.arc(w / 2 + 10, 56, 6, 0, TAU); c.fill(); } c.fillStyle = INK; c.font = '800 8px Nunito'; c.fillText(VOLT_N[v].toUpperCase(), w / 2, h - 6); if (voltCaught(v)) { c.save(); c.translate(w / 2, h / 2); c.rotate(-0.4); c.strokeStyle = '#c8302a'; c.lineWidth = 3; c.strokeRect(-40, -12, 80, 24); c.fillStyle = '#c8302a'; c.font = '800 13px Sniglet, Nunito'; c.fillText('CAUGHT!', 0, 5); c.restore(); } } }));
  // the desk and its donuts
  K.box({ x: 520, y: 460, w: 220, h: 80, d: 90, z: -150, col: '#6a4a32', tex: 'planks', tile: 50, r: 3 }); K.box({ x: 520, y: 380, w: 236, h: 8, d: 100, z: -150, col: '#4a2a1e' });
  for (let i = 0; i < 5; i++) { const d = K.torus({ x: 460 + i * 26, y: 368, z: -130, r: 9, t: 5, col: ['#e8a87c', '#ff8fb8', '#c47a3a', '#ffe14a', '#e8a87c'][i], rx: Math.PI / 2 }); }
  K.box({ x: 590, y: 372, w: 50, h: 34, d: 30, z: -170, col: '#2a2f44' });
  for (const x of [380, 660]) K.box({ x, y: 460, w: 70, h: 160, d: 60, z: -220, col: '#6a7a8a', metal: 0.4, tex: 'metal', tile: 40 });
  // the holding jars
  // a low bench for the jars: on the old tall rack they stood in front of the WANTED posters and covered the Baron's face and the names
  const JY = 82;
  K.box({ x: 780, y: 330 + JY, w: 260, h: 10, d: 70, z: -170, col: '#6a4a32' }); K.box({ x: 780, y: 460, w: 260, h: 10, d: 70, z: -170, col: '#6a4a32' }); for (const k of [-1, 1]) K.box({ x: 780 + k * 125, y: 460, w: 10, h: 150 - JY, d: 70, z: -170, col: '#6a4a32' });
  VOLT_VILLAINS.forEach((v, i) => { const x = 690 + i * 60, z = -160; K.cyl({ x, y: 320 + JY, z, r: 24, h: 70, col: '#cfeeff', opacity: 0.35, rough: 0.05, cast: false }); K.cyl({ x, y: 250 + JY, z, r: 26, h: 10, col: VOLT_C3.brass, metal: 0.7 });
    if (voltCaught(v)) { const c = { sogg: '#3a8ac8', stat: '#c86aff', baron: '#9a9ab0', gloop: '#6aee6a' }[v]; K.sphere({ x, y: 296 + JY, z, r: 15, col: c, glow: 0.2 }); K.sphere({ x, y: 274 + JY, z, r: 10, col: v === 'gloop' ? c : '#f2c9a0' }); if (v === 'baron') K.cyl({ x, y: 264 + JY, z, r: 8, h: 14, col: '#3a3a4a' }); if (v === 'stat') K.sphere({ x, y: 268 + JY, z, r: 14, sy: 0.8, col: '#c86aff' }); if (v === 'sogg') K.cone({ x, y: 262 + JY, z, r: 12, h: 10, col: '#2a5a7a' }); } });
  // case board
  if (F('volt_twist')) { K.box({ x: 1060, y: 420, w: 200, h: 170, d: 10, z: -200, col: '#b98a5a', tex: 'fabric', tile: 30 }); K.box({ x: 1060, y: 428, w: 214, h: 184, d: 6, z: -204, col: '#6a4a32' });
    voltPoster(K, { x: 1060, y: 335, z: -194, w: 190, h: 160, key: 'vboard' + voltCaps() + F('volt_accused'), alpha: true, draw(c, w, h) { const pins = [[30, 30], [160, 30], [30, 130], [160, 130]]; if (F('volt_accused')) { c.strokeStyle = '#c8302a'; c.lineWidth = 2; for (const [x, y] of pins) { c.beginPath(); c.moveTo(x, y); c.lineTo(95, 80); c.stroke(); } c.fillStyle = '#fffdf6'; c.fillRect(70, 52, 50, 56); c.save(); c.translate(95, 104); c.scale(0.45, 0.45); drawAvatar(c, VOLT_LOOK.gallant, { t: 0 }); c.restore(); } VOLT_VILLAINS.forEach((v, i) => { const [x, y] = pins[i]; c.fillStyle = voltCaught(v) ? '#fff6e0' : '#d8c8a8'; c.fillRect(x - 24, y - 18, 48, 36); c.fillStyle = INK; c.font = '700 7px Nunito'; c.textAlign = 'center'; c.fillText(voltCaught(v) ? ['PEPPERMINT', '“CHINS UP”', 'STAFF CARD', 'STAR GLOVE'][i] : '?', x, y + 3); c.fillStyle = '#e8423a'; c.beginPath(); c.arc(x, y - 16, 3, 0, TAU); c.fill(); }); } }); }
  for (const x of [400, 1000]) { K.cyl({ x, y: 64, z: -60, r: 26, rt: 8, h: 26, col: '#2a2f44', metal: 0.5 }); K.sphere({ x, y: 66, z: -60, r: 10, col: '#fff0b0', glow: 2.2, cast: false }); K.light({ x, y: 100, z: -20, col: '#ffe8c0', int: 1.4, dist: 560 }); }
  K.box({ x: 640, y: 461, w: 700, h: 2, d: 170, z: -60, col: '#3a4a8a', tex: 'carpet', tile: 160 });
  K.motes({ x1: 0, x2: W_, y1: 100, y2: 440, z1: -240, z2: 60, n: 40, kind: 'float', col: '#ffe8b0', size: 5, opacity: 0.45 });
};
for (const n of ['Plaza', 'Holding Jars', 'Case Board']) voltA('volt_hq', n).model3d = () => { };

// ---------- The Skyline Run ----------
SCENES.volt_chase.env3d = { sky: ['#2a2450', '#6a4a8a', '#ff9a7a'], fog: ['#5a4a7a', 1800, 9000], sun: ['#ffc8a0', 1.9, [0.4, 0.7, 0.5]], hemi: ['#9a8ae0', '#3a2a40', 1.0], bloom: [0.7, 0.55, 0.78], grade: { sat: 1.2, con: 1.08, vig: 0.42 } };
SCENES.volt_chase.set3d = function (K) {
  const W_ = this.w;
  voltSkyline(K, { w: W_, zMid: -1500, seed: 8, night: true });
  K.sun({ x: 700, y: 200, r: 70, col: '#ffb07a', halo: '#ff8a6a' });
  voltPlantFar(K, 4700, -1400, 1.1); K.glow({ x: 4700, y: 300, z: -1350, r: 400, col: '#ffe14a', opacity: 0.4, pulse: 3 });
  voltRoofFronts(K, this, { lit: 0.6 });
  for (const w of this.walls) { const cx = (w.x1 + w.x2) / 2, gy = (this.grounds.find((g) => cx > g[0] && cx < g[1]) || [0, 0, 460])[2], h = gy - w.top; K.box({ x: cx, y: gy, w: w.x2 - w.x1, h, d: 80, z: -10, col: '#cfd6e4', metal: 0.4, tex: 'metal', tile: 50 }); const f = K.cyl({ x: cx, y: 0, r: 20, h: 4, col: '#2a2f44' }); f.rotation.x = Math.PI / 2; f.position.set(cx, -(w.top + 30), 32); }
  // billboards and neon along the run
  voltNeon(K, { x: 1200, y: 200, z: -300, w: 220, h: 56, text: 'ZAP! COLA', col: '#ff4ad8' }); voltNeon(K, { x: 2700, y: 140, z: -360, w: 240, h: 56, text: 'KAPOW BURGERS', col: '#ffe14a' }); voltNeon(K, { x: 3600, y: 180, z: -300, w: 220, h: 56, text: 'VOLTWORKS →', col: '#3ae8ff' });
  for (const [x, y] of [[600, 460], [2450, 380], [3400, 440], [4000, 420]]) { K.cyl({ x, y, z: -110, r: 40, h: 70, col: '#a0703a', tex: 'planks', tile: 40 }); K.cone({ x, y: y - 70, z: -110, r: 44, h: 22, col: '#6a4a32' }); }
  // steam vents
  for (const h of [[1800, 460], [2020, 460], [3400, 440]]) K.cyl({ x: h[0], y: h[1], z: 0, r: 16, h: 20, col: '#5a6274', metal: 0.5 });
  K.motes({ x1: -200, x2: W_ + 200, y1: -100, y2: 500, z1: -500, z2: 100, n: 160, kind: 'fall', size: 4, col: '#cfd8ff', opacity: 0.45 });
};
voltA('volt_chase', 'Escape Drone').model3d = (K) => { const d = voltDrone3d(K); d.g.scale.setScalar(1.3); return (t) => d.spin(t); };
{ const hz = SCENES.volt_chase.hazards; SCENES.volt_chase.hazards = function () { const list = hz.call(this);
  list[0].model3d = (K) => { const g = K.group({ x: 0, y: 0, z: -60, dynamic: true }); for (let i = 0; i < 14; i++) K.sphere({ parent: g, x: (M3.hsh(i) - 0.5) * 300, y: (M3.hsh(i * 3) - 0.5) * 120 - 90, z: (M3.hsh(i * 5) - 0.5) * 120 - 60, r: 60 + M3.hsh(i * 7) * 45, col: i % 2 ? '#5a5a80' : '#46466a', ico: 2, rough: 1, cast: false }); K.glow({ parent: g, x: 0, y: 0, z: 70, r: 180, col: '#9fb8ff', opacity: 0.5, pulse: 9 }); K.picture({ parent: g, x: 0, y: -40, z: 90, w: 90, h: 90, alpha: true, res: 3, key: 'vleague2', draw(c, w, h) { voltLeagueMark(c, w / 2, h / 2, 36, '#c9a24a'); } }); const bolt = voltBolt3d(K, { n: 8 }); return (t) => { const h = list[0]; if (VOLT.bolt) bolt.aim(VOLT.bolt.x - h.x, 260 - h.y, 70, VOLT.bolt.x - h.x + (Math.random() - 0.5) * 80, 460 - h.y, 60, 5, 40); else bolt.hide(); }; };
  for (const h of list.slice(1)) h.model3d = (K, hh) => { const s = K.cyl({ x: 0, y: 0, r: 20, rt: 34, h: 140, col: '#ffffff', opacity: 0.3, cast: false, recv: false }); const puffs = K.motes({ x1: -20, x2: 20, y1: -150, y2: -10, z1: -12, z2: 12, n: 16, kind: 'rise', size: 34, col: '#ffffff', add: false, opacity: 0.55 }); return () => { s.visible = puffs.visible = hh.on; s.scale.y = hh.on ? 1 + Math.sin(T * 30) * 0.05 : 0.01; }; };
  return list; }; }

// ---------- The Voltworks ----------
Object.defineProperty(SCENES.volt_plant, 'env3d', { get() { return F('volt_boss_won') ? { sky: ['#2f7fe0', '#77c2ff', '#ffe6b0'] } : { sky: ['#2a2a4a', '#5a5a7a', '#a09ab8'], fog: ['#6a6a8a', 1800, 9000], sun: ['#d8d8ff', 1.6, [-0.3, 0.8, 0.5]], hemi: ['#aab0d8', '#3a3a4a', 1.0], bloom: [0.7, 0.5, 0.78] }; } });
SCENES.volt_plant.set3d = function (K) {
  const W_ = this.w, calm = F('volt_boss_won');
  if (calm) voltSky(K, { sunX: 400 }); voltSkyline(K, { w: W_, zMid: -2200, seed: 9, night: !calm });
  voltBottle3d(K, { x: 1500, y: -120, z: -2000, s: 1.05, fixed: () => F('volt_boss_won') });
  K.rope({ pts: [[1620, 0, -320], [1560, -60, -1200], [1500, -80, -2000]], r: 5, col: '#3a3f55' });
  // turbine hall
  K.box({ x: 900, y: 460, w: 1100, h: 320, d: 260, z: -720, col: '#d8d0c0', tex: 'plain', tile: 120 }); K.box({ x: 900, y: 140, w: 1120, h: 18, d: 270, z: -720, col: VOLT_C3.yellow });
  for (let i = 0; i < 8; i++) K.box({ x: 420 + i * 136, y: 400, w: 14, h: 260, d: 10, z: -586, col: '#a8a090' });
  voltWins(K, { x: 900, w: 1000, y: 280, h: 100, z: -588, cols: 12, rows: 1, seed: 4, lit: calm ? 0.5 : 0.9, litCol: calm ? '#ffe7a0' : '#ffe14a' });
  // the name stands on the roof: on the wall it sat behind the wall ribs and the power lines, cut into pieces
  for (const k of [-1, 1]) K.box({ x: 900 + k * 150, y: 124, w: 10, h: 26, d: 10, z: -600, col: '#5a6274', metal: 0.5 });
  voltNeon(K, { x: 900, y: 66, z: -596, w: 420, h: 60, text: 'VOLTWORKS', col: '#ffe14a', sub: 'POWERING VOLTAGE BAY', col2: '#3ae8ff' });
  for (const [x, z] of [[160, -1000], [1700, -1100]]) K.lathe({ x, y: 460, z, pts: [[0, 0], [170, 0], [120, -220], [138, -380], [0, -380]], col: '#e8e2d6', rough: 0.95, seg: 24 });
  for (const [x, z] of [[160, -1000], [1700, -1100]]) K.motes({ x1: x - 100, x2: x + 100, y1: -300, y2: 80, z1: z - 40, z2: z + 40, n: 30, kind: 'rise', size: 120, col: '#ffffff', add: false, opacity: 0.25 });
  // the Core door (a round vault)
  K.cyl({ x: 1150, y: 0, z: -560, r: 110, h: 30, col: '#5a6274', metal: 0.6, rx: Math.PI / 2 }).position.set(1150, -360, -560);
  K.cyl({ x: 1150, y: 0, z: -540, r: 90, h: 20, col: '#8a96aa', metal: 0.7, rx: Math.PI / 2 }).position.set(1150, -360, -540);
  voltPoster(K, { x: 1150, y: 360, z: -528, w: 160, h: 160, alpha: true, key: 'vcoredoor', draw(c, w, h) { c.save(); c.beginPath(); c.arc(w / 2, h / 2, 78, 0, TAU); c.clip(); for (let i = -10; i < 10; i++) { c.fillStyle = i % 2 ? '#ffd23a' : '#1e1a30'; c.beginPath(); c.moveTo(i * 20, 0); c.lineTo(i * 20 + 20, 0); c.lineTo(i * 20 + 180, h); c.lineTo(i * 20 + 160, h); c.fill(); } c.fillStyle = '#8a96aa'; c.beginPath(); c.arc(w / 2, h / 2, 56, 0, TAU); c.fill(); c.fillStyle = INK; c.font = '800 18px Sniglet, Nunito'; c.textAlign = 'center'; c.fillText('CORE', w / 2, h / 2 + 6); c.restore(); } });
  K.box({ x: 1150, y: 460, w: 240, h: 10, d: 120, z: -500, col: '#5a6274', metal: 0.5 });
  // pylons and wires, transformers
  for (const x of [300, 600, 1400]) { for (const k of [-1, 1]) { const l = K.box({ x: x + k * 30, y: 460, w: 8, h: 330, d: 8, z: -380, col: '#5a6274', metal: 0.5 }); l.rotation.z = k * 0.08; } for (const y of [170, 230]) K.box({ x, y, w: 140, h: 6, d: 6, z: -380, col: '#5a6274' }); for (const k of [-1, 0, 1]) { K.cyl({ x: x + k * 60, y: 170, z: -380, r: 6, h: 24, col: '#9fd8ff', rough: 0.2 }); } }
  for (const yy of [180, 196]) K.rope({ pts: [[-200, yy, -380], [300, yy + 30, -380], [600, yy, -380], [1000, yy + 40, -380], [1400, yy, -380], [2000, yy + 20, -380]], r: 1.4, col: '#2a2838' });
  for (const x of [420, 520]) { K.box({ x, y: 460, w: 80, h: 100, d: 60, z: -200, col: '#6a8a6a', metal: 0.3 }); for (let i = 0; i < 4; i++) K.box({ x: x - 30 + i * 20, y: 360, w: 6, h: 30, d: 6, z: -200, col: '#9fd8ff' }); }
  // the Tether Lift tower
  for (const k of [-1, 1]) for (const zz of [-60, 60]) K.box({ x: 1620 + k * 40, y: 460, w: 8, h: 460, d: 8, z: -320 + zz, col: '#5a6274', metal: 0.5 });
  for (let y = 420; y > 20; y -= 50) K.box({ x: 1620, y, w: 90, h: 4, d: 130, z: -320, col: '#5a6274' });
  K.box({ x: 1620, y: 460, w: 90, h: 120, d: 80, z: -250, col: VOLT_C3.yellow, metal: 0.3 }); voltNeon(K, { x: 1620, y: 300, z: -205, w: 140, h: 34, text: calm ? 'TETHER LIFT' : 'OUT OF ORDER', col: calm ? '#5aff8a' : '#ff4a4a' });
  if (!calm) { K.glow({ x: 1150, y: 360, z: -500, r: 160, col: '#ffe14a', opacity: 0.5, pulse: 10 }); const b = voltBolt3d(K, { n: 7 }); K.anim(() => { if (Math.random() < 0.06) b.aim(900 + Math.random() * 500, -200, -900, 1150 + (Math.random() - 0.5) * 100, 160, -720, 6, 60); else if (Math.random() < 0.3) b.hide(); }); }
  for (let i = 0; i < 5; i++) K.cyl({ x: 200 + i * 340, y: 460, z: 110, r: 11, h: 20, col: VOLT_C3.yellow });   // low stubs: at 40 tall they covered the shoes of whoever stood behind them
  voltLamp(K, 700, -120, { light: true, glass: '#ffe14a' }); voltLamp(K, 1360, -120, { light: true });
  K.sign({ x: 120, y: 460, z: -80, w: 124, h: 40, postH: 104, text: 'TRAM → CITY', col: '#2f5ac8', ink: '#ffe14a' });
  K.motes({ x1: 0, x2: W_, y1: 60, y2: 440, z1: -500, z2: 60, n: calm ? 30 : 80, kind: 'float', col: calm ? '#fff4d0' : '#ffe14a', size: 5, opacity: 0.5 });
};
for (const n of ['Voltworks Tram', 'Core Door', 'Tether Lift']) voltA('volt_plant', n).model3d = () => { };

// ---------- The Voltstone Core (boss arena) ----------
SCENES.volt_core.env3d = { sky: ['#1a1430', '#2a2450'], sun: ['#d8d0ff', 1.0, [-0.2, 0.9, 0.4]], hemi: ['#8a8ae0', '#2a2030', 0.9], fog: ['#1a1430', 1600, 6000], bloom: [0.75, 0.55, 0.75], exposure: 1.05 };
SCENES.volt_core.set3d = function (K) {
  const W_ = this.w, ZW = -300, ph = getF('volt_boss_p', 0), won = F('volt_boss_won');
  // round chamber walls (ribbed metal)
  for (let i = 0; i < 16; i++) { const a = -0.7 + i / 15 * 1.4, x = 700 + Math.sin(a) * 1200, z = ZW - 40 - (1 - Math.cos(a)) * 900; K.box({ x, y: 600, w: 180, h: 900, d: 30, z, col: i % 2 ? '#3a4256' : '#4a5468', metal: 0.5, tex: 'metal', tile: 90, ry: -a }); }
  K.box({ x: 700, y: 470, w: W_ + 800, h: 30, d: 60, z: ZW, col: VOLT_C3.yellow, metal: 0.3 });
  voltExitDoor(K, 6, -292, 'EXIT', { col: '#5a6274', tex: 'metal' });   // far left, so the battery ledge's leg does not cross its sign
  // the ceiling dome with the skylight
  K.box({ x: 700, y: -20, w: W_ + 800, h: 40, d: 500, z: -150, col: '#2a2f44', metal: 0.5 });
  const sl = K.box({ x: 560, y: -10, w: 300, h: 16, d: 220, z: -60, col: '#3a4256', metal: 0.6, dynamic: true }), sr = K.box({ x: 860, y: -10, w: 300, h: 16, d: 220, z: -60, col: '#3a4256', metal: 0.6, dynamic: true });
  if (ph >= 2 || won) { sl.position.x = 300; sr.position.x = 1120; K.box({ x: 710, y: -40, w: 560, h: 40, d: 200, z: -80, col: '#4a4a6a', glow: 0.3 }); }
  // the Voltstone on its pedestal
  K.cyl({ x: 720, y: 460, z: -170, r: 80, rt: 60, h: 50, col: '#5a6274', metal: 0.6 }); K.cyl({ x: 720, y: 410, z: -170, r: 50, rt: 30, h: 30, col: VOLT_C3.brass, metal: 0.7 });
  const stone = K.group({ x: 720, y: 320, z: -170, dynamic: true }); K.sphere({ parent: stone, x: 0, y: 0, r: 46, sy: 1.6, ico: 0, flat: true, col: '#ffd23a', glow: 0.9, rough: 0.2 }); K.glow({ parent: stone, x: 0, y: 0, z: 30, r: 150, col: '#ffe14a', opacity: 0.45, pulse: won ? 2 : 9 });
  K.light({ x: 720, y: 300, z: -60, col: '#ffe48a', int: 2.2, dist: 700 });
  // the restart lever on the pedestal's foot: up until the finale, hauled down once the Voltstone has been restarted
  K.box({ x: 652, y: 460, w: 30, h: 36, d: 22, z: -112, col: '#3a4256', metal: 0.5, r: 3 });
  K.picture({ x: 652, y: 446, z: -100.6, w: 26, h: 10, res: 4, key: 'vrestart', draw(c, w, h) { c.fillStyle = '#ffe14a'; c.fillRect(0, 0, w, h); c.fillStyle = INK; c.font = '800 6px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('RESTART', w / 2, h / 2 + 0.5); } });
  { const lv = K.group({ x: 652, y: 428, z: -106, dynamic: true }); K.cyl({ parent: lv, x: 0, y: 0, r: 3, h: 42, col: VOLT_C3.steel, metal: 0.8, rough: 0.3 }); K.sphere({ parent: lv, x: 0, y: -46, r: 8, col: VOLT_C3.red, rough: 0.35 }); lv.rotation.z = F('volt_boss_won') ? -1.2 : 0.55; K.anim((t, dt) => { lv.rotation.z += ((F('volt_boss_won') ? -1.2 : 0.55) - lv.rotation.z) * Math.min(1, dt * 7); }); }
  // battery bank, the floor circuit, the Tesla coil
  for (let i = 0; i < 3; i++) { K.cyl({ x: 90 + i * 50, y: 460, z: -160, r: 22, h: 110, col: ['#e8423a', '#2a2a2a', '#e8423a'][i], metal: 0.3 }); K.cyl({ x: 90 + i * 50, y: 350, z: -160, r: 8, h: 10, col: VOLT_C3.steel, metal: 0.8 }); }
  K.box({ x: 205, y: 316, w: 132, h: 32, d: 4, z: -41, col: '#2a2f44', metal: 0.4 });
  K.picture({ x: 205, y: 300, z: -38.6, w: 124, h: 26, res: 3, key: 'vbatt', draw(c, w, h) { c.fillStyle = '#ffe14a'; c.fillRect(0, 0, w, h); c.fillStyle = INK; voltFitText(c, 'BATTERY BANK  + −', w - 8, 13); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('BATTERY BANK  + −', w / 2, h / 2 + 1); } });   // a board across the ledge legs, above head height
  K.rope({ pts: [[160, 456, -130], [300, 458, -60], [438, 458, -30]], r: 3, col: VOLT_C3.copper }); K.rope({ pts: [[502, 458, -30], [540, 458, -100], [560, 440, -150]], r: 3, col: VOLT_C3.copper });
  if (ph === 0 && !won) { for (const x of [436, 504]) K.box({ x, y: 461, w: 8, h: 8, d: 70, z: 0, col: VOLT_C3.copper, metal: 0.8, glow: 0.4 }); K.box({ x: 470, y: 460.5, w: 60, h: 1, d: 70, z: 0, col: '#ffe14a', glow: 1.2 }); }
  { const g = K.group({ x: 580, y: 460, z: -170 }); K.cyl({ parent: g, x: 0, y: 0, r: 30, rt: 22, h: 40, col: '#3a4256', metal: 0.5 }); for (let i = 0; i < 12; i++) K.torus({ parent: g, x: 0, y: -50 - i * 10, r: 14, t: 2.5, col: VOLT_C3.copper, metal: 0.8, rx: Math.PI / 2 }); K.cyl({ parent: g, x: 0, y: -40, r: 6, h: 140, col: VOLT_C3.copper }); K.torus({ parent: g, x: 0, y: -190, r: 36, t: 14, col: '#d8dce8', metal: 0.9, rough: 0.2, rx: Math.PI / 2 }); }
  const coilArc = voltBolt3d(K, { n: 9 });
  // ceiling magnets (phase 2)
  for (const x of [400, 700, 1000]) { const m = K.group({ x, y: 30, z: -80 }); K.torus({ parent: m, x: 0, y: 30, r: 26, t: 10, arc: Math.PI, col: '#e8423a', rx: 0, rz: Math.PI }); for (const k of [-1, 1]) K.box({ parent: m, x: k * 26, y: 40, w: 20, h: 18, d: 20, col: '#d8dce8', metal: 0.8 }); K.rope({ pts: [[x, 0, -80], [x, 26, -80]], r: 2, col: '#2a2838' }); if (ph === 1) K.glow({ x, y: 50, z: -60, r: 50, col: '#ff6a6a', opacity: 0.6, pulse: 8 }); }
  // the wiring diagram
  voltPoster(K, { x: 1000, y: 190, z: ZW + 30, w: 220, h: 150, res: 3, key: 'vdiagram', draw(c, w, h) { c.fillStyle = '#e8f0ff'; c.fillRect(0, 0, w, h); c.fillStyle = INK; c.font = '800 12px Sniglet, Nunito'; c.textAlign = 'center'; c.fillText('WHO’S WIRED TO WHAT?', w / 2, 14); c.fillStyle = '#ffe14a'; c.beginPath(); c.arc(30, 84, 18, 0, TAU); c.fill(); c.fillStyle = INK; c.font = '700 8px Nunito'; c.fillText('VOLTSTONE', 30, 112); const rows = [['A', 'LIGHTS', '#3a8ac8', 40], ['B', 'SNACKS', '#5aaa5a', 84], ['C', 'GALLANT-TRON', '#e8423a', 128]]; for (const [k, t, col, y] of rows) { c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.moveTo(48, 84); c.lineTo(80, y); c.lineTo(200, y); c.stroke(); c.fillStyle = '#fff'; c.fillRect(92, y - 9, 18, 18); c.strokeRect(92, y - 9, 18, 18); c.fillStyle = INK; c.font = '800 11px Nunito'; c.fillText(k, 101, y + 4); c.fillStyle = col; c.font = '800 10px Nunito'; c.fillText(t, 160, y - 6); } } });
  // ledges (breaker + rod platforms)
  // the lightning rod (+ its cable once connected)
  K.cyl({ x: 740, y: 120, z: -30, r: 5, h: 210, col: VOLT_C3.copper, metal: 0.8, rough: 0.3 }); K.cone({ x: 740, y: -90, z: -30, r: 9, h: 24, col: VOLT_C3.copper, metal: 0.8 });
  if (won) { K.rope({ pts: [[740, 110, -26], [800, 220, -10], [860, 430, 0], [240, 458, -10]], r: 4, col: VOLT_C3.copper }); }
  const sky = voltBolt3d(K, { n: 10, glowR: 120 });
  // after the boss: the junk mountain with a chin on top
  if (won) { const g = K.group({ x: 1060, y: 460, z: -118 }); K.sphere({ parent: g, x: 0, y: 0, r: 120, sy: 0.7, col: '#5a6274', ico: 1, flat: true, metal: 0.6 }); /* (at z -40 it reached across the walk and buried whoever passed, the prisoner included) */ for (let i = 0; i < 26; i++) { const m = K.box({ parent: g, x: (M3.hsh(i) - 0.5) * 200, y: -20 - M3.hsh(i * 3) * 70, z: (M3.hsh(i * 7) - 0.5) * 80 + 30, w: 30 + M3.hsh(i * 2) * 30, h: 6, d: 10, col: ['#a8b4c8', '#d9822a', '#e8423a', '#2f5ac8', '#ffd23a'][i % 5], metal: 0.6 }); m.rotation.z = M3.hsh(i * 9) * 3; } K.sphere({ parent: g, x: 0, y: -88, z: 40, r: 18, sx: 1.2, sy: 0.7, col: '#f2c9a0' }); }
  K.light({ x: 200, y: 200, z: 60, col: '#9fd8ff', int: 1.1, dist: 600 }); K.light({ x: 1200, y: 200, z: 60, col: '#ff9a9a', int: 1.0, dist: 600 });
  K.motes({ x1: 0, x2: W_, y1: 60, y2: 440, z1: -300, z2: 60, n: 70, kind: 'float', col: '#ffe14a', size: 5, opacity: 0.6 });
  this.tick3d = (t, dt) => {
    stone.rotation.y = t * 0.6; stone.position.y = -(320 + Math.sin(t * 1.5) * 6);
    const B = VOLT.boss, ga = voltA('volt_core', 'Gallant-Tron');
    if (B.coil > 0) { B.coil -= dt; coilArc.aim(580, 270, -170, ga ? ga.x - 40 : 1000, ga ? ga.y - 150 : 200, 0, 7, 50); } else coilArc.hide();
    const s = (B.strikes || []).find((q) => q.bolt > 0); if (s) sky.aim(s.x + (Math.random() - 0.5) * 60, -200, -30, s.x, 456, 0, 7, 50); else if (B.final > 0) { B.final -= dt; sky.aim(740, -260, -30, 740, -90, -30, 9, 40); } else sky.hide();
  };
};
voltA('volt_core', 'Core Exit').model3d = () => { };
voltA('volt_core', 'Wiring Diagram').model3d = () => { };
voltA('volt_core', 'Socket Gap').model3d = () => { };
voltA('volt_core', 'Big Switch').model3d = (K) => { K.box({ x: 0, y: 0, w: 50, h: 90, d: 30, z: -20, col: '#5a6274', metal: 0.5 }); const h = K.group({ x: 0, y: -60, z: 0, dynamic: true }); K.cyl({ parent: h, x: 0, y: 0, r: 4, h: 50, col: VOLT_C3.steel, metal: 0.8 }); K.sphere({ parent: h, x: 0, y: -54, r: 10, col: VOLT_C3.red }); return () => { h.rotation.z = getF('volt_boss_p', 0) > 0 ? 2.4 : 0.3; }; };
for (const k of ['A', 'B', 'C']) voltA('volt_core', 'Breaker ' + k).model3d = (K) => { K.box({ x: 0, y: 0, w: 46, h: 70, d: 24, z: -20, col: '#3a4256', metal: 0.5 }); K.picture({ x: 0, y: -52, z: -7, w: 30, h: 20, res: 4, key: 'vbrk' + k, draw(c, w, h) { c.fillStyle = { A: '#3a8ac8', B: '#5aaa5a', C: '#e8423a' }[k]; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = '800 16px Nunito'; c.textAlign = 'center'; c.fillText(k, w / 2, 16); } }); const lv = K.box({ x: 0, y: -18, w: 8, h: 30, d: 8, z: -2, col: VOLT_C3.yellow, dynamic: true }); K.glow({ x: 0, y: -40, z: 0, r: 30, col: '#ffe14a', opacity: 0.5, pulse: 5 }); };
voltA('volt_core', 'Cable Spool').model3d = (K) => { const s = K.cyl({ x: 0, y: -40, r: 34, h: 40, col: VOLT_C3.copper, metal: 0.7 }); s.rotation.x = Math.PI / 2; s.position.set(0, 40, -50); for (const k of [-1, 1]) { const w = K.cyl({ x: 0, y: 0, r: 40, h: 4, col: '#6a4a32' }); w.rotation.x = Math.PI / 2; w.position.set(0, 40, -50 + k * 22); } K.glow({ x: 0, y: -40, z: -20, r: 40, col: '#ffe14a', opacity: 0.4, pulse: 4 }); };   // behind the walk: you stand in front of it to use it
voltA('volt_core', 'Lightning Rod').model3d = () => { };
voltA('volt_core', 'Gallant-Tron').model3d = (K, a) => {
  const g = K.group({ x: 0, y: 0, z: -30, dynamic: true }); const arms = [];
  K.into(g, () => {
    K.box({ x: 0, y: -20, w: 170, h: 120, d: 110, col: '#2f5ac8', r: 26, metal: 0.4, rough: 0.35 }); K.box({ x: 0, y: -130, w: 140, h: 12, d: 100, col: VOLT_C3.yellow, metal: 0.5 });
    K.sphere({ x: 0, y: -40, z: 58, r: 30, sx: 1.3, sy: 0.8, sz: 0.5, col: '#f2c9a0' });
    K.picture({ x: 0, y: -90, z: 56, w: 44, h: 44, alpha: true, res: 4, key: 'vleague3', draw(c, w, h) { voltLeagueMark(c, w / 2, h / 2, 18); } });
    for (const k of [-1, 1]) { const arm = K.group({ x: k * 100, y: -80, z: 0 }); K.cyl({ parent: arm, x: 0, y: 70, r: 20, h: 80, col: '#24346e', metal: 0.5 }); K.sphere({ parent: arm, x: 0, y: 84, r: 30, col: '#e8524a' }); K.picture({ parent: arm, x: 0, y: 84, z: 31, w: 26, h: 26, alpha: true, res: 4, key: 'vstarpatch', draw(c, w, h) { c.fillStyle = '#ffd23a'; star(c, w / 2, h / 2, 12, 5); c.fill(); } }); arms.push(arm); }
    for (const k of [-1, 1]) { K.cyl({ x: k * 50, y: 60, r: 22, rt: 14, h: 30, col: '#3a4256', metal: 0.6 }); K.glow({ x: k * 50, y: 76, r: 50, col: '#9fd8ff', opacity: 0.8, pulse: 14 }); }
  });
  const shield = K.sphere({ parent: g, x: 0, y: -100, r: 170, col: '#9fd8ff', basic: true, opacity: 0.14, cast: false, recv: false });
  const mag = K.group({ parent: g, x: 0, y: -150, z: -20 }); K.torus({ parent: mag, x: 0, y: -30, r: 30, t: 12, arc: Math.PI, col: '#e8423a', rz: Math.PI }); for (const k of [-1, 1]) K.box({ parent: mag, x: k * 30, y: -20, w: 22, h: 20, d: 24, col: '#d8dce8', metal: 0.8 });
  const junk = []; for (let i = 0; i < 18; i++) junk.push(K.box({ parent: g, x: 0, y: 0, w: 26 + (i % 3) * 8, h: 5, d: 8, col: ['#a8b4c8', '#d9822a', '#ffd23a', '#e8423a'][i % 4], metal: 0.6 }));
  return (t, dt) => {
    const ph = getF('volt_boss_p', 0), B = VOLT.boss; shield.visible = ph === 0 && !B.coil; mag.visible = ph >= 1;
    arms.forEach((arm, i) => { arm.rotation.z = Math.sin(t * 2 + i * 3) * 0.3 + (i ? -0.2 : 0.2); });
    g.rotation.z = Math.sin(t * 1.4) * 0.05;
    const m = B.magnet || 0; if (m > 0 && m < 1) B.magnet = Math.min(1, m + dt * 0.7);
    junk.forEach((j, i) => { if (!m) { j.visible = false; return; } j.visible = true; const u = Math.min(1, B.magnet * 1.6 - (i % 6) * 0.08); const sx = (M3.hsh(i) - 0.5) * 1400, sy = -300 - M3.hsh(i * 3) * 200; const tx = (M3.hsh(i * 5) - 0.5) * 160, ty = 20 + M3.hsh(i * 7) * 160; j.position.set(sx + (tx - sx) * Math.max(0, u), sy + (ty - sy) * Math.max(0, u), 60); j.rotation.z = t * 3 * (1 - u) + i; });
  };
};
{ const oe = SCENES.volt_core.onEnter; SCENES.volt_core.onEnter = function () { const g = voltA('volt_core', 'Headmaster Gallant'); if (F('volt_boss_won') && g) { g.x = 1000; g.y = 460; } oe.call(this); }; }

// ---------- The Bottle (interior) ----------
SCENES.volt_bottle.env3d = { sky: ['#3a88e0', '#8fd0ff', '#e8f4ff'], fog: ['#cfe6ff', 3000, 14000], sun: ['#fff2dc', 1.7, [-0.4, 0.8, 0.5]], hemi: ['#d8e8ff', '#6a7a98', 0.95], bloom: [0.4, 0.5, 0.9], exposure: 0.95 };
SCENES.volt_bottle.set3d = function (K) {
  const W_ = this.w;
  // clouds below, the city far down
  for (let i = 0; i < 6; i++) K.cloud({ x: -600 + i * 600, y: 760 + (i % 2) * 60, z: -1800 - (i % 3) * 400, s: 2.2, drift: 10 });
  voltSkyline(K, { w: W_, gy: 1500, zFar: -4400, zMid: -2600, seed: 10 });
  // curved glass wall and tiers
  for (let i = 0; i < 14; i++) { const a = -0.9 + i / 13 * 1.8, x = 750 + Math.sin(a) * 1000, z = -330 - (1 - Math.cos(a)) * 700; K.box({ x, y: 640, w: 160, h: 800, d: 8, z, col: '#cfeeff', opacity: 0.22, rough: 0.05, metal: 0.3, ry: -a, cast: false }); K.box({ x: x + 78 * Math.cos(a), y: 640, w: 8, h: 800, d: 12, z: z - 78 * Math.sin(a), col: VOLT_C3.brass, metal: 0.6 }); }
  // cell doors: 3 on the floor, 4 on the middle tier, 2 on the top tier (the locker code!)
  const cell = (x, y, n, z = -210) => { K.box({ x, y, w: 120, h: 130, d: 80, z: z - 30, col: '#5a6274', metal: 0.4 }); K.box({ x, y: y - 4, w: 96, h: 110, d: 4, z: z + 12, col: '#2a2440', glow: 0.1 }); for (let i = 0; i < 6; i++) K.cyl({ x: x - 40 + i * 16, y: y - 4, z: z + 16, r: 2.5, h: 110, col: VOLT_C3.steel, metal: 0.85 }); K.box({ x, y: y - 112, w: 120, h: 18, d: 8, z: z + 14, col: VOLT_C3.brass, metal: 0.6 }); voltPoster(K, { x, y: y - 121, z: z + 19, w: 30, h: 14, key: 'vcell' + n, draw(c, w, h) { c.fillStyle = INK; c.font = '800 11px Nunito'; c.textAlign = 'center'; c.fillStyle = '#1e1a30'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffe14a'; c.fillText(String(n), w / 2, 11); } }); K.glow({ x, y: y - 60, z: z - 10, r: 50, col: '#ffe7a0', opacity: 0.35 }); };
  [440, 700, 960].forEach((x, i) => cell(x, 460, 7 + i));
  [400, 560, 720, 880].forEach((x, i) => cell(x, 310, 3 + i, -230));
  [620, 820].forEach((x, i) => cell(x, 170, 1 + i, -250));
  // the Warden's locker + the lift
  K.box({ x: 1330, y: 460, w: 70, h: 160, d: 50, z: -60, col: '#6a7a9a', metal: 0.5, tex: 'metal', tile: 40 }); for (let i = 0; i < 3; i++) K.cyl({ x: 1312 + i * 18, y: 0, z: -34, r: 7, h: 6, col: '#d8dce8', metal: 0.8, rx: Math.PI / 2 }).position.set(1312 + i * 18, -380, -32);
  for (const k of [-1, 1]) K.box({ x: 100 + k * 50, y: 460, w: 8, h: 220, d: 8, z: -60, col: VOLT_C3.brass, metal: 0.6 }); K.box({ x: 100, y: 240, w: 110, h: 10, d: 10, z: -60, col: VOLT_C3.brass }); voltNeon(K, { x: 100, y: 214, z: -50, w: 110, h: 30, text: 'LIFT ↓', col: '#5aff8a' });
  voltNeon(K, { x: 395, y: 110, z: -300, w: 260, h: 50, text: 'THE BOTTLE', col: '#3ae8ff', sub: 'BE GOOD. IT’S A LONG WAY DOWN.', col2: '#ffe14a' });   // left of cells 1 and 2 (it hung behind them and only "OTTLE / LONG WA" showed)
  K.light({ x: 400, y: 200, z: 60, col: '#fff0d0', int: 1.2, dist: 700 }); K.light({ x: 1100, y: 200, z: 60, col: '#fff0d0', int: 1.2, dist: 700 });
  K.motes({ x1: 0, x2: W_, y1: 60, y2: 440, z1: -300, z2: 60, n: 40, kind: 'float', col: '#ffffff', size: 5, opacity: 0.5 });
};
for (const n of ['Tether Lift', 'Locker Sign', 'Warden’s Locker']) voltA('volt_bottle', n).model3d = () => { };
voltA('volt_bottle', VOLT_N.gloop).model3d = (K) => { const g = K.group({ x: 0, y: 0, z: 0, dynamic: true }); K.sphere({ parent: g, x: 0, y: -40, r: 44, sy: 0.9, col: '#5ae85a', rough: 0.15, glow: 0.12 }); for (const k of [-1, 1]) { K.sphere({ parent: g, x: k * 16, y: -56, z: 36, r: 10, col: '#fff' }); K.sphere({ parent: g, x: k * 16, y: -56, z: 44, r: 4.5, col: '#1e1a30' }); } K.cyl({ parent: g, x: 0, y: -84, r: 10, h: 12, col: VOLT_C3.yellow }); return (t) => { const w = 1 + Math.sin(t * 3) * 0.05; g.scale.set(w, 1 / w, w); }; };
voltA('volt_park', 'Gloopling').model3d = (K) => PETS.volt_gloopling.model3d(K, {});

// ---------- platform models (assigned at load: the engine builds platforms before set3d runs) ----------
// The crates you climb on Pier 9. The two lower stacks stand on the dock and the top crate hangs from the crane; all are set back
// from the walking line. (They used to float in the air ON that line, and the lowest cut through the head of anyone walking under it.)
for (const p of SCENES.volt_pier.plats) p.model3d = (K2, pp) => {
  const Z = -62, cols = ['#c68b52', '#e8a87c', '#b9824e'], hang = pp.y < 200, tall = hang ? 70 : 460 - pp.y, n = Math.max(1, Math.round(tall / 80)), ch = tall / n;
  // (one colour per stack and straps in the slat colour, so each stack still bakes into two draw calls: this scene is at its budget)
  for (let i = 0; i < n; i++) { K2.box({ x: pp.w / 2, y: ch * (i + 1), w: pp.w, h: ch - 1, d: 90, z: Z, col: cols[Math.round(pp.y) % 3], tex: 'planks', tile: 46, r: 3 }); for (const k of [-1, 1]) K2.box({ x: pp.w / 2 + k * (pp.w / 2 - 6), y: ch * (i + 1), w: 8, h: ch, d: 92, z: Z, col: '#8a5a34' }); }
  if (hang) { const up = pp.y - 62, back = -236 - Z, len = Math.hypot(up, back); for (const k of [-1, 1]) K2.box({ x: pp.w / 2 + k * 26, y: -up / 2 + len / 2, z: Z + back / 2, w: 4, h: len, d: 4, col: '#8a5a34', rx: Math.atan2(back, up) }); }
};
for (const p of SCENES.volt_academy.plats) p.model3d = (K2, pp) => { K2.box({ x: pp.w / 2, y: 16, w: pp.w, h: 16, d: 90, z: -60, col: '#e6dcc8', tex: 'stone', tile: 60 }); for (let x = 6; x < pp.w; x += 16) K2.cyl({ x, y: 0, z: -18, r: 3, h: 26, col: '#f4ead8' }); K2.box({ x: pp.w / 2, y: -26, w: pp.w, h: 5, d: 8, z: -18, col: '#f4ead8' }); };
SCENES.volt_gym.plats.slice(0, 3).forEach((p) => { p.model3d = (K2, pp) => { K2.box({ x: pp.w / 2, y: 6, w: pp.w, h: 6, d: 60, z: -60, col: '#cfeeff', opacity: 0.5, rough: 0.1 }); const b = K2.sphere({ x: pp.w / 2, y: -26, z: -40, r: 46, sx: 1.05, sy: 0.6, sz: 0.8, col: '#ff4ad8', rough: 0.25, glow: 0.1 }); K2.cone({ x: pp.w / 2, y: 4, z: -40, r: 6, h: 10, col: '#ff4ad8' }); }; });
  SCENES.volt_gym.plats[3].model3d = (K2, pp) => { K2.box({ x: pp.w / 2, y: 16, w: pp.w, h: 16, d: 80, z: -50, col: '#2f5ac8', metal: 0.4 }); for (let x = 8; x < pp.w; x += 22) K2.cyl({ x, y: 0, z: -12, r: 2.5, h: 34, col: VOLT_C3.yellow, metal: 0.4 }); K2.box({ x: pp.w / 2, y: -34, w: pp.w, h: 4, d: 6, z: -12, col: VOLT_C3.yellow, metal: 0.4 }); };
SCENES.volt_harbor.plats.filter((q) => q.s === 'wood').forEach((p) => { p.model3d = (K2, pp) => { K2.box({ x: pp.w / 2, y: 40, w: pp.w, h: 40, d: 80, z: 0, col: '#c68b52', tex: 'planks', tile: 40, r: 3 }); }; });
SCENES.volt_tramyard.plats[1].model3d = () => { }; SCENES.volt_tramyard.plats[2].model3d = () => { };
SCENES.volt_tramyard.plats[0].model3d = (K2, pp) => { K2.box({ x: pp.w / 2, y: 85, w: pp.w, h: 85, d: 70, z: -36, col: '#b9824e', tex: 'planks', tile: 40, r: 3 }); };
SCENES.volt_roofs.plats[1].model3d = (K2, pp) => { K2.box({ x: pp.w / 2, y: 10, w: pp.w, h: 10, d: 60, z: -20, col: '#cfd6e4', metal: 0.5 }); };
SCENES.volt_roofs.plats[0].model3d = (K2, pp) => { K2.box({ x: pp.w / 2, y: 8, w: pp.w, h: 8, d: 130, z: -40, col: '#5a6274', metal: 0.5 }); for (let x = 6; x < pp.w; x += 18) K2.cyl({ x, y: 0, z: 20, r: 2, h: 26, col: '#5a6274' }); };
SCENES.volt_roofs.plats[2].model3d = SCENES.volt_roofs.plats[3].model3d = (K2, pp) => { K2.box({ x: pp.w / 2, y: 18, w: pp.w, h: 18, d: 90, z: -40, col: '#e6dcc8', tex: 'stone', tile: 60 }); for (let x = 8; x < pp.w; x += 18) K2.cyl({ x, y: 0, z: 0, r: 3, h: 24, col: '#f4ead8' }); };
SCENES.volt_roofs.plats[4].model3d = (K2, pp) => { K2.box({ x: pp.w / 2, y: 10, w: pp.w, h: 10, d: 70, z: -10, col: '#a0703a', tex: 'planks', tile: 30 }); };
SCENES.volt_park.plats[0].model3d = (K2, pp) => { const s = K2.sphere({ x: pp.w / 2, y: 4, z: 0, r: pp.w / 2 + 6, sy: 0.4, col: VOLT_C3.slime, rough: 0.15, glow: 0.18, emissive: '#2a8a2a' }); };
for (const p of SCENES.volt_chase.plats) if (p.crumble) p.model3d = (K2, pp) => { K2.box({ x: pp.w / 2, y: 16, w: pp.w, h: 16, d: 80, col: '#e6dcc8', tex: 'stone', tile: 50 }); for (let i = 1; i < 3; i++) K2.box({ x: pp.w * i / 3, y: 17, w: 3, h: 18, d: 82, col: '#3a2a20' }); };
for (const p of SCENES.volt_core.plats) p.model3d = (K2, pp) => { K2.box({ x: pp.w / 2, y: 16, w: pp.w, h: 16, d: 80, z: -20, col: '#4a5468', metal: 0.5, tex: 'metal', tile: 40 }); K2.box({ x: pp.w / 2, y: 2, w: pp.w + 4, h: 4, d: 82, z: -20, col: VOLT_C3.yellow }); for (const x of [10, pp.w - 10]) K2.cyl({ x, y: 460 - pp.y, z: -50, r: 5, h: 460 - pp.y - 16, col: '#3a4256', metal: 0.5 }); };
SCENES.volt_bottle.plats.forEach((p) => { p.model3d = (K2, pp) => { K2.box({ x: pp.w / 2, y: 12, w: pp.w, h: 12, d: 110, z: -40, col: '#8a96aa', metal: 0.5, tex: 'metal', tile: 40 }); for (let x = 10; x < pp.w; x += 26) K2.cyl({ x, y: 0, z: 14, r: 2, h: 30, col: VOLT_C3.brass, metal: 0.6 }); K2.box({ x: pp.w / 2, y: -30, w: pp.w, h: 3, d: 4, z: 14, col: VOLT_C3.brass, metal: 0.6 }); }; });
for (const cr of SCENES.volt_core.crates) cr.model3d = cr.id === 'volt_cu' ? (K) => { K.box({ x: 0, y: 0, w: 64, h: 64, d: 64, col: VOLT_C3.copper, metal: 0.85, rough: 0.3, r: 5 }); K.picture({ x: 0, y: -32, z: 33, w: 44, h: 26, alpha: true, res: 4, key: 'vcu', draw(c, w, h) { c.fillStyle = '#3a1a0a'; c.font = '800 20px Nunito'; c.textAlign = 'center'; c.fillText('Cu', w / 2, 15); c.font = '800 8px Nunito'; c.fillText('COPPER', w / 2, 24); } }); } : (K) => { K.box({ x: 0, y: 0, w: 64, h: 64, d: 64, col: '#24222a', rough: 0.95, r: 10 }); K.picture({ x: 0, y: -32, z: 33, w: 50, h: 20, alpha: true, res: 4, key: 'vrb', draw(c, w, h) { c.fillStyle = '#ffd23a'; c.font = '800 11px Nunito'; c.textAlign = 'center'; c.fillText('RUBBER', w / 2, 14); } }); };

// ============================================================
// map, card, stamp and comics
// ============================================================
function voltMapArt(c, t) {
  ell(c, 0, 8, 120, 34); fs(c, '#e8d29a');
  ell(c, 0, 0, 104, 28); fs(c, '#7fc46a');
  const b = [[-80, 40, '#e8a87c'], [-50, 70, '#7fb6d8'], [-20, 96, '#f2d38a'], [12, 80, '#c47a9a'], [42, 60, '#8fc7a0'], [70, 44, '#a89ad8']];
  for (const [x, h, col] of b) { rr(c, x - 12, -h, 26, h, 3); fs(c, col); c.fillStyle = 'rgba(255,240,170,.9)'; for (let y = -h + 8; y < -8; y += 12) { c.fillRect(x - 7, y, 5, 5); c.fillRect(x + 3, y, 5, 5); } }
  c.save(); c.translate(0, -140 + Math.sin(t * 1.2) * 4); c.globalAlpha = 0.9; rr(c, -22, -10, 44, 56, 18); fs(c, '#cfeeff'); rr(c, -9, -28, 18, 20, 4); fs(c, '#d9aa4c'); c.fillStyle = '#ffe7a0'; for (let i = 0; i < 3; i++) c.fillRect(-14 + i * 10, 14, 6, 8); c.restore();
  c.strokeStyle = '#3a3f55'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -94 + Math.sin(t * 1.2) * 4); c.quadraticCurveTo(30, -50, 60, -30); c.stroke();
  if (Math.sin(t * 3) > 0.6) { c.strokeStyle = '#ffe14a'; c.lineWidth = 3; c.beginPath(); c.moveTo(40, -170); c.lineTo(26, -150); c.lineTo(36, -150); c.lineTo(20, -128); c.stroke(); }
}
function voltMap3d(K, R) {
  const s = R / 100;
  K.sphere({ x: 0, y: 6, r: R, sy: 0.16, col: '#ecd39a', tex: 'sand', rough: 1 });
  K.sphere({ x: 0, y: 0, r: R * 0.82, sy: 0.2, col: '#7fc46a', tex: 'grass', rough: 1 });
  const towers = [[-55, -10, 40, 70, '#e8a87c'], [-28, 14, 30, 100, '#7fb6d8'], [0, -18, 36, 130, '#f2d38a'], [26, 10, 30, 90, '#c47a9a'], [52, -6, 34, 64, '#8fc7a0'], [-6, 32, 26, 54, '#a89ad8'], [40, 34, 24, 44, '#e07a5a']];
  for (const [x, z, w, h, col] of towers) { K.box({ x: x * s, y: -6, z: z * s, w: w * s, h: h * s, d: w * s, col, rough: 0.8 }); for (let k = 0; k < 3; k++) K.box({ x: x * s, y: -6 - (h * (k + 1) / 4) * s, z: (z + w / 2 + 0.5) * s, w: w * 0.7 * s, h: 4 * s, d: 1, col: '#ffe7a0', glow: 1.2, cast: false }); }
  K.cyl({ x: 0, y: -6 - 130 * s, z: -18 * s, r: 2 * s, h: 30 * s, col: '#ffd23a', metal: 0.6 });
  // the Bottle floating above, tethered to the island
  const g = K.group({ x: 84 * s, y: -64 * s, z: -10 * s, s: s * 0.2, dynamic: true });
  K.into(g, () => { K.lathe({ x: 0, y: 0, pts: [[0, 0], [100, -6], [132, -60], [138, -200], [120, -262], [64, -306], [46, -330], [46, -372], [0, -372]], col: '#cfeeff', opacity: 0.5, rough: 0.05, metal: 0.3, seg: 20, cast: false }); K.cyl({ x: 0, y: 18, r: 104, h: 20, col: '#d9aa4c', metal: 0.7 }); K.cyl({ x: 0, y: -372, r: 54, h: 30, col: '#d9aa4c', metal: 0.7 }); for (const [y, n] of [[-226, 2], [-156, 4], [-86, 3]]) for (let i = 0; i < n; i++) K.box({ x: (i - (n - 1) / 2) * 40, y, z: 90, w: 22, h: 30, d: 4, col: '#ffe7a0', glow: 1.6, cast: false }); K.glow({ x: 0, y: 40, r: 140, col: '#9fd8ff', opacity: 0.7 }); });
  K.rope({ pts: [[84 * s, -60 * s, -10 * s], [80 * s, -34 * s, 0], [66 * s, -8 * s, 10 * s]], r: 1.6 * s, col: '#3a3f55' });
  const y0 = g.position.y; K.anim((t) => { g.position.y = y0 + Math.sin(t * 1.2) * 6 * s; g.rotation.y = t * 0.2; });
}
function voltCardArt(c, t, w, h) {
  c.fillStyle = vgrad(c, 0, h, ['#2f7fe0', '#7cc4ff', '#ffe6b0']); c.fillRect(0, 0, w, h);
  voltHalftone(c, w, h, 'rgba(255,255,255,.12)', 12);
  for (let i = 0; i < 14; i++) { const x = i * 38 - 10, bh = 50 + (i * 37 % 70); c.fillStyle = ['#e8a87c', '#7fb6d8', '#f2d38a', '#c47a9a', '#8fc7a0', '#a89ad8'][i % 6]; c.fillRect(x, h - bh, 32, bh); c.fillStyle = 'rgba(255,240,170,.9)'; for (let y = h - bh + 8; y < h - 6; y += 12) { c.fillRect(x + 6, y, 6, 6); c.fillRect(x + 18, y, 6, 6); } }
  c.save(); c.translate(360, 70 + Math.sin(t * 1.2) * 4); c.globalAlpha = 0.9; rr(c, -30, -20, 60, 74, 24); fs(c, '#cfeeff'); rr(c, -12, -40, 24, 24, 5); fs(c, '#d9aa4c'); c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-6, -10); c.lineTo(6, 8); c.lineTo(-4, 24); c.stroke(); c.restore();
  c.strokeStyle = '#ffe14a'; c.lineWidth = 6; c.beginPath(); c.moveTo(440, 0); c.lineTo(400, 30); c.lineTo(420, 34); c.lineTo(380, 62); c.stroke();
  voltBurstShape(c, 110, 74, 62, 12, '#ffe14a'); c.fillStyle = '#e8423a'; c.font = '800 26px Sniglet, Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ZAP!', 110, 76);
  const cols = ['#5fc8ff', '#c86aff', '#c8c8d8', '#6aee6a']; cols.forEach((col, i) => { const a = t * 1.3 + i * 1.6; c.fillStyle = col; circ(c, 360 + Math.cos(a) * (70 + i * 10), 80 + Math.sin(a) * 40, 6); c.fill(); });
}
function voltStampArt(c, t) {
  voltBurstShape(c, 0, 0, 86, 16, '#ffcf2a');
  circ(c, 0, 0, 58); fs(c, '#2f5ac8', 4);
  c.fillStyle = '#ffe14a'; c.beginPath(); c.moveTo(8, -44); c.lineTo(-22, 6); c.lineTo(-2, 6); c.lineTo(-12, 46); c.lineTo(24, -10); c.lineTo(4, -10); c.closePath(); fs(c, '#ffe14a', 3);
  c.font = '800 15px Sniglet, Nunito'; c.textAlign = 'center'; c.fillStyle = '#fff6e0'; c.lineWidth = 4; c.strokeStyle = INK; c.strokeText('VOLTAGE BAY', 0, 78); c.fillText('VOLTAGE BAY', 0, 78);
}
// ---------- comics ----------
function voltPanelCity(c, w, h, stops, cracked) {
  panelBg(c, w, h, stops || ['#2f7fe0', '#7cc4ff', '#ffe6b0']); voltHalftone(c, w, h, 'rgba(255,255,255,.1)', 10);
  for (let i = 0; i < Math.ceil(w / 34); i++) { const x = i * 34 - 6, bh = 40 + (i * 41 % 60); c.fillStyle = ['#e8a87c', '#7fb6d8', '#f2d38a', '#c47a9a', '#8fc7a0'][i % 5]; c.fillRect(x, h - bh, 30, bh); c.fillStyle = 'rgba(255,240,170,.85)'; for (let y = h - bh + 6; y < h - 4; y += 10) c.fillRect(x + 8, y, 5, 5); }
}
function voltPanelBottle(c, x, y, s, cracked) { c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha = 0.92; rr(c, -30, -20, 60, 74, 24); fs(c, '#cfeeff'); rr(c, -12, -40, 24, 24, 5); fs(c, '#d9aa4c'); c.globalAlpha = 1; c.fillStyle = '#ffe7a0'; for (const [yy, n] of [[-6, 2], [12, 4], [30, 3]]) for (let i = 0; i < n; i++) c.fillRect(-(n * 9) / 2 + i * 9 + 1, yy, 6, 8); if (cracked) { c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(-10, -18); c.lineTo(6, 4); c.lineTo(-6, 20); c.lineTo(10, 48); c.stroke(); } c.restore(); }
function voltComicIntro() {
  return [[
    { caption: 'Voltage Bay: the brightest city in the isles. Neon signs. A hero academy. And floating over the harbor…', wide: true, draw(c, t, w, h) { voltPanelCity(c, w, h); voltPanelBottle(c, w * 0.62, 70 + Math.sin(t) * 4, 1.3, false); c.strokeStyle = '#3a3f55'; c.lineWidth = 3; c.beginPath(); c.moveTo(w * 0.62, 130); c.quadraticCurveTo(w * 0.5, 190, w * 0.2, h); c.stroke(); panelBubble(c, w * 0.3, 70, 'THE BOTTLE: twelve years, zero escapes!', w * 0.5, 80); } },
  ], [
    { caption: 'Its cells hold the four silliest supervillains you will ever meet.', draw(c, t, w, h) { panelBg(c, w, h, ['#2a2450', '#5a4a8a']); voltHalftone(c, w, h, 'rgba(255,255,255,.08)', 9); ['sogg', 'stat', 'baron'].forEach((v, i) => panelPerson(c, VOLT_LOOK[v], 42 + i * 72, 200, 0.95, { mood: 'smug', facing: i % 2 ? -1 : 1 })); c.fillStyle = '#6aee6a'; c.beginPath(); c.ellipse(260, 190, 26, 22, 0, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(252, 182, 6, 0, TAU); c.arc(268, 182, 6, 0, TAU); c.fill(); panelSfx(c, 'BORED!', 150, 50, 30, '#ffe14a'); } },
    { caption: 'Today, {name} flies in for a nice, quiet visit.', draw(c, t, w, h) { voltPanelCity(c, w, h); c.save(); c.translate(80 + Math.sin(t) * 6, 90); c.scale(0.9, 0.9); drawKitefish(c, t, 0.6); c.restore(); panelPlayer(c, 200, 210, 1.1, { mood: 'happy' }); panelBubble(c, 200, 70, 'Sunny! Calm! What could go wrong?', 200, 90); } },
    { caption: 'The forecast is wrong.', draw(c, t, w, h) { panelBg(c, w, h, ['#2a2a4a', '#6a6a8a']); voltPanelBottle(c, 150, 120, 1.4, true); c.strokeStyle = '#ffe14a'; c.lineWidth = 6; c.beginPath(); c.moveTo(250, 0); c.lineTo(200, 40); c.lineTo(222, 44); c.lineTo(170, 90); c.stroke(); panelSfx(c, 'KRAK!', 90, 50, 40, '#ffe14a'); } },
  ]];
}
function voltComicOutro() {
  return [[
    { caption: F('volt_first_responder') ? `First on the scene: ${VOLT_N[getF('volt_first_responder')]}. The Bottle’s new rescue crew starts work on Monday.` : 'The Bottle shines again. Gallant is back in school, this time on the other side of the glass.', draw(c, t, w, h) { voltPanelCity(c, w, h); voltPanelBottle(c, 150, 100 + Math.sin(t) * 3, 1.6, false); c.fillStyle = 'rgba(159,216,255,.25)'; c.beginPath(); c.arc(150, 110, 80, 0, TAU); c.fill(); } },
    { caption: `Voltage Bay has a new hero: ${voltHN()}!`, draw(c, t, w, h) { voltPanelCity(c, w, h, ['#ff9a7a', '#ffd6a0', '#fff3d6']); panelPerson(c, { ...S.look, ...voltSuitLook() }, 150, 216, 1.3, { mood: 'happy' }); for (let i = 0; i < 20; i++) { c.fillStyle = ['#ff4ad8', '#3ae8ff', '#ffe14a', '#5aff8a'][i % 4]; c.fillRect((i * 53 + t * 40) % w, (i * 37 + t * 60) % h, 6, 4); } panelSfx(c, 'HOORAY!', 150, 44, 34, '#ffe14a'); } },
    { caption: F('volt_byline') ? 'Twelve new bylines. No more league table. Zippy gets the first copy.' : 'Every kid in the city gets a map of the way home. Zippy draws the cover.', draw(c,t,w,h) {
      voltPanelCity(c,w,h); panelPerson(c,VOLT_LOOK.scoop,w * 0.25,h,1.2,{mood:'happy'});
      panelPerson(c,VOLT_LOOK.kid,w * 0.73,h,1.15,{mood:'happy',facing:-1});
      casePanel(c,w/2-63,h-62,126,45,'#fff1ce'); caseLabel(c,'EXTRA!',w/2,h-39,20,'#af3542');
    } },
  ]];
}

// THE PERFECT SCORE. Before an accusation, audit a journalist’s sources.
// This does not change the suspect board or reveal which suspect opened the hatch.
const voltPressActive = () => !F('volt_accused') && !F('volt_press_done') && voltCaps() === 4;
function voltPressGoal() {
  if (!F('volt_press')) return 'Ask Scoop in Sparkline Plaza about the league.';
  if (!F('volt_roster')) return 'Audit the blue league stand in the Training Dome.';
  if (!F('volt_garage')) return 'Run the blue rescue simulator at the Tram Yard.';
  if (!F('volt_negative')) return 'Develop the photos at the Pier 9 press stand.';
  return F('volt_press_done') ? 'Return to the Warden’s case board at City Hall.' : 'Choose a front page with Scoop in the plaza.';
}
ITEMS.volt_logbook = { name:'The league scorebook', desc:'Yesterday’s results from tomorrow’s paper.',
  icon(c) { rr(c,10,4,44,55,4); fs(c,'#85bae4',3); voltLeagueMark(c,32,31,20); },
  read:()=>({title:'Hero League • Standings', style:'paper', text:[
    'One rescue per runner, team and place, per event. Any score without a witness must be struck out.',
    F('volt_roster')?'Three events. The extra points went to an entrant listed only as CAPE ONE.':'',
    F('volt_garage')?'A child opened every emergency lane. The cameras stayed trained on the man waving in the foreground.':'',
    F('volt_negative')?'Roll 237. Photographed yesterday. A medal ceremony for a jailbreak that hadn’t happened.':'',
    F('volt_press_done')? F('volt_byline')?'The front page will give every runner a byline.':'The front page will show every safe route home.':voltPressGoal(),
  ].filter(Boolean).join('\n')}) };
function voltPressBrief() {
  if (!F('volt_press')) return say([
    ['Scoop','You’re all over the league table! Look at that photo. Your cape. My signature. And… those aren’t your feet.'],
    ['me','Those are school shoes. How many of my points actually belong to somebody else?'],
    ['Scoop','Oh crumbs. The camera gave you credit for everyone in the picture. I put your name on the front page.'],
    () => { give('volt_logbook'); setF('volt_press'); },
    ['Scoop','Start at the blue stand in the Training Dome. The runners kept their own records. Compare them with mine.']]);
  if (!F('volt_negative')) return say([['Scoop',voltPressGoal()]]);
  say([['Scoop','Two. Three. Seven. The courier delivered that roll yesterday. But here’s our medal ceremony for TODAY’S jailbreak. Rehearsed, lit and ready to print.'],
    ['me','The whole league was set up to give one person the title. Who paid you for that picture?'],
    ['Scoop','Anonymous order. Peppermint stuck to the envelope. I’m printing a correction. What else goes on page one?'],
    { choices:[
      ['Credit every school runner.',[() => { setF('volt_byline'); setF('volt_press_done'); },['Scoop','Twelve names and twelve photos of those amazing shoes.']]],
      ['Print a safe route for every kid.',[() => setF('volt_press_done'),['Scoop','A fold-out guide to the crossings. It’ll look good on a fridge.']]],
    ] },
    ['Scoop','The Warden will want this roll. Finish the case board in City Hall.']]);
}

// Exact cover: every runner, district and team is credited once. We keep the
// conflicting reports visible so the player can reason in either direction.
function voltRosterBoards() {
  const reports = [
    [[2,1,0],[0,1,0],[0,2,0],[2,0,0],[1,2,2],[0,2,2],[2,0,1]],
    [[1,2,2],[3,1,1],[3,1,3],[3,2,0],[2,3,0],[2,0,1],[0,0,0],[0,3,0],[3,0,1]],
    [[1,2,0],[2,2,1],[3,3,1],[2,4,4],[0,1,3],[4,1,1],[4,0,2],[1,2,2],[1,4,1],[1,2,1],[4,4,0]],
  ];
  const columns = [['Zippy','Mo','Fia','Dee','Jin'],['Pier','Gym','Tram','Park','Bank'],['Owl','Cat','Bat','Eel','Fox']];
  return reports.map((cards,index)=>{
    const n = 3 + index;
    const fits = (a,b) => cards[a].every((v,k)=>v!==cards[b][k]);
    const find = (picked=[],first=0) => {
      if(picked.length===n)return picked;
      for(let j=first;j<cards.length;j++)if(picked.every(k=>fits(k,j))){
        const result=find([...picked,j],j+1);
        if(result)return result;
      }
    };
    const answer=find();
    return {
      name:['The junior relay','Double billing','The final standings'][index],bg:['#253961','#1d2138'],
      start:()=>[], won:a=>a.length===n,
      note:a=>a.length+' / '+n+' reports. No repeated runner, place or team.',
      tips:['A runner, place or team appearing on just one card makes that card essential.', 'Cover those rare names first. Then rule out cards sharing any word.'],
      guide(a){const bad=a.find(j=>!answer.includes(j));return bad!=null?'Remove report '+(bad+1)+'.':'Select report '+(answer.find(j=>!a.includes(j))+1)+'.';},
      result:['Two medals for a single rescue.','A mysterious extra point for Cape One.','It happened at all three events.'][index],
      pick(x,y){for(let i=0;i<cards.length;i++)if(inRect(x,y,11+233*(i%3),79+Math.floor(i/3)*77,228,72))return i;},
      move(a,k){
        const here=a.indexOf(k);
        if(here>=0){a.splice(here,1);return;}
        const conflict=a.find(j=>!fits(k,j));
        if(conflict!=null)return 'That overlaps report '+(conflict+1)+'. Tap the selected report to remove it.';
        a.push(k);
      },
      paint(c,a){
        caseLabel(c,'Each report lists the runner, the place and the team.',360,57,18);
        cards.forEach((card,i)=>{
          const x=11+233*(i%3),y=79+Math.floor(i/3)*77,on=a.includes(i);
          casePanel(c,x,y,228,72,on?'#85e9bf':'#fff0c7');
          caseLabel(c,(on?'✓  ':'')+'REPORT '+(i+1),x+114,y+19,14,'#805244');
          caseLabel(c,card.map((v,j)=>columns[j][v]).join('  •  '),x+114,y+46,18,INK,209);
        });
      },
    };
  });
}

// On the training model, trailers can only move parallel to their tracks.
// Vehicle cells use row-major positions. One north/south step is six cells.
function voltYardBoards() {
  const layouts = [
    [[12,1,2],[11,6,3],[8,6,3],[28,6,2],[15,6,2]],
    [[12,1,2],[28,6,2],[4,1,2],[23,6,3],[21,1,2],[2,6,3],[24,1,3]],
    [[12,1,2],[16,6,2],[25,1,2],[2,6,3],[3,6,2],[10,1,2],[21,6,2],[33,1,3],[28,1,2]],
  ];
  return layouts.map((cars,index)=>{
    const moves = cars.flatMap((_,i)=>[i+1,-1-i]);
    const won = a=>a[0]===16;
    const advance=(a,k)=>{
      const i=Math.abs(k)-1, [,d,n]=cars[i], to=a[i]+d*(k<0?-1:n);
      if(to<0||to>=36||d===1&&Math.floor(a[i]/6)!==Math.floor(to/6))return null;
      if(a.some((v,j)=>{const q=(to-v)/cars[j][1];return Number.isInteger(q)&&q>=0&&q<cars[j][2];}))return null;
      const next=a.slice(); next[i]+=Math.sign(k)*d;return next;
    };
    const rect=(a,i)=>{
      const [,d,n]=cars[i];
      return [198+a[i]%6*54,59+Math.floor(a[i]/6)*54,54*(d===1?n:1)-4,54*(d===1?1:n)-4];
    };
    return {
      name:['The emergency lane','Festival traffic','The last school bus'][index],bg:['#132b47','#493752'],
      start:()=>cars.map(v=>v[0]), won,
      note:()=> 'Tap either end to slide a vehicle. Drive bus 1 to the right exit.',
      tips:['Only the yellow bus needs to leave. Make space above or below the third row.', 'A long vehicle needs three clear spaces to get out of the bus lane.'],
      guide(a){
        const k=caseFirstMove(a,moves,advance,won,b=>b.join());
        if(k==null)return 'Undo your last move.';
        return 'Slide vehicle '+Math.abs(k)+' one space '+(cars[Math.abs(k)-1][1]===1 ? k>0?'right.':'left.' : k>0?'down.':'up.');
      },
      result:['Ten children aboard.','The crossing guard kept the lane clear.','A school shoe print on the switch!'][index],
      pick(x,y,a){
        for(let i=0;i<a.length;i++){
          const [u,v,w,h]=rect(a,i);
          if(inRect(x,y,u,v,w,h))return (i+1)*((w>h?x-u<w/2:y-v<h/2)?-1:1);
        }
      },
      move(a,k){const next=advance(a,k);if(!next)return 'Blocked. Move the vehicle in its way.'; a.splice(0,a.length,...next);},
      paint(c,a,t){
        casePanel(c,190,51,340,334,'#273547');
        for(let j=0;j<36;j++)casePanel(c,198+j%6*54,59+Math.floor(j/6)*54,50,50,'#495777','#29374c',6);
        caseLabel(c,'EXIT  →',603+Math.sin(t*3)*4,193,23,'#ffdf7a');
        caseLabel(c,'BUS  1',105,193,22,'#ffdf7a');
        a.forEach((_,i)=>{
          const [x,y,w,h]=rect(a,i);
          casePanel(c,x,y,w,h,i===0?'#ffd551':i%2?'#76cddd':'#ff967e');
          caseLabel(c,i+1,x+w/2,y+h/2,20,INK);
          for(const k of [-1,1]){
            const u=x+w/2+(w>h?k*(w/2-17):0),v=y+h/2+(h>w?k*(h/2-17):0);
            caseLabel(c,w>h?k>0?'▶':'◀':k>0?'▼':'▲',u,v,15,INK);
          }
        });
      },
    };
  });
}

// Develop the film number from the surviving horizontal and vertical strips.
// Read clues as runs of adjacent exposed cells, separated by at least one blank.
function voltFilmBoards() {
  const negatives = [
    ['11111','00001','11111','10000','11111'],
    ['111111','000011','001110','000011','000011','111111'],
    ['1111111','0000011','0000110','0001100','0011000','0011000','0011000'],
  ];
  return negatives.map((rows,i)=>{
    const n=rows.length,goal=rows.join(''),d=Math.floor(285/n),x0=275,y0=98;
    const clues=s=>s.split('0').filter(Boolean).map(a=>a.length).join(' ')||'0';
    const cols=rows.map((_,x)=>rows.map(row=>row[x]).join(''));
    const wrong=(a,j)=> (a[j]===1) !== (goal[j]==='1');
    return {
      name:'Camera roll  •  frame '+(i+1),bg:['#472039','#1b182c'],
      start:()=>Array(n*n).fill(0), won:a=>!a.some((_,j)=>wrong(a,j)),
      note:()=> 'Tap a square to ink it. Tap again to mark it empty. Tap again to clear.',
      result:['The first number is two.','The next one is three.','Roll 237. Dated yesterday.'][i],
      tips:['An unbroken run as long as the board fills a whole row or column.', 'A long run always covers its middle squares, no matter where it starts.'],
      guide(a){
        const j=a.findIndex((_,k)=>wrong(a,k));
        return 'Row '+(1+Math.floor(j/n))+', column '+(1+j%n)+'. '+(goal[j]==='1'?'Ink this square.':'Leave this square empty.');
      },
      pick(x,y){ if(inRect(x,y,x0,y0,d*n-0.01,d*n-0.01))return Math.floor((y-y0)/d)*n+Math.floor((x-x0)/d); },
      move(a,j){a[j]=(a[j]+1)%3;},
      paint(c,a){
        caseLabel(c,'ROLL',88,143,17,'#f8c071');
        caseLabel(c,['? ? ?','2 ? ?','2 3 ?'][i],88,184,28);
        caseLabel(c,'INK',630,147,15);casePanel(c,613,165,34,34,'#243556');
        caseLabel(c,'BLANK',630,239,15);casePanel(c,613,257,34,34,'#faeac8');
        for(let k=0;k<n;k++){
          const cx=x0+(k+.5)*d,cy=y0+(k+.5)*d;
          const column=clues(cols[k]).split(' ');
          column.forEach((m,j)=>caseLabel(c,m,cx,y0-14-19*(column.length-j-1),17,'#ffe0a3'));
          caseLabel(c,clues(rows[k]),x0-43,cy,17,'#ffe0a3',74);
        }
        a.forEach((v,j)=>{
          const x=x0+j%n*d,y=y0+Math.floor(j/n)*d;
          casePanel(c,x,y,d-1,d-1,v===1?'#243556':'#faeac8','#8d6b72',3);
          if(v===2)caseLabel(c,'×',x+d/2,y+d/2,26,'#974952');
        });
      },
    };
  });
}
const VOLT_PRESS_TASKS=[
  ['volt_gym',810,'League ledger','volt_roster',voltRosterBoards,'Choose one report for each runner, place and team. No runner, place or team may appear twice.',
    [['Coach Thunderclap','SOMEONE STOLE MY STUDENTS’ POINTS. I am speaking VERY softly because this is a library.'],['me','It’s a gym.'],['Coach Thunderclap','THEN CHECK THE TRAM YARD! Blue simulator. See who got those kids out.']]],
  ['volt_tramyard',1020,'Emergency lane','volt_garage',voltYardBoards,'Slide each trailer along its length by tapping its ends. Free the yellow school bus and drive it to the exit.',
    [[null,'A spare roll of film tumbles out of the model bus. The player marked every successful move in blue crayon.'],['me','A student cleared the road. Why did Cape One get the medal? There’s a blue developing stand at Pier 9.']]],
  ['volt_pier',1070,'Press darkroom','volt_negative',voltFilmBoards,'Numbers show consecutive groups of ink. Leave at least one blank between groups. Unmarked squares count as blank.',
    [[null,'The number on the canister reads 237. Yesterday’s date. The photograph shows a medal ceremony for a jailbreak that had yet to happen.'],['me','Scoop needs to see this. Back to Sparkline Plaza.']]],
];
VOLT_PRESS_TASKS.forEach(([room,x,name,flag,boards,hint,ending],i)=>{
  SCENES[room].actors.push({name,x,y:460,w:92,h:145,hint:'Inspect the ' + name.toLowerCase(),
    cond:()=>F(i?VOLT_PRESS_TASKS[i-1][3]:'volt_press')&&!F(flag),
    draw: (c,t) => caseProp2D(c,t,'press'), model3d: K => caseProp(K,'press'),
    talk:()=>openPuzzle(caseBench(flag,name,hint,boards(),()=>{setF(flag);say(ending);})),
  });
});
