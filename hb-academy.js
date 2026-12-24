/* 字兽 stage 3 — the Academy: 故事工坊 Story Forge (作文), 回音洞 Echo Cave (口试), 耳语林 Whisper Woods (听力) */
(function(){
'use strict';
const H=window.HB, A=window.HBART, CO=window.BANK_COMPO, OR=window.BANK_ORAL, ART=window.ART;
if(!H||!CO||!OR) return;
const {esc,shuffle,$}=H;
const lvl=()=>[1,1,2,2,3,4][(H.S.level||1)-1];
const near=(arr)=>{ const L=lvl(); let a=arr.map((x,i)=>({x,i})).filter(o=>o.x.l===L); if(a.length<3) a=arr.map((x,i)=>({x,i})).filter(o=>Math.abs(o.x.l-L)<=1); return a; };
function AC(){ const S=H.S; S.acad=S.acad||{forge:0,echo:0,whisper:0,done:{}}; S.comps=S.comps||[]; return S.acad; }
const tier=n=>n>=15?['Gold','#f2c230']:n>=8?['Silver','#b9c4d2']:n>=3?['Bronze','#e0a070']:['Trainee','#e9e0cf'];
function stat(t,ok){const q=H.S.stats.cq; q[t]=q[t]||{n:0,ok:0}; q[t].n++; if(ok) q[t].ok++;}
function hallDone(h,coins,xp){ const a=AC(); a[h]=(a[h]||0)+1; H.S.coins+=coins; H.addXP(xp); H.activity('academy'); H.logAct('academy'); H.save(); }
function rescue(text){ const pool=[...text].filter(ch=>H.BY[ch]&&!H.S.team[ch]); const c=pool[0]; if(!c) return null; H.S.team[c]={box:1,due:H.dayStart()+H.DAY,rv:0,ok:0,words:[],caught:Date.now(),miss:0,acad:1}; H.S.stats.ct++; H.save(); return c; }
const beastLine=c=>{ if(!c) return ''; const b=H.BY[c]; return `<div class="row" style="justify-content:center;flex-wrap:nowrap;margin-top:8px"><div style="width:110px" class="pop">${A.beastSVG(c,b.el,0,{mood:'happy'})}</div><p style="text-align:left;margin:0"><b class="zh" style="font-size:24px">${c}</b> <b>${esc(b.py)}</b> · ${esc(b.en.split(';')[0])}<br>joined your team!</p></div>`; };
const panelBox=(title,p,i,label)=>`<div class="pic2"><svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice">${ART?ART.panelSVG(title,p,i):''}</svg>${label?`<span class="pn">${label}</span>`:''}${p.t?`<span class="pt zh">${esc(p.t)}</span>`:''}</div>`;
const NUMS=['一','二','三','四','五','六'];

/* ---------- speech helpers ---------- */
function pitchFor(who){ if(/老师|爸爸|叔叔|爷爷|校长|司机|哥哥|先生|伯伯|教练/.test(who)) return 0.92; if(/妈妈|阿姨|奶奶|姐姐|女士/.test(who)) return 1; return 1.08; } /* small steps only: big ones make the voice sound odd */
function speakLines(lines,onend,rate){ let fired=false; const fire=()=>{ if(fired) return; fired=true; onend&&onend(); };
  const chars=lines.reduce((a,l)=>a+l[1].length,0); setTimeout(fire, Math.max(2500, chars*300/(rate||0.9)+lines.length*400));
  if(!lines.length){ fire(); return; } H.speakParts(lines.map(([who,t])=>[t,pitchFor(who||'')]),{rate,end:()=>setTimeout(fire,300)}); }
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let rec=null, chunks=[], recURL=null, srObj=null, srText='';
async function startRec(){ try{ const st=await navigator.mediaDevices.getUserMedia({audio:true}); chunks=[]; rec=new MediaRecorder(st); rec.ondataavailable=e=>chunks.push(e.data); rec.onstop=()=>{ st.getTracks().forEach(t=>t.stop()); if(recURL) URL.revokeObjectURL(recURL); recURL=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType||'audio/webm'})); const a=$('#myrec'); if(a){ a.src=recURL; a.parentNode.style.display='block'; } }; rec.start(); return true; }catch(e){ return false; } }
function stopRec(){ try{ if(rec&&rec.state!=='inactive') rec.stop(); }catch(e){} }
function startSR(onText){ if(!SR) return false; try{ srText=''; srObj=new SR(); srObj.lang='zh-CN'; srObj.continuous=true; srObj.interimResults=true; let fin='';
  srObj.onresult=e=>{ let interim=''; for(let i=e.resultIndex;i<e.results.length;i++){ if(e.results[i].isFinal) fin+=e.results[i][0].transcript; else interim+=e.results[i][0].transcript; } srText=fin+interim; onText&&onText(srText); };
  srObj.onerror=()=>{}; srObj.start(); return true; }catch(e){ return false; } }
function stopSR(){ try{ srObj&&srObj.stop(); }catch(e){} }
function lcs(a,b){ a=[...a]; b=[...b]; const m=a.length,n=b.length; if(!m||!n) return 0; let prev=new Array(n+1).fill(0); for(let i=1;i<=m;i++){ const cur=[0]; for(let j=1;j<=n;j++) cur[j]=a[i-1]===b[j-1]?prev[j-1]+1:Math.max(prev[j],cur[j-1]); prev=cur; } return prev[n]; }
const hanOnly=s=>(s||'').replace(/[^\u4e00-\u9fff]/g,'');

