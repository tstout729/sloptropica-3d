import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { createContext, runInContext } from 'node:vm'

// Actual button positions and moves, independent of the in-game guide.
type Point = [number, number]
type Walk = (Point | string)[]
const maps = [
  [0,4,5,6,2,3,7,11,10,9,8,12,13,14,15],
  [0,5,6,1,2,7,8,3,4,9,14,13,12,17,16,15,20,21,22,23,18,19,24],
  [0,5,10,11,12,7,6,1,2,3,4,9,8,13,14,19,18,17,16,15,20,21,22,23,24],
]
const routes: Record<string, Walk[]> = {
  comet_clock: [[1,1,1,2,2],[0,0,0,0,2,2,2,2,2,2],[0,0,4,5,5,5,5]].map(seq =>
    seq.map(k => [70 + 232 * (k % 3) + (k < 3 ? 106 : 0),349])),
  comet_sort: [[1,2,12,2],[2,1,20,20,12,12,2,12,2],[10,21,21,2,1,2,10,12,2,12,12]].map(seq =>
    seq.flatMap(n => [Math.floor(n/10), n%10].map((r): Point => [230,125+r*100]))),
  comet_route: maps.map((path,i) => {
    const w = i === 0 ? 4 : 5
    return path.slice(1).map(k => [360 + (k%w - (w-1)/2)*94,208 + (Math.floor(k/w) - (w-1)/2)*63])
  }),
  hollow_stencils: [19,92,749].map(mask =>
    Array.from({length:10},(_,j)=>j).filter(j => mask & (1 << j)).map(j => [80 + 139*(j%5),247+91*Math.floor(j/5)])),
  hollow_cast: [[0,2,1,2,2,3],[0,3,2,3,3,4],[0,2,1,3]].map((seq,i) =>
    seq.map(k => [12 + 696*(k+.5)/(i+4),235])),
  hollow_show: ['DRUULRDDDRDLLLUR','LUULUURRRRDDLLDULDU','RRRDRDLLLLLLUUUURRDLLD'].map(seq =>
    [...seq].map(k => [104 + 171*'LUDR'.indexOf(k),349])),
  volt_roster: [[1,4,6],[0,2,5,7],[0,2,3,4,6]].map(seq => seq.map(k => [99+233*(k%3),113+77*Math.floor(k/3)])),
  volt_garage: [
    [2,2,3,3,1,5,1,1,1],
    [-3,-4,-4,-5,-2,-2,-2,5,6,-3,-2,7,7,7,6,6,1,1,1,-6,-6,-7,4,4,1],
    [-3,4,4,5,-8,-8,-8,7,5,-6,-6,-2,-2,-6,-5,-5,-7,8,8,8,4,1,1,1,1],
  ].map((seq,i)=>{
    const lanes = [
      [[12,1,2],[11,6,3],[8,6,3],[28,6,2],[15,6,2]],
      [[12,1,2],[28,6,2],[4,1,2],[23,6,3],[21,1,2],[2,6,3],[24,1,3]],
      [[12,1,2],[16,6,2],[25,1,2],[2,6,3],[3,6,2],[10,1,2],[21,6,2],[33,1,3],[28,1,2]],
    ][i]
    return seq.map(k=>{
      const lane=lanes[Math.abs(k)-1]
      const cell=lane[0] + (k<0 ? 0 : (lane[2]-1) * lane[1])
      lane[0] += Math.sign(k) * lane[1]
      return [222+54*(cell%6),84+54*Math.floor(cell/6)]
    })
  }),
  volt_negative: [
    ['11111','00001','11111','10000','11111'],
    ['111111','000011','001110','000011','000011','111111'],
    ['1111111','0000011','0000110','0001100','0011000','0011000','0011000'],
  ].map(rows => {
    const d=Math.floor(285/rows.length)
    return rows.flatMap((row,y)=>[...row].flatMap((cell,x): Point[] => cell==='1'?[[275+d*(x+.5),98+d*(y+.5)]]:[]))
  }),
}

