// ============================================================
// ISLAND 1 — TIDEWHISTLE COVE
// The great clocktower rings the tide in and out. Three days ago
// it stopped at noon, the sea ran away, and every boat is stuck in
// the mud. Somebody pulled the gears out on purpose. Who? And why?
// ============================================================
const coveTide = () => F('cove_tide');
const COVE_GEARS = ['cove_gear_small', 'cove_gear_mid', 'cove_gear_big'];
const coveGearsHeld = () => COVE_GEARS.filter(has).length;
const coveEvidence = () => (has('cove_sketch') && F('cove_bootmatch') ? 1 : 0) + (has('cove_ticket') ? 1 : 0) + (has('cove_ledger') ? 1 : 0);
const coveReadyToAccuse = () => coveEvidence() === 3 && has('cove_gear_small') && has('cove_gear_mid');
function coveIf(cond, h) { return hazard({ inner: h, cond, update(dt) { if (cond()) h.update(dt); }, draw(c) { if (cond()) h.draw(c); } }); }
let coveRun = false;          // Muckle sprinting out of the square
let coveSwoop = null;         // the Admiral's hat heist
let coveClam = 0;             // giant clam timer

ISLANDS.cove = {
  name: 'Tidewhistle Cove', tag: 'The clock stopped. The sea left. Somebody did it on purpose.', order: 1,
  start: 'cove_dock', spawn: { x: 380, y: 460 }, map: { x: 210, y: 390 },
  stampColor: '#e8524a', secrets: 8, music: 'cove',
  intro: 'In Tidewhistle Cove, the great clocktower rings the tide in and out. Three days ago it stopped dead at noon. The sea rolled out and never came back, and every boat in the harbor is stuck in the mud.',
  goal: () => {
    if (S.stamps.includes('cove')) return 'Tidewhistle Cove is saved! Hunt for secrets, or fly on to the next island.';
    if (coveTide()) return 'The tide is home! Go and tell Mayor Puddleby in Clocktower Square.';
    if (F('cove_gears_set')) return 'Ring the Tide Bells in the Clockworks. The tune is on the Festival Flyer.';
    if (has('cove_gear_big')) return 'Climb the clocktower and fit all three gears into the gear train.';
    if (F('cove_caught')) return 'Grab the Great Tide Gear that fell onto the wreck’s deck.';
    if (F('cove_flee')) return 'Catch Mortimer Muckle! He ran for the shipwreck on the seabed (Dock → ladder → Mud Flats → Seabed).';
    if (!F('cove_met_quayle')) return 'Say hello to Harbormaster Quayle on the dock.';
    if (!F('cove_met_ottoline')) return 'Find the Keeper inside the clocktower in Clocktower Square.';
    if (!has('cove_magnifier')) return 'Nell Starling, the kid detective by the clocktower, wants to help.';
    if (!has('cove_sketch')) return 'Use the magnifying glass on the muddy boot prints inside the clocktower.';
    if (!F('cove_bootmatch')) return 'Somebody in town sells boots. Compare their boots with your boot-print sketch.';
    if (!has('cove_gear_small')) return 'Old Barnaby at the lighthouse saw something shiny fly by. Take the cliff path east of the square.';
    if (!has('cove_ticket')) return 'Who else could open the tower? Ask Wim at the Tackle & Tinker on Market Row.';
    if (!has('cove_ledger')) return 'Sneak into Muckle’s stockroom. Nell can keep him busy, and that window looks climbable.';
    if (!has('cove_gear_mid')) return 'Muckle’s ledger says the middle gear is under the old anchor on the seabed.';
    return 'You have the proof and two gears. Confront Mortimer Muckle at his boot stall!';
  },
  quests: () => [
    { name: 'Meet the Keeper of the clocktower', done: F('cove_met_ottoline'), hint: 'She’s inside the tower in Clocktower Square.' },
    { name: 'Clue: the muddy boot prints', done: has('cove_sketch') && F('cove_bootmatch') || F('cove_flee'), hint: has('cove_sketch') ? 'Compare the sketch with boots sold in town.' : 'A magnifying glass would help.' },
    { name: 'Clue: who copied the tower key?', done: has('cove_ticket') || F('cove_flee'), hint: 'Locks and keys? Try the Tackle & Tinker.' },
    { name: 'Clue: the culprit’s motive', done: has('cove_ledger') || F('cove_flee'), hint: 'What’s in Muckle’s stockroom?' },
    { name: 'Find the Minnow Gear', done: has('cove_gear_small') || F('cove_gears_set'), hint: 'Something shiny flew to the lighthouse.' },
    { name: 'Find the Middle Gear', done: has('cove_gear_mid') || F('cove_gears_set'), hint: 'Somewhere out on the seabed.' },
    { name: 'Catch the culprit', done: F('cove_caught'), hint: 'Gather all three clues first.' },
    { name: 'Fix the gear train', done: F('cove_gears_set'), hint: 'Top of the clocktower.' },
    { name: 'Ring the tide back in', done: coveTide(), hint: 'The tune is on the Festival Flyer. (The seabed floods after!)' },
    { name: 'Side quest: a shell for a Duchess', done: F('cove_pinch_home'), hint: F('cove_pinch_met') ? 'Something big, round, and hollow. With a spout?' : 'Someone grumpy lives by the shipwreck.' },
    { name: 'Side quest: Barnaby’s lost compass', done: F('cove_compass_back'), hint: F('cove_gus_compass') ? 'It went down with the Merry Margery.' : 'Old Barnaby at the lighthouse has a story.' },
    { name: 'Side quest: a cookie for Fergus', done: F('cove_fergus_fed'), hint: 'Fergus in the square will trade a secret for a snack.' },
  ],
  rewardCoins: 150, rewardOutfit: 'cove_keeper',
  mapArt(c, t) {
    c.fillStyle = 'rgba(120,210,230,.45)'; ell(c, 0, 6, 128, 44); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; c.setLineDash([8, 7]); c.lineDashOffset = -t * 8; ell(c, 0, 6, 120 + Math.sin(t * 2) * 2, 39); c.stroke(); c.setLineDash([]);
    ell(c, 0, 10, 112, 34); fs(c, '#a88a62');
    ell(c, 0, 2, 112, 34); fs(c, '#f4dc9c'); ell(c, -6, -6, 92, 24); fs(c, '#7dc46a');
    c.fillStyle = 'rgba(255,255,255,.25)'; ell(c, -30, -14, 40, 8); c.fill();
    c.fillStyle = '#8a6a4a'; ell(c, 74, 10, 34, 8); c.fill(); c.fillStyle = 'rgba(170,215,240,.7)'; ell(c, 70, 9, 10, 2); c.fill(); ell(c, 84, 12, 7, 1.5); c.fill();
    rr(c, 40, 4, 34, 4, 1); fs(c, '#c98a5a', 1.2);
    c.save(); c.translate(76, 8); c.rotate(0.25); c.scale(0.32, 0.32); boat(c, 0, 0, '#e8524a'); c.restore();
    for (const [bx, by, r] of [[-96, -6, 8], [24, -14, 7], [-60, -18, 6], [56, -10, 6]]) coveBush(c, bx, by, r * 1.6);
    house(c, -84, -10, 30, 24, '#ffe1a0', '#e8524a', { windows: 0, roofH: 12 });
    house(c, -46, -10, 26, 20, '#bfe0d8', '#4a7bd8', { windows: 0, roofH: 10 });
    house(c, -66, -4, 20, 16, '#f7c5d0', '#4fb06a', { windows: 0, roofH: 9 });
    coveTower(c, -4, -8, 30, 92, { t, stopped: !F('cove_tide') });
    c.save(); c.translate(44, -10); c.scale(0.28, 0.28); coveLighthouse(c, 0, 0, t, F('cove_lens')); c.restore();
    for (let i = 0; i < 2; i++) { c.save(); c.translate(Math.cos(t * 0.6 + i * 3) * 60, -70 + Math.sin(t * 0.6 + i * 3) * 16); c.scale(0.25, 0.25); drawGull(c, t + i); c.restore(); }
  },
  cardArt(c, t, w, h) {
    c.drawImage(coveSprite('card', 500, 180, (cc) => {
      cc.fillStyle = vgrad(cc, 0, 180, ['#5cb2e6', '#a6dcf4', '#ffe3bd']); cc.fillRect(0, 0, 500, 180);
      const rg = cc.createRadialGradient(420, 44, 0, 420, 44, 120); rg.addColorStop(0, 'rgba(255,246,210,.9)'); rg.addColorStop(0.25, 'rgba(255,240,200,.35)'); rg.addColorStop(1, 'rgba(255,240,200,0)'); cc.fillStyle = rg; cc.fillRect(300, 0, 200, 180);
      cc.fillStyle = '#fffbe8'; circ(cc, 420, 44, 22); cc.fill();
      cc.fillStyle = '#b9cfdd'; cc.beginPath(); cc.moveTo(200, 120); cc.quadraticCurveTo(300, 70, 380, 96); cc.quadraticCurveTo(440, 80, 520, 120); cc.fill();
      cc.save(); cc.translate(470, 96); cc.scale(0.12, 0.12); coveLighthouse(cc, 0, 0, 0, false); cc.restore();
      cc.fillStyle = '#9cc0d8'; cc.fillRect(0, 116, 500, 6);
      cc.fillStyle = vgrad(cc, 120, 180, ['#c2a77a', '#a0805a', '#7a5a3a']); cc.fillRect(0, 122, 500, 58);
      for (let i = 0; i < 8; i++) { const x = 230 + hash(i) * 270, y = 132 + hash(i * 3) * 40, pw = 14 + hash(i * 5) * 22; const g = cc.createLinearGradient(0, y - 4, 0, y + 4); g.addColorStop(0, '#d8f0fa'); g.addColorStop(1, '#78b8dc'); cc.fillStyle = g; ell(cc, x, y, pw, 3.5); cc.fill(); }
      cc.save(); cc.translate(330, 150); cc.scale(0.28, 0.28); coveStuckBoat(cc, 0, 0, '#62c6c9', 0.28, ''); cc.restore();
      cc.save(); cc.translate(440, 156); cc.scale(0.28, 0.28); coveStuckBoat(cc, 0, 0, '#ffd25a', -0.22, ''); cc.restore();
      coveStones(cc, 0, 128, 236, 52, '#c9bfa9', { bw: 24, bh: 12, r: 2, moss: 0.3 }); cc.strokeStyle = INK; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(0, 128); cc.lineTo(236, 128); cc.lineTo(236, 180); cc.stroke();
      cc.save(); cc.translate(14, 128); cc.scale(0.32, 0.32); coveHouse(cc, 0, 0, 168, 140, '#ffe1a0', '#e8524a', { windows: 2, roofH: 60, door: true }); cc.restore();
      cc.save(); cc.translate(168, 128); cc.scale(0.3, 0.3); coveHouse(cc, 0, 0, 166, 130, '#bfe0d8', '#4a7bd8', { windows: 2, roofH: 56 }); cc.restore();
      cc.save(); cc.translate(72, 128); cc.scale(0.26, 0.26); coveHouse(cc, 0, 0, 120, 110, '#f7c5d0', '#4fb06a', { windows: 1, roofH: 46 }); cc.restore();
      coveTower(cc, 118, 128, 46, 116, { t: 0, stopped: true });
      coveBunting(cc, 0, 236, 132, 6, 2);
    }), 0, 0, w, h);
    c.drawImage(coveCloudSpr(1), ((t * 8) % 640) - 120, 14, 130, 60); c.drawImage(coveCloudSpr(3), ((t * 6 + 300) % 640) - 120, 34, 100, 46);
    for (let i = 0; i < 6; i++) { const k = (t * 0.8 + hash(i)) % 1; if (k < 0.3) { c.fillStyle = `rgba(255,255,240,${(0.3 - k) * 3})`; star(c, 240 + hash(i * 3) * 250, 132 + hash(i * 7) * 40, 3 + (0.3 - k) * 8, 0.8); c.fill(); } }
    // the card shows only the middle band of this picture (about y 50 to 130 on a wide screen), so the headline sits inside it
    panelSfx(c, 'STUCK AT 12:00!', 326, 86, 18, '#fff6e0', -0.08);
    for (let i = 0; i < 3; i++) { c.save(); c.translate(((t * 30 + i * 200) % 600) - 50, 54 + i * 18 + Math.sin(t * 2 + i) * 4); c.scale(0.45 - i * 0.08, 0.45 - i * 0.08); drawGull(c, t + i); c.restore(); }
  },
  stamp(c, t) {
    c.save(); c.beginPath(); c.arc(0, 0, 70, 0, TAU); c.clip();
    c.fillStyle = vgrad(c, -70, 70, ['#5cb2e6', '#a6dcf4', '#ffe6c2']); c.fillRect(-80, -80, 160, 160);
    c.save(); c.rotate(t * 0.1); c.fillStyle = 'rgba(255,250,225,.35)'; for (let i = 0; i < 12; i++) { c.rotate(TAU / 12); c.beginPath(); c.moveTo(0, 0); c.lineTo(-6, -80); c.lineTo(6, -80); c.fill(); } c.restore();
    c.fillStyle = '#b9cfdd'; c.beginPath(); c.moveTo(-80, 24); c.quadraticCurveTo(-40, 6, 0, 18); c.quadraticCurveTo(40, 4, 80, 22); c.lineTo(80, 40); c.lineTo(-80, 40); c.fill();
    c.fillStyle = '#3c9fd0'; c.beginPath(); c.moveTo(-80, 30); for (let x = -80; x <= 80; x += 20) c.quadraticCurveTo(x + 10, 18 + Math.sin(t * 2 + x) * 2, x + 20, 30); c.lineTo(80, 80); c.lineTo(-80, 80); c.fill();
    c.fillStyle = '#2a7fb4'; c.beginPath(); c.moveTo(-80, 46); for (let x = -80; x <= 80; x += 16) c.quadraticCurveTo(x + 8, 38 + Math.sin(t * 2.4 + x) * 2, x + 16, 46); c.lineTo(80, 80); c.lineTo(-80, 80); c.fill();
    c.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 5; i++) { c.fillRect(-60 + i * 28 + Math.sin(t + i) * 3, 40 + (i % 2) * 8, 10, 1.5); }
    c.restore();
    c.lineWidth = 3; c.strokeStyle = '#e8524a'; c.setLineDash([4, 4]); circ(c, 0, 0, 66); c.stroke(); c.setLineDash([]);
    coveClock(c, 0, -14, 42, 0, 0, { rim: '#e8524a' });
    for (const k of [-1, 1]) { c.save(); c.translate(k * 52, -30); c.rotate(k * 0.2 + Math.sin(t * 3) * 0.1 * k); coveBellShape(c, 0, 8, 9, '#e0b04e'); c.restore(); }
    for (let i = 0; i < 2; i++) { c.save(); c.translate(-30 + i * 64, -56 + Math.sin(t * 2 + i) * 3); c.scale(0.28, 0.28); drawGull(c, t + i); c.restore(); }
    c.fillStyle = '#e8524a'; c.font = '800 16px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 4; c.strokeStyle = '#fff8ea'; c.strokeText('TIDEWHISTLE', 0, 52); c.fillText('TIDEWHISTLE', 0, 52);
  },
  comicIntro: () => coveComicIntro(),
  comicOutro: () => coveComicOutro(),
};

SONGS.cove = { bpm: 118, root: 330, wave: 'triangle', swing: 0.18,
  mel: [0, null, 4, 7, 9, null, 7, 4, 5, null, 4, 2, 0, null, null, null, 7, null, 9, 7, 12, null, 11, 9, 7, null, 5, 4, 2, null, 0, null],
  bass: [0, null, null, 7, 5, null, null, 0, 0, null, null, 7, 2, null, 7, null],
  chords: [[0, 4, 7], [5, 9, 12], [0, 4, 7], [7, 11, 14]], drums: 'k..h.sk.h.k.s.hh', pad: 'sine' };

OUTFITS.cove_keeper = { name: 'Tide Keeper', price: 0, look: { hat: 'goggles', hatColor: '#c9a24a', shirt: '#62c6c9', pattern: 'stripe', extra: 'apron', extraColor: '#8a5a35', pants: '#3a3350', shoes: '#6a4a3a', scarf: '#e8524a' } };

// ---------- people ----------
const COVE_LOOK = {
  quayle: { skin: '#a86e48', hair: 'tuft', hairColor: '#e8e8f0', hat: 'beanie', hatColor: '#e8524a', shirt: '#2f5f9a', pattern: 'stripe', extra: 'vest', extraColor: '#ffd25a', pants: '#3a3350', shoes: '#2a2a3a', beard: '#e8e8f0', eyes: 'sleepy', body: 'round' },
  mayor: { skin: '#5a3a26', hair: 'curly', hairColor: '#2a1a14', hat: 'sunhat', hatColor: '#7a5ac8', shirt: '#7a5ac8', pattern: 'dots', extra: 'necklace', extraColor: '#ffd25a', pants: '#3a3350', glasses: 'round', lips: true, body: 'tall' },
  ottoline: { skin: '#f2c9a0', hair: 'bun', hairColor: '#e8e8f0', hat: 'goggles', hatColor: '#c9a24a', shirt: '#62c6c9', extra: 'apron', extraColor: '#8a5a35', pants: '#5a4a3a', glasses: 'round', body: 'small', eyes: 'happy' },
  nell: { skin: '#c98d62', hair: 'curly', hairColor: '#c98a3a', hat: 'cap', hatColor: '#8a6a3a', shirt: '#ffd25a', pattern: 'stripe', extra: 'cape', extraColor: '#8a6a3a', pants: '#4a7bd8', freckles: true, eyes: 'wide', body: 'small' },
  rosco: { skin: '#e7b48e', hair: 'tuft', hairColor: '#6a3a22', hat: 'chef', shirt: '#ff8a5b', extra: 'apron', extraColor: '#fff3d6', pants: '#7a5238', mustache: '#6a3a22', body: 'round', eyes: 'happy' },
  wim: { skin: '#f8dcc0', hair: 'spiky', hairColor: '#cfd2dc', hat: 'none', shirt: '#4fb06a', pattern: 'plain', extra: 'overalls', extraColor: '#6a7a4a', pants: '#6a7a4a', eyes: 'sleepy', body: 'tall', glasses: false },
  margo: { skin: '#f8dcc0', hair: 'ponytail', hairColor: '#2a1a14', hat: 'bandana', hatColor: '#62c6c9', shirt: '#ffffff', pattern: 'stripe', extra: 'apron', extraColor: '#4a7bd8', pants: '#3a3350', lips: true },
  muckle: { skin: '#f2c9a0', hair: 'bald', hairColor: '#2a1a14', hat: 'tophat', hatColor: '#4a3a2a', shirt: '#c0504a', pattern: 'plaid', extra: 'bowtie', extraColor: '#ffd25a', pants: '#3a3350', shoes: '#6a4a3a', mustache: '#2a1a14', glasses: 'monocle', eyes: 'happy', body: 'tall' },
  gus: { skin: '#e7b48e', hair: 'long', hairColor: '#e8e8f0', hat: 'beanie', hatColor: '#3a3350', shirt: '#ffd25a', pattern: 'plain', extra: 'none', pants: '#2f5f9a', scarf: '#e8524a', beard: '#e8e8f0', eyes: 'sleepy', body: 'small' },
  rudy: { skin: '#7a4e32', hair: 'bald', hat: 'cap', hatColor: '#4fb06a', shirt: '#e9d2a8', extra: 'overalls', extraColor: '#2f5f9a', pants: '#2f5f9a', body: 'round' },
  bev: { skin: '#f2c9a0', hair: 'wavy', hairColor: '#f0d27a', hat: 'sunhat', hatColor: '#ff8fb8', shirt: '#ff8fb8', pattern: 'heart', extra: 'backpack', extraColor: '#62c6c9', pants: '#e9d2a8', shoes: '#5a4a2a', glasses: 'shades' },
  fergus: { skin: '#f6d2b0', hair: 'spiky', hairColor: '#e8a03a', hat: 'none', shirt: '#4fb06a', pattern: 'star', pants: '#2f5f9a', freckles: true, body: 'small', eyes: 'wide' },
};

// ---------- items ----------
function coveGearIcon(r, teeth, col) { return function (c, t) { gearShape(c, 32, 32, r, teeth, (t || 0) * 0.5, col); circ(c, 32, 32, r * 0.18); fs(c, '#fff6e0', 2); }; }
Object.assign(ITEMS, {
  cove_magnifier: { name: 'Magnifying Glass', desc: 'Nell’s spare. Use it on anything suspicious to look really, REALLY closely.', icon(c) { c.lineWidth = 9; c.strokeStyle = INK; c.beginPath(); c.moveTo(38, 38); c.lineTo(56, 56); c.stroke(); c.lineWidth = 5; c.strokeStyle = '#8a5a35'; c.stroke(); circ(c, 26, 26, 17); fs(c, '#cfeeff', 4); c.fillStyle = 'rgba(255,255,255,.8)'; ell(c, 20, 20, 5, 3, -0.6); c.fill(); } },
  cove_sketch: { name: 'Boot-Print Sketch', desc: () => F('cove_bootmatch') ? 'A drawing of the muddy prints in the tower. Size 13, with a big M on the sole. They match Muckle’s Mudmasters!' : 'A drawing of the muddy prints in the tower. Size 13, with a big curly M on the sole. Who sells boots like that?', read: { title: 'Boot-print sketch', style: 'paper', text: 'Found on the clocktower floor, heading UP the stairs and back DOWN again.\n*Size:* 13 (enormous!)\n*Sole:* wavy lines with a big curly *M* in the middle.\n*Mud:* grey-green harbor mud. Fresh.', w: 440, h: 150, draw(c, w, h) { c.fillStyle = '#fdf6e3'; c.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) coveBootPrint(c, 70 + i * 100, 80 + (i % 2) * 24, 0.9, i % 2 ? 0.2 : -0.1); } }, icon(c) { rr(c, 10, 8, 44, 50, 4); fs(c, '#fdf6e3'); coveBootPrint(c, 32, 34, 0.42, 0); } },
  cove_ticket: { name: 'Key-Cutting Ticket', desc: 'From Wim’s order spike: one copy of the CLOCKTOWER key, for “Mr. M. M.”, paid in Muckle boot coupons.', read: { title: 'Tackle & Tinker — job ticket #212', style: 'paper', text: '*Job:* 1 key copy. Big brass one. Says CLOCKTOWER on the tag.\n*For:* Mr. M. M. (tall hat, very nice moustache)\n*Paid:* 3 coupons for “Muckle’s Marvelous Mud Boots”\n*Date:* the night before the clock stopped.\n(Wim’s note: was told it was for “dusting”.)' }, icon(c) { rr(c, 12, 10, 40, 46, 3); fs(c, '#fff8ea'); c.fillStyle = 'rgba(34,28,53,.5)'; for (let i = 0; i < 4; i++) c.fillRect(18, 18 + i * 8, 26 - (i % 2) * 8, 3); circ(c, 40, 46, 7); fs(c, '#e0b04e', 2); rr(c, 22, 42, 16, 6, 2); fs(c, '#e0b04e', 2); } },
  cove_ledger: { name: 'Muckle’s Secret Ledger', desc: 'Boot sales, a treasure plan, and a note about where he hid a gear. Very incriminating. Very bad handwriting.', read: { title: 'M. Muckle — PRIVATE!! KEEP OUT!! (that means you)', style: 'book', text: '*Boot sales, before the clock stopped:* 2 pairs a week. Tragic.\n*Day 1 after:* 47 pairs! *Day 2:* 112 pairs!! *Day 3:* I am running out of boxes!!!\n*Price:* raised from 3 coins to 30. Supply and demand, baby.\n*Also:* the old wreck of the Merry Margery is uncovered! Dig for the captain’s treasure before anyone fixes that clock.\n*Gears:* little one WAS in my boot crate, until a GULL flew off with it. Thieving birds! Middle one hidden under the old anchor by the wreck. Nobody lifts THAT. Big one stays under my hat. Ha!' }, icon(c) { rr(c, 12, 8, 40, 50, 4); fs(c, '#7a3a2a'); rr(c, 16, 12, 32, 42, 2); fs(c, '#fdf6e3', 2); c.fillStyle = '#c0504a'; c.font = '800 22px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('$', 32, 33); } },
  cove_scrap: { name: 'Plaid Scrap', desc: 'A torn bit of red plaid cloth that was snagged on a gear tooth at the top of the clocktower. Someone wears a shirt like this…', icon(c) { c.save(); c.beginPath(); c.moveTo(12, 18); c.lineTo(48, 10); c.lineTo(54, 40); c.lineTo(40, 52); c.lineTo(14, 48); c.closePath(); c.fillStyle = '#c0504a'; c.fill(); c.clip(); c.strokeStyle = 'rgba(255,240,200,.6)'; c.lineWidth = 3; for (let i = 0; i < 64; i += 12) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, 64); c.moveTo(0, i); c.lineTo(64, i); c.stroke(); } c.restore(); c.beginPath(); c.moveTo(12, 18); c.lineTo(48, 10); c.lineTo(54, 40); c.lineTo(40, 52); c.lineTo(14, 48); c.closePath(); fs(c, null); } },
  cove_specs: { name: 'Muddy Spectacles', desc: 'Thick round glasses with a little cog on the hinge. Somebody in town must be squinting.', icon(c) { for (const x of [20, 44]) { circ(c, x, 32, 11); fs(c, 'rgba(200,235,255,.8)', 4); } c.lineWidth = 4; c.beginPath(); c.moveTo(31, 30); c.lineTo(33, 30); c.stroke(); c.fillStyle = 'rgba(110,80,50,.6)'; ell(c, 46, 38, 6, 3); c.fill(); } },
  cove_hook: { name: 'Iron Hook', desc: 'A heavy three-pronged hook from Wim’s shop. Needs something to tie it to.', icon(c) { c.lineWidth = 7; c.strokeStyle = INK; c.beginPath(); c.moveTo(32, 8); c.lineTo(32, 46); c.stroke(); for (const k of [-1, 0, 1]) { c.beginPath(); c.moveTo(32, 46); c.quadraticCurveTo(32 + k * 18, 56, 32 + k * 16, 38); c.stroke(); } c.lineWidth = 4; c.strokeStyle = '#9aa3b8'; c.beginPath(); c.moveTo(32, 8); c.lineTo(32, 46); c.stroke(); circ(c, 32, 8, 5); fs(c, '#9aa3b8', 2); } },
  cove_rope: { name: 'Coil of Rope', desc: 'Thick salty boat rope from the Lucky Haddock.', icon(c) { for (let i = 0; i < 3; i++) { ell(c, 32, 32 + i * 2, 22 - i * 6, 16 - i * 4); c.lineWidth = 7; c.strokeStyle = INK; c.stroke(); c.lineWidth = 4; c.strokeStyle = '#d9b27a'; c.stroke(); } } },
  cove_grapple: { name: 'Grappling Hook', desc: 'Rope plus hook. Throw it at something heavy and pull.', icon(c) { c.lineWidth = 3; c.strokeStyle = '#d9b27a'; c.beginPath(); c.moveTo(10, 56); c.quadraticCurveTo(10, 20, 32, 22); c.stroke(); c.lineWidth = 6; c.strokeStyle = INK; c.beginPath(); c.moveTo(32, 14); c.lineTo(42, 40); c.stroke(); for (const k of [-1, 1]) { c.beginPath(); c.moveTo(42, 40); c.quadraticCurveTo(42 + k * 14, 50, 42 + k * 12, 32); c.stroke(); } c.lineWidth = 3; c.strokeStyle = '#9aa3b8'; c.beginPath(); c.moveTo(32, 14); c.lineTo(42, 40); c.stroke(); } },
  cove_boots: { name: 'Muckle Mudmasters', desc: 'Tall rubber mud boots, size “fits most”. Cost 30 coins. Usually 3. Hmm.', icon(c) { coveBoot(c, 24, 56, 0.5, '#4fb06a'); coveBoot(c, 42, 58, 0.5, '#4fb06a'); } },
  cove_sardine: { name: 'Smelly Sardine', desc: 'Margo’s smelliest sardine. Gulls would do ANYTHING for it.', icon(c) { ell(c, 30, 34, 20, 9, -0.2); fs(c, '#9fb8d0'); c.beginPath(); c.moveTo(48, 28); c.lineTo(58, 20); c.lineTo(58, 40); c.closePath(); fs(c, '#9fb8d0'); circ(c, 18, 32, 2.5); c.fillStyle = INK; c.fill(); c.strokeStyle = 'rgba(120,180,80,.7)'; c.lineWidth = 2; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(22 + i * 8, 22); c.quadraticCurveTo(26 + i * 8, 14, 22 + i * 8, 6); c.stroke(); } } },
  cove_teapot: { name: 'Whistling Teapot', desc: 'Big, round, and hollow. Leaks a bit. Whistles whenever it feels like it.', icon(c) { ell(c, 30, 38, 20, 16); fs(c, '#62c6c9'); rr(c, 24, 16, 12, 8, 3); fs(c, '#62c6c9'); c.beginPath(); c.moveTo(48, 34); c.quadraticCurveTo(58, 30, 60, 20); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#62c6c9'; c.stroke(); c.beginPath(); c.arc(12, 38, 8, Math.PI / 2, -Math.PI / 2); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); c.fillStyle = '#fff'; circ(c, 26, 34, 4); c.fill(); } },
  cove_cookie: { name: 'Cog Cookie', desc: 'A Tidewhistle classic: a gear-shaped cookie with a cream middle.', icon(c) { gearShape(c, 32, 32, 20, 9, 0.2, '#d9a25a'); circ(c, 32, 32, 7); fs(c, '#fff3d6', 2); } },
  cove_lantern: { name: 'Storm Lantern', desc: 'Old Barnaby’s lantern. Bright enough to light the darkest ship’s hold.', icon(c) { const rg = c.createRadialGradient(32, 36, 0, 32, 36, 30); rg.addColorStop(0, 'rgba(255,230,140,.8)'); rg.addColorStop(1, 'rgba(255,230,140,0)'); c.fillStyle = rg; circ(c, 32, 36, 30); c.fill(); c.beginPath(); c.arc(32, 14, 8, Math.PI, 0); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); rr(c, 20, 18, 24, 34, 6); fs(c, '#ffe7a0', 3); c.fillStyle = '#ff9a4a'; ell(c, 32, 38, 5, 8); c.fill(); rr(c, 18, 50, 28, 6, 2); fs(c, '#e8524a', 2); } },
  cove_compass: { name: 'Captain’s Compass', desc: 'A brass compass engraved “M.B. — Merry Margery”. The needle still swings north.', icon(c, t) { circ(c, 32, 32, 22); fs(c, '#e0b04e', 3); circ(c, 32, 32, 16); fs(c, '#fff8ea', 2); c.save(); c.translate(32, 32); c.rotate(Math.sin((t || 0) * 2) * 0.3); c.beginPath(); c.moveTo(0, -13); c.lineTo(4, 0); c.lineTo(-4, 0); c.closePath(); c.fillStyle = '#e8524a'; c.fill(); c.beginPath(); c.moveTo(0, 13); c.lineTo(4, 0); c.lineTo(-4, 0); c.closePath(); c.fillStyle = INK; c.fill(); c.restore(); } },
  cove_flyer: { name: 'Festival Flyer', desc: 'The Tide Festival flyer, with the old Tide-Ringing Tune printed on it.', read: () => coveTuneNote(), icon(c) { rr(c, 12, 8, 40, 50, 3); fs(c, '#fff3b8'); const cols = ['#4a7bd8', '#ffd25a', '#e8524a']; for (let i = 0; i < 3; i++) { coveBellShape(c, 22 + i * 10, 40, 4 + (2 - i), cols[i]); } c.fillStyle = '#e8524a'; c.fillRect(16, 14, 32, 6); } },
  cove_gear_small: { name: 'Minnow Gear', desc: 'The littlest of the three missing clock gears. Fits in your palm.', icon: coveGearIcon(14, 8, '#e0b04e') },
  cove_gear_mid: { name: 'Middle Gear', desc: 'The middle-sized missing clock gear. Smells of seaweed.', icon: coveGearIcon(19, 10, '#d9a23a') },
  cove_gear_big: { name: 'Great Tide Gear', desc: 'The biggest gear in the clock. It was hidden under a very tall hat.', icon: coveGearIcon(23, 13, '#c98a2a') },
  // secrets you can keep
  cove_bottle: { name: 'Message in a Bottle', desc: 'A note from the captain of the Merry Margery, a hundred years old. (A secret!)', read: { title: 'A rolled-up note in a green bottle', style: 'letter', text: 'To whoever finds this: the Merry Margery ran aground in the Great Fog, and not one sailor was hurt, because the bells rang us home in time.\nMy chest is still aboard. Its lock is set to the ship herself.\nBe kind to the crabs. They were here first.\n— Captain Maud Barnacle' }, icon(c) { rr(c, 14, 22, 36, 24, 10); fs(c, 'rgba(110,190,120,.85)'); rr(c, 48, 28, 10, 12, 3); fs(c, '#c98a5a', 2); rr(c, 20, 28, 22, 10, 3); fs(c, '#fdf3d8', 1.5); } },
  cove_goldboot: { name: 'The Golden Boot', desc: 'Muckle’s “Salesman of the Year” trophy. He gave it to himself. (A secret!)', icon(c) { coveBoot(c, 34, 56, 0.7, '#ffd25a'); c.fillStyle = '#fff'; star(c, 44, 18, 6, 2); c.fill(); } },
  cove_pearl: { name: 'Rosy Pearl', desc: 'Found inside the giant clam. It glows like a sunset. (A secret!)', icon(c) { const rg = c.createRadialGradient(28, 28, 2, 32, 32, 20); rg.addColorStop(0, '#fff'); rg.addColorStop(1, '#ffb3c8'); circ(c, 32, 32, 16); fs(c, rg, 3); } },
  cove_doubloon: { name: 'Captain’s Doubloon', desc: 'A gold coin stamped with a bell. Captain Barnacle’s lucky coin. (A secret!)', icon(c) { circ(c, 32, 32, 20); fs(c, '#ffd25a', 3); circ(c, 32, 32, 14); c.lineWidth = 2; c.strokeStyle = '#c98a1a'; c.stroke(); coveBellShape(c, 32, 40, 8, '#c98a1a'); } },
  cove_marble: { name: 'Moon Marble', desc: 'Fergus’s best marble, hidden behind the waterfall. Swirly. (A secret!)', icon(c) { circ(c, 32, 32, 18); fs(c, '#cfe8ff', 3); c.strokeStyle = '#7a5ac8'; c.lineWidth = 3; c.beginPath(); c.arc(32, 32, 10, 0.3, 3.6); c.stroke(); c.fillStyle = 'rgba(255,255,255,.8)'; circ(c, 25, 24, 4); c.fill(); } },
  cove_cogcharm: { name: 'Brass Cog Charm', desc: 'A tiny brass cog on a chain, left on a hidden ledge by some clock-keeper long ago. (A secret!)', icon(c) { c.lineWidth = 2; c.strokeStyle = INK; c.beginPath(); c.arc(32, 22, 14, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); gearShape(c, 32, 38, 12, 8, 0.3, '#e0b04e'); } },
});
recipe('cove_rope', 'cove_hook', 'cove_grapple', 'You knot the rope tight around the iron hook. One grappling hook, ready to throw!');

// ============================================================
// Drawing kit for the cove
// ============================================================
function coveClock(c, x, y, r, hourA, minA, o = {}) {
  if (!o.handsOnly) {
    circ(c, x, y, r + r * 0.12); fs(c, o.rim || '#c9a24a', 3);
    if (r > 20) { c.strokeStyle = 'rgba(255,240,190,.55)'; c.lineWidth = Math.max(1, r * 0.03); circ(c, x, y, r + r * 0.07); c.stroke(); }
    circ(c, x, y, r); fs(c, o.face || '#fff8ea', 3);
    if (r > 20) { const g = c.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(200,170,120,.25)'); c.fillStyle = g; circ(c, x, y, r); c.fill(); c.strokeStyle = 'rgba(34,28,53,.35)'; c.lineWidth = Math.max(1, r * 0.02); circ(c, x, y, r * 0.66); c.stroke(); }
    if (r > 30) { c.fillStyle = INK; for (let i = 0; i < 60; i++) { if (i % 5 === 0) continue; const a = i * TAU / 60; circ(c, x + Math.sin(a) * r * 0.88, y - Math.cos(a) * r * 0.88, Math.max(0.8, r * 0.012)); c.fill(); } }
    for (let i = 0; i < 12; i++) { const a = i * TAU / 12; const r1 = r * (i % 3 === 0 ? 0.74 : 0.8); c.beginPath(); c.moveTo(x + Math.sin(a) * r1, y - Math.cos(a) * r1); c.lineTo(x + Math.sin(a) * r * 0.92, y - Math.cos(a) * r * 0.92); c.lineWidth = i % 3 === 0 ? Math.max(2, r * 0.07) : Math.max(1, r * 0.035); c.strokeStyle = INK; c.stroke(); }
    c.fillStyle = INK;
    if (r > 40) { c.font = `800 ${Math.round(r * 0.2)}px Sniglet, Nunito, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; const nums = o.mirror ? ['XII', 'IX', 'VI', 'III'] : ['XII', 'III', 'VI', 'IX']; nums.forEach((n, i) => { const a = i * TAU / 4; c.fillText(n, x + Math.sin(a) * r * 0.56, y - Math.cos(a) * r * 0.56); }); }
    if (r > 60) { c.fillStyle = 'rgba(201,162,74,.5)'; star(c, x, y + r * 0.3, r * 0.1, r * 0.04); c.fill(); }
  }
  if (o.noHands) return;
  const hand = (a, len, wdt, col) => { c.beginPath(); c.moveTo(x - Math.sin(a) * len * 0.15, y + Math.cos(a) * len * 0.15); c.lineTo(x + Math.sin(a) * len, y - Math.cos(a) * len); c.lineWidth = wdt + 3; c.strokeStyle = INK; c.stroke(); c.lineWidth = wdt; c.strokeStyle = col; c.stroke(); if (len > 25) { circ(c, x + Math.sin(a) * len * 0.8, y - Math.cos(a) * len * 0.8, wdt * 0.9); fs(c, col, 1.5); } };
  hand(hourA, r * 0.5, Math.max(2.5, r * 0.09), o.hand || '#e8524a');
  hand(minA, r * 0.78, Math.max(2, r * 0.06), o.hand || '#e8524a');
  circ(c, x, y, Math.max(2.5, r * 0.08)); fs(c, '#e0b04e', 2);
}
function coveClockAngles(t) { return coveTide() ? [t * 0.04, t * 0.48] : [0, 0]; }
// the great clocktower, base centered at x, feet at gy. h = height to roof eaves
// o.part: 'static' (cacheable body), 'live' (bell, hands, vane), or everything
function coveTower(c, x, gy, w, h, o = {}) {
  const t = o.t || T, L = x - w / 2, big = w > 80, part = o.part || 'all', lw = Math.max(1.5, w * 0.012);
  const cy = gy - h + w * 1.18, by = gy - h + w * 0.25, cr = w * 0.34;
  if (part !== 'live') {
    c.fillStyle = 'rgba(20,10,40,.15)'; ell(c, x, gy, w * 0.7, 6); c.fill();
    rr(c, L, gy - h, w, h, 3); fs(c, '#e3d3b4', lw);
    if (big) {
      coveStones(c, L, gy - h, w, h, '#e3d3b4', { bw: 58, bh: 26, seed: 7, moss: 0.06 });
      const g = c.createLinearGradient(L, 0, L + w, 0); g.addColorStop(0, 'rgba(255,240,210,.22)'); g.addColorStop(0.45, 'rgba(255,240,210,0)'); g.addColorStop(1, 'rgba(60,30,80,.22)'); c.fillStyle = g; c.fillRect(L, gy - h, w, h);
      rr(c, L, gy - h, w, h, 3); c.lineWidth = lw * 1.4; c.strokeStyle = 'rgba(60,45,40,.9)'; c.stroke();
    } else if (w > 40) { c.save(); rr(c, L, gy - h, w, h, 3); c.clip(); c.strokeStyle = 'rgba(120,90,60,.3)'; c.lineWidth = 1; for (let yy = gy - h + 8, k = 0; yy < gy; yy += 9, k++) { c.beginPath(); c.moveTo(L, yy); c.lineTo(L + w, yy); c.stroke(); } c.restore(); }
    // corner pillars (quoins on the big one)
    for (const px of [L - w * 0.06, L + w * 0.92]) {
      rr(c, px, gy - h, w * 0.14, h, 2); fs(c, '#cdbb97', lw);
      if (big) for (let yy = gy - h, k = 0; yy < gy; yy += 30, k++) { rr(c, px + (k % 2 ? 0 : w * 0.02), yy + 2, w * 0.12, 26, 3); fs(c, k % 2 ? '#d6c6a4' : '#c4b08a', 1.5); }
    }
    rr(c, L - w * 0.08, gy - h + w * 0.74, w * 1.16, w * 0.06, 2); fs(c, '#b9a27a', lw);
    if (h > w * 2.4) { rr(c, L - w * 0.08, cy + w * 0.5, w * 1.16, w * 0.05, 2); fs(c, '#b9a27a', lw); }
    if (big) { for (const yy of [gy - h + w * 0.74 + w * 0.06, cy + w * 0.55]) { c.fillStyle = 'rgba(40,25,60,.25)'; c.fillRect(L, yy, w, 8); for (let xx = L + 8; xx < L + w; xx += 22) { rr(c, xx, yy, 12, 10, 2); fs(c, '#b9a27a', 1.2); } } }
    // belfry arch
    c.beginPath(); c.moveTo(x - w * 0.3, by + w * 0.5); c.lineTo(x - w * 0.3, by + w * 0.12); c.arc(x, by + w * 0.12, w * 0.3, Math.PI, 0); c.lineTo(x + w * 0.3, by + w * 0.5); c.closePath(); fs(c, '#4a3a5a', lw);
    if (w > 40) { c.save(); c.clip(); const g = c.createLinearGradient(0, by - w * 0.2, 0, by + w * 0.5); g.addColorStop(0, '#2a2038'); g.addColorStop(1, '#5a4a6a'); c.fillStyle = g; c.fillRect(x - w * 0.3, by - w * 0.2, w * 0.6, w * 0.7); c.restore(); rr(c, x - w * 0.36, by + w * 0.48, w * 0.72, w * 0.05, 2); fs(c, '#cdbb97', lw); }
    // clock surround
    if (w > 40) { circ(c, x, cy, cr * 1.3); fs(c, '#d8c6a0', lw); if (big) for (let i = 0; i < 16; i++) { const a = i * TAU / 16; c.save(); c.translate(x + Math.sin(a) * cr * 1.2, cy - Math.cos(a) * cr * 1.2); c.rotate(a); rr(c, -cr * 0.08, -cr * 0.1, cr * 0.16, cr * 0.2, 2); fs(c, i % 2 ? '#c9b48c' : '#e0d0ae', 1.4); c.restore(); } }
    coveClock(c, x, cy, cr, 0, 0, { noHands: true });
    // roof with tiles
    const roof = () => { c.beginPath(); c.moveTo(L - w * 0.16, gy - h + 4); c.lineTo(x, gy - h - w * 1.05); c.lineTo(L + w * 1.16, gy - h + 4); c.closePath(); };
    if (big) coveShingles(c, roof, L - w * 0.2, gy - h - w * 1.06, L + w * 1.2, gy - h + 6, '#e8524a', { sw: 22, sh: 14, seed: 3 });
    else { roof(); fs(c, '#e8524a', lw); if (w > 40) { c.save(); roof(); c.clip(); c.strokeStyle = shade('#e8524a', -0.2); c.lineWidth = 1.5; for (let yy = gy - h - w; yy < gy - h; yy += 8) { c.beginPath(); c.moveTo(L - w * 0.2, yy); c.lineTo(L + w * 1.2, yy); c.stroke(); } c.restore(); } }
    rr(c, L - w * 0.18, gy - h, w * 1.36, Math.max(3, w * 0.04), 2); fs(c, '#fff3d6', lw);
    c.lineWidth = lw; c.strokeStyle = INK; c.beginPath(); c.moveTo(x, gy - h - w * 1.05); c.lineTo(x, gy - h - w * 1.3); c.stroke();
    circ(c, x, gy - h - w * 1.07, Math.max(2, w * 0.035)); fs(c, '#e0b04e', Math.max(1, w * 0.01));
    if (big) {
      // slit windows, ivy and the grand door
      for (const yy of [cy + w * 0.68, cy + w * 0.68 + 110]) if (yy < gy - 170) for (const k of [-1, 1]) coveWin(c, x + k * w * 0.27 - 11, yy, 22, 52, { arch: true, trim: '#d6c6a4' });
      for (const [ix, dir] of [[L + 6, 1], [L + w - 6, -1]]) { c.strokeStyle = '#3f6f44'; c.lineWidth = 3; c.beginPath(); c.moveTo(ix, gy); c.bezierCurveTo(ix + dir * 20, gy - 80, ix - dir * 6, gy - 160, ix + dir * 14, gy - 230); c.stroke(); for (let k = 0; k < 26; k++) { const u = k / 26, px = ix + dir * (Math.sin(u * 9) * 12 + u * 14), py = gy - u * 230; c.fillStyle = ['#3f7f4a', '#5aa357', '#7cbf62'][k % 3]; ell(c, px + (hash(k + ix) - 0.5) * 14, py, 7, 5, k); c.fill(); } }
    }
    if (o.door) {
      if (big) { coveStones(c, x - 92, gy - 14, 184, 14, '#d6ccb4', { bw: 40, bh: 7, r: 2 }); rr(c, x - 92, gy - 14, 184, 14, 2); c.lineWidth = 2; c.strokeStyle = 'rgba(60,45,40,.8)'; c.stroke(); for (const k of [-1, 1]) { coveLantern(c, x + k * 62, gy - 92, false); covePlant(c, x + k * 80, gy - 14, 0.9, k > 0 ? '#ff8fb8' : '#ffd25a'); } }
      coveDoor(c, x - 34, gy - (big ? 14 : 0), 68, 112, '#7a3a2a', { trim: '#cdbb97' });
      for (const yy of [gy - 70, gy - 34]) { rr(c, x - 32, yy, 26, 5, 2); fs(c, '#3a3350', 1.2); rr(c, x + 6, yy, 26, 5, 2); fs(c, '#3a3350', 1.2); }
      rr(c, x - 54, gy - 146, 108, 24, 6); fs(c, '#fff3d6'); c.fillStyle = INK; c.font = '800 13px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('TIDEWHISTLE', x, gy - 134);
    }
  }
  if (part !== 'static') {
    const sw = coveTide() ? Math.sin(t * 2) * 0.25 : 0;
    c.save(); c.translate(x, by); c.rotate(sw); if (w > 40) { c.lineWidth = Math.max(1.5, w * 0.012); c.strokeStyle = INK; c.beginPath(); c.moveTo(0, -w * 0.12); c.lineTo(0, w * 0.1); c.stroke(); } coveBellShape(c, 0, w * 0.36, w * 0.17, '#e0b04e'); c.restore();
    const [ha, ma] = o.stopped === false || coveTide() ? coveClockAngles(t) : [0, 0];
    coveClock(c, x, cy, cr, ha, ma, { handsOnly: true });
    if (part === 'all' && !(w > 40)) { /* small towers get their roof from the static pass */ }
    c.save(); c.translate(x, gy - h - w * 1.3); c.rotate(Math.sin(t * 0.7) * 0.2); ell(c, 0, 0, w * 0.12, w * 0.045); fs(c, '#e0b04e', Math.max(1, w * 0.01)); c.beginPath(); c.moveTo(w * 0.1, 0); c.lineTo(w * 0.17, -w * 0.04); c.lineTo(w * 0.17, w * 0.04); c.closePath(); fs(c, '#e0b04e', Math.max(1, w * 0.01)); c.restore();
  }
}
function coveBellShape(c, x, y, s, col) {
  c.beginPath(); c.moveTo(x - s, y); c.quadraticCurveTo(x - s * 0.85, y - s * 0.4, x - s * 0.6, y - s * 1.1); c.quadraticCurveTo(x, y - s * 1.6, x + s * 0.6, y - s * 1.1); c.quadraticCurveTo(x + s * 0.85, y - s * 0.4, x + s, y); c.closePath(); fs(c, col, Math.max(1.5, s * 0.1));
  if (s > 10) { c.strokeStyle = 'rgba(40,25,30,.3)'; c.lineWidth = Math.max(1, s * 0.05); c.beginPath(); c.moveTo(x - s * 0.92, y - s * 0.2); c.quadraticCurveTo(x, y - s * 0.05, x + s * 0.92, y - s * 0.2); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,.4)'; ell(c, x - s * 0.35, y - s * 0.8, s * 0.12, s * 0.3, 0.3); c.fill();
  circ(c, x, y + s * 0.15, s * 0.18); fs(c, shade(col.startsWith('#') ? col : '#e0b04e', -0.3), Math.max(1, s * 0.07));
}
function coveLighthouse(c, x, gy, t, lit) {
  const body = () => { c.beginPath(); c.moveTo(x - 40, gy); c.lineTo(x - 26, gy - 200); c.lineTo(x + 26, gy - 200); c.lineTo(x + 40, gy); c.closePath(); };
  if (lit) { const a = Math.sin(t * 0.8); for (const k of [1, -1]) { const g = c.createLinearGradient(x, gy - 228, x + a * k * 320, gy - 230); g.addColorStop(0, 'rgba(255,242,180,.55)'); g.addColorStop(1, 'rgba(255,242,180,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x, gy - 228); c.lineTo(x + a * k * 320, gy - 290); c.lineTo(x + a * k * 320, gy - 168); c.closePath(); c.fill(); } }
  rr(c, x - 50, gy - 16, 100, 16, 3); fs(c, '#b8ac98');
  body(); fs(c, '#fff8ea');
  c.save(); body(); c.clip(); c.fillStyle = '#e8524a'; for (let i = 0; i < 4; i++) c.fillRect(x - 50, gy - 40 - i * 50, 100, 24);
  const g = c.createLinearGradient(x - 40, 0, x + 40, 0); g.addColorStop(0, 'rgba(255,250,230,.35)'); g.addColorStop(0.35, 'rgba(255,250,230,0)'); g.addColorStop(0.7, 'rgba(60,30,80,.05)'); g.addColorStop(1, 'rgba(60,30,80,.3)'); c.fillStyle = g; c.fillRect(x - 50, gy - 210, 100, 210);
  c.restore(); body(); fs(c, null);
  for (const [wy, ww] of [[gy - 150, 8], [gy - 92, 9]]) { rr(c, x - ww / 2, wy, ww, 16, 4); fs(c, '#3a4a6a', 1.5); }
  c.beginPath(); c.moveTo(x - 10, gy - 16); c.lineTo(x - 10, gy - 36); c.arc(x, gy - 36, 10, Math.PI, 0); c.lineTo(x + 10, gy - 16); c.closePath(); fs(c, '#5a3a2a', 2);
  rr(c, x - 38, gy - 210, 76, 10, 3); fs(c, '#3a3350');
  c.strokeStyle = '#3a3350'; c.lineWidth = 2; for (let xx = x - 34; xx <= x + 34; xx += 8.5) { c.beginPath(); c.moveTo(xx, gy - 210); c.lineTo(xx, gy - 224); c.stroke(); } c.beginPath(); c.moveTo(x - 36, gy - 224); c.lineTo(x + 36, gy - 224); c.stroke();
  if (lit) { const rg = c.createRadialGradient(x, gy - 228, 0, x, gy - 228, 50); rg.addColorStop(0, 'rgba(255,245,190,.9)'); rg.addColorStop(1, 'rgba(255,245,190,0)'); c.fillStyle = rg; circ(c, x, gy - 228, 50); c.fill(); }
  rr(c, x - 20, gy - 246, 40, 38, 4); fs(c, lit ? '#fff0a8' : '#9ec8e0');
  c.strokeStyle = 'rgba(40,40,60,.6)'; c.lineWidth = 1.5; for (const k of [-7, 7]) { c.beginPath(); c.moveTo(x + k, gy - 246); c.lineTo(x + k, gy - 208); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(x - 16, gy - 242, 4, 26);
  c.beginPath(); c.moveTo(x - 26, gy - 246); c.quadraticCurveTo(x - 20, gy - 266, x, gy - 272); c.quadraticCurveTo(x + 20, gy - 266, x + 26, gy - 246); c.closePath(); fs(c, '#e8524a');
  circ(c, x, gy - 276, 5); fs(c, '#3a3350', 1.5);
}
function coveBoot(c, x, gy, s, col) {
  c.save(); c.translate(x, gy); c.scale(s, s);
  c.beginPath(); c.moveTo(-14, -70); c.lineTo(12, -70); c.lineTo(12, -24); c.quadraticCurveTo(34, -22, 36, -8); c.lineTo(36, 0); c.lineTo(-16, 0); c.lineTo(-16, -60); c.closePath(); fs(c, col, 4);
  rr(c, -18, -76, 34, 12, 4); fs(c, shade(col, -0.2), 4);
  rr(c, -18, -6, 56, 8, 3); fs(c, '#3a3350', 3);
  c.fillStyle = 'rgba(255,255,255,.35)'; rr(c, -10, -60, 6, 30, 3); c.fill();
  c.restore();
}
function coveBootPrint(c, x, y, s, rot) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  ell(c, 0, -18, 22, 30); fs(c, '#7a6a4a', 0); ell(c, 0, 30, 17, 16); fs(c, '#7a6a4a', 0);
  c.strokeStyle = '#4a3a2a'; c.lineWidth = 2.5; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(-16, -18 + i * 10); c.quadraticCurveTo(0, -24 + i * 10, 16, -18 + i * 10); c.stroke(); }
  c.fillStyle = '#e9d6a8'; c.font = '800 26px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('M', 0, -16);
  c.restore();
}
// ============================================================
// ART KIT v2: materials, props and life (static parts cached)
// ============================================================
const COVE_SPR = new Map();
function coveSprite(key, w, h, draw, res = 2) {
  let cv = COVE_SPR.get(key);
  if (!cv) {
    cv = document.createElement('canvas'); cv.width = Math.ceil(w * res); cv.height = Math.ceil(h * res);
    const cc = cv.getContext('2d'); cc.scale(res, res); cc.lineJoin = 'round'; cc.lineCap = 'round';
    try { draw(cc); } catch (e) { console.error(e); }
    COVE_SPR.set(key, cv);
  }
  return cv;
}
// big static world art, cached in tiles that are built when they first come into view
function coveTiles(c, key, x0, y0, w, h, draw, tw = 1000, th = 1100) {
  for (let x = x0; x < x0 + w; x += tw) for (let y = y0; y < y0 + h; y += th) {
    const ww = Math.min(tw, x0 + w - x), hh = Math.min(th, y0 + h - y);
    if (x + ww < cam.x - 80 || x > cam.x + W + 80 || y + hh < cam.y - 80 || y > cam.y + H + 80) continue;
    cachedArt(c, key + '@' + x + ',' + y, x, y, ww, hh, draw);
  }
}
// a cached strip that tiles horizontally with parallax (screen space)
function coveStrip(c, key, k, y, w, h, draw) {
  const off = ((-cam.x * k) % w + w) % w - w;
  for (let x = off; x < W; x += w) { if (x + w < 0) continue; c.save(); c.translate(Math.round(x), Math.round(y)); cachedArt(c, key, 0, 0, w, h, draw); c.restore(); }
}
const coveVis = (x1, x2, pad = 120) => x2 > cam.x - pad && x1 < cam.x + W + pad;
const coveVisY = (y1, y2, pad = 120) => y2 > cam.y - pad && y1 < cam.y + H + pad;

// ---------- materials ----------
function coveGrain(c, x, y, w, h, vert, seed, a = 0.15) {
  c.strokeStyle = `rgba(70,35,15,${a})`; c.lineWidth = 1;
  const n = Math.max(2, Math.floor((vert ? w : h) / 5));
  c.beginPath();
  for (let g = 0; g < n; g++) {
    const r = hash(seed + g * 3.7);
    if (vert) { const gx = x + 2 + r * (w - 4); c.moveTo(gx, y); c.bezierCurveTo(gx + 3, y + h * 0.33, gx - 3, y + h * 0.66, gx + (r - 0.5) * 4, y + h); }
    else { const gy = y + 2 + r * (h - 4); c.moveTo(x, gy); c.bezierCurveTo(x + w * 0.33, gy + 2.5, x + w * 0.66, gy - 2.5, x + w, gy + (r - 0.5) * 3); }
  }
  c.stroke();
}
function covePlanks(c, x, y, w, h, col, o = {}) {
  const pw = o.pw || 18, vert = !!o.vert, seed = o.seed || 0, jl = o.joint || 150;
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  const n = Math.ceil((vert ? w : h) / pw);
  for (let i = 0; i < n; i++) {
    const r = hash(i * 7.31 + seed), px = vert ? x + i * pw : x, py = vert ? y : y + i * pw, ww = vert ? pw : w, hh = vert ? h : pw;
    c.fillStyle = shade(col, (r - 0.5) * 0.2); c.fillRect(px, py, ww, hh);
    coveGrain(c, px, py, ww, hh, vert, seed + i * 13);
    c.fillStyle = 'rgba(35,18,10,.42)'; if (vert) c.fillRect(px, y, 1.6, h); else c.fillRect(x, py, w, 1.6);
    c.fillStyle = 'rgba(255,240,210,.2)'; if (vert) c.fillRect(px + 1.6, y, 1.4, h); else c.fillRect(x, py + 1.6, w, 1.4);
    const len = vert ? h : w; let p = -hash(i * 3.3 + seed) * jl;
    while (p < len) {
      p += jl * (0.7 + hash(i + p * 0.01 + seed) * 0.6);
      if (p >= len) break;
      c.fillStyle = 'rgba(35,18,10,.45)';
      if (vert) { c.fillRect(px, y + p, pw, 1.6); c.fillStyle = 'rgba(40,30,30,.7)'; circ(c, px + 4, y + p - 4, 1.3); c.fill(); circ(c, px + pw - 4, y + p - 4, 1.3); c.fill(); }
      else { c.fillRect(x + p, py, 1.6, pw); c.fillStyle = 'rgba(40,30,30,.7)'; circ(c, x + p - 4, py + 4, 1.3); c.fill(); circ(c, x + p - 4, py + pw - 4, 1.3); c.fill(); }
    }
    if (r > 0.74) {
      const kx = vert ? px + pw / 2 : x + hash(i * 9 + seed) * w, ky = vert ? y + hash(i * 9 + seed) * h : py + pw / 2;
      c.fillStyle = 'rgba(70,35,15,.35)'; ell(c, kx, ky, vert ? 2.5 : 5, vert ? 5 : 2.5); c.fill();
      c.strokeStyle = 'rgba(70,35,15,.2)'; c.lineWidth = 1; ell(c, kx, ky, vert ? 4.5 : 9, vert ? 9 : 4.5); c.stroke();
    }
  }
  if (o.weather) { const g = c.createLinearGradient(0, y + h * 0.55, 0, y + h); g.addColorStop(0, 'rgba(40,70,50,0)'); g.addColorStop(1, `rgba(40,70,50,${o.weather})`); c.fillStyle = g; c.fillRect(x, y, w, h); }
  c.restore();
}
function coveStones(c, x, y, w, h, col, o = {}) {
  const bw = o.bw || 46, bh = o.bh || 24, seed = o.seed || 0;
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.fillStyle = o.mortar || shade(col, -0.32); c.fillRect(x, y, w, h);
  for (let r = 0, yy = y; yy < y + h; r++, yy += bh) {
    let xx = x - hash(r * 1.7 + seed) * bw;
    while (xx < x + w) {
      const k = hash(xx * 0.137 + r * 7.7 + seed), ww = bw * (0.65 + k * 0.7);
      c.fillStyle = shade(col, (k - 0.5) * 0.24 - (o.wet && yy > y + h * (1 - o.wet) ? 0.16 : 0));
      rr(c, xx + 1.5, yy + 1.5, ww - 3, bh - 3, o.r ?? 5); c.fill();
      c.fillStyle = 'rgba(255,252,240,.22)'; c.fillRect(xx + 4, yy + 2.5, ww - 10, 2);
      c.fillStyle = 'rgba(40,25,60,.2)'; c.fillRect(xx + 4, yy + bh - 4.5, ww - 9, 2);
      if (k > 0.86) { c.strokeStyle = 'rgba(40,25,50,.35)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(xx + ww * 0.3, yy + 3); c.lineTo(xx + ww * 0.42, yy + bh * 0.5); c.lineTo(xx + ww * 0.36, yy + bh - 3); c.stroke(); }
      if (k < 0.1) { c.fillStyle = 'rgba(40,25,60,.2)'; circ(c, xx + ww * 0.7, yy + bh * 0.45, 2.5); c.fill(); }
      xx += ww;
    }
  }
  if (o.moss) for (let i = 0; i < w / 12; i++) { const mx = x + hash(i * 3.3 + seed) * w, my = y + h - Math.pow(hash(i * 5.1 + seed), 2) * h * o.moss; c.fillStyle = ['#6f9a52', '#5c8a46', '#88b060'][i % 3]; ell(c, mx, my, 4 + hash(i + seed) * 9, 2.5 + hash(i * 2 + seed) * 3); c.fill(); }
  c.restore();
}
function coveSiding(c, x, y, w, h, col, bh = 13) {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.fillStyle = col; c.fillRect(x, y, w, h);
  const g = c.createLinearGradient(0, 0, 0, bh); g.addColorStop(0, 'rgba(255,255,250,.18)'); g.addColorStop(0.7, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(40,30,60,.2)');
  for (let yy = y, i = 0; yy < y + h; yy += bh, i++) {
    c.save(); c.translate(0, yy); c.fillStyle = g; c.fillRect(x, 0, w, bh); c.restore();
    c.fillStyle = 'rgba(40,30,60,.32)'; c.fillRect(x, yy + bh - 1.4, w, 1.4);
    if (hash(i + x) > 0.45) { c.fillStyle = 'rgba(40,30,60,.22)'; c.fillRect(x + hash(i * 3 + x) * w, yy, 1.2, bh); }
  }
  for (let i = 0; i < w / 26; i++) if (hash(i * 7 + x) > 0.62) { const sx = x + hash(i * 11 + x) * w, gg = c.createLinearGradient(0, y, 0, y + h); gg.addColorStop(0, 'rgba(90,70,60,.12)'); gg.addColorStop(1, 'rgba(90,70,60,0)'); c.fillStyle = gg; c.fillRect(sx, y, 3 + hash(i) * 5, h * (0.3 + hash(i * 2) * 0.6)); }
  c.restore();
}
function covePlaster(c, x, y, w, h, col, seed = 0) {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.fillStyle = col; c.fillRect(x, y, w, h);
  for (let i = 0; i < w * h / 2600; i++) { const px = x + hash(i * 3.1 + seed) * w, py = y + hash(i * 5.7 + seed) * h; c.fillStyle = hash(i + seed) > 0.5 ? 'rgba(255,255,245,.14)' : 'rgba(90,60,50,.08)'; ell(c, px, py, 8 + hash(i * 2) * 26, 5 + hash(i * 3) * 14); c.fill(); }
  // a few exposed bricks and hairline cracks
  for (let i = 0; i < w / 120; i++) { const bx = x + hash(i * 9.3 + seed) * w, by = y + 20 + hash(i * 4.1 + seed) * (h - 40); c.fillStyle = 'rgba(170,90,70,.45)'; for (let k = 0; k < 3; k++) { rr(c, bx + (k % 2) * 10, by + k * 7, 18, 6, 1); c.fill(); } c.strokeStyle = 'rgba(80,50,40,.3)'; c.lineWidth = 1; c.beginPath(); c.moveTo(bx + 30, by - 10); c.lineTo(bx + 36, by + 6); c.lineTo(bx + 32, by + 18); c.stroke(); }
  c.restore();
}
function coveShingles(c, path, x1, y1, x2, y2, col, o = {}) {
  const sw = o.sw || 16, sh = o.sh || 10;
  c.save(); path(); c.clip();
  c.fillStyle = shade(col, -0.3); c.fillRect(x1, y1, x2 - x1, y2 - y1);
  const rows = Math.ceil((y2 - y1) / sh) + 1;
  for (let r = rows; r >= 0; r--) {
    const yy = y1 + r * sh - sh;
    for (let xx = x1 - (r % 2) * sw / 2; xx < x2; xx += sw) {
      const k = hash(xx * 0.31 + r * 9.1 + (o.seed || 0));
      c.fillStyle = shade(col, (k - 0.5) * 0.24);
      c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + sw, yy); c.lineTo(xx + sw, yy + sh * 0.6); c.quadraticCurveTo(xx + sw, yy + sh + 2, xx + sw / 2, yy + sh + 2); c.quadraticCurveTo(xx, yy + sh + 2, xx, yy + sh * 0.6); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(40,20,40,.32)'; c.lineWidth = 1.1; c.stroke();
      c.fillStyle = 'rgba(255,245,230,.16)'; c.fillRect(xx + 3, yy + sh * 0.5, sw - 6, 1.6);
    }
  }
  const g = c.createLinearGradient(x1, y1, x2, y2); g.addColorStop(0, 'rgba(255,240,200,.2)'); g.addColorStop(0.5, 'rgba(255,240,200,0)'); g.addColorStop(1, 'rgba(40,20,60,.22)'); c.fillStyle = g; c.fillRect(x1, y1, x2 - x1, y2 - y1);
  if (o.moss) for (let i = 0; i < (x2 - x1) / 30; i++) { c.fillStyle = 'rgba(110,150,80,.45)'; ell(c, x1 + hash(i * 3.7 + (o.seed || 0)) * (x2 - x1), y1 + hash(i * 1.9) * (y2 - y1), 6 + hash(i) * 10, 3); c.fill(); }
  c.restore();
  path(); c.lineWidth = 2.5; c.strokeStyle = shade(col, -0.62); c.stroke();
}
function coveCobbles(c, x, y, w, h, seed = 0, base = '#b9ae98') {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.fillStyle = vgrad(c, y, y + h, ['#7d7364', '#5f5648']); c.fillRect(x, y, w, h);
  // curb of dressed stone
  coveStones(c, x, y, w, 14, '#d6ccb4', { bw: 60, bh: 14, r: 2, seed: seed + 3 });
  for (let r = 0, yy = y + 15; yy < y + h; r++) {
    const rh = 10 + r * 2.2; let xx = x - hash(r + seed) * 30;
    while (xx < x + w) {
      const k = hash(xx * 0.21 + r * 5.3 + seed), cw = rh * (1.5 + k * 0.9);
      c.fillStyle = shade(base, (k - 0.55) * 0.3 - r * 0.03);
      rr(c, xx + 1.5, yy + 1, cw - 3, rh - 2, rh * 0.45); c.fill();
      c.fillStyle = 'rgba(255,250,235,.25)'; ell(c, xx + cw * 0.45, yy + rh * 0.3, cw * 0.28, rh * 0.14); c.fill();
      if (k > 0.9) { c.fillStyle = '#6f9a52'; ell(c, xx, yy + rh - 2, 4, 2); c.fill(); }
      xx += cw;
    }
    yy += rh;
  }
  c.fillStyle = vgrad(c, y + 14, y + h, ['rgba(40,25,50,0)', 'rgba(40,25,50,.25)']); c.fillRect(x, y + 14, w, h);
  c.restore();
  c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke();
}

// ---------- props ----------
function coveBarrel(c, x, gy, col = '#a86b3c', s = 1) {
  c.save(); c.translate(x, gy); c.scale(s, s);
  c.beginPath(); c.moveTo(2, 0); c.quadraticCurveTo(-3.5, -22, 2, -44); c.lineTo(32, -44); c.quadraticCurveTo(37.5, -22, 32, 0); c.closePath(); fs(c, col);
  c.strokeStyle = 'rgba(50,25,10,.42)'; c.lineWidth = 1.2; for (const k of [8, 14, 20, 26]) { c.beginPath(); c.moveTo(k, -43); c.quadraticCurveTo(k + (k - 17) * 0.28, -22, k, -1); c.stroke(); }
  for (const yy of [-38, -29, -15, -6]) { c.beginPath(); c.moveTo(0.4, yy); c.quadraticCurveTo(17, yy + 2.5, 33.6, yy); c.lineWidth = 3.4; c.strokeStyle = '#4a4458'; c.stroke(); c.lineWidth = 1; c.strokeStyle = 'rgba(255,255,255,.32)'; c.beginPath(); c.moveTo(4, yy - 1.2); c.quadraticCurveTo(17, yy + 1, 30, yy - 1.2); c.stroke(); }
  ell(c, 17, -44, 15, 3.4); fs(c, shade(col, 0.14), 1.6);
  c.restore();
}
function coveCrate(c, x, gy, w, h, o = {}) {
  const col = o.col || '#c68b52';
  rr(c, x, gy - h, w, h, 2); fs(c, col);
  covePlanks(c, x + 2, gy - h + 2, w - 4, h - 4, col, { pw: Math.max(8, h / 3.2), seed: x * 0.7, joint: 999 });
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(40,20,10,.55)';
  for (const [rx, ry, rw, rh] of [[x, gy - h, w, 6], [x, gy - 6, w, 6], [x, gy - h, 6, h], [x + w - 6, gy - h, 6, h]]) { c.fillStyle = shade(col, -0.12); c.fillRect(rx, ry, rw, rh); c.strokeRect(rx, ry, rw, rh); }
  if (!o.noX) { c.save(); c.beginPath(); c.rect(x + 6, gy - h + 6, w - 12, h - 12); c.clip(); c.lineWidth = 6; c.strokeStyle = shade(col, -0.12); c.beginPath(); c.moveTo(x + 6, gy - 6); c.lineTo(x + w - 6, gy - h + 6); c.stroke(); c.lineWidth = 1.5; c.strokeStyle = 'rgba(40,20,10,.5)'; c.stroke(); c.restore(); }
  if (o.label) { c.save(); c.font = `800 ${o.fsz || 10}px Nunito, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(40,30,40,.6)'; c.fillText(o.label, x + w / 2, gy - h / 2); c.restore(); }
  rr(c, x, gy - h, w, h, 2); c.lineWidth = 2; c.strokeStyle = 'rgba(40,20,10,.8)'; c.stroke();
}
function coveRope(c, x1, y1, x2, y2, sag, col = '#c9a26a', lw = 3) {
  const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2 + sag * 2;
  c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(cx, cy, x2, y2);
  c.lineWidth = lw + 2; c.strokeStyle = 'rgba(40,25,20,.85)'; c.stroke(); c.lineWidth = lw; c.strokeStyle = col; c.stroke();
  c.setLineDash([2, 4]); c.lineWidth = Math.max(1, lw * 0.4); c.strokeStyle = 'rgba(255,240,200,.5)'; c.stroke(); c.setLineDash([]);
}
function coveCoil(c, x, gy, r = 18, col = '#c9a26a') {
  for (let i = 0; i < 4; i++) { ell(c, x, gy - 4 - i * 4, r - i * 1.5, r * 0.32); c.lineWidth = 6; c.strokeStyle = 'rgba(40,25,20,.85)'; c.stroke(); c.lineWidth = 4; c.strokeStyle = i % 2 ? col : shade(col, 0.1); c.stroke(); }
  ell(c, x, gy - 17, r * 0.45, r * 0.14); c.fillStyle = 'rgba(40,25,20,.6)'; c.fill();
}
function coveBuoy(c, x, y, s = 1, col = '#e8524a') {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.lineWidth = 2; c.strokeStyle = INK; c.beginPath(); c.moveTo(0, -14); c.lineTo(0, -22); c.stroke();
  ell(c, 0, 0, 10, 14); fs(c, col, 2); c.save(); ell(c, 0, 0, 10, 14); c.clip(); c.fillStyle = '#fff8ea'; c.fillRect(-12, -3, 24, 6); c.restore();
  c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, -4, -6, 2.5, 4); c.fill();
  c.restore();
}
function coveLobsterPot(c, x, gy, w = 46, h = 30) {
  c.beginPath(); c.moveTo(x, gy); c.lineTo(x, gy - h * 0.5); c.quadraticCurveTo(x + w / 2, gy - h * 1.35, x + w, gy - h * 0.5); c.lineTo(x + w, gy); c.closePath(); fs(c, 'rgba(120,80,50,.35)', 2.2, '#5a3a22');
  c.save(); c.clip(); c.strokeStyle = 'rgba(230,220,190,.55)'; c.lineWidth = 1; for (let i = -h; i < w + h; i += 7) { c.beginPath(); c.moveTo(x + i, gy); c.lineTo(x + i + h, gy - h); c.moveTo(x + i, gy - h); c.lineTo(x + i + h, gy); c.stroke(); } c.restore();
  c.strokeStyle = '#7a5232'; c.lineWidth = 3; for (const k of [0.12, 0.5, 0.88]) { c.beginPath(); c.moveTo(x + w * k, gy); c.lineTo(x + w * k, gy - h * (k === 0.5 ? 0.92 : 0.6)); c.stroke(); }
  rr(c, x - 2, gy - 4, w + 4, 5, 2); fs(c, '#8a5a35', 1.5);
}
function covePlant(c, x, gy, s = 1, bloom = '#ff8fb8', pot = '#c9714a') {
  c.save(); c.translate(x, gy); c.scale(s, s);
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.34; c.save(); c.translate(0, -20); c.rotate(a + Math.PI / 2); ell(c, 0, -14, 5, 14); fs(c, i % 2 ? '#4f9e52' : '#5fb35e', 1.4); c.restore(); }
  for (let i = 0; i < 5; i++) { const fx = (hash(i * 3.1 + x) - 0.5) * 26, fy = -30 - hash(i * 7.3 + x) * 16; for (let p = 0; p < 5; p++) { const a = p * TAU / 5; c.fillStyle = bloom; circ(c, fx + Math.cos(a) * 3.4, fy + Math.sin(a) * 3.4, 2.8); c.fill(); } c.fillStyle = '#ffd25a'; circ(c, fx, fy, 1.8); c.fill(); }
  c.beginPath(); c.moveTo(-14, -22); c.lineTo(14, -22); c.lineTo(10, 0); c.lineTo(-10, 0); c.closePath(); fs(c, pot, 2);
  rr(c, -16, -25, 32, 6, 2); fs(c, shade(pot, 0.1), 1.6);
  c.restore();
}
function coveBush(c, x, gy, r, cols = ['#3f7f4a', '#5aa357', '#86c46a']) {
  for (let L = 0; L < 3; L++) for (let i = 0; i < 6; i++) {
    const a = Math.PI + (i + 0.5) * Math.PI / 6, rr0 = r * (0.95 - L * 0.22);
    const px = x + Math.cos(a) * rr0 * 0.75 + (hash(i + L * 7 + x) - 0.5) * r * 0.2, py = gy - r * 0.45 + Math.sin(a) * rr0 * 0.75 - L * r * 0.12;
    c.fillStyle = cols[L]; circ(c, px, py, r * (0.42 - L * 0.07)); c.fill();
  }
  c.fillStyle = 'rgba(255,255,220,.25)'; for (let i = 0; i < 5; i++) { ell(c, x - r * 0.3 + hash(i * 3 + x) * r * 0.5, gy - r * 0.9 + hash(i * 5 + x) * r * 0.4, 3, 2); c.fill(); }
}
function coveTuft(c, x, gy, h = 12, col = '#5a9a4e') {
  c.fillStyle = col; c.beginPath(); c.moveTo(x - 7, gy);
  for (let i = 0; i < 5; i++) { const bx = x - 7 + i * 3.5; c.quadraticCurveTo(bx + 1, gy - h * 0.5, bx + (i - 2) * 1.6 + 1.5, gy - h * (0.6 + hash(x + i) * 0.5)); c.quadraticCurveTo(bx + 2.5, gy - h * 0.4, bx + 3.5, gy); }
  c.closePath(); c.fill();
}
function coveFlowersAlong(c, x1, x2, gy, seed = 0, dens = 26) {
  for (let x = x1; x < x2; x += dens) {
    const k = hash(x * 0.37 + seed), xx = x + k * dens;
    coveTuft(c, xx, gy, 8 + k * 10, ['#4f9e52', '#5fae58', '#6fbc62'][Math.floor(k * 3)]);
    if (k > 0.55) { c.fillStyle = ['#fff8ea', '#ffd25a', '#ff8fb8', '#9b7bff'][Math.floor(k * 40) % 4]; circ(c, xx + 3, gy - 10 - k * 6, 2.4); c.fill(); }
  }
}
function coveSign(c, x, gy, text, col = '#d9a56a', dir = 0) {
  rr(c, x - 4, gy - 62, 8, 62, 2); fs(c, '#8a6040', 2);
  c.font = '800 15px Sniglet, Nunito, sans-serif';
  const w = Math.max(72, c.measureText(text).width + 30), L = x - w / 2, top = gy - 88;
  c.beginPath(); if (dir > 0) { c.moveTo(L, top); c.lineTo(L + w - 4, top); c.lineTo(L + w + 10, top + 17); c.lineTo(L + w - 4, top + 34); c.lineTo(L, top + 34); } else if (dir < 0) { c.moveTo(L + w, top); c.lineTo(L + 4, top); c.lineTo(L - 10, top + 17); c.lineTo(L + 4, top + 34); c.lineTo(L + w, top + 34); } else { rr(c, L, top, w, 34, 6); }
  c.closePath(); fs(c, col, 2.5);
  c.save(); c.clip(); c.strokeStyle = 'rgba(90,50,20,.22)'; c.lineWidth = 1; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(L - 10, top + 6 + i * 8); c.bezierCurveTo(L + w * 0.3, top + 8 + i * 8, L + w * 0.6, top + 4 + i * 8, L + w + 10, top + 7 + i * 8); c.stroke(); } c.restore();
  for (const nx of [L + 7, L + w - 7]) { c.fillStyle = '#5a4a3a'; circ(c, nx, top + 17, 1.8); c.fill(); }
  c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, x, top + 18);
}
function coveStreetLamp(c, x, gy, lit, col = '#2f3550') {
  rr(c, x - 9, gy - 14, 18, 14, 3); fs(c, col, 2);
  c.beginPath(); c.moveTo(x - 4, gy - 14); c.lineTo(x - 2.5, gy - 112); c.lineTo(x + 2.5, gy - 112); c.lineTo(x + 4, gy - 14); c.closePath(); fs(c, col, 2);
  for (const yy of [gy - 40, gy - 108]) { rr(c, x - 6, yy, 12, 5, 2); fs(c, col, 1.5); }
  c.lineWidth = 2.5; c.strokeStyle = col; c.beginPath(); c.moveTo(x, gy - 100); c.quadraticCurveTo(x + 14, gy - 104, x + 12, gy - 92); c.stroke(); c.beginPath(); c.moveTo(x, gy - 100); c.quadraticCurveTo(x - 14, gy - 104, x - 12, gy - 92); c.stroke();
  if (lit) { const rg = c.createRadialGradient(x, gy - 126, 0, x, gy - 126, 70); rg.addColorStop(0, 'rgba(255,224,140,.6)'); rg.addColorStop(1, 'rgba(255,224,140,0)'); c.fillStyle = rg; circ(c, x, gy - 126, 70); c.fill(); }
  c.beginPath(); c.moveTo(x - 9, gy - 114); c.lineTo(x - 12, gy - 136); c.lineTo(x + 12, gy - 136); c.lineTo(x + 9, gy - 114); c.closePath(); fs(c, lit ? '#ffe9a0' : '#d6e6f0', 2);
  if (!lit) { c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(x - 7, gy - 133, 3, 16); }
  c.strokeStyle = col; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, gy - 114); c.lineTo(x, gy - 136); c.stroke();
  c.beginPath(); c.moveTo(x - 15, gy - 136); c.lineTo(x, gy - 150); c.lineTo(x + 15, gy - 136); c.closePath(); fs(c, col, 2);
  circ(c, x, gy - 152, 3.5); fs(c, col, 1.5);
}
function coveWin(c, x, y, w, h, o = {}) {
  const trim = o.trim || '#fff3d6';
  const glass = () => { if (o.arch) { c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + w / 2); c.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w, y + h); c.closePath(); } else rr(c, x, y, w, h, 2); };
  if (o.lit) { const rg = c.createRadialGradient(x + w / 2, y + h / 2, 0, x + w / 2, y + h / 2, Math.max(w, h) * 1.2); rg.addColorStop(0, 'rgba(255,214,130,.32)'); rg.addColorStop(1, 'rgba(255,214,130,0)'); c.fillStyle = rg; c.fillRect(x - w, y - h, w * 3, h * 3); }
  if (o.shutter) for (const sx of [x - w * 0.42 - 7, x + w + 7]) { rr(c, sx, y - 3, w * 0.42, h + 6, 2); fs(c, o.shutter, 1.8); c.strokeStyle = 'rgba(30,20,40,.32)'; c.lineWidth = 1.2; for (let yy = y + 3; yy < y + h; yy += 5) { c.beginPath(); c.moveTo(sx + 3, yy); c.lineTo(sx + w * 0.42 - 3, yy); c.stroke(); } }
  if (o.arch) { c.beginPath(); c.moveTo(x - 5, y + h + 3); c.lineTo(x - 5, y + w / 2); c.arc(x + w / 2, y + w / 2, w / 2 + 5, Math.PI, 0); c.lineTo(x + w + 5, y + h + 3); c.closePath(); fs(c, trim, 2); }
  else { rr(c, x - 5, y - 5, w + 10, h + 10, 3); fs(c, trim, 2); }
  glass(); c.save(); c.clip();
  c.fillStyle = o.lit ? vgrad(c, y, y + h, ['#fff3c0', '#ffcf78', '#f0a050']) : vgrad(c, y, y + h, ['#d6f1fb', '#84c4e6', '#4a86b6']); c.fillRect(x, y, w, h);
  if (o.lit) { c.fillStyle = 'rgba(150,80,40,.28)'; if (o.inside) o.inside(c, x, y, w, h); }
  else { c.fillStyle = 'rgba(255,255,255,.42)'; c.beginPath(); c.moveTo(x + w * 0.12, y + h); c.lineTo(x + w * 0.52, y); c.lineTo(x + w * 0.68, y); c.lineTo(x + w * 0.28, y + h); c.fill(); c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.moveTo(x + w * 0.62, y + h); c.lineTo(x + w * 0.9, y); c.lineTo(x + w * 0.96, y); c.lineTo(x + w * 0.68, y + h); c.fill(); c.fillStyle = 'rgba(30,40,80,.22)'; c.fillRect(x, y + h * 0.72, w, h * 0.3); }
  if (o.curtain) { c.fillStyle = o.curtain; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w * 0.34, y); c.quadraticCurveTo(x + w * 0.1, y + h * 0.5, x + w * 0.22, y + h); c.lineTo(x, y + h); c.fill(); c.beginPath(); c.moveTo(x + w, y); c.lineTo(x + w * 0.66, y); c.quadraticCurveTo(x + w * 0.9, y + h * 0.5, x + w * 0.78, y + h); c.lineTo(x + w, y + h); c.fill(); c.strokeStyle = 'rgba(0,0,0,.14)'; c.lineWidth = 1.2; for (const k of [0.08, 0.18, 0.82, 0.92]) { c.beginPath(); c.moveTo(x + w * k, y); c.lineTo(x + w * k, y + h); c.stroke(); } }
  c.restore();
  c.fillStyle = trim; c.fillRect(x + w / 2 - 1.5, y, 3, h); c.fillRect(x, y + h * 0.5 - 1.5, w, 3);
  glass(); c.lineWidth = 2; c.strokeStyle = 'rgba(34,28,53,.85)'; c.stroke();
  rr(c, x - 9, y + h + 3, w + 18, 6, 2); fs(c, trim, 1.8);
  c.fillStyle = 'rgba(40,25,60,.18)'; c.fillRect(x - 7, y + h + 9, w + 14, 4);
  if (o.box) {
    for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? '#4f9e52' : '#6fbc62'; ell(c, x - 4 + i * (w + 8) / 8, y + h + 7 - hash(i + x) * 4, 5, 4); c.fill(); }
    for (let i = 0; i < 6; i++) { c.fillStyle = o.bloom || ['#ff8fb8', '#ffd25a', '#e8524a', '#fff8ea'][i % 4]; circ(c, x + 2 + i * w / 5.5, y + h + 2 - hash(i * 3 + x) * 5, 3); c.fill(); }
    rr(c, x - 7, y + h + 9, w + 14, 12, 2); fs(c, o.box, 1.8);
  }
}
function coveDoor(c, x, gy, w, h, col, o = {}) {
  rr(c, x - 7, gy - h - 7, w + 14, h + 7, w / 2 + 6); fs(c, o.trim || '#fff3d6', 2);
  c.beginPath(); c.moveTo(x, gy); c.lineTo(x, gy - h + w / 2); c.arc(x + w / 2, gy - h + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w, gy); c.closePath(); fs(c, col, 2.5);
  c.save(); c.clip(); covePlanks(c, x, gy - h, w, h, col, { pw: w / 4, vert: true, seed: x, joint: 999 }); c.restore();
  for (const [px, py, pw, ph] of [[x + 6, gy - h + w / 2 + 4, w / 2 - 9, h * 0.3], [x + w / 2 + 3, gy - h + w / 2 + 4, w / 2 - 9, h * 0.3], [x + 6, gy - h * 0.42, w / 2 - 9, h * 0.34], [x + w / 2 + 3, gy - h * 0.42, w / 2 - 9, h * 0.34]]) { rr(c, px, py, pw, ph, 3); c.lineWidth = 1.5; c.strokeStyle = 'rgba(30,20,30,.4)'; c.stroke(); }
  if (o.porthole) { circ(c, x + w / 2, gy - h + w / 2 + 2, w * 0.2); fs(c, '#a9dcf2', 2.5); c.fillStyle = 'rgba(255,255,255,.6)'; circ(c, x + w / 2 - 3, gy - h + w / 2 - 1, 2.5); c.fill(); }
  circ(c, x + w - 9, gy - h * 0.42, 3.5); fs(c, '#ffd25a', 1.5);
  rr(c, x - 10, gy - 5, w + 20, 7, 2); fs(c, '#bdb3a0', 1.8);
}

// ---------- life ----------
function coveSmoke(c, x, y, seed = 0, s = 1) {
  for (let i = 0; i < 6; i++) {
    const k = (T * 0.2 + i / 6 + seed * 0.37) % 1, a = 0.5 * (1 - k) * Math.min(1, k * 6);
    const px = x + Math.sin(k * 5 + seed) * 8 * s + k * 46 * s, py = y - k * 100 * s, r = (6 + k * 20) * s;
    c.fillStyle = `rgba(236,232,230,${a})`; circ(c, px, py, r); c.fill();
    c.fillStyle = `rgba(255,255,255,${a * 0.7})`; circ(c, px - r * 0.3, py - r * 0.3, r * 0.6); c.fill();
  }
}
function coveFlag(c, x, y, w, h, col, col2, ph = 0) {
  c.beginPath(); c.moveTo(x, y);
  for (let i = 1; i <= 8; i++) { const u = i / 8; c.lineTo(x + w * u, y + Math.sin(T * 5 + ph - u * 4) * 4 * u); }
  for (let i = 8; i >= 0; i--) { const u = i / 8; c.lineTo(x + w * u, y + h - (u * h * 0.15) + Math.sin(T * 5 + ph - u * 4) * 4 * u); }
  c.closePath(); fs(c, col, 2);
  if (col2) { c.save(); c.clip(); c.fillStyle = col2; c.fillRect(x, y + h * 0.36, w + 6, h * 0.28); c.restore(); }
}
function covePerchGull(c, x, y, s = 0.6, ph = 0) {
  const dir = hash(ph * 1.3) > 0.5 ? 1 : -1, bob = Math.sin(T * 2.2 + ph) * 1.2, turn = Math.sin(T * 0.6 + ph * 3) > 0.7 ? -1 : 1, flap = (T * 0.3 + hash(ph)) % 4 < 0.35;
  const body = coveSprite('gullb' + (flap ? 1 : 0), 80, 64, (c) => {
    c.translate(40, 56);
    c.lineWidth = 2.5; c.strokeStyle = '#e8902a'; c.beginPath(); c.moveTo(-3, -8); c.lineTo(-4, 0); c.moveTo(4, -8); c.lineTo(5, 0); c.stroke();
    c.beginPath(); c.moveTo(-18, -16); c.lineTo(-30, -12); c.lineTo(-18, -10); c.closePath(); fs(c, '#4a4a5a', 1.5);
    ell(c, 0, -17, 17, 10); fs(c, '#fbfbff', 2);
    if (flap) { c.beginPath(); c.moveTo(-2, -20); c.quadraticCurveTo(-16, -44, -24, -40); c.quadraticCurveTo(-14, -26, -2, -16); fs(c, '#b8c2d4', 1.8); }
    else { ell(c, -5, -18, 13, 6.5, -0.15); fs(c, '#b8c2d4', 1.8); c.fillStyle = '#3a3a4a'; ell(c, -16, -16, 4, 3, -0.2); c.fill(); }
  });
  const head = coveSprite('gullh', 40, 30, (c) => {
    c.translate(14, 15);
    circ(c, 0, 0, 8); fs(c, '#fbfbff', 2);
    c.beginPath(); c.moveTo(6, -1); c.lineTo(16, 1); c.lineTo(6, 4); c.closePath(); fs(c, '#ffb43a', 1.4); c.fillStyle = '#e8524a'; circ(c, 13, 2, 1.2); c.fill();
    c.fillStyle = INK; circ(c, 3, -2, 1.6); c.fill();
  });
  c.save(); c.translate(x, y); c.scale(s * dir, s);
  c.drawImage(body, -40, -56, 80, 64);
  c.translate(11, -27 + bob); c.scale(turn, 1); c.drawImage(head, -14, -15, 40, 30);
  c.restore();
}
function coveFlock(c, n, y0, seed = 0, s = 1) {
  for (let i = 0; i < n; i++) {
    const sp = 18 + hash(i + seed) * 16, x = ((T * sp + hash(i * 3 + seed) * 1400) % 1400) - 200, y = y0 + hash(i * 7 + seed) * 60 + Math.sin(T * 0.8 + i) * 6, w = (5 + hash(i * 5) * 4) * s, f = Math.sin(T * 7 + i * 2) * 3 * s;
    c.strokeStyle = 'rgba(60,70,100,.6)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x - w, y - f); c.quadraticCurveTo(x - w * 0.4, y - 3 * s, x, y); c.quadraticCurveTo(x + w * 0.4, y - 3 * s, x + w, y - f); c.stroke();
  }
}
function coveMotes(c, x, y, w, h, n = 14, col = '255,240,200', seed = 0) {
  for (let i = 0; i < n; i++) {
    const k = (T * (0.03 + hash(i + seed) * 0.04) + hash(i * 3 + seed)) % 1;
    const px = x + hash(i * 7 + seed) * w + Math.sin(T * 0.6 + i) * 10, py = y + h - k * h, a = Math.sin(k * Math.PI) * 0.75;
    c.fillStyle = `rgba(${col},${a})`; circ(c, px, py, 1 + hash(i * 5 + seed) * 1.6); c.fill();
  }
}
function coveShaft(c, x1, y1, w1, x2, y2, w2, a = 0.18, col = '255,236,180') {
  const g = c.createLinearGradient(x1, y1, x2, y2); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`);
  c.fillStyle = g; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 + w1, y1); c.lineTo(x2 + w2, y2); c.lineTo(x2, y2); c.closePath(); c.fill();
}

// ---------- mud, water and boats ----------
function coveMudPools(x1, x2, y, y2) { const out = []; for (let x = x1 + 60; x < x2; x += 170) { const h = hash(x * 3); out.push([x + h * 70, y + 22 + h * (y2 - y - 50) * 0.5, 34 + h * 34, 6 + h * 3]); } return out; }
function coveMudArt(c, x1, x2, y, y2, seed = 0) {
  c.fillStyle = vgrad(c, y, y2, ['#9c7e56', '#7c603f', '#5c4630', '#4a3826']); c.fillRect(x1, y, x2 - x1, y2 - y);
  // glossy wet top band
  c.fillStyle = vgrad(c, y, y + 22, ['rgba(200,225,240,.32)', 'rgba(200,225,240,0)']); c.fillRect(x1, y, x2 - x1, 22);
  // sand ripples
  c.lineWidth = 1.6;
  for (let i = 0; i < (x2 - x1) * (y2 - y) / 900; i++) {
    const rx = x1 + hash(i * 1.37 + seed) * (x2 - x1), ry = y + 8 + hash(i * 2.71 + seed) * (y2 - y - 10), rw = 14 + hash(i * 3.3) * 26;
    c.strokeStyle = 'rgba(60,40,20,.28)'; c.beginPath(); c.moveTo(rx, ry); c.quadraticCurveTo(rx + rw / 2, ry - 3, rx + rw, ry); c.stroke();
    c.strokeStyle = 'rgba(255,240,210,.16)'; c.beginPath(); c.moveTo(rx, ry - 2); c.quadraticCurveTo(rx + rw / 2, ry - 5, rx + rw, ry - 2); c.stroke();
  }
  // puddles reflecting the sky
  for (const [px, py, pw, ph] of coveMudPools(x1, x2, y, y2)) {
    c.fillStyle = 'rgba(50,35,25,.35)'; ell(c, px, py + 1.5, pw + 3, ph + 2); c.fill();
    const g = c.createLinearGradient(0, py - ph, 0, py + ph); g.addColorStop(0, '#d8f0fa'); g.addColorStop(1, '#78b8dc'); c.fillStyle = g; ell(c, px, py, pw, ph); c.fill();
    c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, px - pw * 0.3, py - ph * 0.3, pw * 0.35, ph * 0.22); c.fill();
  }
  // shells, pebbles, weed, worm casts, crab holes
  for (let i = 0; i < (x2 - x1) / 18; i++) {
    const k = hash(i * 4.13 + seed), px = x1 + hash(i * 9.7 + seed) * (x2 - x1), py = y + 10 + hash(i * 6.1 + seed) * (y2 - y - 16);
    if (k < 0.25) { c.save(); c.translate(px, py); c.rotate(k * 9); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 4 + k * 8, Math.PI * 1.1, Math.PI * 1.9); c.closePath(); fs(c, ['#f3e3d0', '#ffd6c8', '#e8d8f0'][i % 3], 1.2); c.strokeStyle = 'rgba(120,80,60,.4)'; c.lineWidth = 0.8; for (let r = 0; r < 4; r++) { const a = Math.PI * (1.15 + r * 0.2); c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * (4 + k * 8), Math.sin(a) * (4 + k * 8)); c.stroke(); } c.restore(); }
    else if (k < 0.5) { c.fillStyle = ['#8d8aa8', '#a39a8a', '#6e6a80'][i % 3]; ell(c, px, py, 3 + k * 5, 2 + k * 3); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; ell(c, px - 1, py - 1, 1.5, 1); c.fill(); }
    else if (k < 0.62) { c.strokeStyle = '#4f8e4a'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(px, py); c.bezierCurveTo(px + 6, py - 4, px + 10, py + 4, px + 16, py - 1); c.stroke(); }
    else if (k < 0.72) { c.strokeStyle = 'rgba(70,50,30,.5)'; c.lineWidth = 1.4; c.beginPath(); c.arc(px, py, 3, 0, 5); c.stroke(); c.beginPath(); c.arc(px + 1, py - 1, 1.5, 0, 5); c.stroke(); }
    else if (k < 0.8) { c.fillStyle = 'rgba(30,20,15,.7)'; ell(c, px, py, 3, 1.6); c.fill(); }
  }
  c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x1, y); for (let x = x1; x <= x2; x += 30) c.lineTo(x, y + Math.sin(x * 0.05) * 1.5); c.stroke();
}
function coveMudLive(c, x1, x2, y, y2) {
  const a = Math.max(x1, cam.x - 100), b = Math.min(x2, cam.x + W + 100);
  for (const [px, py, pw, ph] of coveMudPools(x1, x2, y, y2)) {
    if (px < a || px > b) continue;
    const k = (T * 0.5 + hash(px)) % 1;
    c.strokeStyle = `rgba(255,255,255,${0.55 * (1 - k)})`; c.lineWidth = 1.2; ell(c, px + pw * 0.2, py, 3 + k * pw * 0.6, 1 + k * ph * 0.6); c.stroke();
    if (Math.sin(T * 3 + px) > 0.85) { c.fillStyle = 'rgba(255,255,240,.9)'; star(c, px - pw * 0.4, py - ph * 0.2, 4, 1); c.fill(); }
  }
  for (let x = Math.floor(a / 130) * 130; x < b; x += 130) { const ph = (T * 0.7 + hash(x)) % 1; if (ph < 0.3) { const bx = x + hash(x + 1) * 90, by = y + 20 + hash(x + 2) * (y2 - y - 40); c.strokeStyle = `rgba(255,255,255,${0.6 - ph * 2})`; c.lineWidth = 1.4; circ(c, bx, by - ph * 10, 1.5 + ph * 8); c.stroke(); } }
}
function coveMud(c, x1, x2, y, y2) { coveMudArt(c, x1, x2, y, y2); coveMudLive(c, x1, x2, y, y2); }
function coveWater(c, x1, x2, y, y2) {
  c.fillStyle = vgrad(c, y, y2, ['#62cbe8', '#309ccb', '#1f74aa', '#175282']); c.fillRect(x1, y, x2 - x1, y2 - y);
  c.fillStyle = 'rgba(255,255,255,.07)'; for (let i = 0; i < 3; i++) c.fillRect(x1, y + 12 + i * (y2 - y) / 3.4, x2 - x1, 3 + i * 2);
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.8; c.beginPath();
  for (let yy = y + 10, r = 0; yy < y2; yy += 16 + r * 2, r++) {
    const sp = 52 + r * 8, off = (T * (12 + r * 3) + r * 37) % sp;
    for (let x = x1 - sp + off; x < x2; x += sp) { const w = 10 + hash(r * 31 + Math.round((x - off) / sp)) * 16; c.moveTo(x, yy); c.quadraticCurveTo(x + w / 2, yy - 3, x + w, yy); }
  }
  c.stroke();
  const n = Math.min(60, (x2 - x1) / 50);
  for (let i = 0; i < n; i++) { const k = (T * 0.8 + hash(i * 3.1)) % 1; if (k < 0.35) { const sx = x1 + hash(i * 7.7) * (x2 - x1), sy = y + 6 + hash(i * 5.3) * (y2 - y - 12); c.fillStyle = `rgba(255,255,240,${(0.35 - k) * 2.4})`; star(c, sx, sy, 2 + (0.35 - k) * 12, 0.8); c.fill(); } }
  c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.moveTo(x1, y + 5); for (let x = x1; x <= x2 + 16; x += 16) c.lineTo(x, y - 1 + Math.sin(x * 0.05 + T * 2.2) * 2.5); c.lineTo(x2, y + 6); c.closePath(); c.fill();
  c.strokeStyle = '#1c4a72'; c.lineWidth = 2.5; c.beginPath(); for (let x = x1; x <= x2 + 20; x += 20) c.lineTo(x, y + Math.sin(x * 0.04 + T * 2) * 2.5); c.stroke();
}
function coveBoatSprite(col, name) {
  return coveSprite('boat' + col + name, 240, 240, (c) => {
    c.translate(120, 200);
    // rigging behind the sail
    c.strokeStyle = 'rgba(60,50,40,.7)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, -168); c.lineTo(-84, -40); c.moveTo(0, -168); c.lineTo(86, -40); c.stroke();
    rr(c, -4, -172, 8, 134, 2); fs(c, '#8a6040', 2); rr(c, -6, -176, 12, 6, 2); fs(c, '#5a3a2a', 1.5);
    c.beginPath(); c.moveTo(4, -170); c.lineTo(26, -164); c.lineTo(4, -158); c.closePath(); fs(c, '#ffd25a', 1.5);
    c.beginPath(); c.moveTo(6, -160); c.quadraticCurveTo(38, -108, 8, -52); c.closePath(); fs(c, '#fff8ea', 2); c.strokeStyle = 'rgba(120,100,80,.35)'; c.lineWidth = 1; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(6, -160 + i * 27); c.lineTo(6 + 26 - Math.abs(i - 2) * 6, -160 + i * 27 + 6); c.stroke(); }
    rr(c, -8, -60, 60, 8, 3); fs(c, '#8a6040', 1.5);
    // cabin
    rr(c, -62, -66, 44, 28, 3); fs(c, '#fff3d6', 2); rr(c, -66, -70, 52, 7, 2); fs(c, shade(col, -0.2), 1.6); circ(c, -40, -52, 6); fs(c, '#a9dcf2', 1.6);
    // hull
    const hull = () => { c.beginPath(); c.moveTo(-90, -40); c.lineTo(90, -40); c.quadraticCurveTo(86, 0, 60, 10); c.lineTo(-64, 10); c.quadraticCurveTo(-88, 0, -90, -40); c.closePath(); };
    hull(); fs(c, col, 2.5); c.save(); hull(); c.clip();
    covePlanks(c, -92, -40, 184, 52, col, { pw: 9, seed: col.length * 7, joint: 70 });
    c.fillStyle = 'rgba(255,255,255,.88)'; c.fillRect(-92, -33, 184, 5); c.fillStyle = '#2a3a5a'; c.fillRect(-92, -4, 184, 4);
    c.fillStyle = 'rgba(80,60,40,.5)'; c.fillRect(-92, 0, 184, 12);
    for (let i = 0; i < 14; i++) { c.fillStyle = 'rgba(235,230,215,.8)'; circ(c, -70 + hash(i * 3 + col.length) * 140, 3 + hash(i) * 6, 1.6 + hash(i * 2) * 1.6); c.fill(); }
    c.restore(); hull(); c.lineWidth = 2.5; c.strokeStyle = 'rgba(34,28,53,.9)'; c.stroke();
    rr(c, -94, -44, 188, 7, 3); fs(c, shade(col, -0.3), 2);
    for (let i = -1; i <= 1; i++) { circ(c, i * 40, -17, 6); fs(c, '#e0b04e', 1.8); circ(c, i * 40, -17, 3.6); fs(c, '#a9dcf2', 1); }
    drawLifeRing(c, 66, -18, 8);
    if (name) { c.fillStyle = 'rgba(255,248,234,.95)'; c.font = '800 11px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText(name, -6, 7); }
  });
}
function coveStuckBoat(c, x, gy, col, tilt, name, s = 1) {
  const fl = coveTide();
  c.save(); c.translate(x, fl ? gy - 22 + Math.sin(T * 1.5 + x) * 3 : gy); c.rotate(fl ? Math.sin(T + x) * 0.03 : tilt); c.scale(s, s);
  if (!fl) { c.fillStyle = 'rgba(60,40,25,.35)'; ell(c, 0, 12, 96, 9); c.fill(); }
  c.drawImage(coveBoatSprite(col, name || ''), -120, -200, 240, 240);
  if (!fl) { c.fillStyle = 'rgba(90,66,42,.85)'; c.beginPath(); c.moveTo(-70, 4); c.quadraticCurveTo(0, -4, 70, 4); c.lineTo(66, 14); c.lineTo(-66, 14); c.closePath(); c.fill(); }
  c.restore();
}
function coveBunting(c, x1, x2, y, sag = 30, n = 0) {
  c.strokeStyle = 'rgba(40,30,40,.85)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x1, y); c.quadraticCurveTo((x1 + x2) / 2, y + sag * 2, x2, y); c.stroke();
  const cols = ['#e8524a', '#ffd25a', '#62c6c9', '#7a5ac8', '#4fb06a', '#ff8fb8'];
  const k = Math.max(3, Math.floor((x2 - x1) / 34));
  for (let i = 1; i < k; i++) {
    const u = i / k, bx = lerp(x1, x2, u), byy = y + sag * 4 * u * (1 - u), sw = Math.sin(T * 3 + i * 0.9 + n) * 0.18, col = cols[(i + n) % 6];
    c.save(); c.translate(bx, byy); c.rotate(sw);
    c.beginPath(); c.moveTo(-10, 0); c.lineTo(10, 0); c.lineTo(0, 22); c.closePath(); c.fillStyle = col; c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)'; if (i % 3 === 0) { circ(c, 0, 7, 3); c.fill(); } else if (i % 3 === 1) { c.fillRect(-7, 3, 14, 2.5); } else { c.beginPath(); c.moveTo(-10, 0); c.lineTo(0, 0); c.lineTo(0, 22); c.closePath(); c.fillStyle = 'rgba(40,20,60,.15)'; c.fill(); }
    c.beginPath(); c.moveTo(-10, 0); c.lineTo(10, 0); c.lineTo(0, 22); c.closePath(); c.lineWidth = 1.4; c.strokeStyle = 'rgba(40,30,40,.75)'; c.stroke();
    c.restore();
  }
}
function coveLantern(c, x, y, lit = true) {
  c.lineWidth = 2; c.strokeStyle = INK; c.beginPath(); c.moveTo(x, y - 30); c.lineTo(x, y - 18); c.stroke();
  const fl = lit ? 0.85 + Math.sin(T * 9 + x) * 0.08 + Math.sin(T * 23 + x) * 0.05 : 0;
  if (lit) { const rg = c.createRadialGradient(x, y, 0, x, y, 60); rg.addColorStop(0, `rgba(255,214,120,${0.55 * fl})`); rg.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = rg; circ(c, x, y, 60); c.fill(); }
  c.beginPath(); c.arc(x, y - 18, 6, Math.PI, 0); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
  rr(c, x - 12, y - 16, 24, 6, 2); fs(c, '#3a3350', 1.5);
  rr(c, x - 9, y - 11, 18, 22, 4); fs(c, lit ? '#ffe7a0' : '#a9b6c8', 2);
  if (lit) { c.fillStyle = `rgba(255,140,50,${fl})`; ell(c, x, y + 2, 3.5, 6 * fl); c.fill(); c.fillStyle = '#fff6d0'; ell(c, x, y + 3, 1.6, 3); c.fill(); }
  c.strokeStyle = 'rgba(40,30,50,.7)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x - 4, y - 11); c.lineTo(x - 4, y + 11); c.moveTo(x + 4, y - 11); c.lineTo(x + 4, y + 11); c.stroke();
  rr(c, x - 11, y + 10, 22, 5, 2); fs(c, '#3a3350', 1.5);
}
function coveCrabLady(c, t, home) {
  // Lady Pinchworth: an enormous hermit crab, either in a too-small shell or a fancy teapot
  c.fillStyle = 'rgba(20,10,40,.22)'; ell(c, 0, 0, 58, 8); c.fill();
  const b = Math.sin(t * 2) * 2, blink = (t % 4) < 0.12;
  for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { const lx = k * (36 + i * 6), ly = -12 + Math.sin(t * 5 + i) * 2; c.beginPath(); c.moveTo(k * 16, -20 - i * 3); c.lineTo(lx, ly); c.lineTo(k * (40 + i * 6), 0); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3.5; c.strokeStyle = '#e8603e'; c.stroke(); circ(c, lx, ly, 2.5); fs(c, '#d84a30', 1); }
  if (home) {
    ell(c, 18, -46 + b, 46, 38); fs(c, '#62c6c9', 3);
    c.save(); ell(c, 18, -46 + b, 46, 38); c.clip(); c.strokeStyle = 'rgba(40,90,150,.55)'; c.lineWidth = 2; for (let i = 0; i < 5; i++) { const fx = -14 + i * 18, fy = -48 + b + (i % 2) * 14; for (let p = 0; p < 5; p++) { const a = p * TAU / 5; ell(c, fx + Math.cos(a) * 4, fy + Math.sin(a) * 4, 3, 2, a); c.stroke(); } } c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 3; c.beginPath(); c.arc(18, -46 + b, 36, Math.PI * 1.1, Math.PI * 1.45); c.stroke(); c.restore();
    rr(c, 4, -92 + b, 26, 12, 4); fs(c, '#62c6c9', 3); circ(c, 17, -96 + b, 5); fs(c, '#ffd25a', 2);
    rr(c, -24, -54 + b, 84, 6, 3); fs(c, '#ffd25a', 1.5);
    c.beginPath(); c.moveTo(58, -50 + b); c.quadraticCurveTo(80, -60 + b, 82, -80 + b); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); c.lineWidth = 5; c.strokeStyle = '#62c6c9'; c.stroke();
    if (Math.sin(t * 1.3) > 0.8) { c.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 3; i++) { circ(c, 84 + i * 6, -88 - i * 8 + b, 4 + i); c.fill(); } }
  } else {
    c.save(); c.translate(18, -40 + b); c.beginPath(); for (let i = 0; i <= 40; i++) { const a = i * 0.32, r = 4 + i * 0.75; c.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.85); } c.lineWidth = 3; c.strokeStyle = INK; c.fillStyle = '#f0c8a0'; c.fill(); c.stroke();
    c.strokeStyle = 'rgba(160,100,70,.55)'; c.lineWidth = 2; c.beginPath(); for (let i = 4; i <= 36; i++) { const a = i * 0.32, r = 1 + i * 0.75; c.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.85); } c.stroke();
    for (let i = 0; i < 6; i++) { c.fillStyle = '#ece4d0'; circ(c, -18 + hash(i) * 34, -12 + hash(i * 3) * 24, 2); c.fill(); }
    c.restore();
    ell(c, 0, -26 + b, 34, 20); fs(c, '#ef6a4a', 3);
  }
  ell(c, -18, -30 + b, 26, 18); fs(c, '#ef6a4a', 3);
  c.fillStyle = 'rgba(180,40,30,.35)'; for (let i = 0; i < 5; i++) { circ(c, -30 + i * 7, -36 + b + (i % 2) * 6, 2.2); c.fill(); }
  // claws: one big, one small
  c.save(); c.translate(-48, -48 + b + Math.sin(t * 3) * 2); c.rotate(-0.4); c.beginPath(); c.arc(0, 0, 18, 0.5, TAU - 0.5); c.lineTo(0, 0); c.closePath(); fs(c, '#ef6a4a', 3); c.fillStyle = 'rgba(255,240,220,.4)'; ell(c, -6, -8, 5, 3, -0.4); c.fill(); c.restore();
  c.save(); c.translate(-6, -54 + b); c.rotate(0.6 + Math.sin(t * 4) * 0.2); c.beginPath(); c.arc(0, 0, 9, 0.5, TAU - 0.5); c.lineTo(0, 0); c.closePath(); fs(c, '#ef6a4a', 2.5); c.restore();
  // eyes on stalks, with lashes
  for (const k of [-1, 1]) {
    const ex = -22 + k * 8, ey = -66 + b; c.beginPath(); c.moveTo(-22 + k * 6, -44 + b); c.lineTo(ex, ey + 4); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    circ(c, ex, ey, 6.5); fs(c, '#fff', 2.5);
    if (blink) { c.lineWidth = 2; c.beginPath(); c.moveTo(ex - 5, ey); c.lineTo(ex + 5, ey); c.stroke(); }
    else { c.fillStyle = INK; circ(c, ex - 1, ey, 2.8); c.fill(); c.fillStyle = '#fff'; circ(c, ex - 2, ey - 1.2, 1); c.fill(); }
    c.lineWidth = 1.5; for (let l = -1; l <= 1; l++) { c.beginPath(); c.moveTo(ex + l * 3, ey - 6); c.lineTo(ex + l * 4.5, ey - 10); c.stroke(); }
  }
  // a tiny tiara, lorgnette and pearls
  c.beginPath(); c.moveTo(-34, -74 + b); c.lineTo(-30, -84 + b); c.lineTo(-26, -77 + b); c.lineTo(-22, -88 + b); c.lineTo(-18, -77 + b); c.lineTo(-14, -84 + b); c.lineTo(-10, -74 + b); c.closePath(); fs(c, '#ffd25a', 1.5); c.fillStyle = '#ff8fb8'; circ(c, -22, -82 + b, 2); c.fill();
  c.beginPath(); c.moveTo(-36, -50 + b); c.lineTo(-30, -66 + b); c.lineWidth = 2; c.strokeStyle = '#c9a24a'; c.stroke(); circ(c, -29, -68 + b, 4); c.lineWidth = 1.5; c.stroke();
  for (let i = 0; i < 6; i++) { circ(c, -32 + i * 6, -16 + b + Math.sin(i) * 1.5, 2.6); fs(c, '#fff8ea', 1); }
}
function coveSquawk(c, t, s = 1) {
  // Admiral Squawk: a very large gull in a tiny captain's hat
  const blink = (t % 3.5) < 0.12, puff = Math.sin(t * 1.6) * 1.5;
  c.save(); c.scale(s, s);
  c.fillStyle = 'rgba(20,10,40,.22)'; ell(c, 0, 0, 36, 6); c.fill();
  for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 8, -20); c.lineTo(k * 9, 0); c.lineWidth = 4.5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2.8; c.strokeStyle = '#ffb43a'; c.stroke(); c.beginPath(); c.moveTo(k * 9 - 6, 0); c.lineTo(k * 9 + 6, 0); c.lineWidth = 3; c.strokeStyle = '#e8902a'; c.stroke(); }
  c.beginPath(); c.moveTo(-26, -40); c.lineTo(-46, -30); c.lineTo(-40, -22); c.lineTo(-24, -30); c.closePath(); fs(c, '#3a3a4a', 2);
  ell(c, 0, -42, 30 + puff * 0.3, 26 + puff); fs(c, '#fff', 3);
  c.fillStyle = 'rgba(200,210,230,.5)'; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(-4 + i * 7, -30, 5, 0, Math.PI); c.fill(); }
  // layered wing
  c.save(); c.translate(-8, -46); c.rotate(Math.sin(t * 3) * 0.06);
  for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-18 + i * 4, 0); c.quadraticCurveTo(-40 + i * 3, 8 + i * 4, -28 + i * 5, 24 + i * 2); c.quadraticCurveTo(-12 + i * 4, 14, -18 + i * 4, 0); fs(c, i === 0 ? '#3a3a4a' : ['#cfd8e6', '#bfc9da', '#dfe6f0'][i - 1], 2); }
  c.restore();
  // medal
  c.beginPath(); c.moveTo(6, -54); c.lineTo(2, -42); c.lineTo(10, -42); c.closePath(); fs(c, '#e8524a', 1.5); circ(c, 6, -38, 5); fs(c, '#ffd25a', 1.5); c.fillStyle = '#c98a1a'; star(c, 6, -38, 3, 1.3); c.fill();
  circ(c, 16, -76, 18); fs(c, '#fff', 3);
  c.beginPath(); c.moveTo(30, -76); c.lineTo(52, -70); c.lineTo(30, -66); c.closePath(); fs(c, '#ffb43a', 2.5); circ(c, 46, -70, 2.5); c.fillStyle = '#e8524a'; c.fill();
  if (blink) { c.lineWidth = 2; c.strokeStyle = INK; c.beginPath(); c.moveTo(16, -80); c.lineTo(25, -80); c.stroke(); }
  else { circ(c, 20, -80, 4.5); fs(c, '#fff', 2); c.fillStyle = INK; circ(c, 21, -80, 2.2); c.fill(); c.fillStyle = '#fff'; circ(c, 20, -81, 0.9); c.fill(); }
  c.beginPath(); c.moveTo(14, -88); c.lineTo(26, -84); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  // tiny hat with a gold anchor badge
  c.beginPath(); c.moveTo(0, -92); c.lineTo(32, -92); c.lineTo(26, -104); c.lineTo(6, -104); c.closePath(); fs(c, '#2f5f9a', 2.5); rr(c, -2, -94, 36, 5, 2); fs(c, '#ffd25a', 2);
  c.strokeStyle = '#ffd25a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(16, -102); c.lineTo(16, -96); c.moveTo(13, -97); c.quadraticCurveTo(16, -94, 19, -97); c.stroke();
  c.restore();
}
function coveFlatley(c, t) {
  c.fillStyle = 'rgba(160,215,240,.65)'; ell(c, 0, -2, 48, 8); c.fill();
  c.strokeStyle = `rgba(255,255,255,${0.4 + Math.sin(t * 2) * 0.2})`; c.lineWidth = 1.2; ell(c, 0, -2, 40 + Math.sin(t * 2) * 4, 5); c.stroke();
  c.save(); c.rotate(Math.sin(t * 2) * 0.05);
  c.beginPath(); for (let i = 0; i <= 16; i++) { const a = Math.PI + i * Math.PI / 16; c.lineTo(Math.cos(a) * 34, -8 + Math.sin(a) * 16 + (i % 2) * 2); } for (let i = 0; i <= 16; i++) { const a = i * Math.PI / 16; c.lineTo(Math.cos(a) * 34, -8 + Math.sin(a) * 9); } c.closePath(); fs(c, '#b89c70', 2);
  ell(c, 0, -8, 30, 12); fs(c, '#c9b48a');
  c.fillStyle = 'rgba(120,90,60,.45)'; for (let i = 0; i < 8; i++) { circ(c, -18 + i * 6, -8 + (i % 2) * 4 - (i % 3), 2 + (i % 2)); c.fill(); }
  c.fillStyle = 'rgba(255,170,90,.6)'; for (let i = 0; i < 4; i++) { circ(c, -8 + i * 9, -12 + (i % 2) * 6, 1.8); c.fill(); }
  c.beginPath(); c.moveTo(26, -8); c.lineTo(40, -18 + Math.sin(t * 4) * 2); c.lineTo(40, 2 - Math.sin(t * 4) * 2); c.closePath(); fs(c, '#c9b48a', 2);
  const blink = (t % 3) < 0.12;
  for (const k of [-1, 1]) { const ex = -14 + k * 5, ey = -18 - (k > 0 ? 2 : 0); circ(c, ex, ey, 4.2); fs(c, '#fff', 1.5); if (blink) { c.lineWidth = 1.5; c.strokeStyle = INK; c.beginPath(); c.moveTo(ex - 3, ey); c.lineTo(ex + 3, ey); c.stroke(); } else { c.fillStyle = INK; circ(c, ex - 0.5, ey + 0.5, 1.9); c.fill(); c.fillStyle = '#fff'; circ(c, ex - 1.2, ey - 0.4, 0.7); c.fill(); } }
  c.beginPath(); c.arc(-20, -8, 4, 0.3, Math.PI - 0.3); c.lineWidth = 1.5; c.strokeStyle = INK; c.stroke();
  c.restore();
}
function coveFish(c, x, y, s, col, flop) {
  c.save(); c.translate(x, y); c.rotate(flop ? Math.sin(T * 9 + x) * 0.4 : 0); c.scale(s, s);
  ell(c, 0, 0, 16, 7); fs(c, col, 2); c.beginPath(); c.moveTo(14, 0); c.lineTo(24, -7); c.lineTo(24, 7); c.closePath(); fs(c, col, 2);
  c.fillStyle = INK; circ(c, -9, -1, 1.6); c.fill(); c.restore();
}
function coveStarfish(c, x, y, s, col = '#ff8a5b') { c.save(); c.translate(x, y); c.rotate(hash(x) * 2); star(c, 0, 0, 12 * s, 5 * s); fs(c, col, 2); c.restore(); }
function coveKelp(c, x, gy, len, lying) {
  c.lineWidth = 7; c.strokeStyle = INK; c.beginPath(); c.moveTo(x, gy);
  if (lying) { for (let i = 1; i <= 6; i++) c.lineTo(x + i * len / 6, gy - 4 + Math.sin(i * 1.7 + x) * 4); }
  else { for (let i = 1; i <= 6; i++) c.lineTo(x + Math.sin(T * 1.2 + i + x) * 6, gy - i * len / 6); }
  c.stroke(); c.lineWidth = 4; c.strokeStyle = '#4f9e52'; c.stroke();
}
function coveRockPile(c, x, gy, w, h, col = '#8d8aa8') { rock(c, x, gy, w, h, col); rock(c, x + w * 0.4, gy, w * 0.7, h * 0.7, shade(col, 0.1)); }
function coveNet(c, x1, x2, y, bot = 460, nh = 96) {
  for (const px of [x1 - 8, x2 + 8]) { rr(c, px - 4, y - 14, 8, bot - y + 14, 2); fs(c, '#8a6040', 2); }
  c.strokeStyle = 'rgba(52,44,60,.6)'; c.lineWidth = 1.3;
  for (let x = x1; x <= x2; x += 12) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 6, y + nh * 0.5, x + 2, y + nh); c.stroke(); }
  for (let yy = y; yy <= y + nh; yy += 11) { c.beginPath(); c.moveTo(x1, yy); c.quadraticCurveTo((x1 + x2) / 2, yy + 14 + (yy - y) * 0.08, x2, yy); c.stroke(); }
  for (let x = x1 + 8; x < x2; x += 22) { const yy = y + nh + Math.sin(x) * 3; ell(c, x, yy, 5, 3.5); fs(c, ['#ffd25a', '#e8524a', '#fff8ea'][Math.round(x / 22) % 3], 1.4); }
  c.lineWidth = 5; c.strokeStyle = '#3a2418'; c.beginPath(); c.moveTo(x1 - 10, y); c.lineTo(x2 + 10, y); c.stroke(); c.lineWidth = 3; c.strokeStyle = '#b07a48'; c.stroke();
}
function coveCat(c, x, gy, col = '#e8903a') {
  ell(c, x, gy - 8, 15, 8); fs(c, col, 2);
  circ(c, x - 12, gy - 13, 7); fs(c, col, 2);
  for (const k of [-1, 1]) { c.beginPath(); c.moveTo(x - 12 + k * 6, gy - 16); c.lineTo(x - 12 + k * 4, gy - 24); c.lineTo(x - 12 + k * 1, gy - 18); c.closePath(); fs(c, col, 1.5); }
  c.strokeStyle = INK; c.lineWidth = 1.4; for (const k of [-1, 1]) { c.beginPath(); c.arc(x - 12 + k * 3, gy - 13, 2, 0.2, Math.PI - 0.2); c.stroke(); }
  c.strokeStyle = 'rgba(120,60,20,.5)'; c.lineWidth = 2; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x - 2 + i * 6, gy - 15); c.lineTo(x + i * 6, gy - 9); c.stroke(); }
}
function coveDockA(c) {
  const tide = coveTide();
  // the old harbor wall
  coveStones(c, -10, 330, 150, 140, '#bfb29c', { bw: 40, bh: 22, seed: 4, moss: 0.35, wet: 0.3 });
  rr(c, -14, 322, 158, 14, 3); fs(c, '#d6ccb4', 2);
  c.strokeStyle = INK; c.lineWidth = 2.5; c.strokeRect(-10, 330, 150, 140);
  c.lineWidth = 4; c.strokeStyle = '#4a4458'; circ(c, 104, 380, 9); c.stroke(); rr(c, 98, 366, 12, 8, 2); fs(c, '#4a4458', 1.5);
  for (let i = 0; i < 8; i++) { c.strokeStyle = '#4f8e4a'; c.lineWidth = 3; c.beginPath(); c.moveTo(i * 18, 468); c.quadraticCurveTo(i * 18 + 6, 448, i * 18 + (i % 2 ? 10 : -4), 436 - hash(i) * 14); c.stroke(); }
  covePlant(c, 30, 322, 0.8, '#fff8ea'); covePlant(c, 118, 322, 0.7, '#ffd25a');
  // welcome arch: carved posts with rope wraps and a painted board
  for (const px of [300, 446]) {
    rr(c, px, 230, 14, 230, 3); fs(c, '#8a6040'); covePlanks(c, px + 2, 232, 10, 226, '#8a6040', { pw: 5, vert: true, seed: px, joint: 999 });
    rr(c, px - 4, 448, 22, 12, 3); fs(c, '#6a4428', 2);
    for (let y = 300; y < 340; y += 6) { c.lineWidth = 4; c.strokeStyle = '#3a2418'; c.beginPath(); c.moveTo(px - 2, y); c.lineTo(px + 16, y + 4); c.stroke(); c.lineWidth = 2.5; c.strokeStyle = '#d9b27a'; c.stroke(); }
    coveLantern(c, px + 7 + (px < 400 ? 18 : -18), 290, false);
    c.lineWidth = 2; c.strokeStyle = '#3a3350'; c.beginPath(); c.moveTo(px + 7, 262); c.lineTo(px + 7 + (px < 400 ? 18 : -18), 262); c.lineTo(px + 7 + (px < 400 ? 18 : -18), 266); c.stroke();
  }
  const board = () => { c.beginPath(); c.moveTo(286, 238); c.quadraticCurveTo(380, 192, 474, 238); c.lineTo(474, 266); c.quadraticCurveTo(380, 220, 286, 266); c.closePath(); };
  board(); fs(c, '#fff3d6', 3); c.save(); board(); c.clip(); covePlanks(c, 280, 196, 200, 72, '#f6e6c4', { pw: 12, seed: 9, joint: 400 }); c.restore(); board(); c.lineWidth = 3; c.strokeStyle = '#3a2a30'; c.stroke();
  c.fillStyle = '#2f5f9a'; c.font = '800 16px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText('TIDEWHISTLE COVE', 380, 240);
  for (const [sx, sy, sc] of [[298, 252, '#ff8fb8'], [462, 252, '#ffd25a']]) { c.save(); c.translate(sx, sy); c.beginPath(); c.moveTo(0, 6); c.arc(0, 6, 9, Math.PI * 1.15, Math.PI * 1.85); c.closePath(); fs(c, sc, 1.5); c.restore(); }
  // barrels (the first step up to the office roof)
  coveBarrel(c, 520, 460, '#a86b3c'); coveBarrel(c, 556, 460, '#9a6236'); coveBarrel(c, 520, 416, '#9a6236'); coveBarrel(c, 556, 416, '#a86b3c');
  coveCoil(c, 492, 460, 16); coveBuoy(c, 506, 382, 0.8);
  // harbormaster's office
  coveSiding(c, 600, 262, 230, 198, '#bfe0d8', 14);
  c.fillStyle = 'rgba(40,30,70,.22)'; c.fillRect(600, 268, 230, 12);
  for (const px of [600, 820]) { rr(c, px, 266, 10, 194, 1); fs(c, '#fff8ea', 1.5); }
  rr(c, 600, 262, 230, 198, 4); c.lineWidth = 2.5; c.strokeStyle = '#2a3a4a'; c.stroke();
  coveStones(c, 598, 446, 234, 14, '#b8ac98', { bw: 30, bh: 7, r: 2, seed: 2 });
  rr(c, 592, 254, 246, 14, 3); fs(c, '#2f5f9a');
  c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(596, 256, 238, 3);
  for (let x = 604; x <= 826; x += 22) { rr(c, x - 2, 226, 4, 30, 1); fs(c, '#fff8ea', 1.5); } rr(c, 600, 224, 230, 5, 2); fs(c, '#fff8ea', 1.5);
  rr(c, 812, 150, 5, 106, 1); fs(c, '#8a6040', 1.5); circ(c, 814.5, 148, 4); fs(c, '#e0b04e', 1.5);
  c.strokeStyle = 'rgba(60,50,40,.7)'; c.lineWidth = 1; c.beginPath(); c.moveTo(814, 160); c.lineTo(760, 226); c.moveTo(814, 160); c.lineTo(830, 226); c.stroke();
  for (let i = 0; i < 7; i++) { const u = i / 6, fx = lerp(764, 812, u), fy = lerp(222, 166, u); c.fillStyle = ['#ffd25a', '#2f5f9a', '#e8524a', '#fff8ea', '#4fb06a', '#e8524a', '#ffd25a'][i]; c.beginPath(); c.moveTo(fx - 4, fy); c.lineTo(fx + 4, fy - 4); c.lineTo(fx + 4, fy + 6); c.closePath(); c.fill(); }
  rr(c, 610, 190, 10, 36, 2); fs(c, '#4a4458', 1.5); rr(c, 606, 186, 18, 6, 2); fs(c, '#3a3350', 1.5);
  rr(c, 640, 272, 150, 24, 6); fs(c, '#fff3d6'); c.fillStyle = INK; c.font = '800 13px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('HARBORMASTER', 715, 284);
  coveWin(c, 624, 306, 46, 40, { shutter: '#2f5f9a', box: '#8a5a35' });
  coveDoor(c, 700, 460, 54, 90, '#2f5f9a', { porthole: true });
  coveLantern(c, 727, 350, false);
  // the tide board
  rr(c, 770, 304, 46, 70, 4); fs(c, '#2a2a3a'); rr(c, 766, 300, 54, 78, 5); c.lineWidth = 3; c.strokeStyle = '#8a6040'; c.stroke();
  c.fillStyle = '#fff'; c.font = '700 9px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText('HIGH', 793, 322); c.fillText(tide ? '12:00' : '???', 793, 334); c.fillText('LOW', 793, 352); c.fillText(tide ? '6:00' : 'ALWAYS', 793, 364);
  c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 1; c.beginPath(); c.moveTo(776, 341); c.lineTo(810, 341); c.stroke();
  // ship's bell, bench and a crate of bottles
  rr(c, 770, 392, 22, 4, 1); fs(c, '#3a3350', 1.2); coveBellShape(c, 781, 420, 9, '#e0b04e');
  rr(c, 612, 424, 74, 7, 2); fs(c, '#8a5a35', 1.8); rr(c, 612, 404, 74, 6, 2); fs(c, '#8a5a35', 1.8); for (const lx of [616, 676]) { rr(c, lx, 431, 6, 29, 1); fs(c, '#6a4428', 1.5); }
  coveCrate(c, 660, 460, 30, 22, { noX: true }); for (let i = 0; i < 4; i++) { rr(c, 663 + i * 6.5, 428 - (i % 2) * 3, 5, 14, 2); fs(c, ['#6fb06a', '#62c6c9', '#6fb06a', '#a9dcf2'][i], 1); }
  // life ring post and the drying net
  rr(c, 849, 366, 7, 94, 2); fs(c, '#8a6040', 1.5); drawLifeRing(c, 852, 392, 14);
  coveNet(c, 880, 1000, 300);
  // the tide gauge
  rr(c, 1236, 120, 18, 340, 3); fs(c, '#fff8ea');
  for (let y = 130; y < 460; y += 40) { c.fillStyle = '#e8524a'; c.fillRect(1238, y, 14, 20); }
  c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(1239, 124, 3, 330);
  c.fillStyle = INK; c.font = '700 8px Nunito, sans-serif'; c.textAlign = 'right'; for (let y = 140, n = 9; y < 460; y += 40, n--) c.fillText(String(n), 1232, y + 3);
  c.fillStyle = INK; c.font = '800 12px Nunito, sans-serif'; c.textAlign = 'left'; c.fillText('NORMAL TIDE', 1260, 182); c.fillRect(1230, 186, 110, 3);
  c.fillStyle = 'rgba(80,140,90,.7)'; for (let i = 0; i < 8; i++) { ell(c, 1240 + hash(i) * 12, 190 + hash(i * 3) * 6, 3, 2); c.fill(); }
}
const COVE_BOATS = [[1010, '#62c6c9', -0.16, 'GULLWING', 0.8], [1660, '#ffd25a', 0.18, 'SALTY PEG', 0.75], [1980, '#7a5ac8', -0.1, 'MAUD II', 0.7]];
function coveDockB(c, tide) {
  if (!tide) for (const [x, col, tl, nm, sc] of COVE_BOATS) coveStuckBoat(c, x, 446, col, tl, nm, sc);
  // lamps hung with floats, a stack of lobster pots
  coveStreetLamp(c, 1120, 460, false); coveStreetLamp(c, 1560, 460, false);
  for (const [bx, by, col] of [[1108, 372, '#e8524a'], [1132, 380, '#ffd25a']]) coveBuoy(c, bx, by, 0.8, col);
  coveLobsterPot(c, 1150, 460); coveLobsterPot(c, 1196, 460, 40, 26); coveLobsterPot(c, 1170, 430, 42, 26);
  // bollards with rope loops and the rope railing
  for (const x of [1060, 1460, 1760, 2060]) { rr(c, x - 11, 438, 22, 24, 7); fs(c, '#3a3350'); ell(c, x, 438, 13, 4); fs(c, '#4a4458', 2); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x - 7, 442, 3, 16); c.lineWidth = 4; c.strokeStyle = '#3a2418'; c.beginPath(); c.ellipse(x, 448, 13, 4, 0, 0, Math.PI); c.stroke(); c.lineWidth = 2.5; c.strokeStyle = '#d9b27a'; c.stroke(); }
  coveRope(c, 1460, 444, 1760, 444, 12, '#c9a26a', 3);
  // oars, rods and a tackle box
  for (const [ox, rot] of [[1486, -0.12], [1500, -0.05]]) { c.save(); c.translate(ox, 460); c.rotate(rot); rr(c, -2.5, -120, 5, 120, 2); fs(c, '#c98a5a', 1.5); rr(c, -7, -128, 14, 34, 6); fs(c, '#e8524a', 1.8); c.restore(); }
  coveBarrel(c, 1592, 460, '#8a5a35', 0.8); for (let i = 0; i < 3; i++) { c.lineWidth = 2; c.strokeStyle = '#5a3a22'; c.beginPath(); c.moveTo(1602 + i * 6, 426); c.lineTo(1596 + i * 14, 330 + i * 8); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(1596 + i * 14, 330 + i * 8); c.quadraticCurveTo(1620 + i * 14, 360, 1612 + i * 12, 400); c.stroke(); }
  rr(c, 1772, 440, 34, 20, 3); fs(c, '#4fb06a', 2); rr(c, 1782, 434, 14, 7, 2); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(1775, 444, 28, 3);
  // crates under a tarp, with a sleeping cat on top
  coveCrate(c, 1820, 460, 46, 46, { label: 'FISH' }); coveCrate(c, 1868, 460, 40, 40, { label: 'ICE' }); coveCrate(c, 1840, 414, 36, 36);
  c.beginPath(); c.moveTo(1836, 380); c.quadraticCurveTo(1858, 374, 1878, 382); c.lineTo(1880, 404); c.quadraticCurveTo(1858, 398, 1834, 406); c.closePath(); fs(c, '#62a0a0', 2);
  coveCat(c, 1884, 420);
  // the fish-drying rack
  for (const px of [1952, 2056]) { rr(c, px - 3, 378, 6, 82, 2); fs(c, '#8a6040', 1.5); }
  rr(c, 1946, 380, 116, 6, 2); fs(c, '#a0623d', 1.5);
  // signs, flowers
  coveSign(c, 1420, 460, tide ? 'Flats: flooded!' : 'Mud Flats ↓', '#e8c48a');
  coveSign(c, 2140, 460, 'Market Row', '#e8c48a', 1);
  coveBarrel(c, 2166, 460, '#8a5a35', 0.75); covePlant(c, 2179, 428, 0.9, '#ff8fb8', '#8a5a35');
  // the ladder down through the dock (top half)
  for (const k of [-14, 14]) { c.lineWidth = 6; c.strokeStyle = INK; c.beginPath(); c.moveTo(1350 + k, 400); c.lineTo(1350 + k, 462); c.stroke(); c.lineWidth = 3.5; c.strokeStyle = '#c98a5a'; c.stroke(); circ(c, 1350 + k, 400, 4); fs(c, '#c98a5a', 2); }
  c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(1336, 420); c.lineTo(1364, 420); c.moveTo(1336, 442); c.lineTo(1364, 442); c.stroke();
}
function coveDockDeck(c) {
  const w = 2200;
  // under-deck shadow and pilings with barnacles, weed and cross-bracing
  c.fillStyle = vgrad(c, 476, 520, ['rgba(20,15,30,.45)', 'rgba(20,15,30,0)']); c.fillRect(0, 476, w, 44);
  for (let x = 30; x < w; x += 120) {
    if (x % 240 === 30) { c.lineWidth = 7; c.strokeStyle = '#3a2418'; c.beginPath(); c.moveTo(x + 10, 482); c.lineTo(x + 128, 540); c.moveTo(x + 128, 482); c.lineTo(x + 10, 540); c.stroke(); c.lineWidth = 4; c.strokeStyle = '#6a4428'; c.stroke(); }
    rr(c, x, 470, 20, 80, 4); fs(c, '#6e4024', 2.5); covePlanks(c, x + 2, 472, 16, 70, '#6e4024', { pw: 5, vert: true, seed: x, joint: 999 });
    c.fillStyle = 'rgba(70,120,70,.75)'; c.fillRect(x + 1, 500, 18, 40);
    for (let i = 0; i < 6; i++) { c.fillStyle = '#e9e2cf'; circ(c, x + 4 + hash(x + i) * 12, 504 + hash(x * 3 + i) * 30, 1.8 + hash(i) * 1.4); c.fill(); }
    for (let i = 0; i < 3; i++) { c.strokeStyle = '#4f8e4a'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x + 4 + i * 6, 496); c.quadraticCurveTo(x + i * 6, 512, x + 6 + i * 6, 528 + hash(x + i) * 10); c.stroke(); }
  }
  // gauge pole and ladder below the deck
  rr(c, 1236, 470, 18, 80, 3); fs(c, '#fff8ea'); c.fillStyle = '#e8524a'; c.fillRect(1238, 490, 14, 20); c.fillStyle = 'rgba(70,120,70,.7)'; c.fillRect(1238, 510, 14, 30);
  for (const k of [-14, 14]) { c.lineWidth = 6; c.strokeStyle = INK; c.beginPath(); c.moveTo(1350 + k, 470); c.lineTo(1350 + k, 540); c.stroke(); c.lineWidth = 3.5; c.strokeStyle = '#c98a5a'; c.stroke(); }
  for (let y = 486; y < 540; y += 22) { c.lineWidth = 5; c.strokeStyle = INK; c.beginPath(); c.moveTo(1336, y); c.lineTo(1364, y); c.stroke(); c.lineWidth = 3; c.strokeStyle = '#c98a5a'; c.stroke(); }
  // deck: board ends on top, a heavy fascia beam below
  c.fillStyle = '#d9a06a'; c.fillRect(0, 460, w, 8);
  for (let x = 0; x < w; x += 22) { c.fillStyle = shade('#d9a06a', (hash(x * 0.3) - 0.5) * 0.25); c.fillRect(x + 1, 460, 20, 8); c.fillStyle = 'rgba(60,30,15,.5)'; c.fillRect(x, 460, 1.5, 8); }
  covePlanks(c, 0, 468, w, 14, '#a8683c', { pw: 14, seed: 21, joint: 240 });
  for (let x = 40; x < w; x += 120) { c.fillStyle = '#4a4458'; circ(c, x, 475, 2.4); c.fill(); circ(c, x + 20, 475, 2.4); c.fill(); }
  c.fillStyle = '#1a1018'; rr(c, 1322, 459, 56, 9, 2); c.fill();
  c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(0, 460); c.lineTo(w, 460); c.moveTo(0, 482); c.lineTo(w, 482); c.stroke();
  c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, 468); c.lineTo(w, 468); c.stroke();
  // cleats on the deck edge
  for (const x of [240, 860, 1290, 1900]) { rr(c, x - 12, 454, 24, 6, 3); fs(c, '#4a4458', 1.5); }
}
function coveGulls(c, n, y0, k = 0) { for (let i = 0; i < n; i++) { const gx = ((T * (34 + i * 7) + i * 410 + k) % 1300) - 170, gy = y0 + i * 36 + Math.sin(T * 1.3 + i) * 10; c.save(); c.translate(gx, gy); c.scale(0.5 - i * 0.06, 0.5 - i * 0.06); drawGull(c, T + i); c.restore(); } }

// ---------- the sky over the cove (screen space) ----------
function coveCloudSpr(k) {
  return coveSprite('cloud' + k, 280, 130, (c) => {
    const n = 5 + (k % 3), lobes = [];
    for (let i = 0; i < n; i++) { const u = i / (n - 1), r = 20 + Math.sin(u * Math.PI) * (22 + hash(k * 9 + i) * 14); lobes.push([40 + u * 200 + (hash(k + i * 3) - 0.5) * 16, 92 - r * 0.6 - hash(k * 5 + i) * 10, r]); }
    c.save(); c.beginPath(); c.rect(0, 0, 280, 104); c.clip();
    c.fillStyle = '#c3cce6'; for (const [x, y, r] of lobes) { circ(c, x, y + 7, r); c.fill(); }
    rr(c, 30, 74, 220, 30, 15); c.fill();
    c.fillStyle = '#ffffff'; for (const [x, y, r] of lobes) { circ(c, x, y, r * 0.95); c.fill(); }
    c.globalCompositeOperation = 'source-atop';
    const g = c.createLinearGradient(0, 50, 0, 104); g.addColorStop(0, 'rgba(180,190,225,0)'); g.addColorStop(1, 'rgba(160,170,215,.75)'); c.fillStyle = g; c.fillRect(0, 40, 280, 70);
    for (const [x, y, r] of lobes) { const g2 = c.createRadialGradient(x - r * 0.3, y - r * 0.4, 0, x - r * 0.3, y - r * 0.4, r * 0.8); g2.addColorStop(0, 'rgba(255,244,215,.55)'); g2.addColorStop(1, 'rgba(255,244,215,0)'); c.fillStyle = g2; circ(c, x - r * 0.3, y - r * 0.4, r * 0.8); c.fill(); }
    c.restore();
  });
}
function coveFarLand(c, hz, lit) {
  // pale headlands far away (tile 2400 wide, baseline at local y=200)
  coveStrip(c, 'farland' + (lit ? 1 : 0), 0.05, hz - 200, 2400, 206, (cc) => {
    const P = (x) => { const u = x / 2400 * TAU, env = Math.max(0, Math.sin(u * 2 + 0.5)); return Math.pow(env, 0.6) * (60 + 26 * Math.sin(u * 3) + 16 * Math.sin(u * 7 + 1) + 7 * Math.sin(u * 17 + 2)); };
    cc.fillStyle = '#b9cfdd'; cc.beginPath(); cc.moveTo(0, 206); for (let x = 0; x <= 2400; x += 12) cc.lineTo(x, 200 - P(x)); cc.lineTo(2400, 206); cc.closePath(); cc.fill();
    cc.fillStyle = 'rgba(255,255,255,.28)'; cc.beginPath(); cc.moveTo(0, 206); for (let x = 0; x <= 2400; x += 12) cc.lineTo(x, 200 - P(x) + (P(x + 24) > P(x) ? 12 : 2)); cc.lineTo(2400, 206); cc.closePath(); cc.fill();
    cc.fillStyle = 'rgba(140,170,190,.35)'; for (let x = 0; x < 2400; x += 7) { const h = P(x); if (h > 18) { cc.fillRect(x, 200 - h + 6 + hash(x) * h * 0.6, 3, 2); } }
    cc.fillStyle = '#c9dbe6'; cc.fillRect(0, 196, 2400, 10);
    cc.save(); cc.translate(560, 200 - P(560) + 4); cc.scale(0.2, 0.2); coveLighthouse(cc, 0, 0, 0, lit); cc.restore();
  });
  // nearer green-blue hills with cottages (tile 2000)
  coveStrip(c, 'nearland', 0.1, hz - 120, 2000, 124, (cc) => {
    const P = (x) => { const u = x / 2000 * TAU, env = Math.max(0, Math.sin(u * 3 + 2.2)); return Math.pow(env, 0.5) * (34 + 12 * Math.sin(u * 5) + 6 * Math.sin(u * 13 + 1)); };
    cc.fillStyle = '#9dbcb8'; cc.beginPath(); cc.moveTo(0, 124); for (let x = 0; x <= 2000; x += 10) cc.lineTo(x, 120 - P(x)); cc.lineTo(2000, 124); cc.closePath(); cc.fill();
    cc.fillStyle = 'rgba(80,120,110,.25)'; for (let x = 0; x < 2000; x += 9) { const h = P(x); if (h > 12 && hash(x * 0.7) > 0.55) { circ(cc, x, 120 - h + 5, 4 + hash(x) * 3); cc.fill(); } }
    for (let x = 30; x < 2000; x += 46) { const h = P(x); if (h > 22 && hash(x * 1.3) > 0.45) { const y = 120 - h + 8; cc.fillStyle = ['#f3ece0', '#f7dcd6', '#e8eef0'][Math.floor(hash(x) * 3)]; cc.fillRect(x - 5, y - 6, 10, 7); cc.fillStyle = ['#c8665e', '#5f86c4', '#7a6aa8'][Math.floor(hash(x * 2) * 3)]; cc.beginPath(); cc.moveTo(x - 7, y - 6); cc.lineTo(x, y - 11); cc.lineTo(x + 7, y - 6); cc.fill(); } }
    cc.fillStyle = '#b0cac4'; cc.fillRect(0, 118, 2000, 6);
  });
}
function coveFarSea(c, hz, sx) {
  c.fillStyle = vgrad(c, hz, H, ['#8fd2ec', '#4aa6d2', '#2c84b8', '#226ea4']); c.fillRect(0, hz, W, H - hz + 2);
  c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(0, hz - 1, W, 2.5);
  // sun glitter path
  for (let i = 0; i < 46; i++) { const k = (T * 0.9 + hash(i * 3.3)) % 1, yy = hz + 4 + Math.pow(hash(i * 1.7), 1.6) * (H - hz), spread = 16 + (yy - hz) * 0.5, xx = sx + (hash(i * 5.1) - 0.5) * spread * 2; if (k < 0.5) { c.fillStyle = `rgba(255,250,225,${(0.5 - k) * 1.6})`; c.fillRect(xx - 6 - (yy - hz) * 0.04, yy, 12 + (yy - hz) * 0.08, 1.6 + (yy - hz) * 0.01); } }
  // perspective swell lines
  c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = 1.2; c.beginPath();
  for (let r = 0; r < 12; r++) { const yy = hz + 5 + r * r * 1.5; if (yy > H) break; const sp = 70 + r * 26, off = (T * (6 + r * 2) + r * 53) % sp; for (let x = -sp + off; x < W; x += sp) { const w = 12 + r * 4; c.moveTo(x, yy); c.quadraticCurveTo(x + w / 2, yy - 1 - r * 0.2, x + w, yy); } }
  c.stroke();
  // little sails on the horizon
  for (let i = 0; i < 3; i++) { const x = ((T * (3 + i) + i * 420 - cam.x * 0.06) % 1300 + 1300) % 1300 - 170, y = hz + 4 + i * 5; c.fillStyle = 'rgba(70,80,110,.7)'; c.beginPath(); c.moveTo(x - 9, y); c.lineTo(x + 9, y); c.lineTo(x + 6, y + 3); c.lineTo(x - 6, y + 3); c.fill(); c.fillStyle = 'rgba(255,252,240,.95)'; c.beginPath(); c.moveTo(x, y - 1); c.lineTo(x, y - 16 - i * 2); c.lineTo(x + 9, y - 1); c.fill(); c.fillStyle = ['#e8524a', '#62c6c9', '#ffd25a'][i]; c.beginPath(); c.moveTo(x - 1, y - 1); c.lineTo(x - 1, y - 12); c.lineTo(x - 7, y - 1); c.fill(); }
}
function coveFarFlats(c, hz, boats) {
  c.fillStyle = '#86c0dc'; c.fillRect(0, hz - 3, W, 8);
  coveStrip(c, 'farflats' + (boats ? 1 : 0), 0.2, hz + 2, 1800, 260, (cc) => {
    cc.fillStyle = vgrad(cc, 2, 260, ['#cdb487', '#ae8d62', '#86653f']); cc.fillRect(0, 0, 1800, 260);
    // wet sheen bands and winding channels
    for (let i = 0; i < 7; i++) { const y = 10 + i * i * 4; cc.fillStyle = `rgba(200,228,245,${0.32 - i * 0.03})`; cc.beginPath(); cc.moveTo(0, y); for (let x = 0; x <= 1800; x += 30) cc.lineTo(x, y + Math.sin(x / 1800 * TAU * (2 + i % 3) + i) * (3 + i)); cc.lineTo(1800, y + 3 + i); for (let x = 1800; x >= 0; x -= 30) cc.lineTo(x, y + 3 + i + Math.sin(x / 1800 * TAU * (2 + i % 3) + i + 0.6) * (3 + i)); cc.closePath(); cc.fill(); }
    cc.strokeStyle = '#9ccbe4'; cc.lineWidth = 5; cc.beginPath(); for (let x = 0; x <= 1800; x += 20) { const y = 40 + Math.sin(x / 1800 * TAU * 3) * 18 + Math.sin(x / 1800 * TAU * 7) * 6; x ? cc.lineTo(x, y) : cc.moveTo(x, y); } cc.stroke(); cc.strokeStyle = 'rgba(255,255,255,.5)'; cc.lineWidth = 1.5; cc.stroke();
    for (let i = 0; i < 16; i++) { const x = hash(i * 3.7) * 1800, y = 16 + hash(i * 1.3) * 200, w = 18 + hash(i * 5) * 40 + y * 0.12; cc.fillStyle = 'rgba(90,70,45,.3)'; cc.beginPath(); cc.ellipse(x, y + 2, w + 2, 4 + y * 0.02, 0, 0, TAU); cc.fill(); cc.fillStyle = 'rgba(180,222,244,.75)'; cc.beginPath(); cc.ellipse(x, y, w, 3 + y * 0.02, 0, 0, TAU); cc.fill(); cc.fillStyle = 'rgba(255,255,255,.5)'; cc.fillRect(x - w * 0.5, y - 1, w * 0.4, 1.5); }
    for (let i = 0; i < 9; i++) { const x = 60 + i * 200 + hash(i) * 80, y = 12 + hash(i * 7) * 20; cc.fillStyle = '#6a4a32'; cc.fillRect(x, y - 16 - hash(i) * 8, 4, 18 + hash(i) * 8); cc.fillStyle = 'rgba(70,120,70,.6)'; cc.fillRect(x, y - 3, 4, 3); }
    if (boats) for (let i = 0; i < 4; i++) { const x = 140 + i * 430, y = 30 + (i % 2) * 14; cc.save(); cc.translate(x, y); cc.scale(0.2, 0.2); coveStuckBoat(cc, 0, 0, ['#e8524a', '#62c6c9', '#ffd25a', '#7a5ac8'][i], (i % 2 ? 0.2 : -0.25)); cc.restore(); }
    for (let i = 0; i < 30; i++) { const x = hash(i * 9.1) * 1800, y = 60 + hash(i * 2.3) * 190; cc.fillStyle = 'rgba(70,110,60,.45)'; cc.beginPath(); cc.ellipse(x, y, 8 + hash(i) * 16, 2.5, 0, 0, TAU); cc.fill(); }
  });
  for (let i = 0; i < 12; i++) { const k = (T * 0.6 + hash(i * 3.9)) % 1; if (k < 0.25) { const x = ((hash(i * 7.7) * 1800 - cam.x * 0.2) % 1800 + 1800) % 1800 - 100, y = hz + 14 + hash(i * 1.3) * 200; c.fillStyle = `rgba(255,255,245,${(0.25 - k) * 3.5})`; star(c, x, y, 3 + (0.25 - k) * 10, 0.8); c.fill(); } }
}
function coveSky(c, sc, o = {}) {
  const tall = (sc.h || H) - H, lift = (cam.y - tall) * 0.25;
  const hz = (o.hz || 318) - lift;
  c.fillStyle = vgrad(c, Math.min(0, -lift * 0.4), hz + 10, o.stops || ['#3d95d6', '#6cb9ea', '#acdcf4', '#f6e6cc']); c.fillRect(0, 0, W, H);
  const sx = 790 - cam.x * 0.02, sy = 92 - lift * 0.2;
  c.drawImage(coveSprite('sunhalo', 320, 320, (cc) => { const rg = cc.createRadialGradient(160, 160, 0, 160, 160, 160); rg.addColorStop(0, 'rgba(255,248,215,.85)'); rg.addColorStop(0.18, 'rgba(255,238,190,.35)'); rg.addColorStop(1, 'rgba(255,238,190,0)'); cc.fillStyle = rg; cc.fillRect(0, 0, 320, 320); }, 1), sx - 320, sy - 320, 640, 640);
  c.save(); c.translate(sx, sy); c.rotate(T * 0.015); c.drawImage(coveSprite('sunrays', 300, 300, (cc) => { cc.translate(150, 150); cc.fillStyle = 'rgba(255,250,225,.09)'; for (let i = 0; i < 14; i++) { cc.rotate(TAU / 14); cc.beginPath(); cc.moveTo(0, 0); cc.lineTo(-5 - (i % 3) * 2.5, -150); cc.lineTo(5 + (i % 3) * 2.5, -150); cc.fill(); } }, 1), -300, -300, 600, 600); c.restore();
  c.fillStyle = '#fffbe8'; circ(c, sx, sy, 36); c.fill(); c.fillStyle = 'rgba(255,255,255,.9)'; circ(c, sx - 7, sy - 7, 22); c.fill();
  // wispy high cloud
  c.fillStyle = 'rgba(255,255,255,.3)'; for (let i = 0; i < 5; i++) { const x = ((i * 330 - cam.x * 0.015 + T * 2) % 1650 + 1650) % 1650 - 300; ell(c, x, 34 + i * 13 - lift * 0.2, 90 + i * 14, 3.5, -0.03); c.fill(); ell(c, x + 60, 40 + i * 13 - lift * 0.2, 60, 2.5, -0.03); c.fill(); }
  // shaded cumulus
  for (let i = 0; i < 7; i++) { const s = [0.5, 0.85, 0.42, 1.05, 0.62, 0.75, 0.48][i], k = 0.025 + (i % 3) * 0.025; const x = ((i * 270 - cam.x * k + T * (3 + (i % 3) * 2)) % 1900 + 1900) % 1900 - 320, y = 26 + (i % 3) * 44 + (1 - s) * 40 - lift * 0.3; c.drawImage(coveCloudSpr(i % 4), x, y, 280 * s, 130 * s); }
  coveFlock(c, 5, 120 - lift * 0.3, 2, 0.9);
  coveFarLand(c, hz, F('cove_lens'));
  if (coveTide() || o.sea) coveFarSea(c, hz, sx); else coveFarFlats(c, hz, !o.noBoats);
  coveGulls(c, 2, 110 - lift * 0.3);
}
function coveInteriorBg(c, col = '#3a2a2a') { c.fillStyle = col; c.fillRect(0, 0, W, H); }
function coveWallpaper(c, x1, x2, y1, y2, a, b, step = 56) {
  c.fillStyle = a; c.fillRect(x1, y1, x2 - x1, y2 - y1);
  c.fillStyle = b; for (let x = x1; x < x2; x += step) c.fillRect(x, y1, step / 2, y2 - y1);
  c.fillStyle = 'rgba(255,255,255,.22)'; c.strokeStyle = 'rgba(140,90,60,.12)'; c.lineWidth = 1.2;
  for (let x = x1 + step * 0.25, i = 0; x < x2; x += step / 2, i++) for (let y = y1 + 20 + (i % 2) * 28; y < y2; y += 56) {
    c.beginPath(); c.moveTo(x, y - 9); c.quadraticCurveTo(x + 7, y, x, y + 9); c.quadraticCurveTo(x - 7, y, x, y - 9); c.fill(); c.stroke();
    c.fillStyle = 'rgba(140,90,60,.12)'; circ(c, x, y, 1.6); c.fill(); c.fillStyle = 'rgba(255,255,255,.22)';
  }
  const g = c.createLinearGradient(0, y1, 0, y2); g.addColorStop(0, 'rgba(40,20,30,.18)'); g.addColorStop(0.3, 'rgba(40,20,30,0)'); g.addColorStop(1, 'rgba(40,20,30,.12)'); c.fillStyle = g; c.fillRect(x1, y1, x2 - x1, y2 - y1);
}
function coveWainscot(c, x1, x2, y, gy, col, rail = '#fff3d6') {
  covePlanks(c, x1, y, x2 - x1, gy - y, col, { pw: 22, vert: true, seed: y, joint: 999 });
  for (let x = x1 + 10; x < x2 - 40; x += 90) { rr(c, x, y + 14, 74, gy - y - 28, 4); c.lineWidth = 2; c.strokeStyle = 'rgba(40,20,20,.35)'; c.stroke(); c.strokeStyle = 'rgba(255,240,220,.25)'; c.lineWidth = 1.5; rr(c, x + 3, y + 17, 68, gy - y - 34, 3); c.stroke(); }
  rr(c, x1, y - 8, x2 - x1, 10, 2); fs(c, rail, 2);
  c.fillStyle = shade(col, -0.35); c.fillRect(x1, gy - 10, x2 - x1, 10);
}
function coveBeams(c, x1, x2, y, col = '#6a4a35') {
  covePlanks(c, x1, y, x2 - x1, 22, col, { pw: 22, seed: 5 }); c.strokeStyle = INK; c.lineWidth = 2.5; c.strokeRect(x1, y, x2 - x1, 22);
  c.fillStyle = 'rgba(30,15,20,.3)'; c.fillRect(x1, y + 22, x2 - x1, 8);
  for (let x = x1 + 60; x < x2; x += 240) { c.beginPath(); c.moveTo(x, y + 22); c.lineTo(x + 40, y + 22); c.lineTo(x, y + 62); c.closePath(); fs(c, col, 2); }
}
function coveWindowView(c, x, y, w, h) {
  rr(c, x - 7, y - 7, w + 14, h + 14, 8); fs(c, '#8a5a3a', 2.5);
  rr(c, x, y, w, h, 6); c.save(); c.clip();
  c.fillStyle = vgrad(c, y, y + h, ['#78c2ee', '#bfe6f8', '#ffe6c2']); c.fillRect(x, y, w, h);
  c.fillStyle = 'rgba(255,246,210,.8)'; circ(c, x + w * 0.78, y + h * 0.2, 9); c.fill();
  c.fillStyle = '#b4cad9'; c.beginPath(); c.moveTo(x, y + h * 0.6); c.quadraticCurveTo(x + w * 0.3, y + h * 0.42, x + w * 0.55, y + h * 0.56); c.lineTo(x + w * 0.55, y + h * 0.6); c.fill();
  if (coveTide()) { c.fillStyle = vgrad(c, y + h * 0.6, y + h, ['#5cc0e6', '#2a86b8']); c.fillRect(x, y + h * 0.6, w, h); c.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 4; i++) c.fillRect(x + ((T * 10 + i * 37) % w), y + h * 0.66 + i * 7, 10, 1.5); }
  else { c.fillStyle = vgrad(c, y + h * 0.6, y + h, ['#c2a77a', '#8a6a44']); c.fillRect(x, y + h * 0.62, w, h); c.fillStyle = '#7fb6d6'; c.fillRect(x, y + h * 0.6, w, 3); c.fillStyle = 'rgba(180,220,240,.6)'; ell(c, x + w * 0.3, y + h * 0.75, w * 0.18, 2.5); c.fill(); }
  cloud(c, x + 10 + ((T * 6) % w), y + 20, 0.3);
  const gx = x + ((T * 22) % (w + 40)) - 20; c.strokeStyle = 'rgba(60,70,100,.7)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(gx - 5, y + 30 + Math.sin(T * 7)); c.quadraticCurveTo(gx - 2, y + 28, gx, y + 30); c.quadraticCurveTo(gx + 2, y + 28, gx + 5, y + 30 + Math.sin(T * 7)); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.moveTo(x + w * 0.1, y + h); c.lineTo(x + w * 0.5, y); c.lineTo(x + w * 0.62, y); c.lineTo(x + w * 0.22, y + h); c.fill();
  c.restore(); rr(c, x, y, w, h, 6); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  c.fillStyle = '#fff3d6'; c.fillRect(x + w / 2 - 2, y, 4, h); c.fillRect(x, y + h / 2 - 2, w, 4);
  rr(c, x - 10, y + h + 2, w + 20, 9, 3); fs(c, '#fff3d6', 2);
}
function coveHillside(c, w, y, seed = 0) {
  // a grassy bank with a stone retaining wall, so the houses up the hill have something to stand on
  c.fillStyle = '#7fb85e'; c.beginPath(); c.moveTo(-20, y + 10); for (let x = -20; x <= w + 20; x += 80) c.quadraticCurveTo(x + 40, y - 8 + hash(x + seed) * 10, x + 80, y + 4); c.lineTo(w + 20, y + 40); c.lineTo(-20, y + 40); c.closePath(); c.fill();
  for (let x = 0; x < w; x += 22) { coveTuft(c, x + hash(x + seed) * 16, y + 14 + hash(x * 3) * 10, 10 + hash(x * 2) * 8, ['#5f9a4c', '#6faa58', '#88c066'][Math.floor(hash(x * 5 + seed) * 3)]); }
  coveStones(c, -20, y + 30, w + 40, 440 - y, '#cbbfa6', { bw: 52, bh: 22, seed: seed + 11, moss: 0.25 });
  c.fillStyle = 'rgba(40,25,60,.22)'; c.fillRect(-20, y + 30, w + 40, 8);
  c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-20, y + 30); c.lineTo(w + 20, y + 30); c.stroke();
  // ivy trails and little drain spouts
  for (let x = 40; x < w; x += 170) {
    const h = hash(x + seed), ix = x + h * 80;
    c.strokeStyle = '#3f7f4a'; c.lineWidth = 2; c.beginPath(); c.moveTo(ix, y + 30); c.bezierCurveTo(ix + 10, y + 60, ix - 8, y + 90, ix + 4, y + 110 + h * 40); c.stroke();
    for (let k = 0; k < 9; k++) { c.fillStyle = k % 2 ? '#4f9e52' : '#6fbc62'; ell(c, ix + Math.sin(k * 1.3) * 7, y + 38 + k * (9 + h * 4), 5, 3.5, k); c.fill(); }
    if (h > 0.5) { rr(c, x + 100, y + 70, 12, 8, 2); fs(c, '#8a8a9a', 1.5); c.fillStyle = 'rgba(60,90,60,.35)'; c.fillRect(x + 102, y + 78, 8, 30); }
  }
}
function coveCoinRow(prefix, x0, y, n, dx = 40) { const out = []; for (let i = 0; i < n; i++) out.push({ key: `${prefix}${i}`, coin: 2, x: x0 + i * dx, y }); return out; }

// ============================================================
// HARBOR DOCK — landing spot
// ============================================================
SCENES.cove_dock = {
  id: 'cove_dock', island: 'cove', name: 'Harbor Dock', w: 2200, h: 540, ground: 'dock',
  grounds: [[0, 2200, 460]],
  exits: { right: { to: 'cove_market', spawn: { x: 60, y: 460 } } },
  bg: (c, sc) => coveSky(c, sc),
  plats: [{ x: 520, y: 372, w: 72, s: 'wood', draw() { } }, { x: 600, y: 262, w: 230, s: 'wood', draw() { } }],
  back(c) {
    const tide = coveTide();
    if (tide) coveWater(c, cam.x - 20, cam.x + W + 20, 474, 560);
    coveTiles(c, 'dockA' + (tide ? 1 : 0), 0, 100, this.w, 380, coveDockA, 1100, 380);
    // boats in the harbor basin (they only move once the tide is back)
    if (tide) for (const [x, col, tl, nm, sc] of COVE_BOATS) if (coveVis(x - 100, x + 100)) coveStuckBoat(c, x, 446, col, tl, nm, sc);
    coveTiles(c, 'dockB' + (tide ? 1 : 0), 0, 280, this.w, 200, (cc) => coveDockB(cc, tide), 1100, 200);
    // life: flag, chimney smoke, bunting, gulls, the cat's tail
    coveFlag(c, 817, 152, 40, 24, '#e8524a', '#fff8ea', 0.3);
    coveSmoke(c, 618, 196, 1, 0.8);
    coveBunting(c, 304, 456, 268, 12, 1);
    covePerchGull(c, 380, 216, 0.55, 1); covePerchGull(c, 1245, 120, 0.5, 2); covePerchGull(c, 1560, 305, 0.5, 3); covePerchGull(c, 2060, 438, 0.55, 4);
    { const k = Math.sin(T * 1.7) * 0.5 + Math.sin(T * 4.3) * 0.2; c.lineWidth = 4; c.strokeStyle = '#e8903a'; c.beginPath(); c.moveTo(1884, 412); c.quadraticCurveTo(1898, 412 + k * 8, 1896 + k * 6, 400); c.stroke(); }
    for (let i = 0; i < 5; i++) { const sw = Math.sin(T * 1.6 + i) * 0.08; c.save(); c.translate(1966 + i * 18, 384); c.rotate(sw); coveFish(c, 0, 22, 0.55, ['#9fb8d0', '#ff8a5b', '#c9d6ea'][i % 3], false); c.restore(); }
  },
  mid(c) {
    const tide = coveTide();
    coveTiles(c, 'dockdeck' + (tide ? 1 : 0), 0, 448, this.w, 92, (cc) => { if (!tide) { cc.fillStyle = '#4a3a2a'; cc.fillRect(0, 470, 2200, 40); coveMudArt(cc, 0, 2200, 500, 560, 3); } coveDockDeck(cc); }, 1100, 92);
    if (!tide) coveMudLive(c, 0, this.w, 500, 560);
    if (!coveTide()) { c.fillStyle = INK; c.font = '800 12px Nunito, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillText('TODAY ↓↓↓', 1260, 506); }
    // drips off the deck edge
    for (let x = 90; x < this.w; x += 240) { if (!coveVis(x, x)) continue; const k = (T * 0.8 + hash(x)) % 1; c.fillStyle = `rgba(190,230,250,${0.8 - k * 0.6})`; ell(c, x + hash(x + 3) * 60, 482 + k * 60, 1.6, 2.6); c.fill(); }
  },
  front(c) { if (!coveTide()) { c.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 3; i++) { const x = 1000 + i * 340 + Math.sin(T + i) * 8; circ(c, x, 520 - ((T * 20 + i * 30) % 40), 2); c.fill(); } } },
  fore(c) {
    // big mooring posts and a sagging rope sliding past in the foreground
    const k = 1.35, span = 760;
    for (let i = -1; i < 5; i++) {
      const wx = i * span + 380, sx = wx - cam.x * k;
      if (sx < -200 || sx > W + 200) continue;
      const nx = sx + span;
      coveRope(c, sx + 18, 498, nx + 18, 498, 22, '#c9a26a', 5);
      rr(c, sx, 484, 36, 80, 8); fs(c, '#6a4428', 3); c.save(); rr(c, sx, 484, 36, 80, 8); c.clip(); covePlanks(c, sx, 484, 36, 80, '#6a4428', { pw: 9, vert: true, seed: i, joint: 999 }); c.restore(); rr(c, sx, 484, 36, 80, 8); c.lineWidth = 3; c.strokeStyle = '#2a1a14'; c.stroke();
      ell(c, sx + 18, 486, 18, 6); fs(c, '#8a5a35', 2.5);
      for (const yy of [500, 512]) { c.lineWidth = 5; c.strokeStyle = '#2a1a14'; c.beginPath(); c.moveTo(sx - 1, yy); c.lineTo(sx + 37, yy + 2); c.stroke(); c.lineWidth = 3; c.strokeStyle = '#d9b27a'; c.stroke(); }
      c.fillStyle = '#e9e2cf'; for (let b = 0; b < 5; b++) { circ(c, sx + 6 + hash(b + i) * 24, 526 + hash(b * 3 + i) * 12, 2.5); c.fill(); }
    }
  },
  actors: [
    { name: 'The Kitefish', x: 160, y: 420, w: 210, h: 200, hint: 'Fly the Kitefish', draw: (c, t) => drawKitefish(c, t, 0.95), talk() { openMap(true); } },
    { name: 'Harbormaster Quayle', x: 930, y: 460, look: COVE_LOOK.quayle, voice: 0.7, talk() { coveQuayleTalk(); } },
    { name: 'Ladder to the Mud Flats', x: 1350, y: 520, w: 80, h: 120, hint: 'Climb down to the Mud Flats', door: 'cove_flats', spawn: { x: 190, y: 460 }, lock: () => coveTide() && !coveDone() ? 'The harbor is full of water again. The mud flats are back under the waves.' : null },
    { name: 'Tide Board', x: 793, y: 372, w: 60, h: 80, read: () => ({ title: 'Harbormaster’s Tide Board', style: 'sign', text: coveTide() ? '*HIGH TIDE:* 12 o’clock. *LOW TIDE:* 6 o’clock. As it should be!' : '*HIGH TIDE:* ???\n*LOW TIDE:* ALWAYS, apparently.\n*NOTICE:* Do NOT try to sail out. You will sail into mud. — Quayle' }) },
    // once Muckle is back on the dock (x 1700) Rudy keeps to the left of him: he used to walk straight through him
    { name: 'Dockhand Rudy', x: 1600, y: 460, look: COVE_LOOK.rudy, voice: 0.8, get wander() { return coveTide() && (!coveV3() || F('cove_boss_won')) ? [1450, 1630, 40] : [1450, 1950, 40]; }, talk() { say([['Dockhand Rudy', coveTide() ? rnd(['Water! Wet, beautiful water! I could kiss it. I won’t. But I could.', 'Back to fishing. Haven’t caught a thing yet. But I’m caught up on my knots.']) : rnd(['Can’t fish without water. Been practicing knots instead. Look: a knot.', 'Fun fact: mud is just water that gave up.', 'That Muckle fella sold me boots. Then a second pair. For my “backup feet,” he said.', 'Crabs down on the flats are cranky. Nobody likes waking up somewhere dry.'])]]); } },
    { name: 'Mortimer Muckle', x: 1700, y: 460, look: { ...COVE_LOOK.muckle, hat: 'none' }, voice: 0.9, mood: 'sad', cond: () => coveTide() && (!coveV3() || F('cove_boss_won')), talk() { if (coveV3()) { say([['Mortimer Muckle', rnd(['Boots for the boat crews! Free! I’m practically a saint now. A damp saint.', 'I still dream about that crab. In the dream it wants boots too.', 'Thank you for coming back for me, you know. Nobody ever came back for me before. Mostly they ran away.'])]]); return; } say([['Mortimer Muckle', rnd(['I’ve been sentenced to polish every boot in Tidewhistle. For FREE. The horror.', 'Psst. Want to buy an umbrella? It’s slightly damp. So am I.', 'The Harbormaster fished me out with a net. A FISHING net. My dignity is in the laundry.'])]]); } },
  ],
  pickups: [...coveCoinRow('cove_dr', 640, 230, 4, 50), { key: 'cove_db', coin: 2, x: 1840, y: 340 }],
  zones: [{ x1: 520, x2: 760, once: 'quayle', enter: () => { if (!F('cove_met_quayle')) interact(SCENES.cove_dock.actors[1]); } }],
};
function coveQuayleTalk(afterHook) {
  const Q = 'Harbormaster Quayle';
  if (coveV3() && coveDone()) {
    say([[Q, rnd(['Listen to that. Water slapping the hulls. Best sound in the world, Warden.', 'Free boots, a full harbor and a Tide Warden. Tidewhistle’s never had it so good.'])], { choices: [
      ['Can I walk the seabed again?', [[Q, 'At six bells, yes. Tide goes out like clockwork again. Mind the crabs.'], () => goScene('cove_flats', {x:190, y:460})]],
      ...(F('cove_tidetable') ? [] : [['Got any tide riddles for a Tide Warden?', [() => coveTideTable()]]]),
      ['Bye, Quayle!', [[Q, 'Fair winds, Warden!']]]] }]);
    return;
  }
  if (!coveV3()) {
    say([[Q, 'Ahoy, sky-sailor! There’s a whole new story brewing in Tidewhistle. A clock-faced stranger, they say. Want to start the cove over and see it?'], { choices: [
      ['Yes! Start the new story', [() => { coveResetForV3(); goScene('cove_dock', { x: 380, y: 460 }); }]], ['Not right now', []]] }]);
    return;
  }
  if (!F('cove_met_quayle')) {
    say([
      ...(afterHook ? [] : [[Q, 'Ahoy! Careful where you park that flying fish, sky-sailor. Everything round here is high and dry. Mostly dry.']]),
      [Q, 'Name’s Quayle. Harbormaster. Thirty years I’ve watched that clocktower ring the tide in and out, regular as porridge.'],
      [Q, 'Three days ago, noon on the dot: CLUNK. The clock stopped. The sea packed its bags and left. Every boat in my harbor is sitting in the mud like a duck in pudding.', { mood: 'sad' }],
      { choices: [
        ['Can’t somebody just fix the clock?', [[Q, 'Keeper Winifred says it isn’t broken. It’s been ROBBED. Gears gone. Who robs a clock?!', { mood: 'angry' }]]],
        ['The sea just… left?', [[Q, 'Rolled right out past the point. You can walk on the seabed now. Folks call it a miracle. I call it a smelly nuisance.']]],
        ['Duck in pudding?', [[Q, 'It’s a harbor expression. I just made it up. It’s catching on.', { mood: 'smug' }]]],
      ] },
      [Q, 'If you want to help, go see Keeper Winifred inside the clocktower. Through Market Row to the right, then Clocktower Square.'],
      [Q, 'Here, your parking fee, refunded. Can’t charge for parking when there’s no water to park in.'],
      () => { setF('cove_met_quayle'); addCoins(10, P.x, P.y - 120); sfx('coin'); toast('Harbormaster Quayle gave you 10 coins'); },
      ...(afterHook ? [() => setTimeout(() => chapterCard('Chapter 1', 'Stopped at Noon'), 300)] : []),
    ]);
    return;
  }
  if (coveCrabLoose()) { coveToFlood(); return; }
  if (coveTide()) { say([[Q, 'Listen to that. Water slapping the hulls. Best sound in the world.', { mood: 'happy' }], [Q, S.stamps.includes('cove') ? 'Come back anytime, sky-sailor. Parking’s free for you. Forever.' : 'Go and tell the Mayor! She’ll want to throw a festival. She always wants to throw a festival.']]); return; }
  if (F('cove_caught')) { say([[Q, 'You caught that boot-hawking bandit? Ha! I’ll dig him out with my best shovel. Eventually. After lunch.', { mood: 'happy' }]]); return; }
  if (F('cove_hook') && !F('cove_caught') && Math.random() < 0.4) { say([[Q, 'A man with a clock for a face? Ha! Next you’ll tell me the gulls are running a bank. …Don’t tell me that. I keep my coins on the roof.']]); return; }
  say([[Q, rnd(['There’s a ladder down to the mud flats by the tide gauge. Mind the crabs. They’re cranky without water.', has('cove_boots') ? 'Mudmasters, eh? Thirty coins for boots. In my day, boots cost a button and a sea shanty.' : 'Folks are buying mud boots from that Muckle fella like hot buns. He’s had a very good week, that one.', 'The coins on my office roof? Seagull savings bank. Help yourself, the gulls won’t mind. Much.', 'Lost? Your Journal knows what you’re up to. I just know about boats.'])]]);
}

// ============================================================
// THE MUD FLATS — the harbor floor, uncovered
// ============================================================
function coveFlatsArt(c) {
  // the harbor wall, wet and weedy below the old waterline
  coveStones(c, -20, 60, 120, 420, '#bfb29c', { bw: 40, bh: 26, seed: 12, moss: 0.4, wet: 0.45 });
  c.fillStyle = 'rgba(60,90,70,.25)'; c.fillRect(-20, 300, 120, 160);
  c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(-20, 296, 120, 3);
  c.strokeStyle = INK; c.lineWidth = 2.5; c.strokeRect(-20, 60, 120, 420);
  for (let i = 0; i < 12; i++) { c.strokeStyle = ['#4f8e4a', '#3f7f44'][i % 2]; c.lineWidth = 4; c.beginPath(); c.moveTo(-14 + i * 10, 300); c.bezierCurveTo(-10 + i * 10, 330, -16 + i * 10, 350, -12 + i * 10 + (i % 2 ? 6 : -4), 360 + hash(i) * 40); c.stroke(); }
  for (let i = 0; i < 30; i++) { c.fillStyle = '#ece4d0'; circ(c, -16 + hash(i * 3) * 112, 380 + hash(i * 7) * 78, 1.8 + hash(i) * 2); c.fill(); }
  rr(c, 70, 220, 16, 12, 3); fs(c, '#7a7a8a', 1.5); c.fillStyle = 'rgba(70,110,80,.4)'; c.fillRect(73, 232, 10, 228);
  // the dock overhead: underside planks, pilings, braces, hanging weed
  for (let x = 120; x < 760; x += 110) {
    rr(c, x, 150, 18, 312, 3); fs(c, '#6e4024', 2.5); covePlanks(c, x + 2, 152, 14, 308, '#6e4024', { pw: 5, vert: true, seed: x, joint: 999 });
    c.fillStyle = 'rgba(70,130,70,.7)'; c.fillRect(x + 1, 300, 16, 160);
    for (let i = 0; i < 8; i++) { c.fillStyle = '#ece4d0'; circ(c, x + 4 + hash(x + i) * 10, 320 + hash(x * 3 + i) * 130, 2 + hash(i) * 1.5); c.fill(); }
    for (let i = 0; i < 3; i++) { c.strokeStyle = '#4f8e4a'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 3 + i * 6, 296); c.quadraticCurveTo(x - 2 + i * 6, 320, x + 5 + i * 6, 342 + hash(x + i) * 20); c.stroke(); }
    rr(c, x - 4, 446, 26, 16, 6); fs(c, '#5a4030', 2);
  }
  for (let x = 120; x < 640; x += 110) { for (const [lw, col] of [[8, '#3a2418'], [5, '#6a4428']]) { c.lineWidth = lw; c.strokeStyle = col; c.beginPath(); c.moveTo(x + 9, 180); c.lineTo(x + 119, 300); c.stroke(); } }
  covePlanks(c, 0, 120, 780, 14, '#a8683c', { pw: 14, seed: 5, joint: 260 }); covePlanks(c, 0, 134, 780, 18, '#c98a5a', { pw: 9, seed: 4, joint: 200 }); c.strokeStyle = INK; c.lineWidth = 2.5; c.strokeRect(-2, 120, 782, 32);
  for (let x = 40; x < 780; x += 110) { c.fillStyle = '#4a4458'; circ(c, x + 80, 127, 2.2); c.fill(); }
  for (let x = 6; x < 780; x += 22) { c.fillStyle = 'rgba(30,15,10,.55)'; c.fillRect(x, 152, 14, 7); }
  c.fillStyle = vgrad(c, 159, 178, ['rgba(20,10,30,.22)', 'rgba(20,10,30,0)']); c.fillRect(0, 159, 780, 19);
  for (let x = 30; x < 780; x += 70) { c.strokeStyle = '#4f8e4a'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, 152); c.quadraticCurveTo(x + 4, 166, x - 2, 178 + hash(x) * 20); c.stroke(); }
  // the dock ladder
  for (const k of [-14, 14]) { c.lineWidth = 6; c.strokeStyle = INK; c.beginPath(); c.moveTo(190 + k, 130); c.lineTo(190 + k, 460); c.stroke(); c.lineWidth = 3.5; c.strokeStyle = '#c98a5a'; c.stroke(); }
  for (let y = 146; y < 460; y += 24) { c.lineWidth = 5; c.strokeStyle = INK; c.beginPath(); c.moveTo(176, y); c.lineTo(204, y); c.stroke(); c.lineWidth = 3; c.strokeStyle = '#c98a5a'; c.stroke(); }
  // rocks, tide pools and a half-buried lobster pot
  for (const [x, w, h] of [[360, 70, 40], [990, 54, 30], [2390, 90, 50]]) { rock(c, x, 462, w, h, '#8d8aa8'); for (let i = 0; i < 6; i++) { c.fillStyle = '#ece4d0'; circ(c, x + 8 + hash(x + i) * (w - 16), 462 - hash(x * 2 + i) * h * 0.7, 2); c.fill(); } c.fillStyle = 'rgba(80,140,80,.6)'; ell(c, x + w * 0.5, 458, w * 0.5, 5); c.fill(); }
  coveLobsterPot(c, 590, 466, 44, 26); c.fillStyle = 'rgba(90,66,42,.9)'; ell(c, 612, 466, 30, 6); c.fill();
  // old mooring posts poking out of the mud
  for (const [x, h] of [[860, 56], [1660, 70], [2205, 64]]) { rr(c, x - 7, 462 - h, 14, h + 4, 3); fs(c, '#6e4024', 2); c.fillStyle = 'rgba(70,130,70,.7)'; c.fillRect(x - 6, 462 - h * 0.5, 12, h * 0.5); ell(c, x, 462 - h, 7, 2.5); fs(c, '#8a5a35', 1.5); }
  // the Lucky Haddock, stranded
  const hull = () => { c.beginPath(); c.moveTo(1080, 250); c.lineTo(1530, 250); c.quadraticCurveTo(1520, 420, 1440, 470); c.lineTo(1150, 470); c.quadraticCurveTo(1090, 400, 1080, 250); c.closePath(); };
  // anchor chain off the bow, rudder at the stern
  c.strokeStyle = '#4a4458'; c.lineWidth = 3; c.setLineDash([5, 3]); c.beginPath(); c.moveTo(1090, 300); c.quadraticCurveTo(1040, 420, 990, 466); c.stroke(); c.setLineDash([]);
  c.beginPath(); c.moveTo(1500, 380); c.lineTo(1556, 392); c.lineTo(1548, 462); c.lineTo(1470, 462); c.closePath(); fs(c, '#8a5a35', 2.5);
  hull(); fs(c, '#e8524a'); c.save(); hull(); c.clip();
  covePlanks(c, 1070, 250, 470, 230, '#e8524a', { pw: 16, seed: 31, joint: 130 });
  c.fillStyle = '#fff8ea'; c.fillRect(1070, 262, 470, 12); c.fillStyle = 'rgba(40,30,50,.25)'; c.fillRect(1070, 274, 470, 4);
  c.fillStyle = '#2f3a5a'; c.fillRect(1070, 412, 470, 8);
  c.fillStyle = 'rgba(60,40,30,.4)'; c.fillRect(1070, 420, 470, 60);
  c.fillStyle = 'rgba(80,140,80,.6)'; for (let x = 1090; x < 1530; x += 18) c.fillRect(x, 424 + hash(x) * 14, 10, 50);
  for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(235,230,215,.85)'; circ(c, 1100 + hash(i * 3.3) * 420, 426 + hash(i * 1.7) * 40, 1.6 + hash(i) * 2.2); c.fill(); }
  const g = c.createLinearGradient(1080, 0, 1530, 0); g.addColorStop(0, 'rgba(255,240,210,.18)'); g.addColorStop(0.4, 'rgba(255,240,210,0)'); g.addColorStop(1, 'rgba(40,20,60,.22)'); c.fillStyle = g; c.fillRect(1070, 250, 470, 230);
  c.restore(); hull(); c.lineWidth = 3; c.strokeStyle = '#3a1a1a'; c.stroke();
  for (const x of [1170, 1260, 1350, 1440]) { circ(c, x, 320, 16); fs(c, '#e0b04e', 2.5); circ(c, x, 320, 11); fs(c, '#cfeeff', 2); c.fillStyle = 'rgba(255,255,255,.7)'; circ(c, x - 4, 316, 3); c.fill(); for (let k = 0; k < 6; k++) { c.fillStyle = '#8a6a2a'; circ(c, x + Math.cos(k) * 13.5, 320 + Math.sin(k) * 13.5, 1.2); c.fill(); } }
  c.fillStyle = '#fff8ea'; c.font = '800 20px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.lineWidth = 5; c.strokeStyle = '#7a2a22'; c.strokeText('LUCKY HADDOCK', 1305, 378); c.fillText('LUCKY HADDOCK', 1305, 378);
  drawLifeRing(c, 1505, 300, 13);
  rr(c, 1076, 244, 458, 10, 3); fs(c, '#a0623d');
  for (let x = 1090; x < 1530; x += 26) { rr(c, x, 226, 4, 20, 1); fs(c, '#a0623d', 1.2); } rr(c, 1084, 222, 448, 5, 2); fs(c, '#c98a5a', 1.5);
  // wheelhouse
  coveSiding(c, 1250, 150, 124, 100, '#fff3d6', 12); rr(c, 1250, 150, 124, 100, 4); c.lineWidth = 2.5; c.strokeStyle = '#3a3a4a'; c.stroke();
  coveWin(c, 1268, 172, 34, 30, { trim: '#2f5f9a' }); coveDoor(c, 1320, 250, 40, 64, '#2f5f9a', { porthole: true, trim: '#2f5f9a' });
  rr(c, 1240, 144, 144, 10, 3); fs(c, '#2f5f9a'); rr(c, 1352, 120, 10, 26, 2); fs(c, '#3a3350', 1.5);
  // mast, boom and the furled sail, with rigging
  c.strokeStyle = 'rgba(60,50,40,.8)'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(1180, 14); c.lineTo(1086, 246); c.moveTo(1180, 14); c.lineTo(1250, 146); c.moveTo(1180, 14); c.lineTo(1380, 146); c.stroke();
  rr(c, 1175, 10, 10, 240, 3); fs(c, '#8a6040'); rr(c, 1130, 60, 100, 8, 3); fs(c, '#8a6040');
  c.beginPath(); c.moveTo(1140, 68); c.quadraticCurveTo(1180, 100, 1222, 68); c.lineTo(1222, 82); c.quadraticCurveTo(1180, 116, 1140, 82); c.closePath(); fs(c, '#fff8ea', 2);
  for (const x of [1155, 1180, 1205]) { c.lineWidth = 3; c.strokeStyle = '#c9a26a'; c.beginPath(); c.moveTo(x, 70); c.lineTo(x, 92); c.stroke(); }
  coveNet(c, 1400, 1480, 170, 248, 62);
  // fish crates on deck and the barrel stack beside the boat
  coveCrate(c, 1126, 244, 30, 20, { label: 'COD', fsz: 8 }); coveCoil(c, 1214, 244, 13);
  coveBarrel(c, 1530, 460, '#a86b3c'); coveBarrel(c, 1566, 460, '#9a6236'); coveBarrel(c, 1530, 416, '#9a6236'); coveBarrel(c, 1566, 416, '#a86b3c');
  // junk on the seabed
  coveStarfish(c, 320, 470, 1); coveStarfish(c, 960, 474, 0.8, '#ffd25a'); coveStarfish(c, 2040, 470, 1.1, '#ff8fb8');
  coveBoot(c, 700, 470, 0.35, '#4a7bd8');
  coveKelp(c, 1620, 466, 120, true); coveKelp(c, 2120, 468, 90, true); coveKelp(c, 470, 470, 70, true);
  for (const [x, y] of [[420, 446], [1030, 452], [2440, 452]]) { ell(c, x, y, 9, 6); fs(c, '#d84a6a', 2); }
  for (const x of [780, 1640, 2280]) { c.save(); c.translate(x, 468); c.beginPath(); c.moveTo(-10, 0); c.quadraticCurveTo(0, -14, 10, 0); c.closePath(); fs(c, '#e8b0a0', 1.5); c.restore(); }
  coveSign(c, 2240, 460, coveTide() ? '' : 'DEEP MUD! Boots only', '#f0c070', 1);
}
SCENES.cove_flats = {
  id: 'cove_flats', island: 'cove', name: 'The Mud Flats', w: 2600, h: 540, ground: 'sand',
  grounds: [[0, 2600, 460]],
  plats: [
    { x: 1112, y: 250, w: 386, s: 'wood', draw() { } },
    { x: 1246, y: 150, w: 132, s: 'wood', draw() { } },
    { x: 1530, y: 372, w: 70, s: 'wood', draw() { } },
  ],
  walls: [
    { x1: 1100, x2: 1118, top: 256 }, { x1: 1492, x2: 1510, top: 256 },
    { x1: 2290, x2: 2310, top: 0, cond: () => !has('cove_boots'), onBump: () => toast('The mud past here is knee-deep and VERY sucky. You need proper mud boots.') },
  ],
  crates: [{ id: 'fc1', x: 880, y: 460, label: 'FISH', limit: [740, 1080] }],
  exits: { right: { to: 'cove_seabed', spawn: { x: 70, y: 560 }, cond: () => has('cove_boots'), msg: 'You need mud boots for the deep mud.' } },
  bg: (c, sc) => coveSky(c, sc, { hz: 300 }),
  back(c) {
    coveTiles(c, 'flatsA' + (coveTide() ? 1 : 0), -20, 0, 2640, 480, coveFlatsArt, 1000, 480);
    // life: drips from the dock, weed swaying, gulls on the posts, the Haddock's pennant
    for (let x = 140; x < 760; x += 110) { const k = (T * 0.9 + hash(x)) % 1; c.fillStyle = `rgba(190,230,250,${0.85 - k * 0.7})`; ell(c, x + 9, 156 + k * 300, 1.6, 2.8); c.fill(); }
    coveFlag(c, 1180, 12, 34, 16, '#2f5f9a', '#ffd25a', 1.2);
    covePerchGull(c, 862, 406, 0.55, 5); covePerchGull(c, 1178, 10, 0.5, 6); covePerchGull(c, 2208, 398, 0.5, 7);
    for (const [x, y] of [[420, 438], [1030, 444], [2440, 444]]) { if (!coveVis(x, x)) continue; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.35 + Math.sin(T * 2 + i + x) * 0.15; c.strokeStyle = ['#ff8fb8', '#ff6a8a', '#ffb0c8'][i % 3]; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 10, y + Math.sin(a) * 10); c.stroke(); } }
  },
  mid(c) {
    coveTiles(c, 'flatsmud', 0, 456, this.w, 104, (cc) => { coveMudArt(cc, 0, 2600, 460, 560, 7); cc.fillStyle = vgrad(cc, 460, 560, ['rgba(40,28,18,.55)', 'rgba(30,20,12,.7)']); cc.fillRect(2300, 461, 300, 100); for (let i = 0; i < 9; i++) { cc.fillStyle = 'rgba(20,12,8,.6)'; ell(cc, 2320 + i * 32, 470 + hash(i) * 30, 10, 3); cc.fill(); } cc.save(); cc.translate(2470, 472); cc.rotate(0.4); coveBoot(cc, 0, 0, 0.32, '#ffd25a'); cc.restore(); }, 1000, 104);
    coveMudLive(c, 0, 2600, 460, 560);
    for (let i = 0; i < 6; i++) { const ph = (T * 0.6 + i * 0.37) % 1; c.strokeStyle = `rgba(255,255,255,${0.5 - ph * 0.5})`; c.lineWidth = 1.5; circ(c, 2330 + i * 46, 466 - ph * 6, 3 + ph * 8); c.stroke(); }
  },
  front(c) {
    // the beached rowboat that hides a bottle
    c.save(); c.translate(1930, 470); c.rotate(-0.12);
    c.drawImage(coveSprite('leaky', 220, 90, (cc) => {
      cc.translate(110, 70);
      const hull = () => { cc.beginPath(); cc.moveTo(-90, -46); cc.lineTo(90, -46); cc.quadraticCurveTo(80, 0, 50, 6); cc.lineTo(-52, 6); cc.quadraticCurveTo(-84, 0, -90, -46); cc.closePath(); };
      hull(); fs(cc, '#a0623d', 2.5); cc.save(); hull(); cc.clip(); covePlanks(cc, -92, -46, 184, 54, '#a0623d', { pw: 9, seed: 3, joint: 90, weather: 0.4 }); cc.fillStyle = 'rgba(80,140,80,.65)'; cc.fillRect(-60, -20, 110, 26); cc.fillStyle = '#4a2a1a'; cc.beginPath(); cc.moveTo(20, -30); cc.lineTo(34, -36); cc.lineTo(40, -22); cc.lineTo(26, -16); cc.closePath(); cc.fill(); for (let i = 0; i < 10; i++) { cc.fillStyle = 'rgba(235,230,215,.85)'; circ(cc, -70 + hash(i * 5) * 140, -6 + hash(i) * 10, 1.8); cc.fill(); } cc.restore();
      hull(); cc.lineWidth = 2.5; cc.strokeStyle = '#2a1810'; cc.stroke();
      rr(cc, -94, -52, 188, 9, 3); fs(cc, '#c98a5a', 2);
      cc.fillStyle = INK; cc.font = '800 12px Nunito, sans-serif'; cc.textAlign = 'center'; cc.fillText('LEAKY', 0, -28);
      cc.save(); cc.translate(60, -52); cc.rotate(-0.5); rr(cc, -3, -40, 6, 46, 2); fs(cc, '#c98a5a', 1.5); rr(cc, -7, -48, 14, 18, 5); fs(cc, '#c98a5a', 1.5); cc.restore();
    }), -110, -70, 220, 90);
    c.restore();
  },
  fore(c) {
    const k = 1.3;
    for (let i = -1; i < 7; i++) {
      const sx = i * 520 + 200 - cam.x * k; if (sx < -260 || sx > W + 260) continue;
      c.drawImage(coveSprite('flatfore' + (i & 1), 240, 110, (cc) => {
        cc.translate(120, 110);
        rock(cc, -100, 0, 90, 46, '#7d7a92'); rock(cc, -40, 0, 70, 30, '#8d8aa8');
        for (let b = 0; b < 8; b++) { cc.fillStyle = '#ece4d0'; circ(cc, -90 + hash(b + i) * 120, -10 - hash(b * 3) * 24, 2.2); cc.fill(); }
        for (let j = 0; j < 9; j++) { const x = -20 + j * 14 + (i & 1) * 10, h = 22 + hash(j * 3 + (i & 1)) * 26; cc.strokeStyle = '#2a4a2a'; cc.lineWidth = 6; cc.beginPath(); cc.moveTo(x, 0); cc.quadraticCurveTo(x + 10, -h * 0.5, x + 4 + (j % 2 ? 8 : -6), -h); cc.stroke(); cc.strokeStyle = ['#4f8e4a', '#5fa356', '#3f7f44'][j % 3]; cc.lineWidth = 4; cc.stroke(); }
        cc.fillStyle = '#4a3624'; ell(cc, 0, 2, 120, 14); cc.fill();
      }), sx - 120, 437, 240, 110);
    }
  },
  actors: [
    { name: 'Ladder up to the dock', x: 190, y: 460, w: 70, h: 300, hint: 'Climb up to the dock', door: 'cove_dock', spawn: { x: 1350, y: 460 } },
    { name: 'Flatley', x: 760, y: 462, w: 70, h: 40, voice: 0.6, draw(c, t) { coveFlatley(c, t); }, talk() {
      say([['Flatley', rnd(['Glub. Name’s Flatley. I’m a flounder. Please don’t step on me. Everyone steps on me.', 'When the water left, I stayed. Flounders aren’t quick. We’re… flat.'])],
        has('cove_specs') || F('cove_wim_done') ? ['Flatley', 'You found those spectacles? Good. That crab was wearing them like a hat.'] : ['Flatley', 'Something shiny fell off the dock three days ago. SPLOOT. Landed in the mud under the dock. A crab’s been guarding it like treasure.'],
        ['Flatley', 'If you push that fish crate up against the old Lucky Haddock, you could climb aboard. I would, but… flat.']]);
    } },
    { name: 'Deep Mud Sign', x: 2240, y: 460, w: 90, h: 90, read: { title: 'A hand-painted sign', style: 'sign', text: '*DEEP MUD AHEAD!*\nKnee-deep and sucky. Boots strongly recommended.\nBuy *Muckle’s Marvelous Mudmasters* in Clocktower Square! Only 30 coins!\n(Sign kindly donated by M. Muckle.)' } },
  ],
  hazards: () => [patrol(360, 700, 460, 60, (c, t) => drawCrab(c, t, 1, '#ef6a4a')), patrol(1660, 2060, 460, 80, (c, t) => drawCrab(c, t, 1.1, '#d9583a')), flyer(1850, 250, 260, 30, 0.8, (c, t) => drawGull(c, t), 16)],
  pickups: [
    { key: 'cove_specs_p', item: 'cove_specs', x: 560, y: 434 },
    { key: 'cove_rope_p', item: 'cove_rope', x: 1440, y: 218 },
    ...coveCoinRow('cove_fr', 1270, 118, 3, 42), { key: 'cove_fd0', coin: 2, x: 1150, y: 218 }, { key: 'cove_fb0', coin: 2, x: 1565, y: 340 },
    { key: 'cove_fu0', coin: 2, x: 300, y: 420 }, { key: 'cove_fu1', coin: 2, x: 640, y: 420 },
    { key: 'secret_cove_bottle', item: 'cove_bottle', secret: true, hidden: true, x: 1935, y: 436 },
  ],
};

// ============================================================
// THE SUNKEN SEABED — walkable only while the tide is out
// ============================================================
const COVE_RUN = [[1700, 560], [2170, 560], [2432, 470], [2690, 400], [2700, 300], [2985, 290]];
let coveAnchorT = 1;
const coveClamOpen = () => (coveClam % 5) < 2.3;
function coveMuckleSea() { return SCENES.cove_seabed.actors.find((a) => a.name === 'Mortimer Muckle'); }
function coveSeaAnim(dt) {
  coveAnchorT = Math.min(1, coveAnchorT + dt / 1.4);
  const m = coveMuckleSea();
  if (m && m.hop) {
    const h = m.hop; h.t = Math.min(1, h.t + dt / h.dur);
    m.x = lerp(h.fx, h.tx, h.t); m.y = lerp(h.fy, h.ty, h.t) - Math.sin(Math.PI * h.t) * h.arc;
    m.moving = true; m.walkT = (m.walkT || 0) + dt * 14; m.face = Math.sign(h.tx - h.fx) || m.face;
    if (h.t >= 1) { m.hop = null; m.moving = false; if (h.done) h.done(); }
  }
  if (m && m.quip) { m.quip.t -= dt; if (m.quip.t <= 0) m.quip = null; }
  if (coveSwoop) {
    coveSwoop.t += dt;
    const s = SCENES.cove_seabed.actors.find((a) => a.name === 'Admiral Squawk'), k = coveSwoop.t;
    if (k < 1.0) { const u = k / 1.0; s.x = lerp(2560, 2985, u); s.y = lerp(40, 170, u) + Math.sin(u * Math.PI) * 40; s.f = 1; }
    else if (k < 1.8) { s.x = 2985 + Math.sin(k * 10) * 4; s.y = 168; if (m && m.look.hat !== 'none') { m.look.hat = 'none'; s.carry = true; } }
    else { const u = Math.min(1, (k - 1.8) / 2.5); s.x = lerp(2985, 2600, u); s.y = lerp(168, 90, Math.sin(u * Math.PI / 2)); s.f = -1; }
  }
}
function coveQuip(m, text) { m.quip = { text, t: 1.7 }; }
function coveThrowPie(m) {
  const g = 900, tt = 0.85, sx = m.x + (m.face || 1) * 10, sy = m.y - 96;
  const tx = P.x + P.vx * 0.35 + (Math.random() - 0.5) * 60, ty = P.y - 50;
  projectiles.push({ x: sx, y: sy, vx: clamp((tx - sx) / tt, -650, 650), vy: (ty - sy - 0.5 * g * tt * tt) / tt, g, r: 11, floor: 575, spin: 0,
    draw(c, p) { c.save(); c.translate(p.x, p.y); c.rotate(T * 8); ell(c, 0, 0, 12, 10); fs(c, '#7a5a3a', 2.5); c.fillStyle = 'rgba(255,255,255,.35)'; circ(c, -4, -4, 3); c.fill(); c.restore(); } });
  sfx('whoosh');
}
function coveSquawkScene() {
  const m = coveMuckleSea();
  say([
    ['Mortimer Muckle', 'Ha! Nobody can catch me up HERE!', { mood: 'smug' }],
    ['Mortimer Muckle', 'And that treasure will make me the richest boot-seller in the—', { mood: 'smug' }],
    () => { coveSwoop = { t: 0 }; sfx('whistle'); },
    { wait: 1.0 },
    ['Admiral Squawk', 'SKRAAAAWK!'],
    { wait: 0.8 },
    ['Mortimer Muckle', 'My HAT! Give that back, you feathered pickpocket!', { mood: 'angry' }],
    () => { setF('cove_gear_drop'); sfx('crack'); burst(2975, 380, ['#e0b04e', '#fff6c8'], 16); shake(4, 0.2); },
    [null, 'The Admiral shakes the hat. Out tumbles the Great Tide Gear. CLANG! It lands on the deck below.'],
    () => { m.hop = { fx: m.x, fy: m.y, tx: 3120, ty: 560, t: 0, dur: 0.9, arc: 30, done() { sfx('splash'); splash(3120, 560, '#7a5a3a'); shake(7, 0.35); } }; },
    { wait: 1.2 },
    [null, 'Muckle wobbles, windmills his arms, and drops bottom-first into the softest, deepest mud on the whole seabed. SPLORT.'],
    ['Mortimer Muckle', '…I appear to be stuck.', { mood: 'sad' }],
    () => snapPhoto('Muckle, stuck in a muddle', 'cove_muckle_mud'),
    { choices: [
      ['Maybe you should have worn your own boots.', [['Mortimer Muckle', 'I NEVER wear the merchandise!', { mood: 'angry' }]]],
      ['Why did you do it, Mr. Muckle?', [['Mortimer Muckle', 'Do you know how many boots a man sells when the sea is right where it belongs? TWO. A WEEK.', { mood: 'sad' }], ['Mortimer Muckle', 'Then I thought: what if the sea… wasn’t? And the old wreck popped up with its treasure… It was a beautiful plan.']]],
    ] },
    ['Admiral Squawk', 'Skraw. (Thanks for that sardine, kid. This one’s on the house.)'],
    ...(coveV3() ? coveConfession() : []),
    () => { setF('cove_caught'); m.stuck = true; m.mood = 'sad'; },
    ['Mortimer Muckle', 'Go on, then. Fix your silly clock. I’ll just wait here. In the mud. Where the sea is going to come back. …Oh dear.', { mood: 'sad' }],
    [null, 'Harbormaster Quayle will dig him out (after lunch). Grab the Great Tide Gear from the wreck’s deck!'],
  ], () => { if (coveV3() && !F('cove_tock_mast')) coveMastTaunt(); });
}
function coveConfession() {
  return [
    ['me', 'There’s something else, isn’t there? Somebody was on the clock face this morning.'],
    ['Mortimer Muckle', 'All right! ALL RIGHT! It wasn’t even my idea! Well. The boots were. And the treasure. But not the CLOCK!', { mood: 'sad' }],
    ['Mortimer Muckle', 'A man came to my stall a week ago. Tall. Thin. Top hat. And where his face should be… a CLOCK.'],
    ['Mortimer Muckle', 'He kept asking what I’d bid for my own stall. He PAID me to pull the gears and keep the clock stopped until the Festival. Paid in brass! Here, take it. It gives me the shivers.'],
    () => { give('cove_galecoin'); setF('cove_confess'); },
    ['me', 'The man on the clock face! I SAW him!'],
    ['Mortimer Muckle', 'Why would anybody pay to keep a clock STOPPED? I only wanted to sell boots. I’m a simple, greedy man!', { mood: 'sad' }],
  ];
}
function coveCoral(c, x, gy, col, s = 1, seed = 0) {
  const br = (x0, y0, a, len, d) => { if (d > 3 || len < 6) return; const x1 = x0 + Math.cos(a) * len, y1 = y0 + Math.sin(a) * len; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.lineWidth = (9 - d * 2) * s + 2.5; c.strokeStyle = '#3a2430'; c.stroke(); c.lineWidth = (9 - d * 2) * s; c.strokeStyle = d % 2 ? shade(col, 0.12) : col; c.stroke(); br(x1, y1, a - 0.45 - hash(seed + d * 3 + x0) * 0.3, len * 0.72, d + 1); br(x1, y1, a + 0.4 + hash(seed + d * 5 + y0) * 0.3, len * 0.7, d + 1); };
  br(x, gy, -Math.PI / 2 - 0.25, 30 * s, 0); br(x + 6 * s, gy, -Math.PI / 2 + 0.3, 26 * s, 1);
  c.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 6; i++) { circ(c, x - 20 * s + hash(i + seed) * 40 * s, gy - 20 * s - hash(i * 3 + seed) * 40 * s, 1.6); c.fill(); }
}
function coveSeabedArt(c) {
  // whale skeleton: bleached ribs, spine and a big old skull
  for (let i = 0; i < 9; i++) { const x = 250 + i * 26; circ(c, x, 556 - Math.sin(i / 8 * Math.PI) * 14, 9); fs(c, '#f3ead6', 2); }
  for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(300 + i * 34, 560, 70 + i * 4, Math.PI * 1.05, Math.PI * 1.55); c.lineWidth = 13; c.strokeStyle = '#4a3a3a'; c.stroke(); c.lineWidth = 8; c.strokeStyle = '#f3ead6'; c.stroke(); c.lineWidth = 2; c.strokeStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.arc(300 + i * 34, 560, 68 + i * 4, Math.PI * 1.1, Math.PI * 1.4); c.stroke(); }
  c.beginPath(); c.moveTo(150, 560); c.quadraticCurveTo(140, 510, 196, 500); c.quadraticCurveTo(246, 506, 252, 540); c.lineTo(250, 560); c.closePath(); fs(c, '#f3ead6', 2.5); circ(c, 206, 526, 9); fs(c, '#4a3a3a', 2); c.fillStyle = 'rgba(80,140,80,.5)'; ell(c, 200, 556, 40, 5); c.fill();
  // rocks with barnacles, anemones and urchins
  for (const [x, w, h, col] of [[1180, 120, 70, '#c9a0b8'], [2240, 90, 50, '#a0b8c9'], [600, 70, 36, '#a8a4c0'], [1480, 60, 30, '#b8a8c0']]) {
    coveRockPile(c, x, 560, w, h, col);
    for (let i = 0; i < 10; i++) { c.fillStyle = '#ece4d0'; circ(c, x + 6 + hash(x + i) * w, 560 - hash(x * 3 + i) * h * 0.8, 1.8 + hash(i) * 1.6); c.fill(); }
    c.fillStyle = 'rgba(80,140,80,.6)'; ell(c, x + w * 0.5, 556, w * 0.55, 6); c.fill();
  }
  for (const [x, col] of [[1210, '#ff6a8a'], [2270, '#9b7bff'], [630, '#ff8a5b']]) { for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.32; c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.moveTo(x, 534); c.quadraticCurveTo(x + Math.cos(a) * 6, 534 + Math.sin(a) * 10, x + Math.cos(a) * 11, 534 + Math.sin(a) * 12); c.stroke(); } ell(c, x, 538, 7, 5); fs(c, shade(col, -0.2), 1.5); }
  for (const x of [880, 1530, 2150]) { c.save(); c.translate(x, 566); for (let i = 0; i < 14; i++) { const a = Math.PI + i * Math.PI / 13; c.beginPath(); c.moveTo(0, -6); c.lineTo(Math.cos(a) * 14, -6 + Math.sin(a) * 14); c.lineWidth = 1.5; c.strokeStyle = '#3a2a4a'; c.stroke(); } ell(c, 0, -5, 9, 7); fs(c, '#5a3a6a', 1.5); c.restore(); }
  // dried coral gardens
  for (const [x, col, s] of [[150, '#ff8fb8', 1], [880, '#ffd25a', 0.9], [1460, '#ff8a5b', 1.1], [2060, '#9b7bff', 0.9], [1330, '#ff8fb8', 0.6], [470, '#62c6c9', 0.7]]) coveCoral(c, x, 564, col, s, x);
  for (const x of [420, 1350, 1990, 2380]) coveKelp(c, x, 566, 110, true);
  // Muckle's dig site: holes, spoil heaps, shovel, pick, barrow and a lantern
  for (const [x, w] of [[1580, 60], [1660, 44], [1850, 56]]) { ell(c, x, 566, w, 10); fs(c, '#3a2a1c', 2); c.fillStyle = 'rgba(0,0,0,.25)'; ell(c, x, 568, w * 0.8, 6); c.fill(); c.fillStyle = '#8a6e4a'; ell(c, x + w + 6, 556, 22, 10); c.fill(); c.fillStyle = 'rgba(255,255,255,.15)'; ell(c, x + w + 2, 550, 10, 3); c.fill(); }
  c.save(); c.translate(1900, 560); c.rotate(0.25); rr(c, -4, -110, 8, 90, 2); fs(c, '#8a6040'); rr(c, -12, -116, 24, 8, 3); fs(c, '#8a6040', 2); c.beginPath(); c.moveTo(-14, -20); c.lineTo(14, -20); c.lineTo(10, 10); c.lineTo(-10, 10); c.closePath(); fs(c, '#9aa3b8'); c.restore();
  c.save(); c.translate(1620, 560); c.rotate(-0.35); rr(c, -3, -80, 6, 80, 2); fs(c, '#8a6040', 1.8); c.beginPath(); c.moveTo(-26, -76); c.quadraticCurveTo(0, -90, 26, -76); c.lineTo(24, -72); c.quadraticCurveTo(0, -84, -24, -72); c.closePath(); fs(c, '#9aa3b8', 2); c.restore();
  c.save(); c.translate(1720, 560); rr(c, -34, -34, 60, 24, 4); fs(c, '#4fb06a', 2); c.fillStyle = '#8a6e4a'; ell(c, -4, -36, 28, 8); c.fill(); circ(c, 18, -8, 9); fs(c, '#3a3350', 2); circ(c, 18, -8, 3); fs(c, '#9aa3b8', 1); c.lineWidth = 4; c.strokeStyle = '#8a6040'; c.beginPath(); c.moveTo(-34, -24); c.lineTo(-62, -40); c.stroke(); c.restore();
  rr(c, 1525, 470, 6, 90, 2); fs(c, '#8a6040', 1.5); coveLantern(c, 1528, 494, false);
  coveSign(c, 1560, 560, 'PRIVATE DIG — M.M.', '#f0c070');
  // shells and odd bits
  for (let i = 0; i < 26; i++) { const x = 100 + hash(i * 7.7) * 2300, k = hash(i * 3.1); c.save(); c.translate(x, 562); c.rotate((k - 0.5) * 0.6); if (k < 0.5) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 6 + k * 8, Math.PI * 1.1, Math.PI * 1.9); c.closePath(); fs(c, ['#f3e3d0', '#ffd6c8', '#e8d8f0'][i % 3], 1.3); } else { c.beginPath(); for (let j = 0; j <= 16; j++) { const a = j * 0.5, r = 1 + j * 0.45; c.lineTo(Math.cos(a) * r, -4 + Math.sin(a) * r); } c.lineWidth = 3; c.strokeStyle = '#e8c8a8'; c.stroke(); } c.restore(); }
  // ---------- the wreck of the Merry Margery: 5 portholes, 3 masts, 2 cannons ----------
  const hull = () => { c.beginPath(); c.moveTo(2470, 400); c.lineTo(3350, 392); c.quadraticCurveTo(3380, 470, 3330, 560); c.lineTo(2510, 560); c.quadraticCurveTo(2470, 480, 2470, 400); c.closePath(); };
  // rudder at the stern
  c.beginPath(); c.moveTo(3336, 450); c.lineTo(3392, 470); c.lineTo(3380, 560); c.lineTo(3320, 560); c.closePath(); fs(c, '#5a3e30', 2.5);
  c.fillStyle = 'rgba(40,25,20,.35)'; ell(c, 2910, 562, 470, 12); c.fill();
  hull(); fs(c, '#6a4a3a'); c.save(); hull(); c.clip();
  covePlanks(c, 2460, 398, 930, 170, '#6a4a3a', { pw: 18, seed: 51, joint: 160, weather: 0.45 });
  c.fillStyle = 'rgba(20,12,12,.5)'; for (const [gx, gy, gw] of [[2560, 430, 60], [3010, 452, 44], [3260, 412, 50], [2860, 524, 70]]) c.fillRect(gx, gy, gw, 5);
  c.fillStyle = 'rgba(80,140,80,.65)'; for (let x = 2480; x < 3360; x += 18) c.fillRect(x, 516 + hash(x) * 18, 11, 50);
  for (let i = 0; i < 70; i++) { c.fillStyle = 'rgba(240,235,220,.85)'; circ(c, 2490 + hash(i * 2.3) * 860, 480 + hash(i * 5.1) * 76, 1.6 + hash(i) * 2.6); c.fill(); }
  const g = c.createLinearGradient(0, 400, 0, 560); g.addColorStop(0, 'rgba(255,230,190,.14)'); g.addColorStop(1, 'rgba(20,10,20,.35)'); c.fillStyle = g; c.fillRect(2460, 392, 930, 170);
  c.restore(); hull(); c.lineWidth = 3; c.strokeStyle = '#241612'; c.stroke();
  rr(c, 2466, 392, 890, 12, 3); fs(c, '#8a5a3a');
  for (let x = 2480; x < 3350; x += 40) { c.fillStyle = '#4a4458'; circ(c, x, 398, 1.8); c.fill(); }
  // figurehead at the bow (a carved wave-lady)
  c.save(); c.translate(2466, 404); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-26, -6, -30, -26); c.quadraticCurveTo(-22, -34, -14, -28); c.quadraticCurveTo(-12, -14, 4, -10); c.closePath(); fs(c, '#c9a24a', 2); circ(c, -24, -30, 6); fs(c, '#c9a24a', 2); c.restore();
  // the five round portholes
  for (let i = 0; i < 5; i++) { const x = 2770 + i * 110; circ(c, x, 436, 15); fs(c, '#e0b04e', 3); circ(c, x, 436, 9); fs(c, '#1a2a3a', 2); c.fillStyle = 'rgba(160,210,240,.55)'; ell(c, x - 3, 433, 3, 2); c.fill(); for (let k = 0; k < 8; k++) { c.fillStyle = '#8a6a2a'; circ(c, x + Math.cos(k * TAU / 8) * 12.5, 436 + Math.sin(k * TAU / 8) * 12.5, 1.2); c.fill(); } }
  // the two cannons, sleeping in their ports
  for (const x of [2825, 3155]) { rr(c, x - 14, 462, 40, 36, 3); fs(c, '#2a1a1a', 2); rr(c, x - 6, 470, 56, 20, 9); fs(c, '#3a3350'); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(x, 473, 42, 3); rr(c, x + 6, 468, 6, 24, 2); fs(c, '#4a4458', 1.5); circ(c, x + 50, 480, 9); fs(c, '#2a2a3a', 2); circ(c, x + 50, 480, 4); c.fillStyle = '#0a0a12'; c.fill(); }
  // the breach in the hull
  c.beginPath(); c.moveTo(2610, 560); c.lineTo(2614, 486); c.lineTo(2636, 470); c.lineTo(2662, 482); c.lineTo(2690, 472); c.lineTo(2698, 560); c.closePath(); fs(c, '#140c14', 3);
  for (const [sx, sy, a] of [[2614, 486, -2.2], [2636, 470, -1.5], [2662, 482, -1.2], [2690, 472, -0.6]]) { c.save(); c.translate(sx, sy); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.lineTo(10, -3); c.lineTo(4, 4); c.closePath(); fs(c, '#8a5a3a', 1.5); c.restore(); }
  c.fillStyle = '#f3e6c8'; c.font = '800 16px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.lineWidth = 4; c.strokeStyle = '#2a1a14'; c.strokeText('MERRY MARGERY', 3060, 530); c.fillText('MERRY MARGERY', 3060, 530);
  // the three masts, with shrouds down to the rail
  c.strokeStyle = 'rgba(40,30,25,.75)'; c.lineWidth = 1.5; c.beginPath();
  for (const [x, top] of [[2705, 262], [2962, 150], [3215, 312]]) { c.moveTo(x, top); c.lineTo(x - 70, 396); c.moveTo(x, top); c.lineTo(x + 60, 396); c.moveTo(x, top + 30); c.lineTo(x - 40, 396); }
  c.stroke();
  for (const [x, top, broken] of [[2705, 256, true], [2962, 140, false], [3215, 306, true]]) {
    rr(c, x - 8, top, 16, 400 - top, 3); fs(c, '#8a6040'); covePlanks(c, x - 6, top + 2, 12, 396 - top, '#8a6040', { pw: 6, vert: true, seed: x, joint: 999 });
    for (let y = top + 24; y < 392; y += 46) { rr(c, x - 9, y, 18, 5, 2); fs(c, '#4a4458', 1.2); }
    if (broken) { c.beginPath(); c.moveTo(x - 8, top); c.lineTo(x - 3, top - 14); c.lineTo(x + 2, top - 4); c.lineTo(x + 8, top - 18); c.lineTo(x + 8, top); c.closePath(); fs(c, '#a07a50', 2); }
  }
  for (const [x, y, w] of [[2640, 300, 130], [2880, 290, 160], [3160, 310, 110]]) { covePlanks(c, x, y, w, 10, '#a0623d', { pw: 5, seed: x, joint: 999 }); rr(c, x, y, w, 10, 3); c.lineWidth = 2.2; c.strokeStyle = '#3a2418'; c.stroke(); for (const ex of [x + 6, x + w - 6]) { c.fillStyle = '#4a4458'; circ(c, ex, y + 5, 2); c.fill(); } }
  c.beginPath(); c.moveTo(2916, 190); c.lineTo(3008, 190); c.lineTo(3000, 226); c.lineTo(2924, 226); c.closePath(); fs(c, '#a0623d');
  c.save(); c.beginPath(); c.moveTo(2916, 190); c.lineTo(3008, 190); c.lineTo(3000, 226); c.lineTo(2924, 226); c.closePath(); c.clip(); covePlanks(c, 2914, 190, 96, 36, '#a0623d', { pw: 9, vert: true, seed: 3, joint: 999 }); c.restore();
  rr(c, 2912, 186, 100, 6, 2); fs(c, '#8a5a3a', 2);
  // tattered sails hanging from the yards
  c.beginPath(); c.moveTo(2890, 300); c.quadraticCurveTo(2960, 350, 3030, 300); c.lineTo(3030, 316); c.lineTo(3010, 330); c.lineTo(2996, 322); c.quadraticCurveTo(2960, 372, 2920, 330); c.lineTo(2904, 338); c.lineTo(2890, 316); c.closePath(); fs(c, 'rgba(240,232,210,.9)', 2);
  c.beginPath(); c.moveTo(2648, 310); c.lineTo(2700, 310); c.lineTo(2690, 348); c.lineTo(2676, 336); c.lineTo(2664, 356); c.closePath(); fs(c, 'rgba(240,232,210,.85)', 2);
  c.beginPath(); c.moveTo(3222, 320); c.lineTo(3262, 320); c.lineTo(3256, 352); c.lineTo(3240, 342); c.lineTo(3230, 360); c.closePath(); fs(c, 'rgba(240,232,210,.85)', 2);
  // barrels and a coil spilled on the deck
  coveBarrel(c, 3060, 392, '#7a5236', 0.8); coveCoil(c, 2800, 392, 13);
}
SCENES.cove_seabed = {
  id: 'cove_seabed', island: 'cove', name: 'The Sunken Seabed', w: 3400, h: 640, ground: 'sand',
  grounds: [[0, 3400, 560]],
  plats: [
    { x: 480, y: 452, w: 130, s: 'rock' }, { x: 680, y: 350, w: 120, s: 'rock' },
    { x: 2380, y: 470, w: 110, s: 'rock' },
    { x: 2520, y: 400, w: 790, s: 'wood', draw() { } },
    { x: 2640, y: 300, w: 130, s: 'wood', draw() { } },
    { x: 2880, y: 290, w: 160, s: 'wood', draw() { } },
    { x: 2920, y: 190, w: 84, s: 'wood', draw() { } },
    { x: 3160, y: 310, w: 110, s: 'wood', draw() { } },
  ],
  exits: { left: { to: 'cove_flats', spawn: { x: 2540, y: 460 } } },
  bg(c, sc) {
    coveSky(c, sc, { hz: 300, noBoats: true });
    // the town and clocktower, high on the shore behind you
    const ox = Math.round(-cam.x * 0.12 - 60), lift = (cam.y - 100) * 0.3, gy = Math.round(330 - lift);
    if (ox > -720) { c.save(); c.translate(ox, gy); cachedArt(c, 'seatown', -110, -230, 700, 270, (cc) => {
      cc.fillStyle = '#b8a88e'; cc.beginPath(); cc.moveTo(-100, 30); cc.lineTo(-100, -30); cc.quadraticCurveTo(200, -60, 420, -40); cc.quadraticCurveTo(520, 0, 560, 30); cc.closePath(); cc.fill();
      cc.fillStyle = '#9fb87a'; cc.beginPath(); cc.moveTo(-100, -26); cc.quadraticCurveTo(200, -56, 420, -36); cc.quadraticCurveTo(460, -30, 480, -16); cc.lineTo(-100, -16); cc.closePath(); cc.fill();
      for (let x = -80; x < 520; x += 26) { cc.fillStyle = 'rgba(70,110,60,.5)'; circ(cc, x + hash(x) * 14, -30 - hash(x * 3) * 10 - Math.sin((x + 100) / 600 * Math.PI) * 18, 6 + hash(x) * 5); cc.fill(); }
      cc.fillStyle = 'rgba(150,135,110,.6)'; for (let y = -14; y < 30; y += 9) cc.fillRect(-100, y, 640, 1.5);
      cc.save(); cc.globalAlpha = 0.9; cc.translate(240, -44); cc.scale(0.4, 0.4); coveTower(cc, 0, 0, 120, 260, { t: 0 }); cc.restore();
      for (let i = 0; i < 7; i++) { const hx = 10 + i * 62 + (i > 3 ? 90 : 0) - (i > 3 ? 40 : 0), hy = -30 - (i % 2) * 8 - Math.sin((hx + 100) / 600 * Math.PI) * 12; cc.save(); cc.globalAlpha = 0.92; house(cc, hx, hy, 40, 30, ['#f7c5d0', '#bfe0d8', '#ffe1a0', '#d8c8f0', '#ffe1a0', '#bfe0d8', '#f7c5d0'][i], ['#e8524a', '#4a7bd8', '#4fb06a', '#7a5ac8', '#e8524a', '#4fb06a', '#4a7bd8'][i], { windows: 1, roofH: 15 }); cc.restore(); }
      cc.globalCompositeOperation = 'source-atop'; cc.fillStyle = 'rgba(200,222,238,.32)'; cc.fillRect(-110, -230, 700, 270); cc.globalCompositeOperation = 'source-over';
    }); c.restore(); }
  },
  back(c) {
    coveTiles(c, 'seaA', 0, 0, 3400, 600, coveSeabedArt, 1000, 600);
    // the giant clam
    const op = coveClamOpen() ? Math.min(1, (coveClam % 5) / 0.3, (2.3 - coveClam % 5) / 0.3) : 0;
    c.save(); c.translate(1000, 560);
    c.fillStyle = 'rgba(40,25,20,.3)'; ell(c, 0, 4, 78, 8); c.fill();
    c.beginPath(); c.moveTo(-70, -4); c.quadraticCurveTo(0, 24, 70, -4); c.quadraticCurveTo(0, -30, -70, -4); fs(c, '#a8c8e0', 3);
    if (op > 0) { ell(c, 0, -12, 52, 11 * op); fs(c, '#ffd6e0', 2); c.fillStyle = 'rgba(255,170,190,.6)'; ell(c, 0, -10, 40, 6 * op); c.fill(); const rg = c.createRadialGradient(0, -16, 0, 0, -16, 40); rg.addColorStop(0, `rgba(255,200,215,${0.5 * op})`); rg.addColorStop(1, 'rgba(255,200,215,0)'); c.fillStyle = rg; circ(c, 0, -16, 40); c.fill(); }
    c.save(); c.rotate(-0.5 * op); c.beginPath(); c.moveTo(-70, -6); c.quadraticCurveTo(-60, -60, 0, -66); c.quadraticCurveTo(60, -60, 70, -6); c.quadraticCurveTo(0, -20, -70, -6); fs(c, '#bcd8ec', 3);
    c.strokeStyle = 'rgba(34,28,53,.3)'; c.lineWidth = 2; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 8, -14); c.lineTo(i * 18, -58); c.stroke(); }
    c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-50, -40); c.quadraticCurveTo(-30, -58, 0, -60); c.stroke();
    for (let i = 0; i < 5; i++) { c.fillStyle = '#ece4d0'; circ(c, -40 + i * 18, -34 - (i % 2) * 10, 2.5); c.fill(); }
    c.restore(); c.restore();
    // the anchor (dragged aside once you hook it)
    const ae = F('cove_anchor') ? 1 - Math.pow(1 - coveAnchorT, 3) : 0, ax = 1760 + ae * 150, at = -0.5 + ae * 0.4;
    c.save(); c.translate(ax, 560 + 6); c.rotate(at);
    for (const [lw, col] of [[18, INK], [11, '#8a5a3a']]) { c.lineWidth = lw; c.strokeStyle = col; c.beginPath(); c.moveTo(0, -150); c.lineTo(0, -10); c.stroke(); c.beginPath(); c.arc(0, -66, 60, 0.35, Math.PI - 0.35); c.stroke(); }
    c.lineWidth = 3; c.strokeStyle = 'rgba(255,220,180,.35)'; c.beginPath(); c.moveTo(-3, -146); c.lineTo(-3, -16); c.stroke();
    for (const k of [-1, 1]) { c.save(); c.translate(k * 57, -44); c.rotate(k * 0.6); c.beginPath(); c.moveTo(-10, 6); c.lineTo(0, -22); c.lineTo(10, 6); c.closePath(); fs(c, '#8a5a3a', 3); c.restore(); }
    rr(c, -44, -134, 88, 14, 5); fs(c, '#8a5a3a', 3); circ(c, 0, -162, 13); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); c.lineWidth = 5; c.strokeStyle = '#8a5a3a'; c.stroke();
    c.fillStyle = 'rgba(200,120,60,.55)'; for (const [rx, ry, r] of [[-4, -100, 5], [3, -60, 4], [-30, -40, 4], [40, -50, 3], [-2, -128, 3]]) { circ(c, rx, ry, r); c.fill(); }
    c.fillStyle = 'rgba(80,140,80,.7)'; for (let i = 0; i < 5; i++) { ell(c, -40 + i * 20, -28 + Math.abs(i - 2) * 6, 6, 3); c.fill(); }
    c.restore();
    if (F('cove_anchor')) coveRope(c, ax, 400, ax - 170, 560, 30, '#d9b27a', 3);
    // life on the wreck: the crow's nest flag, a gull on the bow, swaying weed
    c.lineWidth = 2.5; c.strokeStyle = INK; c.beginPath(); c.moveTo(2962, 140); c.lineTo(2962, 110); c.stroke();
    coveFlag(c, 2962, 112, 36, 20, '#3a3350', null, 0.7);
    covePerchGull(c, 2486, 392, 0.55, 8); covePerchGull(c, 1180, 492, 0.5, 9);
    if (coveVis(2470, 3360)) for (let x = 2490; x < 3340; x += 46) { const sw = Math.sin(T * 1.4 + x * 0.05) * 3; c.strokeStyle = 'rgba(70,130,70,.85)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, 404); c.quadraticCurveTo(x + sw, 418, x + sw * 1.5 + 2, 428 + hash(x) * 14); c.stroke(); }
  },
  mid(c) {
    coveTiles(c, 'seamud', 0, 556, 3400, 84, (cc) => { coveMudArt(cc, 0, 3400, 560, 640, 11); coveStarfish(cc, 260, 570, 1); coveStarfish(cc, 1240, 572, 0.8, '#ffd25a'); coveStarfish(cc, 2080, 568, 1.2, '#62c6c9'); for (const [x, s] of [[640, 0.9], [1420, 1.1], [2310, 0.8]]) { cc.fillStyle = 'rgba(60,40,25,.35)'; ell(cc, x, 570, 54 * s, 9); cc.fill(); const g = cc.createLinearGradient(0, 561, 0, 575); g.addColorStop(0, '#cfeefa'); g.addColorStop(1, '#78b8dc'); cc.fillStyle = g; ell(cc, x, 568, 50 * s, 7); cc.fill(); } }, 1000, 84);
    coveMudLive(c, 0, 3400, 560, 640);
    for (const [x, s] of [[640, 0.9], [1420, 1.1], [2310, 0.8]]) { if (!coveVis(x - 60, x + 60)) continue; const k = (T * 0.9 + x) % 1; c.strokeStyle = `rgba(255,255,255,${0.6 * (1 - k)})`; c.lineWidth = 1.3; ell(c, x + 14, 568, 4 + k * 30 * s, 1 + k * 4); c.stroke(); coveFish(c, x - 10, 560, s, '#ff8a5b', true); }
  },
  fore(c) {
    const k = 1.3, y = 642 - cam.y;
    if (y > H + 40) return;
    for (let i = -1; i < 9; i++) {
      const sx = i * 470 + 120 - cam.x * k; if (sx < -200 || sx > W + 200) continue;
      c.drawImage(coveSprite('seafore' + (i & 1), 220, 100, (cc) => { cc.translate(110, 100); rock(cc, -90, 0, 80, 40, '#6e6a86'); rock(cc, -30, 0, 60, 26, '#8d8aa8'); coveCoral(cc, 40 - (i & 1) * 60, 0, (i & 1) ? '#ff8fb8' : '#ffb84a', 0.85, i); for (let b = 0; b < 7; b++) { cc.fillStyle = '#ece4d0'; circ(cc, -80 + hash(b + i) * 100, -8 - hash(b * 5) * 20, 2); cc.fill(); } }), sx - 110, y - 100, 220, 100);
    }
  },
  front(c) {
    const m = coveMuckleSea();
    if (m && (m.cond ? m.cond() : true)) {
      if (F('cove_flee') && !F('cove_gear_drop')) { gearShape(c, m.x + (m.face || 1) * 2, m.y - 172, 13, 10, T * 3, '#c98a2a'); }
      if (m.stuck) { c.fillStyle = '#6a5236'; c.beginPath(); c.ellipse(m.x, m.y - 6, 54, 46, 0, Math.PI, 0); c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke(); c.fillStyle = 'rgba(255,255,255,.15)'; ell(c, m.x - 16, m.y - 34, 12, 5); c.fill(); }
      if (m.quip) drawBubble(c, m.x, m.y - 190, m.quip.text, 'Mortimer Muckle', { maxW: 220 });
    }
    // the gear on the deck glints
    if (F('cove_gear_drop') && !S.collected.cove_gear_big_p) sparkleDraw(c, 2975 + Math.sin(T * 5) * 4, 356);
  },
  onEnter() {
    const m = coveMuckleSea(); m.stage = 0; m.hop = null; m.quip = null; m.throwT = 1.5; m.final = false; m.started = false; m.look = { ...COVE_LOOK.muckle };
    coveSwoop = null; coveAnchorT = 1;
    const s = this.actors.find((a) => a.name === 'Admiral Squawk'); s.carry = false;
    if (F('cove_caught')) { m.x = 3120; m.y = 560; m.stuck = true; m.look.hat = 'none'; m.mood = 'sad'; } else { m.x = 1700; m.y = 560; m.stuck = false; m.mood = null; }
  },
  updatePaused(dt) { coveSeaAnim(dt); },
  update(dt) {
    coveClam += dt; coveSeaAnim(dt);
    const m = coveMuckleSea();
    if (!F('cove_flee') || F('cove_caught') || coveTide() || !m) return;
    if (!m.started) {
      if (Math.abs(P.x - m.x) < 340) { m.started = true; say([['Mortimer Muckle', 'YOU again?! Stay back! I’m armed… with MUD!', { mood: 'angry' }], ['Mortimer Muckle', 'Nobody touches my treasure! Or my hat! Especially my hat!']]); }
      return;
    }
    const last = COVE_RUN.length - 1;
    if (m.stage < last) {
      if (!m.hop && Math.abs(P.x - m.x) < 200 && Math.abs(P.y - m.y) < 170) {
        const [tx, ty] = COVE_RUN[m.stage + 1]; const d = Math.hypot(tx - m.x, ty - m.y);
        m.hop = { fx: m.x, fy: m.y, tx, ty, t: 0, dur: Math.max(0.5, d / (ty < m.y ? 300 : 340)), arc: ty < m.y ? 70 : 14 };
        m.stage++; coveQuip(m, rnd(['Can’t catch me!', 'Too slow!', 'Ha-HA!', 'My treasure!', 'Shoo! SHOO!']));
      }
      m.throwT -= dt; if (m.throwT <= 0 && !m.hop) { coveThrowPie(m); m.throwT = 1.4 + Math.random() * 0.7; }
    } else if (!m.final && !m.hop && Math.abs(P.x - m.x) < 330 && P.y <= 320) { m.final = true; coveSquawkScene(); }
  },
  hazards: () => [
    patrol(300, 820, 560, 55, (c, t) => drawCrab(c, t, 1, '#ef6a4a')), patrol(2010, 2170, 560, 70, (c, t) => drawCrab(c, t, 1.2, '#d9583a')),
    coveGeyser(1290), coveGeyser(2290, 1.6),
  ],
  actors: [
    { name: 'Giant Clam', x: 1000, y: 560, w: 150, h: 80, talk() { say([[null, 'A giant clam, slowly opening and closing like it’s breathing. Something rosy glints inside when it opens.'], ['me', 'If I time it right, I could reach in while it’s open…']]); } },
    { name: 'Old Anchor', x: 1760, y: 560, w: 150, h: 180, hint: 'Look at: Old Anchor', talk() {
      if (F('cove_anchor')) { say([[null, 'The anchor lies where you dragged it. Whoever hid things under it didn’t count on a grappling hook.']]); return; }
      say([[null, 'A huge rusty anchor, half sunk in the mud. Something brassy glints in the mud underneath it.'], ['me', 'It weighs a ton. Literally. I’d need to hook it and pull from a distance.']]);
    }, use(id) {
      if (id === 'cove_grapple') {
        if (F('cove_anchor')) { say([['me', 'It’s already moved.']]); return true; }
        say([[null, 'You whirl the grappling hook over your head and fling it. CLONK. It catches the anchor ring.'], ['me', 'Heave… HO!'], () => { setF('cove_anchor'); coveAnchorT = 0; sfx('scrape'); shake(5, 0.6); }, { wait: 1.3 }, [null, 'The anchor grinds out of the mud. Underneath, half buried, is a brass gear!'],
          ...(coveV3() ? [() => { take('cove_grapple'); sfx('crack'); setF('cove_snap'); }, [null, 'TWANG! The old rope snaps, and the iron hook stays stuck fast in the anchor ring.'], ['me', 'So much for my homemade grapple. Good thing it lasted one pull.']] : [])]);
        return true;
      }
      if (id === 'cove_rope') { say([['me', 'Rope alone just flops off it. I need something to hook on with.']]); return true; }
      if (id === 'cove_hook') { say([['me', 'I can’t lift it with a hook in my hand. I need to tie it to something and pull.']]); return true; }
      return false;
    } },
    { name: 'Dig Site Sign', x: 1560, y: 560, w: 90, h: 90, read: { title: 'A sign stuck in the mud', style: 'sign', text: '*PRIVATE DIG SITE*\nProperty of M. Muckle, Esq.\nNo peeking. No digging. No asking what I’m digging for.\n(It is NOT treasure.)' } },
    { name: 'Lady Pinchworth', x: 2545, y: 560, w: 130, h: 110, voice: 1.2, draw(c, t) { coveCrabLady(c, t, F('cove_pinch_home')); }, talk() { covePinchTalk(); }, use(id) {
      if (id === 'cove_teapot') {
        take('cove_teapot'); setF('cove_pinch_home');
        say([['Lady Pinchworth', 'Is that… porcelain? With a SPOUT? Oh my claws. It’s DIVINE.', { mood: 'wow' }], [null, 'Lady Pinchworth wriggles out of her old shell and backs into the teapot with a satisfied clink.'], () => { sfx('whistle'); burst(2560, 500, ['#62c6c9', '#fff'], 14); }, ['Lady Pinchworth', 'It whistles! I am a kettle now. A DUCHESS kettle.', { mood: 'happy' }], ['Lady Pinchworth', 'A deal is a deal. The ship is yours to explore. And take these coins. I was keeping them safe in my old shell.'], () => addCoins(25, 2545, 450), ['Lady Pinchworth', 'Do bring a light. It’s darker in there than the inside of a whale. I’ve checked.']]);
        return true;
      }
      if (id === 'cove_sardine') { say([['Lady Pinchworth', 'A SARDINE? Do I look like a common gull? Hmph.', { mood: 'angry' }]]); return true; }
      return false;
    } },
    { name: 'Hole in the hull', x: 2655, y: 560, w: 90, h: 100, hint: 'Go into the shipwreck', door: 'cove_wreck', spawn: { x: 120, y: 460 }, lock: () => !F('cove_pinch_home') ? 'Lady Pinchworth is sitting right in the doorway. She doesn’t look like she’s moving.' : !has('cove_lantern') ? 'It’s pitch black in there. You’d need a lantern.' : null },
    { name: 'Mortimer Muckle', x: 1700, y: 560, look: { ...COVE_LOOK.muckle }, voice: 0.9, cond: () => F('cove_flee') && !coveTide(), talk(a) {
      if (a.stuck && coveV3() && !F('cove_confess')) { say([['Mortimer Muckle', 'You want to know about the auctioneer, don’t you?'], ...coveConfession()]); return; }
      if (a.stuck) { say([['Mortimer Muckle', rnd(['Psst. Want to buy a boot? Slightly used. By me. Right now.', 'The auctioneer paid me in brass. Brass! Who pays in BRASS?', 'If anyone asks, I’m a very tall clam.', 'The mud is in my socks. The mud is in my SOUL.'])]]); return; }
      say([['Mortimer Muckle', 'Stay back! These pies are made of one hundred percent organic MUD!', { mood: 'angry' }]]);
    } },
    { name: 'Admiral Squawk', x: 2560, y: -60, w: 60, h: 40, passive: true, cond: () => !!coveSwoop && coveSwoop.t < 4.2, draw(c, t, a) { c.scale(a.f || 1, 1); c.save(); c.scale(1.7, 1.7); drawGull(c, t * 1.5); c.restore(); c.beginPath(); c.moveTo(-2, -12); c.lineTo(22, -12); c.lineTo(18, -22); c.lineTo(2, -22); c.closePath(); fs(c, '#2f5f9a', 2); if (a.carry) { c.save(); c.translate(6, 22); rr(c, -14, -6, 28, 6, 2); fs(c, '#4a3a2a', 2); rr(c, -9, -30, 18, 26, 2); fs(c, '#4a3a2a', 2); c.restore(); } } },
  ],
  pickups: [
    { key: 'secret_cove_pearl', item: 'cove_pearl', secret: true, x: 1000, y: 540, cond: () => coveClamOpen() },
    { key: 'cove_gear_mid_p', item: 'cove_gear_mid', x: 1760, y: 534, cond: () => F('cove_anchor') && coveAnchorT > 0.8, onGet() { say([[null, 'The Middle Gear! Two down. Wait, it smells like seaweed. Two down, one smelly.']]); } },
    { key: 'cove_gear_big_p', item: 'cove_gear_big', x: 2975, y: 372, cond: () => F('cove_gear_drop'), onGet() { say([['me', 'The Great Tide Gear! That’s all three!'], [null, 'Now climb the clocktower and put the clock back together.']]); } },
    { key: 'cove_sr0', coin: 2, x: 525, y: 420 }, { key: 'cove_sr1', coin: 2, x: 565, y: 420 }, { key: 'cove_sr2', coin: 2, x: 720, y: 318 }, { key: 'cove_sr3', coin: 2, x: 760, y: 318 },
    { key: 'cove_sn0', coin: 2, x: 2945, y: 160 }, { key: 'cove_sn1', coin: 2, x: 2980, y: 160 },
    { key: 'cove_sm0', coin: 2, x: 3195, y: 278 }, { key: 'cove_sm1', coin: 2, x: 3235, y: 278 }, { key: 'cove_sd0', coin: 2, x: 3260, y: 370 },
  ],
};
function coveRockfall(x, floorY, period, ph) {
  // a pebble shower from the cliff: a shadow warns you, then a rock drops
  return hazard({ update() { const k = (T + ph) % period; this.k = k; this.y = k < 0.7 ? -80 : Math.min(floorY, -80 + 0.5 * 2100 * (k - 0.7) ** 2); if (this.y > -60 && this.y < floorY - 4 && hitCircle(x, this.y - 14, 16)) hurt(x, 0.9); if (this.y >= floorY && !this.hit) { this.hit = true; burst(x, floorY, ['#9a8f86', '#c9b896'], 8); } if (k < 0.7) this.hit = false; },
    draw(c) { const k = this.k || 0; if (k < 1.6) { c.fillStyle = `rgba(20,10,40,${k < 0.7 ? 0.12 + k * 0.2 : 0.3})`; ell(c, x, floorY, 18, 4); c.fill(); } if (this.y > -70 && this.y < floorY) { c.save(); c.translate(x, this.y); c.rotate(k * 6); rock(c, -16, 4, 32, 28, '#9a8f86'); c.restore(); } } });
}
function coveGeyser(x, ph = 0) {
  return hazard({ x, h: 0, update(dt) {
    const k = (T + ph) % 3.4; this.h = k > 2.4 ? Math.sin((k - 2.4) / 1.0 * Math.PI) * 210 : 0; this.pre = k > 1.6 && k <= 2.4;
    if (this.h > 20) for (let y = 560; y > 560 - this.h; y -= 30) if (hitCircle(x, y, 22)) { hurt(x, 1); break; }
  }, draw(c) {
    c.fillStyle = '#4a3a28'; ell(c, x, 566, 36, 8); c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
    if (this.pre) { for (let i = 0; i < 3; i++) { c.fillStyle = 'rgba(120,90,60,.9)'; circ(c, x - 14 + i * 14, 556 - ((T * 60 + i * 9) % 18), 4); c.fill(); } }
    if (this.h > 2) { c.fillStyle = '#7a5a3a'; c.beginPath(); c.moveTo(x - 16, 566); c.quadraticCurveTo(x - 24, 566 - this.h * 0.6, x - 6, 566 - this.h); c.lineTo(x + 6, 566 - this.h); c.quadraticCurveTo(x + 24, 566 - this.h * 0.6, x + 16, 566); c.closePath(); fs(c, '#7a5a3a', 2.5); for (let i = 0; i < 4; i++) { circ(c, x + Math.sin(T * 9 + i) * 20, 566 - this.h - 6 + i * 5, 7 - i); fs(c, '#8a6a48', 2); } }
  } });
}
function covePinchTalk() {
  const L = 'Lady Pinchworth';
  if (F('cove_pinch_home')) { say([[L, rnd(['Do you like my new home? I’ve named it Whistlestone Manor.', 'Wheeeee — oh, pardon me. That was the teapot.', 'Mind the crabs in the hold. Distant cousins. Terribly rude.'])]]); return; }
  if (F('cove_pinch_met')) { say([[L, 'Still no shell? I require something grand. Round. Roomy. Perhaps with a spout, for ventilation. Shoo, shoo, go look!']]); return; }
  say([
    [L, 'Halt! Who goes there? State your business, and kindly stop dripping on my seabed.'],
    [L, 'I am Lady Pinchworth, Duchess of the Deep, Countess of the Crevice, Keeper of This Particular Hole.', { mood: 'smug' }],
    { choices: [
      ['Can I get past you into the ship?', [[L, 'Into my HOUSE? Certainly not. Not until I find a new one.']]],
      ['Why so grumpy?', [[L, 'Look at this shell! It fit fine when the sea was here. Now it pinches. I pinch. EVERYTHING pinches.', { mood: 'sad' }]]],
    ] },
    [L, 'I require a new shell. Something grand. Round, roomy, with a fine view. Perhaps a spout, for ventilation.'],
    ['me', 'A… spout?'],
    [L, 'Fashion, darling. Bring me something worthy and the old ship is yours to poke about in.'],
    () => setF('cove_pinch_met'),
  ]);
}

// ============================================================
// HOLD OF THE MERRY MARGERY — dark, needs the lantern
// ============================================================
function coveHoldArt(c) {
  // curved hull planking, darker toward the keel and the deck above
  covePlanks(c, 0, 0, 1800, 470, '#4e3428', { pw: 22, seed: 61, joint: 220, weather: 0.5 });
  c.fillStyle = vgrad(c, 0, 470, ['rgba(10,5,10,.55)', 'rgba(10,5,10,0)', 'rgba(10,5,10,0)', 'rgba(10,5,10,.4)']); c.fillRect(0, 0, 1800, 470);
  c.fillStyle = 'rgba(70,130,80,.32)'; for (let x = 0; x < 1800; x += 24) c.fillRect(x, 396 + hash(x) * 40, 16, 70);
  // the deck overhead, cracked where daylight leaks in
  covePlanks(c, 0, 0, 1800, 26, '#3a2620', { pw: 13, seed: 4, joint: 140 }); c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(0, 26, 1800, 8);
  for (const x of [250, 760, 1130]) { c.fillStyle = '#fff0c0'; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 26, 0); c.lineTo(x + 20, 26); c.lineTo(x + 6, 26); c.closePath(); c.fill(); for (const [dx, a] of [[-4, -0.4], [28, 0.5]]) { c.save(); c.translate(x + dx, 22); c.rotate(a); rr(c, -3, 0, 8, 26, 2); fs(c, '#4a3226', 1.5); c.restore(); } }
  // ribs with knees, barnacles and hanging weed
  for (let x = 60; x < 1440; x += 170) {
    c.beginPath(); c.moveTo(x, 460); c.quadraticCurveTo(x - 30, 200, x + 20, 0); c.lineWidth = 24; c.strokeStyle = '#1a1010'; c.stroke(); c.lineWidth = 17; c.strokeStyle = '#6a4a3a'; c.stroke(); c.lineWidth = 3; c.strokeStyle = 'rgba(255,220,180,.18)'; c.beginPath(); c.moveTo(x - 5, 460); c.quadraticCurveTo(x - 35, 200, x + 15, 0); c.stroke();
    c.beginPath(); c.moveTo(x + 4, 460); c.lineTo(x + 50, 460); c.quadraticCurveTo(x + 14, 450, x - 6, 410); c.closePath(); fs(c, '#5a3e30', 2);
    for (let i = 0; i < 7; i++) { c.fillStyle = '#d8d0bc'; circ(c, x - 12 + hash(x + i) * 16, 340 + hash(x * 3 + i) * 100, 1.8 + hash(i) * 1.5); c.fill(); }
    for (let i = 0; i < 4; i++) { const sx = x + 40 + i * 22; c.strokeStyle = ['#3f7f44', '#4f8e4a'][i % 2]; c.lineWidth = 3; c.beginPath(); c.moveTo(sx, 30); c.bezierCurveTo(sx + 6, 60, sx - 6, 80, sx + 2, 90 + hash(sx) * 50); c.stroke(); }
  }
  // the breach you came in through, bright seabed beyond
  const br = () => { c.beginPath(); c.moveTo(40, 460); c.lineTo(46, 340); c.lineTo(70, 334); c.lineTo(90, 320); c.lineTo(112, 336); c.lineTo(140, 350); c.lineTo(150, 460); c.closePath(); };
  br(); c.save(); c.clip(); c.fillStyle = vgrad(c, 320, 460, ['#9ed4f0', '#f6e6c4', '#c9a878']); c.fillRect(40, 320, 112, 140); c.fillStyle = '#b8946a'; c.fillRect(40, 420, 112, 40); c.restore(); br(); c.lineWidth = 3; c.strokeStyle = '#1a1010'; c.stroke();
  for (const [sx, sy, a] of [[46, 340, -2.4], [90, 320, -1.6], [140, 350, -0.7], [70, 334, -2]]) { c.save(); c.translate(sx, sy); c.rotate(a); c.beginPath(); c.moveTo(0, -4); c.lineTo(16, 0); c.lineTo(0, 4); c.closePath(); fs(c, '#6a4a3a', 1.5); c.restore(); }
  // cargo: barrels, crates, sacks, rope, nets
  coveBarrel(c, 260, 460, '#7a5236'); coveBarrel(c, 296, 460, '#6a4a30'); coveBarrel(c, 278, 416, '#7a5236');
  coveCrate(c, 875, 460, 50, 50, { col: '#9a6a42', label: 'RUM?' }); coveCrate(c, 928, 460, 44, 44, { col: '#8a5a3a' }); coveCrate(c, 895, 410, 40, 36, { col: '#9a6a42', noX: true });
  for (const [x, col] of [[1010, '#c9b48a'], [1046, '#b8a47a']]) { c.beginPath(); c.moveTo(x - 18, 460); c.quadraticCurveTo(x - 22, 430, x - 8, 420); c.lineTo(x + 8, 420); c.quadraticCurveTo(x + 22, 430, x + 18, 460); c.closePath(); fs(c, col, 2); c.lineWidth = 2; c.strokeStyle = '#6a4a2a'; c.beginPath(); c.moveTo(x - 8, 424); c.lineTo(x + 8, 424); c.stroke(); }
  coveCoil(c, 340, 460, 15); coveCoil(c, 1340, 460, 17);
  for (let x = 480; x <= 540; x += 60) { c.lineWidth = 4; c.strokeStyle = '#4a4458'; c.beginPath(); c.arc(x, 66, 5, Math.PI, 0); c.stroke(); }
  c.strokeStyle = 'rgba(210,190,150,.6)'; c.lineWidth = 1.2; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(480 + i * 12, 66); c.quadraticCurveTo(486 + i * 12, 120, 476 + i * 14, 170); c.stroke(); } for (let y = 76; y < 170; y += 12) { c.beginPath(); c.moveTo(478, y); c.quadraticCurveTo(510, y + 8, 544, y); c.stroke(); }
  c.save(); c.translate(1290, 460); c.rotate(-0.15); c.lineWidth = 7; c.strokeStyle = '#1a1010'; circ(c, 0, -50, 34); c.stroke(); c.lineWidth = 4; c.strokeStyle = '#8a5a3a'; c.stroke(); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; c.beginPath(); c.moveTo(Math.cos(a) * 8, -50 + Math.sin(a) * 8); c.lineTo(Math.cos(a) * 46, -50 + Math.sin(a) * 46); c.lineWidth = 6; c.strokeStyle = '#1a1010'; c.stroke(); c.lineWidth = 3.5; c.strokeStyle = '#8a5a3a'; c.stroke(); } circ(c, 0, -50, 9); fs(c, '#a07a50', 2); c.restore();
  for (const x of [470, 1210]) { c.lineWidth = 2; c.strokeStyle = '#3a3350'; c.beginPath(); c.moveTo(x, 26); c.lineTo(x, 60); c.stroke(); coveLantern(c, x, 90, false); }
  // the captain's cabin: panelling, map, hat, desk, chest and the painting
  covePlanks(c, 1440, 40, 360, 420, '#5a3a2c', { pw: 26, vert: true, seed: 33, joint: 999 });
  coveWainscot(c, 1440, 1800, 330, 460, '#6a4532', '#8a5a3a');
  rr(c, 1436, 40, 14, 420, 3); fs(c, '#3a2620', 2.5); rr(c, 1440, 40, 360, 12, 2); fs(c, '#3a2620', 2);
  c.save(); c.translate(1520, 160); c.rotate(-0.04); rr(c, -58, -44, 116, 84, 3); fs(c, '#e8d6a8', 2); c.strokeStyle = 'rgba(120,80,40,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-40, 10); c.bezierCurveTo(-20, -30, 10, 30, 36, -16); c.stroke(); c.setLineDash([3, 4]); c.beginPath(); c.moveTo(-44, -26); c.quadraticCurveTo(0, -36, 30, -4); c.stroke(); c.setLineDash([]); c.fillStyle = '#c0504a'; c.font = '800 14px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('✕', 30, 0); c.fillStyle = 'rgba(120,80,40,.7)'; star(c, -38, 22, 8, 3); c.fill(); for (const [px, py] of [[-56, -42], [56, -42]]) { c.fillStyle = '#c9a24a'; circ(c, px, py, 3); c.fill(); } c.restore();
  rr(c, 1606, 140, 8, 8, 2); fs(c, '#c9a24a', 1.5); c.beginPath(); c.moveTo(1586, 172); c.quadraticCurveTo(1610, 140, 1634, 172); c.closePath(); fs(c, '#2a2a3a', 2); rr(c, 1584, 168, 52, 7, 3); fs(c, '#2a2a3a', 1.8); c.fillStyle = '#ffd25a'; star(c, 1610, 160, 5, 2); c.fill();
  // desk with the log
  rr(c, 1450, 400, 140, 60, 4); fs(c, '#7a4a35'); covePlanks(c, 1454, 404, 132, 52, '#7a4a35', { pw: 13, seed: 41, joint: 999 }); rr(c, 1500, 418, 40, 26, 3); c.lineWidth = 1.5; c.strokeStyle = 'rgba(30,15,10,.5)'; c.stroke(); circ(c, 1520, 431, 3); fs(c, '#c9a24a', 1);
  rr(c, 1444, 392, 152, 12, 3); fs(c, '#8a5a3a');
  rr(c, 1490, 376, 40, 18, 2); fs(c, '#fdf3d8', 2); c.strokeStyle = 'rgba(60,40,30,.5)'; c.lineWidth = 1; c.beginPath(); c.moveTo(1510, 377); c.lineTo(1510, 393); c.stroke(); for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(1494, 381 + i * 4); c.lineTo(1506, 381 + i * 4); c.moveTo(1514, 381 + i * 4); c.lineTo(1526, 381 + i * 4); c.stroke(); }
  rr(c, 1548, 382, 12, 12, 3); fs(c, '#2a2a3a', 1.5); c.lineWidth = 1.5; c.strokeStyle = '#f3ead6'; c.beginPath(); c.moveTo(1554, 382); c.quadraticCurveTo(1566, 362, 1572, 352); c.stroke();
  // the captain's sea chest
  c.fillStyle = 'rgba(0,0,0,.35)'; ell(c, 1690, 462, 58, 6); c.fill();
  rr(c, 1640, 412, 100, 48, 4); fs(c, '#7a4a30'); covePlanks(c, 1642, 414, 96, 44, '#7a4a30', { pw: 11, seed: 19, joint: 999 });
  c.beginPath(); c.moveTo(1638, 414); c.quadraticCurveTo(1690, 386, 1742, 414); c.closePath(); fs(c, '#8a5a3a', 2.5);
  for (const bx of [1652, 1722]) { rr(c, bx, 396, 8, 64, 2); fs(c, '#c9a24a', 1.8); }
  rr(c, 1672, 418, 36, 26, 4); fs(c, '#c9a24a', 2); for (let i = 0; i < 3; i++) { circ(c, 1680 + i * 10, 431, 3.6); fs(c, '#fff3d6', 1.2); }
  // painting of the ship in her glory (the frame of the clue)
  rr(c, 1632, 142, 156, 116, 6); fs(c, '#a07a2a', 3); rr(c, 1640, 150, 140, 100, 4); fs(c, '#c9a24a', 4);
  for (const [px, py] of [[1640, 150], [1780, 150], [1640, 250], [1780, 250]]) { circ(c, px, py, 6); fs(c, '#e0b04e', 2); }
  rr(c, 1650, 160, 120, 80, 2); fs(c, '#8fd0f0', 2); c.save(); rr(c, 1650, 160, 120, 80, 2); c.clip(); c.fillStyle = vgrad(c, 160, 240, ['#8fd0f0', '#cfeefa']); c.fillRect(1650, 160, 120, 60); c.fillStyle = '#3c8fc0'; c.fillRect(1650, 226, 120, 14); c.restore();
  c.save(); c.translate(1710, 228); c.scale(0.14, 0.14); coveMiniShip(c); c.restore();
  rr(c, 1690, 262, 40, 8, 2); fs(c, '#e0b04e', 1.5);
}
SCENES.cove_wreck = {
  id: 'cove_wreck', island: 'cove', name: 'Hold of the Merry Margery', w: 1800, h: 540, ground: 'floor',
  grounds: [[0, 1800, 460]],
  dark: true, darkColor: 'rgba(6,8,22,.9)',
  get playerLight() { return has('cove_lantern') ? 300 : 110; },
  lights: () => [[700, 120, 90], [1240, 100, 80], [1600, 300, 130], [380, 200, 70], [290, 450, 90], [800, 450, 80], [1170, 450, 80], [100, 400, 120], [1700, 220, 90]],
  plats: [
    { x: 380, y: 352, w: 130, s: 'wood' }, { x: 580, y: 250, w: 150, s: 'wood' },
    { x: 820, y: 330, w: 110, s: 'crumble', crumble: 0.6 }, { x: 1000, y: 240, w: 300, s: 'wood' }, { x: 1340, y: 150, w: 90, s: 'shelf' },
  ],
  bg(c) { coveInteriorBg(c, '#140e14'); },
  back(c) {
    coveTiles(c, 'hold', 0, 0, 1800, 470, coveHoldArt, 900, 470);
    // jellyfish glowing in their jars
    for (const [x, y] of [[700, 120], [1240, 100], [380, 200]]) {
      const p = 0.75 + Math.sin(T * 2 + x) * 0.25, bob = Math.sin(T * 1.5 + x) * 3;
      const rg = c.createRadialGradient(x, y, 0, x, y, 60); rg.addColorStop(0, `rgba(214,168,255,${0.45 * p})`); rg.addColorStop(1, 'rgba(214,168,255,0)'); c.fillStyle = rg; circ(c, x, y, 60); c.fill();
      c.fillStyle = '#e6c4ff'; c.beginPath(); c.arc(x, y + bob, 10, Math.PI, 0); c.quadraticCurveTo(x + 6, y + 3 + bob, x, y + 2 + bob); c.quadraticCurveTo(x - 6, y + 3 + bob, x - 10, y + bob); c.fill();
      c.strokeStyle = '#d6a8ff'; c.lineWidth = 2; for (let k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(x + k * 5, y + 2 + bob); c.quadraticCurveTo(x + k * 5 + Math.sin(T * 3 + k) * 3, y + 10 + bob, x + k * 5, y + 16); c.stroke(); }
      rr(c, x - 16, y - 20, 32, 40, 8); fs(c, 'rgba(200,240,255,.28)', 2); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(x - 11, y - 14, 3, 24); rr(c, x - 18, y - 24, 36, 6, 2); fs(c, '#8a6a3a', 1.5);
    }
    // hammocks swaying
    for (const [x1, x2, y] of [[560, 760, 140], [1080, 1300, 120]]) { const sw = Math.sin(T * 0.9 + x1) * 6; c.strokeStyle = '#c9a26a'; c.lineWidth = 3; c.beginPath(); c.moveTo(x1, y); c.quadraticCurveTo((x1 + x2) / 2 + sw, y + 60, x2, y); c.stroke(); c.beginPath(); c.moveTo(x1, y); c.quadraticCurveTo((x1 + x2) / 2 + sw, y + 40, x2, y); c.quadraticCurveTo((x1 + x2) / 2 + sw, y + 62, x1, y); c.fillStyle = 'rgba(232,220,190,.8)'; c.fill(); c.strokeStyle = 'rgba(120,90,60,.5)'; c.lineWidth = 1; for (let i = 1; i < 6; i++) { const u = i / 6; c.beginPath(); c.moveTo(lerp(x1, x2, u), y + 4); c.lineTo(lerp(x1, x2, u) + sw * 0.5, y + 44 - Math.abs(u - 0.5) * 30); c.stroke(); } }
    coveLantern(c, 1600, 290, true);
    // water seeping in and dripping from the planks
    for (const x of [330, 610, 980, 1420]) { const k = (T * 0.7 + hash(x)) % 1; c.fillStyle = `rgba(160,220,250,${0.8 - k * 0.6})`; ell(c, x, 30 + k * 420, 1.6, 3); c.fill(); }
  },
  mid(c) {
    coveTiles(c, 'holdfloor', 0, 456, 1800, 84, (cc) => {
      covePlanks(cc, 0, 460, 1800, 80, '#5a3a2a', { pw: 16, seed: 77, joint: 180, weather: 0.3 });
      for (const [x, w] of [[220, 120], [700, 90], [1120, 140]]) { cc.fillStyle = 'rgba(20,30,40,.45)'; ell(cc, x, 474, w + 4, 8); cc.fill(); const g = cc.createLinearGradient(0, 466, 0, 482); g.addColorStop(0, 'rgba(140,200,230,.55)'); g.addColorStop(1, 'rgba(60,110,150,.4)'); cc.fillStyle = g; ell(cc, x, 474, w, 6); cc.fill(); }
      cc.strokeStyle = INK; cc.lineWidth = 2.5; cc.beginPath(); cc.moveTo(0, 460); cc.lineTo(1800, 460); cc.stroke();
    }, 900, 84);
    for (const [x, w] of [[220, 120], [700, 90], [1120, 140]]) { const k = (T * 0.4 + hash(x)) % 1; c.strokeStyle = `rgba(200,240,255,${0.5 * (1 - k)})`; c.lineWidth = 1.2; ell(c, x + w * 0.3, 474, 3 + k * w * 0.5, 1 + k * 4); c.stroke(); }
  },
  front(c) {
    // a fat beam in front of the secret shelf
    c.save(); c.translate(1385, 0); c.rotate(0.08); rr(c, -34, -20, 68, 220, 8); fs(c, '#4a3226', 3); c.save(); rr(c, -34, -20, 68, 220, 8); c.clip(); covePlanks(c, -34, -20, 68, 220, '#4a3226', { pw: 17, vert: true, seed: 8, joint: 999 }); c.restore();
    for (const y of [40, 150]) { rr(c, -36, y, 72, 10, 2); fs(c, '#3a3350', 2); for (const bx of [-24, 0, 24]) { c.fillStyle = '#6a6478'; circ(c, bx, y + 5, 2.2); c.fill(); } }
    c.strokeStyle = 'rgba(70,130,70,.85)'; c.lineWidth = 4; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-30 + i * 18, 196); c.quadraticCurveTo(-26 + i * 18 + Math.sin(T * 1.3 + i) * 4, 214, -30 + i * 18, 232 + i * 6); c.stroke(); }
    c.restore();
  },
  fx(c) {
    // god rays falling through the cracked deck above, with drifting motes
    c.save(); c.globalCompositeOperation = 'screen';
    for (const [wx, sk] of [[250, 0], [760, 1], [1130, 2], [70, 3]]) {
      const x = wx - cam.x, y0 = -cam.y, fl = 0.8 + Math.sin(T * 0.7 + sk) * 0.2;
      if (x < -200 || x > W + 100) continue;
      if (sk === 3) coveShaft(c, x - 10, 320 - cam.y, 80, x + 200, 460 - cam.y, 140, 0.32 * fl, '255,232,170');
      else coveShaft(c, x, y0, 26, x + 70, 460 - cam.y, 110, 0.36 * fl, '255,236,180');
      coveMotes(c, x + 10, y0 + 40, 110, 400, 10, '255,240,200', sk * 11);
    }
    c.restore();
  },
  actors: [
    { name: 'Exit', door: 'cove_seabed', spawn: { x: 2655, y: 560 }, x: 95, y: 460, w: 90, h: 130 },
    { name: 'Captain’s Log', x: 1510, y: 400, w: 60, h: 40, read: { title: 'Log of Captain Maud Barnacle', style: 'book', text: 'Ran aground in the Great Fog. All hands safe, thanks to the bells of Tidewhistle ringing us home.\nI’ve locked my good brass compass in my sea chest for my grandson, little Barnaby. He’ll want it someday.\nI set the chest’s lock to the ship herself, so I’d never forget it:\n*first, her round eyes.* *Then, her tall trees.* *Then, her sleeping thunder.*\nCount them from outside, as any sailor would.' } },
    { name: 'Painting of the Merry Margery', x: 1710, y: 252, w: 140, h: 110, read: { title: 'The Merry Margery, in her glory', style: 'paper', text: 'A painting of the ship sailing proud. Under it, a little brass plate: “For Maud, from the crew.”', w: 440, h: 220, draw(c, w, h) { c.fillStyle = vgrad(c, 0, h, ['#8fd0f0', '#ffe6c2']); c.fillRect(0, 0, w, h); coveWater(c, 0, w, 160, h); c.save(); c.translate(w / 2, 176); c.scale(0.42, 0.42); coveMiniShip(c); c.restore(); } } },
    { name: 'Captain’s Chest', x: 1690, y: 460, w: 110, h: 80, puzzle: () => coveChestPuzzle() },
  ],
  hazards: () => [patrol(440, 820, 460, 70, (c, t) => drawCrab(c, t, 1, '#c95a6a')), dropper(1160, 40, 430, 1.4, (c) => { c.beginPath(); c.moveTo(0, -12); c.quadraticCurveTo(10, 4, 0, 10); c.quadraticCurveTo(-10, 4, 0, -12); fs(c, '#9fe3ff', 2); })],
  pickups: [
    ...coveCoinRow('cove_wk', 400, 320, 3, 40), ...coveCoinRow('cove_wh', 600, 218, 3, 50), ...coveCoinRow('cove_wb', 1040, 208, 4, 60),
    { key: 'secret_cove_doubloon', item: 'cove_doubloon', secret: true, x: 1385, y: 116 },
  ],
};
function coveMiniShip(c) {
  // the Merry Margery: 5 portholes, 3 masts, 2 cannons (used in the painting)
  c.beginPath(); c.moveTo(-300, -80); c.lineTo(300, -90); c.quadraticCurveTo(300, 20, 230, 40); c.lineTo(-240, 40); c.quadraticCurveTo(-300, 0, -300, -80); c.closePath(); fs(c, '#6a4a3a', 8);
  for (let i = 0; i < 5; i++) { circ(c, -180 + i * 90, -40, 18); fs(c, '#e0b04e', 7); }
  for (const x of [-130, 130]) { rr(c, x - 10, -2, 70, 26, 10); fs(c, '#3a3350', 7); }
  for (const [x, h] of [[-160, 380], [20, 460], [190, 360]]) { rr(c, x - 10, -80 - h, 20, h, 4); fs(c, '#8a6040', 7); c.beginPath(); c.moveTo(x + 12, -60 - h); c.quadraticCurveTo(x + 150, -40 - h * 0.6, x + 12, -100); c.closePath(); fs(c, '#fff8ea', 7); }
}

// ============================================================
// MARKET ROW
// ============================================================
function coveShopFront(c, x, w, top, wall, trim, label) {
  rr(c, x, top, w, 460 - top, 3); fs(c, wall);
  c.save(); rr(c, x, top, w, 460 - top, 3); c.clip(); c.strokeStyle = shade(wall, -0.1); c.lineWidth = 2; for (let y = top + 18; y < 460; y += 18) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke(); } c.restore(); rr(c, x, top, w, 460 - top, 3); fs(c, null);
  rr(c, x - 8, top - 10, w + 16, 16, 4); fs(c, trim);
  if (label) { c.font = '800 18px Sniglet, Nunito, sans-serif'; const tw = c.measureText(label).width + 30; rr(c, x + w / 2 - tw / 2, top + 14, tw, 32, 8); fs(c, '#fff3d6'); c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(label, x + w / 2, top + 31); }
}
// a storybook townhouse; returns the chimney top for smoke
function coveHouse(c, x, gy, w, h, wall, roof, o = {}) {
  const rh = o.roofH || 50, seed = o.seed || x;
  c.fillStyle = 'rgba(30,20,50,.18)'; ell(c, x + w / 2, gy, w * 0.6, 5); c.fill();
  const chx = x + w * (o.chimX ?? 0.74), chTop = gy - h - rh * 0.78 - 16;
  if (o.chim !== false) { coveStones(c, chx - 10, chTop, 22, rh, '#b9644e', { bw: 11, bh: 6, r: 1, seed }); rr(c, chx - 10, chTop, 22, rh, 1); c.lineWidth = 2; c.strokeStyle = '#3a1a1a'; c.stroke(); rr(c, chx - 13, chTop - 6, 28, 7, 2); fs(c, '#8a4a3a', 2); rr(c, chx - 5, chTop - 12, 6, 7, 1); fs(c, '#6a6478', 1.5); }
  if (o.plaster) covePlaster(c, x, gy - h, w, h, wall, seed); else coveSiding(c, x, gy - h, w, h, wall, 12);
  for (const px of [x, x + w - 6]) { rr(c, px, gy - h, 6, h, 1); fs(c, shade(wall, 0.4), 1.2); }
  c.fillStyle = 'rgba(40,25,60,.25)'; c.fillRect(x, gy - h, w, 9);
  coveStones(c, x - 2, gy - 12, w + 4, 12, '#b8ac98', { bw: 22, bh: 6, r: 2, seed: seed + 1 });
  rr(c, x, gy - h, w, h, 2); c.lineWidth = 2.5; c.strokeStyle = shade(wall, -0.62); c.stroke();
  const roofP = () => { c.beginPath(); c.moveTo(x - 16, gy - h + 4); c.lineTo(x + w / 2, gy - h - rh); c.lineTo(x + w + 16, gy - h + 4); c.closePath(); };
  coveShingles(c, roofP, x - 18, gy - h - rh, x + w + 18, gy - h + 6, roof, { seed, moss: o.moss });
  c.lineWidth = 4; c.strokeStyle = '#fff3d6'; c.beginPath(); c.moveTo(x - 16, gy - h + 4); c.lineTo(x + w / 2, gy - h - rh); c.lineTo(x + w + 16, gy - h + 4); c.stroke();
  c.lineWidth = 1.2; c.strokeStyle = 'rgba(40,30,40,.6)'; c.stroke();
  if (o.attic !== false && rh > 36) { circ(c, x + w / 2, gy - h - rh * 0.42, rh * 0.17); fs(c, '#fff3d6', 2); circ(c, x + w / 2, gy - h - rh * 0.42, rh * 0.11); fs(c, o.lit ? '#ffd98a' : '#7cc0e4', 1.5); }
  const wins = o.windows ?? 2, rows = o.rows || 1, ww = o.ww || 30, wh = o.wh || 32;
  for (let r = 0; r < rows; r++) for (let i = 0; i < wins; i++) {
    const wx = x + (w / (wins + 1)) * (i + 1) - ww / 2, wy = gy - h + 22 + r * (wh + 26);
    if (o.door && r === rows - 1 && Math.abs(wx + ww / 2 - (x + w / 2)) < 36) continue;
    const k = hash(seed + i * 3 + r * 7);
    coveWin(c, wx, wy, ww, wh, { shutter: k > 0.45 ? (o.shutter || shade(roof, -0.1)) : null, box: k > 0.3 ? '#8a5a35' : null, curtain: k > 0.6 ? '#fff8ea' : (k < 0.2 ? '#ffd0d8' : null), lit: o.lit && k > 0.3, bloom: o.bloom });
  }
  if (o.door) coveDoor(c, x + w / 2 - 22, gy, 44, 72, o.doorColor || shade(roof, -0.15), { trim: '#fff3d6' });
  if (o.laundry) { const lx1 = x + w + 2, lx2 = lx1 + o.laundry; coveRope(c, lx1, gy - h + 30, lx2, gy - h + 34, 8, '#e8e0d0', 1.5); }
  return [chx + 1, chTop - 10];
}
const COVE_FOLK = [
  { skin: '#e7b48e', hair: 'bun', hairColor: '#8a5a3a', hat: 'none', shirt: '#e8524a', pattern: 'dots', extra: 'apron', extraColor: '#fff8ea', pants: '#3a3350', body: 'round' },
  { skin: '#7a4e32', hair: 'curly', hairColor: '#2a1a14', hat: 'cap', hatColor: '#2f5f9a', shirt: '#ffd25a', pattern: 'stripe', pants: '#4a7bd8', body: 'small' },
  { skin: '#f2c9a0', hair: 'tuft', hairColor: '#cfd2dc', hat: 'sunhat', hatColor: '#4fb06a', shirt: '#7a5ac8', pattern: 'plain', extra: 'backpack', extraColor: '#c98a3a', pants: '#6a7a4a', beard: '#cfd2dc', body: 'tall' },
];
// little townsfolk strolling along the upper terrace (pure decoration)
function coveStrollers(c, y, x1, x2, n = 3, seed = 0) {
  for (let i = 0; i < n; i++) {
    const span = x2 - x1, sp = 22 + hash(i + seed) * 16, p = (T * sp + hash(i * 3 + seed) * span * 2) % (span * 2), dir = p < span ? 1 : -1, x = x1 + (p < span ? p : span * 2 - p);
    if (!coveVis(x - 40, x + 40)) continue;
    c.save(); c.translate(x, y); c.scale(0.5, 0.5); drawAvatar(c, fullLook(COVE_FOLK[(i + seed) % 3]), { facing: dir, moving: true, walk: T * 7 + i, t: T + i }); c.restore();
  }
}
function coveMktHouses() { const out = []; let x = -80; for (let i = 0; i < 12; i++) { const w = 150 + hash(i * 3.3) * 60, h = 104 + hash(i * 5.1) * 30; out.push([x, w, h, i]); x += w + 34 + hash(i * 7.7) * 40; } return out; }
function coveMarketArt(c, tide, layer) {
  if (layer === 0) {
  const pal = ['#f7c5d0', '#bfe0d8', '#ffe1a0', '#d8c8f0', '#cfe8c0'], roofs = ['#e8524a', '#4a7bd8', '#4fb06a', '#7a5ac8', '#d9822b'];
  for (const [x, w, h, i] of coveMktHouses()) coveHouse(c, x, 304, w, h, pal[i % 5], roofs[(i * 3) % 5], { seed: i * 13 + 1, roofH: 40 + hash(i) * 20, windows: w > 180 ? 3 : 2, laundry: i % 3 === 1 ? 30 : 0, moss: i % 2 });
  c.fillStyle = 'rgba(255,240,220,.22)'; c.fillRect(-80, 120, 2560, 186);
  coveHillside(c, 2400, 296, 3);
  return; }
  // stone stairs climbing to the upper terrace
  for (let i = 0; i < 7; i++) { rr(c, 2232 + i * 18, 440 - i * 19, 60, 20, 2); fs(c, '#d6ccb4', 2); c.fillStyle = 'rgba(40,25,60,.2)'; c.fillRect(2234 + i * 18, 452 - i * 19, 56, 6); }
  coveRope(c, 2236, 400, 2370, 288, -8, '#8a6040', 3);
  // Margo's fish stall
  covePlanks(c, 390, 380, 260, 80, '#a0623d', { pw: 16, seed: 2, joint: 999 }); rr(c, 390, 380, 260, 80, 4); c.lineWidth = 2.5; c.strokeStyle = '#3a2418'; c.stroke();
  rr(c, 384, 370, 272, 16, 3); fs(c, '#cfeeff'); c.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 20; i++) { rr(c, 388 + i * 13.5, 371, 10, 6, 2); c.fill(); }
  for (let i = 0; i < 7; i++) coveFish(c, 410 + i * 34, 366, 0.8, ['#9fb8d0', '#ff8a5b', '#ffd25a'][i % 3], false);
  for (let i = 0; i < 5; i++) { c.save(); c.translate(408 + i * 52, 356); c.rotate(-0.2 + hash(i) * 0.4); c.beginPath(); c.moveTo(-8, 0); c.lineTo(8, 0); c.lineTo(0, -12); c.closePath(); fs(c, '#e8524a', 1.4); c.restore(); }
  for (const x of [400, 640]) { rr(c, x - 4, 330, 8, 50, 2); fs(c, '#8a6040'); }
  c.strokeStyle = INK; c.lineWidth = 2; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(430 + i * 60, 346); c.lineTo(430 + i * 60, 360); c.stroke(); }
  rr(c, 460, 404, 120, 30, 6); fs(c, '#fff3d6'); c.fillStyle = INK; c.font = '800 14px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText('HADDOCK’S FISH', 520, 424);
  for (const [bx, col] of [[352, '#9aa3b8'], [666, '#62a0a0']]) { c.beginPath(); c.moveTo(bx - 16, 430); c.lineTo(bx + 16, 430); c.lineTo(bx + 12, 460); c.lineTo(bx - 12, 460); c.closePath(); fs(c, col, 2); c.fillStyle = '#cfeeff'; ell(c, bx, 431, 15, 3); c.fill(); }
  for (let i = 0; i < 3; i++) { c.strokeStyle = '#4a5a6a'; c.lineWidth = 3; c.beginPath(); c.moveTo(346 + i * 6, 430); c.quadraticCurveTo(340 + i * 8, 414, 350 + i * 6, 404 + i * 3); c.stroke(); }
  rr(c, 610, 392, 30, 24, 2); fs(c, '#2a3a32', 2); c.fillStyle = '#f3f3e6'; c.font = '700 7px Nunito, sans-serif'; c.fillText('COD 2', 625, 402); c.fillText('EEL 3', 625, 411);
  // the bakery
  covePlaster(c, 760, 240, 340, 220, '#ffe1a0', 5);
  for (const tx of [760, 900, 966, 1094]) { rr(c, tx, 240, 8, 220, 1); fs(c, '#a0623d', 1.5); }
  rr(c, 760, 330, 340, 8, 1); fs(c, '#a0623d', 1.5);
  coveStones(c, 758, 440, 344, 20, '#c9bfa9', { bw: 30, bh: 10, r: 2 });
  rr(c, 760, 240, 340, 220, 3); c.lineWidth = 2.5; c.strokeStyle = '#5a3a2a'; c.stroke();
  rr(c, 752, 230, 356, 16, 4); fs(c, '#e8524a');
  c.font = '800 18px Sniglet, Nunito, sans-serif'; { const tw = c.measureText('CRUMB’S BAKERY').width + 30; rr(c, 930 - tw / 2, 254, tw, 32, 8); fs(c, '#fff3d6'); c.fillStyle = '#a0402a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('CRUMB’S BAKERY', 930, 271); }
  const broof = () => { c.beginPath(); c.moveTo(744, 236); c.lineTo(790, 150); c.lineTo(1070, 150); c.lineTo(1116, 236); c.closePath(); };
  coveStones(c, 1010, 70, 34, 76, '#b9644e', { bw: 14, bh: 8, r: 1, seed: 4 }); rr(c, 1010, 70, 34, 76, 2); c.lineWidth = 2.5; c.strokeStyle = '#3a1a1a'; c.stroke(); rr(c, 1005, 64, 44, 9, 2); fs(c, '#8a4a3a', 2);
  coveShingles(c, broof, 740, 148, 1120, 238, '#e8524a', { sw: 18, sh: 12, seed: 9 });
  for (const dx of [820, 960]) { rr(c, dx, 176, 40, 40, 4); fs(c, '#fff3d6', 2); c.beginPath(); c.moveTo(dx - 6, 178); c.lineTo(dx + 20, 160); c.lineTo(dx + 46, 178); c.closePath(); fs(c, '#c84a40', 2); coveWin(c, dx + 8, 184, 24, 24, { lit: true }); }
  rr(c, 846, 138, 218, 14, 3); fs(c, '#a0623d'); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(850, 140, 210, 3);
  const breadIn = (cc, x, y, w, h) => { for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { cc.fillStyle = ['#d9a25a', '#c98a3a', '#e8b86a', '#b8763a'][(i + r) % 4]; ell(cc, x + 8 + i * (w - 12) / 3.4, y + h * (0.55 + r * 0.3), 7, 4.5); cc.fill(); } cc.fillStyle = 'rgba(120,60,20,.35)'; cc.fillRect(x, y + h * 0.68, w, 2); };
  coveWin(c, 790, 290, 60, 56, { lit: true, inside: breadIn, box: '#8a5a35' }); coveWin(c, 1010, 290, 60, 56, { lit: true, inside: breadIn, box: '#8a5a35' });
  coveDoor(c, 904, 460, 56, 92, '#e8524a', { trim: '#fff3d6' });
  rr(c, 1102, 246, 28, 4, 1); fs(c, '#3a3350', 1.2); c.strokeStyle = '#3a3350'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(1108, 250); c.lineTo(1108, 258); c.moveTo(1126, 250); c.lineTo(1126, 258); c.stroke();
  c.save(); c.translate(1117, 272); rr(c, -26, -14, 52, 28, 12); fs(c, '#d9a25a'); c.strokeStyle = '#8a5a35'; c.lineWidth = 2; for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(i * 12 - 4, -8); c.lineTo(i * 12 + 4, 8); c.stroke(); } c.restore();
  // chalkboard, bread basket and bench by the bakery
  c.save(); c.translate(990, 460); rr(c, -18, -46, 36, 40, 3); fs(c, '#2a3a32', 2.5); c.strokeStyle = '#8a5a35'; c.lineWidth = 3; c.beginPath(); c.moveTo(-14, -6); c.lineTo(-20, 0); c.moveTo(14, -6); c.lineTo(20, 0); c.stroke(); c.fillStyle = '#f3f3e6'; c.font = '700 7px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('COG', 0, -32); c.fillText('COOKIES', 0, -23); c.fillStyle = '#ffd25a'; c.fillText('★ 1c ★', 0, -13); c.restore();
  c.beginPath(); c.moveTo(854, 460); c.lineTo(850, 436); c.lineTo(890, 436); c.lineTo(886, 460); c.closePath(); fs(c, '#c98a3a', 2); c.strokeStyle = 'rgba(90,50,20,.5)'; c.lineWidth = 1.2; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(852, 442 + i * 5); c.lineTo(888, 442 + i * 5); c.stroke(); } for (let i = 0; i < 3; i++) { c.save(); c.translate(860 + i * 11, 432); c.rotate(-0.6 + i * 0.4); ell(c, 0, 0, 5, 12); fs(c, '#e8b86a', 1.5); c.restore(); }
  covePlant(c, 776, 460, 0.9, '#ff8fb8'); covePlant(c, 1086, 460, 0.9, '#ffd25a');
  // string lights between bakery and tinker
  coveRope(c, 1100, 238, 1390, 214, 28, '#3a3350', 1.2);
  for (let i = 1; i < 10; i++) { const u = i / 10, x = lerp(1100, 1390, u), y = lerp(238, 214, u) + 28 * 4 * u * (1 - u) * 1.0 + 6; circ(c, x, y, 4); fs(c, ['#ffe9a0', '#ffb0c8', '#bfe9ff'][i % 3], 1.3); }
  // the Tackle & Tinker
  coveSiding(c, 1390, 210, 300, 250, '#bfe0d8', 14);
  for (const tx of [1390, 1684]) { rr(c, tx, 210, 6, 250, 1); fs(c, '#fff8ea', 1.2); }
  coveStones(c, 1388, 440, 304, 20, '#b8ac98', { bw: 30, bh: 10, r: 2, seed: 6 });
  rr(c, 1390, 210, 300, 250, 3); c.lineWidth = 2.5; c.strokeStyle = '#2a3a4a'; c.stroke();
  rr(c, 1382, 200, 316, 16, 4); fs(c, '#2f5f9a');
  for (let x = 1392; x < 1690; x += 14) { c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x, 203, 6, 2); }
  c.font = '800 18px Sniglet, Nunito, sans-serif'; { const tw = c.measureText('TACKLE & TINKER').width + 30; rr(c, 1540 - tw / 2, 224, tw, 32, 8); fs(c, '#fff3d6'); c.fillStyle = '#2f5f9a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('TACKLE & TINKER', 1540, 241); }
  const lures = (cc, x, y, w, h) => { for (let i = 0; i < 4; i++) { cc.strokeStyle = 'rgba(60,60,80,.6)'; cc.lineWidth = 1; cc.beginPath(); cc.moveTo(x + 8 + i * 11, y); cc.lineTo(x + 8 + i * 11, y + 14 + (i % 2) * 6); cc.stroke(); cc.fillStyle = ['#e8524a', '#ffd25a', '#4fb06a', '#ff8fb8'][i]; ell(cc, x + 8 + i * 11, y + 18 + (i % 2) * 6, 3, 5); cc.fill(); } };
  coveWin(c, 1410, 360, 50, 50, { shutter: '#2f5f9a', box: '#5a6a7a', bloom: '#fff8ea' }); coveWin(c, 1620, 360, 50, 50, { shutter: '#2f5f9a', box: '#5a6a7a', bloom: '#ffd25a' });
  coveWin(c, 1420, 268, 34, 40, { curtain: '#ffd25a' }); coveWin(c, 1626, 268, 34, 40, { curtain: '#ffd25a' });
  coveDoor(c, 1512, 460, 56, 92, '#2f5f9a', { trim: '#fff8ea' });
  for (const [bx, by, col] of [[1478, 290, '#e8524a'], [1600, 290, '#ffd25a']]) coveBuoy(c, bx, by, 0.9, col);
  drawLifeRing(c, 1540, 290, 13);
  // fishing rods in a barrel, oars, pots, net by the tinker
  coveBarrel(c, 1700, 460, '#8a5a35', 0.85); for (let i = 0; i < 4; i++) { c.lineWidth = 2; c.strokeStyle = '#5a3a22'; c.beginPath(); c.moveTo(1710 + i * 4, 424); c.lineTo(1700 + i * 12, 300 + i * 10); c.stroke(); }
  coveLobsterPot(c, 1350, 460, 40, 26); coveLobsterPot(c, 1354, 434, 32, 22);
  // a little vegetable cart
  c.save(); c.translate(1770, 460); rr(c, -44, -46, 88, 30, 3); fs(c, '#a0623d', 2); covePlanks(c, -42, -44, 84, 26, '#a0623d', { pw: 9, seed: 7, joint: 999 }); circ(c, -26, -12, 12); fs(c, '#6a4428', 2.5); circ(c, -26, -12, 3); fs(c, '#3a3350', 1); circ(c, 28, -12, 12); fs(c, '#6a4428', 2.5); circ(c, 28, -12, 3); fs(c, '#3a3350', 1); c.lineWidth = 4; c.strokeStyle = '#6a4428'; c.beginPath(); c.moveTo(44, -36); c.lineTo(70, -30); c.stroke();
  for (let i = 0; i < 9; i++) { const k = i % 3; circ(c, -36 + i * 9, -50 - (i % 2) * 5, 6); fs(c, ['#e8524a', '#7cbf62', '#ffb43a'][k], 1.5); } c.restore();
  // bench, lamps, net, crates, barrel
  rr(c, 1170, 420, 120, 10, 3); fs(c, '#8a5a3a'); rr(c, 1176, 430, 8, 30, 2); fs(c, '#6a4428'); rr(c, 1276, 430, 8, 30, 2); fs(c, '#6a4428'); rr(c, 1170, 390, 120, 8, 3); fs(c, '#8a5a3a'); rr(c, 1180, 398, 6, 22, 1); fs(c, '#6a4428', 1.5); rr(c, 1274, 398, 6, 22, 1); fs(c, '#6a4428', 1.5);
  coveStreetLamp(c, 1250, 460, tide); coveStreetLamp(c, 2000, 460, tide);
  coveNet(c, 1820, 1940, 320);
  coveCrate(c, 2128, 460, 46, 46, { label: 'APPLES', fsz: 8 }); coveCrate(c, 2176, 460, 40, 40); coveBarrel(c, 2090, 460);
  for (let i = 0; i < 5; i++) { circ(c, 2136 + i * 8, 412 - (i % 2) * 4, 5); fs(c, '#e8524a', 1.3); }
  if (!tide) coveSign(c, 2050, 460, 'Festival: postponed?', '#f0c070');
  coveSign(c, 2330, 460, 'Clocktower', '#e8c48a', 1);
  for (const px of [300, 700, 1330, 1140]) covePlant(c, px, 460, 0.8, ['#ff8fb8', '#9b7bff', '#ffd25a', '#fff8ea'][px % 4]);
}
SCENES.cove_market = {
  id: 'cove_market', island: 'cove', name: 'Market Row', w: 2400, h: 540, ground: 'cobble',
  grounds: [[0, 2400, 460]],
  exits: { left: { to: 'cove_dock', spawn: { x: 2140, y: 460 } }, right: { to: 'cove_square', spawn: { x: 60, y: 460 } } },
  bg: (c, sc) => coveSky(c, sc),
  plats: [
    { x: 380, y: 330, w: 280, s: 'awning', col: '#62c6c9' },
    { x: 700, y: 228, w: 92, s: 'wood', draw(c, p) { for (const bx of [p.x + 10, p.x + p.w - 22]) { c.beginPath(); c.moveTo(bx, p.y + 12); c.lineTo(bx + 12, p.y + 12); c.lineTo(bx + 12, p.y + 34); c.closePath(); fs(c, '#6a4428', 1.8); } rr(c, p.x, p.y, p.w, 12, 3); fs(c, '#8a5a3a'); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(p.x + 3, p.y + 2, p.w - 6, 2); for (let i = 0; i < 4; i++) { const fx = p.x + 14 + i * 22; for (let k = 0; k < 3; k++) { c.fillStyle = k % 2 ? '#4f9e52' : '#6fbc62'; ell(c, fx - 6 + k * 6, p.y - 3, 4, 3); c.fill(); } circ(c, fx, p.y - 8 + Math.sin(T * 2 + i) * 0.8, 6); fs(c, ['#ff8fb8', '#ffd25a', '#e8524a', '#9b7bff'][i], 2); c.fillStyle = '#fff6c0'; circ(c, fx, p.y - 8, 2); c.fill(); } } },
    { x: 850, y: 140, w: 210, s: 'wood', draw() { } },
    { x: 1400, y: 330, w: 280, s: 'awning', col: '#e8524a' },
  ],
  back(c) {
    const tide = coveTide();
    coveTiles(c, 'mktfar', -80, 40, 2560, 430, (cc) => coveMarketArt(cc, tide, 0), 1000, 430);
    for (const [x, w, h, i] of coveMktHouses()) if (i % 2 === 0 && coveVis(x, x + w)) coveSmoke(c, x + w * 0.74 + 1, 304 - h - (40 + hash(i) * 20) * 0.78 - 26, i, 0.7);
    coveStrollers(c, 318, 60, 700, 2, 0); coveStrollers(c, 318, 1740, 2200, 2, 1);
    coveTiles(c, 'mkt' + (tide ? 1 : 0), -80, 40, 2560, 430, (cc) => coveMarketArt(cc, tide, 1), 1000, 430);
    coveSmoke(c, 1027, 58, 3, 1.1);
    if (tide) { coveBunting(c, 380, 1100, 120, 30, 1); coveBunting(c, 1100, 1900, 120, 30, 3); coveBunting(c, 1900, 2400, 120, 24, 2); }
    else { coveBunting(c, 380, 1100, 120, 30, 1); coveBunting(c, 1100, 1690, 130, 24, 3); c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(1690, 200); c.quadraticCurveTo(1780, 330, 1880, 300); c.stroke(); c.save(); c.translate(1780, 292); c.rotate(Math.sin(T * 2) * 0.2); c.beginPath(); c.moveTo(-10, 0); c.lineTo(10, 4); c.lineTo(-4, 20); c.closePath(); fs(c, '#e8524a', 1.5); c.restore(); }
    c.save(); c.translate(1700, 250); c.lineWidth = 4; c.strokeStyle = '#3a3350'; c.beginPath(); c.moveTo(-10, 0); c.lineTo(40, 0); c.moveTo(30, 0); c.lineTo(30, 14); c.stroke(); gearShape(c, 30, 34, 14, 9, T * 0.5, '#e0b04e'); c.restore();
    covePerchGull(c, 1250, 305, 0.55, 11); covePerchGull(c, 596, 330, 0.5, 12); covePerchGull(c, 1020, 62, 0.45, 13); covePerchGull(c, 1660, 200, 0.5, 14);
  },
  mid(c) { coveTiles(c, 'mktcob', 0, 456, 2400, 84, (cc) => coveCobbles(cc, 0, 460, 2400, 80, 3), 1000, 84); },
  fore(c) {
    const k = 1.32;
    for (let i = -1; i < 6; i++) {
      const sx = i * 640 + 300 - cam.x * k; if (sx < -120 || sx > W + 120) continue;
      c.drawImage(coveSprite('mktfore' + (i % 3 + 3) % 3, 140, 120, (cc) => { const v = (i % 3 + 3) % 3; cc.translate(70, 120); if (v === 1) { coveCrate(cc, -50, 0, 60, 52, { label: 'FRAGILE', fsz: 9 }); coveCrate(cc, 8, 0, 46, 40); } else { coveBarrel(cc, -26, 0, v ? '#8a5a35' : '#a86b3c', 1.5); covePlant(cc, 0, -64, 1.3, v ? '#ffd25a' : '#ff8fb8', '#8a5a35'); } }), sx - 60, 500, 120, 103);
    }
  },
  actors: [
    { name: 'Margo Haddock', x: 520, y: 460, look: COVE_LOOK.margo, voice: 1.15, talk() { coveMargoTalk(); } },
    { name: 'Crumb’s Bakery', door: 'cove_bakery', spawn: { x: 140, y: 460 }, x: 932, y: 460, w: 70, h: 110 },
    { name: 'Tackle & Tinker', door: 'cove_tinker', spawn: { x: 140, y: 460 }, x: 1540, y: 460, w: 70, h: 110 },
    { name: 'Tourist Bev', x: 1300, y: 460, look: COVE_LOOK.bev, voice: 1.25, wander: [1120, 1960, 34], talk() { say([['Tourist Bev', coveTide() ? rnd(['The tide came back! I took a photo! It’s a photo of water! Finally!', 'Best. Holiday. Ever. Mostly mud, but the ending was great.']) : rnd(['I came for the famous Tide Festival! Then the tide left. RUDE.', 'Bought these boots from Mr. Muckle the very MORNING the clock stopped. He already had a whole cartful ready! Lucky guess, he said.', 'I’ve taken four hundred photos of mud. Want to see? …No? Fair.'])]]); } },
  ],
  pickups: [
    ...coveCoinRow('cove_ma', 430, 298, 4, 60), { key: 'cove_mb0', coin: 2, x: 746, y: 194 },
    ...coveCoinRow('cove_mt', 1460, 298, 3, 70),
    { key: 'secret_cove_roof', coin: 20, secret: true, x: 900, y: 108 },
  ],
};
function coveMargoTalk() {
  const M = 'Margo Haddock';
  if (coveTide()) { say([[M, 'FRESH FISH! Actually fresh! For the first time in DAYS!', { mood: 'happy' }], [M, rnd(['The boats are out again. I could cry. I won’t. Fishmongers don’t cry. We brine.', 'Got any more sardine-related heroics in you? No? Buy a haddock then.'])]]); return; }
  if (has('cove_sardine') || F('cove_squawk_gone')) { say([[M, F('cove_squawk_gone') ? 'The Admiral took my sardine? Ha! That bird would sell his own mother for a sardine.' : 'Wave that sardine at the Admiral up on the cliff path. He’ll forget his own name.']]); return; }
  say([
    [M, 'FRESH FISH! Well. Fish. Fresh-ish. Fish-adjacent!'],
    [M, 'Margo Haddock, fishmonger. Three days with no tide and I’m selling yesterday’s yesterday’s catch.', { mood: 'sad' }],
    { choices: [
      ['Seen anything suspicious?', [[M, 'Only the GULLS. Thieves, the lot of them. One flew off with something brass and round and toothy. Straight toward the lighthouse!'], () => setF('cove_heard_gull')]],
      ['What’s that smell?', [[M, 'That’s the smell of COMMERCE, sweetie. Also sardines.', { mood: 'smug' }]]],
    ] },
    [M, 'Going up the cliff path? There’s a great big gull up there called the Admiral. Sits on the path like he owns it.'],
    [M, 'Here, take my smelliest sardine. He’ll follow it anywhere.'],
    () => give('cove_sardine'),
  ]);
}

// ============================================================
// CRUMB'S BAKERY
// ============================================================
function coveBakeryArt(c) {
  coveWallpaper(c, 0, 960, 0, 460, '#fff0d6', '#ffe4c0');
  // ceiling beams and crown molding
  covePlanks(c, 0, 0, 960, 18, '#8a5a3a', { pw: 18, seed: 3 }); c.fillStyle = 'rgba(40,20,20,.3)'; c.fillRect(0, 18, 960, 6);
  for (const x of [60, 340, 700]) { rr(c, x, 0, 26, 30, 2); fs(c, '#7a4a30', 2); }
  coveWainscot(c, 0, 960, 400, 460, '#c85a48', '#fff3d6');
  coveDoor(c, 106, 460, 62, 100, '#e8524a', { trim: '#fff3d6' });
  rr(c, 118, 338, 38, 10, 2); fs(c, '#fff3d6', 1.5); c.fillStyle = '#a0402a'; c.font = '800 7px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('OPEN', 137, 343);
  // copper pans on a rack
  rr(c, 80, 24, 230, 8, 3); fs(c, '#6a4428', 2);
  for (let i = 0; i < 5; i++) { const x = 100 + i * 46, r = 12 + (i % 3) * 3; c.lineWidth = 2; c.strokeStyle = '#3a3350'; c.beginPath(); c.moveTo(x, 32); c.lineTo(x, 44); c.stroke(); c.beginPath(); c.arc(x, 44 + r, r, Math.PI, 0); c.lineTo(x + r, 44 + r); c.quadraticCurveTo(x, 44 + r * 1.9, x - r, 44 + r); c.closePath(); fs(c, ['#d9824a', '#c87040', '#e8a060'][i % 3], 2); c.fillStyle = 'rgba(255,255,255,.45)'; ell(c, x - r * 0.4, 44 + r * 0.9, 2, r * 0.4); c.fill(); }
  // a stopped wall clock
  coveClock(c, 380, 116, 24, 0, 0, { rim: '#a0623d' });
  // ovens: brick domes with a hood and flue
  for (const x of [760, 860]) {
    coveStones(c, x, 300, 90, 160, '#c06a52', { bw: 16, bh: 9, r: 1, seed: x }); rr(c, x, 300, 90, 160, 8); c.lineWidth = 2.5; c.strokeStyle = '#4a1a14'; c.stroke();
    c.beginPath(); c.arc(x + 45, 400, 36, Math.PI, 0); c.lineWidth = 6; c.strokeStyle = '#8a3a2a'; c.stroke();
    rr(c, x + 6, 432, 78, 8, 2); fs(c, '#5a5464', 1.5);
  }
  c.beginPath(); c.moveTo(752, 300); c.lineTo(790, 230); c.lineTo(920, 230); c.lineTo(958, 300); c.closePath(); fs(c, '#9aa3b8', 2.5); rr(c, 838, 24, 34, 208, 2); fs(c, '#8a93a8', 2);
  for (let y = 60; y < 230; y += 50) { rr(c, 834, y, 42, 6, 2); fs(c, '#6a7388', 1.2); }
  // firewood stack and a bread peel
  for (let i = 0; i < 7; i++) { const lx = 900 + (i % 4) * 14 - (i > 3 ? 7 : 0), ly = 296 - Math.floor(i / 4) * 12; circ(c, lx, ly, 6.5); fs(c, '#a0703a', 1.5); circ(c, lx, ly, 3); c.fillStyle = '#d9a86a'; c.fill(); }
  c.save(); c.translate(752, 460); c.rotate(-0.18); rr(c, -3, -150, 6, 120, 2); fs(c, '#c98a5a', 1.5); rr(c, -16, -36, 32, 36, 10); fs(c, '#d9a06a', 2); c.restore();
  // shelves of bread, jars and baskets
  for (const [x, y] of [[250, 340], [430, 236]]) for (let i = 0; i < 3; i++) { ell(c, x + 24 + i * 44, y - 10, 18, 10); fs(c, ['#d9a25a', '#c98a3a', '#e8b86a'][i], 2); c.strokeStyle = 'rgba(120,60,20,.6)'; c.lineWidth = 1.5; for (let k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(x + 24 + i * 44 + k * 7 - 3, y - 16); c.lineTo(x + 24 + i * 44 + k * 7 + 3, y - 6); c.stroke(); } }
  for (let i = 0; i < 3; i++) { const x = 622 + i * 24; rr(c, x, 104, 18, 26, 4); fs(c, 'rgba(220,240,255,.6)', 1.8); c.fillStyle = ['#e8a050', '#c0504a', '#f3ead6'][i]; c.fillRect(x + 2, 114, 14, 14); rr(c, x - 1, 100, 20, 6, 2); fs(c, '#c9a24a', 1.2); }
  c.beginPath(); c.moveTo(730, 130); c.lineTo(726, 112); c.lineTo(764, 112); c.lineTo(760, 130); c.closePath(); fs(c, '#c98a3a', 1.8);
  // the cross-stitch
  rr(c, 470, 300, 140, 90, 4); fs(c, '#c9a24a', 4); rr(c, 478, 308, 124, 74, 2); fs(c, '#fff8ea', 2);
  c.strokeStyle = 'rgba(232,82,74,.4)'; c.lineWidth = 1; c.setLineDash([2, 2]); rr(c, 484, 314, 112, 62, 2); c.stroke(); c.setLineDash([]);
  c.fillStyle = '#e8524a'; c.font = '800 13px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText('HOME IS WHERE', 540, 334); c.fillText('THE TIDE IS', 540, 352); coveBellShape(c, 540, 374, 8, '#4a7bd8');
  // little cake table
  rr(c, 496, 420, 60, 6, 2); fs(c, '#8a5a3a', 1.8); rr(c, 522, 426, 8, 34, 2); fs(c, '#6a4428', 1.5); rr(c, 506, 456, 40, 5, 2); fs(c, '#6a4428', 1.5);
  rr(c, 508, 398, 36, 22, 6); fs(c, '#ffd0d8', 2); rr(c, 508, 392, 36, 10, 5); fs(c, '#fff8ea', 1.8); circ(c, 526, 388, 4); fs(c, '#e8524a', 1.5);
  // counter in front of Rosco
  rr(c, 600, 380, 150, 80, 6); fs(c, '#a0623d'); covePlanks(c, 604, 384, 142, 72, '#a0623d', { pw: 24, vert: true, seed: 6, joint: 999 });
  for (const px of [612, 690]) { rr(c, px, 392, 46, 54, 4); c.lineWidth = 2; c.strokeStyle = 'rgba(40,20,10,.4)'; c.stroke(); }
  rr(c, 594, 372, 162, 14, 4); fs(c, '#fff3d6');
  rr(c, 612, 336, 44, 38, 8); fs(c, 'rgba(220,240,255,.6)'); for (let i = 0; i < 3; i++) gearShape(c, 624 + i * 10, 362 - (i % 2) * 8, 7, 8, 0.3 * i, '#d9a25a'); rr(c, 610, 332, 48, 8, 3); fs(c, '#c9a24a', 1.5);
  c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(616, 342, 4, 26);
  rr(c, 700, 352, 36, 20, 3); fs(c, '#4a4458', 1.8); rr(c, 706, 344, 24, 10, 2); fs(c, '#e0b04e', 1.5); circ(c, 718, 362, 4); fs(c, '#e8524a', 1);
  // flour sacks with a sleeping cat
  for (const x of [380, 420]) { rr(c, x, 410, 40, 50, 12); fs(c, '#f3ead6'); c.fillStyle = 'rgba(120,90,60,.5)'; c.font = '800 9px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('FLOUR', x + 20, 442); c.lineWidth = 2; c.strokeStyle = '#a07a50'; c.beginPath(); c.moveTo(x + 10, 418); c.lineTo(x + 30, 418); c.stroke(); }
  coveCat(c, 400, 410, '#e8903a');
  // pendant lamp fixtures
  for (const x of [420, 600]) { c.lineWidth = 2; c.strokeStyle = '#3a3350'; c.beginPath(); c.moveTo(x, 18); c.lineTo(x, 92); c.stroke(); c.beginPath(); c.moveTo(x - 20, 110); c.quadraticCurveTo(x, 84, x + 20, 110); c.closePath(); fs(c, '#4fb06a', 2); ell(c, x, 112, 8, 5); fs(c, '#fff3c0', 1.5); }
}
SCENES.cove_bakery = {
  id: 'cove_bakery', island: 'cove', name: 'Crumb’s Bakery', w: 960, h: 540, ground: 'tile',
  grounds: [[0, 960, 460]],
  plats: [{ x: 250, y: 340, w: 140, s: 'shelf' }, { x: 430, y: 236, w: 140, s: 'shelf' }, { x: 610, y: 130, w: 160, s: 'shelf' }],
  bg(c) { coveInteriorBg(c, '#3a2422'); },
  back(c) {
    cachedArt(c, 'bakery', 0, 0, 960, 470, coveBakeryArt);
    coveWindowView(c, 200, 120, 120, 100);
    // oven fire, glow and steam
    for (const x of [760, 860]) {
      const g = 0.6 + Math.sin(T * 5 + x) * 0.2 + Math.sin(T * 13 + x) * 0.08;
      c.beginPath(); c.arc(x + 45, 400, 30, Math.PI, 0); c.lineTo(x + 75, 430); c.lineTo(x + 15, 430); c.closePath(); c.fillStyle = '#2a1410'; c.fill();
      c.save(); c.clip(); c.fillStyle = `rgb(255,${140 + g * 70},60)`; c.fillRect(x + 10, 400, 70, 30);
      for (let i = 0; i < 5; i++) { const fx = x + 22 + i * 11, fh = 14 + Math.sin(T * 9 + i * 2 + x) * 6; c.fillStyle = i % 2 ? '#ffe08a' : '#ff9a3a'; c.beginPath(); c.moveTo(fx - 6, 430); c.quadraticCurveTo(fx - 4, 430 - fh * 0.6, fx + Math.sin(T * 7 + i) * 2, 430 - fh); c.quadraticCurveTo(fx + 4, 430 - fh * 0.6, fx + 6, 430); c.fill(); }
      c.restore();
      const rg = c.createRadialGradient(x + 45, 420, 0, x + 45, 420, 90); rg.addColorStop(0, `rgba(255,190,110,${0.35 * g})`); rg.addColorStop(1, 'rgba(255,190,110,0)'); c.fillStyle = rg; circ(c, x + 45, 420, 90); c.fill();
    }
    for (let i = 0; i < 4; i++) { const k = (T * 0.35 + i / 4) % 1; c.fillStyle = `rgba(255,255,255,${0.35 * (1 - k)})`; circ(c, 830 + Math.sin(k * 6 + i) * 12, 290 - k * 120, 8 + k * 16); c.fill(); }
    // pendant lamps
    for (const x of [420, 600]) { const f = 0.9 + Math.sin(T * 3 + x) * 0.05; const rg = c.createRadialGradient(x, 112, 0, x, 112, 120); rg.addColorStop(0, `rgba(255,220,150,${0.35 * f})`); rg.addColorStop(1, 'rgba(255,220,150,0)'); c.fillStyle = rg; circ(c, x, 112, 120); c.fill(); }
    // sunbeam from the window with flour dust
    coveShaft(c, 206, 210, 108, 300, 460, 200, 0.16, '255,240,200');
    coveMotes(c, 220, 220, 230, 240, 16, '255,248,225', 3);
    { const k = Math.sin(T * 1.7) * 0.5; c.lineWidth = 4; c.strokeStyle = '#e8903a'; c.beginPath(); c.moveTo(414, 404); c.quadraticCurveTo(432, 400 + k * 8, 430 + k * 6, 388); c.stroke(); }
  },
  mid(c) {
    cachedArt(c, 'bakefloor', 0, 456, 960, 84, (cc) => {
      cc.fillStyle = '#e9dcc4'; cc.fillRect(0, 460, 960, 80);
      for (let r = 0; r < 4; r++) for (let i = 0; i < 26; i++) { const tw = 40, y = 460 + r * 20; cc.fillStyle = (i + r) % 2 ? '#c9705a' : '#f3e8d2'; cc.fillRect(i * tw - (r % 2) * 20, y, tw, 20); }
      cc.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 26; i++) cc.fillRect(i * 40 + 4, 462, 30, 2);
      cc.fillStyle = vgrad(cc, 460, 540, ['rgba(40,20,20,0)', 'rgba(40,20,20,.3)']); cc.fillRect(0, 460, 960, 80);
      rr(cc, 380, 466, 280, 26, 6); cc.fillStyle = '#a84a4a'; cc.fill(); cc.strokeStyle = '#ffd25a'; cc.lineWidth = 2.5; rr(cc, 388, 470, 264, 18, 4); cc.stroke(); cc.fillStyle = '#ffd25a'; for (let i = 0; i < 9; i++) { cc.beginPath(); cc.moveTo(408 + i * 28, 479); cc.lineTo(414 + i * 28, 474); cc.lineTo(420 + i * 28, 479); cc.lineTo(414 + i * 28, 484); cc.closePath(); cc.fill(); } cc.strokeStyle = '#f3ead6'; cc.lineWidth = 1.2; for (let x = 382; x < 660; x += 5) { cc.beginPath(); cc.moveTo(x, 466); cc.lineTo(x, 462); cc.moveTo(x, 492); cc.lineTo(x, 496); cc.stroke(); }
      cc.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 14; i++) { ell(cc, 360 + hash(i) * 100, 470 + hash(i * 3) * 20, 4 + hash(i * 2) * 6, 1.5); cc.fill(); }
      cc.strokeStyle = INK; cc.lineWidth = 2.5; cc.beginPath(); cc.moveTo(0, 460); cc.lineTo(960, 460); cc.stroke();
    });
  },
  fore(c) {
    // drying herbs and a string of pretzels along the top edge
    coveRope(c, -10, 6, 980, 6, 10, '#a07a50', 2);
    for (let i = 0; i < 12; i++) { const x = 30 + i * 80, y = 6 + 10 * 4 * ((x + 10) / 990) * (1 - (x + 10) / 990), sw = Math.sin(T * 1.2 + i) * 0.06; c.save(); c.translate(x, y); c.rotate(sw); if (i % 3 === 1) { c.lineWidth = 6; c.strokeStyle = '#6a3a1a'; c.beginPath(); c.arc(0, 16, 10, 0, TAU); c.stroke(); c.lineWidth = 4; c.strokeStyle = '#c98a3a'; c.stroke(); c.fillStyle = '#fff8ea'; for (let k = 0; k < 4; k++) { circ(c, Math.cos(k * 1.6) * 10, 16 + Math.sin(k * 1.6) * 10, 1); c.fill(); } } else { for (let k = 0; k < 7; k++) { c.strokeStyle = i % 3 ? '#5a8a4a' : '#7a9a5a'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.lineTo((k - 3) * 3, 26 + (k % 2) * 6); c.stroke(); c.fillStyle = i % 3 ? '#6fa05a' : '#8ab06a'; ell(c, (k - 3) * 3, 24 + (k % 2) * 6, 3, 5); c.fill(); } rr(c, -5, -2, 10, 6, 2); fs(c, '#c9a26a', 1.2); } c.restore(); }
  },
  actors: [
    { name: 'Exit', door: 'cove_market', spawn: { x: 932, y: 460 }, x: 137, y: 460, w: 70, h: 110 },
    { name: 'Rosco Crumb', x: 680, y: 460, look: COVE_LOOK.rosco, voice: 0.85, talk() { coveRoscoTalk(); } },
    { name: 'Cookie Jar', x: 634, y: 380, w: 50, h: 50, talk() { if (has('cove_cookie') || F('cove_fergus_fed')) say([[null, 'A jar of Cog Cookies. You already have one. Don’t be greedy, the baker is watching.']]); else say([['Rosco Crumb', 'Hands off the jar! …Oh, go on. Ask nicely and you can have one.']]); } },
  ],
  pickups: [
    { key: 'cove_teapot_p', item: 'cove_teapot', x: 700, y: 98 },
    { key: 'cove_bk0', coin: 2, x: 300, y: 304 }, { key: 'cove_bk1', coin: 2, x: 480, y: 200 }, { key: 'cove_bk2', coin: 2, x: 640, y: 98 },
  ],
};
function coveRoscoTalk() {
  const R = 'Rosco Crumb';
  const lines = [[R, F('cove_rosco_hi') ? rnd(['Back again? I KNEW you’d come back. They always come back.', 'Smell that? That’s a cinnamon tide-twist. Recipe’s a secret. The secret is cinnamon.']) : 'Welcome to Crumb’s! Everything is baked fresh this morning, except me. I was baked fifty-two years ago.', { mood: 'happy' }], () => setF('cove_rosco_hi')];
  const ch = [];
  if (!F('cove_rosco_gear')) ch.push(['Did you take the clock gears?', [[R, 'ME?! I only take things out of OVENS!', { mood: 'wow' }], [R, 'Oh, I bet that little detective Nell has been talking. Is it because of these?'], [null, 'He holds up a gear-shaped cookie cutter.'], [R, 'It’s a COOKIE CUTTER. For Cog Cookies! A Tidewhistle classic since before the clock was built!'], () => setF('cove_rosco_gear')]]);
  if (!has('cove_cookie') && !F('cove_fergus_fed')) ch.push(['Could I have a Cog Cookie, please?', [[R, 'Since you asked so nicely. Here you are, one Cog Cookie, crunchy outside, creamy middle.', { mood: 'happy' }], () => give('cove_cookie')]]);
  if (!S.collected.cove_teapot_p) ch.push(['What’s that teapot on the top shelf?', [[R, 'Granny’s old whistler. It whistles in the middle of the night. All by itself. With no water in it.', { mood: 'sad' }], [R, 'If you can reach it, take it. PLEASE take it.']]]);
  ch.push(['Seen anything odd lately?', [[R, coveTide() ? 'Odd? The whole town’s dancing in the street. That’s odd for a Tuesday.' : 'Mr. Muckle came in three days ago and bought forty pies to celebrate. Celebrate WHAT, I asked. He just winked. Who winks at a baker?']]]);
  ch.push(['Bye, Rosco!', [[R, 'Mind the crumbs!']]]);
  say([...lines, { choices: ch }]);
}

// ============================================================
// TACKLE & TINKER
// ============================================================
function coveTinkerArt(c) {
  coveWallpaper(c, 0, 960, 0, 460, '#d8ecea', '#c8e0de', 40);
  covePlanks(c, 0, 0, 960, 18, '#5a6a7a', { pw: 18, seed: 9 }); c.fillStyle = 'rgba(20,30,40,.3)'; c.fillRect(0, 18, 960, 6);
  coveWainscot(c, 0, 960, 384, 460, '#2f5f9a', '#fff8ea');
  coveDoor(c, 106, 460, 62, 100, '#2f5f9a', { trim: '#fff8ea', porthole: true });
  // pegboard of tools, hooks and keys
  rr(c, 200, 80, 260, 180, 6); fs(c, '#c9a26a'); rr(c, 194, 74, 272, 192, 8); c.lineWidth = 5; c.strokeStyle = '#8a5a35'; c.stroke();
  c.fillStyle = 'rgba(80,50,30,.35)'; for (let y = 96; y < 250; y += 18) for (let x = 214; x < 450; x += 18) { circ(c, x, y, 2); c.fill(); }
  for (let i = 0; i < 6; i++) { const x = 226 + i * 38; c.lineWidth = 4; c.strokeStyle = INK; c.beginPath(); c.moveTo(x, 110); c.lineTo(x, 140); c.quadraticCurveTo(x + 10, 150, x + 12, 136); c.stroke(); c.lineWidth = 2; c.strokeStyle = '#9aa3b8'; c.stroke(); }
  for (let i = 0; i < 7; i++) { const x = 224 + i * 34; circ(c, x, 190, 7); fs(c, '#e0b04e', 2); circ(c, x, 190, 2.5); c.fillStyle = '#8a6a2a'; c.fill(); rr(c, x - 2, 196, 4, 20, 1); fs(c, '#e0b04e', 1.5); c.fillStyle = '#e0b04e'; c.fillRect(x + 2, 208, 4, 3); c.fillRect(x + 2, 213, 3, 2); }
  c.save(); c.translate(236, 240); c.rotate(-0.3); rr(c, -3, -30, 6, 34, 2); fs(c, '#8a5a35', 1.5); rr(c, -10, -36, 20, 9, 2); fs(c, '#6a6478', 1.5); c.restore();
  c.save(); c.translate(300, 238); c.rotate(0.2); rr(c, -3, -30, 6, 30, 2); fs(c, '#9aa3b8', 1.5); c.beginPath(); c.arc(0, -34, 7, 0.6, Math.PI * 2 - 0.6); c.lineWidth = 4; c.strokeStyle = '#6a7388'; c.stroke(); c.restore();
  coveCoil(c, 400, 252, 14, '#d9b27a');
  // lure display board
  rr(c, 516, 166, 168, 116, 5); fs(c, '#2a3a4a', 3); rr(c, 522, 172, 156, 104, 3); fs(c, '#f3ead6', 1.5);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const x = 538 + i * 25, y = 182 + r * 32; c.strokeStyle = 'rgba(60,60,80,.6)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 8); c.stroke(); c.save(); c.translate(x, y + 16); c.rotate(0.3); ell(c, 0, 0, 4, 8); fs(c, ['#e8524a', '#ffd25a', '#4fb06a', '#ff8fb8', '#62c6c9', '#9b7bff'][(i + r * 2) % 6], 1.2); c.fillStyle = '#fff'; circ(c, 0, -4, 1.4); c.fill(); c.restore(); }
  c.fillStyle = '#2f5f9a'; c.font = '800 8px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText('LUCKY LURES', 600, 272);
  // key-cutting counter
  rr(c, 480, 370, 200, 90, 6); fs(c, '#7a4a35'); covePlanks(c, 484, 374, 192, 82, '#7a4a35', { pw: 16, seed: 14, joint: 999 });
  for (const px of [494, 584]) { rr(c, px, 386, 80, 60, 4); c.lineWidth = 2; c.strokeStyle = 'rgba(30,15,10,.45)'; c.stroke(); circ(c, px + 40, 416, 3); fs(c, '#c9a24a', 1); }
  rr(c, 474, 362, 212, 12, 3); fs(c, '#a0623d');
  rr(c, 520, 316, 80, 46, 6); fs(c, '#9aa3b8'); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(524, 320, 72, 4); rr(c, 532, 340, 50, 14, 3); fs(c, '#6a7388', 1.5); c.fillStyle = INK; c.font = '800 10px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('KEYS', 556, 336);
  for (const bx of [528, 592]) { circ(c, bx, 354, 3); fs(c, '#e8524a', 1); }
  rr(c, 620, 330, 50, 34, 3); fs(c, '#fdf3d8', 2); c.strokeStyle = 'rgba(60,40,30,.5)'; c.lineWidth = 1; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(626, 338 + i * 6); c.lineTo(664 - (i % 2) * 10, 338 + i * 6); c.stroke(); } c.lineWidth = 2; c.strokeStyle = INK; c.beginPath(); c.moveTo(645, 330); c.lineTo(645, 316); c.stroke();
  // brass diving helmet on the counter end
  circ(c, 498, 340, 20); fs(c, '#d9a23a', 2.5); circ(c, 498, 340, 9); fs(c, '#7cc0e4', 2); c.fillStyle = 'rgba(255,255,255,.5)'; circ(c, 495, 337, 3); c.fill(); rr(c, 480, 356, 36, 8, 3); fs(c, '#b8822a', 1.8); for (const k of [-1, 1]) { circ(c, 498 + k * 14, 330, 4); fs(c, '#d9a23a', 1.5); }
  // shelf goods
  for (let i = 0; i < 3; i++) { ell(c, 324 + i * 44, 288, 16, 10); fs(c, '#d9b27a', 3); ell(c, 324 + i * 44, 288, 7, 4); c.fillStyle = 'rgba(80,50,20,.5)'; c.fill(); }
  // the loft: support posts, shelves of boxes and rods under it
  for (const px of [704, 950]) { rr(c, px, 230, 10, 230, 2); fs(c, '#6a4428', 2); }
  for (const sy of [300, 370]) { rr(c, 716, sy, 120, 6, 2); fs(c, '#8a5a35', 1.5); }
  for (let i = 0; i < 4; i++) { coveCrate(c, 720 + i * 28, 300, 24, 22, { noX: true, col: ['#c68b52', '#b07a48', '#d09a62', '#a86b3c'][i] }); }
  for (let i = 0; i < 3; i++) { rr(c, 722 + i * 36, 346, 30, 24, 3); fs(c, ['#62c6c9', '#e8524a', '#ffd25a'][i], 1.8); }
  for (let i = 0; i < 5; i++) { c.lineWidth = 2; c.strokeStyle = '#5a3a22'; c.beginPath(); c.moveTo(896 + i * 8, 458); c.lineTo(880 + i * 12, 300 + i * 6); c.stroke(); }
  coveCrate(c, 724, 220, 40, 34, { label: 'BOLTS', fsz: 8 }); coveCrate(c, 768, 220, 32, 26);
  c.beginPath(); c.moveTo(900, 220); c.quadraticCurveTo(930, 186, 958, 214); c.lineTo(958, 220); c.closePath(); fs(c, '#f3ead6', 2);
  // a stopped wall clock bracket
  rr(c, 752, 168, 16, 14, 2); fs(c, '#8a5a35', 1.5);
  // nets and floats strung from the beams
  coveRope(c, 160, 22, 500, 22, 14, '#a07a50', 2);
  c.strokeStyle = 'rgba(52,44,60,.45)'; c.lineWidth = 1.2; for (let x = 170; x <= 490; x += 14) { c.beginPath(); c.moveTo(x, 26 + 14 * 4 * ((x - 160) / 340) * (1 - (x - 160) / 340)); c.lineTo(x + 4, 58); c.stroke(); }
  for (let x = 180; x < 490; x += 34) { ell(c, x, 60, 6, 4); fs(c, ['#ffd25a', '#e8524a', '#fff8ea'][Math.round(x / 34) % 3], 1.3); }
  coveSign(c, 330, 460, 'Keys cut while-u-wait', '#cfeeff');
  coveBarrel(c, 200, 460, '#5a7a8a', 0.9); for (let i = 0; i < 3; i++) coveBuoy(c, 212 + i * 8 - 8, 418 - (i % 2) * 6, 0.7, ['#e8524a', '#ffd25a', '#fff8ea'][i]);
}
SCENES.cove_tinker = {
  id: 'cove_tinker', island: 'cove', name: 'Tackle & Tinker', w: 960, h: 540, ground: 'floor',
  grounds: [[0, 960, 460]],
  ladders: [{ x: 850, top: 220, bot: 460 }],
  plats: [{ x: 700, y: 220, w: 260, s: 'wood' }, { x: 300, y: 300, w: 150, s: 'shelf' }],
  bg(c) { coveInteriorBg(c, '#22303a'); },
  back(c) {
    cachedArt(c, 'tinker', 0, 0, 960, 470, coveTinkerArt);
    gearShape(c, 586, 312, 16, 10, T * (F('cove_wim_done') ? 2 : 0), '#c9d6ea');
    coveClock(c, 760, 130, 34, ...coveClockAngles(T));
    coveWindowView(c, 40, 140, 100, 90);
    for (const x of [490, 872]) { c.lineWidth = 2; c.strokeStyle = '#3a3350'; c.beginPath(); c.moveTo(x, 18); c.lineTo(x, 70); c.stroke(); coveLantern(c, x, 100, true); }
    coveShaft(c, 46, 230, 90, 150, 460, 180, 0.14, '255,244,210');
    coveMotes(c, 60, 240, 200, 220, 12, '255,248,225', 5);
    { const sw = Math.sin(T * 1.3) * 0.25; c.save(); c.translate(620, 22); c.rotate(sw); c.lineWidth = 1; c.strokeStyle = 'rgba(60,60,80,.7)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 60); c.stroke(); c.save(); c.translate(0, 70); c.rotate(T * 2); ell(c, 0, 0, 5, 10); fs(c, '#ffd25a', 1.5); c.restore(); c.restore(); }
  },
  mid(c) { cachedArt(c, 'tinkfloor', 0, 456, 960, 84, (cc) => { covePlanks(cc, 0, 460, 960, 80, '#9a6a42', { pw: 16, seed: 23, joint: 200 }); cc.fillStyle = 'rgba(47,95,154,.55)'; rr(cc, 380, 466, 260, 22, 8); cc.fill(); cc.strokeStyle = '#ffd25a'; cc.lineWidth = 2; rr(cc, 388, 470, 244, 14, 6); cc.stroke(); cc.fillStyle = vgrad(cc, 460, 540, ['rgba(20,30,40,0)', 'rgba(20,30,40,.3)']); cc.fillRect(0, 460, 960, 80); cc.strokeStyle = INK; cc.lineWidth = 2.5; cc.beginPath(); cc.moveTo(0, 460); cc.lineTo(960, 460); cc.stroke(); }); },
  actors: [
    { name: 'Exit', door: 'cove_market', spawn: { x: 1540, y: 460 }, x: 137, y: 460, w: 70, h: 110 },
    { name: 'Wim Sprocket', x: 560, y: 460, voice: 1.2, wander: [330, 720, 24],
      get look() { return F('cove_wim_done') ? { ...COVE_LOOK.wim, glasses: 'round', eyes: 'round' } : COVE_LOOK.wim; },
      talk() { coveWimTalk(); }, use(id) {
        if (id !== 'cove_specs') return false;
        take('cove_specs');
        say([
          ['Wim Sprocket', 'Are those… MY SPECTACLES?', { mood: 'wow' }], () => setF('cove_wim_done'),
          ['Wim Sprocket', 'I can SEE! You’re not a coat rack at all! You’re a whole person! Hello, whole person!', { mood: 'happy' }],
          ['Wim Sprocket', 'Now then. You asked who else could open the clocktower. Let me check my job tickets…'],
          { wait: 0.8 },
          ['Wim Sprocket', 'Ticket two-twelve. ONE copy of the CLOCKTOWER key. For “Mr. M. M.” Tall hat. Lovely moustache. Paid in… Muckle boot coupons.'],
          ['Wim Sprocket', 'He said he needed it for “dusting”. The night before the clock stopped. Oh dear. Oh dear, dear.', { mood: 'sad' }],
          () => give('cove_ticket'),
          ['Wim Sprocket', 'Keep the ticket. And take this iron hook too, as thanks. It’s handy for all sorts. Tie it to some rope and you can pull just about anything.'],
          () => give('cove_hook'),
        ]);
        return true;
      } },
  ],
  pickups: [...coveCoinRow('cove_tk', 740, 188, 4, 50), { key: 'cove_ts0', coin: 2, x: 370, y: 266 }],
};
function coveWimTalk() {
  const Wm = 'Wim Sprocket';
  if (F('cove_wim_done')) { say([[Wm, rnd(['Everything is so CRISP now. Look at that crisp doorknob.', 'If you need anything hooked, hung, or key-cut, I’m your tinker!', coveTide() ? 'I hear the clock ticking from here. Tick, tock, tide. Lovely.' : 'I feel terrible about that key. Go get him, whole person!'])]]); return; }
  if (has('cove_specs')) { say([[Wm, 'Hello? Is that a customer or a very polite lamp? I’d know if I had my spectacles…'], ['me', '(I should give him the spectacles from my Backpack.)']]); return; }
  say([
    [Wm, 'Oof! Sorry. Was that you, or the coat rack? You’re both rather blurry.'],
    [Wm, 'Wim Sprocket, tinker. Hooks, ropes, keys and gizmos. I lost my spectacles three days ago. Leaned over the dock to look at the mud and… SPLOOT.', { mood: 'sad' }],
    { choices: [
      ['Who could get into the clocktower?', [[Wm, 'Only Keeper Winifred has a key. Unless somebody had a copy cut. I cut keys! It’s on my sign!'], [Wm, 'But I can’t read my own job tickets without my spectacles. They’re all smudges. Very neat smudges.']]],
      ['Nice shop!', [[Wm, 'Thank you! I think. I can’t actually see it.']]],
    ] },
    [Wm, 'If you find my spectacles, I’ll be ever so grateful. They went SPLOOT somewhere under the dock.'],
    () => setF('cove_wim_hi'),
  ]);
}

// ============================================================
// CLOCKTOWER SQUARE
// ============================================================
function coveSqActor(n) { return SCENES.cove_square.actors.find((a) => a.name === n); }
function coveTree(c, x, gy, h, r, seed = 0) {
  c.lineWidth = 16; c.strokeStyle = '#3a2418'; c.beginPath(); c.moveTo(x, gy); c.quadraticCurveTo(x + 8, gy - h * 0.5, x - 4, gy - h); c.stroke(); c.lineWidth = 11; c.strokeStyle = '#8a5a35'; c.stroke();
  for (const [dx, dy] of [[-30, -0.75], [34, -0.7]]) { c.lineWidth = 6; c.strokeStyle = '#3a2418'; c.beginPath(); c.moveTo(x, gy - h * 0.55); c.quadraticCurveTo(x + dx * 0.5, gy - h * 0.62, x + dx, gy + h * dy); c.stroke(); c.lineWidth = 3.5; c.strokeStyle = '#8a5a35'; c.stroke(); }
  const cy = gy - h - r * 0.2, cols = ['#2f6a3e', '#3f8a4a', '#5aa357', '#86c46a'];
  for (let L = 0; L < 4; L++) for (let i = 0; i < 9; i++) { const a = i * TAU / 9 + L * 0.5 + seed, rr0 = r * (0.62 - L * 0.12), px = x + Math.cos(a) * rr0, py = cy + Math.sin(a) * rr0 * 0.72 - L * r * 0.1; c.fillStyle = cols[L]; circ(c, px, py, r * (0.44 - L * 0.07)); c.fill(); }
  c.fillStyle = 'rgba(255,255,220,.3)'; for (let i = 0; i < 9; i++) { ell(c, x - r * 0.5 + hash(i * 3 + seed) * r * 0.8, cy - r * 0.6 + hash(i * 5 + seed) * r * 0.5, 4, 2.5); c.fill(); }
  c.fillStyle = 'rgba(30,20,50,.2)'; ell(c, x + 10, gy, r * 0.9, 7); c.fill();
}
function coveSquareArt(c, tide, win, layer) {
  if (layer === 0) {
  const pal = ['#bfe0d8', '#ffe1a0', '#f7c5d0', '#d8c8f0', '#cfe8c0'], roofs = ['#4a7bd8', '#e8524a', '#4fb06a', '#7a5ac8', '#d9822b'];
  for (let i = 0; i < 9; i++) { if (i === 4) continue; const x = i * 310 - 40 + (i === 3 ? -30 : 0); coveHouse(c, x, 330, 170, 132 + hash(i * 2) * 20, pal[i % 5], roofs[(i * 2) % 5], { seed: i * 7 + 3, roofH: 44 + hash(i) * 14, windows: 2, rows: 2, wh: 28, moss: i % 2, lit: tide }); }
  c.fillStyle = 'rgba(255,240,220,.22)'; c.fillRect(-40, 110, 2880, 222);
  coveHillside(c, 2800, 326, 7);
  return; }
  // the town hall: columns, pediment, steps, banners
  covePlaster(c, 2040, 220, 300, 240, '#f3e3c3', 21);
  coveStones(c, 2040, 400, 300, 60, '#e6d6b6', { bw: 50, bh: 20, r: 2, seed: 4 });
  for (let i = 0; i < 3; i++) coveDoor(c, 2094 + i * 72, 436, 30, 80, '#6a4a8a', { trim: '#e6d6b6' });
  for (let i = 0; i < 4; i++) { const x = 2060 + i * 72; rr(c, x, 250, 26, 180, 4); fs(c, '#fff8ea', 2); c.strokeStyle = 'rgba(150,130,100,.4)'; c.lineWidth = 1.2; for (const fx of [6, 13, 20]) { c.beginPath(); c.moveTo(x + fx, 258); c.lineTo(x + fx, 424); c.stroke(); } rr(c, x - 5, 244, 36, 10, 2); fs(c, '#efe2c6', 2); rr(c, x - 5, 426, 36, 10, 2); fs(c, '#efe2c6', 2); }
  for (let i = 0; i < 3; i++) { const bx = 2092 + i * 72; c.beginPath(); c.moveTo(bx - 4, 262); c.lineTo(bx + 34, 262); c.lineTo(bx + 34, 320); c.lineTo(bx + 15, 308); c.lineTo(bx - 4, 320); c.closePath(); fs(c, i % 2 ? '#ffd25a' : '#7a5ac8', 2); coveBellShape(c, bx + 15, 296, 8, i % 2 ? '#7a5ac8' : '#ffd25a'); }
  for (let s = 0; s < 3; s++) { rr(c, 2030 - s * 10, 436 + s * 8, 320 + s * 20, 9, 2); fs(c, '#d6ccb4', 1.8); }
  c.beginPath(); c.moveTo(2020, 224); c.lineTo(2190, 150); c.lineTo(2360, 224); c.closePath(); fs(c, '#efe2c6', 2.5);
  c.beginPath(); c.moveTo(2046, 218); c.lineTo(2190, 158); c.lineTo(2334, 218); c.closePath(); fs(c, '#e3d3b4', 1.5);
  c.beginPath(); c.moveTo(2010, 228); c.lineTo(2190, 144); c.lineTo(2370, 228); c.lineTo(2370, 220); c.lineTo(2190, 136); c.lineTo(2010, 220); c.closePath(); fs(c, '#7a5ac8', 2);
  rr(c, 2120, 196, 140, 26, 6); fs(c, '#fff3d6'); c.fillStyle = INK; c.font = '800 14px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText('TOWN HALL', 2190, 214);
  circ(c, 2190, 176, 12); fs(c, '#ffd25a', 2); coveBellShape(c, 2190, 182, 7, '#e0b04e');
  for (const fx of [2030, 2350]) { rr(c, fx - 2, 120, 4, 104, 1); fs(c, '#3a3350', 1.2); circ(c, fx, 118, 3); fs(c, '#e0b04e', 1); }
  for (const px of [2030, 2350]) covePlant(c, px, 460, 1, '#ff8fb8');
  // Muckle's stockroom shack
  covePlanks(c, 290, 150, 270, 310, '#8a6a4a', { pw: 26, vert: true, seed: 17, joint: 999, weather: 0.4 }); rr(c, 290, 150, 270, 310, 3); c.lineWidth = 2.5; c.strokeStyle = '#2a1a10'; c.stroke();
  for (const [bx, by, bw, a] of [[300, 210, 60, 0.12], [480, 300, 70, -0.08], [380, 420, 50, 0.06]]) { c.save(); c.translate(bx, by); c.rotate(a); rr(c, 0, 0, bw, 12, 2); fs(c, '#a08060', 1.8); c.fillStyle = '#4a4458'; circ(c, 5, 6, 1.6); c.fill(); circ(c, bw - 5, 6, 1.6); c.fill(); c.restore(); }
  const shroof = () => { c.beginPath(); c.moveTo(276, 154); c.lineTo(425, 92); c.lineTo(574, 154); c.closePath(); };
  shroof(); fs(c, '#6a6478'); c.save(); shroof(); c.clip(); for (let x = 270; x < 580; x += 10) { c.fillStyle = (x / 10) % 2 ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.12)'; c.fillRect(x, 90, 5, 70); } c.fillStyle = 'rgba(170,90,50,.35)'; for (let i = 0; i < 12; i++) { ell(c, 300 + hash(i * 3) * 260, 120 + hash(i * 5) * 30, 10, 3); c.fill(); } c.restore(); shroof(); c.lineWidth = 2.5; c.strokeStyle = '#2a2a3a'; c.stroke();
  rr(c, 438, 162, 88, 84, 4); fs(c, '#a08060', 2);
  rr(c, 444, 168, 76, 72, 4); fs(c, win ? '#3a3040' : '#2a2a3a', 3);
  c.fillStyle = 'rgba(160,200,230,.35)'; c.beginPath(); c.moveTo(450, 236); c.lineTo(476, 172); c.lineTo(488, 172); c.lineTo(462, 236); c.fill();
  c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(482, 168); c.lineTo(482, 240); c.stroke();
  rr(c, 436, 244, 92, 10, 3); fs(c, '#a0623d');
  coveDoor(c, 310, 460, 70, 130, '#5a3a2a', { trim: '#a08060' }); rr(c, 362, 380, 18, 24, 4); fs(c, '#9aa3b8', 2); c.beginPath(); c.arc(371, 380, 6, Math.PI, 0); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
  rr(c, 296, 266, 152, 50, 4); fs(c, '#fff3d6'); c.fillStyle = '#c0504a'; c.font = '800 13px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText('MUCKLE & CO.', 372, 284); c.fillStyle = INK; c.font = '800 10px Nunito, sans-serif'; c.fillText('KEEP OUT. THIS MEANS YOU.', 372, 304);
  for (let i = 0; i < 4; i++) { rr(c, 400 + (i % 2) * 30, 436 - Math.floor(i / 2) * 22, 30, 22, 2); fs(c, '#c98a5a', 1.8); c.fillStyle = 'rgba(40,20,10,.55)'; c.font = '800 6px Nunito, sans-serif'; c.fillText('SIZE 13', 415 + (i % 2) * 30, 450 - Math.floor(i / 2) * 22); }
  coveBarrel(c, 510, 460, '#5a6a6a'); c.fillStyle = '#7cb8d8'; ell(c, 527, 416, 13, 3); c.fill();
  coveLantern(c, 300, 340, false);
  // Muckle's stall
  covePlanks(c, 796, 380, 208, 80, '#4fb06a', { pw: 20, vert: true, seed: 2, joint: 999 }); rr(c, 796, 380, 208, 80, 4); c.lineWidth = 2.5; c.strokeStyle = '#1a3a20'; c.stroke();
  rr(c, 790, 372, 220, 12, 3); fs(c, '#fff3d6');
  for (const x of [800, 1000]) { rr(c, x - 4, 330, 8, 50, 2); fs(c, '#8a6040'); }
  for (let i = 0; i < 5; i++) coveBoot(c, 870 + i * 26, 372, 0.32, ['#4fb06a', '#ffd25a', '#e8524a', '#4a7bd8', '#4fb06a'][i]);
  rr(c, 808, 392, 190, 62, 6); fs(c, '#fff8ea'); c.fillStyle = INK; c.font = '800 12px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('MUCKLE’S MARVELOUS', 903, 408); c.fillText('MUDMASTERS', 903, 423);
  c.fillStyle = '#c0504a'; c.font = '800 13px Nunito, sans-serif'; c.fillText(tide ? 'CLOSED FOREVER' : '30 coins (was 3)', 903, 443);
  if (!tide) { c.strokeStyle = '#c0504a'; c.lineWidth = 2; c.beginPath(); c.moveTo(948, 444); c.lineTo(960, 436); c.stroke(); }
  for (let i = 0; i < 3; i++) { rr(c, 820 + i * 24, 342, 20, 28, 2); fs(c, ['#c98a5a', '#b07a48', '#d09a62'][i], 1.5); }
  rr(c, 744, 410, 40, 50, 3); fs(c, '#c9a26a'); covePlanks(c, 746, 412, 36, 46, '#c9a26a', { pw: 9, seed: 5, joint: 999 }); rr(c, 740, 406, 48, 7, 2); fs(c, '#a07a50', 1.8); coveBoot(c, 760, 406, 0.45, '#4fb06a');
  // the clocktower body (bell, hands and vane are drawn live)
  coveTower(c, 1400, 460, 280, 560, { door: true, part: 'static' });
  // fountain with the fish statue
  ell(c, 1920, 452, 96, 16); fs(c, '#a7a3c4');
  rr(c, 1840, 410, 160, 44, 10); fs(c, '#b8b4d4'); c.save(); rr(c, 1840, 410, 160, 44, 10); c.clip(); coveStones(c, 1840, 410, 160, 44, '#b8b4d4', { bw: 30, bh: 14, r: 3, seed: 8, moss: 0.4 }); c.restore(); rr(c, 1840, 410, 160, 44, 10); c.lineWidth = 2.5; c.strokeStyle = '#3a3a5a'; c.stroke();
  rr(c, 1836, 406, 168, 9, 4); fs(c, '#d0ccE6', 2);
  c.fillStyle = tide ? '#6cc4ea' : '#8a7a5a'; ell(c, 1920, 414, 70, 9); c.fill();
  if (!tide) { c.strokeStyle = 'rgba(60,40,20,.5)'; c.lineWidth = 1.2; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(1880 + i * 14, 410); c.lineTo(1886 + i * 14, 416); c.lineTo(1880 + i * 14, 420); c.stroke(); } for (let i = 0; i < 4; i++) { c.fillStyle = ['#d9822b', '#c0504a', '#b8a040'][i % 3]; ell(c, 1868 + i * 26, 414, 5, 2.5, i); c.fill(); } }
  rr(c, 1902, 330, 36, 84, 6); fs(c, '#a7a3c4'); c.save(); rr(c, 1902, 330, 36, 84, 6); c.clip(); coveStones(c, 1902, 330, 36, 84, '#a7a3c4', { bw: 18, bh: 14, r: 2, seed: 2 }); c.restore(); rr(c, 1902, 330, 36, 84, 6); c.lineWidth = 2; c.strokeStyle = '#3a3a5a'; c.stroke();
  rr(c, 1896, 322, 48, 10, 3); fs(c, '#c4c0dc', 2);
  c.save(); c.translate(1920, 300); c.rotate(-0.3); ell(c, 0, 0, 30, 14); fs(c, '#b8b4d4'); c.beginPath(); c.moveTo(26, 0); c.lineTo(42, -12); c.lineTo(42, 12); c.closePath(); fs(c, '#b8b4d4'); c.strokeStyle = 'rgba(60,60,90,.4)'; c.lineWidth = 1.2; for (let k = -2; k <= 2; k++) { c.beginPath(); c.arc(k * 8, 0, 7, -1, 1); c.stroke(); } c.fillStyle = INK; circ(c, -16, -3, 3); c.fill(); c.beginPath(); c.moveTo(-8, -12); c.quadraticCurveTo(2, -24, 10, -12); c.closePath(); fs(c, '#b8b4d4', 2); c.restore();
  // the festival poster board (its six bells are the bell clue)
  c.beginPath(); c.moveTo(2408, 322); c.lineTo(2485, 296); c.lineTo(2562, 322); c.closePath(); fs(c, '#c84a40', 2);
  rr(c, 2420, 320, 130, 110, 6); fs(c, '#a0623d'); covePlanks(c, 2422, 322, 126, 106, '#a0623d', { pw: 11, seed: 3, joint: 999 }); rr(c, 2420, 320, 130, 110, 6); c.lineWidth = 2.5; c.strokeStyle = '#3a2418'; c.stroke();
  rr(c, 2430, 330, 110, 90, 3); fs(c, '#fff3b8', 2);
  const bc = ['#4a7bd8', '#ffd25a', '#e8524a', '#ffd25a', '#4fb06a', '#4a7bd8'];
  c.fillStyle = '#e8524a'; c.font = '800 11px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('TIDE FESTIVAL!', 2485, 346);
  for (let i = 0; i < 6; i++) coveBellShape(c, 2444 + i * 16, 384 + (i % 2) * 6, 6, bc[i]);
  c.fillStyle = INK; c.font = '700 9px Nunito, sans-serif'; c.fillText('ring the tune at noon', 2485, 410);
  for (const [px, py] of [[2436, 334], [2534, 334], [2436, 414], [2534, 414]]) { circ(c, px, py, 2.5); fs(c, '#e8524a', 1); }
  rr(c, 2430, 430, 10, 30, 2); fs(c, '#8a6040'); rr(c, 2530, 430, 10, 30, 2); fs(c, '#8a6040');
  // trees, benches, lamps, flowers
  coveTree(c, 1770, 460, 170, 78, 1); coveTree(c, 2680, 460, 150, 70, 2); coveTree(c, 160, 460, 160, 74, 3);
  rr(c, 1580, 420, 70, 8, 3); fs(c, '#8a5a3a', 1.8); rr(c, 1580, 400, 70, 6, 2); fs(c, '#8a5a3a', 1.8); for (const lx of [1584, 1640]) { rr(c, lx, 428, 6, 32, 1); fs(c, '#3a3350', 1.5); }
  for (const lx of [1100, 1700, 2620]) coveStreetLamp(c, lx, 460, tide);
  for (const px of [620, 1060, 1180, 2380, 2580]) covePlant(c, px, 460, 0.85, ['#ff8fb8', '#ffd25a', '#9b7bff', '#fff8ea', '#e8524a'][px % 5]);
  coveSign(c, 2740, 460, 'Cliff Path', '#e8c48a', 1);
}
SCENES.cove_square = {
  id: 'cove_square', island: 'cove', name: 'Clocktower Square', w: 2800, h: 540, ground: 'cobble',
  grounds: [[0, 2800, 460]],
  exits: { left: { to: 'cove_market', spawn: { x: 2340, y: 460 } }, right: { to: 'cove_cliffs', spawn: { x: 60, y: 820 } } },
  bg: (c, sc) => coveSky(c, sc),
  plats: [
    { x: 440, y: 250, w: 84, s: 'wood', draw() { } },
    { x: 790, y: 330, w: 220, s: 'awning', col: '#4fb06a' },
    { x: 1846, y: 410, w: 148, s: 'stone', draw() { } },
    { x: 1894, y: 300, w: 52, s: 'stone', draw() { } },
  ],
  crates: [{ id: 'bc1', x: 690, y: 460, label: 'BOOTS', limit: [340, 760] }],
  back(c) {
    const tide = coveTide(), win = F('cove_nell_distract') && !has('cove_ledger');
    coveTiles(c, 'sqfar' + (tide ? 1 : 0), -40, 40, 2880, 430, (cc) => coveSquareArt(cc, tide, win, 0), 1000, 430);
    for (let i = 0; i < 9; i++) { if (i === 4 || i % 2) continue; const x = i * 310 - 40 + (i === 3 ? -30 : 0), h = 132 + hash(i * 2) * 20, rh = 44 + hash(i) * 14; if (coveVis(x, x + 170)) coveSmoke(c, x + 170 * 0.74 + 1, 330 - h - rh * 0.78 - 26, i, 0.7); }
    coveStrollers(c, 346, 620, 1180, 2, 2); coveStrollers(c, 346, 1620, 1990, 1, 1); coveStrollers(c, 346, 2400, 2760, 1, 0);
    coveTiles(c, 'sqnear' + (tide ? 1 : 0) + (win ? 1 : 0), -40, 40, 2880, 430, (cc) => coveSquareArt(cc, tide, win, 1), 1000, 430);
    coveTower(c, 1400, 460, 280, 560, { door: true, part: 'live' });
    for (const fx of [2030, 2350]) coveFlag(c, fx + 2, 120, 30, 18, '#7a5ac8', '#ffd25a', fx);
    if (tide) {
      coveBunting(c, 1100, 1245, 310, 14, 0); coveBunting(c, 1555, 1700, 310, 14, 3); coveBunting(c, 1700, 2620, 220, 50, 2); coveBunting(c, 560, 1100, 200, 30, 4);
      c.strokeStyle = 'rgba(160,220,250,.9)'; c.lineWidth = 4; for (let k = -1; k <= 1; k += 2) { c.beginPath(); c.moveTo(1896, 296); c.quadraticCurveTo(1896 + k * 40, 250, 1896 + k * 70, 410); c.stroke(); }
      for (let i = 0; i < 3; i++) { const k = (T * 0.8 + i / 3) % 1; c.strokeStyle = `rgba(255,255,255,${0.7 * (1 - k)})`; c.lineWidth = 1.5; ell(c, 1920 + (i - 1) * 30, 414, 4 + k * 22, 1 + k * 3); c.stroke(); }
    } else { coveBunting(c, 1100, 1245, 310, 14, 0); coveBunting(c, 1555, 1700, 310, 14, 3); }
    covePerchGull(c, 1100, 305, 0.5, 21); covePerchGull(c, 1922, 288, 0.45, 22); covePerchGull(c, 425, 92, 0.5, 23);
    for (const [px, ph] of [[1170, 0], [2010, 1], [2560, 2]]) { if (!coveVis(px - 30, px + 30)) continue; const peck = Math.max(0, Math.sin(T * 3 + ph * 2)) > 0.7; c.save(); c.translate(px + Math.sin(T * 0.4 + ph) * 20, 462); c.scale(0.42 * (Math.cos(T * 0.4 + ph) > 0 ? 1 : -1), 0.42); c.rotate(peck ? 0.5 : 0); covePerchGull(c, 0, 0, 1, 30 + ph); c.restore(); }
  },
  mid(c) { coveTiles(c, 'sqcob', 0, 456, 2800, 84, (cc) => coveCobbles(cc, 0, 460, 2800, 80, 9, '#c4b8a0'), 1000, 84); },
  front(c) {
    const m = coveSqActor('Mortimer Muckle');
    if (m && (!m.cond || m.cond()) && (F('cove_flee') || F('cove_hatgear'))) gearShape(c, m.x, m.y - 172, 13, 10, T * 3, '#c98a2a');
    const n = coveSqActor('Nell Starling');
    if (F('cove_nell_distract') && !has('cove_ledger') && !F('cove_flee') && n) { const q = ['So how do boots WORK?', 'Why are they called boots?', 'Do fish wear boots?', 'What’s your favourite boot?', 'Can I try one? Can I try ALL of them?'][Math.floor(T / 2.4) % 5]; drawBubble(c, n.x, n.y - 126, q, null, { maxW: 200 }); }
  },
  fore(c) {
    const k = 1.32;
    for (let i = -1; i < 7; i++) {
      const sx = i * 600 + 420 - cam.x * k; if (sx < -120 || sx > W + 120) continue;
      c.drawImage(coveSprite('sqfore' + (i % 2 + 2) % 2, 160, 100, (cc) => { const v = (i % 2 + 2) % 2; cc.translate(80, 100); coveBush(cc, -30, 0, 44, ['#2f6a3e', '#3f8a4a', '#5aa357']); coveBush(cc, 24, 0, 36, ['#2f6a3e', '#4a9a50', '#6fb862']); for (let f = 0; f < 8; f++) { cc.fillStyle = v ? '#ff8fb8' : '#fff8ea'; circ(cc, -60 + hash(f + v) * 110, -14 - hash(f * 3 + v) * 30, 3.2); cc.fill(); cc.fillStyle = '#ffd25a'; circ(cc, -60 + hash(f + v) * 110, -14 - hash(f * 3 + v) * 30, 1.3); cc.fill(); } }), sx - 70, 452, 140, 88);
    }
  },
  actors: [
    { name: 'Stockroom Door', x: 345, y: 460, w: 80, h: 140, talk() { say([[null, 'A heavy door with a big brass padlock. The sign says KEEP OUT. THIS MEANS YOU. It feels like it’s looking right at you.'], ['me', 'There’s a window up near the roof, though…']]); } },
    { name: 'Stockroom Window', x: 482, y: 250, w: 84, h: 96, hint: 'Climb in the window', door: 'cove_stock', spawn: { x: 170, y: 460 }, lock: () => !F('cove_nell_distract') ? 'Muckle is watching his stall like a hawk. A hawk in a top hat. He’d spot you climbing in. Maybe someone could keep him busy?' : null },
    { name: 'Display Boot', x: 764, y: 410, w: 56, h: 60, talk() { say([[null, F('cove_bootmatch') ? 'The display boot. Size 13, with that big curly M on the sole. Exactly like the prints in the tower.' : 'A shiny green Mudmaster on a little stand. It’s size 13, and the sole has wavy lines and a big curly M.'], ...(has('cove_sketch') && !F('cove_bootmatch') ? [['me', 'Hmm. I should compare it with my sketch. Use the magnifying glass on it!']] : [])]); }, use(id) {
      if (id !== 'cove_magnifier' && id !== 'cove_sketch') return false;
      if (!has('cove_sketch')) { say([[null, 'You peer at the sole. Wavy lines and a big curly M. Size 13. Huge.'], ['me', 'I’ll remember that.']]); return true; }
      if (F('cove_bootmatch')) { say([['me', 'Still a perfect match.']]); return true; }
      setF('cove_bootmatch');
      say([[null, 'You hold your sketch next to the display boot. Wavy lines… a big curly M… size 13…'], ['me', 'A PERFECT match! Whoever made those prints was wearing Muckle’s Mudmasters!'], ['Mortimer Muckle', 'Lots of people have big feet! It’s a free country! Feet are FREE!', { mood: 'angry' }], ['me', '(But only one person’s been selling them…)']]);
      return true;
    } },
    { name: 'Mortimer Muckle', x: 1050, y: 460, look: COVE_LOOK.muckle, voice: 0.9, cond: () => !F('cove_flee') || coveRun, talk() { coveMuckleTalk(); } },
    { name: 'Tidewhistle Clocktower', door: 'cove_tower', spawn: { x: 210, y: 2120 }, x: 1400, y: 460, w: 90, h: 120, hint: 'Go into the clocktower' },
    { name: 'Nell Starling', x: 1640, y: 460, look: COVE_LOOK.nell, voice: 1.45, talk() { coveNellTalk(); } },
    { name: 'Fountain', x: 1920, y: 452, w: 170, h: 70, talk() { say([[null, coveTide() ? 'The fish statue is spouting again. Somebody threw a coin in for luck. It was probably Rudy.' : 'The fountain is bone dry. Even the stone fish looks thirsty.']]); } },
    { name: 'Mayor Puddleby', x: 2170, y: 460, look: COVE_LOOK.mayor, voice: 1.05, talk() { coveMayorTalk(); } },
    { name: 'Festival Poster', x: 2485, y: 440, w: 130, h: 130, read: () => coveTuneNote() },
    // Fergus runs about to the right of the Mayor (x 2170): from 1720 he ran straight through her, the fountain and the festival crowd
    { name: 'Fergus', x: 2300, y: 460, look: COVE_LOOK.fergus, voice: 1.5, wander: [2240, 2650, 60], talk() { coveFergusTalk(); }, use(id) {
      if (id !== 'cove_cookie') return false;
      take('cove_cookie'); setF('cove_fergus_fed');
      say([['Fergus', 'A COG COOKIE! You’re the best! Okay, okay, here’s my secret.', { mood: 'happy' }], ['Fergus', 'Up the cliff path there’s a waterfall. If you jump up BEHIND the water, there’s a secret cave. I hid my best marble in there!'], ['Fergus', 'You can keep it if you find it. I’ve got about nine hundred more.'], () => addCoins(10, P.x, P.y - 120)]);
      return true;
    } },
  ],
  pickups: [...coveCoinRow('cove_qa', 830, 298, 4, 46), { key: 'cove_qf0', coin: 2, x: 1920, y: 266 }, { key: 'cove_qp0', coin: 2, x: 480, y: 218 }],
  onEnter() { const n = coveSqActor('Nell Starling'), mu = coveSqActor('Mortimer Muckle'), my = coveSqActor('Mayor Puddleby'); coveRun = false; mu.x = 1050; mu.walkTo = null; my.x = 2170; my.walkTo = null; n.walkTo = null; n.x = F('cove_nell_distract') && !has('cove_ledger') && !F('cove_flee') ? 1130 : 1640; mu.fixedFace = F('cove_nell_distract') && !has('cove_ledger') && !F('cove_flee'); mu.face = 1; },
};
function coveMuckleTalk() {
  const M = 'Mortimer Muckle';
  if (F('cove_flee')) return;
  if (coveReadyToAccuse()) {
    say([[M, 'Step right up, step right… oh. It’s you. Why are you looking at me like that?', { mood: 'wow' }], { choices: [['I know what you did, Mr. Muckle.', [() => coveAccuse()]], ['Never mind.', [[M, 'Phew. I mean: splendid! Buy some boots!']]]] }]);
    return;
  }
  const ch = [];
  if (!has('cove_boots')) ch.push(['Buy a pair of Mudmasters (30 coins)', [() => {
    if ((S.coins || 0) >= 30) { S.coins -= 30; updateHud(); give('cove_boots'); sfx('coin'); say([[M, 'SOLD! A fine choice! Waterproof, mud-proof, regret-proof! No refunds!', { mood: 'happy' }]]); }
    else say([[M, 'Thirty coins, my friend, and I count ’em. Come back when your pockets jingle.', { mood: 'smug' }], ['me', '(I have ' + (S.coins || 0) + '. Coins hide on roofs and awnings around town…)']]);
  }]]);
  ch.push(['Why are your boots so expensive?', [[M, 'Supply and demand! The tide’s out, demand is up, and I supply! Isn’t the economy BEAUTIFUL?', { mood: 'smug' }]]]);
  ch.push(['Where were you when the clock stopped?', [[M, 'Me? Selling boots, naturally. Well, I STARTED selling boots right after. Lucky timing! Ha. Ha ha. Ha.', { mood: 'wow' }], [null, 'A bead of sweat rolls down from under his very tall hat.']]]);
  ch.push(['Bye.', [[M, 'Tell your friends! Tell your friends’ feet!']]]);
  say([[M, F('cove_muckle_hi') ? rnd(['Back for more boots? Your other feet must be jealous.', 'Mudmasters! Get your Mudmasters! The mud waits for no one!']) : 'Step right up, step right up! Muckle’s Marvelous Mudmasters! Waterproof! Mud-proof! Regret-proof!', { mood: 'happy' }],
    ...(F('cove_muckle_hi') ? [] : [[M, 'Only thirty coins! Previously three. Inflation, you understand. Very sad. Very… profitable.', { mood: 'smug' }]]),
    () => setF('cove_muckle_hi'), { choices: ch }]);
}
const COVE_ROUNDS = [
  { q: 'Sabotage? Me? I have never set one muddy toe inside that clocktower!', right: 'cove_sketch', wrong: 'Ha! That proves nothing! Next you’ll accuse the gulls!',
    yes: [['Nell Starling', 'EXHIBIT A! The prints in the tower: size thirteen, wavy lines, a big curly M. Just like the boots on your stall!'], ['Mortimer Muckle', 'Lots of people wear Mudmasters!', { mood: 'angry' }], ['Mayor Puddleby', 'Not before the tide went out, they didn’t, Mortimer. Nobody needed them.']] },
  { q: 'Pfft. Anyone could buy my boots! Besides, the tower is LOCKED. Only the Keeper has a key!', right: 'cove_ticket', wrong: 'Is that supposed to be evidence? I’ve seen scarier things in a sandwich.',
    yes: [['me', 'Wim at the Tackle & Tinker cut you a copy of the clocktower key. You paid in boot coupons.'], ['Mortimer Muckle', 'I… collect keys. As a hobby. Big brass ones. That open clocktowers.', { mood: 'sad' }]] },
  { q: 'FINE, I had a key cut. For dusting! Why on earth would a humble boot-seller want the tide to stay out?', right: 'cove_ledger', wrong: 'Ha! You’ve got nothing! NOTHING!',
    yes: [['me', 'It’s all in your secret ledger. Two pairs a week before. Forty-seven pairs. Then a hundred and twelve! And a plan to dig up the wreck’s treasure before anyone fixed the clock.'], ['Mayor Puddleby', 'MORTIMER MUCKLE! You stopped the TIDE to sell BOOTS?!', { mood: 'angry' }], ['Mortimer Muckle', 'And to find treasure! Don’t forget the treasure! It was a two-part plan!', { mood: 'smug' }]] },
];
function coveAccuseRound(i) {
  const R = COVE_ROUNDS[i];
  const opts = [['Show the boot-print sketch', 'cove_sketch'], ['Show the key-cutting ticket', 'cove_ticket'], ['Show the secret ledger', 'cove_ledger'], ['Point dramatically and say nothing', null]];
  return [['Mortimer Muckle', R.q, { mood: 'smug' }], { choices: opts.map(([label, id]) => [label, id === R.right ? [...R.yes, () => say(i < 2 ? coveAccuseRound(i + 1) : coveFleeLines())] : [() => setF('cove_wrongclue'), ['Mortimer Muckle', id ? R.wrong : 'Ooh, very dramatic. Very pointy. Still innocent!', { mood: 'smug' }], ['Nell Starling', 'Psst, partner! Show him the RIGHT clue!'], () => say(coveAccuseRound(i))]]) }];
}
function coveAccuse() {
  const my = coveSqActor('Mayor Puddleby'), n = coveSqActor('Nell Starling');
  my.walkTo = 1200; my.walkSpeed = 560; n.walkTo = 1130; n.walkSpeed = 220;
  say([
    ['me', 'You stopped the clock on purpose. And I can prove it.'],
    ['Mortimer Muckle', 'Stopped? The clock? I’m a humble boot salesman! Look how humbly I’m standing!', { mood: 'smug' }],
    ['Nell Starling', 'MAYOR! Mayor Puddleby! Come quick! We’re SOLVING A CRIME!'],
    { wait: 1.4 },
    ['Mayor Puddleby', 'A crime? In MY town? In FESTIVAL WEEK?', { mood: 'wow' }],
    ['Nell Starling', 'Remember, partner: a real sleuth never guesses. Show him the RIGHT clue, every time!'],
    ...coveAccuseRound(0),
  ]);
}
function coveFleeLines() {
  const mu = coveSqActor('Mortimer Muckle');
  return [
    ['Mortimer Muckle', 'Fine! FINE! I did it! But you’ll never fix that clock without the biggest gear of all…', { mood: 'angry' }],
    ['Mortimer Muckle', '…and it’s safe and snug right… under… my HAT!', { mood: 'smug' }],
    () => { setF('cove_hatgear'); sfx('magic'); sparkle(mu.x, mu.y - 170, '#ffd25a', 12); },
    ['Nell Starling', 'THAT’S why his hat is so tall!', { mood: 'wow' }],
    ['Mortimer Muckle', 'Toodle-oo! The treasure awaits!'],
    () => { if (coveV3() && !F('cove_wrongclue')) badge('cove_b_sleuth'); setF('cove_flee'); coveRun = true; mu.fixedFace = false; mu.walkTo = -120; mu.walkSpeed = 400; mu.onArrive = () => { coveRun = false; }; sfx('whoosh'); },
    { wait: 1.2 },
    ['Mayor Puddleby', 'After him! He’s running for the harbor!', { mood: 'angry' }],
    ['Nell Starling', 'Treasure… the SHIPWRECK! He’s heading for the wreck on the seabed! Down the dock ladder and across the mud flats. Go, partner, GO!'],
  ];
}
function coveNellTalk() {
  const N = 'Nell Starling';
  if (!F('cove_nell_hi')) {
    say([
      [N, 'Psst! Hey! You! You look like a detective. Or at least like someone who could carry a detective’s stuff.'],
      [N, 'Nell Starling, Starling Detective Agency. Established last Tuesday.', { mood: 'smug' }],
      [N, 'This is no ordinary clock breakdown. This is a CRIME. I can smell it. It smells like… harbor mud.'],
      { choices: [
        ['I’m in. Partners?', [[N, 'PARTNERS! I’ve always wanted a partner! Mum says the cat doesn’t count.', { mood: 'happy' }]]],
        ['Who do you suspect?', [[N, 'Suspect one: Rosco the baker. He makes GEAR-SHAPED cookies. Suspicious! Suspect two: the gulls. They steal everything.'], [N, 'Suspect three: you. Kidding! Mostly. Okay, you’re cleared. Partners?']]],
      ] },
      [N, 'Here’s my spare magnifying glass. Use it on anything suspicious. Everything is suspicious. That’s the first rule of detecting.'],
      () => { setF('cove_nell_hi'); give('cove_magnifier'); },
      [N, 'Keeper Winifred found boot prints in the tower. Start there!'],
      ...(coveV3() && F('cove_hook') ? [['me', 'Nell, did you see the man on the clock face this morning? The one with a clock for a face?'], [N, 'A CLOCK FACE?! No! I was looking at the bell! EVERYBODY was looking at the bell!', { mood: 'wow' }], [N, 'Clue number zero, partner: somebody who wanted us all looking the other way.']] : []),
      () => coveCh2(),
    ]);
    return;
  }
  if (coveTide()) { say([[N, 'Case CLOSED! Starling & {name}, Detectives. I’m getting business cards made.', { mood: 'happy' }]]); return; }
  if (coveV3() && F('cove_boss_won')) return say([[N, 'Starling and {name}. Two detectives. One very large client list.']]);
  if (coveAuctionActive()) return coveNellAuction();
  if (coveV3() && F('cove_tock_mast')) { say([[N, F('cove_minnow_stolen') && !F('cove_chase_won') ? 'He stole a GEAR and ran over the ROOFS? Get him, partner!' : F('cove_hoisted') ? 'Old Thunder’s back! Now the gears, partner. Top of the tower!' : hasPower('cove_grapple') ? 'Is that Granny Maud’s grapple?! Haul Old Thunder up! I’ll round up some helpers!' : 'Tolliver Pike? He’s selling my school ferry! Ask Keeper Winifred about the bell!']]); return; }
  if (F('cove_flee')) { say([[N, F('cove_caught') ? 'You CAUGHT him?! Now fix the clock, partner! Top of the tower!' : 'He ran for the shipwreck on the seabed! Dock, ladder, mud flats, seabed. Go go GO!']]); return; }
  if (F('cove_nell_distract') && !has('cove_ledger')) { say([[N, '(whispering) I’m keeping him busy! Climb in the stockroom window! I can do this ALL DAY. Mr. Muckle, what’s the shiniest boot you’ve ever seen?']]); return; }
  if (coveReadyToAccuse()) { say([[N, 'We’ve got EVERYTHING. Boot prints, the key ticket, the ledger! Go talk to Muckle and show him the proof. I’ll fetch the Mayor!', { mood: 'happy' }]]); return; }
  if (has('cove_ledger') && coveEvidence() === 3) { say([[N, 'We have all three clues! But let’s find the missing gears first, so we can fix the clock the second we nab him.'], [N, coveGearHint()]]); return; }
  if (F('cove_bootmatch') && !has('cove_ledger')) {
    say([[N, 'The boots match. Muckle’s our man, I KNEW it. Well, I suspected the baker first. And the gulls. But THEN I knew it.'], [N, 'If only we could see inside his stockroom. Bet there are clues in there.'], { choices: [
      ['Can you distract him while I climb in?', [[N, 'Can I?! Watch and learn, partner. I’m going to ask him ONE HUNDRED questions about boots.', { mood: 'happy' }], () => { setF('cove_nell_distract'); const n = coveSqActor(N), mu = coveSqActor('Mortimer Muckle'); n.walkTo = 1130; n.walkSpeed = 160; mu.fixedFace = true; mu.face = 1; }, [N, 'Push that boot crate under the window and climb in. GO!']]],
      ['Not yet.', [[N, 'Ready when you are!']]],
    ] }]);
    return;
  }
  if (has('cove_sketch') && !F('cove_bootmatch')) { say([[N, 'Size thirteen, with an M on the sole… Who sells boots around here? Hmm. HMMMM. Compare your sketch with somebody’s boots!']]); return; }
  if (!has('cove_sketch')) { say([[N, 'Use the magnifying glass on the boot prints inside the tower. A real detective always starts with the floor!']]); return; }
  say([[N, rnd(['Detecting is mostly squinting. You’re doing great.', 'A good detective never gives up. Or gets hungry. I’m a bit hungry.'])]]);
}
function coveGearHint() {
  if (!has('cove_gear_small')) return 'Margo says a gull flew off toward the lighthouse with something shiny. Up the cliff path, east of here!';
  if (!has('cove_gear_mid')) return 'His ledger says the middle gear is under the old anchor on the seabed. You’ll need something to drag it with.';
  return 'Go get him!';
}
function coveMayorTalk() {
  const MY = 'Mayor Puddleby';
  if (coveV3()) { if (coveMayorV3()) return; }
  else if (coveTide() && !S.stamps.includes('cove')) {
    say([
      [MY, 'Do you hear that? Bells! Water! BOATS FLOATING!', { mood: 'happy' }],
      [MY, 'Citizens of Tidewhistle! Our tide has come home, and it’s all thanks to {name}!'],
      [MY, 'On behalf of every soggy sailor, every grumpy crab, and one very relieved baker, please accept the Tidewhistle Cove island stamp!'],
      () => awardStamp('cove'),
    ]);
    return;
  }
  if (S.stamps.includes('cove') && !coveV3()) { say([[MY, rnd(['The Tide Festival is ON! Rosco is entering the pie contest. Nobody else is. Out of fear.', 'You are welcome in Tidewhistle forever, {name}. I’ve had it written into the town rules. In glitter.'])]]); return; }
  if (!F('cove_mayor_hi')) {
    say([
      [MY, 'Welcome, welcome to Tidewhistle! I’m Mayor Delphine Puddleby. Don’t mind the mud, we’re having a teensy tide emergency.'],
      [MY, 'The Tide Festival is in TWO DAYS! At noon we ring the old Tide-Ringing Tune on the bells, everybody cheers, there’s a pie contest…', { mood: 'happy' }],
      [MY, '…but how can we ring the tide in when the clock won’t even tick?', { mood: 'sad' }],
      { choices: [
        ['I can help!', [[MY, 'Would you?! Oh, splendid!']]],
        ['Pie contest?', [[MY, 'Rosco has won eleven years in a row. Nobody else enters. Out of fear.']]],
      ] },
      [MY, 'Take a festival flyer! The old bell tune is printed on it, in case you get that clock ticking in time.'],
      () => { setF('cove_mayor_hi'); give('cove_flyer'); },
    ]);
    return;
  }
  say([[MY, F('cove_caught') ? 'Mortimer Muckle! Stuck in the mud! I’ve never been so cross and so relieved at the same time. Now, the clock!' : rnd(['Two days to the festival! Or three. Or never! No, no. Two!', 'If you lose the bell tune, the poster by the town hall has it too.', 'Every boot in town is a Muckle boot now. It’s like a boot invasion.'])]]);
}
function coveFergusTalk() {
  const Fg = 'Fergus';
  if (has('cove_cookie') && !F('cove_fergus_fed')) { say([[Fg, 'Is that… a COG COOKIE? I’ll trade you a SECRET for it! A real one!', { mood: 'wow' }], ['me', '(I could give him the cookie from my Backpack.)']]); return; }
  if (F('cove_fergus_fed')) { say([[Fg, rnd(['Did you find my marble behind the waterfall? It’s the moon one!', 'Cookie powers: ACTIVATED.'])]]); return; }
  say([[Fg, rnd(['I saw a TALL HAT sneak into the clocktower at midnight! Mum says I was dreaming. I wasn’t. I was having a midnight snack.', 'I know a secret about the cliffs! I’ll tell you… for a cookie.', 'I’m the fastest kid in Tidewhistle! Watch! …you weren’t watching.'])]]);
  setF('cove_fergus_met');
}
function coveTuneNote() {
  return { title: 'The Tide-Ringing Tune', style: 'poster', w: 440, h: 150,
    text: 'Ring it on the Tide Bells at noon, and the sea comes home!\n*Big blue booms, and the sun bell sings,*\n*the little red one squeaks and dings,*\n*the sun bell sings, the green bell hums,*\n*big blue booms, and IN it comes!*',
    draw(c, w, h) { c.fillStyle = '#fff3b8'; c.fillRect(0, 0, w, h); const cols = ['#4a7bd8', '#ffd25a', '#e8524a', '#ffd25a', '#4fb06a', '#4a7bd8'], sz = [26, 18, 12, 18, 21, 26]; for (let i = 0; i < 6; i++) { coveBellShape(c, 50 + i * 68, 100, sz[i], cols[i]); c.fillStyle = INK; c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText(String(i + 1), 50 + i * 68, 134); } c.strokeStyle = 'rgba(34,28,53,.4)'; c.lineWidth = 2; c.setLineDash([4, 6]); c.beginPath(); c.moveTo(20, 30); c.lineTo(w - 20, 30); c.stroke(); c.setLineDash([]); } };
}

// ============================================================
// MUCKLE'S STOCKROOM
// ============================================================
function coveStockArt(c) {
  covePlanks(c, 0, 0, 1100, 460, '#6a4e3a', { pw: 30, vert: true, seed: 71, joint: 999, weather: 0.35 });
  c.fillStyle = vgrad(c, 0, 460, ['rgba(20,10,10,.35)', 'rgba(20,10,10,0)', 'rgba(20,10,10,.25)']); c.fillRect(0, 0, 1100, 460);
  for (const bx of [0, 270, 820]) { rr(c, bx, 0, 16, 460, 2); fs(c, '#4a3226', 2); }
  covePlanks(c, 0, 0, 1100, 20, '#4a3226', { pw: 20, seed: 3 }); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(0, 20, 1100, 6);
  // the window you came in through
  rr(c, 112, 52, 106, 96, 5); fs(c, '#8a6a4a', 2.5);
  rr(c, 120, 60, 90, 80, 4); c.save(); c.clip(); c.fillStyle = vgrad(c, 60, 140, ['#7cc0e8', '#cfeefa', '#ffe6c2']); c.fillRect(120, 60, 90, 80); c.fillStyle = '#e8524a'; c.beginPath(); c.moveTo(150, 140); c.lineTo(178, 110); c.lineTo(206, 140); c.fill(); c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.moveTo(126, 140); c.lineTo(156, 60); c.lineTo(168, 60); c.lineTo(138, 140); c.fill(); c.restore();
  rr(c, 120, 60, 90, 80, 4); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.moveTo(165, 60); c.lineTo(165, 140); c.moveTo(120, 100); c.lineTo(210, 100); c.stroke();
  rr(c, 106, 144, 118, 8, 2); fs(c, '#8a6a4a', 2);
  // stacks of boot boxes (the staircase)
  const box = (x, y, w, h, lbl, k) => { const col = ['#c98a5a', '#d09460', '#bf8050'][k % 3]; rr(c, x, y, w, h, 2); fs(c, col, 2); c.fillStyle = shade(col, -0.18); c.fillRect(x + 1, y + 1, w - 2, 6); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(x + 2, y + 1, w - 4, 1.5); c.fillStyle = '#fff3d6'; rr(c, x + w / 2 - 20, y + 9, 40, 12, 2); c.fill(); c.fillStyle = INK; c.font = '800 8px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(lbl, x + w / 2, y + 15.5); if (k % 4 === 1) { c.strokeStyle = '#8a4a3a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x + 10, y); c.lineTo(x + 10, y + h); c.stroke(); } };
  for (let k = 0; k < 4; k++) for (let i = 0; i < 2; i++) box(300 + i * 60, 360 + k * 25, 60, 25, 'SIZE 13', k + i);
  for (let k = 0; k < 8; k++) for (let i = 0; i < 2; i++) box(480 + i * 60, 260 + k * 25, 60, 25, k % 2 ? 'SIZE 13' : 'MUDMSTR', k + i * 2);
  for (let k = 0; k < 12; k++) for (let i = 0; i < 2; i++) box(660 + i * 60, 160 + k * 25, 60, 25, k % 3 ? 'BOOTS' : 'MORE!!', k * 3 + i);
  for (const [x, y] of [[300, 360], [480, 260], [660, 160]]) { c.fillStyle = 'rgba(255,240,210,.25)'; c.fillRect(x + 2, y + 1, 116, 2); }
  // a few boots that escaped their boxes
  coveBoot(c, 440, 460, 0.36, '#4fb06a'); coveBoot(c, 462, 462, 0.36, '#4fb06a'); c.save(); c.translate(810, 456); c.rotate(-1.4); coveBoot(c, 0, 0, 0.34, '#ffd25a'); c.restore();
  // desk: papers, coins in sacks, a candle
  rr(c, 60, 380, 160, 80, 4); fs(c, '#4a3226'); covePlanks(c, 64, 384, 152, 72, '#4a3226', { pw: 12, seed: 9, joint: 999 }); for (const dx of [70, 146]) { rr(c, dx, 396, 64, 24, 3); c.lineWidth = 1.5; c.strokeStyle = 'rgba(0,0,0,.4)'; c.stroke(); circ(c, dx + 32, 408, 2.5); fs(c, '#c9a24a', 1); }
  rr(c, 54, 372, 172, 12, 3); fs(c, '#6a4a3a');
  for (let i = 0; i < 3; i++) { c.save(); c.translate(76 + i * 10, 370 - i * 2); c.rotate(-0.1 + i * 0.12); rr(c, -14, -4, 30, 6, 1); fs(c, '#fdf3d8', 1); c.restore(); }
  rr(c, 186, 352, 10, 20, 2); fs(c, '#fff3d6', 1.5); rr(c, 180, 368, 22, 5, 2); fs(c, '#c9a24a', 1.2);
  for (const [sx, s] of [[244, 1], [268, 0.8]]) { c.save(); c.translate(sx, 460); c.scale(s, s); c.beginPath(); c.moveTo(-14, 0); c.quadraticCurveTo(-20, -24, -6, -30); c.lineTo(6, -30); c.quadraticCurveTo(20, -24, 14, 0); c.closePath(); fs(c, '#c9b48a', 2); c.lineWidth = 2; c.strokeStyle = '#6a4a2a'; c.beginPath(); c.moveTo(-6, -30); c.lineTo(6, -30); c.stroke(); c.fillStyle = '#8a6a2a'; c.font = '800 12px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('$', 0, -10); c.restore(); }
  // the portrait
  rr(c, 872, 192, 136, 166, 6); fs(c, '#a07a2a', 3); rr(c, 880, 200, 120, 150, 4); fs(c, '#c9a24a', 4); rr(c, 890, 210, 100, 110, 2); fs(c, '#ffe6c2', 2);
  c.save(); rr(c, 890, 210, 100, 110, 2); c.clip(); c.fillStyle = vgrad(c, 210, 320, ['#c0504a', '#8a3a3a']); c.fillRect(890, 210, 100, 110); c.fillStyle = 'rgba(255,220,150,.3)'; circ(c, 940, 250, 40); c.fill(); c.restore();
  c.save(); c.translate(940, 316); c.scale(0.75, 0.75); drawAvatar(c, fullLook(COVE_LOOK.muckle), { t: 0, facing: 1, mood: 'smug' }); c.restore();
  rr(c, 896, 330, 88, 14, 2); fs(c, '#e0b04e', 1.5); c.fillStyle = INK; c.font = '800 8px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText('SALESMAN OF THE YEAR', 940, 340);
  // polish tins on the high shelf
  for (let i = 0; i < 3; i++) { ell(c, 858 + i * 22, 146, 9, 4); fs(c, ['#2a2a3a', '#c0504a', '#2a2a3a'][i], 1.5); rr(c, 849 + i * 22, 138, 18, 8, 3); fs(c, ['#3a3a4a', '#d0605a', '#3a3a4a'][i], 1.5); }
  // chalkboard
  rr(c, 856, 376, 208, 88, 5); fs(c, '#8a5a35', 2.5);
  rr(c, 860, 380, 200, 80, 4); fs(c, '#2a3a32', 4);
  c.fillStyle = 'rgba(255,255,255,.06)'; for (let i = 0; i < 5; i++) { ell(c, 900 + i * 36, 420 + Math.sin(i) * 14, 22, 8); c.fill(); }
  c.fillStyle = '#f3f3e6'; c.font = '700 12px Nunito, sans-serif'; c.textAlign = 'left'; c.fillText('MASTER PLAN:', 874, 400); c.fillText('1. stop clock  2. sell boots', 874, 418); c.fillText('3. dig treasure  4. ???', 874, 434); c.fillText('5. PROFIT!!!', 874, 450);
  c.strokeStyle = '#f3f3e6'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(874, 404); c.lineTo(960, 404); c.stroke(); c.beginPath(); c.arc(1030, 444, 12, 0, TAU); c.stroke();
  // mouse hole, cobwebs
  c.fillStyle = '#140c0c'; c.beginPath(); c.moveTo(1032, 460); c.lineTo(1032, 448); c.arc(1044, 448, 12, Math.PI, 0); c.lineTo(1056, 460); c.closePath(); c.fill();
  for (const [wx, d] of [[16, 1], [1100, -1], [286, 1]]) { c.strokeStyle = 'rgba(240,240,255,.3)'; c.lineWidth = 1; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(wx, 26 + i * 12); c.quadraticCurveTo(wx + d * (20 - i * 3), 46 + i * 6, wx + d * (44 - i * 9), 26); c.stroke(); } for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(wx, 26); c.lineTo(wx + d * 50, 76 - i * 16); c.stroke(); } }
}
SCENES.cove_stock = {
  id: 'cove_stock', island: 'cove', name: 'Muckle’s Stockroom', w: 1100, h: 540, ground: 'floor',
  grounds: [[0, 1100, 460]],
  plats: [{ x: 300, y: 360, w: 120, s: 'wood', draw() { } }, { x: 480, y: 260, w: 120, s: 'wood', draw() { } }, { x: 660, y: 160, w: 120, s: 'wood', draw() { } }, { x: 840, y: 150, w: 170, s: 'shelf' }],
  bg(c) { coveInteriorBg(c, '#2a2220'); },
  back(c) {
    cachedArt(c, 'stock', 0, 0, 1100, 470, coveStockArt);
    coveShaft(c, 120, 140, 90, 120, 460, 220, 0.2, '255,240,200'); coveMotes(c, 120, 160, 220, 300, 16, '255,245,220', 2);
    { const sw = Math.sin(T * 0.9) * 0.06; c.save(); c.translate(580, 20); c.rotate(sw); c.lineWidth = 2; c.strokeStyle = '#2a2a3a'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 70); c.stroke(); const rg = c.createRadialGradient(0, 84, 0, 0, 84, 110); rg.addColorStop(0, 'rgba(255,226,150,.4)'); rg.addColorStop(1, 'rgba(255,226,150,0)'); c.fillStyle = rg; circ(c, 0, 84, 110); c.fill(); c.beginPath(); c.moveTo(-22, 80); c.quadraticCurveTo(0, 60, 22, 80); c.closePath(); fs(c, '#3a4a3a', 2); circ(c, 0, 86, 7); fs(c, '#fff3c0', 1.5); c.restore(); }
    { const f = Math.sin(T * 11) * 0.15 + Math.sin(T * 17) * 0.1; c.fillStyle = '#ffb050'; ell(c, 191, 346, 3, 6 + f * 4); c.fill(); c.fillStyle = '#fff6d0'; ell(c, 191, 348, 1.4, 3); c.fill(); const rg = c.createRadialGradient(191, 346, 0, 191, 346, 40); rg.addColorStop(0, 'rgba(255,200,120,.35)'); rg.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = rg; circ(c, 191, 346, 40); c.fill(); }
    { const peek = Math.max(0, Math.sin(T * 0.7)) ; if (peek > 0.2) { c.save(); c.translate(1044, 460); ell(c, 0, -6 * peek, 8, 6); fs(c, '#9a8aa0', 1.5); for (const k of [-1, 1]) { circ(c, k * 6, -12 * peek, 3.5); fs(c, '#ffb0c0', 1.2); } c.fillStyle = INK; circ(c, -3, -7 * peek, 1.2); c.fill(); circ(c, 3, -7 * peek, 1.2); c.fill(); c.restore(); } }
  },
  mid(c) { cachedArt(c, 'stockfloor', 0, 456, 1100, 84, (cc) => { covePlanks(cc, 0, 460, 1100, 80, '#7a5236', { pw: 16, seed: 31, joint: 170, weather: 0.25 }); cc.fillStyle = vgrad(cc, 460, 540, ['rgba(20,10,10,0)', 'rgba(20,10,10,.35)']); cc.fillRect(0, 460, 1100, 80); cc.strokeStyle = INK; cc.lineWidth = 2.5; cc.beginPath(); cc.moveTo(0, 460); cc.lineTo(1100, 460); cc.stroke(); }); },
  fore(c) {
    for (const [sx, d] of [[0, 1], [W, -1]]) { c.strokeStyle = 'rgba(240,240,255,.35)'; c.lineWidth = 1.2; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(sx, i * 14); c.quadraticCurveTo(sx + d * (26 - i * 3), 30 + i * 7, sx + d * (64 - i * 12), 0); c.stroke(); } for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(sx, 0); c.lineTo(sx + d * 70, 70 - i * 17); c.stroke(); } }
    const sx = 40 - cam.x * 0.3; c.drawImage(coveSprite('stockfore', 160, 90, (cc) => { const box = (x, y, w, h) => { rr(cc, x, y, w, h, 3); fs(cc, '#a06a42', 2.5); cc.fillStyle = 'rgba(0,0,0,.15)'; cc.fillRect(x + 2, y + 2, w - 4, 7); }; box(4, 30, 90, 60); box(70, 50, 86, 40); cc.fillStyle = INK; cc.font = '800 12px Nunito, sans-serif'; cc.textAlign = 'center'; cc.fillText('BOOTS!', 49, 66); }), sx - 60, 474, 160, 90);
  },
  actors: [
    { name: 'Climb out the window', x: 165, y: 460, w: 90, h: 400, door: 'cove_square', spawn: { x: 600, y: 460 }, hint: 'Climb out the window' },
    { name: 'Master Plan', x: 960, y: 460, w: 200, h: 90, read: { title: 'A chalkboard', style: 'sign', text: '*MASTER PLAN*\n1. Stop the clock (borrow key, take gears).\n2. Sell boots. LOTS of boots.\n3. Dig up the Merry Margery treasure.\n4. ???\n5. PROFIT!!!\n(Do NOT let the Keeper see this board.)' } },
    { name: 'Salesman of the Year', x: 940, y: 350, w: 120, h: 150, talk() { say([[null, 'A portrait of Mortimer Muckle, Salesman of the Year. The tiny print says: “Awarded by Mortimer Muckle.”']]); } },
  ],
  pickups: [
    { key: 'cove_ledger_p', item: 'cove_ledger', x: 140, y: 356, onGet() { say([[null, 'A thick ledger, stamped PRIVATE. You flip through it… boot sales, a treasure plan, and notes about where the gears are hidden!'], ['me', 'This is it. This is the motive! (I can read it from my Backpack.)']]); } },
    { key: 'secret_cove_goldboot', item: 'cove_goldboot', secret: true, x: 960, y: 118 },
    { key: 'cove_st0', coin: 2, x: 360, y: 326 }, { key: 'cove_st1', coin: 2, x: 540, y: 226 }, { key: 'cove_st2', coin: 2, x: 720, y: 126 },
  ],
};

// ============================================================
// INSIDE THE CLOCKTOWER — the tall climb
// ============================================================
function coveGearSpr(k) {
  return coveSprite('bggear' + k, 260, 260, (c) => {
    c.translate(130, 130); const r = 96, teeth = 14 + k * 3;
    c.beginPath(); for (let i = 0; i < teeth * 2; i++) { const a0 = i * Math.PI / teeth, a1 = (i + 1) * Math.PI / teeth; c.arc(0, 0, i % 2 ? r : r * 1.16, a0, a1); } c.closePath(); c.fillStyle = '#7a5a4a'; c.fill();
    c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + 0.26; c.beginPath(); c.moveTo(Math.cos(a) * 28, Math.sin(a) * 28); c.arc(0, 0, r * 0.74, a, a + TAU / 6 - 0.52); c.lineTo(Math.cos(a + TAU / 6 - 0.52) * 28, Math.sin(a + TAU / 6 - 0.52) * 28); c.closePath(); c.fill(); } c.globalCompositeOperation = 'source-over';
    c.strokeStyle = 'rgba(255,220,170,.25)'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, r * 0.86, Math.PI * 1.1, Math.PI * 1.6); c.stroke();
    circ(c, 0, 0, 24); c.fillStyle = '#8a6a50'; c.fill(); circ(c, 0, 0, 9); c.fillStyle = '#3a2a2a'; c.fill();
  });
}
function coveTowerBg(c, sc) {
  c.fillStyle = vgrad(c, 0, H, ['#2a2238', '#3a2a3a', '#4a3430']); c.fillRect(0, 0, W, H);
  // a dim far wall, scrolling slowly
  const oy = ((-cam.y * 0.3) % 600 + 600) % 600 - 600, ox = Math.round(-cam.x * 0.15);
  for (let y = oy; y < H; y += 600) { c.save(); c.translate(ox - 40, Math.round(y)); cachedArt(c, 'farwall', 0, 0, 1100, 600, (cc) => { coveStones(cc, 0, 0, 1100, 600, '#4a3a4a', { bw: 70, bh: 34, seed: 31, mortar: '#2e2434' }); for (const ax of [180, 560, 940]) { cc.fillStyle = 'rgba(20,12,24,.55)'; cc.beginPath(); cc.moveTo(ax - 70, 600); cc.lineTo(ax - 70, 260); cc.arc(ax, 260, 70, Math.PI, 0); cc.lineTo(ax + 70, 600); cc.closePath(); cc.fill(); } cc.fillStyle = 'rgba(30,20,40,.45)'; cc.fillRect(0, 0, 1100, 600); }); c.restore(); }
  // giant slow background gears (parallax)
  const py = -cam.y * 0.35, px = -cam.x * 0.2, spin = coveTide() || F('cove_gears_set') ? 3 : 0.2;
  for (let i = 0; i < 7; i++) { const x = px + 120 + (i % 3) * 360 + (i % 2) * 90, y = ((py + i * 330) % 1100 + 1100) % 1100 - 200, r = 70 + (i % 3) * 40; c.save(); c.globalAlpha = 0.55; c.translate(x, y); c.rotate(T * (i % 2 ? 0.15 : -0.12) * spin + i); c.drawImage(coveGearSpr(i % 3), -r * 1.35, -r * 1.35, r * 2.7, r * 2.7); c.restore(); }
  c.fillStyle = 'rgba(255,220,150,.07)'; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(200 + i * 300, 0); c.lineTo(320 + i * 300, 0); c.lineTo(160 + i * 300, H); c.lineTo(40 + i * 300, H); c.fill(); }
  coveMotes(c, 0, 0, W, H, 18, '255,230,190', 9);
}
function coveTowerArt(c) {
  // side walls of dressed stone
  for (const [x, w] of [[0, 56], [1044, 56]]) { coveStones(c, x, 0, w, 2200, '#7a7698', { bw: 28, bh: 30, seed: x, r: 3 }); c.fillStyle = x ? 'rgba(20,10,40,.3)' : 'rgba(255,240,220,.08)'; c.fillRect(x, 0, w, 2200); c.lineWidth = 3; c.strokeStyle = '#1e1830'; c.strokeRect(x, -4, w, 2208); }
  // tall arched windows with deep stone reveals
  for (const [x, y] of [[860, 1700], [200, 1100], [880, 520], [420, 120]]) {
    c.beginPath(); c.moveTo(x - 14, y + 124); c.lineTo(x - 14, y + 25); c.arc(x + 25, y + 25, 39, Math.PI, 0); c.lineTo(x + 64, y + 124); c.closePath(); fs(c, '#8a84a6', 2.5);
    for (let i = 0; i < 9; i++) { const a = Math.PI + i * Math.PI / 8; c.save(); c.translate(x + 25 + Math.cos(a) * 34, y + 25 + Math.sin(a) * 34); c.rotate(a + Math.PI / 2); rr(c, -6, -7, 12, 14, 2); fs(c, i % 2 ? '#9a94b6' : '#7a7498', 1.2); c.restore(); }
    rr(c, x, y, 50, 110, 25); c.save(); c.clip(); c.fillStyle = vgrad(c, y, y + 110, ['#bfe6f8', '#ffe6b0', '#ffd890']); c.fillRect(x, y, 50, 110); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.moveTo(x + 6, y + 110); c.lineTo(x + 26, y); c.lineTo(x + 34, y); c.lineTo(x + 14, y + 110); c.fill(); c.restore();
    rr(c, x, y, 50, 110, 25); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    c.strokeStyle = '#3a3350'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x + 25, y); c.lineTo(x + 25, y + 110); c.moveTo(x, y + 60); c.lineTo(x + 50, y + 60); c.moveTo(x, y + 30); c.lineTo(x + 50, y + 30); c.stroke();
    rr(c, x - 18, y + 112, 86, 10, 2); fs(c, '#a49ec0', 2);
  }
  // chains hanging from the clockworks
  for (const [cx, cb] of [[1010, 1300], [330, 820]]) { c.strokeStyle = '#4a4458'; c.lineWidth = 3; for (let y = 236; y < cb; y += 12) { ell(c, cx + ((y / 12) % 2 ? 0 : 0), y, (y / 12) % 2 ? 2 : 4, 5); c.stroke(); } }
  // the great pendulum housing and the central drive shaft
  rr(c, 726, 646, 68, 78, 10); fs(c, '#8a6a3a'); covePlanks(c, 730, 650, 60, 70, '#8a6a3a', { pw: 10, vert: true, seed: 4, joint: 999 }); rr(c, 726, 646, 68, 78, 10); c.lineWidth = 2.5; c.strokeStyle = '#3a2418'; c.stroke();
  rr(c, 750, 230, 20, 420, 4); fs(c, '#5a4a3a', 2); c.fillStyle = 'rgba(255,230,200,.2)'; c.fillRect(753, 232, 4, 416);
  for (let y = 270; y < 650; y += 60) { rr(c, 746, y, 28, 6, 2); fs(c, '#8a6a3a', 1.2); }
  // keeper's corner: door, blueprint, workbench, armchair, stove, rug
  rr(c, 60, 1990, 110, 130, 4); fs(c, '#3a2a3a'); coveStones(c, 52, 1982, 126, 12, '#8a84a6', { bw: 24, bh: 12, r: 2 }); coveDoor(c, 80, 2120, 64, 110, '#7a3a2a', { trim: '#8a84a6' });
  rr(c, 190, 1880, 110, 78, 3); fs(c, '#2f5f9a', 2.5); c.strokeStyle = 'rgba(220,240,255,.75)'; c.lineWidth = 1.2; circ(c, 230, 1918, 22); c.stroke(); circ(c, 268, 1910, 14); c.stroke(); circ(c, 270, 1938, 9); c.stroke(); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; c.beginPath(); c.moveTo(230 + Math.cos(a) * 22, 1918 + Math.sin(a) * 22); c.lineTo(230 + Math.cos(a) * 27, 1918 + Math.sin(a) * 27); c.stroke(); } c.fillStyle = 'rgba(220,240,255,.75)'; c.font = '700 7px Nunito, sans-serif'; c.textAlign = 'left'; c.fillText('GEAR TRAIN No.3', 196, 1952);
  rr(c, 400, 2050, 180, 70, 4); fs(c, '#7a4a35'); covePlanks(c, 404, 2054, 172, 62, '#7a4a35', { pw: 15, seed: 8, joint: 999 }); rr(c, 394, 2042, 192, 12, 3); fs(c, '#a0623d');
  for (let i = 0; i < 4; i++) gearShape(c, 420 + i * 40, 2032, 8 + i * 2, 8, i, '#e0b04e');
  c.beginPath(); c.moveTo(540, 2042); c.lineTo(548, 2018); c.lineTo(556, 2018); c.lineTo(564, 2042); c.closePath(); fs(c, '#9aa3b8', 1.8); c.lineWidth = 2; c.strokeStyle = '#3a3350'; c.beginPath(); c.moveTo(552, 2018); c.lineTo(552, 2004); c.lineTo(566, 2000); c.stroke();
  c.beginPath(); c.moveTo(200, 2120); c.lineTo(196, 2060); c.quadraticCurveTo(200, 2030, 236, 2034); c.quadraticCurveTo(272, 2030, 276, 2060); c.lineTo(272, 2120); c.closePath(); fs(c, '#7a5ac8', 2.5); rr(c, 192, 2070, 92, 30, 10); fs(c, '#8a6ad8', 2); for (const lx of [198, 268]) { rr(c, lx, 2100, 8, 20, 2); fs(c, '#4a3226', 1.5); }
  c.fillStyle = 'rgba(255,255,255,.4)'; for (let i = 0; i < 5; i++) { circ(c, 214 + i * 12, 2050, 2); c.fill(); }
  rr(c, 960, 2050, 60, 70, 6); fs(c, '#3a3350', 2.5); rr(c, 952, 2042, 76, 10, 3); fs(c, '#4a4458', 2); rr(c, 976, 1720, 14, 324, 2); fs(c, '#4a4458', 2); rr(c, 972, 2076, 36, 22, 8); fs(c, '#2a1a1a', 2);
  c.beginPath(); c.arc(990, 2034, 12, Math.PI, 0); c.lineTo(1004, 2042); c.lineTo(976, 2042); c.closePath(); fs(c, '#62c6c9', 2); rr(c, 984, 2016, 12, 6, 2); fs(c, '#62c6c9', 1.5);
  // banners and cobwebs
  for (const [bx, by, col] of [[620, 1500, '#c0504a'], [460, 860, '#2f5f9a']]) { rr(c, bx - 4, by - 6, 68, 8, 3); fs(c, '#8a6a3a', 1.8); c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + 60, by); c.lineTo(bx + 60, by + 110); c.lineTo(bx + 30, by + 92); c.lineTo(bx, by + 110); c.closePath(); fs(c, col, 2); c.save(); c.translate(bx + 30, by + 44); gearShape(c, 0, 0, 14, 9, 0.2, '#e0b04e'); c.restore(); }
  for (const [wx, wy, d] of [[56, 0, 1], [1044, 0, -1], [56, 1500, 1], [1044, 1100, -1]]) { c.strokeStyle = 'rgba(240,240,255,.35)'; c.lineWidth = 1; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(wx, wy + i * 12); c.quadraticCurveTo(wx + d * (20 - i * 3), wy + 20 + i * 6, wx + d * (40 - i * 8), wy); c.stroke(); } for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + d * 46, wy + 46 - i * 15); c.stroke(); } }
  // wall lantern brackets
  for (const [lx, ly] of [[620, 1980], [120, 1300], [990, 940], [500, 420]]) { rr(c, lx - 3, ly - 40, 6, 22, 2); fs(c, '#3a3350', 1.5); }
}
SCENES.cove_tower = {
  id: 'cove_tower', island: 'cove', name: 'Inside the Clocktower', w: 1100, h: 2200, ground: 'stone',
  grounds: [[0, 1100, 2120]],
  ladders: [{ x: 150, top: 1380, bot: 1620 }, { x: 150, top: 230, bot: 470 }],
  plats: [
    { x: 760, y: 1990, w: 200, s: 'wood' }, { x: 560, y: 1860, w: 140, s: 'wood' },
    { x: 330, y: 1740, w: 120, s: 'brass', move: { ax: 110, spd: 0.9 } },
    { x: 80, y: 1620, w: 180, s: 'stone' }, { x: 80, y: 1380, w: 340, s: 'wood' },
    { x: 500, y: 1270, w: 140, s: 'wood' }, { x: 720, y: 1150, w: 160, s: 'wood' },
    { x: 940, y: 1000, w: 120, s: 'brass', move: { ay: 120, spd: 0.8 } },
    { x: 760, y: 800, w: 140, s: 'wood' }, { x: 970, y: 700, w: 100, s: 'shelf' },
    { x: 520, y: 690, w: 160, s: 'wood' }, { x: 300, y: 580, w: 140, s: 'crumble', crumble: 0.6 },
    { x: 80, y: 470, w: 160, s: 'stone' }, { x: 60, y: 230, w: 1000, s: 'wood' },
  ],
  bg: coveTowerBg,
  back(c) {
    coveTiles(c, 'tower', 0, 0, 1100, 2200, coveTowerArt, 1100, 1100);
    for (const [x, y, d] of [[860, 1700, -1], [200, 1100, 1], [880, 520, -1], [420, 120, 1]]) { if (!coveVisY(y - 50, y + 450)) continue; coveShaft(c, x + 4, y + 30, 42, x + d * 170 - (d < 0 ? 60 : 0), y + 420, 170, 0.14, '255,232,180'); coveMotes(c, x + (d < 0 ? -150 : 20), y + 60, 200, 340, 9, '255,240,210', x); }
    for (let y = 300; y < 650; y += 120) gearShape(c, 760, y, 30, 10, (F('cove_gears_set') ? T * 1.2 : 0) * (y % 240 ? 1 : -1), '#b9893a');
    circ(c, 760, 700, 18); fs(c, '#e0b04e'); circ(c, 760, 700, 6); fs(c, '#8a6a2a', 1.5);
    coveClock(c, 560, 1960, 28, ...coveClockAngles(T));
    for (const [lx, ly] of [[620, 1980], [120, 1300], [990, 940], [500, 420]]) if (coveVisY(ly - 80, ly + 80)) coveLantern(c, lx, ly, true);
    if (coveVisY(1900, 2120)) for (let i = 0; i < 3; i++) { const k = (T * 0.4 + i / 3) % 1; c.fillStyle = `rgba(255,255,255,${0.4 * (1 - k)})`; circ(c, 1000 + k * 20 + Math.sin(k * 6) * 5, 2014 - k * 60, 4 + k * 10); c.fill(); }
  },
  mid(c) {
    // the muddy boot prints: across the floor and up onto the first ledges
    const print = (x, y, k) => { c.save(); c.translate(x, y); c.fillStyle = 'rgba(110,86,52,.9)'; ell(c, 0, 0, 15, 4.5); c.fill(); ell(c, 19, 0, 7, 3.5); c.fill(); c.fillStyle = 'rgba(233,214,168,.8)'; c.font = '800 7px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('M', 0, 0); c.restore(); };
    for (let i = 0; i < 6; i++) print(560 + i * 36, 2126 + (i % 2) * 3, i);
    print(800, 1994, 0); print(850, 1996, 1); print(600, 1864, 0); print(650, 1866, 1);
    c.fillStyle = 'rgba(110,86,52,.6)'; for (let i = 0; i < 8; i++) { circ(c, 540 + hash(i) * 260, 2124 + hash(i + 2) * 6, 2 + hash(i + 5) * 2); c.fill(); }
  },
  front(c) {
    // a big foreground gear hides the secret ledge
    gearShape(c, 1050, 690, 66, 12, F('cove_gears_set') ? T * 0.6 : 0.2, '#9a6a3a');
    { const r0 = F('cove_gears_set') ? T * 0.6 : 0.2; c.save(); c.translate(1050, 690); c.rotate(r0); for (let i = 0; i < 6; i++) { c.rotate(TAU / 6); rr(c, -5, 26, 10, 34, 3); fs(c, '#7a4a2a', 1.5); } circ(c, 0, 0, 52); c.lineWidth = 3; c.strokeStyle = 'rgba(60,30,10,.5)'; c.stroke(); for (let i = 0; i < 6; i++) { const a = i * TAU / 6; c.fillStyle = '#c9a24a'; circ(c, Math.cos(a) * 18, Math.sin(a) * 18, 3); c.fill(); } c.restore(); }
    if (!S.collected.secret_cove_cogcharm && Math.sin(T * 3) > 0.7) sparkleDraw(c, 1000, 640);
  },
  hazards: () => [pendulum(760, 700, 560, 0.5, 1.3), dropper(470, 1480, 1690, 1.1, (c) => { rr(c, -16, -30, 32, 44, 6); fs(c, '#c9a24a', 2.5); c.fillStyle = INK; c.fillRect(-10, -20, 20, 3); }), dropper(660, 20, 200, 1.3, (c) => { rr(c, -18, -34, 36, 48, 6); fs(c, '#c9a24a', 2.5); c.fillStyle = INK; c.fillRect(-12, -22, 24, 3); }, 1.5)],
  actors: [
    { name: 'Exit', door: 'cove_square', spawn: { x: 1400, y: 460 }, x: 112, y: 2120, w: 80, h: 120 },
    { name: 'Keeper Winifred', x: 330, y: 2120, look: COVE_LOOK.ottoline, voice: 0.95, talk() { coveOttolineTalk(); } },
    { name: 'Muddy Boot Prints', x: 650, y: 2124, w: 220, h: 50, hint: 'Look at: Muddy Boot Prints', talk() { say([[null, has('cove_sketch') ? 'The muddy prints you sketched. Size 13, with a curly M on the sole.' : 'Big muddy boot prints, going up the stairs and back down again. They’re smudged. You’d need to look REALLY closely.'], ...(has('cove_sketch') ? [] : has('cove_magnifier') ? [['me', 'A job for Nell’s magnifying glass! (Open your Backpack, pick it, then press Use.)']] : [['me', 'If only I had a magnifying glass…']])]); }, use(id) {
      if (id !== 'cove_magnifier') return false;
      if (has('cove_sketch')) { say([['me', 'I already sketched these.']]); return true; }
      say([[null, 'You crouch down with the magnifying glass. Wavy lines… a big curly M in the middle of the sole… and they’re HUGE. Size 13!'], ['me', 'I’d better draw this.'], () => give('cove_sketch'), ['Keeper Winifred', 'Size thirteen! My feet are a five and a half. Whoever made those has feet like rowboats.']]);
      return true;
    } },
    { name: 'Up to the Clockworks', door: 'cove_works', spawn: { x: 160, y: 460 }, x: 990, y: 230, w: 80, h: 120, hint: 'Go up to the Clockworks' },
  ],
  pickups: [
    { key: 'secret_cove_cogcharm', item: 'cove_cogcharm', secret: true, x: 1020, y: 668 },
    { key: 'cove_tw0', coin: 2, x: 860, y: 1958 }, { key: 'cove_tw1', coin: 2, x: 630, y: 1828 }, { key: 'cove_tw2', coin: 2, x: 170, y: 1588 },
    { key: 'cove_tw3', coin: 2, x: 300, y: 1348 }, { key: 'cove_tw4', coin: 2, x: 800, y: 1118 }, { key: 'cove_tw5', coin: 2, x: 830, y: 768 },
    { key: 'cove_tw6', coin: 2, x: 600, y: 658 }, { key: 'cove_tw7', coin: 2, x: 160, y: 438 }, { key: 'cove_tw8', coin: 2, x: 820, y: 198 },
  ],
};
function coveOttolineTalk() {
  const O = 'Keeper Winifred';
  if (coveOttolineV3()) return;
  if (!F('cove_met_ottoline')) {
    say([
      [O, 'Oh! A visitor! Mind the boot prints, dear, they’re evidence.'],
      [O, 'Winifred Pendle, Keeper of the Tidewhistle. Fifty years I’ve wound this clock and it has never, ever stopped. Until now.', { mood: 'sad' }],
      [O, 'Three days ago I came in at noon and found three gears GONE. The Great Tide Gear, the Middle Gear, and the little Minnow Gear.'],
      [O, 'Without them the bells can’t ring, and without the bells, the tide won’t come home.'],
      { choices: [
        ['Who has a key to the tower?', [[O, 'Only me! I keep it on my belt and I always lock up. Always. Mostly. Definitely always.']]],
        ['How does a clock call the sea?', [[O, 'The bells ring the Tide-Ringing Tune and the sea comes running, like a dog with very wet ears. Nobody knows how. It’s just Tidewhistle.']]],
      ] },
      [O, 'Somebody took those gears on purpose, and they left big muddy boot prints doing it. Have a look, dear. Closely.'],
      [O, 'My knees won’t carry me up to the Clockworks anymore. If you find the gears, the gear train is at the very top. Mind the pendulum. It doesn’t stop for anybody.'],
      () => setF('cove_met_ottoline'),
    ]);
    return;
  }
  if (coveTide()) { say([[O, 'Listen to her tick! Fifty years and I’ve never heard a sweeter sound.', { mood: 'happy' }]]); return; }
  if (F('cove_gears_set')) { say([[O, 'She’s ticking! Now ring the Tide-Ringing Tune on the bells, dear. Up top!', { mood: 'happy' }]]); return; }
  const n = coveGearsHeld();
  if (n === 3) { say([[O, 'All three gears! Up you go, up, up! The gear train is right at the top.', { mood: 'happy' }]]); return; }
  say([[O, n ? `You’ve found ${n} of the gears! ${3 - n} to go, dear.` : rnd(['The prints go up the stairs and back down again. Someone with ENORMOUS feet.', 'If anyone needed a key to get in here, they didn’t get it from me. I’ve had mine on my belt all week.', 'The pendulum swings every second and a bit. Count it out before you cross!'])]]);
}

// ============================================================
// THE CLOCKWORKS — top of the tower
// ============================================================
function coveWorksArt(c, set) {
  coveStones(c, 0, 0, 1400, 460, '#6a5058', { bw: 54, bh: 26, seed: 41, mortar: '#3a2a32' });
  c.fillStyle = vgrad(c, 0, 460, ['rgba(20,10,20,.45)', 'rgba(20,10,20,.1)', 'rgba(20,10,20,.35)']); c.fillRect(0, 0, 1400, 460);
  // roof rafters
  for (let x = -100; x < 1500; x += 260) { for (const d of [1, -1]) { c.save(); c.translate(x, 0); c.rotate(d * 0.5); rr(c, -9, -40, 18, 130, 2); fs(c, '#5a3a2a', 2); c.restore(); } }
  covePlanks(c, 0, 0, 1400, 16, '#4a3226', { pw: 16, seed: 2 });
  // clock face from behind: glowing stained glass, reversed numerals
  c.save(); circ(c, 720, 230, 190); c.clip();
  c.fillStyle = vgrad(c, 40, 420, ['#fff4d0', '#ffd890']); c.fillRect(520, 30, 400, 400);
  for (let i = 0; i < 12; i++) { const a0 = i * TAU / 12 - Math.PI / 2, a1 = a0 + TAU / 12; c.beginPath(); c.moveTo(720, 230); c.arc(720, 230, 190, a0, a1); c.closePath(); c.fillStyle = ['rgba(255,190,120,.25)', 'rgba(255,240,170,.18)', 'rgba(150,210,255,.15)'][i % 3]; c.fill(); }
  c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(600, 30, 30, 400); c.fillRect(640, 30, 10, 400);
  c.restore();
  c.strokeStyle = 'rgba(90,60,30,.7)'; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const a = i * TAU / 12; c.beginPath(); c.moveTo(720 + Math.cos(a) * 40, 230 + Math.sin(a) * 40); c.lineTo(720 + Math.cos(a) * 190, 230 + Math.sin(a) * 190); c.stroke(); }
  for (const r of [40, 110, 160]) { circ(c, 720, 230, r); c.stroke(); }
  circ(c, 720, 230, 190); fs(c, null, 6); circ(c, 720, 230, 204); c.lineWidth = 16; c.strokeStyle = '#8a6a3a'; c.stroke(); c.lineWidth = 3; c.strokeStyle = 'rgba(255,230,170,.4)'; c.beginPath(); c.arc(720, 230, 206, Math.PI * 1.05, Math.PI * 1.5); c.stroke();
  for (let i = 0; i < 24; i++) { const a = i * TAU / 24; c.fillStyle = '#c9a24a'; circ(c, 720 + Math.cos(a) * 204, 230 + Math.sin(a) * 204, 2.6); c.fill(); }
  c.fillStyle = 'rgba(34,28,53,.55)'; c.font = '800 34px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  ['XII', 'III', 'VI', 'IX'].forEach((n, i) => { const a = i * TAU / 4; c.save(); c.translate(720 - Math.sin(a) * 150, 230 - Math.cos(a) * 150); c.scale(-1, 1); c.fillText(n, 0, 0); c.restore(); });
  // bell beam
  covePlanks(c, 220, 50, 420, 22, '#7a4a35', { pw: 11, seed: 6 }); rr(c, 220, 50, 420, 22, 4); c.lineWidth = 2.5; c.strokeStyle = '#2a1810'; c.stroke();
  for (const bx of [230, 630]) { rr(c, bx - 6, 0, 12, 52, 2); fs(c, '#5a3a2a', 2); }
  // brass pipes with valves and gauges along the walls
  for (const [y, x1, x2] of [[420, 180, 560], [120, 940, 1290]]) { rr(c, x1, y - 6, x2 - x1, 12, 6); fs(c, '#c9a24a', 2); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x1 + 4, y - 4, x2 - x1 - 8, 2); for (let x = x1 + 40; x < x2; x += 90) { rr(c, x - 4, y - 9, 8, 18, 2); fs(c, '#a07a2a', 1.5); } }
  rr(c, 554, 300, 12, 126, 6); fs(c, '#c9a24a', 2);
  circ(c, 560, 290, 16); fs(c, '#e0b04e', 2); circ(c, 560, 290, 11); fs(c, '#fff8ea', 1.5);
  // the gear train machine
  rr(c, 900, 96, 380, 236, 10); fs(c, '#6a4a3a'); covePlanks(c, 904, 100, 372, 228, '#6a4a3a', { pw: 20, seed: 13, joint: 999 });
  rr(c, 900, 96, 380, 236, 10); c.lineWidth = 3; c.strokeStyle = '#2a1810'; c.stroke();
  rr(c, 912, 108, 356, 212, 6); fs(c, '#8a6a4a', 2);
  c.fillStyle = vgrad(c, 108, 320, ['rgba(255,230,180,.12)', 'rgba(30,15,10,.25)']); c.fillRect(912, 108, 356, 212);
  for (const [x, y] of [[920, 116], [1260, 116], [920, 312], [1260, 312]]) { circ(c, x, y, 5); fs(c, '#e0b04e', 1.5); }
  for (let x = 930; x < 1260; x += 30) { c.fillStyle = '#5a4030'; circ(c, x, 324, 1.8); c.fill(); }
  if (!set) for (const [x, y, r] of [[1050, 262, 46], [1100, 204, 20], [1155, 204, 32]]) { circ(c, x, y, r * 1.15); c.setLineDash([6, 6]); c.lineWidth = 2.5; c.strokeStyle = 'rgba(30,20,10,.6)'; c.stroke(); c.setLineDash([]); circ(c, x, y, 6); fs(c, '#e0b04e', 2); }
  rr(c, 1000, 124, 180, 30, 6); fs(c, '#fff3d6'); c.fillStyle = INK; c.font = '800 14px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(set ? 'GEAR TRAIN: RUNNING' : 'GEAR TRAIN: 3 MISSING', 1090, 139);
  rr(c, 1335, 262, 10, 198, 3); fs(c, '#7a4a35');
  // toolbox, oil cans and a rag
  rr(c, 780, 430, 60, 30, 4); fs(c, '#c0504a', 2); rr(c, 796, 420, 28, 12, 4); c.lineWidth = 3; c.strokeStyle = '#3a3350'; c.stroke();
  for (const [ox, col] of [[860, '#4fb06a'], [884, '#2f5f9a']]) { c.beginPath(); c.moveTo(ox - 9, 460); c.lineTo(ox - 9, 440); c.lineTo(ox, 432); c.lineTo(ox + 9, 440); c.lineTo(ox + 9, 460); c.closePath(); fs(c, col, 1.8); c.lineWidth = 2; c.strokeStyle = '#3a3350'; c.beginPath(); c.moveTo(ox, 432); c.lineTo(ox + 6, 420); c.stroke(); }
  coveDoor(c, 62, 460, 60, 100, '#7a3a2a', { trim: '#8a7078' });
}
SCENES.cove_works = {
  id: 'cove_works', island: 'cove', name: 'The Clockworks', w: 1400, h: 540, ground: 'brass',
  grounds: [[0, 1400, 460]],
  plats: [{ x: 1180, y: 370, w: 100, s: 'brass' }, { x: 1300, y: 262, w: 100, s: 'brass' }],
  bg: coveTowerBg,
  back(c) {
    const set = F('cove_gears_set');
    cachedArt(c, 'works' + (set ? 1 : 0), 0, 0, 1400, 470, (cc) => coveWorksArt(cc, set));
    // light pouring through the clock face, with dust
    c.save(); c.globalCompositeOperation = 'screen'; coveShaft(c, 560, 260, 320, 300, 460, 560, 0.16, '255,226,160'); c.restore();
    coveMotes(c, 380, 120, 640, 330, 22, '255,240,200', 4);
    const [ha, ma] = coveClockAngles(T); c.lineWidth = 12; c.strokeStyle = INK; c.beginPath(); c.moveTo(720, 230); c.lineTo(720 - Math.sin(ha) * 90, 230 - Math.cos(ha) * 90); c.stroke(); c.lineWidth = 8; c.beginPath(); c.moveTo(720, 230); c.lineTo(720 - Math.sin(ma) * 140, 230 - Math.cos(ma) * 140); c.stroke(); circ(c, 720, 230, 16); fs(c, '#e0b04e');
    // the five Tide Bells
    const cols = ['#4a7bd8', '#9b7bff', '#4fb06a', '#ffd25a', '#e8524a'], sz = [36, 31, 27, 23, 18];
    for (let i = 0; i < 5; i++) { const x = 270 + i * 82, sw = coveTide() ? Math.sin(T * 3 + i) * 0.2 : 0; c.save(); c.translate(x, 72); c.rotate(sw); c.lineWidth = 3; c.strokeStyle = INK; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 60); c.stroke(); rr(c, -6, 0, 12, 8, 2); fs(c, '#4a4458', 1.5); coveBellShape(c, 0, 60 + sz[i] * 1.6, sz[i], cols[i]); c.restore();
      const ly = 72 + 60 + sz[i] * 1.75, rx = x + Math.sin(sw) * -(60 + sz[i] * 1.75) + Math.sin(T * 0.8 + i) * 2; c.strokeStyle = '#3a2418'; c.lineWidth = 4; c.beginPath(); c.moveTo(x - Math.sin(sw) * (60 + sz[i] * 1.75), ly); c.lineTo(rx, 330); c.stroke(); c.strokeStyle = '#d9b27a'; c.lineWidth = 2; c.stroke(); rr(c, rx - 5, 330, 10, 18, 4); fs(c, cols[i], 1.5); }
    // the gear train
    const sp = set ? T * 1.2 : 0;
    gearShape(c, 970, 262, 34, 10, sp, '#c9a24a'); gearShape(c, 1210, 244, 28, 9, -sp * 1.2, '#c9a24a');
    if (set) { gearShape(c, 1050, 262, 46, 14, -sp * 0.74, '#c98a2a'); gearShape(c, 1100, 204, 20, 7, sp * 1.7, '#e0b04e'); gearShape(c, 1155, 204, 32, 11, -sp * 1.06, '#d9a23a'); }
    { const a = set ? Math.sin(T * 2) * 0.6 + 0.4 : -1.1; c.save(); c.translate(560, 290); c.rotate(a); c.lineWidth = 2; c.strokeStyle = '#c0504a'; c.beginPath(); c.moveTo(0, 2); c.lineTo(0, -9); c.stroke(); c.restore(); }
    if (set) for (let i = 0; i < 3; i++) { const k = (T * 0.6 + i / 3) % 1; c.fillStyle = `rgba(255,255,255,${0.45 * (1 - k)})`; circ(c, 1030 + k * 30, 114 - k * 50, 4 + k * 12); c.fill(); }
    coveWindowView(c, 60, 140, 110, 150);
  },
  mid(c) { cachedArt(c, 'worksfloor', 0, 456, 1400, 84, (cc) => { cc.fillStyle = '#6a4a3a'; cc.fillRect(0, 470, 1400, 70); for (let x = 0; x < 1400; x += 70) { rr(cc, x + 2, 460, 66, 14, 3); cc.fillStyle = shade('#e0b04e', (hash(x) - 0.5) * 0.2); cc.fill(); cc.lineWidth = 1.5; cc.strokeStyle = '#7a5a2a'; cc.stroke(); cc.fillStyle = '#8a6a3a'; circ(cc, x + 8, 467, 1.8); cc.fill(); circ(cc, x + 62, 467, 1.8); cc.fill(); } cc.fillStyle = 'rgba(255,255,255,.25)'; cc.fillRect(0, 461, 1400, 2); cc.fillStyle = vgrad(cc, 474, 540, ['rgba(20,10,10,.2)', 'rgba(20,10,10,.5)']); cc.fillRect(0, 474, 1400, 66); cc.strokeStyle = INK; cc.lineWidth = 2.5; cc.beginPath(); cc.moveTo(0, 460); cc.lineTo(1400, 460); cc.stroke(); }); },
  fore(c) {
    // big dark gears turning slowly in the near foreground corners
    const spin = F('cove_gears_set') ? T * 0.3 : 0.1;
    for (const [wx, wy, r, d] of [[-60, 640, 120, 1], [1460, 670, 150, -1]]) { const sx = wx - cam.x * 1.25, sy = wy - cam.y; if (sx < -r * 1.5 || sx > W + r * 1.5) continue; c.save(); c.globalAlpha = 0.92; c.translate(sx, sy); c.rotate(spin * d); c.drawImage(coveGearSpr(2), -r * 1.35, -r * 1.35, r * 2.7, r * 2.7); c.restore(); c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = 0.6; c.fillStyle = '#3a2a30'; circ(c, sx, sy, r * 1.2); c.fill(); c.restore(); }
  },
  actors: [
    { name: 'Down the tower', door: 'cove_tower', spawn: { x: 990, y: 230 }, x: 92, y: 460, w: 80, h: 110 },
    { name: 'The Gear Train', x: 1090, y: 460, w: 300, h: 360, hint: 'Look at: The Gear Train', talk() { if (coveGearTrainV3()) return; if (F('cove_gears_set')) { say([[null, 'The gear train is ticking along nicely. Tick, tock, tide.']]); return; } if (!coveGearsHeld()) { say([[null, 'Three empty pegs, each with an old grease ring where a gear used to sit.'], ['me', 'I need to find the missing gears first.']]); return; } openPuzzle(coveGearPuzzle()); }, use(id) { if (!COVE_GEARS.includes(id)) return false; if (coveGearTrainV3(id)) return true; if (F('cove_gears_set')) { say([['me', 'It’s already running.']]); return true; } openPuzzle(coveGearPuzzle()); return true; } },
    { name: 'The Tide Bells', x: 430, y: 460, w: 420, h: 400, hint: 'Look at: The Tide Bells', talk() { coveBellsTalk(); }, use(id) { if (id === 'cove_flyer') { openNote(coveTuneNote()); return true; } return false; } },
  ],
  pickups: [{ key: 'cove_scrap_p', item: 'cove_scrap', x: 1355, y: 228, onGet() { say([['me', 'A scrap of red plaid, snagged on a gear tooth. Somebody tore their shirt up here…'], ['me', 'I know someone who wears red plaid.']]); } }, { key: 'cove_wo0', coin: 2, x: 1230, y: 338 }],
};
function coveBellsTalk() {
  if (coveTide()) { say([[null, 'The Tide Bells sway gently. Somewhere below, the sea is right where it belongs.']]); return; }
  if (!coveClockRunning()) { say([[null, 'Five bells: big blue, purple, green, yellow, and little red. Their hammers are frozen. The clock has to be running first.' + (F('cove_minnow_stolen') ? ' (The Minnow Gear is missing from the train!)' : '')]]); return; }
  if (coveV3() && F('cove_chimed')) return coveRescueChoice();
  if (coveV3() && typeof atlasGate === 'function' && atlasGate('cove')) return;
  openPuzzle(coveBellPuzzle());
}

// ============================================================
// GULL CLIFFS — the path to the lighthouse
// ============================================================
function coveCliffEdge(c) { c.beginPath(); c.moveTo(-10, 830); c.lineTo(-10, 250); c.lineTo(250, 262); c.quadraticCurveTo(470, 270, 560, 400); c.quadraticCurveTo(700, 560, 900, 520); c.quadraticCurveTo(1300, 440, 1650, 330); c.quadraticCurveTo(1900, 250, 2130, 240); c.lineTo(2130, 830); c.closePath(); }
function coveCliffY(x) { const pts = [[-10, 250], [250, 262], [560, 400], [900, 520], [1650, 330], [2130, 240]]; for (let i = 0; i < pts.length - 1; i++) if (x <= pts[i + 1][0]) { const u = (x - pts[i][0]) / (pts[i + 1][0] - pts[i][0]); return lerp(pts[i][1], pts[i + 1][1], u); } return 240; }
function coveStrata(c, x0, x1, y0, y1, seed) {
  const bands = ['#d2bf98', '#c4ad84', '#b89c74', '#c9b48c', '#ad9068', '#bfa67e'];
  for (let k = 0, y = y0; y < y1 + 60; k++) { const h = 26 + hash(k * 3.1 + seed) * 30; c.fillStyle = bands[k % 6]; c.beginPath(); c.moveTo(x0, y + 10); for (let x = x0; x <= x1 + 40; x += 40) c.lineTo(x, y + Math.sin(x * 0.006 + k) * 14 - (x - x0) * 0.04); for (let x = x1 + 40; x >= x0; x -= 40) c.lineTo(x, y + h + Math.sin(x * 0.006 + k + 1) * 14 - (x - x0) * 0.04); c.closePath(); c.fill(); y += h; }
  // facets, cracks and pebbles
  for (let i = 0; i < (x1 - x0) * (y1 - y0) / 9000; i++) { const x = x0 + hash(i * 1.37 + seed) * (x1 - x0), y = y0 + hash(i * 2.11 + seed) * (y1 - y0), s = 14 + hash(i * 3.3) * 40; c.fillStyle = hash(i * 7.1) > 0.5 ? 'rgba(255,245,225,.1)' : 'rgba(80,55,40,.1)'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + s, y + s * 0.2); c.lineTo(x + s * 0.7, y + s * 0.8); c.lineTo(x - s * 0.2, y + s * 0.6); c.closePath(); c.fill(); }
  c.strokeStyle = 'rgba(70,45,30,.38)'; c.lineWidth = 1.6; for (let i = 0; i < (x1 - x0) / 60; i++) { let x = x0 + hash(i * 5.7 + seed) * (x1 - x0), y = y0 + hash(i * 8.9 + seed) * (y1 - y0); c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (hash(i + k) - 0.5) * 16; y += 10 + hash(i * k + 2) * 12; c.lineTo(x, y); } c.stroke(); }
}
function coveCliffArt(c) {
  coveCliffEdge(c); c.fillStyle = '#c4ad84'; c.fill();
  c.save(); coveCliffEdge(c); c.clip(); coveStrata(c, -10, 2140, 230, 830, 5);
  c.fillStyle = vgrad(c, 240, 830, ['rgba(255,240,210,.18)', 'rgba(60,40,30,0)', 'rgba(60,40,30,.25)']); c.fillRect(-10, 230, 2150, 600);
  // little caves and holes in the rock
  for (const [x, y, r] of [[780, 660, 22], [1180, 560, 16], [1500, 470, 20], [1950, 520, 26], [140, 520, 18]]) { c.fillStyle = 'rgba(40,25,30,.75)'; c.beginPath(); c.ellipse(x, y, r, r * 0.7, 0, Math.PI, 0); c.lineTo(x + r, y + 4); c.lineTo(x - r, y + 4); c.fill(); }
  // ivy and roots trailing down
  for (let i = 0; i < 14; i++) { const x = 60 + i * 150 + hash(i) * 60, y = coveCliffY(x) + 4; c.strokeStyle = '#4f7f44'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 8, y + 30, x - 8, y + 60, x + 3, y + 80 + hash(i * 3) * 60); c.stroke(); for (let k = 0; k < 7; k++) { c.fillStyle = k % 2 ? '#5aa357' : '#7cbf62'; ell(c, x + Math.sin(k * 1.4) * 6, y + 8 + k * 12, 4.5, 3, k); c.fill(); } }
  c.restore();
  coveCliffEdge(c); c.lineWidth = 3; c.strokeStyle = '#4a3428'; c.stroke();
  // grassy lip with flowers
  for (let x = 0; x < 2130; x += 16) { const y = coveCliffY(x); coveTuft(c, x + hash(x) * 10, y + 4, 10 + hash(x * 3) * 12, ['#5f9a4c', '#6faa58', '#88c066'][Math.floor(hash(x * 7) * 3)]); if (hash(x * 1.7) > 0.72) { c.fillStyle = ['#ff8fb8', '#fff8ea', '#ffd25a'][Math.floor(hash(x * 9) * 3)]; circ(c, x + 4, y - 6 - hash(x) * 6, 2.6); c.fill(); } }
  // sea-pinks tucked into ledges
  for (let i = 0; i < 26; i++) { const x = hash(i * 4.4) * 2100, y = coveCliffY(x) + 40 + hash(i * 2.2) * 300; if (y > 800) continue; for (let k = 0; k < 5; k++) { c.fillStyle = k % 2 ? '#ff8fb8' : '#ffb0cc'; circ(c, x + (k - 2) * 4, y - Math.abs(k - 2) * 2, 2.4); c.fill(); } c.fillStyle = '#5a8a4a'; ell(c, x, y + 4, 12, 3); c.fill(); }
  // nests in the rock
  for (const [x, y] of [[700, 430], [1300, 470], [1800, 300]]) { ell(c, x, y, 28, 11); fs(c, '#8a6a3a', 2); c.strokeStyle = '#6a4a2a'; c.lineWidth = 1.5; for (let k = 0; k < 8; k++) { c.beginPath(); c.moveTo(x - 26 + k * 7, y - 4); c.lineTo(x - 22 + k * 7, y + 6); c.stroke(); } circ(c, x - 10, y - 8, 6); fs(c, '#fff8ea', 1.5); circ(c, x + 2, y - 9, 6); fs(c, '#e8f0ff', 1.5); circ(c, x + 13, y - 7, 5); fs(c, '#f0e8d8', 1.5); }
  // the secret cave behind the waterfall
  c.beginPath(); c.moveTo(250, 700); c.quadraticCurveTo(250, 590, 335, 584); c.quadraticCurveTo(420, 590, 420, 700); c.closePath(); fs(c, '#2a2030', 3);
  for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(280 + i * 26, 594); c.lineTo(286 + i * 26, 612 + (i % 2) * 8); c.lineTo(292 + i * 26, 594); c.closePath(); fs(c, '#4a3a4a', 1.5); }
  // beach: pebbles, shells, a driftwood log, tide pools, rocks
  for (const [x, w, h] of [[80, 70, 44], [1180, 60, 30], [1700, 90, 50], [2020, 60, 36]]) { rock(c, x, 822, w, h, '#8d8aa8'); for (let i = 0; i < 6; i++) { c.fillStyle = '#ece4d0'; circ(c, x + 8 + hash(x + i) * (w - 16), 822 - hash(x * 2 + i) * h * 0.7, 2); c.fill(); } c.fillStyle = 'rgba(80,140,80,.55)'; ell(c, x + w / 2, 818, w * 0.5, 5); c.fill(); }
  c.save(); c.translate(880, 822); c.rotate(-0.06); rr(c, -70, -18, 140, 18, 9); fs(c, '#c8b8a0', 2); c.strokeStyle = 'rgba(120,100,80,.5)'; c.lineWidth = 1.5; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-60, -14 + i * 4); c.lineTo(60, -14 + i * 4); c.stroke(); } c.beginPath(); c.moveTo(40, -18); c.lineTo(58, -40); c.lineWidth = 6; c.strokeStyle = '#4a3a30'; c.stroke(); c.lineWidth = 4; c.strokeStyle = '#c8b8a0'; c.stroke(); c.restore();
  for (const [x, w] of [[560, 70], [1000, 90], [1500, 80], [1900, 100]]) { c.fillStyle = 'rgba(60,45,35,.35)'; ell(c, x, 827, w + 4, 11); c.fill(); const g = c.createLinearGradient(0, 817, 0, 835); g.addColorStop(0, '#9fdcf4'); g.addColorStop(1, '#4aa6d2'); c.fillStyle = g; ell(c, x, 826, w, 9); c.fill(); c.lineWidth = 2; c.strokeStyle = '#3a4a5a'; c.stroke(); coveStarfish(c, x - w * 0.4, 822, 0.7, '#ff8a5b'); for (let k = 0; k < 3; k++) { ell(c, x + w * 0.3 + k * 9, 826, 3, 2); fs(c, ['#d84a6a', '#62c6c9', '#ffd25a'][k], 1); } }
  // the lighthouse yard: fence, sign, a tiny shed, a bench
  coveSign(c, 300, 820, 'Clocktower Square', '#e8c48a', -1); coveSign(c, 2260, 280, 'Lighthouse', '#e8c48a');
  fence(c, 2160, 2340, 280, '#f3e3c3');
  rr(c, 2510, 226, 70, 54, 3); fs(c, '#e9e2cf'); c.beginPath(); c.moveTo(2502, 230); c.lineTo(2545, 200); c.lineTo(2588, 230); c.closePath(); fs(c, '#e8524a'); coveDoor(c, 2532, 280, 26, 40, '#2f5f9a', { trim: '#fff8ea' });
  drawLifeRing(c, 2496, 250, 12);
  for (let x = 2140; x < 2600; x += 18) coveTuft(c, x + hash(x) * 10, 286, 10 + hash(x * 3) * 10, ['#5f9a4c', '#6faa58', '#88c066'][Math.floor(hash(x * 7) * 3)]);
}
function coveHeadlandArt(c) {
  coveStrata(c, 2120, 2600, 290, 900, 9);
  c.fillStyle = vgrad(c, 290, 900, ['rgba(255,240,210,.1)', 'rgba(60,40,30,.3)']); c.fillRect(2120, 290, 480, 610);
  c.fillStyle = '#7dc46a'; c.beginPath(); c.moveTo(2120, 280); c.lineTo(2600, 280); c.lineTo(2600, 296); for (let x = 2600; x >= 2120; x -= 20) c.lineTo(x, 294 + hash(x) * 8); c.closePath(); c.fill();
  for (let i = 0; i < 6; i++) { const x = 2140 + i * 80, y = 296; c.strokeStyle = '#4f7f44'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 6, y + 30, x - 6, y + 60, x + 2, y + 80 + hash(i) * 50); c.stroke(); }
  c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(2120, 280); c.lineTo(2600, 280); c.stroke(); c.beginPath(); c.moveTo(2121, 280); c.lineTo(2121, 900); c.stroke();
}
function coveBeachArt(c) {
  c.fillStyle = vgrad(c, 820, 900, ['#e8d2a4', '#d4b884', '#b89a68']); c.fillRect(-10, 820, 2140, 80);
  c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(-10, 820, 2140, 4);
  for (let i = 0; i < 260; i++) { const x = hash(i * 1.91) * 2130, y = 826 + hash(i * 3.7) * 70, k = hash(i * 7.3); if (k < 0.5) { c.fillStyle = ['#a39a8a', '#8d8aa8', '#c9bfa9', '#ece4d0'][i % 4]; ell(c, x, y, 1.5 + k * 4, 1 + k * 2.5); c.fill(); } else if (k < 0.62) { c.save(); c.translate(x, y); c.rotate(k * 9); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 3 + k * 4, Math.PI * 1.1, Math.PI * 1.9); c.closePath(); fs(c, ['#f3e3d0', '#ffd6c8', '#e8d8f0'][i % 3], 1); c.restore(); } else { c.strokeStyle = 'rgba(150,120,80,.35)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 8, y - 2.5, x + 16, y); c.stroke(); } }
  c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-10, 820); c.lineTo(2121, 820); c.stroke();
}
SCENES.cove_cliffs = {
  id: 'cove_cliffs', island: 'cove', name: 'Gull Cliffs', w: 2600, h: 900, ground: 'sand',
  grounds: [[0, 2120, 820], [2120, 2600, 280, 'rockcliff']],
  walls: [{ x1: 2120, x2: 2140, top: 280 }, { x1: 1540, x2: 1580, top: 0, cond: () => !F('cove_squawk_gone'), onBump: () => toast('The Admiral won’t budge. He looks hungry.') }],
  plats: [
    { x: 250, y: 700, w: 170, s: 'rock' }, { x: 640, y: 700, w: 180, s: 'rock' }, { x: 900, y: 590, w: 160, s: 'rock' },
    { x: 1110, y: 590, w: 90, s: 'crumble', crumble: 0.5 }, { x: 1240, y: 590, w: 90, s: 'crumble', crumble: 0.5 },
    { x: 1380, y: 590, w: 240, s: 'rock' }, { x: 1680, y: 470, w: 160, s: 'rock' }, { x: 1900, y: 360, w: 160, s: 'rock' },
  ],
  exits: { left: { to: 'cove_square', spawn: { x: 2740, y: 460 } } },
  bg(c, sc) { coveSky(c, sc, { hz: 360, sea: true }); },
  back(c) {
    coveTiles(c, 'cliffA', -10, 180, 2620, 720, coveCliffArt, 1000, 720);
    c.save(); c.translate(2440, 280); coveLighthouse(c, 0, 0, T, F('cove_lens')); c.restore();
    coveDoor(c, 2422, 280, 36, 64, '#5a3a2a', { trim: '#d8cfba' });
    covePerchGull(c, 712, 421, 0.5, 41); covePerchGull(c, 1786, 291, 0.5, 42); covePerchGull(c, 2545, 200, 0.45, 43);
    coveFlag(c, 2588, 190, 26, 14, '#2f5f9a', '#fff8ea', 2);
    for (const [x, w] of [[560, 70], [1000, 90], [1500, 80], [1900, 100]]) { if (!coveVis(x - w, x + w)) continue; const k = (T * 0.5 + hash(x)) % 1; c.strokeStyle = `rgba(255,255,255,${0.6 * (1 - k)})`; c.lineWidth = 1.2; ell(c, x + w * 0.1, 826, 4 + k * w * 0.6, 1 + k * 6); c.stroke(); if (Math.sin(T * 3 + x) > 0.8) { c.fillStyle = '#fff'; star(c, x - w * 0.5, 822, 4, 1); c.fill(); } }
  },
  mid(c) { coveTiles(c, 'cliffhead', 2120, 276, 480, 624, coveHeadlandArt, 480, 624); coveTiles(c, 'beach', -10, 816, 2140, 84, coveBeachArt, 1070, 84); },
  front(c) {
    // the waterfall, in front of the cave
    c.save(); c.globalAlpha = 0.9;
    c.fillStyle = vgrad(c, 262, 820, ['#d8f4ff', '#9edcf6', '#74c8ec']); c.fillRect(272, 262, 136, 560);
    { const g = c.createLinearGradient(272, 0, 408, 0); g.addColorStop(0, 'rgba(40,110,160,.28)'); g.addColorStop(0.3, 'rgba(255,255,255,0)'); g.addColorStop(0.7, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(40,110,160,.3)'); c.fillStyle = g; c.fillRect(272, 262, 136, 560); }
    c.restore();
    if (coveVisY(240, 840)) for (let i = 0; i < 16; i++) { const x = 276 + i * 8.4, sp = 220 + hash(i) * 140, len = 40 + hash(i * 3) * 60, o = (T * sp + i * 97) % 600; c.strokeStyle = `rgba(255,255,255,${0.45 + hash(i * 5) * 0.45})`; c.lineWidth = 1.5 + hash(i * 7) * 2; c.beginPath(); c.moveTo(x, 262 + o - 40); c.lineTo(x + Math.sin(o * 0.02) * 1.5, Math.min(820, 262 + o - 40 + len)); c.stroke(); }
    // mist, spray and a little rainbow
    for (let i = 0; i < 9; i++) { const k = (T * 0.5 + i / 9) % 1; c.fillStyle = `rgba(255,255,255,${0.5 * (1 - k)})`; circ(c, 270 + i * 18 + Math.sin(T + i) * 6, 816 - k * 50, 12 + k * 22); c.fill(); }
    for (let i = 0; i < 10; i++) { const k = (T * 1.3 + hash(i)) % 1; c.fillStyle = `rgba(230,248,255,${0.9 - k})`; circ(c, 340 + (hash(i * 3) - 0.5) * 160 * k, 812 - Math.sin(k * Math.PI) * 50, 2.2); c.fill(); }
    c.save(); c.globalAlpha = 0.22 + Math.sin(T * 0.7) * 0.06; for (const [col, r] of [['#ff6a6a', 90], ['#ffd25a', 84], ['#7cd07a', 78], ['#6ab0ff', 72], ['#9b7bff', 66]]) { c.strokeStyle = col; c.lineWidth = 6; c.beginPath(); c.arc(340, 830, r, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } c.restore();
    c.beginPath(); c.moveTo(262, 262); c.quadraticCurveTo(340, 240, 418, 262); c.lineTo(418, 276); c.quadraticCurveTo(340, 256, 262, 276); c.closePath(); fs(c, '#bfe9ff', 2.5);
    c.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 7; i++) { circ(c, 270 + i * 23, 268 + Math.sin(T * 6 + i) * 2, 6); c.fill(); }
  },
  fore(c) {
    const k = 1.3, y = 906 - cam.y;
    if (y > H + 60) return;
    for (let i = -1; i < 7; i++) {
      const sx = i * 520 + 160 - cam.x * k; if (sx < -200 || sx > W + 200) continue;
      c.drawImage(coveSprite('cliffore' + (i & 1), 220, 90, (cc) => { cc.translate(110, 90); rock(cc, -100, 0, 80, 40, '#8a8098'); rock(cc, -36, 0, 50, 24, '#9a92a8'); for (let j = 0; j < 12; j++) { const x = -10 + j * 9, h = 20 + hash(j * 3 + (i & 1)) * 24; cc.strokeStyle = '#2a4a2a'; cc.lineWidth = 4; cc.beginPath(); cc.moveTo(x, 0); cc.quadraticCurveTo(x + 4, -h * 0.5, x + (j % 2 ? 6 : -4), -h); cc.stroke(); cc.strokeStyle = ['#5f9a4c', '#6faa58', '#88c066'][j % 3]; cc.lineWidth = 2.5; cc.stroke(); if (j % 3 === 0) { cc.fillStyle = (i & 1) ? '#ff8fb8' : '#fff8ea'; circ(cc, x + (j % 2 ? 6 : -4), -h - 2, 3.5); cc.fill(); } } }), sx - 110, y - 90, 220, 90);
    }
  },
  actors: [
    { name: 'Admiral Squawk', x: 1560, y: 590, w: 90, h: 110, voice: 0.6, cond: () => !F('cove_squawk_gone'), draw(c, t) { coveSquawk(c, t, 1.05); }, talk() {
      setF('cove_squawk_met');
      say([['Admiral Squawk', 'SKRAWK.'], [null, '(Translation: This is MY path. Toll is one fish. No fish, no path.)'], ['me', has('cove_sardine') ? 'I’ve got just the thing in my Backpack…' : 'I don’t have any fish. Maybe someone in Market Row sells fish?']]);
    }, use(id) {
      if (id !== 'cove_sardine') return false;
      take('cove_sardine'); setF('cove_squawk_gone');
      say([[null, 'You wave the sardine. The Admiral’s eyes go HUGE.'], ['Admiral Squawk', 'SKRAAAAAWK!!'], [null, 'He snatches it, salutes you with one wing, and flaps off toward the harbor, very pleased with himself.'], () => { sfx('whoosh'); burst(1560, 520, ['#fff', '#cfd8e6'], 18); }]);
      return true;
    } },
    { name: 'Lighthouse', door: 'cove_light', spawn: { x: 640, y: 1520 }, x: 2440, y: 280, w: 70, h: 100, hint: 'Go into the lighthouse' },
  ],
  hazards: () => [patrol(760, 1480, 820, 60, (c, t) => drawCrab(c, t, 1, '#ef6a4a')), flyer(980, 470, 150, 20, 0.9, (c, t) => drawGull(c, t), 16), flyer(1780, 370, 160, 30, 1.1, (c, t) => drawGull(c, t), 16, 2), coveRockfall(1975, 360, 2.6, 0), coveRockfall(1760, 470, 3.1, 1.2)],
  pickups: [
    { key: 'secret_cove_marble', item: 'cove_marble', secret: true, hidden: true, x: 335, y: 668 },
    ...coveCoinRow('cove_cb', 700, 790, 3, 50), ...coveCoinRow('cove_c2', 940, 558, 3, 40), { key: 'cove_c3', coin: 2, x: 1290, y: 540 },
    ...coveCoinRow('cove_c4', 1720, 438, 2, 60), { key: 'cove_c5', coin: 2, x: 1980, y: 300 },
  ],
};

function coveStep(c, p) {
  c.fillStyle = 'rgba(0,0,0,.16)'; c.beginPath(); c.moveTo(p.x + 8, p.y + 14); c.lineTo(p.x + p.w - 8, p.y + 14); c.lineTo(p.x + p.w / 2, p.y + 36); c.closePath(); c.fill();
  c.lineWidth = 4; c.strokeStyle = INK; c.beginPath(); c.moveTo(p.x + p.w / 2, p.y + 12); c.lineTo(p.x + p.w / 2, p.y + 34); c.stroke(); c.lineWidth = 2; c.strokeStyle = '#5a5a6e'; c.stroke();
  rr(c, p.x, p.y, p.w, 14, 4); fs(c, '#c98a5a');
  c.strokeStyle = 'rgba(34,28,53,.4)'; c.lineWidth = 1.5; for (let x = p.x + 30; x < p.x + p.w; x += 30) { c.beginPath(); c.moveTo(x, p.y + 2); c.lineTo(x, p.y + 12); c.stroke(); }
  c.lineWidth = 2; c.strokeStyle = '#3a3350'; c.beginPath(); c.moveTo(p.x + 6, p.y - 30); c.lineTo(p.x + p.w - 6, p.y - 30); c.stroke(); for (const x of [p.x + 8, p.x + p.w - 8]) { c.beginPath(); c.moveTo(x, p.y); c.lineTo(x, p.y - 30); c.stroke(); }
}
// ============================================================
// THE LIGHTHOUSE — the second climb
// ============================================================
function coveLightArt(c, lit) {
  // the cutaway tower: whitewashed courses curving round, red bands, cool shade at the edges
  c.fillStyle = '#f3ead6'; c.fillRect(120, 300, 720, 1220);
  for (let y = 318, k = 0; y < 1520; y += 30, k++) { for (let x = 120 - (k % 2) * 40; x < 840; x += 80) { c.fillStyle = shade('#f3ead6', (hash(x * 0.3 + k * 7) - 0.5) * 0.06); c.fillRect(x + 1, y + 1, 78, 28); } c.strokeStyle = 'rgba(120,90,60,.22)'; c.lineWidth = 2; c.beginPath(); c.moveTo(120, y); c.quadraticCurveTo(480, y + 10, 840, y); c.stroke(); for (let x = 120 - (k % 2) * 40; x < 840; x += 80) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 30); c.stroke(); } }
  for (let y = 360; y < 1520; y += 260) { c.fillStyle = 'rgba(232,82,74,.3)'; c.beginPath(); c.moveTo(120, y); c.quadraticCurveTo(480, y + 12, 840, y); c.lineTo(840, y + 90); c.quadraticCurveTo(480, y + 102, 120, y + 90); c.closePath(); c.fill(); }
  { const g = c.createLinearGradient(120, 0, 840, 0); g.addColorStop(0, 'rgba(60,40,70,.34)'); g.addColorStop(0.22, 'rgba(60,40,70,0)'); g.addColorStop(0.7, 'rgba(60,40,70,0)'); g.addColorStop(1, 'rgba(60,40,70,.38)'); c.fillStyle = g; c.fillRect(120, 300, 720, 1220); }
  for (const x of [96, 832]) { coveStones(c, x, 300, 32, 1220, '#d8cfba', { bw: 32, bh: 26, seed: x, r: 3 }); }
  c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(96, 300, 768, 1220);
  // windows looking out to sea
  for (const [x, y] of [[200, 1300], [720, 1000], [220, 760], [700, 520]]) {
    rr(c, x - 8, y - 8, 56, 76, 26); fs(c, '#cfc6b0', 2.5);
    rr(c, x, y, 40, 60, 20); c.save(); c.clip(); c.fillStyle = vgrad(c, y, y + 60, ['#8fd0f0', '#cdeefa', '#ffe6c2']); c.fillRect(x, y, 40, 60); c.fillStyle = '#3c9fd0'; c.fillRect(x, y + 38, 40, 22); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(x + 4, y + 44, 12, 1.5); c.fillStyle = '#fff8ea'; c.beginPath(); c.moveTo(x + 26, y + 38); c.lineTo(x + 26, y + 26); c.lineTo(x + 32, y + 38); c.fill(); c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.moveTo(x + 4, y + 60); c.lineTo(x + 20, y); c.lineTo(x + 26, y); c.lineTo(x + 10, y + 60); c.fill(); c.restore();
    rr(c, x, y, 40, 60, 20); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); c.strokeStyle = '#3a3350'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 20, y); c.lineTo(x + 20, y + 60); c.moveTo(x, y + 30); c.lineTo(x + 40, y + 30); c.stroke();
    rr(c, x - 12, y + 62, 64, 8, 2); fs(c, '#e6dcc4', 2);
  }
  // keepsakes on the walls: barometer, chart, keeper portrait, life ring, rope coil, lantern brackets
  circ(c, 600, 1180, 26); fs(c, '#a07a2a', 3); circ(c, 600, 1180, 20); fs(c, '#fff8ea', 2); c.lineWidth = 2; c.strokeStyle = INK; c.beginPath(); c.moveTo(600, 1180); c.lineTo(612, 1170); c.stroke(); c.fillStyle = INK; c.font = '700 6px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText('FAIR', 600, 1194);
  c.save(); c.translate(320, 880); c.rotate(0.03); rr(c, -50, -36, 100, 72, 3); fs(c, '#e8d6a8', 2); c.strokeStyle = 'rgba(60,110,160,.6)'; c.lineWidth = 1.5; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-44, -20 + i * 12); c.bezierCurveTo(-20, -26 + i * 12, 10, -14 + i * 12, 44, -20 + i * 12); c.stroke(); } c.fillStyle = '#8a6a3a'; c.beginPath(); c.moveTo(-10, 10); c.quadraticCurveTo(10, -20, 30, 6); c.quadraticCurveTo(12, 20, -10, 10); c.fill(); c.fillStyle = '#e8524a'; star(c, 20, -4, 4, 1.6); c.fill(); c.restore();
  rr(c, 520, 620, 70, 86, 4); fs(c, '#8a5a35', 3); rr(c, 528, 628, 54, 70, 2); fs(c, '#f3e3c3', 2); c.fillStyle = '#6a5a4a'; circ(c, 555, 652, 11); c.fill(); c.beginPath(); c.moveTo(535, 698); c.quadraticCurveTo(555, 664, 575, 698); c.fill(); c.fillStyle = '#fff8ea'; c.beginPath(); c.arc(555, 662, 8, 0.2, Math.PI - 0.2); c.fill();
  drawLifeRing(c, 760, 1220, 16); coveCoil(c, 160, 1000, 14);
  rr(c, 154, 1010, 12, 6, 2); fs(c, '#3a3350', 1.5);
  for (const [lx, ly] of [[480, 1350], [540, 1110], [740, 760], [430, 470]]) { rr(c, lx - 3, ly - 40, 6, 22, 2); fs(c, '#3a3350', 1.5); }
  // the lamp room: glazing bars, a dome roof with ribs and a vent ball
  c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(120, 120, 720, 180);
  c.fillStyle = 'rgba(255,255,255,.35)'; for (let x = 140; x < 820; x += 68) { c.beginPath(); c.moveTo(x + 10, 300); c.lineTo(x + 30, 120); c.lineTo(x + 40, 120); c.lineTo(x + 20, 300); c.fill(); }
  for (let x = 140; x <= 820; x += 68) { rr(c, x - 3, 120, 6, 180, 2); fs(c, '#3a3350', 1.5); }
  rr(c, 116, 206, 728, 6, 2); fs(c, '#3a3350', 1.5);
  const dome = () => { c.beginPath(); c.moveTo(100, 124); c.quadraticCurveTo(200, 40, 480, 20); c.quadraticCurveTo(760, 40, 860, 124); c.closePath(); };
  dome(); fs(c, '#e8524a', 3); c.save(); dome(); c.clip(); for (let i = 1; i < 8; i++) { c.strokeStyle = 'rgba(80,20,20,.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(100 + i * 95, 124); c.quadraticCurveTo(480 + (i - 4) * 40, 50, 480, 20); c.stroke(); } c.fillStyle = 'rgba(255,240,220,.2)'; c.beginPath(); c.moveTo(140, 124); c.quadraticCurveTo(230, 60, 470, 28); c.lineTo(470, 50); c.quadraticCurveTo(260, 80, 190, 124); c.fill(); c.restore();
  rr(c, 96, 118, 768, 10, 3); fs(c, '#3a3350', 2);
  circ(c, 480, 14, 12); fs(c, '#3a3350', 2); rr(c, 476, -6, 8, 10, 2); fs(c, '#3a3350', 1.5);
  // the gallery outside, with its railing
  rr(c, 860, 290, 90, 10, 3); fs(c, '#3a3350'); for (let x = 870; x <= 940; x += 14) { rr(c, x - 2, 250, 4, 42, 1); fs(c, '#3a3350', 1); } rr(c, 860, 248, 90, 5, 2); fs(c, '#3a3350', 1.2);
  // a brass telescope by the glass
  c.save(); c.translate(240, 300); c.lineWidth = 3; c.strokeStyle = '#3a3350'; c.beginPath(); c.moveTo(0, 0); c.lineTo(10, -40); c.lineTo(20, 0); c.moveTo(10, -40); c.lineTo(10, 0); c.stroke(); c.rotate(-0.35); rr(c, -8, -54, 52, 12, 5); fs(c, '#d9a23a', 2); rr(c, 40, -56, 12, 16, 3); fs(c, '#b8822a', 1.5); c.restore();
  // the lens base and the gull nest
  rr(c, 440, 270, 80, 30, 4); fs(c, '#3a3350'); rr(c, 432, 290, 96, 10, 3); fs(c, '#4a4458', 2);
  ell(c, 700, 296, 54, 16); fs(c, '#8a6a3a', 2.5); c.strokeStyle = '#6a4a2a'; c.lineWidth = 2; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(650 + i * 12, 290); c.lineTo(660 + i * 12, 300 - (i % 2) * 10); c.stroke(); }
  for (let i = 0; i < 7; i++) { c.strokeStyle = '#a07a4a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(652 + i * 14, 286); c.quadraticCurveTo(660 + i * 14, 280, 668 + i * 14, 290); c.stroke(); }
  if (!lit) { gearShape(c, 712, 284, 11, 8, 0.3, '#e0b04e'); circ(c, 686, 284, 7); fs(c, '#e9e9ea', 1.5); c.beginPath(); c.moveTo(716, 286); c.lineTo(734, 280); c.lineWidth = 3; c.strokeStyle = '#c9d6ea'; c.stroke(); }
  else { c.fillStyle = '#e9e9ea'; circ(c, 686, 284, 7); c.fill(); rr(c, 722, 280, 12, 6, 2); fs(c, '#c9d6ea', 1); }
  // Barnaby's corner: rug, armchair, tea table, stove, books, coat hook
  c.fillStyle = '#5a7ab0'; ell(c, 330, 1518, 160, 7); c.fill(); c.strokeStyle = '#ffd25a'; c.lineWidth = 2; ell(c, 330, 1518, 146, 5); c.stroke();
  rr(c, 180, 1440, 120, 80, 20); fs(c, '#c0504a'); rr(c, 186, 1476, 108, 24, 10); fs(c, '#d0605a', 2); rr(c, 170, 1420, 30, 100, 10); fs(c, '#a0403a'); rr(c, 290, 1420, 30, 100, 10); fs(c, '#a0403a');
  c.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 4; i++) { circ(c, 206 + i * 22, 1458, 2.2); c.fill(); }
  c.beginPath(); c.moveTo(200, 1500); c.quadraticCurveTo(240, 1486, 270, 1504); c.lineTo(266, 1514); c.quadraticCurveTo(236, 1500, 204, 1512); c.closePath(); fs(c, '#62c6c9', 1.5);
  rr(c, 380, 1470, 90, 10, 3); fs(c, '#8a5a3a'); rr(c, 420, 1480, 10, 40, 2); fs(c, '#8a5a3a'); rr(c, 404, 1514, 42, 6, 2); fs(c, '#6a4428', 1.2);
  ell(c, 402, 1462, 14, 9); fs(c, '#62c6c9', 2); rr(c, 397, 1450, 10, 4, 2); fs(c, '#62c6c9', 1.2); c.lineWidth = 3; c.strokeStyle = '#62c6c9'; c.beginPath(); c.moveTo(414, 1462); c.quadraticCurveTo(424, 1458, 424, 1450); c.stroke();
  rr(c, 432, 1452, 14, 18, 3); fs(c, '#fff8ea', 2); c.lineWidth = 2; c.strokeStyle = '#c9b8a0'; c.beginPath(); c.arc(447, 1460, 4, -1.4, 1.4); c.stroke();
  for (let i = 0; i < 4; i++) { rr(c, 490 + (i % 2) * 4, 1508 - i * 8, 44 - i * 3, 8, 2); fs(c, ['#4a7bd8', '#c0504a', '#4fb06a', '#e0b04e'][i], 1.5); }
  rr(c, 740, 1450, 64, 70, 18); fs(c, '#3a3350', 2.5); rr(c, 732, 1442, 80, 12, 4); fs(c, '#4a4458', 2); rr(c, 756, 1484, 32, 20, 6); fs(c, '#2a1a1a', 1.8); rr(c, 762, 1300, 16, 144, 3); fs(c, '#4a4458', 2); rr(c, 762, 1296, 78, 16, 3); fs(c, '#4a4458', 2);
  c.beginPath(); c.arc(772, 1432, 12, Math.PI, 0); c.lineTo(786, 1442); c.lineTo(758, 1442); c.closePath(); fs(c, '#c0504a', 2);
  rr(c, 688, 1410, 6, 8, 2); fs(c, '#3a3350', 1); c.beginPath(); c.moveTo(680, 1416); c.lineTo(702, 1416); c.lineTo(706, 1470); c.lineTo(676, 1470); c.closePath(); fs(c, '#ffd25a', 2); c.beginPath(); c.moveTo(682, 1410); c.lineTo(700, 1410); c.lineTo(691, 1398); c.closePath(); fs(c, '#2f5f9a', 1.5);
  coveDoor(c, 610, 1520, 60, 96, '#5a3a2a', { trim: '#d8cfba' });
}
SCENES.cove_light = {
  id: 'cove_light', island: 'cove', name: 'The Lighthouse', w: 960, h: 1600, ground: 'stone',
  grounds: [[0, 960, 1520]],
  walls: [{ x1: 96, x2: 128, top: 310 }, { x1: 832, x2: 864, top: 310 }],
  plats: [
    { x: 560, y: 1390, w: 240, s: 'wood', draw: coveStep }, { x: 300, y: 1270, w: 200, s: 'wood', draw: coveStep }, { x: 160, y: 1150, w: 160, s: 'wood', draw: coveStep },
    { x: 400, y: 1030, w: 160, s: 'wood', draw: coveStep }, { x: 640, y: 910, w: 160, s: 'wood', draw: coveStep }, { x: 420, y: 790, w: 140, s: 'crumble', crumble: 0.7 },
    { x: 180, y: 670, w: 160, s: 'wood', draw: coveStep }, { x: 400, y: 550, w: 160, s: 'wood', draw: coveStep }, { x: 620, y: 430, w: 180, s: 'wood', draw: coveStep },
    { x: 140, y: 300, w: 820, s: 'wood' },
  ],
  bg(c, sc) { coveSky(c, sc, { hz: 380, sea: true }); },
  back(c) {
    const lit = F('cove_lens');
    coveTiles(c, 'light' + (lit ? 1 : 0), 90, -10, 870, 1540, (cc) => coveLightArt(cc, lit), 870, 780);
    if (coveVisY(0, 340)) {
      if (lit) { const p = 0.85 + Math.sin(T * 3) * 0.15, rg = c.createRadialGradient(480, 215, 0, 480, 215, 280); rg.addColorStop(0, `rgba(255,244,180,${0.85 * p})`); rg.addColorStop(1, 'rgba(255,244,180,0)'); c.fillStyle = rg; circ(c, 480, 215, 280); c.fill();
        c.save(); c.globalCompositeOperation = 'screen'; const a = T * 0.8; for (const k of [0, Math.PI]) { const d = Math.cos(a + k); if (d < 0) continue; const ex = 480 + Math.sin(a + k) * 900; const g = c.createLinearGradient(480, 215, ex, 215); g.addColorStop(0, `rgba(255,246,200,${0.5 * d})`); g.addColorStop(1, 'rgba(255,246,200,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(480, 200); c.lineTo(ex, 120); c.lineTo(ex, 310); c.lineTo(480, 230); c.closePath(); c.fill(); } c.restore(); }
      rr(c, 420, 160, 120, 110, 30); fs(c, lit ? '#fff2b0' : '#9ec8e0', 4);
      c.save(); rr(c, 420, 160, 120, 110, 30); c.clip(); for (let i = 0; i < 6; i++) { c.strokeStyle = lit ? 'rgba(200,150,60,.45)' : 'rgba(34,28,53,.3)'; c.lineWidth = 2; c.beginPath(); c.moveTo(420, 168 + i * 18); c.quadraticCurveTo(480, 160 + i * 18, 540, 168 + i * 18); c.stroke(); } c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(436, 166, 8, 96); circ(c, 480, 215, 18); c.fillStyle = lit ? '#ffffff' : 'rgba(255,255,255,.35)'; c.fill(); c.restore();
      for (const y of [176, 252]) { rr(c, 416, y, 128, 6, 2); fs(c, '#c9a24a', 1.5); }
    }
    for (const [x, y, d] of [[200, 1300, 1], [720, 1000, -1], [220, 760, 1], [700, 520, -1]]) { if (!coveVisY(y - 40, y + 300)) continue; coveShaft(c, x + 6, y + 10, 28, x + d * 150 - (d < 0 ? 60 : 0), y + 260, 120, 0.15, '255,240,200'); coveMotes(c, x + (d < 0 ? -140 : 10), y + 20, 170, 220, 7, '255,245,220', x); }
    for (const [lx, ly] of [[480, 1350], [540, 1110], [740, 760], [430, 470]]) if (coveVisY(ly - 80, ly + 80)) coveLantern(c, lx, ly, true);
    if (coveVisY(1350, 1520)) for (let i = 0; i < 6; i++) { const k = (T * 0.4 + i / 6) % 1, sx = i < 3 ? 784 : 424, sy = i < 3 ? 1420 : 1448; c.fillStyle = `rgba(255,255,255,${0.45 * (1 - k)})`; circ(c, sx + k * 16 + Math.sin(k * 6 + i) * 4, sy - k * 50, 3 + k * 9); c.fill(); }
  },
  hazards: () => [flyer(480, 1090, 220, 40, 1.1, (c, t) => drawGull(c, t), 16), flyer(480, 640, 230, 30, 0.9, (c, t) => drawGull(c, t), 16, 2),
    coveIf(() => !F('cove_lens'), flyer(500, 210, 260, 34, 1.5, (c, t) => drawGull(c, t), 16, 1))],
  actors: [
    { name: 'Exit', door: 'cove_cliffs', spawn: { x: 2440, y: 280 }, x: 640, y: 1520, w: 80, h: 110 },
    { name: 'Old Barnaby', x: 260, y: 1520, look: COVE_LOOK.gus, voice: 0.65, talk() { coveGusTalk(); }, use(id) {
      if (id !== 'cove_compass') return false;
      take('cove_compass'); setF('cove_compass_back');
      say([['Old Barnaby', 'Is that… M.B., Merry Margery… Granny’s compass!', { mood: 'wow' }], ['Old Barnaby', 'Seventy years it sat in that chest. She always said it pointed home, not north.'], ['Old Barnaby', '…It’s pointing at my teapot. Close enough.', { mood: 'happy' }], ['Old Barnaby', 'Thank you, young one. Here, my rainy-day jar. It’s been a very rainy decade.'], () => addCoins(30, 260, 1400)]);
      return true;
    } },
    { name: 'The Great Lens', x: 480, y: 300, w: 160, h: 150, puzzle: () => coveLensPuzzle() },
    { name: 'Gull Nest', x: 700, y: 300, w: 120, h: 60, talk() { say([[null, F('cove_lens') ? 'An empty gull nest full of shiny junk: a spoon, a bottle cap, a doorknob…' : 'A messy gull nest made of twigs and stolen shiny things. Something round and brass is tucked inside!'], ...(F('cove_lens') ? [] : [['me', 'The gulls dive at me every time I get close. If the lamp were lit, maybe they’d clear off…']])]); } },
  ],
  pickups: [
    { key: 'cove_gear_small_p', item: 'cove_gear_small', x: 700, y: 268, cond: () => F('cove_lens'), onGet() { say([[null, 'The Minnow Gear! The littlest of the three. One down!']]); } },
    { key: 'secret_cove_gallery', coin: 20, secret: true, hidden: true, x: 920, y: 262 },
    { key: 'cove_lt0', coin: 2, x: 680, y: 1358 }, { key: 'cove_lt1', coin: 2, x: 240, y: 1118 }, { key: 'cove_lt2', coin: 2, x: 720, y: 878 },
    { key: 'cove_lt3', coin: 2, x: 260, y: 638 }, { key: 'cove_lt4', coin: 2, x: 710, y: 398 },
  ],
};
function coveGusTalk() {
  const G = 'Old Barnaby';
  if (coveGusV3()) return;
  if (!F('cove_gus_hi')) {
    say([
      [G, 'Ahoy there. Don’t mind me. Just an old lighthouse keeper on his ninth cup of tea.'],
      [G, 'Barnaby Barnacle. Kept this light sixty years. Three days ago a gang of gulls moved into my lamp room and pecked my mirrors all crooked. Light’s been out since.', { mood: 'sad' }],
      { choices: [
        ['Did a gull bring something shiny?', [[G, 'Aye! A brass toothy thing, round as a biscuit. Took it straight up to their nest by the lamp. Gulls love shiny. So do I, but I don’t STEAL it.']]],
        ['Sixty years?', [[G, 'Sixty-one in spring. The steps keep me young. Well. Younger than the steps.']]],
      ] },
      [G, 'I’m too old to argue with gulls. They argue back.'],
      [G, 'But if you can line up the mirrors and get the Great Lens blazing, those gulls will scatter like crumbs. It’s right at the top. Mind your head on the way up.'],
      () => setF('cove_gus_hi'),
    ]);
    return;
  }
  if (F('cove_lens') && !F('cove_gus_lantern')) {
    say([
      [G, 'You lit my lamp! I saw the glow from down here. Beautiful!', { mood: 'happy' }],
      [G, 'Take my storm lantern. It’ll light up anywhere. Even a shipwreck.'],
      () => { setF('cove_gus_lantern'); give('cove_lantern'); },
      [G, 'Speaking of shipwrecks… when I was a lad, my granny’s ship, the Merry Margery, ran aground out in the bay. Now the tide’s out, you can walk right up to her.'],
      [G, 'Granny’s brass compass went down with her, locked in her sea chest. Always wished I could hold it just once.', { mood: 'sad' }],
      () => setF('cove_gus_compass'),
    ]);
    return;
  }
  if (has('cove_compass')) { say([[G, 'What’s that you’ve got there? It looks… familiar. Hand it over, would you?'], ['me', '(I should give it to him from my Backpack.)']]); return; }
  say([[G, F('cove_compass_back') ? 'I’ve hung Granny’s compass by the window. Now it points at the sea. Proper.' : F('cove_gus_compass') ? 'Granny’s chest is in the captain’s cabin of the Merry Margery. She set the lock to something about the ship herself.' : rnd(['The Great Lens is right at the top. Line up the mirrors so the light reaches it.', 'Ninth cup. Or tenth. I stopped counting at the seventh.'])]]);
}

// ============================================================
// PUZZLE 1 — The Great Lens (lighthouse): aim the beam with mirrors
// ============================================================
const COVE_LENS = { cols: 8, rows: 5, cell: 64, ox: 64, oy: 40, mirrors: [[2, 2], [2, 0], [5, 0], [5, 4], [2, 4]], blocks: [[4, 2], [7, 2]], target: [7, 4] };
function coveTraceBeam(st) {
  const L = COVE_LENS; let x = 0, y = 2, dx = 1, dy = 0; const pts = [[L.ox - 24, L.oy + 2 * L.cell + L.cell / 2]]; let hit = false, end = null;
  for (let n = 0; n < 60; n++) {
    const cx = L.ox + x * L.cell + L.cell / 2, cy = L.oy + y * L.cell + L.cell / 2;
    if (x < 0 || y < 0 || x >= L.cols || y >= L.rows) { end = [cx - dx * L.cell / 2, cy - dy * L.cell / 2]; break; }
    if (L.blocks.some(([bx, by]) => bx === x && by === y)) { end = [cx - dx * 22, cy - dy * 22]; break; }
    if (x === L.target[0] && y === L.target[1]) { hit = true; end = [cx, cy]; break; }
    const mi = L.mirrors.findIndex(([mx, my]) => mx === x && my === y);
    if (mi >= 0) { pts.push([cx, cy]); if (st.m[mi] === 0) { const t = dx; dx = -dy; dy = -t; } else { const t = dx; dx = dy; dy = t; } }
    x += dx; y += dy;
  }
  if (end) pts.push(end);
  return { pts, hit };
}
function coveLensPuzzle() {
  const L = COVE_LENS;
  return {
    title: 'The Great Lens', w: 640, h: 400, solvedFlag: 'cove_lens', already: 'The Great Lens is blazing away. The gulls have scattered.',
    hint: 'Click a mirror to flip it. Bounce the lamp’s beam around the sleeping gulls and into the Great Lens.',
    init: () => ({ m: [1, 1, 0, 0, 0], flip: [0, 0, 0, 0, 0] }),
    draw(c, st, t) {
      c.fillStyle = vgrad(c, 0, 400, ['#2a3050', '#3a2a40']); c.fillRect(0, 0, 640, 400);
      for (let gx = 0; gx < L.cols; gx++) for (let gy = 0; gy < L.rows; gy++) { rr(c, L.ox + gx * L.cell + 3, L.oy + gy * L.cell + 3, L.cell - 6, L.cell - 6, 8); fs(c, (gx + gy) % 2 ? 'rgba(255,255,255,.06)' : 'rgba(255,255,255,.1)', 1, 'rgba(255,255,255,.12)'); }
      // the lamp
      const ly = L.oy + 2 * L.cell + L.cell / 2; rr(c, 10, ly - 30, 40, 60, 10); fs(c, '#e0b04e', 3); const rg = c.createRadialGradient(40, ly, 0, 40, ly, 40); rg.addColorStop(0, 'rgba(255,240,170,.9)'); rg.addColorStop(1, 'rgba(255,240,170,0)'); c.fillStyle = rg; circ(c, 40, ly, 40); c.fill(); circ(c, 40, ly, 12); fs(c, '#fff6c8', 2);
      // beam
      const b = coveTraceBeam(st); st.hit = b.hit;
      for (const [lw, col] of [[16, 'rgba(255,240,150,.25)'], [7, 'rgba(255,240,170,.9)'], [3, '#fff']]) { c.lineWidth = lw; c.strokeStyle = col; c.beginPath(); b.pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); }
      // blockers: sleeping gulls
      for (const [bx, by] of L.blocks) { const cx = L.ox + bx * L.cell + 32, cy = L.oy + by * L.cell + 40; c.save(); c.translate(cx, cy); ell(c, 0, 0, 22, 14); fs(c, '#fff', 2.5); circ(c, 14, -10, 9); fs(c, '#fff', 2.5); c.beginPath(); c.moveTo(22, -10); c.lineTo(30, -7); c.lineTo(22, -5); fs(c, '#ffb43a', 1.5); c.beginPath(); c.arc(16, -11, 3, 0.2, Math.PI - 0.2); c.lineWidth = 1.5; c.stroke(); c.fillStyle = '#cfe8ff'; c.font = '800 12px Nunito, sans-serif'; c.fillText('z', 18 + Math.sin(t * 2) * 2, -26 - (t * 8) % 8); c.restore(); }
      // target: the Great Lens
      { const cx = L.ox + L.target[0] * L.cell + 32, cy = L.oy + L.target[1] * L.cell + 32; if (st.hit) { const g = c.createRadialGradient(cx, cy, 0, cx, cy, 90); g.addColorStop(0, 'rgba(255,250,200,1)'); g.addColorStop(1, 'rgba(255,250,200,0)'); c.fillStyle = g; circ(c, cx, cy, 90); c.fill(); } rr(c, cx - 22, cy - 28, 44, 56, 14); fs(c, st.hit ? '#fff6c8' : '#9ec8e0', 3); for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(cx - 18, cy - 16 + i * 14); c.lineTo(cx + 18, cy - 16 + i * 14); c.lineWidth = 1.5; c.strokeStyle = 'rgba(34,28,53,.4)'; c.stroke(); } }
      // mirrors on little brass stands
      L.mirrors.forEach(([mx, my], i) => { const cx = L.ox + mx * L.cell + 32, cy = L.oy + my * L.cell + 32; st.flip[i] = Math.max(0, st.flip[i] - 0.06); circ(c, cx, cy, 26); fs(c, 'rgba(224,176,78,.25)', 2, '#e0b04e'); c.save(); c.translate(cx, cy); c.rotate((st.m[i] === 0 ? -Math.PI / 4 : Math.PI / 4) + st.flip[i] * 0.8); rr(c, -26, -5, 52, 10, 4); fs(c, '#dff4ff', 3); c.fillStyle = 'rgba(255,255,255,.9)'; c.fillRect(-20, -3, 16, 2); c.restore(); });
      c.fillStyle = '#fff6e0'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(st.hit ? 'The Great Lens BLAZES!' : 'Lamp ➜', st.hit ? 320 : 36, st.hit ? 380 : L.oy + 2 * L.cell - 4);
    },
    click(x, y, st) { L.mirrors.forEach(([mx, my], i) => { const cx = L.ox + mx * L.cell + 32, cy = L.oy + my * L.cell + 32; if (Math.hypot(x - cx, y - cy) < 34) { st.m[i] = 1 - st.m[i]; st.flip[i] = 1; sfx('click'); } }); },
    check: (st) => coveTraceBeam(st).hit,
    solveDelay: 1400,
    onSolve() { flash('#fff6c8', 0.8); sfx('magic'); say([[null, 'The Great Lens flares like a second sun! The gulls in the lamp room shriek and scatter out the windows in a storm of feathers.'], () => burst(700, 230, ['#fff', '#cfd8e6'], 24), ['me', 'The nest is clear. And there’s something brass in it!']]); },
  };
}

// ============================================================
// PUZZLE 2 — The gear train (clockworks): every gear must mesh
// ============================================================
const COVE_GT = { drive: [100, 222, 60], out: [522, 198, 48], pegs: [[244, 222], [336, 145], [430, 145]], ans: ['cove_gear_big', 'cove_gear_small', 'cove_gear_mid'],
  r: { cove_gear_big: 84, cove_gear_mid: 58, cove_gear_small: 36 }, teeth: { cove_gear_big: 16, cove_gear_mid: 11, cove_gear_small: 7 }, col: { cove_gear_big: '#c98a2a', cove_gear_mid: '#d9a23a', cove_gear_small: '#e0b04e' },
  tray: [['cove_gear_big', 150, 'Great Tide Gear'], ['cove_gear_mid', 330, 'Middle Gear'], ['cove_gear_small', 500, 'Minnow Gear']] };
function coveChain(st) {
  // returns spin factors for [drive, p0, p1, p2, out] (0 = still) and the state of each link
  const G = COVE_GT, nodes = [[...G.drive], ...G.pegs.map(([x, y], i) => st.pegs[i] ? [x, y, G.r[st.pegs[i]]] : null), [...G.out]];
  const spin = [1, 0, 0, 0, 0], link = [];
  for (let i = 0; i < 4; i++) {
    const a = nodes[i], b = nodes[i + 1];
    if (!a || !b) { link.push(b ? 'gap' : 'empty'); continue; }
    const d = Math.hypot(a[0] - b[0], a[1] - b[1]), s = a[2] + b[2];
    const ok = Math.abs(d - s) <= 7; link.push(ok ? 'mesh' : d < s ? 'jam' : 'gap');
    if (ok && spin[i]) spin[i + 1] = -spin[i] * a[2] / b[2];
  }
  if (link.includes('jam')) return { spin: [0, 0, 0, 0, 0], link, nodes };
  return { spin, link, nodes };
}
function coveGearPuzzle() {
  const G = COVE_GT;
  return {
    title: 'The gear train', w: 680, h: 420, solvedFlag: 'cove_gears_set', already: 'The gear train is ticking along nicely.', solveDelay: 2600,
    hint: 'Click a gear in the tray, then click a peg to fit it. Teeth must just touch to turn the next gear. Old grease rings show where each gear sat.',
    init: () => ({ pegs: [null, null, null], sel: null, msg: '', mt: 0 }),
    draw(c, st, t) {
      c.fillStyle = vgrad(c, 0, 420, ['#5a3e2e', '#3a2620']); c.fillRect(0, 0, 680, 420);
      rr(c, 14, 14, 652, 300, 14); fs(c, '#8a6a4a', 3); for (const [x, y] of [[30, 30], [650, 30], [30, 298], [650, 298]]) { circ(c, x, y, 5); fs(c, '#e0b04e', 1.5); }
      const ch = coveChain(st), ang = t * 0.9;
      // weight rope on the drive
      c.lineWidth = 3; c.strokeStyle = '#d9b27a'; c.beginPath(); c.moveTo(40, 222); c.lineTo(40, 290); c.stroke(); rr(c, 26, 286, 28, 18, 4); fs(c, '#3a3350', 2);
      // grease rings and pegs
      G.pegs.forEach(([x, y], i) => { const r = G.r[G.ans[i]] * 1.03; circ(c, x, y, r); c.setLineDash([5, 7]); c.lineWidth = 3; c.strokeStyle = 'rgba(40,24,10,.55)'; c.stroke(); c.setLineDash([]); circ(c, x, y, 8); fs(c, '#e0b04e', 2.5); });
      // the clock face this train drives
      const done = ch.spin[4] !== 0 && !ch.link.includes('jam');
      coveClock(c, 600, 96, 56, done ? ang * 0.08 : 0, done ? ang * 1.2 : 0);
      c.lineWidth = 6; c.strokeStyle = INK; c.beginPath(); c.moveTo(522, 198); c.lineTo(600, 96); c.stroke(); c.lineWidth = 3; c.strokeStyle = '#c9a24a'; c.stroke();
      // gears
      gearShape(c, G.drive[0], G.drive[1], G.drive[2] / 1.22 * 1.0, 14, ang * ch.spin[0], '#a87a3a');
      G.pegs.forEach(([x, y], i) => { const id = st.pegs[i]; if (!id) return; gearShape(c, x, y, G.r[id] / 1.22, G.teeth[id], ang * ch.spin[i + 1] + i, G.col[id]); });
      gearShape(c, G.out[0], G.out[1], G.out[2] / 1.22, 9, ang * ch.spin[4], '#a87a3a');
      // link markers: sparks for jams, gaps marked
      ch.link.forEach((k, i) => { const a = ch.nodes[i], b = ch.nodes[i + 1]; if (!a || !b) return; const mx = (a[0] * b[2] + b[0] * a[2]) / (a[2] + b[2]), my = (a[1] * b[2] + b[1] * a[2]) / (a[2] + b[2]);
        if (k === 'jam') { c.fillStyle = '#ff6a4a'; star(c, mx, my, 12 + Math.sin(t * 20) * 3, 5); c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); }
        else if (k === 'gap') { c.fillStyle = '#fff6e0'; c.font = '800 13px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('gap', mx, my); } });
      c.fillStyle = '#fff6e0'; c.font = '800 13px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('DRIVE', G.drive[0], G.drive[1] + 76); c.fillText('TO HANDS', G.out[0] + 30, G.out[1] + 68);
      // the tray
      rr(c, 14, 324, 652, 84, 12); fs(c, '#2a1c16', 3);
      for (const [id, x, label] of G.tray) {
        const placed = st.pegs.includes(id), got = has(id) || placed;
        if (st.sel === id) { circ(c, x, 356, 34); fs(c, 'rgba(255,210,90,.35)', 3, '#ffd25a'); }
        if (got && !placed) gearShape(c, x, 356, Math.min(26, G.r[id] / 1.22 * 0.45), G.teeth[id], t * 0.3, G.col[id]);
        else { circ(c, x, 356, 22); c.setLineDash([4, 5]); c.lineWidth = 2; c.strokeStyle = 'rgba(255,246,224,.4)'; c.stroke(); c.setLineDash([]); c.fillStyle = 'rgba(255,246,224,.5)'; c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(placed ? '✓' : '?', x, 357); }
        c.fillStyle = got ? '#fff6e0' : 'rgba(255,246,224,.45)'; c.font = '800 12px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText(got ? label : label + ' (missing)', x, 398);
      }
      if (st.mt > 0) { st.mt -= 1 / 60; c.fillStyle = '#ffd25a'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText(st.msg, 340, 304); }
      if (done) { c.fillStyle = '#ffd25a'; c.font = '800 20px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('TICK… TOCK… TICK… TOCK!', 300, 44); }
    },
    click(x, y, st) {
      for (const [id, tx] of G.tray) if (Math.hypot(x - tx, y - 356) < 36 && y > 320) { if (!has(id)) { st.msg = 'You haven’t found that gear yet.'; st.mt = 2; sfx('wrong'); return; } if (st.pegs.includes(id)) return; st.sel = st.sel === id ? null : id; sfx('tick'); return; }
      let best = -1, bd = 1e9; G.pegs.forEach(([px, py], i) => { const d = Math.hypot(x - px, y - py), r = st.pegs[i] ? G.r[st.pegs[i]] * 0.7 : 40; if (d < r && d < bd) { bd = d; best = i; } });
      if (best < 0) return;
      if (st.sel) { st.pegs[best] = st.sel; st.sel = null; sfx('click'); const ch = coveChain(st); if (ch.link.includes('jam')) { st.msg = 'Grrrnk! Those teeth are crunching together. Too big for that spot.'; st.mt = 2.2; sfx('wrong'); } }
      else if (st.pegs[best]) { st.pegs[best] = null; sfx('scrape'); }
    },
    check: (st) => st.pegs.every((g, i) => g === G.ans[i]),
    onSolve() {
      COVE_GEARS.forEach(take); sfx('chug'); shake(4, 0.6);
      if (coveV3()) { say([[null, 'TICK. …TOCK. TICK-TOCK! The great clock shudders, groans, and starts to run. Gears whirr all the way down the tower.'], ['me', 'It’s working!']], () => coveSabotage()); return; }
      say([[null, 'TICK. …TOCK. TICK-TOCK! The great clock shudders, groans, and starts to run. Gears whirr all the way down the tower.'], ['me', 'It’s working! Now the bells: the Tide-Ringing Tune!']]);
    },
  };
}

// ============================================================
// PUZZLE 3 — The Tide Bells: ring the tune from the flyer
// ============================================================
const COVE_BELLS = { cols: ['#4a7bd8', '#9b7bff', '#4fb06a', '#ffd25a', '#e8524a'], names: ['big blue', 'purple', 'green', 'sun', 'little red'], size: [44, 38, 33, 28, 22], freq: [196, 220, 262, 330, 392], tune: [0, 3, 4, 3, 2, 0] };
function coveRing(i, vol = 0.22) { const f = COVE_BELLS.freq[i]; tone(f, 1.6, 'sine', vol); tone(f * 2.01, 0.9, 'triangle', vol * 0.35); tone(f * 3.02, 0.4, 'sine', vol * 0.15); }
function coveBellPuzzle() {
  const B = COVE_BELLS;
  return {
    title: 'The Tide Bells', w: 640, h: 400, solvedFlag: coveV3() ? 'cove_chimed' : 'cove_tide', already: 'The tide is already home.', solveDelay: 1600,
    hint: 'Click the bells to ring them. Play the Tide-Ringing Tune from the Festival Flyer, in order.',
    init: () => ({ prog: 0, sw: [0, 0, 0, 0, 0], bad: 0, rung: [] }),
    draw(c, st, t) {
      c.fillStyle = vgrad(c, 0, 400, ['#3a2a3a', '#2a2030']); c.fillRect(0, 0, 640, 400);
      rr(c, 40, 36, 560, 24, 6); fs(c, '#7a4a35', 3);
      for (let i = 0; i < 5; i++) {
        const x = 96 + i * 112; st.sw[i] *= 0.96;
        c.save(); c.translate(x, 60); c.rotate(Math.sin(t * 14) * st.sw[i] * 0.4);
        c.lineWidth = 4; c.strokeStyle = INK; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 70); c.stroke();
        coveBellShape(c, 0, 70 + B.size[i] * 1.7, B.size[i], B.cols[i]);
        c.restore();
        c.fillStyle = '#fff6e0'; c.font = '800 13px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(B.names[i], x, 252);
      }
      // progress: six little lamps
      for (let k = 0; k < 6; k++) { const x = 200 + k * 48, on = k < st.prog; circ(c, x, 310, 15); fs(c, on ? B.cols[B.tune[k]] : 'rgba(255,255,255,.1)', 3, on ? INK : 'rgba(255,255,255,.3)'); }
      if (st.bad > 0) { st.bad -= 1 / 60; c.fillStyle = '#ff9a8a'; c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('CLONK! That’s not the tune. Start again from the first bell.', 320, 360); }
      else { c.fillStyle = 'rgba(255,246,224,.75)'; c.font = '700 14px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText(st.prog >= 6 ? 'The whole tower hums…' : 'Six notes. Read the flyer if you need a reminder.', 320, 360); }
    },
    click(x, y, st) {
      for (let i = 0; i < 5; i++) { const bx = 96 + i * 112, by = 60 + 70 + B.size[i] * 1.2; if (Math.abs(x - bx) < B.size[i] + 14 && y > 60 && y < by + B.size[i] * 0.8) {
        st.sw[i] = 1; coveRing(i);
        if (B.tune[st.prog] === i) st.prog++;
        else { st.prog = B.tune[0] === i ? 1 : 0; st.bad = 2.2; setTimeout(() => sfx('wrong'), 120); }
        return; } }
    },
    check: (st) => st.prog >= 6,
    onSolve() { if (coveV3()) coveRescueChoice(); else coveTideComes(); },
  };
}
// The tide is a tool. The skiff clears the reef one bell before the ledge floods.
ISLANDS.cove.encore = coveSkiffPuzzle;
ISLANDS.cove.objective = () => {
  if (!coveV3() || coveDone() || F('cove_boss_won')) return ISLANDS.cove.goal();
  if (coveTide()) return 'Get Muckle out of Snapjaw’s claw!';
  if (F('cove_chimed')) return 'Choose a rescue at the Tide Bells.';
  if (coveClockRunning()) return 'Call the sea back with the festival tune.';
  if (F('cove_minnow_stolen')) return 'Stop Pike from silencing the clock.';
  if (coveAuctionActive()) return coveAuctionGoal();
  if (F('cove_caught')) return 'Get Old Thunder ringing again.';
  if (F('cove_flee')) return 'Catch Muckle before he reaches the wreck.';
  if (!F('cove_met_ottoline')) return 'Find out why the ferry can’t dock.';
  if (!F('cove_bootmatch')) return 'Who left prints in the clocktower?';
  if (!has('cove_ticket') || !has('cove_ledger')) return 'Prove who could get inside and why.';
  return coveReadyToAccuse() ? 'Confront the culprit.' : 'Recover the two missing gears.';
};
function coveRescueChoice() {
  say([
    ['Nell Starling', 'STOP! That speck on the rocks is waving a boot.'],
    ['Mortimer Muckle', 'THEY’RE WATERPROOF. I’M NOT!'],
    ['Nell Starling', 'Pike left a great brass crab at the wreck. When the sea lifts it, it’ll grab him. We can ring in the tide a little at a time.'],
    { choices: [
      ['Send the skiff between tides.', [() => openPuzzle(coveSkiffPuzzle())]],
      ['Face the crab with my grapple!', [() => { setF('cove_tide'); coveTideComes(); }]],
      ['Wait here. I’ll check the shore.', []],
    ] },
  ]);
}
function coveSkiffPuzzle() {
  const Y = [314, 263, 203, 137];
  return {
    title: 'The last dry inch', w: 740, h: 464, solveDelay: 1750,
    hint: 'Get Muckle aboard before high water. The festival ferry needs a full tide.',
    init: () => ({ ...newTide(), water: Y[0], x: 198, last: 0 }),
    draw(c, st, t) {
      const k = 1 - Math.exp(-6 * (t - st.last)); st.last = t;
      st.water += (Y[st.level] - st.water) * k;
      st.x += ((st.aboard ? 360 : st.level === 2 && !st.tied ? 462 : 198) - st.x) * k;
      const bob = Math.sin(t * 3) * 2, y = Math.min(st.water - 6 + bob, 291), x = st.x;
      c.fillStyle = vgrad(c, 0, 310, ['#68bddb', '#ffe697', '#f4906c']); c.fillRect(0, 0, 740, 464);
      circ(c, 403, 70, 43); fs(c, '#fff0af', 0);
      cloud(c, 152, 66, .65); cloud(c, 530, 42, .4);
      for (let i = 0; i < 18; i++) {
        ell(c, i * 52, 255, 105, 55 + 96 * hash(i)); fs(c, '#619a91', 0);
      }
      c.save(); c.translate(662, 164); c.scale(.52, .52); coveLighthouse(c, 0, 0, t, true); c.restore();
      rr(c, -9, 291, 756, 54, 18); fs(c, '#e1a661', 2);
      for (const [px, py, w] of [[514, 161, 250], [541, 152, 245], [306, 229, 80], [327, 222, 41]]) {
        rr(c, px, py, w, 208, 16); fs(c, '#725766', 3);
        rr(c, px, py, w, 22, 12); fs(c, '#b48378', 2);
        for (let j = 0; j < 7; j++) { circ(c, px + 8 + hash(j) * (w - 18), py + 21 + hash(j + 3) * 15, 3); fs(c, '#f3deb0', 1); }
      }
      for (const px of [20, 96]) { rr(c, px, 119, 16, 208, 4); fs(c, '#925138', 3); }
      rr(c,-16,137,146,17,3); fs(c,'#bc7651',3);
      for (const [i, h] of Y.entries()) {
        c.save(); c.setLineDash([8, 8]); c.beginPath(); c.moveTo(116, h); c.lineTo(726,h); c.strokeStyle = '#ffffffaa'; c.lineWidth = 2; c.stroke(); c.restore();
        if (i === 3) hubPzText(c,'HIGH WATER',241,h-15,16);
      }
      if (st.tied) {
        c.beginPath(); c.moveTo(104, 241); c.quadraticCurveTo(117, 300, x-57, y-20); c.strokeStyle = '#522f30'; c.lineWidth = 6; c.stroke();
        for (let j = 0; j < 3; j++) { rr(c,90,234+j*6,28,6,3); fs(c,'#ffcd71',1); }
      }
      const water = st.water;
      c.fillStyle = vgrad(c, water, 342, ['#28c5c7db', '#145080ed']); c.fillRect(0, water, 740, 343-water);
      for (let j=0; j<65; j++) { c.fillStyle = '#ffffff65'; c.fillRect(hash(j)*740 + Math.cos(t*2+j)*6, water+hash(j+2)*(341-water), 16, 2); }
      c.fillStyle = '#d6fffe'; c.fillRect(0,water,740,3);
      c.save(); c.translate(st.aboard ? x : 564,st.aboard ? y-11 : 152); c.scale(.63,.63);
      drawAvatar(c, fullLook(COVE_LOOK.muckle), { t, facing: -1, mood: st.aboard ? 'happy' : 'wow', noShadow:true }); c.restore();
      c.save(); c.translate(x,y); c.rotate(Math.sin(t*2)*.025);
      c.beginPath(); c.moveTo(-65,-23); c.quadraticCurveTo(0,-14,65,-23); c.lineTo(44,6); c.lineTo(-44,6); c.closePath(); fs(c,'#fd8b3e',3);
      rr(c,-64,-26,128,8,4); fs(c,'#ffe2a2',2); drawLifeRing(c,0,-9,12); c.restore();
      if (st.level === 3) {
        c.save(); c.translate(194, water+bob-7); hubBoatArt(c,'#e64a3a',1); c.restore();
      } else { c.save(); c.translate(320+Math.cos(t)*39, 47+4*bob); drawGull(c,t); c.restore(); }
      rr(c, 14, 14, 215, 38, 18); fs(c,'#183752',2);
      hubPzText(c, ['Low tide','First bell','Second bell','High tide'][st.level],121,33,20);
      c.fillStyle='#1a3450'; c.fillRect(0,342,740,128); hubPzText(c,st.message,370,369,17);
      ['Ebb  −', 'Flood  +', st.tied ? 'Untie skiff' : st.aboard ? 'Safe aboard' : 'Cast line'].forEach((label,i)=>pzButton(c,20+i*238,398,222,48,label,i===2&&!st.aboard));
    },
    click(x,y,st) {
      for (let i=0; i<3; i++) if (inRect(x,y,20+i*238,398,222,48)) {
        ringTide(st, ['ebb','flood','rope'][i]);
        if (i===2) sfx('scrape'); else coveRing(i===0 ? 0 : st.level+1);
      }
    },
    check: st => st.level === 3,
    onSolve(st) {
      setF('cove_skiff'); setF('cove_tide'); setF('cove_boss_won');
      badge('cove_b_crab'); if (!st.nearMiss) badge('cove_b_dry');
      cutscene([
        { say: [['Nell Starling', 'Look! Snapjaw’s got something in its claw.'],
          [null, 'One enormous rubber boot. In the skiff, a barefoot man is laughing so hard he can’t steer.'],
          ['Mortimer Muckle', 'You could’ve just rung the bells and gone home.'],
          ['me', 'And let you miss the pie contest?']] },
        { scene: 'cove_square', spawn: { x: 1660, y: 460 } },
      ]);
    },
  };
}

function coveTideComes() {
  sfx('bong'); shake(8, 1.2); flash('#bfe9ff', 0.9);
  setTimeout(() => { coveRing(0, 0.3); }, 500); setTimeout(() => { coveRing(3, 0.3); }, 900); setTimeout(() => { coveRing(0, 0.3); sfx('splash'); }, 1300);
  say([
    [null, 'BONG… BONG… BONNNG! The Tide Bells ring out over the whole cove.'],
    { wait: 0.8 },
    [null, 'Far away, past the point, the sea hears them. It turns around. It comes RUSHING home.'],
    () => { shake(10, 1.5); sfx('whoosh'); confetti(60); },
    { wait: 1.0 },
    [null, 'Water pours over the mud flats, swirls around the old wreck, and lifts every boat in the harbor with a happy CLUNK.'],
    ...(coveV3() ? [
      ['me', 'The tide is back! We did it!'],
      () => { const n = SCENES.cove_works.actors.find((a) => a.name === 'Nell Starling'); if (n) { n.x = 100; n.walkTo = 300; n.walkSpeed = 300; } },
      { wait: 0.8 },
      ['Nell Starling', 'PARTNER! MUCKLE!', { mood: 'wow' }],
      ['Nell Starling', 'Snapjaw’s got him! The skiff’s washed off the pier!'],
      ['me', 'Pike!'],
      ['Nell Starling', 'Use Granny Maud’s grapple! Zip down the cliff! GO, GO, GO!'],
      () => cutscene([{ scene: 'cove_flood', spawn: { x: 700, y: 560 } }]),
    ] : [['me', 'The tide is back! I should tell the Mayor!']]),
  ]);
}

// ============================================================
// PUZZLE 4 — Captain Barnacle's sea chest: count the ship
// ============================================================
function coveChestPuzzle() {
  return {
    title: 'Captain Barnacle’s sea chest', w: 600, h: 360, solvedFlag: 'cove_chest', already: 'The chest is open and empty now. Well, except for a very old sock.',
    hint: 'Turn the dials with the arrows. The Captain’s Log says what to count. (Count from outside the ship.)',
    init: () => ({ d: [0, 0, 0] }),
    draw(c, st) {
      c.fillStyle = vgrad(c, 0, 360, ['#2a1c20', '#140e14']); c.fillRect(0, 0, 600, 360);
      rr(c, 60, 40, 480, 280, 20); fs(c, '#7a4a35', 4); c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = 2; for (let y = 70; y < 320; y += 30) { c.beginPath(); c.moveTo(64, y); c.lineTo(536, y); c.stroke(); }
      for (const x of [90, 510]) { rr(c, x - 10, 40, 20, 280, 4); fs(c, '#c9a24a', 3); }
      rr(c, 110, 90, 380, 190, 14); fs(c, '#c9a24a', 4);
      const icons = [(x, y) => { circ(c, x, y, 13); fs(c, '#e0b04e', 3); circ(c, x, y, 7); fs(c, '#1a2a3a', 2); }, (x, y) => { rr(c, x - 3, y - 16, 6, 32, 2); fs(c, '#8a6040', 2); c.beginPath(); c.moveTo(x + 4, y - 14); c.quadraticCurveTo(x + 18, y - 2, x + 4, y + 8); c.closePath(); fs(c, '#fff8ea', 2); }, (x, y) => { rr(c, x - 16, y - 7, 30, 14, 6); fs(c, '#3a3350', 2.5); circ(c, x + 14, y, 5); fs(c, '#2a2a3a', 2); }];
      const names = ['round eyes', 'tall trees', 'sleeping thunder'];
      for (let i = 0; i < 3; i++) {
        const x = 150 + i * 110;
        rr(c, x, 120, 80, 120, 10); fs(c, '#fff8ea', 3);
        icons[i](x + 40, 108);
        c.fillStyle = INK; c.font = '800 54px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(st.d[i]), x + 40, 182);
        c.beginPath(); c.moveTo(x + 40, 128); c.lineTo(x + 54, 146); c.lineTo(x + 26, 146); c.closePath(); fs(c, '#ffd25a', 2.5);
        c.beginPath(); c.moveTo(x + 40, 234); c.lineTo(x + 54, 216); c.lineTo(x + 26, 216); c.closePath(); fs(c, '#ffd25a', 2.5);
        c.fillStyle = '#3a2a1a'; c.font = '800 12px Nunito, sans-serif'; c.fillText(names[i], x + 40, 262);
      }
    },
    click(x, y, st) { for (let i = 0; i < 3; i++) { const bx = 150 + i * 110; if (x > bx && x < bx + 80) { if (y > 122 && y < 156) { st.d[i] = (st.d[i] + 1) % 10; sfx('click'); } if (y > 206 && y < 240) { st.d[i] = (st.d[i] + 9) % 10; sfx('click'); } } } },
    check: (st) => st.d.join('') === '532',
    onSolve() { say([[null, 'CLUNK. The lid creaks open. Inside: a brass compass engraved “M.B.”, a pile of old coins, and one very old sock.'], () => { give('cove_compass'); addCoins(40, P.x, P.y - 120); sfx('fanfare'); }, ['me', 'Old Barnaby’s granny’s compass! I should take it to him.']]); },
  };
}

// ============================================================
// COMICS
// ============================================================
function coveComicSky(c, w, h, stops, t, o = {}) {
  panelBg(c, w, h, stops);
  if (o.sun) { const [sx, sy] = o.sun, rg = c.createRadialGradient(sx, sy, 0, sx, sy, 90); rg.addColorStop(0, 'rgba(255,246,210,.9)'); rg.addColorStop(0.3, 'rgba(255,240,200,.35)'); rg.addColorStop(1, 'rgba(255,240,200,0)'); c.fillStyle = rg; c.fillRect(sx - 90, sy - 90, 180, 180); c.fillStyle = '#fffbe8'; circ(c, sx, sy, 16); c.fill(); }
  for (let i = 0; i < (o.clouds ?? 2); i++) { const s = 0.32 + (i % 2) * 0.14; c.drawImage(coveCloudSpr(i % 4), ((i * 170 + t * (6 + i * 3)) % (w + 200)) - 120, 14 + i * 26, 280 * s, 130 * s); }
  if (o.hills) { c.fillStyle = '#b9cfdd'; c.beginPath(); c.moveTo(-10, o.hills); c.quadraticCurveTo(w * 0.25, o.hills - 40, w * 0.5, o.hills - 14); c.quadraticCurveTo(w * 0.75, o.hills - 36, w + 10, o.hills); c.fill(); }
}
function coveComicIntro() {
  return [[
    { caption: 'For 300 years, Tidewhistle’s clocktower has rung the tide in and out.', draw(c, t, w, h) {
      coveComicSky(c, w, h, ['#5cb2e6', '#a6dcf4', '#ffe6c2'], t, { sun: [250, 46], hills: 178 });
      coveWater(c, 0, w, 176, h);
      coveStones(c, 0, 178, 130, 60, '#c9bfa9', { bw: 22, bh: 12, r: 2, moss: 0.3 }); c.strokeStyle = INK; c.lineWidth = 2.5; c.strokeRect(-2, 178, 132, 60);
      house(c, 8, 180, 22, 20, '#ffe1a0', '#e8524a', { windows: 0, roofH: 10 }); house(c, 102, 180, 22, 18, '#bfe0d8', '#4a7bd8', { windows: 0, roofH: 9 });
      coveTower(c, 70, 180, 46, 104, { t, stopped: false });
      for (let i = 0; i < 3; i++) { const k = (t * 0.8 + i / 3) % 1; c.strokeStyle = `rgba(255,246,200,${0.8 * (1 - k)})`; c.lineWidth = 3; c.beginPath(); c.arc(70, 92, 20 + k * 70, -0.9, 0.9); c.stroke(); }
      panelSfx(c, 'BONG!', 190, 100, 28); panelSfx(c, 'BONG!', 250, 140, 20, '#fff6e0');
      c.save(); c.translate(225, 184); c.rotate(Math.sin(t * 2) * 0.05); c.scale(0.45, 0.45); boat(c, 0, 0, '#e8524a'); c.restore();
      for (let i = 0; i < 2; i++) { c.save(); c.translate(150 + i * 60 + Math.sin(t + i) * 10, 40 + i * 16); c.scale(0.3, 0.3); drawGull(c, t + i); c.restore(); }
    } },
    { caption: 'Then, three days ago, at noon…', draw(c, t, w, h) {
      panelBg(c, w, h, ['#ffd8a8', '#e8a878']);
      c.save(); c.globalAlpha = 0.5; coveStones(c, 0, 0, w, h, '#e3c8a0', { bw: 46, bh: 24, r: 3 }); c.restore();
      c.save(); c.translate(150, 140); c.fillStyle = 'rgba(255,240,200,.35)'; for (let i = 0; i < 16; i++) { c.rotate(TAU / 16); c.beginPath(); c.moveTo(0, 0); c.lineTo(-10, -200); c.lineTo(10, -200); c.fill(); } c.restore();
      const shake = t < 1.4 ? Math.sin(t * 40) * 2 * (1.4 - t) : 0;
      circ(c, 150 + shake, 140, 96); fs(c, '#d8c6a0', 3);
      coveClock(c, 150 + shake, 140, 74, 0, 0);
      c.strokeStyle = 'rgba(60,30,20,.6)'; c.lineWidth = 2.5; for (const [x1, y1] of [[60, 60], [250, 70], [70, 220], [244, 214]]) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 + (150 - x1) * 0.15, y1 + (140 - y1) * 0.15); c.stroke(); }
      panelSfx(c, 'CLUNK.', 232, 210, 28, '#e8524a');
      for (let i = 0; i < 3; i++) { gearShape(c, 40 + i * 22, 200 - i * 10 + Math.min(40, t * 30), 7 + i * 2, 8, t * 2 + i, '#e0b04e'); }
    } },
    { caption: '…it stopped. The sea rolled out, and never rolled back.', draw(c, t, w, h) {
      coveComicSky(c, w, h, ['#7cc0e8', '#bfe6f8', '#ffe6c2'], t, { sun: [60, 40], hills: 110 });
      c.fillStyle = '#7fb6d6'; c.fillRect(0, 106, w, 6); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(0, 106, w, 1.5);
      coveMudArt(c, 0, w, 112, h, 4);
      c.save(); c.translate(90, 210); c.scale(0.7, 0.7); coveStuckBoat(c, 0, 0, '#62c6c9', -0.25); c.restore();
      c.save(); c.translate(225, 216); c.scale(0.6, 0.6); coveStuckBoat(c, 0, 0, '#ffd25a', 0.3); c.restore();
      coveFish(c, 160, 220, 1, '#ff8a5b', true);
      c.save(); c.translate(160, 200); drawCrab(c, t, 0.6); c.restore();
      panelSfx(c, '…drip.', 250, 130, 16, '#fff6e0');
    } },
  ], [
    { caption: 'Some say the clock just got tired. Others aren’t so sure…', draw(c, t, w, h) {
      panelBg(c, w, h, ['#141a3a', '#2a2a5a', '#3a2a5a']);
      for (let i = 0; i < 26; i++) { c.fillStyle = `rgba(255,255,255,${0.4 + 0.4 * Math.sin(t * 2 + i)})`; circ(c, hash(i) * w, hash(i + 5) * 120, 1 + hash(i * 3)); c.fill(); }
      const rg = c.createRadialGradient(262, 92, 0, 262, 92, 60); rg.addColorStop(0, 'rgba(255,246,208,.5)'); rg.addColorStop(1, 'rgba(255,246,208,0)'); c.fillStyle = rg; circ(c, 262, 92, 60); c.fill();
      c.fillStyle = '#fff6d0'; circ(c, 262, 92, 16); c.fill(); c.fillStyle = '#2a2a5a'; circ(c, 256, 88, 14); c.fill();
      c.fillStyle = '#1e1838'; c.fillRect(150, 40, 140, 200); c.beginPath(); c.moveTo(140, 44); c.lineTo(220, -10); c.lineTo(300, 44); c.fill();
      c.fillStyle = '#ffd98a'; c.fillRect(170, 70, 14, 20); c.fillStyle = 'rgba(255,217,138,.3)'; circ(c, 177, 80, 20); c.fill();
      door(c, 190, 232, 60, 90, '#140e20');
      c.save(); c.translate(105, 228); c.scale(1.5, 1.5); drawAvatar(c, fullLook({ ...COVE_LOOK.muckle, skin: '#2a2040', shirt: '#2a2040', pattern: 'plain', pants: '#1a1430', hatColor: '#1a1430', mustache: '#1a1430', shoes: '#1a1430', extraColor: '#2a2040', glasses: false }), { t, facing: 1, moving: true, walk: t * 6 }); c.restore();
      gearShape(c, 60, 170, 14, 10, t, '#e0b04e');
      panelSfx(c, '?', 40, 100, 34, '#fff6e0'); panelSfx(c, '?', 282, 150, 26, '#fff6e0');
      for (let i = 0; i < 4; i++) { c.fillStyle = 'rgba(140,110,70,.9)'; ell(c, 20 + i * 34, 224 - (i % 2) * 5, 9, 4, 0.2); c.fill(); }
    } },
    { caption: 'Which is where you come in.', draw(c, t, w, h) {
      coveComicSky(c, w, h, ['#5cb2e6', '#a6dcf4', '#e8f6ff'], t, { sun: [270, 30], clouds: 3, hills: 196 });
      c.fillStyle = vgrad(c, 196, h, ['#c2a77a', '#8a6a4a']); c.fillRect(0, 200, w, h);
      for (let i = 0; i < 4; i++) { c.fillStyle = 'rgba(180,222,244,.75)'; ell(c, 30 + i * 70, 214 + (i % 2) * 8, 18, 3); c.fill(); }
      house(c, 196, 204, 20, 16, '#ffe1a0', '#e8524a', { windows: 0, roofH: 8 }); house(c, 276, 204, 18, 14, '#bfe0d8', '#4a7bd8', { windows: 0, roofH: 7 });
      coveTower(c, 255, 204, 24, 74, { t });
      for (let i = 0; i < 4; i++) { c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(20 + i * 18, 150 + i * 6 + Math.sin(t * 2) * 5); c.lineTo(60 + i * 18, 150 + i * 6 + Math.sin(t * 2) * 5); c.stroke(); }
      c.save(); c.translate(140, 176 + Math.sin(t * 2) * 5); drawKitefish(c, t, 0.66); c.restore();
      panelPlayer(c, 142, 164 + Math.sin(t * 2) * 5, 0.58, { facing: 1, mood: 'wow' });
    } },
    { caption: 'Down on the dry dock, somebody is waving.', draw(c, t, w, h) {
      coveComicSky(c, w, h, ['#7cc0e8', '#bfe6f8', '#ffe6c2'], t, { sun: [40, 36], hills: 150 });
      c.fillStyle = '#86c0dc'; c.fillRect(0, 148, w, 5);
      coveMudArt(c, 0, w, 152, h, 9);
      c.save(); c.translate(250, 186); c.scale(0.4, 0.4); coveStuckBoat(c, 0, 0, '#7a5ac8', 0.2); c.restore();
      covePlanks(c, 0, 186, w, 14, '#c98a5a', { pw: 7, seed: 3, joint: 80 }); c.strokeStyle = INK; c.lineWidth = 2.5; c.strokeRect(-2, 186, w + 4, 14);
      for (const px of [20, 200]) { rr(c, px, 200, 12, 40, 3); fs(c, '#6e4024', 2); }
      coveBarrel(c, 30, 186, '#a86b3c', 0.8); coveCoil(c, 70, 186, 10);
      panelPerson(c, COVE_LOOK.quayle, 110, 190, 1.35, { facing: 1, mood: 'happy' });
      panelBubble(c, 205, 126, 'Ahoy up there! Mind the mud!', 160, 140);
    } },
  ]];
}
function coveComicOutro() {
  return [[
    { caption: 'The Tide Bells ring out across the cove…', draw(c, t, w, h) {
      coveComicSky(c, w, h, ['#ffb88a', '#ffd8a8', '#ffe6c2'], t, { sun: [240, 200], hills: 236 });
      coveWater(c, 0, w, 232, h);
      for (let i = 0; i < 4; i++) { const k = (t * 0.6 + i / 4) % 1; c.strokeStyle = `rgba(255,250,220,${0.8 * (1 - k)})`; c.lineWidth = 3; circ(c, 150, 120, 30 + k * 130); c.stroke(); }
      coveTower(c, 150, 236, 64, 150, { t, stopped: false });
      coveBunting(c, 0, 118, 200, 12, 1); coveBunting(c, 182, w, 200, 12, 3);
      panelSfx(c, 'BONG!', 56, 110, 26); panelSfx(c, 'BONG!', 250, 120, 24, '#fff6e0'); panelSfx(c, 'BONG!', 62, 190, 20, '#62c6c9');
    } },
    { caption: '…and the sea comes rushing home.', draw(c, t, w, h) {
      coveComicSky(c, w, h, ['#5cb2e6', '#a6dcf4', '#d8f0ff'], t, { sun: [260, 40], hills: 120 });
      const lv = 230 - Math.min(1, t / 2) * 100;
      c.fillStyle = vgrad(c, 120, h, ['#b8946a', '#7a5a3a']); c.fillRect(0, 120, w, h);
      coveWater(c, 0, w, lv, h + 10);
      for (let i = 0; i < 10; i++) { c.fillStyle = 'rgba(255,255,255,.9)'; circ(c, (i * 37 + t * 60) % (w + 40) - 20, lv - 4 - Math.abs(Math.sin(t * 5 + i)) * 10, 5 + (i % 3) * 2); c.fill(); }
      c.save(); c.translate(80, lv + 10); c.rotate(Math.sin(t * 2) * 0.06); c.scale(0.6, 0.6); boat(c, 0, 0, '#62c6c9'); c.restore();
      c.save(); c.translate(220, lv + 12); c.rotate(Math.sin(t * 2 + 1) * 0.06); c.scale(0.55, 0.55); boat(c, 0, 0, '#ffd25a'); c.restore();
      for (let i = 0; i < 3; i++) { c.save(); c.translate(60 + i * 90 + Math.sin(t + i) * 10, 60 + (i % 2) * 20); c.scale(0.3, 0.3); drawGull(c, t + i); c.restore(); }
      panelSfx(c, 'WHOOSH!', 150, 86, 28);
    } },
    { caption: F('cove_skiff') ? 'The school ferry follows Muckle’s little skiff home.' : 'Mr. Muckle floats home too. In his own boot.', draw(c, t, w, h) {
      coveComicSky(c, w, h, ['#5cb2e6', '#a6dcf4', '#d8f0ff'], t, { sun: [40, 40], hills: 180 });
      coveWater(c, 0, w, 178, h);
      const b = Math.sin(t * 2) * 4;
      c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; for (let i = 0; i < 3; i++) { const k = (t * 0.7 + i / 3) % 1; ell(c, 130, 222 + b, 50 + k * 60, 6 + k * 6); c.stroke(); }
      c.save(); c.translate(130, 220 + b); c.rotate(Math.sin(t * 1.5) * 0.06); coveBoot(c, 0, 0, 1.25, '#4fb06a'); c.restore();
      panelPerson(c, { ...COVE_LOOK.muckle, hat: 'none' }, 128, 148 + b, 0.95, { facing: 1, mood: 'sad' });
      panelBubble(c, 238, 112, 'Glub. No refunds.', 160, 120);
    } },
  ], [
    { caption: 'That night: the soggiest, happiest Tide Festival ever!', draw(c, t, w, h) {
      panelBg(c, w, h, ['#1a1e4a', '#2a2a5a', '#7a4a7a']);
      for (let i = 0; i < 18; i++) { c.fillStyle = `rgba(255,255,255,${0.4 + 0.4 * Math.sin(t * 2 + i)})`; star(c, hash(i) * w, 20 + hash(i + 3) * 80, 3, 1); c.fill(); }
      for (let i = 0; i < 3; i++) { const x = 60 + i * 95, y = 92 + Math.sin(t * 3 + i) * 10, r = 20 * ((t * 0.7 + i * 0.3) % 1 + 0.3); c.fillStyle = ['#ffd25a', '#62c6c9', '#ff8fb8'][i]; for (let k = 0; k < 10; k++) { const a = k * TAU / 10; circ(c, x + Math.cos(a) * r, y + Math.sin(a) * r, 3); c.fill(); } }
      c.fillStyle = '#2a2448'; for (let i = 0; i < 5; i++) { const hx = i * 66 - 10; c.fillRect(hx, 160, 52, 54); c.beginPath(); c.moveTo(hx - 6, 162); c.lineTo(hx + 26, 136); c.lineTo(hx + 58, 162); c.fill(); c.fillStyle = '#ffd98a'; c.fillRect(hx + 10, 174, 10, 12); c.fillRect(hx + 32, 174, 10, 12); c.fillStyle = '#2a2448'; }
      coveBunting(c, -10, 310, 130, 14, 1);
      for (let i = 0; i < 6; i++) { const lx = 20 + i * 52; c.fillStyle = 'rgba(255,214,120,.35)'; circ(c, lx, 150, 12); c.fill(); c.fillStyle = ['#ffb84a', '#ff8fb8', '#62c6c9'][i % 3]; ell(c, lx, 150, 6, 8); c.fill(); }
      c.fillStyle = '#c9bfa9'; c.fillRect(0, 212, w, 30);
      const hop = (k) => -Math.abs(Math.sin(t * 5 + k)) * 8;
      panelPerson(c, COVE_LOOK.nell, 50, 214 + hop(0), 0.9, { facing: 1, mood: 'happy' });
      panelPlayer(c, 120, 214 + hop(1), 0.95, { facing: 1, mood: 'happy' });
      panelPerson(c, COVE_LOOK.mayor, 190, 214 + hop(2), 0.9, { facing: -1, mood: 'happy' });
      panelPerson(c, COVE_LOOK.rosco, 258, 214 + hop(3), 0.9, { facing: -1, mood: 'happy' });
    } },
    { caption: 'Old Barnaby hung up his granny’s compass. The Admiral got a bucket of sardines.', draw(c, t, w, h) {
      coveComicSky(c, w, h, ['#5cb2e6', '#a6dcf4', '#ffe6c2'], t, { sun: [150, 40], hills: 198 });
      coveWater(c, 0, w, 196, h);
      c.fillStyle = '#c4ad84'; c.beginPath(); c.moveTo(200, 200); c.quadraticCurveTo(240, 186, w + 10, 190); c.lineTo(w + 10, 240); c.lineTo(200, 240); c.fill();
      c.save(); c.translate(250, 196); c.scale(0.55, 0.55); coveLighthouse(c, 0, 0, t, true); c.restore();
      c.fillStyle = '#c9bfa9'; c.fillRect(0, 214, 200, 30);
      panelPerson(c, COVE_LOOK.gus, 80, 214, 1.0, { facing: 1, mood: 'happy' });
      c.save(); c.translate(52, 130); circ(c, 0, 0, 10); fs(c, '#e0b04e', 2); circ(c, 0, 0, 6); fs(c, '#fff8ea', 1.5); c.restore();
      c.save(); c.translate(170, 214); coveSquawk(c, t, 0.85); c.restore();
      rr(c, 196, 186, 34, 28, 4); fs(c, '#9aa3b8'); for (let i = 0; i < 3; i++) coveFish(c, 205 + i * 8, 186, 0.45, '#9fb8d0', false);
    } },
    { caption: F('cove_charter') ? coveCharterEnding().at(-1)[1] : 'And Keeper Winifred says the clock has never kept better time.', draw(c, t, w, h) {
      if (F('cove_charter')) {
        coveComicSky(c, w, h, ['#79d8de', '#ffdf9e'], t, { sun: [210, 64], hills: 151 });
        coveWater(c, 0, w, 176, h);
        c.save(); c.translate(w / 2, 170 + 6 * Math.sin(t * 2)); c.scale(1.9, 1.9);
        boat(c, 0, 0, '#ad3e3e');
        const books = getF('cove_charter') === 'books';
        for (let i = 0; i < 5; i++) {
          if (books) { rr(c, 6 + i * 7, -13, 7, 15 + i % 2 * 3, 1); fs(c, ['#895cbd', '#ffd058', '#3aa7a4'][i % 3], 1); }
          else { circ(c, 12 + i * 6, -3, 5); fs(c, '#d88645', 1); }
        }
        c.restore(); panelPerson(c, COVE_LOOK.nell, w * 0.31, 174 + 6 * Math.sin(t * 2), 0.82, { facing: 1, mood: 'happy' }); return;
      }
      panelBg(c, w, h, ['#3a2a3a', '#5a3a3a']);
      for (let i = 0; i < 3; i++) { c.save(); c.globalAlpha = 0.5; c.translate([40, 270, 250][i], [40, 50, 200][i]); c.rotate(t * (i % 2 ? 0.4 : -0.3)); c.drawImage(coveGearSpr(i), -60, -60, 120, 120); c.restore(); }
      c.fillStyle = 'rgba(255,220,150,.1)'; c.beginPath(); c.moveTo(180, 0); c.lineTo(240, 0); c.lineTo(160, h); c.lineTo(100, h); c.fill();
      circ(c, 150, 132, 76); fs(c, '#8a6a3a', 3);
      coveClock(c, 150, 132, 62, t * 0.1, t * 1.2);
      panelPerson(c, COVE_LOOK.ottoline, 70, 226, 0.95, { facing: 1, mood: 'happy' });
      panelSfx(c, 'tick tock!', 236, 214, 22, '#ffd25a');
    } },
  ]];
}

// ============================================================
// 3D SETS (three.js): every Tidewhistle scene as a lit, layered diorama.
// See src/ART3D.md. Game coords: x right, y DOWN, z depth (0 = play plane).
// The 2D painters above stay untouched as the fallback without WebGL.
// ============================================================
const C3 = {
  red: '#e8524a', blue: '#2f5f9a', navy: '#2a3a5a', cream: '#fff3d6', yellow: '#ffd25a', teal: '#62c6c9', mint: '#bfe0d8', pink: '#f7c5d0',
  lilac: '#d8c8f0', butter: '#ffe1a0', peach: '#ffc8a0', green: '#4fb06a', purple: '#7a5ac8', wood: '#a0623d', woodD: '#6e4024', woodL: '#c98a5a',
  woodG: '#8a7058', stone: '#c9bca4', stoneD: '#8f8577', slate: '#3a3350', brass: '#d9aa4c', iron: '#4a4458', mud: '#6e5a40', sand: '#e9cf98',
  rope: '#c9a46a', white: '#fbf7ee', glass: '#4e78a8', weed: '#4f8e4a',
};
const cove3H = (n) => M3.hsh(n);
const cove3Is = () => typeof r3Active === 'function' && r3Active();

// ---------- tiny geometry helpers ----------
// merge many sphere/box blobs into ONE mesh (clouds, rock piles, foliage): one draw call
function cove3Blobs(K, list, col, o = {}) {
  const T3 = K.T, gs = [];
  for (const b of list) {
    const g = new T3.IcosahedronGeometry(1, b.ico ?? o.ico ?? 2);
    g.scale(b.r * (b.sx || 1), b.r * (b.sy || 1), b.r * (b.sz || 1));
    if (b.ry) g.rotateY(b.ry);
    g.translate(b.x, -b.y, b.z || 0);
    gs.push(g);
  }
  const geo = T3.BufferGeometryUtils.mergeGeometries(gs, false); gs.forEach((g) => g.dispose());
  const m = new T3.Mesh(geo, o.mat || M3.std(col, { rough: o.rough ?? 0.9, flat: !!o.flat, glow: o.glow, tex: o.tex }));
  m.castShadow = o.cast ?? true; m.receiveShadow = o.recv ?? true;
  return K.add(m, { dynamic: o.dynamic, parent: o.parent });
}
// a slow-drifting layer of puffy clouds (one draw call, seamless wrap)
function cove3Clouds(K, o = {}) {
  const P = o.period || 2600, list = [], n = o.n || 4, x0 = (o.x1 ?? -2000);
  for (let rep = 0; rep * P < (o.x2 ?? 6000) - x0 + P; rep++) for (let i = 0; i < n; i++) {
    const cx = x0 + rep * P + (i + cove3H(i * 3.1)) * P / n, cy = (o.y ?? -240) + cove3H(i * 5.3) * (o.dy ?? 260), s = (o.s ?? 1.8) * (0.7 + cove3H(i * 7.7) * 0.7);
    for (let k = 0; k < 7; k++) list.push({ x: cx + (k - 3) * 34 * s, y: cy - Math.sin(k / 6 * Math.PI) * 30 * s - cove3H(k * 3 + i) * 14 * s, z: cove3H(k * 9 + i) * 40, r: (30 + Math.sin(k / 6 * Math.PI) * 24) * s, sy: 0.85 });
  }
  const g = K.group({ x: 0, y: 0, z: o.z ?? -3800, dynamic: true });
  cove3Blobs(K, list, o.col || '#ffffff', { parent: g, cast: false, recv: false, rough: 1, mat: M3.std(o.col || '#ffffff', { rough: 1, glow: 0.18, emissive: '#fff4e8' }) });
  const sp = o.drift ?? 5; K.anim((t) => { g.position.x = (t * sp) % P; });
  return g;
}
// standard cove sky: gradient, sun with halo, clouds
function cove3Sky(K, o = {}) {
  K.sky(o.sky || ['#2a7cd0', '#5eaee8', '#a8d8f4', '#ffe6c6']);
  if (o.sun !== false) K.sun({ x: o.sunX ?? 780, y: o.sunY ?? 60, r: 54, col: '#fff8e0', halo: '#ffe0a0' });
  cove3Clouds(K, { x1: -3000, x2: (o.w || 2400) + 3000, z: -4200, y: o.cloudY ?? -420, dy: 300, s: 2.4, n: 4, period: 3000 });
  cove3Clouds(K, { x1: -2000, x2: (o.w || 2400) + 2000, z: -2400, y: o.cloudY2 ?? -150, dy: 160, s: 1.3, n: 3, period: 2300, drift: 9 });
}
// the far sea, headlands and mountains; o.flats = low tide (wet sand to the horizon)
function cove3Far(K, o = {}) {
  const w = o.w || 2400, x1 = -4000, x2 = w + 4000;
  K.hills({ x1: -6000, x2: w + 6000, z: -7800, y: 700, h: 700, amp: 520, col: '#a3b6d2', seed: (o.seed || 2) + 4, freq: 5 });
  if (o.headland !== false) {
    K.hills({ x1: -4500, x2: w + 4500, z: -3600, y: 640, h: 360, amp: 300, col: '#86b07a', seed: (o.seed || 2) + 1, freq: 5 });
    K.hills({ x1: -4500, x2: w + 4500, z: -3000, y: 660, h: 120, amp: 260, col: '#9cc284', seed: (o.seed || 2) + 7, freq: 7 });
  }
  const sy = o.seaY ?? 548, near = o.seaZ2 ?? -2600, seaEdge = o.flats ? near - 2400 : near;
  if (o.sea !== false) K.water({ x1, x2, y: sy, z1: -9000, z2: seaEdge, col: o.seaCol || '#3d95cc', amp: 3, deep: false, opacity: 1 });
  // low tide: wet sand stretching out to where the sea gave up
  if (o.flats) K.box({ x: (x1 + x2) / 2, y: sy + 30, w: x2 - x1, h: 32, d: near - seaEdge + 40, z: (near + seaEdge) / 2, col: '#c4a676', tex: 'sand', tile: 260, rough: 0.5, cast: false });
  if (o.lighthouse) { const g = K.group({ x: o.lighthouse[0], y: o.lighthouse[1], z: o.lighthouse[2], s: o.lighthouse[3] || 1 }); K.into(g, () => cove3LighthouseMini(K)); }
}
function cove3LighthouseMini(K) {
  K.cyl({ x: 0, y: 0, rb: 60, rt: 42, h: 300, col: '#fbf7ee', seg: 16, cast: false });
  for (const y of [-60, -180]) K.cyl({ x: 0, y, rb: 56 - (-y) * 0.06, rt: 52 - (-y) * 0.06, h: 50, col: C3.red, seg: 16, cast: false });
  K.cyl({ x: 0, y: -300, r: 50, h: 14, col: C3.slate, seg: 16, cast: false });
  K.cyl({ x: 0, y: -314, r: 30, h: 44, col: '#fff2b0', glow: 1.2, seg: 12, cast: false });
  K.cone({ x: 0, y: -358, r: 40, h: 34, col: C3.red, seg: 12, cast: false });
}
// a shore bluff with tapered ends and a grassy cap
function cove3Bluff(K, o) {
  const pts = [], top = [], n = 40;
  for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(o.x1, o.x2, u), hh = o.h * Math.pow(Math.sin(u * Math.PI), 0.45) * (0.9 + 0.1 * Math.sin(u * 17 + o.x1)); pts.push([x, o.y - hh]); top.push([x, o.y - hh - 10]); }
  K.extrude({ pts: [[o.x1, o.y + 60], ...pts, [o.x2, o.y + 60]], d: o.d || 300, z: o.z, col: o.col || '#c9b48c', rough: 1, cast: false, tex: 'sand', tile: 300 });
  K.extrude({ pts: [...top, ...pts.slice().reverse().map(([x, y]) => [x, y + 26])], d: (o.d || 300) + 10, z: o.z, col: o.top || '#8fbf74', rough: 1, cast: false });
}
// wet mud with glossy puddles: a slab between z1..z2, x1..x2, top at y
function cove3Mud(K, o) {
  K.box({ x: (o.x1 + o.x2) / 2, y: o.y + (o.h || 60), w: o.x2 - o.x1, h: o.h || 60, d: o.z2 - o.z1, z: (o.z1 + o.z2) / 2, col: o.col || C3.mud, tex: 'sand', tile: 180, rough: 0.95, cast: false });
  const pm = M3.std('#a6d6ee', { rough: 0.04, metal: 0.25 });
  for (let i = 0; i < (o.n || 16); i++) {
    const x = o.x1 + cove3H(i * 2.3 + o.x1) * (o.x2 - o.x1), z = o.z1 + 30 + cove3H(i * 5.7 + o.z1) * (o.z2 - o.z1 - 60), r = 30 + cove3H(i * 3.3) * 70;
    const m = K.cyl({ x, y: o.y + 0.5, r, h: 2, seg: 20, mat: pm, cast: false }); m.scale.set(1.6, 1, 0.7);
  }
  for (let i = 0; i < (o.stones ?? 10); i++) { const x = o.x1 + cove3H(i * 9.1 + 4) * (o.x2 - o.x1), z = o.z1 + cove3H(i * 4.3) * (o.z2 - o.z1); K.rock({ x, y: o.y + 4, z, s: 0.35 + cove3H(i) * 0.4, col: '#8d8aa8' }); }
}
// extend a floor past the scene edges (the camera sees wider at depth)
function cove3FloorExt(K, sc, o = {}) {
  const [z1, z2] = sc.floorZ || [-700, 140], gy = o.y ?? sc.grounds[0][2], bot = (sc.h || H) + 400, st = G3[o.ground || sc.ground] || G3.grass;
  for (const [a, b] of [[-(o.ext || 1400), 0], [sc.w, sc.w + (o.ext || 1400)]]) {
    if (o.only && o.only !== (a < 0 ? 'left' : 'right')) continue;
    K.box({ x: (a + b) / 2, y: bot, w: b - a, h: bot - gy - 12, d: z2 - z1, z: (z1 + z2) / 2, col: o.side || st.side, tex: st.st, tile: st.tile || 128 });
    K.box({ x: (a + b) / 2, y: gy + 12, w: b - a, h: 12, d: z2 - z1, z: (z1 + z2) / 2, col: o.top || st.top, tex: st.tt, tile: st.tile || 128 });
  }
}

// ---------- props ----------
function cove3Coil(K, x, y, z, r = 16, col = C3.rope) { for (let i = 0; i < 3; i++) K.torus({ x, y: y - 4 - i * 6, z, r: r - i * 3, t: 3.4, col, rx: Math.PI / 2, seg: 20 }); }
function cove3Buoy(K, x, y, z, col = C3.red, s = 1) { K.sphere({ x, y, z, r: 11 * s, sy: 1.25, col, rough: 0.4 }); K.cyl({ x, y: y + 4 * s, z, r: 11.5 * s, h: 7 * s, col: C3.white }); K.cyl({ x, y: y - 12 * s, z, r: 2 * s, h: 10 * s, col: C3.iron }); }
function cove3LifeRing(K, x, y, z, r = 15) { K.torus({ x, y, z, r, t: 5, col: C3.white, seg: 24 }); for (let i = 0; i < 4; i++) { const t = K.torus({ x, y, z, r, t: 5.4, col: C3.red, seg: 6, arc: 0.55 }); t.rotation.z = i * Math.PI / 2 + 0.5; } }
function cove3Bollard(K, x, y, z) { K.cyl({ x, y, z, r: 11, rt: 9, h: 24, col: C3.slate, metal: 0.4, rough: 0.5 }); K.cyl({ x, y: y - 24, z, r: 14, h: 5, col: C3.iron, metal: 0.4, rough: 0.5 }); }
function cove3Crate(K, x, y, z, w = 46, h = w, col = '#b9824e', label) {
  K.box({ x, y, z, w, h, d: w, col, tex: 'planks', tile: 46, r: 3 });
  for (const k of [-1, 1]) K.box({ x: x + k * (w / 2 - 4), y: y + 0.5, z, w: 7, h: h + 1, d: w + 2, col: '#7a4e2e', r: 1.5 });
  if (label) K.picture({ x, y: y - h / 2, z: z + w / 2 + 1.5, w: w * 0.72, h: h * 0.36, alpha: true, key: 'c3lab' + label, draw(c, ww, hh) { c.font = `800 ${hh * 0.7}px Sniglet, Nunito, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(50,24,12,.85)'; c.fillText(label, ww / 2, hh / 2 + 1); } });
}
function cove3LobsterPot(K, x, y, z, w = 46, h = 28) {
  K.box({ x, y, z, w, h: 6, d: w * 0.7, col: C3.woodL, tex: 'planks', tile: 40 });
  for (let i = 0; i < 3; i++) { const t = K.torus({ x: x - w / 2 + 6 + i * (w - 12) / 2, y: y - 4, z, r: w * 0.34, t: 1.6, col: '#d9b27a', arc: Math.PI, seg: 12 }); t.rotation.y = Math.PI / 2; t.scale.set(1, h / (w * 0.34), 1); }
  K.box({ x, y: y - h + 2, z, w: w - 4, h: 3, d: 3, col: '#d9b27a' });
}
function cove3Lantern(K, x, y, z, lit = true, s = 1) {
  K.cyl({ x, y: y - 22 * s, z, r: 3 * s, h: 6 * s, col: C3.iron, metal: 0.5 });
  K.cone({ x, y: y - 16 * s, z, r: 11 * s, h: 8 * s, col: C3.slate, metal: 0.4, seg: 6 });
  K.cyl({ x, y: y - 2 * s, z, r: 8 * s, h: 15 * s, col: lit ? '#ffd88a' : '#9fb8c8', glow: lit ? 2.2 : 0, rough: 0.2, seg: 6, cast: false });
  K.cyl({ x, y, z, r: 10 * s, h: 3 * s, col: C3.slate, metal: 0.4, seg: 6 });
  if (lit) K.glow({ x, y: y - 9 * s, z: z + 4, r: 34 * s, col: '#ffcf7a', opacity: 0.55 });
}
function cove3Plant(K, x, y, z, bloom = '#ff8fb8', pot = '#c9714a', s = 1) {
  K.lathe({ x, y, z, pts: [[0, 0], [10 * s, 0], [13 * s, -16 * s], [15 * s, -18 * s], [0, -18 * s]], col: pot, seg: 12 });
  cove3Blobs(K, [{ x: x - 6 * s, y: y - 26 * s, z, r: 10 * s }, { x: x + 6 * s, y: y - 28 * s, z: z + 3, r: 9 * s }, { x, y: y - 34 * s, z: z - 3, r: 9 * s }], '#4f9a48', { ico: 1, tex: 'leaves' });
  for (let i = 0; i < 4; i++) K.sphere({ x: x - 9 * s + i * 6 * s, y: y - 32 * s - (i % 2) * 6 * s, z: z + 8 * s, r: 3.5 * s, col: bloom, ico: 0 });
}
function cove3Sign(K, x, y, z, text, o = {}) {
  const w = o.w || Math.max(90, text.length * 11 + 20), h = o.h || 30;
  if (o.post !== false) K.box({ x, y, z: z - 3, w: 8, h: o.postH ?? 70, d: 8, col: C3.woodD, tex: 'planks' });
  return K.sign({ x, y: y - (o.postH ?? 70) + h / 2, z, w, h, text, col: o.col || '#ecd2a0', ink: o.ink || '#3a2414', d: 7 });
}
// A crate the player pushes. The engine's own is as deep as it is wide and centred on the walking lane, so its front face
// (z +32) stood in front of anyone pressed up against it and hid them from the chest down. This one sits a little further
// back (front face at z +16, just behind the middle of the lane), so whoever pushes it shows in front of it.
function cove3PushCrate(K, cr) {
  const w = cr.w || 64, h = cr.h || 64, d = 60, z = -14;
  K.box({ x: 0, y: 0, z, w, h, d, col: cr.col || '#c68b52', tex: 'planks', tile: 48, r: 4 });
  for (const k of [-1, 1]) K.box({ x: k * (w / 2 - 5), y: 0, z, w: 9, h: h + 1, d: d + 2, col: '#8a5a34', r: 2 });
  if (cr.label) K.picture({ x: 0, y: -h / 2, z: z + d / 2 + 1.5, w: w * 0.7, h: h * 0.45, alpha: true, key: 'c3push' + cr.label, draw(c, ww, hh) { let fz = hh * 0.6; c.font = `800 ${fz}px Sniglet, Nunito, sans-serif`; const tw = c.measureText(cr.label).width; if (tw > ww * 0.92) { fz *= ww * 0.92 / tw; c.font = `800 ${fz}px Sniglet, Nunito, sans-serif`; } c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(40,20,10,.85)'; c.fillText(cr.label, ww / 2, hh / 2); } });
}
for (const id of ['cove_flats', 'cove_square']) for (const cr of SCENES[id].crates || []) cr.model3d = cove3PushCrate;
// a perched gull (static, baked)
function cove3GullSit(K, x, y, z, s = 0.6, f = 1) {
  const g = K.group({ x, y, z, s }); g.scale.x *= f;
  K.into(g, () => {
    cove3Blobs(K, [{ x: 0, y: -18, r: 14, sx: 1.3, sy: 0.9 }, { x: 14, y: -34, r: 9 }, { x: -18, y: -16, r: 7, sx: 1.4, sy: 0.5 }], C3.white, { ico: 2, rough: 0.6 });
    K.box({ x: -4, y: -16, w: 26, h: 9, d: 30, col: '#9aa6bc', r: 4 });
    K.cone({ x: 26, y: -34, r: 3.5, h: 12, col: '#ffb43a', rz: -Math.PI / 2 }).position.x = 26;
    K.sphere({ x: 18, y: -37, z: 6, r: 2, col: '#1a1a24' }); K.sphere({ x: 18, y: -37, z: -6, r: 2, col: '#1a1a24' });
    for (const k of [-4, 4]) K.cyl({ x: k, y: 0, z: 0, r: 1.4, h: 9, col: '#ffb43a' });
  });
  return g;
}
// a flying gull model; returns the group, wings flap in anim. Use for hazards and sky life.
function cove3GullFly(K, o = {}) {
  const g = K.group({ x: o.x || 0, y: o.y || 0, z: o.z || 0, s: o.s || 1, dynamic: true }), body = K.group({ parent: g, dynamic: true });
  const wings = [];
  K.into(body, () => {
    cove3Blobs(K, [{ x: 0, y: 0, r: 9, sx: 1.6, sy: 0.8 }, { x: 13, y: -4, r: 6.5 }, { x: -14, y: 1, r: 5, sx: 1.4, sy: 0.4 }], C3.white, { ico: 1, rough: 0.6, dynamic: true });
    const bk = K.cone({ x: 22, y: -4, r: 2.4, h: 9, col: '#ffb43a' }); bk.rotation.z = -Math.PI / 2; bk.position.x = 22;
    for (const k of [-1, 1]) {
      const pv = K.group({ x: 0, y: -2, z: k * 4, dynamic: true }); pv.userData.k = k;
      K.into(pv, () => { K.box({ x: 0, y: 3, z: k * 18, w: 16, h: 2.5, d: 36, col: '#eef2f8', r: 1, cast: false }); });
      wings.push(pv);
    }
  });
  M3.bake(body);
  g.userData.flap = (t) => { const a = Math.sin(t * (o.flap || 9)) * 0.6; for (const w of wings) w.rotation.x = w.userData.k * a; };
  return g;
}
// a crab model: returns update(t, facing)
function cove3CrabModel(K, col = '#ef6a4a', s = 1, king = false) {
  const g = K.group({ s, dynamic: true }); const legs = [], claws = [];
  K.into(g, () => {
    K.sphere({ x: 0, y: -14, r: 20, sy: 0.55, sz: 0.8, col, rough: 0.45 });
    for (const k of [-1, 1]) {
      K.cyl({ x: k * 6, y: -20, z: 8, r: 1.6, h: 12, col: '#3a2a3a' });
      K.sphere({ x: k * 6, y: -34, z: 8, r: 4.2, col: '#ffffff', rough: 0.3 }); K.sphere({ x: k * 6, y: -34, z: 11.5, r: 2, col: '#141420' });
      const p = K.group({ x: k * 12, y: -10, dynamic: true }); K.into(p, () => { for (let i = 0; i < 3; i++) { const l = K.cyl({ x: k * 8, y: 4, z: -8 + i * 8, r: 2, h: 16, col: M3.col(col).clone().multiplyScalar(0.7).getStyle() }); l.rotation.z = k * 1.1; l.position.set(k * 7, -4, -8 + i * 8); } }); M3.bake(p); legs.push([p, k, k > 0 ? 1 : 0]);
      const cp = K.group({ x: k * 20, y: -24, z: 10, dynamic: true });
      K.into(cp, () => { K.sphere({ x: k * 6, y: -6, r: 8, sx: 1, sy: 0.8, sz: 0.7, col, rough: 0.45 }); const p2 = K.cone({ x: k * 9, y: -6, z: 0, r: 4, h: 10, col }); p2.rotation.z = -k * 0.7; });
      claws.push([cp, k]);
    }
    if (king) for (let i = 0; i < 5; i++) K.cone({ x: -8 + i * 4, y: -28 - (i % 2) * 4, z: 0, r: 2.4, h: 8 + (i % 2) * 4, col: '#ffcf3f', metal: 0.6, rough: 0.3 });
  });
  M3.bake(g); claws.forEach(([cp]) => M3.bake(cp));
  return (t, f) => {
    g.scale.x = (f || 1) * s;
    for (const [p, k, i] of legs) p.rotation.x = Math.sin(t * 12 + i * 3) * 0.3;
    for (const [cp, k] of claws) cp.rotation.z = Math.sin(t * 6 + k) * 0.2;
  };
}
// hazard model attachers (hazards are rebuilt on every scene entry)
function cove3Hazards(sc, fn) { const base = sc.hazards; if (!base || base._c3) return; sc.hazards = function () { const list = base.call(this); list.forEach((h, i) => { const m = fn(h, i); if (m) h.model3d = m; }); return list; }; sc.hazards._c3 = true; }
const cove3HzCrab = (col, s = 1) => (K, h) => { const up = cove3CrabModel(K, col, s); return (t) => up(t, h.dir || 1); };
const cove3HzGull = (s = 1) => (K, h) => { const g = cove3GullFly(K, { s: s * 0.95, y: 6 }); return (t) => { g.userData.flap(t); g.scale.x = (h.f || 1) * s * 0.95; g.rotation.z = (h.f || 1) * Math.sin(t * 2) * 0.12; }; };

// ---------- the actor models ----------
function cove3Kitefish(K, a) {
  // z -64: the Kitefish hovers just behind the walking lane. At z 0 its gondola hung across the lane at head height,
  // so walking up to it put the player's head inside the gondola.
  const T3 = K.T, root = K.group({ dynamic: true, z: -64 }), s = 0.95; root.scale.setScalar(s);
  let tail;
  K.into(root, () => {
    const stripes = M3.canvasTex('c3kite', 64, 256, (c, w, h) => { for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? '#ff8a5b' : '#ffd25a'; c.fillRect(0, i * h / 9, w, h / 9 + 1); } });
    const body = new T3.Mesh(M3.geo('sph32', () => new T3.SphereGeometry(1, 32, 20)), M3.std('#ffffff', { map: stripes, rough: 0.55 }));
    body.rotation.z = Math.PI / 2; body.scale.set(46, 92, 52); body.position.set(0, 100, 0); body.castShadow = true; K.add(body);
    K.sphere({ x: 62, y: -108, z: 34, r: 12, col: '#ffffff', rough: 0.2 }); K.sphere({ x: 66, y: -107, z: 44, r: 5.5, col: '#141420' });
    K.extrude({ pts: [[-10, -140], [10, -172], [44, -140]], d: 6, col: C3.teal, bevel: 2 });
    K.extrude({ pts: [[10, -62], [30, -40], [46, -66]], d: 6, z: 30, col: C3.teal, bevel: 2 });
    tail = K.group({ x: -86, y: -100, dynamic: true });
    K.into(tail, () => { K.extrude({ pts: [[0, 0], [-34, -38], [-24, 0], [-34, 38]], d: 8, col: '#ff8a5b', bevel: 2 }); for (let i = 0; i < 3; i++) K.box({ x: -50, y: -4 + i * 8 + 4, z: -6 + i * 6, w: 70, h: 3, d: 2, col: ['#ff8a5b', '#ffd25a', C3.teal][i] }); });
    for (const [x, z] of [[-40, 20], [20, 20], [-40, -20], [20, -20]]) { const r = K.cyl({ x: x * 0.9, y: -20, z: z * 0.8, r: 1.2, h: 42, col: '#3a2a20' }); r.rotation.z = x < 0 ? -0.08 : 0.08; }
    K.box({ x: 0, y: 0, w: 96, h: 24, d: 56, col: C3.wood, tex: 'planks', tile: 30, r: 8 });
    K.box({ x: 0, y: -20, w: 108, h: 7, d: 64, col: C3.woodL, r: 3 });
  });
  M3.bake(root); M3.bake(tail);
  return (t) => { root.position.y = -Math.sin(t * 1.6) * 5; root.rotation.z = Math.sin(t * 1.1) * 0.025; tail.rotation.y = Math.sin(t * 3) * 0.35; };
}
function cove3Cat(K, x, y, z, col = '#e8903a') {
  cove3Blobs(K, [{ x, y: y - 8, z, r: 14, sx: 1.2, sy: 0.6 }, { x: x - 13, y: y - 13, z: z + 2, r: 7.5 }], col, { ico: 2, rough: 0.8 });
  // ears sit ON the head (its top is at y - 20.5): a cone's y is its base, so the base goes just inside the head
  for (const k of [-1, 1]) K.cone({ x: x - 13 + k * 4, y: y - 18, z: z + 2, r: 3, h: 7, col });
  const tail = K.group({ x: x + 14, y: y - 8, z, dynamic: true });
  K.into(tail, () => { const c = K.cyl({ x: 6, y: 0, r: 2.2, h: 16, col }); c.rotation.z = -1.0; c.position.set(6, 4, 0); });
  K.anim((t) => { tail.rotation.z = Math.sin(t * 1.7) * 0.5 + Math.sin(t * 4.3) * 0.15; });
}

// ============================================================
// HARBOR DOCK
// ============================================================
(() => {
  const sc = SCENES.cove_dock;
  sc.floorZ = [-380, 150];
  // the barrel stack is the first step; the office roof is a real roof deck
  sc.plats[0].model3d = (K) => {
    // the stack stands behind the walking lane (front edge at z -9), so people pass in front of it and are not swallowed
    for (const [bx, by, bz, col] of [[16, 88, -67, '#a86b3c'], [56, 88, -67, '#9a6236'], [16, 88, -31, '#9a6236'], [56, 88, -31, '#a86b3c'], [16, 44, -49, '#9a6236'], [56, 44, -49, '#a86b3c']]) K.barrel({ x: bx, y: by, z: bz, s: 0.85, col });
  };
  sc.plats[1].model3d = (K) => {
    K.box({ x: 115, y: 14, z: -88, w: 252, h: 14, d: 256, col: '#e9e2cf', tex: 'planks', tile: 60 });
    K.box({ x: 115, y: 20, z: -88, w: 258, h: 8, d: 262, col: C3.blue, r: 2 });
    for (let x = 4; x <= 226; x += 22) K.box({ x, y: 0, z: -206, w: 5, h: 30, d: 5, col: C3.white });
    K.box({ x: 115, y: -30, z: -206, w: 232, h: 5, d: 6, col: C3.white, r: 1 });
    // stovepipe with smoke
    K.cyl({ x: 14, y: 0, z: -150, r: 6, h: 40, col: C3.iron, metal: 0.5, rough: 0.5 }); K.cyl({ x: 14, y: -40, z: -150, r: 10, h: 6, col: C3.slate });
    K.motes({ x1: 4, x2: 24, y1: -260, y2: -50, z1: -160, z2: -140, n: 14, kind: 'rise', col: '#e8e4f0', size: 26, opacity: 0.45, add: false });
    // flagpole with a string of pennants down to the rail
    K.flag({ x: 214, y: 0, z: -150, h: 112, w: 46, fh: 26, col: C3.red });
    K.bunting({ x1: 162, y1: -30, x2: 212, y2: -104, z: -150, n: 6, sag: 6 });
  };
  sc.set3d = function (K) {
    const tide = coveTide();
    cove3Sky(K, { w: this.w, sunX: 820 });
    cove3Far(K, { w: this.w, flats: !tide, lighthouse: [3600, 640, -3600, 1.6] });
    // the harbor basin: mud and stranded boats, or water and floating ones
    if (tide) K.water({ x1: -3000, x2: 5200, y: 506, z1: -2700, z2: 700, col: '#3a9ad0', amp: 4 });
    else cove3Mud(K, { x1: -3000, x2: 5200, y: 545, z1: -2700, z2: 700, n: 26, col: '#5c4a36' });
    COVE_BOATS.forEach(([x, col, tl, nm], i) => {
      const zz = -720 - i * 230;
      const b = K.boat({ x: x + 60, y: tide ? 506 : 548, z: zz, w: 220, col, cabin: i === 1 ? C3.cream : null, bob: tide, mastH: 150 + i * 20, d: 74 });
      if (!tide) { b.rotation.z = tl * 0.9; b.rotation.x = 0.06; }
      K.picture({ parent: b, x: 10, y: -2, z: 47, w: 110, h: 20, alpha: true, key: 'c3boat' + nm, draw(c, w, h) { c.font = '800 15px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff8ea'; c.fillText(nm, w / 2, h / 2 + 1); } });
    });
    // mooring piles, a breakwater with a beacon, a far town with its clocktower
    for (let i = 0; i < 14; i++) { const x = -600 + i * 260 + cove3H(i) * 80, z = -560 - cove3H(i * 3) * 900; K.cyl({ x, y: 560, z, r: 9, h: 90 + cove3H(i * 7) * 50, col: '#6a4a32', tex: 'bark' }); }
    K.box({ x: 600, y: 560, z: -1750, w: 2600, h: 70, d: 90, col: '#a8a2b0', tex: 'stone', tile: 60 });
    for (let i = 0; i < 26; i++) K.rock({ x: -650 + i * 100, y: 500, z: -1700 + (i % 2) * 40, s: 1.2, col: '#9a96a8' });
    K.cyl({ x: 1880, y: 490, z: -1750, r: 26, rt: 20, h: 90, col: C3.red }); K.cyl({ x: 1880, y: 400, z: -1750, r: 16, h: 24, col: '#fff2b0', glow: 1.6 });
    K.hills({ x1: 2000, x2: 6000, z: -1900, y: 470, h: 120, amp: 40, col: '#a7c98a', seed: 9, freq: 2 });
    cove3Tower(K, { x: 2500, y: 330, z: -1950, s: 0.75, live: false, noBell: coveBellDown() || !F('cove_hook') && coveV3() });
    if (coveV3()) cove3DockHook(K);
    for (let k = 0; k < 9; k++) cove3Home(K, { x: 2450 + k * 190 + (k > 3 ? 200 : 0), y: 330 + Math.sin(k) * 10, z: -1900 - (k % 2) * 80, w: 150, h: 110, d: 110, wall: [C3.pink, C3.mint, C3.butter, C3.lilac][k % 4], roof: [C3.red, '#4a7bd8', C3.green, C3.purple][(k + 1) % 4], wins: 2, gable: k % 2 === 1 });
    // harbor wall and stone quay to the left, under the Kitefish
    cove3FloorExt(K, this, { only: 'left', ground: 'cobble' });
    K.box({ x: -560, y: 600, w: 1420, h: 280, d: 520, z: -680, col: C3.stone, tex: 'stone', tile: 90 });
    K.box({ x: -560, y: 322, w: 1430, h: 14, d: 530, z: -680, col: '#ddd2bc', r: 3 });
    K.grass({ x1: -1200, x2: 140, y: 322, z1: -500, z2: -430, n: 120, col: '#5aa357' });
    cove3Plant(K, 40, 322, -480, '#fff8ea', '#c9714a', 1.3); cove3Plant(K, 110, 322, -500, C3.yellow, '#8a5a35', 1.2);
    K.torus({ x: 104, y: 378, z: -418, r: 9, t: 2.5, col: C3.iron, metal: 0.6 });
    for (let i = 0; i < 3; i++) K.house({ x: -900 + i * 260, y: 322, z: -780, w: 200, h: 150, d: 160, col: [C3.butter, C3.mint, C3.pink][i], roofCol: [C3.red, C3.blue, C3.green][i], windows: [[-50, 60], [50, 60]], chimney: i % 2 ? 1 : -1 });
    // the deck continues into Market Row
    K.box({ x: 2900, y: 482, w: 1400, h: 22, d: 530, z: -115, col: '#bf8658', tex: 'planks', tile: 110 });
    // ---- welcome arch
    for (const px of [307, 453]) {
      K.box({ x: px, y: 460, z: -95, w: 16, h: 232, d: 16, col: '#8a6040', tex: 'planks', tile: 40, r: 3 });
      K.box({ x: px, y: 460, z: -95, w: 24, h: 12, d: 24, col: '#6a4428', r: 3 });
      for (let i = 0; i < 6; i++) K.torus({ x: px, y: 300 + i * 7, z: -95, r: 10, t: 2.4, col: '#d9b27a', rx: Math.PI / 2, seg: 14 });
      const lx = px + (px < 400 ? 18 : -18); K.box({ x: (px + lx) / 2, y: 262, z: -95, w: 20, h: 3, d: 3, col: C3.slate }); cove3Lantern(K, lx, 292, -95, false, 0.9);
    }
    const arch = []; for (let i = 0; i <= 16; i++) { const u = i / 16; arch.push([lerp(286, 474, u), 238 - Math.sin(u * Math.PI) * 44]); } for (let i = 16; i >= 0; i--) { const u = i / 16; arch.push([lerp(286, 474, u), 268 - Math.sin(u * Math.PI) * 44]); }
    K.extrude({ pts: arch, d: 14, z: -95, col: '#f6e6c4', bevel: 2 });
    // the name follows the curve of the arch, letter by letter, so the whole of it fits on the board
    K.picture({ x: 380, y: 231, z: -85, w: 188, h: 78, alpha: true, key: 'c3arch2', res: 4, draw(c, w, h) {
      const txt = 'TIDEWHISTLE COVE', mid = (x) => 61 - Math.sin(x / w * Math.PI) * 44;   // middle of the board, in picture coords
      c.font = '800 14.5px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = C3.blue;
      const pts = [[0, mid(0), 0]]; for (let i = 1; i <= 188; i++) { const x = i * w / 188, y = mid(x), p = pts[i - 1]; pts.push([x, y, p[2] + Math.hypot(x - p[0], y - p[1])]); }
      const at = (s) => { let i = 1; while (i < 188 && pts[i][2] < s) i++; const a = pts[i - 1], b = pts[i], u = (s - a[2]) / (b[2] - a[2] || 1); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
      const ws = [...txt].map((ch) => c.measureText(ch).width + 0.8), tot = ws.reduce((a, b) => a + b, 0); let s = (pts[188][2] - tot) / 2;
      [...txt].forEach((ch, i) => { const [x, y, a] = at(s + ws[i] / 2); c.save(); c.translate(x, y); c.rotate(a); c.fillText(ch, 0, 1); c.restore(); s += ws[i]; });
    } });
    K.bunting({ x1: 312, y1: 268, x2: 448, y2: 268, z: -96, n: 5, sag: 14 });
    cove3GullSit(K, 382, 194, -95, 0.62);
    cove3Coil(K, 494, 460, -40, 17); cove3Buoy(K, 506, 392, -40);
    // ---- harbormaster's office (roof = the platform)
    K.box({ x: 715, y: 460, z: -125, w: 230, h: 198, d: 170, col: C3.mint, tex: 'planks', tile: 56 });
    for (const px of [604, 826]) K.box({ x: px, y: 460, z: -40, w: 12, h: 198, d: 12, col: C3.white, r: 2 });
    K.box({ x: 715, y: 460, z: -122, w: 240, h: 16, d: 180, col: C3.stoneD, tex: 'stone', tile: 50 });
    // the name board hangs on the front edge of the roof: on the wall under the eave its top half was hidden
    K.sign({ x: 715, y: 286, z: 47, w: 150, h: 24, text: 'HARBORMASTER', col: C3.cream, ink: C3.blue, d: 6 });
    K.window({ x: 647, y: 348, z: -38, w: 46, h: 40, shutters: C3.blue, box: true });
    K.box({ x: 727, y: 460, z: -37, w: 66, h: 96, d: 8, col: C3.white, r: 3 });
    K.box({ x: 727, y: 460, z: -34, w: 54, h: 90, d: 8, col: C3.blue, tex: 'planks', tile: 40, r: 4 });
    K.torus({ x: 727, y: 400, z: -29, r: 9, t: 3, col: C3.brass, metal: 0.8, rough: 0.3 }); K.cyl({ x: 727, y: 400, z: -30, r: 8, h: 2, col: '#a9dcf2', rough: 0.1, rx: Math.PI / 2 });
    K.sphere({ x: 744, y: 412, z: -28, r: 3.5, col: C3.brass, metal: 0.8, rough: 0.3 });
    cove3Lantern(K, 760, 352, -32, false, 0.8);
    // the tide board
    K.box({ x: 793, y: 378, z: -38, w: 56, h: 80, d: 6, col: '#8a6040', r: 3 });
    K.picture({ x: 793, y: 338, z: -34, w: 46, h: 70, key: 'c3tide' + (tide ? 1 : 0), res: 4, draw(c, w, h) { c.fillStyle = '#26283a'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = '700 9px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('HIGH', w / 2, 18); c.fillText(tide ? '12:00' : '???', w / 2, 30); c.fillText('LOW', w / 2, 48); c.fillText(tide ? '6:00' : 'ALWAYS', w / 2, 60); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(6, 37, w - 12, 1); } });
    K.box({ x: 781, y: 394, z: -36, w: 22, h: 3, d: 14, col: C3.slate });
    K.lathe({ x: 781, y: 398, z: -26, pts: [[2, 0], [6, 3], [8, 12], [12, 20], [13, 22], [0, 22]], col: C3.brass, metal: 0.85, rough: 0.3 });
    // bench and a crate of bottles
    K.box({ x: 649, y: 431, z: -18, w: 74, h: 7, d: 24, col: '#8a5a35', tex: 'planks', tile: 40, r: 2 });
    K.box({ x: 649, y: 412, z: -28, w: 74, h: 6, d: 4, col: '#8a5a35', r: 2 });
    for (const lx of [619, 679]) K.box({ x: lx, y: 460, z: -18, w: 6, h: 29, d: 20, col: '#6a4428' });
    cove3Crate(K, 668, 424, -18, 30, 22);   // on the bench: on the deck at z 14 it stood in the walking lane
    for (let i = 0; i < 4; i++) K.cyl({ x: 658 + i * 7, y: 404, z: -18 + (i % 2) * 6 - 3, r: 2.8, h: 16, col: ['#6fb06a', '#62c6c9', '#6fb06a', '#a9dcf2'][i], rough: 0.15, opacity: 0.85 });
    // life ring post and the drying net
    K.box({ x: 852, y: 460, z: -30, w: 8, h: 94, d: 8, col: '#8a6040', tex: 'planks' }); cove3LifeRing(K, 852, 392, -24, 14);
    for (const px of [872, 1008]) K.box({ x: px, y: 460, z: -60, w: 8, h: 174, d: 8, col: '#8a6040', tex: 'planks' });
    K.cyl({ x: 940, y: 300, z: -60, r: 3, h: 150, col: '#b07a48', rz: Math.PI / 2 }).position.y = -300;
    K.picture({ x: 940, y: 350, z: -58, w: 130, h: 100, alpha: true, key: 'c3net', draw(c, w, h) { c.strokeStyle = 'rgba(60,50,70,.75)'; c.lineWidth = 1.3; for (let x = 0; x <= w; x += 10) { c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + 5, h * 0.5, x + 2, h - 4); c.stroke(); } for (let y = 2; y < h; y += 10) { c.beginPath(); c.moveTo(0, y); c.quadraticCurveTo(w / 2, y + 10 + y * 0.06, w, y); c.stroke(); } } });
    for (let i = 0; i < 6; i++) K.sphere({ x: 885 + i * 22, y: 398 + Math.sin(i) * 3, z: -55, r: 5, sy: 0.7, col: [C3.yellow, C3.red, C3.white][i % 3] });
    // ---- the tide gauge, standing in the harbor at the deck's back edge
    K.box({ x: 1245, y: 560, z: -396, w: 18, h: 440, d: 18, col: C3.white, r: 3 });
    for (let y = 130; y < 520; y += 40) K.box({ x: 1245, y: y + 20, z: -396, w: 19, h: 20, d: 19, col: C3.red });
    K.box({ x: 1245, y: 200, z: -396, w: 20, h: 14, d: 20, col: '#5f9a5a', rough: 1 });
    K.picture({ x: 1292, y: 182, z: -386, w: 100, h: 18, alpha: true, key: 'c3normal', res: 3, draw(c, w, h) { c.fillStyle = '#2a2a3a'; c.font = '800 12px Nunito, sans-serif'; c.textBaseline = 'middle'; c.fillText('NORMAL TIDE', 2, h / 2); } });
    K.box({ x: 1290, y: 188, z: -392, w: 100, h: 3, d: 3, col: '#2a2a3a' });
    if (!tide) K.picture({ x: 1310, y: 505, z: -386, w: 110, h: 18, alpha: true, key: 'c3today', res: 3, draw(c, w, h) { c.fillStyle = '#2a2a3a'; c.font = '800 12px Nunito, sans-serif'; c.textBaseline = 'middle'; c.fillText('TODAY ↓↓↓', 2, h / 2); } });
    cove3GullSit(K, 1245, 120, -396, 0.6, -1);
    // ---- the long deck: lamps, pots, bollards, oars, crates, the fish rack, signs
    K.lamp({ x: 1120, y: 460, z: -150, h: 150, light: false, glass: '#ffe9b0' }); K.lamp({ x: 1560, y: 460, z: -150, h: 150, light: false, glass: '#ffe9b0' });
    cove3GullSit(K, 1560, 286, -150, 0.5);
    cove3Buoy(K, 1108, 372, -140, C3.red, 0.8); cove3Buoy(K, 1132, 380, -140, C3.yellow, 0.8);
    cove3LobsterPot(K, 1150, 460, -60); cove3LobsterPot(K, 1196, 460, -40, 40, 26); cove3LobsterPot(K, 1172, 432, -50, 42, 26);
    for (const x of [1060, 1460, 1760, 2060]) cove3Bollard(K, x, 460, 112);
    K.rope({ pts: [[1460, 444, 112], [1610, 458, 116], [1760, 444, 112]], r: 2.6 });
    cove3GullSit(K, 2060, 432, 112, 0.55, -1);
    for (const [ox, rot] of [[1486, -0.12], [1500, -0.05]]) { const g = K.group({ x: ox, y: 460, z: -90 }); g.rotation.z = -rot; K.into(g, () => { K.cyl({ x: 0, y: 0, r: 2.6, h: 120, col: C3.woodL }); K.box({ x: 0, y: -94, w: 14, h: 36, d: 3, col: C3.red, r: 3 }); }); }
    K.barrel({ x: 1592, y: 460, z: -80, s: 0.8, col: '#8a5a35' });
    for (let i = 0; i < 3; i++) { const r = K.cyl({ x: 1596 + i * 8, y: 418, z: -80, r: 1.3, h: 100, col: '#5a3a22' }); r.rotation.z = -0.1 + i * 0.12; }
    K.box({ x: 1789, y: 460, z: -44, w: 34, h: 20, d: 22, col: C3.green, r: 3 }); K.box({ x: 1789, y: 440, z: -44, w: 14, h: 6, d: 4, col: C3.slate });
    cove3Crate(K, 1843, 460, -70, 46, 46, '#b9824e', 'FISH'); cove3Crate(K, 1888, 460, -60, 40, 40, '#b0784a', 'ICE'); cove3Crate(K, 1858, 414, -66, 36, 36);
    K.box({ x: 1858, y: 380, z: -66, w: 50, h: 4, d: 44, col: '#62a0a0', r: 2 });
    cove3Cat(K, 1868, 378, -66);
    for (const px of [1952, 2056]) K.box({ x: px, y: 460, z: -110, w: 6, h: 82, d: 6, col: '#8a6040' });
    K.box({ x: 2004, y: 380, z: -110, w: 116, h: 6, d: 6, col: '#a0623d' });
    const fish = K.group({ x: 0, y: 0, z: -110, dynamic: true }), fl = [];
    K.into(fish, () => { for (let i = 0; i < 5; i++) { const fg = K.group({ x: 1966 + i * 18, y: 384, dynamic: true }); K.into(fg, () => { K.sphere({ x: 0, y: 20, r: 7, sx: 0.8, sy: 2, sz: 0.5, col: ['#9fb8d0', '#ff8a5b', '#c9d6ea'][i % 3], rough: 0.3, metal: 0.3 }); K.cone({ x: 0, y: 6, r: 5, h: 8, col: ['#9fb8d0', '#ff8a5b', '#c9d6ea'][i % 3] }); }); fl.push(fg); } });
    K.anim((t) => fl.forEach((f, i) => { f.rotation.z = Math.sin(t * 1.6 + i) * 0.1; }));
    cove3Sign(K, 1420, 460, -40, tide ? 'Flats: flooded!' : 'Mud Flats ↓', { postH: 64 });
    cove3Sign(K, 2140, 460, -40, 'Market Row →', { postH: 64 });
    K.barrel({ x: 2166, y: 460, z: -120, s: 0.75, col: '#8a5a35' }); cove3Plant(K, 2170, 420, -120, '#ff8fb8', '#8a5a35', 1.1);
    // the hatch and ladder down to the flats
    K.box({ x: 1350, y: 461, z: -10, w: 60, h: 2, d: 56, col: '#1a1018', cast: false });
    K.box({ x: 1350, y: 460, z: -10, w: 68, h: 4, d: 64, col: '#7a4e32', r: 1 });
    if (!tide) for (const k of [-14, 14]) { K.cyl({ x: 1350 + k, y: 466, z: -10, r: 3, h: 62, col: '#c98a5a' }); K.sphere({ x: 1350 + k, y: 402, z: -10, r: 4, col: '#c98a5a' }); }
    for (const x of [240, 860, 1290, 1900]) K.box({ x, y: 460, z: 128, w: 24, h: 6, d: 10, col: C3.iron, r: 2 });
    // foreground mooring posts and sagging rope (bottom of the frame only)
    for (let i = -1; i < 5; i++) { const x = i * 760 + 380; K.cyl({ x, y: 760, z: 300, r: 22, h: 330, col: '#6a4428', tex: 'bark' }); K.cyl({ x, y: 430, z: 300, r: 24, h: 6, col: '#8a5a35' }); for (const yy of [452, 466]) K.torus({ x, y: yy, z: 300, r: 23, t: 3, col: '#d9b27a', rx: Math.PI / 2, seg: 18 }); K.rope({ pts: [[x, 470, 300], [x + 380, 500, 300], [x + 760, 470, 300]], r: 4 }); }
    // sky life
    for (let i = 0; i < 3; i++) { const g = cove3GullFly(K, { x: 0, y: 0, z: -600 - i * 300, s: 0.9 }); const ph = i * 2.1; K.anim((t) => { g.userData.flap(t + ph); g.position.set(800 + i * 500 + Math.sin(t * 0.2 + ph) * 700, -(90 + i * 40 + Math.sin(t * 0.7 + ph) * 25), -600 - i * 300); g.rotation.y = Math.cos(t * 0.2 + ph) > 0 ? 0 : Math.PI; }); }
    K.motes({ x1: -200, x2: 2400, y1: 150, y2: 450, z1: -300, z2: 120, n: 40, col: '#fff2c8', size: 5, opacity: 0.5 });
  };
  // the Kitefish is a real 3D balloon fish
  sc.actors[0].model3d = (K, a) => cove3Kitefish(K, a);
})();

// ---------- architecture ----------
// a hip / mansard roof whose FRONT slope faces the camera. x1..x2 eave span, y eave (game), z1 back..z2 front, h rise.
function cove3HipRoof(K, o) {
  const T3 = K.T, y0 = -o.y, y1 = -(o.y - o.h), zc = (o.z1 + o.z2) / 2, ins = o.inset ?? o.h * 0.85, rd = o.ridgeD ?? 0, tile = o.tile || 70;
  const b = [[o.x1, y0, o.z2], [o.x2, y0, o.z2], [o.x2, y0, o.z1], [o.x1, y0, o.z1]];
  const t = [[o.x1 + ins, y1, zc + rd], [o.x2 - ins, y1, zc + rd], [o.x2 - ins, y1, zc - rd], [o.x1 + ins, y1, zc - rd]];
  const faces = [[b[0], b[1], t[1], t[0], 'xy'], [b[1], b[2], t[2], t[1], 'zy'], [b[2], b[3], t[3], t[2], 'xy'], [b[3], b[0], t[0], t[3], 'zy'], [t[0], t[1], t[2], t[3], 'xz']];
  const cx = (o.x1 + o.x2) / 2, cy = (y0 + y1) / 2 - 1, pos = [], uv = [];
  const V3 = (p) => new T3.Vector3(...p);
  for (const [a, bq, c, d, pl] of faces) {
    for (const tri of [[a, bq, c], [a, c, d]]) {
      const [p, q, r] = tri.map(V3), n = q.clone().sub(p).cross(r.clone().sub(p)); if (n.lengthSq() < 1e-6) continue;
      const mid = p.clone().add(q).add(r).multiplyScalar(1 / 3), out = mid.clone().sub(new T3.Vector3(cx, cy, zc));
      const ordered = n.dot(out) < 0 ? [p, r, q] : [p, q, r];
      for (const v of ordered) { pos.push(v.x, v.y, v.z); uv.push(pl === 'zy' ? v.z / tile : v.x / tile, pl === 'xz' ? v.z / tile : (v.y + (pl === 'xy' ? v.z * 0.4 : 0)) / tile); }
    }
  }
  const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T3.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
  const m = new T3.Mesh(g, M3.std(o.col || C3.red, { tex: o.tex || 'shingle', rough: 0.8 })); m.castShadow = m.receiveShadow = true;
  return K.add(m, { parent: o.parent });
}
// a storybook townhouse. x centre, y ground, z = FRONT face, w, h, d
function cove3Home(K, o) {
  const d = o.d || 150, zc = o.z - d / 2, w = o.w, h = o.h, x = o.x, y = o.y, rh = o.roofH ?? Math.min(90, w * 0.36);
  const trimC = o.trim || C3.cream;
  K.box({ x, y, z: zc, w, h, d, col: o.wall, tex: o.tex || 'planks', tile: o.tile || 50 });
  K.box({ x, y, z: zc, w: w + 6, h: 14, d: d + 6, col: '#b8ac98', tex: 'stone', tile: 40 });
  for (const k of [-1, 1]) K.box({ x: x + k * (w / 2 - 3), y, z: o.z, w: 9, h, d: 6, col: trimC });
  K.box({ x, y: y - h + 9, z: zc, w: w + 12, h: 9, d: d + 12, col: trimC });
  if (o.gable) {
    K.roof({ x, y: y - h, w: w + 6, h: rh, d: d + 8, z: zc, col: o.roof, over: 16 });
    K.box({ x, y: y - h + 2, z: o.z + 14, w: w + 40, h: 6, d: 6, col: trimC });
  } else cove3HipRoof(K, { x1: x - w / 2 - 16, x2: x + w / 2 + 16, y: y - h, z1: zc - d / 2 - 14, z2: o.z + 18, h: rh, col: o.roof, inset: o.inset ?? rh * 0.8 });
  if (o.chimney != null) { const cx = x + o.chimney * w * 0.3, top = y - h - rh * 0.95, cz = zc - d * 0.1; K.box({ x: cx, y: y - h + 10, z: cz, w: 26, h: y - h + 10 - top, d: 26, col: '#b9644e', tex: 'brick', tile: 40 }); K.box({ x: cx, y: top, z: cz, w: 32, h: 7, d: 32, col: '#8a4a3a' }); if (o.smoke) K.motes({ x1: cx - 8, x2: cx + 8, y1: top - 260, y2: top - 10, z1: cz - 6, z2: cz + 6, n: 10, kind: 'rise', col: '#ece8f2', size: 30, opacity: 0.35, add: false }); }
  const wins = o.wins ?? 2, rows = o.rows || 1, ww = o.ww || 32, wh = o.wh || 36;
  for (let r = 0; r < rows; r++) for (let i = 0; i < wins; i++) {
    const wx = x - w / 2 + (w / (wins + 1)) * (i + 1), wb = y - h + 22 + r * (wh + 30) + wh + 10;
    if (o.door != null && r === rows - 1 && Math.abs(wx - (x + (o.door || 0))) < 40) continue;
    const k = cove3H(x * 0.13 + i * 3 + r * 7);
    K.window({ x: wx, y: wb, z: o.z + 2, w: ww, h: wh, lit: o.lit && k > 0.3, shutters: k > 0.45 ? (o.shutter || M3.col(o.roof).clone().multiplyScalar(0.85).getStyle()) : null, box: k > 0.35, frame: trimC });
  }
  if (o.door != null) {
    const dx = x + (o.door || 0), dw = o.doorW || 44, dh = o.doorH || 74;
    K.box({ x: dx, y, z: o.z + 2, w: dw + 12, h: dh + 8, d: 6, col: trimC, r: 2 });
    K.box({ x: dx, y, z: o.z + 4, w: dw, h: dh, d: 6, col: o.doorCol || M3.col(o.roof).clone().multiplyScalar(0.8).getStyle(), tex: 'planks', tile: 30, r: 3 });
    K.sphere({ x: dx + dw * 0.3, y: y - dh * 0.48, z: o.z + 9, r: 3, col: C3.brass, metal: 0.8, rough: 0.3 });
    K.box({ x: dx, y: y + 2, z: o.z + 10, w: dw + 20, h: 6, d: 22, col: '#cfc4ae', r: 2 });
  }
  if (o.attic) { const ay = y - h - rh * 0.42; K.torus({ x, y: ay, z: o.z + 6, r: rh * 0.16, t: 3, col: trimC }); K.cyl({ x, y: ay, z: o.z + 5, r: rh * 0.15, h: 2, col: o.lit ? '#ffd98a' : '#7cc0e4', glow: o.lit ? 1.5 : 0, rough: 0.15, rx: Math.PI / 2 }).position.y = -ay; }
}
// clocktower (Tidewhistle's landmark). x centre, y ground, z front face, s scale
function cove3Tower(K, o) {
  const s = o.s || 1, g = K.group({ x: o.x, y: o.y, z: o.z, s }), w = 280, h = 560, d = 240, cy = -h + w * 1.18, cr = 95;
  let hands = null, bell = null;
  K.into(g, () => {
    K.box({ x: 0, y: 0, z: -d / 2, w, h, d, col: '#e3d3b4', tex: 'stone', tile: 80 });
    for (const k of [-1, 1]) { K.box({ x: k * (w / 2 - 4), y: 0, z: -d / 2 + 4, w: 40, h, d: d + 14, col: '#cdbb97', tex: 'stone', tile: 50 }); for (let yy = 0; yy > -h; yy -= 60) K.box({ x: k * (w / 2 - 4), y: yy, z: -d / 2 + 4, w: 46, h: 26, d: d + 20, col: '#d6c6a4', r: 3 }); }
    for (const yy of [-h + w * 0.74, cy + w * 0.5]) K.box({ x: 0, y: yy + 18, z: -d / 2, w: w * 1.18, h: 18, d: d + 30, col: '#b9a27a', r: 3 });
    // belfry and its bell
    K.box({ x: 0, y: -h + w * 0.62, z: 4, w: w * 0.62, h: w * 0.52, d: 10, col: '#cdbb97', r: 4 });
    K.box({ x: 0, y: -h + w * 0.6, z: 8, w: w * 0.5, h: w * 0.46, d: 6, col: '#2e2440' });
    bell = K.group({ x: 0, y: -h + w * 0.16, z: 14, dynamic: !!o.live }); bell.visible = !o.noBell;
    K.into(bell, () => { K.lathe({ pts: [[0, 0], [8, 0], [26, 14], [34, 44], [44, 60], [0, 60]], col: C3.brass, metal: 0.85, rough: 0.3, seg: 20 }).position.y = 0; K.sphere({ x: 0, y: 64, r: 8, col: '#b8822a', metal: 0.8 }); });
    // the clock
    K.cyl({ x: 0, y: cy, z: 4, r: cr * 1.3, h: 14, col: '#d8c6a0', rx: Math.PI / 2, seg: 40 }).position.set(0, -cy, 6);
    K.torus({ x: 0, y: cy, z: 14, r: cr + 4, t: 7, col: C3.brass, metal: 0.85, rough: 0.28, seg: 48 });
    K.picture({ x: 0, y: cy, z: 14, w: cr * 2, h: cr * 2, alpha: true, key: 'c3clockface', res: 3, draw(c, w2, h2) { const r = w2 / 2; c.translate(r, r); c.fillStyle = '#fbf3df'; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.strokeStyle = 'rgba(160,130,80,.5)'; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, r * 0.78, 0, TAU); c.stroke(); c.fillStyle = '#2a2030'; c.font = `800 ${r * 0.22}px Sniglet, Nunito, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; ['XII', 'III', 'VI', 'IX'].forEach((n, i) => { const a = i * TAU / 4; c.fillText(n, Math.sin(a) * r * 0.72, -Math.cos(a) * r * 0.72); }); for (let i = 0; i < 12; i++) { if (i % 3 === 0) continue; const a = i * TAU / 12; c.beginPath(); c.arc(Math.sin(a) * r * 0.74, -Math.cos(a) * r * 0.74, r * 0.04, 0, TAU); c.fill(); } } });
    hands = K.group({ x: 0, y: cy, z: 18, dynamic: !!o.live });
    K.into(hands, () => {
      const hr = K.group({ dynamic: true }), mn = K.group({ dynamic: true });
      K.into(hr, () => K.box({ x: 0, y: 0, w: 10, h: cr * 0.55, d: 4, col: '#2a2030', r: 2 }));
      K.into(mn, () => K.box({ x: 0, y: 0, z: 3, w: 7, h: cr * 0.82, d: 4, col: '#2a2030', r: 2 }));
      K.sphere({ x: 0, y: 0, z: 6, r: 8, col: C3.brass, metal: 0.8, rough: 0.3 });
      hands.userData.hr = hr; hands.userData.mn = mn;
    });
    // roof
    const top = -h; K.box({ x: 0, y: top + 4, z: -d / 2, w: w * 1.32, h: 12, d: d * 1.3, col: C3.cream });
    const rf = K.cyl({ x: 0, y: top, z: -d / 2, rt: 0, rb: w * 0.86, h: w * 1.05, seg: 4, col: C3.red, tex: 'shingle', flat: true }); rf.rotation.y = Math.PI / 4;
    K.cyl({ x: 0, y: top - w * 1.05, z: -d / 2, r: 3, h: 70, col: C3.iron }); K.sphere({ x: 0, y: top - w * 1.07, z: -d / 2, r: 10, col: C3.brass, metal: 0.8, rough: 0.3 });
    if (o.door) {
      K.box({ x: 0, y: 0, z: 14, w: 184, h: 14, d: 44, col: '#d6ccb4', tex: 'stone', tile: 40, r: 2 });
      K.box({ x: 0, y: -12, z: 4, w: 96, h: 132, d: 10, col: '#cdbb97', r: 6 });
      const arch = []; for (let i = 0; i <= 12; i++) { const a = Math.PI + i * Math.PI / 12; arch.push([Math.cos(a) * 34, -112 + 34 + Math.sin(a) * 34]); } arch.push([34, -14], [-34, -14]);
      K.extrude({ pts: arch, d: 10, z: 10, col: '#7a3a2a', tex: 'planks', tile: 30 });
      for (const yy of [-70, -34]) for (const k of [-1, 1]) K.box({ x: k * 19, y: yy, z: 16, w: 26, h: 5, d: 3, col: C3.slate, metal: 0.5 });
      K.sign({ x: 0, y: -122, z: 6, w: 108, h: 24, text: 'TIDEWHISTLE', col: C3.cream, ink: '#2a2030', d: 5 });
      for (const k of [-1, 1]) cove3Lantern(K, k * 66, -100, 14, true, 1);
    }
    if (o.ivy) for (const k of [-1, 1]) { const pts = []; for (let i = 0; i <= 8; i++) pts.push([k * (w / 2 - 8) + Math.sin(i * 1.3) * 8, -i * 40, 8]); K.rope({ pts, r: 2.5, col: '#3f6f44' }); const lv = []; for (let i = 0; i < 26; i++) lv.push({ x: k * (w / 2 - 8) + (cove3H(i * k + 3) - 0.5) * 34, y: -i * 13 - 6, z: 10 + cove3H(i * 5) * 6, r: 5 + cove3H(i) * 6, sy: 0.6 }); cove3Blobs(K, lv, '#4a8a46', { ico: 1, tex: 'leaves' }); }
  });
  if (o.live) K.anim((t) => {
    const [ha, ma] = coveTide() ? coveClockAngles(t) : [0, 0];
    hands.userData.hr.rotation.z = -ha; hands.userData.mn.rotation.z = -ma;
    bell.rotation.z = coveTide() ? Math.sin(t * 2) * 0.25 : 0;
  });
  return g;
}
// striped awning that is a platform: top at local y 0, x 0..w
const cove3Awning = (c1, c2 = '#fff6e0') => (K, p) => {
  const w = p.w, tex = M3.canvasTex('c3awn' + c1 + c2, 256, 64, (c, cw, ch) => { const n = 8; for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? c2 : c1; c.fillRect(i * cw / n, 0, cw / n + 1, ch); } c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(0, 0, cw, 4); });
  tex.wrapS = K.T.RepeatWrapping; tex.repeat.set(Math.max(1, Math.round(w / 140)), 1);
  const m = new K.T.Mesh(new K.T.BoxGeometry(w + 8, 3, 124), M3.std('#ffffff', { map: tex, rough: 0.85 }));
  m.position.set(w / 2, 1, -8); m.rotation.x = 0.2; m.castShadow = m.receiveShadow = true; K.add(m);
  const n = Math.max(6, Math.round(w / 28));
  for (let i = 0; i < n; i++) K.sphere({ x: (i + 0.5) * (w + 8) / n - 4, y: 14, z: 54, r: (w + 8) / n / 2, sy: 0.7, sz: 0.25, col: i % 2 ? c2 : c1, ico: 1 });
  for (const x of [8, w - 8]) { const r = K.cyl({ x, y: 10, z: 0, r: 2, h: 120, col: C3.iron, metal: 0.5 }); r.rotation.x = Math.PI / 2 - 0.2; r.position.set(x, -4, -6); }
};
// a back terrace of houses on a stone retaining wall (market / square)
function cove3Terrace(K, o) {
  const { x1, x2 } = o, wallZ = o.wallZ ?? -520, ty = o.ty ?? 300;
  K.box({ x: (x1 + x2) / 2, y: 470, z: wallZ - 40, w: x2 - x1, h: 470 - ty, d: 80, col: '#d6ccb4', tex: 'stone', tile: 60 });
  K.box({ x: (x1 + x2) / 2, y: ty + 2, z: wallZ - 40, w: x2 - x1, h: 12, d: 90, col: '#e6dcc4', r: 3 });
  K.box({ x: (x1 + x2) / 2, y: ty + 40, z: wallZ - 80 - 700, w: x2 - x1, h: 40, d: 1400, col: '#9cc47e', tex: 'grass', tile: 120 });
  K.grass({ x1, x2, y: ty, z1: wallZ - 120, z2: wallZ - 82, n: Math.round((x2 - x1) / 7), col: '#6cb957' });
  for (let x = x1 + 40; x < x2; x += 36) K.box({ x, y: ty, z: wallZ - 30, w: 8, h: 30, d: 8, col: C3.white });
  K.box({ x: (x1 + x2) / 2, y: ty - 26, z: wallZ - 30, w: x2 - x1, h: 5, d: 6, col: C3.white });
  const pal = [C3.pink, C3.mint, C3.butter, C3.lilac, '#cfe8c0'], roofs = [C3.red, '#4a7bd8', C3.green, C3.purple, '#d9822b'];
  let x = x1 - 60, i = o.seed || 0;
  while (x < x2 + 60) {
    const w = 170 + cove3H(i * 3.3) * 70, h = 140 + cove3H(i * 5.1) * 50;
    cove3Home(K, { x: x + w / 2, y: ty, z: wallZ - 170 - cove3H(i * 2.7) * 60, w, h, d: 150, wall: pal[i % 5], roof: roofs[(i * 3) % 5], wins: w > 200 ? 3 : 2, rows: h > 165 ? 2 : 1, chimney: i % 2 ? 1 : -1, smoke: i % 3 === 0, gable: i % 3 === 2, door: i % 2 ? 0 : null, attic: i % 3 === 0 });
    x += w + 30 + cove3H(i * 7.7) * 40; i++;
  }
  // the hill behind, dotted with far cottages
  K.hills({ x1: x1 - 2600, x2: x2 + 2600, z: -2300, y: 470, h: 420, amp: 140, col: '#8fbf74', seed: 5, freq: 4 });
  for (let k = 0; k < 14; k++) { const hx = x1 - 900 + k * (x2 - x1 + 1800) / 14 + cove3H(k) * 60; cove3Home(K, { x: hx, y: 60 + cove3H(k * 3) * 60, z: -2100, w: 110, h: 80, d: 90, wall: pal[k % 5], roof: roofs[(k * 2) % 5], wins: 1, gable: k % 2 === 0 }); }
  for (let k = 0; k < 9; k++) K.tree({ x: x1 - 600 + k * (x2 - x1 + 1200) / 9, y: 150 + cove3H(k * 9) * 60, z: -1900 - cove3H(k) * 200, s: 1.3, col: '#5aa04a' });
}
ISLANDS.cove.env3d = { fog: ['#d8e2ea', 3600, 17000] };

// a tall rubber mud boot (Mudmasters!). x centre, y ground
function cove3Boot(K, x, y, z, s = 1, col = '#4fb06a', ry = 0) {
  const g = K.group({ x, y, z, s, ry });
  K.into(g, () => {
    K.cyl({ x: 0, y: -6, r: 13, rt: 15, h: 52, col, rough: 0.35, seg: 16 });
    K.box({ x: 9, y: 0, w: 40, h: 16, d: 24, col, rough: 0.35, r: 7 });
    K.box({ x: 7, y: 1, w: 44, h: 5, d: 26, col: '#2a2a2a', r: 2 });
    K.torus({ x: 0, y: -58, r: 15, t: 3, col: M3.col(col).clone().multiplyScalar(0.75).getStyle(), rx: Math.PI / 2, seg: 16 });
  });
  return g;
}
function cove3Bench(K, x, y, z, w = 70, col = '#8a5a3a') { K.box({ x, y: y - 30, z, w, h: 7, d: 24, col, tex: 'planks', tile: 40, r: 2 }); K.box({ x, y: y - 50, z: z - 11, w, h: 7, d: 4, col, r: 2 }); for (const k of [-1, 1]) K.box({ x: x + k * (w / 2 - 6), y, z, w: 6, h: 30, d: 22, col: C3.slate, metal: 0.4 }); }
function cove3StringLights(K, x1, y1, x2, y2, z, sag = 28, n = 9) {
  K.rope({ pts: [[x1, y1, z], [(x1 + x2) / 2, (y1 + y2) / 2 + sag, z], [x2, y2, z]], r: 1.2, col: C3.slate });
  for (let i = 1; i < n + 1; i++) { const u = i / (n + 1), x = lerp(x1, x2, u), y = lerp(y1, y2, u) + sag * 4 * u * (1 - u) * 0.98 + 7; K.sphere({ x, y, z, r: 4.5, col: ['#ffe9a0', '#ffb0c8', '#bfe9ff'][i % 3], glow: 2.2, cast: false }); }
}
function cove3Fore(K, sc, kinds, step = 620, x0 = 300, col) {
  // low clutter on a strip of ground in front of the play floor: tops stay below the player's feet on screen
  const gy = sc.grounds[0][2], st = G3[sc.ground] || G3.grass, z = 250, zf = (sc.floorZ || [0, 140])[1];
  K.box({ x: sc.w / 2, y: gy + 300, w: sc.w + 2400, h: 300, d: 420 - zf, z: (zf + 420) / 2, col: col || st.top, tex: col ? 'sand' : st.tt, tile: st.tile || 128, cast: false });
  for (let i = -1, x = x0 - step; x < sc.w + step; i++, x += step) {
    const k = kinds[((i % kinds.length) + kinds.length) % kinds.length], t = gy - 24;
    if (k === 'crates') { cove3Crate(K, x - 30, gy + 26, z, 56, 50); cove3Crate(K, x + 26, gy + 20, z + 16, 46, 44); }
    else if (k === 'barrels') { for (const [dx, dz] of [[-26, 0], [26, 14]]) { const b = K.barrel({ x: x + dx, y: gy + 26, z: z + dz, col: '#9a6236' }); } cove3Coil(K, x + 70, gy, z + 30, 22); }
    else if (k === 'plants') { cove3Blobs(K, [{ x: x - 44, y: t + 30, z, r: 40, sy: 0.75 }, { x: x + 6, y: t + 26, z: z + 20, r: 46, sy: 0.6 }, { x: x + 58, y: t + 32, z, r: 36, sy: 0.75 }], '#3f8a4a', { ico: 2, tex: 'leaves' }); for (let j = 0; j < 7; j++) K.sphere({ x: x - 50 + j * 18, y: t + 6 - (j % 2) * 3, z: z + 44, r: 6, col: ['#ff8fb8', C3.yellow, '#fff8ea'][j % 3], ico: 1 }); }
    else if (k === 'rocks') { cove3Blobs(K, [{ x: x - 40, y: gy + 14, z, r: 46, sx: 1.3, sy: 0.75 }, { x: x + 36, y: gy + 12, z: z + 14, r: 32, sx: 1.2, sy: 0.7 }], '#7d7a92', { ico: 1, flat: true }); for (let j = 0; j < 8; j++) { const b = K.cyl({ x: x - 10 + j * 12, y: gy, z: z + 34, r: 3, rt: 1, h: 18 + cove3H(j) * 6, col: ['#4f8e4a', '#5fa356', '#3f7f44'][j % 3] }); b.rotation.z = (cove3H(j * 3) - 0.5) * 0.6; } }
  }
}

// ============================================================
// MARKET ROW
// ============================================================
(() => {
  const sc = SCENES.cove_market;
  sc.floorZ = [-480, 150];
  sc.plats[0].model3d = cove3Awning(C3.teal);
  sc.plats[3].model3d = cove3Awning(C3.red);
  // the little balcony on the bakery's left side
  sc.plats[1].model3d = (K) => {
    K.box({ x: 46, y: 12, z: -40, w: 100, h: 12, d: 120, col: C3.woodL, tex: 'planks', tile: 40, r: 2 });
    for (let x = 0; x <= 92; x += 15) K.box({ x, y: 0, z: -96, w: 4, h: 30, d: 4, col: C3.cream });
    K.box({ x: 46, y: -30, z: -96, w: 100, h: 5, d: 6, col: C3.cream });
    for (const bx of [16, 76]) { const b = K.box({ x: bx, y: 50, z: -60, w: 8, h: 40, d: 8, col: '#6a4428' }); b.rotation.x = 0.5; }
    cove3Plant(K, 80, 0, -70, '#ff8fb8', '#c9714a', 0.9);
  };
  // the roof walk along the top of the bakery roof
  sc.plats[2].model3d = (K) => {
    K.box({ x: 105, y: 10, z: -95, w: 214, h: 10, d: 190, col: '#a0623d', tex: 'planks', tile: 40, r: 2 });
    for (const x of [6, 204]) for (const z of [-180, -10]) K.box({ x, y: 60, z, w: 8, h: 52, d: 8, col: '#6a4428' });
  };
  sc.set3d = function (K) {
    const tide = coveTide();
    cove3Sky(K, { w: this.w, sunX: 900 });
    cove3Far(K, { w: this.w, sea: false, headland: false });
    cove3Terrace(K, { x1: -1500, x2: this.w + 1500, wallZ: -480, ty: 304, seed: 2 });
    cove3FloorExt(K, this);
    // ---- Margo's fish stall
    K.box({ x: 520, y: 460, z: -78, w: 260, h: 80, d: 60, col: C3.wood, tex: 'planks', tile: 40, r: 3 });
    K.box({ x: 520, y: 380, z: -74, w: 272, h: 12, d: 70, col: '#cfeeff', rough: 0.2 });
    for (let i = 0; i < 7; i++) { K.sphere({ x: 410 + i * 34, y: 364, z: -70 + (i % 2) * 10, r: 9, sx: 1.7, sy: 0.7, sz: 0.6, col: ['#9fb8d0', '#ff8a5b', '#ffd25a'][i % 3], rough: 0.3, metal: 0.3 }); }
    for (const x of [400, 640]) K.box({ x, y: 380, z: -108, w: 8, h: 56, d: 8, col: '#8a6040' });
    K.sign({ x: 445, y: 432, z: -46, w: 102, h: 26, text: 'HADDOCK’S FISH', col: C3.cream, ink: '#2a2030', d: 4 });   // left of Margo (x 520), who used to hide the middle of it
    for (const [bx, col] of [[352, '#9aa3b8'], [666, '#62a0a0']]) { K.cyl({ x: bx, y: 460, z: -40, rb: 13, rt: 17, h: 30, col, metal: 0.4, rough: 0.4 }); K.cyl({ x: bx, y: 430, z: -40, r: 15, h: 3, col: '#cfeeff', rough: 0.1 }); }
    K.box({ x: 625, y: 416, z: -40, w: 32, h: 26, d: 4, col: '#2a3a32' });
    // ---- Crumb's Bakery
    K.box({ x: 930, y: 460, z: -150, w: 340, h: 222, d: 200, col: '#ffe1a0', tex: 'plain', tile: 120 });
    for (const tx of [764, 900, 966, 1096]) K.box({ x: tx, y: 460, z: -48, w: 9, h: 222, d: 6, col: C3.wood });
    K.box({ x: 930, y: 334, z: -48, w: 340, h: 9, d: 6, col: C3.wood });
    K.box({ x: 930, y: 460, z: -148, w: 346, h: 20, d: 206, col: '#c9bfa9', tex: 'stone', tile: 40 });
    K.box({ x: 930, y: 238, z: -150, w: 356, h: 14, d: 214, col: C3.red });
    cove3HipRoof(K, { x1: 744, x2: 1116, y: 236, z1: -264, z2: -30, h: 86, inset: 46, ridgeD: 80, col: C3.red });
    for (const dx of [840, 980]) { K.box({ x: dx, y: 214, z: -62, w: 44, h: 40, d: 40, col: C3.cream }); K.roof({ x: dx, y: 174, z: -62, w: 50, h: 18, d: 44, col: '#c84a40', over: 4 }); K.window({ x: dx, y: 210, z: -40, w: 22, h: 22, lit: true }); }
    K.box({ x: 1027, y: 150, z: -150, w: 34, h: 90, d: 34, col: '#b9644e', tex: 'brick', tile: 40 }); K.box({ x: 1027, y: 60, z: -150, w: 44, h: 9, d: 44, col: '#8a4a3a' });
    K.motes({ x1: 1015, x2: 1040, y1: -220, y2: 50, z1: -160, z2: -140, n: 14, kind: 'rise', col: '#f0ecf4', size: 34, opacity: 0.4, add: false });
    K.sign({ x: 930, y: 288, z: -44, w: 170, h: 32, text: 'CRUMB’S BAKERY', col: C3.cream, ink: '#a0402a', d: 5 });
    for (const wx of [820, 1040]) { K.window({ x: wx, y: 350, z: -46, w: 60, h: 56, lit: true, box: true }); for (let i = 0; i < 4; i++) K.sphere({ x: wx - 18 + i * 12, y: 330, z: -44, r: 6, sx: 1.4, sy: 0.7, col: ['#d9a25a', '#c98a3a', '#e8b86a', '#b8763a'][i] }); }
    K.box({ x: 932, y: 460, z: -46, w: 68, h: 100, d: 6, col: C3.cream, r: 3 }); K.box({ x: 932, y: 460, z: -43, w: 56, h: 92, d: 6, col: C3.red, tex: 'planks', tile: 30, r: 3 }); K.sphere({ x: 948, y: 414, z: -38, r: 3.5, col: C3.brass, metal: 0.8 });
    K.box({ x: 1117, y: 248, z: -40, w: 28, h: 4, d: 4, col: C3.slate });
    for (const [px, py] of [[1110, 270], [1124, 270], [1117, 280]]) K.torus({ x: px, y: py, z: -36, r: 9, t: 4, col: '#d9a25a', seg: 16 });
    { const g = K.group({ x: 990, y: 460, z: -30 }); K.into(g, () => { const a = K.box({ x: 0, y: 0, w: 36, h: 46, d: 3, col: '#2a3a32' }); a.rotation.x = -0.15; K.picture({ x: 0, y: -26, z: 3, w: 30, h: 34, alpha: true, key: 'c3cog', draw(c, w, h) { c.fillStyle = '#f3f3e6'; c.font = '700 7px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('COG', w / 2, 10); c.fillText('COOKIES', w / 2, 19); c.fillText('2 ¢', w / 2, 29); } }).rotation.x = -0.15; }); }
    K.lathe({ x: 870, y: 436, z: -30, pts: [[18, 0], [20, 24], [0, 24]], col: '#c98a3a', seg: 14 }); for (let i = 0; i < 3; i++) K.sphere({ x: 862 + i * 8, y: 432, z: -30, r: 7, sx: 1.4, sy: 0.6, col: '#d9a25a' });
    cove3Plant(K, 776, 460, -30, '#ff8fb8'); cove3Plant(K, 1086, 460, -30, C3.yellow);
    cove3StringLights(K, 1104, 238, 1388, 214, -60);
    // ---- Tackle & Tinker
    K.box({ x: 1540, y: 460, z: -140, w: 300, h: 250, d: 180, col: C3.mint, tex: 'planks', tile: 46 });
    for (const tx of [1393, 1687]) K.box({ x: tx, y: 460, z: -48, w: 8, h: 250, d: 6, col: C3.white });
    K.box({ x: 1540, y: 460, z: -138, w: 306, h: 20, d: 186, col: '#b8ac98', tex: 'stone', tile: 40 });
    K.box({ x: 1540, y: 212, z: -140, w: 318, h: 16, d: 196, col: C3.blue, r: 2 });
    K.box({ x: 1540, y: 196, z: -150, w: 300, h: 20, d: 170, col: '#7a8aa0', tex: 'metal', tile: 60, metal: 0.4 });
    K.sign({ x: 1540, y: 258, z: -44, w: 178, h: 32, text: 'TACKLE & TINKER', col: C3.cream, ink: C3.blue, d: 5 });
    for (const wx of [1435, 1645]) K.window({ x: wx, y: 410, z: -46, w: 50, h: 50, shutters: C3.blue, box: true });
    for (const wx of [1437, 1643]) K.window({ x: wx, y: 310, z: -46, w: 34, h: 40 });
    K.box({ x: 1540, y: 460, z: -46, w: 68, h: 100, d: 6, col: C3.white, r: 3 }); K.box({ x: 1540, y: 460, z: -43, w: 56, h: 92, d: 6, col: C3.blue, tex: 'planks', tile: 30, r: 3 }); K.sphere({ x: 1556, y: 414, z: -38, r: 3.5, col: C3.brass, metal: 0.8 });
    cove3Buoy(K, 1478, 292, -40, C3.red, 0.9); cove3Buoy(K, 1600, 292, -40, C3.yellow, 0.9); cove3LifeRing(K, 1540, 296, -40, 13);
    K.box({ x: 1715, y: 246, z: -50, w: 50, h: 5, d: 5, col: C3.slate });
    { const g = K.group({ x: 1730, y: 284, z: -50, dynamic: true }); K.into(g, () => { const t = K.torus({ x: 0, y: 0, r: 14, t: 5, col: C3.brass, metal: 0.8, rough: 0.3, seg: 9 }); t.rotation.z = 0.3; for (let i = 0; i < 9; i++) { const a = i * TAU / 9; K.box({ x: Math.cos(a) * 19, y: Math.sin(a) * 19 + 4, w: 7, h: 8, d: 8, col: C3.brass, metal: 0.8, rough: 0.3 }).rotation.z = -a; } }); K.anim((t) => { g.rotation.z = Math.sin(t * 1.2) * 0.15; }); }
    K.barrel({ x: 1700, y: 460, z: -40, s: 0.85, col: '#8a5a35' }); for (let i = 0; i < 4; i++) { const r = K.cyl({ x: 1694 + i * 5, y: 420, z: -40, r: 1.3, h: 130, col: '#5a3a22' }); r.rotation.z = 0.1 - i * 0.08; }
    cove3LobsterPot(K, 1350, 460, -40, 40, 26); cove3LobsterPot(K, 1354, 434, -40, 32, 22);
    // ---- the street: cart, bench, lamps, net, crates, signs, flowers
    { const g = K.group({ x: 1770, y: 460, z: -60 }); K.into(g, () => { K.box({ x: 0, y: -16, w: 88, h: 30, d: 50, col: C3.wood, tex: 'planks', tile: 30, r: 2 }); for (const k of [-1, 1]) K.cyl({ x: k * 27, y: -12, z: 28, r: 13, h: 6, col: '#6a4428', rx: Math.PI / 2 }).position.set(k * 27, 12, 28); const hd = K.cyl({ x: -60, y: -30, r: 2.5, h: 50, col: '#8a6040' }); hd.rotation.z = 1.1; for (let i = 0; i < 12; i++) K.sphere({ x: -36 + (i % 6) * 14, y: -52 - Math.floor(i / 6) * 8, z: -10 + Math.floor(i / 6) * 16, r: 7, col: ['#e8524a', '#7cbf62', '#ffb43a'][i % 3], ico: 1 }); }); }
    cove3Bench(K, 1230, 460, -40, 120);
    K.lamp({ x: 1250, y: 460, z: -110, h: 150, light: tide, lit: true, glass: '#ffe9b0' }); K.lamp({ x: 2000, y: 460, z: -110, h: 150, light: tide, lit: true, glass: '#ffe9b0' });
    for (const px of [1812, 1948]) K.box({ x: px, y: 460, z: -90, w: 8, h: 154, d: 8, col: '#8a6040', tex: 'planks' });
    K.picture({ x: 1880, y: 368, z: -88, w: 130, h: 96, alpha: true, key: 'c3net', draw(c, w, h) { c.strokeStyle = 'rgba(60,50,70,.75)'; c.lineWidth = 1.3; for (let x = 0; x <= w; x += 10) { c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + 5, h * 0.5, x + 2, h - 4); c.stroke(); } for (let y = 2; y < h; y += 10) { c.beginPath(); c.moveTo(0, y); c.quadraticCurveTo(w / 2, y + 10 + y * 0.06, w, y); c.stroke(); } } });
    K.box({ x: 1880, y: 320, z: -90, w: 140, h: 5, d: 5, col: '#b07a48' });
    cove3Crate(K, 2128, 460, -50, 46, 46, '#b9824e', 'APPLES'); cove3Crate(K, 2176, 460, -40, 40, 40); K.barrel({ x: 2090, y: 460, z: -60, col: '#a86b3c' });
    for (let i = 0; i < 6; i++) K.sphere({ x: 2112 + i * 7, y: 408 - (i % 2) * 4, z: -50, r: 5.5, col: C3.red, ico: 1 });
    if (!tide) cove3Sign(K, 2082, 460, -34, 'Festival: postponed?', { postH: 60, w: 150 });   // clear of Tourist Bev, who walks as far as x 1960
    cove3Sign(K, 2330, 460, -20, 'Clocktower →', { postH: 64 });
    for (let i = 0; i < 7; i++) K.box({ x: 2262 + i * 18, y: 460 - i * 19, z: -420, w: 60, h: 20, d: 70, col: '#d6ccb4', tex: 'stone', tile: 40, r: 2 });
    for (const px of [300, 700, 1330, 1140]) cove3Plant(K, px, 460, -40, ['#ff8fb8', '#9b7bff', C3.yellow, '#fff8ea'][px % 4]);
    // bunting across the street, perched gulls, foreground clutter
    K.bunting({ x1: 380, y1: 150, x2: 1100, y2: 150, z: -380, n: 14, sag: 40 });
    if (tide) K.bunting({ x1: 1100, y1: 150, x2: 1900, y2: 150, z: -380, n: 14, sag: 40 });
    else { K.bunting({ x1: 1100, y1: 150, x2: 1690, y2: 160, z: -380, n: 10, sag: 34 }); K.rope({ pts: [[1690, 160, -380], [1760, 260, -380], [1880, 230, -380]], r: 1.2, col: '#5a4a3a' }); }
    cove3GullSit(K, 1250, 286, -110, 0.5); cove3GullSit(K, 1027, 52, -150, 0.45, -1); cove3GullSit(K, 640, 322, -108, 0.5);
    cove3Fore(K, this, ['crates', 'plants', 'barrels']);
    K.motes({ x1: 0, x2: 2400, y1: 150, y2: 450, z1: -300, z2: 120, n: 40, col: '#fff2c8', size: 5, opacity: 0.5 });
  };
})();

// ============================================================
// CLOCKTOWER SQUARE
// ============================================================
(() => {
  const sc = SCENES.cove_square;
  sc.floorZ = [-480, 150];
  sc.plats[0].model3d = (K) => K.box({ x: 42, y: 10, z: -26, w: 96, h: 10, d: 80, col: C3.wood, tex: 'planks', tile: 30, r: 2 });
  sc.plats[1].model3d = cove3Awning(C3.green);
  sc.plats[2].model3d = () => {}; sc.plats[3].model3d = () => {};
  sc.over2d = sc.front;
  sc.set3d = function (K) {
    const tide = coveTide(), win = F('cove_nell_distract') && !has('cove_ledger');
    cove3Sky(K, { w: this.w, sunX: 980 });
    cove3Far(K, { w: this.w, sea: false, headland: false });
    cove3Terrace(K, { x1: -1500, x2: this.w + 1500, wallZ: -480, ty: 330, seed: 5 });
    cove3FloorExt(K, this);
    // ---- Muckle & Co. stockroom shack
    K.box({ x: 425, y: 460, z: -130, w: 270, h: 310, d: 160, col: '#8a6a4a', tex: 'bark', tile: 110 });
    K.roof({ x: 425, y: 150, z: -130, w: 270, h: 62, d: 170, col: '#6a6478', tex: 'metal', tile: 40, over: 16 });
    for (const [bx, by, bw, a] of [[330, 216, 60, 0.12], [515, 306, 70, -0.08], [405, 426, 50, 0.06]]) K.box({ x: bx, y: by, z: -46, w: bw, h: 12, d: 4, col: '#a08060', rz: -a });
    K.box({ x: 482, y: 252, z: -48, w: 92, h: 92, d: 6, col: '#a08060', r: 3 });
    K.box({ x: 482, y: 244, z: -46, w: 76, h: 74, d: 4, col: '#241c2c' });
    if (win) { K.box({ x: 482, y: 210, z: -40, w: 74, h: 36, d: 4, col: '#5a7aa0', rough: 0.15 }); K.box({ x: 482, y: 214, z: -38, w: 78, h: 4, d: 6, col: '#a08060' }); }
    else { K.box({ x: 482, y: 244, z: -43, w: 74, h: 72, d: 3, col: '#4e6a90', rough: 0.15, metal: 0.1 }); K.box({ x: 482, y: 244, z: -40, w: 4, h: 72, d: 4, col: '#a08060' }); }
    K.box({ x: 345, y: 460, z: -46, w: 82, h: 136, d: 6, col: '#a08060', r: 3 }); K.box({ x: 345, y: 460, z: -43, w: 70, h: 130, d: 6, col: '#5a3a2a', tex: 'planks', tile: 30, r: 3 });
    K.box({ x: 371, y: 404, z: -38, w: 18, h: 24, d: 8, col: '#9aa3b8', metal: 0.7, rough: 0.3, r: 3 }); K.torus({ x: 371, y: 378, z: -38, r: 6, t: 2, col: '#9aa3b8', metal: 0.7, arc: Math.PI });
    K.picture({ x: 372, y: 291, z: -45, w: 152, h: 50, key: 'c3mucklesign', res: 3, draw(c, w, h) { c.fillStyle = '#fff3d6'; c.fillRect(0, 0, w, h); c.strokeStyle = '#3a2414'; c.lineWidth = 2; c.strokeRect(1, 1, w - 2, h - 2); c.textAlign = 'center'; c.fillStyle = '#c0504a'; c.font = '800 13px Nunito, sans-serif'; c.fillText('MUCKLE & CO.', w / 2, 18); c.fillStyle = '#2a2030'; c.font = '800 10px Nunito, sans-serif'; c.fillText('KEEP OUT.', w / 2, 32); c.fillText('THIS MEANS YOU.', w / 2, 44); } });
    for (let i = 0; i < 4; i++) cove3Crate(K, 415 + (i % 2) * 30, 460 - Math.floor(i / 2) * 22, -30, 28, 22, '#c98a5a', 'SIZE 13');
    K.barrel({ x: 527, y: 460, z: -36, col: '#5a6a6a' });
    cove3Lantern(K, 300, 340, -44, false);
    // ---- Muckle's Marvelous Mudmasters stall
    K.box({ x: 900, y: 460, z: -76, w: 208, h: 80, d: 60, col: C3.green, tex: 'planks', tile: 30, r: 3 });
    K.box({ x: 900, y: 378, z: -74, w: 220, h: 10, d: 70, col: C3.cream, r: 2 });
    for (let i = 0; i < 5; i++) cove3Boot(K, 860 + i * 26, 368, -78, 0.45, ['#4fb06a', '#ffd25a', '#e8524a', '#4a7bd8', '#4fb06a'][i]);
    for (const x of [800, 1000]) K.box({ x, y: 380, z: -104, w: 8, h: 56, d: 8, col: '#8a6040' });
    K.picture({ x: 903, y: 423, z: -45, w: 190, h: 62, key: 'c3stall' + (tide ? 1 : 0), res: 3, draw(c, w, h) { c.fillStyle = '#fff8ea'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1a3a20'; c.lineWidth = 2; c.strokeRect(1, 1, w - 2, h - 2); c.textAlign = 'center'; c.fillStyle = '#2a2030'; c.font = '800 12px Nunito, sans-serif'; c.fillText('MUCKLE’S MARVELOUS', w / 2, 17); c.fillText('MUDMASTERS', w / 2, 32); c.fillStyle = '#c0504a'; c.font = '800 13px Nunito, sans-serif'; c.fillText(tide ? 'CLOSED FOREVER' : '30 coins (was 3)', w / 2, 52); } });
    for (let i = 0; i < 3; i++) cove3Crate(K, 830 + i * 24, 370, -100, 20, 26, ['#c98a5a', '#b07a48', '#d09a62'][i]);
    K.box({ x: 764, y: 460, z: -30, w: 40, h: 50, d: 40, col: '#c9a26a', tex: 'planks', tile: 30, r: 2 }); K.box({ x: 764, y: 410, z: -30, w: 48, h: 6, d: 48, col: '#a07a50', r: 2 });
    cove3Boot(K, 760, 404, -30, 0.62, '#4fb06a', -0.5);
    // ---- the clocktower
    cove3Tower(K, { x: 1400, y: 460, z: -64, s: 1, live: true, door: true, ivy: true, noBell: coveBellDown() });
    cove3SquareThunder(K);
    for (const [k, w] of [[-1, 145], [1, 145]]) K.bunting({ x1: 1400 + k * 155, y1: 310, x2: 1400 + k * (155 + w), y2: 310, z: -60, n: 6, sag: 14 });
    if (tide) { K.bunting({ x1: 1700, y1: 220, x2: 2620, y2: 220, z: -200, n: 16, sag: 50 }); K.bunting({ x1: 560, y1: 200, x2: 1100, y2: 200, z: -200, n: 10, sag: 30 }); }
    // ---- benches, lamps, trees, flowers
    cove3Bench(K, 1615, 460, -40, 72);
    for (const lx of [1100, 1700, 2620]) K.lamp({ x: lx, y: 460, z: -90, h: 150, light: tide, lit: true, glass: '#ffe9b0' });
    for (const [tx, s] of [[1770, 1.1], [2680, 1], [160, 1.05]]) K.tree({ x: tx, y: 460, z: -180, s, col: '#5aa04a' });
    for (const px of [620, 1060, 1180, 2380, 2580]) cove3Plant(K, px, 460, -40, ['#ff8fb8', C3.yellow, '#9b7bff', '#fff8ea', C3.red][px % 5]);
    // ---- the fountain (its rim and the fish's head are platforms). At z -58 its front rim is just behind the walking lane;
    //      at -30 it reached z +20 and people walked through the basin
    { const g = K.group({ x: 1920, y: 460, z: -58 }); g.scale.z = 0.62; K.into(g, () => { K.cyl({ x: 0, y: 0, r: 80, h: 50, col: '#b8b4d4', tex: 'stone', tile: 50, seg: 32 }); K.torus({ x: 0, y: -50, r: 78, t: 6, col: '#d0cce6', rx: Math.PI / 2, seg: 40 }); K.cyl({ x: 0, y: -40, r: 72, h: 2, col: tide ? '#6cc4ea' : '#8a7a5a', rough: tide ? 0.05 : 0.9, metal: tide ? 0.2 : 0, seg: 32 }); K.cyl({ x: 0, y: -40, r: 18, h: 90, col: '#a7a3c4', tex: 'stone', tile: 40, seg: 16 }); K.cyl({ x: 0, y: -130, r: 26, h: 10, col: '#c4c0dc', seg: 16 }); }); }
    { const g = K.group({ x: 1920, y: 304, z: -58, rz: 0.3 }); K.into(g, () => { K.sphere({ x: 0, y: 0, r: 28, sx: 1.1, sy: 0.55, sz: 0.5, col: '#b8b4d4', rough: 0.7 }); K.cone({ x: 36, y: 12, r: 14, h: 22, col: '#b8b4d4', rz: -Math.PI / 2 }).position.set(40, 0, 0); K.sphere({ x: -18, y: -4, z: 12, r: 3.5, col: '#3a3a5a' }); }); }
    if (tide) { for (const k of [-1, 1]) K.rope({ pts: [[1896, 296, -58], [1896 + k * 40, 250, -58], [1896 + k * 70, 410, -58]], r: 3, col: '#a8e0fa' }); K.motes({ x1: 1820, x2: 1990, y1: 330, y2: 410, z1: -88, z2: -28, n: 30, kind: 'fall', col: '#e8f8ff', size: 6, opacity: 0.8 }); }
    // ---- the Town Hall
    K.box({ x: 2190, y: 460, z: -170, w: 300, h: 240, d: 180, col: '#f3e3c3', tex: 'plain', tile: 100 });
    K.box({ x: 2190, y: 460, z: -150, w: 304, h: 60, d: 184, col: '#e6d6b6', tex: 'stone', tile: 50 });
    for (let i = 0; i < 3; i++) { K.box({ x: 2109 + i * 72, y: 436, z: -78, w: 34, h: 82, d: 6, col: '#e6d6b6', r: 3 }); K.box({ x: 2109 + i * 72, y: 436, z: -75, w: 28, h: 76, d: 6, col: '#6a4a8a', tex: 'planks', tile: 30, r: 3 }); }
    for (let i = 0; i < 4; i++) { const x = 2073 + i * 72; K.cyl({ x, y: 436, z: -40, r: 13, h: 186, col: '#fff8ea', seg: 16 }); K.box({ x, y: 252, z: -40, w: 34, h: 10, d: 34, col: '#efe2c6' }); K.box({ x, y: 440, z: -40, w: 34, h: 8, d: 34, col: '#efe2c6' }); }
    for (let i = 0; i < 3; i++) { const bx = 2109 + i * 72; K.extrude({ pts: [[bx - 19, 262], [bx + 19, 262], [bx + 19, 320], [bx, 308], [bx - 19, 320]], d: 2, z: -54, col: i % 2 ? C3.yellow : C3.purple }); }
    K.box({ x: 2190, y: 250, z: -110, w: 340, h: 14, d: 150, col: '#efe2c6' });
    K.extrude({ pts: [[2010, 238], [2190, 150], [2370, 238]], d: 150, z: -110, col: '#efe2c6' });
    K.extrude({ pts: [[2004, 240], [2190, 146], [2376, 240], [2376, 230], [2190, 136], [2004, 230]], d: 160, z: -110, col: C3.purple });
    K.sign({ x: 2190, y: 224, z: -34, w: 140, h: 26, text: 'TOWN HALL', col: C3.cream, ink: '#2a2030', d: 4 });
    K.cyl({ x: 2190, y: 176, z: -34, r: 12, h: 4, col: C3.yellow, rx: Math.PI / 2 }).position.set(2190, -176, -32);
    for (let s = 0; s < 3; s++) K.box({ x: 2190, y: 460 - s * 8, z: -30 - s * 8, w: 330 - s * 20, h: 9, d: 60 - s * 16, col: '#d6ccb4', tex: 'stone', tile: 40 });
    for (const fx of [2030, 2350]) { K.flag({ x: fx, y: 236, z: -60, h: 110, w: 30, fh: 18, col: C3.purple }); cove3Plant(K, fx, 460, -20, '#ff8fb8', '#c9714a', 1.1); }
    // ---- the festival poster (its six bells, in order, are the tune clue)
    K.extrude({ pts: [[2408, 322], [2485, 296], [2562, 322]], d: 26, z: -40, col: '#c84a40' });
    K.box({ x: 2485, y: 432, z: -40, w: 132, h: 112, d: 12, col: '#a0623d', tex: 'planks', tile: 30, r: 3 });
    for (const lx of [2435, 2535]) K.box({ x: lx, y: 460, z: -40, w: 10, h: 30, d: 10, col: '#8a6040' });
    K.picture({ x: 2485, y: 375, z: -33, w: 110, h: 90, key: 'c3poster', res: 4, draw(c, w, h) {
      c.fillStyle = '#fff3b8'; c.fillRect(0, 0, w, h); c.textAlign = 'center'; c.fillStyle = '#e8524a'; c.font = '800 11px Nunito, sans-serif'; c.fillText('TIDE FESTIVAL!', w / 2, 16);
      const bc = ['#4a7bd8', '#ffd25a', '#e8524a', '#ffd25a', '#4fb06a', '#4a7bd8']; for (let i = 0; i < 6; i++) coveBellShape(c, 14 + i * 16, 54 + (i % 2) * 6, 6, bc[i]);
      c.fillStyle = '#2a2030'; c.font = '700 9px Nunito, sans-serif'; c.fillText('ring the tune at noon', w / 2, 80);
      c.fillStyle = '#e8524a'; for (const [px, py] of [[6, 4], [104, 4], [6, 84], [104, 84]]) { c.beginPath(); c.arc(px, py, 2.5, 0, TAU); c.fill(); }
    } });
    cove3Sign(K, 2740, 460, -20, 'Cliff Path →', { postH: 64 });
    // pigeons, gulls, foreground hedges
    for (const px of [1170, 2010, 2560]) { const g = cove3GullSit(K, px, 460, 40, 0.4, px % 2 ? 1 : -1); }
    cove3GullSit(K, 1100, 290, -90, 0.5); cove3GullSit(K, 425, 86, -130, 0.5, -1);
    cove3Fore(K, this, ['plants', 'plants', 'crates']);
    K.motes({ x1: 0, x2: 2800, y1: 150, y2: 450, z1: -300, z2: 120, n: 40, col: '#fff2c8', size: 5, opacity: 0.5 });
  };
})();

// ---------- ships ----------
// a curved, planked hull. o: x1, x2, deck (game y), keel, beam (half), zc, bowLeft, p (fullness)
function cove3HullT(o, x) { const t0 = (x - o.x1) / (o.x2 - o.x1); return o.bowLeft ? 1 - t0 : t0; }
function cove3HullBW(o, t) { const kn = o.knee ?? 0.62; return o.beam * (t < kn ? 0.84 + 0.16 * Math.sin(t / kn * Math.PI / 2) : Math.sqrt(Math.max(0, 1 - ((t - kn) / (1 - kn)) ** 2))); }
function cove3HullDep(o, t) { return (o.keel - o.deck) * (t > 0.72 ? 1 - 0.38 * ((t - 0.72) / 0.28) ** 2 : 1); }
function cove3HullGeo(T3, o, v0 = 0, v1 = 1, inf = 0) {
  const NU = o.nu || 36, NV = o.nv || 14, p = o.p ?? 0.5, pos = [], uv = [], idx = [], tile = o.tile || 70;
  for (let i = 0; i <= NU; i++) {
    const t = i / NU, x = o.bowLeft ? lerp(o.x2, o.x1, t) : lerp(o.x1, o.x2, t), bw = cove3HullBW(o, t), dep = cove3HullDep(o, t);
    for (let j = 0; j <= NV; j++) {
      const th = (v0 + (v1 - v0) * j / NV) * Math.PI, sn = Math.sin(th), cs = Math.cos(th);
      const z = o.zc + (bw + inf) * cs, yd = o.deck + dep * Math.pow(Math.max(0, sn), p) + inf * sn * 0.4;
      pos.push(x, -yd, z); uv.push(x / tile, (yd + Math.abs(z - o.zc) * 0.6) / tile);
    }
  }
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const a = i * (NV + 1) + j, b = a + NV + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T3.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  // make sure the normals face outward (winding depends on bow direction)
  const n = g.attributes.normal, P0 = g.attributes.position, k = Math.round(NU / 2) * (NV + 1) + 1;
  if ((P0.getZ(k) - o.zc) * n.getZ(k) < 0) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const tmp = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = tmp; } g.computeVertexNormals(); }
  return g;
}
// a point on the near side of the hull at (x, y): returns [z, rx] for decals (portholes, cannons, names)
function cove3HullPt(o, x, y) {
  const t = cove3HullT(o, x), bw = cove3HullBW(o, t), dep = cove3HullDep(o, t), p = o.p ?? 0.5;
  const sn = Math.min(1, Math.max(0.001, Math.pow(Math.max(0, (y - o.deck) / dep), 1 / p))), th = Math.asin(sn), cs = Math.cos(th);
  const dz = -bw * sn, dy = dep * p * Math.pow(sn, p - 1) * cs, nz = dy, ny = -dz, l = Math.hypot(nz, ny) || 1;
  return [o.zc + bw * cs, Math.atan2(ny / l, nz / l)];
}
function cove3Hull(K, o) {
  const T3 = K.T;
  const add = (g, col, op = {}) => { const m = new T3.Mesh(g, M3.std(col, { tex: op.tex ?? 'planks', rough: op.rough ?? 0.8 })); m.castShadow = m.receiveShadow = true; K.add(m); return m; };
  add(cove3HullGeo(T3, o), o.col || C3.wood);
  if (o.stripe) add(cove3HullGeo(T3, { ...o, nv: 4 }, 0.015, 0.09, 1.6), o.stripe, { tex: 'plain' });
  if (o.bottom) add(cove3HullGeo(T3, { ...o, nv: 6 }, o.bottomV ?? 0.32, 1 - (o.bottomV ?? 0.32), 1.2), o.bottom, { tex: o.bottomTex ?? 'plain', rough: 0.95 });
  // deck: a flat plank cap following the outline
  const sh = new T3.Shape(), N = 24;
  for (let i = 0; i <= N; i++) { const t = i / N, x = o.bowLeft ? lerp(o.x2, o.x1, t) : lerp(o.x1, o.x2, t), bw = cove3HullBW(o, t); (i ? sh.lineTo : sh.moveTo).call(sh, x, o.zc + bw); }
  for (let i = N; i >= 0; i--) { const t = i / N, x = o.bowLeft ? lerp(o.x2, o.x1, t) : lerp(o.x1, o.x2, t), bw = cove3HullBW(o, t); sh.lineTo(x, o.zc - bw); }
  const dg = new T3.ShapeGeometry(sh); dg.rotateX(Math.PI / 2); dg.translate(0, -o.deck + 0.5, 0);
  { const uv = dg.attributes.uv, P = dg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, P.getX(i) / 60, P.getZ(i) / 60); }
  const dm = new T3.Mesh(dg, M3.std(o.deckCol || '#b88a5e', { tex: 'planks', side: T3.DoubleSide })); dm.receiveShadow = true; K.add(dm);
  // transom cap at the stern
  const ts = new T3.Shape(), xs = o.bowLeft ? o.x2 : o.x1, bw0 = cove3HullBW(o, 0), d0 = cove3HullDep(o, 0);
  for (let j = 0; j <= 12; j++) { const th = j / 12 * Math.PI, sn = Math.sin(th); (j ? ts.lineTo : ts.moveTo).call(ts, o.zc + bw0 * Math.cos(th), -(o.deck + d0 * Math.pow(sn, o.p ?? 0.5))); }
  const tg = new T3.ShapeGeometry(ts); tg.rotateY(o.bowLeft ? Math.PI / 2 : -Math.PI / 2); tg.translate(xs, 0, 0);
  // rotateY maps shape-x to -z (or +z); rebuild the z so it lands on the hull outline
  { const P = tg.attributes.position; for (let i = 0; i < P.count; i++) { const zz = o.bowLeft ? -P.getZ(i) : P.getZ(i); P.setZ(i, zz); } P.needsUpdate = true; tg.computeVertexNormals(); }
  const tm = new T3.Mesh(tg, M3.std(o.col || C3.wood, { tex: 'planks', side: T3.DoubleSide })); tm.castShadow = true; K.add(tm);
}

// ============================================================
// creature models
// ============================================================
function cove3Flatley(K) {
  const g = K.group({ dynamic: true }); let eyes;
  K.into(g, () => {
    K.cyl({ x: 0, y: 1, r: 46, h: 2, col: '#a6d6ee', rough: 0.05, metal: 0.2, cast: false }).scale.z = 0.5;
    const spots = M3.canvasTex('c3flat', 128, 64, (c, w, h) => { c.fillStyle = '#c9b48a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 30; i++) { c.fillStyle = i % 3 ? 'rgba(120,90,60,.45)' : 'rgba(255,170,90,.6)'; c.beginPath(); c.arc(cove3H(i) * w, cove3H(i * 3) * h, 2 + cove3H(i * 7) * 4, 0, TAU); c.fill(); } });
    const b = new K.T.Mesh(M3.geo('sph32', () => new K.T.SphereGeometry(1, 32, 20)), M3.std('#ffffff', { map: spots, rough: 0.5 })); b.scale.set(32, 8, 22); b.position.set(0, 8, 0); b.castShadow = true; K.add(b);
    for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; K.sphere({ x: Math.cos(a) * 33, y: -7, z: Math.sin(a) * 23, r: 5, sy: 0.4, col: '#b8a078' }); }
    K.extrude({ pts: [[28, -8], [44, -18], [44, 2]], d: 4, col: '#c9b48a', bevel: 1 });
    eyes = K.group({ x: -14, y: -16, z: 6, dynamic: true });
    K.into(eyes, () => { for (const k of [-1, 1]) { K.sphere({ x: k * 5, y: k > 0 ? -2 : 0, r: 4.5, col: '#ffffff', rough: 0.2 }); K.sphere({ x: k * 5 - 1, y: (k > 0 ? -2 : 0), z: 3.6, r: 2, col: '#141420' }); } });
  });
  M3.bake(g);
  return (t) => { g.rotation.z = Math.sin(t * 2) * 0.05; eyes.scale.y = (t % 3) < 0.12 ? 0.15 : 1; };
}
function cove3Squawk(K, s = 1.05) {
  const g = K.group({ s, dynamic: true }); let wing, head;
  K.into(g, () => {
    for (const k of [-1, 1]) { K.cyl({ x: k * 8, y: 0, r: 2.4, h: 22, col: '#ffb43a' }); K.box({ x: k * 8 + 4, y: 0, w: 14, h: 3, d: 8, col: '#ffb43a' }); }
    K.sphere({ x: 0, y: -42, r: 30, sy: 0.9, sz: 0.8, col: '#ffffff', rough: 0.6 });
    K.extrude({ pts: [[-24, -40], [-48, -30], [-40, -20], [-22, -30]], d: 14, col: '#3a3a4a' });
    wing = K.group({ x: -6, y: -50, z: 20, dynamic: true });
    K.into(wing, () => { K.sphere({ x: -10, y: 10, r: 20, sx: 1.2, sy: 0.7, sz: 0.3, col: '#cfd8e6' }); K.sphere({ x: -24, y: 16, r: 10, sx: 1.4, sy: 0.5, sz: 0.3, col: '#3a3a4a' }); });
    K.cyl({ x: 6, y: -50, z: 22, r: 5, h: 2, col: C3.yellow, metal: 0.7, rough: 0.3, rx: Math.PI / 2 }).position.set(6, 38, 24);
    head = K.group({ x: 16, y: -76, dynamic: true });
    K.into(head, () => {
      K.sphere({ x: 0, y: 0, r: 18, col: '#ffffff', rough: 0.6 });
      const bk = K.cone({ x: 26, y: 2, r: 5, h: 22, col: '#ffb43a' }); bk.rotation.z = -Math.PI / 2; bk.position.set(26, -3, 0);
      K.sphere({ x: 30, y: 6, z: 3, r: 2.5, col: C3.red });
      for (const k of [-1, 1]) { K.sphere({ x: 6, y: -4, z: k * 13, r: 4.5, col: '#ffffff' }); K.sphere({ x: 8, y: -4, z: k * 16, r: 2.4, col: '#141420' }); }
      K.box({ x: 4, y: -12, z: 0, w: 22, h: 3, d: 30, col: '#2a2a3a', rz: -0.2 });
      // tiny captain's hat with a gold anchor badge
      K.cyl({ x: 0, y: -14, r: 15, rt: 11, h: 12, col: C3.blue }); K.cyl({ x: 0, y: -14, r: 19, h: 3, col: C3.yellow, metal: 0.6, rough: 0.4 }); K.box({ x: 0, y: -18, z: 12, w: 6, h: 6, d: 2, col: C3.yellow, metal: 0.7 });
    });
  });
  return { g, update(t) { wing.rotation.z = Math.sin(t * 3) * 0.08; head.rotation.z = Math.sin(t * 0.8) * 0.08; const b = (t % 3.5) < 0.12; head.children.forEach(() => {}); g.scale.y = s * (1 + Math.sin(t * 1.6) * 0.012); } };
}
function cove3Pinchworth(K) {
  const g = K.group({ dynamic: true }), shell = K.group({ parent: g, x: 18, y: -40, dynamic: true }), pot = K.group({ parent: g, x: 18, y: -46, dynamic: true });
  let body, claw, eyes;
  K.into(shell, () => { for (let i = 0; i < 5; i++) K.torus({ x: -i * 3, y: -i * 7, r: 30 - i * 5.5, t: 10 - i * 1.4, col: i % 2 ? '#f0c8a0' : '#e8b890', rx: Math.PI / 2 - 0.3, seg: 18 }); K.sphere({ x: -12, y: -36, r: 6, col: '#e8b890' }); });
  K.into(pot, () => {
    K.lathe({ pts: [[0, 40], [30, 36], [46, 14], [46, -6], [36, -30], [14, -38], [0, -38]], col: C3.teal, rough: 0.25, seg: 24 });
    K.torus({ x: 0, y: -6, r: 46, t: 3, col: C3.yellow, metal: 0.7, rough: 0.3, rx: Math.PI / 2, seg: 28 });
    K.cyl({ x: 0, y: -38, r: 14, h: 10, col: C3.teal }); K.sphere({ x: 0, y: -50, r: 5, col: C3.yellow, metal: 0.7 });
    const sp = K.cyl({ x: 52, y: -10, r: 6, rt: 4, h: 40, col: C3.teal }); sp.rotation.z = -0.8; sp.position.set(56, 12, 0);
    const hd = K.torus({ x: -46, y: -4, r: 16, t: 4, col: C3.teal, arc: Math.PI, seg: 12 }); hd.rotation.z = Math.PI / 2;
    for (let i = 0; i < 5; i++) K.sphere({ x: -30 + i * 15, y: -10 + (i % 2) * 14, z: 40, r: 5, sy: 0.4, sz: 0.3, col: '#2f5f9a' });
  });
  K.into(g, () => {
    for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { const l = K.cyl({ x: k * (28 + i * 6), y: 0, z: -12 + i * 10, r: 2.6, h: 26, col: '#c84a3a' }); l.rotation.z = k * 0.9; }
    body = K.sphere({ x: -14, y: -30, r: 26, sx: 1.1, sy: 0.8, sz: 0.8, col: '#ef6a4a', rough: 0.45 });
    claw = K.group({ x: -48, y: -48, z: 16, dynamic: true });
    K.into(claw, () => { K.sphere({ x: 0, y: 0, r: 17, sx: 1, sy: 0.8, sz: 0.6, col: '#ef6a4a', rough: 0.45 }); const c2 = K.cone({ x: -14, y: -8, r: 8, h: 18, col: '#ef6a4a' }); c2.rotation.z = 0.9; });
    K.sphere({ x: -4, y: -54, z: 16, r: 9, sy: 0.7, col: '#ef6a4a' });
    eyes = K.group({ x: -22, y: -46, dynamic: true });
    K.into(eyes, () => { for (const k of [-1, 1]) { K.cyl({ x: k * 7, y: 0, z: 8, r: 1.6, h: 20, col: '#3a2a3a' }); K.sphere({ x: k * 8, y: -22, z: 8, r: 6.5, col: '#ffffff', rough: 0.2 }); K.sphere({ x: k * 8 - 1, y: -22, z: 13.5, r: 2.8, col: '#141420' }); for (let l = -1; l <= 1; l++) { const ls = K.cyl({ x: k * 8 + l * 3, y: -28, z: 8, r: 0.7, h: 6, col: '#141420' }); ls.rotation.z = l * 0.4; } } });
    for (let i = 0; i < 5; i++) K.cone({ x: -32 + i * 5, y: -74 - (i % 2) * 4, z: 8, r: 2, h: 7 + (i % 2) * 4, col: C3.yellow, metal: 0.7, rough: 0.3 });
    for (let i = 0; i < 6; i++) K.sphere({ x: -32 + i * 6, y: -16 + Math.sin(i) * 1.5, z: 20, r: 2.6, col: '#fff8ea', rough: 0.2, metal: 0.2 });
    const lg = K.cyl({ x: -33, y: -50, z: 22, r: 0.9, h: 16, col: C3.brass, metal: 0.7 }); lg.rotation.z = -0.35; K.torus({ x: -29, y: -68, z: 22, r: 4, t: 0.8, col: C3.brass, metal: 0.7 });
  });
  for (const q of [g, shell, pot, claw, eyes]) M3.bake(q);
  return (t) => {
    const home = F('cove_pinch_home'); shell.visible = !home; pot.visible = home;
    const b = Math.sin(t * 2) * 2; g.position.y = 0; body.position.y = 30 - b * 0; claw.rotation.z = -0.4 + Math.sin(t * 3) * 0.1; eyes.scale.y = (t % 4) < 0.12 ? 0.2 : 1;
    shell.position.y = 40 - b; pot.position.y = 46 - b;
  };
}
// hazards
const cove3HzGeyser = (K, h) => {
  const g = K.group({ dynamic: true }); let col, top, bub;
  K.into(g, () => {
    K.cyl({ x: 0, y: 561, r: 34, h: 2, col: '#3a2a1c', cast: false }).scale.z = 0.45;
    col = K.group({ y: 566, dynamic: true }); K.into(col, () => K.cyl({ x: 0, y: 0, r: 12, rb: 20, h: 1, col: '#7a5a3a', rough: 0.4 }));
    top = K.group({ y: 566, dynamic: true }); K.into(top, () => cove3Blobs(K, [{ x: -8, y: 0, r: 12 }, { x: 8, y: -4, r: 11 }, { x: 0, y: -12, r: 10 }], '#8a6a48', { ico: 1, rough: 0.35, dynamic: true }));
    bub = K.group({ y: 556, dynamic: true }); K.into(bub, () => { for (let i = 0; i < 3; i++) K.sphere({ x: -14 + i * 14, y: 0, r: 4, col: '#8a6a48', rough: 0.3 }); });
  });
  return (t) => { const hh = h.h || 0; col.visible = top.visible = hh > 2; col.scale.y = Math.max(1, hh); top.position.y = -(566 - hh); bub.visible = !!h.pre; bub.position.y = -(556 - ((t * 60) % 18)); };
};

// ============================================================
// THE MUD FLATS
// ============================================================
// hide the engine's wall pillars where a wall is only an invisible barrier
function cove3NoWalls(sc, K) { const xs = new Set((sc.walls || []).map((w) => (w.x1 + w.x2) / 2)); for (const m of [...R3.root.children]) if (m.isMesh && m.geometry && m.geometry.parameters && m.geometry.parameters.depth === 180 && xs.has(m.position.x)) m.parent.remove(m); }
(() => {
  const sc = SCENES.cove_flats;
  // the Lucky Haddock's deck and wheelhouse roof are the boat itself
  sc.plats[0].model3d = () => {}; sc.plats[1].model3d = (K) => K.box({ x: 66, y: 10, z: -30, w: 144, h: 10, d: 110, col: C3.blue, r: 2 });
  sc.plats[2].model3d = (K) => { for (const [bx, by, bz, col] of [[16, 88, -30, '#a86b3c'], [54, 88, -30, '#9a6236'], [16, 44, -28, '#9a6236'], [54, 44, -28, '#a86b3c']]) K.barrel({ x: bx, y: by, z: bz, s: 0.85, col }); };
  cove3Hazards(sc, (h, i) => i < 2 ? cove3HzCrab(i ? '#d9583a' : '#ef6a4a', i ? 1.1 : 1) : cove3HzGull(1));
  sc.actors[1].model3d = (K) => cove3Flatley(K);
  sc.set3d = function (K) {
    const tide = coveTide();
    cove3NoWalls(this, K);
    cove3Sky(K, { w: this.w, sunX: 760 });
    cove3Far(K, { w: this.w, flats: true, seaZ2: -2600 });
    cove3Mud(K, { x1: -1600, x2: this.w + 1600, y: 459, h: 140, z1: -2650, z2: 160, n: 30, col: '#6a5640' });
    // the deep, sucky mud past the sign
    for (let i = 0; i < 7; i++) K.cyl({ x: 2330 + i * 60 + cove3H(i) * 40, y: 459.4 + i * 0.05, z: -60 + cove3H(i * 3) * 120, r: 70 + cove3H(i * 5) * 40, h: 1, col: '#3e3024', rough: 0.55, cast: false, seg: 18 }).scale.z = 0.6;
    for (let i = 0; i < 6; i++) { const x = -300 + i * 560 + cove3H(i * 3) * 200, g = K.group({ x, y: 462, z: -900 - i * 160 }); g.rotation.set(0.05, 0, (cove3H(i) - 0.5) * 0.4); K.into(g, () => { cove3Hull(K, { x1: -90, x2: 90, deck: -32, keel: 14, beam: 34, zc: 0, bowLeft: i % 2 === 0, p: 0.6, col: [C3.teal, C3.yellow, C3.red, '#7a5ac8', C3.green, C3.blue][i], nu: 12, nv: 8, deckCol: '#a07a50' }); K.cyl({ x: 0, y: -32, z: 0, r: 3, h: 120, col: '#8a6a4a' }); }); }
    K.motes({ x1: 2320, x2: 2600, y1: 440, y2: 462, z1: -40, z2: 60, n: 16, kind: 'rise', col: '#e8e0d0', size: 7, opacity: 0.5, add: false });
    cove3Boot(K, 2470, 470, 20, 0.5, C3.yellow, 0.4).rotation.z = -0.4;
    // the dock overhead (the ladder comes down from it), on its pilings
    K.box({ x: -300, y: 152, w: 2160, h: 32, d: 860, z: -280, col: '#bf8658', tex: 'planks', tile: 110 });
    K.box({ x: -300, y: 152, w: 2170, h: 10, d: 866, z: -280, col: '#8a5a38' });
    for (let x = 120; x < 780; x += 110) for (const z of [-660, -380, -110]) { K.cyl({ x, y: 470, z, r: 11, h: 320, col: '#6e4024', tex: 'bark' }); K.cyl({ x, y: 470, z, r: 12, h: 150, col: '#3f5a3a', rough: 1 }); }
    for (let x = 120; x < 640; x += 110) { const b = K.cyl({ x: x + 55, y: 300, z: -660, r: 4, h: 170, col: '#6a4428' }); b.rotation.z = 0.8; b.position.set(x + 55, -240, -660); }
    for (let x = 30; x < 780; x += 60) K.cyl({ x, y: 152 + 20 + cove3H(x) * 20, z: 140, r: 2, h: 20 + cove3H(x) * 20, col: C3.weed });
    K.motes({ x1: 120, x2: 760, y1: 160, y2: 460, z1: 100, z2: 140, n: 12, kind: 'fall', col: '#c8ecff', size: 5, opacity: 0.8 });
    // the old harbor wall (weed below the waterline)
    K.box({ x: -700, y: 470, w: 1600, h: 420, d: 900, z: -760, col: '#bfb29c', tex: 'stone', tile: 80 });
    K.box({ x: -700, y: 470, w: 1606, h: 170, d: 906, z: -760, col: '#6f8a62', tex: 'stone', tile: 80, rough: 1 });
    // ---- the Lucky Haddock, stranded
    const H1 = { x1: 1080, x2: 1530, deck: 250, keel: 492, beam: 76, zc: -8, bowLeft: true, p: 0.45, col: C3.red, stripe: C3.cream, bottom: '#5f7f55', bottomV: 0.36, deckCol: '#c9a070' };
    cove3Hull(K, H1);
    for (const x of [1170, 1260, 1350, 1440]) { const [z, rx] = cove3HullPt(H1, x, 320); K.torus({ x, y: 320, z: z + 2, r: 13, t: 3.5, col: C3.brass, metal: 0.8, rough: 0.3, rx: -rx }); const d = K.cyl({ x, y: 320, z: z + 1, r: 11, h: 2, col: '#cfeeff', rough: 0.1, metal: 0.2 }); d.rotation.x = Math.PI / 2 - rx; d.position.set(x, -320, z + 1); }
    { const [z, rx] = cove3HullPt(H1, 1305, 372); K.picture({ x: 1305, y: 368, z: z + 8, w: 200, h: 30, alpha: true, key: 'c3haddock', res: 3, draw(c, w, h) { c.font = '800 20px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 5; c.strokeStyle = '#7a2a22'; c.strokeText('LUCKY HADDOCK', w / 2, h / 2); c.fillStyle = '#fff8ea'; c.fillText('LUCKY HADDOCK', w / 2, h / 2); } }).rotation.x = -rx; }
    { const [z] = cove3HullPt(H1, 1505, 300); cove3LifeRing(K, 1505, 300, z + 6, 13); }
    for (let x = 1094; x < 1520; x += 26) K.box({ x, y: 250, z: -70, w: 4, h: 22, d: 4, col: C3.wood });
    K.box({ x: 1305, y: 230, z: -70, w: 440, h: 5, d: 6, col: C3.woodL });
    K.extrude({ pts: [[1500, 380], [1556, 392], [1548, 470], [1480, 470]], d: 10, z: -8, col: '#8a5a35' });
    K.rope({ pts: [[1086, 300, 10], [1040, 400, 20], [990, 466, 30]], r: 2.4, col: C3.iron });
    // wheelhouse, mast with a furled sail, net, crate and coil on deck
    K.box({ x: 1312, y: 250, z: -30, w: 124, h: 100, d: 100, col: C3.cream, tex: 'planks', tile: 30 });
    K.window({ x: 1285, y: 204, z: 22, w: 32, h: 28, frame: C3.blue });
    K.box({ x: 1340, y: 250, z: 22, w: 34, h: 62, d: 4, col: C3.blue, r: 3 }); K.torus({ x: 1340, y: 216, z: 25, r: 6, t: 2, col: C3.brass, metal: 0.8 });
    K.cyl({ x: 1357, y: 150, z: -40, r: 4, h: 26, col: C3.slate });
    K.cyl({ x: 1180, y: 250, z: -20, r: 5, rt: 4, h: 240, col: '#8a6040', tex: 'bark' });
    const boom = K.cyl({ x: 1180, y: 64, z: -20, r: 3.5, h: 100, col: '#8a6040' }); boom.rotation.z = Math.PI / 2; boom.position.set(1180, -64, -20);
    K.sphere({ x: 1181, y: 80, z: -20, r: 14, sx: 3, sy: 0.9, col: '#fff8ea', rough: 1 });
    for (const [a, b] of [[[1180, 14, -20], [1086, 246, -20]], [[1180, 14, -20], [1250, 146, -20]], [[1180, 14, -20], [1380, 146, -50]]]) K.rope({ pts: [a, b], r: 0.9, col: '#5a4a3a', seg: 2 });
    K.flag({ x: 1180, y: 14, z: -20, h: 1, w: 34, fh: 16, col: C3.blue });
    K.picture({ x: 1440, y: 210, z: -40, w: 80, h: 70, alpha: true, key: 'c3net2', draw(c, w, h) { c.strokeStyle = 'rgba(60,50,70,.75)'; c.lineWidth = 1.3; for (let x = 0; x <= w; x += 9) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 2, h); c.stroke(); } for (let y = 2; y < h; y += 9) { c.beginPath(); c.moveTo(0, y); c.quadraticCurveTo(w / 2, y + 8, w, y); c.stroke(); } } });
    cove3Crate(K, 1126, 250, -40, 30, 20, '#b9824e', 'COD'); cove3Coil(K, 1214, 250, -40, 13);
    // rocks with barnacles, posts, starfish, kelp, shells
    for (const [x, s] of [[395, 1.3], [1017, 1], [2435, 1.6]]) { K.rock({ x, y: 462, z: -60, s, col: '#8d8aa8' }); K.rock({ x: x + 30 * s, y: 462, z: -40, s: s * 0.6, col: '#9d9ab6' }); for (let i = 0; i < 6; i++) K.sphere({ x: x - 20 + i * 9, y: 446 - (i % 2) * 8, z: -30, r: 2.4, col: '#ece4d0', ico: 0 }); }
    cove3LobsterPot(K, 612, 470, -30, 44, 26);
    for (const [x, h] of [[860, 56], [1660, 70], [2205, 64]]) { K.cyl({ x, y: 466, z: -40, r: 8, h, col: '#6e4024', tex: 'bark' }); K.cyl({ x, y: 466, z: -40, r: 8.6, h: h * 0.5, col: '#4f7f48', rough: 1 }); }
    cove3GullSit(K, 862, 404, -40, 0.55); cove3GullSit(K, 2208, 396, -40, 0.5, -1);
    for (const [x, z, col] of [[320, 40, '#ff8a5b'], [960, 60, C3.yellow], [2040, 30, '#ff8fb8'], [700, -120, '#ff8a5b'], [1800, -200, C3.yellow]]) { const st = K.extrude({ pts: Array.from({ length: 10 }, (_, i) => { const a = i / 10 * TAU, r = i % 2 ? 5 : 13; return [x + Math.cos(a) * r, Math.sin(a) * r]; }), d: 3, col, z: 0 }); st.rotation.x = -Math.PI / 2; st.position.set(0, -458, z); }
    for (const [x, z] of [[420, -10], [1030, -30], [2440, 0]]) for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.35; const t = K.cyl({ x: x + Math.cos(a) * 5, y: 458, z, r: 1.6, h: 12, col: ['#ff8fb8', '#ff6a8a', '#ffb0c8'][i % 3] }); t.rotation.z = (i - 2) * 0.35; }
    for (const [x, len] of [[1620, 120], [2120, 90], [470, 70]]) K.rope({ pts: Array.from({ length: 6 }, (_, i) => [x + i * len / 5, 456 + Math.sin(i * 1.7 + x) * 3, -20 + i * 4]), r: 3, col: '#4f9e52' });
    // the beached rowboat that hides a bottle
    { const g = K.group({ x: 1930, y: 470, z: -70, rz: 0.12 }); K.into(g, () => { cove3Hull(K, { x1: -90, x2: 90, deck: -46, keel: 8, beam: 34, zc: 0, bowLeft: false, p: 0.6, col: '#a0623d', nu: 14, nv: 8, deckCol: '#7a5a3a' }); K.picture({ x: 0, y: -26, z: 34, w: 60, h: 16, alpha: true, key: 'c3leaky', draw(c, w, h) { c.font = '800 12px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#2a2030'; c.fillText('LEAKY', w / 2, h / 2); } }); const oar = K.cyl({ x: 60, y: -52, r: 2.5, h: 60, col: C3.woodL }); oar.rotation.z = -0.5; }); }
    cove3Sign(K, 2240, 460, -20, tide ? '' : 'DEEP MUD! Boots only', { postH: 70, w: 150 });
    cove3Fore(K, this, ['rocks'], 520, 200, '#6a5640');
    for (let i = 0; i < 2; i++) { const g = cove3GullFly(K, { s: 0.8 }); const ph = i * 2.7; K.anim((t) => { g.userData.flap(t + ph); g.position.set(700 + i * 900 + Math.sin(t * 0.25 + ph) * 600, -(70 + i * 50 + Math.sin(t * 0.7 + ph) * 25), -700 - i * 400); g.rotation.y = Math.cos(t * 0.25 + ph) > 0 ? 0 : Math.PI; }); }
  };
})();

// a toothed gear (extruded, with an axle hole), centred on (x, y)
function cove3GearGeo(T3, r, teeth, d = 10, hole = 0.22) {
  const key = 'c3gear' + r + '|' + teeth + '|' + d;
  return M3.geo(key, () => {
    const sh = new T3.Shape(), n = teeth * 4;
    for (let i = 0; i <= n; i++) { const a = i / n * TAU, k = i % 4, rr = k === 1 || k === 2 ? r + r * 0.16 + 3 : r; (i ? sh.lineTo : sh.moveTo).call(sh, Math.cos(a) * rr, Math.sin(a) * rr); }
    const hp = new T3.Path(); hp.absarc(0, 0, r * hole, 0, TAU, true); sh.holes.push(hp);
    for (let k = 0; k < 4; k++) { const a = k * TAU / 4 + 0.4, cx = Math.cos(a) * r * 0.58, cy = Math.sin(a) * r * 0.58, w = new T3.Path(); w.absarc(cx, cy, r * 0.2, 0, TAU, true); if (r > 24) sh.holes.push(w); }
    const g = new T3.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelSize: 1.2, bevelThickness: 1.2, bevelSegments: 1, curveSegments: 10 }); g.translate(0, 0, -d / 2); return g;
  });
}
function cove3Gear(K, o) { const m = new K.T.Mesh(cove3GearGeo(K.T, o.r, o.teeth || 10, o.d || 10), M3.std(o.col || C3.brass, { metal: o.metal ?? 0.8, rough: o.rough ?? 0.32 })); m.position.set(o.x || 0, -(o.y || 0), o.z || 0); m.castShadow = m.receiveShadow = true; if (o.ry) m.rotation.y = o.ry; return K.add(m, { dynamic: o.dynamic, parent: o.parent }); }
// a rock ledge platform: slab on top (y 0), boulders under it back to the ground
const cove3RockLedge = (groundDy, col = '#a49eb4') => (K, p) => {
  K.box({ x: p.w / 2, y: 26, z: -6, w: p.w + 8, h: 28, d: 104, col, tex: 'stone', tile: 60, r: 10 });
  const list = [], n = Math.max(3, Math.round(groundDy / 40)); for (let i = 0; i <= n; i++) list.push({ x: p.w * (0.25 + cove3H(i + p.x) * 0.5), y: 40 + (groundDy - 50) * (i / n), z: -84 + cove3H(i * 3) * 14, r: 44 + cove3H(i * 7) * 20 + i * 4, sx: 1.25, sy: 0.8, sz: 0.7 });   // set back: the pile's front stays behind the walking lane
  cove3Blobs(K, list, M3.col(col).clone().multiplyScalar(0.85).getStyle(), { ico: 1, flat: true, rough: 0.95 });
  for (let i = 0; i < 5; i++) K.sphere({ x: 10 + cove3H(i + p.x) * (p.w - 20), y: 14 + cove3H(i * 2) * 10, z: 46, r: 2.4, col: '#ece4d0', ico: 0 });
};
// branchy coral
function cove3Coral(K, x, y, z, col, s = 1, seed = 0) {
  const br = (x0, y0, a, len, d) => { if (d > 3 || len < 7) return; const x1 = x0 + Math.cos(a) * len, y1 = y0 + Math.sin(a) * len; const c = K.cyl({ x: (x0 + x1) / 2, y: (y0 + y1) / 2 + len / 2, z, r: (5 - d) * s, rt: (4 - d) * s, h: len, col: d % 2 ? M3.col(col).clone().multiplyScalar(0.88).getStyle() : col, seg: 6 }); c.position.set((x0 + x1) / 2, -(y0 + y1) / 2, z); c.rotation.z = -(a + Math.PI / 2); br(x1, y1, a - 0.45 - cove3H(seed + d * 3 + x0) * 0.3, len * 0.72, d + 1); br(x1, y1, a + 0.4 + cove3H(seed + d * 5 + y0) * 0.3, len * 0.7, d + 1); };
  br(x, y, -Math.PI / 2 - 0.25, 30 * s, 0); br(x + 6 * s, y, -Math.PI / 2 + 0.3, 26 * s, 1);
}
function cove3Anchor(K) {
  const rust = '#8a5a3a';
  K.cyl({ x: 0, y: -10, r: 7, h: 140, col: rust, metal: 0.5, rough: 0.7 });
  const arm = K.torus({ x: 0, y: -66, r: 60, t: 7, col: rust, metal: 0.5, rough: 0.7, arc: Math.PI - 0.7, seg: 18 }); arm.rotation.z = Math.PI + 0.35;
  for (const k of [-1, 1]) { const f = K.cone({ x: k * 57, y: -44, r: 13, h: 26, col: rust, metal: 0.5, rough: 0.7, seg: 4 }); f.rotation.z = -k * 0.6; }
  K.box({ x: 0, y: -122, w: 88, h: 14, d: 14, col: rust, metal: 0.5, rough: 0.7, r: 5 });
  K.torus({ x: 0, y: -162, r: 13, t: 4.5, col: rust, metal: 0.5, rough: 0.7, ry: Math.PI / 2, seg: 16 });
  for (let i = 0; i < 6; i++) K.sphere({ x: -36 + i * 14, y: -30 + Math.abs(i - 2.5) * 5, z: 6, r: 5, sy: 0.5, col: C3.weed });
}

// ============================================================
// THE SUNKEN SEABED: the wreck of the Merry Margery
// (clue: from OUTSIDE, exactly 5 round portholes, 3 masts, 2 cannons)
// ============================================================
const COVE_MM = { x1: 2470, x2: 3360, deck: 400, keel: 640, beam: 136, zc: -152, bowLeft: true, p: 0.5, knee: 0.9, col: '#6a4a3a', bottom: '#4f6a48', bottomV: 0.4, stripe: '#8a5a3a', deckCol: '#8a6a4a', nu: 40 };
const COVE_MASTS = [[2705, 256, true], [2962, 140, false], [3215, 306, true]];
(() => {
  const sc = SCENES.cove_seabed, MZ = -46;
  sc.plats[0].model3d = cove3RockLedge(108); sc.plats[1].model3d = cove3RockLedge(210, '#b0a8c0'); sc.plats[2].model3d = cove3RockLedge(90, '#a0b8c9');
  // the deck edge you walk along
  sc.plats[3].model3d = (K, p) => { K.box({ x: p.w / 2, y: 10, z: -14, w: p.w, h: 10, d: 60, col: '#9a7656', tex: 'planks', tile: 50 }); K.box({ x: p.w / 2, y: 0, z: -42, w: p.w, h: 8, d: 10, col: '#8a5a3a' }); };
  // the yards: a spar with a board top
  for (const i of [4, 5, 7]) sc.plats[i].model3d = (K, p) => {
    const sp = K.cyl({ x: p.w / 2, y: 18, z: MZ, r: 6, h: p.w + 30, col: '#a0623d', tex: 'bark' }); sp.rotation.z = Math.PI / 2; sp.position.set(p.w / 2, -12, MZ);
    K.box({ x: p.w / 2, y: 6, z: -22, w: p.w, h: 6, d: 64, col: '#a0623d', tex: 'planks', tile: 30 });
    for (const ex of [6, p.w - 6]) K.sphere({ x: ex, y: 3, z: 8, r: 2.4, col: C3.iron });
  };
  // the crow's nest
  sc.plats[6].model3d = (K, p) => {
    K.cyl({ x: 42, y: 36, z: MZ, rt: 46, rb: 36, h: 36, col: '#a0623d', tex: 'planks', tile: 30, seg: 18 });
    K.cyl({ x: 42, y: 2, z: MZ, r: 48, h: 6, col: '#8a5a3a', seg: 18 });
  };
  cove3Hazards(sc, (h, i) => i < 2 ? cove3HzCrab(i ? '#d9583a' : '#ef6a4a', i ? 1.2 : 1) : cove3HzGeyser);
  sc.actors.find((a) => a.name === 'Lady Pinchworth').model3d = (K) => cove3Pinchworth(K);
  sc.actors.find((a) => a.name === 'Admiral Squawk').model3d = (K, a) => { const sq = cove3GullFly(K, { s: 1.8 }); let hat; K.into(sq, () => { K.cyl({ x: 14, y: -14, r: 7, rt: 6, h: 6, col: C3.blue }); hat = K.group({ x: 22, y: 10, dynamic: true }); K.into(hat, () => { K.cyl({ x: 0, y: 0, r: 10, h: 26, col: '#4a3a2a' }); K.cyl({ x: 0, y: 0, r: 16, h: 3, col: '#4a3a2a' }); K.cyl({ x: 0, y: -4, r: 10.5, h: 5, col: C3.red }); }); }); return (t) => { sq.userData.flap(t * 1.5); sq.scale.x = 1.8 * (a.f || 1); hat.visible = !!a.carry; }; };
  sc.over2d = function (c) {
    const m = coveMuckleSea();
    if (m && (m.cond ? m.cond() : true) && m.quip) drawBubble(c, m.x, m.y - 190, m.quip.text, 'Mortimer Muckle', { maxW: 220 });
    if (F('cove_gear_drop') && !S.collected.cove_gear_big_p) sparkleDraw(c, 2975 + Math.sin(T * 5) * 4, 356);
  };
  sc.set3d = function (K) {
    cove3Sky(K, { w: this.w, sunX: 700 });
    cove3Far(K, { w: this.w, flats: true, seaZ2: -3000, seed: 4 });
    // the town and its clocktower, high on the shore behind you
    cove3Bluff(K, { x1: -2600, x2: 1700, y: 600, h: 360, z: -2300, d: 400, col: '#c4ae86' });
    cove3Tower(K, { x: 280, y: 250, z: -2400, s: 0.6 });
    for (let k = 0; k < 8; k++) cove3Home(K, { x: -700 + k * 150 + (k > 3 ? 260 : 0), y: 255 + Math.abs(k - 4) * 6, z: -2380 - (k % 2) * 60, w: 120, h: 86, d: 90, wall: [C3.pink, C3.mint, C3.butter, C3.lilac][k % 4], roof: [C3.red, '#4a7bd8', C3.green, C3.purple][(k + 1) % 4], wins: 1, gable: k % 2 === 1 });
    cove3Mud(K, { x1: -1600, x2: this.w + 1600, y: 559, h: 160, z1: -3050, z2: 160, n: 36, col: '#7a6248', stones: 18 });
    // ---- whale skeleton
    for (let i = 0; i < 7; i++) { const r = K.torus({ x: 290 + i * 30, y: 560, z: -150, r: 72 - Math.abs(i - 2) * 7, t: 5, col: '#f3ead6', arc: Math.PI, seg: 16 }); r.rotation.set(0, 1.0, 0); }
    for (let i = 0; i < 9; i++) K.sphere({ x: 250 + i * 26, y: 552 - Math.sin(i / 8 * Math.PI) * 14, z: -150, r: 10, col: '#f3ead6', ico: 1, flat: true });
    cove3Blobs(K, [{ x: 200, y: 532, z: -150, r: 32, sx: 1.3, sy: 0.8 }, { x: 234, y: 542, z: -150, r: 22 }], '#f3ead6', { ico: 1, flat: true });
    K.sphere({ x: 206, y: 528, z: -122, r: 8, col: '#4a3a3a' });
    // ---- rocks, anemones, urchins, coral, kelp, shells
    for (const [x, s, col] of [[1240, 1.8, '#c9a0b8'], [2285, 1.3, '#a0b8c9'], [635, 1, '#a8a4c0'], [1510, 0.9, '#b8a8c0']]) { K.rock({ x, y: 562, z: -90, s, col }); K.rock({ x: x + 40 * s, y: 562, z: -60, s: s * 0.6, col }); for (let i = 0; i < 8; i++) K.sphere({ x: x - 26 * s + i * 7 * s, y: 548 - (i % 3) * 8 * s, z: -60 + 20 * s, r: 2.2, col: '#ece4d0', ico: 0 }); }
    for (const [x, col] of [[1210, '#ff6a8a'], [2270, '#9b7bff'], [630, '#ff8a5b']]) { K.sphere({ x, y: 538, z: -40, r: 7, sy: 0.7, col }); for (let i = 0; i < 7; i++) { const t = K.cyl({ x: x + (i - 3) * 2.5, y: 534, z: -40, r: 1.6, h: 12, col }); t.rotation.z = (i - 3) * 0.3; } }
    for (const x of [880, 1530, 2150]) { K.sphere({ x, y: 562, z: -10, r: 9, sy: 0.7, col: '#5a3a6a' }); for (let i = 0; i < 10; i++) { const sp = K.cyl({ x, y: 562, z: -10, r: 0.8, h: 30, col: '#3a2a4a' }); sp.rotation.set((cove3H(i) - 0.5) * 2, 0, (i - 4.5) * 0.3); sp.position.set(x, -556, -10); } }
    for (const [x, col, s] of [[150, '#ff8fb8', 1], [880, C3.yellow, 0.9], [1460, '#ff8a5b', 1.1], [2060, '#9b7bff', 0.9], [1330, '#ff8fb8', 0.6], [470, C3.teal, 0.7]]) cove3Coral(K, x, 564, -70, col, s, x);
    for (const x of [420, 1350, 1990, 2380]) K.rope({ pts: Array.from({ length: 6 }, (_, i) => [x + i * 22, 558 + Math.sin(i * 1.7 + x) * 3, -30 + i * 3]), r: 3, col: '#4f9e52' });
    for (let i = 0; i < 22; i++) { const x = 100 + cove3H(i * 7.7) * 2300, z = -100 + cove3H(i * 2.1) * 220; K.sphere({ x, y: 559, z, r: 5 + cove3H(i) * 4, sy: 0.4, col: ['#f3e3d0', '#ffd6c8', '#e8d8f0'][i % 3], ico: 1 }); }
    for (const [x, z, col] of [[260, 40, '#ff8a5b'], [1240, 70, C3.yellow], [2080, 30, C3.teal]]) { const st = K.extrude({ pts: Array.from({ length: 10 }, (_, i) => { const a = i / 10 * TAU, r = i % 2 ? 5 : 13; return [x + Math.cos(a) * r, Math.sin(a) * r]; }), d: 3, col }); st.rotation.x = -Math.PI / 2; st.position.set(0, -558, z); }
    // ---- the giant clam (breathes open and shut)
    { const g = K.group({ x: 1000, y: 560, z: -20 }); let lid;
      K.into(g, () => { K.sphere({ x: 0, y: -2, r: 70, sx: 1, sy: 0.3, sz: 0.6, col: '#a8c8e0', rough: 0.5 }); K.sphere({ x: 0, y: -12, r: 52, sy: 0.18, sz: 0.4, col: '#ffd6e0', glow: 0.3, emissive: '#ff9ab0' });
        lid = K.group({ x: 0, y: -10, z: -38, dynamic: true }); K.into(lid, () => { K.sphere({ x: 0, y: -4, z: 38, r: 72, sx: 1, sy: 0.42, sz: 0.62, col: '#bcd8ec', rough: 0.5 }); for (let i = -3; i <= 3; i++) K.box({ x: i * 16, y: -26, z: 38, w: 4, h: 4, d: 80, col: '#9ab8d0', ry: i * 0.12 }); for (let i = 0; i < 5; i++) K.sphere({ x: -36 + i * 18, y: -26 - (i % 2) * 4, z: 52, r: 3, col: '#ece4d0' }); }); });
      K.anim(() => { const op = coveClamOpen() ? Math.min(1, (coveClam % 5) / 0.3, (2.3 - coveClam % 5) / 0.3) : 0; lid.rotation.x = -0.75 * op; }); }
    // ---- Muckle's dig site
    for (const [x, w] of [[1580, 60], [1660, 44], [1850, 56]]) { K.cyl({ x, y: 559.5, z: -20, r: w, h: 1, col: '#2a1e14', cast: false }).scale.z = 0.35; K.sphere({ x: x + w + 8, y: 556, z: -40, r: 26, sy: 0.45, sz: 0.6, col: '#8a6e4a', rough: 1 }); }
    { const g = K.group({ x: 1900, y: 560, z: -50, rz: -0.25 }); K.into(g, () => { K.cyl({ x: 0, y: -20, r: 3.5, h: 92, col: '#8a6040' }); K.box({ x: 0, y: -108, w: 24, h: 8, d: 6, col: '#8a6040' }); K.box({ x: 0, y: 10, w: 28, h: 32, d: 4, col: '#9aa3b8', metal: 0.7, rough: 0.35 }); }); }
    { const g = K.group({ x: 1620, y: 560, z: -60, rz: 0.35 }); K.into(g, () => { K.cyl({ x: 0, y: 0, r: 3, h: 80, col: '#8a6040' }); const hd = K.torus({ x: 0, y: -78, r: 28, t: 3.5, col: '#9aa3b8', metal: 0.7, arc: 1.6, seg: 10 }); hd.rotation.z = Math.PI / 2 - 0.8 + Math.PI; }); }
    { const g = K.group({ x: 1720, y: 560, z: -70 }); K.into(g, () => { K.box({ x: -4, y: -10, w: 60, h: 26, d: 40, col: C3.green, r: 5 }); K.sphere({ x: -4, y: -34, r: 26, sy: 0.35, sz: 0.6, col: '#8a6e4a' }); K.cyl({ x: 18, y: -8, r: 9, h: 6, col: C3.slate, rx: Math.PI / 2 }).position.set(20, 8, 24); for (const k of [-1, 1]) { const hd = K.cyl({ x: -46, y: -28, z: k * 16, r: 2.5, h: 44, col: '#8a6040' }); hd.rotation.z = 1.05; } }); }
    K.box({ x: 1528, y: 560, z: -40, w: 6, h: 90, d: 6, col: '#8a6040' }); cove3Lantern(K, 1528, 498, -34, false, 0.9);
    cove3Sign(K, 1560, 560, -20, 'PRIVATE DIG — M.M.', { postH: 60, w: 150 });
    // ---- the old anchor (dragged aside by the grappling hook)
    { const g = K.group({ x: 1760, y: 566, z: -24, dynamic: true }); K.into(g, () => cove3Anchor(K)); M3.bake(g);
      const rope = K.when(K.rope({ pts: [[1910, 400, -20], [1860, 480, -10], [1910, 560, -10]], r: 2.6, col: '#d9b27a', dynamic: true }), () => F('cove_anchor') && coveAnchorT > 0.95);
      K.anim(() => { const ae = F('cove_anchor') ? 1 - Math.pow(1 - coveAnchorT, 3) : 0; g.position.x = 1760 + ae * 150; g.rotation.z = -(-0.5 + ae * 0.4); }); }
    // ---- Muckle, stuck in the mud bottom-first (and the stolen gear riding in his hat)
    { const mound = K.group({ dynamic: true }); K.into(mound, () => { K.sphere({ x: 0, y: -6, r: 54, sy: 0.85, sz: 0.7, col: '#6a5236', rough: 0.7 }); K.sphere({ x: -16, y: -34, z: 30, r: 9, sy: 0.4, col: '#8a7050' }); });
      const gear = K.group({ dynamic: true }); K.into(gear, () => cove3Gear(K, { r: 13, teeth: 10, d: 5, col: '#c98a2a' }));
      K.anim((t) => { const m = coveMuckleSea(), on = m && (m.cond ? m.cond() : true); mound.visible = !!(on && m.stuck); if (mound.visible) mound.position.set(m.x, -m.y, 30); gear.visible = !!(on && F('cove_flee') && !F('cove_gear_drop')); if (gear.visible) { gear.position.set(m.x + (m.face || 1) * 2, -(m.y - 172), 14); gear.rotation.z = -t * 3; } }); }
    // ================= the wreck of the Merry Margery =================
    const MM = COVE_MM;
    cove3Hull(K, MM);
    K.box({ x: 2915, y: 404, z: -28, w: 860, h: 12, d: 14, col: '#8a5a3a' });
    K.box({ x: 2915, y: 404, z: -280, w: 860, h: 26, d: 12, col: '#8a5a3a' });
    // the FIVE round portholes ("her round eyes")
    for (let i = 0; i < 5; i++) {
      const x = 2770 + i * 110, [z, rx] = cove3HullPt(MM, x, 436);
      const pg = K.group({ x, y: 436, z: z + 1 }); pg.rotation.x = -rx;
      K.into(pg, () => { K.torus({ x: 0, y: 0, z: 3, r: 16, t: 4.6, col: '#e0b04e', metal: 0.85, rough: 0.28, seg: 28 }); const gl = K.cyl({ x: 0, y: 0, z: 0, r: 12, h: 4, col: '#1a2a3a', rough: 0.05, metal: 0.3, seg: 24 }); gl.rotation.x = Math.PI / 2; gl.position.set(0, 0, 1); K.sphere({ x: -4, y: -4, z: 3, r: 3, sy: 0.6, col: '#a8d8f0', glow: 0.6, ico: 1 }); for (let k = 0; k < 8; k++) K.sphere({ x: Math.cos(k * TAU / 8) * 16, y: Math.sin(k * TAU / 8) * 16, z: 7, r: 1.6, col: '#8a6a2a', ico: 0 }); });
    }
    // the TWO cannons, sleeping in their ports ("her sleeping thunder")
    for (const x of [2840, 3170]) {
      const [z, rx] = cove3HullPt(MM, x, 482), cg = K.group({ x, y: 482, z }); cg.rotation.x = -rx;
      K.into(cg, () => { K.box({ x: 0, y: 20, z: 2, w: 46, h: 40, d: 6, col: '#2a1a1a', r: 2 }); K.box({ x: 0, y: 24, z: 4, w: 54, h: 6, d: 8, col: '#4a3226' }); const b = K.cyl({ x: 0, y: 0, rb: 11, rt: 9, h: 52, col: '#3a3350', metal: 0.6, rough: 0.4, seg: 16 }); b.rotation.x = Math.PI / 2 + 0.12; b.position.set(0, 2, 26); K.torus({ x: 0, y: 0, z: 52, r: 10, t: 3, col: '#4a4458', metal: 0.6, seg: 16 }).position.set(0, -4, 52); const bore = K.cyl({ x: 0, y: 0, r: 6, h: 2, col: '#08080e', seg: 14 }); bore.rotation.x = Math.PI / 2 + 0.12; bore.position.set(0, -4, 53); });
    }
    // the breach in the hull (the way in, Lady Pinchworth's doorway)
    { const [z, rx] = cove3HullPt(MM, 2655, 515); const g = K.group({ x: 0, y: 0, z: z + 2 }); g.rotation.x = -rx * 0.5; K.into(g, () => { K.extrude({ pts: [[2610, 562], [2614, 486], [2636, 470], [2662, 482], [2690, 472], [2698, 562]], d: 6, col: '#120a12' }); for (const [sx, sy, a] of [[2614, 486, -2.2], [2636, 470, -1.5], [2662, 482, -1.2], [2690, 472, -0.6]]) { const sp = K.cone({ x: sx, y: sy, z: 4, r: 4, h: 14, col: '#8a5a3a' }); sp.rotation.z = a; sp.position.set(sx, -sy, 4); } }); }
    { const [z, rx] = cove3HullPt(MM, 3070, 525); K.picture({ x: 3070, y: 522, z: z + 12, w: 200, h: 28, alpha: true, key: 'c3mmname', res: 3, draw(c, w, h) { c.font = '800 17px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 4; c.strokeStyle = '#2a1a14'; c.strokeText('MERRY MARGERY', w / 2, h / 2); c.fillStyle = '#f3e6c8'; c.fillText('MERRY MARGERY', w / 2, h / 2); } }).rotation.x = -rx; }
    // barnacles and weed on the lower hull
    for (let i = 0; i < 40; i++) { const x = 2520 + cove3H(i * 2.3) * 800, y = 505 + cove3H(i * 5.1) * 50; if (x > 2960 && x < 3180) continue; const [z] = cove3HullPt(MM, x, y); K.sphere({ x, y, z: z + 1, r: 2 + cove3H(i) * 2.5, col: '#ece4d0', ico: 0 }); }
    for (let x = 2500; x < 3340; x += 46) K.cyl({ x, y: 404 + 26 + cove3H(x) * 18, z: -14, r: 1.8, h: 26 + cove3H(x) * 18, col: '#3f7f44' });
    // figurehead and rudder
    { const g = K.group({ x: 2468, y: 408, z: MM.zc }); K.into(g, () => { K.extrude({ pts: [[0, 0], [-26, -6], [-30, -26], [-22, -34], [-14, -28], [-12, -14], [4, -10]], d: 18, col: '#c9a24a', bevel: 2 }); K.sphere({ x: -24, y: -32, r: 7, col: '#c9a24a', metal: 0.4 }); }); }
    K.extrude({ pts: [[3336, 450], [3392, 470], [3380, 566], [3320, 566]], d: 16, z: MM.zc, col: '#5a3e30' });
    // the THREE masts ("her tall trees"), with shrouds
    for (const [x, top, broken] of COVE_MASTS) {
      K.cyl({ x, y: 404, z: MZ, r: 9, rt: 7.5, h: 404 - top, col: '#8a6040', tex: 'bark' });
      for (let y = top + 24; y < 392; y += 46) K.cyl({ x, y, z: MZ, r: 10, h: 5, col: C3.iron, metal: 0.5 });
      if (broken) for (let k = 0; k < 3; k++) { const sp = K.cone({ x: x - 5 + k * 5, y: top, z: MZ + (k - 1) * 3, r: 3.5, h: 10 + (k % 2) * 8, col: '#a07a50' }); sp.rotation.z = (k - 1) * 0.3; }
      for (const [dx, dz] of [[-70, -14], [60, -14], [-60, -282], [50, -282]]) K.rope({ pts: [[x, top + 6, MZ], [x + dx, 396, dz]], r: 0.9, col: '#3a2e26', seg: 2 });
    }
    K.cyl({ x: 2962, y: 140, z: MZ, r: 2.5, h: 34, col: C3.iron }); K.flag({ x: 2962, y: 112, z: MZ, h: 1, w: 36, fh: 20, col: '#3a3350' });
    // tattered sails hanging from the yards
    for (const [x, y, w, key] of [[2705, 312, 60, 1], [2960, 300, 140, 2], [3215, 322, 44, 3]]) K.picture({ x, y: y + 30, z: MZ - 10, w, h: 56, alpha: true, key: 'c3sail' + key, draw(c, ww, hh) { c.fillStyle = 'rgba(240,232,210,.94)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(ww, 0); for (let i = 6; i >= 0; i--) c.lineTo(i * ww / 6, hh * (0.4 + cove3H(i + key * 9) * 0.6)); c.closePath(); c.fill(); c.strokeStyle = 'rgba(120,100,70,.4)'; c.lineWidth = 1; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(i * ww / 4, 0); c.lineTo(i * ww / 4 + 4, hh * 0.5); c.stroke(); } } });
    // cargo spilled on the deck, a gull on the bow
    K.barrel({ x: 3060, y: 400, z: -140, s: 0.8, col: '#7a5236' }); cove3Coil(K, 2800, 400, -150, 13);
    cove3GullSit(K, 2490, 398, MM.zc + 40, 0.55); cove3GullSit(K, 1180, 492, -60, 0.5, -1);
    cove3Fore(K, this, ['rocks', 'rocks'], 470, 120, '#7a6248');
    for (let i = 0; i < 2; i++) { const g = cove3GullFly(K, { s: 0.8 }); const ph = i * 2.7; K.anim((t) => { g.userData.flap(t + ph); g.position.set(900 + i * 1400 + Math.sin(t * 0.25 + ph) * 600, -(60 + i * 40 + Math.sin(t * 0.7 + ph) * 25), -800 - i * 400); g.rotation.y = Math.cos(t * 0.25 + ph) > 0 ? 0 : Math.PI; }); }
  };
})();

// ============================================================
// interiors
// ============================================================
// a room: back wall (wallpaper + wainscot), ceiling with beams, angled side walls
function cove3Room(K, sc, o) {
  const w = sc.w, bz = o.bz ?? -260, gy = sc.grounds[0][2], top = o.top ?? 0;
  K.box({ x: w / 2, y: gy + 40, z: bz - 20, w: w + 900, h: gy + 40 - top + 200, d: 40, col: o.wall, tex: o.wallTex || 'wallpaper', tile: o.wallTile || 140 });
  if (o.wain) { K.box({ x: w / 2, y: gy, z: bz + 6, w: w + 900, h: gy - o.wainY, d: 12, col: o.wain, tex: o.wainTex || 'planks', tile: 60 }); K.box({ x: w / 2, y: o.wainY + 4, z: bz + 10, w: w + 900, h: 8, d: 18, col: o.rail || C3.cream, r: 2 }); }
  K.box({ x: w / 2, y: gy, z: bz + 12, w: w + 900, h: 12, d: 12, col: o.skirt || '#6a4428' });
  // ceiling and beams
  K.box({ x: w / 2, y: top + 10, z: (bz + 260) / 2, w: w + 900, h: 30, d: 300 - bz, col: o.ceil || '#7a5236', tex: 'planks', tile: 90 });
  for (let x = o.beam0 ?? 60; x < w + 300; x += o.beamStep ?? 280) K.box({ x, y: top + 34, z: (bz + 240) / 2, w: 28, h: 26, d: 280 - bz, col: o.beam || '#5a3a26', tex: 'planks', tile: 40 });
  K.box({ x: w / 2, y: top + 30, z: bz + 10, w: w + 900, h: 22, d: 22, col: o.beam || '#5a3a26' });
  // angled side walls framing the room
  if (o.sides !== false) for (const [x, k] of [[-30, 1], [w + 30, -1]]) { const m = K.box({ x, y: gy + 40, z: bz / 2 - 10, w: 30, h: gy + 40 - top + 60, d: -bz + 60, col: o.side || o.wall, tex: o.wallTex || 'wallpaper', tile: o.wallTile || 140 }); m.rotation.y = k * 0.35; }
}
// a window on the back wall showing the cove outside (bright, unlit) + optional light shaft
function cove3RoomWindow(K, x, y, z, w, h, o = {}) {
  K.box({ x, y: y + h / 2 + 8, z: z + 2, w: w + 18, h: h + 16, d: 10, col: o.frame || '#8a5a3a', r: 4 });
  K.picture({ x, y, z: z + 8, w, h, glow: 0.9, key: 'c3view' + w + 'x' + h + (coveTide() ? 't' : ''), res: 2, draw(c, ww, hh) { const g = c.createLinearGradient(0, 0, 0, hh); g.addColorStop(0, '#78c2ee'); g.addColorStop(0.55, '#bfe6f8'); g.addColorStop(1, '#ffe6c2'); c.fillStyle = g; c.fillRect(0, 0, ww, hh); c.fillStyle = 'rgba(255,246,210,.9)'; c.beginPath(); c.arc(ww * 0.78, hh * 0.2, Math.min(ww, hh) * 0.09, 0, TAU); c.fill(); c.fillStyle = '#b4cad9'; c.beginPath(); c.moveTo(0, hh * 0.6); c.quadraticCurveTo(ww * 0.3, hh * 0.42, ww * 0.55, hh * 0.56); c.lineTo(ww * 0.55, hh * 0.62); c.lineTo(0, hh * 0.62); c.fill(); c.fillStyle = coveTide() ? '#3c9fd0' : '#b8946a'; c.fillRect(0, hh * 0.62, ww, hh); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(ww * 0.1, hh * 0.63, ww * 0.3, 2); } });
  K.box({ x, y: y + h / 2, z: z + 12, w: 5, h, d: 4, col: o.mull || C3.cream }); K.box({ x, y: y + 2, z: z + 12, w, h: 5, d: 4, col: o.mull || C3.cream });
  K.box({ x, y: y + h / 2 + 12, z: z + 12, w: w + 26, h: 8, d: 22, col: o.mull || C3.cream, r: 2 });
  if (o.shaft) cove3Shaft(K, x, y, z + 20, w * 0.8, o.shaft[0], o.shaft[1], o.shaft[2] ?? 0.16);
}
// a soft additive light shaft from (x, y) falling to (x + dx, y2)
let _cove3ShaftTex = null;
function cove3Shaft(K, x, y, z, w, dx, y2, op = 0.16, col = '#ffe8b8') {
  const T3 = K.T; if (!_cove3ShaftTex) _cove3ShaftTex = M3.canvasTex('c3shaft', 64, 128, (c, w2, h2) => { const g = c.createLinearGradient(0, 0, w2, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w2, h2); const v = c.createLinearGradient(0, 0, 0, h2); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,1)'); c.globalCompositeOperation = 'destination-out'; c.fillStyle = v; c.fillRect(0, 0, w2, h2); });
  const len = Math.hypot(dx, y2 - y), g = new T3.PlaneGeometry(w, len); g.translate(0, -len / 2, 0);
  const m = new T3.Mesh(g, new T3.MeshBasicMaterial({ map: _cove3ShaftTex, color: new T3.Color(col), transparent: true, opacity: op, blending: T3.AdditiveBlending, depthWrite: false, side: T3.DoubleSide, fog: false }));
  m.position.set(x, -y, z); m.rotation.z = Math.atan2(dx, y2 - y); m.scale.x = 1; K.add(m);
  return m;
}
// a wall shelf platform with iron brackets back to the wall (top at local y 0)
const cove3ShelfPlat = (o = {}) => (K, p) => {
  const bz = o.bz ?? -90, col = o.col || C3.woodL;
  K.box({ x: p.w / 2, y: 12, z: -10, w: p.w, h: 12, d: o.d ?? 86, col, tex: 'planks', tile: 40, r: 2 });
  if (p.s === 'crumble') for (let i = 1; i < 3; i++) K.box({ x: p.w * i / 3, y: 13, z: -10, w: 3, h: 13, d: 88, col: '#3a2418' });
  // an arm under the board back to the wall, and a strut from the wall up to the arm's front end. (The strut used to be a
  // fixed angle whatever the room's depth: in a deep room it came up through the board and hung far down the wall.)
  for (const x of [12, p.w - 12]) {
    const zf = -52, run = zf - bz, drop = Math.min(40, run * 0.9), len = Math.hypot(run, drop);
    const b = K.box({ x, y: 0, z: 0, w: 7, h: 7, d: len, col: o.brk || C3.iron, metal: 0.5 }); b.rotation.x = -Math.atan2(drop, run); b.position.set(x, -(21 + drop / 2), (bz + zf) / 2);
    K.box({ x, y: 18, z: (bz - 50) / 2 + 6, w: 6, h: 6, d: -bz - 52, col: o.brk || C3.iron, metal: 0.5 });
  }
  if (o.goods) o.goods(K, p);
};
function cove3Loaf(K, x, y, z, col = '#d9a25a', s = 1) { K.sphere({ x, y: y - 7 * s, z, r: 14 * s, sx: 1.3, sy: 0.6, sz: 0.8, col, rough: 0.6 }); for (let i = -1; i <= 1; i++) K.box({ x: x + i * 8 * s, y: y - 12 * s, z: z + 2, w: 2, h: 2, d: 18 * s, col: M3.col(col).clone().multiplyScalar(0.75).getStyle(), ry: 0.6 }); }
// a small wall clock (stopped at 12, or running once the tide is back)
function cove3WallClock(K, x, y, z, r, rim = C3.brass) {
  K.cyl({ x, y, z, r: r * 1.15, h: 8, col: rim, metal: 0.6, rough: 0.35, rx: Math.PI / 2, seg: 28 }).position.set(x, -y, z);
  K.picture({ x, y, z: z + 5, w: r * 2, h: r * 2, alpha: true, key: 'c3wclock', res: 3, draw(c, w2) { const rr2 = w2 / 2; c.translate(rr2, rr2); c.fillStyle = '#fff8ea'; c.beginPath(); c.arc(0, 0, rr2, 0, TAU); c.fill(); c.fillStyle = '#2a2030'; for (let i = 0; i < 12; i++) { const a = i * TAU / 12; c.beginPath(); c.arc(Math.sin(a) * rr2 * 0.8, -Math.cos(a) * rr2 * 0.8, i % 3 ? rr2 * 0.04 : rr2 * 0.08, 0, TAU); c.fill(); } } });
  const hr = K.group({ x, y, z: z + 7, dynamic: true }), mn = K.group({ x, y, z: z + 8, dynamic: true });
  K.into(hr, () => K.box({ x: 0, y: 0, w: r * 0.12, h: r * 0.5, d: 2, col: '#2a2030' })); K.into(mn, () => K.box({ x: 0, y: 0, w: r * 0.08, h: r * 0.78, d: 2, col: '#2a2030' }));
  K.anim((t) => { const [ha, ma] = coveClockAngles(t); hr.rotation.z = -ha; mn.rotation.z = -ma; });
}
function cove3Pendant(K, x, y, z, light = true, col = '#ffd08a') {
  K.cyl({ x, y: y - 20, z, r: 1.2, h: y - 20, col: C3.slate });
  K.cyl({ x, y, z, rt: 6, rb: 22, h: 20, col: '#3a5a4a', metal: 0.4, rough: 0.5, seg: 16 });
  K.sphere({ x, y: y + 2, z, r: 7, col: '#fff0c0', glow: 3, cast: false });
  if (light) K.light({ x, y: y + 20, z: z + 20, col, int: 1.3, dist: 420 });
}

// ============================================================
// CRUMB'S BAKERY
// ============================================================
(() => {
  const sc = SCENES.cove_bakery;
  sc.floorZ = [-260, 140];
  const loaves = (K, p) => { for (let i = 0; i < 3; i++) cove3Loaf(K, 24 + i * 44, 0, -36, ['#d9a25a', '#c98a3a', '#e8b86a'][i]); };
  sc.plats[0].model3d = cove3ShelfPlat({ bz: -258, goods: loaves }); sc.plats[1].model3d = cove3ShelfPlat({ bz: -258, goods: loaves });
  sc.plats[2].model3d = cove3ShelfPlat({ bz: -258, goods: (K) => { for (let i = 0; i < 3; i++) { K.cyl({ x: 22 + i * 24, y: 0, z: -40, r: 9, h: 24, col: '#dff0ff', rough: 0.05, opacity: 0.55 }); K.cyl({ x: 22 + i * 24, y: -2, z: -40, r: 8, h: 12, col: ['#e8a050', '#c0504a', '#f3ead6'][i] }); K.cyl({ x: 22 + i * 24, y: -24, z: -40, r: 10, h: 4, col: C3.red }); } K.lathe({ x: 130, y: 0, z: -40, pts: [[16, 0], [18, -16], [0, -16]], col: '#c98a3a' }); } });
  sc.set3d = function (K) {
    const BZ = -260;
    cove3Room(K, this, { wall: '#ffeed2', wain: '#c85a48', wainY: 400, beam: '#7a4a30', ceil: '#8a5a3a' });
    // door, window with a sunbeam, pans, clock, cross-stitch
    K.box({ x: 137, y: 460, z: BZ + 4, w: 74, h: 108, d: 8, col: C3.cream, r: 3 }); K.box({ x: 137, y: 460, z: BZ + 8, w: 62, h: 100, d: 6, col: C3.red, tex: 'planks', tile: 30, r: 3 }); K.sphere({ x: 156, y: 410, z: BZ + 14, r: 4, col: C3.brass, metal: 0.8 });
    K.sign({ x: 137, y: 348, z: BZ + 10, w: 40, h: 12, text: 'OPEN', col: C3.cream, ink: '#a0402a', d: 3 });
    cove3RoomWindow(K, 260, 170, BZ, 120, 100, { shaft: [120, 460, 0.14] });
    K.box({ x: 195, y: 28, z: BZ + 30, w: 230, h: 8, d: 10, col: '#6a4428' });
    for (let i = 0; i < 5; i++) { const x = 100 + i * 46, r = 12 + (i % 3) * 3; K.cyl({ x, y: 44, z: BZ + 40, r: 1, h: 12, col: C3.slate }); K.cyl({ x, y: 44 + r * 2, z: BZ + 40, r, h: 5, col: '#c8783e', metal: 0.8, rough: 0.3, rx: Math.PI / 2 }).position.set(x, -(44 + r), BZ + 40); }
    cove3WallClock(K, 380, 116, BZ + 4, 24, '#a0623d');
    K.box({ x: 540, y: 392, z: BZ + 14, w: 140, h: 90, d: 6, col: '#c9a24a', metal: 0.5, r: 3 });
    K.picture({ x: 540, y: 345, z: BZ + 18, w: 124, h: 74, key: 'c3stitch', res: 3, draw(c, w, h) { c.fillStyle = '#fff8ea'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(232,82,74,.4)'; c.setLineDash([2, 2]); c.strokeRect(6, 6, w - 12, h - 12); c.setLineDash([]); c.fillStyle = '#e8524a'; c.font = '800 13px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('HOME IS WHERE', w / 2, 26); c.fillText('THE TIDE IS', w / 2, 44); coveBellShape(c, w / 2, 64, 7, '#4a7bd8'); } });
    // ovens with real fire light, hood and flue
    for (const x of [805, 905]) {
      K.box({ x, y: 460, z: BZ + 60, w: 90, h: 160, d: 100, col: '#c06a52', tex: 'brick', tile: 40, r: 6 });
      K.box({ x, y: 432, z: BZ + 112, w: 60, h: 34, d: 4, col: '#ff9a3a', glow: 2.5, cast: false });
      K.torus({ x, y: 404, z: BZ + 112, r: 34, t: 5, col: '#8a3a2a', arc: Math.PI, seg: 14 });
      K.box({ x, y: 436, z: BZ + 114, w: 78, h: 6, d: 6, col: '#5a5464', metal: 0.5 });
      K.glow({ x, y: 415, z: BZ + 130, r: 60, col: '#ffb060', opacity: 0.55, pulse: 7 });
    }
    K.light({ x: 855, y: 410, z: BZ + 180, col: '#ffa050', int: 1.6, dist: 420, flicker: true });
    K.extrude({ pts: [[752, 300], [790, 230], [920, 230], [958, 300]], d: 110, z: BZ + 60, col: '#9aa3b8', metal: 0.6, rough: 0.4 });
    K.cyl({ x: 855, y: 230, z: BZ + 60, r: 17, h: 230, col: '#8a93a8', metal: 0.6, rough: 0.4 });
    for (let y = 60; y < 230; y += 50) K.cyl({ x: 855, y, z: BZ + 60, r: 19, h: 5, col: '#6a7388', metal: 0.6 });
    K.motes({ x1: 830, x2: 880, y1: 160, y2: 300, z1: BZ + 110, z2: BZ + 140, n: 10, kind: 'rise', col: '#ffffff', size: 22, opacity: 0.25, add: false });
    for (let i = 0; i < 7; i++) { const lx = 910 + (i % 4) * 14 - (i > 3 ? 7 : 0), ly = 296 - Math.floor(i / 4) * 12; K.cyl({ x: lx, y: ly, z: BZ + 100, r: 6.5, h: 40, col: '#a0703a', tex: 'bark', rx: Math.PI / 2 }).position.set(lx, -ly + 6, BZ + 100); }
    { const g = K.group({ x: 752, y: 460, z: BZ + 130, rz: 0.18 }); K.into(g, () => { K.cyl({ x: 0, y: -30, r: 3, h: 120, col: C3.woodL }); K.box({ x: 0, y: 0, w: 32, h: 36, d: 4, col: '#d9a06a', r: 6 }); }); }
    // cake table, counter (behind Rosco), cookie jar, register
    K.cyl({ x: 526, y: 460, z: -60, r: 4, h: 36, col: '#6a4428' }); K.cyl({ x: 526, y: 426, z: -60, r: 30, h: 6, col: '#8a5a3a' });
    K.cyl({ x: 526, y: 420, z: -60, r: 18, h: 20, col: '#ffd0d8' }); K.cyl({ x: 526, y: 400, z: -60, r: 18, h: 8, col: '#fff8ea' }); K.sphere({ x: 526, y: 388, z: -60, r: 4, col: C3.red });
    K.box({ x: 675, y: 460, z: -78, w: 150, h: 80, d: 60, col: C3.wood, tex: 'planks', tile: 30, r: 3 });
    K.box({ x: 675, y: 380, z: -76, w: 164, h: 12, d: 66, col: C3.cream, r: 2 });
    K.cyl({ x: 634, y: 368, z: -76, r: 22, h: 36, col: '#dff0ff', rough: 0.05, opacity: 0.5 }); K.cyl({ x: 634, y: 332, z: -76, r: 24, h: 6, col: '#c9a24a', metal: 0.7 });
    for (let i = 0; i < 4; i++) cove3Gear(K, { x: 624 + (i % 2) * 18, y: 360 - Math.floor(i / 2) * 14, z: -76 + (i % 2) * 6, r: 6, teeth: 8, d: 3, col: '#d9a25a', metal: 0 });
    K.box({ x: 718, y: 368, z: -80, w: 36, h: 20, d: 26, col: C3.iron, metal: 0.5, r: 2 }); K.box({ x: 718, y: 348, z: -84, w: 24, h: 10, d: 14, col: C3.brass, metal: 0.8 });
    // flour sacks with a sleeping cat; a rug
    for (const x of [400, 440]) { K.sphere({ x, y: 436, z: -120, r: 24, sx: 0.85, sy: 1.1, col: '#f3ead6', rough: 0.95 }); }
    cove3Cat(K, 420, 412, -120);
    K.box({ x: 520, y: 460.5, z: 30, w: 280, h: 1.5, d: 90, col: '#a84a4a', tex: 'carpet', tile: 140, cast: false });
    cove3Pendant(K, 420, 112, -80); cove3Pendant(K, 600, 112, -80);
    K.motes({ x1: 200, x2: 500, y1: 200, y2: 460, z1: -200, z2: 0, n: 30, col: '#fff4d8', size: 5, opacity: 0.6 });
  };
})();

// ============================================================
// TACKLE & TINKER
// ============================================================
(() => {
  const sc = SCENES.cove_tinker;
  sc.floorZ = [-260, 140];
  sc.plats[0].model3d = (K, p) => { K.box({ x: p.w / 2 + 20, y: 16, z: -110, w: p.w + 60, h: 16, d: 300, col: '#9a6a42', tex: 'planks', tile: 60 }); for (const x of [6, p.w - 12]) K.box({ x, y: 240, z: -40, w: 10, h: 224, d: 10, col: '#6a4428' }); cove3Crate(K, 30, 0, -140, 40, 34, '#c68b52', 'BOLTS'); cove3Crate(K, 76, 0, -160, 32, 26); K.box({ x: 230, y: 0, z: -170, w: 58, h: 30, d: 40, col: '#f3ead6', r: 12 }); };
  sc.plats[1].model3d = cove3ShelfPlat({ bz: -258, goods: (K) => { for (let i = 0; i < 3; i++) cove3Coil(K, 24 + i * 44, 0, -36, 14, '#d9b27a'); } });
  sc.set3d = function (K) {
    const BZ = -260;
    cove3Room(K, this, { wall: '#d4ece8', wain: C3.blue, wainY: 384, rail: C3.white, beam: '#4a5a6a', ceil: '#5a6a7a' });
    K.box({ x: 137, y: 460, z: BZ + 4, w: 74, h: 108, d: 8, col: C3.white, r: 3 }); K.box({ x: 137, y: 460, z: BZ + 8, w: 62, h: 100, d: 6, col: C3.blue, tex: 'planks', tile: 30, r: 3 });
    K.torus({ x: 137, y: 396, z: BZ + 14, r: 10, t: 3, col: C3.brass, metal: 0.8 }); K.cyl({ x: 137, y: 396, z: BZ + 12, r: 9, h: 2, col: '#a9dcf2', rough: 0.1, rx: Math.PI / 2 }).position.set(137, -396, BZ + 12);
    cove3RoomWindow(K, 90, 185, BZ, 100, 90, { shaft: [110, 460, 0.13] });
    // pegboard of tools, hooks and keys
    K.box({ x: 330, y: 266, z: BZ + 8, w: 272, h: 192, d: 8, col: '#8a5a35', r: 4 }); K.box({ x: 330, y: 260, z: BZ + 12, w: 258, h: 178, d: 4, col: '#c9a26a', tex: 'fabric', tile: 18 });
    for (let i = 0; i < 6; i++) { const x = 226 + i * 38; K.cyl({ x, y: 140, z: BZ + 20, r: 2, h: 30, col: C3.iron, metal: 0.6 }); K.torus({ x: x + 6, y: 140, z: BZ + 20, r: 6, t: 2, col: C3.iron, metal: 0.6, arc: Math.PI }).rotation.z = Math.PI; }
    for (let i = 0; i < 7; i++) { const x = 224 + i * 34; K.torus({ x, y: 190, z: BZ + 18, r: 6, t: 2.2, col: '#e0b04e', metal: 0.8 }); K.box({ x, y: 216, z: BZ + 18, w: 4, h: 20, d: 2, col: '#e0b04e', metal: 0.8 }); }
    { const h = K.box({ x: 236, y: 240, z: BZ + 18, w: 6, h: 34, d: 4, col: '#8a5a35' }); h.rotation.z = 0.3; K.box({ x: 228, y: 214, z: BZ + 18, w: 22, h: 9, d: 8, col: '#6a6478', metal: 0.5 }); }
    cove3Coil(K, 400, 252, BZ + 24, 14, '#d9b27a');
    // lure board and the stopped clock
    K.box({ x: 600, y: 282, z: BZ + 8, w: 168, h: 116, d: 8, col: '#2a3a4a', r: 3 });
    K.picture({ x: 600, y: 224, z: BZ + 13, w: 156, h: 104, key: 'c3lures', res: 3, draw(c, w, h) { c.fillStyle = '#f3ead6'; c.fillRect(0, 0, w, h); for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const x = 16 + i * 25, y = 10 + r * 30; c.strokeStyle = 'rgba(60,60,80,.6)'; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 8); c.stroke(); c.fillStyle = ['#e8524a', '#ffd25a', '#4fb06a', '#ff8fb8', '#4a7bd8', '#9b7bff'][(i + r) % 6]; c.beginPath(); c.ellipse(x, y + 14, 4, 7, 0, 0, TAU); c.fill(); } c.fillStyle = '#2f5f9a'; c.font = '800 8px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('LUCKY LURES', w / 2, h - 6); } });
    K.box({ x: 760, y: 182, z: BZ + 10, w: 16, h: 14, d: 12, col: '#8a5a35' }); cove3WallClock(K, 760, 130, BZ + 14, 34);
    // key-cutting counter, key machine, diving helmet, ledger
    K.box({ x: 580, y: 460, z: -96, w: 200, h: 90, d: 60, col: '#7a4a35', tex: 'planks', tile: 30, r: 3 }); K.box({ x: 580, y: 370, z: -94, w: 212, h: 12, d: 66, col: C3.wood, r: 2 });
    K.box({ x: 560, y: 358, z: -100, w: 80, h: 44, d: 44, col: '#9aa3b8', metal: 0.6, rough: 0.35, r: 6 }); K.sign({ x: 557, y: 352, z: -76, w: 50, h: 14, text: 'KEYS', col: '#6a7388', ink: '#1a1a24', d: 2 });
    { const g = cove3Gear(K, { x: 586, y: 312, z: -100, r: 16, teeth: 10, d: 6, col: '#c9d6ea', dynamic: true }); K.anim((t) => { g.rotation.z = F('cove_wim_done') ? -t * 2 : 0; }); }
    K.sphere({ x: 498, y: 340, z: -96, r: 20, col: '#d9a23a', metal: 0.85, rough: 0.3 }); K.cyl({ x: 498, y: 340, z: -80, r: 9, h: 4, col: '#7cc0e4', rough: 0.05, rx: Math.PI / 2 }).position.set(498, -340, -78); K.cyl({ x: 498, y: 364, z: -96, r: 18, h: 8, col: '#b8822a', metal: 0.8 });
    K.box({ x: 645, y: 364, z: -94, w: 50, h: 4, d: 34, col: '#fdf3d8' });
    cove3Sign(K, 330, 460, -40, 'Keys cut while-u-wait', { postH: 56, w: 160, col: '#cfeeff' });
    K.barrel({ x: 200, y: 460, z: -150, s: 0.9, col: '#5a7a8a' }); for (let i = 0; i < 3; i++) cove3Buoy(K, 204 + i * 8 - 8, 412 - (i % 2) * 6, -150, [C3.red, C3.yellow, C3.white][i], 0.7);
    // under the loft: shelves of boxes, paint tins, fishing rods
    for (const sy of [300, 370]) K.box({ x: 776, y: sy, z: -200, w: 130, h: 6, d: 50, col: '#8a5a35' });
    for (let i = 0; i < 4; i++) cove3Crate(K, 732 + i * 28, 300, -200, 24, 22, ['#c68b52', '#b07a48', '#d09a62', '#a86b3c'][i]);
    for (let i = 0; i < 3; i++) K.cyl({ x: 734 + i * 36, y: 370, z: -200, r: 13, h: 24, col: [C3.teal, C3.red, C3.yellow][i], metal: 0.3 });
    for (let i = 0; i < 5; i++) { const r = K.cyl({ x: 900 + i * 8, y: 458, z: -220, r: 1.4, h: 160, col: '#5a3a22' }); r.rotation.z = 0.12 - i * 0.05; }
    // nets and floats from the beams, swinging lure, lanterns
    K.rope({ pts: [[160, 22, -120], [330, 40, -120], [500, 22, -120]], r: 1.4, col: '#a07a50' });
    K.picture({ x: 330, y: 44, z: -118, w: 330, h: 40, alpha: true, key: 'c3net3', draw(c, w, h) { c.strokeStyle = 'rgba(52,44,60,.55)'; c.lineWidth = 1.2; for (let x = 0; x <= w; x += 14) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 4, h); c.stroke(); } for (let y = 6; y < h; y += 10) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } } });
    for (let x = 180; x < 490; x += 34) K.sphere({ x, y: 62, z: -118, r: 5, sy: 0.7, col: [C3.yellow, C3.red, C3.white][Math.round(x / 34) % 3] });
    { const g = K.group({ x: 620, y: 22, z: -60, dynamic: true }); K.into(g, () => { K.cyl({ x: 0, y: 60, r: 0.6, h: 60, col: '#3a3a4a' }); K.sphere({ x: 0, y: 70, r: 6, sy: 1.4, col: C3.red, rough: 0.3 }); }); K.anim((t) => { g.rotation.z = Math.sin(t * 1.3) * 0.25; }); }
    for (const x of [490, 872]) { K.cyl({ x, y: 72, z: -80, r: 1, h: 50, col: C3.slate }); cove3Lantern(K, x, 100, -80, true, 1.1); K.light({ x, y: 110, z: -40, col: '#ffd08a', int: 1.3, dist: 440 }); }
    K.box({ x: 510, y: 460.5, z: 30, w: 260, h: 1.5, d: 80, col: '#2f5f9a', tex: 'carpet', tile: 120, cast: false });
    K.motes({ x1: 60, x2: 300, y1: 240, y2: 460, z1: -220, z2: 0, n: 24, col: '#fff4d8', size: 5, opacity: 0.6 });
  };
})();

// ============================================================
// MUCKLE'S STOCKROOM
// ============================================================
(() => {
  const sc = SCENES.cove_stock;
  sc.floorZ = [-260, 140];
  // the shoe-box stacks ARE the platforms: one printed face per stack
  const stack = (rows, labels, k0) => (K, p) => {
    const h = 460 - p.y;
    for (let r = 0; r < rows; r++) for (let i = 0; i < 2; i++) K.box({ x: 30 + i * 60, y: h - r * 25, z: -40, w: 59, h: 24.5, d: 72, col: ['#c98a5a', '#d09460', '#bf8050'][(r + i + k0) % 3], r: 1.5 });
    K.picture({ x: 60, y: h / 2, z: -3.5, w: 120, h, key: 'c3stack' + p.x, res: 2, alpha: true, draw(c, w, hh) { for (let r = 0; r < rows; r++) for (let i = 0; i < 2; i++) { const x = i * 60, y = hh - (r + 1) * 25; c.fillStyle = 'rgba(40,20,10,.25)'; c.fillRect(x, y + 23, 60, 2); c.fillStyle = 'rgba(255,240,210,.85)'; c.fillRect(x + 12, y + 7, 36, 11); c.fillStyle = 'rgba(40,20,10,.8)'; c.font = '800 7px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText(labels(r), x + 30, y + 15); } } });
  };
  sc.plats[0].model3d = stack(4, () => 'SIZE 13', 0);
  sc.plats[1].model3d = stack(8, (k) => k % 2 ? 'SIZE 13' : 'MUDMSTR', 1);
  sc.plats[2].model3d = stack(12, (k) => k % 3 ? 'BOOTS' : 'MORE!!', 2);
  sc.plats[3].model3d = cove3ShelfPlat({ bz: -258, col: '#6a4a3a', goods: (K) => { for (let i = 0; i < 3; i++) { K.cyl({ x: 18 + i * 22, y: 0, z: -40, r: 9, h: 16, col: ['#3a3a4a', '#c0504a', '#3a3a4a'][i] }); K.cyl({ x: 18 + i * 22, y: -2, z: -40, r: 13, h: 3, col: ['#2a2a3a', '#a0403a', '#2a2a3a'][i] }); } } });
  sc.set3d = function (K) {
    const BZ = -260;
    cove3Room(K, this, { wall: '#6a4e3a', wallTex: 'bark', wallTile: 160, beam: '#4a3226', ceil: '#4a3226', beam0: 0, beamStep: 270 });
    for (const bx of [8, 278, 828]) K.box({ x: bx, y: 460, z: BZ + 10, w: 18, h: 460, d: 20, col: '#4a3226' });
    cove3RoomWindow(K, 165, 100, BZ, 90, 80, { frame: '#8a6a4a', mull: '#8a6a4a', shaft: [60, 460, 0.2] });
    // desk with papers and a candle (the ledger sits on it)
    K.box({ x: 140, y: 460, z: -150, w: 160, h: 80, d: 70, col: '#4a3226', tex: 'planks', tile: 30, r: 2 }); K.box({ x: 140, y: 380, z: -150, w: 172, h: 10, d: 80, col: '#6a4a3a' });
    for (let i = 0; i < 3; i++) K.box({ x: 86 + i * 10, y: 370, z: -150, w: 30, h: 1.5, d: 22, col: '#fdf3d8', ry: -0.1 + i * 0.12 });
    K.cyl({ x: 191, y: 370, z: -150, r: 5, h: 18, col: '#fff3d6' }); K.cyl({ x: 191, y: 370, z: -150, r: 10, h: 3, col: '#c9a24a', metal: 0.7 });
    K.sphere({ x: 191, y: 346, z: -150, r: 3, sy: 1.8, col: '#ffb050', glow: 4, cast: false }); K.glow({ x: 191, y: 346, z: -140, r: 40, col: '#ffb050', opacity: 0.6, pulse: 11 });
    K.light({ x: 191, y: 330, z: -100, col: '#ffb060', int: 1.2, dist: 380, flicker: true });
    for (const [sx, s] of [[244, 1], [268, 0.8]]) cove3Boot(K, sx, 460, -130, 0.5 * s, '#4fb06a');
    cove3Boot(K, 440, 460, 40, 0.42, '#4fb06a', 0.3); cove3Boot(K, 810, 456, 30, 0.4, C3.yellow, 1.4);
    // Salesman of the Year portrait, the chalkboard plan, the mousehole
    K.box({ x: 940, y: 358, z: BZ + 10, w: 136, h: 166, d: 8, col: '#a07a2a', metal: 0.4, r: 4 });
    K.picture({ x: 940, y: 272, z: BZ + 16, w: 116, h: 146, key: 'c3portrait', res: 2, draw(c, w, h) { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#c0504a'); g.addColorStop(1, '#8a3a3a'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.save(); c.translate(w / 2, h - 34); c.scale(0.72, 0.72); try { drawAvatar(c, fullLook(COVE_LOOK.muckle), { t: 0, facing: 1, mood: 'smug' }); } catch (e) { } c.restore(); c.fillStyle = '#e0b04e'; c.fillRect(8, h - 24, w - 16, 16); c.fillStyle = '#2a2030'; c.font = '800 8px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('SALESMAN OF THE YEAR', w / 2, h - 13); } });
    K.box({ x: 960, y: 464, z: BZ + 30, w: 208, h: 88, d: 10, col: '#8a5a35', r: 3 });
    K.picture({ x: 960, y: 420, z: BZ + 36, w: 200, h: 80, key: 'c3plan', res: 3, draw(c, w, h) { c.fillStyle = '#2a3a32'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.06)'; for (let i = 0; i < 5; i++) { c.beginPath(); c.ellipse(40 + i * 36, 40 + Math.sin(i) * 14, 22, 8, 0, 0, TAU); c.fill(); } c.fillStyle = '#f3f3e6'; c.font = '700 12px Nunito, sans-serif'; c.textAlign = 'left'; c.fillText('MASTER PLAN:', 14, 20); c.fillText('1. stop clock  2. sell boots', 14, 38); c.fillText('3. dig treasure  4. ???', 14, 54); c.fillText('5. PROFIT!!!', 14, 70); c.strokeStyle = '#f3f3e6'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(14, 24); c.lineTo(100, 24); c.stroke(); c.beginPath(); c.arc(170, 64, 12, 0, TAU); c.stroke(); } });
    K.extrude({ pts: [[1032, 460], [1032, 448], [1036, 440], [1044, 436], [1052, 440], [1056, 448], [1056, 460]], d: 4, z: BZ + 12, col: '#140c0c' });
    { const mouse = K.group({ x: 1044, y: 460, z: BZ + 22, dynamic: true }); K.into(mouse, () => { K.sphere({ x: 0, y: -6, r: 8, sy: 0.75, col: '#9a8aa0' }); for (const k of [-1, 1]) K.sphere({ x: k * 6, y: -13, r: 4, col: '#b8a8c0' }); K.sphere({ x: 0, y: -6, z: 7, r: 1.8, col: '#ff8fb8' }); }); M3.bake(mouse); K.anim((t) => { const pk = Math.max(0, Math.sin(t * 0.7)); mouse.visible = pk > 0.2; mouse.position.y = -460 + pk * 6; }); }
    // a bare bulb swinging, cobwebs in the corners
    { const g = K.group({ x: 580, y: 20, z: -100, dynamic: true }); K.into(g, () => { K.cyl({ x: 0, y: 70, r: 1, h: 70, col: '#2a2a3a' }); K.sphere({ x: 0, y: 80, r: 9, col: '#fff2c0', glow: 3, cast: false }); K.cyl({ x: 0, y: 70, r: 6, h: 8, col: C3.brass, metal: 0.7 }); }); const L = K.light({ x: 580, y: 110, z: -60, col: '#ffe0a0', int: 1.1, dist: 520 }); K.anim((t) => { const a = Math.sin(t * 0.9) * 0.06; g.rotation.z = a; L.position.x = 580 + Math.sin(a) * 80; }); }
    for (const [x, d] of [[20, 1], [1080, -1]]) K.picture({ x: x + d * 30, y: 50, z: -40, w: 80, h: 80, alpha: true, key: 'c3web' + d, draw(c, w, h) { c.strokeStyle = 'rgba(240,240,255,.45)'; c.lineWidth = 1; const ox = d > 0 ? 0 : w; for (let i = 0; i < 6; i++) { const a = i / 5 * Math.PI / 2; c.beginPath(); c.moveTo(ox, 0); c.lineTo(ox + d * Math.cos(a) * w, Math.sin(a) * h); c.stroke(); } for (let r = 14; r < w; r += 14) { c.beginPath(); for (let i = 0; i <= 5; i++) { const a = i / 5 * Math.PI / 2; c.lineTo(ox + d * Math.cos(a) * r, Math.sin(a) * r); } c.stroke(); } } });
    K.box({ x: 560, y: 460.5, z: 20, w: 300, h: 1.5, d: 90, col: '#7a3a3a', tex: 'carpet', tile: 140, cast: false });
    K.motes({ x1: 100, x2: 400, y1: 150, y2: 460, z1: -220, z2: 0, n: 30, col: '#fff4d8', size: 5, opacity: 0.6 });
  };
})();

// ============================================================
// HOLD OF THE MERRY MARGERY (dark)
// ============================================================
(() => {
  const sc = SCENES.cove_wreck;
  sc.floorZ = [-250, 140];
  const beam = cove3ShelfPlat({ bz: -240, col: '#7a5236', brk: '#4a3226' });
  sc.plats.forEach((p) => { p.model3d = beam; });
  cove3Hazards(sc, (h, i) => i === 0 ? cove3HzCrab('#c95a6a', 1) : (K) => { const g = K.group({ dynamic: true }); K.into(g, () => { K.sphere({ x: 0, y: 0, r: 7, sy: 1.3, col: '#9fe3ff', rough: 0.05, metal: 0.2, glow: 0.4, emissive: '#6ac8ff' }); }); return () => {}; });
  const fx0 = sc.fx; sc.fx = function (c) { if (cove3Is()) return; fx0.call(this, c); };
  sc.set3d = function (K) {
    const BZ = -250;
    // curved hull planking behind, the cracked deck overhead
    K.box({ x: 900, y: 500, z: BZ - 20, w: 2800, h: 560, d: 40, col: '#4e3428', tex: 'planks', tile: 80 });
    K.box({ x: 900, y: 460, z: BZ + 8, w: 2800, h: 70, d: 16, col: '#3e5a40', tex: 'planks', tile: 80, rough: 1 });
    K.box({ x: 900, y: 26, z: -60, w: 2800, h: 40, d: 420, col: '#3a2620', tex: 'planks', tile: 70 });
    for (const x of [263, 773, 1143]) { K.box({ x, y: 8, z: -60, w: 26, h: 2, d: 300, col: '#fff0c0', glow: 3, cast: false }); cove3Shaft(K, x, 20, -40, 60, x === 263 ? 70 : 70, 460, 0.22, '#ffe6b0'); K.motes({ x1: x - 20, x2: x + 90, y1: 40, y2: 440, z1: -80, z2: 0, n: 16, col: '#fff0c8', size: 5, opacity: 0.7 }); }
    // ribs with knees, barnacles and hanging weed
    for (let x = 60; x < 1440; x += 170) {
      const r = K.torus({ x: x + 220, y: 460, z: BZ + 30, r: 230, t: 11, col: '#6a4a3a', arc: Math.PI * 0.5, seg: 16 }); r.rotation.set(0, 0, Math.PI / 2);
      K.extrude({ pts: [[x + 4, 460], [x + 50, 460], [x + 14, 450], [x - 6, 410]], d: 16, z: BZ + 30, col: '#5a3e30' });
      for (let i = 0; i < 5; i++) K.sphere({ x: x - 4 + cove3H(x + i) * 16, y: 360 + cove3H(x * 3 + i) * 90, z: BZ + 44, r: 2.4, col: '#d8d0bc', ico: 0 });
      for (let i = 0; i < 3; i++) K.cyl({ x: x + 50 + i * 22, y: 40 + 50 + cove3H(x + i) * 40, z: -100, r: 1.8, h: 50 + cove3H(x + i) * 40, col: '#3f7f44' });
    }
    // the breach you came in through: bright seabed beyond
    K.picture({ x: 95, y: 392, z: BZ + 2, w: 116, h: 140, glow: 1.4, alpha: true, key: 'c3breach', draw(c, w, h) { c.beginPath(); c.moveTo(0, h); c.lineTo(6, 20); c.lineTo(30, 14); c.lineTo(50, 0); c.lineTo(72, 16); c.lineTo(100, 30); c.lineTo(110, h); c.closePath(); c.clip(); const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9ed4f0'); g.addColorStop(0.6, '#f6e6c4'); g.addColorStop(1, '#c9a878'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#b8946a'; c.fillRect(0, h - 40, w, 40); } });
    K.glow({ x: 95, y: 400, z: BZ + 40, r: 110, col: '#bfe6ff', opacity: 0.5 });
    // cargo: barrels, crates, sacks, rope, nets, the ship's wheel
    K.barrel({ x: 260, y: 460, z: -150, col: '#7a5236' }); K.barrel({ x: 304, y: 460, z: -140, col: '#6a4a30' }); K.barrel({ x: 282, y: 408, z: -146, col: '#7a5236' });
    cove3Crate(K, 875, 460, -150, 50, 50, '#9a6a42', 'RUM?'); cove3Crate(K, 928, 460, -140, 44, 44, '#8a5a3a'); cove3Crate(K, 895, 410, -150, 40, 36, '#9a6a42');
    for (const [x, col] of [[1010, '#c9b48a'], [1046, '#b8a47a']]) K.sphere({ x, y: 440, z: -150, r: 22, sx: 0.85, sy: 1, col, rough: 1 });
    cove3Coil(K, 340, 460, -100, 15); cove3Coil(K, 1340, 460, -140, 17);
    { const g = K.group({ x: 1290, y: 410, z: -170, rz: 0.15 }); K.into(g, () => { K.torus({ x: 0, y: 0, r: 34, t: 4, col: '#8a5a3a', seg: 24 }); for (let i = 0; i < 8; i++) { const a = i * TAU / 8, sp = K.cyl({ x: 0, y: 0, r: 2.5, h: 92, col: '#8a5a3a' }); sp.rotation.z = a; sp.position.set(0, 0, 0); } K.cyl({ x: 0, y: 0, z: 0, r: 8, h: 8, col: '#6a4428', rx: Math.PI / 2 }).position.set(0, 0, 0); }); }
    K.picture({ x: 510, y: 120, z: -150, w: 76, h: 100, alpha: true, key: 'c3net4', draw(c, w, h) { c.strokeStyle = 'rgba(210,190,150,.65)'; c.lineWidth = 1.2; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(i * 13, 0); c.quadraticCurveTo(6 + i * 13, 50, i * 14, h); c.stroke(); } for (let y = 10; y < h; y += 12) { c.beginPath(); c.moveTo(0, y); c.quadraticCurveTo(w / 2, y + 8, w, y); c.stroke(); } } });
    for (const x of [470, 1210]) { K.cyl({ x, y: 60, z: -120, r: 1, h: 34, col: C3.slate }); cove3Lantern(K, x, 90, -120, false); }
    // hammocks swaying, jellyfish glowing in their jars (the scene's lights)
    for (const [x1, x2, y] of [[560, 760, 140], [1080, 1300, 120]]) { const g = K.group({ x: (x1 + x2) / 2, y, z: -160, dynamic: true }); K.into(g, () => { K.rope({ pts: [[x1 - (x1 + x2) / 2, 0, 0], [0, 60, 0], [x2 - (x1 + x2) / 2, 0, 0]], r: 9, col: '#c9b48a' }); K.rope({ pts: [[x1 - (x1 + x2) / 2 - 20, -60, 0], [x1 - (x1 + x2) / 2, 0, 0]], r: 1.2, col: C3.rope }); K.rope({ pts: [[x2 - (x1 + x2) / 2 + 20, -60, 0], [x2 - (x1 + x2) / 2, 0, 0]], r: 1.2, col: C3.rope }); }); M3.bake(g); K.anim((t) => { g.rotation.z = Math.sin(t * 0.9 + x1) * 0.05; }); }
    for (const [x, y] of [[700, 120], [1240, 100], [380, 200]]) {
      K.cyl({ x, y: y - 20, z: -60, r: 1, h: 60, col: C3.slate });
      K.cyl({ x, y: y + 20, z: -60, r: 16, h: 40, col: '#c8f0ff', rough: 0.05, opacity: 0.3 }); K.cyl({ x, y: y - 20, z: -60, r: 18, h: 6, col: '#8a6a3a' });
      const j = K.group({ x, y, z: -60, dynamic: true }); K.into(j, () => { K.sphere({ x: 0, y: 0, r: 10, sy: 0.7, col: '#e6c4ff', glow: 2.6, emissive: '#d6a8ff', cast: false }); for (let k = -1; k <= 1; k++) K.cyl({ x: k * 4, y: 14, r: 1, h: 14, col: '#d6a8ff', glow: 2, cast: false }); });
      K.glow({ x, y, z: -50, r: 70, col: '#d6a8ff', opacity: 0.5, pulse: 2 });
      K.anim((t) => { j.position.y = -(y + Math.sin(t * 1.5 + x) * 3); });
    }
    cove3Lantern(K, 1600, 290, -150, true, 1.2);
    // seawater puddles on the floor
    for (const [x, w] of [[220, 120], [700, 90], [1120, 140]]) K.cyl({ x, y: 459.6, z: 30, r: w, h: 1, col: '#3a6a88', rough: 0.05, metal: 0.3, cast: false }).scale.z = 0.25;
    // ---- the captain's cabin: panelling, map, hat, desk, chest and the painting
    K.box({ x: 1620, y: 460, z: BZ - 4, w: 360, h: 420, d: 16, col: '#5a3a2c', tex: 'bark', tile: 120 });
    K.box({ x: 1620, y: 460, z: BZ + 6, w: 360, h: 130, d: 12, col: '#6a4532', tex: 'planks', tile: 50 }); K.box({ x: 1620, y: 334, z: BZ + 12, w: 362, h: 8, d: 16, col: '#8a5a3a' });
    K.box({ x: 1443, y: 460, z: BZ + 30, w: 16, h: 420, d: 60, col: '#3a2620' });
    K.box({ x: 1520, y: 204, z: BZ + 10, w: 116, h: 84, d: 3, col: '#e8d6a8', rz: 0.04 });
    K.picture({ x: 1520, y: 162, z: BZ + 13, w: 110, h: 78, alpha: true, key: 'c3map', draw(c, w, h) { c.strokeStyle = 'rgba(120,80,40,.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(14, 50); c.bezierCurveTo(34, 10, 64, 70, 92, 24); c.stroke(); c.setLineDash([3, 4]); c.beginPath(); c.moveTo(10, 16); c.quadraticCurveTo(54, 34, 96, 60); c.stroke(); c.setLineDash([]); c.strokeStyle = '#c0504a'; c.lineWidth = 3; c.beginPath(); c.moveTo(88, 52); c.lineTo(98, 62); c.moveTo(98, 52); c.lineTo(88, 62); c.stroke(); } });
    K.cyl({ x: 1610, y: 148, z: BZ + 14, r: 3, h: 8, col: '#c9a24a', rx: Math.PI / 2 }).position.set(1610, -148, BZ + 18);
    K.sphere({ x: 1610, y: 168, z: BZ + 22, r: 22, sy: 0.55, col: '#2a2a3a' }); K.cyl({ x: 1610, y: 172, z: BZ + 22, r: 28, h: 4, col: '#2a2a3a' }); K.cyl({ x: 1610, y: 160, z: BZ + 40, r: 4, h: 2, col: C3.yellow, rx: Math.PI / 2 }).position.set(1610, -160, BZ + 42);
    K.box({ x: 1520, y: 460, z: -150, w: 140, h: 60, d: 70, col: '#7a4a35', tex: 'planks', tile: 30, r: 2 }); K.box({ x: 1520, y: 400, z: -150, w: 152, h: 10, d: 80, col: '#8a5a3a' });
    K.box({ x: 1510, y: 392, z: -150, w: 40, h: 6, d: 26, col: '#fdf3d8' }); K.box({ x: 1510, y: 386, z: -150, w: 2, h: 1, d: 26, col: '#6a4a2a' });
    K.cyl({ x: 1554, y: 390, z: -146, r: 6, h: 10, col: '#2a2a3a' }); { const q = K.cyl({ x: 1562, y: 386, z: -146, r: 1.2, h: 30, col: '#f3ead6' }); q.rotation.z = -0.6; }
    // the captain's sea chest (the 5-3-2 lock) and the painting of the ship
    K.box({ x: 1690, y: 460, z: -60, w: 100, h: 48, d: 60, col: '#7a4a30', tex: 'planks', tile: 30, r: 3 });
    { const lid = K.cyl({ x: 1690, y: 412, z: -60, r: 30, h: 100, col: '#8a5a3a', tex: 'planks', tile: 30 }); lid.rotation.z = Math.PI / 2; lid.scale.set(0.9, 1, 1); lid.position.set(1690, -412, -60); }
    for (const bx of [1652, 1728]) K.box({ x: bx, y: 460, z: -60, w: 8, h: 80, d: 64, col: '#c9a24a', metal: 0.7, rough: 0.35 });
    K.box({ x: 1690, y: 442, z: -28, w: 38, h: 28, d: 4, col: '#c9a24a', metal: 0.75, rough: 0.3, r: 3 }); for (let i = 0; i < 3; i++) K.cyl({ x: 1680 + i * 10, y: 431, z: -26, r: 3.6, h: 3, col: '#fff3d6', rx: Math.PI / 2 }).position.set(1680 + i * 10, -431, -25);
    K.box({ x: 1710, y: 260, z: BZ + 8, w: 156, h: 116, d: 8, col: '#a07a2a', metal: 0.5, rough: 0.4, r: 5 });
    K.picture({ x: 1710, y: 200, z: BZ + 14, w: 140, h: 100, res: 3, key: 'c3painting', draw(c, w, h) { c.fillStyle = '#c9a24a'; c.fillRect(0, 0, w, h); c.save(); c.beginPath(); c.rect(10, 10, w - 20, h - 20); c.clip(); const g = c.createLinearGradient(0, 10, 0, h - 10); g.addColorStop(0, '#8fd0f0'); g.addColorStop(1, '#cfeefa'); c.fillStyle = g; c.fillRect(10, 10, w - 20, h - 20); c.fillStyle = '#3c8fc0'; c.fillRect(10, h - 24, w - 20, 14); c.translate(w / 2, h - 22); c.scale(0.14, 0.14); coveMiniShip(c); c.restore(); } });
    K.glow({ x: 1710, y: 200, z: BZ + 60, r: 90, col: '#ffe0a0', opacity: 0.25 });
    K.box({ x: 1710, y: 270, z: BZ + 14, w: 40, h: 8, d: 4, col: '#e0b04e', metal: 0.8 });
    // the fat beam that props up the secret shelf
    { const b = K.box({ x: 1385, y: 470, z: -80, w: 60, h: 480, d: 50, col: '#4a3226', tex: 'planks', tile: 40, r: 6 }); b.rotation.z = -0.05; for (const y of [60, 170]) K.box({ x: 1385, y, z: -80, w: 64, h: 10, d: 54, col: C3.slate, metal: 0.5 }); }
    K.motes({ x1: 0, x2: 1800, y1: 60, y2: 450, z1: -200, z2: 60, n: 40, col: '#bfe6ff', size: 4, opacity: 0.5 });
  };
})();

// ============================================================
// INSIDE THE CLOCKTOWER (tall shaft)
// ============================================================
function cove3ArchWindow(K, x, y, z, w, h, o = {}) {
  // x,y = top-left like the 2D art; arched top
  const cx = x + w / 2, pts = [[x, y + h]]; for (let i = 0; i <= 12; i++) { const a = Math.PI + i * Math.PI / 12; pts.push([cx + Math.cos(a) * w / 2, y + w / 2 + Math.sin(a) * w / 2]); } pts.push([x + w, y + h]);
  K.extrude({ pts: pts.map(([px, py]) => [cx + (px - cx) * 1.5, y + h + (py - y - h) * 1.12 + 6]), d: 12, z: z + 2, col: o.frame || '#8a84a6' });
  K.extrude({ pts, d: 4, z: z + 8, mat: M3.std(o.glass || '#ffe6b0', { glow: 1.3, emissive: o.glass || '#ffe6b0' }) });
  K.box({ x: cx, y: y + h, z: z + 12, w: 4, h, d: 3, col: C3.slate }); K.box({ x: cx, y: y + h * 0.55 + 2, z: z + 12, w, h: 4, d: 3, col: C3.slate });
  K.box({ x: cx, y: y + h + 10, z: z + 14, w: w + 36, h: 10, d: 24, col: o.sill || '#a49ec0', r: 2 });
  if (o.shaft) cove3Shaft(K, cx, y + h * 0.5, z + 30, w * 1.1, o.shaft[0], o.shaft[1], o.shaft[2] ?? 0.14);
}
function cove3Chain(K, x, y1, y2, z) { for (let y = y1; y < y2; y += 12) { const t = K.torus({ x, y, z, r: 4.5, t: 1.6, col: C3.iron, metal: 0.6, rough: 0.4, seg: 10 }); if ((y / 12) % 2) t.rotation.y = Math.PI / 2; } }
(() => {
  const sc = SCENES.cove_tower;
  sc.floorZ = [-110, 140];
  const shelf = cove3ShelfPlat({ bz: -110, col: '#a0703e' }), stone = (K, p) => { K.box({ x: p.w / 2, y: 24, z: -30, w: p.w + 6, h: 24, d: 120, col: '#a49ec0', tex: 'stone', tile: 50, r: 4 }); for (const x of [16, p.w - 16]) K.extrude({ pts: [[x - 10, 24], [x + 10, 24], [x + 10, 30], [x, 70], [x - 10, 30]], d: 60, z: -60, col: '#8a84a6' }); };
  sc.plats.forEach((p) => { if (p.s === 'stone') p.model3d = stone; else if (p.s !== 'brass') p.model3d = shelf; });
  sc.plats[sc.plats.length - 1].model3d = (K, p) => { K.box({ x: p.w / 2, y: 22, z: 10, w: p.w + 120, h: 22, d: 260, col: '#8a5a38', tex: 'planks', tile: 80 }); for (let x = 20; x < p.w; x += 120) K.box({ x, y: 48, z: 10, w: 22, h: 26, d: 260, col: '#5a3a26', tex: 'planks' }); };
  cove3Hazards(sc, (h, i) => {
    if (i === 0) return (K) => { const piv = K.group({ x: 760, y: 700, z: -40, dynamic: true }); K.into(piv, () => { K.cyl({ x: 0, y: 560, r: 3.5, h: 560, col: '#c9a24a', metal: 0.7, rough: 0.35 }); K.sphere({ x: 0, y: 560, r: 24, sz: 0.5, col: '#e0b04e', metal: 0.85, rough: 0.25 }); K.sphere({ x: 0, y: 560, z: 10, r: 11, sz: 0.4, col: '#f6d47a', metal: 0.8, rough: 0.2 }); }); M3.bake(piv); return () => { piv.rotation.z = h.a || 0; }; };
    return (K) => { const g = K.group({ dynamic: true }); let ch; K.into(g, () => { K.cyl({ x: 0, y: 14, r: 16, h: 44, col: '#c9a24a', metal: 0.75, rough: 0.35 }); K.box({ x: 0, y: -16, z: 14, w: 20, h: 3, d: 3, col: '#2a2030' }); K.torus({ x: 0, y: -34, r: 5, t: 2, col: C3.iron, metal: 0.6 }); ch = K.group({ y: -36, dynamic: true }); K.into(ch, () => K.cyl({ x: 0, y: 0, r: 1.6, h: 1, col: C3.iron, metal: 0.6 })); }); M3.bake(g); return () => { ch.scale.y = 600; }; };
  });
  sc.set3d = function (K) {
    const BZ = -110, set = F('cove_gears_set');
    K.box({ x: 550, y: 2300, z: BZ - 20, w: 1900, h: 2500, d: 40, col: '#a29cbc', tex: 'brick', tile: 150 });
    for (const [x, w] of [[28, 56], [1072, 56]]) K.box({ x, y: 2300, z: BZ + 70, w: w + 20, h: 2500, d: 180, col: '#7a7698', tex: 'brick', tile: 110 });
    for (let y = 200; y < 2200; y += 300) K.box({ x: 550, y, z: BZ + 6, w: 1000, h: 14, d: 14, col: '#7a7698' });
    // arched windows with light pouring in
    for (const [x, y, d] of [[860, 1700, -1], [200, 1100, 1], [880, 520, -1], [420, 120, 1]]) cove3ArchWindow(K, x, y, BZ, 50, 110, { shaft: [d * 170, y + 420, 0.15] });
    cove3Chain(K, 1010, 236, 1300, BZ + 40); cove3Chain(K, 330, 236, 820, BZ + 40);
    // the gear train down the middle and the pendulum housing
    K.box({ x: 760, y: 650, z: BZ + 20, w: 20, h: 420, d: 20, col: '#5a4a3a' });
    for (let y = 270; y < 650; y += 60) K.box({ x: 760, y: y + 3, z: BZ + 20, w: 28, h: 6, d: 26, col: '#8a6a3a' });
    const gears = []; for (let y = 300; y < 650; y += 120) gears.push([cove3Gear(K, { x: 760, y, z: BZ + 34, r: 30, teeth: 10, d: 8, col: '#b9893a', dynamic: true }), y % 240 ? 1 : -1]);
    K.anim((t) => { for (const [g, d] of gears) g.rotation.z = -(set ? t * 1.2 : 0) * d; });
    K.box({ x: 760, y: 724, z: BZ + 30, w: 68, h: 78, d: 50, col: '#8a6a3a', tex: 'planks', tile: 30, r: 8 }); K.sphere({ x: 760, y: 700, z: BZ + 58, r: 7, col: '#8a6a2a', metal: 0.7 });
    { const g = cove3Gear(K, { x: 1068, y: 690, z: BZ + 30, r: 66, teeth: 12, d: 14, col: '#9a6a3a', metal: 0.2, rough: 0.7, dynamic: true }); K.anim((t) => { g.rotation.z = -(set ? t * 0.6 : 0.2); }); }
    // the Keeper's corner at the bottom
    K.box({ x: 112, y: 2120, z: BZ + 6, w: 120, h: 138, d: 10, col: '#8a84a6', r: 4 });
    K.extrude({ pts: (() => { const p = [[80, 2120]]; for (let i = 0; i <= 10; i++) { const a = Math.PI + i * Math.PI / 10; p.push([112 + Math.cos(a) * 32, 2042 + Math.sin(a) * 32]); } p.push([144, 2120]); return p; })(), d: 8, z: BZ + 14, col: '#7a3a2a', tex: 'planks', tile: 30 });
    K.sphere({ x: 132, y: 2072, z: BZ + 20, r: 4, col: C3.brass, metal: 0.8 });
    { const g = K.group({ x: 236, y: 2120, z: -40 }); K.into(g, () => { K.box({ x: 0, y: -6, w: 80, h: 40, d: 60, col: '#7a5ac8', r: 10 }); K.box({ x: 0, y: -40, z: -24, w: 80, h: 56, d: 16, col: '#7a5ac8', r: 8 }); for (const k of [-1, 1]) K.box({ x: k * 40, y: -6, w: 14, h: 52, d: 60, col: '#6a4aa8', r: 6 }); }); }
    K.box({ x: 245, y: 1958, z: BZ + 8, w: 110, h: 78, d: 4, col: C3.blue });
    K.picture({ x: 245, y: 1919, z: BZ + 11, w: 106, h: 74, alpha: true, key: 'c3blue', draw(c, w, h) { c.strokeStyle = 'rgba(220,240,255,.8)'; c.lineWidth = 1.2; for (const [x, y, r] of [[40, 38, 22], [78, 30, 14], [86, 54, 10]]) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); } c.fillStyle = 'rgba(220,240,255,.9)'; c.font = '700 7px Nunito, sans-serif'; c.fillText('GEAR TRAIN No.3', 6, 70); } });
    K.box({ x: 490, y: 2120, z: -60, w: 180, h: 70, d: 70, col: '#7a4a35', tex: 'planks', tile: 30, r: 2 }); K.box({ x: 490, y: 2050, z: -60, w: 192, h: 10, d: 80, col: '#a0623d' });
    for (let i = 0; i < 4; i++) cove3Gear(K, { x: 420 + i * 40, y: 2032, z: -60, r: 8 + i * 2, teeth: 8, d: 4, col: '#e0b04e', ry: -1.2 });
    { const g = K.group({ x: 552, y: 2040, z: -60 }); K.into(g, () => { K.cyl({ x: 0, y: 0, r: 8, rt: 4, h: 22, col: '#9aa3b8', metal: 0.7 }); const sp = K.cyl({ x: 8, y: -16, r: 1.5, h: 16, col: '#9aa3b8', metal: 0.7 }); sp.rotation.z = -0.9; }); }
    cove3WallClock(K, 560, 1960, BZ + 8, 28);
    K.box({ x: 990, y: 2120, z: -70, w: 60, h: 70, d: 60, col: C3.slate, metal: 0.4, r: 8 }); K.box({ x: 990, y: 2050, z: -70, w: 76, h: 10, d: 70, col: C3.iron, metal: 0.4 }); K.cyl({ x: 983, y: 2050, z: -80, r: 7, h: 330, col: C3.iron, metal: 0.5 });
    K.box({ x: 990, y: 2096, z: -38, w: 32, h: 20, d: 4, col: '#ff9a3a', glow: 2, cast: false });
    K.lathe({ x: 990, y: 2042, z: -70, pts: [[0, 0], [12, -2], [14, -10], [8, -18], [0, -20]], col: C3.teal }); { const sp = K.cyl({ x: 1006, y: 2034, z: -70, r: 2.4, h: 14, col: C3.teal }); sp.rotation.z = -0.9; }
    K.motes({ x1: 985, x2: 1030, y1: 1900, y2: 2030, z1: -80, z2: -60, n: 8, kind: 'rise', col: '#ffffff', size: 18, opacity: 0.3, add: false });
    for (const [bx, by, col] of [[620, 1500, '#c0504a'], [460, 860, C3.blue]]) { K.box({ x: bx + 30, y: by + 2, z: BZ + 30, w: 68, h: 8, d: 30, col: '#8a6a3a' }); for (let i = 0; i < 5; i++) K.box({ x: bx + 6 + i * 11, y: by - 2, z: BZ + 30, w: 9, h: 26 + (i % 2) * 6, d: 22, col: i % 2 ? col : '#e8d6a8', rz: i === 4 ? 0.3 : 0 }); }
    for (const [lx, ly] of [[620, 1980], [120, 1300], [990, 940], [500, 420]]) { K.box({ x: lx, y: ly - 18, z: BZ + 30, w: 6, h: 22, d: 30, col: C3.slate }); cove3Lantern(K, lx, ly + 14, BZ + 46, true, 1.1); K.light({ x: lx, y: ly, z: BZ + 120, col: '#ffcf8a', int: 1.3, dist: 420 }); }
    // the muddy boot prints (wavy soles with a big curly M), across the floor and up the ledges
    const printTex = M3.canvasTex('c3print', 64, 32, (c, w, h) => { c.fillStyle = 'rgba(110,86,52,.92)'; c.beginPath(); c.ellipse(22, 16, 20, 10, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(52, 16, 10, 8, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(233,214,168,.8)'; c.lineWidth = 1.5; for (let i = 0; i < 3; i++) { c.beginPath(); for (let x = 6; x < 40; x += 4) c.lineTo(x, 10 + i * 6 + Math.sin(x) * 1.5); c.stroke(); } c.fillStyle = 'rgba(233,214,168,.95)'; c.font = '800 12px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('M', 22, 17); });
    const pm = new K.T.MeshStandardMaterial({ map: printTex, transparent: true, roughness: 0.9, depthWrite: false });
    const print = (x, y, z, k) => { const m = new K.T.Mesh(M3.geo('c3printgeo', () => new K.T.PlaneGeometry(46, 23)), pm); m.rotation.x = -Math.PI / 2; m.rotation.z = (k % 2 ? 0.08 : -0.08); m.position.set(x, -y + 0.8, z); K.add(m); };
    for (let i = 0; i < 6; i++) print(560 + i * 38, 2120, 44 + (i % 2) * 16, i);
    print(806, 1990, -2, 0); print(856, 1990, 10, 1); print(606, 1860, -2, 0); print(656, 1860, 10, 1);
    for (let i = 0; i < 8; i++) K.cyl({ x: 540 + cove3H(i) * 260, y: 2120, z: 10 + cove3H(i + 2) * 40, r: 2 + cove3H(i + 5) * 2, h: 0.6, col: '#6e5634', cast: false });
    K.motes({ x1: 60, x2: 1040, y1: 100, y2: 2120, z1: -90, z2: 60, n: 90, col: '#ffe6be', size: 5, opacity: 0.55 });
  };
})();

// ============================================================
// THE CLOCKWORKS (the five Tide Bells and the gear train)
// ============================================================
const COVE3_BELLS = { cols: ['#4a7bd8', '#9b7bff', '#4fb06a', '#ffd25a', '#e8524a'], sz: [36, 31, 27, 23, 18] };
(() => {
  const sc = SCENES.cove_works;
  sc.floorZ = [-200, 140];
  const ledge = (K, p) => { K.box({ x: p.w / 2, y: 16, z: -20, w: p.w, h: 16, d: 100, col: '#d9aa4c', tex: 'metal', tile: 50, metal: 0.7, rough: 0.35, r: 3 }); for (const x of [14, p.w - 14]) { const b = K.box({ x, y: 50, z: -110, w: 8, h: 8, d: 150, col: '#8a6a3a', metal: 0.5 }); b.rotation.x = -0.45; b.position.set(x, -46, -100); } };
  sc.plats.forEach((p) => { p.model3d = ledge; });
  sc.set3d = function (K) {
    const BZ = -200, set = coveClockRunning();
    cove3WorksThunder(K); cove3WorksSmash(K);
    cove3Room(K, this, { wall: '#6a5058', wallTex: 'stone', wallTile: 70, beam: '#4a3226', ceil: '#3a2620', bz: BZ, beam0: -100, beamStep: 260, sides: true, side: '#5a4048' });
    for (let x = -100; x < 1500; x += 260) for (const d of [1, -1]) { const b = K.box({ x: x + d * 34, y: 90, z: BZ + 40, w: 18, h: 130, d: 18, col: '#5a3a2a' }); b.rotation.z = -d * 0.5; }
    // the back of the great clock face, glowing with daylight
    K.cyl({ x: 720, y: 230, z: BZ + 4, r: 190, h: 6, col: '#f2d49a', glow: 0.42, emissive: '#f0b860', seg: 48, rx: Math.PI / 2, cast: false }).position.set(720, -230, BZ + 4);
    K.picture({ x: 720, y: 230, z: BZ + 9, w: 380, h: 380, alpha: true, key: 'c3clockback', res: 2, draw(c, w, h) { c.translate(w / 2, h / 2); c.strokeStyle = 'rgba(90,60,30,.7)'; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const a = i * TAU / 12; c.beginPath(); c.moveTo(Math.cos(a) * 40, Math.sin(a) * 40); c.lineTo(Math.cos(a) * 190, Math.sin(a) * 190); c.stroke(); } for (const r of [40, 110, 160]) { c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); } c.fillStyle = 'rgba(34,28,53,.55)'; c.font = '800 34px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; ['XII', 'III', 'VI', 'IX'].forEach((n, i) => { const a = i * TAU / 4; c.save(); c.translate(-Math.sin(a) * 150, -Math.cos(a) * 150); c.scale(-1, 1); c.fillText(n, 0, 0); c.restore(); }); } });
    K.torus({ x: 720, y: 230, z: BZ + 10, r: 204, t: 9, col: '#8a6a3a', metal: 0.5, rough: 0.5, seg: 64 });
    for (let i = 0; i < 24; i++) { const a = i * TAU / 24; K.sphere({ x: 720 + Math.cos(a) * 204, y: 230 + Math.sin(a) * 204, z: BZ + 20, r: 3, col: '#c9a24a', metal: 0.8 }); }
    const hr = K.group({ x: 720, y: 230, z: BZ + 24, dynamic: true }), mn = K.group({ x: 720, y: 230, z: BZ + 30, dynamic: true });
    K.into(hr, () => K.box({ x: 0, y: 0, w: 12, h: 90, d: 5, col: '#2a2030' })); K.into(mn, () => K.box({ x: 0, y: 0, w: 8, h: 140, d: 5, col: '#2a2030' }));
    K.sphere({ x: 720, y: 230, z: BZ + 34, r: 12, col: C3.brass, metal: 0.8 });
    K.anim((t) => { const [ha, ma] = coveClockAngles(t); hr.rotation.z = ha; mn.rotation.z = ma; });
    cove3Shaft(K, 720, 300, BZ + 60, 320, -60, 470, 0.13, '#ffe2a0');
    K.light({ x: 720, y: 260, z: BZ + 140, col: '#ffe2a8', int: 0.8, dist: 600 });
    K.motes({ x1: 380, x2: 1020, y1: 120, y2: 450, z1: BZ + 40, z2: 40, n: 40, col: '#fff0c8', size: 5, opacity: 0.7 });
    // the five Tide Bells (big blue, purple, green, yellow, little red)
    K.box({ x: 430, y: 72, z: -30, w: 420, h: 22, d: 30, col: '#7a4a35', tex: 'planks', tile: 40, r: 3 });
    for (const bx of [230, 630]) K.box({ x: bx, y: 52, z: -30, w: 12, h: 60, d: 12, col: '#5a3a2a' });
    const bells = [];
    for (let i = 0; i < 5; i++) {
      const x = 270 + i * 82, s = COVE3_BELLS.sz[i], col = COVE_BELLS.cols[i], g = K.group({ x, y: 72, z: -30, dynamic: true });
      K.into(g, () => {
        K.cyl({ x: 0, y: 60, r: 1.8, h: 60, col: C3.iron, metal: 0.6 }); K.box({ x: 0, y: 68, w: 12, h: 8, d: 12, col: C3.iron, metal: 0.5 });
        K.lathe({ y: 60, pts: [[0, 0], [s * 0.35, 0], [s * 0.6, s * 0.3], [s * 0.66, s * 0.9], [s * 0.85, s * 1.35], [s, s * 1.6], [0, s * 1.6]], col, metal: 0.35, rough: 0.3, seg: 24 });
        K.torus({ x: 0, y: 60 + s * 1.55, r: s * 0.97, t: 2, col: M3.col(col).clone().multiplyScalar(0.7).getStyle(), rx: Math.PI / 2, seg: 24 });
        K.sphere({ x: 0, y: 60 + s * 1.7, r: s * 0.18, col: '#4a4458', metal: 0.6 });
      });
      M3.bake(g); bells.push(g);
      // the pull rope with a handle in the bell's colour
      K.rope({ pts: [[x, 72 + 60 + s * 1.75, -30], [x, 330, -26]], r: 1.6, col: '#d9b27a' }); K.box({ x, y: 348, z: -26, w: 10, h: 18, d: 10, col, r: 4 });
    }
    K.anim((t) => bells.forEach((g, i) => { g.rotation.z = coveTide() ? Math.sin(t * 3 + i) * 0.2 : 0; }));
    // the gear train panel
    K.box({ x: 1090, y: 332, z: BZ + 10, w: 380, h: 236, d: 14, col: '#6a4a3a', tex: 'planks', tile: 50, r: 8 });
    K.box({ x: 1090, y: 320, z: BZ + 18, w: 356, h: 212, d: 4, col: '#8a6a4a' });
    for (const [x, y] of [[920, 116], [1260, 116], [920, 312], [1260, 312]]) K.sphere({ x, y, z: BZ + 22, r: 5, col: '#e0b04e', metal: 0.8 });
    K.picture({ x: 1090, y: 139, z: BZ + 22, w: 180, h: 30, key: 'c3train' + (set ? 1 : 0), res: 3, draw(c, w, h) { c.fillStyle = '#fff3d6'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a2030'; c.font = '800 14px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(set ? 'GEAR TRAIN: RUNNING' : 'GEAR TRAIN: 3 MISSING', w / 2, h / 2); } });
    const gs = [[970, 262, 34, 10, 1], [1210, 244, 28, 9, -1.2]];
    if (set) gs.push([1050, 262, 46, 14, -0.74], [1100, 204, 20, 7, 1.7], [1155, 204, 32, 11, -1.06]);
    else for (const [x, y, r] of [[1050, 262, 46], [1100, 204, 20], [1155, 204, 32]]) K.torus({ x, y, z: BZ + 24, r: r * 1.15, t: 1.6, col: '#3a2418', seg: 32 });
    const live = gs.map(([x, y, r, n, sp], i) => [cove3Gear(K, { x, y, z: BZ + 28 + i * 2, r, teeth: n, d: 8, col: i < 2 ? '#c9a24a' : ['#c98a2a', '#e0b04e', '#d9a23a'][i - 2], dynamic: true }), sp]);
    K.anim((t) => { for (const [g, sp] of live) g.rotation.z = -(set ? t * 1.2 : 0) * sp; });
    if (set) K.motes({ x1: 1020, x2: 1060, y1: 40, y2: 120, z1: BZ + 30, z2: BZ + 40, n: 8, kind: 'rise', col: '#ffffff', size: 22, opacity: 0.4, add: false });
    // brass pipes, the pressure gauge, oil can and bottles, the post, the door down
    K.cyl({ x: 370, y: 420, z: BZ + 30, r: 6, h: 380, col: '#c9a24a', metal: 0.8, rough: 0.3 }).rotation.z = Math.PI / 2;
    K.cyl({ x: 1115, y: 120, z: BZ + 30, r: 6, h: 350, col: '#c9a24a', metal: 0.8, rough: 0.3 }).rotation.z = Math.PI / 2;
    K.cyl({ x: 560, y: 426, z: BZ + 30, r: 6, h: 126, col: '#c9a24a', metal: 0.8, rough: 0.3 });
    K.cyl({ x: 560, y: 290, z: BZ + 30, r: 16, h: 8, col: '#e0b04e', metal: 0.8, rx: Math.PI / 2 }).position.set(560, -290, BZ + 36); K.cyl({ x: 560, y: 290, z: BZ + 40, r: 12, h: 2, col: '#fff8ea', rx: Math.PI / 2 }).position.set(560, -290, BZ + 41);
    { const nd = K.group({ x: 560, y: 290, z: BZ + 44, dynamic: true }); K.into(nd, () => K.box({ x: 0, y: 0, w: 2, h: 10, d: 1, col: '#c0504a' })); K.anim((t) => { nd.rotation.z = -(F('cove_gears_set') ? Math.sin(t * 2) * 0.6 + 0.4 : -1.1); }); }
    K.box({ x: 810, y: 460, z: -60, w: 60, h: 30, d: 30, col: '#c0504a', r: 4 }); K.torus({ x: 810, y: 424, z: -60, r: 12, t: 3, col: C3.slate, arc: Math.PI }).position.set(810, -428, -60);
    for (const [ox, col] of [[860, C3.green], [884, C3.blue]]) { K.cyl({ x: ox, y: 460, z: -50, r: 8, h: 22, col, rough: 0.15, opacity: 0.85 }); K.cyl({ x: ox, y: 438, z: -50, r: 3, h: 10, col }); }
    K.box({ x: 1340, y: 460, z: -40, w: 10, h: 198, d: 10, col: '#7a4a35' });
    K.box({ x: 92, y: 460, z: BZ + 6, w: 74, h: 108, d: 8, col: '#8a7078', r: 3 }); K.box({ x: 92, y: 460, z: BZ + 10, w: 60, h: 100, d: 6, col: '#7a3a2a', tex: 'planks', tile: 30, r: 3 });
    cove3RoomWindow(K, 115, 215, BZ, 110, 150, { frame: '#5a4048', mull: '#8a7078' });
    // big dark gears turning in the bottom corners (foreground)
    for (const [x, y, r, d] of [[-30, 600, 120, 1], [1440, 620, 150, -1]]) { const g = cove3Gear(K, { x, y, z: 220, r, teeth: 14, d: 20, col: '#5a4030', metal: 0.4, rough: 0.6, dynamic: true }); K.anim((t) => { g.rotation.z = -d * (F('cove_gears_set') ? t * 0.3 : 0.1); }); }
  };
})();

// ============================================================
// GULL CLIFFS
// ============================================================
let _cove3Strata = null;
function cove3StrataMat() {
  if (_cove3Strata) return _cove3Strata;
  const t = M3.canvasTex('c3strata', 256, 256, (c, w, h) => { const bands = ['#d2bf98', '#c4ad84', '#b89c74', '#c9b48c', '#ad9068', '#bfa67e']; let y = 0, k = 0; while (y < h) { const bh = 18 + cove3H(k * 3.1) * 26; c.fillStyle = bands[k % 6]; c.fillRect(0, y, w, bh + 1); y += bh; k++; } for (let i = 0; i < 260; i++) { c.fillStyle = cove3H(i * 7.1) > 0.5 ? 'rgba(255,245,225,.12)' : 'rgba(80,55,40,.12)'; c.beginPath(); c.arc(cove3H(i) * w, cove3H(i * 2.3) * h, 2 + cove3H(i * 3.3) * 6, 0, TAU); c.fill(); } c.strokeStyle = 'rgba(70,45,30,.3)'; c.lineWidth = 1.5; for (let i = 0; i < 14; i++) { let x = cove3H(i * 5.7) * w, y2 = cove3H(i * 8.9) * h; c.beginPath(); c.moveTo(x, y2); for (let k2 = 0; k2 < 4; k2++) { x += (cove3H(i + k2) - 0.5) * 16; y2 += 10 + cove3H(i * k2 + 2) * 12; c.lineTo(x, y2); } c.stroke(); } });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return (_cove3Strata = M3.std('#ffffff', { map: t, rough: 0.95 }));
}
function cove3Lighthouse(K, x, y, z, lit, s = 1) {
  const g = K.group({ x, y, z, s }); let beams = null;
  K.into(g, () => {
    K.cyl({ x: 0, y: 0, r: 64, h: 18, col: '#b8ac98', tex: 'stone', tile: 40, seg: 24 });
    K.cyl({ x: 0, y: -16, rb: 50, rt: 33, h: 200, col: '#fff8ea', tex: 'brick', tile: 60, seg: 24 });
    for (let i = 0; i < 4; i++) { const yb = -40 - i * 50, f = (yb + 16) / -200; K.cyl({ x: 0, y: yb, rb: 50.6 - 17 * f, rt: 50.6 - 17 * (f + 0.12), h: 24, col: C3.red, seg: 24 }); }
    for (const [wy, ww] of [[-150, 8], [-92, 9]]) K.box({ x: 0, y: wy + 16, z: 44 - (wy + 100) * 0.06, w: ww + 4, h: 18, d: 6, col: '#3a4a6a', r: 3 });
    K.cyl({ x: 0, y: -210, r: 44, h: 10, col: C3.slate, seg: 24 });
    for (let a = 0; a < 16; a++) { const an = a / 16 * TAU; K.box({ x: Math.cos(an) * 40, y: -220, z: Math.sin(an) * 40, w: 2.5, h: 14, d: 2.5, col: C3.slate }); }
    K.cyl({ x: 0, y: -208, r: 24, h: 40, col: lit ? '#fff0a8' : '#9ec8e0', glow: lit ? 2.5 : 0.1, rough: 0.1, seg: 16, cast: false });
    K.sphere({ x: 0, y: -248, r: 28, sy: 0.9, col: C3.red, seg: 16 }); K.cyl({ x: 0, y: -270, r: 3, h: 14, col: C3.slate });
    K.box({ x: 0, y: -16, z: 46, w: 24, h: 36, d: 8, col: '#5a3a2a', r: 4 });
  });
  if (lit) { K.glow({ x, y: y - 228 * s, z: z + 30, r: 90 * s, col: '#fff2b0', opacity: 0.8, pulse: 3 }); }
  return g;
}
(() => {
  const sc = SCENES.cove_cliffs;
  sc.floorZ = [-150, 160];
  sc.plats.forEach((p) => { p.model3d = (K, pp) => { K.box({ x: pp.w / 2, y: 26, z: -40, w: pp.w + 10, h: 28, d: 130, col: pp.s === 'crumble' ? '#c9b48c' : '#b8a47c', tex: 'stone', tile: 70, r: 9 }); K.box({ x: pp.w / 2, y: 2, z: -40, w: pp.w + 12, h: 6, d: 132, col: '#7dbf62', r: 3 }); if (pp.s === 'crumble') for (let i = 1; i < 3; i++) K.box({ x: pp.w * i / 3, y: 27, z: -40, w: 3, h: 30, d: 134, col: '#5a3a20' }); cove3Blobs(K, [{ x: pp.w * 0.3, y: 50, z: -90, r: 34, sx: 1.4, sy: 0.8 }, { x: pp.w * 0.7, y: 56, z: -100, r: 30, sx: 1.3, sy: 0.7 }], '#a8946c', { ico: 1, flat: true }); }; });
  cove3Hazards(sc, (h, i) => {
    if (i === 0) return cove3HzCrab('#ef6a4a', 1);
    if (i < 3) return cove3HzGull(1);
    const X = i === 3 ? 1975 : 1760, FY = i === 3 ? 360 : 470; h.x = X;
    return (K) => { const rk = K.group({ dynamic: true }), sh = K.group({ dynamic: true }); K.into(rk, () => K.rock({ x: 0, y: 14, s: 0.6, col: '#9a8f86' })); K.into(sh, () => K.cyl({ x: 0, y: 0, r: 18, h: 1, col: '#2a1a30', opacity: 0.35, cast: false })); return (t) => { const k = h.k || 0; rk.visible = h.y > -70 && h.y < FY; rk.rotation.z = -k * 6; sh.visible = k < 1.6; sh.position.y = -(FY - h.y) - 0.5 + 0; sh.scale.setScalar(k < 0.7 ? 0.6 + k : 1.2); }; };
  });
  sc.actors[0].model3d = (K) => { const sq = cove3Squawk(K, 1.05); M3.bake(sq.g); return (t) => sq.update(t); };
  sc.set3d = function (K) {
    const lit = F('cove_lens');
    cove3NoWalls(this, K);
    cove3Sky(K, { w: this.w, sunX: 600, cloudY: -200, cloudY2: 80 });
    cove3Far(K, { w: this.w, seaY: 960, headland: false });
    K.hills({ x1: -4000, x2: this.w + 4000, z: -4200, y: 980, h: 260, amp: 200, col: '#8fb07e', seed: 11, freq: 4 });
    // the strata cliff behind the beach, with a grassy cap
    const top = [[-1400, 230], [-10, 250], [250, 262], [560, 400], [900, 520], [1300, 430], [1650, 330], [1900, 270], [2130, 240]];
    const prof = []; for (let i = 0; i < top.length - 1; i++) for (let k = 0; k < 8; k++) { const u = k / 8, [x1, y1] = top[i], [x2, y2] = top[i + 1]; prof.push([lerp(x1, x2, u), lerp(y1, y2, u * u * (3 - 2 * u))]); } prof.push(top[top.length - 1]);
    K.extrude({ pts: [[-1400, 980], ...prof, [2130, 980]], d: 520, z: -420, mat: cove3StrataMat(), tex: 'x', tile: 260 });
    K.extrude({ pts: [...prof.map(([x, y]) => [x, y - 6]), ...prof.slice().reverse().map(([x, y]) => [x, y + 22])], d: 530, z: -420, col: '#79bd63', rough: 1 });
    for (let i = 0; i < 40; i++) { const x = -200 + i * 58, y = coveCliffY(Math.max(-10, Math.min(2130, x))); K.cyl({ x, y: y + 4, z: -160 + cove3H(i) * 10, r: 3, rt: 0.5, h: 14 + cove3H(i * 3) * 12, col: ['#5f9a4c', '#6faa58', '#88c066'][i % 3] }); }
    // burrows, nests with eggs, flowers on the face
    for (const [x, y, r] of [[780, 660, 22], [1180, 560, 16], [1500, 470, 20], [1950, 520, 26], [140, 520, 18]]) K.cyl({ x, y, z: -158, r, h: 4, col: '#2a1a20', rx: Math.PI / 2, cast: false }).position.set(x, -y, -158);
    for (const [x, y] of [[700, 430], [1300, 470], [1800, 300]]) { K.torus({ x, y, z: -150, r: 22, t: 7, col: '#8a6a3a', rx: Math.PI / 2 + 0.3, seg: 12 }); for (let k = 0; k < 3; k++) K.sphere({ x: x - 8 + k * 8, y: y - 6, z: -150, r: 5, sy: 1.25, col: '#f6f0e0' }); }
    // the cave and the waterfall in front of it
    K.extrude({ pts: (() => { const p = [[250, 700]]; for (let i = 0; i <= 12; i++) { const a = Math.PI + i * Math.PI / 12; p.push([335 + Math.cos(a) * 85, 640 + Math.sin(a) * 56]); } p.push([420, 700]); return p; })(), d: 4, z: -156, col: '#1e1626' });
    const wt = M3.canvasTex('c3fall', 64, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(160,215,245,.75)'); g.addColorStop(0.5, 'rgba(230,248,255,.85)'); g.addColorStop(1, 'rgba(140,200,235,.75)'); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(cove3H(i) * w, cove3H(i * 3) * h, 1.5, 20 + cove3H(i * 5) * 40); } });
    wt.wrapS = wt.wrapT = THREE.RepeatWrapping; wt.repeat.set(2, 2);
    const fm = new THREE.MeshStandardMaterial({ map: wt, transparent: true, opacity: 0.8, roughness: 0.1, emissive: new THREE.Color('#bfe6ff'), emissiveIntensity: 0.25, depthWrite: false });
    const fall = new THREE.Mesh(new THREE.PlaneGeometry(136, 560), fm); fall.position.set(340, -542, -60); K.add(fall, { dynamic: true });
    K.anim((t) => { wt.offset.y = (t * 1.4) % 1; });
    K.cyl({ x: 340, y: 270, z: -110, r: 72, h: 14, col: '#bfe9ff', rough: 0.1, opacity: 0.85, rx: Math.PI / 2 }).scale.set(1, 1, 0.5);
    K.cyl({ x: 340, y: 819.5, z: -40, r: 110, h: 1, col: '#9fd8f4', rough: 0.05, metal: 0.2, cast: false }).scale.z = 0.35;
    K.motes({ x1: 260, x2: 420, y1: 740, y2: 820, z1: -80, z2: 0, n: 30, kind: 'rise', col: '#ffffff', size: 18, opacity: 0.35, add: false });
    for (const [col, r] of [['#ff6a6a', 90], ['#ffd25a', 84], ['#7cd07a', 78], ['#6ab0ff', 72], ['#9b7bff', 66]]) K.torus({ x: 340, y: 820, z: -112, r: r * 1.12, t: 2.6, col, arc: Math.PI, seg: 24, opacity: 0.28 });
    // the beach: pebbles, rocks, driftwood, tide pools, signs
    cove3FloorExt(K, this, { only: 'left', y: 820 });
    for (const [x, s] of [[80, 1.2], [1180, 0.9], [1700, 1.4], [2020, 1]]) { K.rock({ x, y: 822, z: -60, s, col: '#8d8aa8' }); K.rock({ x: x + 34 * s, y: 822, z: -40, s: s * 0.6, col: '#9d9ab6' }); }
    { const d = K.cyl({ x: 880, y: 812, z: -30, r: 10, h: 140, col: '#c8b8a0', tex: 'bark' }); d.rotation.z = Math.PI / 2 - 0.06; d.position.set(880, -812, -30); }
    for (const [x, w] of [[560, 70], [1000, 90], [1500, 80], [1900, 100]]) K.cyl({ x, y: 819.5, z: 40, r: w, h: 1, col: '#8ccbe8', rough: 0.05, metal: 0.2, cast: false }).scale.z = 0.25;
    for (let i = 0; i < 60; i++) K.sphere({ x: cove3H(i * 1.91) * 2130, y: 820, z: -120 + cove3H(i * 3.7) * 260, r: 2 + cove3H(i) * 3, sy: 0.6, col: ['#a39a8a', '#8d8aa8', '#c9bca4'][i % 3], ico: 0 });
    cove3Sign(K, 150, 820, -40, '← Clocktower Square', { postH: 64, w: 170 });
    // the headland: rock face, fence, shed, flag and the lighthouse
    K.box({ x: 2124, y: 900, z: 0, w: 16, h: 620, d: 310, col: '#958a80', tex: 'stone', tile: 70 });
    cove3Lighthouse(K, 2440, 280, -120, lit, 1.15);
    { const g = K.group({ x: 2440, y: 280, z: -60 }); K.into(g, () => { K.box({ x: 0, y: 0, w: 46, h: 76, d: 10, col: '#d8cfba', r: 4 }); K.box({ x: 0, y: 0, z: 4, w: 36, h: 66, d: 6, col: '#5a3a2a', tex: 'planks', tile: 20, r: 4 }); }); }
    K.fence({ x1: 2160, x2: 2340, y: 280, z: -110, col: '#f3e3c3', h: 40, gap: 30 });
    cove3Sign(K, 2260, 280, -60, 'Lighthouse →', { postH: 60 });
    cove3Home(K, { x: 2545, y: 280, z: -150, w: 70, h: 54, d: 60, wall: '#e9e2cf', roof: C3.red, wins: 0, door: 0, doorW: 26, doorH: 40, roofH: 30, gable: true, tex: 'plain' });
    cove3LifeRing(K, 2496, 250, -140, 12);
    K.flag({ x: 2588, y: 280, z: -160, h: 90, w: 30, fh: 16, col: C3.blue });
    K.grass({ x1: 2140, x2: 2600, y: 280, z1: 120, z2: 158, n: 60, col: '#6cb957' });
    cove3GullSit(K, 712, 419, -150, 0.5); cove3GullSit(K, 1786, 289, -150, 0.5, -1); cove3GullSit(K, 2545, 198, -150, 0.45);
    cove3Fore(K, this, ['rocks'], 520, 160);
  };
})();

// ============================================================
// THE LIGHTHOUSE (tall interior)
// ============================================================
(() => {
  const sc = SCENES.cove_light;
  sc.floorZ = [-120, 140];
  const step = (K, p) => { K.box({ x: p.w / 2, y: 14, z: -16, w: p.w, h: 14, d: 92, col: C3.woodL, tex: 'planks', tile: 40, r: 4 }); if (p.s === 'crumble') for (let i = 1; i < 3; i++) K.box({ x: p.w * i / 3, y: 15, z: -16, w: 3, h: 15, d: 94, col: '#3a2418' }); const b = K.box({ x: p.w / 2, y: 44, z: -62, w: 8, h: 8, d: 90, col: C3.slate, metal: 0.5 }); b.rotation.x = -0.55; b.position.set(p.w / 2, -34, -70); for (const x of [8, p.w - 8]) K.box({ x, y: 0, z: -56, w: 3, h: 30, d: 3, col: C3.slate }); K.rope({ pts: [[6, -30, -56], [p.w / 2, -24, -56], [p.w - 6, -30, -56]], r: 1.2, col: C3.slate }); };
  sc.plats.forEach((p, i) => { if (i < sc.plats.length - 1) p.model3d = step; });
  sc.plats[sc.plats.length - 1].model3d = (K, p) => { K.box({ x: p.w / 2 - 40, y: 14, z: -10, w: p.w + 80, h: 14, d: 240, col: '#8a6a4a', tex: 'planks', tile: 60 }); K.box({ x: p.w / 2 - 40, y: 26, z: -10, w: p.w + 84, h: 12, d: 244, col: C3.slate }); };
  sc.actors.find((a) => a.name === 'Gull Nest').model3d = (K) => { const g = K.group({ dynamic: true }); K.into(g, () => { K.torus({ x: 0, y: -6, r: 44, t: 12, col: '#8a6a3a', rx: Math.PI / 2, seg: 18 }); K.sphere({ x: 0, y: -2, r: 40, sy: 0.2, col: '#6a4a2a' }); for (let i = 0; i < 9; i++) { const tw = K.cyl({ x: -40 + i * 10, y: -10, z: 20, r: 1.3, h: 30, col: '#a07a4a' }); tw.rotation.z = Math.PI / 2 + (cove3H(i) - 0.5) * 0.8; } K.sphere({ x: -14, y: -14, z: 6, r: 7, sy: 0.5, col: '#e9e9ea', metal: 0.8, rough: 0.2 }); K.box({ x: 22, y: -12, z: 8, w: 12, h: 4, d: 6, col: '#c9d6ea', metal: 0.7 }); }); M3.bake(g); const gear = K.group({ dynamic: true }); K.into(gear, () => cove3Gear(K, { x: 12, y: -14, z: 6, r: 11, teeth: 8, d: 4, col: '#e0b04e' })); return () => { gear.visible = !F('cove_lens'); }; };
  cove3Hazards(sc, (h, i) => i < 2 ? cove3HzGull(1) : (K) => { const g = cove3GullFly(K, { s: 0.95 }); return (t) => { const ok = h.cond ? h.cond() : true, inn = h.inner || h; g.visible = ok; g.position.set(inn.x - (h.x || 0), -(inn.y - (h.y || 0)), 0); g.userData.flap(t); g.scale.x = (inn.f || 1) * 0.95; }; });
  sc.set3d = function (K) {
    const lit = F('cove_lens');
    cove3NoWalls(this, K);
    cove3Sky(K, { w: this.w, sunX: 700, cloudY: -300, cloudY2: -60 });
    cove3Far(K, { w: this.w, seaY: 760, headland: false });
    // the whitewashed round wall (a half cylinder), with red bands
    const T3 = K.T, mk = (y1, y2, col, tex, r = 400) => { const g = new T3.CylinderGeometry(r, r, y2 - y1, 40, 1, true, Math.PI / 2, Math.PI); const m = new T3.Mesh(g, M3.std(col, { tex, side: T3.BackSide, rough: 0.9 })); if (tex) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 12, uv.getY(i) * (y2 - y1) / 80); } m.scale.z = 0.32; m.position.set(480, -(y1 + y2) / 2, 0); m.receiveShadow = true; K.add(m); };
    mk(300, 1560, '#f3ead6', 'brick');
    for (let y = 360; y < 1520; y += 260) mk(y, y + 40, '#e8a098', 'brick', 396);
    K.box({ x: 480, y: 1580, z: -60, w: 1000, h: 60, d: 200, col: '#d8cfba', tex: 'stone', tile: 60 });
    // windows looking out to sea, with shafts; lanterns; odds and ends on the wall
    for (const [x, y, d] of [[200, 1300, 1], [720, 1000, -1], [220, 760, 1], [700, 520, -1]]) { const zw = -128 * Math.sqrt(Math.max(0, 1 - ((x + 20 - 480) / 400) ** 2)) + 6; cove3ArchWindow(K, x, y, zw, 40, 60, { frame: '#cfc6b0', sill: '#e6dcc4', glass: '#cdeefa', shaft: [d * 150, y + 300, 0.13] }); }
    for (const [lx, ly] of [[480, 1350], [540, 1110], [740, 760], [430, 470]]) { const zw = -128 * Math.sqrt(Math.max(0, 1 - ((lx - 480) / 400) ** 2)) + 20; K.box({ x: lx, y: ly - 20, z: zw, w: 6, h: 22, d: 20, col: C3.slate }); cove3Lantern(K, lx, ly + 14, zw + 14, true, 1.1); K.light({ x: lx, y: ly, z: 60, col: '#ffcf8a', int: 1.2, dist: 420 }); }
    K.cyl({ x: 600, y: 1180, z: -118, r: 26, h: 8, col: '#a07a2a', metal: 0.6, rx: Math.PI / 2 }).position.set(600, -1180, -116); K.cyl({ x: 600, y: 1180, z: -110, r: 20, h: 2, col: '#fff8ea', rx: Math.PI / 2 }).position.set(600, -1180, -110);
    K.box({ x: 320, y: 916, z: -116, w: 100, h: 72, d: 3, col: '#e8d6a8', rz: 0.03 });
    K.box({ x: 555, y: 706, z: -122, w: 70, h: 86, d: 6, col: '#8a5a35', r: 3 }); K.picture({ x: 555, y: 663, z: -118, w: 54, h: 70, key: 'c3granny', res: 3, draw(c, w, h) { c.fillStyle = '#f3e3c3'; c.fillRect(0, 0, w, h); c.fillStyle = '#6a5a4a'; c.beginPath(); c.arc(w / 2, 24, 11, 0, TAU); c.fill(); c.beginPath(); c.moveTo(w / 2 - 18, h - 6); c.quadraticCurveTo(w / 2, 30, w / 2 + 18, h - 6); c.fill(); } });
    { const zw = -100; cove3LifeRing(K, 760, 1220, zw + 4, 16); cove3Coil(K, 160, 1010, -40, 14); }
    // Barnaby's corner at the bottom: armchair, rug, tea table, books, stove, door
    { const g = K.group({ x: 240, y: 1520, z: -50 }); K.into(g, () => { K.box({ x: 0, y: -6, w: 120, h: 50, d: 70, col: '#c0504a', r: 14 }); K.box({ x: 0, y: -50, z: -28, w: 120, h: 70, d: 18, col: '#a0403a', r: 10 }); for (const k of [-1, 1]) K.box({ x: k * 58, y: -6, w: 26, h: 76, d: 72, col: '#a0403a', r: 10 }); K.box({ x: 0, y: -40, z: 10, w: 70, h: 8, d: 30, col: C3.teal, r: 3 }); }); }
    K.cyl({ x: 330, y: 1519.4, z: 30, r: 160, h: 1, col: '#5a7ab0', tex: 'carpet', cast: false }).scale.z = 0.4;
    K.box({ x: 425, y: 1520, z: -30, w: 10, h: 40, d: 10, col: '#8a5a3a' }); K.box({ x: 425, y: 1480, z: -30, w: 90, h: 8, d: 50, col: '#8a5a3a', r: 2 });
    K.lathe({ x: 402, y: 1476, z: -30, pts: [[0, 0], [12, -2], [14, -10], [9, -18], [0, -20]], col: C3.teal }); K.cyl({ x: 440, y: 1476, z: -30, r: 6, h: 14, col: '#fff8ea' });
    for (let i = 0; i < 4; i++) K.box({ x: 512 + (i % 2) * 4, y: 1520 - i * 8, z: -60, w: 44 - i * 3, h: 8, d: 30, col: [C3.blue, '#c0504a', C3.green, '#e0b04e'][i], r: 1 });
    // the stove: against the right-hand wall. It used to stand at x 772, on top of the boathouse hatch, with its pipe across the hatch's sign
    K.box({ x: 848, y: 1520, z: -28, w: 46, h: 60, d: 44, col: C3.slate, metal: 0.4, r: 9 }); K.box({ x: 848, y: 1502, z: -5, w: 24, h: 16, d: 4, col: '#ff9a3a', glow: 2, cast: false });
    K.cyl({ x: 848, y: 1460, z: -28, r: 7, h: 110, col: C3.iron, metal: 0.5 }); K.cyl({ x: 848, y: 1350, z: -28, r: 7, h: 44, col: C3.iron, metal: 0.5, rx: Math.PI / 2 }).position.set(848, -1357, -46);
    K.box({ x: 640, y: 1520, z: -88, w: 74, h: 106, d: 8, col: '#d8cfba', r: 4 }); K.box({ x: 640, y: 1520, z: -84, w: 60, h: 96, d: 6, col: '#5a3a2a', tex: 'planks', tile: 30, r: 4 });
    { const r = K.cyl({ x: 690, y: 1520, z: -70, r: 3, h: 110, col: '#8a5a3a' }); K.sphere({ x: 690, y: 1410, z: -70, r: 6, col: '#8a5a3a' }); K.box({ x: 690, y: 1470, z: -64, w: 28, h: 50, d: 12, col: '#3a6aa0', r: 6 }); }
    // ---- the lantern room: glass, the dome, the Great Lens and its beams
    for (let x = 140; x <= 820; x += 68) K.box({ x, y: 300, z: -60, w: 6, h: 180, d: 6, col: C3.slate, metal: 0.4 });
    K.box({ x: 480, y: 212, z: -60, w: 730, h: 6, d: 6, col: C3.slate });
    K.box({ x: 480, y: 300, z: -70, w: 720, h: 180, d: 2, col: '#cfeefa', rough: 0.05, metal: 0.1, opacity: 0.18 });
    { const dg = new T3.SphereGeometry(390, 40, 12, 0, Math.PI * 2, 0, Math.PI / 2); const d = new T3.Mesh(dg, M3.std(C3.red, { rough: 0.6, side: T3.DoubleSide })); d.scale.set(1, 0.27, 0.32); d.position.set(480, -124, -60); d.castShadow = true; K.add(d); }
    K.box({ x: 480, y: 128, z: -60, w: 780, h: 10, d: 260, col: C3.slate }); K.sphere({ x: 480, y: 14, z: -60, r: 12, col: C3.slate }); K.cyl({ x: 480, y: 4, z: -60, r: 4, h: 14, col: C3.slate });
    K.box({ x: 480, y: 300, z: -60, w: 96, h: 12, d: 60, col: C3.iron, metal: 0.5, r: 3 }); K.box({ x: 480, y: 288, z: -60, w: 80, h: 18, d: 50, col: C3.slate, r: 3 });
    const lens = K.box({ x: 480, y: 270, z: -60, w: 120, h: 110, d: 70, r: 30, col: lit ? '#fff2b0' : '#9ec8e0', glow: lit ? 2.6 : 0.15, rough: 0.05, metal: 0.1, cast: false });
    for (const y of [176, 252]) K.box({ x: 480, y: y + 3, z: -24, w: 128, h: 6, d: 4, col: '#c9a24a', metal: 0.8 });
    if (lit) {
      K.glow({ x: 480, y: 215, z: 0, r: 200, col: '#fff2b0', opacity: 0.6, pulse: 3 });
      K.light({ x: 480, y: 220, z: 60, col: '#fff0c0', int: 2.2, dist: 700 });
      const beams = K.group({ x: 480, y: 215, z: -60, dynamic: true });
      const bm = new T3.MeshBasicMaterial({ color: new T3.Color('#fff4c0'), transparent: true, opacity: 0.16, blending: T3.AdditiveBlending, depthWrite: false, side: T3.DoubleSide, fog: false });
      for (const k of [0, Math.PI]) { const cg = new T3.ConeGeometry(120, 1400, 24, 1, true); cg.translate(0, -700, 0); const c = new T3.Mesh(cg, bm); c.rotation.z = Math.PI / 2; c.rotation.y = k; const holder = new T3.Group(); holder.rotation.y = k; holder.add(c); beams.add(holder); }
      K.anim((t) => { beams.rotation.y = t * 0.8; });
    }
    // the outer balcony rail
    K.box({ x: 905, y: 300, z: -60, w: 92, h: 10, d: 120, col: C3.slate });
    for (let x = 870; x <= 940; x += 14) K.box({ x, y: 290, z: -110, w: 4, h: 42, d: 4, col: C3.slate }); K.box({ x: 905, y: 246, z: -110, w: 92, h: 5, d: 5, col: C3.slate });
    K.motes({ x1: 140, x2: 820, y1: 320, y2: 1520, z1: -100, z2: 60, n: 70, col: '#fff2d0', size: 5, opacity: 0.55 });
  };
})();

SCENES.cove_tower.env3d = { sun: ['#ffe2c0', 1.3, [0.4, 0.75, 0.6]], hemi: ['#e8e0ff', '#6a5a50', 1.5] };
SCENES.cove_works.env3d = { sun: ['#ffe2c0', 1.2, [0.3, 0.8, 0.6]], hemi: ['#ffe8d0', '#5a4040', 1.3] };
SCENES.cove_wreck.env3d = { sun: ['#9cc0ff', 0.7, [-0.3, 0.85, 0.45]], bloom: [0.6, 0.6, 0.75] };
for (const id of ['cove_bakery', 'cove_tinker', 'cove_stock']) SCENES[id].env3d = { sun: ['#ffe8c8', 1.8, [0.35, 0.8, 0.6]], hemi: ['#fff0dc', '#6a5040', 1.3] };
// keep the same 3D player avatar across scene changes (works around a core leak, see report)

// ============================================================
// The auctioneer in the clock mask. Muckle did it for boot sales. Pike did it for the fleet.
// ============================================================
const coveV3 = () => F('cove_v3');
const coveBellDown = () => coveV3() && !F('cove_hoisted');
const coveClockRunning = () => F('cove_gears_set') && (!F('cove_minnow_stolen') || F('cove_refit'));
const coveDone = () => F('cove_done') || (!coveV3() && S.stamps.includes('cove'));
const COVE_TOCK_LOOK = { skin: '#d8d2c0', hair: 'bald', hairColor: '#2a1a14', hat: 'tophat', hatColor: '#173644', shirt: '#cc3840', pattern: 'stripe', extra: 'vest', extraColor: '#12818c', pants: '#3a3350', shoes: '#2a2030', glasses: 'monocle', body: 'tall', eyes: 'sleepy' };
const COVE_KEEPSAKES = ['cove_bottle', 'cove_goldboot', 'cove_pearl', 'cove_doubloon', 'cove_marble', 'cove_cogcharm'];

// ---------- old saves: offer the new story ----------
function coveHasOldProgress() { return S.stamps.includes('cove') || Object.keys(S.flags).some((k) => k.startsWith('cove_') && k !== 'cove_seen'); }
function coveResetForV3() {
  for (const k of Object.keys(S.flags)) if ((k.startsWith('cove_') && k !== 'cove_seen') || k.startsWith('zone_cove_')) delete S.flags[k];
  S.inv = S.inv.filter((id) => !id.startsWith('cove_') || COVE_KEEPSAKES.includes(id));
  for (const id of Object.keys(SCENES)) { const sc = SCENES[id]; if (sc.island !== 'cove') continue; for (const p of sc.pickups || []) if (p.item && !p.secret) delete S.collected[p.key]; for (const cr of sc.crates || []) if (S.crates) delete S.crates[cr.id]; }
  if (S.powers) S.powers = S.powers.filter((p) => p !== 'cove_grapple'); if (S.power === 'cove_grapple') S.power = S.powers[0] || null;
  setF('cove_v3'); saveGame(); updatePowerBtn();
}
function coveVersionCheck() {
  if (coveV3()) return false;
  if (!coveHasOldProgress()) { setF('cove_v3'); return false; }
  say([
    [null, 'Tidewhistle Cove has a brand-new story: a masked stranger, a runaway bell, rooftop chases and a clockwork crab the size of a cottage!'],
    { choices: [
      ['Play the new story from the start (keep my coins, stamp and secrets)', [() => { coveResetForV3(); SCENES.cove_dock.onEnter(); }]],
      ['Keep my old progress for now', [() => { setF('cove_v3'); setF('cove_hook'); if (F('cove_tide')) { setF('cove_done'); } }, [null, 'No problem. Harbormaster Quayle can start the new story for you any time.']]],
    ] },
  ]);
  return true;
}

// ---------- the Anchor Grapple ----------
const COVE_ZIP = { on: false, rope: 0 };
// run fn after `secs` of game time, only if still in the same scene
const COVE_LATER = [];
function coveLater(fn, secs = 0.05) { COVE_LATER.push({ fn, t: secs, sid: scene && scene.id }); }
function coveLaterTick(dt) { for (let i = COVE_LATER.length - 1; i >= 0; i--) { const L = COVE_LATER[i]; if (!scene || L.sid !== scene.id) { COVE_LATER.splice(i, 1); continue; } L.t -= dt; if (L.t <= 0) { COVE_LATER.splice(i, 1); try { L.fn(); } catch (e) { console.error(e); } } } }
function coveZipTo(tx, ty, o = {}) {
  const Z = COVE_ZIP;
  Object.assign(Z, { on: true, fx: P.x, fy: P.y, tx, ty, hx: o.hx ?? tx, hy: o.hy ?? ty - 70, t: 0, arc: o.arc ?? 46, done: o.done || null, sid: scene.id });
  Z.dur = o.dur || clamp(Math.hypot(tx - P.x, ty - P.y) / 760, 0.35, 0.85);
  Z.rope = 1; P.climb = null; P.target = null; P.pending = null; P.vx = 0; P.vy = 0;
  sfx('whoosh'); setTimeout(() => sfx('click'), 120);
}
// a quick "yank" line from the player to a point (for pulling things)
function coveYank(x, y, secs = 0.6) { Object.assign(COVE_ZIP, { yx: x, yy: y, rope: secs, ysid: scene && scene.id }); sfx('whoosh'); setTimeout(() => sfx('scrape'), 160); }
function coveZipTick(dt) {
  const Z = COVE_ZIP;
  if (Z.rope > 0 && !Z.on) Z.rope -= dt;
  if (!Z.on) return;
  if (!scene || Z.sid !== scene.id) { Z.on = false; Z.rope = 0; return; }
  Z.t = Math.min(1, Z.t + dt / Z.dur);
  const k = Z.t * Z.t * (3 - 2 * Z.t);
  P.x = lerp(Z.fx, Z.tx, k); P.y = lerp(Z.fy, Z.ty, k) - Math.sin(Math.PI * k) * Z.arc;
  P.vx = 0; P.vy = 0; P.onGround = false; P.plat = null; P.facing = Math.sign(Z.tx - Z.fx) || P.facing; P.walk += dt * 6;
  if (Z.t >= 1) { Z.on = false; Z.rope = 0.15; P.x = Z.tx; P.y = Z.ty; P.vy = 30; dust(P.x, P.y); sfx('land'); const f = Z.done; Z.done = null; if (f) f(); }
}
// rope endpoints for drawing, or null
function coveRopeEnds() {
  const Z = COVE_ZIP;
  if (Z.on) return [P.x + P.facing * 10, P.y - 70, Z.hx, Z.hy];
  if (Z.rope > 0 && Z.yx != null && scene && Z.ysid === scene.id) return [P.x + P.facing * 10, P.y - 70, Z.yx, Z.yy];
  return null;
}
function coveHookIcon(c) {
  // a brass launcher with an anchor-shaped hook on a coiled line
  c.save(); c.lineCap = 'round';
  c.lineWidth = 3; c.strokeStyle = '#d9b27a'; c.beginPath(); c.moveTo(14, 50); c.quadraticCurveTo(4, 30, 20, 26); c.quadraticCurveTo(36, 22, 34, 12); c.stroke();
  rr(c, 6, 40, 26, 16, 5); fs(c, '#c9a24a', 2.5);
  c.lineWidth = 7; c.strokeStyle = INK; c.beginPath(); c.moveTo(40, 8); c.lineTo(40, 44); c.stroke(); c.lineWidth = 4; c.strokeStyle = '#9aa3b8'; c.stroke();
  c.lineWidth = 7; c.strokeStyle = INK; c.beginPath(); c.arc(40, 34, 16, 0.25, Math.PI - 0.25); c.stroke(); c.lineWidth = 4; c.strokeStyle = '#9aa3b8'; c.stroke();
  for (const k of [-1, 1]) { c.beginPath(); c.moveTo(40 + k * 16, 38); c.lineTo(40 + k * 21, 30); c.lineTo(40 + k * 10, 32); c.closePath(); fs(c, '#9aa3b8', 2); }
  circ(c, 40, 8, 5); fs(c, '#e0b04e', 2); rr(c, 32, 16, 16, 5, 2); fs(c, '#9aa3b8', 2);
  c.restore();
}
POWERS.cove_grapple = {
  name: 'Anchor Grapple', island: 'cove', color: '#e0b04e', cooldown: 0.8,
  desc: 'Granny Maud’s salvage hook. Press Q near a glowing hook ring to zip straight to it. Anywhere else, Q gives you a big grapple-hop.',
  icon(c) { coveHookIcon(c); },
  use(handled) {
    if (handled) return;
    if (P.climb || cutActive()) return;
    powerBoost({ jump: 1.35 }, 0.6); P.mods = playerMods();
    if (P.onGround || P.coyote > 0) { jumpQueued = true; }
    else if (!P.coveHop) { P.coveHop = true; P.vy = Math.min(P.vy, -620); sfx('boing'); }
    sparkle(P.x, P.y - 90, '#ffe7a0', 10);
    if (scene && scene.island === 'cove') coveYank(P.x + P.facing * 60, P.y - 190, 0.3);
  },
};
// mid-air hop resets when you land (checked every frame from the cove scenes and the power itself)
(function () { const up = storyUpdate; storyUpdate = function (dt, live) { if (P.onGround || P.climb) P.coveHop = false; return up(dt, live); }; })();

// a hook point: a glowing iron ring. Q near it (with the grapple equipped) zips you to (tx, ty)
function coveHookPoint(o) {
  return {
    name: o.name || 'Hook Ring', x: o.x, y: o.y, w: 70, h: 70, hint: o.hint || 'Hook ring', powerRange: o.range || 280, cond: o.cond, ring: true,
    talk() {
      if (!hasPower('cove_grapple')) { say([[null, o.locked || 'A big iron mooring ring, bolted on tight. With a proper grappling hook you could swing right up to it.']]); return; }
      if (S.power !== 'cove_grapple') { say([[null, 'A hook ring! Switch to the Anchor Grapple in your Journal, then press Q (or the Power button) near it.']]); return; }
      say([[null, 'A hook ring. Press Q (or the Power button) to zip to it!']]);
    },
    onPower(id, a) {
      if (id !== 'cove_grapple') return false;
      if (o.can && !o.can()) return false;
      if (Math.abs(P.x - o.tx) < 30 && Math.abs(P.y - o.ty) < 30) return false;
      coveZipTo(o.tx, o.ty, { hx: o.x, hy: o.y - 30, arc: o.arc, done: o.done });
      return true;
    },
    draw(c, t, a) { coveRing2D(c, t); },
    model3d(K, a) { return cove3Ring(K, a); },
  };
}
function coveRing2D(c, t) {
  const on = hasPower('cove_grapple'), p = on ? 0.6 + Math.sin(t * 4) * 0.4 : 0;
  if (on) { const rg = c.createRadialGradient(0, -30, 0, 0, -30, 40); rg.addColorStop(0, `rgba(255,220,120,${0.5 * p})`); rg.addColorStop(1, 'rgba(255,220,120,0)'); c.fillStyle = rg; circ(c, 0, -30, 40); c.fill(); }
  c.lineWidth = 9; c.strokeStyle = INK; circ(c, 0, -30, 16); c.stroke(); c.lineWidth = 5; c.strokeStyle = '#8a8fa8'; c.stroke();
  rr(c, -8, -54, 16, 12, 3); fs(c, '#6a6478', 2);
}
function cove3Ring(K, a) {
  const g = K.group({ dynamic: true }); let halo;
  K.into(g, () => {
    K.box({ x: 0, y: -46, z: -6, w: 18, h: 14, d: 10, col: C3.iron, metal: 0.6, rough: 0.4, r: 2 });
    K.torus({ x: 0, y: -30, z: 0, r: 15, t: 3.6, col: '#9aa3b8', metal: 0.85, rough: 0.3, seg: 24 });
    halo = K.glow({ x: 0, y: -30, z: 6, r: 42, col: '#ffd98a', opacity: 0 });
  });
  M3.bake(g);
  return (t) => { const on = hasPower('cove_grapple'); const near = on && Math.abs(P.x - a.x) < (a.powerRange || 280) && Math.abs(P.y - a.y) < 260; if (halo) halo.material.opacity = on ? (near ? 0.55 + Math.sin(t * 6) * 0.25 : 0.18) : 0; g.rotation.z = Math.sin(t * 1.3 + a.x) * 0.08; };
}
// the rope line, drawn in every cove scene (3D)
function cove3ZipRope(K) {
  const T3 = K.T, m = new T3.Mesh(new T3.CylinderGeometry(1.6, 1.6, 1, 6, 1), M3.std('#d9b27a', { rough: 0.9 }));
  m.userData.dynamic = true; m.visible = false; m.castShadow = false; K.add(m, { dynamic: true });
  const hk = new T3.Mesh(new T3.TorusGeometry(7, 2.4, 6, 12, Math.PI * 1.3), M3.std('#9aa3b8', { metal: 0.8, rough: 0.3 })); hk.userData.dynamic = true; hk.visible = false; K.add(hk, { dynamic: true });
  const a = new T3.Vector3(), b = new T3.Vector3(), up = new T3.Vector3(0, 1, 0);
  K.anim(() => {
    const e = coveRopeEnds(); m.visible = hk.visible = !!e; if (!e) return;
    a.set(e[0], -e[1], 16); b.set(e[2], -e[3], 4);
    const len = a.distanceTo(b); m.position.copy(a).add(b).multiplyScalar(0.5); m.scale.set(1, Math.max(1, len), 1);
    m.quaternion.setFromUnitVectors(up, b.clone().sub(a).normalize()); hk.position.copy(b); hk.rotation.z = T * 8;
  });
}
function coveZipRope2D(c) { const e = coveRopeEnds(); if (!e) return; c.lineWidth = 3; c.strokeStyle = '#d9b27a'; c.beginPath(); c.moveTo(e[0], e[1]); c.lineTo(e[2], e[3]); c.stroke(); circ(c, e[2], e[3], 6); fs(c, '#9aa3b8', 2); }

// ---------- Tolliver Pike: the man in the clock mask ----------
// Pike is two actors: his body (a normal avatar look) and his rig (the clock mask + kite-glider), which copies his position.
function coveTock(o) {
  const tock = Object.assign({ name: 'Tolliver Pike', x: o.x, y: o.y, look: COVE_TOCK_LOOK, voice: 0.55, noCopy: true, face: -1, fixedFace: true, cond: o.cond, glide: false, mask: 'grin', bubbleY: -150,
    talk() { say([['Tolliver Pike', rnd(['Going once! Going twice!', 'Fine boat you have there. Is it for sale?', 'What am I bid for one slightly damp detective?'])]]); } }, o.extra || {});
  const rig = { name: 'Pike’s mask', x: o.x, y: o.y, w: 2, h: 2, passive: true, cond: o.cond, tock,
    update(dt, a) { a.x = tock.x; a.y = tock.y; },
    draw(c, t, a) { coveTockMask2D(c, t, a.tock); },
    model3d(K, a) { return cove3TockRig(K, a); } };
  tock.rig = rig;
  return [tock, rig];
}
function coveTockFace(m) { return { grin: [-0.9, 0.9], frown: [-2.2, 2.2], smug: [-0.6, 1.6], wow: [0, Math.PI], tick: [-0.3, 2.6] }[m] || [-0.9, 0.9]; }
function coveTockMask2D(c, t, tk) {
  const f = tk.face || -1;
  if (tk.glide) { c.save(); c.translate(0, -150); c.beginPath(); c.moveTo(-90, 10); c.lineTo(0, -30); c.lineTo(90, 10); c.lineTo(0, -6); c.closePath(); fs(c, '#5a6274', 2.5); c.restore(); }
  c.save(); c.translate(f * 6, -70); circ(c, 0, 0, 18); fs(c, '#fbf3df', 3); c.lineWidth = 2.5; c.strokeStyle = '#c9a24a'; circ(c, 0, 0, 12); c.stroke();
  const [h, m] = coveTockFace(tk.mask); c.lineWidth = 2.5; c.strokeStyle = INK; for (const [a, l] of [[h, 7], [m, 10]]) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(a) * l, -Math.cos(a) * l); c.stroke(); }
  c.fillStyle = INK; circ(c, -5, -4, 1.8); c.fill(); circ(c, 5, -4, 1.8); c.fill(); c.restore();
}
function cove3AuctionSeal(c, x, y, r, col = '#c9a24a') {
  c.save(); c.translate(x, y); c.lineWidth = r * 0.16; c.strokeStyle = col; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke();
  c.fillStyle = col; c.rotate(-0.5); c.fillRect(-r * 0.6, -r * 0.55, r * 1.2, r * 0.56); c.fillRect(-r * 0.13, 0, r * 0.26, r * 0.8);
  c.restore();
}
function cove3TockRig(K, a) {
  const T3 = K.T, root = K.group({ dynamic: true }); let face, hr, mn, glider;
  K.into(root, () => {
    face = K.group({ x: 0, y: -70, z: 20, dynamic: true }); face.scale.setScalar(1.25);
    K.into(face, () => {
      const d = K.cyl({ x: 0, y: 0, z: 0, r: 17, h: 4, col: '#fbf3df', rough: 0.5, seg: 24 }); d.rotation.x = Math.PI / 2; d.position.set(0, 0, 0);
      K.torus({ x: 0, y: 0, z: 2, r: 17, t: 2.4, col: C3.brass, metal: 0.85, rough: 0.3, seg: 24 });
      for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; K.box({ x: Math.sin(an) * 13, y: -Math.cos(an) * 13, z: 3, w: 1.6, h: i % 3 ? 2 : 4, d: 1, col: '#2a2030', rz: -an }); }
      for (const k of [-1, 1]) K.sphere({ x: k * 6, y: -5, z: 3, r: 2.2, col: '#2a2030' });
      hr = K.group({ z: 4, dynamic: true }); K.into(hr, () => K.box({ x: 0, y: -4, w: 2.4, h: 8, d: 1, col: '#2a2030' }));
      mn = K.group({ z: 4.6, dynamic: true }); K.into(mn, () => K.box({ x: 0, y: -6, w: 1.8, h: 12, d: 1, col: '#e8524a' }));
      K.sphere({ x: 0, y: 0, z: 5, r: 1.8, col: C3.brass, metal: 0.8 });
    });
    glider = K.group({ x: 0, y: -168, z: -6, dynamic: true });
    K.into(glider, () => {
      K.extrude({ pts: [[-110, 14], [0, -22], [110, 14], [0, 2]], d: 3, z: 0, col: '#5a6274', rough: 0.8 });
      K.cyl({ x: 0, y: 6, z: 2, r: 2.2, h: 64, col: C3.brass, metal: 0.7 }).rotation.z = 0;
      const sp = K.cyl({ x: 0, y: 0, z: 3, r: 2, h: 210, col: '#8a6040' }); sp.rotation.z = Math.PI / 2; sp.position.set(0, -6, 3);
      K.picture({ x: 0, y: -4, z: 2.5, w: 36, h: 36, alpha: true, key: 'c3auction', res: 3, draw(c, w, h) { cove3AuctionSeal(c, w / 2, h / 2, w * 0.4); } });
      for (const k of [-1, 1]) K.rope({ pts: [[k * 90, 12, 0], [k * 10, 80, 4]], r: 0.8, col: '#3a2e26', seg: 2 });
    });
  });
  M3.bake(face); M3.bake(glider);
  return (t, dt) => {
    const tk = a.tock, f = tk.face || -1;
    face.position.x = f * 7; face.rotation.y = f * 0.35;
    const [h, m] = coveTockFace(tk.mask); hr.rotation.z = -h + Math.sin(t * 6) * 0.04; mn.rotation.z = -m + (tk.mask === 'tick' ? Math.floor(t * 2) * 0.5 : 0);
    glider.visible = !!tk.glide; glider.rotation.z = tk.glide ? Math.sin(t * 2) * 0.08 : 0;
    root.visible = !(tk.hideWhen && tk.hideWhen());
  };
}
// fly an actor along a path (used for Pike's kite-glider exits): pts [[x,y],...], secs
function coveFly(a, pts, secs, done) { a.fly = { pts, t: 0, secs, done }; a.glide = true; }
function coveFlyTick(dt) {
  for (const a of (scene && scene.actors) || []) {
    const f = a.fly; if (!f) continue;
    f.t = Math.min(1, f.t + dt / f.secs);
    const n = f.pts.length - 1, u = f.t * n, i = Math.min(n - 1, Math.floor(u)), k = u - i;
    const [x0, y0] = f.pts[i], [x1, y1] = f.pts[i + 1];
    a.x = lerp(x0, x1, k); a.y = lerp(y0, y1, k); a.face = Math.sign(x1 - x0) || a.face; a.moving = false;
    if (f.t >= 1) { a.fly = null; if (f.done) f.done(); }
  }
}

// ---------- shared story items ----------
Object.assign(ITEMS, {
  cove_galecoin: { name: 'Brass Coin Pouch', desc: 'Muckle’s payment from “the auctioneer”: brass coins stamped with a little auction hammer, and a note signed T.', read: { title: 'A note folded inside the coin pouch', style: 'letter', text: 'Muckle,\nPull the three gears. Keep the clock STOPPED until the Festival. Sell all the boots you like.\nHalf now, half after.\nTell no one, or I shall be very… cross.\nTick. Pike.\n— T.' }, icon(c) { ell(c, 32, 40, 20, 16); fs(c, '#7a5a3a', 3); rr(c, 22, 18, 20, 10, 4); fs(c, '#6a4a2a', 2); for (const [x, y] of [[20, 50], [44, 52]]) { circ(c, x, y, 8); fs(c, '#e0b04e', 2); } c.save(); cove3AuctionSeal(c, 32, 40, 8, '#e0b04e'); c.restore(); } },
});
ITEMS.cove_grapple && Object.assign(ITEMS.cove_grapple, { name: 'Homemade Grappling Hook', desc: 'Rope knotted onto an iron hook. Good for one big pull. Probably only one.' });

// ---------- badges, photos, files ----------
Object.assign(BADGES, {
  cove_b_sleuth: { name: 'Sharp Sleuth', desc: 'Showed the culprit every right clue without a single wrong guess.' },   // (badge text is on show from the start: no names)
  cove_b_moon: { name: 'Moon Reader', desc: 'Read the moon and opened Granny Maud’s tide trunk.' },
  cove_b_roof: { name: 'Roof Runner', desc: 'Outran the tick-crabs over the rooftops of Tidewhistle.' },
  cove_b_crab: { name: 'Crab Cracker', desc: 'Outsmarted Snapjaw, a clockwork crab the size of a cottage.' },
  cove_b_dry: { name: 'Dry Socks', desc: 'Rescued Muckle without a close call with the tide.' },
  cove_b_tock: { name: 'Clock Watcher', desc: 'Found what Tolliver Pike dropped on the clock face.', secret: true },
});
SAGA.cove_file1 = { n: 2, island: 'cove', title: 'The Bill of Sale', style: 'paper',
  text: 'AUCTION CANCELLED\nProperty: The entire fleet of Tidewhistle Cove, including one school ferry and a duck confused for a yacht.\nGrounds: The auctioneer failed to announce the sale at three consecutive noons. Noons missed while the clock was stopped do NOT count.\nWitnesses: Class 3B and the duck.' };
SAGA.cove_file2 = { n: 3, island: 'cove', title: 'Pike’s Pocket Notebook', style: 'book',
  text: 'Three days stuck in mud makes a ship salvage if nobody claims it. Must announce the sale at noon each day. Very important.\nStop the tide clock at noon. Then ALL DAY is noon! Announce once, leave the hammer ticking under the bell. Brilliant. Buy every boat for a penny each. Charge the town rent.' };

// ---------- pet: Ticklet, a wound-down tick-crab ----------
PETS.cove_ticklet = { name: 'Ticklet', desc: 'A tiny brass tick-crab left behind by Tolliver Pike. Wind it up and it follows you anywhere.', price: 0, where: 'Granny Maud’s boathouse loft (after the stamp)', fly: false,
  lines: ['Tick-tick!', '*clicks its claws happily*', 'Tk-tk-tk… (it wants winding)', '*scuttles in a little circle*'],
  model3d(K, pet) { const up = cove3TickCrab(K, 0.55); return (t) => up(t, pet.moving); },
  draw(c, t, pet) { c.save(); c.scale(0.55, 0.55); drawCrab(c, t, 1, '#d9aa4c'); c.restore(); } };
// a small brass clockwork crab with a wind-up key (chase swarm, boss bombs, the pet)
function cove3TickCrab(K, s = 1, cheap = false) {
  const g = K.group({ dynamic: true }); let key; const legs = [];
  K.into(g, () => {
    K.sphere({ x: 0, y: -14 * s, r: 16 * s, sy: 0.55, sz: 0.8, col: C3.brass, metal: 0.75, rough: 0.32 });
    K.torus({ x: 0, y: -14 * s, z: 0, r: 15 * s, t: 1.6 * s, col: '#a8782a', metal: 0.8, rough: 0.3, rx: Math.PI / 2, seg: 18 });
    for (const k of [-1, 1]) { K.cyl({ x: k * 6 * s, y: -26 * s, z: 6 * s, r: 1.4 * s, h: 8 * s, col: C3.iron }); K.sphere({ x: k * 6 * s, y: -28 * s, z: 6 * s, r: 3.4 * s, col: '#ffe9a8', glow: 1.4, emissive: '#ffd060' }); }
    for (const k of [-1, 1]) { K.sphere({ x: k * 19 * s, y: -16 * s, z: 4 * s, r: 6 * s, sx: 1.3, sy: 0.7, col: '#c98a2a', metal: 0.7, rough: 0.35 }); }
    for (let i = 0; i < 6; i++) { const lg = K.group({ x: (i % 3 - 1) * 8 * s, y: -10 * s, z: (i < 3 ? 1 : -1) * 9 * s, dynamic: !cheap }); K.into(lg, () => K.cyl({ x: 0, y: 10 * s, r: 1.3 * s, h: 11 * s, col: C3.iron, metal: 0.5 })); lg.rotation.x = (i < 3 ? 1 : -1) * 0.7; legs.push(lg); }
    key = K.group({ x: 0, y: -24 * s, z: -10 * s, dynamic: !cheap });
    K.into(key, () => { K.cyl({ x: 0, y: 0, r: 1.6 * s, h: 8 * s, col: C3.brass, metal: 0.8 }); for (const k of [-1, 1]) K.torus({ x: k * 5 * s, y: -10 * s, r: 4 * s, t: 1.4 * s, col: C3.brass, metal: 0.8, seg: 12 }); });
  });
  M3.bake(g); M3.bake(key); legs.forEach((lg) => M3.bake(lg)); if (cheap) g.traverse((o) => { o.castShadow = false; });
  return (t, moving = true) => { key.rotation.y = t * 4; legs.forEach((lg, i) => { lg.rotation.z = moving ? Math.sin(t * 18 + i * 2) * 0.35 : 0; }); g.position.y = moving ? -Math.abs(Math.sin(t * 18)) * 1.5 : 0; };
}

// ============================================================
// GRANNY MAUD'S BOATHOUSE — under the lighthouse (NEW)
// Granny Maud Barnacle hauled stuck ships off sandbars. Her salvage
// grapple is locked in a sea trunk that only a tide-reader can open.
// ============================================================
SCENES.cove_boathouse = {
  id: 'cove_boathouse', island: 'cove', name: 'Granny Maud’s Boathouse', w: 1600, h: 540, ground: 'floor',
  grounds: [[0, 1600, 460]],
  plats: [{ x: 880, y: 200, w: 330, s: 'wood' }, { x: 560, y: 352, w: 150, s: 'wood' }],
  floorZ: [-300, 140],
  bg(c) { c.fillStyle = vgrad(c, 0, H, ['#3a2a24', '#2a1c18']); c.fillRect(0, 0, W, H); },
  back(c) {
    c.fillStyle = '#5a3e2e'; c.fillRect(0, 60, this.w, 400); covePlanks(c, 0, 60, this.w, 400, '#5a3e2e', { pw: 22, seed: 7 });
    covePlanks(c, 0, 40, this.w, 24, '#3a2618', { pw: 24, seed: 2 });
    rr(c, 1380, 120, 200, 340, 6); fs(c, '#8fc7e6', 3); c.fillStyle = 'rgba(60,90,120,.5)'; c.fillRect(1384, 330, 192, 126);
    rr(c, 380, 150, 150, 110, 4); fs(c, '#fff3d6', 3); c.fillStyle = INK; c.font = '800 12px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('TIDES & THE MOON', 455, 172); circ(c, 455, 214, 18); fs(c, '#62c6c9', 2); ell(c, 455, 214, 30, 16); c.lineWidth = 2; c.strokeStyle = '#4a7bd8'; c.stroke(); circ(c, 512, 214, 7); fs(c, '#fff8ea', 2);
    rr(c, 880, 200, 330, 14, 3); fs(c, '#7a4a30', 2.5);
    ell(c, 640, 400, 160, 46); fs(c, '#a0623d', 3);
  },
  front(c) { coveZipRope2D(c); },
  actors: [
    { name: 'Steps up to the lighthouse', x: 110, y: 460, w: 80, h: 130, door: 'cove_light', spawn: { x: 760, y: 1520 }, hint: 'Climb up to the lighthouse' },
    { name: 'Granny Maud’s Tide Chart', x: 455, y: 300, w: 160, h: 130, read: () => coveTideChartNote() },
    { name: 'Granny Maud’s Sea Trunk', x: 1240, y: 460, w: 150, h: 90, hint: 'Look at: Granny Maud’s Sea Trunk', talk() {
      if (F('cove_moon')) { say([[null, 'The trunk lies open. Empty now, except for a ticket stub from a ship called the Merry Margery and a faint smell of tar.']]); return; }
      openPuzzle(coveMoonPuzzle());
    } },
    { name: 'Maud’s Pride', x: 640, y: 352, w: 300, h: 100, talk() { say([[null, 'Granny Maud’s old salvage boat, MAUD’S PRIDE. Her winch has hauled forty ships off the sandbars. The paint says so. In very big letters.'], ...(F('cove_moon') ? [['me', 'And now her grapple hauls me around.']] : [])]); } },
    coveHookPoint({ name: 'Loft Hook Ring', x: 1040, y: 222, tx: 1040, ty: 200, locked: 'An iron ring under the loft. Granny Maud used to swing up there on a grappling line. You’d need her grapple.' }),
    { name: 'Wound-Down Tick-Crab', x: 1150, y: 200, w: 60, h: 40, cond: () => coveDone() && !F('cove_ticklet'), hint: 'Look at: a tiny ticking crab', draw(c, t) { c.save(); c.scale(0.55, 0.55); drawCrab(c, 0, 1, '#d9aa4c'); c.restore(); },
      model3d(K) { const up = cove3TickCrab(K, 0.55); return (t) => up(t, false); },
      talk() { say([[null, 'A tiny brass tick-crab, hiding in a coil of rope. One of Pike’s! Its key has wound right down. It looks… lonely.'], { choices: [
        ['Wind it up', [() => { setF('cove_ticklet'); givePet('cove_ticklet'); sfx('magic'); sparkle(1150, 180, '#ffe7a0', 14); }, [null, 'Tk… tk-tk-tk! The little crab blinks its lamp eyes, does a happy spin, and scuttles straight up your sleeve.'], ['me', 'I’ll call you Ticklet. You’re on OUR side now.']]],
        ['Leave it be', []]] }]); } },
  ],
  pickups: [{ key: 'cove_bh0', coin: 2, x: 940, y: 168 }, { key: 'cove_bh1', coin: 2, x: 990, y: 168 }, { key: 'cove_bh2', coin: 5, x: 1180, y: 168 }, { key: 'cove_bh3', coin: 2, x: 600, y: 320 }],
};
function coveTideChartNote() {
  return { title: 'Granny Maud’s tide chart', style: 'paper', w: 480, h: 170,
    text: 'The *Moon* pulls on the sea. Water heaps up in a *bulge* on the side of the Earth facing the Moon…\n…and in a *second bulge* on the far side, where the Earth is pulled away from the water!\nThe Earth spins round once a day, so the cove passes through *both bulges*: TWO high tides a day, about 12 hours apart, with a LOW tide halfway between each.\n— M.B. (Tide-reader. Ship-hauler. Champion of the 1951 Pie Contest.)',
    draw(c, w, h) {
      c.fillStyle = '#fff3d6'; c.fillRect(0, 0, w, h);
      const cx = 150, cy = 86;
      c.fillStyle = 'rgba(98,198,201,.55)'; ell(c, cx, cy, 104, 50); c.fill(); c.lineWidth = 2; c.strokeStyle = '#2f5f9a'; c.stroke();
      circ(c, cx, cy, 44); fs(c, '#7dc46a', 2.5); ell(c, cx - 12, cy - 10, 16, 10); c.fillStyle = '#5aa357'; c.fill();
      circ(c, 400, cy, 22); fs(c, '#f4f0e0', 2.5); c.fillStyle = 'rgba(0,0,0,.12)'; circ(c, 406, cy + 4, 7); c.fill();
      c.setLineDash([5, 5]); c.lineWidth = 2; c.strokeStyle = 'rgba(34,28,53,.5)'; c.beginPath(); c.moveTo(cx + 108, cy); c.lineTo(372, cy); c.stroke(); c.setLineDash([]);
      c.fillStyle = INK; c.font = '800 13px Nunito, sans-serif'; c.textAlign = 'center';
      c.fillText('HIGH', cx + 84, cy - 30); c.fillText('HIGH', cx - 84, cy - 30); c.fillText('LOW', cx, cy - 58); c.fillText('LOW', cx, cy + 70); c.fillText('MOON', 400, cy + 38);
      c.font = '700 11px Nunito, sans-serif'; c.fillText('(Earth, seen from above the North Pole)', cx, h - 8);
    } };
}
// ------------------------------------------------------------
// PUZZLE — Granny Maud's moon lock: turn the Earth through a day
// ------------------------------------------------------------
function coveMoonPuzzle() {
  const STEPS = ['HIGH water', 'HIGH water again', 'LOW water'];
  const tideAt = (a) => { const k = ((a % 8) + 8) % 8; return k === 0 || k === 4 ? 'high' : k === 2 || k === 6 ? 'low' : 'mid'; };
  return {
    title: 'Granny Maud’s moon lock', w: 680, h: 420, solvedFlag: 'cove_moon', already: 'The trunk is already open.', solveDelay: 1400,
    hint: 'Turn the Earth with the arrows (each click is 3 hours). Lock in each tide the lid asks for. Granny’s chart on the wall explains the bulges.',
    init: () => ({ a: 2, step: 0, first: -1, msg: '', mt: 0, ok: 0 }),
    draw(c, st, t) {
      c.fillStyle = vgrad(c, 0, 420, ['#2a2440', '#151226']); c.fillRect(0, 0, 680, 420);
      for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,255,240,${0.3 + hash(i) * 0.5})`; circ(c, hash(i * 3.3) * 680, hash(i * 7.1) * 300, 1 + hash(i) * 1.2); c.fill(); }
      // the lid riddle
      rr(c, 20, 14, 640, 44, 10); fs(c, '#7a4a35', 3);
      c.fillStyle = '#ffe7a0'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('“Show me the cove at high water, high water again, then low water.” — M.B.', 340, 36);
      // Earth + water bulges (the bulge always points at the Moon)
      const ex = 240, ey = 226, ang = st.a * Math.PI / 4; st.da = st.da == null ? ang : st.da + (ang - st.da) * 0.2;
      c.save(); c.translate(ex, ey);
      const wob = Math.sin(t * 2) * 2;
      c.fillStyle = 'rgba(98,198,201,.6)'; ell(c, 0, 0, 132 + wob, 92); c.fill(); c.lineWidth = 3; c.strokeStyle = '#4ab0d0'; c.stroke();
      c.rotate(st.da);
      circ(c, 0, 0, 82); fs(c, '#4a9a5a', 3);
      for (const [x, y, r] of [[-30, -20, 30], [24, 30, 22], [10, -44, 16], [-20, 40, 14]]) { ell(c, x, y, r, r * 0.6); c.fillStyle = '#6ac06a'; c.fill(); }
      // the cove: a little lighthouse on the rim
      c.save(); c.translate(82, 0); c.rotate(Math.PI / 2); rr(c, -5, -22, 10, 22, 2); fs(c, '#fbf7ee', 2); c.fillStyle = '#e8524a'; c.fillRect(-5, -14, 10, 4); c.restore();
      circ(c, 84, 0, 6); fs(c, '#e8524a', 2);
      c.restore();
      c.fillStyle = '#fff6e0'; c.font = '800 13px Nunito, sans-serif'; c.fillText('red dot = the cove', ex, ey + 128);
      // the Moon (fixed)
      circ(c, 560, ey, 36); fs(c, '#f4f0e0', 3); c.fillStyle = 'rgba(0,0,0,.12)'; circ(c, 570, ey + 8, 9); c.fill(); circ(c, 548, ey - 10, 6); c.fill();
      c.fillStyle = '#fff6e0'; c.fillText('the Moon', 560, ey + 56);
      c.setLineDash([6, 8]); c.lineWidth = 2; c.strokeStyle = 'rgba(255,240,200,.35)'; c.beginPath(); c.moveTo(380, ey); c.lineTo(520, ey); c.stroke(); c.setLineDash([]);
      // the cove's harbor gauge
      const lvl = { high: 0.85, mid: 0.5, low: 0.15 }[tideAt(st.a)];
      st.lv = st.lv == null ? lvl : st.lv + (lvl - st.lv) * 0.1;
      rr(c, 420, 280, 90, 110, 8); fs(c, '#2a2030', 3);
      c.fillStyle = '#4ab0d0'; c.fillRect(424, 386 - 100 * st.lv, 82, 100 * st.lv);
      c.fillStyle = '#fff6e0'; c.font = '800 11px Nunito, sans-serif'; c.fillText('COVE WATER', 465, 272);
      // the clock: each click is 3 hours
      const hrs = (st.a - 2) * 3;
      rr(c, 40, 300, 120, 34, 8); fs(c, '#fff3d6', 2.5); c.fillStyle = INK; c.font = '800 14px Nunito, sans-serif'; c.fillText(`${hrs >= 0 ? '+' : ''}${hrs} hours`, 100, 318);
      // arrows + lock button
      pzButton(c, 40, 346, 56, 44, '◀', false); pzButton(c, 104, 346, 56, 44, '▶', false);
      pzButton(c, 540, 330, 120, 56, 'Lock it in', false);
      // the three lamps
      for (let i = 0; i < 3; i++) { const x = 560 + (i - 1) * 46, on = i < st.step; circ(c, x, 108, 16); fs(c, on ? '#ffd25a' : 'rgba(255,255,255,.08)', 3, on ? INK : 'rgba(255,255,255,.3)'); }
      c.fillStyle = '#fff6e0'; c.font = '800 12px Nunito, sans-serif'; c.fillText(st.step < 3 ? `Next: ${STEPS[st.step]}` : 'CLICK!', 560, 144);
      if (st.mt > 0) { st.mt -= 1 / 60; c.fillStyle = st.ok ? '#9be7a0' : '#ffb3a0'; c.font = '800 14px Nunito, sans-serif'; c.fillText(st.msg, 340, 76); }
    },
    click(x, y, st) {
      if (inRect(x, y, 40, 346, 56, 44)) { st.a--; sfx('tick'); return; }
      if (inRect(x, y, 104, 346, 56, 44)) { st.a++; sfx('tick'); return; }
      if (!inRect(x, y, 540, 330, 120, 56) || st.step >= 3) return;
      const k = ((st.a % 8) + 8) % 8, td = tideAt(st.a), say_ = (m, ok) => { st.msg = m; st.mt = 3; st.ok = ok; sfx(ok ? 'lever' : 'wrong'); };
      if (st.step === 0) { if (td === 'high') { st.first = k; st.step = 1; say_('Clunk! High water: the cove is in a bulge. Now the OTHER high tide…', 1); } else say_(td === 'low' ? 'That’s LOW water: the cove is between the bulges.' : 'Only half-full. Keep turning!', 0); }
      else if (st.step === 1) { if (td === 'high' && k !== st.first) { st.step = 2; say_('Clunk! The far bulge: high water again, about 12 hours later!', 1); } else if (td === 'high') say_('That’s the SAME bulge. Granny’s chart says there are two…', 0); else say_(td === 'low' ? 'Low water. The lid wants HIGH water again.' : 'Half-full. Keep turning!', 0); }
      else if (st.step === 2) { if (td === 'low') { st.step = 3; say_('CLUNK! Low water: halfway between the bulges.', 1); } else say_('The cove is still full. Low water sits halfway between the bulges.', 0); }
    },
    check: (st) => st.step >= 3,
    onSolve() { coveGetGrapple(); },
  };
}
function coveGetGrapple() {
  badge('cove_b_moon');
  cutscene([
    { say: [[null, 'CLICK-CLACK-CLUNK. The brass moon on the lid spins once, and the trunk creaks open.'],
      [null, 'Inside, wrapped in oilcloth: a brass launcher on a wrist strap, an anchor-shaped hook, and a hundred feet of tarred line. A label reads: “MAUD’S SALVAGE GRAPPLE. Hauls ships. Do not use on Barnaby.”'],
      ['me', 'Granny Maud’s grapple! This could haul Old Thunder right back up the tower!']] },
    { do: () => { grantPower('cove_grapple'); } },
    { wait: 0.4 },
    { until: () => !modalOpen() },
    { say: [[null, 'Tucked under the launcher is a card in Barnaby’s wobbly handwriting:'],
      [null, '“Tide-reader’s tip from Granny: the tide comes in by ONE twelfth in the first hour, TWO in the second, THREE, THREE, then TWO, then ONE. Slow, then fast, then slow. Never turn your back on the third hour!”'],
      ['me', 'One, two, three, three, two, one. Got it. Let’s try this thing. That ring under the loft looks perfect.']] },
  ]);
}
// the hatch from the lighthouse down to the boathouse
SCENES.cove_light.actors.push({ name: 'Hatch to the boathouse', x: 770, y: 1520, w: 90, h: 70, hint: 'Climb down to the boathouse', door: 'cove_boathouse', spawn: { x: 200, y: 460 },
  lock: () => coveV3() && !F('cove_gus_kit') ? 'A hatch marked PRIVATE: GRANNY’S THINGS. It’s bolted. Old Barnaby would have to say it’s all right.' : null,
  draw(c) { rr(c, -40, -8, 80, 10, 3); fs(c, '#6a4428', 2.5); c.fillStyle = INK; c.font = '800 10px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('BOATHOUSE', 0, -14); },
  model3d(K) {
    K.box({ x: 0, y: 2, z: -20, w: 96, h: 4, d: 70, col: '#2a1c18' });
    const lid = K.box({ x: 0, y: -2, z: -64, w: 90, h: 64, d: 6, col: '#7a4a30', tex: 'planks', tile: 30, r: 2 }); lid.rotation.x = -0.25;
    K.torus({ x: 0, y: -30, z: -58, r: 7, t: 2, col: C3.iron, metal: 0.6, seg: 12 });
    K.sign({ x: 0, y: -72, z: -70, w: 100, h: 28, text: 'BOATHOUSE', col: C3.cream, ink: '#2a2030', d: 4 });
  } });

// ---------- boathouse 3D ----------
(() => {
  const sc = SCENES.cove_boathouse;
  sc.plats[0].model3d = (K, p) => { K.box({ x: p.w / 2, y: 14, z: -140, w: p.w + 20, h: 14, d: 300, col: '#8a5a38', tex: 'planks', tile: 60 }); for (let x = 20; x < p.w; x += 100) K.box({ x, y: 260, z: -20, w: 14, h: 246, d: 14, col: '#5a3a26', tex: 'bark', tile: 60 }); K.box({ x: p.w / 2, y: 0, z: 10, w: p.w + 10, h: 6, d: 8, col: '#5a3a26' }); for (let i = 0; i < 4; i++) cove3Crate(K, 40 + i * 70, 0, -200, 50, 46, ['#c98a5a', '#b07a48'][i % 2]); K.box({ x: 260, y: 0, z: -120, w: 90, h: 36, d: 60, col: '#e8d39a', r: 8 }); };
  sc.plats[1].model3d = (K, p) => { K.box({ x: p.w / 2, y: 6, z: -60, w: p.w, h: 6, d: 90, col: '#9a6a42', tex: 'planks', tile: 30 }); };
  sc.set3d = function (K) {
    const BZ = -300, tide = coveTide();
    K.sky(['#7ab8e0', '#bfe0f0', '#ffe6c6']);
    // walls, beams, rafters
    K.box({ x: 700, y: 520, z: BZ - 20, w: 2300, h: 620, d: 40, col: '#6e4a34', tex: 'planks', tile: 70 });
    K.box({ x: 700, y: 520, z: BZ + 4, w: 2300, h: 90, d: 14, col: '#5a3a26', tex: 'planks', tile: 50 });
    for (let x = -80; x < 1700; x += 260) { K.box({ x, y: 470, z: BZ + 30, w: 26, h: 520, d: 30, col: '#4a2e1e', tex: 'bark', tile: 80 }); }
    for (let x = 60; x < 1600; x += 220) K.box({ x, y: 40, z: -110, w: 22, h: 26, d: 420, col: '#4a2e1e', tex: 'bark', tile: 80 });
    K.box({ x: 800, y: 24, z: BZ + 40, w: 2200, h: 30, d: 30, col: '#4a2e1e', tex: 'bark' });
    // the great sea doors, open onto the bay
    K.box({ x: 1480, y: 470, z: BZ + 4, w: 250, h: 370, d: 20, col: '#3a2418', tex: 'planks', tile: 40 });
    K.picture({ x: 1480, y: 285, z: BZ + 16, w: 220, h: 350, key: 'c3bay' + (tide ? 1 : 0), res: 2, glow: 0.9, draw(c, w, h) {
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#6ab0e6'); g.addColorStop(0.6, '#cfe8f6'); g.addColorStop(1, '#ffe6c6'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(255,255,255,.9)'; for (const [x, y, r] of [[50, 60, 22], [80, 54, 28], [110, 62, 20], [160, 110, 16], [185, 104, 20]]) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
      c.fillStyle = '#9ab8cc'; c.beginPath(); c.moveTo(0, h * 0.62); c.quadraticCurveTo(w * 0.4, h * 0.5, w, h * 0.6); c.lineTo(w, h * 0.66); c.lineTo(0, h * 0.66); c.fill();
      c.fillStyle = tide ? '#3a9ad0' : '#b49a70'; c.fillRect(0, h * 0.66, w, h); if (!tide) { c.fillStyle = 'rgba(170,215,240,.8)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(20 + i * 38, h * 0.74 + (i % 2) * 22, 16, 4, 0, 0, TAU); c.fill(); } }
      c.fillStyle = '#7d7a92'; c.beginPath(); c.ellipse(60, h * 0.7, 40, 18, 0, Math.PI, 0); c.fill(); c.beginPath(); c.ellipse(170, h * 0.72, 30, 14, 0, Math.PI, 0); c.fill();
      c.fillStyle = '#fbf7ee'; c.fillRect(160, h * 0.4, 12, 60); c.fillStyle = '#e8524a'; c.fillRect(158, h * 0.4 - 8, 16, 10); c.fillRect(160, h * 0.48, 12, 8); } });
    for (const k of [-1, 1]) { const d = K.box({ x: 1480 + k * 150, y: 460, z: BZ + 70, w: 110, h: 350, d: 10, col: '#7a4a30', tex: 'planks', tile: 30 }); d.rotation.y = k * 0.9; }
    K.light({ x: 1440, y: 280, z: -120, col: '#cfe8ff', int: 1.1, dist: 700 });
    // slipway and winch
    K.box({ x: 1300, y: 470, z: -150, w: 460, h: 20, d: 120, col: '#6a4a32', tex: 'planks', tile: 40, rz: -0.06 });
    { const g = K.group({ x: 820, y: 460, z: -220 }); K.into(g, () => { K.box({ x: 0, y: 0, w: 70, h: 80, d: 60, col: '#5a3a26', tex: 'planks', tile: 30 }); const dr = K.cyl({ x: 0, y: -90, r: 26, h: 70, col: '#7a5a3a' }); dr.rotation.x = Math.PI / 2; dr.position.set(0, 66, 0); for (let i = 0; i < 5; i++) K.torus({ x: -20 + i * 10, y: -66, z: 0, r: 27, t: 2.2, col: '#c9a46a', ry: Math.PI / 2 }); }); }
    // MAUD'S PRIDE on her cradle
    { const g = K.group({ x: 640, y: 420, z: -150 }); K.into(g, () => {
      K.sphere({ x: 0, y: -10, r: 150, sx: 1, sy: 0.26, sz: 0.3, col: '#2f5f9a', rough: 0.6 });
      K.box({ x: 0, y: -50, z: 0, w: 300, h: 10, d: 92, col: '#a0703e', tex: 'planks', tile: 30, r: 3 });
      K.box({ x: -40, y: -60, z: -6, w: 90, h: 50, d: 60, col: C3.cream, r: 4 }); K.box({ x: -40, y: -114, z: -6, w: 100, h: 8, d: 70, col: C3.red, r: 2 });
      for (const x of [-80, 0]) K.box({ x, y: -76, z: 26, w: 22, h: 20, d: 4, col: '#4e78a8', rough: 0.1 });
      K.cyl({ x: 60, y: -60, r: 4, h: 150, col: '#8a6040' });
      K.picture({ x: 0, y: -14, z: 46, w: 170, h: 22, alpha: true, key: 'c3maudpride', res: 3, draw(c, w, h) { c.font = '800 16px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff8ea'; c.fillText('MAUD’S PRIDE', w / 2, h / 2); } });
      for (const x of [-100, 100]) { K.box({ x, y: 40, w: 20, h: 70, d: 110, col: '#5a3a26', tex: 'planks', tile: 30 }); }
    }); }
    // workbench, tools, nets, oars, the tide chart
    K.box({ x: 290, y: 460, z: -230, w: 240, h: 90, d: 80, col: '#8a5a38', tex: 'planks', tile: 40, r: 2 });
    for (let i = 0; i < 6; i++) K.box({ x: 210 + i * 30, y: 300, z: BZ + 12, w: 8, h: 40 + (i % 3) * 14, d: 6, col: i % 2 ? '#9aa3b8' : '#8a6040', metal: i % 2 ? 0.6 : 0 });
    K.box({ x: 290, y: 340, z: BZ + 8, w: 220, h: 8, d: 16, col: '#5a3a26' });
    cove3Lantern(K, 200, 360, -230, true, 0.9); K.barrel({ x: 400, y: 460, z: -220, col: '#7a5236' });
    K.picture({ x: 455, y: 300, z: BZ + 14, w: 170, h: 130, key: 'c3tidechart', res: 3, draw(c, w, h) { const n = coveTideChartNote(); c.fillStyle = '#fff3d6'; c.fillRect(0, 0, w, h); c.save(); c.scale(w / 480, h / 170); n.draw(c, 480, 170); c.restore(); c.strokeStyle = '#6a4428'; c.lineWidth = 4; c.strokeRect(2, 2, w - 4, h - 4); } });
    for (const [x1, x2, y] of [[560, 860, 120], [1000, 1280, 110]]) K.picture({ x: (x1 + x2) / 2, y: y + 60, z: BZ + 20, w: x2 - x1, h: 110, alpha: true, key: 'c3net' + x1, draw(c, w, h) { c.strokeStyle = 'rgba(200,180,140,.85)'; c.lineWidth = 2; for (let i = 0; i < w; i += 14) { c.beginPath(); c.moveTo(i, 0); c.quadraticCurveTo(i + 7, h * 0.6, i + 3, h); c.stroke(); } for (let j = 10; j < h; j += 14) { c.beginPath(); c.moveTo(0, j); c.quadraticCurveTo(w / 2, j + 14, w, j); c.stroke(); } } });
    for (const x of [140, 170]) { const o = K.cyl({ x, y: 420, z: BZ + 30, r: 4, h: 230, col: '#c98a5a' }); o.rotation.z = 0.12; }
    for (const [x, y] of [[700, 130], [1350, 200]]) cove3LifeRing(K, x, y, BZ + 30);
    cove3Coil(K, 980, 460, -120, 18); cove3Coil(K, 360, 460, -90, 14);
    K.barrel({ x: 1080, y: 460, z: -100, col: '#8a5a3a' }); cove3Crate(K, 1150, 460, -150, 60, 50, '#b07a48', 'SALVAGE');
    // Granny Maud's sea trunk, with a brass moon on its lid
    { const g = K.group({ x: 1240, y: 460, z: -30 }); K.into(g, () => {
      K.box({ x: 0, y: 0, w: 140, h: 62, d: 70, col: '#6a3a26', tex: 'planks', tile: 30, r: 5 });
      for (const x of [-56, 56]) K.box({ x, y: 0, w: 12, h: 66, d: 74, col: C3.brass, metal: 0.8, rough: 0.3 });
      const lid = K.group({ x: 0, y: -62, z: -35, dynamic: true }); K.into(lid, () => { K.box({ x: 0, y: 0, z: 35, w: 144, h: 22, d: 74, col: '#7a4a30', tex: 'planks', tile: 30, r: 8 }); const m = K.cyl({ x: 0, y: -22, z: 36, r: 16, h: 4, col: '#f4f0e0', metal: 0.3, rough: 0.4 }); m.rotation.x = Math.PI / 2; m.position.set(0, 13, 74); K.torus({ x: 0, y: -13, z: 74, r: 17, t: 2.4, col: C3.brass, metal: 0.85 }); });
      K.anim(() => { lid.rotation.x = F('cove_moon') ? -1.2 : 0; });
    }); }
    // lights: lanterns on the posts, a pendant over the bench
    cove3Pendant(K, 900, 80, -120, true); cove3Pendant(K, 1240, 80, -80, true);
    K.motes({ x1: 0, x2: 1600, y1: 60, y2: 440, z1: -280, z2: 80, n: 50, col: '#fff2c8', size: 4, opacity: 0.45 });
    cove3Fore(K, this, ['crates', 'barrels'], 640, 260);
  };
  sc.env3d = { sun: ['#ffe8c8', 1.4, [0.6, 0.7, 0.5]], hemi: ['#fff0dc', '#5a4030', 1.2], fog: ['#3a2a24', 1200, 4000] };
})();

// ============================================================
// OVER THE ROOFTOPS — the chase after Tolliver Pike (NEW)
// Out through the smashed clock face, across the roofs of
// Tidewhistle with a clattering swarm of tick-crabs behind you,
// and one last grapple-leap to the cliff top.
// ============================================================
const COVE_ROOFS = [[0, 440, 300], [540, 980, 340], [1100, 1260, 300], [1420, 1520, 300], [1660, 2020, 250], [2140, 2520, 290], [2620, 2780, 320], [3060, 3400, 220, 'rockcliff']];
const COVE_ROOF_CP = [[150, 300], [1150, 300], [2190, 290]];
let coveRoofRun = null;   // { t, trial }
function coveRoofTop(x) {
  const R = COVE_ROOFS;
  for (const r of R) if (x >= r[0] && x <= r[1]) return r[2];
  if (x > 1260 && x < 1420) return 300;
  for (let i = 0; i < R.length - 1; i++) if (x > R[i][1] && x < R[i + 1][0]) { const u = (x - R[i][1]) / (R[i + 1][0] - R[i][1]); return lerp(R[i][2], R[i + 1][2], u) - Math.sin(u * Math.PI) * 70; }
  return x < 0 ? R[0][2] : R[R.length - 1][2];
}
function coveRoofTock() { return SCENES.cove_roofs.actors.find((a) => a.name === 'Tolliver Pike'); }
const [COVE_RT, COVE_RT_RIG] = coveTock({ x: 900, y: 340, cond: () => !!coveRoofRun || F('cove_minnow_stolen') && !F('cove_chase_won') });
SCENES.cove_roofs = {
  id: 'cove_roofs', island: 'cove', name: 'Over the Rooftops', w: 3400, h: 540, ground: 'stone', noPet: false,
  grounds: COVE_ROOFS.map((r) => r.slice()),
  floorZ: [-70, 60],
  plats: [
    { x: 1260, y: 300, w: 80, s: 'crumble', crumble: 0.42 }, { x: 1340, y: 300, w: 80, s: 'crumble', crumble: 0.42 },
    { x: 1545, y: 400, w: 90, s: 'wood', bounce: 1180 },
  ],
  walls: [{ x1: 760, x2: 792, top: 286, show3d: true, col3: '#a0605a' }, { x1: 1800, x2: 1834, top: 190, show3d: true, col3: '#9a5a52' }, { x1: 2330, x2: 2362, top: 236, show3d: true, col3: '#a0605a' }],
  exits: { left: { to: 'cove_works', spawn: { x: 760, y: 460 } }, right: { to: 'cove_cliffs', spawn: { x: 1980, y: 360 } } },
  bg(c) { c.fillStyle = vgrad(c, 0, H, ['#ff9a6a', '#ffc890', '#ffe6c2']); c.fillRect(0, 0, W, H); },
  back(c) { for (const r of COVE_ROOFS) { c.fillStyle = r[3] ? '#8a8070' : '#c86a5a'; c.fillRect(r[0], r[2], r[1] - r[0], 300); c.fillStyle = '#7a4a3a'; c.fillRect(r[0], r[2], r[1] - r[0], 10); } },
  front(c) { coveZipRope2D(c); },
  fx(c) { if (coveRoofRun) { c.fillStyle = 'rgba(20,12,36,.6)'; rr(c, W / 2 - 70, 12, 140, 30, 10); c.fill(); c.fillStyle = '#fff6e0'; c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText((coveRoofRun.trial ? 'TIME ' : '') + coveRoofRun.t.toFixed(1) + 's', W / 2, 28); } },
  hazards: () => [coveTickSwarm(), flyer(2330, 150, 180, 26, 1.0, (c, t) => drawGull(c, t), 16, 0.7)],
  actors: [
    COVE_RT, COVE_RT_RIG,
    coveHookPoint({ name: 'Old Davit Ring', x: 2905, y: 330, tx: 3110, ty: 220, arc: 70, done: () => coveRoofLanded(), locked: 'An old iron davit sticks out of the cliff over the gap, with a ring hanging off the end. The gap is far too wide to jump.' }),
    { name: 'Smashed clock face', x: 80, y: 300, w: 90, h: 120, hint: 'Climb back into the Clockworks', door: 'cove_works', spawn: { x: 760, y: 460 } },
    { name: 'Weathervane', x: 1940, y: 250, w: 40, h: 90, talk() { say([[null, 'A copper weathervane shaped like a fish. It’s pointing at the bay. So is everything in Tidewhistle.']]); } },
  ],
  pickups: [...coveCoinRow('cove_rf', 620, 300, 4, 60), ...coveCoinRow('cove_rg', 1700, 210, 3, 60), { key: 'cove_rh0', coin: 2, x: 1590, y: 250 }, ...coveCoinRow('cove_ri', 2200, 250, 3, 70)],
  onEnter() {
    COVE_RT.fly = null; COVE_RT.glide = false; COVE_RT.mask = 'grin'; COVE_RT.x = 900; COVE_RT.y = 340; COVE_RT.face = -1;
    coveRoofRun = null; stopChase();
    if (F('cove_minnow_stolen') && !F('cove_chase_won')) coveRoofStart(false);
    else if (coveDone()) coveLater(() => { if (!coveRoofRun && !dlg) say([[null, 'The rooftops of Tidewhistle, in the evening sun.' + (getF('cove_roof_best', 0) ? ` Your best rooftop run: ${getF('cove_roof_best').toFixed(1)} seconds.` : '')], { choices: [['Start a time trial (tick-crabs included!)', [() => coveRoofStart(true)]], ['Just enjoy the view', []]] }]); }, 0.5);
  },
  onExit() { coveRoofRun = null; stopChase(); },
  update(dt) {
    coveFlyTick(dt);
    const R = coveRoofRun;
    if (R) {
      R.t += dt;
      for (const cp of COVE_ROOF_CP) if (P.onGround && P.x >= cp[0] && P.x < cp[0] + 300 && lastEntry.x < cp[0]) lastEntry = { x: cp[0], y: cp[1] };
      // Pike keeps just ahead of you, hopping the gaps
      if (!COVE_RT.fly && !R.done) { const tx = Math.min(3300, Math.max(COVE_RT.x, P.x + 430)); COVE_RT.x += clamp(tx - COVE_RT.x, -400 * dt, 380 * dt); COVE_RT.y = coveRoofTop(COVE_RT.x); COVE_RT.face = 1; COVE_RT.moving = true; COVE_RT.walkT = (COVE_RT.walkT || 0) + dt * 12; }
    }
    if (P.y > 590 && !fade.dir && !COVE_ZIP.on) {
      sfx('hurt'); shake(5, 0.3);
      startFade(() => { P.x = lastEntry.x; P.y = lastEntry.y; P.vx = 0; P.vy = 0; if (STORY.chase) { STORY.chase.x = lastEntry.x - 460; STORY.chase.t = 0; } snapCamera(); });
      if (R && !R.trial) toast('Oof! Back to the last rooftop.');
    }
  },
};
function coveSwarmY(x) { const R = COVE_ROOFS; for (const r of R) if (x >= r[0] && x <= r[1]) return r[2]; if (x > 1260 && x < 1420) return 300; for (let i = 0; i < R.length - 1; i++) if (x > R[i][1] && x < R[i + 1][0]) { const u = (x - R[i][1]) / (R[i + 1][0] - R[i][1]); return lerp(R[i][2], R[i + 1][2], u) - Math.sin(u * Math.PI) * 18; } return x < 0 ? R[0][2] : R[R.length - 1][2]; }
function coveTickSwarm() {
  const offs = [[0, 0], [-40, 4], [30, 2], [-18, -24]];
  return hazard({ x: -999, y: 300, update() { const C = STORY.chase; if (!C || !scene || scene.id !== 'cove_roofs') { this.x = -999; return; } this.x = C.x; this.y = coveSwarmY(C.x); },
    draw(c) { if (this.x < -900) return; for (const [dx, dy] of offs) { c.save(); c.translate(this.x + dx, coveSwarmY(this.x + dx) + dy); c.scale(0.6, 0.6); drawCrab(c, T + dx, 1, '#d9aa4c'); c.restore(); } },
    model3d(K, h) {
      const ups = offs.map(([dx, dy], i) => { const g = K.group({ dynamic: true }); let up; K.into(g, () => { up = cove3TickCrab(K, 1.1 + (i % 3) * 0.15, true); }); return [g, up, dx, dy]; });
      const dustM = null;
      return (t, dt, hz) => { const on = hz.x > -900; for (const [g, up, dx, dy] of ups) { g.visible = on; if (!on) continue; g.position.set(dx, -(coveSwarmY(hz.x + dx) - hz.y) + Math.min(0, dy) * -0.5, dy * 2); g.rotation.y = 0.6; up(t + dx, true); } if (dustM) dustM.visible = on; };
    } });
}
function coveRoofStart(trial) {
  COVE_RT.x = 820; COVE_RT.y = coveRoofTop(820); COVE_RT.mask = 'grin'; COVE_RT.face = -1; COVE_RT.glide = false; COVE_RT.fly = null;
  const go = () => { coveRoofRun = { t: 0, trial }; lastEntry = { x: 150, y: 300 }; coveEquipGrapple(); startChase({ speed: 205, accel: 6, max: 262, gap: 460, reach: 46, name: 'tick-crabs' }); };
  if (trial) { P.x = 150; P.y = 300; snapCamera(); say([[null, 'Three… two… one… RUN!']], go); return; }
  cutscene([
    { say: [['Tolliver Pike', 'Going twice! Out through the clock face? Bravo, hero. BRAVO.', { mood: 'smug' }],
      ['me', 'Give back the Minnow Gear!'],
      ['Tolliver Pike', 'Catch me first! Oh, and do say hello to my little ticks. They’re SO pleased to meet you.']] },
    { do: () => { COVE_RT.mask = 'tick'; sfx('chug'); shake(4, 0.5); } },
    { say: [[null, 'Out of the broken clock face behind you pours a clattering, ticking, snapping swarm of brass wind-up crabs. RUN!']] },
    { do: go },
  ]);
}
function coveRoofLanded() {
  const R = coveRoofRun; if (!R || R.done) return;
  R.done = true; stopChase();
  if (R.trial) {
    const best = getF('cove_roof_best', 0), t = R.t;
    if (!best || t < best) setF('cove_roof_best', +t.toFixed(1));
    say([[null, `Made it! ${t.toFixed(1)} seconds.` + (!best || t < best ? ' A new best!' : ` (Best: ${best.toFixed(1)}s)`) + (t <= COVE_ROOF_PAR ? ' That beats Old Barnaby’s record from 1962!' : ` Barnaby’s record is ${COVE_ROOF_PAR} seconds…`)]], () => { coveRoofRun = null; });
    return;
  }
  coveRoofRun = null;
  const tk = COVE_RT; tk.x = 3290; tk.y = 220; tk.face = -1; tk.moving = false; tk.mask = 'wow';
  cutscene([
    { do: () => { badge('cove_b_roof'); snapPhoto('One giant leap for {name}', 'cove_leap'); } },
    { say: [['Tolliver Pike', 'Sold! Granny Maud’s grapple? Oh, you ARE resourceful.', { mood: 'wow' }],
      ['me', 'Nowhere left to run, Pike. Hand over the gear!'],
      () => { tk.mask = 'smug'; },
      ['Tolliver Pike', 'This little thing? Oh, KEEP it. Truly.', { mood: 'smug' }]] },
    { do: () => { sfx('whoosh'); burst(3200, 160, ['#e0b04e', '#fff6c8'], 10); give('cove_gear_small'); } },
    { say: [[null, 'He flicks the Minnow Gear through the air. You catch it!'],
      ['Tolliver Pike', 'While you were chasing me my hammer closed the sale. I’m your new landlord.'],
      ['me', 'You haven’t heard from the ferry crew yet.'],
      ['Tolliver Pike', 'A class of eight-year-olds? Terrifying.']] },
    { do: () => { coveFly(tk, [[3290, 220], [3330, 200], [3420, 120], [3600, 60], [3900, -40]], 2.6); sfx('whoosh'); } },
    { wait: 1.2 },
    { say: [[null, 'He snaps open a kite-glider, steps off the cliff, and swoops away over the bay toward the old wreck on the seabed.'],
      [null, 'Behind you, the tick-crabs grind to a stop on the roof, wound right down.'],
      ['me', 'We need the tide back. Then Nell and I can prove there never was a sale.']] },
    { do: () => { setF('cove_chase_won'); } },
    { say: [[null, 'You climb down the cliff path to Clocktower Square.']] },
    { scene: 'cove_square', spawn: { x: 1480, y: 460 } },
  ]);
}
const COVE_ROOF_PAR = 22;

// ---------- rooftops 3D ----------
function cove3SlopeRoof(K, x1, x2, ridgeY, o = {}) {
  const w = x2 - x1, cx = (x1 + x2) / 2, ang = o.ang ?? 0.62, LF = o.front ?? 190, LB = o.back ?? 230, th = 8, col = o.col || '#b0503a';
  // front and back slopes (shingles), the house body, a gable chimney stub
  for (const [L, s] of [[LF, 1], [LB, -1]]) {
    const zc = s * (Math.cos(ang) * L / 2 + (s > 0 ? 40 : 50)), yc = ridgeY + 10 + Math.sin(ang) * L / 2;
    K.box({ x: cx, y: yc + th / 2, z: zc, w: w + 24, h: th, d: L, col, tex: 'shingle', tile: 60, rx: s * ang, cast: true });
  }
  const eaveY = ridgeY + 10 + Math.sin(ang) * LF, zF = Math.cos(ang) * LF + 40;
  K.box({ x: cx, y: 1000, z: (zF - Math.cos(ang) * LB - 50) / 2, w: w - 10, h: 1000 - eaveY + 6, d: zF + Math.cos(ang) * LB + 40, col: o.wall || '#f3d9b0', tex: 'plain', tile: 120 });
  // windows on the front wall
  for (let x = x1 + 50; x < x2 - 30; x += 110) K.window({ x, y: eaveY + 80, z: zF - 2, w: 34, h: 44, lit: cove3H(x) > 0.5, frame: C3.cream, shutters: o.shut || C3.blue });
  // gable end trim
  K.box({ x: cx, y: ridgeY + 14, z: -5, w: w + 30, h: 8, d: 16, col: '#6a3a2a' });
  return eaveY;
}
(() => {
  const sc = SCENES.cove_roofs;
  // skylight crumble plats and a laundry line you can bounce on
  for (const p of sc.plats.slice(0, 2)) p.model3d = (K, pp) => { K.box({ x: pp.w / 2, y: 8, z: -5, w: pp.w - 4, h: 8, d: 110, col: '#7a5a3a', r: 2 }); K.box({ x: pp.w / 2, y: 3, z: -5, w: pp.w - 14, h: 4, d: 96, col: '#9fc8e8', rough: 0.05, metal: 0.2, opacity: 0.7 }); for (const k of [0.33, 0.66]) K.box({ x: pp.w * k, y: 9, z: -5, w: 4, h: 9, d: 110, col: '#7a5a3a' }); };
  sc.plats[2].model3d = (K, p) => {
    K.rope({ pts: [[-120, -40, 0], [p.w / 2, 4, 0], [p.w + 120, -40, 0]], r: 1.6, col: '#e8e0d0' });
    for (const [x, col, w, h] of [[-50, '#fbf7ee', 40, 50], [10, C3.red, 30, 40], [56, '#62c6c9', 34, 46], [104, C3.yellow, 26, 34], [150, '#fbf7ee', 40, 52]]) K.picture({ x, y: 4 + h / 2, z: 0, w, h, alpha: true, key: 'c3wash' + col + w, draw(c, ww, hh) { c.fillStyle = col; c.fillRect(2, 0, ww - 4, hh - 4); c.fillStyle = 'rgba(0,0,0,.1)'; c.fillRect(2, hh - 10, ww - 4, 6); c.fillStyle = '#c9a46a'; c.fillRect(6, 0, 4, 6); c.fillRect(ww - 10, 0, 4, 6); } });
  };
  const rt = sc.actors.find((a) => a.name === 'Smashed clock face'); rt.model3d = () => {};
  sc.actors.find((a) => a.name === 'Weathervane').model3d = (K) => { K.cyl({ x: 0, y: 0, r: 2, h: 80, col: C3.iron }); const g = K.group({ x: 0, y: -70, dynamic: true }); K.into(g, () => { K.sphere({ x: 0, y: 0, r: 12, sx: 2, sy: 0.6, sz: 0.3, col: '#5aa08a', metal: 0.7, rough: 0.35 }); K.cone({ x: 26, y: 8, r: 8, h: 12, col: '#5aa08a', metal: 0.7, rz: -Math.PI / 2 }); }); K.anim((t) => { g.rotation.y = Math.sin(t * 0.7) * 0.5; }); };
  sc.set3d = function (K) {
    K.sky(['#4a7ac8', '#f0a070', '#ffc890', '#ffe8c8']);
    K.sun({ x: 2600, y: 150, r: 70, col: '#fff0c8', halo: '#ffb070' });
    cove3Clouds(K, { x1: -3000, x2: 6400, z: -4200, y: -380, dy: 260, s: 2.4, n: 4, period: 3000, col: '#ffd8c0' });
    cove3Far(K, { w: this.w, flats: !coveTide(), seaZ2: -3200, seed: 6, lighthouse: [4200, 700, -3400, 1.6] });
    // the town below: rows of roofs falling away down the hill
    for (let row = 0; row < 3; row++) for (let i = 0; i < 16; i++) {
      const x = -700 + i * 330 + (row % 2) * 160 + cove3H(i * 3 + row) * 60, z = -520 - row * 420, y = 520 + row * 60 + cove3H(i + row * 7) * 40, w = 180 + cove3H(i * 5 + row) * 90;
      const g = K.group({ x, y, z }); K.into(g, () => { K.box({ x: 0, y: 260, w, h: 300, d: 160, col: [C3.pink, C3.mint, C3.butter, C3.lilac, C3.peach][(i + row) % 5], tex: 'plain' }); K.roof({ x: 0, y: -40, w: w + 10, h: 70, d: 170, col: [C3.red, '#4a7bd8', C3.green, C3.purple][(i * 3 + row) % 4] }); if (i % 3 === 0) K.box({ x: w * 0.25, y: -60, w: 22, h: 50, d: 22, col: '#a0605a', tex: 'brick', tile: 40 }); });
    }
    // the clocktower behind the start, its face smashed open
    cove3Tower(K, { x: 170, y: 520, z: -280, s: 1, live: false, noBell: !F('cove_hoisted') });
    for (let i = 0; i < 10; i++) { const sh = K.box({ x: 120 + cove3H(i) * 140, y: 300 - cove3H(i * 3) * 4, z: -40 + cove3H(i * 7) * 60, w: 10 + cove3H(i * 2) * 14, h: 2, d: 8 + cove3H(i * 5) * 10, col: '#cfe6f2', rough: 0.05, metal: 0.3, opacity: 0.8 }); sh.rotation.y = cove3H(i * 9) * 3; }
    // the play roofs: a house under each ridge
    const walls = [C3.butter, C3.mint, C3.pink, C3.lilac, C3.peach, C3.mint, C3.butter], roofs = [C3.red, '#4a7bd8', C3.green, C3.red, C3.purple, '#4a7bd8', C3.red];
    cove3SlopeRoof(K, 470, 1010, 340, { col: roofs[1], wall: walls[1] });
    cove3SlopeRoof(K, 1080, 1540, 300, { col: roofs[2], wall: walls[2] });
    cove3SlopeRoof(K, 1640, 2040, 250, { col: roofs[3], wall: walls[3], ang: 0.7 });
    cove3SlopeRoof(K, 2120, 2540, 290, { col: roofs[4], wall: walls[4] });
    cove3SlopeRoof(K, 2600, 2800, 320, { col: roofs[5], wall: walls[5] });
    // the parapet walk round the tower
    K.box({ x: 220, y: 300, z: -5, w: 440, h: 18, d: 140, col: '#d6ccb4', tex: 'stone', tile: 50 });
    K.box({ x: 215, y: 1000, z: -10, w: 452, h: 682, d: 160, col: '#e3d3b4', tex: 'stone', tile: 80 });
    for (const x of [90, 330]) cove3ArchWindow(K, x, 470, 72, 46, 90, {});
    K.picture({ x: 170, y: 290, z: -258, w: 200, h: 200, alpha: true, key: 'c3smash', res: 2, draw(c, w, h) { c.translate(w / 2, h / 2); c.fillStyle = '#2a2236'; c.beginPath(); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU, r = (i % 2 ? 0.28 : 0.46) * w * (0.8 + hash(i) * 0.3); c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); } });
    for (let x = 10; x < 440; x += 54) K.box({ x, y: 300, z: 56, w: 14, h: 30, d: 14, col: '#cdbb97', r: 2 });
    // chimneys with smoke (the walls are the chimney stacks)
    for (const [x, top] of [[776, 286], [1817, 190], [2346, 236]]) { K.box({ x, y: top + 4, z: -5, w: 44, h: 12, d: 44, col: '#7a4a44', r: 2 }); for (const k of [-1, 1]) K.cyl({ x: x + k * 8, y: top - 6, z: -5, r: 6, h: 14, col: '#c87a5a' }); K.motes({ x1: x - 14, x2: x + 14, y1: top - 240, y2: top - 20, z1: -20, z2: 10, n: 12, kind: 'rise', col: '#e8e4f0', size: 24, opacity: 0.4, add: false }); }
    // dormers, flower boxes, a cat, gulls
    for (const [x, y] of [[700, 360], [1180, 320], [2250, 312]]) { K.box({ x, y: y + 40, z: 70, w: 60, h: 50, d: 50, col: C3.cream, r: 3 }); K.roof({ x, y: y - 10, w: 70, h: 26, d: 60, col: '#6a6478', z: 70 }); K.window({ x, y: y + 34, z: 96, w: 30, h: 30, lit: true }); }
    cove3Cat(K, 1460, 300, -40); cove3GullSit(K, 980, 340, -50, 0.5); cove3GullSit(K, 2500, 290, -40, 0.5, -1);
    for (const x of [600, 1980, 2700]) cove3Plant(K, x, sc.grounds.find((g) => x >= g[0] && x <= g[1])[2], -50, ['#ff8fb8', C3.yellow, '#9b7bff'][x % 3]);
    // bunting strung between chimneys
    K.bunting({ x1: 790, y1: 280, x2: 1100, y2: 250, z: -60, n: 9, sag: 30 }); K.bunting({ x1: 2020, y1: 230, x2: 2340, y2: 230, z: -60, n: 9, sag: 26 });
    // the cliff top and the old davit with its ring
    K.box({ x: 3400, y: 1100, z: -160, w: 800, h: 880, d: 520, col: '#958a80', tex: 'stone', tile: 120 });
    cove3Blobs(K, [{ x: 3050, y: 520, z: 40, r: 70, sy: 0.8 }, { x: 3080, y: 620, z: 60, r: 80 }, { x: 3040, y: 420, z: -40, r: 50 }], '#8d8478', { ico: 1, flat: true });
    { const g = K.group({ x: 3060, y: 220, z: -10 }); K.into(g, () => { K.box({ x: 0, y: 0, w: 30, h: 70, d: 30, col: '#5a5068', metal: 0.4 }); const arm = K.box({ x: -82, y: -52, w: 170, h: 12, d: 12, col: '#4a4458', metal: 0.5, rough: 0.5 }); arm.rotation.z = -0.12; K.cyl({ x: -150, y: -62, r: 2.4, h: 24, col: C3.iron }); }); }
    K.tree({ x: 3260, y: 220, z: -160, s: 1.1, kind: 'pine' }); K.tree({ x: 3360, y: 220, z: -260, s: 0.9, kind: 'pine' });
    K.grass({ x1: 3070, x2: 3400, y: 220, z1: 20, z2: 58, col: '#6cb957', n: 40 });
    // gulls over the bay, warm dust in the air
    for (let i = 0; i < 1; i++) { const g = cove3GullFly(K, { s: 0.8 }); const ph = i * 2.1; K.anim((t) => { g.userData.flap(t + ph); g.position.set(800 + i * 1100 + Math.sin(t * 0.3 + ph) * 400, -(40 + i * 30 + Math.sin(t * 0.8 + ph) * 20), -700 - i * 300); }); }
    K.motes({ x1: 0, x2: 3400, y1: 0, y2: 400, z1: -300, z2: 100, n: 50, col: '#fff0c8', size: 5, opacity: 0.5 });
  };
  sc.env3d = { sun: ['#ffd0a0', 1.6, [0.7, 0.55, 0.45]], hemi: ['#ffe0c8', '#6a4a50', 1.3], fog: ['#f0c8a8', 2600, 9000], bloom: [0.5, 0.5, 0.8] };
})();

// ============================================================
// THE RISING TIDE — boss: SNAPJAW, Tolliver Pike's clockwork crab (NEW)
// The tide is rushing home and Muckle is still stuck out on the
// seabed. Snapjaw has grabbed him. Three phases:
//   1 (dry): hook Snapjaw's legs to flip it, then yank its key
//   2 (waist-deep): ride the tide-lifted raft and drop the spar on it
//   3 (deep): hop the floating debris to the wreck and grapple its key on the mast
// The water rises by the rule of twelfths: 1, 2, 3, 3, 2, 1.
// ============================================================
const COVE_B = { ph: 0, st: 'idle', x: 1500, y: 560, face: -1, t: 0, water: 600, wt: 600, tw: 0, timer: 0, swept: 0, bombT: 2, snapT: 0, msg: null, msgT: 0, mastY: 560, won: false };
const COVE_B_WATER = { 0: 600, 1: 590, 2: 500, 3: 432, 4: 412 };
const COVE_B_TW = { 0: 0, 1: 1, 2: 6, 3: 9, 4: 12 };   // twelfths of the tide in at each phase
const COVE_B_CP = { 1: [700, 560], 2: [1320, 480], 3: [1320, 410] };
function coveBossActor(n) { return SCENES.cove_flood.actors.find((a) => a.name === n); }
const [COVE_BT, COVE_BT_RIG] = coveTock({ x: 1500, y: 400, cond: () => !F('cove_boss_won') || !!COVE_B.tockFly });
SCENES.cove_flood = {
  id: 'cove_flood', island: 'cove', name: 'The Rising Tide', w: 2000, h: 640, ground: 'sand', noPet: true, noWater: true,
  grounds: [[0, 2000, 560]],
  plats: [
    { x: 80, y: 430, w: 440, s: 'wood' },                                   // 0 the wreck's stern deck
    { x: 210, y: 250, w: 190, s: 'wood' },                                  // 1 the yard on the mizzen mast
    { x: 1420, y: 400, w: 220, s: 'rock' },                                 // 2 Gull Rock
    { x: 1260, y: 545, w: 120, s: 'wood', move: { ay: 3, spd: 2.1 }, raft: 12 },      // 3 the barrel raft
    { x: 1110, y: 556, w: 80, s: 'wood', move: { ay: 4, spd: 2.5, ph: 1 }, raft: 10 },  // 4..7 floating debris
    { x: 920, y: 556, w: 80, s: 'wood', move: { ay: 4, spd: 2.3, ph: 2 }, raft: 10 },
    { x: 730, y: 556, w: 80, s: 'wood', move: { ay: 4, spd: 2.6, ph: 3 }, raft: 10 },
    { x: 560, y: 556, w: 70, s: 'wood', move: { ay: 4, spd: 2.2, ph: 4 }, raft: 10 },
  ],
  exits: { left: { to: 'cove_dock', spawn: { x: 1350, y: 460 }, cond: () => F('cove_boss_won'), msg: 'Not without Muckle!' } },
  mods: () => (COVE_B.water < 560 && P.y > COVE_B.water + 8 && !COVE_ZIP.on ? { speed: 0.6, jump: 0.88 } : null),
  bg(c) { c.fillStyle = vgrad(c, 0, H, ['#5cb2e6', '#a6dcf4', '#ffe6c2']); c.fillRect(0, 0, W, H); },
  back(c) {
    c.fillStyle = '#8a6a4a'; c.fillRect(80, 430, 440, 130); c.fillStyle = '#7a5a3a'; c.fillRect(292, 60, 16, 370); c.fillStyle = '#9a9488'; c.fillRect(1420, 400, 220, 160);
    c.fillStyle = 'rgba(60,150,210,.55)'; c.fillRect(0, COVE_B.water, this.w, 700);
  },
  front(c) { coveZipRope2D(c); },
  over2d(c) { const m = coveBossActor('Mortimer Muckle'); if (m && m.quip) drawBubble(c, m.x, m.y - 150, m.quip.text, 'Mortimer Muckle', { maxW: 220 }); },
  fx(c) { coveTideGauge(c); },
  hazards: () => [coveSnapjawHz()],
  actors: [
    { name: 'Snapjaw’s wind-up key', x: 1500, y: 470, w: 120, h: 120, powerRange: 290, cond: () => COVE_B.ph >= 1 && COVE_B.ph <= 3, hint: 'Snapjaw’s wind-up key',
      update(dt, a) { const k = coveKeyPos(); a.x = k[0]; a.y = k[1] + 40; },
      talk() { say([[null, COVE_B.ph === 1 ? 'A giant brass wind-up key, turning on Snapjaw’s back. Hook its legs (Q) to flip it over, then yank the key!' : COVE_B.ph === 2 ? 'Snapjaw is up on Gull Rock, out of reach. That loose spar hanging above it looks awfully heavy…' : 'Snapjaw is clinging to the mast! Get up to the yard and yank its key (Q)!']]); },
      onPower(id) { return id === 'cove_grapple' && coveBossGrapple(); } },
    coveHookPoint({ name: 'Spar Ring', x: 1532, y: 262, tx: 1532, ty: 222, cond: () => COVE_B.ph === 2 && !COVE_B.sparDown, can: () => false, locked: 'A ring on the loose spar, hanging over Gull Rock on a rusty chain.' }),
    coveHookPoint({ name: 'Mast Ring', x: 300, y: 298, tx: 300, ty: 250, cond: () => COVE_B.ph !== 2 }),
    COVE_BT, COVE_BT_RIG,
    { name: 'Mortimer Muckle', x: 1440, y: 500, look: { ...COVE_LOOK.muckle, hat: 'none' }, voice: 0.9, mood: 'sad', noCopy: true, cond: () => !F('cove_boss_won') || !!COVE_B.freed,
      talk() { say([['Mortimer Muckle', F('cove_boss_won') ? 'My hero! My soggy, magnificent hero!' : rnd(['HELP! I take back every pie I ever threw!', 'Its key! Yank the key on its back!', 'I get seasick! I get CRAB-sick!'])]]); } },
  ],
  onEnter() {
    if (F('cove_boss_won')) { COVE_B.ph = 4; COVE_B.water = COVE_B.wt = COVE_B_WATER[4]; COVE_B.tw = 12; return; }
    Object.assign(COVE_B, { ph: 0, st: 'idle', x: 1300, y: 560, face: -1, t: 0, water: 600, wt: 600, tw: 0, timer: 0, bombT: 2, snapT: 2, msg: null, msgT: 0, mastY: 560, sparDown: false, sparT: 0, sparHit: 0, flip: 0, down: 0, tockFly: false, won: false });
    COVE_BT.fly = null; COVE_BT.glide = false; COVE_BT.mask = 'grin';
    stopChase(); bossBar(null);
    coveLater(() => { if (!F('cove_boss_won')) coveBossIntro(); }, 0.05);
  },
  onExit() { bossBar(null); },
  updatePaused(dt) { coveBossAnim(dt); },
  update(dt) {
    coveFlyTick(dt); coveBossAnim(dt);
    const B = COVE_B; if (B.ph < 1 || B.ph > 3 || cutActive()) return;
    // swept away by the tide?
    if (P.y > B.water + 78 && !COVE_ZIP.on && !fade.dir) coveSwept('The tide sweeps you off your feet!');
    // the surge timer
    if (B.ph >= 2) { B.timer -= dt; if (B.timer <= 0) { coveSwept('SURGE! A big wave rolls in and washes you back!', true); B.timer = B.ph === 2 ? 40 : 45; } }
    if (B.msgT > 0) B.msgT -= dt;
    if (B.sparHit > 0) { B.sparHit -= dt; if (B.sparHit <= 0 && B.ph === 2) { sfx('thud'); shake(10, 0.5); burst(1530, 300, ['#a0623d', '#fff6c8'], 18); coveBossHit(); } }
  },
};
// where Snapjaw's key is right now
function coveKeyPos() { const B = COVE_B; if (B.st === 'mast') return [322, B.mastY - 70]; if (B.st === 'down') return [B.x, B.y - 60]; return [B.x - B.face * 10, B.y - 150]; }
function coveSwept(msg, surge) {
  const B = COVE_B; B.swept++;
  toast(msg); sfx('splash'); flash('#bfe9ff', 0.6); shake(6, 0.4);
  const cp = COVE_B_CP[B.ph] || COVE_B_CP[1];
  startFade(() => { P.x = cp[0]; P.y = cp[1] - (B.ph >= 2 ? 30 : 0); P.vx = 0; P.vy = 0; P.climb = null; COVE_ZIP.on = false; snapCamera(); if (surge && B.ph === 3) B.mastY = Math.max(B.mastY, 300); });
}
function coveBossMsg(m) { COVE_B.msg = m; COVE_B.msgT = 4; toast(m); }
function coveQuipM(text) { const m = coveBossActor('Mortimer Muckle'); if (m) m.quip = { text, t: 2.2 }; }
// ---------- per-frame animation (runs during dialogue too) ----------
function coveBossAnim(dt) {
  const B = COVE_B; B.t += dt;
  // the tide eases toward its target level
  B.wt = COVE_B_WATER[B.ph] ?? 600; B.water += clamp(B.wt - B.water, -46 * dt, 46 * dt);
  const twT = COVE_B_TW[B.ph] ?? 0; B.tw += clamp(twT - B.tw, -dt * 2, dt * 2);
  // floating plats ride the water (or rest on the seabed)
  for (const p of SCENES.cove_flood.plats) if (p.raft) { const rest = 560 - p.raft - 3; p.by = Math.min(rest, B.water - p.raft); }
  // Snapjaw's movement
  if (B.st === 'walk') { B.x += B.face * 64 * dt * worldTimeScale(); if (B.x < 640) { B.x = 640; B.face = 1; } if (B.x > 1360) { B.x = 1360; B.face = -1; } }
  if (B.st === 'down') { B.down -= dt; B.flip = Math.min(1, B.flip + dt * 4); if (B.down <= 0) { B.st = 'walk'; coveBossMsg('Snapjaw flips back over! Hook its legs again!'); } }
  else B.flip = Math.max(0, B.flip - dt * 3);
  if (B.st === 'toRock') { B.x += clamp(1530 - B.x, -260 * dt, 260 * dt); B.y += clamp(400 - B.y, -200 * dt, 200 * dt); if (Math.abs(B.x - 1530) < 2 && Math.abs(B.y - 400) < 2) { B.st = 'rock'; B.face = -1; } }
  if (B.st === 'toMast') { B.x += clamp(322 - B.x, -300 * dt, 300 * dt); B.y += clamp(560 - B.y, -200 * dt, 200 * dt); if (Math.abs(B.x - 322) < 2) { B.st = 'mast'; B.mastY = 560; } }
  if (B.st === 'mast') { B.mastY += clamp(140 - B.mastY, -110 * dt, 110 * dt); B.x = 322; B.y = B.mastY; }
  if (B.sparDown) B.sparT = Math.min(1, B.sparT + dt * 2.2);
  // Pike rides on top; Muckle dangles from the big claw
  const tk = COVE_BT, mk = coveBossActor('Mortimer Muckle');
  if (!B.tockFly && B.ph <= 3) { tk.x = B.st === 'mast' ? 360 : B.x + B.face * 10; tk.y = B.st === 'mast' ? B.mastY - 112 : B.y - 132 + B.flip * 60; tk.face = B.face; tk.fly = null; }
  if (mk && !F('cove_boss_won') && !B.freed) { mk.x = B.st === 'mast' ? 252 : B.x + B.face * 140; mk.y = B.st === 'mast' ? B.mastY + 50 : B.y - 40 - B.flip * 30; mk.face = -B.face; }
  if (mk && mk.quip) { mk.quip.t -= dt; if (mk.quip.t <= 0) mk.quip = null; }
}
// ---------- the grapple against Snapjaw ----------
function coveBossGrapple() {
  const B = COVE_B, [kx, ky] = coveKeyPos();
  if (B.ph === 1) {
    if (B.st === 'down') { coveYank(kx, ky, 0.7); coveBossHit(); return true; }
    if (B.st === 'walk' || B.st === 'snap') { coveYank(B.x, B.y - 20, 0.5); B.st = 'down'; B.down = 4.2; B.snapT = 2.5; sfx('crack'); shake(6, 0.4); burst(B.x, B.y - 20, ['#e0b04e', '#fff'], 12); coveBossMsg('You hooked its legs! It’s on its back! Yank the key (Q)!'); coveQuipM('Now the KEY! The key!'); return true; }
    return false;
  }
  if (B.ph === 2) return false;   // phase 2 is answered by the spar ring, or by the scene's own onPower when the ring is out of reach
  if (B.ph === 3 && B.st === 'mast' && P.y < 300) { coveYank(kx, ky, 0.7); coveBossHit(); return true; }
  if (B.ph === 3) { if (!(Math.abs(P.x - 300) < 280 && Math.abs(P.y - 298) < 260)) coveBossMsg('Zip up to the mast ring on the wreck, then yank the key from the yard!'); return false; }   // in reach of the ring: it zips you up, no nagging
  return false;
}
// the spar ring (phase 2) handles its own Q press
SCENES.cove_flood.actors[1].onPower = function (id) {
  const B = COVE_B; if (id !== 'cove_grapple' || B.ph !== 2 || B.sparDown) return false;
  if (P.y > 520) { coveBossMsg('Too low! Wait for the raft to float you up.'); return true; }
  coveYank(1532, 232, 0.6); B.sparDown = true; B.sparT = 0; B.sparHit = 0.42;
  return true;
};
// phase 2, pressed from too low or too far for the spar ring to answer: say why, instead of a wasted grapple-hop
SCENES.cove_flood.onPower = function (id) {
  const B = COVE_B; if (id !== 'cove_grapple' || B.ph !== 2 || B.sparDown || cutActive()) return false;
  coveBossMsg(P.y > 520 ? 'Too low to reach the spar! Stay on the raft: the tide will float you up.' : 'Hook the ring on the loose spar, right above Gull Rock!');
  return true;
};
function coveBossHit() {
  const B = COVE_B, hp = bossHit(1);
  if (hp <= 0) { coveBossWin(); return; }
  if (B.ph === 1) {
    B.st = 'stun';
    cutscene([
      { say: [['Tolliver Pike', 'Up, you rusty dinner-plate! UP!', { mood: 'angry' }], [null, 'Snapjaw rights itself and scuttles up onto Gull Rock as the tide comes pouring in. Two twelfths… three…'], ['Mortimer Muckle', 'The water’s at my KNEES! My knees are expensive!']] },
      { do: () => { B.ph = 2; B.st = 'toRock'; B.timer = 40; B.bombT = 2.5; P.x = 1320; P.y = 500; P.vx = 0; P.vy = 0; lastEntry = { x: 1320, y: 480 }; } },
      { wait: 1.2 },
      { say: [[null, 'You scramble onto the barrel raft. The rising tide lifts it higher and higher…'], ['me', 'That spar hanging over the rock! If the raft floats me high enough, I can hook it and drop it on Snapjaw!']] },
    ]);
  } else if (B.ph === 2) {
    B.st = 'stun';
    cutscene([
      { say: [[null, 'BONNNK! The spar crashes onto Snapjaw’s shell. Its eyes spin like pinwheels.'], ['Tolliver Pike', 'My SHELL! Do you know how long that took to polish?', { mood: 'angry' }],
        [null, 'Snapjaw skitters off the rock and splashes away toward the old wreck, with Muckle still flapping in its claw. The tide surges: six twelfths… nine…']] },
      { do: () => { B.ph = 3; B.st = 'toMast'; B.timer = 45; B.bombT = 3; P.x = 1320; P.y = 420; P.vx = 0; P.vy = 0; lastEntry = { x: 1320, y: 410 }; } },
      { wait: 1.4 },
      { say: [['Mortimer Muckle', 'It’s climbing the MAST! I don’t like heights either! I don’t like ANYTHING right now!'], ['me', 'Hop the floating barrels back to the wreck, zip up the mast, and grab that key!']] },
    ]);
  }
}
function coveSnapjawHz() {
  return hazard({ x: 1500, y: 560,
    update(dt) {
      const B = COVE_B; this.x = B.x; this.y = B.y;
      if (B.ph < 1 || B.ph > 3 || cutActive() || B.won) return;
      const ws = worldTimeScale();
      // body contact
      if (B.st === 'walk' || B.st === 'snap' || B.st === 'rock') { if (hitCircle(B.x, B.y - 60, 62)) hurt(B.x, 1.1); }
      if (B.st === 'mast' && hitCircle(B.x, B.mastY - 60, 40)) hurt(B.x + 30, 0.8);
      // phase 1: walk at you and snap
      if (B.ph === 1 && (B.st === 'walk' || B.st === 'snap')) {
        B.snapT -= dt * ws;
        if (B.st === 'walk') { if (Math.abs(P.x - B.x) > 60) B.face = Math.sign(P.x - B.x); if (B.snapT <= 0 && Math.abs(P.x - B.x) < 260) { B.st = 'snap'; B.snapT = 0.75; sfx('steam'); } }
        else if (B.snapT <= 0) { sfx('crack'); shake(5, 0.2); const cx = B.x + B.face * 150; if (hitCircle(cx, B.y - 50, 60)) hurt(B.x, 1.2); B.st = 'walk'; B.snapT = 2.2 + Math.random() * 1.2; }
      }
      // phases 2 & 3: tick-crab bombs
      if ((B.ph === 2 && B.st === 'rock') || (B.ph === 3 && B.st === 'mast')) {
        B.bombT -= dt * ws;
        if (B.bombT <= 0) { B.bombT = B.ph === 2 ? 2.6 : 2.4; coveTickBomb(B.ph === 3 ? 322 : B.x - 30, B.ph === 3 ? B.mastY - 90 : B.y - 120); }
      }
    },
    draw(c) { const B = COVE_B; c.save(); c.translate(B.x, B.y); c.scale(B.face * 2.4, 2.4); drawCrab(c, T, 1, '#d9aa4c'); c.restore(); },
    model3d(K, h) { return cove3Snapjaw(K); } });
}
function coveTickBomb(x, y) {
  const tx = P.x + P.vx * 0.3, tt = 1.0, g = 1100, ty = P.y - 30;
  projectiles.push({ x, y, vx: clamp((tx - x) / tt, -520, 520), vy: (ty - y - 0.5 * g * tt * tt) / tt, g, r: 12, floor: Math.min(560, COVE_B.water),
    draw(c, p) { c.save(); c.translate(p.x, p.y); c.rotate(T * 6); c.scale(0.5, 0.5); drawCrab(c, T, 1, '#d9aa4c'); c.restore(); } });
  sfx('whoosh');
}
function coveTideGauge(c) {
  const B = COVE_B; if (B.ph < 1) return;
  c.save(); c.translate(W / 2 - 150, 58);
  c.fillStyle = 'rgba(20,12,36,.7)'; rr(c, 0, 0, 236, 58, 12); c.fill();
  c.fillStyle = '#fff6e0'; c.font = '800 13px Nunito, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('TIDE COMING IN', 12, 14);
  for (let i = 0; i < 12; i++) { const on = i < Math.round(B.tw); c.fillStyle = on ? '#4ab0d0' : 'rgba(255,255,255,.12)'; rr(c, 12 + i * 18, 26, 14, 14, 3); c.fill(); }
  c.fillStyle = 'rgba(255,246,224,.7)'; c.font = '700 10px Nunito, sans-serif'; c.fillText('1 · 2 · 3 · 3 · 2 · 1 twelfths an hour', 12, 49);
  c.restore();
  if (B.ph >= 2 && B.ph <= 3) { const k = clamp(B.timer / (B.ph === 2 ? 40 : 45), 0, 1); c.save(); c.translate(W / 2 + 120, 86); c.lineWidth = 6; c.strokeStyle = 'rgba(20,12,36,.6)'; circ(c, 0, 0, 18); c.stroke(); c.strokeStyle = k < 0.25 ? '#ff6a4a' : '#ffd25a'; c.beginPath(); c.arc(0, 0, 18, -Math.PI / 2, -Math.PI / 2 + TAU * k); c.stroke(); c.fillStyle = '#fff6e0'; c.font = '800 10px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SURGE', 0, 30); c.restore(); }
}
// the fights and the chase need the Anchor Grapple in hand: equip it if the player has switched to another power
// (an old save that reached the tide without ever opening Granny Maud's trunk is given it here, so it can't be stranded)
function coveEquipGrapple() {
  if (!hasPower('cove_grapple')) { storyFixSave(); S.powers.push('cove_grapple'); S.power = 'cove_grapple'; saveGame(); updatePowerBtn(); toast('Anchor Grapple equipped!'); return; }
  if (S.power !== 'cove_grapple') { S.power = 'cove_grapple'; saveGame(); updatePowerBtn(); toast('Anchor Grapple equipped!'); }
}
function coveBossIntro() {
  const B = COVE_B;
  B.x = 1300; B.y = 560; B.face = -1; B.st = 'idle';
  cutscene([
    { card: ['Chapter 4', 'The Rising Tide'] },
    { cam: 1300, t: 1.0 },
    { say: [[null, 'Out on the seabed, the tide is already racing over the sand. And standing in it, hissing steam from every joint, is a clockwork crab as big as a cottage.'],
      ['Tolliver Pike', 'Meet SNAPJAW, hero. My finest work. Nine hundred gears and not one ounce of manners.', { mood: 'smug' }],
      ['Mortimer Muckle', 'HELP! It picked me up like a sandwich!'],
      ['Tolliver Pike', 'My star witness wants to change his story. Nobody leaves my auction until the bill is paid.'],
      ['Mortimer Muckle', 'I’ll tell them everything! Even about the duck!'],
      ['me', 'Put him down, Pike!'],
      ['Tolliver Pike', 'Make me. Oh, and mind the tide. It comes in one twelfth, two twelfths, three… and then it comes in VERY fast.']] },
    { cam: null },
    { do: () => { B.ph = 1; B.st = 'walk'; B.snapT = 2.5; bossBar({ name: 'SNAPJAW', max: 3, col: '#e0b04e' }); lastEntry = { x: 700, y: 560 }; coveEquipGrapple(); coveBossMsg('Hook Snapjaw’s legs with your grapple (Q) to flip it over!'); } },
  ]);
}
function coveBossWin() {
  const B = COVE_B; B.won = true; B.st = 'wound'; projectiles = [];
  const tk = COVE_BT, mk = coveBossActor('Mortimer Muckle');
  cutscene([
    { do: () => { sfx('lever'); shake(8, 0.6); burst(322, 120, ['#e0b04e', '#fff6c8'], 24); } },
    { say: [[null, 'YANK! The giant wind-up key spins out of Snapjaw’s back and splashes into the sea.'], [null, 'Ka-chunk… tk… tk… tk…… Snapjaw winds right down. Its claw falls open.']] },
    { do: () => { B.freed = true; if (mk) { mk.x = 400; mk.y = 430; mk.mood = 'wow'; } sfx('splash'); } },
    { say: [['Mortimer Muckle', 'I’m FREE! I’m wet, but I’m FREE!', { mood: 'happy' }],
      ['Tolliver Pike', 'No sale? Oh, BOTHER.', { mood: 'angry' }],
      () => { tk.mask = 'smug'; },
      ['Tolliver Pike', 'The hammer has already fallen. Check the bell, little detective!'],
      ['me', 'So that’s what’s ticking up there.']] },
    { do: () => { B.tockFly = true; coveFly(tk, [[tk.x, tk.y], [tk.x + 60, tk.y - 80], [tk.x + 400, tk.y - 260], [tk.x + 900, -200]], 2.4); sfx('whoosh'); bossBar(null); } },
    { wait: 1.6 },
    { say: [[null, 'Pike’s kite-glider catches the wind and carries him away over the town.'], ['Mortimer Muckle', 'You… you came back for me. After the boots. And the PIES.', { mood: 'sad' }],
      ['Mortimer Muckle', 'I’ll make it up to everyone. Every pie. Every boot. I swear it on my moustache.', { mood: 'sad' }],
      [null, 'A little dinghy rows up through the waves. In it sits Harbormaster Quayle, holding a shovel.'],
      ['me', 'Quayle?!'],
      [null, '“Somebody need digging out? I’ve had my lunch!” calls Quayle.']] },
    { do: () => { setF('cove_boss_won'); badge('cove_b_crab'); if (!B.swept) badge('cove_b_dry'); snapPhoto('Snapjaw, unwound', 'cove_snapjaw'); B.ph = 4; } },
    { wait: 0.6 },
    { say: [[null, 'Quayle rows you both back to the harbor. The whole town is waiting.']] },
    // the festival starts from the square itself (see its onEnter), so the win is saved first and a reload picks up at the festival
    { scene: 'cove_square', spawn: { x: 1660, y: 460 } },
  ]);
}

// ---------- boss 3D ----------
function cove3Snapjaw(K) {
  const T3 = K.T, root = K.group({ dynamic: true }), body = K.group({ dynamic: true, parent: root });
  const legs = [], claws = []; let key, eyeL, eyeR, steam;
  const brass = M3.std(C3.brass, { metal: 0.8, rough: 0.3 }), copper = M3.std('#b8653a', { metal: 0.7, rough: 0.35 }), iron = M3.std('#4a4458', { metal: 0.6, rough: 0.45 });
  K.into(body, () => {
    K.sphere({ x: 0, y: -96, r: 104, sx: 1.25, sy: 0.55, sz: 0.85, mat: copper });
    K.sphere({ x: 0, y: -110, r: 86, sx: 1.2, sy: 0.4, sz: 0.75, mat: brass });
    K.torus({ x: 0, y: -96, z: 0, r: 118, t: 6, mat: brass, rx: Math.PI / 2, seg: 40 }).scale.set(1.05, 0.72, 1);
    for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; K.sphere({ x: Math.cos(a) * 124, y: -96, z: Math.sin(a) * 88, r: 5, mat: iron }); }
    // shell plates and the auction seal
    for (let i = -2; i <= 2; i++) K.box({ x: i * 34, y: -140, z: 30, w: 26, h: 6, d: 50, mat: brass, r: 2 });
    K.picture({ x: 0, y: -96, z: 92, w: 60, h: 60, alpha: true, key: 'c3snapemb', res: 3, draw(c, w, h) { c.fillStyle = 'rgba(42,40,56,.85)'; c.beginPath(); c.arc(w / 2, h / 2, w * 0.48, 0, TAU); c.fill(); cove3AuctionSeal(c, w / 2, h / 2, w * 0.36, '#e0b04e'); } });
    // eyes on stalks
    for (const k of [-1, 1]) { K.cyl({ x: k * 30, y: -150, z: 50, r: 5, h: 50, mat: iron }); const e = K.sphere({ x: k * 30, y: -158, z: 54, r: 14, col: '#fff4c0', glow: 1.6, emissive: '#ffcc40' }); K.torus({ x: k * 30, y: -158, z: 62, r: 14, t: 3, mat: brass, seg: 16 }); if (k < 0) eyeL = e; else eyeR = e; }
    // portholes on the shell (it IS a boat-sized crab)
    for (const k of [-1, 0, 1]) { K.torus({ x: k * 56, y: -82, z: 88, r: 10, t: 3, mat: brass, seg: 16 }); K.cyl({ x: k * 56, y: -82, z: 86, r: 8, h: 3, col: '#1a2a3a', rough: 0.05, rx: Math.PI / 2 }).position.set(k * 56, 82, 86); }
    // the wind-up key
    key = K.group({ x: 0, y: -150, z: -40, dynamic: true });
    K.into(key, () => { K.cyl({ x: 0, y: 0, r: 7, h: 40, mat: brass }); for (const k of [-1, 1]) K.torus({ x: k * 26, y: -54, r: 20, t: 6, mat: brass, seg: 20 }); K.sphere({ x: 0, y: -44, r: 10, mat: brass }); });
    // claws: the big one carries Muckle
    for (const k of [-1, 1]) {
      const arm = K.group({ x: k * 110, y: -80, z: 50, dynamic: true });
      K.into(arm, () => {
        const up = K.cyl({ x: 0, y: 0, r: 10, h: 70, mat: copper }); up.rotation.z = k * 1.1; up.position.set(k * 30, 14, 0);
        const pin = K.group({ x: k * 62, y: -24, dynamic: true }); K.into(pin, () => {
          K.sphere({ x: k * 30, y: 0, r: k > 0 ? 40 : 30, sx: 1.4, sy: 0.75, sz: 0.7, mat: copper });
          const jaw = K.group({ x: k * 40, y: 8, dynamic: true }); K.into(jaw, () => K.sphere({ x: k * 20, y: 6, r: k > 0 ? 26 : 20, sx: 1.4, sy: 0.4, sz: 0.6, mat: brass }));
          pin.userData.jaw = jaw;
        });
        arm.userData.pin = pin;
      });
      claws.push(arm);
    }
    // legs
    for (let i = 0; i < 8; i++) { const side = i < 4 ? -1 : 1, j = i % 4; const lg = K.group({ x: side * (40 + j * 22), y: -70, z: (j - 1.5) * 34, dynamic: true }); K.into(lg, () => { const a = K.cyl({ x: 0, y: 0, r: 7, h: 60, mat: iron }); a.rotation.z = side * 0.9; a.position.set(side * 22, -12, 0); K.cyl({ x: side * 46, y: 64, r: 6, rt: 3, h: 62, mat: iron }); }); legs.push([lg, side, j]); }
  });
  M3.bake(body); legs.forEach(([lg]) => M3.bake(lg)); claws.forEach((arm) => { M3.bake(arm); M3.bake(arm.userData.pin); }); M3.bake(key);
  K.into(root, () => { steam = K.motes({ x1: -60, x2: 60, y1: -240, y2: -150, z1: -60, z2: 20, n: 26, kind: 'rise', col: '#f4f0ff', size: 22, opacity: 0.35, add: false }); });
  return (t, dt, h) => {
    const B = COVE_B, walk = B.st === 'walk' || B.st === 'toRock' || B.st === 'toMast', dead = B.st === 'wound';
    root.position.set(0, 0, B.ph === 3 && B.st === 'mast' ? -36 : 0);
    root.scale.x = B.face < 0 ? -1 : 1;
    // flipped on its back
    body.rotation.z = B.flip * Math.PI * 0.95 * (B.face < 0 ? -1 : 1);
    body.position.y = B.flip * 150;
    if (B.st === 'mast') { body.rotation.z = -1.25; body.position.set(20, 40, 0); }
    else if (B.flip === 0) body.position.x = 0;
    legs.forEach(([lg, side, j]) => { lg.rotation.z = walk ? Math.sin(t * 12 + j * 1.6 + (side > 0 ? 1 : 0)) * 0.35 : (B.st === 'down' ? Math.sin(t * 20 + j) * 0.5 : 0); lg.rotation.x = walk ? Math.cos(t * 12 + j) * 0.2 : 0; });
    const snapUp = B.st === 'snap' ? Math.min(1, (0.75 - B.snapT) / 0.6) : 0;
    claws.forEach((arm, i) => { arm.rotation.z = (i ? -1 : 1) * (-0.2 - snapUp * 0.9 + Math.sin(t * 2 + i) * 0.06); const jw = arm.userData.pin.userData.jaw; jw.rotation.z = (i ? 1 : -1) * (B.freed && i ? 0.8 : snapUp > 0.9 ? 0 : 0.25 + Math.sin(t * 5) * 0.08); });
    key.rotation.y = dead ? 0 : t * (B.st === 'down' ? 1 : 3); key.visible = !B.won;
    const glow = dead ? 0.1 : 1.4 + Math.sin(t * 6) * 0.4; eyeL.material.emissiveIntensity = eyeR.material.emissiveIntensity = glow;
    if (steam) steam.visible = !dead;
  };
}
(() => {
  const sc = SCENES.cove_flood;
  sc.plats[0].model3d = () => {};
  sc.plats[1].model3d = (K, p) => { const sp = K.cyl({ x: p.w / 2, y: 18, z: -30, r: 7, h: p.w + 40, col: '#a0623d', tex: 'bark' }); sp.rotation.z = Math.PI / 2; sp.position.set(p.w / 2, -12, -30); K.box({ x: p.w / 2, y: 6, z: -12, w: p.w, h: 6, d: 60, col: '#a0623d', tex: 'planks', tile: 30 }); };
  sc.plats[2].model3d = (K, p) => { cove3Blobs(K, [{ x: p.w / 2, y: 70, z: -30, r: 120, sx: 1.05, sy: 0.75, sz: 0.8 }, { x: 30, y: 110, z: 20, r: 70 }, { x: p.w - 20, y: 120, z: 0, r: 80 }], '#8d8a9c', { ico: 1, flat: true }); for (let i = 0; i < 12; i++) K.sphere({ x: 20 + cove3H(i) * (p.w - 40), y: 4, z: -40 + cove3H(i * 3) * 60, r: 3 + cove3H(i * 7) * 3, col: '#ece4d0', ico: 0 }); };
  const raft = (K, p) => { for (let i = 0; i < Math.round(p.w / 40); i++) { const b = K.barrel({ x: 20 + i * 40, y: 30, z: -10, col: ['#8a5a3a', '#7a5236'][i % 2], s: 0.75 }); b.rotation.x = Math.PI / 2; b.position.set(20 + i * 40, -16, 10); } K.box({ x: p.w / 2, y: 4, z: -10, w: p.w + 10, h: 6, d: 70, col: '#a0703e', tex: 'planks', tile: 30 }); };
  for (const p of sc.plats) if (p.raft) p.model3d = p.raft === 12 ? raft : (K, pp) => { K.box({ x: pp.w / 2, y: 8, z: -8, w: pp.w, h: 14, d: 54, col: ['#8a6a4a', '#9a7656', '#7a5a3a'][pp.x % 3], tex: 'planks', tile: 30, r: 3 }); K.barrel({ x: pp.w * 0.3, y: 36, z: -10, s: 0.5, col: '#7a5236' }); };
  sc.over2d = sc.over2d;
  sc.set3d = function (K) {
    const B = COVE_B;
    cove3Sky(K, { w: this.w, sunX: 900, sky: ['#3a78c0', '#6aaee0', '#b8def4', '#ffe0c0'] });
    cove3Far(K, { w: this.w, flats: false, seaZ2: -900, seed: 8, lighthouse: [2500, 600, -2600, 1.3] });
    // the town on the shore behind, its clocktower ringing
    cove3Bluff(K, { x1: -2600, x2: 1200, y: 600, h: 380, z: -2300, d: 400, col: '#c4ae86' });
    cove3Tower(K, { x: -200, y: 230, z: -2400, s: 0.6, live: false });
    for (let k = 0; k < 7; k++) cove3Home(K, { x: -900 + k * 150, y: 240, z: -2380 - (k % 2) * 60, w: 120, h: 86, d: 90, wall: [C3.pink, C3.mint, C3.butter, C3.lilac][k % 4], roof: [C3.red, '#4a7bd8', C3.green, C3.purple][k % 4] });
    // the seabed
    cove3Mud(K, { x1: -1600, x2: this.w + 1600, y: 559, h: 160, z1: -900, z2: 160, n: 20, col: '#7a6248', stones: 14 });
    // the rising water: one sheet that climbs with the tide
    const wat = K.water({ x1: -2400, x2: this.w + 2400, y: B.water, z1: -2600, z2: 520, col: '#3a9ad0', amp: 5, deep: false, opacity: 0.86 });
    K.anim(() => { wat.position.y = -B.water; });
    // the stern of the Merry Margery (her back half, washed loose)
    cove3Hull(K, { x1: 40, x2: 580, deck: 430, keel: 640, beam: 120, zc: -110, bowLeft: false, p: 0.5, knee: 0.9, col: '#6a4a3a', bottom: '#4f6a48', bottomV: 0.4, stripe: '#8a5a3a', deckCol: '#8a6a4a', nu: 30 });
    K.box({ x: 300, y: 434, z: -40, w: 450, h: 10, d: 80, col: '#9a7656', tex: 'planks', tile: 50 });
    K.cyl({ x: 300, y: 430, z: -30, r: 10, rt: 8, h: 380, col: '#8a6040', tex: 'bark' });
    for (let y = 80; y < 420; y += 50) K.cyl({ x: 300, y, z: -30, r: 11, h: 5, col: C3.iron, metal: 0.5 });
    K.cyl({ x: 300, y: 60, z: -30, rt: 30, rb: 22, h: 26, col: '#a0623d', tex: 'planks', seg: 14 });
    for (const [dx, dz] of [[-130, -14], [130, -14]]) K.rope({ pts: [[300, 70, -30], [300 + dx, 426, dz]], r: 1, col: '#3a2e26', seg: 2 });
    K.flag({ x: 300, y: 30, z: -30, h: 1, w: 40, fh: 22, col: '#3a3350' });
    cove3Coil(K, 140, 430, -60, 15); K.barrel({ x: 470, y: 430, z: -60, s: 0.8, col: '#7a5236' });
    // the old harbor crane at the point, and the loose spar it holds over Gull Rock
    K.cyl({ x: 1720, y: 560, z: -60, r: 16, h: 470, col: '#6a4a32', tex: 'bark' });
    { const arm = K.box({ x: 1610, y: 104, z: -60, w: 260, h: 18, d: 18, col: '#5a3e2a', tex: 'bark' }); }
    const spar = K.group({ x: 1532, y: 110, z: -20, dynamic: true });
    K.into(spar, () => { for (let y = 0; y < 100; y += 12) K.torus({ x: 0, y: y + 6, r: 4.5, t: 1.6, col: C3.iron, metal: 0.6, seg: 8, ry: (y / 12) % 2 ? Math.PI / 2 : 0 }); const s = K.cyl({ x: 0, y: 120, r: 13, h: 200, col: '#8a6040', tex: 'bark' }); s.rotation.z = Math.PI / 2; s.position.set(0, -120, 0); for (const k of [-1, 1]) K.box({ x: k * 90, y: 132, w: 10, h: 26, d: 28, col: C3.iron, metal: 0.5 }); }); M3.bake(spar);
    K.anim(() => { const k = B.sparDown ? B.sparT * B.sparT : 0; spar.position.y = -(110 + k * 170); spar.rotation.z = k * 0.3; spar.visible = B.ph <= 2 || B.sparT < 1 || true; });
    // mooring piles and rocks
    for (const [x, h] of [[980, 200], [1200, 170], [1860, 230], [620, 160]]) K.cyl({ x, y: 560, z: -180, r: 10, h, col: '#6a4a32', tex: 'bark' });
    for (const [x, s, col] of [[860, 1.4, '#a8a4c0'], [1280, 1, '#b8a8c0'], [1900, 1.6, '#9a96b0']]) K.rock({ x, y: 562, z: -120, s, col });
    for (const [x, col, s] of [[700, '#ff8fb8', 0.9], [1040, C3.yellow, 0.8], [1380, '#9b7bff', 0.9]]) cove3Coral(K, x, 564, -90, col, s, x);
    for (let i = 0; i < 1; i++) { const g = cove3GullFly(K, { s: 0.8 }); const ph = i * 2.3; K.anim((t) => { g.userData.flap(t + ph); g.position.set(400 + i * 700 + Math.sin(t * 0.4 + ph) * 300, -(70 + i * 35 + Math.sin(t * 0.9 + ph) * 20), -500 - i * 200); }); }
  };
  sc.env3d = { sun: ['#fff0d0', 1.7, [0.5, 0.75, 0.5]], hemi: ['#d8ecff', '#6a5a48', 1.3], bloom: [0.5, 0.5, 0.8] };
})();

// ============================================================
// v3 story beats woven into the existing scenes
// ============================================================
const COVE_HOOK = { t: -1, fly: false };
const COVE_HOIST = { k: 0, on: false };
let coveMastFly = false;

// ---------- Chapter 1: the hook on the dock ----------
(() => {
  const sc = SCENES.cove_dock, on = sc.onEnter;
  sc.zones[0].cond = () => !coveV3() || F('cove_hook');
  sc.onEnter = function () {
    if (on) on.call(this);
    COVE_HOOK.t = F('cove_hook') ? 99 : -1; COVE_HOOK.fly = false;
    if (coveVersionCheck()) return;
    if (!F('cove_hook')) coveLater(() => { if (!F('cove_hook') && !cutActive() && !dlg) coveHookScene(); }, 0.05);
    else if (coveCrabLoose()) coveWhenFree(() => { if (coveCrabLoose()) coveToFlood(); }, 0.5);
  };
  sc.key3d = () => [coveTide() ? 1 : 0, F('cove_hook') ? 1 : 0].join();
})();
// The tide has been rung but Snapjaw still has Muckle. The fight is in cove_flood, which has no way in on foot once the
// harbor is full, so wherever the player turns up (a reload, an old save, the map) somebody sends them straight back to it.
const coveCrabLoose = () => coveV3() && coveTide() && !F('cove_boss_won');
function coveToFlood() {
  const Q = 'Harbormaster Quayle';
  say([[Q, 'Sky-sailor! That clockwork crab has still got Muckle, out past the wreck!', { mood: 'wow' }],
    [Q, 'Hop in my dinghy. I’ll row, you grapple. GO!']], () => goScene('cove_flood', { x: 700, y: 560 }));
}
// run fn in this scene once nothing else is going on (no cut scene, conversation, pop-up or fade); dropped if the player leaves the scene
function coveWhenFree(fn, secs = 0.4) { const go = () => { if (cutActive() || dlg || modalOpen() || fade.dir) { coveLater(go, 0.2); return; } fn(); }; coveLater(go, secs); }
function coveNellToFlood() { say([['Nell Starling', 'MUCKLE! The seabed! The crab! GO, partner, GO!']], () => goScene('cove_flood', { x: 700, y: 560 })); }
function coveHookScene() {
  const Q = 'Harbormaster Quayle', q = SCENES.cove_dock.actors[1];
  q.walkTo = null; q.x = 930;
  cutscene([
    { wait: 0.7 },
    { say: [[Q, 'Ahoy! Careful where you park that flying fish, sky-sail—']] },
    { do: () => { COVE_HOOK.t = 0; sfx('bong'); shake(4, 0.5); } },
    { cam: 1720, t: 0.9 },
    { say: [[null, 'BONNNNG! Far up on the clocktower, the great bell lurches on its beam…']] },
    { wait: 0.4 },
    { do: () => { if (COVE_HOOK.t < 1.6) COVE_HOOK.t = 1.6; } },
    { wait: 0.5 },
    { do: () => { sfx('crack'); sfx('thud'); shake(12, 0.8); } },
    { say: [[null, 'CRASH!! The bell drops clean off the tower and smashes down into the town square. Every gull in the harbor takes off at once.'],
      ['me', 'Whoa! And look, up on the clock face! Somebody’s standing up there!'],
      [null, 'A tall, thin figure in a top hat stands on the clock face. Where its face should be, there is… a CLOCK. It tips its hat. At YOU.']] },
    { photo: 'Something on the clock face…' },
    { do: () => { COVE_HOOK.fly = true; COVE_HOOK.ft = 0; sfx('whoosh'); } },
    { wait: 2.2 },
    { say: [[null, 'Then it snaps open a kite-glider, steps off the tower, and is gone over the rooftops.']] },
    { cam: null, t: 0.6 },
    { do: () => { setF('cove_hook'); q.walkTo = 600; q.walkSpeed = 220; } },   // was 560, the middle of the barrel stack (now also set back behind the lane)
    { until: () => q.walkTo == null },
    { say: [[Q, 'BARNACLES and BUTTER! Old Thunder! The great bell! It fell clean off the tower!', { mood: 'wow' }],
      ['me', 'Did you see the man on the clock face? He had a CLOCK for a face!'],
      [Q, 'A clock for a… I was looking at the BELL, sky-sailor, like any sensible harbormaster.'],
      [Q, 'Rudy! Did you see a clock-faced man?'],
      ['Dockhand Rudy', 'I was tying the skiff to the pier. Tie it down low, I thought. Easy to reach at low tide.'],
      [Q, 'Meanwhile the festival ferry’s outside the reef with forty hungry passengers and one pie.'],
      [Q, 'Sea air. Does funny things to a brain. Mine’s been funny since 1983.']] },
    { do: () => { coveQuayleTalk(true); } },
  ], () => {});
}
// the far clocktower on the dock: the bell drop and Pike's kite-glider
function cove3DockHook(K) {
  if (F('cove_hook')) return;
  const TX = 2500, TY = 330, TZ = -1950, S3 = 0.75, cy = TY - 229.6 * S3, by = TY - 515 * S3;
  const bell = K.group({ x: TX, y: by, z: TZ + 20, dynamic: true });
  K.into(bell, () => { K.lathe({ pts: [[0, 0], [8, 0], [26, 14], [34, 44], [44, 60], [0, 60]], col: C3.brass, metal: 0.85, rough: 0.3, seg: 20 }); K.sphere({ x: 0, y: 64, r: 8, col: '#b8822a', metal: 0.8 }); });
  bell.scale.setScalar(S3);
  const tock = K.group({ x: TX, y: cy + 40, z: TZ + 40, dynamic: true });
  K.into(tock, () => {
    K.cyl({ x: 0, y: 0, r: 11, rt: 9, h: 46, col: '#7a5a3a' }); K.box({ x: 0, y: -18, z: 6, w: 18, h: 26, d: 6, col: '#c9a24a' });
    for (const k of [-1, 1]) K.cyl({ x: k * 5, y: 30, r: 3.5, h: 30, col: '#3a3350' });
    const f = K.cyl({ x: 0, y: -46, z: 10, r: 11, h: 3, col: '#fbf3df', glow: 0.5, emissive: '#fff0c0' }); f.rotation.x = Math.PI / 2; f.position.set(0, 54, 10);
    K.torus({ x: 0, y: -54, z: 11, r: 11, t: 1.6, col: C3.brass, metal: 0.8, seg: 16 });
    K.box({ x: 0, y: -52, z: 12.5, w: 1.6, h: 8, d: 1, col: '#2a2030' }); K.box({ x: 3, y: -54, z: 12.5, w: 7, h: 1.6, d: 1, col: '#e8524a' });
    K.cyl({ x: 0, y: -66, r: 12, h: 3, col: '#2a2838' }); K.cyl({ x: 0, y: -66, r: 8, h: 18, col: '#2a2838' });
    const wing = K.extrude({ pts: [[-56, -78], [0, -100], [56, -78], [0, -86]], d: 3, z: 0, col: '#5a6274', when: () => COVE_HOOK.fly });
  });
  tock.scale.setScalar(2.4 * S3);
  const dustM = K.motes({ x1: TX - 160, x2: TX + 160, y1: TY - 120, y2: TY + 10, z1: TZ - 40, z2: TZ + 80, n: 40, kind: 'rise', col: '#e8dcc8', size: 40, opacity: 0.6, add: false });
  dustM.visible = false;
  K.anim((t, dt) => {
    const H_ = COVE_HOOK; if (H_.t >= 0 && H_.t < 50) H_.t += dt || 0.016;
    const k = H_.t;
    if (k < 0) { bell.rotation.z = 0; }
    else if (k < 1.6) bell.rotation.z = Math.sin(k * 14) * 0.18 * Math.min(1, k * 2);
    else { const f = Math.min(1, (k - 1.6) / 0.55); bell.position.y = -(by + (TY + 10 - by) * f * f); bell.rotation.z = f * 1.4; dustM.visible = k > 2.1 && k < 9; }
    if (H_.fly) { H_.ft = (H_.ft || 0) + (dt || 0.016); const u = Math.min(1, H_.ft / 2.2); tock.position.set(TX + u * 900, -(cy + 40 - Math.sin(u * 2) * 120 - u * 160), TZ + 40 - u * 400); tock.visible = u < 1; }
  });
}

// ---------- Chapter 2 card when the investigation starts ----------
function coveCh2() { if (coveV3() && !F('cove_ch2')) { setF('cove_ch2'); setTimeout(() => chapterCard('Chapter 2', 'Three Clues'), 250); } }

// ---------- the square: Old Thunder in the cobbles, the town heave, the clock-face ledge ----------
(() => {
  const sc = SCENES.cove_square;
  sc.plats.push({ x: 1350, y: 150, w: 100, s: 'stone', cond: () => coveV3(), model3d(K, p) { K.box({ x: p.w / 2, y: 6, z: -20, w: p.w + 10, h: 6, d: 60, col: C3.brass, metal: 0.7, rough: 0.35 }); for (const x of [6, p.w - 6]) K.box({ x, y: 30, z: -46, w: 4, h: 26, d: 4, col: C3.brass, metal: 0.7 }); } });
  const nell = sc.actors.find((a) => a.name === 'Nell Starling'); nell.x = 1720;
  sc.actors.push(
    { name: 'Old Thunder', x: 1575, y: 460, w: 190, h: 140, cond: () => coveBellDown() && F('cove_hook'), powerRange: 300, hint: 'Look at: Old Thunder, the great bell',
      draw(c) { c.save(); c.rotate(-0.4); coveBellShape(c, 0, -30, 60, '#c9a24a'); c.restore(); }, model3d() {},
      talk() { coveThunderTalk(); },
      onPower(id) { if (id !== 'cove_grapple' || !coveBellDown()) return false; coveHoist(); return true; } },
    coveHookPoint({ name: 'Clock Face Ring', x: 1400, y: 236, tx: 1400, ty: 150, cond: () => coveV3(), locked: 'An iron maintenance ring, high up on the clock face. Somebody stood on that little ledge above it this morning…' }),
    { name: 'Rosco Crumb', x: -100, y: 460, look: COVE_LOOK.rosco, voice: 1.0, cond: () => COVE_HOIST.on, talk() { } },
    { name: 'Wim Sprocket', x: -100, y: 460, look: COVE_LOOK.wim, voice: 0.85, cond: () => COVE_HOIST.on, talk() { } },
    { name: 'Margo Haddock', x: -100, y: 460, look: COVE_LOOK.margo, voice: 1.15, cond: () => COVE_HOIST.on, talk() { } },
    // the festival crowd
    { name: 'Keeper Winifred', x: 1290, y: 460, look: COVE_LOOK.ottoline, voice: 0.95, cond: () => F('cove_boss_won'), talk() { say([['Keeper Winifred', F('cove_done') ? 'Fifty years I’ve wound that clock. First time I’ve ever had to wind up an auction.' : F('cove_fest') ? 'Tick… tick… Bells don’t tick, dear. Go and look inside Old Thunder. Up in the Clockworks.' : 'She’s ticking like a dream.']]); } },
    { name: 'Harbormaster Quayle', x: 1860, y: 460, look: COVE_LOOK.quayle, voice: 0.7, cond: () => F('cove_boss_won'), talk() { coveQuayleTalk(); } },
    { name: 'Mortimer Muckle', x: 980, y: 460, look: { ...COVE_LOOK.muckle, hat: 'none' }, voice: 0.9, cond: () => F('cove_boss_won'), talk() { say([['Mortimer Muckle', rnd(['FREE BOOTS! Get your free boots! Waterproof! Mud-proof! Guilt-proof! …Mostly guilt-proof.', 'Eleven thousand pairs to go. I may have over-ordered.', 'Barnaby’s granny’s grapple, eh? Could I borrow it? I’d like to fish my hat back off that gull.'])]]); } },
  );
  sc.pickups.push({ key: 'secret_cove_tocknote', item: 'cove_tocknote', secret: true, x: 1430, y: 112, cond: () => coveV3() && F('cove_hook'), onGet() { sagaFile('cove_file2'); badge('cove_b_tock'); say([['me', 'A little notebook, dropped on the ledge where the masked auctioneer was standing. A little gold hammer on the cover…'], [null, 'Pike’s pocket notebook. Read the small print in your Journal.']]); } });
  const on = sc.onEnter;
  sc.onEnter = function () {
    if (on) on.call(this);
    COVE_HOIST.on = false; COVE_HOIST.k = 0;
    if (F('cove_boss_won')) { const n = coveSqActor('Nell Starling'), my = coveSqActor('Mayor Puddleby'); if (n) n.x = 1600; if (my) my.x = 2050; }
    // Snapjaw is beaten but the festival hasn't been held: hold it now (first arrival after the fight, or a reload)
    if (coveV3() && F('cove_boss_won') && !F('cove_fest')) {
      coveWhenFree(() => { if (F('cove_boss_won') && !F('cove_fest')) coveFestival(); }, 0.4);
    }
  };
  sc.key3d = () => [coveTide() ? 1 : 0, coveBellDown() ? 1 : 0, F('cove_nell_distract') && !has('cove_ledger') ? 1 : 0, F('cove_boss_won') ? 1 : 0].join();
})();
Object.assign(ITEMS, { cove_tocknote: { name: 'Pike’s Pocket Notebook', desc: 'An auctioneer’s notebook with an absurd plan for the school ferry.', read: { title: 'Pike’s Pocket Notebook', style: 'book', text: SAGA.cove_file2.text }, icon(c) { rr(c, 14, 10, 36, 46, 4); fs(c, '#3a3350', 3); c.save(); cove3AuctionSeal(c, 32, 30, 10, '#e0b04e'); c.restore(); rr(c, 14, 10, 6, 46, 2); fs(c, '#2a2030', 1.5); } } });
function coveThunderTalk() {
  const lines = [[null, 'Old Thunder, Tidewhistle’s great bell, lies tipped on its side in a crater of cracked cobbles. It’s as big as a rowboat.']];
  if (!F('cove_bell_seen')) lines.push([null, 'You put your ear to the cold brass. From somewhere deep inside comes a faint… tick… tick… tick…'], ['me', 'Is the bell… TICKING?'], () => setF('cove_bell_seen'));
  else lines.push([null, 'Tick… tick… tick… It’s still doing it.']);
  if (hasPower('cove_grapple')) lines.push(['me', S.power === 'cove_grapple' ? 'With Granny Maud’s grapple I could haul it back up! Press Q right here!' : 'I should switch to the Anchor Grapple in my Journal and use it here (Q).']);
  else if (F('cove_tock_mast')) lines.push(['me', 'It has to go back up the tower somehow. Keeper Winifred will know how.']);
  say(lines);
}
function coveHoist() {
  const sq = (n) => coveSqActor(n), my = sq('Mayor Puddleby'), n = sq('Nell Starling');
  COVE_HOIST.on = true; COVE_HOIST.k = 0;
  const helpers = [['Rosco Crumb', 1700], ['Wim Sprocket', 1790], ['Margo Haddock', 1860]];
  P.x = 1640; P.facing = -1;
  cutscene([
    { do: () => coveYank(1400, -40, 2.2) },
    { say: [[null, 'You aim Granny Maud’s grapple at the belfry beam, high above the clock face, and fire. THWOCK! The hook bites deep.'], ['me', 'Now… HEAVE!'], [null, 'The rope creaks. Old Thunder doesn’t budge an inch. It’s like trying to lift a sleeping whale.']] },
    { do: () => { n.walkTo = 1690; n.walkSpeed = 260; my.walkTo = 1760; my.walkSpeed = 300; for (const [nm, x] of helpers) { const a = sq(nm); a.x = 2900; a.walkTo = x + 160; a.walkSpeed = 380; } } },
    { say: [['Nell Starling', 'My partner needs a hand! EVERYBODY! GRAB THE ROPE!'], ['Mayor Puddleby', 'Citizens of Tidewhistle! On the count of three! ONE… TWO…'], ['Rosco Crumb', 'Wait, is it on three, or AFTER three?'], ['Mayor Puddleby', 'HEAVE!']] },
    { do: () => { COVE_HOIST.k = 0.02; sfx('scrape'); shake(6, 1.0); } },
    { photo: 'Heave-ho, Tidewhistle!' },
    { wait: 1.6 },
    { do: () => { sfx('scrape'); shake(5, 0.8); } },
    { wait: 1.4 },
    { say: [[null, 'Inch by inch, Old Thunder rises out of its crater… up past the clock face… and into the belfry with a mighty CLANG.'],
      ['Wim Sprocket', 'Funny. She’s heavier than I remember. And is she… ticking?'],
      ['Margo Haddock', 'Bells don’t tick, Wim. You’ve been sniffing your oil cans again.'],
      ['Mayor Puddleby', 'Splendid work, everyone! Now: the gears, {name}! To the Clockworks!']] },
    { do: () => { setF('cove_hoisted'); COVE_HOIST.on = false; for (const [nm] of helpers) sq(nm).x = -100; } },
  ]);
}
function cove3SquareThunder(K) {
  if (!coveBellDown()) return;
  K.cyl({ x: 1575, y: 461, z: -40, r: 110, h: 2, col: '#6a6058', cast: false }).scale.z = 0.5;
  for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; K.box({ x: 1575 + Math.cos(a) * 100, y: 462, z: -40 + Math.sin(a) * 50, w: 26, h: 8, d: 20, col: '#bdb3a2', tex: 'cobble', tile: 40, ry: a, rz: 0.2 }); }
  const g = K.group({ x: 1575, y: 440, z: -70, dynamic: true });
  K.into(g, () => { const b = K.group({ x: 0, y: 0 }); K.into(b, () => { K.lathe({ y: -70, pts: [[0, 116], [86, 116], [66, 84], [52, 26], [16, 0], [0, 0]], col: C3.brass, metal: 0.85, rough: 0.32, seg: 28, side: 2 }); K.sphere({ x: 0, y: -74, r: 18, col: '#b8822a', metal: 0.8, rough: 0.3 }); K.torus({ x: 0, y: 44, r: 84, t: 4, col: '#a8782a', metal: 0.8, rx: Math.PI / 2, seg: 32 }); K.sphere({ x: 0, y: 58, r: 15, col: '#5a4a3a', metal: 0.6 }); K.cyl({ x: 0, y: -66, r: 14, h: 18, col: '#8a6a3a', metal: 0.6 }); }); b.rotation.set(-0.55, 0, -1.0); b.position.set(0, 82, 0); b.scale.setScalar(0.95); });
  K.anim((t) => { if (COVE_HOIST.k > 0) COVE_HOIST.k = Math.min(1, COVE_HOIST.k + 0.004); const k = COVE_HOIST.k, e = k * k; g.position.y = -(440 - e * 760); g.rotation.z = k * 1.2 + (k > 0 ? Math.sin(t * 3) * 0.05 : 0); g.position.x = 1575 - e * 175; });
}

// ---------- Winifred, Barnaby and Nell in Act 3 ----------
function coveOttolineV3() {
  const O = 'Keeper Winifred';
  if (!coveV3() || !F('cove_tock_mast') || F('cove_hoisted')) return false;
  if (!F('cove_ask_thunder')) {
    say([[O, 'A clock-faced man? PAID Muckle? Oh, my gears and garters.', { mood: 'wow' }],
      [O, 'Well, first things first, dear. Old Thunder has to go back up before we touch the gear train. The gears drive Thunder’s hammer, and Thunder carries the Tide-Ringing Tune out past the point.'],
      ['me', 'But it weighs as much as a whale.'],
      [O, 'More, dear. Nobody in town can lift it. Granny Maud Barnacle could have. She hauled whole ships off the sandbars with her salvage grapple.'],
      [O, 'Her grandson is Old Barnaby, up at the lighthouse. Ask him what became of it.'],
      () => setF('cove_ask_thunder')]);
    return true;
  }
  say([[O, hasPower('cove_grapple') ? 'You have Maud’s grapple! Haul Old Thunder up, dear. It’s lying in the square.' : 'Ask Old Barnaby at the lighthouse about his granny’s grapple, dear.']]);
  return true;
}
function coveGusV3() {
  const G = 'Old Barnaby';
  if (!coveV3() || !F('cove_ask_thunder') || F('cove_gus_kit')) return false;
  say([[G, 'Granny’s salvage grapple? Ha! Locked in her sea trunk, down in the boathouse under my feet.'],
    [G, 'She set the lock herself. Only a true tide-reader can open it. I never could. I’m more of a tea-reader.', { mood: 'sad' }],
    [G, 'Funny thing. Three nights back, a tall fellow flew past my window on a kite. Had a clock where his face ought to be. Landed right on the clocktower.'],
    ['me', 'Tolliver Pike! He’s been planning this for days.'],
    [G, 'Here, I’ll unbolt the hatch for you. Granny’s tide chart is on the wall down there. Read it first. She’d have wanted that.'],
    () => { setF('cove_gus_kit'); sfx('door'); }]);
  return true;
}

// ---------- the Clockworks: sabotage, refit, Thunder, the reveal ----------
const [COVE_WT, COVE_WT_RIG] = coveTock({ x: -200, y: 460, cond: () => !!COVE_WT.on });
(() => {
  const sc = SCENES.cove_works;
  sc.actors.push(COVE_WT, COVE_WT_RIG,
    { name: 'Smashed clock face', x: 885, y: 400, w: 90, h: 240, hint: 'Climb out through the smashed clock face', door: 'cove_roofs', spawn: { x: 150, y: 300 }, cond: () => F('cove_minnow_stolen') && (!F('cove_chase_won') || coveDone()),
      lock: () => !F('cove_chase_won') || coveDone() ? null : 'No need to go back out there.' },
    { name: 'Old Thunder', x: 740, y: 300, w: 200, h: 240, cond: () => coveV3() && F('cove_hoisted'), hint: 'Look at: Old Thunder', talk() {
      if (F('cove_fest') && !F('cove_done')) { coveAuctionReveal(); return; }
      say([[null, F('cove_done') ? 'Old Thunder is quiet. A tiny auction hammer hangs beside it as a warning.' : 'From the inside of the bell, a very small hammer is tapping away.']]);
    } },
    { name: 'Nell Starling', x: 170, y: 460, look: COVE_LOOK.nell, voice: 1.45, cond: () => coveCrabLoose(), talk() { coveNellToFlood(); } },
  );
  sc.key3d = () => [coveClockRunning() ? 1 : 0, F('cove_hoisted') ? 1 : 0, F('cove_minnow_stolen') ? 1 : 0, F('cove_done') ? 1 : 0, coveTide() ? 1 : 0].join();
  const on = sc.onEnter; sc.onEnter = function () {
    if (on) on.call(this); COVE_WT.on = false; COVE_WT.fly = null;
    if (coveCrabLoose()) coveWhenFree(() => { if (coveCrabLoose()) coveNellToFlood(); }, 0.5);
    // an old save can have the gears fitted without Pike's sabotage ever having played: play it now, or the rooftop chase (and its badge) is lost
    else if (coveV3() && F('cove_hoisted') && hasPower('cove_grapple') && F('cove_gears_set') && !F('cove_minnow_stolen') && !coveTide()) coveWhenFree(() => { if (!F('cove_minnow_stolen')) coveSabotage(); }, 0.6);
  };
  const up = sc.update; sc.update = function (dt) { if (up) up.call(this, dt); coveFlyTick(dt); };
  sc.updatePaused = function (dt) { coveFlyTick(dt); };
})();
function coveSabotage() {
  const tk = COVE_WT;
  cutscene([
    { wait: 0.4 },
    { do: () => { sfx('crack'); flash('#fff', 0.9); shake(12, 0.7); setF('cove_minnow_stolen'); tk.on = true; tk.x = 880; tk.y = 300; tk.mask = 'grin'; tk.face = 1; coveFly(tk, [[880, 300], [930, 380], [1000, 460]], 0.7, () => { tk.glide = false; }); } },
    { wait: 0.9 },
    { say: [[null, 'CRASH! The glass of the great clock face bursts inward and a tall, thin figure swings through on a line!'],
      ['Tolliver Pike', 'Fine workmanship, hero. Truly. Every gear in its place.', { mood: 'smug' }],
      ['Tolliver Pike', 'Well… NEARLY every gear.']] },
    { walk: 'Tolliver Pike', to: 1100, speed: 420 },
    { do: () => { sfx('scrape'); tk.mask = 'tick'; burst(1100, 204, ['#e0b04e', '#fff'], 10); } },
    { say: [[null, 'He plucks the little Minnow Gear right out of the running train. CLUNK. The whole clock grinds to a stop.'],
      ['Tolliver Pike', 'The littlest gear does the biggest job. Didn’t anyone tell you?'],
      ['me', 'Hey! Put that BACK!'],
      ['Tolliver Pike', 'Catch me if you can, hero! Last call!']] },
    { walk: 'Tolliver Pike', to: 900, speed: 520 },
    { do: () => { coveFly(tk, [[900, 460], [890, 330], [920, 220], [1100, 60], [1300, -200]], 1.4, () => { tk.on = false; }); sfx('whoosh'); } },
    { wait: 1.2 },
    { say: [['me', 'He went out through the clock face! After him!']] },
  ]);
}
function coveAuctionReveal() {
  cutscene([
    { say: [[null, 'A little auction hammer on a spring taps away inside Old Thunder. Each knock prints the date and time on a roll of paper.'],
      ['Nell Starling', 'Pike needed a public notice on three different noons before he could sell an unclaimed boat. How many noons did he get?'],
      [null, 'You unroll three days of tiny receipts. They all have the same date.'],
      ['me', 'One. He stopped the clock. He stopped his own sale.'],
      ['Nell Starling', 'Wait till you see the buyer. Class 3B bought the hammer itself for a penny.'],
      [null, 'Far below, Pike stands on the dock. A child hands him a bill for three days of boat parking.'],
      ...(S.voyages?.cove?.ending === 0 ? [['Nell Starling', 'Captain Biscuit has taken Minnow Lane to sea! Take your shoes off. It’s geography and we’re using the floor as a map.']]
        : S.voyages?.cove?.ending === 1 ? [['Nell Starling', 'They’ve tied Minnow Lane to the square. Captain Biscuit gets the lead in Friday’s show. He insists on a speaking part.']] : []),
      ...coveCharterEnding()] },
    { do: () => { sagaFile('cove_file1'); sfx('bong'); } },
    { photo: 'Going once. Going twice. Going home.' },
    () => { setF('cove_done'); if (S.stamps.includes('cove')) playComic(coveComicOutro(), () => {}); else awardStamp('cove'); },
  ]);
}
function cove3WorksThunder(K) {
  if (!F('cove_hoisted')) return;
  const BZ = -200;
  K.box({ x: 740, y: 30, z: -110, w: 240, h: 22, d: 30, col: '#5a3a2a', tex: 'planks', tile: 40, r: 3 });
  for (const k of [-1, 1]) K.box({ x: 740 + k * 110, y: 40, z: -110, w: 18, h: 60, d: 18, col: '#4a2e1e' });
  const g = K.group({ x: 740, y: 40, z: -110, dynamic: true });
  K.into(g, () => {
    K.cyl({ x: 0, y: 26, r: 16, h: 26, col: '#6a4a2a', metal: 0.5 });
    K.lathe({ y: 26, pts: [[0, 0], [18, 0], [56, 28], [70, 92], [92, 128], [0, 128]], col: '#c9a24a', metal: 0.85, rough: 0.3, seg: 32 });
    K.torus({ x: 0, y: 150, r: 90, t: 4, col: '#a8782a', metal: 0.8, rx: Math.PI / 2, seg: 32 });
    K.sphere({ x: 0, y: 148, r: 15, col: '#4a4458', metal: 0.6 });
    // Pike's spring auction hammer, visible just below the rim.
    K.box({ x: 45, y: 180, z: 20, w: 6, h: 48, d: 6, col: '#814229', rz: -0.35 });
    K.cyl({ x: 53, y: 173, z: 22, r: 10, h: 25, col: '#b47240', rz: Math.PI / 2 });
  });
  K.anim((t) => {
    g.rotation.z = Math.sin(t * 1.1) * 0.02;
  });
}
function cove3WorksSmash(K) {
  if (!F('cove_minnow_stolen')) return;
  const BZ = -200;
  K.picture({ x: 760, y: 250, z: BZ + 12, w: 300, h: 300, alpha: true, key: 'c3smash', res: 2, draw(c, w, h) {
    c.translate(w / 2, h / 2); c.fillStyle = '#a9d8f4'; c.beginPath(); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU, r = (i % 2 ? 0.28 : 0.46) * w * (0.8 + hash(i) * 0.3); c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(-w * 0.1, -h * 0.2, w * 0.3, h * 0.06);
    c.strokeStyle = 'rgba(240,250,255,.8)'; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + 0.2; c.beginPath(); c.moveTo(Math.cos(a) * w * 0.3, Math.sin(a) * w * 0.3); c.lineTo(Math.cos(a) * w * 0.5, Math.sin(a) * w * 0.5); c.stroke(); } } });
  for (let i = 0; i < 16; i++) { const s = K.box({ x: 620 + cove3H(i) * 400, y: 460, z: -150 + cove3H(i * 3) * 220, w: 8 + cove3H(i * 2) * 16, h: 2, d: 6 + cove3H(i * 5) * 12, col: '#cfe6f2', rough: 0.05, metal: 0.3, opacity: 0.8 }); s.rotation.y = cove3H(i * 9) * 3; }
  K.light({ x: 760, y: 250, z: BZ + 120, col: '#cfe8ff', int: 0.9, dist: 520 });
}

// ---------- the festival (after the boss) ----------
function coveFestival() {
  const n = coveSqActor('Nell Starling'), my = coveSqActor('Mayor Puddleby');
  if (n) n.x = 1600; if (my) my.x = 2050;
  cutscene([
    { card: ['Epilogue', 'The Tide Festival'] },
    { say: [['Mayor Puddleby', 'Citizens of Tidewhistle! The tide is HOME! The boats are FLOATING! And the pie contest is ON!', { mood: 'happy' }],
      ['Mayor Puddleby', F('cove_skiff') ? 'One passenger came in ahead of the ferry. Mortimer Muckle, wearing a single wet sock. Give our rescuer a cheer!' : 'And it’s all thanks to {name}, who found the clues, caught the culprit, outran a swarm of clockwork crabs, and unwound a crab the size of my house!'],
      ['Mayor Puddleby', 'By the power vested in me by this extremely large hat, I name you HONORARY TIDE WARDEN of Tidewhistle Cove!'],
      () => { confetti(90); sfx('fanfare'); },
      ['Mortimer Muckle', 'Ahem. People of Tidewhistle. I am… sorry. I stopped the clock for money. That was low. Lower than low tide.', { mood: 'sad' }],
      ['Mortimer Muckle', 'So: FREE BOOTS! For everybody! Forever! …Or until I run out. I have eleven thousand pairs.', { mood: 'happy' }],
      ['Harbormaster Quayle', 'Free boots AND the tide back. Best festival ever. I may weep. Into my new boots.'],
      ['Nell Starling', 'Partner, the Starling Detective Agency is now a TWO-detective agency. You start Tuesday.', { mood: 'happy' }],
      ['Keeper Winifred', 'Hush, everyone! It’s noon. Old Thunder is about to ring the hour for the first time in three days…']] },
    { do: () => { sfx('bong'); shake(4, 0.5); } },
    { wait: 1.0 },
    { do: () => { sfx('bong'); shake(3, 0.4); } },
    { wait: 1.0 },
    { do: () => { tone(110, 0.6, 'sine', 0.3); tone(82, 0.8, 'triangle', 0.25); } },
    { say: [[null, 'BONNNG… BONNNG… ka-chunk. Rrrrrrrrip!'],
      ['Nell Starling', 'That’s paper unrolling. Listen.'],
      ['Keeper Winifred', 'And something else. Listen closely…'],
      [null, 'From high up in the belfry, faint but clear. Going once… going twice…'],
      ['me', 'Pike’s auction! I’m going up to Old Thunder.']] },
    { do: () => setF('cove_fest') },
  ]);
}

// ---------- Quayle's bonus: the tide table ----------
function coveTideTable() {
  const Q = 'Harbormaster Quayle';
  const wrong = (q) => [[Q, 'Not quite, Warden! Have a think. Granny Maud’s chart in the boathouse might help.'], () => say(q())];
  const q3 = () => [[Q, 'Last one. The Moon rises about fifty minutes later every day, so the tides do too. High tide was at noon today. When is it tomorrow afternoon?'], { choices: [
    ['Noon again', wrong(q3)], ['About ten to one (12:50)', [[Q, 'SPOT ON! You’re a proper Tide Warden now. Here, a little something from the harbor fund.', { mood: 'happy' }], () => { setF('cove_tidetable'); addCoins(30, P.x, P.y - 120); sfx('fanfare'); }]], ['About two o’clock', wrong(q3)]] }];
  const q2 = () => [[Q, 'And the LOW tide in between?'], { choices: [['About six this evening', [[Q, 'Aye! Low water comes about halfway between the highs.'], () => say(q3())]], ['Midnight', wrong(q2)], ['There isn’t one', wrong(q2)]] }];
  const q1 = () => [[Q, 'High tide came in at noon today. When’s the NEXT high tide?'], { choices: [['Six this evening', wrong(q1)], ['About half past midnight', [[Q, 'Right! Two high tides a day, about twelve hours and twenty-five minutes apart.'], () => say(q2())]], ['Noon tomorrow', wrong(q1)]] }];
  say([[Q, 'So you’re a Tide Warden now, eh? Let’s see you earn the stripes. Three tide riddles!'], ...q1()]);
}

// ---------- the journal ----------
// Tidewhistle is the island new players are sent to first, so its early goals say exactly what to do and where.
// Each fetch is broken into its small steps; the puzzles themselves (mirrors, moon lock, gears, tune) are never given away.
function coveMinnowGoal() {
  if (!F('cove_squawk_gone')) return has('cove_sardine') ? 'Use the sardine on the big gull blocking the cliff path.' : F('cove_squawk_met') ? 'The big gull wants a fish. Margo on Market Row sells fish.' : 'A gull took something shiny to the lighthouse. Go right!';
  if (!F('cove_lens')) return F('cove_gus_hi') ? 'Light the Great Lens at the top of the lighthouse.' : 'Ask Old Barnaby in the lighthouse about the shiny thing.';
  return 'Take the Minnow Gear from the gull nest by the lamp.';
}
function coveTicketGoal() {
  if (has('cove_specs')) return 'Give Wim the tinker his spectacles (Backpack, then Use).';
  return F('cove_wim_hi') ? 'Find Wim’s spectacles in the mud under the dock.' : 'Who else could open the tower? Ask Wim the tinker.';
}
function coveMidGoal() {
  if (F('cove_anchor')) return 'Pick up the Middle Gear from under the old anchor.';
  if (has('cove_grapple')) return 'Use your grappling hook on the old anchor (Seabed).';
  if (has('cove_hook') && has('cove_rope')) return 'Combine the rope and the iron hook in your Backpack.';
  if (has('cove_hook')) return 'The anchor needs rope too. Try the old boat on the flats.';
  if (has('cove_rope')) return 'The anchor needs a hook too. Wim the tinker has hooks.';
  return 'The ledger says: the middle gear is under the anchor.';
}
function coveGoalV3() {
  if (coveDone()) return 'Tidewhistle is saved! Try the bonus quests.';
  if (F('cove_fest')) return 'Look inside Old Thunder, up in the Clockworks.';
  if (F('cove_boss_won')) return 'Join the Tide Festival in Clocktower Square.';
  if (coveTide()) return scene && scene.id === 'cove_flood' ? 'Save Muckle from Snapjaw before the tide is in!' : 'Snapjaw has Muckle! Quayle’s dinghy is at the dock.';
  if (F('cove_chimed')) return 'Use the Tide Bells again. Untie the skiff before the second bell.';
  if (coveClockRunning()) return 'Ring the Tide-Ringing Tune on the Tide Bells.';
  if (F('cove_chase_won')) return 'Fit the Minnow Gear back in the gear train.';
  if (F('cove_minnow_stolen')) return 'Chase Pike out through the smashed clock face!';
  if (coveAuctionActive()) return coveAuctionGoal();
  if (F('cove_hoisted')) return COVE_GEARS.every(has) ? 'Fit all three gears into the gear train.' : 'Fetch the Great Tide Gear from the wreck’s deck first.';
  if (hasPower('cove_grapple')) return S.power === 'cove_grapple' ? 'Grapple Old Thunder (press Q next to it).' : 'Equip the Anchor Grapple (Journal), then Q.';
  if (F('cove_gus_kit')) return 'Open Granny Maud’s sea trunk in the boathouse.';
  if (F('cove_ask_thunder')) return 'Ask Old Barnaby at the lighthouse about the grapple.';
  if (F('cove_caught') && !F('cove_tock_mast')) return 'Talk to Muckle, stuck in the mud on the seabed.';
  if (F('cove_caught') && !has('cove_gear_big')) return 'Grab the Great Tide Gear from the wreck’s deck.';
  if (F('cove_caught')) return 'Ask Keeper Winifred, in the clocktower, about Old Thunder.';
  if (F('cove_flee')) return 'Catch Muckle! Dock → ladder → Mud Flats → Seabed.';
  if (!F('cove_met_quayle')) return 'Say hello to Harbormaster Quayle on the dock.';
  if (!F('cove_met_ottoline')) return 'Go right to Clocktower Square and find the Keeper.';
  if (!has('cove_magnifier')) return 'Talk to Nell, the kid detective by the clocktower.';
  if (!has('cove_sketch')) return 'Use the magnifying glass on the boot prints in the tower.';
  if (!F('cove_bootmatch')) return 'Who sells boots? Use your sketch on a boot in the square.';
  if (!has('cove_gear_small')) return coveMinnowGoal();
  if (!has('cove_ticket')) return coveTicketGoal();
  if (!has('cove_ledger')) return F('cove_nell_distract') ? 'Push the boot crate under the window and climb in.' : 'Get into Muckle’s stockroom. Ask Nell to distract him.';
  if (!has('cove_gear_mid')) return coveMidGoal();
  return 'You have the proof! Confront Muckle at his stall.';
}
function coveQuestsV3() {
  const q = [
    { name: 'Meet the Keeper of the clocktower', done: F('cove_met_ottoline'), hint: 'Walk right from the dock, through Market Row, to Clocktower Square. She’s inside the tower: click its door.' },
    { name: 'Clue: the muddy boot prints', done: has('cove_sketch') && F('cove_bootmatch') || F('cove_flee'),
      hint: has('cove_sketch') ? 'Somebody in the square sells boots. Stand by the boot on display, open your Backpack, pick the sketch and press Use.' : has('cove_magnifier') ? 'Stand by the boot prints in the tower, open your Backpack, pick the magnifying glass and press Use.' : 'The prints are too smudged to read. Nell, the kid detective outside the clocktower, has a magnifying glass.' },
    { name: 'Clue: who copied the tower key?', done: has('cove_ticket') || F('cove_flee'),
      hint: has('cove_specs') ? 'Wim can read his job tickets once he has his spectacles back. Use them on him.' : F('cove_wim_hi') ? 'Wim dropped his spectacles off the dock. Climb down the ladder by the tide gauge and search the mud.' : 'Locks and keys? Try the Tackle & Tinker on Market Row.' },
    { name: 'Clue: the culprit’s motive', done: has('cove_ledger') || F('cove_flee'),
      hint: F('cove_nell_distract') ? 'Nell is keeping Muckle busy. Push the boot crate under the stockroom window and climb in.' : F('cove_bootmatch') ? 'Muckle watches his stockroom like a hawk. A partner could keep him talking…' : 'First find out whose boots made those prints.' },
    { name: 'Find the Minnow Gear', done: has('cove_gear_small') || F('cove_gears_set'),
      hint: !F('cove_squawk_gone') ? (has('cove_sardine') ? 'Use the sardine on the Admiral, the big gull on the cliff path.' : 'A gull flew it toward the lighthouse. The cliff path is to the right of the square, and its guard is hungry. Somebody on Market Row sells fish.') : !F('cove_lens') ? 'The gulls nest by the lamp at the top of the lighthouse. Old Barnaby knows how to shift them.' : 'The gulls have scattered. Look in their nest by the lamp.' },
    { name: 'Find the Middle Gear', done: has('cove_gear_mid') || F('cove_gears_set'),
      hint: F('cove_anchor') ? 'It’s lying where the anchor was.' : has('cove_grapple') ? 'Use your grappling hook on the old anchor out on the seabed.' : has('cove_hook') && has('cove_rope') ? 'A hook and a rope… Combine them in your Backpack.' : has('cove_ledger') ? 'Under the old anchor on the seabed. It’s too heavy to lift: you need a hook AND some rope. A tinker has hooks, and old boats have rope.' : 'Somewhere out on the seabed. The culprit will have written it down.' },
    { name: 'Catch the culprit', done: F('cove_caught'), hint: F('cove_flee') ? 'He ran for the shipwreck: dock, ladder, Mud Flats, Seabed. Stay close and he keeps running until there’s nowhere left.' : coveReadyToAccuse() ? 'Talk to Muckle at his stall, and show the right clue each time.' : 'Gather all three clues and the two hidden gears first.' },
  ];
  if (coveAuctionActive() || F('cove_charter')) q.push({ name: 'Stop the fleet auction', done: F('cove_charter'), hint: coveAuctionGoal() });
  if (F('cove_hook')) q.push({ name: 'Who is the man with the clock face?', done: F('cove_tock_mast'), hint: F('cove_caught') ? 'Talk to Muckle, stuck in the mud on the seabed.' : 'Whoever stopped the clock might know him…' });
  if (F('cove_tock_mast')) q.push({ name: 'Hang Old Thunder back in the tower', done: F('cove_hoisted'), hint: hasPower('cove_grapple') ? 'Stand next to the bell in the square and press Q (the Power button).' : 'Keeper Winifred, inside the clocktower, knows who could lift it.' });
  if (F('cove_ask_thunder')) q.push({ name: 'Earn Granny Maud’s grapple', done: hasPower('cove_grapple'), hint: F('cove_gus_kit') ? 'The trunk is in the boathouse under the lighthouse. Granny Maud’s chart on the wall explains what the lock wants.' : 'Ask Old Barnaby at the lighthouse.' });
  if (F('cove_hoisted')) q.push({ name: 'Fix the gear train', done: F('cove_gears_set'), hint: COVE_GEARS.every(has) || F('cove_gears_set') ? 'Top of the clocktower. Each gear must just touch its neighbours: too big and it jams, too small and it spins on nothing.' : 'You need all three gears. The Great Tide Gear is still on the deck of the wreck, out on the seabed.' });
  if (F('cove_minnow_stolen')) q.push({ name: 'Get the Minnow Gear back from Pike', done: F('cove_refit'), hint: F('cove_chase_won') ? 'Fit it back into the gear train.' : 'Chase him over the rooftops!' });
  if (F('cove_gears_set')) q.push({ name: 'Ring the tide back in', done: coveTide(), hint: has('cove_flyer') ? 'The tune is on the Festival Flyer in your Backpack. The seabed reopens after the festival.' : 'The festival poster and the Mayor’s flyers have the tune.' });
  if (F('cove_chimed') || coveTide()) q.push({ name: 'Get Muckle home', done: F('cove_boss_won'), hint: !coveTide() ? 'The knot has to be above water when you untie it.' : 'Out on the seabed, before the tide comes in! If you are back in town, Harbormaster Quayle will row you out from the dock.' });
  if (F('cove_fest')) q.push({ name: 'Why is Old Thunder ticking?', done: F('cove_done'), hint: 'Look inside the bell, up in the Clockworks.' });
  q.push(
    { name: 'Side quest: a shell for a Duchess', done: F('cove_pinch_home'), hint: F('cove_pinch_met') ? 'Something big, round, and hollow. With a spout?' : 'Someone grumpy lives by the shipwreck.' },
    { name: 'Side quest: Barnaby’s lost compass', done: F('cove_compass_back'), hint: F('cove_gus_compass') ? 'It went down with the Merry Margery.' : 'Old Barnaby at the lighthouse has a story.' },
    { name: 'Side quest: a cookie for Fergus', done: F('cove_fergus_fed'), hint: 'Fergus in the square will trade a secret for a snack.' },
  );
  return q;
}
(() => {
  const I = ISLANDS.cove, g2 = I.goal, q2 = I.quests;
  I.goal = () => (coveV3() ? coveGoalV3() : g2());
  I.quests = () => (coveV3() ? coveQuestsV3() : q2());
  I.bonus = () => [
    { name: `Rooftop time trial: beat Barnaby’s record (${COVE_ROOF_PAR}s)`, done: getF('cove_roof_best', 0) > 0 && getF('cove_roof_best') <= COVE_ROOF_PAR, hint: 'Climb to the Clockworks and step out through the smashed clock face.' + (getF('cove_roof_best', 0) ? ` Your best: ${getF('cove_roof_best').toFixed(1)}s.` : '') },
    { name: 'Wind up a stowaway', done: F('cove_ticklet'), hint: 'Something small is ticking up in Granny Maud’s boathouse loft. Grapple up there!' },
    { name: 'Quayle’s Tide Table', done: F('cove_tidetable'), hint: 'Harbormaster Quayle has three tide riddles for a real Tide Warden.' },
  ];
  I.secrets = 9;
  I.tag = 'The sea vanished at noon. Someone left muddy boot prints inside a locked tower.';
  I.intro = 'In Tidewhistle Cove, the great clocktower rings the tide in and out. Three days ago it stopped dead at noon, the sea rolled away, and every boat is stuck in the mud. And this morning, someone was seen on the clock face…';
  I.comicIntro = () => coveComicIntro().slice(0, 1);
})();

// ---------- seabed: Pike on the mast at the midpoint ----------
const [COVE_ST, COVE_ST_RIG] = coveTock({ x: 3215, y: 310, cond: () => coveV3() && F('cove_caught') && (!F('cove_tock_mast') || coveMastFly) });
SCENES.cove_seabed.actors.push(COVE_ST, COVE_ST_RIG);
(() => {
  const sc = SCENES.cove_seabed, on = sc.onEnter, up = sc.update, upp = sc.updatePaused;
  sc.onEnter = function () { if (on) on.call(this); COVE_ST.x = 3215; COVE_ST.y = 310; COVE_ST.fly = null; COVE_ST.glide = false; coveMastFly = false; if (coveV3() && F('cove_caught') && !F('cove_tock_mast')) coveLater(() => { if (!cutActive() && !dlg && !F('cove_tock_mast')) coveMastTaunt(); }, 0.4); };
  sc.update = function (dt) { if (up) up.call(this, dt); coveFlyTick(dt); };
  sc.updatePaused = function (dt) { if (upp) upp.call(this, dt); coveFlyTick(dt); };
})();
function coveMastTaunt() {
  const tk = COVE_ST; tk.mask = 'grin'; tk.face = -1;
  cutscene([
    { cam: 3000, y: 300, t: 0.8 },
    { say: [['Tolliver Pike', 'Going once, going twice! You caught my little stooge.', { mood: 'smug' }],
      ['Mortimer Muckle', 'THAT’S HIM! The auctioneer! Up on the yardarm!'],
      ['Tolliver Pike', 'There goes half his commission.'],
      ['me', 'Who ARE you?'],
      ['Tolliver Pike', 'Auctioneer Tolliver Pike. Going once, going twice… sold! Three days stranded makes a fleet unclaimed salvage.'],
      ['Tolliver Pike', 'Tomorrow the whole town will rent its boats from me. Including the school ferry. Half price for children. Per foot.'],
      ['Mortimer Muckle', 'Wait! I can’t get off this rock. The high-water mark’s above my head!'],
      ['Tolliver Pike', 'Should have sold taller boots.']] },
    { do: () => { coveMastFly = true; coveFly(tk, [[3215, 310], [3240, 240], [2900, 80], [2300, -120], [1600, -300]], 2.6, () => { coveMastFly = false; }); sfx('whoosh'); } },
    { wait: 2.0 },
    { cam: null },
    { do: () => setF('cove_tock_mast') },
    { card: ['Chapter 3', 'The Auctioneer'] },
    { say: [[null, 'Tolliver Pike glides away toward the town, calling bids to the gulls.'], ['me', 'First the Great Tide Gear. Then I’m going to find out what that clock-faced creep is really up to.']] },
  ]);
}

function coveMayorV3() {
  const MY = 'Mayor Puddleby';
  if (coveDone()) { say([[MY, rnd(['The Tide Festival is ON! Rosco is entering the pie contest. Nobody else is. Out of fear.', 'Honorary Tide Warden {name}! I’ve had it written into the town rules. In glitter.', 'Mortimer has given away four thousand pairs of boots. The gulls are wearing some.'])]]); return true; }
  if (F('cove_fest')) { say([[MY, 'Old Thunder announcing an auction at my festival? Go and see what’s wrong, Warden! Up in the Clockworks!']]); return true; }
  if (F('cove_boss_won')) { coveFestival(); return true; }
  if (coveTide()) { say([[MY, 'The tide! It’s HOME! …Why is everybody shouting about Muckle and a crab?'], [MY, 'Harbormaster Quayle is at the dock with his dinghy. Go, go, GO!']]); return true; }
  if (F('cove_mayor_hi') && coveBellDown() && F('cove_hook') && Math.random() < 0.5) { say([[MY, 'Old Thunder, lying in my square like a dropped pudding! Three hundred years that bell hung up there!', { mood: 'sad' }]]); return true; }
  return false;
}
function coveGearTrainV3(id) {
  if (!coveV3()) return false;
  if (coveAuctionActive()) { say([['me', coveAuctionGoal()]]); return true; }
  if (!F('cove_hoisted') && !F('cove_gears_set')) { say([[null, 'The gear train’s main shaft runs straight up to where Old Thunder’s hammer should be. With no Thunder hanging there, the gears would just spin loose.'], ['me', 'Old Thunder has to go back up first.']]); return true; }
  if (F('cove_minnow_stolen') && !F('cove_refit')) {
    if (has('cove_gear_small') && (!id || id === 'cove_gear_small')) {
      take('cove_gear_small'); setF('cove_refit'); sfx('chug'); shake(4, 0.6);
      say([[null, 'You click the Minnow Gear back onto its peg. TICK… TOCK… TICK-TOCK! The great clock runs again.'], ['me', 'Now the Tide Bells. And this time, nobody’s stopping me.']]);
      return true;
    }
    say([[null, 'An empty peg where the Minnow Gear should be. The whole clock has stopped again.'], ['me', F('cove_chase_won') ? 'I need the Minnow Gear back on that peg.' : 'Pike took it! After him, out through the smashed clock face!']]);
    return true;
  }
  return false;
}

// every cove scene: keep the player's avatar, draw the grapple rope, and run the grapple zip each frame
for (const id of Object.keys(SCENES)) {
  const s = SCENES[id]; if (s.island !== 'cove') continue;
  if (s.set3d && !s.set3d._c3) { const f = s.set3d; s.set3d = function (K) { if (R3.player && !R3.avatars.has('player')) R3.avatars.set('player', R3.player); const r = f.call(this, K); cove3ZipRope(K); return r; }; s.set3d._c3 = true; }
  if (!s._zipw) { const u = s.update; s.update = function (dt) { coveLaterTick(dt); coveZipTick(dt); if (u) u.call(this, dt); }; s._zipw = true; }
}

// THE PENNY FLEET. The court needs a berth, a sailing record and a working crew.
// The old gear-train checkpoint remains valid for crews already past this act.
function coveAuctionActive() {
  return coveV3() && F('cove_tock_mast') && !F('cove_charter') && !F('cove_gears_set') && !coveTide() && !coveDone();
}
function coveAuctionGoal() {
  if (!has('cove_gear_big') && !F('cove_gears_set') && !F('cove_lots')) return 'Take the Great Tide Gear from the wreck’s deck.';
  if (!F('cove_lots')) return 'Read Pike’s sale board on Market Row.';
  if (!F('cove_soundings')) return 'Find Kit near the west end of Harbor Dock.';
  if (!F('cove_ask_thunder')) return 'Ask Keeper Winifred about Old Thunder in the tower.';
  if (!F('cove_gus_kit')) return 'Ask Barnaby to open the hatch at the lighthouse.';
  if (!F('cove_school_run')) return 'Rehearse a rescue in Granny Maud’s boathouse.';
  return 'Show Nell your records in Clocktower Square.';
}
function coveCharterEnding() {
  if (getF('cove_charter') === 'books') return [['Nell Starling', 'I named the library launch The Plot Thickens. Guess who gets the first card?'],
    [null, 'After school the ferry delivers books to the lighthouse. Barnaby sends back his first novel.']];
  if (F('cove_charter')) return [['Nell Starling', 'The bakery fitted a warming drawer under every seat!'],
    [null, 'After school the ferry carries warm suppers to the fishing boats. Muckle washes up.']];
  return [[null, 'The school ferry sounds its whistle. Eight children and a duck whistle back.']];
}
function coveNellAuction() {
  if (!F('cove_school_run')) return say([['Nell Starling', 'He picked the wrong school. We keep records of EVERYTHING. Particularly who brings biscuits.'],
    ['Nell Starling', coveAuctionGoal()]]);
  say([['Nell Starling', 'Berth two, both class stops, five names on the crew list. Pike says the ferry has no owner.'],
    ['me', 'The owners are eight years old.'],
    ['Nell Starling', 'We bought her with bake sale money! The auctioneer has to take an active school boat off his list.'],
    ['Nell Starling', 'But I want everyone to have a reason to look after her. Where shall she go after school?'],
    { choices: [
      ['Run a floating library.', [() => setF('cove_charter', 'books'), ['Nell Starling', 'I’ll put the mysteries up front. Passengers can walk straight into one.']]],
      ['Carry dinners to the fishing boats.', [() => setF('cove_charter', 'supper'), ['Nell Starling', 'Soup in a storm! I’ll put lids on the bowls.']]],
    ] }, ['Nell Starling', 'I’ll file the claim. You get the clock running. We still need to save the rest of the fleet.']]);
}
ITEMS.cove_manifest = { name: 'Class 3B’s berth slip', desc: 'A whole school owns this boat.', icon(c) { folkSeal(c, '#4f9da9'); },
  read: { title: 'The ferry’s berth slip', style: 'letter', text: 'Berth two. Owner on file: Class 3B. Signed in purple crayon.\nCustoms needs a track marked at both islands and a demonstration of a full crew transfer. Kit keeps the ship’s log at the west end of Harbor Dock.' } };
ITEMS.cove_passage = { name: 'The carbon copy', desc: 'A missing page of the school log.', icon(c) { folkSeal(c, '#4f9da9'); },
  read: { title: 'Last trip before low tide', style: 'letter', text: 'Class 3B. Both stops served. 18 camera exposures.\nThe crew must cross in pairs or alone, with the lantern. Always send someone quick to bring the light back. Model pool at Granny Maud’s, below the lighthouse.' } };
const COVE_TRIAL_INK = { ink: '#173b52', sky: ['#a6eff0', '#f7e5ab', '#5cb1bd'] };
function coveSalePuzzle() {
  const names = ['Ferry', 'Tuna', 'Skiff', 'Kite', 'Mail', 'Crab'];
  const clues = ['Skiff is just left of Ferry.', 'Mail is two places right of Crab.', 'Tuna is just right of Crab.', 'Kite has the last berth.', 'Ferry is left of Tuna.'];
  const valid = a => {
    const [f, t, s, k, m, c] = names.map((_, i) => a.indexOf(i));
    return [s + 1 === f, m === c + 2, c + 1 === t, k === 5, f < t];
  };
  return folkPanel({ ...COVE_TRIAL_INK, id: 'cove_lots', title: 'Six lots for one penny', submit: 'Check slips',
    brief: 'Put the fleet back in berth order. All five witnesses saw the same dock.',
    hint: 'Tap two boats to swap their signs, or press the berth numbers 1–6. Enter checks the order.',
    start: () => ({ a: [3, 5, 2, 4, 0, 1], pick: -1 }),
    hit: (x, y) => inRect(x, y, 10, 68, 719, 112) ? Math.floor((x - 10) / 120) : -1,
    move(d, i) {
      if (i >= 6) return;
      if (d.pick < 0) { d.pick = i; return 'Pick another berth to swap with ' + names[d.a[i]] + '.'; }
      [d.a[d.pick], d.a[i]] = [d.a[i], d.a[d.pick]]; d.pick = -1;
    },
    draw(c, d, t) {
      c.fillStyle = '#3890a8'; c.fillRect(0, 129, 740, 53);
      d.a.forEach((n, i) => {
        const x = 69 + i * 120;
        c.save(); c.translate(x, 117 + 3 * Math.sin(t * 2 + i)); c.scale(0.65, 0.65);
        boat(c, 0, 0, ['#d95545', '#d79436', '#3867b7', '#398060', '#974e80', '#ec7825'][n]); c.restore();
        folkTile(c, x - 55, 142, 110, 35, d.pick === i ? '#ffcb43' : '#fff6d5', (i + 1) + '  ' + names[n], 17);
      });
      clues.forEach((q, i) => folkText(c, q, i < 3 ? 19 : 389, 206 + i % 3 * 40, 17, INK, 'left', 336));
    },
    report: () => 'Pike shuffled the names on the auction board. Which boat had the school’s berth?',
    error: d => { const i = valid(d.a).indexOf(false); return i < 0 ? '' : 'A witness objects! ' + clues[i]; },
    hints: ['Group any boats whose signs have to touch.', 'Crab, Tuna and Mail have to stay together, in that order.', 'Put Skiff first. The school owner signed for berth two.'],
    success: 'Under the second sign a tiny thumbprint shows through the paint.',
    complete() { give('cove_manifest'); say([[null, 'The second slip reads “Class 3B” in purple crayon. A note is pinned to it.'],
      [null, '“Pike tore up our log, but I still have the carbon paper. Meet me on Harbor Dock. Kit.”']]); },
  });
}
function coveSoundingPuzzle() {
  const map = 'A.1.3.B..2#.3.1.11#1.#.22232S1.#32D';
  const g = folkGrid(17, 65, 58, 49, 7, 5, 28);
  return folkPanel({ ...COVE_TRIAL_INK, id: 'cove_soundings', title: 'The ferry’s last crossing', submit: 'Develop log',
    brief: 'Retrace 18 snapshots. Visit A and B from S, then finish at D.',
    hint: 'Tap an adjacent square or use arrows and Space. The beacon cycles 1, 2, 3. A numbered square needs its flash. Never use a square twice.',
    start: () => ({ path: [28] }), hit: g.hit, key: g.key,
    move(d, i) {
      const p = d.path, j = p.at(-1);
      if (i === p.at(-2)) { p.pop(); return; }
      if (p.length > 18) return 'No film left. Undo or reset.';
      if (p.includes(i) || Math.abs(i % 7 - j % 7) + Math.abs(Math.floor(i / 7) - Math.floor(j / 7)) !== 1) return 'One new square at a time. Travel horizontally or vertically.';
      if (map[i] === '#') return 'That dark patch is exposed rock.';
      if (Number(map[i]) && Number(map[i]) !== (p.length - 1) % 3 + 1) return 'Wrong flash for this shoal. A plain square accepts any flash.';
      if (i === 34 && (p.length !== 18 || !p.includes(0) || !p.includes(6))) return 'The final frame shows the dock. Check the stops and the film counter.';
      p.push(i);
    },
    draw(c, d, t) {
      const p = d.path;
      [...map].forEach((v, i) => {
        const [x, y] = g.point(i);
        folkTile(c, x, y, 54, 45, i === p.at(-1) ? '#ffce48' : p.includes(i) ? '#72ccab' : v === '#' ? '#5d6475' : v === '.' ? '#a2ddec' : '#ffefc2', v === '.' ? '' : v, 21, v === '#' ? '#fff' : INK);
      });
      c.strokeStyle = '#ae4a31'; c.lineWidth = 4; c.beginPath();
      p.forEach((i, j) => { const [x, y] = g.point(i); c[j ? 'lineTo' : 'moveTo'](x + 9, y + 34); }); c.stroke(); g.draw(c);
      folkTile(c, 440, 70, 284, 232, '#fff4ce');
      folkText(c, 'FRAME  ' + (p.length - 1) + ' / 18', 582, 95, 20);
      for (let i = 0; i < 3; i++) {
        const lit = i === (p.length - 1) % 3;
        circ(c, 509 + 73 * i, 169, lit ? 29 + 2 * Math.sin(t * 3) : 22); fs(c, lit ? '#ffb941' : '#c3cecd');
        folkText(c, i + 1, 509 + 73 * i, 170, 21);
      }
      folkText(c, 'NEXT FLASH', 582, 124, 14);
      folkText(c, (p.includes(0) ? 'A signed' : 'A missing') + '   /   ' + (p.includes(6) ? 'B signed' : 'B missing'), 582, 226, 17);
      folkText(c, '#  ROCK       S  START       D  DOCK', 582, 271, 14);
    },
    report: () => 'Light blue sea is always safe. The yellow tile is you. Tap the previous tile to back up.',
    error: d => d.path.at(-1) === 34 ? '' : 'Both stops must appear in the log before the final dock frame.',
    hints: ['Get to the island at the top left first. Allow six frames across the top and four down.', 'You need eight frames to reach A. Start right, up, up, right.', 'From S use right, up, up, right, up, left, left, up. Go straight along the top, then down.'],
    success: 'Two prints in purple ink. Two real school stops.',
    complete() { give('cove_passage'); say([['Kit Keel', 'That proves we sailed! Pike says nobody our age could crew a boat.'],
      ['Kit Keel', 'Granny Maud has a model pool under the lighthouse. Show him how we do a lantern drill.'], ['Kit Keel', coveAuctionGoal()]]); },
  });
}
function coveLanternPuzzle() {
  const names = ['Kit', 'Nell', 'Dot', 'Jem', 'Polly'], times = [1, 2, 5, 8, 12];
  return folkPanel({ ...COVE_TRIAL_INK, id: 'cove_school_run', title: 'The one-lantern drill', submit: 'File drill',
    brief: 'Get all five crew to the far bank in 25 minutes. The slower swimmer sets the pace.',
    hint: 'The lantern always crosses with one or two swimmers. Tap names or press 1–5, then Cross (6). Undo or reset as often as you like.',
    start: () => ({ far: 0, selected: 0, lamp: 0, elapsed: 0 }),
    hit(x, y) { return y > 243 && x > 243 && x < 497 ? 5 : x >= 15 && x < 725 && y <= 235 ? Math.floor((x - 15) / 142) : -1; },
    move(d, i) {
      const group = times.filter((_, k) => d.selected & 1 << k);
      if (i === 5) {
        if (!d.selected) return 'Someone must carry the lantern.';
        const cost = Math.max(...group);
        if (d.elapsed + cost > 25) return 'The lantern would go out. Undo a trip and try a different pairing.';
        d.elapsed += cost; d.far ^= d.selected; d.selected = 0; d.lamp ^= 1; return;
      }
      if (i > 4 || Boolean(d.far & 1 << i) !== !!d.lamp) return 'Choose a swimmer on the lantern side.';
      if (!(d.selected & 1 << i) && group.length >= 2) return 'Only two grips. Unselect a swimmer to make room.';
      d.selected ^= 1 << i;
    },
    draw(c, d, t) {
      c.fillStyle = '#3286a5'; c.fillRect(0, 119, 740, 66);
      for (let i = 0; i < 38; i++) { c.fillStyle = '#86cbd4'; c.fillRect((i * 173 + t * 9) % 755 - 15, 126 + i * 23 % 53, 18, 3); }
      times.forEach((v, i) => folkTile(c, 17 + i * 142, d.far & 1 << i ? 66 : 188, 136, 48, d.selected & 1 << i ? '#ffce53' : '#fff6da', names[i] + '  ' + v + 'm', 18));
      folkTile(c, 16, 247, 209, 53, '#ffedbd', d.lamp ? 'Light ↑ FAR' : 'Light ↓ NEAR');
      pzButton(c, 246, 247, 248, 53, 'Cross  ·  6', !!d.selected);
      folkTile(c, 515, 247, 209, 53, '#ffedbd', (25 - d.elapsed) + ' min left');
    },
    report: d => d.far === 31 ? 'File the crew list with Nell.' : 'Who should bring the light back so the two slowest can travel together?',
    error: d => d.far === 31 ? '' : 'Everyone needs to reach the top bank.',
    hints: ['Send the fastest two first. Bring Kit back alone.', 'Let Jem and Polly cross together. Nell can return the lantern.', 'Kit + Nell, Kit back, Jem + Polly, Nell back, Kit + Dot, Kit back, Kit + Nell.'],
    success: 'Five crew across, with the lantern still glowing.',
    complete() { say([[null, 'The model ferry whistles. A receipt slides out with five names and a peculiar detail. Every crew member is a part-owner.'],
      ['me', 'Back to Nell in Clocktower Square. We can file a claim.']]); },
  });
}
SCENES.cove_market.actors.push({ name: 'Pike’s Sale Board', x: 2030, y: 460, w: 138, h: 160, behind: true,
  cond: () => coveAuctionActive() || F('cove_charter'),
  talk() { if (!F('cove_lots')) return openPuzzle(coveSalePuzzle()); say([[null, F('cove_charter') ? 'WITHDRAWN. The owners are in class until three.' : coveAuctionGoal()]]); },
  draw(c) { folkTile(c, -68, -115, 136, 80, '#ffde91', 'FOR SALE'); },
  model3d(K) {
    for (const x of [-57, 57]) K.box({ x, y: 0, z: -13, w: 9, d: 10, h: 136, col: '#6a452e', tex: 'planks' });
    K.box({ x: 0, y: -46, z: -8, w: 149, h: 99, d: 12, col: '#8c503c', tex: 'planks' });
    const sold = F('cove_charter');
    K.picture({ x: 0, y: -95, z: 0, w: 138, h: 84, key: 'coveAuction' + sold, draw(c, w, h) {
      c.fillStyle = '#ffe8b8'; c.fillRect(0, 0, w, h); folkText(c, sold ? 'WITHDRAWN' : 'FOR SALE', w / 2, 26, 19, '#902f30');
      folkText(c, sold ? 'CLASS 3B' : '6 BOATS · 1¢', w / 2, 59, 16);
    } });
  } });
SCENES.cove_dock.actors.push({ name: 'Kit Keel', x: 458, y: 460, look: { ...COVE_LOOK.fergus, hair: 'curly', hat: 'beanie', hatColor: '#e9b746', shirt: '#137b83', pattern: 'stripe' },
  cond: () => F('cove_lots'), talk() {
    if (F('cove_charter') && coveDone()) return openNote(getF('cove_charter') === 'books'
      ? { title: 'The Plot Thickens • First loan', style: 'book', text: 'THE LIGHT AT THE WINDOW by Barnaby.\nI lit the lighthouse every night for fifty years. One night, the lighthouse across the bay lit up too.\nI live alone. There is no lighthouse across the bay.\n\nChapter two is overdue.' }
      : { title: 'The Supper Ferry • Menu', style: 'letter', text: 'Monday: warm rolls and tomato soup.\nTuesday: one pie per fishing boat.\nWednesday: somebody left the lids off. We are having soup on the ceiling.\n\nPlease return the bowls to Mr. Muckle. He has a very large drying rack.' });
    if (F('cove_charter')) return say([['Kit Keel', 'The whole class is counting on you. I mean, literally. We do sums about it.']]);
    if (F('cove_soundings')) return say([['Kit Keel', coveAuctionGoal()]]);
    say([['Kit Keel', 'Pike took the log. But our camera stamps a carbon copy every time the beacon flashes. See these numbers?'],
      ['Kit Keel', 'That’s when you can sail over a shoal. Trace our last trip and we can prove we run a school service.']], () => openPuzzle(coveSoundingPuzzle()));
  } });
SCENES.cove_boathouse.actors.push({ name: 'Model Rescue Pool', x: 866, y: 460, w: 146, h: 118, behind: true, cond: () => F('cove_soundings'),
  talk() { if (!F('cove_school_run')) return openPuzzle(coveLanternPuzzle()); say([[null, F('cove_charter') ? 'Five tiny lanterns. Five owners.' : coveAuctionGoal()]]); },
  draw(c) { folkTile(c, -65, -90, 130, 65, '#8edade', 'POOL'); },
  model3d(K) {
    K.box({ x: 0, y: 0, z: -12, w: 149, d: 69, h: 69, col: '#834327', tex: 'planks' });
    K.box({ x: 0, y: -68, z: -12, w: 142, d: 63, h: 10, col: '#4dc9db' });
    for (let i = 0; i < 5; i++) K.sphere({ x: i * 25 - 50, y: -78, z: i % 2 * 12 - 17, r: 8, col: i === 0 ? '#ffd842' : '#cf4b36' });
  } });
