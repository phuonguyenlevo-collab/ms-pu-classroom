/* PRINCESS CASTLE 2D – demo hình 6 map + bản đồ + 2 cửa hàng. Vẽ bằng GA (gallery-kit.js) + GZ (avatar.js). Chỉ là hình, chưa có lối chơi. */
const {K,S,R,P,C,E,T,G,A,sh,hi,grad,glow,rng}=GA;const W=1200,H=700;
const put=(id,s)=>document.getElementById(id).innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="1200" height="700">${s}</svg>`;
const bg=(a,b)=>{const[g,u]=grad(a,b);return g+`<rect width="${W}" height="${H}" fill="${u}"/>`};
const many=(n,f)=>[...Array(n)].map((_,i)=>f(i)).join('');
const EM=(x,y,e,s)=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" font-family="Noto Color Emoji">${e}</text>`;

/* ---------- NHÂN VẬT ---------- */
const HERO={hair:'pig',hairC:'#1f1a17',top:'tee',topC:'#e8453c',top2:'#fff',bottom:'shorts',pantsC:'#3d5a98',shoe:'#ffd23f',face:'grin',acc:[]};
const PRI={hair:'long',hairC:'#c98a4a',hat:'crown',hatC:'#ffd23f',top:'tee',topC:'#ff8fb3',top2:'#fff',bottom:'dress',pantsC:'#ff8fb3',shoe:'#fff',face:'ok',acc:['necklace']};
const leg=(d,sk,sx,sy,r,shoe)=>`<path d="${d}" fill="none" stroke="${K}" stroke-width="25" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${sk}" stroke-width="18" stroke-linecap="round"/><g transform="translate(${sx} ${sy}) rotate(${r})">${P('M-13 -6 H12 Q24 2 18 9 H-14 Q-20 2 -13 -6Z',shoe,3.6)}</g>`;
const LEGS={run:o=>leg('M86 232 Q74 246 52 246',o.skin,42,244,70,o.shoe)+leg('M114 232 Q136 240 134 258',o.skin,138,268,-14,o.shoe),
 jump:o=>leg('M86 232 Q66 240 66 256',o.skin,64,266,28,o.shoe)+leg('M114 232 Q140 230 146 246',o.skin,152,256,-24,o.shoe)};
const hero=(x,y,h,m,opt={},o={})=>{const c=Object.assign({},GZ.DEF,HERO,o);let s=GA.fig(c,x,y,h,Object.assign({noshadow:m==='jump'},opt));
 if(m&&LEGS[m]){let n=0;s=s.replace(/<path d="M76 222 V262 H96[^>]*\/>/,()=>LEGS[m](c)).replace(/<path d="M70 262 H98[^>]*\/>/,'')}return s};
/* vũ khí: gốc = tay cầm, mũi hướng lên */
const sword=(x,y,r,k=1,c='#dfe9f5',h='#8a5a32',fire)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${fire?P('M-16 -14 C-34 -50 -14 -62 -18 -92 C-4 -80 -6 -98 0 -118 C8 -98 6 -84 18 -92 C14 -62 34 -50 16 -14Z','#ff8a2b',3):''}${P('M-8 -12 V-78 L0 -96 L8 -78 V-12Z',c,3.6)}${P('M0 -16 V-76',undefined,2,'opacity=".4"')}${R(-20,-14,40,9,'#ffd23f',4,3.6)}${R(-5,-6,10,24,h,4,3.4)}${C(0,21,6,'#ffd23f',3.2)}</g>`;
const shield=(x,y,k,c='#3567c9')=>G(x,y,k,P('M-34 -38 Q0 -50 34 -38 V0 Q30 34 0 48 Q-30 34 -34 0Z',c)+P('M-22 -28 Q0 -36 22 -28 V-2 Q20 22 0 33 Q-20 22 -22 -2Z','#ffd23f',3)+P('M0 -18 l5 11 12 1 -9 8 3 12 -11 -7 -11 7 3 -12 -9 -8 12 -1Z','#fff',2.4));
const cape=c=>P('M66 146 Q34 200 22 240 Q50 236 62 246 Q100 236 138 246 Q150 236 178 240 Q166 200 134 146Z',c,3.6);

/* ---------- VẬT PHẨM ---------- */
const coin=(x,y,r=17)=>C(x,y,r,'#ffc928',3.6)+C(x,y,r*.62,'#ffe58a',2.4)+hi(`M${x-r*.2} ${y-r*.3} V${y+r*.3}`,3,.9);
const coins=(l,r)=>l.map(p=>coin(p[0],p[1],r)).join('');
const key=(x,y,k=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${glow(0,10,60,'#fff3a0',.8)}${P('M-6 6 H6 V20 H18 V30 H6 V38 H18 V48 H-6Z','#ffc928',3.6)}${C(0,-8,18,'#ffc928',3.6)}${C(0,-8,7,'#fff',3)}</g>`;
const heart=(x,y,k,on=1)=>G(x,y,k,P('M0 14 C-26 -4 -16 -22 -4 -14 Q0 -10 0 -8 Q0 -10 4 -14 C16 -22 26 -4 0 14Z',on?'#ff4d6a':'#e9e2d8',3.6)+(on?hi('M-10 -8 q2 -5 5 -3',2.6,.9):''));
const chest=(x,y,k=1,open)=>G(x,y,k,E(0,2,62,8,'rgba(0,0,0,.2)',0)+(open?P('M-50 -46 Q-54 -86 0 -90 Q54 -86 50 -46Z','#7a4526')+E(0,-44,46,12,'#ffc928',3)+coins([[-24,-50],[0,-56],[24,-50]],12):P('M-52 -42 Q-52 -80 0 -80 Q52 -80 52 -42Z','#b8692f'))+R(-52,-44,104,44,'#b8692f',6)+P('M-34 -42 V0 M34 -42 V0',undefined,8)+`<path d="M-34 -42 V0 M34 -42 V0" stroke="#ffc928" stroke-width="3"/>`+R(-12,-50,24,24,'#ffc928',5,3.4)+C(0,-40,4,K,0));
const sign=(x,y,k,t,c='#e0a35c')=>G(x,y,k,R(-6,-50,12,50,'#8a5a32',3)+R(-60,-98,120,52,c,8)+T(0,-63,t,28));

/* ---------- NỀN ĐẤT ---------- */
function ground(x,y,w,h,top,dirt,o={}){const r=rng(Math.round(x*7+w+3)),n=Math.max(1,Math.round(w/46)),st=w/n;let s=P(`M${x} ${y+8} H${x+w} V${y+h-(o.fl?26:0)} ${o.fl?`Q${x+w-6} ${y+h} ${x+w-34} ${y+h} H${x+34} Q${x+6} ${y+h} ${x} ${y+h-26}`:`H${x}`}Z`,dirt);
 s+=many(Math.round(w*Math.max(0,h-50)/9000),()=>E(x+24+r()*(w-48),y+46+r()*(h-66),7+r()*8,5+r()*4,'rgba(0,0,0,.13)',0));
 let d=`M${x-6} ${y+10} Q${x-6} ${y-6} ${x+10} ${y-6} H${x+w-10} Q${x+w+6} ${y-6} ${x+w+6} ${y+10} V${y+18}`;for(let i=n;i>0;i--)d+=` Q${x+(i-.5)*st} ${y+(i%2?44:32)} ${x+(i-1)*st-(i===1?6:0)} ${y+18}`;
 return s+P(d+'Z',top)+hi(`M${x+12} ${y+3} H${x+w-14}`,5,.45)}
/* gạch đá: so le ngang, màu trơn */
function stone(x,y,w,h,c,top){let s=R(x,y,w,h,c,6);for(let j=1;j*40<h;j++)s+=P(`M${x} ${y+j*40} H${x+w}`,undefined,2.6,'opacity=".3"');for(let j=0;j*40<h;j++)for(let i=0;i*90+(j%2?45:90)<w;i++)s+=P(`M${x+i*90+(j%2?45:90)} ${y+j*40} v${Math.min(40,h-j*40)}`,undefined,2.6,'opacity=".3"');return s+R(x-6,y-8,w+12,18,top,7)}
const hills=(y,a,c,sw=3.6,k=1)=>{let d=`M-20 ${H}V${y}`;for(let i=0;i<5;i++)d+=` Q${-20+(i+.5)*250*k} ${y-(i%2?a*.55:a)} ${-20+(i+1)*250*k} ${y}`;return P(d+` V${H}Z`,c,sw)};
/* bụi nhảy */
const jumpLine=(d,c='#fff')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 18" opacity=".95"/>`;

