// ============================================================
// TALK — speech bubbles over people's heads, choices, captions
// ------------------------------------------------------------
// say(lines, onDone). Each line is one of:
//   ['Speaker', 'text']            speaker = actor name, 'me', or null (narration caption)
//   ['Speaker', 'text', {mood}]    mood for the speaker's face: happy|sad|wow|angry|smug
//   () => {...}                    runs code, then continues
//   {wait: 1.2}                    pause (lets in-world animation play)
//   {choices: [['Option', [lines...]], ...]}   player picks one; its lines play next
// {name} in text becomes the player's name.
// ============================================================
let dlg = null;
function say(lines, onDone) {
  if (dlg) { dlg.lines.splice(dlg.i + 1, 0, ...lines); if (onDone) { const prev = dlg.onDone; dlg.onDone = () => { if (prev) prev(); onDone(); }; } return; }
  dlg = { lines: lines.slice(), i: -1, onDone, text: '', shown: 0, wait: 0, choices: null, hover: -1, rects: [] };
  clearMovement(); paused = true; P.target = null; P.pending = null; P.vx = 0;   // (no walking on the spot while talking)
  nextLine();
}
function dlgActor() {
  if (!dlg || !dlg.who || dlg.who === 'me') return null;
  return activeActors().find((a) => a.name === dlg.who) || null;
}
function nextLine() {
  if (!dlg) return;
  dlg.i++;
  dlg.choices = null;
  while (dlg.i < dlg.lines.length) {
    const L = dlg.lines[dlg.i];
    if (typeof L === 'function') { L(); if (!dlg) return; dlg.i++; continue; }
    break;
  }
  if (dlg.i >= dlg.lines.length) {
    const cb = dlg.onDone; dlg = null; paused = false; updateCopyBtn();
    if (cb) cb();
    return;
  }
  const L = dlg.lines[dlg.i];
  if (L && L.wait != null) { dlg.wait = L.wait; dlg.who = null; dlg.text = ''; dlg.shown = 0; return; }
  if (L && L.choices) { dlg.choices = L.choices; dlg.who = 'me'; dlg.text = ''; dlg.shown = 0; dlg.hover = -1; dlg.t0 = T; dlg.prevWho = null; return; }
  const [who, text, opt] = L;
  dlg.prevWho = dlg.text ? dlg.who : null; dlg.t0 = T;
  dlg.who = who; dlg.text = String(text).replace(/\{name\}/g, S.name); dlg.shown = 0; dlg.mood = opt && opt.mood;
  if (who === 'me') { const a = lastTalkActor(); if (a) P.facing = Math.sign(a.x - P.x) || P.facing; }
  else { const a = dlgActor(); if (a) { dlg.lastActor = a; if (!dlg.spaceA) dlg.spaceA = a; P.facing = Math.sign(a.x - P.x) || P.facing; } }
  updateCopyBtn();
}
function lastTalkActor() { return dlg && dlg.lastActor; }
function pickChoice(i) {
  if (!dlg || !dlg.choices || !dlg.choices[i]) return;
  const [label, branch] = dlg.choices[i];
  sfx('tick');
  dlg.lines.splice(dlg.i + 1, 0, ['me', label], ...(branch || []));
  nextLine();
}
function advanceDialog() {
  if (!dlg) return;
  if (dlg.choices) return;
  if (dlg.wait > 0) return;
  if (dlg.shown < dlg.text.length) { dlg.shown = dlg.text.length; return; }
  sfx('tick'); nextLine();
}
// Personal space: two big heads standing 34 px apart overlap. While a conversation runs, the player shuffles back
// until there is a head's width of air between them (never off a ledge, through a wall, or during a scripted walk).
const TALK_GAP = 34;
function talkDist(a) { return (actorW(a) / 2) * (a.scale || 1) + 27 + TALK_GAP; }
function talkSpace(dt) {
  const a = dlg.spaceA; if (!a || !(a.look || a.model3d || a.draw) || !P.onGround || P.climb || P.target != null || a.moving || Math.abs(P.y - a.y) > 60) { if (dlg.spacing) { dlg.spacing = false; P.vx = 0; } return; }
  const dx = P.x - a.x, need = talkDist(a) - Math.abs(dx);
  if (need <= 1) { if (dlg.spacing) { dlg.spacing = false; P.vx = 0; } return; }
  const dir = dx >= 0 ? 1 : -1; let nx = P.x + dir * Math.min(need, 190 * dt);
  const pl = P.plat, lo = Math.max(20, pl ? pl.x + 14 : 20), hi = Math.min(scene.w - 20, pl ? pl.x + pl.w - 14 : scene.w - 20);
  nx = clamp(nx, Math.min(lo, P.x), Math.max(hi, P.x));
  for (const w of scene.walls || []) { if (w.cond && !w.cond()) continue; if (P.y > w.top + 1 && P.y - 80 < (w.bot ?? 99999)) { if (dir > 0 && P.x <= w.x1 - 14 && nx > w.x1 - 14) nx = w.x1 - 14; if (dir < 0 && P.x >= w.x2 + 14 && nx < w.x2 + 14) nx = w.x2 + 14; } }
  // and never back into somebody else
  for (const b of activeActors()) { if (b === a || !b.look || (b.hideWhen && b.hideWhen()) || Math.abs(b.y - P.y) > 60) continue; if (dir > 0 && b.x > P.x && nx > b.x - 74) nx = Math.max(P.x, b.x - 74); if (dir < 0 && b.x < P.x && nx < b.x + 74) nx = Math.min(P.x, b.x + 74); }
  if (Math.abs(nx - P.x) < 0.01 || dt <= 0) { if (dlg.spacing) { dlg.spacing = false; P.vx = 0; } return; }   // boxed in: stay put
  P.vx = (nx - P.x) / dt; P.x = nx; P.facing = -dir; dlg.spacing = true;
}
function updateDialog(dt) {
  if (!dlg) return;
  talkSpace(dt);
  if (dlg.wait > 0) { dlg.wait -= dt; if (dlg.wait <= 0) { dlg.wait = 0; nextLine(); } return; }
  const before = Math.floor(dlg.shown);
  dlg.shown = Math.min(dlg.text.length, dlg.shown + dt * 60);
  const n = Math.floor(dlg.shown);
  if (Math.floor(n / 3) !== Math.floor(before / 3)) { const m = n - n % 3, k = blipNote(dlg.text, m); if (k) sfx('blip', (dlg.who === 'me' ? 1.25 : (dlgActor() && dlgActor().voice) || 1) * k); }   // every third letter, at any frame rate
}
// Talking sounds: a short note for every three letters as the words appear, around the speaker's own pitch.
// The note follows the vowel just shown (u and o low, a in the middle, e and i high), so a line goes
// "blip bloop blop" and the same word always sounds the same. Gaps and punctuation are silent.
const BLIP_STEPS = [-4, -2, 0, 3, 5];   // semitones for u o a e i
function blipNote(text, n) {
  let pick = '';
  for (let i = Math.max(0, n - 3); i < n; i++) {
    const c = (text[i] || ' ').toLowerCase();
    if ('uoaei'.includes(c)) { pick = c; break; }
    if (!pick && (c !== c.toUpperCase() || (c >= '0' && c <= '9'))) pick = c;
  }
  if (!pick) return 0;
  const v = 'uoaei'.indexOf(pick);
  return Math.pow(2, BLIP_STEPS[v >= 0 ? v : pick.charCodeAt(0) % 5] / 12);
}
// The text appears fast, but the speaker goes on "saying" the line at a speaking pace: mouth, gestures and mood
// keep going for a few seconds after the words are all on screen.
const SPEECH_CPS = 17, SPEECH_MAX = 4.2;
function isTalking(who) {
  if (!dlg || dlg.choices || dlg.who !== who || !dlg.text) return false;
  if (dlg.shown < dlg.text.length) return true;
  const el = T - (dlg.t0 || 0);
  return el < SPEECH_MAX && el * SPEECH_CPS < dlg.text.length;
}
// mouth shape for the sound being spoken right now: o = how open (0..1), r = 1 for round sounds (o, u, w)
const _vis = { o: 0, r: 0 };
function talkViseme() {
  _vis.o = 0; _vis.r = 0;
  if (!dlg || !dlg.text) return _vis;
  const ch = dlg.text[Math.min(dlg.text.length - 1, Math.floor((T - (dlg.t0 || 0)) * SPEECH_CPS))] || ' ', c = ch.toLowerCase();
  if (c === 'a') _vis.o = 1; else if (c === 'e' || c === 'i') _vis.o = 0.62; else if (c === 'o' || c === 'u' || c === 'w') { _vis.o = 0.8; _vis.r = 1; }
  else if ('yhlrn'.includes(c)) _vis.o = 0.42; else if ('mbp'.includes(c)) _vis.o = 0; else if (c === 'f' || c === 'v') _vis.o = 0.14;
  else if (c >= 'a' && c <= 'z') _vis.o = 0.3; else if (c >= '0' && c <= '9') _vis.o = 0.6; else _vis.o = 0.03;   // spaces and punctuation: lips together
  if (ch !== c) _vis.o = Math.min(1, _vis.o * 1.25);                                                              // SHOUTED letters open wider
  return _vis;
}
// bubbles pop in: from nothing when a new speaker starts, a small pulse when the same speaker carries on
function popK(from) { const x = clamp(((T - ((dlg && dlg.t0) || 0)) / 0.2), 0, 1), b = x - 1; return from + (1 - from) * (1 + 2.70158 * b * b * b + 1.70158 * b * b); }