/* ---------- Academy hub ---------- */
const HALL={
 forge:{zh:'故事工坊',en:'Story Forge',sub:'作文 Composition',col:'#e0773a',long:'Paper 1. Build a story step by step, then write it.',acts:[['Picture story','看图写作 · write from six pictures',"G.forgePick('pic')"],['Topic story','命题写作 · write about a topic',"G.forgePick('topic')"],['Phrase battle','Fight with vivid phrases 好词好句',"G.phraseBattle()"]],more:['Open the phrase book',"G.go('phrases')"]},
 echo:{zh:'回音洞',en:'Echo Cave',sub:'口试 Oral',col:'#6d5bd0',long:'Speak to light the crystals. Find a quiet place first.',acts:[['Read aloud','朗读 · read a passage clearly',"G.echoRead()"],['Video conversation','会话 · watch, then answer the examiner',"G.convo()"]]},
 whisper:{zh:'耳语林',en:'Whisper Woods',sub:'听力 Listening',col:'#1f9d8a',long:'Shy beasts speak softly. Understand them and they become your friends.',acts:[['Practice','Two short clips. Listen as often as you like',"G.listen(false)"],['PSLE drill','10 questions. Each clip plays twice',"G.listen(true)"]]}
};
function hallNext(){ const a=AC(); return ['whisper','echo','forge'].slice().sort((x,y)=>(a[x]||0)-(a[y]||0))[0]; }
function rAcademy(){
  const a=AC(), nk=hallNext(), n=HALL[nk];
  H.$('#app').innerHTML=`<h1><span class="fun">字兽学院</span> The Academy</h1>
  <div class="card nextup" style="--hc:${n.col}"><div class="hallart">${hallArt(nk)}</div><div><span class="small muted">Today's training</span><h2>${n.en}: ${n.acts[0][0]}</h2><p class="muted">${n.acts[0][1]}</p><button class="btn gold big" onclick="${n.acts[0][2]}">Start ›</button></div></div>
  <h2>Or choose a hall</h2>
  <div class="halls3">${['whisper','echo','forge'].map(k=>{const h=HALL[k],[tn,tc]=tier(a[k]||0);return `<button class="hall3" style="--hc:${h.col}" onclick="G.go('hall',{k:'${k}'})"><span class="hallart">${hallArt(k)}</span><b>${h.en}</b><span>${h.sub}</span><span class="tierb" style="background:${tc}">${tn} · ${a[k]||0}</span></button>`}).join('')}</div>`;
}
function rHall(){ const k=HALL[H.ctx.k]?H.ctx.k:'whisper', h=HALL[k], n=AC()[k]||0, [tn,tc]=tier(n), goal=[3,8,15].find(x=>n<x);
  H.$('#app').innerHTML=`<div class="row between"><button class="btn small light" onclick="G.go('academy')">‹ Academy</button><span class="tierb" style="background:${tc}">${tn}</span></div>
  <div class="hallhero" style="--hc:${h.col}"><div class="hallart">${hallArt(k)}</div><div><h1 style="margin:0"><span class="fun">${h.zh}</span> ${h.en}</h1><p>${h.long}</p>${goal?`<div class="bar"><i style="width:${n/goal*100}%"></i></div><span class="small muted">${n} of ${goal} sessions to the ${goal===3?'Bronze':goal===8?'Silver':'Gold'} badge</span>`:'<b>Gold badge earned!</b>'}</div></div>
  <div class="hallacts">${h.acts.map((x,i)=>`<button class="hact ${i?'':'first'}" onclick="${x[2]}"><b>${x[0]}</b><span>${x[1]}</span></button>`).join('')}</div>
  ${h.more?`<button class="btn light" onclick="${h.more[1]}">${h.more[0]} ›</button>`:''}`; }
function hallArt(k){
  if(k==='forge') return `<svg viewBox="0 0 160 110"><rect width="160" height="110" fill="#ffe1c7"/><rect x="40" y="62" width="80" height="18" rx="4" fill="#5b6283" stroke="#2d3142" stroke-width="3"/><path d="M52 80 L60 100 L100 100 L108 80Z" fill="#3c414d" stroke="#2d3142" stroke-width="3"/><rect x="62" y="34" width="44" height="30" rx="4" fill="#fff8e1" stroke="#2d3142" stroke-width="3"/><path d="M68 42 h32 M68 49 h26 M68 56 h20" stroke="#c9b48a" stroke-width="2.5"/><path d="M118 20 L132 34 L100 66 L92 58Z" fill="#9aa3ad" stroke="#2d3142" stroke-width="3"/><path d="M30 40 l6 -8 M24 54 l9 -2 M34 26 l2 -9" stroke="#ff8a3d" stroke-width="3" stroke-linecap="round"/></svg>`;
  if(k==='echo') return `<svg viewBox="0 0 160 110"><rect width="160" height="110" fill="#3b3570"/><path d="M0 110 L0 40 Q40 -6 80 18 Q120 -6 160 40 L160 110Z" fill="#544c99"/><path d="M40 110 Q46 50 80 46 Q114 50 120 110Z" fill="#2a2450"/>${[[30,80],[130,74],[60,96],[104,94],[20,50],[144,52]].map(([x,y],i)=>`<path d="M${x} ${y-10} L${x+6} ${y} L${x} ${y+10} L${x-6} ${y}Z" fill="${['#7cf0ff','#c084fc','#ffd23f'][i%3]}" stroke="#2d3142" stroke-width="2"/>`).join('')}<path d="M74 70 q6 -6 0 -12 M82 74 q10 -10 0 -20 M90 78 q14 -14 0 -28" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`;
  return `<svg viewBox="0 0 160 110"><rect width="160" height="110" fill="#d4f0d0"/>${[20,60,100,140].map((x,i)=>`<rect x="${x-4}" y="40" width="8" height="70" fill="#8a5a3c"/><circle cx="${x}" cy="${34+(i%2)*8}" r="24" fill="${i%2?'#4fa863':'#5fbf72'}" stroke="#2d3142" stroke-width="2"/>`).join('')}<g transform="translate(62,58) scale(.24)">${A.beastSVG('听','木',0).replace(/<svg[^>]*>/,'').replace('</svg>','')}</g><path d="M106 70 q6 -6 0 -12 M112 74 q10 -10 0 -20" fill="none" stroke="#2d3142" stroke-width="3" stroke-linecap="round"/></svg>`;
}

