// ============================================================
// STORY KIT — the tools islands use to tell big stories:
//   cutscene()      scripted scenes: walk, talk, camera moves, waits
//   chapterCard()   big animated chapter titles
//   startChase()    something is coming after you: run!
//   bossBar()       health bar for a boss fight
//   setForm()       transform the player (ghost, crab, robot...)
//   POWERS          powers you earn and keep (key Q / Power button)
//   PETS            a companion that follows you everywhere
//   BADGES          achievements
//   SAGA            "Gale Files": the villain's secret files, collected across islands
//   snapPhoto()     saves a story-moment photo to the album
//   goal tracker    the HUD shows the current island goal; new quests are announced
// Full API notes: src/STORYKIT.md
// ============================================================
const POWERS = {}, PETS = {}, BADGES = {}, SAGA = {};
const STORY = { cut: null, camOv: null, chase: null, boss: null, card: null, photoQ: [], snap: null, bars: 0, goalT: 0, qsnap: null, qisl: null, toastQ: [], cool: 0, boost: null, boostT: 0, danger: 0, beatT: 0, later: [] };
const PET = { x: 0, y: 0, face: 1, hop: 0, sid: null, id: null, t: 0 };
// The glider shown over the player while gliding, on every island. An island sets it once:
//   glideProp3d = (K) => { build the model around the origin; it is placed 150px above the player's feet }
let glideProp3d = null;
P.mods = { speed: 1, jump: 1, glide: 0, airJumps: 0, ghost: false, light: 0 };
P.airLeft = 0;

function storyFixSave() {
  if (!S) return;
  for (const k of ['powers', 'pets', 'badges', 'saga']) if (!Array.isArray(S[k])) S[k] = [];
  if (S.power === undefined) S.power = null;
  if (S.pet === undefined) S.pet = null;
}

// ---------------- cutscenes ----------------
// cutscene([...steps], onDone). Steps run in order. A step is a function (run it), or an object with any of:
//   { say: [[who, text], ...] }      dialogue (same format as say())
//   { wait: secs }
//   { me: x }                         the player walks to x
//   { walk: 'Actor Name', to: x, speed, nowait }   an actor walks to x
//   { face: 'Actor Name' | 'me', dir: ±1 }
//   { cam: x, y, t }                  pan the camera to centre on (x, y) (y optional); t = wait secs (default 0.8). { cam: null } gives it back
//   { do: fn }  { sfx: 'name' }  { shake: [amp, secs] }  { flash: colour }  { photo: 'caption' }
//   { card: ['Chapter 2', 'The Drowned Bell'] }   chapter title card (waits 2.4s)
//   { comic: pages }                  play a comic, continue when it closes
//   { scene: id, spawn: {x, y} }      change scene and continue there
//   { until: () => bool }             wait for a condition (max 15s)
// The player can't move during a cutscene; they can still click/space through dialogue.
function cutscene(steps, onDone) {
  if (STORY.cut) { STORY.cut.steps.push(...steps); if (onDone) { const p = STORY.cut.onDone; STORY.cut.onDone = () => { if (p) p(); onDone(); }; } return; }
  STORY.cut = { steps: steps.slice(), i: -1, wait: 0, until: null, untilT: 0, onDone };
  P.target = null; P.pending = null; clearMovement();
  cutNext();
}
function cutActive() { return !!STORY.cut; }
function storyActor(name) { return (scene && activeActors().find((a) => a.name === name)) || (scene && (scene.actors || []).find((a) => a.name === name)) || null; }
function cutNext() {
  const C = STORY.cut; if (!C) return;
  for (let guard = 0; guard < 500; guard++) {
    C.i++; C.wait = 0; C.until = null; C.untilT = 0;
    if (C.i >= C.steps.length) { STORY.cut = null; STORY.camOv = null; P.target = null; const f = C.onDone; if (f) f(); return; }
    const s = C.steps[C.i];
    try {
      if (typeof s === 'function') { s(); if (STORY.cut !== C) return; continue; }
      if (!s) continue;
      if (s.do) s.do();
      if (s.sfx) sfx(s.sfx);
      if (s.shake) shake(...(Array.isArray(s.shake) ? s.shake : [s.shake, 0.4]));
      if (s.flash) flash(s.flash === true ? '#fff' : s.flash, 0.85);
      if (s.photo) snapPhoto(s.photo);
      if (s.face) { const d = s.dir || 1; if (s.face === 'me') P.facing = d; else { const a = storyActor(s.face); if (a) a.face = d; } }
      if (s.cam !== undefined) { STORY.camOv = s.cam === null ? null : { x: s.cam, y: s.y, sid: scene && scene.id }; C.wait = s.t ?? 0.8; }
      if (s.card) { chapterCard(s.card[0], s.card[1]); C.wait = Math.max(C.wait, 2.4); }
      if (s.wait != null) C.wait = Math.max(C.wait, s.wait);
      if (s.say) { say(s.say, () => { if (STORY.cut === C) { if (C.wait > 0 || C.until) return; cutNext(); } }); return; }
      if (s.comic) { playComic(s.comic, () => { if (STORY.cut === C) cutNext(); }); return; }
      if (s.me != null) { P.target = clamp(s.me, 16, scene.w - 16); P.pending = null; C.until = () => P.target == null; return; }
      if (s.walk) {
        const a = storyActor(s.walk);
        if (a) { if (s.speed) a.walkSpeed = s.speed; a.walkTo = s.to; if (!s.nowait) { C.until = () => a.walkTo == null; return; } }
      }
      if (s.scene) { const id = s.scene; goScene(id, s.spawn || ISLANDS[SCENES[id].island]?.spawn || { x: 300, y: 460 }); C.until = () => !fade.dir && scene && scene.id === id; return; }
      if (s.until) { C.until = s.until; return; }
      if (C.wait > 0) return;
    } catch (e) { console.error('cutscene step', C.i, e); }
  }
}
function cutUpdate(dt) {
  const C = STORY.cut; if (!C || dlg || modalOpen()) return;
  if (C.wait > 0) { C.wait -= dt; if (C.wait <= 0) cutNext(); return; }
  if (C.until) { C.untilT += dt; let ok = false; try { ok = C.until(); } catch (e) { ok = true; } if (ok || C.untilT > 15) cutNext(); }
}

