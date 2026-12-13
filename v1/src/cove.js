// ============================================================
// ISLAND 1 — TIDEWHISTLE COVE: the clock that holds back the tide
// ============================================================
ISLANDS.cove = {
  name: 'Tidewhistle Cove', tag: 'A harbor town where the tide keeps time.',
  start: 'cove_dock', spawn: { x: 380, y: 460 }, map: { x: 250, y: 330 },
  intro: 'In Tidewhistle Cove the great town clock tells the sea when to come and go. Three days ago it stopped at noon. The tide went out and never came back, and every boat in the harbor is stuck in the mud.',
  stampColor: '#e8524a',
};
const coveFixed = () => F('clock_fixed');
const gearCount = () => ['gearL', 'gearM', 'gearS'].filter(has).length + (F('clock_fixed') ? 3 : 0);

const LOOK = {
  pell: { skin: '#c98d62', hair: 'bald', hairColor: '#ddd', hat: 'cap', hatColor: '#2f5f9a', shirt: '#2f5f9a', pants: '#3a3350', pattern: 'stripe', beard: '#e9e2cf' },
  quill: { skin: '#f2c9a0', hair: 'curly', hairColor: '#7a4a35', hat: 'tophat', hatColor: '#4a3a6a', shirt: '#7a5ac8', pants: '#3a3350', glasses: true },
  juniper: { skin: '#8a5a3c', hair: 'bob', hairColor: '#2a1a14', hat: 'chef', shirt: '#fff3d6', pants: '#e8524a' },
  pip: { skin: '#f6d2b0', hair: 'spiky', hairColor: '#e8a03a', hat: 'none', shirt: '#4fb06a', pants: '#2f5f9a', pattern: 'star' },
  moss: { skin: '#e7b48e', hair: 'long', hairColor: '#cfd2dc', hat: 'beanie', hatColor: '#e8524a', shirt: '#f2c94c', pants: '#3a3350', beard: '#cfd2dc' },
};
function npc(look, seed) { return (c, t, a) => drawAvatar(c, look, { t, facing: a && a.facing || -1, seed }); }

function coveSky(c, sc) {
  const fixed = coveFixed();
  c.fillStyle = vgrad(c, 0, H, ['#7cc8ef', '#bfe6fa', '#f7e9c8']); c.fillRect(0, 0, W, H);
  const lift = (cam.y - ((sc.h || H) - H)) * 0.25;
  c.fillStyle = 'rgba(255,240,180,.5)'; circ(c, 800 - cam.x * 0.02, 90 - lift * 0.2, 70); c.fill();
  c.fillStyle = '#fff2c4'; circ(c, 800 - cam.x * 0.02, 90 - lift * 0.2, 44); c.fill();
  for (let i = 0; i < 6; i++) { const x = ((i * 260 - cam.x * 0.08 + T * 6) % 1500 + 1500) % 1500 - 200; cloud(c, x, 70 + (i % 3) * 40 - lift * 0.2, 0.8 + (i % 2) * 0.4, 'rgba(255,255,255,.9)'); }
  const hz = 330 - lift;
  c.fillStyle = '#7fa8c9'; for (let i = 0; i < 5; i++) { const x = ((i * 420 - cam.x * 0.15) % 2100 + 2100) % 2100 - 300; c.beginPath(); c.ellipse(x, hz, 140, 40, 0, Math.PI, 0); c.fill(); }
  c.fillStyle = fixed ? '#3c9fd0' : '#5b9cc0'; c.fillRect(0, hz, W, H);
  c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 2;
  for (let y = hz + 14; y < H; y += 22) { c.beginPath(); for (let x = -20; x < W + 20; x += 40) { const xx = x - ((cam.x * 0.3 + T * 10) % 40); c.moveTo(xx, y); c.quadraticCurveTo(xx + 10, y - 4, xx + 20, y); } c.stroke(); }
}
function interiorWall(c, x, w, gy, h, col, trim) {
  c.fillStyle = col; c.fillRect(x, gy - h, w, h);
  c.fillStyle = shade(col, -0.06); for (let xx = x; xx < x + w; xx += 48) c.fillRect(xx, gy - h, 20, h);
  c.fillStyle = trim; c.fillRect(x, gy - 40, w, 40); c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, gy - 40); c.lineTo(x + w, gy - 40); c.stroke();
}

