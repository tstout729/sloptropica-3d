// ============================================================
// ISLAND 2 — GLOWMOSS HOLLOW: relight the Moon Lantern
// ============================================================
ISLANDS.moss = {
  name: 'Glowmoss Hollow', tag: 'A jungle that only wakes up at night.',
  start: 'moss_landing', spawn: { x: 380, y: 460 }, map: { x: 520, y: 200 },
  intro: 'Glowmoss Hollow lives by the light of the Moon Lantern. Every night it calls the great Moonmoth home, and the whole jungle glows. Last week a storm cracked its glass, the fireflies inside scattered, and the jungle went dark.',
  stampColor: '#3fa88a',
};
const lit = () => F('lantern_lit');
const flies = () => S.flags.flies || 0;
const LOOK2 = {
  fern: { skin: '#b07a52', hair: 'long', hairColor: '#3a2418', hat: 'ranger', hatColor: '#7a5a3a', shirt: '#6a8a4a', pants: '#5a4a3a', scarf: '#e8a03a' },
  wix: { skin: '#f2c9a0', hair: 'spiky', hairColor: '#ff8a5b', hat: 'goggles', shirt: '#4a6aa8', pants: '#3a3350', pattern: 'stripe' },
};
function catchFly() { S.flags.flies = flies() + 1; saveGame(); sfx('magic'); toast(`Firefly caught! ${flies()} of 5 in your jar`, ITEMS.jar); burst(P.x, P.y - 60, ['#f6ff9a', '#fff'], 16); }
function flyPickup(key, x, y) { return { key, x, y, need: () => has('jar'), needMsg: 'A firefly! It zips away. You’ll need a jar to catch it.', onGet: catchFly, draw: (c, t) => drawFirefly(c, t, x) }; }

function mossSky(c, sc) {
  const L = lit();
  c.fillStyle = vgrad(c, 0, H, L ? ['#1b2a6a', '#3a4a9a', '#6a6ac8'] : ['#070b22', '#141a3e', '#1d2650']); c.fillRect(0, 0, W, H);
  const lift = (cam.y - ((sc.h || H) - H)) * 0.25;
  for (let i = 0; i < 70; i++) { const x = (hash(i) * 1400 - cam.x * 0.03) % 1000, y = hash(i + 50) * 300 - lift * 0.1; c.fillStyle = `rgba(255,255,255,${0.3 + 0.5 * Math.abs(Math.sin(T + i))})`; c.fillRect(x, y, 2, 2); }
  c.fillStyle = '#fff6d6'; circ(c, 760 - cam.x * 0.02, 100 - lift * 0.2, 40); c.fill();
  c.fillStyle = L ? '#6a6ac8' : '#1d2650'; circ(c, 774 - cam.x * 0.02, 92 - lift * 0.2, 36); c.fill();
  for (const [par, col, base, amp] of [[0.12, L ? '#2a3a7a' : '#10173a', 300, 60], [0.3, L ? '#1d4a5a' : '#0c2a34', 360, 50]]) {
    c.fillStyle = col; c.beginPath(); c.moveTo(0, H);
    for (let x = 0; x <= W + 40; x += 40) { const wx = x + cam.x * par; c.lineTo(x, base - lift * par * 2 - Math.abs(Math.sin(wx * 0.011)) * amp - hash(Math.floor(wx / 40)) * 20); }
    c.lineTo(W, H); c.closePath(); c.fill();
  }
}
function mossGlow() { return lit() ? 1 : 0.15 + Math.sin(T * 2) * 0.05; }