// ---------------- chapter cards ----------------
function chapterCard(kicker, title) { STORY.card = { k: kicker || '', t: title || '', time: 0 }; sfx('bong'); }

// ---------------- chases ----------------
// startChase({ x, dir, speed, accel, max, gap, reach, end, onEscape, onCaught, name })
//   x: where the pursuer starts (default: gap behind the player).  dir: +1 = you run right (default), -1 = left.
//   speed px/s (default 240; the player runs at 290), accel px/s² and max speed.  gap: the pursuer never falls further behind than this (default 620).
//   reach: caught when the pursuer is this close (default 40).  end: world x that counts as escaping → onEscape().
//   onCaught(): return true if you handled it; otherwise the player is sent back to where they entered and the chase restarts.
// STORY.chase.x is the pursuer's position: draw your pursuer there (e.g. a hazard whose update() sets this.x = STORY.chase.x).
function startChase(o = {}) {
  const dir = o.dir || 1, gap = o.gap ?? 620;
  STORY.chase = { dir, speed: o.speed ?? 240, accel: o.accel || 0, max: o.max || 1e9, gap, reach: o.reach ?? 40, end: o.end, onEscape: o.onEscape, onCaught: o.onCaught, name: o.name || '', t: 0, x: o.x ?? (P.x - dir * gap), x0: o.x, sid: scene && scene.id };
}
function stopChase() { STORY.chase = null; STORY.danger = 0; }
function chaseUpdate(dt) {
  const C = STORY.chase; if (!C) return;
  if (scene && C.sid !== scene.id) { stopChase(); return; }
  C.t += dt;
  const v = Math.min(C.max, C.speed + C.accel * C.t);
  if ((P.x - C.x) * C.dir > C.gap) C.x = P.x - C.dir * C.gap;
  C.x += C.dir * v * dt;
  const ahead = (P.x - C.x) * C.dir;
  STORY.danger = clamp(1 - (ahead - C.reach) / 320, 0, 1);
  if (STORY.danger > 0.55) { STORY.beatT -= dt; if (STORY.beatT <= 0) { STORY.beatT = 0.55 - STORY.danger * 0.3; sfx('thud'); } }
  if (ahead < C.reach) {
    shake(10, 0.4); flash('#ff4a4a', 0.5);
    let handled = false; try { handled = C.onCaught && C.onCaught(); } catch (e) { console.error(e); }
    if (handled || STORY.chase !== C) return;
    C.x = C.x0 ?? (lastEntry.x - C.dir * C.gap); C.t = 0;
    respawn();
    return;
  }
  if (C.end != null && (P.x - C.end) * C.dir > 0) { const f = C.onEscape; stopChase(); if (f) f(); }
}

