import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { advanceFlight, newFlight, rallyPrize, ringRadius } from '../src/core/flight.mts'

test('the same timed inputs at 30 and 120 frames per second give the same flight', () => {
  function run(rate: number) {
    const f = newFlight()
    for (let i=0; i<rate*24; i++) advanceFlight(f,1/rate,i%rate < rate*.4)
    return [f.done, f.time, f.distance, f.y, f.score, f.hits, f.gates]
  }
  assert.deepEqual(run(30), run(120))
})

test('a gate scores once and the center pays extra', () => {
  function cross(offset: number) {
    const f = newFlight()
    f.distance = f.gates[0].at-1
    f.y = f.gates[0].y+offset
    advanceFlight(f, .3, false)
    return f.score
  }
  assert.equal(cross(0), 150)
  assert.equal(cross(ringRadius-1), 100)
  assert.equal(cross(ringRadius+1), 0)
})

test('missing a ring breaks a streak and leaves the course playable', () => {
  const f = newFlight()
  f.y = f.gates[0].y
  f.distance = f.gates[0].at-1
  advanceFlight(f, .01, false)
  assert.equal(f.streak, 1)
  advanceFlight(f, 2, false)
  assert.equal(f.streak, 0)
  assert.equal(f.longest, 1)
  advanceFlight(f, 30, true)
  assert.ok(f.done)
  assert.equal(f.next, f.gates.length)
  assert.ok(f.y > 100 && f.y < 470)
})

test('the course is flyable with hold and release, and the prize can only be earned once', () => {
  const f = newFlight()
  for (let i=0; !f.done && i<30*60; i++) {
    const target = f.gates[f.next]?.y ?? 270
    advanceFlight(f,1/60,f.y+f.vy*.19 > target)
  }
  assert.equal(f.hits, 12)
  assert.equal(rallyPrize(7, []), 0)
  assert.equal(rallyPrize(8, []), 50)
  assert.equal(rallyPrize(12, ['skyAce']), 0)
})
