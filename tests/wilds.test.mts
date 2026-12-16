import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { createContext, runInContext } from 'node:vm'

interface Board {
  i: number
  d: { order?: number[], far?: boolean, elapsed?: number }
  msg: string
}
interface Puzzle {
  init(): Board
  click(x: number, y: number, state: Board): void
  key(code: string, state: Board): void
  check(state: Board): boolean
  onSolve(): void
}

// Exercise the same click/key handlers as the canvas, including a JSON save
// round trip after each new board. Replace only DOM and sound side effects.
function world() {
  const game = createContext({
    structuredClone, performance, window: { addEventListener() {} }, setInterval() {}, setTimeout() {},
    sfx() {}, tone() {}, INK: '#221c35', TAU: Math.PI * 2,
    clamp: (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v)),
  })
  const run = (code: string) => runInContext(code, game)
  for (const name of ['core/engine', 'core/talk', 'core/ui', 'core/story', 'core/wilds', 'islands/hub', 'islands/moss', 'islands/frost']) {
    runInContext(readFileSync(new URL('../src/' + name + '.js', import.meta.url), 'utf8'), game, { filename: name })
  }
  run("S = newSave('Pilot', {}); updateHud = toast = say = () => {}")
  return run
}

function play(run: ReturnType<typeof world>, name: string, rounds: number, solve: (p: Puzzle, s: Board, n: number) => void) {
  const def: Puzzle = run(name)
  for (let i = 0; i < rounds; i++) {
    const st = def.init()
    assert.equal(st.i, i, name)
    const before = JSON.stringify(st.d)
    def.key('KeyH', st)
    const firstHint = st.msg
    def.click(583, 420, st)
    assert.ok(firstHint && st.msg && firstHint !== st.msg)
    assert.equal(JSON.stringify(st.d), before, 'hints leave the board intact')
    solve(def, st, i)
    assert.equal(def.check(st), i === rounds - 1, name + ' round ' + i)
    if (!def.check(st)) {
      run('S = JSON.parse(JSON.stringify(S))')
      assert.equal(st.i, i + 1)
    }
  }
  def.onSolve()
}

function arrows(route: string, p: Puzzle, st: Board) {
  for (const move of route) {
    assert.equal(p.check(st), false)
    p.key(['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'][Number(move)], st)
  }
}

test('each leaf has exactly one solution from its visible clues and accepts that solution by touch', () => {
  const run = world()
  const leaves: string[][] = run('MOSS_LEAVES')
  play(run, 'mossLeafPuzzle()', 4, (p, st, i) => {
    const rows = leaves[i], n = rows.length
    const lines = Array.from({ length: 2 ** n }, (_, k) => k.toString(2).padStart(n, '0'))
    const clues = (bits: string) => bits.split(/0+/).filter(Boolean).map(v => v.length).join(' ')
    const candidates = (bits: string) => lines.filter(s => clues(s) === clues(bits))
    const cols = rows.map((_, x) => candidates(rows.map(row => row[x]).join('')))
    const possible = rows.map(candidates)
    function count(prefix: string[]): number {
      if (prefix.length === n) return 1
      return possible[prefix.length].reduce((total, row) => {
        const next = [...prefix, row]
        return cols.every((col, j) => col.some(s => s.startsWith(next.map(v => v[j]).join('')))) ? total + count(next) : total
      }, 0)
    }
    assert.equal(count([]), 1)
    const size = Math.floor(227 / n)
    for (const [y, row] of rows.entries()) {
      for (const [x, v] of [...row].entries()) if (v === '1') {
        p.click(435 + (x + .5 - n / 2) * size, 346 + (y + .5 - n) * size, st)
      }
    }
  })
  assert.equal(run("F('moss_bites') && has('moss_bites') && !F('moss_bites_board')"), true)
})

test('field evidence survives reentry, including a wrong turn, undo, and both possible nurseries', () => {
  const run = world()
  const web: Puzzle = run('mossSilkPuzzle()')
  const trial = web.init()
  web.key('Digit9', trial)
  assert.equal(trial.msg, 'Follow a single silver thread from the bright knot.')
  web.key('Digit2', trial)
  run('S = JSON.parse(JSON.stringify(S))')
  assert.equal(JSON.stringify(web.init().d), JSON.stringify(trial.d))
  web.key('KeyU', trial)
  assert.equal(JSON.stringify(trial.d), '{"pin":1,"used":0}')
  play(run, 'mossSilkPuzzle()', 4, (p, st, i) => {
    for (const k of ['2541589', '4785421532563', '23652415874598', '2369874152456853'][i]) p.key('Digit' + k, st)
  })
  play(run, 'mossTwinPuzzle()', 3, (p, st, i) => arrows(['2111233322', '22321211010333322', '21232123233301112222'][i], p, st))
  assert.equal(run("F('moss_threads') && F('moss_twins') && !F('moss_fledged_pond')"), true)
  for (const [route, moves] of Object.entries({
    pond: ['32232122111103000232232', '32333211211210003322222'],
    garden: ['2322321111233300212222', '113213212112123333222'],
  })) {
    run("Object.assign(S.flags,{moss_census:true,moss_mboss_done:true,moss_habitat:false})")
    assert.equal(run('mossBroodReady()'), true)
    play(run, "mossTwinPuzzle('" + route + "')", 2, (p, st, i) => arrows(moves[i], p, st))
    assert.equal(run('mossBroodReady()'), false)
    for (const habitat of ['garden', 'pond']) {
      assert.equal(run("SCENES.moss_" + habitat + ".actors.find(a => a.name === 'The little moons').cond()"), habitat === route)
    }
  }
})