/* ---------- HUD: tim · tiền | tên map | thanh thử thách ---------- */
function hud(n,name,steps,cur,money){let s=R(24,20,250,58,'#fff',29,4.5)+many(3,i=>heart(58+i*36,50,1.05,i<3));s+=P('M168 32 V66',undefined,2.4,'opacity=".25"')+coin(194,49,16)+T(218,59,money,28,K,'start');
 const L=`LEVEL ${n}`,w=70+(L.length+name.length)*16.5;s+=R(600-w/2,20,w,58,'#fff',29,4.5)+`<text x="600" y="60" font-size="29" font-weight="800" text-anchor="middle" font-family="'Baloo 2'"><tspan fill="#e8453c">${L}</tspan><tspan fill="${K}"> · ${name}</tspan></text>`;
 const q=steps.length,x0=1176-q*50-18;s+=R(x0,20,q*50+18,58,'#fff',29,4.5)+steps.map((e,i)=>{const x=x0+34+i*50;return C(x,49,20,i<cur?'#3fb68b':i===cur?'#ffd23f':'#eee7dc',3.4)+(i<cur?P(`M${x-9} 49 l6 7 12 -14`,undefined,0).replace('/>',' stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'):`<g opacity="${i===cur?1:.55}">${EM(x,58,e,23)}</g>`)}).join('');return s}
/* khung lời nói, tail = [x,y] đầu nhọn */
function say(cx,y,lines,tail,o={}){lines=[].concat(lines);const fs=o.fs||27,w=o.w||Math.max(...lines.map(l=>l.length))*fs*.53+44,h=lines.length*fs*1.2+24,x=cx-w/2,below=tail[1]>y+h;if(tail[0]<x&&tail[1]>y&&tail[1]<y+h){const m=y+h/2;return R(x,y,w,h,o.c||'#fff',20,4)+P(`M${x} ${m-13} L${tail[0]} ${tail[1]} L${x} ${m+13}`,o.c||'#fff',4)+`<path d="M${x+3} ${m-12} V${m+12}" stroke="${o.c||'#fff'}" stroke-width="7"/>`+lines.map((l,i)=>T(cx,y+fs+9+i*fs*1.2,l,fs)).join('')}const bx=Math.max(x+34,Math.min(x+w-34,tail[0])),by=below?y+h:y;
 return R(x,y,w,h,o.c||'#fff',20,4)+P(`M${bx-14} ${by} L${tail[0]} ${tail[1]} L${bx+14} ${by}`,o.c||'#fff',4)+`<path d="M${bx-14} ${by+(below?-3:3)} H${bx+14}" stroke="${o.c||'#fff'}" stroke-width="7"/>`+lines.map((l,i)=>T(cx,y+fs+9+i*fs*1.2,l,fs)).join('')}
/* thẻ nhiệm vụ góc trái dưới */
const task=(x,y,w,t1,t2)=>R(x,y,w,82,'#fff8e4',18,4.5)+T(x+20,y+34,t1,23,'#e8453c','start')+T(x+20,y+64,t2,23,K,'start');

