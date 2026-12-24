/* 字兽 story places: one original scene for each act. Colour and signs return as the act is completed (p = 0..1). */
(function(){
'use strict';
const A=window.HBART; if(!A) return;
const O='#2d3142', S=`stroke="${O}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
const r=(x,y,w,h,f,c,n)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${c||0}" fill="${f}" ${n?'':S}/>`;
const p=(d,f,x)=>`<path d="${d}" fill="${f||'none'}" ${x||S}/>`;
const c=(x,y,q,f,n)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${n?'':S}/>`;
const line=(d,w,f)=>`<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round"/>`;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const cloud=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="#fff" opacity=".9"><circle cx="0" cy="0" r="12"/><circle cx="16" cy="-6" r="15"/><circle cx="34" cy="0" r="12"/><rect x="0" y="0" width="34" height="12"/></g>`;
const palm=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${line('M0 0 Q6 -30 2 -58',8,O)}${line('M0 0 Q6 -30 2 -58',4.5,'#b07a52')}${p('M2 -58 C-14 -74 -32 -66 -38 -50 C-24 -56 -12 -56 2 -58 C-8 -84 10 -92 24 -88 C16 -78 10 -70 2 -58 C18 -76 38 -66 42 -48 C28 -56 16 -58 2 -58Z','#4fb06a')}</g>`;
const tree=(x,y,k,f)=>`<g transform="translate(${x} ${y}) scale(${k})">${r(-4,-30,8,30,'#a8713f')}${c(0,-46,22,f||'#5fbf72')}</g>`;
const bg=(sky,ground,y)=>r(0,0,400,160,sky,0,1)+r(0,y||116,400,60,ground,0,1);
/* zh: sign text fades in when its words have been rescued */
const sign=(x,y,w,h,t,f,ink,q)=>r(x,y,w,h,f,3)+`<text x="${x+w/2}" y="${y+h*.77}" text-anchor="middle" font-size="${h*.72}" font-family="ZCOOL KuaiLe,Noto Sans SC,PingFang SC,sans-serif" fill="${ink}" opacity="${q}">${t}</text>`;
const PLACE=[
 // 0 school
 q=>bg('#cfeeff','#9ed88a')+cloud(40,30,1)+cloud(300,24,.9)+r(58,46,284,72,'#fff3dc')+r(166,24,68,94,'#ffd9a0')+p('M160 26 L200 6 L240 26Z','#e5695a')
   +c(200,40,10,'#fff')+line('M200 40 V34 M200 40 h4',2,O)+rep(4,i=>r(70+i*23,56,16,14,'#9ad0f5')+r(70+i*23,86,16,14,'#9ad0f5')+r(246+i*23,56,16,14,'#9ad0f5')+r(246+i*23,86,16,14,'#9ad0f5'))
   +r(188,84,24,34,'#8a5a3c')+sign(170,56,60,18,'学校','#fff','#b3261e',q)+line('M32 122 V30',4,O)+p('M33 30 h30 v18 h-30Z','#ff7d6b')+p('M0 140 Q200 122 400 140 V160 H0Z','#e8c9a0',`stroke="none"`)+tree(24,128,.7)+tree(376,128,.8,'#4fa863'),
 // 1 HDB estate
 q=>bg('#d9f1ff','#a9dc93')+cloud(180,22,.9)+[[10,18,92,'#ffe0c2','#ff9c7a'],[112,34,80,'#e3f0d2','#7cc46e'],[286,12,104,'#dbe6ff','#7b9bea']].map(([x,y,w,f,b],k)=>r(x,y,w,102-y,f)+rep(Math.floor((92-y)/14),i=>r(x,y+8+i*14,w,5,b,0,1)+rep(Math.floor(w/16),j=>r(x+6+j*16,y+14+i*14,7,6,'#6fa8d8',0,1)))+rep(4,j=>r(x+4+j*(w-14)/3,102,6,18,f))+`<text x="${x+w/2}" y="${y+7}" text-anchor="middle" font-size="0">${k}</text>`).join('')
   +r(212,96,8,34,'#ffb52e')+r(252,84,8,46,'#ffb52e')+p('M206 96 L216 80 L226 96Z','#e5484d')+p('M260 92 Q276 104 280 130','none',`fill="none" stroke="#e5484d" stroke-width="7" stroke-linecap="round"`)+line('M220 104 H252 M220 114 H252',3,O)+sign(120,104,40,16,'邻居','#fff','#1d6fb8',q)+tree(204,130,.5)+tree(394,136,.7),
 // 2 hawker centre
 q=>bg('#ffe9cc','#e2b98c',112)+p('M0 34 L200 4 L400 34 V46 H0Z','#c65f4a')+line('M100 40 v12 M300 40 v12',3,O)+p('M76 56 Q100 48 124 56 Q100 60 76 56Z M276 56 Q300 48 324 56 Q300 60 276 56Z','#fff')
   +[['鸡饭','#ff7a5a'],['面','#ffc83d'],['沙爹','#5fbf72'],['果汁','#7b8cff']].map(([t,f],i)=>{const x=14+i*95;return r(x,64,86,50,'#fff6e6')+sign(x+6,62,74,18,t,f,'#fff',q)+r(x,98,86,18,f)+c(x+20,92,5,'#ffb52e')+c(x+34,92,5,'#e5695a')+r(x+52,84,20,14,'#dfe7ef')}).join('')
   +[70,200,330].map(x=>r(x-3,130,6,22,'#5b6283')+`<ellipse cx="${x}" cy="130" rx="34" ry="7" fill="#ffb52e" ${S}/>`+r(x-52,142,14,5,'#e5484d')+r(x+38,142,14,5,'#e5484d')+p(`M${x-9} 124 h18 q-2 8 -9 8 q-7 0 -9 -8Z`,'#fff')).join(''),
 // 3 botanic gardens
 q=>bg('#d8f5dc','#8fd18a')+[20,64,336,384].map((x,i)=>tree(x,120,1.25+(i%2)*.2,i%2?'#4fa863':'#5fbf72')).join('')+tree(110,118,.9,'#7bcf7f')+tree(292,118,.9,'#7bcf7f')
   +p('M146 62 L200 34 L254 62Z','#fff')+p('M156 62 h88 v6 h-88Z','#e9eef4')+[162,186,210,234].map(x=>r(x,68,5,44,'#fff')).join('')+r(152,112,96,8,'#e9eef4')+c(200,32,4,'#ffd23f')
   +`<ellipse cx="200" cy="146" rx="92" ry="11" fill="#7cc4f2" ${S}/>`+p('M150 146 q8 -8 16 0Z M226 148 q8 -8 16 0Z','#5fbf72')+[36,60,84,316,340,364].map((x,i)=>line(`M${x} 146 v-14`,3,'#3aa860')+[0,72,144,216,288].map(a=>`<ellipse cx="${x}" cy="124" rx="3" ry="6" fill="${i%2?'#c084fc':'#ff8fc4'}" transform="rotate(${a} ${x} 129)"/>`).join('')+c(x,129,2.4,'#ffd23f',1)).join('')+sign(100,118,34,16,'花','#fff8e1','#2c7a3f',q),
 // 4 Chinatown
 q=>bg('#ffd9c9','#d9b48f')+[['#ff9c8a','茶'],['#7cc4b0','药'],['#ffd27a','书'],['#9ab4f0','糖'],['#f0a6c8','衣']].map(([f,t],i)=>{const x=6+i*78;return r(x,40,76,76,f)+p(`M${x-4} 42 L${x+8} 26 H${x+68} L${x+80} 42Z`,'#b5482f')+rep(3,j=>r(x+8+j*22,50,16,24,'#fff')+line(`M${x+16+j*22} 52 v20`,1.6,O))+sign(x+24,78,28,16,t,'#8a1f1f','#ffd23f',q)+r(x+6,96,64,20,'#6b3d1e')+r(x+30,98,16,18,'#ffe9b0')}).join('')
   +p('M0 14 Q100 34 200 14 T400 14')+[30,80,130,180,230,280,330,380].map((x,i)=>{const y=22+(i%2)*6;return line(`M${x} ${y-4} v5`,2,O)+`<ellipse cx="${x}" cy="${y+8}" rx="10" ry="8" fill="#e5333d" ${S}/>`+r(x-4,y-2,8,3,'#ffd23f',0,1)+line(`M${x} ${y+16} v7`,2,'#ffd23f')}).join(''),
 // 5 Sentosa beach
 q=>r(0,0,400,160,'#c4efff',0,1)+c(340,34,18,'#ffe27a')+cloud(60,28,1)+r(0,70,400,50,'#53b8ee',0,1)+p('M0 74 Q25 66 50 74 T100 74 T150 74 T200 74 T250 74 T300 74 T350 74 T400 74 V80 H0Z','#8fd8fa','stroke="none"')+p('M236 72 Q270 44 306 58 Q330 50 348 72Z','#5fbf72')
   +p('M0 112 Q120 92 220 108 T400 102 V160 H0Z','#ffe6ae')+line('M0 18 L400 44',2,O)+[120,250].map((x,i)=>line(`M${x} ${26+x*.012*4} v10`,2,O)+r(x-13,34+i*8,26,18,i?'#ffc83d':'#ff7d6b',5)+r(x-8,38+i*8,16,7,'#d9f1ff',2)).join('')
   +palm(36,128,1.05)+palm(372,132,1.1)+line('M112 140 V104',4,O)+p('M82 108 Q112 78 142 108 Q132 102 122 108 Q112 102 102 108 Q92 102 82 108Z','#ff5a5f')+p('M250 140 l6 -20 h26 l6 20Z','#f2cf8a')+p('M256 120 v-8 h6 v8 M276 120 v-8 h6 v8 M264 120 v-14 h10 v14','#f2cf8a')+c(176,136,9,'#fff')+p('M176 127 Q184 136 176 145','#ff5a5f')+sign(300,122,40,18,'海滩','#fff','#1d6fb8',q),
 // 6 Marina Bay
 q=>r(0,0,400,160,'#ffd8e2',0,1)+r(0,0,400,60,'#cbd8ff',0,1)+cloud(330,26,.8)+[[8,46,30],[42,28,26],[72,54,30],[322,40,28],[354,24,30],[386,50,20]].map(([x,y,w],i)=>r(x,y,w,112-y,['#8fa8e8','#a9b9f0','#7fa0d8'][i%3])+rep(4,j=>r(x+5,y+8+j*13,w-10,5,'#fff3b0',0,1))).join('')
   +c(136,76,30,'none')+c(136,76,3,'#fff')+rep(8,i=>{const a=i*Math.PI/4,x=(136+Math.cos(a)*30).toFixed(1),y=(76+Math.sin(a)*30).toFixed(1);return line(`M136 76 L${x} ${y}`,1.5,O)+c(x,y,4.5,'#ff7d6b')})+line('M136 78 L124 112 M136 78 L148 112',4,O)
   +[196,232,268].map(x=>p(`M${x} 112 L${x+5} 42 H${x+23} L${x+28} 112Z`,'#e9eef4')+rep(5,j=>line(`M${x+7} ${54+j*12} h14`,2,'#8fa8e8'))).join('')+p('M184 42 Q250 22 316 34 L306 44 H192Z','#fff')+r(0,112,400,48,'#4fa3dc',0,1)+rep(9,i=>line(`M${20+i*44} ${126+(i%3)*10} h18`,2.5,'#bfe6ff'))
   +p('M84 134 h54 q-4 14 -14 14 h-28 q-8 0 -12 -14Z','#a8713f')+r(94,122,32,12,'#ffb52e',3)+sign(152,120,48,18,'滨海湾','#fff','#6d3bb0',q),
 // 7 Ink castle
 q=>{const k=q>.5;return r(0,0,400,160,k?'#bcd4ff':'#4b4470',0,1)+c(330,36,18,k?'#ffe27a':'#d8cff5')+p('M0 110 Q90 84 200 108 T400 100 V160 H0Z',k?'#8fd18a':'#3a3358')+[96,264].map(x=>r(x,46,40,76,k?'#d9ccf5':'#6d6299')+p(`M${x-6} 48 L${x+20} 14 L${x+46} 48Z`,k?'#7a4cc2':'#2a2440')+r(x+13,62,14,20,'#ffd97a',7)).join('')+r(136,58,128,64,k?'#e8def9':'#7d72aa')+p('M136 58 v-12 h16 v8 h16 v-8 h16 v8 h32 v-8 h16 v8 h16 v-8 h16 v12Z',k?'#e8def9':'#7d72aa')+p('M176 122 V94 Q200 70 224 94 V122Z',k?'#a8713f':'#2a2440')
   +line('M200 46 V12',3,O)+p('M200 12 L228 20 L200 28Z',k?'#ff5a5f':'#2a2440')+p('M150 160 Q170 132 184 122 H216 Q230 132 250 160Z',k?'#f2dcae':'#5a5184')+sign(172,60,56,18,'墨宫',k?'#fff':'#2a2440',k?'#7a4cc2':'#fff',1)+(k?tree(40,140,.8)+tree(362,140,.9):p('M30 140 L38 100 L24 84 M38 100 L52 82 M364 142 L356 98 L370 80 M356 98 L342 84','none',`stroke="#1d1833" stroke-width="5" stroke-linecap="round"`));}
];
function placeSVG(a,pr){
  pr=Math.max(0,Math.min(1,pr||0)); const f=PLACE[a]||PLACE[0], done=pr>=1;
  const s=f(a===7?(done?1:0):done?1:(pr*.9).toFixed(2));
  const blobs=[[60,56,20],[150,40,22],[250,60,26],[334,44,20],[104,104,22],[300,108,26],[200,30,16]], total=blobs.length, left=Math.round(total*(1-pr));
  const ink=blobs.slice(0,left).map(([x,y,q])=>`<g fill="#2a2440"><circle cx="${x}" cy="${y}" r="${q}"/><circle cx="${x+q*.85}" cy="${y+q*.5}" r="${q*.4}"/><circle cx="${x-q*.75}" cy="${y+q*.65}" r="${q*.3}"/><path d="M${x-3} ${y+q-4} q3 ${q} 6 0Z"/><circle cx="${x-q*.35}" cy="${y-q*.35}" r="${q*.2}" fill="#fff" opacity=".18"/></g>`).join('');
  return `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" class="scene" aria-hidden="true"><g style="filter:grayscale(${((1-pr)*.75).toFixed(2)})">${s}</g>${ink}</svg>`;
}
A.placeSVG=placeSVG;
})();
/* Explore regions, drawn in the same style as the story places. Outlines are softer so that beasts stand out in front. */
(function(){
'use strict';
const A=window.HBART; if(!A) return;
const Q='stroke="#4a4f6e" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"';
const r=(x,y,w,h,f,c,n)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${c||0}" fill="${f}" ${n?'':Q}/>`;
const p=(d,f,n)=>`<path d="${d}" fill="${f}" ${n?'':Q}/>`;
const c=(x,y,q,f,n)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${n?'':Q}/>`;
const l=(d,w,f)=>`<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const at=(x,y,k,s)=>`<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
const cl=(x,y,k,f)=>at(x,y,k,`<path d="M0 12 C-12 12 -12 -4 0 -4 C2 -18 22 -20 26 -8 C36 -14 48 -4 42 4 C50 12 38 14 34 12Z" fill="${f||'#fff'}" opacity=".95"/>`);
const sky=(id,a,b)=>`<defs><linearGradient id="${id}" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="160" fill="url(#${id})"/>`;
const fl=(x,y,f)=>l(`M${x} ${y} v7`,1.8,'#3f9a55')+[0,72,144,216,288].map(a=>`<ellipse cx="${x}" cy="${y-3}" rx="1.700" ry="3" fill="${f}" transform="rotate(${a} ${x} ${y})"/>`).join('')+c(x,y,1.5,'#ffd23f',1);
const tuft=(x,y,f)=>p(`M${x-6} ${y} l3 -9 l3 6 l3 -10 l3 7 l3 -4 l0 10Z`,f,1);
const tree=(x,y,k,f,g)=>at(x,y,k,r(-5,-30,10,32,'#9a6a44',3)+c(-13,-42,15,f)+c(13,-42,15,f)+c(0,-56,19,f)+p('M-14 -46 Q0 -36 14 -46 Q10 -30 0 -30 Q-10 -30 -14 -46Z',g||f,1));
const isle=(x,y,k,top)=>at(x,y,k,p('M-46 0 Q-40 26 -16 32 Q-6 50 4 58 Q12 44 24 34 Q42 24 46 0Z','#b69a80')+l('M-26 12 l6 10 M4 16 l-3 16 M24 10 l-4 10',2,'#94785f')+p('M-50 2 Q-48 -9 0 -9 Q48 -9 50 2 Q38 11 26 5 Q14 13 0 6 Q-14 13 -28 5 Q-40 10 -50 2Z','#7fd08a')+top);
const pagoda=(k)=>at(0,-8,k||1,r(-14,-20,28,20,'#fff0dc')+r(-4,-13,8,13,'#8a5a3c',3)+p('M-24 -18 Q-14 -24 -12 -30 H12 Q14 -24 24 -18Z','#e0604f')+r(-9,-42,18,13,'#fff0dc')+p('M-17 -40 Q-9 -45 -8 -51 H8 Q9 -45 17 -40Z','#e0604f')+l('M0 -51 v-7',2.4,'#4a4f6e')+c(0,-59,2.4,'#ffd23f'));
const SC=[
 id=>sky(id,'#9fdcff','#e9f9ff')+c(338,32,17,'#ffe27a')+cl(40,30,1)+cl(196,20,.8)+cl(270,46,.6)
  +p('M-4 98 Q60 60 130 88 Q200 58 270 86 Q340 62 404 92 V160 H-4Z','#b9e69a')+p('M-4 112 Q90 84 190 106 Q300 84 404 108 V160 H-4Z','#97d884')
  +at(304,92,.8,p('M-12 14 L-8 -26 H8 L12 14Z','#fff3dc')+p('M-10 -26 Q0 -40 10 -26Z','#e0604f')+r(-3.5,2,7,12,'#8a5a3c',2)+[45,135,225,315].map(a=>`<g transform="rotate(${a} 0 -26)">${r(-3,-54,6,26,'#fff',2)}</g>`).join('')+c(0,-26,3,'#ffd23f'))
  +tree(48,108,.62,'#6cc36f','#5bb161')+tree(80,102,.46,'#7bcd7a','#67bb69')+r(-2,120,404,42,'#7fce74',0,1)+l('M0 120 Q200 114 400 120',2,'#5fae5a')+[14,34,54,360,378,396].map(x=>r(x-2,122,4,13,'#fff',1)).join('')+l('M4 126 H64 M350 126 H400',2.6,'#fff')
  +[22,92,128,272,316,352].map((x,i)=>fl(x,144+(i%2)*6,['#ff8fc4','#fff','#ffb52e'][i%3])).join('')+[70,150,248,300,384].map(x=>tuft(x,156,'#5fae5a')).join(''),
 id=>sky(id,'#a5e2f7','#eefcff')+cl(60,26,.9)+cl(250,20,1)+p('M-4 92 L52 40 L96 74 L140 36 L206 90 L260 46 L318 86 L360 56 L404 88 V160 H-4Z','#a6cfd8')+p('M-4 104 Q80 76 170 98 Q280 78 404 100 V160 H-4Z','#9adc8e')
  +tree(40,106,.6,'#5fbf72','#4fae62')+tree(358,104,.7,'#5fbf72','#4fae62')+tree(326,100,.46,'#77cc7e','#65bb6c')
  +p('M168 98 Q196 112 150 124 Q96 138 120 162 H300 Q288 140 252 128 Q214 114 222 98Z','#5bbdf0')+l('M178 112 q10 -3 20 0 M160 132 q12 -4 24 0 M214 140 q14 -4 28 0 M150 150 q12 -4 24 0',2.2,'#d9f4ff')
  +p('M-4 122 Q70 112 118 134 Q100 150 118 162 H-4Z','#7cc96f')+p('M404 120 Q320 112 270 130 Q296 144 302 162 H404Z','#7cc96f')
  +p('M118 124 Q192 86 270 122 L270 133 Q192 98 118 135Z','#c98b5a')+[134,162,192,222,252].map((x,i)=>r(x-2.5,[106,96,92,96,105][i],5,17,'#a8713f',1)).join('')+l('M132 107 Q192 80 256 106',3.4,'#a8713f')
  +[24,34,44,352,366,380].map((x,i)=>l(`M${x} 156 V${134+(i%3)*4}`,2.2,'#4f9a4f')+r(x-2,130+(i%3)*4,4,10,'#8a5a3c',2)).join('')+[70,322].map(x=>p(`M${x} 156 q2 -12 14 -11 q12 0 13 11Z`,'#b9c4c9')).join(''),
 id=>sky(id,'#bfeecb','#f2fce0')+p('M150 0 L90 130 H150 L190 0Z M230 0 L210 130 H270 L280 0Z','#ffffd8" opacity=".55',1)
  +[10,58,104,150,250,296,342,390].map((x,i)=>r(x-4,30,8,86,'#86b58a',0,1)+c(x,34+(i%2)*8,28,'#a3d8a4',1)).join('')+[34,126,274,366].map((x,i)=>r(x-6,40,12,82,'#7c6a4c',2)+c(x-16,44,21,'#6fbf78')+c(x+16,44,21,'#6fbf78')+c(x,26,25,'#6fbf78')).join('')
  +p('M-4 118 Q100 106 200 116 T404 114 V160 H-4Z','#6cb866')+[-6,404].map((x,i)=>r(x-13,-4,26,150,'#6b4a34',4)+l(`M${x-4} 40 v30 M${x+4} 80 v26`,2,'#4d3425')+c(x,2,46,'#4c9d5c')).join('')
  +[[70,142,1,'#ff6b6b'],[88,148,.7,'#ffb52e'],[318,144,1,'#ff6b6b'],[336,150,.65,'#c084fc']].map(([x,y,k,f])=>at(x,y,k,r(-4,-8,8,12,'#fff3df',3)+p('M-14 -7 Q-12 -22 0 -22 Q12 -22 14 -7Z',f)+c(-5,-13,2.4,'#fff',1)+c(5,-15,2,'#fff',1))).join('')+[44,116,160,242,290,364].map(x=>tuft(x,156,'#4f9d50')).join('')+[[120,70],[214,52],[262,84],[186,92]].map(([x,y])=>c(x,y,2.4,'#fff6a0',1)).join(''),
 id=>sky(id,'#8f9fd8','#e3e8fb')+cl(20,24,1.3,'#6f7bb0')+cl(268,20,1.5,'#6f7bb0')+cl(150,14,1,'#7f8bc0')+p('M302 38 L286 66 H298 L288 92 L316 58 H303 L314 38Z','#ffd23f')
  +p('M-4 118 L40 56 L74 92 L112 34 L160 100 L198 48 L246 104 L290 62 L334 100 L370 66 L404 104 V160 H-4Z','#a3abd0')+[[40,56],[112,34],[198,48],[290,62],[370,66]].map(([x,y])=>p(`M${x} ${y} l-13 19 l7 -3 l6 7 l6 -7 l8 4Z`,'#fff')).join('')
  +p('M-4 126 Q50 98 110 116 Q190 98 260 116 Q330 100 404 118 V160 H-4Z','#8d8fae')+r(-2,130,404,32,'#a9a290',0,1)+l('M0 130 Q200 124 400 130',2,'#7c7668')
  +[[38,140,1.1],[92,150,.7],[320,142,1],[366,150,1.2]].map(([x,y,k])=>at(x,y,k,p('M-16 8 L-11 -9 L2 -14 L14 -6 L17 8Z','#c3bca8')+l('M-3 -10 l-2 8 l5 5',1.8,'#8d8774'))).join('')+[[18,130],[384,128]].map(([x,y])=>at(x,y,1,p('M-10 0 L0 -20 L10 0Z','#4f8f6a')+p('M-8 -11 L0 -30 L8 -11Z','#5ba278')+r(-2,0,4,6,'#7c5a40'))).join(''),
 id=>sky(id,'#ffb27a','#fff0cf')+c(292,56,26,'#ffdf7a')+c(292,56,34,'#ffdf7a" opacity=".35',1)+cl(60,26,1,'#ffe3c4')+cl(180,38,.7,'#ffe3c4')
  +p('M-4 100 Q70 70 150 94 Q240 66 320 92 Q370 78 404 90 V160 H-4Z','#f7cf8c')+p('M54 100 V64 Q54 54 66 54 H86 V44 H116 V58 Q130 58 130 70 V100 H112 V84 Q96 66 80 84 V100Z','#d98a5a')+l('M60 72 H76 M92 52 H110 M116 76 H128',2,'#b86b40')
  +p('M-4 118 Q110 92 220 114 Q320 98 404 114 V160 H-4Z','#f0bd70')+l('M20 140 q26 -8 52 0 M250 146 q26 -8 52 0 M120 152 q22 -7 44 0',2.2,'#d99f55')
  +[[34,142,1],[346,136,1.15]].map(([x,y,k])=>at(x,y,k,p('M-7 6 V-36 Q-7 -45 0 -45 Q7 -45 7 -36 V6Z','#5fae6a')+p('M-7 -10 H-15 Q-21 -10 -21 -17 V-26 Q-21 -31 -17 -31 Q-13 -31 -13 -26 V-18 H-7Z M7 -16 H14 Q20 -16 20 -23 V-32 Q20 -37 16 -37 Q12 -37 12 -32 V-24 H7Z','#5fae6a')+l('M-2 -36 v32 M3 -30 v26',1.6,'#3f8a4c')+c(0,-46,3.6,'#ff8fc4'))).join('')
  +[[84,148],[306,152],[380,150]].map(([x,y])=>p(`M${x-9} ${y+4} l4 -9 l9 -2 l7 11Z`,'#c98b5a')).join(''),
 id=>sky(id,'#9f8df2','#ffe1ee')+l('M-10 120 Q200 -56 410 120',7,'#ffb3c6')+l('M-10 128 Q200 -46 410 128',7,'#ffe08a')+l('M-10 136 Q200 -36 410 136',7,'#a7ecc0')+l('M-10 144 Q200 -26 410 144',7,'#a9d6ff')
  +cl(20,40,1.1)+cl(330,30,1.2)+cl(172,22,.7)+[[70,18],[240,14],[120,40],[300,16],[380,66]].map(([x,y])=>p(`M${x} ${y-5} l1.400 3.600 l3.600 1.400 l-3.600 1.400 l-1.400 3.600 l-1.400 -3.600 l-3.600 -1.400 l3.600 -1.400Z`,'#fff6c4',1)).join('')
  +isle(66,70,.82,pagoda(.95)+at(-30,-6,.42,tree(0,0,1,'#ff9ec4','#ff86b4')))+isle(336,64,.86,pagoda(1.05)+at(30,-6,.42,tree(0,0,1,'#ff9ec4','#ff86b4')))+p('M100 72 Q104 96 100 118 H108 Q112 94 108 70Z','#bfeaff')
  +isle(206,48,.46,at(0,-6,.8,tree(0,0,1,'#ff9ec4','#ff86b4')))+cl(120,104,1.3)+cl(238,102,1.4)+cl(-14,112,1.3)+cl(364,110,1.2)
  +p('M-6 126 Q40 114 120 118 Q200 112 290 118 Q364 114 406 124 V164 H-6Z','#7fd08a')+p('M150 164 Q172 138 188 117 H214 Q232 138 256 164Z','#f6e3bd')+l('M170 150 H240 M181 136 H224 M189 125 H214',1.8,'#d9bf90')
  +[[30,146],[96,150],[310,150],[374,144]].map(([x,y],i)=>fl(x,y,i%2?'#fff':'#ff9ec4')).join('')+[[126,134],[276,134]].map(([x,y])=>at(x,y,1,r(-2.500,-20,5,24,'#8a5a3c',1)+r(-7,-34,14,15,'#ffe08a',4)+p('M-10 -33 L0 -42 L10 -33Z','#e0604f'))).join('')+[56,340].map(x=>tuft(x,157,'#5fb56c')).join('')
];
let uid=0;
A.sceneSVG=g=>`<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice" class="scene" aria-hidden="true">${(SC[g-1]||SC[0])('rg'+(++uid))}</svg>`;
})();