// ---------- Landing ----------
SCENES.moss_landing = {
  island: 'moss', name: 'Lantern Landing', w: 1400, h: 540, ground: 'moss',
  grounds: [[0, 1400, 460]],
  exits: { right: { to: 'moss_village', spawn: { x: 40, y: 860 } } },
  bg: mossSky,
  back(c) {
    const g = mossGlow();
    mushroom(c, 480, 460, 1.2, g); mushroom(c, 860, 460, 0.8, g, '#9b7bff'); mushroom(c, 1100, 460, 1.4, g); mushroom(c, 1300, 460, 0.9, g, '#ff8fd0');
    sign(c, 1220, 460, 'Village →', '#9ad0b0');
    rr(c, 30, 440, 300, 20, 4); fs(c, '#a0623d');
  },
  actors: [
    { name: 'The Kitefish', x: 190, y: 420, w: 200, h: 200, draw: (c, t) => drawKitefish(c, t, 0.9), talk: () => openMap(true) },
    { name: 'Ranger Fern', x: 640, y: 460, draw: npc(LOOK2.fern, 6), talk() {
      if (lit()) return say([['Ranger Fern', 'Look at it glow! I haven’t seen the Hollow this bright since I was a sprout.']]);
      if (!has('jar')) {
        return say([
          ['Ranger Fern', 'Oh! A visitor. Watch your step, it’s darker than a boot in here lately.'],
          ['Ranger Fern', 'Up on Moonwatch Summit there’s the Moon Lantern. Five fireflies live inside it, and their light calls the Moonmoth home.'],
          ['Ranger Fern', 'A storm knocked the lantern over and the fireflies scattered all over the Hollow. No light, no Moonmoth. No Moonmoth, no glow.'],
          ['Ranger Fern', 'Take my jar. Catch all five fireflies and carry them to the summit. It’s east, past the village and over the gorge.'],
          () => { give('jar'); setF('moss_started'); },
          ['Ranger Fern', 'Elder Bramble in the village knows the old ways. Say hi from me.'],
        ]);
      }
      return say([['Ranger Fern', `${flies()} of 5 fireflies so far. They love high branches and dark caves.`]]);
    } },
  ],
};

