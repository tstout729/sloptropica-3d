// ============================================================
// MAIN — screens, rendering, input, map, loop
// ============================================================
const canvas = $('game'), ctx = canvas.getContext('2d');
const dark = document.createElement('canvas'); dark.width = W; dark.height = H; const dctx = dark.getContext('2d');
let scaleK = 1, DPR = 1;
const TOUCH = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);   // phones and tablets

function layout() {
  const app = $('app'), stage = $('stage');
  const r = app.getBoundingClientRect();
  const sw = Math.max(280, Math.min(r.width, r.height * 16 / 9));
  stage.style.width = sw + 'px'; stage.style.height = (sw * 9 / 16) + 'px';
  stage.style.fontSize = Math.max(9, sw / 960 * 16) + 'px';
  stage.classList.toggle('compact', TOUCH && sw < 760);   // small touch screen: bigger, icon-only buttons
  DPR = Math.min(2, window.devicePixelRatio || 1);
  // render width: sharp on big dense screens at full quality; the two lower levels render smaller, as before
  const px = Math.min(sw * DPR, POST.level >= 2 ? 2560 : POST.level === 1 ? 1632 : 1344);
  canvas.width = Math.round(px); canvas.height = Math.round(px * 9 / 16);
  scaleK = canvas.width / W;
  if (typeof r3Resize === 'function') r3Resize(canvas.width, canvas.height);
  $('rotate').hidden = !(window.innerHeight > window.innerWidth && window.innerWidth < 700);
}

// ---------------- title ----------------
function showTitle() {
  mode = 'title'; updateHud(); setMusic('title');
  const sv = loadGame();
  titleLook = sv?.look || fullLook(CREW[0].look);
  openModal(`
    <div class="title-card">
      <div class="port-mark"><i></i> Driftwind Isles <i></i></div>
      <h1 class="logo"><span>Slop</span><span>tropica</span></h1>
      <div class="row">
        ${sv ? `<button class="btn big primary" id="bContinue">Continue as ${esc(sv.name)}</button>` : ''}
        <button class="btn big ${sv ? '' : 'primary'}" id="bNew">${sv ? 'New adventure' : 'Start adventure'}</button>
        <button class="btn big" id="bRace">Sky Rally</button>
      </div>
      <button class="btn small" id="bAccount">${esc(accountLabel())}</button>
      <p class="keys">${TOUCH ? 'Tap to move or talk. Tap above to jump.' : 'WASD to move · Space to jump · E to talk'}</p>
    </div>`, 'title');
  $('bRace').onclick = () => { audioInit(); startRally('title'); };
  if (sv) $('bContinue').onclick = () => { audioInit(); S = sv; closeModal(); resumeGame(); };
  $('bNew').onclick = () => {
    audioInit();
    if (sv) {
      UI.modalBody.querySelector('.row').innerHTML = `<p class="warn">Starting over erases ${esc(sv.name)}’s stamps, coins and items.</p><button class="btn big danger" id="bWipe">Erase and start over</button><button class="btn big" id="bBack">Keep my save</button>`;
      $('bWipe').onclick = () => openCreator();
      $('bBack').onclick = showTitle;
    } else openCreator();
  };
  $('bAccount').onclick = openAccountModal;
}
function resumeGame() {
  if (S.scene && SCENES[S.scene]) { mode = 'play'; goScene(S.scene, S.spawn || { x: 200, y: 460 }, true); updateHud(); }
  else openMap(false);
}