/* ================= 耳语林 Whisper Woods (listening) ================= */
function listen(exam){
  let clips=[], n=0;
  for(let t=0;t<60;t++){ const pool=shuffle(t<30?near(OR.listening):OR.listening.map((x,i)=>({x,i}))); clips=[]; n=0;
    for(const o of pool){ const L=o.x.qs.length; if(exam&&n+L>10) continue; clips.push(o.i); n+=L; if(exam?n>=10:clips.length>=2) break; }
    if(!exam||n===10) break; }
  H.go('listen',{exam,clips,ci:0,qi:0,plays:0,score:0,max:0,phase:'play',opts:null});
}
function rListen(){
  const x=H.ctx, clip=OR.listening[x.clips[x.ci]], q=clip.qs[x.qi];
  const total=x.clips.reduce((a,i)=>a+OR.listening[i].qs.length,0);
  const qnum=x.clips.slice(0,x.ci).reduce((a,i)=>a+OR.listening[i].qs.length,0)+x.qi+1;
  const beast=[...clip.title].find(ch=>H.BY[ch])||'听';
  const b=H.BY[beast]||{el:'木'};
  let body='';
  if(x.phase==='play'){
    body=`<div class="center"><div class="wild bob" style="max-width:200px;${x.playing?'':'filter:brightness(.55)'}">${A.beastSVG(beast,b.el,0,{mood:x.playing?'':'sleep'})}</div>
     <p>${x.exam?`<b>PSLE drill.</b> The clip plays twice, like the real exam. Listen carefully.`:'A shy beast is hiding in the woods. Listen to what it says.'}</p>
     <p class="small muted">${esc(clip.type||'')} · Question ${qnum} of ${total}</p>
     ${x.playing?'<p><b>Listening…</b></p>':`<button class="btn gold big" onclick="G.lPlay()">${x.plays?'Play again':'Play the clip'} ›</button>`}
     ${x.plays>=1&&!x.playing&&(!x.exam||x.plays>=2)?`<button class="btn big" style="margin-top:10px" onclick="G.lToQ()">Answer the questions ›</button>`:''}</div>`;
  } else {
    if(!x.opts) x.opts=shuffle(q.o.map((o,i)=>({o,i})));
    body=`<div class="small muted">Question ${qnum} of ${total}${x.exam?'':` · <button class="say mini" aria-label="Hear it" onclick="G.lPlay()">${H.IC.play} hear again</button>`}</div>
     <div class="qtext zh" style="text-align:left;font-size:23px;margin:8px 0">${esc(q.q)}</div>
     <div class="opts one zh">${x.opts.map((o,k)=>`<button class="opt ${x.ans!=null?(o.i===0?'ok':(k===x.ans?'no':'')):''}" ${x.ans!=null?'disabled':''} style="font-size:19px;text-align:left" onclick="G.lAns(${k})">${esc(o.o)}</button>`).join('')}</div>
     ${x.ans!=null?`<div class="expl">${x.ok?'<b>You understood it!</b> ':'<b>Here is the answer.</b> '}<span class="small">${esc(q.e||'')}</span></div>${!x.exam&&x.qi===clip.qs.length-1?transcript(clip):''}<button class="btn big" style="margin-top:10px" onclick="G.lNext()">Next ›</button>`:''}`;
  }
  H.$('#app').innerHTML=`<div class="row between"><button class="btn small light" onclick="G.lQuit()">‹ Academy</button><b><span class="fun">耳语林</span> ${esc(x.exam?'PSLE drill':'Practice')}</b><span class="pill">${x.score}/${x.max}</span></div>
   <div class="meter" style="margin:10px 0"><i style="width:${x.max?x.score/total*100:0}%"></i></div><div class="card">${body}</div>`;
}
function transcript(clip){ return `<details style="margin-top:8px"><summary style="cursor:pointer;font-weight:800">Show what was said</summary>${clip.lines.map(([w,t])=>`<p class="zh" style="font-size:18px;margin:6px 0"><button class="say mini" aria-label="Hear it" onclick="G.say('${esc(t)}')">${H.IC.play}</button><b>${esc(w)}：</b>${esc(t)}</p>`).join('')}</details>`; }
function lPlay(){ const x=H.ctx, clip=OR.listening[x.clips[x.ci]]; x.playing=true; H.render();
  const once=(cb)=>speakLines(clip.lines,cb,0.9);
  if(x.exam&&x.phase==='play'&&x.plays===0){ once(()=>setTimeout(()=>once(()=>{ x.playing=false; x.plays=2; H.render(); }),1500)); }
  else once(()=>{ x.playing=false; x.plays++; if(x.phase==='play') H.render(); else H.render(); });
  if(x.phase!=='play'){ x.playing=false; H.render(); }
}
function lToQ(){ const x=H.ctx; x.phase='q'; x.qi=0; x.opts=null; x.ans=null; H.render(); }
function lAns(k){ const x=H.ctx; const ok=x.opts[k].i===0; x.ans=k; x.ok=ok; x.max++; if(ok){x.score++;H.sfx.ok();} else H.sfx.no(); stat('listen',ok); H.logAct('q'); if(ok) H.logAct('qok'); H.save(); H.render(); }
function lNext(){ const x=H.ctx, clip=OR.listening[x.clips[x.ci]]; x.ans=null; x.opts=null;
  if(x.qi<clip.qs.length-1){ x.qi++; H.render(); return; }
  if(x.ci<x.clips.length-1){ x.ci++; x.qi=0; x.phase='play'; x.plays=0; H.render(); return; }
  H.hush();
  const pct=x.max?x.score/x.max:0; const c=pct>=0.6?rescue(x.clips.map(i=>OR.listening[i].title+OR.listening[i].lines.map(l=>l[1]).join('')).join('')):null;
  hallDone('whisper',10+x.score*2,30+x.score*5); H.sfx.win();
  H.modal(`<div class="center"><h2>${x.exam?'PSLE listening drill done!':'The shy beasts trust you now!'}</h2><p><b>${x.score} of ${x.max}</b> correct${x.exam?` · In the PSLE, listening is 10 questions worth 20 marks: that would be about <b>${Math.round(x.score/x.max*20)}/20</b>.`:''}</p>${pct>=0.6?beastLine(c):'<p class="muted">Get 60% or more to make a beast come out of hiding.</p>'}<p class="muted">+${10+x.score*2} coins</p><button class="btn gold big" onclick="G.close();G.go('academy')">Back to the Academy ›</button></div>`);
}
function lQuit(){ H.hush(); H.go('academy'); }

