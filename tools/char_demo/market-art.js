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
