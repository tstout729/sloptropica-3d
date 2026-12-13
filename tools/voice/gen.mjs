// Records every spoken line with ElevenLabs and writes the game's voice manifest.
//
//   node tools/voice/gen.mjs --dry                 count lines and characters, record nothing
//   node tools/voice/gen.mjs --only hub --max 8000 record at most 8,000 characters, hub lines only
//   node tools/voice/gen.mjs                       record everything that is not recorded yet
//   node tools/voice/gen.mjs --manifest            only rebuild src/core/voicedata.js from what is on disk
//
// Inputs:  the island code (lines are extracted fresh each run), voice/cast.json (who speaks with which voice).
// Outputs: voice/master/<id>.mp3 (as received), voice/out/<n>/<id>.mp3 (trimmed, levelled, small: what the site serves),
//          voice/log.jsonl (one row per recording), src/core/voicedata.js (which lines exist + where they are hosted).
// A line is named by vhash("speaker|text as written"), so only new or changed lines are ever recorded again.
// The API key is read from ~/.config/elevenlabs/env and is never printed.
import fs from 'fs';
import os from 'os';
import path from 'path';
import { execFileSync, execFile } from 'child_process';
import { fileURLToPath } from 'url';
import { spoken, speakable, vhash } from './say.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const args = process.argv.slice(2), flag = (n) => args.includes('--' + n), opt = (n, d) => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : d; };
const DRY = flag('dry'), MANIFEST_ONLY = flag('manifest'), ONLY = opt('only', ''), MAX = +opt('max', '400000'), CONC = +opt('conc', '4');
const MODEL = opt('model', 'eleven_v4_turbo'), COST = 0.5;                   // credits per character for this model
const BASES = (opt('bases', '') || 'https://driftwind-voices-1.vercel.app/,https://driftwind-voices-2.vercel.app/').split(',');
const PREVIEW = 'All set. Let’s fly!';                                       // the line the creator plays to audition a player voice
const V = path.join(ROOT, 'voice'), MASTER = path.join(V, 'master'), OUT = path.join(V, 'out');
fs.mkdirSync(MASTER, { recursive: true }); for (let i = 0; i < BASES.length; i++) fs.mkdirSync(path.join(OUT, String(i + 1)), { recursive: true });

// ---- lines, fresh from the code ----
execFileSync('node', [path.join(ROOT, 'tools/voice/extract.mjs'), ROOT], { stdio: 'ignore' });
const lines = JSON.parse(fs.readFileSync(path.join(V, 'lines.json'), 'utf8'));
const cast = JSON.parse(fs.readFileSync(opt('cast', path.join(V, 'cast.json')), 'utf8'));
const alias = cast.aliases || {}, skip = new Set(cast.skip || []), varies = cast.varies || {};
const voiceOf = (name) => cast.voices[name] && cast.voices[name].voice_id;
function castFor(who) {                       // -> { key, voice_id, settings } or null
  if (who === null) return { key: '', ...cast.narrator, voice_id: voiceOf(cast.narrator.voice) };
  const name = alias[who] || who; if (skip.has(name)) return null;
  const c = cast.speakers[name]; if (!c) return null;
  if (c.voice === cast.narrator.voice && c.narrator) return { key: name, ...c, voice_id: voiceOf(c.voice) };
  return { key: name, ...c, voice_id: voiceOf(c.voice) };
}
const jobs = new Map(), miss = new Map();
function add(key, c, raw, island, mood) {
  const text = spoken(raw); if (!text || !speakable(text)) return;
  const id = vhash(key + '|' + raw); if (jobs.has(id)) return;
  jobs.set(id, { id, key, raw, text, island, mood, voice_id: c.voice_id, stability: c.stability ?? 0.5, similarity: c.similarity ?? 0.75, speed: c.speed ?? 1 });
}
for (const l of lines) {
  if (l.dyn) continue;                                                       // text built at run time cannot be recorded
  let whos = [l.who];
  if (l.dynWho) {
    whos = varies[l.file + ':' + l.line] || [];
    if (!whos.length) {                          // the code has moved since the cast was written: take the nearest entry in the same file
      let best = 80; for (const k in varies) { const i = k.lastIndexOf(':'); if (k.slice(0, i) !== l.file) continue; const d = Math.abs(+k.slice(i + 1) - l.line); if (d < best) { best = d; whos = varies[k]; } }
    }
    if (!whos.length) { miss.set('(speaker chosen at run time) ' + l.file + ':' + l.line, 1); continue; } }
  for (const who of whos) {
    if (who === 'me') { for (const v of ['a', 'b']) add('me:' + v, { ...cast.player[v], voice_id: voiceOf(cast.player[v].voice) }, l.text, l.island, l.mood); continue; }
    const c = castFor(who);
    if (!c || !c.voice_id) { if (who !== null && !skip.has(alias[who] || who)) miss.set(who, (miss.get(who) || 0) + 1); continue; }
    add(who === null ? '' : (alias[who] || who), c, l.text, l.island, l.mood);
  }
}
for (const v of ['a', 'b']) add('me:' + v, { ...cast.player[v], voice_id: voiceOf(cast.player[v].voice) }, PREVIEW, 'core', null);
// lines the extractor cannot see in the code (kept in other structures) but which the playthroughs showed being spoken:
// voice/extra.json = [{ who, raw, island }], written by tools/voice/coverage notes (see voice/README)
const extraFile = path.join(V, 'extra.json');
if (fs.existsSync(extraFile)) for (const e of JSON.parse(fs.readFileSync(extraFile, 'utf8'))) {
  if (e.who === 'me') { for (const v of ['a', 'b']) add('me:' + v, { ...cast.player[v], voice_id: voiceOf(cast.player[v].voice) }, e.raw, e.island || 'extra', null); continue; }
  const c = castFor(e.who === undefined ? null : e.who);
  if (!c || !c.voice_id) { if (e.who != null) miss.set(e.who, (miss.get(e.who) || 0) + 1); continue; }
  add(e.who == null ? '' : (alias[e.who] || e.who), c, e.raw, e.island || 'extra', null);
}

