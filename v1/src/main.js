// ============================================================
// MAIN — screens, input, map, loop
// ============================================================
const $ = (id) => document.getElementById(id);
const UI = {};
const canvas = $('game'), ctx = canvas.getContext('2d');
const dark = document.createElement('canvas'); dark.width = W; dark.height = H; const dctx = dark.getContext('2d');
let scaleK = 1, DPR = 1;

function layout() {
  const app = $('app'), stage = $('stage');
  const r = app.getBoundingClientRect();
  const sw = Math.max(280, Math.min(r.width, (r.height) * 16 / 9));
  stage.style.width = sw + 'px'; stage.style.height = (sw * 9 / 16) + 'px';
  stage.style.fontSize = (sw / 960 * 16) + 'px';
  DPR = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(sw * DPR); canvas.height = Math.round(sw * 9 / 16 * DPR);
  scaleK = canvas.width / W;
  $('rotate').hidden = !(window.innerHeight > window.innerWidth && window.innerWidth < 700);
}

// ---------------- toast ----------------
let toastTimer = null, lastToast = '', lastToastAt = 0;
function toast(msg, item) {
  if (msg === lastToast && performance.now() - lastToastAt < 2000) return;
  lastToast = msg; lastToastAt = performance.now();
  const t = UI.toast; t.innerHTML = '';
  if (item) { const cv = iconCanvas(item, 30); t.appendChild(cv); }
  const sp = document.createElement('span'); sp.textContent = msg; t.appendChild(sp);
  t.hidden = false; t.classList.remove('pop'); void t.offsetWidth; t.classList.add('pop');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 2800);
}
function iconCanvas(item, px) {
  const cv = document.createElement('canvas'); cv.width = px * 2; cv.height = px * 2; cv.style.width = px + 'px'; cv.style.height = px + 'px';
  const c = cv.getContext('2d'); c.scale(px * 2 / 64, px * 2 / 64); c.lineJoin = 'round'; item.icon(c); return cv;
}

// ---------------- HUD ----------------
function updateHud() {
  const inPlay = mode === 'play';
  UI.hud.hidden = !(inPlay || mode === 'map');
  UI.place.hidden = !inPlay;
  if (inPlay && scene) { UI.placeIsland.textContent = ISLANDS[scene.island].name; UI.placeScene.textContent = scene.name; }
  $('btnBag').hidden = !inPlay; $('btnMap').hidden = !inPlay;
  $('btnSound').setAttribute('aria-pressed', soundOn ? 'true' : 'false');
  $('btnSound').querySelector('span').textContent = soundOn ? 'Sound on' : 'Sound off';
}

// ---------------- modal ----------------
function openModal(html, cls = '') {
  UI.modal.className = 'modal ' + cls; UI.modalBody.innerHTML = html; UI.modal.hidden = false; paused = true;
  const first = UI.modalBody.querySelector('button, input'); if (first) setTimeout(() => first.focus({ preventScroll: true }), 30);
}
function closeModal() { UI.modal.hidden = true; UI.modalBody.innerHTML = ''; paused = !!dlg; }

// ---------------- title ----------------
function showTitle() {
  mode = 'title'; updateHud(); setMusic('map');
  const sv = loadGame();
  openModal(`
    <div class="title-card">
      <p class="eyebrow">An island-hopping adventure</p>
      <h1 class="logo"><span>Driftwind</span><span>Isles</span></h1>
      <p class="lede">Hop aboard the Kitefish, sail the sky between islands, and help each one with its trouble. Every solved island earns a stamp in your travel log.</p>
      <div class="row">
        ${sv ? `<button class="btn big primary" id="bContinue">Continue as ${esc(sv.name)}</button>` : ''}
        <button class="btn big ${sv ? '' : 'primary'}" id="bNew">${sv ? 'New adventure' : 'Start adventure'}</button>
      </div>
      <p class="keys">Move: click where to go, or A/D or arrows · Jump: click above you, or Space · Talk and use: click, or E</p>
    </div>`, 'title');
  if (sv) $('bContinue').onclick = () => { audioInit(); S = sv; S.collected = S.collected || {}; closeModal(); resumeGame(); };
  $('bNew').onclick = () => {
    audioInit();
    if (sv) {
      UI.modalBody.querySelector('.row').innerHTML = `<p class="warn">Starting over erases ${esc(sv.name)}’s stamps and items.</p><button class="btn big danger" id="bWipe">Erase and start over</button><button class="btn big" id="bBack">Keep my save</button>`;
      $('bWipe').onclick = () => { wipeGame(); openCreator(); };
      $('bBack').onclick = showTitle;
    } else openCreator();
  };
}
function esc(s) { return String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])); }
function resumeGame() {
  if (S.scene && SCENES[S.scene]) { mode = 'play'; goScene(S.scene, S.spawn || { x: 200, y: 460 }, true); updateHud(); }
  else openMap(false);
}

