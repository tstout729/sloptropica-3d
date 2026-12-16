// Each island has a second story the player can investigate while exploring.
// The book and the world use the same save, including unfinished puzzle moves.
const LEAD_RULES = {
  scraps: ['Put the torn strips back in reading order. Pick two strips to trade places. The folded ends cut right through the words.', 'Look for a capital at the start and a full stop at the end. Match half a word across each tear.'],
  leap: ['Leave a single piece on the gold ring. Pick a piece, then jump over a neighboring piece into an empty space. The piece you cross disappears. No diagonals.', 'Work backward. The last jump needs a piece one square from the ring and one two squares away.'],
  totals: ['Keep enough weights to meet every row and column total. Tap to keep a weight, tap again to cross it out, then again to clear it. Targets turn green when met.', 'Look for a weight larger than its target or a line that needs every weight.'],
  pairs: ['Fill each line with three suns and three moons. No three alike in a row. Each row must be unique, and each column too. Tap to cycle symbols. The dark tiles stay fixed.', 'A pair of identical neighbors forces the opposite symbol on either side. Check the gaps between matching symbols too.'],
  trail: ['Trace one continuous path through every square once. Start at 1 and visit the numbers in order. Move one square at a time, never diagonally.', 'A dead end must be your last stop. Fill corners before you seal them off.'],
  lamps: ['Place lamps to light all open squares. Light travels straight until a wall. Lamps must never face one another. Each wall counts lamps touching its sides.', 'A zero rules out all its neighbors. Tap again to mark a square ×, once more to clear.'],
  weave: ['Fill the pattern. The numbers outside each row and column are lengths of solid runs, in order. Leave at least one space between runs. Tap twice to mark a blank.', 'A long run must cross the middle. Work out the squares it covers from either end.'],
  pipes: ['Turn the joints. Connect every tile to the gold inlet at the top left. Blue lines carry flow. Loose ends cannot run outside the board.', 'Start with corners and outward-facing ends. A pipe with three arms on an edge has only one possible orientation.'],
  press: ['Turn every plate gold. Pressing one reverses it and its side neighbors. Diagonals stay put.', 'Work down from the top. To change a tile in the row above, press directly below it. Try a different first row if the bottom stays dark.'],
  sails: ['Put one flag in each lettered district, one per row and column. No two flags may touch, even at corners. Tap again for ×, then again to clear.', 'Start with the smallest districts. Mark the rows, columns and corners each new flag rules out.'],
  drift: ['Collect three stars, then stop on the striped landing pad. You coast until you hit a wall or the edge. You can pass over stars in either direction.', 'Trace a line backward from the landing pad to a stopping place. The pad itself has no brakes.'],
  cargo: ['Push both crates onto the rings. Walk behind a crate to push it one square. You can’t pull or push two crates together.', 'Avoid outside walls unless there is a ring on that wall. Leave room to get behind each crate.'],
  dial: ['Try a row of symbols. Each full row reports exact matches and symbols in the wrong place. The counts cover the whole row. Symbols may repeat.', 'Try a row of a single symbol. The exact count tells you how many copies it contains.'],
  pour: ['Match all three target levels. Pick the source, then the destination. Pouring only stops when a vessel is full or the source runs dry.', 'Use the small vessel to measure what is left over after filling the middle one.'],
  towers: ['Tap to change a height. Use each height from 1 to the grid size once in every row and column. Edge numbers count visible towers viewed from that side. Taller ones hide shorter ones.', 'A 1 on the edge means the tallest tower must stand first. A full count means a rising staircase.'],
  bridge: ['Move everyone to the far side within the budget. The lantern travels with one or two people each trip. Each crossing costs the slower traveler’s time. Carry the lantern back between trips.', 'Send the two fastest first. Let the slowest share a crossing while a fast courier waits on the far bank.'],
};
const LEAD_SIGNS = ['◆','▲','●','★','☾','✚'];
const LEAD_DIR = ['↑','→','↓','←'];
function atlasState(id) {
  S.voyages ??= {};
  return S.voyages[id] ??= voyageStart();
}
function atlasDispatch(id) {
  if(!voyageMail[id] || S.stamps.includes(id) || dlg || STORY.cut || STORY.boss || STORY.chase ||
      modalOpen() || fade.dir || !P.onGround || !UI.toast.hidden || STORY.toastQ.length) return;
  const state=atlasState(id), mail=voyageMail[id][state.chapter];
  if(!mail || state.read || state.signal || state.called || !F(mail[0]))return;
  state.signal=true;
  saveGame(); updateHud();
  toast(mail[1]+'  ·  Open Leads');
}
function atlasGate(id) {
  if (S.stamps.includes(id) || atlasState(id).ending != null) return false;
  atlasState(id).called = true;
  saveGame();
  openAtlas(id);
  return true;
}
function atlasTask(id) {
  if (!voyageBooks[id]) return '';
  const st = atlasState(id), book = voyageBooks[id];
  return st.ending != null ? book.choices[st.ending][1] :
    st.chapter === 4 ? 'Decide how the story ends.' : book.cases[st.chapter][0] + ' · ' + st.solved.length + '/4 leads';
}
function atlasLabel(id) {
  if (!voyageBooks[id]) return '';
  const st = atlasState(id);
  return '<button class="btn atlas-jump" id="aJournal"><span>' + esc(voyageBooks[id].title) + '</span>' +
    esc(atlasTask(id)) + '</button>';
}
function atlasPanel(id, html, focus) {
  const island = ISLANDS[id];
  const previous = document.activeElement?.dataset?.move;
  openModal('<div class="atlas" style="--hue:' + island.stampColor + '">' + html + '</div>', 'atlas-modal');
  const node = focus && $(focus) ? $(focus) : previous != null ? UI.modalBody.querySelector('[data-move="' + previous + '"]') : null;
  (node || UI.modalBody.querySelector('button:not(:disabled)'))?.focus({preventScroll:true});
  $('aClose').onclick = closeModal;
}
function atlasHeader(eyebrow, title) {
  return '<header><div><p class="eyebrow">'+esc(eyebrow)+'</p><h2>'+esc(title)+'</h2></div><button class="btn small" id="aClose">Back to island</button></header>';
}
function atlasIslandArt(id) {
  const cv = $('aArt'), c = cv.getContext('2d'), island = ISLANDS[id];
  c.scale(2,2); c.lineCap='round'; c.lineJoin='round';
  if (island.cardArt) island.cardArt(c,T,500,180);
  else { panelBg(c,500,180,['#7cc8ef','#3c9fd0']); c.translate(250,126); island.mapArt?.(c,T); }
}
function openAtlas(id, page, picked = [], feedback = '') {
  const book = voyageBooks[id], state = atlasState(id);
  const at = page ?? state.chapter, entry = book.cases[at], past = at < state.chapter;
  const note = !past && state.signal && voyageMail[id][at];
  if (!past && !state.read) { state.read=true; saveGame(); updateHud(); }
  const tabs = book.cases.map(([label],i) => '<button data-page="'+i+'" aria-label="'+esc(i<=state.chapter?label:'Chapter '+(i+1))+'" '+
    (i>state.chapter?'disabled':'')+' aria-pressed="'+(i===at)+'">'+ (i < state.chapter?'✓ ':'')+(i+1)+'</button>').join('');
  const header = atlasHeader(ISLANDS[id].name+'  /  '+book.title,entry?.[0] || (state.ending==null?'You have the last word':'What happened next'));
  const nav = '<nav><span>Chapters</span>'+tabs+(state.chapter===4?'<button data-page="4" aria-pressed="'+(at===4)+'">Ending</button>':'')+'</nav>';
  const art = '<button class="btn small post-link" id="postPage">Paper birds · '+postCount(id)+'/4</button><canvas width="1000" height="360" id="aArt"></canvas>';
  if (at === book.cases.length) {
    const choice = book.choices[state.ending];
    atlasPanel(id,header+'<div class="a-spread"><aside>'+art+nav+'</aside><section>'+
      (choice ? '<h3>'+esc(choice[0])+'</h3><p>'+esc(choice[1])+'</p><p class="a-status">'+esc(S.stamps.includes(id)?'Your story is in the Journal.':state.called ? book.home : 'Keep exploring the island. The story will remember what you decided.')+'</p>' :
        '<p>'+esc(book.cases[at-1][5])+'</p><p>Which ending should the island remember?</p>'+book.choices.map(([label],i)=>'<button class="a-lead" data-ending="'+i+'">'+esc(label)+'</button>').join('')) +
      '</section></div>');
    UI.modalBody.querySelectorAll('[data-ending]').forEach(b=>b.onclick=()=>{
      if (state.ending!=null) return;
      state.ending=Number(b.dataset.ending); saveGame(); updateHud(); STORY.goalT=0;
      sfx('fanfare'); openAtlas(id);
    });
  } else {
    const [,sceneText,sites,question,pair,outcome] = entry;
    const ready = past || state.solved.length===4;
    const found = sites.map(([kind,label,result],i) => {
      const done = past || state.solved.includes(i);
      return '<button class="a-lead" data-place="'+i+'" '+(done&&(!ready||past)?'disabled':'')+' aria-pressed="'+picked.includes(i)+'"><b>'+
        (done?'✓':i+1)+'</b><span>'+esc(done?result:label)+(!done?'<small>'+esc(state.moves[i].length?'Resume · '+state.moves[i].length+' moves':'Investigate')+'</small>':'')+'</span></button>';
    }).join('');
    const prompt = past?outcome:ready?question:state.called?'Finish the four chapters here. '+book.home:
      note?note[1]:'Follow the four leads in any order. Your work saves as you go.';
    atlasPanel(id,header+'<div class="a-spread"><aside>'+art+nav+'<p>'+esc(sceneText)+'</p><p class="a-status">'+esc(prompt)+'</p></aside>'+
      '<section>'+found+(ready && !past?'<footer><small role="status">'+esc(feedback||'Select two findings.')+'</small><button class="btn primary small" id="aProof" '+(picked.length===2?'':'disabled')+'>Make the case</button></footer>':'')+
      (past?'<button class="btn primary" id="aNext">'+(at+1===book.cases.length?'See the ending':'Next chapter')+'</button>':'')+'</section></div>');
    UI.modalBody.querySelectorAll('[data-place]').forEach(b=>b.onclick=()=>{
      const i=Number(b.dataset.place);
      if (!ready) { atlasRoom(id,i); return; }
      const next=picked.includes(i)?picked.filter(j=>j!==i):[...picked.slice(-1),i];
      openAtlas(id,at,next);
      UI.modalBody.querySelectorAll('[data-place]')[i].focus({preventScroll:true});
    });
    if ($('aNext')) $('aNext').onclick=()=>openAtlas(id,at+1);
    if ($('aProof')) $('aProof').onclick=()=>{
      const next=voyageNext(id,state,picked);
      if(next===state){
        const overlap=picked.some(i=>String(pair).includes(i+1));
        openAtlas(id,at,picked,overlap?'One fits. Replace the other.':'Neither proves it. Try another pair.');
        return;
      }
      S.voyages[id]=next; saveGame(); updateHud(); sfx('solve');
      openAtlas(id,at);
    };
  }
  atlasIslandArt(id);
  $('postPage').onclick=()=>postBook(id);
  UI.modalBody.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>openAtlas(id,Number(b.dataset.page)));
}

