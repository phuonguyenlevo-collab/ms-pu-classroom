/* 🐸 Hình vẽ cho game FROG JUMP: 6 chú ếch (mỗi hồ một màu), Mama Frog, lá sen từng hồ, phông 6 hồ, cá sấu, đom đóm…
   Tất cả là chuỗi SVG, gốc toạ độ = chân nhân vật / tâm lá sen. Khung cảnh 1200×620. */
(function(){
const O='#3a1f12';
const e=(cx,cy,rx,ry,f,x)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${x||''}/>`;
const p=(d,f,x)=>`<path d="${d}" fill="${f||'none'}" ${x||''}/>`;
const SO=`stroke="${O}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const so=w=>`stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const line=(d,c,w)=>p(d,'none',`stroke="${O}" stroke-width="${w+8}" stroke-linecap="round" stroke-linejoin="round"`)+p(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);

/* ---------- 6 chú ếch + mẹ ---------- */
const FROGS=[
 {n:'Lime', c:'#7ed348',d:'#58ab2e',l:'#eaf9c4',acc:'straw'},
 {n:'Skye', c:'#4db5ff',d:'#2a86d1',l:'#dff3ff',acc:'nightcap'},
 {n:'Mango',c:'#ff9d3c',d:'#db7216',l:'#fff0cf',acc:'bandana'},
 {n:'Berry',c:'#ff86b5',d:'#dd5a90',l:'#ffe9f2',acc:'scarf'},
 {n:'Plum', c:'#a67cf0',d:'#7c50cc',l:'#eee3ff',acc:'witch'},
 {n:'Goldie',c:'#ffd23f',d:'#dfa312',l:'#fff8d6',acc:'crown'},
];
const MAMA={n:'Mama',c:'#46c08a',d:'#2a9465',l:'#e0f8e8',acc:'mama'};
const ACC={
 straw:()=>e(0,-122,52,12,'#f6cf6a',SO)+p('M-28 -124 Q-26 -158 0 -158 Q26 -158 28 -124Z','#f6cf6a',SO)+p('M-28 -128 Q0 -118 28 -128 L27 -137 Q0 -128 -27 -137Z','#ff5f57'),
 nightcap:()=>p('M-36 -114 Q-20 -160 22 -152 Q58 -146 60 -112 Q40 -134 30 -116 Q0 -128 -36 -114Z','#3a4fc4',SO)+p('M-38 -112 Q0 -128 34 -113','none',`stroke="${O}" stroke-width="16" stroke-linecap="round"`)+p('M-38 -112 Q0 -128 34 -113','none','stroke="#fff" stroke-width="8" stroke-linecap="round"')+`<circle cx="60" cy="-104" r="10" fill="#ffe873" ${SO}/><circle cx="2" cy="-138" r="4" fill="#ffe873"/><circle cx="26" cy="-134" r="3" fill="#ffe873"/>`,
 bandana:()=>p('M-46 -106 Q0 -136 46 -106 Q0 -120 -46 -106Z','#e8453c',SO)+p('M44 -108 L72 -122 L66 -104 L78 -94 L48 -100Z','#e8453c',SO)+e(0,-119,4,4,'#fff')+e(-18,-116,3.5,3.5,'#fff')+e(18,-116,3.5,3.5,'#fff'),
 scarf:()=>p('M-42 -48 Q0 -30 42 -48 L40 -36 Q0 -18 -40 -36Z','#3bc0c9',SO)+p('M18 -36 L38 -40 L42 -6 L24 -4Z','#3bc0c9',SO)+p('M-56 -92 Q0 -196 56 -92','none',`stroke="${O}" stroke-width="13"`)+p('M-56 -92 Q0 -196 56 -92','none','stroke="#fff" stroke-width="5"')+`<circle cx="-54" cy="-86" r="15" fill="#fff" ${SO}/><circle cx="54" cy="-86" r="15" fill="#fff" ${SO}/>`,
 witch:()=>e(0,-120,50,10,'#4b2c82',SO)+p('M-28 -122 Q-8 -150 10 -186 Q14 -170 30 -172 Q20 -150 28 -122Z','#4b2c82',SO)+p('M-26 -125 Q0 -116 27 -125 L25 -136 Q0 -127 -20 -135Z','#ffb12e'),
 crown:()=>p('M-30 -118 L-36 -154 L-16 -138 L0 -162 L16 -138 L36 -154 L30 -118 Q0 -110 -30 -118Z','#ff5f7e',SO)+`<circle cx="0" cy="-130" r="6" fill="#fff"/><circle cx="-18" cy="-128" r="4" fill="#fff"/><circle cx="18" cy="-128" r="4" fill="#fff"/>`,
 mama:()=>`<g transform="translate(34 -124)">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-11" rx="8" ry="11" fill="#ff86b5" ${so(4)} transform="rotate(${a})"/>`).join('')}<circle r="7" fill="#ffd23f" ${so(3)}/></g>`+[-30,-18,-6,6,18,30].map(x=>`<circle cx="${x}" cy="${-42+Math.cos(x/20)*8}" r="6" fill="#fff" ${so(3)}/>`).join('')
};
function head(f,mood){const eye=x=>`<circle cx="${x}" cy="-103" r="20" fill="${f.c}" ${SO}/>`;
 const ey=x=>`<g class="eyo"><circle cx="${x}" cy="-104" r="13" fill="#fff" ${so(3)}/><circle cx="${x+(x<0?2:-2)}" cy="-103" r="8" fill="#1d1410"/><circle cx="${x+(x<0?5:1)}" cy="-107" r="3" fill="#fff"/></g><path class="eyc" d="M${x-11} -103 q11 9 22 0" fill="none" ${so(4.5)}/>`;
 const m=mood==='open'?p('M-24 -70 Q0 -64 24 -70 Q18 -42 0 -42 Q-18 -42 -24 -70Z','#a3283a',so(4))+e(0,-49,10,5,'#ff8fa3'):p('M-28 -70 Q0 -48 28 -70','none',so(4.5));
 return eye(-32)+eye(32)+e(0,-76,59,36,f.c,SO)+`<path d="M-30 -96 Q0 -106 30 -96 L30 -84 L-30 -84Z" fill="${f.c}"/>`+ey(-32)+ey(32)+e(-42,-68,9,6,'#ff7f8e','opacity=".75"')+e(42,-68,9,6,'#ff7f8e','opacity=".75"')+`<circle cx="-6" cy="-82" r="2.3" fill="${O}"/><circle cx="6" cy="-82" r="2.3" fill="${O}"/>`+m+ (ACC[f.acc]?`<g transform="translate(0 ${/straw|nightcap|bandana|witch/.test(f.acc)?-13:0})">${ACC[f.acc]()}</g>`:'')}
function frog(f,cls){
 const sit=e(0,2,58,13,'rgba(20,40,30,.28)')+e(-42,-22,27,22,f.d,SO)+e(42,-22,27,22,f.d,SO)+p('M-70 -2 q6 -10 20 -8 q16 0 18 8 q-18 9 -38 0Z',f.c,SO)+p('M70 -2 q-6 -10 -20 -8 q-16 0 -18 8 q18 9 38 0Z',f.c,SO)
  +e(0,-36,42,36,f.c,SO)+e(0,-28,27,25,f.l)+line('M-24 -38 Q-30 -18 -20 -4',f.c,10)+line('M24 -38 Q30 -18 20 -4',f.c,10);
 const air=line('M-24 -20 L-60 -2 L-38 22 L-58 34',f.d,13)+line('M24 -20 L60 -2 L38 22 L58 34',f.d,13)+e(0,-36,38,38,f.c,SO)+e(0,-30,25,27,f.l)+line('M-30 -46 L-64 -64',f.c,10)+line('M30 -46 L64 -64',f.c,10);
 return `<g class="fg ${cls||''}"><g class="fsit">${sit}${head(f)}</g><g class="fair">${air}${head(f,'open')}</g></g>`}

/* ---------- lá sen / tảng băng ---------- */
const PADC=[['#59c46a','#2f8f4a','#8ae08f','#3aa454'],['#2f9c94','#16605f','#6fe3cf','#1d7d78'],['#7dbb3c','#4b7f1c','#b4e06a','#5b9626'],null,['#6d8f4e','#3f5a34','#a6c47a','#547239'],['#4fbf83','#24805a','#a2efc1','#2f9a68']];
function pad(lv,o){o=o||{};if(lv===3)return ice();const [c,d,l,v]=PADC[lv];
 return `<g>${e(0,16,86,40,'rgba(0,30,50,.22)')}<path d="M-82 6 Q-82 -36 0 -38 Q18 -38 30 -34 L8 -2 L56 -26 Q82 -14 82 6 Q80 42 0 44 Q-80 42 -82 6Z" fill="${d}" ${SO}/><path d="M-78 -1 Q-78 -36 0 -38 Q18 -38 30 -34 L8 -4 L56 -26 Q78 -16 78 -1 Q76 32 0 34 Q-76 32 -78 -1Z" fill="${c}"/>${p('M4 -2 L-54 -18 M4 -2 L-66 8 M4 -2 L-34 26 M4 -2 L14 32 M4 -2 L52 20 M4 -2 L70 0 M4 -2 L-16 -34','none',`stroke="${v}" stroke-width="4" stroke-linecap="round"`)}${e(-38,-20,15,5,l,'opacity=".9"')}${lv===5?`<path d="M-78 -1 Q-76 32 0 34 Q76 32 78 -1" fill="none" stroke="#ffd23f" stroke-width="6" stroke-linecap="round"/>`:''}${lv===2?`<path d="M-78 -3 Q-76 30 0 32 Q76 30 78 -3" fill="none" stroke="#d98a9a" stroke-width="6" stroke-linecap="round"/>`:''}</g>`}
function ice(){return `<g>${e(0,20,92,40,'rgba(20,70,120,.22)')}<path d="M-86 -6 L-50 -36 L18 -40 L70 -28 L88 4 L74 34 L14 48 L-58 42 L-84 20Z" fill="#8fcdf0" ${SO}/><path d="M-83 -8 L-50 -36 L18 -40 L70 -28 L85 0 L66 20 L8 32 L-56 26Z" fill="#f1fbff"/><path d="M-50 -18 L-26 -26 M34 14 L56 6 M-14 18 L2 22" stroke="#bfe4f7" stroke-width="6" stroke-linecap="round"/></g>`}
const lotus=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})">${p('M0 6 Q-46 4 -44 -22 Q-20 -18 0 6 Q46 4 44 -22 Q20 -18 0 6Z',c||'#ff9cc2',SO)}${p('M0 6 Q-32 -20 -18 -44 Q-2 -26 0 6 Q32 -20 18 -44 Q2 -26 0 6Z',c||'#ff9cc2',SO)}${p('M0 6 Q-16 -30 0 -52 Q16 -30 0 6Z','#ffd3e4',SO)}</g>`;

/* ---------- cây cỏ hai bên bờ (cuộn theo khi ếch nhảy) ---------- */
const reed=(c)=>`<g class="sway">${line('M0 10 Q-6 -50 -18 -96',c||'#5da83a',7)}${line('M10 10 Q14 -60 8 -124',c||'#5da83a',7)}${line('M20 10 Q34 -40 48 -80',c||'#5da83a',7)}<rect x="-2" y="-150" width="19" height="46" rx="9" fill="#9a5b2e" ${SO}/><rect x="-28" y="-122" width="17" height="40" rx="8" fill="#9a5b2e" ${SO}/></g>`;
const rock=(a,b)=>p('M-62 18 Q-66 -22 -30 -34 Q8 -52 40 -26 Q68 -8 60 18 Q0 34 -62 18Z',a,SO)+p('M-40 -14 Q-20 -34 10 -32','none',`stroke="${b}" stroke-width="8" stroke-linecap="round"`);
const mush=(c)=>`${p('M-14 14 Q-18 -20 -10 -34 L12 -34 Q20 -10 16 14Z','#fff3dc',SO)}${p('M-46 -28 Q-40 -78 2 -78 Q46 -76 50 -28 Q0 -14 -46 -28Z',c,SO)}${e(-14,-52,8,6,'#fff','opacity=".85"')}${e(18,-46,7,5,'#fff','opacity=".85"')}${e(4,-66,5,4,'#fff','opacity=".85"')}`;
const mound=(c,h)=>p('M-64 20 Q-50 -2 0 -4 Q50 -2 64 20 Q0 34 -64 20Z',c,SO);
const palm=()=>`${mound('#f0cf8b')}<g class="sway">${line('M0 16 Q10 -60 -10 -120','#a86a3a',15)}${['M-10 -120 Q-60 -150 -96 -112 Q-54 -122 -10 -120Z','M-10 -120 Q-40 -176 -84 -166 Q-40 -150 -10 -120Z','M-10 -120 Q20 -178 66 -158 Q24 -150 -10 -120Z','M-10 -120 Q44 -146 78 -104 Q34 -118 -10 -120Z'].map((d,i)=>p(d,i%2?'#3fae52':'#58c765',SO)).join('')}</g>`;
const pine=()=>`${mound('#f6fcff')}${line('M0 16 L0 -10','#9a5b2e',12)}${p('M-56 0 Q0 16 56 0 L0 -62Z','#3d8f86',SO)}${p('M-44 -40 Q0 -28 44 -40 L0 -98Z','#4aa79c',SO)}${p('M-32 -76 Q0 -66 32 -76 L0 -128Z','#5cbdb0',SO)}${p('M-20 -96 Q-8 -88 0 -96 Q10 -88 20 -96 L0 -128Z','#fff')}${p('M-50 -4 Q-30 8 -14 0','none','stroke="#fff" stroke-width="9" stroke-linecap="round"')}${p('M-34 -44 Q-20 -36 -8 -42','none','stroke="#fff" stroke-width="8" stroke-linecap="round"')}`;
const snowman=()=>`<circle cx="0" cy="-18" r="34" fill="#fff" ${SO}/><circle cx="0" cy="-70" r="25" fill="#fff" ${SO}/><circle cx="-8" cy="-74" r="3.5" fill="${O}"/><circle cx="9" cy="-74" r="3.5" fill="${O}"/>${p('M0 -68 L22 -62 L0 -60Z','#ff9d3c',so(3))}${p('M-26 -52 Q0 -40 26 -52','none',`stroke="${O}" stroke-width="15" stroke-linecap="round"`)}${p('M-26 -52 Q0 -40 26 -52','none','stroke="#ff5f57" stroke-width="7" stroke-linecap="round"')}`;
const deadtree=()=>`${mound('#5d6b45')}${line('M0 18 Q-10 -40 4 -90 Q8 -130 -6 -160','#5a4468',22)}${line('M2 -80 Q34 -96 46 -132','#5a4468',11)}${line('M0 -60 Q-36 -74 -50 -112','#5a4468',11)}${line('M44 -120 Q60 -124 70 -140','#5a4468',5)}${e(-2,-46,8,12,'#33223f')}`;
const lantern=(c)=>`${e(0,14,44,12,'rgba(0,20,60,.2)')}${p('M-40 6 Q-34 -14 -22 -8 Q-12 -22 0 -10 Q12 -22 22 -8 Q34 -14 40 6 Q0 24 -40 6Z',c||'#ff9cc2',SO)}<circle cx="0" cy="-24" r="34" fill="#fff2a8" opacity=".35"/>${p('M-13 -8 Q-16 -40 0 -44 Q16 -40 13 -8Z','#ffe27a',SO)}${p('M0 -14 Q-7 -24 0 -34 Q7 -24 0 -14Z','#ff8a3c')}`;
const column=()=>`<rect x="-24" y="-130" width="48" height="146" rx="8" fill="#fff6e3" ${SO}/><rect x="-36" y="-146" width="72" height="24" rx="8" fill="#ffd23f" ${SO}/><rect x="-36" y="6" width="72" height="20" rx="8" fill="#ffd23f" ${SO}/>${p('M-10 -112 L-10 -4 M10 -112 L10 -4','none','stroke="#ecd9b4" stroke-width="6" stroke-linecap="round"')}`;
const DECOR=[
 [()=>reed(),()=>rock('#b9bfae','#dde2d2'),()=>lotus(0,0,1),()=>reed('#6fbf47'),()=>pad(0)+lotus(0,-4,.8,'#fff0f6')],
 [()=>reed('#2f7d6b'),()=>mush('#59d8ff'),()=>rock('#5a6796','#8593c4'),()=>lotus(0,0,1,'#b9a2ff'),()=>mush('#c08bff')],
 [()=>palm(),()=>rock('#a98d6a','#cdb28e'),()=>palm(),()=>reed('#3f8f36'),()=>rock('#a98d6a','#cdb28e')],
 [()=>pine(),()=>snowman(),()=>pine(),()=>rock('#d7ecf7','#fff'),()=>pine()],
 [()=>deadtree(),()=>mush('#ff6f91'),()=>rock('#77687f','#9d8ba6'),()=>deadtree(),()=>mush('#8be36b')],
 [()=>column(),()=>lantern(),()=>lotus(0,0,1.1),()=>column(),()=>lantern('#ffb36b')]
];

/* ---------- phông: trời + bờ xa + mặt nước ---------- */
const grad=(id,a)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${a.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const cloud=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c||'#fff'}"><ellipse rx="46" ry="18"/><circle cx="-16" cy="-12" r="19"/><circle cx="14" cy="-16" r="23"/></g>`;
const tree=(x,y,s,c,d)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-7" y="-20" width="14" height="30" fill="#8a5a32" ${so(4)}/><circle cx="0" cy="-48" r="34" fill="${c}" ${SO}/><circle cx="-10" cy="-58" r="10" fill="${d}"/></g>`;
const star=(x,y,r)=>`<circle class="tw" style="animation-delay:${(x*7%20)/10}s" cx="${x}" cy="${y}" r="${r}" fill="#fff6c4"/>`;
const bank=(c,d)=>p('M-10 146 L-10 112 Q150 92 330 108 Q520 122 700 106 Q900 90 1060 108 Q1150 116 1210 104 L1210 146 Q1000 158 800 146 Q560 134 330 150 Q140 160 -10 146Z',c,SO)+p('M-10 143 Q140 157 330 147 Q560 131 800 143 Q1000 155 1210 143','none',`stroke="${d}" stroke-width="7"`);
const SKY=[
 ()=>`<rect width="1200" height="160" fill="#bdeaff"/><circle cx="1050" cy="42" r="32" fill="#ffd94f" ${SO}/>${cloud(250,44,1)}${cloud(740,34,.8)}${p('M-10 130 Q140 30 330 120 Q520 20 760 118 Q960 40 1210 126Z','#a5dd7c')}${bank('#8fd45f','#c79a5c')}${tree(90,112,.9,'#5dbb52','#8fdc74')}${tree(180,110,.7,'#74c95a','#a5e383')}${tree(1000,108,.8,'#5dbb52','#8fdc74')}${tree(1110,114,1,'#74c95a','#a5e383')}${tree(420,114,.6,'#5dbb52','#8fdc74')}`,
 ()=>`<rect width="1200" height="160" fill="#27306f"/><circle cx="960" cy="52" r="36" fill="#fff3b8"/><circle cx="975" cy="44" r="31" fill="#27306f"/>${[60,140,230,330,420,520,640,730,820,1080,1150].map((x,i)=>star(x,18+(i*37%70),2+i%3)).join('')}${p('M-10 130 Q160 50 360 122 Q560 40 800 120 Q1010 56 1210 126Z','#1f4f63')}${bank('#256a5c','#163f47')}${tree(120,112,.95,'#1f7a5c','#2f9a74')}${tree(230,110,.7,'#23876a','#3aa884')}${tree(1080,112,1,'#1f7a5c','#2f9a74')}`,
 ()=>`<rect width="1200" height="160" fill="#ffe2a0"/>${p('M-10 130 L120 24 L260 124 L420 40 L600 126 L770 20 L960 122 L1090 46 L1210 126Z','#8cc7a0')}${p('M744 36 L770 20 L800 38 L784 60 L776 128 L752 128 L756 58Z','#d9f4ff')}${bank('#5fae3e','#a8713c')}${[60,170,300,900,1030,1150].map((x,i)=>`<g transform="translate(${x} 124) scale(${.6+i%2*.12})">${palm()}</g>`).join('')}`,
 ()=>`<rect width="1200" height="160" fill="#d5e9fb"/>${p('M-10 134 L90 40 L200 120 L340 22 L500 128 L660 46 L800 126 L960 28 L1110 124 L1210 60 L1210 140Z','#a9cdea')}${p('M340 22 L300 52 L326 62 L346 50 L372 66 L384 50Z M960 28 L920 58 L946 66 L966 54 L994 70 L1006 54Z M90 40 L62 66 L88 74 L104 62 L122 66Z','#fff')}${bank('#f6fcff','#c4e2f3')}${[80,190,1010,1120].map((x,i)=>`<g transform="translate(${x} 126) scale(${.55+i%2*.12})">${pine()}</g>`).join('')}`,
 ()=>`<rect width="1200" height="160" fill="#5b4a86"/><circle cx="260" cy="50" r="34" fill="#ffe9a6"/>${cloud(330,58,.9,'#7a67a8')}${cloud(860,40,1.1,'#6d5a9b')}${p('M-10 130 Q200 60 420 124 Q640 56 860 122 Q1040 70 1210 126Z','#43386b')}${bank('#5d6b45','#3b4430')}${[90,210,960,1110].map((x,i)=>`<g transform="translate(${x} 124) scale(${.5+i%2*.1})">${deadtree()}</g>`).join('')}`,
 ()=>`<rect width="1200" height="160" fill="#ffc7b0"/><circle cx="600" cy="96" r="60" fill="#fff0bd"/>${cloud(200,40,1,'#ffe1d6')}${cloud(980,34,1,'#ffe1d6')}${p('M-10 130 Q180 60 400 122 Q620 60 840 122 Q1020 66 1210 126Z','#e79ab0')}<g transform="translate(600 116)">${[[-120,60],[120,60],[-66,84],[66,84],[0,108]].map(([x,h])=>`<rect x="${x-24}" y="${-h}" width="48" height="${h}" fill="#fff6e3" ${so(4)}/><path d="M${x-32} ${-h} L${x} ${-h-34} L${x+32} ${-h}Z" fill="#ff7a9a" ${so(4)}/><rect x="${x-7}" y="${-h+16}" width="14" height="20" rx="7" fill="#ffd23f" ${so(3)}/>`).join('')}</g>${bank('#8ed19a','#e0b25c')}`
];
const WATER=[[[0,'#8fdcf5'],[1,'#3aa9dd']],[[0,'#2b5a92'],[1,'#17305f']],[[0,'#7fd9c4'],[1,'#2b9c9a']],[[0,'#bfe6fa'],[1,'#6fb6e4']],[[0,'#6f8f6a'],[1,'#39584f']],[[0,'#ffc3b4'],[.35,'#c79ad0'],[1,'#6c7fd0']]];
const GLOW=['#fff','#9fe6ff','#fff','#fff','#c9e79a','#ffe9c4'];
function bg(lv){let r='';for(let i=0;i<13;i++){const y=175+i*34,x=(i*397)%1100+50;r+=`<ellipse class="wv" style="animation-delay:-${i*.7}s" cx="${x}" cy="${y}" rx="${40+i*5}" ry="${3+i*.35}" fill="${GLOW[lv]}" opacity="${lv===1?.16:.3}"/>`}
 return `<defs>${grad('frW'+lv,WATER[lv])}</defs><rect y="120" width="1200" height="510" fill="url(#frW${lv})"/>${r}${SKY[lv]()}`}

/* ---------- con vật trong hồ ---------- */
const koi=(c)=>`<g opacity=".55">${p('M-34 0 Q-10 -18 26 -4 L46 -16 L44 14 L26 4 Q-8 18 -34 0Z',c)}${e(-6,-3,9,5,'#fff')}</g>`;
const turtle=()=>`${e(0,14,60,12,'rgba(0,30,60,.2)')}<circle cx="-52" cy="-10" r="17" fill="#9ed36a" ${SO}/><circle cx="-57" cy="-13" r="3.5" fill="${O}"/>${p('M-40 8 Q-36 -40 6 -40 Q46 -38 48 8 Q4 22 -40 8Z','#5a9a4a',SO)}${p('M-14 -20 L6 -28 L26 -18 L20 0 L-10 0Z','#86c46a',so(3))}`;
const duck=()=>`${e(0,14,54,12,'rgba(0,30,60,.2)')}${p('M-40 0 Q-44 26 4 22 Q50 20 54 -16 Q30 -8 10 -12 Q-20 -18 -40 0Z','#ffd94f',SO)}<circle cx="-30" cy="-24" r="23" fill="#ffd94f" ${SO}/><circle cx="-36" cy="-28" r="4" fill="${O}"/>${p('M-52 -22 L-72 -16 L-50 -10Z','#ff8a3c',SO)}`;
const croc=(open)=>`${e(10,22,130,16,'rgba(0,30,40,.25)')}${p('M150 6 Q110 -34 40 -34 Q-10 -36 -30 -20 L-30 22 Q60 34 150 6Z','#58a550',SO)}${[0,30,60,90].map(x=>p(`M${x} -33 L${x+13} -52 L${x+26} -30Z`,'#3d7f3b',so(4))).join('')}<g class="${open?'jaw':''}" >${p('M-20 -20 Q-60 -34 -118 -24 Q-130 -16 -118 -6 L-20 -2Z','#6dbb5f',SO)}${[-108,-90,-72,-54].map(x=>p(`M${x} -6 l7 12 l7 -12Z`,'#fff',so(2.5))).join('')}<circle cx="-24" cy="-36" r="15" fill="#6dbb5f" ${SO}/><circle cx="-26" cy="-37" r="8" fill="#fff" ${so(3)}/><circle cx="-29" cy="-36" r="4" fill="${O}"/><circle cx="-112" cy="-20" r="3" fill="${O}"/></g>${p('M-20 2 Q-70 6 -112 6 Q-120 18 -106 22 Q-60 28 -20 22Z','#4f9848',SO)}`;
/* cá sấu nằm ngang như lá sen, chở chữ trên lưng */
const crocPad=()=>`${e(0,20,100,34,'rgba(0,30,40,.22)')}${p('M96 0 Q70 -34 0 -36 Q-50 -36 -60 -14 L-60 24 Q20 44 96 0Z','#58a550',SO)}${p('M-52 -14 Q-84 -22 -112 -12 Q-120 8 -106 18 L-52 24Z','#6dbb5f',SO)}${p('M-108 6 L-98 14 L-88 6 L-78 14 L-68 6 L-58 14','none',`stroke="#fff" stroke-width="4" stroke-linejoin="round"`)}<circle cx="-60" cy="-22" r="13" fill="#6dbb5f" ${SO}/><circle cx="-62" cy="-23" r="7" fill="#fff"/><circle cx="-64" cy="-22" r="4" fill="${O}"/>${[-26,40].map(x=>p(`M${x} -34 l10 -16 l12 17Z`,'#3d7f3b',so(4))).join('')}`;
const penguin=()=>`${e(0,-34,28,36,'#33425e',SO)}${e(0,-26,18,26,'#fff')}<circle cx="-9" cy="-52" r="6" fill="#fff"/><circle cx="9" cy="-52" r="6" fill="#fff"/><circle cx="-8" cy="-51" r="3" fill="${O}"/><circle cx="8" cy="-51" r="3" fill="${O}"/>${p('M-7 -44 L7 -44 L0 -35Z','#ff9d3c',so(3))}${e(-11,2,12,5,'#ff9d3c',so(3))}${e(11,2,12,5,'#ff9d3c',so(3))}`;
/* con bọ chở chữ (Level 5) */
const BUG=['#ffd23f','#7fe0ff','#ff9cc2','#b6f06a'];
const bug=(i)=>{const c=BUG[i%4];return `<circle r="44" fill="${c}" opacity=".28"/><g class="wing"><ellipse cx="-26" cy="-26" rx="24" ry="14" transform="rotate(32 -26 -26)" fill="#fff" opacity=".9" ${so(4)}/><ellipse cx="26" cy="-26" rx="24" ry="14" transform="rotate(-32 26 -26)" fill="#fff" opacity=".9" ${so(4)}/></g>${p('M-10 -26 Q-14 -42 -22 -44 M10 -26 Q14 -42 22 -44','none',so(4))}<circle r="30" fill="${c}" ${SO}/>`};
const island=(gift)=>`${e(0,30,190,44,'rgba(0,30,50,.2)')}${p('M-180 14 Q-150 -30 0 -34 Q150 -30 180 14 Q120 50 0 50 Q-120 50 -180 14Z','#f0cf8b',SO)}${p('M-160 0 Q-110 -38 0 -40 Q110 -38 160 0 Q90 20 0 18 Q-90 20 -160 0Z','#8fd45f',SO)}<g transform="translate(-112 -8)">${line('M0 0 L0 -110','#c98a4a',8)}${p('M4 -112 L70 -94 L4 -72Z','#ff5f7e',SO)}</g><g class="gift" transform="translate(100 -14)">${gift||''}</g>`;
const present=(c,r)=>`<rect x="-30" y="-44" width="60" height="46" rx="6" fill="${c}" ${SO}/><rect x="-36" y="-58" width="72" height="20" rx="6" fill="${c}" ${SO}/><rect x="-7" y="-58" width="14" height="60" fill="${r}"/>${p('M0 -58 Q-30 -86 -32 -62 Q-20 -54 0 -58 Q30 -86 32 -62 Q20 -54 0 -58Z',r,SO)}`;
const cake=()=>`${e(0,8,112,20,'#fff',SO)}<rect x="-88" y="-60" width="176" height="64" rx="14" fill="#ffb3cf" ${SO}/>${p('M-88 -40 Q-70 -16 -50 -38 Q-30 -14 -8 -38 Q14 -14 34 -38 Q56 -14 88 -40 L88 -52 Q88 -62 74 -62 L-74 -62 Q-88 -62 -88 -50Z','#fff',so(4))}<rect x="-58" y="-112" width="116" height="52" rx="12" fill="#ffe27a" ${SO}/>${[-36,-12,12,36].map((x,i)=>`<rect x="${x-5}" y="-146" width="10" height="34" rx="4" fill="${['#ff5f7e','#4db5ff','#7ed348','#a67cf0'][i]}" ${so(3)}/><path class="tw" d="M${x} -150 q-8 -10 0 -20 q8 10 0 20Z" fill="#ff9d3c" ${so(2.5)}/>`).join('')}`;
window.FA={O,FROGS,MAMA,frog,pad,lotus,DECOR,bg,koi,turtle,duck,croc,crocPad,penguin,bug,island,present,cake,PCOL:[['#ff5f7e','#ffd23f'],['#4db5ff','#fff'],['#7ed348','#ff5f7e'],['#3bc0c9','#ff86b5'],['#a67cf0','#ffd23f'],['#ffd23f','#ff5f7e']]};
})();
