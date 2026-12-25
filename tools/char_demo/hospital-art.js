/* MY HOSPITAL – bộ hình cho game bệnh viện (window.HA). Cần avatar.js (GZ) + gallery-kit.js (GA). Toạ độ cảnh 1200×750. */
(function(){
const {K,S,R,P,C,E,G,A,hi,sh,glow,fig}=GA;const HA=window.HA={};
const T=(x,y,t,sz=22,f=K,anc='middle',w=800)=>`<text x="${x}" y="${y}" font-size="${sz}" font-weight="${w}" fill="${f}" text-anchor="${anc}" font-family="'Baloo 2',sans-serif">${t}</text>`;
const RED='#e8453c',GRN='#2fa866',YEL='#ffd23f',BLU='#3f7fd8',TEAL='#27b3ad',CREAM='#fffaf0';

/* ---------- NHÂN VẬT ---------- */
/* mũ y tá, ống nghe, mặt sốt… vẽ trong hệ toạ độ GZ (200×276), đặt qua opt.mid */
const X={};
X.cap=P('M66 52 C64 30 78 20 100 20 C122 20 136 30 134 52 Q100 40 66 52Z','#fff',3.6)+P('M100 26 v16 M92 34 h16','none',9)+`<path d="M100 26 v16 M92 34 h16" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>`;
X.steth=`<path d="M84 144 C82 168 92 180 100 180 C108 180 118 168 116 144" fill="none" ${S(8)}/><path d="M84 144 C82 168 92 180 100 180 C108 180 118 168 116 144" fill="none" stroke="#5bc0eb" stroke-width="3.6" stroke-linecap="round"/>`+P('M100 180 v14','none',6)+C(100,199,7,'#dfe6ee',3);
X.red='<ellipse cx="71" cy="110" rx="15" ry="11" fill="#ff5a4d" opacity=".75"/><ellipse cx="129" cy="110" rx="15" ry="11" fill="#ff5a4d" opacity=".75"/>';
X.thermo=`<g transform="translate(108 121) rotate(24)">${R(0,-4,46,8,'#fff',4,2.6)}<path d="M4 0 H34" stroke="${RED}" stroke-width="3" stroke-linecap="round"/></g>`;
X.pad=P('M66 74 C64 58 80 52 100 52 C120 52 136 58 134 74 Q100 84 66 74Z','#8fdcff',3.4)+P('M80 60 v14 M100 58 v18 M120 60 v14','none',2,'opacity=".4"');
X.stars=[[56,34],[146,36],[100,14]].map(([x,y])=>P(`M${x} ${y-9} l3 6 6 1 -5 4 2 7 -6 -4 -6 4 2 -7 -5 -4 6 -1z`,YEL,2.4)).join('');
X.scarf=P('M66 140 Q100 158 134 140 L136 154 Q100 172 64 154Z',RED,3.6)+P('M112 160 l10 34 14 -6 -10 -30Z',RED,3.4);
X.nose='<ellipse cx="102" cy="108" rx="7" ry="6" fill="#ff6a5e" opacity=".85"/>';
X.sling=P('M70 146 L134 206','none',9)+'<path d="M70 146 L134 206" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>'+P('M80 178 L144 184 L136 214 Q104 220 78 204Z','#fff',3.6);
HA.X=X;
HA.NURSE={hair:'bun',hairC:'#4a3326',top:'polo',topC:'#8fdcff',top2:'#fff',bottom:'skirt',pantsC:'#8fdcff',shoe:'#fff',face:'happy'};
HA.DOC={hair:'pig',hairC:'#1f1a17',top:'jacket',topC:'#ffffff',top2:'#8fdcff',bottom:'pants',pantsC:'#3567c9',shoe:'#1f1a17',face:'happy',acc:['clip']};
HA.nurse=(x,y,h,o={})=>fig(Object.assign({},HA.NURSE,o.o),x,y,h,Object.assign({mid:X.cap+(o.mid||'')},o));
HA.doc=(x,y,h,o={})=>fig(Object.assign({},HA.DOC,o.o),x,y,h,Object.assign({mid:X.steth+(o.mid||'')},o));
HA.P={
 mia:{hair:'long',hairC:'#4a3326',top:'heart',topC:'#ffd23f',top2:RED,bottom:'skirt',pantsC:'#ff8fb3',face:'sad'},
 ben:{build:'small',hair:'spiky',hairC:'#1f1a17',top:'stripe',topC:'#fff',top2:'#3fb68b',bottom:'shorts',pantsC:'#3567c9',shoe:RED,face:'sad'},
 tom:{hair:'bowl',hairC:'#8a5a32',top:'sweater',topC:'#ff8a2b',bottom:'jeans',shoe:'#fff',face:'sad',acc:['glasses']},
 gran:{hair:'curly',hairC:'#d9dde3',top:'cardigan',topC:'#b48cf2',bottom:'skirt',pantsC:'#8a5a9a',shoe:'#8a5a32',face:'sad',acc:['glasses'],skin:'#f8d1b0'},
 leo:{hair:'messy',hairC:'#c98a4a',top:'hoodie',topC:'#3fb68b',bottom:'pants',pantsC:'#1f1a17',shoe:'#fff',face:'sad'},
 lily:{hair:'braids',hairC:'#1f1a17',top:'sailor',topC:'#fff',top2:'#3567c9',bottom:'skirt',pantsC:'#3567c9',shoe:'#1f1a17',face:'sad',skin:'#e8b48c'}};
const PP=(k,f)=>Object.assign({},HA.P[k],f?{face:f}:{});HA.PP=PP;
/* đầu nhân vật nằm giường */
HA.head=(o,x,y,w,ex='')=>GZ.svg(o,'head').replace(/^<svg[^>]*>/,`<svg x="${x-w/2}" y="${y-w/2}" width="${w}" height="${w}" viewBox="34 14 132 132">`).replace(/<\/svg>$/,ex+'</svg>');

/* ---------- KHUNG CHỮ ---------- */
HA.bub=(x,y,t,w,o={})=>{const L=[].concat(t),sz=o.sz||23,lh=sz*1.12,h=L.length*lh+22,tx=o.tx??w*.3,d=o.d||1;/* tail đi xuống tới (x+tx, …) */
 const tail=o.up?`<path d="M${x+tx-13} ${y+3} L${x+tx+(o.lean||0)} ${y-22*d} L${x+tx+13} ${y+3}" fill="${o.c||'#fff'}" ${S(3.6)}/>`:`<path d="M${x+tx-13} ${y+h-3} L${x+tx+(o.lean||0)} ${y+h+22*d} L${x+tx+13} ${y+h-3}" fill="${o.c||'#fff'}" ${S(3.6)}/>`;
 return tail+R(x,y,w,h,o.c||'#fff',18,3.6)+(o.up?`<rect x="${x+tx-11}" y="${y}" width="22" height="7" fill="${o.c||'#fff'}"/>`:`<rect x="${x+tx-11}" y="${y+h-7}" width="22" height="7" fill="${o.c||'#fff'}"/>`)+L.map((s,i)=>T(x+w/2,y+11+lh*(i+.76),s,sz)).join('')};
const pill=(x,y,w,h,c,t,sz=20,tc=K)=>R(x+0,y+4,w,h,K,h/2,3)+R(x,y,w,h,c,h/2,3.4)+T(x+w/2,y+h/2+sz*.34,t,sz,tc);HA.pill=pill;
HA.btn=(x,y,w,h,t,c='#fff',o={})=>R(x,y+6,w,h,K,16,3)+R(x,y,w,h,c,16,3.8)+(o.icon?G(x+44,y+h/2,o.is||.5,o.icon):'')+T(o.icon?x+82:x+w/2,y+h/2+(o.sz||24)*.34,t,o.sz||24,o.tc||K,o.icon?'start':'middle')+(o.ok?C(x+w-8,y+4,17,GRN,3.4)+P(`M${x+w-16} ${y+4} l6 7 11 -13`,'none',9)+`<path d="M${x+w-16} ${y+4} l6 7 11 -13" fill="none" stroke="#fff" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>`:'');
HA.panel=(x,y,w,h,c=CREAM,r=22)=>R(x,y+7,w,h,K,r,3)+R(x,y,w,h,c,r,4);
HA.coin=(x,y,r=15)=>C(x,y,r,YEL,3)+C(x,y,r*.66,'#ffe58a',2)+T(x,y+r*.42,'$',r*1.15,'#a86a00');
HA.heart=(x,y,s,c=RED)=>G(x,y,s,P('M0 12 C-22 -4 -14 -20 -4 -16 Q0 -14 0 -9 Q0 -14 4 -16 C14 -20 22 -4 0 12Z',c,3));
/* cây sức khoẻ: v 0–100 */
HA.hp=(x,y,w,v,o={})=>{const c=v<35?RED:v<75?'#ffb02e':'#34c46f';return R(x,y,w,20,'#fff',10,3.4)+`<rect x="${x+3}" y="${y+3}" width="${Math.max(12,(w-6)*v/100)}" height="14" rx="7" fill="${c}"/><rect x="${x+8}" y="${y+5}" width="${Math.max(4,(w-6)*v/100-12)}" height="3.4" rx="1.7" fill="#fff" opacity=".6"/>`+HA.heart(x-2,y+11,.95,c)+(o.n?T(x+w+8,y+17,v+'%',19,K,'start'):'')};
HA.mood=(x,y,v)=>{const c=v<35?RED:v<65?'#ffb02e':'#34c46f';return R(x-38,y,76,14,'#fff',7,3)+`<rect x="${x-35}" y="${y+3}" width="${70*v/100}" height="8" rx="4" fill="${c}"/>`};

/* thanh trên cùng: cấp, ngày, kinh nghiệm, giờ, tiền */
HA.hud=(lv,role,o={})=>R(-6,-10,1212,76,CREAM,0,4)+pill(16,10,o.rw||210,42,o.c||'#8fdcff',`LEVEL ${lv} · ${role}`,21)+pill(16+(o.rw||210)+14,10,96,42,'#fff',o.day||'Day 2',20)+
 T(o.ex||380,39,'EXP',19,K,'start')+R((o.ex||380)+42,20,190,22,'#fff',11,3.4)+`<rect x="${(o.ex||380)+45}" y="23" width="${184*(o.exp||.6)}" height="16" rx="8" fill="#a970ff"/>`+
 pill(690,10,170,42,'#fff',o.pt||'Patients 3 / 8',20)+pill(874,10,104,42,'#ffe2df',o.time||'02:15',21,'#b3261e')+pill(992,10,192,42,'#fff3c4',`${o.coin||'120'} coins`,21).replace(/$/,'')+HA.coin(1016,31,14);

/* ---------- ĐỒ VẬT (tâm 0,0 · khoảng 100×100) ---------- */
const I=HA.I={};
const cross=(x,y,r,c=RED,o)=>`<path d="M${x-r*.34} ${y-r} h${r*.68} v${r*.66} h${r*.66} v${r*.68} h${-r*.66} v${r*.66} h${-r*.68} v${-r*.66} h${-r*.66} v${-r*.68} h${r*.66}z" fill="${c}" ${o===0?'':S(3)}/>`;HA.cross=cross;
I.medicine=R(-24,-22,48,66,'#b8563a',10)+R(-15,-42,30,22,'#fff',5)+R(-24,-6,48,32,'#fff',0,3)+cross(0,10,11,RED,0)+hi('M-16 -14 V36',4,.5);
I.vitc=R(-24,-24,48,68,'#ffa62b',10)+R(-20,-44,40,20,'#fff',6)+C(0,8,17,'#fff',3)+T(0,17,'C',26,'#f07a00')+C(38,36,9,'#ffd23f',3)+C(24,42,9,'#ffb02e',3);
I.water=P('M-22 -36 H22 L16 42 H-16Z','#eafaff')+P('M-19 -12 Q0 -20 19 -12 L15 39 H-15Z','#6cc8ff',0)+P('M-22 -36 H22 L16 42 H-16Z')+hi('M-12 -4 L-9 28',5,.8);
I.tissue=R(-38,-8,76,44,'#ff8fb3',8)+E(0,-6,24,7,'#c94f7c',3)+P('M-18 -6 C-20 -34 -6 -28 2 -46 C8 -30 22 -30 16 -6Z','#fff')+P('M-26 16 h52','none',3,'opacity=".3"');
I.plaster=`<g transform="rotate(-32)">${R(-46,-17,92,34,'#f2b27c',17)}${R(-16,-17,32,34,'#ffe0bd',0,3)}${[[-6,-6],[6,-6],[-6,6],[6,6]].map(([a,b])=>C(a,b,2,K,0)).join('')}</g>`;
I.icepack=P('M-36 -20 Q0 -40 36 -20 Q46 14 30 36 Q0 46 -30 36 Q-46 14 -36 -20Z','#8fdcff')+R(-14,-46,28,18,BLU,5)+P('M0 -8 v32 M-14 0 l28 16 M14 0 l-28 16','none',4);
I.bed=R(-50,-34,10,72,'#c9743b',4,3.4)+R(40,-14,10,52,'#c9743b',4,3.4)+R(-42,2,84,22,'#5bc0eb',6,3.4)+R(-40,-14,30,18,'#fff',7,3.4)+P('M-10 2 H42','none',3);
I.thermo=`<g transform="rotate(38)">${R(-9,-48,18,74,'#fff',9)}${C(0,34,16,RED)}<path d="M0 34 V-18" stroke="${RED}" stroke-width="7" stroke-linecap="round"/>${P('M9 -30 h-6 M9 -16 h-6 M9 -2 h-6','none',2.6)}</g>`;
I.steth=P('M-26 -40 C-30 0 -14 12 -4 12 C8 12 22 0 18 -40','none',10)+`<path d="M-26 -40 C-30 0 -14 12 -4 12 C8 12 22 0 18 -40" fill="none" stroke="#5bc0eb" stroke-width="4.4" stroke-linecap="round"/>`+P('M-4 12 C-4 44 28 44 34 22','none',9)+`<path d="M-4 12 C-4 44 28 44 34 22" fill="none" stroke="#5bc0eb" stroke-width="3.6"/>`+C(34,14,13,'#dfe6ee')+C(34,14,6,'#fff',2.6);
I.clip=R(-32,-40,64,84,'#c9743b',8)+R(-24,-28,48,64,'#fff',3,3)+R(-14,-48,28,16,'#9aa3ad',5,3)+P('M-14 -10 h28 M-14 4 h28 M-14 18 h18','none',4);
I.skull=(s=1)=>`<g transform="scale(${s})"><path d="M-37 -8 C-38 -50 38 -50 37 -8 C37 8 28 14 25 22 Q20 38 0 38 Q-20 38 -25 22 C-28 14 -37 8 -37 -8Z" fill="#dff6ff"/><ellipse cx="-14" cy="-2" rx="8" ry="9.5" fill="#17324f"/><ellipse cx="14" cy="-2" rx="8" ry="9.5" fill="#17324f"/><circle cx="-11.500" cy="-5" r="2.6" fill="#fff"/><circle cx="16.500" cy="-5" r="2.6" fill="#fff"/><path d="M-2 10 h4 l-2 3z" fill="#17324f" stroke="#17324f" stroke-width="2" stroke-linejoin="round"/><path d="M-13 20 Q0 32 13 20" fill="none" stroke="#17324f" stroke-width="3.400" stroke-linecap="round"/><path d="M-5 21.500 v5 M5 21.500 v5" stroke="#17324f" stroke-width="2.200"/></g>`;
I.xray=R(-44,-46,88,92,'#17324f',8)+I.skull(.9);
I.tooth=P('M-28 -30 C-16 -44 -8 -30 0 -30 C8 -30 16 -44 28 -30 C40 -14 26 10 22 34 C18 46 8 44 6 26 C4 12 -4 12 -6 26 C-8 44 -18 46 -22 34 C-26 10 -40 -14 -28 -30Z','#fff')+P('M-10 -12 q4 4 8 0 M6 -12 q4 4 8 0 M-6 0 q8 8 14 0','none',3.4);
I.syringe=`<g transform="rotate(-40)">${R(-34,-12,56,24,'#eafaff',5)}<rect x="-14" y="-9" width="34" height="18" fill="#7be0a0"/>${R(-34,-12,56,24,'none',5)}${P('M22 0 H50','none',4)}${P('M-34 0 H-50 M-52 -14 V14','none',7)}</g>`;
I.ac=R(-52,-26,104,44,'#fff',10)+P('M-40 6 H40','none',4)+C(38,-12,4,'#34c46f',2.4)+[-26,0,26].map(x=>`<path d="M${x} 24 q-7 7 0 13 q7 6 0 12" fill="none" stroke="#5bc0eb" stroke-width="5" stroke-linecap="round"/>`).join('');
I.tv=R(-50,-36,100,64,'#2b2f3a',8)+R(-42,-28,84,48,'#8fdcff',4,3)+P('M-20 14 q20 -34 40 0Z','#5fd08a',3)+C(20,-14,7,YEL,2.6)+P('M-22 38 H22 M0 28 V38','none',6);
I.fish=R(-48,-30,96,66,'#aee6ff',8)+P('M-48 -14 H48','none',3)+P('M-20 6 C-10 -8 8 -8 14 4 L28 -6 V16 L14 8 C6 18 -10 18 -20 6Z','#ff8a2b',3.2)+C(-10,3,2.6,K,0)+P('M34 34 q-8 -14 0 -22 q8 -12 0 -18','none',4)+R(-52,-38,104,12,'#3567c9',5,3.4);
I.sofa=R(-46,-30,92,44,RED,12)+R(-54,-10,22,42,RED,9)+R(32,-10,22,42,RED,9)+R(-34,6,68,24,'#ff7a6e',7)+P('M-42 34 v8 M42 34 v8','none',6);
I.xmach=R(-44,-44,14,88,'#dfe6ee',4)+R(-34,-40,64,16,'#dfe6ee',6)+R(10,-30,30,24,TEAL,6)+P('M18 -4 L8 24 M32 -4 L44 24','none',2.4,'stroke-dasharray="4 6"')+R(-26,22,76,16,'#fff',6);
I.amb=(s=1)=>`<g transform="scale(${s})">${R(-56,-34,72,58,'#fff',8)}${P('M16 -20 H38 L54 2 V24 H16Z','#fff')}${P('M22 -12 H35 L45 2 H22Z','#9fe0ff',3)}<rect x="-54" y="6" width="106" height="8" fill="${RED}"/>${cross(-20,-14,12,RED,0)}${R(-8,-46,20,12,'#3f9bff',4,3)}${C(-32,26,12,'#3a3f4a')}${C(-32,26,4.6,'#fff',2)}${C(32,26,12,'#3a3f4a')}${C(32,26,4.6,'#fff',2)}</g>`;
I.toy=C(-18,-28,11,'#c9874b')+C(18,-28,11,'#c9874b')+E(0,20,26,24,'#c9874b')+C(0,-12,25,'#d99a5b')+E(0,-4,11,8,'#fff3df',2.6)+C(-9,-17,3,K,0)+C(9,-17,3,K,0)+E(0,-7,3.6,2.6,K,0)+E(0,24,13,12,'#fff3df',0);
I.icecream=P('M-16 0 L0 44 L16 0Z','#e2a055')+C(0,-14,20,'#ff8fb3')+C(0,-36,6,RED,3);
I.lock=P('M-16 -4 V-20 C-16 -42 16 -42 16 -20 V-4','none',14)+`<path d="M-16 -4 V-20 C-16 -42 16 -42 16 -20 V-4" fill="none" stroke="#dfe6ee" stroke-width="6.5"/>`+R(-28,-8,56,46,YEL,10)+C(0,10,6,K,0)+P('M0 10 V24','none',5);

/* ---------- PHÒNG ---------- */
/* nền: tường màu trơn sọc dọc nhẹ + sàn sọc ngang (không ca rô) */
HA.room=(w,w2,f,fy=470,wood='#fff',f2)=>`<rect width="1200" height="750" fill="${w}"/>`+[...Array(15)].map((_,i)=>`<rect x="${i*84}" y="66" width="42" height="${fy-66}" fill="${w2}"/>`).join('')+`<rect y="${fy}" width="1200" height="${750-fy}" fill="${f}"/>`+[50,115,195].map(d=>fy+d<750?`<path d="M0 ${fy+d} H1200" stroke="${f2||'#000'}" stroke-width="4" opacity="${f2?1:.07}"/>`:'').join('')+R(-6,fy-16,1212,20,wood,0,3.6);
HA.sign=(x,y,w,t,c=RED,sz=30)=>P(`M${x-w/2+30} ${y} V${y-30} M${x+w/2-30} ${y} V${y-30}`,'none',4)+R(x-w/2,y,w,sz*1.65,c,14)+T(x,y+sz*1.17,t,sz,'#fff');
HA.plant=(x,y,s,c=RED)=>G(x,y,s,E(0,2,40,7,'rgba(0,0,0,.2)',0)+[[-34,-96,-34],[34,-96,34],[-16,-126,-12],[16,-126,12],[0,-104,0]].map(([a,b,r])=>`<ellipse cx="${a}" cy="${b}" rx="15" ry="36" transform="rotate(${r} ${a} ${b})" fill="#3fb68b" ${S(3.6)}/><path d="M${a} ${b-20} V${b+26}" transform="rotate(${r} ${a} ${b})" ${S(2)} opacity=".45"/>`).join('')+P('M-30 -56 L-22 0 H22 L30 -56Z',c)+R(-35,-68,70,16,c,5));
HA.chair=(x,y,c)=>R(x-46,y-104,92,74,c,14)+P(`M${x-36} ${y-6} V${y+26} M${x+36} ${y-6} V${y+26}`,'none',9)+R(x-52,y-34,104,24,c,10);
HA.door=(x,y,w,h,c,t)=>R(x-10,y-h-10,w+20,h+10,'#fff',8)+R(x,y-h,w,h,c,4)+R(x+w*.28,y-h+22,w*.44,h*.26,'#cdf1ff',8,3.4)+C(x+w-16,y-h*.45,6,YEL,3)+(t?T(x+w/2,y-h*.5,t,20,'#fff'):'');
/* giường nhìn thẳng, bệnh nhân nằm */
HA.bed=(x,y,o={})=>{const c=o.c||'#5bc0eb';let s=E(x,y+4,104,11,'rgba(0,0,0,.18)',0)+R(x-94,y-226,188,120,'#e9eef4',18)+R(x-82,y-214,164,96,o.hb||'#fff',12,3);
 s+=R(x-72,y-196,144,92,'#fff',22,3.6)+(o.p?HA.head(o.p,x,y-160,112,o.ex||''):P(`M${x-34} ${y-150} q34 14 68 0`,'none',3,'opacity=".3"'));
 s+=P(`M${x-88} ${y-112} Q${x} ${y-128} ${x+88} ${y-112} L${x+96} ${y-24} H${x-96}Z`,c)+P(`M${x-88} ${y-112} Q${x} ${y-128} ${x+88} ${y-112} L${x+90} ${y-86} Q${x} ${y-102} ${x-90} ${y-86}Z`,'#fff',3.6)+P(`M${x-44} ${y-84} L${x-50} ${y-28} M${x+44} ${y-84} L${x+50} ${y-28}`,'none',3,'opacity=".22"');
 if(o.p)s+=[[-40,1],[40,-1]].map(([a])=>C(x+a,y-104,10,o.p.skin||'#ffe2cc',3.4)).join('');
 return s+R(x-100,y-34,200,30,'#e9eef4',12)+(o.n?C(x,y-19,17,'#fff',3.4)+T(x,y-11,o.n,22):'')};
HA.drip=(x,y)=>P(`M${x} ${y} V${y-250} M${x-22} ${y} H${x+22} M${x} ${y-250} H${x+24}`,'none',5)+P(`M${x+10} ${y-244} h30 v38 q-15 16 -30 0Z`,'#bdeeff',3.4)+cross(x+25,y-222,8,RED,0)+P(`M${x+25} ${y-198} C${x+28} ${y-150} ${x+40} ${y-140} ${x+52} ${y-118}`,'none',2.6);
HA.aircon=(x,y,s=1)=>G(x,y,s,R(-90,-28,180,56,'#fff',14)+P('M-72 14 H72','none',4)+C(68,-10,5,'#34c46f',2.6)+T(46,-3,'24°',19,TEAL)+[-54,-18,18,54].map(a=>`<path d="M${a} 40 q-9 8 0 16 q9 8 0 16" fill="none" stroke="#8fdcff" stroke-width="6" stroke-linecap="round"/>`).join(''));
/* nhiệt kế lớn chia vùng: v = độ C (36–41) */
HA.bigThermo=(x,y,h,v)=>{const yy=t=>y+h-(t-36)/5*h;let s='';const w=64;
 s+=R(x-w/2,y-34,w,h+70,'#fff',32,5);[[36,37.5,'#a8ecc3'],[37.5,39,'#ffe08a'],[39,41,'#ffb1a8']].forEach(([a,b,c])=>s+=`<rect x="${x-24}" y="${yy(b)}" width="48" height="${yy(a)-yy(b)}" fill="${c}"/>`);
 for(let t=36;t<=41;t+=.5)s+=`<path d="M${x+24} ${yy(t)} h${t%1?-9:-16}" ${S(t%1?2.4:3.4)}/>`;for(let t=36;t<=41;t++)s+=T(x-w/2-10,yy(t)+8,t+'°',23,K,'end');
 s+=C(x,y+h+44,40,RED,5)+P(`M${x-11} ${y+h+30} V${yy(v)} a11 11 0 0 1 22 0 V${y+h+30}`,RED,3.6)+`<path d="M${x-11} ${y+h+18} h22 v24 h-22z" fill="${RED}"/>`+hi(`M${x-22} ${y+h+36} q2 -12 12 -16`,6,.7)+hi(`M${x-4} ${yy(v)+8} V${y+h}`,4,.5);
 return s};
/* toà nhà nhìn ngoài */
HA.building=(x,y,w,fl,c,t,o={})=>{const fh=o.fh||92,h=fl*fh+30;let s=E(x,y+4,w*.62,13,'rgba(0,0,0,.18)',0)+R(x-w/2,y-h,w,h,c,8)+sh(`M${x+w*.36} ${y-h+3} H${x+w/2-3} V${y-3} H${x+w*.36}Z`,.1);
 const n=o.n||4,gap=w/n;for(let f=1;f<fl;f++)for(let i=0;i<n;i++)s+=R(x-w/2+gap*i+gap*.2,y-h+34+(f-1)*fh,gap*.6,fh*.56,(i*3+f)%4===1?'#ffe9a0':'#bfeaff',6,3.4)+P(`M${x-w/2+gap*i+gap*.5} ${y-h+34+(f-1)*fh} v${fh*.56}`,'none',2.6);
 s+=R(x-w/2-12,y-h-12,w+24,22,o.r||RED,7);s+=R(x-36,y-78,72,78,'#8fdcff',4)+P(`M${x} ${y-78} V${y}`,'none',3.4)+P(`M${x-58} ${y-80} H${x+58} L${x+48} ${y-104} H${x-48}Z`,o.r||RED);
 if(fl===1)s+=[-1,1].map(k=>R(x+k*w*.33-22,y-82,44,44,'#ffe9a0',6,3.4)).join('');
 s+=C(x,y-h-34,30,'#fff')+cross(x,y-h-34,19);return s+(t?R(x-w*.44,y-h+(fl===1?-4:-6),0,0,'none',0,0):'')};
HA.svg=s=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750" width="1200" height="750">${s}</svg>`;
HA.T=T;Object.assign(HA,{RED,GRN,YEL,BLU,TEAL,CREAM});
})();