/* ---------- QUÁI VẬT ---------- */
const M={};
const eye=(x,y,r,dx=0,dy=0)=>C(x,y,r,'#fff',3.2)+C(x+dx,y+dy,r*.45,K,0);
M.snail=(x,y,k,flip)=>G(x,y,k,E(0,2,70,8,'rgba(0,0,0,.2)',0)+P('M-66 0 C-70 -20 -40 -24 -20 -22 H20 C36 -26 34 -60 50 -62 C74 -62 74 -30 62 -14 Q54 0 40 0Z','#ffd98a')+C(-12,-42,36,'#b48cf2')+P('M-12 -42 m0 0 a9 9 0 0 1 14 8 a18 18 0 0 1 -34 -4 a26 26 0 0 1 48 -8',undefined,4)+P('M48 -60 L42 -84 M62 -58 L68 -82',undefined,4)+eye(42,-88,9,3,1)+eye(69,-86,9,3,1)+P('M52 -34 q8 6 16 -2',undefined,3.2)+P('M34 -96 l12 4 M78 -92 l-12 4',undefined,3.4),0,flip);
M.crab=(x,y,k)=>G(x,y,k,E(0,2,70,8,'rgba(0,0,0,.2)',0)+P('M-40 -16 L-62 0 M-34 -10 L-48 4 M40 -16 L62 0 M34 -10 L48 4',undefined,7)+P('M-46 -34 Q-74 -44 -72 -66 M46 -34 Q74 -44 72 -66',undefined,7)+[-1,1].map(s=>`<g transform="translate(${72*s} -78) scale(${s} 1)">${P('M-6 14 C-30 4 -24 -26 -4 -28 L0 -10 L12 -26 C30 -14 22 12 -6 14Z','#ff6b4a')}</g>`).join('')+P('M-54 -28 C-54 -62 54 -62 54 -28 C54 -4 -54 -4 -54 -28Z','#ff6b4a')+P('M-16 -52 V-68 M16 -52 V-68',undefined,4)+eye(-16,-74,11,-3,2)+eye(16,-74,11,-3,2)+P('M-12 -24 q12 -9 24 0',undefined,3.6)+C(-34,-28,6,'#ffb199',0)+C(34,-28,6,'#ffb199',0));
M.bat=(x,y,k,r=0)=>G(x,y,k,P('M-16 -2 C-34 -36 -66 -32 -84 -14 Q-68 -12 -64 4 Q-50 -4 -42 12 Q-30 2 -16 12Z M16 -2 C34 -36 66 -32 84 -14 Q68 -12 64 4 Q50 -4 42 12 Q30 2 16 12Z','#7a58c9')+P('M-22 -16 L-20 -44 L-6 -26 H6 L20 -44 L22 -16 C28 18 16 28 0 28 C-16 28 -28 18 -22 -16Z','#8f6ee0')+eye(-9,-6,8,2,1)+eye(9,-6,8,2,1)+P('M-10 10 H10',undefined,3.2)+P('M-7 10 l3 8 3 -8Z M1 10 l3 8 3 -8Z','#fff',2.2),r);
M.scorpion=(x,y,k,flip)=>G(x,y,k,E(0,2,80,8,'rgba(0,0,0,.2)',0)+P('M-44 -26 C-92 -30 -96 -92 -54 -100','none',21)+`<path d="M-44 -26 C-92 -30 -96 -92 -54 -100" fill="none" stroke="#e0662f" stroke-width="13" stroke-linecap="round"/>`+P('M-56 -114 C-40 -116 -26 -104 -24 -86 C-36 -92 -50 -86 -58 -92Z','#ffd23f')+P('M-30 -8 L-42 2 M-10 -8 L-14 3 M12 -8 L10 3 M30 -10 L36 2',undefined,7)+E(0,-26,52,22,'#e0662f')+P('M-20 -46 Q-12 -26 -20 -6 M4 -48 Q12 -26 4 -4',undefined,3,'opacity=".45"')+P('M44 -30 Q66 -30 70 -46 M40 -18 Q70 -10 84 -22',undefined,7)+P('M66 -42 C54 -62 72 -76 82 -72 L78 -58 L92 -62 C96 -46 84 -36 66 -42Z','#e0662f')+eye(26,-40,10,3,1)+eye(44,-38,9,3,1)+P('M28 -22 q8 -5 16 0',undefined,3),0,flip);
M.penguin=(x,y,k,flip,ex='')=>G(x,y,k,E(0,2,34,7,'rgba(0,0,0,.16)',0)+P('M-22 0 h16 l-4 -10 h-10Z M22 0 h-16 l4 -10 h10Z','#ffb02e',3.2)+P('M-30 -40 L-46 -16 L-28 -18Z M30 -40 L46 -16 L28 -18Z','#33415f',3.4)+P('M-32 -40 C-34 -92 34 -92 32 -40 C34 -2 -34 -2 -32 -40Z','#33415f')+P('M-20 -36 C-26 -76 -2 -72 0 -62 C2 -72 26 -76 20 -36 C18 -6 -18 -6 -20 -36Z','#fff',0)+C(-9,-56,4,K,0)+C(9,-56,4,K,0)+P('M-7 -48 H7 L0 -39Z','#ffb02e',2.6)+E(-16,-46,5,3.4,'#ff9e9e',0)+E(16,-46,5,3.4,'#ff9e9e',0)+ex,0,flip);
M.owl=(x,y,k)=>G(x,y,k,P('M-40 -80 L-44 -116 L-18 -98 H18 L44 -116 L40 -80 C54 -20 34 0 0 0 C-34 0 -54 -20 -40 -80Z','#a8744a')+P('M-24 -42 C-28 -8 28 -8 24 -42Z','#f2d3a6',0)+P('M-12 -34 q6 7 12 0 q6 7 12 0 M-6 -22 q6 7 12 0',undefined,2.6,'opacity=".5"')+P('M-42 -58 C-60 -30 -48 -10 -34 -8 Z M42 -58 C60 -30 48 -10 34 -8Z','#8a5a32',3.6)+C(-18,-74,19,'#fff3cf',3.6)+C(18,-74,19,'#fff3cf',3.6)+C(-16,-74,8,K,0)+C(16,-74,8,K,0)+C(-13,-77,2.6,'#fff',0)+C(19,-77,2.6,'#fff',0)+P('M-7 -64 H7 L0 -52Z','#ffb02e',3)+P('M-34 -112 L0 -130 L34 -112 L0 -98Z',K,3)+P('M22 -112 V-92',undefined,3)+C(22,-90,4,'#ffd23f',2)+P('M-14 0 v8 M-6 0 v8 M8 0 v8 M16 0 v8',undefined,5));
M.dragon=(x,y,k)=>G(x,y,k,E(10,4,190,16,'rgba(0,0,0,.3)',0)
 +P('M120 -40 C210 -10 250 -70 214 -120 C236 -110 246 -126 240 -146 C222 -150 206 -140 206 -122 C216 -90 180 -70 120 -90Z','#4fae6b')
 +P('M70 -170 C96 -270 170 -300 236 -286 Q206 -262 214 -230 Q184 -232 182 -198 Q152 -206 140 -170 Q112 -176 96 -140Z','#ff9b54')+P('M72 -168 C110 -230 170 -270 236 -286 M96 -200 L182 -198 M120 -232 L214 -230',undefined,4)
 +P('M-30 -170 C-10 -220 60 -220 100 -170 C160 -110 160 -10 90 0 H-30 C-80 -10 -70 -110 -30 -170Z','#5cc47c')+P('M-34 -150 C-10 -170 20 -150 26 -110 C32 -60 20 -10 0 0 H-30 C-74 -10 -66 -100 -34 -150Z','#ffe9a8',3.4)+P('M-52 -110 Q-14 -96 26 -108 M-60 -76 Q-14 -60 30 -72 M-60 -42 Q-14 -26 26 -38',undefined,3,'opacity=".5"')
 +P('M60 -40 C110 -50 118 0 96 4 H46 C36 -4 40 -30 60 -40Z','#5cc47c')+P('M52 4 l4 -12 6 12 M70 4 l4 -12 6 12',undefined,3)+P('M-54 4 C-66 -20 -36 -30 -20 -18 C-8 -8 -12 4 -16 4Z','#5cc47c')
 +P('M-24 -120 C-60 -120 -84 -104 -86 -92 M-14 -100 C-40 -96 -60 -84 -66 -74','none',22)+`<path d="M-24 -120 C-60 -120 -84 -104 -86 -92 M-14 -100 C-40 -96 -60 -84 -66 -74" fill="none" stroke="#5cc47c" stroke-width="14" stroke-linecap="round"/>`
 +[[ -4,-268,-20],[26,-258,0],[50,-238,20],[72,-208,34]].map(([a,b,r])=>`<g transform="translate(${a} ${b}) rotate(${r})">${P('M-13 8 L0 -22 L13 8Z','#ff9b54',3.4)}</g>`).join('')
 +P('M-46 -262 C-20 -290 50 -270 60 -210 C70 -170 40 -140 -10 -146 C-40 -142 -80 -146 -120 -152 C-152 -156 -156 -196 -132 -208 C-104 -212 -84 -222 -70 -236 Q-60 -250 -46 -262Z','#5cc47c')
 +P('M-10 -262 C-8 -296 14 -314 34 -316 C24 -300 24 -276 18 -260Z M-42 -264 C-48 -290 -36 -310 -20 -318 C-24 -300 -18 -280 -18 -266Z','#fff3d6',3.6)
 +E(-38,-222,17,20,'#fff',3.6)+E(-43,-219,7,10,K,0)+C(-45,-223,2.8,'#fff',0)+P('M-64 -250 L-22 -240',undefined,6)+E(-134,-190,5,4,K,0)+E(-120,-194,4,3.4,K,0)
 +P('M-146 -170 C-110 -166 -70 -168 -44 -184',undefined,4)+P('M-132 -169 l5 15 8 -14Z M-104 -168 l5 14 8 -14Z','#fff',2.8)+E(-24,-188,13,8,'#ff9e9e',0)+hi('M0 -256 Q36 -244 44 -212',6,.4));
M.yeti=(x,y,k)=>G(x,y,k,E(0,2,90,10,'rgba(0,0,0,.16)',0)+P('M-60 -120 C-104 -110 -112 -60 -96 -40 L-72 -56Z M60 -120 C104 -110 112 -60 96 -40 L72 -56Z','#dff1ff')+P('M-74 0 L-78 -26 L-86 -34 L-76 -60 L-84 -78 L-70 -108 L-74 -128 L-52 -150 L-46 -168 L-20 -166 L0 -180 L20 -166 L46 -168 L52 -150 L74 -128 L70 -108 L84 -78 L76 -60 L86 -34 L78 -26 L74 0 L20 0 L0 -14 L-20 0Z','#eef8ff')+P('M-44 -120 C-44 -152 44 -152 44 -120 C44 -84 -44 -84 -44 -120Z','#9fd2f5')+E(-16,-122,5,7,K,0)+E(16,-122,5,7,K,0)+P('M-28 -134 L-10 -142 M28 -134 L10 -142',undefined,3.4)+P('M-12 -100 q12 -10 24 0',undefined,3.6)+E(-30,-108,8,5,'#ff9e9e',0)+E(30,-108,8,5,'#ff9e9e',0)+P('M-30 -60 q6 10 12 0 M4 -46 q6 10 12 0 M28 -66 q6 10 12 0 M-20 -24 q6 10 12 0',undefined,3,'opacity=".3"')+P('M-104 -96 q-10 8 0 16 M104 -96 q10 8 0 16 M-118 -100 q-12 12 0 24 M118 -100 q12 12 0 24',undefined,3.4,'opacity=".6"'));
M.flower=(x,y,k)=>G(x,y,k,P('M0 0 C-10 -30 10 -50 0 -80','none',14)+`<path d="M0 0 C-10 -30 10 -50 0 -80" fill="none" stroke="#3fae6b" stroke-width="7" stroke-linecap="round"/>`+P('M0 -8 C-30 -34 -46 -18 -48 -4 C-30 4 -14 4 0 -8 C30 -34 46 -18 48 -4 C30 4 14 4 0 -8Z','#4cc27a')+many(8,i=>`<ellipse cx="0" cy="-34" rx="14" ry="18" transform="translate(0 -108) rotate(${i*45})" fill="#ff7d9c" ${S(3.2)}/>`)+C(0,-108,30,'#ffd23f')+eye(-11,-114,8,-2,1)+eye(11,-114,8,-2,1)+P('M-22 -130 L-6 -122 M22 -130 L6 -122',undefined,3.4)+P('M-14 -98 Q0 -86 14 -98Z','#fff',3));