// ---------- Treetop Village ----------
SCENES.moss_village = {
  island: 'moss', name: 'Treetop Village', w: 2400, h: 900, ground: 'moss',
  grounds: [[0, 2400, 860]],
  plats: [
    { x: 480, y: 770, w: 160, s: 'branch' }, { x: 660, y: 680, w: 160, s: 'branch' }, { x: 480, y: 590, w: 170, s: 'branch' }, { x: 690, y: 500, w: 320, s: 'wood' },
    { x: 1760, y: 560, w: 240, s: 'wood' }, { x: 1300, y: 760, w: 120, s: 'leaf' },
  ],
  ladders: [{ x: 1850, top: 560, bot: 860 }],
  exits: { left: { to: 'moss_landing', spawn: { x: 1360, y: 460 } }, right: { to: 'moss_bridge', spawn: { x: 40, y: 460 } } },
  bg: mossSky,
  back(c) {
    const g = mossGlow();
    // big tree A
    rr(c, 600, 300, 90, 560, 30); fs(c, '#5a4232'); c.fillStyle = '#4a3428'; for (let y = 340; y < 850; y += 40) { rr(c, 615 + hash(y) * 40, y, 14, 26, 6); c.fill(); }
    ell(c, 650, 260, 240, 120); fs(c, '#1f5a4a'); ell(c, 560, 220, 130, 80); fs(c, '#2a6a56'); ell(c, 760, 230, 140, 80); fs(c, '#2a6a56');
    // treehouse
    rr(c, 720, 370, 260, 130, 10); fs(c, '#a0623d');
    c.beginPath(); c.moveTo(700, 376); c.lineTo(850, 300); c.lineTo(1000, 376); c.closePath(); fs(c, '#3fa88a');
    window_(c, 760, 400, 40, 40, lit()); window_(c, 900, 400, 40, 40, lit());
    // lanterns on a string
    c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.moveTo(1000, 380); c.quadraticCurveTo(1150, 460, 1320, 380); c.stroke();
    for (let i = 0; i < 5; i++) { const x = 1030 + i * 64, y = 395 + Math.sin(i / 4 * Math.PI) * 38; circ(c, x, y, 8); fs(c, lit() ? '#ffd25a' : '#4a4a6a', 2); }
    // workshop
    house(c, 1360, 860, 220, 150, '#6a7aa0', '#e8a03a', { windows: 1, door: false, label: 'Wix Fixes Things', labelColor: '#ffe7a0' });
    gearShape(c, 1610, 820, 20, 8, T, '#b7c3d8');
    // tree B
    rr(c, 1880, 420, 70, 440, 24); fs(c, '#5a4232'); ell(c, 1900, 400, 180, 90); fs(c, '#1f5a4a');
    // grotto
    c.fillStyle = '#2e2546'; c.beginPath(); c.moveTo(2080, 860); c.quadraticCurveTo(2100, 640, 2220, 620); c.quadraticCurveTo(2360, 640, 2380, 860); c.closePath(); c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    c.fillStyle = '#0a0614'; c.beginPath(); c.moveTo(2170, 860); c.quadraticCurveTo(2175, 740, 2220, 735); c.quadraticCurveTo(2268, 740, 2272, 860); c.closePath(); c.fill();
    sign(c, 2060, 860, 'Glow Grotto', '#9ad0b0');
    mushroom(c, 260, 860, 1.3, g); mushroom(c, 1150, 860, 1, g, '#9b7bff'); mushroom(c, 1700, 860, 0.9, g, '#ff8fd0'); mushroom(c, 2330, 860, 0.8, g);
  },
  actors: [
    { name: 'Glow Grotto', door: 'moss_grotto', spawn: { x: 130, y: 460 }, x: 2220, y: 860, w: 90, h: 120 },
    { name: 'Elder Bramble', x: 880, y: 500, w: 70, h: 80, portraitScale: 1.1, portraitY: 0.6, draw: (c, t) => drawToad(c, t), talk() {
      if (lit()) return say([['Elder Bramble', 'Hrrrm. The Moonmoth sings again. You have a brave heart, small one.']]);
      return say([
        ['Elder Bramble', 'Hrrrm. A traveler. Fern sent you, I suppose. She worries.'],
        ['Elder Bramble', 'The fireflies hide where it is high, or where it is dark. One teases the gorge. Two dance in the Grotto where the spiders hang.'],
        ['Elder Bramble', 'The rope bridge to Moonwatch Summit snapped in the storm. Young Wix fixes things. Usually.'],
        ['Elder Bramble', `Fireflies so far: ${flies()} of 5. Five lights, one lantern, one moth. Off you hop.`],
      ]);
    } },
    { name: 'Wix', x: 1470, y: 860, draw: npc(LOOK2.wix, 7), talk() {
      if (F('bridge_fixed')) return say([['Wix', 'Bridge holds! Probably. Jump gently. Actually, don’t jump at all.']]);
      if (has('rope')) {
        return say([
          ['Wix', 'Glowvine! That’s the good stuff. Hand it over!'],
          () => { take('rope'); setF('bridge_fixed'); sfx('get'); },
          ['Wix', '*clank* *twang* *knot* *knot* *knot*… DONE. The gorge bridge is fixed. Off you go!'],
        ]);
      }
      return say([
        ['Wix', 'Hi! I’m Wix. I fix things. Unless they’re on fire.'],
        ['Wix', 'The gorge bridge snapped, and normal rope just rots in this damp. I need glowvine. It grows deep in the Glow Grotto, past the goo pits.'],
      ]);
    } },
  ],
  pickups: [flyPickup('f1', 560, 540), flyPickup('f2', 1950, 510)],
};