// ---------------- character creator ----------------
const ADJ = ['Brave', 'Swift', 'Lucky', 'Clever', 'Jolly', 'Daring', 'Misty', 'Sunny', 'Bold', 'Quiet', 'Fizzy', 'Plucky', 'Breezy', 'Wobbly', 'Cosmic', 'Sleepy'];
const NOUN = ['Puffin', 'Otter', 'Comet', 'Pebble', 'Falcon', 'Badger', 'Kelp', 'Lantern', 'Sparrow', 'Walrus', 'Biscuit', 'Narwhal', 'Acorn', 'Kite', 'Pickle', 'Gecko'];
const OPTS = {
  skin: ['#f6d2b0', '#f2c9a0', '#e7b48e', '#c98d62', '#a86e48', '#7a4e32', '#5a3a26'],
  hairColor: ['#2a1a14', '#6a3a22', '#c98a3a', '#f0d27a', '#e8524a', '#9b7bff', '#62c6c9', '#e8e8f0'],
  hair: ['tuft', 'bob', 'curly', 'spiky', 'long', 'bald'],
  hat: ['none', 'cap', 'beanie', 'flower', 'bandana', 'crown', 'tophat'],
  hatColor: ['#e8524a', '#4a7bd8', '#ffd25a', '#4fb06a', '#ff8fb8', '#3a3350'],
  shirt: ['#e8524a', '#ff8a5b', '#ffd25a', '#4fb06a', '#62c6c9', '#4a7bd8', '#7a5ac8', '#fff3d6'],
  pattern: ['plain', 'stripe', 'star'],
  pants: ['#3a3350', '#2f5f9a', '#7a5238', '#4fb06a', '#e8524a', '#e9d2a8'],
  scarf: [null, '#ffd25a', '#e8524a', '#62c6c9', '#9b7bff'],
};
const LABELS = { hair: { tuft: 'Tuft', bob: 'Bob', curly: 'Curly', spiky: 'Spiky', long: 'Long', bald: 'None' }, hat: { none: 'None', cap: 'Cap', beanie: 'Beanie', flower: 'Flower', bandana: 'Bandana', crown: 'Crown', tophat: 'Top hat' }, pattern: { plain: 'Plain', stripe: 'Stripes', star: 'Star' } };
function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
function randomLook() { return { skin: rnd(OPTS.skin), hairColor: rnd(OPTS.hairColor), hair: rnd(OPTS.hair.slice(0, 5)), hat: rnd(OPTS.hat), hatColor: rnd(OPTS.hatColor), shirt: rnd(OPTS.shirt), pattern: rnd(OPTS.pattern), pants: rnd(OPTS.pants), scarf: rnd(OPTS.scarf) }; }
function randomName() { return rnd(ADJ) + ' ' + rnd(NOUN); }
let draft = null, creatorPreview = null;
function openCreator(editing) {
  mode = 'creator'; updateHud();
  draft = editing ? { look: { ...S.look }, name: S.name } : { look: randomLook(), name: randomName() };
  const row = (key, label, kind) => `<div class="opt"><span class="opt-label">${label}</span><div class="swatches" data-key="${key}">${OPTS[key].map((v, i) => kind === 'color'
    ? `<button class="sw" style="--c:${v || 'transparent'}" data-v="${i}" aria-label="${label} ${i + 1}">${v ? '' : '×'}</button>`
    : `<button class="chip" data-v="${i}">${LABELS[key][v]}</button>`).join('')}</div></div>`;
  openModal(`
    <div class="creator">
      <div class="preview"><canvas id="pv" width="240" height="300"></canvas>
        <button class="btn small" id="bShuffle">Surprise me</button></div>
      <div class="opts">
        <h2>${editing ? 'Change your outfit' : 'Who’s flying the Kitefish?'}</h2>
        <div class="namerow"><label for="nameIn" class="opt-label">Name</label><input id="nameIn" maxlength="18" value="${esc(draft.name)}" autocomplete="off"><button class="btn small" id="bName" aria-label="Random name">Roll</button></div>
        ${row('skin', 'Skin', 'color')}${row('hair', 'Hair', 'chip')}${row('hairColor', 'Hair color', 'color')}${row('hat', 'Hat', 'chip')}${row('hatColor', 'Hat color', 'color')}${row('shirt', 'Shirt', 'color')}${row('pattern', 'Pattern', 'chip')}${row('pants', 'Pants', 'color')}${row('scarf', 'Scarf', 'color')}
        <button class="btn big primary" id="bGo">${editing ? 'Save outfit' : 'Set sail'}</button>
      </div>
    </div>`, 'creator-modal');
  creatorPreview = $('pv');
  const sync = () => UI.modalBody.querySelectorAll('.swatches').forEach((g) => { const k = g.dataset.key; g.querySelectorAll('button').forEach((b) => b.classList.toggle('on', OPTS[k][+b.dataset.v] === draft.look[k] || (k === 'pattern' && !draft.look[k] && b.dataset.v === '0'))); });
  UI.modalBody.querySelectorAll('.swatches').forEach((g) => g.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; draft.look[g.dataset.key] = OPTS[g.dataset.key][+b.dataset.v]; sfx('tick'); sync(); }));
  sync();
  $('bShuffle').onclick = () => { draft.look = randomLook(); sfx('get'); sync(); };
  $('bName').onclick = () => { $('nameIn').value = randomName(); sfx('tick'); };
  $('bGo').onclick = () => {
    const name = ($('nameIn').value || '').trim() || randomName();
    if (editing) { S.look = draft.look; S.name = name; saveGame(); closeModal(); mode = 'play'; updateHud(); creatorPreview = null; return; }
    S = { v: 1, name, look: draft.look, scene: null, island: null, inv: [], flags: {}, stamps: [], collected: {} };
    saveGame(); creatorPreview = null; closeModal(); openMap(false);
  };
}

