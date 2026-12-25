/* MY HOSPITAL – bộ hình (window.HA): nhân vật, dụng cụ, phòng từng khoa. Cần avatar.js (GZ) + gallery-kit.js (GA). */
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
/* ================= DỤNG CỤ THÊM (tâm 0,0 · 100×100) ================= */
const line=(d,c,w)=>P(d,'none',w+5)+`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
I.tablets=R(-34,-26,68,54,'#dfe6ee',8)+[[-17,-10],[17,-10],[-17,13],[17,13]].map(([a,b])=>`<ellipse cx="${a}" cy="${b}" rx="12" ry="8" fill="#fff" ${S(3)}/><path d="M${a} ${b-7} V${b+7}" ${S(2)}/>`).join('');
I.syrup=R(-30,-14,40,56,'#c0392b',9)+R(-22,-34,24,22,'#fff',5)+R(-30,2,40,24,'#ffe9f1',0,3)+T(-10,21,'♥',20,RED)+line('M44 -36 L24 -4','#cfd6de',5)+E(20,4,13,8,'#ff8fb3',3.4);
I.wash=P('M-36 -30 H16 Q34 -30 34 -8 V0 H18 V-8 H-36Z','#cfd6de')+R(-20,-46,14,16,'#cfd6de',4,3.4)+[[26,16],[16,34],[36,34]].map(([a,b])=>P(`M${a} ${b-10} q-9 13 0 16 q9 -3 0 -16Z`,'#6cc8ff',3)).join('');
I.tea=P('M-30 -12 H22 V14 Q22 38 -4 38 Q-30 38 -30 14Z','#fff')+P('M22 -4 Q44 -4 42 12 Q38 24 20 22','none',4)+E(-4,-12,26,7,'#d98a3a',3)+P('M-14 -24 q-7 -8 0 -15 M4 -24 q-7 -8 0 -15','none',3.4);
I.bandage=E(-6,0,34,36,'#fff')+E(-6,0,13,14,'#f1dfc4',3.4)+P('M28 6 Q46 14 42 40 L16 36','#fff')+P('M-30 -14 Q-20 -30 0 -30 M-22 22 Q-10 30 6 28','none',2.4,'opacity=".5"');
I.cotton=C(-16,4,19,'#fff')+C(14,6,20,'#fff')+C(-2,-14,20,'#fff')+`<circle cx="-2" cy="4" r="20" fill="#fff"/>`+P('M-14 -4 q6 6 12 0 M4 12 q6 6 12 0','none',2.4,'opacity=".4"');
I.cream=`<g transform="rotate(-24)">${P('M-24 -36 H24 L15 28 H-15Z','#fff')}${R(-24,-44,48,11,'#dfe6ee',3,3.4)}${R(-11,28,22,16,TEAL,4)}<rect x="-16" y="-16" width="32" height="14" rx="4" fill="${TEAL}"/>${cross(0,10,8,RED,0)}</g>`;
I.tweezers=line('M-4 -42 L-22 34','#cfd6de',7)+line('M4 -42 L22 34','#cfd6de',7)+R(-10,-48,20,16,'#9aa3ad',6);
I.needle=line('M-34 34 L26 -26','#cfd6de',4)+E(30,-30,5,7,'#fff',3)+`<path d="M32 -34 C50 -48 30 -58 14 -46 C-10 -30 -34 -46 -38 -20 C-40 0 -20 0 -18 14" fill="none" stroke="#3567c9" stroke-width="4" stroke-linecap="round"/>`;
I.mirror=line('M12 12 L40 42','#cfd6de',7)+C(-8,-10,25,'#cfd6de')+C(-8,-10,18,'#bfeaff',3)+hi('M-18 -14 q4 -9 12 -9',4,.9);
I.brush=`<g transform="rotate(-38)">${R(-48,2,96,13,BLU,6)}${R(14,-14,32,17,'#fff',3,3.4)}${P('M20 -13 V2 M27 -13 V2 M34 -13 V2 M41 -13 V2','none',2)}${P('M14 -15 q8 -12 16 -3 q8 -10 16 3Z','#7be0c8',3)}</g>`;
I.drill=`<g transform="rotate(-35)">${R(-50,-9,62,18,'#dfe6ee',8)}${P('M12 -8 L28 -5 V5 L12 8Z','#9aa3ad',3.4)}${P('M28 0 H46','none',5)}${P('M34 -4 l4 8 M41 -4 l4 8','none',2.6)}</g>`+P('M-40 30 Q-54 40 -46 48','none',5);
I.filling=R(-32,-4,64,38,'#dfe6ee',8)+P('M-24 -4 C-24 -30 24 -30 24 -4Z','#fff')+P('M-10 -14 q8 -6 18 0','none',3,'opacity=".5"')+T(0,24,'✦',22,TEAL);
I.pliers=line('M-8 -8 L-26 42','#cfd6de',8)+line('M8 -8 L26 42','#cfd6de',8)+P('M-10 -4 C-22 -22 -16 -42 -4 -46 L-4 -28 L4 -28 L4 -46 C16 -42 22 -22 10 -4Z','#9aa3ad')+C(0,-6,6,'#fff',3);
I.gloves=P('M-24 42 V8 C-38 -4 -40 -18 -32 -20 C-26 -20 -24 -8 -20 -6 V-34 a7 7 0 0 1 14 0 V-40 a7 7 0 0 1 14 0 V-36 a7 7 0 0 1 14 0 V-22 a7 7 0 0 1 13 0 V14 L24 42Z','#8fdcff')+R(-26,32,52,13,'#5bc0eb',5,3.4)+P('M-6 -32 V-8 M8 -34 V-8 M22 -28 V-6','none',2.6);
I.cast=P('M-26 -42 H10 V10 H34 Q44 12 42 32 H-26Z','#fff')+P('M-26 -26 L10 -18 M-26 -6 L10 2 M-26 14 L20 26','none',2.6,'opacity=".45"')+T(-8,2,'♥',20,RED);
I.crutches=[-1,1].map(k=>`<g transform="translate(${k*17} 0) rotate(${k*7})">${line('M0 -34 V42','#d99a5b',6)}${R(-13,-46,26,12,'#8a5a32',5,3.4)}${R(-9,-8,18,8,'#8a5a32',3,3)}</g>`).join('');
I.sling=P('M-34 -10 L34 -20 L26 24 Q-4 36 -30 22Z','#8fdcff')+P('M-34 -10 Q-10 -50 6 -46 Q28 -42 34 -20','none',5)+P('M-24 4 L26 -4','none',2.6,'opacity=".5"')+C(34,2,9,'#ffe2cc',3.4);
I.torch=`<g transform="rotate(-45)">${R(-44,-10,48,20,'#3a3f4a',6)}${P('M4 -12 L20 -20 V20 L4 12Z','#3a3f4a')}<path d="M24 -20 L52 -32 V32 L24 20Z" fill="#ffe58a" opacity=".85"/>${R(-26,-14,12,6,YEL,2,2.6)}</g>`;
const bot=(c,t)=>R(-20,-2,40,42,c,9)+P('M-12 -2 L-6 -26 H6 L12 -2Z','#fff')+P('M-3 -26 L0 -40 L3 -26Z','#dfe6ee',3)+t;
I.drops=bot('#5bc0eb',P('M-13 19 Q0 6 13 19 Q0 32 -13 19Z','#fff',2.8)+C(0,19,5,K,0));
I.eardrops=bot('#ffb02e',P('M-5 30 C-14 18 -8 6 2 6 C12 6 14 18 6 22 C2 26 4 32 -2 32','#fff',2.8));
I.spray=R(-20,-6,36,48,'#3fb68b',9)+R(-14,-24,24,18,'#fff',4)+P('M10 -20 H32 V-12 H10','#fff',3.4)+[[40,-22],[46,-12],[40,-4]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="3.4" fill="#6cc8ff"/>`).join('')+cross(-2,18,11,'#fff',0);
I.chart=R(-32,-46,64,92,'#fff',5)+T(0,-20,'E',30)+T(0,2,'F P',20)+T(0,18,'T O Z',14)+T(0,31,'L P E D',10)+P('M-22 38 H22','none',3);
I.glasses=C(-22,2,18,'#d8f3ff')+C(22,2,18,'#d8f3ff')+P('M-4 0 Q0 -5 4 0 M-40 -2 L-48 -12 M40 -2 L48 -12','none',5)+hi('M-30 -4 q4 -7 10 -7',4,.95)+hi('M14 -4 q4 -7 10 -7',4,.95);
I.bud=line('M-32 32 L30 -30','#dfe6ee',5)+`<g transform="rotate(-45)">${E(46,0,14,8.5,'#fff',3.4)}${E(-46,0,14,8.5,'#fff',3.4)}</g>`;
I.robot=R(-34,-6,68,36,'#dfe6ee',12)+R(-24,-36,48,34,'#fff',12)+C(-9,-20,5,TEAL,2.6)+C(9,-20,5,TEAL,2.6)+P('M-6 -10 q6 5 12 0 M0 -36 V-46','none',3)+C(0,-48,4,RED,2.6)+C(-20,34,8,'#3a3f4a',3)+C(20,34,8,'#3a3f4a',3);
I.chair=R(-30,-40,60,38,TEAL,8)+R(-36,0,72,16,TEAL,7)+P('M-26 16 V42 M26 16 V42 M-36 42 H-16 M16 42 H36','none',5);
I.cab=R(-40,-44,80,88,'#fff',6)+R(-32,-36,64,34,'#cdf1ff',3,3)+R(-24,-24,12,20,'#ffa62b',3,2.6)+R(-6,-20,12,16,RED,3,2.6)+R(12,-26,12,22,BLU,3,2.6)+R(-32,6,64,30,'#e9eef4',3,3)+cross(0,21,9,RED,0);
/* ================= PHÒNG CHUYÊN KHOA ================= */
/* bảng đèn X-quang */
const boneArt={skull:s=>I.skull(s),
 rib:s=>`<g transform="scale(${s})" fill="none" stroke="#dff6ff" stroke-width="5" stroke-linecap="round"><path d="M0 -34 V36" stroke-width="8"/>${[-24,-10,4,18].map((y,i)=>`<path d="M-4 ${y} C-${26+i*2} ${y-10} -${32+i*2} ${y+10} -${20+i} ${y+16} M4 ${y} C${26+i*2} ${y-10} ${32+i*2} ${y+10} ${20+i} ${y+16}"/>`).join('')}</g>`,
 leg:s=>`<g transform="scale(${s}) rotate(12)" fill="#dff6ff"><path d="M-8 -40 h16 q8 6 0 12 l-3 52 q9 6 2 14 h-14 q-7 -8 2 -14 l-3 -52 q-8 -6 0 -12z"/></g>`,
 hand:s=>`<g transform="scale(${s})" stroke="#dff6ff" stroke-width="6" stroke-linecap="round" fill="none"><path d="M-16 8 L-22 -20 M-6 4 L-8 -32 M5 4 L6 -34 M15 8 L20 -24 M-18 20 L-34 4 M-6 14 V38 M8 14 V38"/><circle cx="0" cy="12" r="10" fill="#dff6ff" stroke="none"/></g>`};