/* ---------- CẢNH NHỎ ---------- */
function castle(x,y,k,o={}){const w=o.w||'#ffb3cf',r=o.r||'#b48cf2',d=o.d||'#ff8fb3';const tw=(a,b,ww,hh)=>R(a-ww/2,b-hh,ww,hh,w,2)+P(`M${a-ww/2-10} ${b-hh} L${a} ${b-hh-ww*1.25} L${a+ww/2+10} ${b-hh}Z`,r)+P(`M${a} ${b-hh-ww*1.25} v-22 l18 7 -18 7`,'#ffd23f',3)+P(`M${a-8} ${b-hh+46} v-14 a8 8 0 0 1 16 0 v14Z`,o.l||'#7a4a9a',3);
 return G(x,y,k,tw(0,-90,56,120)+tw(-92,0,50,150)+tw(92,0,50,150)+R(-70,-108,140,108,d,2)+many(5,i=>R(-70+i*30,-122,20,18,d,2))+P('M-24 0 V-34 a24 24 0 0 1 48 0 V0Z','#7a4526')+P('M0 0 V-56',undefined,3)+P('M-46 -62 v-12 a7 7 0 0 1 14 0 v12Z M32 -62 v-12 a7 7 0 0 1 14 0 v12Z',o.l||'#7a4a9a',3))}
const palm=(x,y,k,flip)=>G(x,y,k,P('M-10 0 C-16 -60 -4 -120 18 -160 L32 -152 C14 -110 8 -60 14 0Z','#c98a4a')+P('M-12 -30 h24 M-12 -60 h20 M-6 -90 h20 M2 -118 h20',undefined,3,'opacity=".45"')+['M24 -156 C-20 -200 -70 -176 -84 -136 C-50 -152 -20 -150 24 -156Z','M24 -156 C70 -204 120 -176 130 -134 C96 -152 64 -152 24 -156Z','M24 -156 C-4 -220 -44 -236 -76 -222 C-40 -206 -14 -180 24 -156Z','M24 -156 C40 -222 84 -240 114 -224 C82 -208 56 -182 24 -156Z'].map((d,i)=>P(d,i%2?'#4cc27a':'#3fae6b')).join('')+C(14,-146,10,'#8a5a32',3.4)+C(34,-146,10,'#8a5a32',3.4),0,flip);
const cactus=(x,y,k)=>G(x,y,k,E(0,2,40,7,'rgba(0,0,0,.18)',0)+P('M-16 0 V-110 a16 16 0 0 1 32 0 V-64 H32 V-84 a11 11 0 0 1 22 0 V-56 a16 16 0 0 1 -16 16 H16 V0Z M-16 -36 H-34 a16 16 0 0 1 -16 -16 V-72 a11 11 0 0 1 22 0 V-58 H-16Z','#5bb974')+P('M-5 -100 V-10 M6 -100 V-10',undefined,2.6,'opacity=".4"')+C(0,-126,8,'#ff7d9c',3));
const snowPine=(x,y,k,c='#5aa58c')=>G(x,y,k,R(-9,-26,18,26,'#8a5a32',3)+P('M0 -190 L44 -122 H28 L60 -70 H36 L74 -22 H-74 L-36 -70 H-60 L-28 -122 H-44Z',c)+P('M0 -190 L24 -153 Q12 -142 4 -152 Q-8 -140 -24 -153Z M-28 -122 Q-14 -106 0 -118 Q14 -106 28 -122 L42 -100 Q20 -92 4 -102 Q-20 -88 -42 -100Z M-36 -70 Q-16 -52 0 -66 Q18 -52 36 -70 L54 -46 Q26 -34 0 -48 Q-28 -34 -54 -46Z','#fff',0)+P('M0 -190 L44 -122 H28 L60 -70 H36 L74 -22 H-74 L-36 -70 H-60 L-28 -122 H-44Z'));
const torch=(x,y,k)=>G(x,y,k,glow(0,-40,90,'#ffb347',.75)+P('M-9 -16 H9 L5 26 H-5Z','#8a5a32')+P('M0 -72 C20 -46 20 -18 0 -16 C-20 -18 -20 -46 0 -72Z','#ff8a2b')+P('M0 -48 C9 -36 9 -22 0 -20 C-9 -22 -9 -36 0 -48Z','#ffe27a',0));
const nightTree=(x,y,k,c,c2)=>G(x,y,k,P('M-26 0 C-18 -40 -16 -110 -26 -190 L26 -190 C18 -110 22 -40 34 0 Q0 -14 -26 0Z',c)+P('M-14 -118 L-70 -160 L-60 -168 L-10 -142 M14 -104 L66 -136 L74 -126 L18 -86',c)+E(0,-86,11,16,K,0)+P('M-120 -170 C-160 -230 -90 -290 -50 -260 C-30 -320 50 -310 60 -262 C110 -286 160 -226 116 -176 C90 -140 40 -170 0 -156 C-40 -140 -90 -140 -120 -170Z',c2));
const glowShroom=(x,y,k,c)=>G(x,y,k,glow(0,-26,60,c,.6)+P('M-8 0 C-6 -14 -8 -20 -10 -26 H10 C8 -20 6 -14 8 0Z','#fff3d6',3.4)+P('M-30 -24 C-28 -58 28 -58 30 -24Z',c,3.6)+C(-10,-36,4,'#fff',0)+C(10,-40,5,'#fff',0));
const block=(x,y,t,c,s=64)=>R(x-s/2,y-s/2,s,s,c,12,4.5)+hi(`M${x-s*.3} ${y-s*.3} H${x+s*.12}`,5,.7)+T(x,y+s*.24,t,s*.72,K);
const TX=(x,y,t,sz,f,o)=>T(x,y,t,sz,f,'middle',`stroke="${K}" stroke-width="${o||9}" paint-order="stroke" stroke-linejoin="round"`);

/* ================= LEVEL 1 · FLOWER MEADOW ================= */
put('L1',bg('#7fd0ff','#e2f6ff')+A.sun(1010,170,46)+A.cloud(250,170,.95)+A.cloud(760,140,.7)+A.cloud(1130,280,.6)
 +hills(470,150,'#bfeaa0')+castle(905,408,.62)+hills(545,110,'#9adf86',3.6,1.18)+A.tree(70,592,1.15)+A.tree(1140,592,.95)+[[180,'#ff8fb3'],[232,'#ffd23f'],[1010,'#ff8fb3'],[1060,'#fff']].map(([x,c])=>A.flower(x,592,1.1,c)).join('')
 +ground(-10,590,330,130,'#5fcf72','#c98a55')+ground(500,590,720,130,'#5fcf72','#c98a55')
 +G(410,700,1.25,P('M-18 0 C-14 -30 -16 -50 -20 -70 H20 C16 -50 14 -30 18 0Z','#fff3d6')+P('M-66 -66 C-64 -128 64 -128 66 -66 Q0 -50 -66 -66Z','#ff5d5d')+C(-30,-90,10,'#fff',3)+C(8,-104,12,'#fff',3)+C(40,-84,8,'#fff',3)+C(-8,-34,3.6,K,0)+C(10,-34,3.6,K,0)+P('M-5 -26 q6 5 12 0',undefined,2.8))
 +jumpLine('M250 540 Q300 380 408 540 Q440 400 478 370')
 +block(420,250,'A','#ffd23f')+block(500,250,'P','#ffd23f')+block(580,232,'P','#ffe58a')+block(660,250,'?','#fff')+block(740,250,'?','#fff')
 +P('M546 292 l-14 14 M614 292 l14 14 M580 284 v12',undefined,5)
 +hero(560,470,165,'jump',{l:'low',r:'up',rot:6})
 +ground(800,440,170,58,'#5fcf72','#c98a55',{fl:1})+key(885,370,1.05,18)+coins([[640,540],[690,540],[740,540]],17)+M.snail(1085,588,.95,1)
 +M.flower(620,588,0)+hud(1,'FLOWER MEADOW',['🔤','🐌','🎯','🗝️','🎤'],0,12)
 +task(20,604,276,'SPELL IT!','Hit: a _ _ _ _')+G(250,648,.62,P('M0 -26 C-44 -46 -52 30 -16 38 Q0 32 16 38 C52 30 44 -46 0 -26Z','#ff4d4d')+P('M0 -26 Q0 -44 10 -50',undefined,5)+P('M4 -34 Q22 -54 36 -40 Q20 -28 4 -34Z','#5fcf72',3))
);