// ---- wrapping + drawing ----
function wrapText(c, text, maxW) {
  const words = text.split(' '); const lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }
  if (cur) lines.push(cur);
  return lines;
}
function speakerAnchor(who) {
  if (who === 'me') return { x: P.x, y: P.y - PH - 26 };
  const a = activeActors().find((a) => a.name === who);
  if (!a || a.x < cam.x - 40 || a.x > cam.x + W + 40) return null;
  const top = a.bubbleY != null ? a.bubbleY : a.y - actorH(a) - 8;
  return { x: a.x + (a.bubbleX || 0), y: top };
}
function drawBubble(c, ax, ay, text, name, opts = {}) {
  c.font = '700 17px Nunito, sans-serif';
  const maxW = opts.maxW || 330;
  const lines = wrapText(c, text, maxW);
  const full = opts.fullText ? wrapText(c, opts.fullText, maxW) : lines;
  const bw = Math.max(opts.minW || 120, ...full.map((l) => c.measureText(l).width)) + 34;
  const lh = 22, bh = full.length * lh + 26;
  let bx = clamp(ax - bw / 2, cam.x + 10, cam.x + W - bw - 10);
  let by = ay - bh - 16;
  const topFor = (x) => cam.y + Math.max(58, uiTop(x - cam.x, x - cam.x + bw)) + (name ? 12 : 0);   // clear of the name panel and the buttons (and room for the name tag)
  if (by < topFor(bx)) {
    by = topFor(bx);
    // no room above a speaker who is high on the screen: put the bubble beside them, not over their face
    if (by + bh > ay + 8) { const right = ax - cam.x < W / 2; bx = clamp(right ? ax + 48 : ax - 48 - bw, cam.x + 10, cam.x + W - bw - 10); by = Math.max(by, topFor(bx)); }
  }
  // tail
  const tx = clamp(ax, bx + 24, bx + bw - 24);
  c.fillStyle = opts.fill || '#fff';
  rr(c, bx, by, bw, bh, 18); c.fill();
  c.beginPath(); c.moveTo(tx - 10, by + bh - 2); c.lineTo(tx + (ax > tx ? 6 : -6) + (ax - tx) * 0.3, Math.max(by + bh + 14, Math.min(ay - 4, by + bh + 22))); c.lineTo(tx + 10, by + bh - 2); c.closePath(); c.fill();
  c.lineWidth = 3; c.strokeStyle = INK;
  c.beginPath(); c.moveTo(tx - 10, by + bh); c.lineTo(tx + (ax > tx ? 6 : -6) + (ax - tx) * 0.3, Math.max(by + bh + 14, Math.min(ay - 4, by + bh + 22))); c.lineTo(tx + 10, by + bh); c.stroke();
  rr(c, bx, by, bw, bh, 18); c.stroke();
  c.fillStyle = opts.fill || '#fff'; c.fillRect(tx - 8, by + bh - 4, 16, 5);
  c.fillStyle = INK; c.textAlign = 'left'; c.textBaseline = 'top';
  lines.forEach((l, i) => c.fillText(l, bx + 17, by + 13 + i * lh));
  if (name) {
    c.font = '800 12px Nunito, sans-serif'; const nw = c.measureText(name).width + 18;
    rr(c, bx + 14, by - 11, nw, 20, 10); fs(c, opts.nameCol || '#ffd25a', 2.5);
    c.fillStyle = INK; c.textBaseline = 'middle'; c.fillText(name, bx + 23, by - 1);
  }
  if (opts.more) { c.fillStyle = INK; c.font = '800 14px Nunito, sans-serif'; c.textAlign = 'right'; c.textBaseline = 'alphabetic'; c.fillText('▸', bx + bw - 12 + Math.sin(T * 8) * 2, by + bh - 8); }
  return { x: bx, y: by, w: bw, h: bh };
}
function drawCaption(c, text, name, more, portraitActor) {
  // narration / off-screen speaker: a comic caption box at the top
  c.save(); c.setTransform(scaleK, 0, 0, scaleK, 0, 0);
  c.font = '700 18px Nunito, sans-serif';
  const hasP = !!portraitActor;
  const maxW = hasP ? 560 : 640;
  const lines = wrapText(c, dlg.text, maxW);
  const bw = Math.min(W - 60, Math.max(300, ...lines.map((l) => c.measureText(l).width)) + 44 + (hasP ? 90 : 0));
  const bh = Math.max(hasP ? 96 : 0, lines.length * 24 + 30);
  const bx = (W - bw) / 2, by = Math.max(62, uiTop(bx, bx + bw));
  c.fillStyle = '#fff3b8'; rr(c, bx, by, bw, bh, 6); c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
  c.fillStyle = 'rgba(34,28,53,.12)'; c.fillRect(bx + 4, by + bh, bw - 4, 5);
  if (hasP) {
    c.save(); rr(c, bx + 12, by + 12, 72, 72, 36); c.fillStyle = '#ffe1a0'; c.fill(); c.clip();
    const face = portraitActor.look && avatarPortrait(portraitActor.look, portraitActor.mood);
    if (face) c.drawImage(face, bx + 12, by + 12, 72, 72);
    else {
      c.translate(bx + 48, by + 12 + 72 * 0.5 + 40 * (portraitActor.portraitY ?? 1)); const s = portraitActor.portraitScale || 0.8; c.scale(s, s);
      if (portraitActor.look) drawAvatar(c, portraitActor.look, { facing: 1, t: T, talking: dlg.shown < dlg.text.length, noShadow: true });
      else if (portraitActor.draw) portraitActor.draw(c, T, portraitActor);
    }
    c.restore(); rr(c, bx + 12, by + 12, 72, 72, 36); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  }
  const tx = bx + 22 + (hasP ? 86 : 0);
  if (name) { c.font = '800 13px Nunito, sans-serif'; c.fillStyle = '#b2402f'; c.textAlign = 'left'; c.textBaseline = 'top'; c.fillText(name.toUpperCase(), tx, by + 10); }
  c.font = italicNarr(name); c.fillStyle = INK; c.textAlign = 'left'; c.textBaseline = 'top';
  const shown = dlg.text.slice(0, Math.floor(dlg.shown));
  wrapText(c, dlg.text, maxW).reduce((acc, l, i) => { const seg = shown.slice(acc, acc + l.length); c.fillText(seg, tx, by + (name ? 30 : 15) + i * 24); return acc + l.length + 1; }, 0);
  if (more) { c.font = '800 14px Nunito, sans-serif'; c.textAlign = 'right'; c.fillText('▸', bx + bw - 12 + Math.sin(T * 8) * 2, by + bh - 22); }
  c.restore();
}
function italicNarr(name) { return name ? '700 18px Nunito, sans-serif' : 'italic 700 18px Nunito, sans-serif'; }
function drawDialog(c) {
  if (!dlg) return;
  if (dlg.choices) { drawChoices(c); return; }
  if (dlg.wait > 0 || !dlg.text) return;
  const shown = dlg.text.slice(0, Math.floor(dlg.shown));
  const done = dlg.shown >= dlg.text.length;
  const anchor = dlg.who ? speakerAnchor(dlg.who) : null;
  if (anchor) {
    const name = dlg.who === 'me' ? S.name : dlg.who;
    const pk = popK(dlg.prevWho === dlg.who ? 0.9 : 0.3);
    c.save(); c.translate(anchor.x, anchor.y); c.scale(pk, pk); c.translate(-anchor.x, -anchor.y);
    drawBubble(c, anchor.x, anchor.y, shown, name, { fullText: dlg.text, more: done, nameCol: dlg.who === 'me' ? '#9fe3ff' : '#ffd25a' });
    c.restore();
  } else {
    const pa = dlg.who ? (scene.actors || []).find((a) => a.name === dlg.who) : null;
    drawCaption(c, shown, dlg.who, done, pa && (pa.look || pa.draw) ? pa : null);
  }
}
function drawChoices(c) {
  // stacked choice bubbles above the player
  c.font = '700 16px Nunito, sans-serif';
  const opts = dlg.choices.map((ch) => ch[0]);
  const widths = opts.map((o) => Math.min(380, c.measureText(o).width) + 54);
  const bw = Math.max(...widths);
  const lh = 44;
  let by = P.y - PH - 30 - opts.length * lh;
  const minY = cam.y + 60; if (by < minY) by = minY;
  const bx = clamp(P.x - bw / 2, cam.x + 10, cam.x + W - bw - 10);
  dlg.rects = [];
  opts.forEach((o, i) => {
    const y = by + i * lh, hov = dlg.hover === i;
    const px = clamp((T - (dlg.t0 || 0) - i * 0.06) / 0.18, 0, 1), pb = px - 1, pk = 1 + 2.70158 * pb * pb * pb + 1.70158 * pb * pb;
    c.save(); c.translate(bx + bw / 2, y + (lh - 8) / 2); c.scale(pk, pk); c.translate(-(bx + bw / 2), -(y + (lh - 8) / 2));
    rr(c, bx, y, bw, lh - 8, 18); fs(c, hov ? '#ffd25a' : '#fff', 3);
    rr(c, bx + 8, y + 7, 22, 22, 11); fs(c, hov ? '#fff' : '#9fe3ff', 2);
    c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 13px Nunito, sans-serif'; c.fillText(String(i + 1), bx + 19, y + 18.5);
    c.font = '700 16px Nunito, sans-serif'; c.textAlign = 'left'; c.fillText(o, bx + 38, y + 18.5, bw - 50);
    c.restore();
    dlg.rects.push({ x: bx - cam.x, y: y - cam.y, w: bw, h: lh - 8 });
  });
  c.beginPath(); c.moveTo(P.x - 8, by + opts.length * lh - 6); c.lineTo(P.x, by + opts.length * lh + 6); c.lineTo(P.x + 8, by + opts.length * lh - 6); fs(c, '#fff', 0);
}
function choiceAt(sx, sy) { if (!dlg || !dlg.rects) return -1; return dlg.rects.findIndex((r) => sx > r.x && sx < r.x + r.w && sy > r.y && sy < r.y + r.h); }
