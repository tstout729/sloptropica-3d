// ============================================================
// ISLAND 3 — FROSTGEAR PEAK: the weather engine and the snow imp
// ============================================================
ISLANDS.frost = {
  name: 'Frostgear Peak', tag: 'A mountain with a weather machine on top.',
  start: 'frost_base', spawn: { x: 380, y: 460 }, map: { x: 760, y: 360 },
  intro: 'Frostgear Peak is home to Nimbus, a weather engine that keeps the islands’ skies in order. A mischievous snow imp named Flurry pried out its tuning crystal, and now Nimbus is spitting a blizzard that won’t quit.',
  stampColor: '#4a7bd8',
};
const fixedFrost = () => F('machine_fixed');
const LOOK3 = {
  vane: { skin: '#f2c9a0', hair: 'bob', hairColor: '#e8e8f0', hat: 'goggles', shirt: '#fff', pants: '#4a7bd8', glasses: true, scarf: '#9b7bff' },
  bo: { skin: '#6a4a32', hair: 'curly', hairColor: '#1a120e', hat: 'beanie', hatColor: '#e8524a', shirt: '#4fb06a', pants: '#3a3350', pattern: 'stripe', beard: '#1a120e' },
};

function frostSky(c, sc) {
  const ok = fixedFrost();
  c.fillStyle = vgrad(c, 0, H, ok ? ['#5fb4f0', '#a8dcff', '#e9f6ff'] : ['#8a96b0', '#b9c3d6', '#dfe5ef']); c.fillRect(0, 0, W, H);
  if (ok) { c.fillStyle = '#fff6c8'; circ(c, 160 - cam.x * 0.02, 90, 46); c.fill(); }
  for (const [par, col, base, amp] of [[0.1, ok ? '#9fb8e0' : '#a3abc2', 300, 160], [0.25, ok ? '#c8daf5' : '#c3c9d8', 380, 110]]) {
    c.fillStyle = col; c.beginPath(); c.moveTo(0, H);
    for (let x = 0; x <= W + 60; x += 60) { const wx = x + cam.x * par; c.lineTo(x, base - Math.abs(((wx / 300) % 2) - 1) * amp - hash(Math.floor(wx / 300)) * 40); }
    c.lineTo(W, H); c.closePath(); c.fill();
  }
}
function snowfall(c) {
  const heavy = !fixedFrost();
  const n = heavy ? 140 : 30;
  c.fillStyle = 'rgba(255,255,255,.9)';
  for (let i = 0; i < n; i++) {
    const sp = 40 + hash(i) * 80, drift = heavy ? 120 : 10;
    const x = ((hash(i + 7) * 1200 + T * drift + Math.sin(T + i) * 20 - cam.x * 0.5) % 1000 + 1000) % 1000 - 20;
    const y = ((hash(i + 3) * 700 + T * sp * (heavy ? 2.2 : 0.6)) % 600) - 30;
    circ(c, x, y, 1.5 + hash(i + 1) * 2.5); c.fill();
  }
}

