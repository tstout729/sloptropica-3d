import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { advanceFlight, newFlight } from '../src/core/flight.mts'
import { chartError, newTide, ringTide, newTow, towTurn, towWinds } from '../src/core/rescues.mts'

test('the ferry ticket has exactly one navigable route, even with duplicate flags', () => {
  const routes = Array.from({ length: 3 ** 4 }, (_, n) =>
    Array.from({ length: 4 }, (_, i) => Math.floor(n / 3 ** i) % 3))
  assert.deepEqual(routes.filter(r => !chartError(r)), [[0, 0, 1, 0]])
  assert.match(chartError([0, 0, 2, 0]), /turn/)
  assert.match(chartError([0, 0]), /one buoy/)
})

test('every partial crew can be rescued and landed with ordinary hold and release controls', () => {
  for (let home = 0; home < 7; home++) {
    const f = newFlight(true, home)
    for (let i = 0; i < 60 * 20 && !f.done; i++) {
      advanceFlight(f, 1/60, f.y + f.vy * .21 > f.gates[f.next].y)
    }
    assert.ok(f.done && f.landed)
    assert.equal(f.passengers | home, 7)
    assert.equal(f.passengers & home, 0)
    assert.equal(f.hits, f.passengers.toString(2).split('1').length - 1)
    assert.equal(f.score, 0)
  }
})

test('missing the ferry never lands passengers, even after collecting all three', () => {
  const f = newFlight(true)
  while (f.next < 3 && f.time < 20) advanceFlight(f, 1/60, f.y + f.vy * .21 > f.gates[f.next].y)
  advanceFlight(f, 20, true)
  assert.equal(f.passengers, 7)
  assert.ok(f.done && !f.landed)
})

test('you can lower the tide and recover a submerged knot without risking Muckle', () => {
  const s = newTide()
  for (const action of ['flood','flood','rope','flood'] as const) ringTide(s, action)
  assert.ok(s.tied && s.nearMiss)
  assert.equal(s.level, 2)
  for (const action of ['ebb','rope','flood','rope','flood'] as const) ringTide(s, action)
  assert.ok(s.aboard && !s.tied)
  assert.equal(s.level, 3)
  ringTide(s, 'ebb')
  assert.equal(s.level, 3)
})

test('the skiff cannot finish with anyone stranded, and every reachable state has a safe exit', () => {
  const queue = [newTide()]
  const seen = new Set<string>()
  for (const s of queue) {
    const key = [s.level, s.aboard, s.tied].join()
    if (seen.has(key)) continue
    seen.add(key)
    if (s.level === 3) {
      assert.ok(s.aboard && !s.tied)
      continue
    }
    for (const action of ['ebb','flood','rope'] as const) {
      const next = { ...s }
      ringTide(next, action)
      queue.push(next)
    }
    const exit = { ...s }
    for (let i = 0; i < 6 && exit.level < 3; i++) {
      ringTide(exit, exit.tied ? (exit.level === 2 ? 'ebb' : 'rope') :
        exit.level === 2 && !exit.aboard ? 'rope' : 'flood')
    }
    assert.equal(exit.level, 3)
  }
  assert.ok(seen.has('3,true,false'))
})

test('a forecast can be solved without the optional pilots and allows different safe approaches', () => {
  let wins = 0
  for (let n = 0; n < 3 ** towWinds.length; n++) {
    const s = newTow(0)
    for (let j = 0; j < towWinds.length; j++) towTurn(s, Math.floor(n / 3 ** j) % 3 - 1)
    if (s.beat === towWinds.length) {
      assert.ok(s.length >= 2)
      wins++
    }
  }
  assert.ok(wins > 1 && wins < 3 ** towWinds.length)
})

test('dangerous tow commands are retriable or cost a pilot assist', () => {
  const alone = newTow(0)
  towTurn(alone, 1)
  assert.equal(alone.beat, 0)
  for (const wave of towWinds) towTurn(alone, -Math.sign(wave))
  assert.equal(alone.beat, towWinds.length)
  const crew = newTow(2)
  towTurn(crew, 1)
  assert.deepEqual([crew.beat, crew.assists, crew.strain], [1, 1, 5])
})