// ---------- Harbor Dock ----------
SCENES.cove_dock = {
  island: 'cove', name: 'Harbor Dock', w: 1500, h: 540, ground: 'dock',
  grounds: [[0, 1500, 460]],
  exits: { right: { to: 'cove_town', spawn: { x: 40, y: 460 } } },
  bg: coveSky,
  back(c) {
    const fixed = coveFixed();
    // water / mud under the dock
    c.fillStyle = fixed ? '#3c9fd0' : '#8a7a5a'; c.fillRect(0, 466, this.w, 120);
    if (!fixed) { c.fillStyle = '#6e6046'; for (let x = 0; x < this.w; x += 70) { ell(c, x + hash(x) * 40, 500, 30, 6); c.fill(); } }
    // boats
    boat(c, 980, fixed ? 410 : 448, '#e8524a', fixed ? Math.sin(T) * 0.04 : -0.16);
    boat(c, 1260, fixed ? 414 : 452, '#62c6c9', fixed ? Math.sin(T + 1) * 0.04 : 0.14);
    // pilings
    for (let x = 30; x < this.w; x += 120) { rr(c, x, 450, 16, 120, 3); fs(c, '#7a4527'); }
    barrel(c, 720, 460); barrel(c, 756, 460); crate(c, 800, 460, 44);
    sign(c, 1400, 460, 'Town →');
  },
  plats: [{ x: 798, y: 416, w: 48, s: 'wood' }],
  actors: [
    { name: 'The Kitefish', x: 190, y: 420, w: 200, h: 200, draw: (c, t) => drawKitefish(c, t, 0.9), talk: () => openMap(true), hint: 'Fly' },
    { name: 'Harbormaster Pell', x: 560, y: 460, look: LOOK.pell, draw: npc(LOOK.pell, 1), talk() {
      if (coveFixed()) return say([['Harbormaster Pell', 'Listen to that! Water slapping the hulls again. Best sound in the world.'], ['Harbormaster Pell', 'Go see Mayor Quill in town. She owes you a stamp, and a parade.']]);
      if (!F('cove_started')) {
        return say([
          ['Harbormaster Pell', 'Ahoy, sky-sailor! Careful on those planks, they’re dry as toast.'],
          ['Harbormaster Pell', 'Here in Tidewhistle, the town clock rings the tide in and out. Always has.'],
          ['Harbormaster Pell', 'Three days back it stopped dead at noon. No ringing, no tide. Every boat’s sitting in the mud.'],
          ['me', 'How do we get it going again?'],
          ['Harbormaster Pell', 'Clocksmith says three brass gears are missing: a big one, a middle one, a little one. Things that shine tend to wander off in this town.'],
          ['Harbormaster Pell', 'Ask around. Mayor Quill is up in town by the clocktower.'],
          () => setF('cove_started'),
        ]);
      }
      const n = gearCount();
      return say([['Harbormaster Pell', n === 3 ? 'All three gears! Off to the clocktower with you!' : `You’ve found ${n} of 3 gears. The baker, the lighthouse, the tide pools… shiny things end up in odd places.`]]);
    } },
  ],
};

