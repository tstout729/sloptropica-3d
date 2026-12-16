// ============================================================
// AUDIO — sound effects and a small multi-voice music sequencer
// ------------------------------------------------------------
// Songs: SONGS.key = { bpm, root (Hz), wave, mel: [32 steps of semitones or null],
//   bass: [16 steps or null], chords: [[semitones], ...4 bars], drums: 'k.h.s.h.' 16 chars,
//   pad: 'sine'|'triangle'|null, swing: 0..0.3 }
// k = kick, s = snare, h = hat, . = rest
// ============================================================
let AC = null, master = null, musicGain = null, sfxGain = null, soundOn = true, noiseBuf = null;
function audioInit() {
  if (AC) { if (AC.state === 'suspended') AC.resume(); return; }
  try {
    AC = new (window.AudioContext || window.webkitAudioContext)();
    master = AC.createGain(); master.gain.value = soundOn ? 0.55 : 0;
    const comp = AC.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
    master.connect(comp); comp.connect(AC.destination);
    musicGain = AC.createGain(); musicGain.gain.value = 0.2; musicGain.connect(master);
    sfxGain = AC.createGain(); sfxGain.gain.value = 1; sfxGain.connect(master);
    noiseBuf = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  } catch (e) { AC = null; }
}
function tone(freq, dur, type = 'square', vol = 0.15, slide = 0, when = 0, dest, attack = 0.01) {
  if (!AC || !soundOn) return;
  const t0 = AC.currentTime + Math.max(0, when);
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t0);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq * slide), t0 + dur);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + attack); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(dest || sfxGain); o.start(t0); o.stop(t0 + dur + 0.05);
}
function noise(dur, vol = 0.12, freq = 1200, when = 0, dest, type = 'bandpass') {
  if (!AC || !soundOn || !noiseBuf) return;
  const t0 = AC.currentTime + Math.max(0, when);
  const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
  f.type = type; f.frequency.value = freq;
  g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  s.buffer = noiseBuf; s.connect(f); f.connect(g); g.connect(dest || sfxGain); s.start(t0, Math.random() * 0.5); s.stop(t0 + dur + 0.02);
}
function sfx(name, p = 1) {
  if (!AC || !soundOn) return;
  switch (name) {
    case 'jump': tone(300, 0.18, 'square', 0.06, 2.2); tone(600, 0.1, 'sine', 0.05, 1.5); break;
    case 'land': noise(0.07, 0.06, 400); break;
    case 'thud': noise(0.12, 0.12, 180); tone(90, 0.15, 'sine', 0.15, 0.6); break;
    case 'step': noise(0.03, 0.025, 900 + Math.random() * 400); break;
    case 'blip': tone(480 * p + Math.random() * 30, 0.045, 'triangle', 0.045); break;
    case 'tick': tone(880, 0.05, 'triangle', 0.06); break;
    case 'get': [660, 880, 1320].forEach((f, i) => tone(f, 0.16, 'triangle', 0.12, 0, i * 0.07)); break;
    case 'coin': tone(988, 0.08, 'square', 0.05); tone(1319, 0.22, 'square', 0.05, 0, 0.07); break;
    case 'secret': [784, 988, 1175, 1568, 1976].forEach((f, i) => tone(f, 0.3, 'triangle', 0.08, 0, i * 0.06)); break;
    case 'hurt': tone(320, 0.28, 'sawtooth', 0.08, 0.35); break;
    case 'door': noise(0.2, 0.08, 300); tone(160, 0.14, 'triangle', 0.08, 0.7); break;
    case 'locked': tone(180, 0.08, 'square', 0.06); tone(150, 0.12, 'square', 0.06, 0, 0.09); break;
    case 'whoosh': noise(0.35, 0.05, 900); break;
    case 'crack': noise(0.2, 0.12, 2400); break;
    case 'scrape': noise(0.12, 0.04, 500); break;
    case 'boing': tone(220, 0.35, 'sine', 0.14, 3.5); break;
    case 'steam': noise(0.9, 0.12, 3000); break;
    case 'click': tone(1400, 0.03, 'square', 0.05); break;
    case 'lever': noise(0.08, 0.1, 700); tone(240, 0.1, 'square', 0.06, 0.6, 0.05); break;
    case 'solve': [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.4, 'triangle', 0.12, 0, i * 0.1)); break;
    case 'wrong': tone(220, 0.18, 'sawtooth', 0.06); tone(207, 0.25, 'sawtooth', 0.06, 0, 0.15); break;
    case 'bong': [196, 247, 294].forEach((f, i) => tone(f, 1.6, 'sine', 0.25, 0, i * 0.6)); break;
    case 'magic': [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.5, 'sine', 0.12, 0, i * 0.09)); break;
    case 'fanfare': [523, 523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, i === 7 ? 0.9 : 0.16, 'square', 0.08, 0, [0, .12, .24, .36, .6, .78, .9, 1.05][i])); [262, 330, 392].forEach((f) => tone(f, 1.6, 'triangle', 0.06, 0, 1.05)); break;
    case 'snow': tone(900, 0.12, 'triangle', 0.05, 0.5); break;
    case 'page': noise(0.15, 0.05, 2500, 0, null, 'highpass'); break;
    case 'splash': noise(0.4, 0.1, 800); break;
    case 'zap': tone(1200, 0.2, 'sawtooth', 0.05, 0.2); break;
    case 'pop': tone(600, 0.08, 'sine', 0.12, 2); break;
    case 'whistle': tone(1568, 0.5, 'sine', 0.08, 1.05); break;
    case 'chug': noise(0.12, 0.08, 220); break;
  }
}
// ---------------- music ----------------
let curSong = null, songStep = 0, nextNoteAt = 0;
function setMusic(key) { if (curSong !== key) { curSong = key; songStep = 0; if (AC) nextNoteAt = AC.currentTime + 0.12; } }
function musicTick() {
  if (!AC || !soundOn || !curSong) return;
  const s = SONGS[curSong]; if (!s) return;
  const step = 60 / s.bpm / 4; // 16th notes
  while (nextNoteAt < AC.currentTime + 0.2) {
    if (nextNoteAt < AC.currentTime - 0.5) nextNoteAt = AC.currentTime;
    const when = nextNoteAt - AC.currentTime + ((songStep % 2) ? step * (s.swing || 0) : 0);
    const i32 = songStep % 32, i16 = songStep % 16, bar = Math.floor(songStep / 16) % 4;
    if (songStep % 2 === 0) {
      const m = s.mel[(songStep / 2 | 0) % s.mel.length];
      if (m != null) tone(s.root * Math.pow(2, m / 12), step * 2.6, s.wave || 'triangle', 0.085, 0, when, musicGain, 0.012);
    }
    if (s.bass && songStep % 4 === 0) { const b = s.bass[(songStep / 4 | 0) % s.bass.length]; if (b != null) tone(s.root / 4 * Math.pow(2, b / 12), step * 3.6, 'triangle', 0.2, 0, when, musicGain); }
    if (s.chords && i16 === 0) { const ch = s.chords[bar % s.chords.length]; ch.forEach((n) => tone(s.root / 2 * Math.pow(2, n / 12), step * 15, s.pad || 'sine', 0.035, 0, when, musicGain, 0.3)); }
    if (s.drums) {
      const d = s.drums[i16];
      if (d === 'k') { tone(120, 0.18, 'sine', 0.3, 0.35, when, musicGain); }
      else if (d === 's') noise(0.14, 0.12, 1800, when, musicGain);
      else if (d === 'h') noise(0.04, 0.05, 7000, when, musicGain, 'highpass');
    }
    void i32;
    songStep++; nextNoteAt += step;
  }
}
function setSound(on) { soundOn = on; if (master) master.gain.value = on ? 0.55 : 0; try { localStorage.setItem('driftwind-sound', on ? '1' : '0'); } catch (e) { } }

