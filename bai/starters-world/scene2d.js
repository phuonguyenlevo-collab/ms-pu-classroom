/* =========================================================================
   Cảnh 2D viền đậm (chị chốt 23/12): bản đồ "<TÊN>'S TOWN", nền 6 map nhà hàng, nền siêu thị.
   Dùng bộ vẽ A2 (art2d.js) + nhân vật GZ (avatar.js). Thay cho room3d / map3d (3D).
   ========================================================================= */
(function(){
const SW=window.SW,A=window.A2;if(!A)return;
const {K,R,P,C,E,T,IMG,ppl,plant,bush,lamp,win,FOOD,plate,room,sign,shelf,BOWL,GLASS,BOTTLE,CUP,PLATEs,stove,knives,stool,register,showcase,lantern,fruitBasket,blender,IT,cart,basket,crate,conveyor,sizeTag,fitroom,rack,hanger,mirror,mannequin,GM,bld,tree,cloud,ic}=A;
const xs=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* tên HS tự đặt trong tủ đồ → "MAI'S KITCHEN" */
SW.myName=()=>{const n=(localStorage.getItem('sw-avatar-name')||'').trim().toUpperCase();return n};
SW.shopName=kind=>{const n=SW.myName();return xs((n?n+"'S ":'MY ')+kind)};
SW.isNight=()=>{const h=new Date().getHours();return h<6||h>=18};

/* ===================== BẢN ĐỒ MY TOWN ===================== */
const EN=['RESTAURANT','SUPERMARKET','ADVENTURE CAMP','PICTURE GALLERY','FROG POND','PRINCESS CASTLE','RUN & JUMP','DETECTIVE HOUSE','HAPPY FARM','LITTLE DOCTOR','FISHING PIER','CITY TOUR','FASHION SHOP','DICE RACE'];
const board=(x,y,n,t,c,night)=>{const w=t.length*11.5+66;const px=x;x=Math.max(w/2+12,Math.min(1588-w/2,x));return`<g>${P(`M${px} ${y+44} v14`,undefined,4)}${R(x-w/2,y,w,46,night?'#fff8d6':'#fff',23,4)}${C(x-w/2+23,y+23,17,c,3)}${T(x-w/2+23,y+30,n,17,'#fff')}${T(x+16,y+30,xs(t),17,K,'middle',900)}</g>`};
const car=(c,flip)=>`<g transform="scale(${flip?-1:1} 1)">${P('M-60 0 V-26 Q-58 -34 -46 -36 L-30 -58 H24 L44 -36 Q58 -34 60 -24 V0Z',c)}${P('M-24 -52 H-2 V-38 H-36Z M4 -52 H20 L34 -38 H4Z','#bfe9ff',3)}${C(-34,0,13,K,3)}${C(-34,0,5,'#d9dde3',2)}${C(34,0,13,K,3)}${C(34,0,5,'#d9dde3',2)}${C(54,-22,5,'#ffd23f',2.4)}</g>`;
const bus=flip=>`<g transform="scale(${flip?-1:1} 1)">${R(-110,-90,220,90,'#ffd23f',16)}${[0,1,2,3].map(i=>R(-96+i*48,-76,38,30,'#bfe9ff',5,3)).join('')}${R(-110,-34,220,10,'#e8453c',0,3)}${C(-66,0,16,K,3)}${C(-66,0,6,'#d9dde3',2)}${C(66,0,16,K,3)}${C(66,0,6,'#d9dde3',2)}</g>`;
const streetlamp=(x,y,night)=>R(x-4,y-150,8,150,'#3d5a6b',3,3)+P(`M${x} ${y-150} q0 -16 18 -16`,undefined,4)+E(x+20,y-160,14,9,night?'#fff2a0':'#ffd23f',3)+(night?`<circle cx="${x+20}" cy="${y-150}" r="40" fill="#ffd23f" opacity=".22"/>`:'');
const bench=(x,y)=>R(x-34,y-26,68,10,'#c9743b',3,3)+R(x-34,y-40,68,8,'#c9743b',3,3)+R(x-28,y-16,6,16,K,1,2)+R(x+22,y-16,6,16,K,1,2);
const bunting=(x1,x2,y,sag)=>{let s=P(`M${x1} ${y} Q${(x1+x2)/2} ${y+sag} ${x2} ${y}`,undefined,2.5);const n=Math.floor((x2-x1)/42);for(let i=1;i<n;i++){const t=i/n,x=x1+(x2-x1)*t,yy=y+2*sag*t*(1-t);s+=P(`M${x-12} ${yy} L${x+12} ${yy} L${x} ${yy+24}Z`,['#e8453c','#ffd23f','#3fb68b','#5bc0eb','#ff8fb3','#b48cf2'][i%6],2.5)}return s};
const walker=(o,y,h)=>IMG(GZ.url(o,'full'),-h*.29,y-h,h*.58,h);
const PEO=[{hair:'boy',hairC:'#4a3326',hat:'cap',hatC:'#3567c9',top:'hoodie',topC:'#3fb68b',pantsC:'#1f1a17',face:'grin'},{hair:'bun',hairC:'#1f1a17',top:'cardigan',topC:'#ff8fb3',bottom:'skirt',pantsC:'#b48cf2',face:'happy',acc:['bag']},
 {hair:'curly',hairC:'#8a5a32',top:'overall',topC:'#fff',top2:'#3567c9',bottom:'shorts',pantsC:'#3567c9',face:'wink'},{hair:'spiky',hairC:'#f2c14e',top:'track',topC:'#e8453c',pantsC:'#1f1a17',face:'cool',acc:['sunglasses']},{hair:'long',hairC:'#4a3326',hat:'beret',hatC:'#ffd23f',top:'sweater',topC:'#5bc0eb',bottom:'dress',pantsC:'#ff8fb3',face:'happy'}];
const mv=(g,x,v,walk)=>`<g class="mv" data-x="${x}" data-v="${v}" data-w="${walk?1:0}" transform="translate(${x} 0)">${g}</g>`;
const HT={shop:150,tent:135,museum:155,castle:190,arch:150,house:155,barn:150,clinic:130,busstop:110,tower:160,pond:70,dock:70};
SW.town2d=function(night,ST){ST=ST||SW.STATIONS||[];let s='';
 const sky=night?['#26305e','#2d3a6b']:['#8fd8ff','#9fe0ff'];
 s+=`<rect width="1600" height="1000" fill="${sky[0]}"/>`;for(let y=0;y<300;y+=40)s+=`<rect x="0" y="${y}" width="1600" height="20" fill="${sky[1]}"/>`;
 if(night){s+=C(1300,90,44,'#fff3b0',4)+C(1318,80,40,sky[0],0);[[300,60],[520,120],[700,50],[900,110],[1100,60],[1250,150],[180,160],[620,200]].forEach(([x,y])=>s+=`<path d="M${x} ${y-9} l2.6 6.4 6.4 .6 -4.8 4.2 1.6 6.4 -5.8 -3.4 -5.8 3.4 1.6 -6.4 -4.8 -4.2 6.4 -.6z" fill="#ffd23f"/>`)}
 else s+=C(1300,90,46,'#ffd23f',4)+[0,1,2,3,4,5,6,7].map(i=>P(`M${1300+Math.cos(i*.785)*58} ${90+Math.sin(i*.785)*58} L${1300+Math.cos(i*.785)*76} ${90+Math.sin(i*.785)*76}`,undefined,4)).join('')+cloud(620,70,.8)+cloud(1000,110,.6)+cloud(250,190,.5);
 const hc=night?['#3c4f7a','#4a5f8c']:['#b6e8a0','#9fdc86'];
 s+=P('M-10 330 Q150 200 320 300 Q480 190 650 300 Q820 210 1000 300 Q1180 200 1360 300 Q1500 230 1620 290 V340 H-10Z',hc[0],3.5);
 s+=`<g>${R(30,22,470,110,'#e8453c',22,5)}${R(42,34,446,86,'none',16,3)}${[...Array(13)].map((_,i)=>C(54+i*35,28,5,'#ffd23f',2)+C(54+i*35,126,5,'#ffd23f',2)).join('')}${T(265,92,SW.shopName('TOWN'),SW.myName().length>7?38:50,'#fff')}</g>`+R(150,132,230,34,'#fff',12,3.5)+T(265,156,'Pick a place to play!',18,K,'middle',800);
 const row=(base,items,off)=>{let t='';
  t+=R(-5,base,1610,36,night?'#9aa3ad':'#e3e6ea',0,4);for(let x=0;x<1600;x+=60)t+=P(`M${x} ${base} v36`,undefined,2);
  t+=R(-5,base+36,1610,84,night?'#4b4f58':'#6b6f78',0,4);for(let x=20;x<1600;x+=90)t+=`<rect x="${x}" y="${base+74}" width="50" height="7" fill="#fff"/>`;
  items.forEach(([gid,vn,en,c,k],i)=>{const x=115+i*228,sc=1.22,st=ST[off+i]||{};const ok=SW.GAMES&&SW.GAMES[st.id];
    t+=`<g class="tw-b ${ok?'':'soon'}" data-st="${st.id||gid}"><rect x="${x-120}" y="${base-290}" width="240" height="300" fill="transparent" stroke="none"/>${bld(k,c,x,base,sc,gid)}${board(x,base-278,off+i+1,EN[off+i]||en,c,night)}</g>`;
    if(i<items.length-1)t+=i%2?streetlamp(x+114,base+4,night):tree(x+114,base+4,.7,i%3?'#4cc27a':'#5fd08a');});
  return t};
 s+=row(450,GM.slice(0,7),0);
 s+=bunting(540,1180,120,22);
 s+=`<g transform="translate(0 528)">${mv(car('#3fb68b',true),400,-1.5)+mv(car('#b48cf2',true),1250,-1.5)}</g><g transform="translate(0 568)">${mv(car('#ff8fb3'),180,1.2)+mv(bus(),900,1.2)}</g>`;
 s+=mv(walker(PEO[0],476,78),330,.35,1)+mv(walker(PEO[1],476,78),800,-.3,1)+bench(1240,486)+IMG(GZ.url(PEO[2],'full'),1240-21,476-72,42,72);
 s+=row(860,GM.slice(7),7);
 s+=`<g transform="translate(0 938)">${mv(car('#5bc0eb',true),620,-1.8)+mv(car('#e8453c',true),1400,-1.8)}</g><g transform="translate(0 976)">${mv(car('#ffd23f'),1180,1.4)+mv(car('#ff8a2b'),200,1.4)}</g>`;
 s+=mv(walker(PEO[3],886,80),560,.32,1)+mv(walker(PEO[4],886,80),1010,-.28,1);
 s+=`<g class="tw-b" data-st="board">${R(1440,22,140,110,'#fff',18,4)}${ic('cup',1510,66,56)}${T(1510,118,'TROPHY',16,'#e8453c')}</g>`;
 return `<svg id="mapsvg" class="town" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid meet">${s}<image id="twMe" href="${PX.cast('me','laugh')}" x="60" y="370" width="104" height="144"/>${R(140,468,130,44,'#ffd23f',14,4)}${T(205,498,'START',22,K)}</svg>`};
let raf=0;
SW.townAnimate=function(svg){cancelAnimationFrame(raf);let t0=performance.now();const G=[...svg.querySelectorAll('.mv')];
 const loop=t=>{if(!svg.isConnected||svg.closest('[hidden]')){raf=requestAnimationFrame(loop);return}const dt=Math.min(50,t-t0);t0=t;
  G.forEach(g=>{let x=+g.dataset.x+ +g.dataset.v*dt*.06;if(x>1720)x=-120;if(x<-120)x=1720;g.dataset.x=x;const bob=g.dataset.w==='1'?Math.abs(Math.sin(t/180+x))*-4:0;g.setAttribute('transform',`translate(${x.toFixed(1)} ${bob.toFixed(1)})`)});raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)};

/* ===================== NỀN 6 MAP NHÀ HÀNG ===================== */
const chefA={hat:'chef',top:'chef',topC:'#fff',hair:'boy',hairC:'#4a3326',face:'happy'},chefB={hat:'chef',top:'chef',topC:'#fff',hair:'bob',hairC:'#1f1a17',face:'grin',acc:['earring']};
const RESTO=[
 kit=>{let s=room('#ffe9c2','#ffd9a0','#c9743b','#e8a96a');
  s+=R(420,60,360,230,'#fff',14)+sign(600,60,360,kit)+R(440,140,320,140,'#ffe2a8',6,3.5)+IMG(ppl(chefA,'bust'),470,120,150)+IMG(ppl(chefB,'bust'),600,124,146);
  s+=R(400,262,400,40,'#8a5a32',6)+plate(470,250,'soup')+plate(560,250,'burger')+plate(650,250,'pizza')+plate(735,250,'cake');
  s+=R(70,60,220,200,'#2d3a33',12,5)+T(180,100,'MENU',30,'#ffd23f');
  s+=plant(330,290,.8)+win(880,70,240,170,'#ff8fb3')+R(850,262,300,14,'#8a5a32',4,3.5)+[0,1,2,3,4].map(i=>R(866+i*56,228,34,34,['#ffd23f','#ff8fb3','#5bc0eb','#3fb68b','#ff8a2b'][i],6,3)).join('');
  return s+lamp(370,30)+lamp(820,30,'#ff8fb3')+plant(1165,700,1.1,'#ffd23f')},
 kit=>{let s=room('#e3f4ea','#cdebd9','#3fb68b','#f0c27b');s+=sign(600,24,320,kit,'#3fb68b');
  s+=shelf(60,150,330,[0,1,2,3,4,5].map(i=>BOWL(90+i*52,148,['#5bc0eb','#ff8fb3','#ffd23f'][i%3])).join(''))+T(225,185,'bowls',18,K,'middle',800);
  s+=shelf(60,250,330,[0,1,2,3,4,5,6,7].map(i=>GLASS(84+i*40,248,['#fff','#ffb02e','#ff8fb3'][i%3])).join(''))+T(225,285,'glasses',18,K,'middle',800);
  s+=shelf(810,150,330,[0,1,2,3,4,5,6].map(i=>BOTTLE(840+i*46,148,['#3fb68b','#5bc0eb','#e8453c'][i%3])).join(''))+T(975,185,'bottles',18,K,'middle',800);
  s+=shelf(810,250,330,[0,1,2,3,4,5,6].map(i=>CUP(842+i*46,248,['#fff','#ffd23f','#ff8fb3'][i%3])).join(''))+T(975,285,'cups',18,K,'middle',800);
  s+=R(450,100,300,190,'#fff',14)+IMG(ppl(chefB,'bust'),520,110,160)+R(430,262,340,40,'#8a5a32',6)+FOOD.soup(500,250)+BOWL(580,262,'#fff')+FOOD.soup(680,250);
  return s+lantern(430,120)+lantern(770,120,'#ffd23f')},
 kit=>{let s=R(-5,-5,1210,420,'#fff',0);s+=R(-5,-5,1210,310,'#eaf4ff',0);for(let x=0;x<1200;x+=60)s+=`<path d="M${x} 0 V300" stroke="#d6e8fb" stroke-width="24"/>`;
  s+=R(-5,300,1210,115,'#5bc0eb',0)+R(-5,294,1210,14,'#3567c9',0)+R(-5,412,1210,300,'#d9dde3',0);for(let y=440;y<700;y+=50)s+=P(`M0 ${y} H1200`,undefined,2.5);
  s+=sign(600,20,320,kit,'#e8453c');
  s+=stove(80,190)+R(70,300,220,110,'#9aa3ad',6)+knives(330,120)+shelf(330,250,200,[0,1,2].map(i=>P(`M${350+i*64} 248 h40 v-30 h-40z`,['#e8453c','#ffd23f','#3fb68b'][i],3)).join(''));
  s+=R(560,110,260,190,'#fff',10)+T(690,140,'ORDERS',22,'#e8453c')+[0,1,2].map(i=>R(580+i*80,154,66,90,'#fff8c4',4,3)+P(`M${590+i*80} 176 h44 M${590+i*80} 192 h34 M${590+i*80} 208 h40`,undefined,2.4)).join('');
  return s+R(850,140,300,170,'#d9dde3',10)+R(866,160,268,130,'#fff',6,3)+T(1000,235,'FRIDGE',20)},
 kit=>{let s=room('#fbe3ef','#f8cfe1','#b48cf2','#e8a96a');s+=sign(600,24,320,kit,'#b48cf2');
  s+=shelf(140,160,300,[0,1,2,3,4,5].map(i=>BOTTLE(165+i*52,158,['#ff8a2b','#5bc0eb','#3fb68b','#e8453c'][i%4])).join(''))+shelf(140,250,300,[0,1,2,3,4,5].map(i=>CUP(165+i*52,248,['#fff','#ff8fb3','#ffd23f'][i%3])).join(''));
  s+=R(760,90,330,180,'#2d3a33',12,5)+T(925,128,'DRINKS',28,'#ffd23f')+['tea','milk','orange juice','lemonade'].map((t,i)=>T(790,162+i*26,t,19,'#fff','start',700)).join('');
  return s+lamp(470,140,'#ffd23f')+blender(560,290)+fruitBasket(660,290)+plant(1160,420,.9,'#ffd23f')},
 kit=>{let s=room('#fff1c9','#ffe39a','#e8743b','#e8a96a');s+=sign(600,24,320,kit,'#e8743b');
  s+=showcase(80,150,330)+T(245,140,'CAKES & ICE CREAM',20,K);
  s+=R(800,80,320,190,'#fff',12)+T(960,116,'BILL',26,'#e8453c')+P('M830 236 H1090',undefined,2.5)+T(1090,262,'TOTAL: $ ?',22,'#e8453c','end');
  return s+register(560,262)+lamp(330,20,'#ffd23f')},
 kit=>{let s=`<rect x="0" y="0" width="1200" height="700" fill="#2d3a6b"/>`+C(1080,90,40,'#fff3b0',4)+[[150,70],[300,120],[520,60],[700,110],[880,50],[980,150]].map(([x,y])=>`<path d="M${x} ${y-8} l2.5 6 6 .5 -4.5 4 1.5 6 -5.5 -3 -5.5 3 1.5 -6 -4.5 -4 6 -.5z" fill="#ffd23f"/>`).join('');
  for(let i=0;i<8;i++)s+=C(80+i*160,300,70,i%2?'#2f8f5a':'#3fa66a',4);
  s+=R(-5,300,1210,420,'#4a8f4a',0)+R(-5,400,1210,300,'#e6c99a',0);for(let y=440;y<700;y+=46)s+=P(`M0 ${y} H1200`,undefined,2.5);
  for(let x=0;x<1200;x+=40)s+=P(`M${x+6} 400 V330 l14 -14 l14 14 V400Z`,'#fff',3.5);s+=R(-5,346,1210,14,'#fff',3,3.5);
  s+=P('M0 40 Q300 140 600 40 Q900 140 1200 40',undefined,3)+[60,140,220,300,380,460,540,660,740,820,900,980,1060,1140].map((x,i)=>{const y=40+100*(1-Math.pow(((x%600)-300)/300,2))*.75;return C(x,y+12,10,['#ffd23f','#ff8fb3','#5bc0eb','#3fb68b'][i%4],3)}).join('');
  return s+R(760,150,380,230,'#e8743b',20)+sign(950,120,400,kit,'#e8453c')+R(800,200,300,120,'#fff3c4',8)+IMG(ppl(chefB,'bust'),870,186,140)+R(780,300,340,24,'#fff',6)+bush(60,700,1.1)+bush(1140,700,1.1)}
];
const PAL={resto:[['#ffe9c2','#ffd9a0','#c9743b','#e8a96a'],['#e3f4ea','#cdebd9','#3fb68b','#f0c27b'],['#eaf4ff','#d6e8fb','#5bc0eb','#d9dde3'],['#fbe3ef','#f8cfe1','#b48cf2','#e8a96a'],['#fff1c9','#ffe39a','#e8743b','#e8a96a'],['#2d3a6b','#2d3a6b','#4a8f4a','#e6c99a']],
 market:[['#fff1c9','#ffe39a','#e8743b'],['#e8f6ff','#d6ecfb','#3567c9'],['#fbe3ef','#f8cfe1','#ff5d8f'],['#efe6ff','#e2d4ff','#b48cf2'],['#e6fbf3','#d0f2e4','#3fb68b'],['#fff1c9','#ffe39a','#ff8a2b']]};
SW.bgCSS=(kind,lv)=>{const p=(PAL[kind]||PAL.resto)[lv]||PAL.resto[0];const fl=p[3]||'#f3e7d3';return `background:linear-gradient(${p[2]} 0 0) 0 var(--bh)/100% 4% no-repeat,repeating-linear-gradient(90deg,${p[0]} 0 38px,${p[1]} 38px 60px) 0 0/100% var(--bh) no-repeat,repeating-linear-gradient(${fl} 0 44px,rgba(31,26,23,.25) 44px 47px) 0 0/100% 100%;`};
SW.restoBG=lv=>`<svg class="bg2d" viewBox="0 0 1200 312" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${(RESTO[lv]||RESTO[0])(SW.shopName('KITCHEN'))}</svg>`;

/* ===================== NỀN SIÊU THỊ (6 map) ===================== */
const room2=(w,st,wood)=>room(w,st,wood,'#f3e7d3');
const MART=[
 n=>room2('#fff1c9','#ffe39a','#e8743b')+sign(600,24,300,n,'#e8743b')+T(600,128,'FRUIT & VEG',22,'#e8743b')+lamp(250,20,'#ffd23f')+lamp(950,20,'#ff8fb3'),
 n=>room2('#e8f6ff','#d6ecfb','#3567c9')+sign(600,24,300,n,'#3567c9')+shelf(60,150,300,['milk','juice','milk','bread','eggs'].map((f,i)=>IT[f](90+i*58,130,.8)).join(''))+shelf(840,150,300,['apple','orange','bread','banana','grapes'].map((f,i)=>IT[f](870+i*58,130,.8)).join(''))+cart(150,330,.7)+cart(185,330,.7)+basket(1050,300,.9),
 n=>room2('#fbe3ef','#f8cfe1','#ff5d8f')+sign(600,24,300,n,'#ff5d8f')+T(600,128,'CLOTHES',22,'#ff5d8f')+rack(40,300,240,[0,1,2,3].map(i=>hanger(70+i*58,145)+IT.tshirt(70+i*58,180,['#e8453c','#3567c9','#ffd23f','#3fb68b'][i],.8)).join(''))+rack(920,300,240,[0,1,2,3].map(i=>hanger(950+i*58,145)+(i%2?IT.dress(950+i*58,184,['#b48cf2','#ff8fb3'][i%2],.75):IT.skirt(950+i*58,178,['#ff8fb3','#ffd23f'][i%2],.75))).join('')),
 n=>room2('#efe6ff','#e2d4ff','#b48cf2')+sign(600,24,300,n,'#b48cf2')+T(600,128,'FITTING ROOM',22,'#7a4fc9')+fitroom(110,330,'#ff8fb3')+fitroom(1090,330,'#5bc0eb')+R(470,150,260,110,'#fff',12)+['S','M','L','XL'].map((t,i)=>sizeTag(525+i*50,205,t,'#ffd23f')).join(''),
 n=>room2('#e6fbf3','#d0f2e4','#3fb68b')+sign(600,24,300,n,'#3fb68b')+T(600,128,'STYLE CORNER',22,'#2f8f5a')+mirror(1110,330)+mannequin(90,330,IT.tshirt(90,170,'#5bc0eb',1),IT.shorts(90,220,'#ffd23f',1))+plant(260,330,.7),
 n=>room2('#fff1c9','#ffe39a','#ff8a2b')+sign(600,24,320,"TOM'S MALL",'#ff8a2b')+rack(40,300,240,[0,1,2,3].map(i=>hanger(70+i*58,145)+IT.shirt(70+i*58,180,['#5bc0eb','#fff','#ff8fb3','#3fb68b'][i],.8)).join(''))+shelf(880,150,280,['apple','banana','milk','bread','juice'].map((f,i)=>IT[f](905+i*56,130,.85)).join(''))
];
SW.martBG=lv=>`<svg class="bg2d" viewBox="0 0 1200 312" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${(MART[lv]||MART[0])(SW.shopName('MART'))}</svg>`;
SW.martIT=IT;SW.martArt={cart,basket,crate,conveyor,sizeTag,register};

/* room3d cũ → nền 2D (giữ API để game không phải sửa nhiều) */
SW.room3d=function(host,o){if(!host)return{relayout(){},render(){},dispose(){}};const lv=(SW.cur&&SW.cur.lv)||0;
 host.querySelectorAll(':scope>.bg2d').forEach(x=>x.remove());host.classList.add('bg2d-host');
 host.insertAdjacentHTML('afterbegin',o.kind==='market'?SW.martBG(lv):SW.restoBG(lv));const el=host.firstElementChild;host.style.cssText+=SW.bgCSS(o.kind==='market'?'market':'resto',lv);
 return{relayout(){},render(){},dispose(){el.remove()}}};
SW.map3d=null;
const css=`.bg2d-host{position:relative;isolation:isolate;--bh:44%}.bg2d{position:absolute;left:0;top:0;width:100%;height:var(--bh);z-index:-1;pointer-events:none;display:block}
.mapwrap.town{aspect-ratio:16/10;background:#8fd8ff}.mapwrap.town #mapsvg{position:absolute;inset:0}
#mapsvg .tw-b{cursor:pointer;transition:transform .15s}#mapsvg .tw-b:hover{filter:brightness(1.07) drop-shadow(0 6px 0 rgba(31,26,23,.25))}#mapsvg .tw-b.soon{opacity:.55}
.tb .tbl{background:#e8453c!important;background-image:linear-gradient(transparent 42%,#fff 42% 58%,transparent 58%)!important;box-shadow:0 6px 0 #8a5a32,0 6px 0 4px var(--ink)!important}
.tb:nth-child(2) .tbl{background-color:#3567c9!important}.tb:nth-child(3) .tbl{background-color:#3fb68b!important}.tb:nth-child(4) .tbl{background-color:#ff8a2b!important}.tb:nth-child(5) .tbl{background-color:#b48cf2!important}.tb:nth-child(6) .tbl{background-color:#ff8fb3!important}
.tb .cu{width:5.6em!important}.wt{width:5.2em!important}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
})();
(function(){const st=document.createElement('style');st.textContent='.ov .box.wd{max-width:min(1240px,98vw);padding:.6em .8em}iframe.wardrobe{width:100%;height:80vh;border:0;border-radius:16px;display:block;background:#fff6dc}';document.head.appendChild(st)})();