// ---------- Base Camp ----------
SCENES.frost_base = {
  island: 'frost', name: 'Base Camp', w: 1600, h: 540, ground: 'snow',
  grounds: [[0, 1600, 460]],
  exits: { right: { to: 'frost_pass', spawn: { x: 40, y: 460 } } },
  bg: frostSky, fx: snowfall,
  back(c) {
    pine(c, 420, 460, 160, true); pine(c, 1380, 460, 200, true); pine(c, 1500, 460, 140, true);
    house(c, 880, 460, 360, 190, '#b0594a', '#f3f6ff', { door: true, windows: 2, lit: true, chimney: true, label: 'The Toasty Mitten', labelColor: '#ffe7a0' });
    for (let i = 0; i < 4; i++) { c.fillStyle = `rgba(200,200,210,${0.5 - i * 0.1})`; circ(c, 1140 + Math.sin(T + i) * 8, 220 - i * 26 - (T * 20 % 26), 12 + i * 4); c.fill(); }
    sign(c, 1560, 460, 'Pass →', '#cfe0ff');
    rr(c, 30, 440, 300, 20, 4); fs(c, '#a0623d');
  },
  actors: [
    { name: 'The Kitefish', x: 190, y: 420, w: 200, h: 200, draw: (c, t) => drawKitefish(c, t, 0.9), talk: () => openMap(true) },
    { name: 'The Toasty Mitten', door: 'frost_lodge', spawn: { x: 140, y: 460 }, x: 1060, y: 460, w: 70, h: 110 },
    { name: 'Professor Vane', x: 620, y: 460, draw: npc(LOOK3.vane, 8), talk() {
      if (fixedFrost()) return say([['Professor Vane', 'Blue skies! Nimbus is purring, and Flurry has signed up for scheduled snow days. Remarkable work.']]);
      if (!F('frost_started')) {
        return say([
          ['Professor Vane', 'A visitor! In THIS weather? Splendid. Come closer, I can’t hear over the wind.'],
          ['Professor Vane', 'I built Nimbus, the weather engine at the top of the peak. It keeps the skies sensible for every island around here.'],
          ['Professor Vane', 'Then a snow imp called Flurry popped out its tuning crystal and now it’s blizzard, blizzard, blizzard.'],
          ['Professor Vane', 'Head up the pass to the station. Mind the yeti. He’s harmless, just very, very large.'],
          () => setF('frost_started'),
        ]);
      }
      return say([['Professor Vane', 'Flurry was last seen on the station roof. The roof hatch needs a keycard, and I dropped mine in the ice cave. Long story. Penguins were involved.']]);
    } },
  ],
};

// ---------- Lodge ----------
SCENES.frost_lodge = {
  island: 'frost', name: 'The Toasty Mitten', w: 960, h: 540, ground: 'floor',
  grounds: [[0, 960, 460]],
  plats: [{ x: 340, y: 340, w: 140, s: 'shelf' }],
  bg(c) { c.fillStyle = '#3a2420'; c.fillRect(0, 0, W, H); },
  back(c) {
    interiorWall(c, 0, 960, 460, 460, '#c98a5a', '#7a4527');
    door(c, 110, 460, 60, 100, '#5a3a2a');
    rr(c, 740, 240, 190, 220, 10); fs(c, '#8d8aa8'); rr(c, 775, 330, 120, 130, 50); fs(c, '#2a1a14');
    for (let i = 0; i < 3; i++) { c.fillStyle = ['#ff8a3a', '#ffd25a', '#ff5a3a'][i]; c.beginPath(); c.moveTo(800 + i * 30, 460); c.quadraticCurveTo(810 + i * 30 + Math.sin(T * 9 + i) * 6, 380 - i * 8, 830 + i * 30, 460); c.fill(); }
    for (let i = 0; i < 3; i++) { rr(c, 350 + i * 44, 300, 30, 40, 4); fs(c, ['#e8524a', '#62c6c9', '#ffd25a'][i], 2); }
    rr(c, 480, 380, 220, 80, 6); fs(c, '#7a4527'); rr(c, 470, 370, 240, 16, 4); fs(c, '#e9d2a8');
    c.font = '700 22px Sniglet, Nunito, sans-serif'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText('Cocoa · Soup · Sock Drying', 480, 120);
    window_(c, 260, 160, 70, 70, false);
  },
  actors: [
    { name: 'Exit', door: 'frost_base', spawn: { x: 1060, y: 460 }, x: 140, y: 460, w: 70, h: 100 },
    { name: 'Bo', x: 600, y: 380, draw: npc(LOOK3.bo, 9), talk() {
      if (F('yeti_moved')) return say([['Bo', 'Grum came by for a refill. He tips in snowballs. I’m keeping them in the freezer.']]);
      if (has('cocoa')) return say([['Bo', 'Get going while it’s hot! Grum hates lukewarm cocoa. Says it’s “sad soup.”']]);
      return say([
        ['Bo', 'Get in, get in, shut the door! Sit by the fire.'],
        ['me', 'I’m trying to get up the pass, but there’s a yeti in the way.'],
        ['Bo', 'Ah, Grum. Sweet fellow. When he gets too cold he just plops down and won’t budge.'],
        ['Bo', 'Here, one hot cocoa, extra marshmallows. Nothing warms a yeti faster.'],
        () => give('cocoa'),
      ]);
    } },
  ],
};