/* ================= LEVEL 2 · PIRATE BEACH ================= */
const buoy=(x,y,c)=>E(x,y+16,70,13,'rgba(255,255,255,.6)',0)+P(`M${x-64} ${y} V${y+14} Q${x} ${y+38} ${x+64} ${y+14} V${y}Z`,c)+E(x,y,64,17,c)+E(x,y,44,9,'rgba(255,255,255,.4)',0);
put('L2',bg('#6fd6f5','#fff0c9')+A.sun(220,200,48)+A.cloud(480,170,.8)+A.cloud(1080,170,.7)
 +P('M-10 420 H1210 V710 H-10Z','#37b5dc')+many(9,i=>`<path d="M${40+i*140} ${452+(i%3)*24} q18 -12 36 0 q18 12 36 0" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity=".6"/>`)
 +G(860,440,1.05,P('M-110 -30 H120 Q104 26 70 34 H-74 Q-104 20 -110 -30Z','#a8643a')+P('M-100 -10 H112 M-92 10 H100',undefined,3,'opacity=".4"')+R(-110,-42,232,14,'#d99a50',5)+R(0,-214,10,174,'#8a5a32',3)+P('M12 -196 Q86 -160 80 -72 H12 Q34 -130 12 -196Z','#fff6e4')+P('M-4 -196 Q-66 -150 -74 -72 H-4 Q-24 -130 -4 -196Z','#ff6b5a')+P('M5 -214 V-250 H52 L40 -236 L52 -222 H5Z',K,3)+C(24,-238,6,'#fff',0)+many(3,i=>C(-60+i*56,-2,9,'#ffd23f',3.4)))
 +P('M-10 505 Q120 480 260 520 Q310 560 330 710 H-10Z','#ffe09a')+P('M-10 540 Q110 520 220 556',undefined,3,'opacity=".18"')
 +palm(90,540,1.35)+P('M960 710 Q980 560 1080 536 Q1150 520 1210 530 V710Z','#ffe09a')+palm(1150,560,1.2,1)+chest(1080,622,1.05)
 +buoy(400,600,'#ff5d5d')+buoy(560,540,'#ffd23f')+buoy(730,600,'#5fcf72')+buoy(890,545,'#b48cf2')
 +jumpLine('M400 566 Q470 330 548 420')+hero(500,480,165,'jump',{l:'up',r:'up',rot:8})
 +coins([[560,470],[730,520],[690,500],[770,500],[890,475]],17)
 +G(300,340,1,R(-6,0,12,190,'#8a5a32',3))+A.parrot(304,284,1.0)+say(430,150,['Jump on the','yellow one!'],[334,248])
 +M.crab(212,642,.78)
 +hud(2,'PIRATE BEACH',['👂','🦀','🧮','💰','🗝️'],0,28)+task(24,604,0,'','').replace(/.*/,''));

/* ================= LEVEL 3 · DARK FOREST ================= */
const plank=(x,y,t,r=0,on=1)=>`<g transform="translate(${x} ${y}) rotate(${r})">${R(-62,-20,124,40,on?'#d99a50':'#f2c078',7)}${P('M-52 -9 H-36 M34 10 H52',undefined,2.4,'opacity=".45"')}${T(0,10,t,28)}</g>`;
put('L3',bg('#2a2560','#6a5bb5')+(q=>many(26,i=>C(q()*1200,96+q()*230,i%3?2:3.4,'#fff8c9',0,'opacity=".8"')))(rng(77))+glow(960,190,170,'#fff3b0',.5)+C(960,190,54,'#fff3b0')+C(944,176,9,'#f0dc85',0)+C(980,204,12,'#f0dc85',0)
 +[100,330,560,800,1040].map((x,i)=>nightTree(x,540,.95+(i%2)*.18,'#443c7d','#4d4a96')).join('')+hills(570,60,'#3b3a7a',3.6)
 +nightTree(70,596,1.35,'#6b4a6e','#3f8f7a')+nightTree(1130,596,1.4,'#6b4a6e','#3f8f7a')
 +ground(-10,592,360,130,'#3fa078','#5b4470')+ground(866,592,350,130,'#3fa078','#5b4470')
 +P('M350 700 V640 Q600 670 866 640 V700Z','#2f7fb0')+many(4,i=>`<path d="M${400+i*120} 672 q14 -9 28 0 q14 9 28 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/>`)
 +R(336,494,16,100,'#8a5a32',4)+R(862,494,16,100,'#8a5a32',4)+P('M344 506 Q607 572 870 506',undefined,8)+`<path d="M344 506 Q607 572 870 506" fill="none" stroke="#e0b67a" stroke-width="4"/>`
 +plank(416,602,'There',3)+plank(544,609,'are',1)+[672,800].map((x,i)=>`<rect x="${x-60}" y="${588-i*6}" width="120" height="38" rx="7" fill="rgba(255,255,255,.14)" stroke="#fff" stroke-width="4" stroke-dasharray="9 9"/>`).join('')
 +P('M416 582 V526 M544 590 V540 M672 586 V540 M800 580 V526',undefined,3.4)
 +plank(640,424,'bats.',-5,0)+plank(790,392,'three',5,0)
 +hero(548,592,170,'',{l:'down',r:'up',mid:''})
 +M.bat(470,270,.95,-6)+M.bat(620,206,.8,5)+M.bat(768,280,.88,-3)
 +glowShroom(190,592,1.1,'#ff8fd0')+glowShroom(244,592,.75,'#7be0ff')+glowShroom(1000,592,1,'#7be0ff')
 +key(1068,360,1,-12)+R(1010,412,120,18,'#8a5a32',8)
 +R(110,404,120,16,'#8a5a32',8)+M.owl(168,402,.95)+say(250,196,['Build the bridge!','Make a sentence.'],[190,292])
 +coins([[916,540],[960,540]],17)
 +hud(3,'DARK FOREST',['🦇','🌉','🦉','🔦','🗝️'],1,41));

/* ================= LEVEL 4 · DESERT PYRAMID ================= */
const pyr=(x,y,w,h,c,c2)=>P(`M${x-w/2} ${y} L${x} ${y-h} L${x+w/2} ${y}Z`,c)+P(`M${x} ${y-h} L${x+w/2} ${y} H${x+w*.12}Z`,c2,0)+P(`M${x-w/2} ${y} L${x} ${y-h} L${x+w/2} ${y}Z`)+[.25,.5,.75].map(t=>P(`M${x-w/2*t} ${y-h*(1-t)} H${x+w/2*t}`,undefined,2.6,'opacity=".28"')).join('');
const pad=(x,y,t,c)=>P(`M${x-56} ${y} H${x+56} L${x+48} ${y+26} H${x-48}Z`,c)+E(x,y,56,14,c)+T(x,y-26,t,46,'#fff','middle',`stroke="${K}" stroke-width="10" paint-order="stroke" stroke-linejoin="round"`);
const camel=(x,y,k)=>G(x,y,k,E(0,2,64,8,'rgba(0,0,0,.18)',0)+[-36,-20,22,38].map(a=>R(a-6,-42,12,42,'#d99a50',5,3.4)).join('')+P('M-52 -40 C-56 -74 -40 -72 -34 -78 C-26 -108 -4 -104 2 -80 C10 -104 32 -104 38 -78 C56 -74 54 -100 62 -116 C70 -132 98 -128 98 -112 C98 -102 84 -100 80 -98 C78 -66 70 -44 44 -36 H-44Z','#e9b064')+C(76,-117,3.6,K,0)+P('M64 -122 l-4 -10 8 4',undefined,3)+P('M-18 -96 L-14 -48 H18 L22 -94 Q2 -70 -18 -96Z','#e8453c',3.4));
put('L4',bg('#ffb96b','#fff1c4')+C(620,230,60,'#fff3b0')+A.cloud(150,190,.6,'#fff3df')+pyr(300,500,420,270,'#f2c36b','#dba14c')+pyr(610,500,260,160,'#f7d58d','#e6b661')
 +hills(530,60,'#f6cf86',3.6)+cactus(60,592,1)+camel(470,594,.8)
 +ground(-10,590,650,130,'#f9dc8b','#d99a55')+ground(800,590,420,130,'#f9dc8b','#d99a55')
 +P('M640 700 V624 Q720 646 800 624 V700Z','#c98a45')+many(3,i=>P(`M${662+i*44} 656 q12 -8 24 0`,undefined,3,'opacity=".4"'))
 +stone(850,250,350,346,'#e9b76a','#f6d08a')+R(940,350,170,244,'#8a5a32',10)+P('M960 364 H1090 V594 H960Z','#c9853f')+P('M1025 364 V594',undefined,4)+C(1008,486,9,'#ffd23f',3.4)+C(1042,486,9,'#ffd23f',3.4)
 +E(1025,424,32,18,'#fff',3.6)+C(1025,424,11,'#3567c9',3.4)+P('M994 424 L966 418 M1056 424 L1082 418',undefined,4)
 +R(878,150,294,86,'#fff6df',14,4.5)+T(1025,210,'14 + 23 = ?',46)+torch(900,390,.9)+torch(1152,390,.9)
 +ground(180,430,150,54,'#f9dc8b','#d99a55',{fl:1})+pad(255,402,'27','#5bc0eb')+ground(420,380,150,54,'#f9dc8b','#d99a55',{fl:1})+pad(495,352,'37','#ff7d5d')+ground(655,430,150,54,'#f9dc8b','#d99a55',{fl:1})+pad(730,402,'47','#5fcf72')
 +jumpLine('M255 370 Q330 170 420 230')+hero(400,308,158,'jump',{l:'low',r:'up',rot:8})
 +coins([[660,320],[700,300],[740,320]],17)+M.scorpion(300,588,.85)+chest(560,588,.0)
 +hud(4,'DESERT PYRAMID',['🧮','🦂','🐫','🧩','🗝️'],0,56));