// ---------- Glow Grotto ----------
SCENES.moss_grotto = {
  island: 'moss', name: 'Glow Grotto', w: 1800, h: 540, ground: 'cave', dark: true,
  grounds: [[0, 500, 460], [640, 1000, 460], [1160, 1800, 460]],
  kill: [[500, 640, 476, '#b6ff6a'], [1000, 1160, 476, '#b6ff6a']],
  plats: [{ x: 1300, y: 370, w: 140, s: 'stone' }, { x: 1480, y: 280, w: 140, s: 'stone' }, { x: 1640, y: 190, w: 160, s: 'stone' }, { x: 760, y: 340, w: 120, s: 'stone' }],
  bg(c) { c.fillStyle = '#120c22'; c.fillRect(0, 0, W, H); },
  back(c) {
    c.fillStyle = '#1e1636'; c.fillRect(0, 0, this.w, 540);
    for (let x = 30; x < this.w; x += 90) stalactite(c, x + hash(x) * 40, 0, 40 + hash(x + 1) * 70, '#3a2f5a');
    for (const [x1, x2] of [[500, 640], [1000, 1160]]) { c.fillStyle = '#7adf4a'; c.fillRect(x1, 476, x2 - x1, 70); c.fillStyle = 'rgba(220,255,160,.6)'; for (let i = 0; i < 4; i++) { circ(c, x1 + 20 + i * 34, 490 + Math.sin(T * 3 + i) * 6, 5); c.fill(); } }
    door(c, 50, 460, 60, 96, '#3a2f5a');
    mushroom(c, 300, 460, 0.7, 1, '#5ee6d0'); mushroom(c, 900, 460, 0.6, 1, '#ff8fd0'); mushroom(c, 1250, 460, 0.8, 1, '#9b7bff');
    if (!S.collected.rope && !has('rope') && !F('bridge_fixed')) {
      c.lineWidth = 5; c.strokeStyle = '#6fe0b8'; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(1690 + i * 20, 0); c.quadraticCurveTo(1700 + i * 20 + Math.sin(T + i) * 10, 90, 1690 + i * 20, 160); c.stroke(); }
    }
  },
  lights: () => [[300, 420, 90], [900, 420, 80], [1250, 410, 100], [570, 470, 70], [1080, 470, 70], [1730, 140, 110]],
  actors: [{ name: 'Exit', door: 'moss_village', spawn: { x: 2220, y: 860 }, x: 80, y: 460, w: 70, h: 100 }],
  pickups: [flyPickup('f3', 570, 360), flyPickup('f4', 820, 290), { key: 'rope', item: 'rope', x: 1730, y: 140 }],
  hazards: () => [dropper(700, 200, 420, 1.4, drawSpider), dropper(940, 180, 410, 1.8, drawSpider, 1), dropper(1400, 120, 330, 1.2, drawSpider, 2), patrol(1180, 1290, 460, 70, drawBeetle, 14)],
};

// ---------- The Gorge ----------
SCENES.moss_bridge = {
  island: 'moss', name: 'Whispering Gorge', w: 2000, h: 540, ground: 'moss',
  grounds: [[0, 700, 460], [1300, 2000, 460]],
  plats: [{ x: 700, y: 460, w: 600, s: 'bridge', cond: () => F('bridge_fixed') }, { x: 210, y: 350, w: 190, s: 'branch' }],
  exits: { left: { to: 'moss_village', spawn: { x: 2360, y: 860 } }, right: { to: 'moss_summit', spawn: { x: 40, y: 460 } } },
  bg: mossSky,
  back(c) {
    c.fillStyle = '#050816'; c.fillRect(700, 470, 600, 100);
    c.fillStyle = 'rgba(160,200,255,.12)'; for (let i = 0; i < 5; i++) { ell(c, 1000 + Math.sin(T * 0.4 + i) * 200, 520 - i * 8, 200, 12); c.fill(); }
    rr(c, 270, 200, 60, 260, 20); fs(c, '#5a4232'); ell(c, 300, 180, 140, 70); fs(c, '#1f5a4a');
    if (!F('bridge_fixed')) { c.strokeStyle = '#c9a26a'; c.lineWidth = 3; c.beginPath(); c.moveTo(700, 420); c.quadraticCurveTo(720, 520, 690, 560); c.moveTo(1300, 420); c.quadraticCurveTo(1280, 520, 1310, 560); c.stroke(); sign(c, 620, 460, 'Bridge out!', '#ffb3a8'); }
    for (const x of [700, 1300]) { rr(c, x - 8, 400, 16, 60, 3); fs(c, '#7a5238'); }
    const g = mossGlow();
    mushroom(c, 100, 460, 1, g); mushroom(c, 1500, 460, 1.1, g, '#9b7bff'); mushroom(c, 1820, 460, 0.8, g, '#ff8fd0');
    sign(c, 1880, 460, 'Summit →', '#9ad0b0');
  },
  pickups: [flyPickup('f5', 300, 300)],
};