// Render the current rule set. Every interactive piece is a real button so touch,
// keyboard focus and the highlighted hint all use the same logical move number.
function atlasPlayfield(b,s,selection) {
  const {size:n,marks:m,kind:k}=b;
  function button(i,text,cls='',extra='',label=''){
    return '<button type="button" class="a-cell '+cls+'" data-move="'+i+'" '+extra+
      (label?' aria-label="'+esc(label)+'"':'')+'>'+text+'</button>';
  }
  if(k==='scraps'){
    const strips=Array.from({length:n},(_,i)=>b.message.slice(Math.round(i*b.message.length/n),Math.round((i+1)*b.message.length/n)));
    return '<div class="a-scraps">'+s.map((v,i)=>button(i,esc(strips[v]),selection===i?'chosen':'')).join('')+'</div>';
  }
  if(k==='pour')return '<div class="a-jugs">'+s.map((v,i)=>button(i,
    '<span>'+v+' / '+m[i]+'</span><i style="height:'+100*v/m[i]+'%"></i><b>Goal '+b.answer[i]+'</b>',
    selection===i?'chosen':'')).join('')+'</div>';
  if(k==='bridge'){
    const side=s[0]&1;
    return [0,1].map(j=>'<div class="a-bank"><h3>'+(j?'Far bank':'Near bank')+(side===j?' · Lantern':'')+'</h3>'+
      m.map((v,i)=>((s[0]>>(i+1))&1)===j?button(1<<i,v+' min',selection&(1<<i)?'chosen':'',side===j?'':'disabled'):'').join('')+'</div>').join('')+
      '<div class="a-cross"><span>'+s[1]+' / '+b.answer[0]+' min</span><button id="aCross" class="btn primary" '+(!selection?'disabled':'')+'>Cross '+(side?'←':'→')+'</button></div>';
  }
  if(k==='dial'){
    const rows=[];
    for(let i=0;i+n<=s.length;i+=n){
      const row=s.slice(i,i+n), [exact,near]=atlasPegs(b.answer,row);
      rows.push('<div>'+row.map(v=>LEAD_SIGNS[v]).join(' ')+'<small>'+exact+' exact · '+near+' misplaced</small></div>');
    }
    const now=s.slice(s.length-s.length%n);
    return '<div class="a-log">'+(rows.join('')||'Your guesses will appear here.')+'</div><div class="a-guess">'+Array.from({length:n},(_,i)=>LEAD_SIGNS[now[i]]||'·').join(' ')+'</div><div class="a-signs">'+LEAD_SIGNS.map((v,i)=>button(i,v)).join('')+'</div>';
  }
  const wet=k==='pipes'?atlasWater(s,n):null, lit=k==='lamps'?atlasLit(b,s):null;
  const colors=['#f4a785','#8ee0d7','#ffe181','#debefc','#93c6ff','#eb94c2','#a5d882'];
  const header=k==='weave'||k==='towers'||k==='totals', edges=k==='towers'?2:header?1:0;
  const rows=header?atlasLines(s,n):[], targets=k==='weave'?atlasLines(b.answer,n).map(atlasRuns):[];
  function marker(i,end) {
    if(k==='totals'){
      const count=rows[i].reduce((sum,v,j)=>sum+(v===1?m[i<n?i*n+j:j*n+i-n]:0),0);
      return '<span class="a-mark '+(count===m[n*n+i]?'a-ok':'')+'">'+count+'/'+m[n*n+i]+'</span>';
    }
    const label=k==='towers'?m[2*i+Number(end)]:targets[i];
    const ok=k==='weave'?atlasRuns(rows[i])===label:!rows[i].includes(0)&&atlasTops(end?rows[i].slice().reverse():rows[i])===label;
    return '<span class="a-mark '+(ok?'a-ok':'')+'">'+String(label).replaceAll(' ',i>=n?'<br>':' ')+'</span>';
  }
  let cells='';
  if(header)cells='<i></i>'+rows.slice(n).map((v,i)=>marker(n+i,false)).join('')+(edges===2?'<i></i>':'');
  for(let i=0;i<n*n;i++){
    let text='',extra='',cls='';
    if(i%n===0&&header)cells+=marker(Math.floor(i/n),false);
    if(k==='cargo'||k==='drift'){
      if(m[i]<0) cls='a-wall';
      else if(s[0]===i){text='◆';cls='a-me';}
      else if(k==='cargo'&&s.includes(i)){text='▣';cls=m[i]?'a-safe':'a-box';}
      else if(k==='cargo'&&m[i]===1)text='◎';
      else if(k==='drift'&&m[i]&&!(s[1]&m[i])){text='★';cls='a-star';}
      else if(k==='drift'&&i===b.answer[0]){text='⚑';cls='a-finish';}
      if(k==='cargo'&&m[i]===1)cls+=' a-ring';
      cells+='<span class="a-cell '+cls+'">'+text+'</span>';continue;
    }
    if(k==='leap'){
      text=s[i]?'●':'·';cls=selection===i?'chosen':s[i]?'a-water':'';
      if(i===m[0])cls+=' a-inlet';
    }
    if(k==='pairs'){
      text=['','☀','☾'][s[i]];
      if(m[i]){cls='a-wall';extra='disabled';}
      else cls=s[i]===1?'a-star':s[i]===2?'a-water':'';
    }
    if(k==='totals'){
      text=m[i];cls=s[i]===1?'a-safe':s[i]===2?'a-out':'';
    }
    if(k==='trail'){
      const num=m.indexOf(i);
      text=num>=0?num+1:'';
      const loc=s.indexOf(i);
      cls=loc===s.length-1?'a-me':loc>=0?'a-safe':num>=0?'a-star':'';
      if(loc>=0&&loc<s.length-1)text=LEAD_DIR[atlasAdjacent(i,n).indexOf(s[loc+1])];
    }
    if(k==='pipes'){
      cls=(wet.has(i)?'a-water':'')+(i===0?' a-inlet':'');
      text='<svg viewBox="0 0 40 40"><path stroke="currentColor" stroke-width="7" d="'+['M20 20V0','M20 20H40','M20 20V40','M20 20H0'].filter((_,j)=>s[i]&(1<<j)).join(' ')+'"/><circle cx="20" cy="20" r="6" fill="currentColor"/></svg>';
    }
    if(k==='press'){text=s[i]?'✦':'·';cls=s[i]?'a-star':''}
    if(k==='weave'){text=s[i]===2?'×':'';cls=s[i]===1?'a-ink':'';}
    if(k==='towers'){text=s[i]||'';if(m[n*4+i]){cls='a-fixed';extra='disabled';}}
    if(k==='lamps'){
      if(m[i]>=0){
        text=m[i];extra='disabled';
        const actual=atlasAdjacent(i,n).filter(j=>s[j]===1).length;
        cls=actual>m[i]?'a-wrong':actual===m[i]?'a-safe':'a-wall';
      } else {
        text=s[i]===1?'☀':s[i]===2?'×':'';
        cls=lit[i]>1&&s[i]===1?'a-wrong':lit[i]?'a-star':'';
      }
    }
    if(k==='sails'){
      text=s[i]===1?'⚑':s[i]===2?'×':String.fromCharCode(65+m[i]);
      cls=s[i]===1?(atlasDanger(i,s,b)?'a-wrong':'a-me'):'a-region';
      extra='style="--tile:'+colors[m[i]]+'"';
    }
    cells+=button(i,text,cls,extra,'Row '+(Math.floor(i/n)+1)+', column '+(i%n+1)+(k==='pipes'?'. Rotate':text!==''?' · '+text:''));
    if(i%n===n-1&&edges===2)cells+=marker(Math.floor(i/n),true);
  }
  if(edges===2)cells+='<i></i>'+rows.slice(n).map((v,i)=>marker(n+i,true)).join('')+'<i></i>';
  const walk=k==='drift'||k==='cargo';
  return '<div class="a-grid '+(walk?'walking':'')+'" style="--n:'+(n+edges)+'">'+cells+'</div>'+
    (walk?'<div class="a-arrows">'+LEAD_DIR.map((v,i)=>button(i,v)).join('')+'</div>':'');
}
function atlasSuggestion(b,state,history){
  const k=b.kind,n=b.size;
  if(k==='totals'||k==='pairs'||k==='weave'||k==='lamps'||k==='sails'||k==='towers'||k==='pipes'){
    return state.findIndex((v,i)=>v!==b.answer[i] && !(v===2 && !b.answer[i] && k!=='pipes' && k!=='towers' && k!=='pairs'));
  }
  if(k==='scraps'){
    const pos=state.findIndex((v,i)=>v!==i);
    return pos*b.size+state.indexOf(pos);
  }
  if(k==='dial')return b.answer[state.length%n];
  if(k==='press')return [...history,...b.route].find((a,_,all)=>all.filter(v=>v===a).length%2);
  let t=b.start;
  for(const i of b.route) {
    if(state.join()===t.join())return i;
    t=atlasMove(b,t,i);
  }
  return -1;
}
function atlasRoom(id,place) {
  const progress=atlasState(id), chapter=progress.chapter, book=voyageBooks[id];
  const [kind,title,finding]=book.cases[chapter][2][place];
  const b=atlasMake(kind,atlasSeed(id,chapter,place),chapter,finding), history=progress.moves[place];
  const walking=kind==='drift'||kind==='cargo', rules=LEAD_RULES[kind];
  let selection=null, hints=0, notice='';
  const current=()=>history.reduce((s,i)=>atlasMove(b,s,i),b.start);
  let state=current();
  function run(i){
    const next=atlasMove(b,state,i);
    if (state.join()===next.join()){
      notice=kind==='trail'?'Take an adjacent, unvisited square. Follow the number order.':'That move is blocked. Try another way.';
      refresh(); return;
    }
    history.push(i);state=next;selection=null;notice='';saveGame();
    if(atlasSolved(b,state)){
      progress.solved.push(place);progress.moves[place]=[];
      sfx('solve');updateHud();
      atlasPanel(id,atlasHeader(book.title,'A new finding')+'<div class="a-spread"><aside>'+ '<canvas width="1000" height="360" id="aArt"></canvas></aside><section><p class="eyebrow">'+esc(title)+'</p><h3>'+esc(finding)+'</h3><button class="btn primary" id="aContinue">'+(progress.solved.length===4?'Compare the evidence':'Other leads')+'</button></section></div>','aContinue');
      atlasIslandArt(id);$('aContinue').onclick=()=>openAtlas(id);return;
    }
    if(kind==='bridge'&&state[1]>=b.answer[0]) notice='Out of time. Undo or reset this crossing.';
    sfx('tick');refresh();
  }
  function choose(i){
    if(kind==='scraps'){
      if(selection==null||selection===i){selection=selection===i?null:i;refresh();return;}
      run(selection*b.size+i);
    } else if(kind==='leap'){
      if(state[i]){selection=selection===i?null:i;refresh();return;}
      if(selection==null){notice='Pick a piece first.';refresh();return;}
      const d=atlasAdjacent(selection,b.size).findIndex((mid,dir)=>mid>=0&&atlasAdjacent(mid,b.size)[dir]===i);
      if(d<0){notice='Jump exactly two squares.';refresh();return;}
      run(4*selection+d);
    } else if(kind==='pour'){
      if(selection===null||i===selection){selection=selection===i?null:i;refresh();return;}
      const source=selection;selection=null;run(source*3+i);
    } else if(kind==='bridge'){
      const attempt=selection^i;
      if(attempt.toString(2).split('1').length<=3)selection=attempt;
      refresh();
    } else run(i);
  }
  function refresh(){
    const guide=hints>1?atlasSuggestion(b,state,history):null;
    let tip=hints?rules[1]:'';
    let highlight=guide;
    if(guide!=null){
      if(guide<0)tip='Another route may work. Undo until a gold hint appears, or reset this board for a guided route.';
      else if(kind==='scraps'||kind==='leap'){
        const from=kind==='leap'?Math.floor(guide/4):Math.floor(guide/b.size);
        const to=kind==='leap'?atlasAdjacent(atlasAdjacent(from,b.size)[guide%4],b.size)[guide%4]:guide%b.size;
        highlight=selection===from?to:selection==null?from:selection;
        tip=kind==='leap'?'Jump from the marked piece in this direction '+LEAD_DIR[guide%4]+'.':'Swap strips '+(from+1)+' and '+(to+1)+'.';
      }
      else if(kind==='pour'){
        const from=Math.floor(guide/3);highlight=selection===from?guide%3:selection==null?from:selection;
        tip='Pour from vessel '+(from+1)+' into vessel '+(guide%3+1)+'.';
      } else if(kind==='bridge'){
        const left=guide^(selection||0);highlight=left&-left;
        tip='Take '+b.marks.filter((_,j)=>guide&(1<<j)).join(' and ')+' min across.';
      } else tip='The outlined move follows one solution. '+(kind==='dial'?'Next symbol: '+LEAD_SIGNS[guide]:'');
    }
    const focus=document.activeElement?.id, scroll=$('aBoard')?UI.modalBody.scrollTop:0;
    const head=atlasHeader(book.cases[chapter][0]+'  /  Lead '+(place+1),title);
    atlasPanel(id,head+'<div class="a-spread a-play"><section class="a-board" id="aBoard">'+atlasPlayfield(b,state,selection)+'</section>'+
      '<aside><p>'+esc(rules[0])+'</p><div class="a-controls"><button class="btn small" id="aUndo" '+(history.length?'':'disabled')+'>Undo</button><button class="btn small" id="aReset">Reset</button><button class="btn small" id="aHint">'+['Hint','Show a move','Hide help'][hints]+'</button></div>'+
      '<p class="a-status" role="status">'+esc(notice||tip||'Moves save automatically. You can leave and come back.')+'</p><button class="btn primary small" id="aLeads">All leads</button></aside></div>',focus);
    UI.modalBody.scrollTop=scroll;
    $('aBoard').querySelectorAll('[data-move]').forEach(el=>{
      const i=Number(el.dataset.move);
      el.onclick=()=>choose(i);
      el.classList.toggle('suggest',i===highlight);
    });
    if($('aCross'))$('aCross').onclick=()=>run(selection);
    if(kind==='dial') {const log=$('aBoard').querySelector('.a-log');log.scrollTop=log.scrollHeight;}
    UI.modalBody.querySelector('.atlas').onkeydown=e=>{
      const i=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(e.code);
      if(i<0)return;
      if(walking){e.preventDefault();run(i);}
      else if(e.target.closest('.a-grid')){
        e.preventDefault();let j=Number(e.target.dataset.move);
        do{j=atlasAdjacent(j,b.size)[i];}while(j>=0&&$('aBoard').querySelector('[data-move="'+j+'"]')?.disabled);
        $('aBoard').querySelector('[data-move="'+j+'"]')?.focus();
      }
    };
    $('aUndo').onclick=()=>{history.pop();selection=null;state=current();notice='';saveGame();refresh();};
    $('aHint').onclick=()=>{hints=(hints+1)%3;notice='';refresh();};
    $('aReset').onclick=()=>{history.length=0;selection=null;state=b.start;notice='';saveGame();refresh();};
    $('aLeads').onclick=()=>openAtlas(id);
  }
  refresh();
  $('aBoard').querySelector('button:not(:disabled)')?.focus({preventScroll:true});
}
