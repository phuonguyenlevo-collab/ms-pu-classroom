/* MY HOSPITAL – cận cảnh chữa bệnh: HC.scene(ca, bệnh nhân) vẽ hình 800×500; HC.act(api, dụng cụ, thao tác, tham số) = thao tác tận tay.
   api = {svg, p (bệnh nhân), fast (tốc độ), cute(ok), dead, T (cấp)}; trả về Promise khi làm xong bước. */
(function(){
const {K,S,R,P,C,E,G,hi,glow}=GA,{I,X,T,HA:_,RED,GRN,YEL,TEAL}=HA;const HC=window.HC={};const SK='#ffe2cc';
const line=(d,c,w,k=5)=>P(d,'none',w+k)+`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const done=(p,t)=>(p.done||[]).includes(t);
const shade=(c,k)=>{const n=parseInt(c.slice(1),16);return'#'+[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(v*k))).toString(16).padStart(2,'0')).join('')};
/* máy quay theo bộ phận (toạ độ người GZ → khung 800×500) */
const CAM={face:[2.55,100,104],head:[2.7,100,92],chest:[2.9,100,168],tummy:[2.9,100,186],arm:[4,72,172]};
HC.cam=k=>{const[s,x,y]=CAM[k]||CAM.face;return`translate(${400-x*s} ${250-y*s}) scale(${s})`};
const inCam=(k,x,y)=>{const[s,a,b]=CAM[k]||CAM.face;return[400+(x-a)*s,250+(y-b)*s]};
const BODYP={mouth:['face',100,121],head:['face',100,70],nose:['face',102,108],arm:['arm',51,170]};
/* phông phòng khám mờ phía sau */
const bg=(c='#dff1f6')=>`<rect width="800" height="500" fill="${c}"/><rect y="330" width="800" height="170" fill="${shade(c,.93)}"/><path d="M0 330 H800" stroke="#fff" stroke-width="10"/>`+[60,150,650,740].map(x=>`<path d="M${x} 0 V330" stroke="${shade(c,.95)}" stroke-width="26"/>`).join('')+`<rect x="560" y="26" width="200" height="118" rx="8" fill="#fff" opacity=".7"/><rect x="40" y="26" width="150" height="118" rx="8" fill="${shade(c,.88)}" opacity=".7"/>`;
/* ---------- CHÂN / TAY ---------- */
const LEGU='M-20 178 C110 170 250 176 396 196 L396 312 C260 330 110 338 -20 330Z',LEGL='M388 196 C470 180 540 204 586 214 L588 214 C600 190 606 150 612 120 C616 96 654 92 668 112 C684 140 688 230 680 288 C676 312 650 316 620 310 C570 302 480 316 388 312Z';
const ARMU='M-20 186 C120 180 260 190 396 200 L396 300 C260 312 120 322 -20 320Z',ARML='M388 200 C470 196 530 208 568 206 C590 190 604 168 622 158 C642 150 652 170 638 188 L622 208 C660 200 716 200 742 206 C762 212 760 232 740 234 L700 236 C730 236 758 238 764 248 C768 262 752 268 736 266 L700 262 C726 268 748 274 748 286 C746 300 728 298 712 294 L684 286 C702 296 716 304 712 314 C704 326 686 318 668 308 C630 296 590 300 566 296 C520 292 470 304 388 300Z';
const split=p=>['brokenleg','brokenarm'].includes(p.k);const aligned=p=>!split(p)||done(p,'gloves');
HC.OFF=[26,30,-13];/* phần xương lệch */
const limb=(p,leg)=>{const sk=p.o.skin||SK,cl=leg?(p.o.pantsC||'#3567c9'):(p.o.topC||'#ffd23f');const f=(d)=>`<path d="${d}" fill="${sk}" ${S(5)}/>`;
 const lo=`<g data-g="low" transform="${aligned(p)?'':`translate(${HC.OFF[0]} ${HC.OFF[1]}) rotate(${HC.OFF[2]} 390 250)`}">${f(leg?LEGL:ARML)}${leg?P('M612 118 q14 10 28 0 M640 116 q14 10 28 0','none',3.4,'opacity=".5"'):P('M640 236 h34 M640 262 h34 M640 286 h26','none',3.4,'opacity=".45"')}${p.k==='ankle'&&!done(p,'icepack')?`<ellipse cx="600" cy="262" rx="62" ry="44" fill="#ff7a6e" opacity=".55"/>`:''}</g>`;
 return`<g data-g="limb">${lo}<path d="${leg?LEGU:ARMU}" fill="${sk}" ${S(5)}/><rect x="384" y="${leg?200:204}" width="16" height="${leg?108:92}" fill="${sk}" data-g="join" opacity="${aligned(p)?1:0}"/>${split(p)&&!done(p,'bandage')?`<ellipse cx="392" cy="252" rx="74" ry="52" fill="#ff7a6e" opacity=".45"/>`:''}
  <path d="${leg?'M-20 150 H176 Q190 250 176 356 H-20Z':'M-20 158 H190 Q204 250 190 346 H-20Z'}" fill="${cl}" ${S(5)}/><path d="${leg?'M160 152 Q174 250 160 354':'M172 160 Q186 250 172 344'}" fill="none" ${S(3)} opacity=".5"/></g>`};
const bone=(d)=>`<path d="${d}" fill="#e9f8ff" stroke="#bfe6fa" stroke-width="3" stroke-linejoin="round"/>`;
const bones=(p,leg)=>{const jag=split(p);const up=bone('M-20 228 H40 C60 214 78 216 84 232 L372 232 '+(jag?'L388 240 L374 250 L392 258 L372 268':'L392 232 L392 268')+' L84 268 C78 286 60 286 40 274 H-20Z');
 const low=bone((jag?'M398 232 L412 242 L396 252 L412 260 L396 268':'M392 232 L392 268')+(leg?' L556 268 C572 288 600 282 604 262 C604 240 574 222 556 232Z':' L540 266 C552 280 572 274 574 252 C572 226 552 224 540 234Z'))+(leg?bone('M612 292 C600 270 620 240 640 250 L640 180 C634 150 650 128 662 150 L668 270 C668 296 630 304 612 292Z'):[[584,220,632,176],[590,238,732,220],[592,252,744,252],[590,266,728,286],[584,278,696,306]].map(a=>`<path d="M${a[0]} ${a[1]} L${a[2]} ${a[3]}" stroke="#e9f8ff" stroke-width="12" stroke-linecap="round"/>`).join(''));
 return up+`<g transform="${aligned(p)?'':`translate(${HC.OFF[0]} ${HC.OFF[1]}) rotate(${HC.OFF[2]} 390 250)`}">${low}</g>`};
const clipLimb=leg=>`<clipPath id="hcLimb"><path d="${leg?LEGU:ARMU}"/><path d="${leg?LEGL:ARML}"/></clipPath>`;
const bandX=p=>p.k==='ankle'?[500,526,552,578,604,630]:[270,302,334,366,398,430,462,494];
const bandY=p=>p.v==='leg'?[184,322]:[192,310];
const band=(p,x,i)=>{const[a,b]=bandY(p);const fx=p.k==='ankle'&&x>570;return`<path d="M${x-14} ${a-(fx?-14:4)} L${x+20} ${a-(fx?-14:4)} L${x+12} ${b-2} L${x-22} ${b-2}Z" fill="${i%2?'#fff':'#f7f1e6'}" ${S(3.6)}/>`};
const CASTX=[250,300,350,400,450,500];
const cast=(p,x)=>{const[a,b]=bandY(p);return`<rect x="${x}" y="${a-14}" width="56" height="${b-a+28}" rx="12" fill="#fbfdff" ${S(3.6)}/><path d="M${x+12} ${a+16} q14 8 30 0 M${x+10} ${b-22} q16 -8 34 0" fill="none" ${S(2.4)} opacity=".25"/>`};
/* ---------- MIỆNG ---------- */
const TX=i=>400+(i-3.5)*60;const upY=i=>112+34*Math.pow((i-3.5)/3.5,2),loY=i=>388-34*Math.pow((i-3.5)/3.5,2);
HC.badI=2;HC.holeI=5;const DIRT=[[0,2],[0,4],[0,6],[1,1],[1,3],[1,6]];
const dirtP=n=>DIRT.slice(0,n).map(([r,i])=>[TX(i),r?loY(i)-34:upY(i)+36]);
const mouth=(p,th)=>{const sk=p.o.skin||SK;const t=(i,lo)=>{if(!th&&lo&&i===HC.badI&&p.k==='badtooth'){if(done(p,'pliers'))return E(TX(i),loY(i)-8,20,11,'#b3303f',3);return`<g data-g="bad">${P(`M${TX(i)-26} ${loY(i)} V${loY(i)-52} Q${TX(i)} ${loY(i)-76} ${TX(i)+26} ${loY(i)-52} V${loY(i)}Z`,'#a98a4e',4)}${E(TX(i)-4,loY(i)-42,11,9,'#4a3520',0)}${C(TX(i)+10,loY(i)-22,5,'#4a3520',0)}</g>`}
   return lo?P(`M${TX(i)-28} ${loY(i)} V${loY(i)-54} Q${TX(i)} ${loY(i)-76} ${TX(i)+28} ${loY(i)-54} V${loY(i)}Z`,'#fff',4):P(`M${TX(i)-28} ${upY(i)} V${upY(i)+56} Q${TX(i)} ${upY(i)+78} ${TX(i)+28} ${upY(i)+56} V${upY(i)}Z`,'#fff',4)};
 let s=`<rect width="800" height="500" fill="${sk}"/><ellipse cx="72" cy="250" rx="80" ry="64" fill="#ff9e9e" opacity=".7"/><ellipse cx="728" cy="250" rx="80" ry="64" fill="#ff9e9e" opacity=".7"/>`+P('M364 6 Q400 34 436 6','none',5)+
  `<ellipse cx="400" cy="256" rx="306" ry="216" fill="#ef7f86" ${S(5)}/><clipPath id="hcM"><ellipse cx="400" cy="256" rx="268" ry="180"/></clipPath><ellipse cx="400" cy="256" rx="268" ry="180" fill="#7c1626" ${S(5)}/><g clip-path="url(#hcM)">`;
 if(th){s+=`<path d="M170 60 Q400 128 630 60 V20 H170Z" fill="#f2949a" ${S(4)}/>`+[0,1,2,3,4,5,6,7].map(i=>P(`M${400+(i-3.5)*48-22} ${74+3*Math.pow(i-3.5,2)*-1+20} v26 q22 18 44 0 v-26Z`,'#fff',3.6)).join('')+
   `<path d="M250 150 C250 330 300 360 320 420 L480 420 C500 360 550 330 550 150Z" fill="#a62a3c"/><ellipse cx="272" cy="232" rx="42" ry="62" fill="#e8505c" ${S(4)}/><ellipse cx="528" cy="232" rx="42" ry="62" fill="#e8505c" ${S(4)}/><path d="M300 150 Q350 176 386 164 Q384 214 400 216 Q416 214 414 164 Q450 176 500 150" fill="#f2949a" ${S(4)}/><path d="M196 440 C210 300 330 296 400 322 C470 296 590 300 604 440Z" fill="#ff8a8f" ${S(4)}/><path d="M400 330 V430" fill="none" ${S(3)} opacity=".35"/>`}
 else s+=`<path d="M120 60 H680 V130 Q400 96 120 150Z" fill="#f2949a"/><path d="M120 440 H680 V372 Q400 408 120 356Z" fill="#f2949a"/><ellipse cx="400" cy="318" rx="146" ry="78" fill="#ff8a8f" ${S(4)}/><path d="M400 254 V330" ${S(3)} opacity=".35"/>`+[0,1,2,3,4,5,6,7].map(i=>t(i,0)+t(i,1)).join('');
 return s+'</g>'+hi('M150 160 Q190 96 270 70',9,.5)};
/* ---------- MẮT ---------- */
const eye=p=>{const sk=p.o.skin||SK,ir=['#6a4a2e','#3f7fd8','#3a8f5a'][p.id%3];return`<rect width="800" height="500" fill="${sk}"/>`+P('M150 92 Q400 8 640 104 Q420 62 150 92Z',p.o.hairC||'#4a3326',5)+`<path d="M110 268 Q400 40 690 268 Q400 470 110 268Z" fill="#fff" ${S(6)}/><clipPath id="hcE"><path d="M110 268 Q400 40 690 268 Q400 470 110 268Z"/></clipPath><g clip-path="url(#hcE)"><g data-g="red" fill="none" stroke="#f0525a" stroke-width="4.6" stroke-linecap="round" opacity="${done(p,'drops')||p.k!=='redeye'?0:1}"><path d="M128 268 L180 262 L206 240 M180 262 L214 278 M672 268 L620 262 L594 238 M620 262 L588 282 M250 190 L272 214 L268 240 M548 190 L526 216 L536 240 M246 350 L276 326 L270 306"/><ellipse cx="400" cy="260" rx="300" ry="190" fill="#ff8a8a" opacity=".22" stroke="none"/></g>${C(400,258,96,ir,6)}<circle cx="400" cy="258" r="78" fill="${shade(ir,1.35)}" opacity=".6"/>${C(400,258,44,'#17131a',0)}${C(434,222,20,'#fff',0)}${C(372,286,9,'#fff',0)}<rect data-g="lid" x="90" y="-250" width="620" height="260" fill="${shade(sk,.94)}" ${S(5)}/></g>`+
  P('M110 268 Q400 40 690 268','none',11)+[[168,214,138,176],[232,170,208,126],[310,136,298,88],[400,122,400,72],[490,136,502,88],[568,170,592,126],[632,214,662,176]].map(a=>P(`M${a[0]} ${a[1]} L${a[2]} ${a[3]}`,'none',7)).join('')};
/* ---------- TAI ---------- */
const ear=p=>{const sk=p.o.skin||SK;return`<rect width="800" height="500" fill="${sk}"/><path d="M0 0 H800 V120 Q640 90 560 60 Q430 20 300 70 Q190 110 150 260 Q120 330 60 340 L0 330Z" fill="${p.o.hairC||'#4a3326'}" ${S(5)}/><path d="M60 60 Q160 90 130 220 M190 30 Q240 60 210 110 M640 20 Q650 50 700 70" fill="none" ${S(3.4)} opacity=".4"/>`+
  `<path d="M330 430 C250 350 226 120 390 84 C560 60 610 220 520 296 C462 344 480 420 420 446 C380 460 350 452 330 430Z" fill="${shade(sk,1.02)}" ${S(6)}/><path d="M310 292 C278 140 370 118 432 128 C530 146 536 236 474 270 C440 290 436 330 430 360" fill="none" ${S(5)} opacity=".7"/>${p.k==='earache'&&!done(p,'eardrops')?`<ellipse cx="392" cy="262" rx="96" ry="84" fill="#ff6a5e" opacity=".42"/>`:''}<path d="M350 250 C346 214 392 200 420 222 C446 244 432 298 398 304 C366 306 354 284 350 250Z" fill="#7a3a2c" ${S(5)}/><path d="M372 254 C370 234 398 226 412 242 C424 260 412 286 394 286 C378 284 374 270 372 254Z" fill="#4a1f18"/>`+(done(p,'cotton')?G(392,258,1.05,I.cotton):'')};
/* ---------- BẢNG ĐO MẮT ---------- */
const chartV=p=>bg('#e9f5ec')+R(330,30,430,400,'#fffef5',10,5)+R(316,18,458,24,'#9aa3ad',5,4)+`<g data-g="chart"></g>`+R(84,300,150,34,'#3fb68b',12,4)+GA.fig(Object.assign({},p.o,{face:'ok'},done(p,'glasses')?{acc:['glasses'],face:'happy'}:{}),160,474,330,{sit:1,l:done(p,'glasses')?'down':'cheek'})+P('M250 440 H330','none',0);
/* ---------- DẤU BỆNH (biến mất hoặc thêm vào khi chữa) ---------- */
const MK={
 dirtTooth:([x,y])=>P(`M${x-20} ${y-8} q6 -16 22 -10 q20 0 16 16 q0 16 -18 14 q-24 4 -20 -20Z`,'#d8b545',2.6)+C(x-4,y+2,3.4,'#9a7a22',0)+C(x+7,y-4,2.6,'#9a7a22',0),
 mud:([x,y])=>P(`M${x-22} ${y-6} q4 -18 20 -12 q22 -4 20 14 q4 16 -16 16 q-26 4 -24 -18Z`,'#9a6b3c',2.6)+C(x,y,3,'#5f3f20',0),
 germ:([x,y],i=0)=>G(x,y,.95,[0,60,120,180,240,300].map(a=>`<path d="M0 -20 V-29" transform="rotate(${a})" ${S(5)}/>`).join('')+C(0,0,21,['#7bd64e','#b48cf2','#ffb02e'][i%3],3.6)+C(-7,-4,4,K,0)+C(7,-4,4,K,0)+P('M-7 8 q7 -6 14 0','none',3)),
 snot:([x,y])=>P(`M${x} ${y-14} q-12 18 0 22 q12 -4 0 -22Z`,'#bfe89a',2.6),
 spark:([x,y])=>P(`M${x} ${y-15} l4 11 11 4 -11 4 -4 11 -4 -11 -11 -4 11 -4z`,'#fff',2.4),
 decay:([x,y])=>P(`M${x-17} ${y-6} q4 -16 20 -12 q18 4 13 18 q-6 16 -22 11 q-16 -4 -11 -17Z`,'#2c1c10',3)+C(x-4,y-2,4,'#5a3c22',0),
 fill:([x,y])=>E(x,y,17,15,'#d6f3ff',3)+hi(`M${x-8} ${y-5} q4 -6 10 -5`,4,.95),
 hole:([x,y])=>E(x,y,16,14,'#c9b79a',3),
 heat:([x,y])=>`<path d="M${x-10} ${y+14} q-9 -10 0 -18 q9 -9 0 -18 M${x+8} ${y+14} q-9 -10 0 -18 q9 -9 0 -18" fill="none" stroke="#ff5a2b" stroke-width="6" stroke-linecap="round"/>`,
 creamD:([x,y])=>P(`M${x-26} ${y+8} q-2 -18 18 -18 q4 -14 18 -6 q20 0 16 18 q-4 14 -26 12 q-24 4 -26 -6Z`,'#fff',3)+P(`M${x-10} ${y+2} q10 -8 20 0`,'none',2.4,'opacity=".35"'),
 tear:([x,y])=>P(`M${x} ${y-20} q-18 26 0 32 q18 -6 0 -32Z`,'#8fdcff',3),wax:([x,y])=>P(`M${x-13} ${y} q4 -14 15 -9 q14 0 11 12 q-6 12 -16 8 q-12 0 -10 -11Z`,'#e0a93a',2.8)};
const mid=p=>p.v==='leg'?[390,254]:[392,252];
/* điểm bệnh theo vị trí */
const PT={dirt:p=>p.v==='mouth'?dirtP(p.k==='cavity'?3:6):[[306,232],[356,286],[424,226],[470,282]],hole:()=>[[TX(HC.holeI),loY(HC.holeI)-34]],bad:()=>[[TX(HC.badI),loY(HC.badI)-34]],
 ankle:()=>[[600,250],[548,250]],mid:p=>[mid(p)],wound:p=>[[354,240],[392,262],[428,246]],burn:p=>p.k==='sting'?[[392,250]]:[[340,240],[396,262],[448,238]],
 red:()=>[[190,262],[606,258],[262,206]],fly:()=>[[486,224]],eye:()=>[[400,250]],ear:()=>[[392,250]],bead:()=>[[392,256]],lid:()=>[[214,350],[300,398],[560,372]],germ:()=>[[272,204],[528,210],[330,270],[470,274],[400,300],[270,264],[536,268]],mouthc:()=>[[400,268]],sting:()=>[[392,240]],cast:p=>CASTX.map(x=>[x+28,250])};
const EARF=()=>[[372,236],[414,272]],WAX=()=>[[366,226],[420,240],[384,300]];
HC.pt=(p,at)=>{if(p.v==='body'){const b=BODYP[at];return b?[inCam(b[0],b[1],b[2])]:[[400,250]]}if(at==='ear')return PT.ear();return(PT[at]||PT.eye)(p)};
/* vẽ các dấu còn lại theo bước đã làm */
const marks=p=>{const k=p.k,o=[];const put=(g,f,pts)=>o.push(`<g data-m="${g}">${pts.map((q,i)=>`<g data-i="${i}">${MK[f](q,i)}</g>`).join('')}</g>`);
 if((k==='teeth'||k==='cavity')&&!done(p,'brush'))put('dirt','dirtTooth',PT.dirt(p));if(k==='cavity'){if(!done(p,'drill'))put('hole','decay',PT.hole());else if(!done(p,'filling'))put('hole','hole',PT.hole());else put('fill','fill',PT.hole())}
 if(k==='cut'&&!done(p,'plaster'))o.push(`<g fill="none" stroke="#e8453c" stroke-width="7" stroke-linecap="round"><path d="M340 238 L372 262 M368 232 L410 268 M404 236 L436 260"/></g>`);
 if(k==='deep')o.push(`<path d="M306 262 Q350 232 396 252 T486 246" fill="none" stroke="#8f1d2c" stroke-width="${done(p,'needle')?5:20}" stroke-linecap="round"/>${done(p,'needle')?'':`<path d="M306 262 Q350 232 396 252 T486 246" fill="none" stroke="#e8453c" stroke-width="11" stroke-linecap="round"/>`}`+(done(p,'needle')?STX.map(([x,y])=>P(`M${x} ${y-16} V${y+16}`,'none',4)).join(''):''));
 if((k==='cut'||k==='deep')&&!done(p,'wash'))put('dirt','mud',PT.dirt(p));
 if(k==='burn'){o.push(`<ellipse cx="394" cy="250" rx="96" ry="40" fill="#ff5a4d" opacity="${done(p,'cream')?.35:.75}"/>`);if(!done(p,'wash'))put('burn','heat',PT.burn(p))}
 if(k==='sting'){if(!done(p,'icepack'))o.push(`<ellipse cx="392" cy="252" rx="${done(p,'tweezers')?44:58}" ry="34" fill="#ff6a5e" opacity=".7"/>`);if(!done(p,'tweezers'))o.push(`<g data-m="sting">${line('M392 252 L402 214','#3a2a20',5)}${C(404,208,9,'#ffd23f',3)}</g>`)}
 if(k==='fly'&&!done(p,'bud'))o.push(`<g data-m="fly">${G(486,224,1,E(-12,-14,15,9,'#dff3ff',2.6)+E(12,-14,15,9,'#dff3ff',2.6)+E(0,0,13,16,'#3a3f4a',3)+C(-6,-12,4.5,RED,0)+C(6,-12,4.5,RED,0)+P('M-12 4 l-10 6 M12 4 l10 6 M-11 12 l-8 9 M11 12 l8 9','none',3))}</g>`);
 if(k==='bead'&&!done(p,'tweezers'))o.push(`<g data-m="bead">${C(392,256,24,'#3f9bff',4)+hi('M380 246 q5 -8 14 -8',5,.9)}</g>`);
 if(k==='throat'&&!done(p,'spray'))put('germ','germ',PT.germ());
 if(p.v==='eye'&&k==='redeye'&&!done(p,'tissue'))put('lid','tear',PT.lid());
 if(k==='earache'&&!done(p,'bud'))put('ear','wax',WAX());
 if(done(p,'cream')&&!done(p,'plaster')&&!done(p,'bandage')&&(k==='cut'||k==='burn'||k==='sting'))o.push((k==='cut'?PT.wound(p):PT.burn(p)).map(MK.creamD).join(''));
 if(done(p,'bandage'))o.push(bandX(p).map((x,i)=>band(p,x,i)).join(''));if(done(p,'cast'))o.push(CASTX.map(x=>cast(p,x)).join('')+T(392,258,'♥ Get well!',25,RED));
 if(k==='cut'&&done(p,'plaster'))o.push(G(...mid(p),1.7,I.plaster));if(k==='badtooth'&&done(p,'cotton'))o.push(G(...PT.bad()[0],.8,I.cotton));
 return o.join('')};
const STX=[[322,254],[352,243],[382,247],[412,254],[442,252],[472,248]];
/* hình bệnh nhân trong cận cảnh thân người */
HC.mood=p=>{const n=(p.steps||[]).length||1,d=(p.done||[]).length;return d>=n?'happy':d>=n*.6?'ok':p.look==='wow'?'wow':'sad'};
HC.ex=p=>{let s='';const red=p.look==='red'&&!done(p,'medicine');if(red)s+=X.red;if(p.look==='nose'&&!done(p,'tissue')&&!done(p,'syrup'))s+=X.nose;if(p.k==='cold')s+=X.scarf;if(p.look==='cheek'&&!done(p,'filling')&&!done(p,'pliers'))s+=`<ellipse cx="134" cy="114" rx="17" ry="14" fill="#ff8a7a" ${S(3)}/>`;if(done(p,'icepack')&&p.k==='fever')s+=X.pad;if(done(p,'sling'))s+=X.sling;
 if(p.k==='vaccine'&&done(p,'plaster'))s+=`<g transform="translate(51 172) scale(.26)">${I.plaster}</g>`;return s};
const body=(p,cam)=>bg()+`<g data-g="cam" transform="${HC.cam(cam)}">${GA.fig(Object.assign({},p.o,{face:HC.mood(p)}),100,276,250,{mid:HC.ex(p),noshadow:1})}</g>`;
HC.scene=(p,cam)=>{if(p.v==='body')return body(p,cam||'face');if(p.v==='chart')return chartV(p);
 return(p.v==='mouth'?mouth(p):p.v==='throat'?mouth(p,1):p.v==='eye'?eye(p):p.v==='ear'?ear(p):bg('#e6f3f8')+`<rect x="-10" y="318" width="820" height="200" fill="#fff" ${S(4)}/><path d="M0 352 H800" stroke="#dbe6ec" stroke-width="8"/>`+limb(p,p.v==='leg'))+marks(p)};
HC.camOf=(kind,o)=>({mouth:'face',head:o.x?'head':'face',nose:'face',arm:'arm',chest:'chest',tummy:'tummy'})[o.at]||'face';

/* ================= THAO TÁC ================= */
HC.HOW={temp:'Move it to the mouth and hold it there!',hold:'Move it to the circle and hold it there!',rub:'Rub it on all the spots!',find:'Move it slowly. Look for the problem!',gauge:'Tap when the arrow is in the green part!',drip:'Tap when it is over the target!',align:'Drag the bone back to the right place!',wrap:'Go up and down, up and down!',stitch:'Tap the dots: 1, 2, 3…',pick:'Touch it, then pull it out!',place:'Put it on the right place!',tap:'Tap all the germs!',chart:'What is in the picture?',lens:'Try the glasses. Which ones are clear?'};
HC.SPH={brush:'Brush all the dirty teeth!',drill:'Clean the black hole!',fill:'Fill the hole!',cast:'Cover it all with plaster!',cream:'Put cream on all the spots!',wash:'Wash all the spots!',tear:'Dry all the tears!',wax:'Clean the ear!'};
const NS='http://www.w3.org/2000/svg';const mk=(html,par)=>{const g=document.createElementNS(NS,'g');g.innerHTML=html;par.appendChild(g);return g};
const pos=(svg,e)=>{const m=svg.getScreenCTM().inverse();const q=svg.createSVGPoint();q.x=e.clientX;q.y=e.clientY;const r=q.matrixTransform(m);return[r.x,r.y]};
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);const ring='<circle r="40" fill="none" stroke="#fff" stroke-width="12" opacity=".9"/><circle r="40" fill="none" stroke="#1f1a17" stroke-width="3" stroke-dasharray="7 7"/>';
const tick=(x,y)=>G(x,y,1,C(0,0,19,GRN,4)+'<path d="M-9 0 l7 8 12 -15" fill="none" stroke="#fff" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"/>');
HC.act=function(api,tool,kind,o){const{svg,p}=api;const sfx=SW.sfx;
 return new Promise(res=>{const L=mk('',svg),off=[];let tm=null,over=false;
  const on=(t,f)=>{svg.addEventListener(t,f);off.push(()=>svg.removeEventListener(t,f))};
  const end=()=>{off.forEach(f=>f());cancelAnimationFrame(tm)};api.kill=()=>{over=true;end();L.remove()};
  const fin=()=>{if(over)return;over=true;end();sfx('ding');mk(tick(400,60),L);setTimeout(()=>{if(api.dead)return;L.remove();res()},380)};
  let last=0;const loop=f=>{const go=t=>{if(over||api.dead)return;const dt=Math.min(.06,(t-(last||t))/1000);last=t;f(dt,t/1000);tm=requestAnimationFrame(go)};tm=requestAnimationFrame(go)};
  const vib=()=>{try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}};
  const pts=HC.pt(p,o.at||(kind==='temp'?'mouth':o.at));api.t={kind,pts,o};
  /* dụng cụ theo ngón tay */
  const tl=mk('',svg);off.push(()=>tl.remove());let cur=[690,410],down=false,touched=false;const scl=o.big?1.7:1.35;
  const tool0=(ox=26,oy=26,s=scl)=>{tl.innerHTML=`<g transform="translate(${ox} ${oy}) scale(${s})" style="filter:drop-shadow(0 5px 0 rgba(0,0,0,.22))">${I[tool]}</g>`;tl.setAttribute('pointer-events','none');mv()};
  const mv=()=>tl.setAttribute('transform',`translate(${cur[0]} ${cur[1]})`);
  const drag=(move,up)=>{const d=e=>{e.preventDefault();down=true;if(!touched){touched=true;hand&&hand.remove()}cur=pos(svg,e);mv();try{svg.setPointerCapture(e.pointerId)}catch(x){}move&&move(cur,[0,0],e)};
   on('pointerdown',d);on('pointermove',e=>{if(!down&&e.pointerType!=='mouse')return;const q=pos(svg,e),dv=[q[0]-cur[0],q[1]-cur[1]];cur=q;mv();if(down||(e.pointerType==='mouse'&&o.hover))move&&move(cur,dv,e)});const u=()=>{down=false;up&&up(cur)};on('pointerup',u);on('pointercancel',u)};
  let hand=null;const ghost=(q)=>{hand=mk('<text font-size="54">👆</text>',svg);hand.setAttribute('pointer-events','none');hand.innerHTML=`<text font-size="54">👆<animateMotion dur="1.9s" repeatCount="indefinite" path="M690 440 L${q[0]-14} ${q[1]+36} L${q[0]-14} ${q[1]+36}"/></text>`;off.push(()=>hand.remove())};

  const A={
  hold(){const q=pts[0];const rg=mk(ring+`<circle data-p r="40" fill="none" stroke="${GRN}" stroke-width="13" stroke-dasharray="251" stroke-dashoffset="251" transform="rotate(-90)" stroke-linecap="round"/>`,L);rg.setAttribute('transform',`translate(${q})`);const pr=rg.querySelector('[data-p]');tool0(22,18);ghost(q);let v=0,b=0;drag();
   loop(dt=>{const inn=down&&dist(cur,q)<74;v=Math.max(0,Math.min(1,v+(inn?dt/1.25:-dt*.5)));if(inn){b+=dt;if(b>.24){b=0;sfx('tick')}}pr.setAttribute('stroke-dashoffset',251*(1-v));if(v>=1)fin()})},
  temp(){const q=pts[0];const th=mk(`<rect x="22" y="18" width="188" height="86" rx="16" fill="#fff" ${S(4)}/><text data-t x="116" y="80" text-anchor="middle" font-size="52" font-weight="800" font-family="'Baloo 2',sans-serif" fill="#1f1a17">--.-</text>`,L);const tx=th.querySelector('[data-t]');const rg=mk(ring,L);rg.setAttribute('transform',`translate(${q})`);tool0(18,18);ghost(q);let v=0,b=0;drag();
   loop(dt=>{const inn=down&&dist(cur,q)<74;if(inn)v+=dt/2;if(inn){b+=dt;if(b>.16){b=0;sfx('tick')}}const t=35+(o.t-35)*Math.min(1,v);tx.textContent=t.toFixed(1)+'°';tx.setAttribute('fill',t>39?RED:t>37.5?'#e38a00':GRN);if(v>=1){p.temp=o.t;fin()}})},
  /* chà: làm sạch hoặc bôi/trám/đắp */
  rub(){const sp=o.sp;const add=['fill','cream','cast'].includes(sp);let g=[...svg.querySelectorAll(`[data-m="${o.at}"] [data-i]`)],Q;
   if(sp==='fill'){Q=PT.hole();g=[mk(MK.fill(Q[0]),L)]}else if(sp==='cream'){Q=p.k==='cut'?PT.wound(p):PT.burn(p);g=Q.map(q=>mk(MK.creamD(q),L))}else if(sp==='cast'){Q=PT.cast(p);g=CASTX.map(x=>mk(cast(p,x),L))}
   else if(sp==='wax')Q=WAX();else if(o.n){const c=pts[0];Q=o.at==='wound'?PT.wound(p):o.at==='nose'?[[c[0]-16,c[1]+14],[c[0]+10,c[1]+24],[c[0]-2,c[1]+46]]:[[c[0]-12,c[1]-50],[c[0]+10,c[1]],[c[0]-8,c[1]+50]];g=Q.map((q,i)=>mk(MK[o.at==='nose'?'snot':o.at==='wound'?'germ':'spark'](q,i),L))}else Q=pts;
   api.t.pts=Q;if(add)g.forEach(x=>x.setAttribute('opacity',.12));const hp=Q.map(()=>1),R0=sp==='cast'?64:48;const amt=mk('',L);tool0(12,14);ghost(Q[0]);let sd=0,left=Q.length;
   drag((c,d)=>{const m=Math.min(60,Math.hypot(d[0],d[1]));if(m>.5){sd+=m;if(sd>46){sd=0;sfx(sp==='drill'?'hit':'step');if(sp==='brush'||sp==='wash'||sp==='wax'){const b=mk(`<circle r="${5+Math.random()*9}" fill="${sp==='wash'?'#8fdcff':'#fff'}" ${S(2)}/>`,L);b.setAttribute('transform',`translate(${c[0]+(Math.random()-.5)*50} ${c[1]+(Math.random()-.5)*50})`);setTimeout(()=>b.remove(),420)}}}
    Q.forEach((q,i)=>{if(hp[i]<=0||dist(c,q)>R0+20)return;hp[i]-=Math.max(m,2)/(sp==='drill'||sp==='fill'?320:sp==='cast'?150:170);const v=Math.max(0,hp[i]);g[i]&&g[i].setAttribute('opacity',add?1-v*.88:v);if(hp[i]<=0){left--;sfx('pop');vib();if(!add&&g[i])g[i].remove();if(!left)fin()}})})},
  /* soi tìm */
  find(){const x=o.x,tor=tool==='torch',st=tool==='steth';let Q=pts,inner='';const rad=x?92:tor?96:62;
   if(x){if(p.v==='body'){const cam=HC.cam(HC.camOf('find',o));const a=o.at;const bod=`<g transform="${cam}"><g transform="translate(100 88) scale(1.25)">${I.skull(1.05)}</g><g transform="translate(100 176) scale(.92)" fill="none" stroke="#dff6ff" stroke-width="5" stroke-linecap="round"><path d="M0 -40 V50" stroke-width="9"/>${[-24,-10,4,18].map(y=>`<path d="M-4 ${y} C-30 ${y-10} -36 ${y+10} -24 ${y+16} M4 ${y} C30 ${y-10} 36 ${y+10} 24 ${y+16}"/>`).join('')}</g></g>`;const s=(a==='head'?[[118,64]]:a==='chest'?[[82,166],[120,176]]:[[86,196],[106,206],[116,190]]);Q=s.map(([u,v])=>{const[c,k,l]=CAM[HC.camOf('find',o)];return[400+(u-k)*c,250+(v-l)*c]});
      inner=bod+Q.map(q=>a==='tummy'?G(q[0],q[1],.9,P('M-22 14 V-4 Q0 -20 22 -4 V14Z','#ffb8d0',3.4)+C(0,-16,6,RED,2.6)+P('M-22 4 H22','none',3)):G(q[0],q[1],1.1,`<path d="M0 -24 L7 -8 L24 -8 L10 3 L16 20 L0 10 L-16 20 L-10 3 L-24 -8 L-7 -8Z" fill="#ff5a4d" opacity=".9" ${S(3)}/>`)).join('')}
     else{inner=bones(p,p.v==='leg')+(split(p)?G(404,252,1.4,'<path d="M0 -30 L8 -10 L30 -12 L13 3 L20 24 L0 12 L-20 24 L-13 3 L-30 -12 L-8 -10Z" fill="none" stroke="#ff5a4d" stroke-width="5" stroke-linejoin="round"/>'):`<ellipse cx="600" cy="256" rx="60" ry="44" fill="#ff5a4d" opacity=".4"/>`);if(split(p))Q=[[404,254]]}
     mk(`<clipPath id="hcL"><circle cx="-300" cy="0" r="${rad}"/></clipPath><g clip-path="url(#hcL)"><rect width="800" height="500" fill="#17324f"/>${inner}</g>`,L)}
   else if(tor){Q=o.at==='ear'?EARF():pts.slice(0,o.n);mk(`<mask id="hcL"><rect width="800" height="500" fill="#fff"/><circle cx="-300" cy="0" r="${rad}" fill="#000"/></mask><rect width="800" height="500" fill="#0c1220" opacity=".8" mask="url(#hcL)"/>`,L)}
   else if(st){const cn={chest:[[82,166],[120,176],[98,192]],tummy:[[88,196],[114,204]]}[o.at].slice(0,o.n);const[c,k,l]=CAM[HC.camOf('find',o)];Q=cn.map(([u,v])=>[400+(u-k)*c,250+(v-l)*c])}
   else Q=pts.slice(0,o.n);
   api.t.pts=Q;const lens=mk(`<circle r="${rad}" fill="${tor?'none':x?'none':'rgba(143,220,255,.18)'}" stroke="${x?'#dfe6ee':tor?'#ffe58a':'#fff'}" stroke-width="${x?16:8}"/><circle r="${rad+(x?8:4)}" fill="none" ${S(4)}/>${x?`<rect x="-34" y="${-rad-36}" width="68" height="26" rx="8" fill="${TEAL}" ${S(4)}/>`:''}`,L);const cl=svg.querySelector('#hcL circle');lens.setAttribute('pointer-events','none');
   if(!x)tool0(rad*.62,rad*.62,1.1);else tl.innerHTML='';const f=Q.map(()=>0);let left=Q.length,b=0;cur=[690,400];const set=()=>{lens.setAttribute('transform',`translate(${cur[0]} ${cur[1]})`);if(cl){cl.setAttribute('cx',cur[0]);cl.setAttribute('cy',cur[1])}};set();ghost(Q[0]);o.hover=1;
   const wav=mk('',L);let seen=0;drag(()=>{seen=1;set()});const mm=()=>set();on('pointermove',mm);
   loop((dt,t)=>{if(st){b+=dt;const n=Math.min(...Q.map((q,i)=>f[i]>=1?999:dist(cur,q)));const near=n<rad;if(b>(near?.34:.95)&&seen){b=0;sfx('step');wav.innerHTML=`<circle cx="${cur[0]}" cy="${cur[1]}" r="${rad+14}" fill="none" stroke="${near?RED:'#9aa3ad'}" stroke-width="6" opacity=".8"/>`;setTimeout(()=>wav.innerHTML='',150)}}
    Q.forEach((q,i)=>{if(f[i]>=1)return;if(seen&&dist(cur,q)<rad*.62){f[i]+=dt/.75;if(f[i]>=1){left--;sfx('pop');vib();mk(tick(q[0]+26,q[1]-26),L);if(!left)fin()}}})})},
  /* kim chạy: chạm khi vào vùng xanh */
  gauge(){const n=o.n||1,q=pts[0];let i=0,w=o.w||.26;const bar=mk('',L);const X0=150,W=500,Y=446;let c0=.5,lock=0;cur=[q[0],q[1]];tool0(o.sp==='pull'?0:30,o.sp==='pull'?-56:-34,o.big?1.9:1.5);if(o.sp!=='pull')tl.firstChild.setAttribute('transform',`translate(${34} ${-34}) scale(${o.big?-1.9:-1.5} ${o.big?1.9:1.5})`);
   const draw=()=>bar.innerHTML=`<rect x="${X0-12}" y="${Y-26}" width="${W+24}" height="52" rx="26" fill="#fff" ${S(5)}/><rect x="${X0}" y="${Y-14}" width="${W}" height="28" rx="14" fill="#ffb1a8"/><rect x="${X0+W*(c0-w/2)}" y="${Y-14}" width="${W*w}" height="28" fill="#4fd07f" ${S(3)}/><g data-n><path d="M0 -20 L-15 -44 H15Z" fill="${K}"/><path d="M0 -20 V20" ${S(6)}/></g>${[...Array(n)].map((_,j)=>C(X0+W/2-(n-1)*17+j*34,Y+40,10,j<i?GRN:'#fff',3)).join('')}`;
   const nw=()=>{c0=.25+Math.random()*.5;draw()};nw();let x=0,t0=0;api.t.gauge=()=>Math.abs(x-c0)<w*.36;
   loop((dt,t)=>{t0+=dt;x=.5+.5*Math.sin(t0*(2.1+i*.35)*api.fast);const g=bar.querySelector('[data-n]');g&&g.setAttribute('transform',`translate(${X0+W*x} ${Y})`)});
   on('pointerdown',e=>{e.preventDefault();if(lock||over)return;if(Math.abs(x-c0)<w/2+.015){lock=1;i++;sfx(o.sp==='pull'?'boing':'pop');vib();const bad=svg.querySelector('[data-g="bad"]');const k=i/n;tl.animate([{transform:tl.style.transform},{}],1);
      if(o.sp==='pull'&&bad){bad.setAttribute('transform',`translate(${i%2?5:-5} ${-k*(i===n?190:34)}) rotate(${i%2?6:-6} ${q[0]} ${q[1]})`);cur=[q[0],q[1]-k*(i===n?190:34)];mv()}else{cur=[q[0]-8,q[1]+8];mv()}
      draw();setTimeout(()=>{if(over)return;lock=0;if(i>=n)fin();else nw()},420)}else{sfx('no');api.miss&&api.miss(1);bar.animate([{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'none'}],160)}})},
  /* nhỏ thuốc */
  drip(){const q=pts[0],n=o.n||2;let i=0,busy=0,x=q[0],t0=Math.random()*6;const top=70,hole=p.v==='ear'?62:92;const tg=mk(`<ellipse cx="${q[0]}" cy="${q[1]}" rx="${hole}" ry="26" fill="none" stroke="#fff" stroke-width="9"/><ellipse cx="${q[0]}" cy="${q[1]}" rx="${hole}" ry="26" fill="none" ${S(3)} stroke-dasharray="8 7"/>`,L);const ct=mk('',L);const ds=()=>ct.innerHTML=[...Array(n)].map((_,j)=>G(400-(n-1)*20+j*40,470,.9,P('M0 -16 q-14 20 0 25 q14 -5 0 -25Z',j<i?'#5bc0eb':'#fff',3.4))).join('');ds();
   tl.innerHTML=`<g transform="rotate(180) scale(1.5)" style="filter:drop-shadow(0 -4px 0 rgba(0,0,0,.2))">${I[tool]}</g>`;api.t.gauge=()=>Math.abs(x-q[0])<hole*.6;const lid=svg.querySelector('[data-g="lid"]');
   loop((dt,t)=>{if(!busy){t0+=dt*api.fast*(1.25+i*.15);x=400+Math.sin(t0)*280;cur=[x,top];mv()}});
   on('pointerdown',e=>{e.preventDefault();if(busy||over)return;busy=1;const ok=Math.abs(x-q[0])<hole;const d=mk(P('M0 -16 q-14 20 0 25 q14 -5 0 -25Z','#5bc0eb',3.4),L);const x1=x;let y=top+70;sfx('whoosh');const go=()=>{if(over)return;y+=15;d.setAttribute('transform',`translate(${x1} ${y})`);if(y<(ok?q[1]:480))return requestAnimationFrame(go);d.remove();if(ok){i++;sfx('splash');ds();const rd=svg.querySelector('[data-g="red"]');rd&&p.k==='redeye'&&rd.setAttribute('opacity',1-i/n);if(lid){lid.animate([{transform:'none'},{transform:'translateY(440px)'},{transform:'none'}],{duration:300})}}else{sfx('no');api.miss&&api.miss(1)}setTimeout(()=>{busy=0;if(i>=n)fin()},280)};go()})},
  /* nắn xương */
  align(){const low=svg.querySelector('[data-g="low"]'),jn=svg.querySelector('[data-g="join"]');let[dx,dy,r]=HC.OFF,sx=0,sy=0,ok=0;const g=mk('',L);g.innerHTML=`<path d="M560 ${250} h-90 m0 0 l24 -20 m-24 20 l24 20" fill="none" stroke="#fff" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><path d="M560 250 h-90 m0 0 l24 -20 m-24 20 l24 20" fill="none" stroke="${GRN}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;g.setAttribute('transform','translate(-20 -100)');
   dx=70;dy=74;r=-20;const set=()=>low.setAttribute('transform',`translate(${dx} ${dy}) rotate(${r} 390 250)`);set();cur=[600,330];tool0(0,0,1.7);ghost([500,250]);api.t.pts=[[600,330],[530,256]];
   drag((c,d)=>{if(ok)return;dx+=d[0];dy+=d[1];const m=Math.hypot(dx,dy);r=-Math.min(24,m*.2);set();sx+=Math.hypot(d[0],d[1]);if(sx>60){sx=0;sfx('step')}if(m<24){ok=1;low.setAttribute('transform','');jn&&jn.setAttribute('opacity',1);sfx('hit');vib();g.remove();fin()}})},
  /* quấn băng */
  wrap(){const X1=bandX(p),[a,b]=bandY(p);let i=0,side=0;const ar=mk('',L);const guide=()=>{ar.innerHTML=`<path d="M${X1[Math.min(i,X1.length-1)]} ${a-46} V${b+46}" stroke="#fff" stroke-width="12" stroke-dasharray="4 18" stroke-linecap="round"/><path d="M${X1[Math.min(i,X1.length-1)]} ${a-46} V${b+46}" ${S(4)} stroke-dasharray="4 18"/>${G(X1[Math.min(i,X1.length-1)],side>0?a-56:b+56,1,P(side>0?'M0 -16 L18 10 H-18Z':'M0 16 L18 -10 H-18Z',YEL,4))}`};
   api.t.pts=X1.map(x=>[x,0]);api.t.ab=[a-46,b+46];side=1;guide();cur=[X1[0],b+60];tool0(18,14,1.3);ghost([X1[0],a-20]);
   drag(c=>{const s=c[1]<a+14?1:c[1]>b-14?-1:0;if(s&&s===side){side=-side;mk(band(p,X1[i],i),L);i++;sfx('whoosh');vib();if(i>=X1.length){ar.remove();fin()}else guide()}})},
  /* khâu */
  stitch(){tool0(-20,-34,1.2);cur=[STX[0][0]-60,STX[0][1]-60];mv();api.t.pts=STX;let i=0;const D=STX.map(([x,y],j)=>{const g=mk(C(0,0,21,'#fff',4)+T(0,9,j+1,25),L);g.setAttribute('transform',`translate(${x} ${y+(j%2?44:-44)})`);return g});api.t.pts=STX.map(([x,y],j)=>[x,y+(j%2?44:-44)]);ghost(api.t.pts[0]);
   drag(c=>{const q=api.t.pts[i];if(!q)return;const j=api.t.pts.findIndex((z,k)=>k>=i&&dist(z,c)<30);if(j===i){D[i].innerHTML=C(0,0,15,GRN,3.6);const[x,y]=STX[i];mk(P(`M${x} ${y-17} V${y+17}`,'none',5),L);if(i){const z=api.t.pts[i-1];mk(`<path d="M${z} L${q}" stroke="#3567c9" stroke-width="4" stroke-linecap="round" opacity=".8"/>`,L)}i++;sfx('pop');vib();if(i>=STX.length)fin()}})},
  /* gắp ra */
  pick(){const q=pts[0],m=svg.querySelector(`[data-m="${o.at}"]`);let got=0;const rg=mk(ring,L);rg.setAttribute('transform',`translate(${q})`);tool0(20,18);ghost(q);svg.appendChild(m);
   drag(c=>{if(!got&&dist(c,q)<42){got=1;sfx('pop');vib();rg.remove()}if(got){m.setAttribute('transform',`translate(${c[0]-q[0]} ${c[1]-q[1]})`);if(dist(c,q)>170){sfx('boing');m.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'});fin()}}},()=>{if(got&&!over){got=0;m.setAttribute('transform','');sfx('no');L.appendChild(rg)}})},
  place(){const q=pts[0];const rg=mk(ring,L);rg.setAttribute('transform',`translate(${q})`);tool0(0,0,1.7);ghost(q);drag(c=>{if(!over&&dist(c,q)<44){rg.remove();cur=q;mv();sfx('pop');vib();fin()}})},
  tap(){const g=[...svg.querySelectorAll(`[data-m="${o.at}"] [data-i]`)];const Q=pts.map(q=>q.slice()),hit=Q.map(()=>0);let left=Q.length;api.t.pts=Q;cur=[640,400];tool0(20,10,1.4);const B=pts;
   loop((dt,t)=>{g.forEach((x,i)=>{if(hit[i])return;const dx=Math.sin(t*(1.6+i*.2)*api.fast+i*2)*26,dy=Math.cos(t*(1.9+i*.17)*api.fast+i)*18;Q[i]=[B[i][0]+dx,B[i][1]+dy];x.setAttribute('transform',`translate(${dx} ${dy})`)})});
   on('pointerdown',e=>{e.preventDefault();cur=pos(svg,e);mv();const sp=mk([...Array(7)].map((_,k)=>`<circle cx="${cur[0]+Math.cos(k)*(16+k*4)}" cy="${cur[1]+Math.sin(k)*(16+k*4)}" r="6" fill="#8fdcff"/>`).join(''),L);setTimeout(()=>sp.remove(),220);let j=-1,m=46;Q.forEach((q,i)=>{if(!hit[i]&&dist(q,cur)<m){m=dist(q,cur);j=i}});if(j<0){sfx('whoosh');return}hit[j]=1;g[j].remove();left--;sfx('pop');vib();if(!left)fin()})},
  /* bảng đo thị lực: hình mờ rõ dần, chọn từ đúng */
  chart(){const G0=svg.querySelector('[data-g="chart"]');let i=0;tl.innerHTML='';const P1=SW.words().filter(x=>x.img&&!/[*+]/.test(x.img)&&x.w.length<14);const pool=SW.shuffle(P1.length>=8?P1:SW.pool(12,null,{quiet:1}));
   const nx=()=>{if(api.dead||over)return;const a=pool[i],op=SW.shuffle([a,...SW.shuffle(pool.filter(x=>x.w!==a.w)).slice(0,3)]);const url=(PX.src?PX.src(a.img):'');G0.innerHTML=`<image data-b href="${url}" x="455" y="140" width="180" height="180" style="filter:blur(22px)"/>`+T(545,90,`Picture ${i+1} of ${o.n}`,26)+T(545,400,'E F P T O Z',30,'#9aa3ad');const im=G0.querySelector('[data-b]');let bl=22;const t=setInterval(()=>{bl=Math.max(0,bl-.9);im.style.filter=`blur(${bl}px)`;if(!bl||api.dead)clearInterval(t)},260);
    api.t.ans=a.w;SW.say(SW_HOSP.N.see);api.opts(op.map(x=>x.w),a.w,ok=>{clearInterval(t);if(!ok)return;im.style.filter='none';SW.say(a.w);i++;setTimeout(()=>i>=o.n?fin():nx(),900)})};nx()},
  lens(){const G0=svg.querySelector('[data-g="chart"]');tl.innerHTML='';const pool=SW.shuffle(SW.pool(3,null,{quiet:1}));G0.innerHTML=`<g data-b style="filter:blur(16px)">${pool.slice(0,3).map((x,i)=>`<image href="${PX.src(x.img)}" x="${365+i*125}" y="80" width="110" height="110"/>`).join('')}${T(545,280,'E F P T O Z',52)}${T(545,350,'L P E D F C',38)}</g>`;const b=G0.querySelector('[data-b]');const bl=SW.shuffle([0,7,13]);SW.say(SW_HOSP.N.clear);const cols=['#d8f3ff','#ffe0ec','#fff0c2'];let sel=-1;const nm=['Blue glasses','Pink glasses','Yellow glasses'];api.t.ans=nm[bl.indexOf(0)];
   api.lens(nm.map((t,i)=>({t,ic:I.glasses.replace(/#d8f3ff/g,cols[i])})),i=>{sel=i;b.style.filter=`blur(${bl[i]}px)`;sfx('tap')},()=>{if(sel<0)return;if(bl[sel]===0){fin()}else{sfx('no');api.miss&&api.miss(2);SW.toast('Hmm, that is not clear. Try the other glasses!')}})}};
  (A[kind]||A.hold)();if(!A[kind])console.warn('act',kind)})};
})();