// ---------------- bag ----------------
function openBag() {
  if (mode !== 'play' || dlg) return;
  const items = S.inv.map((id) => ({ id, ...ITEMS[id] }));
  openModal(`<div class="panel"><div class="panel-head"><h2>Your bag</h2><button class="btn small" id="bClose">Close</button></div>
    ${items.length ? `<div class="bag-grid">${items.map((it, i) => `<button class="slot" data-i="${i}" aria-label="${esc(it.name)}"></button>`).join('')}</div><div class="bag-desc" id="bagDesc"><strong>${esc(items[0].name)}</strong><span>${esc(items[0].desc)}</span></div>`
      : `<p class="empty">Nothing in here yet but crumbs. Talk to people and explore. Useful things turn up.</p>`}
    <p class="hint">Items get used automatically when you talk to the right person or touch the right thing.</p></div>`, 'bag');
  UI.modalBody.querySelectorAll('.slot').forEach((b) => { const it = items[+b.dataset.i]; b.appendChild(iconCanvas(it, 52)); b.onclick = () => { UI.modalBody.querySelectorAll('.slot').forEach((x) => x.classList.remove('on')); b.classList.add('on'); $('bagDesc').innerHTML = `<strong>${esc(it.name)}</strong><span>${esc(it.desc)}</span>`; }; });
  const f = UI.modalBody.querySelector('.slot'); if (f) f.classList.add('on');
  $('bClose').onclick = closeModal;
}

