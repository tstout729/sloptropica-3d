// Pulls every spoken line out of the island code: [speaker, text, {mood}] entries inside line lists.
// Writes lines.json (for voices), speakers.json and one readable digest per island.
import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const acorn = require('acorn'), walk = require('acorn-walk');
import path from 'path';
import { fileURLToPath } from 'url';
const ROOT = process.argv[2] || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUTDIR = path.join(ROOT, 'voice'); fs.mkdirSync(OUTDIR, { recursive: true });
const files = fs.readdirSync(ROOT + '/src/islands').filter((f) => f.endsWith('.js')).map((f) => 'src/islands/' + f).concat(['src/core/story.js', 'src/core/engine.js', 'src/core/ui.js', 'src/core/main.js']);
const out = [];
// all the texts an expression can produce; dyn = built at run time (cannot be pre-recorded as is)
function texts(n) {
  if (!n) return null;
  if (n.type === 'Literal' && typeof n.value === 'string') return [{ t: n.value }];
  if (n.type === 'TemplateLiteral') {
    if (!n.expressions.length) return [{ t: n.quasis[0].value.cooked }];
    return [{ t: n.quasis.map((q, i) => q.value.cooked + (i < n.expressions.length ? '${…}' : '')).join(''), dyn: true }];
  }
  if (n.type === 'ConditionalExpression') { const a = texts(n.consequent), b = texts(n.alternate); return a && b ? a.concat(b) : null; }
  if (n.type === 'LogicalExpression') { const a = texts(n.left), b = texts(n.right); return a && b ? a.concat(b) : a || b; }
  if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && n.callee.name === 'rnd' && n.arguments[0] && n.arguments[0].type === 'ArrayExpression') {
    let all = []; for (const e of n.arguments[0].elements) { const x = texts(e); if (!x) return null; all = all.concat(x.map((y) => ({ ...y, alt: true }))); } return all;
  }
  if (n.type === 'BinaryExpression' && n.operator === '+') { const a = texts(n.left), b = texts(n.right); if (a && b && a.length === 1 && b.length === 1) return [{ t: a[0].t + b[0].t, dyn: a[0].dyn || b[0].dyn }]; return [{ t: '${…}', dyn: true }]; }
  return null;
}
function speaker(n) {
  if (!n) return undefined;
  if (n.type === 'Literal' && n.value === null) return { who: null };
  if (n.type === 'Literal' && typeof n.value === 'string') return { who: n.value };
  if (n.type === 'Identifier' || n.type === 'MemberExpression' || n.type === 'TemplateLiteral' || n.type === 'ConditionalExpression') return { who: '<varies>', dynWho: true };
  return undefined;
}
for (const f of files) {
  const src = fs.readFileSync(ROOT + '/' + f, 'utf8'), island = f.includes('islands/') ? f.split('/').pop().replace('.js', '') : 'core';
  let ast; try { ast = acorn.parse(src, { ecmaVersion: 'latest', locations: true }); } catch (e) { console.log('PARSE FAIL', f, e.message); continue; }
  walk.ancestor(ast, {
    // answers the player can pick: { choices: [['What does it mean?', [...]], ...] }. The chosen one is spoken by the player.
    Property(node, anc) {
      if (!node.key || (node.key.name || node.key.value) !== 'choices' || !node.value || node.value.type !== 'ArrayExpression') return;
      let scene = null; for (let i = anc.length - 2; i >= 0; i--) { const a = anc[i]; if (a.type === 'AssignmentExpression' && a.left.type === 'MemberExpression' && a.left.object.name === 'SCENES') { scene = a.left.property.name || a.left.property.value; break; } }
      for (const el of node.value.elements) {
        if (!el || el.type !== 'ArrayExpression' || !el.elements[0]) continue;
        const tx = texts(el.elements[0]); if (!tx) continue;
        for (const x of tx) out.push({ island, file: f, line: el.loc.start.line, who: 'me', dynWho: false, text: x.t, dyn: !!x.dyn, alt: false, mood: null, scene, actor: null, path: 'choices', choice: true });
      }
    },
    ArrayExpression(node, anc) {
      const el = node.elements; if (el.length < 2 || el.length > 3) return;
      const par = anc[anc.length - 2]; if (!par || par.type !== 'ArrayExpression') return;       // a line always sits inside a list of lines
      let sp = speaker(el[0]); if (!sp) return;
      const tx = texts(el[1]); if (!tx) return;
      if (sp.dynWho) {
        // a speaker held in a variable: find `const NAME = 'Someone'` in the nearest enclosing scope
        let found = null;
        if (el[0].type === 'Identifier') {
          for (let i = anc.length - 1; i >= 0 && found == null; i--) {
            const a = anc[i], body = a.type === 'Program' ? a.body : (a.type === 'BlockStatement' ? a.body : (a.body && a.body.type === 'BlockStatement' ? a.body.body : null));
            if (!body) continue;
            for (const st of body) if (st.type === 'VariableDeclaration') for (const d of st.declarations) if (d.id.type === 'Identifier' && d.id.name === el[0].name && d.init && d.init.type === 'Literal' && typeof d.init.value === 'string') found = d.init.value;
          }
        }
        if (found != null) sp = { who: found };
        else if (tx.every((x) => x.dyn && !/[A-Za-z]{3}/.test(x.t))) return;   // not dialogue (pairs of numbers and the like)
      }
      if (el[2] && el[2].type !== 'ObjectExpression' && el[2].type !== 'Identifier' && el[2].type !== 'ConditionalExpression' && el[2].type !== 'LogicalExpression') return;
      if (sp.who && !sp.dynWho && sp.who !== 'me' && !/[A-Z?*…!]|^\s*$/.test(sp.who)) return;       // ids and keys are lower case; names are not
      let mood = null; if (el[2] && el[2].type === 'ObjectExpression') for (const p of el[2].properties) if (p.key && (p.key.name === 'mood') && p.value.type === 'Literal') mood = p.value.value;
      // where it is: scene, actor, function / property names on the way out
      let scene = null, actor = null; const path = [];
      for (let i = anc.length - 2; i >= 0; i--) {
        const a = anc[i];
        if (a.type === 'AssignmentExpression' && a.left.type === 'MemberExpression' && a.left.object.name === 'SCENES' && !scene) scene = a.left.property.name || (a.left.property.value);
        if (a.type === 'ObjectExpression' && !actor) { const nm = a.properties.find((p) => p.key && p.key.name === 'name' && p.value.type === 'Literal' && typeof p.value.value === 'string'); const isActor = a.properties.some((p) => p.key && ['look', 'draw', 'model3d', 'talk', 'onTalk', 'x'].includes(p.key.name)); if (nm && isActor) actor = nm.value.value; }
        if (a.type === 'Property' && a.key && path.length < 3) path.push(a.key.name || a.key.value);
        if ((a.type === 'FunctionDeclaration') && a.id && path.length < 4) path.push('fn ' + a.id.name);
      }
      for (const x of tx) out.push({ island, file: f, line: node.loc.start.line, who: sp.who, dynWho: !!sp.dynWho, text: x.t, dyn: !!x.dyn, alt: !!x.alt, mood, scene, actor, path: path.reverse().join('>') });
    },
  });
}
// de-duplicate exact repeats at the same place
const seen = new Set(), lines = out.filter((l) => { const k = l.file + '|' + l.line + '|' + l.who + '|' + l.text; if (seen.has(k)) return false; seen.add(k); return true; });
fs.writeFileSync(path.join(OUTDIR, 'lines.json'), JSON.stringify(lines));
const by = {}; for (const l of lines) { const k = l.island; by[k] = by[k] || { n: 0, chars: 0, dyn: 0, me: 0, meChars: 0, narr: 0, narrChars: 0 }; by[k].n++; by[k].chars += l.text.length; if (l.dyn || l.dynWho) by[k].dyn++; if (l.who === 'me') { by[k].me++; by[k].meChars += l.text.length; } if (l.who === null) { by[k].narr++; by[k].narrChars += l.text.length; } }
console.table(by);
const tot = Object.values(by).reduce((a, b) => ({ n: a.n + b.n, chars: a.chars + b.chars, dyn: a.dyn + b.dyn, me: a.me + b.me, meChars: a.meChars + b.meChars, narr: a.narr + b.narr, narrChars: a.narrChars + b.narrChars }));
console.log('TOTAL', JSON.stringify(tot));
const uniq = new Map(); for (const l of lines) { if (l.dyn) continue; const k = (l.who === null ? '∅' : l.who) + '|' + l.text; if (!uniq.has(k)) uniq.set(k, l.text.length); }
console.log('unique static (speaker,text) pairs', uniq.size, 'chars', [...uniq.values()].reduce((a, b) => a + b, 0));
const sp = {}; for (const l of lines) { const k = l.who === null ? '(narration)' : l.who; sp[k] = sp[k] || { n: 0, chars: 0, islands: new Set() }; sp[k].n++; sp[k].chars += l.text.length; sp[k].islands.add(l.island); }
const spl = Object.entries(sp).map(([k, v]) => ({ who: k, n: v.n, chars: v.chars, islands: [...v.islands].join(',') })).sort((a, b) => b.chars - a.chars);
fs.writeFileSync(path.join(OUTDIR, 'speakers.json'), JSON.stringify(spl, null, 1));
console.log('speakers', spl.length, '| top:', spl.slice(0, 12).map((s) => `${s.who} ${s.n}/${s.chars}`).join(' · '));
console.log('odd speakers (check for junk):', spl.filter((s) => s.n <= 1).slice(0, 40).map((s) => s.who).join(' · '));
