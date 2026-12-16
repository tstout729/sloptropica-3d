import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'

// The platformer runs as a classic script. Exercise the shipped integration and
// collision code on a small test level, with only audiovisual feedback disabled.
const source = readFileSync(new URL('../src/core/engine.js', import.meta.url), 'utf8')
function simulate(actions: string): number[] {
  return runInNewContext(source + `
    scene = {w:1200, grounds:[[0,1200,460]], plats:[]};
    P.x=320; P.y=448; P.vy=320;
    const step = () => updatePlayer(1/60);
    ${actions}
  `, {
    sfx() {}, clamp: (v:number,min:number,max:number) => Math.min(max,Math.max(min,v)),
  })
}

test('a press shortly before landing jumps once, an earlier press expires', () => {
  const [vy,buffer] = simulate('jumpQueued=true; for(let i=0;i<5;i++) step(); [P.vy,jumpBuffer]')
  assert.ok(vy < -700)
  assert.equal(buffer,0)
  const [late] = simulate('P.y=280; jumpQueued=true; for(let i=0;i<30;i++) step(); [P.vy]')
  assert.equal(late,0)
})

test('a descending lift carries the player and rising lifts give a bounded boost', () => {
  const [x,y,vy] = simulate(`
    const lift={x:200,w:250,y:330,py:320,move:{},dx:2,dy:10};
    scene.plats.push(lift); P.y=320; P.vy=0; P.plat=lift; P.onGround=true;
    step(); const px=P.x,py=P.y;
    lift.py=330; lift.y=320; lift.dy=-10;
    jumpQueued=true; step(); [px,py,P.vy]
  `)
  assert.equal(x,322)
  assert.equal(y,330)
  assert.equal(vy,-930-70+35)
})

test('an airborne jump is spent immediately and a bounce consumes a buffered jump', () => {
  const [left,vy] = simulate('P.airLeft=1; jumpQueued=true; step(); [P.airLeft,P.vy]')
  assert.equal(left,0)
  assert.ok(vy < -700)
  const [bounce,buffer] = simulate(`
    scene.plats.push({x:200,y:452,w:300,bounce:1100});
    jumpQueued=true; step(); [P.vy,jumpBuffer]
  `)
  assert.equal(bounce,-1100)
  assert.equal(buffer,0)
})
