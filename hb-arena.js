/* 字兽 Speed Arena: 60 seconds, combos, a personal best, and a grown-up to beat */
(function(){
'use strict';
const H=window.HB, A=window.HBART; if(!H) return;
const {esc,shuffle}=H, SECS=60, STEP=3, MAXX=5;
const D=()=>{const S=H.S; S.arena=S.arena||{best:{},gu:{},runs:0,day:null,n:0}; return S.arena;};
const lv=()=>H.S.level||1;
const bolt='<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="26" r="19" fill="#ffd23f" stroke="#17123a" stroke-width="3"/><path d="M20 2h8v5h-8z" fill="#fff" stroke="#17123a" stroke-width="2.500"/><path d="M27 12 15 28h8l-2 12 13-17h-8z" fill="#7a4cc2" stroke="#17123a" stroke-width="2" stroke-linejoin="round"/></svg>';
window.HB_ARENACARD=()=>{const b=D().best[lv()]||0;return `<button class="arcard" onclick="G.go('arena')">${bolt}<div><b>Speed Arena</b><span>60 seconds. How high can you go?</span></div><em>${b?`Best<br>${b}`:'New!'}</em></button>`;};

/* short questions only, so that speed comes from knowing the answer */
function pool(){ const P=H.qPools(lv()), seen=new Set();
  return [...P[0],...P[1],...P[2]].filter(q=>{ if(seen.has(q.id)||q.say) return false; seen.add(q.id); return q.t!=='jz'&&q.q.length<=24&&q.o.every(o=>o.length<=26); }); }
function rArena(){ const x=H.ctx; if(x.ph==='play') return rPlay(); if(x.ph==='end') return rEnd(); if(x.ph==='count') return;
  const d=D(), b=d.best[lv()]||0, g=d.gu[lv()]||0, lead=H.S.lead&&H.S.team[H.S.lead]?H.S.lead:H.S.starter;
  H.$('#app').innerHTML=`<div class="arwrap"><div class="row between"><button class="btn small light" onclick="G.go('camp')">‹ Camp</button><b>Speed Arena</b><span></span></div>
  <div class="spd center"><div class="buddy bob">${A.beastSVG(lead,H.BY[lead].el,H.stageOf(lead),{mood:'happy'})}</div><h1 style="margin:8px 0">60 seconds</h1><p style="color:#d5ccff">Every ${STEP} right in a row raises your multiplier, up to ×${MAXX}. A mistake drops it back to ×1.</p></div>
  <div class="vs"><div class="${b&&b>=g?'win':''}">Your best<b>${b||'–'}</b></div><div class="${g>b?'win':''}">Grown-up<b>${g||'–'}</b></div></div>
  <button class="btn gold big" onclick="G.arenaStart(0)">Start ›</button>
  <button class="btn light" style="width:100%;margin-top:12px" onclick="G.arenaStart(1)">Grown-up's turn</button>
  <p class="small muted center" style="margin-top:10px">${g?(b>g?'You are ahead. Can they beat you?':'The grown-up is ahead. Take the crown back!'):'Challenge a grown-up to set a score. It won\u2019t change your progress.'}</p></div>`; }
function arenaStart(gu){ const Q=pool(), x={ph:'count',gu:!!gu,score:0,combo:0,topc:0,right:0,n:0,left:SECS*1000,miss:[],used:new Set(),Q}; H.go('arena',x);
  let k=3; const tick=()=>{ if(H.ctx!==x) return; if(k===0){ x.ph='play'; x.last=performance.now(); nextQ(x); loop(x); return; } H.$('#app').innerHTML=`<div class="arwrap spd"><div class="count3"><span>${k}</span></div></div>`; H.sfx.pop(); k--; setTimeout(tick,600); }; tick(); }
function nextQ(x){ let c=x.Q.filter(q=>!x.used.has(q.id)); if(!c.length){ x.used.clear(); c=x.Q; }
  const q=H.chooseQ(c);
  x.used.add(q.id); x.cur={q,opts:shuffle(q.o.map((o,i)=>({o,i})))}; x.lock=false; rPlay(); }
const mult=x=>Math.min(MAXX,1+Math.floor(x.combo/STEP));
function rPlay(){ const x=H.ctx, {q,opts}=x.cur, m=mult(x), goal=x.gu?(D().best[lv()]||0):Math.max(D().best[lv()]||0,D().gu[lv()]||0);
  H.$('#app').innerHTML=`<div class="arwrap"><div class="spd"><div class="top"><div class="score">${x.score}</div><div class="combo ${m>=3?'hot':''}">×${m}<div class="small">${x.combo?x.combo+' in a row':'combo'}</div></div><div class="left" id="sl"></div></div><div class="tbar"><i id="tb"></i></div>
   <div class="qbox"><p class="center small muted" style="margin:0 0 4px">${esc(q.i||H.TYPE_INS[q.t]||'Choose the correct answer.')}</p><div class="qtext zh">${esc(q.q).replace(/\[(.+?)\]/g,'<u>$1</u>')}</div><div class="opts zh" style="grid-template-columns:1fr 1fr">${opts.map((o,k)=>`<button class="opt" onclick="G.arenaPick(${k})">${esc(o.o)}</button>`).join('')}</div></div>
   <div class="ghost">${goal?(x.score>goal?'New high score!':`${goal-x.score+1} more to beat ${goal}`):'Set the first score!'} · keys 1–4 work too</div></div>
   <button class="btn small light" style="margin-top:12px" onclick="G.go('arena')">Stop</button></div>`; paint(x); }
function paint(x){ const t=H.$('#tb'), s=H.$('#sl'); if(!t) return; t.style.width=x.left/SECS/10+'%'; t.classList.toggle('low',x.left<10000); const sec=Math.ceil(x.left/1000); if(sec<=10&&sec>0&&sec!==x.tk){x.tk=sec;H.sfx.tick&&H.sfx.tick();} s.textContent=Math.ceil(x.left/1000)+'s'; }
function loop(x){ if(H.ctx!==x||x.ph!=='play') return; const n=performance.now(); x.left-=Math.min(250,n-x.last); x.last=n; if(x.left<=0){ finish(x); return; } paint(x); setTimeout(()=>loop(x),80); }
function arenaPick(k){ const x=H.ctx; if(x.ph!=='play'||x.lock||!x.cur.opts[k]) return; x.lock=true; const {q,opts}=x.cur, ok=opts[k].i===q.a; x.n++;
  document.querySelectorAll('.opt').forEach((b,i)=>{ b.disabled=true; if(opts[i].i===q.a) b.classList.add('ok'); else if(i===k) b.classList.add('no'); });
  if(!x.gu) H.recordQ(q,ok,true);
  if(ok){ x.right++; x.score+=10*mult(x); x.combo++; x.topc=Math.max(x.topc,x.combo); (H.sfx.combo||H.sfx.ok)(x.combo-1); if(window.HBFX){const b=document.querySelectorAll('.opt')[k],[X,Y]=HBFX.mid(b);HBFX.burst(X,Y,'star',6+mult(x)*4,{v:180+mult(x)*30});} } else { x.combo=0; x.miss.push(q); H.sfx.no(); }
  setTimeout(()=>{ if(H.ctx===x&&x.ph==='play') nextQ(x); },ok?220:1300); }
function finish(x){ x.ph='end'; const d=D(), L=lv(); x.prev=(x.gu?d.gu:d.best)[L]||0; x.rec=x.score>x.prev; if(x.rec) (x.gu?d.gu:d.best)[L]=x.score; x.coins=0;
  if(!x.gu){ const day=H.dayStart(); if(d.day!==day){ d.day=day; d.n=0; } d.runs++; if(d.n<3&&x.right>=5){ d.n++; x.coins=Math.min(20,5+Math.floor(x.right/2)); H.S.coins+=x.coins; } H.addXP(Math.min(60,x.right*3)); if(x.right) H.activity('arena'); }
  H.save(); H.sfx.win(); H.render(); scrollTo(0,0); }
function rEnd(){ const x=H.ctx, d=D(), b=d.best[lv()]||0, g=d.gu[lv()]||0, seen=new Set(), miss=x.miss.filter(q=>!seen.has(q.id)&&seen.add(q.id));
  H.$('#app').innerHTML=`<div class="arwrap"><div class="spd center"><h2>${x.rec&&x.score?(x.prev?'New record!':'First score set!'):'Time!'}</h2><div class="score" style="font-size:76px">${x.score}</div><p>${x.right} of ${x.n} right · best streak ${x.topc}${x.coins?` · +${x.coins} coins`:''}</p></div>
  <div class="vs"><div class="${b&&b>=g?'win':''}">${x.gu?'Player':'Your'} best<b>${b||'–'}</b></div><div class="${g>b?'win':''}">Grown-up<b>${g||'–'}</b></div></div>
  <button class="btn gold big" onclick="G.arenaStart(${x.gu?0:0})">${x.gu?'Kid\u2019s turn':'Play again'} ›</button>
  <div class="row" style="margin-top:12px"><button class="btn light" style="flex:1" onclick="G.arenaStart(1)">Grown-up's turn</button><button class="btn light" style="flex:1" onclick="G.go('camp')">Camp</button></div>
  ${miss.length?`<div class="card" style="margin-top:14px"><h2>Worth another look</h2>${miss.slice(0,8).map(q=>`<div class="miss"><b class="zh" style="font-size:22px;white-space:nowrap">${esc(q.o[q.a])}</b><span><span class="zh">${esc(q.q.replace(/[\[\]]/g,''))}</span><br><span class="small muted">${esc(q.e||'')}</span></span></div>`).join('')}<p class="small muted" style="margin:10px 0 0">These will come back in your battles.</p></div>`:''}</div>`; }
document.addEventListener('keydown',e=>{ if(/^[1-4]$/.test(e.key)&&H.ctx&&H.ctx.ph==='play') arenaPick(+e.key-1); });
H.EXTRA.arena=rArena;
Object.assign(window.G,{arenaStart,arenaPick});
})();
