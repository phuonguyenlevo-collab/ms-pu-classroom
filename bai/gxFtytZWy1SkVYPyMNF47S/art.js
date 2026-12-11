/* Movers Picture Talk · bộ vẽ tranh (SVG vẽ bằng code: người, cảnh, đồ vật)
   Mỗi cảnh: viewBox 1200×720. Người: P({x,y,...}) với x,y = chân. Đồ vật: E(emoji,x,y,size) dùng Twemoji trong img/. */
(function(){
const cp=e=>{const a=[...e].map(c=>c.codePointAt(0).toString(16));return (a.includes('200d')?a:a.filter(x=>x!=='fe0f')).join('-')};
const SK={l:'#f9d7b9',m:'#efc09a',t:'#d9a074',d:'#a8704a'};
const HC={black:'#2b2220',brown:'#6b3e20',blonde:'#f2c75c',red:'#c8501e',grey:'#a9a9a9',white:'#eeeeee',orange:'#e07a2e'};
const dk=(c,k)=>{const n=parseInt(c.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;k=k||.75;return '#'+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v*k))).toString(16).padStart(2,'0')).join('')};
const E=(e,x,y,s,extra)=>`<image href="img/${cp(e)}.svg" x="${x-s/2}" y="${y-s/2}" width="${s}" height="${s}" ${extra||''}/>`;

