// ============================================================
// UI — HUD, toast, bag, journal, notes, puzzles, comics,
//      closet / copy-outfit / shop, stamps
// ============================================================
const $ = (id) => document.getElementById(id);
const UI = {};
function esc(s) { return String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])); }

// ---------------- toast ----------------
let toastTimer = null, lastToast = '', lastToastAt = 0;
function toast(msg, item) {
  if (!msg) return;
  if (msg === lastToast && performance.now() - lastToastAt < 2000) return;
  lastToast = msg; lastToastAt = performance.now();
  const t = UI.toast; t.textContent = '';
  if (item) t.appendChild(iconCanvas(item, 30));
  const sp = document.createElement('span'); sp.textContent = msg; t.appendChild(sp);
  t.hidden = false; t.classList.remove('pop'); void t.offsetWidth; t.classList.add('pop');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 3000);
}
function iconCanvas(item, px) {
  const cv = document.createElement('canvas'); cv.width = px * 2; cv.height = px * 2; cv.style.width = px + 'px'; cv.style.height = px + 'px';
  const c = cv.getContext('2d'); c.scale(px * 2 / 64, px * 2 / 64); c.lineJoin = 'round'; c.lineCap = 'round';
  try { item.icon(c, 0); } catch (e) { console.error(e); }
  return cv;
}

