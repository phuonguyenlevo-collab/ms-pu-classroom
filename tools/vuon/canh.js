/* Bố cục 4 khu vườn, chỉ dùng lúc dựng ảnh nền (dung.js). Mỗi vườn 4 lớp: bg, mid, fg, hold. window.CANH */
(function(){
const V=VE,{N,rng,at,ro,mx,L,S,B,H,W,P,O,cay,tuong,hoa,la}=V;
const HK=['#e2362c','#f7b52c','#ef5f94','#8f6bd0','#ffffff','#f0812a','#4fa3d8'];
const C={
 rau:{k:'rau',tuong:'#f3e6ca',nha:'#e4644e',mai:'#35ada2',cua:'#3f8fb0',dat:'#6e4331',vien:'#d9a25c',duong:'#efdcb0',la:['#3f8a3a','#5fa53f','#83bf4c','#a9d463'],hh:'#dc4684',hoa:HK},
 thu:{k:'rau',tuong:'#f7d9ae',nha:'#3a9bb3',mai:'#f0862e',cua:'#e2563f',dat:'#6b3f35',vien:'#c98446',duong:'#f2d3a0',la:['#a83a2a','#d9602c','#f0962e','#f8c645'],hh:'#c23a5c',hoa:['#f0862e','#f8c62e','#c8364a','#ffffff','#8d4aa3','#ef6f8e','#f7a63a']},
 tao:{k:'trai',st:['#e4473a','#fff8ea'],go:'#a9693c',doi:['#cfe6a0','#a9d274','#7fbb57'],dat:'#6e4331',vien:'#d9a25c',duong:'#efdcb0',la:['#357f3c','#559f42','#7dbb4a','#a5d25e'],qua:'#dc352c',qu2:'#f2a02c',hoa:HK,nh:['#e8604c','#f6c445','#5fb0c8']},
 cam:{k:'trai',st:['#1f9d95','#fff6dc'],go:'#b5733f',doi:['#f3e39a','#cfd46a','#9cba4e'],dat:'#744632',vien:'#cf9048',duong:'#f6dcaa',la:['#3b8748','#58a348','#86bf4c','#b5d65a'],qua:'#f7902a',qu2:'#f7d23a',hoa:['#ffffff','#f7c62e','#ff8a5c','#ef5f94','#6fb8e0','#f0812a','#b48ae0'],nh:['#3f9fb5','#f0862e','#e5688f']}};
/* luống đất có viền gỗ tròn */
const luong=(c,x0,x1,y0,y1,s0=0,s1=0)=>{const r=rng(x0+999);return `<path d="M${x0+s0} ${y0}H${x1+s1}L${x1} ${y1}H${x0}Z" fill="${W(c.dat)}"/>`+N(Math.round((x1-x0)*(y1-y0)/420),()=>{const t=r(),y=y0+t*(y1-y0);return `<ellipse cx="${(x0+s0*(1-t)+r()*(x1-x0))|0}" cy="${y|0}" rx="${(3+r()*7)|0}" ry="${(1.500+r()*3).toFixed(1)}" fill="${r()<.5?L(c.dat,.16):S(c.dat,.35)}" opacity=".75"/>`})};
const vien=(c,x0,x1,y,h=22,w=17)=>N(Math.round((x1-x0)/w),i=>`<rect x="${x0+i*w}" y="${y-h+((i*7)%3)}" width="${w-1.500}" height="${h}" rx="7" fill="${W(i%3?c.vien:L(c.vien,.15))}"/><ellipse cx="${x0+i*w+w/2-.7}" cy="${y-h+4+((i*7)%3)}" rx="${w/2-2.500}" ry="3.200" fill="${L(c.vien,.5)}"/>`);
const hang=(n,x0,x1,y,k,f,dy=0)=>N(n,i=>at((x0+(n>1?(x1-x0)*i/(n-1):0))|0,y+((i%2)*dy),k,f(i)));
const soi=(c,seed,x0,x1,y0,y1,n)=>{const r=rng(seed);return N(n,()=>`<ellipse cx="${(x0+r()*(x1-x0))|0}" cy="${(y0+r()*(y1-y0))|0}" rx="${(2+r()*6).toFixed(1)}" ry="${(1+r()*2.500).toFixed(1)}" fill="${[L(c.duong,.5),S(c.duong,.16),mx(c.duong,'#d98f5a',.35)][(r()*3)|0]}" opacity=".8"/>`)};
const bui=(c,x,y,k,s)=>at(x,y,k,P.cau(s,c.hoa.slice(s%4,s%4+3)));
const vat=(c,seed,x0,x1,y0,y1,n,k=.7)=>{const r=rng(seed),F=c.hoa;return Array.from({length:n},()=>[x0+r()*(x1-x0),y0+r()*(y1-y0),r()]).sort((a,b)=>a[1]-b[1]).map(([x,y,q],i)=>at(x|0,y|0,(k*(.8+q*.5)).toFixed(2),[P.tulip(46,F[i%7]),P.cuc(36,F[(i*3)%7]),P.co(30,V.GR[i%4]),P.anh(50,F[(i*2)%7]),P.co(24,V.GR[(i+1)%4]),P.oai(52)][(q*6)|0])).join('')};
const mau=(c)=>{const F=c.hoa;const m={ca:i=>P.ca(i+1,c.k==='rau'?'#e23b2e':'#ef5a3a'),bap:i=>P.bap(i,'#7fbf4a',i%3===1),carot:i=>P.carot(i+1),tim:i=>P.tim(i+1),ot:i=>P.ot(i+1),bi:i=>P.bi(i+1,i%3===1?'#f3b52e':'#f08124'),dau:i=>P.dau(i+1),xa:i=>P.xa(i+1,i%2?'#a34a78':'#b5dc62'),ngo:i=>P.ngo(i+1),duong:i=>P.duong(180+(i%3)*22,i%3===1?'#f0862e':'#f9bf27',i+1),tulip:i=>P.tulip(48,F[(i*2)%7]),oai:()=>P.oai(66),cuc:i=>P.cuc(44,F[i%7])};return m};
/* tán cây sau tường / vòm hoa leo */
const tan=(c,x,y,w,h,s,la=c.la,fl)=>`<g transform="translate(${x} ${y})">${(()=>{const r=rng(s);let a=`<ellipse rx="${w*.95}" ry="${h*.95}" fill="${la[0]}"/>`;for(let i=0;i<w*h/75;i++){const t=r()*6.283,q=Math.sqrt(r()),x=Math.cos(t)*w*q,y=Math.sin(t)*h*q;a+=ro(r()*360,V.la(20+r()*10,9,la[Math.min(3,Math.max(0,((1-y/h)*2+r()-.5)|0))],0),x|0,y|0)}if(fl)for(let i=0;i<w*h/520;i++){const t=r()*6.283,q=Math.sqrt(r());a+=at((Math.cos(t)*w*q)|0,(Math.sin(t)*h*q)|0,1,V.daiq(11,fl[i%fl.length]))}return a})()}</g>`;
const leo=(c,s,x0,x1,y0,y1,n,fl)=>{const r=rng(s);return N(n,()=>ro(r()*360,la(24+r()*12,11,V.GR[(r()*4)|0]),(x0+r()*(x1-x0))|0,(y0+r()*r()*(y1-y0))|0))+N(n/3|0,i=>at((x0+r()*(x1-x0))|0,(y0+r()*r()*(y1-y0))|0,(.8+r()*.6).toFixed(2),`<circle r="13" fill="${B(fl[i%fl.length])}"/><path d="M-6 0C-6-8 6-8 6 0S-3 7-3 1S3-3 3 1" stroke="#fff" stroke-opacity=".6" stroke-width="2" fill="none"/>`))};
const nho=(x,y,k,w,m)=>at(x,y,k,`<rect x="-46" y="-56" width="92" height="56" fill="${W(w)}"/><path d="M-58-52L-34-98H34L58-52Z" fill="${W(m)}"/><path d="M-52-64H52M-46-76H46M-40-88H40" stroke="${S(m,.3)}" stroke-width="2.500" opacity=".6"/><rect x="-11" y="-36" width="22" height="36" rx="11" fill="${W('#8a5a3a')}"/><rect x="-37" y="-40" width="18" height="18" fill="#cdeaf0" stroke="#fffaf0" stroke-width="4"/><rect x="19" y="-40" width="18" height="18" fill="#cdeaf0" stroke="#fffaf0" stroke-width="4"/>${N(6,i=>`<circle cx="${(i<3?-36:20)+(i%3)*8}" cy="-18" r="5" fill="${HK[i%3]}"/>`)}`);
const nen=(c,m)=>{/* đường cát + các luống, dùng chung */return `<path d="M-10 538H1610V910H-10Z" fill="${W(c.duong)}"/>`+soi(c,5,0,1600,548,900,420)};
const BG={
rau(c){const F=c.hoa,thu=c.nha==='#3a9bb3';return tan(c,70,150,130,80,3)+tan(c,300,160,120,66,4,thu?c.la:['#3f8a3a','#5fa53f','#83bf4c','#a9d463'])+tan(c,520,152,130,84,5,thu?['#c8364a','#e2603a','#f0862e','#f8b445']:['#d9628f','#ee86ab','#f7aec4','#fdd3de'])+tan(c,760,158,140,78,6)+tan(c,1010,150,140,84,7,thu?c.la:['#4a9440','#6db048','#93c955','#bfe07a'])+tan(c,1270,154,140,80,8,thu?['#c8364a','#e2603a','#f0862e','#f8b445']:['#d9628f','#ee86ab','#f7aec4','#fdd3de'])+tan(c,1510,150,130,84,9)
 +tuong(0,172,1600,372,c.tuong,7)+N(28,i=>`<rect x="${i*60-14}" y="${158+(i%3)}" width="56" height="22" rx="7" fill="${W(L(c.tuong,i%2?.2:.4))}"/>`)+`<path d="M0 182H1600" stroke="${S(c.tuong,.35)}" stroke-width="3" opacity=".5"/>`
 +leo(c,11,600,880,150,290,150,[c.hh,L(c.hh,.4),'#fff'])+leo(c,12,-30,30,150,420,60,['#f7b52c','#fff','#f0812a'])+leo(c,13,1150,1600,150,260,130,['#f7b52c','#fff','#f0812a'])
 +nen(c)+`<path d="M0 540H1600" stroke="${S(c.duong,.4)}" stroke-width="7" opacity=".35"/>`
 +hang(4,540,620,556,.62,i=>P.thucq(230,[c.hh,F[1],'#fff',F[3]][i],i+1))
 +at(716,562,.95,hang(9,-44,44,-46,.86,i=>P.anh(52+(i*7)%30,thu?F[i%3]:i%4===3?'#ef5f94':'#e2362c'))+O.go(112,48))+at(812,562,.8,O.cao)+at(842,562,.8,O.cuoc)
 +hang(6,900,1080,558,.86,i=>P.duong(190+(i%3)*24,i%3===1?'#f0862e':'#f9bf27',i+1))+at(1160,564,1,O.o('#58b0c4'))+at(1240,566,.9,O.o('#f3b52e'))
 +at(1370,564,1.1,hang(9,-44,44,-46,.86,i=>P.tulip(46+(i*7)%22,F[i%7]))+O.go(112,48,'#8fb8c0'))+hang(4,1470,1590,558,.8,i=>P.thucq(230,[F[3],c.hh,F[1],'#fff'][i],i+4))+at(1300,562,.9,O.binh('#3fa7a0'))},
trai(c){const F=c.hoa,D=c.doi,cam=c.qua==='#f7902a';const hl=(d,col)=>`<path d="${d}" fill="${W(col)}"/>`;
 return `<path d="M-10 470Q150 380 340 440T760 420T1180 430T1610 390V600H-10Z" fill="${mx(D[1],'#a9cfe0',.5)}"/>`+hl('M-10 500Q220 410 520 476T1100 450T1610 470V640H-10Z',D[0])
 +N(5,k=>`<path d="M${520+k*4} ${476+k*9}Q800 ${440+k*11} 1100 ${452+k*10}" stroke="${[F[0],F[1],F[2],F[3],F[5]][k]}" stroke-width="7" stroke-dasharray="3 5" stroke-linecap="round" fill="none"/>`)
 +N(4,k=>`<path d="M${1180-k*10} ${462+k*10}Q1400 ${446+k*11} 1610 ${476+k*9}" stroke="${[F[3],F[2],F[1],F[0]][k]}" stroke-width="7" stroke-dasharray="3 5" stroke-linecap="round" fill="none"/>`)
 +nho(250,470,.6,'#fff6e2',c.nh[0])+nho(330,474,.5,'#ffe9bf',c.nh[1])+nho(620,476,.62,'#fff6e2',c.nh[2])+nho(1190,470,.62,'#ffe9bf',c.nh[0])
 +hl('M-10 540Q200 486 460 520T960 506T1610 516V640H-10Z',D[1])
 +N(14,i=>at(40+i*118,528+(i%3)*5,.34+(i%3)*.04,cay(80,68,44,{seed:i+20,n:90,sl:11,la:i%4===2?['#d9628f','#ee86ab','#f7aec4','#fdd3de']:c.la,qua:[c.qua,c.qu2,'#ffffff','#cfd84a'][i%4]})))
 +N(54,i=>`<path d="M${i*31-8} 566V524L${i*31} 514L${i*31+8} 524V566Z" fill="${W(cam?'#fff3d6':'#fffaf0')}"/>`)+`<path d="M0 532H1600M0 552H1600" stroke="#e9d9b8" stroke-width="6"/>`+N(26,i=>bui(c,20+i*63,570,.62,i))
 +hl('M-10 548H1610V910H-10Z',D[1])+`<path d="M-10 580Q400 572 800 580T1610 576V622H-10ZM-10 676Q400 668 800 676T1610 672V752Q1200 760 800 752T-10 756ZM318 740H482L470 910H336Z" fill="${W(c.duong)}"/>`+soi(c,5,0,1600,584,618,110)+soi(c,6,0,1600,684,746,170)+vat(c,71,0,1600,632,676,90,.42)+N(26,i=>bui(c,14+i*64,574,.6,i+2))
 +at(760,590,.86,cay(118,96,80,{seed:9,n:240,sl:20,la:c.la,qua:c.qua}))+at(560,588,.6,cay(104,86,66,{seed:12,n:200,sl:18,la:c.la,qua:c.qu2}))+at(1010,588,.8,cay(116,94,76,{seed:14,n:230,sl:20,la:c.la,qua:'le'}))+at(1260,590,.9,cay(120,96,80,{seed:15,n:240,sl:20,la:c.la,qua:c.qua}))+at(1500,588,.8,cay(116,94,76,{seed:16,n:230,sl:20,la:c.la,qua:'anh'}))}
};
/* luống giữa: đáy luống ở y=664 */
const lg=(c,x0,x1,trg)=>luong(c,x0,x1,606,652,14,-14)+trg+vien(c,x0-4,x1+6,668);
const MID={
rau(c){const m=mau(c),thu=c.nha==='#3a9bb3';return lg(c,-30,226,thu?hang(5,10,200,640,.78,m.ngo,6):hang(5,6,204,642,.86,m.ca,6))+lg(c,290,590,hang(6,322,566,630,.46,m.bap)+hang(5,336,552,652,.54,i=>m.bap(i+1)))+lg(c,654,930,hang(7,680,910,630,.8,m.carot)+hang(6,684,900,652,.62,i=>m.xa(i)))+lg(c,994,1270,thu?hang(5,1024,1240,646,.9,m.tim,5):hang(5,1024,1240,646,.9,m.ot,5))+lg(c,1334,1630,hang(6,1360,1600,642,.84,thu?m.ca:m.ngo,6))},
trai(c){const m=mau(c);return lg(c,-30,226,hang(5,10,204,632,.72,m.dau)+hang(5,24,214,654,.82,i=>m.dau(i+4)))+lg(c,290,590,hang(12,312,570,628,.86,m.tulip)+hang(11,320,566,652,.95,i=>P.tulip(46,c.hoa[(i>>1)%7])))+lg(c,654,930,hang(6,684,900,630,.62,m.xa)+hang(7,680,910,654,.8,i=>P.cuc(40,c.hoa[i%7])))+lg(c,994,1270,hang(6,1024,1240,650,.74,m.dau,-14))+lg(c,1334,1630,hang(12,1354,1610,650,1,m.tulip,-16))}
};
const FG={
rau(c){const m=mau(c),thu=c.nha==='#3a9bb3';return vien(c,-10,318,778,20)+luong(c,-20,322,768,910,0,-26)+vien(c,486,1610,778,20)+luong(c,470,1620,768,910,26,0)
 +N(9,i=>`<rect x="${312+i*2.200}" y="${770+i*15}" width="17" height="18" rx="6" fill="${W(c.vien)}"/><rect x="${474-i*2.200}" y="${770+i*15}" width="17" height="18" rx="6" fill="${W(c.vien)}"/>`)
 +(thu?hang(3,50,250,836,.98,i=>P.bap(i,'#7fbf4a',i%2===0),4):hang(3,46,256,838,1.12,m.tim,6))+(thu?hang(3,540,860,840,.92,m.bi,10):hang(3,548,830,840,.86,m.bi,8))+hang(3,960,1160,838,1.050,m.ot,6)+hang(5,1240,1560,836,.8,m.bap)
 +hang(4,20,270,898,1.05,i=>thu?m.xa(i):m.dau(i+2))+hang(3,528,640,902,.98,i=>P.xa(i,i%2?'#a34a78':'#b5dc62'))+hang(3,720,900,902,1,m.dau)+hang(6,980,1570,904,1,i=>i%2?m.xa(i):m.dau(i))
 +vat(c,31,0,300,902,908,16,.9)+vat(c,32,500,1600,902,908,46,.9)},
trai(c){const m=mau(c);const th=(q)=>O.thung(N(9,i=>`<g transform="translate(${-32+(i%5)*16} ${-40-((i/5)|0)*13}) scale(.86)">${V.qua(q)}</g>`));return vien(c,-10,318,778,20)+luong(c,-20,322,768,910,0,-26)+vien(c,486,1610,778,20)+luong(c,470,1620,768,910,26,0)
 +N(9,i=>`<rect x="${312+i*2.200}" y="${770+i*15}" width="17" height="18" rx="6" fill="${W(c.vien)}"/><rect x="${474-i*2.200}" y="${770+i*15}" width="17" height="18" rx="6" fill="${W(c.vien)}"/>`)
 +hang(7,10,286,820,1.15,i=>P.tulip(50,c.hoa[(i*2)%7]),8)+hang(8,0,290,862,1.2,i=>P.cuc(46,c.hoa[(i+1)%7]))+hang(4,24,270,904,1.08,i=>m.dau(i))
 +hang(6,524,720,826,1.1,i=>P.oai(66,i%2?'#8f6bd0':'#6f8fe0'),6)+at(790,862,1.05,th(c.qua))+at(905,872,1,th(c.qu2))+hang(4,528,700,900,1.02,i=>m.dau(i+1))
 +hang(9,1000,1330,836,1.15,i=>P.tulip(50,c.hoa[(i*3)%7]),8)+hang(4,1390,1570,860,1,i=>m.xa(i),20)+hang(7,980,1330,898,1.2,i=>P.cuc(46,c.hoa[i%7]))
 +vat(c,31,0,300,902,908,18,.9)+vat(c,32,500,1600,902,908,50,.9)}
};
/* nhà kho / quầy trái cây ôm khung ảnh, 820×900 */
const HOLD={
rau(c){const F=c.hoa,thu=c.nha==='#3a9bb3';const r=rng(5);const x0=66,x1=762;
 return `<rect x="${x0}" y="238" width="${x1-x0}" height="560" fill="${W(c.nha)}"/>`+N(15,i=>`<path d="M${x0+i*49} 238V798" stroke="${S(c.nha,.3)}" stroke-width="4" opacity=".75"/><path d="M${x0+5+i*49} 238V798" stroke="${L(c.nha,.45)}" stroke-width="2.500" opacity=".7"/>`)+N(70,()=>`<path d="M${(x0+8+r()*(x1-x0-16))|0} ${(250+r()*530)|0}v${(14+r()*40)|0}" stroke="${r()<.5?S(c.nha,.2):L(c.nha,.35)}" stroke-width="2" opacity=".5" stroke-linecap="round"/>`)
 +`<rect x="${x0}" y="236" width="${x1-x0}" height="34" fill="#2a1420" opacity=".22"/><rect x="${x0-8}" y="238" width="20" height="562" fill="${W(L(c.nha,.35))}"/><rect x="${x1-12}" y="238" width="20" height="562" fill="${W(L(c.nha,.35))}"/>`
 +`<g transform="translate(702 0)"><rect x="-52" y="410" width="104" height="388" fill="${W(S(c.nha,.22))}"/><rect x="-44" y="418" width="88" height="380" fill="${W(L(c.nha,.12))}"/><path d="M-22 418V798M0 418V798M22 418V798" stroke="${S(c.nha,.35)}" stroke-width="3"/><path d="M-44 470H44M-44 720H44" stroke="${S(c.nha,.12)}" stroke-width="13"/><rect x="-26" y="500" width="52" height="60" rx="4" fill="#23303c" stroke="${c.cua}" stroke-width="9"/><path d="M0 500V560M-26 530H26" stroke="${c.cua}" stroke-width="5"/><circle cx="-33" cy="640" r="7" fill="${B('#f7c62e')}"/><circle cx="0" cy="300" r="0"/></g>`
 +N(7,k=>{const y=62+k*29,q=k/6,a=128-q*112,b=692+q*112,n=11+k,w=(b-a)/n;return `<g fill="${W(k%2?c.mai:L(c.mai,.14))}">${N(n,i=>`<path d="M${(a+i*w).toFixed(1)} ${y}H${(a+(i+1)*w).toFixed(1)}V${y+28}Q${(a+(i+.5)*w).toFixed(1)} ${y+50} ${(a+i*w).toFixed(1)} ${y+28}Z" stroke="${S(c.mai,.3)}" stroke-width="2"/>`)}</g>`})+`<rect x="116" y="48" width="588" height="20" rx="9" fill="${W(L(c.mai,.3))}"/>`
 +`<rect x="96" y="744" width="524" height="42" rx="5" fill="${W('#d9a25c')}"/><path d="M100 758H616M100 772H616" stroke="#8f5a2a" stroke-width="2" opacity=".6"/>`+N(20,i=>at(110+i*26,748,.62,i%3===0?P.co(30,V.GR[i%4]):P.cuc(26+(i%2)*12,F[(i*2)%7])))+N(8,i=>at(120+i*68,752,.7,P.cau(i,[F[i%7],F[(i+2)%7]])))
 +at(62,892,1.25,P.thucq(300,c.hh,2))+at(104,896,1.050,P.thucq(260,F[1],5))+at(768,892,1.25,P.thucq(300,F[3],7))+at(735,898,1,P.thucq(210,'#ffffff',8))
 +at(650,846,1.1,O.binh('#f3bf2e'))+(thu?at(170,890,1.150,P.bi(3,'#f08124'))+at(300,894,.86,P.bi(4,'#f3b52e'))+at(470,892,1,P.bi(5,'#e2602c')):at(150,890,1,P.bi(3))+at(270,892,1.100,P.bap(3,'#7fbf4a',1))+at(400,892,1.100,P.bap(4))+at(530,892,1.05,P.ot(6)))
 +vat(c,41,46,776,898,908,34,1)},
trai(c){const F=c.hoa,s=c.st;const th=(x,y,q)=>at(x,y,1.12,O.thung(N(11,i=>`<g transform="translate(${-34+(i%6)*13.500} ${-38-((i/6)|0)*14}) scale(.84)">${V.qua(q)}</g>`),L(c.go,.12)));
 return `<rect x="58" y="170" width="24" height="720" fill="${H(c.go)}"/><rect x="742" y="170" width="24" height="720" fill="${H(c.go)}"/><rect x="82" y="240" width="660" height="480" fill="${W(L(c.go,.5))}"/>`+N(8,i=>`<path d="M82 ${298+i*58}H742" stroke="${S(c.go,.1)}" stroke-width="3" opacity=".55"/>`)+`<rect x="82" y="236" width="660" height="40" fill="#2a1420" opacity=".2"/>`
 +`<g>${N(10,i=>{const a=110+i*60,b=30+i*76;return `<path d="M${a} 60H${a+60}L${b+76} 222H${b}Z" fill="${W(s[i%2])}"/><path d="M${b} 222H${b+76}V246Q${b+38} 292 ${b} 246Z" fill="${W(i%2?S(s[1],.05):S(s[0],.08))}" stroke="${S(s[0],.3)}" stroke-width="1.500" stroke-opacity=".5"/>`})}</g><rect x="98" y="46" width="624" height="20" rx="9" fill="${W(c.go)}"/>`
 +N(17,i=>at(112+i*37,56,.8,i%2?P.cau(i,[F[i%7],F[(i+3)%7]]):''))
 +`<rect x="36" y="738" width="750" height="26" rx="6" fill="${W(L(c.go,.2))}"/><rect x="50" y="764" width="722" height="140" fill="${W(c.go)}"/>`+N(12,i=>`<path d="M${50+i*62} 764V904" stroke="${S(c.go,.35)}" stroke-width="3.500"/>`)
 +th(118,740,c.qua)+th(236,740,c.qu2)+th(354,740,'le')+th(472,740,'anh')+th(590,740,'#a94aa0')+th(706,740,c.qua)
 +at(74,896,1.1,P.duong(230,'#f9bf27',2))+at(752,896,1.1,P.duong(250,'#f0862e',3))+at(120,896,1.150,P.dau(3))+at(220,894,.9,P.bi(2))+at(340,896,1.200,P.dau(5))+at(700,896,1.1,P.cau(3,[F[2],F[0],F[1]]))+at(600,896,1.300,P.cau(5,[F[1],F[3],F[4]]))+vat(c,41,46,776,898,908,40,1.1)}
};
const FI=`<filter id="tho" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4" result="a"/><feDisplacementMap in="SourceGraphic" in2="a" scale="3.500" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".55 .7" numOctaves="2" seed="9" result="n"/><feColorMatrix in="n" values="0 0 0 0 .5  0 0 0 0 .42  0 0 0 0 .34  .6 .36 0 0 -.44" result="g"/><feComposite in="g" in2="d" operator="in" result="gg"/><feBlend in="gg" in2="d" mode="multiply"/></filter>`;
window.CANH={C,ve(id,l){const c=C[id],F={bg:BG,mid:MID,fg:FG,hold:HOLD}[l][c.k];const s=F(c),w=l==='hold'?820:1600;return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="900" viewBox="0 0 ${w} 900" style="position:absolute;left:0;top:0"><defs>${V.defs()}${FI}</defs><g filter="url(#tho)">${s}</g></svg>`}};
})();