/* ---------- PERSON ---------- */
function P(o){
 const kid=o.age==='kid',old=o.age==='old';
 const H=(kid?150:205)*(o.h||1),s=o.s||1;
 const w=o.w||1,skin=SK[o.skin||'l'],hc=HC[o.hair&&o.hair.c]||(o.hair&&o.hair.c)||HC.brown;
 const r=kid?23:21;                         // head radius
 const headY=-H+r, neckY=headY+r-2;
 const shY=neckY+6, hipY=kid?-H*0.42:-H*0.47;
 const bw=(kid?30:34)*w;                     // half body width at shoulders
 const top=o.top||'#3b7dd8',bot=o.bot||'#33415c',shoe=o.shoe||'#3a2a1e';
 let g='';
 const legW=kid?9:10.5;
 // legs
 const lx=bw*0.45;
 if(o.pose==='sit'){
   g+=`<path d="M${-lx} ${hipY} q0 ${-hipY*0.35} 26 ${-hipY*0.35} M${lx} ${hipY} q0 ${-hipY*0.35} 26 ${-hipY*0.35}" stroke="${o.dress?skin:bot}" stroke-width="${legW*2}" stroke-linecap="round" fill="none"/>`;
 }else{
   const st=o.walk?12:0;
   if(o.hop){g+=`<path d="M${lx} ${hipY} L${lx+16} ${hipY*0.45} L${lx+4} ${hipY*0.2}" stroke="${o.dress?skin:bot}" stroke-width="${legW*2}" stroke-linecap="round" stroke-linejoin="round" fill="none"/><ellipse cx="${lx+8}" cy="${hipY*0.2}" rx="${legW+5}" ry="7" fill="${shoe}"/>`}
   [[-lx,-st],[lx,st]].filter((_,i)=>!(o.hop&&i)).forEach(([x,d])=>{g+=`<line x1="${x}" y1="${hipY}" x2="${x+d}" y2="-8" stroke="${o.dress?skin:bot}" stroke-width="${legW*2}" stroke-linecap="round"/>`;
     g+=`<ellipse cx="${x+d+(x<0?-4:4)}" cy="-6" rx="${legW+5}" ry="7" fill="${shoe}"/>`});
   if(o.shorts&&!o.dress)g+=`<path d="M${-bw*.85} ${hipY-4} h${bw*1.7} l2 ${(-hipY)*0.38} h${-bw*.78} l-6 -18 l-6 18 h${-bw*.78}z" fill="${bot}"/>`;
 }
 // body
 const bl=hipY+ (o.dress?(-hipY)*0.55:6);
 if(o.dress){g+=`<path d="M${-bw} ${shY+6} Q${-bw} ${shY-2} ${-bw+10} ${shY} L${bw-10} ${shY} Q${bw} ${shY-2} ${bw} ${shY+6} L${bw*1.45} ${bl} Q0 ${bl+10} ${-bw*1.45} ${bl}Z" fill="${top}"/>`}
 else{g+=`<path d="M${-bw} ${shY+8} Q${-bw} ${shY} ${-bw+10} ${shY} L${bw-10} ${shY} Q${bw} ${shY} ${bw} ${shY+8} L${bw*(w>1.2?1.12:1)} ${bl} Q0 ${bl+(w>1.2?14:4)} ${-bw*(w>1.2?1.12:1)} ${bl}Z" fill="${top}"/>`;
   if(!o.shorts)g+=`<rect x="${-bw*.92}" y="${bl-4}" width="${bw*1.84}" height="10" rx="4" fill="${bot}"/>`}
 if(o.coat)g+=`<path d="M${-bw} ${shY+8} L${-bw*1.06} ${bl+16} L${-4} ${bl+16} L-4 ${shY} Z M${bw} ${shY+8} L${bw*1.06} ${bl+16} L4 ${bl+16} L4 ${shY} Z" fill="${o.coat}" opacity=".96"/>`;
 if(o.stripes)for(let i=1;i<4;i++)g+=`<line x1="${-bw+2}" x2="${bw-2}" y1="${shY+i*((bl-shY)/4)}" y2="${shY+i*((bl-shY)/4)}" stroke="${o.stripes}" stroke-width="5"/>`;
 if(o.scarf)g+=`<path d="M${-bw*.7} ${shY-2} Q0 ${shY+12} ${bw*.7} ${shY-2} L${bw*.6} ${shY+8} Q0 ${shY+20} ${-bw*.6} ${shY+8}Z M${bw*.25} ${shY+8} l6 30 h12 l-6 -32z" fill="${o.scarf}"/>`;
 // arms
 const ax=bw-4, ay=shY+8, aw=kid?7.5:8.5, sl=o.coat||top;
 const HP={down:[[-bw-8,hipY+2],[bw+8,hipY+2]],hold:[[-bw*.55,shY+(hipY-shY)*.55],[bw*.55,shY+(hipY-shY)*.55]],
   up:[[-bw-26,headY-28],[bw+26,headY-28]],wave:[[-bw-8,hipY+2],[bw+30,headY-14]],ear:[[-bw-8,hipY+2],[r+6,headY+2]],
   head:[[-r-2,headY-r*.4],[bw+8,hipY+2]],belly:[[-10,hipY-12],[12,hipY-6]],tray:[[-bw*.2,shY+18],[bw*.6,shY+18]],
   phone:[[-bw-8,hipY+2],[bw*.2,shY+4]],point:[[-bw-8,hipY+2],[bw+46,shY+4]],sling:[[-bw-8,hipY+2],[bw*.15,shY+30]],
   hips:[[-bw-14,hipY-8],[bw+14,hipY-8]],cam:[[-bw*.3,headY+6],[bw*.3,headY+6]],mouth:[[-bw-8,hipY+2],[0,headY+r*.62]],back:[[-bw-8,hipY+2],[bw*.7,hipY-4]],
   shoulder:[[-bw+4,shY+6],[-bw-6,hipY+2]],side:[[-bw-12,shY+(hipY-shY)*.5],[bw+12,shY+(hipY-shY)*.5]]};
 const hp=HP[o.pose||'down']||HP.down;
 const hands=[];
 [[-ax,hp[0]],[ax,hp[1]]].forEach(([sx,[hx,hy]])=>{const mx=(sx+hx)/2+(sx<0?-10:10),my=(ay+hy)/2+6;
   g+=`<path d="M${sx} ${ay} Q${mx} ${my} ${hx} ${hy}" stroke="${o.short_sleeve?skin:sl}" stroke-width="${aw*2}" stroke-linecap="round" fill="none"/>`;
   if(o.short_sleeve)g+=`<path d="M${sx} ${ay} L${sx+(hx-sx)*.3} ${ay+(hy-ay)*.3}" stroke="${top}" stroke-width="${aw*2+3}" stroke-linecap="round"/>`;
   g+=`<circle cx="${hx}" cy="${hy}" r="${aw+1.5}" fill="${skin}"/>`;hands.push([hx,hy])});
 if(o.pose==='sling')g+=`<path d="M${-bw*.4} ${shY} L${bw*.5} ${shY+42} L${-bw*.1} ${shY+42}Z" fill="#fff" stroke="#bbb" stroke-width="2"/>`;
 // neck+head
 g+=`<rect x="-7" y="${neckY-6}" width="14" height="14" fill="${dk(skin,.92)}"/>`;
 const hair=o.hair||{s:'short',c:'brown'};
 // hair back
 if(hair.s==='long')g+=`<path d="M${-r-4} ${headY} Q${-r-8} ${headY+r*2.4} ${-r+2} ${headY+r*2.6} L${r-2} ${headY+r*2.6} Q${r+8} ${headY+r*2.4} ${r+4} ${headY} Z" fill="${hc}"/>`;
 if(hair.s==='bob')g+=`<path d="M${-r-5} ${headY-2} Q${-r-7} ${headY+r*1.2} ${-r+2} ${headY+r*1.25} L${r-2} ${headY+r*1.25} Q${r+7} ${headY+r*1.2} ${r+5} ${headY-2}Z" fill="${hc}"/>`;
 if(hair.s==='plaits')[-1,1].forEach(d=>{g+=`<path d="M${d*(r+1)} ${headY+4} q${d*8} ${r} ${d*4} ${r*2}" stroke="${hc}" stroke-width="10" stroke-linecap="round" fill="none"/><circle cx="${d*(r+5)}" cy="${headY+r*2+4}" r="5" fill="${o.bow||'#e04b6b'}"/>`});
 if(hair.s==='pony')g+=`<path d="M${r-4} ${headY-r*.6} q${r*.9} ${r*.2} ${r*.7} ${r*1.6} q-10 -6 -12 -20z" fill="${hc}"/>`;
 // ears + head
 g+=`<circle cx="${-r}" cy="${headY+3}" r="5" fill="${dk(skin,.95)}"/><circle cx="${r}" cy="${headY+3}" r="5" fill="${dk(skin,.95)}"/>`;
 g+=`<circle cx="0" cy="${headY}" r="${r}" fill="${skin}"/>`;
 // face
 const f=o.face||'happy',ey=headY+1,ex=r*.36;
 const eye=(x)=>{if(f==='laugh'||f==='asleep')return `<path d="M${x-4} ${ey+1} q4 ${f==='asleep'?4:-5} 8 0" stroke="#2b2220" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
   if(f==='tired')return `<path d="M${x-4} ${ey} h8" stroke="#2b2220" stroke-width="2.4" stroke-linecap="round"/><circle cx="${x}" cy="${ey+1.5}" r="2" fill="#2b2220"/>`;
   return `<circle cx="${x}" cy="${ey}" r="${f==='surprised'?3.4:2.8}" fill="#2b2220"/><circle cx="${x+1}" cy="${ey-1}" r=".9" fill="#fff"/>`};
 g+=eye(-ex)+eye(ex);
 const br={angry:[[ -ex-5,ey-8,-ex+4,ey-5],[ex+5,ey-8,ex-4,ey-5]],sad:[[-ex-5,ey-5,-ex+4,ey-8],[ex+5,ey-5,ex-4,ey-8]],crying:[[-ex-5,ey-5,-ex+4,ey-8],[ex+5,ey-5,ex-4,ey-8]],ill:[[-ex-5,ey-5,-ex+4,ey-8],[ex+5,ey-5,ex-4,ey-8]],surprised:[[-ex-4,ey-10,-ex+4,ey-10],[ex-4,ey-10,ex+4,ey-10]]}[f];
 if(br)br.forEach(b=>g+=`<line x1="${b[0]}" y1="${b[1]}" x2="${b[2]}" y2="${b[3]}" stroke="${hair.s==='bald'?'#7a5a44':dk(hc,.8)}" stroke-width="2.6" stroke-linecap="round"/>`);
 const my=headY+r*.5;
 const M={happy:`<path d="M-7 ${my-2} q7 7 14 0" stroke="#7a2a1a" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
  laugh:`<path d="M-8 ${my-3} q8 13 16 0z" fill="#7a2a1a"/><path d="M-5 ${my+1} q5 4 10 0" fill="#e86a6a"/>`,
  sad:`<path d="M-6 ${my+3} q6 -6 12 0" stroke="#7a2a1a" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
  ill:`<path d="M-6 ${my+2} q3 -3 6 0 q3 3 6 0" stroke="#7a2a1a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  crying:`<path d="M-7 ${my+4} q7 -9 14 0z" fill="#7a2a1a"/>`,
  angry:`<path d="M-6 ${my+2} h12" stroke="#7a2a1a" stroke-width="2.8" stroke-linecap="round"/>`,
  surprised:`<ellipse cx="0" cy="${my+1}" rx="4" ry="5.5" fill="#7a2a1a"/>`,
  tired:`<ellipse cx="0" cy="${my+1}" rx="5" ry="3.5" fill="#7a2a1a"/>`,
  asleep:`<path d="M-4 ${my+1} q4 2 8 0" stroke="#7a2a1a" stroke-width="2.4" fill="none"/>`}[f]||'';
 g+=M;
 if(f!=='angry'&&f!=='ill')g+=`<circle cx="${-ex-5}" cy="${my-3}" r="4" fill="#f59a9a" opacity=".55"/><circle cx="${ex+5}" cy="${my-3}" r="4" fill="#f59a9a" opacity=".55"/>`;
 if(f==='ill')g+=`<circle cx="${-ex-5}" cy="${my-3}" r="4.5" fill="#b7d98a" opacity=".6"/><circle cx="${ex+5}" cy="${my-3}" r="4.5" fill="#b7d98a" opacity=".6"/>`;
 if(f==='crying')g+=`<path d="M${-ex} ${ey+4} q-3 9 0 14 q3 -5 0 -14z M${ex} ${ey+4} q-3 9 0 14 q3 -5 0 -14z" fill="#59b7f0"/>`;
 if(f==='asleep')g+=`<text x="${r+6}" y="${headY-r}" font-size="18" font-weight="800" fill="#2f6fd0" font-family="sans-serif">Z z</text>`;
 if(o.moustache)g+=`<path d="M0 ${my-6} c-6 -5 -14 -3 -17 3 c5 -2 10 0 17 -1 c7 1 12 -1 17 1 c-3 -6 -11 -8 -17 -3z" fill="${o.moustache===true?dk(hc,.85):HC[o.moustache]||o.moustache}"/>`;
 if(o.curlyMoustache)g+=`<path d="M0 ${my-5} c-8 -5 -16 0 -18 -6 c-2 -4 3 -6 4 -3 M0 ${my-5} c8 -5 16 0 18 -6 c2 -4 -3 -6 -4 -3" stroke="${HC[o.curlyMoustache]||'#2b2220'}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 if(o.beard)g+=`<path d="M${-r+2} ${headY+2} Q${-r} ${headY+r*1.5} 0 ${headY+r*1.6} Q${r} ${headY+r*1.5} ${r-2} ${headY+2} Q${r-4} ${my+2} 0 ${my+4} Q${-r+4} ${my+2} ${-r+2} ${headY+2}z" fill="${HC[o.beard]||o.beard}"/>`;
 if(o.glasses)g+=`<g stroke="#2b2220" stroke-width="2.2" fill="rgba(255,255,255,.25)"><circle cx="${-ex}" cy="${ey}" r="7"/><circle cx="${ex}" cy="${ey}" r="7"/><path d="M${-ex+7} ${ey} h${2*ex-14}"/></g>`;
 // hair front
 const hy=headY-r;
 const HF={short:`<path d="M${-r-1} ${headY-2} Q${-r} ${hy-6} 0 ${hy-5} Q${r} ${hy-6} ${r+1} ${headY-2} Q${r*.5} ${hy+8} 0 ${hy+6} Q${-r*.6} ${hy+10} ${-r-1} ${headY-2}z" fill="${hc}"/>`,
  spiky:`<path d="M${-r-1} ${headY-2} L${-r+2} ${hy-2} L${-r*.5} ${hy+2} L${-r*.3} ${hy-10} L0 ${hy} L${r*.3} ${hy-11} L${r*.5} ${hy+1} L${r-1} ${hy-4} L${r+1} ${headY-2} Q0 ${hy+12} ${-r-1} ${headY-2}z" fill="${hc}"/>`,
  long:`<path d="M${-r-4} ${headY+6} Q${-r-4} ${hy-6} 0 ${hy-5} Q${r+4} ${hy-6} ${r+4} ${headY+6} Q${r-2} ${hy+8} ${r*.1} ${hy+5} Q${-r*.6} ${hy+12} ${-r-4} ${headY+6}z" fill="${hc}"/>`,
  bob:`<path d="M${-r-5} ${headY+4} Q${-r-4} ${hy-6} 0 ${hy-5} Q${r+4} ${hy-6} ${r+5} ${headY+4} L${r-2} ${headY-4} Q0 ${hy+6} ${-r+2} ${headY-4}z" fill="${hc}"/>`,
  pony:`<path d="M${-r-2} ${headY} Q${-r-2} ${hy-6} 0 ${hy-5} Q${r+2} ${hy-6} ${r+2} ${headY} Q${r*.4} ${hy+7} 0 ${hy+6} Q${-r*.5} ${hy+8} ${-r-2} ${headY}z" fill="${hc}"/>`,
  plaits:`<path d="M${-r-2} ${headY+2} Q${-r-2} ${hy-6} 0 ${hy-5} Q${r+2} ${hy-6} ${r+2} ${headY+2} Q${r*.5} ${hy+9} 0 ${hy+5} Q${-r*.5} ${hy+9} ${-r-2} ${headY+2}z" fill="${hc}"/>`,
  bun:`<circle cx="0" cy="${hy-6}" r="11" fill="${hc}"/><path d="M${-r-2} ${headY} Q${-r-2} ${hy-5} 0 ${hy-4} Q${r+2} ${hy-5} ${r+2} ${headY} Q0 ${hy+8} ${-r-2} ${headY}z" fill="${hc}"/>`,
  bald:`<path d="M${-r-1} ${headY+4} q-2 -10 4 -14 M${r+1} ${headY+4} q2 -10 -4 -14" stroke="${hc}" stroke-width="6" stroke-linecap="round" fill="none"/>`,
  curly:(()=>{let c='';const n=9;for(let i=0;i<n;i++){const a=Math.PI*(1.05+i*0.9/(n-1)),cx=Math.cos(a)*(r+1),cy=headY+Math.sin(a)*(r+1);c+=`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(r*.38).toFixed(1)}" fill="${hc}"/>`}
   if(o.hair.long)for(let i=0;i<5;i++){c+=`<circle cx="${-r-4}" cy="${headY+i*9}" r="${r*.34}" fill="${hc}"/><circle cx="${r+4}" cy="${headY+i*9}" r="${r*.34}" fill="${hc}"/>`}return c})()};
 g+=HF[hair.s]||HF.short;
 if(o.hat)g+=`<path d="M${-r-6} ${hy+6} h${2*r+12} v-5 h-8 q0 -18 ${-r+8} -18 h-4 q${-r+8} 0 ${-r+8} 18 h-8z" fill="${o.hat}"/>`;
 if(o.cap)g+=`<path d="M${-r} ${hy+6} Q${-r} ${hy-10} 0 ${hy-10} Q${r} ${hy-10} ${r} ${hy+6}z M${r-6} ${hy+2} h${r*.9} q4 0 0 5 h${-r*.9}z" fill="${o.cap}"/>`;
 if(o.santa)g+=`<path d="M${-r-3} ${hy+6} Q0 ${hy-28} ${r+3} ${hy+6}z" fill="#c8102e"/><path d="M${r-2} ${hy-6} q14 4 12 18" stroke="#c8102e" stroke-width="7" fill="none"/><circle cx="${r+10}" cy="${hy+14}" r="5" fill="#fff"/><rect x="${-r-4}" y="${hy+2}" width="${2*r+8}" height="7" rx="3" fill="#fff"/>`;
 // held items
 let held='';const fx=o.flip?-1:1;
 (o.hold||[]).forEach(h=>{if(!h)return;const [hx,hy2]=hands[h.hand==null?1:h.hand];held+=E(h.e,o.x+(hx*fx+(h.dx||0))*s,o.y+(hy2+(h.dy||-8))*s,(h.s||34)*s)});
 const tr=`translate(${o.x} ${o.y}) scale(${s*fx} ${s})`;
 return `<g transform="${tr}">${g}</g>`+held+(o.extra||'');
}
/* person bounding box for hotspots */
P.box=o=>{const kid=o.age==='kid',H=(kid?150:205)*(o.h||1)*(o.s||1),W=(kid?78:90)*(o.w||1)*(o.s||1);return [o.x-W/2-8,o.y-H-12*(o.s||1),W+16,H+14]};