const lbox=(x,y,w,h,b,s)=>R(x-6,y-6,w+12,h+12,'#dfe6ee',6,3.6)+R(x,y,w,h,'#1d4468',3,3)+`<rect x="${x+3}" y="${y+3}" width="${w-6}" height="${h-6}" fill="#3b82b8" opacity=".35"/>`+G(x+w/2,y+h/2,1,boneArt[b](s))+`<rect x="${x+w/2-12}" y="${y-10}" width="24" height="7" rx="3" fill="#6b7280"/>`;
const monitor=(x,y,s=1,c='#35d07f')=>G(x,y,s,P('M0 26 V44 M-16 44 H16','none',5)+R(-42,-30,84,58,'#3a3f4a',7,3.6)+R(-36,-24,72,40,'#0f1d2b',3,2.4)+`<path d="M-34 0 h14 l5 -14 l8 26 l6 -18 l4 6 h30" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/><text x="24" y="12" font-size="11" fill="#ffd23f" font-weight="800" font-family="sans-serif">98</text>`);
const poster=(x,y,w,h,t,art,c='#fff')=>R(x,y,w,h,c,3,3)+art+`<rect x="${x+2}" y="${y+h-24}" width="${w-4}" height="22" fill="#eef3f8"/>`+T(x+w/2,y+h-8,t,12,'#3a4a5a');
const wallCab=(x,y,w,h,seed=3)=>{const r=GA.rng(seed),n=Math.floor((w-16)/24);let s=R(x,y,w,h,'#fff',5,3.6)+R(x+7,y+7,w-14,h-14,'#dff4ff',3,2.6);[0,1].forEach(j=>{const yy=y+7+(j+1)*(h-14)/2-2;for(let i=0;i<n;i++){const hh=14+r()*(h/2-34);s+=`<rect x="${x+12+i*24}" y="${yy-hh}" width="${13+r()*5}" height="${hh}" rx="3" fill="${['#ffa62b','#e8453c','#5bc0eb','#fff','#7be0a0','#b48cf2'][r()*6|0]}" ${S(2.2)}/>`}s+=`<path d="M${x+7} ${yy} H${x+w-7}" ${S(2.6)}/>`});return s+P(`M${x+w/2} ${y+7} V${y+h-7}`,'none',3)+hi(`M${x+18} ${y+h-20} L${x+34} ${y+18}`,5,.6)};
const counter=(x,y,w,h,c='#e9eef4')=>R(x,y,w,h,'#fff',3,3.6)+[...Array(Math.max(1,Math.round(w/62)))].map((_,i,a)=>{const ww=w/a.length;return R(x+i*ww+5,y+16,ww-10,h-22,c,3,2.6)+`<path d="M${x+i*ww+ww/2-9} ${y+28} h18" ${S(3)}/>`}).join('')+R(x-5,y-8,w+10,14,'#b9c4cf',4,3.6);
const sink=(x,y)=>line(`M${x} ${y} V${y-26} Q${x} ${y-38} ${x+16} ${y-38} V${y-30}`,'#cfd6de',5)+R(x-28,y-20,16,20,'#8fdcff',4,2.8)+`<path d="M${x-20} ${y-20} v-7 h-8" fill="none" ${S(3)}/>`;
const skeleton=(x,y,s)=>G(x,y,s,P('M0 -210 V-230 M-26 0 H26 M30 0 V-216 H0','none',5)+`<g fill="none" stroke="${K}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"><path d="M0 -160 V-84 M-26 -148 H26 M-26 -148 L-36 -108 L-34 -74 M26 -148 L36 -108 L34 -74 M-15 -78 L-17 -44 L-15 -10 M15 -78 L17 -44 L15 -10"/></g><g fill="none" stroke="#fdf6e3" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"><path d="M0 -160 V-84 M-26 -148 H26 M-26 -148 L-36 -108 L-34 -74 M26 -148 L36 -108 L34 -74 M-15 -78 L-17 -44 L-15 -10 M15 -78 L17 -44 L15 -10"/></g>`+[-136,-122,-108].map((a,i)=>P(`M-${20-i*2} ${a} Q0 ${a+9} ${20-i*2} ${a}`,'none',8)+`<path d="M-${20-i*2} ${a} Q0 ${a+9} ${20-i*2} ${a}" fill="none" stroke="#fdf6e3" stroke-width="4" stroke-linecap="round"/>`).join('')+P('M-20 -90 Q0 -76 20 -90 L14 -72 H-14Z','#fdf6e3',3)+G(0,-184,.74,P('M-36 -8 C-37 -50 37 -50 36 -8 C36 8 27 14 24 22 Q20 36 0 36 Q-20 36 -24 22 C-27 14 -36 8 -36 -8Z','#fdf6e3',4.6)+E(-14,-2,8,9,K,0)+E(14,-2,8,9,K,0)+P('M-13 19 Q0 30 13 19','none',4)));
const tooth=(x,y,s)=>G(x,y,s,I.tooth);
const eyeArt=(x,y,s)=>G(x,y,s,P('M-44 0 Q0 -40 44 0 Q0 40 -44 0Z','#fff',3.6)+C(0,0,18,'#5bc0eb',3)+C(0,0,8,K,0)+C(5,-6,4,'#fff',0));
const earArt=(x,y,s)=>G(x,y,s,P('M-14 40 C-34 10 -40 -40 4 -44 C44 -46 46 -4 24 12 C10 22 16 44 -2 46 C-10 46 -12 44 -14 40Z','#ffd9bd',3.8)+P('M-12 -6 C-14 -30 24 -32 22 -8 C20 4 4 6 6 20','none',3.6));
/* phòng: x<440 = khu chờ, x≥440 = khu chữa bệnh. up = nâng cấp đã mua */
HA.wards=(id,up={},o={})=>{const D={nurse:['#eaf7f6','#c6e9e6',TEAL],doctor:['#edf3fb','#cbdff6',BLU],dentist:['#e9f8fc','#bfe9f5','#14a3c7'],aid:['#fdf1ef','#f8d5cf',RED],bones:['#f2effa','#dcd2f3','#7a5cc9'],eyes:['#eef8f1','#cdebd7',GRN],ent:['#fdf4ea','#fadfc2','#f07a2b'],er:['#f7eeee','#eccaca','#c8161d']}[id];
 let s=`<rect width="1200" height="600" fill="${D[0]}"/>`;
 /* trần + đèn */
 s+=`<rect width="1200" height="34" fill="#dfe6ec"/><path d="M0 34 H1200" ${S(3.4)}/>`+[120,470,760,1050].map(x=>R(x-70,8,140,16,'#fffdf0',4,2.8)+`<path d="M${x-70} 26 L${x-120} 190 H${x+120} L${x+70} 26Z" fill="#fffbe0" opacity=".28"/>`).join('');
 /* ốp tường + tay vịn */
 s+=`<rect y="318" width="1200" height="92" fill="${D[1]}"/><path d="M0 318 H1200" ${S(2.6)} opacity=".55"/>`+R(-6,340,1212,13,'#fff',5,3)+`<rect y="396" width="1200" height="16" fill="${D[2]}"/><path d="M0 396 H1200 M0 412 H1200" ${S(3)}/>`;
 /* sàn bóng */
 s+=`<rect y="412" width="1200" height="188" fill="#dfe5ea"/><rect y="412" width="1200" height="40" fill="#cfd7de"/>`+[90,330,560,800,1030].map(x=>`<path d="M${x} 412 L${x-60} 600 H${x+20} L${x+50} 412Z" fill="#fff" opacity=".3"/>`).join('')+`<path d="M0 500 H1200" stroke="${D[2]}" stroke-width="9" opacity=".32"/>`;
 /* khu chờ */
 s+=R(16,150,112,248,'#fff',4)+R(24,158,46,240,'#cdeefc',2,3)+R(74,158,46,240,'#cdeefc',2,3)+hi('M34 330 L58 190',7,.7)+hi('M84 330 L108 190',7,.7)+P('M64 270 V300 M80 270 V300','none',5)+R(34,116,76,26,'#1f9d55',4,3)+T(72,136,'ENTRANCE',13.5,'#fff');
 s+=HA.wallT(284,96,D[2],o.t||'');
 if(up.tv)s+=G(350,206,up.tv>1?1.15:.95,I.tv);else s+=poster(306,152,88,112,'WASH HANDS',G(350,196,.7,I.gloves));
 if(up.ac)s+=HA.aircon(214,184,.72)+(up.ac>1?HA.aircon(1142,62,.5):'');else s+=A.clock(212,196,31,9,20,D[2]);
 s+=R(148,262,30,46,'#fff',5,3)+R(154,270,18,12,'#8fdcff',2,2.2)+T(163,302,'gel',11);
 if(up.fish)s+=counter(330,356,92,58,'#cfe8f5')+G(376,322,.62,I.fish);else s+=HA.plant(410,424,.62,D[2]);
 s+=[...Array(3+(up.chair||0))].map((_,i)=>{const x=HA.seatX(i);return R(x-31,392,62,48,D[2],8,3.6)+R(x-34,440,68,13,D[2],6,3.6)}).join('')+P(`M34 459 H${HA.seatX(2+(up.chair||0))+36} M60 459 V486 M${HA.seatX(2+(up.chair||0))+8} 459 V486`,'none',7);
 /* vách kính ngăn khu */
 s+=R(436,214,12,212,'#b9c4cf',2,3)+`<rect x="448" y="222" width="22" height="190" fill="#cdeefc" opacity=".55"/><path d="M470 222 V412 M448 222 H470" ${S(2.6)}/>`;
 /* thiết bị theo khoa (x 490–1180, y 60–230) */
 const Q={nurse:()=>wallCab(500,66,190,120,5)+poster(724,64,96,124,'36–37.5°C',G(772,112,.86,I.thermo))+R(856,58,34,140,'#fff',3,3)+[...Array(7)].map((_,i)=>`<path d="M856 ${184-i*18} h${i%2?10:17}" ${S(2.6)}/>`).join('')+T(873,54,'HEIGHT',12)+wallCab(924,66,150,120,9),
  doctor:()=>lbox(506,72,104,116,'skull',1.15)+lbox(632,72,104,116,'rib',1.25)+poster(770,64,96,124,'YOUR HEART',HA.heart(818,108,1.9))+wallCab(900,66,180,120,7),
  dentist:()=>poster(500,60,104,130,'HAPPY TEETH',tooth(552,110,.98))+wallCab(632,66,170,120,11)+lbox(836,72,104,110,'skull',1.05)+poster(972,60,104,130,'BRUSH 2×',G(1024,110,.9,I.brush)),
  aid:()=>R(500,62,120,124,RED,8)+C(560,124,38,'#fff',3.4)+cross(560,124,24)+wallCab(650,66,200,120,13)+poster(884,62,100,126,'BANDAGES',G(934,110,.9,I.bandage))+R(1014,66,66,116,'#fff',5,3.4)+[0,1,2,3].map(i=>R(1022,76+i*26,50,18,['#ffd23f','#ff8fb3','#8fdcff','#7be0a0'][i],3,2.6)).join(''),
  bones:()=>skeleton(538,404,1.18)+lbox(606,72,104,116,'leg',1.2)+lbox(732,72,104,116,'hand',1.25)+lbox(858,72,104,116,'rib',1.2)+R(1000,72,86,110,'#fff',5,3.4)+[0,1,2].map(i=>`<path d="M${1016+i*26} 90 V166" ${S(9)}/><path d="M${1016+i*26} 90 V166" stroke="#d99a5b" stroke-width="4.4" stroke-linecap="round"/>`).join(''),
  eyes:()=>R(500,56,112,146,'#fffef5',4)+R(494,50,124,12,'#9aa3ad',3,3)+T(556,102,'E',44)+T(556,128,'F P',26)+T(556,150,'T O Z',20)+T(556,168,'L P E D',15)+T(556,184,'P E C F D',11)+poster(646,60,116,128,'YOUR EYE',eyeArt(704,110,1.05))+R(796,64,286,118,'#fff',5)+[0,1,2,3,4,5].map(i=>G(842+(i%3)*96,100+(i/3|0)*50,.72,I.glasses.replace(/#d8f3ff/g,['#d8f3ff','#ffe0ec','#fff0c2','#d8f5e2','#e4dcff','#ffdcd2'][i]))).join(''),
  ent:()=>poster(500,60,108,130,'YOUR EAR',earArt(554,110,.95))+wallCab(640,66,180,120,17)+poster(852,60,108,130,'SAY AHH!',P('M876 108 a30 30 0 0 1 60 0 a30 34 0 0 1 -60 0Z','#8f1d2c',3.6)+P('M886 126 q20 -18 40 0 q-20 16 -40 0Z','#ff8a8a',2.8))+R(990,68,92,112,'#fff',5,3.4)+[0,1,2].map(i=>R(998,78+i*33,76,26,'#ffe9d2',3,2.6)+C(1036,91+i*33,3.4,K,0)).join(''),
  er:()=>R(500,58,330,46,'#c8161d',6)+T(665,92,'EMERGENCY ROOM',30,'#fff')+monitor(550,158,1.05)+monitor(664,158,1.05,'#5bc0eb')+monitor(778,158,1.05,'#ffd23f')+wallCab(868,62,190,126,19)}[id];
 s+=Q();
 return s};
HA.wallT=(x,y,c,t)=>t?P(`M${x-90} 34 V${y-34} M${x+90} 34 V${y-34}`,'none',4)+R(x-Math.max(110,t.length*8.6+22),y-36,Math.max(220,t.length*17.2+44),46,c,9)+T(x,y-3,t,27,'#fff'):'';
HA.seatX=i=>66+i*82;
HA.monitor=monitor;
/* giường / ghế khám. kind: bed | dental | exam */
HA.bayKind=id=>id==='dentist'?'dental':(id==='eyes'||id==='ent')?'exam':'bed';
const spread=(x,s,c)=>P(`M${x-112*s} ${-262*s} H${x+112*s}`,'none',6)+[-1,1].map(k=>P(`M${x+k*112*s} ${-262*s} C${x+k*104*s} ${-180*s} ${x+k*122*s} ${-100*s} ${x+k*110*s} ${-24*s} H${x+k*88*s} C${x+k*96*s} ${-110*s} ${x+k*84*s} ${-190*s} ${x+k*90*s} ${-262*s}Z`,c,3.4)+P(`M${x+k*101*s} ${-256*s} V${-32*s}`,'none',2.2,'opacity=".35"')).join('');
HA.bay=(kind,x,y,s,o={})=>{const c=o.c||'#5bc0eb';let g='';
 if(kind==='bed'){g=G(x,y,1,spread(0,s,o.cur||'#bfe3f2'))+G(x,y,s,HA.monitor(-84,-262,.52)+HA.bed(0,0,{p:o.p,ex:o.ex,c:o.dirty?'#d9cdb8':c,n:o.n}))}
 else{const dent=kind==='dental';g=G(x,y,s,E(0,3,88,11,'rgba(0,0,0,.18)',0)+(dent?line('M92 -4 V-250 Q92 -276 62 -276 H34','#dfe6ee',7)+P('M4 -290 H56 L64 -262 H-4Z','#fff')+E(30,-261,30,7,'#fff6a8',3)+(o.on?'<path d="M2 -258 L-46 -120 H86 L58 -258Z" fill="#fff6a8" opacity=".35"/>':''):HA.monitor(-86,-210,.56)+P('M-86 -186 V0','none',5))+
   R(-42,-222,84,40,c,14)+R(-54,-190,108,132,c,18)+P('M-34 -170 H34','none',3,'opacity=".3"')+(o.p?fig(o.p,0,-16,196,{sit:1,mid:o.ex||'',l:o.l||'down',r:o.r||'down'}):'')+R(-64,-62,128,28,c,11)+R(-78,-104,20,58,'#e9eef4',8,3.6)+R(58,-104,20,58,'#e9eef4',8,3.6)+R(-14,-34,28,22,'#9aa3ad',3,3.6)+R(-52,-14,104,14,'#6b7280',6,3.6)+(dent?R(-132,-128,62,11,'#cfd6de',4,3.4)+P('M-101 -117 V-4 M-120 -4 H-82','none',5)+G(-116,-138,.24,I.mirror)+G(-90,-138,.24,I.pliers):'')+C(0,-7,0,'#fff',0)+(o.n?C(0,-48,14,'#fff',3)+T(0,-41,o.n,18):''))}
 if(o.dirty)g+=G(x,y,s,(kind==='bed'?[[-40,-70],[30,-88],[14,-52],[-14,-150]]:[[-20,-120],[24,-96],[4,-150]]).map(([a,b],i)=>P(`M${a-14} ${b} q4 -14 15 -9 q16 0 12 12 q-4 12 -15 8 q-14 2 -12 -11Z`,i%2?'#a98a5e':'#8fae6a',2.8)).join(''));
 return g};
})();