// ---------------- travel log + stamps ----------------
function drawStamp(c, id, R) {
  const I = ISLANDS[id], col = I.stampColor;
  c.save(); c.lineJoin = 'round';
  circ(c, 0, 0, R); c.fillStyle = '#fff8ea'; c.fill();
  c.lineWidth = R * 0.07; c.strokeStyle = col; c.stroke();
  c.setLineDash([R * 0.08, R * 0.06]); circ(c, 0, 0, R * 0.84); c.lineWidth = R * 0.03; c.stroke(); c.setLineDash([]);
  c.save(); c.scale(R / 100, R / 100);
  if (id === 'cove') {
    gearShape(c, -22, 18, 30, 10, 0.2, '#f0c25e'); circ(c, 18, -10, 40); fs(c, '#fff', 4, col);
    c.lineWidth = 5; c.strokeStyle = INK; c.beginPath(); c.moveTo(18, -10); c.lineTo(18, -38); c.moveTo(18, -10); c.lineTo(36, -2); c.stroke();
    c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.moveTo(-60, 52); c.quadraticCurveTo(-40, 40, -20, 52); c.quadraticCurveTo(0, 64, 20, 52); c.quadraticCurveTo(40, 40, 60, 52); c.stroke();
  } else if (id === 'moss') { drawMoth(c, T, 0.85); }
  else if (id === 'frost') {
    c.strokeStyle = col; c.lineWidth = 7; c.lineCap = 'round';
    for (let i = 0; i < 6; i++) { c.save(); c.rotate(i * TAU / 6); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -52); c.moveTo(0, -30); c.lineTo(-14, -42); c.moveTo(0, -30); c.lineTo(14, -42); c.stroke(); c.restore(); }
    gearShape(c, 0, 0, 16, 8, T * 0.5, '#bfe6ff');
  }
  c.restore(); c.restore();
}
function openLog() {
  if (dlg) return;
  const prevMode = mode;
  const all = ['cove', 'moss', 'frost'];
  openModal(`<div class="panel log"><div class="panel-head"><h2>${esc(S.name)}’s travel log</h2><button class="btn small" id="bClose">Close</button></div>
    <p class="sub">${S.stamps.length} of 3 island stamps collected</p>
    <div class="stamps">${all.map((id) => `<div class="stamp ${S.stamps.includes(id) ? 'got' : ''}"><canvas width="220" height="220" data-id="${id}"></canvas><strong>${ISLANDS[id].name}</strong><span>${S.stamps.includes(id) ? 'Stamped' : (S.flags[id + '_seen'] ? 'In progress' : 'Not visited')}</span></div>`).join('')}</div>
    <div class="row">${prevMode === 'play' ? '<button class="btn" id="bOutfit">Change outfit</button>' : ''}<button class="btn" id="bErase">Start over</button></div></div>`, 'log-modal');
  UI.modalBody.querySelectorAll('.stamp canvas').forEach((cv) => {
    const c = cv.getContext('2d'); c.translate(110, 110);
    if (S.stamps.includes(cv.dataset.id)) { c.rotate(-0.12); drawStamp(c, cv.dataset.id, 100); }
    else { c.setLineDash([10, 8]); circ(c, 0, 0, 96); c.lineWidth = 4; c.strokeStyle = 'rgba(34,28,53,.25)'; c.stroke(); c.fillStyle = 'rgba(34,28,53,.3)'; c.font = '800 70px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 0, 4); }
  });
  $('bClose').onclick = () => { closeModal(); };
  if ($('bOutfit')) $('bOutfit').onclick = () => openCreator(true);
  $('bErase').onclick = () => {
    const r = UI.modalBody.querySelector('.log .row');
    r.innerHTML = `<p class="warn">This erases all stamps, items and progress.</p><button class="btn danger" id="bWipe2">Erase everything</button><button class="btn" id="bKeep">Keep playing</button>`;
    $('bWipe2').onclick = () => { wipeGame(); S = null; scene = null; closeModal(); showTitle(); };
    $('bKeep').onclick = openLog;
  };
}
function awardStamp(id) {
  if (S.stamps.includes(id)) return;
  S.stamps.push(id); saveGame();
  sfx('fanfare'); confetti(120);
  const done = S.stamps.length === 3;
  setTimeout(() => {
    openModal(`<div class="award"><canvas id="stampCv" width="300" height="300"></canvas>
      <p class="eyebrow">Island stamp earned</p><h2>${ISLANDS[id].name}</h2>
      <p>${done ? `That’s all three! ${esc(S.name)}, you’re officially the bravest traveler in the Driftwind chain. Keep an eye on the map: the fog in the north is starting to lift…` : `${3 - S.stamps.length} more island${3 - S.stamps.length > 1 ? 's' : ''} to go. Hop back on the Kitefish whenever you’re ready.`}</p>
      <div class="row"><button class="btn big primary" id="bAw">${done ? 'Wonderful!' : 'Keep exploring'}</button><button class="btn big" id="bAwMap">Open the map</button></div></div>`, 'award-modal');
    const cv = $('stampCv'), c = cv.getContext('2d'); let k = 0;
    const anim = () => { if (!cv.isConnected) return; k = Math.min(1, k + 0.06); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 300, 300); c.translate(150, 150); const s = 1 + (1 - k) * 1.4; c.scale(s, s); c.rotate(-0.15 * k); c.globalAlpha = k; drawStamp(c, id, 120); requestAnimationFrame(anim); };
    anim();
    $('bAw').onclick = closeModal; $('bAwMap').onclick = () => { closeModal(); openMap(true); };
  }, 600);
}

