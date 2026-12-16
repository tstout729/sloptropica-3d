// Nine exhibits in three mysteries share a workbench. Only plain, small board
// snapshots go into a save. Earlier rounds stay solved when resetting a board.
function caseLabel(c, value, x, y, size = 17, color = '#fff1cf', width = 680) {
  c.fillStyle = color; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.font = '800 ' + size + 'px Nunito, sans-serif'; c.fillText(value, x, y, width);
}
function casePanel(c, x, y, w, h, bg, stroke = '#161831', radius = 10) {
  rr(c, x, y, w, h, radius); fs(c, bg, 2.5, stroke);
}
function caseBench(id, title, hint, boards, onSolve) {
  const key = id + '_bench';
  const fresh = (round) => ({ round, board: boards[round].start(), undo: [], help: 0, msg: '' });
  const controls = ['Undo', 'Reset board', 'Hint'];
  function commit(st) { S.flags[key] = structuredClone(st); saveGame(); }
  function act(st, action) {
    if (st.done || action == null) return;
    const spec = boards[st.round];
    if (action === 'undo') {
      if (st.undo.length) { st.board = st.undo.pop(); st.msg = ''; }
      else st.msg = 'No earlier move on this board.';
    } else if (action === 'reset') {
      st.undo = []; st.board = spec.start(); st.msg = 'Back at the start of this board.';
    } else if (action === 'hint') {
      st.help = Math.min(st.help + 1, 3);
      st.msg = st.help === 3 ? spec.guide(st.board) : spec.tips[st.help - 1];
    } else {
      const copy = structuredClone(st.board);
      const error = spec.move(copy, action);
      if (error) { st.msg = error; sfx('wrong'); return; }
      st.undo.push(st.board);
      if (st.undo.length > 60) st.undo.shift();
      st.board = copy; st.msg = '';
      if (spec.won(copy)) {
        if (st.round === boards.length - 1) {
          // Keep the pre-win checkpoint until the modal commits the reward.
          // A refresh during the solve animation can safely repeat one move.
          st.done = true; st.msg = spec.result; return;
        }
        Object.assign(st, fresh(st.round + 1));
        st.msg = spec.result; sfx('get');
      }
    }
    sfx('tick'); commit(st);
  }
  return {
    title, hint, w: 720, h: 486, solveDelay: 1400,
    init() {
      const prev = getF(key, null);
      return prev && boards[prev.round] ? structuredClone(prev) : fresh(0);
    },
    draw(c, st, t) {
      const spec = boards[st.round];
      c.fillStyle = vgrad(c, 0, 486, spec.bg); c.fillRect(0, 0, 720, 486);
      caseLabel(c, (st.round + 1) + ' / ' + boards.length, 51, 24, 17, '#fed36c', 85);
      caseLabel(c, spec.name, 378, 24, 21, '#fff5d9', 531);
      c.save(); spec.paint(c, st.board, t); c.restore();
      casePanel(c, 8, 391, 704, 88, '#18192f');
      caseLabel(c, st.msg || spec.note(st.board), 360, 411, 17, '#fff4d7', 681);
      controls.forEach((name, i) => pzButton(c, 17 + i * 232, 430, 220, 41, i === 2 && st.help >= 2 ? 'Next move' : name, i === 2));
    },
    click(x, y, st) {
      const k = controls.findIndex((_, i) => inRect(x, y, 17 + i * 232, 430, 220, 41));
      act(st, k < 0 ? boards[st.round].pick(x, y, st.board) : ['undo', 'reset', 'hint'][k]);
    },
    key(code, st) {
      const hot = { KeyZ: 'undo', KeyR: 'reset', KeyH: 'hint' };
      act(st, hot[code] ?? boards[st.round].keys?.(code, st.board));
    },
    check: st => st.done === true,
    onSolve(st) { delete S.flags[key]; onSolve(st); },
  };
}

// Find one shortest legal move from the actual position. The small board
// graphs are explored only when a player explicitly asks for a third hint.
function caseFirstMove(start, actions, move, won, signature) {
  const queue = [[start, null]], seen = new Set([signature(start)]);
  for (let i = 0; i < queue.length; i++) {
    const [state, first] = queue[i];
    for (const action of actions) {
      const next = move(state, action);
      if (!next) continue;
      const key = signature(next);
      if (seen.has(key)) continue;
      if (won(next)) return first ?? action;
      seen.add(key); queue.push([next, first ?? action]);
    }
  }
  return null;
}