// ---------------- character creator ----------------
const CREW = [
  { name: 'Courier', look: { skin:'#e7b48e', hair:'tuft', hairColor:'#412137', hat:'goggles', hatColor:'#ff9a35', shirt:'#158692', pattern:'stripe', eyeColor:'#17758a', scarf:'#ef4332', freckles:true, extra:'backpack', extraColor:'#b05d2a', shoes:'#a6402a' } },
  { name: 'Diver', look: { skin:'#7a4e32', hair:'curly', hairColor:'#2a1a14', eyes:'wide', eyeColor:'#4e9f65', freckles:true, hat:'headphones', hatColor:'#ffd25a', shirt:'#ffd25a', extra:'overalls', extraColor:'#325380', shoes:'#fff3d6' } },
  { name: 'Scout', look: { skin:'#f2c9a0', hair:'ponytail', hairColor:'#af4231', eyes:'happy', eyeColor:'#4e9f65', hat:'ranger', hatColor:'#41755d', shirt:'#fff3d6', extra:'vest', extraColor:'#41755d', pants:'#7a5238', shoes:'#704137', body:'tall' } },
  { name: 'Stargazer', look: { skin:'#a86e48', hair:'wavy', hairColor:'#302645', hat:'flower', hatColor:'#ffd25a', shirt:'#7a5ac8', eyeColor:'#6c3f80', pattern:'star', extra:'cape', extraColor:'#9b7bff', shoes:'#ffd25a', body:'small' } },
];
let titleLook = null;
const ADJ = ['Brave', 'Swift', 'Lucky', 'Clever', 'Jolly', 'Daring', 'Misty', 'Sunny', 'Bold', 'Quiet', 'Fizzy', 'Plucky', 'Breezy', 'Wobbly', 'Cosmic', 'Sleepy', 'Zippy', 'Mighty', 'Curious', 'Rusty'];
const NOUN = ['Puffin', 'Otter', 'Comet', 'Pebble', 'Falcon', 'Badger', 'Kelp', 'Lantern', 'Sparrow', 'Walrus', 'Biscuit', 'Narwhal', 'Acorn', 'Kite', 'Pickle', 'Gecko', 'Muffin', 'Tadpole', 'Thistle', 'Rocket'];
const OPTS = {
  skin: ['#f8dcc0', '#f2c9a0', '#e7b48e', '#c98d62', '#a86e48', '#7a4e32', '#5a3a26'],
  hair: ['tuft', 'bob', 'curly', 'spiky', 'long', 'ponytail', 'bun', 'mohawk', 'wavy', 'bald'],
  hairColor: ['#412137', '#af4231', '#302645', '#2a1a14', '#6a3a22', '#c98a3a', '#f0d27a', '#e8524a', '#ff8fb8', '#9b7bff', '#62c6c9', '#e8e8f0'],
  eyes: ['round', 'happy', 'sleepy', 'wide'],
  eyeColor: ['#17758a', '#5b3a24', '#2f6fc0', '#4e9f65', '#7b4a26', '#6c3f80', '#1f2937'],
  freckles: [false, true],
  glasses: [false, 'round', 'shades', 'monocle'],
  brows: [true, false],
  lips: [false, true],
  beard: [null, '#2a1a14', '#6a3a22', '#c98a3a'],
  mustache: [null, '#2a1a14', '#6a3a22', '#c98a3a'],
  body: ['kid', 'tall', 'round', 'small'],
  shoes: ['#a6402a','#704137','#3b2f4a', '#e8524a', '#4a7bd8', '#ffd25a', '#4fb06a', '#fff3d6'],
  hat: ['none', 'cap', 'beanie', 'flower', 'bandana', 'bow', 'headphones', 'sunhat', 'tophat', 'chef', 'ranger', 'pirate', 'wizard', 'helmet', 'fez', 'hood', 'crown', 'goggles'],
  hatColor: ['#ff9a35', '#41755d', '#e8524a', '#4a7bd8', '#ffd25a', '#4fb06a', '#ff8fb8', '#9b7bff', '#3a3350', '#fff3d6'],
  shirt: ['#158692', '#e8524a', '#ff8a5b', '#ffd25a', '#4fb06a', '#62c6c9', '#4a7bd8', '#7a5ac8', '#ff8fb8', '#fff3d6', '#3a3350'],
  pattern: ['plain', 'stripe', 'dots', 'plaid', 'star', 'heart'],
  pants: ['#3a3350', '#2f5f9a', '#7a5238', '#4fb06a', '#e8524a', '#e9d2a8', '#9b7bff'],
  scarf: [null, '#ef4332', '#ffd25a', '#62c6c9', '#9b7bff', '#4fb06a', '#3a3350', '#fff3d6'],
  extra: ['none', 'backpack', 'cape', 'vest', 'overalls', 'apron', 'labcoat', 'tie', 'bowtie', 'necklace', 'wings'],
  extraColor: ['#b05d2a', '#325380', '#41755d', '#e8524a', '#ffd25a', '#62c6c9', '#9b7bff', '#4fb06a', '#3a3350'],
};
const LABELS = {
  hair: { tuft: 'Tuft', bob: 'Bob', curly: 'Curly', spiky: 'Spiky', long: 'Long', ponytail: 'Ponytail', bun: 'Bun', mohawk: 'Mohawk', wavy: 'Waves', bald: 'None' },
  hat: { none: 'None', cap: 'Cap', beanie: 'Beanie', flower: 'Flower', bandana: 'Bandana', bow: 'Bow', headphones: 'Headphones', sunhat: 'Sun hat', tophat: 'Top hat', chef: 'Chef', ranger: 'Ranger', pirate: 'Pirate', wizard: 'Wizard', helmet: 'Helmet', fez: 'Fez', hood: 'Hood', crown: 'Crown', goggles: 'Goggles' },
  pattern: { plain: 'Plain', stripe: 'Stripes', dots: 'Dots', plaid: 'Plaid', star: 'Star', heart: 'Heart' },
  eyes: { round: 'Round', happy: 'Happy', sleepy: 'Sleepy', wide: 'Wide' },
  eyeColor: { '#17758a': 'Lagoon', '#5b3a24': 'Brown', '#2f6fc0': 'Blue', '#4e9f65': 'Green', '#7b4a26': 'Hazel', '#6c3f80': 'Violet', '#1f2937': 'Charcoal' },
  brows: { true: 'Brows', false: 'No brows' },
  lips: { false: 'Natural', true: 'Tinted' },
  beard: { null: 'None', '#2a1a14': 'Dark', '#6a3a22': 'Chestnut', '#c98a3a': 'Golden' },
  mustache: { null: 'None', '#2a1a14': 'Dark', '#6a3a22': 'Chestnut', '#c98a3a': 'Golden' },
  body: { kid: 'Classic', tall: 'Tall', round: 'Round', small: 'Small' },
  shoes: { '#a6402a': 'Rust', '#704137': 'Cocoa', '#3b2f4a': 'Plum', '#e8524a': 'Coral', '#4a7bd8': 'Blue', '#ffd25a': 'Sun', '#4fb06a': 'Leaf', '#fff3d6': 'Cream' },
  freckles: { false: 'None', true: 'Freckles' },
  glasses: { false: 'None', round: 'Specs', shades: 'Shades', monocle: 'Monocle' },
  extra: { none: 'None', backpack: 'Backpack', cape: 'Cape', vest: 'Vest', overalls: 'Overalls', apron: 'Apron', labcoat: 'Lab coat', tie: 'Tie', bowtie: 'Bow tie', necklace: 'Necklace', wings: 'Wings' },
};
function randomLook() {
  const L = { skin: rnd(OPTS.skin), hair: rnd(OPTS.hair.slice(0, 9)), hairColor: rnd(OPTS.hairColor.slice(0, 6)), eyes: rnd(['round', 'round', 'happy', 'wide']), eyeColor: rnd(OPTS.eyeColor), freckles: Math.random() < 0.3, glasses: Math.random() < 0.15 ? 'round' : false,
    brows: Math.random() > 0.12, lips: Math.random() < 0.28, beard: Math.random() < 0.12 ? rnd(OPTS.beard.slice(1)) : null, mustache: Math.random() < 0.12 ? rnd(OPTS.mustache.slice(1)) : null,
    body: rnd(OPTS.body), shoes: rnd(OPTS.shoes), hat: rnd(OPTS.hat), hatColor: rnd(OPTS.hatColor), shirt: rnd(OPTS.shirt), pattern: rnd(OPTS.pattern), pants: rnd(OPTS.pants), extra: rnd(['none', 'none', 'backpack', 'vest', 'cape', 'wings']), scarf: Math.random() < .35 ? rnd(OPTS.scarf.slice(1)) : null, extraColor: rnd(OPTS.extraColor) };
  return fullLook(L);
}
function randomName() { return rnd(ADJ) + ' ' + rnd(NOUN); }
let draft = null, creatorPreview = null;
function openCreator(editing) {
  const prevMode = mode;
  if (!editing) mode = 'creator';
  updateHud();
  draft = { look: fullLook(editing ? S.look : CREW[0].look), name: editing ? S.name : randomName(), yaw: .27, zoom: false };
  const row = (key, label, kind) => `<div class="opt"><span class="opt-label">${label}</span><div class="swatches" data-key="${key}">${OPTS[key].map((v, i) => kind === 'color'
    ? `<button class="sw" style="--c:${v || '#fff'}" data-v="${i}" aria-label="${v ? label + ' ' + (i + 1) : 'No scarf'}">${v ? '' : '×'}</button>`
    : `<button class="chip" data-v="${i}">${LABELS[key][String(v)]}</button>`).join('')}</div></div>`;
  openModal(`
    <div class="creator">
      <div class="preview">
        <div class="port-mark"><i></i> Flight crew <i></i></div>
        <canvas id="pv" width="900" height="990" aria-label="Drag to turn your character"></canvas>
        <div class="row turntable">
          <button class="btn small" id="turnLeft" aria-label="Turn left">↶</button>
          <button class="btn small" id="zoomLook">Close-up</button>
          <button class="btn small" id="turnRight" aria-label="Turn right">↷</button>
        </div>
        <div class="row crew">${CREW.map((v,i) => `<button class="chip" data-crew="${i}">${v.name}</button>`).join('')}</div>
      </div>
      <div class="opts">
        <div class="panel-head"><h2>${editing ? 'Change your look' : 'Meet your pilot'}</h2><button class="btn small" id="bShuffle">Surprise me</button></div>
        <div class="namerow"><label for="nameIn" class="opt-label">Name</label><input id="nameIn" maxlength="18" value="${esc(draft.name)}" autocomplete="off"><button class="btn small" id="bName">Roll</button></div>
        <div class="tabs" role="tablist"><button class="tab on" data-tab="0">Face</button><button class="tab" data-tab="1">Clothes</button><button class="tab" data-tab="2">Build</button></div>
        <div class="tabpane" data-pane="0">${row('skin', 'Skin', 'color')}${row('hair', 'Hair', 'chip')}${row('hairColor', 'Hair color', 'color')}${row('eyes', 'Eyes', 'chip')}${row('eyeColor', 'Eye color', 'chip')}${row('freckles', 'Freckles', 'chip')}${row('glasses', 'Glasses', 'chip')}</div>
        <div class="tabpane" data-pane="1" hidden>${row('hat', 'Hat', 'chip')}${row('hatColor', 'Hat color', 'color')}${row('shirt', 'Shirt', 'color')}${row('pattern', 'Pattern', 'chip')}${row('pants', 'Pants', 'color')}${row('shoes', 'Shoes', 'chip')}${row('extra', 'Extra', 'chip')}${row('extraColor', 'Extra color', 'color')}${row('scarf', 'Scarf', 'color')}</div>
        <div class="tabpane" data-pane="2" hidden>${row('body', 'Body shape', 'chip')}${row('brows', 'Brows', 'chip')}${row('lips', 'Lips', 'chip')}${row('beard', 'Beard', 'chip')}${row('mustache', 'Mustache', 'chip')}</div>
        <div class="panel-head"><button class="btn" id="bCancelLook">${editing ? 'Cancel' : 'Back'}</button><button class="btn big primary" id="bGo">${editing ? 'Save look' : 'Set sail'}</button></div>
      </div>
    </div>`, 'creator-modal', () => { creatorPreview = null; });
  creatorPreview = $('pv');
  if (!AV3?.ok()) {
    $('turnLeft').hidden = $('turnRight').hidden = true;
    creatorPreview.setAttribute('aria-label', 'Character preview');
  }
  $('bCancelLook').onclick = () => { closeModal(); if (editing) openCloset(); else showTitle(); };
  $('turnLeft').onclick = () => { draft.yaw -= Math.PI / 4; };
  $('turnRight').onclick = () => { draft.yaw += Math.PI / 4; };
  $('zoomLook').onclick = () => { draft.zoom = !draft.zoom; $('zoomLook').textContent = draft.zoom ? 'Full body' : 'Close-up'; };
  let dragX;
  if (!$('turnLeft').hidden) creatorPreview.onpointerdown = e => { dragX = e.clientX; creatorPreview.setPointerCapture(e.pointerId); };
  creatorPreview.onpointermove = e => {
    if (!creatorPreview.hasPointerCapture(e.pointerId)) return;
    draft.yaw += (e.clientX - dragX) * TAU / creatorPreview.clientWidth;
    dragX = e.clientX;
  };
  const sync = () => {
    UI.modalBody.querySelectorAll('.swatches').forEach(g => {
      const key = g.dataset.key;
      g.querySelectorAll('button').forEach(b => {
        const active = OPTS[key][+b.dataset.v] === draft.look[key];
        b.classList.toggle('on', active); b.setAttribute('aria-pressed', active);
      });
    });
    UI.modalBody.querySelectorAll('[data-crew]').forEach(b => {
      const active = JSON.stringify(fullLook(CREW[+b.dataset.crew].look)) === JSON.stringify(draft.look);
      b.classList.toggle('on', active); b.setAttribute('aria-pressed', active);
    });
  };
  UI.modalBody.querySelectorAll('[data-crew]').forEach(b => b.onclick = () => {
    draft.look = fullLook(CREW[+b.dataset.crew].look); draft.yaw = .27; sfx('get'); sync();
  });
  UI.modalBody.querySelectorAll('.swatches').forEach(g => g.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    draft.look[g.dataset.key] = OPTS[g.dataset.key][+b.dataset.v];
    sfx('tick'); sync();
  }));
  UI.modalBody.querySelectorAll('.tab').forEach((t) => t.onclick = () => { UI.modalBody.querySelectorAll('.tab').forEach((x) => x.classList.toggle('on', x === t)); UI.modalBody.querySelectorAll('.tabpane').forEach((p) => p.hidden = p.dataset.pane !== t.dataset.tab); });
  sync();
  $('bShuffle').onclick = () => { draft.look = randomLook(); sfx('get'); sync(); };
  $('bName').onclick = () => { $('nameIn').value = randomName(); sfx('tick'); };
  $('bGo').onclick = () => {
    const name = ($('nameIn').value || '').trim().slice(0, 18) || randomName();
    const look = { ...draft.look };
    if (editing) { S.look = look; S.name = name; saveGame(); closeModal(); mode = prevMode; updateHud(); return; }
    S = newSave(name, look);
    saveGame(); closeModal();
    const intro = ISLANDS.hub && ISLANDS.hub.comicIntro;
    const start = () => { mode = 'play'; S.island = 'hub'; goScene(ISLANDS.hub.start, ISLANDS.hub.spawn); updateHud(); };
    if (intro) playComic(intro(), start); else openMap(false);
  };
}

// ---------------- Sky Rally ----------------
let rally = null;
OUTFITS.skyAce = { name: 'Sky Ace', look: {
  hat:'goggles', hatColor:'#ffbb32', shirt:'#1c4a7c', pattern:'star', scarf:'#ffd25a',
  extra:'wings', extraColor:'#fff4c0', pants:'#253453', shoes:'#d74439'
} };

