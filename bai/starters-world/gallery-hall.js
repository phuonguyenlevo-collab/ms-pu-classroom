/* PHÒNG TRANH – không gian có chiều sâu thật (CSS 3D): 5 bức tường, sàn, trần, khách tham quan; 3 phòng cùng kích thước, khác màu + khác tranh, nối nhau bằng cổng vòm. HALL.go(i) đi tới tranh i, HALL.home() về giữa phòng */
(function(){
const{K,S,R,P,C,E,T,G,A,fig,wrap,SC,glow,grad,hi}=GA;const FLOOR=400,TOP=-440,H=840;
const many=(n,f)=>[...Array(n)].map((_,i)=>f(i)).join('');
const url=GA.url,rad=a=>a*Math.PI/180;
/* tường: A→B từ trái sang phải khi đứng trong phòng */
const WALLS=[{a:[-1650,1500],b:[-1650,-750],p:[[1500,0]]},{a:[-1650,-750],b:[-1000,-1400],p:[[460,1]]},{a:[-1000,-1400],b:[1000,-1400],p:[[430,2],[1570,3]]},{a:[1000,-1400],b:[1650,-750],p:[[460,4]]},{a:[1650,-750],b:[1650,1500],p:[[750,5]]},{a:[1650,1500],b:[-1650,1500],p:[],door:1}];
/* màu từng phòng: 3 cặp sọc tường, ván chân tường [nền, chân, ô, viền], thảm [đậm, sáng], sàn [2 màu, vạch] */
const THEME={1:{w:['#2f8f86','#38a096','#2b857d','#349389','#33998f','#3daa9f'],b:['#0f4f49','#0a3b37','#14635b','#3aa59a'],r:['#c0281f','#d93a30'],f:['#c98a52','#e3ad74','#8d5a30']},
 2:{w:['#d9574a','#e4685a','#cf4c40','#dc5f52','#e06355','#ea7567'],b:['#6e1a14','#4f100c','#8a251d','#e08a7e'],r:['#22457f','#3567c9'],f:['#d9a066','#efc48d','#a36c3a']},
 3:{w:['#5a63b8','#6a74c9','#525aab','#626bbd','#626cc2','#737dd2'],b:['#262c66','#1a1f4d','#343b80','#8f98e0'],r:['#1d7a62','#3fb68b'],f:['#b97d4a','#d49a63','#7d4f29']}};
let RM=1,TH=THEME[1];
WALLS.forEach((w,i)=>{const dx=w.b[0]-w.a[0],dz=w.b[1]-w.a[1];w.L=Math.hypot(dx,dz);w.th=Math.atan2(-dz,dx)*180/Math.PI;w.u=[dx/w.L,dz/w.L];w.n=[Math.sin(rad(w.th)),Math.cos(rad(w.th))];w.c=[0,1,2,1,0,0][i]*2});
function wallSvg(w){const L=w.L,c1=TH.w[w.c],c2=TH.w[w.c+1],[b1,b2,b3,b4]=TH.b;let s=`<rect width="${L}" height="${H}" fill="${c1}"/>`;for(let x=20;x<L;x+=84)s+=`<rect x="${x}" y="70" width="42" height="560" fill="${c2}"/>`;
 // phào trần, thanh treo tranh, chân tường ốp gỗ
 s+=R(-10,-10,L+20,60,'#fff4da',0,6)+R(-10,50,L+20,16,'#ffd23f',0,5)+many(Math.floor(L/60),i=>R(14+i*60,14,30,24,'#f3dfb4',4,3));
 s+=R(-10,640,L+20,210,b1,0,6)+R(-10,628,L+20,20,'#ffd23f',0,5)+R(-10,796,L+20,60,b2,0,5);const n=Math.round(L/190),pw=L/n;s+=many(n,i=>R(i*pw+18,668,pw-36,108,b3,8,4)+`<path d="M${i*pw+30} 764 V682 H${(i+1)*pw-34}" fill="none" stroke="${b4}" stroke-width="4" opacity=".6"/>`);
 // đèn rọi tranh
 w.p.forEach(([x])=>{s+=`<defs><linearGradient id="lt${x}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c9" stop-opacity=".85"/><stop offset="1" stop-color="#fff6c9" stop-opacity="0"/></linearGradient></defs><path d="M${x-70} 82 L${x-400} 640 H${x+400} L${x+70} 82Z" fill="url(#lt${x})"/>`+P(`M${x-46} 66 V74 M${x+46} 66 V74`,undefined,7)+R(x-80,70,160,24,'#d9a441',10,5)+`<rect x="${x-66}" y="88" width="132" height="8" rx="4" fill="#fffbe0"/>`});
 if(w.L===2000){s+='<g transform="translate(200 0)">';/* hốc tường + tượng cún đá cẩm thạch */
  /* cổng vòm sang phòng kế: thấy hành lang, tượng cún và một góc phòng bên */
  const N=THEME[RM%3+1];s+=P('M640 800 V350 Q640 190 800 190 Q960 190 960 350 V800Z','#fff4da',7)+`<clipPath id="ar"><path d="M664 800 V354 Q664 214 800 214 Q936 214 936 354 V800Z"/></clipPath><g clip-path="url(#ar)"><rect x="660" y="200" width="280" height="600" fill="${N.w[4]}"/>`+many(7,i=>`<rect x="${668+i*42}" y="200" width="20" height="420" fill="${N.w[5]}"/>`)+R(650,560,300,60,N.b[0],0,4)+P('M650 800 L720 620 H880 L950 800Z',N.f[1],4)+P('M730 800 L766 620 H834 L870 800Z',N.r[0],4)+P('M664 214 H706 V620 L664 740Z',N.b[2],4)+P('M936 214 H894 V620 L936 740Z',N.b[2],4)+
   R(746,300,108,84,'#ffd23f',4,4)+R(756,310,88,64,'#8fd8ff',0,3)+P('M756 374 l26 -30 20 18 16 -24 26 36Z','#4cc27a',3)+C(828,326,8,'#ffd23f',2.6)+glow(800,480,130,'#fff3c4',.7)+R(764,560,72,84,'#f4efe4',4,4)+R(754,548,92,18,'#fffaf0',4,4)+G(796,548,.56,A.dog(0,0,1,{c:'#f3f1ec',d:'#dcd8cf'}).replaceAll('#a86a32','#cfcabf').replaceAll('#fff3df','#ffffff').replaceAll('#ff7d8a','#e4dfd5').replaceAll('#e8453c','#ffd23f'))+'</g>'+P('M664 800 V354 Q664 214 800 214 Q936 214 936 354 V800',undefined,6)+R(694,232,212,54,'#ffd23f',14,6)+T(800,271,'ROOM '+(RM%3+1)+' ➜',36)+
   R(630,82,340,84,'#fff',18,6)+T(800,118,'__NAME',30,'#c0281f')+T(800,152,'ART GALLERY · '+RM,28)+'</g>'}
 if(w.door)s+='<g transform="translate(150 0)">'+P('M1230 800 V300 Q1230 170 1500 170 Q1770 170 1770 300 V800Z','#7a3b2a',8)+P('M1500 176 V800',undefined,7)+C(1470,540,12,'#ffd23f')+C(1530,540,12,'#ffd23f')+R(1390,90,220,64,'#e8453c',12,5)+T(1500,136,'EXIT',44,'#fff')+'</g>';
 return wrap(s,L,H)}
function floorSvg(){const W=3400,D=2900,[r1,r2]=TH.r,ln=TH.f[2];const[d,f]=grad(TH.f[0],TH.f[1]);let s=`<defs>${d}</defs><rect width="${W}" height="${D}" fill="${f}"/>`;for(let x=0;x<W;x+=120)s+=`<path d="M${x} 0 V${D}" stroke="${ln}" stroke-width="7"/><path d="M${x+60} 0 V${D}" stroke="#fff" stroke-width="26" opacity=".07"/>`+many(6,i=>`<path d="M${x} ${(i*520+(x*7)%480)} h120" stroke="${ln}" stroke-width="6"/>`);
 s+='<g transform="translate(200 0)">'+E(1500,1360,900,620,TH.b[0],14)+E(1500,1360,840,566,'none',6)+E(1500,1360,800,532,r1,8)+`<ellipse cx="1500" cy="1360" rx="720" ry="470" fill="none" stroke="#ffd23f" stroke-width="22" stroke-dasharray="2 54" stroke-linecap="round"/>`+E(1500,1360,560,356,r2,7)+many(10,i=>`<ellipse cx="1500" cy="1150" rx="66" ry="150" fill="#ffd23f" ${S(7)} transform="rotate(${i*36} 1500 1360)"/>`)+C(1500,1360,88,'#fff4da',7)+`<path d="M1260 1960 H1740 V2900 H1260Z" fill="${r1}" ${S(12)}/><path d="M1300 1960 V2900 M1700 1960 V2900" stroke="#ffd23f" stroke-width="16"/></g>`;
 return wrap(s,W,D)}
function ceilSvg(){const W=3400,D=2900;let s=`<rect width="${W}" height="${D}" fill="#fff0cf"/>`;for(let y=0;y<D;y+=290)s+=R(-20,y,W+40,56,'#f0d49a',0,8);s+='<g transform="translate(200 0)">'+R(780,340,1440,1500,'#8fd8ff',30,16)+many(3,i=>A.cloud(1080+i*420,640+(i%2)*600,3.4))+many(3,i=>P(`M${1140+i*360} 340 V1840`,undefined,22))+many(3,i=>P(`M780 ${715+i*375} H2220`,undefined,22))+many(3,i=>`<path d="M${1140+i*360} 340 V1840 M780 ${715+i*375} H2220" stroke="#fff4da" stroke-width="10"/>`);return wrap(s+'</g>',W,D)}
/* khung tranh 720×520, lòng 600×400 tại (60,60) */
const FR={gold:['#e8b33f','#ffe08a','#b97f1e'],red:['#c0281f','#ff8a78','#7e1610'],wood:['#a8683a','#dba673','#6f3f1d'],blue:['#3567c9','#8fb8ff','#1f3f85'],dark:['#6b4a2a','#b98a55','#3e2814'],purple:['#8f6be0','#cbb6ff','#5a3fa3']};
function frameSvg(k){const[c,l,d]=FR[k];const hole='M60 60 H660 V460 H60Z';let s=`<path d="M10 10 H710 V510 H10Z ${hole}" fill="${c}" fill-rule="evenodd" ${S(8)}/><path d="M24 496 V24 H696" fill="none" stroke="${l}" stroke-width="9" opacity=".9"/><path d="M696 30 V496 H30" fill="none" stroke="${d}" stroke-width="9" opacity=".7"/><path d="M42 42 H678 V478 H42Z" fill="none" ${S(4)}/>`;
 for(let x=90;x<640;x+=44)s+=C(x,33,5.5,l,2.6)+C(x,487,5.5,l,2.6);for(let y=90;y<440;y+=44)s+=C(33,y,5.5,l,2.6)+C(687,y,5.5,l,2.6);
 [[10,10,0],[710,10,90],[710,510,180],[10,510,270]].forEach(([x,y,r])=>s+=`<g transform="translate(${x} ${y}) rotate(${r})">${P('M-8 -8 H78 Q84 22 56 26 Q58 58 26 56 Q22 84 -8 78Z',c,6)}${C(24,24,15,l,4)}${P('M44 10 q14 4 16 -6 M10 44 q4 14 -6 16',undefined,3.6)}</g>`);
 return wrap(`<path d="${hole}" fill="none" stroke="${K}" stroke-width="14"/>`+s,720,520)}
/* khách tham quan */
const V=[{o:{hair:'long',hairC:'#4a3326',top:'sweater',topC:'#b48cf2',bottom:'skirt',pantsC:'#1f1a17',shoe:'#e8453c',build:'adult'},x:-690,z:-800,h:440,back:1,l:'down',r:'down'},
 {o:{hair:'spiky',hairC:'#8a5a32',top:'stripe',topC:'#fff',top2:'#e8453c',bottom:'shorts',pantsC:'#3567c9',shoe:'#ffd23f'},x:-500,z:-790,h:330,back:1,l:'down',r:'up'},
 {o:{hair:'side',hairC:'#dfe3e8',hat:'beret',hatC:'#c0281f',top:'blazer',topC:'#4b4f58',top2:'#ffd23f',bottom:'pants',pantsC:'#4b4f58',shoe:'#1f1a17',face:'happy',acc:['glasses'],build:'adult'},x:380,z:-900,h:450,l:'cheek',r:'hip'},
 {o:{hair:'curly',hairC:'#c98a4a',top:'overall',topC:'#ff8fb3',top2:'#3567c9',bottom:'pants',pantsC:'#3567c9',shoe:'#fff',face:'star'},x:1190,z:-470,h:330,l:'cheek',r:'wave'},
 {o:{hair:'bun',hairC:'#1f1a17',top:'cardigan',topC:'#e8453c',top2:'#fff',bottom:'dress',pantsC:'#ffd23f',shoe:'#1f1a17',face:'happy',build:'adult',acc:['earring']},x:-1330,z:-430,h:430,l:'hold',r:'side'},
 {o:{hair:'bob',hairC:'#1f1a17',top:'track',topC:'#5bc0eb',bottom:'pants',pantsC:'#1f1a17',shoe:'#fff',acc:['backpack'],bagC:'#ff8a2b'},x:1220,z:330,h:350,back:1}];
/* đổi trang phục khách theo phòng cho đỡ trùng */
const LOOK={1:[{},{},{},{},{},{}],2:[{hair:'bun',topC:'#ffd23f'},{hair:'curly',skin:'#c98d62',topC:'#fff',top2:'#3fb68b'},{hat:'cap',hatC:'#3567c9',topC:'#8a5a32'},{hair:'pig',topC:'#fff',top2:'#b48cf2',pantsC:'#b48cf2'},{hair:'wavy',topC:'#3fb68b',pantsC:'#fff'},{hair:'spiky',topC:'#ff8a2b',bagC:'#3567c9'}],
 3:[{hair:'pony',hairC:'#c98a4a',topC:'#e8453c'},{hair:'bowl',hairC:'#1f1a17',topC:'#ffd23f',top2:'#fff'},{hat:'newsboy',hatC:'#8a5a32',topC:'#3fb68b'},{hair:'braids',hairC:'#8a5a32',topC:'#fff',top2:'#ff8a2b',pantsC:'#ff8a2b'},{hair:'bob',topC:'#5bc0eb',pantsC:'#ff8fb3'},{hair:'boy',skin:'#e8b48c',topC:'#e8453c',bagC:'#ffd23f'}]};
const bench=()=>wrap(G(200,170,1.7,A.bench(0,0,1,'#e8453c')),400,190),rope=()=>wrap(P('M40 40 Q200 150 360 40',undefined,22)+`<path d="M40 40 Q200 150 360 40" fill="none" stroke="#c0281f" stroke-width="13"/>`+[40,360].map(x=>R(x-7,40,14,170,'#ffd23f',4,5)+C(x,32,17,'#ffe27a',5)+E(x,212,34,12,'#d9a441',5)).join(''),400,230),
 plant=()=>wrap([[-60,-150,-34],[60,-150,34],[-30,-200,-14],[30,-200,14],[0,-225,0],[-78,-92,-58],[78,-92,58]].map(([a,b,r])=>`<ellipse cx="${a+120}" cy="${b+300}" rx="28" ry="66" transform="rotate(${r} ${a+120} ${b+300})" fill="#3fb68b" ${S(6)}/><path d="M${a+120} ${b+250} v96" ${S(3)} opacity=".4" transform="rotate(${r} ${a+120} ${b+300})"/>`).join('')+P('M66 244 L80 370 H160 L174 244Z','#fff4da',7)+R(56,228,128,30,'#ffd23f',8,6)+P('M76 300 H164',undefined,4),240,380);
const HALL=window.HALL={cam:{x:0,z:1500,yaw:0},me:{x:0,z:900}};let room,scene,PP=600,meEl,tick=0,bbs=[];
const css=(el,o)=>Object.assign(el.style,o);
function add(html,w,h){const d=document.createElement('div');d.innerHTML=html;css(d,{width:w+'px',height:h+'px'});room.appendChild(d);return d}
const person=(o,opt,h)=>{const vh=h,vw=h*.86;return{u:url(wrap(fig(o,vw/2,vh-12,vh*.93,opt),vw,vh)),w:vw,h:vh}};
HALL.wallPos=id=>{const no=GA_DATA.filter(d=>d.room===RM).findIndex(d=>d.id===id);for(const w of WALLS)for(const[s,k]of w.p)if(k===no){const x=w.a[0]+w.u[0]*s,z=w.a[1]+w.u[1]*s;return{w,x,z,yaw:w.th,at:d=>({x:x+w.n[0]*d,z:z+w.n[1]*d})}}};
HALL.build=function(o){RM=o.rm||1;TH=THEME[RM];const DD=GA_DATA.filter(d=>d.room===RM);scene=o.scene;scene.style.background=`linear-gradient(#fff0cf 0 24%,${TH.w[0]} 24% 62%,${TH.b[0]} 62% 78%,${TH.f[1]} 78%)`;room=o.room;room.innerHTML='';bbs=[];meEl=null;
 /* cắt sàn, trần, tường thành miếng nhỏ để trình duyệt vẽ đủ, không bị mất mảng khi quay góc */
 const tiles=(u,W,Hh,tw,th,mat)=>{for(let y=0;y<Hh;y+=th)for(let x=0;x<W;x+=tw){const w=Math.min(tw+1,W-x),h=Math.min(th+1,Hh-y),d=add('',w,h);d.className='tl';d.style.cssText+=`;background:url(${u}) -${x}px -${y}px/${W}px ${Hh}px no-repeat;transform:${mat(x,y)}`}};
 tiles(url(floorSvg()),3400,2900,680,580,(x,y)=>`matrix3d(1,0,0,0, 0,0,1,0, 0,-1,0,0, ${-1700+x},${FLOOR},${-1400+y},1)`);
 tiles(url(ceilSvg()),3400,2900,680,580,(x,y)=>`matrix3d(1,0,0,0, 0,0,1,0, 0,-1,0,0, ${-1700+x},${TOP},${-1400+y},1)`);
 WALLS.forEach(w=>{const n=Math.ceil(w.L/330);tiles(url(wallSvg(w).replace('__NAME',o.name.toUpperCase()+"'S")),w.L,H,w.L/n,H,x=>`translate3d(${w.a[0]+w.u[0]*x}px,${TOP}px,${w.a[1]+w.u[1]*x}px) rotateY(${w.th}deg)`);
  w.p.forEach(([s,k])=>{const D=DD[k],id=D.id;const p=add(`<img class="art" src="${o.thumb(id)}"><img class="fr" src="${url(frameSvg(D.frame))}" width="720" height="520"><span class="no">${D.no}</span><div class="plq"><small>${D.tag}</small>${D.title}</div>`,720,520);p.className='pt'+(o.done(id)?' done':'');p.dataset.id=id;
   const x=w.a[0]+w.u[0]*(s-360)+w.n[0]*14,z=w.a[1]+w.u[1]*(s-360)+w.n[1]*14;p.style.transform=`translate3d(${x}px,${TOP+76}px,${z}px) rotateY(${w.th}deg)`;p.onclick=()=>o.open(id);
   // dây chắn
   const r=add(`<img src="${url(rope())}" width="500" height="288">`,500,288);r.className='bb';const rx=w.a[0]+w.u[0]*(s-250)+w.n[0]*250,rz=w.a[1]+w.u[1]*(s-250)+w.n[1]*250;r.style.transform=`translate3d(${rx}px,${FLOOR-272}px,${rz}px) rotateY(${w.th}deg)`})});
 const ar=add('<button class="arch" aria-label="Sang phòng kế"></button>',300,620);ar.className='archw';ar.style.transform=`translate3d(-150px,${TOP+190}px,-1392px)`;ar.firstChild.onclick=()=>o.next();
 const sprite=(u,w,h,x,z,cls='')=>{const d=add(`<div class="bob"><img src="${u}" width="${w}" height="${h}"></div>`,w,h);d.className='bb '+cls;const b={el:d,x,z,w,h};bbs.push(b);return b};
 [[-1490,-660],[1490,-660],[-900,-1230],[900,-1230]].forEach(([x,z])=>sprite(url(plant()),240,380,x,z).el.firstChild.classList.remove('bob'));
 [[-1270,640],[1270,640]].forEach(([x,z])=>sprite(url(bench()),430,204,x,z).el.firstChild.classList.remove('bob'));
 HALL.vis=V.map((v,i)=>{const p=person(Object.assign({},v.o,LOOK[RM][i]),{l:v.l,r:v.r,back:v.back},v.h);const b=sprite(p.u,p.w,p.h,v.x,v.z);b.v=1;b.el.firstChild.style.animationDelay=-i*.7+'s';b.el.insertAdjacentHTML('beforeend','<div class="say"></div>');return b});
 HALL.setMe(o.me,o.name)};
HALL.setMe=function(me,name){const f=person(me,{},370),b=person(me,{back:1},370);HALL.img={f:f.u,b:b.u};if(!meEl){const d=add(`<div class="bob"><img width="${f.w}" height="${f.h}"></div><div class="nm"></div>`,f.w,f.h);d.className='bb';meEl={el:d,x:0,z:0,w:f.w,h:f.h};bbs.push(meEl)}meEl.el.querySelector('img').src=b.u;meEl.el.querySelector('.nm').textContent=name;HALL.draw()};
HALL.size=()=>{const r=scene.getBoundingClientRect();PP=Math.max(r.width*.5,r.height*.74);scene.style.perspective=PP+'px';HALL.draw()};
HALL.draw=function(){const c=HALL.cam;room.style.transform=`translateZ(${PP}px) rotateY(${-c.yaw}deg) translate3d(${-c.x}px,${-(c.y||0)}px,${-c.z}px)`;if(meEl){meEl.x=HALL.me.x;meEl.z=HALL.me.z}
 bbs.forEach(b=>{if(b.v){const d=Math.hypot(b.x-c.x,b.z-c.z);b.el.style.opacity=d<760?0:1}b.el.style.transform=`translate3d(${b.x}px,${FLOOR}px,${b.z}px) rotateY(${c.yaw}deg) translate(-50%,-100%)`})};
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;let run=0;
HALL.to=function(cam,me,ms){const id=++run,c0=Object.assign({y:0},HALL.cam),m0=Object.assign({},HALL.me);let dy=(cam.yaw-c0.yaw)%360;if(dy>180)dy-=360;if(dy<-180)dy+=360;meEl.el.classList.toggle('walk',!!me&&Math.hypot(me.x-m0.x,me.z-m0.z)>30);meEl.el.querySelector('img').src=HALL.img.b;
 return new Promise(res=>{let t0=0;const f=t=>{if(id!==run)return res(false);t0=t0||t;const k=Math.min(1,(t-t0)/ms),e=ease(k);HALL.cam={x:c0.x+(cam.x-c0.x)*e,z:c0.z+(cam.z-c0.z)*e,y:(c0.y||0)+((cam.y||0)-(c0.y||0))*e,yaw:c0.yaw+dy*e};if(me)HALL.me={x:m0.x+(me.x-m0.x)*e,z:m0.z+(me.z-m0.z)*e};HALL.draw();if(k<1)requestAnimationFrame(f);else{meEl.el.classList.remove('walk');res(true)}};requestAnimationFrame(f)})};
const HOME={x:0,z:720,yaw:0},MEH={x:-70,z:-430};
HALL.home=(ms=1500)=>HALL.to(HOME,MEH,ms);
HALL.enter=async()=>{HALL.cam={x:0,z:1480,yaw:0,y:0};HALL.me={x:0,z:700};HALL.draw();await HALL.to(HOME,MEH,3000)};
HALL.arch=()=>HALL.to({x:0,z:-900,yaw:0,y:0},{x:0,z:-1290},1500);
HALL.look=k=>{const y=Math.max(-90,Math.min(90,Math.round((HALL.cam.yaw+k*45)/45)*45));const r=rad(y);return HALL.to({x:Math.sin(r)*620,z:Math.cos(r)*720,yaw:y},{x:-Math.sin(r)*430,z:-Math.cos(r)*430},900)};
HALL.go=async id=>{const p=HALL.wallPos(id),c=p.at(1180),m=p.at(470);const side=[p.w.u[0]*-215,p.w.u[1]*-215];const ok=await HALL.to({x:c.x,z:c.z,yaw:p.yaw},{x:m.x+side[0],z:m.z+side[1]},1500);if(!ok)return false;await new Promise(r=>setTimeout(r,350));const n=p.at(430);return HALL.to({x:n.x,z:n.z,yaw:p.yaw,y:TOP+76+260},null,650)};
HALL.chat=(i,t)=>{const s=HALL.vis[i].el.querySelector('.say');s.textContent=t;s.classList.add('on');setTimeout(()=>s.classList.remove('on'),3200)};
/* mặt tiền bảo tàng (màn mở đầu) */
HALL.front=function(me,name){const[a,sky]=grad('#1c2b66','#5a6fc0'),[b,w]=grad('#fff4da','#f0d9a6');let s=`<defs>${a}${b}</defs><rect width="1280" height="720" fill="${sky}"/>`;const r=GA.rng(3);s+=many(50,()=>C((r()*1280).toFixed(0),(r()*330).toFixed(0),1+r()*2,'#fff',0))+glow(1130,110,130,'#fff3b8',.5)+C(1130,110,44,'#fff3b8');
 const bl=(x,wd,h,c)=>R(x,540-h,wd,h,c,4,4)+many(Math.floor(h/54)-1,j=>many(Math.floor(wd/44),i=>R(x+14+i*44,556-h+j*54,22,28,(i*3+j*5+x)%4?'#ffe08a':'#33407a',3,2.6)));
 s+=bl(-20,150,300,'#4a5596')+bl(118,110,220,'#56619f')+bl(1040,120,250,'#4a5596')+bl(1150,150,330,'#56619f');
 // toà nhà
 s+=R(206,226,868,330,w,4,6)+P('M176 232 L640 70 L1104 232Z','#fff4da',7)+P('M262 214 L640 88 L1018 214Z','#33998f',5)+G(640,176,1,E(0,0,52,38,'#e0a96a',5)+C(-24,-10,8,'#e8453c',3)+C(-2,-20,8,'#ffd23f',3)+C(20,-10,8,'#5bc0eb',3)+C(-22,12,8,'#3fb68b',3)+C(16,14,10,'#33998f',4)+P('M34 26 L78 -34','none',10)+`<path d="M34 26 L78 -34" stroke="#ffd23f" stroke-width="4"/>`)+R(176,226,928,30,'#ffd23f',4,6);
 s+=[232,356,846,970].map(x=>R(x,286,78,256,'#fffaf0',3,5)+many(3,i=>P(`M${x+18+i*21} 300 V530`,undefined,3,'opacity=".28"'))+R(x-12,262,102,28,'#fffaf0',5,5)+R(x-12,532,102,26,'#fffaf0',4,5)).join('');
 s+=R(462,262,356,64,'#c0281f',14,6)+T(640,306,(name+"'S ART GALLERY").toUpperCase(),Math.min(33,520/(name.length+14)*1.32),'#fff');
 // cửa: bên trong sáng
 s+=R(516,346,248,212,'#ffe9a8',4,6)+glow(640,450,150,'#fff',.9)+R(590,392,100,70,'#d9a441',3,4)+R(600,402,80,50,'#8fd8ff',0,3)+P('M600 452 l24 -26 18 16 14 -20 24 30Z','#4cc27a',3)+C(666,414,6,'#ffd23f',2)+
  `<g class="dl">${R(516,346,124,212,'#8a3a28',3,6)+R(532,364,92,80,'#a95540',5,4)+R(532,460,92,80,'#a95540',5,4)+C(624,456,7,'#ffd23f',3)}</g><g class="dr">${R(640,346,124,212,'#8a3a28',3,6)+R(656,364,92,80,'#a95540',5,4)+R(656,460,92,80,'#a95540',5,4)+C(656,456,7,'#ffd23f',3)}</g>`;
 // băng rôn
 s+=[[241,'NEW','#e8453c'],[979,'OPEN','#3567c9']].map(([x,t,c])=>P(`M${x} 312 h60 v150 l-30 -22 -30 22Z`,c,4.5)+T(x+30,366,t,20,'#fff')+T(x+30,410,'🎨',28)).join('');
 // bậc thềm, thảm đỏ
 s+=[0,1,2].map(i=>R(170-i*46,556+i*22,940+i*92,24,'#efe0c0',3,5)).join('')+`<rect y="622" width="1280" height="98" fill="#6a7494"/>`+P('M0 622 H1280',undefined,5)+P('M540 558 H740 L830 724 H450Z','#d93a30',5)+`<path d="M556 560 L474 722 M724 560 L806 722" stroke="#ffd23f" stroke-width="7"/>`;
 s+=[[430,626],[850,626]].map(([x,y])=>R(x-5,y-86,10,86,'#ffd23f',3,4)+C(x,y-92,11,'#ffe27a',4)+E(x,y,24,8,'#d9a441',4)).join('')+P('M430 540 Q390 590 340 560 M850 540 Q890 590 940 560','none',13)+`<path d="M430 540 Q390 590 340 560 M850 540 Q890 590 940 560" fill="none" stroke="#c0281f" stroke-width="7"/>`;
 s+=[[96,650],[1186,650]].map(([x,y])=>A.lamp(x,y,1.1,1)).join('')+A.tree(28,690,1.1,'#2f8a6b','#46a884')+A.tree(1262,696,1.2,'#2f8a6b','#46a884');
 // nhân viên soát vé + khách hàng (em)
 s+=fig({hair:'bun',hairC:'#4a3326',top:'blazer',topC:'#1d5a55',top2:'#e8453c',bottom:'skirt',pantsC:'#1d5a55',shoe:'#1f1a17',face:'happy',acc:['glasses','earring'],build:'adult'},918,680,250,{l:'side',r:'hip'})+fig(Object.assign({},me,{face:'grin'}),322,676,226,{l:'hip',r:'up'})+G(387,478,1,`<g transform="rotate(-12)">${P('M-46 -20 H46 V-6 a6 6 0 0 0 0 12 V20 H-46 V6 a6 6 0 0 0 0 -12Z','#ffd23f',4)}${T(0,8,'TICKET',20,'#c0281f')}</g>`);
 s+=G(0,-44,1,P('M900 356 h300 a18 18 0 0 1 18 18 v44 a18 18 0 0 1 -18 18 h-250 l-34 26 6 -26 h-22 a18 18 0 0 1 -18 -18 v-44 a18 18 0 0 1 18 -18Z','#fff',5)+T(1050,390,'Hello! Can I see',24)+T(1050,420,'your ticket, please?',24));
 s+=R(322-Math.max(46,name.length*10),668,Math.max(92,name.length*20),30,'#ffd23f',10,4)+T(322,691,name.toUpperCase(),20);
 return wrap(s,1280,720).replace('width="1280" height="720"','preserveAspectRatio="xMidYMax slice"')};
})();