function world() {
  const ctx = createContext({
    performance, structuredClone, window: {addEventListener(){}},
    clamp:(x:number,lo:number,hi:number)=>Math.max(lo,Math.min(hi,x)),
    INK:'#211932', TAU:2*Math.PI, setTimeout(){}, setInterval(){}, tone(){}, sfx(){},
  })
  const run = (code:string,filename='cases') => runInContext(code,ctx,{filename})
  for (const file of ['core/engine','core/talk','core/ui','core/story','core/cases','islands/hub','islands/comet','islands/hollow','islands/volt']) {
    run(readFileSync(new URL('../src/'+file+'.js',import.meta.url),'utf8'),file)
  }
  // Replace browser output only. The actors, goals, puzzle controls, inventory
  // and progression callbacks all run in the game's own script context.
  run(`
    let answer = 0, puzzle, state, gate = '', lastLines;
    openPuzzle = def => { puzzle = def; state = def.init() }
    function atlasGate(id) { gate = id; return true }
    updateHud = () => {}
    itemPop = () => {}
    toast = () => {}
    say = (lines,cb) => {
      lastLines = lines
      for (const line of lines) {
        if (typeof line==='function') line()
        else if (line.choices) say(line.choices[answer][1])
      }
      if (cb) cb()
    }
    function play(actions) {
      for(const p of actions) {
        if (puzzle.check(state)) throw Error('early solve '+puzzle.title)
        if (typeof p==='string') puzzle.key(p,state)
        else puzzle.click(...p,state)
      }
    }
    function task(id) {
      const [room,x,name] = [...COMET_POST_TASKS,...HOLLOW_PLAY_TASKS,...VOLT_PRESS_TASKS].find(a=>a[3]===id)
      scene = SCENES[room]; S.scene = room; P.x=x; P.y=460
      const actor=nearestActor()
      if (!actor || actor.name!==name) throw Error('Unreachable station: '+name)
      interact(actor)
      if (puzzle.title!==name) throw Error('Wrong station: '+name)
    }
  `)
  return run
}

const stories = [
  { island:'comet', start:'cometConductorTalk()', entry:'comet_lounge', final:'cometConductorTalk()', choice:'comet_night',
    flags:['comet_departed','comet_saw_cradle','comet_boarders_done','comet_morse_done','comet_print_matched'],
    items:['comet_record','comet_decoded'], clue:'comet_town' },
  { island:'hollow', start:'hollowIvyTalk()', entry:'hollow_hall', final:'hollowIvyTalk()', choice:'hollow_tour',
    flags:['hollow_casebook','hollow_trap','hollow_power','hollow_exposed'], items:['hollow_rose','hollow_brooch','hollow_clapper'], clue:'hollow_script' },
  { island:'volt', start:'voltScoopTalk()', entry:'volt_plaza', final:'voltCaseBoard()', choice:'volt_byline',
    flags:['volt_twist','volt_bell','volt_cap_sogg','volt_cap_stat','volt_cap_baron','volt_cap_gloop'], items:[], clue:'volt_logbook' },
]
for (const story of stories) for(const choice of [0,1]) {
  test(story.island+' world investigation, restore, choice '+choice+' and repeatable finale gate',()=>{
    const run = world()
    run(`S=newSave('Tester',{}); S.island='${story.island}'; scene=SCENES.${story.entry};
      S.inv=${JSON.stringify(story.items)}; answer=${choice};
      for(const f of ${JSON.stringify(story.flags)}) S.flags[f]=true;
      ${story.start}`)
    assert.equal(run(`has('${story.clue}')`), true)
    for (const [id, stages] of Object.entries(routes)) {
      if(!id.startsWith(story.island+'_')) continue
      run(`task('${id}')`)
      for(const [round,actions] of stages.entries()) {
        assert.equal(run('state.round'),round)
        const first=JSON.stringify(actions.slice(0,1))
        const initial=run('JSON.stringify(state.board)')
        run("play(['KeyH','KeyH','KeyH'])")
        assert.equal(run('state.help===3 && !!state.msg'),true)
        assert.doesNotMatch(run('state.msg'),/undefined|NaN/)
        run(`play(${first})`)
        assert.notEqual(run('JSON.stringify(state.board)'),initial,id)
        run("play(['KeyZ'])")
        assert.equal(run('JSON.stringify(state.board)'),initial)
        run(`play(${first});play(['KeyR'])`)
        assert.equal(run('JSON.stringify(state.board)'),initial)
        run(`play(${first})`)
        const saved=run('JSON.stringify(state.board)')
        run(`S=JSON.parse(JSON.stringify(S));task('${id}')`)
        assert.equal(run('JSON.stringify(state.board)'),saved)
        run(`play(${JSON.stringify(actions.slice(1))})`)
        assert.equal(run('puzzle.check(state)'),round===stages.length-1,id+' round '+round)
      }
      run('puzzle.onSolve(state)')
      assert.equal(run(`F('${id}') && !F('${id}_bench')`),true)
    }
    run(`scene=SCENES.${story.entry}; ${story.start}`)
    assert.equal(run(`F('${story.choice}')`),choice===0)
    assert.equal(run('gate'),'')
    for(let j=0;j<2;j++) {
      run(`gate=''; ${story.final}`)
      assert.equal(run('gate'),story.island)
    }
  })
}

