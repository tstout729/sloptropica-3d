// Four paper messengers hide in the world. Find them by their riddles,
// reconstruct their story, and the local bird joins the player's crew.
function postCount(id) {
  return paperTrails[id].notes.filter((_,i)=>F(id+'_note_'+i)).length;
}
function postSketch(c,t,ink) {
  const fold=(points,color)=>{
    c.beginPath(); points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    c.closePath(); fs(c,color,1.4);
  };
  const lift=Math.sin(8*t)*7;
  fold([[-6,-2],[11,-21-lift],[8,4]],'#ffe278');
  fold([[-21,-3],[-26,-11],[5,-4],[13,6],[0,14]],'#fffbe2');
  fold([[0,14],[9,-13],[19,-10],[12,6]],ink);
  fold([[17,-10],[26,-5],[16,-4]],'#ffbf4a');
  fold([[-9,6],[-23,-19+lift],[5,3]],ink);
  circ(c,14,-8,1.8);fs(c,INK,0);
}
function postModel(K,ink,y=0) {
  const g=K.group({y,ry:.44,dynamic:true});
  let wings;
  K.into(g,()=>{
    const fold=(pts,col,z,d=2)=>K.extrude({pts,col,z,d,bevel:.45,rough:.85,glow:.12,flat:true});
    fold([[-10,0],[0,-5],[11,1],[0,13]],'#fff7da',0,12);
    fold([[-21,6],[-25,-10],[5,-2],[0,13]],'#ffe2b8',0,5);
    fold([[0,12],[9,-13],[19,-10],[12,5]],ink,0,8);
    fold([[17,-10],[26,-5],[16,-4]],'#ffae30',0,6);
    for(const z of [-4.5,4.5])K.sphere({x:14,y:-8,z,r:1.8,col:'#17132d'});
    wings=[-1,1].map(s=>{
      const wing=K.group({z:s*6,y:2});
      K.into(wing,()=>{
        fold([[-9,4],[-23,-23],[5,0]],ink,0);
        fold([[-23,-23],[-8,-9],[5,0]],'#fff7e0',0,2.6);
      });
      return wing;
    });
  });
  return (t,dt,pet)=>{
    const a=Math.sin(t*(pet?.moving?12:7));
    wings[0].rotation.x=-.8-a*.64;wings[1].rotation.x=.8+a*.64;
    g.rotation.z=.08*Math.sin(3*t);g.position.y=-y+(y?6:2)*Math.sin(4*t);
    if(!y)g.rotation.y=pet.face<0?Math.PI-.44:.44;
  };
}
function postInstall() {
  for(const [id,story] of Object.entries(paperTrails)){
    if(!ISLANDS[id])continue;
    PETS[id+'_post']={
      name:story.bird,desc:'A messenger from '+ISLANDS[id].name+'. '+story.chirp,fly:true,
      where:'Paper birds · '+ISLANDS[id].name,lines:[story.chirp],
      icon(c){c.save();c.translate(32,34);postSketch(c,0,story.ink);c.restore();},
      draw(c,t){postSketch(c,t,story.ink);},model3d:K=>postModel(K,story.ink),
    };
    story.notes.forEach(([room,x,y],i)=>{
      const sc=SCENES[room],key=id+'_note_'+i;
      (sc.actors??=[]).push({
        name:'Paper bird',hint:'Unfold this bird',x,y,w:70,h:101,front:true,
        cond:()=>!F(key),
        draw(c,t){c.translate(0,-65+Math.sin(4*t)*6);c.scale(1.22,1.22);postSketch(c,t,story.ink);},
        model3d(K){return postModel(K,story.ink,-65);},
        talk(){
          if(F(key))return;
          setF(key); sfx('page');sparkle(x,y-60,story.ink,10);
          postBook(id,i);
        }
      });
    });
  }
}
function postBook(id,latest=-1,feedback='') {
  const story=paperTrails[id], pet=id+'_post', won=S.pets.includes(pet);
  const got=postCount(id), ready=got===4, orderKey=id+'_lineup';
  const list=won?[0,1,2,3]:getF(orderKey,paperStart(id));
  const rows=story.notes.map(([room,,,riddle,quote],i)=>{
    const found=F(id+'_note_'+i);
    const location=found||F('showDirections')?SCENES[room].name:'Search the island';
    return '<div class="post-paper '+(latest===i?'fresh':'')+'"><small>'+esc(location)+'</small>'+
      esc(found?'“'+quote+'”':riddle)+'</div>';
  }).join('');
  // The train departs and the fortress closes. The post office forwards any
  // missing notes from one-way areas to a stamped player's Journal.
  const forward=!ready && S.stamps.includes(id) && ['comet','crown'].includes(id);
  const lines=list.map((v,i)=>'<button class="a-lead" data-fold="'+i+'" aria-pressed="false"><b>'+(i+1)+'</b>'+esc(story.order[v])+'</button>').join('');
  const play=won?'<p>'+esc(story.reveal)+'</p><p class="a-status">'+esc(story.bird)+' joined your crew! Find your paper bird in Powers &amp; pets.</p>':
    !ready?'<p class="a-status">Find the folded birds and open them to hear what they saw. All four statements are true.</p>'+
    (forward?'<button class="btn" id="postForward">Collect forwarded mail</button>':''):
    '<div class="post-line">'+lines+'</div><p class="a-status" role="status">'+esc(feedback||'Tap two to trade places. Read from 1 to 4.')+'</p><button class="btn primary" id="postTest">Check the order</button>';
  atlasPanel(id,atlasHeader('Paper birds · '+ISLANDS[id].name+' · '+got+'/4',story.title)+
    '<div class="a-spread"><aside><div class="post-title"><canvas width="128" height="128" id="postIcon"></canvas><p>'+esc(story.question)+'</p></div>'+rows+
    '</aside><section>'+play+'<button class="btn small" id="postBack">Island leads</button></section></div>');
  const c=$('postIcon').getContext('2d');c.scale(2,2);PETS[pet].icon(c);
  $('postBack').onclick=()=>openAtlas(id);
  if(forward)$('postForward').onclick=()=>{
    story.notes.forEach((_,i)=>{S.flags[id+'_note_'+i]=true;});
    saveGame();postBook(id);
  };
  if(!ready||won)return;
  let first;
  UI.modalBody.querySelectorAll('[data-fold]').forEach((b,i)=>b.onclick=()=>{
    if(first==null){first=i;b.setAttribute('aria-pressed','true');return;}
    const next=list.slice();
    [next[i],next[first]]=[list[first],list[i]];
    setF(orderKey,next);postBook(id);
    UI.modalBody.querySelectorAll('[data-fold]')[i].focus({preventScroll:true});
  });
  $('postTest').onclick=()=>{
    const wrong=story.notes.findIndex(note=>!paperCheck(note,list));
    if(wrong>=0){
      sfx('bong');postBook(id,wrong,'That contradicts the highlighted witness. Try another order.');return;
    }
    delete S.flags[orderKey]; givePet(pet,true);sfx('fanfare');postBook(id);
  };
}