// ---------------- boss bar ----------------
// bossBar({ name, hp, max, col }) shows it; bossBar(null) hides it. bossHit(n) takes hp off and returns what's left.
function bossBar(o) { STORY.boss = o ? { name: o.name || '', hp: o.hp ?? o.max ?? 3, max: o.max ?? o.hp ?? 3, col: o.col || '#e8524a', shown: o.hp ?? o.max ?? 3 } : null; }
function bossHit(n = 1) { const B = STORY.boss; if (!B) return 0; B.hp = Math.max(0, B.hp - n); shake(9, 0.35); flash('#fff', 0.5); sfx('crack'); return B.hp; }

// ---------------- forms (transformations) ----------------
// setForm({ name, look, model3d(K, P) → update(t, dt, P), draw(c, t, P), mods: { speed, jump, glide, airJumps, ghost, light } })
//   look: avatar look overrides (any avatar option), OR model3d: a full 3D model (origin at the feet, y down) replacing the avatar.
//   draw: 2D fallback for model3d forms (origin at feet).  Forms are not saved: re-apply in onEnter if your story needs it.
function setForm(f) { P.form = f || null; if (f) { sparkle(P.x, P.y - 60, '#c9f0ff', 18); sfx('magic'); } }
function clearForm() { if (P.form) { sparkle(P.x, P.y - 60, '#fff', 14); sfx('pop'); } P.form = null; }
function playerLook() {
  const f = P.form; if (!f || !f.look) return S.look;
  if (f._base !== S.look) { f._base = S.look; f._lk = { ...fullLook(S.look), ...f.look }; }
  return f._lk;
}

// ---------------- powers ----------------
// POWERS.id = { name, desc, icon(c), island, mods: {...} (always on while equipped), use() (key Q / Power button), cooldown: secs, color }
//   Actors near the player get a.onPower(id, a) first, then scene.onPower(id): return true to say "handled".
//   powerBoost(mods, secs) gives timed mods (for active powers like a dash or a big jump).
// storyLater(secs, fn): run fn after secs of game time. Ticks every frame the game updates (also during dialogue and modals).
function storyLater(secs, fn) { STORY.later.push({ t: secs, fn }); }
function grantPower(id) {
  storyFixSave(); const pw = POWERS[id]; if (!pw || S.powers.includes(id)) return;
  S.powers.push(id); S.power = id; saveGame(); updatePowerBtn();
  sfx('fanfare'); confetti(60);
  // game time, not a real-time timer: the award shows the same number of frames after the grant every run
  storyLater(0.3, function show() {
    if (modalOpen()) { storyLater(0.2, show); return; } // never replace a puzzle, comic or another award that is open
    openModal(`<div class="award power-award"><div class="pw-big"></div><p class="eyebrow">New power</p><h2>${esc(pw.name)}</h2><p>${esc(pw.desc)}</p><p class="hint">Press <b>Q</b> or the <b>Power</b> button to use it. Switch powers in your Journal.</p><div class="row"><button class="btn big primary" id="bPw">Awesome!</button></div></div>`, 'award-modal');
    const el = UI.modalBody.querySelector('.pw-big'); if (el && pw.icon) el.appendChild(iconCanvas(pw, 110)); const b = $('bPw'); if (b) b.onclick = closeModal;
  });
}
const hasPower = (id) => !!(S && S.powers && S.powers.includes(id));
function powerBoost(mods, secs) {
  STORY.boost = mods; STORY.boostT = secs;
  // apply now, not next frame: a boost with airJumps used in mid-air gives the extra jump straight away
  P.mods = playerMods();
  if (mods && mods.airJumps) P.airLeft = Math.max(P.airLeft || 0, mods.airJumps);
}
function usePower() {
  if (!S || !S.power || mode !== 'play' || paused || STORY.cut) return;
  const id = S.power, pw = POWERS[id]; if (!pw) return;
  if (STORY.cool > 0) { toast(`${pw.name} is recharging…`); return; }
  let handled = false;
  for (const a of activeActors()) if (a.onPower && Math.abs(a.x - P.x) < (a.powerRange || 260) && Math.abs(a.y - P.y) < 260) { if (a.onPower(id, a)) { handled = true; break; } }
  if (!handled && scene.onPower) handled = !!scene.onPower(id);
  if (pw.use) pw.use(handled);
  else if (!handled) toast(pw.passiveMsg || `${pw.name} is always on while it’s equipped.`);
  STORY.cool = pw.cooldown || 0.6;
  updatePowerBtn();
}
function playerMods() {
  const m = { speed: 1, jump: 1, glide: 0, airJumps: 0, ghost: false, light: 0 };
  const ap = (o) => { if (!o) return; if (o.speed) m.speed *= o.speed; if (o.jump) m.jump *= o.jump; if (o.glide) m.glide = m.glide ? Math.min(m.glide, o.glide) : o.glide; if (o.airJumps) m.airJumps += o.airJumps; if (o.ghost) m.ghost = true; if (o.light) m.light = Math.max(m.light, o.light); };
  if (P.form) ap(P.form.mods);
  if (S && S.power && POWERS[S.power]) ap(POWERS[S.power].mods);
  if (STORY.boostT > 0) ap(STORY.boost);
  if (scene && scene.mods) ap(typeof scene.mods === 'function' ? scene.mods() : scene.mods);
  return m;
}
function updatePowerBtn() {
  const b = $('btnPower'); if (!b) return;
  const pw = S && S.power && POWERS[S.power];
  b.hidden = !(pw && mode === 'play');
  if (pw) { b.querySelector('span').textContent = STORY.cool > 0.7 ? `${pw.name} ${Math.ceil(STORY.cool)}` : pw.name; b.style.setProperty('--pc', pw.color || '#9be7ff'); }
}