/* ================= 回音洞 Echo Cave (oral) ================= */
function echoRead(i){ const pool=near(OR.reading); const pick=i!=null?i:shuffle(pool)[0].i; H.go('echo',{i:pick,py:false,res:null}); }
function rEcho(){
  const x=H.ctx, r=OR.reading[x.i];
  const chars=[...r.text]; let pi=0;
  const sents=r.text.split(/(?<=[。！？])/).filter(s=>s.trim());
  // char → pinyin mapping
  const pyArr=r.py||[]; let k=0; const pyOf=[]; chars.forEach(ch=>{ if(/[\u4e00-\u9fff]/.test(ch)){ while(k<pyArr.length&&pyArr[k]==='') k++; pyOf.push(pyArr[k]||''); k++; } else { pyOf.push(''); } });
  let ci=0;
  const sentHTML=sents.map((s,si)=>{ const cs=[...s]; const res=x.res?x.res[si]:null; const cls=res==null?'':res>=0.8?'lit':res>=0.5?'half':'dark';
    const inner=cs.map(ch=>{ const p=pyOf[ci++]||''; return x.py&&p?`<ruby>${esc(ch)}<rt>${esc(p)}</rt></ruby>`:esc(ch); }).join('');
    return `<span class="sent ${cls}"><button class="say mini" aria-label="Hear it" onclick="G.say('${esc(s)}')">${H.IC.play}</button>${inner}${res!=null?`<i class="crys"></i>`:''}</span>`; }).join('');
  const lit=x.res?x.res.filter(v=>v>=0.8).length:0;
  H.$('#app').innerHTML=`<div class="row between"><button class="btn small light" onclick="G.eQuit()">‹ Academy</button><b><span class="fun">回音洞</span> Read aloud 朗读</b><button class="btn small light" onclick="G.eNew()">New passage</button></div>
  <div class="cave"><h2 class="zh" style="color:#fff;margin:0 0 6px">${esc(r.title)}</h2><div class="passage zh rd">${sentHTML}</div></div>
  <div class="card"><p class="small">1. Tap ${H.IC.play} to hear each sentence. 2. Press <b>Start reading</b> and read the whole passage aloud. The cave echoes back: every sentence you read clearly lights a crystal.</p>
   <div class="row"><button class="btn light small" onclick="G.ePy()">${x.py?'Hide':'Show'} pinyin</button><button class="btn light small" onclick="G.say('${esc(r.text)}')">Hear the whole passage</button></div>
   <div class="row" style="margin-top:10px">${x.recording?`<button class="btn" style="background:#e5484d" onclick="G.eStop()">Stop</button><span class="muted small" id="heard">Listening…</span>`:`<button class="btn gold" onclick="G.eStart()">Start reading</button>`}</div>
   <div style="display:none;margin-top:8px"><span class="small muted">Your recording:</span> <audio id="myrec" controls></audio></div>
   ${x.res?`<div class="expl"><b>${lit} of ${sents.length} crystals lit.</b> ${lit===sents.length?'Brilliant, clear reading!':'Dim crystals: listen to that sentence, then try again. Read slowly and clearly.'}${x.noSR?'<br><span class="small">This device couldn\u2019t hear you (no microphone access or speech checking), so the crystals light when you finish. Ask a grown-up to listen too.</span>':''}</div><button class="btn big" style="margin-top:10px" onclick="G.eDone()">Finish ›</button>`:''}
   <p class="small muted" style="margin-top:8px">PSLE tip: in 朗读 (20 marks), examiners listen for correct pronunciation, fluency and natural pauses at punctuation.</p></div>`;
}
async function eStart(){ const x=H.ctx; x.recording=true; x.noSR=!SR; H.render(); await startRec();
  const ok=startSR(t=>{ const h=$('#heard'); if(h) h.textContent='Heard: '+t.slice(-30); }); if(!ok) x.noSR=true; }
function eStop(){ const x=H.ctx; x.recording=false; stopRec(); stopSR(); const r=OR.reading[x.i]; const sents=r.text.split(/(?<=[。！？])/).filter(s=>s.trim());
  setTimeout(()=>{ const heard=hanOnly(srText); if(!heard.length) x.noSR=true; x.res=sents.map(s=>{ const t=hanOnly(s); if(x.noSR||!SR) return 1; return t.length?lcs(t,heard)/t.length:1; }); const lit=x.res.filter(v=>v>=0.8).length; stat('read',lit/sents.length>=0.7); H.sfx[lit?'ok':'no'](); H.render(); },700); }
function eDone(){ const x=H.ctx; const r=OR.reading[x.i]; const lit=(x.res||[]).filter(v=>v>=0.8).length; const c=lit>0?rescue(r.text):null; hallDone('echo',10+lit*2,30+lit*4); H.sfx.win();
  H.modal(`<div class="center"><h2>The cave sang back!</h2><p>${lit} crystal${lit===1?'':'s'} lit.</p>${beastLine(c)}<div class="row" style="justify-content:center"><button class="btn gold" onclick="G.close();G.echoRead()">Another passage ›</button><button class="btn light" onclick="G.close();G.go('academy')">Academy</button></div></div>`); }
function ePy(){ H.ctx.py=!H.ctx.py; H.render(); }
function eNew(){ stopRec(); stopSR(); echoRead(); }
function eQuit(){ stopRec(); stopSR(); H.hush(); H.go('academy'); }

