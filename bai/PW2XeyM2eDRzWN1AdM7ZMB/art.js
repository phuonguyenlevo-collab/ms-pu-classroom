/* Flyers picture book · bộ vẽ tranh (nhân vật + đồ vật + phông nền), tất cả là SVG tự vẽ
   Twemoji (CC-BY 4.0) dùng cho một số đồ vật nhỏ: img/<codepoint>.svg */
(function(){
const INK='#4a2410';
const cp=e=>{const a=[...e].map(c=>c.codePointAt(0).toString(16));return (a.includes('200d')?a:a.filter(x=>x!=='fe0f')).join('-')};
let UID=0;
const HAIR={black:'#2b1d16',brown:'#7a4421',blonde:'#f4c84a',red:'#d2571f',grey:'#bdb7b0',white:'#f1eee8',dark:'#3d2618'};
const SKIN={l:'#f8d6b4',m:'#e9b48a',d:'#a8693f'};
const S=(o,k,d)=>o[k]==null?d:o[k];

/* ---------- person ---------- origin: feet centre (0,0); kid ≈ 250 tall, adult ≈ 330 */
function person(o){
 const id='p'+(++UID);
 const A=o.age==='adult'||o.age==='old';
 const hr=A?31:36, hx=0, hy=A?-282:-200;
 const neck=hy+hr-6, by=neck+4, bodyH=A?106:72, ly=by+bodyH, legH=A?(o.age==='old'?118:122):82;
 const bw=A?(o.fat?66:56):50;
 const skin=SKIN[o.skin||'l'], hc=HAIR[o.hair||'brown']||o.hair, top=o.top||'#e0533d', bot=o.bot||'#3e5c9a';
 let defs='',out='';
 const fillOf=(col,pat,pc)=>{if(!pat)return col;const pid=id+pat+(pc||'').replace('#','');
  if(pat==='stripe')defs+=`<pattern id="${pid}" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="${col}"/><rect y="0" width="14" height="6" fill="${pc||'#fff'}"/></pattern>`;
  if(pat==='spot')defs+=`<pattern id="${pid}" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="${col}"/><circle cx="5" cy="5" r="3.4" fill="${pc||'#fff'}"/><circle cx="14" cy="14" r="3.4" fill="${pc||'#fff'}"/></pattern>`;
  if(pat==='check')defs+=`<pattern id="${pid}" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="${col}"/><rect width="8" height="8" fill="${pc||'#fff'}" opacity=".55"/><rect x="8" y="8" width="8" height="8" fill="${pc||'#fff'}" opacity=".55"/></pattern>`;
  return `url(#${pid})`};
 const tf=fillOf(top,o.tpat,o.tpc), bf=fillOf(bot,o.bpat,o.bpc);
 const st=`stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
 const pose=o.pose||'down';
 // ---- back hair (behind head/body)
 const hairBack=()=>{const h=o.hs||'short';let s='';
  if(h==='long')s=`<path d="M${-hr-4} ${hy-6} Q${-hr-8} ${hy+70} ${-hr+2} ${hy+hr+60} L${hr-2} ${hy+hr+60} Q${hr+8} ${hy+70} ${hr+4} ${hy-6} Z" fill="${hc}" ${st}/>`;
  if(h==='longcurly'){for(let i=0;i<9;i++){const yy=hy-4+i*14;s+=`<circle cx="${-hr-2+(i%2)*4}" cy="${yy}" r="15" fill="${hc}" ${st}/><circle cx="${hr+2-(i%2)*4}" cy="${yy}" r="15" fill="${hc}" ${st}/>`}}
  if(h==='bob')s=`<path d="M${-hr-6} ${hy-4} L${-hr-6} ${hy+hr+4} Q0 ${hy+hr+14} ${hr+6} ${hy+hr+4} L${hr+6} ${hy-4} Z" fill="${hc}" ${st}/>`;
  if(h==='ponytail')s=`<path d="M${hr-6} ${hy-18} q46 6 30 64 q-6 18 -16 10 q10 -40 -20 -50 Z" fill="${hc}" ${st}/>`;
  if(h==='plaits'){[-1,1].forEach(sd=>{for(let i=0;i<5;i++)s+=`<ellipse cx="${sd*(hr+2)}" cy="${hy+10+i*15}" rx="9" ry="10" fill="${hc}" ${st}/>`;s+=`<circle cx="${sd*(hr+2)}" cy="${hy+86}" r="5" fill="${o.bow||'#e0533d'}" ${st}/>`})}
  if(h==='curly'&&!A){}
  return s};
 // ---- front hair
 const hairFront=()=>{const h=o.hs||'short';let s='';
  if(h==='bald'){if(o.age==='old')s=`<path d="M${-hr} ${hy+4} q4 -16 12 -18 M${hr} ${hy+4} q-4 -16 -12 -18" fill="none" stroke="${hc}" stroke-width="9" stroke-linecap="round"/>`;return s}
  if(h==='curly'||h==='longcurly'){for(let i=0;i<9;i++){const a=Math.PI*(1.05+i*0.11);s+=`<circle cx="${hx+Math.cos(a)*(hr-2)}" cy="${hy+Math.sin(a)*(hr-2)-2}" r="${h==='curly'?13:14}" fill="${hc}" ${st}/>`}return s}
  if(h==='spiky'){let d=`M${-hr-2} ${hy+2}`;for(let i=0;i<7;i++){const x1=-hr+i*(2*hr/7)+hr/7,x2=-hr+(i+1)*(2*hr/7);d+=` L${x1} ${hy-hr-14+(i%2)*6} L${x2} ${hy-hr+6}`}d+=` L${hr+2} ${hy+2} Q0 ${hy-12} ${-hr-2} ${hy+2}Z`;return `<path d="${d}" fill="${hc}" ${st}/>`}
  const fr=h==='fringe'||h==='bob'?`Q0 ${hy-4} ${-hr-1} ${hy-2}`:`Q${-6} ${hy-22} ${-hr-1} ${hy+4}`;
  s=`<path d="M${-hr-1} ${hy+4} Q${-hr} ${hy-hr-10} 0 ${hy-hr-4} Q${hr} ${hy-hr-10} ${hr+1} ${hy+4} ${h==='fringe'||h==='bob'?`L${hr+1} ${hy-2}`:''} ${fr} Z" fill="${hc}" ${st}/>`;
  if(h==='bun')s+=`<circle cx="0" cy="${hy-hr-12}" r="15" fill="${hc}" ${st}/>`;
  return s};
 // ---- face
 const face=()=>{const f=o.feel||'happy';const ey=hy+4,ex=hr*.38;let s='';
  const eye=(x)=>{if(f==='tired'||f==='bored')return `<path d="M${x-7} ${ey} q7 4 14 0" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
   if(f==='happy2'||f==='laugh')return `<path d="M${x-7} ${ey+2} q7 -9 14 0" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
   const r=(f==='surprised'||f==='frightened')?6:5;return `<ellipse cx="${x}" cy="${ey}" rx="${r-1}" ry="${r}" fill="${INK}"/><circle cx="${x+1.5}" cy="${ey-2}" r="1.6" fill="#fff"/>`};
  s+=eye(-ex)+eye(ex);
  // brows
  const bb=(x,sd)=>{let y1=ey-13,y2=ey-13;if(f==='angry'){y1=ey-16;y2=ey-9;}if(f==='worried'||f==='sad'||f==='frightened'){y1=ey-10;y2=ey-17}if(f==='surprised'){y1=ey-19;y2=ey-19}
   return `<path d="M${x-sd*8} ${y1} L${x+sd*6} ${y2}" stroke="${hc==='#f1eee8'?'#9b8f86':INK}" stroke-width="3.2" stroke-linecap="round"/>`};
  if(o.age==='old'||f!=='happy')s+=bb(-ex,-1)+bb(ex,1);
  // cheeks
  s+=`<ellipse cx="${-hr*.62}" cy="${ey+12}" rx="7" ry="4.5" fill="${f==='angry'?'#e0533d':'#f39a8f'}" opacity="${f==='angry'?.75:.55}"/><ellipse cx="${hr*.62}" cy="${ey+12}" rx="7" ry="4.5" fill="${f==='angry'?'#e0533d':'#f39a8f'}" opacity="${f==='angry'?.75:.55}"/>`;
  const my=ey+18;
  if(f==='happy')s+=`<path d="M-10 ${my-2} Q0 ${my+9} 10 ${my-2}" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
  if(f==='excited'||f==='laugh'||f==='happy2')s+=`<path d="M-12 ${my-3} Q0 ${my+15} 12 ${my-3} Z" fill="#9b2b1b" ${st}/><path d="M-6 ${my+6} q6 4 12 0" fill="#f37b7b"/>`;
  if(f==='sad')s+=`<path d="M-9 ${my+5} Q0 ${my-4} 9 ${my+5}" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M${ex+2} ${ey+7} q-5 9 0 13 q5 -4 0 -13Z" fill="#5fb3f0"/>`;
  if(f==='angry')s+=`<path d="M-10 ${my+4} Q0 ${my-3} 10 ${my+4}" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
  if(f==='surprised'||f==='frightened')s+=`<ellipse cx="0" cy="${my+2}" rx="6" ry="8" fill="#9b2b1b" ${st}/>`;
  if(f==='frightened')s+=`<path d="M${hr-4} ${hy-10} q-5 9 0 13 q5 -4 0 -13Z" fill="#9fd3f7"/>`;
  if(f==='worried')s+=`<path d="M-10 ${my+2} q5 -5 10 0 q5 5 10 0" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/><path d="M${hr-4} ${hy-10} q-5 9 0 13 q5 -4 0 -13Z" fill="#9fd3f7"/>`;
  if(f==='tired'||f==='bored')s+=`<path d="M-7 ${my+2} L7 ${my+2}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
  if(f==='tired')s+=`<text x="${hr}" y="${hy-hr}" font-family="Be Vietnam Pro,sans-serif" font-weight="800" font-size="22" fill="#5a7bd0">z<tspan font-size="16" dy="-10">z</tspan></text>`;
  return s};
 // ---- legs & shoes
 const legs=()=>{const L=o.leg||'trousers';const lw=A?17:15, gap=A?13:12;let s='';
  const shoe=c=>`<ellipse cx="${-gap}" cy="-4" rx="${lw}" ry="8" fill="${c}" ${st}/><ellipse cx="${gap}" cy="-4" rx="${lw}" ry="8" fill="${c}" ${st}/>`;
  if(o.sit){return ''}
  if(L==='trousers'||L==='jeans')s+=`<path d="M${-bw/2} ${ly} L${bw/2} ${ly} L${gap+lw-2} -8 L${2} -8 L0 ${ly+20} L${-2} -8 L${-gap-lw+2} -8 Z" fill="${bf}" ${st}/>`;
  else{const sk=o.tights?fillOf(o.tights,o.tpat2,o.tpc2):skin;s+=`<rect x="${-gap-lw/2}" y="${ly}" width="${lw}" height="${-ly-6}" fill="${sk}" ${st}/><rect x="${gap-lw/2}" y="${ly}" width="${lw}" height="${-ly-6}" fill="${sk}" ${st}/>`;
   if(L==='shorts')s+=`<path d="M${-bw/2} ${ly-4} L${bw/2} ${ly-4} L${bw/2+2} ${ly+30} L2 ${ly+30} L0 ${ly+12} L-2 ${ly+30} L${-bw/2-2} ${ly+30} Z" fill="${bf}" ${st}/>`;
   if(L==='skirt')s+=`<path d="M${-bw/2+2} ${ly-6} L${bw/2-2} ${ly-6} L${bw/2+16} ${ly+38} L${-bw/2-16} ${ly+38} Z" fill="${bf}" ${st}/>`}
  s+=shoe(o.shoe||'#4a2410');return s};
 // ---- body
 const body=()=>{let s='';const dress=o.leg==='dress';
  if(dress)s+=`<path d="M${-bw/2} ${by+8} Q${-bw/2} ${by-2} ${-bw/2+12} ${by} L${bw/2-12} ${by} Q${bw/2} ${by-2} ${bw/2} ${by+8} L${bw/2+20} ${ly+40} L${-bw/2-20} ${ly+40} Z" fill="${tf}" ${st}/>`;
  else s+=`<path d="M${-bw/2} ${by+10} Q${-bw/2} ${by} ${-bw/2+12} ${by} L${bw/2-12} ${by} Q${bw/2} ${by} ${bw/2} ${by+10} L${bw/2} ${ly+(o.coat?22:4)} L${-bw/2} ${ly+(o.coat?22:4)} Z" fill="${tf}" ${st}/>`;
  if(o.coat)s+=`<path d="M0 ${by+4} L0 ${ly+20}" stroke="${INK}" stroke-width="2.5"/><circle cx="6" cy="${by+26}" r="3" fill="${INK}"/><circle cx="6" cy="${by+46}" r="3" fill="${INK}"/>`;
  if(o.apron)s+=`<path d="M${-bw/2+8} ${by+16} L${bw/2-8} ${by+16} L${bw/2-4} ${ly+28} L${-bw/2+4} ${ly+28} Z" fill="${o.apron}" ${st}/>`;
  if(o.tie)s+=`<path d="M0 ${by+2} l-6 8 l6 40 l6 -40 Z" fill="${o.tie}" ${st}/>`;
  if(o.badge)s+=`<path d="M${-bw/2+12} ${by+22} l6 -4 l6 4 l-1 9 l-5 4 l-5 -4 Z" fill="#f4c84a" ${st}/>`;
  if(o.scarf)s+=`<path d="M${-bw/2+4} ${by-2} Q0 ${by+14} ${bw/2-4} ${by-2} L${bw/2-4} ${by+8} Q0 ${by+24} ${-bw/2+4} ${by+8} Z M${bw/2-18} ${by+12} l4 34 l12 -2 l-4 -34 Z" fill="${o.scarf}" ${st}/>`;
  if(o.neck)s+=`<path d="M-14 ${by+2} Q0 ${by+22} 14 ${by+2}" fill="none" stroke="${o.neck}" stroke-width="5" stroke-dasharray="1 7" stroke-linecap="round"/>`;
  return s};
 // ---- arms
 const sh=by+12, armL=A?92:72;
 const arms=()=>{let s='';const aw=A?15:13;
  const arm=(sd,ang)=>{const r=ang*Math.PI/180;const x2=sd*(bw/2)+Math.sin(r)*armL*sd, y2=sh+Math.cos(r)*armL;
   return {p:`<path d="M${sd*(bw/2-6)} ${sh} L${x2} ${y2}" stroke="${INK}" stroke-width="${aw+6}" stroke-linecap="round"/><path d="M${sd*(bw/2-6)} ${sh} L${x2} ${y2}" stroke="${o.sleeve||top}" stroke-width="${aw}" stroke-linecap="round"/><circle cx="${x2}" cy="${y2+2}" r="${aw*(o.glove?.8:.62)}" fill="${o.glove||skin}" ${st}/>`,x:x2,y:y2}};
  let L,R;
  if(pose==='wave'){L=arm(-1,18);R=arm(1,160)}
  else if(pose==='up'){L=arm(-1,160);R=arm(1,160)}
  else if(pose==='hold'){L=arm(-1,55);R=arm(1,55)}
  else if(pose==='holdR'){L=arm(-1,14);R=arm(1,70)}
  else if(pose==='holdL'){L=arm(-1,70);R=arm(1,14)}
  else if(pose==='hug'){L=arm(-1,40);R=arm(1,40)}
  else {L=arm(-1,14);R=arm(1,14)}
  s+=L.p+R.p;person.hand={L,R};return s};
 // ---- hats/extras on head
 const hat=()=>{const h=o.hat;if(!h)return'';const t=hy-hr;
  if(h==='woolly')return `<path d="M${-hr-3} ${hy-6} Q${-hr} ${t-16} 0 ${t-14} Q${hr} ${t-16} ${hr+3} ${hy-6} Z" fill="${o.hatc||'#e0533d'}" ${st}/><rect x="${-hr-5}" y="${hy-14}" width="${2*hr+10}" height="12" rx="6" fill="#fff" ${st}/><circle cx="0" cy="${t-18}" r="10" fill="#fff" ${st}/>`;
  if(h==='cap')return `<path d="M${-hr} ${hy-4} Q${-hr} ${t-10} 0 ${t-8} Q${hr} ${t-10} ${hr} ${hy-4} Z" fill="${o.hatc||'#3e5c9a'}" ${st}/><path d="M${hr-4} ${hy-6} q26 0 32 6 l-34 2 Z" fill="${o.hatc||'#3e5c9a'}" ${st}/>`;
  if(h==='police')return `<path d="M${-hr-4} ${hy-8} L${hr+4} ${hy-8} L${hr+10} ${t-12} L${-hr-10} ${t-12} Z" fill="#203a6b" ${st}/><rect x="${-hr-4}" y="${hy-14}" width="${2*hr+8}" height="10" fill="#111" ${st}/><path d="M-6 ${t-4} l6 -6 l6 6 l-6 7 Z" fill="#f4c84a" ${st}/>`;
  if(h==='chef')return `<path d="M${-hr+4} ${hy-10} L${-hr+2} ${t-6} Q${-hr-14} ${t-40} 0 ${t-34} Q${hr+14} ${t-40} ${hr-2} ${t-6} L${hr-4} ${hy-10} Z" fill="#fff" ${st}/>`;
  if(h==='crown')return `<path d="M${-hr+4} ${t+8} L${-hr+2} ${t-22} L${-hr/2} ${t-6} L0 ${t-28} L${hr/2} ${t-6} L${hr-2} ${t-22} L${hr-4} ${t+8} Z" fill="#f4c84a" ${st}/><circle cx="0" cy="${t-2}" r="4" fill="#e0533d"/><circle cx="${-hr/2}" cy="${t+2}" r="3" fill="#3e9ad0"/><circle cx="${hr/2}" cy="${t+2}" r="3" fill="#3e9ad0"/>`;
  if(h==='party')return `<path d="M-16 ${t+4} L0 ${t-44} L16 ${t+4} Z" fill="${o.hatc||'#8e5bd0'}" ${st}/><circle cx="0" cy="${t-46}" r="6" fill="#f4c84a" ${st}/><path d="M-10 ${t-10} l20 -6 M-6 ${t-24} l12 -4" stroke="#fff" stroke-width="3"/>`;
  if(h==='helmet')return `<path d="M${-hr-5} ${hy-2} Q${-hr-4} ${t-14} 0 ${t-12} Q${hr+4} ${t-14} ${hr+5} ${hy-2} Z" fill="${o.hatc||'#f4c84a'}" ${st}/>`;
  if(h==='beret')return `<ellipse cx="-4" cy="${t+2}" rx="${hr+6}" ry="12" fill="${o.hatc||'#8e2b4f'}" ${st}/><circle cx="-4" cy="${t-10}" r="4" fill="${o.hatc||'#8e2b4f'}" ${st}/>`;
  return ''};
 const extra=()=>{let s='';
  if(o.beard)s+=`<path d="M${-hr+4} ${hy+8} Q${-hr+2} ${hy+hr+22} 0 ${hy+hr+24} Q${hr-2} ${hy+hr+22} ${hr-4} ${hy+8} Q${hr-12} ${hy+30} 0 ${hy+28} Q${-hr+12} ${hy+30} ${-hr+4} ${hy+8} Z" fill="${hc}" ${st}/>`;
  if(o.tache)s+=`<path d="M-15 ${hy+19} Q-8 ${hy+12} 0 ${hy+18} Q8 ${hy+12} 15 ${hy+19} Q8 ${hy+24} 0 ${hy+21} Q-8 ${hy+24} -15 ${hy+19}Z" fill="${hc}" ${st}/>`;
  if(o.glasses)s+=`<circle cx="${-hr*.38}" cy="${hy+4}" r="10" fill="rgba(255,255,255,.35)" stroke="${o.glasses===true?INK:o.glasses}" stroke-width="3"/><circle cx="${hr*.38}" cy="${hy+4}" r="10" fill="rgba(255,255,255,.35)" stroke="${o.glasses===true?INK:o.glasses}" stroke-width="3"/><path d="M${-hr*.38+10} ${hy+3} L${hr*.38-10} ${hy+3}" stroke="${o.glasses===true?INK:o.glasses}" stroke-width="3"/>`;
  if(o.ear)s+=`<circle cx="${-hr+1}" cy="${hy+18}" r="4" fill="${o.ear}" ${st}/><circle cx="${hr-1}" cy="${hy+18}" r="4" fill="${o.ear}" ${st}/>`;
  if(o.plaster)s+=`<rect x="${hr*.2}" y="${hy-18}" width="18" height="8" rx="3" fill="#f2c79c" stroke="${INK}" stroke-width="2" transform="rotate(-20 ${hr*.2} ${hy-18})"/>`;
  return s};
 const bag=()=>o.bag?`<rect x="${-bw/2-16}" y="${by-6}" width="${bw+32}" height="${bodyH+14}" rx="16" fill="${o.bag}" ${st}/><rect x="${-bw/2-16}" y="${by+bodyH-30}" width="14" height="30" rx="5" fill="${o.bag}" ${st}/><rect x="${bw/2+2}" y="${by+bodyH-30}" width="14" height="30" rx="5" fill="${o.bag}" ${st}/>`:'';
 const straps=()=>o.bag?`<path d="M${-bw/2+10} ${by} L${-bw/2+12} ${by+bodyH-6} M${bw/2-10} ${by} L${bw/2-12} ${by+bodyH-6}" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M${-bw/2+10} ${by} L${-bw/2+12} ${by+bodyH-6} M${bw/2-10} ${by} L${bw/2-12} ${by+bodyH-6}" stroke="${o.bag}" stroke-width="6" stroke-linecap="round"/>`:'';
 // assemble (order: back hair, bag, legs, body, arms, neck/head, face, front hair, hat)
 const ar=arms();
 out+=hairBack()+bag()+legs()+body()+straps()+ar;
 out+=`<rect x="-8" y="${neck-4}" width="16" height="14" fill="${skin}"/>`;
 out+=`<circle cx="0" cy="${hy}" r="${hr}" fill="${skin}" ${st}/>`;
 out+=`<ellipse cx="${-hr+1}" cy="${hy+6}" rx="6" ry="8" fill="${skin}" ${st}/><ellipse cx="${hr-1}" cy="${hy+6}" rx="6" ry="8" fill="${skin}" ${st}/>`;
 out+=`<circle cx="0" cy="${hy}" r="${hr-1.5}" fill="${skin}"/>`;
 out+=extra()+face()+hairFront()+hat()+(o.glasses?'':'');
 if(o.glasses){/* glasses above hair fringe */}
 let held='';
 if(o.hold){const H=person.hand[o.holdHand||'R'];const sz=o.holdSize||56;held=`<image href="img/${cp(o.hold)}.svg" x="${H.x-sz/2+(o.holdDx||0)}" y="${H.y-sz/2+(o.holdDy||-6)}" width="${sz}" height="${sz}"/>`}
 if(o.holdSvg){const H=person.hand[o.holdHand||'R'];held+=`<g transform="translate(${H.x+(o.holdDx||0)} ${H.y+(o.holdDy||0)})">${o.holdSvg}</g>`}
 return {svg:`<defs>${defs}</defs>${out}${held}`,h:-(hy-hr-(o.hat?40:14)),w:bw+80};
}

/* ---------- drawn objects (each returns svg centred at 0,0 roughly within box) ---------- */
const st=`stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
const OBJ={
 fridge:()=>`<rect x="-70" y="-190" width="140" height="190" rx="14" fill="#f4f7f8" ${st}/><path d="M-70 -120 H70" stroke="${INK}" stroke-width="3"/><rect x="-60" y="-160" width="8" height="30" rx="4" fill="#bfc9cc" ${st}/><rect x="-60" y="-104" width="8" height="40" rx="4" fill="#bfc9cc" ${st}/><circle cx="30" cy="-160" r="8" fill="#e0533d"/><rect x="10" y="-100" width="34" height="26" fill="#fff" stroke="#c9b28a" stroke-width="2" transform="rotate(6 20 -90)"/>`,
 pepper:()=>`<path d="M-14 0 L-16 -50 Q-16 -66 0 -68 Q16 -66 16 -50 L14 0 Z" fill="#5a4033" ${st}/><circle cx="-4" cy="-58" r="2" fill="#fff"/><circle cx="4" cy="-60" r="2" fill="#fff"/><circle cx="0" cy="-52" r="2" fill="#fff"/>`,
 salt:()=>`<path d="M-14 0 L-16 -50 Q-16 -66 0 -68 Q16 -66 16 -50 L14 0 Z" fill="#fff" ${st}/><circle cx="-4" cy="-58" r="2" fill="${INK}"/><circle cx="4" cy="-60" r="2" fill="${INK}"/><circle cx="0" cy="-52" r="2" fill="${INK}"/><text x="0" y="-18" text-anchor="middle" font-family="Be Vietnam Pro,Arial,sans-serif" font-weight="800" font-size="16" fill="${INK}">S</text>`,
 flour:()=>`<path d="M-46 0 L-50 -96 Q-40 -110 -30 -100 Q-16 -112 0 -100 Q16 -112 30 -100 Q40 -110 50 -96 L46 0 Z" fill="#f3e8d3" ${st}/><text x="0" y="-40" text-anchor="middle" font-family="Be Vietnam Pro,Arial,sans-serif" font-weight="800" font-size="20" fill="#8f0500">FLOUR</text><path d="M-30 -70 H30" stroke="#c9b28a" stroke-width="3"/>`,
 jar:(c,l)=>`<rect x="-30" y="-74" width="60" height="74" rx="12" fill="${c}" ${st}/><rect x="-34" y="-88" width="68" height="18" rx="5" fill="#f4f7f8" ${st}/><rect x="-24" y="-52" width="48" height="26" rx="5" fill="#fff" ${st}/><text x="0" y="-33" text-anchor="middle" font-family="Be Vietnam Pro,Arial,sans-serif" font-weight="800" font-size="14" fill="${INK}">${l}</text>`,
 medicine:()=>`<rect x="-26" y="-70" width="52" height="70" rx="8" fill="#ffffff" ${st}/><rect x="-20" y="-86" width="40" height="18" rx="4" fill="#e0533d" ${st}/><path d="M-8 -40 h16 M0 -48 v16" stroke="#e0533d" stroke-width="6" stroke-linecap="round"/>`,
 cooker:()=>`<rect x="-110" y="-130" width="220" height="130" rx="10" fill="#d9dfe2" ${st}/><rect x="-90" y="-100" width="180" height="78" rx="8" fill="#3b3b3b" ${st}/><circle cx="-80" cy="-116" r="6" fill="${INK}"/><circle cx="-60" cy="-116" r="6" fill="${INK}"/>`,
 pot:()=>`<path d="M-60 -70 H60 L54 0 H-54 Z" fill="#c45b3a" ${st}/><rect x="-66" y="-78" width="132" height="12" rx="6" fill="#a54a2f" ${st}/><path d="M-20 -96 q10 -14 0 -28 M10 -96 q10 -14 0 -28 M36 -96 q10 -14 0 -28" fill="none" stroke="#bcbcbc" stroke-width="5" stroke-linecap="round" opacity=".8"/>`,
 table:(w=420,c='#c98b4a')=>`<rect x="${-w/2}" y="-14" width="${w}" height="22" rx="6" fill="${c}" ${st}/><path d="M${-w/2+24} 8 V110 M${w/2-24} 8 V110" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`,
 shelf:(w=240)=>`<rect x="${-w/2}" y="-10" width="${w}" height="14" rx="4" fill="#b07a45" ${st}/><path d="M${-w/2+20} 4 l0 18 l16 -18 M${w/2-20} 4 l0 18 l-16 -18" fill="none" stroke="${INK}" stroke-width="4"/>`,
 plate:()=>`<ellipse cx="0" cy="0" rx="58" ry="18" fill="#fff" ${st}/><ellipse cx="0" cy="-2" rx="38" ry="10" fill="#f3efe8"/>`,
 bridge:()=>`<path d="M-260 0 Q0 -150 260 0" fill="none" stroke="#8a5a2c" stroke-width="26"/><path d="M-260 0 Q0 -150 260 0" fill="none" stroke="${INK}" stroke-width="3" transform="translate(0 13)"/><path d="M-230 -70 Q0 -210 230 -70" fill="none" stroke="#8a5a2c" stroke-width="8"/>${[-200,-140,-80,-20,40,100,160].map(x=>{const t=(x+260)/520,y=-150*2*t*(1-t)*1.0;const y2=-140*2*((x+230)/460)*(1-(x+230)/460)*1.0-70;return `<path d="M${x} ${y} L${x} ${y2}" stroke="#8a5a2c" stroke-width="7"/>`}).join('')}`,
 gate:()=>`<rect x="-120" y="-130" width="12" height="130" fill="#6d7a80" ${st}/><rect x="108" y="-130" width="12" height="130" fill="#6d7a80" ${st}/>${Array.from({length:9},(_,i)=>`<path d="M${-96+i*24} -6 V-118" stroke="#55626a" stroke-width="6"/><circle cx="${-96+i*24}" cy="-122" r="5" fill="#55626a"/>`).join('')}<path d="M-108 -30 H108 M-108 -96 H108" stroke="#55626a" stroke-width="7"/>`,
 nest:()=>`<ellipse cx="0" cy="0" rx="56" ry="22" fill="#a0703c" ${st}/><path d="M-50 -4 q20 10 40 0 q20 10 50 -2 M-40 8 q30 8 70 -2" fill="none" stroke="#6f4a22" stroke-width="3"/><ellipse cx="-14" cy="-14" rx="11" ry="14" fill="#c7e6f5" ${st}/><ellipse cx="10" cy="-16" rx="11" ry="14" fill="#c7e6f5" ${st}/>`,
 cave:()=>`<path d="M-200 0 Q-210 -170 -60 -200 Q60 -230 170 -150 Q230 -80 220 0 Z" fill="#8c8c86" ${st}/><path d="M-90 0 Q-100 -120 0 -130 Q100 -120 90 0 Z" fill="#2a2522" ${st}/><path d="M-160 -60 l30 10 M140 -100 l26 12 M-30 -170 l30 -6" stroke="#6b6b66" stroke-width="5" stroke-linecap="round"/>`,
 castle:()=>`<rect x="-150" y="-180" width="300" height="180" fill="#d9cfc0" ${st}/>${[-150,-90,-30,30,90].map(x=>`<rect x="${x}" y="-200" width="30" height="24" fill="#d9cfc0" ${st}/>`).join('')}<rect x="-200" y="-260" width="80" height="260" fill="#cfc4b4" ${st}/><rect x="120" y="-260" width="80" height="260" fill="#cfc4b4" ${st}/><path d="M-210 -260 L-160 -330 L-110 -260 Z M110 -260 L160 -330 L210 -260 Z" fill="#8f0500" ${st}/><path d="M-40 0 V-80 Q0 -120 40 -80 V0 Z" fill="#6b3f1e" ${st}/><rect x="-172" y="-210" width="24" height="34" rx="12" fill="#3b2b20"/><rect x="148" y="-210" width="24" height="34" rx="12" fill="#3b2b20"/><path d="M-160 -330 V-370 l30 10 l-30 10" fill="#f4c84a" stroke="${INK}" stroke-width="3"/>`,
 compass:()=>`<circle r="74" fill="#fffbe9" ${st}/><path d="M0 -64 L12 -12 L0 0 L-12 -12 Z" fill="#8f0500" ${st}/><path d="M0 64 L12 12 L0 0 L-12 12 Z" fill="#fff" ${st}/><path d="M-64 0 L-12 -12 L0 0 L-12 12 Z M64 0 L12 -12 L0 0 L12 12 Z" fill="#c8913a" ${st}/>${[['N',0,-86],['S',0,104],['W',-96,8],['E',96,8]].map(([t,x,y])=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Be Vietnam Pro,Arial,sans-serif" font-weight="800" font-size="30" fill="${INK}">${t}</text>`).join('')}`,
 train:()=>`<rect x="-300" y="-110" width="190" height="100" rx="16" fill="#3e7bd0" ${st}/><rect x="-100" y="-110" width="190" height="100" rx="16" fill="#3e7bd0" ${st}/><path d="M100 -10 V-110 H200 Q260 -110 270 -50 L270 -10 Z" fill="#e0533d" ${st}/>${[-280,-220,-160,-80,-20,40].map(x=>`<rect x="${x}" y="-92" width="44" height="40" rx="8" fill="#cfe9fa" ${st}/>`).join('')}<rect x="190" y="-96" width="56" height="40" rx="8" fill="#cfe9fa" ${st}/>${[-260,-150,-60,50,140,230].map(x=>`<circle cx="${x}" cy="-6" r="16" fill="#333" ${st}/>`).join('')}`,
 postbox:()=>`<rect x="-34" y="-150" width="68" height="150" rx="10" fill="#c8201a" ${st}/><path d="M-34 -150 Q0 -190 34 -150 Z" fill="#c8201a" ${st}/><rect x="-22" y="-120" width="44" height="8" rx="4" fill="${INK}"/><text x="0" y="-70" text-anchor="middle" font-family="Be Vietnam Pro,Arial,sans-serif" font-weight="800" font-size="16" fill="#fff">POST</text>`,
 stamp:()=>`<rect x="-26" y="-32" width="52" height="64" fill="#fff" stroke="${INK}" stroke-width="3" stroke-dasharray="4 3"/><rect x="-18" y="-24" width="36" height="40" fill="#8fd18f"/><circle cx="0" cy="-6" r="9" fill="#f4c84a"/>`,
 postcard:()=>`<g transform="rotate(-8)"><rect x="-60" y="-40" width="120" height="80" rx="4" fill="#fff" ${st}/><rect x="-54" y="-34" width="56" height="68" fill="#7fc3ea"/><path d="M-54 34 l18 -28 l14 16 l12 -12 l12 24 Z" fill="#3f9a5a"/><circle cx="-14" cy="-18" r="8" fill="#f4c84a"/><path d="M10 -6 h40 M10 6 h40 M10 18 h30" stroke="#999" stroke-width="3"/><rect x="34" y="-34" width="18" height="22" fill="#e0533d" stroke="${INK}" stroke-width="2"/></g>`,
 envelope:()=>`<rect x="-50" y="-34" width="100" height="68" rx="4" fill="#fff6dc" ${st}/><path d="M-50 -34 L0 6 L50 -34" fill="none" stroke="${INK}" stroke-width="3"/><rect x="26" y="-28" width="18" height="22" fill="#3e7bd0" stroke="${INK}" stroke-width="2"/>`,
 car:(c='#3e7bd0')=>`<path d="M-150 -30 L-140 -80 Q-130 -100 -100 -100 L-60 -150 H70 L120 -100 Q160 -96 166 -66 L170 -30 Z" fill="${c}" ${st}/><path d="M-48 -140 H-4 V-104 H-80 Z M8 -140 H62 L98 -104 H8 Z" fill="#cfe9fa" ${st}/><circle cx="-90" cy="-26" r="30" fill="#333" ${st}/><circle cx="-90" cy="-26" r="12" fill="#bbb"/><circle cx="100" cy="-26" r="30" fill="#333" ${st}/><circle cx="100" cy="-26" r="12" fill="#bbb"/>`,
 board:(a,b)=>`<rect x="-200" y="-120" width="400" height="240" rx="10" fill="#2f6b4f" stroke="#8a5a2c" stroke-width="14"/>${a?`<text x="0" y="-20" text-anchor="middle" font-family="Be Vietnam Pro,Arial,sans-serif" font-weight="800" font-size="40" fill="#fff">${a}</text><text x="0" y="40" text-anchor="middle" font-family="Be Vietnam Pro,Arial,sans-serif" font-weight="800" font-size="34" fill="#ffe27a">${b||''}</text>`:''}`,
 sdesk:()=>`<rect x="-130" y="-150" width="260" height="18" rx="5" fill="#c98b4a" ${st}/><rect x="-118" y="-132" width="236" height="120" fill="#b07a45" ${st}/><path d="M-110 -12 V0 M110 -12 V0" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><rect x="-60" y="-168" width="80" height="18" rx="3" fill="#fff" ${st} transform="rotate(-4)"/><path d="M40 -152 l40 -14" stroke="#f4c84a" stroke-width="7" stroke-linecap="round"/>`,
 banner:(t,w=760)=>`<path d="M${-w/2} -40 H${w/2} L${w/2-30} 0 L${w/2} 40 H${-w/2} L${-w/2+30} 0 Z" fill="#8f0500" ${st}/><text x="0" y="14" text-anchor="middle" font-family="Be Vietnam Pro,Arial,sans-serif" font-weight="800" font-size="40" fill="#fff">${t}</text>`,
 lamp:(on)=>`<path d="M0 -60 V-20" stroke="${INK}" stroke-width="4"/><path d="M-40 10 Q-40 -24 0 -24 Q40 -24 40 10 Z" fill="${on?'#ffe27a':'#cfcfcf'}" ${st}/>${on?'<circle cx="0" cy="22" r="40" fill="#ffe27a" opacity=".25"/>':''}`,
 chair:(broken)=>broken?`<rect x="-40" y="-120" width="12" height="120" fill="#b07a45" ${st}/><rect x="-40" y="-60" width="90" height="12" fill="#b07a45" ${st} transform="rotate(14 -40 -60)"/><path d="M40 -36 L56 0" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M40 -36 L56 0" stroke="#b07a45" stroke-width="7" stroke-linecap="round"/><path d="M70 -14 l16 10 M74 0 l18 0" stroke="${INK}" stroke-width="3"/>`:`<rect x="-40" y="-120" width="12" height="120" fill="#b07a45" ${st}/><rect x="-40" y="-60" width="90" height="12" fill="#b07a45" ${st}/><rect x="38" y="-48" width="12" height="48" fill="#b07a45" ${st}/>`,
 desk:()=>`<rect x="-90" y="-70" width="180" height="16" rx="4" fill="#c98b4a" ${st}/><path d="M-76 -54 V0 M76 -54 V0" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`,
 easel:()=>`<path d="M-60 0 L-20 -230 M60 0 L20 -230 M0 -230 L0 0" stroke="#8a5a2c" stroke-width="10" stroke-linecap="round"/><rect x="-70" y="-220" width="140" height="120" fill="#fff" ${st}/><path d="M-60 -110 q30 -50 60 -20 q30 -40 50 10" fill="none" stroke="#3e7bd0" stroke-width="6"/><circle cx="30" cy="-185" r="14" fill="#f4c84a"/><path d="M-50 -160 h40 v30 h-40z" fill="#e0533d" opacity=".8"/>`,
 stage:()=>`<rect x="-480" y="-40" width="960" height="70" fill="#8a4a24" ${st}/><rect x="-480" y="-40" width="960" height="14" fill="#a86135"/>`,
 balloon:(c='#8e5bd0')=>`<path d="M0 0 q-8 40 6 80" fill="none" stroke="${INK}" stroke-width="2"/><ellipse cx="0" cy="-34" rx="30" ry="36" fill="${c}" ${st}/>`,
 octo:()=>`<path d="M0 60 q-6 60 10 120" fill="none" stroke="${INK}" stroke-width="2"/><path d="M-50 20 Q-60 -70 0 -74 Q60 -70 50 20 Z" fill="#b06cd8" ${st}/>${[-44,-24,-4,16,36].map((x,i)=>`<path d="M${x} 16 q${i%2?8:-8} 26 ${i%2?-4:4} 44" fill="none" stroke="#b06cd8" stroke-width="12" stroke-linecap="round"/>`).join('')}<circle cx="-16" cy="-20" r="9" fill="#fff" ${st}/><circle cx="16" cy="-20" r="9" fill="#fff" ${st}/><circle cx="-14" cy="-19" r="4" fill="${INK}"/><circle cx="18" cy="-19" r="4" fill="${INK}"/><path d="M-10 2 q10 10 20 0" fill="none" stroke="${INK}" stroke-width="3"/>`,
 snowman:()=>`<circle cx="0" cy="-50" r="56" fill="#fff" ${st}/><circle cx="0" cy="-140" r="40" fill="#fff" ${st}/><path d="M0 -136 l34 8 l-34 6 Z" fill="#f08a24" ${st}/><circle cx="-14" cy="-150" r="5" fill="${INK}"/><circle cx="12" cy="-152" r="5" fill="${INK}"/><path d="M-30 -104 Q0 -90 30 -104 L34 -94 Q0 -76 -34 -94Z M14 -96 l6 40 l14 -4 l-6 -38Z" fill="#e0533d" ${st}/><path d="M-32 -178 h64 v-40 h-64z M-46 -178 h92" fill="#2b2b2b" stroke="${INK}" stroke-width="6"/><circle cx="0" cy="-60" r="5" fill="${INK}"/><circle cx="0" cy="-36" r="5" fill="${INK}"/><path d="M-54 -70 l-50 -36 M54 -70 l50 -36" stroke="#7a4421" stroke-width="7" stroke-linecap="round"/>`,
 cabin:()=>`<rect x="-220" y="-220" width="440" height="220" fill="#a8693f" ${st}/>${[0,1,2,3,4,5,6].map(i=>`<path d="M-220 ${-200+i*30} H220" stroke="#7a4421" stroke-width="3"/>`).join('')}<path d="M-260 -210 L0 -350 L260 -210 Z" fill="#fff" ${st}/><path d="M-250 -210 L0 -340 L250 -210 L250 -230 L0 -360 L-250 -230Z" fill="#8f0500" ${st} opacity=".9"/>`,
 window:(w=300,h=200)=>`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="8" fill="#fffbe9" stroke="${INK}" stroke-width="10"/><path d="M0 ${-h/2} V${h/2} M${-w/2} 0 H${w/2}" stroke="${INK}" stroke-width="8"/>`,
 sign:(t,c='#3e5c9a',w=220)=>`<rect x="${-w/2}" y="-30" width="${w}" height="56" rx="8" fill="${c}" ${st}/><text x="0" y="8" text-anchor="middle" font-family="Be Vietnam Pro,Arial,sans-serif" font-weight="800" font-size="28" fill="#fff">${t}</text>`,
 skis:()=>`<path d="M-80 0 L80 -10 Q96 -12 98 -24" fill="none" stroke="#e0533d" stroke-width="9" stroke-linecap="round"/><path d="M-70 14 L90 4 Q106 2 108 -10" fill="none" stroke="#e0533d" stroke-width="9" stroke-linecap="round"/>`,
 board2:()=>`<rect x="-80" y="-12" width="160" height="24" rx="12" fill="#3e7bd0" ${st}/><path d="M-50 0 h100" stroke="#f4c84a" stroke-width="5"/>`,
 calendar:(m='DECEMBER',d='15')=>`<rect x="-60" y="-70" width="120" height="140" rx="10" fill="#fff" ${st}/><rect x="-60" y="-70" width="120" height="34" rx="10" fill="#8f0500" ${st}/><text x="0" y="-46" text-anchor="middle" font-family="Be Vietnam Pro,Arial,sans-serif" font-weight="800" font-size="15" fill="#fff">${m}</text><text x="0" y="40" text-anchor="middle" font-family="Be Vietnam Pro,Arial,sans-serif" font-weight="800" font-size="56" fill="${INK}">${d}</text><circle cx="-30" cy="-74" r="6" fill="#bbb" ${st}/><circle cx="30" cy="-74" r="6" fill="#bbb" ${st}/>`,
 chess:()=>`<rect x="-60" y="-10" width="120" height="20" fill="#c98b4a" ${st}/><g transform="translate(0 -10) scale(1 .45)"><rect x="-56" y="-112" width="112" height="112" fill="#fff" ${st}/>${Array.from({length:16},(_,i)=>{const r=Math.floor(i/4),c=i%4;return (r+c)%2?`<rect x="${-56+c*28}" y="${-112+r*28}" width="28" height="28" fill="#4a2410"/>`:''}).join('')}</g><path d="M-30 -24 q-8 -20 0 -26 q8 6 0 26 Z M24 -24 q-8 -26 0 -32 q8 6 0 32 Z" fill="#fff" ${st}/><path d="M-6 -24 q-8 -20 0 -26 q8 6 0 26 Z" fill="${INK}" ${st}/>`,
 magazine:()=>`<path d="M-40 -30 L40 -30 L44 30 L-36 30 Z" fill="#ff8fc0" ${st}/><rect x="-30" y="-22" width="36" height="24" fill="#fff"/><text x="4" y="22" text-anchor="middle" font-family="Be Vietnam Pro,Arial,sans-serif" font-weight="800" font-size="11" fill="#fff">MAGAZINE</text>`,
 cake:()=>`<rect x="-70" y="-80" width="140" height="80" rx="12" fill="#ffd1e0" ${st}/><path d="M-70 -64 q18 18 35 0 q18 18 35 0 q18 18 35 0 q18 18 35 0" fill="#fff" ${st}/>${[-40,-10,20,48].map(x=>`<rect x="${x-4}" y="-112" width="8" height="32" fill="#7fc3ea" ${st}/><path d="M${x} -114 q-6 -10 0 -18 q6 8 0 18" fill="#f4c84a"/>`).join('')}`,
 sugar:()=>`<path d="M-40 -40 Q-40 0 0 0 Q40 0 40 -40 Z" fill="#fff" ${st}/><ellipse cx="0" cy="-40" rx="40" ry="10" fill="#f6f6f6" ${st}/>${[-14,0,14].map((x,i)=>`<rect x="${x-6}" y="${-52-(i%2)*6}" width="12" height="12" fill="#fff" ${st}/>`).join('')}`,
 butter:()=>`<path d="M-50 0 L-40 -30 H40 L50 0 Z" fill="#cfe9fa" ${st}/><rect x="-30" y="-50" width="60" height="22" rx="3" fill="#ffe27a" ${st}/>`,
 tray:()=>`<ellipse cx="0" cy="0" rx="70" ry="14" fill="#c0c7cc" ${st}/>`,
 cutlery:(k)=>k==='knife'?`<path d="M0 40 V-10 Q0 -40 10 -50 L10 40 Z" fill="#c0c7cc" ${st}/><rect x="-2" y="20" width="14" height="40" rx="5" fill="#3b3b3b"/>`:k==='fork'?`<path d="M-12 -50 V-16 Q-12 -4 0 -4 Q12 -4 12 -16 V-50 M-4 -50 V-16 M4 -50 V-16" fill="none" stroke="${INK}" stroke-width="4"/><rect x="-4" y="-6" width="8" height="66" rx="4" fill="#c0c7cc" ${st}/>`:k==='spoon'?`<ellipse cx="0" cy="-34" rx="14" ry="20" fill="#c0c7cc" ${st}/><rect x="-4" y="-16" width="8" height="76" rx="4" fill="#c0c7cc" ${st}/>`:`<path d="M-10 -60 L-4 60 M10 -60 L4 60" stroke="#b5452e" stroke-width="7" stroke-linecap="round"/>`,
 tree:(c='#3f9a5a',t='#7a4421',s=1)=>`<g transform="scale(${s})"><rect x="-16" y="-120" width="32" height="120" fill="${t}" ${st}/><circle cx="0" cy="-170" r="80" fill="${c}" ${st}/><circle cx="-60" cy="-130" r="50" fill="${c}" ${st}/><circle cx="60" cy="-130" r="50" fill="${c}" ${st}/></g>`,
 pine:(s=1,snow)=>`<g transform="scale(${s})"><rect x="-12" y="-40" width="24" height="40" fill="#7a4421"/><path d="M-90 -40 L0 -150 L90 -40 Z M-70 -110 L0 -210 L70 -110 Z M-50 -170 L0 -260 L50 -170 Z" fill="#1f6b45" ${st}/>${snow?'<path d="M-30 -230 L0 -260 L30 -230 Q0 -220 -30 -230Z M-52 -160 L-20 -190 Q0 -176 20 -190 L52 -160 Q0 -150 -52 -160Z" fill="#fff"/>':''}</g>`,
 factory:()=>`<path d="M-200 0 V-160 L-130 -200 V-160 L-60 -200 V-160 L10 -200 V-160 H200 V0 Z" fill="#b9a48c" ${st}/><rect x="120" y="-300" width="44" height="140" fill="#9a8570" ${st}/><circle cx="150" cy="-330" r="26" fill="#d8d8d8" opacity=".9"/><circle cx="180" cy="-370" r="34" fill="#e8e8e8" opacity=".85"/><circle cx="214" cy="-420" r="40" fill="#f0f0f0" opacity=".8"/>${[-160,-90,-20,50,120].map(x=>`<rect x="${x}" y="-110" width="44" height="40" fill="#ffe27a" ${st}/>`).join('')}`,
 building:(c,t,w=360,h=320,sc)=>`<rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" fill="${c}" ${st}/><rect x="${-w/2-10}" y="${-h-16}" width="${w+20}" height="22" fill="#4a2410"/>${t?`<rect x="${-w/2+30}" y="${-h+20}" width="${w-60}" height="48" rx="6" fill="${sc||'#203a6b'}" ${st}/><text x="0" y="${-h+54}" text-anchor="middle" font-family="Be Vietnam Pro,Arial,sans-serif" font-weight="800" font-size="30" fill="#fff">${t}</text>`:''}${[-1,1].map(s=>`<rect x="${s*w/4-34}" y="${-h+96}" width="68" height="70" fill="#cfe9fa" ${st}/>`).join('')}<rect x="-40" y="-110" width="80" height="110" fill="#6b3f1e" ${st}/>`,
 bench:()=>`<rect x="-110" y="-60" width="220" height="16" rx="4" fill="#b07a45" ${st}/><rect x="-110" y="-100" width="220" height="16" rx="4" fill="#b07a45" ${st}/><path d="M-90 -44 V0 M90 -44 V0" stroke="${INK}" stroke-width="9"/>`,
 bottle:(c='#bfe6d0',plastic)=>`<path d="M-16 0 V-60 Q-16 -76 -8 -80 V-96 H8 V-80 Q16 -76 16 -60 V0 Z" fill="${c}" ${st} opacity="${plastic?1:.9}"/><rect x="-10" y="-104" width="20" height="10" fill="${plastic?'#3e7bd0':'#8a5a2c'}" ${st}/>`,
 ball:(c='#f4c84a')=>`<circle r="34" fill="${c}" ${st}/><path d="M-34 0 Q0 -18 34 0 M0 -34 Q-16 0 0 34" fill="none" stroke="#fff" stroke-width="5"/>`,
 tent:()=>`<path d="M-120 0 L0 -150 L120 0 Z" fill="#e0533d" ${st}/><path d="M-30 0 L0 -100 L30 0 Z" fill="#7a2416" ${st}/>`,
 mountain:(w,h,c='#8aa3b8',snow=true)=>`<path d="M${-w/2} 0 L0 ${-h} L${w/2} 0 Z" fill="${c}" ${st}/>${snow?`<path d="M${-w*0.14} ${-h*0.72} L0 ${-h} L${w*0.14} ${-h*0.72} L${w*0.06} ${-h*0.66} L0 ${-h*0.74} L${-w*0.07} ${-h*0.65} Z" fill="#fff" ${st}/>`:''}`,
 sun:()=>`<circle r="56" fill="#ffd24a" stroke="#f0a020" stroke-width="5"/>${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<path d="M${Math.cos(a)*70} ${Math.sin(a)*70} L${Math.cos(a)*92} ${Math.sin(a)*92}" stroke="#f0a020" stroke-width="7" stroke-linecap="round"/>`}).join('')}`,
 cloud:(c='#fff',s=1)=>`<g transform="scale(${s})"><path d="M-90 20 Q-110 -20 -66 -30 Q-60 -76 -10 -64 Q20 -96 60 -60 Q110 -66 104 -16 Q130 10 96 24 Z" fill="${c}" stroke="#9fb6c6" stroke-width="3"/></g>`,
 drop:()=>`<path d="M0 -10 q-6 10 0 14 q6 -4 0 -14" fill="#5fa8e0"/>`,
 instrument:()=>`<g transform="rotate(-30)"><path d="M-14 -110 V-10" stroke="#6b3f1e" stroke-width="12"/><path d="M-50 20 Q-56 -30 -14 -24 Q30 -32 24 18 Q20 60 -14 58 Q-50 60 -50 20Z" fill="#e39a3b" ${st}/><circle cx="-14" cy="12" r="12" fill="#4a2410"/></g>`,
 microphone:()=>`<path d="M0 0 V-160" stroke="#555" stroke-width="7"/><path d="M-40 0 h80" stroke="#555" stroke-width="8" stroke-linecap="round"/>`,
 curtain:(w=1600,h=900)=>`<path d="M0 0 H330 Q300 300 330 640 Q180 700 0 680 Z" fill="#8f0500" ${st}/><path d="M${w} 0 H${w-330} Q${w-300} 300 ${w-330} 640 Q${w-180} 700 ${w} 680 Z" fill="#8f0500" ${st}/><path d="M0 0 H${w} V60 Q${w/2} 110 0 60 Z" fill="#a10c06" ${st}/>${Array.from({length:6},(_,i)=>`<path d="M${40+i*50} 40 Q${30+i*50} 360 ${50+i*50} 640" fill="none" stroke="#6d0400" stroke-width="4"/><path d="M${w-40-i*50} 40 Q${w-30-i*50} 360 ${w-50-i*50} 640" fill="none" stroke="#6d0400" stroke-width="4"/>`).join('')}`,
 river:()=>``,
 bookshelf:()=>`<rect x="-140" y="-220" width="280" height="220" fill="#b07a45" ${st}/><path d="M-140 -150 H140 M-140 -76 H140" stroke="${INK}" stroke-width="6"/>${[-120,-96,-72,-48,-10,14,40,70,96].map((x,i)=>`<rect x="${x}" y="${-212+(i%3)*4}" width="20" height="${58-(i%3)*4}" fill="${['#e0533d','#3e7bd0','#f4c84a','#3f9a5a','#8e5bd0'][i%5]}" ${st}/>`).join('')}${[-120,-90,-56,-20,30,64,100].map((x,i)=>`<rect x="${x}" y="${-138+(i%2)*6}" width="26" height="${58-(i%2)*6}" fill="${['#3f9a5a','#ff8fc0','#e0533d','#3e7bd0'][i%4]}" ${st}/>`).join('')}`,
 computer:(off)=>`<rect x="-80" y="-130" width="160" height="110" rx="10" fill="#555" ${st}/><rect x="-68" y="-118" width="136" height="86" rx="4" fill="${off?'#222':'#7fd1f0'}"/>${off?'':'<path d="M-50 -90 h60 M-50 -74 h90 M-50 -58 h40" stroke="#fff" stroke-width="6"/>'}<path d="M-20 -20 L-30 0 H30 L20 -20Z" fill="#777" ${st}/>`,
 clock:()=>`<circle r="54" fill="#fff" stroke="${INK}" stroke-width="8"/><path d="M0 0 V-36 M0 0 L26 12" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<circle cx="${Math.cos(a)*44}" cy="${Math.sin(a)*44}" r="3" fill="${INK}"/>`}).join('')}`,
 swan:()=>`<path d="M-80 -10 Q-90 -60 -40 -50 Q0 -46 40 -40 Q80 -36 70 -10 Q40 10 -40 8 Q-74 6 -80 -10Z" fill="#fff" ${st}/><path d="M50 -40 Q70 -120 40 -130 Q14 -136 20 -110" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M50 -40 Q70 -120 40 -130 Q14 -136 20 -110" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/><path d="M20 -112 L4 -104 L18 -98Z" fill="#f08a24" ${st}/><circle cx="32" cy="-122" r="3" fill="${INK}"/><path d="M-40 -36 Q0 -80 40 -40 Q0 -30 -40 -36Z" fill="#f4f4f4" ${st}/>`,
 lifebuoy:()=>``
};
function emo(e,size){return `<image href="img/${cp(e)}.svg" x="${-size/2}" y="${-size}" width="${size}" height="${size}"/>`}
window.ART={person,OBJ,emo,cp,INK,HAIR,SKIN};
})();
/* ---------- backgrounds 1600×900 ---------- */
(function(){
const {OBJ,INK}=window.ART;const st=`stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
const g=(x,y,s,svg)=>`<g transform="translate(${x} ${y}) scale(${s||1})">${svg}</g>`;
const leaves=(n,x0,x1,y0,y1)=>Array.from({length:n},(_,i)=>{const x=x0+((i*137)%1000)/1000*(x1-x0),y=y0+((i*251)%1000)/1000*(y1-y0);return `<path d="M${x} ${y} q8 -12 16 0 q-8 12 -16 0Z" fill="${['#e0702a','#c8501e','#f2b33d','#9b4a1c'][i%4]}" transform="rotate(${i*47} ${x+8} ${y})"/>`}).join('');
let _sd=7;const R=()=>{_sd=(_sd*16807)%2147483647;return _sd/2147483647};
const snowf=(n)=>{_sd=7;return Array.from({length:n},(_,i)=>`<circle cx="${Math.round(R()*1600)}" cy="${Math.round(R()*880)}" r="${3+Math.round(R()*4)}" fill="#fff" opacity=".9"/>`).join('')};
const BG={
 kitchen:()=>`<rect width="1600" height="900" fill="#fbe9c8"/><rect y="0" width="1600" height="70" fill="#f3d9a8"/>
  ${[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16].map(i=>`<path d="M${i*100} 70 V640" stroke="#f3dcb2" stroke-width="3"/>`).join('')}
  <rect y="640" width="1600" height="260" fill="#d8a46a"/>${Array.from({length:9},(_,i)=>`<path d="M${i*200} 640 L${i*200-120} 900" stroke="#c48d55" stroke-width="3"/>`).join('')}<path d="M0 700 H1600 M0 790 H1600" stroke="#c48d55" stroke-width="3"/>
  <g transform="translate(560 120)"><rect x="0" y="0" width="420" height="250" fill="#9fd3f7" stroke="${INK}" stroke-width="12"/>
   <rect x="0" y="170" width="420" height="80" fill="#c9b37a"/><rect x="250" y="90" width="120" height="110" fill="#f0e2c8" ${st}/><rect x="262" y="104" width="96" height="30" fill="#3f9a5a" ${st}/><text x="310" y="126" text-anchor="middle" font-family="Be Vietnam Pro,Arial,sans-serif" font-weight="800" font-size="15" fill="#fff">CHEMIST</text><rect x="290" y="150" width="40" height="50" fill="#6b3f1e"/>
   <rect x="40" y="60" width="22" height="140" fill="#7a4421"/><circle cx="50" cy="60" r="58" fill="#e0702a" ${st}/><circle cx="96" cy="88" r="40" fill="#c8501e" ${st}/>${leaves(14,20,400,20,230)}
   <path d="M210 0 V250 M0 125 H420" stroke="${INK}" stroke-width="10"/></g>
  <path d="M540 110 Q600 260 560 400 L540 400 Z M1000 110 Q940 260 980 400 L1000 400 Z" fill="#e0533d" ${st}/>
  <rect x="80" y="500" width="440" height="140" fill="#c98b4a" ${st}/><rect x="80" y="480" width="440" height="24" fill="#e9d6b8" ${st}/>`,
 concert:()=>`<defs><linearGradient id="skyC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9e6b"/><stop offset="1" stop-color="#ffd99a"/></linearGradient></defs><rect width="1600" height="900" fill="url(#skyC)"/>
  <circle cx="1380" cy="170" r="70" fill="#ffe27a" opacity=".9"/>${g(140,640,1,OBJ.tree('#4f9a5a'))}${g(1480,650,1.1,OBJ.tree('#3f8a4a'))}
  <rect y="640" width="1600" height="260" fill="#7cc26a"/><path d="M0 640 Q400 610 800 640 T1600 640" fill="#8fd07a"/>
  <rect x="300" y="150" width="1000" height="420" fill="#2c1c3c" ${st}/><path d="M300 150 H1300 V200 Q800 240 300 200Z" fill="#8f0500" ${st}/>
  <path d="M300 150 V570 H380 Q400 360 360 150Z M1300 150 V570 H1220 Q1200 360 1240 150Z" fill="#a10c06" ${st}/>
  ${[420,560,700,840,980,1120].map((x,i)=>`<path d="M${x} 210 L${x-60+i*20} 560" stroke="#fff6a8" stroke-width="40" opacity=".12"/>`).join('')}
  ${g(800,600,1,OBJ.stage())}
  ${Array.from({length:14},(_,i)=>`<circle cx="${340+i*70}" cy="190" r="9" fill="${['#ffe27a','#ff8fc0','#7fd1f0'][i%3]}" ${st}/>`).join('')}`,
 snow:()=>`<defs><linearGradient id="skyS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb0c2"/><stop offset="1" stop-color="#dfe7ee"/></linearGradient></defs><rect width="1600" height="900" fill="url(#skyS)"/>
  ${g(300,560,1,OBJ.mountain(800,420,'#8aa3b8'))}${g(900,560,1,OBJ.mountain(900,480,'#7d96ab'))}${g(1450,560,1,OBJ.mountain(700,380,'#93abbf'))}
  <path d="M0 560 Q300 520 700 600 T1600 560 V900 H0Z" fill="#fff" stroke="#c9d6e0" stroke-width="3"/>
  <path d="M0 700 Q500 650 1000 720 T1600 700" fill="none" stroke="#dbe6ee" stroke-width="6"/>
  ${g(100,620,.8,OBJ.pine(1,true))}${g(1540,640,.9,OBJ.pine(1,true))}${g(1440,600,.6,OBJ.pine(1,true))}
  ${g(240,160,1,OBJ.cloud('#eef2f6',1.3))}${g(1200,120,1,OBJ.cloud('#eef2f6',1.1))}`,
 party:()=>`<rect width="1600" height="900" fill="#fff1d6"/>${Array.from({length:16},(_,i)=>`<path d="M${i*100+50} 0 V600" stroke="#f9e1b4" stroke-width="40"/>`).join('')}
  <rect y="600" width="1600" height="300" fill="#a8693f"/>${Array.from({length:10},(_,i)=>`<path d="M0 ${620+i*30} H1600" stroke="#965a33" stroke-width="2"/>`).join('')}
  <path d="M0 40 Q200 120 400 40 Q600 120 800 40 Q1000 120 1200 40 Q1400 120 1600 40" fill="none" stroke="${INK}" stroke-width="3"/>
  ${Array.from({length:16},(_,i)=>{const x=50+i*100,y=40+((i%2)?50:50)*Math.sin(Math.PI*((i*100+50)%400)/400);return `<path d="M${x-22} ${y} L${x+22} ${y} L${x} ${y+40}Z" fill="${['#e0533d','#f4c84a','#3f9a5a','#3e7bd0'][i%4]}" ${st}/>`}).join('')}
  <g transform="translate(1180 150)"><rect width="300" height="220" fill="#1c2a4a" stroke="${INK}" stroke-width="12"/><path d="M150 0 V220 M0 110 H300" stroke="${INK}" stroke-width="9"/><circle cx="230" cy="60" r="24" fill="#fff6a8"/><circle cx="60" cy="40" r="3" fill="#fff"/><circle cx="110" cy="80" r="3" fill="#fff"/><circle cx="40" cy="170" r="3" fill="#fff"/><circle cx="200" cy="170" r="3" fill="#fff"/></g>`,
 spring:()=>`<defs><linearGradient id="skyP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3f7"/><stop offset="1" stop-color="#d9f1ff"/></linearGradient></defs><rect width="1600" height="900" fill="url(#skyP)"/>
  ${g(1380,140,1,OBJ.sun())}${g(380,130,1,OBJ.cloud())}${g(900,90,1,OBJ.cloud('#fff',.8))}
  <path d="M0 430 Q400 380 800 420 T1600 410 V900 H0Z" fill="#8fd07a"/>
  <path d="M0 600 Q300 560 640 620 Q1000 690 1600 600 V760 Q1000 830 640 770 Q300 710 0 760Z" fill="#6ec1f0" stroke="#4aa3d6" stroke-width="4"/>
  <path d="M100 650 q30 -8 60 0 M900 720 q30 -8 60 0 M1300 660 q30 -8 60 0" stroke="#fff" stroke-width="4" fill="none"/>
  ${Array.from({length:26},(_,i)=>{const x=(i*61)%1600,y=i%2?470+((i*37)%90):820+((i*29)%60);return `<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<circle cx="${Math.cos(a*Math.PI/180)*7}" cy="${Math.sin(a*Math.PI/180)*7}" r="6" fill="${['#ff8fc0','#fff','#f4c84a'][i%3]}"/>`).join('')}<circle r="5" fill="#f0a020"/></g>`}).join('')}`,
 adventure:()=>`<defs><linearGradient id="skyA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9d8f5"/><stop offset="1" stop-color="#e8f6ff"/></linearGradient></defs><rect width="1600" height="900" fill="url(#skyA)"/>
  ${g(700,110,1,OBJ.cloud('#fff',1))}${g(1100,170,1,OBJ.cloud('#fff',.7))}
  ${g(260,420,1,OBJ.mountain(560,300,'#9b8a76',false))}${g(560,420,1,OBJ.mountain(500,240,'#a7947e',false))}
  <path d="M0 400 Q400 360 800 400 T1600 380 V900 H0Z" fill="#a8dc7a"/>
  <path d="M800 400 Q1200 360 1600 390 V900 H900 Q700 700 800 400Z" fill="#9fd36d"/>
  ${Array.from({length:9},(_,i)=>g(1000+i*70,420+(i%3)*14,.5,OBJ.pine(1)) ).join('')}
  <path d="M0 830 H1600" stroke="#7a5a3a" stroke-width="10"/><path d="M0 846 H1600" stroke="#7a5a3a" stroke-width="10"/>${Array.from({length:40},(_,i)=>`<rect x="${i*40}" y="826" width="12" height="26" fill="#8a6a4a"/>`).join('')}`,
 town:()=>`<defs><linearGradient id="skyT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fc0f5"/><stop offset="1" stop-color="#c7ecff"/></linearGradient></defs><rect width="1600" height="900" fill="url(#skyT)"/>
  ${g(120,120,1,OBJ.sun())}${g(820,90,1,OBJ.cloud('#fff',.8))}
  <rect y="600" width="1600" height="300" fill="#9aa0a6"/><rect y="590" width="1600" height="30" fill="#d4c7b2" ${st}/><path d="M0 760 H1600" stroke="#fff" stroke-width="10" stroke-dasharray="70 50"/>`,
 classroom:()=>`<rect width="1600" height="900" fill="#e7f1df"/><rect y="610" width="1600" height="290" fill="#caa070"/>${Array.from({length:12},(_,i)=>`<path d="M${i*150} 610 L${i*150-80} 900" stroke="#b78a5a" stroke-width="3"/>`).join('')}
  <g transform="translate(1180 120)"><rect width="320" height="240" fill="#9fb0c2" stroke="${INK}" stroke-width="12"/>${Array.from({length:22},(_,i)=>`<path d="M${(i*53)%300+10} ${(i*41)%210+10} l-6 16" stroke="#5f86b8" stroke-width="3"/>`).join('')}<path d="M40 60 Q20 30 60 30 Q70 10 100 24 Q130 20 124 50 Z" fill="#7d8d9e"/><path d="M160 0 V240 M0 120 H320" stroke="${INK}" stroke-width="9"/></g>`
};
window.ART.BG=BG;window.ART.g=g;window.ART.snowf=snowf;window.ART.leaves=leaves;
})();