// ---------------- the sky map ----------------
const mapState = { x: 470, y: 450, from: null, to: null, t: 0, hover: null, target: null };
const FOG = { x: 170, y: 140 };
function openMap(fromIsland) {
  closeModal();
  mode = 'map'; dlg = null; UI.dialog.hidden = true; paused = false; updateHud(); setMusic('map');
  const here = S.island && ISLANDS[S.island];
  if (here) { mapState.x = here.map.x; mapState.y = here.map.y - 70; } else { mapState.x = 470; mapState.y = 450; }
  mapState.from = null; mapState.to = null;
  if (!S.flags.map_seen) {
    setTimeout(() => toast('Pick an island to fly to. Each one has a problem that needs solving.'), 400);
    S.flags.map_seen = true; saveGame();
  }
}
function mapIslandAt(x, y) { for (const id in ISLANDS) { const m = ISLANDS[id].map; if (Math.hypot(x - m.x, (y - m.y) * 1.4) < 110) return id; } return null; }
function flyTo(id) {
  if (mapState.to) return;
  sfx('whoosh');
  mapState.from = { x: mapState.x, y: mapState.y }; mapState.to = id; mapState.t = 0;
}
function landOn(id) {
  const I = ISLANDS[id];
  const go = () => { closeModal(); mode = 'play'; S.island = id; goScene(I.start, I.spawn); updateHud(); };
  if (!S.flags[id + '_seen']) {
    S.flags[id + '_seen'] = true; saveGame();
    openModal(`<div class="island-card" style="--ic:${I.stampColor}"><p class="eyebrow">Now landing</p><h2>${I.name}</h2><p class="tag">${I.tag}</p><p>${I.intro}</p><button class="btn big primary" id="bLand">Explore ${I.name.split(' ')[0]}</button></div>`, 'card-modal');
    $('bLand').onclick = go;
  } else go();
}
function updateMap(dt) {
  if (mapState.to) {
    mapState.t = Math.min(1, mapState.t + dt / 1.5);
    const m = ISLANDS[mapState.to].map, e = mapState.t < 0.5 ? 2 * mapState.t ** 2 : 1 - (-2 * mapState.t + 2) ** 2 / 2;
    mapState.x = lerp(mapState.from.x, m.x, e); mapState.y = lerp(mapState.from.y, m.y - 70, e) - Math.sin(e * Math.PI) * 60;
    if (mapState.t >= 1) { const id = mapState.to; mapState.to = null; landOn(id); }
  }
}
function drawIslandArt(c, id, x, y, hover) {
  c.save(); c.translate(x, y);
  const s = hover ? 1.06 : 1; c.scale(s, s);
  c.fillStyle = 'rgba(255,255,255,.25)'; ell(c, 0, 12, 128, 36); c.fill();
  if (id === 'cove') {
    ell(c, 0, 0, 115, 34); fs(c, '#f4dc9c'); ell(c, -6, -8, 90, 26); fs(c, '#6cc26a');
    rr(c, -14, -92, 28, 80, 3); fs(c, '#e7d6b8'); c.beginPath(); c.moveTo(-20, -90); c.lineTo(0, -114); c.lineTo(20, -90); c.closePath(); fs(c, '#3a7f8a'); circ(c, 0, -70, 9); fs(c, '#fff8ea', 2);
    house(c, -70, -10, 34, 26, '#ffd8a8', '#c0504a', { windows: 0, roofH: 16 }); house(c, 24, -10, 30, 22, '#bfe0d8', '#4a7bd8', { windows: 0, roofH: 14 });
    c.beginPath(); c.moveTo(70, -10); c.lineTo(76, -60); c.lineTo(88, -60); c.lineTo(94, -10); c.closePath(); fs(c, '#fff'); c.fillStyle = '#e8524a'; c.fillRect(74, -44, 18, 10); rr(c, 74, -70, 16, 12, 3); fs(c, '#ffe7a0', 2);
  } else if (id === 'moss') {
    ell(c, 0, 0, 115, 34); fs(c, '#3a6a5a'); ell(c, 0, -10, 95, 30); fs(c, '#1f5a4a');
    for (const [mx, sc, col] of [[-60, 0.9, '#5ee6d0'], [-10, 1.3, '#9b7bff'], [45, 1, '#ff8fd0']]) mushroom(c, mx, -10, sc, F('lantern_lit') ? 1 : 0.6, col);
    c.fillStyle = '#fbffb0'; for (let i = 0; i < 6; i++) { circ(c, Math.sin(T + i * 2) * 70, -40 + Math.cos(T * 1.3 + i) * 30, 2.5); c.fill(); }
  } else if (id === 'frost') {
    ell(c, 0, 0, 115, 34); fs(c, '#a9bfe0');
    c.beginPath(); c.moveTo(-100, -4); c.lineTo(-30, -110); c.lineTo(0, -80); c.lineTo(30, -124); c.lineTo(100, -4); c.closePath(); fs(c, '#8ea7d2');
    c.beginPath(); c.moveTo(-52, -76); c.lineTo(-30, -110); c.lineTo(-10, -86); c.lineTo(10, -100); c.lineTo(30, -124); c.lineTo(52, -90); c.lineTo(30, -96); c.lineTo(8, -84); c.lineTo(-12, -74); c.lineTo(-30, -90); c.closePath(); fs(c, '#fff', 2);
    c.beginPath(); c.arc(30, -126, 12, Math.PI, 0); fs(c, '#e9f0fa', 2);
    pine(c, -70, -6, 40, true); pine(c, 70, -6, 36, true);
  }
  c.restore();
  // label
  const I = ISLANDS[id], got = S && S.stamps.includes(id);
  c.font = '800 20px Sniglet, Nunito, sans-serif'; const tw = c.measureText(I.name).width + 34;
  rr(c, x - tw / 2, y + 30, tw, 34, 17); fs(c, hover ? '#ffd25a' : '#fff6e0', 3);
  c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(I.name, x, y + 48);
  if (got) { c.save(); c.translate(x + tw / 2 - 4, y + 26); c.rotate(-0.2); drawStamp(c, id, 22); c.restore(); }
}
function drawMap(c) {
  c.fillStyle = vgrad(c, 0, H, ['#3c9fd0', '#2a7fb8', '#1d5f94']); c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 2;
  for (let y = 20; y < H; y += 34) { c.beginPath(); for (let x = -40; x < W + 40; x += 60) { const xx = x + ((T * 12 + y * 3) % 60); c.moveTo(xx, y); c.quadraticCurveTo(xx + 15, y - 5, xx + 30, y); } c.stroke(); }
  // compass rose
  c.save(); c.translate(880, 470); c.globalAlpha = 0.85;
  circ(c, 0, 0, 40); fs(c, 'rgba(255,246,224,.15)', 2, 'rgba(255,246,224,.6)');
  for (let i = 0; i < 4; i++) { c.rotate(TAU / 4); c.beginPath(); c.moveTo(0, -36); c.lineTo(7, 0); c.lineTo(-7, 0); c.closePath(); c.fillStyle = i === 3 ? '#ffd25a' : '#fff6e0'; c.fill(); }
  c.fillStyle = '#fff6e0'; c.font = '800 13px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('N', 0, -46);
  c.restore();
  // dotted routes
  c.setLineDash([6, 10]); c.strokeStyle = 'rgba(255,246,224,.5)'; c.lineWidth = 3;
  const ids = Object.keys(ISLANDS);
  c.beginPath(); ids.forEach((id, i) => { const m = ISLANDS[id].map; i ? c.lineTo(m.x, m.y) : c.moveTo(m.x, m.y); }); c.stroke(); c.setLineDash([]);
  // fog island
  c.save(); c.globalAlpha = 0.85;
  for (let i = 0; i < 7; i++) { c.fillStyle = 'rgba(235,240,255,.55)'; circ(c, FOG.x + Math.sin(T * 0.3 + i) * 50 + (i - 3) * 22, FOG.y + Math.cos(T * 0.4 + i * 2) * 14, 44); c.fill(); }
  c.restore();
  c.font = '800 15px Sniglet, Nunito, sans-serif'; c.fillStyle = '#fff6e0'; c.textAlign = 'center'; c.fillText(S && S.stamps.length === 3 ? 'The fog is lifting…' : 'Uncharted', FOG.x, FOG.y + 70);
  for (const id of ids) drawIslandArt(c, id, ISLANDS[id].map.x, ISLANDS[id].map.y, mapState.hover === id && mode === 'map');
  // clouds over the sea
  for (let i = 0; i < 5; i++) { const x = ((i * 300 + T * 14) % 1300) - 200; cloud(c, x, 60 + (i % 3) * 150, 0.7, 'rgba(255,255,255,.55)'); }
  // the Kitefish
  if (mode === 'map' || mode === 'title' || mode === 'creator') { c.save(); c.translate(mapState.x, mapState.y); drawKitefish(c, T, 0.42); c.restore(); }
  if (mode === 'map' && !mapState.to) {
    c.font = '800 22px Sniglet, Nunito, sans-serif'; c.fillStyle = '#fff6e0'; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    c.fillText('Where to, captain?', 30, 510);
  }
}