/* ================= LEVEL 5 · SNOW MOUNTAIN ================= */
const mount=(x,y,w,h,c)=>P(`M${x-w/2} ${y} L${x} ${y-h} L${x+w/2} ${y}Z`,c)+P(`M${x} ${y-h} L${x+w*.19} ${y-h*.62} L${x+w*.1} ${y-h*.7} L${x+w*.03} ${y-h*.56} L${x-w*.06} ${y-h*.7} L${x-w*.19} ${y-h*.62}Z`,'#fff',3.6);
const hat=(x,y,k)=>G(x,y,k,P('M-34 10 C-36 -40 36 -40 34 10Z','#e8453c')+R(-40,4,80,20,'#fff',9)+C(0,-32,11,'#fff',3.6)),scarf=(x,y,k)=>G(x,y,k,P('M12 4 L30 46 L10 50 L-2 10Z','#ff9b2e')+R(-40,-14,80,24,'#ff9b2e',12)+P('M-20 -14 V10 M0 -14 V10 M20 -14 V10',undefined,4,'opacity=".5"')),glove=(x,y,k)=>G(x,y,k,[-1,1].map(s=>`<g transform="translate(${22*s} 0) scale(${s} 1)">${P('M-14 22 V-10 a14 14 0 0 1 28 0 V-2 q12 -8 14 4 q-2 12 -14 14 V22Z','#3fb68b')}${R(-17,18,34,12,'#fff',5,3.4)}</g>`).join(''));
const ice=(x,y,w,h)=>P(`M${x} ${y} H${x+w} V${y+h*.5} L${x+w*.86} ${y+h} L${x+w*.72} ${y+h*.6} L${x+w*.55} ${y+h*1.1} L${x+w*.38} ${y+h*.6} L${x+w*.2} ${y+h} L${x} ${y+h*.5}Z`,'#a9e2ff')+hi(`M${x+18} ${y+16} L${x+34} ${y+30}`,6,.9)+R(x-6,y-10,w+12,20,'#fff',10);
put('L5',bg('#9fc8f5','#f3f8ff')+mount(240,520,520,320,'#a9b8e6')+mount(960,520,560,350,'#a9b8e6')+mount(600,520,460,240,'#bccaf0')+hills(540,40,'#e4f0ff',3.6)
 +[[60,1],[960,.8],[1130,1.15]].map(([x,k])=>snowPine(x,592,k)).join('')
 +ground(-10,590,560,130,'#fff','#9fb6e0')+ground(700,590,520,130,'#fff','#9fb6e0')+P('M550 700 V640 H700 V700Z','#4fb3e0')+P('M560 650 h40 M640 662 h36',undefined,0)
 +ice(150,430,170,44)+ice(420,350,170,44)+ice(690,420,170,44)
 +hat(235,384,1.05)+glove(780,376,.95)
 +hero(505,340,160,'run',{l:'low',r:'fwd',rot:4,item:''})+scarf(560,296,.7).replace(/^/,'')
 +jumpLine('M320 410 Q380 220 452 296')
 +M.yeti(1010,590,1.15)+say(880,196,["I'm cold! Can you find my","hat, scarf and gloves?"],[985,378])
 +M.penguin(300,588,.95)+M.penguin(372,588,.75,1)+M.penguin(760,588,.8)
 +coins([[610,300],[655,310],[695,330]],17)
 +(q=>many(38,i=>C(q()*1200,100+q()*560,i%3?4:6,'#fff',0,'opacity=".95"')))(rng(91))
 +hud(5,'SNOW MOUNTAIN',['🧣','⛸️','🐧','❄️','🗝️'],0,73));

/* ================= LEVEL 6 · DRAGON CASTLE ================= */
put('L6',bg('#3a1f5c','#c2527e')+many(16,i=>C((i*191)%1200,100+(i*53)%170,i%3?2:3.4,'#ffe9c9',0,'opacity=".8"'))+C(560,170,42,'#ffe2b8')
 +hills(520,130,'#57306f',3.6)
 +stone(985,214,190,390,'#8d86ad','#aaa3c9')+many(4,i=>R(976+i*56,176,38,40,'#aaa3c9',4))+P('M962 176 L1080 60 L1198 176Z','#e8453c',0).replace(/.*/,'')
 +P('M1022 400 V318 a58 58 0 0 1 116 0 V400Z','#ffd98a')+`<clipPath id="twr"><path d="M1024 398 V318 a56 56 0 0 1 112 0 V398Z"/></clipPath><g clip-path="url(#twr)">${GA.fig(PRI,1080,468,170,{l:'down',r:'wave',noshadow:1})}</g>`+P('M1022 400 V318 a58 58 0 0 1 116 0 V400Z')+R(1010,396,140,18,'#aaa3c9',6)
 +stone(-10,592,470,130,'#6f6890','#9189b5')+stone(610,592,610,130,'#6f6890','#9189b5')
 +P('M460 700 V646 Q480 634 497 646 T535 646 T573 646 T610 646 V700Z','#ff7a2e')+P('M460 676 Q480 664 497 676 T535 676 T573 676 T610 676 V700 H460Z','#ffc93c',0)+glow(535,650,110,'#ff9b3c',.6)
 +torch(60,440,1.1)+torch(560,330,0)
 +M.dragon(815,592,.98)
 +R(640,196,300,30,'#fff',15,4.5)+R(646,202,180,18,'#ff4d6a',9,0)+P('M740 200 V222 M840 200 V222',undefined,3)+EM(640,226,'🐲',44)
 +hero(330,592,190,'run',{l:'side',r:'side',mid:''},{hat:'',topC:'#3567c9'}).replace(/^(<g [^>]*>)/,(m)=>m+cape('#e8453c'))
 +sword(428,478,58,1.05,'#ffe58a','#8a5a32',1)+shield(248,512,.78)
 +`<path d="M516 430 l18 -8 -4 -18 16 10 12 -16 4 20 18 2 -14 14 8 18 -20 -6 -12 16 -6 -20Z" fill="#ffd23f" ${S(4)}/>`
 +say(300,136,['Where is the princess?'],[640,390],{w:0}).replace(/.*/,'')
 +R(40,140,430,176,'#fff8e4',22,4.5)+T(62,182,'Where is the princess?',29,'#e8453c','start')+R(62,198,386,46,'#fff',14,4)+T(80,231,"A   She's in the tower.",27,K,'start')+R(62,254,386,46,'#fff',14,4)+T(80,287,"B   She's under the bridge.",27,K,'start')
 +say(1070,116,['Help me, please!'],[1066,226],{fs:25})
 +hud(6,'DRAGON CASTLE',['🔥','🗡️','🐲','👸','🎤'],2,95));

