// One stable board per site. A route is made first, then disguised or scrambled.
// Keep the rules independent of the presentation so every solution can be played in CI.
export type AtlasKind = 'scraps' | 'totals' | 'leap' | 'pairs' | 'pipes' | 'lamps' | 'drift' | 'pour' | 'dial' | 'trail' | 'sails' | 'towers' | 'press' | 'weave' | 'cargo' | 'bridge'
export interface AtlasBoard {
  kind: AtlasKind
  size: number
  seed: number
  start: number[]
  marks: number[]
  answer: number[]
  route: number[]
  message?: string
}
function atlasStream(seed: number) {
  let x = (seed + 1) * 65537
  return (n: number) => {
    x = (Math.imul(x, 1664525) + 1013904223) >>> 0
    return Math.floor(x / 4294967296 * n)
  }
}
export function atlasAdjacent(i: number, n: number) {
  return [i < n ? -1 : i-n, i%n === n-1 ? -1 : i+1, i >= n*(n-1) ? -1 : i+n, i%n ? i-1 : -1]
}
function atlasTurn(v:number) { return (v*2 & 15) | (v >> 3) }
export function atlasWater(s: number[], n: number) {
  const wet = new Set([0])
  for (const i of wet) atlasAdjacent(i,n).forEach((j,d) => {
    if (j >= 0 && (s[i] & 1<<d) && (s[j] & 1<<((d+2)%4))) wet.add(j)
  })
  return wet
}
export function atlasSight(i:number, n:number, walls:number[]) {
  const line = [i]
  for (let d=0;d<4;d++) {
    let at = i
    while ((at = atlasAdjacent(at,n)[d]) >= 0 && walls[at] < 0) line.push(at)
  }
  return line
}
export function atlasLit(b: AtlasBoard, s:number[]) {
  const lit = s.map(() => 0)
  s.forEach((v,i) => {
    if (v === 1) for (const j of atlasSight(i,b.size,b.marks)) lit[j]++
  })
  return lit
}
export function atlasRuns(values:number[]) {
  return values.map(v=>v === 1 ? '1':' ').join('').trim().split(/ +/).map(v=>v.length).join(' ')
}
export function atlasLines(s:number[],n:number) {
  return Array.from({length:2*n},(_,i)=> Array.from({length:n},(_,j)=> s[i<n?i*n+j:j*n+i-n]))
}
export function atlasTops(a:number[]) {
  let high = 0, count = 0
  for (const v of a) if (v>high) { count++; high = v }
  return count
}
function atlasEdges(s:number[],n:number) {
  return atlasLines(s,n).flatMap(l=>[atlasTops(l),atlasTops(l.reverse())])
}
export function atlasDanger(i:number,s:number[],b:AtlasBoard) {
  const n=b.size
  return s.some((v,j)=>v===1 && i!==j && (b.marks[i]===b.marks[j] || i%n===j%n ||
    Math.floor(i/n)===Math.floor(j/n) || Math.abs(i%n-j%n)<=1 && Math.abs(Math.floor(i/n)-Math.floor(j/n))<=1))
}
export function atlasPegs(a:number[], guess:number[]) {
  const remaining = a.slice()
  let matched=0, exact=0
  guess.forEach((v,i) => {
    if (v===a[i]) exact++
    const k=remaining.indexOf(v)
    if(k>=0){ matched++;remaining.splice(k,1) }
  })
  return [exact,matched-exact]
}
function atlasPress(s:number[],i:number,n:number) {
  for (const j of [i,...atlasAdjacent(i,n)]) if (j>=0) s[j]^=1
}
// In sliding and packing rooms, a state is the traveler and either the collected
// flags or the sorted cargo positions. Wall cells have -1, destinations have 1.
export function atlasMove(b:AtlasBoard, s:number[], action:number):number[] {
  const {kind:k,size:n,marks:m}=b
  const t=s.slice(), i=action
  if (!Number.isInteger(i) || i<0) return s
  if (k==='scraps'){
    if (i>=n*n || Math.floor(i/n)===i%n)return s
    const a=Math.floor(i/n),c=i%n
    ;[t[a],t[c]]=[t[c],t[a]]
  } else if (k==='leap'){
    const a=Math.floor(i/4),d=i%4
    if(!s[a])return s
    const mid=atlasAdjacent(a,n)[d]
    if(mid<0||!s[mid])return s
    const end=atlasAdjacent(mid,n)[d]
    if(end<0||s[end])return s
    t[a]=0;t[mid]=0;t[end]=1
  } else if (k==='cargo'||k==='drift') {
    if (i>3) return s
    let next=atlasAdjacent(s[0],n)[i]
    if(next<0||m[next]<0)return s
    if(k==='cargo'){
      const box=s.indexOf(next)
      if(box>0){
        const target=atlasAdjacent(next,n)[i]
        if(target<0||m[target]<0||s.includes(target))return s
        t[box]=target
      }
      return [next,...t.slice(1).sort((a,b)=>a-b)]
    }
    while(next>=0&&m[next]>=0){
      t[0]=next;t[1]|=m[next];next=atlasAdjacent(next,n)[i]
    }
  } else if(k==='pour'){
    const from=Math.floor(i/3), to=i%3
    if(i>8||from===to)return s
    const v=Math.min(s[from],m[to]-s[to])
    t[from]-=v;t[to]+=v
  } else if(k==='bridge'){
    // One lantern, one or two people per crossing. Bit 0 is the lantern.
    if (i<1||i>=1<<n||i.toString(2).split('1').length>3) return s
    const party=m.slice(0,n).filter((_,p)=>i&(1<<p))
    if ((s[0]&1 ? ~(s[0]>>1) : s[0]>>1) & i) return s
    t[0]^=(i<<1)|1;t[1]+=Math.max(...party)
  } else if(k==='dial'){
    if(i>5||atlasSolved(b,s))return s
    t.push(i)
  } else if(i>=n*n)return s
  else if(k==='totals'||(k==='pairs'&&!m[i]))t[i]=(s[i]+1)%3
  else if(k==='pipes')t[i]=atlasTurn(s[i])
  else if(k==='press')atlasPress(t,i,n)
  else if(k==='lamps'||k==='sails'||k==='weave'){
    if(k==='lamps'&&m[i]>=0)return s
    t[i]=(s[i]+1)%3
  } else if(k==='towers') {
    if(m[4*n+i]===0)t[i]=(t[i]+1)%(n+1)
  } else if(k==='trail'){
    if(!atlasAdjacent(s[s.length-1],n).includes(i)||s.includes(i))return s
    const mark=m.indexOf(i)
    if(mark>0&&!s.includes(m[mark-1]))return s
    t.push(i)
  }
  return t
}
export function atlasSolved(b:AtlasBoard, s:number[]) {
  const {kind:k,size:n,marks:m}=b
  switch(k){
    case 'scraps':return s.every((v,i)=>v===i)
    case 'leap':return s.filter(Boolean).length===1 && s[m[0]]===1
    case 'pairs':return atlasBalanced(s,n)
    case 'totals':return atlasLines(s,n).every((a,i)=>a.reduce((sum,v,j)=>sum+(v===1?m[i<n?i*n+j:j*n+i-n]:0),0)===m[n*n+i])
    case 'pipes':return atlasWater(s,n).size===n*n
    case 'press':return s.every(v=>v===1)
    case 'cargo':return s.slice(1).every(i=>m[i]===1)
    case 'drift':return s[1]===7&&s[0]===b.answer[0]
    case 'pour':return b.answer.every((v,i)=>v===s[i])
    case 'bridge':return s[0]===(2<<n)-1&&s[1]<=b.answer[0]
    case 'trail':return s.length===n*n&&s[s.length-1]===m[m.length-1]
    case 'dial':return s.length>=n&&s.length%n===0&&b.answer.every((v,i)=>s[s.length-n+i]===v)
    case 'weave':{
      const target=atlasLines(b.answer,n).map(atlasRuns)
      return atlasLines(s,n).every((l,i)=>atlasRuns(l)===target[i])
    }
    case 'sails':return s.filter(v=>v===1).length===n&&s.every((v,i)=>v!==1||!atlasDanger(i,s,b))
    case 'towers':return !s.includes(0)&&atlasLines(s,n).every(l=>new Set(l).size===n)&&atlasEdges(s,n).every((v,i)=>v===m[i])
    case 'lamps':{
      const lit=atlasLit(b,s)
      return m.every((v,i)=>v<0 ? lit[i]>0&&(s[i]!==1||lit[i]===1) : atlasAdjacent(i,n).filter(j=>s[j]===1).length===v)
    }
  }
}
// Shortest proofs for the three movement puzzles. Solutions can end at any valid
// arrangement, including ones different from the route used for the first hint.
function atlasSearch(b:AtlasBoard, count:number, limit:number) {
  const queue=[{state:b.start,path:[] as number[]}], seen=new Set([b.start.join()])
  for (let p=0;p<queue.length&&p<limit;p++){
    const {state,path}=queue[p]
    for(let i=0;i<count;i++){
      const t=atlasMove(b,state,i), key=t.join()
      if(seen.has(key))continue
      if(atlasSolved(b,t))return [...path,i]
      seen.add(key);queue.push({state:t,path:[...path,i]})
    }
  }
  return []
}
function atlasBalanced(a:number[],n:number) {
  const lines=atlasLines(a,n)
  return new Set(lines.slice(0,n).map(l=>l.join())).size===n &&
    new Set(lines.slice(n).map(l=>l.join())).size===n &&
    lines.every(line=>line.filter(v=>v===1).length===n/2 && !line.includes(0) &&
      !line.some((v,i)=>i>=2&&line[i-1]===v&&line[i-2]===v))
}
export function atlasMake(kind:AtlasKind, seed:number, chapter:number, message=''):AtlasBoard {
  const r=atlasStream(seed)
  function shuffle(a:number[]){
    for(let i=a.length-1;i>0;i--){const j=r(i+1);[a[i],a[j]]=[a[j],a[i]]}
    return a
  }
  const seq=(k:number)=>Array.from({length:k},(_,i)=>i)
  const n=kind==='scraps'?Math.min(8,5+chapter):kind==='pairs'?6:kind==='totals'?4+Number(chapter>1):kind==='bridge'?4+Number(chapter>1):kind==='dial'?4+Number(chapter>1):
    kind==='towers'?4+Number(chapter>1):kind==='pour'?3:
    kind==='sails'?6+Number(chapter>1):kind==='drift'?7+Number(chapter>1):
    kind==='cargo'?6+Number(chapter>1):kind==='press'?5:5+Number(chapter>0)+Number(chapter>2)
  const N=n*n, cells=seq(N), empty=()=>Array<number>(N).fill(0)
  const b:AtlasBoard={kind,seed,size:n,start:empty(),marks:[],route:[],answer:empty()}
  if(kind==='scraps'){
    b.start=shuffle(seq(n));b.answer=seq(n);b.message=message
    if(b.start.every((v,i)=>v===i))b.start.reverse()
    let a=b.start
    for(let i=0;i<n;i++)if(a[i]!==i){
      const swap=i*n+a.indexOf(i)
      b.route.push(swap);a=atlasMove(b,a,swap)
    }
  } else if(kind==='totals'){
    b.answer=cells.map(()=>Number(r(2)))
    b.marks=cells.map(()=>1+r(9))
    for(const a of atlasLines(b.marks.map((v,i)=>b.answer[i]*v),n))b.marks.push(a.reduce((sum,v)=>sum+v,0))
    b.route=cells.filter(i=>b.answer[i])
  } else if(kind==='pairs'){
    // A cyclic half-bright pattern with six distinct rotations. Shuffle and
    // reject triples on both axes; any valid completion is accepted.
    const wave=[1,1,2,1,2,2]
    do {
      const rows=shuffle(seq(n)),cols=shuffle(seq(n))
      b.answer=cells.map(i=>wave[(rows[Math.floor(i/n)]+cols[i%n])%n])
    }while(!atlasBalanced(b.answer,n))
    for(const i of shuffle(cells).slice(0,16-chapter*2))b.start[i]=b.answer[i]
    b.marks=b.start.slice()
    for(const i of cells)if(!b.start[i])for(let j=0;j<b.answer[i];j++)b.route.push(i)
  } else if(kind==='leap'){
    // Reverse legal jumps from a single occupied roost.
    b.marks=[Math.floor(n/2)*n+Math.floor(n/2)]
    b.start[b.marks[0]]=1
    for(let count=0;count<6+2*chapter;count++){
      const options:number[]=[]
      for(const i of cells)if(!b.start[i])atlasAdjacent(i,n).forEach((j,d)=>{
        if(j>=0&&!b.start[j]&&b.start[atlasAdjacent(j,n)[d]])options.push(4*i+d)
      })
      if(!options.length) break
      const jump=options[r(options.length)],d=jump%4,i=Math.floor(jump/4)
      const j=atlasAdjacent(i,n)[d]
      b.start[i]=b.start[j]=1;b.start[atlasAdjacent(j,n)[d]]=0
      b.route.unshift(jump)
    }
  } else if(kind==='pipes'){
    const tree = new Set([r(N)])
    while(tree.size<N){
      const open = [...tree].filter(i=>atlasAdjacent(i,n).some(j=>j>=0&&!tree.has(j)))
      const a = open[r(open.length)], adj=atlasAdjacent(a,n)
      const j=shuffle(adj.filter(v=>v>=0&&!tree.has(v)))[0],d=adj.indexOf(j)
      b.answer[a]|=1<<d;b.answer[j]|=1<<((d+2)%4);tree.add(j)
    }
    b.start=b.answer.map((v,i)=>{
      let a=v
      for(let count=r(4);count>0;count--)a=atlasTurn(a)
      for(let t=a;t!==v;t=atlasTurn(t))b.route.push(i)
      return a
    })
  } else if(kind==='press'){
    b.start.fill(1)
    b.route=shuffle(cells).slice(0,8+chapter*2)
    for(const i of b.route)atlasPress(b.start,i,n)
  } else if(kind==='lamps'){
    b.marks=cells.map(()=>r(5)===0?0:-1)
    for(const i of shuffle(cells)){
      if (b.marks[i]<0&&!atlasSight(i,n,b.marks).some(j=>b.answer[j])) b.answer[i]=1
    }
    b.marks=b.marks.map((v,i)=>v<0?v:atlasAdjacent(i,n).filter(j=>b.answer[j]).length)
    b.route=cells.filter(i=>b.answer[i])
  } else if(kind==='dial'){
    b.start=[];b.answer=seq(n).map(()=>r(6));b.route=b.answer.slice()
  } else if(kind==='weave'){
    b.answer=cells.map(()=>Number(r(10)<6))
    b.route=cells.filter(i=>b.answer[i])
  } else if(kind==='sails'){
    let cols:number[]=[]
    do { cols=shuffle(seq(n)) } while(cols.some((v,i)=>i>0&&Math.abs(v-cols[i-1])<2))
    b.marks=Array<number>(N).fill(-1)
    cols.forEach((col,row)=>{const i=row*n+col;b.route.push(i);b.marks[i]=row;b.answer[i]=1})
    while(b.marks.includes(-1)){
      const edge=cells.filter(i=>b.marks[i]===-1&&atlasAdjacent(i,n).some(j=>b.marks[j]>=0))
      const i=edge[r(edge.length)]
      b.marks[i]=b.marks[shuffle(atlasAdjacent(i,n).filter(j=>b.marks[j]>=0))[0]]
    }
  } else if(kind==='towers'){
    const cols=shuffle(seq(n)),rows=shuffle(seq(n)),values=shuffle(seq(n))
    b.answer=cells.map(i=>1+values[(cols[i%n]+rows[Math.floor(i/n)])%n])
    shuffle(cells).slice(0,n-1).forEach(i=>{b.start[i]=b.answer[i]})
    b.marks=[...atlasEdges(b.answer,n),...b.start]
    for(const i of cells)if(!b.start[i])for(let k=0;k<b.answer[i];k++)b.route.push(i)
  } else if(kind==='trail'){
    // Backbite swaps keep a spanning path intact while mixing its turns.
    let a=cells.map(i=>Math.floor(i/n)%2?i+n-1-2*(i%n):i)
    for(let j=0;j<N*5;j++){
      if(r(2))a.reverse()
      const near=atlasAdjacent(a[0],n).filter(v=>v>=0&&v!==a[1])
      const tail=a.indexOf(near[r(near.length)])
      a=[...a.slice(0,tail).reverse(),...a.slice(tail)]
    }
    b.start=[a[0]];b.marks=a.filter((_,i)=>i%(4+chapter)===0||i===N-1);b.route=a.slice(1)
  } else if(kind==='pour'){
    // Coprime capacities, only whole pours. Pick a distant reachable state.
    const sets=[[8,5,3],[10,7,3],[12,7,5],[14,9,5],[16,9,7],[17,11,6],[18,13,5],[20,11,9],[22,13,9],[24,17,7],[26,15,11],[28,17,11]]
    b.marks=sets[(2*chapter+r(4))%sets.length]
    b.start=[b.marks[0],0,0]
    const queue=[{state:b.start,path:[] as number[]}], seen=new Set([b.start.join()])
    for(const {state,path} of queue)for(let a=0;a<9;a++){
      const t=atlasMove(b,state,a)
      if(!seen.has(t.join())){queue.push({state:t,path:[...path,a]});seen.add(t.join())}
    }
    const target=queue[queue.length-1-r(4)]
    b.answer=target.state;b.route=target.path
  } else if(kind==='bridge'){
    b.start=[0,0];b.marks=shuffle([1,2+r(2),5+r(3),9+r(4),14+r(5)].slice(0,n))
    const ids=seq(n).sort((a,c)=>b.marks[a]-b.marks[c]).map(i=>1<<i)
    const [a,c,d,e,f]=ids
    b.route=n===4?[a+c,a,d+e,c,a+c]:[a+c,a,e+f,c,a+d,a,a+c]
    b.answer=[b.route.reduce((s,i)=>atlasMove(b,s,i),b.start)[1]]
  } else {
    // Keep only charts that have a demonstrated route of nontrivial length.
    for(let attempt=0;attempt<300;attempt++){
      b.marks=cells.map(()=>r(10)<(kind==='cargo'?3:2)?-1:0)
      const floor=shuffle(cells.filter(i=>b.marks[i]===0))
      if(floor.length<6)continue
      if(kind==='drift'){
        b.start=[floor[0],0];b.answer=[floor[4]]
        for(let j=1;j<4;j++)b.marks[floor[j]]=1<<(j-1)
      }else{
        const valid=floor.filter(i=>i%n>0&&i%n<n-1&&i>=n&&i<N-n)
        if(valid.length<5)continue
        b.start=[valid[0],valid[1],valid[2]]
        b.marks[valid[3]]=b.marks[valid[4]]=1
      }
      b.route=atlasSearch(b,4,2500)
      if(b.route.length>=7+chapter*2)break
    }
    if(!b.route.length)throw Error('Uncharted site '+seed)
  }
  return b
}

// The ID is independent of display order and persists across sessions.
export function atlasSeed(island:string,chapter:number,place:number){
  let key=0
  for(const c of island)key=(Math.imul(key,31)+c.charCodeAt(0))>>>0
  return (key*16+chapter*4+place)>>>0
}