function clearMovement() {
  for (const k in keys) keys[k] = false;
  pointerHeld = false; autoClimb = null; jumpQueued = false; jumpBuffer = 0;
}
function mapReady() { return mode === 'map' && !mapState.to && !modalOpen() && !fade.dir; }
function startRally(origin) {
  clearMovement();
  const practice = origin === 'title';
  let best = practice ? 0 : getF('rallyBest');
  if (practice) {
    try { best = Number(localStorage.getItem('driftwind-practice')) || 0; } catch {}
  }
  rally = { origin, best, flight: newFlight(), look: practice ? titleLook : S.look };
  UI.toast.hidden = true; clearTimeout(toastTimer);
  mode = 'rally'; updateHud(); setMusic('rally');
  canvas.style.cursor = 'default';
  rallyPanel('ready');
}
function rallyPanel(state, prize = 0) {
  const {origin, flight:f, best} = rally, practice = origin === 'title';
  const finish = state === 'finish', ready = state === 'ready';
  $('pauseFlight').hidden = true;
  const instruction = TOUCH ? 'Hold anywhere to rise. Let go to dive.' : 'Hold Space or the mouse to rise. Release to dive.';
  const nudge = f.rescue && !finish ? 'Meet red balloons, then fly level with the ferry flag. Each pilot adds weight. The wind is calmer below the blue gusts.' : '';
  const rescued = f.rescue && f.landed && f.hits;
  const result = f.rescue && (rescued ? (F('hub_rescue') ? 'Pier Six is open! The pilots can carry a secret letter. Visit Journal → Stories after your first stamp.' : 'Your passengers are safe. Fly again for the remaining pilots.') :
    f.landed ? 'No pilots aboard. Aim the saddle at the life rings.' : 'The ferry missed your line! Circle back and match its flag.');
  const goal = f.rescue ? nudge || result : practice ? 'Fly from the island map to earn the Sky Ace outfit.' :
    prize ? 'Sky Ace is in your closet! You earned 50 coins.' :
    S.owned.includes('skyAce') ? 'Aim for the centers and chain rings for bonus points.' : 'Catch 8 rings to earn Sky Ace and 50 coins.';
  openModal(`<div class="panel rally-panel">
    <p class="eyebrow">${f.rescue ? 'Night ferry' : practice ? 'Practice' : 'Driftwind Cup'} · Sky Rally</p>
    <h2>${f.rescue ? (finish ? (rescued ? 'Safe at Pier Six' : 'Another pass') : ready ? 'Bring them home' : 'Flight paused') : finish ? f.score + ' points' : ready ? 'Chase the rings' : 'Flight paused'}</h2>
    <p>${finish && f.rescue ? (f.landed ? f.hits + ' brought home this flight' : 'Fly level with the yellow flag') : finish ? f.hits + ' of ' + f.gates.length + ' rings · Best streak ' + f.longest : instruction}</p>
    <div class="record">${goal}</div>
    ${f.rescue ? '' : `<p>${practice ? 'Practice' : 'Adventure'} best · ${best}</p>`}
    ${!practice && !f.rescue && ready ? F('hub_channel') ? '<button class="btn" id="bRescue">Rescue flight · Pier Six</button>' : '<p>Find the missing pier in Journal → Stories for a rescue flight.</p>' : ''}
    <div class="row"><button class="btn" id="exitRace">Back to ${practice ? 'title' : 'map'}</button>
    <button class="btn primary" id="goRace">${finish ? 'Fly again' : ready ? 'Take off' : 'Resume'}</button></div>
  </div>`, 'rally-modal');
  const rescueFlight = () => newFlight(true, F('hub_rescue') ? 0 : getF('hub_pilots'));
  if ($('bRescue')) $('bRescue').onclick = () => { rally.flight = rescueFlight(); rallyPanel('ready'); };
  $('goRace').onclick = () => {
    if (finish) rally.flight = f.rescue ? rescueFlight() : newFlight();
    clearMovement(); closeModal(); $('pauseFlight').hidden = false; sfx('whoosh');
  };
  $('exitRace').onclick = () => {
    closeModal(); clearMovement(); rally = null;
    if (practice) showTitle();
    else { mode = 'map'; updateHud(); setMusic('map'); }
  };
}
function pauseRally() {
  if (mode !== 'rally' || modalOpen()) return;
  clearMovement(); rallyPanel('pause');
}
function rallyPress(e) {
  if (modalOpen() || !e.isPrimary) return;
  pointerHeld = true; canvas.setPointerCapture(e.pointerId);
}
function rallyKey(e) {
  if (e.code === 'Escape') {
    if (e.repeat) return;
    if (modalOpen()) $('exitRace').click();
    else pauseRally();
    return;
  }
  if (!['Space','ArrowUp','KeyW','Enter'].includes(e.code)) return;
  if (modalOpen() && e.target.tagName === 'BUTTON' && !e.repeat && ['Space','Enter'].includes(e.code)) return;
  e.preventDefault();
  if (modalOpen()) { if (!e.repeat) $('goRace').click(); return; }
  keys[e.code] = true;
}
function updateRally(dt) {
  if (modalOpen()) return;
  const f = rally.flight, i = f.next;
  advanceFlight(f, dt, pointerHeld || keys.Space || keys.KeyW || keys.ArrowUp);
  if (f.next !== i) {
    if (f.gates[i].points) {
      const n = Math.min(8, f.streak);
      tone(438 + n * 55, .16, 'sine', .2); tone(657 + n * 82, .19, 'triangle', .14, 0, .07);
    } else sfx('tick');
  }
  if (!f.done) return;
  clearMovement();
  if (f.rescue) {
    if (f.landed && f.hits && !F('hub_rescue')) {
      const pilots = f.home | f.passengers;
      setF('hub_pilots', pilots);
      if (pilots === 7) { setF('hub_rescue'); badge('hub_airlift'); }
    }
    sfx(f.landed && f.hits ? 'fanfare' : 'bong');
    rallyPanel('finish'); return;
  }
  let prize = 0;
  rally.best = Math.max(rally.best, f.score);
  if (rally.origin === 'map') {
    prize = rallyPrize(f.hits, S.owned);
    if (prize) { S.coins += prize; S.owned.push('skyAce'); }
    setF('rallyBest', rally.best);
  } else {
    try { localStorage.setItem('driftwind-practice', String(rally.best)); } catch {}
  }
  sfx(prize ? 'get' : 'coin'); rallyPanel('finish', prize);
}

function drawRally(c) {
  const f = rally.flight;
  c.save();
  c.textAlign = 'center'; c.textBaseline = 'middle';
  const text = (str,x,y,size,col='#fff') => {
    c.font = '800 '+size+'px Nunito, sans-serif'; c.fillStyle=col; c.fillText(str,x,y);
  };
  if (f.rescue) { drawRescueFlight(c, f); c.restore(); return; }
  // Glints and feedback share the target used by the simulation.
  for (const g of f.gates) {
    const x = saddleX + g.at - f.distance, y = g.y;
    if (x < -100 || x > W+100) continue;
    const age = f.time - g.passedAt;
    if (g.passedAt >= 0) {
      if (age > .85) continue;
      c.save(); c.globalAlpha = Math.min(1,(.85-age)*3);
      if (g.points) for (let j=0;j<12;j++) {
        const r = 45 + 98 * age, a = j * TAU / 12;
        star(c,x+Math.cos(a)*r,y+Math.sin(a)*r,7,3); fs(c,'#fff673',1.5,'#eb8525');
      }
      const labelY = y - 28 - 48*age;
      rr(c,saddleX+66,labelY-17,96,34,17); fs(c,'#123453',0);
      text(g.points ? '+'+g.points : 'Miss',saddleX+114,labelY,21,g.points?'#ffe065':'#fff');
      c.restore();
    } else {
      if (!R3.ok || R3.off) { ell(c,x,y,36,ringRadius); c.strokeStyle='#ffb321'; c.lineWidth=9; c.stroke(); }
      c.save(); c.translate(x,y); c.rotate(.14*Math.sin(f.time*5));
      star(c,0,0,14,7); fs(c,'#ffe65f',2.5,'#a54515'); c.restore();
    }
  }
  rr(c,20,17,260,46,23); fs(c,'#103354',0);
  text(f.hits+' / '+f.gates.length+' rings',82,41,18,'#ffdc55');
  text(f.score+' pts',205,41,20);
  if (f.streak>1) {
    rr(c,21,71,101,30,15); fs(c,'#ffd25a',2,'#153553'); text(f.streak+' in a row',71,87,15,'#153553');
  }
  for (let i=0;i<f.gates.length;i++) {
    const x = 354+i*23;
    circ(c,x,40,7); fs(c,i>=f.next?'#fff6df':f.gates[i].points?'#ffd25a':'#416884',2.5,'#183a5b');
  }
  if (f.time<3 && !modalOpen()) {
    rr(c,300,472,360,42,21); fs(c,'#103354',0);
    text(TOUCH?'Hold to rise · Release to dive':'Hold Space to rise · Release to dive',480,494,18);
  }
  c.restore();
}