// ---------- Icy Pass ----------
SCENES.frost_pass = {
  island: 'frost', name: 'Icy Pass', w: 2000, h: 540, ground: 'snow',
  grounds: [[0, 2000, 460]],
  plats: [{ x: 1200, y: 370, w: 140, s: 'ice' }, { x: 1380, y: 290, w: 120, s: 'ice' }],
  walls: [{ x1: 950, x2: 1050, top: -2000, cond: () => !F('yeti_moved'), onBump: () => toast('Grum is sitting right in the path.') }],
  exits: { left: { to: 'frost_base', spawn: { x: 1560, y: 460 } }, right: { to: 'frost_station', spawn: { x: 40, y: 460 } } },
  bg: frostSky, fx: snowfall,
  back(c) {
    pine(c, 200, 460, 170, true); pine(c, 600, 460, 140, true); pine(c, 1900, 460, 180, true);
    // rock arch with icicles
    c.fillStyle = '#8ea7d2'; c.beginPath(); c.moveTo(1120, 0); c.lineTo(1560, 0); c.lineTo(1560, 120); c.quadraticCurveTo(1340, 170, 1120, 120); c.closePath(); c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
    // cave mouth
    c.fillStyle = '#5a6f9a'; c.beginPath(); c.moveTo(1600, 460); c.quadraticCurveTo(1620, 300, 1720, 290); c.quadraticCurveTo(1820, 300, 1830, 460); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#1a2240'; c.beginPath(); c.moveTo(1670, 460); c.quadraticCurveTo(1675, 370, 1715, 365); c.quadraticCurveTo(1760, 370, 1765, 460); c.closePath(); c.fill();
    sign(c, 1590, 460, 'Ice Cave', '#cfe0ff');
  },
  actors: [
    { name: 'Ice Cave', door: 'frost_cave', spawn: { x: 130, y: 460 }, x: 1715, y: 460, w: 90, h: 100 },
    { name: 'Grum', x: 1000, y: 460, w: 110, h: 140, portraitScale: 0.75, portraitY: 0.9, draw: (c, t) => drawYeti(c, t, !F('yeti_moved')), cond: () => !F('yeti_moved'), talk() {
      if (has('cocoa')) {
        return say([
          ['Grum', '…sniff sniff. Is cocoa? For Grum?'],
          () => { take('cocoa'); sfx('get'); },
          ['Grum', '*SLUUUUURP*. Ahhhh. Grum toes warm. Grum whole self warm.'],
          ['Grum', 'Grum move now. Thank you, small warm friend.'],
          () => { setF('yeti_moved'); burst(1000, 400, ['#fff', '#cfe0ff'], 30); },
        ]);
      }
      return say([['Grum', 'Brrrrrr. Grum too cold. Grum not move. Grum maybe never move.'], ['Grum', '…Grum dream of cocoa.']]);
    } },
    { name: 'Grum', x: 860, y: 460, w: 110, h: 140, portraitScale: 0.75, portraitY: 0.9, draw: (c, t) => drawYeti(c, t, false), cond: () => F('yeti_moved'), talk() {
      say([['Grum', fixedFrost() ? 'Sun out! Grum make snow angel. Very big angel.' : 'Grum warm. Grum wave. *wave*']]);
    } },
  ],
  hazards: () => [icicle(1210, 110, 460), icicle(1330, 130, 460), icicle(1450, 115, 460)],
};