test('hotel witnesses uniquely determine all four timetables, and mail can be unjammed without skipping a chute', () => {
  const run = world()
  // Slot of each printed card in order of the witness statements.
  const fits = [
    ([door, cocoa, mittens, bell]: number[]) => door < cocoa && cocoa + 2 === bell && mittens + 1 === bell,
    ([porter, pip, mum, bess, guide]: number[]) => pip + 1 === mum && mum + 1 === bess && porter + 2 === mum && guide > mum,
    ([skis, post, guests, bags, towels, fuel]: number[]) => post + 1 === guests && guests + 1 === bags && skis + 2 === guests && towels + 1 === fuel && towels > skis,
    ([latch, climb, clunk, halt, flag, call]: number[]) => climb + 1 === clunk && halt + 1 === flag && call > flag && latch + 3 === halt && climb > latch && climb < halt,
  ]
  play(run, 'frostLedgerPuzzle()', 4, (p, st, i) => {
    const order = st.d.order!.slice(), n = order.length
    function count(slots: number[]): number {
      if (slots.length === n) return Number(fits[i](slots))
      let ways = 0
      for (let k = 0; k < n; k++) if (!slots.includes(k)) ways += count([...slots, k])
      return ways
    }
    assert.equal(count([]), 1)
    for (let j = 0; j < n; j++) {
      const k = order.indexOf(j)
      if (k === j) continue
      p.key('Digit' + (j + 1), st)
      p.key('Digit' + (k + 1), st)
      order[k] = order[j]
      order[j] = j
    }
  })
  assert.match(run('frostDispatchHint()'), /Penguin Post/)
  const routes = ['00330111', '01103230030111', '0003200332132211210', '003033332101211222333000', '00332101220332121113330012321']
  play(run, 'frostMailPuzzle()', routes.length, (p, st, i) => {
    const before = JSON.stringify(st.d)
    arrows(routes[i].slice(0, 2), p, st)
    p.key('KeyR', st)
    assert.equal(JSON.stringify(st.d), before)
    arrows(routes[i], p, st)
  })
  assert.equal(run("has('frost_ledger') && has('frost_chute')"), true)
})

test('lamp crews can meet their deadlines, a wasted crossing is recoverable, and both rescue choices work', () => {
  const run = world()
  const trips = ['12 2 23', '13 1 24 3 13', '24 2 13 4 45 4 24', '35 5 26 3 35 5 14 3 35']
  play(run, 'frostRelayPuzzle()', 4, (p, st, i) => {
    p.key('Digit1', st)
    p.key('Space', st)
    assert.match(st.msg, /too slow/)
    p.key('KeyR', st)
    for (const trip of trips[i].split(' ')) {
      for (const k of trip) p.key('Digit' + k, st)
      p.click(645, 186, st)
    }
  })
  assert.equal(run("has('frost_relay') && !frostDispatchHint()"), true)
  for (const leg of [1, 2]) {
    const p: Puzzle = run('frostRescuePuzzle(0, null, ' + leg + ')'), st = p.init()
    for (const k of '3121123231323') p.key('Digit' + k, st)
    assert.equal(p.check(st), true)
    // Fly through the same cloud on each leg. The radio crew only clears it
    // for the chosen one, leaving the other leg's detour intact.
    for (const flight of [1, 2]) {
      const reached = run(`(() => {
        const p = frostRescuePuzzle(${flight}, null, ${leg}), d = p.init()
        for (const k of ${flight} === 1 ? '1212' : '22') p.key('Digit' + k, d)
        return d.x === 4 && d.y === 2
      })()`)
      assert.equal(reached, flight === leg)
    }
  }
  run("S = newSave('Returning pilot', {}); S.flags.frost_ride_done = true")
  assert.equal(run('frostDispatchHint()'), '')
  run("Object.assign(S.flags,{moss_mboss_done:true,moss_rite:true})")
  assert.equal(run('mossBroodReady()'), false)
})


test('both final interactions can step back from the illustrated story and resume without losing items', () => {
  const run = world()
  run(`
    Object.assign(S.flags,{moss_v3:true,moss_rite:true,moss_mboss_done:true,moss_glass_in:true,frost_crystal_in:true})
    give('moss_jar',true)
    let gated = [], resumed = []
    globalThis.atlasGate = id => { gated.push(id); return true }
    mossFinale3 = () => resumed.push('moss')
    openPuzzle = p => resumed.push(p.title)
    function visitBoth(){
      mossActor('moss_summit','Moon Lantern').use('moss_jar')
      frost3Actor('frost_control','Tuning Console').talk()
    }
    visitBoth()
  `)
  assert.equal(run("gated.join(',')"), 'moss,frost')
  assert.equal(run("!resumed.length && has('moss_jar') && !F('moss_lit') && !F('frost_tuned')"), true)
  run('globalThis.atlasGate = () => false; visitBoth()')
  assert.equal(run("resumed.length === 2 && resumed[0] === 'moss' && resumed[1] === frostDialPuzzle().title"), true)
})