// ---------- Town Square ----------
SCENES.cove_town = {
  island: 'cove', name: 'Tidewhistle Town', w: 2300, h: 540, ground: 'cobble',
  grounds: [[0, 2300, 460]],
  exits: { left: { to: 'cove_dock', spawn: { x: 1460, y: 460 } }, right: { to: 'cove_cliffs', spawn: { x: 40, y: 860 } } },
  bg: coveSky,
  plats: [{ x: 230, y: 330, w: 320, s: 'awning' }, { x: 680, y: 418, w: 44, s: 'wood' }, { x: 1580, y: 340, w: 200, s: 'awning' }],
  back(c) {
    house(c, 240, 460, 300, 200, '#ffd8a8', '#c0504a', { door: true, windows: 2, label: 'Juniper’s Bakery', chimney: true });
    crate(c, 680, 460, 42);
    house(c, 760, 460, 200, 160, '#bfe0d8', '#4a7bd8', { windows: 2 });
    // clocktower
    const cx = 1300, gy = 460;
    rr(c, cx - 140, gy - 380, 280, 380, 6); fs(c, '#e7d6b8');
    c.save(); rr(c, cx - 140, gy - 380, 280, 380, 6); c.clip(); c.strokeStyle = 'rgba(34,28,53,.12)'; c.lineWidth = 2; for (let y = gy - 380; y < gy; y += 24) for (let x = cx - 140 + ((y / 24) % 2) * 24; x < cx + 140; x += 48) { c.strokeRect(x, y, 48, 24); } c.restore();
    c.beginPath(); c.moveTo(cx - 160, gy - 374); c.lineTo(cx, gy - 500); c.lineTo(cx + 160, gy - 374); c.closePath(); fs(c, '#3a7f8a');
    circ(c, cx, gy - 290, 74); fs(c, '#fff8ea', 4);
    for (let i = 0; i < 12; i++) { const a = i * TAU / 12; c.fillStyle = INK; circ(c, cx + Math.cos(a) * 60, gy - 290 + Math.sin(a) * 60, i % 3 ? 2.5 : 5); c.fill(); }
    const fixed = coveFixed();
    const mA = fixed ? T * 0.6 : 0, hA = fixed ? T * 0.05 : 0;
    c.lineCap = 'round';
    c.lineWidth = 6; c.strokeStyle = INK; c.beginPath(); c.moveTo(cx, gy - 290); c.lineTo(cx + Math.sin(hA) * 36, gy - 290 - Math.cos(hA) * 36); c.stroke();
    c.lineWidth = 4; c.beginPath(); c.moveTo(cx, gy - 290); c.lineTo(cx + Math.sin(mA) * 54, gy - 290 - Math.cos(mA) * 54); c.stroke();
    circ(c, cx, gy - 290, 6); fs(c, '#e0b04e', 2);
    door(c, cx - 34, gy, 68, 110, '#6a3a5a');
    c.font = '700 16px Sniglet, Nunito, sans-serif'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText(fixed ? 'TICK · TOCK' : 'STOPPED AT NOON', cx, gy - 190);
    lampPost(c, 1050, 460, false); lampPost(c, 1550, 460, false);
    house(c, 1580, 460, 200, 180, '#f7c5d0', '#7a5ac8', { windows: 2 });
    // fountain
    ell(c, 1950, 452, 90, 18); fs(c, '#c9bfa9'); rr(c, 1940, 380, 20, 72, 4); fs(c, '#c9bfa9');
    ell(c, 1950, 380, 40, 10); fs(c, '#c9bfa9');
    c.fillStyle = fixed ? '#7fd6ff' : 'rgba(127,214,255,.0)'; if (fixed) { for (let i = 0; i < 6; i++) { circ(c, 1950 + Math.sin(T * 3 + i) * 30, 400 + ((T * 60 + i * 12) % 50), 3); c.fill(); } }
    fence(c, 2100, 2280, 460);
    if (fixed) { c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(240, 220); c.quadraticCurveTo(700, 300, 1160, 160); c.stroke(); for (let i = 0; i < 14; i++) { const x = 260 + i * 64, y = 226 + Math.sin(i / 13 * Math.PI) * 50 - i * 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 12, y + 22); c.lineTo(x + 24, y); fs(c, ['#e8524a', '#ffd25a', '#62c6c9', '#7a5ac8'][i % 4], 1.5); } }
  },
  actors: [
    { name: 'Bakery', door: 'cove_bakery', spawn: { x: 130, y: 460 }, x: 390, y: 460, w: 70, h: 110 },
    { name: 'Clocktower', door: 'cove_clock', spawn: { x: 120, y: 1460 }, x: 1300, y: 460, w: 80, h: 120 },
    { name: 'Mayor Quill', x: 980, y: 460, draw: npc(LOOK.quill, 2), talk() {
      if (coveFixed() && !S.stamps.includes('cove')) {
        return say([['Mayor Quill', 'You did it! The tide’s back, the boats are floating, and my bunting is finally up!'], ['Mayor Quill', 'On behalf of every soggy sailor in Tidewhistle Cove, please accept our island stamp.'], () => awardStamp('cove')]);
      }
      if (coveFixed()) return say([['Mayor Quill', 'Our clock will tick for a hundred years. Come back any time, {name}!']]);
      if (!F('cove_started')) return say([['Mayor Quill', 'Welcome to Tidewhistle! Mind the mood, we’re having a bit of a tide crisis. Harbormaster Pell at the dock can explain.']]);
      return say([
        ['Mayor Quill', 'Our clock is missing three brass gears. Without them, the tide will never come back in.'],
        ['Mayor Quill', 'Juniper the baker borrows everything shiny for her kitchen. Old Moss keeps the lighthouse past the cliffs. And the tide pools have a… monarch.'],
        ['Mayor Quill', `You have ${gearCount()} of 3. When you have all three, climb the clocktower and fit them into the works.`],
      ]);
    } },
    { name: 'Pip', x: 2100, y: 460, draw: npc(LOOK.pip, 3), talk() {
      const l = [
        ['Pip', 'Psst. Know what’s down the path past the cliffs? The CRAB KING.'],
        ['Pip', 'He collects shiny things and sweet things. Mostly sweet things. He told me so. Kind of. He snipped at me.'],
      ];
      if (coveFixed()) l.splice(0, 2, ['Pip', 'The fountain works again! I’m going to throw a coin in and wish for more crabs.']);
      say(l);
    } },
  ],
};