// ---------- Ice Cave ----------
SCENES.frost_cave = {
  island: 'frost', name: 'Ice Cave', w: 1700, h: 540, ground: 'ice',
  grounds: [[0, 450, 460], [620, 950, 460], [1150, 1700, 460]],
  kill: [[450, 620, 476, '#bfe6ff'], [950, 1150, 476, '#bfe6ff']],
  plats: [{ x: 490, y: 430, w: 90, s: 'ice' }, { x: 1010, y: 440, w: 80, s: 'ice', move: { ax: 40, spd: 1.4 } }, { x: 1250, y: 380, w: 130, s: 'ice' }, { x: 1450, y: 300, w: 150, s: 'ice' }],
  bg(c) { c.fillStyle = '#1a2a4a'; c.fillRect(0, 0, W, H); },
  back(c) {
    c.fillStyle = '#2a4070'; c.fillRect(0, 0, this.w, 540);
    c.fillStyle = 'rgba(160,220,255,.15)'; for (let i = 0; i < 14; i++) { c.beginPath(); c.moveTo(hash(i) * this.w, 0); c.lineTo(hash(i) * this.w + 60, 0); c.lineTo(hash(i) * this.w - 40, 460); c.closePath(); c.fill(); }
    for (let x = 20; x < this.w; x += 80) stalactite(c, x + hash(x) * 30, 0, 30 + hash(x + 2) * 50, '#bfe6ff');
    for (const [x1, x2] of [[450, 620], [950, 1150]]) { c.fillStyle = '#2a6ab0'; c.fillRect(x1, 476, x2 - x1, 70); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(x1 + 10, 480 + Math.sin(T * 2) * 2, x2 - x1 - 20, 3); }
    door(c, 50, 460, 60, 96, '#5a6f9a');
    c.fillStyle = 'rgba(255,255,255,.55)'; c.font = '700 14px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('Slippery! Ice keeps you sliding.', 260, 380);
  },
  actors: [{ name: 'Exit', door: 'frost_pass', spawn: { x: 1715, y: 460 }, x: 80, y: 460, w: 70, h: 100 }],
  pickups: [{ key: 'keycard', item: 'keycard', x: 1530, y: 255 }],
  hazards: () => [icicle(760, 30, 460), icicle(860, 30, 460), icicle(1320, 30, 380)],
};

// ---------- Weather Station ----------
SCENES.frost_station = {
  island: 'frost', name: 'Weather Station', w: 1600, h: 540, ground: 'snow',
  grounds: [[0, 1600, 460]],
  exits: { left: { to: 'frost_pass', spawn: { x: 1960, y: 460 } } },
  bg: frostSky, fx: snowfall,
  back(c) {
    const ok = fixedFrost();
    rr(c, 720, 200, 560, 260, 10); fs(c, '#c9d6ea');
    c.beginPath(); c.arc(1000, 200, 150, Math.PI, 0); c.closePath(); fs(c, '#e9f0fa');
    for (let i = 0; i < 4; i++) window_(c, 770 + i * 130, 260, 50, 40, true);
    // dish + spinning anemometer
    c.save(); c.translate(1000, 50); c.rotate(T * (ok ? 2 : 9));
    for (let i = 0; i < 3; i++) { c.rotate(TAU / 3); c.beginPath(); c.moveTo(0, 0); c.lineTo(40, 0); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); circ(c, 44, 0, 8); fs(c, '#e8524a', 2); }
    c.restore();
    rr(c, 996, 50, 8, 30, 2); fs(c, '#5c6984');
    c.font = '700 22px Sniglet, Nunito, sans-serif'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText('FROSTGEAR WEATHER STATION', 1000, 190);
    // status board
    rr(c, 780, 320, 200, 70, 6); fs(c, '#233049'); c.font = '700 15px Nunito, sans-serif'; c.fillStyle = ok ? '#7dffb0' : '#ff7a6a'; c.fillText(ok ? 'FORECAST: SUNNY' : 'FORECAST: ERROR', 880, 350); c.fillText(ok ? 'CRYSTAL: OK' : 'CRYSTAL: MISSING', 880, 375);
    // roof ladder + hatch
    drawLadder(c, { x: 1200, top: 210, bot: 460 }, 'metal');
    rr(c, 1170, 380, 60, 80, 6); fs(c, '#5c6984'); rr(c, 1185, 400, 30, 14, 3); fs(c, has('keycard') || F('flurry_beaten') ? '#7dffb0' : '#ff7a6a', 2);
    pine(c, 300, 460, 160, true); pine(c, 1500, 460, 180, true);
  },
  actors: [
    { name: 'Roof Hatch', door: 'frost_roof', spawn: { x: 120, y: 460 }, x: 1200, y: 460, w: 70, h: 110, lock: () => has('keycard') || F('flurry_beaten') ? null : 'The roof hatch blinks red. It needs a keycard.' },
    { name: 'Nimbus', x: 560, y: 460, w: 70, h: 90, portraitScale: 1.05, draw: (c, t) => drawRobot(c, t, fixedFrost()), talk() {
      if (fixedFrost()) return say([['Nimbus', 'FORECAST: DELIGHTFUL. THANK YOU, {name}. I HAVE SCHEDULED A RAINBOW IN YOUR HONOR.']]);
      if (has('crystal')) {
        return say([
          ['Nimbus', 'BZZT. IS THAT… MY TUNING CRYSTAL?'],
          () => { take('crystal'); setF('machine_fixed'); sfx('magic'); confetti(80); },
          ['Nimbus', 'INSTALLING… CALIBRATING… HUMMMMMMMM.'],
          [null, 'The wind drops. The snow thins to a sparkle. For the first time in weeks, the sun comes out over Frostgear Peak.'],
          ['Nimbus', 'ALL SYSTEMS SUNNY. PLEASE ACCEPT THIS OFFICIAL STAMP OF METEOROLOGICAL GRATITUDE.'],
          () => awardStamp('frost'),
        ]);
      }
      return say([
        ['Nimbus', 'BZZT. WEATHER STATUS: CHAOS. TUNING CRYSTAL: MISSING. HEAD: SPINNING.'],
        ['Nimbus', has('keycard') ? 'KEYCARD DETECTED. THE IMP FLURRY IS ON THE ROOF. USE THE STEAM VALVES. FLURRY DISLIKES WARMTH.' : 'THE IMP FLURRY IS ON THE ROOF. ROOF ACCESS REQUIRES A KEYCARD. THE PROFESSOR… MISPLACED HERS.'],
      ]);
    } },
  ],
};

