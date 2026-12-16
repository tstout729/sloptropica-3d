import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { createContext, runInContext } from 'node:vm'
import * as rescues from '../src/core/rescues.mts'

function game() {
  const save = new Map<string, string>()
  const context = createContext({
    ...rescues, window: { addEventListener() {} }, performance, TAU: 2 * Math.PI, INK: '#221c35',
    setTimeout() {}, setInterval() {}, sfx() {}, tone() {},
    localStorage: {
      setItem(key: string, data: string) { save.set(key, data) },
      getItem(key: string) { return save.get(key) },
    },
  })
  const run = (code: string, filename = 'player') => runInContext(code, context, { filename })
  for (const name of ['core/engine', 'core/talk', 'core/ui', 'core/story', 'core/folklore',
    'islands/cove', 'islands/colossus', 'islands/tangle']) {
    run(readFileSync(new URL('../src/' + name + '.js', import.meta.url), 'utf8'), name)
  }
  run(`
    S = newSave('Mara', {})
    scene = SCENES.cove_square
    toast = () => {}
    let branch = 0, opened = ''
    openPuzzle = def => { opened = def.title }
    say = (lines, done) => {
      for (const line of lines) {
        if (typeof line === 'function') line()
        if (line.choices) say(line.choices[branch][1])
      }
      if (done) done()
    }
  `)
  return run
}

type Action = string | [number, number]
const digits = (sequence: string) => [...sequence.replaceAll(' ', '')].map(d => 'Digit' + d)
function grid(cells: number[], x: number, y: number, w: number, h: number, cols: number): Action[] {
  return cells.map(n => [x + n % cols * w, y + Math.floor(n / cols) * h])
}
const rotations = [...'231000201001103000030103'].flatMap((n, i) => Array<number>(Number(n)).fill(i))
const cases: [string, string, Action[], string?][] = [
  ['coveSalePuzzle', 'cove_lots', digits('13 25 35 46 56')],
  ['coveSoundingPuzzle', 'cove_soundings', grid([29,22,15,16,9,8,7,0,1,2,3,4,5,6,13,20,27,34], 45,89,58,49,7)],
  ['coveLanternPuzzle', 'cove_school_run', digits('126 16 456 26 136 16 126')],
  ['tgPerforationPuzzle', 'tangle_perf', grid([1,2,4,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20,22,23,24,25,26,30,31,32,38],102,112,48,36,7)],
  ['tgSorterPuzzle', 'tangle_sort', digits('14 14 21 24 32 31 43 42 43')],
  ['tgWheelsPuzzle', 'tangle_send', digits('12333334444')],
  ['coloSeedPuzzle', 'colo_seed_beds', grid([1,10,12,20,29,33],44,83,62,41,6)],
  ['coloSpringPuzzle', 'colo_aqueduct', grid(rotations,54,95,73,61,6)],
  ['coloJarPuzzle', 'colo_jars', digits('12 23 31 23 12 23 31 23 12 23 31'), 'kitchen'],
  ['coloJarPuzzle', 'colo_jars', digits('13 32 13 32 21 32 13 32'), 'nursery'],
]
for (const [name, flag, actions, choice] of cases) {
  test(name + (choice ? ' ' + choice : '') + ' survives a reload, hints, errors and undo', () => {
    const run = game()
    const inputs = (actions: Action[]) => run(`
      for (const event of ${JSON.stringify(actions)}) {
        if (typeof event === 'string') puzzle.key(event, state)
        else puzzle.click(event[0], event[1], state)
      }
    `)
    if (choice) run(`S.flags.colo_planting = '${choice}'`)
    run(`const puzzle = ${name}(); let state = puzzle.init()`)
    inputs(['Enter'])
    assert.equal(run('puzzle.check(state)'), false)
    inputs(['KeyH'])
    const first = run('state.message')
    inputs(['KeyH'])
    assert.notEqual(run('state.message'), first)
    inputs(actions.slice(0, 4))
    const data = run('JSON.stringify(state.data)')
    inputs(['KeyR', 'Backspace'])
    assert.equal(run('JSON.stringify(state.data)'), data)
    run('saveNow(); S = loadGame(); state = puzzle.init()')
    assert.equal(run('JSON.stringify(state.data)'), data)
    assert.equal(run('state.hints'), 2)
    inputs(actions.slice(4))
    inputs([[640,408]])
    assert.equal(run('puzzle.check(state)'), true, run('state.message'))
    run('puzzle.onSolve(state)')
    assert.equal(run(`F('${flag}')`), true)
    assert.equal(run(`'${flag}_draft' in S.flags`), false)
  })
}

test('a choice changes each local ending and the Colossus irrigation task', () => {
  const results = [0, 1].map(i => {
    const run = game()
    run(`branch = ${i}
      Object.assign(S.flags, {cove_school_run:true, tangle_send:true, tangle_post:true, colo_seed_chart:true})
      coveNellAuction()
      tgPostOffice()
      coloJarsTalk()
      setF('colo_jars')
      coloGardenTalk()
      saveNow()
      S = loadGame()`)
    return ['coveCharterEnding()', 'tgPostEnding()', 'coloHarvestEnding()', 'coloJarPuzzle().title'].map(call => run('JSON.stringify(' + call + ')'))
  })
  for (let i = 0; i < 4; i++) assert.notEqual(results[0][i], results[1][i])
})

test('the new acts precede repeatable atlas checks, without consuming items or blocking later saves', () => {
  const run = game()
  run(`Object.assign(S.flags, { cove_v3:true, cove_tock_mast:true, tangle_twist:true,
    tangle_fa:true, tangle_fb:true, tangle_fc:true, tangle_fd:true, colo_t_lab:true, colo_t_owl:true, colo_t_sea:true })
    S.inv = ['colo_laurel','colo_feather','colo_pearl']
    const gates = []
    function atlasGate(id) { gates.push(id); return true }
  `)
  assert.equal(run('coveAuctionActive() && tgMailActive() && coloGardenActive()'), true)
  assert.equal(run('coveGearTrainV3()'), true)
  run(`Object.assign(S.flags, { cove_gears_set:true, tangle_post_choice:'table', colo_stair_open:true })
    for (let i=0;i<2;i++) { coveBellsTalk(); tgOttMend(); coloDrumTalk() }`)
  assert.equal(run('gates.join()'), 'cove,tangle,colossus,cove,tangle,colossus')
  assert.equal(run('S.inv.length'), 3)
  assert.equal(run('F("tangle_mendready") || F("colo_power") || F("cove_chimed")'), false)
  run(`delete S.flags.tangle_post_choice; S.flags.tangle_mendready=true`)
  assert.equal(run('coveAuctionActive() || tgMailActive() || coloGardenActive()'), false)
})