// ---------- Moonwatch Summit ----------
SCENES.moss_summit = {
  island: 'moss', name: 'Moonwatch Summit', w: 1200, h: 540, ground: 'stone',
  grounds: [[0, 1200, 460]],
  plats: [{ x: 420, y: 400, w: 120, s: 'stone' }, { x: 560, y: 330, w: 120, s: 'stone' }],
  exits: { left: { to: 'moss_bridge', spawn: { x: 1960, y: 460 } } },
  bg: mossSky,
  back(c) {
    for (const x of [300, 1080]) { rr(c, x - 22, 240, 44, 220, 6); fs(c, '#8f8bb0'); rr(c, x - 30, 228, 60, 16, 4); fs(c, '#a7a3c4'); }
    rr(c, 820, 380, 160, 80, 8); fs(c, '#8f8bb0');
    // lantern
    const L = lit();
    if (L) { const rg = c.createRadialGradient(900, 320, 0, 900, 320, 300); rg.addColorStop(0, 'rgba(250,255,170,.7)'); rg.addColorStop(1, 'rgba(250,255,170,0)'); c.fillStyle = rg; circ(c, 900, 320, 300); c.fill(); }
    rr(c, 860, 290, 80, 90, 14); fs(c, L ? '#fbffb0' : '#3a4a6a');
    if (!L) { c.strokeStyle = '#a8c8ff'; c.lineWidth = 2; c.beginPath(); c.moveTo(875, 300); c.lineTo(895, 330); c.lineTo(880, 350); c.stroke(); }
    c.beginPath(); c.moveTo(850, 292); c.lineTo(900, 250); c.lineTo(950, 292); c.closePath(); fs(c, '#6d6a8c');
    if (L) for (let i = 0; i < 5; i++) { c.save(); c.translate(900 + Math.sin(T * 2 + i * 1.3) * 22, 335 + Math.cos(T * 2.4 + i) * 22); c.scale(0.6, 0.6); drawFirefly(c, T, i); c.restore(); }
  },
  front(c) { if (lit()) { c.save(); c.translate(900 + Math.sin(T * 0.6) * 200, 150 + Math.sin(T * 1.2) * 30); drawMoth(c, T, 0.9); c.restore(); } },
  actors: [
    { name: 'The Moon Lantern', x: 900, y: 380, w: 120, h: 130, talk() {
      if (lit()) return say([[null, 'The lantern hums with warm light.']]);
      if (flies() < 5) return say([[null, `The Moon Lantern is cold and dark. It needs five fireflies. Your jar holds ${flies()}.`]]);
      say([
        [null, 'You open the jar. Five fireflies drift out, circle once, and settle into the lantern.'],
        () => { setF('lantern_lit'); take('jar'); sfx('magic'); confetti(60); },
        [null, 'Light pours down the mountain. Mushrooms bloom blue and pink across the whole Hollow.'],
        [null, 'Then, out of the clouds, something enormous and soft and silver comes gliding home.'],
        ['The Moonmoth', 'Little light-bringer. You called me back. The Hollow will remember your name, {name}.'],
        ['The Moonmoth', 'Take this mark of our thanks.'],
        () => awardStamp('moss'),
      ]);
    } },
    { name: 'The Moonmoth', x: -999, y: 0, cond: () => false, portraitScale: 0.7, portraitY: 0, draw: (c, t) => drawMoth(c, t, 1) },
  ],
};