// Shared songs (islands add their own)
SONGS.map = { bpm: 96, root: 349, wave: 'triangle', mel: [0, null, 2, 4, 7, null, 9, 7, 4, null, 2, 4, 0, null, null, null, 0, null, 4, 7, 9, null, 12, 9, 7, null, 4, 2, 4, null, null, null], bass: [0, null, 0, null, 7, null, 7, null, 9, null, 9, null, 5, null, 7, null], chords: [[0, 4, 7], [7, 11, 14], [9, 12, 16], [5, 9, 12]], drums: 'k...h...k.k.h...', pad: 'sine' };
SONGS.title = { bpm: 104, root: 392, wave: 'square', mel: [0, 4, 7, 12, null, 11, 9, 7, 9, null, 7, 4, 2, null, null, null, 4, 5, 7, 9, null, 7, 4, 2, 0, null, 2, 4, 0, null, null, null], bass: [0, null, 0, 7, 5, null, 5, 0, 9, null, 9, 4, 7, null, 7, 2], chords: [[0, 4, 7], [5, 9, 12], [9, 12, 16], [7, 11, 14]], drums: 'k...s...k.k.s..h', pad: 'triangle' };
SONGS.rally = {
  bpm: 142, root: 392, wave: 'triangle', drums: 'k.h.s.h.kkh.s.kh', pad: 'sine',
  mel: [7,null,9,12,14,null,12,9,7,4,7,null,9,7,4,null,5,null,7,9,12,9,7,null,2,4,7,9,11,null,14,null],
  bass: [0,7,0,7,9,4,9,4,5,0,5,0,7,2,7,2], chords: [[0,4,7],[9,12,16],[5,9,12],[7,11,14]]
};