// ---------- Bakery ----------
SCENES.cove_bakery = {
  island: 'cove', name: 'Juniper’s Bakery', w: 960, h: 540, ground: 'floor',
  grounds: [[0, 960, 460]],
  plats: [{ x: 300, y: 330, w: 140, s: 'shelf' }, { x: 120, y: 240, w: 140, s: 'shelf' }],
  bg(c) { c.fillStyle = '#3a2a2a'; c.fillRect(0, 0, W, H); },
  back(c) {
    interiorWall(c, 0, 960, 460, 460, '#ffe1b8', '#d98f5a');
    door(c, 100, 460, 60, 100, '#7a4a35');
    // oven
    rr(c, 760, 220, 180, 240, 30); fs(c, '#c0504a'); rr(c, 790, 320, 120, 90, 45); fs(c, '#3a1a14');
    c.fillStyle = `rgba(255,${150 + Math.sin(T * 8) * 40 | 0},60,.8)`; ell(c, 850, 380, 40, 18); c.fill();
    // shelves of bread
    for (const [x, y] of [[300, 330], [120, 240]]) for (let i = 0; i < 3; i++) { ell(c, x + 26 + i * 44, y - 12, 18, 12); fs(c, ['#e9a45a', '#d98f5a', '#f2c27a'][i], 2); }
    // counter
    rr(c, 480, 380, 240, 80, 6); fs(c, '#a0623d'); rr(c, 470, 370, 260, 16, 4); fs(c, '#e9d2a8');
    c.font = '700 22px Sniglet, Nunito, sans-serif'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText('Fresh Today: Kelp Loaf · Tide Tarts', 480, 120);
    if (!F('baker_traded')) gearShape(c, 520, 362, 14, 10, 0, '#e0b04e');
  },
  actors: [
    { name: 'Exit', door: 'cove_town', spawn: { x: 390, y: 460 }, x: 130, y: 460, w: 70, h: 100 },
    { name: 'Juniper', x: 610, y: 380, draw: npc(LOOK.juniper, 4), talk() {
      if (F('baker_traded')) return say([['Juniper', 'How’s that honey bun? Crabs go absolutely silly for them, you know.']]);
      if (has('honey')) {
        return say([
          ['Juniper', 'Is that… wild cliff honey? Oh, you angel.'],
          ['Juniper', 'The gear? Sure, that big brass wheel was holding my pie crusts flat. Didn’t know it belonged to the clock!'],
          () => { take('honey'); give('gearL'); },
          ['Juniper', 'And here, a honey bun, fresh out of the oven. Take it for the road.'],
          () => { give('bun'); setF('baker_traded'); },
        ]);
      }
      return say([
        ['Juniper', 'Welcome in! Mind the flour.'],
        ['me', 'Is that a clock gear on your counter?'],
        ['Juniper', 'This? Best pie weight I ever found. Rolled right down the hill and into my shop!'],
        ['Juniper', 'Tell you what. I’m out of wild honey, and the cliff hives past town make the best in the world. Bring me a jar and the gear is yours.'],
      ]);
    } },
  ],
};