test('old saves past an investigation can still play the finale',()=>{
  const run=world()
  run(`S=newSave('Legacy',{})
    S.inv=['comet_record','comet_decoded','hollow_rose','hollow_brooch','hollow_clapper']
    S.flags={comet_print_matched:true,comet_morse_done:true,comet_boarders_done:true,
      hollow_power:true,volt_cap_sogg:true,volt_cap_stat:true,volt_cap_baron:true,volt_cap_gloop:true}`)
  assert.equal(run('cometPostActive() && hollowPlayActive() && voltPressActive()'),true)
  run('Object.assign(S.flags,{comet_gather:true,hollow_finale:true,volt_accused:true})')
  assert.equal(run('cometPostActive() || hollowPlayActive() || voltPressActive()'),false)
})

test('invalid moves never advance the chapter or destroy a partial solution',()=>{
  const run=world()
  run(`S=newSave('Tester',{});S.flags={comet_sort:true,hollow_cast:true,volt_press:true}`)
  for (const [id,good,bad] of [
    ['comet_route', [], [[501,303]]],             // Cannot jump straight to the final delivery
    ['hollow_show', [[104,349],[104,349]], [[104,349]]], // Opposite edges hold both puppets
    ['volt_roster', [[99,113]], [[332,113]]],   // Both reports place team Owl at the gym
  ] as const) {
    run(`task('${id}');play(${JSON.stringify(good)})`)
    const initial=run('JSON.stringify(state.board)')
    run(`play(${JSON.stringify(bad)})`)
    assert.equal(run('JSON.stringify(state.board)'),initial,id)
    assert.equal(run('!puzzle.check(state) && state.msg.length>0'),true,id)
  }
})

test('mail signals and optional endings are local to the island',()=>{
  const run=world()
  run(`S=newSave('Reporter',{});scene=SCENES.comet_lounge;puzzle=cometMorsePuzzle();state=puzzle.init()`)
  run(`play([...'CARGO'].map(k=>'Key'+k))`)
  assert.equal(run('puzzle.check(state)'),true)
  for(const {island,choice} of stories) {
    const captions=`ISLANDS.${island}.comicOutro().flat().map(panel=>panel.caption).join(' ')`
    const before=run(captions)
    run(`S.flags.${choice}=true`)
    const after=run(captions)
    assert.notEqual(before,after)
    const letters=run(`JSON.stringify([SAGA.${island}_file1,SAGA.${island}_file2])`)
    assert.doesNotMatch(before+after+letters,/siphon|stormcrown|the gale|mister tock/i)
  }
})

test('catching the fourth escapee before visiting City Hall never asks for locked interviews',()=>{
  const run=world()
  run(`S=newSave('Late visitor',{});scene=SCENES.volt_plaza
    S.flags={volt_hook:true,volt_speech:true,volt_suit:true,volt_bell:true}
    for(const v of VOLT_VILLAINS) S.flags['volt_cap_'+v]=true`)
  assert.match(run('voltGoal()'),/Scoop/)
  run('S.flags.volt_press_done=true')
  for(const cue of ['goal','objective']) assert.match(run('ISLANDS.volt.'+cue+'()'),/Warden.*City Hall/)
  run('S.flags.volt_twist=true')
  assert.match(run('voltGoal()'),/Ask every suspect/)
})