// slowTime(secs, k): hazards, moving platforms and projectiles run at k speed (default 0.35) for secs. The player doesn't slow down.
function slowTime(secs, k = 0.35) { STORY.slowT = secs; STORY.slowK = k; sfx('magic'); }
function worldTimeScale() { return STORY.slowT > 0 ? STORY.slowK : 1; }

// ---------------- the larger story ----------------
// How many of the eight story islands the player has already finished. An island's ending uses it to tell a first
// discovery ("A Siphon? What's a Siphon?") from a repeat ("Another one. Of course."): call it before the stamp is given.
function galeSeen() { return S && S.stamps ? S.stamps.filter((id) => ISLANDS[id] && !ISLANDS[id].hub && id !== 'crown').length : 0; }
// the island the game suggests to a brand-new player (marked on the map until the first stamp)
const FIRST_ISLAND = 'cove';

// ---------------- pets ----------------
// PETS.id = { name, desc, price, fly: bool, model3d(K, pet) → update(t, dt, pet), draw(c, t, pet), lines: ['Squeak!', ...] }
//   pet = { x, y, face, hop, moving, t }. Origin at the pet's feet (or centre for flyers), y down. Keep pets small (≤ 50px).
function givePet(id, quiet) { storyFixSave(); if (!PETS[id] || S.pets.includes(id)) return; S.pets.push(id); S.pet = id; saveGame(); PET.sid = null; if (!quiet) { toast(`New pet: ${PETS[id].name}! Change pets in your Journal.`); sfx('get'); } }
function petOn() { return !!(S && S.pet && PETS[S.pet] && mode === 'play' && scene && !scene.noPet && !(P.form && P.form.noPet)); }
function petUpdate(dt) {
  if (!petOn()) return;
  const D = PETS[S.pet];
  if (PET.sid !== scene.id || PET.id !== S.pet) { PET.sid = scene.id; PET.id = S.pet; PET.x = P.x - P.facing * 60; PET.y = D.fly ? P.y - 120 : P.y; }
  PET.t += dt;
  const tx = P.x - P.facing * (D.fly ? 70 : 58), d = tx - PET.x;
  const sp = Math.abs(d) > 260 ? 520 : 300;
  if (Math.abs(d) > 14) { PET.x += Math.sign(d) * Math.min(Math.abs(d), sp * dt); PET.moving = true; PET.face = Math.sign(d); } else { PET.moving = false; PET.face = P.facing; }
  if (D.fly) { PET.y += (P.y - 125 + Math.sin(PET.t * 3) * 8 - PET.y) * Math.min(1, dt * 5); }
  else {
    if (P.onGround || P.climb) PET.ty = P.y;
    const ty = PET.ty ?? P.y; PET.y += (ty - PET.y) * Math.min(1, dt * (Math.abs(ty - PET.y) > 200 ? 4 : 9));
    PET.hop = PET.moving ? Math.abs(Math.sin(PET.t * 11)) * 7 : Math.max(0, PET.hop - dt * 40);
  }
}
function petClick(wx, wy) {
  if (!petOn()) return false;
  if (Math.abs(wx - PET.x) > 40 || Math.abs(wy - (PET.y - 22)) > 44) return false;
  const D = PETS[S.pet]; toast(`${D.name}: ${rnd(D.lines || ['♥'])}`); sfx('pop'); PET.hop = 18; sparkle(PET.x, PET.y - 30, '#ffd6ea', 6);
  return true;
}