/* ================= BẢN ĐỒ HÀNH TRÌNH ================= */
const ISL=[[170,520,'#5fcf72','#c98a55'],[430,560,'#ffe09a','#d9a55c'],[690,520,'#3fa078','#5b4470'],[930,405,'#f9dc8b','#d99a55'],[660,290,'#fff','#9fb6e0'],[300,280,'#9189b5','#574f78']];
const isl=([x,y,a,b],k=1)=>P(`M${x-112*k} ${y} C${x-104*k} ${y+44} ${x-40*k} ${y+50} ${x} ${y+88*k} C${x+40*k} ${y+50} ${x+104*k} ${y+44} ${x+112*k} ${y}Z`,b)+E(x,y,114*k,30*k,a);
const pinTag=(x,y,n,t,mus)=>{const w=t.length*13.4+64;return R(x-w/2,y,w,44,'#fff',22,4)+C(x-w/2+22,y+22,17,'#ff5d73',3.4)+T(x-w/2+22,y+31,n,24,'#fff')+T(x+18,y+30,t,22)};
put('map',bg('#8edbff','#fff1da')+A.cloud(90,190,.8)+A.cloud(520,140,.55)+A.cloud(1120,240,.8)+A.cloud(960,620,1)+A.cloud(60,650,.9)+A.cloud(560,680,.7)
 +TX(600,72,'PRINCESS CASTLE',60,'#ff7da8',13)
 +(()=>{const d='M170 520 Q300 620 430 560 Q560 480 690 520 Q880 540 930 405 Q900 270 660 290 Q480 220 300 280';return`<path d="${d}" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#ffe9b8" stroke-width="22" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#d99a50" stroke-width="5" stroke-dasharray="3 20" stroke-linecap="round"/>`})()
 +isl(ISL[5],1.35)+isl(ISL[4])+isl(ISL[3])+isl(ISL[0])+isl(ISL[1])+isl(ISL[2])
 +castle(300,284,.86,{w:'#aaa3c9',d:'#8d86ad',r:'#e8453c',l:'#ffd98a'})+M.dragon(424,268,.27)
 +snowPine(610,290,.55)+M.yeti(690,292,.46)+M.penguin(742,292,.5)
 +pyr(910,402,130,86,'#f2c36b','#dba14c')+cactus(1002,408,.48)
 +nightTree(650,520,.36,'#6b4a6e','#3f8f7a')+nightTree(735,522,.42,'#6b4a6e','#3f8f7a')+glowShroom(692,526,.6,'#ff8fd0')
 +palm(380,560,.55)+chest(470,566,.6)
 +A.tree(110,520,.55)+A.flower(208,524,.9,'#ff8fb3')+A.flower(232,526,.75,'#ffd23f')+hero(162,526,96,'',{r:'wave'})
 +pinTag(170,612,1,'FLOWER MEADOW')+pinTag(432,652,2,'PIRATE BEACH')+pinTag(694,612,3,'DARK FOREST')+pinTag(900,496,4,'DESERT PYRAMID')+pinTag(668,382,5,'SNOW MOUNTAIN')+pinTag(296,404,6,'DRAGON CASTLE')
 +G(1100,300,.0,'')+(()=>{const sh2=(x,y,c,t,ic)=>G(x,y,1,P('M-70 70 V-8 H70 V70Z','#fff3df')+P('M-82 -8 L-62 -58 H62 L82 -8Z',c)+P('M-50 -56 L-58 -8 M-18 -56 L-20 -8 M18 -56 L20 -8 M50 -56 L58 -8',undefined,3,'opacity=".35"')+P('M-20 70 V20 H20 V70Z','#a8643a')+EM(-44,50,ic,30)+EM(46,50,ic,30)+R(-72,-96,144,38,'#fff',12)+T(0,-68,t,23));return sh2(1090,196,'#ff6b5a','WEAPONS','🗡️')+sh2(1106,622,'#b48cf2','OUTFITS','👗')})()
 +R(20,18,172,54,'#fff',27,4.5)+coin(52,45,16)+T(76,55,'12 coins',27,K,'start'));

/* ================= CỬA HÀNG VŨ KHÍ ================= */
const WP={wood:(x,y)=>sword(x,y+34,24,1,'#d99a50','#8a5a32'),silver:(x,y)=>sword(x,y+34,24,1),fire:(x,y)=>sword(x,y+36,20,.92,'#ffe58a','#8a5a32',1),
 bow:(x,y)=>G(x,y,1,P('M-18 -52 C34 -30 34 30 -18 52','none',13)+`<path d="M-18 -52 C34 -30 34 30 -18 52" fill="none" stroke="#c9743b" stroke-width="6" stroke-linecap="round"/>`+P('M-18 -52 V52',undefined,2.6)+P('M-44 0 H44',undefined,5)+P('M40 -11 L58 0 L40 11Z','#dfe9f5',3)+P('M-44 0 l-12 -9 M-36 0 l-12 -9 M-44 0 l-12 9 M-36 0 l-12 9',undefined,3)),
 shield:(x,y)=>shield(x,y-2,1.15),wand:(x,y)=>G(x,y,1,glow(20,-30,56,'#fff3a0',.8)+`<path d="M-30 46 L16 -22" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M-30 46 L16 -22" stroke="#8f6ee0" stroke-width="8" stroke-linecap="round"/>`+P('M22 -58 l8 18 19 2 -14 13 4 19 -17 -10 -17 10 4 -19 -14 -13 19 -2Z','#ffd23f',3.6)),
 hammer:(x,y)=>G(x,y,1,R(-6,-20,12,72,'#c9743b',5)+R(-38,-50,76,40,'#9aa7bd',9)+hi('M-26 -40 H8',5,.7),18),
 potion:(x,y)=>G(x,y,1,P('M-12 -44 H12 V-16 C40 -4 40 46 0 48 C-40 46 -40 -4 -12 -16Z','#e9f7ff')+P('M-31 14 Q0 4 31 14 C30 40 16 46 0 46 C-16 46 -30 40 -31 14Z','#ff5d8f',0)+P('M-12 -44 H12 V-16 C40 -4 40 46 0 48 C-40 46 -40 -4 -12 -16Z')+R(-15,-56,30,15,'#c9743b',5,3.6)+heart(0,24,.7).replace('#ff4d6a','#fff')),
 boots:(x,y)=>G(x,y,1,[-26,22].map(a=>P(`M${a-16} -34 H${a+12} V8 Q${a+34} 10 ${a+32} 32 H${a-16}Z`,'#4cc27a')+R(a-20,-40,36,13,'#ffd23f',5,3.6)).join('')+P('M-42 -10 C-66 -26 -66 -4 -58 2 C-66 8 -54 18 -42 10Z','#fff',3.4))};
