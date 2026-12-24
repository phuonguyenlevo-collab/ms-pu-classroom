/* Bộ vẽ 2D viền đậm dùng chung (nhà hàng, siêu thị, My Town) – SINH TỰ ĐỘNG bằng tools/char_demo/build_art2d.py, đừng sửa tay */
(function(){

/* ---- resto-art.js ---- */
const K='#1f1a17',S=(w=4)=>`stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const R=(x,y,w,h,f,rx=0,sw=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${S(sw)}/>`;
const P=(d,f='none',sw=4)=>`<path d="${d}" fill="${f}" ${S(sw)}/>`;
const C=(x,y,r,f,sw=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${S(sw)}/>`;
const E=(x,y,rx,ry,f,sw=4)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${S(sw)}/>`;
const T=(x,y,t,sz,f=K,anc='middle',w=900)=>`<text x="${x}" y="${y}" font-size="${sz}" font-weight="${w}" fill="${f}" text-anchor="${anc}" font-family="Be Vietnam Pro,sans-serif">${t}</text>`;
const IMG=(u,x,y,w,h)=>`<image href="${u}" x="${x}" y="${y}" width="${w}" height="${h||w}"/>`;
const ppl=(o,v)=>GZ.url(o,v);
/* đồ trang trí */
const plant=(x,y,s=1,pot='#e8743b')=>`<g transform="translate(${x} ${y}) scale(${s})">${[[-34,-70,-.5],[34,-70,.5],[-18,-96,-.2],[18,-96,.2],[0,-110,0],[-40,-40,-.8],[40,-40,.8]].map(([a,b,r])=>`<ellipse cx="${a}" cy="${b}" rx="16" ry="34" transform="rotate(${r*57} ${a} ${b})" fill="#3fb68b" ${S(3.5)}/>`).join('')}${P('M0 -10 V-100',undefined,3)}${P('M-30 -14 L-24 34 H24 L30 -14Z',pot)}${R(-34,-22,68,14,pot,4)}</g>`;
const bush=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${C(-26,-20,26,'#4cc27a',3.5)}${C(26,-20,26,'#4cc27a',3.5)}${C(0,-38,30,'#5fd08a',3.5)}${R(-30,-8,60,40,'#c9743b',6,3.5)}</g>`;
const lamp=(x,len,c='#ffd23f')=>`${P(`M${x} 0 V${len}`,undefined,3)}${P(`M${x-34} ${len+30} Q${x} ${len-16} ${x+34} ${len+30}Z`,c)}<ellipse cx="${x}" cy="${len+34}" rx="24" ry="10" fill="#fff6a8" opacity=".9"/>`;
const frame=(x,y,w,h,c,inner)=>R(x,y,w,h,c,6)+R(x+10,y+10,w-20,h-20,'#fff8e7',3,3)+(inner||'');
const win=(x,y,w,h,cur='#ff8fb3')=>R(x,y,w,h,'#9fe0ff',8)+`<path d="M${x+w*.2} ${y+h*.75} q${w*.15} -${h*.35} ${w*.3} 0 q${w*.1} -${h*.2} ${w*.25} 0" fill="#7bd86a" ${S(3)}/>`+P(`M${x+w/2} ${y} V${y+h} M${x} ${y+h/2} H${x+w}`,undefined,4)+C(x+w*.75,y+h*.22,12,'#ffd23f',3)+
  P(`M${x-14} ${y-6} Q${x+w*.22} ${y+h*.4} ${x-4} ${y+h+10} L${x-20} ${y+h+10} V${y-6}Z`,cur)+P(`M${x+w+14} ${y-6} Q${x+w*.78} ${y+h*.4} ${x+w+4} ${y+h+10} L${x+w+20} ${y+h+10} V${y-6}Z`,cur)+R(x-26,y-16,w+52,14,'#8a5a32',6);
/* món ăn */
const FOOD={
 burger:(x,y)=>P(`M${x-22} ${y} Q${x} ${y-26} ${x+22} ${y}Z`,'#f0a64a',3)+R(x-24,y,48,6,'#5fd08a',3,3)+R(x-22,y+6,44,7,'#8a4a2a',3,3)+P(`M${x-22} ${y+13} H${x+22} Q${x+20} ${y+22} ${x} ${y+22} Q${x-20} ${y+22} ${x-22} ${y+13}Z`,'#f0a64a',3),
 pizza:(x,y)=>P(`M${x-24} ${y-12} L${x+24} ${y-12} L${x} ${y+20}Z`,'#ffd36a',3)+P(`M${x-26} ${y-14} H${x+26}`,undefined,7)+C(x-8,y-4,4,'#e8453c',2.4)+C(x+8,y-2,4,'#e8453c',2.4)+C(x,y+8,3.5,'#e8453c',2.4),
 soup:(x,y)=>P(`M${x-26} ${y-4} H${x+26} Q${x+24} ${y+20} ${x} ${y+20} Q${x-24} ${y+20} ${x-26} ${y-4}Z`,'#fff',3)+E(x,y-4,26,6,'#ff9f43',3)+P(`M${x-6} ${y-14} q4 -6 0 -12 M${x+6} ${y-14} q4 -6 0 -12`,undefined,2.4),
 cake:(x,y)=>R(x-20,y-14,40,30,'#ff8fb3',4,3)+P(`M${x-20} ${y-4} q5 6 10 0 q5 6 10 0 q5 6 10 0 q5 6 10 0`,'none',3)+C(x,y-22,6,'#e8453c',2.6),
 juice:(x,y)=>P(`M${x-12} ${y-18} H${x+12} L${x+9} ${y+18} H${x-9}Z`,'#ffb02e',3)+P(`M${x+4} ${y-18} L${x+12} ${y-34}`,undefined,3)+C(x-8,y-18,6,'#5fd08a',2.4),
 icecream:(x,y)=>P(`M${x-12} ${y-4} L${x} ${y+22} L${x+12} ${y-4}Z`,'#e2a055',3)+C(x,y-12,13,'#ff8fb3',3)+C(x,y-26,5,'#e8453c',2.4)};
const plate=(x,y,f)=>E(x,y+14,34,9,'#fff',3)+(FOOD[f]?FOOD[f](x,y):'');
/* bàn có khách */
function table(x,y,{cloth='#e8453c',top='#c9743b',guests=[],food=[],chair='#ff8a2b',check=1}){let s='';
  guests.forEach((g,i)=>{const gx=x+(guests.length===1?0:(i?60:-60));s+=R(gx-36,y-120,72,110,chair,14)+IMG(ppl(g,'bust'),gx-64,y-166,128,128)});
  s+=P(`M${x-120} ${y} H${x+120} L${x+112} ${y+70} H${x-112}Z`,top);
  s+=`<defs><clipPath id="cp${x}${y}"><path d="M${x-120} ${y} H${x+120} L${x+112} ${y+70} H${x-112}Z"/></clipPath></defs>`;
  if(check){s+=`<g clip-path="url(#cp${x}${y})"><rect x="${x-120}" y="${y}" width="240" height="72" fill="${cloth}"/><rect x="${x-120}" y="${y+50}" width="240" height="8" fill="#fff" opacity=".85"/></g>`+P(`M${x-120} ${y} H${x+120} L${x+112} ${y+70} H${x-112}Z`)}
  s+=R(x-100,y+70,16,44,'#8a5a32',3,3.5)+R(x+84,y+70,16,44,'#8a5a32',3,3.5);
  food.forEach((f,i)=>{s+=plate(x+(food.length===1?0:(i?55:-55)),y-10,f)});
  return s}
/* thoại */
const bubble=(x,y,t,w=170)=>P(`M${x} ${y} h${w} a14 14 0 0 1 14 14 v30 a14 14 0 0 1 -14 14 h-${w-40} l-16 16 l0 -16 h-${24} a14 14 0 0 1 -14 -14 v-30 a14 14 0 0 1 14 -14Z`,'#fff',3.5)+T(x+w/2,y+38,t,20);
/* các nhân vật */
const G=[
 {hair:'pig',hairC:'#1f1a17',top:'stripe',topC:'#fff',top2:'#e8453c',face:'happy',acc:['clip']},
 {hair:'boy',hairC:'#4a3326',hat:'cap',hatC:'#3567c9',top:'hoodie',topC:'#3fb68b',face:'grin'},
 {hair:'curly',hairC:'#8a5a32',top:'overall',topC:'#fff',top2:'#b48cf2',face:'ok',acc:['earring']},
 {hair:'messy',hairC:'#1f1a17',top:'polo',topC:'#ffd23f',face:'wink',acc:['glasses']},
 {hair:'bun',hairC:'#4a3326',top:'cardigan',topC:'#ff8fb3',top2:'#fff',face:'shy'},
 {hair:'spiky',hairC:'#f2c14e',top:'track',topC:'#1f1a17',top2:'#fff',face:'cool',acc:['sunglasses']},
 {hair:'long',hairC:'#1f1a17',hat:'beret',hatC:'#e8453c',top:'sweater',topC:'#b48cf2',top2:'#fff',face:'happy'},
 {hair:'bowl',hairC:'#4a3326',top:'stripe',topC:'#fff',top2:'#3567c9',face:'ok',skin:'#e8b48c'}];
const waiter={hair:'side',hairC:'#1f1a17',top:'apron',topC:'#fff',top2:'#1f1a17',bottom:'pants',pantsC:'#1f1a17',shoe:'#1f1a17',face:'happy',acc:['necklace']};
const waiter2={hair:'pony',hairC:'#4a3326',top:'apron',topC:'#ffd23f',top2:'#e8453c',bottom:'skirt',pantsC:'#1f1a17',shoe:'#1f1a17',face:'grin'};
const chef={hair:'boy',hairC:'#1f1a17',hat:'chef',top:'chef',topC:'#fff',face:'happy'};
const chef2={hair:'bob',hairC:'#4a3326',hat:'chef',top:'chef',topC:'#fff',face:'grin',acc:['earring']};
const W2=(o,x,y,w,f)=>{const h=w*276/160;return IMG(ppl(o,'full'),x,y,w,h)+tray(x+.8625*w,y+.743*h-8,f)};
const tray=(x,y,f)=>E(x,y,40,8,'#d9dde3',3.5)+(FOOD[f]?FOOD[f](x,y-14):'');
const svg=(id,body)=>document.getElementById(id).insertAdjacentHTML('beforeend',`<svg viewBox="0 0 1200 700" width="1200" height="700">${body}</svg>`);

/* ---- đồ thêm cho 6 map ---- */
const room=(wall,stripe,wood,floor)=>{let s=R(-5,-5,1210,420,wall,0);for(let x=0;x<1200;x+=60)s+=`<path d="M${x} 0 V300" stroke="${stripe}" stroke-width="22"/>`;
 s+=R(-5,300,1210,115,wood,0);for(let x=0;x<1200;x+=50)s+=P(`M${x} 304 V412`,undefined,2.5);s+=R(-5,294,1210,14,'#8a5a32',0);
 s+=R(-5,412,1210,300,floor,0);for(let y=440;y<700;y+=46)s+=P(`M0 ${y} H1200`,undefined,2.5);return s};
const sign=(x,y,w,t,c='#e8453c')=>R(x-w/2,y,w,48,c,14)+T(x,y+34,t,24,'#fff')+[...Array(Math.floor(w/40))].map((_,i)=>P(`M${x-w/2+10+i*40} ${y+48} h20 v14 a10 10 0 0 1 -20 0z`,i%2?'#fff':c,2.5)).join('');
const shelf=(x,y,w,items)=>R(x,y,w,14,'#8a5a32',4,3.5)+items;
const BOWL=(x,y,c='#5bc0eb')=>P(`M${x-20} ${y-14} H${x+20} Q${x+18} ${y} ${x} ${y} Q${x-18} ${y} ${x-20} ${y-14}Z`,c,3);
const GLASS=(x,y,c='#fff')=>P(`M${x-10} ${y-34} H${x+10} L${x+8} ${y} H${x-8}Z`,'#e6f7ff',3)+P(`M${x-9} ${y-20} H${x+9} L${x+8} ${y} H${x-8}Z`,c,2.4);
const BOTTLE=(x,y,c='#3fb68b')=>P(`M${x-10} ${y} V${y-30} Q${x-10} ${y-38} ${x-4} ${y-42} V${y-52} H${x+4} V${y-42} Q${x+10} ${y-38} ${x+10} ${y-30} V${y}Z`,c,3);
const CUP=(x,y,c='#fff')=>P(`M${x-14} ${y-24} H${x+14} L${x+11} ${y} H${x-11}Z`,c,3)+P(`M${x+13} ${y-18} q10 0 8 8 q-2 6 -10 4`,undefined,3);
const PLATEs=(x,y)=>E(x,y,22,6,'#fff',3);
const stove=(x,y)=>R(x,y,200,120,'#d9dde3',8)+R(x+10,y+50,180,60,'#9aa3ad',6,3)+C(x+50,y+80,14,'#1f1a17',3)+C(x+150,y+80,14,'#1f1a17',3)+R(x+20,y-8,70,26,'#e8453c',6,3)+P(`M${x+55} ${y-12} q-6 -14 0 -26 M${x+40} ${y-12} q-6 -12 0 -22`,undefined,2.6)+P(`M${x+110} ${y} H${x+180} V${y-30} Q${x+145} ${y-46} ${x+110} ${y-30}Z`,'#ffb02e',3);
const knives=(x,y)=>R(x,y,160,16,'#8a5a32',4,3)+[0,1,2,3,4].map(i=>P(`M${x+20+i*30} ${y+16} v30`,undefined,3)+(i%2?C(x+20+i*30,y+56,10,'#d9dde3',3):P(`M${x+14+i*30} ${y+46} h12 l-6 24z`,'#d9dde3',3))).join('');
const stool=(x,y,c='#ff5d8f')=>E(x,y,30,9,c,4)+R(x-5,y+8,10,60,'#d9dde3',2,3)+E(x,y+70,22,6,'#d9dde3',3);
const register=(x,y)=>R(x,y,110,70,'#3fb68b',10)+R(x+14,y+12,82,22,'#e6fff3',4,3)+T(x+55,y+29,'$ 21',18)+[0,1,2].map(i=>R(x+16+i*28,y+42,20,14,'#fff',3,2.4)).join('')+R(x+30,y-26,50,26,'#fff',4,3)+P(`M${x+38} ${y-16} h34 M${x+38} ${y-8} h24`,undefined,2);
const showcase=(x,y,w)=>R(x,y,w,130,'#d4f1ff',10)+P(`M${x} ${y+65} H${x+w}`,undefined,3)+[...Array(Math.floor(w/70))].map((_,i)=>FOOD[i%2?'cake':'icecream'](x+40+i*70,y+40)+FOOD[i%2?'icecream':'cake'](x+40+i*70,y+104)).join('');
const lantern=(x,y,c='#e8453c')=>P(`M${x} 0 V${y}`,undefined,3)+E(x,y+26,22,28,c,3.5)+R(x-12,y-2,24,8,'#ffd23f',2,2.5)+R(x-12,y+50,24,8,'#ffd23f',2,2.5);
const fruitBasket=(x,y)=>C(x-14,y-14,11,'#ff8a2b',3)+C(x+10,y-16,11,'#ffd23f',3)+C(x-2,y-26,10,'#e8453c',3)+P(`M${x-30} ${y-10} H${x+30} L${x+22} ${y+14} H${x-22}Z`,'#c9743b',3);
const blender=(x,y)=>R(x-22,y-14,44,18,'#1f1a17',4,3)+P(`M${x-18} ${y-14} L${x-22} ${y-76} H${x+22} L${x+18} ${y-14}Z`,'#e6f7ff',3)+P(`M${x-19} ${y-30} L${x-21} ${y-56} H${x+21} L${x+19} ${y-30}Z`,'#ff8fb3',2.4);
const levelTag=(n,t)=>R(20,620,360,60,'#fff',16,4.5)+C(56,650,22,'#ff5d8f',3.5)+T(56,659,n,24,'#fff')+T(90,660,t,24,K,'start');

/* ---- market-art.js ---- */
/* đồ vật siêu thị – nét viền đậm, màu phẳng */
const IT={
 tshirt:(x,y,c='#e8453c',s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-14 -26 L-34 -16 L-28 -2 L-20 -6 V26 H20 V-6 L28 -2 L34 -16 L14 -26 Q0 -16 -14 -26Z',c,3.5)}</g>`,
 shirt:(x,y,c='#5bc0eb',s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-14 -26 L-34 -16 L-26 10 L-20 8 V26 H20 V8 L26 10 L34 -16 L14 -26 L0 -12Z',c,3.5)}${P('M-14 -26 L-4 -10 L0 -12 L4 -10 L14 -26',undefined,3)}${P('M0 -12 V26',undefined,2.4)}${C(4,0,2,K,0)}${C(4,12,2,K,0)}</g>`,
 skirt:(x,y,c='#ff8fb3',s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${R(-16,-24,32,8,c,2,3.5)}${P('M-16 -16 L-28 24 H28 L16 -16Z',c,3.5)}${P('M-6 -16 L-10 24 M6 -16 L10 24',undefined,2.2)}</g>`,
 dress:(x,y,c='#b48cf2',s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-10 -30 L-14 -6 L-30 30 H30 L14 -6 L10 -30 Q0 -22 -10 -30Z',c,3.5)}${P('M-14 -6 H14',undefined,2.6)}</g>`,
 trousers:(x,y,c='#3567c9',s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-18 -30 H18 L20 30 H4 L0 -6 L-4 30 H-20Z',c,3.5)}${P('M-18 -22 H18',undefined,2.4)}</g>`,
 shorts:(x,y,c='#ffd23f',s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-20 -16 H20 L24 14 H4 L0 2 L-4 14 H-24Z',c,3.5)}</g>`,
 jacket:(x,y,c='#3fb68b',s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-14 -28 L-36 -16 L-32 28 H32 L36 -16 L14 -28 L0 -10Z',c,3.5)}${P('M0 -10 V28 M-14 -28 L-8 -6 M14 -28 L8 -6',undefined,2.6)}</g>`,
 socks:(x,y,c='#ff8a2b',s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${[-12,12].map(d=>P(`M${d-8} -24 H${d+6} V6 Q${d+6} 18 ${d-4} 18 H${d-16} Q${d-22} 10 ${d-14} 4 L${d-8} 2Z`,c,3.2)+P(`M${d-8} -16 H${d+6}`,undefined,2.4)).join('')}</g>`,
 shoes:(x,y,c='#e8453c',s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${[-16,16].map(d=>P(`M${d-16} 8 V-6 Q${d-14} -12 ${d-6} -12 L${d+2} -2 Q${d+14} 0 ${d+16} 8Z`,c,3.2)+R(d-17,8,34,6,'#fff',2,3)).join('')}</g>`,
 cap:(x,y,c='#3567c9',s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-24 6 C-24 -20 24 -20 24 6Z',c,3.5)}${P('M18 6 H40 Q40 12 22 12 H-24 V6',c,3.5)}</g>`,
 sunhat:(x,y,c='#f6c453',s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${E(0,6,38,10,c,3.5)}${P('M-20 6 C-20 -22 20 -22 20 6Z',c,3.5)}${P('M-20 0 Q0 6 20 0',undefined,4)}</g>`,
 apple:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M0 -10 C10 -18 22 -8 18 6 C14 18 4 20 0 16 C-4 20 -14 18 -18 6 C-22 -8 -10 -18 0 -10Z','#e8453c',3)}${P('M0 -10 q2 -8 6 -10',undefined,2.6)}${E(6,-16,6,3,'#3fb68b',2)}</g>`,
 orange:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${C(0,0,17,'#ff9f1c',3)}${E(4,-16,6,3,'#3fb68b',2)}</g>`,
 banana:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-20 -8 Q-4 22 22 -4 Q24 -10 20 -10 Q0 8 -14 -12Z','#ffd23f',3)}</g>`,
 carrot:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-6 -14 L6 -14 L0 22Z','#ff8a2b',3)}${P('M-4 -14 l-6 -10 M0 -14 v-12 M4 -14 l6 -10','none',3)}</g>`,
 tomato:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${C(0,2,16,'#ff5a4e',3)}${P('M-8 -12 L0 -6 L8 -12 L4 -16 L0 -12 L-4 -16Z','#3fb68b',2.4)}</g>`,
 grapes:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${[[-8,-8],[8,-8],[0,-8],[-4,2],[6,2],[0,12]].map(([a,b])=>C(a,b,7,'#8e5bd6',2.4)).join('')}${P('M0 -16 v-6',undefined,2.4)}</g>`,
 milk:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-12 -14 L-6 -24 H6 L12 -14 V24 H-12Z','#fff',3)}${R(-12,-2,24,14,'#5bc0eb',0,2.4)}</g>`,
 bread:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-22 14 V-2 C-30 -6 -26 -20 -12 -18 C-6 -24 6 -24 12 -18 C26 -20 30 -6 22 -2 V14Z','#e7a55c',3)}</g>`,
 eggs:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${R(-26,0,52,14,'#c9a27a',3,3)}${[-16,-4,8,20].map(a=>E(a-2,-2,6,8,'#fff',2.4)).join('')}</g>`,
 juice:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${R(-10,-20,20,40,'#ffb02e',4,3)}${R(-6,-28,12,8,'#3fb68b',2,2.4)}</g>`,
};
const cart=(x,y,s=1,items='')=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-70 -70 H-56 L-44 -10 H40 L50 -52 H-52',undefined,5)}${P('M-48 -52 H50 L40 -10 H-40Z','#d4f1ff',4)}${items}${P('M-38 -42 H44 M-34 -28 H42 M-24 -52 L-20 -10 M0 -52 V-10 M22 -52 L18 -10',undefined,2)}${C(-34,4,8,K,3)}${C(30,4,8,K,3)}${P('M-44 -10 L-40 -2 H36',undefined,4)}${R(-78,-76,16,10,'#e8453c',4,3)}</g>`;
const basket=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-24 -18 Q0 -48 24 -18',undefined,4)}${P('M-30 -18 H30 L24 14 H-24Z','#e8453c',3.5)}${P('M-26 -6 H26 M-25 4 H25',undefined,2)}</g>`;
const crate=(x,y,f,n=5)=>R(x-60,y-6,120,34,'#c9743b',4,3.5)+P(`M${x-60} ${y+10} H${x+60}`,undefined,2)+[...Array(n)].map((_,i)=>IT[f](x-44+i*22,y-14-(i%2)*6,.75)).join('');
const conveyor=(x,y,w)=>R(x,y,w,26,'#4b4f58',6,4)+[...Array(Math.floor(w/30))].map((_,i)=>P(`M${x+14+i*30} ${y+4} v18`,'none',2)).join('')+R(x,y+26,w,70,'#d9dde3',6,4);
const sizeTag=(x,y,t,c='#ffd23f',on)=>C(x,y,22,on?'#3fb68b':c,3.5)+T(x,y+8,t,20,on?'#fff':K);
const fitroom=(x,y,c)=>R(x-70,y-240,140,240,'#fff4df',6)+R(x-80,y-250,160,16,'#8a5a32',4)+P(`M${x-70} ${y-234} Q${x-50} ${y-120} ${x-66} ${y} H${x+66} Q${x+50} ${y-120} ${x+70} ${y-234}Z`,c,3.5)+P(`M${x-30} ${y-234} Q${x-20} ${y-120} ${x-30} ${y} M${x+30} ${y-234} Q${x+20} ${y-120} ${x+30} ${y}`,undefined,2.4);
const rack=(x,y,w,items)=>P(`M${x} ${y} V${y-170} H${x+w} V${y}`,undefined,5)+R(x-10,y-4,20,8,K,3,0)+R(x+w-10,y-4,20,8,K,3,0)+items;
const hanger=(x,y)=>P(`M${x} ${y} q0 -10 6 -10 q6 0 6 6`,undefined,2.6);
const mirror=(x,y)=>E(x,y-110,56,100,'#d4f1ff',5)+P(`M${x-24} ${y-170} l30 -20 M${x-30} ${y-140} l40 -26`,'none',3)+R(x-40,y-10,80,14,'#8a5a32',4,3.5);
const mannequin=(x,y,top,bot,hat)=>R(x-4,y-200,8,200,'#9aa3ad',2,3)+E(x,y,30,8,'#9aa3ad',3)+C(x,y-212,18,'#f0e2cf',3.5)+(bot||'')+(top||'')+(hat||'');

/* ---- map-art.js ---- */
const IC={restaurant:'ErS1ZU2zAxdemEtmuzp4DU/img/1f354',market:'gxFtytZWy1SkVYPyMNF47S/img/1f6d2',adventure:'PW2XeyM2eDRzWN1AdM7ZMB/img/1f5fa',talk:'JXorr4H2KgUrYR7sbaPEHR/img/1f5bc',frog:'ErS1ZU2zAxdemEtmuzp4DU/img/1f438',princess:'PW2XeyM2eDRzWN1AdM7ZMB/img/1f478',run:'ErS1ZU2zAxdemEtmuzp4DU/img/1f3c3',detective:'starters-world/img/1f575',farm:'aqGT8xj8Ex6bg5ifDD996m/img/1f404',doctor:'starters-world/img/1fa7a',fish:'ErS1ZU2zAxdemEtmuzp4DU/img/1f3a3',bus:'JXorr4H2KgUrYR7sbaPEHR/img/1f68c',fashion:'ErS1ZU2zAxdemEtmuzp4DU/img/1f457',race:'JXorr4H2KgUrYR7sbaPEHR/img/1f3b2',cup:'ErS1ZU2zAxdemEtmuzp4DU/img/1f3c6'};
const ic=(id,x,y,s)=>IMG('../'+IC[id]+'.svg',x-s/2,y-s/2,s);
const GM=[['restaurant','Nhà hàng','RESTAURANT','#e8453c','shop'],['market','Siêu thị','SUPERMARKET','#3567c9','shop'],['adventure','Cắm trại','ADVENTURE CAMP','#3fb68b','tent'],['talk','Nói theo tranh','PICTURE TALK','#b48cf2','museum'],
 ['frog','Ếch nhảy lá sen','FROG JUMP','#3fb68b','pond'],['princess','Giải cứu công chúa','RESCUE','#ff8fb3','castle'],['run','Chạy vượt ải','RUN & JUMP','#ff8a2b','arch'],['detective','Thám tử','DETECTIVE','#8a5a32','house'],
 ['farm','Nông trại','HAPPY FARM','#e8453c','barn'],['doctor','Bác sĩ nhí','DOCTOR','#5bc0eb','clinic'],['fish','Câu cá','FISHING','#3567c9','dock'],['bus','Hướng dẫn viên','CITY TOUR','#ffd23f','busstop'],
 ['fashion','Tiệm thời trang','FASHION','#ff5d8f','shop'],['race','Đua xúc xắc','DICE RACE','#ff8a2b','tower']];
/* tòa nhà: gốc (x,y) = giữa chân tường; s = tỉ lệ */
function bld(kind,c,x,y,s,id){let g='';const w=150,h=110;
 const aw=(yy,ww)=>[...Array(6)].map((_,i)=>P(`M${-ww/2+i*ww/6} ${yy} h${ww/6} v18 a${ww/12} ${ww/12} 0 0 1 -${ww/6} 0z`,i%2?'#fff':c,3)).join('');
 const door=(dx=0)=>R(dx-18,-58,36,58,'#8a5a32',8,3.5)+C(dx+10,-28,3,'#ffd23f',2);
 const wins=(xx)=>R(xx-20,-84,40,34,'#9fe0ff',6,3.5)+P(`M${xx} -84 V-50`,undefined,2.5);
 switch(kind){
  case 'shop':g=R(-w/2,-h,w,h,'#fff4df',4)+P(`M${-w/2-10} ${-h} L${-w/2+6} ${-h-34} H${w/2-6} L${w/2+10} ${-h}Z`,c)+aw(-h,w+4)+door(-28)+R(14,-80,48,44,'#9fe0ff',6,3.5)+ic(id,38,-58,34);break;
  case 'tent':g=P(`M${-w/2} 0 L0 ${-h-20} L${w/2} 0Z`,c)+P(`M-26 0 L0 -60 L26 0Z`,'#1f1a17',3)+P(`M0 ${-h-20} V${-h-50} l26 10 -26 10`,'#ffd23f',3)+P(`M${-w/2} 0 L0 ${-h-20} M${w/2} 0 L0 ${-h-20}`,undefined,3)+P(`M-50 -20 L0 ${-h-20} L50 -20`,undefined,2,);break;
  case 'museum':g=P(`M${-w/2-8} ${-h} L0 ${-h-40} L${w/2+8} ${-h}Z`,c)+R(-w/2,-h,w,h,'#fff4df',4)+[-54,-18,18,54].map(xx=>R(xx-8,-h+10,16,h-16,'#fff',3,3)).join('')+R(-w/2-8,-10,w+16,12,'#d9dde3',3,3)+R(-28,-h+16,56,40,c,4,3)+ic(id,0,-h+36,30);break;
  case 'castle':g=R(-55,-h,110,h,c,4)+[-55,-15,25].map(xx=>R(xx,-h-16,30,18,c,2,3)).join('')+R(-w/2-10,-h-30,40,h+30,c,4)+R(w/2-30,-h-30,40,h+30,c,4)+P(`M${-w/2-16} ${-h-30} L${-w/2+10} ${-h-70} L${-w/2+36} ${-h-30}Z`,'#b48cf2')+P(`M${w/2-36} ${-h-30} L${w/2-10} ${-h-70} L${w/2+16} ${-h-30}Z`,'#b48cf2')+P(`M-22 0 V-40 A22 22 0 0 1 22 -40 V0Z`,'#8a5a32',3.5)+P(`M${-w/2+10} ${-h-70} v-24 l18 7 -18 7`,'#ffd23f',3);break;
  case 'arch':g=P(`M${-w/2} 0 V${-h} H${w/2} V0 H${w/2-30} V${-h+40} A${w/2-30} 40 0 0 0 ${-w/2+30} ${-h+40} V0Z`,c)+R(-w/2-6,-h-26,w+12,30,'#fff',6)+T(0,-h-4,'GO!',22,'#e8453c')+[...Array(5)].map((_,i)=>P(`M${-60+i*30} ${-h-26} v-30 l14 6 -14 6`,['#e8453c','#ffd23f','#3fb68b','#5bc0eb','#ff8fb3'][i],2.5)).join('');break;
  case 'house':g=R(-w/2+10,-h+10,w-20,h-10,'#ffe2a8',4)+P(`M${-w/2-6} ${-h+14} L0 ${-h-40} L${w/2+6} ${-h+14}Z`,c)+door(-26)+wins(32)+C(44,-h-10,16,'#d4f1ff',4)+P(`M56 ${-h+2} l14 14`,undefined,6);break;
  case 'barn':g=P(`M${-w/2} 0 V${-h+20} L${-w/2+20} ${-h-10} L0 ${-h-34} L${w/2-20} ${-h-10} L${w/2} ${-h+20} V0Z`,c)+P(`M${-w/2-6} ${-h+22} L${-w/2+18} ${-h-14} L0 ${-h-40} L${w/2-18} ${-h-14} L${w/2+6} ${-h+22}`,'none',8)+R(-30,-70,60,70,'#fff',3,3.5)+P('M-30 -70 L30 0 M30 -70 L-30 0',undefined,3)+R(-16,-h+6,32,26,'#fff',3,3);break;
  case 'clinic':g=R(-w/2,-h,w,h,'#fff',4)+R(-w/2-6,-h-14,w+12,18,c,4)+R(-14,-h+12,28,40,'#e8453c',3,3)+R(-26,-h+24,52,16,'#e8453c',3,3)+door(0)+wins(-48)+wins(48);break;
  case 'busstop':g=R(-w/2,-h+30,12,h-30,'#9aa3ad',3,3)+R(w/2-12,-h+30,12,h-30,'#9aa3ad',3,3)+R(-w/2-10,-h+18,w+20,20,c,6)+R(-50,-46,100,12,'#8a5a32',4,3)+C(w/2+20,-h+10,18,'#fff',3.5)+T(w/2+20,-h+17,'B',20,'#3567c9');break;
  case 'tower':g=R(-40,-h-20,80,h+20,c,6)+[[-24,-h+2],[8,-h+30],[-20,-50]].map(([a,b])=>R(a,b,26,26,'#fff',5,3)+C(a+13,b+13,3.5,K,0)).join('')+P(`M-50 ${-h-20} H50 L40 ${-h-44} H-40Z`,'#fff')+door(0);break;
  case 'pond':g=E(0,-24,w/2+10,40,'#5bc0eb')+E(-30,-30,20,9,'#3fb68b',3)+E(26,-18,18,8,'#3fb68b',3)+E(40,-38,14,6,'#3fb68b',3);break;
  case 'dock':g=E(0,-24,w/2+10,40,'#5bc0eb')+R(-70,-44,80,16,'#c9743b',3,3)+R(-60,-28,8,26,'#8a5a32',2,3)+R(-10,-28,8,26,'#8a5a32',2,3)+P('M20 -40 q30 -10 40 10',undefined,2)+C(60,-28,5,'#e8453c',2.5);break;}
 if(kind==='pond'||kind==='dock')g+=ic(id,0,-30,46);else if(!['shop','museum'].includes(kind))g+=`<g>${C(w/2-4,-h-4,22,'#fff',3.5)}${ic(id,w/2-4,-h-4,30)}</g>`;
 return`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="4" rx="${w/2+14}" ry="10" fill="rgba(0,0,0,.12)"/>${g}</g>`}
/* nhãn tên trạm */
const tag=(x,y,n,vn,en,c,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${R(-112,0,224,52,'#fff',14,3.5)}${C(-88,26,18,c,3)}${T(-88,33,n,18,'#fff')}${T(12,24,vn,17,K,'middle',900)}${T(12,43,en,12,c,'middle',800)}</g>`;
const tree=(x,y,s=1,c='#4cc27a')=>`<g transform="translate(${x} ${y}) scale(${s})">${R(-8,-30,16,32,'#8a5a32',3,3)}${C(0,-52,30,c,3.5)}${C(-18,-38,18,c,3.5)}${C(18,-38,18,c,3.5)}</g>`;
const pine=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${R(-6,-16,12,18,'#8a5a32',3,3)}${P('M-28 -14 L0 -70 L28 -14Z','#2f9e6a',3.5)}${P('M-22 -40 L0 -86 L22 -40Z','#3fb68b',3.5)}</g>`;
const flowers=(x,y,c='#ff8fb3')=>[0,1,2,3,4].map(i=>E(x+Math.cos(i*1.26)*8,y+Math.sin(i*1.26)*8,6,6,c,2.2)).join('')+C(x,y,4,'#ffd23f',2);
const cloud=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${E(0,0,60,22,'#fff',3.5)}${E(-30,-12,30,20,'#fff',3.5)}${E(20,-18,34,24,'#fff',3.5)}${E(0,2,58,18,'#fff',0)}</g>`;
const me=(x,y,h)=>IMG(GZ.url({hair:'pig',hairC:'#1f1a17',top:'stripe',topC:'#fff',top2:'#e8453c',bottom:'skirt',pantsC:'#3567c9',shoe:'#ff8fb3',face:'happy',acc:['clip']},'full'),x-h*.29,y-h,h*.58,h);
const title=(t,sub)=>R(30,24,420,92,'#fff',20,4.5)+T(240,70,t,40,'#e8453c')+T(240,100,sub,17,K,'middle',800);
const out=(id,s)=>document.getElementById(id).insertAdjacentHTML('beforeend',`<svg viewBox="0 0 1600 900" width="1600" height="900">${s}</svg>`);


window.A2={S,K,R,P,C,E,T,IMG,ppl,plant,bush,lamp,frame,win,FOOD,plate,table,bubble,G,waiter,waiter2,chef,chef2,W2,tray,svg,room,sign,shelf,BOWL,GLASS,BOTTLE,CUP,PLATEs,stove,knives,stool,register,showcase,lantern,fruitBasket,blender,levelTag,IT,cart,basket,crate,conveyor,sizeTag,fitroom,rack,hanger,mirror,mannequin,IC,ic,GM,bld,tag,tree,pine,flowers,cloud,me,title};
})();
