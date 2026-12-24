/* =========================================================
   ART — hand-drawn style SVG illustrations for picture panels
   Characters, props and effects drawn in code (original artwork).
   Panels are still described by the compact emoji strings in the
   question banks; this file turns them into drawings.
   ========================================================= */
(function(){
'use strict';
const O='#2d3142';                 // outline
const SK=['#f6d3b3','#f1c6a0','#dcaa80','#b07a52'];
const HAIR='#2a2323', GREY='#d5d8de';
const f=n=>Math.round(n*10)/10;
const P=(d,fill,sw=2,extra='')=>`<path d="${d}" fill="${fill}" stroke="${O}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const C=(x,y,r,fill,sw=2,extra='')=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" stroke="${O}" stroke-width="${sw}" ${extra}/>`;
const E=(x,y,rx,ry,fill,sw=2,extra='')=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}" stroke="${O}" stroke-width="${sw}" ${extra}/>`;
const R=(x,y,w,h,rx,fill,sw=2,extra='')=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${rx}" fill="${fill}" stroke="${O}" stroke-width="${sw}" ${extra}/>`;
const L=(pts,col,w)=>{ const d='M'+pts.map(p=>f(p[0])+' '+f(p[1])).join(' L'); return `<path d="${d}" fill="none" stroke="${O}" stroke-width="${w+3.4}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const T=(x,y,s,txt,fill=O,extra='')=>`<text x="${f(x)}" y="${f(y)}" font-size="${s}" text-anchor="middle" font-weight="800" fill="${fill}" font-family="system-ui,sans-serif" ${extra}>${txt}</text>`;
const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];

/* ---------------- people ---------------- */
const KINDS={
  boy:{age:'kid',hair:'boy',top:'#ffffff',bot:'#2f4b8a',sleeve:'short',legs:'shorts',badge:1},
  girl:{age:'kid',hair:'girl',top:'#ffffff',bot:'#3f74c0',sleeve:'short',legs:'pinafore',badge:1},
  child:{age:'kid',hair:'boy2',top:'#ffffff',bot:'#2f4b8a',sleeve:'short',legs:'shorts',badge:1},
  man:{age:'adult',hair:'man',top:'#4f86c6',bot:'#3c414d',sleeve:'short',legs:'trousers'},
  woman:{age:'adult',hair:'woman',top:'#e47b8e',bot:'#5a4b8b',sleeve:'short',legs:'skirt'},
  grandpa:{age:'elder',hair:'grandpa',top:'#cdb88c',bot:'#6b5b4a',sleeve:'short',legs:'trousers',glasses:1},
  grandma:{age:'elder',hair:'grandma',top:'#a77fcc',bot:'#5b4b6b',sleeve:'short',legs:'trousers',dots:1},
  teacherF:{age:'adult',hair:'bun',top:'#2f8f83',bot:'#3c414d',sleeve:'long',legs:'skirt',glasses:1},
  teacherM:{age:'adult',hair:'man',top:'#ffffff',bot:'#3c414d',sleeve:'long',legs:'trousers',glasses:1,tie:'#c0392b'},
  police:{age:'adult',hair:'man',top:'#2e4f8f',bot:'#24324f',sleeve:'short',legs:'trousers',hat:'police'},
  chef:{age:'adult',hair:'man',top:'#ffffff',bot:'#3c414d',sleeve:'short',legs:'trousers',hat:'chef',apron:1},
  fire:{age:'adult',hair:'man',top:'#d9472b',bot:'#2f2f36',sleeve:'long',legs:'trousers',hat:'fire',stripes:1},
  staff:{age:'adult',hair:'woman2',top:'#24324f',bot:'#24324f',sleeve:'long',legs:'skirt',hat:'staff'},
  pregnant:{age:'adult',hair:'woman2',top:'#f6b98a',bot:'#5a4b8b',sleeve:'short',legs:'skirt',bump:1},
};
const PE_SHIRTS=['#f2a93b','#e5484d','#2fa36b','#3b82f6','#a855f7'];
function metrics(age){
  if(age==='kid') return {hy:-34,sy:-60,sw:15,sx:13,hcy:-80,r:18,al:25,lw:9,aw:7.5,tw:100};
  if(age==='elder') return {hy:-46,sy:-80,sw:16,sx:14,hcy:-97,r:16,al:30,lw:10,aw:8,tw:116};
  return {hy:-50,sy:-87,sw:16,sx:14,hcy:-104,r:16.5,al:33,lw:10,aw:8,tw:122};
}
// arm & leg points for each pose. R = arm on the side the person faces.
function poseGeo(pose,m){
  const {hy,sy,sx,al,hcy,r}=m; const ll=-hy-5;
  const legs={L:[[-6,hy],[-6.5,hy+ll*0.5],[-7,-5]],R:[[6,hy],[6.5,hy+ll*0.5],[7,-5]]};
  const armDown=s=>[[s*sx,sy+3],[s*(sx+3.5),sy+al*0.5],[s*(sx+4),sy+al]];
  let A={L:armDown(-1),R:armDown(1)}, lean=0, lift=0, front={L:0,R:0}, extra='';
  const set=(side,el,ha,fr)=>{ const s=side==='R'?1:-1; A[side]=[[s*sx,sy+3],[el[0]*s,el[1]],[ha[0]*s,ha[1]]]; if(fr) front[side]=1; };
  switch(pose){
    case 'walk': legs.L=[[-5,hy],[-8,hy+ll*0.5],[-12,-5]]; legs.R=[[5,hy],[7,hy+ll*0.5],[11,-5]];
      set('L',[sx+5,sy+al*0.45],[sx+2,sy+al*0.95]); set('R',[sx+6,sy+al*0.45],[sx+10,sy+al*0.9]); break;
    case 'run': lean=10; lift=6;
      legs.R=[[5,hy],[17,hy+ll*0.42],[15,hy+ll*0.95]]; legs.L=[[-5,hy],[-9,hy+ll*0.55],[-22,hy+ll*0.75]];
      set('R',[sx+9,sy+al*0.4],[sx+17,sy+al*0.05]); set('L',[sx+8,sy+al*0.35],[sx+14,sy+al*0.75]); break;
    case 'bow': lean=16; set('L',[sx+1,sy+al*0.5],[4,sy+al*0.85],1); set('R',[sx+1,sy+al*0.5],[4,sy+al*0.85],1); break;
    case 'wave': set('R',[sx+9,sy-al*0.25],[sx+11,sy-al*0.85]); break;
    case 'point': set('R',[sx+11,sy+5],[sx+24,sy+1]); break;
    case 'reach': set('R',[sx+10,sy+9],[sx+22,sy+11]); break;
    case 'hold': set('R',[sx+6,sy+al*0.5],[sx+9,sy+al*0.72],1); break;
    case 'holdUp': set('R',[sx+9,sy+6],[sx+9,sy-al*0.35]); break;
    case 'phone': set('L',[sx+3,sy+al*0.55],[3,sy+al*0.42],1); set('R',[sx+3,sy+al*0.55],[3,sy+al*0.42],1); break;
    case 'call': set('R',[sx+9,sy+8],[r*0.95,hcy+4],1); break;
    case 'thanks': set('L',[sx+3,sy+al*0.55],[1.5,sy+al*0.3],1); set('R',[sx+3,sy+al*0.55],[1.5,sy+al*0.3],1); lean=8; break;
    case 'clap': set('L',[sx+5,sy+al*0.45],[2,sy+al*0.15],1); set('R',[sx+5,sy+al*0.45],[2,sy+al*0.15],1); break;
    case 'hug': set('L',[sx+11,sy+1],[sx+21,sy-al*0.3]); set('R',[sx+11,sy+1],[sx+21,sy-al*0.3]); break;
    case 'thumbs': set('R',[sx+10,sy+6],[sx+14,sy-al*0.35]); break;
    case 'think': set('R',[sx+5,sy+al*0.6],[7,hcy+r*0.85],1); break;
    case 'stop': set('R',[sx+12,sy+1],[sx+26,sy-4]); break;
    case 'shush': set('R',[sx+5,sy+al*0.55],[2,hcy+r*0.55],1); break;
    case 'flex': set('R',[sx+13,sy+1],[sx+10,sy-al*0.6]); set('L',[sx+13,sy+1],[sx+10,sy-al*0.6]); break;
    case 'carry': set('L',[sx+4,sy+al*0.5],[6,sy+al*0.55],1); set('R',[sx+4,sy+al*0.5],[6,sy+al*0.55],1); break;
    case 'sweep': set('L',[sx+2,sy+al*0.5],[5,sy+al*0.45],1); set('R',[sx+6,sy+al*0.5],[sx+5,sy+al*0.9],1); lean=6; break;
    case 'climb': set('R',[sx+8,sy-4],[sx+10,sy-al*0.6]); set('L',[sx+6,sy+4],[sx+12,sy-al*0.1]); legs.R=[[5,hy],[13,hy+ll*0.4],[12,hy+ll*0.85]]; break;
    case 'sing': set('R',[sx+5,sy+al*0.55],[6,hcy+r*1.1],1); break;
  }
  return {legs,A,lean,lift,front};
}
function face(m,expr,dir){
  const {hcy,r}=m, ex=r*0.4, ey=hcy+r*0.08, my=hcy+r*0.5, lk=dir*1.2; let s='';
  const eye=(x)=>`<ellipse cx="${f(x+lk)}" cy="${f(ey)}" rx="2.3" ry="2.9" fill="${O}"/><circle cx="${f(x+lk+0.8)}" cy="${f(ey-1)}" r="0.9" fill="#fff"/>`;
  const arc=(x,up)=>`<path d="M${f(x-3)} ${f(ey+(up?1:-1))} Q${f(x)} ${f(ey+(up?-3:3))} ${f(x+3)} ${f(ey+(up?1:-1))}" fill="none" stroke="${O}" stroke-width="1.9" stroke-linecap="round"/>`;
  const brow=(x,ang)=>`<path d="M${f(x-3.2)} ${f(ey-5.5-ang*(x<0?1:-1))} L${f(x+3.2)} ${f(ey-5.5+ang*(x<0?1:-1))}" stroke="${O}" stroke-width="1.8" stroke-linecap="round"/>`;
  const blush=`<ellipse cx="${f(-ex-3)}" cy="${f(ey+5)}" rx="3.2" ry="2" fill="#f49aa5" opacity=".7"/><ellipse cx="${f(ex+3)}" cy="${f(ey+5)}" rx="3.2" ry="2" fill="#f49aa5" opacity=".7"/>`;
  const mouth={
    smile:`<path d="M-4.5 ${f(my-1)} Q0 ${f(my+3.5)} 4.5 ${f(my-1)}" fill="none" stroke="${O}" stroke-width="1.9" stroke-linecap="round"/>`,
    grin:`<path d="M-5.5 ${f(my-2)} Q0 ${f(my+7)} 5.5 ${f(my-2)} Z" fill="#fff" stroke="${O}" stroke-width="1.7" stroke-linejoin="round"/><path d="M-3 ${f(my+2.4)} Q0 ${f(my+4)} 3 ${f(my+2.4)}" fill="#ef8a8a"/>`,
    frown:`<path d="M-4.5 ${f(my+2)} Q0 ${f(my-2.5)} 4.5 ${f(my+2)}" fill="none" stroke="${O}" stroke-width="1.9" stroke-linecap="round"/>`,
    o:`<ellipse cx="0" cy="${f(my+0.5)}" rx="2.6" ry="3.3" fill="#7a2e2e" stroke="${O}" stroke-width="1.4"/>`,
    flat:`<path d="M-3.5 ${f(my)} L3.5 ${f(my)}" stroke="${O}" stroke-width="1.9" stroke-linecap="round"/>`,
    wavy:`<path d="M-5 ${f(my+1)} q2.5 -2 5 0 q2.5 2 5 0" transform="translate(0,0)" fill="none" stroke="${O}" stroke-width="1.7" stroke-linecap="round"/>`,
    wail:`<path d="M-5 ${f(my+3.5)} Q0 ${f(my-4)} 5 ${f(my+3.5)} Z" fill="#7a2e2e" stroke="${O}" stroke-width="1.6" stroke-linejoin="round"/>`,
    talk:`<path d="M-4 ${f(my-1.5)} Q0 ${f(my+6)} 4 ${f(my-1.5)} Z" fill="#7a2e2e" stroke="${O}" stroke-width="1.6"/>`,
  };
  switch(expr){
    case 'happy': s=arc(-ex,1)+arc(ex,1)+mouth.grin+blush; break;
    case 'laugh': s=arc(-ex,1)+arc(ex,1)+mouth.grin+blush+`<path d="M${f(-r-3)} ${f(hcy-4)} l-4 -3 M${f(r+3)} ${f(hcy-4)} l4 -3" stroke="${O}" stroke-width="1.6" stroke-linecap="round"/>`; break;
    case 'smile': s=eye(-ex)+eye(ex)+mouth.smile+blush; break;
    case 'sad': s=eye(-ex)+eye(ex)+brow(-ex,-1.6)+brow(ex,-1.6)+mouth.frown; break;
    case 'cry': s=arc(-ex,0)+arc(ex,0)+brow(-ex,-1.8)+brow(ex,-1.8)+mouth.wail+
      `<path d="M${f(-ex)} ${f(ey+3)} q-1.5 6 0.5 12" fill="none" stroke="#5aa9e6" stroke-width="2.4" stroke-linecap="round"/><path d="M${f(ex)} ${f(ey+3)} q1.5 6 -0.5 12" fill="none" stroke="#5aa9e6" stroke-width="2.4" stroke-linecap="round"/>`; break;
    case 'worried': s=eye(-ex)+eye(ex)+brow(-ex,-1.8)+brow(ex,-1.8)+mouth.wavy; break;
    case 'tired': s=arc(-ex,0)+arc(ex,0)+brow(-ex,-1.4)+brow(ex,-1.4)+mouth.o; break;
    case 'shock': s=C(-ex,ey,3.6,'#fff',1.5)+C(ex,ey,3.6,'#fff',1.5)+`<circle cx="${f(-ex)}" cy="${f(ey)}" r="1.6" fill="${O}"/><circle cx="${f(ex)}" cy="${f(ey)}" r="1.6" fill="${O}"/>`+brow(-ex,-1)+brow(ex,-1)+mouth.o; break;
    case 'angry': s=eye(-ex)+eye(ex)+brow(-ex,2)+brow(ex,2)+mouth.frown+`<path d="M${f(r*0.55)} ${f(hcy-r*0.75)} l3 0 l-1.5 -2 m1.5 2 l0 3" stroke="#e5484d" stroke-width="1.6" fill="none"/>`; break;
    case 'think': s=eye(-ex)+eye(ex)+brow(-ex,0.6)+brow(ex,-0.6)+mouth.flat; break;
    case 'sleep': s=arc(-ex,0)+arc(ex,0)+mouth.flat+T(r+6,hcy-r*0.6,9,'z')+T(r+12,hcy-r*1.1,11,'Z'); break;
    case 'blank': s=eye(-ex)+eye(ex)+mouth.flat; break;
    case 'shy': s=eye(-ex)+eye(ex)+mouth.wavy+blush; break;
    case 'talk': s=eye(-ex)+eye(ex)+mouth.talk; break;
    case 'down': s=arc(-ex,0)+arc(ex,0)+mouth.flat; break;
    default: s=eye(-ex)+eye(ex)+mouth.smile;
  }
  return s;
}
function hairBack(m,k){
  const {hcy,r}=m;
  if(k==='girl') return C(-r-3,hcy+2,6.5,HAIR)+C(r+3,hcy+2,6.5,HAIR);
  if(k==='woman') return P(`M${-r-3} ${hcy+10} C${-r-6} ${hcy-r*1.5} ${r+6} ${hcy-r*1.5} ${r+3} ${hcy+10} Q${r} ${hcy+15} ${r-4} ${hcy+12} L${-r+4} ${hcy+12} Q${-r} ${hcy+15} ${-r-3} ${hcy+10} Z`,'#3a2a24');
  if(k==='woman2') return P(`M${-r-2} ${hcy+6} C${-r-5} ${hcy-r*1.4} ${r+5} ${hcy-r*1.4} ${r+2} ${hcy+6} Z`,HAIR)+C(r+1,hcy-r*0.2,6,HAIR);
  if(k==='grandma') return C(0,hcy-r-4,7,GREY);
  if(k==='bun') return C(0,hcy-r-3,6.5,HAIR);
  return '';
}
function hairFront(m,k,v){
  const {hcy,r}=m; const top=hcy-r*1.32;
  switch(k){
    case 'boy': return P(`M${-r-1} ${hcy+2} C${-r-2} ${top} ${r+2} ${top} ${r+1} ${hcy+2} L${f(r*0.72)} ${f(hcy-r*0.32)} L${f(r*0.38)} ${f(hcy-r*0.5)} L${f(r*0.05)} ${f(hcy-r*0.3)} L${f(-r*0.32)} ${f(hcy-r*0.52)} L${f(-r*0.72)} ${f(hcy-r*0.28)} Z`,HAIR);
    case 'boy2': return P(`M${-r-1} ${hcy+1} L${-r+1} ${hcy-r*0.9} L${-r*0.5} ${top+1} L${-r*0.25} ${hcy-r*1.05} L0 ${top-2} L${r*0.3} ${hcy-r*1.05} L${r*0.6} ${top} L${r+1} ${hcy-r*0.7} L${r+1} ${hcy+1} L${r*0.6} ${hcy-r*0.4} L${-r*0.6} ${hcy-r*0.4} Z`,HAIR);
    case 'girl': return P(`M${-r-1.5} ${hcy+5} C${-r-2} ${top} ${r+2} ${top} ${r+1.5} ${hcy+5} L${r*0.85} ${hcy-r*0.35} L${-r*0.85} ${hcy-r*0.35} Z`,HAIR)+`<rect x="${f(-r-6)}" y="${f(hcy-5)}" width="4" height="5" rx="1.5" fill="#e5484d"/><rect x="${f(r+2)}" y="${f(hcy-5)}" width="4" height="5" rx="1.5" fill="#e5484d"/>`;
    case 'woman': return P(`M${-r-1.5} ${hcy+2} C${-r-2} ${top} ${r+2} ${top} ${r+1.5} ${hcy+2} C${r*0.6} ${hcy-r*0.7} ${-r*0.2} ${hcy-r*0.2} ${-r*0.9} ${hcy-r*0.1} Z`,'#3a2a24');
    case 'woman2': case 'bun': return P(`M${-r-1.5} ${hcy+3} C${-r-2} ${top} ${r+2} ${top} ${r+1.5} ${hcy+3} C${r*0.7} ${hcy-r*0.6} ${-r*0.3} ${hcy-r*0.75} ${-r-1.5} ${hcy+3} Z`,HAIR);
    case 'man': return P(`M${-r-1} ${hcy} C${-r-1.5} ${top+1} ${r+1.5} ${top+1} ${r+1} ${hcy} L${r*0.75} ${hcy-r*0.45} C${r*0.2} ${hcy-r*0.7} ${-r*0.3} ${hcy-r*0.62} ${-r*0.8} ${hcy-r*0.35} Z`,HAIR);
    case 'grandpa': return P(`M${-r-1} ${hcy+2} Q${-r-1} ${hcy-r*0.7} ${-r*0.55} ${hcy-r*0.6} L${-r*0.7} ${hcy-r*0.1} Z`,GREY,1.6)+P(`M${r+1} ${hcy+2} Q${r+1} ${hcy-r*0.7} ${r*0.55} ${hcy-r*0.6} L${r*0.7} ${hcy-r*0.1} Z`,GREY,1.6)+`<path d="M-5 ${f(hcy+r*0.42)} q5 -3 10 0" stroke="${GREY}" stroke-width="3" stroke-linecap="round" fill="none"/>`;
    case 'grandma': return P(`M${-r-1.5} ${hcy+3} C${-r-2} ${top} ${r+2} ${top} ${r+1.5} ${hcy+3} C${r*0.5} ${hcy-r*0.55} ${-r*0.5} ${hcy-r*0.55} ${-r-1.5} ${hcy+3} Z`,GREY);
  }
  return '';
}
function hat(m,h){
  const {hcy,r}=m, top=hcy-r*1.05;
  if(h==='police') return P(`M${-r-2} ${top+4} Q0 ${top-12} ${r+2} ${top+4} Z`,'#24324f')+R(-r-3,top+2,2*r+6,5,2,'#1a2440')+`<circle cx="0" cy="${f(top-2)}" r="2.6" fill="#f2c94c" stroke="${O}" stroke-width="1"/>`;
  if(h==='staff') return P(`M${-r} ${top+5} Q0 ${top-9} ${r} ${top+5} Z`,'#24324f')+R(-r-1,top+3,2*r+2,4,2,'#d4a72c');
  if(h==='chef') return R(-r*0.75,top-14,r*1.5,16,3,'#fff')+C(-r*0.45,top-15,6,'#fff')+C(r*0.45,top-15,6,'#fff')+C(0,top-19,7,'#fff');
  if(h==='fire') return P(`M${-r-3} ${top+8} Q${-r} ${top-12} 0 ${top-12} Q${r} ${top-12} ${r+3} ${top+8} Z`,'#f2c230')+R(-r-6,top+5,2*r+12,5,2.5,'#f2c230');
  return '';
}
const PROTO={}; // consistent protagonist look per story
function person(o){
  const K=KINDS[o.kind]||KINDS.boy, m=metrics(K.age), dir=o.dir||1;
  const g=poseGeo(o.pose||'stand',m);
  let skin=SK[o.v%SK.length===3&&o.kind!=='boy'?2:o.v%3]||SK[0]; if(o.v===0) skin=SK[0];
  let top=K.top, bot=K.bot, legsT=K.legs, sleeve=K.sleeve, hairK=K.hair;
  if(o.pe&&K.age==='kid'){ top=PE_SHIRTS[o.v%PE_SHIRTS.length]; bot='#1f2937'; legsT=o.kind==='girl'?'shorts':'shorts'; }
  if(o.kind==='boy'&&o.v%3===1) hairK='boy2';
  const {hy,sy,sw,hcy,r,lw,aw}=m;
  let dy=0; if(o.sit){ dy=(-28*(m.tw/100))-hy; }
  const legPts=side=>{ let p=g.legs[side]; if(o.sit){ const s=side==='R'?1:-1; return [[s*6,hy+dy],[s*9,hy+dy+4],[s*9,-5]]; } return p; };
  const legCol=legsT==='trousers'?bot:skin;
  let s='';
  // shadow
  s+=`<ellipse cx="0" cy="1" rx="${f(m.tw*0.2)}" ry="3" fill="rgba(0,0,0,.16)"/>`;
  const up=`translate(0,${f(dy-g.lift)})`;
  // legs
  let legs='';
  ['L','R'].forEach(side=>{ const p=legPts(side).map(q=>[q[0],q[1]-(o.sit?0:g.lift)]); legs+=L(p,legCol,lw); const a=p[2]; legs+=E(a[0]+(side==='R'?1.5:-1.5)*dir,a[1]+2,6.5,3.6,o.pe?'#f5f5f5':'#2b2b33',1.6); if(legsT==='shorts'||legsT==='pinafore'){ legs+=`<path d="M${f(a[0]-3)} ${f(a[1]-3)} L${f(a[0]+3)} ${f(a[1]-3)}" stroke="#fff" stroke-width="2.4"/>`; } });
  // upper body (rotated when leaning/bowing)
  const lean=g.lean*dir;
  let ub='';
  const arm=(side)=>{ const p=g.A[side].map(q=>[q[0]*dir,q[1]]); let out=L(p,sleeve==='long'?top:skin,aw);
    if(sleeve==='short'){ const e=lerp(p[0],p[1],0.55); out+=L([p[0],e],top,aw+1.5); }
    out+=C(p[2][0],p[2][1],aw*0.6,skin,1.6); return out; };
  if(K.bump){ g.front.L=1; g.front.R=1; }
  const backArms=['L','R'].filter(sd=>!g.front[sd]).map(arm).join('');
  const frontArms=['L','R'].filter(sd=>g.front[sd]).map(arm).join('');
  // torso
  let torso='';
  const bump='';
  if(K.bump){ torso+=P(`M${-sw} ${sy+5} Q${-sw} ${sy} ${-sw+6} ${sy} L${sw-6} ${sy} Q${sw} ${sy} ${sw} ${sy+5} C${sw+8} ${hy-22} ${sw+8} ${hy+4} ${sw+4} ${hy+20} L${-sw-4} ${hy+20} C${-sw-8} ${hy+4} ${-sw-8} ${hy-22} ${-sw} ${sy+5} Z`,top)+`<path d="M${-sw*0.6} ${hy-16} Q0 ${hy-26} ${sw*0.6} ${hy-16}" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/>`; }
  else torso+=P(`M${-sw} ${sy+5} Q${-sw} ${sy} ${-sw+6} ${sy} L${sw-6} ${sy} Q${sw} ${sy} ${sw} ${sy+5} L${sw-1} ${hy+2} L${-sw+1} ${hy+2} Z`,top);
  if(K.dots) for(let i=0;i<5;i++) torso+=`<circle cx="${f(-sw+5+(i*7)%(2*sw-8))}" cy="${f(sy+8+(i*9)%(hy-sy-6))}" r="1.6" fill="#f6e7ff"/>`;
  if(o.pe&&K.age==='kid') torso+=`<path d="M${-sw+1} ${f(sy+14)} L${sw-1} ${f(sy+14)}" stroke="#fff" stroke-width="2.5" opacity=".85"/>`;
  else if(K.badge){ torso+=`<path d="M-6 ${sy} L0 ${sy+6} L6 ${sy}" fill="none" stroke="${O}" stroke-width="1.5"/>`+R(sw-10,sy+10,6,6,1.5,'#3f74c0',1.2); }
  if(K.tie) torso+=P(`M0 ${sy+2} L-3 ${sy+8} L0 ${sy+22} L3 ${sy+8} Z`,K.tie,1.3);
  if(K.apron) torso+=R(-sw+4,sy+10,2*sw-8,-sy+hy+16,3,'#f5f5f5',1.6);
  if(K.stripes) torso+=R(-sw+1,sy+20,2*sw-2,3.5,0,'#f2c230',0)+R(-sw+1,sy+28,2*sw-2,3.5,0,'#f2c230',0);
  if(legsT==='shorts') torso+=P(`M${-sw+0.5} ${hy-4} L${sw-0.5} ${hy-4} L${sw+1} ${hy+12} L2 ${hy+12} L0 ${hy+5} L-2 ${hy+12} L${-sw-1} ${hy+12} Z`,bot);
  if(legsT==='pinafore') torso+=P(`M${-sw+3} ${sy+10} L${sw-3} ${sy+10} L${sw+6} ${hy+14} L${-sw-6} ${hy+14} Z`,bot)+`<path d="M${-sw+5} ${sy} L${-sw+5} ${sy+10} M${sw-5} ${sy} L${sw-5} ${sy+10}" stroke="${bot}" stroke-width="3.2"/>`;
  if(legsT==='skirt'&&!K.bump) torso+=P(`M${-sw} ${hy-4} L${sw} ${hy-4} L${sw+5} ${hy+16} L${-sw-5} ${hy+16} Z`,bot);
  if(legsT==='trousers') torso+=P(`M${-sw+0.5} ${hy-4} L${sw-0.5} ${hy-4} L${sw} ${hy+6} L${-sw} ${hy+6} Z`,bot);
  if(o.bag) torso+=R(-sw-5,sy+6,7,20,3,'#e5484d',1.5);
  // head
  let head=hairBack(m,hairK);
  head+=C(-r*0.98,hcy+3,3.4,skin,1.6)+C(r*0.98,hcy+3,3.4,skin,1.6);
  head+=C(0,hcy,r,skin,2.2);
  if(o.injured) head+=R(-r*0.9,hcy-r*0.62,r*1.8,6,3,'#fff',1.4)+`<path d="M${f(-2)} ${f(hcy-r*0.62+3)} h4 M0 ${f(hcy-r*0.62+1)} v4" stroke="#e5484d" stroke-width="1.5"/>`;
  head+=face(m,o.expr,dir);
  head+=hairFront(m,hairK,o.v);
  if(K.glasses||o.glasses){ const ex=r*0.4, ey=hcy+r*0.08; head+=`<circle cx="${f(-ex)}" cy="${f(ey)}" r="4.6" fill="none" stroke="${O}" stroke-width="1.5"/><circle cx="${f(ex)}" cy="${f(ey)}" r="4.6" fill="none" stroke="${O}" stroke-width="1.5"/><path d="M${f(-ex+4.6)} ${f(ey)} L${f(ex-4.6)} ${f(ey)}" stroke="${O}" stroke-width="1.5"/>`; }
  if(K.hat) head+=hat(m,K.hat);
  if(o.sweat) head+=`<path d="M${f(r*0.95*-dir)} ${f(hcy-r*0.5)} q-3 5 0 7 q3 -2 0 -7z" fill="#7cc4f2" stroke="${O}" stroke-width="1.1"/><path d="M${f(r*1.2*-dir-4)} ${f(hcy-r*0.1)} q-2 3.5 0 5 q2 -1.5 0 -5z" fill="#7cc4f2" stroke="${O}" stroke-width="1"/>`;
  if(o.look) head+=`<path d="M${f(r*0.7*dir)} ${f(hcy-r*1.25)} l3 -6 M${f(r*0.95*dir)} ${f(hcy-r*1.05)} l6 -4 M${f(r*1.05*dir)} ${f(hcy-r*0.75)} l7 -1" stroke="${O}" stroke-width="1.6" stroke-linecap="round"/>`;
  if(o.speak) head+=`<path d="M${f(r*1.2*dir)} ${f(hcy+2)} q${f(4*dir)} -4 0 -9 M${f(r*1.5*dir+2*dir)} ${f(hcy+5)} q${f(6*dir)} -7 0 -15" fill="none" stroke="${O}" stroke-width="1.6" stroke-linecap="round"/>`;
  const headRot=(o.pose==='phone'||o.expr==='down')?`rotate(${8*dir} 0 ${hcy+r})`:'';
  ub=`<g transform="${headRot?'':''}">${backArms}${bump}${torso}${bump?'':''}</g>${K.bump?bump:''}<g transform="${headRot}">${head}</g>${frontArms}`;
  s+=legs+`<g transform="${up} rotate(${lean} 0 ${hy})">${ub}</g>`;
  // hand position (for props), after transforms
  const handOf=side=>{ const p=g.A[side][2]; return rot([p[0]*dir,p[1]+dy-g.lift],lean,[0,hy]); };
  return {svg:s,m,hand:handOf('R'),hand2:handOf('L'),head:rot([0,hcy+dy-g.lift],lean,[0,hy]),w:m.tw*(o.pose==='hug'?0.62:o.pose==='run'?0.55:0.46),h:-hcy+r};
}
function rot(p,deg,c){ const a=deg*Math.PI/180, x=p[0]-c[0], y=p[1]-c[1]; return [c[0]+x*Math.cos(a)-y*Math.sin(a), c[1]+x*Math.sin(a)+y*Math.cos(a)]; }

/* ---------------- props ---------------- */
// each: draw(opts) returns svg centred at bottom (0,0); w = width; layer: ground|big|sky|air|seat
const PR={
  phone:{w:12,d:()=>R(-5,-15,10,15,2.5,'#2b2f3a',1.6)+R(-3.6,-13.5,7.2,11,1,'#8fd3ff',0)},
  bagShop:{w:22,d:o=>P('M-10 -20 L10 -20 L12 0 L-12 0 Z',o.col||'#e26aa8')+`<path d="M-5 -20 Q-5 -29 0 -29 Q5 -29 5 -20" fill="none" stroke="${O}" stroke-width="2"/>`+R(-6,-14,12,5,1,'rgba(255,255,255,.6)',0)},
  bagPlastic:{w:22,d:()=>P('M-10 -18 Q-12 -2 -8 0 L8 0 Q12 -2 10 -18 Q6 -22 4 -27 L2 -20 L-2 -20 L-4 -27 Q-6 -22 -10 -18 Z','#f4f7fb')},
  purse:{w:16,d:()=>P('M-8 -2 Q-9 -12 0 -12 Q9 -12 8 -2 Q8 1 0 1 Q-8 1 -8 -2 Z','#e5484d')+C(-2,-12.5,1.8,'#f2c94c',1)+C(2,-12.5,1.8,'#f2c94c',1)},
  ball:{w:16,d:()=>C(0,-7.5,7.5,'#fff',1.8)+`<polygon points="0,-11 3.3,-8.6 2,-4.8 -2,-4.8 -3.3,-8.6" fill="${O}"/><path d="M0 -11 L0 -15 M3.3 -8.6 L7 -9.5 M2 -4.8 L4 -1.6 M-2 -4.8 L-4 -1.6 M-3.3 -8.6 L-7 -9.5" stroke="${O}" stroke-width="1.2"/>`},
  books:{w:18,d:()=>R(-9,-6,18,6,1.5,'#3b82f6',1.4)+R(-8,-12,16,6,1.5,'#f2a93b',1.4)+R(-9.5,-18,18,6,1.5,'#2fa36b',1.4)},
  shelf:{w:56,layer:'big',d:()=>{ let s=R(-28,-86,56,86,3,'#b07a52',2); for(let i=0;i<4;i++){ s+=R(-25,-82+i*21,50,17,1,'#8a5a3c',0); for(let j=0;j<7;j++){ const c=['#e5484d','#3b82f6','#f2a93b','#2fa36b','#a855f7','#14b8a6','#f97316'][(i*3+j)%7]; s+=R(-24+j*7,-80+i*21+(j%3),6,15-(j%3),1,c,1); } } return s; }},
  tree:{w:60,layer:'big',d:()=>R(-6,-62,12,62,3,'#9a6a46',2)+C(-20,-78,20,'#5fb86a')+C(20,-80,21,'#5fb86a')+C(0,-100,26,'#6cc777')+C(-6,-104,9,'#86d690',0)+C(14,-86,6,'#86d690',0)},
  seatMRT:{w:46,layer:'seat',seatH:26,d:()=>R(-23,-54,46,30,6,'#3aa0d8',2)+R(-25,-30,50,9,4,'#2b7fb0',2)+R(-20,-21,4,21,1,'#9aa3ad',1.6)+R(16,-21,4,21,1,'#9aa3ad',1.6)},
  chair:{w:34,layer:'seat',seatH:26,d:()=>R(-14,-60,28,32,4,'#e0a458',2)+R(-16,-30,32,7,3,'#c9893f',2)+R(-14,-23,4,23,1,'#8a5a3c',1.6)+R(10,-23,4,23,1,'#8a5a3c',1.6)},
  sofa:{w:74,layer:'seat',seatH:28,d:()=>R(-36,-52,72,30,10,'#8b6fd1',2)+R(-38,-32,76,14,6,'#7a5cc6',2)+R(-42,-44,12,30,6,'#6d4fb8',2)+R(30,-44,12,30,6,'#6d4fb8',2)+R(-34,-18,5,18,1,'#5a3f9a',1.4)+R(29,-18,5,18,1,'#5a3f9a',1.4)},
  rice:{w:26,d:()=>E(0,-3,13,4,'#fff',1.8)+P('M-9 -5 Q-8 -14 0 -14 Q8 -14 9 -5 Z','#fffaf0',1.6)+P('M-1 -5 Q2 -11 9 -5 Z','#c9792b',1.4)},
  noodles:{w:28,d:()=>P('M-14 -14 L14 -14 Q12 0 0 0 Q-12 0 -14 -14 Z','#f2f2f2')+`<path d="M-11 -14 q3 -4 6 0 q3 -4 6 0 q3 -4 6 0" stroke="#f2c94c" stroke-width="2.5" fill="none"/><path d="M-4 -20 q-2 -4 0 -8 M4 -20 q2 -4 0 -8" stroke="#b9c2cc" stroke-width="1.6" fill="none"/>`+`<path d="M4 -16 L14 -30 M7 -15 L17 -28" stroke="#b07a52" stroke-width="2"/>`},
  burst:{w:24,layer:'air',d:()=>{ let pts=[]; for(let i=0;i<16;i++){ const a=i*Math.PI/8, rr=i%2?7:13; pts.push(f(Math.cos(a)*rr)+','+f(-14+Math.sin(a)*rr)); } return `<polygon points="${pts.join(' ')}" fill="#ffd23f" stroke="${O}" stroke-width="1.8" stroke-linejoin="round"/>`+C(0,-14,4,'#ff8a3d',0); }},
  school:{w:120,layer:'big',d:()=>{ let s=R(-60,-80,120,80,3,'#f5efe2',2)+R(-64,-90,128,12,3,'#d9534f',2)+R(-16,-110,32,22,2,'#f5efe2',2)+C(0,-99,7,'#fff',1.6)+`<path d="M0 -99 L0 -104 M0 -99 L3 -98" stroke="${O}" stroke-width="1.4"/>`; for(let i=0;i<5;i++) for(let j=0;j<2;j++) if(!(i===2&&j===1)) s+=R(-52+i*22,-70+j*30,14,16,1.5,'#9ad0f5',1.4); s+=R(-9,-28,18,28,2,'#8a5a3c',1.6)+`<path d="M44 -110 L44 -90" stroke="${O}" stroke-width="1.6"/>`+P('M44 -110 L58 -106 L44 -102 Z','#e5484d',1.2); return s; }},
  hdb:{w:100,layer:'big',d:()=>{ let s=R(-50,-130,100,130,3,'#f2e6cf',2)+R(-50,-130,100,8,2,'#e07a5f',2); for(let i=0;i<4;i++) for(let j=0;j<5;j++) s+=R(-42+i*22,-114+j*22,14,12,1.5,j%2?'#9ad0f5':'#b7dff7',1.3)+R(-44+i*22,-101+j*22,18,2.5,0,'#d8b98f',0); s+=R(-10,-22,20,22,2,'#8a5a3c',1.6); return s; }},
  mall:{w:120,layer:'big',d:()=>{ let s=R(-60,-100,120,100,3,'#dde8f3',2)+R(-60,-100,120,18,3,'#3b82f6',2)+T(0,-86,12,'商场','#fff'); for(let i=0;i<6;i++) s+=R(-54+i*18,-76,14,40,1,'#a8d4f5',1.2); s+=R(-18,-32,36,32,2,'#7cc4f2',1.6)+`<path d="M0 -32 L0 0" stroke="${O}" stroke-width="1.4"/>`; return s; }},
  tower:{w:80,layer:'big',d:o=>{ let s=R(-40,-150,80,150,3,'#c9d3df',2); for(let i=0;i<3;i++) for(let j=0;j<6;j++) s+=R(-32+i*24,-140+j*22,16,14,1.5,'#9ad0f5',1.3); s+=R(-10,-24,20,24,2,'#5b6b82',1.6); if(o.fire){ s+=fireSvg(-20,-112,1.1)+fireSvg(16,-90,0.9)+`<path d="M-24 -126 q-10 -20 6 -36 q-6 18 14 22" fill="#9aa3ad" opacity=".7"/>`; } return s; }},
  cloudRain:{w:40,layer:'sky',d:()=>cloudSvg(0,-8,1,'#b8c2cf')},
  moon:{w:24,layer:'sky',d:()=>`<path d="M6 -22 A12 12 0 1 0 6 2 A9 9 0 1 1 6 -22 Z" fill="#ffe27a" stroke="${O}" stroke-width="1.8"/>`},
  sparkle:{w:30,layer:'air',d:()=>star4(-8,-20,6)+star4(8,-10,4.5)+star4(10,-28,3.5)},
  lantern:{w:22,layer:'sky',d:()=>`<path d="M0 -40 L0 -30" stroke="${O}" stroke-width="1.6"/>`+E(0,-18,11,12,'#e5484d',2)+R(-5,-32,10,4,1,'#f2c94c',1.4)+R(-5,-8,10,4,1,'#f2c94c',1.4)+`<path d="M-2 -4 L-2 4 M2 -4 L2 4" stroke="#f2c94c" stroke-width="1.6"/>`},
  clock:{w:24,layer:'sky',d:()=>C(0,-12,11,'#fff',2)+`<path d="M0 -12 L0 -20 M0 -12 L0 -19" stroke="${O}" stroke-width="2" stroke-linecap="round"/>`+C(0,-12,1.5,O,0)},
  train:{w:130,layer:'big',d:()=>{ let s=R(-65,-62,130,56,12,'#f5f7fa',2)+R(-65,-30,130,6,0,'#e5484d',0); for(let i=0;i<5;i++) s+=R(-56+i*24,-54,16,16,3,'#9ad0f5',1.4); s+=R(-8,-50,16,40,2,'#dfe5ec',1.4)+C(-44,-4,6,'#5b6b82')+C(44,-4,6,'#5b6b82'); return s; }},
  bus:{w:130,layer:'big',d:()=>{ let s=R(-65,-62,130,52,10,'#f2a93b',2)+R(-65,-30,130,5,0,'#fff',0); for(let i=0;i<5;i++) s+=R(-58+i*22,-55,16,18,3,'#9ad0f5',1.4); s+=R(44,-55,16,40,2,'#dfe5ec',1.4)+C(-40,-8,9,'#3c414d')+C(36,-8,9,'#3c414d')+C(-40,-8,4,'#c9d3df',1)+C(36,-8,4,'#c9d3df',1)+T(-10,-38,9,'校车','#fff'); return s; }},
  car:{w:84,layer:'big',d:()=>P('M-40 -10 L-40 -24 Q-38 -28 -30 -30 L-18 -44 L18 -44 L30 -30 Q40 -28 42 -22 L42 -10 Z','#3b82f6')+R(-14,-40,12,10,2,'#cfeaff',1.3)+R(2,-40,13,10,2,'#cfeaff',1.3)+C(-24,-8,8,'#2b2f3a')+C(26,-8,8,'#2b2f3a')+C(-24,-8,3,'#c9d3df',1)+C(26,-8,3,'#c9d3df',1)+R(36,-26,6,5,2,'#ffe27a',1)},
  fireEngine:{w:130,layer:'big',d:()=>{ let s=R(-65,-58,90,46,4,'#e5484d',2)+P('M25 -58 L48 -58 L64 -36 L64 -12 L25 -12 Z','#e5484d')+R(32,-54,18,14,2,'#cfeaff',1.4); s+=`<path d="M-60 -66 L20 -66 M-60 -72 L20 -72" stroke="#d5d8de" stroke-width="3"/>`; for(let i=0;i<8;i++) s+=`<path d="M${-56+i*10} -72 L${-56+i*10} -66" stroke="#d5d8de" stroke-width="2"/>`; s+=C(-40,-10,9,'#2b2f3a')+C(38,-10,9,'#2b2f3a')+C(-40,-10,3.5,'#c9d3df',1)+C(38,-10,3.5,'#c9d3df',1)+R(-60,-40,70,5,0,'#fff',0)+C(56,-62,4,'#7cc4f2',1.4); return s; }},
  umbrella:{w:20,d:()=>`<path d="M0 0 L0 -40" stroke="${O}" stroke-width="2"/>`+umbrellaTop(0,-40,1)},
  rain:{w:30,layer:'sky',d:()=>cloudSvg(0,-8,1,'#b8c2cf')},
  cup:{w:14,d:()=>P('M-6 -16 L6 -16 L4.5 0 L-4.5 0 Z','#e5484d',1.6)+R(-7,-18,14,3,1,'#fff',1.4)+`<path d="M2 -18 L6 -27" stroke="${O}" stroke-width="2"/>`},
  fries:{w:16,d:()=>`<path d="M-5 -14 L-6 -22 M-2 -14 L-2 -24 M1 -14 L2 -23 M4 -14 L6 -21" stroke="#f2c94c" stroke-width="3" stroke-linecap="round"/>`+P('M-8 -15 L8 -15 L6 0 L-6 0 Z','#e5484d',1.6)},
  box:{w:24,d:()=>R(-12,-16,24,16,1.5,'#d9a066',1.8)+`<path d="M-12 -16 L-8 -21 L16 -21 L12 -16 M12 -16 L16 -21 L16 -5 L12 0" fill="#c48a52" stroke="${O}" stroke-width="1.6" stroke-linejoin="round"/>`+R(-2,-16,4,16,0,'#b87d45',0)},
  bottle:{w:12,d:()=>P('M-4 -18 L4 -18 L5 -14 L5 0 L-5 0 L-5 -14 Z','#bfe6ff',1.6)+R(-2.5,-22,5,4,1,'#3b82f6',1.2)+R(-5,-11,10,5,0,'#7cc4f2',0)},
  bin:{w:28,d:()=>P('M-12 -34 L12 -34 L10 0 L-10 0 Z','#2fa36b')+R(-14,-38,28,6,2,'#258a59',1.8)+`<path d="M-4 -28 L-3 -5 M4 -28 L3 -5" stroke="#1d6e47" stroke-width="2"/>`},
  recycle:{w:30,d:()=>R(-13,-36,26,36,3,'#3b82f6',2)+R(-15,-40,30,6,2,'#2563eb',1.8)+`<path d="M-6 -14 L0 -24 L6 -14 Z" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/>`},
  broom:{w:16,d:()=>`<path d="M8 -46 L-2 -10" stroke="#9a6a46" stroke-width="3" stroke-linecap="round"/>`+P('M-8 -12 L4 -8 L0 0 L-14 -4 Z','#f2c94c',1.6)},
  pan:{w:22,d:()=>E(-3,-4,10,4,'#3c414d',1.8)+E(-3,-5.5,7,2.4,'#ffe27a',0)+C(-3,-5.5,2,'#fff',0)+`<path d="M7 -5 L18 -9" stroke="${O}" stroke-width="3.5" stroke-linecap="round"/>`},
  basket:{w:26,d:()=>P('M-13 -14 L13 -14 L10 0 L-10 0 Z','#d6a15e')+`<path d="M-12 -9 L12 -9 M-11 -4 L11 -4" stroke="#a8743b" stroke-width="1.4"/><path d="M-9 -14 Q0 -30 9 -14" fill="none" stroke="${O}" stroke-width="2"/>`},
  gift:{w:22,d:()=>R(-10,-18,20,18,2,'#e5484d',1.8)+R(-2,-18,4,18,0,'#ffd23f',0)+R(-11,-22,22,5,1.5,'#f06a6a',1.6)+`<path d="M0 -22 Q-8 -30 -6 -22 M0 -22 Q8 -30 6 -22" fill="none" stroke="#ffd23f" stroke-width="2.4"/>`},
  orange:{w:12,d:()=>C(0,-5.5,5.5,'#f59e0b',1.6)+`<path d="M0 -11 q3 -3 5 -1" stroke="#2fa36b" stroke-width="2" fill="none"/>`},
  controller:{w:20,d:()=>P('M-10 -10 Q-12 -2 -8 0 Q-5 1 -3 -3 L3 -3 Q5 1 8 0 Q12 -2 10 -10 Q8 -13 0 -12 Q-8 -13 -10 -10 Z','#3c414d',1.6)+`<path d="M-7 -7 h4 M-5 -9 v4" stroke="#fff" stroke-width="1.4"/>`+C(5,-8,1.3,'#e5484d',0)+C(7.5,-6,1.3,'#3b82f6',0)},
  handset:{w:16,d:()=>P('M-6 -14 Q-9 -10 -4 -4 Q1 1 5 -1 L7 -4 L3 -7 L1 -5 Q-2 -7 -3 -10 L-1 -12 L-3 -16 Z','#2fa36b',1.6)+`<path d="M3 -14 q4 1 5 5 M4 -18 q7 2 8 9" fill="none" stroke="${O}" stroke-width="1.4" stroke-linecap="round"/>`},
  gloves:{w:18,d:()=>P('M-8 0 L-8 -10 Q-10 -14 -7 -14 L-7 -16 Q-6 -19 -4 -16 L-4 -18 Q-2 -20 -1 -17 L0 -10 L0 0 Z','#f2c230',1.5)+P('M2 0 L2 -10 Q0 -14 3 -14 L3 -16 Q4 -19 6 -16 L6 -18 Q8 -20 9 -17 L10 -10 L10 0 Z','#f2c230',1.5)},
  door:{w:32,layer:'big',d:()=>R(-16,-70,32,70,2,'#9a6a46',2)+R(-12,-64,24,26,1.5,'#b07a52',1.4)+R(-12,-32,24,26,1.5,'#b07a52',1.4)+C(9,-36,2.4,'#f2c94c',1.2)},
  ladder:{w:28,layer:'big',d:()=>{ let s=`<path d="M-10 0 L-2 -84 M10 0 L18 -84" stroke="#9a6a46" stroke-width="4" stroke-linecap="round"/>`; for(let i=1;i<7;i++) s+=`<path d="M${f(-10+i*1.15)} ${-i*12} L${f(10+i*1.15)} ${-i*12}" stroke="#b07a52" stroke-width="3"/>`; return s; }},
  flag:{w:36,layer:'big',d:o=>{ let s=`<path d="M-12 0 L-12 -64" stroke="${O}" stroke-width="2.6"/>`; for(let i=0;i<4;i++) for(let j=0;j<3;j++) s+=`<rect x="${-11+i*6}" y="${-63+j*6}" width="6" height="6" fill="${(i+j)%2?'#fff':O}"/>`; s+=R(-11,-63,24,18,0,'none',1.6); if(o.label) s+=R(0,-30,34,14,3,'#fff',1.6)+T(17,-20,9,o.label); return s; }},
  cake:{w:32,d:()=>R(-15,-18,30,18,3,'#f7c6d9',1.8)+R(-15,-12,30,4,0,'#fff',0)+R(-12,-26,24,8,2,'#fff',1.6)+[-6,0,6].map(x=>R(x-1,-33,2.5,7,1,'#3b82f6',1)+`<path d="M${x+0.2} -34 q-2 -3 0 -5 q2 2 0 5" fill="#ffd23f"/>`).join('')},
  balloons:{w:30,layer:'air',d:()=>`<path d="M-6 -24 Q-4 -10 0 0 M6 -28 Q4 -12 0 0 M0 -34 L0 0" stroke="${O}" stroke-width="1.2" fill="none"/>`+E(-7,-34,7,9,'#e5484d',1.6)+E(7,-38,7,9,'#3b82f6',1.6)+E(0,-46,7,9,'#f2c94c',1.6)},
  party:{w:22,layer:'air',d:()=>P('M-8 0 L4 -20 L10 -8 Z','#a855f7',1.6)+`<path d="M5 -22 l2 -6 M9 -20 l5 -4 M11 -14 l6 -1" stroke="#f2a93b" stroke-width="2" stroke-linecap="round"/>`+C(-2,-26,2,'#e5484d',0)+C(14,-26,1.8,'#2fa36b',0)+C(16,-16,1.8,'#3b82f6',0)},
  camera:{w:20,d:()=>R(-9,-12,18,12,2.5,'#3c414d',1.6)+R(-4,-15,8,4,1,'#3c414d',1.4)+C(0,-6,3.6,'#8fd3ff',1.4)+`<path d="M10 -16 l4 -4 M12 -11 l6 -1" stroke="#f2c94c" stroke-width="2" stroke-linecap="round"/>`},
  paper:{w:26,d:o=>{ let s=R(-11,-30,22,30,2,'#fff',1.8); for(let i=0;i<4;i++) s+=`<path d="M-7 ${-24+i*6} L7 ${-24+i*6}" stroke="#b9c2cc" stroke-width="1.4"/>`; if(o.mark==='x') s+=T(0,-6,14,'✗','#e5484d')+T(6,-24,8,'40','#e5484d'); if(o.mark==='v') s+=T(0,-6,14,'✓','#2fa36b'); return s; }},
  alarm:{w:22,d:()=>C(0,-10,9,'#e5484d',2)+C(0,-10,6.5,'#fff',1.2)+`<path d="M0 -10 L0 -14 M0 -10 L3 -9" stroke="${O}" stroke-width="1.5"/>`+C(-7,-18,3,'#e5484d',1.5)+C(7,-18,3,'#e5484d',1.5)+`<path d="M-11 -22 l-3 -3 M11 -22 l3 -3" stroke="${O}" stroke-width="1.4"/>`},
  goal:{w:70,layer:'big',d:()=>{ let s=''; for(let i=0;i<7;i++) s+=`<path d="M${-30+i*10} -46 L${-30+i*10} 0" stroke="#d5d8de" stroke-width="1"/>`; for(let j=0;j<5;j++) s+=`<path d="M-32 ${-44+j*10} L32 ${-44+j*10}" stroke="#d5d8de" stroke-width="1"/>`; return s+`<path d="M-34 0 L-34 -48 L34 -48 L34 0" fill="none" stroke="#fff" stroke-width="4"/><path d="M-34 0 L-34 -48 L34 -48 L34 0" fill="none" stroke="${O}" stroke-width="1"/>`; }},
  heart:{w:16,layer:'air',d:()=>P('M0 -2 C-12 -10 -8 -20 0 -15 C8 -20 12 -10 0 -2 Z','#e5484d',1.6)},
  tick:{w:16,layer:'air',d:()=>C(0,-8,8,'#2fa36b',1.6)+`<path d="M-4 -8 L-1 -5 L4 -11" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`},
  cross:{w:16,layer:'air',d:()=>C(0,-8,8,'#e5484d',1.6)+`<path d="M-3.5 -11.5 L3.5 -4.5 M3.5 -11.5 L-3.5 -4.5" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`},
  bubble:{w:30,layer:'air',d:o=>P('M-14 -30 Q-14 -40 -4 -40 L6 -40 Q16 -40 16 -30 Q16 -20 6 -20 L-2 -20 L-8 -13 L-7 -20 Q-14 -21 -14 -30 Z','#fff',1.8)+(o.inner||'')},
  arrow:{w:30,layer:'air',d:()=>P('M-13 -16 L4 -16 L4 -22 L15 -12 L4 -2 L4 -8 L-13 -8 Z','#ff8a3d',1.8)},
  puff:{w:24,layer:'air',d:()=>C(-6,-10,5,'#d5d8de',1.4)+C(2,-13,6,'#e6e9ee',1.4)+C(9,-9,4,'#d5d8de',1.4)},
  drops:{w:14,layer:'air',d:()=>drop(-3,-16)+drop(4,-8)},
  traffic:{w:20,layer:'big',d:o=>`<path d="M0 0 L0 -50" stroke="#5b6b82" stroke-width="4"/>`+R(-8,-82,16,34,4,'#2b2f3a',2)+C(0,-74,4.5,o.state==='g'?'#4b5563':'#ef4444',1)+C(0,-65,4.5,'#4b5563',1)+C(0,-56,4.5,o.state==='g'?'#22c55e':'#4b5563',1)},
  warn:{w:26,layer:'big',d:()=>`<path d="M0 0 L0 -26" stroke="#5b6b82" stroke-width="3"/>`+P('M0 -50 L14 -26 L-14 -26 Z','#f2c230',2)+T(0,-29,14,'!')},
  schoolbag:{w:20,d:()=>R(-9,-20,18,20,4,'#e5484d',1.8)+R(-6,-10,12,7,2,'#c73b3f',1.4)+`<path d="M-4 -20 Q0 -26 4 -20" fill="none" stroke="${O}" stroke-width="2"/>`},
  openbook:{w:22,d:()=>P('M0 -4 Q-6 -8 -12 -6 L-12 -18 Q-6 -20 0 -16 Z','#fff',1.6)+P('M0 -4 Q6 -8 12 -6 L12 -18 Q6 -20 0 -16 Z','#fff',1.6)+`<path d="M-9 -13 L-3 -12 M3 -12 L9 -13" stroke="#b9c2cc" stroke-width="1.2"/>`},
  redpacket:{w:12,d:()=>R(-6,-16,12,16,1.5,'#e5484d',1.6)+C(0,-10,2.6,'#f2c94c',1)},
  mic:{w:10,d:()=>R(-1.5,-6,3,10,1,'#3c414d',1.2)+C(0,-9,4,'#9aa3ad',1.5)},
  money:{w:18,d:()=>R(-9,-8,18,10,1.5,'#7bc47f',1.6)+C(0,-3,2.6,'#5aa05e',1)},
  medal:{w:24,d:()=>P('M-7 -36 L-2 -20 L2 -20 L7 -36 Z','#3b82f6',1.4)+C(0,-12,9,'#f2c230',2)+star4(0,-12,4.5,'#fff')},
  megaphone:{w:20,d:()=>P('M-6 -6 L6 -12 L6 4 L-6 -2 Z','#e5484d',1.6)+R(-9,-6,4,5,1,'#3c414d',1.2)},
  window:{w:40,layer:'big',d:o=>R(-20,-56,40,36,2,'#9ad0f5',2)+`<path d="M0 -56 L0 -20 M-20 -38 L20 -38" stroke="#fff" stroke-width="3"/>`+(o.broken?`<path d="M-6 -46 L-1 -38 L-8 -30 M-1 -38 L6 -34 M-1 -38 L4 -48" stroke="${O}" stroke-width="1.4" fill="none"/>`:'')+R(-22,-22,44,4,1,'#d8c3a5',1.4)},
  counter:{w:70,layer:'big',d:()=>R(-35,-34,70,34,3,'#c9d3df',2)+R(-38,-38,76,6,2,'#9aa3ad',1.8)+P('M-4 -42 Q-4 -50 0 -50 Q4 -50 4 -42 Z','#f2c230',1.4)+R(-6,-43,12,2.5,1,'#f2c230',1)+T(0,-14,9,'询问处','#2b2f3a')},
  road:{w:60,layer:'ground',d:()=>''},
  beachUmb:{w:70,layer:'big',d:()=>`<path d="M0 0 L4 -64" stroke="${O}" stroke-width="2.4"/>`+P('M-32 -54 Q4 -96 40 -60 Q30 -62 22 -56 Q14 -62 4 -58 Q-6 -62 -14 -56 Q-22 -60 -32 -54 Z','#f97316',2)+`<path d="M4 -76 L-6 -57 M4 -76 L14 -57" stroke="#fff" stroke-width="3"/>`},
  turtle:{w:44,d:o=>E(0,-10,17,10,'#5fb86a',1.8)+`<path d="M-10 -14 L-4 -18 L4 -18 L10 -14 L4 -8 L-4 -8 Z" fill="#4a9a55" stroke="${O}" stroke-width="1.2"/>`+C(20,-10,5.5,'#8bd18f',1.6)+`<circle cx="22" cy="-11" r="1.2" fill="${O}"/>`+E(-12,-1,6,3,'#8bd18f',1.4)+E(12,-1,6,3,'#8bd18f',1.4)+(o.sad?drop(24,-4):'')},
  cat:{w:28,d:o=>E(0,-9,9,9,'#f2a93b',1.8)+C(0,-22,8,'#f2a93b',1.8)+P('M-7 -27 L-6 -35 L-1 -29 Z','#f2a93b',1.6)+P('M7 -27 L6 -35 L1 -29 Z','#f2a93b',1.6)+`<circle cx="-3" cy="-23" r="1.3" fill="${O}"/><circle cx="3" cy="-23" r="1.3" fill="${O}"/><path d="M-1.5 -19.5 Q0 -18 1.5 -19.5" stroke="${O}" stroke-width="1.2" fill="none"/><path d="M8 -4 Q16 -6 14 -16" stroke="${O}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M8 -4 Q16 -6 14 -16" stroke="#f2a93b" stroke-width="2.4" fill="none" stroke-linecap="round"/>`+(o.scared?`<path d="M-12 -30 l-3 -3 M12 -30 l3 -3" stroke="${O}" stroke-width="1.4"/>`:'')},
  sign:{w:34,layer:'big',d:o=>`<path d="M0 0 L0 -22" stroke="#5b6b82" stroke-width="3"/>`+R(-17,-36,34,16,3,'#fff',1.8)+T(0,-24.5,9,o.label||'')},
};
function drop(x,y){ return `<path d="M${x} ${y} q-4 6 0 8 q4 -2 0 -8z" fill="#7cc4f2" stroke="${O}" stroke-width="1.2"/>`; }
function star4(x,y,s,col='#ffd23f'){ return `<path d="M${x} ${y-s} Q${x+s*0.25} ${y-s*0.25} ${x+s} ${y} Q${x+s*0.25} ${y+s*0.25} ${x} ${y+s} Q${x-s*0.25} ${y+s*0.25} ${x-s} ${y} Q${x-s*0.25} ${y-s*0.25} ${x} ${y-s} Z" fill="${col}" stroke="${O}" stroke-width="1.2"/>`; }
function cloudSvg(x,y,s,col){ return `<g transform="translate(${x},${y}) scale(${s})">${C(-12,0,9,col,1.8)+C(0,-6,12,col,1.8)+C(13,0,9,col,1.8)+R(-20,-2,42,10,5,col,0)}<path d="M-20 8 L20 8" stroke="${O}" stroke-width="1.8"/></g>`; }
function umbrellaTop(x,y,s){ return `<g transform="translate(${x},${y}) scale(${s})">${P('M-26 2 Q-26 -22 0 -24 Q26 -22 26 2 Q20 -2 13 2 Q6 -2 0 2 Q-6 -2 -13 2 Q-20 -2 -26 2 Z','#e5484d',2)}<path d="M0 -24 L-8 1 M0 -24 L8 1" stroke="#fff" stroke-width="2" opacity=".7"/></g>`; }
function fireSvg(x,y,s){ return `<g transform="translate(${x},${y}) scale(${s})">${P('M0 0 Q-12 -4 -8 -18 Q-6 -10 -2 -12 Q-6 -24 4 -32 Q2 -20 10 -16 Q14 -8 8 0 Z','#f97316',1.6)}${P('M1 0 Q-5 -3 -3 -10 Q0 -6 2 -9 Q2 -16 7 -18 Q6 -10 8 -6 Q8 -1 1 0 Z','#ffd23f',0)}</g>`; }

/* ---------------- emoji grammar ---------------- */
const PERSON={'👦':'boy','👧':'girl','🧒':'child','👨':'man','👩':'woman','👴':'grandpa','👵':'grandma','👩‍🏫':'teacherF','🧑‍🏫':'teacherM','👮':'police','🧑‍🍳':'chef','👨‍🚒':'fire','🧑‍✈️':'staff','🤰':'pregnant'};
const FAMILY={'👨‍👩‍👧‍👦':['man','woman','girl','boy'],'👨‍👩‍👦':['man','woman','boy']};
const POSTURE={'🏃':'run','🏃‍♂️':'run','🚶':'walk','🚶‍♂️':'walk','🚶‍♀️':'walk','🧍':'stand','🙇':'bow'};
const GESTURE={'🙏':'thanks','👏':'clap','🤗':'hug','👍':'thumbs','✋':'stop','💪':'flex','🤫':'shush','🤔':'think','🤝':'reach','🗣️':'talk'};
const FACE={'😊':'happy','🙂':'smile','😄':'happy','😂':'laugh','😟':'worried','😩':'tired','😫':'tired','😣':'worried','😢':'cry','😭':'cry','😱':'shock','😨':'shock','😳':'shock','😮':'shock','🤔':'think','😠':'angry','😡':'angry','😴':'sleep','😶':'blank','👀':'look','🤕':'injured','💦':'sweat','💧':'sweat'};
const HOLD={'📱':'phone','🛍️':'bagShop','👛':'purse','📚':'books','☂️':'umbrella','🧹':'broom','🥤':'cup','📦':'box','📞':'handset','🎮':'controller','🍊':'orange','🎁':'gift','🧺':'basket','🧤':'gloves','💵':'money','📣':'megaphone','📸':'camera','🎤':'mic','🍳':'pan','📖':'openbook','🧧':'redpacket','🍛':'rice','🎒':'schoolbag','⚽':'ball','🎖️':'medal','🪜':'ladder'};
const FREE={'🌳':'tree','🏫':'school','🏠':'hdb','🏬':'mall','🏢':'tower','🚇':'train','🚌':'bus','🚗':'car','🚒':'fireEngine','🌧️':'cloudRain','🌧':'cloudRain','☔':'rain','🌙':'moon','✨':'sparkle','🏮':'lantern','🕛':'clock','💺':'seatMRT','🪑':'chair','🛋️':'sofa','🍜':'noodles','💥':'burst','🪟':'window','🗑️':'bin','♻️':'recycle','🍟':'fries','🧴':'bottle','🚪':'door','🏁':'flag','🎂':'cake','🎈':'balloons','🎉':'party','📄':'paper','⏰':'alarm','🥅':'goal','❤️':'heart','✅':'tick','❌':'cross','💬':'bubble','➡️':'arrow','💨':'puff','🚦':'traffic','⚠️':'warn','🏖️':'beachUmb','🐢':'turtle','🐱':'cat','🛎️':'counter','🛣️':'road','🔥':'fire'};
const SEATS=new Set(['seatMRT','chair','sofa']);
const seg=(typeof Intl!=='undefined'&&Intl.Segmenter)?new Intl.Segmenter(undefined,{granularity:'grapheme'}):null;
function graphemes(s){ if(seg) return [...seg.segment(s)].map(x=>x.segment); return Array.from(s); }

function parsePanel(em){
  const groups=[]; let panelLast=null; const toks=em.trim().split(/\s+/).filter(Boolean);
  toks.forEach(tok=>{
    const ents=[]; const lastP=()=>{ for(let i=ents.length-1;i>=0;i--) if(ents[i].t==='p') return ents[i]; return null; };
    if(/^[0-9.]+\s*km$|^[A-Za-z0-9.]+$/.test(tok)){ ents.push({t:'f',k:'sign',label:tok}); groups.push(ents); return; }
    const gs=graphemes(tok);
    gs.forEach((g,gi)=>{
      const n=g.replace(/\uFE0F/g,''); const key=PERSON[g]?g:(PERSON[n]?n:g);
      const prev=ents[ents.length-1];
      if(FAMILY[g]) { FAMILY[g].forEach(k=>ents.push({t:'p',k,hold:[]})); return; }
      if(PERSON[key]) { const p={t:'p',k:PERSON[key],hold:[]}; if(prev&&prev.t==='f'&&SEATS.has(prev.k)&&!prev.who){ p.sit=1; prev.who=p; } ents.push(p); return; }
      if(POSTURE[g]){ const lp=prev&&prev.t==='p'?prev:null;
        if(lp&&!lp.pose){ lp.pose=POSTURE[g]==='stand'?'standUp':POSTURE[g]; return; }
        const k=g==='🚶‍♀️'?'woman':(g==='🧍'||g==='🚶'||tok.includes('🚶‍♀️'))?'man':'boy'; ents.push({t:'p',k,pose:POSTURE[g],hold:[],auto:1}); return; }
      if(g==='👏'&&!(prev&&prev.t==='p')){ ents.push({t:'p',k:'auto',pose:'clap',hold:[],auto:1}); return; }
      if(GESTURE[g]){ const lp=prev&&prev.t==='p'?prev:lastP();
        if(g==='🗣️'){ if(lp){ lp.speak=1; lp.expr=lp.expr||'talk'; } return; }
        if(lp&&!(lp.pose&&lp.pose!=='standUp')){ lp.pose=GESTURE[g]; if(g==='🤔') lp.expr=lp.expr||'think'; return; }
        if(g==='🤫'){ ents.push({t:'p',k:'woman',pose:'shush',hold:[],auto:1}); return; }
        if(g==='🤝'){ ents.push({t:'p',k:'boy',pose:'reach',hold:[],auto:1}); return; }
        if(lp){ lp.pose2=GESTURE[g]; } return; }
      if(FACE[g]){ const v=FACE[g];
        if(prev&&prev.t==='f'&&prev.k==='bubble'){ prev.face=v; return; }
        let tgt=prev&&prev.t==='p'?prev:(lastP()||(ents.length===0?panelLast:null));
        if(!tgt&&prev&&prev.t==='f'&&(prev.k==='turtle'||prev.k==='cat')){ prev.sad=1; prev.scared=1; return; }
        if(!tgt){ tgt={t:'p',k:v==='injured'?'boy':'pending',hold:[],auto:1}; ents.push(tgt); }
        if(v==='injured') tgt.injured=1; else if(v==='sweat') tgt.sweat=1; else if(v==='look') tgt.look=1; else tgt.expr=v; return; }
      if((n==='🔴'||n==='🟢')){ const tl=ents.find(e=>e.k==='traffic'); if(tl) tl.state=n==='🟢'?'g':'r'; return; }
      if(g==='📚'&&!(prev&&prev.t==='p')&&!lastP()){ ents.push({t:'f',k:'shelf'}); return; }
      if(g==='🛍️'&&prev&&prev.t==='f'&&prev.k==='turtle'){ ents.push({t:'f',k:'bagPlastic'}); return; }
      if((g==='❤️'||g==='😡')&&prev&&prev.t==='f'&&prev.k==='bubble'){ prev.inner=g; return; }
      if(g==='❌'||g==='✅'){ if(prev&&prev.t==='f'&&prev.k==='paper'){ prev.mark=g==='❌'?'x':'v'; return; } const lp=prev&&prev.t==='p'?prev:null; const hp=lp&&lp.hold.length?lp:null; if(prev&&prev.t==='f'&&prev.k==='rice'){ ents.push({t:'f',k:'tick'}); return; } if(hp&&g==='✅'){ ents.push({t:'f',k:'tick'}); return; } }
      if(g==='🔥'&&prev&&prev.k==='tower'){ prev.fire=1; return; }
      if(g==='🪟'&&prev&&prev.k==='burst'){ ents.push({t:'f',k:'window',broken:1}); return; }
      if(g==='🐱'&&prev&&prev.k==='tree'){ prev.cat=1; return; }
      if(HOLD[g]){ const lp=prev&&prev.t==='p'?prev:null;
        if(lp&&!(g==='⚽'&&lp.pose==='run'&&false)){ lp.hold.push(HOLD[g]); return; }
        if(prev&&prev.t==='p'===false&&lastP()&&HOLD[g]!=='ladder'&&lastP().hold.length&&['orange','phone','books','purse','money','rice','ball'].indexOf(HOLD[g])<0){ lastP().hold.push(HOLD[g]); return; }
        if(prev&&prev.t==='f'&&SEATS.has(prev.k)&&!prev.who){ prev.onSeat=HOLD[g]; return; }
        const fk={umbrella:'umbrella',bagShop:'bagShop',ladder:'ladder',books:'books',phone:'phone',gloves:'gloves',handset:'handset',ball:'ball'}[HOLD[g]]||HOLD[g];
        ents.push({t:'f',k:fk}); return; }
      if(FREE[n]||FREE[g]){ const k=FREE[g]||FREE[n]; if(k==='rain'){ ents.push({t:'f',k:'cloudRain',rain:1}); return; } if(k==='cloudRain'){ ents.push({t:'f',k,rain:1}); return; } if(k==='fire'){ ents.push({t:'f',k:'burst'}); return; } ents.push({t:'f',k}); return; }
    });
    groups.push(ents); const lp=[...ents].reverse().find(e=>e.t==='p'); if(lp) panelLast=lp;
  });
  // a group that is only a seat: the person in the group before sits on it
  for(let i=1;i<groups.length;i++){ const g=groups[i]; if(g.length===1&&g[0].t==='f'&&SEATS.has(g[0].k)&&!g[0].who){ const pg=groups[i-1]; const p=[...pg].reverse().find(e=>e.t==='p'); if(p&&!p.sit&&!p.pose){ p.sit=1; g[0].who=p; pg.splice(pg.indexOf(p),1); g.push(p); } } }
  return groups;
}

/* ---------------- panel renderer ---------------- */
const SKIP={voiddeck:['hdb'],street:['hdb'],school:['school'],mrt:['train'],mall:['mall'],library:['shelf'],elderly:['hdb'],corridor:['school'],classroom:['school'],night:['moon'],home:['hdb']};
const TABLE_FOOD=new Set(['rice','noodles','cup','fries','cake']);
function renderPanel(em,ctx){
  ctx=ctx||{}; const groups=parsePanel(em||''); const sk=SKIP[ctx.scene]||[];
  groups.forEach(g=>{ for(let i=g.length-1;i>=0;i--) if(g[i].t==='f'&&sk.includes(g[i].k)) g.splice(i,1); });
  for(let i=groups.length-1;i>=0;i--) if(!groups[i].length) groups.splice(i,1);
  const counts={}; const story=ctx.story||{};
  // resolve kinds & variants
  let anyP=null;
  groups.forEach(g=>g.forEach(e=>{ if(e.t!=='p') return;
    if(e.k==='pending') e.k=story.lead||'boy';
    if(e.k==='auto') e.k=ctx.pe?'boy':'woman';
    counts[e.k]=(counts[e.k]||0); e.v=counts[e.k]++; if(e.k===story.lead&&e.v===0) e.v=0; anyP=anyP||e; }));
  const pe=!!ctx.pe;
  // measure
  const G=[]; let total=0; const sc=0.46;
  groups.forEach(g=>{ let w=0; const items=[]; g.forEach(e=>{
      if(e.t==='p'){ if(e.sit&&g.some(x=>x.who===e)) return; const ww=(KINDS[e.k]&&KINDS[e.k].age==='kid'?46:52)*(e.pose==='hug'?1.3:e.pose==='run'?1.15:1)+(e.hold.some(h=>['umbrella','ladder'].includes(h))?10:0); items.push({e,w:ww}); w+=ww; }
      else { const d=PR[e.k]; if(!d) return; const lay=d.layer||'ground'; if(lay==='sky'){ items.push({e,w:0,sky:1}); return; } const ww=d.w+(SEATS.has(e.k)?4:6); items.push({e,w:ww}); w+=ww; }
    }); G.push({items,w}); total+=w; });
  total+=Math.max(0,G.length-1)*12;
  const avail=190/sc; const s=Math.min(sc, sc*avail/Math.max(total,1));
  let x=(200-total*s)/2; const gy=113;
  let back='', mid='', sky='', air='';
  const skyCount=G.reduce((a,g)=>a+g.items.filter(i=>i.sky).length,0); let skyI=0;
  G.forEach((g,gi)=>{ let gx=x;
    g.items.forEach(it=>{ const e=it.e;
      if(it.sky){ const sx=skyCount===1?(e.k==='moon'?160:e.k==='clock'?150:100):30+(140/(Math.max(1,skyCount-1)))*skyI; skyI++; const yy=e.k==='lantern'?40:24;
        sky+=`<g transform="translate(${f(sx)},${yy}) scale(${f(s*1.25)})">${PR[e.k].d(e)}</g>`;
        if(e.rain){ let r=''; for(let i=0;i<26;i++){ const rx=(i*37)%200, ry=(i*53)%90+20; r+=`<path d="M${rx} ${ry} l-3 8" stroke="#6aa9d8" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>`; } air+=r; }
        return; }
      const cx=gx+it.w*s/2;
      if(e.t==='f'){ const d=PR[e.k]; const lay=d.layer||'ground';
        let svg=d.d(e);
        if(e.k==='tree'&&e.cat) svg+=`<g transform="translate(14,-84) scale(.9)">${PR.cat.d({scared:1})}</g>`;
        if(e.k==='bubble'){ const inner=e.face?`<g transform="translate(1,-30) scale(.42)">${miniFace(e.face)}</g>`:e.inner==='❤️'?`<g transform="translate(1,-22) scale(.7)">${PR.heart.d({})}</g>`:''; svg=d.d({inner}); }
        if(SEATS.has(e.k)&&e.onSeat) svg+=`<circle cx="6" cy="${-d.seatH-10}" r="13" fill="#ffe27a" opacity=".55"/><g transform="translate(6,${-d.seatH-1}) scale(1.4)">${PR[e.onSeat].d({})}</g>`;
        let yy=lay==='air'?gy-28:gy;
        if(TABLE_FOOD.has(e.k)&&(ctx.scene==='canteen'&&((cx>20&&cx<90)||(cx>110&&cx<180)))) yy=64;
        if(e.k==='cake'&&ctx.scene==='classroom'&&((cx>20&&cx<60)||(cx>140&&cx<180))) yy=70;
        const out=`<g transform="translate(${f(cx)},${yy}) scale(${f(s)})">${svg}</g>`;
        if(lay==='big'||SEATS.has(e.k)) back+=out; else if(lay==='air') air+=out; else mid+=out;
        if(SEATS.has(e.k)&&e.who){ mid+=drawPerson(e.who,cx+(e.k==='sofa'?-6:0),gy,s,dirFor(cx),pe,story); }
      } else mid+=drawPerson(e,cx,gy,s,dirFor(cx),pe,story);
      gx+=it.w*s; });
    x=gx+12*s; });
  if(/🛣️/.test(em)) back=`<rect x="0" y="100" width="200" height="20" fill="#7d8796"/><path d="M0 110 H200" stroke="#fff" stroke-width="2" stroke-dasharray="10 8"/>`+back;
  return `<g class="art">${sky}${back}${mid}${air}</g>`;
}
function dirFor(cx){ return cx<100?1:-1; }
function miniFace(v){ const m={hcy:0,r:18}; return C(0,0,18,'#ffd23f',2.4)+face(m,v==='angry'?'angry':v,1); }
function drawPerson(e,cx,gy,s,dir,pe,story){
  let pose=e.pose==='standUp'?'stand':e.pose||'stand';
  const H=e.hold.slice();
  if(e.pose2&&!e.pose) pose=e.pose2;
  if(e.pose==='run') dir=1;
  if(!e.pose||e.pose==='standUp'){
    if(H.includes('umbrella')) pose='holdUp';
    else if(H.includes('phone')&&!H.includes('handset')) pose=e.expr==='think'?'think':'phone';
    else if(H.includes('handset')) pose='call';
    else if(H.includes('broom')) pose='sweep';
    else if(H.includes('mic')) pose='sing';
    else if(H.includes('box')||H.includes('gift')||H.includes('basket')||H.includes('books')&&e.k!=='boy') pose='carry';
    else if(H.includes('ladder')) pose='climb';
    else if(H.length) pose='hold';
  }
  if(e.pose==='think'||e.expr==='think') { if(pose==='stand'||pose==='hold') pose='think'; }
  let expr=e.expr; if(!expr){ expr=pose==='bow'?'down':pose==='phone'?'down':'smile'; if(e.injured) expr='sad'; }
  if(e.pose==='shush'&&!e.expr) expr='blank';
  const bag=H.includes('schoolbag');
  const P_=person({kind:e.k,pose,expr,dir,v:e.v||0,pe:pe&&KINDS[e.k]&&KINDS[e.k].age==='kid',sit:e.sit,injured:e.injured,sweat:e.sweat,look:e.look,speak:e.speak,bag});
  let props='';
  const hand=P_.hand, hand2=P_.hand2;
  H.filter(h=>h!=='schoolbag').forEach((h,i)=>{
    const d=PR[h]; if(!d) return;
    if(h==='umbrella'){ props+=`<path d="M${f(hand[0])} ${f(hand[1])} L${f(hand[0])} ${f(P_.head[1]-28)}" stroke="${O}" stroke-width="2.2"/>`+umbrellaTop(hand[0],P_.head[1]-28,1.15); return; }
    if(h==='ball'){ props+=`<g transform="translate(${f(16*dir)},0)">${d.d({})}</g>`; return; }
    if(h==='ladder'){ props+=`<g transform="translate(${f(-6*dir)},0)">${d.d({})}</g>`; return; }
    if(h==='medal'){ props+=`<g transform="translate(0,${f(P_.head[1]+30)}) scale(.55)">${d.d({})}</g>`; return; }
    if(h==='gloves') return; // worn — drawn as hand colour below
    if(h==='broom'){ props+=`<g transform="translate(${f(hand[0])},${f(hand[1]+30)})">${d.d({})}</g>`; return; }
    if(h==='handset'){ props+=`<g transform="translate(${f(hand[0]-2*dir)},${f(hand[1]+8)}) scale(.8)">${PR.handset.d({})}</g>`; return; }
    if(h==='phone'&&(pose==='phone'||pose==='think')){ const hp=pose==='phone'?[(hand[0]+hand2[0])/2,hand[1]]:hand2; props+=`<g transform="translate(${f(hp[0])},${f(hp[1]+6)}) scale(.8)">${d.d({})}</g>`; return; }
    const hp=i%2&&pose!=='hold'?hand2:hand;
    props+=`<g transform="translate(${f(hp[0])},${f(hp[1]+(d.w>18?14:8))}) scale(${d.w>22?0.8:0.9})">${d.d({})}</g>`;
  });
  if(H.includes('gloves')) props+=C(hand[0],hand[1],5,'#f2c230',1.6)+C(hand2[0],hand2[1],5,'#f2c230',1.6);
  return `<g transform="translate(${f(cx)},${gy}) scale(${f(s)})">${P_.svg}${props}</g>`;
}
/* ---------------- backgrounds (same flat, outlined style) ---------------- */
const SO='rgba(45,49,66,.5)';
const bR=(x,y,w,h,rx,fill,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${SO}" stroke-width="1" ${extra}/>`;
function skyG(id,a,b){ return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="200" height="120" fill="url(#${id})"/>`; }
function bCloud(x,y,s=1){ return `<g transform="translate(${x},${y}) scale(${s})" fill="#fff" stroke="${SO}" stroke-width="1"><path d="M-14 4 Q-16 -4 -8 -5 Q-6 -13 3 -11 Q10 -16 14 -7 Q21 -6 19 4 Z"/></g>`; }
function bTree(x,y,s=1,c='#7cc884'){ return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-2.5" y="-18" width="5" height="18" fill="#a77a55" stroke="${SO}" stroke-width="1"/><circle cx="0" cy="-26" r="12" fill="${c}" stroke="${SO}" stroke-width="1"/><circle cx="-8" cy="-19" r="7" fill="${c}" stroke="${SO}" stroke-width="1"/><circle cx="8" cy="-20" r="7.5" fill="${c}" stroke="${SO}" stroke-width="1"/><circle cx="-3" cy="-30" r="4" fill="#a3dca8"/></g>`; }
function bHdb(x,y,w,h,wall,acc,lit){ let s=bR(x,y,w,h,1,wall)+`<rect x="${x}" y="${y}" width="${w}" height="4" fill="${acc}"/>`; const cols=Math.floor((w-4)/9), rows=Math.floor((h-12)/10); for(let r=0;r<rows;r++) for(let c=0;c<cols;c++) s+=`<rect x="${x+4+c*9}" y="${y+8+r*10}" width="5" height="5" rx="0.6" fill="${lit&&(r*7+c*3)%4?'#ffe08a':'#bfe3fb'}" opacity=".95"/>`; for(let r=0;r<rows;r++) s+=`<rect x="${x}" y="${y+14+r*10}" width="${w}" height="1" fill="${acc}" opacity=".35"/>`; return s; }
function floorWood(y,c1='#e8c49b',c2='#dcb48a'){ let s=`<rect x="0" y="${y}" width="200" height="${120-y}" fill="${c1}"/>`; for(let i=0;i<8;i++) s+=`<path d="M${i*28-10} 120 L${i*26+6} ${y}" stroke="${c2}" stroke-width="1.4"/>`; return s+`<path d="M0 ${y} H200" stroke="${SO}" stroke-width="1"/>`; }
function floorTile(y,c1,c2){ let s=`<rect x="0" y="${y}" width="200" height="${120-y}" fill="${c1}"/>`; for(let i=0;i<11;i++) s+=`<path d="M${i*20} ${y} L${i*24-20} 120" stroke="${c2}" stroke-width="1"/>`; for(let j=1;j<4;j++) s+=`<path d="M0 ${y+j*j*3.5} H200" stroke="${c2}" stroke-width="1"/>`; return s+`<path d="M0 ${y} H200" stroke="${SO}" stroke-width="1"/>`; }
function bWindow(x,y,w,h,sky='#cfeeff'){ return bR(x,y,w,h,2,sky)+`<path d="M${x+w/2} ${y} V${y+h} M${x} ${y+h/2} H${x+w}" stroke="#fff" stroke-width="2.5"/>`+bR(x-2,y+h,w+4,3,1,'#e9dccb'); }
function scene(k){
  switch(k){
    case 'park': return skyG('gp','#b9e1fb','#e9f6ff')+`<circle cx="172" cy="20" r="9" fill="#ffe08a" stroke="${SO}"/>`+bCloud(36,20)+bCloud(120,14,.8)+bTree(18,82,1.2)+bTree(186,84,1.3,'#6fbf78')+bTree(152,80,.9)+bTree(60,80,.7,'#6fbf78')+`<rect y="78" width="200" height="42" fill="#9edb92"/><path d="M0 78 H200" stroke="${SO}"/><path d="M66 120 Q92 98 134 84 L152 84 Q118 102 104 120 Z" fill="#efdcae" stroke="${SO}" stroke-width="1"/>`+[20,46,172,190].map(x=>`<path d="M${x} 104 l2 -4 l2 4" stroke="#6cbf66" stroke-width="1.4" fill="none"/>`).join('');
    case 'voiddeck': return skyG('gv','#b9e1fb','#e9f6ff')+bCloud(160,16,.8)+bR(0,8,200,60,0,'#f4ead6')+[0,1,2,3].map(r=>[0,1,2,3,4,5,6].map(c=>`<rect x="${8+c*28}" y="${14+r*12}" width="14" height="7" rx="1" fill="#bfe3fb" stroke="${SO}" stroke-width=".8"/>`).join('')).join('')+`<rect x="0" y="8" width="200" height="5" fill="#e59a6f"/>`+[6,70,134,194].map(x=>bR(x-4,64,8,22,0,'#e9dcc4')).join('')+`<rect x="0" y="62" width="200" height="4" fill="#d9c7a8"/><rect y="86" width="200" height="34" fill="#c9ced6"/><path d="M0 86 H200" stroke="${SO}"/>`+[0,1,2,3,4,5,6,7,8,9].map(i=>`<path d="M${i*22} 86 L${i*24-8} 120" stroke="#b7bdc7" stroke-width="1"/>`).join('');
    case 'street': return skyG('gs','#b9e1fb','#eaf6ff')+bCloud(150,16,.9)+bHdb(6,30,34,56,'#f1e4cc','#e59a6f')+bHdb(46,20,40,66,'#e3eef0','#6fb0b8')+bHdb(150,28,44,58,'#efe3f0','#b07cc6')+bTree(110,86,1,'#7cc884')+bTree(128,86,.8)+`<rect y="86" width="200" height="8" fill="#d8d2c6"/><rect y="94" width="200" height="26" fill="#8a94a3"/><path d="M0 86 H200 M0 94 H200" stroke="${SO}"/>`+[0,1,2,3,4,5].map(i=>`<rect x="${64+i*12}" y="99" width="7" height="18" fill="#fff" opacity=".9"/>`).join('');
    case 'rain': return skyG('gr','#8d9aab','#c3cbd5')+bHdb(6,30,34,56,'#cfd4da','#8f9aa6')+bHdb(150,26,44,60,'#d5d9df','#97a1ac')+bCloud(60,16,1.1)+bCloud(130,12,.9)+`<rect y="86" width="200" height="8" fill="#b9bec6"/><rect y="94" width="200" height="26" fill="#6f7987"/><path d="M0 86 H200 M0 94 H200" stroke="${SO}"/><ellipse cx="56" cy="108" rx="20" ry="3" fill="#97a7b8"/><ellipse cx="150" cy="114" rx="16" ry="2.4" fill="#97a7b8"/>`;
    case 'mrt': return `<rect width="200" height="120" fill="#eef1f5"/>`+[0,1,2].map(i=>bR(12+i*64,14,46,32,6,'#bfe3fb')+`<path d="M${18+i*64} 40 L${30+i*64} 20" stroke="#fff" stroke-width="3" opacity=".7"/>`).join('')+`<rect y="50" width="200" height="6" fill="#e5484d"/><rect y="56" width="200" height="3" fill="#3b82f6"/>`+[44,108,172].map(x=>`<path d="M${x} 0 V92" stroke="#b4bcc8" stroke-width="3"/><circle cx="${x}" cy="12" r="2" fill="#b4bcc8"/>`).join('')+`<path d="M0 6 H200" stroke="#b4bcc8" stroke-width="2.5"/>`+floorTile(92,'#d6dbe2','#c4cad3');
    case 'canteen': return `<rect width="200" height="120" fill="#fff4e3"/>`+[0,1,2].map(i=>bR(8+i*66,10,58,40,3,['#ffe1c7','#ffeec2','#e2f2dd'][i])+bR(8+i*66,10,58,10,3,['#f08c5a','#f2b84b','#7cbf74'][i])+`<text x="${37+i*66}" y="18" font-size="7" text-anchor="middle" fill="#fff" font-weight="800">${['鸡饭','面食','饮料'][i]}</text>`+bR(14+i*66,26,46,18,2,'#fff')).join('')+bR(20,64,70,6,2,'#d79b62')+bR(110,64,70,6,2,'#d79b62')+`<path d="M28 70 V84 M82 70 V84 M118 70 V84 M172 70 V84" stroke="#b07a52" stroke-width="2.5"/>`+floorTile(84,'#e9dfd0','#d9ccb8');
    case 'classroom': return `<rect width="200" height="120" fill="#fdf6e3"/>`+bR(46,10,108,44,3,'#3f8f5f')+`<rect x="46" y="10" width="108" height="44" rx="3" fill="none" stroke="#b07a52" stroke-width="3"/><text x="100" y="36" font-size="11" text-anchor="middle" fill="#e7f5e9" font-family="sans-serif" opacity=".9">华文课</text>`+bWindow(8,16,28,30)+bWindow(164,16,28,30)+`<rect x="46" y="55" width="108" height="3" fill="#b07a52"/>`+bR(20,70,40,5,1.5,'#d9a066')+bR(140,70,40,5,1.5,'#d9a066')+`<path d="M24 75 V86 M56 75 V86 M144 75 V86 M176 75 V86" stroke="#b07a52" stroke-width="2"/>`+floorTile(86,'#e8ddc8','#d8cbb2');
    case 'school': return skyG('gsc','#b9e1fb','#eaf6ff')+bCloud(26,18,.9)+bR(34,26,132,60,2,'#f6ecd8')+`<path d="M28 28 L100 8 L172 28 Z" fill="#e0775c" stroke="${SO}"/>`+[0,1,2,3,4].map(i=>bR(46+i*23,38,13,13,1.5,'#bfe3fb')+bR(46+i*23,58,13,13,1.5,'#bfe3fb')).join('')+bR(90,64,20,22,2,'#b07a52')+`<path d="M180 86 V40" stroke="${SO}" stroke-width="1.4"/><path d="M180 40 L194 44 L180 48 Z" fill="#e5484d" stroke="${SO}"/><text x="100" y="22" font-size="6" text-anchor="middle" fill="#fff" font-weight="800">小学</text><rect y="86" width="200" height="34" fill="#cfd4dc"/><path d="M0 86 H200" stroke="${SO}"/>`+bTree(14,86,1)+bTree(190,86,.9);
    case 'mall': return `<rect width="200" height="120" fill="#f6f0fb"/>`+[0,1,2].map(i=>bR(8+i*66,14,58,50,2,['#ffe3e3','#e2f0fe','#fff3c4'][i])+bR(8+i*66,14,58,10,2,['#f06a7a','#4a90e2','#f2b84b'][i])+bR(14+i*66,30,46,30,2,'#ffffffaa')).join('')+`<path d="M0 66 H200" stroke="#d9cfe6" stroke-width="4"/>`+floorTile(88,'#ece6f3','#ddd3ea');
    case 'beach': return skyG('gb','#a9dafb','#e3f4ff')+`<circle cx="162" cy="22" r="10" fill="#ffe08a" stroke="${SO}"/>`+bCloud(44,18)+`<rect y="58" width="200" height="24" fill="#5aaee8"/><path d="M0 64 q10 -3 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#bfe3fb" stroke-width="1.5" fill="none"/><path d="M0 80 Q30 74 60 80 T120 80 T200 78 V84 H0Z" fill="#c7e8fb"/><rect y="82" width="200" height="38" fill="#f3dfaf"/><path d="M0 82 H200" stroke="${SO}"/>`+[20,70,130,180].map(x=>`<circle cx="${x}" cy="${100+(x%3)*5}" r="1.4" fill="#e0c48a"/>`).join('');
    case 'night': return `<rect width="200" height="120" fill="#3b3f6b"/>`+bR(120,12,56,40,2,'#1f2a4d')+`<circle cx="160" cy="26" r="7" fill="#fff3c4"/><circle cx="163" cy="24" r="6" fill="#1f2a4d"/>`+[0,1,2,3,4].map(i=>`<circle cx="${128+i*10}" cy="${18+(i%2)*14}" r="1" fill="#fff"/>`).join('')+`<path d="M148 12 V52 M120 32 H176" stroke="#c9c3e6" stroke-width="2"/>`+bR(14,52,70,32,3,'#7a6fb3')+bR(14,46,70,10,4,'#9b8fd6')+`<ellipse cx="60" cy="40" rx="40" ry="30" fill="#ffe8a3" opacity=".14"/>`+floorWood(84,'#8d6f92','#7c6082');
    case 'fire': return skyG('gf','#2c2442','#5a3a4a')+bHdb(130,22,50,64,'#4a4f66','#2e3245',true)+bHdb(10,34,30,52,'#454a60','#2e3245',true)+`<rect y="86" width="200" height="34" fill="#4a4f5c"/><path d="M0 86 H200" stroke="${SO}"/>`;
    case 'field': return skyG('gfd','#b9e1fb','#e9f6ff')+bCloud(150,16,.9)+`<rect y="40" width="200" height="16" fill="#d9dee6"/>`+Array.from({length:24},(_,i)=>`<circle cx="${6+i*8.2}" cy="${46+(i%2)*4}" r="2.6" fill="${['#f2b84b','#e5484d','#4a90e2','#7cbf74'][i%4]}"/>`).join('')+`<rect y="56" width="200" height="64" fill="#8fd18a"/>`+[0,1,2,3,4].map(i=>`<rect x="${i*44}" y="56" width="22" height="64" fill="#86c981"/>`).join('')+`<path d="M0 56 H200" stroke="${SO}"/><path d="M100 56 V120" stroke="#fff" stroke-width="1.6" opacity=".8"/><ellipse cx="100" cy="92" rx="18" ry="8" fill="none" stroke="#fff" stroke-width="1.6" opacity=".8"/>`;
    case 'track': return skyG('gt','#b9e1fb','#e9f6ff')+bCloud(40,16,.9)+bTree(170,62,1)+bTree(186,62,.8)+`<rect y="62" width="200" height="16" fill="#8fd18a"/><rect y="78" width="200" height="42" fill="#d9775a"/>`+[0,1,2,3].map(i=>`<path d="M0 ${84+i*10} H200" stroke="#fff" stroke-width="1.4" opacity=".85"/>`).join('')+`<path d="M0 78 H200" stroke="${SO}"/>`;
    case 'library': return `<rect width="200" height="120" fill="#f6ecdc"/>`+[0,1,2,3].map(i=>bR(8+i*48,8,42,70,2,'#a77a55')+[0,1,2,3].map(r=>Array.from({length:6},(_,b)=>`<rect x="${11+i*48+b*6.4}" y="${12+r*16+(b%3)}" width="5" height="${13-(b%3)}" rx=".6" fill="${['#e5484d','#4a90e2','#f2b84b','#7cbf74','#a77fcc','#2bb3a3'][(b+r+i)%6]}"/>`).join('')+`<rect x="${10+i*48}" y="${26+r*16}" width="38" height="2" fill="#7f5638"/>`).join('')).join('')+floorWood(84,'#dfc39d','#d1b388');
    case 'corridor': return `<rect width="200" height="120" fill="#f3eee4"/>`+[0,1,2,3].map(i=>bR(10+i*50,14,30,34,2,'#bfe3fb')+bR(40+i*50,24,8,54,1,'#b07a52')).join('')+`<rect y="58" width="200" height="4" fill="#d9c7a8"/>`+bR(0,62,200,22,0,'#e8dfcf')+floorTile(84,'#d9d4ca','#c8c1b4');
    case 'elderly': return `<rect width="200" height="120" fill="#fdf3e4"/>`+bWindow(14,14,36,30)+bWindow(150,14,36,30)+`<path d="M70 14 Q100 30 130 14" stroke="#e5484d" stroke-width="2" fill="none"/>`+[78,92,106,120].map(x=>`<circle cx="${x}" cy="${20+Math.abs(100-x)/6}" r="3" fill="#f2b84b" stroke="${SO}"/>`).join('')+`<text x="100" y="44" font-size="9" text-anchor="middle" fill="#e5484d" font-weight="800">新年快乐</text>`+floorWood(84);
    case 'home': default: return `<rect width="200" height="120" fill="#fdf0e0"/>`+bWindow(132,12,46,36)+bR(20,16,34,26,2,'#fff')+`<rect x="24" y="20" width="26" height="18" fill="#f7c6d9"/><path d="M26 36 L34 28 L40 33 L44 29 L48 36" stroke="#e5484d" stroke-width="1.2" fill="none"/>`+bR(70,58,60,4,1,'#c9a27a')+`<path d="M78 62 V84 M122 62 V84" stroke="#a77a55" stroke-width="2"/>`+`<circle cx="186" cy="64" r="8" fill="#7cc884" stroke="${SO}"/><rect x="182" y="70" width="8" height="14" fill="#d9a066" stroke="${SO}"/>`+floorWood(84);
  }
}

const TITLE_SCENE=[[/玻璃/,'voiddeck'],[/图书馆/,'library'],[/地铁|巴士/,'mrt'],[/食堂/,'canteen'],[/公园|小猫/,'park'],[/海边|海滩/,'beach'],[/迷路/,'mall'],[/过马路|雨/,'street'],[/诚实/,'street'],[/火警/,'fire'],[/坚持/,'track'],[/球场|足球|篮球/,'field'],[/走廊/,'corridor'],[/老人院/,'elderly'],[/沉迷/,'home'],[/生日|新同学|课室/,'classroom'],[/网上|家务/,'home']];
function baseScene(title){ for(const [re,k] of TITLE_SCENE) if(re.test(title||'')) return k; return 'park'; }
function panelScene(title,em,t){
  const b=baseScene(title); em=em||''; t=t||'';
  if(/🚌/.test(em)) return 'street';
  if(/🏫/.test(em)&&/👩‍🏫|🧑‍🏫/.test(em)) return 'classroom';
  if(/🏫/.test(em)&&!['corridor','classroom'].includes(b)) return 'school';
  if(/🌙|🕛/.test(em)) return 'night';
  if(/周会|课室/.test(t)) return 'classroom';
  if(/回家|晚上/.test(t)&&!['fire','night'].includes(b)) return 'home';
  if(/车站/.test(t)) return 'mrt';
  if(/⚽/.test(em)&&/周末/.test(t)) return 'park';
  if(/第二天/.test(t)&&b==='field') return 'home';
  if(b==='voiddeck'&&/🧹/.test(em)) return 'voiddeck';
  return b;
}
function panelSVG(title,p,i){ const k=panelScene(title,p.em,p.t); return scene(k)+renderPanel(p.em,{scene:k,pe:k==='field'||k==='track',story:{lead:'boy'}}); }
window.ART={renderPanel,person,PR,miniFace,scene,panelScene,panelSVG,baseScene};
})();