const card=(x,y,f,name,price,sel)=>R(x-74,y-74,148,164,sel?'#fff0b3':'#fffaf0',16,sel?6:4)+G(x,y-22,.82,f(0,0))+T(x,y+50,name,19)+R(x-38,y+60,76,30,'#fff',15,3.4)+coin(x-20,y+75,10)+T(x+10,y+84,price,24);
const bub2=say;
put('shop',`<rect width="1200" height="700" fill="#f2b56b"/>`+many(13,i=>`<rect x="${i*100}" y="0" width="50" height="700" fill="#eba95b"/>`)+R(-10,500,1220,210,'#c9743b',0)+P('M0 560 H1200 M0 630 H1200',undefined,3,'opacity=".25"')
 +R(330,104,846,412,'#a8643a',18,5)+R(350,124,806,374,'#8a4f2c',10,0)
 +R(338,296,830,16,'#d99a50',6)+R(338,500,830,16,'#d99a50',6)
 +[['wood','wooden sword',10],['silver','silver sword',30],['fire','fire sword',60,1],['bow','bow & arrow',45],['shield','shield',25]].map((a,i)=>card(430+i*161,206,WP[a[0]],a[1],a[2],a[3])).join('')
 +[['hammer','hammer',35],['wand','magic wand',55],['boots','jump boots',40],['potion','heart potion',15]].map((a,i)=>card(510+i*161,410,WP[a[0]],a[1],a[2])).join('')
 +R(24,104,280,96,'#e8453c',18,5)+T(164,144,"MAI'S",30,'#ffe58a')+T(164,182,'WEAPON STORE',31,'#fff')
 +GA.fig({build:'big',hair:'side',hairC:'#8a5a32',top:'apron',topC:'#5bc0eb',top2:'#c98a55',bottom:'pants',pantsC:'#3d5a98',face:'happy',acc:[]},168,640,290,{l:'hip',r:'wave'})
 +say(180,226,['What would you','like to buy?'],[168,334],{fs:26})
 +R(-10,590,360,130,'#a8643a',10,5)+R(-16,574,374,26,'#d99a50',8,5)
 +hero(470,690,176,'',{l:'down',r:'wave'})+say(830,546,['Can I have the fire sword, please?'],[528,580],{c:'#e6f7ff',fs:30})
 +R(560,630,130,0,'#fff',0,0)+R(1000,20,176,58,'#fff',29,4.5)+coin(1034,49,16)+T(1060,59,'73',30,K,'start')+R(465,20,270,58,'#fff',29,4.5)+T(600,60,'WEAPON STORE',29)
 +R(850,622,326,58,'#d8f5e4',29,4.5)+T(1013,661,'73 − 60 = 13 coins left',27));

/* ================= TIỆM TRANG PHỤC ================= */
const OUT=[
 ['knight',40,{top:'tee',topC:'#b9c6da',top2:'#dfe9f5',bottom:'pants',pantsC:'#8b9bb5',shoe:'#6d7c96',sleeve:'long'},{cape:'#e8453c',mid:P('M66 150 Q100 166 134 150 L140 206 Q100 216 60 206Z','#dfe9f5',3.4)+P('M100 156 V210',undefined,2.6)+P('M100 170 l5 10 11 1 -8 8 2 11 -10 -6 -10 6 2 -11 -8 -8 11 -1Z','#ffd23f',2.4)+R(60,204,80,11,'#8a5a32',4,3),head:P('M52 92 C48 34 78 24 100 24 C122 24 152 34 148 92 L136 92 Q134 72 100 72 Q66 72 64 92Z','#b9c6da',3.6)+P('M100 24 C96 0 120 -8 138 2 C126 6 118 14 108 24Z','#e8453c',3.4)+P('M60 62 Q100 50 140 62',undefined,3),r:'side',it:sword(200,158,14,.86)}],
 ['wizard',35,{top:'sweater',topC:'#6a4fc0',top2:'#8f6ee0',bottom:'dress',pantsC:'#6a4fc0',shoe:'#1f1a17'},{head:P('M40 70 Q100 48 160 70 Q166 84 100 80 Q34 84 40 70Z','#6a4fc0',3.6)+P('M62 64 C74 30 84 0 118 -14 C112 6 130 32 138 64 Q100 52 62 64Z','#6a4fc0',3.6)+P('M100 20 l4 9 10 1 -7 7 2 9 -9 -5 -9 5 2 -9 -7 -7 10 -1Z','#ffd23f',2.4),r:'side',it:`<path d="M196 200 L202 92" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M196 200 L202 92" stroke="#c9743b" stroke-width="7" stroke-linecap="round"/>`+C(203,80,14,'#7be0ff',3.4)}],
 ['pirate',30,{top:'stripe',topC:'#fff',top2:'#e8453c',bottom:'shorts',pantsC:'#1f1a17',shoe:'#8a5a32'},{head:P('M40 70 C50 24 78 30 100 18 C122 30 150 24 160 70 Q100 46 40 70Z',K,3.6)+C(100,42,9,'#fff',2)+P('M88 56 L112 62 M112 56 L88 62',undefined,0).replace('/>',' stroke="#fff" stroke-width="4" stroke-linecap="round"/>')+C(118,98,11,K,3)+P('M70 82 L144 106',undefined,3)}],
 ['ninja',45,{top:'jacket',topC:'#33415f',top2:'#33415f',bottom:'pants',pantsC:'#33415f',shoe:'#1f1a17'},{head:P('M52 88 C50 40 78 30 100 30 C122 30 150 40 148 88Z','#33415f',3.6)+P('M54 108 Q100 118 146 108 C146 132 124 138 100 138 C76 138 54 132 54 108Z','#33415f',3.6)+R(52,72,96,15,'#e8453c',4,3.4)+P('M148 78 L178 66 L172 82 L182 94 L148 84Z','#e8453c',3.4),mid:P('M60 206 H140 V216 H60Z','#e8453c',3)}],
 ['princess',50,{hat:'crown',hatC:'#ffd23f',top:'tee',topC:'#ff8fb3',top2:'#fff',bottom:'dress',pantsC:'#ff8fb3',shoe:'#fff'},{r:'wave'}],
 ['superhero',60,{top:'tee',topC:'#3567c9',top2:'#ffd23f',bottom:'pants',pantsC:'#3567c9',shoe:'#e8453c',sleeve:'long'},{cape:'#ffd23f',mid:P('M100 160 l20 14 -8 24 h-24 l-8 -24Z','#ffd23f',3)+T(100,192,'S',24,'#e8453c').replace('S<','M<')+R(62,206,76,10,'#ffd23f',4,3),head:P('M58 86 Q100 74 142 86 Q144 108 118 108 Q104 106 100 98 Q96 106 82 108 Q56 108 58 86Z','#e8453c',3.4)+E(83,96,8,7,'#fff',2.6)+E(117,96,8,7,'#fff',2.6)+C(84,96,3.6,K,0)+C(116,96,3.6,K,0),l:'hip',r:'hip'}]];
const wearFig=(o,x,y,h,pose={})=>{const[,,op,e]=o;let s=hero(x,y,h,'',Object.assign({l:e.l||'down',r:e.r||'down',mid:e.mid||'',item:e.it||''},pose),Object.assign({acc:[]},op));if(e.cape)s=s.replace(/^(<g [^>]*>)/,m=>m+cape(e.cape));if(e.head)s=s.replace(/<\/g>$/,e.head+'</g>');return s};
put('wear',`<rect width="1200" height="700" fill="#ffd3e2"/>`+many(13,i=>`<rect x="${i*100}" y="0" width="50" height="700" fill="#ffc7da"/>`)+R(-10,560,1220,150,'#e6b98a',0)+P('M0 610 H1200 M0 660 H1200',undefined,3,'opacity=".2"')
 +E(214,650,190,34,'#ff8fb3')+E(214,644,150,24,'#ffc7da',3)
 +R(64,150,300,470,'#ffc928',150,5)+R(84,170,260,430,'#dff4ff',130,4)+hi('M112 300 Q116 220 170 196',10,.9)
 +wearFig(OUT[0],204,606,322)
 +R(24,20,380,64,'#b48cf2',20,5)+T(214,64,"MAI'S OUTFIT STORE",32,'#fff')
 +R(1000,20,176,58,'#fff',29,4.5)+coin(1034,49,16)+T(1060,59,'73',30,K,'start')
 +OUT.map((o,i)=>{const x=530+(i%3)*234,y=108+(i>>1>=0&&i>2?266:0);return R(x-106,y,212,252,i?'#fffaf0':'#fff0b3',20,i?4:6)+wearFig(o,x-4,y+196,158)+T(x-94,y+238,o[0],22,K,'start')+R(x+20,y+214,78,30,'#fff',15,3.4)+coin(x+38,y+229,10)+T(x+68,y+238,o[1],24)}).join('')
 +say(600,634,['I want to be a knight!'],[392,656],{c:'#e6f7ff',fs:28})+R(820,628,356,58,'#d8f5e4',29,4.5)+T(998,667,'Knight: +1 heart in every map',25));