// ---------------- HUD ----------------
function updateHud() {
  if (!UI.hud) return;
  const inPlay = mode === 'play';
  UI.hud.hidden = !(inPlay || mode === 'map');
  UI.place.hidden = !inPlay;
  $('btnRace').hidden = mode !== 'map' || !!mapState.to;
  if (inPlay && scene) { UI.placeIsland.textContent = (ISLANDS[scene.island] || {}).name || ''; UI.placeScene.textContent = scene.name; }
  const back = mode === 'map' && typeof mapCanClose === 'function' && !!scene && !!S && !!S.island;
  const leads = $('btnLeads');
  leads.hidden = !inPlay || !scene || !voyageBooks[scene.island];
  if (!leads.hidden) {
    const progress = atlasState(scene.island);
    leads.dataset.mail = String(!!progress.signal && !progress.read);
    leads.dataset.done = String(progress.ending != null);
    leads.querySelector('span').textContent = progress.ending != null ? 'Leads ✓' : 'Leads ' + progress.chapter + '/4';
  }
  $('btnBag').hidden = !inPlay; $('btnMap').hidden = !(inPlay || back); $('btnMap').querySelector('span').textContent = back ? 'Back' : 'Map';
  if (typeof updatePowerBtn === 'function') updatePowerBtn();
  const cc = $('coinCount'), cv = String(S ? (S.coins || 0) : 0);
  if (cc.textContent !== cv) { cc.textContent = cv; const pill = cc.parentNode; pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump'); }   // the coin count bounces when it changes
  $('btnSound').setAttribute('aria-pressed', soundOn ? 'true' : 'false');
  $('btnSound').querySelector('span').textContent = soundOn ? 'Sound on' : 'Sound off';
}
// How far down the top of the picture is taken up by the name/goal panel (left) and the buttons (right), for a box
// spanning x0..x1 in game pixels. Speech, captions and prompts stay below it.
function uiTop(x0, x1) {
  let top = 8; const st = $('stage').getBoundingClientRect(); if (!st.width) return top; const k = W / st.width;
  for (const el of [UI.place, UI.hud && UI.hud.querySelector('.hud-btns')]) {
    if (!el || el.hidden || (UI.hud && UI.hud.hidden)) continue; const r = el.getBoundingClientRect(); if (!r.width) continue;
    const a = (r.left - st.left) * k, b = (r.right - st.left) * k; if (x1 > a - 6 && x0 < b + 6) top = Math.max(top, (r.bottom - st.top) * k + 6);
  }
  return top;
}
function updateCopyBtn() {
  const a = dlg && (dlgActor() || lastTalkActor());
  const show = !!(a && a.look && !a.noCopy && mode === 'play' && !STORY.cut);
  UI.copyBtn.hidden = !show;
  UI.copyBtn._actor = show ? a : null;
}

// ---------------- modal ----------------
let modalOnClose = null;
function openModal(html, cls = '', onClose) {
  clearMovement();
  const fresh = UI.modal.hidden;                                   // a window that was closed pops in; re-drawing an open one (tabs) does not
  UI.modal.className = 'modal ' + cls + (fresh ? ' in' : ''); UI.modalBody.innerHTML = html; UI.modal.hidden = false; paused = true;
  modalOnClose = onClose || null;
  if (UI.copyBtn) UI.copyBtn.hidden = true;                        // nothing floats over an open window
  // a window taller than the screen shows a soft shade along the bottom until it has been scrolled to the end
  const mb = UI.modalBody, more = () => UI.modal.classList.toggle('more', mb.scrollHeight - mb.scrollTop - mb.clientHeight > 6);
  mb.onscroll = more; mb.scrollTop = 0; setTimeout(more, 60);
  const first = UI.modalBody.querySelector('[autofocus], .btn.primary, button, input'); if (first && cls !== 'atlas-modal') setTimeout(() => first.focus({ preventScroll: true }), 30);
}
function closeModal() {
  // Closing the celebration early is equivalent to waiting for it. Capture the
  // winning instance before clearing the modal so a delayed callback cannot pay twice.
  const win = activePuzzle?.solved ? activePuzzle : null;
  UI.modal.hidden = true; UI.modalBody.innerHTML = ''; paused = !!dlg; activePuzzle = null; activeComic = null;
  const f = modalOnClose; modalOnClose = null; if (f) f();
  if (win) {
    if (win.def.solvedFlag) S.flags[win.def.solvedFlag] = true;
    win.def.onSolve?.(win.st);
    if (!win.def.replay) saveGame();
    updateHud();
  }
}
function modalOpen() { return !UI.modal.hidden; }

// ---------------- notes & signs ----------------
// openNote({title, text, style: 'paper'|'letter'|'sign'|'book'|'poster', draw(c,w,h,t)?, h?})
let noteArt = null;
function openNote(n) {
  sfx('page');
  const paras = String(n.text || '').split('\n').filter(Boolean).map((p) => `<p>${esc(p).replace(/\*(.+?)\*/g, '<strong>$1</strong>')}</p>`).join('');
  openModal(`<div class="note note-${n.style || 'paper'}">${n.title ? `<h2>${esc(n.title)}</h2>` : ''}${n.draw ? `<canvas id="noteCv" width="${(n.w || 440) * 2}" height="${(n.h || 200) * 2}" style="aspect-ratio:${(n.w || 440)}/${(n.h || 200)}"></canvas>` : ''}<div class="note-body">${paras}</div><button class="btn primary" id="bNoteOk">${esc(n.button || 'Done reading')}</button></div>`, 'note-modal', n.onClose);
  noteArt = n.draw ? { n, cv: $('noteCv') } : null;
  $('bNoteOk').onclick = closeModal;
}

// ---------------- puzzles ----------------
// openPuzzle({title, w, h, init() -> state, draw(c, st, t), click(x, y, st), hover?(x,y,st),
//             key?(code, st), check(st) -> bool, onSolve(st), hint, solvedFlag})
// Coordinates are in the puzzle's own w×h space.
let activePuzzle = null;
function openPuzzle(def) {
  if (def.solvedFlag && F(def.solvedFlag) && def.already) { say([[null, def.already]]); return; }
  const w = def.w || 640, h = def.h || 400;
  const st = def.init ? def.init() : {};
  openModal(`<div class="puzzle"><div class="panel-head"><h2>${esc(def.title || 'Take a closer look')}</h2><button class="btn small" id="bPzClose">Step back</button></div>
    <canvas id="pzCv" width="${w * 2}" height="${h * 2}" style="aspect-ratio:${w}/${h}"></canvas>
    ${def.hint ? `<p class="hint">${esc(def.hint)}</p>` : ''}</div>`, 'puzzle-modal', def.onClose);
  const cv = $('pzCv');
  activePuzzle = { def, st, cv, w, h, solved: false, t: 0 };
  const map = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * w, (e.clientY - r.top) / r.height * h]; };
  cv.addEventListener('pointerdown', (e) => {
    if (!activePuzzle || activePuzzle.solved) return;
    const [x, y] = map(e); audioInit();
    if (def.click) def.click(x, y, st);
    checkPuzzle();
  });
  cv.addEventListener('pointermove', (e) => { if (activePuzzle && def.hover) { const [x, y] = map(e); def.hover(x, y, st); } });
  $('bPzClose').onclick = closeModal;
}
function checkPuzzle() {
  const p = activePuzzle; if (!p || p.solved) return;
  if (p.def.check && p.def.check(p.st)) {
    p.solved = true; sfx('solve');
    $('bPzClose').textContent = 'Continue';
    setTimeout(() => { if (activePuzzle === p) closeModal(); }, p.def.solveDelay ?? 900);
  }
}
function puzzleKey(code) {
  if (!activePuzzle?.def.key || code === 'Escape') return false;
  if (!activePuzzle.solved) { activePuzzle.def.key(code, activePuzzle.st); checkPuzzle(); }
  return true;
}
function drawPuzzleFrame(dt) {
  const p = activePuzzle; if (!p || !p.cv.isConnected) return;
  p.t += dt;
  const c = p.cv.getContext('2d'); c.setTransform(2, 0, 0, 2, 0, 0); c.lineJoin = 'round'; c.lineCap = 'round';
  c.clearRect(0, 0, p.w, p.h);
  try { p.def.draw(c, p.st, p.t); } catch (e) { console.error(e); }
  if (p.solved) { c.fillStyle = `rgba(255,246,200,${Math.min(0.5, p.t)})`; c.fillRect(0, 0, p.w, p.h); }
}
// puzzle drawing helpers
function pzButton(c, x, y, w, h, label, on, col = '#fff6e0') { rr(c, x, y, w, h, 10); fs(c, on ? '#ffd25a' : col, 3); c.fillStyle = INK; c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(label, x + w / 2, y + h / 2 + 1); }
function inRect(x, y, rx, ry, rw, rh) { return x >= rx && x <= rx + rw && y >= ry && y <= ry + rh; }

