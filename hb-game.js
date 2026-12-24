/* 字兽 Hanzi Beasts — game logic (stage 1: catch, care, evolve, battle) */
(function(){
'use strict';
const A=window.HBART, DATA=window.BEAST_DATA;
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const DAY=864e5;
const todayKey=(t)=>{const d=t?new Date(t):new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dayStart=()=>{const d=new Date();d.setHours(0,0,0,0);return d.getTime()};

/* ---------- data ---------- */
const BY={}, LIST=[];
DATA.chars.forEach(r=>{const o={c:r[0],py:r[1],en:r[2]||'',g:r[3],li:r[4],el:r[5],words:r[6].map(w=>({w:w[0],py:w[1],en:w[2]||'',src:w[3]}))};BY[o.c]=o;LIST.push(o)});
const LESSONS=DATA.lessons;
const POOL={};LIST.forEach(o=>{(POOL[o.g]=POOL[o.g]||[]).push(o)});
const MCQ=(window.BANK_P2&&window.BANK_P2.mcq)||[];
const TYPE_NAME={mean:'Word meanings 词义',py:'Pinyin 拼音',zi:'Characters 字形',ci:'Words 词语',dp:'Word pairs 搭配',cy:'Idioms 成语',jz:'Sentences 句子',hz:'Pinyin to character 看拼音',gp:'Fill in the character 填空',lc:'Measure words 量词',fy:'Opposites 反义词',jy:'Similar words 近义词',lis:'Listening 听音'};
const TYPE_INS={mean:'What does this word mean?',py:'Choose the correct pinyin for the underlined character.',zi:'Choose the correct character for the blank.',ci:'Choose the best word for the blank.',dp:'Choose the word that goes best with it.',cy:'Choose the correct idiom.',jz:'Choose the correct answer.',hz:'Which character is it? Read the pinyin.',gp:'Choose the character that completes the sentence.',lc:'Choose the correct measure word 量词.',fy:'Choose the opposite 反义词.',jy:'Choose the word with a similar meaning 近义词.',lis:'Listen. Which word did you hear?'};
const GYM=[{n:'小林',en:'Leader Lin'},{n:'阿河',en:'Leader He'},{n:'火老师',en:'Teacher Huo'},{n:'雷哥',en:'Big Brother Lei'},{n:'沙姐',en:'Sister Sha'},{n:'云王',en:'Cloud King'}];
const INTERVALS=[0,1,2,4,7,14,30,60];
const GYM_NEED=8;
const GYM_SAY=['Every tree was once a tiny seed. Show me how you have grown!','Splash! My team flows around any attack.','Class is in session! Today’s lesson: FIRE!','Hmph. You look small. ...Did you eat breakfast? Good. Now fight!','I have crossed three deserts. Can you cross me?','Few climb this high. Show me all five elements, young trainer.'];

/* ---------- save ---------- */
const KEY='hb_save_v1';
function fresh(){return {v:1,level:0,music:true,packs:{},story:{done:{},boss:{}},notes:[],qh:{},name:'',starter:null,team:{},lead:null,coins:30,xp:0,lvl:1,streak:{n:0,last:null,fz:1},day:{d:null,t:{feed:0,catch:0,battle:0,word:0},due0:0,rew:0},gyms:{},stats:{ct:0,cp:0,rv:0,rvok:0,bq:0,bok:0,ty:{},recent:[],wl:0,cq:{},sh:0},log:{},sound:true,created:Date.now()}}
let S=fresh();
try{const raw=localStorage.getItem(KEY); if(raw){ const o=JSON.parse(raw); S=Object.assign(fresh(),o); S.stats=Object.assign(fresh().stats,o.stats||{}); S.story=Object.assign({done:{},boss:{}},o.story&&o.story.done?o.story:{}); S.packs=o.packs||{}; S.notes=o.notes||[]; } }catch(e){}
const FX=new Proxy({},{get:(_,k)=>(...a)=>window.HBFX&&HBFX[k]?HBFX[k](...a):undefined}); // effects layer (hb-fx.js), optional
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){} FX.coins()}

/* ---------- sound & speech ---------- */
let AC=null;
function tone(f,d,type,v,when){ if(!S.sound) return; try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=type||'triangle';o.frequency.value=f;o.connect(g);g.connect(AC.destination);const t=AC.currentTime+(when||0);g.gain.setValueAtTime(v||.12,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.start(t);o.stop(t+d)}catch(e){} }
const sfx={ok:()=>{tone(660,.14);tone(990,.18,'triangle',.1,.07)},no:()=>tone(190,.2,'square',.05),pop:()=>tone(880,.07,'sine',.09),win:()=>[523,659,784,1046].forEach((f,i)=>tone(f,.25,'triangle',.12,i*.1)),hit:()=>tone(130,.2,'sawtooth',.08),evo:()=>[392,494,587,784,988,1175].forEach((f,i)=>tone(f,.3,'triangle',.11,i*.12))};
/* One voice for the whole game. iPads list several robotic "character" voices (Eddy, Flo, Grandma...) before the natural
   Mandarin one, so voices are ranked instead of taking the first. A grown-up can choose another in Settings. */
let zhVoice=null;
const ROBOT=/eloquence|espeak|\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;
function voiceScore(v){ const n=v.name+' '+v.voiceURI; let s=0; if(!/^(zh|cmn)/i.test(v.lang)||/HK|TW|yue|Hant/i.test(v.lang)) return -999;
  if(ROBOT.test(n)) s-=100; if(/premium|enhanced|高音质|优化|natural|neural/i.test(n)) s+=30; if(/ting-?ting|婷婷|li-?mu|lilian|yu-?shu|xiaoxiao|xiaoyi/i.test(n)) s+=15; if(/google/i.test(n)) s+=10; if(v.localService) s+=2; if(!navigator.onLine&&!v.localService) s-=60; return s; }
function zhVoices(){ try{ const l=speechSynthesis.getVoices().filter(v=>voiceScore(v)>-999).sort((a,b)=>voiceScore(b)-voiceScore(a)), good=l.filter(v=>voiceScore(v)>-50); return good.length?good:l; }catch(e){ return []; } }
function pickVoice(){ const l=zhVoices(); return zhVoice=(l.find(v=>v.voiceURI===S.voice)||l[0]||null); }
const canHear=()=>zhVoices().length>0;
const RATE=0.85;
/* lines: [text, pitch]. Long text goes sentence by sentence, because some browsers stop after 15 seconds. */
let sayN=0;
function speakParts(lines,opt){ opt=opt||{}; const n=++sayN; try{ if(window.HBMUSIC&&HBMUSIC.speaking) HBMUSIC.speaking(900);
    const busy=speechSynthesis.speaking||speechSynthesis.pending; if(busy) speechSynthesis.cancel(); const v=pickVoice(), out=[];
    lines.forEach(([t,p])=>{ t=String(t).replace(/["“”'‘’【】\[\]]/g,'').replace(/（\s*）|_+|＿+/g,'，'); (t.length>40?t.split(/(?<=[。！？；\n])/):[t]).forEach(x=>{ if(/[\u4e00-\u9fff0-9]/.test(x)) out.push([x.trim(),p||1]); }); });
    const go=()=>{ if(n!==sayN) return; out.forEach(([t,p],i)=>{ const u=new SpeechSynthesisUtterance(t); u.lang='zh-CN'; if(v) u.voice=v; u.rate=opt.rate||RATE; u.pitch=p; if(i===out.length-1&&opt.end) u.onend=()=>{ if(n===sayN) opt.end(); }; speechSynthesis.speak(u); }); };
    if(busy) setTimeout(go,80); else go(); }catch(e){} }
function hush(){ sayN++; try{speechSynthesis.cancel()}catch(e){} }
try{ speechSynthesis.getVoices(); }catch(e){}
/* a character with more than one reading is read inside a word: 乐 as 快乐, 地 as 土地 */
const SAYW=window.HB_SAY||{};
function say(t){ speakParts([[SAYW[t]||t,1]]); }
function voiceCard(){ const l=zhVoices(), cur=pickVoice(); const nm=v=>v.name.replace(/\s*\(.*\)|（.*）/g,'').replace(/^Microsoft |^Google /,'')||v.name;
  return `<div class="card"><h2>Chinese voice</h2>${!l.length?'<p class="muted">This device has no Mandarin voice yet. On an iPad, add one in the Settings app: search for “Voices”, then choose Chinese (China mainland).</p>':`<p class="muted small">Every word in the game uses this one voice. Tap to hear it.</p><div class="row">${l.slice(0,6).map((v,i)=>`<button class="btn ${v===cur?'':'light'}" onclick="G.setVoice(${i})">${esc(nm(v))}${v===cur?' ✓':''}</button>`).join('')}</div>${ROBOT.test(cur.name+cur.voiceURI)?'<p class="small">Only robotic voices were found. For a natural one, open the iPad’s Settings app, search for “Voices”, choose Chinese (China mainland) and download a voice.</p>':''}`}
  <div class="row" style="margin-top:10px"><button class="btn light" onclick="G.togEar()">Listening questions: ${S.ear===false?'off':'on'}</button></div></div>`; }
function setVoice(i){ const v=zhVoices()[i]; if(!v) return; S.voice=v.voiceURI; save(); render(); say('你好！我们一起学华文。'); }
function togEar(){ S.ear=S.ear===false; save(); render(); }
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2200)}

/* ---------- icons (drawn, no emoji) ---------- */
const IC={gear:`<svg width="22" height="22" viewBox="0 0 24 24"><path d="M10 2h4l.6 2.700 2.300 1 2.400-1.500 2.800 2.800-1.500 2.400 1 2.300 2.400.6v3l-2.700.6-1 2.300 1.500 2.400-2.800 2.800-2.400-1.500-2.300 1L13.700 23h-3.400l-.6-2.700-2.300-1L5 20.800 2.200 18l1.500-2.400-1-2.300L0 12.700v-3l2.700-.6 1-2.300L2.200 4.400 5 1.600l2.400 1.500 2.300-1z" transform="translate(1.300 1) scale(.89)" fill="#b9c4d2" stroke="#2d3142" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.600" fill="#fff" stroke="#2d3142" stroke-width="1.600"/></svg>`,bag:`<svg width="22" height="22" viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6z" fill="#ffd23f" stroke="#2d3142" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 10V6a3 3 0 0 1 6 0v4" fill="none" stroke="#2d3142" stroke-width="1.6" stroke-linecap="round"/></svg>`,
 coin:'<svg class="coinic" width="20" height="20" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#f6c343" stroke="#b7791f" stroke-width="1.6"/><path d="M10 9h4M10 12h4M12 9v6" stroke="#b7791f" stroke-width="1.6" stroke-linecap="round"/></svg>',
 flame:'<svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 2.5c1 3.5 5.5 5.5 5.5 10.5a5.5 5.5 0 0 1-11 0c0-2.6 1.4-4 2.4-5 .2 1.6 1 2.6 2 3-.6-3 0-6 1.1-8.5z" fill="#ff8a3d" stroke="#c2410c" stroke-width="1.4"/><path d="M12 12c.8 1.7 2.6 2.4 2.6 4.4a2.6 2.6 0 0 1-5.2 0c0-1.4 1.2-2.4 2.6-4.4z" fill="#ffd23f"/></svg>',
 star:'<svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.4l-5.8 3 1.1-6.4-4.7-4.6 6.5-.9z" fill="#ffc62e" stroke="#c98a00" stroke-width="1.4" stroke-linejoin="round"/></svg>',
 shield:'<svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 2.5 20 5.5v6c0 5-3.6 8.6-8 10-4.4-1.4-8-5-8-10v-6z" fill="#7b8cff" stroke="#3b3f8f" stroke-width="1.4"/></svg>',
 note:on=>`<svg width="20" height="20" viewBox="0 0 24 24"><path d="M9 18V5l11-2v13" fill="none" stroke="${on?'#6d5bd0':'#9aa0b8'}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6.5" cy="18" r="2.8" fill="${on?'#6d5bd0':'#9aa0b8'}"/><circle cx="17.5" cy="16" r="2.8" fill="${on?'#6d5bd0':'#9aa0b8'}"/>${on?'':'<path d="M3 3 21 21" stroke="#e5484d" stroke-width="2.4" stroke-linecap="round"/>'}</svg>`,
 chest:'<svg width="90" height="80" viewBox="0 0 90 80"><rect x="8" y="34" width="74" height="40" rx="6" fill="#c98b5a" stroke="#2d3142" stroke-width="3"/><path d="M8 38 Q45 0 82 38Z" fill="#e0a070" stroke="#2d3142" stroke-width="3"/><rect x="8" y="34" width="74" height="8" fill="#f2c230" stroke="#2d3142" stroke-width="3"/><rect x="38" y="36" width="14" height="18" rx="3" fill="#f2c230" stroke="#2d3142" stroke-width="3"/><path d="M45 4 l3 8 M30 8 l5 7 M60 8 l-5 7" stroke="#ffd23f" stroke-width="3" stroke-linecap="round"/></svg>',
 play:'<svg width="16" height="16" viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>',
 badge:g=>`<svg width="28" height="28" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="${['#ffc83d','#53b3f5','#5fc27a','#b9c4d2','#e0a070','#a78bfa'][g-1]}" stroke="#2d3142" stroke-width="1.6"/><path d="M12 6.5l1.7 3.4 3.8.5-2.7 2.7.6 3.7L12 15l-3.4 1.8.6-3.7-2.7-2.7 3.8-.5z" fill="#fff"/></svg>`,
 tab:{camp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 20 12 4l9 16Z"/><path d="M12 20v-6l-3 6m3-6 3 6"/></svg>',
  explore:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/></svg>',
  team:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="6" cy="10" r="2.4"/><circle cx="10" cy="6" r="2.4"/><circle cx="14" cy="6" r="2.4"/><circle cx="18" cy="10" r="2.4"/><path d="M12 11c3 0 6 4.5 5 7-1 2-3.5 1-5 1s-4 1-5-1c-1-2.5 2-7 5-7z"/></svg>',
  dex:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M9 8h6M9 12h4"/></svg>',
  academy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M2 9 12 4l10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v6"/></svg>',
  story:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M4 19V6a2 2 0 0 1 2-2h12v15H6a2 2 0 0 0-2 2"/><path d="M14 4v7l-2-1.5L10 11V4"/></svg>',
  more:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="19" cy="12" r="2.2"/></svg>'}
};
const speakBtn=(t,label)=>`<button class="say" onclick="G.say('${esc(t)}')">${IC.play}${label?' '+esc(label):''}</button>`;

/* ---------- progression helpers ---------- */
const now=()=>Date.now();
/* Evolution: 字 Baby → 词 Word form → 成语/大师 Master form. Stages never go down. */
function evoNeed(c){const b=BY[c];const T=b.words.length;const hasIdiom=b.words.some(w=>w.src==='cy');
  return [null,{words:1,mem:1},{words:Math.min(3,Math.max(1,T)),mem:3,idiom:hasIdiom}]}
function evoMet(c,st){const e=S.team[c];if(!e)return false;const n=evoNeed(c)[st];const b=BY[c];
  if(e.words.length<n.words||(e.ok||0)<n.mem) return false;
  if(n.idiom&&!e.words.some(w=>(b.words.find(x=>x.w===w)||{}).src==='cy')) return false;
  return true}
function stageOf(c){const e=S.team[c];if(!e)return 0;if(e.st==null){let st=0;if(evoMet(c,1))st=1;if(st===1&&evoMet(c,2))st=2;e.st=st}return e.st}
function checkEvolve(c){const e=S.team[c];if(!e)return null;const st0=stageOf(c);let st=st0;while(st<2&&evoMet(c,st+1))st++;if(st>st0){e.st=st;S.coins+=st===2?30:15;S.stats.evo=(S.stats.evo||0)+1;save();return {c,from:st0,to:st}}return null}
const FORM=['Baby 字','Word form 词','Master form 大师'];
const MOVES={'火':['火花 Spark','火焰冲 Flame Rush','烈火龙卷 Fire Tornado'],'水':['水泡 Bubble','水波冲 Wave Rush','大海啸 Tsunami'],'木':['叶片 Leaf Cut','藤鞭 Vine Whip','森林之怒 Forest Fury'],'金':['金针 Gold Needle','钢铁拳 Steel Punch','雷霆剑 Thunder Sword'],'土':['小石子 Pebble','地震拳 Quake Punch','山崩 Landslide']};
const isDue=c=>{const e=S.team[c];return e&&e.due<=now()};
const dueList=()=>Object.keys(S.team).filter(isDue).sort((a,b)=>S.team[a].due-S.team[b].due);
const caughtIn=g=>(POOL[g]||[]).filter(o=>S.team[o.c]).length;
const regionOpen=g=>g===1||g<=(S.level||1)||!!S.gyms[g-1];
const curRegion=()=>{let g=1;for(let k=1;k<=6;k++) if(regionOpen(k)) g=k; return g};
const homeRegion=()=>{const L=S.level||1; for(let k=L;k<=6;k++){ if(!regionOpen(k)) return k-1; if(caughtIn(k)<(POOL[k]||[]).length) return k; } return curRegion()};
const xpNeed=l=>100+l*40;
function addXP(n){S.xp+=n;let up=false;while(S.xp>=xpNeed(S.lvl)){S.xp-=xpNeed(S.lvl);S.lvl++;up=true}if(up){setTimeout(()=>{sfx.win();toast('Level up! You are now trainer level '+S.lvl)},600)}}
function logAct(k,n){const d=todayKey();S.log[d]=S.log[d]||{};S.log[d][k]=(S.log[d][k]||0)+(n||1);const keys=Object.keys(S.log).sort();while(keys.length>60)delete S.log[keys.shift()]}
function touchDay(){
  const d=todayKey();
  if(S.day.d!==d){ S.day={d,t:{feed:0,catch:0,battle:0,word:0},due0:dueList().length,rew:0}; }
}
function activity(kind){
  touchDay(); S.day.t[kind]=(S.day.t[kind]||0)+1;
  const d=todayKey();
  if(S.streak.last!==d){
    const y=todayKey(now()-DAY), y2=todayKey(now()-2*DAY);
    if(S.streak.last===y) S.streak.n++;
    else if(S.streak.last===y2&&S.streak.fz>0){S.streak.fz--;S.streak.n++;setTimeout(()=>toast('A streak shield saved your streak!'),400)}
    else S.streak.n=1;
    S.streak.last=d;
    if(S.streak.n>0&&S.streak.n%7===0&&S.streak.fz<2){S.streak.fz++;setTimeout(()=>toast(S.streak.n+'-day streak! You earned a streak shield.'),900)}
  }
  checkPlan(); save();
}
function planTasks(){
  touchDay(); const t=S.day.t, due0=S.day.due0, dueNow=dueList().length;
  const tasks=[];
  const newbie=Object.keys(S.team).length<4&&!due0;
  if(due0>0) tasks.push({k:'feed',n:'Wake up your sleepy beasts',s:dueNow?dueNow+' beast'+(dueNow>1?'s are':' is')+' sleepy':'All awake!',done:dueNow===0||t.feed>=Math.min(8,due0)});
  else if(!newbie) tasks.push({k:'word',n:'Teach a beast a new word',s:'Words make beasts evolve',done:t.word>=1});
  tasks.push({k:'catch',n:'Catch 2 new beasts',s:Math.min(t.catch,2)+' of 2',done:t.catch>=2});
  tasks.push({k:'battle',n:'Beat your rival',s:'阿宝 Bao wants a battle',done:(t.bao||0)>=1});
  const HALLS=[['Story Forge','writing 作文'],['Echo Cave','speaking 口试'],['Whisper Woods','listening 听力']];
  const dn=Math.floor(dayStart()/DAY+.5), turn=dn%3;
  if(turn===0) tasks.push({k:'story',n:'Play a story chapter',s:'墨贼 The Ink Thief',done:(t.story||0)>=1});
  else if(turn===1) tasks.push({k:'cloze',n:'Rescue a blotted page',s:'短文填空 · fill in the missing words',done:(t.cloze||0)>=1});
  else { const h=HALLS[Math.floor(dn/3)%3]; tasks.push({k:'academy',n:'Train in the '+h[0],s:'Academy · '+h[1],done:(t.academy||0)>=1}); }
  return tasks;
}
function checkPlan(){const tk=planTasks();if(tk.every(x=>x.done)&&!S.day.rew){S.day.rew=1;S.coins+=30;addXP(30);setTimeout(()=>{sfx.win();toast("Today's adventure complete! +30 coins")},700)}}

/* ---------- navigation ---------- */
let screen='camp', ctx={}; const EXTRA={}, EXTRA_PARENT=[];
const TRACK={arena:'battle',listen:'off',echo:'off',convo:'off',academy:'story',hall:'story',forge:'story',phrases:'story',battle:'battle',chapter:'story',story:'story',cloze:'story',catch:'explore',swarm:'explore',feed:'explore',region:'explore',explore:'explore'};
function music(){ if(!window.HBMUSIC) return; const tr=TRACK[screen]||'camp'; if(tr==='off'){ HBMUSIC.enable(false); return; } HBMUSIC.enable(S.music!==false); HBMUSIC.setTrack(tr); }
function go(s,c){screen=s;ctx=c||{};render();scrollTo(0,0)}
function tabs(){
  const t=$('#tabs'); const show=S.starter&&['camp','explore','team','dex','more','region','parent','story','academy','phrases','hall'].includes(screen);
  t.classList.toggle('hide',!show); if(!show) return;
  const due=dueList().length;
  const cur={region:'explore',parent:'camp',more:'camp',dex:'team',phrases:'academy',hall:'academy'}[screen]||screen;
  t.innerHTML=[['camp','Camp'],['explore','Explore'],['story','Story'],['academy','Academy'],['team','Team']].map(([k,n])=>`<button class="${cur===k?'on':''}" onclick="G.go('${k}')">${IC.tab[k]}${n}${k==='team'&&due?`<i class="dot">${due}</i>`:''}</button>`).join('');
}
function render(){
  touchDay();
  if(!S.starter&&screen!=='intro'&&screen!=='catch') screen='intro';
  (Object.assign({intro:rIntro,camp:rCamp,explore:rExplore,region:rRegion,catch:rCatch,swarm:rSwarm,feed:rFeed,team:rTeam,dex:rDex,more:rMore,parent:rParent,battle:rBattle},EXTRA)[screen]||rCamp)();
  tabs(); music();
  if(S.starter&&['explore','story','academy','team','dex'].includes(screen)) $('#app').insertAdjacentHTML('afterbegin',`<button class="pill gearfix" onclick="G.go('more')" aria-label="Settings and grown-ups">${IC.gear}<span class="gl">Settings</span></button>`);
  if(S.starter&&!S.level&&screen==='camp'&&!$('#modal .box')) askLevel();
}
function modal(h){$('#modal').innerHTML=`<div class="bg" onclick="if(event.target===this)G.close()"><div class="box">${h}</div></div>`}
function close(){$('#modal').innerHTML=''}

/* ---------- intro ---------- */
function rIntro(){
  const st=ctx.pick||'火';
  const opts=[['火','Fire','Strong attacker. Beats Metal.'],['水','Water','Calm and clever. Beats Fire.'],['木','Wood','Grows fast. Beats Earth.']];
  const lv=ctx.lv||S.level||0;
  $('#app').innerHTML=`<div class="center intro"><h1><span class="fun">字兽</span> Hanzi Beasts</h1>
  <h2>Choose your first beast</h2>
  <div class="starter">${opts.map(([c,n])=>`<button class="${st===c?'on':''}" onclick="G.pickStarter('${c}')"><div class="bob">${A.beastSVG(c,c,0)}</div><b><span class="zh">${c}</span> ${n}</b></button>`).join('')}</div>
  <h2>Your school level</h2>
  <div class="lvls">${[1,2,3,4,5,6].map(k=>`<button class="${lv===k?'on':''}" onclick="G.pickLevel(${k})" aria-label="Primary ${k}">P${k}</button>`).join('')}</div>
  <button class="btn gold big" onclick="G.startGame()">Catch ${st}! ›</button><button class="btn light" style="margin-top:14px" onclick="G.importSave()">I have a backup</button></div>`;
}
function pickStarter(c){ctx.pick=c;sfx.pop();rIntro()}
function pickLevel(k){ctx.lv=k;sfx.pop();rIntro()}
function startGame(){const lv=ctx.lv||S.level;if(!lv){toast('Tap your school level first');const l=document.querySelector('.lvls');if(l){l.classList.remove('nudge');void l.offsetWidth;l.classList.add('nudge')}return}S.level=lv;save();go('catch',{c:ctx.pick||'火',starter:true})}
/* the first battle: straight after the first catch, two moves only, and he cannot lose */
function firstBattle(){ const c=S.starter, b=BY[c], el=A.BEATS[b.el]; const pool=(POOL[S.level]||POOL[1]).filter(o=>o.el===el), f=(pool.length?shuffle(pool):POOL[1])[0];
  go('battle',{g:1,gr:S.level,tut:true,title:'Your first battle',me:[{c,el:b.el,st:0,sleepy:false,hp:100}],foe:[{c:f.c,el:f.el,st:0,hp:75}],qs:[],qi:0,mi:0,fi:0,log:`A wild ${f.c} jumps out! Tap a move.`,
    onEnd:()=>{ S.coins+=20; addXP(40); logAct('battle'); activity('battle'); save(); sfx.win(); askName(true); }, onLeave:()=>askName(false)}); }
function askName(won){ go('camp'); modal(`<div class="center">${won?`<div class="pop" style="max-width:170px;margin:0 auto">${A.beastSVG(S.starter,BY[S.starter].el,0,{mood:'happy'})}</div><h2>You won your first battle!</h2><p class="muted">+20 coins</p>`:''}<h2>What's your trainer name?</h2><input id="nm" maxlength="16" placeholder="Your name" autocomplete="off"><button class="btn gold big" style="margin-top:12px" onclick="G.setName()">Let's go to camp ›</button></div>`); }
function setName(){ const n=(($('#nm')||{}).value||'').trim(); if(n) S.name=n; save(); close(); render(); }

/* ---------- camp (home) ---------- */
function nextSleepHTML(){const t=Object.values(S.team).map(e=>e.due).filter(x=>x>now()).sort((a,b)=>a-b)[0];if(!t)return'';const days=Math.round((t-dayStart())/DAY);const n=Object.values(S.team).filter(e=>e.due===t).length;return `<p class="small muted center" style="margin:-4px 0 10px">All beasts awake. ${n} will get sleepy ${days<=1?'tomorrow':'in '+days+' days'}.</p>`}
function rCamp(){
  const lead=S.lead&&S.team[S.lead]?S.lead:Object.keys(S.team)[0];
  const b=BY[lead]; const tasks=planTasks(); const next=tasks.find(t=>!t.done);
  const total=Object.keys(S.team).length;
  const g=homeRegion();
  const btn={feed:['Wake up sleepy beasts',"G.startFeed()"],word:['Teach a word',"G.teachSomeone()"],catch:['Go catching in '+A.REGIONS[g-1].en,`G.go('region',{g:${g}})`],battle:['Battle Bao',"G.dailyBattle()"],story:['Play the next story chapter',"G.go('story')"],cloze:['Rescue a page',"G.cloze()"],academy:['Go to the Academy',"G.go('academy')"]};
  $('#app').innerHTML=`<div class="home"><div class="camp">${A.sceneSVG(g)}
   <div class="hud"><span class="pill">${IC.flame} ${S.streak.n} day${S.streak.n===1?'':'s'}${S.streak.fz?` <span title="streak shields">${IC.shield}${S.streak.fz}</span>`:''}</span><span class="row" style="gap:6px"><button class="pill" onclick="G.toggleMusic()" aria-label="Music on or off">${IC.note(S.music!==false)}</button><button class="pill" onclick="G.go('more')" aria-label="Settings and grown-ups">${IC.gear}<span class="gl">Settings</span></button><button class="pill" onclick="G.go('shop')" aria-label="Open the shop">${IC.coin} ${S.coins}</button></span></div>
   ${window.HB_CAMPDECO?window.HB_CAMPDECO():''}
   <button class="shopbtn" onclick="G.go('shop')">${IC.bag} Shop</button>
   <div class="lead bob" onclick="G.detail('${lead}')">${A.beastSVG(lead,b.el,stageOf(lead),{mood:isDue(lead)?'sleep':''})}</div>
   <div class="nm"><b>${esc(S.name||'Trainer')}</b><span class="small">Trainer level ${S.lvl}</span><div class="xpbar"><i style="width:${Math.min(100,S.xp/xpNeed(S.lvl)*100)}%"></i></div></div>
  </div>
  <div class="hB">${window.HB_APPCAMP?window.HB_APPCAMP():''}${dueList().length?`<div class="sleepy"><div style="width:64px;flex:none">${A.beastSVG(dueList()[0],BY[dueList()[0]].el,stageOf(dueList()[0]),{mood:'sleep'})}</div><div style="flex:1"><b>${dueList().length} beast${dueList().length>1?'s are':' is'} falling asleep!</b><div class="small"><span class="zh">${esc(sleepyNames())}</span>. Wake them up before you forget how to write them.</div></div><button class="btn small gold" onclick="G.startFeed()">Wake up</button></div>`:nextSleepHTML()}</div>
  <div class="card hC"><div class="row between"><h2 style="margin:0">Today's adventure</h2><span class="small muted">Finish all ${tasks.length} for 30 coins</span></div>
   <div style="margin-top:10px">${tasks.map((t,i)=>`<div class="task ${t.done?'done':''} ${t===next?'cur':''}"><span class="ck">${t.done?'✓':i+1}</span><div class="row between" style="flex:1"><div><b>${t.n}</b><small>${t.s}</small></div>${!t.done&&t!==next?`<button class="btn small light" onclick="${btn[t.k][1]}">Go</button>`:''}</div></div>`).join('')}</div>
   ${next?`<button class="btn gold big" onclick="${btn[next.k][1]}">${btn[next.k][0]} ›</button>`:`<div class="center"><b>All done today. Amazing!</b><p class="muted small">Keep exploring if you like. Every beast you catch counts.</p></div><button class="btn big" onclick="G.go('region',{g:${g}})">Keep exploring ›</button>`}
  </div>
  <div class="hD">${window.HB_ARENACARD?window.HB_ARENACARD():''}${packCard(homeRegion())}</div></div>`;
}

/* ---------- explore ---------- */
function rExplore(){
  $('#app').innerHTML=`<h1>Explore</h1><p class="muted">Each region holds the characters from one year of your textbooks. Catch ${GYM_NEED} beasts in a region to challenge its gym. Beat the gym to open the next region.</p>
  <div class="regs">${A.REGIONS.map(R=>{const open=regionOpen(R.g),n=caughtIn(R.g),T=(POOL[R.g]||[]).length;
   return `<button class="reg ${open?'':'lock'}" onclick="${open?`G.go('region',{g:${R.g}})`:`G.toast('Beat the ${A.REGIONS[R.g-2].en} gym to open this region')`}"><span class="thumb">${A.sceneSVG(R.g)}</span><span><b style="font-size:20px"><span class="fun">${R.zh}</span> ${R.en}</b> <span class="small muted">P${R.g} characters</span><span class="bar" style="display:block"><i style="width:${T?n/T*100:0}%"></i></span><span class="small">${open?`${n} of ${T} caught`:'Locked'}${S.gyms[R.g]?' · Gym badge won':''}</span></span></button>`}).join('')}</div>`;
}
function rRegion(){
  const g=ctx.g||1, R=A.REGIONS[g-1], n=caughtIn(g), T=(POOL[g]||[]).length, gl=GYM[g-1];
  const canGym=n>=GYM_NEED;
  $('#app').innerHTML=`<div class="row between"><button class="btn small light" onclick="G.go('explore')">‹ Map</button><span class="pill">${IC.coin} ${S.coins}</span></div>
  <h1 style="margin-top:10px"><span class="fun">${R.zh}</span> ${R.en}</h1>
  <div class="regionbox"><div><div class="field">${A.sceneSVG(g)}<div class="bushes">${[0,1,2].map(i=>`<button class="bush" aria-label="Search bush ${i+1}" onclick="G.search(${g})">${bushSVG(i)}</button>`).join('')}</div>${(S.stats.ct||0)<12?'<div class="hand" aria-hidden="true"><svg viewBox="0 0 48 56"><path d="M18 26V8a5 5 0 0 1 10 0v16l12 3q5 2 4 8l-3 14q-1 5-6 5H22q-4 0-6-3L5 38q-2-4 1-6t7 1l5 5z" fill="#fff" stroke="#2d3142" stroke-width="3" stroke-linejoin="round"/></svg></div>':''}</div>
  <p class="center" style="margin:8px 0"><b>Tap a bush!</b>${g<(S.level||1)?`<br><span class="small muted">These characters are below your level, so you can also catch 5 at once.</span> <button class="btn small gold" onclick="G.swarm(${g})">Swarm catch ›</button>`:''}</p></div><div>
  ${packCard(g,true)}
  <div class="small muted center" style="margin:-6px 0 12px">${n} of ${T} beasts caught in this region</div>
  <div class="card row between gymcard" style="align-items:center"><div class="leader">${A.trainerSVG(g)}</div><div style="flex:1;min-width:160px"><b>Gym: ${gl.n} ${gl.en}</b><div class="small muted">${S.gyms[g]?'You won this badge. Rematch any time.':canGym?'Ready! Beat 3 beasts in a row.':`Catch ${GYM_NEED-n} more beast${GYM_NEED-n>1?'s':''} here to unlock.`}</div></div>
   <div class="row"><button class="btn small light" onclick="G.trainerBattle(${g})">Practice battle</button><button class="btn small ${canGym?'gold':''}" ${canGym?'':'disabled'} onclick="G.gymBattle(${g})">Gym ›</button></div></div></div></div>`;
}
function bushSVG(i){const c=['#5fb86a','#4fa863','#6cc777'][i];return `<svg viewBox="0 0 120 90"><ellipse cx="60" cy="86" rx="50" ry="5" fill="rgba(0,0,0,.15)"/><circle cx="36" cy="58" r="26" fill="${c}" stroke="#2d3142" stroke-width="3"/><circle cx="84" cy="58" r="26" fill="${c}" stroke="#2d3142" stroke-width="3"/><circle cx="60" cy="40" r="30" fill="${c}" stroke="#2d3142" stroke-width="3"/><rect x="14" y="60" width="92" height="26" fill="${c}"/><path d="M14 86 H106" stroke="#2d3142" stroke-width="3"/><circle cx="48" cy="36" r="5" fill="#fff" opacity=".35"/></svg>`}
/* lesson packs: small goals of about 11 beasts each */
function lessonsIn(g){return LESSONS.map((l,i)=>({...l,i})).filter(l=>l.g===g&&l.cs.some(c=>BY[c]))}
function packLeft(li){return LESSONS[li].cs.filter(c=>BY[c]&&!S.team[c])}
function curPack(g){ if(S.pk&&S.pk[g]!=null&&packLeft(S.pk[g]).length) return S.pk[g]; const l=lessonsIn(g).find(l=>packLeft(l.i).length); return l?l.i:null; }
function packCard(g,inRegion){
  const li=curPack(g); if(li==null) return `<div class="card"><b>Every beast in ${A.REGIONS[g-1].en} is caught!</b></div>`;
  const L=LESSONS[li], T=L.cs.filter(c=>BY[c]).length, n=T-packLeft(li).length;
  const quick=g<(S.level||1);
  const btns=inRegion?`<button class="btn small light" onclick="G.choosePack(${g})">Change pack</button>`:`${quick?`<button class="btn small gold" onclick="G.swarm(${g})">Swarm catch</button>`:''}<button class="btn small ${quick?'light':'gold'}" onclick="G.go('region',{g:${g}})">Explore ›</button>`;
  return `<div class="card"><div class="row between"><div style="flex:1;min-width:200px"><div class="small muted">Lesson pack · ${A.REGIONS[g-1].zh} ${A.REGIONS[g-1].en}</div><b style="font-size:20px">P${L.g} ${L.s===1?'Book A':'Book B'} · <span class="zh">${esc(L.n)}</span></b><div class="bar"><i style="width:${n/T*100}%"></i></div><span class="small">${n} of ${T} caught · finish the pack to open a treasure chest</span></div>
   <div class="row">${btns}</div></div></div>`;
}
function choosePack(g){ const ls=lessonsIn(g); modal(`<h2>Choose a lesson pack</h2><p class="muted small">Each pack is one lesson from your textbook.</p><div class="opts zh">${ls.map(l=>{const T=l.cs.filter(c=>BY[c]).length,n=T-packLeft(l.i).length;return `<button class="opt" style="font-size:17px" ${n===T?'disabled':''} onclick="G.setPack(${g},${l.i})">P${l.g}${l.s===1?'A':'B'} ${esc(l.n)} · ${n}/${T}</button>`}).join('')}</div><button class="btn light" style="margin-top:10px" onclick="G.close()">Close</button>`) }
function setPack(g,li){S.pk=S.pk||{};S.pk[g]=li;save();close();render()}
function search(g){
  const li=curPack(g);
  if(li==null){toast('You caught every beast here! Try the gym or the next region.');return}
  const left=packLeft(li); const c=left[rnd(Math.min(3,left.length))];
  let chance=0.1; if(S.inv&&S.inv.luck>0){S.inv.luck--;chance=0.3;save()}
  const shiny=Math.random()<chance;
  sfx.pop(); go('catch',{c,g,shiny});
}
function packCheck(c){ const li=BY[c].li; if(S.packs[li]||packLeft(li).length) return false; S.packs[li]=1; S.coins+=25; addXP(40); if(Math.random()<0.35&&S.streak.fz<2) S.streak.fz++; save(); return true; }
function chestHTML(li){const L=LESSONS[li];return `<div class="center" style="margin-top:8px"><div class="pop">${IC.chest}</div><h3>Lesson pack complete!</h3><p>You caught every beast from <b class="zh">P${L.g} ${esc(L.n)}</b>. +25 coins · +40 XP</p></div>`}
/* swarm catch: quick catching for characters below your level */
function swarm(g){const li=curPack(g); if(li==null){toast('Nothing left to catch here!');return}
  let left=packLeft(li); if(left.length<5){ const more=(POOL[g]||[]).filter(o=>!S.team[o.c]&&!left.includes(o.c)).sort((a,b)=>a.li-b.li).map(o=>o.c); left=left.concat(more) }
  go('swarm',{g,q:left.slice(0,5),i:0,got:[],miss:[]}); }
const SWK=['py','hz','lis','hz','mean'];
function rSwarm(){
  const c=ctx.q[ctx.i], b=BY[c], hear=S.ear!==false&&canHear(); let k=SWK[(ctx.i+(ctx.off=ctx.off==null?rnd(5):ctx.off))%5]; if(k==='lis'&&!hear) k='py'; if(k==='mean'&&!b.en) k='py';
  const nq=(window.BANK_NEW||[]).find(q=>q.t==='hz'&&q.o[0]===c); if(k==='hz'&&!nq) k='py';
  let others; if(k==='hz') others=nq.o.slice(1).map(x=>BY[x]).filter(Boolean).slice(0,2);
  else { const near=LIST.filter(o=>o.c!==c&&o.py!==b.py&&o.en!==b.en&&Math.abs(o.g-b.g)<=1&&(k!=='mean'||o.en)); others=shuffle(near).slice(0,2); if(k==='py'){ const seen=new Set([b.py]); others=shuffle(near).filter(o=>!seen.has(o.py)&&seen.add(o.py)).slice(0,2); } }
  const opts=shuffle([b,...others]), hide=k==='hz'||k==='lis'; ctx.cur={c,opts,k};
  const ask={py:'How do you say this character?',hz:'Which beast is hiding? Read the pinyin.',lis:'Listen. Which beast is calling?',mean:'What does this character mean?'}[k];
  const lab=o=>k==='py'?esc(o.py):k==='mean'?esc(o.en.split(';').slice(0,2).join(';')):`<span class="zh" style="font-size:30px">${o.c}</span>`;
  $('#app').innerHTML=`<div class="row between"><button class="btn small light" onclick="G.go('region',{g:${ctx.g}})">‹ Stop</button><b>Swarm!</b><span class="pill">${ctx.i+1} of ${ctx.q.length}</span></div>
  <h2 class="center" style="margin-top:8px">${ask}</h2>
  <div class="center"><div class="wild bob pop" style="max-width:200px">${A.beastSVG(c,b.el,0,hide?{hide:true}:{})}</div>${k==='hz'?`<div class="qtext zh">${esc(nq.q)}</div>`:k==='lis'?`<div style="margin:8px 0 12px"><button class="hear" onclick="G.say('${c}')">${IC.play}<span>Hear it again</span></button></div>`:`<div class="bigzh zh">${c}</div>`}</div>
  <div class="opts o3">${opts.map((o,i)=>`<button class="opt" style="font-size:19px" onclick="G.swarmAns(${i})">${lab(o)}</button>`).join('')}</div><div id="msg" class="msg"></div>`;
  if(k==='lis') setTimeout(()=>{ if(screen==='swarm'&&ctx.cur&&ctx.cur.c===c) say(c); },250);
}
function swarmAns(k){ const {c,opts}=ctx.cur; const ok=opts[k].c===c; document.querySelectorAll('.opt').forEach((x,i)=>{x.disabled=true; if(opts[i].c===c) x.classList.add('ok'); else if(i===k) x.classList.add('no')});
  if(ok){ sfx.ok(); say(c); S.team[c]={box:2,due:dayStart()+2*DAY,rv:0,ok:0,words:[],caught:now(),miss:0,q:1}; ctx.got.push(c); S.stats.ct++; addXP(10); logAct('catch'); activity('catch'); setMsg('Caught '+c+'!'); }
  else { sfx.no(); ctx.miss.push(c); setMsg(`${c} is ${BY[c].py}${BY[c].en?' · '+BY[c].en.split(';')[0]:''}. It ran away, but you can catch it later by writing it.`); }
  save();
  later(()=>{ if(screen!=='swarm') return; ctx.i++; if(ctx.i<ctx.q.length) rSwarm(); else { const lis=[...new Set(ctx.got.map(x=>BY[x].li))]; const done=lis.filter(li=>packCheck(LESSONS[li].cs.find(c=>BY[c]))); sfx.win();
     modal(`<div class="center"><h2>Swarm over!</h2><p>You caught <b>${ctx.got.length}</b> of ${ctx.q.length}: <span class="zh" style="font-size:22px">${ctx.got.join(' ')}</span></p>${ctx.miss.length?`<p class="muted small">Got away: <span class="zh">${ctx.miss.join(' ')}</span></p>`:''}${done.map(chestHTML).join('')}<div class="row" style="justify-content:center"><button class="btn gold" onclick="G.close();G.swarm(${ctx.g})">Another swarm ›</button><button class="btn light" onclick="G.close();G.go('region',{g:${ctx.g}})">Done</button></div></div>`); } }, ok?900:2400);
}


/* ---------- writing pad ---------- */
const STROKES={}, SPEND={};
function strokeLoader(ch,ok,fail){
  const g=(BY[ch]&&BY[ch].g)||1;
  const done=()=>{ if(STROKES[g]&&STROKES[g][ch]) ok(STROKES[g][ch]); else fetch('https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/'+encodeURIComponent(ch)+'.json').then(r=>r.json()).then(ok,fail); };
  if(STROKES[g]) return done();
  (SPEND[g]=SPEND[g]||fetch('strokes/p'+g+'.json').then(r=>r.json()).then(d=>{STROKES[g]=d}).catch(()=>{STROKES[g]={}})).then(done);
}
let W=null;
const PADBG=`url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M0 0 L100 100 M100 0 L0 100 M50 0 V100 M0 50 H100" stroke="#e8c9a0" stroke-width=".6" stroke-dasharray="2 2" fill="none"/></svg>')}")`;
function mountPad(ch,opt){
  const el=$('#pad'); if(!el) return; el.style.backgroundImage=PADBG; el.style.backgroundSize='100% 100%';
  const size=el.clientWidth||280; W=null; el.querySelectorAll('svg').forEach(s=>s.remove());
  if(!window.HanziWriter){padFail(opt);return}
  try{
    W=HanziWriter.create('pad',ch,{charDataLoader:strokeLoader,width:size,height:size,padding:Math.round(size*0.07),showCharacter:false,showOutline:!!opt.outline,strokeColor:opt.color||'#ff5a2c',outlineColor:'#f0dcc3',radicalColor:null,drawingWidth:Math.max(18,size*0.07),drawingColor:'#2d3142',showHintAfterMisses:opt.hintAfter||2,highlightOnComplete:true,highlightColor:'#ffd23f',strokeAnimationSpeed:1.3,delayBetweenStrokes:120,
      onLoadCharDataError:()=>padFail(opt)});
    startQuiz(opt);
  }catch(e){padFail(opt)}
}
function startQuiz(opt){ if(!W) return; let miss=0, strokes=0;
  W.quiz({onMistake:()=>{miss++;sfx.no();setMsg(opt.missMsg||'Almost! Watch for the glowing stroke and try again.')},
    onCorrectStroke:d=>{strokes++;sfx.pop();FX.pen();setMsg(d.strokesRemaining?`Good! ${d.strokesRemaining} stroke${d.strokesRemaining>1?'s':''} to go.`:'')},
    onComplete:d=>{const m=d.totalMistakes!=null?d.totalMistakes:miss;setTimeout(()=>opt.done(m),650)}});
}
function padFail(opt){const el=$('#pad');if(!el)return;el.innerHTML=`<div style="display:flex;height:100%;align-items:center;justify-content:center;flex-direction:column;gap:10px;padding:16px;text-align:center"><span class="muted small">The writing pad needs the internet to load stroke data.</span><button class="btn" onclick="G.padSkip()">Write it on paper, then tap here</button></div>`;window.__padDone=()=>opt.done(1)}
function setMsg(t){const m=$('#msg');if(m)m.textContent=t}
function showStrokes(){ if(!W) return; W.cancelQuiz(); W.animateCharacter({onComplete:()=>{ if(ctx.padOpt) { W.hideCharacter(); startQuiz(ctx.padOpt);} }}); }

/* ---------- catch ---------- */
function rCatch(){
  const b=BY[ctx.c]; const w=b.words[0];
  $('#app').innerHTML=`<div class="row between"><button class="btn small light" onclick="${ctx.starter?"G.go('intro')":`G.go('region',{g:${ctx.g||b.g}})`}">‹ ${ctx.starter?'Back':'Run away'}</button><span class="small muted">P${b.g} · ${esc(LESSONS[b.li]?LESSONS[b.li].n:'')}</span></div>
  <div class="encounter" style="margin-top:8px">
   <div class="center"><div class="habitat">${A.sceneSVG(ctx.starter?1:(ctx.g||b.g))}<div class="wild bob pop">${A.beastSVG(b.c,b.el,0,{shiny:ctx.shiny})}</div></div>
    <h2 style="margin-top:6px">A wild ${ctx.shiny?'<b style="color:#c98a00">SHINY</b> ':''}<span class="zh">${b.c}</span> beast! ${A.elemBadge(b.el)}</h2>
    <div class="row" style="justify-content:center"><span class="bigzh zh">${b.c}</span><div style="text-align:left"><b style="font-size:22px">${esc(b.py)}</b><div class="muted">${esc(b.en||'')}</div></div>${speakBtn(b.c)}</div>
    ${w?`<p class="small" style="margin-top:8px">As in <span class="zh" style="font-size:20px">${esc(w.w)}</span> ${esc(w.py)}${w.en?' · '+esc(w.en):''} ${speakBtn(w.w)}</p>`:''}
   </div>
   <div class="card center"><h3>Write <span class="zh">${b.c}</span> to catch it</h3><div id="pad" class="pad"></div><div id="msg" class="msg">Follow the faint outline, stroke by stroke.</div>
    <button class="say" style="margin-top:6px" onclick="G.showStrokes()">Watch the strokes</button></div>
  </div>`;
  ctx.padOpt={outline:true,hintAfter:2,done:m=>caught(b.c,m)};
  requestAnimationFrame(()=>mountPad(b.c,ctx.padOpt));
}
function caught(c,miss){
  const first=!S.starter; const perfect=miss<=1;
  S.team[c]={box:1,due:dayStart()+DAY,rv:0,ok:0,words:[],caught:now(),miss}; if(ctx.shiny){S.team[c].sh=1;S.coins+=20;S.stats.sh++}
  const packDone=!first&&packCheck(c);
  if(first){S.starter=c;S.lead=c}
  S.stats.ct++; if(perfect) S.stats.cp++;
  S.coins+=5; addXP(perfect?30:20); logAct('catch'); activity('catch');
  sfx.win(); setTimeout(()=>say(c),650);
  const b=BY[c];
  modal(`<div class="center"><div class="pop" style="max-width:220px;margin:0 auto">${A.beastSVG(c,b.el,0,{mood:'happy',shiny:ctx.shiny})}</div>
   <h2>${perfect?'Perfect catch!':'Gotcha!'} <span class="zh">${c}</span> joined your team.</h2>
   <p class="muted">${first?`Uh-oh, a wild beast is coming. Time to fight!`:`+${perfect?30:20} XP · +5 coins. It will get sleepy tomorrow, so come back and wake it up.`}${ctx.shiny?' Shiny bonus: +20 coins!':''}</p>${packDone?chestHTML(b.li):''}
   <button class="btn gold big" onclick="G.close();${first?'G.firstBattle()':'G.afterCatch()'}">${first?'Battle! ›':'Keep exploring ›'}</button></div>`);
}
function afterCatch(){ if(screen==='catch'&&ctx.starter) go('camp'); else go('region',{g:ctx.g||BY[ctx.c].g}); }

/* ---------- feed (spaced review) ---------- */
function startFeed(){const q=dueList().slice(0,8);if(!q.length){toast('No sleepy beasts right now.');return}go('feed',{q,i:0,ok:0})}
function rFeed(){
  const c=ctx.q[ctx.i]; const b=BY[c]; const w=b.words.find(x=>x.w.length<=4)||null;
  const clue=w?w.w.split('').map(x=>x===c?'＿':x).join(''):'＿';
  $('#app').innerHTML=`<div class="row between"><button class="btn small light" onclick="G.go('camp')">‹ Stop</button><span class="pill">${ctx.i+1} of ${ctx.q.length}</span></div>
  <div class="encounter" style="margin-top:8px">
   <div class="center"><div class="wild" id="fb">${A.beastSVG(c,b.el,stageOf(c),{mood:'sleep',hide:true})}</div>
    <h2>This beast is sleepy!</h2><p class="muted">Its character has faded! Use the clue to remember it, then write it to wake the beast up.</p>
    <div class="card" style="text-align:left"><div class="row"><span class="zh" style="font-size:34px">${esc(clue)}</span>${w?speakBtn(w.w):speakBtn(c)}</div><div><b>${esc(w?w.py:b.py)}</b> <span class="muted">${esc(w&&w.en?w.en:b.en)}</span></div><div class="small muted">Write the missing character: <b>${esc(b.py)}</b> (${esc(b.en.split(';')[0]||'')})</div></div>
   </div>
   <div class="card center"><div id="pad" class="pad"></div><div id="msg" class="msg">Stuck? After a few tries a hint will glow.</div><div class="row" style="justify-content:center"><button class="say" onclick="G.feedGiveUp()">Show me</button>${(S.inv&&S.inv.hint>0&&!ctx.hinted)?`<button class="say" onclick="G.useHint()">Use a hint scroll (${S.inv.hint})</button>`:''}</div></div>
  </div>`;
  ctx.padOpt={outline:false,hintAfter:3,color:'#4b6bd6',done:m=>fed(c,m,false)};
  requestAnimationFrame(()=>mountPad(c,ctx.padOpt));
}
function useHint(){ if(!(S.inv&&S.inv.hint>0)||!W) return; S.inv.hint--; ctx.hinted=true; save(); const c=ctx.q[ctx.i]; W.cancelQuiz(); ctx.padOpt.outline=true; ctx.padOpt.done=m=>fed(c,m,'hint'); $('#pad').innerHTML=''; mountPad(c,ctx.padOpt); setMsg('The hint scroll shows a faint outline. Trace it!'); document.querySelectorAll('.say').forEach(b=>{if(/hint scroll/.test(b.textContent))b.remove()}); }
function feedGiveUp(){ if(!W) return fed(ctx.q[ctx.i],9,true); W.cancelQuiz(); W.showOutline(); W.animateCharacter({onComplete:()=>{ctx.padOpt.outline=true; W.hideCharacter(); ctx.padOpt.done=m=>fed(ctx.q[ctx.i],9,true); startQuiz(ctx.padOpt)}}); }
function fed(c,miss,helped){
  const e=S.team[c]; const hinted=helped==='hint'; if(hinted) helped=false; ctx.hinted=false; const good=!helped&&!hinted&&miss<=2;
  e.rv++; S.stats.rv++;
  if(good){e.ok++;S.stats.rvok++;e.box=Math.min(7,e.box+1)} else if(hinted&&miss<=2) e.box=Math.max(1,e.box); else e.box=1;
  const ev=good?checkEvolve(c):null; if(ev){ctx.evos=ctx.evos||[];ctx.evos.push(ev)}
  e.due=dayStart()+INTERVALS[e.box]*DAY;
  const st0=ctx.st0!=null?ctx.st0:null;
  addXP(good?10:5); S.coins+=good?2:1; logAct('feed'); activity('feed');
  const b=BY[c]; const evolvedNow=stageOf(c);
  sfx.ok(); say(c);
  $('#fb').innerHTML=A.beastSVG(c,b.el,evolvedNow,{mood:'happy'}); $('#fb').classList.add('pop');
  const days=INTERVALS[e.box];
  setMsg(hinted&&miss<=2?`Awake! The hint helped, so it will get sleepy again in ${days} day${days>1?'s':''}.`:good?`Awake and happy! It will stay awake for ${days} day${days>1?'s':''}.`:`Awake! We'll practise ${c} again tomorrow.`);
  later(()=>{ if(screen!=='feed') return; ctx.i++; ctx.ok+=good?1:0; if(ctx.i<ctx.q.length) rFeed(); else feedDone(); },1500);
}
function feedDone(){const evs=ctx.evos||[];sfx.win();modal(`<div class="center"><h2>All your beasts are awake!</h2><p>${ctx.ok} of ${ctx.q.length} remembered without help.</p>${evs.length?`<div class="evolist">${evs.map(v=>`<div><div class="pop" style="width:110px;margin:0 auto">${A.beastSVG(v.c,BY[v.c].el,v.to,{mood:'happy',shiny:S.team[v.c].sh})}</div><b class="zh">${v.c}</b> evolved into its <b>${FORM[v.to]}</b>!</div>`).join('')}</div>`:''}<p class="muted small">Beasts you remember well sleep less often. Ones you found tricky come back tomorrow.</p><button class="btn gold big" onclick="G.close();G.go('camp')">Back to camp ›</button></div>`)}

/* ---------- team & detail & words ---------- */
function rTeam(){
  const ids=Object.keys(S.team); const due=dueList();
  const rest=ids.filter(c=>!isDue(c)).sort((a,b)=>stageOf(b)-stageOf(a)||S.team[b].caught-S.team[a].caught);
  $('#app').innerHTML=`<div class="tabs2"><button class="on">My team (${ids.length})</button><button onclick="G.go('dex')">Beastdex</button></div><h1>My team</h1>
  ${due.length?`<div class="card row between"><div><b>${due.length} sleepy beast${due.length>1?'s':''}</b><div class="small muted">Sleepy beasts only fight at half power.</div></div><button class="btn gold" onclick="G.startFeed()">Wake them up ›</button></div>`:''}
  <div class="grid">${[...due,...rest].map(tileHTML).join('')}</div>`;
}
function tileHTML(c){const b=BY[c],sl=isDue(c),st=stageOf(c);return `<button class="tile ${sl?'sleep':''}" onclick="G.detail('${c}')">${sl?'<span class="zz">zzz</span>':''}${A.beastSVG(c,b.el,st,{mood:sl?'sleep':'',shiny:S.team[c]&&S.team[c].sh})}<span class="nm2"><span class="zh">${c}</span> ${esc(b.py)}</span><small>${['Baby','Word form','Master'][st]}${st<2&&evoReady(c)?' · ready!':''}</small></button>`}
function detail(c){
  const b=BY[c], e=S.team[c]; if(!e){return}
  const st=stageOf(c); const L=e.words.length, T=b.words.length;
  const nextNeed=st>=2?'<div><b>Fully evolved!</b> Keep waking it on time so you never forget it.</div>':evoChecklist(c,st+1);
  const dueIn=Math.max(0,Math.round((e.due-dayStart())/DAY));
  modal(`<div class="row between"><h2 style="margin:0"><span class="zh">${c}</span> ${esc(b.py)} ${A.elemBadge(b.el)}</h2><button class="btn small light" onclick="G.close()">Close</button></div>
  <div style="max-width:200px;margin:4px auto" class="bob">${A.beastSVG(c,b.el,st,{mood:isDue(c)?'sleep':''})}</div>
  <p class="center"><b>${esc(b.en)}</b> ${speakBtn(c)}<br><span class="small muted">P${b.g} ${esc(LESSONS[b.li]?LESSONS[b.li].n:'')} · ${FORM[st]} · ${isDue(c)?'Sleepy now':'Sleeps again in '+dueIn+' day'+(dueIn===1?'':'s')}</span></p>
  <h3>Words (${L}/${T}) <span class="small muted">Tap a word to teach it</span></h3>
  <div class="wordchips zh">${b.words.map((w,i)=>e.words.includes(w.w)?`<button class="got" onclick="G.say('${esc(w.w)}')">${esc(w.w)}</button>`:`<button class="lock" onclick="G.teach('${c}',${i})">${esc(w.w)}</button>`).join('')||'<span class="muted small">No words yet</span>'}</div>
  <div class="forms">${[0,1,2].map(k=>`<div class="${k===st?'now':''}">${A.beastSVG(c,b.el,k,{sil:k>st,look:false})}<small>${k>st?'???':['Baby','Word','Master'][k]}</small></div>`).join('<span aria-hidden="true">›</span>')}</div>
  <div class="evobox"><b>${st<2?'Next: '+FORM[st+1]:FORM[2]}</b>${nextNeed}<div class="small muted" style="margin-top:4px">Moves: ${MOVES[b.el].slice(0,st+1).map(m=>`<span class="zh">${esc(m)}</span>`).join(' · ')}</div></div>
  <div class="row" style="margin-top:6px"><button class="btn small gold" onclick="G.dressUp('${c}')">Dress up</button>${S.lead!==c?`<button class="btn small light" onclick="G.setLead('${c}')">Make camp leader</button>`:'<span class="small muted">Camp leader</span>'}${isDue(c)?`<button class="btn small gold" onclick="G.close();G.go('feed',{q:['${c}'],i:0,ok:0})">Wake it up</button>`:''}</div>`);
}
function evoReady(c){const st=stageOf(c);return st<2&&evoMet(c,st+1)}
function evoChecklist(c,to){const e=S.team[c],n=evoNeed(c)[to],b=BY[c];const row=(ok,t)=>`<div class="evor ${ok?'ok':''}"><span class="ck">${ok?'✓':'·'}</span><span>${t}</span></div>`;
  let h=row(e.words.length>=n.words,`Learn ${n.words} word${n.words>1?'s':''} with <span class="zh">${c}</span> (${Math.min(e.words.length,n.words)}/${n.words})`)+row((e.ok||0)>=n.mem,`Wake it up from memory ${n.mem} time${n.mem>1?'s':''} (${Math.min(e.ok||0,n.mem)}/${n.mem})`);
  if(n.idiom){const id=b.words.find(w=>w.src==='cy');h+=row(e.words.some(w=>(b.words.find(x=>x.w===w)||{}).src==='cy'),`Learn its idiom <span class="zh">${esc(id.w)}</span>`)}
  return h+(evoMet(c,to)?`<button class="btn gold small" style="margin-top:6px" onclick="G.evolveNow('${c}')">Evolve now!</button>`:'')}
function evolveNow(c){const ev=checkEvolve(c);if(ev)evolveShow(c,ev.from,ev.to,null)}
function setLead(c){S.lead=c;save();close();render();toast(c+' leads your camp now')}
function teachSomeone(){
  const c=Object.keys(S.team).filter(c=>BY[c].words.some(w=>!S.team[c].words.includes(w.w))).sort((a,b)=>S.team[b].box-S.team[a].box)[0];
  if(!c){toast('Catch more beasts first!');return}
  const i=BY[c].words.findIndex(w=>!S.team[c].words.includes(w.w)); teach(c,i);
}
function teach(c,i){
  const b=BY[c], w=b.words[i]; const st0=stageOf(c);
  const others=LIST.flatMap(o=>o.words.filter(x=>x.w.length===w.w.length&&x.w!==w.w).map(x=>x.w));
  const twin=shuffle([...new Set(others)]).filter(x=>[...x].some(k=>w.w.includes(k))); const d1=shuffle([w.w,...[...twin.slice(0,1),...shuffle([...new Set(others)].filter(x=>!twin.slice(0,1).includes(x)))].slice(0,2)]);
  const chars=[...w.w]; const blankIdx=chars.findIndex(x=>x!==c); const bi=blankIdx<0?0:blankIdx; const ans=chars[bi];
  const pool=shuffle(LIST.filter(o=>o.c!==ans).map(o=>o.c)).slice(0,3);
  const d2=shuffle([ans,...pool]);
  const hear=canHear();
  const step1=()=>modal(`<h2>Teach <span class="zh">${c}</span> a word</h2><p>${hear?'Which word do you hear?':`Which word is <b>${esc(w.py)}</b>?`}</p><div class="center">${hear?speakBtn(w.w,'Listen'):''}</div>
   <div class="opts zh">${d1.map(x=>`<button class="opt" onclick="G._t1(this,'${esc(x)}')">${esc(x)}</button>`).join('')}</div><div class="msg" id="tmsg"></div>`);
  const step2=()=>modal(`<h2>Build the word</h2><p><b>${esc(w.py)}</b> · ${esc(w.en||'')}</p><div class="center zh" style="font-size:44px">${chars.map((x,k)=>k===bi?'<span style="border-bottom:4px solid #6d5bd0;padding:0 8px">？</span>':esc(x)).join('')}</div>
   <div class="opts zh">${d2.map(x=>`<button class="opt" onclick="G._t2(this,'${esc(x)}')">${esc(x)}</button>`).join('')}</div><div class="msg" id="tmsg"></div>`);
  G._t1=(el,x)=>{ if(x!==w.w){el.classList.add('no');sfx.no();$('#tmsg').textContent='Not that one. Listen again!';say(w.w);return} el.classList.add('ok');sfx.ok();say(w.w);setTimeout(step2,700)};
  G._t2=(el,x)=>{ if(x!==ans){el.classList.add('no');sfx.no();$('#tmsg').textContent='Try another one.';return} el.classList.add('ok');sfx.ok();say(w.w);
    const e=S.team[c]; if(!e.words.includes(w.w)) e.words.push(w.w); S.stats.wl++; addXP(15); logAct('word'); activity('word');
    const ev=checkEvolve(c); const st1=ev?ev.to:stageOf(c);
    setTimeout(()=>{ if(st1>st0) evolveShow(c,st0,st1,w.w); else { modal(`<div class="center"><h2><span class="zh">${c}</span> learned <span class="zh">${esc(w.w)}</span>!</h2><p class="muted">+15 XP</p><button class="btn gold big" onclick="G.detail('${c}')">Back to ${c}</button></div>`); render(); } },700); };
  step1(); if(hear) setTimeout(()=>say(w.w),300);
}
function evolveShow(c,a,b2,word){
  const b=BY[c]; sfx.evo();
  modal(`<div class="center"><h2><span class="zh">${c}</span> is evolving!</h2><div class="morph" id="morph"><div class="old">${A.beastSVG(c,b.el,a)}</div><div class="new">${A.beastSVG(c,b.el,b2,{mood:'happy'})}</div></div>
  <p>It reached its <b>${FORM[b2]}</b>${word?` by learning <span class="zh">${esc(word)}</span>`:''}. It learned a new move: <b class="zh">${esc(MOVES[b.el][b2])}</b>! +${b2===2?30:15} coins</p><button class="btn gold big" onclick="G.close();G.render()">Awesome ›</button></div>`);
  setTimeout(()=>{const m=$('#morph');if(!m)return;const [x,y]=FX.mid(m)||[0,0];FX.burst(x,y,b.el,50,{v:420,r:10});FX.burst(x,y,'star',20,{v:300});sfx.win()},1150);
  render();
}

/* ---------- beastdex ---------- */
function rDex(){
  const g=ctx.g||homeRegion(); const n=Object.keys(S.team).length;
  const ls=LESSONS.map((l,i)=>({...l,i})).filter(l=>l.g===g);
  $('#app').innerHTML=`<div class="tabs2"><button onclick="G.go('team')">My team (${n})</button><button class="on">Beastdex</button></div><h1>Beastdex</h1>
  <div class="tabs2">${[1,2,3,4,5,6].map(k=>`<button class="${k===g?'on':''}" onclick="G.go('dex',{g:${k}})">P${k} · ${caughtIn(k)}/${(POOL[k]||[]).length}</button>`).join('')}</div>
  ${ls.map(l=>`<div class="lesson">P${l.g} ${l.s===1?'Book A':'Book B'} · ${esc(l.n)}</div><div class="grid">${l.cs.map(c=>{const b=BY[c];if(!b)return'';const got=!!S.team[c];return got?tileHTML(c):`<button class="tile empty" onclick="G.dexCatch('${c}')">${A.beastSVG(c,b.el,0,{sil:true})}<small>Not caught</small></button>`}).join('')}</div>`).join('')}`;
}
function dexCatch(c){const b=BY[c];if(!regionOpen(b.g)){toast('This beast lives in '+A.REGIONS[b.g-1].en+', which is still locked');return}modal(`<div class="center"><div style="max-width:160px;margin:0 auto">${A.beastSVG(c,b.el,0,{sil:true})}</div><h2>A P${b.g} beast from ${esc(LESSONS[b.li].n)}</h2><p class="muted">Want to try catching it now?</p><button class="btn gold big" onclick="G.close();G.go('catch',{c:'${c}',g:${b.g}})">Find it ›</button></div>`)}

/* ---------- battle ---------- */
function myTeamForBattle(){
  const ids=Object.keys(S.team).sort((a,b)=>(stageOf(b)-stageOf(a))||((isDue(a)?1:0)-(isDue(b)?1:0))||(S.team[b].box-S.team[a].box));
  return ids.slice(0,3).map(c=>({c,el:BY[c].el,st:stageOf(c),sleepy:isDue(c),hp:100}));
}
/* Question choice. gr = primary level of the questions (his own level, or higher if he is in a harder region).
   easy / main / hard pools are mixed according to his recent accuracy; unseen questions come first and missed ones come back. */
const MCQI=MCQ.map((q,i)=>({...q,id:i}));
const untaught=(t,g)=>{const h=[...t].filter(c=>/[\u4e00-\u9fff]/.test(c));return h.length?h.filter(c=>!(BY[c]&&BY[c].g<=g)).length/h.length:0};
const bankQ=(ls,g,max)=>MCQI.filter(q=>ls.includes(q.l)&&(max==null||untaught(q.q+q.o[q.a],g)<=max));
const GENQ={};
function genQs(g){ if(GENQ[g]) return GENQ[g];
  const one=e=>e.split(';')[0].trim(), out=[], W=[];
  (POOL[g]||[]).forEach(b=>b.words.forEach(w=>{ if(w.w.length<=3&&w.en&&!/[+]/.test(w.en)&&[...w.w].every(c=>BY[c]&&BY[c].g<=g)&&!W.some(x=>x.w===w.w)) W.push({...w,c:b.c}); }));
  const SYN=['dad,father','mum,mother','to see,to look at,to watch','woman,girl','big,huge','early morning,morning','work,job,homework'].map(x=>x.split(','));
  const near=(a,b)=>a===b||SYN.some(g=>g.includes(a)&&g.includes(b));
  const three=(arr,val,bad)=>{const r=[];for(const x of shuffle(arr)){const v=val(x);if(v&&![...bad,...r].some(y=>near(v,y))){r.push(v);if(r.length===3)break}}return r};
  W.forEach(w=>{ const b=BY[w.c], at=[...w.w].indexOf(w.c), syl=w.py.split(' '), py=syl.length===w.w.length?syl[at]:null;
    out.push({id:'m'+w.w,t:'mean',l:0,q:w.w,o:[one(w.en),...three(W,x=>one(x.en),[one(w.en)])],a:0,e:`${w.w} ${w.py} = ${w.en}`});
    if(py&&!'一不'.includes(w.c)) out.push({id:'p'+w.w+w.c,t:'py',l:0,q:[...w.w].map((c,k)=>k===at?`[${c}]`:c).join(''),o:[py,...three(POOL[g],x=>x.py,[py])],a:0,e:`${w.w} ${w.py} = ${w.en}`});
    const blank=w.w.replace(w.c,'（　）'); if(!blank.includes(w.c)) out.push({id:'z'+w.w+w.c,t:'zi',l:0,i:`Which character completes the word ${w.py}?`,q:blank,o:[w.c,...three(POOL[g],x=>x.c,[w.c])],a:0,e:`${w.w} ${w.py} = ${w.en}`}); });
  return GENQ[g]=out.filter(q=>q.o.length===4); }
/* Chinese-only questions for a level: his own level first, topped up from the level below */
const NEWQ={};
function newQ(gr){ if(NEWQ[gr]) return NEWQ[gr]; const all=window.BANK_NEW||[], r=[];
  ['hz','gp','lc','fy','jy'].forEach(t=>{ for(let g=gr,n=0;g>=1&&(g===gr||n<(t==='hz'?60:24));g--){ const x=all.filter(q=>q.t===t&&q.g===g); n+=x.length; r.push(...x.map(q=>({...q,a:0,l:g}))); } }); return NEWQ[gr]=r; }
const LISQ={};
function lisQ(gr){ if(LISQ[gr]) return LISQ[gr]; const W=[...new Set((POOL[gr]||[]).flatMap(b=>b.words.filter(w=>w.w.length===2&&[...w.w].every(c=>BY[c]&&BY[c].g<=gr)).map(w=>w.w)))], P={}; (POOL[gr]||[]).forEach(b=>b.words.forEach(w=>P[w.w]=w));
  return LISQ[gr]=W.map(w=>{ const near=shuffle(W.filter(x=>x!==w&&P[x].py!==P[w].py&&(x[0]===w[0]||x[1]===w[1]))).slice(0,2), o=[w,...near,...shuffle(W.filter(x=>x!==w&&P[x].py!==P[w].py&&!near.includes(x)))].slice(0,4); return {id:'e'+w,t:'lis',l:0,q:'',say:w,o,a:0,e:`${w} ${P[w].py} = ${P[w].en}`}; }).filter(q=>q.o.length===4); }
const POOLS={};
function qPools(gr){ gr=Math.max(1,Math.min(6,gr)); const k=gr+(S.ear!==false&&canHear()?'e':''); if(POOLS[k]) return POOLS[k];
  const G0=genQs(gr), N=newQ(gr), E=k.endsWith('e')?lisQ(gr):[], n=(...t)=>N.filter(q=>t.includes(q.t));
  POOLS[k]= gr<=1?[[...G0,...n('hz'),...E],[...G0,...N,...E],[...N,...E]]
   : gr===2?[[...G0,...n('hz'),...E],[...G0,...N,...E,...bankQ([1],2,.3)],[...n('gp','fy','jy','lc'),...bankQ([1],2)]]
   : gr===3?[[...G0,...N,...E],[...N,...E,...bankQ([1,2],3,.25)],[...n('gp','jy'),...bankQ([2],3)]]
   : gr===4?[[...N,...E,...bankQ([1],4)],[...n('gp','fy','jy'),...bankQ([2],4)],bankQ([3],4)]
   : gr===5?[[...n('gp','hz','lc'),...E,...bankQ([2],5)],[...n('gp','jy'),...bankQ([3],5)],bankQ([4],5)]
   : [[...n('gp','jy','hz'),...bankQ([3],6)],[...n('gp'),...bankQ([4],6)],bankQ([3,4],6).filter(q=>q.t==='cy'||q.t==='jz'||q.t==='dp')];
  return POOLS[k]; }
/* Choose a kind of question first, then the best question of that kind. This keeps a big pile of one kind
   (such as word meanings) from taking over, and the same kind never comes twice in a row. */
const TW={mean:.3,zi:.5,py:.9,hz:1,gp:1.2,lis:.9,lc:.8,fy:.8,jy:.8,ci:1.3,dp:1.1,cy:1.1,jz:1.1};
let lastT=null;
function chooseQ(pool){ if(!pool.length) return null; const by={}; pool.forEach(q=>(by[q.t]=by[q.t]||[]).push(q)); let ts=Object.keys(by); if(ts.length>1) ts=ts.filter(t=>t!==lastT);
  const w=t=>(TW[t]||1)*Math.min(1,by[t].length/6)*(t==='mean'&&(S.level||1)>=4?.3:1); let r=Math.random()*ts.reduce((a,t)=>a+w(t),0), t=ts[ts.length-1]; for(const x of ts){ r-=w(x); if(r<=0){t=x;break} }
  lastT=t; return by[t].map(q=>[rankQ(q),q]).sort((a,b)=>a[0]-b[0])[0][1]; }
function accNow(){const r=S.stats.recent.slice(-12);return r.length>=6?r.filter(Boolean).length/r.length:null}
function rankQ(q){const H=S.qh=S.qh||{},T=S.stats.bq,h=H[q.id]; if(!h) return 1+Math.random()*.5; if(!h[1]&&T-h[0]>=10) return Math.random()*1.6; return 2+h[0]/(T+1)+Math.random()*.15;}
/* one battle question. quick = easier pool, strong = harder pool, anything else = his own level */
function drawQ(B,kind){ if(B.gr==null) return B.qs[B.qi%B.qs.length];
  const P=qPools(Math.min(6,Math.max(S.level||1,B.gr||1))), acc=accNow(), r=Math.random(); B.used=B.used||[];
  let pool=kind==='quick'?(r<.65?P[0]:P[1]):kind==='strong'?(acc!=null&&acc<.6&&r<.5?P[1]:r<.7?P[2]:P[1]):P[1];
  let c=pool.filter(q=>!B.used.includes(q.id)); if(!c.length) c=[...P[1],...P[0]].filter(q=>!B.used.includes(q.id)); if(!c.length){B.used=[];c=P[1]}
  const q=chooseQ(c); B.used.push(q.id); return q; }
function pickQs(g,n){
  const gr=Math.min(6,Math.max(S.level||1,g||1)), P=qPools(gr), acc=accNow(); n=n||8;
  const mix=acc!=null&&acc<.7?[.6,.4,0]:acc!=null&&acc>.9?[.05,.6,.35]:[.25,.6,.15];
  const used=new Set(), out=[];
  const take=(pool,k)=>{ while(k-->0){ const q=chooseQ(pool.filter(q=>!used.has(q.id))); if(!q) break; used.add(q.id); out.push(q); } };
  const e=Math.round(n*mix[0]), h=Math.round(n*mix[2]); take(P[0],e); take(P[2],h); take(P[1],n-out.length); if(out.length<n) take([...P[0],...P[2]],n-out.length);
  return shuffle(out); }
const GYM_EL=['木','水','火','金','土',null];
function foeTeam(g,count,ace,el){let pool=POOL[g]||POOL[1];if(el){const f=pool.filter(o=>o.el===el);if(f.length>=count)pool=f}const p=shuffle(pool).slice(0,count);return p.map((o,i)=>({c:o.c,el:o.el,st:ace&&i===count-1?2:(i>0?1:0),hp:100}))}
function trainerBattle(g){ if(!Object.keys(S.team).length){toast('Catch a beast first!');return} go('battle',{g,gym:false,me:myTeamForBattle(),foe:foeTeam(g,1),gr:g,qs:[],qi:0,mi:0,fi:0,log:'A wild trainer wants to battle!'}) }
/* the daily rival: grows with the player's team */
const BAO=['I trained all night. Okay, I slept. But I dreamed about training!','My beasts eat 听写 for breakfast.','I let you win last time. Probably.','Ready to lose? I brought tissues for you.','My grandma says I am the best trainer in Singapore.','I named all my beasts. They are all called Champion.','Do not cry when I win, okay?','I only lost last time because the sun was in my eyes. Indoors.','Today I have a secret plan. I forgot it, but it is very secret.','My beast did ten push-ups. Yours did not.'];
const BAO_WIN=['What?! My beast must be hungry.','You cheated! ...No? Then teach me how.','Fine. Same time tomorrow!','I was only using ten percent of my power.','Okay, that was pretty cool. Do not tell anyone I said so.'];
function dailyBattle(){ if(!Object.keys(S.team).length){toast('Catch a beast first!');return}
  touchDay(); const me=myTeamForBattle(), g=S.level||1, n=me.length, foe=foeTeam(g,n), top=Math.max(...me.map(x=>x.st)); foe.forEach((f,i)=>{f.st=i===n-1?top:Math.max(0,top-1);f.hp=n===1?80:100});
  const first=!S.day.bao, line=BAO[Math.floor(dayStart()/DAY+.5)%BAO.length];
  const start=team=>go('battle',{g,gr:g,title:'Rival: 阿宝 Bao',rival:true,me:team,foe,qs:[],qi:0,mi:0,fi:0,log:`Bao: “${line}”`,
    onEnd:win=>{ activity('battle'); activity('bao'); logAct('battle'); const c=win?(first?20:5):3; S.coins+=c; addXP(win?50:15); if(win){S.day.bao=1;S.bao=(S.bao||0)+1;sfx.win()} save();
      modal(`<div class="center"><div style="width:170px;margin:0 auto">${A.personSVG('bao')}</div><h2>${win?'You beat Bao!':'Bao wins this time'}</h2><p>Bao: “${win?BAO_WIN[Math.floor(Math.random()*BAO_WIN.length)]:'Ha! Champion! Come back when your beasts are awake.'}”</p><p class="muted">+${c} coins${win?` · You have beaten Bao ${S.bao} time${S.bao===1?'':'s'}`:''}</p><button class="btn gold big" onclick="G.close();G.go('camp')">Camp ›</button>${win?'':'<button class="btn light" style="margin-top:10px" onclick="G.close();G.dailyBattle()">Battle again</button>'}</div>`); },
    onLeave:()=>go('camp')});
  if(Object.keys(S.team).length>3) pickTeam(foe,'Rival: 阿宝 Bao',meet(A.personSVG('bao'),line),start); else start(me); }
function gymBattle(g){ const el=GYM_EL[g-1]; const foe=foeTeam(g,3,true,el); pickTeam(foe,`Gym: ${GYM[g-1].n}`,meet(A.trainerSVG(g),GYM_SAY[g-1])+(el?`${GYM[g-1].en} uses <b>${A.EL_NAME[el]} ${el}</b> beasts. ${counterHint(el)}`:'The Cloud King uses every element. Bring a mix!'),me=>go('battle',{g,gym:true,me,foe,gr:g,qs:[],qi:0,mi:0,fi:0,log:`${GYM[g-1].n} sends out their team!`})); }
function meet(pic,line){return `<span class="meet"><span class="mp">${pic}</span><span class="mb">“${esc(line)}”</span></span>`}
function counterHint(el){const k=Object.keys(A.BEATS).find(x=>A.BEATS[x]===el);return k?`Tip: <b>${A.EL_NAME[k]} ${k}</b> beats ${A.EL_NAME[el]} (${k}克${el}).`:''}
let PICK=null;
function pickTeam(foe,title,hint,start){
  const ids=Object.keys(S.team); if(ids.length<=1){ start(myTeamForBattle()); return; }
  const fe=[...new Set(foe.map(f=>f.el).filter(e=>A.BEATS[e]||Object.values(A.BEATS).includes(e)))];
  const good=c=>fe.some(e=>A.BEATS[BY[c].el]===e);
  const order=ids.sort((a,b)=>(good(b)-good(a))||(stageOf(b)-stageOf(a))||((isDue(a)?1:0)-(isDue(b)?1:0)));
  PICK={sel:order.slice(0,3),start,order};
  const draw=()=>modal(`<h2>${esc(title)}</h2><p>${hint}</p><p class="small muted">Choose up to 3 beasts. Sleepy beasts fight at half power. Evolved beasts hit harder.</p>
   <div class="grid pickgrid">${PICK.order.slice(0,30).map(c=>{const on=PICK.sel.includes(c);return `<button class="tile ${on?'picked':''} ${isDue(c)?'sleep':''}" onclick="G.pickTog('${c}')">${good(c)?'<span class="zz" style="background:#22a35a">strong</span>':isDue(c)?'<span class="zz">zzz</span>':''}${A.beastSVG(c,BY[c].el,stageOf(c),{mood:isDue(c)?'sleep':'',shiny:S.team[c].sh})}<span class="nm2"><span class="zh">${c}</span> ${A.EL_NAME[BY[c].el]}</span><small>${['Baby','Word form','Master'][stageOf(c)]}</small></button>`}).join('')}</div>
   <button class="btn gold big" style="margin-top:10px" ${PICK.sel.length?'':'disabled'} onclick="G.pickGo()">Battle with ${PICK.sel.map(c=>c).join(' ')} ›</button>`);
  PICK.draw=draw; draw();
}
function pickTog(c){const i=PICK.sel.indexOf(c);if(i>=0)PICK.sel.splice(i,1);else{if(PICK.sel.length>=3)PICK.sel.shift();PICK.sel.push(c)}sfx.pop();PICK.draw()}
function pickGo(){const me=PICK.sel.map(c=>({c,el:BY[c].el,st:stageOf(c),sleepy:isDue(c),hp:100}));close();PICK.start(me)}
/* Battle turn: 1 choose a move (or swap), 2 answer a question, 3 the move happens. */
const ENERGY=3;
function moveList(B){ const me=B.me[B.mi], m=MOVES[me.el]||MOVES['火'];
  const all=[{k:'quick',n:m[0],d:'Easier question',p:26+me.st*8,ic:'⚡'},
    {k:'strong',n:me.st>=1?m[1]:'全力 Full Power',d:'Harder question · +1 coin',p:44+me.st*14,ic:'✸'},
    {k:'guard',n:'防守 Guard',d:'Heals 20 and blocks a big attack',p:0,ic:'⛨'},
    {k:'ultra',n:m[2],d:me.st<2?'Needs a Master beast':B.en<ENERGY?`Charge: ${B.en||0} of ${ENERGY} correct answers`:'Charged! Huge damage',p:104,ic:'★',off:me.st<2||(B.en||0)<ENERGY}]; return B.tut?all.slice(0,2):all; }
function startTurn(B){ B.phase='move'; B.turn=(B.turn||0)+1; B.en=B.en||0; B.swapped=false; B.mv=null; const f=B.foe[B.fi]; f.t=(f.t||0)+1; B.charge=!B.tut&&f.t%3===0; if(B.charge&&sfx.charge) sfx.charge(); }
const moveIcon=k=>({quick:'<svg viewBox="0 0 24 24"><path d="M13 2 5 14h6l-2 8 9-13h-6z" fill="#ffc83d" stroke="#2d3142" stroke-width="1.6" stroke-linejoin="round"/></svg>',strong:'<svg viewBox="0 0 24 24"><path d="M12 1.5l2.6 5.6 5.9-1.7-1.9 5.8 4.4 3.8-6 1 .1 6-5.1-3.4L6.9 22l.1-6-6-1 4.400-3.800-1.900-5.800 5.900 1.700z" fill="#ff7a5a" stroke="#2d3142" stroke-width="1.6" stroke-linejoin="round"/></svg>',guard:'<svg viewBox="0 0 24 24"><path d="M12 2l8 3v6c0 5-3.500 8.500-8 11-4.500-2.500-8-6-8-11V5z" fill="#7cc4f2" stroke="#2d3142" stroke-width="1.6" stroke-linejoin="round"/></svg>',ultra:'<svg viewBox="0 0 24 24"><path d="M12 2l3 6.500 7 .900-5.200 4.900 1.400 7L12 17.800 5.800 21.300l1.400-7L2 9.400l7-.900z" fill="#c084fc" stroke="#2d3142" stroke-width="1.6" stroke-linejoin="round"/></svg>'}[k]);
function rBattle(){
  const B=ctx; if(!B.phase) startTurn(B);
  const me=B.me[B.mi], fo=B.foe[B.fi], adv=beats(me.el,fo.el), weak=beats(fo.el,me.el);
  const hpbar=(x)=>`<div class="hp"><i class="${x.hp<35?'low':''}" style="width:${Math.max(0,x.hp)}%"></i></div>`;
  let panel;
  if(B.phase==='move'){
    const others=B.me.map((x,i)=>({x,i})).filter(o=>o.i!==B.mi&&o.x.hp>0);
    panel=`<div class="center"><b>${esc(B.log)}</b></div>${B.charge?`<div class="warn"><b>${fo.ink?'It':'The wild '+fo.c} is charging a big attack!</b> Guard to block it, or knock it out first.</div>`:''}
     <div class="moves">${moveList(B).map(m=>`<button class="mv ${m.k}" ${m.off?'disabled':''} onclick="G.useMove('${m.k}')"><span class="mi">${moveIcon(m.k)}</span><span><b class="zh">${esc(m.n)}</b><small>${m.d}</small></span></button>`).join('')}</div>
     <div class="row bextra">${others.length&&!B.swapped?`<span class="small muted">Swap to</span>${others.map(o=>`<button class="swap" onclick="G.swapTo(${o.i})" aria-label="Swap to ${o.x.c}"><span>${A.beastSVG(o.x.c,o.x.el,o.x.st,{mood:o.x.sleepy?'sleep':''})}</span><small>${beats(o.x.el,fo.el)?'Strong':beats(fo.el,o.x.el)?'Weak':A.EL_NAME[o.x.el]}</small></button>`).join('')}`:''}${(S.inv&&S.inv.potion>0&&me.hp<70)?`<button class="say" onclick="G.usePotion()">Use a potion (${S.inv.potion})</button>`:''}</div>`;
  } else {
    const {q,opts}=B.cur, m=B.mv, ins=q.i||TYPE_INS[q.t]||'Choose the correct answer.';
    panel=`<div class="center"><span class="mvtag ${m.k}"><span class="mi">${moveIcon(m.k)}</span><b class="zh">${esc(m.n)}</b></span> <span class="small muted">${esc(TYPE_NAME[q.t]||'')}</span></div>
     <p class="center small" style="margin:6px 0">${esc(ins)}</p>${qText(q)}
     <div class="opts zh">${opts.map((x,k)=>`<button class="opt" onclick="G.answer(${k})">${esc(x.o)}</button>`).join('')}</div><div id="expl"></div>`;
  }
  $('#app').innerHTML=`<div class="row between"><button class="btn small light" onclick="G.leaveBattle()">‹ Leave</button><b>${B.title||(B.gym?'Gym: '+GYM[B.g-1].n:'Practice battle')}</b><span class="pill">${IC.coin} ${S.coins}</span></div>
  <div class="bt"><div class="arena">${B.scene||A.sceneSVG(B.g)}
   <div class="side me"><div class="hpbox"><span class="zh">${me.c}</span> ${A.EL_NAME[me.el]}${me.sleepy?' · sleepy':''}${adv?' <i class="tagx up">strong</i>':weak?' <i class="tagx dn">weak</i>':''}${hpbar(me)}<div class="pips" title="Ultimate charge">${[0,1,2].map(i=>`<i class="${i<(B.en||0)?'on':''}"></i>`).join('')}</div></div><div id="meB" class="${B.guarding?'guard':''}">${A.beastSVG(me.c,me.el,me.st,{mood:me.sleepy?'sleep':''})}</div><div class="teamdots">${B.me.map(x=>`<i class="${x.hp<=0?'out':''}"></i>`).join('')}</div></div>
   <div class="side foe"><div class="hpbox"><span class="zh">${fo.ink?esc(fo.name||'墨怪'):fo.c}</span> ${fo.ink?'Ink':A.EL_NAME[fo.el]}${hpbar(fo)}</div><div id="foB" class="${B.charge?'charging':''}">${fo.ink?A.inkSVG(''):A.beastSVG(fo.c,fo.el,fo.st,{look:false})}</div><div class="teamdots">${B.foe.map(x=>`<i class="${x.hp<=0?'out':''}"></i>`).join('')}</div></div>
   <div id="fx"></div>
  </div><div class="card">${panel}</div></div>`;
}
function qText(q){ return q.say?`<div class="center" style="margin:6px 0 12px"><button class="hear" onclick="G.say('${esc(q.say)}')" aria-label="Hear it again">${IC.play}<span>Hear it again</span></button></div>`:`<div class="qtext zh">${esc(q.q).replace(/\[(.+?)\]/g,'<u>$1</u>')}</div>`; }
function useMove(k){ const B=ctx; if(screen!=='battle'||B.phase!=='move') return; const m=moveList(B).find(x=>x.k===k); if(!m||m.off) return;
  const q=drawQ(B,k); B.mv=m; B.cur={q,opts:shuffle(q.o.map((o,i)=>({o,i})))}; B.phase='q'; sfx.pop(); rBattle(); if(q.say) setTimeout(()=>say(q.say),180); }
function swapTo(i){ const B=ctx; if(screen!=='battle'||B.phase!=='move'||B.swapped||!B.me[i]||B.me[i].hp<=0) return; B.mi=i; B.swapped=true; B.log='Go, '+B.me[i].c+'!'; sfx.pop(); rBattle(); }
function usePotion(){ const B=ctx; if(screen!=='battle'||B.phase!=='move'||!(S.inv&&S.inv.potion>0)) return; const me=B.me[B.mi]; S.inv.potion--; me.hp=Math.min(100,me.hp+50); save(); (sfx.heal||sfx.ok)(); B.log=me.c+' drank a potion: +50 health!'; rBattle(); }
function beats(a,b){return A.BEATS[a]===b}
function recordQ(q,ok,speed){ S.stats.bq++; if(ok) S.stats.bok++; if(q.id!=null) (S.qh=S.qh||{})[q.id]=[S.stats.bq,ok?1:0]; const ty=S.stats.ty[q.t]=S.stats.ty[q.t]||{n:0,ok:0}; ty.n++; if(ok) ty.ok++;
  if(!speed){ S.stats.recent.push(ok?1:0); if(S.stats.recent.length>30) S.stats.recent.shift(); } logAct('q'); if(ok) logAct('qok'); }
/* tap anywhere (or press space) to skip a wait */
let SKIP=null;
function later(fn,ms){ let done=false; const run=()=>{ if(done) return; done=true; clearTimeout(id); if(SKIP&&SKIP.run===run) SKIP=null; fn(); }; const id=setTimeout(run,ms); SKIP={run,t:Date.now()}; return run; }
function trySkip(){ if(SKIP&&Date.now()-SKIP.t>250) SKIP.run(); }
document.addEventListener('click',trySkip); document.addEventListener('keydown',e=>{if(e.key===' '&&SKIP&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();trySkip()}});
function answer(k){
  const B=ctx; if(B.phase!=='q') return; B.phase='act'; const {q,opts}=B.cur, pick=opts[k], ok=pick.i===q.a, m=B.mv;
  document.querySelectorAll('.opt').forEach((b,i)=>{b.disabled=true;if(opts[i].i===q.a)b.classList.add('ok');else if(i===k)b.classList.add('no')});
  const me=B.me[B.mi], fo=B.foe[B.fi], here=()=>screen==='battle'&&ctx===B;
  const fx=t=>{if(here())$('#fx').innerHTML=`<div class="fx">${t}</div>`};
  recordQ(q,ok);
  const setHp=(side,x)=>{const b=document.querySelector(`.side.${side} .hp i`);if(b){b.style.width=Math.max(0,x.hp)+'%';b.classList.toggle('low',x.hp<35)}};
  const foeHit=(dmg,note)=>{ if(!here()||B.phase!=='act') return; $('#foB').classList.add('lungeL'); FX.shoot($('#foB'),$('#meB'),fo.el,dmg>35?9:4,250,dmg>35); (sfx.atk||sfx.hit)(fo.el,dmg>35?1:0); setTimeout(()=>{ if(!here()) return; (sfx.thud||sfx.hit)(dmg); $('#meB').classList.add('ouch'); FX.hit($('#meB'),fo.el,dmg); FX.number($('#meB'),'−'+dmg,'me'); FX.impact(dmg); setHp('me',me); fx(note); if(me.hp<=0) sfx.faint&&sfx.faint(); },250); };
  let wait=1300;
  if(ok){
    sfx.ok(); addXP(5);
    if(m.k==='guard'){ me.hp=Math.min(100,me.hp+20); B.en=Math.min(ENERGY,B.en+1); setHp('me',me); $('#meB').classList.add('guard'); FX.burst(...(FX.mid($('#meB'))||[0,0]),'水',18); FX.number($('#meB'),'+20','heal'); B.charge&&sfx.block?sfx.block():sfx.heal&&sfx.heal(); fx(B.charge?`${me.c} blocked the big attack! +20 health`:`${me.c} is on guard. +20 health`); }
    else { let dmg=m.p, note=`${me.c} used ${m.n}!`;
      if(m.k==='ultra') B.en=0; else B.en=Math.min(ENERGY,B.en+1);
      if(m.k==='strong') S.coins++;
      if(beats(me.el,fo.el)){dmg=Math.round(dmg*1.5);note+=` Super effective! ${me.el}克${fo.el}`}
      if(me.sleepy){dmg=Math.round(dmg*0.5);note+=' (sleepy, half power)'}
      fo.hp-=dmg; $('#meB').classList.add('lunge'); const pw=m.k==='ultra'?2:m.k==='strong'?1:0; FX.shoot($('#meB'),$('#foB'),me.el,[4,12,40][pw],260,pw>0); if(sfx.atk) sfx.atk(me.el,pw);
      setTimeout(()=>{ if(!here()) return; (sfx.thud||sfx.hit)(dmg); if(m.k==='ultra') document.querySelector('.arena').classList.add('boom'); FX.hit($('#foB'),me.el,dmg); FX.number($('#foB'),'−'+dmg,beats(me.el,fo.el)?'super':''); FX.impact(dmg); if(fo.hp<=0) sfx.faint&&setTimeout(sfx.faint,180); $('#foB').classList.add('ouch'); $('#foB').innerHTML=fo.ink?A.inkSVG('flee'):A.beastSVG(fo.c,fo.el,fo.st,{mood:'hurt',look:false}); setHp('foe',fo); fx(note); },250);
      if(B.charge&&fo.hp>0){ const d=beats(fo.el,me.el)?50:40; wait=2500; me.hp-=d; setTimeout(()=>foeHit(d,'The big attack lands! −'+d),1150); } }
  } else {
    sfx.no(); let dmg=beats(fo.el,me.el)?45:30, note=beats(fo.el,me.el)?`Ouch! ${fo.el}克${me.el}`:'Ouch!'; if(B.charge) dmg+=15; if(m.k==='guard'){dmg=Math.round(dmg/2);note='Guard held. Only half damage!'} if(B.tut) dmg=Math.min(15,Math.max(0,me.hp-10)); me.hp-=dmg;
    foeHit(dmg,note);
    $('#expl').innerHTML=`<div class="expl"><b>Answer: <span class="zh">${esc(q.o[q.a])}</span></b><div class="small">${esc(q.e||'')}</div></div>`;
  }
  save();
  let gone=false;
  const next=()=>{
    if(gone||!here()) return; gone=true; B.qi++;
    if(fo.hp<=0){ B.fi++; if(B.fi>=B.foe.length) return battleEnd(true); const nf=B.foe[B.fi]; B.log='Next: '+(nf.ink?nf.name:nf.c+' ('+A.EL_NAME[nf.el]+')')+'. Choose a move!'; }
    if(me.hp<=0){ const n=B.me.findIndex(x=>x.hp>0); if(n<0) return battleEnd(false); B.mi=n; B.log=`${me.c} fainted. Go, ${B.me[n].c}!`; }
    else if(fo.hp>0) B.log=ok?'Nice! Choose your next move.':'You can do it! Choose your next move.';
    startTurn(B); rBattle();
  };
  if(ok){ later(next,wait); if((S.skipTip||0)<4){ S.skipTip=(S.skipTip||0)+1; $('#expl').innerHTML='<p class="small muted center" style="margin:10px 0 0">Tap anywhere to skip the wait</p>'; } } else { const nb=document.createElement('button'); nb.className='btn big'; nb.style.marginTop='10px'; nb.textContent='Next turn ›'; nb.onclick=()=>next(); $('#expl').appendChild(nb); }
}
function battleEnd(win){
  const B=ctx; const g=B.g; if(!win&&sfx.lose) sfx.lose();
  if(B.onEnd){ save(); return B.onEnd(win); }
  let msg='';
  if(win){ const first=B.gym&&!S.gyms[g]; const coins=B.gym?(first?60:20):10; S.coins+=coins; addXP(B.gym?100:40); logAct('battle'); activity('battle');
    if(B.gym) S.gyms[g]=true;
    msg=`${B.gym?`<div style="width:150px;margin:0 auto">${A.trainerSVG(g)}</div>`:''}<h2>${B.gym?(first?'You won the gym badge!':'Gym rematch won!'):'You won!'}</h2>${B.gym&&first?`<div style="margin:6px auto;width:72px" class="pop">${IC.badge(g).replace(/width="28" height="28"/,'width="72" height="72"')}</div><p>${g<6?`<b>${A.REGIONS[g].en}</b> is now open, with P${g+1} beasts.`:'You have beaten every gym. Champion!'}</p>`:''}<p class="muted">+${coins} coins · +${B.gym?100:40} XP</p>`;
    sfx.win();
  } else { addXP(15); msg=`<h2>Your team needs a rest</h2><p>Good try! Every question you answered made you stronger. Wake up sleepy beasts and evolve them to hit harder.</p><p class="muted">+15 XP</p>`; }
  save();
  modal(`<div class="center">${msg}<button class="btn gold big" onclick="G.close();G.go('region',{g:${g}})">Continue ›</button></div>`);
}
function leaveBattle(){ if(ctx.onLeave) return ctx.onLeave(); go('region',{g:ctx.g})}

/* ---------- more & parent ---------- */
function rMore(){
  $('#app').innerHTML=`<div class="row between"><button class="btn small light" onclick="G.go('camp')">‹ Camp</button></div><h1 style="margin-top:8px">Settings and grown-ups</h1>
  <div class="masonry">
  <div class="card"><h2>For grown-ups</h2><p class="muted">Progress, accuracy and what this game covers for the PSLE.</p><button class="btn" onclick="G.go('parent')">Open parent screen ›</button></div>
  ${window.HB_APPSETTINGS?window.HB_APPSETTINGS():''}
  <div class="card"><h2>Other PSLE practice</h2><p class="muted">Everything is now inside 字兽: comprehension in the Story tab, and composition, oral and listening in the Academy. The classic game is still here if he misses it.</p><a class="btn light" href="classic.html?from=beasts">Open the classic practice game ›</a></div>
  <div class="card"><h2>Reminders</h2>${remindCard()}</div>
  ${voiceCard()}<div class="card"><h2>Settings</h2><div class="row"><button class="btn light" onclick="G.askLevel()">My level: Primary ${S.level||1}</button><button class="btn light" onclick="G.toggleMusic()">Music: ${S.music!==false?'on':'off'}</button><button class="btn light" onclick="G.toggleSound()">Sound effects: ${S.sound?'on':'off'}</button><button class="btn light" onclick="G.rename()">Change name</button></div><div class="row" style="margin-top:10px"><button class="btn light" style="color:#c0262c" onclick="G.resetAsk()">Reset game</button></div></div>
  </div><p class="small muted">Characters: MOE 2015 Chinese syllabus (欢乐伙伴). Meanings: CC-CEDICT, CC BY-SA 4.0. Stroke data: Hanzi Writer / Make Me a Hanzi (Arphic Public License). All beasts are original artwork.</p>`;
}
function rParent(){
  const ids=Object.keys(S.team); const due=dueList().length;
  const rvAcc=S.stats.rv?Math.round(S.stats.rvok/S.stats.rv*100):0, bAcc=S.stats.bq?Math.round(S.stats.bok/S.stats.bq*100):0;
  const days=[...Array(14)].map((_,i)=>todayKey(now()-(13-i)*DAY)); const vals=days.map(d=>{const l=S.log[d]||{};return (l.catch||0)+(l.feed||0)+(l.word||0)+(l.q||0)}); const mx=Math.max(1,...vals);
  const strong=ids.filter(c=>S.team[c].box>=4).length;
  $('#app').innerHTML=`<div class="row between"><button class="btn small light" onclick="G.go('more')">‹ Settings</button></div><h1 style="margin-top:8px">Parent screen</h1>
  <div class="stat"><div><b>${ids.length}</b>characters caught (of ${LIST.length})</div><div><b>${strong}</b>remembered well (4+ reviews on time)</div><div><b>${due}</b>due for review now</div><div><b>${S.streak.n}</b>day streak</div></div>
  <div class="card" style="margin-top:14px"><h3>Last 14 days of activity</h3><div class="bars">${vals.map((v,i)=>`<i title="${days[i]}: ${v}" style="height:${v/mx*100}%"></i>`).join('')}</div><div class="row between small muted"><span>${days[0].slice(5)}</span><span>today</span></div></div>
  <div class="card"><h3>Characters by school year</h3>${[1,2,3,4,5,6].map(g=>{const T=(POOL[g]||[]).length,n=caughtIn(g);return `<div class="typebar"><span>P${g}</span><span class="t"><i style="width:${n/T*100}%;background:#3aa860"></i></span><span>${n}/${T}</span></div>`}).join('')}</div>
  <div class="card"><h3>Accuracy</h3><p>Writing from memory (reviews): <b>${rvAcc}%</b> of ${S.stats.rv} · First-time catches with 0–1 mistakes: <b>${S.stats.ct?Math.round(S.stats.cp/S.stats.ct*100):0}%</b> · Words learned: <b>${S.stats.wl}</b></p>
  <p>Paper 2 language questions in battles: <b>${bAcc}%</b> of ${S.stats.bq}</p>${Object.keys(TYPE_NAME).map(t=>{const x=S.stats.ty[t];if(!x)return'';return `<div class="typebar"><span>${TYPE_NAME[t]}</span><span class="t"><i style="width:${x.ok/x.n*100}%"></i></span><span>${Math.round(x.ok/x.n*100)}%</span></div>`}).join('')}
  <p class="small muted">Battles aim for about 85% correct: if he gets most right the questions get harder, and if he struggles they get easier.</p></div>
  ${EXTRA_PARENT.map(fn=>fn()).join('')}
  <div class="card"><h3>What this stage covers</h3><p class="small">识字写字 (all 1,069 characters in the MOE list for his cohort), recall writing like 听写, word knowledge for each character, and Paper 2 语文应用 multiple choice. The Story tab covers 短文填空, 阅读理解一, 阅读理解二, 完成对话 and 书面互动. The Academy covers 作文 (picture and topic compositions), 口试 (朗读 and 会话) and 听力.</p></div>`;
}
async function encode(obj){const json=JSON.stringify(obj);try{if(window.CompressionStream){const cs=new Blob([json]).stream().pipeThrough(new CompressionStream('deflate-raw'));const buf=new Uint8Array(await new Response(cs).arrayBuffer());let s='';buf.forEach(b=>s+=String.fromCharCode(b));return 'HB1Z.'+btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}}catch(e){}return 'HB1J.'+btoa(unescape(encodeURIComponent(json)))}
async function decode(code){code=code.trim();if(code.startsWith('HB1Z.')){const b=atob(code.slice(5).replace(/-/g,'+').replace(/_/g,'/'));const u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const ds=new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'));return JSON.parse(await new Response(ds).text())}if(code.startsWith('HB1J.'))return JSON.parse(decodeURIComponent(escape(atob(code.slice(5)))));throw new Error('bad')}
async function exportSave(){const c=await encode(S);modal(`<h2>Your save code</h2><p class="muted small">Copy this and load it on the other device (Settings, at the top right › Load a save code).</p><textarea id="sc" readonly style="width:100%;height:140px;font:13px monospace;border-radius:12px;border:2px solid #eadfcd;padding:8px">${esc(c)}</textarea><div class="row" style="margin-top:8px"><button class="btn" onclick="G.copySave()">Copy</button><button class="btn light" onclick="G.close()">Close</button></div>`)}
function copySave(){const t=$('#sc');try{navigator.clipboard.writeText(t.value).then(()=>toast('Copied!'),()=>{t.select();toast('Select all and copy')})}catch(e){t.select()}}
function importSave(){modal(`<h2>Load a save code</h2><p class="muted small">This replaces the progress on this device.</p><textarea id="sci" style="width:100%;height:140px;font:13px monospace;border-radius:12px;border:2px solid #eadfcd;padding:8px"></textarea><div class="row" style="margin-top:8px"><button class="btn" onclick="G.doImport()">Load</button><button class="btn light" onclick="G.close()">Cancel</button></div>`)}
async function doImport(){try{const o=await decode($('#sci').value);if(!o||!o.team)throw 0;S=Object.assign(fresh(),o);S.backup=Object.assign({},S.backup,{t:Date.now()});save();close();go('camp');toast('Progress loaded. Welcome back, '+S.name+'!')}catch(e){toast('That code did not work. Check it was copied fully.')}}
function toggleSound(){S.sound=!S.sound;save();render()}
/* reminders: in-app, notifications while the game is open, and a calendar alarm */
function remindCard(){const R=S.remind||{time:'17:00'};const can='Notification' in window;const perm=can?Notification.permission:'unsupported';
  return `<p class="muted small">Beasts get sleepy when it's time to review a character. Choose when to be reminded each day.</p>
  <div class="row"><label for="rt"><b>Reminder time</b></label><input id="rt" type="time" value="${R.time||'17:00'}" style="width:auto" onchange="G.setRemind(this.value)"></div>
  <div class="row" style="margin-top:10px"><button class="btn light" onclick="G.calRemind()">Add a daily alarm to my calendar</button>${can?`<button class="btn light" onclick="G.notifOn()">${perm==='granted'&&R.on?'Notifications on ✓':'Turn on notifications'}</button>`:''}</div>
  <p class="small muted" style="margin-top:8px">${can?'Notifications pop up while the game is open (even in another tab).':'This browser can only show notifications if 字兽 is added to the Home Screen (Share › Add to Home Screen).'} The calendar alarm works even when the game is closed.</p>`}
function setRemind(t){S.remind=Object.assign(S.remind||{},{time:t});save();toast('Reminder time set to '+t)}
async function notifOn(){try{const p=await Notification.requestPermission();if(p==='granted'){S.remind=Object.assign(S.remind||{time:'17:00'},{on:true});save();new Notification('字兽 Hanzi Beasts',{body:'Reminders are on! We will tell you when your beasts get sleepy.'});}else toast('Notifications were not allowed.')}catch(e){toast('Notifications are not available here.')}render()}
function calRemind(){const t=(S.remind&&S.remind.time)||'17:00';const [hh,mm]=t.split(':');const d=new Date();const ds=d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0');
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//HanziBeasts//EN','BEGIN:VEVENT','UID:hanzi-beasts-daily@local','DTSTAMP:'+ds+'T000000','DTSTART:'+ds+'T'+hh+mm+'00','DURATION:PT15M','RRULE:FREQ=DAILY','SUMMARY:字兽 Hanzi Beasts: wake up your beasts!','DESCRIPTION:Your beasts are getting sleepy. 10 minutes of Chinese practice keeps them awake.','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Your 字兽 beasts are sleepy!','TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  try{const cf=new File([ics],'hanzi-beasts-reminder.ics',{type:'text/calendar'});if(navigator.standalone&&navigator.canShare&&navigator.canShare({files:[cf]})){navigator.share({files:[cf]}).catch(()=>{});return}}catch(e){}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='hanzi-beasts-reminder.ics';document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),500);toast('Open the file to add the daily alarm to your calendar')}catch(e){toast('Could not create the calendar file here.')}}
function sleepyNames(){const d=dueList();return d.slice(0,3).join('、')+(d.length>3?` and ${d.length-3} more`:'')}
function remindTick(){try{const R=S.remind;if(!R||!R.on||!('Notification' in window)||Notification.permission!=='granted')return;const d=dueList();if(!d.length)return;const [hh,mm]=(R.time||'17:00').split(':').map(Number);const n=new Date();const today=todayKey();
  if(R.last!==today&&(n.getHours()>hh||(n.getHours()===hh&&n.getMinutes()>=mm))){R.last=today;save();new Notification('Your beasts are sleepy! 💤'.replace(' 💤',''),{body:`${sleepyNames()} need${d.length===1?'s':''} you. Write them to wake them up!`,tag:'hb-sleepy'})}}catch(e){}}
setInterval(remindTick,60000);
function resetAsk(){modal(`<h2>Reset the game?</h2><p>This deletes <b>all</b> progress on this device: ${Object.keys(S.team).length} beasts, ${S.coins} coins, story chapters, saved compositions and streaks. It cannot be undone.</p><p class="muted small">Tip: back up first, so you can bring this progress back later.</p><div class="row"><button class="btn light" onclick="G.exportSave()">Back up first</button><button class="btn" style="background:#e5484d" onclick="G.resetSure()">Reset…</button><button class="btn light" onclick="G.close()">Cancel</button></div>`)}
function resetSure(){modal(`<h2>Are you really sure?</h2><p>Every beast will be gone and the game will start again from the beginning.</p><div class="row"><button class="btn" style="background:#e5484d" onclick="G.resetDo()">Yes, reset everything</button><button class="btn light" onclick="G.close()">No, keep my game</button></div>`)}
function resetDo(){try{localStorage.removeItem(KEY)}catch(e){}S=fresh();close();screen='intro';ctx={};render();toast('The game has been reset.')}
function toggleMusic(){S.music=S.music===false;save();render();toast('Music '+(S.music?'on':'off'))}
function askLevel(){modal(`<h2>Which level do you want to play?</h2><p class="muted">Pick your school year. Regions up to your level open straight away, and questions match your level. You can change this any time in Settings.</p><div class="opts">${[1,2,3,4,5,6].map(k=>`<button class="opt ${S.level===k?'ok':''}" onclick="G.setLevel(${k})">Primary ${k}</button>`).join('')}</div>`)}
function setLevel(k){S.level=k;save();close();toast('Level set to Primary '+k+'. Regions up to P'+k+' are open!');render()}
function rename(){modal(`<h2>Trainer name</h2><input id="rn" maxlength="16" value="${esc(S.name)}"><div class="row" style="margin-top:10px"><button class="btn" onclick="G.doRename()">Save</button><button class="btn light" onclick="G.close()">Cancel</button></div>`)}
function doRename(){const v=($('#rn').value||'').trim();if(v){S.name=v;save()}close();render()}

window.G={setVoice,togEar,hush,firstBattle,setName,dailyBattle,useMove,swapTo,useHint,usePotion,evolveNow,pickTog,pickGo,resetAsk,resetSure,resetDo,setRemind,notifOn,calRemind,pickLevel,setLevel,askLevel,toggleMusic,swarm,swarmAns,choosePack,setPack,go,render,close,toast,say,pickStarter,startGame,search,showStrokes,padSkip:()=>window.__padDone&&window.__padDone(),afterCatch,startFeed,feedGiveUp,detail,setLead,teach,teachSomeone,dexCatch,trainerBattle,gymBattle,answer,leaveBattle,exportSave,importSave,doImport,copySave,toggleSound,rename,doRename,_state:()=>S,_ctx:()=>ctx};
window.HB={chooseQ,speakParts,hush,canHear,zhVoices,qText,encode,get screen(){return screen},qPools,genQs,rankQ,recordQ,later,TYPE_INS,A,go2:go,pickTeam,checkEvolve,get S(){return S},save,go,render,modal,close,toast,say,sfx,addXP,activity,logAct,BY,LIST,esc,shuffle,rnd,IC,speakBtn,myTeamForBattle,pickQs,dayStart,DAY,now,get ctx(){return ctx},EXTRA,EXTRA_PARENT,packCheck,chestHTML,$,stageOf};
// prefill name from the classic game if present
try{Object.keys(S.team).forEach(c=>{const e=S.team[c];if(e.st==null){const b=BY[c];if(!b)return;const L=e.words.length,T=b.words.length;let st=0;if(L>=1||e.box>=3)st=1;if(L>=Math.min(3,Math.max(1,T))&&e.box>=4)st=2;e.st=st}})}catch(e){}
try{if(!S.name){const old=JSON.parse(localStorage.getItem('cfl_save_v1')||'null');if(old&&old.name)S.name=old.name}}catch(e){}
window.addEventListener('DOMContentLoaded',()=>render());
})();
