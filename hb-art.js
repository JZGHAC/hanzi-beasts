/* 字兽 Hanzi Beasts — artwork. Every beast is drawn in code from its character,
   element and evolution stage, so all 1,069 look different but belong together. */
(function(){
'use strict';
const O='#2d3142';
const PAL={
  '火':{b:['#ff7a3d','#ff5a5f','#ffa62b'],belly:'#ffe9c2',ink:'#c9300e',acc:'#ffd23f'},
  '水':{b:['#53b3f5','#4cc9c0','#7b8cff'],belly:'#e3f4ff',ink:'#1d6fb8',acc:'#bfe6ff'},
  '木':{b:['#5fc27a','#9bd34a','#3fb58f'],belly:'#eefbe3',ink:'#2c7a3f',acc:'#ffd23f'},
  '金':{b:['#f2c230','#b9c4d2','#e8a24a'],belly:'#fff8dc',ink:'#8a5a00',acc:'#ffffff'},
  '土':{b:['#c98b5a','#b49a72','#e0a070'],belly:'#f7ead8',ink:'#6b3d1e',acc:'#8bd18f'}
};
const EL_NAME={'火':'Fire','水':'Water','木':'Wood','金':'Metal','土':'Earth'};
// 五行相克: wood beats earth, earth beats water, water beats fire, fire beats metal, metal beats wood
const BEATS={'木':'土','土':'水','水':'火','火':'金','金':'木'};
function hash(s){ let h=2166136261; for(const ch of s){ h^=ch.codePointAt(0); h=Math.imul(h,16777619); } return h>>>0; }
const pick=(h,n,shift)=>((h>>>shift)%n);

const BODY={
  '火':'M100 26 C112 46 128 40 126 62 C146 54 152 78 146 90 C166 104 166 150 142 168 C124 182 76 182 58 168 C34 150 34 104 54 90 C48 78 54 54 74 62 C72 40 88 46 100 26Z',
  '水':'M100 22 C126 62 160 92 160 130 C160 164 134 182 100 182 C66 182 40 164 40 130 C40 92 74 62 100 22Z',
  '木':'M100 58 C140 58 162 88 162 124 C162 160 136 182 100 182 C64 182 38 160 38 124 C38 88 60 58 100 58Z',
  '金':'M100 40 L150 62 Q160 66 160 78 L160 140 Q160 176 100 184 Q40 176 40 140 L40 78 Q40 66 50 62Z',
  '土':'M62 82 C78 62 124 60 142 78 C164 92 172 128 160 156 C150 178 122 184 98 184 C70 184 44 176 38 152 C30 124 42 96 62 82Z'
};
function headDeco(el,v,p){
  // small element features that sit on the head (base stage)
  switch(el){
    case '火': return `<path d="M100 44 C106 58 116 58 114 72 C124 70 124 84 120 90 C112 84 88 84 80 90 C76 82 78 70 88 72 C86 60 96 58 100 44Z" fill="${p.acc}"/>`;
    case '水': return `<path d="M76 70 C70 84 64 98 64 112" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".55"/>`;
    case '木': return [`<path d="M100 60 C96 40 104 26 116 20 C120 36 112 52 100 60Z" fill="#7bd38c" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M100 60 C100 46 96 38 86 32" fill="none" stroke="${O}" stroke-width="3"/>`,
                       `<path d="M100 60 C92 44 76 40 66 44 C72 58 88 62 100 60Z M100 60 C108 44 124 40 134 44 C128 58 112 62 100 60Z" fill="#7bd38c" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`,
                       `<circle cx="100" cy="50" r="11" fill="#ff9ec4" stroke="${O}" stroke-width="4"/><circle cx="100" cy="50" r="4" fill="#ffd23f"/>`][v%3];
    case '金': return `<path d="M100 40 L100 22" stroke="${O}" stroke-width="5" stroke-linecap="round"/><path d="M92 26 L104 12 L100 22 L110 22 L96 36 L100 26 Z" fill="${p.acc==='#ffffff'?'#ffd23f':p.acc}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`;
    case '土': return `<path d="M120 76 L126 92 L116 102" fill="none" stroke="${O}" stroke-width="3" opacity=".45"/><circle cx="66" cy="102" r="6" fill="#000" opacity=".08"/><circle cx="140" cy="140" r="8" fill="#000" opacity=".08"/>${v%2?`<path d="M84 72 C80 60 86 52 94 50 C96 60 92 68 84 72Z" fill="#8bd18f" stroke="${O}" stroke-width="3"/>`:''}`;
  }
  return '';
}
function ears(kind,c){
  if(kind===0) return `<path d="M62 92 L46 56 L84 78Z M138 92 L154 56 L116 78Z" fill="${c}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>`;
  if(kind===1) return `<ellipse cx="54" cy="84" rx="12" ry="18" transform="rotate(-30 54 84)" fill="${c}" stroke="${O}" stroke-width="5"/><ellipse cx="146" cy="84" rx="12" ry="18" transform="rotate(30 146 84)" fill="${c}" stroke="${O}" stroke-width="5"/>`;
  if(kind===2) return `<path d="M80 70 Q72 46 60 40 M120 70 Q128 46 140 40" fill="none" stroke="${O}" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="40" r="7" fill="${c}" stroke="${O}" stroke-width="4"/><circle cx="140" cy="40" r="7" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  return '';
}
function eyes(kind,mood){
  if(mood==='sleep') return `<path d="M72 106 Q80 113 88 106 M112 106 Q120 113 128 106" fill="none" stroke="${O}" stroke-width="4.5" stroke-linecap="round"/>`;
  if(mood==='hurt') return `<path d="M72 98 l12 9 M84 98 l-12 9 M116 98 l12 9 M128 98 l-12 9" stroke="${O}" stroke-width="4.5" stroke-linecap="round"/>`;
  if(mood==='happy') return `<path d="M70 108 Q80 96 90 108 M110 108 Q120 96 130 108" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`;
  if(kind===1) return `<path d="M70 92 L90 98 M130 92 L110 98" stroke="${O}" stroke-width="4" stroke-linecap="round"/><ellipse cx="80" cy="106" rx="7" ry="8" fill="${O}"/><ellipse cx="120" cy="106" rx="7" ry="8" fill="${O}"/><circle cx="82" cy="103" r="2.6" fill="#fff"/><circle cx="122" cy="103" r="2.6" fill="#fff"/>`;
  if(kind===2) return `<circle cx="80" cy="104" r="12" fill="#fff" stroke="${O}" stroke-width="4"/><circle cx="120" cy="104" r="12" fill="#fff" stroke="${O}" stroke-width="4"/><circle cx="82" cy="106" r="6" fill="${O}"/><circle cx="122" cy="106" r="6" fill="${O}"/><circle cx="84" cy="103" r="2" fill="#fff"/><circle cx="124" cy="103" r="2" fill="#fff"/>`;
  return `<ellipse cx="80" cy="104" rx="8" ry="10" fill="${O}"/><ellipse cx="120" cy="104" rx="8" ry="10" fill="${O}"/><circle cx="83" cy="100" r="3" fill="#fff"/><circle cx="123" cy="100" r="3" fill="#fff"/>`;
}
function mouth(kind,mood){
  if(mood==='sleep') return `<ellipse cx="100" cy="124" rx="4" ry="3" fill="${O}"/>`;
  if(mood==='hurt') return `<path d="M90 128 Q100 120 110 128" fill="none" stroke="${O}" stroke-width="4" stroke-linecap="round"/>`;
  if(mood==='happy'||kind===2) return `<path d="M88 120 Q100 136 112 120 Z" fill="#fff" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/><path d="M94 127 Q100 131 106 127" fill="#ff8a8a"/>`;
  if(kind===1) return `<path d="M88 120 Q100 130 112 120" fill="none" stroke="${O}" stroke-width="4" stroke-linecap="round"/><path d="M92 121 L95 127 L98 122Z M102 122 L105 127 L108 121Z" fill="#fff" stroke="${O}" stroke-width="1.5"/>`;
  return `<path d="M90 120 Q100 129 110 120" fill="none" stroke="${O}" stroke-width="4" stroke-linecap="round"/>`;
}
function stageDeco(el,st,p,col){
  if(st<1) return {back:'',front:''};
  let back='',front='';
  // stage 1: crest / horns
  const horns={'火':`<path d="M76 70 L62 38 L90 60Z M124 70 L138 38 L110 60Z" fill="#fff3c4" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`,
    '水':`<path d="M100 22 C92 10 84 10 78 14 C88 16 92 22 94 30Z M100 22 C108 10 116 10 122 14 C112 16 108 22 106 30Z" fill="#bfe6ff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`,
    '木':`<path d="M70 70 C56 54 56 38 64 26 C74 40 78 56 74 68Z M130 70 C144 54 144 38 136 26 C126 40 122 56 126 68Z" fill="#a7e08a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`,
    '金':`<path d="M60 66 L44 40 L70 56Z M140 66 L156 40 L130 56Z" fill="#e9eef4" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`,
    '土':`<path d="M70 78 L58 50 L84 68Z M130 78 L142 50 L116 68Z" fill="#e8d3b0" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`}[el];
  front+=horns;
  if(st>=2){
    back+=`<circle cx="100" cy="112" r="92" fill="${p.acc}" opacity=".22"/>`;
    back+=`<path d="M48 120 C14 96 8 64 18 44 C34 62 46 78 56 98Z M152 120 C186 96 192 64 182 44 C166 62 154 78 144 98Z" fill="${col}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M28 62 C36 76 44 88 52 100 M172 62 C164 76 156 88 148 100" stroke="${O}" stroke-width="3" fill="none" opacity=".5"/>`;
    front+=`<path d="M78 34 L86 18 L94 30 L100 12 L106 30 L114 18 L122 34Z" fill="#ffd23f" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>`;
  }
  return {back,front};
}
function beastSVG(ch,el,st,opt){
  opt=opt||{}; el=PAL[el]?el:'火'; const p=PAL[el]; const h=hash(ch+el);
  const look=(!opt.sil&&opt.look!==false&&window.HB_LOOK)?window.HB_LOOK(ch):null;
  let paintDefs='',paintStars=false, col=p.b[pick(h,3,0)];
  if(look&&look.paint&&window.HB_PAINT){ const pp=window.HB_PAINT(look.paint,'pt'+Math.random().toString(36).slice(2,8)); if(pp){ col=pp.fill; paintDefs=pp.defs||''; paintStars=pp.stars; } }
  const eyeK=pick(h,3,3), mouthK=pick(h,3,6), earK=pick(h,4,9), deco=pick(h,3,12), spots=pick(h,3,15);
  const mood=opt.mood||'';
  const sd=stageDeco(el,st||0,p,col);
  const sil=!!opt.sil;
  let s='';
  s+=`<ellipse cx="100" cy="188" rx="${54+(st||0)*6}" ry="9" fill="rgba(0,0,0,.16)"/>`;
  s+=sd.back;
  s+=`<g class="bdy">`;
  if(el!=='火'&&el!=='水') s+=ears(earK,col);
  s+=`<path d="${BODY[el]}" fill="${col}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>`;
  if(spots===1) s+=`<circle cx="62" cy="134" r="7" fill="#fff" opacity=".35"/><circle cx="142" cy="120" r="9" fill="#fff" opacity=".35"/><circle cx="136" cy="150" r="5" fill="#fff" opacity=".35"/>`;
  if(spots===2) s+=`<path d="M48 120 Q56 116 60 124 M146 112 Q152 116 150 124" stroke="${O}" stroke-width="3" fill="none" opacity=".35"/>`;
  s+=headDeco(el,deco,p);
  // arms and feet
  s+=`<path d="M50 140 Q36 136 34 120" fill="none" stroke="${O}" stroke-width="12" stroke-linecap="round"/><path d="M50 140 Q36 136 34 120" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round"/>`;
  s+=`<path d="M150 140 Q164 136 166 120" fill="none" stroke="${O}" stroke-width="12" stroke-linecap="round"/><path d="M150 140 Q164 136 166 120" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round"/>`;
  s+=`<ellipse cx="78" cy="182" rx="15" ry="8" fill="${col}" stroke="${O}" stroke-width="4"/><ellipse cx="122" cy="182" rx="15" ry="8" fill="${col}" stroke="${O}" stroke-width="4"/>`;
  // belly with the character
  const L=[...ch].length, bw=L>=4?52:L>1?44:34, fs=L>=4?22:L>1?30:40;
  s+=`<ellipse cx="100" cy="150" rx="${bw}" ry="27" fill="${p.belly}" stroke="${O}" stroke-width="4"/>`;
  s+=`<text x="100" y="${L>=4?158:L>1?162:165}" text-anchor="middle" font-size="${fs}" font-family="ZCOOL KuaiLe,Noto Sans SC,PingFang SC,sans-serif" fill="${p.ink}">${sil||opt.hide?'?':ch}</text>`;
  s+=eyes(eyeK,mood)+mouth(mouthK,mood);
  if(mood!=='hurt') s+=`<ellipse cx="64" cy="118" rx="7" ry="4" fill="#ff9e9e" opacity=".75"/><ellipse cx="136" cy="118" rx="7" ry="4" fill="#ff9e9e" opacity=".75"/>`;
  s+=sd.front;
  if(paintStars) s+=[[60,100],[140,96],[120,170],[78,168],[150,140]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#fff" opacity=".9"/>`).join('');
  if(look&&look.hat&&window.HB_HATSVG) s+=window.HB_HATSVG(look.hat,el,st||0);
  s+=`</g>`;
  if(opt.shiny) s=`<circle cx="100" cy="110" r="96" fill="#ffe27a" opacity=".35"/>`+s+[[30,40,9],[172,70,7],[160,20,6],[24,120,6],[180,150,8]].map(([x,y,r])=>`<path d="M${x} ${y-r} Q${x+r*.25} ${y-r*.25} ${x+r} ${y} Q${x+r*.25} ${y+r*.25} ${x} ${y+r} Q${x-r*.25} ${y+r*.25} ${x-r} ${y} Q${x-r*.25} ${y-r*.25} ${x} ${y-r}Z" fill="#ffd23f" stroke="#2d3142" stroke-width="1.5"/>`).join('');
  if(mood==='sleep') s+=`<text x="150" y="60" font-size="26" font-weight="800" fill="#7b8cff" font-family="Baloo 2,sans-serif">z</text><text x="166" y="40" font-size="34" font-weight="800" fill="#7b8cff" font-family="Baloo 2,sans-serif">Z</text>`;
  const sc=1+(st||0)*0.06;
  const filt=sil?`filter="url(#silF)"`:'';
  return `<svg viewBox="-10 -16 220 216" class="beast ${mood}" xmlns="http://www.w3.org/2000/svg">${paintDefs?`<defs>${paintDefs}</defs>`:''}${sil?`<defs><filter id="silF"><feColorMatrix type="matrix" values="0 0 0 0 0.18  0 0 0 0 0.19  0 0 0 0 0.26  0 0 0 1 0"/></filter></defs>`:''}<g ${filt} transform="translate(100 190) scale(${sc}) translate(-100 -190)">${s}</g></svg>`;
}
function elemBadge(el){ const p=PAL[el]||PAL['火']; return `<span class="elb" style="background:${p.ink}">${el} ${EL_NAME[el]||''}</span>`; }

/* region scenes, 400x160 */
const REGIONS=[
  {g:1,zh:'草原',en:'Sunny Grasslands',sky:['#bfe7ff','#e6f6ff'],ground:'#8fd18a'},
  {g:2,zh:'河谷',en:'River Valley',sky:['#c6ecff','#eaf8ff'],ground:'#7cc46e'},
  {g:3,zh:'森林',en:'Whispering Forest',sky:['#d4f0d0','#eef9e8'],ground:'#5fae55'},
  {g:4,zh:'山区',en:'Thunder Peaks',sky:['#c9d3f5','#e9edfb'],ground:'#9aa58c'},
  {g:5,zh:'沙漠',en:'Sunset Desert',sky:['#ffd9b0','#fff1de'],ground:'#f0c983'},
  {g:6,zh:'天空城',en:'Sky City',sky:['#c8c1ff','#efeaff'],ground:'#ffffff'}
];
function cloud(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 6 Q-24 -6 -12 -7 Q-9 -19 4 -16 Q14 -23 20 -10 Q31 -9 28 6Z" fill="#fff" stroke="rgba(45,49,66,.35)" stroke-width="1.5"/></g>`; }
function sceneSVG(g){
  const R=REGIONS[g-1]||REGIONS[0]; const id='sg'+g;
  let s=`<defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${R.sky[0]}"/><stop offset="1" stop-color="${R.sky[1]}"/></linearGradient></defs><rect width="400" height="160" fill="url(#${id})"/>`;
  const L='stroke="rgba(45,49,66,.35)" stroke-width="1.5"';
  if(g===1) s+=`<circle cx="340" cy="34" r="18" fill="#ffe27a" ${L}/>`+cloud(70,30,1)+cloud(220,22,.8)+`<path d="M0 104 Q100 70 200 100 T400 92 V160 H0Z" fill="#a8dd9c" ${L}/><rect y="118" width="400" height="42" fill="${R.ground}"/>`+[30,90,150,260,330,380].map(x=>`<path d="M${x} 126 l5 -14 l5 14 l5 -10 l5 10" fill="#6cbf66"/>`).join('');
  if(g===2) s+=cloud(300,26,1)+`<path d="M0 96 Q80 76 160 92 T400 84 V160 H0Z" fill="#9fd88c" ${L}/><path d="M120 160 Q160 120 240 112 Q300 106 400 110 V126 Q300 122 250 128 Q190 136 170 160Z" fill="#53b3f5" ${L}/><path d="M220 120 q8 -3 16 0 M300 116 q8 -3 16 0" stroke="#fff" stroke-width="2" fill="none"/>`;
  if(g===3) s+=[20,80,140,200,260,320,380].map((x,i)=>`<rect x="${x-4}" y="60" width="8" height="70" fill="#8a5a3c"/><circle cx="${x}" cy="${56+(i%2)*8}" r="${26+(i%3)*4}" fill="${i%2?'#4fa863':'#5fbf72'}" ${L}/>`).join('')+`<rect y="122" width="400" height="38" fill="${R.ground}"/>`;
  if(g===4) s+=`<path d="M0 120 L70 40 L120 96 L180 20 L250 104 L310 46 L400 112 V160 H0Z" fill="#b7bfd6" ${L}/><path d="M180 20 L196 40 L172 44Z M70 40 L82 54 L60 56Z" fill="#fff"/><path d="M300 10 L290 34 L302 34 L292 56" fill="none" stroke="#ffd23f" stroke-width="4" stroke-linejoin="round"/><rect y="124" width="400" height="36" fill="${R.ground}"/>`;
  if(g===5) s+=`<circle cx="320" cy="50" r="26" fill="#ff9b54" ${L}/><path d="M0 112 Q90 84 180 108 T400 98 V160 H0Z" fill="#f6d79a" ${L}/><rect y="128" width="400" height="32" fill="${R.ground}"/><path d="M70 128 V100 M70 112 h-10 v-10 M70 106 h10 v-8" stroke="#3fae6a" stroke-width="7" stroke-linecap="round" fill="none"/>`;
  if(g===6) s+=cloud(60,40,1.4)+cloud(330,30,1.2)+cloud(200,120,2)+`<g transform="translate(200 30)"><rect x="-40" y="20" width="80" height="50" fill="#fff" ${L}/><rect x="-52" y="0" width="22" height="70" fill="#fff" ${L}/><rect x="30" y="0" width="22" height="70" fill="#fff" ${L}/><path d="M-56 0 L-41 -16 L-26 0Z M26 0 L41 -16 L56 0Z" fill="#a78bfa" ${L}/><rect x="-8" y="44" width="16" height="26" rx="8" fill="#a78bfa"/></g>`;
  return `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" class="scene">${s}</svg>`;
}
function trainerSVG(g){
  const shirts=['#e5484d','#3b82f6','#2fa36b','#7a4cc2','#f2a93b','#14b8a6'];
  const c=shirts[(g-1)%6];
  return `<svg viewBox="0 0 120 140"><path d="M20 140 C20 108 38 98 60 98 C82 98 100 108 100 140Z" fill="${c}" stroke="${O}" stroke-width="4"/><circle cx="60" cy="62" r="32" fill="#f3c9a5" stroke="${O}" stroke-width="4"/><path d="M28 58 C26 22 94 22 92 58 L86 44 L72 50 L60 38 L48 50 L34 44Z" fill="#2a2323" stroke="${O}" stroke-width="2"/><path d="M24 44 Q60 18 96 44 L96 36 Q60 8 24 36Z" fill="${c}" stroke="${O}" stroke-width="3"/><path d="M44 62 l8 3 M76 62 l-8 3" stroke="${O}" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="70" r="3.6" fill="${O}"/><circle cx="70" cy="70" r="3.6" fill="${O}"/><path d="M50 84 Q60 90 70 84" fill="none" stroke="${O}" stroke-width="3.5" stroke-linecap="round"/></svg>`;
}
window.HBART={beastSVG,sceneSVG,trainerSVG,elemBadge,REGIONS,PAL,EL_NAME,BEATS,hash};

function npcSVG(k){
  const P=[{s:'#f3c9a5',h:'#d5d8de',c:'#8a5a3c',x:'beard'},{s:'#eec29b',h:'#2a2323',c:'#2f8fe0',x:'hat'},{s:'#f6d3b3',h:'#2a2323',c:'#2fa36b',x:'glasses'},{s:'#dcaa80',h:'#2a2323',c:'#e5484d',x:'cap'},{s:'#f1c6a0',h:'#5a3a2a',c:'#f2a93b',x:'scarf'},{s:'#f6d3b3',h:'#7a4cc2',c:'#a78bfa',x:'crown'}][k%6];
  let x='';
  if(P.x==='beard') x=`<path d="M40 74 Q60 104 80 74 Q70 86 60 86 Q50 86 40 74Z" fill="#e9ecf0" stroke="${O}" stroke-width="2.5"/>`;
  if(P.x==='hat') x=`<path d="M18 40 Q60 14 102 40 Q60 30 18 40Z" fill="#e8c67a" stroke="${O}" stroke-width="3"/><path d="M40 36 Q60 4 80 36Z" fill="#e8c67a" stroke="${O}" stroke-width="3"/>`;
  if(P.x==='glasses') x=`<circle cx="49" cy="62" r="8" fill="none" stroke="${O}" stroke-width="3"/><circle cx="71" cy="62" r="8" fill="none" stroke="${O}" stroke-width="3"/><path d="M57 62 h6" stroke="${O}" stroke-width="3"/>`;
  if(P.x==='cap') x=`<path d="M28 44 Q60 14 92 44 Z" fill="${P.c}" stroke="${O}" stroke-width="3"/><path d="M80 42 L106 46 L90 50Z" fill="${P.c}" stroke="${O}" stroke-width="3"/>`;
  if(P.x==='scarf') x=`<circle cx="28" cy="62" r="9" fill="${P.h}" stroke="${O}" stroke-width="2"/><circle cx="92" cy="62" r="9" fill="${P.h}" stroke="${O}" stroke-width="2"/><rect x="24" y="50" width="8" height="6" rx="2" fill="#e5484d"/><rect x="88" y="50" width="8" height="6" rx="2" fill="#e5484d"/>`+`<path d="M34 92 Q60 104 86 92 L84 100 Q60 112 36 100Z" fill="#e5484d" stroke="${O}" stroke-width="3"/>`;
  if(P.x==='crown') x=`<path d="M38 34 L44 16 L54 28 L60 12 L66 28 L76 16 L82 34Z" fill="#ffd23f" stroke="${O}" stroke-width="3"/>`;
  return `<svg viewBox="0 0 120 130"><path d="M18 130 C18 102 36 94 60 94 C84 94 102 102 102 130Z" fill="${P.c}" stroke="${O}" stroke-width="3.5"/><circle cx="60" cy="62" r="30" fill="${P.s}" stroke="${O}" stroke-width="3.5"/><path d="M30 56 C28 22 92 22 90 56 C80 40 40 40 30 56Z" fill="${P.h}" stroke="${O}" stroke-width="2"/><circle cx="49" cy="63" r="3.6" fill="${O}"/><circle cx="71" cy="63" r="3.6" fill="${O}"/><path d="M52 76 Q60 82 68 76" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round"/><ellipse cx="42" cy="72" rx="5" ry="3" fill="#ff9e9e" opacity=".7"/><ellipse cx="78" cy="72" rx="5" ry="3" fill="#ff9e9e" opacity=".7"/>${x}</svg>`;
}
function inkSVG(mood){
  return `<svg viewBox="0 0 200 200"><ellipse cx="100" cy="188" rx="60" ry="8" fill="rgba(0,0,0,.2)"/><path d="M40 180 C30 150 30 110 46 84 C58 54 82 30 100 30 C118 30 142 54 154 84 C170 110 170 150 160 180 C150 172 142 186 132 176 C122 188 112 174 100 184 C88 174 78 188 68 176 C58 186 50 172 40 180Z" fill="#2a2440" stroke="#14112a" stroke-width="5" stroke-linejoin="round"/><path d="M60 60 C50 40 54 24 64 18 C66 34 72 44 74 50Z M140 60 C150 40 146 24 136 18 C134 34 128 44 126 50Z" fill="#2a2440" stroke="#14112a" stroke-width="4"/>${mood==='flee'?`<path d="M70 96 q10 8 20 0 M110 96 q10 8 20 0" stroke="#ffd23f" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="100" cy="132" rx="10" ry="12" fill="#14112a"/>`:`<path d="M66 90 L92 100 L68 106Z M134 90 L108 100 L132 106Z" fill="#ffd23f"/><path d="M78 128 Q100 116 122 128 Q100 138 78 128Z" fill="#14112a" stroke="#ffd23f" stroke-width="2"/>`}<circle cx="30" cy="150" r="7" fill="#2a2440"/><circle cx="176" cy="130" r="5" fill="#2a2440"/><circle cx="20" cy="120" r="4" fill="#2a2440"/></svg>`;
}
function townSVG(g,p){
  // p = 0..1 restored. Colour comes back as quests are done.
  const R=REGIONS[g-1]||REGIONS[0]; const blobs=[[60,60,22],[150,50,26],[250,74,30],[330,48,22],[110,110,26],[300,118,30],[200,30,18]];
  const roofs=['#e5484d','#3b82f6','#f2a93b','#2fa36b','#a855f7'];
  let s=`<rect width="400" height="160" fill="${R.sky[0]}"/><rect y="112" width="400" height="48" fill="${R.ground==='#ffffff'?'#e9e4ff':R.ground}"/>`;
  [30,110,190,270,340].forEach((x,i)=>{const h=40+(i%3)*12;s+=`<rect x="${x}" y="${112-h}" width="46" height="${h}" fill="#fff6e6" stroke="#2d3142" stroke-width="2"/><path d="M${x-6} ${112-h} L${x+23} ${92-h} L${x+52} ${112-h}Z" fill="${roofs[i]}" stroke="#2d3142" stroke-width="2"/><rect x="${x+8}" y="${122-h}" width="10" height="10" fill="#9ad0f5"/><rect x="${x+28}" y="${122-h}" width="10" height="10" fill="#9ad0f5"/><rect x="${x+17}" y="${96}" width="12" height="16" fill="#b07a52"/>`;});
  s+=`<rect x="176" y="118" width="48" height="28" rx="3" fill="#fff" stroke="#2d3142" stroke-width="2"/><path d="M182 126 h36 M182 132 h30 M182 138 h24" stroke="#9aa3ad" stroke-width="2"/><path d="M200 146 v12" stroke="#2d3142" stroke-width="2"/>`;
  const ink=blobs.map(([x,y,r],i)=>`<g opacity="${Math.max(0,1-p*1.15-(i%3)*0.05)}"><circle cx="${x}" cy="${y}" r="${r}" fill="#2a2440"/><circle cx="${x+r*0.8}" cy="${y+r*0.5}" r="${r*0.35}" fill="#2a2440"/><circle cx="${x-r*0.7}" cy="${y+r*0.7}" r="${r*0.25}" fill="#2a2440"/></g>`).join('');
  return `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" class="scene"><g style="filter:grayscale(${(1-p).toFixed(2)})">${s}</g>${ink}</svg>`;
}
function eggSVG(crack){return `<svg viewBox="0 0 200 200"><ellipse cx="100" cy="186" rx="44" ry="8" fill="rgba(0,0,0,.16)"/><path d="M100 24 C140 24 160 92 160 124 C160 160 134 184 100 184 C66 184 40 160 40 124 C40 92 60 24 100 24Z" fill="#fff8e1" stroke="${O}" stroke-width="5"/><circle cx="76" cy="90" r="10" fill="#ffc83d"/><circle cx="124" cy="120" r="14" fill="#7cc4f2"/><circle cx="90" cy="148" r="9" fill="#ff8fab"/><circle cx="128" cy="72" r="7" fill="#9be08f"/>${crack?`<path d="M56 110 L74 98 L86 116 L102 96 L116 114 L132 100 L146 112" fill="none" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`:''}</svg>`}
window.HBART=Object.assign(window.HBART,{npcSVG,inkSVG,townSVG,eggSVG});

})();