// ---------- Sea Cliffs ----------
SCENES.cove_cliffs = {
  island: 'cove', name: 'Sea Cliffs', w: 1900, h: 900, ground: 'sand',
  grounds: [[0, 1320, 860], [1320, 1900, 360, 'rockcliff']],
  walls: [{ x1: 1320, x2: 1900, top: 360 }],
  plats: [
    { x: 720, y: 780, w: 140, s: 'rock' }, { x: 900, y: 700, w: 140, s: 'rock' }, { x: 1100, y: 620, w: 140, s: 'rock' },
    { x: 920, y: 530, w: 140, s: 'rock' }, { x: 1120, y: 440, w: 140, s: 'rock' }, { x: 680, y: 450, w: 150, s: 'rock' },
  ],
  exits: { left: { to: 'cove_town', spawn: { x: 2260, y: 460 } } },
  bg: coveSky,
  back(c) {
    // cliff face
    c.fillStyle = '#9a8f86'; c.beginPath(); c.moveTo(600, 860); c.lineTo(700, 520); c.lineTo(900, 400); c.lineTo(1320, 340); c.lineTo(1320, 860); c.closePath(); c.fill();
    c.fillStyle = 'rgba(0,0,0,.08)'; for (let i = 0; i < 20; i++) { ell(c, 700 + hash(i) * 600, 450 + hash(i + 9) * 380, 30, 8); c.fill(); }
    palm(c, 180, 860, 170, T); palm(c, 420, 860, 140, T + 1);
    rock(c, 280, 860, 70, 40);
    sign(c, 520, 860, 'Tide Pools ↓');
    // hive tree
    c.lineWidth = 10; c.strokeStyle = INK; c.beginPath(); c.moveTo(700, 450); c.quadraticCurveTo(690, 380, 740, 330); c.stroke(); c.lineWidth = 6; c.strokeStyle = '#8a6040'; c.stroke();
    ell(c, 760, 330, 50, 30); fs(c, '#4fb06a');
    if (!S.collected.honey) { ell(c, 760, 370, 16, 20); fs(c, '#ffc93a'); c.strokeStyle = INK; c.lineWidth = 1.5; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(746, 370 + i * 6); c.lineTo(774, 370 + i * 6); c.stroke(); } }
    // lighthouse
    const lx = 1560, gy = 360;
    c.beginPath(); c.moveTo(lx - 60, gy); c.lineTo(lx - 40, gy - 300); c.lineTo(lx + 40, gy - 300); c.lineTo(lx + 60, gy); c.closePath(); fs(c, '#fff');
    c.save(); c.beginPath(); c.moveTo(lx - 60, gy); c.lineTo(lx - 40, gy - 300); c.lineTo(lx + 40, gy - 300); c.lineTo(lx + 60, gy); c.closePath(); c.clip(); c.fillStyle = '#e8524a'; for (let y = gy - 300; y < gy; y += 80) c.fillRect(lx - 70, y + 40, 140, 40); c.restore();
    c.beginPath(); c.moveTo(lx - 60, gy); c.lineTo(lx - 40, gy - 300); c.lineTo(lx + 40, gy - 300); c.lineTo(lx + 60, gy); c.closePath(); fs(c, null);
    rr(c, lx - 50, gy - 316, 100, 16, 4); fs(c, '#3a3350'); rr(c, lx - 30, gy - 370, 60, 54, 6); fs(c, '#ffe7a0');
    c.beginPath(); c.moveTo(lx - 38, gy - 370); c.lineTo(lx, gy - 400); c.lineTo(lx + 38, gy - 370); c.closePath(); fs(c, '#3a3350');
    const rg = c.createRadialGradient(lx, gy - 343, 0, lx, gy - 343, 120); rg.addColorStop(0, 'rgba(255,240,170,.35)'); rg.addColorStop(1, 'rgba(255,240,170,0)'); c.fillStyle = rg; circ(c, lx, gy - 343, 120); c.fill();
    door(c, lx - 24, gy, 48, 74, '#3a3350');
    fence(c, 1700, 1880, 360);
  },
  actors: [
    { name: 'Tide Pools', door: 'cove_pools', spawn: { x: 120, y: 460 }, x: 520, y: 860, w: 70, h: 90 },
    { name: 'Lighthouse', door: 'cove_light', spawn: { x: 140, y: 1360 }, x: 1560, y: 360, w: 60, h: 80 },
  ],
  pickups: [{ key: 'honey', item: 'honey', x: 760, y: 410 }],
  hazards: () => [flyer(760, 400, 90, 30, 1.6, drawBee, 12), flyer(740, 330, 70, 30, 1.9, drawBee, 12, 2)],
};