/* conversation (会话) */
function convo(){ const pick=shuffle(near(OR.scenes))[0].i; H.go('convo',{i:pick,step:'video',frame:0,qi:0,score:0,max:0}); }
function rConvo(){
  const x=H.ctx, sc=OR.scenes[x.i];
  const panels=sc.panels.map(em=>({em,t:''}));
  let body='';
  if(x.step==='video'){
    body=`<div class="video">${panels.map((p,i)=>`<div class="vframe ${i===x.frame?'on':''}">${panelBox(sc.title,p,i)}</div>`).join('')}<div class="vbar"><i style="width:${(x.frame+1)/panels.length*100}%"></i></div></div>
     <p class="small muted">In the PSLE you watch a short video, then the examiner asks you questions. Watch what happens.</p>
     <div class="row"><button class="btn light" onclick="G.cvPlay()">Play the video again</button><button class="btn gold" onclick="G.cvQ()">I'm ready for the questions ›</button></div>`;
  } else {
    const q=sc.qs[x.qi];
    if(!x.opts) x.opts=shuffle(q.o.map((o,i)=>({o,i})));
    const frame=['<b>你的看法</b> your view','<b>原因</b> because…','<b>例子或经验</b> an example from your life','<b>感受或道理</b> what you learned'];
    body=`<div class="row" style="align-items:flex-start;flex-wrap:nowrap"><div class="por">${A.npcSVG(0)}</div><div class="say2"><b>Examiner</b> <button class="say mini" aria-label="Hear it" onclick="G.say('${esc(q.q)}')">${H.IC.play}</button><p class="zh" style="margin:0;font-size:21px">${esc(q.q)}</p></div></div>
     <div class="card" style="margin-top:10px"><b>Step 1: answer out loud first.</b><div class="small muted">A strong answer has: ${frame.join(' · ')}</div>
      <div class="row" style="margin-top:8px">${x.recording?`<button class="btn" style="background:#e5484d" onclick="G.cvStop()">Stop recording</button><span class="small muted">Speak for about 30 seconds…</span>`:`<button class="btn" onclick="G.cvRec()">Record my answer</button>`}</div>
      <div style="display:none;margin-top:8px"><span class="small muted">Your answer:</span> <audio id="myrec" controls></audio></div></div>
     <div class="card"><b>Step 2: which answer would score best?</b><div class="opts one zh" style="margin-top:8px">${x.opts.map((o,k)=>`<button class="opt ${x.ans!=null?(o.i===0?'ok':(k===x.ans?'no':'')):''}" ${x.ans!=null?'disabled':''} style="font-size:17px;text-align:left" onclick="G.cvAns(${k})">${esc(o.o)}</button>`).join('')}</div>
     ${x.ans!=null?`<div class="expl">${x.ok?'<b>Yes!</b> ':'<b>The best answer is in green.</b> '}<span class="small">${esc(q.e||'')}</span> <button class="say mini" aria-label="Hear it" onclick="G.say('${esc(q.o[0])}',0.9)">${H.IC.play} hear it</button></div><button class="btn big" style="margin-top:10px" onclick="G.cvNext()">${x.qi<sc.qs.length-1?'Next question ›':'Finish ›'}</button>`:''}</div>`;
  }
  H.$('#app').innerHTML=`<div class="row between"><button class="btn small light" onclick="G.eQuit()">‹ Academy</button><b><span class="fun">回音洞</span> Video conversation 会话</b><span class="pill">${x.step==='video'?'Video':'Q'+(x.qi+1)+' of '+sc.qs.length}</span></div><h2 class="zh" style="margin-top:8px">${esc(sc.title)}</h2>${body}`;
  if(x.step==='video'&&!x.started){ x.started=true; setTimeout(cvPlay,50); }
}
function cvPlay(){ const x=H.ctx; clearInterval(x.timer); x.frame=0; x.started=true; H.render(); x.timer=setInterval(()=>{ const sc=OR.scenes[H.ctx.i]; if(H.ctx!==x||x.step!=='video'){ clearInterval(x.timer); return; } if(x.frame<sc.panels.length-1){ x.frame++; document.querySelectorAll('.vframe').forEach((f,i)=>f.classList.toggle('on',i===x.frame)); const bar=$('.vbar i'); if(bar) bar.style.width=(x.frame+1)/sc.panels.length*100+'%'; } else clearInterval(x.timer); },2600); }
function cvQ(){ const x=H.ctx; clearInterval(x.timer); x.step='q'; x.qi=0; x.opts=null; x.ans=null; H.render(); H.say(OR.scenes[x.i].qs[0].q); }
async function cvRec(){ const x=H.ctx; const ok=await startRec(); if(!ok){ H.toast('Recording is not available here. Say your answer out loud anyway!'); return; } x.recording=true; H.render(); }
function cvStop(){ H.ctx.recording=false; stopRec(); H.render(); setTimeout(()=>{ const a=$('#myrec'); if(a&&recURL){ a.src=recURL; a.parentNode.style.display='block'; } },300); }
function cvAns(k){ const x=H.ctx; const ok=x.opts[k].i===0; x.ans=k; x.ok=ok; x.max++; if(ok){x.score++;H.sfx.ok()} else H.sfx.no(); stat('convo',ok); H.save(); H.render(); }
function cvNext(){ const x=H.ctx, sc=OR.scenes[x.i]; x.ans=null; x.opts=null; stopRec(); x.recording=false;
  if(x.qi<sc.qs.length-1){ x.qi++; H.render(); H.say(sc.qs[x.qi].q); return; }
  const c=rescue(sc.title+sc.desc); hallDone('echo',10+x.score*4,30+x.score*8); H.sfx.win();
  H.modal(`<div class="center"><h2>Conversation complete!</h2><p>You picked the best answer ${x.score} of ${x.max} times.</p><p class="small muted">PSLE 会话 is worth 30 marks. Give your view, a reason, and an example from your own life.</p>${beastLine(c)}<button class="btn gold big" onclick="G.close();G.go('academy')">Back to the Academy ›</button></div>`); }

/* ================= 故事工坊 Story Forge (composition) ================= */
const FEEL={'打破':'regret','道歉':'regret','雨':'grat','送伞':'grat','垃圾':'anger','让座':'grat','迷路':'fear','诚实':'regret','火警':'fear','坚持':'joy','小猫':'fear','钱包':'grat','生日':'surp','游戏':'regret','暴雨':'grat','意外':'sad','失主':'grat','惭愧':'regret','难忘':'joy','快乐':'joy','害怕':'fear','感动':'grat','后悔':'regret','生气':'anger','惊喜':'surp'};
function feelCat(title){ for(const k in FEEL) if(title.includes(k)) return FEEL[k]; return 'joy'; }
function forgePick(kind){ const list=kind==='pic'?CO.pictures:CO.topics; const pool=near(list); const a=AC();
  H.modal(`<h2>${kind==='pic'?'Picture story 看图写作':'Topic story 命题写作'}</h2><p class="muted small">Choose one to forge.</p><div class="opts one zh">${pool.map(o=>`<button class="opt" style="font-size:18px;text-align:left" onclick="G.close();G.forge('${kind}',${o.i})">${esc(o.x.title)}${a.done[kind+o.i]?' ✓':''}</button>`).join('')}</div><button class="btn light" style="margin-top:10px" onclick="G.close()">Close</button>`); }
function forge(kind,i){ const t=(kind==='pic'?CO.pictures:CO.topics)[i]; const steps=kind==='pic'?['look','plan','end','power','write','check']:['look','plan','end','power','write','check'];
  H.go('forge',{kind,i,steps,si:0,build:[],power:[],draft:'',idea:'',score:0,max:0,t0:null}); }