// ---------------- comics ----------------
// playComic(pages, onDone). pages: [[panel, panel, panel], ...]
// panel: {draw(c, t, w, h), caption: 'text', wide: bool}
let activeComic = null;
function playComic(pages, onDone) {
  if (!pages || !pages.length) { if (onDone) onDone(); return; }
  let pi = 0;
  const showPage = () => {
    const page = pages[pi];
    openModal(`<div class="comic"><div class="comic-page" style="grid-template-columns:${page.map((p) => p.wide ? '2fr' : '1fr').join(' ')}">${page.map((p, i) => `<figure class="cpanel" data-i="${i}"><canvas width="${p.wide ? 1240 : 600}" height="460" style="aspect-ratio:${p.wide ? 620 : 300}/230"></canvas>${p.caption ? `<figcaption>${esc(p.caption).replace(/\{name\}/g, esc(S ? S.name : ''))}</figcaption>` : ''}</figure>`).join('')}</div>
      <div class="comic-nav"><span class="comic-count">${pi + 1} / ${pages.length}</span><button class="btn small" id="bSkip">Skip</button><button class="btn primary" id="bComicNext">Next</button></div></div>`, 'comic-modal');
    const figs = [...UI.modalBody.querySelectorAll('.cpanel')];
    activeComic = { page, figs, shown: 1, t: 0 };
    figs.forEach((f, i) => f.classList.toggle('on', i === 0));
    sfx('page');
    const next = () => {
      if (activeComic.shown < figs.length) { figs[activeComic.shown].classList.add('on'); activeComic.shown++; sfx('page'); return; }
      pi++;
      if (pi < pages.length) showPage(); else { closeModal(); if (onDone) onDone(); }
    };
    $('bComicNext').onclick = next;
    UI.modalBody.querySelector('.comic-page').onclick = next;
    $('bSkip').onclick = () => { closeModal(); if (onDone) onDone(); };
  };
  showPage();
}
function drawComicFrame(dt) {
  const k = activeComic; if (!k) return;
  k.t += dt;
  k.page.forEach((p, i) => {
    const cv = k.figs[i] && k.figs[i].querySelector('canvas'); if (!cv || !cv.isConnected) return;
    if (i >= k.shown) return;
    const c = cv.getContext('2d'); const w = p.wide ? 620 : 300, h = 230;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineJoin = 'round'; c.lineCap = 'round'; c.clearRect(0, 0, w, h);
    c.save(); try { p.draw(c, k.t, w, h); } catch (e) { console.error(e); } c.restore();
  });
}
// helper for comic panels: draw a person in a panel
function panelPerson(c, look, x, y, s, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); drawAvatar(c, look, { t: T, ...o }); c.restore(); }
function panelPlayer(c, x, y, s, o = {}) { panelPerson(c, S.look, x, y, s, o); }
function panelBg(c, w, h, stops) { c.fillStyle = vgrad(c, 0, h, stops); c.fillRect(0, 0, w, h); }
function panelSfx(c, text, x, y, size = 34, col = '#ffd25a', rot = -0.12) { c.save(); c.translate(x, y); c.rotate(rot); c.font = `800 ${size}px Sniglet, Nunito, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 6; c.strokeStyle = INK; c.strokeText(text, 0, 0); c.fillStyle = col; c.fillText(text, 0, 0); c.restore(); }
function panelBubble(c, x, y, text, tailX, tailY) {
  c.font = '700 13px Nunito, sans-serif'; const lines = wrapText(c, text, 150); const bw = Math.max(...lines.map((l) => c.measureText(l).width)) + 20, bh = lines.length * 16 + 14;
  const bx = clamp(x - bw / 2, 4, 9999), by = y - bh;
  c.fillStyle = '#fff'; rr(c, bx, by, bw, bh, 10); c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
  if (tailX != null) { c.beginPath(); c.moveTo(clamp(tailX, bx + 10, bx + bw - 10) - 6, by + bh - 1); c.lineTo(tailX, tailY); c.lineTo(clamp(tailX, bx + 10, bx + bw - 10) + 6, by + bh - 1); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.fillRect(clamp(tailX, bx + 10, bx + bw - 10) - 5, by + bh - 3, 10, 3); }
  c.fillStyle = INK; c.textAlign = 'left'; c.textBaseline = 'top'; lines.forEach((l, i) => c.fillText(l, bx + 10, by + 8 + i * 16));
}

// ---------------- bag ----------------
let bagSel = 0, combineFrom = null;
function openBag() {
  if (mode !== 'play' || dlg) return;
  const items = S.inv.map((id) => ({ id, ...ITEMS[id] }));
  if (bagSel >= items.length) bagSel = 0;
  openModal(`<div class="panel bag"><div class="panel-head"><h2>Backpack</h2><button class="btn small" id="bClose">Close</button></div>
    ${items.length ? `<div class="bag-wrap"><div class="bag-grid">${items.map((it, i) => `<button class="slot" data-i="${i}" aria-label="${esc(it.name)}"></button>`).join('')}</div>
    <div class="bag-desc" id="bagDesc"></div></div>`
      : `<p class="empty">Nothing in here yet but crumbs. Talk to people, poke around, look behind things.</p>`}
    <p class="hint" id="bagHint">${combineFrom ? 'Pick a second item to combine with.' : 'Use items on people and things near you, or combine two items.'}</p></div>`, 'bag-modal', () => { combineFrom = null; });
  const desc = () => {
    const it = items[bagSel]; if (!it) return;
    $('bagDesc').innerHTML = `<div class="bd-icon"></div><strong>${esc(it.name)}</strong><span>${esc(typeof it.desc === 'function' ? it.desc() : it.desc)}</span>
      <div class="row left"><button class="btn primary small" id="bUse">Use</button>${it.read ? '<button class="btn small" id="bRead">Read</button>' : ''}${it.examine ? '<button class="btn small" id="bExam">Look closer</button>' : ''}<button class="btn small" id="bComb">Combine</button></div>`;
    $('bagDesc').querySelector('.bd-icon').appendChild(iconCanvas(it, 64));
    $('bUse').onclick = () => { closeModal(); useItem(it.id); };
    if ($('bRead')) $('bRead').onclick = () => { openNote(typeof it.read === 'function' ? it.read() : it.read); };
    if ($('bExam')) $('bExam').onclick = () => { closeModal(); it.examine(); };
    $('bComb').onclick = () => { combineFrom = it.id; $('bagHint').textContent = `Combine ${it.name} with… pick another item.`; UI.modalBody.querySelectorAll('.slot').forEach((s) => s.classList.toggle('combining', items[+s.dataset.i].id === it.id)); };
  };
  UI.modalBody.querySelectorAll('.slot').forEach((b) => {
    const i = +b.dataset.i, it = items[i]; b.appendChild(iconCanvas(it, 52));
    b.onclick = () => {
      if (combineFrom && combineFrom !== it.id) {
        const r = RECIPES[[combineFrom, it.id].sort().join('+')];
        const a = combineFrom; combineFrom = null;
        if (r) { take(a); take(it.id); closeModal(); give(r.result); sfx('solve'); if (r.msg) say([[null, r.msg]]); if (r.after) r.after(); }
        else { sfx('wrong'); $('bagHint').textContent = 'Those two don’t go together.'; UI.modalBody.querySelectorAll('.slot').forEach((s) => s.classList.remove('combining')); }
        return;
      }
      bagSel = i; UI.modalBody.querySelectorAll('.slot').forEach((x) => x.classList.toggle('on', x === b)); desc(); sfx('tick');
    };
  });
  const f = UI.modalBody.querySelectorAll('.slot')[bagSel]; if (f) { f.classList.add('on'); desc(); }
  $('bClose').onclick = closeModal;
}

// ---------------- journal (quests, secrets, stamps) ----------------
const ISLAND_ORDER = () => Object.keys(ISLANDS).filter((id) => !ISLANDS[id].hub).sort((a, b) => (ISLANDS[a].order || 0) - (ISLANDS[b].order || 0));
function islandObjective(island) {
  if (S?.voyages?.[S.island]?.called && S.voyages[S.island].ending == null) return 'Open Leads · ' + atlasTask(S.island);
  return (!F('showDirections') && island?.objective?.()) || island?.goal?.() || '';
}
function journalTasks(tasks, label, guided) {
  if (!tasks.length) return '';
  const rows = tasks.map(q => {
    const name = `<strong>${esc(q.name)}</strong>`;
    const hint = !q.done && q.hint ? esc(q.hint) : '';
    const text = hint && !guided ? `<details><summary>${name}</summary>${hint}</details>` : `<span>${name} ${hint}</span>`;
    return `<li class="${q.done ? 'done' : ''}"><span class="tick">${q.done ? '✓' : ''}</span>${text}</li>`;
  }).join('');
  return `<details class="case-notes" ${guided ? 'open' : ''}><summary>${label} · ${tasks.filter(q => q.done).length} / ${tasks.length}</summary><ul class="quests">${rows}</ul></details>`;
}
function openJournal(tab) {
  if (dlg || !S) return;
  if (typeof storyFixSave === 'function') storyFixSave();
  tab = tab || 'island';
  if (tab !== 'island') return openJournalTab(tab);
  const isl = scene && mode === 'play' ? scene.island : S.island;
  const I = isl && ISLANDS[isl];
  const quests = I && I.quests ? I.quests() : [];
  const secretsFound = isl ? Object.keys(S.collected).filter((k) => k.startsWith('secret_' + isl)).length : 0;
  const all = ISLAND_ORDER();
  const guided = F('showDirections');
  const direction = I?.goal?.() || '';
  const objective = islandObjective(I);
  const bonus = I && I.bonus && S.stamps.includes(isl) ? I.bonus() : [];
  openModal(`<div class="panel journal"><div class="panel-head"><h2>${esc(S.name)}’s journal</h2><button class="btn small" id="bClose">Close</button></div>
    ${journalTabs('island')}
    ${I ? `<section class="j-isl" style="--ic:${I.stampColor || '#188583'}"><p class="eyebrow">${esc(I.name)}</p>
      <p class="goal">${esc(objective)}</p>
      ${!guided && direction && objective !== direction ? `<details><summary>Point me in the right direction</summary>${esc(direction)}</details>` : ''}
      <label class="guide-toggle"><input id="directions" type="checkbox" ${guided ? 'checked' : ''}> Show step-by-step directions</label>
      ${atlasLabel(isl)}
      ${journalTasks(quests, 'Clues & errands', guided)}
      ${journalTasks(bonus, 'Bonus quests', guided)}
      <p class="secrets">Secrets found · ${secretsFound} of ${I.secrets || 0}</p></section>` : ''}
    <p class="eyebrow">Island stamps · ${S.stamps.length} of ${all.length}</p>
    <div class="stamps">${all.map((id) => `<div class="stamp ${S.stamps.includes(id) ? 'got' : ''}"><canvas width="200" height="200" data-id="${id}"></canvas><strong>${esc(ISLANDS[id].name)}</strong>${islandTime(id) ? '<small>' + islandTime(id) + '</small>' : ''}</div>`).join('')}</div>
    <p class="secrets">Times track active play toward each stamp from this update onward.</p>
    <div class="row left">${mode === 'play' ? '<button class="btn" id="bCloset">Closet</button>' : ''}<button class="btn" id="bErase">Start over</button></div></div>`, 'journal-modal');
  UI.modalBody.querySelectorAll('.stamp canvas').forEach((cv) => {
    const c = cv.getContext('2d'); c.translate(100, 100);
    if (S.stamps.includes(cv.dataset.id)) { c.rotate(-0.12); drawStamp(c, cv.dataset.id, 90); }
    else { c.setLineDash([10, 8]); circ(c, 0, 0, 86); c.lineWidth = 4; c.strokeStyle = 'rgba(34,28,53,.25)'; c.stroke(); c.fillStyle = 'rgba(34,28,53,.3)'; c.font = '800 64px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 0, 4); }
  });
  $('bClose').onclick = closeModal; journalTabWire();
  if ($('aJournal')) $('aJournal').onclick = () => openAtlas(isl);
  if ($('directions')) $('directions').onchange = (e) => { setF('showDirections', e.target.checked); STORY.goalT = 0; openJournal(); };
  if ($('bCloset')) $('bCloset').onclick = openCloset;
  $('bErase').onclick = () => {
    const r = UI.modalBody.querySelector('.journal .row');
    r.innerHTML = `<p class="warn">This erases every stamp, coin, item and outfit.</p><button class="btn danger" id="bWipe2">Erase everything</button><button class="btn" id="bKeep">Keep playing</button>`;
    $('bWipe2').onclick = () => { wipeGame(); if (typeof albumWipe === 'function') albumWipe(); S = null; scene = null; closeModal(); showTitle(); };
    $('bKeep').onclick = openJournal;
  };
}
function drawStamp(c, id, R) {
  const I = ISLANDS[id], col = I.stampColor;
  c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
  circ(c, 0, 0, R); c.fillStyle = '#fff8ea'; c.fill();
  c.lineWidth = R * 0.07; c.strokeStyle = col; c.stroke();
  c.setLineDash([R * 0.08, R * 0.06]); circ(c, 0, 0, R * 0.84); c.lineWidth = R * 0.03; c.stroke(); c.setLineDash([]);
  c.save(); c.scale(R / 100, R / 100);
  if (I.stamp) I.stamp(c, T); else { c.fillStyle = col; star(c, 0, 0, 50, 22); c.fill(); }
  c.restore(); c.restore();
}

// ---------------- closet, copy outfit, shop ----------------
const PART_KEYS = {
  Hat: ['hat', 'hatColor'], Hair: ['hair', 'hairColor'], Face: ['glasses', 'beard', 'mustache', 'freckles', 'eyes', 'eyeColor', 'brows', 'lips'],
  Shirt: ['shirt', 'pattern'], Pants: ['pants', 'shoes'], Extras: ['scarf', 'extra', 'extraColor'],
};
function lookPreview(cv, look, s = 2.2) {
  if (!cv._hd) { cv._hd = true; cv.width *= 2; cv.height *= 2; } // twice the pixels: sharp on dense screens (CSS sets the display size)
  const c = cv.getContext('2d'); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, cv.width, cv.height);
  c.translate(cv.width / 4, cv.height / 2 - 16); c.scale(s, s); c.lineJoin = 'round'; c.lineCap = 'round';
  drawAvatar(c, fullLook(look), { facing: 1, t: T, hd: true });
}
let previewCanvases = [];
function openCopyOutfit(actor) {
  if (!actor || !actor.look) return;
  const theirs = fullLook(actor.look);
  const pick = { Hat: true, Hair: false, Face: false, Shirt: true, Pants: true, Extras: true };
  const mix = () => { const L = { ...fullLook(S.look) }; for (const k in pick) if (pick[k]) for (const f of PART_KEYS[k]) L[f] = theirs[f]; return L; };
  openModal(`<div class="panel copy"><div class="panel-head"><h2>Copy ${esc(actor.name)}’s outfit</h2><button class="btn small" id="bClose">Cancel</button></div>
    <div class="copy-row"><figure><canvas id="cvThem" width="200" height="250"></canvas><figcaption>${esc(actor.name)}</figcaption></figure>
    <div class="copy-mid">${Object.keys(pick).map((k) => `<button class="chip ${pick[k] ? 'on' : ''}" data-k="${k}" aria-pressed="${pick[k]}">${k}</button>`).join('')}</div>
    <figure><canvas id="cvYou" width="200" height="250"></canvas><figcaption>You</figcaption></figure></div>
    <div class="row left"><button class="btn primary" id="bWear">Wear it</button><button class="btn" id="bSaveCloset">Wear and save to closet</button></div></div>`, 'copy-modal', () => { previewCanvases = []; });
  previewCanvases = [[$('cvThem'), () => theirs], [$('cvYou'), mix]];
  UI.modalBody.querySelectorAll('.chip').forEach((b) => b.onclick = () => { pick[b.dataset.k] = !pick[b.dataset.k]; b.classList.toggle('on', pick[b.dataset.k]); b.setAttribute('aria-pressed', pick[b.dataset.k]); sfx('tick'); });
  $('bClose').onclick = closeModal;
  $('bWear').onclick = () => { S.look = mix(); saveGame(); closeModal(); sfx('get'); toast(`You’re wearing ${actor.name}’s look`); };
  $('bSaveCloset').onclick = () => { S.look = mix(); S.closet.push({ name: actor.name + ' style', look: S.look }); if (S.closet.length > 12) S.closet.shift(); saveGame(); closeModal(); sfx('get'); toast('Saved to your closet'); };
}
function openCloset() {
  const owned = S.owned.map((id) => OUTFITS[id]).filter(Boolean);
  const saved = S.closet;
  openModal(`<div class="panel closet"><div class="panel-head"><h2>Your closet</h2><button class="btn small" id="bClose">Close</button></div>
    <p class="hint">Outfits you’ve earned or bought, plus looks you copied from people.</p>
    <div class="outfit-grid">${owned.map((o, i) => `<button class="outfit" data-o="${i}"><canvas width="160" height="200"></canvas><span>${esc(o.name)}</span></button>`).join('')}
    ${saved.map((o, i) => `<button class="outfit" data-s="${i}"><canvas width="160" height="200"></canvas><span>${esc(o.name)}</span></button>`).join('')}
    ${!owned.length && !saved.length ? '<p class="empty wide">Empty for now. Finish islands, visit the shop in Driftwind Harbor, or copy what people are wearing.</p>' : ''}</div>
    <div class="row left"><button class="btn" id="bEditLook">Change face and hair</button></div></div>`, 'closet-modal', () => { previewCanvases = []; });
  previewCanvases = [];
  UI.modalBody.querySelectorAll('.outfit').forEach((b) => {
    const look = b.dataset.o != null ? { ...fullLook(S.look), ...owned[+b.dataset.o].look } : saved[+b.dataset.s].look;
    previewCanvases.push([b.querySelector('canvas'), () => look, 1.5]);
    b.onclick = () => { S.look = look; saveGame(); sfx('get'); toast('Outfit on!'); closeModal(); };
  });
  $('bClose').onclick = closeModal;
  $('bEditLook').onclick = () => openCreator(true);
}
function openShop(stock, shopName = 'Shop') {
  const list = stock.map((id) => ({ id, ...OUTFITS[id] })).filter((o) => o.name);
  const render = () => {
    openModal(`<div class="panel shop"><div class="panel-head"><h2>${esc(shopName)}</h2><span class="coins-pill"><i class="coin-ico"></i>${S.coins || 0}</span><button class="btn small" id="bClose">Close</button></div>
      <div class="outfit-grid">${list.map((o, i) => { const own = S.owned.includes(o.id); return `<div class="outfit shopitem"><canvas width="160" height="200"></canvas><span>${esc(o.name)}</span><button class="btn small ${own ? '' : 'primary'}" data-i="${i}">${own ? 'Wear' : `Buy · ${o.price}`}</button></div>`; }).join('')}</div>
      <p class="hint">Coins hide all over the islands. Finishing an island pays a bonus too.</p></div>`, 'shop-modal', () => { previewCanvases = []; });
    previewCanvases = [];
    UI.modalBody.querySelectorAll('.shopitem').forEach((el, i) => previewCanvases.push([el.querySelector('canvas'), () => ({ ...fullLook(S.look), ...list[i].look }), 1.5]));
    UI.modalBody.querySelectorAll('.shopitem .btn').forEach((b) => b.onclick = () => {
      const o = list[+b.dataset.i];
      if (S.owned.includes(o.id)) { S.look = { ...fullLook(S.look), ...o.look }; saveGame(); sfx('get'); toast(`Wearing: ${o.name}`); render(); return; }
      if ((S.coins || 0) < o.price) { sfx('wrong'); toast(`You need ${o.price - (S.coins || 0)} more coins.`); return; }
      S.coins -= o.price; S.owned.push(o.id); S.look = { ...fullLook(S.look), ...o.look }; saveGame(); updateHud(); sfx('coin'); sfx('get'); toast(`Bought and wearing: ${o.name}`); render();
    });
    $('bClose').onclick = closeModal;
  };
  render();
}
function drawPreviews() { for (const [cv, fn, s] of previewCanvases) if (cv && cv.isConnected) lookPreview(cv, fn(), s || 2.2); }

// ---------------- stamps ----------------
function awardStamp(id) {
  if (S.stamps.includes(id)) return;
  const I = ISLANDS[id];
  // the stamp and its rewards are given (and saved) together: closing the tab during the ending comic must not lose the coins and outfit
  const coins = I.rewardCoins || 150;
  S.stamps.push(id); S.coins = (S.coins || 0) + coins;
  if (I.rewardOutfit && !S.owned.includes(I.rewardOutfit)) S.owned.push(I.rewardOutfit);
  saveGame();
  if (typeof snapPhoto === 'function') snapPhoto(`${I.name}: island complete!`, 'stamp_' + id);
  const finish = () => {
    sfx('fanfare'); confetti(140); sfx('coin'); updateHud();
    const n = ISLAND_ORDER().length, done = S.stamps.filter((s) => ISLAND_ORDER().includes(s)).length;
    const note = typeof mapNote === 'function' ? mapNote() : null; // the story may have somewhere to send the player next
    setTimeout(() => {
      openModal(`<div class="award"><canvas id="stampCv" width="300" height="300"></canvas>
        <p class="eyebrow">Island complete${islandTime(id) ? ' · ' + islandTime(id) : ''}</p><h2>${esc(I.name)}</h2>
        ${I.encore ? '<p>Replay “' + esc(I.encore().title) + '” in Journal → Stories.</p>' : ''}
        ${S.voyages?.[id]?.ending!=null?'<p>'+esc(atlasTask(id))+'</p>':''}
        <p class="reward"><span><i class="coin-ico"></i> +${coins} coins</span>${I.rewardOutfit ? `<span>New outfit: ${esc(OUTFITS[I.rewardOutfit].name)}</span>` : ''}</p>
        <p>${note ? esc(note) : done >= n ? `Every stamp collected! ${esc(S.name)}, you’re the most famous traveler in the Driftwind chain.` : `${n - done} more island${n - done > 1 ? 's' : ''} to go. Hop on the Kitefish whenever you’re ready.`}</p>
        <div class="row"><button class="btn big primary" id="bAw">Keep exploring</button><button class="btn big" id="bAwMap">Open the map</button></div></div>`, 'award-modal');
      const cv = $('stampCv'), c = cv.getContext('2d'); let k = 0;
      const anim = () => { if (!cv.isConnected) return; k = Math.min(1, k + 0.05); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 300, 300); c.translate(150, 150); const s = 1 + (1 - k) * 1.6; c.scale(s, s); c.rotate(-0.15 * k); c.globalAlpha = k; drawStamp(c, id, 120); requestAnimationFrame(anim); };
      anim(); setTimeout(() => sfx('thud'), 350);
      $('bAw').onclick = closeModal; $('bAwMap').onclick = () => { closeModal(); openMap(true); };
    }, 500);
  };
  if (I.comicOutro) setTimeout(() => playComic(I.comicOutro(), finish), 400); else finish();
}

// ---------------- journal tabs: album, Island Files, powers & pets, badges ----------------
function journalTabs(on) {
  const t = [['island', 'Island'], ['stories', 'Stories'], ['album', 'Photo album'], ['files', 'Island Files'], ['kit', 'Powers & pets'], ['badges', 'Badges'], ['help', 'Controls']];
  return `<div class="jtabs">${t.map(([k, l]) => `<button class="btn small ${k === on ? 'on' : ''}" data-tab="${k}">${l}</button>`).join('')}</div>`;
}
function journalTabWire() { UI.modalBody.querySelectorAll('.jtabs [data-tab]').forEach((b) => { b.onclick = () => { sfx('page'); openJournal(b.dataset.tab); }; }); }
function openJournalTab(tab) {
  let body = '';
  if (tab === 'stories') {
    const episodes = ISLAND_ORDER().filter(id => ISLANDS[id].encore && S.stamps.includes(id));
    body = `<p class="eyebrow">The missing pier</p><p class="goal">${esc(harborReport())}</p>
      <div class="row left"><button id="chart" class="btn primary">${F('hub_channel') ? 'View' : 'Investigate'} the chart</button></div>
      ${ISLANDS.crown ? crownReturnMail() : ''}
      <p class="eyebrow">Play a story again</p>
      <p class="goal">Each stamp unlocks a scene here. Your choices in a replay leave the adventure as you saved it.</p>
      <div class="encores">${episodes.map(id => `<button class="btn" data-replay="${id}"><span>${esc(ISLANDS[id].name)}</span>${esc(ISLANDS[id].encore().title)}</button>`).join('')}</div>`;
  } else if (tab === 'album') {
    const al = (typeof albumLoad === 'function' ? albumLoad() : []).filter((p) => !p.owner || p.owner === S.name);
    body = al.length ? `<div class="album">${al.map((p, i) => `<figure style="--r:${((i * 37) % 7 - 3) * 0.6}deg"><img src="${p.img}" alt="${esc(p.caption)}"><figcaption>${esc(p.caption)}<small>${esc((ISLANDS[p.island] || {}).name || '')} · ${esc(p.place || '')}</small></figcaption></figure>`).join('')}</div>`
      : `<p class="empty">No photos yet. Big story moments are photographed for you automatically.</p>`;
  } else if (tab === 'files') {
    const all = Object.entries(SAGA).sort((a, b) => (a[1].n || 0) - (b[1].n || 0));
    const got = all.filter(([id]) => S.saga.includes(id));
    body = `<p class="goal">Letters, exhibits and first-hand accounts from your travels. Found <strong>${got.length} of ${all.length}</strong>.</p>
      <ul class="quests files">${all.map(([id, f]) => S.saga.includes(id) ? `<li class="done"><span class="tick">✓</span><span><strong>${esc(f.title)}</strong> <small>(${esc((ISLANDS[f.island] || {}).name || '')})</small> <button class="btn small" data-file="${id}">Read</button></span></li>` : `<li><span class="tick"></span><span><strong>???</strong> — hidden somewhere on ${esc((ISLANDS[f.island] || {}).name || 'an island')}</span></li>`).join('')}</ul>`;
  } else if (tab === 'kit') {
    const pw = Object.entries(POWERS), pets = Object.entries(PETS);
    body = `<p class="eyebrow">Powers · ${TOUCH ? 'tap the Power button to use' : 'press Q to use'}</p>${pw.length ? `<div class="kit-grid">${pw.map(([id, p]) => S.powers.includes(id) ? `<button class="btn ${S.power === id ? 'on' : ''}" data-power="${id}" title="${esc(p.desc)}"><span class="ic" data-ic="p:${id}"></span><strong>${esc(p.name)}</strong></button>` : `<button class="btn lock" disabled><strong>???</strong><small>${esc((ISLANDS[p.island] || {}).name || '')}</small></button>`).join('')}</div>` : '<p class="empty">No powers exist yet.</p>'}
      <p class="eyebrow" style="margin-top:1em">Pets</p>${pets.length ? `<div class="kit-grid">${pets.map(([id, p]) => S.pets.includes(id) ? `<button class="btn ${S.pet === id ? 'on' : ''}" data-pet="${id}" title="${esc(p.desc || '')}"><span class="ic" data-ic="t:${id}"></span><strong>${esc(p.name)}</strong></button>` : `<button class="btn lock" disabled><strong>${esc(p.name)}</strong><small>${p.price ? p.price + ' coins' : esc(p.where || 'not found yet')}</small></button>`).join('')}<button class="btn ${!S.pet ? 'on' : ''}" data-pet=""><strong>No pet</strong></button></div>` : '<p class="empty">No pets yet.</p>'}`;
  } else if (tab === 'help') {
    const K = (...k) => k.map((x) => `<kbd>${x}</kbd>`).join('');
    const touchList = `<ul class="keylist">
        <li><span>${TOUCH ? 'Tap' : 'Click or tap'} the ground</span><span>Walk there. Hold to keep walking.</span></li>
        <li><span>${TOUCH ? 'Tap' : 'Click'} above your head</span><span>Jump</span></li>
        <li><span>${TOUCH ? 'Tap' : 'Click'} people and things</span><span>Walk over and talk, use, read or go in</span></li>
      </ul>`;
    body = `${TOUCH ? `<p class="eyebrow">Touch</p>${touchList}` : ''}<p class="eyebrow"${TOUCH ? ' style="margin-top:1em"' : ''}>Keyboard${TOUCH ? ', if you have one' : ''}</p>
      <ul class="keylist">
        <li><span>${K('←', '→')} or ${K('A', 'D')}</span><span>Walk</span></li>
        <li><span>${K('Space')} or ${K('↑')}</span><span>Jump</span></li>
        <li><span>${K('E')} or ${K('Enter')}</span><span>Talk, use, read, go in. ${K('↑')} also opens a door.</span></li>
        <li><span>${K('↑', '↓')}</span><span>Climb ladders. ${K('↓')} drops through a thin platform.</span></li>
        <li><span>${K('B')} ${K('J')} ${K('M')} ${K('Q')} ${K('L')}</span><span>Backpack, journal, map, power, island leads</span></li>
        <li><span>${K('Space')}</span><span>Next line in a conversation</span></li>
        <li><span>${K('1')}–${K('9')} or ${K('↑', '↓')} ${K('Enter')}</span><span>Pick an answer</span></li>
        <li><span>${K('←', '→', '↑', '↓')} ${K('Enter')}</span><span>On the map: pick an island and fly there</span></li>
        <li><span>${K('Esc')}</span><span>Close a window, or leave the map</span></li>
      </ul>
      ${TOUCH ? '' : `<p class="eyebrow" style="margin-top:1em">Mouse or touch</p>${touchList}`}`;
  } else if (tab === 'badges') {
    const all = Object.entries(BADGES);
    body = `<p class="goal">Badges earned: <strong>${S.badges.length} of ${all.length}</strong></p><ul class="quests">${all.map(([id, b]) => `<li class="${S.badges.includes(id) ? 'done' : ''}"><span class="tick">${S.badges.includes(id) ? '★' : ''}</span><span><strong>${S.badges.includes(id) || !b.secret ? esc(b.name) : '???'}</strong> — ${S.badges.includes(id) || !b.secret ? esc(b.desc) : 'A secret badge.'}</span></li>`).join('')}</ul>`;
  }
  openModal(`<div class="panel journal"><div class="panel-head"><h2>${esc(S.name)}’s journal</h2><button class="btn small" id="bClose">Close</button></div>${journalTabs(tab)}${body}</div>`, 'journal-modal');
  $('bClose').onclick = closeModal; journalTabWire();
  if ($('chart')) $('chart').onclick = () => openPuzzle(harborChart());
  UI.modalBody.querySelectorAll('[data-signal]').forEach(b => {
    b.onclick = () => { setF('hub_return', b.dataset.signal); sfx('page'); openJournal('stories'); };
  });
  UI.modalBody.querySelectorAll('[data-replay]').forEach(b => {
    b.onclick = () => {
      const def = ISLANDS[b.dataset.replay].encore();
      openPuzzle({ ...def, replay: true, solvedFlag: null, onSolve: () => { toast('Encore complete!'); openJournal('stories'); },
        onClose: null });
    };
  });
  UI.modalBody.querySelectorAll('[data-file]').forEach((b) => { b.onclick = () => { const f = SAGA[b.dataset.file]; openNote({ title: f.title, style: f.style || 'paper', text: f.text }); }; });
  UI.modalBody.querySelectorAll('[data-power]').forEach((b) => { b.onclick = () => { S.power = b.dataset.power; saveGame(); sfx('get'); updatePowerBtn(); openJournal('kit'); }; });
  UI.modalBody.querySelectorAll('[data-pet]').forEach((b) => { b.onclick = () => { S.pet = b.dataset.pet || null; PET.sid = null; saveGame(); sfx('pop'); openJournal('kit'); }; });
  UI.modalBody.querySelectorAll('[data-ic]').forEach((el) => { const [k, id] = el.dataset.ic.split(':'); const it = k === 'p' ? POWERS[id] : PETS[id]; if (it && it.icon) el.appendChild(iconCanvas(it, 44)); });
}