// ---------- Tide Pools ----------
SCENES.cove_pools = {
  island: 'cove', name: 'Tide Pools', w: 1600, h: 540, ground: 'sand',
  grounds: [[0, 1600, 460]],
  plats: [{ x: 520, y: 380, w: 120, s: 'rock' }, { x: 960, y: 370, w: 130, s: 'rock' }],
  bg: coveSky,
  mid(c) {
    for (const [x, w] of [[360, 120], [760, 160], [1160, 90]]) { ell(c, x, 474, w / 2, 9); fs(c, '#5ab8e0', 2); c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, x - 10, 472, w / 6, 2); c.fill(); }
    for (let i = 0; i < 8; i++) { c.fillStyle = ['#ff9fb8', '#ffd25a', '#9b7bff'][i % 3]; star(c, 200 + i * 170 + hash(i) * 40, 492 + hash(i * 3) * 30, 9, 4); c.fill(); }
  },
  back(c) {
    rock(c, 1250, 460, 220, 70, '#8d8aa8');
    door(c, 50, 460, 56, 90, '#8a6040'); sign(c, 160, 460, '↑ Cliffs');
    // treasure heap
    if (!F('crab_traded')) { gearShape(c, 1420, 400, 14, 8, T * 0.3, '#d9a440'); }
    c.fillStyle = '#ffd25a'; for (let i = 0; i < 9; i++) { circ(c, 1390 + hash(i) * 80, 420 + hash(i + 3) * 18, 5); fs(c, '#ffd25a', 1.5); }
  },
  actors: [
    { name: 'Path to the cliffs', door: 'cove_cliffs', spawn: { x: 520, y: 860 }, x: 78, y: 460, w: 70, h: 90 },
    { name: 'The Crab King', x: 1330, y: 400, w: 110, h: 100, portraitScale: 0.9, draw: (c, t) => drawCrab(c, t, 2, '#ef6a4a', true), talk() {
      if (F('crab_traded')) return say([['The Crab King', 'Mmmf. Sticky. Glorious. You may continue to exist near my pools.']]);
      if (has('bun')) {
        return say([
          ['The Crab King', 'SNIP. What is that smell. Is that… a honey bun?'],
          ['me', 'It could be yours. For the gear.'],
          ['The Crab King', 'The shiny wheel? My beautiful shiny wheel?'],
          ['The Crab King', '…Fine. FINE. A king must eat.'],
          () => { take('bun'); give('gearM'); setF('crab_traded'); },
        ]);
      }
      return say([
        ['The Crab King', 'HALT. You stand before His Clawjesty, King of All Pools Large and Small.'],
        ['me', 'Is that a clock gear in your treasure pile?'],
        ['The Crab King', 'It is MY gear now. It sparkles. I admire it every morning.'],
        ['The Crab King', 'Though… a king does get peckish. Something sweet might soften my royal heart.'],
      ]);
    } },
  ],
  hazards: () => [patrol(260, 480, 460, 90, (c, t) => drawCrab(c, t, 0.8), 14), patrol(640, 900, 460, 120, (c, t) => drawCrab(c, t, 0.8, '#f08a3a'), 14), patrol(1060, 1180, 460, 80, (c, t) => drawCrab(c, t, 0.8), 14)],
};