// ---------- Station Roof: boss ----------
const boss = { x: 480, y: 140, ph: 0, hits: 0, stun: 0, throwT: 2 };
function valve(x, y) {
  return { name: 'Steam Valve', x, y, w: 60, h: 70, cool: 0, jet: 0, cond: () => !F('flurry_beaten'),
    draw: null,
    talk(a) { if (a.cool > 0) { toast('The valve is building pressure…'); return; } a.jet = 1.3; a.cool = 2.6; sfx('steam'); },
  };
}
const VALVES = [valve(170, 460), valve(480, 330), valve(790, 460)];
SCENES.frost_roof = {
  island: 'frost', name: 'Station Roof', w: 960, h: 540, ground: 'metal',
  grounds: [[0, 960, 460]],
  plats: [{ x: 380, y: 330, w: 200, s: 'metal' }],
  bg: frostSky, fx: snowfall,
  onEnter() {
    Object.assign(boss, { x: 480, y: 140, ph: 0, hits: 0, stun: 0, throwT: 2.5 });
    VALVES.forEach((v) => { v.cool = 0; v.jet = 0; });
    if (!F('flurry_beaten')) {
      say([
        ['Flurry', 'Hee hee! Who let YOU up here? This is MY roof now. My crystal, my snow, my forever-winter!'],
        ['me', 'You’re freezing the whole island!'],
        ['Flurry', 'Exactly! Catch me if you can. Snowball fight, GO!'],
        [null, 'Turn a steam valve (click it or press E) when Flurry floats right above it. Three good blasts should do it.'],
      ]);
    }
  },
  update(dt) {
    VALVES.forEach((v) => { v.cool = Math.max(0, v.cool - dt); v.jet = Math.max(0, v.jet - dt); });
    if (F('flurry_beaten')) { boss.ph += dt * 0.5; boss.x = 480 + Math.sin(boss.ph) * 120; boss.y = 120 + Math.sin(boss.ph * 2) * 10; return; }
    const spd = 0.7 + boss.hits * 0.25;
    boss.ph += dt * spd * (boss.stun > 0 ? 0.2 : 1);
    boss.x = 480 + Math.sin(boss.ph) * 360;
    boss.y = 140 + Math.sin(boss.ph * 2.3) * 24 - (boss.stun > 0 ? 30 : 0);
    if (boss.stun > 0) boss.stun -= dt;
    boss.throwT -= dt;
    if (boss.throwT <= 0 && boss.stun <= 0) {
      boss.throwT = Math.max(0.8, 1.8 - boss.hits * 0.35);
      const tt = 1.05, tx = P.x + P.vx * 0.3;
      projectiles.push({ x: boss.x, y: boss.y + 10, vx: (tx - boss.x) / tt, vy: ((P.y - 40) - (boss.y + 10) - 0.5 * 700 * tt * tt) / tt });
      sfx('snow');
    }
    for (const v of VALVES) {
      if (v.jet > 0 && boss.stun <= 0 && Math.abs(boss.x - v.x) < 70) {
        boss.hits++; boss.stun = 1.8; sfx('hurt'); burst(boss.x, boss.y, ['#fff', '#bfe6ff', '#9fe3ff'], 30);
        if (boss.hits >= 3) {
          projectiles = [];
          say([
            ['Flurry', 'OW! Hot hot hot! Okay! OKAY! I give up!'],
            ['Flurry', '…I just wanted winter to last forever. Winter’s the only time anybody comes out to play with me.'],
            ['me', 'What if you helped Nimbus instead? Snow days on a schedule. Everyone would know when to come play.'],
            ['Flurry', '…Snow days. On purpose. With sledding. …You’d come?'],
            ['me', 'Promise.'],
            ['Flurry', 'Fine. Here. Take the shiny hum-rock back to the robot.'],
            () => { setF('flurry_beaten'); give('crystal'); },
          ]);
        } else {
          say([[ 'Flurry', ['Yeowch! Lucky shot!', 'Hey! That’s WARM! Rude!'][boss.hits - 1]]]);
        }
      }
    }
  },
  back(c) {
    c.fillStyle = '#5c6984'; c.fillRect(0, 380, 960, 80);
    door(c, 40, 460, 60, 80, '#3a4560');
    for (const v of VALVES) {
      rr(c, v.x - 10, v.y - 40, 20, 40, 3); fs(c, '#8392ae');
      c.save(); c.translate(v.x, v.y - 48); c.rotate(v.jet > 0 ? T * 8 : 0);
      circ(c, 0, 0, 16); fs(c, v.cool > 0 && v.jet <= 0 ? '#b0b8c8' : '#e8524a'); for (let i = 0; i < 4; i++) { c.rotate(TAU / 4); c.beginPath(); c.moveTo(0, 0); c.lineTo(16, 0); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); }
      c.restore();
      if (v.cool > 0 && v.jet <= 0) { c.fillStyle = 'rgba(34,28,53,.6)'; c.fillRect(v.x - 22, v.y - 82, 44 * (1 - v.cool / 2.6), 6); }
    }
  },
  front(c) {
    for (const v of VALVES) if (v.jet > 0) {
      const a = Math.min(1, v.jet * 2);
      for (let i = 0; i < 14; i++) { const y = v.y - 60 - ((T * 600 + i * 40) % (v.y - 20)); c.fillStyle = `rgba(255,255,255,${0.55 * a})`; circ(c, v.x + Math.sin(i + T * 9) * 14, y, 16 + (v.y - y) * 0.05); c.fill(); }
    }
    c.save(); c.translate(boss.x, boss.y);
    if (boss.stun > 0 && Math.floor(T * 14) % 2) c.globalAlpha = 0.5;
    drawImp(c, T, boss.stun > 0);
    c.restore();
    if (!F('flurry_beaten')) { for (let i = 0; i < 3; i++) { circ(c, 860 + i * 26, 30, 9); fs(c, i < 3 - boss.hits ? '#bfe6ff' : 'rgba(34,28,53,.2)', 2); } c.font = '700 12px Nunito, sans-serif'; c.fillStyle = INK; c.textAlign = 'right'; c.fillText('FLURRY', 840, 35); }
  },
  actors: [
    { name: 'Hatch', door: 'frost_station', spawn: { x: 1200, y: 460 }, x: 70, y: 460, w: 70, h: 90 },
    ...VALVES,
    { name: 'Flurry', x: -999, y: 0, cond: () => false, portraitScale: 1.4, portraitY: 0.1, draw: (c, t) => drawImp(c, t, false) },
  ],
};
function updateProjectiles(dt) {
  for (const p of projectiles) {
    p.vy += 700 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
    if (hitCircle(p.x, p.y, 11)) { hurt(p.x, 0.8); p.dead = true; burst(p.x, p.y, ['#fff', '#cfe0ff'], 10); }
    const onPlat = p.x > 380 && p.x < 580 && p.y > 330 && p.y < 345;
    if (p.y > 460 || onPlat) { p.dead = true; burst(p.x, p.y, ['#fff', '#cfe0ff'], 8); }
  }
  projectiles = projectiles.filter((p) => !p.dead);
}
function drawProjectiles(c) { for (const p of projectiles) { circ(c, p.x, p.y, 11); fs(c, '#fff'); c.fillStyle = 'rgba(160,200,255,.6)'; circ(c, p.x - 3, p.y - 3, 4); c.fill(); } }
