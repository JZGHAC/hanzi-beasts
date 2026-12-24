/* 字兽 stage 4 — the Beast Shop: hats, paint pots, camp decorations and helpful items */
(function(){
'use strict';
const H=window.HB, A=window.HBART; if(!H) return;
const {esc,$}=H;
const O='#2d3142';
function SH(){ const S=H.S; S.shop=S.shop||{own:{},wear:{},paint:{},deco:[],pots:{}}; S.inv=S.inv||{hint:0,luck:0,potion:0}; return S.shop; }

/* ---------- artwork for hats (anchored at the top-centre of the head, 200x200 beast space) ---------- */
const HATS={
 party:{n:'Party hat',p:60,d:'Every day is a party.',svg:`<path d="M-20 4 L0 -46 L20 4Z" fill="#ff5a8a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M-12 -14 L10 -2 M-6 -30 L14 -18" stroke="#ffd23f" stroke-width="5"/><circle cx="0" cy="-48" r="7" fill="#ffd23f" stroke="${O}" stroke-width="3"/>`},
 cap:{n:'Sports cap',p:70,d:'Ready for the match.',svg:`<path d="M-30 6 Q-30 -26 0 -26 Q30 -26 30 6Z" fill="#2f8fe0" stroke="${O}" stroke-width="4"/><path d="M18 2 Q46 -2 52 8 Q34 12 18 8Z" fill="#2f8fe0" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><circle cx="0" cy="-26" r="4" fill="#fff" stroke="${O}" stroke-width="2"/>`},
 bow:{n:'Big bow',p:50,d:'Cute and fierce.',svg:`<path d="M0 -6 L-28 -22 L-30 10Z M0 -6 L28 -22 L30 10Z" fill="#ff8fc4" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><circle cx="0" cy="-6" r="8" fill="#ff5a8a" stroke="${O}" stroke-width="3"/>`},
 flowers:{n:'Flower crown',p:90,d:'Fresh from the Botanic Gardens.',svg:[-28,-14,0,14,28].map((x,i)=>`<circle cx="${x}" cy="${-4-(i%2)*6}" r="9" fill="${['#ff8fc4','#ffd23f','#7cc4f2','#ff8fc4','#ffd23f'][i]}" stroke="${O}" stroke-width="3"/><circle cx="${x}" cy="${-4-(i%2)*6}" r="3" fill="#fff"/>`).join('')},
 shades:{n:'Cool sunglasses',p:80,d:'Too cool for 听写.',face:true,svg:`<rect x="-34" y="-8" width="28" height="18" rx="6" fill="#1d2340" stroke="${O}" stroke-width="3"/><rect x="6" y="-8" width="28" height="18" rx="6" fill="#1d2340" stroke="${O}" stroke-width="3"/><path d="M-6 -2 L6 -2" stroke="${O}" stroke-width="4"/><path d="M-28 -4 L-16 -4" stroke="#fff" stroke-width="3" opacity=".6"/>`},
 phones:{n:'Headphones',p:110,d:'For listening practice.',svg:`<path d="M-40 26 Q-42 -30 0 -30 Q42 -30 40 26" fill="none" stroke="${O}" stroke-width="12" stroke-linecap="round"/><path d="M-40 26 Q-42 -30 0 -30 Q42 -30 40 26" fill="none" stroke="#6d5bd0" stroke-width="7" stroke-linecap="round"/><rect x="-52" y="14" width="18" height="30" rx="8" fill="#6d5bd0" stroke="${O}" stroke-width="4"/><rect x="34" y="14" width="18" height="30" rx="8" fill="#6d5bd0" stroke="${O}" stroke-width="4"/>`},
 chef:{n:'Chef hat',p:90,d:'Head chef of the hawker centre.',svg:`<rect x="-22" y="-16" width="44" height="20" rx="4" fill="#fff" stroke="${O}" stroke-width="4"/><circle cx="-14" cy="-24" r="13" fill="#fff" stroke="${O}" stroke-width="4"/><circle cx="14" cy="-24" r="13" fill="#fff" stroke="${O}" stroke-width="4"/><circle cx="0" cy="-34" r="15" fill="#fff" stroke="${O}" stroke-width="4"/>`},
 grad:{n:'Graduation cap',p:150,lv:4,d:'Top of the class.',svg:`<path d="M-24 -2 L-24 8 Q0 16 24 8 L24 -2Z" fill="#1d2340" stroke="${O}" stroke-width="3"/><path d="M-44 -10 L0 -26 L44 -10 L0 6Z" fill="#2d3142" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M30 -6 L34 18" stroke="#ffd23f" stroke-width="4"/><circle cx="34" cy="20" r="4" fill="#ffd23f"/>`},
 wizard:{n:'Wizard hat',p:160,lv:5,d:'Casts 成语 spells.',svg:`<path d="M-34 6 Q0 -4 34 6 L6 -58 Q0 -60 -4 -54Z" fill="#7a4cc2" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M-40 6 Q0 -6 40 6 Q0 16 -40 6Z" fill="#6a3db0" stroke="${O}" stroke-width="4"/><path d="M-6 -24 l3 6 6 1 -4 4 1 6 -6 -3 -6 3 1 -6 -4 -4 6 -1z" fill="#ffd23f"/>`},
 viking:{n:'Viking helmet',p:180,lv:6,d:'Fearless in gym battles.',svg:`<path d="M-30 6 Q-30 -30 0 -30 Q30 -30 30 6Z" fill="#b9c4d2" stroke="${O}" stroke-width="4"/><path d="M-30 -6 Q-50 -16 -50 -40 Q-40 -26 -26 -22Z M30 -6 Q50 -16 50 -40 Q40 -26 26 -22Z" fill="#fff3c4" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><rect x="-32" y="0" width="64" height="8" rx="3" fill="#c98b5a" stroke="${O}" stroke-width="3"/>`},
 halo:{n:'Golden halo',p:240,lv:8,d:'For a beast that never forgets.',svg:`<ellipse cx="0" cy="-30" rx="30" ry="8" fill="none" stroke="#c98a00" stroke-width="9"/><ellipse cx="0" cy="-30" rx="30" ry="8" fill="none" stroke="#ffd23f" stroke-width="5"/>`},
 scarf:{n:'Red scarf',p:70,d:'Snug and stylish.',neck:true,svg:`<path d="M-44 -6 Q0 12 44 -6 L44 8 Q0 26 -44 8Z" fill="#e5484d" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M20 10 L30 40 L16 40 L10 14Z" fill="#e5484d" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`}
};
const TOPY={'火':36,'水':34,'木':62,'金':44,'土':66};
const PAINTS={
 gold:{n:'Gold paint',p:120,cols:['#f6c343','#e0a400'],d:'Shines like a medal.'},
 rainbow:{n:'Rainbow paint',p:180,lv:3,grad:['#ff5a5f','#ffa62b','#ffd23f','#5fc27a','#53b3f5','#7b8cff'],d:'Every colour at once.'},
 galaxy:{n:'Galaxy paint',p:220,lv:6,cols:['#3b2a7a','#5b3fb0'],stars:1,d:'A beast from outer space.'},
 pastel:{n:'Candy paint',p:90,cols:['#ffb3d1','#ffc9e0'],d:'Sweet pink.'},
 mint:{n:'Mint paint',p:90,cols:['#8ee3c8','#b5f0dc'],d:'Fresh mint green.'},
 shadow:{n:'Shadow paint',p:150,lv:4,cols:['#4a4f66','#6b7089'],d:'Mysterious and sneaky.'}
};
const DECOS={
 tent:{n:'Camp tent',p:80,x:13,w:17,svg:`<svg viewBox="0 0 100 80"><path d="M10 76 L50 10 L90 76Z" fill="#f2a93b" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M50 10 L38 76 L62 76Z" fill="#c9792b" stroke="${O}" stroke-width="3"/><path d="M50 10 L50 2 L64 6 L50 10" fill="#e5484d" stroke="${O}" stroke-width="2"/></svg>`},
 fire:{n:'Campfire',p:60,x:28,w:10,svg:`<svg viewBox="0 0 60 60"><path d="M10 54 L50 44 M10 44 L50 54" stroke="#8a5a3c" stroke-width="7" stroke-linecap="round"/><path d="M30 46 Q14 40 20 24 Q24 32 28 30 Q24 14 36 6 Q34 22 42 26 Q46 40 30 46Z" fill="#ff8a3d" stroke="${O}" stroke-width="3"/><path d="M30 44 Q24 40 26 32 Q30 36 32 32 Q36 38 30 44Z" fill="#ffd23f"/></svg>`},
 flag:{n:'Club flag',p:70,x:86,w:10,svg:`<svg viewBox="0 0 40 90"><path d="M8 88 V6" stroke="${O}" stroke-width="4"/><path d="M8 8 L36 16 L8 28Z" fill="#e5484d" stroke="${O}" stroke-width="3" stroke-linejoin="round"/></svg>`},
 lanterns:{n:'Lantern string',p:120,lv:3,top:true,svg:`<svg viewBox="0 0 400 50" preserveAspectRatio="none"><path d="M0 6 Q200 40 400 6" fill="none" stroke="${O}" stroke-width="2"/>${[50,120,200,280,350].map((x,i)=>`<g transform="translate(${x} ${14+Math.round(16*Math.sin(Math.PI*x/400))})"><ellipse cx="0" cy="8" rx="10" ry="11" fill="#e5484d" stroke="${O}" stroke-width="2"/><rect x="-4" y="-4" width="8" height="4" fill="#f2c230"/></g>`).join('')}</svg>`},
 flowers:{n:'Flower bed',p:90,x:70,w:14,svg:`<svg viewBox="0 0 100 50"><rect x="4" y="30" width="92" height="18" rx="6" fill="#8a5a3c" stroke="${O}" stroke-width="3"/>${[16,34,52,70,86].map((x,i)=>`<path d="M${x} 32 V18" stroke="#3aa860" stroke-width="3"/><circle cx="${x}" cy="16" r="7" fill="${['#ff8fc4','#ffd23f','#7cc4f2','#ff5a5f','#c084fc'][i]}" stroke="${O}" stroke-width="2"/>`).join('')}</svg>`},
 trophy:{n:'Trophy statue',p:200,lv:5,x:74,w:12,svg:`<svg viewBox="0 0 60 90"><rect x="12" y="70" width="36" height="16" rx="3" fill="#8a5a3c" stroke="${O}" stroke-width="3"/><path d="M14 10 H46 V30 A16 16 0 0 1 14 30Z" fill="#f6c343" stroke="${O}" stroke-width="3"/><path d="M26 46 H34 V70 H26Z" fill="#e0a400" stroke="${O}" stroke-width="3"/><path d="M14 16 H4 Q4 32 16 34 M46 16 H56 Q56 32 44 34" fill="none" stroke="${O}" stroke-width="3"/></svg>`},
 house:{n:'Tree house',p:260,lv:7,x:2,w:24,svg:`<svg viewBox="0 0 100 110"><rect x="44" y="50" width="12" height="58" fill="#8a5a3c" stroke="${O}" stroke-width="3"/><circle cx="50" cy="34" r="32" fill="#5fbf72" stroke="${O}" stroke-width="3"/><rect x="26" y="40" width="48" height="30" fill="#f2e6cf" stroke="${O}" stroke-width="3"/><path d="M22 42 L50 22 L78 42Z" fill="#e5484d" stroke="${O}" stroke-width="3"/><rect x="44" y="52" width="12" height="18" fill="#9a6a46"/></svg>`}
};
const ITEMS={
 shield:{n:'Streak shield',p:60,d:'Saves your streak if you miss a day (you can hold 3).'},
 hint:{n:'Hint scroll',p:20,d:'Shows the faint outline once when waking a beast. It wakes up, but it does not count as remembering.'},
 luck:{n:'Lucky charm',p:80,d:'Your next 10 searches have 3 times the chance of a shiny beast.'},
 potion:{n:'Battle potion',p:30,d:'Heals your beast by 50 in a battle.'}
};
const ALL=[...Object.entries(HATS).map(([k,v])=>['hat',k,v]),...Object.entries(PAINTS).map(([k,v])=>['paint',k,v]),...Object.entries(DECOS).map(([k,v])=>['deco',k,v]),...Object.entries(ITEMS).map(([k,v])=>['item',k,v])];
function deal(){ const d=new Date(); const seed=d.getFullYear()*400+d.getMonth()*32+d.getDate(); const lv=(H.S&&H.S.lvl)||1; const pool=ALL.filter(x=>x[0]!=='item'&&!(x[2].lv&&x[2].lv>lv)); return pool[seed%pool.length]; }
function price(type,k){ const it=ALL.find(x=>x[0]===type&&x[1]===k)[2]; const dl=deal(); return dl[0]===type&&dl[1]===k?Math.round(it.p*0.6):it.p; }

/* ---------- looks: plugged into the beast artwork ---------- */
window.HB_LOOK=function(ch){ const S=H.S; if(!S||!S.team||!S.team[ch]) return null; const sh=SH(); const hat=Object.keys(sh.wear).find(h=>sh.wear[h]===ch); const paint=sh.paint[ch]; if(!hat&&!paint) return null; return {hat,paint}; };
window.HB_HATSVG=function(hat,el,st,at){ const h=HATS[hat]; if(!h||!at) return ''; const [x,y,k]=h.face?[at.face[0],at.face[1],at.face[2]*1.05]:h.neck?[100,at.neck[0],at.neck[1]]:[at.top[0],at.top[1]+2,at.top[2]]; return `<g stroke="none" transform="translate(${x} ${y}) scale(${k})">${h.svg}</g>`; };
window.HB_PAINT=function(p,id){ const P=PAINTS[p]; if(!P) return null; if(P.grad) return {fill:`url(#${id})`,defs:`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">${P.grad.map((c,i)=>`<stop offset="${i/(P.grad.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`}; return {fill:P.cols[0],stars:P.stars}; };
window.HB_CAMPDECO=function(){ const sh=SH(); return sh.deco.map(k=>{ const d=DECOS[k]; if(!d) return ''; if(d.top) return `<div class="deco top">${d.svg}</div>`; return `<div class="deco" style="left:${d.x}%;width:${d.w}%">${d.svg}</div>`; }).join(''); };

/* ---------- shop screen ---------- */
function rShop(){
  const sh=SH(), S=H.S, tab=H.ctx.tab||'hat', dl=deal();
  const card=(type,k,v)=>{ const lock=v.lv&&S.lvl<v.lv; const owned=type==='hat'?sh.own[k]:type==='deco'?sh.own['d_'+k]:type==='paint'?(sh.pots[k]||0):type==='item'?null:null;
    const pr=price(type,k), isDeal=dl[0]===type&&dl[1]===k;
    const pic=type==='hat'?`<svg viewBox="-60 -70 120 110">${HATS[k].svg}</svg>`:type==='paint'?paintSwatch(k):type==='deco'?v.svg.replace(' preserveAspectRatio="none"',''):itemIcon(k);
    let btn;
    if(lock) btn=`<span class="small muted">Unlocks at trainer level ${v.lv}</span>`;
    else if(type==='hat'&&owned) btn=`<button class="btn small light" onclick="G.shopWear('${k}')">${sh.wear[k]?'Wearing: '+sh.wear[k]:'Put it on'}</button>`;
    else if(type==='deco'&&owned) btn=`<button class="btn small light" onclick="G.shopDeco('${k}')">${sh.deco.includes(k)?'In your camp ✓':'Place in camp'}</button>`;
    else btn=`<button class="btn small ${S.coins>=pr?'gold':''}" ${S.coins>=pr?'':'disabled'} onclick="G.shopBuy('${type}','${k}')">${H.IC.coin} ${pr}${isDeal?` <s class="small">${v.p}</s>`:''}</button>`;
    const extra=type==='paint'&&owned?`<div class="small">You have ${owned} pot${owned>1?'s':''} <button class="say mini" onclick="G.shopPaint('${k}')">Use</button></div>`:type==='item'?`<div class="small">You have ${k==='shield'?S.streak.fz:S.inv[k]||0}</div>`:'';
    return `<div class="shopc ${lock?'lock':''} ${isDeal?'deal':''}">${isDeal?'<span class="dealtag">Today\u2019s deal −40%</span>':''}<div class="shopart">${pic}</div><b>${esc(v.n)}</b><small>${esc(v.d||'')}</small>${extra}<div style="margin-top:6px">${btn}</div></div>`; };
  const list=tab==='hat'?Object.entries(HATS).map(([k,v])=>card('hat',k,v)):tab==='paint'?Object.entries(PAINTS).map(([k,v])=>card('paint',k,v)):tab==='deco'?Object.entries(DECOS).map(([k,v])=>card('deco',k,v)):Object.entries(ITEMS).map(([k,v])=>card('item',k,v));
  H.$('#app').innerHTML=`<div class="row between"><button class="btn small light" onclick="G.go('camp')">‹ Camp</button><b><span class="fun">字兽商店</span> Beast Shop</b><span class="pill">${H.IC.coin} ${S.coins}</span></div>
  <div class="shophero"><div style="width:110px">${A.beastSVG('店','金',1,{mood:'happy'})}</div><div><b>Welcome to the shop!</b><p class="small" style="margin:0">Coins come from catching, waking, story chapters and the Academy. Today's deal: <b>${esc(dl[2].n)}</b> for 40% off.</p></div></div>
  <div class="tabs2" style="margin-top:10px">${[['hat','Hats'],['paint','Paint pots'],['deco','Camp'],['item','Items']].map(([k,n])=>`<button class="${tab===k?'on':''}" onclick="G.go('shop',{tab:'${k}'})">${n}</button>`).join('')}</div>
  <div class="shopgrid">${list.join('')}</div>`;
}
function paintSwatch(k){ const P=PAINTS[k]; const id='sw'+k; const fill=P.grad?`url(#${id})`:P.cols[0]; return `<svg viewBox="0 0 100 80"><defs>${P.grad?`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">${P.grad.map((c,i)=>`<stop offset="${i/(P.grad.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`:''}</defs><path d="M20 30 H80 V70 Q80 76 74 76 H26 Q20 76 20 70Z" fill="#dfe5ec" stroke="${O}" stroke-width="3"/><ellipse cx="50" cy="30" rx="30" ry="9" fill="${fill}" stroke="${O}" stroke-width="3"/><path d="M34 32 Q36 50 30 56" stroke="${P.grad?P.grad[0]:P.cols[0]}" stroke-width="7" fill="none" stroke-linecap="round"/>${P.stars?'<circle cx="44" cy="28" r="2" fill="#fff"/><circle cx="58" cy="31" r="1.5" fill="#fff"/>':''}</svg>`; }
function itemIcon(k){ return {shield:`<svg viewBox="0 0 24 24"><path d="M12 2.5 20 5.5v6c0 5-3.6 8.6-8 10-4.4-1.4-8-5-8-10v-6z" fill="#7b8cff" stroke="${O}" stroke-width="1.2"/><path d="M12 7l1.5 3 3.3.4-2.4 2.3.6 3.3L12 14.4 9 16l.6-3.3-2.4-2.3 3.3-.4z" fill="#fff"/></svg>`,
  hint:`<svg viewBox="0 0 60 50"><rect x="10" y="10" width="40" height="30" rx="4" fill="#fff8e1" stroke="${O}" stroke-width="3"/><rect x="4" y="6" width="10" height="38" rx="5" fill="#e0a070" stroke="${O}" stroke-width="3"/><rect x="46" y="6" width="10" height="38" rx="5" fill="#e0a070" stroke="${O}" stroke-width="3"/><text x="30" y="33" text-anchor="middle" font-size="18" font-family="ZCOOL KuaiLe,sans-serif" fill="#c9792b">字</text></svg>`,
  luck:`<svg viewBox="0 0 60 60"><path d="M30 30 C18 14 6 22 14 32 C4 40 16 52 30 30 C44 52 56 40 46 32 C54 22 42 14 30 30Z" fill="#5fc27a" stroke="${O}" stroke-width="3"/><path d="M30 30 C26 18 30 8 30 8 C30 8 34 18 30 30Z" fill="#5fc27a" stroke="${O}" stroke-width="3"/><path d="M30 30 Q34 46 26 56" stroke="${O}" stroke-width="3" fill="none"/></svg>`,
  potion:`<svg viewBox="0 0 60 60"><path d="M24 6 H36 V18 Q50 24 50 38 A20 20 0 0 1 10 38 Q10 24 24 18Z" fill="#ff8fc4" stroke="${O}" stroke-width="3"/><rect x="22" y="2" width="16" height="6" rx="2" fill="#c98b5a" stroke="${O}" stroke-width="2"/><path d="M20 36 h20 M30 26 v20" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>`}[k]; }
function shopBuy(type,k){ const S=H.S, sh=SH(); const pr=price(type,k); if(S.coins<pr){H.toast('Not enough coins yet');return}
  if(type==='item'&&k==='shield'&&S.streak.fz>=3){H.toast('You already have 3 streak shields');return}
  S.coins-=pr; H.sfx.win();
  if(type==='hat') sh.own[k]=1; else if(type==='deco') { sh.own['d_'+k]=1; if(sh.deco.length<4) sh.deco.push(k); } else if(type==='paint') sh.pots[k]=(sh.pots[k]||0)+1;
  else if(k==='shield') S.streak.fz++; else S.inv[k]=(S.inv[k]||0)+(k==='luck'?10:1);
  S.stats.spent=(S.stats.spent||0)+pr; H.save(); H.render();
  if(type==='hat') shopWear(k); else if(type==='paint') shopPaint(k); else H.toast('Bought: '+(ALL.find(x=>x[0]===type&&x[1]===k)[2].n));
}
function pickBeast(title,cb,cur){ const ids=Object.keys(H.S.team).sort((a,b)=>H.stageOf(b)-H.stageOf(a)); window.__pb=cb;
  H.modal(`<h2>${title}</h2><div class="grid pickgrid">${ids.slice(0,60).map(c=>{const b=H.BY[c];return `<button class="tile ${c===cur?'picked':''}" onclick="window.__pb('${c}')">${A.beastSVG(c,b.el,H.stageOf(c))}<span class="nm2"><span class="zh">${c}</span> ${esc(b.py)}</span></button>`}).join('')}</div><div class="row" style="margin-top:10px">${cur?`<button class="btn light" onclick="window.__pb(null)">Take it off</button>`:''}<button class="btn light" onclick="G.close()">Close</button></div>`); }
function shopWear(k){ const sh=SH(); pickBeast(`Who wears the ${HATS[k].n}?`,c=>{ if(c){ Object.keys(sh.wear).forEach(h=>{ if(sh.wear[h]===c) delete sh.wear[h]; }); sh.wear[k]=c; H.toast(c+' is wearing the '+HATS[k].n+'!'); H.sfx.pop(); } else delete sh.wear[k]; H.save(); H.close(); H.render(); }, sh.wear[k]); }
function shopPaint(k){ const sh=SH(); if(!(sh.pots[k]>0)) return; pickBeast(`Paint a beast with ${PAINTS[k].n}`,c=>{ if(!c){H.close();return} sh.paint[c]=k; sh.pots[k]--; H.save(); H.close(); H.render(); H.sfx.evo(); H.toast(c+' got a new colour!'); }); }
function shopDeco(k){ const sh=SH(); const i=sh.deco.indexOf(k); if(i>=0) sh.deco.splice(i,1); else { if(sh.deco.length>=4){ H.toast('Your camp has room for 4 decorations. Take one away first.'); return; } sh.deco.push(k); } H.save(); H.render(); }
/* dress-up from the beast's own page */
function dressUp(c){ const sh=SH(); const hats=Object.keys(sh.own).filter(k=>HATS[k]); const pots=Object.keys(sh.pots).filter(k=>sh.pots[k]>0);
  H.modal(`<h2>Dress up <span class="zh">${c}</span></h2><div style="max-width:160px;margin:0 auto">${A.beastSVG(c,H.BY[c].el,H.stageOf(c),{mood:'happy'})}</div>
   ${hats.length?`<h3>Hats</h3><div class="row">${hats.map(k=>`<button class="btn small ${sh.wear[k]===c?'gold':'light'}" onclick="G.dressHat('${c}','${k}')">${esc(HATS[k].n)}</button>`).join('')}</div>`:'<p class="muted">No hats yet. Buy some in the shop!</p>'}
   ${pots.length?`<h3 style="margin-top:10px">Paint pots</h3><div class="row">${pots.map(k=>`<button class="btn small light" onclick="G.dressPaint('${c}','${k}')">${esc(PAINTS[k].n)} (${sh.pots[k]})</button>`).join('')}</div>`:''}
   ${sh.paint[c]?`<p class="small muted">Painted with ${esc(PAINTS[sh.paint[c]].n)}. <button class="say mini" onclick="G.dressUnpaint('${c}')">Wash it off</button></p>`:''}
   <div class="row" style="margin-top:10px"><button class="btn gold" onclick="G.go('shop')">Go to the shop ›</button><button class="btn light" onclick="G.detail('${c}')">Back</button></div>`); }
function dressHat(c,k){ const sh=SH(); if(sh.wear[k]===c) delete sh.wear[k]; else { Object.keys(sh.wear).forEach(h=>{ if(sh.wear[h]===c) delete sh.wear[h]; }); sh.wear[k]=c; } H.sfx.pop(); H.save(); dressUp(c); H.render(); }
function dressPaint(c,k){ const sh=SH(); if(!(sh.pots[k]>0)) return; sh.paint[c]=k; sh.pots[k]--; H.sfx.evo(); H.save(); dressUp(c); H.render(); }
function dressUnpaint(c){ const sh=SH(); delete sh.paint[c]; H.save(); dressUp(c); H.render(); }

H.EXTRA.shop=rShop;
Object.assign(window.G,{shopBuy,shopWear,shopPaint,shopDeco,dressUp,dressHat,dressPaint,dressUnpaint});
window.HB_SHOPINV=()=>{SH();return H.S.inv;};
})();
