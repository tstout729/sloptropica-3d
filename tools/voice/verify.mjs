// Spot-check: transcribe a random sample of recordings and compare with the words that were meant to be said.
// usage: node tools/voice/verify.mjs [how many = 40]
import fs from 'fs'; import os from 'os'; import path from 'path'; import { fileURLToPath } from 'url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), N = +(process.argv[2] || 40);
let KEY = ''; for (const ln of fs.readFileSync(path.join(os.homedir(), '.config/elevenlabs/env'), 'utf8').split('\n')) if (ln.startsWith('ELEVENLABS_API_KEY=')) KEY = ln.slice(19).trim().replace(/^["']|["']$/g, '');
const L = fs.readFileSync(path.join(ROOT, 'voice/log.jsonl'), 'utf8').trim().split('\n').map((x) => JSON.parse(x)).filter((l) => l.chars > 30);
const pick = []; let seed = 12345; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
while (pick.length < Math.min(N, L.length)) { const l = L[Math.floor(rnd() * L.length)]; if (!pick.includes(l)) pick.push(l); }
const norm = (s) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);
const lcs = (a, b) => { const m = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1)); for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) m[i][j] = a[i - 1] === b[j - 1] ? m[i - 1][j - 1] + 1 : Math.max(m[i - 1][j], m[i][j - 1]); return m[a.length][b.length]; };
let sum = 0, bad = [];
for (const l of pick) {
  const f = [1, 2].map((n) => path.join(ROOT, 'voice/out', String(n), l.id + '.mp3')).find((p) => fs.existsSync(p));
  const fd = new FormData(); fd.append('model_id', 'scribe_v1'); fd.append('language_code', 'en'); fd.append('file', new Blob([fs.readFileSync(f)], { type: 'audio/mpeg' }), l.id + '.mp3');
  const r = await fetch('https://api.elevenlabs.io/v1/speech-to-text', { method: 'POST', headers: { 'xi-api-key': KEY }, body: fd });
  if (!r.ok) { console.log('transcription failed', r.status, (await r.text()).slice(0, 160)); break; }
  const heard = (await r.json()).text || '', a = norm(l.text), b = norm(heard), sc = a.length ? (2 * lcs(a, b)) / (a.length + b.length) : 1; sum += sc;
  if (sc < 0.85) bad.push(`${sc.toFixed(2)} ${l.key}: meant ${JSON.stringify(l.text.slice(0, 90))} heard ${JSON.stringify(heard.slice(0, 90))}`);
}
console.log(`checked ${pick.length} recordings · average word match ${(sum / pick.length).toFixed(3)} · below 0.85: ${bad.length}`); for (const x of bad) console.log('  ' + x);
