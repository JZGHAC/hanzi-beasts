/* 字兽 effects: particles, damage numbers, flying coins and the richer sound set.
   Everything here is decoration: if it is missing or motion is reduced, the game still works. */
(function(){
'use strict';
const H=window.HB; if(!H) return;
const calm=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
const COL={'火':['#ff5a2c','#ffa62b','#ffd23f'],'水':['#2f8fe0','#7cc4f2','#e3f6ff'],'木':['#3aa860','#9bd34a','#d8f59a'],'金':['#ffd23f','#fff6c9','#b9c4d2'],'土':['#8a5a3c','#c9ae8a','#e0a070'],'墨':['#2a2440','#544c99','#120e2e'],star:['#ffd23f','#ffb52e','#fff3b0'],party:['#ff5a5f','#ffd23f','#53b3f5','#5fc27a','#c084fc']};
/* ---------- particles on one canvas ---------- */
let cv=null,cx=null,ps=[],raf=0,last=0,ptr={x:innerWidth/2,y:innerHeight/2,t:0};
addEventListener('pointerdown',e=>{ptr={x:e.clientX,y:e.clientY,t:Date.now()}},{capture:true,passive:true});
addEventListener('pointermove',e=>{ptr={x:e.clientX,y:e.clientY,t:Date.now()}},{capture:true,passive:true});
function canvas(){ if(!cv){ cv=document.createElement('canvas'); cv.id='fxcv'; cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:80'; cv.setAttribute('aria-hidden','true'); document.body.appendChild(cv); cx=cv.getContext('2d'); }
  const d=Math.min(2,devicePixelRatio||1),w=Math.round(innerWidth*d),h=Math.round(innerHeight*d); if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h} cx.setTransform(d,0,0,d,0,0); }
function shape(p){ const r=p.r; cx.fillStyle=p.c; cx.beginPath();
  if(p.k==='火'){ cx.moveTo(0,-r*1.5); cx.quadraticCurveTo(r*1.2,-r*.2,r*.8,r*.6); cx.quadraticCurveTo(0,r*1.4,-r*.8,r*.6); cx.quadraticCurveTo(-r*1.2,-r*.2,0,-r*1.5); }
  else if(p.k==='木'){ cx.moveTo(0,-r*1.4); cx.quadraticCurveTo(r*1.2,0,0,r*1.4); cx.quadraticCurveTo(-r*1.2,0,0,-r*1.4); }
  else if(p.k==='金'||p.k==='star'){ for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?r*.35:r*1.3; cx[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q);} }
  else if(p.k==='土'){ cx.moveTo(-r,0); cx.lineTo(-r*.4,-r); cx.lineTo(r*.8,-r*.6); cx.lineTo(r,r*.5); cx.lineTo(-r*.1,r); }
  else if(p.k==='party'){ cx.rect(-r,-r*.5,r*2,r); }
  else cx.arc(0,0,r,0,6.29);
  cx.closePath(); cx.fill(); if(p.k==='水'){ cx.strokeStyle='#2f8fe0'; cx.lineWidth=1.5; cx.stroke(); } }
function frame(t){ raf=0; const dt=Math.min(.04,(t-last)/1000||.016); last=t; canvas(); cx.clearRect(0,0,innerWidth,innerHeight);
  ps=ps.filter(p=>(p.l-=dt)>0); for(const p of ps){ if(p.w>0){p.w-=dt;continue} p.vy+=p.g*dt; p.vx*=1-p.d*dt; p.vy*=1-p.d*dt*.4; p.x+=p.vx*dt; p.y+=p.vy*dt; p.a+=p.s*dt; cx.save(); cx.globalAlpha=Math.min(1,p.l/p.m*2.2); cx.translate(p.x,p.y); cx.rotate(p.a); shape(p); cx.restore(); }
  if(ps.length) raf=requestAnimationFrame(frame); else cx.clearRect(0,0,innerWidth,innerHeight); }
function add(p){ if(ps.length<420) ps.push(Object.assign({a:Math.random()*6,s:(Math.random()-.5)*8,g:500,d:1.2,w:0},p,{m:p.l})); if(!raf){last=performance.now();raf=requestAnimationFrame(frame)} }
function burst(x,y,k,n,o){ if(calm()) return; o=o||{}; const c=COL[k]||COL.star, up=k==='火'||k==='水'; for(let i=0;i<n;i++){ const a=Math.random()*6.283,v=(o.v||260)*(.35+Math.random()*.9); add({x,y,k,c:c[i%c.length],r:(o.r||7)*(.6+Math.random()*.8),vx:Math.cos(a)*v,vy:Math.sin(a)*v-(up?90:120),g:up?-60:620,l:.5+Math.random()*.5}); } }
function confetti(){ if(calm()) return; for(let i=0;i<90;i++) add({x:Math.random()*innerWidth,y:-20-Math.random()*120,k:'party',c:COL.party[i%5],r:5+Math.random()*4,vx:(Math.random()-.5)*160,vy:120+Math.random()*220,g:220,d:.6,l:1.8+Math.random()*1.2}); }
function mid(e){ const r=e.getBoundingClientRect(); return [r.left+r.width/2,r.top+r.height*.55]; }
/* projectiles fly from one beast to the other, then burst */
function shoot(from,to,k,n,ms,big){ if(calm()||!from||!to) return; const [x,y]=mid(from),[X,Y]=mid(to),T=ms/1000; for(let i=0;i<n;i++){ const w=i/n*T*.35,t=T-w, oy=(Math.random()-.5)*(big?90:36), g=0; add({x:x+(Math.random()-.5)*30,y:y+oy*.3,k,c:(COL[k]||COL.star)[i%3],r:(big?14:9)*(.7+Math.random()*.6),vx:(X-x)/t,vy:(Y+oy-y)/t,g,d:0,l:t+w,w}); } }
function hit(el,k,power){ if(!el) return; const [x,y]=mid(el); burst(x,y,k,power>90?46:power>40?26:14,{v:power>90?420:300,r:power>90?11:8}); }
function number(el,text,cls){ if(!el) return; const a=el.closest('.arena'); if(!a) return; const r=el.getBoundingClientRect(),q=a.getBoundingClientRect(),d=document.createElement('div'); d.className='dmg '+(cls||''); d.textContent=text; d.style.left=(r.left-q.left+r.width/2)+'px'; d.style.top=(r.top-q.top+r.height*.62)+'px'; a.appendChild(d); setTimeout(()=>d.remove(),1100); }
/* hit-stop: hold every animation in the arena for a moment, then shake */
function impact(power){ const a=document.querySelector('.arena'); if(!a||calm()) return; a.classList.add('freeze'); setTimeout(()=>{ a.classList.remove('freeze'); const c=power>90?'q3':power>40?'q2':'q1'; a.classList.remove('q1','q2','q3'); void a.offsetWidth; a.classList.add(c); setTimeout(()=>a.classList.remove(c),420); },power>90?130:80); }
/* pen sparkles */
function pen(){ if(Date.now()-ptr.t<800) burst(ptr.x,ptr.y,'star',7,{v:130,r:4.5}); }

/* ---------- coins: watch the total, fly the difference ---------- */
let shown=null,busy=false;
const pill=()=>{const c=[...document.querySelectorAll('.pill .coinic')].pop();return c&&c.offsetParent!==null?c.closest('.pill'):c?c.closest('.pill'):null};
function label(p,v){ const n=[...p.childNodes].reverse().find(x=>x.nodeType===3&&/\d/.test(x.textContent)); if(n) n.textContent=' '+v; }
function coins(){ const S=H.S; if(!S) return; if(shown==null||S.coins<shown||S.coins-shown>400){ shown=S.coins; return; } const d=S.coins-shown; if(!d||busy) return; busy=true;
  setTimeout(()=>{ busy=false; const to=H.S.coins, from=shown, p=pill(), n=Math.min(10,Math.max(1,Math.ceil((to-from)/3))); if(to<=from){shown=to;return} shown=to; if(!p){ H.sfx.coin(0); return; }
    const r=p.getBoundingClientRect(),X=r.left+18,Y=r.top+r.height/2, fresh=Date.now()-ptr.t<3000, x=fresh?ptr.x:innerWidth/2,y=fresh?ptr.y:innerHeight/2; label(p,from);
    for(let i=0;i<n;i++) setTimeout(()=>{ H.sfx.coin(i); const q=pill(); if(q){ label(q,Math.round(from+(to-from)*(i+1)/n)); q.classList.remove('bump'); void q.offsetWidth; q.classList.add('bump'); } },(calm()?0:520)+i*70);
    if(!calm()) for(let i=0;i<n;i++){ const c=document.createElement('i'); c.className='flycoin'; c.style.left=x+'px'; c.style.top=y+'px'; document.body.appendChild(c); const ox=(Math.random()-.5)*90,oy=-30-Math.random()*60;
      const an=c.animate([{transform:'translate(-50%,-50%) scale(.4)'},{transform:`translate(calc(-50% + ${ox}px),calc(-50% + ${oy}px)) scale(1.1)`,offset:.35},{transform:`translate(calc(-50% + ${X-x}px),calc(-50% + ${Y-y}px)) scale(.7)`}],{duration:520,delay:i*70,easing:'cubic-bezier(.5,0,.6,1)',fill:'both'}); an.onfinish=()=>c.remove(); setTimeout(()=>c.remove(),2500); }
  },60); }

/* ---------- sounds ---------- */
let AC=null,out=null,nb=null;
function ac(){ if(!H.S||!H.S.sound) return null; try{ if(!AC){ AC=new (window.AudioContext||window.webkitAudioContext)(); out=AC.createDynamicsCompressor(); out.connect(AC.destination); } if(AC.state==='suspended') AC.resume(); return AC; }catch(e){return null} }
function env(g,t,d,v){ g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(v,t+.008); g.gain.exponentialRampToValueAtTime(.0001,t+d); }
function swp(f1,f2,d,type,v,w){ if(!ac()) return; const t=AC.currentTime+(w||0),o=AC.createOscillator(),g=AC.createGain(); o.type=type; o.frequency.setValueAtTime(f1,t); o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+d); env(g,t,d,v); o.connect(g); g.connect(out); o.start(t); o.stop(t+d+.03); }
function nz(type,f1,f2,d,v,w,q){ if(!ac()) return; if(!nb){ nb=AC.createBuffer(1,AC.sampleRate,AC.sampleRate); const a=nb.getChannelData(0); for(let i=0;i<a.length;i++) a[i]=Math.random()*2-1; }
  const t=AC.currentTime+(w||0),s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain(); s.buffer=nb; fl.type=type; fl.Q.value=q||1; fl.frequency.setValueAtTime(f1,t); fl.frequency.exponentialRampToValueAtTime(f2,t+d); env(g,t,d,v); s.connect(fl); fl.connect(g); g.connect(out); s.start(t); s.stop(t+d+.03); }
