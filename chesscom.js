/* Chess.com-style look and review. Load last, just before </body>. */
(()=>{
const css=document.createElement('style');
css.textContent=`
body,#panel{background:#302e2b}body{font-family:"Segoe UI",system-ui,sans-serif}#side{background:#262522}
b,strong,.pbar b{font-weight:700!important}
.col{width:min(100%,calc(100vh - 140px),760px)}
.bwrap{position:relative}
.pbar{height:52px}.pbar .av{border-radius:3px;width:40px;height:40px}
.pname{display:flex;flex-direction:column;line-height:1.2;min-width:0}.pname>div{display:flex;gap:6px;align-items:center}
.caps{min-height:18px;font-size:15px;color:#bbb8b2;letter-spacing:-3px}.caps small{letter-spacing:0;margin-left:7px}
#board .square-55d63.lm-from,#board .square-55d63.lm-to{box-shadow:inset 0 0 0 100px rgba(155,199,0,.41)!important}
#board .notation-322f9{font-weight:700;font-size:clamp(11px,1.8vw,18px)}
#board .bdg{display:none!important}
#ovl{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:5;overflow:visible}
#evbar{position:absolute;right:calc(100% + 10px);top:0;bottom:0;width:22px;background:#403d39;border-radius:3px;overflow:hidden;display:none}
#evbar i{position:absolute;left:0;right:0;bottom:0;background:#fff;transition:height .4s}
#evbar.flip i{bottom:auto;top:0}
#evbar span{position:absolute;left:0;right:0;bottom:4px;text-align:center;font:700 10px system-ui;color:#333}
body.rv #evbar{display:block}
body.rv #panel{background:#262522;padding:0 14px 14px}
body.rv .app{grid-template-columns:150px minmax(0,1fr) 430px}
body.rv #panel .pcard h4{display:none}
#rvTitle{text-align:center;font-weight:700;font-size:18px}
.coach{display:flex;gap:10px;align-items:flex-start}.bubble{flex:1;background:#fff;color:#312e2b;border-radius:10px;padding:12px;min-height:84px}
.bubble #rvNote{color:#312e2b}.bubble .chip{color:#fff}
.bhead{display:flex;justify-content:space-between;gap:8px;font-weight:700;font-size:15px}
.chip{background:#262522;color:#fff;border-radius:3px;padding:1px 8px;white-space:nowrap}
.ic{display:inline-grid;place-items:center;width:19px;height:19px;border-radius:50%;color:#fff;font:900 11px system-ui;margin-right:5px;vertical-align:middle;flex:none}
.duo{display:grid;grid-template-columns:1fr 1fr;gap:8px}.duo button{padding:12px}
body.rv #moves{grid-template-columns:34px 1fr 1fr;max-height:36vh;gap:1px 6px;font-weight:700}
#moves span{display:flex;align-items:center;min-height:28px;cursor:pointer}
#graph{width:100%;height:80px;background:#403d39;border-radius:4px;display:none;cursor:pointer}
#nav{display:none;grid-template-columns:repeat(5,1fr);gap:6px}#nav button{font-size:18px;padding:12px 0}
body.rv #graph{display:block}body.rv #nav{display:grid}
#rvPrev,#rvNext{display:none}
#moves i.ic{color:#fff;font-size:11px}
body.rv #panel{padding:12px 14px}body.rv #rv{padding-top:0}body.rv #moves{max-height:30vh}
body.rv .col{width:min(100%,calc(100vh - 170px),760px)}
body.rv main{justify-content:flex-end;padding:12px 24px}
#nav svg{width:18px;height:18px;fill:currentColor;vertical-align:middle}
@media(max-width:1000px){body.rv .app{grid-template-columns:1fr}body.rv .col{width:min(100%,88vw)}}`;
document.head.appendChild(css);
/* site-wide polish */
const polish=document.createElement('style');
polish.textContent=`
#side{border:0;padding:16px 10px}.logo{font-weight:700}
.nv{font-size:14px;font-weight:600;padding:11px 12px;border-radius:6px}
body:not(.rv) #panel{background:#262522;padding:14px}
.pcard{border-bottom-color:#3c3a37}
button{cursor:pointer}
.go,.sec,.btn,.ddb,.nv,.tile,.effect-choice,.tabs button{border-radius:6px;transition:background .18s,filter .18s,border-color .18s,color .18s,transform .12s!important}
.sec,.btn,.ddb{background:#3c3a37;border:0;font-weight:600}.sec:hover,.btn:hover,.ddb:hover{background:#4b4845}
.go{background:#81b64c;font-weight:700;font-size:15px;box-shadow:0 3px 0 #5d8a35!important}
.go:active{transform:translateY(2px)!important;box-shadow:0 1px 0 #5d8a35!important}
.sec:active,.btn:active,.nv:active,.tile:active{transform:scale(.97)!important}
button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid #81b64c;outline-offset:2px}
#botRow .dd{min-width:0}
.modal.open{animation:fade .2s ease!important}.modal.open .card{animation:rise .24s ease-out!important}
.card{border:0;border-radius:12px;background:#262522}
.card input,.card select,#chatInput{border-radius:6px;border-color:#48453f}
.tile,.effect-choice{background:#34322f;border:2px solid transparent}.tile.on,.effect-choice.on{border-color:#81b64c}
.chat-messages,.chat-message{border:0;border-radius:8px}
.bubble,#graph,#evbar{border-radius:8px}
#moves{scroll-behavior:smooth;scrollbar-width:thin;scrollbar-color:#55524d transparent}
#moves span{border-radius:4px;transition:background .15s}
#ovl>*{animation:fade .2s ease}
*{scrollbar-width:thin;scrollbar-color:#55524d transparent}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`;
document.head.appendChild(polish);

/* undo the brown board the earlier version saved */
if(S.pal==='Chess.com Brown'){ S.pal='Classic Green'; save(); applyLook(); }

const bd=$id('board'), wrap=document.createElement('div');
wrap.className='bwrap'; bd.before(wrap); wrap.append(bd);
wrap.insertAdjacentHTML('beforeend','<svg id="ovl" viewBox="0 0 800 800"></svg><div id="evbar"><i></i><span></span></div>');
['t','b'].forEach(p=>{
 const n=$id(p+'n'), box=document.createElement('div'), row=document.createElement('div');
 box.className='pname'; n.parentNode.insertBefore(box,$id(p+'f'));
 row.append(n,$id(p+'e'),$id(p+'f')); box.append(row);
 box.insertAdjacentHTML('beforeend','<div class="caps" id="'+p+'c"></div>');
});

CL.book=['Book','#d5a47d','\u{1F4D6}'];
const TIP={brilliant:'A strong sacrifice that works.',great:'The only move that keeps your position this good.',best:'This is the engine\u2019s top choice.',excellent:'Almost as good as the best move.',good:'A sound move, though there was something a bit better.',book:'A standard opening move.',tricky:'Sound, and hard to answer correctly.',inaccuracy:'This gives away a little of your position.',mistake:'This gives your opponent a real chance.',blunder:'This loses material or badly worsens your position.'};
const BOOK={'Caro-Kann Defense':'e4 c6 d4 d5 Nc3 dxe4 Nxe4','Caro-Kann Defense: Two Knights':'e4 c6 Nc3 d5 Nf3','Italian Game':'e4 e5 Nf3 Nc6 Bc4 Bc5','Ruy Lopez':'e4 e5 Nf3 Nc6 Bb5 a6','Sicilian Defense':'e4 c5 Nf3 d6 d4 cxd4 Nxd4','French Defense':'e4 e6 d4 d5 Nc3','Scandinavian Defense':'e4 d5 exd5 Qxd5 Nc3','Queen\u2019s Gambit':'d4 d5 c4 e6 Nc3 Nf6','King\u2019s Indian Defense':'d4 Nf6 c4 g6 Nc3 Bg7','English Opening':'c4 e5 Nc3 Nf6','R\u00e9ti Opening':'Nf3 d5 g3'};
let opening='';
const san=s=>s.replace(/^[KQRBN]/,c=>({K:'\u265A',Q:'\u265B',R:'\u265C',B:'\u265D',N:'\u265E'}[c]));
const icon=c=>'<i class="ic" style="background:'+CL[c][1]+'">'+(CL[c][2]||(c==='good'?'\u2713':'\u{1F44D}'))+'</i>';
const done=()=>review&&!!cls[0];
const whiteCp=i=>ev[i].info[1].cp*(i%2?-1:1);
const evText=i=>{ const v=whiteCp(i); return Math.abs(v)>9000?'Mate':(v>0?'+':'')+(v/100).toFixed(2); };

drawMoves=()=>{
 const sp=i=>moves[i]===undefined?'<span></span>':'<span data-i="'+i+'" class="'+(review&&rvI===i+1?'cur':'')+'"'+(cls[i]&&['brilliant','great','mistake','blunder','inaccuracy','tricky'].includes(cls[i])?' style="color:'+CL[cls[i]][1]+'"':'')+'>'+(cls[i]?icon(cls[i]):'')+san(moves[i])+'</span>';
 let h=''; for(let i=0;i<moves.length;i+=2) h+='<i>'+(i/2+1)+'.</i>'+sp(i)+sp(i+1);
 $id('moves').innerHTML=h;
 const cur=$id('moves').querySelector('.cur');
 if(cur) $id('moves').scrollTop=cur.offsetTop-$id('moves').offsetTop-80; else if(!review) $id('moves').scrollTop=1e6;
};

const rv=$id('rv');
rv.insertAdjacentHTML('afterbegin','<div id="rvTitle">\u2605 Game Review</div>');
const note=$id('rvNote'), coach=document.createElement('div');
coach.className='coach'; coach.innerHTML='<div class="bubble"></div>';
note.before(coach); coach.lastChild.append(note);
coach.insertAdjacentHTML('afterend','<div class="duo"><button class="sec" id="explain">\u{1F4A1} Explain</button><button class="go" id="next">\u2192 Next</button></div>');
const det=document.createElement('details'); det.innerHTML='<summary>Accuracy and move counts</summary>';
rv.append(det); det.append($id('rvSum'));
const NAV=[['First','M5 5h3v14H5zM19 5v14L9 12z'],['Previous','M17 5v14L7 12z'],['Play','M8 5v14l11-7z'],['Next','M7 5v14l10-7z'],['Last','M5 5v14l10-7zM16 5h3v14h-3z']];
$id('moves').insertAdjacentHTML('afterend','<svg id="graph" viewBox="0 0 400 80" preserveAspectRatio="none"></svg><div id="nav">'+NAV.map(([name,d],i)=>'<button class="sec" data-n="'+i+'" aria-label="'+name+'"><svg viewBox="0 0 24 24"><path d="'+d+'"/></svg></button>').join('')+'</div>');

let timer=null;
const stop=()=>{ clearInterval(timer); timer=null; };
$id('nav').onclick=e=>{
 const n=e.target.closest('[data-n]')?.dataset.n; if(n===undefined||!review) return;
 if(n==='2'){ if(timer) return stop(); if(rvI>=moves.length) viewPly(0); timer=setInterval(()=>{ if(!review||rvI>=moves.length) return stop(); viewPly(rvI+1); },900); return; }
 stop(); viewPly([0,rvI-1,0,rvI+1,moves.length][n]);
};
$id('next').onclick=()=>viewPly(rvI+1);
$id('explain').onclick=()=>{
 const c=cls[rvI-1]; if(!c||!done()) return;
 note.insertAdjacentHTML('beforeend','<div>'+TIP[c]+(bestSan[rvI-1]&&c!=='book'?' The engine preferred '+san(bestSan[rvI-1])+'.':'')+'</div>');
 $id('explain').disabled=true;
};
$id('graph').onclick=e=>{ if(!done()) return; const r=$id('graph').getBoundingClientRect(); viewPly(Math.round((e.clientX-r.left)/r.width*moves.length)); };

const xy=sq=>{ let f=sq.charCodeAt(0)-97, r=8-+sq[1]; if(board.orientation()==='black'){ f=7-f; r=7-r; } return [f*100+50,r*100+50]; };
const badge=(sq,color,text)=>{ const [x,y]=xy(sq), bx=Math.min(x+40,778), by=Math.max(y-40,22);
 return '<circle cx="'+bx+'" cy="'+by+'" r="22" fill="'+color+'"/><text x="'+bx+'" y="'+(by+9)+'" text-anchor="middle" font-size="25" font-weight="900" fill="#fff">'+text+'</text>'; };
function arrow(m,col='#ffaa00'){
 const [x1,y1]=xy(m.slice(0,2)), [x2,y2]=xy(m.slice(2,4)), dx=x2-x1, dy=y2-y1;
 const knight=Math.abs(dx*dy)===20000;
 const corner=knight?(Math.abs(dx)>Math.abs(dy)?[x2,y1]:[x1,y2]):null;
 const [px,py]=corner||[x1,y1], len=Math.hypot(x2-px,y2-py), ux=(x2-px)/len, uy=(y2-py)/len;
 const bx=x2-ux*40, by=y2-uy*40;
 return '<g opacity=".8" fill="'+col+'"><path d="M'+x1+' '+y1+(corner?' L'+corner.join(' '):'')+' L'+bx+' '+by+'" fill="none" stroke="'+col+'" stroke-width="22"/><path d="M'+x2+' '+y2+' L'+(bx-uy*27)+' '+(by+ux*27)+' L'+(bx+uy*27)+' '+(by-ux*27)+'Z"/></g>';
}

function captured(n){
 const g=new Chess(), got={w:[],b:[]}, val={p:1,n:3,b:3,r:5,q:9}, sym={p:'\u265F',n:'\u265E',b:'\u265D',r:'\u265C',q:'\u265B'};
 for(let i=0;i<n;i++){ const m=g.move(moves[i]); if(m&&m.captured) got[m.color].push(m.captured); }
 const total=c=>got[c].reduce((a,p)=>a+val[p],0), diff=total('w')-total('b');
 const bottom=(!online&&!bot)?'w':board.orientation()==='white'?'w':'b';
 [['b',bottom],['t',bottom==='w'?'b':'w']].forEach(([p,c])=>{
  const lead=c==='w'?diff:-diff;
  $id(p+'c').innerHTML=got[c].sort((a,b)=>val[a]-val[b]).map(x=>sym[x]).join('')+(lead>0?'<small>+'+lead+'</small>':'');
 });
}

let wasRv=false;
function paint(){
 if(review!==wasRv){ wasRv=review; if(!review) stop(); setTimeout(()=>{ board.resize(); updateStatus(); if(review) viewPly(rvI); },0); }
 const n=review?rvI:moves.length, ok=done();
 captured(n); tools();
 let svg='';
 const g=new Chess(); let last=null; for(let i=0;i<n;i++) last=g.move(moves[i]);
 if(ok){
  if(ev[n].best) svg+=arrow(ev[n].best);
  if(last&&cls[n-1]) svg+=badge(last.to,CL[cls[n-1]][1],CL[cls[n-1]][2]||'\u2713');
 }
 if(n===moves.length&&g.in_checkmate()){
  const b=g.board(); b.forEach((row,r)=>row.forEach((p,f)=>{ if(p&&p.type==='k') svg+=badge('abcdefgh'[f]+(8-r),p.color===g.turn()?'#e02828':'#81b64c',p.color===g.turn()?'#':'\u265B'); }));
 }
 if(hint&&hint.n===moves.length&&!review) svg+=arrow(hint.m,'#81b64c');
 autosave(); details();
 $id('ovl').innerHTML=svg;
 const bar=$id('evbar'); bar.classList.toggle('flip',board.orientation()==='black');
 const v=ok?whiteCp(n):0;
 bar.firstChild.style.height=(g.in_checkmate()?(g.turn()==='b'?100:0):wp(v))+'%';
 bar.lastChild.textContent=ok?(g.in_checkmate()?(g.turn()==='b'?'1-0':'0-1'):(Math.abs(v)>9000?'M':Math.abs(v/100).toFixed(1))):'';
 if(!ok){ $id('graph').innerHTML=''; return; }
 const N=Math.max(1,moves.length), pt=i=>[i/N*400,80-wp(whiteCp(i))*.8];
 const pts=Array.from({length:moves.length+1},(_,i)=>pt(i));
 $id('graph').innerHTML='<path fill="#fff" d="M0 80 L'+pts.map(p=>p.join(' ')).join(' L')+' L400 80Z"/><path stroke="#888" d="M0 40H400"/><path stroke="#d5a47d" stroke-width="2" d="M'+pt(n)[0]+' 0V80"/>'+cls.map((c,i)=>['brilliant','great','mistake','blunder','inaccuracy'].includes(c)?'<circle cx="'+pts[i+1][0]+'" cy="'+pts[i+1][1]+'" r="3" fill="'+CL[c][1]+'"/>':'').join('');
}

const view0=viewPly;
viewPly=i=>{
 view0(i); $id('explain').disabled=false;
 const n=rvI, c=cls[n-1];
 if(done()){
  let head=n?(c?icon(c)+san(moves[n-1])+' is '+(c==='book'?'a book move':c==='best'?'best':c==='good'?'good':(/^[aeiou]/i.test(c)?'an ':'a ')+CL[c][0].toLowerCase()+(c==='great'||c==='brilliant'||c==='tricky'||c==='excellent'?' move':'')):san(moves[n-1])):'Starting position';
  note.innerHTML='<div class="bhead"><span>'+head+'</span><span class="chip">'+evText(n)+'</span></div>'+(c==='book'&&opening?'<div>'+opening+'</div>':bestSan[n-1]?'<div>Best was '+san(bestSan[n-1])+'</div>':'');
 }
 paint();
};
const status1=updateStatus; updateStatus=()=>{ status1(); paint(); };
const review1=startReview;
startReview=async()=>{
 opening=''; await review1(); if(!done()) return;
 let count=0;
 for(const [name,line] of Object.entries(BOOK)){
  const l=line.split(' '); let k=0; while(k<l.length&&moves[k]===l[k]) k++;
  if(k>=2&&k>count){ count=k; opening=name; }
 }
 const keys=Object.keys(CL), rows=$id('rvSum').querySelectorAll('tr');
 const bump=(k,s,d)=>{ const td=rows[keys.indexOf(k)+2]?.children[s+1]; if(td) td.textContent=+td.textContent+d; };
 for(let i=0;i<count;i++){ if(!['best','excellent','good'].includes(cls[i])) continue; bump(cls[i],i%2,-1); bump('book',i%2,1); cls[i]='book'; }
 viewPly(0);
};
/* right-click arrows drawn like the analysis arrows */
const notes=$id('boardAnnotations');
const restyle=()=>notes.querySelectorAll(':scope > path[marker-end]').forEach(p=>{
 const [x1,y1,x2,y2]=p.getAttribute('d').match(/-?[\d.]+/g).map(Number);
 const u=bd.getBoundingClientRect().width/800, t=document.createElement('template');
 const at=(x,y)=>[x/u,y/u];
 const [a,b]=at(x1,y1), [c,d]=at(x2,y2), dx=c-a, dy=d-b;
 const knight=Math.abs(Math.abs(dx*dy)-20000)<500;
 const corner=knight?(Math.abs(dx)>Math.abs(dy)?[c,b]:[a,d]):null;
 const [px,py]=corner||[a,b], len=Math.hypot(c-px,d-py), ux=(c-px)/len, uy=(d-py)/len;
 const bx=c-ux*40, by=d-uy*40;
 t.innerHTML='<svg><g transform="scale('+u+')" opacity=".8" fill="#ffaa00"><path d="M'+a+' '+b+(corner?' L'+corner.join(' '):'')+' L'+bx+' '+by+'" fill="none" stroke="#ffaa00" stroke-width="22"/><path d="M'+c+' '+d+' L'+(bx-uy*27)+' '+(by+ux*27)+' L'+(bx+uy*27)+' '+(by-ux*27)+'Z"/></g></svg>';
 p.replaceWith(t.content.firstChild.firstChild);
});
if(notes){ new MutationObserver(restyle).observe(notes,{childList:true}); restyle(); }
addEventListener('resize',paint);
board.resize(); updateStatus();

/* game tools: flip, undo, copy PGN, choose bot colour */
polish.textContent+=`.col{display:flex;flex-direction:column}.col.flipped>.pbar:last-child{order:0}.col.flipped>.bwrap{order:1}.col.flipped>.pbar:first-child{order:2}
.tools{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.tools .sec{padding:9px 6px;font-size:13px}
#botRow{flex-wrap:wrap}#botRow .dd{min-width:110px}`;
$id('game').insertAdjacentHTML('beforeend','<div class="tools"><button class="sec" id="flipB">Flip board</button><button class="sec" id="undoB">Undo move</button><button class="sec" id="pgnB">Copy PGN</button></div>');
function tools(){
 const fixed=!online&&!bot, col=document.querySelector('.col');
 col.classList.toggle('flipped',fixed&&board.orientation()==='black');
 $id('flipB').classList.toggle('hide',!fixed||review);
 $id('undoB').classList.toggle('hide',!!online||review||moves.length<(bot?2:1)||botBusy);
 $id('pgnB').classList.toggle('hide',!moves.length);
}
$id('flipB').onclick=()=>{ board.flip(); updateStatus(); };
$id('undoB').onclick=()=>{
 if(online||review||botBusy||!moves.length) return;
 game.undo(); moves.pop();
 if(bot&&game.turn()!==bot.me&&moves.length){ game.undo(); moves.pop(); }
 ended=false; endText=''; queuedPremove=null; sel=null; clearPremoveDisplay(); clearDots(); cls=[];
 $id('endM').classList.remove('open'); $id('rvBtn').classList.add('hide');
 board.position(game.fen()); updateStatus();
};
$id('pgnB').onclick=async e=>{
 const g=new Chess(); moves.forEach(m=>g.move(m)); const text=g.pgn({max_width:80}), btn=e.currentTarget;
 try{ await navigator.clipboard.writeText(text); btn.textContent='Copied'; setTimeout(()=>btn.textContent='Copy PGN',1400); }
 catch(err){ prompt('Copy this PGN',text); }
};
const colSel=document.createElement('div'); colSel.id='botCol'; $id('botGo').before(colSel); dd(colSel,['Random colour','Play White','Play Black'],0);
$id('botGo').onclick=()=>{
 if(online||unsubQ) return; const b=BOTS[$id('botSel').value]; newLocal();
 const pick=+colSel.value, me_=pick===1?'w':pick===2?'b':(Math.random()<.5?'w':'b');
 bot={n:b[0]+' (bot)',e:b[1],skill:b[2],depth:b[3],me:me_,c:me_==='w'?'b':'w'};
 board.orientation(me_==='w'?'white':'black'); updateStatus(); if(bot.c==='w') botMove();
};

/* more features: promotion choice, hint, shortcuts, bot record, boards, autosave */
let hint=null, promo='q';
Object.assign(palettes,{'Blue Slate':{dark:'#4b7399',light:'#eae9d2'},'Purple':{dark:'#8476ba',light:'#efefef'},'Gray':{dark:'#8b8b8b',light:'#e2e2e2'},'Rose':{dark:'#c2776f',light:'#f2dcd2'},'Midnight':{dark:'#3e5470',light:'#8ea3bd'},'Mint':{dark:'#5fa88a',light:'#d6eadf'}});
polish.textContent+=`.tools #promoSel{grid-column:span 2}.rec{font-size:12px;color:#8f8b83}`;
$id('pgnB').parentNode.insertAdjacentHTML('beforeend','<button class="sec" id="hintB">Hint</button><div id="promoSel"></div>');
dd($id('promoSel'),['Promote to Queen','Promote to Rook','Promote to Bishop','Promote to Knight'],0,v=>{ promo='qrbn'[v]; });
const gm=game.move.bind(game);
game.move=(m,o)=>{
 if(m&&typeof m==='object'&&m.promotion==='q'&&promo!=='q'){ const mine=online?online.color:bot?bot.me:null; if(!mine||mine===game.turn()) m={...m,promotion:promo}; }
 return gm(m,o);
};
const tools0=tools;
tools=()=>{ tools0(); $id('hintB').classList.toggle('hide',!!online||review||botBusy||ended||game.game_over()||(bot&&game.turn()!==bot.me)); };
$id('hintB').onclick=async e=>{
 if(online||review||botBusy||game.game_over()) return;
 const n=moves.length, btn=e.currentTarget; btn.textContent='Thinking\u2026';
 const r=await ask(game.fen(),{depth:12}); btn.textContent='Hint';
 if(r&&r.best&&moves.length===n){ hint={m:r.best,n}; paint(); }
};
addEventListener('keydown',e=>{
 if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey) return;
 if(e.key==='Escape') document.querySelectorAll('.modal.open').forEach(m=>m.classList.remove('open'));
 const k={f:'flipB',u:'undoB',h:'hintB',c:'pgnB'}[e.key.toLowerCase()], b=k&&$id(k);
 if(b&&!b.classList.contains('hide')) b.click();
});
const REC='chessBotRecord', rec=()=>{ try{ return JSON.parse(localStorage.getItem(REC))||{w:0,l:0,d:0}; }catch(e){ return {w:0,l:0,d:0}; } };
$id('botRow').insertAdjacentHTML('afterend','<div class="rec" id="rec"></div>');
const showRec=()=>{ const r=rec(); $id('rec').textContent=(r.w+r.l+r.d)?'Record vs bots: '+r.w+'W \u00b7 '+r.l+'L \u00b7 '+r.d+'D':''; };
showRec();
const end2=showEnd;
showEnd=(t,s,win)=>{
 if(bot&&!online){ const r=rec(); r[win?'w':t==='You lost'?'l':'d']++; try{ localStorage.setItem(REC,JSON.stringify(r)); }catch(e){} showRec(); }
 end2(t,s,win);
};
function autosave(){
 if(online||review) return;
 try{
  if(!ended&&moves.length&&!game.game_over()) localStorage.setItem('chessSave',JSON.stringify({moves,bot,o:board.orientation()}));
  else localStorage.removeItem('chessSave');
 }catch(e){}
}
try{
 const sv=JSON.parse(localStorage.getItem('chessSave')||'null');
 if(sv&&sv.moves&&sv.moves.length){
  game.reset(); sv.moves.forEach(m=>{ if(!game.move(m)) throw 0; });
  moves=sv.moves; bot=sv.bot||null; board.orientation(sv.o||'white'); board.position(game.fen());
  if(bot&&game.turn()===bot.c) setTimeout(botMove,300);
 }
}catch(e){ game.reset(); moves=[]; bot=null; board.position('start'); }

/* real flag images (Windows has no flag emoji) */
polish.textContent+=`.country-flag img{display:block;height:14px;width:auto;border-radius:2px;box-shadow:0 0 0 1px rgba(0,0,0,.25)}
#countryFlagPreview img{height:20px}.country-flag{font-size:12px;color:#a7a39d}
#openLine{font-size:12px;color:#a7a39d;display:flex;justify-content:space-between;gap:8px}#openLine:empty{display:none}`;
flagEmoji=()=>'';
setCountryFlag=(el,code)=>{
 if(!el) return;
 const v=String(code||'').toUpperCase();
 el.replaceChildren(); el.title=v?countryName(v):'';
 el.setAttribute('aria-label',v?countryName(v)+' flag':'No country selected');
 if(!/^[A-Z]{2}$/.test(v)) return;
 const img=new Image(), c=v.toLowerCase();
 img.alt=''; img.src='https://flagcdn.com/w40/'+c+'.png'; img.srcset='https://flagcdn.com/w80/'+c+'.png 2x';
 img.onerror=()=>{ el.replaceChildren(); el.textContent=v; };
 el.appendChild(img);
};
if(typeof drawAcct==='function') drawAcct();

/* opening name and move count above the move list */
$id('moves').insertAdjacentHTML('beforebegin','<div id="openLine"></div>');
function details(){
 const n=review?rvI:moves.length; let name='', best=0;
 for(const [k,line] of Object.entries(BOOK)){
  const l=line.split(' '); let i=0; while(i<l.length&&i<n&&moves[i]===l[i]) i++;
  if(i>=2&&i>best){ best=i; name=k; }
 }
 const turn=Math.floor(n/2)+1;
 $id('openLine').innerHTML=moves.length?'<span>'+(name||'')+'</span><span>'+n+' / '+moves.length+' moves</span>':'';
}
board.resize(); updateStatus();
})();