// ---------- Lighthouse (vertical climb) ----------
const LIGHT_PLATS = [];
[1260, 1160, 1060, 960, 860, 760, 660, 560, 460, 360, 260].forEach((y, i) => LIGHT_PLATS.push(i % 2 === 0 ? { x: 520, y, w: 220, s: 'wood' } : { x: 220, y, w: 220, s: 'wood' }));
LIGHT_PLATS.push({ x: 300, y: 160, w: 360, s: 'wood' });
SCENES.cove_light = {
  island: 'cove', name: 'Lighthouse', w: 960, h: 1400, ground: 'floor',
  grounds: [[0, 960, 1360]],
  plats: LIGHT_PLATS,
  bg(c) { c.fillStyle = '#2b3a5a'; c.fillRect(0, 0, W, H); },
  back(c) {
    c.fillStyle = '#e9e0cc'; c.fillRect(140, 0, 680, 1400);
    c.fillStyle = 'rgba(232,82,74,.15)'; for (let y = 0; y < 1400; y += 200) c.fillRect(140, y, 680, 100);
    c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(140, -10, 680, 1420);
    for (let y = 200; y < 1300; y += 300) window_(c, 460, y, 40, 50, false);
    // lamp
    const rg = c.createRadialGradient(480, 100, 0, 480, 100, 240); rg.addColorStop(0, 'rgba(255,240,170,.8)'); rg.addColorStop(1, 'rgba(255,240,170,0)'); c.fillStyle = rg; circ(c, 480, 100, 240); c.fill();
    rr(c, 440, 70, 80, 90, 16); fs(c, '#ffe7a0');
    door(c, 110, 1360, 60, 96, '#3a3350');
    // nest
    ell(c, 600, 160, 40, 12); fs(c, '#b98352');
  },
  actors: [
    { name: 'Exit', door: 'cove_cliffs', spawn: { x: 1560, y: 360 }, x: 140, y: 1360, w: 70, h: 100 },
    { name: 'Old Moss', x: 380, y: 1360, draw: npc(LOOK.moss, 5), talk() {
      if (has('gearS') || coveFixed()) return say([['Old Moss', 'Ha! Snatched it right from the gulls. Mind the stairs on the way down.']]);
      return say([
        ['Old Moss', 'Visitors! Don’t get many. The gulls don’t count, they never knock.'],
        ['Old Moss', 'A little brass gear, you say? Something shiny went up past me last week, in a gull’s beak. Nest is right by the lamp.'],
        ['Old Moss', 'Eleven landings up. The gulls dive at anyone near their nest, so time your jumps.'],
      ]);
    } },
  ],
  pickups: [{ key: 'gearS', item: 'gearS', x: 610, y: 120 }],
  hazards: () => [flyer(480, 1000, 300, 20, 0.9, drawGull, 18), flyer(480, 700, 320, 30, 1.2, drawGull, 18, 1.5), flyer(480, 400, 300, 20, 1.0, drawGull, 18, 3)],
};