function rForge(){
  const x=H.ctx, t=(x.kind==='pic'?CO.pictures:CO.topics)[x.i], st=x.steps[x.si];
  const prog=`<div class="steps2">${x.steps.map((s,i)=>`<i class="${i<x.si?'on':i===x.si?'cur':''}"></i>`).join('')}</div>`;
  const top=`<div class="row between"><button class="btn small light" onclick="G.fQuit()">‹ Academy</button><b><span class="fun">故事工坊</span> <span class="zh">${esc(t.title)}</span></b><span class="pill">${H.IC.coin} ${H.S.coins}</span></div>${prog}`;
  const pics=()=>x.kind==='pic'?`<div class="pics6">${t.panels.map((p,i)=>panelBox(t.title,p,i,'图'+NUMS[i])).join('')}<div class="pic2 blank"><span class="pn">图六</span><div class="q6">？<small>Your ending</small></div></div></div>${t.words?`<div class="refw"><b>参考词语</b>${t.words.map(w=>`<span class="zh">${esc(w)}</span>`).join('')}</div>`:''}`:`<div class="card"><h2 class="zh" style="margin:0 0 6px">${esc(t.title)}</h2><div class="small muted">Write about:</div><ul class="zh" style="margin:4px 0 0;font-size:18px">${t.points.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></div>`;
  let body='';
  if(st==='look'){
    const q=x.kind==='pic'?t.q:t.theme;
    if(!x.opts) x.opts=shuffle(q.o.map((o,i)=>({o,i})));
    body=`${pics()}<div class="card"><b>${x.kind==='pic'?'Look closely at the pictures.':'Understand the title first.'}</b><div class="qtext zh" style="text-align:left;font-size:21px;margin:6px 0">${esc(q.q)}</div>${mcqHTML(x,q)}</div>`;
  } else if(st==='plan'){
    if(!x.tiles) x.tiles=shuffle([...t.plot,...(t.extra||[])]);
    const used=new Set(x.build);
    body=`${x.kind==='pic'?`<div class="pics6 small">${t.panels.map((p,i)=>panelBox(t.title,p,i,'图'+NUMS[i])).join('')}</div>`:''}<div class="card"><b>Plan the story: tap the sentences in order.</b> <span class="small muted">One sentence doesn't belong!</span>
     <div class="buildline zh col">${x.build.length?x.build.map((k,j)=>`<button class="tile2" ${x.ans!=null?'disabled':''} onclick="G.fRm(${j})">${j+1}. ${esc(x.tiles[k])}</button>`).join(''):'<span class="muted small">Tap the sentences below.</span>'}</div>
     <div class="tiles zh col">${x.tiles.map((s,k)=>used.has(k)?'':`<button class="tile2" ${x.ans!=null?'disabled':''} onclick="G.fAdd(${k})">${esc(s)}</button>`).join('')}</div>
     ${x.ans==null?`<button class="btn big" style="margin-top:10px" ${x.build.length>=t.plot.length?'':'disabled'} onclick="G.fPlanCheck()">Check my plan ›</button>`:`<div class="expl">${x.ok?'<b>Perfect plan!</b>':'<b>Here is the right order:</b>'}<ol class="zh" style="margin:6px 0 0">${t.plot.map(p=>`<li>${esc(p)}</li>`).join('')}</ol></div><button class="btn big" style="margin-top:10px" onclick="G.fNext()">Next ›</button>`}</div>`;
  } else if(st==='end'){
    if(x.kind==='pic'){
      body=`${pics()}<div class="card"><b>图六 is blank: you decide how the story ends.</b><p class="small muted">Write one sentence for picture 6. A good ending shows what the character learned or felt.</p>
       <input id="idea" class="zh" value="${esc(x.idea)}" placeholder="图六：…" oninput="G.fIdea(this.value)">
       ${x.showIdea?`<div class="expl"><b>One idea:</b> <span class="zh">${esc(t.blank)}</span></div><button class="btn big" style="margin-top:10px" onclick="G.fNext()">Next ›</button>`:`<button class="btn big" style="margin-top:10px" onclick="G.fShowIdea()">Done ›</button>`}</div>`;
    } else {
      const q=t.end; if(!x.opts) x.opts=shuffle(q.o.map((o,i)=>({o,i})));
      body=`<div class="card"><b>A strong ending links back to the title.</b><div class="qtext zh" style="text-align:left;font-size:21px;margin:6px 0">${esc(q.q)}</div>${mcqHTML(x,q)}</div>`;
    }
  } else if(st==='power'){
    const cats=['open',feelCat(t.title),'end'];
    if(!x.offer) x.offer=cats.map(c=>shuffle(CO.phrases.filter(p=>p.c===c)).slice(0,3));
    body=`<div class="card"><b>Choose your power-ups (好词好句)</b><p class="small muted">Pick one phrase for each slot. They'll be in your toolbox while you write: tap to insert.</p>
     ${cats.map((c,ci)=>`<h3 style="margin-top:10px">${esc(CO.cats[c][0])} <span class="zh">${esc(CO.cats[c][1])}</span></h3><div class="opts one zh">${x.offer[ci].map((p,k)=>{const on=x.power[ci]===p.s;return `<button class="opt ${on?'pick':''}" style="font-size:17px;text-align:left" onclick="G.fPow(${ci},${k})">${esc(p.s)}<div class="small muted" style="font-family:'Baloo 2',sans-serif">${esc(p.m||'')}</div></button>`}).join('')}</div>`).join('')}
     <button class="btn gold big" style="margin-top:12px" onclick="G.fNext()">Start writing ›</button></div>`;
  } else if(st==='write'){
    const txt=x.draft||''; const n=[...txt.replace(/\s/g,'')].length; const words=t.words||[];
    body=`${x.kind==='pic'?`<details><summary style="cursor:pointer;font-weight:800">Show the pictures</summary>${pics()}</details>`:pics()}
     <div class="card"><div class="row between"><b>Write your story</b><span class="small muted">${x.kind==='pic'?'Use the plan, your ending and the reference words.':'Cover every point above.'}</span></div>
      <div class="toolbox">${x.power.filter(Boolean).map((p,k)=>`<button class="tile2 zh" onclick="G.fIns(${k})">+ ${esc(p)}</button>`).join('')}</div>
      <textarea id="comp" class="zh" rows="12" oninput="G.fType(this.value)" placeholder="开头 (opening) → 经过 (what happened) → 结尾 (ending)…">${esc(txt)}</textarea>
      <div class="meter" style="margin-top:6px"><i id="lenbar" style="width:${Math.min(100,n/350*100)}%"></i></div>
      <div class="row between small"><span id="lenlab">${n} characters · ${n>=100?'over the 100 minimum':'PSLE needs more than 100'} · aim for 300–400</span><span>${x.timer?`<b id="tmr"></b>`:`<button class="say mini" aria-label="Hear it" onclick="G.fTimer()">Start a 50-minute exam timer</button>`}</span></div>
      ${words.length?`<div class="refw" id="refw"><b>参考词语</b>${words.map(w=>`<span class="zh ${txt.includes(w)?'used':''}">${esc(w)}</span>`).join('')}</div>`:''}
      <p class="small muted">Typing Chinese on iPad: add the Chinese Handwriting or Pinyin keyboard in Settings › General › Keyboard. You may also write on paper and type it in afterwards. In Paper 1 you may use an approved dictionary.</p>
      <button class="btn gold big" onclick="G.fNext()" ${n<30?'disabled':''}>I've finished: check my story ›</button></div>`;
  } else if(st==='check'){
    const txt=x.draft||''; const n=[...txt.replace(/\s/g,'')].length; const used=(t.words||[]).filter(w=>txt.includes(w)); const pu=x.power.filter(p=>p&&txt.includes(p.slice(0,6))).length;
    const paras=txt.split(/\n+/).filter(s=>s.trim()).length;
    const checks=[[n>=100,`Length: ${n} characters ${n>=300?'(great)':n>=100?'(enough; 300+ scores better)':'(needs more than 100)'}`],[paras>=3,`Paragraphs: ${paras} (aim for 3 or more: opening, events, ending)`],[x.kind==='pic'?used.length>=4:true,x.kind==='pic'?`Reference words used: ${used.length} of 8`:'Covered the title points'],[pu>=1,`Power-up phrases used: ${pu}`]];
    const stars=checks.filter(c=>c[0]).length;
    body=`<div class="card"><h2>Forge check</h2>${checks.map(c=>`<div class="ck2"><span class="ckb ${c[0]?'on':''}">${c[0]?'✓':'·'}</span>${esc(c[1])}</div>`).join('')}
     <h3 style="margin-top:12px">Check it yourself, like an examiner</h3>${['内容 Did you describe every picture or point, and the ending?','感受 Did you show feelings with actions and expressions, not just 很高兴?','对话 Is there some speech to make it lively?','错字 Read it once more for wrong characters and missing punctuation.'].map((c,i)=>`<label class="ck2"><input type="checkbox"> <span>${esc(c)}</span></label>`).join('')}
     <details style="margin-top:10px"><summary style="cursor:pointer;font-weight:800">See the model plan</summary><ol class="zh">${t.plot.map(p=>`<li>${esc(p)}</li>`).join('')}${x.kind==='pic'?`<li>${esc(t.blank)}</li>`:''}</ol></details>
     <button class="btn gold big" style="margin-top:12px" onclick="G.fSave(${stars})">Save my story scroll ›</button></div>`;
  }
  H.$('#app').innerHTML=top+body;
  if(st==='write'){ const ta=$('#comp'); if(ta&&x.focus){ ta.focus(); x.focus=false; } tickTimer(); }
}
function mcqHTML(x,q){ return `<div class="opts one zh">${x.opts.map((o,k)=>`<button class="opt ${x.ans!=null?(o.i===0?'ok':(k===x.ans?'no':'')):''}" ${x.ans!=null?'disabled':''} style="font-size:18px;text-align:left" onclick="G.fAns(${k})">${esc(o.o)}</button>`).join('')}</div>${x.ans!=null?`<div class="expl">${x.ok?'<b>Yes!</b> ':''}<span class="small">${esc(q.e||'')}</span></div><button class="btn big" style="margin-top:10px" onclick="G.fNext()">Next ›</button>`:''}`; }
function fAns(k){ const x=H.ctx; const ok=x.opts[k].i===0; x.ans=k; x.ok=ok; x.max++; if(ok){x.score++;H.sfx.ok()} else H.sfx.no(); stat('compq',ok); H.save(); H.render(); }
function fNext(){ const x=H.ctx; x.si++; x.opts=null; x.ans=null; if(x.steps[x.si]==='write') x.focus=true; H.render(); scrollTo(0,0); }
function fAdd(k){ H.ctx.build.push(k); H.sfx.pop(); H.render(); }
function fRm(j){ H.ctx.build.splice(j,1); H.render(); }
function fPlanCheck(){ const x=H.ctx, t=(x.kind==='pic'?CO.pictures:CO.topics)[x.i]; const ok=x.build.map(k=>x.tiles[k]).join('|')===t.plot.join('|'); x.ans=1; x.ok=ok; x.max++; if(ok){x.score++;H.sfx.ok()} else H.sfx.no(); stat('plan',ok); H.save(); H.render(); }
function fIdea(v){ H.ctx.idea=v; }
function fShowIdea(){ const x=H.ctx; if((x.idea||'').trim().length<4){ H.toast('Write your own idea first'); return; } x.showIdea=true; H.render(); }
function fPow(ci,k){ const x=H.ctx; x.power[ci]=x.offer[ci][k].s; H.sfx.pop(); H.render(); }
function fType(v){ const x=H.ctx; x.draft=v; const n=[...v.replace(/\s/g,'')].length; const b=$('#lenbar'); if(b) b.style.width=Math.min(100,n/350*100)+'%'; const l=$('#lenlab'); if(l) l.textContent=`${n} characters · ${n>=100?'over the 100 minimum':'PSLE needs more than 100'} · aim for 300–400`;
  document.querySelectorAll('#refw span').forEach(s=>s.classList.toggle('used',v.includes(s.textContent)));
  const btn=document.querySelector('.card .btn.gold.big'); if(btn) btn.disabled=n<30; }