function drawRescueFlight(c, f) {
  const xAt = distance => saddleX + distance - f.distance;
  for (const at of updrafts) {
    const x = xAt(at);
    if (x < -170 || x > W + 170) continue;
    c.fillStyle = vgrad(c, 110, 380, ['#2987ce08', '#2987ce62', '#83f6fc80']);
    c.fillRect(x - 165, 0, 330, 380);
    for (let j = 0; j < 14; j++) {
      const y = 371 - ((f.time * 160 + j * 51) % 300), u = x + hash(j) * 280 - 140;
      c.strokeStyle = '#edffffa0'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(u - 7, y); c.lineTo(u, y - 9); c.lineTo(u + 7, y); c.stroke();
    }
  }
  for (const [i, target] of f.gates.entries()) {
    const x = xAt(target.at), y = target.y;
    if (x > W + 130 || x < -130 || target.points || (f.home & 1 << i)) continue;
    c.save(); c.translate(x, y);
    if (i === 3) {
      if (!R3.ok || R3.off) { c.save(); c.translate(0, 107); c.scale(1.25,1.25); hubBoatArt(c, '#da5030', 1); c.restore(); }
      c.fillStyle = INK; c.fillRect(-3,-19,5,67);
      hubFlag2d(c, 'D', 0, -18, 55, 36);
      hubPzText(c, 'Meet the flag', 0,-80,20);
    } else if (!R3.ok || R3.off) hubSignalBalloon2d(c, i, f.time);
    c.restore();
    if (x <= saddleX + 35) continue;
    c.strokeStyle = '#ffef86'; c.lineWidth = 3; c.setLineDash([9,8]);
    c.beginPath(); c.moveTo(Math.max(saddleX, x - 420), y); c.lineTo(x - 35, y); c.stroke(); c.setLineDash([]);
  }
  rr(c, 18, 15, 296, 48, 24); fs(c, '#14334e', 2);
  hubPzText(c,'Pier Six',77,39,19,'#ffe673');
  for(let i = 0; i < 3; i++) {
    circ(c, 168 + 48 * i, 39, 15);
    fs(c, f.home & 1 << i ? '#65dfa4' : f.passengers & 1 << i ? '#ffdb64' : '#365977', 2);
    hubPzText(c, f.home & 1 << i ? '✓' : String(i+1), 168+48*i, 39, 16);
  }
  hubPzText(c, f.next === 3 ? 'Match the height of the flag!' : f.hits ? f.hits + ' aboard · Hold longer to climb' : 'Line up with the life rings', W/2, 503, 20);
}

// ---------------- the sky map ----------------
const mapState = { x: 480, y: 470, from: null, to: null, t: 0, hover: null };
function openMap(fromIsland) {
  if (fromIsland && mode === 'play' && STORY.cut) return;                                  // not in the middle of a cut scene
  if (fromIsland && mode === 'play' && (STORY.chase || STORY.boss)) { toast('Not now! Deal with this first.'); return; }
  if (modalOpen()) closeModal();
  clearMovement(); mode = 'map'; dlg = null; paused = false; updateHud(); setMusic('map'); updateCopyBtn();
  const here = S.island && ISLANDS[S.island];
  if (here && here.map) { mapState.x = here.map.x; mapState.y = here.map.y - 80; } else { mapState.x = 480; mapState.y = 470; }
  mapState.from = null; mapState.to = null;
  if (!S.flags.map_seen) { S.flags.map_seen = true; saveGame(); }
  else {
    const note = mapNote();
    if (note) setTimeout(() => { if (mapReady()) toast(note); }, 400);
  }
}
// ISLANDS[id].mapNote() can return a line the map should tell the player right now (for example, where the story sends them next)
function mapNote() { for (const id in ISLANDS) { const f = ISLANDS[id].mapNote, n = f && f(); if (n) return n; } return null; }
function mapIslandAt(x, y) { // the nearest island whose click area holds the point (areas can overlap)
  let best = null, bd = Infinity;
  for (const id in ISLANDS) { const m = ISLANDS[id].map; if (!islandOnMap(id) || (ISLANDS[id].locked && ISLANDS[id].locked())) continue; const d = Math.hypot(x - m.x, (y - m.y + 30) * 1.3); if (d < (m.r || 105) && d < bd) { bd = d; best = id; } }
  return best;
}
// keyboard on the map: the arrow keys jump to the nearest island in that direction; Esc or M goes back to the island you are on
function mapPick(dx, dy) {
  const cur = mapState.hover && ISLANDS[mapState.hover] ? ISLANDS[mapState.hover].map : { x: mapState.x, y: mapState.y + 80 };
  let best = null, bs = Infinity;
  for (const id in ISLANDS) {
    const I = ISLANDS[id], m = I.map; if (!m || id === mapState.hover || !islandOnMap(id) || (I.locked && I.locked())) continue;
    const vx = m.x - cur.x, vy = m.y - cur.y, along = vx * dx + vy * dy, across = Math.abs(vx * dy - vy * dx); if (along < 12) continue;
    const sc = along + across * 2.2; if (sc < bs) { bs = sc; best = id; }
  }
  return best || mapState.hover;
}
function mapCanClose() { return mode === 'map' && !mapState.to && !!scene && !!S && !!S.island && !modalOpen(); }
function closeMap() {
  if (!mapCanClose()) return false;
  mode = 'play'; mapState.hover = null; updateHud(); updateCopyBtn(); sfx('page');
  setMusic(scene.music || (scene.island && ISLANDS[scene.island] && ISLANDS[scene.island].music) || scene.island);
  return true;
}
function flyTo(id) { if (mapState.to) return; sfx('whoosh'); mapState.from = { x: mapState.x, y: mapState.y }; mapState.to = id; mapState.t = 0; $('btnRace').hidden = true; }
function landOn(id) {
  const I = ISLANDS[id];
  // an island you have started but not finished is picked up where you left it (leaving in the middle of a chase or a boss must not strand you)
  const go = () => {
    if (modalOpen()) closeModal(); mode = 'play'; S.island = id;
    const L = S.last && S.last[id], back = L && !I.hub && !S.stamps.includes(id) && SCENES[L.scene] && SCENES[L.scene].island === id;
    if (back) goScene(L.scene, { x: L.x, y: L.y }); else goScene(I.start, I.spawn);
    updateHud();
  };
  if (!S.flags[id + '_seen'] && !I.hub) {
    S.flags[id + '_seen'] = true; saveGame();
    openModal(`<div class="island-card" style="--ic:${I.stampColor}"><canvas id="icCv" width="1000" height="360"></canvas><div class="ic-body"><p class="eyebrow">Now landing</p><h2>${esc(I.name)}</h2><p class="tag">${esc(I.tag)}</p><p>${esc(I.intro)}</p>
      <p class="meta">${voyageBooks[id] ? '<span>4 investigations · 16 leads · 4 hidden paper birds</span>' : ''}${I.secrets ? `<span>${I.secrets} secrets hidden</span>` : ''}</p>
      ${voyageBooks[id] ? '<p><b>Leads</b> · '+esc(voyageBooks[id].title)+'. Follow the clues as you explore. You’ll need them before the finale.</p>' : ''}
      <button class="btn big primary" id="bLand">Land on the island</button></div></div>`, 'card-modal');
    islandCardCv = { cv: $('icCv'), id };
    $('bLand').onclick = () => { islandCardCv = null; closeModal(); if (I.comicIntro) playComic(I.comicIntro(), go); else go(); };
  } else go();
}
let islandCardCv = null;
function updateMap(dt) {
  if (mapState.to) {
    mapState.t = Math.min(1, mapState.t + dt / 1.6);
    const m = ISLANDS[mapState.to].map, e = mapState.t < 0.5 ? 2 * mapState.t ** 2 : 1 - (-2 * mapState.t + 2) ** 2 / 2;
    mapState.x = lerp(mapState.from.x, m.x, e); mapState.y = lerp(mapState.from.y, m.y - 80, e) - Math.sin(e * Math.PI) * 70;
    if (Math.random() < 0.3) particles.push({ x: mapState.x - 40, y: mapState.y - 30, vx: -30, vy: 0, g: 0, life: 0.7, t: 0, col: 'rgba(255,255,255,.6)', r: 6 });
    if (mapState.t >= 1) { const id = mapState.to; mapState.to = null; updateHud(); landOn(id); }
  }
  updateParticles(dt);
}
function drawMap(c) {
  c.fillStyle = vgrad(c, 0, H, ['#47acd8', '#2a86be', '#1d5f94']); c.fillRect(0, 0, W, H);
  // sun glints and swell
  c.strokeStyle = 'rgba(255,255,255,.16)'; c.lineWidth = 2;
  for (let y = 20; y < H; y += 30) { c.beginPath(); for (let x = -40; x < W + 40; x += 60) { const xx = x + ((T * 12 + y * 3) % 60); c.moveTo(xx, y); c.quadraticCurveTo(xx + 15, y - 5, xx + 30, y); } c.stroke(); }
  for (let i = 0; i < 14; i++) { const x = (hash(i) * W + T * 4) % W, y = hash(i + 4) * H; c.fillStyle = `rgba(255,255,255,${0.25 + 0.25 * Math.sin(T * 2 + i)})`; star(c, x, y, 4, 1); c.fill(); }
  // a whale, sometimes
  const wp = (T * 0.05) % 1; if (wp < 0.25) { const wx = 120 + wp * 2400, wy = 470; c.fillStyle = '#1a4f7a'; ell(c, wx, wy, 40, 10); c.fill(); if (wp > 0.1 && wp < 0.14) { c.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 5; i++) { circ(c, wx + 20 + Math.sin(i) * 6, wy - 20 - i * 6, 4); c.fill(); } } }
  // compass rose
  c.save(); c.translate(905, 480); c.globalAlpha = 0.85;
  circ(c, 0, 0, 38); fs(c, 'rgba(255,246,224,.15)', 2, 'rgba(255,246,224,.6)');
  for (let i = 0; i < 4; i++) { c.rotate(TAU / 4); c.beginPath(); c.moveTo(0, -34); c.lineTo(7, 0); c.lineTo(-7, 0); c.closePath(); c.fillStyle = i === 3 ? '#ffd25a' : '#fff6e0'; c.fill(); }
  c.fillStyle = '#fff6e0'; c.font = '800 13px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('N', 0, -44);
  c.restore();
  // dotted routes from the hub
  const ids = Object.keys(ISLANDS).filter(islandOnMap);
  const hub = ISLANDS.hub && ISLANDS.hub.map;
  if (hub) { c.setLineDash([6, 10]); c.strokeStyle = 'rgba(255,246,224,.45)'; c.lineWidth = 3; for (const id of ids) { if (id === 'hub') continue; const m = ISLANDS[id].map; c.beginPath(); c.moveTo(hub.x, hub.y); c.quadraticCurveTo((hub.x + m.x) / 2, (hub.y + m.y) / 2 - 60, m.x, m.y); c.stroke(); } c.setLineDash([]); }
  for (const id of ids) drawIslandOnMap(c, id, mapState.hover === id && mode === 'map');
  for (let i = 0; i < 5; i++) { const x = ((i * 300 + T * 14) % 1300) - 200; cloud(c, x, 50 + (i % 3) * 170, 0.7, 'rgba(255,255,255,.5)'); }
  drawParticles(c);
  if (mode === 'map' || mode === 'title' || mode === 'creator') { c.save(); c.translate(mapState.x, mapState.y); if (mapState.to && ISLANDS[mapState.to].map.x < mapState.from.x) c.scale(-1, 1); drawKitefish(c, T, 0.42); c.restore(); }
  if (mode === 'map' && !mapState.to) {
    c.font = '800 24px Sniglet, Nunito, sans-serif'; c.fillStyle = '#fff6e0'; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    c.lineWidth = 5; c.strokeStyle = 'rgba(16,40,70,.6)'; c.strokeText('Where to, captain?', 26, 516); c.fillText('Where to, captain?', 26, 516);
  }
}
function drawIslandOnMap(c, id, hover) {
  const I = ISLANDS[id], m = I.map;
  const locked = I.locked && I.locked();
  c.save(); c.translate(m.x, m.y);
  const s = hover ? 1.07 : 1; c.scale(s, s);
  if (hover) { c.fillStyle = 'rgba(255,240,170,.25)'; ell(c, 0, 8, 140, 46); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,.22)'; ell(c, 0, 14, 128 + Math.sin(T * 2) * 3, 36); c.fill();
  if (locked) { c.globalAlpha = 0.85; for (let i = 0; i < 7; i++) { c.fillStyle = 'rgba(235,240,255,.55)'; circ(c, Math.sin(T * 0.3 + i) * 50 + (i - 3) * 22, -30 + Math.cos(T * 0.4 + i * 2) * 14, 44); c.fill(); } c.globalAlpha = 1; }
  else if (I.mapArt) I.mapArt(c, T);
  c.restore();
  const label = locked ? (I.lockedLabel || 'Uncharted') : I.name, got = S && S.stamps.includes(id);
  c.font = '800 19px Sniglet, Nunito, sans-serif'; const tw = c.measureText(label).width + 34, lx = mapLabelX(m, tw);
  rr(c, lx - tw / 2, m.y + 32, tw, 32, 16); fs(c, locked ? 'rgba(255,246,224,.7)' : hover ? '#ffd25a' : '#fff6e0', 3);
  c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(label, lx, m.y + 49);
  if (got) { c.save(); c.translate(lx + tw / 2 - 2, m.y + 26); c.rotate(-0.2); drawStamp(c, id, 22); c.restore(); }
  if (locked && I.lockedHint && hover) { c.font = '700 13px Nunito, sans-serif'; c.fillStyle = '#fff6e0'; c.fillText(I.lockedHint, lx, m.y + 78); }
}