// ---------- Clocktower (vertical climb) ----------
SCENES.cove_clock = {
  island: 'cove', name: 'Inside the Clocktower', w: 960, h: 1500, ground: 'brass',
  grounds: [[0, 960, 1460]],
  plats: [
    { x: 180, y: 1360, w: 220, s: 'brass' }, { x: 520, y: 1260, w: 160, s: 'brass', move: { ax: 110, spd: 1.1 } }, { x: 660, y: 1160, w: 220, s: 'brass' },
    { x: 380, y: 1060, w: 200, s: 'brass' }, { x: 100, y: 960, w: 220, s: 'brass' }, { x: 420, y: 860, w: 160, s: 'brass', move: { ax: 120, spd: 1.3, ph: 1 } },
    { x: 700, y: 760, w: 200, s: 'brass' }, { x: 420, y: 660, w: 180, s: 'brass' }, { x: 140, y: 560, w: 220, s: 'brass' },
    { x: 420, y: 460, w: 140, s: 'brass', move: { ax: 130, spd: 1.2, ph: 2 } }, { x: 700, y: 360, w: 180, s: 'brass' }, { x: 440, y: 260, w: 200, s: 'brass' },
    { x: 240, y: 180, w: 480, s: 'brass' },
  ],
  bg(c) { c.fillStyle = '#2a2140'; c.fillRect(0, 0, W, H); },
  back(c) {
    c.fillStyle = '#3a2f55'; c.fillRect(0, 0, 960, 1500);
    const spin = coveFixed() ? T : 0;
    gearShape(c, 160, 1180, 90, 14, spin * 0.4, '#4a3d6a'); gearShape(c, 820, 900, 120, 18, -spin * 0.3, '#4a3d6a');
    gearShape(c, 200, 420, 70, 12, spin * 0.5, '#4a3d6a'); gearShape(c, 800, 200, 60, 10, -spin * 0.6, '#4a3d6a');
    // back of clock face
    circ(c, 480, 80, 150); fs(c, 'rgba(255,248,234,.25)', 3, '#6a5a8a');
    door(c, 90, 1460, 60, 96, '#6a3a5a');
    // mechanism
    rr(c, 360, 70, 240, 110, 12); fs(c, '#6a4a3a');
    const slots = [['gearL', 410, 18], ['gearM', 480, 15], ['gearS', 545, 11]];
    for (const [id, x, r] of slots) {
      if (coveFixed()) gearShape(c, x, 125, r, 9, T * (r === 15 ? -2 : 2) * (20 / r), '#e0b04e');
      else { circ(c, x, 125, r + 4); c.setLineDash([4, 4]); c.lineWidth = 2; c.strokeStyle = '#ffd25a'; c.stroke(); c.setLineDash([]); }
    }
  },
  actors: [
    { name: 'Exit', door: 'cove_town', spawn: { x: 1300, y: 460 }, x: 120, y: 1460, w: 70, h: 100 },
    { name: 'Clockworks', x: 480, y: 180, w: 240, h: 120, talk() {
      if (coveFixed()) return say([[null, 'The gears whir happily. Tick. Tock. Tick.']]);
      const n = gearCount();
      if (n < 3) return say([[null, `Three empty gear slots: big, middle and little. You have ${n} of the 3 gears.`]]);
      say([
        [null, 'You fit the big gear… the middle gear… and the little gear with a satisfying click.'],
        () => { ['gearL', 'gearM', 'gearS'].forEach(take); setF('clock_fixed'); sfx('bong'); confetti(90); },
        [null, 'BONG. BONG. BONG. The whole tower shudders as the clock springs back to life.'],
        [null, 'Far below, you hear a rushing roar. The tide is coming home.'],
        ['me', 'I should tell Mayor Quill!'],
      ]);
    } },
  ],
  hazards: () => [pendulum(250, 340, 180, 0.9, 1.6), pendulum(800, 600, 120, 1.0, 2.0, 1), pendulum(480, 900, 120, 1.0, 1.7, 2)],
};