// ---------------- badges ----------------
// BADGES.id = { name, desc, icon(c)? }
function badge(id) { storyFixSave(); const B = BADGES[id]; if (!B || S.badges.includes(id)) return; S.badges.push(id); saveGame(); queueToast(`Badge earned: ${B.name}`, B.icon ? B : null); sfx('secret'); }

// ---------------- the Gale Files (cross-island saga pages) ----------------
// SAGA.id = { n: order, island, title, text }  — sagaFile(id) finds one. Read them in the Journal.
function sagaFile(id) { storyFixSave(); const F_ = SAGA[id]; if (!F_ || S.saga.includes(id)) return; S.saga.push(id); saveGame(); queueToast(`Gale File found: “${F_.title}” — read it in your Journal`); sfx('page'); }

// ---------------- photo album ----------------
const ALBUM_KEY = 'driftwind-isles-album-v1';
let ALBUM = null;
function albumLoad() { if (ALBUM) return ALBUM; try { ALBUM = JSON.parse(localStorage.getItem(ALBUM_KEY) || '[]'); } catch (e) { ALBUM = []; } if (!Array.isArray(ALBUM)) ALBUM = []; return ALBUM; }
function albumSave() { for (let i = 0; i < 40; i++) { try { localStorage.setItem(ALBUM_KEY, JSON.stringify(ALBUM)); return; } catch (e) { if (!ALBUM.length) return; ALBUM.pop(); } } }
function albumWipe() { ALBUM = []; try { localStorage.removeItem(ALBUM_KEY); } catch (e) { } }
// snapPhoto(caption, id?) — taken at the end of this frame. With an id, the same photo is only ever taken once.
function snapPhoto(caption, id) { STORY.photoQ.push({ caption: String(caption || '').replace(/\{name\}/g, S ? S.name : ''), id: id || null }); }
function photoCapture() {
  if (!STORY.photoQ.length || mode !== 'play' || !scene || fade.dir) return;
  const q = STORY.photoQ.shift(); albumLoad();
  const key = q.id ? `${S.name}|${q.id}` : null;
  if (key && ALBUM.some((p) => p.key === key)) return;
  const cv = document.createElement('canvas'); cv.width = 480; cv.height = 270; const c = cv.getContext('2d');
  try {
    const use3d = R3.cv && R3.cv.style.visibility !== 'hidden';
    c.fillStyle = '#222'; c.fillRect(0, 0, 480, 270);
    if (use3d) c.drawImage(R3.cv, 0, 0, 480, 270);
    c.drawImage(canvas, 0, 0, 480, 270);
  } catch (e) { return; }
  let img = ''; try { img = cv.toDataURL('image/jpeg', 0.74); } catch (e) { return; }
  ALBUM.unshift({ key, owner: S.name, caption: q.caption, island: scene.island, place: scene.name, img, date: Date.now() });
  if (ALBUM.length > 90) ALBUM.length = 90;
  albumSave();
  STORY.snap = { cv, t: 0, caption: q.caption };
  flash('#fff', 0.9); sfx('click');
}

// ---------------- toasts that wait their turn ----------------
function queueToast(msg, item) { STORY.toastQ.push([msg, item]); }
function toastPump() { if (!STORY.toastQ.length || !UI.toast || !UI.toast.hidden) return; const [m, it] = STORY.toastQ.shift(); toast(m, it); }