function fIns(k){ const x=H.ctx; const p=x.power.filter(Boolean)[k]; const ta=$('#comp'); if(!ta) return; const s=ta.selectionStart||ta.value.length; ta.value=ta.value.slice(0,s)+p+ta.value.slice(s); fType(ta.value); ta.focus(); }
function fTimer(){ H.ctx.timer=Date.now()+50*60*1000; H.render(); }
function tickTimer(){ const x=H.ctx; if(!x.timer) return; const el=$('#tmr'); if(!el) return; const left=Math.max(0,x.timer-Date.now()); el.textContent=Math.floor(left/60000)+':'+String(Math.floor(left/1000)%60).padStart(2,'0')+' left'; if(left>0) setTimeout(tickTimer,1000); }
function fSave(stars){ const x=H.ctx, t=(x.kind==='pic'?CO.pictures:CO.topics)[x.i]; const txt=(x.draft||'').trim(); const n=[...txt.replace(/\s/g,'')].length; const used=(t.words||[]).filter(w=>txt.includes(w)).length;
  H.S.comps.unshift({kind:x.kind,title:t.title,text:txt,len:n,ref:used,ts:Date.now()}); H.S.comps=H.S.comps.slice(0,30); AC().done[x.kind+x.i]=1;
  const coins=10+(n>=100?10:0)+(n>=250?10:0)+(n>=350?10:0)+used*2; const c=rescue(t.title+t.plot.join('')); hallDone('forge',coins,60+stars*15); H.sfx.win();
  H.modal(`<div class="center"><h2>Story scroll forged!</h2><div class="stars3">${[1,2,3,4].map(i=>`<span class="${i<=stars?'on':''}">★</span>`).join('')}</div><p>${n} characters${x.kind==='pic'?` · ${used} reference words`:''} · +${coins} coins</p><p class="small muted">Your story is saved for a grown-up to read on the parent screen.</p>${beastLine(c)}<button class="btn gold big" onclick="G.close();G.go('academy')">Back to the Academy ›</button></div>`); }
