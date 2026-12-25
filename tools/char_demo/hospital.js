/* Demo hình game MY HOSPITAL */
(function(){
const {K,S,R,P,C,E,G,A,hi,sh,glow,fig}=GA;const {T,I,X,PP,RED,GRN,YEL,BLU,TEAL,CREAM,bub,pill,btn,panel,coin,hp,mood,hud}=HA;
const out=(id,s)=>document.body.insertAdjacentHTML('beforeend',`<div class="sc" id="${id}">${HA.svg(s)}</div>`);
const NAME="MAI'S HOSPITAL";
const trees=a=>a.map(([x,y,s])=>A.tree(x,y,s)).join('');

/* ===== 1 · TOÀ NHÀ = BẢN ĐỒ LEVEL ===== */
(()=>{let s=`<rect width="1200" height="750" fill="#aee6ff"/>`+A.sun(1090,110,42)+A.cloud(110,200,.9)+A.cloud(1010,230,.8)+A.cloud(200,340,.6)+P('M-10 600 Q200 480 420 590 T900 580 T1220 560 V760 H-10Z','#a5e08c',0)+`<rect y="655" width="1200" height="95" fill="#6b7280"/><path d="M0 703 H1200" stroke="#fff" stroke-width="7" stroke-dasharray="46 32"/>`+R(-6,640,1212,18,'#f4e3c1',0,3.6);
 s+=trees([[110,642,.95],[1110,642,1],[205,642,.65],[1015,642,.6]]);
 const x0=290,w=620,rw=300,rh=152,y0=170;
 s+=R(x0-14,y0-14,w+28,484,'#fff',10,5)+P(`M${x0-34} ${y0-12} H${x0+w+34} L${x0+w+6} ${y0-44} H${x0-6}Z`,RED,5);
 s+=R(390,72,420,64,RED,18,5)+T(600,116,NAME,42,'#fff')+C(352,102,32,'#fff')+HA.cross(352,102,20)+C(848,102,32,'#fff')+HA.cross(848,102,20);
 const wall=['#fff0c2','#d9f3ff','#ffe0ec','#e4dcff','#ffdcd2','#d8f5e2'];
 const pos=[[0,2],[1,2],[0,1],[1,1],[0,0],[1,0]];
 const rm=[
  (x,y)=>HA.nurse(x+70,y+144,112,{l:'wave'})+fig(PP('ben','happy'),x+232,y+144,88)+G(x+154,y+110,.62,I.sofa)+G(x+154,y+44,.5,I.thermo),
  (x,y)=>G(x+90,y+60,.62,I.xray)+HA.doc(x+168,y+144,112,{r:'fwd'})+G(x+246,y+112,.72,I.bed),
  (x,y)=>G(x+80,y+70,.9,I.tooth)+fig(PP('lily','ok'),x+214,y+144,98),
  (x,y)=>G(x+80,y+84,1,I.xmach)+fig(PP('leo','ok'),x+214,y+144,104,{mid:X.sling}),
  (x,y)=>G(x+90,y+100,1,I.amb(1))+fig(PP('tom','wow'),x+226,y+144,104),
  (x,y)=>HA.doc(x+90,y+144,112,{l:'hip',r:'up'})+C(x+216,y+72,40,YEL)+T(x+216,y+88,'★',46,'#fff')];
 const nm=['NURSE','DOCTOR','DENTIST','BONE DOCTOR','AMBULANCE','HEAD DOCTOR'],need=[0,0,300,600,1000,1500];
 pos.forEach(([c,r],i)=>{const x=x0+c*(rw+20),y=y0+r*(rh+6);s+=R(x,y,rw,rh,wall[i],6,4)+`<rect x="${x+2}" y="${y+126}" width="${rw-4}" height="${rh-128}" fill="#d99a5b"/>`+rm[i](x,y)+R(x,y,rw,rh,'none',6,4);
  if(i>1)s+=`<rect x="${x+2}" y="${y+2}" width="${rw-4}" height="${rh-4}" rx="5" fill="#2b2440" opacity=".52"/>`+G(x+rw/2,y+80,.8,I.lock)+pill(x+rw/2-62,y+110,124,32,'#e6d8ff',need[i]+' EXP',19);
  s+=pill(x+8,y+8,i>1?nm[i].length*12+44:nm[i].length*12+58,32,i===0?'#7be0a0':i===1?YEL:'#fff',`${i+1} · ${nm[i]}`,18);
  if(i===0)s+=[0,1,2].map(k=>P(`M${x+206+k*30} ${y+12} l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1z`,YEL,2.6)).join('')});
 s+=G(130,690,1.25,I.amb(1.1));
 s+=HA.nurse(985,690,150,{l:'wave'})+HA.doc(1085,692,158,{r:'wave'});
 s+=panel(18,16,250,92)+coin(48,46,17)+T(74,54,'240 coins',25,K,'start')+T(34,92,'EXP',19,K,'start')+R(76,76,170,20,'#fff',10,3.4)+`<rect x="79" y="79" width="118" height="14" rx="7" fill="#a970ff"/>`;
 out('h1',s)})();

/* ===== 2 · L1 Y TÁ: PHÒNG CHỜ ===== */
(()=>{let s=HA.room('#fff3d0','#ffeab4','#f1c890',450,'#c9743b');
 s+=HA.sign(600,82,330,'WAITING ROOM',TEAL,28);
 s+=A.window(70,120,170,130,'#aee6ff',A.cloud(140,180,.5)+P('M60 250 V220 Q150 180 250 226 V250Z','#8fd87a',0));
 s+=A.clock(1110,150,46,9,30,RED)+HA.plant(1165,470,.8,TEAL);
 // quầy tiếp nhận
 s+=R(18,372,190,120,'#8fdcff',12)+R(8,354,210,24,'#fff',8)+HA.cross(112,434,26)+G(170,322,.66,I.clip)+R(44,300,72,48,'#2b2f3a',6)+R(50,306,60,36,'#8fdcff',3,2.6)+T(112,482,'RECEPTION',18);
 const xs=[400,590,780,970],ps=[['mia','sad',X.red,'I’m very hot!'],['ben','sad','','My leg hurts.'],['gran','sad',X.nose+X.scarf,'Achoo! Achoo!'],['tom','sad','','My head hurts.']],md=[62,80,46,28];
 xs.forEach((x,i)=>{s+=HA.chair(x,520,['#ff8a2b','#5bc0eb','#ff8fb3','#3fb68b'][i])});
 ps.forEach(([k,f,ex,t],i)=>{const x=xs[i],b=k==='ben';s+=fig(PP(k,f),x,b?540:548,b?178:212,{sit:1,mid:ex,l:i===3?'cheek':'down',r:i===1?'fwd':'down'})+bub(x-88,i%2?222:262,t,176,{sz:23,tx:88,d:i%2?1.5:.9})+mood(x,572,md[i])});
 s+=HA.nurse(238,592,232,{r:'side'})+`<g transform="translate(322 494) rotate(20)">${G(0,0,.62,I.thermo)}</g>`;
 s+=panel(18,606,1164,130)+T(42,642,'Mia is very hot. What should you do first?',25,K,'start');
 s+=btn(38,656,326,56,'Take her temperature','#c8f5d8',{icon:I.thermo,is:.46,ok:1,sz:23})+btn(378,656,250,56,'Give her a toy','#fff',{icon:I.toy,is:.46,sz:23})+btn(642,656,246,56,'Check her leg','#fff',{icon:I.steth,is:.46,sz:23})+btn(902,656,262,56,'Buy ice cream','#fff',{icon:I.icecream,is:.46,sz:23});
 s+=hud(1,'NURSE');out('h2',s)})();

/* ===== 3 · L1 ĐO NHIỆT ĐỘ → PHÂN LOẠI ===== */
(()=>{let s=HA.room('#d9f3ff','#cbecfc','#bfe3d2',560,'#fff');
 s+=HA.sign(215,82,330,'CHECK-UP ROOM',TEAL,27);
 s+=glow(200,420,210,'#ff8a7a',.45)+fig(PP('mia','sad'),200,640,440,{mid:X.red+X.thermo,l:'cheek'});
 s+=bub(290,190,['I don’t feel','well.'],180,{tx:20,lean:-14});
 // nhiệt kế
 s+=panel(478,96,250,450)+T(603,132,'TEMPERATURE',24)+HA.bigThermo(612,176,250,39.5);
 s+=P('M652 251 l22 -15 v30z',RED,3.4)+R(672,232,92,40,RED,12,3.6)+T(718,260,'39.5°',25,'#fff');
 // thẻ so sánh
 const row=(y,c,a,b,ic,ok)=>R(772,y+6,408,128,K,20,3)+R(772,y,408,128,c,20,ok?6:4)+T(872,y+44,a,23,K,'start')+T(872,y+84,b,28,K,'start')+ic(816,y+66)+(ok?C(1168,y+6,20,GRN,3.6)+`<path d="M1158 ${y+6} l7 8 13 -15" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`:'');
 s+=row(96,'#ffd1cb','greater than 39°C','She has a high fever.',(x,y)=>HA.head(PP('mia','sad'),x+4,y,84,X.red+X.pad),1);
 s+=row(246,'#fff0bd','from 37.5°C to 39°C','She has a cold.',(x,y)=>HA.head(PP('mia','ok'),x+4,y,84,X.nose));
 s+=row(396,'#cdf5db','less than 37.5°C','She is fine.',(x,y)=>HA.head(PP('mia','happy'),x+4,y,84));
 s+=panel(18,606,1164,130)+T(42,644,'Look and complete:',22,'#8a6a4a','start')+T(42,700,'39.5°C is',30,K,'start')+R(172,668,196,46,'#c8f5d8',12,3.6)+T(270,701,'greater than',28)+T(386,700,'39°C. She has a high',30,K,'start')+R(690,668,120,46,'#c8f5d8',12,3.6)+T(750,701,'fever',28)+T(818,700,'.',30,K,'start');
 s+=T(1010,642,'WORD BANK',18,'#8a6a4a')+pill(872,656,98,36,'#fff','cold',21)+pill(982,656,140,36,'#fff','less than',21);
 s+=hud(1,'NURSE',{exp:.65});out('h3',s)})();

/* ===== 4 · L1 CHO THUỐC, NGHỈ NGƠI ===== */
(()=>{let s=HA.room('#ffe9f1','#ffdfea','#f1c890',490,'#fff');
 s+=HA.sign(845,82,360,'MEDICINE ROOM',RED,28);
 // tủ thuốc
 s+=R(530,150,640,330,'#c9743b',14,5)+R(546,166,608,298,'#fff6e2',8,4)+R(546,300,608,16,'#c9743b',0,4)+R(546,448,608,16,'#c9743b',0,4);
 const it=[['medicine','medicine'],['vitc','vitamin C'],['water','water'],['tissue','tissues'],['icepack','ice pack'],['plaster','plaster'],['syringe','injection'],['toy','teddy bear']];
 it.forEach(([k,n],i)=>{const x=622+(i%4)*152,y=222+(i>3?148:0);const on=k==='medicine',done=k==='water';s+=on?`<circle cx="${x}" cy="${y}" r="62" fill="#fff2a8"/><circle cx="${x}" cy="${y}" r="62" fill="none" stroke="#ffb02e" stroke-width="5" stroke-dasharray="12 9"/>`:'';s+=G(x,y-2,on?1.05:.92,I[k])+R(x-62,y+50,124,28,'#fff',9,3)+T(x,y+71,n,20)+(done?C(x+44,y-34,16,GRN,3)+`<path d="M${x+36} ${y-34} l6 7 10 -13" fill="none" stroke="#fff" stroke-width="4.4" stroke-linecap="round"/>`:'')});
 // bệnh nhân trên giường
 s+=HA.bed(170,580,{p:PP('mia','ok'),ex:X.red+X.pad,c:'#ff8fb3'})+hp(96,322,140,45,{n:1})+R(276,470,66,110,'#c9743b',8)+R(268,458,82,16,'#c9743b',6)+G(309,424,.7,I.water);
 s+=HA.nurse(430,596,270,{l:'side',r:'hold'})+G(338,392,0,'')+`<g transform="translate(352 508) rotate(-14)">${G(0,-12,.72,I.medicine)}</g>`;
 s+=bub(322,196,['Take this','medicine, Mia.'],192,{tx:112,sz:24});
 s+=bub(40,226,'Thank you, nurse!',220,{tx:120,sz:23});
 s+=panel(18,606,1164,130)+T(42,640,'Help Mia get better!',23,'#8a6a4a','start');
 const st=[['1','Give her some water.','#c8f5d8',I.water,1],['2','Give her some medicine.','#fff2a8',I.medicine],['3','Let her rest in bed.','#fff',I.bed]];
 st.forEach(([n,t,c,ic,ok],i)=>s+=btn(38+i*380,654,360,58,t,c,{icon:ic,is:.46,ok,sz:24}));
 s+=hud(1,'NURSE',{exp:.7,pt:'Patients 4 / 8',time:'01:48',coin:'135'});out('h4',s)})();

/* ===== 5 · L2 BÁC SĨ KHÁM ===== */
(()=>{let s=HA.room('#dff5ea','#d2efe0','#e7c59a',520,'#fff');
 s+=HA.sign(300,82,350,"DOCTOR'S ROOM",'#3567c9',28);
 // bảng đèn X-ray
 s+=R(612,110,290,330,'#e9eef4',14,5)+R(628,126,258,250,'#17324f',8,4)+glow(757,250,150,'#6fd0ff',.5)+G(757,258,2.5,I.skull(1))+`<g transform="translate(828 204)">${C(0,0,28,'none',5).replace(K,'#ffd23f')}</g>`+T(757,415,'X-RAY',30);
 s+=R(20,440,0,0,'none',0,0)+R(24,300,150,14,'#c9743b',4,3.6)+A.books(32,300,100,7,52)+HA.plant(68,566,.85,'#3567c9');
 // khách ngồi giường khám
 s+=R(140,470,230,40,'#5bc0eb',12)+P('M160 510 V588 M350 510 V588','none',10)+fig(PP('tom','sad'),255,520,270,{sit:1,l:'cheek',r:'cheek',sweat:1});
 s+=bub(150,160,['Doctor, I have a','headache.'],232,{tx:104,sz:24})+hp(200,548,112,30);
 s+=HA.doc(500,596,300,{l:'hold',r:'side'})+G(438,484,.8,I.clip);
 s+=bub(396,170,['Let me check','your head.'],190,{tx:104,sz:24});
 // phiếu bệnh án
 s+=panel(926,212,256,366,'#fffdf5')+R(1010,198,88,28,'#9aa3ad',8,3.6)+T(1054,256,'PATIENT CARD',23,'#3567c9')+HA.head(PP('tom','sad'),974,300,66)+T(1014,298,'Tom',25,K,'start')+T(1014,322,'8 years old',19,K,'start');
 [['Temperature','36.8°C',1],['Problem','headache',1],['Test','X-ray',1],['Treatment','?',0],['Bed','?',0]].forEach(([a,b,ok],i)=>{const y=362+i*42;s+=P(`M946 ${y+12} H1162`,'none',2,'opacity=".25"')+T(946,y,a,19,'#8a6a4a','start')+(ok?T(1162,y,b,22,K,'end'):pill(1096,y-22,66,28,'#fff2a8','?',20))});
 s+=panel(18,606,1164,130)+T(42,642,'You are the doctor. Which treatment is right for Tom?',24,K,'start');
 s+=btn(38,656,370,56,'Take medicine and rest','#c8f5d8',{icon:I.medicine,is:.46,ok:1,sz:23})+btn(428,656,350,56,'Put a plaster on his leg','#fff',{icon:I.plaster,is:.42,sz:23})+btn(798,656,366,56,'Go to the dentist','#fff',{icon:I.tooth,is:.44,sz:23});
 s+=hud(2,'DOCTOR',{c:YEL,rw:225,ex:392,exp:.3,pt:'Patients 2 / 8',coin:'310',day:'Day 1'});out('h5',s)})();

/* ===== 6 · L2 PHÒNG BỆNH NHIỀU GIƯỜNG ===== */
(()=>{let s=HA.room('#e6eeff','#dbe6ff','#f0d3a4',430,'#fff');
 s+=HA.sign(600,82,330,'PATIENTS’ ROOM','#3567c9',28)+HA.aircon(140,120,.9)+G(1070,132,1.05,I.tv);
 const xs=[128,364,600,836,1072],cols=['#ff8fb3','#5bc0eb','#ffd23f','#3fb68b'];
 const lab=['FEVER','HEADACHE','A COLD','BROKEN ARM'];
 const pt=[[PP('mia','sad'),X.red+X.pad,22],[PP('tom','ok'),'',58],[PP('gran','laugh'),X.stars,100],[PP('leo','ok'),'',71]];
 xs.forEach((x,i)=>{if(i<4){s+=HA.bed(x,470,{p:pt[i][0],ex:pt[i][1],c:cols[i],n:i+1})+hp(x-68,208,130,pt[i][2],{n:0})+T(x+4,200,lab[i],20)}
  else s+=`<g opacity=".55">${HA.bed(x,470,{c:'#dfe6ee',hb:'#f4f6f9'})}</g>`+`<rect x="${x-104}" y="238" width="208" height="236" rx="18" fill="none" stroke="${K}" stroke-width="5" stroke-dasharray="14 11"/>`+C(x,316,32,GRN)+P(`M${x-15} 316 h30 M${x} 301 v30`,'none',9).replace(K,'#fff')+pill(x-82,372,164,42,'#fff3c4','NEW BED · 150',19)});
 s+=glow(600,380,140,'#7be0a0',.0);
 s+=bub(646,254,['I feel great!'],152,{tx:18,lean:-14,sz:22,c:'#e3ffec'});
 s+=HA.doc(482,622,186,{r:'side'})+HA.nurse(1128,626,150,{l:'hold'});
 s+=HA.head(PP('ben','sad'),252,560,0)+fig(PP('lily','sad'),225,612,176,{l:'cheek'})+bub(36,500,['I have a','toothache.'],132,{tx:112,lean:28,sz:20,d:.6});
 s+=bub(690,490,['Bed 3 is green. Check her again!'],340,{tx:290,sz:21,lean:78,d:.9});
 s+=panel(18,634,1164,104)+T(42,676,'Gran is',26,K,'start')+T(42,708,'100% healthy.',26,'#2a8f57','start');
 s+=btn(236,660,300,56,'1 · Check again','#8fdcff',{icon:I.steth,is:.48,sz:24})+P('M546 688 h22 m-9 -9 l9 9 -9 9','none',5)+btn(580,660,270,56,'2 · Go home!','#c8f5d8',{icon:HA.heart(0,4,2),is:.8,sz:24})+P('M860 688 h22 m-9 -9 l9 9 -9 9','none',5)+btn(894,660,270,56,'3 · Pay  +50','#fff3c4',{icon:coin(0,0,30),is:.7,sz:24});
 s+=hud(2,'DOCTOR',{c:YEL,rw:225,ex:392,exp:.55,pt:'Patients 5 / 8',coin:'310',time:'03:05',day:'Day 2'});out('h6',s)})();

/* ===== 7 · CỬA HÀNG NÂNG CẤP ===== */
(()=>{let s=`<rect width="1200" height="750" fill="#ffefc4"/>`+[...Array(15)].map((_,i)=>`<rect x="${i*84}" width="42" height="750" fill="#ffe7ab"/>`).join('');
 s+=R(-6,-10,1212,90,RED,0,5)+[...Array(16)].map((_,i)=>P(`M${i*76-6} 80 h76 v18 a38 26 0 0 1 -76 0Z`,i%2?'#fff':RED,4)).join('')+T(40,56,'HOSPITAL SHOP',42,'#fff','start')+pill(960,18,210,46,'#fff3c4','310 coins',25)+coin(988,41,16);
 const it=[['bed','New bed','+1 patient',150,'2 / 6'],['ac','Air conditioner','Patients wait longer',200,'NEW'],['xmach','X-ray machine','Find the problem faster',300,'NEW'],['medicine','Big medicine box','More kinds of medicine',120,'Lv 2'],['sofa','Soft chairs','+2 chairs',80,'4 / 8'],['tv','TV','Happy patients, more tips',180,'NEW'],['fish','Fish tank','Patients feel calm',90,'NEW'],['amb','Ambulance','Open level 5',900,'LOCKED']];
 it.forEach(([k,n,e,p,tag],i)=>{const x=26+(i%4)*290,y=140+(i>3?262:0),can=p<=310;s+=panel(x,y,276,240,can?'#fff':'#eee7da')+R(x+14,y+14,248,112,['#d9f3ff','#e3ffec','#e4dcff','#ffe0ec'][i%4],14,3.4)+G(x+138,y+72,1.05,k==='amb'?I.amb(1):I[k])+T(x+138,y+153,n,25)+T(x+138,y+178,e,19,'#8a6a4a')+pill(x+46,y+190,184,38,can?'#7be0a0':'#cfc6b6',`Buy · ${p}`,23)+coin(x+72,y+209,12);
  s+=pill(x+186,y-10,84,30,tag==='NEW'?RED:tag==='LOCKED'?'#8a8398':YEL,tag,17,tag==='NEW'||tag==='LOCKED'?'#fff':K)});
 s+=HA.nurse(70,745,0)+R(18,666,1164,68,CREAM,20,4)+T(600,709,'“Can I buy an air conditioner, please?”<tspan dx="44">“Sure! That’s 200 coins.”</tspan>',27);
 out('h7',s)})();

/* ===== 8 · PHÒNG KHÁM LỚN DẦN ===== */
(()=>{let s=`<rect width="1200" height="750" fill="#bdeaff"/>`+A.sun(90,110,38)+A.cloud(300,130,1)+A.cloud(640,190,.8)+P('M-10 560 Q300 470 600 560 T1220 520 V760 H-10Z','#8fd87a',0)+P('M-10 610 Q400 570 1220 604 V760 H-10Z','#a5e08c',0)+`<rect y="650" width="1200" height="100" fill="#f4e3c1"/>`+`<path d="M0 650 H1200" ${S(4)}/>`;
 s+=T(600,58,'FROM A SMALL CLINIC TO A BIG HOSPITAL',36);
 s+=trees([[40,640,.8],[1165,640,.95],[388,640,.6]]);
 s+=HA.building(205,640,230,1,'#ffe9b8','',{r:TEAL,fh:120});
 s+=HA.building(560,640,290,3,'#ffd9e4','',{r:'#ff8a2b',n:4,fh:88});
 s+=HA.building(945,640,360,5,'#ffffff','',{r:RED,n:5,fh:84});
 s+=G(1000,184,.0,'')+G(745,622,.95,I.amb(1))+A.bench(340,644,.0);
 const tag=(x,t,d,c)=>panel(x-150,664,300,72,c,18)+T(x,693,t,25)+T(x,720,d,19,'#6a4a32');
 s+=tag(205,'SMALL CLINIC','2 beds · 1 nurse','#d2f5f2')+tag(560,'FAMILY CLINIC','4 beds · doctor · X-ray','#ffe3c7')+tag(945,'BIG HOSPITAL','6 beds · ambulance · air con','#ffd8d4');
 const ar=(x,p)=>P(`M${x-34} 480 h46 v-18 l34 32 -34 32 v-18 h-46z`,YEL)+pill(x-50,418,92,36,'#fff3c4','&#160;&#160;&#160;&#160;'+p,20)+coin(x-31,436,11);
 s+=ar(362,500)+ar(735,1500);
 s+=fig(PP('mia','laugh'),310,642,104,{l:'wave'})+HA.nurse(100,642,112)+HA.doc(430,642,0.01);
 out('h8',s)})();

/* ===== 9 · 3 CẤP ĐỘ ===== */
(()=>{let s='';const col=[['STARTERS','#fff0bd','#ffb02e',PP('ben','sad'),'',['I’m hot.','My head hurts.'],['His head hurts.','Give him some water.','Put him in bed.'],'hot · head · water · bed'],
 ['MOVERS','#d3f1ff',BLU,PP('mia','sad'),X.red+X.thermo,['I’ve got a temperature','and a cough.'],['She has got a fever.','She must take medicine.','She needs to rest.'],'temperature · cough · fever'],
 ['FLYERS','#ffdbe6',RED,PP('gran','sad'),X.nose+X.scarf,['I’ve had a sore throat','since Monday, and I','couldn’t sleep last night.'],['Her temperature is higher','than yesterday.','She should drink warm water','and stay in bed for 2 days.'],'sore throat · since · should']];
 col.forEach(([n,c,d,p,ex,b,a,w],i)=>{const x=i*400;s+=`<rect x="${x}" width="400" height="750" fill="${c}"/>`+(i?`<path d="M${x} 0 V750" ${S(5)}/>`:'')+R(x+70,18,260,56,d,16)+T(x+200,58,n,34,i===0?K:'#fff')+`<rect x="${x+3}" y="440" width="395" height="40" fill="#fff" opacity=".45"/>`+fig(p,x+110,476,i?270:236,{mid:ex,l:'cheek'})+(i?HA.doc:HA.nurse)(x+300,476,258,{l:'hold',o:i===2?{hair:'side',hairC:'#4a3326',acc:['glasses']}:null})+G(x+238,390,.6,I.clip)+bub(x+(i===2?44:54),i===2?84:104,b,i===2?312:292,{tx:62,sz:24,d:i?1.1:2});
  s+=panel(x+20,496,360,184,'#fff')+T(x+200,526,i===0?'NURSE CHOOSES':'DOCTOR CHOOSES',19,'#8a6a4a')+a.map((t,j)=>{const lh=i===2?35:42;return T(x+(i===2?40:62),558+j*lh,t,i===2?23:25,K,'start')+(i===2?'':C(x+44,550+j*lh,8,GRN,3))}).join('')+T(x+200,724,w,21)});
 out('h9',s)})();
})();
