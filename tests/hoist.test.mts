import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { createContext, runInContext } from 'node:vm'
import * as rigging from '../src/core/hoist.mts'
import type { Reel } from '../src/core/hoist.mts'

const { fleet, rigClear, rigPosition, rigRoute, turnReel } = rigging

test('both cables remain taut and all sixteen trips are safe and reversible', () => {
  for (const rig of fleet) {
    assert.equal(turnReel(rig, rig.post, 4), null)
    for (const h of rig.hazards) assert.equal(rigClear(rig, h), false)
    for (const [from, to] of [[rig.post, rig.target], [rig.target, rig.landing]]) {
      assert.ok(rigClear(rig, from))
      const route = rigRoute(rig, from, to)
      assert.ok(route?.length)
      let pair = from
      for (const action of route) {
        const next = turnReel(rig, pair, action)
        assert.ok(next)
        assert.deepEqual(turnReel(rig, next, action ^ 1), pair)
        assert.ok(rigClear(rig, next))
        const { x, y } = rigPosition(next)
        assert.ok(Math.abs(Math.hypot(x, y) - next[0]) < 1e-8)
        assert.ok(Math.abs(Math.hypot(18 - x, y) - next[1]) < 1e-8)
        pair = next
      }
      assert.deepEqual(pair, to)
      assert.deepEqual(rigRoute(rig, to, to), [])
    }
  }
})

test('a lamp on the arc blocks motion even with a clear destination', () => {
  // This off-grid lamp grazes the middle of a turn. Whole-fathom
  // positions alone would allow the basket to pass through its edge.
  const rig = { ...fleet[0], hazards: [[10, 12.4]] as Reel[] }
  assert.ok(rigClear(rig, [10,11]))
  assert.ok(rigClear(rig, [11,11]))
  assert.ok(!rigClear(rig, [10.5,11]))
  assert.equal(turnReel(rig, [10,11], 1), null)
  assert.equal(turnReel(rig, [11,11], 0), null)
})

test('touch and keys rescue the crews, with checkpoints even during the win animation', () => {
  const game = createContext({
    ...rigging, structuredClone, OUTFITS:{}, SONGS:{}, ISLANDS:{}, ITEMS:{}, PETS:{}, SAGA:{}, BADGES:{}, SCENES:{}, POWERS:{},
    S:{ flags:{} }, saveGame(){}, sfx(){}, snapPhoto(){}, say(){},
  })
  const run = (code:string) => runInContext(code, game)
  const file = readFileSync(new URL('../src/islands/crown.js', import.meta.url), 'utf8')
  run(`const F=k=>!!S.flags[k],getF=k=>S.flags[k],setF=k=>S.flags[k]=true;`)
  run(file)
  run('const puzzle=crownRigPuzzle(); let state=puzzle.init()')
  run('puzzle.click(79,94,state)')
  assert.deepEqual(Array.from(run('state.at')), [9,11])
  run("puzzle.key('KeyZ',state)")
  assert.deepEqual(Array.from(run('state.at')), [10,11])
  run("puzzle.key('KeyR',state);puzzle.key('KeyD',state)")
  assert.deepEqual(Array.from(run('state.at')), [11,17])
  run("puzzle.key('KeyR',state);puzzle.key('KeyH',state)")
  assert.match(run('state.message'), /Next turn/)
  run("puzzle.click(60,425,state);puzzle.key('KeyZ',state)")
  assert.deepEqual(Array.from(run('state.at')), fleet[0].post)
  for (const [i, rig] of fleet.entries()) {
    for (const aboard of [false,true]) {
      assert.equal(run('state.i'), i)
      assert.equal(run('state.aboard'), aboard)
      const from = aboard ? rig.target : rig.post
      const route = rigRoute(rig, from, aboard ? rig.landing : rig.target)
      assert.ok(route)
      for (const [j, action] of route.entries()) {
        assert.ok(!run('puzzle.check(state)'))
        if (j % 2) run("puzzle.key('Digit" + (action+1) + "',state)")
        else run('puzzle.click(' + (60+109*action) + ',425,state)')
        if (!j) {
          const before = run('JSON.stringify(state)')
          run('S.flags=JSON.parse(JSON.stringify(S.flags));state=puzzle.init()')
          assert.equal(run('JSON.stringify(state)'), before)
          run("puzzle.key('KeyR',state)")
          assert.deepEqual(Array.from(run('state.at')), from)
          run("puzzle.key('Digit" + (action+1) + "',state)")
        }
      }
    }
  }
  assert.equal(run('puzzle.check(state)'), true)
  assert.ok(!run('F("crown_manifest") || puzzle.check(puzzle.init())'))
  run('puzzle.onSolve(state)')
  assert.ok(run('F("crown_manifest") && !F("crown_basket")'))
})