// ---------------- goal tracker + quest announcements ----------------
// Time to first stamp, stored only with the player's save. Use real elapsed
// seconds rather than the capped physics step. A background tab can skip frames.
let islandInputAt = performance.now();
for (const event of ['pointerdown', 'keydown']) {
  window.addEventListener(event, () => { islandInputAt = performance.now(); }, true);
}
function trackIslandTime(now, elapsed) {
  if (mode !== 'play' || !S || !scene || scene.island !== S.island || S.stamps.includes(S.island) ||
      ISLANDS[S.island]?.hub || document.hidden || elapsed <= 0 || elapsed > 1 || now - islandInputAt > 60000 ||
      (modalOpen() && (!activePuzzle || activePuzzle.def.replay))) return;
  S.islandSeconds ??= {};
  S.islandSeconds[S.island] = (S.islandSeconds[S.island] || 0) + elapsed;
}
function islandTime(id) {
  const seconds = S.islandSeconds?.[id];
  if (!seconds) return '';
  const minutes = Math.floor(seconds / 60);
  return minutes >= 60 ? Math.floor(minutes / 60) + ' h ' + minutes % 60 + ' min' :
    minutes ? minutes + ' min' : 'Under 1 min';
}

function goalTick(dt) {
  STORY.goalT -= dt; if (STORY.goalT > 0) return; STORY.goalT = 0.5;
  const el = $('placeGoal'); const I = scene && ISLANDS[scene.island];
  let g = ''; try { g = islandObjective(I); } catch (e) { }
  if (el) { el.textContent = g ? `Goal: ${g}` : ''; el.hidden = !g || mode !== 'play'; }
  if (!I || !I.quests) return;
  let qs = []; try { qs = I.quests() || []; } catch (e) { return; }
  if (STORY.qisl !== scene.island || !STORY.qsnap) { STORY.qisl = scene.island; STORY.qsnap = new Set(qs.map((q) => q.name)); return; }
  for (const q of qs) if (!STORY.qsnap.has(q.name)) { STORY.qsnap.add(q.name); if (!q.done && F('showDirections')) queueToast(/^(side )?quest:/i.test(q.name) ? `New ${q.name[0].toLowerCase()}${q.name.slice(1)}` : `New quest: ${q.name}`); }
}

