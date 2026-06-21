/* ============================================================
   Sloptropica — audio.js
   100% procedural sound via the Web Audio API. No audio files.
   - SFX: short synthesized blips for jump, collect, talk, etc.
   - Music: lightweight looping chiptune sequences per "track".
   ============================================================ */
(function (SLOP) {
  "use strict";

  const Audio = {
    ctx: null,
    master: null,
    musicGain: null,
    sfxGain: null,
    enabled: true,
    muted: false,
    _musicTimer: null,
    _musicStep: 0,
    _track: null,
    _started: false,
  };

  function ensureCtx() {
    if (Audio.ctx) return Audio.ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { Audio.enabled = false; return null; }
    const ctx = new AC();
    Audio.ctx = ctx;
    Audio.master = ctx.createGain();
    Audio.master.gain.value = 0.9;
    Audio.master.connect(ctx.destination);

    Audio.musicGain = ctx.createGain();
    Audio.musicGain.gain.value = 0.28;
    Audio.musicGain.connect(Audio.master);

    Audio.sfxGain = ctx.createGain();
    Audio.sfxGain.gain.value = 0.55;
    Audio.sfxGain.connect(Audio.master);
    return ctx;
  }

  // Web Audio is gated until a user gesture; call this on first interaction.
  Audio.resume = function () {
    const ctx = ensureCtx();
    if (ctx && ctx.state === "suspended") ctx.resume();
    const wasStarted = Audio._started;
    Audio._started = true;
    // A scene may have requested a track before audio was unlocked (playMusic()
    // bails early with no gesture). Now that we're unlocked, actually start it.
    if (!wasStarted && Audio._track && !Audio._musicTimer) {
      const t = Audio._track;
      Audio._track = null;          // clear so playMusic's same-track guard doesn't skip it
      Audio.playMusic(t);
    }
  };

  function noteFreq(semitoneFromA4) {
    return 440 * Math.pow(2, semitoneFromA4 / 12);
  }
  // map like "C4","A#3" to freq
  const NOTE_INDEX = { C: -9, "C#": -8, D: -7, "D#": -6, E: -5, F: -4, "F#": -3, G: -2, "G#": -1, A: 0, "A#": 1, B: 2 };
  function nf(name) {
    if (typeof name === "number") return name;
    const m = /^([A-G]#?)(-?\d)$/.exec(name);
    if (!m) return 440;
    const semi = NOTE_INDEX[m[1]] + (parseInt(m[2], 10) - 4) * 12;
    return noteFreq(semi);
  }

  // generic tone
  function tone(opts) {
    if (!Audio.enabled || Audio.muted) return;
    const ctx = ensureCtx();
    if (!ctx) return;
    const t0 = ctx.currentTime + (opts.delay || 0);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = opts.type || "square";
    const f0 = nf(opts.freq);
    const f1 = opts.freqEnd != null ? nf(opts.freqEnd) : f0;
    osc.frequency.setValueAtTime(f0, t0);
    if (f1 !== f0) osc.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t0 + opts.dur);
    const peak = (opts.gain != null ? opts.gain : 0.5);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + opts.dur);
    osc.connect(g);
    g.connect(opts.bus || Audio.sfxGain);
    osc.start(t0);
    osc.stop(t0 + opts.dur + 0.02);
  }

  function noise(opts) {
    if (!Audio.enabled || Audio.muted) return;
    const ctx = ensureCtx();
    if (!ctx) return;
    const t0 = ctx.currentTime + (opts.delay || 0);
    const dur = opts.dur || 0.2;
    const buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * dur), ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filt = ctx.createBiquadFilter();
    filt.type = opts.filter || "bandpass";
    filt.frequency.value = opts.freq || 800;
    filt.Q.value = opts.q || 1;
    const g = ctx.createGain();
    g.gain.setValueAtTime(opts.gain || 0.3, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filt); filt.connect(g); g.connect(opts.bus || Audio.sfxGain);
    src.start(t0); src.stop(t0 + dur);
  }

  /* ------------------------- SFX library ------------------------- */
  const SFX = {
    jump() { tone({ type: "square", freq: "C4", freqEnd: "C5", dur: 0.16, gain: 0.4 }); },
    land() { noise({ filter: "lowpass", freq: 500, dur: 0.1, gain: 0.25 }); },
    step() { noise({ filter: "lowpass", freq: 300, dur: 0.05, gain: 0.08 }); },
    collect() {
      tone({ type: "square", freq: "E5", dur: 0.09, gain: 0.4 });
      tone({ type: "square", freq: "A5", dur: 0.12, gain: 0.4, delay: 0.09 });
    },
    medallion() {
      ["C5", "E5", "G5", "C6"].forEach((n, i) => tone({ type: "triangle", freq: n, dur: 0.22, gain: 0.45, delay: i * 0.11 }));
    },
    talk() { tone({ type: "square", freq: "B4", dur: 0.04, gain: 0.18 }); },
    blip() { tone({ type: "square", freq: "G4", dur: 0.05, gain: 0.2 }); },
    select() { tone({ type: "square", freq: "E4", freqEnd: "B4", dur: 0.09, gain: 0.3 }); },
    back() { tone({ type: "square", freq: "B4", freqEnd: "E4", dur: 0.09, gain: 0.3 }); },
    error() { tone({ type: "sawtooth", freq: "E3", dur: 0.18, gain: 0.3 }); },
    success() {
      ["C5", "E5", "G5"].forEach((n, i) => tone({ type: "triangle", freq: n, dur: 0.16, gain: 0.4, delay: i * 0.08 }));
    },
    splash() { noise({ filter: "bandpass", freq: 1200, q: 0.7, dur: 0.25, gain: 0.3 }); },
    thud() { tone({ type: "sine", freq: "A2", freqEnd: "A1", dur: 0.22, gain: 0.4 }); noise({ filter: "lowpass", freq: 200, dur: 0.12, gain: 0.2 }); },
    pop() { tone({ type: "triangle", freq: "C6", freqEnd: "G5", dur: 0.08, gain: 0.3 }); },
    portal() {
      tone({ type: "sine", freq: "C4", freqEnd: "C6", dur: 0.5, gain: 0.3 });
      tone({ type: "sine", freq: "G4", freqEnd: "G6", dur: 0.5, gain: 0.2, delay: 0.06 });
    },
    coin() { tone({ type: "square", freq: "B5", dur: 0.06, gain: 0.3 }); tone({ type: "square", freq: "E6", dur: 0.12, gain: 0.3, delay: 0.06 }); },
    hurt() { tone({ type: "sawtooth", freq: "G3", freqEnd: "C3", dur: 0.2, gain: 0.35 }); },
    swoosh() { noise({ filter: "highpass", freq: 600, dur: 0.18, gain: 0.18 }); },
  };

  Audio.play = function (name) {
    if (!Audio._started) Audio.resume();
    const fn = SFX[name];
    if (fn) fn();
  };

  /* ------------------------- Music ------------------------- */
  // Tracks are simple arrays of {n: noteName|null, d: beats} for a lead,
  // with an auto bass line. Tempo per track.
  const TRACKS = {
    title: {
      bpm: 112, wave: "triangle",
      lead: ["C5", "E5", "G5", "E5", "A5", "G5", "E5", "C5", "D5", "F5", "A5", "F5", "G5", "E5", "C5", null],
      bass: ["C2", "C2", "G2", "G2", "A2", "A2", "F2", "G2"],
    },
    home: {
      bpm: 120, wave: "square",
      lead: ["E5", "G5", "A5", "G5", "E5", "D5", "C5", "D5", "E5", "G5", "C6", "B5", "A5", "G5", "E5", null],
      bass: ["C2", "G2", "A2", "E2", "F2", "C2", "F2", "G2"],
    },
    map: {
      bpm: 96, wave: "triangle",
      lead: ["A4", "C5", "E5", "C5", "D5", "F5", "A5", "F5", "E5", "C5", "A4", "G4", "A4", null, null, null],
      bass: ["A1", "A1", "F2", "F2", "C2", "C2", "E2", "E2"],
    },
    shores: {
      bpm: 128, wave: "square",
      lead: ["G5", "A5", "B5", "A5", "G5", "E5", "D5", "E5", "G5", "B5", "D6", "B5", "A5", "G5", "E5", null],
      bass: ["G2", "D2", "E2", "C2", "G2", "D2", "A2", "D2"],
    },
    goop: {
      bpm: 100, wave: "sawtooth",
      lead: ["D5", "F5", "A5", "F5", "C5", "E5", "G5", "E5", "D5", "F5", "A5", "C6", "A5", "F5", "D5", null],
      bass: ["D2", "D2", "Bb1", "Bb1", "C2", "C2", "A1", "A1"],
    },
    sewer: {
      bpm: 138, wave: "square",
      lead: ["E5", "E5", "G5", "E5", "A5", "G5", "E5", "D5", "E5", "B5", "A5", "G5", "E5", "D5", "E5", null],
      bass: ["E2", "E2", "E2", "G2", "A2", "A2", "B2", "B2"],
    },
    win: {
      bpm: 110, wave: "triangle",
      lead: ["C5", "E5", "G5", "C6", "G5", "C6", "E6", "C6", "D6", "B5", "C6", null, null, null, null, null],
      bass: ["C2", "C2", "G2", "G2", "F2", "F2", "G2", "C2"],
    },
  };

  function clearMusic() {
    if (Audio._musicTimer) { clearInterval(Audio._musicTimer); Audio._musicTimer = null; }
  }

  Audio.playMusic = function (trackName) {
    if (Audio._track === trackName) return;
    Audio._track = trackName;
    clearMusic();
    Audio._musicStep = 0;
    if (!trackName) return;
    if (!Audio._started) return; // wait for gesture; will be re-called
    const ctx = ensureCtx();
    if (!ctx) return;
    const track = TRACKS[trackName];
    if (!track) return;
    const beat = 60 / track.bpm / 2; // 8th notes
    Audio._musicTimer = setInterval(() => {
      if (Audio.muted) return;
      const i = Audio._musicStep % track.lead.length;
      const note = track.lead[i];
      if (note) tone({ type: track.wave, freq: note, dur: beat * 1.6, gain: 0.22, bus: Audio.musicGain });
      const bi = Math.floor(Audio._musicStep / 2) % track.bass.length;
      if (Audio._musicStep % 2 === 0) {
        tone({ type: "triangle", freq: track.bass[bi], dur: beat * 2.4, gain: 0.3, bus: Audio.musicGain });
      }
      // light hat
      if (Audio._musicStep % 2 === 1) noise({ filter: "highpass", freq: 6000, dur: 0.03, gain: 0.05, bus: Audio.musicGain });
      Audio._musicStep++;
    }, beat * 1000);
  };

  Audio.stopMusic = function () { Audio._track = null; clearMusic(); };

  Audio.setMuted = function (m) {
    Audio.muted = m;
    if (m) { /* music loop checks muted flag */ }
  };
  Audio.toggleMute = function () { Audio.setMuted(!Audio.muted); return Audio.muted; };

  SLOP.Audio = Audio;
  console.log("[SLOP] audio loaded");
})(window.SLOP);