// ---------------- rendering ----------------
function drawWorld(c) {
  scene.bg(c, scene);
  c.save(); c.translate(-Math.round(cam.x), -Math.round(cam.y));
  if (scene.back) scene.back.call(scene, c);
  for (const g of scene.grounds) drawGround(c, g[0], g[2], g[1] - g[0], g[3] || scene.ground, (scene.h || H) + 40);
  if (scene.mid) scene.mid.call(scene, c);
  for (const l of scene.ladders || []) drawLadder(c, l, scene.island === 'moss' ? 'vine' : 'wood');
  for (const p of scene.plats || []) if (!p.cond || p.cond()) drawPlat(c, p);
  for (const a of activeActors()) {
    if (!a.draw) continue;
    a.facing = P.x < a.x ? -1 : 1;
    c.save(); c.translate(a.x, a.y); a.draw(c, T, a); c.restore();
  }
  drawPickups(c);
  for (const h of hazards) h.draw(c);
  // the player
  if (!(P.hurtT > 0 && Math.floor(T * 16) % 2)) {
    c.save(); c.translate(P.x, P.y);
    drawAvatar(c, S.look, { facing: P.facing, walk: P.walk, moving: (P.onGround && Math.abs(P.vx) > 30) || (P.climb && Math.abs(P.vy) > 1), air: !P.onGround && !P.climb, t: T, mood: P.hurtT > 0.5 ? 'wow' : null });
    c.restore();
  }
  drawProjectiles(c);
  if (scene.front) scene.front.call(scene, c);
  drawParticles(c);
  // click target marker
  if (P.target != null && !paused) { c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2.5; const r = 8 + Math.sin(T * 8) * 2; ell(c, P.target, (P.onGround ? P.y : P.y) + 2, r * 1.6, r * 0.5); c.stroke(); }
  // hint bubble
  const n = !paused && nearestActor();
  if (n) {
    const label = n.door ? (n.name === 'Exit' ? 'Exit' : `Enter: ${n.name}`) : n.name === 'Steam Valve' ? 'Turn valve' : n.name === 'The Kitefish' ? 'Fly the Kitefish' : `Talk: ${n.name}`;
    const by = n.y - (n.h || 90) - 18 + Math.sin(T * 4) * 3;
    c.font = '800 15px Nunito, sans-serif'; const tw = c.measureText(label).width + 44;
    rr(c, n.x - tw / 2, by - 30, tw, 30, 15); fs(c, '#fff6e0', 2.5);
    c.beginPath(); c.moveTo(n.x - 7, by); c.lineTo(n.x, by + 8); c.lineTo(n.x + 7, by); c.closePath(); fs(c, '#fff6e0', 0);
    rr(c, n.x - tw / 2 + 6, by - 25, 20, 20, 5); fs(c, '#ffd25a', 2);
    c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('E', n.x - tw / 2 + 16, by - 14.5);
    c.textAlign = 'left'; c.fillText(label, n.x - tw / 2 + 32, by - 14.5);
  }
  c.restore();
  if (scene.dark) drawDarkness(c);
  if (scene.fx) scene.fx(c);
}
function drawDarkness(c) {
  const d = dctx;
  d.globalCompositeOperation = 'source-over'; d.clearRect(0, 0, W, H);
  d.fillStyle = 'rgba(6,2,18,.88)'; d.fillRect(0, 0, W, H);
  d.globalCompositeOperation = 'destination-out';
  const hole = (x, y, r) => { const g = d.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.55, 'rgba(0,0,0,.8)'); g.addColorStop(1, 'rgba(0,0,0,0)'); d.fillStyle = g; circ(d, x, y, r); d.fill(); };
  hole(P.x - cam.x, P.y - 40 - cam.y, 190);
  for (const [x, y, r] of scene.lights()) hole(x - cam.x, y - cam.y, r);
  for (const p of scene.pickups || []) if (!S.collected[p.key]) hole(p.x - cam.x, p.y - cam.y, 70);
  d.globalCompositeOperation = 'source-over';
  c.drawImage(dark, 0, 0, W, H);
}
function render() {
  ctx.setTransform(scaleK, 0, 0, scaleK, 0, 0);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (mode === 'play' && scene) drawWorld(ctx);
  else drawMap(ctx);
  if (creatorPreview && creatorPreview.isConnected) {
    const c = creatorPreview.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 240, 300);
    c.fillStyle = '#bfe6fa'; circ(c, 120, 170, 110); c.fill(); c.fillStyle = '#6cc26a'; c.fillRect(0, 250, 240, 50);
    c.translate(120, 255); c.scale(2.6, 2.6); c.lineJoin = 'round'; c.lineCap = 'round';
    drawAvatar(c, draft.look, { facing: 1, t: T });
  }
  if (fade.a > 0) { ctx.fillStyle = `rgba(16,24,48,${fade.a})`; ctx.fillRect(0, 0, W, H); }
}