// ---------------- per-frame hooks (called from main.js) ----------------
function storyUpdate(dt, live) {
  if (!S) return;
  storyFixSave();
  if (STORY.later.length) {
    const due = []; STORY.later = STORY.later.filter((e) => (e.t -= dt) > 0 || (due.push(e), false));
    for (const e of due) { try { e.fn(); } catch (err) { console.error('storyLater', err); } }
  }
  P.mods = playerMods();
  if (P.onGround || P.climb) P.airLeft = P.mods.airJumps;
  if (STORY.cool > 0) { STORY.cool -= dt; if (STORY.cool <= 0 || Math.floor(STORY.cool + dt) !== Math.floor(STORY.cool)) updatePowerBtn(); }
  if (STORY.boostT > 0) STORY.boostT -= dt;
  if (STORY.slowT > 0) STORY.slowT -= dt;
  if (live) { cutUpdate(dt); chaseUpdate(dt); petUpdate(dt); }
  if (STORY.card) { STORY.card.time += dt; if (STORY.card.time > 2.4) STORY.card = null; }   // gone by the time its cut-scene step (2.4 s) lets the next line start
  if (STORY.snap && !dlg) { STORY.snap.t += dt; if (STORY.snap.t > 3) STORY.snap = null; }   // the photo card waits for a pause in the talking, so it never covers a line
  STORY.bars += ((STORY.cut ? 1 : 0) - STORY.bars) * Math.min(1, dt * 5);
  if (STORY.boss) STORY.boss.shown += (STORY.boss.hp - STORY.boss.shown) * Math.min(1, dt * 6);
  if (mode === 'play' && scene) goalTick(dt);
  toastPump();
}
// camera: returns [tx, ty] (the camera's top-left target) and how fast to ease
function storyCam(tx, ty) {
  const o = STORY.camOv; if (!o) return null;
  if (!STORY.cut && o.sid && scene.id !== o.sid) { STORY.camOv = null; return null; } // a pan never outlives its scene
  const x = clamp(o.x - W / 2, 0, Math.max(0, scene.w - W));
  const y = o.y == null ? ty : clamp(o.y - H * 0.6, 0, Math.max(0, (scene.h || H) - H));
  return [x, y];
}
function storyDrawUI(c) {
  c.save(); c.setTransform(scaleK, 0, 0, scaleK, 0, 0);
  // chase danger edge
  if (STORY.chase && STORY.danger > 0.02) {
    const left = STORY.chase.dir > 0, a = STORY.danger * (0.55 + Math.sin(T * 10) * 0.12);
    const g = c.createLinearGradient(left ? 0 : W, 0, left ? 220 : W - 220, 0);
    g.addColorStop(0, `rgba(220,30,40,${a})`); g.addColorStop(1, 'rgba(220,30,40,0)');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  }
  if (STORY.slowT > 0) { c.fillStyle = `rgba(120,170,255,${Math.min(0.16, STORY.slowT * 0.3)})`; c.fillRect(0, 0, W, H); }
  // letterbox
  if (STORY.bars > 0.01) { const h = 46 * STORY.bars; c.fillStyle = '#07040f'; c.fillRect(0, 0, W, h); c.fillRect(0, H - h, W, h); }
  // boss bar
  const B = STORY.boss;
  if (B) {
    const w = 420, x = W / 2 - w / 2, y = H - 40 - 46 * STORY.bars;
    c.font = '800 16px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'bottom';
    c.lineWidth = 5; c.strokeStyle = INK; c.strokeText(B.name, W / 2, y - 4); c.fillStyle = '#fff6e0'; c.fillText(B.name, W / 2, y - 4);
    rr(c, x, y, w, 18, 9); c.fillStyle = 'rgba(20,12,36,.85)'; c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    const k = clamp(B.shown / B.max, 0, 1);
    if (k > 0) { rr(c, x + 3, y + 3, (w - 6) * k, 12, 6); c.fillStyle = B.col; c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; rr(c, x + 5, y + 4, (w - 10) * k, 4, 2); c.fill(); }
    for (let i = 1; i < B.max && B.max <= 20; i++) { c.fillStyle = 'rgba(20,12,36,.6)'; c.fillRect(x + 3 + (w - 6) * i / B.max - 1, y + 3, 2, 12); }
  }
  // chapter card
  const K = STORY.card;
  if (K) {
    const t = K.time, a = t < 0.35 ? t / 0.35 : t > 1.95 ? Math.max(0, (2.4 - t) / 0.45) : 1;
    c.globalAlpha = a;
    const g = c.createLinearGradient(0, H / 2 - 70, 0, H / 2 + 70); g.addColorStop(0, 'rgba(10,6,24,0)'); g.addColorStop(0.3, 'rgba(10,6,24,.78)'); g.addColorStop(0.7, 'rgba(10,6,24,.78)'); g.addColorStop(1, 'rgba(10,6,24,0)');
    c.fillStyle = g; c.fillRect(0, H / 2 - 70, W, 140);
    const dx = (1 - Math.min(1, t / 0.5)) * 40;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '800 15px Nunito, sans-serif'; c.fillStyle = '#ffd25a'; c.fillText(K.k.toUpperCase().split('').join(' '), W / 2 - dx, H / 2 - 26);
    c.font = '800 40px Sniglet, Nunito, sans-serif'; c.lineWidth = 8; c.strokeStyle = INK; c.strokeText(K.t, W / 2 + dx, H / 2 + 14); c.fillStyle = '#fff6e0'; c.fillText(K.t, W / 2 + dx, H / 2 + 14);
    c.globalAlpha = 1;
  }
  // polaroid of the last photo
  const sn = STORY.snap;
  if (sn && !dlg) {
    const t = sn.t, k = t < 0.3 ? t / 0.3 : 1, out = t > 2.4 ? (t - 2.4) / 0.6 : 0;
    // the photo pops up at the right, under the buttons, so it never covers a chapter title or what someone is saying
    const pw = 220, ph = 150, x = W - 150 - pw / 2, y = lerp(190, -160, out * out) - ph / 2;
    c.save(); c.globalAlpha = Math.min(1, k * 1.2) * (1 - out * 0.6); c.translate(x + pw / 2, y + ph / 2); c.rotate(-0.06 + out * 0.3); c.scale(0.7 + k * 0.3, 0.7 + k * 0.3);
    c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(-pw / 2 + 6, -ph / 2 + 8, pw, ph + 26);
    c.fillStyle = '#fffdf6'; c.fillRect(-pw / 2, -ph / 2, pw, ph + 26);
    c.drawImage(sn.cv, -pw / 2 + 8, -ph / 2 + 8, pw - 16, ph - 30);
    c.fillStyle = INK; c.font = '700 12px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    const cap = sn.caption.length > 34 ? sn.caption.slice(0, 33) + '…' : sn.caption; c.fillText(cap, 0, ph / 2 - 6);
    c.restore();
  }
  c.restore();
}

