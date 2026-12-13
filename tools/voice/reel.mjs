// A short sample reel: the narrator names each character, then the character says one of their real lines.
// usage: node tools/voice/reel.mjs <out.mp3>
import fs from 'fs'; import os from 'os'; import path from 'path'; import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url';
import { spoken, speakable } from './say.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), out = process.argv[2];
const cast = JSON.parse(fs.readFileSync(path.join(ROOT, 'voice/cast.json'), 'utf8')), lines = JSON.parse(fs.readFileSync(path.join(ROOT, 'voice/lines.json'), 'utf8'));
let KEY = ''; for (const ln of fs.readFileSync(path.join(os.homedir(), '.config/elevenlabs/env'), 'utf8').split('\n')) if (ln.startsWith('ELEVENLABS_API_KEY=')) KEY = ln.slice(19).trim().replace(/^["']|["']$/g, '');
const WHO = ['Captain Wren', 'Old Pim', 'Captain Vex', 'Mister Tock', 'Brine', 'Bramble', 'Harbormaster Quayle', 'Nell Starling', 'Old Wick', 'Gloomble', 'Tansy Glimmer', 'Professor Thistlecog', 'Flurry', 'Nimbus', 'Conductor Bellweather', 'Ivy Hollowmoor', 'Ottilie'];
const tmp = fs.mkdtempSync('/tmp/voice/reel-'); let n = 0, chars = 0; const parts = [];
async function say(voiceKey, set, text, tag) {
  const v = cast.voices[voiceKey]; if (!v) { console.log('no voice', voiceKey); return; }
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${v.voice_id}?output_format=mp3_44100_128`, { method: 'POST', headers: { 'xi-api-key': KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ text, model_id: 'eleven_v4_turbo', voice_settings: { stability: set.stability ?? 0.5, similarity_boost: set.similarity ?? 0.75, speed: set.speed ?? 1 } }) });
  if (!r.ok) { console.log('FAILED', tag, r.status, (await r.text()).slice(0, 120)); return; }
  const raw = path.join(tmp, `r${n}.mp3`), fin = path.join(tmp, `p${String(n).padStart(3, '0')}.wav`); n++; chars += text.length;
  fs.writeFileSync(raw, Buffer.from(await r.arrayBuffer()));
  const trim = 'silenceremove=start_periods=1:start_silence=0.02:start_threshold=-48dB,areverse,silenceremove=start_periods=1:start_silence=0.05:start_threshold=-48dB,areverse';
  const probe = execFileSync('ffmpeg', ['-hide_banner', '-nostats', '-i', raw, '-af', trim + ',volumedetect', '-f', 'null', '-'], { stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8' });
  void probe;
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', raw, '-af', `${trim},loudnorm=I=-18:TP=-1.5:LRA=11,apad=pad_dur=${tag === 'name' ? 0.25 : 0.7}`, '-ac', '1', '-ar', '44100', fin]);
  parts.push(fin);
}
const pick = (who) => { const c = lines.filter((l) => l.who === who && !l.dyn && !l.text.includes('{name}') && !/[*(]/.test(l.text)).map((l) => spoken(l.text)).filter((t) => speakable(t) && t.length >= 55 && t.length <= 105); return c[Math.floor(c.length * 0.37)] || c[0]; };
await say(cast.narrator.voice, cast.narrator, 'Driftwind Isles. Voice samples. First, the narrator.', 'name');
await say(cast.narrator.voice, cast.narrator, pick(null), 'line');
for (const v of ['a', 'b']) { await say(cast.narrator.voice, cast.narrator, `The player. Voice ${v === 'a' ? 'one' : 'two'}: ${cast.player[v].label}.`, 'name'); await say(cast.player[v].voice, cast.player[v], pick('me'), 'line'); }
for (const who of WHO) { const c = cast.speakers[who], t = pick(who); if (!c || !t) { console.log('skip', who); continue; } await say(cast.narrator.voice, cast.narrator, who + '.', 'name'); await say(c.voice, c, t, 'line'); console.log(who.padEnd(24), '|', cast.voices[c.voice].name.slice(0, 26).padEnd(26), '|', t); }
fs.writeFileSync(path.join(tmp, 'list.txt'), parts.map((p) => `file '${p}'`).join('\n'));
execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'list.txt'), '-c:a', 'libmp3lame', '-b:a', '96k', out]);
console.log('reel written', out, 'characters sent', chars, 'about', Math.round(chars / 2), 'credits');
fs.rmSync(tmp, { recursive: true, force: true });