// ---------------- update ----------------
function update(dt) {
  if (mode === 'play' && scene) {
    if (!paused && !fade.dir) {
      movePlats(dt);
      updatePlayer(dt);
      for (const h of hazards) h.update(dt);
      updatePickups();
      if (scene.update) scene.update(dt);
      updateProjectiles(dt);
      // camera
      const tx = clamp(P.x - W / 2, 0, Math.max(0, scene.w - W)), ty = clamp(P.y - H * 0.62, 0, Math.max(0, (scene.h || H) - H));
      cam.x += (tx - cam.x) * Math.min(1, dt * 8); cam.y += (ty - cam.y) * Math.min(1, dt * 6);
    }
    updateParticles(dt);
    updateDialog(dt);
  } else if (mode === 'map') updateMap(dt);
  if (fade.dir === 1) { fade.a = Math.min(1, fade.a + dt * 4); if (fade.a >= 1) { const cb = fade.cb; fade.cb = null; fade.dir = -1; if (cb) cb(); } }
  else if (fade.dir === -1) { fade.a = Math.max(0, fade.a - dt * 4); if (fade.a <= 0) fade.dir = 0; }
}
let last = performance.now();
function frame(now) {
  const dt = Math.min(1 / 30, (now - last) / 1000); last = now;
  T += dt;
  try { update(dt); render(); } catch (e) { console.error(e); }
  musicTick();
  requestAnimationFrame(frame);
}

