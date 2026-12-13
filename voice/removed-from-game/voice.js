// ============================================================
// VOICE — recorded lines for every character.
// ------------------------------------------------------------
// The recordings live on the game's voice hosts, one small file per line, named by a hash of
// "speaker|text" (see tools/voice/gen.mjs, which uses the same vhash). VOICE_DATA (voicedata.js,
// written by the generator) lists which lines exist, so the game never asks for a file that is
// not there. A line with no recording, or a player with no connection, gets the old blip sounds.
//   voiceSay(who, rawText)  start the line now on screen (stops the one before)
//   voiceStop()             silence
//   voiceState()            0 none · 1 loading · 2 speaking · 3 finished
//   voiceLevel()            loudness right now, 0..1 (opens the speaker's mouth)
// ============================================================
const VOICE = { ids: null, cur: null, bufs: new Map(), pend: new Map(), gain: null, an: null, wave: null, on: true };
function vhash(s) { // cyrb53, as 11 base-36 digits
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36).padStart(11, '0');
}
function voiceInit() {
  if (VOICE.ids || typeof VOICE_DATA === 'undefined') return;
  VOICE.ids = new Set(); const s = VOICE_DATA.ids || '';
  for (let i = 0; i + 11 <= s.length; i += 11) VOICE.ids.add(s.slice(i, i + 11));
  try { VOICE.on = localStorage.getItem('driftwind-voices') !== '0'; } catch (e) { }
}
function voiceAvailable() { return !!(VOICE.ids && VOICE.ids.size); }
function setVoices(on) { VOICE.on = !!on; if (!on) voiceStop(); try { localStorage.setItem('driftwind-voices', on ? '1' : '0'); } catch (e) { } }
// which recording set a speaker uses: the player has two voices to choose from (or none); null = narration
function voiceKey(who, variant) {
  if (who === 'me') { const v = variant || (typeof S !== 'undefined' && S && S.voice) || 'a'; return v === 'off' ? null : 'me:' + v; }
  if (who == null) return '';
  const al = VOICE_DATA.alias; return (al && al[who]) || who;
}
function voiceId(who, raw, variant) {
  if (!VOICE.ids || !VOICE.on) return null;
  const k = voiceKey(who, variant); if (k == null) return null;
  const id = vhash(k + '|' + raw); return VOICE.ids.has(id) ? id : null;
}
function voiceUrl(id) { const b = VOICE_DATA.base; return b[parseInt(id[10], 36) % b.length] + id + '.mp3'; }
function voiceLoad(id) {
  if (VOICE.bufs.has(id)) return Promise.resolve(VOICE.bufs.get(id));
  if (VOICE.pend.has(id)) return VOICE.pend.get(id);
  const p = fetch(voiceUrl(id)).then((r) => { if (!r.ok) throw new Error('voice ' + r.status); return r.arrayBuffer(); })
    .then((ab) => new Promise((res, rej) => AC.decodeAudioData(ab, res, rej)))
    .then((buf) => { VOICE.pend.delete(id); VOICE.bufs.set(id, buf); if (VOICE.bufs.size > 12) VOICE.bufs.delete(VOICE.bufs.keys().next().value); return buf; })
    .catch(() => { VOICE.pend.delete(id); return null; });
  VOICE.pend.set(id, p); return p;
}
function voiceDuck(on) { if (musicGain && AC) musicGain.gain.setTargetAtTime(on ? 0.075 : 0.2, AC.currentTime, 0.12); }   // music steps back while someone speaks
function voiceStop() {
  const c = VOICE.cur; VOICE.cur = null;
  if (c && c.src) { try { c.src.onended = null; c.src.stop(); } catch (e) { } }
  if (c) voiceDuck(false);
}
function voicePlay(id, who) {
  voiceStop();
  if (!id || !AC || !soundOn) return false;
  const c = VOICE.cur = { id, who, src: null, t0: 0, dur: 0, done: false };
  voiceLoad(id).then((buf) => {
    if (VOICE.cur !== c) return;                   // the player has already moved on
    if (!buf) { c.done = true; return; }
    if (!VOICE.gain) {
      VOICE.gain = AC.createGain(); VOICE.gain.gain.value = 1.8;
      VOICE.an = AC.createAnalyser(); VOICE.an.fftSize = 512; VOICE.wave = new Uint8Array(512);
      VOICE.gain.connect(VOICE.an); VOICE.gain.connect(master);
    }
    const src = AC.createBufferSource(); src.buffer = buf; src.connect(VOICE.gain);
    src.onended = () => { if (VOICE.cur === c) { c.done = true; voiceDuck(false); } };
    c.src = src; c.t0 = AC.currentTime; c.dur = buf.duration; src.start(); voiceDuck(true);
  });
  return true;
}
function voiceSay(who, raw) { if (typeof VOICE_DATA === 'undefined') return false; voiceInit(); if (typeof audioInit === 'function') audioInit(); return voicePlay(voiceId(who, raw), who); }
// the creator's "hear it" button: one short line in either player voice
function voicePreview(variant) { if (typeof VOICE_DATA === 'undefined' || !VOICE_DATA.pv) return false; voiceInit(); if (typeof audioInit === 'function') audioInit(); const id = VOICE_DATA.pv[variant]; if (!id || !VOICE.ids.has(id) || !voicePlay(id, 'me')) return false; VOICE.cur.free = true; return true; }   // free: not tied to a conversation
function voiceState() { const c = VOICE.cur; return !c ? 0 : c.done ? 3 : c.src ? 2 : 1; }
function voiceLevel() {
  if (voiceState() !== 2 || !VOICE.an) return 0;
  VOICE.an.getByteTimeDomainData(VOICE.wave); let s = 0;
  for (let i = 0; i < 512; i++) { const v = (VOICE.wave[i] - 128) / 128; s += v * v; }
  const l = Math.sqrt(s / 512) * 2.7; return l < 0.07 ? 0 : Math.min(1, l);   // quiet gaps between words close the mouth
}
function voicePos() { const c = VOICE.cur; return c && c.src && c.dur ? Math.min(1, (AC.currentTime - c.t0) / c.dur) : 0; }
// fetch the next few lines of a conversation ahead of time so they start the moment they are shown
function voicePreload(lines, from) {
  if (!VOICE.ids || !VOICE.on || !AC || !soundOn) return;
  let n = 0;
  for (let i = from; i < lines.length && n < 3; i++) {
    const L = lines[i]; if (!Array.isArray(L) || typeof L[1] !== 'string') { if (L && L.choices) break; continue; }
    const id = voiceId(L[0], L[1]); n++; if (id) voiceLoad(id);
  }
}