// ---------------- rendering the world ----------------
function drawActor(c, a) {
  if (a.hideWhen && a.hideWhen()) return;
  c.save(); c.translate(a.x, a.y);
  if (a.look) {
    const face = a.face != null && (a.moving || a.fixedFace) ? a.face : (P.x < a.x ? -1 : 1);
    if (!a.moving) a.face = face;
    c.scale(AV * (a.scale || 1), AV * (a.scale || 1));
    const talking = isTalking(a.name);
    drawAvatar(c, a.look, { facing: face, t: T, seed: a.x, talking, moving: a.moving, walk: a.walkT, mood: (talking && dlg.mood) || a.mood, look: { x: P.x - a.x, y: (P.y - 60) - (a.y - 90) } });
  } else if (a.draw) {
    a.facing = P.x < a.x ? -1 : 1;
    a.draw(c, T, a);
  }
  c.restore();
}
function drawWorld(c) {
  const sx = cam.shakeT > 0 ? (Math.random() - 0.5) * cam.shake : 0, sy = cam.shakeT > 0 ? (Math.random() - 0.5) * cam.shake : 0;
  scene.bg(c, scene);
  c.save(); c.translate(-Math.round(cam.x + sx), -Math.round(cam.y + sy));
  if (scene.back) scene.back.call(scene, c);
  for (const g of scene.grounds) { const ao = c.createLinearGradient(0, g[2] - 70, 0, g[2]); ao.addColorStop(0, 'rgba(40,20,70,0)'); ao.addColorStop(1, 'rgba(40,20,70,.2)'); c.fillStyle = ao; c.fillRect(g[0], g[2] - 70, g[1] - g[0], 70); }
  const shWas = SHADE.on;
  for (const g of scene.grounds) drawGround(c, g[0], g[2], g[1] - g[0], g[3] || scene.ground, (scene.h || H) + 60);
  SHADE.on = shWas;
  for (const p of scene.plats || []) if ((!p.cond || p.cond()) && !p.gone && p.s !== 'awning' && p.s !== 'cloud') { c.fillStyle = 'rgba(30,15,60,.16)'; ell(c, p.x + p.w / 2, p.y + 26, p.w * 0.5, 9); c.fill(); }
  if (scene.mid) scene.mid.call(scene, c);
  for (const l of scene.ladders || []) drawLadder(c, l, scene.ladderStyle || 'wood');
  for (const p of scene.plats || []) if (!p.cond || p.cond()) drawPlat(c, p);
  for (const cr of crates) drawCrate(c, cr);
  const acts = activeActors();
  for (const a of acts) if (a.behind) drawActor(c, a);
  for (const a of acts) if (!a.behind && !a.front) drawActor(c, a);
  drawPickups(c);
  for (const h of hazards) h.draw(c);
  // the player
  if (!(P.hurtT > 0 && Math.floor(T * 16) % 2)) {
    c.save(); c.translate(P.x, P.y); c.scale(AV, AV);
    const air = !P.onGround && !P.climb;
    if (!storyDrawPlayer2D(c)) drawAvatar(c, playerLook(), { facing: P.facing, walk: P.walk, moving: (P.onGround && Math.abs(P.vx) > 30) || (P.climb && Math.abs(P.vy) > 1), air, t: T, mood: P.hurtT > 0.5 ? 'wow' : (isTalking('me') && dlg.mood) || null, talking: isTalking('me'), squash: P.squash, spin: air ? clamp(P.vx / SPEED, -1, 1) * 0.12 : 0 });
    c.restore();
  }
  storyDrawPet2D(c);
  for (const a of acts) if (a.front) drawActor(c, a);
  drawProjectiles(c);
  if (scene.front) scene.front.call(scene, c);
  drawParticles(c);
  if (P.target != null && !paused) { c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2.5; const r = 8 + Math.sin(T * 8) * 2; ell(c, P.target, P.y + 2, r * 1.6, r * 0.5); c.stroke(); }
  c.restore();
  if (scene.dark) drawDarkness(c);
  if (scene.fore) scene.fore.call(scene, c, scene);
  if (scene.fx) scene.fx(c);
}
function drawWorldUI(c) {
  c.setTransform(scaleK, 0, 0, scaleK, 0, 0);
  const shadeWas = SHADE.on; SHADE.on = false;
  const r3 = typeof r3Active === 'function' && r3Active();   // over the 3D view the camera is not rounded to whole pixels, so this layer must not be either
  c.save(); c.translate(r3 ? -cam.x : -Math.round(cam.x), r3 ? -cam.y : -Math.round(cam.y));
  const n = !paused && !STORY.cut && nearestActor();
  if (n) drawHint(c, n);
  drawExitArrows(c);
  drawDialog(c);
  c.restore();
  if (sceneTitle && sceneTitle.t < 2.4) drawSceneTitle(c);
  if (popItem) drawPopItem(c);
  storyDrawUI(c);
  SHADE.on = shadeWas;
}
function drawHint(c, n) {
  const label = n.hint || (n.door ? (n.name === 'Exit' ? 'Exit' : `Go in: ${n.name}`) : n.read ? `Read: ${n.name}` : n.puzzle ? `Look at: ${n.name}` : n.look ? `Talk: ${n.name}` : n.name);
  let by = n.y - actorH(n) - 14 + Math.sin(T * 4) * 3;
  const key = !TOUCH;                                             // touch screens have no E key to press: just the label
  c.font = '800 15px Nunito, sans-serif'; const tw = c.measureText(label).width + (key ? 46 : 26);
  const bx = clamp(n.x - tw / 2, cam.x + 8, cam.x + W - tw - 8);
  // never sit on the player's own face (things at the player's feet): hop above their head instead
  if (bx < P.x + 36 && bx + tw > P.x - 36 && by > P.y - PH - 12 && by - 30 < P.y - 44) by = P.y - PH - 18;
  by = Math.max(by, cam.y + uiTop(bx - cam.x, bx - cam.x + tw) + 34);
  rr(c, bx, by - 30, tw, 30, 15); fs(c, '#fff6e0', 2.5);
  c.fillStyle = INK; c.textBaseline = 'middle';
  if (key) { rr(c, bx + 6, by - 25, 20, 20, 5); fs(c, '#ffd25a', 2); c.fillStyle = INK; c.textAlign = 'center'; c.fillText('E', bx + 16, by - 14.5); }
  c.textAlign = 'left'; c.fillText(label, bx + (key ? 33 : 13), by - 14.5);
}
function drawExitArrows(c) {
  const ex = scene.exits || {};
  for (const side of ['left', 'right']) {
    const e = ex[side]; if (!e) continue;
    const near = side === 'left' ? P.x < 220 : P.x > scene.w - 220;
    if (!near || (e.cond && !e.cond())) continue;
    // the arrow floats above head height at the edge, and goes faint when the player is standing right at it, so it never sits on their face
    const x = side === 'left' ? cam.x + 34 : cam.x + W - 34, y = clamp(P.y - PH - 46, cam.y + 96, cam.y + H - 80) + Math.sin(T * 5) * 4;
    const to = SCENES[e.to] ? SCENES[e.to].name : '';
    c.globalAlpha = Math.abs(P.x - x) < 80 ? 0.4 : 1;
    c.save(); c.translate(x + (side === 'left' ? -1 : 1) * Math.sin(T * 6) * 4, y);
    c.beginPath(); const d = side === 'left' ? -1 : 1; c.moveTo(d * 18, 0); c.lineTo(-d * 6, -18); c.lineTo(-d * 6, 18); c.closePath(); fs(c, '#fff6e0', 3);
    c.restore();
    c.font = '800 13px Nunito, sans-serif'; c.textAlign = side === 'left' ? 'left' : 'right'; c.textBaseline = 'middle';
    c.lineWidth = 4; c.strokeStyle = INK; c.strokeText(to, x + (side === 'left' ? -12 : 12), y + 32); c.fillStyle = '#fff6e0'; c.fillText(to, x + (side === 'left' ? -12 : 12), y + 32);
    c.globalAlpha = 1;
  }
}
function drawSceneTitle(c) {
  const k = sceneTitle.t, a = k < 0.3 ? k / 0.3 : k > 1.9 ? Math.max(0, (2.4 - k) / 0.5) : 1;
  c.save(); c.setTransform(scaleK, 0, 0, scaleK, 0, 0); c.globalAlpha = a;
  c.font = '800 26px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.lineWidth = 7; c.strokeStyle = INK; c.strokeText(sceneTitle.text, W / 2, H - 30 + (1 - a) * 10); c.fillStyle = '#fff6e0'; c.fillText(sceneTitle.text, W / 2, H - 30 + (1 - a) * 10);
  c.restore();
}
function drawPopItem(c) {
  const p = popItem, it = ITEMS[p.id]; if (!it || p.t > 1.5) { popItem = null; return; }
  const k = p.t, s = k < 0.25 ? k / 0.25 * 1.2 : k < 0.4 ? 1.2 - (k - 0.25) : 1.05, a = k > 1.1 ? (1.5 - k) / 0.4 : 1;
  const tx = lerp(W / 2, W - 140, Math.max(0, (k - 1.0) / 0.5)), ty = lerp(H / 2 - 40, 30, Math.max(0, (k - 1.0) / 0.5));
  c.save(); c.globalAlpha = Math.max(0, a); c.translate(tx, ty);
  const rg = c.createRadialGradient(0, 0, 0, 0, 0, 90); rg.addColorStop(0, 'rgba(255,240,170,.8)'); rg.addColorStop(1, 'rgba(255,240,170,0)'); c.fillStyle = rg; circ(c, 0, 0, 90); c.fill();
  c.save(); c.rotate(T); c.fillStyle = 'rgba(255,255,255,.4)'; for (let i = 0; i < 8; i++) { c.rotate(TAU / 8); c.beginPath(); c.moveTo(0, 0); c.lineTo(-8, -90); c.lineTo(8, -90); c.fill(); } c.restore();
  c.scale(s * 1.4, s * 1.4); c.translate(-32, -32); it.icon(c, T);
  c.restore();
}
function drawDarkness(c) {
  const d = dctx;
  d.globalCompositeOperation = 'source-over'; d.clearRect(0, 0, W, H);
  d.fillStyle = scene.darkColor || 'rgba(6,2,18,.88)'; d.fillRect(0, 0, W, H);
  d.globalCompositeOperation = 'destination-out';
  const hole = (x, y, r) => { const g = d.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.55, 'rgba(0,0,0,.8)'); g.addColorStop(1, 'rgba(0,0,0,0)'); d.fillStyle = g; circ(d, x, y, r); d.fill(); };
  hole(P.x - cam.x, P.y - 50 - cam.y, Math.max(scene.playerLight || 200, (P.mods && P.mods.light) || 0));
  for (const [x, y, r] of (scene.lights ? scene.lights() : [])) hole(x - cam.x, y - cam.y, r);
  for (const p of scene.pickups || []) if (!S.collected[p.key] && !p.hidden) hole(p.x - cam.x, p.y - cam.y, 60);
  d.globalCompositeOperation = 'source-over';
  c.drawImage(dark, 0, 0, W, H);
}
function drawProjectiles(c) { for (const p of projectiles) { if (p.draw) { p.draw(c, p); continue; } circ(c, p.x, p.y, 11); fs(c, '#fff'); c.fillStyle = 'rgba(160,200,255,.6)'; circ(c, p.x - 3, p.y - 3, 4); c.fill(); } }
function updateProjectiles(dt) {
  for (const p of projectiles) {
    if (p.update) { p.update(dt, p); continue; }
    p.vy += (p.g ?? 700) * dt; p.x += p.vx * dt; p.y += p.vy * dt;
    if (hitCircle(p.x, p.y, p.r || 11)) { hurt(p.x, 0.8); p.dead = true; burst(p.x, p.y, ['#fff', '#cfe0ff'], 10); }
    if (p.y > (p.floor || (scene.h || H) - 80)) { p.dead = true; burst(p.x, p.y, ['#fff', '#cfe0ff'], 8); }
  }
  projectiles = projectiles.filter((p) => !p.dead);
}
// ---------------- post-processing: bloom, grading, vignette, texture ----------------
const POST = { on: true, level: 2, slow: 0, fast: 0, small: document.createElement('canvas'), grain: null, blurOK: null, vig: null };
POST.small.width = 320; POST.small.height = 180;
const GRADES = {
  hub: { top: 'rgba(255,196,120,.32)', bot: 'rgba(60,90,170,.22)', bloom: 0.28, vig: 0.3 },
  cove: { top: 'rgba(255,190,110,.34)', bot: 'rgba(40,110,170,.22)', bloom: 0.3, vig: 0.3 },
  moss: { top: 'rgba(120,90,255,.26)', bot: 'rgba(20,160,140,.28)', bloom: 0.55, vig: 0.42 },
  frost: { top: 'rgba(200,230,255,.3)', bot: 'rgba(80,110,210,.22)', bloom: 0.34, vig: 0.3 },
  comet: { top: 'rgba(255,170,220,.26)', bot: 'rgba(80,60,200,.3)', bloom: 0.48, vig: 0.4 },
  map: { top: 'rgba(255,220,150,.26)', bot: 'rgba(20,70,160,.26)', bloom: 0.26, vig: 0.34 },
};
function postInit() {
  // grain texture
  const g = document.createElement('canvas'); g.width = g.height = 160; const gc = g.getContext('2d'); const id = gc.createImageData(160, 160);
  for (let i = 0; i < id.data.length; i += 4) { const v = 110 + Math.random() * 40; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
  gc.putImageData(id, 0, 0); POST.grain = g;
  // can this browser blur on a canvas?
  const t = document.createElement('canvas'); t.width = t.height = 9; const tc = t.getContext('2d');
  tc.filter = 'blur(2px)'; tc.fillStyle = '#fff'; tc.fillRect(4, 4, 1, 1);
  POST.blurOK = tc.filter === 'blur(2px)' && tc.getImageData(2, 4, 1, 1).data[3] > 0;
}
// adaptive quality: if frames stay slow, step down (2: full; 1: no bloom, 85% res; 0: 70% res)
let sceneAge = 0, lastDrop = -99;
function qualityTick(dt) {
  if (mode !== 'play' || modalOpen()) return;
  sceneAge += dt;
  if (sceneAge < 2.5 || T - lastDrop < 6) return;          // let caches build first
  POST.slow = POST.slow * 0.97 + (dt > 1 / 40 ? 1 : 0) * 0.03;
  if (POST.slow > 0.6 && POST.level > 0) { POST.level--; POST.slow = 0; lastDrop = T; layout(); }
}
function postOverlay(gr, cw, ch) {
  const key = cw + 'x' + ch + JSON.stringify(gr);
  if (POST.ovKey === key) return POST.ov;
  const ov = POST.ov || (POST.ov = document.createElement('canvas')); ov.width = cw; ov.height = ch;
  const o = ov.getContext('2d');
  const v = o.createRadialGradient(cw / 2, ch * 0.45, Math.min(cw, ch) * 0.5, cw / 2, ch / 2, Math.max(cw, ch) * 0.75);
  v.addColorStop(0, 'rgba(20,10,40,0)'); v.addColorStop(1, `rgba(20,10,40,${gr.vig})`);
  o.fillStyle = v; o.fillRect(0, 0, cw, ch);
  const gl = POST.gl || (POST.gl = document.createElement('canvas')); gl.width = 64; gl.height = 36;
  const g2 = gl.getContext('2d'); const lg = g2.createLinearGradient(0, 0, 16, 36); lg.addColorStop(0, gr.top); lg.addColorStop(1, gr.bot); g2.clearRect(0, 0, 64, 36); g2.fillStyle = lg; g2.fillRect(0, 0, 64, 36);
  POST.ovKey = key; return ov;
}
function postFx(c, key) {
  if (!POST.on) return;
  const gr = (scene && mode === 'play' && (scene.grade || (ISLANDS[scene.island] && ISLANDS[scene.island].grade))) || GRADES[key] || GRADES.hub;
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
  const cw = canvas.width, ch = canvas.height;
  // bloom: bright things (lamps, sun, glowing plants) glow
  if (POST.blurOK && POST.level >= 2 && gr.bloom > 0) {
    const sc = POST.small.getContext('2d');
    sc.filter = 'brightness(0.72) contrast(2.6) saturate(1.4) blur(6px)'; sc.globalCompositeOperation = 'copy';
    sc.drawImage(canvas, 0, 0, 320, 180); sc.filter = 'none'; sc.globalCompositeOperation = 'source-over';
    c.globalCompositeOperation = 'screen'; c.globalAlpha = gr.bloom * 1.5; c.drawImage(POST.small, 0, 0, cw, ch);
  }
  const ov = postOverlay(gr, cw, ch);
  // warm light from above, cool shade below
  c.globalAlpha = 0.5; c.globalCompositeOperation = 'soft-light'; c.drawImage(POST.gl, 0, 0, cw, ch);
  // paper grain
  if (POST.level >= 1) { c.globalCompositeOperation = 'overlay'; c.globalAlpha = 0.06; c.fillStyle = POST.grainPat || (POST.grainPat = c.createPattern(POST.grain, 'repeat')); c.fillRect(0, 0, cw, ch); }
  // vignette
  c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.drawImage(ov, 0, 0);
  c.restore();
}
function render() {
  ctx.setTransform(scaleK, 0, 0, scaleK, 0, 0);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const use3d = typeof r3Active === 'function' && r3Active();
  const sky = mode === 'title' || mode === 'creator' || mode === 'rally';
  const map3d = mode === 'map' && R3.ok && !R3.off;
  if (R3.cv) R3.cv.style.visibility = use3d || map3d || (sky && R3.ok && !R3.off) ? 'visible' : 'hidden';
  if (sky) {
    ctx.clearRect(0, 0, W + 1, H + 1);
    drawAirway(ctx, R3.dt || 1 / 60);
  } else if (map3d) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.setTransform(scaleK, 0, 0, scaleK, 0, 0);
    rmFrame(R3.dt || 1 / 60); drawMapOverlay(ctx);
  }
  else if (use3d) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.setTransform(scaleK, 0, 0, scaleK, 0, 0);
    r3Frame(R3.dt || 1 / 60); drawWorldOverlay(ctx); drawWorldUI(ctx);
  }
  else if (mode === 'play' && scene) { drawWorld(ctx); postFx(ctx, scene.island); drawWorldUI(ctx); }
  else { drawMap(ctx); postFx(ctx, 'map'); }
  if (creatorPreview && creatorPreview.isConnected) {
    const c = creatorPreview.getContext('2d');
    c.setTransform(3, 0, 0, 3, 0, 0); c.clearRect(0, 0, 300, 330);
    const height = AV3 ? AV3.dims(draft.look).headY : 70;
    const tallHat = ['wizard','tophat','chef'].includes(draft.look.hat);
    const zoom = draft.zoom ? (tallHat ? 3.7 : 4.6) : tallHat ? 2.3 : 2.83;
    c.translate(150, draft.zoom ? 168 + height * zoom * 96 / 110 : 306);
    c.scale(zoom, zoom); c.lineJoin = 'round'; c.lineCap = 'round';
    drawAvatar(c, draft.look, { facing: Math.cos(draft.yaw) < 0 ? -1 : 1, yaw: draft.yaw, t: T, hd: true, live: true });
  }
  drawPreviews();
  if (islandCardCv && islandCardCv.cv.isConnected) {
    const c = islandCardCv.cv.getContext('2d'), I = ISLANDS[islandCardCv.id];
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineJoin = 'round'; c.lineCap = 'round';
    if (I.cardArt) I.cardArt(c, T, 500, 180); else { c.fillStyle = vgrad(c, 0, 180, ['#7cc8ef', '#3c9fd0']); c.fillRect(0, 0, 500, 180); c.translate(250, 120); if (I.mapArt) { c.scale(1.2, 1.2); I.mapArt(c, T); } }
  }
  if (noteArt && noteArt.cv.isConnected) { const c = noteArt.cv.getContext('2d'); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, noteArt.n.w || 440, noteArt.n.h || 200); noteArt.n.draw(c, noteArt.n.w || 440, noteArt.n.h || 200, T); }
  if (fade.a > 0) {
    if (mode === 'play' && scene) {
      // scene changes close and open as a circle around the player
      const k = fade.a, e = fade.dir === 1 ? k * k : 1 - (1 - k) * (1 - k);
      const ix = clamp(P.x - cam.x, 40, W - 40), iy = clamp(P.y - 62 - cam.y, 40, H - 40), ir = Math.max(0, (Math.hypot(Math.max(ix, W - ix), Math.max(iy, H - iy)) + 30) * (1 - e));
      ctx.fillStyle = '#101830'; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.moveTo(ix + ir, iy); ctx.arc(ix, iy, ir, 0, TAU, true); ctx.fill('evenodd');
      if (ir > 2) { ctx.strokeStyle = 'rgba(16,24,48,.35)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(ix, iy, ir + 4, 0, TAU); ctx.stroke(); }
      if (k > 0.85) { ctx.fillStyle = `rgba(16,24,48,${(k - 0.85) / 0.15})`; ctx.fillRect(0, 0, W, H); }   // fully dark at the switch
    } else { ctx.fillStyle = `rgba(16,24,48,${fade.a})`; ctx.fillRect(0, 0, W, H); }
  }
  if (flashFx.a > 0) { ctx.globalAlpha = flashFx.a; ctx.fillStyle = flashFx.col; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
}

// ---------------- update ----------------
function update(dt) {
  if (mode === 'rally') updateRally(dt);
  else if (mode === 'play' && scene) {
    if (!paused && !fade.dir && !modalOpen()) {
      const wdt = dt * worldTimeScale();
      movePlats(wdt);
      updatePlayer(dt);
      updateCrates(dt);
      for (const h of hazards) h.update(wdt);
      updatePickups();
      if (scene.update) scene.update(dt);
      updateProjectiles(wdt);
    }
    if (!fade.dir && !modalOpen()) updateActors(dt);
    if ((paused || modalOpen()) && scene.updatePaused) scene.updatePaused(dt);
    storyUpdate(dt, !paused && !fade.dir && !modalOpen());
    // the player's figure: celebrates a new item, looks at whoever is speaking (or at what is in reach), nods along; the listener nods back
    if (R3.player) {
      const fig = R3.player, sp = dlg && dlg.who && dlg.who !== 'me' ? dlgActor() : null, a = sp || (dlg ? lastTalkActor() : !P.target && Math.abs(P.vx) < 30 ? nearestActor() : null);
      fig.cheer = popItem && popItem.t < 0.9 ? 1 : 0;
      if (a && !a.door) { const lk = fig.gazeV || (fig.gazeV = { x: 0, y: 0 }); lk.x = a.x - P.x; lk.y = (a.y - actorH(a) * 0.72) - (P.y - 90); fig.gaze = lk; } else fig.gaze = null;
      fig.listen = !!sp;
      if (R3.heard && R3.heard !== R3.avatars.get(dlg && dlg.who === 'me' ? lastTalkActor() : null)) { R3.heard.listen = false; R3.heard = null; }
      if (dlg && dlg.who === 'me' && !dlg.choices) { const h = R3.avatars.get(lastTalkActor()); if (h) { h.listen = true; R3.heard = h; } }
    }
    // camera: looks a little ahead of the way the player is running, and does not pump up and down with every jump
    if (Math.abs(P.vx) > 80 && !P.climb) cam.lead += (P.facing * 42 - cam.lead) * (1 - Math.exp(-dt * 1.5));
    let tx = clamp(P.x - W / 2 + (scene.camOffset || 0) + cam.lead, 0, Math.max(0, scene.w - W)), ty = clamp(P.y - H * 0.64, 0, Math.max(0, (scene.h || H) - H));
    const ov = storyCam(tx, ty); if (ov) { tx = ov[0]; ty = ov[1]; }
    const sy = P.y - cam.y, calm = !ov && !P.onGround && !P.climb && sy - PH > 46 && sy < H - 70;   // in the air and well inside the frame: follow lazily
    cam.x += (tx - cam.x) * (1 - Math.exp(-dt * (ov ? 2.6 : 7))); cam.y += (ty - cam.y) * (1 - Math.exp(-dt * (ov ? 2.6 : calm ? 2 : 6)));
    if (cam.shakeT > 0) cam.shakeT -= dt; else cam.shake = 0;
    updateParticles(dt);
    updateDialog(dt);
    if (sceneTitle) sceneTitle.t += dt;
    if (popItem) popItem.t += dt;
  } else if (mode === 'map' || mode === 'title' || mode === 'creator') { updateMap(dt); if (S) storyUpdate(dt, false); }
  saveFlush();
  if (flashFx.a > 0) flashFx.a = Math.max(0, flashFx.a - dt * 1.5);
  if (fade.dir === 1) { fade.a = Math.min(1, fade.a + dt * 4.5); if (fade.a >= 1) { const cb = fade.cb; fade.cb = null; fade.dir = -1; if (cb) cb(); } }
  else if (fade.dir === -1) { fade.a = Math.max(0, fade.a - dt * 4.5); if (fade.a <= 0) fade.dir = 0; }
}
let last = performance.now();
function frame(now) {
  const elapsed = (now - last) / 1000; last = now;
  const dt = Math.min(1 / 30, elapsed);
  trackIslandTime(now, elapsed);
  T += dt; R3.dt = dt;
  try { update(dt); render(); photoCapture(); drawPuzzleFrame(dt); drawComicFrame(dt); qualityTick((now - (frame.prev || now)) / 1000); } catch (e) { console.error(e); }
  frame.prev = now;
  musicTick();
  requestAnimationFrame(frame);
}

// ---------------- input ----------------
function toLogical(e) { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; }
let pointerHeld = false, autoClimb = null;
canvas.addEventListener('pointerdown', (e) => {
  audioInit();
  const p = toLogical(e);
  if (mode === 'rally') { rallyPress(e); return; }
  if (mode === 'map') { if (modalOpen()) return; const id = mapIslandAt(p.x, p.y); if (id) flyTo(id); return; }
  if (mode !== 'play') return;
  if (dlg) { if (dlg.choices) { const i = choiceAt(p.x, p.y); if (i >= 0) pickChoice(i); return; } advanceDialog(); return; }
  if (paused || fade.dir || STORY.cut) return;
  const wx = p.x + cam.x, wy = p.y + cam.y;
  if (petClick(wx, wy)) return;
  for (const a of activeActors()) {
    if (!isInteractive(a) || a.passive) continue;
    const b = actorBox(a);
    if (wx > b.x1 - 10 && wx < b.x2 + 10 && wy > b.y1 - 10 && wy < b.y2 + 10) {
      if (inReach(a)) { P.target = null; interact(a); }
      else { const off = a.look ? Math.max(34, talkDist(a) - 8) : 34; P.target = clamp(a.x + (P.x < a.x ? -off : off), 20, scene.w - 20); P.pending = a;   // walk up to talking distance, not nose to nose
        if (a.y < P.y - 120 && P.onGround) jumpQueued = true; }
      return;
    }
  }
  const lad = (scene.ladders || []).find((l) => (!l.cond || l.cond()) && Math.abs(wx - l.x) < 36 && wy > l.top - 100 && wy < l.bot + 10);
  if (lad && Math.abs(P.x - lad.x) < 420 && (wy < P.y - 50 || (P.climb && wy > P.y))) { P.target = P.climb ? null : lad.x; autoClimb = { lad, y: wy < lad.top + 40 ? lad.top - 8 : wy > lad.bot - 20 ? lad.bot + 8 : wy }; return; }
  P.target = clamp(wx, 16, scene.w - 16); P.pending = null; autoClimb = null;
  if (wy < P.y - 110) jumpQueued = true;
  pointerHeld = true;
  if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  const p = toLogical(e);
  if (mode === 'map') { mapState.hover = modalOpen() ? null : mapIslandAt(p.x, p.y); canvas.style.cursor = mapState.hover ? 'pointer' : 'default'; return; }
  if (mode !== 'play' || !scene) return;
  if (dlg && dlg.choices) { dlg.hover = choiceAt(p.x, p.y); canvas.style.cursor = dlg.hover >= 0 ? 'pointer' : 'default'; return; }
  const wx = p.x + cam.x, wy = p.y + cam.y;
  const over = activeActors().some((a) => { if (!isInteractive(a) || a.passive) return false; const b = actorBox(a); return wx > b.x1 && wx < b.x2 && wy > b.y1 && wy < b.y2; });
  canvas.style.cursor = over ? 'pointer' : 'default';
  if (pointerHeld && !paused && !STORY.cut) P.target = clamp(wx, 16, scene.w - 16);
});
function releasePointer() { pointerHeld = false; }
window.addEventListener('pointerup', releasePointer);
window.addEventListener('pointercancel', releasePointer);
const _updatePlayer = updatePlayer;
updatePlayer = function (dt) {
  if (autoClimb && !paused) {
    const l = autoClimb.lad;
    if (Math.abs(P.x - l.x) < 10 && !P.climb) { P.climb = l; P.x = l.x; P.target = null; }
    if (P.climb === l) {
      const goUp = autoClimb.y < P.y - 4, goDown = autoClimb.y > P.y + 4;
      keys._au = goUp; keys._ad = goDown;
      if (!goUp && !goDown) { autoClimb = null; keys._au = keys._ad = false; }
    }
  }
  const su = keys.ArrowUp, sd = keys.ArrowDown, wasClimb = !!P.climb;
  if (keys._au) keys.ArrowUp = true; if (keys._ad) keys.ArrowDown = true;
  _updatePlayer(dt);
  keys.ArrowUp = su; keys.ArrowDown = sd;
  if (wasClimb && !P.climb) autoClimb = null;
  if (!P.climb && autoClimb && Math.abs(P.x - autoClimb.lad.x) > 10 && P.target == null) autoClimb = null;
  if (!P.climb) { keys._au = keys._ad = false; }
};
window.addEventListener('keydown', (e) => {
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
  audioInit();
  if (mode === 'rally') { rallyKey(e); return; }
  if (modalOpen()) {
    if (activePuzzle && puzzleKey(e.code)) { e.preventDefault(); return; }
    if (e.code === 'Escape' && (mode === 'play' || mode === 'map') && !UI.modal.querySelector('#bLand, #bAw, #bGo, #bComicNext')) closeModal();
    // the key that opened a window also closes it
    else if ((e.code === 'KeyB' || e.code === 'KeyI') && UI.modal.querySelector('.panel.bag')) closeModal();
    else if (e.code === 'KeyJ' && UI.modal.querySelector('.panel.journal') && !UI.modal.querySelector('#bWipe2')) closeModal();
    return;
  }
  if (mode === 'map') {
    if (mapState.to) return;
    const d = { ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0], ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1] }[e.code];
    if (d) { e.preventDefault(); const was = mapState.hover; mapState.hover = mapPick(d[0], d[1]); if (mapState.hover !== was) sfx('tick'); return; }
    if (['Enter', 'Space', 'KeyE'].includes(e.code)) { e.preventDefault(); if (mapState.hover) flyTo(mapState.hover); return; }
    if (e.code === 'Escape' || e.code === 'KeyM') { closeMap(); return; }
    if (e.code === 'KeyJ' && S) openJournal();
    return;
  }
  if (mode === 'play') {
    if (dlg) {
      if (dlg.choices) {
        // answers: a number key, or the arrow keys to move the highlight and Enter / Space / E to choose it
        const n = parseInt(e.key, 10), N = dlg.choices.length;
        if (n >= 1 && n <= N) pickChoice(n - 1);
        else if (e.code === 'ArrowDown' || e.code === 'KeyS') { e.preventDefault(); dlg.hover = dlg.hover < 0 ? 0 : (dlg.hover + 1) % N; sfx('tick'); }
        else if (e.code === 'ArrowUp' || e.code === 'KeyW') { e.preventDefault(); dlg.hover = dlg.hover <= 0 ? N - 1 : dlg.hover - 1; sfx('tick'); }
        else if (['Enter', 'Space', 'KeyE'].includes(e.code)) { e.preventDefault(); if (dlg.hover >= 0) pickChoice(dlg.hover); else { dlg.hover = 0; sfx('tick'); } }
        return;
      }
      if (['Space', 'Enter', 'KeyE'].includes(e.code)) { e.preventDefault(); advanceDialog(); } return;
    }
    if (STORY.cut) { if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault(); return; }
    if (e.code === 'KeyL' && !e.repeat) { $('btnLeads').click(); return; }
    if (e.code === 'KeyQ') usePower();
    // up at a door goes through it (Space still jumps)
    if ((e.code === 'ArrowUp' || e.code === 'KeyW') && !e.repeat && P.onGround && !P.climb && !paused) {
      const n = nearestActor();
      if (n && n.door && !(scene.ladders || []).some((l) => (!l.cond || l.cond()) && Math.abs(P.x - l.x) < 20)) { e.preventDefault(); interact(n); return; }
    }
    if (e.code === 'Space' || ((e.code === 'ArrowUp' || e.code === 'KeyW') && !(scene.ladders || []).some((l) => Math.abs(P.x - l.x) < 20))) { e.preventDefault(); if (!e.repeat) jumpQueued = true; }
    if (e.code === 'KeyE' || e.code === 'Enter') { const n = nearestActor(); if (n) interact(n); }
    if (e.code === 'KeyB' || e.code === 'KeyI') openBag();
    if (e.code === 'KeyJ') openJournal();
    if (e.code === 'KeyM') openMap(true);
  }
  if (e.code.startsWith('Arrow')) e.preventDefault();
  keys[e.code] = true;
  if (e.code === 'ArrowUp' || e.code === 'KeyW') autoClimb = null;
});
window.addEventListener('keyup', (e) => { keys[e.code] = false; });
window.addEventListener('blur', () => { clearMovement(); if (mode === 'rally' && !modalOpen()) pauseRally(); });