// ---------------- input ----------------
function toLogical(e) { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; }
let pointerHeld = false, autoClimb = null;
canvas.addEventListener('pointerdown', (e) => {
  audioInit();
  const p = toLogical(e);
  if (mode === 'map') { if (!UI.modal.hidden) return; const id = mapIslandAt(p.x, p.y); if (id) flyTo(id); return; }
  if (mode !== 'play') return;
  if (dlg) { advanceDialog(); return; }
  if (paused || fade.dir) return;
  const wx = p.x + cam.x, wy = p.y + cam.y;
  // clicked a character, door or object?
  for (const a of activeActors()) {
    if (!a.talk && !a.door) continue;
    const b = actorBox(a);
    if (wx > b.x1 - 10 && wx < b.x2 + 10 && wy > b.y1 - 10 && wy < b.y2 + 10) {
      if (inReach(a)) { P.target = null; interact(a); }
      else { P.target = clamp(a.x + (P.x < a.x ? -30 : 30), 20, scene.w - 20); P.pending = a; if (a.y < P.y - 100 && P.onGround) jumpQueued = true; }
      return;
    }
  }
  const lad = (scene.ladders || []).find((l) => Math.abs(wx - l.x) < 34 && wy > l.top - 90 && wy < l.bot + 10);
  if (lad && Math.abs(P.x - lad.x) < 400 && (wy < P.y - 40 || (P.climb && wy > P.y))) { P.target = P.climb ? null : lad.x; autoClimb = { lad, y: wy < lad.top + 40 ? lad.top - 8 : wy > lad.bot - 20 ? lad.bot + 8 : wy }; return; }
  P.target = clamp(wx, 16, scene.w - 16); P.pending = null; autoClimb = null;
  if (wy < P.y - 100 && (P.onGround || P.climb)) jumpQueued = true;
  pointerHeld = true;
  canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  const p = toLogical(e);
  if (mode === 'map') { mapState.hover = mapIslandAt(p.x, p.y); canvas.style.cursor = mapState.hover ? 'pointer' : 'default'; return; }
  if (mode !== 'play' || !scene) return;
  const wx = p.x + cam.x, wy = p.y + cam.y;
  const over = activeActors().some((a) => { if (!a.talk && !a.door) return false; const b = actorBox(a); return wx > b.x1 && wx < b.x2 && wy > b.y1 && wy < b.y2; });
  canvas.style.cursor = over ? 'pointer' : 'default';
  if (pointerHeld && !paused) P.target = clamp(wx, 16, scene.w - 16);
});
window.addEventListener('pointerup', () => { pointerHeld = false; });
// auto-climb ladders for click/touch players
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
  if (wasClimb && !P.climb) autoClimb = null;
  keys.ArrowUp = su; keys.ArrowDown = sd;
  if (!P.climb && autoClimb && Math.abs(P.x - autoClimb.lad.x) > 10 && P.target == null) autoClimb = null;
  if (!P.climb) { keys._au = keys._ad = false; }
};
window.addEventListener('keydown', (e) => {
  if (e.target && e.target.tagName === 'INPUT') return;
  audioInit();
  if (!UI.modal.hidden) { if (e.code === 'Escape' && (mode === 'play' || mode === 'map') && !UI.modal.querySelector('#bLand, #bAw, #bGo')) closeModal(); return; }
  if (mode === 'play') {
    if (dlg) { if (['Space', 'Enter', 'KeyE'].includes(e.code)) { e.preventDefault(); advanceDialog(); } return; }
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') { if (e.code === 'Space') e.preventDefault(); if (!e.repeat) jumpQueued = e.code === 'Space' ? true : jumpQueued; }
    if (e.code === 'KeyE' || e.code === 'Enter') { const n = nearestActor(); if (n) interact(n); }
    if (e.code === 'KeyB' || e.code === 'KeyI') openBag();
    if (e.code === 'KeyM') openMap(true);
  }
  if (e.code.startsWith('Arrow')) e.preventDefault();
  keys[e.code] = true;
  if (e.code === 'ArrowUp' || e.code === 'KeyW') { autoClimb = null; }
});
window.addEventListener('keyup', (e) => { keys[e.code] = false; });
window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

// ---------------- boot ----------------
function boot() {
  ['hud', 'place', 'placeIsland', 'placeScene', 'dialog', 'dname', 'dtext', 'dmore', 'dport', 'toast', 'modal', 'modalBody'].forEach((k) => UI[k] = $(k));
  try { soundOn = localStorage.getItem('driftwind-sound') !== '0'; } catch (e) { }
  $('btnBag').onclick = openBag;
  $('btnLog').onclick = () => { if (S) openLog(); };
  $('btnMap').onclick = () => { if (!dlg) openMap(true); };
  $('btnSound').onclick = () => { audioInit(); setSound(!soundOn); updateHud(); };
  UI.dialog.addEventListener('pointerdown', (e) => { e.preventDefault(); advanceDialog(); });
  window.addEventListener('resize', layout);
  layout();
  showTitle();
  requestAnimationFrame(frame);
}
boot();