// ---------------- 2D fallback drawing for forms and pets ----------------
function storyDrawPlayer2D(c, opts) {
  const f = P.form;
  if (f && f.draw) { c.save(); if (P.facing < 0) c.scale(-1, 1); try { f.draw(c, T, P); } catch (e) { } c.restore(); return true; }  // already at the feet, avatar scale
  return false;
}
function storyDrawPet2D(c) {
  if (!petOn()) return; const D = PETS[S.pet]; if (!D.draw) return;
  c.save(); c.translate(PET.x, PET.y - (PET.hop || 0)); if (PET.face < 0) c.scale(-1, 1); try { D.draw(c, T, PET); } catch (e) { } c.restore();
}

// ---------------- 3D: forms and pets (called from r3Frame) ----------------
function r3StoryFrame(dt, cx) {
  // form with its own model
  const f = P.form;
  if (R3.formMd && R3.formMd.f !== f) { R3.formMd.g.parent && R3.formMd.g.parent.remove(R3.formMd.g); R3.formMd = null; }
  if (f && f.model3d) {
    if (!R3.formMd) { const g = new THREE.Group(); let upd = null; try { K3.into(g, () => { upd = f.model3d(K3, P); }); } catch (e) { console.error(e); } R3.scene.add(g); R3.formMd = { f, g, upd }; }
    const md = R3.formMd; md.g.visible = !(P.hurtT > 0 && Math.floor(T * 16) % 2); md.g.position.set(P.x, -P.y, 12); md.g.scale.set(P.facing < 0 ? -1 : 1, 1, 1);
    if (typeof md.upd === 'function') try { md.upd(T, dt, P); } catch (e) { }
    if (R3.player) R3.player.root.visible = false;
  }
  // glider: any glide (a power, a form or scene mods) shows the same prop
  if (glideProp3d) {
    if (!R3.glideMd) { const g = new THREE.Group(); try { K3.into(g, () => glideProp3d(K3)); } catch (e) { console.error(e); } R3.scene.add(g); R3.glideMd = { g }; }
    const g = R3.glideMd.g, held = keys.Space || keys.ArrowUp || keys.KeyW || pointerHeld;
    g.visible = !!(S && mode === 'play' && P.mods && P.mods.glide && !P.onGround && !P.climb && held && P.vy <= P.mods.glide + 1);
    if (g.visible) { g.position.set(P.x, -(P.y - 150), 16); g.rotation.z += ((-(P.vx || 0) / 290) * 0.25 - g.rotation.z) * Math.min(1, dt * 8); }
  }
  // pet
  const on = petOn(), id = on ? S.pet : null;
  if (R3.petMd && R3.petMd.id !== id) { R3.petMd.g.parent && R3.petMd.g.parent.remove(R3.petMd.g); R3.petMd = null; }
  if (on && PETS[id].model3d) {
    if (!R3.petMd) { const g = new THREE.Group(); let upd = null; try { K3.into(g, () => { upd = PETS[id].model3d(K3, PET); }); } catch (e) { console.error(e); } R3.scene.add(g); R3.petMd = { id, g, upd }; }
    const md = R3.petMd; md.g.visible = true; md.g.position.set(PET.x, -(PET.y - (PET.hop || 0)), 30);
    const yaw = PET.face < 0 ? -0.5 : 0.5; md.g.rotation.y += (yaw - md.g.rotation.y) * Math.min(1, dt * 8);
    // squash on each landing, stretch at the top of each hop, breathe at rest
    const hk = Math.min(1.3, (PET.hop || 0) / 7), sy0 = PET.sy || 1, syT = PET.moving || PET.hop > 0.5 ? 0.9 + 0.2 * hk : 1 + Math.sin(T * 2.4) * 0.015;
    PET.sy = sy0 + (syT - sy0) * Math.min(1, dt * 30); const sxz = 1 / Math.sqrt(PET.sy); md.g.scale.set(sxz, PET.sy, sxz);
    if (typeof md.upd === 'function') try { md.upd(T, dt, PET); } catch (e) { }
  }
}
