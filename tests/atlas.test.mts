import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { readFileSync, readdirSync } from 'node:fs'
import { createContext, runInContext } from 'node:vm'
import { atlasMake, atlasMove, atlasPegs, atlasSeed, atlasSolved } from '../src/core/atlas.mts'
import { voyageBooks, voyageMail, voyageNext, voyageProof, voyageStart } from '../src/core/voyages.mts'
import { paperStart, paperCheck, paperTrails } from '../src/core/post.mts'

test('every island offers sixteen different playable leads with stable saves and distinct boards', () => {
  const signatures = new Set<string>()
  for (const [id, book] of Object.entries(voyageBooks)) {
    const rules = new Set<string>()
    book.cases.forEach(([, , sites], chapter) => {
      assert.equal(sites.length, 4)
      sites.forEach(([kind, title, finding], i) => {
        const board = () => atlasMake(kind, atlasSeed(id, chapter, i), chapter, finding)
        const b = board()
        const signature = JSON.stringify([kind, b.start, b.marks, b.answer])
        assert.ok(!signatures.has(signature), title)
        signatures.add(signature)
        assert.ok(!rules.has(kind), id + ' repeats ' + kind)
        rules.add(kind)
        assert.ok(!atlasSolved(b, b.start), title)
        for (const invalid of [-1, 1.5, 100000]) assert.deepEqual(atlasMove(b, b.start, invalid), b.start, title)
        if (kind === 'sails') {
          assert.equal(new Set(b.marks).size, b.size)
          assert.ok(Array.from(b.marks).every(cell => cell >= 0 && cell < b.size))
        }
        const moves = b.route.slice(0, Math.floor(b.route.length / 2))
        const play = (at: number[], move: number) => atlasMove(b, at, move)
        const partial = moves.reduce(play, b.start)
        const restored = board()
        assert.deepEqual(restored, b)
        const saved: number[] = JSON.parse(JSON.stringify(moves))
        assert.deepEqual(saved.reduce((state, action) => atlasMove(restored, state, action), restored.start), partial)
        const end = b.route.slice(moves.length).reduce(play, partial)
        assert.ok(atlasSolved(b, end), id + ' ' + title)
        assert.deepEqual(moves.reduce(play, b.start), partial, 'undo by replay must be stable')
      })
    })
    assert.equal(rules.size, 16, id)
  }
  assert.equal(signatures.size, 144)
})

test('all 36 cases need four findings and exactly one pair of supporting facts, in either order', () => {
  for (const [id, book] of Object.entries(voyageBooks)) {
    let progress = voyageStart()
    progress.called = true
    for (const [chapter, entry] of book.cases.entries()) {
      const pair = String(entry[4]).split('').map(x => Number(x) - 1)
      progress.solved = [0,1,2]
      assert.equal(voyageNext(id, progress, pair), progress)
      progress.solved.push(3)
      let hits = 0
      for (const i of progress.solved) for (const j of progress.solved) {
        const expected = i !== j && pair.includes(i) && pair.includes(j)
        assert.equal(voyageProof(id, progress, [i,j]), expected, entry[0])
        if (expected) hits++
      }
      assert.equal(hits, 2, entry[0])
      progress = voyageNext(id, progress, pair.reverse())
      assert.equal(progress.chapter, chapter + 1)
      assert.equal(progress.called, true)
      assert.deepEqual(progress.solved, [])
      assert.deepEqual(progress.moves, [[],[],[],[]])
    }
    assert.equal(progress.chapter, 4)
    assert.equal(voyageNext(id, progress, [0,1]), progress)
    assert.equal(new Set(book.choices.map(c => c[1])).size, 2)
  }
})

test('code feedback counts each duplicate symbol at most once', () => {
  assert.deepEqual(atlasPegs([1,2,2,3], [2,2,2,2]), [2,0])
  assert.deepEqual(atlasPegs([1,2,2,3], [3,1,3,3]), [1,1])
})

test('each paper bird mystery has one solution among all 24 orders and every witness matters', () => {
  const orders: number[][] = []
  for (let n=0; n<256; n++) {
    const order = [0,2,4,6].map(i => (n >> i) & 3)
    if (new Set(order).size === 4) orders.push(order)
  }
  assert.equal(orders.length, 24)
  assert.deepEqual(Object.keys(paperTrails).sort(), Object.keys(voyageBooks).sort())
  for (const [id, story] of Object.entries(paperTrails)) {
    const { notes } = story
    assert.equal(new Set(notes.map(note => note[0])).size, 4)
    assert.equal(new Set(story.order).size, 4)
    const solutions = (skip=-1) => orders.filter(p => notes.every((n, i) => i===skip || paperCheck(n, p)))
    assert.deepEqual(solutions(), [[0,1,2,3]], id)
    assert.notDeepEqual(paperStart(id), [0,1,2,3])
    for (const i of notes.keys()) assert.ok(solutions(i).length > 1, id + ' clue ' + i)
  }
})

test('birds are reachable from solid footing and stamped saves keep access to old finales', () => {
  const ctx = createContext({
    paperTrails, voyageStart, voyageBooks, voyageMail, performance, window:{ addEventListener() {} },
    setTimeout(){}, setInterval(){}, tone(){}, sfx(){}, INK:'#221c35', TAU:2*Math.PI,
    clamp:(v:number, min:number, max:number)=>Math.max(min,Math.min(max,v)),
  })
  const run = (s:string) => runInContext(s, ctx)
  const islands = readdirSync(new URL('../src/islands/', import.meta.url)).filter(name=>name.endsWith('.js')&&name!=='hub.js')
  for(const file of ['engine','talk','ui','story','leads','post'].map(name=>'core/'+name+'.js')
    .concat('islands/hub.js',islands.map(name=>'islands/'+name))) {
    runInContext(readFileSync(new URL('../src/'+file, import.meta.url),'utf8'),ctx,{filename:file})
  }
  run("S = newSave('Scout', {}); mode='play';postInstall()")
  for(const [id,story] of Object.entries(paperTrails)){
    assert.ok(run("PETS['"+id+"_post'].model3d"))
    for(const [room,x,y] of story.notes){
      run(`scene=SCENES['${room}'];P.x=${x};P.y=${y}`)
      assert.equal(run('scene.island'), id)
      assert.ok(run('allPlats().some(p=>p.x<=P.x&&p.x+p.w>=P.x&&p.y===P.y)'),room)
      assert.equal(run('nearestActor()?.name'), 'Paper bird', room)
    }
    assert.ok(!run(`S.stamps.push('${id}');atlasGate('${id}')`))
    assert.ok(run(`atlasState('${id}').ending==null`))
  }
  assert.equal(run('S.stamps.length'),9)
  assert.doesNotMatch(run("JSON.stringify(SAGA)"), /windstone|siphon|stolen energy/i)
  // Reading a case counts toward a first stamp. A stamped player's reading
  // time and a visit to the regular journal do not.
  run(`S.island='cove';scene=SCENES.cove_dock;document={hidden:false}
    let reading=true;UI.modal={hidden:false,classList:{contains:k=>reading&&k==='atlas-modal'}}
    islandInputAt=0;trackIslandTime(1000,.2);S.stamps=[]
    trackIslandTime(2000,.6);reading=false;trackIslandTime(3000,.3)`)
  assert.equal(run('S.islandSeconds.cove'), .6)
})
