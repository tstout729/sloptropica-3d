import { strict as assert } from 'node:assert'
import { readFileSync, readdirSync } from 'node:fs'
import { test } from 'node:test'
import { createContext, runInContext } from 'node:vm'
import * as rescues from '../src/core/rescues.mts'

// Load the same classic scripts used by the game. These tests feed controls
// directly to puzzle definitions, without a WebGL context, a DOM or a save.
const game = createContext({
  ...rescues, performance, window: { addEventListener() {} },
  clamp: (v: number, min: number, max: number) => Math.max(min, Math.min(max, v)),
  TAU: 2 * Math.PI, INK: "#221c35", setInterval() {}, setTimeout() {}, sfx() {}, tone() {},
})
function run(code: string, filename = 'input') {
  return runInContext(code, game, { filename })
}
const islands = readdirSync(new URL('../src/islands/', import.meta.url)).filter(name => name.endsWith('.js'))
const core = ['engine', 'talk', 'ui', 'story']
for (const file of [...core.map(name => 'core/' + name + '.js'), 'islands/hub.js',
  ...islands.filter(name => name !== 'hub.js').map(name => 'islands/' + name)]) {
  run(readFileSync(new URL('../src/' + file, import.meta.url), 'utf8'), file)
}

test('all nine adventures have a solvable replay without changing story progress', () => {
  run("S = newSave('Scout', {}); scene = SCENES.hub_dock")
  const routes: Record<string, (number[] | string)[]> = {
    cove: [608, 360, 360, 608, 360].map(x => [x,420]),
    moss: ['Digit1','Digit3','Space','Digit1','Digit2','Space','Digit1','Digit2','Digit3','Space'],
    frost: [...'3121123231323'].map(n => 'Digit' + n),
    comet: [[50,250],[265,225],[438,296],[620,414]],
    hollow: [[149,360],[149,360],[149,360],[425,366],[425,366],[620,360]],
    volt: [[448,360],[270,360],[620,360],[95,360]],
    tangle: [...'RUERRRDERRRURRDR'].map(k => k === 'E' ? 'KeyE' : 'Arrow' + ({ R:'Right', U:'Up', D:'Down' } as Record<string, string>)[k]),
    colossus: [...'132334'].map(n => 'Digit' + n).concat(Array(4).fill('Space')),
    crown: [0,2,0,2,2,0,2,2].map(i => [130 + 238*i,395]),
  }
  const before = run('JSON.stringify(S)')
  for (const [id, actions] of Object.entries(routes)) {
    const solved = run(`(() => {
      const puzzle = ISLANDS.${id}.encore(), state = puzzle.init()
      for (const action of ${JSON.stringify(actions)}) {
        if (puzzle.check(state)) return 'early solve'
        if (typeof action === 'string') puzzle.key(action, state)
        else puzzle.click(...action, state)
      }
      return puzzle.check(state)
    })()`)
    assert.equal(solved, true, id)
    assert.equal(run('JSON.stringify(S)'), before, id)
  }
})

test('only consistent crossed clues can support a Voltage Bay accusation', () => {
  const valid = run(`(() => {
    S = newSave('Inspector', {})
    if (!voltJudge(0).blank) throw Error('before questioning')
    for (const {id} of VOLT_SUS) S.flags['volt_fact_' + id] = true
    // The card and the slogan exclude the director and mayor, gloves exclude
    // the coach and mayor, and peppermint excludes the director and coach.
    const exclusions = [0x2022, 0x4400, 0x0888]
    let count = 0
    for (let board = 0; board < 65536; board++) {
      S.flags.volt_board = board
      const consistent = !(board & ~0x6caa) && exclusions.every(mask => (board & mask) !== 0)
      for (let j = 0; j < 4; j++) {
        const accepted = Boolean(voltJudge(j).ok)
        if (accepted !== (j === 0 && consistent)) throw Error('board ' + board + ', suspect ' + j)
        if (accepted) count++
      }
    }
    return count
  })()`)
  assert.equal(valid, 147)
})

test('the night ferry reverses only the chosen feed, once, in the story fight', () => {
  run(`S = newSave('Pilot', {}); S.stamps = CROWN_STORY.slice()
    S.flags.hub_rescue = true
    function reachValves(ally, practice) {
      delete S.flags.crown_signal_sent
      S.flags.hub_return = ally
      crownS.rematch = practice
      const B = crownS.boss = crownBossNew()
      B.phase = 2
      bossBar({ hp:4, max:9 })
      crownBossDamage()
      return B.feeds.map(Number).join('') + ' ' + STORY.boss.hp
    }`)
  const replies = { cove:'010', moss:'100', frost:'001', comet:'010', hollow:'100', volt:'001', colossus:'100', tangle:'001' }
  for (const [id, mask] of Object.entries(replies)) {
    assert.equal(run(`reachValves('${id}', false)`), mask + ' 2')
    assert.equal(run("getF('crown_signal_sent')"), id)
    run('crownBossDamage()')
    assert.equal(run('STORY.boss.hp'), 1)
  }
  assert.equal(run("reachValves('moss', true)"), '000 3')
  assert.equal(run("reachValves('', false)"), '000 3')
  assert.equal(run("S.flags.hub_rescue = false; reachValves('moss', false)"), '000 3')
})

test('play time excludes the map, idle time, background tabs, replays and completed islands', () => {
  run(`S = newSave('Clock', {}); scene = SCENES.cove_dock; S.island = 'cove'
    UI.modal = { hidden:true }; globalThis.document = { hidden:false }
    mode = 'play'; islandInputAt = 0
    trackIslandTime(1000, .5)
    mode = 'map'; trackIslandTime(2000, .4); mode = 'play'
    trackIslandTime(62000, .4)
    document.hidden = true; trackIslandTime(3000, .4); document.hidden = false
    UI.modal.hidden = false
    activePuzzle = { def: { replay:true } }; trackIslandTime(4000, .3)
    activePuzzle.def.replay = false; trackIslandTime(5000, .25)
    activePuzzle = null; UI.modal.hidden = true; S.stamps.push('cove')
    trackIslandTime(6000, .3)`)
  assert.equal(run('S.islandSeconds.cove'), .75)
})
