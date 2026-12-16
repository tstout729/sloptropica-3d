// Length units are fathoms. The winches are fixed 18 fathoms apart. Below
// the beam there is only one possible intersection of the two taut cables.
export type Reel = [number,number]
export interface Lifeboat {
  name:string
  radio:string
  post:Reel
  target:Reel
  landing:Reel
  hazards:Reel[]
}
export const fleet:Lifeboat[] = [
  {name:'Soggy Biscuit',radio:'“We’re still tied to the bakery!”',post:[11,11],target:[9,17],landing:[12,8],hazards:[]},
  {name:'Thimble',radio:'“Watch the lamp. It’s hot.”',post:[10,12],target:[18,10],landing:[8,14],hazards:[[13,12]]},
  {name:'Lemon Drop',radio:'“The whole crew’s on the bow. Both of us.”',post:[13,8],target:[12,19],landing:[16,6],hazards:[[12,12],[13,15]]},
  {name:'Lost Sock',radio:'“Three goats aboard. Count the horns.”',post:[9,14],target:[19,12],landing:[5,15],hazards:[[12,14],[16,13],[14,10]]},
  {name:'Post Haste',radio:'“Forget the parcels. Take the birds!”',post:[12,10],target:[11,18],landing:[16,5],hazards:[[11,14],[14,13],[15,16]]},
  {name:'Dandelion',radio:'“School outing. We voted to come down.”',post:[15,6],target:[8,19],landing:[16,6],hazards:[[16,10],[13,13],[9,15]]},
  {name:'Salty Waltz',radio:'“The band will play until we’re clear.”',post:[7,14],target:[19,9],landing:[5,16],hazards:[[10,14],[14,12],[17,9],[14,16]]},
  {name:'Hospital launch',radio:'“Go gently. My patient is asleep.”',post:[12,9],target:[10,19],landing:[16,6],hazards:[[12,12],[14,15],[10,16],[17,13]]},
]
export function rigPosition([left,right]:Reel){
  const x=(left*left-right*right+324)/36
  return {x,y:Math.sqrt(left*left-x*x)}
}
export function rigClear(rig:Lifeboat,at:Reel) {
  const p=rigPosition(at)
  return at.every(v=>v>0) && p.x>=0.65 && p.x<=17.35 && p.y>=2.2 && p.y<=13.1 &&
    rig.hazards.every(h=>{const q=rigPosition(h); return Math.hypot(q.x-p.x,q.y-p.y)>1.42})
}
export function turnReel(rig:Lifeboat,at:Reel,move:number):Reel|null{
  if(!Number.isInteger(move)||move<0||move>3)return null
  const which=move<2?0:1, d=move%2?1:-1
  const next:Reel=[...at]
  // Reject a swing through the side of a lamp even if the endpoint is free.
  for(let j=1;j<=8;j++){
    next[which]=at[which]+d*j/8
    if(!rigClear(rig,next))return null
  }
  return next
}
export function rigRoute(rig:Lifeboat,start:Reel,target:Reel){
  const queue=[{at:start,path:[] as number[]}],seen=new Set([start.join()])
  for(const {at,path} of queue){
    if(at[0]===target[0]&&at[1]===target[1])return path
    for(let i=0;i<4;i++){
      const next=turnReel(rig,at,i)
      if(next&&!seen.has(next.join())){seen.add(next.join());queue.push({at:next,path:[...path,i]})}
    }
  }
  return null
}