// The three stations have distinct silhouettes in the walkable world.
function caseProp(K, kind) {
  const mail = kind === 'mail', theatre = kind === 'theatre';
  const color = mail ? '#ae3445' : theatre ? '#693f87' : '#266789';
  const gold = '#f7be54';
  const body = (x, y, w, h, d, col, z = -27) => K.box({ x, y, w, h, d, col, z, r: 3, rough: 0.63 });
  body(0, 0, 90, 12, 62, '#28243d'); body(0, -12, 76, 86, 52, color);
  body(0, -98, 90, 9, 60, gold); body(0, -56, 67, 32, 6, '#1c2339', 2);
  if (mail) {
    K.sphere({ x: 0, y: -105, z: -27, r: 39, sy: 0.5, sz: 0.65, col: color });
    body(0, -72, 58, 6, 7, gold, 6); body(0, -28, 42, 24, 5, '#ffedd2', 2);
    for (const k of [-1, 1]) K.box({ x: k * 10, y: -42, z: 6, w: 21, h: 2, d: 3, col: '#9c6247', rz: k * 0.46 });
  } else if (theatre) {
    for (const k of [-1, 1]) body(k * 30, -51, 15, 46, 10, '#cc4a5a', 7);
    for (let i = 0; i < 5; i++) K.sphere({ x: i * 16 - 32, y: -96, z: 4, r: 6, col: gold, glow: 1.3 });
    K.sphere({ x: 0, y: -72, z: 6, r: 12, col: '#ece9cd', glow: 0.7 });
  } else {
    for (let i = 0; i < 5; i++) body(i * 2 - 4, -107 - 4 * i, 77, 4, 49, i % 2 ? '#bbb09c' : '#eee4c6');
    for (let i = 0; i < 3; i++) body(0, -78 + 7 * i, 51, 4, 4, '#e2d7ae', 7);
    body(0, -37, 58, 9, 8, gold, 6);
  }
  const gem = K.group({ x: 0, y: -149, z: -18, dynamic: true });
  K.box({ parent: gem, x: 0, y: 9, w: 18, h: 18, d: 18, rz: Math.PI / 4, col: gold, glow: 1.8 });
  K.glow({ x: 0, y: -149, z: 0, r: 45, col: gold, opacity: 0.65, pulse: 4 });
  return t => { gem.rotation.y = t * 1.8; gem.position.y = 149 + Math.sin(t * 3) * 6; };
}


// Match the three silhouettes when the browser has no WebGL context.
function caseProp2D(c, t, kind) {
  const mail = kind === 'mail', theatre = kind === 'theatre';
  const gold = '#f7be54';
  const color = mail ? '#ae3445' : theatre ? '#693f87' : '#266789';
  casePanel(c, -38, -98, 76, 90, color);
  casePanel(c, -45, -12, 90, 12, '#28243d');
  if (mail) {
    ell(c, 0, -102, 38, 20); fs(c, color, 3);
    casePanel(c, -28, -77, 56, 12, '#241f37');
    casePanel(c, -23, -52, 46, 28, '#ffe7c4');
    c.beginPath(); c.moveTo(-19, -48); c.lineTo(0, -36); c.lineTo(19, -48); c.stroke();
  } else if (theatre) {
    casePanel(c, -32, -91, 64, 60, '#1c2339');
    for (const x of [-32, 15]) casePanel(c, x, -90, 17, 60, '#cf4c55');
    circ(c, 0, -65, 11); fs(c, '#fffbbd', 2);
  } else {
    for (let i = 0; i < 5; i++) casePanel(c, -34, -109 - 4 * i, 70, 5, '#fff2cf');
    casePanel(c, -30, -82, 60, 38, '#1d2240');
    c.fillStyle = '#ffebbb';
    for (let i = 0; i < 3; i++) c.fillRect(-21, -74 + 9*i, 42, 4);
  }
  casePanel(c, -45, -106, 90, 10, gold);
  star(c, 0, -146 + Math.sin(t * 3) * 6, 15, 7); fs(c, gold, 2);
}
