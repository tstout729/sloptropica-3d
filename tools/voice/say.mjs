// Turns a line as written in the game into the words to speak.
// {name} is the player's own name, which cannot be recorded: the sentence is reworded to do without it.
export function spoken(raw) {
  let t = String(raw);
  t = t.replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
  if (t.includes('{name}')) {
    t = t.replace(/&\s*\{name\}/g, 'and friend');                                   // "Starling & {name}, Detectives"
    t = t.replace(/\b(thanks to|cheers for|all because of)\s+\{name\}/gi, '$1 our hero');
    t = t.replace(/\bI’m \{name\}\./g, 'I’m me.').replace(/\bI'm \{name\}\./g, "I'm me.");
    t = t.replace(/\bAnd \{name\}\?/g, 'And one more thing.');
    t = t.replace(/…\{name\}\?/g, '…You?');
    t = t.replace(/"\{name\},\s*/g, '"').replace(/,?\s*\{name\}"/g, '"');
    t = t.replace(/(^|[.!?…]\s+)\{name\}[!.?]+\s*/g, '$1');                 // "Hey! {name}! You..." -> "Hey! You..."
    t = t.replace(/(^|[.!?…]\s+)\{name\},\s*(\w)/g, (m, a, b) => a + b.toUpperCase());   // "{name}, come in" -> "Come in"
    t = t.replace(/,\s*\{name\}(?=[,.!?…])/g, '');                           // "won't you, {name}?" -> "won't you?"
    t = t.replace(/\s+\{name\}(?=[,.!?…])/g, '');                            // "Sky Detective {name}!" -> "Sky Detective!"
    t = t.replace(/\{name\}’s/g, 'your').replace(/\{name\}'s/g, 'your');
    t = t.replace(/\{name\}/g, 'my friend');
    t = t.replace(/\s+([,.!?…])/g, '$1').replace(/\s+/g, ' ').trim();
    t = t.replace(/^[,.\s]+/, ''); if (t) t = t[0].toUpperCase() + t.slice(1);
  }
  // stage directions and on-screen hints are shown, not spoken: *through a loudhailer*, (muffled), (press Q)
  t = t.replace(/\*([^*]{1,60})\*/g, (m, w) => (/^[a-z]+$/.test(w) && !SOUNDS.has(w) ? w : ' '));   // a single starred word is emphasis: keep it
  t = t.replace(/\([^)]{0,90}\)/g, ' ');
  t = t.replace(/[♥♪★☆✓▸►→]/g, '').replace(/\s+([,.!?…])/g, '$1').replace(/\s+/g, ' ').trim();
  t = t.replace(/^[,.\s]+/, '');
  // a line shouted entirely in capitals (robots, monsters) is read better in ordinary case
  const letters = t.replace(/[^A-Za-z]/g, ''), caps = letters.replace(/[^A-Z]/g, '');
  if (letters.length >= 12 && caps.length / letters.length > 0.85) t = t.toLowerCase().replace(/(^|[.!?…]\s+)([a-z])/g, (m, a2, c) => a2 + c.toUpperCase()).replace(/\bi\b/g, 'I');
  return t;
}
const SOUNDS = new Set(['sniff', 'puff', 'gasp', 'pop', 'beep', 'click', 'clunk', 'whistles', 'counts', 'loudhailer', 'reading', 'whispering', 'muffled']);
// is there anything here a voice can say? (pure noises like "SKRAAAAWK!" or "HRRRMPH." are left to the sound effects)
export function speakable(t) {
  return t.split(/[^A-Za-z’']+/).some((w) => w.length >= 2 && /[aeiouy]/i.test(w) && !/(.)\1\1/i.test(w) && !/^(?:[b-df-hj-np-tv-xz]+)$/i.test(w));
}
// the same hash the game uses to name a recording (src/core/voice.js)
export function vhash(s) {
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36).padStart(11, '0');
}