const PENTA=[523,587,659,784,880,1046,1175,1318,1568,1760];
const ATK={
 '火':k=>{nz('bandpass',500,2600,.3+k*.12,.16+k*.05);swp(180,70,.3+k*.12,'sawtooth',.05+k*.02)},
 '水':k=>{for(let i=0;i<3+k*2;i++)swp(420+i*110,900+i*130,.09,'sine',.1,i*.05);if(k)nz('lowpass',900,200,.4+k*.15,.14)},
 '木':k=>{for(let i=0;i<2+k;i++)nz('highpass',2500,5500,.08,.12,i*.07);swp(300,520,.16,'triangle',.1)},
 '金':k=>{for(let i=0;i<=k;i++){swp(1500+i*320,1420+i*320,.35,'triangle',.08,i*.06);swp(2300+i*320,2250,.25,'sine',.05,i*.06)}},
 '土':k=>{swp(120,42,.28+k*.12,'sine',.28);nz('lowpass',500,90,.3+k*.12,.2)},
 '墨':k=>{swp(260,90,.3,'square',.04);nz('lowpass',700,150,.25,.12)}};
Object.assign(H.sfx,{
 atk:(el,k)=>(ATK[el]||ATK['火'])(k), thud:p=>{swp(p>90?170:200,45,p>90?.35:.2,'sine',p>90?.34:.24);nz('lowpass',1400,180,p>90?.3:.14,p>90?.22:.14)},
 coin:i=>{const f=988+Math.min(i,8)*40;swp(f,f,.06,'square',.03);swp(f*1.335,f*1.335,.18,'square',.03,.06)},
 tab:()=>swp(520,700,.06,'sine',.07), charge:()=>{swp(110,330,.6,'sawtooth',.05);swp(112,336,.6,'square',.025)}, block:()=>{swp(900,880,.25,'triangle',.12);nz('highpass',3000,1500,.12,.1)},
 heal:()=>[523,659,880].forEach((f,i)=>swp(f,f*1.02,.18,'sine',.1,i*.07)), faint:()=>swp(420,80,.55,'triangle',.13), lose:()=>[392,349,294,262].forEach((f,i)=>swp(f,f*.99,.32,'triangle',.11,i*.17)),
 combo:n=>{const f=PENTA[Math.min(PENTA.length-1,n)];swp(f,f,.12,'triangle',.14);swp(f*1.5,f*1.5,.16,'sine',.08,.05)}, tick:()=>swp(1250,1250,.04,'square',.035)});
const win0=H.sfx.win; H.sfx.win=()=>{win0();confetti()};
document.addEventListener('pointerdown',e=>{ if(e.target.closest&&e.target.closest('#tabs button,.tabs2 button')) H.sfx.tab(); },true);
window.HBFX={burst,confetti,shoot,hit,number,impact,pen,coins,mid,count:()=>ps.length};
coins();
})();