const baseOf = (id) => parseInt(id[10], 36) % BASES.length;
const outPath = (id) => path.join(OUT, String(baseOf(id) + 1), id + '.mp3');
const all = [...jobs.values()], todo = all.filter((j) => !fs.existsSync(outPath(j.id)) && (!ONLY || ONLY.split(',').includes(j.island)));
const chars = (list) => list.reduce((a, j) => a + j.text.length, 0);
console.log(`lines to voice: ${all.length} (${chars(all)} characters) · already recorded: ${all.length - all.filter((j) => !fs.existsSync(outPath(j.id))).length} · to record now: ${todo.length} (${chars(todo)} characters, about ${Math.round(chars(todo) * COST)} credits)`);
if (miss.size) console.log('no voice cast for:', [...miss.entries()].map(([k, n]) => `${k} (${n})`).join(' · ').slice(0, 1500));

function writeManifest() {
  const have = all.filter((j) => fs.existsSync(outPath(j.id))).map((j) => j.id).sort();
  const pv = {}; for (const v of ['a', 'b']) { const id = vhash('me:' + v + '|' + PREVIEW); if (have.includes(id)) pv[v] = id; }
  const data = { base: BASES, ids: have.join(''), alias, labels: { a: cast.player.a.label || 'Bright', b: cast.player.b.label || 'Warm' }, pv };
  fs.writeFileSync(path.join(ROOT, 'src/core/voicedata.js'), '// Written by tools/voice/gen.mjs: which lines have a recording, and where the recordings are hosted. Do not edit.\nconst VOICE_DATA = ' + JSON.stringify(data) + ';\n');
  const sizes = BASES.map((_, i) => fs.readdirSync(path.join(OUT, String(i + 1))).reduce((a, f) => a + fs.statSync(path.join(OUT, String(i + 1), f)).size, 0));
  console.log(`manifest: ${have.length} recordings · host folders: ${sizes.map((s, i) => `${i + 1}: ${(s / 1048576).toFixed(1)} MB`).join(', ')}`);
}
if (DRY) process.exit(0);
if (MANIFEST_ONLY) { writeManifest(); process.exit(0); }

