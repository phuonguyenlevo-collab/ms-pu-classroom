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
  if(check){let q='';for(let i=0;i<12;i++)for(let j=0;j<4;j++)if((i+j)%2)q+=`<rect x="${x-120+i*20}" y="${y+j*18}" width="20" height="18" fill="${cloth}" opacity=".9"/>`;s+=`<g clip-path="url(#cp${x}${y})"><rect x="${x-120}" y="${y}" width="240" height="72" fill="#fff"/>${q}</g>`+P(`M${x-120} ${y} H${x+120} L${x+112} ${y+70} H${x-112}Z`)}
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
 {hair:'bowl',hairC:'#4a3326',top:'check',topC:'#fff',top2:'#3567c9',face:'ok',skin:'#e8b48c'}];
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
 s+=R(-5,412,1210,300,floor,0);for(let y=440;y<700;y+=46)s+=P(`M0 ${y} H1200`,undefined,2.5);for(let i=0;i<30;i++)s+=P(`M${(i*173)%1200} ${440+((i*3)%6)*46} v46`,undefined,2.5);return s};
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
