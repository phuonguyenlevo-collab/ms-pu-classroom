/* Hình game Săn mồi (SVG tự vẽ, cùng nét với nhân vật GZ) → ART.get(khoá, svg, rộng) trả canvas đã vẽ sẵn.
   Học sinh ngồi trong bộ đồ cá / chim: gương mặt lấy từ GZ (../starters-world/avatar.js). */
(function(){
const A=window.ART={};const K='#14110f';
const st=w=>`stroke="${K}" stroke-width="${w||5}" stroke-linejoin="round" stroke-linecap="round"`;
const P=(d,f,w,x)=>`<path d="${d}" fill="${f}" ${w===0?'':st(w)} ${x||''}/>`,L=(d,w,c,o)=>`<path d="${d}" fill="none" stroke="${c||K}" stroke-width="${w||4}" stroke-linejoin="round" stroke-linecap="round"${o?` opacity="${o}"`:''}/>`;
const C=(x,y,r,f,w)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${w===0?'':st(w)}/>`,E=(x,y,a,b,f,w)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${w===0?'':st(w)}/>`,R=(x,y,w,h,f,r,s)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r||0}" fill="${f}" ${s===0?'':st(s)}/>`;
const wrap=(w,h,s)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${s}</svg>`;A.st=st;
let uid=0;
const face=(look,f,cx,cy,r)=>{const id='h'+(++uid),z=r*2.32;return`<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><g clip-path="url(#${id})">${GZ.svg(Object.assign({},look,{face:f,hat:'',acc:(look.acc||[]).filter(x=>x==='glasses')}),'head').replace('<svg ',`<svg x="${cx-z/2}" y="${cy-z*.53}" width="${z}" height="${z}" `)}</g>`};
const mix=(a,b,t)=>{const h=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),p=h(a),q=h(b);return'#'+p.map((v,i)=>Math.round(v+(q[i]-v)*t).toString(16).padStart(2,'0')).join('')};A.mix=mix;
/* răng quanh miệng (vòng tròn tâm cx,cy) */
const teeth=(cx,cy,r,n,len)=>{let d='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=Math.PI/n*.8,q=(k,t)=>`${(cx+Math.cos(t)*k).toFixed(1)} ${(cy+Math.sin(t)*k).toFixed(1)}`;if(Math.abs(Math.cos(a))>.93)continue;d+=`M${q(r+1,a-b)}L${q(r-len,a)}L${q(r+1,a+b)}Z`}return P(d,'#f4ead0',2.6)};
const stitch=(x,y,l,a)=>`<g transform="translate(${x} ${y}) rotate(${a})">${L(`M0 0H${l}`,3)}${Array.from({length:Math.floor(l/9)},(_,i)=>L(`M${5+i*9} -5v10`,2.6)).join('')}</g>`;

/* ---------- CÁ (320×230, nhìn sang trái, học sinh trong miệng cá) ---------- */
A.FC=['#2f8f8a','#7a55b5','#c4632f','#5d8f3c','#b83a52','#3f68b0','#c79a35','#8a8f9c'];
const BODY=['M18 122C22 58 84 26 150 28C214 30 262 72 272 118C262 168 210 204 146 204C78 204 20 176 18 122Z', // tròn
 'M10 118C26 62 92 40 156 42C214 44 256 82 276 116C254 158 210 190 150 192C86 194 26 170 10 118Z',        // dài
 'M22 120C20 60 80 18 146 18C214 18 266 66 268 120C266 176 210 214 144 212C76 212 24 180 22 120Z'];       // phồng
A.fish=(look,c,ty,f,roast)=>{const b=roast?'#7a3f1a':c,dk=mix(b,'#0a0a12',.42),lt=mix(b,roast?'#d98a3a':'#ffffff',.3),i=[0,1,2,0,1][ty],id='b'+(++uid);let s='';
 if(ty===1)s+=P('M120 52L176 4Q186 30 204 60Z',dk);else if(ty===2){for(let k=0;k<13;k++){const a=k/13*6.283,x=146+Math.cos(a)*118,y=116+Math.sin(a)*92;s+=P(`M${x+Math.sin(a)*9} ${y-Math.cos(a)*9}L${146+Math.cos(a)*150} ${116+Math.sin(a)*118}L${x-Math.sin(a)*9} ${y+Math.cos(a)*9}Z`,lt,4)}}
 else s+=P('M96 42L112 14L130 32L150 6L166 30L190 14L204 48Z',dk);
 s+=P('M150 196Q172 228 200 222Q196 200 188 186Z',dk);
 s+=P(BODY[i],b,6)+`<clipPath id="${id}"><path d="${BODY[i]}"/></clipPath><g clip-path="url(#${id})">${E(130,214,150,52,lt,0)}<path d="M196 20Q230 120 196 214L290 220V10Z" fill="${dk}" opacity=".45"/>${[0,1,2,3].map(k=>L(`M${206+k*14} ${84+k*4}q14 12 0 26M${206+k*14} ${116+k*3}q14 12 0 26`,3,dk)).join('')}${roast?[0,1,2,3,4].map(k=>L(`M${176+k*20} 20L${146+k*20} 215`,8,'#3a1a0a',.75)).join(''):''}</g>`;
 if(ty===4)s+=P('M196 96h54v46h-50Z','#1c1420',4)+[0,1,2].map(k=>L(`M${206+k*15} 98q8 20 0 42`,6,'#efe6cf')).join('');
 s+=P(ty===4?'M190 160Q222 158 236 184Q206 190 186 176Z':'M196 120Q236 112 250 142Q222 158 194 144Z',dk);
 s+=C(103,119,70,'#1a0c14',5.5)+face(look,f,103,119,62)+teeth(103,119,68,18,17);
 /* mắt cá trên trán */
 s+=C(118,38,17,'#fff7dc',4.5)+(roast?L('M110 30l16 16M126 30l-16 16',4.5):C(113,40,7,K,0))+(ty===3||ty===0?L('M98 22L134 28',7):'');
 if(ty===0&&!roast)s+=L('M150 30C156 -4 96 -14 62 14',5)+C(56,20,13,'#d8ff7a',4.5);
 s+=stitch(178,62,42,18);
 return wrap(320,230,`<g transform="${ty===2?'translate(18 14) scale(.88)':'translate(0 4)'}">${s}</g>`)};
A.tail=(c)=>wrap(90,150,P('M6 74Q34 60 62 8Q86 20 78 40Q70 74 82 104Q88 130 64 142Q36 92 6 84Z',mix(c,'#0a0a12',.35))+L('M24 74L62 36M26 78H64M24 84L62 116',3));
A.bones=()=>wrap(320,230,L('M120 118H262',9,K)+L('M120 118H262',5,'#efe6cf')+[0,1,2,3,4].map(k=>L(`M${150+k*22} ${76+k*8}Q${162+k*22} 118 ${150+k*22} ${160-k*8}`,12)+L(`M${150+k*22} ${76+k*8}Q${162+k*22} 118 ${150+k*22} ${160-k*8}`,7,'#efe6cf')).join('')+P('M258 118L304 76Q296 118 304 160Z','#efe6cf')+P('M30 122Q36 62 96 62Q140 66 140 118Q138 172 92 172Q40 170 30 122Z','#efe6cf',6)+C(84,104,18,K,0)+C(84,104,5,'#ff5d4d',0)+L('M34 134H82M44 126v16M56 126v16M68 126v16',4));

/* ---------- CHIM (260×270, nhìn thẳng) + cánh ---------- */
A.BC=['#4d4668','#7a4f35','#355c62','#7b3148','#4d6b3a','#58606e','#8a6a2c','#44336e'];
A.bird=(look,c,ty,f)=>{const dk=mix(c,'#08080e',.45),lt=mix(c,'#ffffff',.28);let s='';
 s+=L('M104 236V262M88 264H104L118 264M156 236V262M140 264H156L172 264',8,'#d99a2b')+L('M104 236V262M88 264H118M156 236V262M140 264H172',0);
 s+=P('M112 222L98 262L130 246L160 264L150 220Z',dk);
 if(ty===0)s+=P('M66 52L60 6L104 34ZM194 52L200 6L156 34Z',c);else if(ty===1)s+=P('M104 34Q96 6 114 2Q120 14 126 4Q136 14 144 0Q160 10 154 34Z',dk);else if(ty===2)s+=P('M62 60L48 8L98 36ZM198 60L212 8L162 36Z',dk);
 s+=P('M130 24C196 24 222 74 220 136C218 204 180 244 130 244C80 244 42 204 40 136C38 74 64 24 130 24Z',c,6);
 s+=P('M130 178C166 178 182 192 178 210Q160 238 130 238Q100 238 82 210C78 192 94 178 130 178Z',lt,0)+L('M106 194q8 9 16 0M138 194q8 9 16 0M122 212q8 9 16 0M96 212q7 8 14 0M150 212q7 8 14 0',3.4,dk);
 s+=C(130,122,68,'#1a0c14',5.5)+face(look,f,130,122,61);
 s+=C(98,48,17,'#ffe27a',4.5)+C(162,48,17,'#ffe27a',4.5)+C(101,50,7,K,0)+C(159,50,7,K,0)+(ty!==1?L('M78 32L112 42M182 32L148 42',7):'')+P('M118 58Q130 50 142 58L130 84Z','#e58a1f',4.5);
 return wrap(260,270,s)};
A.wing=(c)=>wrap(170,150,P('M10 30Q60 2 120 14Q160 24 164 54Q144 50 138 58Q144 78 134 88Q118 76 110 82Q112 104 98 112Q86 96 76 100Q74 120 60 122Q22 92 10 30Z',mix(c,'#08080e',.28))+L('M40 42Q80 34 118 44M44 60Q74 56 100 66',3.4));
A.roastBird=()=>wrap(280,200,E(130,166,118,24,'#8f98a6',5)+P('M34 120Q40 50 118 44Q206 42 224 112Q220 162 130 164Q46 164 34 120Z','#b9652a',6)+P('M150 60Q200 58 212 104Q180 92 150 60Z','#dd9348',0)+P('M196 96Q236 74 246 44Q262 34 268 52Q258 62 254 70Q250 110 208 128Z','#b9652a',5)+L('M82 62Q70 92 82 120M112 54Q104 92 116 128',4,'#6b3212'));
A.drum=()=>wrap(120,120,P('M66 76L98 104Q112 96 114 110Q104 122 94 112L58 86Z','#efe6cf',4.5)+P('M12 40Q24 4 62 14Q96 34 76 82Q48 104 22 80Q4 64 12 40Z','#b9652a',5.5)+P('M26 38Q36 20 56 28Q44 34 30 52Z','#dd9348',0));

/* ---------- THUYỀN + NGƯỜI SĂN ---------- */
A.boatBack=()=>wrap(700,300,P('M60 150Q350 196 640 150L620 186H84Z','#2a1a14',5)+L('M70 156L34 20',12)+L('M70 156L34 20',7,'#6b4a30')+L('M34 24Q10 20 4 44',6)+
 P('M-0 0','none',0)+`<g transform="translate(498 60)">${P('M0 60H112L96 108H16Z','#3a3436',5)}${L('M8 74H104',4,'#ff8a2b')}${L('M14 60V8M98 60V8',8)}${L('M14 12l-8 -10M14 12l8 -10M98 12l-8 -10M98 12l8 -10',5)}</g>`);
A.boat=()=>wrap(700,300,P('M8 122Q60 158 350 164Q640 158 692 116Q676 230 596 268H112Q30 232 8 122Z','#4a2f20',7)+L('M20 160Q350 208 682 156M34 196Q350 238 664 192M62 230Q350 258 634 226',4.5,'#2a1810')+
 L('M8 122Q60 158 350 164Q640 158 692 116',17)+L('M8 122Q60 158 350 164Q640 158 692 116',9,'#7d5636')+P('M196 190l92 6 -4 34 -86 -8Z','#6b4a30',4)+P('M470 176l70 -6 4 30 -70 8Z','#6b4a30',4)+[202,282,476,536].map((x,i)=>C(x,[198,206,186,180][i],3,K,0)).join('')+
 /* đầu lâu treo mạn thuyền */`<g transform="translate(372 208)">${P('M-26 0Q-28 -32 0 -32Q28 -32 26 0Q24 12 14 14V26H-14V14Q-24 12 -26 0Z','#e9dfc6',4.5)}${C(-10,-4,7,K,0)}${C(10,-4,7,K,0)}${L('M-6 16V25M0 16V25M6 16V25M-3 8l3 -5 3 5',3)}</g>`+L('M604 140q22 40 -4 76q-20 24 -6 44',5)+L('M604 140q22 40 -4 76q-20 24 -6 44',2.5,'#a89a78'));
A.hunter=(look,f)=>GZ.svg(Object.assign({},look,{face:f,hat:'straw',hatC:'#c9a45a',acc:(look.acc||[]).filter(x=>x==='glasses')}),'full').replace('<svg ','<svg width="320" height="552" ');
A.cannon=()=>wrap(300,220,`<g transform="rotate(-38 130 130)">${R(60,86,190,78,'#3a3b46',18,6)}${R(228,76,32,98,'#565867',10,6)}${L('M84 96V154M196 90V160',5)}${R(50,98,22,54,'#565867',8,5)}</g>`+C(112,168,44,'#6b4a30',6)+C(112,168,13,'#2a1810',4)+[0,1,2,3,4,5].map(i=>L(`M${112+Math.cos(i*1.047)*15} ${168+Math.sin(i*1.047)*15}L${112+Math.cos(i*1.047)*40} ${168+Math.sin(i*1.047)*40}`,6,'#2a1810')).join(''));
A.logs=()=>wrap(260,120,L('M130 24V-6M40 110L130 8M220 110L130 8',10)+L('M40 110L130 8M220 110L130 8',5,'#6b4a30')+`<g transform="translate(0 10)">${R(60,76,140,24,'#5a3a24',12,5)}${R(76,84,120,24,'#7d5636',12,5)}</g>`);

/* ---------- MỒI / ĐẠN (120×120) ---------- */
const eye=(x,y,r)=>C(x,y,r,'#fff7dc',4)+C(x-1,y+1,r*.45,K,0);
A.bait=[
 ()=>P('M24 88Q8 60 32 50Q56 42 50 66Q46 84 66 82Q92 78 82 52Q74 28 96 22Q112 26 106 44Q112 100 66 104Q38 106 24 88Z','#e07a8f',5.5)+eye(94,34,7)+L('M36 62q8 2 12 -4M62 92q0 -8 6 -10M88 74q8 -2 14 2',3),
 ()=>C(60,62,44,'#fff7dc',5.5)+C(60,62,22,'#7fd35a',4.5)+C(60,62,10,K,0)+L('M20 50q12 6 18 4M24 82q10 -4 14 -2M98 44q-10 8 -14 6M92 88q-6 -8 -10 -8',3,'#e8453c')+C(68,52,5,'#fff',0),
 ()=>P('M28 104Q18 76 30 60Q24 18 60 16Q96 18 90 60Q102 76 92 104Q84 86 78 104Q70 84 60 106Q50 84 42 104Q36 86 28 104Z','#8f6ad0',5.5)+eye(47,48,9)+eye(73,48,9)+P('M50 68h20l-10 10Z','#2a1a3a',3),
 ()=>P('M28 58Q26 18 60 18Q94 18 92 58Q90 74 78 78V96H42V78Q30 74 28 58Z','#d9f2c0',5.5)+C(46,54,10,'#2f7a34',0)+C(74,54,10,'#2f7a34',0)+C(46,54,4,'#d8ff7a',0)+C(74,54,4,'#d8ff7a',0)+L('M52 82V95M60 82V95M68 82V95M56 70l4 -8 4 8',4),
 ()=>P('M38 14H74V62Q104 66 106 86V100H34V62Z','#6b7a4a',5.5)+P('M34 100H106V110H34Z','#3a3a2a',4.5)+L('M52 30h18M52 44h18',4)+P('M84 72q10 -22 20 -8q4 10 -12 12Z','#e07a8f',4),
 ()=>P('M26 62Q24 30 60 28Q98 30 100 56Q102 84 74 92L84 106L58 98Q30 92 26 62Z','#e8613c',5.5)+L('M46 34q-6 26 4 54M66 30q-8 30 0 62M84 36q-6 24 -2 48',3.4)+eye(36,54,7)+L('M34 40Q18 22 8 28M40 36Q30 12 18 12',3.4)];
const FC=[['M38 48l18 8 -18 8ZM82 48l-18 8 18 8Z','M34 74Q60 100 86 74L76 76 70 84 62 77 54 86 48 77Z'],['M36 56a9 9 0 1 0 18 0ZM66 56a9 9 0 1 0 18 0Z','M46 78h28v12h-28Z'],['M36 62l10 -16 10 16ZM64 62l10 -16 10 16Z','M36 80Q60 66 84 80Q60 96 36 80Z'],['M34 46l22 12 -20 6ZM86 46l-22 12 20 6Z','M36 76l8 8 8 -8 8 8 8 -8 8 8 8 -8v10H36Z'],['M38 52h16v14H38ZM66 52h16v14H66Z','M40 82Q60 74 80 82Q74 94 60 94Q46 94 40 82Z'],['M40 46q14 6 10 20q-14 -4 -10 -20ZM80 46q-14 6 -10 20q14 -4 10 -20Z','M34 72Q40 98 60 98Q80 98 86 72Q60 88 34 72Z']],PC=['#e8762c','#c9a43a','#7f9a4a','#a8543a','#d9d2bd','#7a5aa8'];
A.ammo=FC.map((F,i)=>()=>P('M56 26q-4 -16 10 -20l6 7q-8 4 -6 14Z','#4d6b3a',4)+E(34,64,24,36,mix(PC[i],'#000000',.14),5)+E(86,64,24,36,mix(PC[i],'#000000',.14),5)+E(60,64,27,40,PC[i],5)+P(F[0],'#ffe27a',3)+P(F[1],'#ffe27a',3));
A.ruby=wrap(40,40,P('M10 6H30L38 16L20 36L2 16Z','#e3203f',3.2)+P('M10 6L14 16H26L30 6ZM14 16L20 36L26 16Z','#ff6b80',0)+L('M2 16H38M10 6L14 16L20 36L26 16L30 6',2));

/* ---------- NẠP HÌNH ---------- */
const M=new Map();
A.get=(key,mk,w)=>{let o=M.get(key);if(!o){o={c:null};M.set(key,o);const im=new Image();o.p=new Promise(r=>{im.onload=()=>{const c=document.createElement('canvas'),k=w/im.width;c.width=w;c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);o.c=c;r()};im.onerror=()=>{console.error('SVG lỗi',key);r()}});im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(mk())}return o.c};
A.ready=()=>Promise.all([...M.values()].map(o=>o.p));A.forget=t=>{for(const k of [...M.keys()])if(k.includes(t))M.delete(k)};
A.kit={K,st,P,L,C,E,R,wrap,face,teeth,stitch,eye};
A.icon=(type,i)=>wrap(120,120,A[type][i]());
})();