// ---- record ----
let KEY = process.env.ELEVENLABS_API_KEY || '';
if (!KEY) for (const ln of fs.readFileSync(path.join(os.homedir(), '.config/elevenlabs/env'), 'utf8').split('\n')) if (ln.startsWith('ELEVENLABS_API_KEY=')) KEY = ln.slice(19).trim().replace(/^["']|["']$/g, '');
if (!KEY) { console.error('no ElevenLabs key found'); process.exit(1); }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const run = (cmd, a) => new Promise((res, rej) => execFile(cmd, a, { maxBuffer: 1 << 24 }, (e, so, se) => (e ? rej(new Error(se || e.message)) : res(se + so))));
async function tts(j) {
  const mood = j.mood, stab = Math.max(0.2, Math.min(0.9, j.stability - (mood === 'wow' || mood === 'angry' || mood === 'happy' ? 0.08 : 0)));
  const body = JSON.stringify({ text: j.text, model_id: MODEL, voice_settings: { stability: stab, similarity_boost: j.similarity, speed: Math.max(0.8, Math.min(1.2, j.speed - (mood === 'sad' ? 0.04 : 0))) } });
  for (let tryN = 0; tryN < 5; tryN++) {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${j.voice_id}?output_format=mp3_44100_128`, { method: 'POST', headers: { 'xi-api-key': KEY, 'Content-Type': 'application/json' }, body });
    if (r.ok) return Buffer.from(await r.arrayBuffer());
    const msg = (await r.text()).slice(0, 200);
    if (r.status === 429 || r.status >= 500) { await sleep(1500 * (tryN + 1)); continue; }
    throw new Error(`HTTP ${r.status} ${msg}`);
  }
  throw new Error('gave up after retries');
}
// trim the silence at both ends, bring every voice to the same loudness, and shrink to a small mono file
async function finish(j) {
  const src = path.join(MASTER, j.id + '.mp3'), tmp = outPath(j.id) + '.tmp.mp3';
  const trim = 'silenceremove=start_periods=1:start_silence=0.02:start_threshold=-48dB,areverse,silenceremove=start_periods=1:start_silence=0.05:start_threshold=-48dB,areverse';
  const probe = await run('ffmpeg', ['-hide_banner', '-nostats', '-i', src, '-af', trim + ',volumedetect', '-f', 'null', '-']);
  const mean = +((probe.match(/mean_volume: (-?[\d.]+) dB/) || [])[1] ?? -20), gain = Math.max(-8, Math.min(10, -19 - mean));
  await run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', src, '-af', `${trim},volume=${gain.toFixed(2)}dB,alimiter=limit=0.9:level=disabled,afade=t=in:d=0.01`, '-ac', '1', '-ar', '24000', '-c:a', 'libmp3lame', '-b:a', '48k', '-f', 'mp3', tmp]);
  fs.renameSync(tmp, outPath(j.id));
  // a take that is far too long or too short for its words has usually gone wrong: note it for a second look
  const dur = +(await run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', outPath(j.id)])).trim();
  j.dur = dur; if (dur < 0.3 || dur > 3 + j.text.length / 5 || dur < j.text.length / 34) suspects.push(`${j.id} ${j.key} ${dur.toFixed(1)}s for ${j.text.length} chars: ${j.text.slice(0, 50)}`);
}
const suspects = [];
let spent = 0, done = 0, failed = 0; const log = fs.createWriteStream(path.join(V, 'log.jsonl'), { flags: 'a' });
const queue = todo.slice();
async function worker() {
  while (queue.length) {
    const j = queue.shift();
    if (spent + j.text.length > MAX) { queue.length = 0; break; }
    spent += j.text.length;
    try {
      const mp = path.join(MASTER, j.id + '.mp3');
      if (!fs.existsSync(mp)) { const buf = await tts(j); fs.writeFileSync(mp + '.part', buf); fs.renameSync(mp + '.part', mp); }
      await finish(j); done++;
      log.write(JSON.stringify({ id: j.id, key: j.key, island: j.island, chars: j.text.length, dur: j.dur, text: j.text, at: new Date().toISOString() }) + '\n');
    } catch (e) { failed++; console.log('FAILED', j.key, JSON.stringify(j.text.slice(0, 60)), String(e.message).slice(0, 160)); }
    if ((done + failed) % 100 === 0) console.log(`  ${done + failed}/${todo.length} · ${spent} characters`);
  }
}
await Promise.all(Array.from({ length: CONC }, worker));
log.end();
console.log(`recorded ${done}, failed ${failed}, characters sent ${spent} (about ${Math.round(spent * COST)} credits)`);
if (suspects.length) { console.log(`takes to check (${suspects.length}):`); for (const x of suspects.slice(0, 60)) console.log('  ' + x); fs.writeFileSync(path.join(V, 'suspects.txt'), suspects.join('\n') + '\n', { flag: 'a' }); }
writeManifest();