// ---------------- boot ----------------
function boot() {
  postInstall();
  ['hud', 'place', 'placeIsland', 'placeScene', 'toast', 'modal', 'modalBody', 'copyBtn'].forEach((k) => UI[k] = $(k));
  try { soundOn = localStorage.getItem('driftwind-sound') !== '0'; } catch (e) { }
  $('btnRace').onclick = () => { if (mapReady()) startRally('map'); };
  $('pauseFlight').onclick = pauseRally;
  $('btnLeads').onclick = () => {
    if (mode === 'play' && scene && voyageBooks[scene.island] && !dlg && !STORY.cut && !fade.dir) openAtlas(scene.island);
  };
  $('btnBag').onclick = openBag;
  $('btnLog').onclick = () => { if (S) openJournal(); };
  $('btnAccount').onclick = openAccountModal;
  if ($('btnPower')) $('btnPower').onclick = usePower;
  $('btnMap').onclick = () => { if (mode === 'map') closeMap(); else if (!dlg) openMap(true); };
  // a button clicked with the mouse must not keep the keyboard: otherwise the next Space (jump) presses it again
  $('stage').addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('#hud button, #copyBtn'); if (b && e.detail > 0) b.blur(); });
  $('btnSound').onclick = () => { audioInit(); setSound(!soundOn); updateHud(); };
  UI.copyBtn.onclick = () => { const a = UI.copyBtn._actor; if (a) { const keep = dlg; dlg = null; paused = false; updateCopyBtn(); openCopyOutfit(a); void keep; } };
  window.addEventListener('resize', layout);
  window.addEventListener('pagehide', saveFlush); document.addEventListener('visibilitychange', () => { if (document.hidden) saveFlush(); });
  r3Init(); layout(); postInit(); if (typeof accountBoot === 'function') accountBoot();
  const go = () => { showTitle(); requestAnimationFrame(frame); };
  if (document.fonts && document.fonts.load) Promise.race([Promise.all([document.fonts.load('800 20px Sniglet'), document.fonts.load('700 16px Nunito'), document.fonts.load('800 16px Nunito')]), new Promise((r) => setTimeout(r, 1500))]).then(go, go);
  else go();
}
