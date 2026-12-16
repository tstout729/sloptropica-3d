// Field puzzles share the notebook controls and save format. The boards,
// evidence and consequences belong to each island. No timers run in a book.
function folkText(c, text, x, y, size, color = INK, align = 'center', width = 735) {
  c.fillStyle = color; c.font = '800 ' + size + 'px Nunito, sans-serif';
  c.textAlign = align; c.textBaseline = 'middle'; c.fillText(String(text), x, y, width);
}
function folkTile(c, x, y, w, h, color, label = '', size = 18, ink = INK) {
  rr(c, x, y, w, h, 9); fs(c, color, 2.4);
  if (label !== '') folkText(c, label, x + w / 2, y + h / 2 + 1, size, ink, 'center', w - 10);
}
function folkPanel(board) {
  const key = board.id + '_draft';
  const copy = data => JSON.parse(JSON.stringify(data));
  function press(st, i) {
    if (st.done || i < 0) return;
    const { data, past } = st;
    st.message = '';
    if (i === 100) {
      if (past.length) st.data = past.pop();
      else st.message = 'No moves yet. Your discoveries are safe.';
    } else if (i === 101) {
      past.push(copy(data)); st.data = board.start();
    } else if (i === 102) {
      st.message = board.hints[st.hints]; st.hints = (st.hints + 1) % board.hints.length;
    } else if (i === 103) {
      st.message = board.error(data);
      if (!st.message) { st.done = true; st.message = board.success; }
      else sfx('wrong');
    } else {
      const before = copy(data);
      st.message = board.move(data, i) || '';
      if (JSON.stringify(data) !== JSON.stringify(before)) past.push(before);
    }
    if (past.length > 40) past.shift();
    // Write a snapshot on every move, including the instant before a solve.
    // A reload can never strand the player in an already-solved modal.
    S.flags[key] = { data: copy(st.data), hints: st.hints };
    saveGame();
  }
  return {
    title: board.title, w: 740, h: 452, hint: board.hint, solveDelay: 1350,
    init() {
      const draft = getF(key, null);
      return { data: draft ? copy(draft.data) : board.start(), hints: draft?.hints || 0, past: [], done: false, message: '' };
    },
    click(x, y, st) {
      if (y >= 386 && y <= 440) {
        for (let i = 0; i < 4; i++) if (inRect(x, y, 12 + 181 * i, 386, 172, 54)) return press(st, i + 100);
      } else if (y >= 58 && y < 314) press(st, board.hit(x, y, st.data));
    },
    key(code, st) {
      const nav = { Backspace: 100, KeyR: 101, KeyH: 102, Enter: 103 };
      if (code in nav) return press(st, nav[code]);
      if (board.key) press(st, board.key(code, st.data));
      else if (/^Digit[1-9]$/.test(code)) press(st, Number(code.slice(-1)) - 1);
    },
    check: st => st.done,
    draw(c, st, t) {
      panelBg(c, 740, 452, board.sky);
      c.fillStyle = board.ink; c.fillRect(0, 0, 740, 57);
      folkText(c, board.brief, 370, 28, 19, '#fff9e0', 'center', 712);
      c.save(); board.draw(c, st.data, t); c.restore();
      c.fillStyle = board.ink; c.fillRect(0, 315, 740, 137);
      c.font = '800 17px Nunito, sans-serif';
      const msg = st.message || board.report(st.data);
      const lines = wrapText(c, msg, 700);
      lines.forEach((line, i) => folkText(c, line, 370, 350 + 20 * (i - (lines.length - 1) / 2), 17, '#fff9e0', 'center', 710));
      ['Undo', 'Reset', 'Hint ' + (st.hints + 1) + '/' + board.hints.length, board.submit].forEach((label, i) =>
        pzButton(c, 12 + i * 181, 386, 172, 54, label, i === 3));
    },
    onSolve(st) {
      if (F(board.id)) return;
      delete S.flags[key];
      setF(board.id); board.complete(st.data);
    },
  };
}

// A signed document is both a collectible and a rereadable clue in the Bag.
function folkSeal(c, color) {
    c.save(); c.translate(32, 32); c.rotate(-0.13);
    rr(c, -19, -25, 38, 49, 5); fs(c, '#fff0be');
    for (let i = 0; i < 4; i++) { c.fillStyle = '#754938'; c.fillRect(-12, -16 + 7 * i, 24 - i % 2 * 6, 2); }
    circ(c, 9, 14, 10); fs(c, color, 2); star(c, 9, 14, 6, 3); c.fillStyle = '#ffe587'; c.fill(); c.restore();
}

// Arrow navigation follows the same logical cells as tapping. The cursor is
// deliberately local to a board so exploring it never changes a saved move.
function folkGrid(x, y, w, h, cols, rows, start = 0) {
  let focus = start, active = false;
  const point = i => [x + i % cols * w, y + Math.floor(i / cols) * h];
  return {
    point,
    hit(px, py) {
      if (px < x || py < y || px >= x + cols * w || py >= y + rows * h) return -1;
      active = false; focus = Math.floor((py - y) / h) * cols + Math.floor((px - x) / w); return focus;
    },
    key(code) {
      active = true;
      if (code === 'Space') return focus;
      if (code === 'ArrowDown' && focus + cols < rows * cols) focus += cols;
      if (code === 'ArrowUp' && focus >= cols) focus -= cols;
      if (code === 'ArrowLeft' && focus % cols !== 0) focus--;
      if (code === 'ArrowRight' && focus % cols !== cols - 1) focus++;
      return -1;
    },
    draw(c) {
      if (!active) return;
      const [px, py] = point(focus);
      rr(c, px + 2, py + 2, w - 6, h - 6, 6);
      c.strokeStyle = '#302134'; c.lineWidth = 6; c.stroke(); c.strokeStyle = '#ffff68'; c.lineWidth = 3; c.stroke();
    },
  };
}