function fQuit(){ const x=H.ctx; if((x.draft||'').length>30){ H.modal(`<h2>Leave the forge?</h2><p>Your story isn't saved yet.</p><div class="row"><button class="btn" onclick="G.close()">Keep writing</button><button class="btn light" onclick="G.close();G.go('academy')">Leave</button></div>`); return; } H.go('academy'); }

/* phrase battle: sentence upgrades & fill-ins, fought with your beasts */
function phraseBattle(){ const L=lvl();
  const ups=CO.upgrades.filter(u=>Math.abs(u.l-L)<=1).map(u=>({t:'up',l:u.l,q:'Make this sentence stronger：'+u.plain,o:u.o,a:0,e:u.e,i:'Choose the most vivid way to write it (好词好句).'}));
  const fills=CO.fills.filter(u=>Math.abs(u.l-L)<=1).map(u=>({t:'fill',l:u.l,q:u.q,o:u.o,a:0,e:u.e,i:'Choose the phrase that fits best.'}));
  const qs=shuffle([...ups,...fills]).slice(0,12);
  H.go('battle',{g:Math.min(6,H.S.level||1),gym:false,story:true,title:'Phrase battle',me:H.myTeamForBattle(),foe:[{c:'笔',el:'墨',st:1,hp:100,name:'墨笔怪',ink:true}],qs,qi:0,mi:0,fi:0,log:'The Ink Pen monster scribbles bad sentences!',
    onEnd:win=>{ if(win){ hallDone('forge',20,50); H.sfx.win(); H.modal(`<div class="center"><h2>Phrase battle won!</h2><p>Strong phrases beat boring ones. Use them in your next story.</p><p class="muted">+20 coins</p><button class="btn gold big" onclick="G.close();G.go('academy')">Academy ›</button></div>`); } else H.modal(`<div class="center"><h2>The Ink Pen got away</h2><p>Look at the answers: show feelings with actions, not just 很.</p><button class="btn gold big" onclick="G.close();G.go('academy')">Academy ›</button></div>`); },
    onLeave:()=>H.go('academy')}); }
function rPhrases(){ const cat=H.ctx.cat||'open';
  H.$('#app').innerHTML=`<div class="row between"><button class="btn small light" onclick="G.go('academy')">‹ Academy</button><b>Phrase book 好词好句</b><span></span></div>
  <div class="tabs2" style="flex-wrap:wrap;margin-top:8px">${Object.keys(CO.cats).map(c=>`<button class="${c===cat?'on':''}" onclick="G.go('phrases',{cat:'${c}'})">${esc(CO.cats[c][0])}</button>`).join('')}</div>
  <div class="card"><h2>${esc(CO.cats[cat][0])} <span class="zh">${esc(CO.cats[cat][1])}</span></h2>${CO.phrases.filter(p=>p.c===cat).map(p=>`<div class="phr"><button class="say mini" aria-label="Hear it" onclick="G.say('${esc(p.s)}',0.85)">${H.IC.play}</button><div><div class="zh" style="font-size:19px">${esc(p.s)}</div><div class="small muted">${esc(p.m||'')}</div></div></div>`).join('')}</div>`; }

/* parent extras */
H.EXTRA_PARENT.push(()=>{ const q=H.S.stats.cq, a=AC(); const T={listen:'Listening 听力',read:'Reading aloud 朗读 (70%+ clear)',convo:'Conversation 会话 (best answer)',compq:'Composition questions',plan:'Story planning'};
  const comps=H.S.comps.slice(0,5);
  return `<div class="card"><h3>Academy: composition, oral and listening</h3><p>Story Forge ${a.forge||0} · Echo Cave ${a.echo||0} · Whisper Woods ${a.whisper||0} sessions</p>
   ${Object.keys(T).map(k=>{const x=q[k];if(!x)return'';return `<div class="typebar"><span>${T[k]}</span><span class="t"><i style="width:${x.ok/x.n*100}%;background:#e0773a"></i></span><span>${Math.round(x.ok/x.n*100)}%</span></div>`}).join('')}
   ${comps.length?`<h3 style="margin-top:12px">Compositions written</h3>${comps.map(c=>`<details class="expl"><summary><b class="zh">${esc(c.title)}</b> · ${c.len} characters${c.kind==='pic'?` · ${c.ref}/8 reference words`:''} <span class="small muted">${new Date(c.ts).toLocaleDateString()}</span></summary><div class="zh" style="white-space:pre-wrap;margin-top:6px">${esc(c.text)}</div></details>`).join('')}<p class="small muted">The game checks length, paragraphs and reference words only. Please read his stories for content and expression.</p>`:''}</div>`; });

Object.assign(H.EXTRA,{hall:rHall,academy:rAcademy,listen:rListen,echo:rEcho,convo:rConvo,forge:rForge,phrases:rPhrases});
Object.assign(window.G,{listen,lPlay,lToQ,lAns,lNext,lQuit,echoRead,eStart,eStop,eDone,ePy,eNew,eQuit,convo,cvPlay,cvQ,cvRec,cvStop,cvAns,cvNext,forgePick,forge,fAns,fNext,fAdd,fRm,fPlanCheck,fIdea,fShowIdea,fPow,fType,fIns,fTimer,fSave,fQuit,phraseBattle});
})();
