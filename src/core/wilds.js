// Reversible field puzzles. Each stage owns its rules and art, the journal keeps
// one small checkpoint per open board. The last move commits only onSolve,
// so a tab closed during the victory animation can always retry that move.
function wildText(c, text, x, y, size = 18, color = '#fff8e6', width = 700) {
  c.font = '800 ' + size + 'px Nunito, sans-serif';
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = color;
  c.fillText(text, x, y, width);
}
function wildPuzzle(id, spec) {
  const slot = id + '_board', cold = id.startsWith('frost_');
  function fresh(i) {
    return { i, d: spec.start(spec.rounds[i]), history: [], advice: 0, done: false, msg: spec.rounds[i].intro };
  }
  function play(st, action) {
    if (action == null || st.done) return;
    const round = spec.rounds[st.i];
    if (action === 'hint') {
      st.msg = spec.hintAt(st.d, round, st.advice++);
    } else if (action === 'reset') {
      Object.assign(st, fresh(st.i));
    } else if (action === 'undo') {
      if (!st.history.length) { st.msg = 'No earlier move here. Restart plays this board from the beginning.'; return; }
      st.d = st.history.pop(); st.msg = 'One move back.'; st.advice = 0;
    } else {
      const d = structuredClone(st.d);
      const error = spec.move(d, round, action);
      if (error) { st.msg = error; sfx('bong'); return; }
      if (spec.win(d, round)) {
        if (st.i === spec.rounds.length - 1) {
          st.d = d; st.done = true; st.msg = spec.winText; return;
        }
        Object.assign(st, fresh(st.i + 1)); sfx('magic');
      } else {
        if (st.history.length === 100) st.history.shift();
        st.history.push(st.d); st.d = d; st.advice = 0;
        st.msg = spec.status?.(d, round) || round.intro; sfx('tick');
      }
    }
    setF(slot, structuredClone(st));
  }
  return {
    title: spec.title, hint: spec.hint, w: 736, h: 460, solveDelay: 1100,
    init() { const saved = getF(slot); return saved ? structuredClone(saved) : fresh(0); },
    draw(c, st, t) {
      const r = spec.rounds[st.i];
      c.fillStyle = vgrad(c, 0, 460, cold ? ['#152b53', '#376796', '#86c4dc'] : ['#231a43', '#3a3967', '#1d6970']);
      c.fillRect(0, 0, 736, 460);
      for (let i = 0; i < 64; i++) {
        const x = hash(i) * 736, y = (hash(i + 12) * 430 + (cold ? t * 11 : Math.sin(t + i) * 4)) % 430;
        circ(c, x, y, 1.5 + Math.cos(i + t)); c.fillStyle = cold ? '#e1f8ff66' : '#eaff9266'; c.fill();
      }
      rr(c, 10, 10, 94, 34, 15); fs(c, '#141c36', 2, '#acd8dd');
      wildText(c, (st.i + 1) + ' / ' + spec.rounds.length, 57, 28, 19, '#fdda87');
      wildText(c, r.name, 368, 27, 22, '#fff7d1', 500);
      spec.draw(c, st.d, r, t);
      rr(c, 10, 355, 716, 94, 16); fs(c, '#141c36', 2, '#7387b4');
      wildText(c, st.msg, 368, 377, 18, '#fff5cd', 684);
      ['Undo', 'Restart', 'Hint'].forEach((name, i) => pzButton(c, 30 + 230 * i, 397, 212, 43, name, i === 2, '#bbe3f6'));
    },
    click(x, y, st) {
      if (y >= 355) {
        for (let i = 0; i < 3; i++) if (inRect(x, y, 30 + 230 * i, 397, 212, 43)) play(st, ['undo', 'reset', 'hint'][i]);
      } else play(st, spec.pick(x, y, st.d, spec.rounds[st.i]));
    },
    key(code, st) {
      const shortcut = { KeyU: 'undo', KeyR: 'reset', KeyH: 'hint' }[code];
      play(st, shortcut || spec.key?.(code, st.d, spec.rounds[st.i]));
    },
    check: st => st.done,
    onSolve() { delete S.flags[slot]; setF(id); spec.finish(); },
  };
}

// Breadth-first search for a *next* move from the current board. Movements are
// pure, so asking for a hint cannot grant progress or change a retry.
function wildRoute(start, actions, next, win) {
  const seen = new Set([JSON.stringify(start)]), queue = [[start, []]];
  for (let i = 0; i < queue.length; i++) {
    const [d, path] = queue[i];
    if (win(d)) return path;
    for (const a of actions) {
      const p = next(d, a); if (!p) continue;
      const key = JSON.stringify(p);
      if (!seen.has(key)) { seen.add(key); queue.push([p, [...path, a]]); }
    }
  }
  return null;
}
