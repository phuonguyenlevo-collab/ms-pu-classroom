/* MS.UYÊN ART GALLERY – 6 bức tranh (tự vẽ). GA.SC.<tên>() → SVG 1200×800 */
(function(){
const{K,S,R,P,C,E,T,G,A,sh,hi,grad,glow,rng,id,fig,wrap,SC}=GA;
const many=(n,f)=>[...Array(n)].map((_,i)=>f(i)).join('');

/* ================= 1 · SIÊU THỊ ================= */
const PAL=['#e8453c','#3567c9','#ffd23f','#3fb68b','#b48cf2','#ff8a2b','#5bc0eb','#ff8fb3'];
const prod={ // món trên kệ, đáy tại y=0
 box:(c,d)=>R(-17,-54,34,54,c,3,3)+C(0,-32,10,'#fff',2.4)+P('M-10 -10 H10',undefined,3)+C(0,-32,4,d,0),
 can:(c,d)=>R(-14,-36,28,36,c,5,3)+R(-14,-26,28,14,'#fff',0,2.4)+C(0,-19,4,d,0)+E(0,-36,14,4,'#dfe5ea',2.6),
 bottle:(c,d)=>P('M-12 0 V-34 Q-12 -42 -6 -46 V-58 H6 V-46 Q12 -42 12 -34 V0Z',c,3)+R(-12,-28,24,14,'#fff',0,2.4)+R(-7,-64,14,8,d,2,2.6)+hi('M-7 -10 v0 M-7 -36 v4',3),
 jar:(c,d)=>P('M-15 0 V-28 Q-15 -36 -9 -38 H9 Q15 -36 15 -28 V0Z',c,3)+R(-13,-46,26,9,d,3,2.8)+R(-9,-24,18,13,'#fff',2,2.2),
 bag:(c,d)=>P('M-19 -52 l4 5 5 -5 5 5 5 -5 5 5 5 -5 5 5 4 -5 L18 0 H-18Z',c,3)+E(0,-25,12,10,'#fff',2.4)+C(-3,-25,4,d,0)+C(5,-23,4,d,0),
 milk:(c,d)=>P('M-13 0 V-38 L-7 -52 H7 L13 -38 V0Z','#fff',3)+R(-13,-26,26,16,c,0,2.6)+P('M-13 -38 H13',undefined,2.4)};
const row=(x,y,w,kinds,seed)=>{const r=rng(seed);let s='',a=x+20;while(a<x+w-14){const k=kinds[r()*kinds.length|0],c=PAL[r()*PAL.length|0],d=PAL[r()*PAL.length|0],n=2+(r()*2|0);for(let i=0;i<n&&a<x+w-14;i++){s+=G(a,y,.92,prod[k](c,d));a+=36}a+=5}return s};
const shelf=(x,y,w,rows,kinds,seed,c='#8a9bb0')=>{const h=rows*84+18;let s=R(x-8,y,w+16,h,'#f4f7fb',6)+sh(`M${x} ${y+4} H${x+w} V${y+18} H${x}Z`,.12);
 for(let i=0;i<rows;i++){const yy=y+(i+1)*84-6;s+=`<rect x="${x}" y="${yy-72}" width="${w}" height="72" fill="#dbe5ee"/>`+row(x,yy,w,Array.isArray(kinds[0])?kinds[i]:kinds,seed+i*77)+R(x-8,yy,w+16,14,c,3,3.4);for(let a=x+14;a<x+w-30;a+=74)s+=R(a,yy+2,30,10,'#fff',2,2)+`<path d="M${a+6} ${yy+7} h16" stroke="#e8453c" stroke-width="3"/>`}return s};
const FR={apple:(c='#e8453c')=>P('M0 -11 C10 -19 21 -9 17 5 C13 17 4 19 0 15 C-4 19 -13 17 -17 5 C-21 -9 -10 -19 0 -11Z',c,3)+P('M0 -11 q1 -7 5 -9',undefined,2.6)+hi('M-10 -4 q0 -5 4 -6',3),orange:()=>C(0,0,16,'#ff9f1c',3)+hi('M-8 -4 q1 -5 5 -6',3)+C(3,-9,2,K,0),lemon:()=>E(0,0,18,13,'#ffe14d',3)+hi('M-9 -3 q3 -4 7 -4',3),pear:()=>P('M0 -18 C8 -18 8 -6 12 0 C18 10 8 18 0 18 C-8 18 -18 10 -12 0 C-8 -6 -8 -18 0 -18Z','#b5d94c',3)+P('M0 -18 v-6',undefined,2.6),tomato:()=>C(0,1,15,'#ff5a4e',3)+P('M-7 -11 L0 -6 L7 -11 M0 -6 V-14',undefined,2.6),cabbage:()=>C(0,0,19,'#8fd46a',3)+P('M-14 -8 Q0 -2 0 18 M14 -8 Q4 0 0 18 M0 -18 V0',undefined,2.4),pine:()=>P('M-10 -14 L-18 -34 L-6 -24 L0 -42 L6 -24 L18 -34 L10 -14Z','#3fb68b',3)+E(0,6,15,21,'#f6b53c',3)+P('M-12 -4 L10 18 M-14 8 L4 24 M12 -4 L-10 18 M14 8 L-4 24',undefined,1.8),melon:()=>E(0,0,30,22,'#3f9b52',3)+P('M-16 -18 Q-24 0 -16 18 M0 -22 V22 M16 -18 Q24 0 16 18','none',4,'opacity=".45"')};
SC.FR=FR;
const pile=(x,y,f,cols,rows,dx=34,c)=>{let s='';for(let j=rows-1;j>=0;j--)for(let i=0;i<cols-j;i++)s=G(x+(i-(cols-j-1)/2)*dx,y-j*20,1,FR[f](c))+s;return s};
const stall=(x,y,w,c,items)=>{let s=P(`M${x-10} ${y} L${x+14} ${y-54} H${x+w-14} L${x+w+10} ${y}Z`,'#c98a4a');const n=items.length;items.forEach((it,i)=>{const cx=x+w*(i+.5)/n;s+=pile(cx,y-20,it[0],it[2]||4,it[3]||2,it[4]||32,it[5])});
 s+=R(x-12,y-8,w+24,92,c,8)+many(Math.floor((w+10)/26),i=>`<path d="M${x+6+i*26} ${y+6} V${y+70}" stroke="${K}" stroke-width="2.4" opacity=".28"/>`)+sh(`M${x-9} ${y+62} H${x+w+9} V${y+80} H${x-9}Z`,.14);
 items.forEach((it,i)=>{const cx=x+w*(i+.5)/n;s+=R(cx-32,y+10,64,34,'#fff',5,3)+T(cx,y+35,it[1],21,'#e8453c')});return s};
SC.market=function(){const[d1,wall]=grad('#fff3cf','#ffe3a0'),[d2,floor]=grad('#e9dcc6','#f8efdf');let s=`<defs>${d1}${d2}</defs><rect width="1200" height="800" fill="${wall}"/>`;
 s+=many(12,i=>`<rect x="0" y="${100+i*30}" width="1200" height="12" fill="#fff" opacity=".28"/>`);
 s+=`<rect width="1200" height="70" fill="#51607a"/>`+P('M0 70 H1200',undefined,5)+many(5,i=>P(`M${70+i*265} 0 V34`,undefined,4)+R(10+i*265,34,120,16,'#fff',6,3.6)+`<path d="M${14+i*265} 50 L${-30+i*265} 190 H${170+i*265} L${126+i*265} 50Z" fill="#fff" opacity=".2"/>`);
 // kệ hàng sau
 s+=shelf(290,176,300,3,[['box','bag'],['can','jar'],['bottle','box']],11)+shelf(632,176,250,3,[['jar','can'],['box','bag'],['can','bottle']],52);
 // tủ lạnh
 s+=R(16,150,232,356,'#dfe9f2',10)+R(16,150,232,42,'#3567c9',10)+T(132,180,'COLD DRINKS',23,'#fff')+[28,136].map((x,i)=>R(x,202,102,292,'#bfe6fb',4,3.6)+many(4,j=>many(3,q=>G(x+20+q*31,266+j*72,.84,j%2?prod.milk(PAL[(q+j+i)%8],K):prod.bottle(['#ffb02e','#e8453c','#7bd86a','#b48cf2'][(j+i+q)%4],'#fff')))+R(x,266+j*72,102,6,'#fff',0,2.4))+`<path d="M${x+14} 214 L${x+60} 214 L${x+18} 330 L${x+14} 330Z" fill="#fff" opacity=".35"/>`+R(i?x+6:x+88,320,8,60,'#8a9bb0',4,3)).join('');
 // bánh mì
 s+=R(930,206,256,220,'#a8683a',8)+many(2,j=>`<rect x="942" y="${220+j*98}" width="232" height="78" fill="#7d4a26"/>`+R(930,296+j*98,256,14,'#c98a4a',3,3.4))+many(5,i=>G(968+i*46,282,1,P('M-20 12 C-26 -4 -20 -18 0 -18 C20 -18 26 -4 20 12Z','#e7a55c',3)+P('M-10 -12 l4 10 M2 -14 l4 10 M12 -10 l2 8',undefined,2.4)))+many(3,i=>G(980+i*76,384,1,P('M-30 8 C-36 -6 -20 -16 0 -16 C20 -16 36 -6 30 8 Q0 -2 -30 8Z','#f0b04c',3)+P('M-16 -12 L-12 0 M0 -16 V-2 M16 -12 L12 0',undefined,2.4)));
 s+=P('M920 200 H1196 L1184 150 H932Z','#fff')+many(6,i=>P(`M${932+i*44} 150 h22 L${947+i*47} 200 h-24Z`,'#e8453c',3))+many(6,i=>P(`M${920+i*46} 200 h46 q-4 24 -23 24 q-19 0 -23 -24Z`,i%2?'#fff':'#e8453c',3.4))+R(966,96,184,46,'#fff',10)+T(1058,129,'BAKERY',30,'#8a4a2a');
 // biển treo
 s+=P('M330 70 V92 M520 70 V92 M676 70 V92 M840 70 V92',undefined,4)+R(310,92,232,54,'#3fb68b',12)+T(426,130,'FOOD',34,'#fff')+R(660,92,196,54,'#e8453c',12)+T(758,130,'SALE 50%',32,'#fff');
 s+=A.clock(590,130,32,5,30,'#3567c9');
 // sàn
 s+=`<rect y="470" width="1200" height="330" fill="${floor}"/>`+P('M0 470 H1200',undefined,4)+many(5,i=>`<path d="M0 ${505+i*i*13+i*24} H1200" stroke="#cdb996" stroke-width="${2+i*.6}"/>`)+`<path d="M280 476 L200 800 H560 L600 476Z M640 476 L720 800 H1020 L900 476Z" fill="#fff" opacity=".28"/>`;
 // nhân viên xếp hàng (xa) + em bé với kẹo
 s+=fig({hair:'bun',hairC:'#8a5a32',top:'apron',topC:'#fff',top2:'#3fb68b',pantsC:'#3d5a98',shoe:'#1f1a17',face:'ok',build:'adult'},752,512,196,{r:'up',l:'hold'})+G(786,372,.9,prod.box('#ffd23f','#e8453c'));
 // quầy trái cây
 s+=stall(330,486,330,'#4cae6b',[['apple','$2',4,3],['orange','$3',3,3],['lemon','$1',3,2]]);
 // CÔ VUI: xe đẩy đầy đồ, bé gái ngồi trong xe
 const cart=(x,y,k,inn)=>G(x,y,k,P('M-104 -150 H-84 L-60 -40 H86',undefined,8)+inn+P('M-82 -140 H112 L92 -40 H-60Z','rgba(190,226,248,.55)',5)+P('M-78 -116 H107 M-73 -92 H102 M-67 -66 H97 M-50 -140 L-34 -40 M-14 -140 L-6 -40 M24 -140 L24 -40 M62 -140 L54 -40 M94 -140 L80 -40',undefined,2.8)+P('M-60 -40 L-70 -16 H92',undefined,6)+C(-52,-4,13,'#4b4f58')+C(76,-4,13,'#4b4f58')+C(-52,-4,4,'#fff',0)+C(76,-4,4,'#fff',0)+R(-118,-160,34,16,'#e8453c',7));
 const goods=fig({hair:'pig',hairC:'#8a5a32',top:'heart',topC:'#ff8fb3',face:'laugh',clip:'#ffd23f'},-34,-40,196,{sit:'cut',l:'up',r:'wave',noshadow:1})+G(26,-116,1.1,prod.milk('#5bc0eb','#fff'))+G(54,-126,1.25,prod.box('#ff8a2b','#3567c9'))+G(82,-112,1.1,prod.bottle('#ffb02e','#3fb68b'))+G(70,-172,1,FR.pine())+P('M96 -120 L128 -218 Q138 -226 142 -214 L116 -116Z','#e7a55c',3.6)+P('M112 -160 l12 4 M118 -180 l12 4 M124 -200 l11 4',undefined,2.6);
 s+=fig({hair:'wavy',hairC:'#4a3326',top:'cardigan',topC:'#ffd23f',top2:'#fff',bottom:'dress',pantsC:'#e8453c',shoe:'#8a5a32',face:'laugh',acc:['earring','bag'],bagC:'#3fb68b',build:'adult'},188,770,386,{r:'push',l:'down'});
 s+=E(370,768,130,12,'rgba(0,0,0,.18)',0)+cart(366,764,1.16,goods);
 // ANH BUỒN: làm rơi trứng, túi rách
 s+=fig({hair:'messy',hairC:'#1f1a17',top:'hoodie',topC:'#5bc0eb',bottom:'jeans',pantsC:'#3d5a98',shoe:'#fff',face:'sad',acc:['glasses'],build:'adult'},862,752,372,{l:'cheek',r:'low',tear:1,
   item:P('M170 200 H206 L202 226 L196 220 L190 232 L184 222 L176 230 L172 218Z','#e7c59a',3)+P('M176 200 q12 -16 24 0',undefined,3)});
 const splat=(x,y,k)=>G(x,y,k,P('M-44 0 C-50 -14 -20 -10 -14 -16 C0 -22 18 -18 26 -10 C50 -10 48 10 28 10 C16 18 -10 16 -20 10 C-34 14 -44 10 -44 0Z','#fff',3.4)+E(0,-3,14,8,'#ffb02e',3)+hi('M-6 -5 q3 -3 6 -3',2.6,.9));
 const crack=(x,y,k,r)=>G(x,y,k,P('M-16 0 l6 -7 5 7 6 -8 5 8 6 -7 4 7 C16 18 -16 18 -16 0Z','#fdeedd',3),r);
 s+=splat(976,756,1.1)+splat(1080,776,.86)+splat(1018,722,.7)+crack(1024,770,1.1,20)+crack(934,776,.9,-24)+crack(1064,738,.9,160);
 s+=G(1130,742,1,P('M-52 0 L-44 -30 H50 L56 0 L46 16 H-42Z','#b9a284',3.8)+many(4,i=>E(-26+i*20,-14,8,6,'#8d785c',2.4))+P('M-44 -30 L-50 -62 H42 L50 -30Z','#cdb79a',3.8)+T(-2,-40,'EGGS',18));
 s+=G(702,640,.9,P('M-34 0 L-14 -86 H14 L34 0Z','#ffd23f')+P('M-18 -70 L-30 0 M18 -70 L30 0',undefined,2.6)+P('M0 -66 L13 -44 H-13Z','#fff',3)+T(0,-47,'!',16)+T(0,-14,'WET',19));
 // mèo trộm cá
 s+=A.cat(1108,560,1.02,'#ff9f43',{wow:1})+G(1080,548,.95,P('M-34 0 C-20 -20 14 -20 26 0 C14 20 -20 20 -34 0Z','#8fc7e8',3.4)+P('M24 0 L46 -14 V14Z','#8fc7e8',3.4)+C(-18,-4,3,K,0)+P('M-6 -10 q6 10 0 20',undefined,2.6));
 return wrap(s)};

/* ================= 2 · ĐÊM NOEL (2 bản A / B khác nhau 8 điểm) ================= */
SC.xmas=function(v){const B=v==='B';const[d1,wall]=grad('#c8483f','#a93a35'),[d2,fl]=grad('#b9763f','#cf8d52');let s=`<defs>${d1}${d2}</defs><rect width="1200" height="800" fill="${wall}"/>`;
 s+=many(20,i=>`<rect x="${i*62}" y="0" width="26" height="560" fill="#fff" opacity=".07"/>`)+R(-10,430,1220,130,'#8a4326',0)+many(15,i=>R(14+i*82,448,58,94,'#a35433',6,3))+R(-10,418,1220,16,'#b9683f',0,3.6);
 s+=`<rect y="556" width="1200" height="244" fill="${fl}"/>`+P('M0 556 H1200',undefined,5)+many(5,i=>`<path d="M0 ${590+i*44} H1200" stroke="#8a5227" stroke-width="3" opacity=".5"/>`)+many(9,i=>`<path d="M${60+i*140} ${590+(i%4)*44} v44" stroke="#8a5227" stroke-width="3" opacity=".5"/>`);
 // cửa sổ: tuyết / trăng sao
 s+=A.window(66,110,220,240,B?'#22306b':'#a9dcf5',(B?C(236,162,26,'#ffe99a')+C(248,154,22,'#22306b',0)+many(14,i=>C(80+(i*53)%200,122+(i*37)%120,2.4,'#fff',0)):A.cloud(150,150,.6)+many(26,i=>C(74+(i*47)%210,116+(i*61)%220,4+(i%3),'#fff',0)))+P('M50 330 Q110 280 176 316 Q240 280 300 320 V360 H50Z','#fff',3)+G(120,330,.42,P('M0 -150 L-52 -60 H-30 L-70 0 H70 L30 -60 H52Z',B?'#1f5a45':'#3f9b6a',5)),'#2f8a5b');
 // lò sưởi
 s+=R(430,250,330,316,'#d9a58a',4)+many(6,j=>many(5,i=>R(434+i*66-(j%2)*32<434?434:434+i*66-(j%2)*32,254+j*52,Math.min(60,758-(434+i*66-(j%2)*32)),46,j%2?'#c98669':'#d39478',5,2.6))).replace(/x="-?\d+" y="\d+" width="-\d+[^>]*>/g,'')+R(400,226,390,30,'#f4e3c8',6)+R(414,254,362,14,'#dcc6a4',3,3.4)+P('M500 566 V400 Q500 340 595 340 Q690 340 690 400 V566Z','#2a1713')+glow(595,520,130,'#ff9a2b',.9)+P('M534 548 L650 530 M540 530 L656 550','none',20)+`<path d="M534 548 L650 530 M540 530 L656 550" stroke="#8a4a26" stroke-width="12" stroke-linecap="round"/>`+
  P('M596 410 C620 450 650 460 640 506 C634 538 560 540 552 506 C546 474 572 478 566 446 C584 452 592 436 596 410Z','#ff7a1f')+P('M598 456 C614 480 624 486 618 510 C612 530 580 530 576 510 C574 492 592 486 598 456Z','#ffd23f',0);
 // đồ trên lò: nến, khung ảnh, đồng hồ, tất
 s+=A.clock(595,140,52,B?10:8,0,'#8a5a32')+R(424,176,62,50,'#ffd23f',4,3.6)+R(431,183,48,36,'#bfe6fb',2,2.6)+G(445,218,.16,'')+C(447,202,8,'#ffe2cc',2.4)+C(464,202,8,'#ffe2cc',2.4)+P('M437 219 q10 -14 20 0 M454 219 q10 -14 20 0','#e8453c',2.4);
 s+=[704,744].map((x,i)=>glow(x,166-i*14,44,'#ffe08a',.8)+R(x-9,186-i*16,18,40+i*16,'#fff8e6',3,3.4)+P(`M${x} ${156-i*16} q12 16 0 24 q-12 -8 0 -24Z`,'#ff9f1c',2.8)).join('');
 const sock=(x,c)=>G(x,262,1,P('M-17 0 H17 V44 Q20 58 32 62 Q42 70 32 82 H-2 Q-17 80 -17 62Z',c,3.8)+R(-21,-6,42,18,'#fff',7,3.6)+C(8,62,3,'#fff',0)+C(0,38,3,'#fff',0));
 s+=sock(462,'#e8453c')+sock(548,'#3fb68b')+sock(634,'#ffd23f')+(B?'':sock(716,'#5bc0eb'));
 // dây lá thông
 s+=P('M0 60 Q150 128 300 60 Q450 128 600 60 Q750 128 900 60 Q1050 128 1200 60',undefined,20)+`<path d="M0 60 Q150 128 300 60 Q450 128 600 60 Q750 128 900 60 Q1050 128 1200 60" fill="none" stroke="#2f8a5b" stroke-width="12"/>`+many(24,i=>{const t=(i%6+.5)/6,x=(Math.floor(i/6)*300)+t*300,y=60+4*34*t*(1-t);return glow(x,y+8,22,['#ffd23f','#ff6b6b','#5bc0eb','#b9f0a3'][i%4],.75)+C(x,y+8,8,['#ffd23f','#ff6b6b','#5bc0eb','#b9f0a3'][i%4],2.8)});
 // cây thông
 const tree=(()=>{let t=R(-16,-40,32,44,'#8a5a32')+P('M-44 0 H44 L34 46 H-34Z','#e8453c')+P('M-46 0 H46 V14 H-46Z','#ffd23f',3.4);[[-20,150,120],[-104,126,112],[-182,100,104],[-254,70,96]].forEach(([y,w,h],i)=>{t+=P(`M0 ${y-h} C${-w*.3} ${y-h*.4} ${-w*.7} ${y-14} ${-w} ${y} Q${-w*.75} ${y+18} ${-w*.5} ${y+4} Q${-w*.25} ${y+24} 0 ${y+8} Q${w*.25} ${y+24} ${w*.5} ${y+4} Q${w*.75} ${y+18} ${w} ${y} C${w*.7} ${y-14} ${w*.3} ${y-h*.4} 0 ${y-h}Z`,i%2?'#2f8a5b':'#379a67')});
  t+=[[-92,-24],[-30,-34],[38,-22],[100,-28],[-64,-110],[8,-116],[74,-104],[-40,-186],[36,-190],[0,-256],[-14,-70],[56,-150]].map(([x,y],i)=>C(x,y,12,['#e8453c','#ffd23f','#5bc0eb','#ff8fb3','#b48cf2'][i%5],3)+hi(`M${x-5} ${y-3} q1 -4 5 -5`,2.6,.9)).join('');
  t+=P('M-112 -18 Q0 40 118 -40 M-92 -100 Q10 -44 96 -122 M-66 -180 Q8 -136 66 -198','none',7,'opacity=".9"')+`<path d="M-112 -18 Q0 40 118 -40 M-92 -100 Q10 -44 96 -122 M-66 -180 Q8 -136 66 -198" fill="none" stroke="#ffe99a" stroke-width="3.4"/>`;return t})();
 s+=E(976,620,150,18,'rgba(0,0,0,.2)',0)+G(976,570,1.2,tree);
 s+=B?G(976,158,1.1,P('M-13 34 L0 -2 L13 34Z','#fff',3.4)+C(0,-10,11,'#ffe2cc',3.2)+P('M-10 14 C-36 -10 -40 20 -10 24Z M10 14 C36 -10 40 20 10 24Z','#d4f1ff',3)+E(0,-28,13,4,'none',3)):glow(976,146,74,'#fff3a0',.95)+P('M976 104 l12 26 28 3 -21 19 6 28 -25 -14 -25 14 6 -28 -21 -19 28 -3Z','#ffd23f');
 // tranh treo tường
 s+=R(318,120,84,104,'#8a5a32',5)+R(328,130,64,84,'#bfe6fb',2,3)+G(360,206,.5,P('M-60 16 C-60 -40 60 -40 60 16Z','#fff',5)+C(0,-46,30,'#fff',5)+C(-9,-50,3,K,0)+C(9,-50,3,K,0)+P('M0 -44 l24 6 -24 3Z','#ff8a2b',3));
 // ghế bành + ông
 s+=E(170,676,150,16,'rgba(0,0,0,.2)',0)+P('M52 660 V470 Q52 388 168 388 Q284 388 284 470 V660Z','#3a6fb8')+P('M86 640 V480 Q90 420 168 420 Q246 420 250 480 V640',undefined,3,'opacity=".4"')+many(3,i=>C(128+i*40,456,5,'#ffd23f',2.6))+R(80,560,176,76,'#4b84d0',14);
 s+=fig({hair:'side',hairC:'#dfe3e8',top:'sweater',topC:B?'#3fb68b':'#8a5a32',top2:'#fff',bottom:'pants',pantsC:'#4b4f58',shoe:'#8a5a32',face:B?'shy':'happy',acc:['glasses']},168,664,290,{sit:1,l:B?'down':'fwd',r:B?'down':'fwd',mid:B?'':P('M62 178 Q82 168 100 180 Q118 168 138 178 V212 Q118 202 100 214 Q82 202 62 212Z','#fff',3.6)+P('M100 180 V212',undefined,3)+P('M58 176 L58 214 Q80 206 100 218 Q120 206 142 214 V176','none',4.5)+P('M70 186 q12 -4 22 2 M70 196 q12 -4 22 2 M108 188 q12 -6 22 -2 M108 198 q12 -6 22 -2',undefined,2)})+P('M80 600 V640',undefined,0);
 s+=R(38,548,52,116,'#4b84d0',20)+R(246,548,52,116,'#4b84d0',20)+(B?T(306,520,'z',36,'#fff')+T(332,486,'z',50,'#fff')+T(368,440,'Z',66,'#fff'):'');
 // thảm
 s+=E(640,712,330,64,'#2f8a5b')+E(640,712,300,54,'none',3)+`<ellipse cx="640" cy="712" rx="314" ry="59" fill="none" stroke="#ffd23f" stroke-width="7" stroke-dasharray="4 14" stroke-linecap="round"/>`;
 // mèo
 s+=B?A.cat(326,770,1.15,'#ff9f43',{wow:1})+C(392,760,17,'#e8453c',3.6)+P('M378 752 q14 8 28 2 M380 768 q12 -8 26 -2 M406 768 q26 10 44 -2',undefined,2.6):A.catSleep(330,772,1,'#ff9f43');
 // bàn trà bánh
 s+=P('M746 700 L738 776 M910 700 L918 776',undefined,11)+E(828,696,112,20,'#a8683a')+E(828,690,112,20,'#c98a4a');
 s+=B?E(828,688,56,11,'#fff',3.4)+P('M786 684 V640 Q828 626 870 640 V684 Q828 700 786 684Z','#7a4426',3.8)+P('M786 640 Q828 656 870 640 Q870 662 858 656 Q850 672 842 656 Q832 670 822 656 Q812 672 804 656 Q790 664 786 640Z','#fff',3)+C(828,628,11,'#e8453c',3)+P('M808 630 l12 -6 M848 630 l-12 -6','none',5):E(820,688,58,11,'#fff',3.4)+[[790,676],[822,680],[852,676],[806,662],[838,662]].map(([x,y])=>C(x,y,15,'#e7a55c',3.2)+C(x-4,y-3,2.6,'#6b3a1a',0)+C(x+5,y+1,2.6,'#6b3a1a',0)+C(x-1,y+6,2.6,'#6b3a1a',0)).join('');
 s+=G(906,680,1,R(-13,-28,26,28,'#fff',5,3.4)+P('M13 -22 q14 0 0 16',undefined,3.4)+P('M-4 -36 q5 -7 0 -14 M5 -36 q5 -7 0 -14','none',2.4,'opacity=".5"')+P('M-13 -16 H13','none',4)+`<path d="M-11 -16 H11" stroke="#e8453c" stroke-width="4"/>`);
 // bé gái, bé trai mở quà
 s+=fig({hair:'pig',hairC:'#4a3326',hat:'beanie',hatC:'#e8453c',top:'sweater',topC:B?'#ffd23f':'#ff8fb3',top2:'#fff',bottom:'skirt',pantsC:'#3567c9',socks:'#fff',shoe:'#e8453c',face:'grin',clip:'#ffd23f'},528,744,268,{l:'up',r:'wave'});
 s+=fig({hair:'spiky',hairC:'#1f1a17',top:'stripe',topC:'#fff',top2:'#3fb68b',bottom:'pants',pantsC:'#8a5a32',shoe:'#fff',face:'star'},668,748,252,{l:'fwd',r:'fwd',mid:G(100,214,.62,A.gift(-48,0,96,70,B?'#b48cf2':'#5bc0eb','#ffd23f'))});
 // quà dưới cây
 s+=A.gift(1040,706,112,84,'#e8453c','#ffd23f')+A.gift(962,724,84,58,'#3567c9','#fff')+A.gift(1118,760,66,92,'#3fb68b','#ff8fb3')+(B?A.gift(1010,776,92,46,'#ffd23f','#e8453c'):G(1040,772,1,P('M-46 0 C-46 -20 46 -20 46 0Z','none',0)+R(-52,-32,60,28,'#e8453c',5,3.6)+R(-90,-26,36,22,'#3fb68b',4,3.6)+R(8,-26,40,22,'#ffd23f',4,3.6)+[-80,-64,-42,-2,18,38].map(a=>C(a,0,8,K,3)+C(a,0,3,'#fff',0)).join('')+R(-34,-50,24,18,'#5bc0eb',3,3.2)+R(-46,-46,10,14,K,2,0)));
 s+=glow(595,520,340,'#ffb14a',.22);
 return wrap(s)};

/* ================= 3 · CHÚ CÚN ĐI LẠC (4 khung) ================= */
const LILY=(ex)=>Object.assign({hair:'pony',hairC:'#4a3326',top:'overall',topC:'#ffd23f',top2:'#3567c9',bottom:'pants',pantsC:'#3567c9',shoe:'#e8453c',face:'grin',clip:'#e8453c'},ex);
const park=(sky1,sky2,g1,g2,o={})=>{const[a,x]=grad(sky1,sky2),[b,y]=grad(g1,g2);return`<defs>${a}${b}</defs><rect width="1200" height="800" fill="${x}"/>`+(o.sky||'')+P('M-10 420 Q160 300 360 390 Q560 290 780 380 Q960 300 1210 400 V560 H-10Z',o.hill||'#8fdc9a',4)+(o.far||'')+`<path d="M-10 470 Q300 430 600 462 T1210 456 V810 H-10Z" fill="${y}" ${S(4)}/>`};
SC.dog1=()=>{let s=park('#7fd1ff','#d8f4ff','#8ee07a','#5cc065',{sky:A.sun(1070,120,56)+A.cloud(250,130,1.3)+A.cloud(640,90,.95)+A.bird(470,190,.8,'#fff')+A.bird(540,160,.6,'#fff'),far:A.tree(120,470,1.1,'#5cc98a','#86e0a8')+A.tree(1010,470,1,'#5cc98a','#86e0a8')});
 // nhà chơi, cầu trượt, xích đu
 s+=G(860,520,1,P('M-60 0 V-170 M60 0 V-170',undefined,9)+R(-72,-128,144,14,'#c9743b',4)+P('M-84 -170 L0 -236 L84 -170Z','#e8453c')+P('M60 -126 C130 -120 130 -20 220 -8 L210 14 C100 6 90 -90 60 -96Z','#ffd23f')+many(4,i=>P(`M-84 ${-104+i*28} H-60`,undefined,6))+P('M-88 0 V-128',undefined,7));
 s+=G(300,510,.92,P('M-120 0 L-90 -190 L-60 0 M120 0 L90 -190 L60 0 M-96 -186 H96',undefined,9)+P('M-40 -186 V-60 M10 -186 V-60',undefined,3.6)+R(-46,-62,62,12,'#e8453c',4,3.6));
 s+=`<path d="M420 810 C500 660 760 640 1210 600 V690 C860 700 740 740 720 810Z" fill="#f3d9a4" ${S(4)}/>`+A.bench(1010,690,1);
 s+=A.tree(70,700,1.9)+many(9,i=>A.grass(260+i*108,(i*71)%120+640,1.1))+[[210,740,'#ff8fb3'],[262,766,'#fff'],[1130,762,'#e8453c'],[1080,784,'#ffd23f'],[330,712,'#b48cf2'],[960,780,'#ff8fb3']].map(([x,y,c])=>A.flower(x,y,1.25,c)).join('');
 s+=fig(LILY({face:'laugh'}),430,746,350,{r:'up',l:'hip'})+G(562,300,1,C(0,0,27,'#e8453c')+P('M-26 -4 Q0 12 26 -4 M-20 16 Q0 -2 20 16','none',3)+hi('M-12 -12 q4 -6 10 -7',4,.9))+P('M524 372 q10 -24 24 -40 M508 404 l6 -14',undefined,4,'opacity=".4" stroke-dasharray="10 12"');
 s+=A.dog(740,740,1.45,{run:1,rot:-10,air:1,flip:1})+E(740,756,110,11,'rgba(0,0,0,.16)',0)+A.butterfly(950,430,.8,'#b48cf2',14);return wrap(s)};
SC.dog2=()=>{let s=park('#8fd8ff','#e2f7ff','#94e27f','#63c46a',{sky:A.cloud(180,110,1.1)+A.cloud(900,130,1.3)+A.bird(620,120,.7,'#fff')});
 s+=many(17,i=>P(`M${20+i*70} 520 V430 L${40+i*70} 412 L${60+i*70} 430 V520Z`,'#fff',3.6))+R(-10,450,1220,14,'#fff',0,3.4)+R(-10,494,1220,14,'#fff',0,3.4);
 s+=P('M890 530 V360 M1080 530 V360',undefined,14)+P('M880 372 Q985 280 1090 372',undefined,14)+`<path d="M880 372 Q985 280 1090 372" fill="none" stroke="#e8453c" stroke-width="7"/>`+R(918,300,134,40,'#e8453c',10)+T(985,329,'PARK',28,'#fff')+`<rect x="898" y="412" width="174" height="112" fill="#94e27f"/>`+P('M898 530 L770 810 H1210 L1072 530Z','#f3d9a4',4);
 // xe kem
 s+=G(286,700,1.2,E(0,4,150,14,'rgba(0,0,0,.18)',0)+R(-120,-120,230,104,'#ff9ec0',12)+many(5,i=>`<rect x="${-112+i*46}" y="-118" width="22" height="100" fill="#fff" opacity=".6"/>`)+R(-126,-132,242,20,'#fff',6)+P('M-108 -130 V-268 M96 -130 V-268',undefined,7)+many(6,i=>P(`M${-136+i*43} -268 h43 v26 q-4 18 -21.5 18 q-17 0 -21.5 -18Z`,i%2?'#fff':'#e8453c',3.6))+P('M-136 -268 L-110 -312 H96 L122 -268Z','#e8453c')+C(-74,-6,26,'#4b4f58')+C(66,-6,26,'#4b4f58')+C(-74,-6,9,'#ffd23f',3)+C(66,-6,9,'#ffd23f',3)+R(-60,-94,110,46,'#fff',8,3.4)+T(-5,-62,'ICE CREAM',18,'#e8453c'));
 s+=fig({hair:'side',hairC:'#8a5a32',hat:'newsboy',hatC:'#fff',top:'apron',topC:'#5bc0eb',top2:'#fff',face:'happy',build:'adult'},270,590,250,{r:'side',l:'hip',noshadow:1})+'';
 const cone=(x,y,k)=>G(x,y,k,P('M-13 0 L0 40 L13 0Z','#e7a55c',3.4)+P('M-7 4 L4 26 M7 4 L-3 26',undefined,2)+C(0,-10,16,'#ff8fb3',3.4)+C(0,-32,13,'#fff8d6',3.4)+C(0,-48,5,'#e8453c',2.6));
 s+=cone(398,440,1.1);
 s+=fig(LILY({face:'happy'}),540,770,330,{l:'side',r:'hip'});
 s+=G(1050,664,1,A.dog(0,0,1.25,{run:1}))+A.butterfly(1140,430,1,'#ffd23f',18)+P('M880 690 h-40 M892 660 h-52 M900 716 h-34',undefined,5,'opacity=".45"');
 s+=A.tree(720,610,1.15)+[[110,772,'#fff'],[720,770,'#ff8fb3'],[770,788,'#b48cf2'],[60,744,'#e8453c']].map(([x,y,c])=>A.flower(x,y,1.25,c)).join('')+many(6,i=>A.grass(400+i*70,700+(i*41)%80));return wrap(s)};
SC.dog3=()=>{const[a,x]=grad('#5b6b8c','#9fb0c6');let s=`<defs>${a}</defs><rect width="1200" height="800" fill="${x}"/>`+A.cloud(200,90,1.9,'#77859c')+A.cloud(560,70,1.6,'#8793a8')+A.cloud(960,100,2,'#77859c');
 const house=(x,w,h,c,rc,dr)=>{let t=R(x,560-h,w,h,c)+P(`M${x-22} ${560-h} L${x+w/2} ${470-h} L${x+w+22} ${560-h}Z`,rc);[0,1].forEach(i=>[0,1].forEach(j=>t+=R(x+w*.14+i*w*.46,584-h+j*92,w*.26,56,(i+j)%2?'#ffe08a':'#7f93ad',4,3.6)+P(`M${x+w*.27+i*w*.46} ${584-h+j*92} v56`,undefined,3)));return t+R(x+w/2-26,478,52,82,dr,4)+C(x+w/2+16,522,4,'#ffd23f',2)};
 s+=house(-30,240,300,'#c98a8a','#7a4a5a','#5a3a4a')+house(260,220,250,'#8fae9c','#4a6a6a','#7a4a3a')+house(980,250,310,'#c0a57e','#6a4a4a','#3a4a6a')+house(730,214,240,'#9a98c0','#4f4f78','#7a3a3a');
 s+=`<rect y="558" width="1200" height="60" fill="#aeb6c2"/>`+P('M0 558 H1200 M0 618 H1200',undefined,4)+`<rect y="620" width="1200" height="180" fill="#6c7686"/>`+many(6,i=>`<rect x="${40+i*210}" y="700" width="110" height="12" rx="4" fill="#e9edf2" opacity=".75"/>`)+E(300,752,120,18,'#93a9c4',3.4)+E(960,770,150,17,'#93a9c4',3.4)+P('M250 750 q20 -8 40 0 M930 768 q20 -8 40 0',undefined,2.6,'opacity=".4"');
 s+=A.lamp(610,650,1.62,1);
 s+=G(612,470,1.0,`<g transform="rotate(-3)">`+R(-62,-84,124,168,'#fff',3)+T(0,-52,'LOST!',32,'#e8453c')+R(-46,-42,92,78,'#d4f1ff',3,3)+A.dog(-6,32,.52)+T(0,58,'MAX',22)+P('M-34 70 H34',undefined,3)+C(0,-78,5,'#e8453c',2.4)+`</g>`);
 s+=fig({hair:'bun',hairC:'#4a3326',top:'jacket',topC:'#b48cf2',top2:'#fff',bottom:'pants',pantsC:'#1f1a17',shoe:'#3fb68b',face:'sad',build:'adult',acc:['earring']},432,772,384,{r:'side',l:'hold'});
 s+=G(300,470,1,P('M0 170 V-20 M0 170 q0 22 -20 18',undefined,7)+P('M-150 -20 C-140 -140 140 -140 150 -20 Q125 -44 100 -20 Q75 -44 50 -20 Q25 -44 0 -20 Q-25 -44 -50 -20 Q-75 -44 -100 -20 Q-125 -44 -150 -20Z','#e8453c')+P('M0 -112 C-40 -96 -50 -50 -50 -20 M0 -112 C40 -96 50 -50 50 -20 M0 -112 v-14',undefined,3)).replace('translate(300 470)','translate(352 420)');
 s+=fig(LILY({face:'sad',hat:'bucket',hatC:'#ffd23f',top:'jacket',topC:'#ffd23f',top2:'#ffd23f'}),800,776,318,{l:'cheek',r:'low',tear:1,item:P('M184 206 C196 240 176 262 206 264','none',5)+`<path d="M184 206 C196 240 176 262 206 264" fill="none" stroke="#e8453c" stroke-width="2.4"/>`+E(214,262,11,7,'none',4)});
 const r=rng(9);s+=`<g stroke="#dfefff" stroke-width="3.4" stroke-linecap="round" opacity=".75">${many(80,()=>{const a=r()*1240,b=r()*800;return`<path d="M${a.toFixed(0)} ${b.toFixed(0)} l-9 30"/>`})}</g>`;return wrap(s)};
SC.dog4=()=>{let s=park('#8fd8ff','#fff1cf','#9be884','#63c46a',{sky:`<g fill="none" stroke-width="24">${['#ff6b6b','#ff9f43','#ffe14d','#6fd97f','#5bb8f5','#a78bfa'].map((c,i)=>`<path d="M${90+i*23} 520 A${510-i*23} ${440-i*23} 0 0 1 ${1110-i*23} 520" stroke="${c}"/>`).join('')}</g>`+A.sun(300,120,54)+A.cloud(960,120,1.3)+A.cloud(560,250,.9)});
 s+=G(210,560,1,R(-130,-190,260,190,'#fff1c9')+P('M-156 -190 L0 -300 L156 -190Z','#e8743b')+R(-34,-104,68,104,'#3fb68b',5)+C(20,-50,5,'#ffd23f',2.4)+R(-108,-154,58,58,'#9fe0ff',4)+R(50,-154,58,58,'#9fe0ff',4)+P('M-79 -154 v58 M-108 -125 h58 M79 -154 v58 M50 -125 h58',undefined,3)+R(58,-286,34,56,'#c9743b',2)).replace('scale(1 1)','scale(1.12 1.12)');
 s+=`<path d="M160 560 C200 700 420 700 420 810 H820 C760 660 420 660 262 560Z" fill="#f3d9a4" ${S(4)}/>`+A.tree(1100,640,1.6)+A.tree(560,540,.8,'#5cc98a','#86e0a8');
 s+=fig(LILY({face:'laugh'}),420,764,340,{l:'up',r:'up'});
 s+=fig({hair:'side',hairC:'#1f1a17',hat:'cap',hatC:'#2f4f9e',top:'polo',topC:'#2f4f9e',top2:'#fff',bottom:'pants',pantsC:'#22356b',shoe:'#1f1a17',face:'happy',build:'adult'},850,764,404,{l:'hold',r:'wave',mid:P('M126 164 l5 9 10 1 -7 7 2 10 -10 -5 -9 5 2 -10 -7 -7 10 -1Z','#ffd23f',2.6)+R(62,196,76,9,'#1f1a17',2,0)+R(94,195,12,11,'#ffd23f',2,2)});
 s+=A.dog(636,764,1.35,{run:1,rot:-12,flip:1})+many(5,i=>G(520+i*62,430-(i%2)*46,.8+(i%3)*.2,P('M0 14 C-26 -6 -14 -24 0 -10 C14 -24 26 -6 0 14Z','#ff5d73',3.4)));
 s+=[[120,760,'#ff8fb3'],[180,784,'#fff'],[1030,772,'#e8453c'],[1100,756,'#ffd23f'],[1160,786,'#b48cf2'],[70,790,'#ffd23f']].map(([x,y,c])=>A.flower(x,y,1.3,c)).join('');return wrap(s)};
SC.dogs=()=>{let s=`<rect width="1200" height="800" fill="#fff8e7"/>`;[1,2,3,4].forEach((n,i)=>{const x=12+(i%2)*594,y=12+(i>>1)*394;s+=`<svg x="${x}" y="${y}" width="582" height="382" viewBox="0 10 1200 787" preserveAspectRatio="xMidYMid slice">${SC['dog'+n]().replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`+R(x,y,582,382,'none',4,7)+C(x+38,y+38,26,'#ffd23f')+T(x+38,y+49,n,32)});return wrap(s)};

/* ================= 4 · AI KHÁC BIỆT ================= */
SC.odd=(items)=>{const bg=['#ffd9e4','#d3efff','#fff0b8','#d5f5d0'],dk=['#ffb3c9','#a5dcfb','#ffdf7a','#a9e6a1'];
 let s=`<defs>${A.olDef}</defs><rect width="1200" height="800" fill="${K}"/>`+items.map((it,i)=>{const x=8+(i%2)*596,y=8+(i>>1)*396;return`<svg x="${x}" y="${y}" width="588" height="388" viewBox="-294 -194 588 388"><rect x="-294" y="-194" width="588" height="388" fill="${bg[i]}"/>${many(12,j=>`<path d="M0 0 L${(500*Math.cos(j*Math.PI/6)).toFixed(0)} ${(500*Math.sin(j*Math.PI/6)).toFixed(0)} L${(500*Math.cos(j*Math.PI/6+.24)).toFixed(0)} ${(500*Math.sin(j*Math.PI/6+.24)).toFixed(0)}Z" fill="${dk[i]}" opacity=".55"/>`)}${E(0,142,150,22,'rgba(0,0,0,.18)',0)}${P('M-150 118 H150 L130 158 H-130Z','#fff',5)}${R(-166,102,332,22,'#ffd23f',6,5)}${A.item((window.GA_PICS||{})[it]||'',0,-24,238)}</svg>`}).join('');return wrap(s)};

/* ================= 5 · CHÂN DUNG THUYỀN TRƯỞNG BIẾT NÓI ================= */
SC.captain=(mouth)=>{const[a,x]=grad('#8a5230','#5e3420');let s=`<defs>${a}</defs><rect width="1200" height="800" fill="${x}"/>`+many(8,i=>P(`M0 ${i*100} H1200`,undefined,4,'opacity=".55"')+many(4,j=>C(60+j*340+(i%2)*150,i*100+50,4,'#3a2014',0)));
 // cửa sổ tròn nhìn ra biển
 const c=id();s+=C(210,230,142,'#d9a441')+C(210,230,118,'#7fd1ff')+`<clipPath id="${c}"><circle cx="210" cy="230" r="116"/></clipPath><g clip-path="url(#${c})">`+A.sun(270,170,26)+A.cloud(150,170,.6)+P('M60 250 q20 -14 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V400 H60Z','#3f8fd8',4)+P('M60 290 q20 -14 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V400 H60Z','#2f74c0',4)+G(200,262,.62,P('M-60 -20 H60 L42 20 H-42Z','#c9743b',5)+P('M0 -20 V-110',undefined,6)+P('M6 -106 Q60 -80 6 -34Z','#fff',5)+P('M-6 -100 Q-46 -76 -6 -40Z','#fff',5))+'</g>'+C(210,230,118,'none',5)+many(8,i=>C(210+130*Math.cos(i*.785),230+130*Math.sin(i*.785),7,'#8a5a1a',3))+hi('M130 190 Q146 142 190 130',8,.5);
 // bản đồ kho báu
 s+=G(1000,226,1,`<g transform="rotate(4)">`+P('M-150 -126 Q-140 -110 -152 -92 L-144 116 Q-60 128 0 114 Q80 104 150 122 L144 -110 Q80 -120 0 -108 Q-80 -100 -150 -126Z','#f6dfa4',5)+P('M-104 60 C-60 0 -40 80 4 20 C30 -20 60 30 90 -44','none',6,'stroke-dasharray="4 16"')+P('M78 -72 L110 -36 M110 -72 L78 -36','none',12)+`<path d="M78 -72 L110 -36 M110 -72 L78 -36" stroke="#e8453c" stroke-width="6"/>`+G(-90,-30,.42,A.tree(0,40,1))+P('M-20 -60 l26 -30 26 30Z M14 -60 l22 -24 22 24Z','#b9855a',3.6)+C(-104,76,8,'#3567c9',3)+T(-4,98,'TREASURE',24,'#8a4a2a')+`</g>`+C(-148,-124,9,'#e8453c',3)+C(140,-104,9,'#e8453c',3));
 s+=P('M600 0 V40',undefined,5)+G(600,80,1,glow(0,20,190,'#ffd27a',.75)+R(-30,-40,60,14,'#d9a441',4)+P('M-24 -26 L-34 40 H34 L24 -26Z','#ffe9a8')+R(-38,40,76,14,'#d9a441',4)+P('M0 -4 q16 20 0 36 q-16 -16 0 -36Z','#ff9f1c',3)).replace('<g','<g opacity="1"');
 // kệ: kính viễn vọng, chai thuyền, sách
 s+=R(40,560,300,20,'#a8683a',4)+A.books(60,560,120,31,84)+G(250,560,1,E(0,-34,58,32,'rgba(200,236,255,.8)',4)+R(54,-46,24,22,'#c98a4a',5,3.6)+P('M-26 -22 H26 L18 -10 H-18Z','#8a5a32',3)+P('M0 -22 V-56 M2 -54 Q22 -42 2 -28Z','#fff',3)+R(-40,-8,80,10,'#8a5a32',3,3.4));
 // rương vàng
 s+=G(1040,772,1.15,P('M-120 0 V-86 H120 V0Z','#a8623a')+P('M-120 -86 C-126 -170 126 -170 120 -86Z','#8a4a28')+E(0,-88,112,26,'#ffd23f')+many(14,i=>C(-92+i*14,-94-((i*37)%22),12,'#ffd23f',3))+P('M-40 -124 l10 -16 10 16 -10 12Z','#5bc0eb',3)+P('M30 -118 l10 -16 10 16 -10 12Z','#ff5d73',3)+R(-120,-72,240,16,'#d9a441',3)+R(-18,-76,36,38,'#d9a441',5)+C(0,-60,5,K,0)+R(-96,-86,14,86,'#d9a441',0,3.4)+R(82,-86,14,86,'#d9a441',0,3.4));
 // THUYỀN TRƯỞNG
 s+=`<g transform="translate(600 0)">`;
 s+=P('M-250 810 C-250 610 -140 566 0 566 C140 566 250 610 250 810Z','#2f4f9e',6)+P('M-70 572 L0 810 L70 572Z','#fff',5)+P('M-70 572 L-140 640 L-70 676 L0 810 L-4 700Z M70 572 L140 640 L70 676 L0 810 L4 700Z','#e8453c',5)+[690,750].map(y=>[-120,120].map(q=>C(q,y,13,'#ffd23f',4)).join('')).join('')+P('M-250 700 q-30 20 -26 110 M250 700 q30 20 26 110',undefined,5)+many(5,i=>P(`M${-236+i*4} ${640+i*4} l-26 18`,undefined,0));
 s+=[-1,1].map(k=>`<g transform="translate(${k*178} 622) rotate(${k*30})">`+many(6,i=>P(`M${-40+i*16} 6 v26`,undefined,9)+`<path d="M${-40+i*16} 6 v26" stroke="#ffd23f" stroke-width="4"/>`)+E(0,0,54,17,'#ffd23f',5)+`</g>`).join('');
 s+=P('M-150 330 C-196 420 -176 560 -120 600 L-96 430Z M150 330 C196 420 176 560 120 600 L96 430Z','#6b3a1f',6);
 s+=E(-158,404,26,32,'#f8d1b0',6)+E(158,404,26,32,'#f8d1b0',6)+C(-162,452,17,'none',10)+`<circle cx="-162" cy="452" r="17" fill="none" stroke="#ffd23f" stroke-width="5"/>`;
 s+=P('M0 220 C92 220 154 290 154 390 C154 494 84 548 0 548 C-84 548 -154 494 -154 390 C-154 290 -92 220 0 220Z','#f8d1b0',6);
 // râu
 s+=P('M-152 400 C-168 540 -100 660 0 676 C100 660 168 540 152 400 C120 470 70 446 0 450 C-70 446 -120 470 -152 400Z','#8a4a28',6)+P('M-90 520 q10 50 40 80 M90 520 q-10 50 -40 80 M0 560 V640',undefined,3.6,'opacity=".5"');
 s+=(mouth?E(0,502,38,mouth>1?30:16,'#7d1f1f',5)+(mouth>1?P('M-22 518 q22 -16 44 0 q-22 18 -44 0Z','#ff8a8a',0):'')+P('M-26 490 H26 V496 H-26Z','#fff',0):P('M-44 494 Q0 540 44 494 Z','#fff',5)+P('M-38 502 H38',undefined,2.6));
 s+=P('M0 456 C-30 430 -86 440 -112 482 C-78 478 -30 500 0 470 C30 500 78 478 112 482 C86 440 30 430 0 456Z','#a35c33',5);
 s+=E(-96,432,26,17,'#ff9e9e',0,'opacity=".85"')+E(96,432,26,17,'#ff9e9e',0,'opacity=".85"')+P('M-4 384 Q22 404 4 424 Q-8 432 -18 424',undefined,6);
 s+=E(-58,382,11,15,K,0)+C(-54,376,4,'#fff',0)+P('M-86 346 q26 -20 52 -6',undefined,10)+P('M24 352 Q60 338 94 354 Q100 404 58 412 Q22 404 24 352Z',K,4)+P('M-150 330 L26 356 M92 356 L152 344',undefined,7);
 // mũ
 s+=P('M-222 306 C-190 180 -120 96 0 92 C120 96 190 180 222 306 C150 250 70 262 0 262 C-70 262 -150 250 -222 306Z',K,6)+`<path d="M-214 298 C-150 244 -70 254 0 254 C70 254 150 244 214 298" fill="none" stroke="#ffd23f" stroke-width="9" stroke-linecap="round"/>`+G(0,186,1,C(0,-8,32,'#fff',0)+R(-17,14,34,18,'#fff',5,0)+C(-12,-8,8,K,0)+C(12,-8,8,K,0)+P('M0 2 l-5 8 h10Z',K,0)+P('M-6 20 v10 M6 20 v10',undefined,3)+`<path d="M-52 34 L-34 40 M52 34 L34 40" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`)+P('M150 170 C210 90 270 110 262 60 C230 20 150 60 128 128Z','#e8453c',5)+P('M146 146 Q190 92 246 68',undefined,3);
 s+='</g>'+A.parrot(806,560,1.9,1)+R(728,646,0,0,K,0,0);
 return wrap(s)};

/* ================= 6 · QUẢ TRỨNG BÍ ẨN ================= */
SC.egg=()=>{const[a,x]=grad('#1f2a5c','#32407c'),[b,y]=grad('#3a3268','#554487');let s=`<defs>${a}${b}</defs><rect width="1200" height="800" fill="${x}"/>`+many(20,i=>`<rect x="${i*64}" y="0" width="28" height="560" fill="#fff" opacity=".04"/>`);
 s+=A.window(90,90,250,270,'#141d4d',C(260,170,46,'#fff3b8')+C(246,160,8,'#f2dd8a',0)+C(274,186,11,'#f2dd8a',0)+((q=rng(5))=>many(26,i=>C((96+q()*240).toFixed(0),(98+q()*180).toFixed(0),i%4?2:3.6,'#fff',0)))()+P('M80 340 Q150 270 220 326 Q280 280 350 330 V380 H80Z','#0f1640',4),'#6a4fb0');
 // kệ đồ chơi
 s+=R(850,120,300,18,'#6b4a7a',4)+R(850,258,300,18,'#6b4a7a',4)+A.books(866,258,110,71,92)+G(1040,250,1,C(0,-38,32,'#5b8fd0')+P('M-28 -46 q18 -6 22 8 q12 6 2 16 q-10 10 -18 -4 M8 -64 q16 4 20 20 q-8 10 -16 -2Z','#5fc08a',2.6)+P('M0 -6 V4 M-20 6 H20',undefined,6))+G(1112,258,.92,R(-22,-50,44,50,'#e07a6a',6)+E(-9,-34,6,7,'#fff',2.6)+E(9,-34,6,7,'#fff',2.6)+C(-9,-33,2.4,K,0)+C(9,-33,2.4,K,0)+R(-12,-20,24,9,'#fff',2,2.6)+P('M0 -50 v-14',undefined,3)+C(0,-68,5,'#ffd23f',2.6))+G(916,108,.95,P('M-44 0 L-30 -26 H40 L58 0Z','#c0504a')+P('M-12 -26 V-44 H22 V-26',undefined,4)+C(-22,2,11,'#4b4f58',3)+C(36,2,11,'#4b4f58',3))+G(1030,120,1,P('M-14 0 V-46 Q0 -86 14 -46 V0Z','#dfe5f2')+P('M-14 -16 L-28 0 H-14 M14 -16 L28 0 H14','#e8453c',3.6)+C(0,-38,7,'#5bc0eb',3));
 // áp phích khủng long
 s+=G(520,206,1,`<g transform="rotate(-3)">`+R(-78,-104,156,208,'#cfe6c4',4)+P('M-44 50 C-58 10 -30 -14 -4 -16 C2 -44 6 -62 30 -66 C52 -66 56 -44 44 -36 C30 -34 24 -28 24 -8 C40 10 34 40 24 50 H8 V34 H-14 V50Z','#5fae6c',4)+C(36,-54,3.4,K,0)+P('M-46 40 q-22 -6 -22 -26','none',9)+T(0,88,'DINOSAURS',21)+`</g>`);
 // giường
 s+=`<rect y="556" width="1200" height="244" fill="${y}"/>`+P('M0 556 H1200',undefined,5)+many(5,i=>`<path d="M0 ${596+i*44} H1200" stroke="#241d4a" stroke-width="3" opacity=".6"/>`);
 s+=R(30,420,26,210,'#7a5238',8)+R(400,500,24,130,'#7a5238',8)+R(44,520,366,60,'#7a5238',4)+`<rect x="56" y="580" width="344" height="46" fill="#0e0b24"/>`+R(60,474,120,52,'#dfe5f2',18)+P('M130 500 C190 460 260 516 330 486 C380 470 410 500 408 530 V574 H120 C116 540 116 520 130 500Z','#5568c0')+many(5,i=>P(`M${160+i*52} 520 l6 12 13 1 -10 9 3 13 -12 -7 -12 7 3 -13 -10 -9 13 -1Z`,'#ffd23f',2.4));
 // mắt dưới gầm giường
 s+=[[170,604],[206,604]].map(([p,q])=>E(p,q,12,13,'#fff36b',2)+E(p,q,4,11,K,0)).join('')+P('M154 590 l4 -14 12 8 M222 590 l-4 -14 -12 8','#2b2550',2.6)+P('M184 616 l4 4 4 -4Z','#ff8fb3',0);
 // ổ chăn + trứng
 s+=glow(790,560,360,'#b7ff8a',.55)+E(790,742,250,30,'rgba(0,0,0,.35)',0)+P('M560 740 C540 690 590 660 640 676 C680 640 900 640 940 676 C1000 660 1040 700 1016 742 Q790 780 560 740Z','#e07a6a')+P('M590 720 Q650 690 700 724 M880 722 Q930 690 990 722 M740 736 Q790 712 850 738',undefined,4,'opacity=".45"');
 s+=P('M790 372 C880 372 936 520 928 604 C920 690 860 726 790 726 C720 726 660 690 652 604 C644 520 700 372 790 372Z','#8f6be0',6)+`<path d="M900 470 C930 560 930 660 860 706 C900 640 910 560 900 470Z" fill="#000" opacity=".16"/>`+[[726,500,26,20],[850,470,20,26],[704,612,20,28],[800,664,34,20],[880,600,20,28],[770,430,14,10]].map(([p,q,u,v])=>E(p,q,u,v,'#ffd23f',4)).join('')+hi('M700 470 Q716 420 752 400',11,.6);
 s+=P('M664 548 L706 572 L730 540 L764 580 L796 544 L826 584 L858 550 L886 580 L926 552','none',11)+`<path d="M664 548 L706 572 L730 540 L764 580 L796 544 L826 584 L858 550 L886 580 L926 552" fill="none" stroke="#eaffb0" stroke-width="5" stroke-linejoin="round"/>`+P('M764 580 L752 616 L772 640 M826 584 L840 622',undefined,5)+many(6,i=>{const an=-2.5+i*.38;return P(`M${(790+Math.cos(an)*250).toFixed(0)} ${(560+Math.sin(an)*230).toFixed(0)} L${(790+Math.cos(an)*286).toFixed(0)} ${(560+Math.sin(an)*264).toFixed(0)}`,'none',0).replace('/>',' stroke="#eaffb0" stroke-width="9" stroke-linecap="round"/>')});
 // cậu bé cầm đèn pin
 s+=`<path d="M560 604 L700 480 L720 660Z" fill="#fff6b8" opacity=".5"/>`+fig({hair:'messy',hairC:'#4a3326',top:'cardigan',topC:'#6fb7ea',top2:'#fff',bottom:'pants',pantsC:'#6fb7ea',shoe:'#e8743b',face:'wow'},470,768,330,{l:'cheek',r:'side',sweat:1})+G(546,612,1,R(-10,-10,38,20,'#e8453c',4,3.8)+P('M28 -12 L46 -20 V20 L28 12Z','#ffd23f',3.8),-8);
 s+=G(1106,772,1.1,E(0,2,50,8,'rgba(0,0,0,.25)',0)+C(-24,-86,14,'#b9855a')+C(24,-86,14,'#b9855a')+E(0,-26,36,32,'#b9855a')+C(0,-68,32,'#b9855a')+E(0,-60,15,12,'#f0dcc0',3)+C(-12,-76,3.6,K,0)+C(12,-76,3.6,K,0)+E(0,-65,5,3.6,K,0)+E(-22,-2,15,11,'#a87447')+E(22,-2,15,11,'#a87447'));
 return wrap(s)};
})();
