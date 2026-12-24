/* 字兽 background music — original tunes generated live with Web Audio
   (pentatonic scale, so it sounds a little like traditional Chinese music). No audio files needed. */
(function(){
'use strict';
let duckG=null, ducked=false, sayUntil=0, ctx=null, master=null, timer=null, cur=null, step=0, nextT=0, on=false, vol=0.5;
// C pentatonic over three octaves
const SC=[48,50,52,55,57,60,62,64,67,69,72,74,76,79,81,84];
const f=m=>440*Math.pow(2,(m-69)/12);
/* Each tune has three or four sections played in a longer form, with small random ornaments, so it does not wear thin. */
const TR={
  camp:{bpm:84,inst:'pluck',drum:false,form:'ABACDB',sec:{A:[[7,null,9,null,8,7,null,5,6,null,7,null,5,null,null,null,7,null,9,null,10,9,null,7,8,null,6,null,7,null,null,null],[0,null,null,null,3,null,null,null,1,null,null,null,4,null,null,null,0,null,null,null,3,null,null,null,1,null,null,null,0,null,null,null]],B:[[10,null,null,9,10,null,12,null,11,null,9,null,10,null,null,null,9,null,null,8,9,null,10,null,8,null,7,null,6,null,null,null],[3,null,null,null,5,null,null,null,1,null,null,null,3,null,null,null,4,null,null,null,1,null,null,null,4,null,null,null,1,null,null,null]],C:[[5,null,6,7,null,6,5,null,7,null,8,9,null,8,7,null,9,null,7,null,8,null,6,null,7,6,5,null,5,null,null,null],[0,null,null,null,4,null,null,null,3,null,null,null,1,null,null,null,0,null,null,null,4,null,null,null,1,null,null,null,0,null,null,null]],D:[[null,null,7,null,null,null,9,null,null,null,8,null,7,null,null,null,null,null,6,null,null,null,8,null,null,null,7,null,5,null,null,null],[3,null,5,null,null,null,null,null,1,null,4,null,null,null,null,null,3,null,5,null,null,null,null,null,4,null,1,null,null,null,null,null]]}},
  explore:{bpm:108,inst:'pluck',drum:'soft',form:'AABACADB',sec:{A:[[5,7,8,null,7,5,null,7,8,9,10,null,9,null,7,null,5,7,8,null,10,9,8,7,6,null,5,null,null,null,null,null],[0,null,5,null,3,null,5,null,1,null,6,null,4,null,6,null,0,null,5,null,3,null,5,null,1,null,4,null,0,null,null,null]],B:[[10,null,9,10,12,null,10,null,9,null,8,9,10,null,null,null,9,null,8,9,10,null,9,null,7,null,8,7,5,null,null,null],[3,null,5,null,3,null,5,null,1,null,4,null,1,null,4,null,4,null,6,null,4,null,6,null,0,null,3,null,0,null,null,null]],C:[[7,7,null,8,9,null,7,null,8,8,null,9,10,null,8,null,9,9,null,10,12,null,10,null,9,8,7,8,9,null,null,null],[0,null,3,null,0,null,3,null,1,null,4,null,1,null,4,null,3,null,5,null,3,null,5,null,4,null,6,null,4,null,null,null]],D:[[12,null,null,10,9,null,null,null,10,null,null,9,7,null,null,null,9,null,null,8,7,null,6,null,7,null,null,null,null,null,null,null],[3,null,null,null,5,null,null,null,1,null,null,null,3,null,null,null,4,null,null,null,1,null,null,null,0,null,3,null,5,null,null,null]]}},
  story:{bpm:72,inst:'flute',drum:false,form:'ABAC',sec:{A:[[9,null,null,8,7,null,null,null,6,null,7,null,5,null,null,null,7,null,null,9,10,null,9,null,8,null,7,null,6,null,null,null],[0,null,null,null,null,null,null,null,3,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,4,null,null,null,null,null,null,null]],B:[[12,null,null,11,10,null,null,null,9,null,10,null,7,null,null,null,8,null,null,9,10,null,8,null,7,null,6,null,5,null,null,null],[3,null,null,null,null,null,null,null,5,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null]],C:[[7,null,null,null,8,null,9,null,null,null,null,null,7,null,null,null,6,null,null,null,7,null,8,null,null,null,6,null,5,null,null,null],[1,null,null,null,4,null,null,null,0,null,null,null,3,null,null,null,1,null,null,null,4,null,null,null,0,null,null,null,null,null,null,null]]}},
  battle:{bpm:138,inst:'square',drum:'hard',form:'AABAACDB',sec:{A:[[10,null,10,9,7,null,9,null,10,null,12,null,11,10,9,null,7,null,7,6,5,null,6,null,7,null,9,null,8,7,5,null],[0,0,null,0,3,null,3,null,1,1,null,1,4,null,4,null,0,0,null,0,3,null,3,null,2,2,null,2,4,null,5,null]],B:[[12,null,12,11,10,null,9,10,11,null,11,10,9,null,7,null,10,null,10,9,8,null,7,8,9,null,7,null,6,7,9,null],[3,3,null,3,5,null,5,null,4,4,null,4,6,null,6,null,1,1,null,1,4,null,4,null,3,3,null,3,4,null,4,null]],C:[[7,9,10,9,7,9,10,12,8,9,11,9,8,9,11,13,7,9,10,9,12,10,9,7,6,7,9,7,6,null,6,null],[0,null,0,null,0,null,0,null,1,null,1,null,1,null,1,null,3,null,3,null,3,null,3,null,4,null,4,null,4,4,4,4]],D:[[5,null,null,null,7,null,null,null,6,null,null,null,9,null,null,null,5,null,null,null,7,null,null,null,8,null,9,null,10,null,null,null],[0,0,null,0,0,0,null,0,1,1,null,1,1,1,null,1,3,3,null,3,3,3,null,3,4,4,null,4,4,4,4,4]]}},
};
function init(){ if(ctx) return true; try{ ctx=new (window.AudioContext||window.webkitAudioContext)(); master=ctx.createGain(); master.gain.value=0.0; duckG=ctx.createGain(); duckG.gain.value=1; master.connect(duckG); duckG.connect(ctx.destination); return true;}catch(e){return false} }
function note(freq,t,dur,type,gain,lp){
  const o=ctx.createOscillator(), g=ctx.createGain(); o.type=type; o.frequency.value=freq;
  let node=o; if(lp){ const fl=ctx.createBiquadFilter(); fl.type='lowpass'; fl.frequency.value=lp; o.connect(fl); node=fl; }
  node.connect(g); g.connect(master);
  g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(gain,t+0.012); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.start(t); o.stop(t+dur+0.05);
}
let noiseBuf=null;
function noise(t,dur,gain,hp){ if(!noiseBuf){ noiseBuf=ctx.createBuffer(1,ctx.sampleRate*0.3,ctx.sampleRate); const d=noiseBuf.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; }
  const s=ctx.createBufferSource(); s.buffer=noiseBuf; const fl=ctx.createBiquadFilter(); fl.type='highpass'; fl.frequency.value=hp; const g=ctx.createGain(); s.connect(fl); fl.connect(g); g.connect(master);
  g.gain.setValueAtTime(gain,t); g.gain.exponentialRampToValueAtTime(0.0001,t+dur); s.start(t); s.stop(t+dur+0.02); }
function kick(t,gain){ const o=ctx.createOscillator(), g=ctx.createGain(); o.frequency.setValueAtTime(140,t); o.frequency.exponentialRampToValueAtTime(45,t+0.12); g.gain.setValueAtTime(gain,t); g.gain.exponentialRampToValueAtTime(0.0001,t+0.18); o.connect(g); g.connect(master); o.start(t); o.stop(t+0.2); }
function play(i,t){
  const T=TR[cur], sp=60/T.bpm/2, k=i%32, part=Math.floor(i/32)%T.form.length, [mel,bass]=T.sec[T.form[part]], b=bass[k];
  let m=mel[k]; const again=i>=32*T.form.length||part>0;
  if(again&&m!=null&&k%8!==0){ const r=Math.random(); if(r<.07) m=null; else if(r<.15&&m+1<SC.length) note(f(SC[m+1]+12),t-Math.min(.06,sp*.25),.08,'sine',.05); }
  if(m!=null){ const fr=f(SC[m]+12);
    if(T.inst==='pluck'){ note(fr,t,sp*2.2,'triangle',0.16); note(fr*2,t,sp*0.6,'sine',0.04); }
    else if(T.inst==='flute'){ note(fr,t,sp*3.2,'sine',0.14); note(fr*1.005,t+0.02,sp*3,'triangle',0.04,1800); }
    else { note(fr,t,sp*1.1,'square',0.05,2400); note(fr/2,t,sp*1.1,'triangle',0.06); } }
  if(b!=null) note(f(SC[b]-12+(cur==='battle'?12:0)),t,sp*(cur==='battle'?0.9:3.5),cur==='battle'?'sawtooth':'triangle',cur==='battle'?0.05:0.09,cur==='battle'?900:null);
  if(T.drum==='soft'){ if(i%8===0) kick(t,0.18); if(i%4===2) noise(t,0.05,0.03,6000); }
  if(T.drum==='hard'){ if(i%4===0) kick(t,0.3); if(i%2===1) noise(t,0.04,0.05,7000); if(i%8===4) noise(t,0.12,0.09,1500); }
}
function tick(){ if(!ctx||!cur) return; const T=TR[cur]; const sp=60/T.bpm/2;
  while(nextT<ctx.currentTime+0.15){ play(step,nextT); nextT+=sp; step++; } }
/* lower the music while Chinese is being spoken */
function duck(v){ if(!ctx||!duckG||v===ducked) return; ducked=v; duckG.gain.cancelScheduledValues(ctx.currentTime); duckG.gain.setTargetAtTime(v?0.1:1,ctx.currentTime,v?0.05:0.35); }
function speaking(ms){ sayUntil=Date.now()+(ms||1200); duck(true); }
let talk0=0;
setInterval(()=>{ let sp=false; try{sp=!!(window.speechSynthesis&&speechSynthesis.speaking)}catch(e){} if(!sp) talk0=0; else if(!talk0) talk0=Date.now(); if(talk0&&Date.now()-talk0>120000) sp=false; duck(sp||Date.now()<sayUntil); },150);
function setTrack(name){
  if(!TR[name]) return;
  if(name===cur&&timer) return;
  cur=name; if(!on||!init()) return;
  if(ctx.state==='suspended') ctx.resume();
  step=0; nextT=ctx.currentTime+0.08;
  master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setValueAtTime(0.0001,ctx.currentTime); master.gain.exponentialRampToValueAtTime(vol*0.5,ctx.currentTime+0.8);
  if(!timer) timer=setInterval(tick,30);
}
function enable(v){ on=!!v; if(!on){ if(timer){clearInterval(timer);timer=null} if(master&&ctx) master.gain.setTargetAtTime(0.0001,ctx.currentTime,0.1); return; }
  const t=cur||'camp'; cur=null; setTrack(t); }
// browsers only allow audio after a tap: start then
function unlock(){ if(on&&!timer&&cur){ const t=cur; cur=null; setTrack(t); } }
document.addEventListener('pointerdown',unlock,{capture:true});
document.addEventListener('visibilitychange',()=>{ if(!ctx) return; if(document.hidden) ctx.suspend(); else if(on) ctx.resume(); });
window.HBMUSIC={speaking,duckLevel:()=>duckG?duckG.gain.value:null,setTrack,enable,isOn:()=>on};
})();
