/* 字兽 stage 2 — 墨贼 The Ink Thief: a story campaign for PSLE Paper 2 reading
   (阅读理解一, 阅读理解二, 完成对话, 书面互动). */
(function(){
'use strict';
const H=window.HB, A=window.HBART, SD=window.STORY_DATA;
if(!H||!SD) return;
const {esc,shuffle,$}=H;
/* Primary 1 gets its own short Act 1 chapters */
const CH=new Proxy(SD.chapters,{get:(t,k)=>(typeof k==='string'&&+k<5&&(H.S.level||1)===1&&SD.easy&&SD.easy[k])||t[k]}), DLG=SD.dlg;
const ACT_G=[1,2,3,3,4,5,6,6]; // question level of each act
const PER=5;
const ACTS=[
 {zh:'校园',en:'School',g:1,boss:'墨小兵',bossEn:'Ink Soldier',intro:'Words are vanishing from your school! The signs are blank and the library books are empty. Professor Hua says a thief made of ink is stealing them.'},
 {zh:'组屋区',en:'HDB Estate',g:2,boss:'墨队长',bossEn:'Ink Captain',intro:'The ink trail leads to the void decks. Notices are dripping and neighbours cannot read their letters.'},
 {zh:'小贩中心',en:'Hawker Centre',g:5,boss:'墨厨师',bossEn:'Ink Chef',intro:'Every menu at the hawker centre is blank. Nobody can order chicken rice! Follow the clues.'},
 {zh:'植物园',en:'Botanic Gardens',g:3,boss:'墨藤',bossEn:'Ink Vine',intro:'Ink vines are wrapping around the plant labels. The Ink Thief must be hiding among the trees.'},
 {zh:'牛车水',en:'Chinatown',g:4,boss:'墨龙',bossEn:'Ink Dragon',intro:'The lanterns in Chinatown have lost their characters just before the festival!'},
 {zh:'圣淘沙',en:'Sentosa',g:2,boss:'墨章鱼',bossEn:'Ink Octopus',intro:'Ink is washing up on the beach. Something big is hiding in the sea.'},
 {zh:'滨海湾',en:'Marina Bay',g:6,boss:'墨影',bossEn:'Ink Shadow',intro:'Giant ink clouds cover the city skyline. The Ink Thief is close now.'},
 {zh:'墨贼城堡',en:'Ink Castle',g:6,boss:'墨贼',bossEn:'The Ink Thief',intro:'This is it: the Ink Thief\u2019s castle. Bring every stolen word back home!'}
];
const LOCK='<svg class="lk" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.600"/><rect x="4" y="10.500" width="16" height="11" rx="3" fill="currentColor"/></svg>';
const NPC={hua:{n:'华教授',en:'Professor Hua',k:0},mei:{n:'美美',en:'Mei Mei',k:4}};
const FRAME={
 story:'A page of this story is fading! Read it, then answer the clue questions to bring it back.',
 notice:'Ink is creeping over this notice! Read it carefully and remember the details.',
 poster:'The Ink Thief splashed this poster. Read it before the words disappear!',
 email:'We found an email the Ink Thief tried to erase. Read it carefully.',
 post:'The Ink Thief has been posting online! Read the post and what people said about it.'
};
const PART={'的':'(possessive particle, like \u2019s)','了':'(shows something is done)','着':'(shows ongoing action)','地':'(turns words into adverbs, -ly)','得':'(links a verb to how it is done)','吗':'(question word)','呢':'(question or softening word)','吧':'(suggestion: let\u2019s)','啊':'(adds feeling)','呀':'(adds feeling)','把':'(moves the object before the verb)','被':'(by; passive)','就':'(then; right away)','也':'(also; too)','都':'(all; both)','还':'(still; also)','又':'(again)','才':'(only then)','很':'(very)','在':'(at; in; is doing)'};
const ST=()=>H.S.story;
function done(id){return ST().done[id]}
function actOf(id){return Math.floor(id/PER)}
function openAct(a){ const L=H.S.level||1; const start=[0,0,2,2,4,6][L-1]; return a<=start||!!ST().boss[a-1]; }
function chapterOpen(id){ const a=actOf(id); if(!openAct(a)) return false; const first=a*PER; return id===first||!!done(id-1); }
function nextChapter(cur){ for(let a=(cur!=null?cur:0);a<ACTS.length;a++){ if(!openAct(a)) continue; for(let k=a*PER;k<Math.min(CH.length,(a+1)*PER);k++) if(!done(k)&&chapterOpen(k)) return k; if(!ST().boss[a]) return clzOK(a)?'boss'+a:'cloze'+a; } return null; }
function actProgress(a){ let n=0; for(let k=a*PER;k<(a+1)*PER;k++) if(done(k)) n++; const b=!!ST().boss[a]; return (n+(clzOK(a)?1:0)+(b?1:0))/(PER+2); }
function clzOK(a){ return !!ST().boss[a]||!!(ST().cloze||{})[a]; }
function stat(t,ok){const q=H.S.stats.cq; q[t]=q[t]||{n:0,ok:0}; q[t].n++; if(ok) q[t].ok++;}
const portrait=k=>`<div class="por">${A.npcSVG(k)}</div>`;

/* ---------- story map ---------- */
function rStory(){
  const S=H.S;
  const L=H.S.level||1, start=[0,0,2,2,4,6][L-1];
  let cur=-1; for(let a=start;a<ACTS.length;a++) if(openAct(a)&&!ST().boss[a]){cur=a;break}
  if(cur<0) for(let a=0;a<ACTS.length;a++) if(openAct(a)&&!ST().boss[a]){cur=a;break}
  if(H.S.story.view!=null&&openAct(H.S.story.view)&&!ST().boss[H.S.story.view]) cur=H.S.story.view;
  if(cur<0) cur=0;
  if(ACTS.every((_,a)=>ST().boss[a])) cur=ACTS.length-1;
  const act=ACTS[cur]; const nx=nextChapter(cur);
  const node=(id)=>{ const c=CH[id]; if(!c) return ''; const d=done(id), open=chapterOpen(id);
    return `<button class="chap ${d?'done':''} ${open&&!d?'open':''}" ${open?`onclick="G.chapter(${id})"`:''}><span class="cn">${d?'★'.repeat(d)+'☆'.repeat(3-d):open?'Play':LOCK+' Locked'}</span><b class="zh">${esc(c.title.replace(/^网上(贴文|讨论)：/,''))}</b><small>${{story:'Story',notice:'Notice',poster:'Poster',email:'Email',post:'Online post'}[c.type]||'Story'} · ${c.src==='c1'?'Reading 1':'Reading 2'}</small></button>`; };
  H.$('#app').innerHTML=`<h1><span class="fun">墨贼</span> The Ink Thief</h1>
  <div class="townbox">${A.placeSVG(cur,actProgress(cur))}<div class="acttag">Act ${cur+1} · <span class="zh">${act.zh}</span> ${act.en}</div></div>
  <div class="card"><div class="row" style="align-items:flex-start;flex-wrap:nowrap">${portrait(NPC.hua.k)}<div class="say2"><b>${NPC.hua.en}</b><p style="margin:0">${esc(act.intro)}</p></div></div>
   ${nx!=null?`<button class="btn gold big" style="margin-top:12px" onclick="${String(nx).startsWith('cloze')?`G.cloze(${String(nx).slice(5)})`:String(nx).startsWith('boss')?`G.storyBoss(${String(nx).slice(4)})`:`G.chapter(${nx})`}">${String(nx).startsWith('cloze')?'Rescue the blotted page':String(nx).startsWith('boss')?'Face the boss: '+ACTS[+String(nx).slice(4)].bossEn:'Play chapter '+(nx+1)+': '+esc(CH[nx].title.replace(/^网上(贴文|讨论)：/,''))} ›</button>`:`<p><b>You saved every word in Singapore. Champion!</b></p>`}</div>
  <h2>Act ${cur+1} chapters</h2>
  <div class="chaps">${[0,1,2,3,4].map(i=>node(cur*PER+i)).join('')}<button class="chap ${clzOK(cur)?'done':'open'}" onclick="G.cloze(${cur})"><span class="cn">${(ST().cloze||{})[cur]?'★'.repeat(ST().cloze[cur])+'☆'.repeat(3-ST().cloze[cur]):'Play'}</span><b class="zh">墨迹</b><small>Blotted page · 短文填空</small></button><button class="chap boss ${ST().boss[cur]?'done':''}" ${[0,1,2,3,4].every(i=>done(cur*PER+i))&&clzOK(cur)?`onclick="G.storyBoss(${cur})"`:''}><span class="cn">${ST().boss[cur]?'Beaten':'Boss'}</span><b class="zh">${act.boss}</b><small>${act.bossEn}</small></button></div>
  <h2 style="margin-top:18px">All acts</h2>
  <div class="acts">${ACTS.map((a,i)=>{const op=openAct(i),pr=actProgress(i);return `<button class="actrow ${op?'':'lock'} ${i===cur?'cur':''}" ${op?`onclick="G.storyAct(${i})"`:''}><span class="thumb2">${A.placeSVG(i,op?pr:0)}<i>${i+1}</i></span><span style="flex:1;text-align:left"><b><span class="zh">${a.zh}</span> ${a.en}</b><span class="bar" style="display:block"><i style="width:${pr*100}%"></i></span></span><span class="small muted">${ST().boss[i]?'Saved':op?Math.round(pr*100)+'%':LOCK+' Locked'}</span></button>`}).join('')}</div>
  <p class="small muted">Acts up to your level (Primary ${S.level||1}) are open from the start. Beat an act's boss to open the next one.</p>`;
}
function storyAct(a){ H.S.story.view=a; H.save(); H.render(); }
function storyActOld(a){
  const act=ACTS[a]; H.modal(`<h2>Act ${a+1}: <span class="zh">${act.zh}</span> ${act.en}</h2><p class="muted">${esc(act.intro)}</p><div class="chaps">${[0,1,2,3,4].map(i=>{const id=a*PER+i,c=CH[id];const d=done(id),open=chapterOpen(id);return `<button class="chap ${d?'done':''} ${open&&!d?'open':''}" ${open?`onclick="G.close();G.chapter(${id})"`:''}><span class="cn">${d?'★'.repeat(d)+'☆'.repeat(3-d):open?'Play':LOCK+' Locked'}</span><b class="zh">${esc(c.title.replace(/^网上(贴文|讨论)：/,''))}</b></button>`}).join('')}</div><button class="btn light" style="margin-top:10px" onclick="G.close()">Close</button>`);
}

/* ---------- chapter ---------- */
function chapter(id){ const c=CH[id]; const steps=['intro','talk','read']; c.qs.forEach((q,i)=>steps.push('q'+i)); if(c.qs.some(q=>q.t==='best')) steps.push('write'); steps.push('battle','reward');
  H.go('chapter',{id,steps,si:0,score:0,max:0,sel:[],build:[]}); }
function rChapter(){
  const x=H.ctx, c=CH[x.id], step=x.steps[x.si];
  const prog=`<div class="steps2">${x.steps.map((s,i)=>`<i class="${i<x.si?'on':i===x.si?'cur':''}"></i>`).join('')}</div>`;
  const top=`<div class="row between"><button class="btn small light" onclick="G.leaveChapter()">‹ Story map</button><b class="zh">${esc(c.title)}</b><span class="pill">${H.IC.coin} ${H.S.coins}</span></div>${prog}`;
  const a=ACTS[actOf(x.id)];
  if(step==='intro'){
    H.$('#app').innerHTML=top+`<div class="townbox">${A.placeSVG(actOf(x.id),actProgress(actOf(x.id)))}<div class="acttag">Chapter ${x.id+1} · <span class="zh">${a.zh}</span></div><div class="inkfoe">${A.inkSVG('')}</div></div>
    <div class="card"><div class="row" style="align-items:flex-start;flex-wrap:nowrap">${portrait(NPC.mei.k)}<div class="say2"><b>${NPC.mei.en}</b><p style="margin:0">${esc(FRAME[c.type]||FRAME.story)} First, let's ask someone nearby what they saw.</p></div></div>
    <button class="btn gold big" style="margin-top:12px" onclick="G.next()">Let's go ›</button></div>`;
    return; }
  if(step==='talk'){
    const d=DLG[c.dlg]; if(!d){ next(); return; }
    if(!x.dOpts) x.dOpts=shuffle(d.o.map((o,i)=>({o,i})));
    const lines=d.lines.map(([who,line])=>{ const gap=line.includes('（　）'); const me=who==='小明'||who==='我';
      return `<div class="bub ${me?'me':''}"><small>${esc(who)}</small><div class="zh">${gap?(x.dAns!=null?`<b>${esc(d.o[0])}</b>`:'<span class="gap">？？？</span>'):esc(line)}</div>${gap?'':`<button class="say mini" aria-label="Hear it" onclick="G.say('${esc(line)}')">${H.IC.play}</button>`}</div>`; }).join('');
    H.$('#app').innerHTML=top+`<h2>Talk to people nearby</h2><p class="muted small">完成对话 · Choose the best line to fill the gap in the conversation.</p><div class="chat">${lines}</div>
     <div class="opts zh">${x.dOpts.map((o,k)=>`<button class="opt ${x.dAns!=null?(o.i===0?'ok':(k===x.dAns?'no':'')):''}" ${x.dAns!=null?'disabled':''} onclick="G.talkAns(${k})" style="font-size:19px">${esc(o.o)}</button>`).join('')}</div>
     ${x.dAns!=null?`<div class="expl">${x.dOk?'<b>Yes!</b> ':'<b>Not quite.</b> '}${esc(d.e||'')}</div><button class="btn big" style="margin-top:10px" onclick="G.next()">Next: read the clue ›</button>`:''}`;
    return; }
  if(step==='read'){
    H.$('#app').innerHTML=top+`<h2>Read the clue</h2><p class="muted small">Tap any word to hear it and see what it means. Tap ${H.IC.play} to hear a whole paragraph.</p>${passageHTML(c)}<div class="glbar" id="gl">Tap a word for help.</div><button class="btn gold big" style="margin-top:12px" onclick="G.next()">I've read it. Find the clues ›</button>`;
    return; }
  if(step.startsWith('q')){ rQuestion(top,c,+step.slice(1)); return; }
  if(step==='write'){ rWrite(top,c); return; }
  if(step==='battle'){
    H.$('#app').innerHTML=top+`<div class="townbox">${A.placeSVG(actOf(x.id),actProgress(actOf(x.id)))}<div class="inkfoe big">${A.inkSVG('')}</div></div><div class="card"><div class="row" style="align-items:flex-start;flex-wrap:nowrap">${portrait(NPC.mei.k)}<div class="say2"><b>${NPC.mei.en}</b><p style="margin:0">An ink monster is guarding the stolen words! Answer language questions to attack it.</p></div></div><button class="btn gold big" style="margin-top:12px" onclick="G.chapterBattle()">Battle! ›</button></div>`;
    return; }
  if(step==='reward'){ rReward(top,c); return; }
}
function passageHTML(c){
  const paras=[[]];
  c.tok.forEach((t,i)=>{ if(t.length===3){ paras[paras.length-1].push({w:t[0],i}); return; }
    const bits=t[0].split('\n'); bits.forEach((bt,k)=>{ if(k>0) paras.push([]); if(bt) paras[paras.length-1].push({w:bt,i:-1}); }); });
  return '<div class="passage zh">'+paras.filter(p=>p.length).map(p=>{ const txt=p.map(t=>t.w).join('').replace(/['"\\]/g,''); return `<p><button class="say mini" aria-label="Read this paragraph" onclick="G.say('${esc(txt)}')">${H.IC.play}</button>${p.map(t=>t.i>=0?`<span class="tk" onclick="G.tk(this,${t.i})">${esc(t.w)}</span>`:esc(t.w)).join('')}</p>`; }).join('')+'</div>';
}
function tk(el,i){ const c=CH[H.ctx.id], t=c.tok[i]; document.querySelectorAll('.tk.on').forEach(x=>x.classList.remove('on')); el.classList.add('on'); H.say(t[0]);
  const en=PART[t[0]]||t[2]||''; const g=$('#gl'); if(g) g.innerHTML=`<b class="zh" style="font-size:22px">${esc(t[0])}</b> <b>${esc(t[1]||'')}</b> <span>${esc(en)}</span>`; }
function rQuestion(top,c,qi){
  const x=H.ctx, q=c.qs[qi];
  if(!x.qOpts||x.qOptsFor!==qi){ x.qOptsFor=qi; x.answered=false; x.sel=[]; x.build=[]; x.qOpts=q.t==='build'?shuffle([...q.tiles,...(q.extra||[])]):shuffle(q.o.map((o,i)=>({o,i}))); }
  const typeName={mcq:'Choose the best answer',best:'书面互动 · Choose the best message',multi:'Choose ALL the correct answers',build:'Build the answer: tap the pieces in order'}[q.t]||'';
  let body='';
  if(q.t==='mcq'||q.t==='best'){
    body=`<div class="opts one zh">${x.qOpts.map((o,k)=>`<button class="opt ${x.answered?(o.i===0?'ok':(k===x.pick?'no':'')):''}" ${x.answered?'disabled':''} style="font-size:18px;text-align:left" onclick="G.qAns(${k})">${esc(o.o)}</button>`).join('')}</div>`;
  } else if(q.t==='multi'){
    body=`<div class="opts one zh">${x.qOpts.map((o,k)=>{ const on=x.sel.includes(k); const cls=x.answered?(q.ans.includes(o.i)?'ok':(on?'no':'')):(on?'pick':''); return `<button class="opt ${cls}" ${x.answered?'disabled':''} style="font-size:18px;text-align:left" onclick="G.qToggle(${k})">${on?'☑':'☐'} ${esc(o.o)}</button>`; }).join('')}</div>${x.answered?'':`<button class="btn big" style="margin-top:10px" onclick="G.qCheck()">Check ›</button>`}`;
  } else if(q.t==='build'){
    const used=new Set(x.build);
    body=`<div class="buildline zh">${x.build.length?x.build.map((k,j)=>`<button class="tile2" ${x.answered?'disabled':''} onclick="G.bRemove(${j})">${esc(x.qOpts[k])}</button>`).join(''):'<span class="muted small">Tap the pieces below in the right order.</span>'}</div>
     <div class="tiles zh">${x.qOpts.map((t,k)=>used.has(k)?'':`<button class="tile2" ${x.answered?'disabled':''} onclick="G.bAdd(${k})">${esc(t)}</button>`).join('')}</div>${x.answered?'':`<button class="btn big" style="margin-top:10px" ${x.build.length?'':'disabled'} onclick="G.bCheck()">Check ›</button>`}`;
  }
  const after=x.answered?`<div class="expl">${x.lastOk?'<b>Clue found!</b> ':'<b>Here is the answer.</b> '}${q.t==='build'?`<span class="zh">${esc(q.tiles.join(''))}</span> `:''}<span class="small">${esc(q.e||'')}</span></div><button class="btn big" style="margin-top:10px" onclick="G.next()">Next ›</button>`:'';
  H.$('#app').innerHTML=top+`<div class="qwrap"><div class="qpass"><details ${window.innerWidth>860?'open':''}><summary>Show the passage</summary>${passageHTML(c)}</details><div class="glbar" id="gl">Tap a word for help.</div></div>
   <div class="qside"><div class="small muted">Clue ${qi+1} of ${c.qs.length} · ${typeName}</div><div class="qtext zh" style="text-align:left;font-size:22px;margin:6px 0">${esc(q.q)}</div>${body}${after}</div></div>`;
}
function mark(ok,t){ const x=H.ctx; x.answered=true; x.lastOk=ok; x.max++; if(ok){x.score++;H.sfx.ok();H.addXP(5)} else H.sfx.no(); stat(t,ok); H.logAct('q'); if(ok) H.logAct('qok'); H.save(); H.render(); }
function qAns(k){ const x=H.ctx, c=CH[x.id], q=c.qs[x.qOptsFor]; x.pick=k; mark(x.qOpts[k].i===0, c.src==='c1'?'c1':'c2-'+q.t); }
function qToggle(k){ const x=H.ctx; const i=x.sel.indexOf(k); if(i>=0) x.sel.splice(i,1); else x.sel.push(k); H.sfx.pop(); H.render(); }
function qCheck(){ const x=H.ctx, q=CH[x.id].qs[x.qOptsFor]; const picked=x.sel.map(k=>x.qOpts[k].i).sort().join(','); mark(picked===q.ans.slice().sort().join(','),'c2-multi'); }
function bAdd(k){ H.ctx.build.push(k); H.sfx.pop(); H.render(); }
function bRemove(j){ H.ctx.build.splice(j,1); H.render(); }
function bCheck(){ const x=H.ctx, q=CH[x.id].qs[x.qOptsFor]; mark(x.build.map(k=>x.qOpts[k]).join('')===q.tiles.join(''),'c2-build'); }
function talkAns(k){ const x=H.ctx; const ok=x.dOpts[k].i===0; x.dAns=k; x.dOk=ok; x.max++; if(ok){x.score++;H.sfx.ok();H.addXP(5);H.say(DLG[CH[x.id].dlg].o[0])} else H.sfx.no(); stat('dlg',ok); H.save(); H.render(); }
function next(){ const x=H.ctx; x.si++; x.qOpts=null; H.render(); scrollTo(0,0); }

/* 书面互动: write your own reply */
function rWrite(top,c){
  const q=c.qs.find(q=>q.t==='best'); const scen=q.q.replace(/^书面互动：/,'').replace(/[，,]?(哪一|哪个|哪条|哪封)[^。？]*[？?]$/,'').replace(/[，,]$/,'');
  const kind=/短信|信息|简讯/.test(q.q)?'message':/贴文|留言/.test(q.q)?'post':'email';
  const draft=H.ctx.draft||'';
  const checks=[['称呼','A greeting with the person\u2019s name (e.g. 林老师您好)'],['目的','Say clearly why you are writing'],['内容','Give the important details (when, where, what)'],['礼貌','Polite words (请, 谢谢)'],['署名','Your name at the end']];
  H.$('#app').innerHTML=top+`<h2>书面互动 · Write your own ${kind}</h2><p class="muted small">This is like the 书面互动 question in Paper 2. Write a short reply, then compare it with the model.</p>
  <div class="card"><b>Your task:</b> <span class="zh" style="font-size:19px">${esc(scen)}。</span></div>
  <textarea id="wr" class="zh" rows="6" placeholder="在这里写…" style="width:100%;font-size:19px;border-radius:14px;border:2px solid #eadfcd;padding:12px" oninput="G.wrCount()">${esc(draft)}</textarea>
  <div class="row between small muted"><span id="wc">${[...draft.replace(/\s/g,'')].length} characters</span><span>Aim for 30 or more</span></div>
  <div class="card" style="margin-top:10px"><b>Checklist</b>${checks.map((k,i)=>`<label class="ck2"><input type="checkbox" id="ck${i}"> <span class="zh">${k[0]}</span> ${esc(k[1])}</label>`).join('')}</div>
  ${H.ctx.showModel?`<div class="expl"><b>Model answer</b><div class="zh" style="font-size:18px;margin-top:4px">${esc(q.o[0])}</div></div><button class="btn gold big" style="margin-top:10px" onclick="G.wrDone()">Save to my notebook and continue ›</button>`:`<div class="row" style="margin-top:6px"><button class="btn" onclick="G.wrModel()">Compare with the model ›</button><button class="btn light" onclick="G.next()">Skip for now</button></div>`}`;
}
function wrCount(){ const v=($('#wr')||{}).value||''; H.ctx.draft=v; const w=$('#wc'); if(w) w.textContent=[...v.replace(/\s/g,'')].length+' characters'; }
function wrModel(){ wrCount(); if([...(H.ctx.draft||'').replace(/\s/g,'')].length<10){ H.toast('Write a little more first'); return; } H.ctx.showModel=true; H.render(); }
function wrDone(){ const c=CH[H.ctx.id]; const t=(H.ctx.draft||'').trim(); if(t){ H.S.notes.unshift({ch:c.title,text:t,ts:Date.now()}); H.S.notes=H.S.notes.slice(0,40); const real=[...t].filter(ch=>/[\u4e00-\u9fff]/.test(ch)).length>=15; H.addXP(real?25:5); if(real) H.S.coins+=10; stat('write',true); } H.save(); next(); }

/* ink battles */
function chapterBattle(){ const x=H.ctx; const back={...x}; const a=ACTS[actOf(x.id)];
  H.go('battle',{g:a.g,gym:false,story:true,title:'Ink monster',scene:A.placeSVG(actOf(x.id),actProgress(actOf(x.id))),me:H.myTeamForBattle(),foe:[{c:'墨',el:'墨',st:0,hp:100,ink:true,name:'墨怪'}],gr:ACT_G[actOf(x.id)],qs:[],qi:0,mi:0,fi:0,log:'An ink monster blocks the way!',
    onEnd:win=>{ if(win){ H.sfx.win(); back.si++; back.won=true; H.go('chapter',back); } else { H.modal(`<div class="center"><h2>The ink monster got away!</h2><p>Every question makes your beasts stronger. Try again?</p><button class="btn gold big" onclick="G.close();G.chapterBattleRetry()">Battle again ›</button></div>`); H.__back=back; } },
    onLeave:()=>H.go('chapter',back)}); }
function chapterBattleRetry(){ H.go('chapter',H.__back); chapterBattle(); }
function storyBoss(a){ const act=ACTS[a]; const names=[act.boss+'甲',act.boss+'乙',act.boss]; const foe=names.map((n,i)=>({c:'墨',el:'墨',st:i===2?2:1,hp:100,ink:true,name:n}));
  H.pickTeam(foe,'Boss: '+act.bossEn,'Ink monsters have no element, so no type is stronger. Bring your most evolved, awake beasts!',me=>H.go('battle',{g:act.g,gym:true,story:true,title:'Boss: '+act.bossEn,scene:A.placeSVG(a,actProgress(a)),me,foe,gr:ACT_G[a],qs:[],qi:0,mi:0,fi:0,log:act.boss+' appears!',
   onEnd:win=>{ if(!win){ H.modal(`<div class="center"><h2>${act.boss} is too strong for now</h2><p>Wake up your beasts and evolve them, then come back. Evolved beasts hit harder!</p><button class="btn gold big" onclick="G.close();G.go('story')">Back to the story ›</button></div>`); return; }
     ST().boss[a]=1; H.S.coins+=80; H.addXP(150); H.activity('story'); H.save(); H.sfx.win();
     H.modal(`<div class="center"><h2>${act.bossEn} defeated!</h2><div style="max-width:380px;margin:0 auto;border-radius:16px;overflow:hidden">${A.placeSVG(a,1)}</div><p>The words are back in <b>${act.en}</b>! ${a<ACTS.length-1?`Act ${a+2}: <b>${ACTS[a+1].en}</b> is now open.`:'You saved all of Singapore from the Ink Thief!'}</p><p class="muted">+80 coins · +150 XP</p><button class="btn gold big" onclick="G.close();G.go('story')">Continue ›</button></div>`); },
   onLeave:()=>H.go('story')})); }

/* reward: an egg hatches into a rescued beast */
function rReward(top,c){
  const x=H.ctx; const stars=x.max?(x.score/x.max>=0.9?3:x.score/x.max>=0.6?2:1):1;
  if(!x.rewarded){ x.rewarded=true; const prev=done(x.id)||0; ST().done[x.id]=Math.max(prev,stars); x.gain=prev?(stars>prev?(stars-prev)*10:5):15+stars*5; H.S.coins+=x.gain; H.addXP(40+stars*10); H.activity('story'); H.logAct('story');
    const pool=[...c.title,...c.tok.map(t=>t[0]).join('')].filter(ch=>H.BY[ch]&&!H.S.team[ch]);
    x.beast=pool[0]||null;
    if(x.beast){ H.S.team[x.beast]={box:1,due:H.dayStart()+H.DAY,rv:0,ok:0,words:[],caught:Date.now(),miss:0,story:1}; H.S.stats.ct++; }
    H.save(); }
  const b=x.beast&&H.BY[x.beast];
  H.$('#app').innerHTML=top+`<div class="center"><h1>Chapter saved!</h1><div class="stars3">${[1,2,3].map(i=>`<span class="${i<=stars?'on':''}">★</span>`).join('')}</div><p>${x.score} of ${x.max} right first time · +${x.gain} coins${(done(x.id)||0)&&x.gain===5?' (replay)':''}</p>
   <div id="egg" class="egg" onclick="G.hatch()">${b?A.eggSVG(false):''}</div>${b?'<p><b>A rescued egg! Tap it to hatch.</b></p>':''}
   <div id="hatched"></div>
   <div class="row" style="justify-content:center;margin-top:10px"><button class="btn gold" onclick="G.go('story')">Back to the story ›</button>${stars<3?`<button class="btn light" onclick="G.chapter(${x.id})">Play again for 3 stars</button>`:''}</div></div>`;
}
function hatch(){ const x=H.ctx; if(!x.beast||x.hatched) return; const e=$('#egg'); e.innerHTML=A.eggSVG(true); H.sfx.pop();
  setTimeout(()=>{ x.hatched=true; const b=H.BY[x.beast]; H.sfx.evo(); H.say(x.beast); e.innerHTML=`<div class="pop">${A.beastSVG(x.beast,b.el,0,{mood:'happy'})}</div>`; $('#hatched').innerHTML=`<p><b class="zh" style="font-size:24px">${x.beast}</b> <b>${esc(b.py)}</b> · ${esc(b.en.split(';')[0])} joined your team! It will get sleepy tomorrow, so remember how to write it.</p>`; },700); }
function leaveChapter(){ H.go('story'); }

/* parent screen extras */
H.EXTRA_PARENT.push(()=>{ const q=H.S.stats.cq; const T={cloze:'Fill in the blanks 短文填空',c1:'Reading 1 阅读理解一',dlg:'Dialogues 完成对话','c2-mcq':'Reading 2 阅读理解二','c2-multi':'Reading 2 (choose all)','c2-build':'Reading 2 (build the answer)','c2-best':'书面互动 (choose the best)'};
  const done=Object.keys(ST().done).length;
  const notes=H.S.notes.slice(0,5);
  return `<div class="card"><h3>Story: comprehension practice</h3><p>${done} of ${CH.length} chapters done · ${Object.keys(ST().boss).length} of ${ACTS.length} acts saved</p>
   ${Object.keys(T).map(k=>{const x=q[k];if(!x)return'';return `<div class="typebar"><span>${T[k]}</span><span class="t"><i style="width:${x.ok/x.n*100}%;background:#1f9d8a"></i></span><span>${Math.round(x.ok/x.n*100)}%</span></div>`}).join('')||'<p class="small muted">No chapters played yet.</p>'}
   ${notes.length?`<h3 style="margin-top:12px">Written replies (书面互动)</h3>${notes.map(n=>`<div class="expl"><b class="zh">${esc(n.ch)}</b> <span class="small muted">${new Date(n.ts).toLocaleDateString()}</span><div class="zh">${esc(n.text)}</div></div>`).join('')}`:''}</div>`; });

/* ---------- 短文填空: ink blots cover words in a passage ---------- */
const CZ=(window.BANK_P2&&window.BANK_P2.cloze)||[];
function clozePick(gr){ const main=[0,1,1,2,3,4][gr-1], also=[0,1,2,2,3,3][gr-1], h=ST().clz||{};
  return CZ.map((c,i)=>({i,l:c.l,n:(h[i]||{}).n||0})).filter(o=>o.l===main||o.l===also).sort((a,b)=>a.n-b.n||(b.l===main)-(a.l===main)||Math.random()-.5)[0].i; }
function cloze(a){ const act=a==null?null:+a; const id=clozePick(Math.max(H.S.level||1,act==null?1:ACT_G[act])); const c=CZ[id];
  H.go('cloze',{id,act,cur:0,ans:c.blanks.map(()=>null),ops:c.blanks.map(b=>shuffle([...b.o])),checked:false}); }
function clzParts(c,fn){ return c.text.split('\n').map(p=>'<p>'+p.split(/(\{\d\})/).map(s=>/^\{\d\}$/.test(s)?fn(+s[1]-1):esc(s)).join('')+'</p>').join(''); }
function rCloze(){ const x=H.ctx, c=CZ[x.id], full=x.ans.every(v=>v!=null), n=c.blanks.length;
  const txt=clzParts(c,k=>{ const v=x.ans[k], ok=v===c.blanks[k].o[0]; return `<button class="blot ${x.checked?(ok?'ok':'no'):v!=null?'fill':''} ${!x.checked&&x.cur===k?'cur':''}" ${x.checked?'disabled':''} aria-label="Blank ${k+1}${v?': '+esc(v):''}" onclick="G.clzGo(${k})">${x.checked&&!ok?`<s>${esc(v)}</s>&nbsp;${esc(c.blanks[k].o[0])}`:v!=null?esc(v):k+1}</button>`; });
  const whole=c.text.replace(/\{(\d)\}/g,(_,d)=>c.blanks[d-1].o[0]).replace(/['"\\\n]/g,'');
  const side=x.checked?`<h2 style="margin-top:0">${x.right===n?'Page rescued!':'Page repaired'}</h2><div class="stars3">${[1,2,3].map(i=>`<span class="${i<=x.stars?'on':''}">★</span>`).join('')}</div><p><b>${x.right} of ${n}</b> correct · +${x.gain} coins</p>
     ${c.blanks.map((b,k)=>`<div class="expl"><b>${k+1}. <span class="zh">${esc(b.o[0])}</span></b> ${x.ans[k]===b.o[0]?'✓':'<span class="small muted">you chose <span class="zh">'+esc(x.ans[k])+'</span></span>'}<div class="small">${esc(b.e||'')}</div></div>`).join('')}
     <button class="btn light" style="margin-top:10px" onclick="G.say('${esc(whole)}')">${H.IC.play} Listen to the page</button> <button class="btn gold big" style="margin-top:10px" onclick="G.go('${x.act==null?'camp':'story'}')">Done ›</button>`
   :`<div class="small muted">Blank ${x.cur+1} of ${n} · Choose the best word</div><div class="opts zh" style="margin-top:8px">${x.ops[x.cur].map((o,k)=>`<button class="opt ${x.ans[x.cur]===o?'pick':''}" onclick="G.clzPick(${k})">${esc(o)}</button>`).join('')}</div>
     ${full?`<p class="small muted" style="margin:10px 0 0">All filled in. Tap any word in the page to change it, then check.</p><button class="btn gold big" style="margin-top:10px" onclick="G.clzCheck()">Check my answers ›</button>`:'<p class="small muted" style="margin:10px 0 0">Read the whole page first. The words after a blank often give the clue.</p>'}`;
  H.$('#app').innerHTML=`<div class="row between"><button class="btn small light" onclick="G.go('${x.act==null?'camp':'story'}')">‹ Leave</button><b class="zh">${esc(c.title)}</b><span class="pill">${H.IC.coin} ${H.S.coins}</span></div>
   <p class="muted small" style="margin:10px 0">短文填空 · The Ink Thief blotted out ${n} words. Put them back to rescue the page.</p>
   <div class="qwrap"><div class="passage zh clz">${txt}</div><div class="card">${side}</div></div>`; }
function clzGo(k){ H.ctx.cur=k; H.sfx.pop(); H.render(); }
function clzPick(k){ const x=H.ctx; x.ans[x.cur]=x.ops[x.cur][k]; H.sfx.pop(); const nx=x.ans.findIndex(v=>v==null); if(nx>=0) x.cur=nx; H.render(); }
function clzCheck(){ const x=H.ctx, c=CZ[x.id]; if(x.checked||x.ans.some(v=>v==null)) return; x.checked=true; x.right=0;
  c.blanks.forEach((b,k)=>{ const ok=x.ans[k]===b.o[0]; if(ok) x.right++; stat('cloze',ok); H.logAct('q'); if(ok) H.logAct('qok'); });
  const r=x.right/c.blanks.length; x.stars=r===1?3:r>=.6?2:1; const s=ST(); s.clz=s.clz||{}; s.cloze=s.cloze||{}; const h=s.clz[x.id]||{n:0,b:0};
  x.gain=h.n?(x.stars>h.b?(x.stars-h.b)*5:3):5+x.stars*5; s.clz[x.id]={n:h.n+1,b:Math.max(h.b,x.stars)}; if(x.act!=null) s.cloze[x.act]=Math.max(s.cloze[x.act]||0,x.stars);
  H.S.coins+=x.gain; H.addXP(15+x.right*5); H.activity('cloze'); H.save(); if(r>=.6) H.sfx.win(); else H.sfx.ok(); H.render(); scrollTo(0,0); }
Object.assign(window.G,{cloze,clzGo,clzPick,clzCheck});

Object.assign(H.EXTRA,{cloze:rCloze,story:rStory,chapter:rChapter});
Object.assign(window.G,{chapter,next,talkAns,qAns,qToggle,qCheck,bAdd,bRemove,bCheck,tk,wrCount,wrModel,wrDone,chapterBattle,chapterBattleRetry,storyBoss,storyAct,hatch,leaveChapter});
})();
