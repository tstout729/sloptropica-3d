// Physics in logical pixels. Sample a gate exactly once as the saddle crosses it.
export const saddleX = 201
export const ringRadius = 67
const step = 1 / 120
const heights = [320, 215, 275, 390, 315, 174, 235, 390, 320, 198, 334, 238]

export const updrafts = [1080, 2760]
export function newFlight(rescue = false, home = 0) {
  const course = rescue ? [369, 190, 355, 323] : heights
  return {
    rescue, home, passengers: 0, landed: false, time: 0, remainder: 0, distance: 0, y: 282, vy: 0, next: 0, hits: 0,
    score: 0, streak: 0, longest: 0, done: false,
    gates: course.map((height, i) => ({
      height, y: height, at: rescue ? 685 + 1080 * i : 535 + 405 * i, points: 0, passedAt: -1
    }))
  }
}

type Flight = ReturnType<typeof newFlight>

export function advanceFlight(f: Flight, seconds: number, lifting: boolean) {
  f.remainder += seconds
  while (!f.done && f.remainder + 1e-10 >= step) {
    f.remainder -= step
    f.time += step
    f.distance += step * Math.min(340, 210 + f.time * 8)
    const gust = f.rescue && updrafts.some(x => Math.abs(x - f.distance) < 165) && f.y < 380 ? -720 : 0
    f.vy += step * ((lifting ? -1030 : 760) + 94 * f.hits * Number(f.rescue) + gust - 3.35 * f.vy)
    f.y += f.vy * step
    if (f.y < 154 || f.y > 468) {
      f.y = Math.max(154, Math.min(468, f.y))
      f.vy = 0
    }
    if (f.rescue) {
      for (const [i, target] of f.gates.entries()) {
        target.y = target.height + Math.sin(1.6 * f.time + i) * (i === 3 ? 47 : 24)
      }
      const target = f.gates[f.next]
      if (!target || f.distance < target.at) continue
      target.passedAt = f.time
      const aligned = Math.abs(f.y - target.y) <= (f.next === 3 ? 54 : 70)
      if (f.next === 3) {
        f.landed = aligned
        f.done = true
      } else if (aligned && !(f.home & (1 << f.next))) {
        f.passengers |= 1 << f.next
        f.hits++
        target.points = 1
      }
      f.next++
      continue
    }
    for (let i = f.next; i < f.gates.length; i++) {
      const g = f.gates[i]
      if (i >= 4) g.y = g.height + Math.sin(1.9 * f.time + i) * (i < 8 ? 18 : 31)
    }
    const gate = f.gates[f.next]
    if (gate && f.distance >= gate.at) {
      gate.passedAt = f.time
      const error = Math.abs(gate.y - f.y)
      if (error <= ringRadius) {
        f.hits++
        f.streak++
        f.longest = Math.max(f.longest, f.streak)
        gate.points = (error <= 22 ? 150 : 100) + 10 * Math.min(5, f.streak - 1)
        f.score += gate.points
      } else {
        f.streak = 0
      }
      f.next++
    }
    f.done = f.distance >= f.gates[f.gates.length - 1].at + 320
  }
}

// A title-screen flight is practice. Adventure rewards belong to its own save.
export function rallyPrize(hits: number, owned: string[]) {
  return hits >= 8 && !owned.includes('skyAce') ? 50 : 0
}