/* ---------- SCENERY ---------- */
const S={
 sky:(a,b,h)=>`<defs><linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="1200" height="${h||720}" fill="url(#skyG)"/>`,
 sun:(x,y,r)=>{r=r||46;let s=`<g transform="translate(${x} ${y})">`;for(let i=0;i<12;i++)s+=`<rect x="-4" y="${-r-26}" width="8" height="18" rx="4" fill="#ffc83d" transform="rotate(${i*30})"/>`;return s+`<circle r="${r}" fill="#ffd84d" stroke="#ffb703" stroke-width="5"/><circle cx="-14" cy="-6" r="4" fill="#a0521d"/><circle cx="14" cy="-6" r="4" fill="#a0521d"/><path d="M-13 10 q13 12 26 0" stroke="#a0521d" stroke-width="4" fill="none" stroke-linecap="round"/></g>`},
 cloud:(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s||1})" fill="${c||'#fff'}"><circle cx="-38" cy="8" r="26"/><circle cx="0" cy="-6" r="36"/><circle cx="40" cy="6" r="28"/><rect x="-62" y="6" width="126" height="30" rx="15"/></g>`,
 rain:(x,y,w,h,c)=>{let s=`<g stroke="${c||'#5aa9e6'}" stroke-width="3" stroke-linecap="round" opacity=".8">`;for(let i=0;i<w*h/2600;i++){const a=x+Math.random()*w,b=y+Math.random()*h;s+=`<line x1="${a.toFixed(0)}" y1="${b.toFixed(0)}" x2="${(a-6).toFixed(0)}" y2="${(b+16).toFixed(0)}"/>`}return s+'</g>'},
 snow:(x,y,w,h)=>{let s='<g fill="#fff">';for(let i=0;i<w*h/2200;i++)s+=`<circle cx="${(x+Math.random()*w).toFixed(0)}" cy="${(y+Math.random()*h).toFixed(0)}" r="${(2+Math.random()*4).toFixed(1)}" opacity=".9"/>`;return s+'</g>'},
 tree:(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><rect x="-12" y="-90" width="24" height="90" rx="6" fill="#8b5a2b"/><circle cx="0" cy="-130" r="56" fill="${c||'#4caf50'}"/><circle cx="-40" cy="-100" r="38" fill="${dk(c||'#4caf50',.9)}"/><circle cx="40" cy="-104" r="40" fill="${dk(c||'#4caf50',.93)}"/><circle cx="-14" cy="-150" r="10" fill="#e53935"/><circle cx="24" cy="-118" r="9" fill="#e53935"/></g>`,
 pine:(x,y,s,c,snow)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><rect x="-9" y="-30" width="18" height="30" fill="#7a4a24"/><path d="M0 -200 L60 -100 H30 L75 -30 H-75 L-30 -100 H-60Z" fill="${c||'#2e7d4f'}"/>${snow?'<path d="M0 -200 L22 -164 Q0 -158 -22 -164Z M-40 -104 Q0 -94 40 -104 L30 -100 Q0 -92 -30 -100Z" fill="#fff"/>':''}</g>`,
 bush:(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s||1})" fill="${c||'#3f9a4a'}"><circle cx="-30" cy="-20" r="26"/><circle cx="0" cy="-32" r="32"/><circle cx="32" cy="-20" r="26"/><rect x="-55" y="-22" width="110" height="22" rx="10"/></g>`,
 flowers:(x,y,n,sp)=>{let s='';for(let i=0;i<n;i++){const c=['#ff6b9a','#ffd23f','#ffffff','#b28dff'][i%4];s+=`<g transform="translate(${x+i*(sp||28)} ${y+(i%2)*8})"><line y2="-18" stroke="#3a8a3a" stroke-width="3"/><circle cy="-22" r="7" fill="${c}"/><circle cy="-22" r="3" fill="#ffb300"/></g>`}return s},
 ground:(y,c,c2)=>`<path d="M0 ${y} Q300 ${y-30} 600 ${y} T1200 ${y} V720 H0Z" fill="${c}"/>${c2?`<path d="M0 ${y+50} Q400 ${y+20} 800 ${y+55} T1200 ${y+40} V720 H0Z" fill="${c2}"/>`:''}`,
 fence:(x1,x2,y,c)=>{let s=`<g fill="${c||'#fff4e0'}" stroke="#c9a57a" stroke-width="2"><rect x="${x1}" y="${y-48}" width="${x2-x1}" height="9"/><rect x="${x1}" y="${y-22}" width="${x2-x1}" height="9"/>`;for(let x=x1;x<x2;x+=34)s+=`<path d="M${x} ${y} v-62 l11 -12 l11 12 v62z"/>`;return s+'</g>'},
 house:(x,y,w,h,c,roof)=>`<g transform="translate(${x} ${y})"><rect x="0" y="${-h}" width="${w}" height="${h}" fill="${c||'#ffe2b8'}" stroke="#8b5a2b" stroke-width="3"/><path d="M-18 ${-h} L${w/2} ${-h-w*.45} L${w+18} ${-h}Z" fill="${roof||'#c0392b'}" stroke="#7a1f16" stroke-width="3"/><rect x="${w*.15}" y="${-h*.75}" width="${w*.25}" height="${h*.28}" fill="#bfe6ff" stroke="#8b5a2b" stroke-width="3"/><rect x="${w*.6}" y="${-h*.55}" width="${w*.24}" height="${h*.55}" fill="#8b5a2b"/></g>`,
 table:(x,y,w,c)=>`<g transform="translate(${x} ${y})"><rect x="${-w/2+16}" y="0" width="10" height="70" fill="#8b5a2b"/><rect x="${w/2-26}" y="0" width="10" height="70" fill="#8b5a2b"/><path d="M${-w/2} -8 H${w/2} V18 H${-w/2}Z" fill="${c||'#ffffff'}"/><path d="M${-w/2} 18 ${Array.from({length:Math.floor(w/30)},(_,i)=>`L${-w/2+i*30+15} 32 L${-w/2+i*30+30} 18`).join(' ')}" fill="${c||'#ffffff'}"/><path d="M${-w/2} -8 H${w/2}" stroke="#e57373" stroke-width="5" stroke-dasharray="14 10"/></g>`,
 bunting:(x1,x2,y)=>{let s=`<path d="M${x1} ${y} Q${(x1+x2)/2} ${y+40} ${x2} ${y}" stroke="#7a4a24" stroke-width="2" fill="none"/>`;const n=Math.floor((x2-x1)/44);for(let i=0;i<n;i++){const t=(i+.5)/n,xx=x1+(x2-x1)*t,yy=y+40*4*t*(1-t)*.5*2;s+=`<path d="M${xx-14} ${yy} L${xx+14} ${yy} L${xx} ${yy+28}Z" fill="${['#ff6b6b','#ffd23f','#4dabf7','#69db7c','#da77f2'][i%5]}"/>`}return s},
 balloon:(x,y,c)=>`<g transform="translate(${x} ${y})"><path d="M0 40 q-8 30 4 70" stroke="#666" stroke-width="2" fill="none"/><ellipse rx="24" ry="30" fill="${c}"/><ellipse cx="-8" cy="-10" rx="6" ry="9" fill="#fff" opacity=".5"/><path d="M-5 30 h10 l-5 8z" fill="${c}"/></g>`,
 mountain:(x,y,w,h,c,snow)=>`<path d="M${x-w/2} ${y} L${x} ${y-h} L${x+w/2} ${y}Z" fill="${c||'#8d9bb5'}"/>${snow?`<path d="M${x-w*.14} ${y-h*.72} L${x} ${y-h} L${x+w*.14} ${y-h*.72} L${x+w*.07} ${y-h*.76} L${x} ${y-h*.68} L${x-w*.07} ${y-h*.76}Z" fill="#fff"/>`:''}`,
 rainbow:(x,y,r)=>['#ff595e','#ff924c','#ffca3a','#8ac926','#52a675','#1982c4','#6a4c93'].map((c,i)=>`<path d="M${x-r+i*12} ${y} A${r-i*12} ${r-i*12} 0 0 1 ${x+r-i*12} ${y}" stroke="${c}" stroke-width="12" fill="none" opacity=".85"/>`).join(''),
 window:(x,y,w,h,inner)=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="#bcd6ea" stroke="#8b5a2b" stroke-width="8"/>${inner||''}<path d="M${w/2} 0 V${h} M0 ${h/2} H${w}" stroke="#8b5a2b" stroke-width="6"/></g>`,
 label:(x,y,t,bg,fg,fs)=>`<g transform="translate(${x} ${y})"><rect x="${-t.length*(fs||20)*.33-12}" y="-${(fs||20)*.95}" width="${t.length*(fs||20)*.66+24}" height="${(fs||20)*1.5}" rx="8" fill="${bg||'#fff'}" stroke="#562400" stroke-width="3"/><text x="0" y="0" text-anchor="middle" font-family="Be Vietnam Pro,sans-serif" font-weight="800" font-size="${fs||20}" fill="${fg||'#562400'}">${t}</text></g>`
};
window.ART={P,S,E,dk,SK,HC};
})();
