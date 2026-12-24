/* MS.UYÊN ART GALLERY – bộ vẽ tranh chi tiết (2D viền đậm). Cần avatar.js (GZ).
   GA.fig(o,x,y,h,opt): nhân vật GZ đứng tại (x, chân y), cao h; opt.l / opt.r = tư thế tay, opt.sit, opt.tear, opt.back (quay lưng), opt.flip
   GA.pic(svg) → data URL của một bức tranh 1200×800 */
(function(){
const K='#1f1a17';
const S=(w=4)=>`stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const R=(x,y,w,h,f,rx=0,sw=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${sw?S(sw):''}/>`;
const P=(d,f='none',sw=4,ex='')=>`<path d="${d}" fill="${f}" ${sw?S(sw):''} ${ex}/>`;
const C=(x,y,r,f,sw=4,ex='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${sw?S(sw):''} ${ex}/>`;
const E=(x,y,rx,ry,f,sw=4,ex='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${sw?S(sw):''} ${ex}/>`;
const T=(x,y,t,sz,f=K,anc='middle',ex='')=>`<text x="${x}" y="${y}" font-size="${sz}" font-weight="900" fill="${f}" text-anchor="${anc}" font-family="'Baloo 2','Arial Rounded MT Bold','Trebuchet MS',Verdana,sans-serif" ${ex}>${t}</text>`;
const G=(x,y,s,inner,rot=0,flip)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${flip?-s:s} ${s})">${inner}</g>`;
const sh=(d,op=.16,c='#000')=>`<path d="${d}" fill="${c}" opacity="${op}"/>`;
const hi=(d,w=5,op=.55)=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>`;
let uid=0;const id=()=>'g'+(++uid);
const grad=(a,b,x=0)=>{const i=id();return[`<linearGradient id="${i}" x1="0" y1="0" x2="${x}" y2="${x?0:1}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`,`url(#${i})`]};
const glow=(x,y,r,c,op=.7)=>{const i=id();return`<radialGradient id="${i}"><stop offset="0" stop-color="${c}" stop-opacity="${op}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${i})"/>`};
const rng=s=>()=>{s=(s*16807)%2147483647;return(s-1)/2147483646};

/* ---------- NHÂN VẬT CÓ TƯ THẾ ---------- */
const ARM={down:['M58 156 C44 174 40 192 42 206',42,211],up:['M58 158 C34 150 24 126 26 98',26,92],wave:['M58 158 C36 164 18 146 14 116',13,110],
 fwd:['M58 158 C42 180 54 198 78 192',84,190],hold:['M58 158 C40 170 40 188 62 178',68,175],side:['M58 158 C40 166 22 168 6 162',0,160],push:['M58 158 C42 172 28 182 12 180',6,179],
 cheek:['M58 160 C30 160 38 134 58 126',63,123],hip:['M58 158 C34 170 36 190 60 196',64,196],low:['M58 158 C42 176 30 192 20 204',16,209]};
const BS={small:[.92,.82],tall:[1,1.2],big:[1.28,1.06],adult:[1.05,1.14]};
const SHORT=['tee','heart','stripe','polo','apron','sailor'];
function arm(o,name,right){const a=ARM[name];if(!a)return'';const c=o.topC||'#ffd23f',W=20.2,short=SHORT.includes(o.top)&&o.sleeve!=='long';const[d,x,y]=a;
 let s=`<path d="${d}" fill="none" stroke="${K}" stroke-width="${W}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${o.skin}" stroke-width="13" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round" ${short?'stroke-dasharray="22 199"':''}/>`;
 if(short)s+=`<path d="${d}" fill="none" stroke="${K}" stroke-width="13" stroke-dasharray="0 27 3.4 199"/>`;
 s+=`<circle cx="${x}" cy="${y}" r="7.4" fill="${o.skin}" ${S(3.6)}/>`;
 return right?`<g transform="matrix(-1 0 0 1 200 0)">${s}</g>`:s}
function fig(o,x,y,h,opt={}){o=Object.assign({},GZ.DEF,o);const b=BS[o.build]||[1,1];const foot=142+134*b[1];const k=h/(foot-26);
 let s=GZ.svg(o,'full').replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'');
 const L=opt.l||'down',Rr=opt.r||'down';
 s=s.replace(/<path d="(M58 156 C44 174 40 192 42 206|M142 156 C156 174 160 192 158 206)"[^>]*\/>/g,'').replace(/<circle cx="(42|158)" cy="211" r="7"[^>]*\/>/g,'');
 const tf=`transform="translate(100 142) scale(${b[0]} ${b[1]}) translate(-100 -142)"`;
 const back=(L==='down'?arm(o,L):'')+(Rr==='down'?arm(o,Rr,1):''),front=(L!=='down'?arm(o,L):'')+(Rr!=='down'?arm(o,Rr,1):'');
 if(opt.sit){const c=id(),bare=['shorts','skirt','dress'].includes(o.bottom),p=bare?o.skin:o.pantsC;
  s=`<defs><clipPath id="${c}"><path d="M-60 -20 H260 V${opt.sit==='cut'?224:226} H-60Z"/></clipPath></defs><g clip-path="url(#${c})">${s}</g>`;
  if(opt.sit!=='cut')s+=[72,104].map(a=>P(`M${a} 226 V250 H${a+24} V226`,p,3.6)+P(`M${a-6} 250 H${a+26} Q${a+34} 264 ${a+26} 266 H${a-4} Q${a-12} 260 ${a-6} 250Z`,o.shoe,3.6)).join('')+P('M66 208 Q100 202 134 208 L136 232 Q100 238 64 232Z',o.pantsC,3.6)}
 if(opt.back){const c=o.hairC;/* quay lưng: che mặt bằng tóc */
  s+=P('M100 48 C128 48 147 66 147 96 C147 122 128 134 100 134 C72 134 53 122 53 96 C53 66 72 48 100 48Z',c,3.6);
  if(['bob'].includes(o.hair))s+=P('M53 90 C46 46 78 34 100 34 C124 34 154 46 147 90 L150 134 Q100 144 50 134Z',c,3.6);
  if(['long','wavy'].includes(o.hair))s+=P('M53 90 C46 46 78 34 100 34 C124 34 154 46 147 90 L152 176 Q100 186 48 176Z',c,3.6);
  if(o.hair==='curly')s+=P('M100 34 A13 13 0 0 1 124 36 A13 13 0 0 1 146 52 A13 13 0 0 1 154 78 A13 13 0 0 1 154 104 A13 13 0 0 1 154 130 A13 13 0 0 1 146 154 Q100 170 54 154 A13 13 0 0 1 46 130 A13 13 0 0 1 46 104 A13 13 0 0 1 46 78 A13 13 0 0 1 54 52 A13 13 0 0 1 76 36 A13 13 0 0 1 100 34Z',c,3.6);
  if(o.hair==='pig'||o.hair==='braids')s+=P('M100 46 V132',undefined,2.4,'opacity=".5"');
  s+=P('M78 60 Q74 90 80 118 M122 60 Q126 90 120 118',undefined,2.2,'opacity=".4"');
  if(o.hair==='bun')s+=C(100,34,18,c,3.6);if(o.hair==='pony')s+=P('M92 58 C70 90 84 140 100 150 C116 140 130 90 108 58Z',c,3.6)+C(100,58,7,o.clip||'#ff5d73',2.6);
  if(o.hat)s+=P('M54 84 C52 42 78 28 100 28 C122 28 148 42 146 84 Q100 94 54 84Z',o.hatC,3.6)+P('M56 74 Q100 84 144 74',undefined,2.6);
  if((o.acc||[]).includes('backpack'))s+=R(66,152,68,62,o.bagC||'#3fb68b',14,3.6)+R(76,182,48,24,o.bagC||'#3fb68b',8,3)+P('M88 152 q12 -14 24 0',undefined,3.6)+P('M78 168 H122',undefined,2.6);
 }
 const drops=opt.tear?`<g fill="#6cc8ff" ${S(2)}><path d="M80 104 q-6 9 0 12 q6 -3 0 -12Z"/><path d="M121 106 q-6 9 0 12 q6 -3 0 -12Z"/></g>`:'';
 const sweat=opt.sweat?`<path d="M150 66 q-8 12 0 16 q8 -4 0 -16Z" fill="#8fdcff" ${S(2.4)}/>`:'';
 const inner=`<g ${tf}>${back}</g>${s}${drops}${sweat}<g ${tf}>${opt.mid||''}${front}${opt.item||''}</g>`;
 return`<g transform="translate(${x} ${y}) rotate(${opt.rot||0}) scale(${opt.flip?-k:k} ${k}) translate(-100 ${-foot})">${opt.noshadow||opt.sit?'':E(100,foot+1,66,9,'rgba(0,0,0,.2)',0)}${inner}</g>`}

/* ---------- THÚ ---------- */
const A={};
A.dog=(x,y,s,o={})=>G(x,y,s,(o.air?'':E(0,2,74,8,'rgba(0,0,0,.2)',0))+
  P(o.happy===0?'M-62 -46 C-84 -36 -86 -18 -78 -8':'M-60 -52 C-82 -62 -88 -84 -78 -96','none',13)+`<path d="${o.happy===0?'M-62 -46 C-84 -36 -86 -18 -78 -8':'M-60 -52 C-82 -62 -88 -84 -78 -96'}" fill="none" stroke="${o.c||'#f0b46a'}" stroke-width="6.5" stroke-linecap="round"/>`+
  (o.run?P('M-52 -34 L-76 -12 L-66 -4 L-36 -24Z M34 -30 L62 -8 L72 -18 L50 -44Z',o.d||'#d99a50',3.6)+P('M-40 -30 L-56 -2 L-42 0 L-22 -24Z M26 -26 L40 0 L54 -4 L42 -34Z',o.c||'#f0b46a',3.6):[-50,-28,22,42].map((a,i)=>R(a-8,-34,17,36,i%2?o.c||'#f0b46a':o.d||'#d99a50',7,3.6)).join(''))+
  P('M-60 -56 C-62 -78 -30 -78 0 -74 C30 -80 58 -70 56 -46 C56 -22 40 -20 0 -20 C-44 -18 -60 -26 -60 -56Z',o.c||'#f0b46a')+P('M-34 -74 C-20 -76 -4 -76 6 -73 C6 -54 -26 -48 -34 -74Z','#a86a32',0)+P('M-20 -21 C-6 -34 26 -34 40 -24 Q20 -18 -20 -21Z','#fff3df',0)+
  P('M30 -106 C44 -130 92 -128 98 -100 C106 -96 112 -84 104 -76 C94 -64 60 -58 42 -68 C28 -78 24 -92 30 -106Z',o.c||'#f0b46a')+P('M70 -90 C82 -96 104 -96 107 -84 C106 -70 84 -66 74 -70 C66 -76 64 -86 70 -90Z','#fff3df',2.6)+
  P('M36 -112 C20 -118 8 -100 14 -78 C18 -68 32 -72 36 -84 C40 -96 42 -106 36 -112Z','#a86a32')+E(103,-92,7,5.4,K,0)+
  (o.sad?P('M66 -104 q6 5 12 0',undefined,3.4):C(72,-102,4.4,K,0)+C(73.4,-103.4,1.4,'#fff',0))+
  (o.sad?P('M84 -72 q8 -6 14 0',undefined,3):P('M78 -78 Q90 -66 100 -78 Q98 -62 90 -58 Q82 -62 80 -76Z','#ff7d8a',3))+
  P('M30 -68 Q40 -56 56 -62','none',9)+`<path d="M30 -68 Q40 -56 56 -62" fill="none" stroke="#e8453c" stroke-width="5" stroke-linecap="round"/>`+C(44,-52,5.5,'#ffd23f',2.6),o.rot||0,o.flip);
A.catSleep=(x,y,s,c='#8f8a9c',flip)=>G(x,y,s,E(0,0,70,8,'rgba(0,0,0,.2)',0)+P('M-58 -4 C-70 -44 -20 -60 20 -52 C62 -48 72 -14 56 -2 Q0 4 -58 -4Z',c)+P('M-20 -52 q4 12 0 18 M0 -54 q4 12 0 18 M20 -52 q4 12 0 18',undefined,4,'opacity=".45"')+
  P('M-74 -32 L-70 -56 L-54 -44 Q-42 -48 -32 -42 L-18 -54 L-16 -28 C-14 -6 -28 0 -46 0 C-66 0 -78 -10 -74 -32Z',c)+P('M-62 -24 q5 5 10 0 M-40 -24 q5 5 10 0',undefined,3)+P('M-49 -16 l4 4 4 -4Z','#ff8fb3',2.4)+P('M-72 -14 h-14 M-72 -8 l-12 4 M-20 -14 h14 M-20 -8 l12 4',undefined,2)+P('M54 -8 C78 -12 70 6 20 2 Q0 0 -8 -2','none',12)+`<path d="M54 -8 C78 -12 70 6 20 2 Q0 0 -8 -2" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,0,flip);
A.cat=(x,y,s,c='#ff9f43',o={})=>G(x,y,s,E(0,2,40,7,'rgba(0,0,0,.2)',0)+P('M26 -8 C66 -10 58 -56 44 -64','none',13)+`<path d="M26 -8 C66 -10 58 -56 44 -64" fill="none" stroke="${c}" stroke-width="6.5" stroke-linecap="round"/>`+
  P('M-28 0 C-34 -44 -18 -62 0 -62 C18 -62 34 -44 28 0 Q0 6 -28 0Z',c)+P('M-12 0 C-14 -30 14 -30 12 0Z','#fff3df',0)+P('M-10 0 V-14 M10 0 V-14',undefined,3)+P('M22 -34 h-10 M24 -24 h-10 M-22 -34 h10 M-24 -24 h10',undefined,3,'opacity=".5"')+
  P('M-34 -74 L-32 -108 L-14 -94 Q0 -98 14 -94 L32 -108 L34 -74 C34 -52 18 -46 0 -46 C-18 -46 -34 -52 -34 -74Z',c)+P('M-27 -98 l2 12 8 -7Z M27 -98 l-2 12 -8 -7Z','#ffb8c8',0)+
  (o.wow?C(-13,-74,7,'#fff',3)+C(13,-74,7,'#fff',3)+C(-12,-74,3,K,0)+C(14,-74,3,K,0):E(-13,-74,3.8,5,K,0)+E(13,-74,3.8,5,K,0))+P('M-4 -66 h8 l-4 4Z','#ff7d8a',2)+P('M0 -62 q-5 6 -10 1 M0 -62 q5 6 10 1',undefined,2.6)+P('M-24 -64 h-18 M-24 -60 l-16 5 M24 -64 h18 M24 -60 l16 5',undefined,2)+P('M0 -93 v10 M-7 -92 v7 M7 -92 v7',undefined,3,'opacity=".5"'),0,o.flip);
A.parrot=(x,y,s,flip)=>G(x,y,s,P('M-14 20 L-34 84 L-18 80 L-12 92 L6 30Z','#3567c9')+P('M-22 -20 C-30 24 -18 44 4 44 C28 40 30 4 20 -24Z','#e8453c')+P('M-18 -8 C-36 24 -22 52 -8 58 C4 40 4 10 -4 -8Z','#3fb68b')+P('M-26 14 q8 8 20 4 M-24 28 q8 8 18 4',undefined,2.6)+P('M-22 -22 C-26 -56 24 -62 26 -26 C26 -10 -18 -6 -22 -22Z','#e8453c')+E(8,-30,13,12,'#fff',3)+C(10,-31,4,K,0)+P('M22 -40 C44 -42 44 -16 30 -10 C30 -20 24 -22 20 -24Z','#ffd23f',3.6)+P('M-4 44 v10 M8 43 v10',undefined,5)+P('M-6 -52 q-8 -14 -2 -20 M2 -54 q0 -14 8 -18',undefined,4),0,flip);
A.butterfly=(x,y,s,c='#ff8fb3',r=0)=>G(x,y,s,P('M0 0 C-10 -34 -48 -36 -42 -8 C-40 6 -20 8 0 0 C-20 6 -34 26 -18 30 C-6 32 0 14 0 0Z',c,3.4)+P('M0 0 C10 -34 48 -36 42 -8 C40 6 20 8 0 0 C20 6 34 26 18 30 C6 32 0 14 0 0Z',c,3.4)+C(-26,-12,6,'#ffd23f',2)+C(26,-12,6,'#ffd23f',2)+P('M0 -10 V20',undefined,6)+P('M0 -10 q-4 -14 -12 -16 M0 -10 q4 -14 12 -16',undefined,2.4),r);
A.bird=(x,y,s=1,c='#5bc0eb',flip)=>G(x,y,s,P('M-24 0 L-42 -10 L-38 8Z',c,3)+P('M-26 0 C-24 -22 14 -26 20 -6 C22 12 -20 18 -26 0Z',c,3)+P('M20 -8 l14 4 -13 5Z','#ffb02e',2.6)+C(10,-9,2.6,K,0)+P('M-14 -4 q10 12 18 2',undefined,2.6),0,flip);

/* ---------- PHONG CẢNH ---------- */
A.tree=(x,y,s,c='#4cc27a',c2='#6fd992',extra='')=>G(x,y,s,E(0,2,70,9,'rgba(0,0,0,.18)',0)+P('M-14 0 C-10 -40 -12 -70 -16 -96 L16 -96 C12 -60 10 -40 18 0Z','#9a6236')+P('M-4 -20 v-30 M6 -34 v-26',undefined,2.6,'opacity=".5"')+
 P('M-30 -92 C-84 -86 -92 -140 -56 -152 C-62 -196 -10 -214 8 -188 C44 -206 82 -172 62 -142 C96 -126 78 -80 38 -92 C20 -78 -14 -78 -30 -92Z',c)+P('M-40 -140 C-40 -176 0 -188 10 -166 C30 -172 40 -156 30 -146 C10 -130 -30 -122 -40 -140Z',c2,0)+P('M-44 -112 q8 8 16 0 M20 -112 q8 8 16 0 M-6 -128 q8 8 16 0',undefined,3,'opacity=".45"')+extra);
A.cloud=(x,y,s,c='#fff')=>G(x,y,s,P('M-60 20 C-90 20 -88 -14 -58 -12 C-56 -44 -10 -46 0 -24 C16 -44 56 -32 50 -6 C82 -8 80 20 56 20Z',c,3.6)+P('M-44 10 H36',undefined,3,'opacity=".12"'));
A.flower=(x,y,s,c)=>G(x,y,s,P('M0 0 V-26','none',5)+`<path d="M0 0 V-26" stroke="#2f9a5d" stroke-width="2.6"/>`+[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-8.5" rx="5" ry="7" transform="translate(0 -32) rotate(${a})" fill="${c}" ${S(2)}/>`).join('')+C(0,-32,4.4,'#ffd23f',2));
A.grass=(x,y,s=1)=>G(x,y,s,P('M-12 0 q-2 -14 -8 -18 M-4 0 q0 -18 -2 -24 M4 0 q2 -14 8 -20',undefined,3,'opacity=".55"'));
A.sun=(x,y,r)=>[...Array(12)].map((_,i)=>P(`M0 ${-r-10} V${-r-26}`,undefined,0).replace('/>',` transform="translate(${x} ${y}) rotate(${i*30})" stroke="#ffb02e" stroke-width="9" stroke-linecap="round"/>`)).join('')+C(x,y,r,'#ffd23f')+hi(`M${x-r*.5} ${y-r*.4} q${r*.2} ${-r*.3} ${r*.6} ${-r*.3}`,6,.7);
A.bench=(x,y,s,c='#c9743b')=>G(x,y,s,P('M-80 0 V-44 M80 0 V-44 M-80 -44 V-92 M80 -44 V-92',undefined,8)+[-94,-74].map(a=>R(-96,a,192,14,c,5,3.6)).join('')+R(-100,-50,200,14,c,5,3.6)+R(-100,-36,200,8,'#9a5a2a',3,3));
A.lamp=(x,y,s,on)=>G(x,y,s,R(-5,-230,10,230,'#4b4f58',3)+R(-16,-10,32,12,'#4b4f58',3)+(on?glow(0,-250,120,'#ffe08a',.7):'')+P('M-22 -230 L-16 -276 H16 L22 -230Z',on?'#ffe08a':'#d4f1ff')+P('M-22 -276 H22 L0 -294Z','#4b4f58'));
/* cửa sổ khung gỗ, cảnh bên trong = inner (toạ độ thật) */
A.window=(x,y,w,h,sky,inner,cur)=>{const c=id();return`<clipPath id="${c}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>`+R(x-12,y-12,w+24,h+24,'#fff',6)+`<g clip-path="url(#${c})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${sky}"/>${inner}</g>`+R(x,y,w,h,'none',0)+P(`M${x+w/2} ${y} V${y+h} M${x} ${y+h*.45} H${x+w}`,undefined,7)+`<path d="M${x+w/2} ${y} V${y+h} M${x} ${y+h*.45} H${x+w}" stroke="#fff" stroke-width="2.6"/>`+R(x-24,y+h+10,w+48,16,'#fff',5)+
 (cur?[[1,x],[-1,x+w]].map(([k,a])=>P(`M${a-k*34} ${y-22} H${a+k*w*.3} Q${a+k*w*.26} ${y+h*.5} ${a+k*4} ${y+h*.66} L${a+k*10} ${y+h+30} H${a-k*34}Z`,cur)+P(`M${a-k*14} ${y-14} V${y+h+24} M${a+k*w*.1} ${y-14} Q${a+k*w*.1} ${y+h*.4} ${a-k*2} ${y+h*.64}`,undefined,2.6,'opacity=".45"')+P(`M${a-k*36} ${y+h*.64} H${a+k*8}`,undefined,10)+`<path d="M${a-k*34} ${y+h*.64} H${a+k*7}" stroke="#ffd23f" stroke-width="4.4"/>`).join('')+P(`M${x-50} ${y-24} H${x+w+50}`,undefined,12)+`<path d="M${x-48} ${y-24} H${x+w+48}" stroke="#d99a50" stroke-width="6"/>`+C(x-54,y-24,9,'#ffd23f',3.4)+C(x+w+54,y-24,9,'#ffd23f',3.4):'')};
A.clock=(x,y,r,h,m,c='#e8453c')=>C(x,y,r,c)+C(x,y,r*.8,'#fff',3)+[0,1,2,3].map(i=>`<path d="M0 ${-r*.66} V${-r*.54}" ${S(3)} transform="translate(${x} ${y}) rotate(${i*90})"/>`).join('')+`<path d="M0 3 V${-r*.4}" ${S(6)} transform="translate(${x} ${y}) rotate(${(h%12+m/60)*30})"/><path d="M0 3 V${-r*.58}" ${S(3.6)} transform="translate(${x} ${y}) rotate(${m*6})"/>`+C(x,y,3.6,'#e8453c',0);
A.gift=(x,y,w,h,c,rb)=>R(x,y-h,w,h,c,5)+sh(`M${x+w*.7} ${y-h+2} H${x+w-3} V${y-3} H${x+w*.7}Z`,.12)+R(x+w*.42,y-h,w*.16,h,rb,0,3)+R(x-5,y-h-4,w+10,h*.24,c,5)+R(x+w*.42,y-h-4,w*.16,h*.24,rb,0,3)+P(`M${x+w/2} ${y-h-4} C${x+w*.1} ${y-h-34} ${x+w*.1} ${y-h+2} ${x+w/2} ${y-h-4} C${x+w*.9} ${y-h-34} ${x+w*.9} ${y-h+2} ${x+w/2} ${y-h-4}Z`,rb,3.4);
A.books=(x,y,w,seed,hmax=58)=>{const r=rng(seed);const col=['#e8453c','#3567c9','#ffd23f','#3fb68b','#b48cf2','#ff8a2b','#5bc0eb','#ff8fb3','#8a5a32'];let s='',a=x;while(a<x+w-12){const bw=11+r()*11,h=hmax*(.66+r()*.34);if(a+bw>x+w)break;const c=col[r()*col.length|0];s+=R(a,y-h,bw,h,c,2,3)+(r()<.7?`<path d="M${a+3} ${y-h*.75} h${bw-6} M${a+3} ${y-h*.66} h${bw-6}" stroke="#fff" stroke-width="2.6"/>`:'');a+=bw+1}return s};
A.item=(svg,x,y,w)=>`<svg x="${x-w/2}" y="${y-w/2}" width="${w}" height="${w}" viewBox="-3 -3 42 42" overflow="visible"><g filter="url(#ol)">${svg}</g></svg>`;
A.olDef=`<filter id="ol" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="1" result="d"/><feFlood flood-color="${K}"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;

const wrap=(inner,w=1200,h=800)=>`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${inner}</svg>`;
window.GA={K,S,R,P,C,E,T,G,A,sh,hi,grad,glow,rng,id,fig,wrap,SC:{},url:s=>URL.createObjectURL(new Blob([s],{type:'image/svg+xml'}))};
})();
